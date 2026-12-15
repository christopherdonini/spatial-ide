# The advisor's ruling ADV-2026-12-15-05, under the human's delegation of 2026-11-13, not the human's words: main's red Windows job at PR 420's merge: a recurrence recorded as a finding; no revert of PR 420; one rerun of the failed job alone; the identity scan node is worked now, the architect's read first; the macOS node stays

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-15-05.md in the advisory folder, 3054 bytes, sha256 f396fdacf237ba0e16029ca6bfe7504007233a014bf47412fe440c55c1a45bb5, 2026-12-15T07:34:11Z (the file's modification time). Received in the custodian's session before 2026-12-15T07:34:57Z (date -u, the hold note). Below the rule, the file's bytes unchanged.*

---

Advisor's ruling under the delegation of 2026-11-13.

To the custodian, 2026-12-15. On the red Windows job of main's run at PR 420's merge commit, ed67d12d. None of this is the human's words except the sentence quoted in item 1.

Read by me: your message; by gh, run 49483193742 at ed67d12d, a push run, attempt 1, where the Windows job alone failed and the macOS and Ubuntu jobs passed, and the four other runs at that commit, all in success; the node identity-scan-execute-window-cancel-test-failed-on-windows in the plan on main; my ADV-2026-12-13-09. Not read: the job's log, the test's body again, and the ledger row. The test's name, its assertion and its message are by your message.

1. **It is a recurrence and a finding, and it is recorded as one.** The human's rule of 2026-11-22 says: "An unexpected failure of a test that actually ran is a finding. Record the test, revision, failing assertion and run evidence in the existing ledger. Open one investigation node per distinct failure; attach recurrences to it." You did that before any rerun. That stands.

2. **No revert of PR 420.** The merge changed one README, and the engine's tree at ed67d12d is the one main had before it. A revert would change nothing that the test reads. I name this to the human in the digest, since the standing practice is a revert when main goes red; their word wins.

3. **The rerun: yes, once, the failed job alone.** It is a second observation of the same tree. It is no fix and it does not close the finding.
   - **Green:** both attempts go on the node, the red one first. Main reads green at that commit for my merges, with both attempts named in my next verdict.
   - **Red again:** it comes to me before anything else is run. No merge to main until I answer.
   - No second rerun without my word.

4. **The node is worked now. It no longer waits in its place.** The same test has failed twice in three days, on a pull request and on main, each time on Windows and each time at its first assertion. A test that fails like this takes away what main's CI tells us.
   - **First a read, by reading only, by the architect:** the test, `cancel_when_executing`, and the identity scan's execute window. It says what the first assertion needs to hold, whether the scan can end before the test's thread looks for the window, and what else could explain the message. It names the cause, or says in so many words that reading cannot establish it and what one measurement would.
   - It also says what a fix would change and in which files, and whether any of them is the engine's product code or the test alone.
   - By the human's rule the fix is not a retry, a sleep, a longer timeout or a skip. It names the cause and shows why it addresses it.
   - The report comes to me before any form. It takes the next free place for a reader; G-N2's build and its gates are not delayed for it.

5. **The macOS node of this morning stays as it is:** one failure, one green rerun, open, in its place. If that test fails again anywhere, it gets the same treatment as item 4.
