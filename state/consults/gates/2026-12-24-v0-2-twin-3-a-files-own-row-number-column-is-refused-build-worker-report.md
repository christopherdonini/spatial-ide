V0.2 TWIN 3 BUILD: PUBLISHED 79730ba29d4ade202b73ac7c708282e42d459a9b; base b4ce48ea4; commits 4; files 9; lines added plus removed 746; R1 red as named yes; R2 engine, kernel, protocol tests exit 0, vitest exit 0, tsc exit 0, verify exit 0, fmt exit 0; mutations run 14 of 14, red as named 14 of 14; R4 cases as predicted on the ground 10 of 10, on the head 10 of 10; cites PASS (exit 0), quotes PASS (exit 0), test-claims PASS (exit 0), verify-mutation FAIL (exit 1, 2 of 12 new tests MISS); the literal unchanged yes

REPORT PATH: state/consults/gates/2026-12-24-v0-2-twin-3-a-files-own-row-number-column-is-refused-build-worker-report.md

**Read this first**
- verify-mutation FAILED (exit 1). The form's R7 predicted no miss among the twelve tests. The check is not edited and I changed nothing in response. It reports "2 of 12 new test(s) have no recorded mutation naming them":
  - `the_compare_ignores_letter_case_and_the_refusal_gives_the_files_own_spelling` (engine O2)
  - `the_row_number_refusal_opens_the_declaration_form_with_its_candidates` (shell W1)
- Both tests do have recorded mutations and OBSERVED lines. My reading, not tested, is that the tool's 500-character window between the test's name and the word "mutation" is not met: O2's doc is long, and W1's comment does not contain its test name.
- The head is published as it stands. A comment-only fix would be a new commit and needs your ruling.

**Commits** (on b4ce48ea4)
- 4c2da0fb4 `fix: engine: a file's own file_row_number column is refused at the open, on release/v0.2 (twin-v0-2-a-files-own-row-number-column-is-refused)`
- 64f99626a `test: protocol, kernel, shell: the refusal's fixture and what reads it, on release/v0.2`
- a41e5e62f `docs: engine, kernel: the recorded mutations of the refusal, on release/v0.2`
- 79730ba29 `docs: engine: the owner's index names the refusal, on release/v0.2`
- Push confirmed by `ls-remote`: refs/heads/cut/v0-2-a-files-own-row-number-column-is-refused is at 79730ba29d4ade202b73ac7c708282e42d459a9b. Status is empty. Floor held at every check, including the last. No pull request opened.

**Numstat against §7** (added plus removed, `git diff --numstat b4ce48ea4...HEAD`)

| File | Count | At most |
|---|---|---|
| `engine/src/dataset.rs` | 99 | 125 |
| `engine/src/error.rs` | 14 | 24 |
| `engine/src/identity.rs` | 9 | 22 |
| `engine/tests/own_row_number_column.rs` | 449 | 460 |
| `kernel/tests/own_row_number_column_skp.rs` | 108 | 120 |
| fixture JSON | 9 | 10 |
| `protocol/skp/tests/fixtures.rs` | 34 | 34 (at the ceiling) |
| `frontends/shell/src/skp/__tests__/fixtures.test.ts` | 16 | 24 |
| `engine/README.md` | 8 | 12 |
| Total | 746 | 861 |

- Nothing is over a ceiling. Nine files, all in §7's table.
- P1 is 34 against an expected 28.
- ADR-016, KNOWN-LIMITATIONS.md, QUICKSTART.md and SKP-V0.md are not in the diff.
- `git diff --check` is clean. There is no conflict marker, and no lockfile, workflow, Cargo.toml or `capabilities/` file in the diff.

**R0:** the base diff of the product directories was empty. The `npm ci` runs and the shell build exited 0 (log `w-04-npm.log`). No lockfile changed.

**R1** (new tests on the base's product code, no U1; log `w-05-r1.log`)
- Red exactly: O1, O2, O3, O4 and K1.
  - O1 to O4 panic at `refused()` with "the open is refused".
  - K1 panics with "a file with its own `file_row_number` column is refused on the session tier: OpenDatasetResponse { dataset: DatasetHandle("ds_57e1…"), session: SessionRef("sr_90ae…") }".
- Green: O5, O6, O7, B1, P1 and W1 (vitest 23 of 23).

**Differences from main's tests, named one by one**
- O1 to O7: these tests lose `identity_source` and the `SESSION` assertions on errors. `SESSION` stays for O7's `ds.identity().source()`. `unusable` returns three parts.
- O2: the declared-open assertion on the mapped source is dropped.
- O6: gains the message assertion required by §4.1.
- B1: new.
- O8 to O11, `s2_one`, `s3_one` and `open_set_aside` are not carried.
- The RECORDED MUTATIONS lines are replaced by new OBSERVED lines. Mutation comments follow the form's M-ids.
- Doc header: names this form.
- Declaration timestamp: 2026-12-24.
- K1: `open_req` has no `set_aside_file_id`, and its mutation text is rewritten.
- P1: three fields and `column` is `file_row_number`; the message equals `refused: ` plus the `detail`; round trip kept.
- W1: no `rowPositionOffer` or state; it asserts `formFamilyForCode` is `identity` and `splitCandidateColumns` gives the two names. Its name is `the_row_number_refusal_opens_the_declaration_form_with_its_candidates`.
- Fixture: no `identity_source`.
- U1: no `declared_decimal` and no set-aside argument.

**"As in the piece" comparison** (`w-10-cmp.mjs`, its own comparison)

| Item | Result |
|---|---|
| `own_row_number_column` with its doc | SAME (8 vs 8) |
| identity.rs sentence | SAME (2 vs 2) |
| no-field-arm check block | SAME (9 vs 9) |
| U1 | DIFFERENT, one line: piece `..., &file, None, false, &cancel)` vs mine `..., &file, None, &cancel)` (the set-aside argument is absent here) |

**Product change**
- `identity.rs`: the sentence, and `pub(crate) fn own_row_number_detail`.
- `dataset.rs`:
  - `own_row_number_column`.
  - `row_position_not_readable`.
  - `admit_identity` gains `file: &NameNode` after `schema`.
  - The check sits in the no-field arm, after the `Mapped` refusal.
  - `open_inner` passes `&file_names`.
  - The old comment ("It is not raised here any more") gains the exception.
  - The existing cancel test gets the new argument.
  - U1 is added.
- `error.rs`: one new `Display` arm guarded by `*detail == own_row_number_detail(column)`; the variant's doc gains the fifth cause.
- `admit_identity` is defined at `engine/src/dataset.rs` (no-field arm around line 2007). It takes `file: &NameNode`.
- `read_file_names` is at `engine/src/dataset.rs` line 1439 (the `NameNode` source).
- `SkpHost::open_dataset` is at `kernel/src/skp.rs` line 1108 (K1's seam). `SKP_VERSION` is `skp/0.14` at `protocol/skp/src/v0/mod.rs` line 136.

**Caller grep for the one new item**
- `own_row_number_detail` has two callers: `engine/src/dataset.rs` line 1539 (in `row_position_not_readable`) and `engine/src/error.rs` line 363 (the `Display` guard). It is `pub(crate)`.
- `row_position_not_readable` has one caller, `admit_identity`'s no-field arm. `own_row_number_column` also has one.
- A grep over `engine/src`, `kernel/src` and `protocol/skp/src` for "of its own named" finds S-1 in one product place, `own_row_number_detail` in `identity.rs`. The `dataset.rs` hit is a doc comment ("named like the row position"), not S-1.

**R3: mutations** (all run at head 64f99626afe7d49ef1f9563d7383308d0d49f169; changed lines are in `w-15-mut.log` under each `########` header; each reverted, status `[]` after each; reverted with `git checkout -- engine frontends protocol kernel`, directory pathspecs)

| Mutation | Change | Tests that failed | Message |
|---|---|---|---|
| M1 | check block deleted | O1, O2, O3, O4, U1, K1 | "the open is refused"; U1 gets `Ok(DatasetIdentity { source: SessionOrdinal …})`; K1 "is refused on the session tier: OpenDatasetResponse…" |
| M2 | byte-equal `find` | O2, U1 | O2 "the open is refused"; U1 `Ok(…)` |
| M4 | check at the head | O5, O6, B1, O4, O2, K1 | O5 "a usable `id` opens: IdentityUnusable{file_row_number…}"; O6 "the column, declared, opens"; B1 left `file_row_number`, right `id`; O4 "the second column, declared"; O2 left `FILE_ROW_NUMBER`, right `file_row_number`; K1 "the declared column passes its checks" |
| M5 | head refusal when the declared name matches | O6, O2 | O6 "the column, declared, opens"; O2 `column` left `FILE_ROW_NUMBER`, right `file_row_number` |
| M6 | "contains" | O7 | "(a) opens: IdentityUnusable { column: "file_row_number_1" …" |
| M7 | walks `children` | O7 | "(b) opens: IdentityUnusable { column: "file_row_number" …" |
| M11 | `Display` arm deleted | O1, K1 | O1 "the message": left is the general form (`refused: ` + "`file_row_number` cannot serve as stable feature identity — …"); K1 equality with the fixture |
| M15 | statement before the check | U1 only | `Err(Query("identity scan prepare: IO Error: No files found that match the pattern …` |
| M16 | `first` to `last` | O4 | `column` left `FILE_ROW_NUMBER`, right `file_row_number` |
| M17 | integer columns only | O3 | "the open is refused" (the panic does not name the file) |
| M19 | fixture `column` set to `id` | P1, K1 | P1 `column` left `Some("id")`, right `Some("file_row_number")`; K1 equality with the fixture |
| M21 | check before `Mapped` | O2 | `column` left `FILE_ROW_NUMBER`, right `file_row_number` |
| N1 | `identity` line of `formFamilyForCode` deleted | W1 plus four tests of `AdmissionPanel.test.ts` | "expected null to be 'identity'" (the fifth, "expected 'crs' to be 'identity'" in runAdmitPath (b)) |
| N2 | `.map(\|_\| FILE_ROW_NUMBER_COLUMN)` | O2, U1 | O2 `column` left `file_row_number`, right `FILE_ROW_NUMBER`; U1 `Err(IdentityUnusable { column: "file_row_number" …` |

- Every red matched its prediction, with no other red and no predicted red left green. Per-test reds are therefore as §4.3 lists.
- M5's O2 red is on `column`, not `detail`.
- M2's U1 red is `Ok(...)`: the spelling is not matched.
- Each mutation was observed by applying it, running the tests and reverting, and was not run through `verify-mutation`.
- The OBSERVED lines are in commit a41e5e62f.

**R4** (probe file unchanged; sha256 of the branch copy 8e96cce4168a7e9be96e61f6efd46660be85801af2c14fecd7972c61694b95bb, identical to the filed file; logs `w-06-r4-ground.log` and `w-20-r4-head.log`)
- **Ground:** of 299 FRN lines, 285 are identical to main's. The 14 that differ are DuckDB's error excerpt (`LINE 1: DESCRIBE …` and its Debug copy) cut at a different place because the path length differs.
  - F0 and F8 open with ids 0 to 9.
  - F1 and F3 open as `session-ordinal:file_row_number` with ten ids of 7.
  - F2 and F7 give ids 9 down to 0.
  - F4, F5 and F6 end with `query: `id` is Utf8…`, `negative value: -1`, and `1 null value(s)`, and no batch.
  - APP: 4096 rows, `distinct_ids=1`.
  - The DuckDB option on F1 to F7 gives the binder error naming the column (42 lines).
- **Head:** F0 and F8 are as on the ground. F1 to F7 and APP are `Err Display=refused: the file holds a column of its own named …`. F3 names `FILE_ROW_NUMBER`, and the candidates are `[]` for the text F4. The SQL lines equal the ground's (182 lines, same truncation difference only).
- **A1 and A2:** in `D:/wt-data/twin3-build-1224/frn-ground`, and the head's run in `frn-head`.
  - A1 sha256 7cbf4f3edf3d313bfcefd34caf62ac29bb8324ea78e4f177673834b3b5dcf394
  - A2 sha256 8978d2f388fbab806ac33f6088674f07ae4aabc5bd1c8a25c51b459546f87619
  - Both equal main's. The tester needs these files.
- The probe now lives at `D:/wt-data/twin3-build-1224/w/w-07-probe.rs`. It is out of the tree, and status is empty.

**R2 and R7 runs** (logs in `D:/wt-data/twin3-build-1224/w`)
- `cargo fmt --all -- --check`: exit 0 (`w-21-fmt.log`).
- `cargo test --locked -p spatial-engine -p spatial-kernel -p spatial-skp`: exit 0, 1099 passed, 0 failed, 68 ignored (`w-21-cargo-test.log`). I ran the three crates in one invocation, not one invocation per crate.
- vitest: 126 files, 1603 tests passed, exit 0. `noticeDeterminism` did not time out.
- `tsc --noEmit`: exit 0.
- `npm run verify`: exit 0.
- verify-cites: PASS, 3907 files.
- verify-quotes: PASS, with the 9 changed files as absolute paths.
- verify-test-claims: PASS, 998 claimed tests.
- verify-mutation `--base b4ce48ea4 --head HEAD`: FAIL as above.
- Holds are in `m-01` to `m-08-hold.txt`.

**§8 sights** (each yes means it holds)
- Items 1 to 3, 5 to 11, 13 to 16: yes (nothing else of main, no merge or foreign base, literal `skp/0.14`, no new member or code).
- Item 4: yes.
- Item 12: yes.
- Item 10 and the `session_identity` and `lod_tier_builder` edits: not touched.
- Item 14: yes; none of §2.3 or §2.4's words landed.
- Item 11: yes. One existing test changed, for the new argument only.
- Item 8: yes. No kernel, protocol or shell product line changed.

**Clause tables from the code at head, by symbol**
- ADR-016's note (fenced by ADV-2026-12-24-44):
  - Amendment 1 item 1: the session identity is `IdSource::SessionOrdinal`, `source_column` is `file_row_number`.
  - Case-matching: `case_matches` (`eq_ignore_ascii_case`).
  - The column is read in place of the position: `read_parquet_file_only` has no row-number option, and the probe's SQL lines show the binder error.
  - Refused whatever type or values: O3 and `own_row_number_column`, which reads names only.
  - Declare it too: O6 and `admit_identity`'s declared path.
  - Amendment 3, the Note 2026-11-26 and the set-aside: untrue here (no `set_aside_file_id`).
  - Usable `id` or declared column opens as before: O5.
- Item 106 and item 3's sentence:
  - Refused whatever it holds, any case: `own_row_number_column`, O2 and O3.
  - The app asks to declare: `formFamilyForCode` → `identity` (W1).
  - The list names 64-bit integer columns only: `candidate_identity_columns`.
  - Declared column that passes opens: O6.
  - No column can serve means no open: `open_dataset` has no other way here.
  - A saved project with no declared column is refused at the reopen with no form: this is by reading, not tested here.
- QUICKSTART's "unless it has a column of its own named `file_row_number`" and the dated SKP-V0 note: the refusal code is `engine.identity_unusable` with the three fields, with `detail` and `message` as `refused: ` plus the detail, so the literal stands.

**Departures and other readings**
- No `cargo clippy` was run, as you ordered (the branch's workflows run none).
- I ran the three crates' tests as one `cargo test -p … -p … -p …` invocation.
- Mutations were reverted with directory-path `git checkout --`, not file by file.
- O2's and M5's comment says M5 fails on `column`.
- R5 and R6 are not mine and were not run.
- Off scope and not done: ADR-016 note, item 106, item 3, QUICKSTART and the SKP-V0 dated note (ruled after the build gates).

No call was refused.

---

The custodian's note, not the worker's words: filed whole as it arrived, (14154 bytes, sha256 7f0926d281bf3bac9e9902a16ed348a3600439b7d6d4bc2e5961ee12e2232d04). The custodian counted the files and lines again at the published head and found the worker's figures, and read the two comments that the mutation script does not find: each names its mutations and what was seen, farther from the test's name than the script looks. The script runs in no workflow. The two comments are put right with the words that follow the build gates; no code changes for it. The note of ADR-016, already ruled, was left out by the custodian's brief and lands after the gates as its own commit; both gates read its clauses all the same.
