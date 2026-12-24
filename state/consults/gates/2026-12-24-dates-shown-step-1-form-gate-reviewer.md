VERDICT: PASS WITH NOTES — dates shown, step 1, form gate, reviewer: blocking 2 (both closed by pairs); corrections 14; facts right 6 of 7; places that take a type apart 23, missed by the form 1; tests that would lose what they guard 1 (0 with the pairs); mutations right 13 of 13; lines counted 80 in 21 files; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: form-draft-1.md (25494 bytes, sha256 9be3fdd2b0fb1641b881cf25c99e32d5bc83caefcdfda9dd94d29b91e13054a8) against main at 1341f694. Branch of pull request 481 read at aa28f23c.

REPORT PATH: state/consults/gates/2026-12-24-dates-shown-step-1-form-gate-reviewer.md

**Every outcome of a test, a mutation or the app named below is a PREDICTION from reading. Nothing was built and no test was run.** What I ran is four small scripts: a line count, a byte comparison, the arithmetic with its mutants, and the check of the pairs.

## What blocks

Both are Evidence, both are closed by pairs, and neither needs a redesign. There is no Correctness finding.

1. **`App.nameInFile.test.tsx` must not be edited (R7, R8, R9).** Three of its four lines stand in the block headed "BEGIN W8 REFERENCE", which says it is byte-copied from a recorded capture and gives its size and sha256. Writing `dec` there makes that statement untrue, and the test would no longer compare with the earlier head's markup. No edit is needed: its mock says `projectable` false by itself.
2. **T8's ten dates let five wrong versions of the arithmetic through (R10).** C1 speaks of every stored day in the years 1 to 9999. Five more dates close the gap.

## 1. Facts and places

| Fact | Answer |
|---|---|
| 1 | Its last sentence is untrue; the rest is true. With the gate alone changed, `filter_surrogate` still refuses the column, because `duckdb_type_name` ends in `_ => None`. The filter would not open; the text would change to one with a placeholder mark. Section 2.2 already says this. R1. |
| 2 to 7 | True. Fact 3 by run 3a, fact 4 by run 6, fact 5 by arithmetic. |

The form's "Not read" names the library's own source. I opened it: `epochDaysToMs` is `86400000 * data[index]`, version 21.2.0. It agrees with run 6.

**Places that take a type or a value apart**

| Place | A date today, then after |
|---|---|
| `admit_attribute_type` | refused; admitted |
| `is_admitted_scalar` | refused inside a dictionary; the same |
| **`From<ProjectionError> for EngineError`, last arm** | **missed by the form.** It holds a second copy of the text, and publishing refuses a date through it today. No date reaches it after the change. R2. |
| `filterable_column_type` | refused through the gate; refused by its own arm, same bytes |
| `duckdb_type_name` with `filter_surrogate` | not reached; not reached |
| `attr_row_bytes` | would charge 8; charges 4 |
| NaN check in `stream.rs` (floats only) | not touched |
| `admit_column_type` in `identity.rs` | refused as identity; the same |
| `dataset.rs` (geometry, decimal record), `envelope.rs`, `lod.rs` | not touched (3 places) |
| `admit_bundle_format` | lets it through; refuses it |
| `describe` in `kernel/src/skp.rs` | `projectable` false; true |
| `session_history.rs` | a match on a date refused; the same |
| `admit_match_type` in `compiled.rs`, `admitsMatchKeyType` in `style.ts` | text only; the same (2 places) |
| `displayValue` in the bundle viewer's `partition.ts` | never arrives; the same |
| `isReadableAttributeType` (through `copyAttributes`) | the whole batch throws; read |
| `readCell`, `displayValue`, `cellBytes` | no arm, and 0 bytes; section 2.5 (3 places) |
| `readColumn` and `categoryCases.ts` | text only; the same (2 places) |

Nothing missed changes what a user sees.

## 2. Keeping dates out

- **Filter: byte for byte the same.** A column has one type, so a date and a dictionary cannot meet and their order does not matter. A name with a NUL is refused earlier, with today's reason.
- **Publishing: the text is the same for one column.** For a list of several refused columns, another column can be named first than today. The app cannot send such a list. R4.
- **`not_publishable` is not yet the one owner.** See the second copy above, R2.
- **Other paths:**
  - A saved project's filter, a card and the filter's counts all go through `namespace_admit`.
  - A style with a date match is refused as before.
  - The app's export sends at most the style's match column.
  - Reading the file again in place goes through the same admission.
  - I found no path that neither section names.

## 3. The wire

- **The reason for moving the literal is right.** The meaning of `projectable` changes for a shell that cannot read the type, and run 6 shows the whole batch failing.
- **Lines that name the literal or its successor:** 131 in 25 files on main, as the form says; 144 in 31 files on the 481 branch. The six added files only mention it and need no edit. The twelve request fixtures and the four shell tests are confirmed.
- **The human's sentence** stands in the three places the form names and in the two record forms.
- **Bytes, by script:** both verbatim items are EQUAL to the approved text. The sentence is 226 bytes, with the slots `{column}` and `{arrow_type}`. Today's sentence, rebuilt from it, stands once in `attributes.rs`. Block items 1 to 4 are EQUAL to ADV-2026-12-24-16.

## 4. The shell

- The code of 2.5 compiles in my reading. `DateUnit` must be imported as a value. The library exports it, and `Date_` has `unit`.
- I found no other consumer of `AttributeValue`. The Table only calls `displayValue`; I saw no sort, copy or search of values.
- `colourColumns` will now contain the date column. `StylePanel` filters it out through `admitsMatchKeyType`, and `StylePanel.test.tsx` already has a `Date32` row.

## 5. Section 3.2

My script gives 80 lines in 21 files once `site/` is left out as well (R6). The filter's refusal is 6 lines, not 5 (R7).

| Test | Guards today | With the change |
|---|---|---|
| `the_live_admissible_set_…`, `every_type_still_refused_…`, the users of `native_schema` | that a type is refused, or takes its place in the order of refusals | kept by the decimal |
| the three refusal tests of `skp_projection.rs` | code, fields, whole message, nothing minted | kept, if the first also checks the decimal file's handle for no lease and no ticket |
| `App.attributes`, `App.table`, `projection`, `FeatureTab` tests | a column that is not projectable | kept |
| `App.nameInFile` test | equality with a recorded capture | **its evidence would be lost if edited**, blocker 1 |
| `from_projection_error_renders_…` | the text of the second copy | not named in the form; it builds a date refusal that no path makes any more. R9. |
| `attributes.mjs`, its README, the walkthrough, the oracle | what is not shown | kept, on `bbox` |

**Not blocking, though the form says "no edit":** `a_filter_refusal_for_a_still_refused_type_keeps_todays_reason_byte_for_byte`. Its assertion stays true, but the date no longer reaches the gate's last arm, so its recorded mutation stops turning it red. The last arm keeps a guard on the filter's path with the whole text: `assert_filters_refused` in `engine/tests/wide_decimal_set_aside.rs`. Its comment needs a dated line, R9.

## 6. Tests and mutations

- T1 to T12 can be written and reach their assertions. M1 to M13 each turn their named tests red.
- Not all go red by the assertion itself. M1 (T4, T5) and M11 (T10, T11) go red on a refusal or a thrown decode error first, and M5 turns T6 red through the "expected … got" panic. R11 covers M1 and M11.
- Every claim has a test. C4's Colour by half rests on the existing `StylePanel` row and run A2.

**The arithmetic, script output:**
```
T8 dates right: 10 of 10
days walked: 3652059 wrong: 0 last: 9999-12-31
mutants: 85 red by T8: 68 no different answer anywhere: 12 SURVIVE T8 WITH WRONG DATES: 5
  era: 146097 -> 146098 at 7 | wrong days 300 | first -573371 (0400-03-01) reads 0400-03-02
  yoe: floor -> Math.round( at 10 | wrong days 5000 | first -718738 (0002-03-01) reads 0002-02-29
  yoe: floor -> Math.round( at 27 | wrong days 4900 | first -700842 (0051-02-28) reads 0052-02-31
  mp: 2 -> 1 at 14 | wrong days 19998 | first -718981 (0001-07-01) reads 0001-06-31
  mp: 2 -> 3 at 14 | wrong days 29997 | first -719132 (0001-01-31) reads 0001-02-00
```
R10's five days (30, 58, 59, 181, 11017) each show one survivor as wrong, by a second script.

## 7. Runs

- **A1:** the suite, fixture and steps exist as named. Its oracle must be written again, because one made earlier has no `d32` (R12).
- **A2:** decidable, and it shows what a user will meet, the filter's refusal included.
- **Stops 1 to 6** can each be reached.

## 8. Sizes, blocks, order

- **Product:** about 130, as stated.
- **Tests and fixtures:** my estimate is 840, against 635 stated and a ceiling of 800.
  - The gap is in `skp_projection.rs` (three tests moved, plus T5 and T6), `datesShown.test.tsx` (run 6's model is 467 lines for a wider job) and `fixture.rs` (`write_wide_decimal` alone is 79 lines).
  - The table is never edited later, so R13 and R14 correct it now.
- **Documents and literal:** plausible.
- **Section 8:** sound and decidable.
- **Section 9:** the order is right.
  - After 481: read the literal, its files and the "unsupported future version" fixture again.
  - After 478: read item 112's final bytes again.
  - After 474, if it goes first: read the literal again.

## 9. Words

**The out-of-range text: true.** Day 0 is 1970-01-01 (T8), and the bounds are the years 1 and 9999 (T9).

**The `detail` list: true** with `date32` added (T1). It does not reach the window, because `projectionFor` asks only for projectable columns.

**Item 112, title: true.** Not shown: the gate's last arm. Date filter refused: T2.

**Item 112, first paragraph.** The proposed sentences are true but incomplete:
- They drop today's sentence on plain whole numbers without the mark (item 111).
- They leave no subject for the sentences on Colour by and on `@`, which must still cover dates.
- "It shows a column" needs item 58's limit.

Words that would be true:

> The app shows and filters columns of text, whole numbers, floating-point numbers and true-or-false values. It also shows a column that the file marks in Parquet's own way as a date, as year, month and day, for example `2024-03-15`, but does not filter by it. A stored day outside the years 1 to 9999 is shown as a sentence with its stored number. A column marked as a time of day or a timestamp (with or without a time zone, or in the old 96-bit form) is neither shown nor filtered. Item 58 says how many columns are shown. A file can also hold dates or times as plain whole numbers without that mark; those are shown, as numbers (item 111). For an inspected feature, the Feature tab names a time or timestamp column in the line that begins *"Fields not shown in this view:"*, and gives neither its type nor the reason. The Table leaves such a column out and does not say so. Colour by offers neither a date column nor a time or timestamp column, so a bundle exported from the app carries neither (item 59). The field names offered after @ in /filter include all three, with the type, for example `Date32`, `Time64(µs)` or `Timestamp(µs)`, but a filter that names one is refused.

| Clause | Proof |
|---|---|
| shown as year, month, day | T5, T10, T11 |
| the sentence outside the years | T9 |
| not filtered | T2 |
| times and timestamps refused | `every_type_still_refused_is_refused_by_the_gate` |
| first 32 columns | `projection.ts` |
| Feature tab line, Table | `unprojectedLine`; `TableTab` |
| Colour by | `admitsMatchKeyType` |
| export | `style_attributes`, T6, T7 |
| `@` list | `fieldOptions` |

The rest of that paragraph, on the forms of a refused filter, stays true.

**Item 112, its other parts:**
- **The `id` exception:** "so a file whose `id` is a date, a time of day or a timestamp is refused". Proof: `admit_column_type`.
- **Decimals and lists:** "are treated as a time or timestamp column is".
- **The advice:** "To see a time of day or a timestamp, or to filter by any of the three, you can today have the file written again" and then as it stands. Add: "For a date this is needed only to filter by it." For "What is lost is that it is a date." write "In the new file it is no longer marked as a date or a time."
- **The confirmed paragraph:** true as a record of those runs. Two things need changing:
  - "What the app's window shows is read from the code" needs R3 named for dates once it has run.
  - The refusals it reports hold for a date's filter only.
- **The source comment, two clauses become untrue:**
  - Of `admit_attribute_type`, "is the one list of kinds for display and for filters". True words: "is the one list of kinds for display; `filterable_column_type` in engine/src/predicate.rs takes it for filters and leaves dates and dictionaries out by name".
  - "gives projectable false" needs "for a time or timestamp column".

**The ADR-023 note: every clause is true.** Admitted and emitted as itself: T1, T4. Both places, from the stored day: T8, T11. The sentence: T9. Filter and bundle by name: T2, T7. Colour by: the `StylePanel` row. The refused types: the gate's last arm, T1. Section 2 of that ADR does name dates as the next admission.

**The ADR-021 note: every clause is true** (T2, M3, the kernel's filter test).

**AC1 and AC2: true for that fixture.** The file's order is `zone`, `area`, `f32`, `i64`, `flag`, `d32`, `text`, and its `bbox` is there and not projectable.

**Other limitation items:** 46, 51, 58, 59, 65 and 104 stay true. I found none that becomes untrue. `engine/README.md`, paragraph "Attributes", does, and the form does not name it (R5).

None of these wordings is the human's except the sentence of approval item 2, which matches.

## 10. The six points

1. **Agree.** Each clause is true and names its limit.
2. **Yes, it is needed.** ADR-021 takes the filter's types from ADR-023 by reference, so silence would make it untrue.
3. **Agree, and the human should see it.** It is a sentence the window shows, and a stored infinity reaches it in ordinary use.
4. **Agree.** Without the change the list would be untrue, and the window never shows it.
5. **Agree, with the additions of topic 9.** The proposal leaves the `id`, Colour by, `@` and whole-number sentences without a true subject.
6. **Agree.** This step is small and approved; let 474 go first only if its shell half is already at its gates.

## 11. Posture

- (a) `docs/09`: changes nothing.
- (b) ADR-019 and ADR-020: changes nothing. Ticket and origin admission do not look at column types.
- (c) What the page may call: changes nothing. There is no new command, and `capabilities/default.json` is untouched.

## The pairs

R7 to R10 are BLOCKING. The others are not blocking; R5 must be fixed before the merge.

**R1** — section 0, fact 1. NOT BLOCKING

OLD
```
1. One function admits types for display and for the filter: `admit_attribute_type` in `engine/src/attributes.rs`. Its product callers are `type_check` (same file) and `filterable_column_type` (`engine/src/predicate.rs`). Admitting dates there alone would also open the filter.
```
NEW
```
1. One function admits types for display and for the filter: `admit_attribute_type` in `engine/src/attributes.rs`. Its product callers are `type_check` (same file) and `filterable_column_type` (`engine/src/predicate.rs`). Admitting dates there alone would not open the filter, because `duckdb_type_name` has no name for the type, but it would change the refusal to a text that ends in a placeholder mark (2.2).
```

**R2** — section 2.1, the owner of the text. NOT BLOCKING

OLD
```
- New `pub fn not_publishable(column: &str, ty: &DataType) -> EngineError` in `engine/src/attributes.rs`: the `AttributeUnpublishable` value the gate's last arm builds today, moved with its text byte for byte. Three product callers: that last arm, 2.2 and 2.3.
```
NEW
```
- New `pub fn not_publishable(column: &str, ty: &DataType) -> EngineError` in `engine/src/attributes.rs`: the `AttributeUnpublishable` value the gate's last arm builds today, moved with its text byte for byte. Four product callers: that last arm; the last arm of `From<ProjectionError> for EngineError` in the same file, which holds a second copy of the same text and is where publishing refuses a date today; 2.2; and 2.3. After this step the text stands once in the product code.
```

**R3** — section 2.1, comments that go stale. NOT BLOCKING

OLD
```
- The module's doc and the docs of both functions name dates, and say that the filter and the bundle format keep them out by name.
```
NEW
```
- The module's doc and the docs of both functions name dates, and say that the filter and the bundle format keep them out by name. Comments that list the shown types, or say that only `Float32` and dictionaries are shown and not published, are brought current where they stand: in `engine/src/predicate.rs`, `values.ts`, and the comment on `projectable` in `kernel/src/skp.rs` and in the shell's `types.ts`. A file touched in comments alone is not a product file in the sense of section 7's hard stop.
```

**R4** — section 2.3. NOT BLOCKING

OLD
```
`admit_bundle_format`: a `DataType::Date32` arm returns `not_publishable(column, ty)`, today's text. Its doc names dates.
```
NEW
```
`admit_bundle_format`: a `DataType::Date32` arm returns `Err(PublishError::Engine(not_publishable(column, ty)))`, today's text. Its doc names dates. The check runs after the shared admission, so a list of several refused columns can name another of them first than it does today. The app cannot send such a list: `style_attributes` sends at most the one column a style matches on.
```

**R5** — section 2.6, one more document. NOT BLOCKING

OLD
```
- **`frontends/shell/e2e/README.md`:** the attributes entry, the same correction.
```
NEW
```
- **`frontends/shell/e2e/README.md`:** the attributes entry, the same correction.
- **`engine/README.md`:** its paragraph "Attributes" lists the admissible types and says that only `Float32` and dictionaries are refused by publishing alone; both gain dates.
```

**R6** — section 3.2, what was counted. NOT BLOCKING

OLD
```
Counted case-insensitively for `d32` and `date32` outside `state/`, `governance/` and `spikes/`, false hits removed.
```
NEW
```
Counted case-insensitively for `d32` and `date32` outside `state/`, `governance/`, `site/` and `spikes/`, false hits removed.
```

**R7** — section 3.2, the row "Stays". BLOCKING

OLD
```
| Stays, still true | dictionary over dates in `engine/src/attributes.rs` and `kernel/src/publish/mod.rs` (2); `engine/src/identity.rs` (1); `engine/tests/admission_property_campaign.rs` (2); `renderer/tests/style_agreement.rs` (1) and its `style-agreement.json` (1); `StylePanel.test.tsx` (1); the filter's refusal in `kernel/tests/skp_projection.rs` (5); the corpus manifest (6); ADR-023 (1); the column itself in `engine/src/fixture.rs` | no edit |
```
NEW
```
| Stays, still true | dictionary over dates in `engine/src/attributes.rs` and `kernel/src/publish/mod.rs` (2); `engine/src/identity.rs` (1); `engine/tests/admission_property_campaign.rs` (2); `renderer/tests/style_agreement.rs` (1) and its `style-agreement.json` (1); `StylePanel.test.tsx` (1); `App.nameInFile.test.tsx` (4); the filter's refusal in `kernel/tests/skp_projection.rs` (6, its comment apart, see below); the corpus manifest (6); ADR-023 (1); the column itself in `engine/src/fixture.rs` | no edit |
```

**R8** — section 3.2, the row "Moves". BLOCKING

OLD
```
| Moves to the refused decimal | the plain-date entries of `engine/src/attributes.rs`; three refusal tests of `kernel/tests/skp_projection.rs`; the wire error fixture (4); shell mocks: `App.attributes.test.tsx` (2), `App.nameInFile.test.tsx` (4), `App.table.test.tsx` (1), `projection.test.ts` (3), `FeatureTab.test.tsx` (2) | same assertion, another column |
```
NEW
```
| Moves to the refused decimal | the plain-date entries of `engine/src/attributes.rs`; three refusal tests of `kernel/tests/skp_projection.rs` (6); the wire error fixture (4); shell mocks: `App.attributes.test.tsx` (2), `App.table.test.tsx` (1), `projection.test.ts` (3), `FeatureTab.test.tsx` (2) | same assertion, another column |
```

**R9** — section 3.2, per test. BLOCKING

OLD
```
- The shell mocks use a column `dec` of `Decimal128(10, 2)`, not projectable.
```
NEW
```
- The four shell mocks that move use a column `dec` of `Decimal128(10, 2)`, not projectable.
- `App.nameInFile.test.tsx` is not edited. Three of its four lines stand in a block that says it is byte-copied from a recorded capture of an earlier head, with its size and sha256; a changed name would make that untrue. Its reply is a mock that says `projectable` false by itself, so nothing in it fails.
- `a_filter_refusal_for_a_still_refused_type_keeps_todays_reason_byte_for_byte` keeps every line of its code. Its comment gains a dated line: from this step on 2.2's arm refuses the date, so the mutation recorded there no longer turns it red and M3 does. The gate's last arm stays guarded on the filter's path, whole text, by `assert_filters_refused` in `engine/tests/wide_decimal_set_aside.rs`.
- `from_projection_error_renders_a_dictionary_sources_own_text_and_the_final_arm_otherwise` in `engine/src/attributes.rs` builds its refusal over a plain `Date32`, which no path makes any more: it takes `Decimal128(10, 2)`, same assertion.
```

**R10** — section 4, T8. BLOCKING

OLD
```
- **T8, through `displayValue`:** 0 is 1970-01-01; -1 is 1969-12-31; 19797 is 2024-03-15; 19782 is 2024-02-29; 11016 is 2000-02-29; -25509 is 1900-02-28; -25508 is 1900-03-01; -135081 is 1600-02-29; -719162 is 0001-01-01; 2932896 is 9999-12-31.
```
NEW
```
- **T8, through `displayValue`:** 0 is 1970-01-01; -1 is 1969-12-31; 19797 is 2024-03-15; 19782 is 2024-02-29; 11016 is 2000-02-29; -25509 is 1900-02-28; -25508 is 1900-03-01; -135081 is 1600-02-29; -719162 is 0001-01-01; 2932896 is 9999-12-31; and five that catch a constant or a rounding wrong by one: 30 is 1970-01-31; 58 is 1970-02-28; 59 is 1970-03-01; 181 is 1970-07-01; 11017 is 2000-03-01.
```

**R11** — section 4, how some mutations go red. NOT BLOCKING

OLD
```
Mutations. Each is made once, its red test seen, and undone. The comment beside the test says `// RECORDED MUTATION (M<n>, this form, section 4): …` and, once run, `// OBSERVED AT <commit> …`. A `verify-mutation` run is never called an observation.
```
NEW
```
Mutations. Each is made once, its red test seen, and undone. The comment beside the test says `// RECORDED MUTATION (M<n>, this form, section 4): …` and, once run, `// OBSERVED AT <commit> …`. A `verify-mutation` run is never called an observation. Under M1 (T4, T5) and M11 (T10, T11) the test goes red on the refusal or on the error that the decode throws, before its comparison; the observation says so. The column "Red" names the tests that must be red; others may be.
```

**R12** — section 5, where the files come from. NOT BLOCKING

OLD
```
A2 is driven by an untracked script; its text goes into the tester's report.
```
NEW
```
A2 is driven by an untracked script; its text goes into the tester's report. Before R3 the two files and A1's oracle are written again at the final head by their ignored generators, and the hash of each is recorded; an oracle written before this step has no `d32`.
```

**R13** — section 7, tests and fixtures. NOT BLOCKING

OLD
```
| Tests and fixtures: `attributes.rs` 70, `predicate.rs` 25, `stream.rs` 10, `publish/mod.rs` 20, `fixture.rs` 60, `live_projection.rs` 60, `skp_projection.rs` 120, `manual_walkthrough_fixtures.rs` 25, `values.test.ts` 70, `datesShown.test.tsx` 90, `selection.test.ts` 12, `attributeBatchIpc.ts` 10, five shell mocks 40, `attributes.mjs` 15, the wire error fixture 8 | 635 | 800 |
```
NEW
```
| Tests and fixtures: `attributes.rs` 80, `predicate.rs` 25, `stream.rs` 12, `publish/mod.rs` 25, `fixture.rs` 95, `live_projection.rs` 75, `skp_projection.rs` 205, `manual_walkthrough_fixtures.rs` 30, `values.test.ts` 85, `datesShown.test.tsx` 150, `selection.test.ts` 12, `attributeBatchIpc.ts` 10, four shell mocks 16, `attributes.mjs` 12, the wire error fixture 8 | 840 | 1,000 |
```

**R14** — section 7, the hard stop that follows from R13. NOT BLOCKING

OLD
```
Hard stops: product 200, tests and fixtures 1,000, or a seventh product file apart from the literal's own.
```
NEW
```
Hard stops: product 200, tests and fixtures 1,200, or a seventh product file apart from the literal's own.
```

**The check of the pairs, its output (shortened to one line for the 14 equal results):**
```
R1 to R14: each stands 1 time(s) as whole lines, at lines 20, 50, 52, 58, 96, 116, 120, 121, 127, 152, 157, 187, 214, 218; no overlap; OK
pairs 14 headings 14 failed 0
size after all pairs 28222
sum of R13's parts 840 stated 840
```

## For the advisor, in one place

1. The words of topic 9 for item 112: the first paragraph, the `id` exception, the decimals sentence, the advice, the confirmed paragraph and two clauses of its source comment.
2. The fences for the two ADR notes: the author's words are true as they stand.
3. The sentence for a day outside the years 1 to 9999: true as proposed; I recommend the human sees it.
4. R13 and R14 raise a ceiling and a hard stop on an estimate made by reading. If you keep 800 and 1,000, expect a class 8 record.
5. The order against pull request 474.

## Read

- **The task's inputs:** the form; the author's points; the directives ADV-2026-12-24-16, -19, -24 and the approval of -25 with its approved text; the tester's reports of runs 1 to 5 and of run 6; run 6's test file in part.
- **Engine:** `attributes.rs`, `predicate.rs`, `stream.rs`, `fixture.rs`, `identity.rs`, `dataset.rs`, `envelope.rs`, `lod.rs` (the parts on types); `README.md`; the tests `wide_decimal_set_aside.rs` and `admission_property_campaign.rs`.
- **Kernel:** `publish/mod.rs`, `skp.rs`, `session_history.rs` (parts); the tests `skp_projection.rs`, `manual_walkthrough_fixtures.rs`, `wide_decimal_set_aside_skp.rs`, `wire_bytes_invariant.rs` (parts).
- **Protocol:** `SKP-V0.md` §7.3 and §9, and the fixtures.
- **Renderer:** `compiled.rs`, `style.ts`, `partition.ts`, `style-agreement.json` (parts).
- **Shell:** the attribute, selection, style, Feature tab and Table files with their tests; parts of `App.tsx` and `src-tauri/src/publish.rs`; `e2e/attributes.mjs`; the Arrow library's `get.mjs` and `type.d.ts`.
- **Documents:** `KNOWN-LIMITATIONS.md` (by search, and items 46, 58, 59 and 65), ADR-021 and ADR-023 (parts), `capabilities/default.json`.

## Not read

- `docs/09`, ADR-019 and ADR-020 whole: I opened and searched them for types, columns, attributes and admission.
- `TableGrid.tsx`, `tableSource.ts` and `colour-refill.mjs`: by search only. `colour-refill.mjs` opens a file with a `d32` column, so its batches will carry the dates too. I did not work out what that does to its timing or byte figures.
- The code of pull requests 474 and 478.
- ADV-2026-12-24-33, which fences three limitation texts. I did not check whether it touches item 112.
- macOS and Linux.

## Departures

- Sizes in topic 8 are estimates from model code, not a count of written lines.
- A few prints were longer than the tool shows. I opened no saved copy. I ran the two that mattered again, narrower: run 6's report and four limitation items.
- Two commands ended with exit code 2 because a folder I named does not exist. Their other output was used.

No call was refused.

---

*Filed by the custodian as it arrived, (27584 bytes, sha256 813d16b6ab6dd0d7711d751c01d3df613bb239e93485fba3ba5a6aabad3028d5). The custodian's script finds each of the fourteen pairs once in the draft. The draft is not committed as a form; it waits for the architect's gate and for the advisor's ruling on its six points. The words of its topic 9 on limitation item 112 are the reviewer's proposals.*
