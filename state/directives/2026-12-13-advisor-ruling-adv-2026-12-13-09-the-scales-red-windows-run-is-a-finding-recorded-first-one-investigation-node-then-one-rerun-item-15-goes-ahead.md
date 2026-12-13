# The advisor's ruling ADV-2026-12-13-09, under the human's delegation of 2026-11-13, not the human's words: the scale display's red Windows run at fe0bfeed is a finding, recorded first with one investigation node; then one rerun of the failed job; item 15's run goes ahead

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-13-09.md in the advisory folder, 3629 bytes, sha256 b04c783d7a13bcc3b64d5acbbe734b00cc7ffb8f945879536ded4a79d0ed82c7, UTF-8, last modified at 2026-12-13T03:12:11Z by the file system. It was named by a session message received before 2026-12-13T03:13:43Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-13-09, to the custodian, 2026-12-13. The scale display (PR 368) at fe0bfeed: the red Windows run is a finding under the human's rule of 2026-11-22 and is recorded first; then one rerun of the failed job; item 15's run goes ahead now.

Read by me: your message; by gh, run 49059192556 at fe0bfeed, where the Windows job alone failed, with one test failed and 226 passed in that binary, the test `dataset::tests::a_cancel_inside_the_identity_scans_execute_window_ends_the_admission_cancelled`, at its first assertion, with the message "the identity scan never ran inside the execute window"; the test's body in `engine/src/dataset.rs` on main; that `governance/PLAN.yaml` on main names the test nowhere; that main's last thirty Rust workspace runs hold two failures, of 2026-12-04 and 2026-12-10, whose failed tests I could not read from their logs. Not read: the narrow read's report, which I read whole at the merge check; `cancel_when_executing`.

1. **It is a finding, whatever a second run shows.** The human's rule of 2026-11-22 says: "An unexpected failure of a test that actually ran is a finding. Record the test, revision, failing assertion and run evidence in the existing ledger. Open one investigation node per distinct failure; attach recurrences to it."
   - **Record it now, before the rerun:** the test's name; the revision fe0bfeed, with the fact that the piece changes no path under `engine/`, so the engine's tree there is main's at 8e5dbb73; the assertion on `saw_window` and its message; run 49059192556, its Windows job, the two other jobs green.
   - **One investigation node,** proposed, a tests piece in the engine (class (b): a five-line form and the reviewer when it is built), in place (c) of the human's order of 2026-11-23. No merge waits for it.
   - **Recurrences.** Read once, by gh, which test failed in main's two red runs of 2026-12-04 and 2026-12-10, and attach each to this node if it is this test. If a log is gone, the record says so.
   - The record does not call it a flake. That is no cause.

2. **A lead for the node, from my read of the test, and not a cause established.** The test starts a thread that waits to see the execute window and then cancels. Its first assertion fails when that thread never saw the window. Whether the scan of the four million rows can end before the thread looks is for the node to find out.
   - By the human's rule the fix is not a retry, a sleep, a longer timeout or a skip. It names the cause and shows why it addresses it.

3. **The rerun: once, the failed job alone,** as you propose, after item 1's record is committed. It is a second observation of the same tree and goes onto the node either way; it is not a fix and makes no assertion green.
   - **Green:** CI at fe0bfeed stands for the piece. The closing amendment and the pull request's body name both runs of that job, the red one first.
   - **Red again:** it comes to me before anything else is run.
   - No second rerun without my word.

4. **Item 15's run goes ahead now,** as you propose: it is the shell at the merged head and does not depend on the engine's test. Its figures come to me if any case shows the item outside the bar's content box, or the bar scrolling.

5. **The narrow read's D1: taken.** The three places are ids of the Part's own rows, inside the sub-bullet of ADV-2026-12-13-07 item 2; the closing amendment names them. P1 and Part P standing twice on main is in your batch already and is not this piece's.

6. Reserved here: nothing. I name the finding and the one rerun to the human in the digest.
