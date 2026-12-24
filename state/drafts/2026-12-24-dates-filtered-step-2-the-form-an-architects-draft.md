DATES FILTERED, STEP 2, THE FORM, A DRAFT: characters about 23,000 (an estimate; I have no tool that counts); constructs that join the allowlist 1; claims 5; tests 8, mutations 12; product lines about 130, other lines about 550; strings changed 3 (all new, none of today's is edited); runs before the build 3; for the advisor 6, for the human 0

=== FORM ===
# A filter may compare a date column with a date written in one form: preregistration (full form)

*Node `dates-times-and-timestamps-are-neither-shown-nor-filtered`, step 2 of 2. Drafted by the architect at main 1341f69480db8b3045df2112b5e9e0b5a4170632, on step 1 as its form has it. Branch: `cut/dates-filtered-step-2`. Base for every count: the head of main at the branch's last main-in. Committed before any code; append-only.*

## 0. Disclosure

**Authority.** The human's approval of ADV-2026-12-24-25, 2026-12-24 (`state/directives/2026-12-24-the-humans-message-adv-2026-12-24-25-approved.md`; the text is in `state/consults/2026-12-24-advisor-draft-adv-2026-12-24-25-for-the-humans-approval-dates-times-and-timestamps-not-the-humans-words.md`). Its item 3 is the whole mandate, verbatim:

> 3. A filter may compare a date column with a date written in one form: `DATE '2024-01-01'`, with four digits, two and two, a year from 0001 to 9999 and a day that exists. The same date written as `CAST('2024-01-01' AS DATE)` or as `'2024-01-01'::DATE` is taken too, because the database library reads all three as one thing. This changes the filter's allowlist, which docs/09 covers: one construct joins it, a cast of a text constant in this form to a date. Every other cast, every function, and plain text beside a date stay refused. docs/09 and section 7.4 of SKP-V0 say so, in words the advisor rules from the gates. If a gate finds that anything more than this one construct becomes reachable, the piece comes back to me.

Also ADV-2026-12-24-16 items 1 and 3.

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
- **C5.** Every text without such a date gets today's answer, byte for byte, unless it names a `Date32` column. *Falsified by* a changed existing assertion outside section 3.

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
- `walk_expr`'s doc and the module's doc name the construct and the human's item 3.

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

### 2.5 Strings (the advisor's to rule; S2 is the sentence of ADV-2026-12-24-16 item 3)
`TypeRefusalReason::sentence` takes the construct as a second argument; its one caller is the Display of `FilterError`.

| | When | Proposed |
|---|---|---|
| S1 | the construct of a date whose text fails 2.2; code `skp.filter_construct_not_admitted` | `a date that is not written like DATE '2024-03-15' (four digits, two and two, a day that exists, years 0001 to 9999)` |
| S2 | `TextWithNonText`, one operand `DATE…`, the other `VARCHAR literal`, and the construct a comparison, `BETWEEN` or `IN` | `plain text beside a date; write the date as in DATE '2024-03-15'` |
| S3 | `ConversionRounds` with an operand `DATE…`; asked before the two sentences of today | `a date in arithmetic, or beside a value that is not a date, refused by type` |

Whole, as shown:
- ``refused: a date that is not written like DATE '2024-03-15' (four digits, two and two, a day that exists, years 0001 to 9999) is not on the admitted construct list — the no-subquery, no-function-call rules are a docs/09 security boundary, not taste``
- ``refused: `>` over DATE and VARCHAR literal: plain text beside a date; write the date as in DATE '2024-03-15' (docs/01 principle 8)``

S1 does not repeat the user's text. "`DATE…`" means the word before the first space is `DATE`, compared whole, as `names_text_or_boolean` does. Every other sentence stays byte for byte. `reason` keeps its five wire values.

### 2.6 Text and tree
`AdmittedPredicate` keeps the caller's text; `build_sql` in `engine/src/stream.rs` puts it between one pair of brackets and changes nothing. The tree, the bind and the scan come from the same library, on connections of one pool with one set of settings, which a filter cannot change. The constant is ten digits and hyphens, so it has one reading. No code builds SQL from the checked value.

### 2.7 Kernel and shell
No product change. `filter_error_of` in `kernel/src/skp.rs` maps each variant field for field, `RefusalBlock.tsx` shows the message whole, and the `@` list already offers date columns. Step 1's gap, that the list offers a date the filter refuses, closes. `not_publishable` keeps its two other callers.

### 2.8 The wire
**The literal does not move.** No key, code, command, message key or `reason` value is added; `operand_types` holds the engine's type names, which SKP-V0 does not list as closed, and can now read `DATE`. A shell of the earlier literal sends the text and shows the answer as before, unlike step 1, where it would fail on the batch. The dialect stays `duckdb-expr/0`: no text admitted today changes its meaning (ADR-021 decision 3). SKP-V0 changes in words only, and the piece still counts as the one under `protocol/`.

### 2.9 Documents, in the same pull request
Words are the advisor's fences after the gates. Proposed, with the symbol that shows each clause:

**docs/09**, "Predicate admission", a dated paragraph at its end:
> One construct joins the predicate allowlist by the human's approval of ADV-2026-12-24-25, item 3: a cast of a text constant to a date. The text is four digits, two and two, joined by hyphens, with a year from 0001 to 9999 and a day that exists. The engine checks the parsed node and its text before the predicate is bound. Every other cast and every function not already admitted stay refused, and so does plain text beside a date. No function, file, table or setting becomes reachable by it.

(`date_cast_text`; `is_calendar_date_text`; the order in `AdmittedPredicate::admit`; the `CAST` and `FUNCTION` arms of `walk_expr`; `determine_reason`; section 4 and T1, T2, T8.)

**ADR-021**, a dated note at its end:
> 1. The construct list of decision 6 gains the cast docs/09's dated paragraph names. The two function sets stand. 2. `Date32` columns join the namespace; the earlier note that left them out is replaced. Dictionary-encoded columns stay out, whatever their value type. 3. A date is compared with a date or with NULL and with nothing else; arithmetic, division and `LIKE` over a date are refused. 4. No code, field or `reason` value is added, and the dialect string stays.

(2.3; 2.4; the table of 2.4; 2.8.) ADR-023's note of step 1 says that the filter refuses a date. It is dated and stays; item 2 names it.

**`protocol/skp/SKP-V0.md`**, dated notes: §7.3, dates join the namespace, in place of step 1's note; §7.4, "`CAST` stays refused by name but for one form", then docs/09's second sentence and the three spellings; §7.5, `operand_types` can read `DATE`; §8, a note "no literal change".

**`KNOWN-LIMITATIONS.md`, the item on dates, times of day and timestamps (112), on step 1's text.** Untrue after this step: that a filter naming a date column is refused; that a date literal is refused for its form; the advice to rewrite the file, for dates. Also for a timestamp column: `ts > DATE '2024-01-01'` now passes the form and is refused with the column's name, so the example of a refusal for form becomes `ts > TIMESTAMP '2024-01-01 10:00:00'`. Proposed for dates:
> A filter can compare a date column with a date written as in `d >= DATE '2024-03-15'`: four digits, two and two, a day that exists, years 0001 to 9999. A date written as plain text is refused, and the message shows the form to use. A function, as in `year(d) = 2024`, is refused. A card with such a condition is used on its own (item 45); to join it with others, write them as one condition.

(2.4 and 2.2; S2; the `FUNCTION` arm; `recognizeSimple`.)

**Item 46.** Step 1 puts in the human's approved sentence. It stays true: a function is still refused for its form without the column's name. Not touched here. If it is not on main at this branch's main-in, the approved replacement of item 5 goes in here.

**The walkthrough:** nothing in it becomes untrue; no edit. **Code docs:** `date32_for` and step 1's text on `d32` where it says the filter refuses it; the headers of section 3's changed tests.

### 2.10 Boundaries
- **Seam and caller.** Shell to kernel to engine to scan. The one new input is text; its product caller is `viewport_query`. T7 proves it over the real socket. No `pub` item is added.
- **Class (ADR-006):** 1, a pure read.
- **Posture.** (a) `docs/09`: **changes**, by the human's approval of item 3: one construct joins the predicate allowlist and nothing else. (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing; both opened. (c) What the page may call, and `frontends/shell/src-tauri/capabilities/`: changes nothing; opened.
- **The human's three rules of 2026-12-17:** not touched. No operation is added, no control scrolls, no tool is opened; applying a filter does to the map what it does today.
- No new dependency; no code that depends on the operating system.

## 3. What of step 1, and of older tests, changes

| Place | Change |
|---|---|
| the `Date32` block of `filterable_column_type`; its test `a_date_column_stays_out_of_the_filter_namespace_with_todays_text`; step 1's M3 | removed; T5 takes their place |
| `a_filter_refusal_for_a_still_refused_type_keeps_todays_reason_byte_for_byte`, `kernel/tests/skp_projection.rs` | same assertion, on column `d`, `Decimal128(10, 2)`, from `write_wide_decimal(…, Plain, 10, 2)` |
| `every_type_the_filter_namespace_admits_carries_a_surrogate`, `engine/src/predicate.rs` | `Date32` joins its list |
| `bt1b_engine_type_as_plan_id`, same file | an arm for `Date`, to compile |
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
| `current_date`, `today()`, `make_date(…)`, `date_trunc(…)` | refused as today | function or unknown column |

What runs for the admitted node is the library's own reading of ten checked characters as a day. It reads no file, loads no extension and names no function of the catalogue. All other arms of `walk_expr` are not edited, so nothing else can pass by this change.

**What reading cannot settle, each a run before the build** (one tester, on main after step 1, an uncommitted test, on the pool's own connection settings; the report is filed and named in an amendment before any code):
- **P1.** The whole JSON of the date node for the three spellings and for `date '…'`, `CAST('…' AS "date")`, `pg_catalog.date`, `DATE $$2024-03-15$$`, `DATE E'…'`, `DATE U&'…'`; and the node of every row above. A spelling that gives 2.1's tree is admitted; each other is refused. The table test takes these answers.
- **P2.** Which stage answers, once a `DATE` surrogate exists: `d > '2024-03-15'`, `d > 'abc'`, `d > 0`, `d > 20240315`, `d + 1 > DATE '…'`, `d - DATE '…' > 0`, `d / 2 > 0`, `-d IS NULL`, `d LIKE '2024%'`, `d AND TRUE = TRUE`, `zone > DATE '…'`, an integer column `> DATE '…'`. The binder's own words are recorded.
- **P3.** The plan of the composed statement on `Date32`, with an area and without: a constant of type DATE, no cast on `d`. And that preparing it loads no extension.

## 5. Tests and mutations

| # | Test | File | Holds |
|---|---|---|---|
| T1 | `one_table_of_date_texts_admitted_and_refused` | new `engine/tests/date_filter.rs` | section 4's table and fact 4's texts through `AdmittedPredicate::admit`; for each refusal the code and the whole construct; `zone IN (TRUE)` keeps the old `IN` words |
| T2 | `a_cast_node_that_is_not_exactly_a_date_text_is_refused` | `engine/src/predicate.rs` | built nodes: `try_cast` missing, true, or a string; an extra key at each level; `type_info` not null; child NULL, INTEGER, a nested cast, a column |
| T3 | `the_calendar_check_agrees_with_the_library_over_4158_texts` | same | years 1, 4, 100, 400, 1900, 2000, 2023, 2024, 9999; months 0 to 13; days 0 to 32; against `TRY_CAST(… AS DATE) IS NOT NULL`, one query |
| T4 | `the_type_walk_refuses_a_date_in_arithmetic_division_and_beside_other_types` | same | `structural_admit` then `type_walk` with `d` as `DATE`, so the binder cannot hide it; whole messages, S2 and S3 where 2.5 says, old sentences elsewhere, none with a placeholder mark |
| T5 | `a_date_column_is_in_the_filter_namespace_and_a_dictionary_over_dates_is_not` | same | `filter_surrogate` gives `DATE`; the dictionary's whole old reason |
| T6 | `a_date_filter_gives_the_rows_whose_stored_day_fits` | `engine/tests/date_filter.rs` | below; in the same test the plan carries no cast on `d` and a DATE constant, with a control: `CAST(d AS TIMESTAMP) >= …` asked directly shows one |
| T7 | `a_date_filter_crosses_the_seam_and_its_refusals_keep_their_text` | `kernel/tests/skp_projection.rs` | real socket: `d >= DATE '2024-03-15'` delivers its ids; three refusals (S1, S2, `year(d) = 2024`) with code, fields and whole message, and no ticket |
| T8 | `filter_admission_property_campaign` (changed) | `engine/tests/admission_property_campaign.rs` | `forbidden_in` forgives a `CAST` only if a check of its own finds `try_cast` false, target `DATE`, and a VARCHAR constant whose text the library, asked by `strftime(TRY_CAST(… AS DATE), '%Y-%m-%d')`, gives back unchanged in ten characters; it shares no code with the product |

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

Each also with an area that covers the file, and the first in all three spellings.

**Mutations.** Each is made once, its red test seen, and undone. The comment beside the test says `// RECORDED MUTATION (M<n>, this form, section 5): …` and, once run, `// OBSERVED AT <commit> …`. A `verify-mutation` run is never called an observation.

| # | Exact change | Red |
|---|---|---|
| M1 | `date_cast_text`: remove the test of `try_cast` | T1, T2 |
| M2 | `date_cast_text`: accept any `cast_type.id` | T1 (`d > TIMESTAMP '2024-03-15'`), T8 |
| M3 | `date_cast_text`: remove the test that the constant's type is `VARCHAR` | T2 |
| M4 | `date_cast_text`: remove the test for further keys | T2 |
| M5 | `is_calendar_date_text`: year from 0 | T1 (`0000-01-01`) |
| M6 | leap rule: `y % 4 == 0` alone | T3 (`1900-02-29`) |
| M7 | `is_calendar_date_text`: remove the test of the two hyphens | T1 (`2024/01/01`) |
| M8 | `type_of_division`: remove the `Date` test | T4 |
| M9 | `COMPARE_IN`: only a `CONSTANT` member | T1, T6 |
| M10 | remove `D::Date32` from `duckdb_type_name` | T5, T6, T7 |
| M11 | `sentence`: remove S2's branch | T4, T7 |
| M12 | `sentence`: remove S3's branch | T4 |

**One more witness for T8:** before its oracle is changed, the campaign is run once on the finished product and must fail by name on the `CAST` of `DATE '2020-01-01' < d32`. That shows that the oracle sees the new construct.

## 6. Runs, predictions and stops

- **R0:** P1 to P3 of section 4.
- **R1, at the head:** the suites of the engine, the kernel, the protocol and the shell, lint and formatting: green. **R2:** the twelve mutations and the witness of T8.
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
| Product: `engine/src/predicate.rs`, docs in it included | 130 | 170 |
| Tests: `date_filter.rs` 230, `predicate.rs` 120, `admission_property_campaign.rs` 35, `skp_projection.rs` 90 | 475 | 620 |
| Documents: docs/09, ADR-021, `SKP-V0.md`, `KNOWN-LIMITATIONS.md`, doc of `date32_for` | 75 | 110 |

Hard stops: product 200, tests 780, or a second product file (the doc line of `date32_for` in `engine/src/fixture.rs`, test support, is not one).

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

1. Both form gates (AUTONOMY §21a: security posture, an ADR, `protocol/skp/`), then the advisor's fences for 2.5 and 2.9, then this form's one commit, together with the node's gate line.
2. Step 1 is on main first. P1 to P3 run there. The worker starts after their amendment, when no other piece works under `protocol/` or in `engine/src/predicate.rs`; `state/drafts/2026-12-24-a-filter-by-the-files-own-spelling-form-lead-data-draft.md` edits that file too, so one of the two follows the other, as the advisor places them.
3. Commits: tests; product; the campaign's oracle, after its witness; documents.
4. R1 and R2; both build gates; repairs; the last main-in; R3 at the final head; the pull request.
5. The node stays open for times of day and timestamps.

**Open in step 1, one line each.** The words for a day outside the years 1 to 9999 are not ruled; nothing here depends on them. The words of step 1's two ADR notes and of item 112 are not ruled; 2.9 is fenced on them as they stand on main.

**For the gates to answer.** Architect: does section 4 leave out a way to a cast node, and does any text admitted reach more than the one construct? Reviewer: does T1 to T8 fail for each way 2.1 could be wrong?

## 10. Amendments

Append-only, classes 1 to 9 of `docs/PREREGISTRATION-TEMPLATE.md`. Opens empty.
=== END OF FORM ===

## Points for the advisor

None needs the human now. Point 2 does if you read it otherwise than I do.

1. **The three sentences, S1 to S3 (2.5).** S2 is the one ADV-2026-12-24-16 item 3 keeps for you. S3 is needed because the only sentence left for a date in arithmetic speaks of floats and carries a placeholder mark. Recommendation: take all three. S1 is shown inside today's frame, whose end ("the no-subquery, no-function-call rules …") fits a badly written date poorly. Changing the frame would change every other refusal, so I left it.
2. **Two date columns compared, a date beside a date constant, and `d IS NULL`.** Item 3 speaks of a date column compared with a written date. These follow from the accepted rule on equal types and NULL (ADR-021, Note 2026-09-30), and no construct is added. `BETWEEN` needs the pair of constants, and refusing two date columns would need a new reason on the wire. Recommendation: admit, and say so in the ADR note, as the form has it. If you read the mandate more narrowly, this one goes to the human before the commit.
3. **The card.** A date condition is marked as used on its own, so it cannot stand beside a second card. The mandate gives no word on the shell. Recommendation: the clause in item 112 now, and a small shell piece later that lets `recognizeSimple` know the date form.
4. **The words of docs/09, ADR-021, SKP-V0 and item 112 (2.9).** Proposed, for your fences. One change is easy to miss: item 112's example for timestamps also becomes untrue. `ts > DATE '…'` will pass the form and be refused with the column's name.
5. **The literal stays.** Recommendation: a note "no literal change" in SKP-V0 §8, as the notes of 2026-11-05 and others have it.
6. **Order against the filter by the file's own spelling.** Both pieces edit `engine/src/predicate.rs` and the campaign test. Recommendation: whichever is gated first goes first, and the second takes main in before it starts. That piece adds a refusal at the column and does not touch the walk.

**A8's list, checked and completed.** A8 is right as far as it goes: the exclusion, T2, M3, the kernel's test on `d32`, `duckdb_type_name`, the ADR-021 note, SKP-V0 §7.3, the limitation item, run A2's filter step, and the callers of `not_publishable`. It leaves out:
- the oracle of `engine/tests/admission_property_campaign.rs`, which step 1's section 3.2 marks "no edit" and which fails by name here;
- `type_of_division`, which would let a date through as a number;
- the untrue float sentence for a date in arithmetic;
- the `IN` arm of `walk_expr`;
- `engine_type_of_surrogate`, which panics on a name it does not know;
- `every_type_the_filter_namespace_admits_carries_a_surrogate`;
- item 112's example for timestamps.

## Read

In `D:/wt/read-main-1341f694`:
- `state/`: ADV-2026-12-24-25 and the human's approval; ADV-2026-12-24-15, -16, -24, -26 and -33; the paper on dates; the consult after the runs; the tester's reports on runs 1 to 5 and of 2026-12-03, part 4; the human's three rules of 2026-12-17; by search, the draft form for the file's own spelling.
- `docs/` and `governance/`: the template, AUTONOMY §21a and §21c, the model form, docs/09, ADR-019, ADR-020, ADR-021, ADR-023 §2 with its notes, the node in `governance/PLAN.yaml`.
- `protocol/skp/SKP-V0.md` §7 to §9.
- `engine/`: `src/predicate.rs`; `src/stream.rs` and `src/fixture.rs` by symbol; `tests/filter_type_admission.rs`, `predicate_admission.rs`, `predicate_referenced_columns.rs`, `nan_filter_rows.rs`; `tests/admission_property_campaign.rs` to its line 1240.
- `kernel/`: `src/skp.rs`, `src/session_history.rs` and `src/publish/mod.rs` by symbol.
- `frontends/shell/`: `filterClauses.ts`, `ClauseCards.tsx`, `fieldCompletion.ts`, `RefusalBlock.tsx`, `formatRefusal.ts`, `App.tsx` by symbol, `capabilities/default.json`; by search, the walkthrough and the e2e README.
- `KNOWN-LIMITATIONS.md` items 8, 43, 45, 46 and 59.

Elsewhere: step 1's form, whole, and its two gates.

## Not read

- The rest of `admission_property_campaign.rs`.
- `CONFIGURE_SQL` in `engine/src/pool.rs` at source: its settings are taken from ADR-021 and SKP-V0.
- `filter_composition.rs` at source: I found the composition tests inside `engine/src/stream.rs`, and that the file of that name is unaffected is an inference.
- The reopening of a saved project that holds a date filter. I read only that the type's name is written as free text (`dependencies_json`).
- The library's source, and `D:/wt/types-run-1224`, which is off limits.

## Departures

- The form's length is an estimate, because no command was run. If the count is over 24,000, the first thing to cut is the "Facts" list's items 2 and 3.
- The exact keys of the date node are taken from a filed cast to BOOLEAN. P1 confirms them before any code.
- The plan check is inside T6 with a control and has no mutation of its own, since no small product change would make the library cast the column.
- The form has a section on step 1's undoing (3) that the model does not have, and the instruments stand under section 7.
- No check was run, and nothing was written or changed.

REPORT PATH: state/drafts/2026-12-24-dates-filtered-step-2-the-form-an-architects-draft.md

No call was refused. (One search named a file that does not exist, `docs/QUICKSTART.md`, and was repeated on the right path; several searches left out long lines and were narrowed.)

---

*Filed by the custodian as it arrived, (35055 bytes, sha256 201b3c5a9b9ff5358e6902054582ebca749f7a168e8e46c27cfb90ce8e4e02d7). The form in it holds 29,215 characters by the custodian's count; it goes to both form gates as it stands. The custodian checked by script the twelve rows of T6 against the sixteen stored days of step 1's fixture (none different) and the calendar rule of 2.2 against an independent calendar over the 4,158 texts of T3 (all agree). No form is committed by this record.*
