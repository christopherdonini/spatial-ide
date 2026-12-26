VERDICT: PASS WITH NOTES — dates filtered, step 2, form gate, architect: blocking 1; corrections 16; more than the one construct reachable no; ways to a cast node 18, missed by the form 3; clauses true 8 of 9 of docs/09's paragraph, 9 of 9 of the ADR-021 note, 9 of 10 of item 112; for the human 0; posture (a) changes: one cast form joins the predicate allowlist, as the human approved (b) changes nothing (c) changes nothing
Reviewed: form-draft-1.md against main at 9501f3c9

REPORT PATH: state/consults/gates/2026-12-24-dates-filtered-step-2-form-gate-architect.md

Everything here is by reading; I ran nothing. "No" to the question is therefore a reading of our code and of the filed runs. P1 must confirm it for the library's own trees. Class: A1 is Correctness; every other pair is Documentation, or a stronger test or run.

## 1. What blocks

**A1 (Correctness, red-line text).** The form says that item 2 of its ADR-021 note names ADR-023's note of step 1. It does not: item 2 speaks only of "the earlier note". Built so, ADR-023 would go on saying that the filter refuses a date while the code admits one. The words are not the human's. Pair A1 repairs it, and topic 8 gives the whole note.

No redesign. Commit with the pairs, and with the advisor's fences for 2.5 and 2.9.

## 2. The topics

### Topic 1. The mandate
(a) Inside it.
- **Two date columns; a constant beside a constant.** They follow from the date column joining the filter and from the accepted rule on equal types (ADR-021, Note 2026-09-30, item 2). No construct is added. `BETWEEN` needs the pair of constants for its two ends.
- **`IN` with dates.** This is a row of equalities with written dates, which is what item 3 approves. It needs the edit in `walk_expr`, and the edit admits only the one node.

(b) Admitting every spelling with the same tree is right. The human's own reason is that the library reads the three as one thing. A spelling with the same tree reaches nothing further, and one with another tree is refused.

Nothing goes back to the human. I recommend one line of information in the next message: two date columns can also be compared with each other.

### Topic 2. The question
"M" marks a way that section 4 does not name.

| # | Way to a date cast node | Answer | By what |
|---|---|---|---|
| 1 | one side of a comparison | admitted | `walk_expr`, then rule 1 or 2 |
| 2 | input or end of `BETWEEN` | admitted | the same |
| 3 | member of `IN` | admitted | 2.3 |
| 4 M | left of `IN`, or child of `IS [NOT] NULL`: `DATE '…' IN (…)` | admitted, harmless | walked as any value |
| 5 | bare, as the whole condition | refused | the BOOLEAN check or `type_walk` |
| 6 | under `NOT`, `AND`, `OR` | refused | binder or `type_walk` |
| 7 M | operand of `+ - * /` or unary `-` | refused, **but only after the bind** | `type_walk` |
| 8 | operand of `LIKE`, `ILIKE` | refused | binder or `type_walk` |
| 9 | pattern of `LIKE`, `ILIKE` | refused | `walk_expr`, a `CONSTANT` only |
| 10 | a cast inside a cast | refused | 2.1, child |
| 11 | another target; `DATE[]`; a modifier; an unbound type | refused | 2.1, `cast_type` |
| 12 | child NULL, a number, a column, a parameter | refused | 2.1, child |
| 13 | child a subquery or a function | refused | 2.1, child |
| 14 | text that is not ten checked characters | refused, S1 | 2.2 |
| 15 | `TRY_CAST` | refused | 2.1, `try_cast` |
| 16 | a further key, or one missing | refused | 2.1 |
| 17 | `DATE … COLLATE …` | refused | last arm of `walk_expr` |
| 18 M | inside `CASE`, `COALESCE`, an array, a window, a lambda, or a function's argument; also `date('…')` as a call | refused | the outer node is refused before its children are walked |

**Row 7** is the only one with a consequence. The date is walked, then bound in `SELECT … LIMIT 0` over typed NULL columns, so the library looks up its own `+` or `-` for dates before `type_walk` refuses the text. The operators are ones that the allowlist already admits. No row, file or extension is reached. It does decide the last clause of docs/09's paragraph (topic 8).

**The stage order has no window.** `AdmittedPredicate::admit` binds nothing that has not been walked. The types are checked after the bind, as for every type today. The scan runs only on an `AdmittedPredicate`. `alias` and `query_location` are read by no code that acts.

### Topic 3. The constitution

| Text | Finding |
|---|---|
| docs/01 | kept. No cast is added in silence: the user writes it, and plain text is refused with the form shown (principle 8) |
| docs/09 | changed as approved, in the predicate allowlist only. No standing sentence of the section becomes untrue |
| ADR-021 | kept. The construct list grows by a dated note; the two function sets and the dialect stand |
| ADR-021, decision 6 | **kept by 2.2.** The library parses the text. 2.2 reads ten characters of a constant in the library's own tree, as the check of a number's range does |
| ADR-023 | step 1's note goes out of date for the filter: A1 |
| ADR-004 | kept. A text on the control plane; no bulk data |
| ADR-006 | class 1, as the form says |

### Topic 4. `Date` elsewhere
No hole.
- **Harmless and unnamed:** the NaN check in `engine/src/stream.rs`, which takes only Float32 and Float64; `int_bits_signed`, whose last arm gives none; `dependencies_json`, which writes the type as free text.
- **`bt1b_engine_type_as_plan_id`** already has a last arm that gives the shown name, so the form's row is wrong: A2.
- **`inferred_type`** can newly read `Date32`, for a bare date column: A14.
- **A second product caller** is not named: `prepare` in `kernel/src/session_history.rs`, for `filter.apply`: A5.
- **Bundle:** a date filter does not reach it. `kernel/src/publish/mod.rs` refuses any row filter, and the app exports without the filter. So there is no re-read to change.

### Topic 5. The sentences
None is the human's wording.
- **S1** is true, but its tail about subqueries and function calls does not explain a badly written date. The price named in the points is too high. The Display of `ConstructNotAdmitted` can test for this one construct, held in one constant, and print another sentence. That is about four lines in the same file, and no other refusal changes. Whole message proposed:

`refused: a date is written like DATE '2024-03-15': four digits, two and two, a day that exists, years 0001 to 9999`

Clause check: the form, the digits, the day and the years are all `is_calendar_date_text`. The `construct` field keeps the drafted S1. If the advisor prefers the drafted S1 in today's frame, it does not block.
- **S2:** true and good. Take it.
- **S3:** true. Plainer: `a date can be compared only with a date or with NULL, and cannot be used in arithmetic`. Clause check: `is_admitted_comparison`, rules 1 and 2; `admitted_arithmetic_result`, which gives nothing for a date; `type_of_division` after 2.4.

### Topic 6. Kernel, shell, card
True as read. The kernel passes the engine's text, and the refusal block shows `message` whole. `LITERAL` in `filterClauses.ts` knows numbers and quoted text, so a card with a written date is shown as used on its own. `d IS NULL` stays a simple condition. I found nothing in the shell that builds a condition from values, so nothing writes a refused form.

### Topic 7. The literal
Right that it does not move. No key, code or closed value is added. An older shell of the same literal sends the text as before and reads either answer in shapes that it has. I know of no other client. The dialect stays, because no admitted text changes its meaning.

### Topic 8. Clauses

**docs/09's paragraph: 8 of 9.**

| Clause | Proof | True |
|---|---|---|
| one construct joins | 2.1, 2.3 | yes |
| by the approval of item 3 | the filed approval | yes |
| a cast of a text constant to a date | `date_cast_text` | yes |
| four digits, two and two, hyphens | `is_calendar_date_text` | yes |
| year 0001 to 9999, a day that exists | the same | yes |
| node and text are checked before the bind | order in `admit` | yes |
| every other cast and function stays refused | the `CAST` and `FUNCTION` arms | yes |
| plain text beside a date stays refused | `is_admitted_comparison`; the binder | yes |
| no function becomes reachable | row 7: during admission the library resolves date `+` and `-` | **cannot be said as worded** |

Words that can be said, for the advisor's fence:

> One construct joins the predicate allowlist, by the human's approval of ADV-2026-12-24-25, item 3: a cast of a text constant to a date, as in `DATE '2024-03-15'`. The text is four digits, two and two, joined by hyphens, with a year from 0001 to 9999 and a day that exists. The engine decides by the node that DuckDB's parser returns and by the constant in it, not by how the cast is spelled, and before the predicate is bound. Every other cast stays refused, `TRY_CAST` among them; so do every function not admitted before and plain text beside a date. An admitted predicate reaches no function, file, table or setting that it could not reach without this construct.

Clause check of the last sentence: an admitted predicate holds no date in arithmetic (`type_walk`), and the function sets are not edited.

**The ADR-021 note: 9 of 9 true, but incomplete.** Whole:

> 1. The construct list of decision 6 gains one form of cast, the one that docs/09's dated paragraph names. The two function sets stand. 2. `Date32` columns join the filter's namespace. From this note on, two earlier statements hold no longer, for the filter alone: that of this ADR's note which left `Date32` out, and that of ADR-023's note which says that a filter refuses a date. Dictionary-encoded columns stay out, whatever their value type. 3. A written date may stand where a literal may, also as a member of an `IN` list, but not as a pattern of `LIKE` or `ILIKE`. 4. A date is compared with a date or with NULL and with nothing else; two date columns can therefore be compared. Arithmetic, division, `LIKE` and `ILIKE` over a date are refused. 5. No code, field or `reason` value is added, and the dialect string stays.

Clause check: 1, 2.1 and 2.3. 2, `filterable_column_type` and `duckdb_type_name`. 3, the `COMPARE_IN` arm and the pattern check. 4, `is_admitted_comparison`, `type_of_division`, `check_pattern`. 5, 2.8. The advisor should also say whether this ADR's note of 2026-09-24, item 1, needs naming, once step 1's words are fixed.

**SKP-V0, whole texts.** `<date>` is the date of the ADR note.

§7.3:
> **Dated note, no literal change (<date>; ADR-021's note of that date).** A `Date32` column is in this namespace, with the type `DATE`. Step 1's note, which left it out, holds no longer. A dictionary over dates stays out, as every dictionary-encoded column does. `Date64`, timestamps and times of day stay refused by type.

§7.4:
> **Dated note, no literal change (<date>; ADR-021's note of that date).** `CAST` stays refused by name but for one form: a cast, not a `TRY_CAST`, of a text constant to `DATE`. The text is four digits, two and two, joined by hyphens, with a year from 0001 to 9999 and a day that exists. `DATE '2024-03-15'`, `CAST('2024-03-15' AS DATE)` and `'2024-03-15'::DATE` give one and the same node and are admitted alike. Such a date may stand where a literal may, also as a member of an `IN` list, but not as the pattern of `LIKE` or `ILIKE`. A text outside the form is refused with `skp.filter_construct_not_admitted`, and the message says how a date is written. A date is compared with a date or with NULL and with nothing else (§7.6).

§7.5:
> **Dated note, no literal change (<date>).** An entry of `operand_types` can read `DATE`, alone or followed by ` literal`, and `inferred_type` can read `Date32`. No code, field or `reason` value is added.

§8:
> ### Note: a filter may name a date column and a written date (<date>; no literal change)
>
> The texts that a filter admits widen by `Date32` columns (§7.3) and by one form of cast (§7.4). No key, command, code or `reason` value is added, and no fixture changes. A client of this literal sends the text as before and reads either answer in shapes that it has. The dialect stays `duckdb-expr/0`.

Clause check: 2.4, 2.1 to 2.3 and 2.8; the three spellings, run 5. P1 confirms the tree.

**Item 112: 9 of 10.** The clause that the message shows the form to use cannot be said of every plain text. `'abc'` and `'15.03.2024'` may stop at the binder with the library's own words (P2 decides). An ordinary user can meet this. True words for that sentence:

> A date written as plain text is refused; where the text reads as a date, the message shows the form to use.

Clause check: S2 answers when the bind passes and `type_walk` refuses. If P2 shows a readable text that stops at the binder, such as `'2024-3-15'`, the second half goes.

**Standing sentences that become untrue and are not named (A4):**
- the title and first sentences of step 1's text, where they say that a filter refuses a date column;
- the sentence on the `@` list, as far as it speaks of dates;
- the *Confirmed* paragraph, which says that a filter with a date literal on a date column was refused. It must be dated as a run made before this step;
- the item's source comment, which says that `walk_expr` refuses a date literal.

**Item 46** stays true with the human's approved sentence. Not touched.

### Topic 9. Sections 3 to 9
- **P1 to P3 are the right runs.** P1 asks only `json_serialize_sql`, and P2 can be asked of the library directly over `CAST(NULL AS DATE)`. Neither needs step 1, and P1 decides the whole piece, so it should run now. P3 needs a date file and waits for step 1. Pairs A6 and A16.
- **P2** lacks texts that users will type: A7.
- **T1, T2, T6** need the rows of A8, A9 and A10.
- **The witness of T8** depends on the campaign drawing `DATE '2020-01-01' < d32` with its fixed seed. That is likely, but no line that I read states it. If the witness stays green, that is a stop for the advisor, not a reason to edit the list.
- **Stops:** enough. Stop 1 is exactly the human's last sentence.
- **What step 2 undoes of step 1:** complete, with two additions. If pair R2 of the reviewer's step-1 gate is taken, `not_publishable` has three other callers, not two (A3). If R9 is taken, the kernel test carries a dated comment that this step must answer (A15).
- **Order:** step 1, then this. The file's-own-spelling piece goes before or after it, never beside it, because both edit `engine/src/predicate.rs` and the campaign. Pull request 481 is not mentioned in the form. I did not read its paths, so the custodian compares them before the start.
- The node stays open for times and timestamps: right.

### Topic 10. The six points

| # | Answer |
|---|---|
| 1 | Take all three; S1 with its own Display sentence, about four lines |
| 2 | Agree: admit. The mandate is not exceeded; one line of information to the human |
| 3 | Agree: the clause in item 112 now, the shell piece later |
| 4 | Agree, with the words of topic 8 |
| 5 | Agree: the literal stays, with the §8 note above |
| 6 | Agree: whichever is gated first goes first |

To cut without loss: facts 1 to 3 of section 0, which 2.1, 2.3 and the evidence repeat. In section 8, items 4, 5 and 6 repeat section 2.

### Topic 11. Posture
- **(a) docs/09:** changes. A cast of a text constant to a date joins the predicate allowlist and nothing else does; the human approved exactly this in item 3 of ADV-2026-12-24-25.
- **(b) ADR-019 and ADR-020:** changes nothing. Tickets, origin and token are not touched; the text is checked before a ticket exists, as today.
- **(c) Page calls and `capabilities/`:** changes nothing. `default.json` holds three default permissions, and no command is added.

## 3. The pairs

**A1** — 2.9, under the ADR-021 note. BLOCKING

OLD
```
(2.3; 2.4; the table of 2.4; 2.8.) ADR-023's note of step 1 says that the filter refuses a date. It is dated and stays; item 2 names it.
```
NEW
```
(2.3; 2.4; the table of 2.4; 2.8.) ADR-023's note of step 1 says that the filter refuses a date. It is dated and is not edited. The ADR-021 note must name it and say that this part holds no longer, for the filter alone. The draft above does not do so; the advisor's fence does, and without it the worker stops (stop 7).
```

**A2** — section 3, the plan-id helper. NOT BLOCKING

OLD
```
| `bt1b_engine_type_as_plan_id`, same file | an arm for `Date`, to compile |
```
NEW
```
| `bt1b_engine_type_as_plan_id`, same file | no edit: its last arm already gives the shown name, `DATE` |
```

**A3** — 2.7. NOT BLOCKING

OLD
```
No product change. `filter_error_of` in `kernel/src/skp.rs` maps each variant field for field, `RefusalBlock.tsx` shows the message whole, and the `@` list already offers date columns. Step 1's gap, that the list offers a date the filter refuses, closes. `not_publishable` keeps its two other callers.
```
NEW
```
No product change. `filter_error_of` in `kernel/src/skp.rs` maps each variant field for field, `RefusalBlock.tsx` shows the message whole, and the `@` list already offers date columns. Step 1's gap, that the list offers a date the filter refuses, closes. `not_publishable` loses the caller in the `Date32` block and keeps every other one that step 1 leaves on main; the worker names them in the report.
```

**A4** — 2.9, item 112. NOT BLOCKING

OLD
```
**`KNOWN-LIMITATIONS.md`, the item on dates, times of day and timestamps (112), on step 1's text.** Untrue after this step: that a filter naming a date column is refused; that a date literal is refused for its form; the advice to rewrite the file, for dates. Also for a timestamp column: `ts > DATE '2024-01-01'` now passes the form and is refused with the column's name, so the example of a refusal for form becomes `ts > TIMESTAMP '2024-01-01 10:00:00'`. Proposed for dates:
```
NEW
```
**`KNOWN-LIMITATIONS.md`, the item on dates, times of day and timestamps (112), on step 1's text.** Untrue after this step: that a filter naming a date column is refused, in the title, the first sentences and the sentence on the `@` list; that a date literal is refused for its form; the advice to rewrite the file, for dates. The *Confirmed* paragraph names a refused filter with a date literal on a date column: it is dated as a run made before this step. The source comment, which says that `walk_expr` refuses a date literal, is brought current. Also for a timestamp column: `ts > DATE '2024-01-01'` now passes the form and is refused with the column's name, so the example of a refusal for form becomes `ts > TIMESTAMP '2024-01-01 10:00:00'`. Proposed for dates (the clause on the message is fenced after P2):
```

**A5** — 2.10, the seam. NOT BLOCKING

OLD
```
- **Seam and caller.** Shell to kernel to engine to scan. The one new input is text; its product caller is `viewport_query`. T7 proves it over the real socket. No `pub` item is added.
```
NEW
```
- **Seam and caller.** Shell to kernel to engine to scan. The one new input is text. It has two product callers of `AdmittedPredicate::admit`: `viewport_query`, and `prepare` in `kernel/src/session_history.rs` for a recorded `filter.apply`. T7 proves the first over the real socket, and records one `filter.apply` with `d >= DATE '2024-03-15'` for the second. No `pub` item is added.
```

**A6** — section 4, before the runs. NOT BLOCKING

OLD
```
**What reading cannot settle, each a run before the build** (one tester, on main after step 1, an uncommitted test, on the pool's own connection settings; the report is filed and named in an amendment before any code):
```
NEW
```
**What reading cannot settle, each a run before the build** (one tester, an uncommitted test, on the pool's own connection settings; P1 and P2 ask the library directly, P2 over a relation of `CAST(NULL AS DATE) AS d` and the other columns, and may run before step 1 is on main; P3 needs a date file and runs after it; each report is filed and named in an amendment before any code):
```

**A7** — section 4, P2. NOT BLOCKING

OLD
```
- **P2.** Which stage answers, once a `DATE` surrogate exists: `d > '2024-03-15'`, `d > 'abc'`, `d > 0`, `d > 20240315`, `d + 1 > DATE '…'`, `d - DATE '…' > 0`, `d / 2 > 0`, `-d IS NULL`, `d LIKE '2024%'`, `d AND TRUE = TRUE`, `zone > DATE '…'`, an integer column `> DATE '…'`. The binder's own words are recorded.
```
NEW
```
- **P2.** Which stage answers, once a `DATE` surrogate exists: `d > '2024-03-15'`, `d > 'abc'`, `d > 0`, `d > 20240315`, `d + 1 > DATE '…'`, `d - DATE '…' > 0`, `d / 2 > 0`, `-d IS NULL`, `d LIKE '2024%'`, `d AND TRUE = TRUE`, `zone > DATE '…'`, an integer column `> DATE '…'`; also `d >= '2024-3-15'`, `d = '15.03.2024'`, `d IN ('2024-03-15')`, `d BETWEEN '2024-01-01' AND '2024-12-31'`, `d + '1' > DATE '…'`, `DATE '…' - DATE '…' > 0`, `d / NULL IS NULL`, and the node of `d NOT IN (DATE '…')`. The binder's own words are recorded.
```

**A8** — section 5, T1. NOT BLOCKING

OLD
```
| T1 | `one_table_of_date_texts_admitted_and_refused` | new `engine/tests/date_filter.rs` | section 4's table and fact 4's texts through `AdmittedPredicate::admit`; for each refusal the code and the whole construct; `zone IN (TRUE)` keeps the old `IN` words |
```
NEW
```
| T1 | `one_table_of_date_texts_admitted_and_refused` | new `engine/tests/date_filter.rs` | section 4's table and fact 4's texts through `AdmittedPredicate::admit`; for each refusal the code and the whole construct; `zone IN (TRUE)` keeps the old `IN` words; refused also: a date inside `CASE`, `COALESCE`, an array and a function's argument, `date('…')`, a date as a pattern of `LIKE`, a date constant in `+` and `-`, a bare date; admitted also: a date constant left of `IN`, `DATE '…' IS NULL`, `NOT (d BETWEEN …)`; `NOT IN` as P2 found it |
```

**A9** — section 5, T2. NOT BLOCKING

OLD
```
| T2 | `a_cast_node_that_is_not_exactly_a_date_text_is_refused` | `engine/src/predicate.rs` | built nodes: `try_cast` missing, true, or a string; an extra key at each level; `type_info` not null; child NULL, INTEGER, a nested cast, a column |
```
NEW
```
| T2 | `a_cast_node_that_is_not_exactly_a_date_text_is_refused` | `engine/src/predicate.rs` | built nodes: `try_cast` missing, true, or a string; an extra key at each level; `type_info` not null; child NULL, INTEGER, a nested cast, a column; each node is given to `walk_expr` and to `type_of_value`, and both refuse it; one exact node is taken by both |
```

**A10** — section 5, last row of T6's table. NOT BLOCKING. The three new rows are by reading and want the custodian's script.

OLD
```
| `d = DATE '2024-03-15' OR d IS NULL` | 15, 16 |
```
NEW
```
| `d = DATE '2024-03-15' OR d IS NULL` | 15, 16 |
| `DATE '2024-03-15' <= d` | 9 to 15 |
| `d IS DISTINCT FROM DATE '1970-01-01'` | 1 to 6, 8 to 16 |
| `d = d` | 1 to 15 |
```

**A11** — 2.3, last line. NOT BLOCKING

OLD
```
- `walk_expr`'s doc and the module's doc name the construct and the human's item 3.
```
NEW
```
- `walk_expr`'s doc and the module's doc name the construct and the human's item 3. Brought current with them, because this step makes them untrue: the comment on the `COMPARE_IN` arm and the doc of `check_between` where they say that every member is a literal `CONSTANT`; the doc of `bind_admit` where it lists what a walked text can hold; the doc of `literal_typed`; the doc of `sentence` on `ConversionRounds`.
```

**A12** — section 4, last row of the table. NOT BLOCKING

OLD
```
| `current_date`, `today()`, `make_date(…)`, `date_trunc(…)` | refused as today | function or unknown column |
```
NEW
```
| `current_date`, `today()`, `make_date(…)`, `date_trunc(…)`, `date('…')` | refused as today | function or unknown column; P1 shows the node of `date('…')` |
| a passing date inside `CASE`, `COALESCE`, an array, a window, a lambda or a function's argument | refused as today | the outer node is refused before its children are walked |
| a passing date left of `IN`, or under `IS [NOT] NULL` | **admitted** | the one construct, where any literal may stand |
| a passing date as an operand of `+`, `-`, `*`, `/` | refused by `type_walk`, or by the binder before it | types |
| a passing date alone, or under `NOT`, `AND`, `OR` | refused by the binder, the BOOLEAN check or `type_walk` | types |
| a passing date as the operand or the pattern of `LIKE`, `ILIKE` | refused | the operand by types, the pattern by `walk_expr` |
```

**A13** — section 4, after the table. NOT BLOCKING

OLD
```
What runs for the admitted node is the library's own reading of ten checked characters as a day. It reads no file, loads no extension and names no function of the catalogue. All other arms of `walk_expr` are not edited, so nothing else can pass by this change.
```
NEW
```
What runs for the admitted node is the library's own reading of ten checked characters as a day. It reads no file, loads no extension and names no function of the catalogue. Of the other arms of `walk_expr` only `COMPARE_IN` is edited, and it takes the same node alone, so nothing else can pass by this change. One thing is disclosed: a date beside `+`, `-`, `*` or `/` passes the walk and is bound over a relation of no rows before `type_walk` refuses it, so during admission the library looks up its own operator for dates. No such text is admitted, and no file or extension is touched by it.
```

**A14** — 2.8. NOT BLOCKING

OLD
```
**The literal does not move.** No key, code, command, message key or `reason` value is added; `operand_types` holds the engine's type names, which SKP-V0 does not list as closed, and can now read `DATE`. A shell of the earlier literal sends the text and shows the answer as before, unlike step 1, where it would fail on the batch. The dialect stays `duckdb-expr/0`: no text admitted today changes its meaning (ADR-021 decision 3). SKP-V0 changes in words only, and the piece still counts as the one under `protocol/`.
```
NEW
```
**The literal does not move.** No key, code, command, message key or `reason` value is added; `operand_types` holds the engine's type names, which SKP-V0 does not list as closed, and can now read `DATE`; `inferred_type` can now read `Date32`, for a date column alone as a condition. A shell of the same literal, built before this step, sends the text and shows the answer as before, unlike step 1, where it would fail on the batch. The dialect stays `duckdb-expr/0`: no text admitted today changes its meaning (ADR-021 decision 3). SKP-V0 changes in words only, and the piece still counts as the one under `protocol/`.
```

**A15** — section 3, the kernel test. NOT BLOCKING

OLD
```
| `a_filter_refusal_for_a_still_refused_type_keeps_todays_reason_byte_for_byte`, `kernel/tests/skp_projection.rs` | same assertion, on column `d`, `Decimal128(10, 2)`, from `write_wide_decimal(…, Plain, 10, 2)` |
```
NEW
```
| `a_filter_refusal_for_a_still_refused_type_keeps_todays_reason_byte_for_byte`, `kernel/tests/skp_projection.rs` | same assertion, on column `d`, `Decimal128(10, 2)`, from `write_wide_decimal(…, Plain, 10, 2)`; the column's name and the type's name in the expected text change with it; if step 1 left a dated comment on this test's recorded mutation, a second dated line says which arm answers for the decimal, and the mutation is seen red again |
```

**A16** — section 9, item 2. NOT BLOCKING

OLD
```
2. Step 1 is on main first. P1 to P3 run there. The worker starts after their amendment, when no other piece works under `protocol/` or in `engine/src/predicate.rs`; `state/drafts/2026-12-24-a-filter-by-the-files-own-spelling-form-lead-data-draft.md` edits that file too, so one of the two follows the other, as the advisor places them.
```
NEW
```
2. P1 and P2 may run at once. Step 1 is on main before P3 and before the worker. The worker starts after the amendment that names the three reports, when no other piece works under `protocol/` or in `engine/src/predicate.rs`; `state/drafts/2026-12-24-a-filter-by-the-files-own-spelling-form-lead-data-draft.md` edits that file too, so one of the two follows the other, as the advisor places them.
```

## 4. To the advisor, in one place
1. Fence the ADR-021 note so that it names ADR-023's note (A1; words in topic 8).
2. docs/09's last clause: take the replacement in topic 8. It is posture text and rests on the human's approval of item 3; it promises less than the draft, not more.
3. S1: its own Display sentence or today's frame. I recommend its own.
4. S3: the plainer words of topic 5.
5. The four SKP-V0 notes of topic 8.
6. Item 112: the sentence on plain text after P2, and the four places of A4.
7. Let P1 run now; it can end the piece before any work is spent on it.
8. One line to the human, no question: two date columns can also be compared with each other.

No ADR is missing. A dated note on ADR-021 is the right vehicle.

## 5. Files read
Inputs, whole: the form draft and `points.md`; step 1's form draft; both gates of step 1. In `D:/wt/read-main-9501f3c9`:
- `state/`, whole: ADV-2026-12-24-25 and the human's approval; ADV-2026-12-24-16; the tester report on runs 1 to 5. The report of 2026-12-03, part 4, and the draft form on the file's own spelling, by search.
- `docs/`: 01, 09 and ADR-021 whole; ADR-023 in part; ADR-019 and ADR-020, their first 70 lines, and both by search for filter, predicate, column and allowlist. `protocol/skp/SKP-V0.md`: §7 mostly, part of §8, its headings.
- `engine/`: product code of `src/predicate.rs` whole, its tests in part; `src/stream.rs` in part; `src/pool.rs` by search; `tests/admission_property_campaign.rs` in large part; `tests/filter_type_admission.rs` in part.
- `kernel/`: `src/session_history.rs` in part; `src/publish/mod.rs`, `src/skp.rs` and `tests/skp_projection.rs` by search.
- `frontends/shell/`: `filterClauses.ts` and `capabilities/default.json` whole; `RefusalBlock.tsx` and `formatRefusal.ts` by search.
- `KNOWN-LIMITATIONS.md`: items 45, 46, 111, 112.

## 6. Not read
The library's source. ADR-004 at source in this gate: that row rests on its digest in the project instructions and on the form. The generators of the campaign, and so whether the seed draws the date template. The body of `filter_error_of`. Pull request 481. The walkthrough: that nothing in it becomes untrue is the form's word. The reviewer's report was not looked for.

## 7. Departures
- One file search was refused by the search tool's own pattern syntax and one named a wrong path; both were asked again correctly. Some prints left out long lines.
- The three new rows of A10 were worked out by reading.
- I count S1's additional cost by eye.

No call was refused.

---

*Filed by the custodian as it arrived, (30598 bytes, sha256 3a90c15fe31ebb113fdfa1d60b3e65631ef7e4e082adb95a8870a0031734159b). The custodian's script finds each of the sixteen pairs once in the draft. The draft is not committed as a form. The words of topics 5 and 8 are the architect's proposals and wait for the advisor.*
