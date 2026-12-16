IDSCAN FIX COMMIT: PUBLISHED fe486c64b5ab2daa5e2226ad11374ce57f1b6031; +58/-41 over 3 files against the merge base c06f2f507e0f86e8dcec847e43ece28fbd9a3c55 (99 changed lines, ceiling 150); engine tests exit 0; build without tests exit 0; fmt check exit 0; mutations red at the first assertion 6 of 6 runs; cites exit 0

**Refs.** origin/main 7e89c22aaec4caad35449e1ed1b8f560a21df22f. Merge base c06f2f507e0f86e8dcec847e43ece28fbd9a3c55. Numstat against the merge base: cancel.rs 22/23, dataset.rs 17/9, index.rs 19/9.

**WHERE checks.** HEAD and origin/cut/identity-scan-execute-window-hook both printed 25eea59e... Porcelain was the three " M" files. The three sha256 values matched the brief exactly. The commit made no change after the hash check.

**Step 1.** w-10-check.log ends "RESULT ALL OK" and rc=0. All 13 OK lines: changed lines 99 <= 150; only the three files; 2 added lines (#[cfg(test)] plus run_scan_hook();) in each scan function; signatures unchanged. IDSCAN-MEASURE and cancel_when_executing stand in no tracked file outside governance/ and state/, and the hits there are the form and append-only records.

**Step 2.** All three runs were in a shared hold.
- `cargo test --locked -p spatial-engine`: exit 0, log w-13-engine-test.log.
  - 63 `test result:` lines, all ok. Sum 545 passed, 0 failed.
  - source_watch_adapter did not hang this time.
  - 7 "has been running for over 60 seconds" lines, all in other binaries: the_type_walk_agrees_with_the_binder_over_the_p0_matrix, engine_opens_its_own_tier, the_built_sets_size_is_disclosed_with_the_tiers, tier_build_emits_zero_invalid_polygons, tier_preserves_identity_for_every_row, tier_writer_does_not_reorder_rows, wkb_writer_round_trips_the_first_tier_written. All finished ok.
  - The two tests: dataset::tests::a_cancel_inside_the_identity_scans_execute_window_ends_the_admission_cancelled ... ok. index::tests::a_cancel_inside_the_index_scans_execute_window_ends_the_build_cancelled ... ok.
  - Hold note m-10-hold.txt: HOLD shared, then RELEASED.
- `cargo build --locked -p spatial-engine`: exit 0, log w-14-build.log, finished in 17.71s. Hold note m-11-hold.txt: it waited behind another project's turn (pid 42160), then HOLD and RELEASED.
- `cargo fmt --all -- --check`: exit 0, log w-15-fmt.log.

**Commit.** fe486c64b5ab2daa5e2226ad11374ce57f1b6031, made with `git commit -s -F` from w-16-msg.txt. The message is the brief's subject, a blank line, then the Co-Authored-By trailer. Git added the Signed-off-by line; I typed none.

**Diff.** The hunks of `git diff 25eea59e HEAD` are in the final tool output of my run. In short:
- cancel.rs: the doc comment of `is_executing` now names `test_support::install_scan_hook`'s closure. `cancel_when_executing` is gone. `test_support` now holds a thread-local `SCAN_HOOK`, `install_scan_hook` and `run_scan_hook`.
- dataset.rs: `#[cfg(test)] crate::cancel::test_support::run_scan_hook();` between `prepare` and `query` in `run_identity_scan`. The test installs a hook that stores `token.is_executing()` and cancels. The looker and the IDSCAN-MEASURE block are removed. The RECORDED MUTATION M-1 comment is rewritten. The assertion message is unchanged and carries `{admitted:?}`.
- index.rs: the same hook call between `prepare` and `query_arrow` in `SpatialIndex::scan`. The test uses `install_scan_hook`. The first assertion now carries `{:?}` of `built.as_ref().err()`. The RECORDED MUTATION M-2 comment is rewritten.

**Mutations.** The head was fe486c64b5ab2daa5e2226ad11374ce57f1b6031. Script w-17-mut.mjs, log w-18-mut.log. Each run used `timeout 900 cargo test --locked -p spatial-engine <full name> -- --exact` and exited 101.

| Mutation | Run | Log | Failing test | Assertion message (verbatim) |
|---|---|---|---|---|
| M-1 | 1 | w-21-M-1-run1.log | dataset::tests::a_cancel_inside_the_identity_scans_execute_window_ends_the_admission_cancelled | the identity scan never ran inside the execute window: Err(Cancelled) |
| M-1 | 2 | w-21-M-1-run2.log | same | same |
| M-1 | 3 | w-21-M-1-run3.log | same | same |
| M-2 | 1 | w-22-M-2-run1.log | index::tests::a_cancel_inside_the_index_scans_execute_window_ends_the_build_cancelled | the index scan never ran inside the execute window: Some(Cancelled) |
| M-2 | 2 | w-22-M-2-run2.log | same | same |
| M-2 | 3 | w-22-M-2-run3.log | same | same |

- Each panic was at the first assertion (`saw_window`).
- M-1: dataset.rs sha256 7376ef0d33e6347f4e7afdc5fd90dcdc29c70a8fa9782b842160e751568a4b84 before and after, SAME. Old found once.
- M-2: index.rs sha256 21e8c6d87894429877573bc8ff42043764e095cb8162da4a9cea15c1162700a7 before and after, SAME. Old found once.
- M-1 mutation: `run_identity_scan` is called before the guard, and the guard's closure returns the stored result.
- M-2 mutation: `Self::scan` is called before the guard, and the guard's closure returns the stored result.
- The two failures are the observations. Nothing was committed for them.
- Hold note: m-12-hold.txt, HOLD then RELEASED.

**Cite check.** w-23-cites.log ends: "verify:cites PASS — every rooted (in-tree) path:line reference across 5408 file(s) resolves. (308 loose reference(s) advised above.)" then rc=0.

**Publish.** The push ran alone and printed nothing. Porcelain after the publish is empty. `git ls-remote origin refs/heads/cut/identity-scan-execute-window-hook` prints fe486c64b5ab2daa5e2226ad11374ce57f1b6031. No pull request opened.

**df -m.** The first check (before step 2) showed D: 203462 and C: 43381 MB free. The two later checks were close to that: D: 203261 and C: 43355 after step 2, D: 202362 and C: 43316 at the end. All are above the floors.

**Processes stopped:** none. **Files read:** the form (w-00-form.md), w-04-check.mjs and its log, the last 60 lines of w-05-engine-test.log, the first worker's report and the ruling (the git-show copies are w-11-prevreport.md and w-12-ruling.md, each only partly read), and the diff and source lines around the mutation sites. **Paths needed and not given:** none.

**Departures from the brief or form:**
- The brief did not give the mutation edits. I wrote them as described under Mutations.
- The commit message has Co-Authored-By before the git-added Signed-off-by line, because git appends its trailer last.
- 7 "running for over 60 seconds" lines in the engine run were in other binaries, which all finished ok.

REPORT PATH: state/consults/gates/2026-12-16-identity-scan-execute-window-hook-fix-second-worker-report.md

No call was refused.
