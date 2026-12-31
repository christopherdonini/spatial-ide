DRAFT: item 115 of the release branch, the source comment whole; bytes not counted; clauses 25, by run 8, by reading 17; changed by the fifth repair 0; pointers 5; ordered clauses found untrue 0; item 39 untrue in this state yes

Reviewed: release/v0.2 with its fifth repair, worktree D:/wt/twin5-1224, given as bad0096c2fe36a06fbbfd59cecf48e741f650b39 (I had no tool to print the commit). I ran nothing.

## 1. The source comment

```text
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in ADV-2026-12-26-09 (item 4) on the architect's draft (state/consults/2026-12-26-after-a-cancel-and-a-move-the-words-of-the-release-branch-architect-draft.md), with three clauses in the reviewer's words. That this release says the fault at all is the human's approval of ADV-2026-12-26-10, given on 2026-12-26. The reviewer signed the item's clauses against release/v0.2 at 18036c1ea (state/consults/2026-12-26-after-a-cancel-and-a-move-the-words-of-the-release-branch-signed-reviewer-report.md) and read them again, with this comment, after the fifth repair, at <COMMIT>. Every record named here is on main. Where the code does this, by symbol, an area being a tile, in frontends/shell/src: Cancel calls relinquishFill in residency/candidateArmSession.ts. Through relinquishOutstanding in streaming/tileViewportStreamManager.ts it cancels each tile in flight and drops each one waiting; it clears no drawn tile. It marks each stopped tile that holds rows as cut short (markTilePartial in canvas/tileResidentSet.ts, which does nothing for a tile that has brought none), except a tile whose latest stream had failed (tilesEndedShort). The next plan is handleViewportChange, the one plan for a pan, a zoom and a larger map. In it onCameraChange starts at most three missing tiles for each plan (MAX_IN_FLIGHT_TILE_STREAMS) and queues the others, up to MAX_QUEUED_TILES; one move can be several plans, so the item says "a few". applyTileViewportContext in canvas/WorkingCanvas.tsx then finds the mark in view (anyPartialInView, isTileCutShort), whatever the count of features; handleViewportChange sets the manager's budget flag (setOverBudget), and drainQueueIfRoom starts no waiting tile while it stands. Only a plan that finds no such mark in view and the budget kept, or a new load, clears the flag. While the tile stays on the map, the mark goes only when it is loaded again to a clean end; Apply and Clear remove every tile and mark. That load waits in the same queue, unless it is among the first three asked for. The line is residencyStatusText in residency/residencyStatus.ts; it adds that filling is paused only when what the map holds is near the budget (hasHeadroom), and that filling has finished only when nothing waits. The Cancel button stands while tiles wait (syncScanLiveness). Apply: submit in filter/FilterPanel.tsx, which has no check for an unchanged filter, applyFilter in App.tsx, and reissueUnrestricted, which removes every tile, mark and waiting tile and the flag, loads from the start and lets the map fit itself again. An empty box: predicateTextToFilter in filter/predicateInput.ts. The cards: filter.apply in workspace/viewTransitions.ts. Runs on a build of this branch at 18036c1ea, before the fifth repair: step 6a of state/consults/gates/2026-12-25-v0-2-twin-4-the-fit-after-a-move-is-planned-the-app-tester-report.md (the state lasted with no act; a zoom in filled the view, and zooming out again brought the state back; a zoom out did not fill it), and Apply pressed again in state/consults/2026-12-26-after-a-cancel-and-a-move-apply-again-on-the-release-branch-tester-report.md (one valid start of four: the view was loaded whole and the map fitted itself again; in the other three the view filled without an Apply). The count of 6 of 10 is the reviewer's over the logs of both, of the starts that had a Cancel and a drag; eight more starts never reached a Cancel. Run on main and not on this branch: a further move, and a second Cancel followed by a move, neither of which filled the view (state/consults/2026-12-25-after-a-cancel-and-a-move-what-brings-the-view-back-tester-report.md). That the mark is the cause is by reading (state/consults/2026-12-25-after-a-cancel-and-a-move-the-release-branch-and-the-note-for-adr-028-architect-read.md): no log prints the mark or the flag. By reading too, not run: a zoom as the first move, the empty box, the cards, and four cases. (1) A map made larger after the Cancel and the move (onResize, viewportAfterResize) is a plan too when it shows ground outside the area last asked for: it starts at most three tiles more, and the rest wait. (2) When at most three areas are missing after the move, all are asked for and none waits; once they end cleanly the view is whole, but the line adds that filling has finished and that the render budget is full, until a pan or a zoom with no such mark in view. (3) When every stopped area in view was among those started and ended cleanly, the others still wait until the next pan or zoom. (4) A Cancel pressed just after a move, or in the wait after an automatic fit, does not drop the plan that waits (relinquishFill does not call cancelViewportDebounce), so the state can arise with no move after the Cancel; the press has to fall inside that wait, so this is named here and not in the item. Whether v0.1.0 holds this fault was not read. -->
```

## 2. The line before the item

Needed: after a gap in the numbers the item would render as the next number of the list above it. A blank line stands before it. Item 116, directly after 115, needs none.

```text
<!-- A line at column 0, so that item 115 starts its own list and renders as 115 (as for item 42, PR #215 gate 1, D-2). -->
```

## 3. The pointers

Each OLD stands once in its file, by search.

**P1.** frontends/shell/MANUAL-WALKTHROUGH.md, row L3. No comment there marks the row's text as anyone's. The human's verdicts are untouched.

OLD
```text
the old lever was permanent). **Judge:** does the resume
```
NEW
```text
the old lever was permanent). **[NOTED, from a script's run on a test build of the release's branch; not sighted in a sitting since the verdict of 2026-09-06, which stands as given.]** The pan can instead leave part of the view unfilled, while the status line names the render budget (`KNOWN-LIMITATIONS.md`, item 115). **Judge:** does the resume
```

**P2.** KNOWN-LIMITATIONS.md, item 97. The advisor's sentence.

OLD
```text
as any pan or zoom within the budget does. Found by reading the code; not run in the app.
```
NEW
```text
as any pan or zoom within the budget does. Found by reading the code; not run in the app. After a Cancel, a pan or a zoom can leave tiles of its view waiting instead (item 115).
```

**P3.** KNOWN-LIMITATIONS.md, item 7. The human's wording, but for two quoted sentences, which are the advisor's. The paragraph goes below the comment, so the human's text stays to the byte.

OLD
```text
The pins above are of the old words: history, not the current tree. -->
```
NEW
```text
The pins above are of the old words: history, not the current tree. -->

   **In v0.2.0.** After a Cancel and then a pan or a zoom, the sentence on the render budget can show though the budget is not the reason (item 115).
```

**P4.** QUICKSTART.md, the status bar paragraph. The file holds no source comment, so it names no author.

OLD
```text
(`KNOWN-LIMITATIONS.md`, item 7).
```
NEW
```text
(`KNOWN-LIMITATIONS.md`, item 7). One case is a fault and not such a limit: if you press **Cancel**
in the Filter section while the map loads and then move the map, the line on the render budget can
show though the budget is not the reason (item 115, which also says how to load the view again).
```

**P5.** KNOWN-LIMITATIONS.md, item 68. The advisor's sentence (the closing words ruled in ADV-2026-12-17-36 item 7).

OLD
```text
can leave its far part unfilled again. This effect of the grid
```
NEW
```text
can leave its far part unfilled again. After a Cancel, a pan or a zoom can leave tiles of its view waiting instead (item 115). This effect of the grid
```

## 4. The clause table

Session = candidateArmSession.ts; manager = tileViewportStreamManager.ts. "6a" and "Apply" are the two branch reports, at 18036c1ea. **Changed by the fifth repair: no, for every row.** I read the code at the head. That the repair sends no request and leaves mark, flag and queue alone is from its form and the earlier draft; I saw no diff.

| # | Clause | Shown by | Kind |
|---|---|---|---|
| 1 | stops tiles in flight and waiting, clears none drawn | `relinquishFill`, `relinquishOutstanding` | reading |
| 2 | marks a stopped tile that holds rows, no other | `markTilePartial` | reading |
| 3 | except one whose latest stream failed | the `tilesEndedShort` test in `relinquishFill` | reading |
| 4 | one plan for pan, zoom, larger map | `onViewportChanged`, `handleViewportChange` | reading |
| 5 | at most three a plan, the others queued | `onCameraChange` | reading |
| 6 | one move can be several plans | the session's debounce | reading |
| 7 | the mark in view sets the flag, whatever the count | `applyTileViewportContext`, `setOverBudget` | reading |
| 8 | no waiting tile starts under the flag | 6a control: 122 queued, 0 in flight, unchanged; `drainQueueIfRoom` | run |
| 9 | what clears the flag | `handleViewportChange`, `clearAll` | reading |
| 10 | when the mark goes | `onTerminal` with `markTileComplete`; `clearAllTiles` | reading |
| 11 | that load waits, unless among the first three | `isTileWhole` as the planning test; `onCameraChange` | reading |
| 12 | the line | 6a and Apply, as printed | run |
| 13 | when the two added sentences show | `fillActivity`, `settledState` | reading |
| 14 | the Cancel button stands while tiles wait | Apply, start s01; `hasOutstandingWork` | run |
| 15 | Apply loads from the start and fits again | Apply, s01; `reissueUnrestricted` | run |
| 16 | empty box; cards | `predicateTextToFilter`; `filter.apply` | reading |
| 17 | 6 of 10; eight never reached a Cancel | the reviewer's script over both logs | run |
| 18 | one valid Apply start of four; three filled without it | Apply | run |
| 19 | lasts; zoom in, back, zoom out | 6a: control, B1, B2 | run |
| 20 | a further move, a second Cancel: no | main's report, B3, B6 | run, on main |
| 21 | the mark as the cause | rows 2, 7, 8 together | reading |
| 22 | case 1, a larger map | `onResize`, `viewportAfterResize`, row 5 | reading |
| 23 | case 2, at most three missing | row 5; `settledState` | reading |
| 24 | case 3, stopped areas loaded, others wait | `markTileComplete`; the flag stays until a plan | reading |
| 25 | case 4, a Cancel inside a wait | `relinquishFill` makes no `cancelViewportDebounce` call; the comment in `ingestAndMaybeEstablishFrame` says so for the fit | reading |

The sentences on authorship, on signing and on v0.1.0 are not counted.

**For the reviewer.** The runs behind rows 15 and 19 proved a filled view by the complete sentence. The fifth repair adds a condition to that sentence (`shownViewIsPlanned` in `isFillComplete`), and neither run was made again after it.

## 5. Item 39

Yes, untrue in this state: it says that a larger map asks for the part outside the area last asked for, but after a Cancel and a move, with a stopped area that holds features in view, that plan starts at most three of the missing areas and leaves the rest waiting. The fifth repair does not change this, since `viewShown` only judges the status line and sends no request, and the item's text on the branch is as it was.

## For the advisor

1. **Item 110 is not in the branch's file at this commit;** it ends at item 107. The build report says the file was not touched. The line of part 2 is needed either way.
2. **Two sentences of the earlier draft's comment were inexact and are changed.** The mark is not set on a tile whose latest stream had failed. In case 2 the next pan or zoom puts the line right; it does not "fill" a view that is already whole.
3. **Item 39's comment settles whose words it holds:** the human's. If the reviewer agrees with part 5, this can stand under that comment, indented four spaces: "**In v0.2.0.** After a Cancel and then a pan or a zoom, a larger map can ask for only a few areas of that part (item 115)."
4. **Not ordered, proposed.** The comments of items 97 and 68 say that each clause was checked at 8a3f6cf1, which is not so of the new sentences; item 7's new paragraph has no comment. One line for each, directly below the paragraph, indented as the item's comment is; N is 5 for items 97 and 7, and 6 for item 68:
```text
<!-- The words on a Cancel are the advisor's, ruled in ADV-2026-12-26-09 (item N), not the human's; item 115's comment says where the code does this. -->
```
5. The comment dates the human's approval but gives no path: main at 32ce780d holds ADV-2026-12-26-10 only as a draft.

## Files

**Read, main:** ADV-2026-12-26-09, -06 and the draft -10; the earlier draft; the signing; the Apply report; both records of 2026-12-25 (the tester's in its first 110 lines); step 6a and what follows it in the app report; the fifth repair's form, section 2.4; its build and app reports by search.

**Read, branch, in part:** candidateArmSession.ts, tileViewportStreamManager.ts, tileResidentSet.ts, WorkingCanvas.tsx, App.tsx, viewportBbox.ts, residencyStatus.ts, viewTransitions.ts; FilterPanel.tsx and predicateInput.ts whole; KNOWN-LIMITATIONS.md, its opening and items 7, 8, 38 to 45, 67, 68 and 95 to 107; QUICKSTART.md and the walkthrough by search.

**Not read:** the runs' logs and pictures, the tests, the fifth repair's diff, its build gates' reports (not on this main), v0.1.0's code.

**Departures:** none.

REPORT PATH: state/consults/2026-12-26-after-a-cancel-and-a-move-item-115-the-source-comment-and-the-pointers-architect-draft.md

No call was refused.

---

**Filed by the custodian as the architect gave it, unchanged. A draft: the reviewer signs the comment and the pointers once the fifth repair is on the branch, and the advisor rules them. A script of the custodian found each of the five old passages once in its file at the head of pull request 495, and every record the comment names on main.**
