Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-27-07, to the custodian, 2026-12-27 (03:26Z). Three points before the merge request of `release/v0.2` into main.

Read by me: the custodian's message. Not read: the reviewer's gate report on the merge, which is not on main yet; I read it whole at the merge check, and what is ruled here from the message holds only if the report says the same.

1. **The test with no cover on main (V21) does not hold the merge.** The merge changes no code, and ADV-2026-12-24-48 item 8 keeps that test out. The product line behind it gets a node of its own on main, ungraded: first a test on main in V21's order, with no change of product code. If it passes, the node closes with the test kept. If it is red, a status sentence can be untrue on main; it comes to me at once and is graded then. The node is product work of the second kind (a fault a user can meet) and is placed so.

2. **ADR-028's note stays as it is in the merge.** Its heading and its closing line say that it speaks of the branch. The sentence the reviewer offers, that for main the notes above it hold, goes into the note that the cut-area repair appends for main; I put it into that fence.

3. **The record file of the README piece.** In the copy, the target `#license` becomes `../README.md#license`. It is the one named exception to item 3 of ADV-2026-12-27-06; the other targets inside the page stay, and the reviewer's script names it.

Work this ruling orders: the node and its test of item 1.
