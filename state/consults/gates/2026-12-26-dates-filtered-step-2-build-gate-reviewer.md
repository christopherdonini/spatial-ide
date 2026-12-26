VERDICT: PASS WITH NOTES — dates filtered, step 2, at e2478df18, reviewer: texts that reach more than the one construct none; the three conditions held yes; own bounds check FAIL (one line of 60, a fault of my own pattern, see check 1); strings equal yes; section 2 built as ordered yes; days checked against a second way 3652059, wrong 0; own texts tried 170; refusals without a date changed 1; red on the base as named yes; mutations 19 of 19 as named; the campaign's witness seen; suites exit 0 (engine, kernel, protocol; the shell not run); untrue clauses 3; sights 1 (sight 8, by the letter); blocking findings 0; posture (a) changes (b) changes nothing (c) changes nothing

Reviewed: cut/dates-filtered-step-2 @ e2478df1822edc5366c832f2faa27ddf69752a63, range from 3eca28ce166873faad51bc73feff73bc5542907c. "r/" below is D:/wt-data/dates2-bgate-1224/r/.

## 1. The form's bounds
`node r/r-02-bounds.mjs`, exit 1, run once.
- **The one FAIL line is my instrument's.** The line "campaign names no product helper" searched the whole campaign file and hit the recorded-mutation COMMENT of M2, which names `date_cast_text`. No code of the campaign calls a product helper (read in the diff). The check was not edited and not run again. Every other line passes.
- **Files:** 8, exactly those of sections 2, 3, 7 and Amendments 1 to 3.
- **Sizes, added plus removed:**

| Part | Count | Ceiling | Hard stop |
|---|---|---|---|
| Product (predicate.rs 226, of which 152 code; attributes.rs 13) | 239 | 205, **over by 34** | 240, held |
| Tests (date_filter 674, predicate.rs 503, skp_projection 174, pool.rs 90, campaign 42, session_history 21) | 1504 | 1650 | 1800 |
| Documents (fixture.rs) | 6 | see below | 110 |

  The sum, 1749, equals numstat. For documents, section 7 gives 110 as the ceiling and 75 as the estimate.
- **engine/src/attributes.rs:** I read its whole diff. It holds comments only. The file is the same at both commits once comment lines are taken out.
- **pool.rs:** no product line changed.
- **Empty diffs:** protocol, kernel/src, frontends, docs, renderer, .github, governance, state, scripts, KNOWN-LIMITATIONS.md, engine/README.md, every Cargo file, stream.rs, dataset.rs, and the five older test files. The literal is unmoved. No ignore or skip, lockfile, workflow or capabilities file. No `pub` item added.
- **Bodies as at BASE:** `is_admitted_comparison`, `check_pair`, `check_comparison`, `check_between`, `check_in`, `check_pattern`, `admitted_arithmetic_result`, `determine_reason`, `parse_and_children`, `structural_admit`, `namespace_admit`, `bind_admit`, `differential_operands`.

## 2. The strings
`node r/r-03-strings.mjs`, exit 0. S1 whole, S1's field, S2 and S3 are literals of the product, byte for byte. Every string literal of BASE's product code is still there, so every other sentence of `sentence` and of `FilterError`'s Display stands.

## 3. Product lines against 2.1 to 2.5
- **`date_cast_text`, key by key:** the seven node keys and no other, `class`, `type`, `try_cast` false; `cast_type` two keys, `DATE`, null; child five keys, `CONSTANT`, `VALUE_CONSTANT`; value three keys, `is_null` false, `VARCHAR` with null, a string. All as the table has them.
- **Ordered and there:** 2.2; 2.3 (arm `CAST`, arm `COMPARE_IN`, patterns constants only, the named docs); 2.4 (Date32 block gone, dictionary test first, `DATE` surrogate, `EngineType::Date`, the `CAST` arm of `type_of_value` that asks both functions again, division); 2.5 (second argument, one caller, S3 asked before the two older sentences).
- **Ordered and missing:** nothing.
- **There and not ordered:** two private helpers, `admit_written_date` and `BADLY_WRITTEN_DATE`, which hold what 2.3 orders once; and the doc of `type_of_value`, which was untrue without the change. No objection.

## 4. What becomes reachable
**No text reaches more than the one construct.**

**By the bundled source** (under D:/wt-targets/dates2-build-1224/debug/build/libduckdb-sys-e687d2665fbd4cae/out/duckdb):
- `Transformer::TransformFuncCall` in src/parser/transform/expression/transform_function.cpp: a call named `date` with one child becomes a `CastExpression` to DATE. FILTER, ORDER BY, DISTINCT, EXPORT_STATE, schema and catalogue are read by the parser and dropped. OVER, IGNORE NULLS and WITHIN GROUP answer earlier.
- `TransformTypeCast` and `TransformTypeName`: CAST, `::`, typed literals. SETOF is never read.
- src_backend_parser_gram.cpp: TREAT becomes a call named by the last name of the type, so prefix, brackets and modifiers fall away.
- `UnboundType::TryDefaultBind` in src/common/types.cpp: `date` is the only name that gives DATE. With parameters the type stays unbound and is refused as `CAST`.
- The other makers of a cast (boolean test, interval, pivot, alter) cannot give DATE over a constant.

**Not spelled out on the form's list, all the same node:** a function inside TREAT's modifier (`TREAT('…' AS date(read_text('…')))`), TREAT with several name parts, a string continued over a newline, escapes, tagged dollar quotes, Unicode blanks, and a text that closes the wrapper's own bracket. TREAT is approved, and these are its dropped parts or spellings of the constant.

**By run** (`bash r/r-04-probes.sh`; r/r-04-head-own-texts.txt, 61543 bytes, sha256 7703952c2b8caa6e99d8eb928c62c4f2e5d08d5a9a23ed5b1a69adf03fa61b38): 162 texts through `admit` and then the scan, and 8 more with an area (r/r-06d-probe2.log, exit 0). Of the 162, 69 were admitted and 93 refused.
- **Every admitted text** gives the one node, the rows of its plain twin and, where compared, its optimised plan; no line of the library's file log names the canary file. Controls: a direct read of that file is logged, and two different filters have two plans.
- **In dropped parts, never bound, run or opened:** read_csv, read_text, glob, a file name as a table, getenv, current_setting, duckdb_settings(), query(), error(), nextval, unknown functions, columns and tables, recursive and materialised CTEs, windows, lambdas, DESCRIBE, SHOW TABLES, SUMMARIZE, a nested date call.
- **Refused also inside a dropped part:** a second statement, SET, CREATE, INSERT, a deleting CTE, PIVOT without a list, and parameters in all four spellings.
- **Eight lines are marked LOOK.** They are wrong expectations of mine, not faults: DESCRIBE, SHOW and SUMMARIZE (probe 2 shows the same plan), `SETOF main.date` (refused by the grammar), `NOT IN` (refused for every type today), a vertical tab and a `\u` escape (refused), and 200 NOTs, which the library folds.
- **Texts that close the wrapper's bracket,** such as `1=1) AND d >= date('2024-03-15') FILTER (WHERE 1=1`: admitted, meaning the plain AND, and the area is kept. The OR forms are refused by the sentinel. The filter's text is composed in one place, `build_sql`, with no closing bracket after it that a dropped part could use.
- **Depth and bytes:** the depth ceiling does not see a dropped part (one with 200 NOTs over an unknown column is admitted). A text of 4243 bytes is refused by the byte ceiling of 4096.

## 5. The three conditions
1. **One SELECT.** Held by `parse_and_children` (the payload's `error` test and `statements.len() != 1`) and again by the two-sentinel comparison. T11 fails if the `error` test goes (M18). **No test fails if two SELECTs pass the count line:** my mutation X1 made it `statements.is_empty()` and the predicate tests, date_filter, predicate_admission and the campaign stayed green. By reading, the sentinel comparison still refuses such a text. Finding E1.
2. **The library:** `v1.5.5`, T12, red under M17.
3. **The parser's options:** T13. `ClientContext::GetParserOptions` (src/main/client_context.cpp) reads `preserve_identifier_case`, `integer_division`, `max_expression_depth`, `allow_parser_override_extension` and the extension callbacks. It reads none of T13's three settings. `json_serialize_sql` uses a parser with default options.
   - **After the hand-out:** the only settings made on a leased connection are `FLOAT_FILTER_SET`, `AREA_SETTING_SET` and `FLOAT_FILTER_RESET` in stream.rs, all `disabled_optimizers`, not parser settings.
   - **No parser extension is registered:** the bundled ones are core_functions, json and parquet, and no LOAD, INSTALL or register call stands in engine/src or kernel/src.

## 6. C2 and C3
- **The calendar:** 4620000 texts (years 0 to 9999, months 0 to 13, days 0 to 32), 3652059 days. No difference against my own day walk or against `TRY_CAST`; the day numbers are equal too.
- **Random texts:** seed 0x20261226D47E0002, 100000 texts of ten bytes, 26148 of them days. The product against my second way: 0 different. **My test itself ended red (exit 101) on 85 texts of the form `-NNN-MM-DD`:** the library reads them as years before Christ and writes them back unchanged, while the product rightly refuses them. That is finding E2, about the campaign's oracle.
- **Rows:** 394 filters by my own count over `DATE_COLUMN_DAYS`. 379 give the right rows, the extreme days, days before 1970 and the missing value among them. The other 15 are all `d NOT IN (…)`, refused for every type today; I had expected rows. No row was wrong.

## 7. C5
- **95 texts without a date, 85 of them refused, on a file with a date column:** all whole messages are equal but one, `zone > 5`. The library's own excerpt inside `skp.filter_rejected_by_binder` ended `FROM (SELECT CAST(NULL AS UBIGINT...` and now ends `CAST(NULL AS DATE...`, because the date column joins the surrogate relation and sorts first. Finding E3.
- **The older tests' 1088 literals over two files:** only `DATE '2020-01-01' < d32` and `d32 IS NULL` changed, both meant.
- **The campaign's 2500 cases:** 14 changed, 7 of each of those two.

## 8. The runs
Three holds, m-01 to m-03.

| Run | Exit | Result |
|---|---|---|
| engine, `--features fixture` | 0 | 644 passed, 22 ignored |
| spatial-kernel | 0 | 645 passed, 57 ignored |
| spatial-skp, spatial-data-plane | 0 | 126 passed |
| **shell** | not run | its node_modules are absent here and an install is forbidden; the frontends diff is empty |
| date_filter on BASE's predicate.rs | 101 | T1 (41 of 71 rows), T6, T10 (65 of 83), T11 red; T12 green |
| lib on BASE's predicate.rs | 0 | T13 green, as Amendment 3 item 7 has it |
| kernel on BASE's predicate.rs | 101 | T7 and K1 red |
| the campaign as at BASE over the finished filter | 101 | "COUNTEREXAMPLES P3: 7", first "case 63: DATE '2020-01-01' < d32" |

T2 to T5 and T9 live in predicate.rs itself, so they cannot be run on BASE's file.

**Mutations** (`bash r/r-07-mutations.sh`, exit 0; r/r-07-mutations.log, 15064 bytes, sha256 b1fbe1c888930561465b15b4c25c8d5c7cc1cbad096c590eebd01ccb6aeb0f1d, holds each changed line and failed test). Each anchor was found once; each was restored, with porcelain empty and diff 0.

| M | Change | Red |
|---|---|---|
| M1 | `try_cast` test out | T1, T2 |
| M2 | any plain target | T1, T2, T8, the filter_type_admission corpus; also T9, T10 |
| M3, M3b | constant's type test out; any plain id | T2; T2 |
| M4 | key count out | T2 |
| M5 | `year >= 1 &&` out | T1 |
| M6 | every fourth year a leap year | T3 |
| M7 | hyphens out | T1 |
| M8 | two `is_date` lines of division out | T4 |
| M9 | `IN` takes a CONSTANT only | T1, T6 |
| M10 | `D::Date32 => Some("DATE")` out | T1, T5, T6, T7, the surrogate test; also T10, T11 |
| M11, M12 | S2 arm out; S3 arm out | T4, T7; T4 |
| M13 | any `Some` admitted in the walk | T1; also T9 |
| M14 | `parse::<u32>` | T1 |
| M15 | S1's Display arm out | T9, T7 |
| M16 | a named argument refused | T10 |
| M17 | `SELECT 'v1.5.6'` | T12 |
| M18 | `&& false` on the `error` test | T11 |
| M19 | `SET integer_division=true` on the pool | T13 |

Of nine of my own, eight are red in T2 or T4 (`is_null`, `OPERATOR_CAST`, `type_info`, the text check in `type_of_value`, BETWEEN and IN in S2, S2's reversed order, `VALUE_CONSTANT`, the right operand of `/`). X1 is green.

## 9. The two tables of the tests
**First table, the form's list.** All are there.

| Test | Holds its row? |
|---|---|
| T1 | yes: 71 rows and 6 outer-node forms, code and whole construct; it holds the bind-parameter answer for `CAST(? AS DATE)` |
| T2 | yes, each node given to `date_cast_text` and `type_of_value`, the first group to the walk too |
| T3 | yes, 4158 texts, one query |
| T4 | yes, whole messages; the placeholder mark is excluded on each |
| T5 | yes |
| T6 | yes, all 15 rows against two witnesses, with and without an area, the plan and its control |
| T7 | yes, `SkpHost::viewport_query` and the real socket; code, fields, message, no ticket |
| T8 | yes, but for E2 |
| T9 | yes |
| T10 | yes, all rows of Amendment 1's table; each call, TREAT and SETOF also with the bad text |
| T11 | yes |
| T12 | yes |
| T13 | yes |

**Second table, beyond the list.**

| Row | Only it holds |
|---|---|
| T10 `DATE $$…$$`, `DATE E'…'`, `DATE U&'…'` | the typed literal with each kind of string (section 4's P1 list) |
| T2 `Some("2024-3-15")` | that shape and calendar are judged apart |
| T13's two guards | that the map drops no setting; that the connection was made for the lease |
| K1's assertion | that the record names `d` with its type |
| T4's 31 rows | each comparison construct of S2's arm, each operator, both operand orders, each older sentence kept |

I found none that the worker does not name, and none that only repeats another. Inside the list, T2's second group builds three nodes of its first group again (`try_cast` away, the two `type_info`). The form's row asks for them twice, so nothing must come out.

- **T13, from the run's own output** (r/r-07-t13-head.log): for stream, for maintenance and for admission the list is `autoinstall_known_extensions`, `autoload_known_extensions` and `enable_geoparquet_conversion`, each false against true, and no other.
- **T6: the second case holds.** `build_sql` is private, `sql_text()` gives the predicate alone and `filter_plan()` an enum, so the composed statement cannot be had without a new product line or public item. T6 stays on the plain SELECT; its comment says so and names P3.
- **The campaign's oracle** shares no code with the product's two functions. Its list, seeds and counts are unedited. No test outside section 3 changed.

## 10. The clause tables
**`bind_admit`**

| Sentence | At HEAD |
|---|---|
| zero-row surrogate, no file I/O | true; canary runs, `LIMIT 0` |
| refuses NotBoolean by the result's column type | true |
| safe only because stage 1 admitted the text | true |
| the nodes admitted are columns, literals, a written date, the operators | true; `walk_expr` |
| the text can hold more than its nodes, a dropped part not walked | true; probes 1 to 35 |
| safety rests on one SELECT, and on the library dropping the part again at bind and scan | true; M18, equal plans and rows |
| never run on unapproved text | true; one caller, after stages 1 and 2 |
| the surrogate is carried and not computed again | true |

**`AdmittedPredicate::referenced_columns`**

| Sentence | At HEAD |
|---|---|
| each once, in order, as spelled | true |
| matched to a field by exact name | true; `namespace_admit` |
| a column only a dropped part names is not in it | true; T11 |
| such a part can stand in the text and was not walked | true |
| "Its product caller is `kernel/src/session_history.rs`" | **untrue, and already at BASE**: `float_filter` in engine/src/stream.rs calls it too. D1 |
| recorded as `dependencies.fields` | true; K1 |

**Other docs of 2.3:** the module's doc, `walk_expr`, the `COMPARE_IN` comment, `check_between`, `literal_typed`, `type_of_value`, `sentence`, `names_text_or_boolean`, `type_of_division`: each clause true.

**Amendment 2 item 3:**
- The three docs of attributes.rs are true. `not_publishable` has three callers by grep: the final arm, the `From` conversion, `admit_bundle_format`.
- The four docs of predicate.rs are true.
- The engine/README.md clause "the filter leaves a date out by name too (ADR-021's Note 2026-12-25)" is stale until the documents commit. Words: "the filter takes a date column and compares it with a date or with NULL alone (ADR-021's note on dates in a filter)".

**Amendment 2 item 4,** by reading: every clause of the sentence and of its source comment is true (`projectionFor` with `ATTRIBUTE_PROJECTION_MAX` 32 in file order; `colourColumns`; `candidates` through `admitsMatchKeyType`; `readStyleDocument` falls back to the default fill; `COLOUR_BY_NOT_RESTORED`; `handleRecovered` has no such check; PA-U1 and the document test exist under those names).

**The proposed texts**

| Text | Finding |
|---|---|
| docs/09 | "so do every function not admitted before" is **untrue** of the text (`date('…')`). "Every other cast stays refused" is **untrue** of the text, since a dropped part can hold one. Both are true of the tree. All else is true; the last sentence is shown by check 4 |
| ADR-021 | 1 to 5 true. Not said: that the rule holds of the tree; the spellings; depth and bytes |
| SKP-V0 7.3, 7.5, 8 | true |
| SKP-V0 7.4 | true of the tree. Not said: the call spelling, TREAT, SETOF, dropped parts. The section's own sentence on every function call needs it |
| KNOWN-LIMITATIONS | true. Not said: ignored parts |

None says a schema name before `date` or TREAT's parts, none says that the depth ceiling misses a dropped part while the byte ceiling does. None of these texts is the human's wording.

**Words for docs/09,** each clause checked in checks 4 and 5:
> One construct joins the predicate allowlist, by the human's approval of ADV-2026-12-24-25, item 3, read with ADV-2026-12-24-49: a cast of a text constant to a date, as in `DATE '2024-03-15'`. The text is four digits, two and two, joined by hyphens, with a year from 0001 to 9999 and a day that exists. The engine decides by the node that DuckDB's parser returns and by the constant in it, not by the spelling, and before the predicate is bound. `CAST('2024-03-15' AS DATE)`, the same with `SETOF`, `'2024-03-15'::DATE`, `date('2024-03-15')` and `TREAT('2024-03-15' AS DATE)` give the same node. Beside the last two the parser drops some parts without a message: a schema name before `date`, `DISTINCT`, an argument's name, `ORDER BY`, `FILTER`, and in `TREAT` what stands round `DATE`. The rules on functions, subqueries, casts and columns, and the depth ceiling, hold of the tree the parser returns and do not see a dropped part; it is never bound or run. The byte ceiling, the refusal of bind parameters and the rule of one `SELECT` hold of the whole text. In the tree every other cast stays refused, `TRY_CAST` among them; so do every function not admitted before and plain text beside a date. An admitted predicate reaches no function, file, table or setting that it could not reach without this construct.

**For ADR-021 and SKP-V0 7.4, one more sentence each:**
> The refusal of functions and of other casts holds of the tree the library returns, not of the spelling: `date('2024-03-15')` and `TREAT('2024-03-15' AS DATE)` give the same node, and a part the library drops beside them (a schema name, `ORDER BY`, `FILTER`, what stands round `DATE` in `TREAT`) is not walked, bound or run; the depth ceiling does not see it, the byte ceiling does.

**For KNOWN-LIMITATIONS item 112:**
> A date can also be written like a call, as in `date('2024-03-15')`, or with `TREAT`. Some parts written inside, before or after such a date are ignored without a message. `d >= date('2024-03-15') FILTER (WHERE zone = 'a')` gives the same features as `d >= DATE '2024-03-15'`, also those whose `zone` is not `a`; so do a schema name before `date` and what stands round `DATE` in `TREAT`. Write a further condition with `AND`.

## 11. Section 8, and what else became untrue
Sights 1 to 7, 9 and 11 to 16: clear. Sight 10: no document is changed yet; the docs/09 proposal must not stand as it is. **Sight 8: met by the letter in one text, E3.**

**Search** (grep -rnE over engine, kernel, protocol, frontends, renderer, docs, README.md, KNOWN-LIMITATIONS.md, and a git grep over site and governance): filter near date or Date32 both ways round; "no cast", "every cast", "function call", "refuses … CAST"; `Date32`; `not_publishable`; `referenced_columns()`. Beyond the form's list it gives:
- **Item 112, a sentence the form does not name:** a filter that compares "such a column" with plain text or a number "is refused with the column's name and type". For a date column the message now names the type and not the column. D3.
- **Item 112's source comment:** `filterable_column_type` "leaves dates and dictionaries out by name". Untrue for dates. D3.
- Dated history that stays: SKP-V0's entry for skp/0.22 and its 7.3 note, the notes of 2026-12-25 in ADR-021 and ADR-023. The proposed notes answer them.

## 12. What a user can still take wrongly
1. **A dropped part that looks like a condition:** said in code docs only. Item 112 must say it; words above.
2. **A date typed as plain text:** S2 shows the form to use. Said.
3. **A card with a date condition used on its own:** true (`recognizeSimple` knows numbers and quoted text). Item 45 and the proposed paragraph say it.
4. **A saved project in an earlier build:** refused there. By reading, a build with this shell shows "Saved with the project, not applied to the map:" and the filter. The form says it in section 1; no user document does. One line for the advisor to weigh; it does not block.

## 13. Posture
- **Posture (a): changes.** What joins: one node, a non-try cast to DATE of a text constant that is a day of the years 0001 to 9999, in every spelling the library reads as it; and `Date32` columns join the filter's names. What stays out: every other cast, every function of the tree, subqueries, parameters, plain text beside a date, a date as a pattern, dictionaries over dates, timestamps and times. The reach to files, functions, tables and settings is what it was.
- **Posture (b): changes nothing.** How the data plane admits a consumer (ADR-019, ADR-020) is untouched; protocol/ and kernel/src have an empty diff.
- **Posture (c): changes nothing.** No command, call or capabilities/ file changed.

## Findings
**Blocking (Correctness, Security, Architecture): none.**

**Evidence, not blocking:**
- **E1.** No test names a text of two SELECTs, so the count line of condition 1 is not pinned. The sentinel comparison still refuses it, by reading. Change: one row in T11, `1=1); SELECT 1 WHERE (1=1`, expecting `FilterError::NotASingleExpression`. I did not run that row. Product lines 0; tests about 6.
- **E2.** The campaign's `is_written_date` would forgive an admitted `-949-07-11`. Change: its last line gains `&& !text.starts_with('-')`. Product lines 0; one test line.
- **E3.** C5 and sight 8: `zone > 5` on a file with a date column, check 7. The cause is what section 2.4 orders, the words are the library's excerpt of an internal statement, and no value of the file is shown. No code change. The closing amendment names it as C5's one exception.

**Documentation, must-fix before the merge:**
- **D2.** The product overrun, 239 against 205, is recorded as class 8, section 7 unedited. Amendment 3 item 4 also asks for one line of record on `CAST(? AS DATE)`; T1 holds the answer.
- **D3.** The documents commit also covers the two places of item 112 named in check 11.
- **D4.** The docs/09 proposal is replaced, and the three points are said in the fenced texts.

**Documentation, for the advisor to place:**
- **D1.** The caller sentence of `referenced_columns`, older than this piece. Words for its first line: "Its product callers are `float_filter` in `stream.rs`, and `kernel/src/session_history.rs`, which records them as a step's". This changes one line, so the product count would go to 241, over the hard stop. I propose a later piece takes it.

## To the advisor
E1 and E2 (take now or place); E3's exception; D1's place; the words of check 10; whether a line on an earlier build is wanted; that the shell's suite did not run here.

## To the human
Nothing. No condition changed and no text reaches more.

## Files read
In MAIN: the form whole; the approvals of ADV-2026-12-24-25 and ADV-2026-12-24-49 with the latter's text; ADV-2026-12-24-41, -58 and -61; the P3 report in part. **Not read again for this report, and not relied on:** ADV-2026-12-25-22, the P1 and P2 report, the two narrow reads.
In the checkout: predicate.rs; the named parts of pool.rs, stream.rs, attributes.rs, fixture.rs and dataset.rs; all changed tests; kernel/src/publish/mod.rs, session_history.rs and skp.rs in part; docs/09; ADR-021; ADR-023 in part; SKP-V0.md section 7; KNOWN-LIMITATIONS items 45, 46, 58, 112; the shell files check 10 names. The bundled source files of checks 4 and 5. The worker's report.

## Floor and tree
Each of the three holds: "/c above floor" and "/d above floor", before and after, then MACHINE_RELEASED. Final porcelain empty, `diff --exit-code HEAD` 0, HEAD e2478df1822edc5366c832f2faa27ddf69752a63. Nothing of mine still runs.

REPORT PATH: state/consults/gates/2026-12-26-dates-filtered-step-2-build-gate-reviewer.md

No call was refused.

---

**Filed by the custodian as the reviewer gave it, unchanged.**
