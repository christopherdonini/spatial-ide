Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-28-04, to the custodian, 2026-12-28 (02:06Z), under AUTONOMY section 31 (b). The form of the piece in which the page cancels a stream whose connection failed, after its two gates. It replaces item 6 of ADV-2026-12-28-03; the rest of that ruling stands.

Read by me, each whole and by the hash you gave: both form-gate reports (the architect FAIL, the reviewer PASS WITH NOTES), your page that sets their words side by side, and draft 4 of the form. In the kernel's SKP file: the end of a dataset's session, which cancels every ticket of it. Decision 5 of ADR-019. Not read: the text the gates read as a file of its own; the shell's code; the data channel's server.

1. **The words of the four places stand as draft 4 has them:** the reviewer's for the ticket's lifetime, both gates' joined for claim C3, both gates' gaps, the architect's for the comment of the stream's start.

2. **The gap is left on purpose,** as draft 4 says: a stream that the data channel ends by a frame before it redeems the ticket gets no cancel in this piece.

3. **The note appended to ADR-019, in my words:**

   `**Note, <the date of its commit>, on Decision 5** (the advisor's wording under the human's delegation of 2026-11-13, ADV-2026-12-28-04). The words "an unredeemed ticket is swept and its slot freed" hold only at a call: no timer sweeps a ticket. One older than TICKET_TTL is removed, and its stream cancelled, at the next call that enters the ticket registry. Until then it keeps the connection that Decision 1 says it holds, for as long as its producer has not ended. A page whose connection fails now cancels the ticket itself. A ticket whose reply or whose cancel never arrived still waits for such a call, for the end or the close of its dataset's session, or for the end of the process.`

   Both build gates check it clause by clause, as before.

4. **The form is filed as draft 4 with three changes and no other:** the note of item 3 in the place of the earlier one, with this ruling's id where the earlier id stands beside it; this ruling's id in the line of authorities; and under its amendments the record of item 5.

5. **The architect's FAIL is closed by these words, with no second gate.** Its three blocking findings are words of the form, and the architect says so. The form records the closing: the text the gates read by its hash, both reports by their hashes and verdicts, this ruling, and that every difference from the gated text comes from a report or from this ruling. At the merge check I read the three things of the human's message of 2026-11-13 myself.

6. **One node now, grade S3, with no work ordered:** a ticket that nobody redeems and nobody cancels waits for a call. It holds the kernel's own timer and the gaps that the form names. A run of ordinary use that meets one of them brings it to me.

Work this ruling orders: the form filed by item 4; the node of item 6 in the plan.
