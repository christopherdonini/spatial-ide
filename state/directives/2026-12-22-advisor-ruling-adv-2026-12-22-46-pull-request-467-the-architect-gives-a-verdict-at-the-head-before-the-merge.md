Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-22-46, written 2026-12-22 at 22:26Z. The repair of leads B and C, pull request 467: the architect gives a verdict at the head before the merge. It replaces one sentence of ADV-2026-12-22-44 item 4; the rest of that ruling stands.

Read by me, on main at 9da26b86: the human's message of 2026-11-13 on a gate that ended FAIL on wording only; my own verdicts on pull requests 312 and 318; the architect's build gate on this piece, its first lines and findings; the reviewer's narrow read of the last commit, whole.

1. My mistake. ADV-2026-12-22-44 item 4 said that the architect's finding is closed by the reviewer's narrow read and that the architect needs no second gate. That is not so for this merge check. The architect's gate ended FAIL on a sentence of ADR text. The human's rule of 2026-11-13 lets such a gate count as closed without a re-gate only where it was closed under section 31 of the autonomy rules, and that section does not cover red-line texts. On pull request 318 the same case was closed by the gate's own later verdict. I do not read my own check more loosely than that.

2. The architect reads the one commit at 3eb59a7d narrowly: the note for ADR-028 against the fence of ADV-2026-12-22-44 item 2, the corrected sentence clause by clause against the code, the two clauses on the probe that their gate could not say, from the filed probe report, and that the commit changes no code line. One verdict line. No run.

3. The merge check is written with the verdict HOLD for that head, on this one point. Every other check is met. With the architect's verdict on main, PASS or PASS WITH NOTES, I read again and merge; the head does not change by it.

4. Lead A's branch waits for that merge, as ordered.

Work this ruling orders: the architect's narrow read of the one commit, at the next free place, ahead of other reading.
