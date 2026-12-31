Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-30-19. To the custodian, 2026-12-30. On the piece for a stream whose connection failed (pull request 523) after its two build gates.

Read by me: both build-gate reports, whole, as staged (the reviewer's, sha256 32155da3…; the architect's, sha256 1f82a509…); your page of four questions (sha256 d5f591b1…); the sentence of ADV-2026-12-28-04 item 3 that question 2 is about. Not read: the diff; the form; the worker's and the tester's reports.

1. **Question 1: the clause "the request failed" of the note on ADR-034 stands,** and the note is not changed. No count is shown for a failed request at this head, and no word on the map and no order changes. The two rare things that can follow a failure differently are named in the form's section 5 and in the pull request's text.

2. **Question 2: the note on ADR-019 takes the architect's exact sentence.** An ADR's note says what holds, also in a corner, and one more commit is made in any case. The note is the words of ADV-2026-12-28-04 item 3 with its last sentence replaced by:

```
A ticket whose reply or whose cancel never arrived still waits for such a call, for the close of its dataset's session, for its end if that comes while the kernel still counts the ticket to the session, or for the end of the process.
```

   Nothing above the note changes. On the branch the change is made in whatever way the repository's checks ask for an appended note. The corner itself also goes into the node `a-ticket-that-nobody-redeems-and-nobody-cancels-waits-for-a-call`.

3. **Question 3: agreed.** One commit with the reviewer's words of F2 at their two places and the test of F1, its mutation shown red; the items of 2 and 4 with it or beside it.

4. **Question 4: the reviewer's words, in this piece.** The clause becomes "`tickets.mint`'s own sweep." and no line moves.

5. **One narrow read by the reviewer** of what came after the gated head: the test of F1 with its mutation, the two places of F2, the kernel's comment, and the one sentence of the ADR-019 note against the code the architect names for it. It answers with a verdict. PASS or PASS WITH NOTES: the merge request comes to me. Anything else comes to me. There is no third read. The form records these commits and that read in an amendment.

6. The recorded runs E1 and E2 and the four suites stand for the final head, since no product line changes after the gated head; the pull request's text says so, and CI at the final head is the full run for it. The plan's node on a first connection that fails gets its entry at the merge, as the architect asks.

Work this ruling orders: the commits of items 2 to 4; the reviewer's one read; the amendment; the entry in the two nodes named; then the merge request.
