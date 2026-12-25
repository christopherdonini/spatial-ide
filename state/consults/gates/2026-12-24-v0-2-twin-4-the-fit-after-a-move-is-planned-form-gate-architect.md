VERDICT: PASS WITH NOTES — v0.2 twin 4, form gate, architect: blocking 0; corrections 9; items of the ruling kept 8 of 8; rows of 2.2 right 16 of 16; note's clauses untrue on the branch 0; item 68's clauses untrue 0; sentences made untrue elsewhere 1 (twin 2's form, §9 step 6; none in the shipped texts beyond those the form itself corrects); posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: form-draft-1.md against release/v0.2 at 514f9e11 with twin 1 and twin 2

REPORT PATH: state/consults/gates/2026-12-24-v0-2-twin-4-the-fit-after-a-move-is-planned-form-gate-architect.md

By reading only; nothing was run. In terms of `governance/AUTONOMY.md` §22: Correctness, none blocking; Evidence, none blocking; Documentation, nine pairs, to go in before the form is committed.

## What blocks
Nothing.

## Topic 1, the rulings (ADV-2026-12-24-21, items 5 to 12)
- **5 and 6 (what a twin is, their order):** done. It is the fourth; the base waits for twin 3 and is named by amendment.
- **7 (the form's content):** done. §0.2 lists the piece's commits, §0.3 the later ones, §2.2 the differences. The run that showed the fault is made again (R6a, R6b), with its result predicted.
- **8 (gates, no merge from main, a merge commit):** done (header, §8.2, §9).
- **9 (protocol literal):** done (§2.5, §8.3).
- **10 (limitation items):** done. The advisor rules the words after the build gates.
- **11 (turn on the machine):** done (§9).
- **12 (item 39, on main):** not this twin's; the form leaves item 39 alone.
- **ADV-2026-12-24-27:** nothing in it asks more of this twin than the form does.
- **ADV-2026-12-24-34 item 5:** allows this form now. Kept.
- **ADV-2026-12-24-36:** §5's paragraph does what it asks: the finding goes to the advisor, the limit is not raised, and there is no second run to get a green one.

**Beyond the fourth piece:** nothing of main is brought in. §8.1 names what stays out, and I found none of it in git's merge outside the wiring test's conflict.

**The two comments, item 68's words and P9** are a correction this twin owes, not a widening. All three texts say that the new look's view waits for the next camera change. This twin makes that untrue, and item 10 has the twin correct such a limitation item. P9 is the proof of the corrected claim. No product line is added for them.

## Topic 2, ADR-028's note
- **Place:** right. The branch's file ends with twin 1's note. Twin 2's follows, then this one, in main's order. The form's end blob equals main's after the piece; a script confirms that at the build.
- **Amendment 2's reopen condition (2)** stands on the branch (line 426), and Amendment 3's consequence 5 at line 482.
- **Clauses:** all true of the branch's code. The one plan per camera change where main has a second touches no clause. After a budget pause the fitted view's plan can ask for nothing, but the line then speaks of the budget, so no clause on completeness is broken.
- **The later merge into main:** the same notes in the same order stand on both sides, so they merge as the same text. If the tag comes before twin 5, main holds one note more at the end, and main's text is kept. `KNOWN-LIMITATIONS.md` item 68 is another matter: the two sides will differ, and main's words must win.

## Topic 3, §2.2
I read both sides for all rows. All sixteen are right, and the count of eight differing rows is right. The block stands at the right layer (the session, which owns the wait and the plan), once. The canvas only answers that it fitted.

Harm possible on the branch and not on main:
- **D4:** a plan that asks for nothing while the over-budget flag stands leaves covering tiles not whole. `settledState` then cannot answer complete. No false sentence.
- **D8:** the extra plan's tiles are counted as any first-load plan's are. Item 98 describes that, and the form's pull request text names it.
- **D9:** `isTileWhole` in twin 2 makes a failed tile asked for again at each plan that covers it. The block adds one plan per fit that replaced a move, so there is no loop.
- **D11:** the fit is one-shot (`hasAutoFitRef`), so a refill gives at most one plan more, and no cycle.
- **D14:** confirmed. The setting is in main's `engine/src/stream.rs` and not in the branch's.

**Seam:** the producer (`pushTileBatch`) and the consumer (`ingestAndMaybeEstablishFrame`) were both read. P1 goes through the real canvas, and R6 through the app. `cameraFitted` has a product caller.

## Topic 4, C7 and item 68
**The walk.**
1. The reissue clears the plan state, while the earlier look's handle still reads as current.
2. That look ends Completed. The grid frame is already set, so every guard passes. The view then shown is planned under the new filter, and `hasPlanned` is true.
3. The new look's first batch fits the map. The block fires and gives the wait the fitted box.
4. The new look's end sees a pending change and says nothing complete. After the wait the fitted view is planned.

The claim is right.

**One wording fault, not blocking.** C7 and both proposed comments say that no complete sentence comes before that plan. Read strictly, that is too wide. The comment above it, which the form keeps, says that the status can read settled in that moment. If the old view's tiles all end inside the moment, a complete sentence can come before the new look's first batch. What the code guarantees is narrower: none comes between the fit and its plan. This needs timing inside one request round trip, so by `governance/AUTONOMY.md` §31 it does not block. Pairs A1 to A4 give exact words. None of these sentences is the human's.

| Clause of my words | Code |
|---|---|
| the fitted view is asked for by the block | `cameraFitted` true and `hasPlanned` true |
| between that fit and that plan nothing complete is sent | the block sets `pendingViewportChange` before the function's last `emitResidencyStatus()`; `settledState` then answers not-settled until `handleViewportChange` clears the flag at the plan |

**Item 68's title and text:** every clause is true. The words are complete at what an operator can see. Three small matters:
- "This was met once" would point at nothing once the sentence before it is far away (A5).
- The item's source comment also says that the next plan comes at a camera change. That clause becomes untrue and must be corrected with the others (A6).
- Two cases belong in that comment and not in the item: a Cancel pressed before the fit, and item 97's pause. Both need the same moment.

**A twin correcting an item none of the five is for:** right, because the twin makes it untrue. Twin 2's form does then have its pull request say something untrue. Its §9 step 6 has the body say "No twin answers a filter change made while the previous load is finishing (item 68);". The remedy is under "What goes to the advisor".

## Topic 5, §2.4
- **Items 7, 39, 61, 97, 98, 101, 102:** read; they stay true. Item 39's clause on a change of size after a fit also stays true, because the block does not set `lastQueriedRef`.
- **Item 64:** its shown words stay true. Its comment takes main's bracket.
- **Item 51,** which the form does not list, speaks of the refill after Colour by. It stays true: it says that the view moves to fit the first features that arrive.
- **Item 67:** stays true.
- **QUICKSTART** lines 54 to 85, the rows of the walkthrough on first load and fit (L1 to L6, AB4a, AC12) and the e2e README's export row: none is made untrue by this twin. In the README a search for the fit and for the status sentence found nothing.
- **Walkthrough row AC12** says that the map shows at most the first 10,000 rows until a pan or zoom. That looks out of date before this twin, as the drafter told the custodian. It is not this twin's.
- **Tag message and release notes** (the text the human approved as ADV-2026-12-21-01): read whole. No sentence speaks of this fault or of item 68. None is made untrue.

## Topic 6, §5
- **The app on both sides:** needed and enough. Item 7 of the ruling asks for the head. The ground's 12 attempts show that the driver can still see the fault there.
- **R0 to R7 before the build gates:** right.
- **Failure:** said for each count, 19 of 20 included. The requirement that both cases occur depends on timing, but its failure goes to the advisor, so it is safe.
- **macOS:** right under ADV-2026-12-22-16. The workflow with that job filters on paths this twin does not touch. The shell and governance workflows filter pull requests by path only, not by branch, so a pull request to `release/v0.2` starts them.
- **§0.1's table:** its counts and cell figures match the two reports, 10 and 6 drags included, but for two points: the Clear row's figures are not out of 25,600 (A8), and line 32 treats main's six waiting attempts as the same ones (A9). They are not; four are shared.

## Topic 7, §9 and the pull request's body
The order is right. The body is true, plain and complete. It hands the fifth twin what it needs: the larger window, the saved project's view, and the refill after Colour by. D11 says outright that twin 5's form must read that row.

## Topic 8, the human's three rules
Kept, and §2.5 says how for each. No operation or count changes. No control is touched. The block reads the camera and never writes it.

## Topic 9, the eight questions
1. **Yes.** The twin makes item 68's first half untrue, and item 10 of the ruling has the twin correct it.
2. **Yes,** comments only, with the words of A2 and A3: a false comment beside a changed guard misleads the next repair.
3. **Yes.** `applyView` marks the fit as done, so the third step proves what the test's name says; a plain reset would arm the fit.
4. **Yes.** Twin 2's body should say it as read and not run, because it is untrue once twin 4 merges.
5. **Yes.** It is a pointer to main's record, as with twins 1 and 2, and the branch's own two runs show the same.
6. **Yes.** Twelve attempts with the fault are enough to show the ground, since 20 are already on file.
7. **Yes.** Twin 5's author needs D11 before drafting, not after.
8. **Yes.** It is the practice of twins 1 and 2, and §2.2 is read again at that commit.

## Topic 10, v0.2.0
No word of the form says that it is tagged or released. The header and §8.14 say the opposite and block it on sight.

## Topic 11, posture
- (a) `docs/09`: changes nothing.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing. The same request is sent, at most one plan more per fit that replaced a move.
- (c) What the page may call, or `capabilities/`: changes nothing.

**Constitution:** ADR-006 class 1 is right. No protocol or MCP boundary is crossed (docs/02, docs/10). No performance claim is made (docs/08). The twin serves docs/01 principle 8. No ADR is missing.

## The pairs

**A1** — §1, C7 (NOT BLOCKING)
OLD
```
- **C7, on this branch only.** A filter is changed while the previous first load is just finishing, and that load's end plans the old view. When the new load's data then fits the map, the fitted view is asked for too, and no complete sentence comes before that plan. *Falsified by* P9.
```
NEW
```
- **C7, on this branch only.** A filter is changed while the previous first load is just finishing, and that load's end plans the old view. When the new load's data then fits the map, the fitted view is asked for too, and no complete sentence comes between that fit and that plan. *Falsified by* P9.
```

**A2** — §2.1, the first proposed comment (NOT BLOCKING)
OLD
```
> That plan sets `hasPlanned`, so the new look's own terminal plans nothing: the view its data then fits is asked for by the block in `ingestAndMaybeEstablishFrame` (the fit after a move), and no complete sentence comes before that plan.
```
NEW
```
> That plan sets `hasPlanned`, so the new look's own terminal plans nothing: the view its data then fits is asked for by the block in `ingestAndMaybeEstablishFrame` (the fit after a move), and no complete sentence comes between that fit and that plan.
```

**A3** — §2.1, the second proposed comment (NOT BLOCKING)
OLD
```
> is read as current and can plan the view shown then; when the new look's data then fits the map, the fitted view is asked for in its turn, and the first clause is not sent before that plan.
```
NEW
```
> is read as current and can plan the view shown then; when the new look's data then fits the map, the fitted view is asked for in its turn, and the first clause is not sent between that fit and that plan.
```

**A4** — §2.1, the clause table's last row (NOT BLOCKING)
OLD
```
| no complete sentence before that plan | `pendingViewportChange` is set in the block, and `settledState` answers no settled state while it stands |
```
NEW
```
| no complete sentence between that fit and that plan | `pendingViewportChange` is set in the block, and `settledState` answers no settled state while it stands |
```

**A5** — §2.4, item 68, the one changed sentence (NOT BLOCKING)
OLD
```
After that the paragraph stays, with one change: "This second effect was met once" becomes "This was met once".
```
NEW
```
After that the paragraph stays, with one change: "This second effect was met once" becomes "This effect of the grid was met once".
```

**A6** — §2.4, item 68's comment (NOT BLOCKING)
OLD
```
Its comment names this form and P9, and says which words are replaced and by whose ruling.
```
NEW
```
Its comment names this form and P9, and says which words are replaced and by whose ruling. Its clause that the next plan comes at a camera change is corrected: the next plan is the one the block asks for when the new look's data fits the map. The comment also names two cases that need the same moment and are not in the item (`governance/AUTONOMY.md` §31): a Cancel pressed before that fit, after which the fitted view waits for the next pan or zoom and the line says that filling stopped; and item 97's pause, in which the fitted view's plan can ask for nothing and the line does not say that all features are shown.
```

**A7** — §4.2, P9, step 2 (NOT BLOCKING)
OLD
```
2. a second reissue, with no filter, whose `viewportQuery` answer is held by a once-only promise with a stream name of its own (B);
```
NEW
```
2. a second reissue, with no filter, whose `viewportQuery` answer is held by a once-only promise with a stream name of its own (B); the test starts this reissue and does not await it before step 4, since the rig's own helper would wait for the held answer;
```

**A8** — §0.1, the table's Clear row (NOT BLOCKING)
OLD
```
| Clear, then a drag: 2 (c1, c2) | **0 of 2**; the line said that parts of the view are not drawn, to stay within the render budget | 22,080 and 15,128 | no, and it need not: the line is true |
```
NEW
```
| Clear, then a drag: 2 (c1, c2) | **0 of 2**; the line said that parts of the view are not drawn, to stay within the render budget | 22,080 of the 22,080 then in view, and 15,128 of 15,128 (not of 25,600) | no, and it need not: the line is true |
```

**A9** — §0.1, why the order does not matter (NOT BLOCKING)
OLD
```
- **Why the order does not matter to the repair.** The new code asks one question when the map fits itself: was a view planned since the filter was applied (`hasPlanned`), or is one waiting to be planned (`pendingViewportChange`)? In the attempts whose order held the first is true. In the others the second is, or the first. Both lead to the same wait and the same plan. On main the same 6-or-so attempts are the "waiting" ones, and all were filled.
```
NEW
```
- **Why the order does not matter to the repair.** The new code asks one question when the map fits itself: was a view planned since the filter was applied (`hasPlanned`), or is one waiting to be planned (`pendingViewportChange`)? In the attempts whose order held the first is true. In the others the second is, or the first. Both lead to the same wait and the same plan. On main six attempts were the "waiting" ones too, not the same six (g02, g03, g04, g06, g07 and g10, of which four are among the six above), and all were filled.
```

## What goes to the advisor
1. **Item 68:** whether the twin takes the correction and P9 (my answer: yes). The words are ruled after the build gates.
2. **Twin 2's pull request body:** its sentence on item 68 becomes untrue when twin 4 merges. Proposed there: twin 4 answers the first half of item 68, by reading and not run. If that pull request has merged first, twin 4's body says it.
3. **ADR-028's note** on this branch, byte for byte: a ruling is waited for (§2.3).
4. **The one merge of `release/v0.2` into main after the tag:** item 68 will differ on the two sides, and main's words must win. This deserves a line in that merge's own form.
5. **Twin 5's author** is told of D11 now.

## Files read
- The form and the eight questions, whole.
- In `D:/wt-data/twin4-1224/a`: the five rulings, approved-37, the diff of this twin on top of twins 1 and 2, and the list of later commits, whole; twin 2's diff, its lines 1 to 420 and from 537 on; twin 2's form by search.
- In `D:/wt/twin1-1224`: `candidateArmSession.ts` and `residencyStatus.ts` whole; the fit, `applyView`, `shownViewportBbox`, the reset and `pushTileBatch` in `WorkingCanvas.tsx`; `applyFilter` and the refill effect in `App.tsx`; ADR-028 lines 375 to 509 and its last note; `KNOWN-LIMITATIONS.md` items 7, 39, 42, 51, 61 to 70 and 97 to 103; the QUICKSTART, walkthrough and e2e README places named above; the path filters of the workflows.
- In `D:/wt/read-main-97125785`: the piece's form whole; `candidateArmSession.ts` and the engine by search; reports A1 and A2 whole; the draft of ADV-2026-12-21-01 and its approval; one line each of the piece's build gate and of its worker's report on the attempts.

## What I did not read
- Twin 3, which is on neither tree, as the form also says.
- `the-first-twins-form.md` and `twin-1-as-built.diff`: I give no reading of them. Twin 1's code was read on its branch.
- `piece-472.diff`: only searched. The product lines were compared through the piece's form and main's tree.
- The README, the walkthrough and the e2e README in full.
- The existing test files line by line; §4.3 makes no claim that they were walked.
- Hashes and byte counts: I run nothing, so none was recomputed.

## Departures
- My context was handed over once, in the middle of this gate. The findings from before it come from my own notes, and the main code places were read again after it.
- One search was aimed at a wrong path and answered that the path does not exist. I searched the right one next.

No call was refused.

---

*Filed by the custodian as it arrived, (18584 bytes, sha256 3b23b8a3047c7746f497d4ee8302f0e3f0eaaf12d7608be65f55866a61b7d3f0). The custodian's script finds each of the nine pairs once in the draft; seven places are changed by both gates. The draft is not committed as a form. The words of the comments and of item 68 are proposals and wait for the advisor.*
