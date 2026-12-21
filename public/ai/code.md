# Nimtech code

How code for a Nimtech frontend is written. Load this before writing or changing code. How the result looks and where things go on a page is `https://design.nim.io/ai/design.md`; nothing there is restated here. A point keeps its number, so `code 7` names one rule.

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
