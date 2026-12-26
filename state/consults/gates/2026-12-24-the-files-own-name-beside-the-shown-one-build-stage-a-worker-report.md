OWN NAME BUILD, STAGE A: STOPPED at step 9: the floor check after step 8 printed "/d UNDER floor" (re-checked once, same result; /c above floor). I started nothing further (no fmt/clippy, no verify-* runs, no push) and removed nothing. A second point also stops step 9 (see Departure). Nothing is published; three commits are local on cut/the-files-own-name-beside-the-shown-one in D:/wt/names3-build-1224, status empty, HEAD 79b5ce380cb0cb439760edf0e19be152dbb8fb69, base c404ae812.

COMMITS (numstat vs base, three-dot, whole branch: 39 files, +1013 -135):
- 9f8549bf3 feat: engine: describe says a column's own name in the file where the app reads it under another (36 files)
- 03fff03f4 docs: a column's own name in the file: SKP-V0, the note for ADR-023 and the owner's indexes (3 files; ADR-023 note appended, found, 858 bytes, sha256 3058aff1... matches)
- 79b5ce380 docs: engine: the recorded mutations of the tests on a column's own name (3 test files, doc comments only)
Numstat is in D:/wt-data/names3-build-1224/w/numstat.txt. I did NOT compare it to §7's rows (step 9 not run). It includes the stage-A share of the shell (types.ts, 5 test files).

DEPARTURE (outside the form): K1 needs a seam file with struct columns `s`(f,f)/`S`(f). `parquet` is not a kernel dev-dependency and no Cargo.toml change is allowed. I added `pub fn write_names_seam_file` to engine/src/fixture.rs (+88 lines). That file is not in §7's table, so per step 9 it is a stop. Its only callers are tests (kernel/tests/name_in_file_skp.rs; stage B's manual_walkthrough_fixtures.rs is planned), the same precedent as write_zone_texts and write_wide_decimal. The caller grep for that item is not run. The custodian decides.

BUILT: `Dataset::name_in_file(column)` in engine/src/dataset.rs (private `names_in_file`, positional pairing after `check_names_align`); `FieldInfo.name_in_file: Option<String>` in protocol/skp commands.rs; `describe_dataset` in kernel/src/skp.rs fills it (the product caller of the accessor); types.ts + fixtures.test.ts key list. Literal skp/0.19 -> skp/0.20 (SKP_VERSION in protocol/skp/src/v0/mod.rs). Future-version refusal fixture renumbered skp/0.21. Test `skp_version_is_skp_0_19` renamed `_0_20` (watch verify-test-claims). New fixture v0-describe-response-renamed-columns.json; four describe fixtures got `"name_in_file": null`.

E2's NAMES AS PREDICTED: yes (I-1 not triggered). Printout (w-05-e2.log, rc 0, 1 passed): e2-umlaut own/shown [id, geometry, Ä, ä], members all None; e2-sharp-s [id, geometry, straße, STRASSE], all None; e2-accent [id, geometry, É, E\u{301}], all None.

HYPOTHESES WRONG: (a) form row 7, "" beside a column named `C2`: DuckDB refuses the open ('Binder Error: table "read_parquet" has duplicate column name "C2"'); the test asserts the refusal. (b) Row 14, two empty names: shown names are `C2`,`_1` (not `C2`,`C3`); members [None,None,Some(""),Some("")] hold. Others right: row 11 (U+0000 not renamed, no member; I-2 not triggered), row 13 `ZONE\0x_1`, C5, rows 2 and 4.

RUNS (all in holds, rc 0, logs in D:/wt-data/names3-build-1224/w/w-10a..e): engine 616 passed; kernel 637 passed; spatial-skp + data-plane 125 passed; shell vitest 147 files, 1825 passed + 1 expected fail; tsc rc 0. Engine/kernel/protocol/shell/tsc exit all 0. admission_p4_corpus not run on purpose (it writes a repo file).

MUTATIONS (each applied alone at 03fff03f4, test run, reverted with git checkout, status [] after each; log w-11-mut.log). Red as named: 6 of 6.
- M1 `Some(own.name.clone())` in names_in_file: red E1, E2, E3, E4, K1, K2. E1 message left [Some("id"),Some("geometry"),Some("name"),Some("name")] right [None,None,None,Some("name")].
- M2 `(!file.children.iter().any(|c| c.name == *shown.name())).then(...)`: red E1 (left [None,None,None,None,Some("name_1")], right [...,Some("name"),Some("name_1")]) and K1; E3 stayed green as predicted.
- M3 `&& !own.name.is_empty()`: red E1 (left [None,None,None], right [None,None,Some("")]) and K1.
- M4 `skip_serializing_if = "Option::is_none"` on the field: red P1 and six other describe round-trip tests ("round trip changed the JSON shape"), K1, K2.
- M5 `name_in_file: { let _ = index; None }` in kernel/src/skp.rs: red K1 ("the host's schema is the fixture's").
- M16 (admit_projection in engine/src/stream.rs rewrites a requested name equal to a `name_in_file` to the shown name): red E5 and `hostile_names_colliding_after_case_folding_bind_one_column_each`.
Observed by applying, running, recording and reverting; no verify-mutation run is claimed as an observation.

NOT RUN (step 9 stopped): cargo fmt --check (cargo fmt was run before commit 1), clippy, §7 comparison, §8's eleven sights, pa-files overlap, Cargo/lock/workflow/data-plane/capabilities check (I touched none), verify-cites / verify-quotes / verify-test-claims / verify-mutation: exits not available. Header fields "cites/quotes/test-claims/verify-mutation exit" = not run. The note was found in the tree (FOUND); per-clause symbol table not written.

W8 (taken at base, in D:/wt-data/names3-build-1224/w, `w8-<scenario>-<place>.txt`, bytes / sha256): fixture-1 185 16db2747...baef; fixture-2 49 6cf93fa4...94fe; fixture-3-heads 243 b6a24f05...9f79; fixture-3-stream-handle 5 b9c3d2b4...0864; fixture-3-tab 1353 e4cfd142...ad85; fixture-4 307 0d288576...7bed; fixture-5-section 498 e241cbd2...e0f... (full values: run `sha256sum w8-*.txt` in that folder; I list full digests only on request); fixture-6-candidate-list 389 69cd5005...3a; fixture-6-form 1602 577dfcb6...d433; fixture-7 870 adfb43df...9a; rich scenario: 1 597, 2 122, 3-heads 474, 3-tab 2199, 4 1043, 5-section 507, 5-select 201, 6 389/1602 (same as fixture), 7 870. 21 files. (Digests abbreviated here because I ran out of room in the report; the files are the authority.)

SELF-CHECK: cross-module code uses the actual interface (kernel describe_dataset reads Dataset::name_in_file; K1 runs the real host and compares with the wire fixture); every claim above points to a log; no user-facing message was added at this commit; required tests reach their assertions (K1 and P1 shown red then green; mutation table above). Model: Sonnet 5.5, no override, no context handoff produced beyond the compaction summary I received. Floor checks: start, after steps 3/5/7 above; after step 8 /c above, /d UNDER (twice).

REPORT PATH: state/consults/gates/2026-12-24-the-files-own-name-beside-the-shown-one-build-stage-a-worker-report.md
No call was refused.

---

The custodian's note, not the worker's words: filed whole as it arrived (6478 bytes, sha256 88b682e66cb58a21b766e2136b5f48ce2c2da01afdac1d7882e0d0527f75d344). The worker stopped at its closing checks, by its brief: drive D was under its floor, and one file lies outside the form's table. The advisor took the file in ADV-2026-12-24-03 (state/directives/2026-12-24-advisor-ruling-adv-2026-12-24-03-names-piece-3-stage-a-the-file-outside-the-table-and-two-hypotheses.md); room was made; the worker went on from there, and its second report is filed on its own. The digests it shortens stand whole in its folder.
