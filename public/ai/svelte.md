# Nimtech Svelte

How Svelte is written at Nimtech, the framework for sites and lighter apps. Load this before writing or changing Svelte. The general rules and the stack are `https://design.nim.io/ai/code.md`, the look is `https://design.nim.io/ai/design.md`. A point keeps its number, so `svelte 7` names one rule.

## Clean code

1. No comments. A name that needs a comment is renamed; a block that needs one is extracted and named.
2. Match the patterns, components and helpers already in the codebase before writing new ones, so a reader finds one way of doing each thing.
3. No backwards compatibility and no fallbacks. A rename applies at every use in the same change.
4. An upgrade changes the existing function or component in place and carries the change to every call site. No parallel function, wrapper or component, no `V2`, `New`, `Strict` or `Helper` sibling, and no new file for a helper that pairs with an existing one.
5. A dependency is wired once where the app starts, the api client, the router and i18n among them, and held by what uses it. A call passes only what varies per call.
6. A function is named for what it does to the thing, with the verbs the code already uses. One name never covers a get, a create and an update of different things.
7. Never `By` in a function name; the parameters describe the lookup. A singular name returns one, a plural returns many.
8. The server's API is a contract. The app adds no route, parameter or field to it, and meets a need first through what it already serves. Types of what the server sends come from the one place the repo keeps them, generated from the served spec where the repo does so, never redeclared beside a component.
9. Shared mechanisms stay shared: the api client, paging, errors, the page shell and the theme each have one pattern. A change is made to the pattern, never to one page.
10. Removing or replacing a call, a component or a store carries its exact behaviour over: every filter, order, limit and access check. When the replacement cannot express one, stop and say so before removing anything.
11. Before changing how something works, read the code that owns it to the end of the call chain and state how it works today. A design comes after that.
12. Change the thing asked for. A validation, a contract or a type is never loosened as a step toward a feature.
13. A long standing pattern is evidence. When an approach needs it relaxed, the approach is wrong.
14. Code made for a dropped design goes with it, and no change is left halfway.

## Nimtech frontend

15. TypeScript types every script and component. Code is in English; another language appears only in the locale files.
16. pnpm and Vite. The tsconfig, the lint config and the Vite config are the repo's; a change adds no flag, plugin or option in passing.
17. Components are our own, built on the theme tokens, with no third party UI kit. Where the repo uses a component library, a region of a page is one of its components, and the app never builds its own button, field, dialog, page header or grid beside it.
18. Plain CSS scoped to its component, and shared classes in one global stylesheet. Never Tailwind, another utility class framework or CSS in JS.
19. Every string a person sees is a key in the locale files, read through i18n. One JSON file per language with the same keys, grouped by page and named for what the text is, not for what it says.
20. Layout, truncation, responsive change, hover and motion are CSS; a script is for what CSS cannot do. Responsive change comes from container queries, with no `ResizeObserver` and no absolute positioning to stage a layout.
21. Layouts are relative: grid and flexbox, `fr`, percentages and `clamp()`. Sizes are `em` or `rem`; `px` is for hairlines.
22. A component owns its box and the consumer owns the container. No wrapper element to size, fill or align a component.
23. A text item is one line and truncates with an ellipsis: `overflow: hidden`, `text-overflow: ellipsis`, `white-space: nowrap`, and `min-width: 0` on its flex or grid parent. A field's value and its placeholder truncate the same way. Multiline text is for body copy and descriptions only.
24. A color reaches a component through three layers: a brand token holds the raw value, a semantic token gives it a job per theme, and the component reads only the semantic token. A semantic name says what the color is for. No color, spacing or radius literal; a tint is `color-mix` of brand values.
25. The theme is `data-theme` on the root element, set by a script in the head before the first paint from the stored choice, else the system setting.
26. Every animation has a `prefers-reduced-motion: reduce` branch that shows the final state. Keyframes, transitions and `offset-path` come before any script.
27. A function lives with the feature that uses it. No `utils` or `helpers` module.
28. No floating promise. A failure is handled where the person sees it.

## Svelte

29. Svelte 5 runes only: `$state`, `$derived`, `$effect`, `$props`, `$bindable`. No `export let`, no `$:` statement and no store where a rune serves.
30. `<script lang="ts">` in every component, and props typed through `$props()` with an interface. `$bindable` only where a parent binds.
31. `$derived` for every value computed from state. `$effect` only for a side effect outside the component, the DOM, a subscription or a timer, and it returns its own cleanup; it never sets state from state.
32. A component renders. State shared between components lives in a `.svelte.ts` module with runes, and a request goes through the app's typed api client, never inline in markup.
33. One component per file, grouped by feature and named for what it shows.
34. Snippets and `{@render}` over slots.
35. Event handlers are attributes, `onclick`, never `on:click`. A component takes callback props, never `createEventDispatcher`.
36. `class={[...]}` over `class:` directives, and attachments over actions.
37. An `{#each}` block is keyed by the item's stable id.
38. `$state.raw` for large data that is replaced whole, never mutated.
39. Routes go through `sly-svelte-location-router` with a translated path per language, and text through `svelte-i18n` and `$_`.
40. Styles are the component's own `<style>`. `:global` lives only in the one global stylesheet.
41. No `{@html}` for content a person entered.

## Done

42. `svelte-check` passes.
43. The repo's build command passes, and a test or browser story proving the behaviour added runs through the repo's test command.
