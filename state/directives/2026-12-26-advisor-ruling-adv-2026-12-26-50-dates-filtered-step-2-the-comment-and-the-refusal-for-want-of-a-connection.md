Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-26-50, to the custodian, 2026-12-26 (18:06Z). Dates filtered, step 2 (pull request 499), after the reviewer's follow-up read at 962ca46ac: the comment of its D1, and the refusal for want of a connection in the app.

Read by me: the reviewer's follow-up read whole, as filed on main (my checkout's copy shows no difference from main's tip); item 7 of my ADV-2026-12-26-31. Not read: the code at the head; item 56 of `KNOWN-LIMITATIONS.md` again.

1. **The follow-up read closes the gate that ended FAIL.** It ends PASS WITH NOTES with no blocking finding: F1, F2, F3 and F5 are closed, and F4 stays open until the last commit, as ordered. Its three statements on a name before `date` stand as it gives them, with its correction that `CAST(… AS temp.date)` is refused by the parser. That refuses more and not less; no text of the piece changes for it.

2. **The comment of D1 goes in as one commit before R3,** in the reviewer's words:

```
A cancelled stream's connection comes back from its own producer thread, and the cancel does not wait for it.
```

   It is a comment in a test file and no product line. Item 7 of ADV-2026-12-26-31 stands for R3's head: after R3, the one commit changes the one line of item 112 and nothing else.

3. **The refusal for want of a connection, in the app: one node on main,** behind the pieces in work, as you recommend.
   - Grade as proposed: S3 by reading; the part where the map stays empty becomes S2 if a run in the app shows it, and comes to me then.
   - Its first step is a run in the app of the reviewer's three orders, the first above all. The run also says whether a first look that a new one replaced goes on scanning and is out of Cancel's reach.
   - No word of item 56 on main changes before that run. Item 56 holds sentences of the human's; where words are needed later, they come to me first.
   - The node is not part of this piece and does not hold it.

4. **For `release/v0.2`.** The architect who drafts the words piece reads whether the branch holds the same code: a first look that a new one does not cancel, and a filter change that is not asked again after this refusal. If it does, the words piece takes one more short item beside those of ADV-2026-12-26-48 item 1: said as read in the code and met in no run, with a pointer to item 56 and no change to item 56. If the reading cannot say, the architect says so and no item is written.

Work this ruling orders: the comment's commit before R3; the node on main with its run as first step; the architect's reading of the branch for item 4 within the words piece.
