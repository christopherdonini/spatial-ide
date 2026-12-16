N-1 SEAM TESTS: STOPPED: step 9, `cargo fmt --all -- --check --color never` exited 1 on my own new kernel test (fmt exit 1). Nothing is published and no cites checks were run (steps 10 and 11 not done). The local commit exists, unpushed.

State: branch cut/n1-recover-reply-lands-after-a-second-open-is-admitted, local commit 1851cd0c6b9c6973293b9995e4a9ca84fb35db67, base 5c01a53a854f8ef67ce5b4e2501a333d5f6961e1. Porcelain is empty. Numstat is +51/-0 for frontends/shell/src/App.recover.test.tsx and +48/-0 for kernel/tests/recovery.rs (99 lines, within 140). The commit message ends with the Co-Authored-By trailer.

The fmt diff (log w-16-fmt.log, 19:01:58 to 19:02:02 UTC), in kernel/tests/recovery.rs only:
1. The fn signature line is over 100 columns. rustfmt wants `fn <name>(\n) {`.
2. The last `assert!(!s.root.join(&hex).exists(), "removed at a normal end");` wants to be on one line.
The fix is two small formatting edits to my own file, 0 lines changed in count. I did not apply it, because the brief says a fmt difference stops the work. I need the custodian's go-ahead to amend it, re-run fmt, then do steps 10 and 11.

Run results (every run in a shared hold):
- Base check: the base is the worktree's own HEAD, so the diff of base against base printed rc=0.
- F1 to F7 confirmed at the base by reading:
  - F1: RecoveryOffer.tsx `recover`, `admitRecovered` then `onRecovered(null, outcome.recovery, entry.file)`; `isOpenInFlight` in AdmissionPanel.
  - F2: commands.rs `spawn_blocking`; recovery.rs `recover_session`, `adopt_bound`, `bindable` and `push`, where `state.records.push(Record {` is at the open's bind.
  - F3: App.tsx `handleReopened` ending in `setProjectOffer(next.dataset)`; `selectClosable`.
  - F4: `handleRecovered`'s null arm reads `admittedDatasetRef.current`.
  - F5: the harness helpers all exist in the test file.
  - F6: `Run`, `site`, `saved`, `names`, `Projects::release_ended`, `SkpHost::close_dataset` (pub) and `CloseDatasetRequest` (protocol/skp commands.rs).
  - F7: the five named tests exist.
  - I did not read the bodies of `StepRecorder::reopened`, `list_recoverable` or `end_session`, but the kernel head run and its mutation behave as F6 says.
- npm ci in renderer/bundle-viewer: exit 0, log w-01. npm ci in frontends/shell: exit 0, log w-02. `npm run build`: exit 0, log w-04. Porcelain was empty after them.
- Page observation (log w-05-observe.log, 18:18:28 to 18:18:39 UTC, rc=1), `fails` removed and print line added:
  - Failed: `N-1: a Recover reply ... under the record's filter`, 1 failed, 14 passed.
  - Error as printed: `AssertionError: the second open's filter is untouched by the late reply: expected [ 'Applied: zone = \'a\'' ] to deeply equal [ 'Applied: zone = \'q\'' ]`, at App.recover.test.tsx line 592 col 96.
  - Printed: `N1-PRINT {"opacity":0.5,"requests":[{"dialect":"duckdb-expr/0","predicate":"zone = 'a'"}],"notApplied":[]}`.
  - sha256 of the test file before and after: 9bdfaaa0181396a253656c55b654bb68c6227346720f62762217483664105836, same.
  - This is as predicted.
- Page head with the mark: w-06 (18:18:52 to 18:19:03 UTC), exit 0, 14 passed | 1 expected fail. Re-run after the comments were filled, w-11 (18:45:02 to 18:45:12 UTC): exit 0, same counts.
- Page mutation (w-07, 18:19:11 to 18:19:21 UTC, rc=1), deleting the `onRecovered` line from RecoveryOffer.tsx:
  - The new test failed with `→ Expect test to fail`, and `Error: Expect test to fail`.
  - Nine other tests failed, by name:
    - recover_of_a_projects_record_applies_the_steps_to_the_open_and_records_none
    - a_refused_recovered_filter_of_a_projects_record_is_shown_and_stays_the_views_filter
    - a_projects_record_with_two_filter_steps_issues_one_query_under_the_last_and_its_refusal_stands
    - a_recovered_filter_issued_after_a_reopen_whose_saved_filter_was_refused_is_applied_and_not_called_saved_with_the_project
    - a_refused_recovered_filter_after_a_refused_reopen_is_shown_as_recovered_and_not_as_saved_with_the_project
    - a_tile_request_issued_under_a_recovered_filter_whose_look_was_refused_ends_the_not_applied_line
    - a_tile_stream_that_completes_with_no_batch_under_a_recovered_filter_ends_the_not_applied_line
    - tile_requests_that_are_all_refused_leave_the_not_applied_line_standing
    - a_tile_request_under_another_filter_object_or_for_a_dataset_no_longer_admitted_ends_nothing
  - 10 failed | 5 passed in total.
  - RecoveryOffer.tsx sha256 before and after: 77d683b3ac3a67aefdb65aa9087cf58845fd9a1306f96b751822a0b6b7b0e6fa, same. `git diff --exit-code` against the base for that file printed rc=0.
- Kernel head: w-08 (18:19:32 to 18:29:59 UTC), exit 0, 41 passed, the new test among them. Re-run w-12 (18:45:19 to 18:45:42 UTC): exit 0, 41 passed.
- Kernel mutation (w-09, 18:44:15 to 18:44:41 UTC, rc=101), deleting the `state.records.push(Record {...});` statement:
  - The new test panicked at "not offered at the project's next reopen in this run" (kernel/tests/recovery.rs, line 1386).
  - It also failed: a_normal_end_after_recovery_clears_the_record, and a_second_recover_of_a_record_this_run_holds_is_refused_as_unknown.
  - 38 passed, 3 failed.
  - recovery.rs sha256 before and after: 3d4cc4396f01280a1062df908c09dc8bf35c2de0f8cf3e72f9437fe39cc02e23, same. `git diff --exit-code` against the base for that file printed rc=0.
- Step 7: the comment placeholders were filled by script (w-10-fill.mjs) from the logs. The page comment's two observed lines are byte-copied: the AssertionError line from w-05 and `Error: Expect test to fail`. The kernel doc comment's observed line is my own wording, not copied from the log: it says the test failed at that message and that K-C13's and K-C21's tests failed with it.
- Step 9: whole shell vitest w-14 (18:45:55 to 18:47:25 UTC): exit 0, 141 files passed, 1767 passed | 2 expected fail. tsc w-15 (19:01:34 to 19:01:48 UTC): exit 0. fmt w-16: exit 1, as above.
- df -m: after the build, D: 196816 MB and C: 40591 MB free; at the end, D: 193791 MB and C: 40555 MB free. Both are above the floors.

Departures from the brief or form:
- The form gives no text for the step-4 precondition message, so I wrote "the first project's Recover is held in flight".
- The `it` has an empty `{ ... }` list of imports unchanged.
- The kernel test's names/messages are as in §2.
- Page comment placeholders were filled with the base id 5c01a53a854f8ef67ce5b4e2501a333d5f6961e1.
- The hold script wrote a long comment line in the kernel doc comment (over 100 columns), which fmt did not flag.
- The commit body reads "Read first: ..." as a pointer, not a quote.

Files read: the form (git show at 99db471), App.recover.test.tsx, RecoveryOffer.tsx, App.tsx (handleReopened and handleRecovered), kernel/tests/recovery.rs, kernel/src/recovery.rs (push), skp.rs (close_dataset), commands.rs (greps), candidateArmSession.test.ts (E-1 comment). Paths needed and not given: none.

Hold scripts and logs are in D:/wt-data/n1seam-build-1216/w (w-01 to w-16, m-01 to m-16).

REPORT PATH: state/consults/gates/2026-12-16-n1-recover-reply-lands-after-a-second-open-is-admitted-build-worker-report.md

No call was refused.

## Continuation under ADV-2026-12-16-36 (a fresh worker)
N-1 SEAM TESTS: PUBLISHED a7c98ef47691361b3dd8bea0eb1c36406e321b23; layout commit over 1851cd0c6b9c6973293b9995e4a9ca84fb35db67; +99/-0 over 2 files against the base (the diff against the base shows 46 added lines in kernel/tests/recovery.rs, from 48 before the layout commit); fmt exit 0; recovery tests exit 0; cites exit 0; mutation names exit 0; test claims exit 0
(Correction of the line above: the totals are +97/-0, that is 51 + 46. "+99" was a slip.)

Step 1 (w-17-state.log): HEAD 1851cd0c...; branch cut/n1-recover-reply-lands-after-a-second-open-is-admitted; porcelain empty; numstat against base 51/0 App.recover.test.tsx and 48/0 kernel/tests/recovery.rs; ls-remote empty. df: D: 193669 MB, C: 87152 MB.

Step 2: `PREFIX timeout 300 rustfmt --edition 2021 --color never kernel/tests/recovery.rs`, exit 0, w-18-rustfmt.log, 20:24:30 to 20:24:34 UTC.

Step 3 (w-19-check.log, script w-19-check.mjs):
- name-only: kernel/tests/recovery.rs alone.
- The new test's range in HEAD is lines 1349-1396 of kernel/tests/recovery.rs, from the one added hunk.
- Layout hunks, verbatim:
  - `@@ -1360 +1360,2 @@` replaces the one-line `fn a_projects_record_recovered_then_..._removed_at_a_normal_end() {` with that name followed by `(` and then `) {` on the next line.
  - `@@ -1392,4 +1393 @@` replaces the four-line `assert!(` ... `"removed at a normal end"` ... `);` with `    assert!(!s.root.join(&hex).exists(), "removed at a normal end");`.
  - Both hunks' old sides are wholly inside 1349-1396.
- numstat against base: 51/0 and 46/0; total insertions plus deletions 97, which is under 140.

Step 4: commit a7c98ef47691361b3dd8bea0eb1c36406e321b23, subject "test: N-1: the new kernel test's layout as rustfmt writes it, the layout change only (ADV-2026-12-16-36 item 2)". The numstat of that commit is 3/5 for kernel/tests/recovery.rs. The parent is 1851cd0c.... Porcelain is empty.

Step 5: `PREFIX timeout 300 cargo fmt --all -- --check --color never`, exit 0, w-21-fmt.log, 20:24:50 to 20:24:56 UTC.

Step 6: `PREFIX timeout 1800 cargo test -p spatial-kernel --test recovery --locked -- --nocapture`, exit 0, w-23-recovery.log, 20:25:02 to 20:25:18 UTC. Counts line, with the time clause left off: `test result: ok. 41 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out`. The new test shows ok.

Step 7 (each log ends rc=0):
- verify-cites, w-24-cites.log: "verify:cites PASS — every rooted (in-tree) path:line reference across 5528 file(s) resolves. (307 loose reference(s) advised above.)". The loose advisories are old-path cites in state/drafts, not mine.
- verify-mutation, w-25-mut.log: "verify:mutation PASS — all 2 new test(s) have a recorded mutation naming them." It lists both new tests as ok. This is a check of the names, not an observation of a mutation.
- verify-test-claims, w-26-claims.log: "verify:test-claims PASS — all 1291 claimed test(s) across 363 file(s) exist or are planned, superseded or withdrawn (15 planned, 64 superseded, 17 withdrawn, advisory)."

Step 8: `git push -q -u origin cut/n1-...` exit 0. No pull request opened. ls-remote prints a7c98ef47691361b3dd8bea0eb1c36406e321b23 refs/heads/cut/n1-recover-reply-lands-after-a-second-open-is-admitted.

df readings (D: / C: free, MB):
- Step 1: 193669 / 87152.
- Before step 6 (w-22-df.log): 193669 / 87143.
- End: 193727 / 94687.

Files read: the filed report, the ruling, the form's size, scope and budget lines (I did not read the form's whole step list), and the logs above. Paths needed and not given: none.

Departures: none from the ruling. From the brief: (1) the first line's "+99" slip, corrected above. (2) The brief's hold shape puts cd first; my hold lines began with `cd D:/wt/n1seam && W=...; date -u > ...; powershell ...`, and I ran the date-stamp writes and the log-showing commands in the same call, in a w log. The hold still wrapped one heavy command each. (3) The step 7 checks ran in a foreground call that the harness moved to the background after 120 s; I ran no second copy and read the logs after its completion notice.

REPORT PATH: state/consults/gates/2026-12-16-n1-recover-reply-lands-after-a-second-open-is-admitted-build-worker-report.md

No call was refused.
