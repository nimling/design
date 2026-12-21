<script lang="ts">
  import { _ } from 'svelte-i18n'
  import PageHero from '@components/PageHero.svelte'
  import CodeBlock from '@components/CodeBlock.svelte'
  import Rules from '@components/Rules.svelte'

  const endpoint = 'https://design.nim.io/mcp'

  const installs = [
    {
      id: 'plugin',
      lang: 'shellscript' as const,
      code: '/plugin marketplace add nimling/design\n/plugin install nimtech-design@nimtech-design',
    },
    {
      id: 'claude',
      lang: 'shellscript' as const,
      code: `claude mcp add --transport http nimtech-design ${endpoint}`,
    },
    {
      id: 'client',
      lang: 'json' as const,
      code: JSON.stringify({ mcpServers: { 'nimtech-design': { type: 'http', url: endpoint } } }, null, 2),
    },
  ]

  const facts = ['address', 'transport', 'signIn', 'protocol', 'resources', 'source']

  const tools = [
    { name: 'list', input: '' },
    { name: 'read', input: 'name, section?' },
    { name: 'rule', input: 'name, number' },
  ]

  const files = [
    { name: 'code', kind: 'general' },
    { name: 'design', kind: 'general' },
    { name: 'go', kind: 'language' },
    { name: 'rust', kind: 'language' },
    { name: 'swift', kind: 'language' },
    { name: 'sql', kind: 'language' },
    { name: 'svelte', kind: 'framework' },
    { name: 'vue', kind: 'framework' },
    { name: 'react', kind: 'framework' },
  ]

  const request = JSON.stringify(
    { jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'rule', arguments: { name: 'design', number: 96 } } },
    null,
    2,
  )
</script>

<div class="page">
  <PageHero title={$_('forAi.title')} subtitle={$_('forAi.subtitle')} accent="var(--nim-coral)" />

  <section class="block">
    <h2 class="title-lg">{$_('forAi.install.title')}</h2>
    <p class="text">{$_('forAi.install.text')}</p>
    <div class="grid wide">
      {#each installs as install}
        <div class="panel install">
          <span class="overline">{$_(`forAi.install.items.${install.id}.label`)}</span>
          <p class="small muted">{$_(`forAi.install.items.${install.id}.text`)}</p>
          <CodeBlock code={install.code} lang={install.lang} />
        </div>
      {/each}
    </div>
  </section>

  <section class="block">
    <h2 class="title-lg">{$_('forAi.endpoint.title')}</h2>
    <p class="text">{$_('forAi.endpoint.text')}</p>
    <div class="table-wrap">
      <table class="spec">
        <tbody>
          {#each facts as fact}
            <tr>
              <td>{$_(`forAi.endpoint.items.${fact}.label`)}</td>
              <td class={{ 'mono': fact === 'address' }}>{$_(`forAi.endpoint.items.${fact}.value`)}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </section>

  <section class="block">
    <h2 class="title-lg">{$_('forAi.tools.title')}</h2>
    <p class="text">{$_('forAi.tools.text')}</p>
    <div class="table-wrap">
      <table class="spec">
        <thead>
          <tr>
            <th>{$_('forAi.tools.tool')}</th>
            <th>{$_('forAi.tools.input')}</th>
            <th>{$_('forAi.tools.returns')}</th>
          </tr>
        </thead>
        <tbody>
          {#each tools as tool}
            <tr>
              <td class="mono">{tool.name}</td>
              <td class="mono">{tool.input}</td>
              <td>{$_(`forAi.tools.items.${tool.name}`)}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
    <div class="example">
      <span class="overline">{$_('forAi.tools.example')}</span>
      <CodeBlock code={request} lang="json" />
    </div>
  </section>

  <section class="block">
    <h2 class="title-lg">{$_('forAi.files.title')}</h2>
    <p class="text">{$_('forAi.files.text')}</p>
    <div class="grid">
      {#each files as file}
        <div class="card file">
          <div class="file-body">
            <span class="overline">{$_(`forAi.files.kinds.${file.kind}`)}</span>
            <p class="card-label title-md">{$_(`forAi.files.items.${file.name}.title`)}</p>
            <p class="small muted">{$_(`forAi.files.items.${file.name}.text`)}</p>
          </div>
          <div class="card-foot">
            <span class="mono small faint">/ai/{file.name}.md</span>
            <div class="chips">
              <a class="chip" href="/ai/{file.name}.md" target="_blank" rel="noopener">{$_('forAi.files.open')}</a>
              <a class="chip" href="/ai/{file.name}.md" download>{$_('forAi.files.download')}</a>
            </div>
          </div>
        </div>
      {/each}
    </div>
  </section>

  <section>
    <h2 class="title-lg">{$_('forAi.use.title')}</h2>
    <div class="panel"><Rules key="forAi.use.rules" dot="var(--nim-coral)" /></div>
  </section>
</div>

<style>
  .install {
    display: grid;
    align-content: start;
    gap: 0.75rem;
    min-inline-size: 0;
  }

  .example {
    display: grid;
    gap: 0.75rem;
    margin-block-start: 1.5rem;
    max-inline-size: 42rem;
  }

  .file {
    display: grid;
    grid-template-rows: 1fr auto;
  }

  .file-body {
    display: grid;
    align-content: start;
    gap: 0.25rem;
    padding: var(--container-pad);
    min-inline-size: 0;
  }

  .file .card-label {
    margin: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .file .card-foot > .mono {
    min-inline-size: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
</style>
