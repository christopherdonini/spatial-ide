VERDICT: FAIL — dates filtered, step 2, narrow read at 8ba8e8ed3, reviewer: texts that reach more than the one construct none; product lines changed after the gates 0; test changes as ordered 4 of 4; texts once, as ruled 4 of 4 (W5, the notes for 7.3, 7.5 and 8 and Amendment 2's sentence too); "and all are taken" does not hold; clauses true 93 of 94; sentences beside them that read untrue 0; the merge clean yes; suites exit 0; blocking findings 1 (words of one sentence of docs/09, closed by the pair in F1); posture (a) changes (b) changes nothing (c) changes nothing

Reviewed: cut/dates-filtered-step-2 @ 8ba8e8ed36ac6aa33710e97a730097d3139a5b29. "r/" is D:/wt-data/dates2-narrow-1226/r/.

**What the FAIL means.** The code and the tests are closed. One clause of docs/09's new note says that a spelling is taken which the engine refuses. It is a claim about what the allowlist lets in, and an ordinary filter reaches it, so I class it as Correctness. ADV-2026-12-26-31 item 2 sends the words to the advisor. Once they are fenced and applied, no new gate of mine is needed.

## 1. The range
`node r/r-04-range.mjs`, exit 0, 0 fails.

| File not brought by the merge | + | - | sum |
|---|---|---|---|
| KNOWN-LIMITATIONS.md | 6 | 5 | 11 |
| docs/09_Security_and_Privacy.md | 2 | 0 | 2 |
| docs/adr/ADR-021-row-filter-on-viewport-query.md | 6 | 0 | 6 |
| engine/README.md | 1 | 1 | 2 |
| engine/src/predicate.rs | 5 | 5 | 10 |
| engine/tests/admission_property_campaign.rs | 4 | 1 | 5 |
| engine/tests/date_filter.rs | 47 | 22 | 69 |
| kernel/tests/skp_projection.rs | 2 | 2 | 4 |
| protocol/skp/SKP-V0.md | 10 | 0 | 10 |

- **No product line of engine/src changes after the gates.** The part of predicate.rs before its test module is byte for byte as at e2478df18. In the test module only comment lines moved: the same lines, in another order. The same holds of skp_projection.rs.
- The other 107 files of the range are byte for byte main's at 875eae483.
- No Cargo.toml, lockfile, workflow, `capabilities/`, fixture file, or other file of protocol/. The literal is unmoved.
- **Parts, main to HEAD:** product 239 (hard stop 240), tests 1532 (ceiling 1650), documents 37 with the 6 lines of fixture.rs (ceiling 110).

## 2. The four changes to tests
| | There, as ordered | Does it hold what it says |
|---|---|---|
| (a) T11, two statements | yes | Yes. `1=1); SELECT 1 WHERE (1=1` is refused with `NotASingleExpression`. The wrapper's bracket is closed by the text, so the library returns two statements, and the count line in `parse_and_children` refuses them before the sentinels are compared. The worker's X1 shows that this row alone catches the loss of that line. |
| (b) the campaign's `is_written_date` | yes | Yes, see below. |
| (c) six rows of T1 | yes | Yes, each whole construct. |
| (d) `d > 'abc'` | yes | Yes: `type: >`. It is the one standing row that takes a text that is no date through the whole admission. |

**`!text.starts_with('-')` is right to have.** The library writes a year before Christ back unchanged, as `-949-07-11`; my build gate saw 85 such texts. Without the line the campaign would forgive an admitted one, which the product must refuse. No test catches its removal, because the campaign makes no such text. It is worth a word in the function's doc (F3).

**My two mutations.** Each anchor was counted first and found once. Each was undone by `git checkout -- engine/src/predicate.rs`, with porcelain empty and `diff --exit-code HEAD` 0 after it.

| | Changed line | Result |
|---|---|---|
| N1 | in `walk_expr`'s last arm, "an unrecognized node class `{other}`" to "an unknown node class `{other}`" | exit 101. T1 red, "3 of 6 rows answered otherwise": the CASE, WINDOW and COLLATE rows of (c), which the old assertion would have passed. T10 red in its `OVER ()` row. Lib 256 and campaign 4 passed. r/r-10-n1.log |
| N2 | in `is_calendar_date_text`, `number(&bytes[0..4]),` to `number(&bytes[usize::from(bytes[0] == b'-')..4]),`, so that `-949-07-11` passes the product's check | **exit 0, all green:** lib 256, campaign 4, date_filter 5, predicate_admission 6. r/r-12-n2.log. Finding F2. |

## 3. The merge
- Parents 5f9083061 and 875eae483, one merge base, 3eca28ce1. No file was changed on both sides.
- `git merge-tree --write-tree` of the two parents, exit 0, gives tree 76a178b7d93994e2f5543a4e062820632475a921, the same as HEAD's tree. No conflict, no line lost or doubled.

## 4. The texts
`node r/r-06-texts.mjs`, exit 1, run once. **The one FAIL line is my instrument's:** "Amendment 2: the item ends with its comment | line offset 6". I had guessed offset 5. The check was not edited or run again. The rebuilt file, with the text put at that place, equals HEAD.

- W1 to W4 each stand once. With the date put back to its mark they give the ruling's bytes and hashes: 1565, 1235, 785 and 1021.
- **All five documents were rebuilt** from e2478df18 plus the words of the ruling, the form and the architect's gate, each in its ordered place. All five equal HEAD byte for byte. So every other line is e2478df18's, and main did not touch these files. This covers W5, the eleven replacements of W4, Amendment 2 item 4 with its source comment, and 7.3, 7.5 and 8.
- ADR-021: the old file is an exact prefix of the new one. What is added is the heading as ruled, the line of authorship and W2.
- **The line of authorship is true.** It has the pattern of the last note, both cited files are in the tree, the text above is unchanged, and W2 is not the human's wording.

## 5. The clauses
"Both gates" means their tables signed the clause in the same words or the same substance.

**W1, docs/09: 16 of 17 true**

| Clause | |
|---|---|
| the two approvals; a cast of a text constant; the text's form | true; the filed approvals; `date_cast_text`, `is_calendar_date_text` |
| decided by the node and its constant, before the bind | true; `admit`, `admit_written_date` |
| the same node for a schema name, the call, `TREAT`, `SETOF` | true; T10; `LogicalType::Serialize` writes the default type and leaves the schema name out |
| **"and all are taken"** | **untrue**, see below |
| no function is looked up for them | true; both gates |
| the four dropped parts; not in the tree; not bound, run or opened | true; T10, T11, both gates |
| other casts, functions, subqueries, plain text refused; the rules hold of the tree | true; both gates |
| three conditions; source and texts, no proof; a change goes to the human | true; the approved draft of ADV-2026-12-24-49, T11 to T13 |

**The question by name: "and all are taken" does not hold.**
- **Runs:** T10 asserts, and passes at this head, that `d >= CAST('2024-03-15' AS nosuch.date)`, `d >= nosuch.date '2024-03-15'` and `d >= CAST('2024-03-15' AS pg_catalog.date)` are refused by the binder. With `main.date` and `memory.main.date` they are admitted.
- **Source:** `ExpressionBinder::BindExpression(TypeExpression &)` in src/planner/binder/expression/bind_type_expression.cpp looks the name up under the given schema and throws if it is not there.
- **A second point.** That schema name is not in the tree the walk sees, yet the binder does look it up. W1 lists only the parts that are dropped and never bound, so it leaves this case out. **It reaches nothing more:** by reading, the lookup is for a type named `date` and nothing else.

**W2, ADR-021: 17 of 17 true**

| Clause | |
|---|---|
| one form of cast joins; two function sets stand; the rule is of the tree; docs/09 lists the dropped parts | true |
| depth does not see a dropped part, bytes do, a parameter is still refused | true; `MAX_PREDICATE_DEPTH`, `MAX_PREDICATE_BYTES`, T10's `ORDER BY ?` row |
| `Date32` joins; the Note of 2026-12-25 ends; ADR-023's item 2 ends for the filter alone; dictionaries stay out | true; both notes read; `filterable_column_type`, T5 |
| where a date may stand; compared with a date or NULL only; arithmetic and LIKE refused; no code, field or `reason` added | true; T1, T4 |

**SKP-V0: 7.3 4 of 4, 7.4 14 of 14, 7.5 3 of 3, 8 5 of 5 true.** W3's schema sentence is right where W1 is wrong. One remark on "A dropped part is ignored": a bind parameter, or a `PIVOT` without `IN`, in such a part is refused. W2 says so for the parameter. No change is asked.

**W5: 2 of 2 true.**

**Item 112: 32 of 32 changed clauses true.** Its unchanged clauses were read again and stand.

| Part | |
|---|---|
| title | true |
| "can filter by it"; the time and timestamp sentences | true; `filterable_column_type`; `structural_admit` runs before `namespace_admit` |
| the 32 places, Colour by, the saved project, and their source comment | true; both gates |
| new paragraph: the form, plain text and its message, functions, more spellings, parts ignored, the `FILTER` example, "Write …", the card | true; T1, T4, T6, T7, T10, T11; `recognizeSimple` by both gates |
| "To see or filter by a time or a timestamp" and its two other places | true |
| *Confirmed*, two places | true; probe run P2: `d > 0` stops at the binder with other words |
| source comment, three places | true; both named tests exist and pass here |

**Without the sentence on this step's run, nothing in the item reads untrue.** After it, one sentence would (F4).

## 6. Beside the new words
`bash r/r-05-search.sh`, exit 0. Six patterns over docs/09, ADR-021, ADR-023, SKP-V0.md, KNOWN-LIMITATIONS.md, engine/README.md, README.md, QUICKSTART.md and frontends/shell/MANUAL-WALKTHROUGH.md: filter near date or `Date32`, both ways round; `CAST`; function call, every function, a function; cast; spelling or as written. Then by eye: every line with "filter" in the README, QUICKSTART and the walkthrough, items 45, 46, 58, 59 and 111, and the code comments on dates.

**No sentence reads untrue.** The dated notes that are stale are each answered later:

| Stale, dated | Answered by |
|---|---|
| ADR-021, Note 2026-12-25 | W2, item 2 |
| ADR-023, Note 2026-12-25, item 2, for the filter | W2, item 2 |
| SKP-V0 7.3, the `skp/0.22` note | the new 7.3 note |
| SKP-V0 7.4, `CAST` and every function call refused by name | the new 7.4 note |
| SKP-V0 8, the `skp/0.22` entry on a filter naming a date | the new note at the end of 8 |

ADR-021's consequence on every function call is answered by W2 item 1. Item 46 stays true.

## 7. Runs
| Command | Exit | Result |
|---|---|---|
| `cargo test -p spatial-engine --features fixture --locked` | 0 | 644 passed, 0 failed, 22 ignored; r/r-01-engine.log |
| `cargo test -p spatial-kernel --locked` (CI gives no feature; the manifest itself asks for the engine's fixture) | 0 | 645 passed, 0 failed, 57 ignored; r/r-07-kernel.log |
| `cargo fmt --all --check` | 0 | r/r-08-fmt.log |
| `node scripts/plan/verify-cites.mjs` | 0 | PASS, 328 loose references advised |
| `node scripts/plan/verify-mutation.mjs` | 0 | PASS, 12 of 12 have a mutation recorded by name; it runs none |

Holds m-01 to m-05, each released, both floors held before and after each run.

## 8. Posture, main to HEAD
- Posture (a): changes. What joins: a non-trying cast to a date of a text constant that is a day of the years 0001 to 9999, in every spelling the library reads as that node, less a cast whose schema name holds no such type; and `Date32` columns as names in a filter. What stays out: every other cast, every function of the tree outside ADR-021's two sets, subqueries, bind parameters, plain text beside a date, a date as a pattern, dictionaries, timestamps and times.
- Posture (b): changes nothing. How the data plane admits a consumer (ADR-019, ADR-020) has no line in the piece.
- Posture (c): changes nothing. No command, call or `capabilities/` file has a line in the piece.

## Findings

**F1. Correctness, blocks (words only).** docs/09, the dated note, "and all are taken". Evidence in check 5. The words are the architect's, fenced as W1 by the advisor, not the human's.
- OLD (verbatim, found once): `and all are taken; no function is looked up for them.`
- NEW:
```
and all are taken but one: a schema name before `date` in a cast, as in `CAST('2024-03-15' AS nosuch.date)` or `nosuch.date '2024-03-15'`, is refused when the predicate is bound if the library finds no type `date` under it. That schema name is not in the tree that the engine checks; the library looks it up when it binds. No function is looked up for any of these spellings.
```

| Clause of NEW | Checked against |
|---|---|
| the two examples are refused at the bind | T10's rows, answer `binder` |
| "if the library finds no type `date` under it" | the lookup in bind_type_expression.cpp; `main.date` admitted in T10 |
| the name is not in the tree the engine checks | `LogicalType::Serialize` and `TryDefaultBindTypeExpression` in src/common/types.cpp; `date_cast_text` passes these texts, or T10 would answer `CAST` |
| the library looks it up when it binds | the same source file |
| no function is looked up | as before, both gates |

W1 whole with NEW, the date as its mark: 1887 bytes, sha256 a89c52ad476db64b921a139174513985d1523df71f107df491a427c87f45a9c6.

**F2. Evidence, does not block.** No standing test holds that a year before Christ is refused. N2 lets the product admit `-949-07-11` and every test I ran stays green. The product itself is right. One line in T1's list, the worker's text, tests +1. I did not run it.
- OLD: `        "10000-01-01",`
- NEW: `        "10000-01-01",` and, on the next line, `        "-949-07-11",`

**F3. Documentation, before the merge.** The doc of `is_written_date` no longer names every condition. Worker's words, comment only.
- OLD: ``the year not `0000`. It shares no code``
- NEW: ``the year not `0000` and not before Christ, which the library writes as in `-949-07-11`. It shares no code``

**F4. Documentation, with the sentence on the run.** *Confirmed* of item 112 says of the app in general that a filter with a date literal was not tried. True today, untrue beside the new sentence. The advisor's words. It stands on the line that commit may change.
- OLD: `In the app, a filter with a date literal or a function was not tried`
- NEW: `In that run, a filter with a date literal or a function was not tried`

**F5. Documentation, before the merge.** Item 112's source comment does not say who ruled the new title, places and paragraph, nor what shows the paragraph. It also still gives run 5 for the refusal of casts, whose date literal is now admitted. The advisor's words.
- OLD: `(run 5, on a date column)` NEW: `(run 5 for the function, on a date column; the tests named below for the casts)`
- OLD: `applies recovered style steps without this check. -->`
- NEW: `applies recovered style steps without this check. The paragraph on a date in a filter, the title and the other places changed with it are the architect's, ruled in ADV-2026-12-26-31. Shown by one_table_of_date_texts_admitted_and_refused, a_date_filter_gives_the_rows_whose_stored_day_fits, every_spelling_the_library_reads_as_the_one_date_is_admitted_and_its_neighbours_are_not and what_is_dropped_beside_a_date_never_reaches_the_rows_and_a_second_statement_is_refused in engine/tests/date_filter.rs. -->`

**Security, Architecture:** none.

## To the advisor
1. F1: fence the pair.
2. **Order:** F1, F2, F3 and F5 go in before the run of the app. Amendment 4 item 3 lets the one commit after that run change one line of KNOWN-LIMITATIONS.md and nothing else. F4 goes with that commit.
3. F2: take the row or place it.
4. F3 and F5: the words as given, or others.

## To the human
Nothing. No text reaches more than the one construct, and none of the three conditions changed.

## Not read, not run
- The worker's report on the second part, apart from a search; the probe reports, apart from the rows named here; ADV-2026-12-24-41, -58 and -61.
- The shell's code behind item 112's sentences on the window. I lean on both build gates for it.
- The library's source beyond the two places named.
- The shell's suite, clippy, the app, and any earlier build.

## Final state
Porcelain empty, `diff --exit-code HEAD` 0, HEAD 8ba8e8ed36ac6aa33710e97a730097d3139a5b29. Nothing of mine still runs. No log is over 20 MB.

REPORT PATH: state/consults/gates/2026-12-26-dates-filtered-step-2-the-tests-the-words-and-main-taken-in-narrow-read-reviewer.md

No call was refused.

---

**Filed by the custodian as the reviewer gave it, unchanged. The custodian looked by script at its pairs: each OLD text of F1, F3, F4 and F5, and the row that F2 follows, stands once in its file at the head read, and the whole note with F1's words has the bytes and the hash given here.**
