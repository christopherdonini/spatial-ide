Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-23-01, written 2026-12-23 at 00:43Z. The covering fix, piece P-B: the note for ADR-028, again. It replaces the fence of ADV-2026-12-22-45 item 2; the rest of that ruling stands, but for its item 4, which ADV-2026-12-22-48 has settled.

Read by me, on main at 2c073e92: of the architect's paper on the share, its parts 1 to 3 and its paragraph for this fence; of the reviewer's narrow read of the blocks and the note, its first line, its part 4 whole with the table of the note's clauses and the reviewer's words for clause 8, its parts 5 and 6, and its first two pairs. Not read: the fifteen blocks beyond the first, the other nine pairs, the form's amendment.

1. The note changes in two places against the fence of ADV-2026-12-22-45:
   - the paragraph on the share is the architect's, from the paper: the statement is read to its end there, and the count is shown;
   - the sentence on a row another tile brought first ends in the reviewer's words, which except a row that came after a cut and say "unless it has ended at a limit".
   The narrow read finds the other clauses true with the form's amendment applied.

2. The fence: the text between the two lines of three backticks below, with no line break at its end, 3381 bytes, sha256 aa29950072996b69590cc9b900ede9716b53d5eef453198a64b5d9d958b54426.

```
## Appended note, 2026-12-22 (the advisor's ruling under the delegation of 2026-11-13): rows whose stored box cannot place them are held under one key for a whole generation

*Appended under the advisor's ruling, by the delegation of 2026-11-13. ADR-028 is accepted and immutable; this is an appended note, and nothing above it is edited.*

**Trigger.** A row whose stored box is missing, not finite or out of order cannot be relied on to answer a tile's area. One statement now reads such rows of the whole file under the active filter, up to its row limit (ADR-034's Note of 2026-12-22; ADR-038). Decisions 1 and 2 speak of tiles alone, so what the client does with these rows is declared here.

**Holding.** The rows are held under one reserved key that is not a grid cell. It is protected at every plan and is not let go for distance or for room. It goes when the filter changes, when a new generation starts, or when the session ends. A row another tile brought first stays that tile's; if that tile is let go, the loss is recorded on the key as on any protected tile, unless the row came after a cut, and the statement is asked again after the next plan that finds the row still missing, unless it has ended at a limit.

**The share.** The key holds at most `MAX_UNPLACED_ROWS_VERTICES`, half of the resident ceiling. A batch that would take the key past the share is cut at a whole row. Unless that batch is also cut by the render budget, the rest of the statement is read to its end for its count, and the client neither decodes nor holds it. Once that end has come, the status at rest, but for the one after a Cancel, gives the count where it is above zero and says that more such rows were found than the map loads, and they are not asked for again in that generation. After a Cancel or a failure before that end, the statement is asked for again once the tiles of the next plan have ended. This is a declared limit and not the stuck partial state of Amendment 3's reopen condition 1; a new filter starts again.

**What it costs a tile.** These rows count against the same ceiling. A tile in view can therefore be trimmed while such rows outside the view stay. That view reads as over the render budget.

**Completeness.** The view is not settled while the statement is being asked for or is running. The complete sentence also needs the statement to have ended with a count of zero, no limit reached and no row of it lost.

**A cut by the render budget.** At rest, but for the one after a Cancel, it reads as the render budget, also where the rows that were cut lie outside the view, and it does not raise the over-budget latch. The statement is asked again after each later plan whose tiles have ended with the latch down, at most once a plan. In a view whose own tiles fill the budget it is cut again.

**Consequences.** ADR-006 class 1. This piece changes no wire; it uses the request member and the counted end that land with it (`protocol/skp/SKP-V0.md`; ADR-038). No performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5.

**Reopen.** The complete sentence over a view while the statement is not answered, has a count above zero, reached a limit or lost a row; or a statement cut by the render budget that is not asked again after a plan whose tiles have ended with the latch down, reopens this as a defect.
```

3. As before: it is appended in P-B's own pull request, after the notes of the pieces merged before it, and both build gates say of every clause true or not, the clauses with no test among them. A clause found untrue comes back to me before the merge.

4. What stays for the human, in the one draft before P-B merges, is as ADV-2026-12-22-48 item 5 lists it; the note says nothing of it.

Work this ruling orders: nothing new. The note waits in this ruling for P-B's worker.
