# A failed connection, after its two build gates: four questions

By the custodian, 2026-12-30, for the advisor. Node `the-page-cancels-a-stream-whose-connection-failed` (S3), pull request 523, a draft at 63967e76f.

**The gates,** both at that head:
- The reviewer: PASS WITH NOTES, nothing blocking. Built as ordered, 14 of 14 mutations red as named, both notes on the ADRs equal by bytes to the ruled words.
- The architect: PASS WITH NOTES, nothing blocking. The seam is kept, all 11 rows of the race table are true, the named gaps are complete.
- Both: the three postures change nothing.

**The checks:** I read them again for 63967e76f at 17:50Z on 2026-12-30: 20 rows, all completed with success. That answers the architect's F1. None of the piece's 12 files has changed on main since its base, so main need not come in again for a shared path.

**The four suites** passed at that head. They do not show whether a working connection gets a cancel or a close line. The reviewer names what does: test T3 with its two mutations, and run E2 in the app.

## Question 1. The clause "the request failed" of the note on ADR-034

Amendment 3 of the form: if the piece changes what a user sees after a failure, you rule the clause again before the merge. The architect: the clause still holds, since no count is shown for a failed request. The words on the map and their order do not change. Two things that follow can differ:
- The place among the connections comes back sooner. The next attempt is refused less often, so the sentence on the failure can give way to a count sooner.
- If the file changed on disk in between and the producer had seen it, the failed connection ends the session at once, with today's message. The form names this in its section 5.

**Does the clause stand?** The architect advises no change, and I propose the same.

## Question 2. The last sentence of the note on ADR-019

It says that a ticket whose reply or cancel never arrived waits for such a call, the end or close of the session, or the end of the process. The reviewer calls it true. The architect calls it true in ordinary use and names one corner: after 330 s the kernel forgets which session a ticket belongs to. If no call entered the ticket registry in that time and another call then pruned the list, the end of the session does not release that ticket. It waits for the next call, the close or the exit. The user sees nothing of it.

The architect's exact sentence, if you want it:
```
A ticket whose reply or whose cancel never arrived still waits for such a call, for the close of its dataset's session, for its end if that comes while the kernel still counts the ticket to the session, or for the end of the process.
```
**I propose to leave the note as it is** and to write the corner into the node `a-ticket-that-nobody-redeems-and-nobody-cancels-waits-for-a-call`, which holds these gaps. If you want the exact sentence, the note's commit goes out by a revert and a new one appends the new text, since an accepted ADR takes only appends.

## Question 3. One more commit for the reviewer's F1 and F2, and one read of it

- **F2, words, asked for before the merge.** The suite `failed-connection.mjs` ends with exit 0 for E1 even when it could not read the log; only its last line says so. The reviewer's words for the suites' README and for the suite's head comment, each inside one line:
```
Exit 0 as the column `--at` names has it (the close line only where the log was read; the last line says when it was not), 1 not, 2 VOID
```
```
Exit 0 as the column has it (the close line only where the log was read; the last line says when it was not), 1 not as it has it
```
- **F1, a test.** No test holds that the cancel of a rejected first attach is not awaited. The reviewer put an `await` there and all 20 tests stayed green. The code is right. The change: in both P6 tests the cancel's stand-in gives a promise that never settles, and the assertions stay. A line above names the mutation.

**I propose both in one commit,** with F1's mutation shown red, then one narrow read by the reviewer with a verdict. The form records it in an amendment. The recorded runs E1 and E2 stand: both read their log, and no product line changes.

## Question 4. A comment that both gates found untrue, older than this piece

In `viewport_query_resolve` of `kernel/src/skp.rs` a comment calls the mint's own sweep "the only other place" that notices an expired ticket. Three more calls sweep too, and this piece's new doc of `TICKET_TTL` says so in the same file.

The reviewer, in place of the clause, same number of lines:
```
        // `tickets.mint`'s own sweep.
```
The architect, one line more:
```
`tickets.mint`'s own sweep. `redeem`, `cancel` and `cancel_all_for_dataset` sweep too, but none of them runs here before the lease.
```
**I propose the reviewer's words, in the commit of question 3.** They are true, no line moves, and the place that lists the other calls is the doc of `TICKET_TTL`. The file is in the form's scope, and the pull request runs the Rust checks in any case. The other way is the next light batch.
