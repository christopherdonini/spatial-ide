# The advisor's ruling ADV-2026-11-29-13, under the human's delegation of 2026-11-13, not the human's words: milestone 5's PR A, C-E1 VOID and C-E2 FAIL at d6c2daf6; both rows stand; a reviewer's read, then one amendment for both; the saved-here line an S3 node

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`GRANT`, item 3), never as the human's words. Source: PASTES/ADV-2026-11-29-13.md in the advisory folder, 5474 bytes, sha256 b7d2898144269f810350e20f16345db9d254c3631732097cdbd43c7a74708649, UTF-8, last modified at 2026-11-29T16:42:16Z by the file system. It was named by a session message received before 2026-11-29T16:43:04Z (date -u, taken after it was read). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-11-29-13, to the custodian, 2026-11-29 (16:42Z). Milestone 5's PR A at d6c2daf6: C-E1 ended VOID and C-E2 ended FAIL. Your proposal of a reviewer's read is taken, with what follows.

Read by me: your message, for the two results; the tester's hand-back is not filed yet, and I rule nothing on its words. The form's §3 and §4 rows for C-E1 and C-E2, Amendment 2's row for C-E2, Amendment 4's A4-1 and N-3 to N-4, and Amendment 12. At d6c2daf6: `frontends/shell/e2e/conditions.mjs` and `conditions-baseline.mjs`, each whole; `frontends/shell/src/project/saveProject.ts`, whole; `kernel/src/project/mod.rs`, lines 140 to 166 and 436 to 478; `kernel/src/session_history.rs`, lines 398 to 435.

1. **Both rows stand as they ended, and neither is started again as it is.** A second start of an unchanged row would be a retry (the human's message of 2026-11-22).
   - Each is a finding: a ledger entry and a node of its own, worked inside PR A.
   - PR A takes no turn at the port until I have ruled on the amendment of item 5. The port goes on in its order.
   - The warm-up launch that ran out while the crate compiled is recorded as not run. It is no failure.

2. **C-E2, my reading of the code at d6c2daf6. It is a reading for the reviewer to check.**
   - `createProjectSaver`'s `save` answers `SAVED_NOTICE` and then `MARK_WITHHELD_NOTICE` whenever the kernel's reply has `history_mark` `withheld` (`saveProject.ts`).
   - The kernel answers `withheld` in three cases (`Projects::history`, `kernel/src/project/mod.rs`). One is that the history holds no step for this open. `mark_saved_here`'s doc says: "When the project holds no record, or its record has no step, nothing is written" (`kernel/src/session_history.rs`, with the code at lines 417 to 422).
   - C-E2 opens the copy and saves, with no step between: the suite applies no filter and makes no style edit, and an open records no step.
   - So for this sequence the second notice is what the app is built to show, whichever of the three cases the run met. The suite's check "exactly one notice" cannot hold for it, and the four later failures count from it.
   - If that holds, the form's N-4 predicted wrongly, which N-4 itself calls class 2, and the run shows no defect of PR A's code.

3. **C-E1: I have not read it to a cause.** The row ended at its wait for the S-5 line ("Raised n times in all") after the pan. H3 says that a pan on the copy, on the pinned baseline arm, raises the same ceiling refusal again. In 90 s it did not.
   - One question for the read, not a finding: the first look asks with no box, and a pan asks for the view's box. Does the pan's request stay under the ceiling, so that nothing is refused?

4. **The read is the reviewer's,** by reading at d6c2daf6, with the two runs' kept artefacts and with no run. The reviewer did not write H3 or N-4. One report:
   - (a) C-E2: it checks item 2 clause by clause and says what would refute it. It says which of the three cases the run's save met, if the artefacts show it. For each failed check it says whether the count of notices alone fails it.
   - (b) C-E1: what the pan did in the run, from the session log in the scratch store: whether a request was issued, and how it ended. Why no second raise came. Whether any pointer action or hook the suite may use raises the same refusal again on the pinned baseline arm, under the same view and open. If none does, it says so.
   - (c) For each row, in so many words, whether the result shows a defect in PR A's product code.

5. **Then the architect drafts one amendment for both rows, and it comes to me before any code and before any start.**
   - Each wrong prediction is class 2. A changed step is class 9, recorded before its code.
   - Each new prediction is derived by reading, from the code and the form's own rules, and names its lines. None is taken from what the run printed.
   - For C-E2, a direction for the architect to check or replace: the suite keeps its sequence and predicts the two notices, `SAVED_NOTICE` then `MARK_WITHHELD_NOTICE`, and every later count as the store's rules give it for two. That adds no action to the suite, and it puts the two-notice save, the case A4-1 corrected, through the real app. If a recorded step before the save serves the row better, the draft says why.
   - For C-E1, if no action raises the refusal again in the real app, the draft says what then proves the S-5 line, and what C-E1 still proves.

6. **Found on the way, and not PR A's to change: the second line shows at a plain open and save.** A user who opens a file and saves it as a project, having changed nothing, is told that the session history holds no saved-here mark. Nothing is amiss then. The same line is the only sign of the case in the KNOWN-LIMITATIONS item that follows item 69, where something is. With PR A the line becomes a condition with the alert role and a row in Problems.
   - A node, S3. Whether the line shows at a save with no recorded step, and what it says, is a string the app shows: it stays under P6 and is the human's to see. I put it in the digest with Part AD.
   - No code changes for it now.

7. Nothing here is reserved. For the human, in the digest: one of two app-window tests of milestone 5's first part failed because its prediction was wrong, by my reading, and the other did not reach its point; an independent read comes before anything runs again; and the note of item 6.
