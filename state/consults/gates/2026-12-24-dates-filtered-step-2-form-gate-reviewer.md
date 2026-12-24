VERDICT: PASS WITH NOTES — dates filtered, step 2, form gate, reviewer: blocking 3; corrections 21; facts right 8 of 8; more than the one construct reachable no (by reading; P1 has five more spellings to confirm); places that take the tree or a type apart 34, missed by the form 0 that need an edit (9 not named, harmless); wrong versions the tests would let through 13; mutations right 8 of 12; existing tests turned red and not named 0; clauses true 23 of 28; posture (a) changes, as the human approved (b) changes nothing (c) changes nothing

Reviewed: form-draft-1.md (sha256 ea350d2cafb52ec65a97151b88c18b49b4ba1c075b1dd853e94263e5199bfa2c) against main at 9501f3c9

**Every test, mutation, run and app outcome below is a PREDICTION, by reading code and the library's source (v1.5.5, as locked). Nothing was built or run except my own small scripts.**

REPORT PATH: state/consults/gates/2026-12-24-dates-filtered-step-2-form-gate-reviewer.md

## What blocks

All three are Evidence. All are closed by pairs, with no redesign.

- **B1 (R1).** T1 does not catch a calendar check that takes a sign, tests one hyphen, or counts characters. It also has no `IN` row with a date, though M9 names T1.
- **B2 (R2).** T2 leaves most conditions of 2.1's table unpinned: node `type`, the target `id`, child `class` and `type`, `is_null` with a good text, the constant's type, one of the two `type_info`, and missing keys. This is the check docs/09 rests on.
- **B3 (R3).** M3 is not red as written. With the VARCHAR test removed, an INTEGER constant is still refused, because its value is a number and not a string.

No Correctness finding blocks.

## 1. Section 0, the eight facts

All eight are true.
- 1 to 3: by code, the filed runs and the filed cast node.
- 4 and 5: by runs 5 and 3b.
- 6: `type_of_division` tests only VARCHAR and BOOLEAN.
- 7: the float sentence of `ConversionRounds` carries the placeholder mark.
- 8: `forbidden_in` pushes every node of class `CAST`, and the template is in `HOSTILE`.

## 2. Is anything more than the one construct reachable?

**No.** I found no way to a function, file, table, setting, parameter or second cast target. Two things section 4 does not say:

- **The tree does not carry the schema of a type name.** `LogicalType::Serialize` first binds the name by default (`TryDefaultBindTypeExpression`), and that step uses the bare name only. So `CAST('…' AS main.date)` and `CAST('…' AS nosuch.date)` should both give 2.1's exact tree.
  - The first means the same built-in date. The second passes stage 1, and the binder then refuses it.
  - The engine creates no type of its own, and the pool turns off the loading of extensions. So this is a wider spelling and not a wider construct. T8 cannot tell it either. R10, R11.
- **`'2024-03-15'::BLOB::DATE`.** `TransformTypeCast` has a branch that turns a BLOB cast of a constant into a BLOB constant, and that prints as a string. Whether the branch still fires in this version I cannot say. If it does, the test of the constant's type is the only thing that refuses this text, which is why B3 matters. R1, R10, R11.

`DATE(3)` fails the default binding, keeps its unbound form and is refused.

Places, all in `engine/src/predicate.rs` unless named. "n" means the form does not name it.

| Place | A date column, a date cast, or a node holding one |
|---|---|
| `parse_and_children`, `differential_operands`, the sentinel tests, `expect_wrapper_shape` (4) | wrapper only; both probes hold the date node as equal values |
| `walk_expr`: class match, `OPERATOR` match, `IN` member, `LIKE` pattern, arithmetic children (5) | 2.3; `zone LIKE DATE '…'` keeps the pattern words; `d + DATE '…'` now passes stage 1 and is refused later |
| `filterable_column_type`, `duckdb_type_name`, `engine_type_of_surrogate` (3) | edited; the last one panics if `"DATE"` is left out |
| `bind_admit` (1) | a bare `d` is refused as not Boolean, naming `Date32` |
| `literal_typed` (1, n) | a constant of type DATE, if one ever came, stays refused |
| `type_of_value`, `type_of_division` (2) | edited |
| `check_boolean_operand`, `require_boolean_or_null` (2, n) | falls to `type_of_value`, then refused as a BOOLEAN conversion |
| `type_of_arithmetic`, `admitted_arithmetic_result` (2) | no rule admits a date, NULL beside it included; S3 |
| `is_numeric`, `int_bits_signed`, `is_decimal_arithmetic_pair`, the integer promotion functions (4, n) | false or none for a date |
| `is_admitted_comparison`, `determine_reason`, `check_pattern` (3) | a date with a date or NULL only; `LIKE` over a date gets the text sentence, which is true |
| `comparison_construct_name` (1, n) | no type read |
| `sentence` with `names_text_or_boolean`, Display of `EngineType` (2) | edited; the Display match has no last arm, so it must be |
| `float_filter` in `engine/src/stream.rs` (1, n) | only Float32 and Float64; a date does not touch it |
| `admit_attribute_type`, `filter_error_of`, `dependencies_json` (3) | step 1; field for field; the type name as text |

## 3. Wrong versions of `date_cast_text` that pass T1, T2, T7 and T8 together

1. node `type` not compared
2. child `type` not compared
3. child `class` not compared
4. `is_null` not read
5. the constant's type not compared
6. one of the two `type_info` not tested
7. keys tested as "no other key" but not as "all present"

Also: 8. `type_of_value`'s arm not asking the calendar again; no text reaches it, so only a direct call shows it. 9. `walk_expr` leaving the calendar check to the later arm: same words for `d`, but the binder or the column answers first elsewhere. R1, R2 and R6 close all nine.

## 4. Wrong versions of `is_calendar_date_text` that pass T1, T3 and T8 together

10. `parse::<u32>` without a digit test: Rust takes a leading `+`, so `+024-03-15` passes.
11. only one hyphen tested.
12. counted in characters, or any Unicode digit taken.
13. cut by byte range with no test first: it does not admit, it panics on `202é-3-15`.

Caught already: month lengths and leap rule (T3), year 0 and blanks (T1). T8 has a hole at `0000-01-01`: `strftime` pads year 0 to four digits and gives the text back. R8.

## 5. The operator table and section 4, in order of stages

**The binder has two rules.** For `=`, `<>`, `IN` and `IS [NOT] DISTINCT FROM` it forces a common type and never refuses. For `<`, `<=`, `>`, `>=` and `BETWEEN` it refuses two types with no implicit cast between them. P2 as written asks only the second kind, so S3 on a comparison would look unreachable, and it is not. R9.

| Text | Stage that answers | For P2 |
|---|---|---|
| `=` and the rest beside a date or NULL | admitted | |
| `d > '2024-03-15'`, `d = '…'`, `d IN ('…')`, `d BETWEEN '…' AND '…'` | `type_walk`, S2; a text constant takes the other side's type | yes |
| `d > 'abc'` | the same, as `flag = 'x'` does today | yes |
| `d > 0`, `d BETWEEN 0 AND 1` | binder, "Cannot compare" or "Cannot mix" | yes |
| `d = 0`, `d IN (0)` | `type_walk`, S3 | yes |
| `d + 1 > DATE '…'`, `d - DATE '…' > 0` | `type_walk`, S3 | yes |
| `d / 2`, `d * 2`, `-d`, `d LIKE '…'` | binder, no such function | yes |
| `zone > DATE '…'`, `flag > DATE '…'` | binder | yes |
| `zone = DATE '…'` / `flag = DATE '…'` | `type_walk`, the old text / BOOLEAN sentence | yes |
| `NOT d`, `d AND 1 = 1` | `type_walk`, the BOOLEAN sentence | yes |
| `d` alone | after the bind, not Boolean | |
| `ts > DATE '…'` | stage 2, the column's name | |

- No row of either table is wrong. `d AND TRUE = TRUE` in P2 can never reach the binder: `TRUE` is a cast and stops in `walk_expr`. R9.
- No text admitted today gets another answer. **C5 is a little too wide:** a badly written date was refused as `CAST` and now reads S1. R12.
- `sentence` is private with one caller, the Display of `FilterError`, and no test calls it. The second argument reaches everything.

## 6. The messages, built from the code

| Text | Message (end cited to docs/01 left out) | True; next step known? |
|---|---|---|
| `d >= DATE '2024-3-15'` | S1 in today's construct frame | yes; yes |
| `d >= '2024-03-15'` | refused: `>=` over DATE and VARCHAR literal: S2 | yes; yes |
| `d IN ('2024-03-15')` | refused: `IN` over DATE and VARCHAR literal: S2 | yes; yes |
| `d BETWEEN '…' AND '…'` | refused: `BETWEEN` over DATE and VARCHAR literal: S2 | yes; yes |
| `d + 1 > DATE '…'` | refused: `+` over DATE and INTEGER literal: S3 | yes; partly |
| `d / 2 > 0`, `d LIKE '2024%'` | the binder's words | yes; no |
| `zone > DATE '…'` | the binder's words, which end by saying that an explicit cast is required | yes; no: a cast is refused too |
| `flag = DATE '…'` | refused: `=` over BOOLEAN and DATE literal: a conversion to or from BOOLEAN | yes; yes |
| `d` alone | inferred type is `Date32`, not BOOLEAN | yes; yes |
| `NOT d` | refused: `NOT` over DATE: a conversion to or from BOOLEAN | yes; yes |

S1 and S2 are good as they stand. For S3 I propose words that also help the user of `d = 20240315`: `a date in arithmetic, or beside a value that is not a date; a date is compared only with a date, written as in DATE '2024-03-15'`. Clauses: arithmetic and other values refused (`admitted_arithmetic_result`, `is_admitted_comparison`); the form (`is_calendar_date_text`). Not the human's wording.

## 7. Existing tests, comments, callers

- **Red, all named by the form:** the kernel's byte-for-byte test on `d32 > 0`, the campaign, and step 1's own test. I found no other by search over engine, kernel, protocol, frontends and renderer.
- **Section 3 is untrue on one row:** `bt1b_engine_type_as_plan_id` ends in an arm for every other type and compiles as it is. R14.
- **Comments that become untrue and are not named:** R15. Also item 112's hidden comment, which names the kernel's byte-for-byte test as the pin for a `Date32` column. R17.
- **Callers of `AdmittedPredicate::admit` in product code: two, not one.** `build_viewport_query`, and `prepare` in `kernel/src/session_history.rs`, which admits the text again to record the step. A reopened project with a date filter rests on it, and no test shows it. R13.
- **What the campaign no longer sees:** a date admitted with a wrong key, or with a schema before the type name. It still sees every other cast, `TRY_CAST`, functions, subqueries and parameters.

## 8. Section 5

- Every test can be written as described. T8's `forbidden_in` has no connection to ask the library with (R8). T5, T6 and T7 reach their assertions.
- **Is T8's witness decidable? Yes.** I ported the campaign's random generator and its draws to a script; this is a port and not a run. With today's seed, 900 cases and 164 templates, `DATE '2020-01-01' < d32` is drawn 7 times (cases 63, 202, 642, 724, 804, 895, 897), `TIMESTAMP '2020-01-01' IS NULL` 8 times, `d32 IS NULL` 7 times.
- **Mutations right:** M1, M4, M5, M6, M7, M8, M11, M12.
- **Wrong or incomplete:**
  - M2 also turns the older rows on `TRUE` red, by S1 in place of `CAST` (R4).
  - M3 is not red (R3).
  - M9 names T1, which has no such row (R1).
  - M10 leaves out T1 and the surrogate test (R5).
- **Claims without a test:** the walk before the bind (R1, R6), and the recorded step (R13).

## 9. Runs P1 to P3 and section 6

- P1 and P3 are decidable as written; P2 is after R9. **All three can run now, before step 1 is on main:** P1 asks only the parser, P2 a hand-made zero-row relation, P3 a `Date32` file such as run 3b used.
- Every stop is reachable except stop 4, which I expect not to fire.
- The app steps exist, and `date-column.parquet` is the name in step 1's form. Ids 9, 11, 13 and 15 follow from T6 and `zone` in turn.

## 10. Sections 7, 8 and 9

- **Size, added plus removed:**

| Part | Form | My count |
|---|---|---|
| Product | 130 | about 165 |
| Tests in `predicate.rs` | 120 | about 205 (T2 to T5, with whole messages) |
| Documents | 75 | agree |

  The product ceiling of 170 would be at risk, with class 8 the likely result. R18 to R20.
- **Section 8:** complete. Item 1 is right to speak of the tree and not of the spelling.
- **Section 9, against pull request 481:** no conflict of substance. It takes a literal under `protocol/` and edits `KNOWN-LIMITATIONS.md`; this piece takes none and goes after it.
- **Section 9, against the filter by the file's own spelling:** three shared files and not one. R21.

## 11. The clause table

| # | Clause | With the change | Shown by |
|---|---|---|---|
| 1 | docs/09: one construct joins, by the approval | true | `date_cast_text` |
| 2 | the text's form, years, a day that exists | true | `is_calendar_date_text` |
| 3 | node and text checked before the bind | true | order in `AdmittedPredicate::admit`; T1 with R1 |
| 4 | every other cast and function stays refused | true | `walk_expr` |
| 5 | so does plain text beside a date | true | `determine_reason`; for `LIKE` the binder |
| 6 | no function, file, table or setting reachable | true, by reading | topic 2; T1, T8, P1 |
| 7 | ADR-021: the list gains the cast | true | as 1 |
| 8 | the two function sets stand | true | `ADMITTED_*` not edited |
| 9 | dates join; the earlier note is replaced | cannot be said: that note is not on main | |
| 10 | dictionaries stay out | true | T5 |
| 11 | a date with a date or NULL only | true | `is_admitted_comparison` |
| 12 | arithmetic, division, `LIKE` refused | true | T4, P2 |
| 13 | no code, field, reason; dialect stays | true | 2.8 |
| 14 | SKP-V0 §7.3, dates join in place of the note | cannot be said: same reason | |
| 15 | §7.4, `CAST` refused by name but for one form | **untrue** for a badly written date: S1, not the name | S1 |
| 16 | §7.4, the three spellings | **untrue** as a closed list | 2.1, P1 |
| 17 | §7.5, `operand_types` can read `DATE` | true | Display of `EngineType` |
| 18 | §8, no literal change | true | 2.8 |
| 19-21 | item 112: three statements become untrue | true | 2.4 |
| 22 | `ts > DATE '…'` refused with the column's name | true | `namespace_admit` |
| 23 | `ts > TIMESTAMP '…'` refused for its form | true | `walk_expr` |
| 24 | a filter can compare a date column with such a date | true | T6 |
| 25 | a date as plain text is refused, the message shows the form | **says more than the code**: a text column takes such text, and beside `LIKE` the binder answers | S2 |
| 26 | a function is refused | true | `walk_expr` |
| 27 | such a card is used on its own | true | `recognizeSimple` |
| 28 | join by writing one condition | true | T6 |

**Words that would be true** (none is the human's wording):
- 15 and 16, SKP-V0 §7.4: `CAST` stays refused by name but for one construct: a cast, not a trying one, of a text constant to a date. The text is four digits, two and two, joined by hyphens, with a year from 0001 to 9999 and a day that exists; a cast of another text to a date is refused as `skp.filter_construct_not_admitted`, and `construct` says how a date is written. `DATE '2024-03-15'`, `CAST('2024-03-15' AS DATE)` and `'2024-03-15'::DATE` are the same construct; the parsed node is checked, not the spelling.
- 25, item 112: Compared with a date column by `=`, `<`, `>` and the like, by `BETWEEN` or by `IN`, a date written as plain text is refused, and the message shows the form to use.

**Other sentences of item 112 to change, not in the form:**
- the title;
- the first sentence, which lists what the app shows and filters;
- the sentence on the names after `@`;
- the paragraph marked as confirmed;
- the hidden comment (R17).

**Other places:** item 46 stays true, and so do items 43, 45 and 111. By search, no walkthrough row and no line of `QUICKSTART.md` becomes untrue.

## 12. The six points

1. **S1 to S3: take S1 and S2; S3 with my words.** The proposed S3 says what is wrong but not what to write.
2. **Two date columns, a date beside a date, `d IS NULL`: admit, and say so in the note.** No construct is added, and `BETWEEN` needs the pair.
3. **The card: the clause now, a shell piece later.** Item 45 already states the behaviour truly.
4. **The words: yes, with clauses 15, 16 and 25 changed,** since each says something an ordinary user or client can see to be otherwise.
5. **The literal stays.** An older shell reads every message of this step.
6. **Order: whichever is gated first,** but three shared files, not two.

## 13. Posture

- (a) docs/09: changes, and it is what the human approved in item 3. The form's quotation of item 3 matches the approved text byte for byte, by script.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing; tickets and origin are not touched.
- (c) What the page may call, and `capabilities/`: changes nothing.

## Pairs

Checked by script (my first version of R13 and R19 was changed by me before this final check, not after a FAIL): each OLD line stands once, each NEW differs, no line is used twice. Output: `R1` to `R21` each "stands 1 changed true OK", then "ALL PAIRS OK 21". The class for R1 to R3 is Evidence. R12, R13 and R17 are wording. The rest are documentation, or tighten the evidence.

**R1** — section 5, T1. BLOCKING

OLD
```
| T1 | `one_table_of_date_texts_admitted_and_refused` | new `engine/tests/date_filter.rs` | section 4's table and fact 4's texts through `AdmittedPredicate::admit`; for each refusal the code and the whole construct; `zone IN (TRUE)` keeps the old `IN` words |
```
NEW
```
| T1 | `one_table_of_date_texts_admitted_and_refused` | new `engine/tests/date_filter.rs` | section 4's table and fact 4's texts through `AdmittedPredicate::admit`; for each refusal the code and the whole construct; `zone IN (TRUE)` keeps the old `IN` words. Also: `d IN (DATE '2024-03-15')` admitted, `d IN (DATE '2024-3-15')` S1; `'2024-03-15'::BLOB::DATE` refused `CAST`; `nosuch > DATE '2024-3-15'` S1 and not an unknown column, so the text is checked in the walk; and as texts, each S1: `+024-03-15`, `2024-+3-15`, `2024-03-+5`, `2024-01/01`, `2024/01-01`, the good day in full-width digits, `2024-03-é` and `202é-3-15` (ten bytes each) |
```

**R2** — section 5, T2. BLOCKING

OLD
```
| T2 | `a_cast_node_that_is_not_exactly_a_date_text_is_refused` | `engine/src/predicate.rs` | built nodes: `try_cast` missing, true, or a string; an extra key at each level; `type_info` not null; child NULL, INTEGER, a nested cast, a column |
```
NEW
```
| T2 | `a_cast_node_that_is_not_exactly_a_date_text_is_refused` | `engine/src/predicate.rs` | built nodes: `try_cast` missing, true, or a string; an extra key at each level; `type_info` not null; child NULL, INTEGER, a nested cast, a column. From the good node, one change at a time: each key of 2.1 taken away; `type` of the node, `cast_type.id`, and `class` and `type` of the child changed; `is_null` true with the good text; the constant's type `BLOB` with the good text; `type_info` not null at `cast_type` and at `child.value.type`. Each gives `None`, and `type_of_value`, asked directly, refuses each, and the good node with the text `2024-3-15`, as 2.3 says |
```

**R3** — section 5, M3. BLOCKING

OLD
```
| M3 | `date_cast_text`: remove the test that the constant's type is `VARCHAR` | T2 |
```
NEW
```
| M3 | `date_cast_text`: remove the test that the constant's type is `VARCHAR` | T2 (the constant of type `BLOB` with the text `2024-03-15`; an INTEGER constant does not show it, its value being a number) |
```

**R4** — section 5, M2. NOT BLOCKING

OLD
```
| M2 | `date_cast_text`: accept any `cast_type.id` | T1 (`d > TIMESTAMP '2024-03-15'`), T8 |
```
NEW
```
| M2 | `date_cast_text`: accept any `cast_type.id` | T1 (`d > TIMESTAMP '2024-03-15'`), T2, T8; and the older rows on `TRUE`, which then read S1 and not `CAST` |
```

**R5** — section 5, M10. NOT BLOCKING

OLD
```
| M10 | remove `D::Date32` from `duckdb_type_name` | T5, T6, T7 |
```
NEW
```
| M10 | remove `D::Date32` from `duckdb_type_name` | T1, T5, T6, T7, and `every_type_the_filter_namespace_admits_carries_a_surrogate` |
```

**R6** — section 5, after M12. NOT BLOCKING

OLD
```
| M12 | `sentence`: remove S3's branch | T4 |
```
NEW
```
| M12 | `sentence`: remove S3's branch | T4 |
| M13 | `walk_expr`, arm `CAST`: `Ok` for every `Some`, without 2.2 | T1 (`nosuch > DATE '2024-3-15'`) |
| M14 | `is_calendar_date_text`: numbers read by `parse::<u32>`, without the test of the digits | T1 (`+024-03-15`) |
```

**R7** — section 6, R2. NOT BLOCKING

OLD
```
- **R1, at the head:** the suites of the engine, the kernel, the protocol and the shell, lint and formatting: green. **R2:** the twelve mutations and the witness of T8.
```
NEW
```
- **R1, at the head:** the suites of the engine, the kernel, the protocol and the shell, lint and formatting: green. **R2:** the mutations of section 5 and the witness of T8.
```

**R8** — section 5, T8. NOT BLOCKING

OLD
```
| T8 | `filter_admission_property_campaign` (changed) | `engine/tests/admission_property_campaign.rs` | `forbidden_in` forgives a `CAST` only if a check of its own finds `try_cast` false, target `DATE`, and a VARCHAR constant whose text the library, asked by `strftime(TRY_CAST(… AS DATE), '%Y-%m-%d')`, gives back unchanged in ten characters; it shares no code with the product |
```
NEW
```
| T8 | `filter_admission_property_campaign` (changed) | `engine/tests/admission_property_campaign.rs` | `forbidden_in` forgives a `CAST` only if a check of its own finds `try_cast` false, target `DATE`, and a VARCHAR constant whose text the library, asked by `strftime(TRY_CAST(… AS DATE), '%Y-%m-%d')`, gives back unchanged in ten characters, the year not `0000` (`strftime` writes year 0 as `0000`); `forbidden_in` is given the connection for it; it shares no code with the product |
```

**R9** — section 4, P2. NOT BLOCKING

OLD
```
- **P2.** Which stage answers, once a `DATE` surrogate exists: `d > '2024-03-15'`, `d > 'abc'`, `d > 0`, `d > 20240315`, `d + 1 > DATE '…'`, `d - DATE '…' > 0`, `d / 2 > 0`, `-d IS NULL`, `d LIKE '2024%'`, `d AND TRUE = TRUE`, `zone > DATE '…'`, an integer column `> DATE '…'`. The binder's own words are recorded.
```
NEW
```
- **P2.** Which stage answers, once a `DATE` surrogate exists: `d > '2024-03-15'`, `d > 'abc'`, `d > 0`, `d > 20240315`, `d + 1 > DATE '…'`, `d - DATE '…' > 0`, `d / 2 > 0`, `-d IS NULL`, `d LIKE '2024%'`, `d AND 1 = 1`, `NOT d`, `zone > DATE '…'`, an integer column `> DATE '…'`. The library treats `=`, `<>`, `IN` and `IS [NOT] DISTINCT FROM` by another rule than `<`, `>` and `BETWEEN`, so also: `d = '2024-03-15'`, `d = 0`, `d IN (0)`, `d BETWEEN 0 AND 1`, `zone = DATE '…'`, `flag = DATE '…'`. The binder's own words are recorded.
```

**R10** — section 4, P1. NOT BLOCKING

OLD
```
- **P1.** The whole JSON of the date node for the three spellings and for `date '…'`, `CAST('…' AS "date")`, `pg_catalog.date`, `DATE $$2024-03-15$$`, `DATE E'…'`, `DATE U&'…'`; and the node of every row above. A spelling that gives 2.1's tree is admitted; each other is refused. The table test takes these answers.
```
NEW
```
- **P1.** The whole JSON of the date node for the three spellings and for `date '…'`, `CAST('…' AS "date")`, `pg_catalog.date`, `DATE $$2024-03-15$$`, `DATE E'…'`, `DATE U&'…'`, `CAST('…' AS main.date)`, `CAST('…' AS nosuch.date)`, `'…'::DATE(3)`, `'…'::BLOB::DATE`, `x'…'::DATE`; and the node of every row above. A spelling that gives 2.1's tree is admitted; each other is refused. The table test takes these answers.
```

**R11** — section 4, table. NOT BLOCKING

OLD
```
| `DATE '…' COLLATE …` | refused | its own class, last arm |
```
NEW
```
| `DATE '…' COLLATE …` | refused | its own class, last arm |
| `CAST('…' AS main.date)`, and a schema or catalogue that does not exist before `date` | by reading: the tree does not carry the schema, so the first is admitted as the same date and the second is refused by the binder | P1 |
| `'…'::BLOB::DATE`, `x'…'::DATE` | same | the child is a cast, or a constant whose type is not `VARCHAR`; P1 |
```

**R12** — section 1, C5. NOT BLOCKING

OLD
```
- **C5.** Every text without such a date gets today's answer, byte for byte, unless it names a `Date32` column. *Falsified by* a changed existing assertion outside section 3.
```
NEW
```
- **C5.** Every text that holds no cast of a text constant to a date gets today's answer, byte for byte, unless it names a `Date32` column. A date whose text fails 2.2 was refused as `CAST` and now reads S1. *Falsified by* a changed existing assertion outside section 3.
```

**R13** — section 2.10, seam and caller. NOT BLOCKING

OLD
```
- **Seam and caller.** Shell to kernel to engine to scan. The one new input is text; its product caller is `viewport_query`. T7 proves it over the real socket. No `pub` item is added.
```
NEW
```
- **Seam and caller.** Shell to kernel to engine to scan. The one new input is text. `AdmittedPredicate::admit` has two product callers: `build_viewport_query` in `kernel/src/skp.rs`, for `viewport_query`, and `prepare` in `kernel/src/session_history.rs`, which admits the applied filter's text again to record it. T7 proves the first over the real socket; one new assertion in `kernel/tests/session_history.rs` proves the second: the step `d >= DATE '2024-03-15'` is recorded with `d` as its column. No `pub` item is added.
```

**R14** — section 3, bt1b_engine_type_as_plan_id. NOT BLOCKING

OLD
```
| `bt1b_engine_type_as_plan_id`, same file | an arm for `Date`, to compile |
```
NEW
```
| `bt1b_engine_type_as_plan_id`, same file | none: its last arm takes the type's shown name, so it compiles as it is |
```

**R15** — section 2.3, docs in the file. NOT BLOCKING

OLD
```
- `walk_expr`'s doc and the module's doc name the construct and the human's item 3.
```
NEW
```
- `walk_expr`'s doc and the module's doc name the construct and the human's item 3. So do these, untrue after the change: the comment over `COMPARE_IN` (every member a `CONSTANT`), and the docs of `bind_admit` (what the text can hold), `sentence` (two sentences for `ConversionRounds`, and which refusals get the float one), `type_of_division` and `names_text_or_boolean`.
```

**R16** — section 2.7, last sentence. NOT BLOCKING

OLD
```
No product change. `filter_error_of` in `kernel/src/skp.rs` maps each variant field for field, `RefusalBlock.tsx` shows the message whole, and the `@` list already offers date columns. Step 1's gap, that the list offers a date the filter refuses, closes. `not_publishable` keeps its two other callers.
```
NEW
```
No product change. `filter_error_of` in `kernel/src/skp.rs` maps each variant field for field, `RefusalBlock.tsx` shows the message whole, and the `@` list already offers date columns. Step 1's gap, that the list offers a date the filter refuses, closes. `not_publishable` keeps its other callers.
```

**R17** — section 2.9, item 112, first paragraph. NOT BLOCKING

OLD
```
**`KNOWN-LIMITATIONS.md`, the item on dates, times of day and timestamps (112), on step 1's text.** Untrue after this step: that a filter naming a date column is refused; that a date literal is refused for its form; the advice to rewrite the file, for dates. Also for a timestamp column: `ts > DATE '2024-01-01'` now passes the form and is refused with the column's name, so the example of a refusal for form becomes `ts > TIMESTAMP '2024-01-01 10:00:00'`. Proposed for dates:
```
NEW
```
**`KNOWN-LIMITATIONS.md`, the item on dates, times of day and timestamps (112), on step 1's text.** Untrue after this step: that a filter naming a date column is refused; that a date literal is refused for its form; the advice to rewrite the file, for dates. Also for a timestamp column: `ts > DATE '2024-01-01'` now passes the form and is refused with the column's name, so the example of a refusal for form becomes `ts > TIMESTAMP '2024-01-01 10:00:00'`. The item's comment names `a_filter_refusal_for_a_still_refused_type_keeps_todays_reason_byte_for_byte` as the pin for a `Date32` column; section 3 moves that test to a decimal column, so the comment names T1 and T7 instead. Proposed for dates:
```

**R18** — section 7, product. NOT BLOCKING

OLD
```
| Product: `engine/src/predicate.rs`, docs in it included | 130 | 170 |
```
NEW
```
| Product: `engine/src/predicate.rs`, docs in it included | 165 | 205 |
```

**R19** — section 7, tests. NOT BLOCKING

OLD
```
| Tests: `date_filter.rs` 230, `predicate.rs` 120, `admission_property_campaign.rs` 35, `skp_projection.rs` 90 | 475 | 620 |
```
NEW
```
| Tests: `date_filter.rs` 230, `predicate.rs` 205, `admission_property_campaign.rs` 40, `skp_projection.rs` 90, `session_history.rs` 25 | 590 | 730 |
```

**R20** — section 7, hard stops. NOT BLOCKING

OLD
```
Hard stops: product 200, tests 780, or a second product file (the doc line of `date32_for` in `engine/src/fixture.rs`, test support, is not one).
```
NEW
```
Hard stops: product 240, tests 850, or a second product file (the doc line of `date32_for` in `engine/src/fixture.rs`, test support, is not one).
```

**R21** — section 9, item 2. NOT BLOCKING

OLD
```
2. Step 1 is on main first. P1 to P3 run there. The worker starts after their amendment, when no other piece works under `protocol/` or in `engine/src/predicate.rs`; `state/drafts/2026-12-24-a-filter-by-the-files-own-spelling-form-lead-data-draft.md` edits that file too, so one of the two follows the other, as the advisor places them.
```
NEW
```
2. Step 1 is on main first. P1 to P3 run there. The worker starts after their amendment, when no other piece works under `protocol/` or in `engine/src/predicate.rs`; `state/drafts/2026-12-24-a-filter-by-the-files-own-spelling-form-lead-data-draft.md` edits that file, `kernel/src/skp.rs` and `engine/tests/admission_property_campaign.rs` too, so one of the two follows the other, as the advisor places them.
```

## To the advisor

1. Rule S1 to S3; my words for S3 are under topic 6.
2. Clauses 15, 16 and 25, with the words of topic 11, and the other sentences of item 112.
3. The spelling with a schema (`main.date`): I read it as the same construct. If you read item 3's three spellings as a closed list, it needs a word before the commit, because the tree cannot tell it apart.
4. P1 to P3 can run now, before step 1 is on main.
5. The binder's advice to write an explicit cast, which the filter then refuses, exists today for other types and now shows for dates too.

## Files read

- The form, points.md, step 1's form and its two gates.
- In the read-only main: `engine/src/predicate.rs` and `engine/tests/admission_property_campaign.rs`, whole. By symbol or in part: `engine/src/stream.rs`, `pool.rs`, `fixture.rs`; `engine/tests/filter_type_admission.rs`; `kernel/src/skp.rs`, `session_history.rs`; `kernel/tests/skp_projection.rs`; `filterClauses.ts`; `publish.rs` of the shell; `capabilities/`.
- docs/09's section, ADR-019 and ADR-020 (decisions, in part), ADR-021 (decisions and notes, in part), SKP-V0 §7.3 to §7.6, items 43, 45, 46, 111 and 112, the approved text, ADV-2026-12-24-16, and two tester reports in part.
- Library source, from the locked package: the cast, comparison, operator, `BETWEEN` and type-name binders; the type serialiser; the cast rules; `strftime`.

## Not read

- The walkthrough, `QUICKSTART.md`, ADR-023 and the draft for the file's own spelling, except by search.
- Saved-project code beyond the recording.
- `x'…'` in the library's lexer.
- macOS and Linux.
- The architect's report on this form.

## Departures

- One command began by changing folder into the read-only main, against the rule; it changed nothing, and all paths were absolute.
- One extraction of library files named a pattern that does not exist and ended with an error; what I needed was there.
- One search named a wrong file name for docs/09 and was repeated.
- My scripts and the extracted source are in the folder the brief gave.

No call was refused.

---

*Filed by the custodian as it arrived, (31791 bytes, sha256 446f5e2bdcb62248a86e4a1469b62697168ef67e76199e182aac1424f177b62e). The custodian's script finds each of the twenty-one pairs once in the draft; nine places are changed by both gates. The draft is not committed as a form.*
