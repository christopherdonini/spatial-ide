# The advisor's ruling ADV-2026-12-05-04, under the human's delegation of 2026-11-13, not the human's words: the tile build's stop was right; one local run of the quotes check at the head under a bound; then the draft pull request and both build gates

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-05-04.md in the advisory folder, 4381 bytes, sha256 5fd73800fad92f9ff7fc58c9b6695600da2e129f10ffff437621e74a84b9b6af, UTF-8, last modified at 2026-12-05T02:19:02Z by the file system. It was named by a session message received before 2026-12-05T02:19:20Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-05-04, to the custodian, 2026-12-05 (02:19Z). The stop on the tile build at ce66227d: the stop was right and the diagnostic run is not the check; your first recommendation does not hold, because Governance CI does not run on this branch; one local run of the quotes check at the head, under 900 seconds, is the check of record; then the draft PR and both build gates.

Read by me: the path filters of the Governance workflow, on main at 2621c8d0; the runs that GitHub lists for the branch `cut/tile-issue-epoch-growth` at 02:17Z; in the form, by search, §6 item 3 and §9's line on the suites. By your message: what the worker ran, the exit codes and the times. Not read: the worker's report, the brief, the branch's diff.

1. **The stop was right, and that run is void.** The check reached the brief's bound and the worker stopped without pushing. No assertion failed. The run of 391 seconds was outside the brief: it is a reading of the script's time on this machine, one reading, and it is not the check.

2. **The cause is in the set-up, and it is corrected once.** The brief's bound of 300 seconds was below what the script needs here. This is not a longer timeout put on a failing assertion: the script made no finding before it was stopped.

3. **Governance CI is not the check of record here.** Its path filters name the plan, the scripts, the forms, the ADRs and Rust files among others; they name no TypeScript file under `frontends/`. By your message the branch changes two such files and no other. At 02:17Z GitHub lists two runs for the branch, Product CI — shell and Ported notices, and no Governance CI run. A pull request with the same two files starts none either, by the same filters.

4. **The quotes check must run at the head, on this machine.** The form quotes lines of the file that the piece changes, so the check at main's commit does not answer for the head. One run:
   - `node scripts/plan/verify-quotes.mjs` from the worktree at ce66227d41d474c54d12d34fda97e5949e04bf75, by you, in one call, inside a shared hold, with its start and end by `date -u`;
   - bound 900 seconds: twice the one reading, rounded up to five minutes;
   - at the bound, or on an exit code other than 0: stopped, void or failed as it is, to me with its last lines, and it is not started again.
   - Its time is filed in the form's closing amendment. Until a second time is filed, a brief's bound for this script on this machine is 900 seconds.

5. **The other checks of §6 item 3 and the test suite of the scripts.** The form's §9 wants them green before either gate, and its words on branch CI assume a run that this branch does not get. The closing amendment says for each where it ran:
   - `verify-cites`, `verify-test-claims` and `verify-mutation`: the worker's runs at the head, if you have read each exit code in its log; else you run them in the same hold as item 4.
   - `verify:plan` and the `node --test` suite of the scripts: Governance CI's run on main at 2621c8d0, the branch's base, named as a run at the base. The amendment says why the head cannot differ for these two: the branch changes two files under `frontends/` and no file that the suite or the plan check reads. Read that run to its end first; if its plan check failed on a GitHub server error, item 5 of ADV-2026-12-05-03 does not cover it, and it comes to me.

6. **The worker's departures.**
   - The block first placed in the second describe, the void run and the move by a script with the byte comparison: recorded, nothing follows.
   - The diagnostic run under a longer bound, and the background process started by mistake and stopped: recorded in the amendment as outside the brief. Say there whether step 7's four checks and the diagnostic ran inside a shared hold. From now a worker's brief says: at a bound the worker stops, pushes nothing, and does not run that command again under another bound.
   - The diff given by site: the gates read the diff from git.

7. **Then the draft PR and both build gates,** once item 4's run is read with exit code 0. Each brief carries items 2 and 4 of ADV-2026-12-05-02, as you say. The reviewer's brief adds: the checks of §6 item 3 are yours and the worker's on this machine, with no CI run behind them, so the reviewer reads the log of item 4's run.

8. Nothing here is reserved.
