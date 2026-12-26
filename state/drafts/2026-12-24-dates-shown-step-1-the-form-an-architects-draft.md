DATES SHOWN, STEP 1, THE FORM, A DRAFT: characters about 22,500 (estimated, no counting command was run); claims 5; tests 12, mutations 13; lines that use a date as the refused example 80 in 21 files; product lines about 130, other lines about 995; strings changed 3 (1 of them new); for the advisor 6, for the human 0

=== FORM ===
# A date column is shown as year, month and day in the Feature tab and the Table: preregistration (full form)

*Node `dates-times-and-timestamps-are-neither-shown-nor-filtered`, step 1 of 2. Drafted by the architect at main 764d3ff1354ad0eca5e5a031d9ffe492ab3227ae. Branch: `cut/dates-shown-step-1`. Base for every count: the head of main at the branch's last main-in. Committed before any code; append-only.*

## 0. Disclosure

**Authority.** The human's approval of ADV-2026-12-24-25, 2026-12-24, items 1 and 2 (`state/directives/2026-12-24-the-humans-message-adv-2026-12-24-25-approved.md`; the approved text is in `state/consults/2026-12-24-advisor-draft-adv-2026-12-24-25-for-the-humans-approval-dates-times-and-timestamps-not-the-humans-words.md`). ADV-2026-12-24-16 items 1, 3 and 5. ADV-2026-12-24-19: dates that arrive as a bare whole number belong to another piece.

The two approved items, verbatim:

> 1. Date columns are shown. The Feature tab and the Table show a date as year, month and day, as in `2024-03-15`. Nothing is converted. A date stays out of Colour by and out of every export. ADR-023 gains a dated note that says so, in the advisor's words.

> 2. My sentence that lists the supported types gains dates and nothing else. It reads: "refused: “{column}” has type {arrow_type}, which is not supported for live attribute display. Supported types: UTF-8 text, Boolean, 8/16/32/64-bit integers, Float32, Float64, a dictionary over one of those types, or dates."

**Evidence.** Runs 1 to 5 (`state/consults/2026-12-24-dates-and-times-runs-1-to-5-and-empty-shapes-in-a-real-file-tester-report.md`) and run 6 (`state/consults/2026-12-24-dates-and-times-run-6-the-shells-half-tester-report.md`).

**What a user sees.** Today a column the file marks as a date is named in the Feature tab's line on fields not shown, and the Table leaves it out without a word. After this step both show `2024-03-15`. A missing date reads "No value recorded", as in every other column. A stored day outside the years 1 to 9999 is shown as a sentence, never as a date. A filter on the column is refused with today's words. Colour by does not offer it, and no export carries it.

**Facts, read at the base above or observed in the runs.**
1. One function admits types for display and for the filter: `admit_attribute_type` in `engine/src/attributes.rs`. Its product callers are `type_check` (same file) and `filterable_column_type` (`engine/src/predicate.rs`). Admitting dates there alone would also open the filter.
2. Publishing has a second check of its own, `admit_bundle_format` in `kernel/src/publish/mod.rs`. It names `Float32` and dictionaries and lets everything else through. ADR-017 §4's closed list holds no date.
3. DuckDB hands a date over as Arrow `Date32`, whole days from 1970-01-01. Fourteen stored days, both ends of the 32-bit range among them, came back exactly (run 3a). Day -719162 is 0001-01-01 and day 2932896 is 9999-12-31.
4. The shell's Arrow library gives a `Date32` cell as a number of milliseconds: 19797 gives 1710460800000, and the two ends give 185542587100800000 and -185542587187200000 (run 6). The two ends are whole but beyond JavaScript's safe whole numbers.
5. That number is still exact. 86,400,000 is 1024 × 84,375, and a 32-bit day times 84,375 stays below 2 to the power 48, so each product fits a double without rounding. Dividing by 86,400,000 as `BigInt` gives back the stored day for every 32-bit day.
6. `cellBytes` in `frontends/shell/src/workspace/selection.ts` ends in "otherwise 0", so a new kind of value would be counted as nothing without a word.
7. `attr_row_bytes` in `engine/src/stream.rs` has no arm for dates. Its last arm would charge 8 bytes where a date takes 4.

**Not read.** The library's own source for the milliseconds (run 6 is the witness). macOS and Linux.

## 1. Claims

- **C1.** For every stored day in the years 1 to 9999 the Feature tab and the Table show the same text, `YYYY-MM-DD`, and it is that day in the calendar of today carried back. *Falsified by* one day whose text differs from DuckDB's own text for it, or from the other place.
- **C2.** Nothing is converted. The stored day travels as `Date32` from the file to the shell, the text is made from that number, and a day outside the years 1 to 9999 is never shown as a date. *Falsified by* a stored day that arrives changed, a column emitted as another type, or a date shown for such a day.
- **C3.** A filter that names a date column is refused with today's code and today's text, byte for byte. *Falsified by* any other answer.
- **C4.** A date enters no version-1 bundle and no Colour by. *Falsified by* a bundle written with a date column, or a date column in the Colour by list.
- **C5.** No other type changes: not its admission, its shown text, nor its refusal, apart from the human's sentence of section 2.4 and the list in `detail` (section 2.4). A dictionary over dates stays refused. *Falsified by* a changed assertion about another type.

**Not claimed, and disclosed.**
- Filtering by a date (step 2, close behind), timestamps, times of day, dates that arrive as whole numbers, time zones, speed, other systems.
- Dates before 1582 are written in today's calendar carried back, as DuckDB writes them; no claim is made about the calendar in use then.
- The shell asks for the first 32 columns it can show. In a file with more than 32, a date now takes a place, and a later column that was shown before can drop out.
- Date values add to the attribute bytes a batch holds.
- Until step 2 the `@` list still offers a date column that the filter then refuses, as today.

## 2. The change

### 2.1 Engine
- `admit_attribute_type`: the first arm gains `| D::Date32`. A date is emitted as itself.
- `is_admitted_scalar`: unchanged. It decides a dictionary's value type only.
- New `pub fn not_publishable(column: &str, ty: &DataType) -> EngineError` in `engine/src/attributes.rs`: the `AttributeUnpublishable` value the gate's last arm builds today, moved with its text byte for byte. Three product callers: that last arm, 2.2 and 2.3.
- `attr_row_bytes`: `Date32Array` joins the arm that costs 1 + 4.
- The module's doc and the docs of both functions name dates, and say that the filter and the bundle format keep them out by name.

### 2.2 The filter keeps dates out by name
`filterable_column_type`: after the dictionary exclusion and before the call of the gate, `if matches!(field.data_type(), DataType::Date32)` returns `ColumnNotFilterable` with `reason` = `not_publishable(name, field.data_type()).to_string()`. That is today's reason, byte for byte. Without this arm a user would meet a text that ends in a placeholder mark (`filter_surrogate`).

### 2.3 Publishing keeps dates out by name
`admit_bundle_format`: a `DataType::Date32` arm returns `not_publishable(column, ty)`, today's text. Its doc names dates.

### 2.4 The wire
- **Batch layout:** unchanged, `[id, geometry, ...columns]`, each column nullable. New is only that a column's Arrow type can be `Date32`. `protocol/data-plane/` has an empty diff.
- **`describe`:** no new key. A date column's row keeps `arrow_type` `Date32`, and `projectable` turns from false to true.
- **The literal** moves to the next one free on main at the last main-in. The reason: a shell of the earlier literal would ask for the column and then fail on the whole batch (run 6). The literal and every fixture move in one commit: the three conformance files and their README, the twelve request fixtures, `protocol/skp/tests/fixtures.rs`, the shell's literal and its four tests, and the fixture that names an unsupported future version. `==` stays. No number is named here.
- **Strings:**

| Place | Today | After | Whose words |
|---|---|---|---|
| Display of `ProjectionError::TypeNotAdmitted` | ends "Float32, Float64, or a dictionary over one of those types." | ends "Float32, Float64, a dictionary over one of those types, or dates." | the human's, item 2 above |
| `detail` in `type_check` (wire only, never in the window) | ends "(…, float32, float64, or a dictionary over one of those)" | ends "(…, float32, float64, a dictionary over one of those, or date32)", its mark kept | the advisor's |
| The text for a day outside the years 1 to 9999 | none | `Outside the years 1 to 9999 (stored as day {n}, counted from 1970-01-01)` | the advisor's |

The human's sentence stands in three places, and all three change: the Display, `kernel/tests/skp_projection.rs`, and `protocol/skp/tests/data/v0-error-projection_type_not_admitted.json`. The Display's source comment names ADV-2026-12-24-25 as the authority of its last clause. Two forms under `governance/forms/protocol/` hold the old sentence as records and are not edited.

### 2.5 Shell
All in `frontends/shell/src/attributes/values.ts` unless named.
- `AttributeValue` gains `{ readonly kind: "date"; readonly days: number }`.
- `isReadableAttributeType` also takes `DataType.isDate(type) && type.unit === DateUnit.DAY`.
- `readCell`: for such a type, `days: Number(BigInt(raw as number) / 86_400_000n)`.
- One new function, `dateText(days: number): string`, not exported, called by `displayValue`'s `date` case. Both places already call `displayValue`, so there is one owner of the text. No JavaScript `Date` object is used. With `fl` for `Math.floor`:
  1. `if (days < -719162 || days > 2932896)` return the sentence of 2.4.
  2. `z = days + 719468`; `era = fl(z / 146097)`; `doe = z - era * 146097`.
  3. `yoe = fl((doe - fl(doe / 1460) + fl(doe / 36524) - fl(doe / 146096)) / 365)`.
  4. `doy = doe - (365 * yoe + fl(yoe / 4) - fl(yoe / 100))`; `mp = fl((5 * doy + 2) / 153)`.
  5. `day = doy - fl((153 * mp + 2) / 5) + 1`; `month = mp < 10 ? mp + 3 : mp - 9`; `year = yoe + 400 * era + (month <= 2 ? 1 : 0)`.
  6. The year padded to four digits, month and day to two, joined by `-`.
- A missing value: `ATTRIBUTE_NULL_MARKER`, unchanged.
- `cellBytes` in `frontends/shell/src/workspace/selection.ts`: a date counts 8, and its doc says so.
- Not touched: `unprojectedLine` in `frontends/shell/src/feature/FeatureTab.tsx`, `StylePanel.tsx`, `projection.ts`, the `@` list.

### 2.6 Documents, in the same pull request
- **ADR-023**, a dated note at its end, the advisor's fence. Substance: `Date32` is admitted for display and emitted as itself, which is the next admission §2 names; both places show it as in `2024-03-15`; nothing is lost; a day outside the years 1 to 9999 is shown as a sentence with its stored number; the filter and version-1 bundles refuse a date by name, and Colour by does not offer it; a dictionary over dates, timestamps, times and `Date64` stay refused; one admission function remains.
- **ADR-021**, a dated note at its end, the advisor's fence. Its Note 2026-09-24 takes the filter's types from ADR-023's list, so without a note it would now say that dates can be filtered. Substance: `Date32` is left out by name, as a dictionary is, with no new code, until a later note.
- **`protocol/skp/SKP-V0.md`:** a §8 entry for the literal; §4 item 3's current literal; dated notes in §7.3 (dates left out of the filter by name), §9.3 (`Date32` emitted as `Date32`; a dictionary over dates refused) and §9.5 (publishing refuses a date too).
- **`KNOWN-LIMITATIONS.md`:** the item that ADV-2026-12-24-24 fences on dates, times of day and timestamps, on main by then through pull request 478. Its new words are the advisor's fence. Item 46 stays true and is not touched.
- **`frontends/shell/MANUAL-WALKTHROUGH.md`, Part AC:** AC1's list becomes "`zone`, `area`, `f32`, `i64`, `flag`, `d32` and `text`, in that order"; AC2's line names the covering box column (`bbox`) and no longer `d32`. Answers already given stay as they are.
- **`frontends/shell/e2e/README.md`:** the attributes entry, the same correction.

### 2.7 Boundaries
- **Seam and caller.** File to engine to socket to shell; the consuming side is `readCell`, read for this form. T5 proves the kernel's half over the real socket, T10 the shell's half through the real `decodeBatch`, and run A2 both together.
- **Class (ADR-006):** 1, a pure read.
- **Posture.** (a) `docs/09`: changes nothing. (b) ADR-019 and ADR-020: changes nothing. (c) What the page may call, and `frontends/shell/src-tauri/capabilities/`: changes nothing. Each text was opened for this form.
- **The human's three rules.** No operation is added, so nothing new needs a count beside its button. Scrolling changes nothing. No tool is opened and the map does not move.
- **No code that depends on the operating system.** No new dependency.
- **Order.** Pull request 478 merges first (the limitation item). Under `protocol/`, `two-geo-keys-that-differ-open-on-the-first-and-the-app-says-so` (pull request 481) merges first. The covering branch (`covering-rider-a-row-counted-as-unread-and-shown`, pull request 474) also takes a literal when its shell half is ready; the advisor places it against this step. This branch changes no file under `protocol/` while another piece is at work there.

## 3. Fixtures

- **New:** `write_date_column(path)` in `engine/src/fixture.rs`, built as `write_wide_decimal` is, with its covering box: `id` 1 to 16, `geometry`, `d` (`Date32`), `zone` (text, "a" and "b" in turn). The 16 values of `d`: the 14 stored days of run 3a (32-bit minimum, +1, +2; -719163; -719162; -1; 0; 1; 2932895; 2932896; 2932897; maximum -2, -1, maximum), then 19797, then a missing value. Seven are inside the years 1 to 9999, eight outside, one missing.
- **New ignored generator** `generate_the_date_column_fixture` in `kernel/tests/manual_walkthrough_fixtures.rs`, beside the others: it writes `date-column.parquet` for run A2.
- **Unchanged:** the bytes of every existing fixture file, the multitype file with `d32` among them.

### 3.1 The refused column that takes the date's place
`Decimal128(10, 2)`. ADR-023 §2 refuses decimals for a lasting reason, while timestamps are planned; and `write_wide_decimal(…, Plain, 10, 2)` already writes such a file, with the column `d`.

### 3.2 The 80 lines in 21 files
Counted case-insensitively for `d32` and `date32` outside `state/`, `governance/` and `spikes/`, false hits removed.

| Group | Where (lines) | What happens |
|---|---|---|
| Stays, still true | dictionary over dates in `engine/src/attributes.rs` and `kernel/src/publish/mod.rs` (2); `engine/src/identity.rs` (1); `engine/tests/admission_property_campaign.rs` (2); `renderer/tests/style_agreement.rs` (1) and its `style-agreement.json` (1); `StylePanel.test.tsx` (1); the filter's refusal in `kernel/tests/skp_projection.rs` (5); the corpus manifest (6); ADR-023 (1); the column itself in `engine/src/fixture.rs` | no edit |
| Moves to the refused decimal | the plain-date entries of `engine/src/attributes.rs`; three refusal tests of `kernel/tests/skp_projection.rs`; the wire error fixture (4); shell mocks: `App.attributes.test.tsx` (2), `App.nameInFile.test.tsx` (4), `App.table.test.tsx` (1), `projection.test.ts` (3), `FeatureTab.test.tsx` (2) | same assertion, another column |
| Turns round: now shown | `e2e/attributes.mjs` (4), its README (1), the walkthrough (1), the oracle in `manual_walkthrough_fixtures.rs` (2), the doc of `date32_for` in `engine/src/fixture.rs` | asserts the date's text; "not shown" is asserted on `bbox` |

Per test, for the second group:
- `engine/src/attributes.rs`: in `the_live_admissible_set_…` and `every_type_still_refused_is_refused_by_the_gate` the plain `Date32` entry leaves the refused list, where `Decimal128(10, 2)` stands or is added. `native_schema`'s `d32` becomes `dec`. The tests that use it as the refused column name `dec`.
- `kernel/tests/skp_projection.rs`: `every_projection_refusal_is_synchronous_typed_and_pre_mint`, `every_projection_refusal_matches_its_committed_error_fixture_shape` and `every_live_projection_refusal_equals_its_committed_error_fixture` open a decimal file on a handle of its own for the "type not admitted" case, as the first one's eighth case already does. The wire fixture then reads `d`, `Decimal128(10, 2)`.
- The shell mocks use a column `dec` of `Decimal128(10, 2)`, not projectable.

## 4. Tests and mutations

New tests. Each is red on the base unless marked "guard".

| # | Test | File |
|---|---|---|
| T1 | `a_date_is_admitted_as_itself_and_a_dictionary_over_dates_is_not` | `engine/src/attributes.rs` |
| T2 | `a_date_column_stays_out_of_the_filter_namespace_with_todays_text` (guard) | `engine/src/predicate.rs` |
| T3 | `a_date_value_is_costed_at_four_bytes` | `engine/src/stream.rs` |
| T4 | `a_date_column_streams_as_date32_with_the_stored_days` | `engine/tests/live_projection.rs` |
| T5 | `a_date_column_crosses_the_seam_with_its_stored_days` | `kernel/tests/skp_projection.rs` |
| T6 | `publish_refuses_a_date_column_at_preflight_with_todays_text` (guard) | `kernel/tests/skp_projection.rs` |
| T7 | `admit_bundle_format_refuses_a_date_column_with_todays_text` | `kernel/src/publish/mod.rs` |
| T8 | `a date's text is made from its stored day, before and after 1970` | `frontends/shell/src/attributes/values.test.ts` |
| T9 | `a day outside the years 1 to 9999 shows the sentence and never a date` | the same |
| T10 | `a date reads through the real decode as its stored day, a missing one as the marker` | the same |
| T11 | `the Feature tab and the Table show a date as the same text` | new: `frontends/shell/src/attributes/datesShown.test.tsx` |
| T12 | `a date counts eight bytes in a captured row` | `frontends/shell/src/workspace/selection.test.ts` |

What they assert:
- **T2, T6, T7:** the whole text, written out in the test and not built from `not_publishable`. T6 also: the destination is not written.
- **T4:** the 16 values against the fixture's constants; for the seven inside the years also DuckDB's `CAST(d AS VARCHAR)`; the schema `[id, geometry, d]`, `Date32`, nullable; the file's hash before and after.
- **T5:** `describe` says `projectable` true and `arrow_type` `Date32`; `viewport_query` with `["d"]` over the real socket; the decoded days equal the constants.
- **T8, through `displayValue`:** 0 is 1970-01-01; -1 is 1969-12-31; 19797 is 2024-03-15; 19782 is 2024-02-29; 11016 is 2000-02-29; -25509 is 1900-02-28; -25508 is 1900-03-01; -135081 is 1600-02-29; -719162 is 0001-01-01; 2932896 is 9999-12-31.
- **T9:** the eight days outside, each with its exact number in the sentence.
- **T10:** all 16 values through the real `decodeBatch` and `readRow`, raw days written by a new kind `date32` in `frontends/shell/src/testUtils/attributeBatchIpc.ts`.
- **T11:** the real `FeatureTab` and `TableTab`, with only the SKP client, the two streaming clients and the log replaced, as run 6's test file does; three rows: 2024-03-15, 1969-12-31, missing.

Mutations. Each is made once, its red test seen, and undone. The comment beside the test says `// RECORDED MUTATION (M<n>, this form, section 4): …` and, once run, `// OBSERVED AT <commit> …`. A `verify-mutation` run is never called an observation.

| # | Exact change | Red |
|---|---|---|
| M1 | remove `\| D::Date32` from the first arm of `admit_attribute_type` | T1, T4, T5 |
| M2 | add `\| D::Date32` to `is_admitted_scalar` | T1 |
| M3 | remove the `Date32` block from `filterable_column_type` | T2, and `a_filter_refusal_for_a_still_refused_type_keeps_todays_reason_byte_for_byte` |
| M4 | remove the `Date32Array` test from the 4-byte arm of `attr_row_bytes` | T3 |
| M5 | remove the `Date32` arm from `admit_bundle_format` | T6, T7 |
| M6 | put the old ending back in the Display of `TypeNotAdmitted` | `every_live_projection_refusal_equals_its_committed_error_fixture` |
| M7 | `z = Math.abs(days) + 719468` | T8, from its days before 1970 (-1 reads 1970-01-02) |
| M8 | remove `+ fl(doe / 36524)` | T8 (-25508 reads 1900-02-29) |
| M9 | remove step 1 of `dateText` | T9 |
| M10 | `readCell`: `days: raw as number` | T10, T11 |
| M11 | remove the date clause from `isReadableAttributeType` | T10, T11 |
| M12 | `displayValue`'s `date` case returns `String(value.days)` | T8, T9, T11 |
| M13 | remove the `date` branch from `cellBytes` | T12 |

## 5. Runs, predictions and stops

- **R0, on the base with the new tests alone:** T2 and T6 green, the others red (a test that does not compile on the base counts as red and is named so).
- **R1, at the head:** the suites of the engine, the kernel, the protocol, the renderer and the shell, type check, lint and formatting: green.
- **R2:** the thirteen mutations.
- **R3, the app, at the final head, by the tester,** through the end-to-end suites' own launch:

| Run | File | Steps | Seen |
|---|---|---|---|
| A1 | `attributes-multitype.parquet` | `e2e/attributes.mjs` as changed: open, click a feature, read the Feature tab | `d32` stands between `flag` and `text` and equals DuckDB's text; the line on fields not shown names `bbox` and not `d32` |
| A2 | `date-column.parquet` | click the features with 19797, -1, the missing value and both ends; open the Table; open Colour by; type `@`; apply `d > 0` | `2024-03-15`; `1969-12-31`; "No value recorded"; the sentence with 2147483647 and with -2147483648; the Table the same five; Colour by lists `zone` and not `d`; `@` lists `d`; the filter refused with today's words |

A2 is driven by an untracked script; its text goes into the tester's report.

**Predictions.** Every existing filter assertion passes unedited. No existing fixture file changes a byte. The shell needs no change outside the two product files of 2.5 and the literal.

**Declared unchanged.** `protocol/data-plane/`, `FeatureTab.tsx`, `TableTab.tsx`, `decodeBatch.ts`, `StylePanel.tsx`, `projection.ts`, `docs/09`, ADR-017, `capabilities/`, `release/v0.2`.

**Stops, to the advisor.**
1. A stored day arrives changed anywhere (C2).
2. A filter's refusal of a date differs by a byte.
3. The Arrow library in use gives something other than run 6's milliseconds.
4. A product place not named in section 2 needs an edit, or a test outside 3.2 fails.
5. A hard stop of section 7.
6. The advisor's words for 2.4 or 2.6 are missing when the worker reaches them. No stand-in text is written.

**Falsified as a whole** if stop 1 stands: the step is then not built.

## 6. Instruments

The repository's own test runners; DuckDB's cast text, a second witness that does not share `dateText`'s code; the end-to-end suites' launch. No timed run and no performance claim.

## 7. Ceilings

Added plus removed, by `git diff --numstat <base> HEAD`. An overrun is class 8; this table is never edited to match.

| Part | Estimate | Ceiling |
|---|---|---|
| Product: `attributes.rs` 45, `predicate.rs` 14, `stream.rs` 4, `publish/mod.rs` 18, `values.ts` 45, `selection.ts` 4 | 130 | 170 |
| Tests and fixtures: `attributes.rs` 70, `predicate.rs` 25, `stream.rs` 10, `publish/mod.rs` 20, `fixture.rs` 60, `live_projection.rs` 60, `skp_projection.rs` 120, `manual_walkthrough_fixtures.rs` 25, `values.test.ts` 70, `datesShown.test.tsx` 90, `selection.test.ts` 12, `attributeBatchIpc.ts` 10, five shell mocks 40, `attributes.mjs` 15, the wire error fixture 8 | 635 | 800 |
| Documents: ADR-023, ADR-021, `SKP-V0.md`, `KNOWN-LIMITATIONS.md`, the walkthrough, the e2e README | 90 | 130 |
| The literal, mechanical (131 lines in 25 files name it or its successor at this form's head) | 270 | 350 |

Hard stops: product 200, tests and fixtures 1,000, or a seventh product file apart from the literal's own.

## 8. Block on sight

Items 1 to 4 are ADV-2026-12-24-16 item 5, verbatim; what proves each stands after it.

1. "a date never enters a version-1 bundle: the arm in the publish path is in the same step;" (2.3; T6, T7, M5)
2. "no placeholder text reaches the window: dates are excluded by name from the filter until step 2, and today's sentence stays byte for byte;" (2.2; T2, M3)
3. "the Feature tab's sentence on fields not shown is not touched;" (`FeatureTab.tsx` has an empty diff)
4. "the text is made from whole-number arithmetic in the one function both places use, with its own test for days before 1970." (2.5; T8, T11, M7)
5. A JavaScript `Date` object, a locale or a time zone anywhere in the making of the text.
6. A date column cast, widened or sent as text or as a whole number.
7. A dictionary over dates admitted.
8. A byte of the human's sentence that differs from item 2 of section 0.
9. The literal in one commit and a fixture of it in another, or a number taken that is not the next one free on main.
10. A test of 3.2 that lost its assertion in place of changing its column.
11. A change to `release/v0.2`, or words for a user that the advisor or the human has not given.

## 9. Order and gates

1. Both form gates (AUTONOMY §21a: the wire and two ADRs), then the advisor's fences for 2.4 and 2.6, then this form's one commit, together with the node's gate line.
2. The worker starts when pull request 478 and the pieces ahead under `protocol/` are on main, and takes main in first.
3. Commits: tests and fixture; engine, filter and publish path together; the literal with every fixture; shell; documents.
4. R1 and R2; both build gates; repairs; the last main-in; R3 at the final head; the pull request.
5. Step 2, the filter, follows close behind on a form of its own. It replaces 2.2's exclusion, T2 and M3.

**For the gates to answer.** Architect: does one admission function remain, and do the two ADR notes say only what the code does? Reviewer: did any test of 3.2 lose what it guards?

## 10. Amendments

Append-only, classes 1 to 9 of `docs/PREREGISTRATION-TEMPLATE.md`. Opens empty.
=== END OF FORM ===

## Points for the advisor (each with my recommendation)

1. **The ADR-023 note's words.** The substance is in the form, 2.6. Recommended text:
   > 1. A column of Arrow type `Date32` is admitted for display and emitted as `Date32`; it is the next admission that section 2 names. The Feature tab and the Table show it as year, month and day, as in `2024-03-15`, made from the stored day. A stored day outside the years 1 to 9999 is shown as a sentence that holds its number, never as a date.
   > 2. A date stays out of the filter, out of Colour by and out of every export. The filter and the bundle check each refuse it by name. The admission function stays one.
   > 3. `Date64`, timestamps, times of day, intervals and durations stay refused, and so does a dictionary over dates.

2. **A dated note for ADR-021: yes.** Its Note 2026-09-24 takes the filter's types from ADR-023's list, so it would become untrue on the day dates are admitted. Recommended text:
   > ADR-023 now admits `Date32` for display. The filter does not follow it: a `Date32` column is left out of the filter's columns by name, as a dictionary-encoded column is, and is refused with the code and the text it had before. No new code. A later note says when dates can be filtered.

3. **The sentence for a day outside the years 1 to 9999.** Recommended: `Outside the years 1 to 9999 (stored as day {n}, counted from 1970-01-01)`. It keeps the stored number visible, so nothing is lost. A file reaches it by ordinary use, because DuckDB stores "infinity" as such a day. I recommend that you rule it and that the human sees it at the next sitting. The build does not start without it.

4. **The list in the wire field `detail`.** Recommended: add dates in the same shape, mark kept. Left alone, the list would be untrue. The app asks only for columns it can show, so this text does not reach the window.

5. **The limitation item on dates, times and timestamps (112 in your fence), the walkthrough and SKP-V0.** After this step these parts are untrue for a date: the title, the first paragraph, the sentences on the Feature tab and the Table, the advice to have the file written again, "What is lost is that it is a date.", the paragraph that begins "Confirmed 2026-12-24 by two runs", and two clauses of the source comment (one list for display and for filters; `projectable` false). Its filter refusals, its Colour by sentence and its `@` sentence stay true. Recommended words:
   - Title: "The values of a column that a file marks in Parquet's own way as times of day or timestamps are not shown, and a filter that names such a column, or a date column, is refused."
   - First paragraph: "The app shows and filters columns of text, whole numbers, floating-point numbers and true-or-false values. It shows a column that the file marks as a date, as year, month and day, and does not filter by it. A day outside the years 1 to 9999 is shown as a sentence with its stored number. A column marked as a time of day or a timestamp (with or without a time zone, or in the old 96-bit form) is neither shown nor filtered."
   - The sentences on the Feature tab and the Table: "the marked column" becomes "a time or timestamp column".
   - The advice: for a date, it is needed only to filter by it; for a time or timestamp, it stays as it is.
   - The confirmed paragraph: keep it for times and timestamps. The date part cites R3 of this form once that has run.
   - Clause check for the date sentences: shown, T5, T10 and T11; the sentence, T9; not filtered, T2.
   - The walkthrough's words are in the form, 2.6. The three dated notes for SKP-V0 say what 2.6 says of each, and the worker writes them unless you fence them.
   - Item 46 is not changed here. Its last sentence stays true, and its approved replacement (approval item 5) needs its own piece named.

6. **The order under `protocol/`.** Pull request 481 goes first. The covering branch (pull request 474) takes the next free literal when its shell half is ready, and ADV-2026-12-23-40 does not place it against this step. Recommended: this step goes first unless that shell half is already at its gates when 481 merges, because step 1 is small and the human has approved it.

**For the human:** nothing beyond the approval, unless you send point 3 on.

## Files read, at main 764d3ff1 unless named

- **Rulings and papers, whole:** ADV-2026-12-24-16, -19, -24, and the approved text of -25; the paper on dates, times and timestamps; the paper on the changed words and the notes' substance; the report on runs 1 to 5; the run 6 report and its test file.
- **ADRs and documents:** ADR-019, ADR-020 and ADR-021 whole; ADR-023 whole; ADR-017 §4; `docs/09` whole; the preregistration template; AUTONOMY sections 21 to 22; the model form; SKP-V0 sections 4, 7.3, 8 (its last entries) and 9; the walkthrough's Part AC; `capabilities/default.json`.
- **Code:** the symbols the form names in the engine, the kernel, the protocol tests and the shell.
- **PLAN.yaml:** by search and by the nodes named.

**Not read:**
- The record of the human's approval message. It is not on main at this head; the form cites its path from the session's git status and the brief's word that the approval was given.
- The branches of pull requests 474, 478 and 481. The limitation item was read in its fence.
- The Arrow library's source.
- The line on `d32` in the e2e README, seen by search only.

## Departures

- No command was run, so the form's length is an estimate, and the line counts are my own counts from searches. The custodian can check the length against the limit of 24,000.
- The count of lines that use a date is 80 in 21 files, against the paper's 98 in 25.
- The estimate for tests is 635 lines, against the paper's 260. Mine counts added plus removed, the new fixture writer, and the edits that move the refused column.
- The posture point in the form cites texts I opened; it claims no run.
- One read used a guessed file name for ADR-021 and found no file. The right one was found by search and read whole.
- Several searches showed "Omitted long matching line" or too much output, and most were repeated in a narrower form. The last search for `attr_row_bytes` and `admit_bundle_format` was not repeated: both functions had been read earlier at this head. No saved copy of an output was opened.

REPORT PATH: state/drafts/2026-12-24-dates-shown-step-1-the-form-an-architects-draft.md

No call was refused.

---

*Filed by the custodian as it arrived, (32279 bytes, sha256 6c568f7aeaa534395a08d34441e506371eb68a066c82f84aaf781e66bc2b1ca9). The form in it holds 25,468 characters by the custodian's count, above the 24,000 the brief gave; it goes to both form gates as it stands. The custodian ran the arithmetic of its section 2.5 over every day of the years 1 to 9999 against an independent calendar: 3,652,059 days, none different. No form is committed by this record.*
