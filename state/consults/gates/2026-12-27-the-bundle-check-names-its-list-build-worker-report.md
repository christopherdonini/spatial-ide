THE BUNDLE CHECK NAMES ITS LIST, BUILD: PUBLISHED 671cc37e0c4628879e165a76bf5ab9e093e0e72a; base eacdd1c3b; commits 2; files 4; lines added plus removed: product 33, tests 304, documents 8; R0 as predicted yes; mutations red as named 6 of 6 runs; kernel 0, engine 0, renderer 0, fmt 0, clippy new lines 0 (exit codes); the check's doc equal yes, the note equal yes; untrue clauses 0; verify-mutation 0, cites 0, quotes 0, test-claims 0

Commits: d48fc5ea90a7afd4f86939d0e8337dfa8aaef5a8 (feat), then 671cc37e0c4628879e165a76bf5ab9e093e0e72a (docs, words only). Branch cut/the-bundle-check-names-its-list; ls-remote shows the head above; status empty; no pull request and no job started. Logs and scripts are in D:/wt-data/bundlecheck-build-1227/w.

**Step 1, comparison with section 2 of the form**
- HEAD, branch and empty status were as the brief says.
- `admit_bundle_format`, its one call in `preflight_pinless_parts` (straight after `resolve_projection`), T7, the arms of `admit_attribute_type` and the last line of the caller list in the doc of `not_publishable` matched. I found no difference. Amendment 1 is not in the worktree and was not read.

**Product function, diff (kernel/src/publish/mod.rs)**
```
-/// for a date the text it has always had (`spatial_engine::attributes::not_publishable`). Admits
-/// (returns `Ok`) for every other type: this function refuses and admits nothing else — admission
-/// stays the one function, `resolve_projection` above. **It lets through a type it does not name**,
-/// so a later admission must be considered here by name.
+/// for a date the text it has always had (`spatial_engine::attributes::not_publishable`).
+/// Admits exactly the types of ADR-017 section 4's closed list, named in the first arm, and refuses
+/// every other type: a dictionary and `Float32` with the texts above, a date and any type it does
+/// not name with the text of `not_publishable`. Admission stays the one function:
+/// `preflight_pinless_parts` calls this after `resolve_projection`, so a column is published only
+/// when both admit it. `LargeUtf8` and `Utf8View` are on the list, and `resolve_projection` refuses
+/// them today. A type the list does not name stays refused here, also when it is admitted for
+/// display. To carry one more takes a new bundle version first (ADR-017, section 3), then this arm
+/// and the written lists in this module's tests.
 fn admit_bundle_format(column: &str, ty: &arrow::datatypes::DataType) -> Result<(), PublishError> {
     use arrow::datatypes::DataType as D;
     match ty {
+        // ADR-017 section 4's closed list, by name.
+        D::Utf8
+        | D::LargeUtf8
+        | D::Utf8View
+        | D::Boolean
+        | D::Int8
+        | D::Int16
+        | D::Int32
+        | D::Int64
+        | D::UInt8
+        | D::UInt16
+        | D::UInt32
+        | D::UInt64
+        | D::Float64 => Ok(()),
         (the Dictionary, Float32 and Date32 arms: unchanged)
-        _ => Ok(()),
+        _ => Err(PublishError::Engine(
+            spatial_engine::attributes::not_publishable(column, ty),
+        )),
     }
 }
```
engine/src/attributes.rs, one comment line: "`admit_bundle_format`'s arm for dates." became "`admit_bundle_format`'s arms for dates and for every type it does not name."

**Caller grep** (kernel/src and engine/src, comment lines dropped)
- `admit_bundle_format`: one product call, in `preflight_pinless_parts`; the other calls are in the module's tests.
- `preflight_pinless_parts`: called by `preflight_pinless` and `preflight`.
- `resolve_projection`: one product call, in `preflight_pinless_parts`.
- No new `pub` item.

**The helper's samples** (`samples_of_every_type`, 55; it asserts numbers 0 to 40 are all seen, and the count)
- Null, Boolean, Int8, Int16, Int32, Int64, UInt8, UInt16, UInt32, UInt64, Float16, Float32, Float64, Date32, Date64
- Time32 (second, millisecond), Time64 (microsecond, nanosecond)
- Binary, FixedSizeBinary(16), LargeBinary, BinaryView, Utf8, LargeUtf8, Utf8View
- List, ListView, FixedSizeList, LargeList, LargeListView (child Int32), Struct, Union (no fields, dense), Dictionary(Int32, Utf8)
- Decimal32(9,2), Decimal64(18,2), Decimal128(38,2), Decimal256(76,2), Map, RunEndEncoded
- Timestamp (four units, each with no zone and "UTC"), Duration (four units), Interval (three units)

**Runs** (PREFIX written out through a shell function `P` in each script file; all `--locked`)

| Run | Command after PREFIX | Exit | Log | Result |
|---|---|---|---|---|
| R0 module | cargo test -p spatial-kernel --lib publish::tests | 101 | w-02-r0.log | 12 passed, 1 failed (N1); N2 ok |
| R0 skp | cargo test -p spatial-kernel --test skp_projection | 0 | w-02-r0.log | 19 passed, N3 among them |
| module | as above | 0 | w-07-module.log | 13 passed |
| skp | as above | 0 | w-08-skp.log | 19 passed |
| kernel | cargo test -p spatial-kernel | 0 | w-09-kernel.log | 81 targets, 648 passed, 0 failed, 57 ignored |
| engine | cargo test -p spatial-engine --features fixture | 0 | w-10-engine.log | 72 targets, 644 passed, 0 failed, 22 ignored |
| renderer | cargo test -p spatial-renderer | 0 | w-11-renderer.log | 4 targets, 34 passed, 0 failed |
| fmt | cargo +1.100.0 fmt --all ... -- --check | 0 | w-12-fmt.log | the toolchain of rust-fmt.yml was there |
| clippy head | cargo clippy -p spatial-kernel --all-targets --message-format=short | 0 | w-13-clippy-head.log | 10 located lines |
| clippy base | the same, on the base's bytes of the three files | 0 | w-14-clippy-base.log | 10 located lines |
| at commit 2: module, skp, fmt | as above | 0, 0, 0 | w-25, w-26, w-27 | 13 passed, 19 passed |

- Clippy: with line and column numbers stripped, the located lines are identical. The whole outputs differ only in which `publish-bundle` target the summary line calls the duplicate. The kept `Date32` arm was not refused.
- R0, N1's message: N1 failed its first comparison, the one on which types the bundle check lets through. Its left list held every sample that the base lets through; its right list is the 13 names.

**Mutations at d48fc5ea9** (each alone; the changed text counted once; undone by checkout of the one file; status empty after each; logs w-19-<name>.log; quoted messages are byte-copied from them)
- **M1**, last arm to `_ => Ok(())`: N1 red, "the types the bundle check lets through". skp green. As expected.
- **M2**, `| D::Date64` added to the named arm: N1 red, same message, with "Date64" in the left list. As expected.
- **M3**, `| D::Boolean` removed from the named arm: N1, N2, N3 red. N2: "admitted for display and carried". N3: "expected Ok at preflight, got Err(Engine(AttributeUnpublishable { column: \"flag\", ...". As expected.
- **M4a**, `| D::Date64` added to the first arm of `admit_attribute_type`: N2 red, "Date64 is admitted for display and is in neither list of this test". skp and the whole engine suite green. As expected.
- **M4b**, `| D::Timestamp(arrow::datatypes::TimeUnit::Microsecond, None)` added there: N2 red, "Timestamp(Microsecond, None) is admitted for display and is in neither list of this test". skp green. Engine `every_type_still_refused_is_refused_by_the_gate` red, "Timestamp(µs) must still be refused". As expected.
- **M5**, `D::Date32` arm removed and `| D::Date32` added to the named arm (two text changes, each counted once): N1, N2, T6, T7 red. T7: "expected AttributeUnpublishable naming Date32, got Ok(())". T6: "expected AttributeUnpublishable naming Date32 at preflight, got Err(Style(MissingKey { at: \"$\", key: \"style_version\" }))". As expected.

**Step 10, clauses** (all true)
Doc of `admit_bundle_format`:
1. "Admits exactly the types of ADR-017 section 4's closed list ... refuses every other type", with the texts as stated: true; the first arm holds the 13 names of ADR-017 section 4; N1; the last arm calls `not_publishable`; "the texts above" are those the earlier sentences of the doc name.
2. "Admission stays the one function ...": true; `preflight_pinless_parts` calls it after `resolve_projection`.
3. "`LargeUtf8` and `Utf8View` are on the list, and `resolve_projection` refuses them today.": true; `admit_attribute_type` names neither.
4. "A type the list does not name stays refused here, also when it is admitted for display.": true; the `Float32`, `Date32` and dictionary arms, and the last arm (M4a, M4b).
5. "To carry one more takes a new bundle version first (ADR-017, section 3), then this arm and the written lists ...": true. For the gate to note: section 3 says additive evolution increments the version; the sentence that names a type is in Corrigendum 3, which the note cites and this doc does not.

Note, item 1:
- names the closed list and refuses every other type: true (N1).
- the last clause of item 2 of the Note 2026-12-25 no longer holds: true; that clause stands in the file as quoted.
- the words before it stand: true; the gate and the check each name types.

Item 2:
- an unnamed type stays out, also when admitted for display: true (last three arms and the dictionary arm).
- it takes a new bundle version (section 3 and Corrigendum 3): true.
- `LargeUtf8` and `Utf8View` are on the list, not admitted for display (Note 2026-11-23), so no bundle carries them: true.

Item 3:
- no publishable type and no user-facing text changes: true; the gate is unchanged and refuses the newly refused types first with the same text.
- ADR-017 is not edited: true; it is not in the diff.

The doc check: 695 bytes of joined words equal to check-doc.txt without its final newline. The note check: old bytes unchanged, then one empty line, then the 1276 bytes of the note.

**Numstat, base to HEAD** (added, removed)
- docs/adr/ADR-023-...: 8, 0
- engine/src/attributes.rs: 1, 1
- kernel/src/publish/mod.rs: 248, 15
- kernel/tests/skp_projection.rs: 72, 0

mod.rs is parted at its `#[cfg(test)]` line (old line numbers for removals, new for additions; w-33-count.js): product 26 and 5, tests 222 and 10. Product 33 (ceiling 45, stop 60), the engine line counted as product. Tests 304 (ceiling 340, stop 400). Documents 8 (ceiling 20, stop 30). Files 4.

**Checks at the head**
- verify-mutation: PASS, all 3 new tests have a recorded mutation naming them (it checks the record and runs no mutation).
- verify-cites: PASS.
- verify-test-claims: PASS.
- verify-quotes on the four changed files: PASS, with advisories from the stored baseline and other files.

**Stops of section 6**
- A byte an export sends changes: not met; no code that builds a bundle is touched, and the kernel suite is green with no golden edited.
- A golden or publish assertion outside T7 needs an edit: not met.
- A second product file beyond the comment line, or a fifth file: not met.
- A hard stop of section 7: not reached.
- A ruled clause untrue: none found.
- Clippy refuses the `Date32` arm: no.

**Sights of section 8**
- A named type outside ADR-017 section 4, or one missing: none.
- A last arm returning `Ok`: no.
- Check asked before `resolve_projection`, or skipped: no.
- Changed refusal byte or new product string: none.
- Edit of ADR-017, `bundle_version`, manifest, viewer, `protocol/`, other `engine/src/`, or a line above the new note: none.
- A list in N1 or N2 built from the function under test: no; both are written out.
- A prediction written as an observation: none; the dated lines at T6 and T7 say "by reading, not run".

**Hold lines:** four shared holds (m-01 to m-04), each with MACHINE_HOLD cores 0-15 and MACHINE_RELEASED. MACHINE_WAITING lines before the hold: 8, 0, 7, 2. No exit 96 to 99.

**Floor checks:** above floor at the start, before and after the command in each hold, and at the end. No log is near 50 MB.

**Departures**
1. After starting the R0 run I made one Bash call that only printed "waiting-for-notice". The brief forbids a call made only to pass the time.
2. Clippy ran with `--message-format=short`, at head and base alike.
3. `cargo +1.100.0 fmt --all` (not `--check`) was applied to the two test files inside the R0 hold, before the tests.
4. For the base clippy run the three files were copied to w (bak-head-*), overwritten with the base's bytes, then restored; sha256 matched.
5. Each commit message also carries the `Claude-Session:` line that my session's attribution text requires, beside the Co-Authored-By trailer. The trailer names Claude Sonnet 5.6.
6. The dated lines at T6 and T7 add "(by reading, not run)" to the form's sentence, since that older mutation was not re-run.
7. The doc replacement starts on a new comment line, so the line that held "Admits" now ends at "not_publishable`)."

No difference between the form and the brief was found. No context handoff was received or produced; no model override.

REPORT PATH: state/consults/gates/2026-12-27-the-bundle-check-names-its-list-build-worker-report.md

No call was refused.

---

**Filed by the custodian as the worker gave it, but for its line on R0, which the worker gave again in its own words after the hand-back: it had quoted a log, which is no tracked file. By the custodian's script the head, the four files with their line counts, the totals of the six logged test runs and the red tests of each mutation equal the branch and the logs.**
