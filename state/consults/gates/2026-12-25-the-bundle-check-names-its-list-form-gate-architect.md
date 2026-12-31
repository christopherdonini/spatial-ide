VERDICT: PASS WITH NOTES — the bundle check names its list, form gate, architect: blocking 1; corrections 16; the rulings' items kept 9 of 9; admitted today and refused after 0; refused today and admitted after 0; an export can change no; ADR-017 and ADR-023 consistent after yes; claims without a test 1; clauses true 14 of 16; for the human 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: form-draft-2.md against a05e8d5b2 (the draft is on no branch; code at a05e8d5b2f645ae444e5ab1414c9718d1ffe9e26, records at main 9e267d1ac5f883fa11794b644cff1dfeb2776281).

REPORT PATH: state/consults/gates/2026-12-25-the-bundle-check-names-its-list-form-gate-architect.md

By reading alone. Nothing was built or run. Every outcome of a test or a mutation below is a PREDICTION.

## What blocks

One matter, class Evidence, closed by pairs A1 to A4. No redesign.

**C4 is not held for types that carry a unit or a zone.** The helper has one sample for each of the 41 variants. Timestamp, Time32, Time64, Duration and Interval each have several forms. Suppose a later author admits only `Timestamp(Microsecond, None)`, the likely next step, and the one sample is in another unit or has a zone. The gate then refuses the sample, and N2 stays green (PREDICTION). No bundle would be wrong, because the check refuses such a type by default. But C4 says a test turns red, and M4 (`Date64`, which has no unit) does not show the gap. With 55 samples over the 41 variants, N2 meets every unit, each with and without a zone.

## 1. The mandate

| Item | Kept |
|---|---|
| -13 item 6: names the list, refuses the rest; after step 2; before any piece that admits a type | yes |
| -20 item 1, thirteen names | yes |
| 2, the `Date32` arm stays; hand back if clippy refuses | yes |
| 3, a dated note at the end of ADR-023, words ruled later | yes |
| 4, the whole piece | yes |
| 5, a node of its own for times and timestamps | yes in the form; see the advisor's list |
| 6, a dated line at both recorded mutations | yes |
| 7, T7's two loose words | yes |
| 8, export and posture in so many words | yes |

Nothing more than the mandate was found. **One reason under item 2 is partly untrue.** The form says the docs in `engine/src/attributes.rs` stay true if the arm stays. Two of them do. The doc of `not_publishable` does not: it counts "its four callers" and names, for the kernel, only "`admit_bundle_format`'s arm for dates". After the piece the last arm calls it too. I do not reopen item 2, since the arm can stay for the other docs. That one comment needs a few words, and the form forbids touching the file. Pairs A11 to A16 allow it.

## 2. Whose list is it, and may this piece hold it?

**Yes.** ADR-017 names `kernel/src/publish/` among the places that implement it. The human's ruling of 2026-09-24, recorded in ADR-023 section 2, says the check is owned by the bundle format, is enforced at the publish site, and is no second admission policy (paraphrase). Today the code is a list of three refusals. The piece makes it what those texts already call it, a check against a closed list.

**Admission is still in one place.** `resolve_projection` alone makes an `AdmittedProjection`. The check runs after it and can only take away.

**The two large text types leave both ADRs consistent.** ADR-017's list says what the format may carry. ADR-023's Note 2026-11-23 says what the engine offers. A bundle carries what is in both, 11 types. Naming 13 in the check copies ADR-017 as it stands. Naming 11 would have been the inconsistency.

**What a later author must do to publish one more kind.** The form tells this only in part ("the arm, N1, N2, and a new bundle version"). A5 adds the order:
1. A decision with a new bundle version (ADR-017 section 3; Corrigendum 3 closes version 1). That is the human's.
2. The gate, `admit_attribute_type`, with a note in ADR-023.
3. The size term in ADR-017 section 4's formula and in `attr_row_bytes` (`engine/src/stream.rs`).
4. The arm in `admit_bundle_format`, N1 and N2, with `BUNDLE_VERSION`, the viewer's `SUPPORTED_BUNDLE_VERSION` and `verify-bundle`.
5. The list in brackets in text A, which the filter shares.
6. SKP-V0 section 9.5 and KNOWN-LIMITATIONS items 59 and 112.

`LargeUtf8` and `Utf8View` are different. The gate's admission alone makes them publishable, with no new version. N2 then goes red until somebody decides (PREDICTION).

## 3. Can anything an export sends change?

- **No bundle admitted today is refused.** The check changes only for the 25 types of the table's last row. The gate refuses each of them first, in every unit and zone.
- **None refused today is admitted.** In the check, no type moves from refused to admitted.
- **What an export sends does not change.** `admit_bundle_format` returns only Ok or a refusal. `columns()`, `build_operation()` and `stream_for_publish` take the projection, which the gate made. `preflight_pinless_parts` is the only way to partitions, manifest, sidecar and viewer.

The counts in the table: 11 + 2 + 1 + 1 + 1 + 25 = 41 is right as a sum and matches my knowledge of arrow-schema 58. The library's source is outside my folders. The helper's match with no last arm settles it when the tests compile.

## 4. Form class and size

The ruling's reasons hold. The piece adds an ADR note, changes a property under test, and passes 150 changed lines with its tests (AUTONOMY §21a, §21c). The extra samples fit under the ceiling of 180 test lines by my estimate.

## 5. Tests and mutations

- **C1:** N1, with M1, M2 and M3. N1 also catches a missing large text type.
- **C2:** follows from the table; N1, N2 and N3 hold its parts.
- **C3:** N1 (text A), the two kept text tests, T6, T7 and the order test. The new refusal in the check cannot be told from the gate's by its bytes, so the order rests on the order test, which uses an unknown name. That is enough.
- **C4:** what N2 and M4 show, once A1 to A4 are in.
- **C5:** by construction, and by the golden partition test. That golden file holds one text column.

**What nobody tests:**
- the bytes of a published number or boolean column against a golden file. This is true today and not made worse;
- a decimal's precision, a fixed width or a list's child type, each with one sample. A1 states this limit;
- a removed call loop is caught by T6 and the live `Float32` test (PREDICTION).

N3 covers five columns. A file with all eleven publishable types already exists in the fixture writer (`AttributeMode::FilterWitness`: those eleven and `f32`). A8 and A9 use it at no cost in files. Eleven is under the limit of 32 columns.

**M1 to M5:** I agree with each expected result. M5's order is safe, because the arms are disjoint.

**Invalidators and block-on-sight lines:** sound. "A list in N1 or N2 built from the function under test" is the right one to have.

**R1 names "clippy and fmt with the settings CI uses".** No workflow at a05e8d5b2 runs clippy: the only mention under `.github` is a comment in `rust-fmt.yml` that its job does not claim it. A10. The lint for equal arms is off by default, from my knowledge and not run.

**Order:** dates node, step 2, this piece, then the times and timestamps node. No circle. The node on kinds and units has no `depends_on`, and its form keeps `projectable` and the bundle unchanged, so it is free of this order.

## 6. The constitution where touched

- **docs/01, principle 8 and the CRS rule:** kept. Nothing is converted, a refusal names column and type. No transform is touched.
- **docs/02 and ADR-017:** kept. The list belongs to the format; the engine's gate is not taught about bundles.
- **docs/04 and docs/10:** kept. No command, wire shape or data on the control plane changes.
- **docs/05:** kept. No resource type or metadata changes.
- **docs/09:** kept, see topic 10.
- **ADR-006:** publish stays class 3, an external side effect behind approval. Unchanged.
- **docs/08:** no claim. One match on each column at preflight is no budget risk.
- **Seam rule:** kernel calls `not_publishable` and N2 calls `admit_attribute_type`, both `pub` and both read. No new `pub` item.

## 7. What else becomes untrue

Searched over docs/, protocol/, engine/, kernel/, frontends/ and KNOWN-LIMITATIONS.md.

| Place | Finding |
|---|---|
| doc of `admit_bundle_format`; T7's doc and message; ADR-023 Note 2026-12-25 item 2 | in the form |
| doc of `not_publishable`, `engine/src/attributes.rs` | **missing in the form**: the list of callers is no longer whole. A11 to A16 |
| recorded mutation at the live `Float32` test in `kernel/tests/skp_projection.rs` | same "falls through" words as the dictionary test; the form names only the latter. A dated observation, it stays. A7 |
| module doc and doc of `admit_attribute_type` in the same engine file | stay true |
| comment at the call site; SKP-V0 sections 9.4 to 9.6; `frontends/shell/src/skp/types.ts`; engine/README; ADR-021's notes | stay true |
| KNOWN-LIMITATIONS items 59 and 112 | stay true |

Words for the engine comment, replacing the last line of that list of callers (not the human's wording):
> `kernel/src/publish`'s `admit_bundle_format`'s arms for dates and for every type it does not name.

Clauses: "four callers" stays true, counted as functions; "arms for dates" is the `Date32` arm; "for every type it does not name" is the last arm.

## 8. The clause tables

**The note for ADR-023**

| Clause | Finding | Symbol |
|---|---|---|
| the check names the types of the closed list | true | first arm of `admit_bundle_format` |
| and refuses every other type | true | its four other arms |
| the last clause of item 2 of the Note 2026-12-25 no longer holds | true | last arm |
| a type the list does not name stays out also when displayed | true | last arm |
| "unless that list changes" | **untrue** | version 1 gains no type; a change takes a new version (ADR-017 section 3, Corrigendum 3) |
| no type a user can publish changes | true | topic 3 |
| no text a user can meet changes | true | the gate speaks first |
| ADR-017 is not edited | true | section 7 of the form |

Words I propose. The authority line follows the earlier notes of that file:
> **Note ____ (Proposed; its words ruled by the advisor under the delegation of 2026-11-13): the bundle check names its list.**
> 1. The bundle check (`admit_bundle_format`) names the types of ADR-017 section 4's closed list and refuses every other type. The last clause of item 2 of the Note 2026-12-25, that the bundle check lets through a type it does not name, no longer holds. The sentence before that clause stands: a later admission is still considered in both places.
> 2. A type that the list does not name stays out of a version-1 bundle, also when it is admitted for display. To carry one more type takes a new bundle version (ADR-017, section 3 and Corrigendum 3). `LargeUtf8` and `Utf8View` are on the list and are not admitted for display (Note 2026-11-23), so no bundle carries them today.
> 3. No type that a user can publish changes, and no text that a user can meet. ADR-017 is not edited.

The clauses I added: "the sentence before that clause stands" is true, because the filter and the check each still decide (`filterable_column_type`, `admit_bundle_format`). "Takes a new bundle version" is ADR-017 as cited. "On the list and not admitted" is the first arm against `admit_attribute_type`, whose last arm refuses both.

**The doc of the check**

| Clause | Finding | Symbol |
|---|---|---|
| admits exactly the types of the list | true | first arm |
| named in the first arm | true | first arm |
| refuses every other type | true | other arms |
| a dictionary and `Float32` with the texts above | true | their arms |
| a date and any type not named with the text of `not_publishable` | true | `Date32` and last arm |
| never widens what `resolve_projection` admits | true | call order in `preflight_pinless_parts`; "above" is loose, the method is the engine's |
| stays refused here also when displayed | true | last arm |
| "until the format's own list changes" | **untrue** | the arm does not follow the ADR; somebody must edit it |

Words I propose, from "Admits (returns `Ok`) for every other type" to the end of that doc:
> Admits exactly the types of ADR-017 section 4's closed list, named in the first arm, and refuses every other type: a dictionary and `Float32` with the texts above, a date and any type it does not name with the text of `not_publishable`. Admission stays the one function: `preflight_pinless_parts` calls this after `resolve_projection`, so a column is published only when both admit it. `LargeUtf8` and `Utf8View` are on the list, and `resolve_projection` refuses them today. A type the list does not name stays refused here, also when it is admitted for display. To carry one more takes a new bundle version first (ADR-017, section 3), then this arm and the written lists in this module's tests.

The clauses I added are true by the call site, by the gate's last arm, and by ADR-017 section 3; the last holds once N1 and N2 exist.

**The place.** The end of ADR-023 is right. The clause that becomes untrue stands there, and its section 2 places the check. ADR-017 section 4 already says the rule and stays as it is by the human's ruling. None of these sentences is the human's wording.

## 9. The human's three rules of 2026-12-17

- An operation says beside its button which records it will use: not touched. The publish dialog and its counts stay.
- Scrolling leaves a closed control alone: not touched. No control changes.
- Opening a tool leaves the map where it is: not touched. No tool or map code changes.

## 10. Posture, after opening the texts

- (a) docs/09: changes nothing. Publish stays its own capability with approval; one refusal is added behind the gate.
- (b) Data-plane admission (ADR-019, ADR-020): changes nothing. No ticket, origin, token or socket.
- (c) What the page may call: changes nothing. No command is added; `capabilities/default.json` keeps its three permissions.

## Corrections

**A1** — section 3, the helper. BLOCKING

OLD
```
Helper in the module's tests, `one_of_every_type()`: 41 sample values, and a match with no last arm that gives each variant a number. The tests assert that every number from 0 to 40 is seen. Its limit: a new variant stops the test build at the match, and whoever adds the number must add the sample. A comment says so.
```
NEW
```
Helper in the module's tests, `samples_of_every_type()`: 55 sample values over the 41 variants, and a match with no last arm that gives each variant a number. Timestamp has 8 samples (4 units, each with no zone and with "UTC"), Time32 has 2 (second, millisecond), Time64 has 2 (microsecond, nanosecond), Duration has 4 (every unit), Interval has 3 (every unit), and each of the other 36 variants has one. The dictionary sample is over Utf8. The tests assert that every number from 0 to 40 is seen. Its limits, said in a comment: a new variant stops the test build at the match, and whoever adds the number must add the sample; a decimal's precision and scale, a fixed width and a nested type's child have one sample each, so a later admission of only some of those needs its own sample.
```

**A2** — section 4, N1. BLOCKING

OLD
```
| N1 | `the_bundle_check_admits_adr_017_section_4s_closed_list_and_no_other_type` in `kernel/src/publish/mod.rs` | Of the 41 samples, those that pass are exactly the 13 names, written out. Each of the 25 types of the table's last row is refused with column and whole text A, the fixed words written out in the test and not built from `not_publishable` | **red** |
```
NEW
```
| N1 | `the_bundle_check_admits_adr_017_section_4s_closed_list_and_no_other_type` in `kernel/src/publish/mod.rs` | Of all samples, the types that pass are exactly the 13 names, written out. Every sample of the 25 types of the table's last row, each unit and zone among them, is refused with column and whole text A, the fixed words written out in the test and not built from `not_publishable` | **red** |
```

**A3** — section 4, N2. BLOCKING

OLD
```
| N2 | `every_type_admitted_for_display_is_carried_or_refused_by_name_in_a_bundle` in the same file | Asks `spatial_engine::attributes::admit_attribute_type` for all 41. Of those it admits, the carried ones are exactly 11 names and the refused ones exactly `Float32`, `Date32` and the dictionary, both lists written out. The message prints the type that is in neither | green, a guard |
```
NEW
```
| N2 | `every_type_admitted_for_display_is_carried_or_refused_by_name_in_a_bundle` in the same file | Asks `spatial_engine::attributes::admit_attribute_type` for every sample, each unit and zone among them. Of those it admits, the carried ones are exactly 11 names and the refused ones exactly `Float32`, `Date32` and the dictionary, both lists written out. The message prints the type that is in neither, with its unit and zone | green, a guard |
```

**A4** — section 4, M4. BLOCKING

OLD
```
| M4 | `D::Date64` added to the first arm of `admit_attribute_type` (engine, for the run only) | N2 red naming Date64; engine tests may be red as well |
```
NEW
```
| M4 | two runs, each alone, in the first arm of `admit_attribute_type` (engine, for the run only): (a) `D::Date64` added; (b) `D::Timestamp(arrow::datatypes::TimeUnit::Microsecond, None)` added | (a) N2 red naming Date64; (b) N2 red naming the timestamp in microseconds with no zone; engine tests may be red as well |
```

**A5** — section 2, after the table of ways. NOT BLOCKING

OLD
```
The gate admits more than the format carries, and the list belongs to the format (ADR-017), so it is not derived. The enum is not marked `non_exhaustive`, so a match without a last arm would compile. It would put about 28 more names into product code, and a library update that adds a variant would stop the product build. Once the default is to refuse, it adds no safety. The exhaustive match therefore sits in a test helper, where a new variant stops only the build of the tests.
```
NEW
```
The gate and the list differ both ways: the gate admits `Float32`, `Date32` and dictionaries, which the list does not name, and the list names `LargeUtf8` and `Utf8View`, which the gate refuses. The list belongs to the format (ADR-017), so it is not derived. The enum is not marked `non_exhaustive`, so a match without a last arm would compile. It would put 25 more names into product code, and a library update that adds a variant would stop the product build. Once the default is to refuse, it adds no safety. The exhaustive match therefore sits in a test helper, where a new variant stops only the build of the tests.

**To publish one more kind later**, in this order: (1) a decision with a new bundle version (ADR-017 section 3 and Corrigendum 3), which is the human's; (2) the gate, with a note in ADR-023; (3) the size term in ADR-017 section 4's formula and in `attr_row_bytes`; (4) the arm in `admit_bundle_format`, N1 and N2, with the version constants of the kernel and of the viewer; (5) the list in brackets in text A, which the filter shares; (6) SKP-V0 section 9.5 and KNOWN-LIMITATIONS items 59 and 112. The two large text types need no new version: the gate's admission alone makes them publishable, and N2 goes red until somebody decides (PREDICTION).
```

**A6** — section 2, the chosen way. NOT BLOCKING

OLD
```
| Named in the check (chosen) | nothing in the check; N2's written lists are edited | the arm, N1, N2, and a new bundle version | refused; N2 red by its name |
```
NEW
```
| Named in the check (chosen) | nothing in the check; N2's written lists are edited | the arm, N1, N2, and a new bundle version | refused, or carried if it is one of the two large text types, which the list names; N2 red by its name either way |
```

**A7** — section 2, comments. NOT BLOCKING

OLD
```
Comments: the recorded mutation M5 of dates step 1 stands at T6 and at T7. Each gets one dated line saying that since this piece the last arm refuses as well, so that mutation no longer turns the test red, and naming M5 of this form. The recorded mutation at the dictionary test speaks of a fall through to `_ => Ok(())`. It is a dated observation and stays; that test still goes red under it, by its text (PREDICTION).
```
NEW
```
Comments: the recorded mutation M5 of dates step 1 stands at T6 and at T7. Each gets one dated line saying that since this piece the last arm refuses as well, so that mutation no longer turns the test red, and naming M5 of this form. Two more recorded mutations speak of a fall through to `_ => Ok(())`: at the dictionary test in `kernel/src/publish/mod.rs` and at the live `Float32` test in `kernel/tests/skp_projection.rs`. Both are dated observations and stay; each test still goes red under its mutation, by its text (PREDICTION).
```

**A8** — section 4, N3. NOT BLOCKING

OLD
```
| N3 | `a_file_with_text_number_and_boolean_columns_still_passes_publish_preflight` in `kernel/tests/skp_projection.rs` | `preflight_pinless` is Ok for those five columns with a valid style | green, a guard |
```
NEW
```
| N3 | `a_file_with_text_number_and_boolean_columns_still_passes_publish_preflight` in `kernel/tests/skp_projection.rs` | `preflight_pinless` is Ok, with a valid style, for the eleven columns `zone`, `flag`, `i8`, `i16`, `i32`, `i64`, `u8`, `u16`, `u32`, `u64` and `f64`, one of each type that a bundle carries | green, a guard |
```

**A9** — section 3, first paragraph. NOT BLOCKING, goes with A8

OLD
```
No new file. N1 and N2 use constructed `DataType` values, the pattern the dictionary test already uses. N3 uses `multitype_fixture` of `kernel/tests/skp_projection.rs`. The worker first confirms that its columns `zone`, `area`, `i64`, `flag` and `text` have the types their names suggest and says so in the report.
```
NEW
```
No new file. N1 and N2 use constructed `DataType` values, the pattern the dictionary test already uses. N3 writes a file as `multitype_fixture` of `kernel/tests/skp_projection.rs` does, with `AttributeMode::FilterWitness` in place of `MultiType`. That mode, in `engine/src/fixture.rs`, has one column of each of the 11 types and `f32`. N3 asserts from the opened file's schema that its eleven columns have the 11 types.
```

**A10** — section 6, R1. NOT BLOCKING

OLD
```
- R1: the test suites of the engine, kernel and renderer crates, then clippy and fmt with the settings CI uses.
```
NEW
```
- R1: the test suites of the engine, kernel and renderer crates, then fmt with the settings CI uses, and clippy for the kernel crate with its default lints. No CI job runs clippy at a05e8d5b2. The report compares clippy's output with the base's, so that only what this piece adds counts.
```

A11 to A16 are one matter: the comment in the engine that becomes incomplete.

**A11** — section 2, the `Date32` arm. NOT BLOCKING

OLD
```
**The `Date32` arm stays**, although it now gives what the last arm gives. The docs in `engine/src/attributes.rs` and the dated note in SKP-V0.md section 9.5 name that arm, and stay true with it. The cost: removing the arm no longer turns a test red (section 4, M5).
```
NEW
```
**The `Date32` arm stays**, although it now gives what the last arm gives. The docs in `engine/src/attributes.rs` and the dated note in SKP-V0.md section 9.5 name that arm, and stay true with it, one excepted. The doc of `not_publishable` lists its callers and names for the kernel only the arm for dates; the last arm now calls it too. The last line of that list becomes: "`kernel/src/publish`'s `admit_bundle_format`'s arms for dates and for every type it does not name." It is a comment; no code of the engine changes. The cost of keeping the arm: removing it no longer turns a test red (section 4, M5).
```

**A12** — section 5, declared unchanged. NOT BLOCKING

OLD
```
- everything under `engine/`, `protocol/`, `renderer/` and `frontends/`; ADR-017 and `bundle_version`; the manifest, the sidecar and the viewer; the order of refusals and every refusal text; the branch `release/v0.2`;
```
NEW
```
- everything under `engine/` (the one comment line of section 2 aside), `protocol/`, `renderer/` and `frontends/`; ADR-017 and `bundle_version`; the manifest, the sidecar and the viewer; the order of refusals and every refusal text; the branch `release/v0.2`;
```

**A13** — section 6, stops. NOT BLOCKING

OLD
```
- a second product file or a fourth file is needed;
```
NEW
```
- a second product file is needed for anything but the one comment line of section 2, or a fifth file is needed;
```

**A14** — section 7, files. NOT BLOCKING

OLD
```
| Files | 3 | 3 | 4 |
```
NEW
```
| Files | 4 | 4 | 5 |
```

**A15** — section 7, the list of files. NOT BLOCKING

OLD
```
Files: `kernel/src/publish/mod.rs`, `kernel/tests/skp_projection.rs`, `docs/adr/ADR-023-*`. This form and its amendments are counted apart.
```
NEW
```
Files: `kernel/src/publish/mod.rs`, `kernel/tests/skp_projection.rs`, `docs/adr/ADR-023-*`, and `engine/src/attributes.rs` for one comment line. This form and its amendments are counted apart.
```

**A16** — section 8. NOT BLOCKING

OLD
```
- An edit of ADR-017, `bundle_version`, the manifest, the viewer, `protocol/`, `engine/src/`, or a line above the new note in ADR-023.
```
NEW
```
- An edit of ADR-017, `bundle_version`, the manifest, the viewer, `protocol/`, `engine/src/` (the one comment line of section 2 aside), or a line above the new note in ADR-023.
```

## To the advisor, in one place

1. The note for ADR-023 and the doc of the check: one untrue clause in each, with words in topic 8.
2. The blocking pairs A1 to A4.
3. ADV-2026-12-25-20 item 2: the arm can stay, but one of the engine docs does not stay whole. A11 to A16 allow one comment line in a fourth file. If the advisor prefers three files, that comment stays incomplete and the form must say so.
4. The form says the times and timestamps node is in the plan. At 9e267d1ac I found no such node in `governance/PLAN.yaml`. It must be there when the form is committed, and the piece's node then carries its gate line.
5. Step 2 depends on the dates node, which also holds times and timestamps today. For step 2 to start, that node must be able to close at step 1's merge, or its dependency must be read as met by step 1. The new node then carries the rest.

For the human: nothing.

## Files read

- The form draft and ADV-2026-12-25-20, whole. Records: ADV-2026-12-25-13, ADV-2026-12-24-37, lead-data's draft, the human's message of 2026-12-17, AUTONOMY sections 20 to 22 in part, the nodes concerned in PLAN.yaml, the forms of step 2 and of kinds and units by search.
- ADR-017 and ADR-023 whole; ADR-019 and ADR-020, their first 90 lines; ADR-021's notes in part; docs/01 and docs/09 whole; docs/02, 04, 05, 10 by search; SKP-V0 sections 9.3 to 9.6.
- `kernel/src/publish/mod.rs`, `engine/src/attributes.rs`, `engine/src/fixture.rs`, `engine/src/stream.rs`, `engine/src/predicate.rs`, `kernel/tests/skp_projection.rs`, all in the parts concerned; `kernel/tests/publish_partition_golden.rs` whole; `renderer/bundle-viewer/src/partition.ts` and `manifest.ts`, `renderer/src/compiled.rs`, `frontends/shell/src-tauri/src/publish.rs` in part; `capabilities/default.json`; KNOWN-LIMITATIONS by search.

## What I did not read

The source of arrow-schema; the other gate's report (not looked for); the rest of KNOWN-LIMITATIONS and of the large source files; any run or log.

## Departures

Two searches named a file that does not exist (docs/09 and ADR-023 under wrong names). Both files were then found and read. Some long lines were cut in search output; what I needed of them was asked again in a narrower form.

No call was refused.

---

**Filed by the custodian as the gate gave it, unchanged. It read the draft as corrected after ADV-2026-12-25-20 (sha256 b2af6321d0f476809699a8af5117a6273e58d6946190bed14d192e40b68df49a), which is not on main; the draft before that correction is.**
