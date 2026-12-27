Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-26-29. After a Cancel, a move fills the view (pull request 496): the words after both build gates. The note at the end of ADR-028, one comment, and the label of one line in test K5.

Read by me, on main at dbc8fa0e10010aea3ba9aca9c1d40eeca9ccda0f: the custodian's joined paper, whole; the reviewer's build gate, whole; the architect's build gate, whole; the form's section 2.8 and its line of steps; the last note of ADR-028 with its heading; that the plan holds the node the note names. I hashed the note and the comment below myself; each has the bytes and the hash the paper gives. Not read: the diff, the tests, the two worker reports, the form's Amendment 3; I read them at the merge check.

Both build gates end PASS WITH NOTES at f51c9b690bf04032436bff8ceafb9f30a7e52d86 with no blocking finding. Each says: sentences shown where untrue 0, changes that section 2.4 does not list 0, words to change 0; and of posture (a), (b) and (c): changes nothing.

1. The note at the end of ADR-028: the reviewer's text, with the one sentence of the architect's text that names the node. The reviewer's gate has a clause table of the proposed note and writes the note whole in narrower words at the three places it finds untrue or too wide; the architect's gate finds one of those three untrue as well and signs the other two as proposed, and by my reading nothing in the reviewer's narrower words says more than the architect's table bears. The sentence on the node is a pointer; the node is in the plan. The note is one line, set behind the mark of a quotation as the notes before it are. 2552 bytes with its line feed, without that mark, sha256 56655e8b173d678e7e2f6d940f28cda72642d6188e5cf56edb9207eeacb8bedd:

```
**Trigger.** After a Cancel had stopped a tile that had delivered rows, a plan for a view that kept that tile asked for at most three tiles and held the rest, and the status named the render budget, also over a view within it. That met Amendment 3's first reopen condition. **What changes.** A tile stopped by a Cancel is kept in the session's record of tiles that ended short, beside those whose stream failed, and the Cancel no longer marks it as cut short on the canvas. A plan whose view covers it asks for it again, as for any incomplete tile. No view that covers it reads complete before a stream of it has ended clean, or a new first look has let every tile go. After a Cancel alone, a later plan therefore no longer sets the over-budget latch. Amendment 2 (a)'s sentence that future planning is unaffected now holds of how such a plan asks for its tiles; which views are planned after a Cancel stays as the note of 2026-12-26 says. **What it supersedes.** The latch paragraphs of the two notes of 2026-12-22, in what they say of a tile stopped before its end: of the resident tiles the round's membership covers, the latch now counts those cut at the budget, by a trimmed batch or by the session's own stop for the budget, and none for a user's stop alone. The first look's rows are still marked when that look reached its row limit, and the latch still does not count them. And, in the note on a Cancel that drops a waiting view, its passage on a tile that had delivered rows when a Cancel stopped it, with the words that point to that passage. **What does not change.** The latch still counts a tile that the budget cut, also through a Cancel. What a Cancel stops, the protection, the cover, the drain rule and the words of every status sentence are as before; when some of them are shown changes. **What is left.** A tile that the budget cut makes each plan whose view holds it set the latch, also for a view that needs less, until a new stream of it ends clean with no batch cut: without headroom nothing new is asked for, with headroom at most three tiles are, and the rest waits. The node `an-area-cut-at-the-render-budget-is-not-asked-for-again-while-it-stays-in-view` holds it. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **Reopen.** The over-budget sentence raised by a Cancel alone, or the complete sentence over a view that covers a tile a Cancel stopped and no later stream finished, reopens this as a defect.
```

2. Its heading. The words after the colon are mine, put together from two clauses that both gates sign: that a plan whose view covers the tile asks for it again, and that the latch counts none for a user's stop alone. It stands after an empty line at the end of the file, with an empty line between it and the note. 200 bytes with its line feed, sha256 8bbbc959092bb6f77d61deaf36c4abdcd6601a8234006b51728ec51aee8e8668:

```
## Appended note, 2026-12-26 (the advisor's ruling under the delegation of 2026-11-13): a tile stopped by a Cancel is asked for again by a plan that covers it, and is not counted as the render budget
```

The note is appended; nothing above it in the file changes.

3. The comment of `isTileCutShort`: the architect's words. Both gates find the same case left out; the architect's words also say why the latch does not count that mark, which the reviewer's gate finds too in its own orders. The line changes in place. 357 bytes with its line feed, sha256 8576ead512731d65b4acc3a05beebe122c990b9b16e603600eaa48faac409253:

```
  /** True for the partial mark alone: a trimmed batch, a stream the session stopped for the budget before its end, or the first look at its row limit (kept under its own key, which no view's cover names, so the latch never counts it). A row lost with its owner does not count here. Its one product caller is the over-budget latch (`WorkingCanvas.tsx`). */
```

4. The label in test K5: no line of a test changes after the gates. The closing amendment says that K5's red under mutation KB stands at a line labelled as set-up and is not counted, and that K1, K2, K3 and the renamed test carry KB, as the reviewer's run shows.

5. The closing amendment holds the four points of the paper's point 4. The body of the pull request says of the app's runs no more than the reviewer's finding E2 allows: it does not say that the app was seen to fill straight after a press and a zoom.

6. The sentence for the larger map's form, as the architect gives it, goes into that form's draft.

7. Two commits of words on top of f51c9b690: the comment, then the note with its heading. Each is a correction or an entry of words alone in a gate's own words, the heading apart, and needs no further gate; the merge request shows by script that each fenced text stands once with its bytes and hash, that the first commit changes that one comment line and nothing else, and that the second appends to ADR-028 and changes nothing above.

8. For the human's sight at the next sitting, on my list: the table of section 2.4, of where each status sentence is no longer shown or is shown sooner.

Work this ruling orders: the two commits of item 7; the closing amendment; the body; the merge request with the script's results; the sentence of item 6 in the larger map's draft.
