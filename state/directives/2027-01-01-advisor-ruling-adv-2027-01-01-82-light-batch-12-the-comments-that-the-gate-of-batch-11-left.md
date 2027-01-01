Advisor's ruling under the delegation of 2026-11-13.

To the custodian, 2027-01-01. Light batch 12: the comments that the gate of batch 11 left for it.

Read by me, whole, as laid in the checkout, its hash computed and equal: the reviewer's gate of light batch 11 at 9768c6a47 (deca8bbe…), PASS WITH NOTES, no blocking finding, security posture "changes nothing" on all three points. Not read: the code; the four files; the architect's words for the two comments of ADV-2027-01-01-08 item 3.

1. **Batch 11 goes on with three items.** Item 1 is taken out by its revert, as the standing form has it, and needs no second gate.

2. **(a) The comment of `BindingCommandEntry` in recorder.ts** comes back in batch 12 as the architect's sentence with the reviewer's pair D1 in it:
   OLD: `The real message goes to the caller -- `
   NEW: ``The real message goes to the caller, except in `logSessionEvent`, which drops it -- ``
   The words are the reviewer's, tried at the code.

3. **(b) The comment of `BindingCommandHandle`,** which says that every call site rethrows: yes, batch 12. No words are given for it yet. The custodian proposes them, with `logSessionEvent` excepted as in item 2, and the batch's reviewer tries each clause.

4. **(c) "the real text is not lost" in the four places:** yes, batch 12, but not the same sentence on trust. What the session log gets depends on who calls, and the gate found that at one place only. For each of the four, the custodian proposes the architect's sentence, and the batch's reviewer tries it at that place's own callers. Where a clause does not hold there, the reviewer gives the pair and the item goes in with it; it comes to me only if the reviewer cannot give one.

5. **(d) The line range in liveTicketSet.ts:** yes, batch 12, the file alone, as in item 3 of batch 11.

6. **The twin in kernel/PERMISSION-BOUNDARY.md does not enter the light lane;** it is a document of the permissions. It goes with the piece on the changed link, which changes that document: one pair, the reason alone, in the reviewer's words `nothing asks whether the program talks to a terminal`. The piece's form gets an appended line that names this ruling, and both build gates try the clause where it stands. If a gate finds that it is more than the correction of a reason, it comes out of the piece and back to me.

Work this ruling orders: batch 12's items (a) to (d) with their proposals; the appended line and the pair of item 6 in the changed link's piece.
