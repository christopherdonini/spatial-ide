VERDICT: PASS WITH NOTES — dates filtered, step 2, the first amendment, narrow read, reviewer: blocking 3; corrections 11; rows of the table right 13 of 13, not shown by any run or source 0; tests that hold what their row says 2 of 3; mutations right 1 of 3; a pin of the connection's statements sound yes; more than the one construct reachable no; posture (a) changes (b) changes nothing (c) changes nothing
Reviewed: amendment-draft-2.md against main at b49a7190

REPORT PATH: state/consults/gates/2026-12-24-dates-filtered-step-2-first-amendment-narrow-read-reviewer.md

I ran no test, mutation or app. Every such outcome below is a PREDICTION. The draft's sha256 matched.
"P1" is the probe report, "RR" the reviewer's earlier read (it had one run of its own), "AR" the architect's earlier read.

## What blocks

1. **Correctness (R1).** After the approval, a guarantee in the code's own doc becomes untrue. The doc of `bind_admit` says it is safe to put the text into SQL because the text "can contain nothing but column references, literals," and the admitted constructs. A dropped `FILTER` can hold any function, file name or subquery. Section 2.3 has that doc brought current only for what a walked text holds. Part 1's "No product line is added" would keep the worker from correcting it.
2. **Evidence (R7, R8): M18 does not turn T11 red as written.** With the test of `error` skipped, `parse_and_children` finds no `statements` and still returns `Unparsable`. The variant is the same, so the test stays green. A recorded error payload in state/cut-archive/CUT-STATE-sqlfilter-panels-publish.md has no `statements` key. For the same reason, a merely misspelled `PIVOT` would pass T11. The words of `detail` must be asserted.
3. **Evidence (R7, R8): T12 has no mutation, and M17 is not one.** The template's section 4 and class 9 ask one mutation for each new test. M17 edits T11's text.

## 1. The table, row by row

| Row | Answer | Shown by |
|---|---|---|
| the three spellings, case, quotes, blanks, comments | right | P1, RR |
| `main.date`, cast and literal | right | P1 cast, RR literal |
| `nosuch.date` twice, `pg_catalog.date` cast | right | P1, RR |
| plain call, three ways | right | P1 |
| call with a prefix | right | P1 `main`, RR the others |
| named argument, `DISTINCT`, `ALL`, `VARIADIC` | right | RR |
| `ORDER BY`, `FILTER`, `EXPORT_STATE` | right | RR |
| `TREAT`, four ways | right | RR |
| `SETOF` | right | RR |
| the bad text | right | P1 for the plain call; the rest by the same node and 2.2 |
| `date(d)` and so on | right | P1, RR; but two constructs in one row |
| `date('D', 1)` and so on | right | P1, RR; three kinds of refusal in one row |
| the neighbours | right | P1, RR; they differ on how |

- **No row must first be seen in a run.** T10 confirms the unrun combinations at the build.
- **T10 asks the variant and the whole construct, but the last three rows say only "refused".** Then the expected value would come from the product. R6 states each one.
- **The runs differ on one row.** P1 saw the parser refuse `time(…)` and `timestamp(…)`, and a cast for `interval(…)`. RR lists all three as function nodes. Both refuse them, so only T10's expected variant is open.
- **`date(x'…')`:** by P1's node for `x'…'::DATE` the constant is a text, so the refusal is S1 and not `CAST`. For the call this is by source, not by a run.
- **Missing spellings the earlier reads name:** `pg_catalog.date('D')` (it binds, while the cast is refused), `d.date('D')`, `date(x => 'D')`, a catalogue before the type (`memory.main.date`), and brackets or `$$` inside the call. R4 and R5 add them. They are of kinds the table already has.

## 2. Part 2, sentence by sentence

| Sentence | Answer |
|---|---|
| Section 0, the table, and C1 | true of C1; the quoted words do not stand in the table of section 0 (R2) |
| C5 | true |
| Section 4, `date('…')` and the four that stay refused | true (`current_date` as an unknown column, the others as functions) |
| Section 4, a schema before `date` | true |
| Section 4, `x'…'::DATE` | true; the row's `'…'::BLOB::DATE` stays `CAST` |
| Three more ways to a cast node | true by P1 and AR; RR lists `interval` otherwise |
| T1 | true |

**Other sentences the approval leaves untrue or too narrow:**
- 2.3's order for the doc of `bind_admit` (R1).
- 2.10, posture (a): it names only the first approval (R3).
- Section 8, item 10: read literally, it would block on sight the document words the human now orders (R3).

## 3. T10, T11, T12

- **T10** holds and can be written over `write_date_column`, which step 1 brings. `admit` returns the variants it needs.
- **T11** holds for the rows and for `referenced_columns`. Its `PIVOT` half does not until the words are asserted.
- **T12** holds and can be written. A lease's connection is `pub(crate)`, so a test in engine/tests cannot reach it, but `Dataset::duckdb_version` is `pub` and asks exactly this on a pool lease. R7 names it.
- **The `PIVOT` refusal is right by the code.** RR's run shows the library's serialiser refusing it. `parse_and_children` then returns `Unparsable` before `walk_expr`, `namespace_admit` and `bind_admit`. Variant and words together tell it from the walk and from the binder.
- **A wrong version that passes T1 to T12 together:** `configure_new` runs one more statement, `SET integer_division=true`. RR says the serialiser uses default options, and the bind and the scan use the connection's. The check would then judge `/` in `n / 2 > 1` while the scan runs whole-number division. No date text changes, so all twelve stay green, and condition three is broken. The effect of that setting is my knowledge of the library, not read here. T13 is the test that sees it.

## 4. M16, M17, M18

- **M16:** right. T10 expects `date(x := 'D')` admitted and gets `CAST`.
- **M17:** T11 would go red by its ids, but the product is unchanged. Section 5's table lists exact changes to the product. It is a control and belongs inside T11, as T6 has one. R7 puts it there, and R8 gives the number to a mutation for T12.
- **M18:** wrong as written; see block 2.

## 5. The question of ruling 58, item 4

**Sound, if the test compares the settings in force and not the text of `CONFIGURE_SQL`:** it then sees every setting made before a lease is handed out, by whatever statement.

| Way a setting gets in | Pin of the text | Pin of the settings in force |
|---|---|---|
| an edit of `CONFIGURE_SQL` | sees it | sees it |
| a second statement in `configure_new` | no | sees it |
| the opening configuration there | no | sees it |
| a statement of another module after the lease | no | no; block-on-sight 14 |
| a changed default of the library | no | no; it comes with a version, so T12 |

- The fourth way is real. engine/src/stream.rs already sets `disabled_optimizers` on leased connections, though that is no parser option. R10 says so.
- **Cost:** it also fails for a new setting that the parser does not read. The remedy is one line in its list with a reason. Worth taking, because the question is asked at the moment it matters.
- **Not yet seen:** that `duckdb_settings()` gives exactly three differing rows. If the first run shows more, that goes to the advisor, and the list is not widened to pass.
- T13 and M19 stand ready in R7 and R8.

If the architect says not sound, drop the T13 row, the M19 row, the last sentence of R10 and the T13 clause of R11. The amendment then carries: "No test pins the parser's options: a pin at the lease does not see a setting made after it, so item 14 of section 8 stands alone."

## 6. Parts 5 to 10

- **5:** true and decidable; items 2 and 3 of the message are covered.
- **6:** true, but it leaves out part of item 4. A change to any of the three conditions goes to the human; the draft says so only for the version, in T12's message (R9).
- **7:** right; the numbers follow section 8's eleven.
- **8:** true, as T11.
- **9:** true. 590 + 90 + 35 is under 730; 75 + 15 is under 110 (R11).
- **10:** true.
- Item 1 (the date still held to its form) is the S1 row. Item 5 needs no line.
- **Documentation, before the merge:** the amendment cites the file of ADV-2026-12-24-58 in state/directives/. That file is not on main at b49a7190. It must be filed before or with the append.

## 7. Posture

- **(a) docs/09: changes.** One construct joins the allowlist, and the rule on functions is read of what the library reads. This is what the human approved and no more. `SETOF` is in by ADV-2026-12-24-58 item 2, which the human can overturn. What a filter can reach does not change, on the three conditions.
- **(b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.** The ticket carries the filter as before.
- **(c) What the page may call, and capabilities/: changes nothing.** Same command and same text field; default.json is not touched.

## The pairs

None touches the human's own words.

**R1** — part 1, the change. BLOCKING

OLD
```text
**1. The change (section 2).** No product line is added. `date_cast_text` stays as 2.1 has it: it judges the node, and the node is one for every spelling below. No code reads the filter's text to tell the spellings apart.
```
NEW
```text
**1. The change (section 2).** No line of code is added. `date_cast_text` stays as 2.1 has it: it judges the node, and the node is one for every admitted spelling below. No code reads the filter's text to tell the spellings apart. Two docs in `engine/src/predicate.rs` join the list of 2.3 in this sense, because the approval makes them untrue of the text: the doc of `bind_admit`, which rests its safety on what the text can contain, and the doc of `referenced_columns`. They say that a part the library drops beside a written date can stand in the text, was not walked, gives no name to `referenced_columns`, and is dropped again at the bind and at the scan.
```

**R2** — part 2, first point. NOT BLOCKING

OLD
```text
- Section 0, the table, and C1: "exactly one construct" is said of the node that the library returns, not of the spelling.
```
NEW
```text
- The title, section 0 and C1: "one form" and "one construct" are said of the node that the library returns, not of the spelling. The table of section 0 does not list every spelling.
```

**R3** — part 2, last point, and two points after it. NOT BLOCKING

OLD
```text
- T1: `date('…')` moves from the refused texts to the admitted ones, and T10 holds it with the others.
```
NEW
```text
- T1: `date('…')` moves from the refused texts to the admitted ones, and T10 holds it with the others.
- Section 2.10, posture (a): changes, by both approvals. One construct joins the allowlist, and the rule on functions holds for what the library reads, not for how a text is spelled. (b) and (c) stay as they are.
- Section 8, item 10: item 3 is meant as ADV-2026-12-24-49 reads it, so that naming the spellings is not a statement wider than it.
```

**R4** — part 3, second row. NOT BLOCKING

OLD
```text
| `CAST('D' AS main.date)`, `main.date 'D'` | admitted |
```
NEW
```text
| `CAST('D' AS main.date)`, `main.date 'D'`, `CAST('D' AS memory.main.date)` | admitted |
```

**R5** — part 3, the three rows of the calls. NOT BLOCKING

OLD
```text
| `date('D')`, `DATE ('D')`, `"date"('D')` | admitted |
| `main.date('D')`, `nosuch.date('D')`, `nosuchcat.nosuch.date('D')` | admitted; the prefix is dropped |
| `date(x := 'D')`, `date(DISTINCT 'D')`, `date(ALL 'D')`, `date(VARIADIC 'D')` | admitted; the word before the text is dropped |
```
NEW
```text
| `date('D')`, `DATE ('D')`, `"date"('D')`, `date(('D'))`, `date($$D$$)` | admitted |
| `main.date('D')`, `pg_catalog.date('D')`, `nosuch.date('D')`, `nosuchcat.nosuch.date('D')`, `d.date('D')` | admitted; the prefix is dropped |
| `date(x := 'D')`, `date(x => 'D')`, `date(DISTINCT 'D')`, `date(ALL 'D')`, `date(VARIADIC 'D')` | admitted; the word before the text is dropped |
```

**R6** — part 3, the four rows of refusals. NOT BLOCKING

OLD
```text
| each of the calls and `TREAT` with `2024-3-15` | refused, S1 |
| `date(d)`, `date(NULL)`, `date(20240315)`, `date(lower('D'))`, `date((SELECT 'D'))`, `date(x'…')` | refused |
| `date('D', 1)`, `date()`, `date(*)`, `date(?)`, `date('D' ORDER BY ?)`, `date('D') OVER ()` | refused |
| `time('…')`, `timestamp('…')`, `timestamptz('…')`, `datetime('…')`, `interval('…')`, `TREAT('…' AS TIMESTAMP)` | refused |
```
NEW
```text
| each of the calls, `TREAT` and `SETOF` with `2024-3-15`; `date(x'…')`, whose constant is a text to the library as in 2 | refused, S1 |
| `date(d)`, `date(NULL)`, `date(20240315)`, `date(lower('D'))`, `date((SELECT 'D'))` | refused, `CAST` |
| `date('D', 1)`, `date()`, `date(*)` | refused by the parser, `Unparsable` |
| `date(?)`, `date('D' ORDER BY ?)` | refused by the first stage, a bind parameter |
| `date('D') OVER ()` | refused, a node class the walk does not know, `WINDOW` |
| `timestamptz('…')`, `datetime('…')`, `TREAT('…' AS TIMESTAMP)` | refused, a function call |
| `time('…')`, `timestamp('…')`, `interval('…')` | refused; by P1 the parser refuses the first two and the third is `CAST`, by the reviewer's earlier read each is a function call: T10 says which it is, and none is S1 |
```

**R7** — part 4, the rows of T11 and T12, and T13. BLOCKING for T11; the row of T13 stands only if the architect also says that the pin is sound

OLD
```text
| T11 | `what_is_dropped_beside_a_date_never_reaches_the_rows_and_a_second_statement_is_refused` | same | over `write_date_column`: `d >= date('2024-03-15') FILTER (WHERE zone = 'a')` gives ids 9 to 15, the same as without the clause, and not 9, 11, 13, 15; the same rows for a clause that names an unknown column, an unknown function, and `read_csv` of a file that does not exist; `AdmittedPredicate::referenced_columns` names `d` alone. And a `FILTER` that holds a `PIVOT` without an `IN` list is refused by the first stage, before the walk |
| T12 | `the_bundled_library_is_the_one_the_date_spellings_were_read_against` | same | `SELECT version()` on a pool connection is `v1.5.5`; the message of the failure says that ADV-2026-12-24-49 item 4 sends a change of version to the human |
```
NEW
```text
| T11 | `what_is_dropped_beside_a_date_never_reaches_the_rows_and_a_second_statement_is_refused` | same | over `write_date_column`: `d >= date('2024-03-15') FILTER (WHERE zone = 'a')` gives ids 9 to 15, the same as without the clause; as a control in the same test, the condition written outside the call, `AND zone = 'a'`, gives 9, 11, 13, 15; the same rows, 9 to 15, for a clause that names an unknown column, an unknown function, and `read_csv` of a file that does not exist; `AdmittedPredicate::referenced_columns` names `d` alone. And a `FILTER` that holds a `PIVOT` without an `IN` list is refused by the first stage, before the walk: `Unparsable`, and its `detail` holds `Only SELECT statements can be serialized to json!`, so that a text that is merely misspelled does not pass for it |
| T12 | `the_bundled_library_is_the_one_the_date_spellings_were_read_against` | same | `Dataset::duckdb_version`, which asks `SELECT version()` on a pool connection, is `v1.5.5`; the message of the failure says that ADV-2026-12-24-49 item 4 sends a change of version to the human |
| T13 | `a_leased_connection_differs_from_a_bare_one_in_three_settings_and_no_other` | `engine/src/pool.rs`, its test module alone; it counts as a test and is no second product file | for each of the three lease classes, every name and value of `duckdb_settings()` on a leased connection beside those of a bare `Connection::open_in_memory()`: the rows that differ are `autoinstall_known_extensions`, `autoload_known_extensions` and `enable_geoparquet_conversion`, each `false`, and no other. The message of the failure names the row and says: if the library's parser reads this setting, ADV-2026-12-24-49 item 4 sends the change to the human; if not, it joins this list with its reason |
```

**R8** — part 4, the rows of M17 and M18, and M19. BLOCKING; the row of M19 stands or falls with T13

OLD
```text
| M17 | T11's own clause text changed so that the condition stands outside the call, `AND zone = 'a'` | T11, by its ids: shows that the ids tell a dropped clause from a kept one |
| M18 | `parse_and_children`: skip the test of the payload's `error` | T11, the `PIVOT` text, by the variant |
```
NEW
```text
| M17 | `Dataset::duckdb_version`, `engine/src/dataset.rs`: `SELECT version()` becomes `SELECT 'v1.5.6'` | T12, by its message |
| M18 | `parse_and_children`: skip the test of the payload's `error` | T11, the `PIVOT` text, by the words of `detail`: the text is still refused as `Unparsable`, because the payload has no `statements`, so the variant alone would stay green |
| M19 | `ConnectionPool::configure_new`: after `configure_connection`, one more line, `apply_configuration(&conn, "SET integer_division=true")?;` | T13, by its list. `CONFIGURE_SQL` is unchanged by it, so a comparison of that text would stay green |
```

**R9** — part 6. NOT BLOCKING

OLD
```text
**6. Unchanged, and what would undo it (section 6).** Everything section 6 declares unchanged stays so. This amendment falls if a spelling of the table gives another node or other rows, if a dropped part is bound, run or opened, or if any text reaches more than `DATE '2024-03-15'` does. The last is stop 1, and goes to the human.
```
NEW
```text
**6. Unchanged, and what would undo it (section 6).** Everything section 6 declares unchanged stays so. This amendment falls if a spelling of the table gives another node or other rows, if a dropped part is bound, run or opened, or if any text reaches more than `DATE '2024-03-15'` does. The last is stop 1, and goes to the human. So does a change to any of the three conditions of ADV-2026-12-24-49, by its item 4: the first stage of the check stays in front, the bundled version of the library, and the parser's options as they are.
```

**R10** — part 7. NOT BLOCKING; the last sentence stands or falls with T13

OLD
```text
**7. Block on sight (added to section 8).** 12. A reader of the filter's own text, beside the library's, that tells the spellings apart. 13. The first stage of the check moved, skipped or made to accept more than one `SELECT`. 14. A parser option set on a pool connection. 15. Another version of the bundled library in the same pull request.
```
NEW
```text
**7. Block on sight (added to section 8).** 12. A reader of the filter's own text, beside the library's, that tells the spellings apart. 13. The first stage of the check moved, skipped or made to accept more than one `SELECT`. 14. A parser option set on a pool connection, before or after it is leased. 15. Another version of the bundled library in the same pull request. T13 sees a setting made before the lease is handed out and not one made after it, as `engine/src/stream.rs` makes one for the optimizer; for those item 14 stands alone.
```

**R11** — part 9. NOT BLOCKING

OLD
```text
**9. Sizes.** Tests about 90 lines more, documents about 15. The ceilings of section 7 stay; an overrun is class 8.
```
NEW
```text
**9. Sizes.** Tests about 90 lines more, and about 35 for T13 if it stands; doc lines in `engine/src/predicate.rs` about 10; documents about 15. The ceilings of section 7 stay; an overrun is class 8.
```

**The script's output, cut to its facts:** R1 to R11, every OLD line found once and consecutive, no line in two pairs; `pairs 11 faults 0 result bytes 10096`; exit 0.

## For the advisor

1. T13 and M19, if the architect also says sound.
2. How `time`, `timestamp` and `interval` written as calls are refused: the two runs differ (R6). No safety question.
3. The file of ADV-2026-12-24-58 must be on main before or with the append.

## Files

**Read:** the draft and ruling-58.md; the form; the probe report; both earlier reads; the approval and its text; engine/src/predicate.rs up to the type walk; engine/src/pool.rs except the end of a lease; parts of stream.rs, dataset.rs and fixture.rs in engine/src; part of engine/tests/admission_property_campaign.rs; capabilities/default.json; parts of docs/09, ADR-021 and docs/PREREGISTRATION-TEMPLATE.md; one archived cut state in part; ADR-019, ADR-020 and step 1's form by search.
**Not read:** the library's source; the probes and their logs; the type walk's body; the form gates' two reports; the architect's report on this text.

**Departures:** one search began with a `cd` to a place that is no folder. It had no effect, and all paths were full. My two files, pairs.md and check.py, are in D:/wt-data/dates2-am1-1224/r.

No call was refused.

---

*Filed by the custodian as it arrived, (20619 bytes, sha256 fc00bd9243a39e510d6f37008e3d955a14b5fef3879822751cd43fe1560742b4). A script put its eleven pairs into the draft alone: every OLD stands there once. Nine places are shared with the architect's pairs; the custodian's joined text of them goes to the advisor.*
