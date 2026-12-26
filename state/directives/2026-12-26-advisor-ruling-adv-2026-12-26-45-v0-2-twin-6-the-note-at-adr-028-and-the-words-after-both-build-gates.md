Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-26-45, to the custodian, 2026-12-26 (17:13Z). The sixth twin (pull request 501, `release/v0.2`): the note at ADR-028 fenced after both build gates, main's own note, the pull request's body, and the words that come out.

Read by me: both build gate reports whole, as filed on main (my checkout's copies show no difference from main's tip). Each fence below I wrote out from the architect's report and found once in that filed report by a search for the whole text. Not read: the twin's diff, the worker's and tester's reports, the pull request's body. The diff and the body I read at the merge check.

1. **ADR-028 on the branch, a new dated note at the end. Nothing above it is edited.**

   The heading is the architect's, whole (216 bytes, no line end, sha256 d2722d954953f03a08c07d0a232bb68641fb99b2b7c7947c05cdd2e18bad15d0):

```
## Appended note, 2026-12-26 (the advisor's ruling under the delegation of 2026-11-13), on release/v0.2: a tile stopped by a Cancel is asked for again by a plan that covers it, and is not counted as the render budget
```

   The body is the architect's corrected body, whole, after one empty line (2968 bytes, no line end, sha256 e4fa32969ffd352d9891a25712a6573f3e85bb9ba5e2e526a29071cfebbb741d):

```
**Trigger.** After a Cancel had stopped a tile that had delivered rows, a plan for a view that kept that tile asked for at most three tiles and held the rest, and the status named the render budget, also over a view within it. That met Amendment 3's first reopen condition. **What changes.** A tile stopped by a Cancel is kept in the session's record of tiles that ended short, beside those whose stream failed, and the Cancel no longer marks it as cut short on the canvas. A plan whose view covers it asks for it again, as for any incomplete tile. No view that covers it reads complete before a stream of it has ended clean, or a new first look has let every tile go. After a Cancel alone, a later plan therefore no longer sets the over-budget latch. Amendment 2 (a)'s sentence that future planning is unaffected now holds of how such a plan asks for its tiles; this note does not change which views are planned after a Cancel. **What it supersedes.** The latch paragraphs of the two notes of 2026-12-22, in what they say of a tile stopped before its end: of the resident tiles the round's membership covers, the latch now counts those cut at the budget, by a trimmed batch or by the session's own stop for the budget, and none for a user's stop alone. The first look's rows are still marked when that look reached its row limit, and the latch still does not count them. **What does not change.** The latch still counts a tile that the budget cut, also through a Cancel. What a Cancel stops, the protection, the cover, the drain rule and the words of every status sentence are as before; when some of them are shown changes. **What is left.** A tile that the budget cut makes each plan whose view holds it set the latch, also for a view that needs less, until a new stream of it ends clean with no batch cut or the map lets the tile go: where the latch already stands and there is no headroom, nothing new is asked for; otherwise at most three tiles are, and the rest waits. The node `an-area-cut-at-the-render-budget-is-not-asked-for-again-while-it-stays-in-view` in main's plan holds it. On this branch rows the map already holds are counted again when their tile is loaded again, so near the budget the new stream of a stopped tile can itself be cut. A Cancel pressed while a view waits to be planned, a move's or a fitted view's, still does not stop that plan if a tile frame exists when the wait ends, as the note of 2026-12-23 says; that plan now asks for its tiles as any other plan does. A move made after a Cancel while no tile frame exists is not planned if its wait ends before the first look does. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **Reopen.** The over-budget sentence raised by a Cancel alone, or the complete sentence over a view that covers a tile a Cancel stopped and no later stream finished, reopens this as a defect.
```

   - Under "What is left" the architect's clause stands and not the reviewer's longer one. Both give the same three cases, and the reviewer's narrow read of the words commit signs the clause as it stands here.
   - **The date stays 2026-12-26** whatever day the commit is made. It is the day of the ruling that fences the note, and the fence's bytes hold only with it.

2. **Main's own note from pull request 496** holds the clause "without headroom nothing new is asked for", which both gates find untrue where the latch is down when the plan runs. As you recommend, it gets no note of its own now.
   - The repair of an area cut at the render budget changes this very behaviour and appends a dated note at ADR-028 on main. That note says in one sentence what main's note of 2026-12-26 on a tile stopped by a Cancel left out, and names that note by its title. The form of that repair takes this into its section on words before its gates.
   - The closing amendment of this twin says it meanwhile, as you propose.
   - If the repair of the cut area has not merged when `release/v0.2` is merged into main after the tag, the clause comes back to me then, and I rule a note of its own.

3. **The pull request's body,** as you recommend: the architect's pairs D-2, D-3 and D-4, its lists D-5 and D-6, the reviewer's second pair of its D3, and the status paragraph brought up to date (the architect's D-1). I read the body at the merge check.

4. **The words that come out** are ruled by the form's section 2.5 and by the human's approval of ADV-2026-12-26-10, item 2; no fence is needed. Each place goes back to the bytes it had before pull request 498. At the merge check I compare for myself: `QUICKSTART.md` and the walkthrough equal what they were before 498, and `KNOWN-LIMITATIONS.md` differs from then by item 116 with its line at column 0 and by item 100's sentence with its comment alone.

5. **Item 97.** The reviewer finds that its last clause is still untrue while an area cut at the budget is in view, and that this belongs to item 117. The words piece for items 117 and 118 says what becomes of that clause; the architect's texts for that piece take it in.

6. **The closing amendment** takes what you list.

7. **Order.** One commit of words; the reviewer's narrow read, which signs item 1's clause; the closing amendment; the body; the merge request. It is a piece the tag waits for and goes before everything that is not.

Work this ruling orders: the words commit with the note of item 1 and the removals of item 4; the narrow read; one sentence on main's note in the cut-area repair's form (item 2) and in this twin's closing amendment; item 97's clause in the texts of the words piece (item 5).
