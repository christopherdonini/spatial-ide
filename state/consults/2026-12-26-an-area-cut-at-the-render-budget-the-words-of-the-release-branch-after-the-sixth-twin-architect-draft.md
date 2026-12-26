DRAFT: words of release/v0.2 on an area cut at the render budget and on two cases after a Cancel, for the documents after the sixth twin: texts 5; words changed in the base texts of item 118 19; the clause on the map's own fit true yes; clauses 55, each with a symbol or the run no (49 yes; 6 rest on a ruling or on the document itself: rows 19, 39, 48, 50, 51, 53); clauses resting on a symbol the twin changes 23 (9 on code, 14 on a comment alone); other items untrue beside them 0; for the human 0

Reviewed: release/v0.2 @ 6e7ac25eef387e93a68d60b56e4b2f43a6f565ec, by reading; nothing was run. The places are those of the preview.

## 1. KNOWN-LIMITATIONS.md, items 117 and 118

**Place:** after the source comment of item 116, now the last line of the file: one empty line, then this.

````
<!-- A line at column 0, so that item 117 starts its own list and renders as 117 (as for item 42, PR #215 gate 1, D-2). -->
117. **When the render budget cuts an area of the map short, that area can stay unfilled for as long as any of it is in view, even after you zoom in as the status line advises.**
    When the map reaches its render budget and cannot make enough room by letting go of what lies outside the view, it takes only part of the area that is arriving. The status line then says *"Showing `<N>` features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail."*, at times followed by a sentence on filling. If you then zoom in or pan while any of that area is still in view, the map can go on asking for nothing new, even where the view you then see would fit within the budget. That area, and any other part of the view that is missing, then stays unfilled, and you can end up looking at an empty map. What can fill it is to move the map until none of that area is in view, to stop there for a moment, and then to move back. The area can reach further than the gap you see, so move well away from it. One try may not be enough, and the view in between can lack parts too (item 97). When the area has come back whole, the status line can go on naming the render budget until the next pan or zoom. A view that itself needs more than the render budget shows the same line; that is the limit of item 7 and not this fault.
    *Found 2026-12-26 in a run of the app built from `main`, in three tries of three, all on the same area of one test file. By reading, the code of v0.2.0 can do the same; the app was not run for this on v0.2.0.*
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in ____ on the architect's draft; that this release says the fault is by the human's approved ADV-2026-12-17-05 (item 2) and ADV-2026-12-26-33 (items 10 and 11). Where the code of release/v0.2 does this, by symbol, read at 6e7ac25e, an area being a tile, in frontends/shell/src: ingestTileBatch in canvas/tileIngest.ts lets go of tiles outside the view (planTileEviction in canvas/tileResidentSet.ts) and, where that is not enough, takes the first rows of the batch (trimBatchToVertexBudget); addBatch marks the tile as cut short. ingestAndMaybeEstablishFrame in residency/candidateArmSession.ts sets the manager's budget flag, and each later plan (handleViewportChange) sets it again while a tile so marked is in view (applyTileViewportContext and anyPartialInView in canvas/WorkingCanvas.tsx, isTileCutShort). While the flag stands and what the map holds fills nine tenths of the budget or more (hasHeadroom), onCameraChange in streaming/tileViewportStreamManager.ts asks for no missing tile; drainQueueIfRoom starts no waiting tile while the flag stands. The line is emitResidencyStatus with residencyStatusText in residency/residencyStatus.ts. A plan with no such tile in view puts the flag down, so the plan after it asks again. At the end of that plan the old mark sets the flag again; when the tile then ends clean, onTerminal takes the mark away (markTileComplete) and does not judge the flag again, so the line stays until the next plan. One try may not be enough for two reasons. A plan starts at most three missing tiles (MAX_IN_FLIGHT_TILE_STREAMS): a cut tile that is not among them waits behind them, the old mark sets the flag, and it is not started until the area has left the view again. And rows the map already holds are counted again when they arrive (item 98), so the tile can be cut again on the return. By the same count a cut on this branch can leave room: addBatch drops the rows already held after they were counted, what the map holds can then be under nine tenths of the budget, and the next zoom can ask for the area; so the fault may not follow every cut. The run was on main and not on this branch: state/consults/2026-12-26-an-area-cut-at-the-render-budget-then-a-zoom-in-tester-report.md, on main. -->

<!-- A line at column 0, so that item 118 starts its own list and renders as 118 (as for item 42, PR #215 gate 1, D-2). -->
118. **Cancel pressed just as the map moves may not stop the loading, and after a Cancel during a file's first load the view can stay unfilled when you move the map.**
    If you press **Cancel** in the Filter section while the map is still moving, or in the instant after it has moved, the map can still ask for areas of the view it then shows. The same can happen just after new data has made the map fit itself, if you had moved the map while that data was loading. The **Cancel** button then comes back; press it again to stop them.
    If you press **Cancel** while an opened file's first load is still running, and then move the map before that load has ended, the view can stay unfilled when it ends. Once it has ended, move the map again to fill the view, as far as the render budget lets it.
    *Found by reading the code of v0.2.0; the app was not run for this.*
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in ____ on the architect's draft; ordered in ADV-2026-12-26-34 (items 2 to 4), by the human's approved ADV-2026-12-17-05 (item 2). Where the code of release/v0.2 does this, by symbol, read at 6e7ac25e, in frontends/shell/src, and in residency/candidateArmSession.ts unless another file is named. A Cancel as the map moves: each move is reported (reportViewport in canvas/WorkingCanvas.tsx) and starts a short wait, after which handleViewportChange plans the view. Cancel calls relinquishFill, which does not call cancelViewportDebounce, so a wait that runs is not dropped, and a map that still moves starts another. The plan asks for tiles only if a tile frame exists when the wait ends. A map made larger is reported in the same way (onResize, viewportAfterResize in canvas/viewportBbox.ts), so a Cancel just after that does not stop it either. The fit: fitToExtent does not report it, but ingestAndMaybeEstablishFrame gives the fitted view to the same wait when a move was planned (hasPlanned) or is waiting (pendingViewportChange). An earlier load that ends inside the new load's own requests (item 68) can plan a view with no move, and the fit then waits too. The button follows syncScanLiveness. A Cancel during the first load: while no tile frame exists relinquishFill leaves that load running, and onCameraChange in streaming/tileViewportStreamManager.ts plans nothing for a move whose wait ends then. When the load ends, issueUntiledQuery's onTerminal sets the frame and plans nothing after a Cancel (relinquishClearPending). A move whose wait ends after the load is planned, so the view then fills. One more move may not fill the view where the first load itself passed the render budget (the move after it can: item 97), where the view needs more tiles than the map can ask for at once, or where the file's tile requests are refused (item 101); where the load brought no feature with a geometry no frame is set, and no move asks for anything. The advisor reads this item again when release/v0.2 is merged into main (ADV-2026-12-26-34, item 4). -->
````

**Two choices in item 117**
- **Apply is left out.** It empties the map and fits it to the data, so it does not bring the user back to the area. It also replaces the filter cards, and an empty box applies no filter. Saying that safely took item 115 four sentences. Leaving and returning is the way out that the run showed.
- **Two sentences are new against the earlier draft: "The area can reach further…" and "One try may not be enough…".** Without them a user moves only the gap out of view, sees nothing change, and thinks the advice is wrong.

**Item 118: the 19 words changed (5 out, 14 in)**

| Change | Why |
|---|---|
| "In v0.2.0." out, twice (4 words) | Place, not truth. It marks a paragraph under a line of the first part; this whole section is on v0.2.0 |
| "Once it has ended," in (4) | A second move made before the load ends is again not planned (`onCameraChange` answers `no-frame`) |
| "it" becomes "the view" (1 out, 2 in) | "it" would now point at the load |
| "as far as the render budget lets it" in (8) | Where the first load passed the budget, the next move asks for nothing. Item 110 has the same words |

Case A is unchanged but for the lead-in.

**The clause on the map's own fit: true.** The order of calls:
1. A new load arms the fit: `reissueUnrestricted` calls `resetFitForNewGeneration`. At an open the canvas is new.
2. The user moves the map: `reportViewport`, then `onViewportChanged`, sets `pendingViewportChange`. If the wait ends and a frame exists, `handleViewportChange` sets `hasPlanned`.
3. The first rows with an extent arrive: `pushTileBatch` calls `fitToExtent` unreported and answers `cameraFitted`.
4. `ingestAndMaybeEstablishFrame` sees `cameraFitted` with `hasPlanned` or `pendingViewportChange`, and gives the shown box to `debounced`.
5. The user presses Cancel: `relinquishFill` stops the tiles and the look, but not `debounced`.
6. The wait ends: `handleViewportChange` plans the fitted view if a frame exists, and `syncScanLiveness` brings the button back.

The "if" is needed: with no move, both flags are false and no wait starts. The one exception is timing inside a request round trip (item 68), so it stands in the comment.

**Case B, "Move the map again to fill it": it does not hold in every order.** It fails when the second move comes before the load ends, and when the first load passed the budget. Both are now in the text. The rarer orders are in the comment.

## 2. KNOWN-LIMITATIONS.md, under item 7

**Place:** after the source comment of item 7, one empty line, then these two lines, then one empty line before item 8. (The preview has two empty lines there; the twin's form leaves one.)

````
   **In v0.2.0.** An area that the render budget has cut short can stay unfilled after you zoom in, for as long as any of it is in view (item 117).
   <!-- The words on an area cut short are the advisor's, ruled in ____, not the human's; item 117's comment says where the code does this. -->
````

## 3. QUICKSTART.md, section 3

**Place:** these three lines replace the line that holds the marked place, after "These are declared limits, not glitches".

````
(`KNOWN-LIMITATIONS.md`, item 7). There are faults as well, and this is one you can meet here: an
area that the render budget has cut short can stay unfilled after you zoom in, for as long as any
of it is in view (item 117, which also says what can fill it).
````

## 4. MANUAL-WALKTHROUGH.md, row K3

**Place:** the end of the expected outcome, after "rather than silently resolved either way." and one space, before the closing " |".

````
**[NOTED, from a script's run on `main` and by reading the code of the release's branch; not sighted in a sitting.]** The text can instead go on naming the render budget, and the view stay unfilled, for as long as an area that the render budget has cut short is in view (`KNOWN-LIMITATIONS.md`, item 117).
````

## 5. Items 97, 98 and 107

None is untrue beside items 117 and 118, so no pair is given. All three are the advisor's words.
- **97: true.** It says that over budget, with nine tenths or more held, a move asks for nothing. That is item 117's state. Its "next pan or zoom" comes after the pause has ended, which item 117's way out brings about.
- **98: true, narrow.** "a pan or a zoom can leave new parts of the map unfilled (item 97)" sends the reader to the lesser case. Item 97's first sentence does cover it.
- **107: true, narrow.** Its last sentence says that the line can stay while the area is in view, and points to item 98.

## 6. Clause table

All are true at the tip. "Twin": *code* = a statement changes in `relinquishFill`; *comment* = the row rests on `isTileCutShort`, whose comment alone changes. No clause becomes untrue by the twin.

**Item 117**

| # | Clause | Shown by | Twin |
|---|---|---|---|
| 1 | title | `onCameraChange`, `applyTileViewportContext`, `anyPartialInView`; run, steps b1 to b6 | comment |
| 2 | not enough room outside the view, takes part | `planTileEviction`, `trimBatchToVertexBudget` in `ingestTileBatch` | no |
| 3 | the line then shows | `ingestAndMaybeEstablishFrame`, `emitResidencyStatus`, `residencyStatusText` | no |
| 4 | at times a sentence on filling | `fillActivity`, `STALLED_SUFFIX`, `SETTLED_PARTIAL_SUFFIX` | no |
| 5 | zoom or pan with it in view, nothing new asked | skip in `onCameraChange`; `drainQueueIfRoom`; run b, c1 | comment |
| 6 | even where the view would fit | `hasHeadroom` reads the total held, not the view; in the run the total with the area whole was well under the budget | no |
| 7 | other missing parts too | the skip covers every candidate; the queue waits | no |
| 8 | an empty map ("can") | run, b6 | no |
| 9 | out of view, then back, "can" fill | `setOverBudget(false)` in `handleViewportChange`; `isTileWhole` false for a cut tile; run c2, 3 of 3 | comment |
| 10 | stop for a moment | `debounce`: a move back inside the wait replaces it, so no plan sees the area gone | no |
| 11 | reaches further than the gap | `addBatch` keeps the first rows, drawn; run, step a | no |
| 12 | one try may not be enough | `MAX_IN_FLIGHT_TILE_STREAMS`, the latch at the plan's end; `ingestTileBatch` counts held rows | comment |
| 13 | the view between can lack parts | order in `handleViewportChange`: asks, then clears the flag | no |
| 14 | line stays over a whole area | `onTerminal`, `markTileComplete`; run, two of three | comment |
| 15 | until the next pan or zoom | `applyTileViewportContext` judges again at each plan | comment |
| 16 | a view over the budget shows the same line | `ingestTileBatch`, `emitResidencyStatus` | no |
| 17 | date, `main`, three of three, one area, one file | the run's report | no |
| 18 | v0.2.0's code can do the same; not run | rows 1, 5 and 9 | comment |

**Its comment**

| # | Clause | Shown by | Twin |
|---|---|---|---|
| 19 | whose words, by which rulings | ADV-2026-12-26-33, items 10 and 11 | no |
| 20 | evict, trim, mark | `ingestTileBatch`, `planTileEviction`, `addBatch` | no |
| 21 | flag set, and set again at each plan | `ingestAndMaybeEstablishFrame`, `handleViewportChange` | comment |
| 22 | no missing tile asked, no waiting tile started | `onCameraChange`, `hasHeadroom`, `drainQueueIfRoom` | no |
| 23 | the line's source | `emitResidencyStatus`, `residencyStatusText` | no |
| 24 | a plan without the tile puts the flag down | `applyTileViewportContext`, `setOverBudget` | comment |
| 25 | old mark sets it again; the end does not judge it | `handleViewportChange`, `onTerminal` | comment |
| 26 | waits behind three others | `onCameraChange`, `drainQueueIfRoom` | comment |
| 27 | cut again on the return | `ingestTileBatch` counts the whole batch | no |
| 28 | a cut can leave room; not every cut | `addBatch` drops held rows after the trim; `hasHeadroom` | no |
| 29 | the run, on main, not on the branch | the run's report | no |

**Item 118**

| # | Clause | Shown by | Twin |
|---|---|---|---|
| 30 | title | rows 31, 32 and 35 | code |
| 31 | pressed while moving or just after | `onViewStateChange`, `reportViewport`, `debounced`; `relinquishFill` has no `cancelViewportDebounce` | code |
| 32 | just after a fit, if moved while loading | the six steps in part 1 | code |
| 33 | the button comes back | `syncScanLiveness` in `relinquishFill` and at the plan; `isScanInFlight` in `FilterPanel` | code |
| 34 | press again to stop them | `relinquishFill`, `relinquishOutstanding`; the button returns only after a plan, so the wait is over | code |
| 35 | first load, then a move, view unfilled | `no-frame` in `onCameraChange`; term (vii) in `issueUntiledQuery`'s `onTerminal` | code |
| 36 | once ended, a move fills | `establishFrameFromExtent`, then `handleViewportChange` | no |
| 37 | as far as the budget lets it | `hasHeadroom`, `onCameraChange` | no |
| 38 | found by reading, not run | rows 31 to 36 | no |

**Its comment**

| # | Clause | Shown by | Twin |
|---|---|---|---|
| 39 | whose words, by which rulings | ADV-2026-12-26-34, items 2 to 4 | no |
| 40 | the wait is not dropped | `relinquishFill` | code |
| 41 | only if a frame exists | `onCameraChange` | no |
| 42 | a larger map | `onResize`, `viewportAfterResize` | no |
| 43 | the fit takes the same wait | `fitToExtent`, `ingestAndMaybeEstablishFrame` | code |
| 44 | an earlier load's end plans with no move | the comment and block in `issueUntiledQuery`'s `onTerminal` | no |
| 45 | the first load runs on; its end plans nothing | `relinquishFill`, `relinquishClearPending` | code |
| 46 | a wait that outlasts the load fills | `handleViewportChange` with the frame set | no |
| 47 | where one more move is not enough | first look's flag with `hasHeadroom`; `MAX_QUEUED_TILES`; `establishFrameFromExtent` on a null extent; item 101 | no |
| 48 | the advisor reads it at the merge | ADV-2026-12-26-34, item 4 | no |

**The other texts**

| # | Clause | Shown by | Twin |
|---|---|---|---|
| 49 | item 7's paragraph | rows 1 and 5 | comment |
| 50 | its comment line | ADV-2026-12-26-33, item 11 | no |
| 51 | QUICKSTART: there are faults as well | the file's own second part | no |
| 52 | QUICKSTART: the area stays unfilled | rows 1 and 5 | comment |
| 53 | QUICKSTART: item 117 says what can fill it | item 117's text | no |
| 54 | K3: from a run on `main`, by reading, not sighted | the run's report; this read | no |
| 55 | K3: text and view can stay | rows 1 and 5 | comment |

## 7. Length, at a guess, in bytes

| Text | Size | What could go first |
|---|---|---|
| Item 117, title, paragraph, italics | 1,900 | the last sentence of the paragraph, then "at times followed by a sentence on filling" |
| Its comment | 2,700 | the sentence on the line's source |
| Item 118, title, both cases, italics | 1,050 | nothing |
| Its comment | 2,300 | the sentence on a larger map |
| Item 7, two lines | 300 | nothing |
| QUICKSTART, the new sentence | 220 | "and this is one you can meet here" |
| K3 note | 300 | nothing |

**If the advisor wants Apply in item 117,** after "move back.": "Pressing **Apply** in the Filter section loads the map from the start instead, under the filter in its box, and fits it to the data; it does not bring you back to the area." Shown by `applyFilter`, `reissueUnrestricted`, `resetFitForNewGeneration`; run, step d. It would also need the clause on filter cards.

## 8. Not settled, for the advisor

1. **The Cancel button in item 117.** In the run it stood with nothing loading while areas waited (steps a and b1). By `syncScanLiveness` the branch does the same. I left it out for length. If wanted: "The **Cancel** button can stay up meanwhile, though nothing is loading."
2. **Item 64 beside item 118.** Item 64 says without condition that the map asks for the view when an open's first load completes. After a Cancel it does not; only item 64's comment says so. By your item 4 nothing goes under item 64, so I give no text. Your word is needed only if you want a pointer.
3. **"One try may not be enough"** is by reading alone; the run needed one try each time.
4. **How often a cut on the branch leads to the fault,** and at which notch the map empties, only a run there can say.
5. **After the twin has merged,** the script of ADV-2026-12-26-33, item 11, should report `relinquishFill` (code), `isTileCutShort` and `reissueUnrestricted` (comments). The form also counts two comment lines each in `WorkingCanvas.tsx` and `tileViewportStreamManager.ts`, and the sections I read do not name their symbols. Any symbol of the table can turn up there.

**For the human:** nothing new. The repair on the branch, and his two sentences shown where they do not hold, are already brought to him by ADV-2026-12-26-33, items 12 and 13.

**Not read:** the twin's form after its section 7 table began; main's code and the form of pull request 496; the map library's own code; any test. One search printed more than the tool shows; I narrowed it and did not open the saved copy.

REPORT PATH: state/consults/2026-12-26-an-area-cut-at-the-render-budget-the-words-of-the-release-branch-after-the-sixth-twin-architect-draft.md

No call was refused.

---

*The custodian's note, not the architect's words: filed as handed back, unchanged. The texts are a draft; the reviewer signs their clauses and the advisor fences the words after that. Nothing of them is on the branch.*
