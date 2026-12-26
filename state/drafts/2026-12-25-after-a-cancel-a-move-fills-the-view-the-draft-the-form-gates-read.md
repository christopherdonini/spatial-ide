*Draft, not in force: the full form as both form gates read it. The text begins after the next empty line and is 26829 bytes, sha256 c16767afce9cdf44b00bc58511ed09caa522b3af98522006993af1a3d108557b.*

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
4. A mark goes only when a new stream of that tile ends clean and untrimmed. That stream waits in the held queue. This is the deadlock.
5. The latch is worked out again only by a plan. So where three tiles or fewer are missing, all end clean, the marks go, and the latch still stands: the line then adds that filling has finished and the render budget is full.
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
- **C4.** A tile that the budget had cut keeps its mark through a press, and the line still names the budget then. *False if* it does not.
- **C5.** After a press and a move that has filled, the Cancel button and the Jobs row are gone. *False if* one stands while nothing runs or waits.

May not be said: anything about speed; macOS or Linux; that the line about the render budget is always right (§2.5, what is left); that a press stops the first load of an open.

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
| 9 | the view after the move is truly over the budget | the vertex count sets the latch; as today | the budget line; true |
| 10 | after 2, the stopped tile's new ask fails | today the budget line. After: the failed-part sentence, or repair B's | true |
| 11 | after 2, the new ask is refused before a stream starts, past its one retry | today the budget line. After: "… some areas were not loaded; pan or zoom to load them." | true |
| 12 | press, then Apply, Clear, a card change or Colour by | a new load empties the record and the marks; as today | true |
| 13 | press while the first load runs and no frame exists | no tile exists; as today | true |
| 14 | press while the first load runs and a frame exists | that load is stopped too. The canvas marks nothing for it here; it is marked only when it reached its row limit; as today | true |
| 15 | press, then the stopped tile leaves the view while its new ask runs | the tile's rows are let go, the record keeps the tile, the way back asks again | true |
| 16 | press, then rows of the stopped stream that were under way arrive | dropped by the manager, as today | true |

**Is there an order that reads complete with rows missing?** By reading, none: `isFillComplete` reads `isTileWhole` for each tile of the cover, and the record holds the tile until a clean end.

### §2.4 The status bar, sentence by sentence (ADV-2026-12-25-06 item 6)

No sentence is reworded. When each is shown:

| Sentence | No longer shown | Shown newly, or sooner |
|---|---|---|
| "Showing N features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail." | after a press that stopped a tile with rows, at each later plan that keeps that tile in view, where the budget cut nothing (orders 2 to 6, 10, 11) | nowhere |
| the same with " Filling is paused until the next pan or zoom." | in the same orders, where the vertex count is near the cap and the plan still fits | nowhere |
| the same with " Filling has finished for this view — the render budget is full; pan or zoom to see other areas." (**the human's**) | order 5 | nowhere |
| "Showing all features in view. N features loaded, including any outside the view." | nowhere | when the view has filled after a press and a move (orders 2 to 6); today it does not come |
| "Filling has finished for this view — some areas were not loaded; pan or zoom to load them." | nowhere | order 11, in place of the budget line |
| "Filling has finished for this view, but part of this view failed to load; pan or zoom to retry." and what repair B shows in its place | nowhere | order 10, in place of the budget line |
| "Filling stopped — showing N features already loaded; the rest of this view was not loaded." and the one for a first load still running | nowhere | nowhere |
| the empty line | nowhere | while the view fills after a press and a move |

### §2.5 What is left, and named
- **A tile that the budget did cut** still sets the latch while it is in view, also in a later view that has room. The queue is then held in the same way, until a move leaves the tile behind or its new ask ends clean and a move follows. Item 98 of `KNOWN-LIMITATIONS.md` says so for the second ask of a failed tile. By reading, a zoom in after a real cut can meet it too, and "Zoom in to see more detail" is the line's own advice. This piece does not touch it. It goes to the advisor as a lead, with both gates' word on whether the reading holds.
- **The node's two older cases:** the budget line that stays up through the fill that follows a plan under the latch, and the failed-part line that outlasts its cause.
- The Cancel piece's own list (its orders 8, 17, 21, 22 and 24). Its order 11 is this piece.

### §2.6 The human's three rules (2026-12-17)
- "Opening a tool never moves the map.": not touched; no line writes the camera.
- "Scrolling never changes a control that is not open.": not touched.
- "An operation says which records it will use, and how many when that is known, beside its button.": a press uses no records; the stopped sentence gives the count kept, as today.

### §2.7 The reopen conditions of ADR-028
- **Amendment 3, the first,** verbatim: "Evidence of a stuck-partial state that a real pan or zoom cannot exit reopens this as a defect." The advisor reads it as met if a pan or a zoom that keeps the stopped area in view does not end the state. By the run it does not: a zoom out and a move of 60 in 100 left it as it was. So this piece **answers a reopened Amendment 3**, and its dated note says so.
- **Amendment 2 (a)** says that future planning is unaffected by a Cancel. This piece makes that true of the case the runs show.
- **The two notes of 2026-12-22** (a lost row alone, a failure alone, raise no budget line): the note adds the third of the kind, a press alone.

### §2.8 Words
Fenced by the advisor after the build gates, from a clause table of each gate:
1. **ADR-028, a new dated note** at the end. Proposed:

> **Trigger.** After a Cancel had stopped a tile that had delivered rows, a move or a zoom that kept that tile in view filled three tiles and held the rest, and the status named the render budget over a view within it. That met Amendment 3's first reopen condition. **What changes.** A tile stopped by a Cancel is kept in the session's record of tiles that ended short, beside those whose stream failed, and is no longer marked as cut short on the canvas. It is asked for again by the next plan that covers it, and the view does not read complete before a stream of it has ended clean. A Cancel alone therefore no longer sets the over-budget latch, and Amendment 2 (a)'s sentence that future planning is unaffected holds of the plans that follow a Cancel. **What does not.** The latch still counts a tile that the budget cut, also through a Cancel. What a Cancel stops, the protection, the cover, the drain rule and every sentence are unchanged. **What is left.** A tile that the budget cut holds the queue while it is in view, also where the view now has room. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **Reopen.** An over-budget status after a Cancel in a view in which no batch was trimmed and the vertex count is under the cap, or a complete status over a tile that a Cancel stopped and no later stream finished, reopens this as a defect.

2. **`MANUAL-WALKTHROUGH.md`, row L3** ("Filling resumes for the newly exposed area"): untrue today after a press that stopped a tile with rows; **true again with this piece**, and not edited. A new Part, letters at the last main-in, two rows: CB1, the file of the runs, Apply, Cancel while areas load, one small drag: the view fills whole and the complete sentence comes; CB2, the same with a zoom out. ____ (the words at the gates).
3. **`KNOWN-LIMITATIONS.md`:** items 7, 97 and 98 stay as they are. ____ (the gates say of each whether it is true after the piece).

## §3 Fixtures
- **Tests:** the rig of `residency/candidateArmSession.failedTile.test.tsx` (`openRig`, `makeScene`, `planOne`, `smallMove`, `overBudgetEvents`), unchanged. The new tests stand at the end of that file in a second `describe`, "a tile stopped by a Cancel". One view is added in it: `S5`, a box that meets five tiles, so that two wait in the queue behind three running ones; a set-up line asserts the cover.
- **App:** `H.parquet`, sha256 d87b65d811481e0d3ad764bc19fe91fe67af5f3237ce1dd254039825e2199f41, filter `k = 1`; not in the repository. If it is missing or its hash differs, stop.
- **Portability (R3):** no branch by system. macOS and Linux are not run in the app.

## §4 Tests and mutations

### §4.1 New

| Test | Steps | Asserts | Base | Red by |
|---|---|---|---|---|
| `stopped tile, K1: after a Cancel, a small move fills the view and no over-budget status comes` | S5 planned; T runs and has delivered row 3; two tiles wait; press; a small move; every stream answered | no `candidate-over-budget` event over the run; nothing queued, nothing tracked; two queries for T; the complete sentence | red | KA |
| `stopped tile, K2: where nothing waits behind it, the line does not say that the render budget is full` | S planned; T has delivered row 3; press; a small move; T answered | the complete sentence; no over-budget event | red | KA |
| `stopped tile, K3: the view does not read complete before the stopped tile has ended clean` | S2 planned; T has delivered row 3, V has ended; press; a small move; V needs nothing; T's new stream held | before T ends: nothing shown, `isFillComplete()` false; after it: complete, rows 2, 3 and 4 there | green | KB, KC |
| `stopped tile, K4: a tile the budget had cut keeps its line through a Cancel` | as F7 to the cut; the new ask runs; press; a small move that keeps T in view | an over-budget event after the move | green | KD |
| `stopped tile, K5: a second Cancel and a move fill the view too` | as K1 to the move; press again with a tile that has rows; a small move; every stream answered | as K1; three queries for that tile at most | red | KA |

K3 and K4 are green on the base by reading; they guard against doing too much.

### §4.2 Existing tests

| Test | Change |
|---|---|
| `candidateArmSession.test.ts`, "marks every relinquish-cancelled tile durably partial (32a's rider …) …" | it writes down the mark. New name: "keeps every relinquish-cancelled tile incomplete until a stream of it ends clean (32a's rider: a user-stopped fill never reads as complete), and puts no partial mark on the canvas". It asserts that `markTilePartial` is not called and that, with a canvas that answers complete for every tile, `isFillComplete()` is false after the next plan until each stopped tile has ended |
| `candidateArmSession.failedTile.test.tsx`, F12 | name and steps stay. Its recorded mutation M12 is made again against the new line, as KA, and its line observed afresh |

No form and no document cites the old name, by a search of the tracked files at 567b716d1; two consult records do, and they stay as they are.

**Must stay green unedited:** every other test of the shell. By reading: `tileViewportStreamManager.test.ts` ("never mints a queued tile while overBudget is set …", "never touches overBudget …"), `WorkingCanvas.test.ts` ("past the bound, a resident partial tile …") and the Cancel piece's H1 to H4. One that turns red is a stop, not an edit.

### §4.3 Mutations, all in the session
- **KA:** in `relinquishFill`, `canvas?.markTilePartial(tileKey);` in place of the new statement. Red: K1, K2, K5, F12, the renamed test.
- **KB:** there, the statement deleted. Red: K3, the renamed test.
- **KC:** in `handleViewportChange`, `tilesEndedShort.clear()` beside `failedCoveringTerminals.clear()`. Red: K3.
- **KD:** there, `canvas?.markTileComplete(tileKey);` added after the new statement. Red: K4.
Each is made, run, seen red by an assertion that is not a set-up line, recorded with its message and the commit, and taken back. The report gives each changed line. A mutation that stays green stops the piece.

## §5 Runs, predictions, stops
The driver is the one of the run of record, `drive-back.mjs`; its hash is recorded again. It gains one printed line and no other change: the tiles that had a `tile-ingest` line before the press and have one again after the drag. **A start of R2 is valid** when that line names a tile: then the press had stopped a tile with rows. Such a tile is asked for again only then, and the instrument prints a line for each batch, also where every row is there already. A start in which it names none is void and shows nothing; at most eight starts are made for the three.

| Run | When | Valid starts | Prediction |
|---|---|---|---|
| R1 | the base | none | the two runs of record speak for the base if no line of §0's facts changed; the base's line of record says so. If one did, two starts at the base |
| R2 | the head | 3, a press and a small drag | the whole view drawn, nothing queued, no sentence with "render budget" after the press, the complete sentence at rest, the Cancel button and the Jobs row gone |
| R3 | the head | 1 each, valid by the same rule: then a zoom out; a move of 60 in 100; a second press and a small drag | as R2 for the view then shown, or the budget line with a vertex count over the cap, which is said beside it |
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

**Steps.** 1. Two form gates, each with §2.4 as its own two columns. 2. The form to the advisor before it is committed, with that list. 3. The form committed, the base line filled. 4. The tests: K1, K2, K5 and the renamed test red, K3 and K4 green. 5. The statement and the comments; all green. 6. The mutations. 7. R2 to R4. 8. Two build gates. 9. The advisor fences the words of §2.8; they are committed. 10. Main taken in, a narrow read if a path was shared, a closing amendment of references.

**Posture:** (a) docs/09: changes nothing. (b) ADR-019 and ADR-020: change nothing; the same requests over the same channel, more of them after a press. (c) what the page may call and `capabilities/`: changes nothing.

## §10 Amendments

(empty)
