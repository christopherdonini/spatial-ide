DATES FILTERED, THE REVIEWER'S READ OF P1 AND P2: the call spelling's node equals the approved node in every field yes; a function is looked up or run for it no; other texts that give an admitted node 10 kinds (eight written as a call: any case, quoting or blanks; any one- or two-part prefix, existing or not; `TREAT(… AS date)`; `DISTINCT`/`ALL`/`VARIADIC`; a named argument; `ORDER BY` inside; `FILTER`; `EXPORT_STATE`; two not: a prefixed literal such as `main.date '…'`; `CAST(… AS SETOF date)`); anything more reachable no, for every text run and by the source, on the three conditions in answer 3; a type of the same name matters to a filter no, on the engine's connections as they are; posture if admitted (a) changes nothing (b) changes nothing (c) changes nothing; untrue claims of the report 2, and 1 too wide; own probe run 1 time

Read at: main @ 588832631382dbd18440021b4c3a351e96af877d. The probe ran in the worktree at a11f0c0cc89eac228ab5840f6aba8b37f5aec7a8; engine, kernel and Cargo files are the same in both.
"Admitted" below means the shape of section 2.1 with the text 2024-03-15, as my probe's own copy of 2.1 judges it. The product code of step 2 does not exist yet.
REPORT PATH: state/consults/gates/2026-12-24-dates-filtered-step-2-a-date-written-like-a-call-narrow-read-reviewer.md

## 1. The node

**Yes, in every field.**
- The tree carries for the cast: `class`, `type`, `alias`, `query_location`, `child`, `cast_type` (`id`, `type_info`), `try_cast`. For the constant: `class`, `type`, `alias`, `query_location`, `value` (`type`, `is_null`, `value`).
- Both logs show the call equal to `DATE '2024-03-15'` with both places included. My log: `BYTES d >= date('2024-03-15') equal with every position: true`.
- The engine's walk reads only fields of this tree, so it cannot tell them apart.

**No function is looked up or run.**
- Parse: `Transformer::TransformFuncCall` (`transform_function.cpp`) compares the lower-cased name with `date` and returns `CastExpression(LogicalType::DATE, child)`. It makes no function node.
- Bind: `bind_cast_expression.cpp` binds the child and the type. `Binder::BindLogicalType` returns at once for a concrete type, so the call does not even look up a type name. `DATE '…'` does.
- Execution: both use the library's own text-to-date cast.
- Log: the catalogue holds no function named `date` (control: `make_date` has 3), and the call still binds and scans the same rows, `[2,3]`.

**One difference outside the tree.** In memory the literal holds an unbound type name and the call holds the finished type. Under `storage_compatibility_version = 'latest'` the serialised trees differ (`UNBOUND` against `DATE`). The engine does not set this.

## 2. Which other texts

R = the report ran it. M = I ran it. S = read from source as well.

**Admitted, binds, scans the same rows**
- `date('…')` in any case, quoted, with a blank: R, M.
- `main.date('…')`, `pg_catalog.date('…')`: R.
- `nosuch.date('…')`, `nosuchcat.nosuch.date('…')`, `zone.date('…')`, `d.date('…')`: M, S. The prefix is dropped unread.
- `date(('…'))`, `$$…$$`, `E'…'`, `'2024' '-03-15'` inside: M.
- `date(x := '…')`, `date(x => '…')`: M. The child's alias is `x`, which 2.1 allows.
- `date(DISTINCT '…')`, `ALL`, `VARIADIC`: M, S.
- `ORDER BY` inside, also with a column that does not exist or a subquery over `read_csv`: M, S.
- `FILTER (WHERE …)`, also with an unknown column, function or table, `current_setting`, `read_csv`, or a `PIVOT` with an `IN` list: M, S.
- `date('…') EXPORT_STATE`: M, S.
- `TREAT('…' AS DATE)`, `DATE[]`, `DATE(3)`, `nosuch.date`, `nosuchcat.nosuch.date`: M, S. The grammar turns `TREAT` into a call named after the last part of the type.
- `main.date '…'`, `"date" '…'`: M. `CAST(… AS SETOF date)`: M. `CAST(… AS memory.date)`, `memory.main.date`, `"system".main.date`: M.

**Admitted by 2.1, then refused by the binder**
- `nosuch.date '…'`, `nosuchcat.main.date '…'`, `pg_catalog.date '…'`, `'…'::nosuch.date`, `CAST(… AS information_schema.date)`: M. The `CAST` forms with `nosuch` and `pg_catalog`: R.

**Refused by 2.1**
- Inside: a column, NULL, a call, a subquery, a number, a cast, a date literal, `COLLATE`, a double-quoted name, `x'…'`: M.
- `date(DISTINCT *)`, and `date('…') OVER ()` (class `WINDOW`): M.
- `DATE(3) '…'`: M.

**No node: refused by the parser or by the engine's stage one**
- `?` or `$1` as the argument, or inside `ORDER BY` or `FILTER`: M. The parameter map is not empty.
- `date()`, `date(*)`, two arguments; `IGNORE`/`RESPECT NULLS`; `WITHIN GROUP`; `OVER w`; three-part prefixes; `d.date()`, `('…').date()`: M.
- `PIVOT` without an `IN` list inside `FILTER`: M. "Only SELECT statements can be serialized to json!"
- `CAST(… AS temp.date)`: M.

**Neighbours**
- Calls named `time`, `timestamp`, `timestamptz`, `datetime`, `timestamp_s`, `timestamp_ns`, `timetz`, `interval`, and `TREAT(… AS TIME)`/`TIMESTAMP`: a `FUNCTION` node, refused by 2.1, and unknown to the binder. M. Only `date` has the special branch.
- Literals `TIME`, `TIMETZ`, `TIMESTAMP`, `TIMESTAMP(3)`, `TIMESTAMP_S`, `TIMESTAMP WITH TIME ZONE`, `datetime`: a cast to another type, refused by 2.1. M. The `TIMESTAMP` family binds beside a date column, so 2.1 is what refuses it.

**Open: none of the three shows these**
- `FILTER` or `ORDER BY` holding other data-driven statements than the `PIVOT` I tried.
- Combinations of `TREAT` with comments or Unicode blanks.
- Any text under a parser option or library version other than today's.

## 3. What becomes reachable

**Nothing more, in every text run.** The way of the text:
1. `serialize_sql` hands it to the library as data. It is parsed, not bound.
2. `bind_admit` puts the user's own text in a `SELECT` over a relation of no rows, on the same admission connection.
3. `build_sql` puts the same text in the `WHERE` over `read_parquet(?)`, on a stream connection of the same pool.

Each reading goes through the same transform function, which drops the same parts again. A dropped clause is therefore never bound and never run.

**What is new.** Text the walk never sees can pass admission and travel on, naming functions, files, tables or settings. It is inert. A comment beside `DATE '…'` can carry such words today, but a dropped clause is parsed SQL and a comment is not.

**The three conditions.**
- **Stage one stays in front.** With stage one bypassed (the product does not do that), a hidden `PIVOT` made one type and the log named the marker file 8 times during the bind. The walk does not stop this; the serialiser's refusal of a non-`SELECT` does.
- **The bundled library, v1.5.5.** A version that keeps or binds these clauses would change the answer.
- **Parser options.** The serialiser uses default options, and bind and scan use the connection's. The engine changes none today.

This is not proof over all texts. It rests on the source argument and about 106 texts plus 5 whole predicates.

## 4. A type of the same name

- **For a filter today: nothing.** The connections hold `date` three times, all internal: `memory.main`, `system.main`, `temp.main`. No user schemas, views or types exist, before or after a Parquet file is read (M).
- **What could bring one.** `read_parquet` made none. A project file carries only the filter's text. No product statement creates a type, a view or a schema, attaches a database, or changes the search path (search of engine and kernel source outside tests). An attached database could bring one, but the engine attaches none.
- **If one existed.** I made schema `s` with `s.date` as VARCHAR. `CAST('…' AS s.date)` still had 2.1's shape, but its type was VARCHAR and the binder refused it beside `d`. The call forms `s.date('…')` and `TREAT(… AS s.date)` stayed DATE. With the search path set to `s`, `DATE '…'` stayed DATE.
- So the approved spellings with a prefix are the ones a same-named type could affect. The call is not.
- **Where the prefix is lost.** For a call: in `TransformFuncCall`, for good. For a cast or literal: only in the tree, at serialisation (`TryDefaultBindTypeExpression` uses the name alone). The binder still reads it.

## 5. Posture

| | Call admitted | Call refused by a check of the text |
|---|---|---|
| (a) docs/09 | changes nothing in what a grant reaches, on answer 3's conditions | changes nothing: such a check can only refuse |
| (b) data plane (ADR-019, ADR-020) | changes nothing: tickets, token and origin do not read the filter's text | changes nothing |
| (c) page and `capabilities/` | changes nothing: no command or permission is involved | changes nothing |

ADR-021's consequence speaks of refusing "every function call outside two small, named sets". Judged by the node this still holds. Judged by the spelling it would not.

## What I tried, in order, to break the claim

1. Any prefix on the call: dropped, binds.
2. `read_csv` hidden in `FILTER` and in `ORDER BY`: admitted; 0 log lines name the file through bind and scan. Control, a direct read: 8 lines.
3. Unknown functions, columns and tables in dropped clauses: admitted, never bound.
4. Parameters in dropped clauses: refused by stage one.
5. A data-driven `PIVOT`: refused by stage one; reaches the file only with stage one bypassed.
6. Escapes from the wrapper: `… ORDER BY 1)) AND 1=1 --` and `… (WHERE 1=1)) OR (1=1` were refused by stage one. The second would bind and return every row without it. A comment inside `FILTER` was admitted and harmless.
7. The same inside an `IN` list: admitted, same single date.
8. `TREAT` and dot calls: `TREAT` admitted, dot calls refused.
9. A type of the same name and a changed search path: no effect on the call.
10. The other serialisation setting: the trees differ there.

## Short points

**Claims of the report**
- **Untrue.** "`CAST('…' AS TIMESTAMP)` and `TIMESTAMP '…'` bind beside `d`; the rest are refused by the binder." Its own log shows `TIMESTAMPTZ '2024-03-15'` binding.
- **Untrue.** "Three bind with a cast the library puts on the column" names four texts, and the log shows four.
- **Too wide.** "a schema that does not exist refused by the binder" holds for casts only; for the call it binds. The report did not ask this for the call. Its six call spellings are not the whole list.
- I checked and confirm its counts 27, 24 bound and 11 refused.

**Sentences of the form now untrue**
- Section 4, the row with `date('…')`: "refused as today" and "function or unknown column".
- Section 5, T1: `date('…')` listed under "refused also".
- Section 4, the row on a schema or catalogue that does not exist: true for casts and literals, not for the call or `TREAT`.
- Section 1, C1 "Exactly one construct": true by node, not by spelling.
- Section 2.9's proposed docs/09 text, on functions staying refused: true by node, not by spelling.
- Ruling ADV-2026-12-24-41 item 4 (not the form) sets the condition that a name with a schema that does not exist is refused. The call does not meet it.

**A check that could tell them apart**
- The tree cannot, under today's setting. The cast's place is empty for both the literal and the call. The constant's place points at the string, not at the word before it.
- So it would have to read the text before the constant. That is a second reader of SQL beside the parser, which ADR-021 decision 6 avoids (paraphrase).
- It could misjudge comments, blanks, parentheses, quoted names, named arguments, `DISTINCT` and `TREAT`. A clause after the constant is outside what it reads. Places also shift when the library replaces Unicode blanks (source).
- The tree under the `latest` setting does differ, but there `DATE '…'` arrives as `UNBOUND`, which is not 2.1's shape.

## The probe

- File `dates_read42_probe.rs`, 19690 bytes, sha256 045e1ad9225a5d42c556fa7df6bd62b6c67afb066f98e21c5253ab70e5ef3154. Its texts are those of answers 2 to 4.
- Command, in one shared hold with the floor check before and after: `timeout 2700 cargo test --locked -p spatial-engine --test dates_read42_probe -- --nocapture --test-threads=1`, target `D:/wt-targets/dates2-probe-1224`.
- Exit 0, 3 tests passed. They assert nothing about the library. The floor held before and after, and the hold was released.
- Log `D:/wt-data/dates2-1224/reads42/r/r-01-run.log`, 32911 bytes, sha256 ffd0ea5a6f2d1255c62609218cc5d954902c20feb7cd23eb545caa072720fdb0.
- The probe is copied to that folder and removed from the worktree. Status there: only `?? engine/tests/dates_filter_probe.rs`, nothing staged.

## Files

**Read:** the report, its log and probe, rulings 41 and 42, the form; `engine/src/predicate.rs`, `stream.rs`, `pool.rs`, `layout.rs`; parts of `kernel/src/session_history.rs`, `skp.rs`, `publish/mod.rs`; `capabilities/default.json`; docs/09; ADR-021; the library's transform, serialise, bind and grammar files named above.
**Read in part:** ADR-019 (context and the start of the decision) and ADR-020 (by search).
**Not read:** the architect's folder, the logs of the report's runs 1 and 3, the rest of the kernel and shell.

## Departures

- Before its only run I changed one line of the probe with `sed`, an explicit cast of a printed column.
- One command printed more than the tool shows; I cut it and ran it again.
- The bypass of stage one in the `PIVOT` case is the probe's own, not a way through the product.

No call was refused.

---

*Filed by the custodian as it arrived, (13383 bytes, sha256 13793d07651f153ccf15457fe57152c125e670c92e5d01cb32d16e1917363056). The second of the two reads ADV-2026-12-24-42 orders, made apart from the architect's, with one probe run of its own. It gives no verdict, by its brief, so it has no row in the gate log. The two reads differ in one word: on docs/09, if the call is admitted, the architect says changes, of the stated rule, and the reviewer says changes nothing, of what a grant reaches.*
