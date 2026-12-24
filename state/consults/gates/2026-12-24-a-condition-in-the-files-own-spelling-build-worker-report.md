OWN SPELLING BUILD: PUBLISHED 48bd432e2352d6e8f971f54ca081f52ad7e10bfd; base 588832631; commits 3; files 11; lines 375 of 405 (the tests row is 309 against its 300; see departures); R1 as predicted yes; red on the base 3 of 3, pins green 2 of 2; engine tests exit 0; kernel tests exit 0; protocol tests exit 0; mutations red as named 7 of 7; fences found 7 of 7; cites exit 0; quotes exit 1 (20 not found, all in unchanged lines of MANUAL-WALKTHROUGH.md, see below); test-claims exit 0; verify-mutation exit 0

**R1** (log w-01-probe-keep.log, rc 0). I-1 and I-2 did not fire. Unquoted names keep their capitals. `""` does not parse: refused as Unparsable, "zero-length delimited identifier", in both the seam file and a file with an empty-name column.
- Shown names, by file:
  - ID/id: `ID`, `geometry`, `id_1`.
  - cell/CELL: `cell`, `CELL_1`.
  - CELL/cell: `CELL`, `cell_1`.
  - a.b/A.B: `a.b`, `A.B_1`. HYPOTHESIS right.
  - cell, CELL, CELL: `cell`, `CELL_1`, `CELL_2`. HYPOTHESIS right.
  - cell plus five CELL: `CELL_1` to `CELL_5`.
  - seam: `id`, `geometry`, `name`, `name_1`, `name_1_1`, `C5`, `cell`, `CELL_1`, `s`, `S_1`.
  - id, id, fid (fid declared): `id`, `geometry`, `id_1`, `fid`.
  - empty name: `C2`.
- Outcomes, all as the form predicts:
  - `id = 1` and `"id" = 1` on ID/id were today's UnknownColumn. `ID = 1` and `id_1 = 1` were admitted. `Id = 1` was today's words.
  - `CELL = 1` on cell/CELL, on the three-CELL file, on the five-CELL file and on the seam file were all today's UnknownColumn.
  - `A.B = 1` was ConstructNotAdmitted ("a qualified column reference"). `"A.B" = 1` was today's UnknownColumn.
  - `ZONE`, `nosuch` and `"ä"` were today's words. `"ä"` on a file holding `Ä` was refused, and `"Ä"` was admitted.
  - `id = 1` on the declared-identity file was IdentityAliasAmbiguous (`fid`, by_row_position false).
- The probe file engine/tests/own_spelling_probe.rs was removed and never staged.

**Red on the base** (w-04-engine.log, w-04-kernel.log):
- T1 and T2 failed. T1: left "refused: `id` is not a column this dataset carries". T2: left "refused: `CELL` is not a column this dataset carries". Both had the ruled F-1/F-2 text on the right.
- K1 failed with left "refused: `CELL` is not a column this dataset carries".
- T3 and T4 were green.

**Commits.** Numstat against 588832631 is 359 added and 16 removed, 375 in all.
- d6dd6c897 `feat: engine: a condition in the file's own spelling is refused with the name the column is read under (a-filter-by-the-files-own-spelling-is-refused-as-no-column-of-the-file)`:
  - engine/src/predicate.rs 44/5. The member `read_under: Vec<String>` on `FilterError::UnknownColumn`. The private constant `MAX_READ_UNDER_SHOWN`=3. The `Display` arms (empty list gives today's text, one name F-1, more F-2 with F-3 after the third). The `None` arm of `namespace_admit` fills it from `Dataset::name_in_file` at each position. `type_of_value`'s arm gives `Vec::new()`.
  - engine/src/dataset.rs 4/2. The doc comments on `name_in_file` and on the field `names_in_file`.
  - kernel/src/skp.rs 2/1. The `filter_error_of` arm uses `..`. The unit test builds the variant with an empty list.
  - Tests: the four existing tests have one line each (b1 1/1, predicate_admission 1/1, text_id 1/1; skp.rs counted above). name_in_file.rs T1 to T4 (226/1). name_in_file_skp.rs K1 (53/1).
  - Seams read first: `Dataset::name_in_file` and `names_in_file` (engine/src/dataset.rs), `filter_error_of` (kernel/src/skp.rs), `SkpError` (protocol/skp/src/v0/error.rs).
- c7d5371bb `docs: a condition in the file's own spelling: the limitation item, the owner's index and one walkthrough row`: KNOWN-LIMITATIONS.md 2/2, engine/README.md 1/1, frontends/shell/MANUAL-WALKTHROUGH.md 2/0.
- 48bd432e2 `docs: engine: the recorded mutations of the tests on a condition in the file's own spelling`: name_in_file.rs +18, name_in_file_skp.rs +4. The mutations were applied to c7d5371bb099e84ed32252eaf8ad985544647437.
- §7 rows by added plus removed:
  - Product: 58 against 70.
  - Tests: 309 against 300.
  - Documents: 8 against 35. SKP-V0.md is not touched, as the brief says, so the files are 11 against 12.
  - Total: 375 against 405 and the 465 stop.

**Fences.** w-02-fences.mjs read the ruling, checked the fence for 307 bytes and the sha f64296b9…8a72, and put the text in place by placeholder. Its check, run on the files, printed FOUND for F1/F2/F3 in predicate.rs, F1/F2/F3 in engine/tests/name_in_file.rs and F1 in kernel/tests/name_in_file_skp.rs. The kernel test uses F1 only, so its F2/F3 printed MISSING, which is expected. Nothing was typed into product code.

**Documents.** w-06-docs.mjs checked each Old/New fence of item 3 against its stated bytes and sha, and each Old occurs once. Item 109's paragraph, after its four spaces, equals the ruling's whole paragraph (2994 bytes, sha 378b9703…2cb): "paragraph equals the ruling whole one: YES". The comment gained "The sentences on a condition in the file's own spelling were ruled in ADV-2026-12-24-13." before its closing mark. Per the git diff hunk list, only item 109's two lines changed in KNOWN-LIMITATIONS.md, one line in engine/README.md, and AM2 plus one log line in the walkthrough. The README pin is T1 in the Filter admission row.
- AM2 row, whole, byte-copied by script from the fence with CELL and CELL_1 filled in:
`| AM2 | With `names-seam.parquet` open, type the condition `CELL = 1` into the filter panel and click **Apply**. Read the refusal: its code and its message. | The refusal region shows the code `skp.filter_unknown_column` and the message (verbatim) `` refused: the file holds `CELL`, but that column is read under the name `CELL_1`, so a condition that names `CELL` does not read it ``. **Watch:** the message names the column the file holds, `CELL`, and the name the app reads it under, `CELL_1`, and no other name. **The finding:** the message of a column that does not exist, `` refused: `CELL` is not a column this dataset carries ``, in its place, or any other name in the message; record what you saw, and stop. |`
- The result-log line added is `- **AM2, the refusal's code and message (verbatim):**`, after the last AM1 line.

**Runs** (each in a shared hold; the floor was above both floors before, after steps 2, 5, 7 and 8, and at the end):
- R2 engine: `cargo test --locked -p spatial-engine --no-fail-fast`, rc 0, log w-08-engine.log, 620 passed, 0 failed, 22 ignored. admission_p4_corpus is #[ignore]d and did not run.
- R2 kernel: rc 0, w-08-kernel.log, 638 passed, 0 failed, 54 ignored.
- R2 protocol (`-p spatial-skp -p spatial-data-plane`): rc 0, w-08-protocol.log, 125 passed, 0 failed.
- fmt `--check`: rc 0 (w-11-fmt.log). Clippy on engine and kernel with --all-targets: rc 0 (w-11-clippy.log). The 25 warnings were at lines I did not change; none were in my lines.
- verify-cites: PASS, 6692 files (w-12-cites.log). verify-test-claims: PASS (w-14-claims.log). verify-mutation `--base 588832631 --head HEAD`: PASS, all 5 new tests have a recorded mutation naming them (w-15-mut.log). The tool checks that a mutation is recorded and runs none. The mutations below were observed by applying them.
- verify-quotes (rc 1, w-13-quotes.log): 20 "quote not found" lines, all in MANUAL-WALKTHROUGH.md at lines 124 to 1487 (and one ZOOM-ANCHOR cite). None is in my changed lines (AM2 is near line 2356). I did not run it on the base, so "pre-existing" is inferred from the unchanged lines. Not edited; handed back as it failed.

**Mutations** (head c7d5371bb; logs w-09-M*.log; each reverted, status empty after each):

| M | changed lines | red tests, message |
|---|---|---|
| M1 | `.filter(...)` becomes `.filter(\|_\| false)` | T1 and T2 failed (left "`id` is not a column…", then "`CELL` is not a column…"); K1 failed (left "`CELL` is not a column…") |
| M2 | filter becomes `name_in_file(i).is_some_and(\|n\| n.eq_ignore_ascii_case(name))` | T3 failed at `Id = 1`: left was the F-1 message for `Id` and `id_1`, right "refused: `Id` is not a column this dataset carries" |
| M3 | `.take(1)` added after the filter | T2 failed at `CELL = 1`: left the one-column message |
| M4 | `MAX_READ_UNDER_SHOWN` set to `usize::MAX` | T2 failed at the five-CELL file: left the five names with no count |
| M5 | a lookup of own names inserted before the find of the shown name (3 added lines, refusing with one name) | whole engine suite: T2 and `the_shown_name_1_reads_the_same_column_in_a_projection_and_in_a_filter` failed ("admitted: Filter(UnknownColumn { column: "name_1", read_under: ["name_1_1"] })") |
| M6 | kernel arm gives `read_under` as a second field | K1 failed: "`column` is the only field", left `["column", "read_under"]`, right `["column"]` |
| M7 | the same 3 added lines at the top of the loop, before the ambiguity rule | whole engine suite: T4, T2 and the existing `the_shown_name_1…` failed. T4: "the ambiguity refusal was expected, got UnknownColumn { column: "id", read_under: ["id_1"] }" |

No strengthening was needed. The recorded observations are in commit 48bd432e2.

**§8**, sight by sight:
1. No: no condition is admitted or rewritten; the lookup is in the `None` arm of `namespace_admit`, which only refuses.
2. No: it runs after the ambiguity, geometry and shown-name checks (M7 is the mutation that moves it).
3. No: the variants stay eleven and no code, field or literal changed (the `filter_error_of` arm ignores the member with `..`).
4. No: the compare is `==`; the diff of engine/src has no eq_ignore/lowercase.
5. No: the empty-list arm of `Display` is today's text (T3 pins it).
6. No: bound by `MAX_READ_UNDER_SHOWN`, with M4.
7. No: only F-1 to F-3 from the fence.
8. No: the diff of engine/src and kernel/src adds no `pub` item and no statement. The `pub` read-only accessor `name_in_file` already has a product caller, namespace_admit.

**By script.** The diff holds no Cargo.toml, lockfile, workflow, capabilities/, protocol/ or kernel/src/publish file. The only `frontends/` file is MANUAL-WALKTHROUGH.md. The diff under protocol/ is 0 lines.

**Departures and points that could be read another way.**
- The tests row is 309 against its 300 (309 is T1 to T4 plus K1 plus the four one-line edits plus the recorded-mutation comments). The total, 375, is within 405. No §7 line was edited. Whether this is the class 8 overrun is for the gate to rule.
- Mutations M5 and M7 as the form words them ("own names looked up before the shown ones") would still admit `name_1`, because the namespace is keyed by shown names. A lookup that only rewrites nothing leaves T-tests green. I made them refusing lookups (return UnknownColumn with the found shown name). The named tests then went red as the form predicts.
- Part AM's intro still says "the one row". The brief said every other line is as at the base, so I did not edit it.
- Nothing was done for SKP-V0.md, the empty-name sentence or the dated note. Both are for the later words commit. R1 shows `""` does not parse, so the ruling's empty-name sentence is due to it.
- Fixture names used in tests: `o1-*` to `o4`. No existing fixture or test assertion changed.
- Model observed: Sonnet 5.5 (from my system note; no file opened to confirm). No override. No context handoff received or produced.
- Self-check, the four classes:
  - Cross-module interface: used as it is. The seams read first are `Dataset::name_in_file`, `names_in_file`, `filter_error_of` and `SkpError`.
  - Completion claims: each points to a run log named above.
  - User-facing messages: the refusal text and AM2 describe behaviour at this commit (K1 and T1/T2 prove them).
  - Required tests reach their assertions: the red messages above are the assertions' own.

REPORT PATH: state/consults/gates/2026-12-24-a-condition-in-the-files-own-spelling-build-worker-report.md

No call was refused.

---

The custodian's note, not the worker's words: filed whole as it arrived, (11827 bytes, sha256 892cae652480a285d8e445793617f77d2bb8917b62a98823a0e5a53f91985115). The custodian counted the files and lines again at the published head and found the worker's figures. Four of its points are given to both build gates as questions: the tests row past its figure, the form of mutations M5 and M7, the opening of Part AM, and the quote check that was pointed by hand at the walkthrough.
