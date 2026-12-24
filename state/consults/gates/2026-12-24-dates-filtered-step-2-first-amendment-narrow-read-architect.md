VERDICT: PASS WITH NOTES — dates filtered, step 2, the first amendment, narrow read, architect: blocking 3; corrections 14; rows of the table right 13 of 13, not shown by any run or source 0; tests that hold what their row says 2 of 3; mutations right 1 of 3; a pin of the connection's statements sound no; more than the one construct reachable no; posture (a) changes (b) changes nothing (c) changes nothing

Reviewed: amendment-draft-2.md against main at b49a7190

Every test, mutation and app outcome below is a PREDICTION. I ran nothing. "Ran" means a filed report says so. "Tester" is the report of P1 and P2. "Reviewer" and "architect" are the two earlier narrow reads. Text without quotation marks is paraphrase.

REPORT PATH: state/consults/gates/2026-12-24-dates-filtered-step-2-first-amendment-narrow-read-architect.md

## What blocks

Each item is closed by the pairs named. None needs a redesign.

1. **M18 does not turn T11 red by the variant (Evidence; A8, A10).**
   - `parse_and_children` answers `FilterError::Unparsable` when the payload's `error` is not false.
   - The very next test, on a missing `statements` array, answers the same variant. With the first test skipped, T11 would very likely stay green.
   - That an error payload carries no `statements` is my knowledge of the library. I did not read it here.
   - T11 must hold the words of the detail. The reviewer's run has them: "Only SELECT statements can be serialized to json!"
2. **T12 has no mutation (Evidence; A9, A10).**
   - Class 9 of `docs/PREREGISTRATION-TEMPLATE.md` asks for tests "each with a mutation".
   - `Lease::connection` is `pub(crate)`, so a test in `engine/tests/` cannot take a pool connection itself.
   - `Dataset::duckdb_version` is public and asks `SELECT version()` on a pool lease. T12 goes through it, and the mutation goes there.
3. **Part 6 sends less to the human than item 4 of the approval does (Correctness; A13).**
   - Item 4: "A change to any of the three conditions comes back to me, and so does any text a gate finds that reaches more."
   - Part 6 calls only its last clause stop 1. A dropped part that is bound, run or opened is also more reach.
   - A change of a condition is blocked on sight in part 7, but only T12's message sends one of the three to the human.

## 1. The table of part 3

| Row | Answer | What shows it |
|---|---|---|
| the three spellings, case, quotes, blanks, comments | right | tester, ran |
| `main.date`, as cast and literal | right | tester ran the cast, reviewer the literal |
| `nosuch.date` as cast and literal, `pg_catalog.date` as cast | right | tester ran the casts, reviewer the literal; refused by the binder |
| `date('D')`, blank, quoted | right | tester, ran |
| the call with a prefix | right | tester ran `main`; reviewer ran the unknown ones |
| `x :=`, `DISTINCT`, `ALL`, `VARIADIC` | answer right, reason wrong for `x :=` | reviewer, ran. The name is not dropped: it becomes the constant's `alias`, and M16 rests on that (A5) |
| `ORDER BY`, `FILTER`, `EXPORT_STATE` | right | reviewer, ran |
| `TREAT`, four texts | right | reviewer, ran |
| `SETOF` | right | reviewer, ran |
| the calls and `TREAT` with `2024-3-15` | right | tester ran the plain call; the rest by source, the node being the same with another text. T10 sees them at the build |
| column, NULL, number, call, subquery, `x'…'` inside | right | reviewer ran all; tester ran a column, NULL and a call. By the tester's `x'…'::DATE`, `date(x'…')` should read S1 and the others `CAST` |
| two arguments, none, star, parameters, `OVER` | right | reviewer, ran. Three different refusals |
| the neighbours for times and timestamps | refused: right; the stage is disputed | see below |

**The two probes differ on the last row.**
- For `time('…')` and `timestamp('…')` the tester has a refusal by the parser. For `interval('1 day')` the tester has a cast to INTERVAL.
- The reviewer has a `FUNCTION` node for all three.
- Every reading refuses. T10 wants the variant and the construct, so the table must say this (A4, A6).

**Spellings the earlier reads name and the table lacks.**
- Admitted, and in my pairs: `date(x => 'D')`; `pg_catalog.date('D')`, which binds although the cast with that prefix does not; `d.date('D')`, a prefix that looks like a column.
- Admitted, fit for T10 at the worker's choice: brackets, `$$…$$`, `E'…'` and joined text inside the call; `memory.date`; `"system".main.date`.
- Refused: `date(DISTINCT *)`, `DATE(3) 'D'`, `WITHIN GROUP`, `IGNORE NULLS`, dot calls, prefixes of three parts.

None is a new kind.

## 2. Part 2, sentence by sentence

| Sentence | Answer |
|---|---|
| Section 0, the table, and C1 | true of C1; section 0's table does not hold those words (A2) |
| C5 | true, but too narrow: `TREAT('…' AS DATE)` holds no written cast either (A3) |
| the row with `date('…')`; the four that stay refused | true |
| the row on a schema before `date` | true |
| the row with `x'…'::DATE` | true (tester: same shape, other text) |
| three more ways to a cast node | true for the call and `TREAT`; cannot say for `interval('…')`, where the probes differ (A4) |
| T1 | true |

**Left untrue by the approval and not named:**
- Section 0 calls item 3 "the whole mandate". ADV-2026-12-24-49 now stands beside it.
- Section 8, item 10, blocks "A statement in docs/09, ADR-021 or SKP-V0 wider than item 3." Read by the letter, it would block the words the approval orders. A2 covers both.
- Form 2.3 brings the doc of `bind_admit` current for what a walked text can hold. That doc rests the safety of putting the text into SQL on there being nothing else in it. After this piece a dropped clause is in the text and never walked. The doc of `referenced_columns` has the same gap (A1).

## 3. T10, T11 and T12

- **T10: not yet as described.** It can be written with `write_date_column` and reaches its assertion. But it is to hold the variant and the whole construct of each refusal, and three rows say only "refused". A6 gives them. The spelling must also stand beside `d`, since a date alone is not BOOLEAN (A7).
- **T11: holds its row.**
  - The ids are right by the fixture: 9 to 14 are the late stored days, 15 is 2024-03-15, 16 is missing, and `zone` is "a" on odd ids.
  - Its way of telling a dropped clause from a kept one is sound: a kept clause would give 9, 11, 13, 15, or a node that the walk refuses.
  - A part that is looked up or opened would end in an error, because the column, the function and the file do not exist.
  - It covers only `FILTER` among the kinds. A8 adds one `ORDER BY` and one `TREAT`.
- **The `PIVOT` refusal: right by the code.** The library makes more than one statement of it (architect, source) and refuses to serialise it (reviewer, ran). `structural_admit` returns that error before its loop over `walk_expr`, and `bind_admit` is never called.
- **T12: holds its row**, through `Dataset::duckdb_version`. Several filed reports show `SELECT version()` giving `v1.5.5`.

## 4. M16, M17 and M18

| # | Answer |
|---|---|
| M16 | right: `date(x := 'D')` carries the alias `x`, would be refused as `CAST`, and T10 expects it admitted |
| M17 | it would turn T11's ids red, but it changes the test's text and shows nothing about the product. The template asks for one mutation that makes the test fail by name; every other row of section 5 changes product code. This is a **control**, and better as an assertion that stays (A8) |
| M18 | the change is right, the claimed way of turning red is not (item 1 above; A10) |

M17's number goes to T12's missing mutation.

## 5. The question of ruling 58, item 4

**Not sound.** A test of `CONFIGURE_SQL` pins one constant, so it misses a parser setting made anywhere else and fails for every setting that has nothing to do with the parser.

| Would it see | Answer |
|---|---|
| a new setting in `CONFIGURE_SQL` | yes |
| a second statement in `configure_new` | no |
| the connection's own opening configuration | no; `Connection::open_in_memory` is called apart from the constant |
| a statement of another module | no, and this is real: `prepare_float_filter` in `engine/src/stream.rs` already runs settings of its own on the stream connection that carries the filter |
| a changed default of the library | no; T12 sees the new version |

- **Cost.** The three settings of today concern extensions and GeoParquet, none the parser. A pin would send every later hardening of that kind to the human under item 4, which speaks of the parser's options.
- **What holds the condition instead.** T10 and T11 run through the product's own admission and stream connections. A setting that changes how one of their texts is read fails them, wherever it is made. A setting that changes only other texts is not seen. That gap stays with item 14 of section 8, which A14 words for any module.

No T13. The sentence for the amendment is in A11.

## 6. Parts 5 to 10

- **Part 5:** true, and in line with items 2 and 3. Its limitation sentence covers parts inside or after the call. A schema name before `date`, and what stands round `DATE` in `TREAT`, are dropped too, and ruling 58 item 3 counts the latter as covered (A12).
- **Part 6:** decidable; too narrow on what goes to the human (blocking 3).
- **Part 7:** 12, 13 and 15 are decidable and right. 14 needs "any module" (A14).
- **Part 8:** true. A single card's text is sent as typed (`filterClauses.ts`), and the ids follow T11.
- **Part 9:** adds up. Tests 590 and 90 are 680 under 730; documents 75 and 15 are 90 under 110.
- **Part 10:** true. P1 and P2 share one report, so "three reports" will be two files.
- **The human's message:** item 1 is in part 3; item 2 and item 3 in part 5; item 4 in parts 4, 6 and 7, with the gap above; item 5 in part 6. Nothing else is left out.

## 7. Posture

- (a) docs/09: **changes.** One construct joins the predicate allowlist, and the rule on functions holds for what the library reads and not for the spelling. That is what the human approved and no more. By the runs and the source filed, what a filter can reach does not grow.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): **changes nothing.**
- (c) What the page may call, and `capabilities/`: **changes nothing.**

## The pairs

**A1** — part 1. NOT BLOCKING

OLD
```
**1. The change (section 2).** No product line is added. `date_cast_text` stays as 2.1 has it: it judges the node, and the node is one for every spelling below. No code reads the filter's text to tell the spellings apart.
```
NEW
```
**1. The change (section 2).** No line of product code is added. `date_cast_text` stays as 2.1 has it: it judges the node, and the node is one for every spelling below. No code reads the filter's text to tell the spellings apart. Two docs in `engine/src/predicate.rs` say also that a part the library drops is in the admitted text and not in the tree: that of `bind_admit`, whose reason for putting the text into SQL is then that the first stage lets one `SELECT` pass and that the library drops the part at each reading; and that of `AdmittedPredicate::referenced_columns`, which does not list a column that only a dropped part names.
```

**A2** — part 2, first point. NOT BLOCKING

OLD
```
- Section 0, the table, and C1: "exactly one construct" is said of the node that the library returns, not of the spelling.
```
NEW
```
- Section 0: the mandate is item 3 together with ADV-2026-12-24-49, and item 10 of section 8 measures the documents by both.
- C1: "Exactly one construct" is said of the node that the library returns, not of the spelling.
```

**A3** — part 2, C5. NOT BLOCKING

OLD
```
- C5: a text written `date('…')` holds no written cast and no longer gets today's answer. It is one of the texts C5 excepts.
```
NEW
```
- C5: a text written `date('…')` or `TREAT('…' AS DATE)` holds no written cast and no longer gets today's answer. It is one of the texts C5 excepts.
```

**A4** — part 2, the ways to a cast node. NOT BLOCKING

OLD
```
- Section 4 has three more ways to a cast node: a call named `date`, `TREAT`, and `interval('…')`, which is refused by its target.
```
NEW
```
- Section 4 has two more ways to the admitted node: a call named `date`, and `TREAT`. By the run of P1 `interval('…')` gives a cast node too, refused by its target; the reviewer's read has a function node for it, refused as every function is.
```

**A5** — part 3, the prefix row and the row of words inside the call. NOT BLOCKING

OLD
```
| `main.date('D')`, `nosuch.date('D')`, `nosuchcat.nosuch.date('D')` | admitted; the prefix is dropped |
| `date(x := 'D')`, `date(DISTINCT 'D')`, `date(ALL 'D')`, `date(VARIADIC 'D')` | admitted; the word before the text is dropped |
```
NEW
```
| `main.date('D')`, `pg_catalog.date('D')`, `nosuch.date('D')`, `nosuchcat.nosuch.date('D')`, `d.date('D')` | admitted; the prefix is dropped unread, also where a cast with the same prefix is refused |
| `date(DISTINCT 'D')`, `date(ALL 'D')`, `date(VARIADIC 'D')` | admitted; the word before the text is dropped |
| `date(x := 'D')`, `date(x => 'D')` | admitted; the name becomes the constant's `alias`, which 2.1 lets hold anything |
```

**A6** — part 3, the last three rows. NOT BLOCKING

OLD
```
| `date(d)`, `date(NULL)`, `date(20240315)`, `date(lower('D'))`, `date((SELECT 'D'))`, `date(x'…')` | refused |
| `date('D', 1)`, `date()`, `date(*)`, `date(?)`, `date('D' ORDER BY ?)`, `date('D') OVER ()` | refused |
| `time('…')`, `timestamp('…')`, `timestamptz('…')`, `datetime('…')`, `interval('…')`, `TREAT('…' AS TIMESTAMP)` | refused |
```
NEW
```
| `date(d)`, `date(NULL)`, `date(20240315)`, `date(lower('D'))`, `date((SELECT 'D'))` | refused, construct `CAST` |
| `date(x'…')` | refused, S1, as `x'…'::DATE` is |
| `date('D', 1)`, `date()`, `date(*)` | refused by the parser, `Unparsable` |
| `date(?)`, `date('D' ORDER BY ?)` | refused, the construct of a bind parameter |
| `date('D') OVER ()` | refused, the construct of an unrecognized node class, `WINDOW` |
| `timestamptz('…')`, `datetime('…')`, `TREAT('…' AS TIMESTAMP)` | refused, the construct of a function call |
| `time('…')`, `timestamp('…')`, `interval('…')` | refused; the two probes differ on the stage. The run of P1 has the parser for the first two and construct `CAST` for the third, the reviewer's read a function call for all three. T10 takes the one it sees |
```

**A7** — part 4, T10. NOT BLOCKING

OLD
```
| T10 | `every_spelling_the_library_reads_as_the_one_date_is_admitted_and_its_neighbours_are_not` | `engine/tests/date_filter.rs` | the whole table of 3 through `AdmittedPredicate::admit`: for each refusal its variant, and for `ConstructNotAdmitted` the whole construct |
```
NEW
```
| T10 | `every_spelling_the_library_reads_as_the_one_date_is_admitted_and_its_neighbours_are_not` | `engine/tests/date_filter.rs` | the whole table of 3 through `AdmittedPredicate::admit`, each spelling at the right of `d >=`: for each refusal its variant, and for `ConstructNotAdmitted` the whole construct |
```

**A8** — part 4, T11. BLOCKING

OLD
```
| T11 | `what_is_dropped_beside_a_date_never_reaches_the_rows_and_a_second_statement_is_refused` | same | over `write_date_column`: `d >= date('2024-03-15') FILTER (WHERE zone = 'a')` gives ids 9 to 15, the same as without the clause, and not 9, 11, 13, 15; the same rows for a clause that names an unknown column, an unknown function, and `read_csv` of a file that does not exist; `AdmittedPredicate::referenced_columns` names `d` alone. And a `FILTER` that holds a `PIVOT` without an `IN` list is refused by the first stage, before the walk |
```
NEW
```
| T11 | `what_is_dropped_beside_a_date_never_reaches_the_rows_and_a_second_statement_is_refused` | same | over `write_date_column`, streamed as in T6: `d >= date('2024-03-15') FILTER (WHERE zone = 'a')` gives ids 9 to 15, the same as without the clause; beside it, as the control that the ids tell a dropped clause from a kept one, `d >= date('2024-03-15') AND zone = 'a'` gives 9, 11, 13, 15. Ids 9 to 15 also for a clause that names an unknown column, an unknown function, and `read_csv` of a file that does not exist, for `date('2024-03-15' ORDER BY nosuch)` and for `TREAT('2024-03-15' AS nosuch.date)`; `AdmittedPredicate::referenced_columns` names `d` alone. And a `FILTER` that holds a `PIVOT` without an `IN` list is refused by the first stage, before the walk: `FilterError::Unparsable`, whose detail holds `Only SELECT statements can be serialized to json!` |
```

**A9** — part 4, T12. BLOCKING

OLD
```
| T12 | `the_bundled_library_is_the_one_the_date_spellings_were_read_against` | same | `SELECT version()` on a pool connection is `v1.5.5`; the message of the failure says that ADV-2026-12-24-49 item 4 sends a change of version to the human |
```
NEW
```
| T12 | `the_bundled_library_is_the_one_the_date_spellings_were_read_against` | same | `Dataset::duckdb_version`, which asks `SELECT version()` on a pool connection, gives `v1.5.5`; the message of the failure says that ADV-2026-12-24-49 item 4 sends a change of version to the human |
```

**A10** — part 4, M17 and M18. BLOCKING

OLD
```
| M17 | T11's own clause text changed so that the condition stands outside the call, `AND zone = 'a'` | T11, by its ids: shows that the ids tell a dropped clause from a kept one |
| M18 | `parse_and_children`: skip the test of the payload's `error` | T11, the `PIVOT` text, by the variant |
```
NEW
```
| M17 | `Dataset::duckdb_version`: the statement becomes `SELECT 'v0.0.0'` | T12 |
| M18 | `parse_and_children`: skip the test of the payload's `error` | T11, the `PIVOT` text, by the words of the detail; the variant alone can stay `Unparsable`, which the next test of that function gives too |
```

**A11** — part 4, after T8. NOT BLOCKING

OLD
```
T8 stays as it is. Its oracle judges the node and forgives these spellings for the same reason.
```
NEW
```
T8 stays as it is. Its oracle judges the node and forgives these spellings for the same reason.

No test pins the parser's options, the third condition of the approval: a test of `CONFIGURE_SQL` would miss a setting made anywhere else, as `engine/src/stream.rs` makes its own on stream connections, and would fail for settings that have nothing to do with the parser; item 14 of part 7 holds the condition, and T10 and T11 fail if a setting changes how one of their texts is read.
```

**A12** — part 5. NOT BLOCKING

OLD
```
**5. Documents (2.9).** docs/09, ADR-021 and section 7.4 of SKP-V0 say that the rule holds for what the library reads and not for how a text is spelled, and name the spellings, `SETOF` with the others. `KNOWN-LIMITATIONS.md` says that parts written inside or after a date written like a call are ignored without a message, with an example. All words are the advisor's, fenced after the build gates. The proposed docs/09 paragraph of 2.9 is not to be used as it stands: its clause on functions is true of the node and not of the text.
```
NEW
```
**5. Documents (2.9).** docs/09, ADR-021 and section 7.4 of SKP-V0 say that the rule holds for what the library reads and not for how a text is spelled, and name the spellings, `SETOF` with the others. `KNOWN-LIMITATIONS.md` says that parts written inside or after a date written like a call are ignored without a message, with an example; its words cover also a schema name before `date` in a call, and what stands round `DATE` in `TREAT`. All words are the advisor's, fenced after the build gates. The proposed docs/09 paragraph of 2.9 is not to be used as it stands: its clause on functions is true of the node and not of the text.
```

**A13** — part 6. BLOCKING

OLD
```
**6. Unchanged, and what would undo it (section 6).** Everything section 6 declares unchanged stays so. This amendment falls if a spelling of the table gives another node or other rows, if a dropped part is bound, run or opened, or if any text reaches more than `DATE '2024-03-15'` does. The last is stop 1, and goes to the human.
```
NEW
```
**6. Unchanged, and what would undo it (section 6).** Everything section 6 declares unchanged stays so. This amendment falls if a spelling of the table gives another node or other rows, if a dropped part is bound, run or opened, or if any text reaches more than `DATE '2024-03-15'` does. The last two are stop 1, and go to the human. So does a change to any of the three conditions of the approval (its item 4): the first stage of the check in front, the version of the bundled library, the parser's options.
```

**A14** — part 7. NOT BLOCKING

OLD
```
**7. Block on sight (added to section 8).** 12. A reader of the filter's own text, beside the library's, that tells the spellings apart. 13. The first stage of the check moved, skipped or made to accept more than one `SELECT`. 14. A parser option set on a pool connection. 15. Another version of the bundled library in the same pull request.
```
NEW
```
**7. Block on sight (added to section 8).** 12. A reader of the filter's own text, beside the library's, that tells the spellings apart. 13. The first stage of the check moved, skipped or made to accept more than one `SELECT`. 14. A parser option set on a pool connection, at its opening or by a statement of any module. 15. Another version of the bundled library in the same pull request.
```

## For the advisor

1. The two probes differ on `time('…')`, `timestamp('…')` and `interval('…')`. All are refused either way. A4 and A6 state both answers and let T10 settle it, with no new run.
2. T13: not sound, for the reason in topic 5. The gap that stays: a parser option that changes only texts outside T10 and T11 is caught by a gate's eye, not by a test.
3. The limitation's words: whether they name the schema name before `date` and the parts of `TREAT` (A12).
4. ADR-021's consequence rests the docs/09 boundary on refusing "every function call outside two small, named sets". The dated note should say that this now holds of the tree. It could also say that the depth ceiling does not see a dropped part, while the byte ceiling does.
5. ADV-2026-12-24-58, which the amendment cites by path, is not on main at b49a7190. It must be there before or with the append.

## Files read

- The amendment draft and ruling-58.md.
- On main at b49a7190, whole: the form; the report of P1 and P2; both narrow reads; the approved text; the human's message; ADV-2026-12-24-42; `engine/src/pool.rs`; `docs/PREREGISTRATION-TEMPLATE.md`.
- In part: `engine/src/predicate.rs` (its first 1410 lines), `engine/src/stream.rs`, `engine/src/dataset.rs`, `engine/src/fixture.rs`, `engine/tests/admission_property_campaign.rs`, docs/09.
- By search only: ADR-019, ADR-020, ADR-021, the step 1 form (the fixture's row), `filterClauses.ts`, `capabilities/`, `kernel/src/session_history.rs`.

## Not read

- The library's own source and the probes' logs. Both lie outside the places this read may search.
- The rest of `predicate.rs`, the kernel beyond that search, ADV-2026-12-24-41, and the form gates' reports.
- The reviewer's report on this amendment. I did not look for it.

## Departures

None.

No call was refused.

---

*Filed by the custodian as it arrived, (23141 bytes, sha256 1582d99d7381839381c488b9cb7a0f4dfb9ba68f5baaf920d328ccff86f1061b). A script put its fourteen pairs into the draft alone: every OLD stands there once. The first line counts three blocking matters; four pairs close them. The pairs go to the advisor in one list with the reviewer's.*
