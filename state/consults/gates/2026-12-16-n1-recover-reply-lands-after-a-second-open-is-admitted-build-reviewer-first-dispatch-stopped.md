# N-1 (n1-recover-reply-lands-after-a-second-open-is-admitted): the reviewer's single gate at a7c98ef4, the first dispatch, stopped on a refusal: a stopped attempt, not a verdict

*Filed by the custodian as a stopped attempt, with the refusal quoted whole, and not a verdict, in the way ADV-2026-12-12-10 item 3 set for PR 370's; a second dispatch waits for the advisor (ADV-2026-12-12-24). The report of the reviewer (Opus), the first dispatch of the five-line form's single gate at a7c98ef4. By the facts script: Bash 44, Read 2, SubagentHandback 1; first call 2026-12-16T20:48:20.464Z, last 2026-12-16T20:50:44.542Z; the 22 calls it lists under the main checkout are the Bash tool's starting folder (via cwd), not a command into it. Received before 2026-12-16T20:51:22Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (8792 bytes, sha256 6a05cad027b4974bc83294954832ce29e4057e377cdcb0b2b2a7fea5e67be9b2). Nothing is changed. The report's REPORT PATH line names the gate's path, which a second dispatch keeps; it is filed at this path instead. It has no gate-log row.*

N-1 SEAM TESTS AT a7c98ef4, REVIEWER: STOPPED, NO VERDICT (a refusal stopped the work before any run; the first line's PASS/FAIL slot is not filled); branch and commit: cut/n1-recover-reply-lands-after-a-second-open-is-admitted @ a7c98ef47691361b3dd8bea0eb1c36406e321b23; page observation red as predicted: not run; page head green with the mark: not run; kernel head green: not run; page mutation as predicted: not run; kernel mutation as predicted: not run; comment clauses signed: 9 of 9 so far, by reading only (the clause count is incomplete, see Q3); posture (a) not given (b) not given (c) not given (d) not given; findings 1, of which before the merge 1

**Stop.** A hook refused one of my Bash calls (quoted whole on the last line). The brief says a refusal ends the work, so I stopped there.
- The refused call would have saved the form at MAIN to rv/n-06-form-at-main.md, then written and run a read-only node script, rv/n-07-names.mjs, for Q1's name and mutation-line check.
- Neither file exists, so the call did not run.
- I never changed the worktree. Porcelain was empty after the refusal and is empty at the end, and HEAD is still a7c98ef4.
- None of the five runs was made and no hold was taken. The gate has to be dispatched again.

**Probable cause** (my inference): the command held a heredoc whose text had an apostrophe somewhere before a later word "push" (for example `the kernel test`, then `state.records`/`StepRecorder::push`). That matches the known G1 heredoc over-refusal. Nothing in the call was a git push. A re-dispatch should write the check script by a method that keeps "push" out of a heredoc, or have the custodian place the script in the rv folder.

**Commands run, with exit codes**
- Start checks:
  - `git -C D:/wt/n1seam rev-parse HEAD` printed a7c98ef4…, rc=0.
  - `git -C D:/wt/n1seam status --porcelain` printed nothing, rc=0.
  - `git -C D:/wt/n1seam ls-remote origin refs/heads/cut/n1-recover-reply-lands-after-a-second-open-is-admitted` printed a7c98ef4…, rc=0.
  - `git -C D:/wt/n1seam cat-file -t MAIN` printed `commit`, rc=0.
- Disk:
  - `df -m /d /c` at the start: D: 191436 MB free, C: 98832 MB free.
  - At the end: D: 191435 MB, C: 98825 MB.
- Given file: one node script checked ref/worker-report.md at 11395 bytes, sha256 b6336203…b593, matching SIZES.txt. Output in rv/n-01-sizes.txt, rc=0.
- Read-only git:
  - log BASE..H; merge-base BASE H (prints BASE).
  - `diff --numstat BASE...H`, rc=0: 51/0 frontends/shell/src/App.recover.test.tsx and 46/0 kernel/tests/recovery.rs.
  - `diff BASE...H`, rc=0.
  - `show --stat` and `show` of H, rc=0; `show --stat` of 1851cd0c.
  - show BASE: for RecoveryOffer.tsx, App.tsx, kernel/src/recovery.rs and kernel/src/session_history.rs, saved as rv/n-02 to rv/n-05, rc=0.
  - git grep at BASE for Holder::Project, end_session and reopened.
  - The form and the three rulings by show MAIN.
- Read-only greps and seds in the worktree.
- One printf wrote rv/n-08-refusal.txt, rc=0.

**Partial answers, by reading only. These are leads for the next gate, not a verdict.**
1. **Q1, diff (partial).**
   - Two files, 97 changed lines, all insertions, within the 140 budget. No import line changes, and no existing test changes: the hunks append after the last existing `it` and after the last existing `fn`.
   - H (`show --stat`): kernel/tests/recovery.rs, 3 insertions and 5 deletions. Its two hunks are inside the new test only: the fn signature split to `(` and `) {`, and the four-line final `assert!` joined onto one line. That is layout alone.
   - Names and RECORDED MUTATION, by eye only: both test names appear to match the form's Tests+mutation line. The page comment names `onRecovered(null, outcome.recovery, entry.file);` in `RecoveryOffer`'s `recover`. The kernel doc comment names the `Record` not pushed in `StepRecorder::push`.
   - The byte-for-byte script check was the refused call, so it is not done.
2. **Q2, the tests against the form's §2 (not completed).**
   - Read, but not confirmed clause by clause: the steps and messages appear to follow the form's order and values.
   - The page test uses the file's existing helpers, mocks and imports (`toStyleDocument`, `DEFAULT_STYLE_STATE`, `encodeHexF64`, `RecoverSessionResponse` and `act` are all imported at BASE).
   - The kernel doc comment says, in so many words, that it records what the kernel does today, which is the loss, and that the fix's form decides what becomes of the record and reads the test again. This is Amendment 1 point 3.
3. **Q3, comment clauses read against BASE.** All nine are signed by reading. A full gate may split clauses differently.
   - Page 1 (signed): "the offer applies an `applied` reply whatever open is admitted by then". `RecoveryOffer`'s `recover` calls `onRecovered(null, …)` on `applied` with no check of the current open or of mount.
   - Page 2 (signed): "`handleRecovered`'s null arm reads `admittedDatasetRef`". `const resource = next === null ? admittedDatasetRef.current : next.dataset`.
   - Page 3 (signed by reading, pending observation): "applies its filter and style to that open". `commit` and `styleTransitions` dispatch on the drawn view's id.
   - Page 4 (signed by reading, pending observation): "issues a query under the record's filter". `issue(null, null, activeFilterRef.current)` when `next === null && filtered`.
   - Kernel 1 (signed): the record is not offered at the next reopen in the run. `list_recoverable` skips names in `held_names`, which includes `state.records`, and no close path removes the `Holder::Project` record (git grep at BASE).
   - Kernel 2 (signed): "a normal end removes it". `StepRecorder::end_session` takes all records and removes their files and folders.
   - Kernel 3 (signed): "carries no expected-failure mark". True of the test.
   - Kernel 4 (signed): the fix's form decides what becomes of the record (ADV-2026-12-16-28 item 4). That item says so.
   - Kernel 5 (signed): "K-C13's and K-C21's tests". K-C13 is `a_normal_end_after_recovery_clears_the_record` and K-C21 is `a_second_recover_of_a_record_this_run_holds_is_refused_as_unknown`, the two tests the report names.
4. **Q4: not run.** None of the five runs was made.
5. **Q5: not done.** The OBSERVED lines were not compared with the logs.
6. **Q6: not done.**
7. **Q7: not done.**
8. **Q8: partial.** The diff has no product file and no file under state/ or governance/.
9. **Q9, posture: not given.** The gate stopped before it.

**Findings**
1. **kernel/tests/recovery.rs, the new test's doc comment ("OBSERVED AT 5c01a53a…").** Class: Documentation. Does not block.
   - What goes wrong: the report says the kernel mutation was observed at the worker's head 1851cd0c, where the product file equals BASE. The comment says "OBSERVED AT" BASE, as the form's §2 template prescribes.
   - The same holds for the page comment.
   - This is how the form words it, not a fabrication. I record it so the next gate can decide whether it is acceptable as the form's convention.
   - No Old/New is offered, because the form prescribes this wording.

**Files read**
- D:/wt-data/n1seam-g1-1216/ref/SIZES.txt and ref/worker-report.md.
- The form and the three rulings, by `git show MAIN:`.
- In the worktree: frontends/shell/src/App.recover.test.tsx (the head and harness), and kernel/tests/recovery.rs (the K-C13 and K-C21 headers and the harness signatures).
- At BASE, by show: RecoveryOffer.tsx, App.tsx (handleAdmitted, handleReopened and handleRecovered), kernel/src/recovery.rs (list_recoverable, reserve, held_names, recover_session, adopt_new, adopt_bound, bindable and push), and kernel/src/session_history.rs (reopened and end_session).
- None of the workers' w logs was read.

**My files** are in D:/wt-data/n1seam-g1-1216/rv/:
- n-01-sizes.txt
- n-02-RecoveryOffer-base.tsx
- n-03-App-base.tsx
- n-04-recovery-base.rs
- n-05-session_history-base.rs
- n-08-refusal.txt

No hold notes (m-NN) were written, because no hold was taken.

**Paths needed and not given:** none.

**Departures from the brief**
1. The first line carries "STOPPED, NO VERDICT" in place of PASS, PASS WITH NOTES or FAIL, and "not run" or "not given" in its run and posture slots, because the refusal stopped the gate.
2. In the refused call I meant to save the form at MAIN into my folder before checking it. That is within my folder, but it was part of the refused call and did not happen.

REPORT PATH: state/consults/gates/2026-12-16-n1-recover-reply-lands-after-a-second-open-is-admitted-build-reviewer.md

Refusal, quoted whole (verbatim), given by the spatial-guardian hook (G1) on the Bash call that would have written rv/n-06-form-at-main.md and written and run rv/n-07-names.mjs: "spatial-guardian G1: refused, because this git push force-pushes or deletes a remote ref."
