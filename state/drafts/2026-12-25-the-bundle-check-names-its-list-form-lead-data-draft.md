THE BUNDLE CHECK NAMES ITS LIST, FORM DRAFTED AT a05e8d5b2: way named list; what an export sends changes no; bundles admitted today and refused after 0; refused today and admitted after 0; types in the table 41; a user can reach the new refusal no; form class full by AUTONOMY §21a; strings owed 0; tests 3 new and 1 changed; mutations 5; files 3; product lines about 30; test lines about 140; documents that become untrue 3; posture (a) changes nothing (b) changes nothing (c) changes nothing; needs the human no; open points 6

FOUND OTHERWISE THAN THE NODE, THE RULING OR THE BRIEF SAY
1. ADR-017 section 4 lists 13 types, not 11. The message in T7 (`admit_bundle_format_refuses_a_date_column_with_todays_text`) calls 11 names "exactly" that list. `large_utf8` and `utf8_view` are on the ADR's list, but `admit_attribute_type` refuses them, and T7 never feeds them in.
2. The viewer checks no column type. `renderer/bundle-viewer/src/partition.ts` takes attribute columns by name, and `manifest.ts` reads `arrow_type` as any string. After the projection gate, `admit_bundle_format` is therefore the only stop for a type.
3. The node `type-names-and-units-shown-otherwise-than-written` admits no type for display, going by its form (searched, not read whole). It need not wait for this piece.
4. Times of day and timestamps stay under `dates-times-and-timestamps-are-neither-shown-nor-filtered`. Step 2 of dates depends on that node, and this piece depends on step 2, so making that node depend on this piece would close a circle. The later step needs a node of its own (open point 5).
5. Step 2 of dates does not touch the check, by its form. The two pieces share only the test file `kernel/tests/skp_projection.rs`. The order comes from the ruling, not from a conflict in the product code.
6. By my search of `kernel/tests`, no test publishes a column other than `zone`. That numbers and booleans pass is held only by the direct calls in T7.

-----
# The bundle check names its list: preregistration

Path: governance/forms/kernel/THE-BUNDLE-CHECK-NAMES-ITS-LIST-PREREGISTRATION.md
Node: `the-bundle-check-lets-through-a-column-type-that-nobody-named`, class (c), lane publish-viewer.
Ruling: ADV-2026-12-25-13 item 6. Source: finding F7 of the architect's build gate of dates shown, step 1.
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
C4. A type that is admitted for display and not considered for the bundle turns a test red by that type's name.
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
| Named in the check (chosen) | nothing in the check; N2's written lists are edited | the arm, N1, N2, and a new bundle version | refused; N2 red by its name |
| Derived from the gate | the bundle follows by itself, which is the fault to close | not possible apart from the gate | exported without a decision |
| Match with no last arm | an arm already exists and says refused | as chosen | build stops only for a new library variant |

The gate admits more than the format carries, and the list belongs to the format (ADR-017), so it is not derived. The enum is not marked `non_exhaustive`, so a match without a last arm would compile. It would put about 28 more names into product code, and a library update that adds a variant would stop the product build. Once the default is to refuse, it adds no safety. The exhaustive match therefore sits in a test helper, where a new variant stops only the build of the tests.

**The `Date32` arm stays**, although it now gives what the last arm gives. The docs in `engine/src/attributes.rs` and the dated note in SKP-V0.md section 9.5 name that arm, and stay true with it. The cost: removing the arm no longer turns a test red (section 4, M5).

**Order of refusals.** Unchanged. The one call site is in `preflight_pinless_parts`, straight after `resolve_projection`. The gate comes first and keeps its text to the byte. The arms are disjoint, so their order cannot matter.

**What an export sends.** Nothing changes. The function returns a yes or a refusal and builds no part of a bundle.

### Words that become untrue

1. The doc of `admit_bundle_format` (the words of the worker of dates step 1): "Admits (returns `Ok`) for every other type: this function refuses and admits nothing else" and "**It lets through a type it does not name**, so a later admission must be considered here by name." Proposed for the end of that doc:
   > Admits exactly the types of ADR-017 section 4's closed list, named in the first arm, and refuses every other type: a dictionary and `Float32` with the texts above, a date and any type not named with the text of `not_publishable`. It never widens what `resolve_projection` above admits. A type admitted later for display is refused here until the format's own list changes.
2. The doc of T7: "its last arm lets through what it does not name, so a later admission must add its type to this list." It goes with T7's second half (section 4).
3. ADR-023, Note 2026-12-25, item 2, the last clause: "the bundle check lets through a type it does not name." These are the advisor's words (ADV-2026-12-24-37 item 2). No line is edited. A dated note is added at the end of the file, its words for the advisor to rule:
   > **Note ____ (the bundle check names its list).** 1. The bundle check names the types of ADR-017 section 4's closed list and refuses every other type. The last clause of item 2 of the Note 2026-12-25 no longer holds. 2. A type admitted for display stays out of a version-1 bundle unless that list changes. No type a user can publish and no text a user can meet changes. ADR-017 is not edited.

Comments: the recorded mutation M5 of dates step 1 stands at T6 and at T7. Each gets one dated line saying that since this piece the last arm refuses as well, so that mutation no longer turns the test red, and naming M5 of this form. The recorded mutation at the dictionary test speaks of a fall through to `_ => Ok(())`. It is a dated observation and stays; that test still goes red under it, by its text (PREDICTION).

## 3. Fixtures

No new file. N1 and N2 use constructed `DataType` values, the pattern the dictionary test already uses. N3 uses `multitype_fixture` of `kernel/tests/skp_projection.rs`. The worker first confirms that its columns `zone`, `area`, `i64`, `flag` and `text` have the types their names suggest and says so in the report.

Helper in the module's tests, `one_of_every_type()`: 41 sample values, and a match with no last arm that gives each variant a number. The tests assert that every number from 0 to 40 is seen. Its limit: a new variant stops the test build at the match, and whoever adds the number must add the sample. A comment says so.

## 4. Tests and mutations

| | Test | Asserts | On the base (PREDICTION) |
|---|---|---|---|
| N1 | `the_bundle_check_admits_adr_017_section_4s_closed_list_and_no_other_type` in `kernel/src/publish/mod.rs` | Of the 41 samples, those that pass are exactly the 13 names, written out. Each of the 25 types of the table's last row is refused with column and whole text A, the fixed words written out in the test and not built from `not_publishable` | **red** |
| N2 | `every_type_admitted_for_display_is_carried_or_refused_by_name_in_a_bundle` in the same file | Asks `spatial_engine::attributes::admit_attribute_type` for all 41. Of those it admits, the carried ones are exactly 11 names and the refused ones exactly `Float32`, `Date32` and the dictionary, both lists written out. The message prints the type that is in neither | green, a guard |
| N3 | `a_file_with_text_number_and_boolean_columns_still_passes_publish_preflight` in `kernel/tests/skp_projection.rs` | `preflight_pinless` is Ok for those five columns with a valid style | green, a guard |

T7 changes. Its first half, the date's whole text, stays with the test's name. Its second half, the hand-written list of what the gate admits, is replaced by N2, which asks the gate itself. No other existing assertion changes. These stay unedited: the `Float32` and dictionary tests; `publish_refuses_float32_and_dictionary_columns_at_preflight_as_a_bundle_format_restriction_with_todays_text`; T6 `publish_refuses_a_date_column_at_preflight_with_todays_text` (its comment line aside); the order test `publish_refuses_a_multi_failure_list_by_shared_admission_before_the_bundle_format_restriction`; and `kernel/tests/publish_partition_golden.rs`.

Mutations, each applied alone, run, reverted, and recorded with the changed line:

| | Change | Expected (PREDICTION) |
|---|---|---|
| M1 | the last arm back to `_ => Ok(())` | N1 red |
| M2 | `D::Date64` added to the named arm | N1 red |
| M3 | `D::Boolean` removed from the named arm | N1, N2 and N3 red |
| M4 | `D::Date64` added to the first arm of `admit_attribute_type` (engine, for the run only) | N2 red naming Date64; engine tests may be red as well |
| M5 | `D::Date32` moved from its own arm to the named arm | N1, N2, T6 and T7 red |

M4 is the proof of C4: it is the later author who admits a type for display and forgets the bundle.

## 5. Predictions, declared unchanged, invalidators, falsification

Predictions: N1 red on the base, N2 and N3 green on it. All green after the change. M1 to M5 as in the table. The golden partition test passes unedited.

Declared unchanged:
- everything under `engine/`, `protocol/`, `renderer/` and `frontends/`; ADR-017 and `bundle_version`; the manifest, the sidecar and the viewer; the order of refusals and every refusal text; the branch `release/v0.2`;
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
- R1: the test suites of the engine, kernel and renderer crates, then clippy and fmt with the settings CI uses.
- R2: M1 to M5.

The time and log-size limit of each run is set in the brief from recorded durations; this form has none to cite. No app run, because nothing a user sees changes. No performance claim.

Stops, each handed back before anything further:
- any byte an export sends changes: to the advisor before any commit, because it is the human's by the ruling;
- a golden or an existing publish assertion outside T7 needs an edit;
- a second product file or a fourth file is needed;
- a hard stop of section 7 is reached;
- the words of the ADR-023 note are not ruled;
- clippy refuses the kept `Date32` arm: hand back, no `allow` added.

## 7. Ceilings

| | Expected | Ceiling | Hard stop |
|---|---|---|---|
| Files | 3 | 3 | 4 |
| Product lines (doc included) | about 30 | 45 | 60 |
| Test lines | about 140 | 180 | 220 |
| Document lines | about 10 | 20 | 30 |

Files: `kernel/src/publish/mod.rs`, `kernel/tests/skp_projection.rs`, `docs/adr/ADR-023-*`. This form and its amendments are counted apart.

Form class full. Deciding clause: AUTONOMY §21a, since the piece adds an ADR note and changes a property currently under test (what T7 holds). The narrower class of §21b covers only documents, tests and polish, and this is product code. §21c's limit of 150 changed lines, tests counted, would be passed as well.

## 8. Block on sight

- A type in the named arm that is not in ADR-017 section 4, or one of its 13 missing.
- A last arm that returns `Ok`.
- The check asked before `resolve_projection`, or skipped on any publish path.
- A changed byte in an existing refusal text, or a new string.
- An edit of ADR-017, `bundle_version`, the manifest, the viewer, `protocol/`, `engine/src/`, or a line above the new note in ADR-023.
- A list in N1 or N2 built from the function under test.
- A prediction written as an observation.

## 9. Gates and order

Gates: the architect and the reviewer on this form, then both on the build. Each build gate says in so many words, as the ruling asks, that no bundle admitted today is refused and that none refused today is admitted. The commit of this form carries its node's gate line.

Order:
1. After step 2 of dates (ruling; `depends_on` already says so).
2. Before any piece that admits a type for display. The form of such a piece names this one as merged first.
3. `type-names-and-units-shown-otherwise-than-written` admits no type and is free of this order.

## 10. Amendments

None. Append only.
-----

OPEN POINTS FOR THE ADVISOR, WITH MY DEFAULT
1. Name 13 types or the 11 a user can publish? Default: 13, the ADR's own list, as the ruling says. The two extra types stay unreachable behind the gate.
2. Keep the `Date32` arm, or fold it into the last arm? Default: keep. Folding makes a dated note in SKP-V0.md and docs in the engine untrue, and adds files in two more modules.
3. The dated note in ADR-023 and its words. Default: add it, as proposed; the advisor rules the words.
4. Is the piece worth its size? N2 alone, a test-only change, would close the node's complaint that no test fails for a forgotten type: I predict M4 turns it red on today's code too. But the default would stay to let through, and the ruling orders the list named. The product change is about 30 lines. Default: product change and tests together. If the advisor prefers the smaller one, the form is N2, T7's second half replaced, M4 alone, one file and about 110 test lines; the two untrue documents besides T7's doc then stay true.
5. A node of its own for showing times of day and timestamps, depending on this piece, to avoid the circle in finding 4. Default: yes; the custodian and the advisor place it.
6. One dated line on each recorded M5 comment at T6 and T7. Default: yes. Without it, a later reader repeats that mutation and finds both tests green.

WHAT A READING CANNOT SETTLE
- The outcome of any test or mutation.
- Whether CI's clippy accepts the kept `Date32` arm, whose body equals the last arm's. I found no lint table in the Cargo files searched, and I believe the lint for equal arms is not on by default.
- The column types of the multitype fixture beyond their names; section 3 has the worker confirm them.
- Whether step 2 of dates, as merged, leaves the check and T7 as read here.

FILES READ
In D:/wt/read-dates1-a05e8d5b:
- `kernel/src/publish/mod.rs` (the check, its call site, its tests, the manifest columns); `kernel/tests/skp_projection.rs` (publish tests); `kernel/src/bin/publish-bundle.rs` (arguments)
- `engine/src/attributes.rs` (the gate and part of its tests); `engine/src/stream.rs` (`attr_row_bytes`)
- `frontends/shell/src-tauri/src/publish.rs` (`style_attributes`); `frontends/shell/src-tauri/capabilities/default.json`
- `renderer/bundle-viewer/src/manifest.ts` and `partition.ts` (parts); `renderer/src/compiled.rs` (by search)
- ADR-017 and ADR-023 whole; ADR-019 (Decision); ADR-020 (status, context, start of the decision); docs/09 (by search for publish, export, bundle, data plane)
- `protocol/skp/SKP-V0.md` section 9.5; the owner's indexes in `engine/README.md` and `kernel/README.md`

In D:/wt/read-main-799258a3:
- the ruling ADV-2026-12-25-13; the architect's build gate of dates step 1; the forms of both dates steps; the PLAN nodes named here
- AUTONOMY §21; the preregistration template; `.claude/agents/architect.md`; the human's message of 2026-12-17; the kind-and-unit form (by search)

Outside the brief's list: the source of arrow-schema 58.4.0 in the machine's package cache (`DataType` and its `Display`), by search. I searched the `engine`, `kernel`, `protocol`, `docs`, `renderer`, `governance/forms` and `frontends/shell` folders of the first worktree.

NOT READ
docs/09, ADR-019 and ADR-020 whole; `engine/src/fixture.rs`; `kernel/examples/verify-bundle.rs`; the reviewer's build gate of dates step 1; the kind-and-unit form whole; the body of `probe_schema`; anything specific to macOS or Linux. No test, build or command was run and no file was written.

REPORT PATH: state/drafts/2026-12-25-the-bundle-check-names-its-list-form-lead-data-draft.md
No call was refused.

---

**Filed by the custodian as the drafter gave it, unchanged. A draft: no gate has read it, and no code is written from it.**
