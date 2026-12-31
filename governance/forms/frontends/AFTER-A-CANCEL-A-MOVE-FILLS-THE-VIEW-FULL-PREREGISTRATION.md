# frontends/shell: after a Cancel, a move fills the view — full form, class (b), all four gates

*Node: `over-budget-sentence-stays-up-through-a-fill`. Drafted by the custodian, by reading at 567b716d1e42a0eae5cfd848e08960c242847abb. Nothing was run for the draft but the two runs of the app that §0 names; every other outcome is a prediction. Committed before any code; append-only. §10 opens empty. Branch: `cut/after-a-cancel-a-move-fills-the-view`.*

**Base:** main after the piece `a-cancel-inside-the-wait-after-a-move-or-a-fit-does-not-hold` has merged. Its full commit id, filled by a line of record before the first commit of code: ____. The facts of §0 are read again there. A fact that no longer holds stops the piece.

Shell paths are under `frontends/shell/src/`. "Session" is `residency/candidateArmSession.ts`; "canvas" is `canvas/WorkingCanvas.tsx` with `canvas/tileResidentSet.ts`; "manager" is `streaming/tileViewportStreamManager.ts`. "Press" is a press of Cancel. "Plan" is one run of `handleViewportChange` that asks for tiles. "Mark" is the canvas's lasting note that a tile was cut short (`TileEntry.partial`). "Latch" is the manager's over-budget flag, which each plan sets anew from the marks and the vertex count.

## §0 Disclosure

**Authority.** ADV-2026-12-25-01 (the grade S2, class (b), the place straight behind the Cancel piece, the sights of its item 7) and ADV-2026-12-25-06 (items 2, 4, 6 and 8). docs/01 principles 7 and 8; ADR-028, Amendment 2 (a) and Amendment 3; ADR-006 class 1. Full gating: the words that tell the state of the data, and what a Cancel leaves behind, are touched. No code before both form gates and the advisor's word on the form.

**What a user meets today.** The map loads areas; the user presses Cancel; then the user moves the map. Three areas are asked for and nothing more. Part of the view stays empty, the Cancel button and the Jobs row stand with nothing running, and the line says "parts of this view are not drawn, to stay within the render budget", though the view is within the budget.

**What a user meets after.** The moved view fills whole, the line is empty while it fills and then says that all features in view are shown.

**Runs of record,** main at a0dc4da81, one file, one filter:
- `state/consults/2026-12-24-a-cancel-just-after-a-move-run-r1-and-the-over-budget-line-after-a-cancel-third-start-tester-report.md`: the fault, after a press and a small move.
- `state/consults/2026-12-25-after-a-cancel-and-a-move-what-brings-the-view-back-tester-report.md` (ADV-2026-12-25-01 item 4). From the state the fault leaves:

| Act | Starts | Does the view fill? |
|---|---|---|
| wait 90 s | 1 | no; nothing is asked for |
| one notch of zoom in | 2 of 2 | yes; zooming back out returns to the unfilled view |
| one notch of zoom out | 2 of 2 | no; three areas asked for, no row |
| a move of 60 in 100 of the width | 2 of 2 | no; three areas asked for, no row |
| Apply pressed again, the text untouched | 2 of 2 | yes, as a new load |
| the same file opened again | 2 of 2 | a new load of the whole file, which is over the budget by itself: it tells nothing of this fault |
| Cancel again, then the same small move | 2 of 2 | no; three areas asked for, no row |

  Four more starts did not reach the state: the view filled after the press and the move. In three of them nothing was in flight at the press, so the press stopped no tile. In the fourth one tile was, and the run does not show whether it had brought rows. **This fits facts 1 to 4 and the run does not prove them.** With the piece none of these acts is needed: the small move itself fills the view.
  The second shape of fact 5 was not reached: both presses of that act came before any area had brought a row. Test K2 holds it, as ADV-2026-12-25-06 item 5 allows.

**Facts read in the code**
1. `relinquishFill` stops the running tiles and drops the queued ones. For each stopped tile whose latest stream had not failed it calls `canvas.markTilePartial`. The canvas keeps the mark only for a tile that has delivered rows.
2. At the next plan the canvas answers `fits` through `anyPartialInView`: one marked tile in the view makes it false, whatever the vertex count. The session then sets the latch.
3. Under the latch the manager's `drainQueueIfRoom` returns at once. The plan itself asks for three tiles and queues the rest, so the rest is held.
4. A mark goes only when a new stream of that tile ends clean and untrimmed, or when the canvas lets the tile go. By inference (the runs do not print which tiles were asked for) that stream waits in the held queue. This is the deadlock. Where the stopped tile is among the three asked for, its mark goes at its clean end, and the rest still waits until one more plan lowers the latch.
5. A trimmed batch raises the latch and a plan sets it anew; only a plan or a new load lowers it. So where three tiles or fewer are missing, all end clean, the marks go, and the latch still stands: the line then adds that filling has finished and the render budget is full.
6. The session already keeps a record of its own, `tilesEndedShort`: the tiles whose latest stream did not end clean. `isTileWhole` reads it, so such a tile is asked for again and the view does not read complete without it. A clean end of the tile's stream takes the tile out; a new load empties the record. It never reaches the canvas's marks, on purpose: its doc says "the over-budget latch counts those (`isTileCutShort`), and a failure alone is not the render budget."
7. Nothing else reads the mark: `isTileComplete` (which `isTileWhole` reads) and the latch are its two readers.
8. Eviction never reads the mark.

**The cause in one sentence.** A press is told to the canvas as if the render budget had cut the tile.

**Prior art.** The record of fact 6, made by pull request 470 for a tile whose stream failed. The reuse index holds none for this: asked twice ("cancel partial tile over budget latch queue", "resume fill after user cancel").

## §1 Claims

May be said when §4 and §5 hold:
- **C1.** After a press, a move, a zoom, or a second press and a move fills the view it shows, as if nobody had pressed, when the view is within the render budget. *False if* tiles stay queued with nothing in flight and room under the budget, where no tile of the view was cut by the budget.
- **C2.** The line that names the render budget is not shown because of a press alone. *False if* a `candidate-over-budget` event comes after a press in a run in which no batch was trimmed and the vertex count stayed under the cap.
- **C3.** A tile stopped by a press never reads as whole before a stream of it has ended clean. *False if* the complete sentence stands over such a tile.
- **C4.** A tile that the budget had cut keeps its mark through a press, and the line names the budget again at the next plan whose view holds that tile. *False if* it does not.
- **C5.** After a press and a move that has filled, the Cancel button and the Jobs row are gone. *False if* one stands while nothing runs or waits.

May not be said: anything about speed; macOS or Linux; that the line about the render budget is always right (§2.5, what is left); that a press stops the first load of an open; that a move made after a press, while no tile frame exists, is planned before that load ends.

## §2 The change

### §2.1 Product code: one statement, in the session

In `relinquishFill`, in the loop over `summary.cancelledInFlight`, the statement

```ts
if (!tilesEndedShort.has(tileKey)) canvas?.markTilePartial(tileKey);
```

becomes

```ts
tilesEndedShort.add(tileKey);
```

- **Why there.** It is the one place where a press meets the tiles it stopped. The record already has the two readers and the two ways out that the case needs (fact 6).
- **For a tile that brought no rows** the entry says nothing new: the tile is not on the map, so it is not whole. A clean end takes it out. A press adds three entries at most.
- **For a tile that had failed before** nothing changes: it is in the record already. The exception that the base has for it is no longer needed.
- **For a tile the budget had cut before** the mark stays as it is; nothing here clears one.

**Not chosen:**
- *Clear the latch at the press:* the next plan sets it again from the mark.
- *Let the queue run while there is room under the budget:* the view fills, and the line still names the budget until the next plan.
- *Let the latch ignore marks:* the line would then be silent where the budget did cut a tile.
- *A second kind of mark on the canvas:* the same outcome with a second record of what the session already keeps.

No change in the canvas's code, the manager, `residencyStatus.ts`, `App.tsx`, any constant or any string.

### §2.2 Comments, same commit
1. Session, the interface doc of `relinquishFill`: the clause that says it marks every stopped tile durably partial, with its exception.
2. Session, the comment inside the loop (it explains the mark and the exception).
3. Session, the doc of `tilesEndedShort`: "Tiles whose latest stream to end did not end `Completed`, written by `manager`'s `onTerminal`" gains the tiles a press stopped, written by `relinquishFill`.
4. Canvas, `tileResidentSet.ts`, the doc of `isTileCutShort` ("or a stream stopped before its end") and `WorkingCanvas.tsx`, the doc of `applyTileViewportContext` ("trimmed or stopped before its end"): the stop is the session's own, for the budget.
5. Manager, the doc of its `isTileResident` option ("the tiles whose latest stream failed").
6. Session, the comment at `tilesEndedShort.clear()` in `reissueUnrestricted` ("no failure stands") and the one at the accessor `isTileResident: isTileWhole` ("a tile whose latest stream failed"): each gains the tile a press stopped.
The doc of `fillActivity` in `residencyStatus.ts` rests on a queue that is frozen only without room. After this piece that is true of a press; it stays untrue in the case of §2.5, so it is not touched here.

### §2.3 Every order of events

"Rows" means that the stopped tile had delivered some.

| # | Order | What follows | Sentence; is it true |
|---|---|---|---|
| 1 | press, no tile had rows, then a move | the view fills; as today | stopped; then empty; then complete; true |
| 2 | press, a tile had rows, then a small move | today: three tiles, then held. After: the view fills, the stopped tile among them | today the budget line, untrue. After as 1 |
| 3 | as 2, a zoom out, or a move that keeps the tile in view | as 2 | as 2 |
| 4 | as 2, a move or a zoom in that leaves the tile behind, then back | today the fault returns on the way back. After: the tile is asked for on the way back | as 2 |
| 5 | as 2, with three missing tiles or fewer | today all end clean and the latch stands. After: no latch | today "… the render budget is full …", untrue. After: complete; true |
| 6 | press, a move, press again, a move | today at most three more tiles are asked for each time. After: the view fills | as 1 |
| 7 | the stopped tile had failed before the press | as today | as today |
| 8 | the budget had cut the tile before; its new ask is stopped by the press; then a move | the mark stands, the latch is set; as today | the budget line; true of that cut (§2.5) |
| 9 | the view after the move is truly over the budget | today: with a stopped tile in view, three tiles, then held with room left. After: the view fills until a batch is cut at the cap; that sets the latch, and later plans keep it by that tile's mark | empty while it fills, then the budget line, by then true; with " Filling is paused …" where tiles still wait, and with "… the render budget is full …" where none does |
| 10 | after 2, the stopped tile's new ask fails | today the budget line. After: the failed-part sentence; repair B leaves it as it is and tells the cause above the map | true |
| 11 | after 2, the new ask is refused before a stream starts, past its one retry | today the budget line. After: "… some areas were not loaded; pan or zoom to load them." | true |
| 12 | press, then Apply, Clear, a card change or Colour by | a new load empties the record and the marks; as today | true |
| 13 | press while the first load runs and no frame exists | no tile exists; as today | true |
| 14 | press while the first load runs and a frame exists | that load is stopped too. The canvas marks nothing for it here; it is marked only when it reached its row limit; as today | true |
| 15 | press, then the stopped tile leaves the view while its new ask runs | the tile's rows are let go, the record keeps the tile, the way back asks again | true |
| 16 | press, then rows of the stopped stream that were under way arrive | dropped by the manager, as today | true |
| 17 | as 2, then a zoom out to more tiles than one plan can ask for (more than 3 running and 512 waiting, or past the bound of the cover) | today the latch. After: what fits is loaded | "… some areas were not loaded; pan or zoom to load them."; true |
| 18 | press while a budget line stands, then a move that leaves the cut tile behind and keeps a stopped one | today the latch. After: the view fills | as 2 |
| 19 | a tile on the map with a lost row is asked for again and stopped before its first new batch, then a move | today it is marked, since it is on the map. After: asked for again | as 2 |
| 20 | as 2 and filled, then the map is made larger | as without a press: the added ground is not asked for | "… some areas were not loaded …"; true |
| 21 | a second press while the stopped tile waits in the queue | it is dropped from the queue; the record still holds it | as 6 |

**Is there an order that reads complete with rows missing?** By reading, none: `isFillComplete` reads `isTileWhole` for each tile of the cover, and the record holds the tile until a clean end.

### §2.4 The status bar, sentence by sentence (ADV-2026-12-25-06 item 6)

No sentence is reworded. When each is shown:

| Sentence | No longer shown | Shown newly, or sooner |
|---|---|---|
| "Showing N features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail." | after a press that stopped a tile with rows, at each later plan that keeps that tile in view, where the budget cut nothing (orders 2 to 6, 10, 11, 17 to 19) | nowhere; in order 9 it comes when a batch is cut, later than today |
| the same with " Filling is paused until the next pan or zoom." (**approved by the human**) | in the same orders, where the vertex count is near the cap | order 9, when the resumed fill meets the cap with tiles still queued; true then |
| the same with " Filling has finished for this view — the render budget is full; pan or zoom to see other areas." (**the human's**) | order 5; orders 10 and 11 with nothing queued | order 9, when the resumed fill ends at the cap with nothing queued; true then |
| "Showing all features in view. N features loaded, including any outside the view." | nowhere | when the view has filled after a press and a move (orders 2 to 6); today it does not come |
| "Filling has finished for this view — some areas were not loaded; pan or zoom to load them." (**approved by the human**) | nowhere | in place of the budget line: orders 11, 17 and 20: an ask refused, the plan's cover or queue at its limit, or the map made larger than the last plan's cover |
| "Filling has finished for this view, but part of this view failed to load; pan or zoom to retry." (approved with **the human's** own phrase "part of this view failed to load"); repair B leaves this sentence as it is | nowhere | order 10, in place of the budget line, for any tile of the moved view that fails |
| "Filling stopped — showing N features already loaded; the rest of this view was not loaded." and the one for a first load still running (**approved by the human; the second in the human's own trim**) | nowhere at a press while areas load; today the button also stands with nothing running, and a press there shows the first of them; after the piece no button stands there | nowhere |
| the empty line | nowhere | while the view fills after a press and a move |
| the sentence of the old arm, the budget line with a total (never reached), the two on a map that could not load data, and the one for a project's file | no change | no change |

Marked are the sentences the human worded or approved, by the comments of `residencyStatus.ts`. §8 item 10 holds for each.

### §2.5 What is left, and named
- **A tile that the budget did cut** still sets the latch while it is in view, also in a later view that needs less. A plan frees nothing by itself, so the vertex count, in which the rows outside the view count too, mostly stays near the cap: then nothing is asked for, the cut tile included. With headroom three areas are asked for and the rest is held. It ends when a move leaves the tile behind, or when its new ask ends clean and a move follows. By reading, a zoom in after a real cut meets it where the cut tile stays in view, and "Zoom in to see more detail" is the line's own advice. On main the source comment of item 107 of `KNOWN-LIMITATIONS.md` says it for a failed area; items 97 and 98 are the release branch's. This piece does not touch it. It goes to the advisor as a lead of its own, with both gates' word on whether the reading holds.
- **The node's two older cases:** the budget line that stays up through the fill that follows a plan under the latch, and the failed-part line that outlasts its cause.
- The Cancel piece's own list (its orders 8, 17, 21, 22 and 24). Its order 11 is this piece.

### §2.6 The human's three rules (2026-12-17)
- "Opening a tool never moves the map.": not touched; no line writes the camera.
- "Scrolling never changes a control that is not open.": not touched.
- "An operation says which records it will use, and how many when that is known, beside its button.": a press uses no records; the stopped sentence gives the count kept, as today.

### §2.7 The reopen conditions of ADR-028
- **Amendment 3, the first,** verbatim: "Evidence of a stuck-partial state that a real pan or zoom cannot exit reopens this as a defect." The advisor reads it as met if a pan or a zoom that keeps the stopped area in view does not end the state. By the run it does not: a zoom out and a move of 60 in 100 left it as it was. So this piece **answers a reopened Amendment 3**, and its dated note says so.
- **Amendment 2 (a)** says that future planning is unaffected by a Cancel. This piece makes that true of the case the runs show. **(b)** Both definitions stay. **(c)** Kept: the press still ends the standing of the last plan, and the record holds the stopped tile past the next one.
- **The two notes of 2026-12-22** (a lost row alone, a failure alone, raise no budget line): the note adds the third of the kind, a press alone. It changes the latch paragraph of both, which count a tile stopped before its end, and it supersedes them by name, as it does the passage of the Cancel piece's note on a stopped tile that had delivered rows.

### §2.8 Words
Fenced by the advisor after the build gates, from a clause table of each gate:
1. **ADR-028, a new dated note** at the end. Proposed:

> **Trigger.** After a Cancel had stopped a tile that had delivered rows, a move or a zoom that kept that tile in view asked for at most three tiles and held the rest, and the status named the render budget over a view within it. That met Amendment 3's first reopen condition. **What changes.** A tile stopped by a Cancel is kept in the session's record of tiles that ended short, beside those whose stream failed, and is no longer marked as cut short on the canvas. It is asked for again as any incomplete tile is, and the view does not read complete before a stream of it has ended clean. A Cancel alone therefore no longer sets the over-budget latch, and Amendment 2 (a)'s sentence that future planning is unaffected holds of the plans that follow a Cancel. **What it supersedes.** The latch paragraphs of the two notes of 2026-12-22: of the resident tiles the round's membership covers, the latch now counts those cut at the budget, and no tile for a user's stop alone. And, in the note on a Cancel that drops a waiting view, what it says of a tile that had delivered rows when a Cancel stopped it. **What does not change.** The latch still counts a tile that the budget cut, also through a Cancel. What a Cancel stops, the protection, the cover, the drain rule and the words of every status sentence are as before; when some of them are shown changes. **What is left.** A tile that the budget cut keeps the latch set while it is in view, also in a later view that needs less: without headroom nothing is asked for, with headroom at most three tiles are, and the rest waits. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **Reopen.** An over-budget status after a Cancel over a view in which the budget cut no tile, or a complete status over a tile that a Cancel stopped and no later stream finished, reopens this as a defect.

2. **`MANUAL-WALKTHROUGH.md`, row L3** ("Filling resumes for the newly exposed area"): untrue today after a press that stopped a tile with rows; **true again with this piece**, and not edited. A new Part, letters at the last main-in, two rows, written on a file that the repository makes (ADV-2026-12-25-09 item 4): an amendment before the build gates names that file and fits the rows' first step and the number 10000 to it. As drafted on the file of the runs, CB1: "Open `H.parquet` (not in the repository), apply `k = 1`, and click Cancel while areas are still arriving. The line says that filling stopped. Its number must be above 10000: at 10000 no area had brought rows, so apply again and repeat. Then drag the map a little. The line goes empty, the whole view fills, and the line then says that all features in view are shown; no line names the render budget, and Cancel is gone." CB2: "The same, with one notch of zoom out in place of the drag. Where the wider view is over the render budget, or has more areas than one plan can ask for, the line says that instead."
3. **`KNOWN-LIMITATIONS.md`:** no item is edited. Item 7 is true after a press with this piece; it stays untrue as a rule in the first case of §2.5. Items 56 and 107 (an area is asked for again within the budget) are true after a press again. Item 64 is not touched by it. Items 97 and 98 are the release branch's and not on main.

## §3 Fixtures
- **Tests:** the rig of `residency/candidateArmSession.failedTile.test.tsx` (`openRig`, `makeScene`, `planOne`, `smallMove`, `overBudgetEvents`), unchanged. The new tests stand at the end of that file in a second `describe`, "a tile stopped by a Cancel". One view is added in it: `S6`, a 4:3 box (the shape the map shows) over two rows and three columns, `7:7` to `7:9` and `8:7` to `8:9`: x from the edge between `7:7` and `7:8` less 0.3 of a cell to that edge plus 1.3, y from the lower edge of row 7 plus 0.4 to plus 1.6. It is reached by `rig.drain` with those six held, then `showExactly(scene.s)`, then `showExactly(s6)`. Set-up lines assert the cover, one query for T, T running, three tiles in flight and three queued. `smallMove` stays inside T; a small move over S6 is that view a little shrunk, inside the same cover.
- **App:** `H.parquet`, sha256 d87b65d811481e0d3ad764bc19fe91fe67af5f3237ce1dd254039825e2199f41, filter `k = 1`; not in the repository. If it is missing or its hash differs, stop.
- **Portability (R3):** no branch by system. macOS and Linux are not run in the app.

## §4 Tests and mutations

### §4.1 New

| Test | Steps | Asserts | Base | Red by |
|---|---|---|---|---|
| `stopped tile, K1: after a Cancel, a small move fills the view and no over-budget status comes` | S6 planned; T runs and has delivered row 3; three tiles wait; press; a small move inside the same cover; every stream answered | no `candidate-over-budget` event over the run; nothing queued, nothing tracked; two queries for T; the complete sentence | red | KA, KB |
| `stopped tile, K2: where nothing waits behind it, the line does not say that the render budget is full` | S planned; T has delivered row 3; press; a small move; T answered | two queries for T after the move, before it is answered; the complete sentence; no over-budget event | red | KA, KB |
| `stopped tile, K3: the view does not read complete before the stopped tile has ended clean` | first plan with T and V running, then S2; T has delivered row 3, V has ended clean with no rows; press; a move to SV, which leaves T behind (set-up: the complete sentence, T still on the map); a move back to S2; T's new stream held | two queries for T; before T ends: nothing shown, `isFillComplete()` false, no over-budget event; after it has sent rows 2, 3 and 4 and ended: complete, those rows there | red, by the budget line on the way back | KA, KB, KC |
| `stopped tile, K4: a tile the budget had cut keeps its line through a Cancel` | as F7 to the cut; the new ask runs; press; a small move that keeps T in view | an over-budget event after the move | green | KD |
| `stopped tile, K5: a second Cancel and a move fill the view too` | as K1 to the move; T's new stream delivers row 3 again; press again; a small move; every stream answered | as K1, with exactly three queries for T | red | KA, KB |

K4 is green on the base by reading; it guards against doing too much. K3 is red on the base by the budget line alone; its other half, no complete sentence, is what KB and KC turn red.

### §4.2 Existing tests

| Test | Change |
|---|---|
| `candidateArmSession.test.ts`, "marks every relinquish-cancelled tile durably partial (32a's rider …) …" | it writes down the mark. New name: "keeps every relinquish-cancelled tile incomplete until a stream of it ends clean (32a's rider: a user-stopped fill never reads as complete), and puts no partial mark on the canvas". It asserts that `markTilePartial` is not called and that, with a canvas that answers complete for every tile, `isFillComplete()` is false after the next plan until each stopped tile has ended; and that the next plan asks for the tiles of `cancelledInFlight` and for no tile the press dropped from the queue, since that canvas answers complete for those |
| `candidateArmSession.failedTile.test.tsx`, F12 | name and steps stay. Its recorded mutation M12 is made again against the new line, as KA, and its line observed afresh |
| `candidateArmSession.test.ts`, the test that begins "relinquished is never settled" | one comment only: it calls the stopped tile "durably partial"; it is now not whole by the session's record. No assertion changes |

No form and no document cites the old name, by a search of the tracked files at 567b716d1; two consult records do, and they stay as they are.

**Must stay green unedited:** every other test of the shell. By reading: `tileViewportStreamManager.test.ts` ("never mints a queued tile while overBudget is set …", "never touches overBudget …"), `WorkingCanvas.test.ts` ("past the bound, a resident partial tile …") and the Cancel piece's H1 to H4. One that turns red is a stop, not an edit.

### §4.3 Mutations, all in the session
- **KA:** in `relinquishFill`, `canvas?.markTilePartial(tileKey);` in place of the new statement. Red: K1, K2, K3, K5, F12, the renamed test.
- **KB:** there, the statement deleted. Red: K1, K2, K3, K5, the renamed test.
- **KC:** in `handleViewportChange`, `tilesEndedShort.clear()` beside `failedCoveringTerminals.clear()`. That line runs after the plan has read the record, so only a move away and back shows it. Red: K3, and F8, whose recorded mutation M1 this is.
- **KD:** in `relinquishFill`, `canvas?.markTileComplete(tileKey);` added after the new statement. Red: K4.
Each is made, run, seen red by an assertion that is not a set-up line, recorded with its message and the commit, and taken back. The report gives each changed line. A mutation that stays green stops the piece.

## §5 Runs, predictions, stops
The driver is the one of the run of record, `drive-back.mjs`; its hash is recorded again. It gains one printed line and no other change: the tiles that had a `tile-ingest` line before the press and have one again after the drag. **A start of R2 is valid** when that line names a tile: then the press had stopped a tile with rows. Such a tile is asked for again only then, and the instrument prints a line for each batch, also where every row is there already. A start in which it names none is void: it does not count towards the prediction, but every stop below applies to it, and its report names the tiles that had rows before the press and were in flight at it, as far as the instrument prints them; at most eight starts are made for the three.

| Run | When | Valid starts | Prediction |
|---|---|---|---|
| R1 | the base | none | the two runs of record speak for the base if no line of §0's facts changed; the base's line of record says so. If one did, two starts at the base |
| R2 | the head | 3, a press and a small drag | the whole view drawn, nothing queued, no sentence with "render budget" after the press, the complete sentence at rest, the Cancel button and the Jobs row gone |
| R3 | the head | 1 each, valid by the same rule: then a zoom out; a move of 60 in 100; a second press and a small drag | as R2 for the view then shown (the run of record filled this filter's whole file within the budget); after the zoom out also the sentence on areas not loaded, where the plan needed more tiles than it can ask for. A budget line counts as true only with a `tile-ingest` line after the press whose `overBudget` is true, printed beside it; without one it is a stop |
| R4 | the head, once each | `e2e:jobs`, `e2e:regression`, as `e2e/README.md` gives them | pass, unedited |

**What cannot invalidate:** any duration.

**Stops, to the advisor:** a start of R2 or R3 that ends with tiles queued and nothing in flight; the budget line where nothing was trimmed; a complete sentence with cells of the view not drawn; a failed suite; the need for a second product statement, a second product file or a string.

**Seen in the runs and not of this piece:** in one of two starts a press during the first load, before any row, was followed after the move by "Filling has finished for this view, but part of this view failed to load; pan or zoom to retry.", and the next move cleared it. The run does not print why the area failed. It goes to the advisor as a lead.

## §6 Instruments
vitest, the driver of §5, `verify-test-claims`, `verify-cites`, `verify-mutation`. No dev-only hook or trace is added.

## §7 Estimate and ceilings (added plus removed, from the merge base)

| File | Estimate | Ceiling |
|---|---|---|
| `residency/candidateArmSession.ts` | 24, of them 2 of code | 36, of them 2 of code |
| docs in `tileResidentSet.ts`, `WorkingCanvas.tsx`, `tileViewportStreamManager.ts` | 6 | 10 |
| `residency/candidateArmSession.failedTile.test.tsx` | 130 | 200 |
| `residency/candidateArmSession.test.ts` | 30 | 50 |
| ADR-028's note, the walkthrough's Part | 16 | 30 |

An overrun is class 8; this table is not edited. **Stop** at a second product statement, a line of code in a second product file, or 280 test lines.

## §8 Block on sight
1. Product code beside the one statement of §2.1.
2. A string of the app changed by a byte.
3. The line that names the render budget shown for a view within the budget after a press alone.
4. The Cancel button or the Jobs row standing after a press and a move while nothing runs or waits.
5. The complete sentence over a tile that a press stopped and no later stream finished.
6. The latch, the drain rule or `anyPartialInView` changed; a mark of the budget cleared by a press.
7. A test edited that §4.2 does not name.
8. A line of ADR-028 above the new note edited, or a clause of the note that the code does not bear.
9. A claim of speed.
10. A change of when a sentence of the human's is shown that §2.4 does not list.

## §9 Order and gates
**Must have merged first:** the Cancel piece. **Never beside another piece that changes the session file.** The two pieces meet in `relinquishFill`: that one adds its first statement, this one changes a later one; neither needs the other's line.

| Piece | Shared | Meaning |
|---|---|---|
| a larger map asks by itself | the session, ADR-028's end | after a press and an enlargement, its plan meets the same latch; with this piece it fills. Its form is not committed and does not name the case; its own gates take it up |
| the covering piece | the session: a line in `relinquishFill` | none against it, by reading |
| the release branch | `tilesEndedShort` came with the second twin, so the same statement would do there | the human's; nothing here touches the branch |

**Steps.** 1. Two form gates, each with §2.4 as its own two columns. 2. The form to the advisor before it is committed, with that list. 3. The form committed, the base line filled. 4. The tests: K1, K2, K3, K5 and the renamed test red, K4 green. 5. The statement and the comments; all green. 6. The mutations. 7. R2 to R4. 8. Two build gates. 9. The advisor fences the words of §2.8; they are committed. 10. Main taken in, a narrow read if a path was shared, a closing amendment of references.

**Posture:** (a) docs/09: changes nothing. (b) ADR-019 and ADR-020: change nothing; the same requests over the same channel, more of them after a press. (c) what the page may call and `capabilities/`: changes nothing.

## §10 Amendments

(empty)

### Amendment 1, 2026-12-26 (before any code; it names the base)

1. **The worker starts from** main at the commit that holds this amendment. The last merge of code in it is `3eca28ce166873faad51bc73feff73bc5542907c`, pull request 492, the piece on a Cancel inside the wait. Between the two stand records alone.
2. **What changed since the runs of record,** which were made at `a0dc4da81`. Under `canvas/` and `residency/` one product file changed, the session, and one is new, `residency/loadFailure.ts`. The session gained two things: a report of a failed load, given to the App once for each code (`tellLoadFailure`, called from the first look's end and from the manager's `onTerminal`; a tile the session stopped itself is not reported); and one statement in `relinquishFill`, `cancelViewportDebounce();`, which drops a view that waits when Cancel is pressed. The rest is comments.
3. **Every fact of §0 stands.** By a script, each line of the session that holds `markTilePartial`, `tilesEndedShort`, `isTileCutShort`, `isTileWhole`, `isTileComplete`, `hasPlanned`, `fits` or the latch is the same at both commits; the canvas, its tile set and the tile manager have the same bytes. The new statement does not touch the scene of R1: there the move comes after the press and starts a wait of its own.
4. **So the two runs of record speak for the base,** as §5 asks this line to say of R1. The one start at the base that ADV-2026-12-25-09 item 4 (i) orders on the walkthrough's file is made by the worker before any edit.

### Amendment 2, 2026-12-26 (written after results of the piece were seen; classes 1 and 2; before any further start of the app)

The first line says it: this amendment was written after results. Ordered by ADV-2026-12-26-15 (`state/directives/2026-12-26-advisor-ruling-adv-2026-12-26-15-after-a-cancel-a-move-the-three-points-of-its-runs-in-the-app.md`), on the build at `f51c9b690`, which is not published. §7's table is not edited.

**Results that stood when it was written.**
1. **R2, four starts at the head,** on the file of the runs: one valid by §5's rule, three void. The valid one ended as §5 predicts for R2. The three void ones named no tile, and none met a stop of §5; the build report gives for each what §5 asks of a void start.
2. **The start on the walkthrough's file, `polygons-100k.parquet`, at the base,** which ADV-2026-12-25-09 item 4 (i) ordered: the state was reached. A start before it was void, because the page registered no press.
3. **The same start at the head,** once: point 1 below.

**What it changes, before any further start.**
1. **The start on the walkthrough's file at the head is no stop, and it is recorded as what it is:** a start for which no prediction was written, read against order 9 of §2.3 after its result was seen. It is neither R2 nor R3, which are on the file of the runs. It ended with 115 tiles queued, none in flight, the Cancel button and the Jobs row standing, and the budget line with " Filling is paused until the next pan or zoom."; after the press the driver printed three `tile-ingest` lines whose `overBudget` is true, for the tiles 18:11, 18:12 and 18:13. Both build gates read the log of that start and say: whether it shows order 9 as this form writes it; whether each of the three batches was cut at the cap; whether the sentence is true where it is shown; and whether the Cancel button that stands there, with tiles waiting and none in flight under a real cut, stands as it did before the piece. §8 item 4 speaks of a view where nothing runs or waits, and here tiles wait. A gate that finds the button's standing there new with the piece brings it to the advisor.
2. **The driver, for R3.** §5 allows it one printed line and no other change; that line is in it. It changes once more, in two places:
   - (a) The gate in front of the later acts asks for what §5 calls valid, a line that names a tile, in place of the fault's state. At the head the fault's state is predicted not to come, so a gate that waits for it never opens.
   - (b) The third act, a second press and a small drag, presses while the fill after the first drag still runs: once the view is filled, no Cancel button stands. §5's line is printed again after the second drag. The act is valid by the first press; where the second press names no tile, the report says so.
   - Nothing else in the driver changes. Its sha256 before is `c51d701e2ecc772025319ca85e497698381f56b07769cf1748d1191a4764cbcb`; the report gives the one after, and both build gates read the difference, also that from the driver of the run of record.
3. **The numbers of starts.** R2 keeps its eight for the three, of which four are left. Each act of R3 has at most eight. Where R2 or an act does not reach its valid starts within them, the report says so, it goes to the advisor, and no further start is made.
4. **The rows of the walkthrough (§2.8 item 2).** The worker looks for the state on `polygons-100k.parquet`, with Part L's arm and level, under a filter that leaves the view within the render budget: one found by reading the generator that makes the file, and one a reader can type from the row. At most four starts at the base and four at the head.
   - Where the base shows the state and the head fills the view, an amendment of class 9 names the file and the filter and brings both rows fitted to them, before the build gates. The sentence on the number stays in the row only if on this file and filter the number tells whether an area had brought rows at the press.
   - Where it is not reached within those starts, there is no new Part. The form then says so in plain words, R2 and R3 are the evidence in the app, row L3 stands, and a node of the plan holds the missing rows.
   - A generator of its own is not made.
   - Both build gates say whether a standing row of Part L reads differently at the head, row L3 first.

**What it does not change.** §1's claims, the statement of §2.1, the tests and their mutations, R4, the ceilings, and every stop of §5 as it is written there for R2 and R3.

### Amendment 3, 2026-12-26 (class 5, scope narrowed: no new Part in the walkthrough; written after the results it names)

Ordered by ADV-2026-12-26-15 item 3, its last case (`state/directives/2026-12-26-advisor-ruling-adv-2026-12-26-15-after-a-cancel-a-move-the-three-points-of-its-runs-in-the-app.md`), and by point 4 of Amendment 2. §7's table is not edited.

1. **What was tried.** On `polygons-100k.parquet`, with Part L's arm and level, under the filter `id < 15000`: four starts on the base and four at `f51c9b690`. The report is `state/consults/gates/2026-12-26-after-a-cancel-a-move-fills-the-view-build-second-part-worker-report.md`.
2. **What came of it.** The state was not reached in any of the eight, and in none was Cancel pressed. The script pressed only once an area had brought rows while others were in flight and waiting, and that never held. At the head the areas brought no rows: under that filter the view was complete with the 10,000 rows of the first look. The starts on the base printed no count under the filter. So these starts say nothing about what a press and a move do on this file, neither for the fault nor for the repair, and the filter and the script are part of the reason.
3. **What follows.** The walkthrough gets no new Part. The evidence in the app is R2 and R3, on the file of the runs. Row L3 stands; both build gates say whether it, or another standing row of Part L, reads differently at the head. The node `walkthrough-rows-for-a-cancel-and-then-a-move` of the plan holds the missing rows. No generator is made.
4. **R2 and R3 have their valid starts within the numbers of Amendment 2:** R2 three in six starts; of R3 the zoom out two in six, the move of 60 in 100 one in four, the second press two in three.

**What it does not change.** §1's claims, the statement of §2.1, the tests and their mutations, the note for ADR-028, R2 to R4, the ceilings and the stops.

### Amendment 4, 2026-12-26 (the closing; classes 1 and 3; references alone, §7 not edited)

1. **Both build gates end PASS WITH NOTES** at `f51c9b690bf04032436bff8ceafb9f30a7e52d86`, nothing blocking: `state/consults/gates/2026-12-26-after-a-cancel-a-move-fills-the-view-build-gate-architect.md` and `state/consults/gates/2026-12-26-after-a-cancel-a-move-fills-the-view-build-gate-reviewer.md`. The words are ruled in ADV-2026-12-26-29 (`state/directives/2026-12-26-advisor-ruling-adv-2026-12-26-29-after-a-cancel-a-move-fills-the-view-the-words-after-both-build-gates.md`): the note for ADR-028, 2552 bytes, sha256 `56655e8b173d678e7e2f6d940f28cda72642d6188e5cf56edb9207eeacb8bedd`, under its heading, 200 bytes, sha256 `8bbbc959092bb6f77d61deaf36c4abdcd6601a8234006b51728ec51aee8e8668`, and the comment of `isTileCutShort`, 357 bytes, sha256 `8576ead512731d65b4acc3a05beebe122c990b9b16e603600eaa48faac409253`. The head is `76b7c9c414a7f561d6c95e7605d457fb3ebdba99`; after the gated head it holds these two commits and nothing else. Main was not taken in: no file of the piece changed on main since `ca8eb1a99cf1e200b8c2d6fb422405036f04186a`.
2. **The runs on the pull request, 496, at that head:** twelve checks, all completed with success, the shell workflow's among them. No run of the Rust workspace started, as the piece changes no Rust file.
3. **K5 under mutation KB** goes red on a line whose message begins "setup:", which §4.3 does not count. K1, K2, K3 and the renamed test go red under KB on their assertions and carry it.
4. **The helper `armSessionWithOutstandingTileWork`** takes an optional view, its default the old one. Mutation KC also reddens F9, which §4.3 did not predict.
5. **§2.4, the row of the stopped sentence:** over a view that the budget truly cut, the button still stands with nothing running, as before the piece.
6. **What the runs do not show.** In the valid starts of the zoom and of the large move, the small drag before them had already filled the view: a zoom or a large move straight after a press rests on K3 and on reading. In both valid starts of the second press that press named no tile with rows; K5 carries that case. Three void starts of the zoom were read while the view was still filling, so their ends were not seen.
7. **The start on the walkthrough's file at the head** (Amendment 2 point 1): both gates read its log and say that it shows order 9 as this form writes it, that each of the three batches was cut at the cap, that the sentence is true where it is shown, and that the Cancel button standing there is not new.
8. **One test of the notices ran past its own time limit** in the reviewer's whole run of the shell's suite, with no assertion failed. The piece touches no file there. By ADV-2026-12-26-27 item 2 (`state/directives/2026-12-26-advisor-ruling-adv-2026-12-26-27-the-notice-determinism-test-past-its-time-limit-the-node-opens-again.md`) it does not hold this piece.
9. **Sizes:** added plus removed, from the base to the head: the session 31 of 36; the documents in three product files 6 of 10; the test of failed tiles 127 of 200; the session's test 35 of 50; the entry in ADR-028 4 of 30. No ceiling is passed.

**2026-12-26, on order 20 of §2.3** (ADV-2026-12-26-34 item 8; `state/directives/2026-12-26-advisor-ruling-adv-2026-12-26-34-the-form-of-the-sixth-v0-2-twin-after-both-form-gates.md`): by the architect's reading at the form gate of the sixth v0.2 twin (`state/consults/gates/2026-12-26-v0-2-twin-6-after-a-cancel-a-move-fills-the-view-form-gate-architect.md`), a map made larger after the press and the move is asked for, and not left out as this form says. No code and no test rests on that order.
- Row K4, `governance/forms/frontends/AFTER-A-CANCEL-A-MOVE-FILLS-THE-VIEW-FULL-PREREGISTRATION.md:183 @ dc6e70c7d13ddc01dd4a2b85c4cfb6741e688d42 sha256:ed66593e9945d0c6b671664c494fc605630dc80db530e97be9a2329020f4d472`, is superseded by the form of an area cut at the render budget, section 4.2: the test is now `stopped tile, K4: a tile the budget had cut is asked for at the move after a Cancel where the view has room`.
