# Nimtech SQL

How PostgreSQL is written at Nimtech: schema, functions, triggers and queries. Load this before writing or changing SQL. The general rules and the stack are `https://design.nim.io/ai/code.md`, the look is `https://design.nim.io/ai/design.md`. A point keeps its number, so `sql 7` names one rule.

## Clean code

1. No `--` or `/* */` comments. A function or column that needs explaining is renamed; a description the schema must carry is `COMMENT ON`.
2. Match the patterns and functions already in the schema before writing new ones, so a reader finds one way of doing each thing.
3. No backwards compatibility and no fallbacks: no view or function kept under an old name. A rename applies at every use in the same change.
4. An upgrade replaces the existing function in place and carries the change to every caller. No parallel function, no `_v2`, `_new`, `_strict` or `_helper` sibling.
5. A function is named for what it does to the thing, with the verbs the schema already uses. One name never covers a get, a create and an update of different things.
6. Never `by` in a function name; the parameters describe the lookup. A singular name returns one row, a plural returns many.
7. A deployed function, view or table is a contract: its name, parameters, returned columns and their types. Nothing is added to it or changed in it unless the task names that change, and a need is met first through what the schema already has.
8. Shared mechanisms stay shared: paging, access checks, soft deletion and audit columns each have one pattern. A change is made to the pattern, never to one function, and a function for a sub resource calls the root one instead of repeating it.
9. Removing or replacing a function, view or query carries its exact behaviour over: every filter, order, limit and access check. When the replacement cannot express one, stop and say so before dropping anything.
10. Before changing how something works, read the functions and triggers that own it and state how it works today. A design comes after that.
11. Change the thing asked for. A constraint, a check or a type is never loosened as a step toward a feature.
12. A long standing pattern is evidence. When an approach needs it relaxed, the approach is wrong.
13. A table, column or function made for a dropped design goes with it, and no migration is left halfway.

## SQL

14. Keywords upper case, identifiers snake case, one clause per line, and the columns of a long select one per line.
15. Every column is qualified by its table alias once more than one table is in the query.
16. Explicit `JOIN ... ON`, never a comma join. `LEFT JOIN` only where the absent row is a case the caller handles.
17. No `SELECT *` in a function, a view or a query the application runs; the columns are named.
18. Input is a parameter, never a concatenated string. Dynamic SQL is `format()` with `%I` for identifiers and `%L` or `USING` for values.
19. A function is `LANGUAGE sql` when one statement does it and `plpgsql` only when it needs control flow. Parameters are prefixed `p_`, locals `v_`.
20. A function that writes nothing is `STABLE` or `IMMUTABLE`. `SECURITY DEFINER` only where the schema already uses it for the same reason, always with `SET search_path`.
21. A function returns a table type or a declared composite, never a bare `record` the caller must cast.
22. A rule decided in SQL is not decided again in the application.
23. Keys follow the one kind the schema uses, and a new table does not bring another. Time is `timestamptz`, text is `text`, and a fixed set of values is a check or an enum the schema already uses.
24. Integrity lives in the schema: `NOT NULL`, foreign keys, unique and check constraints, never only in the application.
25. Every foreign key and every column a frequent query filters or orders on has an index.
26. A schema change is a new migration through the repo's migration tool. An applied migration is never edited.
27. Paging follows the schema's one paging pattern; a query does not switch to keyset or cursor paging on its own.
28. `EXPLAIN (ANALYZE, BUFFERS)` runs against a local database only.

## Done

29. The repo's SQL lint passes and a local database is built from scratch through the repo's migration command.
30. A test proving the function or trigger added runs through the repo's test command, on a database it builds and removes itself.
