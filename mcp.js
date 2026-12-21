import fs from 'fs';

const root = '/usr/share/nginx/html/ai';
const site = 'https://design.nim.io';
const versions = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];

const instructions = 'The Nimtech design and code rules. code is how code is written in every language, design is how a page or an app looks, and one file per language carries the clean code rules for it. Read a file, a section of one, or one rule by its number, such as design 81 or go 4.';

function names() {
    return fs.readdirSync(root)
        .filter((file) => file.endsWith('.md'))
        .map((file) => file.slice(0, -3))
        .sort();
}

function text(name) {
    if (names().indexOf(name) < 0) {
        throw new RangeError(`No rules named ${name}. Known: ${names().join(', ')}`);
    }
    return fs.readFileSync(`${root}/${name}.md`, 'utf8');
}

function summary(name) {
    const lines = text(name).split('\n');
    const title = lines.find((line) => line.startsWith('# ')).slice(2);
    const lead = lines.find((line, index) => index > 0 && line.trim() !== '' && !line.startsWith('#'));
    return { name, title, description: lead };
}

function sections(name) {
    return text(name).split('\n')
        .filter((line) => line.startsWith('## '))
        .map((line) => line.slice(3));
}

function section(name, heading) {
    const lines = text(name).split('\n');
    const start = lines.findIndex((line) => line.slice(3).toLowerCase() === heading.toLowerCase() && line.startsWith('## '));
    if (start < 0) {
        throw new RangeError(`No section ${heading} in ${name}. Known: ${sections(name).join(', ')}`);
    }
    const rest = lines.slice(start + 1);
    const end = rest.findIndex((line) => line.startsWith('## '));
    return [lines[start]].concat(end < 0 ? rest : rest.slice(0, end)).join('\n').trim();
}

function rule(name, number) {
    const prefix = `${number}. `;
    const line = text(name).split('\n').find((candidate) => candidate.startsWith(prefix));
    if (!line) {
        throw new RangeError(`No rule ${number} in ${name}`);
    }
    return `${name} ${line}`;
}

function uri(name) {
    return `${site}/ai/${name}.md`;
}

function resources() {
    return names().map((name) => {
        const about = summary(name);
        return { uri: uri(name), name, title: about.title, description: about.description, mimeType: 'text/markdown' };
    });
}

function nameOf(address) {
    const match = /\/ai\/([a-z]+)\.md$/.exec(address || '');
    if (!match) {
        throw new RangeError(`Unknown resource ${address}`);
    }
    return match[1];
}

const tools = [
    {
        name: 'list',
        title: 'List the rules',
        description: 'Every rules file with its title, what it covers and its sections.',
        inputSchema: { type: 'object', properties: {} },
        annotations: { readOnlyHint: true, openWorldHint: false },
        run: () => names().map((name) => {
            const about = summary(name);
            return `${name}: ${about.title}. ${about.description}\nSections: ${sections(name).join(', ')}`;
        }).join('\n\n'),
    },
    {
        name: 'read',
        title: 'Read rules',
        description: 'A whole rules file, or one section of it by its heading.',
        inputSchema: {
            type: 'object',
            properties: {
                name: { type: 'string', description: 'The file, such as code, design, go, rust, swift, sql, svelte, vue or react' },
                section: { type: 'string', description: 'A section heading, such as Limits or Tokens' },
            },
            required: ['name'],
        },
        annotations: { readOnlyHint: true, openWorldHint: false },
        run: (input) => (input.section ? section(input.name, input.section) : text(input.name)),
    },
    {
        name: 'rule',
        title: 'Read one rule',
        description: 'One rule by its file and number, such as design 81 or code 9.',
        inputSchema: {
            type: 'object',
            properties: {
                name: { type: 'string', description: 'The file, such as code or design' },
                number: { type: 'integer', description: 'The number of the rule' },
            },
            required: ['name', 'number'],
        },
        annotations: { readOnlyHint: true, openWorldHint: false },
        run: (input) => rule(input.name, input.number),
    },
];

function call(params) {
    const tool = tools.find((candidate) => candidate.name === params.name);
    if (!tool) {
        throw new RangeError(`Unknown tool ${params.name}`);
    }
    try {
        return { content: [{ type: 'text', text: tool.run(params.arguments || {}) }], isError: false };
    } catch (failure) {
        return { content: [{ type: 'text', text: failure.message }], isError: true };
    }
}

const methods = {
    initialize: (params) => ({
        protocolVersion: versions.indexOf(params.protocolVersion) < 0 ? versions[0] : params.protocolVersion,
        capabilities: { resources: {}, tools: {} },
        serverInfo: { name: 'nimtech-design', title: 'Nimtech design', version: '1.0.0', websiteUrl: site },
        instructions,
    }),
    ping: () => ({}),
    'resources/list': () => ({ resources: resources() }),
    'resources/templates/list': () => ({ resourceTemplates: [] }),
    'resources/read': (params) => ({ contents: [{ uri: params.uri, mimeType: 'text/markdown', text: text(nameOf(params.uri)) }] }),
    'tools/list': () => ({ tools: tools.map((tool) => ({ name: tool.name, title: tool.title, description: tool.description, inputSchema: tool.inputSchema, annotations: tool.annotations })) }),
    'tools/call': (params) => call(params),
};

function answer(message) {
    const method = methods[message.method];
    if (!method) {
        return { jsonrpc: '2.0', id: message.id, error: { code: -32601, message: `Method not found: ${message.method}` } };
    }
    try {
        return { jsonrpc: '2.0', id: message.id, result: method(message.params || {}) };
    } catch (failure) {
        return { jsonrpc: '2.0', id: message.id, error: { code: -32602, message: failure.message } };
    }
}

function send(r, status, body) {
    r.headersOut['Content-Type'] = 'application/json';
    r.return(status, JSON.stringify(body));
}

function handle(r) {
    if (r.method === 'GET' && (r.headersIn['Accept'] || '').indexOf('text/html') >= 0) {
        r.return(302, '/for-ai');
        return;
    }
    if (r.method !== 'POST') {
        r.headersOut['Allow'] = 'POST';
        r.return(405);
        return;
    }
    let message;
    try {
        message = JSON.parse(r.requestText);
    } catch (failure) {
        send(r, 400, { jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } });
        return;
    }
    if (message.id === undefined) {
        r.return(202);
        return;
    }
    send(r, 200, answer(message));
}

export default { handle };
