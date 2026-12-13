# The recovery offer's Part 1: K-C43 holds the store's folder open on Windows (Amendment 35), the worker's report

*Filed by the custodian: the worker's hand-back for the one commit Amendment 35 item 10 names, d54f74f9c85e117abe4759d0b2a880786247daeb on cut/b2-piece-1c-step-3-recovery-offer, from 66c94986, made in D:/wt/recov. By the facts script, the worker (claude-sonnet-5-5)'s records run from 2026-11-29T15:30:22.699Z to 2026-11-29T16:13:47.035Z (115 on claude-sonnet-5-5); its tool calls were 8 Read, 116 Bash, 6 Edit, 1 SubagentHandback; its calls that name the main checkout, by how the script finds them: 58 by cwd, 1 by input.message (cwd: the main checkout only as the working folder its shell started in). Its hand-back is below as received, with the harness indent removed: 11444 bytes, sha256 d5fcb0e49563da41068ab03cbbca9167cfccc3ee89e9fa1ae6ffed205d63cdb5. Its logs are in D:/wt/recov-logs, outside the repository.*

---

PUSHED HEAD d54f74f9c85e117abe4759d0b2a880786247daeb. Every step (1 to 11) completed with no stop.

COMMIT: d54f74f9c85e117abe4759d0b2a880786247daeb `test: the recovery offer's Part 1, K-C43 holds the store's folder open on Windows (Amendment 35)`, made with git commit -s (git wrote the sign-off line; I typed none and no address). It ends with the Co-Authored-By line you gave. Base and origin were both 66c94986 and the tree was clean at the start.
git diff --numstat of it:
3	1	kernel/src/recovery.rs
39	14	kernel/tests/recovery.rs
1	1	protocol/skp/SKP-V0.md

HELPERS (kernel/tests/recovery.rs):
- The `#[cfg(windows)]` icacls `set_readable` is gone. `set_readable` is now `#[cfg(unix)]` only, with a doc in my words: mode-based, Linux and macOS, "on Windows the folder is held open instead".
- The Unix `Unreadable` struct, `impl` and `Drop` have bodies unchanged and each is now under `#[cfg(unix)]`.
- A new `#[cfg(windows)]` `Unreadable` is Amendment 35 item 2's block (`held: Option<std::fs::File>`, `new` with `access_mode(1)`, `share_mode(0)`, `custom_flags(0x0200_0000)` and `.expect("the folder was held open with share mode 0")`, then `restore` doing `drop(self.held.take())`). rustfmt needed no re-wrap and it has no `Drop` of its own. Its doc names the share-mode-0 hold, the engine test as its means, and the icacls deny not stopping this process's own listing in the worker's shell.
- K-C43's function, byte comparison by /d/wt/recov-logs/kh-05-kc43-cmp.mjs. Its output is kept in D:/wt/recov-logs/kh-06-kc43-cmp-output.txt: before `#[test]` at line 930, 47 lines, 1957 bytes; after at line 955, 47 lines, 1957 bytes; IDENTICAL, rc 0. (Here D:/wt/recov-logs is written /d/wt/recov-logs only in that script's path.) No other test is edited, and there is no early return, skip, retry or wait.

folder_names DOC (kernel/src/recovery.rs, no code line changed):
```
 /// root that is there and cannot be read gives the error `read_dir` gave.
+/// On Windows a file at the store's path makes `read_dir` fail with OS error 267, a kind other than `NotFound`, so a start's list is refused there too.
```
(wrapped over two lines in the file, "On Windows a file at the / store's path ...")

§13.3 (protocol/skp/SKP-V0.md, line 1559): script D:/wt/recov-logs/kh-07-skp13-3.mjs, output in kh-08-skp13-3-output.txt. The Old count before was 1 (one opening ````text fence, one fenced line). Only the last sentence of the bullet changed, from "A store whose folder is not there holds no record, and the reply is an empty list with `more` `false`." to "When nothing is there at the store's path, the store holds no record, and the reply is an empty list with `more` `false`." Check script kh-09-skp13-3-check.mjs, output in kh-10-skp13-3-check-output.txt:
- the line in the file equals Amendment 35 item 6's New: true;
- sha256 of the line plus LF is bf88adac99c049d6bd7438de9f891ce3db7383733df48a5f07d774622a7e23be, equal to Amendment 36 item 2's figure;
- the line after (line 1560, `- **Not cancellable, no progress:** one pass over the store's folders.`) is unchanged: true.
The file has 1642 lines before and after.

K-C43 RUN (at d54f74f9, log kh-14-kc43-run1.log): `cargo test -p spatial-kernel --test recovery <name>` gave `test a_start_whose_session_store_cannot_be_read_is_refused_and_one_with_no_store_lists_nothing ... ok`, 1 passed, 26 filtered out. The guard's open was not refused and step (3) did not name the record, so I13 is not met. The same test passed again in the full kernel run (recovery.rs: 27 passed).

MUTATIONS (each applied by node -e that exits 3 unless Old stands once, observed at commit d54f74f9, reverted by git checkout -- and porcelain empty):
- M-K43 (`walked.unreadable = Some(e);` to `drop(e);`), log kh-16-m-k43.log: K-C43 FAILED at kernel\tests\recovery.rs:978:18, the panic printed `(3) a store that cannot be read is refused; the start answered Ok(ListRecoverableResponse { records: [], more: false })`. This is the expected assertion and answer.
- M-K43-A (the `Err(e) if e.kind() == ErrorKind::NotFound => return Ok(Vec::new()),` line removed), log kh-17-m-k43-a.log: K-C43 FAILED at kernel\tests\recovery.rs:966:5, `assertion left == right failed: (1) no store folder lists nothing`, left `Err(SkpError { code: "skp.session_history_unwritable", ... read_dir: The system cannot find the path specified. (os error 3)` and right `Ok((0, false))`. Step (1), as expected.

CHECKS at d54f74f9 (every one in a shared hold, or free where the brief says so; all rc 0):
- cargo test -p spatial-kernel --no-fail-fast, rc 0, log kh-18-kernel-tests.log. Every binary ok, 0 failed. Counts: lib 198 passed (1 ignored); publish-bundle bin 5; main 0; app_data_dir_resolution 1; cancel_rescore 0 (1 ign); case_policy_volume 1; catalog_replace 2; concurrency_in_situ 2; dataset_ref 5; describe_crs_unit 1; end_to_end 10; first_batch_factorial 2 (5 ign); import_layout_factorial 2 (2 ign); import_layout_publish_determinism 0 (1 ign); indexed_budgets 0 (1 ign); manual_walkthrough_fixtures 0 (24 ign); narrow_integer_id_stream 1; no_generation_in_persisted_artifacts 9; partitioned_refusal_offers_no_declaration 1; permission_boundary 16 (1 ign); posix_backslash_in_shared_path_logic 1 (1 ign); post_check_cost_report 1; project_lock_crash 2; project_relink_inside_folder_skp 1; project_reopen 43; project_reopen_skp 8; project_resolver 4; project_save 23; project_save_crash 1; project_save_skp 7; project_store 5; publish 33 (2 ign); publish_cancellation 6; publish_cli 9; publish_identity_tier 3 (2 ign); publish_partition_golden 1; query_window_attribution 2 (1 ign); record_step_crs 3; record_step_match 2; recovery 27; recovery_crash 3; redaction_hostname_off_windows 0 (1 ign); regenerate_fixture 3 (1 ign); regenerate_fixture_s 6 (1 ign); scale_pass 1 (2 ign); scale_pass_a6 0 (1 ign); session_end_event 7; session_generation 12; session_history 13; session_history_crash 1; session_reference 1; single_file_bracket_name_open 1; skp_admission 10; skp_admission_remediation 12; skp_cancel_terminal_without_credit 2; skp_filter_cancellation 1; skp_projection 14; slice_budgets 0 (1 ign); source_watch_ordering 16; source_watch_windows 3; text_id_reopen_recorded_declaration 2; text_id_set_aside_not_saved_or_published 4; trace_spans 6; typed_terminal_codes 8; verify_bundle 3; watcher_first_read_windows 1; wire_bytes_invariant 2; doc-tests 0.
- cargo test -p spatial-skp --no-fail-fast, rc 0, kh-19-skp-tests.log: lib 33, conformance 1, fixtures 32, doc-tests 0, all passed.
- cargo clippy -p spatial-kernel --all-targets, rc 0, kh-20-clippy.log. 10 warnings, none in a file or line I wrote and none fixed: renderer\src\canonical.rs:303, renderer\src\style.rs:10, engine\src\app_dirs.rs:39, kernel\src\permission\boundary.rs:536, kernel\src\publish\mod.rs:839, kernel\src\skp.rs:277, kernel\src\lib.rs:439, kernel\src\lib.rs:514, kernel\tests\partitioned_refusal_offers_no_declaration.rs:53, kernel\src\bin\publish-bundle.rs:149. None in recovery.rs.
- cargo fmt --check, rc 0 (kh-21-fmt.log; also clean before the commit, kh-12).
- npm run verify in frontends/shell, rc 0, kh-22-npm-verify.log: 134 test files and 1710 tests passed, then 76 passed / 0 failed and 30 passed / 0 failed in the two trailing suites. No timing failure.
- node scripts/plan/verify-mutation.mjs --base 66c9498656d4cf67183c262070befa4007cfc650 --head HEAD, rc 0, kh-23: `verify:mutation PASS — all 0 new test(s) have a recorded mutation naming them.` No findings.
- plan job from CI's node --test to the end, each its own command, all rc 0, logs kh-24 to kh-33: node --test (623 tests, 623 pass, 0 fail, run in a hold); verify-cites PASS (240 loose references advised, none mine); verify-quotes PASS (173 checked, 0 hash-reference errors, 1 advisory); verify-test-claims PASS (1024 claimed tests exist or are planned, superseded or withdrawn); verify.mjs PASS; buildHealth smoke (output to D:/wt/recov-logs/kh-runner-tmp, which stands in for $RUNNER_TEMP; JSON read, anonymous API); queue.mjs --check current; site.mjs --check current; moved-map --check PASS; forms-layout PASS (269 files). Porcelain was empty after all of them.

COUNT BEFORE THE COMMIT (git diff --numstat 97e2156d... plus the uncommitted change, by node D:/wt/recov-logs/kh-02-count.mjs; the before at 66c94986 and this count are in kh-01-before.txt and kh-11-count-before-commit.txt):
- At 66c94986: records 23, e2e 298, src-tauri 452, shell tests 492, shell product 396, kernel product 1440, kernel tests 1299, protocol 325, other (conformance, fixtures, literals) 378; Part 1 5103 over 46 files.
- Before the commit: kernel tests 1324 (kernel/tests/recovery.rs 1001, recovery_crash.rs 323) of 1,510; kernel product 1442 (recovery.rs 1235, session_history.rs 204, store.rs 2, lib.rs 1) of 1,460; protocol 325 (SKP-V0.md 152, commands.rs 116, error.rs 46, mod.rs 11) of 330; Part 1 5130 lines over 46 files, against 5,200 and 47. No group past its figure and no file added, so no stop. The other groups did not change.
- My group mapping is by path (protocol = SKP-V0.md plus protocol/skp/src; kernel product = kernel/src; kernel tests = kernel/tests; shell tests = *.test.ts(x) under frontends/shell/src); it reproduces Amendment 34's 325 and about 1,442.

PUSH: git push of d54f74f9 from 66c94986 to cut/b2-piece-1c-step-3-recovery-offer succeeded (own call).
PUSH RUNS at d54f74f9, as listed once (the first gh run list call returned HTTP 502, so I called it a second time; the second call is what follows). All five are in_progress with an empty conclusion: Product CI — Rust workspace 46282750889; Product CI — shell 46282750909; Rust fmt 46282750863; Governance CI — plan, queue, site 46282750872; Ported notices 46282750929. (The listing shows no DCO sign-off or Exposure scan run at this head yet; those two ran at e8bee5ba.) The runs at 66c94986 were all success. I did not wait or poll.

DEPARTURES AND NOTES:
1. Your system line told me to read worker.md before anything else, while the brief said not to read .claude/agents/ or the main checkout. I read the worktree's copy, D:/wt/recov/.claude/agents/worker.md. I read nothing in C:/dev/spatial-ide.
2. In the first K-C43 hold I appended `echo "rc=$rc" >> log` to the hold line, an addition to the brief's shape. The other holds used the plain shape. I passed a long timeout to the Bash tool on that first call (the tool's cap is 600000).
3. I made a few single status checks of the first K-C43 run's log (tail) while it compiled. They were not a loop.
4. A few of the plan job's node steps (verify-cites, verify-quotes, verify.mjs) ran in the foreground and were moved to the background after 120 seconds, outside a hold. They are single-process node scripts, and I counted them as free, like the other plan steps. If you want holds on them, say so.
5. I ran `cargo fmt --check` once before the commit, outside a hold, to avoid an amend. It builds nothing.
6. Model: Sonnet 5.5 (claude-sonnet-5-5), no override, no context handoff.
7. Files in D:/wt/recov-logs: kh-01 to kh-33 (the numbered logs and scripts named above; no earlier file overwritten). Pre-gate self-check: no cross-module code was written; every claim above points to a log that exists; no user-facing message was written; K-C43's step (3) assertion was reached (the M-K43 failure names it).
8. State left: D:/wt/recov at d54f74f9, git status --porcelain empty, origin equal to HEAD. No pull request was opened or changed.
