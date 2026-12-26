VERDICT: PASS WITH NOTES — dates filtered, step 2, at e2478df18, architect: a text that reaches more than the one construct none; the three conditions held yes; beyond the approved piece nothing; one admission yes; a statement wider than the approvals 1 (the docs/09 proposal of 2.9, not in the range); ADR notes true yes, another owed no; untrue clauses 4; sights clear; blocking findings 0; posture (a) changes (b) changes nothing (c) changes nothing

Reviewed: cut/dates-filtered-step-2 @ e2478df1822edc5366c832f2faa27ddf69752a63, base 3eca28ce166873faad51bc73feff73bc5542907c. All by reading. I ran nothing and changed nothing. Every run named here is the worker's or a tester's.

## 1. What the range changes

Product code is in `engine/src/predicate.rs` alone, and each change answers an order:

| Symbol | Ordered by |
|---|---|
| `date_cast_text` (every key of 2.1), `is_calendar_date_text` | 2.1, 2.2 |
| `walk_expr`, arms `CAST` and `COMPARE_IN` | 2.3 |
| `Date32` block of `filterable_column_type` gone; `duckdb_type_name`; `EngineType::Date`; `engine_type_of_surrogate`; `type_of_value` arm `CAST`; `type_of_division` | 2.4 |
| `BADLY_WRITTEN_DATE`, the Display branch, `sentence(operand_types, construct)` | 2.5 |
| docs of `bind_admit`, `referenced_columns`, the module, and those 2.3 and Amendment 2 name | 2.3, Amendments 1 and 2 |

Not ordered, harmless: the helper `admit_written_date`, which gives both walks one function, and one clause in the doc of `type_of_value`. No `pub` item is added. The functions 2.4 says are not edited are not edited.

**`engine/src/attributes.rs`: I read its whole diff. It holds comments only: three doc comments, no code line.** `engine/src/pool.rs`: its test module alone. `engine/src/fixture.rs`: the doc of `date32_for` alone.

Size: product 239 (226 + 13), ceiling 205, stop 240. Tests about 1504, from numstat and the worker's split, under 1650.

## 2. Does any admitted text reach more?

None found. Arms an admitted date can pass:

| Arm of `walk_expr` | What it lets through |
|---|---|
| `CAST` | only a node for which `date_cast_text` is `Some` and the calendar check is true |
| `COMPARE_IN` | a member that is a `CONSTANT` or that same node; each member is walked again |
| `COMPARISON`, `BETWEEN`, `CONJUNCTION`, NOT, IS [NOT] NULL | children walked by the same function |
| `FUNCTION`, four operators | passes the walk; `type_walk`, or the binder before it, refuses |
| `FUNCTION`, LIKE and ILIKE | the pattern stays a `CONSTANT`; the operand fails by type |
| every other | refused before its children are read |

Where a dropped part could act:

| Stage | Statement handed over | What becomes of the dropped part |
|---|---|---|
| parse | `SELECT json_serialize_sql(CAST(? AS VARCHAR))`, twice, the text as bound data | dropped while the tree is built; a parameter in it still fills the statement's parameter map and is refused; a `PIVOT` without `IN` in it makes a second statement and is refused |
| bind | `SELECT (<text>) AS "__predicate_result" FROM (SELECT CAST(NULL AS …) …) … LIMIT 0` | parsed again, dropped again before binding |
| scan | `build_sql`: `… WHERE (<text>) AND …` | the same |
| NaN look (`float_filter`) | `SELECT 1 FROM read_parquet … WHERE isnan("col") LIMIT 1` | the filter's text is not in it |

T11 shows it for an unknown column, an unknown function and `read_csv` of a missing file. That the library drops the part before binding rests on the two narrow reads of its source. This is no proof over all texts, as ADV-2026-12-24-49 says itself.

## 3. The three conditions

| Condition | Held by | Fails if it changes | Could change with no red test |
|---|---|---|---|
| first stage in front | the order in `AdmittedPredicate::admit`; `parse_and_children` | T11 (M18), T1 (`nosuch > DATE '2024-3-15'`) | a new caller of `bind_admit` alone; it is private, and its doc forbids it |
| the library's version | `engine/Cargo.toml` and the lock file | T12 | a patched build that reports the same version string; there is no `[patch]` at HEAD |
| the parser's options | `CONFIGURE_SQL` | T13 | a setting made after hand-out; a parser extension linked into the build, which the bare connection carries too |

Sight 14 is empty at HEAD. The only later settings are `disabled_optimizers` and its reset (`prepare_float_filter`), which concern the optimiser. No module registers an extension, loads one or attaches a database.

## 4. One admission, one place

| Place | Date | Dictionary over dates | `Date64`, timestamp, time |
|---|---|---|---|
| `filterable_column_type` | passes | refused by name | passes on to the next row |
| `admit_attribute_type` | admits | refused | refused, final arm |
| `duckdb_type_name`, `engine_type_of_surrogate` | `DATE` | – | none |
| `date_cast_text` | the one node | – | `None` |
| `is_admitted_comparison` | equal types, or NULL | – | – |

`walk_expr` and `type_of_value` answer alike because both call `admit_written_date`; T2 gives each built node to both.

The next cast cannot slip in: the target is compared with one word. The next column type fails closed, but by a sentence with a placeholder mark (`filter_surrogate`). **Once it has an `EngineType`, two places take it without a word:** rule 1 of `is_admitted_comparison`, and `type_of_division`, which lists what it refuses and not what it admits. This is for steps 3 to 6 (finding 8).

## 5. ADR-021

- Decision 6: the construct list gains one form of cast. The two function sets are unchanged (`+ - * /`; `~~ ~~*`).
- Its consequence on "every function call outside two small, named sets" is true of the tree and no longer of the text. The note must say so.
- Two earlier notes end here: ADR-021's Note 2026-12-25, whole, its last sentence on item 1 of the Note 2026-09-24 included; and, in ADR-023's Note 2026-12-25 item 2, the part on the filter alone. Its parts on Colour by and export stand. The proposal describes both but names neither by date; W2 does.
- No note is owed to another ADR. ADR-023 is Proposed, and ADR-021's note carries the correction. ADR-036 section 6 lists no closed set of types.

## 6. The wire

No key, code, `reason` value or literal moves (`skp/0.22`), and no wire fixture changes. A shell of the same literal built before this step sends the text and shows either answer in shapes it has. The four notes belong after the last dated note of 7.3, 7.4 and 7.5, and at the end of section 8. None is in the range yet, as ruled.

## 7. The clause tables

**`AdmittedPredicate::referenced_columns`**

| Sentence | At HEAD |
|---|---|
| each column once, in order, spelled as the predicate spells them | true (`admit`, last loop) |
| admission matched each to a schema field by that exact name, or refused | true (`namespace_admit`) |
| a column only a dropped part names is not in it; such a part can stand in the text and was not walked | true (T11) |
| "Its product caller is `kernel/src/session_history.rs`" | **untrue, and older than this piece**: `float_filter` in `engine/src/stream.rs` calls it too |

**`bind_admit`**

| Sentence | At HEAD |
|---|---|
| prepares against a zero-row relation; no file I/O | true |
| "every column is a `CAST(NULL AS <type>)` literal" | **untrue in one case, older than this piece**: with an empty namespace the column is `1 AS "__surrogate_anchor"` |
| same pattern as `probe_schema`; `NotBoolean` read from the result schema | true |
| safe only because `structural_admit` has run | true |
| the nodes admitted: columns, literals, a written date, the small set of constructs | true |
| the text can hold more than its nodes | true |
| two things carry the safety: one `SELECT` passes; the library drops the part again at the bind and at the scan | true (`parse_and_children`; T11). Not said: the second holds for this version and these options. T12 and T13 say it |
| must never run on text stage 1 has not approved | true; one caller |
| the X5 paragraph | true |

**The other docs of 2.3 and Amendment 2 item 3**

| Doc | At HEAD |
|---|---|
| `walk_expr`; comment on `COMPARE_IN`; `check_between`; `literal_typed`; `type_of_division`; `names_text_or_boolean`; `sentence` | true |
| `predicate.rs`: module (stage 2), `ColumnNotFilterable`, `namespace_admit`, `filter_surrogate` | true. The first three do not name the exclusion of a name that is not addressable (older) |
| `attributes.rs`: module, `admit_attribute_type`, `not_publishable` (three callers) | true; I counted the callers |
| `engine/README.md`, last clause of "Attributes" | **untrue**; W5 |

**Amendment 2 item 4, sentence and source comment.** All clauses true: a date column takes one of the first 32 places (`projectionFor`); a column left out is not offered (`colourColumns`, `candidates`); the project opens in the default fill with the line (`readStyleDocument`, `COLOUR_BY_NOT_RESTORED`); `handleRecovered` does not make that check.

**The proposals of 2.9**

| Text | At HEAD |
|---|---|
| docs/09, node, text, order, other casts | true |
| docs/09, "so do every function not admitted before" | **untrue of the text**, true of the tree |
| docs/09, last sentence, no function, file, table or setting more | nothing found against it, but **wider than the approval**, which names three conditions and says it is not proof |
| ADR-021, items 1 to 5 | true; the three points of the brief are not said |
| SKP-V0 7.3, 7.5, 8 | true; take them as they stand |
| SKP-V0 7.4 | true but names three spellings only; the three points are not said |
| KNOWN-LIMITATIONS, dates | true; dropped parts not said. "The message shows the form to use" stands on P2 (`d > 'abc'`, `d = '15.03.2024'` bind) and T4 |

None of the words W1 to W5 is the human's. All are the advisor's to fence.

**W1, docs/09, end of "Predicate admission":**
> *Dated note, <date>.* One construct joins the predicate allowlist, by the human's approvals of ADV-2026-12-24-25, item 3, and ADV-2026-12-24-49: a cast of a text constant to a date, as in `DATE '2024-03-15'`. The text is four digits, two and two, joined by hyphens, with a year from 0001 to 9999 and a day that exists. The engine decides by the node that DuckDB's parser returns and by the constant in it, before the predicate is bound, and not by how the text is spelled. The parser gives the same node for a schema name before `date`, for the date written like a call, as in `date('2024-03-15')`, for `TREAT('2024-03-15' AS DATE)` and for `CAST('2024-03-15' AS SETOF date)`, and all are taken; no function is looked up for them. In some of these spellings the parser drops a part of the text: a schema name before `date` in a call, words and clauses inside or after the call, what stands round `DATE` in `TREAT`, and `SETOF`. A dropped part is not in the tree, so the walk does not see it; it is not bound, run or opened. Every other cast stays refused, `TRY_CAST` among them, and so do every other function call outside ADR-021's two sets, every subquery, and plain text beside a date. These rules hold of the tree, not of the spelling. That nothing more becomes reachable rests on three conditions: the first admission stage stays in front, the bundled DuckDB stays v1.5.5, and its parser's options stay as they are. It rests on the library's source and on the texts that were run, and is no proof over all texts. A change to any of the three goes to the human.

(`date_cast_text`, `is_calendar_date_text`, `admit`; T1, T8, T10 to T13; both narrow reads.)

**W2, ADR-021, a note at its end:**
> 1. The construct list of decision 6 gains one form of cast, the one that docs/09's note of this date names. The two function sets stand. The refusal of every other function call and of every subquery holds of the tree that DuckDB's parser returns, not of the text: beside a written date the parser drops some parts, which docs/09 lists, and the walk does not see them. The depth ceiling does not see a dropped part either; the byte ceiling counts it, and a bind parameter in one is still refused. 2. `Date32` columns join the filter's namespace. The Note of 2026-12-25 above holds no longer, its last sentence on the Note of 2026-09-24 included. Of ADR-023's Note 2026-12-25, item 2, the part that keeps a date out of the filter holds no longer; its parts on Colour by and on export stand. Dictionary-encoded columns stay out, whatever their value type. 3. A written date may stand where a literal may, also as a member of an `IN` list, but not as a pattern of `LIKE` or `ILIKE`. 4. A date is compared with a date or with NULL and with nothing else; two date columns can therefore be compared. Arithmetic, division, `LIKE` and `ILIKE` over a date are refused. 5. No code, field or `reason` value is added, and the dialect string stays.

(`walk_expr`; `MAX_PREDICATE_DEPTH`; `MAX_PREDICATE_BYTES`; the parameter row of T10; `filterable_column_type`; rules 1 and 2 of `is_admitted_comparison`; T4.)

**W3, SKP-V0 7.4.** In the proposal, the two sentences from "`DATE '2024-03-15'`, `CAST(" to "not the spelling." become:
> The parsed node is checked, not the spelling. `DATE '2024-03-15'`, `CAST('2024-03-15' AS DATE)` and `'2024-03-15'::DATE` give that node, and so do a date written like a call, as in `date('2024-03-15')`, `TREAT('2024-03-15' AS DATE)` and `CAST('2024-03-15' AS SETOF date)`. A schema name before `date` is dropped unread in a call and in `TREAT`; in a cast the binder refuses one in which it finds no such type. The parser also drops words and clauses inside or after the call, what else stands round `DATE` in `TREAT`, and `SETOF`. A dropped part is ignored and no message says so. The refusal of every other function call and of every subquery therefore holds of the parsed tree, not of the text. A dropped part counts toward `skp.filter_too_long` and not toward `skp.filter_too_deep`.

(T10; both ceilings, by reading.)

**W4, KNOWN-LIMITATIONS item 112:**
- Title: "…timestamps are not shown, and a filter that names such a column is refused. A filter takes a date column, beside a date written in one form."
- "but does not filter by it." becomes "and can filter by it, as said below."
- From "but a filter that names one is refused." to "does not name the column." becomes: "but a filter that names a time or timestamp column is refused. One that compares such a column with plain text, a plain number or a written date, as in `ts > '2024-01-01'`, is refused with the column's name and type. One that uses a timestamp literal or a function, as in `ts > TIMESTAMP '2024-01-01 10:00:00'` or `year(ts) = 2024`, is refused for that form, and the message does not name the column."
- A new paragraph after the first:
> A filter can compare a date column with a date written as in `d >= DATE '2024-03-15'`: four digits, two and two, a day that exists, years 0001 to 9999. Compared with a date column by `=`, `<`, `>` and the like, by `BETWEEN` or by `IN`, a date written as plain text is refused, and the message shows the form to use. A function, as in `year(d) = 2024`, is refused. The database library inside the app reads a few more spellings as the same date, among them `date('2024-03-15')` and `TREAT('2024-03-15' AS DATE)`. Beside a date written like that it ignores some parts, and the app gives no message: a schema name before `date` in a call, words and clauses inside or after the call, and what stands round `DATE` in `TREAT`. So `d >= date('2024-03-15') FILTER (WHERE zone = 'a')` filters as `d >= date('2024-03-15')` does, and the condition on `zone` is not applied. Write `d >= DATE '2024-03-15' AND zone = 'a'`. A card with a date condition is used on its own (item 45); to join it with others, write them as one condition.
- Third paragraph: "To filter by a date, or to see or filter by a time or a timestamp," becomes "To see or filter by a time or a timestamp,"; "with the date or time as text" becomes "with the time or timestamp as text"; "What is lost is that it is a date or a time." becomes "What is lost is that it is a time or a timestamp."
- *Confirmed*: "and both were refused as said above." becomes "and both were refused; that was before a filter could take a date." After "was refused with the column's name and type" add ", as it was then; it is still refused, now with another message". The sentence on the new run waits for R3.
- Source comment: "leaves dates and dictionaries out by name" becomes "leaves dictionaries out by name"; "refuses a date literal (a CAST) or a function call" becomes "refuses every cast but a written date (admit_written_date), and a function call,"; "Pinned for a Date32 column by a_filter_refusal_for_a_still_refused_type_keeps_todays_reason_byte_for_byte in kernel/tests/skp_projection.rs." becomes "Pinned for a Date32 column by one_table_of_date_texts_admitted_and_refused in engine/tests/date_filter.rs and a_date_filter_crosses_the_seam_and_its_refusals_keep_their_text in kernel/tests/skp_projection.rs."

**W5, `engine/README.md`, last clause of "Attributes":** "the filter takes a date column, beside a date written as `DATE '2024-03-15'` (ADR-021's note of <date>), and leaves a dictionary out by name." (`filterable_column_type`; T5.)

## 8. S1 to S3

| | True of every case that shows it? |
|---|---|
| S1 | yes: only a date node whose text fails 2.2 reaches it, a hexadecimal constant among them |
| S2 | yes: a date and a text constant, in a comparison, `BETWEEN` or `IN` |
| S3 | yes: arithmetic or division over a date, or a date beside a number. "Compared only with a date" leaves out NULL, which is admitted; no refused case makes it false |

`d > 0` shows none of them: the binder answers first. `d = 0` shows S3.

## 9. What a user can still take wrongly

| Case | Said where a user looks? |
|---|---|
| a dropped part that looks like a condition | not yet; W4. docs/01 principle 8 asks for it |
| a date typed as plain text | yes, S2 |
| a card with a date condition marked as used on its own | on the card and in item 45; W4 repeats it |
| a saved project opened by an earlier build | **only in the form.** By the code at HEAD such a build would refuse the condition and mark it as not applied; I did not read an earlier build. To the advisor |

## 10. What else became untrue

Only the places above: SKP-V0's dated `skp/0.22` notes in 7.3 and 8, which stand as dated and are superseded; ADR-021's and ADR-023's notes; item 112; `engine/README.md`.

Search: `Date32`, date literals and "function call" over docs/, kernel, engine, protocol and the shell. Three comments say a `Date32` column is "still refused" (`FieldInfo` in `frontends/shell/src/skp/types.ts` and `protocol/skp/src/v0/commands.rs`; `describe_dataset` in `kernel/src/skp.rs`). They speak of publishing and stay true. Items 45, 46 and 58 stay true.

## 11. The sights and the tests

1 clear. 2 clear. 3 clear. 4 clear. 5 clear (P3; T6). 6 clear. 7 clear (T4 refuses the mark). 8 clear. 9 clear: T8's oracle shares no code with the product; list, seeds and counts are unedited. 10 clear in the range; W1 replaces the wide proposal. 11 clear. 12 clear. 13 clear. 14 clear. 15 clear. 16 clear.

**The form's list**

| Test | There | Holds its row? |
|---|---|---|
| T1 | yes | yes, but for six texts (`CASE`, `COALESCE`, array, window, `COLLATE`, lambda) it asserts only "construct" and neither `CAST` nor S1, where the row asks for the whole construct |
| T2 | yes | yes |
| T3 | yes | yes |
| T4 | yes, 31 rows | yes, whole messages |
| T5 | yes | yes |
| T6 | yes | yes; the plan is of the plain `SELECT`, as Amendment 3 item 5 allows, because the composing function is private; its comment says so |
| T7 | yes | yes, real socket, no ticket on a refusal |
| T8 | yes | yes |
| T9 | yes | yes |
| T10 | yes, 83 rows | yes; `time` and `timestamp` are `Unparsable`, `interval` is `CAST` |
| T11, T12 | yes | yes |
| T13 | yes | yes |
| K1, session history | yes | yes: `d`, `Date32` |

**Beyond the list**

| Row | Holds something no other does? |
|---|---|
| T10: `$$…$$`, `E'…'`, `U&'…'` after `DATE` | yes, each its own literal syntax; section 4 asks P1 for them |
| T2: the text of `2024-3-15` is still returned by `date_cast_text` | yes: shape and calendar are two checks |
| T13: no name listed twice; the lease is new | yes: without them the comparison could be empty |
| T1: `*`, `/`, IS NOT NULL, `NOT IN`, `x'…'`, the badly written cast and `::` | yes, each from section 4, P1 or P2 |

None only repeats another. I found none the worker did not name.

**T13, from the run's own output:** for each of `stream`, `maintenance` and `admission` the list is `autoinstall_known_extensions`, `autoload_known_extensions` and `enable_geoparquet_conversion`, each `false` on the lease and `true` on the bare connection, and no other.

**The seam** (shell, kernel, engine, scan): the consuming side is `AdmittedPredicate::admit`, with its two product callers. T7 and K1 prove both from the real shape.

## 12. The pieces beside it: where a clean merge could still be wrong

- The file's own spelling: already in the base; `UnknownColumn` carries `read_under`, and the date branch does not touch it.
- The covering pieces: that branch carries `skp/0.23`. This piece's notes say "no literal change" and must not land under that literal's heading.
- The covering pieces and item 112: "Item 58 says how many columns are shown" must still be followed by the sentence of Amendment 2.
- Types and units: a piece that renames shown types would leave `DATE` in S2 and S3 and `Date32` in item 112.
- Any piece that adds a type to `admit_attribute_type`: merges clean, and the filter refuses it with the placeholder sentence.
- Steps 3 to 6: `type_of_division` and rule 1, as in answer 4.
- Steps 3 to 6: S3 becomes untrue if a date may be compared with a timestamp.
- Steps 3 to 6: T8's oracle forgives `DATE` alone.
- A new version of the library: T12 goes red, and it goes to the human.

## 13. The three rules of 2026-12-17

- An operation says beside its button which records it will use: not touched; no operation or button is added.
- Scrolling never changes a control that is not open: not touched.
- Opening a tool never moves the map: not touched.

## 14. Posture

Posture (a): changes. One construct joins the filter's allowlist: a cast, not a trying one, of a text constant that names a day of the years 1 to 9999, to a date, in every spelling the library reads as that node; and date columns join the columns a filter may name. Every other cast, every function outside the two sets, every subquery, every bind parameter, plain text beside a date, dictionaries, timestamps and times stay out. The rule on functions is now one about the tree, not the text.

Posture (b): changes nothing. How the data plane admits a consumer (ADR-019, Proposed; ADR-020, Accepted) has no line in the range.

Posture (c): changes nothing. The page's calls and commands and `capabilities/default.json` have no line in the range.

## Findings (none blocks)

| # | Class | Finding | Evidence | Correction and its product lines |
|---|---|---|---|---|
| 1 | Documentation, before the merge | product 239 over 205 and no class 8 amendment. Amendment 2 allows for its comments as the reason, but `predicate.rs` alone is 226 | numstat; section 7 | in the form: "Class 8, budget overrun, §7 not edited: product 239 against a ceiling of 205; `engine/src/predicate.rs` 226, over it alone, and 13 comment lines in `engine/src/attributes.rs`." 0 |
| 2 | Documentation, before the merge | the documents' words | answer 7 | W1 to W5. 0 |
| 3 | Documentation, before the merge | step 1's form still claims the removed test `a_date_column_stays_out_of_the_filter_namespace_with_todays_text`; the worker's `verify-test-claims` fails on it | worker's report | a superseded pin there, by the custodian. 0 |
| 4 | Documentation, older | `referenced_columns` names one product caller of two | `float_filter` | "Its product callers are `kernel/src/session_history.rs`, which records them as a step's `dependencies.fields` (ADR-036 §6), and `float_filter` in `engine/src/stream.rs`, which looks for the float columns among them." At least 5 added plus removed: over the stop of 240, so in another piece |
| 5 | Documentation, older | `bind_admit`, "every column" | `bind_admit`, empty namespace | "every column is a `CAST(NULL AS <type>)` literal, or one constant where no column can be filtered, and the". At least 2: over the stop too, in another piece |
| 6 | Evidence | six rows of T1 assert less than their row says | `one_table_of_date_texts_admitted_and_refused` | assert each whole construct, as the run prints it. 0; tests about 6 |
| 7 | Evidence | no standing test takes a text that is no date, such as `d > 'abc'`, through the whole admission; W4's clause on the message stands on P2 | T4 skips the bind; T7 has `>=` with a good date only | one row in T1: `("d > 'abc'", "type: >")`. 0; tests 1 |
| 8 | Architecture | the next type passes `type_of_division` and rule 1 in silence | answer 4 | none here; a line in the form of steps 3 to 6. 0 |
| 9 | Documentation | `verify-mutation` cannot pair 5 of 12 tests, because the OBSERVED lines stand far from the names; CI does not run it (worker's statement) | worker's report | none needed. 0 |

Room before the hard stop is one product line at most. None of findings 1 to 3, 6 and 7 uses it.

## To the advisor

1. Fence W1 to W5, and SKP-V0 7.3, 7.5 and 8 as proposed.
2. Findings 4 and 5: into another piece, or a word on the ceiling.
3. Findings 6 and 7: take them or leave them.
4. A saved project in an earlier build: say it in item 112 or leave it in the form. Its words need a read of the released build first.
5. The class 8 amendment, before the merge.

## To the human

Nothing. No text reaches more than the one construct, and none of the three conditions changes. `SETOF` was already listed for the digest by ADV-2026-12-24-58.

## Read

Whole: the diff, numstat and log; the form; `predicate.rs` product code; `date_filter.rs`; `pool.rs`; docs/01; docs/09; ADR-021; ADR-023; the human's approvals; ADV-2026-12-24-41, -58, -61 and ADV-2026-12-25-22 item 4; P1 and P2; both narrow reads; item 112; T13's output; the worker's report.
In part: `stream.rs`, `attributes.rs`, `dataset.rs`, `kernel/src/skp.rs`, `session_history.rs`, publish, SKP-V0 sections 7 to 9, the shell files named above, items 45, 46 and 58, ADR-019 and ADR-020 (status lines).
Not read: the library's source, any earlier build of the app, the draft forms of the covering pieces, the reviewer's runs.

REPORT PATH: state/consults/gates/2026-12-26-dates-filtered-step-2-build-gate-architect.md

No call was refused.

---

**Filed by the custodian as the architect gave it, unchanged. The reviewer's build gate runs apart from it.**
