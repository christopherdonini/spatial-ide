# A filter may compare a date column with a date written in one form: preregistration (full form)

*Node `dates-times-and-timestamps-are-neither-shown-nor-filtered`, step 2 of 2. Drafted by the architect at main 1341f69480db8b3045df2112b5e9e0b5a4170632, on step 1 as its form has it. Branch: `cut/dates-filtered-step-2`. Base for every count: the head of main at the branch's last main-in. Committed before any code; append-only.*

## 0. Disclosure

**Authority.** The human's approval of ADV-2026-12-24-25, 2026-12-24 (`state/directives/2026-12-24-the-humans-message-adv-2026-12-24-25-approved.md`; the text is in `state/consults/2026-12-24-advisor-draft-adv-2026-12-24-25-for-the-humans-approval-dates-times-and-timestamps-not-the-humans-words.md`). Its item 3 is the whole mandate, verbatim:

> 3. A filter may compare a date column with a date written in one form: `DATE '2024-01-01'`, with four digits, two and two, a year from 0001 to 9999 and a day that exists. The same date written as `CAST('2024-01-01' AS DATE)` or as `'2024-01-01'::DATE` is taken too, because the database library reads all three as one thing. This changes the filter's allowlist, which docs/09 covers: one construct joins it, a cast of a text constant in this form to a date. Every other cast, every function, and plain text beside a date stay refused. docs/09 and section 7.4 of SKP-V0 say so, in words the advisor rules from the gates. If a gate finds that anything more than this one construct becomes reachable, the piece comes back to me.

Also ADV-2026-12-24-16 items 1 and 3.

**Gates and ruling.** Both form gates read the draft before its commit: `state/consults/gates/2026-12-24-dates-filtered-step-2-form-gate-architect.md` and `state/consults/gates/2026-12-24-dates-filtered-step-2-form-gate-reviewer.md`, each PASS WITH NOTES. ADV-2026-12-24-41 (`state/directives/2026-12-24-advisor-ruling-adv-2026-12-24-41-dates-filtered-step-2-the-one-ruling-after-both-form-gates.md`) takes their pairs, rules the strings of 2.5, and lets P1 and P2 run now. It reads three things as inside item 3, each to be told to the human: a cast spelled with a schema before the type's name, if P1 shows the same node for it and a schema that does not exist is refused; two date columns, or two written dates, compared with each other, and a date tested for NULL; and a filter with a date in arithmetic that is refused only after the library has looked up its own operator for it. If a run, a test or a gate finds anything beyond these, stop 1 of section 6 applies.

**Evidence.** `state/consults/2026-12-24-dates-and-times-runs-1-to-5-and-empty-shapes-in-a-real-file-tester-report.md`, runs 3b and 5. The fields of a cast node, seen on a cast to BOOLEAN: `state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-probe-part-4-tester-report.md`.

**What a user sees.** After step 1 a date column is shown, and every filter that names it is refused. After this step `d >= DATE '2024-03-15' AND zone = 'a'` works.

| Typed | Answer after this step |
|---|---|
| `d >= DATE '2024-03-15'`, `CAST('2024-03-15' AS DATE)`, `'2024-03-15'::DATE` | applied |
| `d >= '2024-03-15'` | refused; the message shows the form to use |
| `d >= DATE '2024-3-15'`, `DATE '2024-02-30'`, `DATE 'infinity'` | refused; the message says how a date is written |
| `year(d) = 2024`, `d > TIMESTAMP '2024-03-15'`, `d > TRY_CAST('2024-03-15' AS DATE)` | refused with today's words |

**Facts, read at the head above or seen in the runs.**
1. The filter is admitted in stages in `engine/src/predicate.rs`: `structural_admit` (the library's own parser gives a tree, `walk_expr` walks it), `namespace_admit` (columns), `bind_admit` (the text bound to a relation of no rows), `type_walk` (types of each pair).
2. A date literal arrives as a `CAST` node. `walk_expr` refuses every `CAST`, `TRUE` and `FALSE` among them.
3. The three spellings give one tree. `TRY_CAST` differs only in `try_cast` (run 5).
4. The library takes more as a date than the mandate does: `2024-1-1`, `2024/01/01`, a date with a time, `infinity`, `-infinity`, `epoch`, blanks around it, `0000-01-01`, `10000-01-01` (run 5). So our own check decides.
5. Run 3b: 136 comparisons on `Date32`, none wrong. The plan compared the bare column with a constant of type DATE.
6. `type_of_division` refuses only text and true-or-false operands. A date would pass it as a number.
7. The one sentence left for a date in arithmetic speaks of floats and carries a placeholder mark. It would be untrue.
8. `engine/tests/admission_property_campaign.rs` holds `DATE '2020-01-01' < d32` and calls any `CAST` in an admitted text a fault. Step 1 needs no edit there; this step does.

**Not read.** The library's own source. macOS and Linux.

## 1. Claims

- **C1.** Exactly one construct joins the allowlist: a cast, not a trying one, of a text constant to a date. The functions, files, tables and settings a filter can reach are what they were. *Falsified by* any other cast, function, table or parameter that is admitted.
- **C2.** The text of that constant is ten characters that name a day of the years 0001 to 9999. *Falsified by* another text admitted, or such a day refused.
- **C3.** An admitted filter gives the rows whose stored day fits it, over the earliest and latest stored days, days before 1970 and a missing value. *Falsified by* one row too many or too few.
- **C4.** The text the scan runs is the text that was checked, byte for byte, and the date column is compared as stored, without a cast. *Falsified by* a rewritten text, or a plan with a cast on the column.
- **C5.** Every text that holds no cast of a text constant to a date gets today's answer, byte for byte, unless it names a `Date32` column. A date whose text fails 2.2 was refused as `CAST` and now reads S1. *Falsified by* a changed existing assertion outside section 3.

**Not claimed, and disclosed.**
- Timestamps, times of day, 64-bit dates, dates stored as whole numbers, a dictionary over dates; plain text beside a date; functions such as `year`; words such as today; speed; that parts of a file are skipped (run 3b did not see it); other systems.
- In the Filter section a card with a date condition is marked as used on its own, because `recognizeSimple` in `frontends/shell/src/workspace/filterClauses.ts` knows only names, numbers and quoted text. A user joins conditions in one text. Limitation item 45 covers it.
- A saved project keeps the filter's text and the column's type name `Date32`. An earlier build that applies it refuses it.
- The library calls its two extreme days `infinity` and `-infinity`. A file can store them, and they compare as the numbers they are.

## 2. The change

One product file, `engine/src/predicate.rs`.

### 2.1 The node that is admitted
New `fn date_cast_text(node: &Value) -> Option<&str>`: the constant's text if the node has exactly this shape, else `None`.

| Where | Exactly |
|---|---|
| the node | the keys `alias`, `cast_type`, `child`, `class`, `query_location`, `try_cast`, `type`, and no other; `class` = `CAST`; `type` = `OPERATOR_CAST`; `try_cast` present and the boolean `false` |
| `cast_type` | the keys `id`, `type_info`; `id` = `DATE`; `type_info` null |
| `child` | the keys `alias`, `class`, `query_location`, `type`, `value`; `class` = `CONSTANT`; `type` = `VALUE_CONSTANT` |
| `child.value` | the keys `is_null`, `type`, `value`; `is_null` = `false`; `type` = `{id: VARCHAR, type_info: null}`; `value` a string |

`alias` and `query_location` may hold anything. So the child is never NULL, a number, a parameter, a column, an expression or another cast. Spelling does not count: what the library gives as this tree is admitted, everything else is not. A later library that adds a key makes every date refused, not admitted.

### 2.2 The text
New `fn is_calendar_date_text(text: &str) -> bool`, over bytes: length 10; ASCII digits at 0-3, 5-6 and 8-9; `-` at 4 and 7; year 1 to 9999; month 1 to 12; day 1 to the month's length; February has 29 days when `y % 4 == 0 && (y % 100 != 0 || y % 400 == 0)`. No sign, blank, `BC`, `infinity` or `epoch` can pass. It reads the constant in the library's own tree, so it is no second reader of SQL (ADR-021 decision 6).

### 2.3 The walk
- `walk_expr`, arm `CAST`: `None` gives today's refusal, construct `CAST`; a text that fails 2.2 gives `ConstructNotAdmitted` with string S1; else `Ok`.
- `walk_expr`, arm `COMPARE_IN`: a member may be a `CONSTANT`, or a node for which `date_cast_text` is `Some`. Every other member keeps "IN with a non-literal list member".
- The pattern of `LIKE` and `ILIKE` stays a `CONSTANT` only.
- `walk_expr`'s doc and the module's doc name the construct and the human's item 3. Brought current with them, because this step makes them untrue: the comment on the `COMPARE_IN` arm and the doc of `check_between` where they say that every member is a literal `CONSTANT`; the doc of `bind_admit` where it lists what a walked text can hold; the doc of `literal_typed`; the doc of `sentence` (two sentences for `ConversionRounds`, and which refusals get the float one); the docs of `type_of_division` and `names_text_or_boolean`.

### 2.4 Columns and types
- `filterable_column_type`: step 1's `Date32` block goes. The dictionary exclusion stays before the gate, so a dictionary over dates keeps today's refusal.
- `duckdb_type_name`: `D::Date32 => Some("DATE")`. `EngineType` gains `Date`, shown as `DATE`; `engine_type_of_surrogate` gains `"DATE"`.
- `type_of_value` gains a `CAST` arm: `Some` of a text that passes 2.2 is a literal of `Date`; else the refusal of 2.3. It asks both functions again and trusts no earlier stage.
- `type_of_division`: a `Date` on either side joins the refusal.
- `is_admitted_comparison`, `check_pair`, `check_comparison`, `check_between`, `check_in`, `check_pattern`, `admitted_arithmetic_result`, `determine_reason`: not edited.

**With which operators.**

| Use | Answer, and by what |
|---|---|
| `=`, `<>`, `<`, `<=`, `>`, `>=`, `IS [NOT] DISTINCT FROM`, `BETWEEN`, `IN`, a date column beside a date | admitted: equal types (rule 1 of `is_admitted_comparison`) |
| `IS [NOT] NULL`; a NULL beside a date | admitted, as for every type (rule 2) |
| `NOT`, `AND`, `OR` around these | admitted, as today |
| a date beside a date constant alone, two date columns | admitted by rule 1, as `1 = 1` and `a = b` are. `BETWEEN` needs it for its two ends. No construct is added by it |
| `LIKE`, `ILIKE`, `+`, `-`, `*`, `/`, unary `-` | refused |
| a bare date where true or false is expected | refused |
| a date beside a column of text, numbers or true-or-false | refused by the binder or by `type_walk` |
| a date beside a timestamp or a time column | refused at the column, with its name, as today |

### 2.5 Strings (ruled in ADV-2026-12-24-41 items 2 and 3; S2 is the sentence of ADV-2026-12-24-16 item 3)
`TypeRefusalReason::sentence` takes the construct as a second argument; its one caller is the Display of `FilterError`.

| | When | Proposed |
|---|---|---|
| S1 | the construct of a date whose text fails 2.2; code `skp.filter_construct_not_admitted` | `a date that is not written like DATE '2024-03-15' (four digits, two and two, a day that exists, years 0001 to 9999)`, held in one constant; the Display of `ConstructNotAdmitted` tests for it and prints the whole message below |
| S2 | `TextWithNonText`, one operand `DATE…`, the other `VARCHAR literal`, and the construct a comparison, `BETWEEN` or `IN` | `plain text beside a date; write the date as in DATE '2024-03-15'` |
| S3 | `ConversionRounds` with an operand `DATE…`; asked before the two sentences of today | `a date in arithmetic, or beside a value that is not a date; a date is compared only with a date, written as in DATE '2024-03-15'` |

Whole, as shown:
- ``refused: a date is written like DATE '2024-03-15': four digits, two and two, a day that exists, years 0001 to 9999`` (S1; the field `construct` keeps the words of the table; no other refusal's text changes)
- ``refused: `>` over DATE and VARCHAR literal: plain text beside a date; write the date as in DATE '2024-03-15' (docs/01 principle 8)``

S1 does not repeat the user's text. "`DATE…`" means the word before the first space is `DATE`, compared whole, as `names_text_or_boolean` does. Every other sentence stays byte for byte. `reason` keeps its five wire values.

### 2.6 Text and tree
`AdmittedPredicate` keeps the caller's text; `build_sql` in `engine/src/stream.rs` puts it between one pair of brackets and changes nothing. The tree, the bind and the scan come from the same library, on connections of one pool with one set of settings, which a filter cannot change. The constant is ten digits and hyphens, so it has one reading. No code builds SQL from the checked value.

### 2.7 Kernel and shell
No product change. `filter_error_of` in `kernel/src/skp.rs` maps each variant field for field, `RefusalBlock.tsx` shows the message whole, and the `@` list already offers date columns. Step 1's gap, that the list offers a date the filter refuses, closes. `not_publishable` loses the caller in the `Date32` block and keeps every other one that step 1 leaves on main; the worker names them in the report.

### 2.8 The wire
**The literal does not move.** No key, code, command, message key or `reason` value is added; `operand_types` holds the engine's type names, which SKP-V0 does not list as closed, and can now read `DATE`; `inferred_type` can now read `Date32`, for a date column alone as a condition. A shell of the same literal, built before this step, sends the text and shows the answer as before, unlike step 1, where it would fail on the batch. The dialect stays `duckdb-expr/0`: no text admitted today changes its meaning (ADR-021 decision 3). SKP-V0 changes in words only, and the piece still counts as the one under `protocol/`.

### 2.9 Documents, in the same pull request
The words below are proposals: the advisor fences all of them after the build gates, from their clause tables and the reports of P1 to P3 (ADV-2026-12-24-41 item 5). Until then stop 7 of section 6 holds the documents commit and nothing else. Proposed, with the symbol that shows each clause:

**docs/09**, "Predicate admission", a dated paragraph at its end:
> One construct joins the predicate allowlist, by the human's approval of ADV-2026-12-24-25, item 3: a cast of a text constant to a date, as in `DATE '2024-03-15'`. The text is four digits, two and two, joined by hyphens, with a year from 0001 to 9999 and a day that exists. The engine decides by the node that DuckDB's parser returns and by the constant in it, not by how the cast is spelled, and before the predicate is bound. Every other cast stays refused, `TRY_CAST` among them; so do every function not admitted before and plain text beside a date. An admitted predicate reaches no function, file, table or setting that it could not reach without this construct.

(`date_cast_text`; `is_calendar_date_text`; the order in `AdmittedPredicate::admit`; the `CAST` and `FUNCTION` arms of `walk_expr`; `determine_reason`; section 4 and T1, T2, T8.)

**ADR-021**, a dated note at its end:
> 1. The construct list of decision 6 gains one form of cast, the one that docs/09's dated paragraph names. The two function sets stand. 2. `Date32` columns join the filter's namespace. From this note on, two earlier statements hold no longer, for the filter alone: that of this ADR's note which left `Date32` out, and that of ADR-023's note which says that a filter refuses a date. Dictionary-encoded columns stay out, whatever their value type. 3. A written date may stand where a literal may, also as a member of an `IN` list, but not as a pattern of `LIKE` or `ILIKE`. 4. A date is compared with a date or with NULL and with nothing else; two date columns can therefore be compared. Arithmetic, division, `LIKE` and `ILIKE` over a date are refused. 5. No code, field or `reason` value is added, and the dialect string stays.

(2.3; 2.4; the table of 2.4; 2.8.) ADR-023's note of step 1 says that the filter refuses a date. It is dated and is not edited. The ADR-021 note must name it and say that this part holds no longer, for the filter alone. Item 2 of the proposal above does so; if the advisor's fence did not, the worker would stop (stop 7).

**`protocol/skp/SKP-V0.md`**, four dated notes; `<date>` is the date of the ADR note.

§7.3:
> **Dated note, no literal change (<date>; ADR-021's note of that date).** A `Date32` column is in this namespace, with the type `DATE`. Step 1's note, which left it out, holds no longer. A dictionary over dates stays out, as every dictionary-encoded column does. `Date64`, timestamps and times of day stay refused by type.

§7.4:
> **Dated note, no literal change (<date>; ADR-021's note of that date).** `CAST` stays refused by name but for one form: a cast, not a `TRY_CAST`, of a text constant to `DATE`. The text is four digits, two and two, joined by hyphens, with a year from 0001 to 9999 and a day that exists. `DATE '2024-03-15'`, `CAST('2024-03-15' AS DATE)` and `'2024-03-15'::DATE` give one and the same node and are admitted alike. The parsed node is checked, not the spelling. Such a date may stand where a literal may, also as a member of an `IN` list, but not as the pattern of `LIKE` or `ILIKE`. A text outside the form is refused with `skp.filter_construct_not_admitted`, and the message says how a date is written. A date is compared with a date or with NULL and with nothing else (§7.6).

§7.5:
> **Dated note, no literal change (<date>).** An entry of `operand_types` can read `DATE`, alone or followed by ` literal`, and `inferred_type` can read `Date32`. No code, field or `reason` value is added.

§8:
> ### Note: a filter may name a date column and a written date (<date>; no literal change)
>
> The texts that a filter admits widen by `Date32` columns (§7.3) and by one form of cast (§7.4). No key, command, code or `reason` value is added, and no fixture changes. A client of this literal sends the text as before and reads either answer in shapes that it has. The dialect stays `duckdb-expr/0`.

**`KNOWN-LIMITATIONS.md`, the item on dates, times of day and timestamps (112), on step 1's text.** Untrue after this step: that a filter naming a date column is refused, in the title, the first sentences and the sentence on the `@` list; that a date literal is refused for its form; the advice to rewrite the file, for dates. The *Confirmed* paragraph names a refused filter with a date literal on a date column: it is dated as a run made before this step. The source comment, which says that `walk_expr` refuses a date literal, is brought current; it also names `a_filter_refusal_for_a_still_refused_type_keeps_todays_reason_byte_for_byte` as the pin for a `Date32` column, which section 3 moves to a decimal column, so it names T1 and T7 instead. Also for a timestamp column: `ts > DATE '2024-01-01'` now passes the form and is refused with the column's name, so the example of a refusal for form becomes `ts > TIMESTAMP '2024-01-01 10:00:00'`. Proposed for dates (the clause on the message is fenced after P2):
> A filter can compare a date column with a date written as in `d >= DATE '2024-03-15'`: four digits, two and two, a day that exists, years 0001 to 9999. Compared with a date column by `=`, `<`, `>` and the like, by `BETWEEN` or by `IN`, a date written as plain text is refused, and the message shows the form to use. A function, as in `year(d) = 2024`, is refused. A card with such a condition is used on its own (item 45); to join it with others, write them as one condition.

(2.4 and 2.2; S2; the `FUNCTION` arm; `recognizeSimple`.)

**Item 46.** Step 1 puts in the human's approved sentence. It stays true: a function is still refused for its form without the column's name. Not touched here. If it is not on main at this branch's main-in, the approved replacement of item 5 goes in here.

**The walkthrough:** nothing in it becomes untrue; no edit. **Code docs:** `date32_for` and step 1's text on `d32` where it says the filter refuses it; the headers of section 3's changed tests.

### 2.10 Boundaries
- **Seam and caller.** Shell to kernel to engine to scan. The one new input is text. `AdmittedPredicate::admit` has two product callers: `build_viewport_query` in `kernel/src/skp.rs`, for `viewport_query`, and `prepare` in `kernel/src/session_history.rs`, which admits the applied filter's text again to record it. T7 proves the first over the real socket; one new assertion in `kernel/tests/session_history.rs` proves the second: the step `d >= DATE '2024-03-15'` is recorded with `d` as its column. No `pub` item is added.
- **Class (ADR-006):** 1, a pure read.
- **Posture.** (a) `docs/09`: **changes**, by the human's approval of item 3: one construct joins the predicate allowlist and nothing else. (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing; both opened. (c) What the page may call, and `frontends/shell/src-tauri/capabilities/`: changes nothing; opened.
- **The human's three rules of 2026-12-17:** not touched. No operation is added, no control scrolls, no tool is opened; applying a filter does to the map what it does today.
- No new dependency; no code that depends on the operating system.

## 3. What of step 1, and of older tests, changes

| Place | Change |
|---|---|
| the `Date32` block of `filterable_column_type`; its test `a_date_column_stays_out_of_the_filter_namespace_with_todays_text`; step 1's M3 | removed; T5 takes their place |
| `a_filter_refusal_for_a_still_refused_type_keeps_todays_reason_byte_for_byte`, `kernel/tests/skp_projection.rs` | same assertion, on column `d`, `Decimal128(10, 2)`, from `write_wide_decimal(…, Plain, 10, 2)`; the column's name and the type's name in the expected text change with it; if step 1 left a dated comment on this test's recorded mutation, a second dated line says which arm answers for the decimal, and the mutation is seen red again |
| `every_type_the_filter_namespace_admits_carries_a_surrogate`, `engine/src/predicate.rs` | `Date32` joins its list |
| `bt1b_engine_type_as_plan_id`, same file | no edit: its last arm already gives the shown name, `DATE` |
| `forbidden_in`, `engine/tests/admission_property_campaign.rs` | see T8; header docs too. `HOSTILE`, seeds and counts are not edited: a changed list changes every case drawn |
| `kernel/tests/session_history` and saved-project tests | none expected |

Stays unedited: every row of `filter_type_admission.rs` and `predicate_admission.rs` (`CAST(zone AS INT) = 1` and `flag = TRUE` among them), `an_untyped_node_or_literal_type_is_refused_by_the_type_walk`, `nan_filter_rows.rs`, `filter_composition.rs`, `predicate_referenced_columns.rs`.

Fixtures: step 1's `write_date_column` and `date-column.parquet`. No new one.

## 4. What becomes reachable (for the gates)

Every way to a cast node known by the paper, the runs and the code. "Same" means today's word `CAST`.

| Source | Answer | Why |
|---|---|---|
| `DATE '…'`, `CAST('…' AS DATE)`, `'…'::DATE`, text passes 2.2 | **admitted** | the one construct |
| the same, text fails 2.2 | refused, S1 | 2.2 |
| `TRY_CAST('…' AS DATE)` | same | `try_cast` true |
| `TRUE`, `FALSE` (casts to BOOLEAN) | same | target |
| `TIMESTAMP '…'`, `TIMESTAMPTZ '…'`, `TIME '…'`, `INTERVAL '…'`, `INTEGER '5'`, any other `type '…'` | refused | target; P1 says which arrive as a cast and which as a function |
| `x::T`, `CAST(x AS T)` for another `T`, `DATE[]`, a type with a modifier | same | target or `type_info` |
| `CAST(NULL AS DATE)`, `CAST(20240315 AS DATE)` | same | child is not a text constant |
| `CAST(d AS DATE)`, `CAST(zone AS DATE)`, `CAST(? AS DATE)`, `CAST((SELECT …) AS DATE)`, `CAST(lower('…') AS DATE)` | same | child is no constant |
| `'2024-03-15'::VARCHAR::DATE`, `(DATE '…')::DATE` | same | child is a cast |
| `DATE '…' COLLATE …` | refused | its own class, last arm |
| `CAST('…' AS main.date)`, and a schema or catalogue that does not exist before `date` | by reading: the tree does not carry the schema, so the first is admitted as the same date and the second is refused by the binder | P1 |
| `'…'::BLOB::DATE`, `x'…'::DATE` | same | the child is a cast, or a constant whose type is not `VARCHAR`; P1 |
| `current_date`, `today()`, `make_date(…)`, `date_trunc(…)`, `date('…')` | refused as today | function or unknown column; P1 shows the node of `date('…')` |
| a passing date inside `CASE`, `COALESCE`, an array, a window, a lambda or a function's argument | refused as today | the outer node is refused before its children are walked |
| a passing date left of `IN`, or under `IS [NOT] NULL` | **admitted** | the one construct, where any literal may stand |
| a passing date as an operand of `+`, `-`, `*`, `/` | refused by `type_walk`, or by the binder before it | types |
| a passing date alone, or under `NOT`, `AND`, `OR` | refused by the binder, the BOOLEAN check or `type_walk` | types |
| a passing date as the operand or the pattern of `LIKE`, `ILIKE` | refused | the operand by types, the pattern by `walk_expr` |

What runs for the admitted node is the library's own reading of ten checked characters as a day. It reads no file, loads no extension and names no function of the catalogue. Of the other arms of `walk_expr` only `COMPARE_IN` is edited, and it takes the same node alone, so nothing else can pass by this change. One thing is disclosed: a date beside `+`, `-`, `*` or `/` passes the walk and is bound over a relation of no rows before `type_walk` refuses it, so during admission the library looks up its own operator for dates. No such text is admitted, and no file or extension is touched by it.

**What reading cannot settle, each a run before the build** (one tester, an uncommitted test, on the pool's own connection settings; P1 and P2 ask the library directly, P2 over a relation of `CAST(NULL AS DATE) AS d` and the other columns, and may run before step 1 is on main; P3 needs a date file and runs after it; each report is filed and named in an amendment before any code):
- **P1.** The whole JSON of the date node for the three spellings and for `date '…'`, `CAST('…' AS "date")`, `pg_catalog.date`, `DATE $$2024-03-15$$`, `DATE E'…'`, `DATE U&'…'`, `CAST('…' AS main.date)`, `CAST('…' AS nosuch.date)`, `'…'::DATE(3)`, `'…'::BLOB::DATE`, `x'…'::DATE`; and the node of every row above. A spelling that gives 2.1's tree is admitted; each other is refused. The table test takes these answers.
- **P2.** Which stage answers, once a `DATE` surrogate exists: `d > '2024-03-15'`, `d > 'abc'`, `d > 0`, `d > 20240315`, `d + 1 > DATE '…'`, `d - DATE '…' > 0`, `d / 2 > 0`, `-d IS NULL`, `d LIKE '2024%'`, `d AND 1 = 1`, `NOT d`, `zone > DATE '…'`, an integer column `> DATE '…'`. The library treats `=`, `<>`, `IN` and `IS [NOT] DISTINCT FROM` by another rule than `<`, `>` and `BETWEEN`, so also: `d = '2024-03-15'`, `d = 0`, `d IN (0)`, `d BETWEEN 0 AND 1`, `zone = DATE '…'`, `flag = DATE '…'`. Also: `d >= '2024-3-15'`, `d = '15.03.2024'`, `d IN ('2024-03-15')`, `d BETWEEN '2024-01-01' AND '2024-12-31'`, `d + '1' > DATE '…'`, `DATE '…' - DATE '…' > 0`, `d / NULL IS NULL`, and the node of `d NOT IN (DATE '…')`. The binder's own words are recorded.
- **P3.** The plan of the composed statement on `Date32`, with an area and without: a constant of type DATE, no cast on `d`. And that preparing it loads no extension.

## 5. Tests and mutations

| # | Test | File | Holds |
|---|---|---|---|
| T1 | `one_table_of_date_texts_admitted_and_refused` | new `engine/tests/date_filter.rs` | section 4's table and fact 4's texts through `AdmittedPredicate::admit`; for each refusal the code and the whole construct; `zone IN (TRUE)` keeps the old `IN` words; refused also: a date inside `CASE`, `COALESCE`, an array and a function's argument, `date('…')`, a date as a pattern of `LIKE`, a date constant in `+` and `-`, a bare date; admitted also: a date constant left of `IN`, `DATE '…' IS NULL`, `NOT (d BETWEEN …)`; `NOT IN` as P2 found it. Also: `d IN (DATE '2024-03-15')` admitted, `d IN (DATE '2024-3-15')` S1; `'2024-03-15'::BLOB::DATE` refused `CAST`; `nosuch > DATE '2024-3-15'` S1 and not an unknown column, so the text is checked in the walk; and as texts, each S1: `+024-03-15`, `2024-+3-15`, `2024-03-+5`, `2024-01/01`, `2024/01-01`, the good day in full-width digits, `2024-03-é` and `202é-3-15` (ten bytes each) |
| T2 | `a_cast_node_that_is_not_exactly_a_date_text_is_refused` | `engine/src/predicate.rs` | built nodes: `try_cast` missing, true, or a string; an extra key at each level; `type_info` not null; child NULL, INTEGER, a nested cast, a column; each node is given to `walk_expr` and to `type_of_value`, and both refuse it; one exact node is taken by both. From the good node, one change at a time: each key of 2.1 taken away; `type` of the node, `cast_type.id`, and `class` and `type` of the child changed; `is_null` true with the good text; the constant's type `BLOB` with the good text; `type_info` not null at `cast_type` and at `child.value.type`. Each gives `None`, and `type_of_value`, asked directly, refuses each, and the good node with the text `2024-3-15`, as 2.3 says |
| T3 | `the_calendar_check_agrees_with_the_library_over_4158_texts` | same | years 1, 4, 100, 400, 1900, 2000, 2023, 2024, 9999; months 0 to 13; days 0 to 32; against `TRY_CAST(… AS DATE) IS NOT NULL`, one query |
| T4 | `the_type_walk_refuses_a_date_in_arithmetic_division_and_beside_other_types` | same | `structural_admit` then `type_walk` with `d` as `DATE`, so the binder cannot hide it; whole messages, S2 and S3 where 2.5 says, old sentences elsewhere, none with a placeholder mark |
| T9 | `a_badly_written_date_is_refused_with_a_sentence_of_its_own` | same | the whole message of S1 for a date whose text fails 2.2, the field `construct` beside it, and, as controls, the whole old message of `CAST`, of a subquery and of a function call |
| T5 | `a_date_column_is_in_the_filter_namespace_and_a_dictionary_over_dates_is_not` | same | `filter_surrogate` gives `DATE`; the dictionary's whole old reason |
| T6 | `a_date_filter_gives_the_rows_whose_stored_day_fits` | `engine/tests/date_filter.rs` | below; in the same test the plan carries no cast on `d` and a DATE constant, with a control: `CAST(d AS TIMESTAMP) >= …` asked directly shows one |
| T7 | `a_date_filter_crosses_the_seam_and_its_refusals_keep_their_text` | `kernel/tests/skp_projection.rs` | real socket: `d >= DATE '2024-03-15'` delivers its ids; three refusals (S1, S2, `year(d) = 2024`) with code, fields and whole message, and no ticket |
| T8 | `filter_admission_property_campaign` (changed) | `engine/tests/admission_property_campaign.rs` | `forbidden_in` forgives a `CAST` only if a check of its own finds `try_cast` false, target `DATE`, and a VARCHAR constant whose text the library, asked by `strftime(TRY_CAST(… AS DATE), '%Y-%m-%d')`, gives back unchanged in ten characters, the year not `0000` (`strftime` writes year 0 as `0000`); `forbidden_in` is given the connection for it; it shares no code with the product |

**T6's rows** (`id` 1 to 16 of `write_date_column`; two witnesses: the fixture's stored days compared as numbers, and the same condition asked of the library directly):

| Filter | Ids |
|---|---|
| `d = DATE '2024-03-15'` | 15 |
| `d <> DATE '1970-01-01'` | all but 7 and 16 |
| `d < DATE '1970-01-01'` | 1 to 6 |
| `d <= DATE '0001-01-01'` | 1 to 5 |
| `d > DATE '9999-12-31'` | 11 to 14 |
| `d >= DATE '2024-03-15'` | 9 to 15 |
| `d BETWEEN DATE '0001-01-01' AND DATE '9999-12-31'` | 5 to 10, 15 |
| `d IN (DATE '1969-12-31', DATE '2024-03-15')` | 6, 15 |
| `NOT (d < DATE '1970-01-01')` | 7 to 15 |
| `d IS NULL` | 16 |
| `d >= DATE '2024-03-15' AND zone = 'a'` | 9, 11, 13, 15 |
| `d = DATE '2024-03-15' OR d IS NULL` | 15, 16 |
| `DATE '2024-03-15' <= d` | 9 to 15 |
| `d IS DISTINCT FROM DATE '1970-01-01'` | 1 to 6, 8 to 16 |
| `d = d` | 1 to 15 |

Each also with an area that covers the file, and the first in all three spellings.

**Mutations.** Each is made once, its red test seen, and undone. The comment beside the test says `// RECORDED MUTATION (M<n>, this form, section 5): …` and, once run, `// OBSERVED AT <commit> …`. A `verify-mutation` run is never called an observation.

| # | Exact change | Red |
|---|---|---|
| M1 | `date_cast_text`: remove the test of `try_cast` | T1, T2 |
| M2 | `date_cast_text`: accept any `cast_type.id` | T1 (`d > TIMESTAMP '2024-03-15'`), T2, T8; and the older rows on `TRUE`, which then read S1 and not `CAST` |
| M3 | `date_cast_text`: remove the test that the constant's type is `VARCHAR` | T2 (the constant of type `BLOB` with the text `2024-03-15`; an INTEGER constant does not show it, its value being a number) |
| M4 | `date_cast_text`: remove the test for further keys | T2 |
| M5 | `is_calendar_date_text`: year from 0 | T1 (`0000-01-01`) |
| M6 | leap rule: `y % 4 == 0` alone | T3 (`1900-02-29`) |
| M7 | `is_calendar_date_text`: remove the test of the two hyphens | T1 (`2024/01/01`) |
| M8 | `type_of_division`: remove the `Date` test | T4 |
| M9 | `COMPARE_IN`: only a `CONSTANT` member | T1, T6 |
| M10 | remove `D::Date32` from `duckdb_type_name` | T1, T5, T6, T7, and `every_type_the_filter_namespace_admits_carries_a_surrogate` |
| M11 | `sentence`: remove S2's branch | T4, T7 |
| M12 | `sentence`: remove S3's branch | T4 |
| M13 | `walk_expr`, arm `CAST`: `Ok` for every `Some`, without 2.2 | T1 (`nosuch > DATE '2024-3-15'`) |
| M14 | `is_calendar_date_text`: numbers read by `parse::<u32>`, without the test of the digits | T1 (`+024-03-15`) |
| M15 | the Display of `ConstructNotAdmitted`: remove the branch for S1 | T9, T7 |

**One more witness for T8:** before its oracle is changed, the campaign is run once on the finished product and must fail by name on the `CAST` of `DATE '2020-01-01' < d32`. That shows that the oracle sees the new construct.

## 6. Runs, predictions and stops

- **R0:** P1 to P3 of section 4.
- **R1, at the head:** the suites of the engine, the kernel, the protocol and the shell, lint and formatting: green. **R2:** the mutations of section 5 and the witness of T8.
- **R3, the app, at the final head, by the tester,** through the end-to-end suites' own launch, by an untracked script whose text goes into the report. File `date-column.parquet`:

| Step | Seen |
|---|---|
| open it; apply `d >= DATE '2024-03-15' AND zone = 'a'` in the Filter section; open the Table | the Table holds ids 9, 11, 13, 15 and no other; the card is marked as used on its own |
| apply `d >= DATE '2024-3-15'` | refused with S1's whole text; the filter before it stays |
| apply `d >= '2024-03-15'` | refused with S2's whole text; the same |
| apply `year(d) = 2024` | refused with today's words; the same |

**Predictions.** One product file changes. No fixture file changes a byte. No existing assertion outside section 3 changes. The three spellings give 2.1's tree. In P2 `d > '2024-03-15'` reaches `type_walk` and gets S2; `d > 'abc'` and `d > 0` may stop at the binder. If one does, its words are the binder's, the table test takes them, and no code is added for it.

**Declared unchanged.** `protocol/data-plane/`, the literal and every wire fixture, `kernel/src/`, `frontends/shell/`, `docs/01`, ADR-017, ADR-023, `capabilities/`, `release/v0.2`, limitation items 45, 107, 111, 113 and 114.

**Stops.**
1. **Anything more than the one construct becomes reachable, found by a run, a test or a gate: work ends and the piece goes back to the human** (item 3's last sentence), through the advisor. It is not repaired first.
2. A wrong row (C3).
3. P1 shows a tree other than 2.1's for one of the three spellings.
4. P2 shows that `d > '2024-03-15'` does not reach `type_walk`: S2 would then never be seen.
5. P3 shows a cast on the column, or an extension loaded.
6. A product place not named in section 2 needs an edit, or a test outside section 3 fails.
7. The advisor's words are missing when the worker reaches them. No stand-in text is written.
8. A hard stop of section 7.

2 to 8 go to the advisor. **Falsified as a whole** if stop 1 or 2 stands.

## 7. Ceilings

Added plus removed, by `git diff --numstat <base> HEAD`. An overrun is class 8; this table is never edited to match.

| Part | Estimate | Ceiling |
|---|---|---|
| Product: `engine/src/predicate.rs`, docs in it included | 165 | 205 |
| Tests: `date_filter.rs` 230, `predicate.rs` 205, `admission_property_campaign.rs` 40, `skp_projection.rs` 90, `session_history.rs` 25 | 590 | 730 |
| Documents: docs/09, ADR-021, `SKP-V0.md`, `KNOWN-LIMITATIONS.md`, doc of `date32_for` | 75 | 110 |

Hard stops: product 240, tests 850, or a second product file (the doc line of `date32_for` in `engine/src/fixture.rs`, test support, is not one).

Instruments: the repository's own test runners, the library's own `TRY_CAST`, `strftime` and plan, the end-to-end suites' launch. No timed run and no claim of speed.

## 8. Block on sight

1. A cast admitted that is not 2.1's node, or a node checked by its spelling and not by its tree.
2. A function added to either function set, `strftime` and `TRY_CAST` in tests excepted.
3. The filter's text rewritten, or SQL built from the checked value.
4. Plain text beside a date admitted.
5. A date column cast, or compared as text.
6. A dictionary over dates, a timestamp or a time admitted to the filter.
7. A sentence with a placeholder mark on any refusal that names a date.
8. An existing refusal's text changed for a filter without a date.
9. The campaign's oracle built from the product's own two functions, or its list, seeds or counts edited.
10. A statement in docs/09, ADR-021 or SKP-V0 wider than item 3.
11. A change to `release/v0.2`, or words for a user that the advisor or the human has not given.

## 9. Order and gates

1. Both form gates (AUTONOMY §21a: security posture, an ADR, `protocol/skp/`), then the ruling ADV-2026-12-24-41, then this form's one commit, together with the node's gate line.
2. P1 and P2 may run at once. Step 1 is on main before P3 and before the worker. The worker starts after the amendment that names the three reports, when no other piece works under `protocol/` or in `engine/src/predicate.rs`; `state/drafts/2026-12-24-a-filter-by-the-files-own-spelling-form-lead-data-draft.md` edits that file, `kernel/src/skp.rs` and `engine/tests/admission_property_campaign.rs` too, so the two never run beside each other: whichever passes its form gates first goes first, and the other takes main in before it starts (ADV-2026-12-24-41 item 8).
3. Commits: tests; product; the campaign's oracle, after its witness; documents.
4. R1 and R2; both build gates; repairs; the last main-in; R3 at the final head; the pull request.
5. The node stays open for times of day and timestamps.

**Open in step 1, one line each.** The words for a day outside the years 1 to 9999 are not ruled; nothing here depends on them. The words of step 1's two ADR notes and of item 112 are not ruled; 2.9 is fenced on them as they stand on main.

**For the gates to answer.** Architect: does section 4 leave out a way to a cast node, and does any text admitted reach more than the one construct? Reviewer: does T1 to T8 fail for each way 2.1 could be wrong?

## 10. Amendments

Append-only, classes 1 to 9 of `docs/PREREGISTRATION-TEMPLATE.md`. Opens empty.

### Amendment 1 (class 9, scope addition: `state/directives/2026-12-24-the-humans-message-adv-2026-12-24-49-approved.md`)

**What it rests on.** The probe runs P1 and P2 (`state/consults/2026-12-24-dates-filtered-step-2-probe-runs-p1-and-p2-tester-report.md`) met stop 1 of section 6: a date written like a call gives the approved node. ADV-2026-12-24-42 sent it to the human, after two narrow reads (`state/consults/gates/2026-12-24-dates-filtered-step-2-a-date-written-like-a-call-narrow-read-architect.md` and the reviewer's beside it). The human approved ADV-2026-12-24-49, whose text is `state/consults/2026-12-24-advisor-draft-adv-2026-12-24-49-for-the-humans-approval-a-date-written-like-a-call-not-the-humans-words.md`. ADV-2026-12-24-58 (`state/directives/2026-12-24-advisor-ruling-adv-2026-12-24-58-dates-filtered-step-2-the-first-amendment-may-go-to-its-reads.md`) rules the points this amendment had left open. Stop 1 is answered by the approval and stands for anything further. No code exists yet.

**1. The change (section 2).** No line of code is added. `date_cast_text` stays as 2.1 has it: it judges the node, and the node is one for every admitted spelling below. No code reads the filter's text to tell the spellings apart. Two docs in `engine/src/predicate.rs` join the list of 2.3, because the approval makes them untrue of the text. Both say that a part the library drops beside a written date can stand in the text and was not walked. The doc of `bind_admit` then rests its safety on this: the first stage lets one `SELECT` pass, and the library drops the part again at the bind and at the scan. The doc of `AdmittedPredicate::referenced_columns` says that a column which only a dropped part names is not in it.

**2. What these words of the form now mean.**
- Section 0: the mandate is item 3 of ADV-2026-12-24-25 together with ADV-2026-12-24-49.
- The title, section 0 and C1: "one form" and "one construct" are said of the node that the library returns, not of the spelling. The table of section 0 does not list every spelling.
- C5: a text written `date('…')` or `TREAT('…' AS DATE)` holds no written cast and no longer gets today's answer. It is one of the texts C5 excepts.
- Section 4, the row that holds `date('…')`: that text leaves the row and is admitted. `current_date`, `today()`, `make_date(…)` and `date_trunc(…)` stay refused.
- Section 4, the row on a schema before `date`: true for a cast and for a typed literal. In a call and in `TREAT` the schema is dropped unread, so one that does not exist is admitted.
- Section 4, the row with `x'…'::DATE`: the constant is a text to the library and has the shape of 2.1. It is refused by 2.2, with S1, not with the word `CAST`.
- Section 4 has two more ways to the admitted node: a call named `date`, and `TREAT`. By the run of P1 `interval('…')` gives a cast node too, refused by its target; the reviewer's read has a function node for it, refused as every function is.
- T1: `date('…')` moves from the refused texts to the admitted ones, and T10 holds it with the others.
- Section 2.10, posture (a): changes, by both approvals. One construct joins the allowlist, and the rule on functions holds for what the library reads, not for how a text is spelled. (b) and (c) stay as they are.
- Section 8, item 10: item 3 is meant as ADV-2026-12-24-49 reads it, so that naming the spellings is not a statement wider than it.

**3. The spellings (added to section 4).** `D` is the text `2024-03-15`.

| Spelling | Answer |
|---|---|
| `DATE 'D'`, `CAST('D' AS DATE)`, `'D'::DATE`, in any case, quoted, with blanks or comments between | admitted |
| `CAST('D' AS main.date)`, `main.date 'D'`, `CAST('D' AS memory.main.date)` | admitted |
| `CAST('D' AS nosuch.date)`, `nosuch.date 'D'`, `CAST('D' AS pg_catalog.date)` | the node is admitted; refused by the binder |
| `date('D')`, `DATE ('D')`, `"date"('D')`, `date(('D'))`, `date($$D$$)` | admitted |
| `main.date('D')`, `pg_catalog.date('D')`, `nosuch.date('D')`, `nosuchcat.nosuch.date('D')`, `d.date('D')` | admitted; the prefix is dropped unread, also where a cast with the same prefix is refused |
| `date(DISTINCT 'D')`, `date(ALL 'D')`, `date(VARIADIC 'D')` | admitted; the word before the text is dropped |
| `date(x := 'D')`, `date(x => 'D')` | admitted; the name becomes the constant's `alias`, which 2.1 lets hold anything |
| `date('D' ORDER BY nosuch)`, `date('D') FILTER (WHERE zone = 'a')`, `date('D') EXPORT_STATE` | admitted; the clause is dropped |
| `TREAT('D' AS DATE)`, `TREAT('D' AS nosuch.date)`, `TREAT('D' AS DATE[])`, `TREAT('D' AS DATE(3))` | admitted; what stands round `DATE` is dropped |
| `CAST('D' AS SETOF date)` | admitted; a cast to a date with a word the library drops |
| each of the calls, `TREAT` and `SETOF` with `2024-3-15`; `date(x'…')`, whose constant is a text to the library as in 2 | refused, S1 |
| `date(d)`, `date(NULL)`, `date(20240315)`, `date(lower('D'))`, `date((SELECT 'D'))` | refused, construct `CAST` |
| `date('D', 1)`, `date()`, `date(*)` | refused by the parser, `Unparsable` |
| `date(?)`, `date('D' ORDER BY ?)` | refused, the construct of a bind parameter |
| `date('D') OVER ()` | refused, the construct of an unrecognized node class, `WINDOW` |
| `timestamptz('…')`, `datetime('…')`, `TREAT('…' AS TIMESTAMP)` | refused, the construct of a function call |
| `time('…')`, `timestamp('…')`, `interval('…')` | refused; the two probes differ on the stage. The run of P1 has the parser for the first two and construct `CAST` for the third, the reviewer's read a function call for all three. T10 takes the one it sees |

**4. Tests and mutations (added to section 5).**

| # | Test | File | Holds |
|---|---|---|---|
| T10 | `every_spelling_the_library_reads_as_the_one_date_is_admitted_and_its_neighbours_are_not` | `engine/tests/date_filter.rs` | the whole table of 3 through `AdmittedPredicate::admit`, each spelling at the right of `d >=`: for each refusal its variant, and for `ConstructNotAdmitted` the whole construct |
| T11 | `what_is_dropped_beside_a_date_never_reaches_the_rows_and_a_second_statement_is_refused` | same | over `write_date_column`, streamed as in T6: `d >= date('2024-03-15') FILTER (WHERE zone = 'a')` gives ids 9 to 15, the same as without the clause; beside it, as the control that the ids tell a dropped clause from a kept one, `d >= date('2024-03-15') AND zone = 'a'` gives 9, 11, 13, 15. Ids 9 to 15 also for a clause that names an unknown column, an unknown function, and `read_csv` of a file that does not exist, for `date('2024-03-15' ORDER BY nosuch)` and for `TREAT('2024-03-15' AS nosuch.date)`; `AdmittedPredicate::referenced_columns` names `d` alone. And a `FILTER` that holds a `PIVOT` without an `IN` list is refused by the first stage, before the walk: `FilterError::Unparsable`, whose detail holds `Only SELECT statements can be serialized to json!`, so that a text that is merely misspelled does not pass for it |
| T12 | `the_bundled_library_is_the_one_the_date_spellings_were_read_against` | same | `Dataset::duckdb_version`, which asks `SELECT version()` on a pool connection, gives `v1.5.5`; the message of the failure says that ADV-2026-12-24-49 item 4 sends a change of version to the human |
| T13 | `a_leased_connection_differs_from_a_bare_one_in_three_settings_and_no_other` | `engine/src/pool.rs`, its test module alone; it counts as a test and is no second product file | for each of the three lease classes, every name and value of `duckdb_settings()` on a connection created for the lease, beside those of a bare `Connection::open_in_memory()` (a value may be NULL): the rows that differ are `autoinstall_known_extensions`, `autoload_known_extensions` and `enable_geoparquet_conversion`, each `false`, and no other. The message of the failure names the row and says: if the library's parser reads this setting, ADV-2026-12-24-49 item 4 sends the change to the human; if not, it joins this list with its reason |

| # | Exact change | Red |
|---|---|---|
| M16 | `date_cast_text`: refuse a child whose `alias` is not empty | T10 (`date(x := 'D')`) |
| M17 | `Dataset::duckdb_version`, `engine/src/dataset.rs`: `SELECT version()` becomes `SELECT 'v1.5.6'` | T12, by its message |
| M18 | `parse_and_children`: skip the test of the payload's `error` | T11, the `PIVOT` text, by the words of `detail`: the text is still refused as `Unparsable`, because the payload has no `statements`, so the variant alone would stay green |
| M19 | `ConnectionPool::configure_new`: before `Ok(conn)` one more line, `apply_configuration(&conn, "SET integer_division=true")?;` | T13, by its list; T8 may fail too. `CONFIGURE_SQL` is unchanged by it, so a comparison of that text would stay green |

T8 stays as it is. Its oracle judges the node and forgives these spellings for the same reason.

**5. Documents (2.9).** docs/09, ADR-021 and section 7.4 of SKP-V0 say that the rule holds for what the library reads and not for how a text is spelled, and name the spellings, `SETOF` with the others. `KNOWN-LIMITATIONS.md` says that parts written inside or after a date written like a call are ignored without a message, with an example; its words cover also a schema name before `date` in a call, and what stands round `DATE` in `TREAT`. All words are the advisor's, fenced after the build gates. The proposed docs/09 paragraph of 2.9 is not to be used as it stands: its clause on functions is true of the node and not of the text.

**6. Unchanged, and what would undo it (section 6).** Everything section 6 declares unchanged stays so. This amendment falls if a spelling of the table gives another node or other rows, if a dropped part is bound, run or opened, or if any text reaches more than `DATE '2024-03-15'` does. The last two are stop 1, and go to the human. So does a change to any of the three conditions of the approval (its item 4): the first stage of the check in front, the version of the bundled library, the parser's options.

**7. Block on sight (added to section 8).** 12. A reader of the filter's own text, beside the library's, that tells the spellings apart. 13. The first stage of the check moved, skipped or made to accept more than one `SELECT`. 14. A parser option set on a pool connection. T13 sees one that is in force when the lease is handed out; this item alone holds one set after that by a statement of any module, and a parser extension registered with the library. 15. Another version of the bundled library in the same pull request.

**8. The app (added to R3).** Apply `d >= date('2024-03-15') FILTER (WHERE zone = 'a')`; open the Table: ids 9 to 15.

**9. Sizes.** Tests about 90 lines more, and about 35 for T13; T13 stands in the test module of `engine/src/pool.rs`, its lines count as tests, and no product line of that file changes; doc lines in `engine/src/predicate.rs` about 10; documents about 15. The ceilings of section 7 stay; an overrun is class 8.

**10. Order.** P3 waits for step 1 as before. The three reports section 4 asks for are named by a later amendment, with P3's. Nothing starts before that.

### Amendment 2, 2026-12-26 (class 9, scope addition: `state/directives/2026-12-25-advisor-ruling-adv-2026-12-25-22-the-bundle-check-names-its-list-the-one-ruling-after-both-form-gates.md`, item 4, and `state/directives/2026-12-26-advisor-ruling-adv-2026-12-26-04-dates-filtered-step-2-the-second-amendment-may-be-appended-and-the-build-may-start.md`; written after the results of P1 to P3 were seen; it also names the three reports, as sections 4 and 9 ask, and the base)

No code of this step exists yet.

**1. The three reports.** P1 and P2: `state/consults/2026-12-24-dates-filtered-step-2-probe-runs-p1-and-p2-tester-report.md`. P3: `state/consults/2026-12-26-dates-filtered-step-2-probe-run-p3-tester-report.md`, on two made files with a real date column. Nine filters, each with and without an area, over a file of one row group and a file of four: in all 36 statements the plan compares the bare column with a constant of type DATE, no cast stands on the column, the rows equal those of a loop outside the library, and neither preparing nor running a statement loads an extension. So stop 5 of section 6 is not met. In 32 of the 36 the comparison is pushed into the scan. An `IN` list reaches the scan as an optional filter only and is decided above it; the rows are the same. T6's control, CAST(d AS TIMESTAMP), is read from the plan alone and not run: on the file of write_date_column such a comparison ends in a conversion error, because of the extreme stored days (P3, control K2).

**2. The base.** The branch is cut from main at `3eca28ce166873faad51bc73feff73bc5542907c`, which holds step 1 (pull request 491, merged at c3dbb8574) and the piece on a condition in the file's own spelling (pull request 488, merged at 73832f48f). Counts are still taken from main at the branch's last main-in, as the form's second line says.

**3. `engine/src/attributes.rs` joins the list of files for three docs and for nothing else (ADV-2026-12-25-22 item 4; comment lines only).** Step 1 wrote them, and this step makes them untrue:
- the module's doc says that the filter and the bundle format keep `Date32` out by name;
- the doc of `admit_attribute_type` says the same of `filterable_column_type` and of `admit_bundle_format`;
- the doc of `not_publishable` counts four callers and names the arm for dates of `filterable_column_type` among them.
Five more places say it of the filter and are brought current in the same way: the last clause of the paragraph "Attributes" in engine/README.md, which joins the documents of section 2.9 and is counted with them; and in engine/src/predicate.rs the module's doc at stage 2 and the docs of FilterError::ColumnNotFilterable, namespace_admit and filter_surrogate. After this step the bundle format alone keeps a plain date column out by name. The worker writes the least change that makes each true; the advisor fences the words after the build gates, with those of section 2.9. A file touched in comments alone is not a second product file in the sense of section 7. The comment lines count in the product part of section 7; if they take it over its ceiling, that is class 8 with this reason. Each build gate reads the whole diff of that file and says that it holds comments only.

**4. One sentence joins the words of section 2.9 for `KNOWN-LIMITATIONS.md`,** ordered by the advisor in the message of the merge of pull request 491 (`state/consults/merge-checks/PR-491-2f2de7f67348.md`). It goes into item 112, whose words are the advisor's; item 58 is not changed. A file can have more columns that can be shown than the 32 the app shows. Since step 1 a date column takes one of those places, so a later column that was shown before can be left out, and with it the Colour by of a saved project. Until now only the form of step 1 says so. The place and the words, proposed by the architect:

In item 112, between the sentence "Item 58 says how many columns are shown." and the one that begins "A file can also hold dates or times":

> A date column counts among them, so in a file with more than 32 columns that can be shown it can take one of the 32 places and leave a later column out. A column left out is not offered in Colour by either, and a saved project that colours by it opens in one fill colour, with a line that says Colour by was not restored.

At the end of the source comment of item 112:

> The two sentences on the 32 places are the architect's, ordered by the advisor. Code, by symbol: admit_projection_column in engine/src/attributes.rs and describe_dataset in kernel/src/skp.rs (a date column is projectable, in file order); projectionFor and ATTRIBUTE_PROJECTION_MAX in frontends/shell/src/attributes/projection.ts (the first 32); colourColumns in frontends/shell/src/App.tsx and candidates in frontends/shell/src/style/StylePanel.tsx (Colour by offers the text columns among them); handleReopened in App.tsx, reopenApply in frontends/shell/src/project/openProject.ts, readStyleDocument in frontends/shell/src/style/document.ts and COLOUR_BY_NOT_RESTORED in frontends/shell/src/project/reopenNotices.ts (the fill and the line). Rests on reading alone; no file with more than 32 such columns was opened. Not spelled out: handleRecovered in App.tsx applies recovered style steps without this check.

It was true before this step and stays true after it; it is written here because this step edits the item. No test is added for it: PA-U1 in frontends/shell/src/attributes/projection.test.ts holds the order and the limit, and "the style document reads back; a Colour by whose column is gone keeps the rest and says so" in frontends/shell/src/style/document.test.ts holds the Colour by. Both build gates say of each clause whether it is true.

**5. What does not change.** Claims, the admitted node, the strings, the tests and mutations (a comment has nothing a mutation could turn red), the stops of section 6 and every figure of section 7. Four places are read with item 3: "One product file" in section 2, the prediction that one product file changes, stop 6, and the hard stop on a second product file. Each excepts engine/src/attributes.rs changed in comment lines alone. One item joins section 8: 16. A code line changed in engine/src/attributes.rs.

**What would invalidate it.** A code line changed in `engine/src/attributes.rs`; or a clause of the sentence that a gate finds untrue.

### Amendment 3, 2026-12-26 (class 8, `budget overrun, §7 not edited`: `state/directives/2026-12-26-advisor-ruling-adv-2026-12-26-11-dates-filtered-step-2-the-ceiling-of-the-tests.md`; written before any commit of this step and before any product line)

**1. The figures.** The tests' ceiling is 1650 and the tests' hard stop is 1800, in place of 730 and 850. The table of section 7 is not edited. The product's and the documents' figures stay, and so do the two other hard stops.

**2. The count and its reason.** The build stopped at the tests' hard stop, as section 6 orders, with nothing committed (`state/consults/gates/2026-12-26-dates-filtered-step-2-build-worker-report.md`). The drafted tests are 1453 lines, 1425 added and 28 removed, in five files, before T8's part. By a script of the custodian 109 of the added lines are comments, 57 are blank, and 413 hold only a bracket or one text: the formatter gives a table's row several lines, and section 7's estimate did not allow for that. No table is packed, the formatter is not switched off, and no row is cut to meet a figure.

**3. What is asked instead of a smaller number.** The worker's report names one by one every row and test beyond the list of section 5 and Amendment 1, and gives the count again at the final head. Both build gates give two tables: of every test the form lists, that it is there and holds what its row says; and of every row or test beyond the list, whether it holds something no other does. One that only repeats another comes out before the merge.

**4. The row `CAST(? AS DATE)` of section 4.** It says that such a text gets the word `CAST`. By reading, the check for bind parameters refuses it first, with that check's own words. If the worker's run on the base shows this, a line of record here corrects the row and names the run; it stays refused either way. Any other answer stops the piece and goes to the advisor.

**5. T6's plan check.** Where the statement the product composes can be had by a call that exists already and that the test can reach, T6 checks its plan too. Where that would need a new product line or a new public item, T6 stays on the plain `SELECT` with the filter, and its comment says so and that the composed statement's plan stands on P3. The reviewer's build gate says which of the two holds, and why.

**6. Two places settled.** The new assertion in `kernel/tests/session_history.rs` stands at the end of the K1 test there. The doc line of `date32_for` in `engine/src/fixture.rs` is the worker's and is counted under documents.

**7. T13's list stands.** Its first run, at the base, gives for each of the three kinds of connection the three settings its row names and no other. Both build gates say so from the run's own output.

**What does not change.** Claims, the admitted node, the strings, the listed tests and mutations, and the stops of section 6.

### Amendment 4, 2026-12-26 (classes 1 and 2: written after both build gates, before the commit of tests; `state/directives/2026-12-26-advisor-ruling-adv-2026-12-26-31-dates-filtered-step-2-the-one-ruling-after-both-build-gates.md`)

**1. Sight 8 is met by the letter in one text, and does not stop the piece** (ADV-2026-12-26-31 item 4). On a file with a date column, the filter `zone > 5` is refused as before and by the same code. The message holds the library's own excerpt of the statement that the engine binds. In that excerpt the first stand-in for a column now reads `DATE` where it read `UBIGINT`, because the date column joins the statement and sorts first. The cause is what section 2.4 orders: a `Date32` column joins the filter's names with its own type. The changed words are the library's; they show no value of the file, and no string of the app changes. The reviewer's build gate found it (E3) and does not block on it. No code changes for it.

**2. Claim C5 is read with this one exception,** beside the texts it already excepts. Any other existing refusal whose text changes for a filter without a date is still a stop.

**3. The head of R3** (ADV-2026-12-26-31 item 7). The sentence of item 112 that names the run of the app can only be written after the run. The head at which R3 ran counts as the final head for R3 when a script shows that the one commit after it changes that one line of `KNOWN-LIMITATIONS.md` and nothing else. The sentence is drafted from the tester's report, the reviewer signs it against that report in one line, and the advisor fences it.

**4. Four small changes to tests** (ADV-2026-12-26-31 item 3), in one commit, with no product line: a row in T11 with two statements in one text; one more condition in the campaign's own check of a written date; the whole construct asserted in six rows of T1; one row in T1 for a text that is no date beside a date column. If the row of T11 is answered in any way but a refusal, that is stop 1 of section 6.

**What does not change.** The admitted node, the strings, the list, seeds and counts of the campaign, the mutations, the other sights, and the ceilings of section 7 with Amendment 3.

### Amendment 5, 2026-12-26 (class 9, scope addition: `state/directives/2026-12-26-advisor-ruling-adv-2026-12-26-35-dates-filtered-step-2-the-older-kernel-test-that-is-red-on-windows.md`; written before the commit it orders)

**1. The finding.** At 8ba8e8ed3 the job `cargo test --workspace` on Windows is red in both runs (51942466346 and 51942385753). It was red at fb9ff2a74 too (51940119369). Linux and macOS are green at 8ba8e8ed3. Each time the same test fails: `describe_projectable_agrees_with_viewport_query_admission_for_every_column` in `kernel/tests/skp_projection.rs`. The column `text` is marked projectable, and the query is refused with `engine.connections_exhausted`. This is stop 6 of section 6, and the ruling answers it. No job was started again.

**2. The cause, by reading; no run shows it.** The test asks for one stream for each projectable column, and cancels each without waiting for its connection. A dataset has four connections for streams, and in the first file `text` is the seventh column asked for. The connection of a cancelled stream is given back by that stream's own producer thread, after the cancel has returned. Step 1, on main, made the date column projectable, so main holds the same race. Why the race is now lost three times of three is not known.

**3. The change (section 2).** One commit changes this one test, and no product line. After each cancel the test waits until the dataset's connection pool counts no active lease (`active_leases`), and only then asks for the next column. That count is public already, and `quiesce` in `kernel/tests/cancel_rescore.rs` waits on it in the same way. So this way is taken, and not asking again until a limit (item 3 of the ruling). The wait has a limit, which the test names in a constant, `LEASE_RETURN_LIMIT`, of 30 seconds. It is a bound of the test and no claim of speed. Past it the test fails and names the column. Any refusal of a projectable column fails the test at once, as today, `engine.connections_exhausted` included.

**4. Tests and mutations (section 5).** The test's claim does not change. Its recorded mutation, on how `projectable` is computed, is run again and seen red. One mutation joins, MW: in `engine/src/pool.rs`, `return_healthy` and `discard` do not lower the count of the stream class. Expected: the test fails at the limit, on the first projectable column.

**5. What does not change, and what would invalidate it.** The claims, the admitted node, the strings, every other test and mutation, and the figures of section 7 with Amendment 3 stay. If the test lines pass their ceiling, that is class 8 in the closing amendment. This amendment is invalid if a product line changes, if the test is green under MW, or if the wait lets a refusal pass.

**6. Sections 8 and 9.** One item joins section 8: 17. The test asks again after a refusal, or its wait ends at the limit without a failure. In section 9 the reviewer's narrow read takes this commit in, and R3 is made at the head that holds this commit and main.

### Amendment 6, 2026-12-26 (classes 4 and 9, scope addition: `state/directives/2026-12-26-advisor-ruling-adv-2026-12-26-36-dates-filtered-step-2-the-narrow-reads-fail-on-one-clause.md`; written after the narrow read at 8ba8e8ed3 and before the commit it orders)

**1. The finding.** The reviewer's narrow read at 8ba8e8ed3 ended FAIL on one clause of words (`state/consults/gates/2026-12-26-dates-filtered-step-2-the-tests-the-words-and-main-taken-in-narrow-read-reviewer.md`, F1). The new note of `docs/09_Security_and_Privacy.md` says of the spellings of a date that all are taken. A cast with a schema name before `date`, under which the library finds no type of that name, is refused by the binder. The words of the ruling's item 3 replace the clause. No product line changes, and no text of section 1 changes its answer.

**2. Two rows join two tests (section 5).** Neither has been run.

| Test | The row | Expected | If it is admitted |
|---|---|---|---|
| T1, the list of texts that are not the one admitted text | `-949-07-11`, after `10000-01-01` | refused with S1 | stop 1 of section 6: the work ends, nothing is repaired, it goes to the advisor for the human |
| T10, the table of spellings | `CAST('2024-03-15' AS nosuchcat.main.date)`, after the row of `pg_catalog.date` | refused by the binder | the work on the pull request rests, and it goes to the advisor at once with what the library did with the name |

**3. One mutation joins, N2,** the reviewer's: in `engine/src/predicate.rs`, in `is_calendar_date_text`, `number(&bytes[0..4]),` becomes `number(&bytes[usize::from(bytes[0] == b'-')..4]),`. Without the row it left every test green that the reviewer ran. Expected with the row: T1 is red in the row of `-949-07-11`, and in no other. The row of T10 gets no mutation: the library's binder decides its answer, and no line of the product does.

**4. The other words of the commit:** F3, a comment in `engine/tests/admission_property_campaign.rs`, and F5, two places in the source comment of item 112, as the report gives them. F4 stands on the line that names the run of the app and goes with the last commit (Amendment 4, item 3).

**5. The order.** One commit with the kernel's test of Amendment 5 alone. Before the second commit, the architect signs the four clauses of the new words, and a script compares each of them with the report as filed. Then the second commit, with this amendment's rows and words. Then the reviewer's follow-up read of every commit after 8ba8e8ed3. It ends with a verdict, says of each of F1 to F5 whether it is closed, gives each posture, and makes the three statements that item 4 of the ruling asks for: what is looked up for a schema or catalogue name before `date` in a cast; that an admitted text with such a name reaches nothing more; and, by a run with the library's log of files, that no file is opened or attached for one. Then R3, then the last commit.

**6. What does not change, and what would invalidate it.** The claims, the admitted node, the strings, every other test and mutation, and the figures of section 7 with Amendment 3 stay. This amendment is invalid if a product line changes, or if either row is admitted.

### Amendment 7, 2026-12-27 (the closing amendment, classes 1 and 8, `budget overrun, §7 not edited`: references and figures only; pull request 499 at `90238bb03fc025412d512ab7766905e6c13ac8e3`)

No code and no test changes with this amendment.

- **The commits.** Read by both build gates: 1b84a6054, 32e019c39, 3c57ea59b, ee5603767, e2478df18. After them: fb9ff2a74 four changes to the tests; e1c261e98 and 5f9083061 the documents; 8ba8e8ed3 main taken in at `875eae48301cd4057a6c2ba728810f48991da146`; 8a6d38587 the older kernel test (Amendment 5); 962ca46ac the words and two rows (Amendment 6); dc967c024 one comment of that test; fe04b8eb1 two lines of item 112; 90238bb03 main taken in once more, at `1619388fe171dc27381896306eed5713ac2cdbc1`.
- **The size,** added plus removed, from main at 875eae483: 1844 lines in 13 files, counted at fe04b8eb1; the second merge of main adds none of the piece's own. Product 239 against a ceiling of 205, below the stop of 240: class 8, and the table of section 7 is not edited. Tests 1568 of the 1650 of Amendment 3. Documents 37 of 110.
- **The red kernel test** (ADV-2026-12-26-35, `state/directives/2026-12-26-advisor-ruling-adv-2026-12-26-35-dates-filtered-step-2-the-older-kernel-test-that-is-red-on-windows.md`). The finding of Amendment 5: `describe_projectable_agrees_with_viewport_query_admission_for_every_column` was red on Windows in the runs 51940119369, 51942385753 and 51942466346. No job of them was started again. The repair is 8a6d38587; the job passed at 962ca46ac, at dc967c024 and at the head. At fe04b8eb1 the next head cancelled it before it had ended. Main holds the race until this merges.
- **The row `CAST(? AS DATE)` of section 4 is corrected** (Amendment 3 item 4): such a text gets the words of the check for bind parameters and not the word `CAST`. The worker's run gave it (`state/consults/gates/2026-12-26-dates-filtered-step-2-build-second-part-worker-report.md`), T1 holds it, and it stays refused.
- **Claim C5's one exception** is the text of Amendment 4, items 1 and 2.
- **The superseded pin** for the removed test's claim stands in `governance/forms/engine/DATES-SHOWN-STEP-1-FULL-PREREGISTRATION.md`.
- **A gap left on purpose** (ADV-2026-12-26-38 item 3): the doc comment of `bind_admit` says nothing of a schema name before `date` in a cast. docs/09 says it. The node `a-comment-of-the-filter-check-says-what-becomes-of-a-schema-name-before-date` fills the comment later.
- **The gates.** Architect: PASS WITH NOTES (`state/consults/gates/2026-12-26-dates-filtered-step-2-build-gate-architect.md`). Reviewer: PASS WITH NOTES (`state/consults/gates/2026-12-26-dates-filtered-step-2-build-gate-reviewer.md`). Narrow read at 8ba8e8ed3: FAIL, on one clause of words (`state/consults/gates/2026-12-26-dates-filtered-step-2-the-tests-the-words-and-main-taken-in-narrow-read-reviewer.md`). Narrow read at 962ca46ac: PASS WITH NOTES, the later verdict that closes it by ADV-2026-12-26-36 item 1 and ADV-2026-12-26-50 item 1 (`state/consults/gates/2026-12-26-dates-filtered-step-2-the-older-kernel-test-and-the-ruled-words-narrow-read-reviewer.md`). Last narrow read, at 90238bb03: PASS WITH NOTES, no finding open (`state/consults/gates/2026-12-27-dates-filtered-step-2-the-last-two-commits-and-main-taken-in-narrow-read-reviewer.md`).
- **One cause put right.** Amendment 5 item 2 says that the connection of a cancelled stream comes back after the cancel has returned. It is: The connection of a cancelled stream is given back by that stream's own producer thread, and the cancel does not wait for it. The comment of the test says it so since dc967c024.
- **Run R3** (`state/consults/gates/2026-12-26-dates-filtered-step-2-run-r3-at-the-final-head-tester-report.md`): made at dc967c024, six steps of six as predicted, and the window stayed. After it came one commit that changes two lines of item 112 and nothing else (`state/consults/gates/2026-12-26-dates-filtered-step-2-the-line-on-run-r3-worker-report.md`; Amendment 4 item 3, ADV-2026-12-26-55), and the second merge of main.
- **The three conditions of ADV-2026-12-26-61.** (1) A script shows that the piece's 13 files differ from fe04b8eb1 only in what pull request 502 brings to `KNOWN-LIMITATIONS.md` (`state/consults/gates/2026-12-27-dates-filtered-step-2-main-taken-in-again-worker-report.md`). (2) Every check at the head is green, the macOS job among them (below). (3) The last narrow read says whether a step of run R3 passes through lines that pull requests 500 and 502 changed: every run that shows a map does, since the canvas makes its Deck there and each reported view passes the changed test; what they changed cannot alter what the run reads. So run R3 was made again at the head, with the same driver, file, steps and predictions: six steps of six as predicted, every text and every row as in the first run, and the window stayed (`state/consults/gates/2026-12-27-dates-filtered-step-2-run-r3-again-after-main-was-taken-in-tester-report.md`).
- **The words:** ADV-2026-12-26-31, -36, -38, -50, -55 and -61.
- **The checks** at the head: all sixteen are green at 90238bb03. The Rust workspace is run 52023969577: Windows and Ubuntu passed at its first attempt; the macOS job got no machine at its first two attempts, which ran no step, and passed at the third, ended 2026-12-27T01:05:02Z, 1,395 tests passed, none failed, 106 ignored. The shell is runs 52023966592 and 52023969588, governance 52023966611 and 52023969570, the format check 52023969584, the notices 52023966572 and 52023969572, the sign-off 52023969591 and the path scan 52023969563.
- **Main since the base:** taken in twice, at 875eae483 and at 1619388fe. The second time both sides had changed `KNOWN-LIMITATIONS.md`; no conflict.
- **Not claimed:** any time or speed; that a comparison other than `>=` was tried in the app.

### Amendment 8, 2026-12-27 (class 3: one pin, no other word)

The piece is merged, and this form still names the test that it removed, in the table of what goes. The guard was step 1's; the test T5 of section 5 stands in its place on main.

- The row on the `Date32` block, `governance/forms/engine/DATES-FILTERED-STEP-2-FULL-PREREGISTRATION.md:170 @ eacdd1c3b0bd77cdd2fea063bf29c127fb999e51 sha256:f6f06fe1a93f02834545d305d948f9451375d6be295248ffe8affae9c1124e7e`, is superseded: the test it names is removed by pull request 499.
