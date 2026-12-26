OWN NAME BUILD, STAGE A, CLOSING CHECKS: PUBLISHED 6f96263dd46dc008a8a62ce53bf8ffb24a80948e; fmt 0; clippy 0, own lines 0; cites 0; quotes 0; test-claims 0; verify-mutation 0 (first run 1, corrected once); section 7 over 1 rows; sights clear; the note FOUND; overlap 28 files; floors held yes
REPORT PATH: state/consults/gates/2026-12-24-the-files-own-name-beside-the-shown-one-build-stage-a-closing-checks-worker-report.md

STEP 1: floor above on /c and /d; HEAD was 79b5ce380cb0cb439760edf0e19be152dbb8fb69; status empty.

STEP 2 (one hold, script w-12-close.sh, logs w-12a..f in D:/wt-data/names3-build-1224/w, floor.sh first and last, both above):
- fmt: rc 0.
- clippy `-p spatial-engine -p spatial-kernel --all-targets`, `timeout 3600`: rc 0. 25 warnings, all in code this piece did not write. The one in engine/src/dataset.rs (type_complexity, in a function the base already had) is by git blame an earlier commit. None names name_in_file, names_in_file, write_names_seam_file or my skp.rs lines. Own lines: 0.
- verify-cites: rc 0 ("PASS ... 6520 file(s)", 339 loose advisories, none from my files).
- verify-quotes with my changed non-JSON files as absolute paths, `--show-cites`: rc 0 ("2 checked, 2 verified").
- verify-test-claims: rc 0 ("all 1457 claimed test(s)"). The renamed `skp_version_is_skp_0_20` raised nothing.
- verify-mutation (`--base c404ae812... --head HEAD`): rc 1 at 79b5ce380: "1 of 9 new test(s) have no recorded mutation naming them" (MISS: each_column_not_shown_under_its_own_name_carries_the_files_name; the block was more than 500 characters from the test name). A fault in my own words. Corrected once in its own commit 6f96263dd "docs: engine: the first recorded mutation block names its test" (one line of the doc comment now names the test). Rerun (w-13-mutation.log): rc 0, "all 9 new test(s) have a recorded mutation naming them". The tool at the repo's current HEAD checks that a mutation is recorded; it runs none. The mutations are observed in the first report (applied, run, failed by name, reverted, at 03fff03f4).

STEP 3, SECTION 7 (numstat as insertions plus deletions; file counts as in the table). Whole branch: 39 files, +1013 -135, 1148 lines. The groups overlap on one file (conformance/README.md).
- Row 1 product (ceiling 17 files / 216 lines): stage A holds 5 files (dataset.rs, commands.rs, v0/mod.rs, kernel/src/skp.rs, types.ts) / 55 lines. Held; the shell files are stage B.
- Row 2 tests and fixtures (ceiling 13 / 700): stage A holds 9 files / 768 lines (name_in_file.rs 510, name_in_file_skp.rs 110, fixtures.rs 65, the new and changed JSON, fixtures.test.ts). That is already over 700 by 68, before stage B's files. This is a full-form §7 budget overrun, class 8; §7's line is not edited. The 88 lines of engine/src/fixture.rs are taken by ADV-2026-12-24-03 (class 2 departure) and count toward this sum: 856 lines.
- Row 3 literal (ceiling 21 / 272): 21 files / 222 lines. Held.
- Row 4 documents (ceiling 5 / 75): 4 files / 21 lines (stage B owns KNOWN-LIMITATIONS and the walkthrough). Held.
- Total: 1148 against about 1265 for the whole piece with stage B still to come; row 2's overrun is the count to carry to the gates. "section 7 over 1 rows".

SECTION 8 sights (stage A part; items 8 and 11 are shell, stage B):
1 clear: `names_in_file` is read only by `Dataset::name_in_file`; no key, value or inserted name.
2 clear: `names_in_file` pairs with `zip` by position after `check_names_align`.
3 clear: no truthiness test; `ds.name_in_file(index).map(str::to_string)` in describe_dataset.
4 clear: `FieldInfo.name_in_file` has no skip_serializing_if (M4 shows P1, K1 and K2 red if it had); no protocol number in the form text.
5 clear: ordinary file's describe text unchanged; the only change is the added `"name_in_file": null` member in the fixtures.
6 clear: no statement added; admit_identity and read_under not in the diff.
7 clear: the footer's own name is never put in Arrow field metadata; the only "metadata" lines are the geo key in the fixture writer.
8 and 11: stage B.
9 clear: the engine gives no new message; the only engine text in play is DuckDB's own.
10 clear: `Dataset::name_in_file` has the product caller `describe_dataset` in kernel/src/skp.rs; `FieldInfo.name_in_file` is read by the kernel and the shell types; `write_names_seam_file` (engine/src/fixture.rs, module behind `#[cfg(feature = "fixture")]`) has only test callers, ruled by ADV-2026-12-24-03; kernel/Cargo.toml enables that feature under [dev-dependencies] only. The build gates say whether it is compiled into any shipped binary.

THE NOTE: FOUND. The last 858 bytes before the file's final newline of docs/adr/ADR-023-attribute-projection-on-viewport-query.md hash to 3058aff1fd0f8170c361c21d510d5a48ca5dc6b52f452a6196f20c0bf8fc72f0, equal to the advisor's text file (858 bytes). The diff of that file has 7 insertions and 0 deletions.
Clauses and their symbols: 1 (key on every row, null where equal, empty text = empty name) = `FieldInfo.name_in_file`, `names_in_file` (`!=` byte for byte, `Some("")`), K1 and K2; 2 (`name` stays the bound name; no request takes it) = no request type touched, the `FieldInfo` doc, E5 (`the_shown_name_1_reads_the_same_column_in_a_projection_and_in_a_filter`) and M16; 3 (position, top level, no struct fields) = `names_in_file` zip plus E4 (`a_renamed_field_inside_a_struct_is_not_reported`); 4 (admission, `projectable`, codes, data plane unchanged) = `admit_identity` not in the diff, no change under protocol/data-plane/.
Symbols that differed from the brief or the form: none beyond the two hypotheses reported earlier (row 7 and two empty names).

OVERLAP with a/pa-files.txt: 28 of my 39 files are in it (engine/README.md, six shell files, kernel/src/skp.rs, SKP-V0.md, commands.rs, v0/mod.rs, conformance README and three conformance fixtures, eleven request fixtures, tests/fixtures.rs; the list is in the run). The protocol types both change: P-A `ViewportQueryRequest`, mine `FieldInfo` only (no pub struct or enum added or removed in protocol/skp/src). The shared literal is the one the branch's last main-in will move.
No Cargo.toml, Cargo.lock, package-lock, workflow, protocol/data-plane/ or capabilities/ file is in the diff (script printed "none").

ROW 7 (engine, empty name beside a column of its own called `C2`): `Dataset::open` returns Err. Display text whole: source: schema probe: Binder Error: table "read_parquet" has duplicate column name "C2"
Debug (the kind, as the test sees it), whole: Source("schema probe: Binder Error: table \"read_parquet\" has duplicate column name \"C2\"\n\nLINE 1: SELECT * FROM read_parquet(?, hive_partitioning = 0) LIMIT 0\n                      ^")
By reading: in kernel/src/skp.rs `open_attempt`, the catalog open's Err goes through `error_of` into `AttemptRefusal::Other`; `error_of` maps `EngineError::Source(_)` to the code `source` with the engine's message verbatim, so the kernel's answer to the open is an `source` error, that message, no fields. The print was a temporary edit to the test (run w-14-row7.log, test passed); the file was restored from a copy and status is empty. Nothing changed for it, for the build gates.

W8: 22 files (the brief said 21), `sha256sum` rows in D:/wt-data/names3-build-1224/w/w8-sums.txt: 2229 bytes, sha256 8eae536ea7bec367b926961536fe385e73ae91b0f5526c02f960a8e49e2124ea. The file lists full digests of the 22 files.

STEP 6: push in its own call, no output error. ls-remote: 6f96263dd46dc008a8a62ce53bf8ffb24a80948e refs/heads/cut/the-files-own-name-beside-the-shown-one; status "## cut/the-files-own-name-beside-the-shown-one...origin/cut/the-files-own-name-beside-the-shown-one", nothing ahead, tree clean. Floor after: /c and /d above. Floors during the holds (m-12-floor.txt, m-14-floor.txt): all above. Holds: m-12 (90 min) and m-14 (30 min), each released. No pull request opened.

SELF-CHECK: cross-module code uses the real interface (describe_dataset reads Dataset::name_in_file; K1 starts from the real host); every claim above names its log or symbol; no new user-facing message at this commit; the required tests reach their assertions (mutation table in the first report). Model: Sonnet 5.5, no override, one context compaction received.

No call was refused.

---

The custodian's note, not the worker's words: filed whole as it arrived (8275 bytes, sha256 b730610fa03fbc13c8a5b13c113f82c6f5a486f0a8d01c8298c90a2cf796c941). The second report of stage A, after its stop. The custodian compared the published head with the worktree and with the remote: equal, the tree clean.
