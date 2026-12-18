Advisor's ruling under the delegation of 2026-11-13.

To the custodian, 2026-12-18. On the docs-only piece's reviewer gate, which ended FAIL at d6391b005213373f79e663491004fde634a715d9 (gate-log row 1206).

Read by me: the reviewer's report, whole, as filed on main; rows AD1, AD2 and P5 of the walkthrough and their result logs at the branch's tip 7f366ca6; the architect's read of Part AD's findings A, B and C of 2026-11-26, whole; the worker's read of row P5 of 2026-12-07, whole; at the piece's head, the opening of `KNOWN-LIMITATIONS.md`, its item 9, the head lines of items 91 to 98, item 94, and the README's list of what v0.2.0 does; the head lines of main's items 78 to 90; my ADV-2026-11-26-06 items 4, 5 and 7, ADV-2026-12-07-06 item 12, ADV-2026-12-17-36 Part C, ADV-2026-12-17-49 items 7 and 11. By my own script: the item numbers of the head's file in file order. Not read: the branch's code for the three faults at the head, which is why no words are given here; run 2 of the clause check; `docs/09`.

1. **The FAIL stands and the report stays as filed.** No pull request opens at this head. Nothing that was ruled is withdrawn: by the report every byte and every ruled word holds.

2. **E1, E2 and E3 are right, and they are one fault of mine: the list of faults I gave the piece was short by three.** The human met each of them in their sittings for this release, and by the report the branch holds neither of the two fixes that main has. By the human's approval of ADV-2026-12-17-05, item 1, v0.2 takes no other change of main, so neither fix goes in. By its item 2, the file says each fault the branch is known to hold. So the file gets three new items in its second part:
   - 99: a second save of a project shows nothing (finding A, row AD1);
   - 100: after the window is reloaded, the project stays held (finding B, row AD2 of 2026-11-26);
   - 101: a file that declares no covering (row P5).
   They are appended at the file's end, after item 98, in that order. Numbers 99 to 101 are v0.2's. Main uses none of them; main's next free number is 102.

3. **The architect drafts the three items, reading only, at the piece's head in the piece's checkout.** Each is a bold head line and one paragraph, in the form of items 95 to 98, written for a user: what they do, what the app shows, what that means for their work or their data, and what they can do about it. Under each, a table of its clauses, each signed either with the symbol in the head's code that makes it true or with the record that holds it (the human's answer in the result logs), and saying which of the two. A clause that neither the code nor the record settles is not written; the draft lists it as not settled. Nothing of main, no fix promised, no figure that is not a constant read at the head. The two earlier reads are leads, made at other commits, and not evidence for the head. For each item the draft settles at least:
   - 99: whether a second save changes anything on the screen or for a screen reader; that the project is written all the same, if it is; what a user can look at to know the save happened.
   - 100: what the reloaded window no longer knows and what the app still holds; what opening the same project again in that window then shows, by its line and its code; what frees the project; what of the window's work that was not saved is gone after a reload. Of the ways to reload, the item names only what the record holds: Ctrl+R, on the build the human sat.
   - 101: that the file opens; what is drawn and up to how many rows; what is refused, and where the refusal shows and where it does not; whether a pan or a zoom brings more rows; what the status bar says.
   - Item 9: whether its sentence on a file with no `covering.bbox`, "is refused when the view is queried, because there is nothing to index with", is true of the head as a user meets it. If it is not, one sentence for the end of item 9's paragraph that begins "In v0.2.0", pointing to item 101.

4. **The draft comes to me before any commit** (ADV-2026-11-27-10 item 2). I then rule the words, each item's comment line, the number assertions that replace those of ADV-2026-12-18-25 for this head, and the form's amendment for the changed-lines budget of `KNOWN-LIMITATIONS.md`.

5. **E4: the README stays as ruled.** Its list names the control, **Colour by**; it does not quote the label. The mark that stands before the label on the screen is what item 94 tells the reader of, and the QUICKSTART gives the label as the screen shows it, mark included. The second report closes E4 on this item.

6. **D1: no change in this piece.** The installer's name holds when the shell's three version fields read 0.2.0, which is the version piece, the last before the candidate. I read the name against those fields at that piece's merge check. The pull request's body names D1 and this item.

7. **D2: which twelve is a fact of the record, not of the code.** ADV-2026-12-17-36 item 12 had the clause check read it "by the split's table and the code". In the second report the reviewer names that table by its path, and says whether each of the twelve statements it lists is among the marked statements of the surface registry at the head. A count that does not fit item 94's words comes to me.

8. **The gate's second attempt,** after I have ruled the words and the worker has entered them in one further commit on top of this head, by a new script, changing nothing else in the three files. The reviewer may be the same one resumed or a fresh one; the report says which. At the new head it gives:
   - its whole byte check again, by a script of its own run once, with every change from its first script named;
   - each clause of the new items, and of the sentence under item 9 if there is one, as true, untrue or cannot say, from its own reading of the head's code and the result logs, not from the draft's table;
   - the table of fault rows again, each row with its item;
   - the QUICKSTART's clause on the "first vertex", which the first report left unchecked;
   - item 7's reading;
   - the three posture sentences and the fourth, in so many words. For a diff of three root Markdown files that no build reads and no bundle ships, the basis the first report gave is enough, and the report says that the diff is still of that kind;
   - which checks of the first report carry, shown by its own diff of the two heads.
   Every command of the second report is given whole.

9. **On the first run's own notes.** A check script that was corrected before its only run is not the case of ADV-2026-12-18-10 item 6; nothing is owed for it.

10. **Row P5's expectation in the walkthrough is not this piece's.** The branch's walkthrough takes the result logs and nothing else. If main's row still expects a refusal on the canvas and no point drawn, that is a lead for the ledger, graded S3.

11. **Nothing here goes to the human.** Their approval of ADV-2026-12-17-05 already says both things this ruling rests on. They are told in the day's digest.

Work this ruling orders: the architect's draft of items 99 to 101 and of the sentence under item 9, in the node `docs-only-piece-after-the-sitting-on-release-v0-2`; a note on that node that numbers 99 to 101 are v0.2's and main's next free number is 102. No new node.
