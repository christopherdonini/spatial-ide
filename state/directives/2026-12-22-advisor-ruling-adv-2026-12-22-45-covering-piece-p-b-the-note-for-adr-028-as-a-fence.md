Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-22-45, written 2026-12-22 at 21:28Z. The covering fix, piece P-B: the note for ADR-028.

Read by me, on main at 5527c712: of the architect's joined list, its part 6 on ADR-034, and its part 7 whole, the note with the table of what the join changed and the table clause by clause; of the reviewer's narrow read, its part 12 on posture and its part 13 whole, the table of twenty-four clauses and the reviewer's words for clauses 9, 11 with 12, and 23; the first line of each of the two form gates and the architect's posture lines. Not read: the sixty pairs, the sixteen pairs of the narrow read, and the rest of both papers; the form.

1. The note is the architect's text of the joined list with four changes:
   - clause 9, the reviewer's words: the statement is asked again after the next plan that finds the row still missing;
   - clauses 11 and 12, the reviewer's two sentences on the share;
   - clause 23, the reviewer's sentence on the wire, with the protocol document named by its path in the tree;
   - clause 19, four words of mine after the reviewer's remark on it: "but for the one after a Cancel".

2. The fence: the text between the two lines of three backticks below, with no line break at its end, 3126 bytes, sha256 1beff91c796ddc4dab4f3c56c97319c831ccf466e14c5049a57625dc6ffa002a.

```
## Appended note, 2026-12-22 (the advisor's ruling under the delegation of 2026-11-13): rows whose stored box cannot place them are held under one key for a whole generation

*Appended under the advisor's ruling, by the delegation of 2026-11-13. ADR-028 is accepted and immutable; this is an appended note, and nothing above it is edited.*

**Trigger.** A row whose stored box is missing, not finite or out of order cannot be relied on to answer a tile's area. One statement now reads such rows of the whole file under the active filter, up to its row limit (ADR-034's Note of 2026-12-22; ADR-038). Decisions 1 and 2 speak of tiles alone, so what the client does with these rows is declared here.

**Holding.** The rows are held under one reserved key that is not a grid cell. It is protected at every plan and is not let go for distance or for room. It goes when the filter changes, when a new generation starts, or when the session ends. A row another tile brought first stays that tile's; if that tile is let go, the loss is recorded on the key as on any protected tile, and the statement is asked again after the next plan that finds the row still missing, unless it had already reached a limit.

**The share.** The key holds at most `MAX_UNPLACED_ROWS_VERTICES`, half of the resident ceiling. Where a batch would take the key past the share, the stream is stopped. Unless that batch is also cut by the render budget, the status at rest, but for the one after a Cancel, says that more such rows were found than the map loads, and they are not asked for again in that generation. The count of unread rows is then not known, and none is shown. This is a declared limit and not the stuck partial state of Amendment 3's reopen condition 1; a new filter starts again.

**What it costs a tile.** These rows count against the same ceiling. A tile in view can therefore be trimmed while such rows outside the view stay. That view reads as over the render budget.

**Completeness.** The view is not settled while the statement is being asked for or is running. The complete sentence also needs the statement to have ended with a count of zero, no limit reached and no row of it lost.

**A cut by the render budget.** At rest, but for the one after a Cancel, it reads as the render budget, also where the rows that were cut lie outside the view, and it does not raise the over-budget latch. The statement is asked again after each later plan whose tiles have ended with the latch down, at most once a plan. In a view whose own tiles fill the budget it is cut again.

**Consequences.** ADR-006 class 1. This piece changes no wire; it uses the request member and the counted end that land with it (`protocol/skp/SKP-V0.md`; ADR-038). No performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5.

**Reopen.** The complete sentence over a view while the statement is not answered, has a count above zero, reached a limit or lost a row; or a statement cut by the render budget that is not asked again after a plan whose tiles have ended with the latch down, reopens this as a defect.
```

3. It is appended in P-B's own pull request, after the notes of the repair of leads B and C and of lead A, and lands with the merge. Both build gates check it clause by clause against the code, the clauses the two tables mark as having no test among them, and each gate says of every clause true or not. A clause found untrue comes back to me before the merge.

4. The paragraph on the share says that no count is shown there. That is the case of ADV-2026-12-22-42 item 1, which is the human's to accept. The note says what is built; if the human's word or the architect's short paper changes what is built at the share, I rule that paragraph again.

5. Posture, for the record of this piece: both form gates and the narrow read say that P-B changes nothing of the first two matters, and of the third nothing but that the page sends P-A's one member as true. That member is with the human in the draft ADV-2026-12-22-13, and no worker of P-A or P-B starts before their word on it is filed.

Work this ruling orders: nothing new. The note waits in this ruling for P-B's worker.
