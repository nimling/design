---
name: nimtech-design
description: The Nimtech design and clean code rules from design.nim.io. How a page or an app looks, its colors, type, text overflow, surfaces, sizes, limits, layout, page types and motion, and how code is written, in general and per language: Go, Rust, Swift, SQL, Svelte, Vue and React. Use before writing, changing or reviewing code, before designing or laying out a page or an app, and when a rule is named by its file and number, such as design 81 or go 4.
---

# Nimtech design

The rules live at design.nim.io as Markdown files, one per concern. The `nimtech-design` MCP server serves them; each file is also a plain address.

| File | Load it for |
|---|---|
| `code` | every change to code: the clean code rules for every language, then the frontend stack, text, CSS and tokens |
| `design` | a page or an app: colors, type, text overflow, logo, surfaces, sizes, limits, layout, page types, apps, motion |
| `go`, `rust`, `swift`, `sql`, `svelte`, `vue`, `react` | the language in hand: the clean code rules made for it, with its own points |

## How to read them

1. Load the files the task touches, not all of them: `code` and the language file before code, `design` before a page.
2. Through the MCP server: `list` names every file and its sections, `read` returns a file or one section of it, `rule` returns one rule by file and number.
3. Without the server, fetch `https://design.nim.io/ai/<file>.md`. `https://design.nim.io/llms.txt` indexes them.
4. A rule keeps its number, so `design 81` names one rule in a review or a reply.
5. The repo's own rules rank above these; these rank above a general style guide.
