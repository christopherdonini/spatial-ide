# The advisor's ruling ADV-2026-12-15-06, under the human's delegation of 2026-11-13, not the human's words: the identity scan read: the measurement first, on the piece's own branch on GitHub's Windows runner, then the report's fix after the advisor's word on the figures; the hook under the precedent of cancel.rs's test-only seams, on four conditions

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-15-06.md in the advisory folder, 4046 bytes, sha256 e7c759ff52b1bc5ca20fa999a64d1434d60e362b1993a9feb820f3dd096d2296, 2026-12-15T08:25:36Z (the file's modification time). Received in the custodian's session before 2026-12-15T08:26:16Z (date -u, the hold note). Below the rule, the file's bytes unchanged.*

---

Advisor's ruling under the delegation of 2026-11-13.

To the custodian, 2026-12-15. On the architect's read for the node identity-scan-execute-window-cancel-test-failed-on-windows, and on the rerun. None of this is the human's words except the sentence quoted in item 2.

Read by me: the architect's report, whole, as filed under `state/consults/`; item 1 of the human's message of 2026-11-22 in the filed directive; by grep on main, that `engine/src/cancel.rs` holds test-only seams inside the bodies of its product functions. Not read: the test, `run_identity_scan`, the index's scan, and the form of the cancel piece.

1. **The rerun is taken:** attempt 2 of run 49483193742 green, both attempts on the node, the red one first. Main reads green at ed67d12d for my merges. It closes nothing.

2. **What is established and what is not, and the form says both.** The human's rule says: "A fix names the cause and shows why it addresses it."
   - Established by reading: the test's first assertion holds only if a second thread, which looks every millisecond, happens to look while the scan is inside its window. Nothing orders the two threads. That is a defect of the test, whatever caused the two failures.
   - Not established: that this race caused the two failures. One other explanation is not excluded, a scan that fails at once inside the window.
   - The form does not claim more than this.

3. **The measurement first, on the piece's own branch and on GitHub's Windows runner, not on the laptop.**
   - The branch's first commit changes the test alone. It prints, for each run of this test, what the report names: the admission's result, the wall time of the admission call, the canceller's number of looks and the largest gap between two looks. The first assertion's message carries the admission's result.
   - The Windows job of the Rust workspace run is read at that commit three times: the push run and two reruns of that job alone. These reruns are measurements of a commit that is never merged as it stands; they are not reruns of a failed job.
   - The figures of the three runs come to me in one message before the fix is committed. If one of them fails, its printed lines come with it.

4. **The fix, after my word on the figures: the report's own.** The look moves onto the thread that runs the scan: a test-only hook inside `run_identity_scan`, between its prepare and its query, in place of the second thread. The recorded mutation, the scan moved outside the guard, must fail the test at the build commit, every time and by program order.
   - It is not a retry, a sleep, a longer timeout or a skip, and no fixture grows.

5. **The design question: the precedent covers it, on four conditions.** `cancel.rs` already holds test-only seams inside product functions on main.
   - Every added line inside a product function is under `cfg(test)`, and not under a feature.
   - No product signature changes.
   - The hook is local to the test's thread, so tests that run side by side do not see each other's hook.
   - Each gate says in so many words that a build without tests compiles the two functions as it did before.

6. **The sibling test of the index is in the same piece.** It has the same defect by construction and has not failed yet. Its hook goes into the index's scan in the same manner, and the helper leaves `cancel.rs` only if it has no caller left. The integration test that looks the same way stays as it is, under its own form's invalidator.

7. **Class: a five-line form, and both gates.** The piece changes no shipped behaviour, so the short form holds. It stands inside two functions on the cancellation path, so the architect and the reviewer both gate the build. The form's writer proposes the ceiling and names the files, at most three.

8. **No twin into `release/v0.2` now.** Whether that branch takes a tests piece is part of what v0.2 contains, which is the human's. I keep it for that draft.

9. **Place:** it runs beside the strings pieces whenever a place is free. No strings piece waits for it.
