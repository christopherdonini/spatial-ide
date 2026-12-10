# The advisor's draft ADV-2026-12-10-42, for the human's approval, not the human's words and not in force: G3, four things found by both build gates

*Filed by the custodian AS A DRAFT, as ADV-2026-11-26-22 item 1 orders (`state/directives/2026-11-26-advisor-ruling-adv-2026-11-26-22-what-goes-to-the-human-is-one-draft-draft-d-taken-as-standing-rules-the-sittings-checkout-a-worktree-on-d.md`) and ADV-2026-12-10-41 item 7 names it (`state/directives/2026-12-10-advisor-ruling-adv-2026-12-10-41-g3-the-reviewers-d1-to-d3-go-into-the-one-words-commit-of-adv-2026-12-10-37.md`). Source: PASTES/ADV-2026-12-10-42.md in the advisory folder, 3793 bytes, sha256 09d7e5962ac14bf2d574398f07881e29d202394a987e32318c862145464a6d5e, UTF-8, last modified at 2026-12-10T23:08:57Z by the file system. It was named by a session message received before 2026-12-10T23:09:29Z (date -u, the hold note). Nothing in it is in force until the human types the word approved and its id. Nothing is changed.*

---

Draft for Chris's approval.

To the custodian, 2026-12-10. The advisor reads this as filed and places it. On the export of a new local folder (G3), after both build gates at 58c60087. Both gates say that the code holds, but for my first condition in one case (item 1). Neither can say that the security posture changes in the points of my message of 2026-12-06 (ADV-2026-12-06-11) and in no other. So by item 11 of that message the merge is mine. Four things were found, and I decide them here.

1. **Whether my filter is included, under Whole dataset.** With Whole dataset chosen and a filter on, the summary says "every row the dataset contains" and says nothing of the filter. My first condition asks that the summary shows whether my filter is included. So in that case the summary says, in so many words, that the filter is not applied and that the rows it hides on the map are exported. The advisor rules the words, and they carry the placeholder mark until my sitting. This changes what the app shows, so both gates read the change.
   - If my approval adds the words `no sentence`, item 1 falls. The present words stand, and KNOWN-LIMITATIONS item 8 goes on saying that filtered rows are exported.

2. **Three effects that my eleven items did not name. I accept them as part of this change.**
   - While an export runs, a script in the page can cancel it, for the whole export and no longer for its preparation alone. Cancelling is all that it can do.
   - A second export of the same dataset, started while one runs, does nothing.
   - Before any click, a script in the page can read what the summary holds under Details, the grantor and the source hash among them. That is new with the summary command that my item 6 allowed. That a script in the page can call the page's commands is not new (ADR-020).

3. **The time between my click and the grant.** My click approves the export. The app then prepares the source file, which has no time limit and can take long on a large file. Only after that does it make the grant, which lives 60 seconds. I can cancel during the preparation. I accept this for the merge, and I look at it at my sitting on the large file (walkthrough row G15).
   - If my approval adds the word `bound`, item 3 changes: the time between the click and the grant gets a stated limit, after which the export is refused and nothing is written. The advisor places that change in this piece, before the merge.

4. **The Save picker and the window.** By the reviewer's reading of the code, not by a run, the Save picker does not belong to the app's window, so the window still takes input while the picker is open. It was so before this piece too, but then a typed phrase followed the picker. Now my click in that picker is the approval. So the picker belongs to the app's window, and the window takes no input while the picker is open. This is built in this piece before the merge, with no new dependency, and both gates read the change. If it cannot be built so, or the running app shows the reading to be wrong, it comes back to me.
   - If my approval adds the words `leave the picker`, item 4 falls. The picker stays as it is, KNOWN-LIMITATIONS says what the window allows while it is open, and a walkthrough row shows it to me at my sitting.

5. **`docs/09`** is answered by my approval of ADV-2026-12-07-12.

6. **The merge.** The points of my message of 2026-12-06 and the effects of items 2 and 3 are the whole change. The advisor merges the piece after its merge check when both gates say in so many words, at the final head, that the security posture changes in those points and effects and in no other. Anything else comes to me. Item 9 of that message stands: the surface is in no release until I have passed it at a sitting, and it does not go into v0.2.
