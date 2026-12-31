# The bundle check names its list: preregistration

Path: governance/forms/kernel/THE-BUNDLE-CHECK-NAMES-ITS-LIST-PREREGISTRATION.md
Node: `the-bundle-check-lets-through-a-column-type-that-nobody-named`, class (c), lane publish-viewer.
Rulings: ADV-2026-12-25-13 item 6; ADV-2026-12-25-20 (the drafter's six points, settled before the form gates); ADV-2026-12-25-22 (the one ruling after both form gates: the words of the note and of the check's doc, and the fourth file). Source: finding F7 of the architect's build gate of dates shown, step 1.
Form class: full (section 7).
Base: ____ (main after step 2 of dates is merged; filled in before the first code commit). Drafted from a reading at a05e8d5b2.
Reuse lookup, byte for byte: `No prior art recorded for "bundle export allow-list of column types". Research it before planning an implementation.` This form plans no import and no dependency. The list is ADR-017's own.

## 0. Disclosure

- Drafted by reading alone. Nothing was built or run. Every outcome of a test or a mutation below is a PREDICTION.
- Code was read at a05e8d5b2, not at the base. Before the first commit the worker compares `admit_bundle_format`, its call site and T7 at the base with section 2. A difference is an amendment, not a silent adjustment.
- The type list was read in the source of arrow-schema 58.4.0. The workspace asks for `arrow = "58"`.
- The drafter reviews nothing of this piece.

## 1. Claims

C1. `admit_bundle_format` admits exactly the 13 types of ADR-017 section 4's closed list, by name, and refuses every other type.
C2. No bundle admitted today is refused, and none refused today is admitted.
C3. The projection gate still comes first, and every refusal text stays the same to the byte.
C4. A type that is admitted for display and not considered for the bundle turns a test red by that type's name: every variant, and where a variant holds a time unit, an interval unit or a time zone, every unit, with and without a zone. An admission narrower than a sample (one precision, one width, one nested type, one zone by its name) can pass the test unseen; the check refuses that type all the same.
C5. What an export sends does not change: partitions, manifest, sidecar and viewer.

Not claimed: that a user sees any difference; that dates, `Float32` or dictionaries become publishable; anything about macOS or Linux.

### The rule in one table

"Gate" is `resolve_projection`, which ends in `admit_attribute_type`. "Check" is `admit_bundle_format`. A column is in a bundle only when both admit it. The check sees only types the gate has admitted.

| Arrow type | Gate today and after | Check today | Check after | Text at publish, today and after |
|---|---|---|---|---|
| Utf8, Boolean, Int8, Int16, Int32, Int64, UInt8, UInt16, UInt32, UInt64, Float64 (11) | admits | lets through | admits, named | none |
| LargeUtf8, Utf8View (2) | refuses | lets through | admits, named | A, from the gate |
| Float32 (1) | admits | refuses | refuses | F, from the check |
| Date32 (1) | admits | refuses | refuses | A, from the check |
| Dictionary (1), over a type of the first row or Float32 | admits | refuses | refuses | D, from the check |
| Dictionary over a date or any other type | refuses | refuses | refuses | D, from the gate |
| Null, Float16, Timestamp, Date64, Time32, Time64, Duration, Interval, Binary, FixedSizeBinary, LargeBinary, BinaryView, List, ListView, FixedSizeList, LargeList, LargeListView, Struct, Union, Decimal32, Decimal64, Decimal128, Decimal256, Map, RunEndEncoded (25) | refuses | **lets through** | **refuses** | A, from the gate |

11 + 2 + 1 + 1 + 1 + 25 = 41, every variant of `DataType`.

- A: "type is {ty}, which is not in the admissible set for a published attribute (utf8, boolean, the 8/16/32/64-bit integers, float64)" (`spatial_engine::attributes::not_publishable`)
- F: the `Float32` text in `admit_bundle_format`, unchanged.
- D: the dictionary text, the same in the gate and in the check, unchanged.

How C2 follows. Only the last row changes in the check, from letting through to refusing, so nothing refused today is admitted. The gate refuses every type in that row before the check is asked, so nothing admitted today is refused. Admitted end to end: the 11 of the first row, before and after.

## 2. The change

One product function, `admit_bundle_format` in `kernel/src/publish/mod.rs`:

```rust
match ty {
    // ADR-017 section 4's closed list, by name.
    D::Utf8 | D::LargeUtf8 | D::Utf8View | D::Boolean
    | D::Int8 | D::Int16 | D::Int32 | D::Int64
    | D::UInt8 | D::UInt16 | D::UInt32 | D::UInt64
    | D::Float64 => Ok(()),
    D::Dictionary(_, _) => /* as today */,
    D::Float32 => /* as today */,
    D::Date32 => /* as today */,
    _ => Err(PublishError::Engine(
        spatial_engine::attributes::not_publishable(column, ty),
    )),
}
```

**The text for a type it does not name.** Text A fits. It names the type, and its list in brackets is what publish accepts today. No new string is owed. The records read do not show A to be the human's wording; its doc says it was copied from the rendering at an earlier commit of main. No user can reach this new refusal: the gate refuses the same types first, with the same bytes. A test reaches it by calling the private function from the module's own tests.

**One list or two.** Two, on purpose.

| Way | When a type is admitted for display | When the format's list changes | Forgotten type |
|---|---|---|---|
| Named in the check (chosen) | nothing in the check; N2's written lists are edited | the arm, N1, N2, and a new bundle version | refused, or carried if it is one of the two large text types, which the list names; N2 red by its name either way |
| Derived from the gate | the bundle follows by itself, which is the fault to close | not possible apart from the gate | exported without a decision |
| Match with no last arm | an arm already exists and says refused | as chosen | build stops only for a new library variant |

The gate and the list differ both ways: the gate admits `Float32`, `Date32` and dictionaries, which the list does not name, and the list names `LargeUtf8` and `Utf8View`, which the gate refuses. The list belongs to the format (ADR-017), so it is not derived. The enum is not marked `non_exhaustive`, so a match without a last arm would compile. It would put 25 more names into product code, and a library update that adds a variant would stop the product build. Once the default is to refuse, it adds no safety. The exhaustive match therefore sits in a test helper, where a new variant stops only the build of the tests.

**To publish one more kind later**, in this order: (1) a decision with a new bundle version (ADR-017 section 3 and Corrigendum 3), which is the human's; (2) the gate, with a note in ADR-023; (3) the size term in ADR-017 section 4's formula and in `attr_row_bytes`; (4) the arm in `admit_bundle_format`, N1 and N2, with the version constants of the kernel and of the viewer; (5) the list in brackets in text A, which the filter shares; (6) SKP-V0 section 9.5 and KNOWN-LIMITATIONS items 59 and 112. The two large text types need no new version: the gate's admission alone makes them publishable, and N2 goes red until somebody decides (PREDICTION).

**The `Date32` arm stays**, although it now gives what the last arm gives. The docs in `engine/src/attributes.rs` and the dated note in SKP-V0.md section 9.5 name that arm, and stay true with it, one excepted. The doc of `not_publishable` lists its callers and names for the kernel only the arm for dates; the last arm now calls it too. The last line of that list, as step 2 of dates leaves it, becomes: "`kernel/src/publish`'s `admit_bundle_format`'s arms for dates and for every type it does not name." It is a comment; no code of the engine changes. The cost of keeping the arm: removing it no longer turns a test red (section 4, M5).

**Order of refusals.** Unchanged. The one call site is in `preflight_pinless_parts`, straight after `resolve_projection`. The gate comes first and keeps its text to the byte. The arms are disjoint, so their order cannot matter.

**What an export sends.** Nothing changes. The function returns a yes or a refusal and builds no part of a bundle.

### Words that become untrue

1. The doc of `admit_bundle_format` (the words of the worker of dates step 1): "Admits (returns `Ok`) for every other type: this function refuses and admits nothing else" and "**It lets through a type it does not name**, so a later admission must be considered here by name." From the first of these to the end of that doc the words become those of the architect's form gate, ruled in ADV-2026-12-25-22 (item 2):
   > Admits exactly the types of ADR-017 section 4's closed list, named in the first arm, and refuses every other type: a dictionary and `Float32` with the texts above, a date and any type it does not name with the text of `not_publishable`. Admission stays the one function: `preflight_pinless_parts` calls this after `resolve_projection`, so a column is published only when both admit it. `LargeUtf8` and `Utf8View` are on the list, and `resolve_projection` refuses them today. A type the list does not name stays refused here, also when it is admitted for display. To carry one more takes a new bundle version first (ADR-017, section 3), then this arm and the written lists in this module's tests.
2. The doc of T7: "its last arm lets through what it does not name, so a later admission must add its type to this list." It goes with T7's second half (section 4).
3. ADR-023, Note 2026-12-25, item 2, the last clause: "the bundle check lets through a type it does not name." These are the advisor's words (ADV-2026-12-24-37 item 2). No line is edited. A dated note is added at the end of the file. Its words are ruled in ADV-2026-12-25-22 (item 1); the one blank is the date of the commit that adds it:
   > ## Note ____ (Proposed; its words ruled by the advisor under the delegation of 2026-11-13) — the bundle check names its list
   >
   > *Appended while this ADR is Proposed. Authority: the advisor's rulings ADV-2026-12-25-13, item 6, ADV-2026-12-25-20 and ADV-2026-12-25-22, under the human's delegation of 2026-11-13, not the human's words. No line above is edited. Implementation: `governance/forms/kernel/THE-BUNDLE-CHECK-NAMES-ITS-LIST-PREREGISTRATION.md`.*
   >
   > 1. The bundle check (`admit_bundle_format`) names the types of the closed list in section 4 of ADR-017 and refuses every other type. The last clause of item 2 of the Note 2026-12-25, that the bundle check lets through a type it does not name, no longer holds. The words before that clause stand: a later admission has to be considered in both places by name.
   > 2. An attribute column of a type that the list does not name stays out of a version-1 bundle, also when that type is admitted for display. To carry such a type takes a new bundle version (ADR-017, section 3 and Corrigendum 3). `LargeUtf8` and `Utf8View` are on the list and are not admitted for display (Note 2026-11-23), so no bundle carries them today.
   > 3. No type that a user can publish changes, and no text that a user can meet. ADR-017 is not edited.

Comments: the recorded mutation M5 of dates step 1 stands at T6 and at T7. Each gets one dated line saying that since this piece the last arm refuses as well, so that mutation no longer turns the test red, and naming M5 of this form. Two more recorded mutations speak of a fall through to `_ => Ok(())`: at the dictionary test in `kernel/src/publish/mod.rs` and at the live `Float32` test in `kernel/tests/skp_projection.rs`. Both are dated observations and stay; each test still goes red under its mutation, by its text (PREDICTION).

## 3. Fixtures

No new file. N1 and N2 use constructed `DataType` values, the pattern the dictionary test already uses. N3 writes a file as `multitype_fixture` of `kernel/tests/skp_projection.rs` does, with `AttributeMode::FilterWitness` in place of `MultiType`. That mode, in `engine/src/fixture.rs`, has one column of each of the 11 types and `f32`. N3 asserts from the opened file's schema that its eleven columns have the 11 types.

Helper in the module's tests, `samples_of_every_type()`: 55 sample values over the 41 variants, and a match with no last arm that gives each variant a number. Timestamp has 8 samples (4 units, each with no zone and with "UTC"), Time32 has 2 (second, millisecond), Time64 has 2 (microsecond, nanosecond), Duration has 4 (every unit), Interval has 3 (every unit), and each of the other 36 variants has one. The dictionary sample is `Dictionary(Int32, Utf8)`, whose value type the gate admits; N2 needs that. The tests assert that every number from 0 to 40 is seen. Its limits, said in a comment: a new variant stops the test build at the match, and whoever adds the number must add the sample; a decimal's precision and scale, a fixed width and a nested type's child have one sample each, so a later admission of only some of those needs its own sample.

## 4. Tests and mutations

| | Test | Asserts | On the base (PREDICTION) |
|---|---|---|---|
| N1 | `the_bundle_check_admits_adr_017_section_4s_closed_list_and_no_other_type` in `kernel/src/publish/mod.rs` | Of all samples, the types that pass are exactly the 13 names, written out. Every sample of the 25 types of the table's last row, each unit and zone among them, is refused with column and whole text A, the fixed words written out in the test and not built from `not_publishable` | **red** |
| N2 | `every_type_admitted_for_display_is_carried_or_refused_by_name_in_a_bundle` in the same file | Asks `spatial_engine::attributes::admit_attribute_type` for every sample, each unit and zone among them. Of those it admits, the carried ones are exactly 11 names and the refused ones exactly `Float32`, `Date32` and the dictionary, both lists written out. The message prints the type that is in neither, with its unit and zone | green, a guard |
| N3 | `a_file_with_text_number_and_boolean_columns_still_passes_publish_preflight` in `kernel/tests/skp_projection.rs` | `preflight_pinless` is Ok, with a valid style of the test's own (the test file holds none), for the eleven columns `zone`, `flag`, `i8`, `i16`, `i32`, `i64`, `u8`, `u16`, `u32`, `u64` and `f64`, one of each type that a bundle carries | green, a guard |

T7 changes. Its first half, the date's whole text, stays with the test's name. Its second half, the hand-written list of what the gate admits, is replaced by N2, which asks the gate itself. With it go two loose words of that test: its doc and its message speak of exactly ADR-017 section 4's closed list, while eleven of the list's 13 types are fed in (ADV-2026-12-25-20 item 7). No other existing assertion changes. These stay unedited: the `Float32` and dictionary tests; `publish_refuses_float32_and_dictionary_columns_at_preflight_as_a_bundle_format_restriction_with_todays_text`; T6 `publish_refuses_a_date_column_at_preflight_with_todays_text` (its comment line aside); the order test `publish_refuses_a_multi_failure_list_by_shared_admission_before_the_bundle_format_restriction`; and `kernel/tests/publish_partition_golden.rs`.

Mutations, each applied alone, run, reverted, and recorded with the changed line:

| | Change | Expected (PREDICTION) |
|---|---|---|
| M1 | the last arm back to `_ => Ok(())` | N1 red |
| M2 | `D::Date64` added to the named arm | N1 red |
| M3 | `D::Boolean` removed from the named arm | N1, N2 and N3 red |
| M4 | two runs, each alone, in the first arm of `admit_attribute_type` (engine, for the run only): (a) `D::Date64` added; (b) `D::Timestamp(arrow::datatypes::TimeUnit::Microsecond, None)` added | (a) N2 red naming Date64; (b) N2 red naming the timestamp in microseconds with no zone; engine tests may be red as well |
| M5 | `D::Date32` moved from its own arm to the named arm | N1, N2, T6 and T7 red |

M4 is the proof of C4: it is the later author who admits a type for display and forgets the bundle.

## 5. Predictions, declared unchanged, invalidators, falsification

Predictions: N1 red on the base, N2 and N3 green on it. All green after the change. M1 to M5 as in the table. The golden partition test passes unedited.

Declared unchanged:
- everything under `engine/` (the one comment line of section 2 aside), `protocol/`, `renderer/` and `frontends/`; ADR-017 and `bundle_version`; the manifest, the sidecar and the viewer; the order of refusals and every refusal text; the branch `release/v0.2`;
- the human's three rules of 2026-12-17 (item 5 of that message), kept because no page changes. "An operation says which records it will use, and how many when that is known, beside its button.": the publish dialog is not touched. "Scrolling never changes a control that is not open.": no control is touched. "Opening a tool never moves the map.": no tool or map code is touched.

Posture:
- (a) docs/09: changes nothing. No export carries a type it did not carry, publish stays its own capability and class-3 approval is untouched. One refusal is added behind the gate.
- (b) The data plane's admission of a consumer (ADR-019, ADR-020): changes nothing. No ticket, origin, token or socket is touched.
- (c) What the page may call, its commands and `capabilities/`: changes nothing.

Invalidators:
- before the base, `admit_bundle_format`, its call site or the gate's admitted types differ from section 1's table;
- the workspace's arrow moves to a major version with other variants;
- ADR-017's list or the bundle version changes;
- a piece that admits a type for display merges first.

Falsified if: a request that passes preflight on the base is refused after; one refused on the base passes; a refusal text differs by a byte; or M4 leaves N2 green.

## 6. Instruments

- R0: the new tests on the base's product code: N1 red, N2 and N3 green.
- R1: the test suites of the engine, kernel and renderer crates; `cargo fmt --check` with the toolchain of `rust-fmt.yml`; clippy for the kernel crate with its default lints, its output compared with that of the base, so that only what this piece adds counts. No workflow runs clippy at a05e8d5b2, so CI does not refuse the kept `Date32` arm.
- R2: M1 to M5.

The time and log-size limit of each run is set in the brief from recorded durations; this form has none to cite. No app run, because nothing a user sees changes. No performance claim.

Stops, each handed back before anything further:
- any byte an export sends changes: to the advisor before any commit, because it is the human's by the ruling;
- a golden or an existing publish assertion outside T7 needs an edit;
- a second product file is needed for anything but the one comment line of section 2, or a fifth file is needed;
- a hard stop of section 7 is reached;
- a clause of the ruled words (the note, the check's doc) is found untrue: to the advisor before the merge request;
- clippy refuses the kept `Date32` arm: hand back, no `allow` added.

## 7. Ceilings

| | Expected | Ceiling | Hard stop |
|---|---|---|---|
| Files | 4 | 4 | 5 |
| Product lines (doc included) | about 30 | 45 | 60 |
| Test lines (added plus removed) | about 280 | 340 | 400 |
| Document lines | about 10 | 20 | 30 |

Files: `kernel/src/publish/mod.rs`, `kernel/tests/skp_projection.rs`, `docs/adr/ADR-023-*`, and `engine/src/attributes.rs` for one comment line. This form and its amendments are counted apart.

Form class full. Deciding clause: AUTONOMY §21a, since the piece adds an ADR note and changes a property currently under test (what T7 holds). The narrower class of §21b covers only documents, tests and polish, and this is product code. §21c's limit of 150 changed lines, tests counted, would be passed as well.

## 8. Block on sight

- A type in the named arm that is not in ADR-017 section 4, or one of its 13 missing.
- A last arm that returns `Ok`.
- The check asked before `resolve_projection`, or skipped on any publish path.
- A changed byte in an existing refusal text, or a new string.
- An edit of ADR-017, `bundle_version`, the manifest, the viewer, `protocol/`, `engine/src/` (the one comment line of section 2 aside), or a line above the new note in ADR-023.
- A list in N1 or N2 built from the function under test.
- A prediction written as an observation.

## 9. Gates and order

Gates: the architect and the reviewer on this form, then both on the build. Each form gate says in so many words whether anything an export sends can change, and whether posture (a), (b) and (c) change nothing (ADV-2026-12-25-20 item 8). Each build gate says in so many words, as the ruling asks, that no bundle admitted today is refused and that none refused today is admitted, and signs every clause of the note for ADR-023 and of the check's doc as true or not, because the note is joined from both form gates and no gate has signed it as it stands (ADV-2026-12-25-22 items 1 and 2). The commit of this form carries its node's gate line.

Order:
1. After step 2 of dates (ruling; `depends_on` already says so).
2. Before any piece that admits a type for display. The form of such a piece names this one as merged first. Showing times of day and timestamps has a node of its own in the plan, which depends on this piece (ADV-2026-12-25-20 item 5).
3. `type-names-and-units-shown-otherwise-than-written` admits no type and is free of this order.

## 10. Amendments

None. Append only.

### Amendment 1, 2026-12-27 (before any code: the base is named)

- **Base:** `eacdd1c3b0bd77cdd2fea063bf29c127fb999e51`, the merge of pull request 499, which holds step 2 of dates.
- **Compared with the reading at a05e8d5b2, as section 0 asks.** No file of `kernel/src/publish` differs, so `admit_bundle_format`, its call site and T7 are as section 2 reads them. ADR-017 and ADR-023 do not differ. The types that `admit_attribute_type` admits are the same. In `engine/src/attributes.rs` only comments differ, as step 2 of dates left them: the doc of `not_publishable` names three callers, and its last line is the one that section 2 replaces. `kernel/tests/skp_projection.rs` holds the new tests of step 2 of dates and its repaired older test; N3 is added beside them.
- No claim, test, mutation, ceiling or stop changes.

### Amendment 2, 2026-12-27 (the closing: after both build gates, before the merge request)

References and counts only. Classes 1 and 2 where a line says so.

- **Commits,** on the base of Amendment 1: `d48fc5ea90a7afd4f86939d0e8337dfa8aaef5a8` (the check and the tests), `671cc37e0c4628879e165a76bf5ab9e093e0e72a` (the recorded mutations and the note; the head that both gates read), `545e8271d0913284328dbb08c04262b720145bc1` (words only; the head of the merge request). No path of the piece has changed on main since the base, so main is not taken in.
- **Build gates,** both PASS WITH NOTES, nothing blocking: `state/consults/gates/2026-12-27-the-bundle-check-names-its-list-build-gate-reviewer.md` and `state/consults/gates/2026-12-27-the-bundle-check-names-its-list-build-gate-architect.md`. Each says that no bundle admitted today is refused and that none refused today is admitted, and signs every clause of the note and of the check's doc.
- **Words after the gates** (AUTONOMY section 31; no second gate), by ADV-2026-12-27-16: the doc of N1; one clause of the check's doc, which now speaks of an attribute column where section 2 of this form has a column; the last sentence of item 1 of the note at ADR-023, which now says which part of the older item is overtaken. The texts that section 2 quotes stand here as they were ruled on 2026-12-25. The custodian's script shows both files byte for byte equal to the gated ones with these three texts, and no changed line of the module that is not a doc comment.
- **Results against section 5** (class 1), in `state/consults/gates/2026-12-27-the-bundle-check-names-its-list-build-worker-report.md`: N1 red on the base, N2 and N3 green; all green after the change; M1 to M5 red as the table names them. The reviewer ran three of them again, and four of its own.
- **Size against section 7:** 4 files, 33 product lines, 304 test lines, 8 document lines. All are under the ceilings.
- **Departures** (class 2), none on a claim: the worker's seven are in its report. The dated lines at T6 and T7 say that the older mutation was read and not run.
- **Left for later:** one older comment of the dictionary test, PLAN node `a-kernel-test-comment-says-the-live-gate-refuses-date32`.
- **Checks at the head,** all green: L1 portable correctness · cargo test --workspace (ubuntu-24.04) 160975647315 and 160982885258, cargo test --workspace (windows-latest) 160975647777 and 160982884935, L1 portable correctness · cargo test --workspace (macos-latest) 160975647720 and 160982883705, tauri build (NSIS, build-only, no signing) / tauri build (NSIS, build-only, no signing) 160975648192 and 160975660663, typecheck · build · vitest · cargo test 160975647895 and 160975660466, test · verify:plan · queue/site drift 160975647738 and 160975660438, cargo fmt --check (workspace and src-tauri) 160975647771 and 160975660273, every commit is signed off 160975660252, cfg boundary (PORTABILITY R2) 160975647969 and 160975660215, ported-notices 160975647181 and 160975660063, no profile path in the range 160975659759. The macOS job of the pull request's own run found no machine at first and ended with no step run; it was run again once at the same head and passed.
- **Not shown:** anything in the app, since nothing that a user sees changes and no app was run. A sample stands for its type as C4 says.
