# A date column is shown as year, month and day in the Feature tab and the Table: preregistration (full form)

*Node `dates-times-and-timestamps-are-neither-shown-nor-filtered`, step 1 of 2. Drafted by the architect at main 764d3ff1354ad0eca5e5a031d9ffe492ab3227ae. Branch: `cut/dates-shown-step-1`. Base for every count: the head of main at the branch's last main-in. Committed before any code; append-only.*

## 0. Disclosure

**Authority.** The human's approval of ADV-2026-12-24-25, 2026-12-24, items 1 and 2 (`state/directives/2026-12-24-the-humans-message-adv-2026-12-24-25-approved.md`; the approved text is in `state/consults/2026-12-24-advisor-draft-adv-2026-12-24-25-for-the-humans-approval-dates-times-and-timestamps-not-the-humans-words.md`). ADV-2026-12-24-16 items 1, 3 and 5. ADV-2026-12-24-19: dates that arrive as a bare whole number belong to another piece.

**Gates and ruling.** Both form gates read the draft before its commit: `state/consults/gates/2026-12-24-dates-shown-step-1-form-gate-architect.md` and `state/consults/gates/2026-12-24-dates-shown-step-1-form-gate-reviewer.md`, each PASS WITH NOTES. ADV-2026-12-24-37 (`state/directives/2026-12-24-advisor-ruling-adv-2026-12-24-37-dates-shown-step-1-the-one-ruling-after-both-form-gates.md`) takes all of their pairs and fences the texts of ADR-023, ADR-021, the sentence for a day outside the years 1 to 9999, and limitation item 112. Every text of the ruling goes in byte for byte, by script, from the ruling's file.

The two approved items, verbatim:

> 1. Date columns are shown. The Feature tab and the Table show a date as year, month and day, as in `2024-03-15`. Nothing is converted. A date stays out of Colour by and out of every export. ADR-023 gains a dated note that says so, in the advisor's words.

> 2. My sentence that lists the supported types gains dates and nothing else. It reads: "refused: “{column}” has type {arrow_type}, which is not supported for live attribute display. Supported types: UTF-8 text, Boolean, 8/16/32/64-bit integers, Float32, Float64, a dictionary over one of those types, or dates."

**Evidence.** Runs 1 to 5 (`state/consults/2026-12-24-dates-and-times-runs-1-to-5-and-empty-shapes-in-a-real-file-tester-report.md`) and run 6 (`state/consults/2026-12-24-dates-and-times-run-6-the-shells-half-tester-report.md`).

**What a user sees.** Today a column the file marks as a date is named in the Feature tab's line on fields not shown, and the Table leaves it out without a word. After this step both show `2024-03-15`. A missing date reads "No value recorded", as in every other column. A stored day outside the years 1 to 9999 is shown as a sentence, never as a date. A filter on the column is refused with today's words. Colour by does not offer it, and no export carries it.

**Facts, read at the base above or observed in the runs.**
1. One function admits types for display and for the filter: `admit_attribute_type` in `engine/src/attributes.rs`. Its product callers are `type_check` (same file) and `filterable_column_type` (`engine/src/predicate.rs`). Admitting dates there alone would not open the filter, because `duckdb_type_name` has no name for the type, but it would change the refusal to a text that ends in a placeholder mark (2.2).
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
- **C4.** A date enters no version-1 bundle and no Colour by. *Falsified by* a bundle written with a date column, or a date column in the Colour by list. The Colour by half needs no new test: `StylePanel.test.tsx` and `renderer/tests/style_agreement.rs` already hold a `Date32` case, and run A2 sees it in the app.
- **C5.** No other type changes: not its admission, its shown text, nor its refusal, apart from the human's sentence of section 2.4 and the list in `detail` (section 2.4). A dictionary over dates stays refused. *Falsified by* a changed assertion about another type.

**Not claimed, and disclosed.**
- Filtering by a date (step 2, close behind), timestamps, times of day, dates that arrive as whole numbers, time zones, speed, other systems.
- Dates before 1582 are written in today's calendar carried back, as DuckDB writes them; no claim is made about the calendar in use then.
- The shell asks for the first 32 columns it can show. In a file with more than 32, a date now takes a place, and a later column that was shown before can drop out. If that is a text column, Colour by no longer offers it either, and a project saved with that colouring opens with the notice that Colour by was not restored.
- Date values add to the attribute bytes a batch holds.
- The years 1 to 9999 are a limit of this form for what is shown as a date. Item 1 of the approved text states no range. Some days outside it are real days, such as 10000-01-01.
- The Table cuts a text that is wider than its cell. The sentence for a day outside those years is whole in the Feature tab and can be cut in the Table.
- Until step 2 the `@` list still offers a date column that the filter then refuses, as today.

## 2. The change

### 2.1 Engine
- `admit_attribute_type`: the first arm gains `| D::Date32`. A date is emitted as itself.
- `is_admitted_scalar`: unchanged. It decides a dictionary's value type only.
- New `pub fn not_publishable(column: &str, ty: &DataType) -> EngineError` in `engine/src/attributes.rs`: the `AttributeUnpublishable` value the gate's last arm builds today, moved with its text byte for byte. Four product callers: that last arm; the last arm of `From<ProjectionError> for EngineError` in the same file, which holds a second copy of the same text and is where publishing refuses a date today; 2.2; and 2.3. After this step the text stands once in the product code.
- `attr_row_bytes`: `Date32Array` joins the arm that costs 1 + 4.
- The module's doc and the docs of both functions name dates, and say that the filter and the bundle format keep them out by name. The three sentences there on dictionaries (the module's doc, the comment on the dictionary arm, the doc of `is_admitted_scalar`) gain the exception: a dictionary over dates is refused although dates are admitted. Comments that list the shown types, or say that only `Float32` and dictionaries are shown and not published, are brought current where they stand: in `engine/src/predicate.rs`, `values.ts`, and the comment on `projectable` in `kernel/src/skp.rs` and in the shell's `types.ts`. A file touched in comments alone is not a product file in the sense of section 7's hard stop.

### 2.2 The filter keeps dates out by name
`filterable_column_type`: after the dictionary exclusion and before the call of the gate, `if matches!(field.data_type(), DataType::Date32)` returns `ColumnNotFilterable` with `reason` = `not_publishable(name, field.data_type()).to_string()`. That is today's reason, byte for byte. Without this arm a user would meet a text that ends in a placeholder mark (`filter_surrogate`).

### 2.3 Publishing keeps dates out by name
`admit_bundle_format`: a `DataType::Date32` arm returns `Err(PublishError::Engine(not_publishable(column, ty)))`, today's text. Its doc names dates. The check runs after the shared admission, so a list of several refused columns can name another of them first than it does today. The app cannot send such a list: `style_attributes` sends at most the one column a style matches on.

### 2.4 The wire
- **Batch layout:** unchanged, `[id, geometry, ...columns]`, each column nullable. New is only that a column's Arrow type can be `Date32`. `protocol/data-plane/` has an empty diff.
- **`describe`:** no new key. A date column's row keeps `arrow_type` `Date32`, and `projectable` turns from false to true.
- **Other clients:** none meets a date. No MCP adapter exists in the code, and the bundle viewer is not a client of this protocol. A shell of an earlier literal is refused at its first call as an unsupported version.
- **The literal** moves to the next one free on main at the last main-in. The reason: a shell of the earlier literal would ask for the column and then fail on the whole batch (run 6). The literal and every fixture move in one commit: the three conformance files and their README, the twelve request fixtures, `protocol/skp/tests/fixtures.rs`, the shell's literal and its four tests, and the fixture that names an unsupported future version. `==` stays. No number is named here.
- **Strings:**

| Place | Today | After | Whose words |
|---|---|---|---|
| Display of `ProjectionError::TypeNotAdmitted` | ends "Float32, Float64, or a dictionary over one of those types." | ends "Float32, Float64, a dictionary over one of those types, or dates." | the human's, item 2 above |
| `detail` in `type_check` (wire only, never in the window) | ends "(…, float32, float64, or a dictionary over one of those)" | ends "(…, float32, float64, a dictionary over one of those, or date32)", its mark kept | the advisor's |
| The text for a day outside the years 1 to 9999 | none | `Day {n}, outside the years 1 to 9999 (counted from 1970-01-01)` | the advisor's, ADV-2026-12-24-37 item 5 |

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
- **ADR-023**, a dated note at its end, the advisor's fence in ADV-2026-12-24-37 item 2, under a heading and an authority line in the pattern of the note of 2026-12-23, with the date of the commit. The authority line names the human's approval of ADV-2026-12-24-25, items 1 and 2, and that ruling for the words. No line above it is edited. Substance: `Date32` is admitted for display and emitted as itself, which is the next admission §2 names; both places show it as in `2024-03-15`; nothing is converted and nothing is lost; a day outside the years 1 to 9999 is shown as a sentence with its stored number; the filter and version-1 bundles refuse a date by name, and Colour by does not offer it; timestamps, times and `Date64` stay refused; a dictionary over dates stays refused too, as an exception to §2's rule that a dictionary follows its value type; §2's lines that refuse dates, and its clarification of 2026-09-24 on what the bundle check refuses, are read with the note; one admission function remains, and a later admission has to be considered by name in the filter and in the bundle check.
- **ADR-021**, a dated note at its end, the advisor's fence in ADV-2026-12-24-37 item 4, in the pattern of that ADR's note of 2026-11-23. Its Note 2026-09-24 takes the filter's types from ADR-023's list, so without a note it would now say that dates can be filtered. Substance: `Date32` is left out by name, as a dictionary is, with no new code, until a later note.
- **`protocol/skp/SKP-V0.md`:** a §8 entry for the literal; §4 item 3's current literal; dated notes in §7.3 (dates left out of the filter by name), §9.3 (`Date32` emitted as `Date32`; a dictionary over dates refused, as an exception to that section's rule) and §9.5 (publishing refuses a date too).
- **`KNOWN-LIMITATIONS.md`:** the item that ADV-2026-12-24-24 fences on dates, times of day and timestamps, on main by then through pull request 478. Its new words are the advisor's fence in ADV-2026-12-24-37 item 7, whole, with its source comment; the paragraph that begins "Confirmed 2026-12-24" gains one sentence after run R3, fenced after the build gates. This step does not change whether item 46 is true: its last sentence is already untrue in one case, as item 5 of the approved text says. The approved replacement goes in with this piece, as a commit of its own, by script from the approved draft; no other byte of item 46 changes (ADV-2026-12-24-37 item 8).
- **`frontends/shell/MANUAL-WALKTHROUGH.md`, Part AC:** AC1's list becomes "`zone`, `area`, `f32`, `i64`, `flag`, `d32` and `text`, in that order"; AC2's line names the covering box column (`bbox`) and no longer `d32`. Answers already given stay as they are.
- **`frontends/shell/e2e/README.md`:** the attributes entry, the same correction.
- **`engine/README.md`:** its paragraph "Attributes" lists the admissible types and says that only `Float32` and dictionaries are refused by publishing alone; both gain dates.

### 2.7 Boundaries
- **Seam and caller.** File to engine to socket to shell; the consuming side is `readCell`, read for this form. T5 proves the kernel's half over the real socket, T10 the shell's half through the real `decodeBatch`, and run A2 both together.
- **Class (ADR-006):** 1, a pure read.
- **Posture.** (a) `docs/09`: changes nothing. (b) ADR-019 and ADR-020: changes nothing. (c) What the page may call, and `frontends/shell/src-tauri/capabilities/`: changes nothing. Each text was opened for this form.
- **The human's three rules.** No operation is added, so nothing new needs a count beside its button. Scrolling changes nothing. No tool is opened and the map does not move.
- **No code that depends on the operating system.** No new dependency.
- **Order.** Pull request 478 merges first (the limitation item). Under `protocol/`, `two-geo-keys-that-differ-open-on-the-first-and-the-app-says-so` (pull request 481) merges first. The covering branch (`covering-rider-a-row-counted-as-unread-and-shown`, pull request 474) also takes a literal when its shell half is ready; this step merges before it, unless that branch's shell half is already at its gates when pull request 481 merges (ADV-2026-12-24-37 item 10). This branch changes no file under `protocol/` while another piece is at work there.

## 3. Fixtures

- **New:** `write_date_column(path)` in `engine/src/fixture.rs`, built as `write_wide_decimal` is, with its covering box: `id` 1 to 16, `geometry`, `d` (`Date32`), `zone` (text, "a" and "b" in turn). The 16 values of `d`: the 14 stored days of run 3a (32-bit minimum, +1, +2; -719163; -719162; -1; 0; 1; 2932895; 2932896; 2932897; maximum -2, -1, maximum), then 19797, then a missing value. Seven are inside the years 1 to 9999, eight outside, one missing.
- **New ignored generator** `generate_the_date_column_fixture` in `kernel/tests/manual_walkthrough_fixtures.rs`, beside the others: it writes `date-column.parquet` for run A2.
- **Unchanged:** the bytes of every existing fixture file, the multitype file with `d32` among them.

### 3.1 The refused column that takes the date's place
`Decimal128(10, 2)`. ADR-023 §2 refuses decimals for a lasting reason, while timestamps are planned; and `write_wide_decimal(…, Plain, 10, 2)` already writes such a file, with the column `d`.

### 3.2 The 80 lines in 21 files
Counted case-insensitively for `d32` and `date32` outside `state/`, `governance/`, `site/` and `spikes/`, false hits removed.

| Group | Where (lines) | What happens |
|---|---|---|
| Stays, still true | dictionary over dates in `engine/src/attributes.rs` and `kernel/src/publish/mod.rs` (2); `engine/src/identity.rs` (1); `engine/tests/admission_property_campaign.rs` (2); `renderer/tests/style_agreement.rs` (1) and its `style-agreement.json` (1); `StylePanel.test.tsx` (1); `App.nameInFile.test.tsx` (4); the filter's refusal in `kernel/tests/skp_projection.rs` (6, its comment apart, see below); the corpus manifest (6); ADR-023 (1); the column itself in `engine/src/fixture.rs` | no edit |
| Moves to the refused decimal | the plain-date entries of `engine/src/attributes.rs`; three refusal tests of `kernel/tests/skp_projection.rs` (6); the wire error fixture (4); shell mocks: `App.attributes.test.tsx` (2), `App.table.test.tsx` (1), `projection.test.ts` (3), `FeatureTab.test.tsx` (2) | same assertion, another column |
| Turns round: now shown | `e2e/attributes.mjs` (4), its README (1), the walkthrough (1), the oracle in `manual_walkthrough_fixtures.rs` (2), the doc of `date32_for` in `engine/src/fixture.rs` | asserts the date's text; "not shown" is asserted on `bbox` |

Per test, for the second group:
- `engine/src/attributes.rs`: in `the_live_admissible_set_…` and `every_type_still_refused_is_refused_by_the_gate` the plain `Date32` entry leaves the refused list, where `Decimal128(10, 2)` stands or is added. `native_schema`'s `d32` becomes `dec`. The tests that use it as the refused column name `dec`.
- `kernel/tests/skp_projection.rs`: `every_projection_refusal_is_synchronous_typed_and_pre_mint`, `every_projection_refusal_matches_its_committed_error_fixture_shape` and `every_live_projection_refusal_equals_its_committed_error_fixture` open a decimal file on a handle of its own for the "type not admitted" case, as the first one's eighth case already does. The wire fixture then reads `d`, `Decimal128(10, 2)`.
- The four shell mocks that move use a column `dec` of `Decimal128(10, 2)`, not projectable.
- `App.nameInFile.test.tsx` is not edited. Three of its four lines stand in a block that says it is byte-copied from a recorded capture of an earlier head, with its size and sha256; a changed name would make that untrue. Its reply is a mock that says `projectable` false by itself, so nothing in it fails.
- `a_filter_refusal_for_a_still_refused_type_keeps_todays_reason_byte_for_byte` keeps every line of its code. Its comment gains a dated line: from this step on 2.2's arm refuses the date, so the mutation recorded there no longer turns it red and M3 does. The gate's last arm stays guarded on the filter's path, whole text, by `assert_filters_refused` in `engine/tests/wide_decimal_set_aside.rs`.
- `from_projection_error_renders_a_dictionary_sources_own_text_and_the_final_arm_otherwise` in `engine/src/attributes.rs` builds its refusal over a plain `Date32`, which no path makes any more: it takes `Decimal128(10, 2)`, same assertion.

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
- **T2, T6, T7:** the whole text, written out in the test and not built from `not_publishable`. T6 also: the destination is not written. T7 also: of a written-out list of every plain type `admit_attribute_type` admits, and one dictionary, `admit_bundle_format` lets through exactly the types of ADR-017 §4's closed list. Its last arm lets through what it does not name, so a later admission must add its type to this list.
- **T4:** the 16 values against the fixture's constants; for the seven inside the years also DuckDB's `CAST(d AS VARCHAR)`; the schema `[id, geometry, d]`, `Date32`, nullable; the file's hash before and after.
- **T5:** `describe` says `projectable` true and `arrow_type` `Date32`; `viewport_query` with `["d"]` over the real socket; the decoded days equal the constants.
- **T8, through `displayValue`:** 0 is 1970-01-01; -1 is 1969-12-31; 19797 is 2024-03-15; 19782 is 2024-02-29; 11016 is 2000-02-29; -25509 is 1900-02-28; -25508 is 1900-03-01; -135081 is 1600-02-29; -719162 is 0001-01-01; 2932896 is 9999-12-31; and five that catch a constant or a rounding wrong by one: 30 is 1970-01-31; 58 is 1970-02-28; 59 is 1970-03-01; 181 is 1970-07-01; 11017 is 2000-03-01.
- **T9:** the eight days outside, each with its exact number in the sentence.
- **T10:** all 16 values through the real `decodeBatch` and `readRow`, raw days written by a new kind `date32` in `frontends/shell/src/testUtils/attributeBatchIpc.ts`.
- **T11:** the real `FeatureTab` and `TableTab`, with only the SKP client, the two streaming clients and the log replaced, as run 6's test file does; three rows: 2024-03-15, 1969-12-31, missing.

Mutations. Each is made once, its red test seen, and undone. The comment beside the test says `// RECORDED MUTATION (M<n>, this form, section 4): …` and, once run, `// OBSERVED AT <commit> …`. A `verify-mutation` run is never called an observation. Under M1 (T4, T5) and M11 (T10, T11) the test goes red on the refusal or on the error that the decode throws, before its comparison; the observation says so. The column "Red" names the tests that must be red; others may be.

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

A2 is driven by an untracked script; its text goes into the tester's report. Before R3 the two files and A1's oracle are written again at the final head by their ignored generators, and the hash of each is recorded; an oracle written before this step has no `d32`.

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
| Tests and fixtures: `attributes.rs` 80, `predicate.rs` 25, `stream.rs` 12, `publish/mod.rs` 25, `fixture.rs` 95, `live_projection.rs` 75, `skp_projection.rs` 205, `manual_walkthrough_fixtures.rs` 30, `values.test.ts` 85, `datesShown.test.tsx` 150, `selection.test.ts` 12, `attributeBatchIpc.ts` 10, four shell mocks 16, `attributes.mjs` 12, the wire error fixture 8 | 840 | 1,000 |
| Documents: ADR-023, ADR-021, `SKP-V0.md`, `KNOWN-LIMITATIONS.md` (items 112 and 46), `engine/README.md`, the walkthrough, the e2e README | 90 | 130 |
| The literal, mechanical (131 lines in 25 files name it or its successor at this form's head) | 270 | 350 |

Hard stops: product 200, tests and fixtures 1,200, or a seventh product file apart from the literal's own.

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
4. R1 and R2; both build gates; repairs; the last main-in; R3 at the final head; the pull request. The limitation item says that dates were seen in the app only after R3: that sentence is a commit of words alone after R3, changes no code or test, and does not ask for R3 again.
5. Step 2, the filter, follows close behind on a form of its own. It replaces 2.2's exclusion, T2 and M3, and the kernel's byte-for-byte test on `d32`; it gives `duckdb_type_name` a date; and it changes the words of the ADR-021 note's subject (by a later note), SKP-V0 §7.3, the limitation item and the filter step of run A2. `not_publishable` then keeps two callers. The node stays open after it, for times of day and timestamps.

**For the gates to answer.** Architect: does one admission function remain, and do the two ADR notes say only what the code does? Reviewer: did any test of 3.2 lose what it guards? Each build gate also says two things (ADV-2026-12-24-37 items 3 and 5): whether a source the engine opens can hand it a dictionary over dates at all, and what the Table shows of the sentence for a day outside the years 1 to 9999 in its cell, seen in the app and not estimated. Each signs every clause of the fenced texts, of the three notes in `protocol/skp/SKP-V0.md`, of the two walkthrough lines and of the paragraph in `engine/README.md`, the last three being the worker's words; a clause found untrue goes to the advisor.

## 10. Amendments

Append-only, classes 1 to 9 of `docs/PREREGISTRATION-TEMPLATE.md`. Opens empty.

### Amendment 1, 2026-12-25 (class 9, `scope addition` by `state/directives/2026-12-25-advisor-ruling-adv-2026-12-25-16-dates-shown-step-1-three-notes-of-the-narrow-read.md`, item 3)

One file joins the form's list: `protocol/skp/src/v0/commands.rs`, for one doc comment and nothing else. The words are the architect's from its build gate, ordered as pair 4c of ADV-2026-12-25-13; they landed in 1e36d646a before this amendment, and the ruling above keeps the piece although §7 names a seventh product file as a stop. **Shape (§2):** two comment lines out, three in, no code line. **Tests (§4):** none; a comment has nothing a mutation could turn red. **Unchanged (§5):** every command, field and answer. **What would invalidate it:** any other byte of that file in the piece's diff; the advisor reads the whole diff of the file again at the merge check. **Sights (§8) and order (§9):** nothing is added.

### Amendment 2, 2026-12-25 (the closing amendment, written after the results were seen; pull request 491 at `2f2de7f6734876f5b8b19e517cac30a629cbf2d1`; class 8, `budget overrun, §7 not edited`)

References, figures and hashes only. No code and no test changes with this amendment.

- **The size,** added plus removed, by `git diff --numstat` from main at ec90dd9fb to the head: product 187 against a ceiling of 170, below the stop of 200; tests and fixtures 874 of 1,000; documents 90 of 130; the literal 244 of 350; in all 1395 in 52 files. At the head both build gates read, 8fcd5c480, the product part was 162. The lines over the ceiling are comments that ADV-2026-12-25-13 orders. By file: `engine/src/attributes.rs` 88, `engine/src/predicate.rs` 19, `engine/src/stream.rs` 6, `kernel/src/publish/mod.rs` 19, `frontends/shell/src/attributes/values.ts` 42, `frontends/shell/src/workspace/selection.ts` 4, `kernel/src/skp.rs` 2, `frontends/shell/src/skp/types.ts` 2, `protocol/skp/src/v0/commands.rs` 5.
- **The commits,** on main at 750fc688f: 6f9ebf992 the fixture and the tests, 682e4440f the engine, the filter and the publish path, 121ace4cf the literal with its fixtures, b80f79c6c the shell, baf555170 formatting, 1e8fdc5d4 the observed mutations, b539c0082 and 31b17de24 the documents, 8fcd5c480 three recorded mutations; both build gates read the range up to there. Then 1e36d646a the ruled words, 4d9f1a0c0 main at ec90dd9fb taken in, a05e8d5b2 two phrases in SKP-V0, 2f2de7f67 the words after run R3.
- **The words.** ADV-2026-12-25-13 (`state/directives/2026-12-25-advisor-ruling-adv-2026-12-25-13-dates-shown-step-1-the-words-after-both-build-gates.md`) rules the words after the build gates; ADV-2026-12-25-16 rules two phrases in `protocol/skp/SKP-V0.md`; `state/directives/2026-12-25-advisor-ruling-adv-2026-12-25-19-dates-shown-step-1-the-last-words-of-item-112.md` rules in item 112 one sentence made narrower and the sentences on the run of the app of 2026-12-25, and in the item's source comment one clause and one sentence.
- **The gates.** Architect: PASS WITH NOTES (`state/consults/gates/2026-12-25-dates-shown-step-1-build-gate-architect.md`). Reviewer: PASS WITH NOTES (`state/consults/gates/2026-12-25-dates-shown-step-1-build-gate-reviewer.md`). The reviewer's narrow read of the words and of main taken in, at 4d9f1a0c0: PASS WITH NOTES (`state/consults/gates/2026-12-25-dates-shown-step-1-the-words-and-main-taken-in-narrow-read-reviewer.md`). The reviewer signs every clause of the last words at 2f2de7f67 (`state/consults/gates/2026-12-25-dates-shown-step-1-item-112-the-sentences-on-the-run-signed-reviewer.md`). No finding blocked.
- **The runs.** R1 and R2: the worker's report (`state/consults/gates/2026-12-25-dates-shown-step-1-build-worker-report.md`). R3 at 8fcd5c480 (`state/consults/gates/2026-12-25-dates-shown-step-1-the-app-at-the-built-head-tester-report.md`) and again at a05e8d5b2 (`state/consults/gates/2026-12-25-dates-shown-step-1-run-r3-at-the-final-head-tester-report.md`): the attributes suite is green, and the Feature tab, the Table, Colour by, the names after `@` and the refusal of a filter are as section 5 predicts; the saved results of both runs are equal byte for byte. After a05e8d5b2 only words follow, so by §9 item 4 R3 is not run again.
- **The two questions each build gate answers** (§9): whether a source the engine opens can hand it a dictionary over dates, and what the Table shows of the sentence for a day outside the years. The answers stand in both gates' reports and, for the Table, in both reports of R3.
- **The checks.** At a05e8d5b2 the Rust workspace is green on Windows, Ubuntu and macOS. At the head: all 12 jobs are green, the 4 of the Rust workspace among them, macOS with them (run 51787280671). The runs: DCO sign-off 51787280689; Exposure scan 51787280633; Governance CI — plan, queue, site 51787280614; Ported notices 51787088315; Ported notices 51787280687; Product CI — Rust workspace 51787280671; Product CI — shell 51787280674; Rust fmt 51787280618.

### Amendment 3, 2026-12-26 (class 3, a pin for a test's name; no line above is edited)

Step 2 (`governance/forms/engine/DATES-FILTERED-STEP-2-FULL-PREREGISTRATION.md`, section 3) removes the guard that row T2 names, and its own test T5 takes that place, as section 9 of this form foresaw. The guard stands on main until step 2 merges.

- Row T2, `governance/forms/engine/DATES-SHOWN-STEP-1-FULL-PREREGISTRATION.md:145 @ 8c3e6947b8bdc2f0d4fdf284d5a22ae96a9b5e2f sha256:9480fed55710c737bc62aa2a03c2984cb235464997d28ec9244514a8244bc997`, is superseded when step 2 is on main.
