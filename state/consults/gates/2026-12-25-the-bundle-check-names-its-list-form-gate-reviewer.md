VERDICT: PASS WITH NOTES — the bundle check names its list, form gate, reviewer: blocking 1; corrections 15; admitted today and refused after 0; refused today and admitted after 0; an export can change no; types in the table 41, wrong 0; roads past the check 0; tests that cannot be written as described 0; mutations wrong 0; clauses true 11 of 12; for the human 0; posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: form-draft-2.md against a05e8d5b2

Every test, mutation or run named here is a PREDICTION. I read, searched, and ran small scripts of my own; I built and tested nothing. Both inputs' heads and the form's size and hash were as given.

## What blocks

**B1 (Correctness: a guarantee the planned test does not support). C4 is wider than N2 can see.** C4 promises that any type admitted for display and not considered for the bundle turns a test red by its name. N2 asks the gate about one sample per variant. Several variants carry a unit or a zone.
- If a later author adds `D::Timestamp(TimeUnit::Microsecond, None)` to the gate, and the helper's one timestamp sample is in seconds or has a zone, N2 stays green.
- This is ordinary use: showing times of day and timestamps has its own node, which depends on this piece.
- Nothing would leak, because the changed check refuses the type all the same. The promise of a red test would still be false.
- R1 to R5 mend it with samples for every unit, with and without a zone, a stated limit, and a second run of M4. No redesign.

Correctness: B1. Evidence: nothing. Documentation, to be fixed before the commit and not blocking: R6 to R15.

## 1. The table

I made it again by script from the enum's source (arrow-schema 58.4.0, the version the lock file names), the gate, and the check.

| Variants | Gate | Check today | Check after |
|---|---|---|---|
| 11: Boolean, the eight integers, Float64, Utf8 | admits | lets through | admits |
| 2: LargeUtf8, Utf8View | refuses | lets through | admits |
| 3: Float32, Date32, Dictionary over one of the 12 scalar types | admits | refuses | refuses |
| Dictionary over anything else (same variant) | refuses | refuses | refuses |
| 25: the form's last row, same set by script | refuses | lets through | refuses |

- (a) Is any bundle admitted today refused after? **No.** Only the 25 change to refused in the check, and the gate refuses all 25 first.
- (b) Is any refused today admitted after? **No.** No type moves from refused to let through in the check, and the gate is unchanged.
- (c) Can anything an export sends change? **No.** `admit_bundle_format` returns `Result<(), PublishError>`. Its yes carries nothing, and partitions, manifest, sidecar and viewer are built elsewhere, from the admitted projection.

## 2. Every way to the check

- The check has one product caller, the loop in `preflight_pinless_parts`, straight after `resolve_projection`. All its other callers are tests in its own module.
- `preflight_pinless_parts` has two callers, `preflight_pinless` and `preflight`.
  - App summary: `preflight_pinless`.
  - App export: `preflight`, then `boundary::execute`, which runs `preflight` again.
  - Command-line program: `boundary::execute`.
  - Test road: `publish_unguarded`, which runs `preflight`.
- `PublishPreflight` is built in one place, inside `preflight`. Its projection field is private to the module, and `publish_prepared` takes only that type.
- `AdmittedProjection` has private fields and is built only in `admit_projection`.
- `stream_for_publish` is public and engine tests call it without the check, but it writes no bundle. The partition writer is private to the publish module, with one call.
- Identity and geometry columns do not pass the check. Their types are fixed by the format. This matters for the note (topic 7).

## 3. The texts

- Text A in the form equals the text in `not_publishable` byte for byte (script). The gate's other arm calls that function with the source type, and the new last arm calls it with the same source type. So all 25 give the same bytes, with the same error variant around them.
- The dictionary text is the same in both functions, and so is the `Float32` text (script).
- No surface shows a different text. The gate still speaks first for the 25.

## 4. Section 2's reasons

- **Two lists on purpose:** true. The gate admits three things the format does not carry.
- **No exhaustive match in the product:** true. The enum has no `non_exhaustive` mark in the locked version. The count is off: the chosen code names 16 variants, so 25 more would be needed, not about 28 (R6).
- **The arm for dates kept:** sound for the note in SKP-V0.md section 9.5 and for the module docs.
  - One statement is untrue. The form says the engine docs stay true. The doc of `not_publishable` lists its callers ("its four callers"), and the new last arm is one more. The form forbids any edit under `engine/src/`, so the worker could not mend it. R7, R9, R11, R12, R14 and R15 allow that one doc comment.
- **Would CI refuse the kept arm?** No. No workflow runs clippy. The only mention, in `rust-fmt.yml`, says that workflow does not cover it. The form's words about clippy settings CI uses are therefore untrue (R10). I found no clippy configuration and no lint table. That the equal-arms lint is off by default is my knowledge, not read here. The form's stop for a local clippy refusal stays right.

## 5. Tests and mutations

| | Can be written, reaches its assertion | Base state |
|---|---|---|
| N1 | yes | red: 38 of 41 pass the check today, not 13 |
| N2 | yes, if the dictionary sample is over an admitted scalar; the form does not say so (R2) | green: 11 carried, 3 refused |
| N3 | yes | green |

- **N3:** the fixture's source gives `zone` and `text` as Utf8, `area` as Float64, `i64` as Int64 and `flag` as Boolean. The existing `Float32` test's recorded mutation shows that such a file passes every earlier refusal of preflight. The test file has no valid style, so N3 needs one of its own.
- **N2's failure is readable** if built as the form says, with the type that is in neither list printed.

| | Turns red | As the form says |
|---|---|---|
| M1 | N1 only | yes |
| M2 | N1 only; N2 stays green, because the gate refuses Date64 | yes |
| M3 | N1, N2, N3; the other publish tests I searched publish `zone` or a refused column | yes |
| M4 | N2, naming Date64; N1 stays green | yes, but too narrow for C4 (R5) |
| M5 | N1, N2, T6, T7 | yes |

Wrong versions that pass every test:
- an arm that admits a narrower case than a sample (B1; units and zones closed by R2, the rest stated as a limit);
- the `Date32` arm removed, which the form discloses;
- the dictionary arm narrowed to let one untested value type through. Today's tests have the same gap, and this piece does not touch that arm. Suggestion only: feed N1 a dictionary over each of the 12 scalars.

**T7's second half:** nothing it guards is lost. Its 14 hand-written types are what N2 gets by asking the gate, both lists stay written out, and N1 covers the rest.

## 6. What else becomes untrue or red

- The list of callers in the doc of `not_publishable` (above).
- The recorded mutation at the existing publish test for `Float32` and dictionaries in `kernel/tests/skp_projection.rs` also speaks of a fall through to `_ => Ok(())`. The form names only the dictionary test's. That test stays red under its mutation, by its text (R8).
- No test holds `Ok(())` for a type of the last row. T7's list has none of them.
- Still true: the comment at the call site, the order test's recorded mutation, the paragraph and dated note of SKP-V0.md section 9.5, the engine README's paragraph on attributes, the comments on `projectable` in the kernel, the protocol crate and the shell, and ADR-034's line on the bundle check. I found no limitation item that says what the check lets through.

## 7. The clause table

As of the change made. "Check" is `admit_bundle_format`.

| | Clause (paraphrased) | Finding | Symbol |
|---|---|---|---|
| Note 1a | the check names the list's types | true | first arm |
| Note 1b | it refuses every other type | true | dictionary, `Float32`, `Date32` and last arms |
| Note 1c | the last clause of item 2 of the Note 2026-12-25 no longer holds | true | last arm |
| Note 2a | a type not on the list stays out of a version-1 bundle, also when admitted for display, unless the list changes | **untrue as written** | the geometry column of every bundle is a nested list type, not on the list, and never asked of the check |
| Note 2b | no type a user can publish changes | true | gate first, unchanged |
| Note 2c | no text a user can meet changes | true | gate's text comes first, same bytes |
| Note 2d | ADR-017 is not edited | true if the diff keeps to section 7 | — |
| Doc a | admits exactly the list, in the first arm | true | first arm |
| Doc b | refuses every other: dictionary and `Float32` with the texts above | true | their arms |
| Doc c | a date and any type not named, with `not_publishable`'s text | true | `Date32` arm, last arm |
| Doc d | never widens what `resolve_projection` admits | true | the call order in `preflight_pinless_parts` |
| Doc e | a type not on the list stays refused here, also when admitted for display, until the list changes | true | last arm |

Proposed words, for the advisor:
- Note 2a: "An attribute column of a type that the list does not name stays out of a version-1 bundle also when it is admitted for display, unless that list changes." The format limits its list to attribute types, and every attribute column of a bundle passes the check.
- Doc d is true, but the word "above" is not: `resolve_projection` is in the engine crate and is called below. "It never widens what `resolve_projection`, which runs first, admits."
- Optional for the doc: "The list's two large text types are named although the gate refuses them today." True by the gate's first arm and its last arm.

## 8. Sizes, stops, invalidators, order

- **Test lines are too low.** I wrote the four pieces out by hand. The helper takes about 100 lines, N1 42, N2 29 and N3 21, which is 192. N3's style adds about 17, the unit samples about 18, recorded mutations and docs about 20, and T7 loses about 33. That is about 280, added plus removed, against a hard stop of 220. The worker would have been stopped by the size alone (R13).
- **Product lines:** I count about 29. The form's figures fit. Document lines fit.
- **Files:** four, with the doc comment (R12, R14).
- **Stops:** right after R11.
- **Invalidators:** each is reachable. The form of step 2 of dates declares `kernel/src/` and ADR-017 unchanged and admits no new type for display, so the first should not fire.
- **Block on sight:** right after R15.
- **Order:** step 2 edits `kernel/tests/skp_projection.rs`, as this piece does. Waiting for its merge is right.

## 9. Posture

- (a) docs/09: **changes nothing.** Publish stays its own capability and class-3 approval is untouched. No column leaves that did not leave before.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): **changes nothing.** No ticket, token, origin or socket is touched.
- (c) What the page may call, its commands or `capabilities/`: **changes nothing.**
- The human's three rules of 2026-12-17: records beside a button, not touched; scrolling and closed controls, not touched; opening a tool and the map, not touched. The three sentences in the form match their source (script).

## The pairs

**R1** — section 1, C4. BLOCKING.
OLD
```
C4. A type that is admitted for display and not considered for the bundle turns a test red by that type's name.
```
NEW
```
C4. A type that is admitted for display and not considered for the bundle turns a test red by that type's name: every variant, and where a variant holds a time unit, an interval unit or a time zone, every unit, with and without a zone. An admission narrower than a sample (one precision, one width, one nested type, one zone by its name) can pass the test unseen; the check refuses that type all the same.
```

**R2** — section 3, the helper. BLOCKING.
OLD
```
Helper in the module's tests, `one_of_every_type()`: 41 sample values, and a match with no last arm that gives each variant a number. The tests assert that every number from 0 to 40 is seen. Its limit: a new variant stops the test build at the match, and whoever adds the number must add the sample. A comment says so.
```
NEW
```
Helper in the module's tests, `one_of_every_type()`: at least one sample value of each of the 41 variants, and a match with no last arm that gives each variant a number. `Timestamp` has a sample for every time unit, with and without a zone; `Time32`, `Time64` and `Duration` one for every time unit; `Interval` one for every interval unit. The one dictionary is `Dictionary(Int32, Utf8)`, whose value type the gate admits; N2 needs that. The tests assert that every number from 0 to 40 is seen. Its limit: a new variant stops the test build at the match, and whoever adds the number must add the sample; and it holds no sample for every precision, width, nested type or zone. A comment says so.
```

**R3** — section 4, row N1. BLOCKING.
OLD
```
| N1 | `the_bundle_check_admits_adr_017_section_4s_closed_list_and_no_other_type` in `kernel/src/publish/mod.rs` | Of the 41 samples, those that pass are exactly the 13 names, written out. Each of the 25 types of the table's last row is refused with column and whole text A, the fixed words written out in the test and not built from `not_publishable` | **red** |
```
NEW
```
| N1 | `the_bundle_check_admits_adr_017_section_4s_closed_list_and_no_other_type` in `kernel/src/publish/mod.rs` | Of all samples, those that pass are exactly the 13 names, written out. Each sample of the 25 types of the table's last row is refused with column and whole text A, the fixed words written out in the test and not built from `not_publishable` | **red** |
```

**R4** — section 4, row N2. BLOCKING.
OLD
```
| N2 | `every_type_admitted_for_display_is_carried_or_refused_by_name_in_a_bundle` in the same file | Asks `spatial_engine::attributes::admit_attribute_type` for all 41. Of those it admits, the carried ones are exactly 11 names and the refused ones exactly `Float32`, `Date32` and the dictionary, both lists written out. The message prints the type that is in neither | green, a guard |
```
NEW
```
| N2 | `every_type_admitted_for_display_is_carried_or_refused_by_name_in_a_bundle` in the same file | Asks `spatial_engine::attributes::admit_attribute_type` for every sample. Of those it admits, the carried ones are exactly 11 names and the refused ones exactly `Float32`, `Date32` and the dictionary, both lists written out. The message prints the type that is in neither | green, a guard |
```

**R5** — section 4, row M4. BLOCKING.
OLD
```
| M4 | `D::Date64` added to the first arm of `admit_attribute_type` (engine, for the run only) | N2 red naming Date64; engine tests may be red as well |
```
NEW
```
| M4 | `D::Date64` added to the first arm of `admit_attribute_type` (engine, for the run only); then, in a second run and in its place, `D::Timestamp(arrow::datatypes::TimeUnit::Microsecond, None)` | N2 red naming Date64; in the second run N2 red naming that timestamp; engine tests may be red as well |
```

**R6** — section 2, under the table of ways. NOT BLOCKING.
OLD
```
The gate admits more than the format carries, and the list belongs to the format (ADR-017), so it is not derived. The enum is not marked `non_exhaustive`, so a match without a last arm would compile. It would put about 28 more names into product code, and a library update that adds a variant would stop the product build. Once the default is to refuse, it adds no safety. The exhaustive match therefore sits in a test helper, where a new variant stops only the build of the tests.
```
NEW
```
The gate admits more than the format carries, and the list belongs to the format (ADR-017), so it is not derived. The enum is not marked `non_exhaustive`, so a match without a last arm would compile. It would put 25 more names into product code, and a library update that adds a variant would stop the product build. Once the default is to refuse, it adds no safety. The exhaustive match therefore sits in a test helper, where a new variant stops only the build of the tests.
```

**R7** — section 2, the `Date32` arm. NOT BLOCKING.
OLD
```
**The `Date32` arm stays**, although it now gives what the last arm gives. The docs in `engine/src/attributes.rs` and the dated note in SKP-V0.md section 9.5 name that arm, and stay true with it. The cost: removing the arm no longer turns a test red (section 4, M5).
```
NEW
```
**The `Date32` arm stays**, although it now gives what the last arm gives. The docs in `engine/src/attributes.rs` and the dated note in SKP-V0.md section 9.5 name that arm, and what they say of the bundle check stays true with it, but for one list: the doc of `not_publishable` lists its callers, and the last arm is one more. That list is put right as step 2 of dates leaves it, in comment lines only. The cost: removing the arm no longer turns a test red (section 4, M5).
```

**R8** — section 2, Comments. NOT BLOCKING.
OLD
```
Comments: the recorded mutation M5 of dates step 1 stands at T6 and at T7. Each gets one dated line saying that since this piece the last arm refuses as well, so that mutation no longer turns the test red, and naming M5 of this form. The recorded mutation at the dictionary test speaks of a fall through to `_ => Ok(())`. It is a dated observation and stays; that test still goes red under it, by its text (PREDICTION).
```
NEW
```
Comments: the recorded mutation M5 of dates step 1 stands at T6 and at T7. Each gets one dated line saying that since this piece the last arm refuses as well, so that mutation no longer turns the test red, and naming M5 of this form. The recorded mutations at the dictionary test and at `publish_refuses_float32_and_dictionary_columns_at_preflight_as_a_bundle_format_restriction_with_todays_text` speak of a fall through to `_ => Ok(())`. They are dated observations and stay; each test still goes red under its mutation, by its text (PREDICTION).
```

**R9** — section 5, Declared unchanged. NOT BLOCKING.
OLD
```
- everything under `engine/`, `protocol/`, `renderer/` and `frontends/`; ADR-017 and `bundle_version`; the manifest, the sidecar and the viewer; the order of refusals and every refusal text; the branch `release/v0.2`;
```
NEW
```
- everything under `engine/` (but for the list of callers in the doc comment of `not_publishable`), `protocol/`, `renderer/` and `frontends/`; ADR-017 and `bundle_version`; the manifest, the sidecar and the viewer; the order of refusals and every refusal text; the branch `release/v0.2`;
```

**R10** — section 6, R1. NOT BLOCKING.
OLD
```
- R1: the test suites of the engine, kernel and renderer crates, then clippy and fmt with the settings CI uses.
```
NEW
```
- R1: the test suites of the engine, kernel and renderer crates; `cargo fmt --check` with the toolchain of `rust-fmt.yml`; clippy, whose warnings are read against the base. No workflow runs clippy, so CI does not refuse the kept `Date32` arm.
```

**R11** — section 6, stops. NOT BLOCKING.
OLD
```
- a second product file or a fourth file is needed;
```
NEW
```
- a change of code in a second product file, or a fifth file, is needed;
```

**R12** — section 7, row Files. NOT BLOCKING.
OLD
```
| Files | 3 | 3 | 4 |
```
NEW
```
| Files | 4 | 4 | 5 |
```

**R13** — section 7, row Test lines. NOT BLOCKING.
OLD
```
| Test lines | about 140 | 180 | 220 |
```
NEW
```
| Test lines (added plus removed) | about 280 | 340 | 400 |
```

**R14** — section 7, the files. NOT BLOCKING.
OLD
```
Files: `kernel/src/publish/mod.rs`, `kernel/tests/skp_projection.rs`, `docs/adr/ADR-023-*`. This form and its amendments are counted apart.
```
NEW
```
Files: `kernel/src/publish/mod.rs`, `kernel/tests/skp_projection.rs`, `docs/adr/ADR-023-*`, and `engine/src/attributes.rs` (the doc comment of `not_publishable` only). This form and its amendments are counted apart.
```

**R15** — section 8, the edits. NOT BLOCKING.
OLD
```
- An edit of ADR-017, `bundle_version`, the manifest, the viewer, `protocol/`, `engine/src/`, or a line above the new note in ADR-023.
```
NEW
```
- An edit of ADR-017, `bundle_version`, the manifest, the viewer, `protocol/`, `engine/src/` beyond the doc comment of `not_publishable`, or a line above the new note in ADR-023.
```

Script output: for each of R1 to R15, OLD stands once true, NEW differs true, line named once true; then "pairs 15 bad 0".

## To the advisor

1. The words of the note's clause 2a, and the word "above" in the check's doc (topic 7).
2. A fourth file, one doc comment in the engine, so that the list of callers stays true (R7, R9, R11, R12, R14, R15). The other way is to leave that list one short and say so in the form. I advise the fourth file.
3. Of the six settled points, one rests on something partly untrue. Item 2 keeps the date arm for the drafter's reason, that the engine docs stay true. All do but that one list. The conclusion stands.
4. Beside this piece: the form of step 2 of dates names neither `engine/src/attributes.rs` nor its docs in my search. Once the filter takes dates, three places there become untrue: the module doc and the doc of `admit_attribute_type`, which say the filter keeps dates out by name, and the caller list, which names the filter's arm for dates. Step 2's worker or gates should take them.

For the human: nothing.

## Files read

- At a05e8d5b2:
  - Whole: `engine/src/attributes.rs`.
  - In parts: `kernel/src/publish/mod.rs`, `kernel/tests/skp_projection.rs`, `kernel/tests/publish.rs`, `engine/src/stream.rs`, `engine/src/fixture.rs`, `engine/README.md`, SKP-V0.md, ADR-023, ADR-034, `KNOWN-LIMITATIONS.md`, `rust-fmt.yml`, the shell's `publish.rs` and `capabilities/default.json`.
  - By search: the other kernel sources and tests, the workflows, `renderer/`, the shell's sources.
- At 9e267d1ac: ADV-2026-12-25-13 item 6; the filed draft's notes after the form; the plan node; the form of step 2 (by search); the ADR-017 section 4 list; the decisions of ADR-019 and ADR-020 (first parts); docs/09; AUTONOMY section 21; the human's three rules.
- The form, ADV-2026-12-25-20, and the enum and its `Display` in arrow-schema 58.4.0.

## Not read

ADR-017, ADR-019 and ADR-020 whole; the form of step 2 whole; the bundle viewer's reader; clippy's own lint list; the architect's report, which I did not look for.

## Departures

- My first table script printed the whole table and text A, then stopped with an error in its text half: its cut began at a doc comment that names the same impl. I did not edit it. A second script did the text half, and all its lines were true.
- One early search printed more than the tool shows. I reran it in narrower cuts and did not open the saved copy.
- My scripts, the hand-written test sketch and the pairs' output are in D:/wt-data/bundlecheck-fgate-1225/r. Nothing else was written.

REPORT PATH: state/consults/gates/2026-12-25-the-bundle-check-names-its-list-form-gate-reviewer.md

No call was refused.

---

**Filed by the custodian as the gate gave it, unchanged. It read the draft as corrected after ADV-2026-12-25-20 (sha256 b2af6321d0f476809699a8af5117a6273e58d6946190bed14d192e40b68df49a), which is not on main; the draft before that correction is.**
