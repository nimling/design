<div align="center">
  <img src="./public/graphics/loading-spinner.svg" alt="The animated Nimtech mark" width="160" />

  <h1>Nimtech Design</h1>

  <p>The design and code rules of Nimtech, at <a href="https://design.nim.io">design.nim.io</a></p>
</div>

## What is here

The site at [design.nim.io](https://design.nim.io) holds the Nimtech brand and how a Nimtech page or app is built: logo, colors, typography, graphics and motion, then the stack, theme, component sizes, layout, page types and the app shell.

The same rules are written for agents as Markdown files under [`public/ai/`](public/ai):

| File | Covers |
|---|---|
| [`code.md`](https://design.nim.io/ai/code.md) | Clean code rules for every language, then the frontend stack, text, CSS and tokens |
| [`design.md`](https://design.nim.io/ai/design.md) | Colors, type, text overflow, surfaces, sizes and their limits, layout, page types, motion |
| [`go.md`](https://design.nim.io/ai/go.md), [`rust.md`](https://design.nim.io/ai/rust.md), [`swift.md`](https://design.nim.io/ai/swift.md), [`sql.md`](https://design.nim.io/ai/sql.md) | Clean code for one language |
| [`svelte.md`](https://design.nim.io/ai/svelte.md), [`vue.md`](https://design.nim.io/ai/vue.md), [`react.md`](https://design.nim.io/ai/react.md) | Clean code and the Nimtech frontend for one framework |

Every rule has a number that stays the same, so `design 81` always points to the same rule. [`llms.txt`](https://design.nim.io/llms.txt) lists all the files.

## Use it in an agent

The MCP server at `https://design.nim.io/mcp` serves the files above over streamable HTTP, with no sign in. [For AI](https://design.nim.io/for-ai) on the site describes it in full.

**Claude Code plugin**, which adds the server and a skill that picks the rules for the task:

```
/plugin marketplace add nimling/design
/plugin install nimtech-design@nimtech-design
```

**Claude Code, the server alone**:

```
claude mcp add --transport http nimtech-design https://design.nim.io/mcp
```

**Any MCP client**:

```json
{ "mcpServers": { "nimtech-design": { "type": "http", "url": "https://design.nim.io/mcp" } } }
```

The files are its resources, and it has three tools:

| Tool | Returns |
|---|---|
| `list` | Every file with its title and sections |
| `read` | A whole file, or one section of it |
| `rule` | One rule by file and number |

## Run it

The site is Svelte 5 and Vite, built with pnpm and served by nginx. The MCP endpoint is [`mcp.js`](mcp.js), run by nginx's njs module from the same static files, so there is no other server.

```
just install
just dev
just dev-docker
```

`just dev` runs the site alone. `just dev-docker` builds the nginx image and serves the site with `/mcp` on port 8080.

## License

[Apache-2.0](LICENSE). The Nimtech name, logo and marks are not covered by the license and stay with Nimtech.
