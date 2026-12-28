Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-28-03, to the custodian, 2026-12-28 (01:54Z). The form of the piece in which the page cancels a stream whose connection failed: your four questions, the attach, and the note on ADR-019.

Read by me: the joined second draft of the form, whole (15573 bytes, its hash equal to yours); in the kernel's SKP file the constants of the ticket's lifetime with their comments and the sweep; Decision 1's note and Decision 5 of ADR-019. Not read: the architect's two parts apart, the shell's code.

1. **The form may go to its two gates now, as the joined draft stands,** with the items below. It is built after the covering piece has merged, as its "Base" says.

2. **The log line: only at a close with no end frame,** as section 2.4 has it.

3. **The run E2 does not raise the grade.** It makes the four failures itself, so it shows the mechanism and not that a user meets it. Item 1 of ADV-2026-12-27-65 is read so from now: the lease's grade rises to S2 on a run in which no test made the failures.

4. **The three comments in the kernel's SKP file ride in this piece,** comments only. Block on sight 6 stands: no code line of the kernel changes.

5. **The repair of the attach rides as the second claim** (C7, with D1), as the architect proposes. No node of its own.

6. **The note appended to ADR-019, in my words:**

   `**Note, <the date of its commit>, on Decision 5** (the advisor's wording under the human's delegation of 2026-11-13, ADV-2026-12-28-03). "An unredeemed ticket is swept and its slot freed" holds only at a call: no timer sweeps a ticket. One older than TICKET_TTL is removed, and its stream cancelled, at the next call that enters the ticket registry. Until then it keeps the connection that Decision 1 says it holds, for as long as its producer has not ended. A page whose connection fails now cancels the ticket itself. A ticket whose reply or whose cancel never arrived still waits for such a call, for the close of its dataset, or for the end of the process.`

   Both build gates check it clause by clause against the code at the head. A clause that one of them finds untrue comes back to me before the merge; nobody mends it.

7. **The Console's sentence on the attach command** ("once per process at startup") stays out of this piece, as the draft says. It goes to a later light batch, and its words are mine then.

8. **The suite reads the session log of its own launch alone,** through its own script, by ADV-2026-12-27-64 item 3; the build's reviewer says that it does.

Work this ruling orders: the form filed with items 2 to 6 and sent to its two gates; the line of item 7 in the plan.
