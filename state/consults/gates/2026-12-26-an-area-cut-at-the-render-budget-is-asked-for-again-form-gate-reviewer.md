VERDICT: PASS WITH NOTES — an area cut at the render budget is asked for again, form gate, reviewer: blocking 4; corrections 15; facts right 9 of 10; orders right 20 of 24, an order missing 2, falsely complete 0, asks without end 0; tests that hold 11 of 11; mutations red as named 11 of 11; status sentences whose showing changes 7, of them the human's or approved by the human 7, untrue where newly shown 0, differences from section 2.5 2; posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: form.md against cf2a042b12f83ab0e0451447d1a0c2bc918fc54d and main at 93f455e856158e74e0cdda20e9d774d822be1b13

REPORT PATH: state/consults/gates/2026-12-26-an-area-cut-at-the-render-budget-is-asked-for-again-form-gate-reviewer.md

Every outcome below is a PREDICTION from reading, unless it is marked as from a run of record. form.md was read at sha256 a1fd6c337174f39a86869f3dc166590b6394050eca6185a9df1dd4caf97efe7a. "11" for the tests is T1 to T8, T10, F14 and the unit tests.

## What blocks

All four are one gap, repaired by words (R1 to R4). The design stands.

**The gap.** While the cut tile loads again, the map makes room by letting outside tiles go. One of those can hold a row that lies on the border and that the view's tile has already sent and given up as a duplicate. That row is then gone. The view's tile records the loss and is not complete, even after its clean end. At rest the line is the "some areas were not loaded" sentence. It is true there, and the next plan that covers the tile asks for it again.

The existing test `lost rows, B1` shows the mechanism. It was among the 61 green cases of the probe of record without the change, and green with it.

- **Correctness, C5 (R1).** As written, the complete sentence must stand. It does not in this case.
- **Correctness, section 2.4 (R2).** Orders 3, 5, 6 and 19, and 8, 11, 12 and 21 by reference, say "complete" with no exception.
- **Correctness, section 2.5 (R3).** The not-loaded sentence is listed for order 23 alone. Block-on-sight 8 would then stop a correct build.
- **Evidence, section 5, step b (R4).** The head must read complete. The run of record saw many tiles let go in one refill, so an honest head run can end on the other sentence, and the form gives no rule for reading it.

## Answers in order

**1. Section 0.** Facts 1 to 6 and 8 to 10 are right.
- Fact 7 is right but for one case. A tile outside the view whose every row comes again in the same batch frees nothing, so `planTileIngest` does not offer it. "Protected" there means by the last plan. The repair does not rest on this (R6).
- The searches for facts 2, 3, 6 and 7 found no further reader or writer:
  - `isTileCutShort` has one product reader, the canvas's return.
  - `setOverBudget` is called twice, at the ingest and at the plan.
  - `plannedUnderFlag` is set once and read once.
  - The mark is cleared only by `markTileComplete`, by the entry going, or by `clear`.

**2. Section 2.1, what else changes.**
- The second plan ends. It runs at most once in a call and does not call itself.
- The sum is read in the same synchronous call as the evictions, so no batch and no Cancel falls between.
- Cancel still leaves the flag and the mark. A new look drops both. Stop, session end and the baseline arm are not touched.
- One effect is not told apart in the form. With the flag down, main's one retry of a refused request can now run where the flag used to hold it back. C3 allows it.
- `plan.overBudget` is false at every plan I could construct, because no vertices come in at a plan. In order 13 it is the ingest that raises the flag. This is a remark, with no pair.

**3. The orders.**
- None is falsely complete, none asks without end, none asks at rest, and none fills after the last press.
- Right without a change: all but 3, 5, 6 and 19.
- Missing: order 25, the row lost with a tile let go, and order 26, two cut tiles in one view. In order 26 both are asked for once. If one is cut again, the budget line stands and is true.
- In orders 7 and 9 the budget line can stand over a tile that is whole. Section 2.6 point 1 names both, and the ruling leaves it.

**4. Section 4.1.**
- With a maximum of 40 and a fraction of 36, the sums of T1 to T8, T10 and F14 come out as the form says, and each mutation is red as named.
- T6 needs V left in flight from the first plan. Otherwise V has ended clean and empty and is not asked for at SV. That set-up cannot assert the line at rest (R11).
- T7's plan is not the first one of the open (R12).
- T5 needs one row of 40 vertices. The harness's row helper makes rings of 4, so it needs a small helper.
- T8's and T10's red on the base is only T1's red again: T is not asked for at S. It is no evidence for their own claims. Those are shown at the head by their mutations alone, and the records should say so.
- Claims and tests: C2 has T2 and T3's first half, C3 has T5, C4 has T4. C5's lost row has none: T11 (R13). It fits the test file's ceiling.
- T9 is named in none of the papers I read. I found no claim of section 1 that lost its test, C5's lost row apart.

**5. Section 4.2.**
- F7 holds 8 against 17.1, so the failed-load sentence is right. The probe of record received that sentence.
- K4: three requests, then complete, and no over-budget event. Right.
- F14 keeps the guard of M8, and T10 keeps the guard of KD.
- No other test should turn red. In the probe of record, F7 and K4 alone were red in the five files.
- `WorkingCanvas.wiring.test.tsx` also replaces `limits`, but keeps the real module and changes only `checkPickCeiling`. The App tests replace the canvas.

**6. Section 5.**
- Base and head are judged by the same rule of validity.
- The form does not say what tells the band from an unrepaired fault. It is the printed sum at the last plan: at or above 1,800,000 with the tile whole is the band; below it, with the flag up, is the fault (R15).
- Stop 3 counts by move, but a drag can hold several plans, each of which may ask (R14).

**7. Sections 2.2 and 2.8.**
- The new comment of the constant is true, clause by clause: two readers, two sums, strictly below for one and at or above for the other, and all resident tiles never hold less than the protected ones.
- One place is missing from the table: the doc of `currentViewportTileKeysRef` (R7).
- The four titles in the ADR note match ADR-028's headings.
- One clause of the note is too narrow. A plan that begins with the latch up and lowers it also asks without headroom. "Left" lacks the lost row (R10). The clauses of R10 against the code:
  - The first `onCameraChange` tests headroom only while the flag is up.
  - `setOverBudget(false)` drains the queue, and the second `onCameraChange` runs with the flag down, so neither tests headroom.
  - The lost row is as `evictTile` records it.
- The ADR note is a proposal that the advisor fences later, so R10 does not block.
- ADR-028: I found no further passage that becomes untrue beyond the notes named.
- `KNOWN-LIMITATIONS.md`: items 7, 68, 107, 110 and 113 stay true, and so do the two passages on a refused tile that name the budget.
- Walkthrough rows K3, K7, L1, L6, M7 and AK1 stay true. "No edit" is right.

**8. Section 7.** The rows add up to 636 lines estimated and 899 at the ceilings. The one stop is 850. The figures 121 and 53 are right. T11 adds about 45 lines, inside the test file's ceiling of 560.

**9. Section 9.**
- Gate line G is right in substance. The covering form does not carry it yet, as this form says.
- The row of pull request 502 names eb4491574. I read it at cf2a042b1 and the row holds there, order 12 too. Naming that commit is worth a word; see the script output for why there is no pair.
- The row of pull request 500 holds. That change is in main's history.

**10. Posture.**
- (a) `docs/09_Security_and_Privacy.md`: changes nothing. No socket, grant, filter text or data leaving the machine is touched.
- (b) ADR-019 and ADR-020: changes nothing. The same command makes the same kind of ticket, and the origin check is not touched. ADR-019 is still Proposed and "binds nothing until accepted".
- (c) `frontends/shell/src-tauri/capabilities/default.json`: changes nothing. No new command and no new permission.

## The two columns

Read whole from `residencyStatus.ts` at cf2a042b1. `${...}` is the file's own.

| # | Sentence | Worded by, from its comment or the filed record | No longer shown | Shown newly or sooner; true there? |
|---|---|---|---|---|
| 1 | `${status.residentFeatureCount} of ${status.datasetRowCount} features rendered — declared ceiling reached (MAX_RESIDENT_VERTICES)` | not marked | no change | no change |
| 2 | "Filling has finished for this view, but part of this view failed to load; pan or zoom to retry." | approved by the human, one phrase the human's | nowhere | order 17; true |
| 3 | "Filling has finished for this view — some areas were not loaded; pan or zoom to load them." | ruled by the human, entry 45 | nowhere | orders 23 and 25, and where the bounds on tiles leave one out; true |
| 4 | `Showing all features in view. ${status.residentFeatureCount} features loaded, including any outside the view.` | the advisor, in the human's approved message | nowhere | at rest after a refill with no row lost; true |
| 5 | `Showing ${status.residentFeatureCount} of ~${status.viewportTotal} features — areas farthest from view are not drawn, to stay within the render budget. Pan or zoom in to see them.` | decision 24 | never shown today | no change |
| 6 | `Showing ${status.residentFeatureCount} features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail.` | the advisor, same message | after a plan below the fraction | nowhere |
| 7 | " Filling is paused until the next pan or zoom." | approved by the human | the same | nowhere |
| 8 | " Filling has finished for this view — the render budget is full; pan or zoom to see other areas." | the human | the same | nowhere |
| 9 | `Filling stopped — showing ${residentFeatureCount} features already loaded; the rest of this view was not loaded.` | approved by the human | nowhere | a Cancel pressed while the new load runs; true |
| 10 | `Tile filling stopped — showing ${residentFeatureCount} features already loaded; this view's first data load is still running and Cancel does not stop it.` | the human's trim | no change | no change |
| 11 | "The map couldn’t load data from this file. Reopen the file to try again." | the human | no change | no change |
| 12 | "The map couldn’t load data for this view. Pan or zoom to try again." | the human | no change | no change |
| 13 | "The map couldn’t load data from this file. To try again, open another file or project, then open this project again." | first sentence the human's, second the advisor's | no change | no change |

**Differences from section 2.5:** two. Row 3 lacks order 25 and the bounds (R3). Row 9 is called unchanged (R8). In who worded each, there is no difference. The form leaves out rows 1, 5 and 10 to 13, which do not change.

## The pairs

None of these sentences is the human's own wording. R8 and R3 change only the "where shown" cells of the table that goes to the human's list. R13 is a missing test and R15 a rule for reading the run; the other non-blocking pairs are documentation. All are to be in the form before it is committed.

**R1** BLOCKING, line 56, section 1, C5
OLD
```
- **C5.** After C1, where every tile of the view ends clean and none is cut again, the complete sentence stands with no further move, unless a plan raised the flag in between. *False if* the budget line stands there.
```
NEW
```
- **C5.** After C1, where every tile of the view ends clean, none is cut again, and none loses a row because the map let go the tile that held it, the complete sentence stands with no further move, unless a plan raised the flag in between or a tile of the view was left out by the bounds on tiles. Where a row was lost that way, the line says that some areas were not loaded, and the next plan that covers that tile asks for it again, within the bounds of C1. *False if* the budget line stands in either case with no such plan, or the complete sentence stands while a delivered row of the view is not held.
```
**R2** BLOCKING, line 163, section 2.4, after order 24
OLD
```
| 24 | The same view planned again at the cut | nothing | budget line | yes |
```
NEW
```
| 24 | The same view planned again at the cut | nothing | budget line | yes |
| 25 | As any order that ends complete, but the map lets go a tile that held a row shared with a tile of the view, after that tile's new load sent the row | as there | "... some areas were not loaded ...", not complete | yes; the next plan that covers the tile asks for it again |
| 26 | Two cut tiles in one view, then a plan below | both, once each | one cut again: budget line. Both end clean: complete | yes |
```
**R3** BLOCKING, line 177, section 2.5, the row of the not-loaded sentence
OLD
```
| "Filling has finished for this view - some areas were not loaded; pan or zoom to load them." | approved by the human | nowhere | order 23 |
```
NEW
```
| "Filling has finished for this view - some areas were not loaded; pan or zoom to load them." | approved by the human | nowhere | orders 23 and 25, and where the bounds on tiles leave a tile of the view out |
```
**R4** BLOCKING, line 287, section 5, step b
OLD
```
| b | nothing asked at any notch; budget line; white at the last notch in at least one try | at the first notch with a sum below 1,800,000, probably b1, the chosen tile is asked for once and the waiting ones start; the chosen tile is whole; not white at b6; complete |
```
NEW
```
| b | nothing asked at any notch; budget line; white at the last notch in at least one try | at the first notch with a sum below 1,800,000, probably b1, the chosen tile is asked for once and the waiting ones start; the chosen tile is whole; not white at b6; complete, or, where `evictedTileKeys` names a tile let go, the sentence that some areas were not loaded (order 25): it is right when the next notch asks again for the tile that lost the row, once |
```
**R5** NOT BLOCKING, line 292, section 5, step f
OLD
```
| f | void: b lets nothing go | asked, whole, complete |
```
NEW
```
| f | void: b lets nothing go | asked, whole, complete; or the sentence of order 25, judged as in b by one small pan more |
```
**R6** NOT BLOCKING, line 30, section 0, fact 7
OLD
```
7. At an ingest all tiles that are not protected are let go before anything is cut. So right after a cut everything held is protected.
```
NEW
```
7. At an ingest every tile that the last plan does not protect is let go before anything is cut, except a tile that holds only rows the batch brings again: letting it go makes no room. So right after a cut everything held is protected, that case apart.
```
**R7** NOT BLOCKING, line 106, section 2.2, row of `protectionSetFor`
OLD
```
| Canvas, doc of `protectionSetFor` | the set now also feeds the sum |
```
NEW
```
| Canvas, doc of `protectionSetFor` | the set now also feeds the sum |
| Canvas, doc of `currentViewportTileKeysRef` | it says that this set reaches protection "WITHOUT also reaching the" check, and that the latch reads the membership, "not this ref". New: the question whether a tile is cut still never reads it; the sum does |
```
**R8** NOT BLOCKING, line 178, section 2.5, the row of the stopped sentence
OLD
```
| "Filling stopped - showing N features already loaded; the rest of this view was not loaded." | approved by the human | unchanged | unchanged |
```
NEW
```
| "Filling stopped - showing N features already loaded; the rest of this view was not loaded." | approved by the human | nowhere | also at a Cancel pressed while the new load runs |
```
**R9** NOT BLOCKING, line 187, section 2.6, point 5
OLD
```
5. **A feature on a boundary** whose owning tile is let go can leave the view until the next move. It exists today and may happen somewhat more often.
```
NEW
```
5. **A feature on a boundary** whose owning tile is let go can leave the view until the next move. The line then says that some areas were not loaded (order 25). It exists today and may happen somewhat more often.
```
**R10** NOT BLOCKING, line 198, section 2.8, the note for ADR-028
OLD
```
> **Note (date): what the over-budget latch counts.** *Context:* a run on main showed a cut tile that a zoom in, a small pan and a zoom out and in did not bring back. Amendment 3's first reopen condition is met. *Decision:* a tile cut at the budget, in view, raises the latch at a plan only while the tiles that plan protects hold at least the declared fraction of the ceiling (`HEADROOM_REFETCH_FRACTION`). A cut at an ingest raises it as before. Protection, cover and planning are unchanged. *Read with this note, and narrowed by it, each named by its title:* "the 2026-09-09 exception is closed on both paths", "a row lost with its owner keeps a tile incomplete, and is not counted as the render budget" and "a tile whose stream failed stays incomplete until one ends clean, and stopping its new stream is not counted as the render budget", in what each says the latch counts; and "a tile stopped by a Cancel is asked for again by a plan that covers it, and is not counted as the render budget", in that the latch still counts a cut tile through a Cancel, and in what it leaves: that such a tile makes each plan whose view holds it set the latch, also for a view that needs less. *What that last note left out:* its clause "without headroom nothing new is asked for" holds only where the latch is up when the plan begins, since a plan that begins with the latch down can ask for up to three tiles without headroom and set the latch at its end. *Consequences:* the exits Amendment 3 names in consequence 1 hold again, within what is left. By its consequence 5 a later comparison of arms declares this change. ADR-006 class 1; no wire change; no performance claim. Left: the first look's protection, a feature larger than the room, and a plan that asks for the tile and raises the latch in the same run. *Reopen if* a plan whose protected tiles hold less than the fraction leaves a cut tile of its view neither loading, waiting, asked for nor refused, though the bounds on tiles did not leave it out, or raises the latch for it; or if a run meets a budget sentence over a view that is whole.
```
NEW
```
> **Note (date): what the over-budget latch counts.** *Context:* a run on main showed a cut tile that a zoom in, a small pan and a zoom out and in did not bring back. Amendment 3's first reopen condition is met. *Decision:* a tile cut at the budget, in view, raises the latch at a plan only while the tiles that plan protects hold at least the declared fraction of the ceiling (`HEADROOM_REFETCH_FRACTION`). A cut at an ingest raises it as before. Protection, cover and planning are unchanged. *Read with this note, and narrowed by it, each named by its title:* "the 2026-09-09 exception is closed on both paths", "a row lost with its owner keeps a tile incomplete, and is not counted as the render budget" and "a tile whose stream failed stays incomplete until one ends clean, and stopping its new stream is not counted as the render budget", in what each says the latch counts; and "a tile stopped by a Cancel is asked for again by a plan that covers it, and is not counted as the render budget", in that the latch still counts a cut tile through a Cancel, and in what it leaves: that such a tile makes each plan whose view holds it set the latch, also for a view that needs less. *What that last note left out:* its clause "without headroom nothing new is asked for" holds only where the latch is up when the plan begins and stays up. A plan that begins with the latch down can ask for up to three tiles without headroom and set the latch at its end, and a plan that lowers the latch then asks without that test. *Consequences:* the exits Amendment 3 names in consequence 1 hold again, within what is left. By its consequence 5 a later comparison of arms declares this change. ADR-006 class 1; no wire change; no performance claim. Left: the first look's protection, a feature larger than the room, a row lost because the tile that held it was let go during the new load (the note on a row lost with its owner says what the line and the next plan then do), and a plan that asks for the tile and raises the latch in the same run. *Reopen if* a plan whose protected tiles hold less than the fraction leaves a cut tile of its view neither loading, waiting, asked for nor refused, though the bounds on tiles did not leave it out, or raises the latch for it; or if a run meets a budget sentence over a view that is whole.
```
**R11** NOT BLOCKING, line 227, section 4.1, T6
OLD
```
| T6 | the cut; move to SV, V sends 5 rows (A let go, 36 held), complete; return to S; T ends clean | T asked once at the return; no over-budget event from then on; complete, with no further move | red: stale line | the sum over all tiles held (36) |
```
NEW
```
| T6 | the cut, with V left in flight from the first plan, so that this set-up does not assert the line at rest; move to SV, V sends 5 rows (A let go, 36 held), complete; return to S; T ends clean | T asked once at the return; no over-budget event from then on; complete, with no further move | red: stale line | the sum over all tiles held (36) |
```
**R12** NOT BLOCKING, line 228, section 4.1, T7
OLD
```
| T7 | A whole with 7 rows (28); first plan over six tiles; T sends 4 rows, 2 admitted, cut, while others wait; the rest end clean and empty; paused ending. Move to a view over T, V, 8:8, 8:9 (sum 12). The set-up asserts that one of these had no request | each tile of the view has been asked for; complete | red | `hasHeadroom` counts protected tiles only, with the old return: red by the sentence |
```
NEW
```
| T7 | A whole with 7 rows (28); a plan over six tiles, as in the failed-tile file's `upToSix`; T sends 4 rows, 2 admitted, cut, while others wait; the rest end clean and empty; paused ending. Move to a view over T, V, 8:8, 8:9 (sum 12). The set-up asserts that one of these had no request | each tile of the view has been asked for; complete | red | `hasHeadroom` counts protected tiles only, with the old return: red by the sentence |
```
**R13** NOT BLOCKING, line 231, section 4.1, after F14
OLD
```
| F14, in the failed-tile file | T and V in flight; T is cut; V fails; no move | the budget line stands | green | the failure test placed before the flag's in the status |
```
NEW
```
| F14, in the failed-tile file | T and V in flight; T is cut; V fails; no move | the budget line stands | green | the failure test placed before the flag's in the status |
| T11 | the cut, where one of A's 6 rows is a row 2 that T sends too: T sends row 2 and t1 to t5, 3 of the five admitted. Move to S; T sends row 2 and t1 to t3, then t4 and t5 (A let go), ends clean. Then one small move; T sends all six rows, ends clean | after the first end: "... some areas were not loaded ...", no budget line, not complete. After the move: T asked once more, row 2 held, complete | red: T not asked at S | `evictTile` records no lost row: red at the first sentence |
```
**R14** NOT BLOCKING, line 301, section 5, stop 3
OLD
```
3. The head asks at rest, or twice for one tile in one move, the retry of C3 apart.
```
NEW
```
3. The head asks at rest, or twice for one tile in one plan (a drag can hold several plans), the retry of C3 apart.
```
**R15** NOT BLOCKING, line 302, section 5, stop 4
OLD
```
4. The budget line at rest over a view that is whole: the band is met, item 3 reopens.
```
NEW
```
4. The budget line at rest over a view that is whole: the band is met, item 3 reopens. That reading needs the last plan's printed sum at or above 1,800,000. Below it the band is not the cause: the repair has failed, and the run stops as in 2.
```

**The check of the pairs.** Script `D:/wt-data/cutarea-fgate-1226/r/pairs.mjs`, pairs as text in `D:/wt-data/cutarea-fgate-1226/r/pairs.txt` (sha256 66618b154dbe01014f41f9b1e77244c8e8a87df192141c26941acd75e58ffd33). Its lines for R1 to R15 all read "times 1 ... cells same ok", at lines 56, 163, 177, 287, 292, 30, 106, 178, 187, 198, 227, 228, 231, 301 and 302. Its last two lines:
```
R16 line 350 times 1 old-sha 6732d4322e8e cells same FAIL
pairs 16, blocking 4, failed 1, form lines 375, bytes of text 13472
```
R16 would have added cf2a042b1 to section 9's row of pull request 502. As I read the script, it failed on its test for plain characters, because the old line itself holds a section sign. I did not edit or rerun the script, and I do not submit R16.

## For the advisor

1. A row lost while the cut tile loads again gives the not-loaded sentence, true, until the next move. I take it as covered by the ADR-028 note on a row lost with its owner, and as no fault of this piece.
2. Section 2.5 goes to the human's list. It should go with R3 and R8 in it.

## Files

**Read whole:** form.md; at cf2a042b1 `candidateArmSession.ts` and `residencyStatus.ts`; on main `tileIngest.ts`, `limits.ts`, `candidateArmSession.failedTile.test.tsx`, the run of record, the probe's report, ADV-2026-12-26-33, -45 and -46.

**Read in part:** `WorkingCanvas.tsx`, `tileResidentSet.ts`, `tileViewportStreamManager.ts`, `renderTrace.ts`, the lost-rows, first-look-place, wiring and canvas tests; ADR-028 (Amendments 3 and 4 and the notes); `KNOWN-LIMITATIONS.md` and the walkthrough by search and by the rows named; docs/09, ADR-019, ADR-020, `capabilities/default.json`; the covering form, the two forms with the old titles, ADR-006 and ADR-010 by search.

**Not read:** `governance/AUTONOMY.md` sections 21 and 31 and the preregistration template at their source; the source of section 2.5's column on who worded each sentence (I used the file's comments); the diff of pull request 500 itself. For the three rules of section 2.7 I confirmed by search only that the second stands in the filed directive of 2026-12-17.

## Departures

- Two early commands held a `cd`, against the brief. Neither changed anything.
- Several reads printed more than about 200 lines. One output was saved by the tool; I did not open the copy and asked again in smaller parts.
- I wrote two files, both in `r`. Nothing else was changed, built, run or started.

No call was refused.

---

**Filed by the custodian as the reviewer gave it, unchanged.**
