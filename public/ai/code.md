# Nimtech code

How code at Nimtech is written. Load this before writing or changing code. Writing code, and changing code, hold in every language; the rest is the frontend. How the result looks and where things go on a page is `https://design.nim.io/ai/design.md`; nothing there is restated here. A point keeps its number, so `code 7` names one rule.

## Languages

Each language has a file of its own that carries the clean code rules below, made for that language, with its own points on top. Load the one for the code in hand.

| Language | File |
|---|---|
| Go | `https://design.nim.io/ai/go.md` |
| Rust | `https://design.nim.io/ai/rust.md` |
| Swift | `https://design.nim.io/ai/swift.md` |
| SQL, PostgreSQL | `https://design.nim.io/ai/sql.md` |
| Svelte | `https://design.nim.io/ai/svelte.md` |
| Vue | `https://design.nim.io/ai/vue.md` |
| React | `https://design.nim.io/ai/react.md` |

## Stack

1. Build with Svelte 5, Vue 3 or plain HTML and CSS. Svelte for sites and lighter apps, Vue for the larger apps, plain HTML for pages a service serves itself.
2. React only when a customer's codebase or a dependency with no alternative demands it. It is never a default and never chosen for a new Nimtech product.
3. Never Tailwind and no other utility class framework: the look lives in tokens and scoped styles, and utility classes scatter it across the markup.
4. Components are our own, built on the tokens below. No third party UI kit and no CSS in JS library.
5. pnpm is the only package manager. Vite builds and TypeScript types every script and component.
6. Svelte apps route with `sly-svelte-location-router` and translate with `svelte-i18n`. Vue apps use `vue-router` and `vue-i18n`.

## Writing code

7. Code is in English: names, identifiers, file names and commit messages. Another language appears only in the locale files.
8. Follow the clean code conventions of the language in hand, and match the patterns and helpers already in the codebase before writing new ones, so a reader moving between files finds one way of doing each thing.
9. No comments. A name that needs a comment is renamed; a block that needs one is extracted and named.
10. Change a function in place and carry the change to every call site. No parallel function, wrapper or `V2` sibling, and no fallback kept for the old behaviour.
11. Svelte: runes only, typed props through `$props()`, `$derived` for computed values, `$effect` only for a side effect outside the component, snippets over slots, `onclick` attributes, `class={[...]}` over `class:` directives, attachments over actions.
12. Vue: a component renders and a composable holds state and calls; a request goes through the app's typed api client, never `fetch` in a component.
13. A function lives with the feature that uses it. No `utils` or `helpers` module.
36. No backwards compatibility and no fallback. A rename applies to every use in the same change.
37. No sidelined logic: no `XStrict`, `XNew` or `XHelper` sibling and no new file for a helper that pairs with an existing one. A suffix the codebase does not already use is not added.
38. A dependency is wired once where the program starts and held by what uses it. A call passes only what varies per call.
39. A function is named for what it does to the thing, with the verbs the surrounding code already uses. Never `By` in a name: the parameters say how it looks up. A singular name returns one, a plural name returns many, and one name never covers a read, a create and an update of different things.
40. A failure is handled where a person sees its result. No error is swallowed and no promise or task is left floating.

## Changing code

41. Before a mechanism changes, the code that owns it is read to the end of its calls. The change is designed after that.
42. A long standing pattern is evidence. When an approach needs the pattern relaxed, the approach is wrong.
43. Change what was asked. A shared validation or a request contract is never loosened as a step toward something else.
44. A deployed API is a contract: its routes, parameters, bodies, response shapes, statuses and required fields. Nothing is added to it and nothing in it changes unless the change is the task. A need is met first with what the API already has.
45. A shared mechanism has one pattern: paging, the response envelope, errors, settings, search and access. A change is made to the pattern, never to one caller.
46. Replacing a function, an endpoint or a query carries over its whole behaviour: every filter, order, limit and access check. When the replacement cannot express one, it stops before anything is removed.
47. Code made for a design that was dropped goes with the design. Code is never left halfway through a move.

## Text

14. Every string a person sees is a key in the locale files, read through i18n. No visible text is written in a component.
15. One JSON file per language beside the app source. The fallback language is bundled, the others load on demand, and every file holds the same keys.
16. Keys are grouped by page and named for what the text is, not for what it says.
17. Routes carry a translated path per language, so an address reads in the visitor's language and opens the page in it.
18. Names of products, fonts and tokens are not translated.
19. Say a thing once and stop. A label, a description, a commit message and a reply carry no restated task and no summary of what was just said.
20. Write a Markdown file only when one is asked for. No notes, plans, summaries or changelogs beside the code.

## CSS

21. Layout, truncation, responsive change, hover and motion are CSS. A script is for what CSS cannot do.
22. Responsive change comes from container queries, so a component adapts to its box and not to the window.
23. No `ResizeObserver` in an app and no absolute positioning to stage a layout.
24. Layouts are relative: grid and flexbox, `fr`, percentages and `clamp()`. Sizes are in `em` or `rem` so a component scales with its text; `px` is for hairlines.
25. A collapsible region opens by transitioning `grid-template-rows` from `0fr` to `1fr`, never a width or a transform.
26. A component owns its box and the consumer owns the container. No wrapper element to size, fill or align a component.
27. Styles are scoped to their component. Shared classes live in one global stylesheet.
48. A text item is one line that ends in an ellipsis: `overflow: hidden`, `text-overflow: ellipsis` and `white-space: nowrap` on the text, `min-width: 0` on the flex or grid item that holds it, `text-overflow: ellipsis` on an input so its placeholder truncates too. Multiline is for body copy and descriptions, clamped with `line-clamp` where its place has a fixed size. Design 97 to 99.

## Tokens

28. A color reaches a component through three layers: a brand token holds the raw value (`--nim-coral`), a semantic token gives it a job per theme (`--text-color`), and the component reads only the semantic token. Dark mode then needs no component code.
29. A semantic name says what a color is for, never what it is: `--text-color`, never `--navy-text`, so a theme changes a value without renaming anything.
30. No color, spacing or radius literal in a component. Tints and shades are `color-mix` of brand values, never a new hex.
31. The theme is `data-theme="light"` or `data-theme="dark"` on the root element. A script in the head sets it before the first paint from the stored choice, else the system setting, so the page never flashes the wrong theme.
32. A token is changed where it is defined, never overridden in one component or one page.

## Motion in code

33. Every animation has a `prefers-reduced-motion: reduce` branch that stops the loop and shows the final state.
34. Motion is keyframes, transitions and `offset-path` before any script.
35. An SVG is fixed at its source, the viewBox and the markup. No geometry is patched in JavaScript.
