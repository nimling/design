# Nimtech Swift

How Swift and SwiftUI are written at Nimtech. Load this before writing or changing Swift. The general rules and the stack are `https://design.nim.io/ai/code.md`, the look is `https://design.nim.io/ai/design.md`. A point keeps its number, so `swift 7` names one rule.

## Clean code

1. No comments, doc comments included. A name that needs a comment is renamed; a block that needs one is extracted and named.
2. Match the patterns and helpers already in the codebase before writing new ones, so a reader finds one way of doing each thing.
3. No backwards compatibility and no fallbacks, and no `@available` shim for a version the target does not ship to. A rename applies at every use in the same change.
4. An upgrade changes the existing function in place and carries the change to every call site. No parallel function or wrapper, no `V2`, `New`, `Strict` or `Helper` sibling, and no new file for a helper that pairs with an existing one.
5. A dependency is wired once where the app starts and held by what uses it, passed in through an initializer or the environment. A call passes only what varies per call.
6. A function is named for what it does to the thing, with the verbs the code already uses. One name never covers a get, a create and an update of different things.
7. Never `By` in a function name; the argument labels describe the lookup. A singular name returns one, a plural returns many.
8. The API the app talks to is a contract. The app adds nothing to it and reads nothing it does not serve, and a need is met first through what it already has.
9. Shared mechanisms stay shared: networking, paging, errors, settings and access each have one pattern. A change is made to the pattern, never to one screen.
10. Removing or replacing a function, a request or a model carries its exact behaviour over: every filter, order, limit and access check. When the replacement cannot express one, stop and say so before removing anything.
11. Before changing how something works, read the code that owns it to the end of the call chain and state how it works today. A design comes after that.
12. Change the thing asked for. A validation, a contract or a type is never loosened as a step toward a feature.
13. A long standing pattern is evidence. When an approach needs it relaxed, the approach is wrong.
14. Code made for a dropped design goes with it, and no change is left halfway.

## Swift

15. A type owns one concern and is named for it. A `struct` by default; a `final class` only for identity or reference semantics the code needs.
16. `let` over `var`, and value types over shared mutable state.
17. Errors are a typed `enum` conforming to `Error`, thrown and caught where the person sees the result. No `try!`, no force unwrap and no `fatalError` outside unreachable start up.
18. An optional is unwrapped with `guard let` and an early return.
19. Access is the narrowest that compiles: `private` by default, `internal` where the module needs it, `public` only in a package's API.
20. A `protocol` only when a second conformance exists or a test needs one.
21. Concurrency is `async` and `await` with structured tasks. State the interface reads is `@MainActor`; no `DispatchQueue` and no completion handler in new code.
22. A view renders. State lives in an `@Observable` model owned by the view that creates it and passed down, and a request goes through the app's typed client, never inside a view.
23. A view is small and composed of named subviews, never one long `body`.
24. Layout goes through stacks, grids and flexible frames, never fixed point sizes.
25. A label is one line, `.lineLimit(1)` with `.truncationMode(.tail)`. Multiline text is for body copy and descriptions only.
26. Every visible string is localized through the String Catalog, and every color is a named asset with a light and a dark value.
27. Dependencies come through Swift Package Manager as the repo's `Package.swift` declares them. The build settings are the repo's; no upcoming feature or strictness flag is switched on in passing.

## Done

28. The repo's build command passes with no new warning, and `swift-format` or SwiftLint pass where the repo runs them.
29. A test in `Tests/` proving the behaviour added runs through the repo's test command.
