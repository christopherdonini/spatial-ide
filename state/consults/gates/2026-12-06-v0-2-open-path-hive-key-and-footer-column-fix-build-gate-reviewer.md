*The reviewer's build gate of the full form for the PLAN node `v0-2-open-path-hive-key-and-footer-column-fix`, attempt 1, at the branch head `774bdb32a106841f6704a1da12cb4b8ad3e64a5f` (PR 396, a draft against release/v0.2; node:v0-2-open-path-hive-key-and-footer-column-fix@build-gate-reviewer), with R1, R2, R3e and R4 (M6, M8) run in shared holds in its own checkout and folders on D:, and the pull request's CI read by job. Its dispatch noted at 2026-12-06T06:09:54Z (the hold note). Filed by the custodian from the agent's final message, received at or before 2026-12-06T07:01:24Z (date -u, the hold note), with the harness's two-space indent removed (26870 bytes, sha256 01e7aecc2013c6359e6f472d67e4948cec3f64602be7fd211d5bc433bf3bb927); the agent wrote no file. Its run, by the facts script (ADV-2026-11-26-02): records from 2026-12-06T06:10:21.713Z to 2026-12-06T07:01:13.651Z, 156 on claude-opus-5-5; Bash 164, Read 8 only; 82 Bash calls that the facts script marks as naming the custodian's live checkout by their working folder only (via cwd, the harness's start folder), none by a path, and one mark on the hand-back's own text, where the report says it did not read that checkout. Nothing in this report is applied: D-1's row waits for the architect's build gate (ADV-2026-12-06-26 item 4), so that both gates' words are compared before one amendment (ADV-2026-11-27-10 item 2); D-2 goes to the closing record.*

---

BUILD GATE: PASS WITH NOTES — PR 396, cut/v0-2-open-path-hive-key-and-footer-column-fix @ 774bdb32a106841f6704a1da12cb4b8ad3e64a5f: R1, R2, R3e and R4 (M6, M8) all ran inside their bounds and came out as predicted, CI is green at the head, and §8 is clean. The notes are two Documentation findings and two disclosures.

Form read: exported from origin/main, which resolved to 3d918e9c1902a3d20f13dc280410ab610e03568b. Read whole, Amendments 1 and 2 included. The worker's report was exported from the same commit. release/v0.2 is still at 7402b64564ca9476664f7871716588335261aaa5 (read at 06:59:00Z), so the §5 invalidator on the branch moving did not fire. Gate range: `origin/release/v0.2...HEAD`. At the start the checkout was at 774bdb32, clean, on the branch.

## Runs

All runs were in a shared hold (gate logs m-01 to m-05-hold.txt). Each hold has a MACHINE_HOLD line and a MACHINE_RELEASED line. The script never returned 96 to 99. Every cargo command carried the brief's prefix (CARGO_TARGET_DIR=D:/wt-targets/v02fix, CARGO_BUILD_JOBS=8, TMP and TEMP set to D:/wt-data/v02fix/tmp), `--locked`, and `timeout` at the form's bound. Logs are in D:/wt-data/v02fix/gate. Times are from date -u. Disk figures are df -m free space in MB.

| id | commit | command (after the prefix) | bound | start | end | exit | log | C: before / after | D: before / after |
|---|---|---|---|---|---|---|---|---|---|
| R1 | 774bdb32 | `cargo test --locked -p spatial-engine --no-run` (fresh target) | 30 min | 06:10:47Z | 06:22:48Z | 0 | r1.log | 49770 / 49795 | 76420 / 68598 |
| R2 | 95660e9f | `cargo test --locked -p spatial-engine --no-fail-fast --lib --test admission_format_semantics --test admission_property_campaign --test b1_projection_hostile_names --test covering_case_collision --test lod_tier_builder --test read_parquet_file_only_scan` | 15 min | 06:22:55Z | 06:32:47Z | 101 (reds, as predicted) | r2.log | 49795 / 49791 | 68598 / 68108 |
| R3e | 774bdb32 | `cargo test --locked -p spatial-engine` | 30 min | 06:33:03Z | 06:49:16Z | 0 | r3e.log | 49791 / 49789 | 68108 / 67436 |
| R4 M6 | 774bdb32 + M6 | `cargo test --locked -p spatial-engine --no-fail-fast --test b1_projection_hostile_names --test covering_case_collision --test admission_format_semantics --test lod_tier_builder --test read_parquet_file_only_scan` | 15 min | 06:49:26Z | 06:58:28Z | 101 (reds, as predicted) | m6.log | 49789 / 49786 | 67436 / 67152 |
| R4 M8 | 774bdb32 + M8 | `cargo test --locked -p spatial-engine --no-fail-fast --test read_parquet_file_only_scan` | 5 min | 06:58:35Z | 06:58:53Z | 101 (red, as predicted) | m8.log | 49786 / 49786 | 67152 / 67151 |

- **D: rule.** D: read 76,420 MB before R1, above the required 54,396. No boundary read below 40,960 MB on D: or on C:.
- **R1.** cargo reported "Finished `test` profile [unoptimized + debuginfo] target(s) in 11m 51s". It listed 54 test executables, with no warning and no error.
- **Checkout moves for R2.**
  - Before: porcelain empty, then `checkout -q --detach 95660e9f`. HEAD read 95660e9f91ea019f6e2b81360cc4e87fcf728d7a, porcelain empty. dataset.rs at that tree holds no `hive_partitioning = 0`, so the code was not applied.
  - After: `checkout -q cut/v0-2-open-path-hive-key-and-footer-column-fix`. HEAD read 774bdb32a106841f6704a1da12cb4b8ad3e64a5f on that branch, porcelain empty.
- **No run was repeated and no bound was raised.**

## R2: every named red (at 95660e9f)

16 reds; everything else in those binaries was green. The quoted message lines are verbatim, byte-copied from r2.log. Where each test panicked is given in words, because the log's location lines are path-and-line form.

- **lib, 210 passed, 4 failed:**
  - T-ALIGN `dataset::tests::the_footer_and_the_schema_probe_must_agree_on_the_column_count` (dataset.rs test module), verbatim: `m = 4: expected InternalInconsistency, got Ok(())`
  - SQL-TEXT `stream::tests::filter_composition::the_predicate_text_rides_verbatim_never_rewritten_or_case_folded`, verbatim: `assertion `left == right` failed` (its left: FROM `read_parquet(?)`; right: FROM `read_parquet(?, hive_partitioning = 0)`)
  - SQL-TEXT `stream::tests::filter_composition::the_where_composition_matrix_matches_the_declared_rule_exactly`, verbatim: `assertion `left == right` failed: cell: filter=false bbox=false limit=None projected=false`
  - SQL-TEXT `stream::tests::filter_composition::the_projected_select_prefix_places_declared_columns_after_geometry_and_leaves_where_verbatim`, verbatim: `assertion `left == right` failed` (the same left/right difference)
- **admission_format_semantics, 23 passed, 1 failed:**
  - T5s `a_key_folder_named_like_the_covering_leaves_the_sample_level_reading_the_files_own_bbox`, verbatim: `assertion `left == right` failed`, then `  left: "none"` and ` right: "sample"`
- **admission_property_campaign, 4 passed, 0 failed.** The oracle's FROM rule checks the campaign's own rebuilt string (`composed_sql`), so it is not a red-first test. §4 does not list it among M6's reds.
- **b1_projection_hostile_names, 12 passed, 4 failed.** Each of T1 `a_column_named_like_a_folders_key_reads_the_files_own_values`, T2 `a_column_named_like_a_folders_key_in_another_case_reads_the_files_own_values`, T-DEEP `a_key_folder_above_the_files_parent_replaces_no_value` and T-DECL `a_declared_identity_beside_a_column_named_like_a_folders_key_reads_the_files_own_values` failed with, verbatim: `assertion `left == right` failed: the canvas read's `zone` values`. Left was ten `"folder"`; right was `"col0-row0"` to `"col0-row9"`.
- **covering_case_collision, 16 passed, 4 failed:**
  - T3 `an_id_column_named_like_a_folders_key_is_verified_over_the_files_own_ids`, verbatim: `the open succeeds: IdentityUnusable { column: "id", detail: "10 rows carry only 1 distinct values, so at least two features share an identity. ADR-010 rule 2 resolves a pick through this id, and a shared id returns a wrong-but-plausible feature with nothing raised", candidate_columns: ["id"] }`
  - T4 `a_geometry_column_named_like_a_folders_key_reads_the_files_own_wkb`, verbatim: `the open succeeds: Source("geometry column `geometry` is Utf8; WKB must be a binary column")`
  - T5 `a_bbox_column_named_like_a_folders_key_keeps_the_covering_and_reads_the_files_own_rows`, verbatim: `the covering is kept`
  - CC-6 `a_file_under_a_key_value_folder_opens_with_its_covering_kept`, verbatim: `assertion `left == right` failed`, with left `["id", "geometry", "bbox", "year"]` and right `["id", "geometry", "bbox"]`
- **lod_tier_builder, 19 passed, 1 failed, 3 ignored, 517.41 s:**
  - T-D `a_declared_identity_named_like_a_folders_key_is_refused_at_open_as_a_column_the_file_lacks`, at its `Ok(_)` arm, verbatim: `a declared identity named after a folder's key opened`
- **read_parquet_file_only_scan, 0 passed, 1 failed:**
  - T-SCAN `the_engine_source_reads_a_users_file_through_one_spelling`, verbatim: `assertion `left == right` failed: counted lines: [`, ending in `  left: 8` and ` right: 1`. The eight counted lines are S1 to S8: four in dataset.rs, one in index.rs, two in layout.rs, one in stream.rs.

These are the predicted reds: every §4 carried test is red except the campaign oracle. Amendment 1 item 3 also predicts the three SQL-TEXT reds.

## R3e (at 774bdb32)

- cargo reported "Finished ... in 2m 57s".
- 55 result lines (54 test binaries plus doc-tests): 502 passed, 0 failed, 20 ignored. No FAILED line.
- Per binary (passed / ignored), the non-zero ones: lib 214/0, admission_format_semantics 24/0, admission_instruments 1/0, admission_p4_corpus 0/1, admission_property_campaign 4/0, admitted_integer_overflow 5/0, b1_nul_declared_identity_no_scan 1/0, b1_nul_native_id_scan_once 1/0, b1_projection_hostile_covering 2/0, b1_projection_hostile_names 16/0, batch_sizing 5/0, cancel_execute_window 1/0, connection_reuse 12/0, covering_case_collision 20/0, covering_names_missing_column 4/1, filter_composition 1/0, filter_type_admission 7/0, first_batch_and_pruning 17/0, fixture_generation 6/0, geoarrow_batch_fixtures 3/1, geometry_admission 8/0, identity 8/0, import_layout_5gb_digest 0/1, import_layout_5gb_fixtures 0/1, import_layout_digest 0/1, import_layout_fixtures 0/1, index_build_cancellation 9/0, line_corpus 0/2, line_stream 3/0, live_projection 4/0, lod_tier_builder 20/3, lod_tier_cancellation 1/1, lod_tier_measurements 1/4, lod_tier_preflight 1/0, lod_tier_root 1/0, multipolygon_corpus 0/1, multipolygon_stream 3/0, narrow_integer_id_stream 2/0, planner_seam 1/0, point_corpus 0/2, point_stream 3/0, polygon_wire_golden 1/0, predicate_admission 6/0, predicate_referenced_columns 1/0, publish_stream 12/0, read_parquet_file_only_scan 1/0, row_group_seam 1/0, session_identity 18/0, single_file_bracket_name 3/0, slice 22/0, source_observation 4/0, source_watch_adapter 13/0, spatial_index 10/0, stream_fetch_overflow 1/0, doc-tests 0/0.
- The totals equal the engine's counts in CI's windows-2022 job (55 / 502 / 20).

## R4: M6 and M8

Both mutations were made by `node D:/wt-data/v02fix/gate/mut.cjs apply <id>`. The script records the file's sha256, refuses unless the anchor stands exactly once, and saves the original bytes. The restore is by `mut.cjs restore <id>`, which rewrites the saved bytes and compares sha256.

**M6: the option removed from `read_parquet_file_only`.**
- The change in engine/src/dataset.rs: `format!("read_parquet({arg}, hive_partitioning = 0)")` became `format!("read_parquet({arg})")`. The anchor stood once.
- sha256 before 1d4faf07bec3dd9a009705884f846d1a93756e5aab8965599a8459feaa509f67, which equals HEAD's blob. After: 6a0876386c6c99dfe8172f1c93c722de3c5334488cce9753490774419eb4a967.
- Reds, 11 across the 5 files. Every other test in those files stayed green.
  - b1_projection_hostile_names: T1, T2, T-DEEP, T-DECL, each verbatim `assertion `left == right` failed: the canvas read's `zone` values`.
  - covering_case_collision: CC-6, verbatim `the open succeeds: InternalInconsistency { detail: "the file's footer lists 3 top-level column(s) but the schema probe reported 4; which column each name reads could not be decided" }`. T3 and T4 had the same messages as at R2. T5 verbatim `the covering is kept`.
  - admission_format_semantics: T5s (left `"none"`, right `"sample"`).
  - lod_tier_builder: T-D, verbatim `expected engine.identity_unusable, got internal inconsistency: the file's footer lists 3 top-level column(s) but the schema probe reported 4; which column each name reads could not be decided`. That panic is at the `Err(other) => panic!(...)` line of T-D, so **T-D fails at its `Err(other)` arm**, which is the arm Amendment 1 item 2's comment names. No comment change is owed.
  - read_parquet_file_only_scan: T-SCAN, at its `assert!(line.contains("hive_partitioning = 0"), "{line}")`, with the line `    format!("read_parquet({arg})")`.
- §5's "M6 turns red exactly the tests named in §4", read over these five files (Amendment 1 item 3), holds. The three SQL-TEXT tests are outside the M6 run, as that item says; R2 showed them red against the same text.
- Restore: sha256 now 1d4faf07bec3dd9a009705884f846d1a93756e5aab8965599a8459feaa509f67, EQUAL. Porcelain empty.

**M8: S6 (`SpatialIndex::build_observed`, engine/src/index.rs) spelled inline without the option.**
- The change: `src = crate::dataset::read_parquet_file_only(&format!("'{}'", <path>))` became `src = format!("read_parquet('{}')", <path>)`. It is a four-line anchor that stood once.
- sha256 before fe779ae3ecda9d314c5182244dba39f4e0f758bbcbd63b3fd484c31421eabdc3, which equals HEAD's blob. After: 94bceadd03477bb37562b578f95343aa919d12feff03e7ae405bc8f6d9e903d3.
- The one red: T-SCAN `the_engine_source_reads_a_users_file_through_one_spelling`, verbatim `assertion `left == right` failed: counted lines: [`. It counted two lines, dataset.rs's one statement and index.rs's `"read_parquet('{}')",`. This is "T-SCAN only", as predicted.
- Restore: sha256 now fe779ae3…bdc3, EQUAL. Porcelain empty. HEAD 774bdb32.

**M1 to M5 and M7: not run.** I note that R2's T-ALIGN red is a run against the base's `m < n`, which is exactly M7's text.

## CI of the pull request (read by gh at 06:13:33Z and again at 06:59:00Z: 20 checks, all pass, head 774bdb32)

**Product CI — Rust workspace.** The pull_request run is 47614720734, success; the push run is 47614602769, also success. Jobs of the pull_request run:

| job | runner | conclusion | started | completed |
|---|---|---|---|---|
| 145972133299 "cargo test --workspace (windows-latest)" | windows-2022 (the job keeps its old name, by the workflow's matrix comment) | success | 05:47:08Z | 06:03:24Z |
| 145972133314 "L1 portable correctness · cargo test --workspace (ubuntu-24.04)" | ubuntu-24.04 | success | 05:47:11Z | 05:52:57Z |
| 145972133137 "L1 portable correctness · cargo test --workspace (macos-latest)" | macos-latest | success | 05:47:10Z | 05:56:10Z |

Counts are from each job's "Run the ordinary suite" step. My script pairs each Running or Doc-tests line with its test-result line; there are 131 pairs in each job and 0 FAILED lines.

| | kernel (binaries / passed / failed / ignored) | engine | data-plane | renderer | skp |
|---|---|---|---|---|---|
| windows-2022 | 62 / 520 / 0 / 47 | 55 / 502 / 0 / 20 | 6 / 53 / 0 / 0 | 4 / 34 / 0 / 0 | 4 / 63 / 0 / 0 |
| ubuntu-24.04 | 62 / 510 / 0 / 49 | 55 / 468 / 0 / 39 | 6 / 53 / 0 / 0 | 4 / 34 / 0 / 0 | 4 / 63 / 0 / 0 |
| macos-latest | 62 / 510 / 0 / 49 | 55 / 468 / 0 / 39 | 6 / 53 / 0 / 0 | 4 / 34 / 0 / 0 | 4 / 63 / 0 / 0 |

The kernel suite is green on all three systems, so R3k stays away (§0.3).

**Other workflows at the head:**
- pull_request runs, all success: Governance CI 47614720717, Product CI — shell 47614720800, DCO 47614720738, Exposure scan 47614720744, Ported notices 47614720787, Rust fmt 47614720763.
- push runs, all success: shell 47614602765, Ported notices 47614602734, Rust fmt 47614602829, Governance CI 47614602854.
- Governance CI step by step: node --test, verify:cites, verify:quotes, verify:test-claims, verify:plan, buildHealth smoke, the queue drift check, the site drift check, the MOVED.tsv check, forms-layout and cfg-boundary all succeeded. That matches Amendment 1 item 8's predictions; verify:plan was not predicted and passed.
- No product-ci-viewer, pages, release-artifacts or adr-003 run exists for the head. tauri-build.yml ran as a called job; see D-1.
- No run was red, cancelled or timed out, so Amendment 1 item 12 and Amendment 2 item 10 have nothing to act on.
- URL form: https://github.com/<owner>/spatial-ide/actions/runs/47614720734

## Checks

**§8 items 1 to 16, against `origin/release/v0.2...HEAD`:**

1. My script walked every .rs file under engine/src. The only counted `read_parquet(` line outside comments and column-0 `#[cfg(test)]` `mod tests` blocks is `format!("read_parquet({arg}, hive_partitioning = 0)")` in dataset.rs. The rest are comment lines (dataset.rs, layout.rs, stream.rs, trace.rs) or lines in the test modules (dataset.rs `filename=true`, pool.rs, stream.rs's four SQL-TEXT strings). There is no `parquet_scan` and no bare `FROM '<file>'` read. Clean.
2. No diff line touches `parquet_schema`, `parquet_kv_metadata`, `parquet_metadata` or `CONFIGURE_SQL` (grep of the +/- lines; rc 1). Clean.
3. The only added `pub` is `pub(crate) fn read_parquet_file_only`. Clean.
4. `check_names_align` now tests `m != n` and returns `InternalInconsistency`. Its detail format string is byte-identical to the base's (both read side by side). Clean.
5. The added tests open only through `Dataset::open_cancellable`. Key-folder opens are read by both `stream_projected_with_cancel` and `stream_for_publish` (`zone_under_a_key_folder` and `both_reads`), and those files equal PR 381's. Clean.
6. No path under kernel/src, protocol/, frontends/, renderer/, capabilities/ or docs/, no lod.rs, and no Cargo manifest or lockfile is in the diff (name-only grep, rc 1). Clean.
7. No new operator-facing string: the src additions are SQL text, doc comments and one comment. Clean.
8. My script checked the nine lines of KNOWN-LIMITATIONS.md at the head (lines 1 to 7 and 9 of the nine are compared below). Lines 1 to 7 and 9 are byte-equal to KNOWN-LIMITATIONS.md at 3debf439. Line 8 equals the form's Amendment 1 item 10 fence line, and also equals 3debf439's line 8 with ADV-2026-12-06-21 item 2's fence sentence (one leading space) inserted before ` -->`. Line 9 is blank. The rest of the file equals the base's, and the next line is the heading "On main since v0.1.0 — not in any release yet". A tampered control (one word changed) was caught. Clean.
9. admission_property_campaign.rs's diff equals PR 381's (item 16). Clean.
10. No T-REWRITE, `identity_file_index`, `identity_source` or `write_source_with_ids`. lod.rs is untouched. Clean.
11. There are two commits, each with a single parent (no merge), and no record path. Clean.
12. Every diff I read used the three-dot range. Clean.
13. I did not read, list or change D:/wt/sit-v02 or C:/dev/spatial-ide, and no app was started. See also Disclosure N-1. Clean.
14. All five runs were in shared holds; no bound was raised and no run was repeated. Clean.
15. Numstat is 607 + 42 = 649 over 12 files, under the ceiling of 800. Clean.
16. For each of the ten as-is files, I compared `git diff 3debf439^1 3debf439` with the branch's diff, with `@@` and `index` lines removed. All ten are EQUAL (dataset.rs, stream.rs, index.rs, layout.rs, trace.rs, admission_format_semantics.rs, admission_property_campaign.rs, b1_projection_hostile_names.rs, covering_case_collision.rs, read_parquet_file_only_scan.rs). A tampered control was caught. For T-D, I applied Amendment 1 items 1 and 2 to §2.3's fence by anchored replacement; the result equals the head's T-D modulo whitespace, and a tampered control was caught. The head's only lines not in that text are rustfmt's split of `scratch_dir("lod-id-D").join("year=2024").join("source.parquet")` into three lines. The ignore value equals the branch's sixteen attributes; the head file now holds 17 of them. The timestamp `"2026-12-03T00:00:00Z"` equals main's T-D at 3debf439. Clean.

**Item 85's rendering (Amendment 1 item 6).** I rendered KNOWN-LIMITATIONS.md at the head with `gh api -X POST markdown -f mode=gfm -F text=@...`. Item 85 renders as its own `<ol start="85">`, after the closing `</ol>` of item 44's list and the 2026-11-16 paragraph, and before the h2 "On main since v0.1.0 — not in any release yet". It renders as 85. No comment text appears in the HTML (no escaped `<!--`). §5's render prediction holds.

**§2.4's clauses, extended by Amendment 2 item 8, read on the branch.** Every clause holds.
- `DatasetRef::check` (kernel/src/dataset_ref.rs) compares only the observation (`components_differing_from`) and the admission claims (crs, identity).
- `host_minted_identity_declaration` (kernel/src/skp.rs) calls `IdentityDeclaration::new`, which sets `skip_uniqueness_check: false` (engine/src/identity.rs).
- `error_of` and `filter_error_of` exist (kernel/src/skp.rs), with the code `filter_unknown_column` (its test asserts `skp.filter_unknown_column`). `FilterError::UnknownColumn`'s Display in engine/src/predicate.rs writes `refused: `{column}` is not a column this dataset carries`.
- `admit_identity`'s declared (Mapped) arm refuses with the detail `"the file has no such column"`.
- The describe payload's `schema` in kernel/src/skp.rs is built from `ds.file_schema().fields()`.
- FilterPanel renders `Applied: {appliedFilter.predicate}`.
- `DEFAULT_RESIDENCY_ARM` is `"candidate"`.
- `ENGINE_REFUSAL_NOTICE` begins "The project was not opened in this window."
- `colourByNotRestoredNotice` and `reopenApply` exist in reopenNotices.ts and openProject.ts.
- `onCameraChange` is in tileViewportStreamManager.ts. `handleViewportChange` and `reissueUnrestricted` are in candidateArmSession.ts.
- `Projects::open_project` reaches `host.open_under` (kernel/src/project/mod.rs). `open_engine_stream` is in kernel/src/lib.rs and `run_inner` in kernel/src/publish/mod.rs.
- `setResidencyArm` is registered only inside the App.tsx effect that opens with `if (!isInstrumentedBuild()) return;`, with no other `useEffect(` between that guard and the registration.
- The branch's kernel/ and frontends/ are not changed by the diff.

**PR 381's ten as-is files:** see §8 item 16 above.

## Posture (§9; ADV-2026-11-29-06 item 2)

- **(a) docs/09 (read whole on the branch): changes nothing.**
  - docs/09 does not speak of the FROM. Its "Predicate admission" section binds only that `json_serialize_sql` is statically linked and that admission fetches no extension at runtime.
  - The FROM of the statement a filter is composed into (`Dataset::build_sql`) becomes `read_parquet(?, hive_partitioning = 0)`. That is a named option of the built-in reader: no extension, no network, no new filesystem reach. The caller's predicate still enters only the WHERE, in its one paren pair (SQL-TEXT tests green at R3e).
  - The campaign oracle's rule for that shape (`check_composed` in admission_property_campaign.rs) stays one exact shape. It requires a `read_parquet` table function with exactly two children: the PARAMETER, and a COMPARE_EQUAL of COLUMN_REF `hive_partitioning` with the INTEGER constant 0. That is no wider than the base's one-PARAMETER rule.
  - The oracle checks the campaign's own rebuilt string (`composed_sql`), not `build_sql`'s output. That was already so at the base, and the campaign stayed green at R2.
- **(b) how the data plane admits a consumer (ADR-019, ADR-020): changes nothing.** No file under protocol/ or kernel/src is touched. Admission (token, Origin) is not in the diff.
- **(c) the app's commands and capabilities/: changes nothing.** No file under frontends/ or capabilities/ is touched, and no command is added.

## Findings

No Correctness or Evidence finding.

**D-1 (Documentation, must-fix before the merge, on the form on main by an appended row).**
- The defect: §0.3's "Do not run" line says tauri-build.yml does not run (tags and dispatch). On the branch, tauri-build.yml's one trigger is `workflow_call`. product-ci-shell.yml calls it as its job `tauri-build`, named "tauri build (NSIS, build-only, no signing)". That job ran, green, in both shell runs at the head (jobs 145972133467 and 145971763433).
- The words for the appended row:
  - Old: `release-artifacts.yml and tauri-build.yml (tags and dispatch);`
  - New: `release-artifacts.yml (tags and dispatch); tauri-build.yml is not a workflow of its own (its one trigger is workflow_call): product-ci-shell.yml calls it as the job "tauri build (NSIS, build-only, no signing)", which runs for this pull request;`
- Clause check against the branch:
  - release-artifacts.yml's `on:` is `push: tags:` and `workflow_dispatch`.
  - tauri-build.yml's `on:` is `workflow_call` alone.
  - product-ci-shell.yml has `uses: ./.github/workflows/tauri-build.yml` under that job name.
- This is not the human's wording.

**D-2 (Documentation, must-fix in the closing record).**
- R1's drop on D: was 7,822 MB (76,420 to 68,598), against §6.1's filed 6,058 MB for the engine's test build. The whole of R1 to R4 took 9,269 MB.
- The §6.1 rule held at every boundary. After R4, D: is 67,151 MB, and 67,151 minus R6's filed 7,378 MB is 59,773 MB, above 40,960.
- The closing record should carry R1's measured drop instead of the filed figure when it states R6's margin. These are words for a record, not the human's.

**N-1 (Disclosure, no change).** On Windows, the test processes of R2, R3e and M6 (lod_tier_builder and the LOD suites) used `POLYGONS_100K`, the fixed path into the main checkout's target in engine/tests/common/mod.rs. The form discloses this in §0.5 and accepts it. I did not list or read that folder myself. C:'s free space moved by at most 25 MB across all runs.

**N-2 (Disclosure, no change).** The worker's commits were formatted with toolchain 1.100.0 (its report). My runs used the default stable 1.97.1. CI's rust-fmt check is green at the head (runs 47614720763 and 47614602829).

## Files read, with the part read

- D:/wt-data/v02fix/gate/form.md: the form exported from origin/main 3d918e9c, whole.
- D:/wt-data/v02fix/gate/worker-report.md: the worker's report from the same commit, whole.
- D:/wt-data/v02fix/gate/ruling21.md: ADV-2026-12-06-21 from origin/main, lines 10 to 35 (items 1 and 2 and both fences).
- D:/wt-data/v02fix/gate/prior-gate.md: the fix's build-gate reviewer report at 4a099740, exported from origin/main. Only its run and mutation rows and its R2 lines, by grep.
- The branch at 774bdb32:
  - the whole diff of engine/src, engine/tests/lod_tier_builder.rs, engine/tests/admission_property_campaign.rs and KNOWN-LIMITATIONS.md against `origin/release/v0.2...HEAD` (the KNOWN-LIMITATIONS lines displayed cut at 400 characters; compared whole by script);
  - lod_tier_builder.rs: `scratch_dir`, the start of `write_source`, and the ignore attributes by grep;
  - read_parquet_file_only_scan.rs, whole (65 lines);
  - engine/tests/common/mod.rs: `POLYGONS_100K` and `polygons_100k`;
  - engine/src/dataset.rs: `check_names_align` and `admit_identity`'s declared arm;
  - engine/src/identity.rs: `IdentityDeclaration::new`;
  - engine/src/predicate.rs: `UnknownColumn`'s Display;
  - kernel/src/dataset_ref.rs: `DatasetRef::check`;
  - kernel/src/skp.rs: `host_minted_identity_declaration`, the describe `schema` block, and greps for `error_of`, `filter_error_of` and the codes;
  - kernel/src/project/mod.rs, kernel/src/lib.rs and kernel/src/publish/mod.rs: greps for `open_project`, `open_under`, `open_engine_stream` and `run_inner`;
  - frontends/shell/src: greps in residencyArm.ts, reopenNotices.ts, FilterPanel.tsx, openProject.ts, candidateArmSession.ts and tileViewportStreamManager.ts, and the App.tsx effect from its `isInstrumentedBuild()` guard to its cleanup;
  - docs/09_Security_and_Privacy.md, whole;
  - .github/workflows: product-ci-rust.yml (matrix lines by grep), product-ci-shell.yml (`on:` and the tauri-build job), and the `on:` blocks of tauri-build.yml, release-artifacts.yml, pages.yml and product-ci-viewer.yml.
- From 3debf439, release/v0.2 and HEAD, by script: KNOWN-LIMITATIONS.md, lod_tier_builder.rs (main's T-D and T-REWRITE region read), and the ten files' diffs.
- CI: `gh pr checks 396`; `gh run view` jobs of runs 47614602769, 47614720734, 47614602765, 47614720800 and 47614720717 (steps); the full logs of jobs 145972133299, 145972133314 and 145972133137 (counted by script; a few dozen lines read directly); `gh run list` for the head commit.
- My own logs: r1.log, r2.log, r3e.log, m6.log and m8.log (summary lines and failure blocks), the meta and hold files, and the rendered kl-head.html around item 85.

REPORT PATH: state/consults/gates/2026-12-06-v0-2-open-path-hive-key-and-footer-column-fix-build-gate-reviewer.md

No call was refused.
