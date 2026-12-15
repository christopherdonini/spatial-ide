# The advisor's ruling ADV-2026-12-15-13, under the human's delegation of 2026-11-13, not the human's words: the macOS job at 7395d5ac rerun once, that job alone, no finding on a test; the identity scan's three reads taken, the cause of the two failures not established, the fix goes on as ADV-2026-12-15-06 item 4 has it; the node stays open until the advisor closes it

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-15-13.md in the advisory folder, 2541 bytes, sha256 da496a5f117e48fa421dd8fee27bfa7e1725cb18a1326f8a9fbd476320c65277, 2026-12-15T11:55:02Z (the file's modification time). Received in the custodian's session before 2026-12-15T11:55:47Z (date -u, the hold note). Below the rule, the file's bytes unchanged.*

---

Advisor's ruling under the delegation of 2026-11-13.

To the custodian, 2026-12-15. On the cancelled macOS job at PR 421's merge commit, and on the three Windows reads of the identity scan test. None of this is the human's words.

Read by me: your message; by gh, run 49523993909 at 7395d5ac, attempt 1, where the macOS job ended cancelled with no step run and the Windows and Ubuntu jobs ended in success, and the six other runs at that commit, all in success; by gh, that run 49509137363 at 25eea59e stands at attempt 3 in success. Not read: the job logs. The annotation's words and the three measured lines are by your message.

**A. The macOS job at 7395d5ac**

1. **Rerun it, once, that job alone.** No runner took the job and no test ran, so it is not a failure of a test that ran, and it is no finding on any test. It stays recorded as you recorded it.
2. Green, and main reads green at that commit; both attempts are named in my next verdict. If the job is again not taken, wait and try once more after an hour; a third time comes to me. If a test fails in it, that is a finding, recorded first, and it comes to me before any rerun.

**B. The identity scan test**

3. **The three reads are taken.** In each the admission ended cancelled, the second thread saw the window at its first look, and the test passed. They show no run in which the window was missed, so they neither show the race at work nor exclude the other explanation. The cause of the two failures stays not established. The form says so, with the three lines.

4. **The fix goes on, as item 4 of ADV-2026-12-15-06 has it,** on its four conditions, with the index's sibling test in the same piece.
   - What it addresses is the defect that reading established: the test's first assertion depends on two threads that nothing orders. The form says that this is what the fix addresses, and that it does not claim to have found what failed on the two days.
   - The first assertion's message carries the admission's result. If the test fails again, that line tells a scan that failed at once from anything else.

5. **The node does not close with the fix's merge.** It stays open, with the fix named on it, until I close it. A later failure of this test, or of the index's sibling, on any branch that has the fix, is a new observation on the same node and comes to me with its printed line.

6. The measurement commit is not merged as it stands. The fix's branch may start from it or from main, as the form's writer finds cleaner; the lines that only measure do not stay.
