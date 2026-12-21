# Nimtech Go

How Go is written at Nimtech. Load this before writing or changing Go. The general rules and the stack are `https://design.nim.io/ai/code.md`, the look is `https://design.nim.io/ai/design.md`. A point keeps its number, so `go 7` names one rule.

## Clean code

1. No comments, doc comments included. A name that needs a comment is renamed; a block that needs one is extracted and named.
2. Match the patterns and helpers already in the codebase before writing new ones, so a reader finds one way of doing each thing.
3. No backwards compatibility and no fallbacks. A rename applies at every use in the same change.
4. An upgrade changes the existing function in place and carries the change to every call site. No parallel function or wrapper, no `V2`, `New`, `Strict` or `Helper` sibling, and no new file for a helper that pairs with an existing one.
5. A dependency is wired once where the program starts and held by what uses it. A call passes only what varies per call.
6. A function is named for what it does to the thing, with the verbs the code already uses. One name never covers a get, a create and an update of different things.
7. Never `By` in a function name; the parameters describe the lookup. A singular name returns one, a plural returns many.
8. A deployed API is a contract: every route, parameter, body, response shape, status, enum and required field. Nothing is added to it or changed in it unless the task names that change, and a need is met first through what it already has.
9. Shared mechanisms stay shared: paging, the response envelope, errors, settings, search and access each have one pattern. A change is made to the pattern, never to one endpoint, and a sub resource handler wraps the root handler instead of repeating it.
10. Removing or replacing an endpoint, function or query carries its exact behaviour over: every filter, order, limit and access check. When the replacement cannot express one, stop and say so before removing anything.
11. Before changing how something works, read the code that owns it to the end of the call chain and state how it works today. A design comes after that.
12. Change the thing asked for. A validation, a contract or a type is never loosened as a step toward a feature.
13. A long standing pattern is evidence. When an approach needs it relaxed, the approach is wrong.
14. Code made for a dropped design goes with it, and no change is left halfway.

## Go

15. A package is named for what it holds, singular and lower case, and owns one concern. No `util`, `common`, `helpers` or `misc` package.
16. A handler binds and validates through the request packages the repo already uses, responds through its envelope and holds no business logic: the service decides, the data package reads and writes. No repository layer the repo does not have.
17. A dependency is a field of the struct that uses it or a package level value set once in `main`. No `init()` for wiring and nothing constructed inside a call.
18. `context.Context` is the first parameter of every call that does I/O and is never stored in a struct.
19. A JSON body, a response and a config are named structs with tags. Never `map[string]any` or an anonymous struct for data that crosses a boundary.
20. An error is wrapped once with `%w` and what failed, and is either returned or handled, never both logged and returned.
21. The status is decided in the handler with `errors.Is` or `errors.As` inline, never in a helper that maps errors to statuses. No `panic` outside `main`.
22. Exported names only where another package uses them. Receivers are one or two letters, the same across a type's methods.
23. No `interface` until a second implementation exists or a test needs one, and then it is small and declared where it is consumed.
24. A struct whose zero value works needs no constructor.
25. Every goroutine has an owner that ends it through its context or a closed channel. The sender closes a channel.
26. Tests are table driven with `t.Run`, on the standard `testing` package unless the repo already uses another.
27. Generated code, vendored code and `go.sum` are never edited by hand.

## Done

28. `gofmt` and `go vet` are clean, and `staticcheck`, `golangci-lint` and `-race` pass where the repo runs them. No linter config or Makefile is added.
29. The repo's build command passes, and a test proving the behaviour added runs by its name through the repo's test command.
