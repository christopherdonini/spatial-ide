SIGNED: words of release/v0.2 on an area cut at the render budget and on two cases after a Cancel, at 6e7ac25ee: clauses true 53 of 59; untrue 6, each with a pair yes; not to be told 0; other sentences untrue beside them 1; clauses on a symbol the sixth twin changes 23; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: release/v0.2 @ 6e7ac25eef387e93a68d60b56e4b2f43a6f565ec, by reading. No build, test or app was run by me. The only run used is the tester's, on `main`, through its log `D:/wt-data/cutarea-1226/t/t-05-driver.log` (searched, not read whole).

None of the six untrue clauses sends a user the wrong way. Two are what ordinary use can see (rows 2 and 15), two are the same or a related point in the source comment (rows 25 and 26), one is a date word (row 17), one is a place claim (row U2).

## 1. Clause table

Files, all under `frontends/shell/src/`: **TI** canvas/tileIngest.ts; **RS** canvas/tileResidentSet.ts; **WC** canvas/WorkingCanvas.tsx; **VB** canvas/viewportBbox.ts; **VM** streaming/tileViewportStreamManager.ts; **CS** residency/candidateArmSession.ts; **ST** residency/residencyStatus.ts. "Log" is the run's log. Row numbers are the architect's; U1 to U4 are clauses his table does not list.

**Item 117, title, paragraph, italics**

| # | Clause | Verdict | Shown by |
|---|---|---|---|
| 1 | title: can stay unfilled while any of it is in view | true | VM `onCameraChange`; WC `applyTileViewportContext`, `anyPartialInView`; log b1-in to b6-in |
| 2 | takes "only part" of the arriving area | **untrue** | TI `trimBatchToVertexBudget` can keep no row; RS `markTileResidentEmpty` still marks the tile; log edge-again-c3, a03-out: tile 10:4, `rows=0 CUT` |
| 3 | the line then shows | true | CS `ingestAndMaybeEstablishFrame`, `emitResidencyStatus`; ST `residencyStatusText` |
| 4 | "at times" a sentence on filling | true | ST `fillActivity`, `STALLED_SUFFIX`, `SETTLED_PARTIAL_SUFFIX`; neither shows while areas load |
| 5 | zoom or pan with it in view: "can" ask nothing new | true | VM `onCameraChange`, `drainQueueIfRoom`; log b1-in to c1-small-pan, area requests=0 |
| 6 | even where that view would fit | true | CS `hasHeadroom` reads the total held, not the view |
| 7 | other missing parts stay unfilled too | true | the skip in VM `onCameraChange` covers every candidate |
| 8 | "can" end at an empty map | true | log b6-in, one tile in view, drawn 0.0% |
| 9 | out of view, stop, back: "can" fill | true | CS `handleViewportChange`, `isTileWhole`; log c2-return, whole in 3 of 3 |
| 10 | stop there for a moment | true | streaming/debounce.ts `debounce` replaces a wait that runs |
| 11 | the area can reach further than the gap | true | RS `addBatch` keeps and draws the first rows |
| 12 | one try may not be enough | true | VM `MAX_IN_FLIGHT_TILE_STREAMS`; TI `ingestTileBatch` |
| 13 | the view in between can lack parts (item 97) | true | CS `handleViewportChange`: asks first, clears the flag after |
| 14 | line can stay over a whole area | true | CS `onTerminal`; RS `markTileComplete`; log mid c2-return, whole, line still on the budget |
| 15 | "until the next pan or zoom" | **untrue** | CS `emitResidencyStatus` sends nothing within budget while areas load, so the line outlasts that move; ST `residencyStatusText`'s comment declares it |
| 16 | a view over the budget shows the same line | true | TI `ingestTileBatch`; CS `emitResidencyStatus` |
| 17 | "Found" 2026-12-26 in a run | **untrue** | the two form gates had found it by reading before the run (ADV-2026-12-26-33 item 1; the tester's report). The rest of the sentence is true |
| 18 | v0.2.0's code can do the same; app not run | true | rows 1, 5 and 9 on this branch |

**Item 117, source comment**

| # | Clause | Verdict | Shown by |
|---|---|---|---|
| 19 | whose words, by which rulings | true | ADV-2026-12-26-33 items 10 and 11 (note 4 at the end) |
| U1 | an area being a tile | true | CS `handleViewportChange` plans by tile |
| 20 | evict, trim, mark | true | TI `ingestTileBatch`; RS `planTileEviction`, `addBatch` |
| 21 | flag set, and set again by each plan while a marked tile is in view | true | CS `ingestAndMaybeEstablishFrame`, `handleViewportChange`; RS `isTileCutShort` |
| 22 | nine tenths or more: no missing tile asked; no waiting tile started while the flag stands | true | CS `hasHeadroom`, `HEADROOM_REFETCH_FRACTION`; VM `onCameraChange`, `drainQueueIfRoom` |
| 23 | source of the line | true | CS `emitResidencyStatus`; ST `residencyStatusText` |
| 24 | a plan with no such tile puts the flag down | true | WC `applyTileViewportContext`; VM `setOverBudget` |
| 25 | "so the line stays until the next plan" | **untrue** | as row 15. The parts before it (old mark sets the flag; the end does not judge it) are true |
| 26 | "for two reasons" | **untrue** | there are more in ordinary use: a second cut tile in the view in between (log edge, a03-out: 8:7 and 9:7 both cut), or that view passes the budget itself. The first reason as told is true |
| 27 | second reason: held rows are counted again | true | TI `ingestTileBatch` projects from the whole batch |
| 28 | a cut can leave room; not every cut leads to the fault | true | RS `addBatch` drops held rows after the trim; CS `hasHeadroom` |
| 29 | the run was on `main`, not on this branch | true | the report's own words |

**Item 118, title, two cases, italics**

| # | Clause | Verdict | Shown by |
|---|---|---|---|
| 30 | title, both halves ("may not", "can") | true | rows 31, 32, 35 |
| 31 | pressed while moving or just after: areas can still be asked for | true | WC `onViewStateChange`, `reportViewport`; CS `debounced`, `relinquishFill` |
| 32 | just after a fit, if moved while that data loaded | true | section 2 (f) |
| 33 | the button comes back | true | CS `syncScanLiveness`; App.tsx `isScanInFlight`; filter/FilterPanel.tsx `FilterPanel` |
| 34 | press again to stop them | true | CS `relinquishFill`; VM `relinquishOutstanding` |
| 35 | first load, Cancel, move: view can stay unfilled | true | VM `onCameraChange` (`no-frame`); CS `issueUntiledQuery`, `relinquishClearPending` |
| 36 | once it has ended, a move fills | true | CS `establishFrameFromExtent`, `handleViewportChange` |
| 37 | as far as the render budget lets it | true | CS `hasHeadroom`; VM `onCameraChange` |
| 38 | found by reading; app not run | true | ADV-2026-12-26-34 |

**Item 118, source comment**

| # | Clause | Verdict | Shown by |
|---|---|---|---|
| 39 | whose words, by which rulings | true | ADV-2026-12-26-34 items 2 to 4 |
| U2 | in residency/candidateArmSession.ts unless another file is named | **untrue** | `fitToExtent` and `onResize` are in WC and have no file named; CS holds neither |
| 40 | a wait that runs is not dropped; a map still moving starts another | true | CS `relinquishFill` has no `cancelViewportDebounce` |
| 41 | asks only if a frame exists when the wait ends | true | VM `onCameraChange` |
| 42 | a map made larger is reported in the same way | true | WC `onResize`; VB `viewportAfterResize` |
| 43 | the fit is unreported, but takes the same wait | true | WC `fitToExtent`; CS `ingestAndMaybeEstablishFrame` |
| 44 | an earlier load's end can plan with no move | true | CS `issueUntiledQuery`'s `onTerminal` |
| U3 | the button follows `syncScanLiveness` | true | CS `syncScanLiveness`, `hasOutstandingWork` |
| 45 | no frame: the load runs on; its end plans nothing after a Cancel | true | CS `relinquishFill`, `relinquishClearPending` |
| 46 | a wait that ends after the load is planned | true | CS `handleViewportChange` with the frame set |
| 47 | where one more move may not be enough | true | "may", four cases, each checked: CS `hasHeadroom`, `establishFrameFromExtent`; VM `MAX_QUEUED_TILES`; item 101. Not said to be all (section 2 (h)) |
| 48 | the advisor reads it at the merge | true | ADV-2026-12-26-34 item 4 |

**Item 7, QUICKSTART, K3**

| # | Clause | Verdict | Shown by |
|---|---|---|---|
| 49 | item 7's sentence | true | rows 1 and 5 |
| 50 | its comment line | true | ADV-2026-12-26-33 item 11 |
| 51 | "There are faults as well" | true | the file's own section on faults |
| U4 | "this is one you can meet here" | true | the section opens a file large enough to be cut |
| 52 | can stay unfilled after a zoom in | true | rows 1 and 5 |
| 53 | item 117 says what can fill it | true | item 117's text |
| 54 | from a run on `main` and by reading, not sighted | true | the report; this read |
| 55 | the text "can" go on, the view stay unfilled | true | rows 1 and 5 |

**The clauses the table lacked (a finding):** U1 to U4. Only U2 is untrue.

## 2. By name

**(a) The way out on the branch: it works as "can", and no more.** Leaving puts the flag down when no other cut tile is in that view. The move back asks for the tile, because a cut tile is not whole (`isTileWhole`), if it is among the first three missing. The branch counts held rows again, so the tile's own rows add to the projection and it can be cut again on the return. "Can fill" and "One try may not be enough" tell this truly.

**(b) Coming back "whole": told truly.** "When the area has come back whole" is a condition, not a promise. In the run the area came back whole in three of three (log c2-return); the stale line after it, in two of three, is from the tester's report.

**(c) Apply left out.** The architect's offered sentence is true by `applyFilter`, `reissueUnrestricted` and `resetFitForNewGeneration`, if the filter is accepted and matches something. With no match there is no fit; a refused filter loads the last view again.
- *What the user loses:* the surest reset when leaving and returning keeps failing. Apply clears the marks, the flag and the queue, so a later zoom to the area asks for it as for any missing tile. That is by reading; the run did not try the zoom back.
- *Advisor's choice:* "What can fill it is to move" can be read as the only way. It is no false limit ("can"), so I give no pair.

**(d) Could a reader think the branch was run? No.** The italics say the app was built from `main` and was not run on v0.2.0; the comment and K3's note say the same.

**(e) QUICKSTART: true in its place.** "There are faults as well, and this is one" does not read as the only fault, so N-1 of pull request 498's narrow read does not come back.

**(f) The clause on the map's own fit: true.** The order of calls:
1. `reissueUnrestricted` calls `resetFitForNewGeneration`, which arms the fit.
2. The user moves: `onViewportChanged` sets `pendingViewportChange`, or the plan sets `hasPlanned`.
3. The first rows with an extent come: `pushTileBatch` calls `fitToExtent` unreported and answers `cameraFitted`.
4. `ingestAndMaybeEstablishFrame` gives `shownViewportBbox` to `debounced`.
5. Cancel: `relinquishFill` leaves that wait running.
6. The wait ends: `handleViewportChange` plans, if a frame exists.

After an Apply the frame is already there. At a first open it holds only if the first look ends inside the wait; "can" covers that. With no move, step 4 does nothing; the one exception (item 68) is in the comment.

**(g) Case A: the button comes back, and a second press stops the areas.** The plan ends with `syncScanLiveness`, which shows the button again. The second press lets go of loading, waiting and starting tiles. If the map has moved again inside the wait, the press meets the same case again; the first sentence of case A covers it.

**(h) Case B, "Once it has ended, move the map again to fill the view, as far as the render budget lets it": holds in ordinary use.** By order:
- *Second move before the load ends:* fails; "Once it has ended" covers it.
- *First load passed the budget:* the first move clears the flag, the one after asks; "as far as the render budget lets it" and the comment cover it.
- *More tiles than can be asked for; requests refused (item 101); no geometry:* in the comment.
- *Not in the comment:* tile requests that **fail** (items 102 and 107), as on any move; and a file changed on disk, which ends the session and which the app tells. The comment does not claim to be complete, so this is no untruth. A pair is offered in section 4.

**(i) Offered sentence, "The Cancel button can stay up meanwhile, though nothing is loading." (paraphrase of part 8, point 1): true on the branch.** `hasOutstandingWork` counts waiting tiles, and `drainQueueIfRoom` starts none while the flag stands. Log a03-out and b1-in: in flight=0, queued=4, Cancel stands. Leaving it out makes nothing untrue.

**(j) Item 64 beside item 118: yes, item 64 then reads untrue in one case.** It says without condition that the map asks for the tiles of the view when an open's first load completes. After a Cancel in that load it does not (`relinquishClearPending`). A pair is in section 4; ADV-2026-12-26-34 item 4 puts nothing under item 64, so the choice is the advisor's.

## 3. Other sentences in the preview

Searches over KNOWN-LIMITATIONS, QUICKSTART and MANUAL-WALKTHROUGH of the preview: "render budget"; "zoom in"; "pan or zoom"; "Cancel"; "fill"; the four ways out (Apply, Clear, reopen, move away). README of the branch: cancel, zoom, budget, pan.

| Place | Words of | Result |
|---|---|---|
| KNOWN-LIMITATIONS item 64 | the advisor (ADV-2026-11-18-28) | **untrue in one case**, (j) above |
| item 7 | the human | not changed; its "zoom in" advice is met by the new paragraph under it |
| items 97, 98, 107, 110 | the advisor | true, narrow; 98 points to 97's lesser way out, and item 117 now tells the larger case |
| item 68 | the advisor | true; its comment has the wait after a fit |
| QUICKSTART section 3 | mixed | covered by the new sentence |
| walkthrough K3 | the row's own | covered by the note |
| walkthrough K2, L6, M7 | the rows' own | quote the app's line; none says that a zoom in must fill the view |
| README | - | nothing on this |

The app's own two endings, "Filling is paused until the next pan or zoom." and "pan or zoom to see other areas.", do not hold in this state. They are the human's, are in the app and not in these documents, and are already before him (ADV-2026-12-26-33 item 13).

## 4. Pairs

OLD is verbatim from the architect's draft (pair 7: from the preview). None is the human's wording. I made no edit.

**Pair 1, item 117 (row 2)**
- OLD: `it takes only part of the area that is arriving.`
- NEW: `it takes only part of the area that is arriving, or none of it.`
- Check: "none" is an empty prefix from `trimBatchToVertexBudget`, still marked by `markTileResidentEmpty`.

**Pair 2, item 117 (row 15)**
- OLD: `the status line can go on naming the render budget until the next pan or zoom.`
- NEW: `the status line can go on naming the render budget until the next pan or zoom, and while the areas that one asks for still load.`
- Check: `handleViewportChange` clears the flag; `emitResidencyStatus` sends the new line only once nothing is tracked.

**Pair 3, item 117 italics (row 17)**
- OLD: `*Found 2026-12-26 in a run`
- NEW: `*Seen 2026-12-26 in a run`
- Check: the run saw it in three of three; it did not find it first.

**Pair 4, comment of 117 (row 25)**
- OLD: `so the line stays until the next plan.`
- NEW: `so the line stays until the next plan, and through the fill that plan starts (the comment of residencyStatusText).`
- Check: as pair 2; that comment declares the gap.

**Pair 5, comment of 117 (row 26)**
- OLD: `One try may not be enough for two reasons. A plan starts`
- NEW: `One try may not be enough, for these reasons among others. Another tile cut short can be in the view in between, which keeps the flag up, and that view can pass the budget itself. A plan starts`
- Check: `anyPartialInView` is true for any marked tile in view; `ingestAndMaybeEstablishFrame` sets the flag for any batch over budget.

**Pair 6, comment of 118 (row U2), two places**
- OLD: `The fit: fitToExtent does not report it,`
- NEW: `The fit: fitToExtent in canvas/WorkingCanvas.tsx does not report it,`
- OLD: `(onResize, viewportAfterResize in canvas/viewportBbox.ts)`
- NEW: `(onResize in canvas/WorkingCanvas.tsx, viewportAfterResize in canvas/viewportBbox.ts)`
- Check: both are defined in that file; a search of residency/candidateArmSession.ts for `fitToExtent` gives 0.

**Pair 7, item 64, only if the advisor wants it (section 2 (j))**
- OLD: `the map asks for the tiles of the view it then shows, with no pan or zoom. When that filling settles,`
- NEW: `the map asks for the tiles of the view it then shows, with no pan or zoom, unless you pressed **Cancel** during that load (item 118). When that filling settles,`
- Check: `issueUntiledQuery`'s `onTerminal` plans only while `relinquishClearPending` is false; `relinquishFill` sets it.

**Offered, not needed for truth, comment of 118 (section 2 (h))**
- OLD: `or where the file's tile requests are refused (item 101)`
- NEW: `or where the file's tile requests are refused or fail (items 101, 102 and 107)`

## 5. Clauses on symbols the sixth twin changes

By sections 2.1 and 2.2 of its form: **23 rows, and none becomes untrue.**

- **Code, `relinquishFill`** (the conditional `markTilePartial` becomes `tilesEndedShort.add(tileKey);`), 9 rows: 30, 31, 32, 33, 34, 35, 40, 43, 45. None of them says anything of the mark a Cancel leaves.
- **Comment alone, `isTileCutShort`,** 14 rows: 1, 5, 9, 12, 14, 15, 18, 21, 24, 25, 26, 49, 52, 55. After the twin a Cancel no longer sets the cut mark, so fewer tiles hold the flag up. These rows speak only of the budget's own cut, which stays.
- **Comment alone, `reissueUnrestricted`** (at `tilesEndedShort.clear()`): row 32, already counted.
- Pair 7 also rests on `relinquishFill`.
- **A limit:** the form counts two changed comment lines each in canvas/WorkingCanvas.tsx and streaming/tileViewportStreamManager.ts, and the part I read names no symbol for them. The script may report more symbols than these three.

## 6. Posture

Posture (a), docs/09: changes nothing.

Posture (b), how the data plane admits a consumer (ADR-019, ADR-020): changes nothing.

Posture (c), what the page may call: changes nothing.

The four texts are words in three documents. No code, permission, command or endpoint is touched.

## For the advisor, in one place

1. **Pairs 1 to 6** need your word; each is in the architect's draft, not yet on the branch.
2. **Pair 7, item 64:** take it, or leave item 64 untrue in the one case that item 118 now tells.
3. **Apply:** left out, the text stays true. In, it gives the user the reset that does not depend on repeated tries (section 2 (c)).
4. **A small ambiguity, no pair owed:** the comment of 117 says "by the human's approved ADV-2026-12-17-05 (item 2) and ADV-2026-12-26-33". It can be read as if the second were also approved by the human. "and by" would part them.
5. **The offered comment pair of item 118** (requests that fail): optional.
6. **By reading alone,** and so not claimed as run: every clause on the branch, "One try may not be enough", and how often a cut on the branch leads to the fault.

## Symbols, one per line, for the script

frontends/shell/src/canvas/tileIngest.ts ingestTileBatch
frontends/shell/src/canvas/tileIngest.ts trimBatchToVertexBudget
frontends/shell/src/canvas/tileResidentSet.ts planTileEviction
frontends/shell/src/canvas/tileResidentSet.ts addBatch
frontends/shell/src/canvas/tileResidentSet.ts markTileResidentEmpty
frontends/shell/src/canvas/tileResidentSet.ts markTilePartial
frontends/shell/src/canvas/tileResidentSet.ts markTileComplete
frontends/shell/src/canvas/tileResidentSet.ts isTileCutShort
frontends/shell/src/canvas/tileResidentSet.ts isTilePartial
frontends/shell/src/canvas/tileResidentSet.ts isTileComplete
frontends/shell/src/canvas/tileResidentSet.ts evictTile
frontends/shell/src/canvas/WorkingCanvas.tsx anyPartialInView
frontends/shell/src/canvas/WorkingCanvas.tsx applyTileViewportContext
frontends/shell/src/canvas/WorkingCanvas.tsx pushTileBatch
frontends/shell/src/canvas/WorkingCanvas.tsx fitToExtent
frontends/shell/src/canvas/WorkingCanvas.tsx reportViewport
frontends/shell/src/canvas/WorkingCanvas.tsx onViewStateChange
frontends/shell/src/canvas/WorkingCanvas.tsx onResize
frontends/shell/src/canvas/WorkingCanvas.tsx shownViewportBbox
frontends/shell/src/canvas/WorkingCanvas.tsx resetFitForNewGeneration
frontends/shell/src/canvas/viewportBbox.ts viewportAfterResize
frontends/shell/src/canvas/tileGridConstants.ts MAX_IN_FLIGHT_TILE_STREAMS
frontends/shell/src/canvas/tileGridConstants.ts MAX_QUEUED_TILES
frontends/shell/src/canvas/tileGridConstants.ts UNTILED_FIRST_LOOK_ROW_LIMIT
frontends/shell/src/canvas/limits.ts MAX_RESIDENT_VERTICES
frontends/shell/src/streaming/debounce.ts debounce
frontends/shell/src/streaming/viewportStreamManager.ts VIEWPORT_QUERY_MIN_INTERVAL_MS
frontends/shell/src/streaming/tileViewportStreamManager.ts onCameraChange
frontends/shell/src/streaming/tileViewportStreamManager.ts setOverBudget
frontends/shell/src/streaming/tileViewportStreamManager.ts drainQueueIfRoom
frontends/shell/src/streaming/tileViewportStreamManager.ts relinquishOutstanding
frontends/shell/src/streaming/tileViewportStreamManager.ts cancelTile
frontends/shell/src/streaming/tileViewportStreamManager.ts clearAll
frontends/shell/src/streaming/tileViewportStreamManager.ts trackedTileCount
frontends/shell/src/streaming/tileViewportStreamManager.ts mintAndStart
frontends/shell/src/residency/candidateArmSession.ts ingestAndMaybeEstablishFrame
frontends/shell/src/residency/candidateArmSession.ts handleViewportChange
frontends/shell/src/residency/candidateArmSession.ts hasHeadroom
frontends/shell/src/residency/candidateArmSession.ts HEADROOM_REFETCH_FRACTION
frontends/shell/src/residency/candidateArmSession.ts emitResidencyStatus
frontends/shell/src/residency/candidateArmSession.ts isFillComplete
frontends/shell/src/residency/candidateArmSession.ts isTileWhole
frontends/shell/src/residency/candidateArmSession.ts relinquishFill
frontends/shell/src/residency/candidateArmSession.ts cancelViewportDebounce
frontends/shell/src/residency/candidateArmSession.ts debounced
frontends/shell/src/residency/candidateArmSession.ts onViewportChanged
frontends/shell/src/residency/candidateArmSession.ts hasPlanned
frontends/shell/src/residency/candidateArmSession.ts pendingViewportChange
frontends/shell/src/residency/candidateArmSession.ts relinquishClearPending
frontends/shell/src/residency/candidateArmSession.ts syncScanLiveness
frontends/shell/src/residency/candidateArmSession.ts hasOutstandingWork
frontends/shell/src/residency/candidateArmSession.ts issueUntiledQuery
frontends/shell/src/residency/candidateArmSession.ts establishFrameFromExtent
frontends/shell/src/residency/candidateArmSession.ts reissueUnrestricted
frontends/shell/src/residency/candidateArmSession.ts onTerminal
frontends/shell/src/residency/residencyStatus.ts residencyStatusText
frontends/shell/src/residency/residencyStatus.ts fillActivity
frontends/shell/src/residency/residencyStatus.ts settledState
frontends/shell/src/residency/residencyStatus.ts nextResidencyStatus
frontends/shell/src/residency/residencyStatus.ts STALLED_SUFFIX
frontends/shell/src/residency/residencyStatus.ts SETTLED_PARTIAL_SUFFIX
frontends/shell/src/App.tsx applyFilter
frontends/shell/src/App.tsx nextScanState
frontends/shell/src/App.tsx isScanInFlight
frontends/shell/src/filter/FilterPanel.tsx FilterPanel

## Files read

- Whole, in D:/wt-data/cutwords-1226/in: architect-draft.md, ADV-2026-12-26-33.md, ruling-26-34.md, item-118-base.md. In part: twin6-form.md (to the start of its section 5, then two rows found by search).
- Whole, in D:/wt/read-main-34c44d54/state/consults: the architect's paper and the tester's report of 2026-12-26 on the cut area.
- In D:/wt/read-v02-6e7ac25e/frontends/shell/src. Whole: canvas/tileIngest.ts, canvas/tileResidentSet.ts, streaming/debounce.ts, canvas/viewportBbox.ts. In part: residency/candidateArmSession.ts, streaming/tileViewportStreamManager.ts, canvas/WorkingCanvas.tsx, residency/residencyStatus.ts, App.tsx, canvas/tileGrid.ts. By search only: canvas/tileGridConstants.ts, canvas/limits.ts, streaming/viewportStreamManager.ts, filter/FilterPanel.tsx, the branch's README.
- In D:/wt-data/cutwords-1226/after: KNOWN-LIMITATIONS.md (items 7, 39, 64, 68, 97, 98, 101, 102, 107, 110, 116; the rest by search), QUICKSTART.md (sections 2 to 6), MANUAL-WALKTHROUGH.md (rows K2 to K5, L6, M7, M15; the rest by search).
- D:/wt-data/cutarea-1226/t/t-05-driver.log, by search.
- One search printed more than the tool shows; I ran a narrower one and did not open the saved copy. I wrote no file.

REPORT PATH: state/consults/gates/2026-12-26-the-words-of-the-release-branch-on-an-area-cut-at-the-render-budget-clauses-signed-reviewer.md

No call was refused.

---

**Filed by the custodian as the reviewer gave it, unchanged. It is a signing of clauses and no gate; it has no row in the gate log.**
