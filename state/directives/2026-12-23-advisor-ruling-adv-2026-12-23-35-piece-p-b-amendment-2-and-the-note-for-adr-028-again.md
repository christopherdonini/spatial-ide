Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-23-35. The covering fix, piece P-B: Amendment 2 of its form, read once before it is committed, as ADV-2026-12-23-29 item 6 has it. It replaces the fence of ADV-2026-12-23-01 for the note on ADR-028.

Read by me, on main at ebb4ec74b80cd83181bd31bfa0d030bd96040048: the custodian's list of the points of both reads, whole; draft 6 of the amendment, whole; the architect's narrow read, whole; of the reviewer's narrow read, its first line and the heads of its thirteen points. Not read: the rest of the reviewer's read, the code the reads name, and the form's text with the blocks made.

1. The amendment may be committed as draft 6 has it, with the joined words J1 to J5 as the custodian wrote them. I compared each with the architect's words: none says less than the architect's, and none contradicts what I read of the engine for ADV-2026-12-23-29. No narrow read is made again before the commit. Both build gates say of J1 to J5, clause by clause, true or not at their head.

2. Point A7 is taken. While a camera change waits for its plan the statement is not asked for; the end of that plan asks. It saves a statement that would be cancelled at once and a connection thrown away each time, and by the architect's reading it leaves no statement unasked.

3. The fourth ending. A plan that asks for a tile ends the statement without its counted end, until the statement asked again has ended. That widens the exception to ADR-034 Decision 4 (b), which is the human's to allow. It goes into the one draft owed to them before P-B merges, with the other three. It holds up no code.

4. The note for ADR-028 is, from now, the text between the two lines of three backticks below, with no line break at its end: 3895 bytes, sha256 07fd5588a9eee985d7a514403c7d8f0480d58b498ff8ae87024d60bfd7a8a6ce. It is my fence of ADV-2026-12-23-01 with the architect's four pairs made, each old text found once, by script. Both build gates read it clause by clause against the code, as the form says, and a clause found untrue comes to me.

```
## Appended note, 2026-12-22 (the advisor's ruling under the delegation of 2026-11-13): rows whose stored box cannot place them are held under one key for a whole generation

*Appended under the advisor's ruling, by the delegation of 2026-11-13. ADR-028 is accepted and immutable; this is an appended note, and nothing above it is edited.*

**Trigger.** A row whose stored box is missing, not finite or out of order cannot be relied on to answer a tile's area. One statement now reads such rows of the whole file under the active filter, up to its row limit (ADR-034's Note of 2026-12-22; ADR-038). Decisions 1 and 2 speak of tiles alone, so what the client does with these rows is declared here.

**Holding.** The rows are held under one reserved key that is not a grid cell. It is protected at every plan and is not let go for distance or for room. It goes when the filter changes, when a new generation starts, or when the session ends. A row another tile brought first stays that tile's; if that tile is let go, the loss is recorded on the key as on any protected tile, unless the row came after a cut, and the statement is asked again after the next plan that finds the row still missing, unless it has ended at a limit.

**The share.** The key holds at most `MAX_UNPLACED_ROWS_VERTICES`, half of the resident ceiling. A batch that would take the key past the share is cut at a whole row. Unless that batch is also cut by the render budget, or a plan asks for a tile before the end, the rest of the statement is read to its end for its count, and the client neither decodes nor holds it. Once that end has come, the status at rest, but for the one after a Cancel, gives the count where it is above zero and says that more such rows were found than the map loads, and they are not asked for again in that generation. After a Cancel or a failure before that end, the statement is asked for again once the tiles of the next plan have ended. Where a plan that asks for a tile has cancelled it, it is asked for again once the tiles of that plan have ended, unless a Cancel comes first. This is a declared limit and not the stuck partial state of Amendment 3's reopen condition 1; a new filter starts again.

**What it costs a tile.** These rows count against the same ceiling. A tile in view can therefore be trimmed while such rows outside the view stay. That view reads as over the render budget. The statement gives way to tiles: a plan that asks for a tile cancels it first or, where its ticket is still being minted, cancels that ticket when it arrives. A plan that asks for no tile leaves it running.

**Completeness.** The view is not settled while the statement is being asked for or is running. The complete sentence also needs the statement to have ended with a count of zero, no limit reached and no row of it lost.

**A cut by the render budget.** At rest, but for the one after a Cancel, it reads as the render budget, also where the rows that were cut lie outside the view, and it does not raise the over-budget latch. The statement is asked again after each later plan whose tiles have ended with the latch down, at most once a plan. In a view whose own tiles fill the budget it is cut again.

**Consequences.** ADR-006 class 1. This piece changes no wire; it uses the request member and the counted end that land with it (`protocol/skp/SKP-V0.md`; ADR-038). No performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5.

**Reopen.** The complete sentence over a view while the statement is not answered, has a count above zero, reached a limit or lost a row; a statement cut by the render budget that is not asked again after a plan whose tiles have ended with the latch down; or a statement that a plan cancelled and that is not asked again once that plan's tiles have ended, with no Cancel between, reopens this as a defect.
```

5. The size. The tests' ceiling will be passed. The amendment says so, the closing amendment records it as class 8, and section 7 is not edited. No stop of the form is met by it.

6. The node on a request refused for want of a connection is graded S3. The refusal is told by name, nothing is shown as complete that is not, and the next plan or a second press serves it; it is so today after any cancel, and this piece does not widen the time in which it can happen beyond one more lease for the time of a cancel. Its text takes the corrected fact, that the shell cancels by the control plane. It is placed after P-B. It says what the Table and an export show when they are refused so, each with a test, since no test holds those two. If run Q3 or Q5 prints one such refusal, the grade is looked at again with that report.

7. The order stands as ADV-2026-12-23-29 item 6 and ADV-2026-12-23-32 item 8 have it. With this amendment committed, the third condition for P-A's merge is met.

Nothing here goes to the human now.

Work this ruling orders: the commit of Amendment 2 with draft 6's blocks; the note of item 4 in the piece when its commit of section 2.11 comes; the node of item 6 graded and placed; the fourth ending carried into the draft owed before P-B's merge; then P-B's session commit.
