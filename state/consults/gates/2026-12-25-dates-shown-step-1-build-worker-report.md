DATES SHOWN, STEP 1, BUILD: PUBLISHED 8fcd5c480080df3eedf08aefd1b15ecb15669922; base 750fc688f; commits 9; files 51; lines added plus removed: product 162, tests 891, documents 76, literal 244; R0 as predicted yes; engine 0, kernel 0, skp 0, data-plane 0, renderer 0, shell verify 0, fmt 0 (exit codes); mutations red as named 13 of 13; fences equal 4 of 4; cites 0 (PASS), quotes 1 (FAIL, 22 hits, see below), test-claims 0, verify-mutation 0 (after a fix, see below)

**Pushed.** `ls-remote` shows `refs/heads/cut/dates-shown-step-1` at the head above. `git status --porcelain` is empty. No pull request opened. Last floor check rc=0.

**Early floor stop, then resume.** The floor first exited 95 ("/d UNDER floor") before R0's second half. I released the hold and handed back once. The coordinator then told me the floor held again and to go on, so this report covers the whole build. Note: the very first R0 hold ran before that stop and passed its floor check.

**R0, new tests alone on the base's product code** (logs `w-30-r0*.log`):
- Green, as predicted: T2 and T6.
- Red:
  - T1: "a Date32 column must be admitted: AttributeUnpublishable { column: "d", detail: "type is Date32, which is not in the admissible set for a published attribute (...)" }".
  - T3: "a date costs its validity byte and 4", left 9.
  - T4: "a date column is admitted: AttributeUnpublishable ...".
  - T5: "a date column is projectable".
  - T7: "expected AttributeUnpublishable naming Date32, got Ok(())".
  - T8: "day 0: expected undefined to be '1970-01-01'".
  - T9: "day -2147483648: expected undefined to be 'Day -2147483648, outside the years 1 ...'".
  - T10 and T11: red; messages in the shell log.
  - T12: "one date more passes the limit and is cut with its marker".
- The shell build (`npm run build`) stopped at `tsc` on the new tests' `date` kind (compile-red, by the form's own order). This is why `frontends/shell/dist` was absent at R0.

**Commits** (numstat against section 7, added plus removed, by commit):
- 6f9ebf992 `test:` fixture and tests T1 to T12 plus the moved lines: 833. The moved kernel tests and the JSON fixture are red until commit 2, as the message says.
- 682e4440f `feat:` engine, filter, publish: 114. Product Rust files:
  - `engine/src/attributes.rs`:
    - `admit_attribute_type`'s first arm gains `D::Date32`;
    - `is_admitted_scalar` does not;
    - new `pub fn not_publishable`;
    - `From<ProjectionError>`'s last arm calls it;
    - the `TypeNotAdmitted` Display gains ", or dates";
    - `type_check`'s detail list gains date32, its mark kept.
  - `engine/src/predicate.rs`: `filterable_column_type`'s Date32 arm.
  - `engine/src/stream.rs`: `attr_row_bytes` takes `Date32Array` at 4.
  - `kernel/src/publish/mod.rs`: `admit_bundle_format`'s Date32 arm.
  - `kernel/src/skp.rs`: comment only.
- 121ace4cf `feat:` literal `skp/0.22`: 244. It covers the three conformance files and README, the twelve request fixtures, `protocol/skp/tests/fixtures.rs` (the future-version row renumbered to `skp/0.23`), the shell's `SKP_VERSION` and four shell tests. `efc3374ec` was the model (the 0.20 to 0.21 move).
- b80f79c6c `feat:` shell: 48.
  - `values.ts`:
    - `AttributeValue` gains the date kind;
    - `isReadableAttributeType` takes `DataType.isDate` with `DateUnit.DAY`;
    - `readCell` reads the day (`BigInt(raw) / 86_400_000n`);
    - `dateText` is written from the form's six steps;
    - `displayValue` has a `date` case.
  - `selection.ts`: `cellBytes` counts a date at 8.
  - `types.ts`: comment only.
- baf555170 `style:` fmt and a clippy fix in T3 (`std::slice::from_ref`): 41.
- 1e8fdc5d4 `docs:` the OBSERVED lines beside the tests: 17.
- b539c0082 `docs:` ADR-023 and ADR-021 notes, item 112, SKP-V0, walkthrough AC1 and AC2, e2e README, engine/README.md: 74.
- 31b17de24 `docs:` item 46 alone: 2.
- 8fcd5c480 `docs:` comment-only fix, described under "A fix after a gate-tool read" below.

**Section 7, by part.**
- Product 162, against a ceiling of 170 and a hard stop of 200.
- Tests and fixtures 891, against 1,000 and 1,200.
- Documents 76, against 130.
- Literal 244, against 350.
- No overrun, so no class 8. Six product files, no seventh.

**3.2 table as done.**
- Moved: `d32` to `dec` (`Decimal128(10, 2)`) in the engine's attributes tests (E-3, E-4, multi-failure, E-7, `from_projection_error_renders…`) and in four shell mocks (`App.attributes.test.tsx`, `App.table.test.tsx`, `projection.test.ts`, `FeatureTab.test.tsx`). `App.nameInFile.test.tsx` is deliberately untouched (a byte-copied capture).
- Kernel: three refusal tests now open a decimal file on their own handle. The JSON fixture `v0-error-projection_type_not_admitted.json` carries the new message.
- The filter refusal test `a_filter_refusal_for_a_still_refused_type_keeps_todays_reason_byte_for_byte` is unchanged, with a dated comment.
- `e2e/attributes.mjs` is turned: `d32` shown, `bbox` the unprojected column.
- The oracle generator gains `d32`, and a new ignored `generate_the_date_column_fixture`.

**Runs, each in its own hold, floor checked before and after.** Logs are in `D:/wt-data/dates1-build-1224/w/`.
- R1 (`w-50-r1-*.log`), run at the head after commit 4: engine rc=0, kernel rc=0, skp rc=0, data-plane rc=0, renderer rc=0, `npm run verify` rc=0 (153 test files, 1907 tests passed), clippy rc=0. `cargo fmt --check` rc=1 (differences in my own files). Fixed in baf555170, then rc=0.
- Clippy: one warning on my T3 line, fixed. Other warnings are in files I did not touch.
- At the final head (`w-95-*.log`): `--lib a_date` 3 passed; `skp_projection` 17 passed; clippy rc=0; fmt rc=0.
- `admission_p4_corpus` is ignored and was not run.

**Mutations M1 to M13**, each applied alone, tests run, red, reverted, status empty (logs `w-60-M*.log`, head baf555170). Messages beside the tests as `// OBSERVED AT baf555170 …`.
- M1 red in T1, T4 and T5. T4 and T5 went red on the refusal ("a date column is admitted…", "a date column is projectable") before their comparisons, as the form says.
- M2 red in T1 ("a dictionary over dates must be refused").
- M3 red in T2 ("expected ColumnNotFilterable for a date column, got Ok(Date32)") and in `a_filter_refusal_for_a_still_refused_type_keeps_todays_reason_byte_for_byte`. That test's left side was the placeholder-mark text.
- M4 red in T3 (left 9).
- M5 red in T7 and T6. T6's message: "expected AttributeUnpublishable naming Date32 at preflight, got Err(Style(MissingKey …))". With M5 the gate admits the date, so nothing refuses the column and preflight goes on to its next, unrelated refusal.
- M6 red in `every_live_projection_refusal_equals_its_committed_error_fixture`. That test has no recorded-mutation comment, so M6 is recorded only here.
- M7 red in T8 ("day -1: expected '1970-01-02' to be '1969-12-31'").
- M8 red in T8 ("day -25508: expected '1900-02-29' to be '1900-03-01'").
- M9 red in T9 (`-5877641-06-23` read for the first day).
- M10 red in T10 and T11.
- M11 red in T10 and T11, on the decode's error ("Cannot read attribute field "d": the map does not support its type (Date32<DAY>)") before the comparison.
- M12 red in T8, T9 and T11.
- M13 red in T12.
- No test was left green, so no strengthening was needed.
- M1 to M5 were run in a first series. It crashed at M6 (a Python decode of "“" in a diff, my driver script). I reverted M6 by `git checkout` and re-ran M6 to M13.

**A fix after a gate-tool read** (8fcd5c480, comment-only, no code line):
- `verify-mutation` first said FAIL: 3 of 14 new tests had no recorded mutation naming them. They were T11, T6 and the ignored generator.
- The comments now name them. The generator's mutation is recorded as not applied.
- I also moved a misplaced OBSERVED line inside T6's comment. Result: PASS, 14 of 14 (`w-83-mutation.log`).

**Gate tools, at the head.**
- `verify-cites` PASS (`w-81-cites.log`).
- `verify-test-claims` PASS, 1503 claims (`w-82-claims.log`).
- `verify-quotes` FAIL, rc=1, 22 "quote not found" hits (`w-82-quotes.log`). I did not edit the check. Every hit I read sits on a line this piece did not write. I looked at two of them (`frontends/shell/src/attributes/values.test.ts` lines 59 and 62, whose text exists unchanged at the base, and the `MANUAL-WALKTHROUGH.md` lines 1354, 1379, 1487) and the `KNOWN-LIMITATIONS.md:197` hash hit. I did not run the script at the base, so I cannot say it passes there. The gates must decide.
- Section 8's eleven sights are not done as a list. I ran only the checks in this report; each gate answers the sights.

**Fences by script, equal 4 of 4.**
- ADR-023 note: 1005 bytes, sha256 `6224f52f…6681f`.
- ADR-021 note: 341 bytes, sha256 `00686817…661e`.
- Item 112 with comment: 8559 bytes, sha256 `8b6aa48b…4d72`.
- Item 46: 211 bytes, sha256 `78ac821e…212f`.
- Item 5 (`Day {n}, …`): 62 bytes, present in `values.ts` as `Day ${days}, outside…`.
- `KNOWN-LIMITATIONS.md` is as at the base outside items 112 and 46. Each ADR is a byte-for-byte prefix of its base, with the note only added.
- The human's sentence is byte-equal to item 2 of the approved text in the Display, `kernel/tests/skp_projection.rs` and the JSON fixture. The check script is `w-40-fence.py`.
- Declared unchanged: `git diff` over `protocol/data-plane/`, `FeatureTab.tsx`, `TableTab.tsx`, `canvas/decodeBatch.ts`, `StylePanel.tsx`, `projection.ts`, `docs/09`, ADR-017, `capabilities/` and `release/v0.2` is empty. My first `decodeBatch.ts` pathspec was wrong (`attributes/`); the file is `canvas/decodeBatch.ts`, and the numstat lists none of these files, so none changed.

**Counts at the base.**
- Date32 / `d32` lines, word-boundary, case-insensitive, outside `state/`, `governance/`, `site/` and `spikes/`: 76 lines in 22 files. That is 4 fewer than the form's 80. The loose, non-word count is 147.
- `skp/0.21` lines, same scope: 140 lines in 31 files, against the form's 131 in 25. Excluding `SKP-V0.md`: 128 lines.

**My own words (item 9), by symbol.**
- SKP-V0 notes:
  - §7.3 (`filterable_column_type`'s Date32 arm).
  - §9.3 (`is_admitted_scalar` omits `Date32`; a dictionary over dates is an exception).
  - §9.5 (`admit_bundle_format`'s Date32 arm; `not_publishable`; the Display's last clause; detail ends `or date32)`).
  - A §8 entry `skp/0.22`.
  - §4 item 3's literal.
- Walkthrough AC1 (`d32` between `flag` and `text`) and AC2 (the unprojected line names `bbox`).
- The e2e README entry, and the engine/README.md "Attributes" paragraph.
- Texts are in commit b539c0082. I did not copy them into this report in full; the commit holds them.

**Caller grep for `not_publishable`** (the rule's four callers):
- `engine/src/attributes.rs` line 117, the gate's last arm.
- `engine/src/attributes.rs` line 440, `From<ProjectionError>`'s last arm.
- `engine/src/predicate.rs` line 1282, the filter's Date32 arm.
- `kernel/src/publish/mod.rs` line 481, `admit_bundle_format`'s Date32 arm.
- The other hits in the grep are `publish.*_not_publishable` codes, not this function.
- The caller lines are quoted by their files here only for the report. The commits cite symbols.

**Hold lines and floor checks.** m-01 (npm, ok), m-02 (R0 first half, ok), m-03 (R0b: floor exit 95, released), m-04 (R0b, ok), m-05 (R1, ok), m-06 and m-07 (mutations, ok), m-08 (final checks, ok). Each hold used the shared hold shape of the brief, with `floor.sh` first inside and again after a build. All "above floor" except m-03's "UNDER floor".

**Ambiguous points and departures.**
- The covering box's leaf type: the form does not say. I chose Float64 (four leaves under `bbox`), modelled on the multitype file and `write_hostile_covering`.
- The generators (`generate_the_date_column_fixture` and the multitype oracle) are not run: `dir()` in `kernel/tests/manual_walkthrough_fixtures.rs` is hard-coded to `<kernel>/../target/fixtures/manual-walkthrough` and takes no folder.
- `App.nameInFile.test.tsx` is not edited (byte-copied capture).
- R1 ran at b80f79c6c, not at the final head. Later commits changed only comments, plus the T3 slice fix in baf555170, which I rechecked in the final-head run above.
- The local `dist` was not built before R0 (`tsc` red on the new tests). `npm run verify` later built it at the head.
- Not for me: build gates, run R3, and the item-112 "Confirmed 2026-12-24" paragraph's later sentence.

**Pre-gate self-check.**
- Cross-module code uses the interface the other side exposes: yes. Read `kernel/src/skp.rs`'s `describe_dataset` (it calls `admit_projection_column`), `kernel/src/publish/mod.rs`'s `admit_bundle_format` and `engine/src/predicate.rs`'s `filterable_column_type`. The shell side reads apache-arrow's Date32 as milliseconds, proven by T10, which runs the real `decodeBatch`.
- Every completion claim points to evidence that exists: yes. Logs in `D:/wt-data/dates1-build-1224/w/`, named above.
- Every user-facing message describes behaviour implemented at this commit: yes. The Display text and `Day {n}…` are in the code and checked by script.
- Every required test reaches its intended assertion: yes. The R0 and mutation messages show each test failing on its own assertion. T4 and T5 go red on the refusal under M1, as the form allows.
- The gates must answer: can a source the engine opens hand it a dictionary over dates? (Not tested by me.) And what does the Table show of the sentence for a day outside the years in its cell?

**Model.** Sonnet 5.5 (claude-sonnet-5-5), no override. Context handoff: one received (a summary after compaction). None produced.

REPORT PATH: state/consults/gates/2026-12-25-dates-shown-step-1-build-worker-report.md

Refusals: `D:/wt-data/tools/floor.sh` exited 95 once ("/d UNDER floor", `m-03-hold.txt`), and I stopped and released then. Otherwise no call was refused.

---

The custodian's note, not the worker's words: filed whole as it arrived, (13770 bytes, sha256 d5f2859465721bb47dd8dc4ed89c2ecf25d4c504ed5226f912f389a5e1dfe912). The FAIL of the quote check it names came from a run pointed by hand at the piece's 51 files, the walkthrough among them; the check's own list of files, which main's records and the workflow use, does not hold the walkthrough. By its own list the check runs in the governance workflow, whose job at that head is green.
