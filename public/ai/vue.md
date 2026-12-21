# Nimtech Vue

How Vue is written at Nimtech, the framework for the larger apps. Load this before writing or changing Vue. The general rules and the stack are `https://design.nim.io/ai/code.md`, the look is `https://design.nim.io/ai/design.md`. A point keeps its number, so `vue 7` names one rule.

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

## Vue

29. Vue 3 with `<script setup lang="ts">` and the composition API. No Options API, no mixins and no `this`.
30. Props through `defineProps<Props>()` with an interface and `withDefaults`, events through a typed `defineEmits`, two way binding through `defineModel`, and slots typed with `defineSlots`.
31. A component renders; a composable (`useX`) holds state and calls. No Pinia store where the repo has none, and a request goes through the app's typed api client, never `fetch` in a component.
32. `computed` for every value derived from state. `watch` and `watchEffect` only for a side effect outside the component, cleaned up with `onWatcherCleanup`.
33. `ref` for state. A `reactive` object is never destructured without `toRefs`.
34. A template expression is a property read or a call; anything longer is a `computed`.
35. `v-for` has a `:key` of the item's stable id, and `v-if` never sits on the same element as `v-for`.
36. One component per file in PascalCase, grouped by feature and named for what it shows.
37. Routes go through `vue-router`, each page one lazily loaded route component. Tabs, filters and search live in the query.
38. Text goes through `vue-i18n` in composition mode, `useI18n()` and `t()`. The fallback language is bundled and the others load on demand.
39. Styles are `<style scoped>`. No `:deep` into the internals of a library component.
40. No `v-html` for content a person entered.

## Done

41. `vue-tsc --noEmit` and the lint pass.
42. The repo's build command passes, and a test or browser story proving the behaviour added runs through the repo's test command.
