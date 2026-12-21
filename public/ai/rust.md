# Nimtech Rust

How Rust is written at Nimtech. Load this before writing or changing Rust. The general rules and the stack are `https://design.nim.io/ai/code.md`, the look is `https://design.nim.io/ai/design.md`. A point keeps its number, so `rust 7` names one rule.

## Clean code

1. No comments, doc comments and doc tests included. A name that needs a comment is renamed; a block that needs one is extracted and named. Behaviour is proved by a test.
2. Match the patterns and helpers already in the codebase before writing new ones, so a reader finds one way of doing each thing.
3. No backwards compatibility and no fallbacks. A rename applies at every use in the same change.
4. An upgrade changes the existing function in place and carries the change to every call site. No parallel function or wrapper, no `v2`, `new_`, `strict` or `helper` sibling, and no new module for a helper that pairs with an existing one.
5. A dependency is wired once where the program starts and held by what uses it. A call passes only what varies per call.
6. A function is named for what it does to the thing, with the verbs the code already uses. One name never covers a get, a create and an update of different things.
7. Never `by` in a function name; the parameters describe the lookup. A singular name returns one, a plural returns many.
8. A deployed API is a contract: every route, parameter, body, response shape, status, enum and required field. Nothing is added to it or changed in it unless the task names that change, and a need is met first through what it already has.
9. Shared mechanisms stay shared: paging, the response envelope, errors, settings, search and access each have one pattern. A change is made to the pattern, never to one endpoint, and a sub resource handler wraps the root handler instead of repeating it.
10. Removing or replacing an endpoint, function or query carries its exact behaviour over: every filter, order, limit and access check. When the replacement cannot express one, stop and say so before removing anything.
11. Before changing how something works, read the code that owns it to the end of the call chain and state how it works today. A design comes after that.
12. Change the thing asked for. A validation, a contract or a type is never loosened as a step toward a feature.
13. A long standing pattern is evidence. When an approach needs it relaxed, the approach is wrong.
14. Code made for a dropped design goes with it, and no change is left halfway.

## Rust

15. A library crate defines one error enum with `thiserror`. A binary converts it once at its command boundary instead of adding context at every layer.
16. No `unwrap` or `expect` outside tests and start up. `?` and the `Option` and `Result` combinators over nested `match`.
17. Shared state is built once at start up, held in the framework's state and borrowed by the handler. Nothing builds a pool, a client or a service inside a call.
18. A lock is never held across an `.await`, and a blocking call in async code goes through `spawn_blocking`. The async runtime is the one the repo uses.
19. SQL goes through the crate the repo already uses, checked at compile time where the schema allows, never a string built query.
20. A model owns its reads and writes as `impl` methods, a service orchestrates models and providers, and a handler or command only maps input and output.
21. A parameter borrows what it does not own: `&str` and `&[T]` over `String` and `Vec<T>`. A `clone` is there for an ownership the code needs, never to quiet the borrow checker.
22. A state is an `enum`, never a boolean flag pair or a string. A `match` on the crate's own enum names every arm, with no wildcard.
23. An id is a newtype, so two kinds of id never swap.
24. Iterators over index loops; a collection is built with `collect`, not pushed into in a loop.
25. Visibility is the narrowest that compiles: private, then `pub(crate)`, and `pub` only for what another crate uses.
26. No `unsafe` unless the repo already has the same block for the same reason.
27. No `#[allow]` to silence a lint the repo enforces; the code is changed instead.

## Done

28. `cargo fmt --check` and `cargo clippy -- -D warnings` pass.
29. The repo's build command passes, and a test proving the behaviour added runs by its name through the repo's test command.
