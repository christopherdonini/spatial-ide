# open-path-hive-key-and-footer-column-alignment: the build gate, the reviewer, attempt 1, at 4a099740 (PASS WITH NOTES)

*The reviewer's build gate on the piece (node:open-path-hive-key-and-footer-column-alignment@build-gate-reviewer), attempt 1, at the branch head 4a09974033a48f260511d8fb976e6daa71e382d3 (a0bbab20 with the architect's D-1 words, db7215d8, and KNOWN-LIMITATIONS item 85 in the advisor's words, ADV-2026-12-03-27), with the form (`governance/forms/engine/OPEN-PATH-HIVE-KEY-AND-FOOTER-COLUMN-ALIGNMENT-FULL-PREREGISTRATION.md`, Amendments 1 to 4) and the records read at main ea691fc2. Filed by the custodian from the reviewer's final message, below the rule, byte for byte with the two-space indent the harness adds removed (12897 bytes, sha256 02d8706d3b3f0a94e0084c4dc6fbd29321bac25196abff14d8d8ecd3bb5bd653). The reviewer was dispatched as logged at 2026-12-03T21:16:25Z, and its message was received before 2026-12-03T22:30:54Z (date -u, the hold note). By the facts script, its records run from 2026-12-03T21:16:15.460Z to 2026-12-03T22:30:02.146Z, 244 on claude-opus-5-5; its calls: Bash 251, Read 14, SubagentHandback 1. The 125 calls the script lists as naming the main checkout are Bash calls by their working folder alone, the folder every call starts in. The custodian read each run's start and end files and test result lines in the gate's log folder (D:/wt-data/openpath/gate-rev) against the report's table, by script: the times agree, R2 has 15 failed, R3 has 520 and 28 passed with none failed, R5 4 passed, and each mutation run has the failed count its row gives. The gate log's row for it is numbered 3 for this node and gate, after the form gate's two rows.*

---

PASS WITH NOTES AT 4a099740 (reviewer, build gate); POSTURE (a) FROM changes nothing, ORACLE changes nothing; (b) changes nothing; (c) changes nothing — cut/open-path-hive-key-and-footer-column-alignment @ 4a09974033a48f260511d8fb976e6daa71e382d3

Main commit read: ea691fc2747667b77c568f771fab16140c9326b0. Diff range is three-dot, ea691fc2...4a099740. The worktree was D:/wt/openpath. Logs are in D:/wt-data/openpath/gate-rev, files r-01 to r-41.

## Check 1: commits and scope
- There are four commits on the branch:
  - 193495a5: the tests.
  - a0bbab20: the fix.
  - db7215d8: 1 insertion and 1 deletion, in the module doc of engine/tests/admission_property_campaign.rs only. It changes words only, and it is the D-1 change from the architect's gate.
  - 4a099740: KNOWN-LIMITATIONS.md only, 3 insertions and 3 deletions.
- numstat (added/ceiling):

  | File | Added / ceiling | Note |
  |---|---|---|
  | dataset.rs | 79/80 | |
  | index.rs | 7/4 | class 8, recorded in Amendment 4 |
  | layout.rs | 6/10 | |
  | lod.rs | 13/20 | ceiling as amended by Amendment 2, change 25 |
  | stream.rs | 16/20 | |
  | trace.rs | 2/4 | |
  | admission_format_semantics | 68/70 | |
  | admission_property_campaign | 30/30 | |
  | b1 | 121/220 | |
  | covering_case_collision | 206/220 | |
  | lod_tier_builder | 82/110 | |
  | read_parquet_file_only_scan | 65/75 | |
  | KNOWN-LIMITATIONS.md | 6 | |
  | **Total** | **701 against 800** | |

- §8 was read item by item and nothing hits:
  - The only new item is the `pub(crate) fn read_parquet_file_only`. No `pub` item is added.
  - No metadata line or CONFIGURE_SQL line is touched.
  - No path outside scope is touched.
  - The InternalInconsistency detail is unchanged.
  - Every key-folder open goes through `Dataset::open_cancellable`.
  - T-REWRITE and T-D accept only `Source` and `IdentityUnusable`, respectively.
  - No bound was raised.

## Check 2: R2, the 193495a5 tree for the seven files
- Every test §4 marks red was red at an assertion:
  - T1, T2, T-DEEP and T-DECL: the 4 tests in b1.
  - T3, T4, T5 and CC-6: the 4 tests in covering_case_collision.
  - T5s.
  - T-D.
  - T-ALIGN.
  - SQL-TEXT: the 3 tests in stream.rs.
  - T-SCAN.
- T-REWRITE was green, as §4 predicts.
- The restore was checked by sha256 against r-04-r2-saved, and porcelain was empty afterwards.

## Check 3: R3 green
- `cargo fmt --check` exited 0.
- Engine: 520 passed, 0 failed, 20 ignored, over 57 `ok` result lines, in 1009 s against a bound of 2700.
- Kernel: dataset_ref 5 passed and project_save 23 passed, in 500 s against the remaining bound of 1691.

## Check 4: R4 mutations
Each mutation was applied by one anchored `node -e` command and restored by sha256 against its saved copy. Porcelain was empty after each run. Every red was at an assertion or a refusal, and no run hit a compile error.

| Mutation | Red | Notes |
|---|---|---|
| M1 (S1) | CC-6 and T4, as named | T3 and T5 were also red |
| M2 | CC-6 alone | |
| M3 | T5s alone | |
| M4 | T3 alone | |
| M5 | b1's 4 tests (T1, T2, T-DEEP, T-DECL) and the 3 SQL-TEXT tests | Run as two commands, r-29 and r-30, because it has two test files |
| M6 | T1 to T5, T-DEEP, T-DECL, T5s, CC-6, T-D and T-SCAN, across five files | T-ALIGN, as expected, stayed green |
| M7 | T-ALIGN alone | |
| M8 | T-SCAN alone | I chose **S6**, the S6 site in `SpatialIndex::build_observed` (index.rs) |
| M10 | T-REWRITE alone | 22 passed, 3 ignored |
| M11 | T-REWRITE alone | 22 passed, 3 ignored |

## Check 5: R5 campaign
`admission_property_campaign` gave 4 passed, 0 failed, exit 0, in 36 s. `filter_admission_property_campaign` passed under the oracle's two-child FROM rule.

## Check 6: tests against §4 and §8 item 5
- Every row is present under the form's names.
- Each key-folder test opens through `Dataset::open_cancellable`:
  - in covering_case_collision.rs: `opened_under_a_key_folder`;
  - in b1: `zone_under_a_key_folder`;
  - the T5s test.
- Each key-folder test reads both ways, with `stream_projected_with_cancel` and with `stream_for_publish`:
  - covering_case_collision.rs: through `both_reads`;
  - b1: through `zone_under_a_key_folder`;
  - T5s: directly.
- Departure 2 uses an empty projection for the identity, geometry and covering columns. I confirm the architect's check 6 on it: `build_sql` still reads those columns. T3 compares ids, T4 compares WKB, and T5, T5s and CC-6 compare the row count over the true extent. M1, M4 and M6 turned those tests red, so they bite.

## Check 7: class 8, index.rs
index.rs has 7 added lines against a ceiling of 4. All 7 are the S6 call wrapped by rustfmt plus the FROM line. That matches Amendment 4's reason, and nothing else in index.rs changed.

## Check 8: the worker report
Its claims match the diff and the runs. Departure 1 is the target folder; it is a disclosure only. Departures 3 to 5 are process notes with no code effect.

## Check 9: CI at 4a099740
- All runs have completed.
- `gh pr checks 381` shows pass for:
  - ubuntu L1;
  - windows `cargo test --workspace` (18m26s);
  - fmt;
  - cfg boundary;
  - DCO;
  - profile-path;
  - ported-notices, both runs;
  - tauri build;
  - verify:plan;
  - shell.
- The macOS L1 job shows as "fail", but its job conclusion is `cancelled` and no step failed. Its annotations, verbatim:
  - `failure: The job was not acquired by Runner of type hosted even after multiple attempts`
  - `notice: Due to capacity constraints, jobs targeting macOS arm64 runners may experience longer queue times.`

  So the "Product CI — Rust workspace" run 47202566687 concludes failure only because of the runner. The macOS tests did not run at this head.

## Check 10: posture
- Posture (a), the FROM: changes nothing.
  - What I checked: the only change is the engine-written constant `, hive_partitioning = 0` inside `read_parquet(...)`. It comes from `read_parquet_file_only` (dataset.rs) and is used by `Dataset::build_sql` (stream.rs). The predicate still rides verbatim after `WHERE`: SQL-TEXT is green, and M5 turned it red.
  - What would refute it: any predicate text placed inside the FROM, or a parse of the option that needs an extension load. CONFIGURE_SQL is untouched, and autoload and autoinstall are off.
- Posture (a), the oracle's rule: changes nothing.
  - What I checked: the campaign oracle at head accepts exactly two FROM children, the PARAMETER and COMPARISON COMPARE_EQUAL (COLUMN_REF `hive_partitioning` against the INTEGER constant 0). It refuses every other FROM, the old one-child form included. The P3 walk and the forbidden list are unchanged, and R5 is green.
  - What would refute it: a relaxed walk or forbidden list, or a FROM accepted with other children.
- (b) changes nothing.
  - What I checked: no protocol/ or kernel/ file and no data-plane file is in the diff.
  - What would refute it: any change to protocol/ or to the SKP data-plane admission.
- (c) changes nothing.
  - What I checked: no frontends/ or capabilities/ file is in the diff, and no command changes.
  - What would refute it: a command or capability file in the diff.

## Check 11: out of scope, by command
`git diff --name-only ea691fc2...4a099740` lists KNOWN-LIMITATIONS.md, six files under engine/src/ and six under engine/tests/. Filtering that list with `grep -E '^(protocol|frontends|kernel)/|capabilities'` matched nothing, with exit code 1.

## Check 12: item 85's words
- Byte-for-byte check: the fence occurs once (sha256 930fd026...), with 3 insertions and 3 deletions in the diff. The heading and the first paragraph are unchanged.
- The "On main" paragraph, sentence by sentence:
  1. "No column added, no value replaced": true. T1, T2, T-DEEP and CC-6 are green; M1, M5 and M6 turned them red.
  2. The `zone=folder` and `ZONE=folder` cases, the parent folder, and "not tried, rests on code": true. These are b1's kv-zone, ZONE and kv-deep fixtures.
  3. The `id=7` and `geometry=a` files now open: true (T3 and T4).
  4. The covering is kept: true (T5 and T5s).
  5. The filter clause, "by the code … not tried": true. `build_sql` uses `read_parquet_file_only`, and no test applies a filter under a key folder.
  6. "What you lose" (`year=2024`): true. CC-6's resident names are `id, geometry, bbox`.
  7. A declared identity is refused as `engine.identity_unusable` with "the file has no such column": true (T-D, `admit_identity`, and `error_of` in kernel/src/skp.rs).
  8. The reopen sentences, from "A project saved…" to the end: true by the code, not run. My brief forbids any app run. I spot-checked the code:
     - `Projects::open_project`, which goes through `open_under`;
     - `reopenApply` and `readStyleDocument` in openProject.ts;
     - the reissue path in candidateArmSession.ts;
     - `onCameraChange` in tileViewportStreamManager.ts;
     - `ENGINE_REFUSAL_NOTICE` in reopenNotices.ts, which begins with exactly the sentence the item quotes.
- The comment, clause by clause: true. The details:
  - `stream_with_cancel`, `stream_projected_with_cancel` and `stream_for_publish` (stream.rs) all build their statement through `build_sql`.
  - `check_names_align` refuses in both directions; M7 turned T-ALIGN red.
  - The comment's `a0bbab20` pin holds at the head, because after a0bbab20 only the campaign doc line and KNOWN-LIMITATIONS.md changed.
  - All five state/ paths it cites are present at ea691fc2.
- All eleven Pinned-by tests and T-SCAN passed by name in R3 (r-18).
- The e2e regression suite opens only the manual-walkthrough `*.parquet` fixtures under the repository target. None sits under a `<name>=<value>` folder.
- No sentence is untrue, so I propose no Old/New words.

## Runs
All cargo runs went through the shared hold, with CARGO_TARGET_DIR at D:/wt-data/openpath/target and TMP and TEMP at gate-rev/tmp. The machine script never returned 96 to 99. Under "Command", each line gives the scope (package and test files) in my own words, not the exact command; every run used `cargo test --locked -p spatial-engine` except the kernel run and fmt. Exit codes: "fail" means cargo printed its `error: test failed` summary.

| id | Command (paraphrase) | Start (UTC) | End (UTC) | Exit | Result |
|---|---|---|---|---|---|
| r-05 R2 | engine lib and six test files at the R2 tree | 21:17:10 | 21:26:49 | fail | reds as §4 predicts; T-REWRITE green |
| r-17 fmt | `cargo fmt --check` | before R3 | | 0 | clean |
| r-18 R3e | engine, whole package | 21:27:10 | 21:43:59 | 0 | 520 passed, 20 ignored |
| r-19 R3k | kernel: dataset_ref and project_save | 21:44:08 | 21:52:28 | 0 | 5 and 23 passed |
| r-21 M1 | covering_case_collision | 21:52:44 | 21:53:00 | fail | 4 red |
| r-23 M2 | covering_case_collision | 21:53:18 | 21:53:33 | fail | CC-6 |
| r-25 M3 | admission_format_semantics | 21:53:51 | 21:54:06 | fail | T5s |
| r-27 M4 | covering_case_collision | 21:54:21 | 21:54:36 | fail | T3 |
| r-29 M5a | b1_projection_hostile_names | 21:54:52 | 21:55:07 | fail | 4 red |
| r-30 M5b | lib, filter_composition | 21:55:14 | 21:55:26 | fail | 3 red |
| r-32 M6 | five test files | 21:55:42 | 22:04:55 | fail | 11 red |
| r-34 M7 | lib, T-ALIGN | 22:05:13 | 22:05:31 | fail | T-ALIGN |
| r-36 M8 (S6) | read_parquet_file_only_scan | 22:05:46 | 22:05:55 | fail | T-SCAN |
| r-38 M10 | lod_tier_builder | 22:06:13 | 22:15:17 | fail | T-REWRITE |
| r-40 M11 | lod_tier_builder | 22:15:34 | 22:24:48 | fail | T-REWRITE |
| r-41 R5 | admission_property_campaign | 22:24:58 | 22:25:34 | 0 | 4 passed |
| CI read | `gh pr checks 381`; `gh run view 47202566687` | about 22:26 | | 0 | as in check 9 |

The working tree was clean (porcelain empty) at the end, and HEAD is 4a09974033a48f260511d8fb976e6daa71e382d3.

## Findings
- **Correctness:** none.
- **Evidence:** none.
- **Documentation:** none.

## Notes and open readings
1. **macOS L1 did not run at 4a099740** (the runner was not acquired). Whether the merge waits for a macOS run is the custodian's call under the rulings on the macOS job; I rule nothing on it.
2. **M1 also turned T3 and T5 red** besides the named tests. That is extra coverage, not a gap.
3. **A process deviation on my side.**
   - R2's hold line wrote its start-time file before the `cd`.
   - The `df` before R3k, and one sha256 before M5b, went into background output that I did not read. I re-read `df` straight afterwards (C 42922 MB, D 50268 MB) and checked the mutation's hash separately.
4. **A shared-fixture disclosure.**
   - lod_tier_builder takes the polygons-100k fixture from the repository's shared target (engine/tests/common/mod.rs, `POLYGONS_100K`) and may regenerate it. It ran in R2, R3, M6, M10 and M11.
   - I did not open that path myself; only the test binary may have.
5. **Reserved for the human.** ADV-2026-12-03-13 item 11 and ADV-2026-12-03-14 item 14: not ruled on.

REPORT PATH: state/consults/gates/2026-12-03-open-path-hive-key-and-footer-column-alignment-build-gate-at-4a099740-reviewer.md
