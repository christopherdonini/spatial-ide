# frontends/shell: the status line reads the view shown, not only the view planned — full form, all four gates

*Node: `after-an-automatic-fit-a-larger-window-shows-area-never-asked-for-under-the-complete-sentence`. Drafted by the architect agent on the custodian's brief, by reading at main c902f17f2a8483cd3f80626d0075c804fe258d40. Every outcome is a prediction. Committed before any code; append-only. An amendment made after an outcome was seen says so in its first line. §10 opens empty. Branch: `cut/the-line-reads-the-view-shown`.*

**Base:** main after the first-look piece (row 34, choice 1) has merged. Its full commit id, filled by a line of record before the first commit of code: ____. The twelve facts of §0 are read again there. A fact that no longer holds stops the piece.

Shell paths are under `frontends/shell/src/`. "Session" is `residency/candidateArmSession.ts`, "canvas" is `canvas/WorkingCanvas.tsx`. "The first look" is the session's untiled query. "The complete sentence" begins "Showing all features in view." "The not-loaded sentence" is the constant `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT`.

## §0 Disclosure

**Authority.** ADV-2026-12-23-33 and ADV-2026-12-23-38 (`state/directives/`), and what they name: ADV-2026-12-23-24 part A; ADV-2026-12-23-25 items 1 and 3; docs/01 principles 7 and 8; ADR-010 rule 5; ADR-028 Amendment 2 (c) and its reopen condition (2); ADR-006 class 1.

**Evidence for the grade, not authority.** Two runs of the app, three tries each, with the same figures:
- `state/consults/2026-12-23-a-larger-window-after-an-automatic-fit-the-run-on-the-base-tester-report.md`
- `state/consults/2026-12-23-a-larger-window-after-an-automatic-fit-the-run-on-the-release-branch-tester-report.md`

After the enlargement 34,219 of 72,593 features in view were not drawn, the complete sentence stood, and no request was sent. The mechanism was first read in `state/consults/2026-12-23-a-larger-window-after-an-automatic-fit-the-architects-paper.md`.

**Facts, each read in the code at the commit above**
1. `fitToExtent` without a report, and `resetFitForNewGeneration` with or without `keepCamera`, set `lastQueriedRef` to null (canvas). `reportViewport` alone writes a box into it.
2. With a null `lastQueriedRef`, `viewportAfterResize` (`canvas/viewportBbox.ts`) answers `none`. `onResize` then only calls `onViewShown`. A size of zero tells nothing.
3. When the larger box lies inside the area last asked for, the answer is `within`. Only `onViewportWithinLastQuery` is called, and nothing is asked.
4. `App.tsx` gives `onViewShown` the function `showBox`, which writes the view-box store. The session is told nothing by either call.
5. `isFillComplete` (session) loops over `lastCoveringTileKeys`, the cover of the last plan. It never reads the view shown.
6. `emitResidencyStatus` decides in this order: over budget, failed, not loaded, not at rest, complete. `settledState` (`residency/residencyStatus.ts`) needs `hasPlanned`, no waiting change, no tracked tile and no running look before it calls a view settled.
7. The first look carries the limit `UNTILED_FIRST_LOOK_ROW_LIMIT`. At its end, `untiledRowsSeen` at or over that limit marks `INITIAL_TILE_KEY` partial.
8. A look can carry an area: after a refused Apply, `applyFilter` (`App.tsx`) reissues with the last viewport box.
9. Once a tile frame exists, a Cancel clears the session's hold on the look, so that look's terminal is not `wasCurrent`. Before one exists the look runs on and stays current. Either way the Cancel sets `hasPlanned` false.
10. `coveringIndexRanges` (`canvas/tileGrid.ts`) gives a box's cell ranges by arithmetic alone. The session's grid frame and level do not change within a session.
11. A batch the canvas cannot take throws, and `streaming/adapterWs.ts` then ends the stream with a kind other than `Completed`.
12. `candidateSessionRef.current` is set before the first look is issued and before a saved view is applied. It is null on the baseline arm.

**Not read:** docs/09, ADR-019, ADR-020, the engine, the kernel, the fixture. The row order of the file is the paper's reading and the runs' observation.

**Not run by anyone so far:** a saved view, the Colour-by refill, an Apply before the enlargement, a changed display scale, a closed Inspector, on this file. Those ways in rest on reading.

## §1 Claims

Each holds in the harness of §3, for a session within the render budget unless it says otherwise.
- **C1.** The complete sentence does not stand at rest over a shown view that needs a cell outside the cover of the last plan, but for C3. *Falsified by* A1 to A3, V1, V3, V4, V6, V7, V8, V13, V16 or V19.
- **C2.** A change of size after an unreported view sends no request, as before. Item 39's exception stays as the human wrote it. *Falsified by* V1, V15, or A1 to A3.
- **C3, the exemption.** Where the first look asked for no area, ended clean below its row limit, and its rows are whole, the complete sentence stays at any size. *Falsified by* V2 or V9.
- **C4.** When the shown view lies inside the cover again and every tile of that cover is whole, the complete sentence comes back without a request. After a move it comes back when that view is filled. *Falsified by* V1, V15 or V17.
- **C5.** No other sentence is displaced: a failure, over budget, a stop, a fill under way, an ended session. *Falsified by* V10 to V14.
- **C6.** A run of sizes sends one status for each change of the answer. A growth inside the cover sends none. *Falsified by* V5 or V15.
- **C7.** C1 holds too for a growth inside an area that was reported but never planned. *Falsified by* A4.

**Not claimed:**
- any speed;
- that the added ground is filled, or that the app knows it holds features;
- that the complete sentence is right during a drag and in the short wait after it (the declared gap in the comment of `residencyStatusText` stays);
- how often the fault happened;
- `release/v0.2` or v0.1.0;
- the baseline arm;
- what a change of display scale does to the canvas's size, before §5's observation.

## §2 The change

**2.1 `canvas/tileGrid.ts`.** A new function beside `coveringIndexRanges`: `coverContains(frame, level, planned, shown)`. It is true when every cell the box `shown` needs is among the cells the box `planned` needs. It compares two pairs of ranges and holds no loop. It is written as four "is inside" comparisons, so a `shown` box that is not finite answers false. Nothing is claimed for a `planned` box that is not finite: its cover is cut at the bound, and that alone keeps the complete sentence away.

**2.2 The session.** Three variables, one reader, one method.

```ts
let plannedBox: AuthoritativeBbox | null = null; // the box of the last plan
let shownBox: AuthoritativeBbox | null = null;   // told by the canvas without a request; null: the newest view was reported
let lookDeliveredAll = false;                    // this generation's look asked for no area and ended clean below its limit

function shownViewIsPlanned(): boolean {
  if (canvas === null || shownBox === null || plannedBox === null || manager.gridFrame === null) return true;
  if (coverContains(manager.gridFrame, manager.activeLevel, plannedBox, shownBox)) return true;
  if (!lookDeliveredAll) return false;
  return canvas.isTileCompleteInCandidateSet(INITIAL_TILE_KEY) ||
    (untiledRowsSeen === 0 && !canvas.isTileResidentInCandidateSet(INITIAL_TILE_KEY));
}
```

- `isFillComplete` returns false when `shownViewIsPlanned()` is false, before its loop over tiles.
- `viewShown(bbox)`, a new member of `CandidateArmSession`, returns at once when the session is stopped or ended. Else it reads the answer, stores the box, reads the answer again, and calls `emitResidencyStatus()` only when `hasPlanned` is true and the answer changed.
- `handleViewportChange` stores `plannedBox` when the outcome is `planned`. It does not touch `shownBox`.
- `onViewportChanged` sets `shownBox` to null: the view shown is the one just reported.
- The look's `onTerminal`, after the partial mark and before any status or plan, and only when `wasCurrent`: `lookDeliveredAll = bbox === null && terminal.kind === "Completed" && untiledRowsSeen < UNTILED_FIRST_LOOK_ROW_LIMIT`.
- `reissueUnrestricted` sets `lookDeliveredAll` to false beside `untiledRowsSeen = 0`.
- The comments of `isFillComplete` and of the not-loaded branch in `emitResidencyStatus` name the new cause.

**The one place of the exemption** is `shownViewIsPlanned`. What it reads is the ruling's condition, clause by clause:

| Clause | Read from |
|---|---|
| ended | set only in the look's terminal; false from each reissue |
| clean | `terminal.kind === "Completed"`; a batch that could not be taken ends otherwise (fact 11) |
| of this generation, not stopped | `wasCurrent` (fact 9) |
| below its row limit | `untiledRowsSeen` against the limit, and the partial mark beside it (fact 7) |
| its rows are whole | `isTileComplete` of the look's entry, read at the call: false after a trim, a lost row or an eviction. No row at all: nothing seen and no entry |
| **it asked for no area** | `bbox === null`. Taken by ADV-2026-12-23-38 item 1. Without it the look of fact 8 would claim the whole file while it had asked for one area |

**2.3 `App.tsx`.** The handlers of `onViewShown` and `onViewportWithinLastQuery` also call `candidateSessionRef.current?.viewShown(bbox)`, behind the guard `showBox` has: the canvas's dataset is the admitted one. `showBox` itself is unchanged, since `onViewportChanged` uses it too. The comment that says the box is written "and nothing else" is corrected.

**2.4 When things cross in time**
- **Often?** At most one status for each crossing of the cover's edge. Between crossings a resize costs a few range computations.
- **docs/01 principle 7.** `onResize` stays free of loops over tiles. Outward, the new check stands before the loop. Inward, the existing single pass over the last cover runs once, at the crossing. Where the exemption is read, `isTileComplete` walks the look's lost ids, which are normally none and always fewer than the row limit.
- **A resize inside the wait of a fitted view.** The larger box is stored, the older plan then runs, and the line is judged by both. That is why a plan does not write the shown box (V6).
- **A drag.** It reports each view, so the stored box is cleared and no status is sent, as today. A resize in the middle of it that crosses the edge finds a change waiting and takes the standing sentence away until the plan.
- **A reissue or a Clear.** The box stays, since the camera has not moved. `hasPlanned` is false, so nothing is sent. The next plan is judged by the newest box.
- **After a Cancel.** `hasPlanned` is false: nothing is sent, and the stopped sentence stands.
- **End of session.** `viewShown` returns at once.
- **A map with no size.** A size of zero tells nothing, so the last box stands. If the automatic fit comes while the map has no size, the canvas tells a box of one pixel's shape. Where an earlier plan exists, the line is then judged by it, and is cautious when that box lies outside. Where none exists, the line stays silent until a move, as today.
- **Inside `pushTileBatch`.** The fit calls `onViewShown` while the stream that brought the batch still runs, so no settled sentence can be sent from there.

**2.5 The five ways in, and a sixth**

| Way in | How the canvas tells it | Test |
|---|---|---|
| a larger window | `none`, so `onViewShown` | A1, V1 |
| a closed region or a dragged splitter | the same; only the width grows | A2 |
| a window restored to a larger size | the same, after a size of zero | V3 |
| a saved project's view | `applyView` does not report; then the same | V4 |
| the Colour-by refill | the reset clears `lastQueriedRef`; then the same | A3 |
| a map made smaller and larger again inside a reported area that was never planned | `within` | A4 |

The sixth was found while drafting. On a first open: the map fits, the user pans while the look still runs, the wait ends with no tile frame, the window is made smaller, the look's end plans the smaller view, and the window grows back.

**Display scale:** no code. The line reads the canvas's CSS client size. §5 says what is observed.

**2.6 The Colour-by refill and item 39: no code, since keeping the area is not sound.**
- **Who writes and clears it:** `reportViewport` writes `lastQueriedRef`; an unreported fit or view, and every `resetFitForNewGeneration`, clear it (fact 1).
- **What a refill does:** it cancels the wait, clears the tiles and `hasPlanned`, and starts a look. The look's end plans only the box then shown.
- **The order that breaks it:** the user pans with a large map, so the area is L. The map is made smaller; L stays. A refill that kept L would plan the small view only. The map then grows back inside L: the canvas answers `within` and asks for nothing, though this generation never asked for the rest of L. Shrinking during the look gives the same.
- So a kept box can name an area this generation has not asked for. `lastQueriedRef` stays as it is. C1 keeps the line true there (A3).

**2.7 The string section.** No string is added or changed. The constant is `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT` in `residency/residencyStatus.ts`; verbatim: "Filling has finished for this view — some areas were not loaded; pan or zoom to load them." It now also shows when the view shown needs a cell the last plan did not ask for, within budget, at rest, with no failure. Its doc comment gains that cause. Both build gates say of each row, true or not:

| Words | Why true in the new case |
|---|---|
| "Filling has finished" | nothing is tracked, no look runs, no change waits: `settledState` |
| "for this view" | nothing more comes for the shown view without a move. The loosest words: the filling was of the planned view |
| "some areas were not loaded" | at least one cell of the shown view was not in the last plan. It says areas, not features. Rows of the first look may be drawn there. Not true, and the next row with it, where an earlier, wider plan of the same generation still holds every added tile: the declared cost, said in the limitation (§2.9) |
| "pan or zoom to load them" | every move is reported, and its plan covers the whole shown view |

**2.8 ADR-028: a note is needed,** since reopen condition (2) is met by the runs. Appended at the end of the ADR, in words the advisor fences, under the heading `## Appended note, <date> (the advisor's ruling under the delegation of 2026-11-13): the complete sentence also needs the view shown to lie inside the cover of the last plan`. Both build gates say of every clause true or not. Proposed:

> **Trigger.** Amendment 2's reopen condition (2) is met: in two runs of the app (`state/consults/2026-12-23-a-larger-window-after-an-automatic-fit-the-run-on-the-base-tester-report.md` and `state/consults/2026-12-23-a-larger-window-after-an-automatic-fit-the-run-on-the-release-branch-tester-report.md`), a window was enlarged after an automatic fit, and the complete sentence stood over ground that was never asked for. The piece `after-an-automatic-fit-a-larger-window-shows-area-never-asked-for-under-the-complete-sentence` is the answer. **What changes.** At rest and within the render budget, the complete sentence also needs every cell of the view shown to be in the cover of the last plan: the completeness check now reads the view shown beside the set that Amendment 3 names. It does not need this where the first look asked for no area, ended clean below its row limit, and its rows are whole. Where the need is not met, the "not loaded" sentence stands, or the failed-load sentence where a load failed. The complete sentence comes back when the view shown lies inside that cover again and every tile of the cover is whole. **What does not.** No request is added. The latch, the protection, the cover and the fit are unchanged, and so is the order of the sentences. **What is left.** The added ground is still not asked for until the next move or the next first look. The app does not know whether that ground holds features, so the "not loaded" sentence can stand past the edge of the data. It can also stand over tiles an earlier, wider plan still holds. During a move and the wait after it, the sentence that stood before stays, as before, unless the size of the map changes in that time and brings the view shown out of that cover or back into it: a sentence within the render budget can then be withdrawn, and nothing takes its place until the fill comes to rest or another status is sent. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **Reopen.** The complete sentence at rest over a view that needs a cell outside the last plan's cover, when no first look of that generation delivered every row that passes, reopens this as a defect.

The note of 2026-12-23 on the fitted view stays true, its sentence on an enlarged window included. The Decision, Amendments 1, 3 and 4 and the other notes speak of tiles and the latch, and are not touched.

**2.9 KNOWN-LIMITATIONS.md: one new item,** under the next free number, in the section on main since v0.1.0. A draft for the advisor's fence:

> **N. When the map is made larger after it has fitted itself to the data, the status line can say that some areas were not loaded although every feature in view is drawn.**
>     In the cases item 39 names, and in a few others, such as after a new Colour by column has made the map load its features again, a larger map asks for nothing new until the next pan or zoom. When the larger map shows ground outside the area the app asked for last, the line can then say *"Filling has finished for this view — some areas were not loaded; pan or zoom to load them."* The app does not check whether features lie on that ground, so the sentence also shows when the map was enlarged past the edge of the data. It can also show where the added ground is in fact loaded: after a filter was applied, cleared or changed and the map was panned or zoomed before the new features arrived, the map can still hold ground from before it fitted itself. The sentence does not show for this reason where the app's first load asked for the whole file, came to its end with fewer than 10,000 features that pass the filter, and the map still holds them all. A small pan or zoom loads what is missing, and the line then speaks of the whole view. Making the map smaller again, back to the size it had, brings the earlier sentence back.

Its source comment names this form and the ruling, and gives the case behind the sentence on ground that is in fact loaded: an automatic fit replaced a wider planned view, some tiles of that view are still held, and every added cell is one of them. The orders: an Apply, a Clear, a card change or a refused Apply, then a pan or zoom to a view wider than the matches before the first row has come, then the fit, then a larger map; the same with a Cancel, a failed first look or a Colour-by refill between the filter and the move. After a Cancel, a failed look or a look that asked for an area any number of features will do; else at least 10,000 pass. It also names two cases the text leaves out: a first load that asked for one area, after a filter was refused, gives no exemption; and a map made smaller and then larger again inside an area reported but never planned asks for nothing. Items 39 and 64 need no pointer, and no word of the human's in them changes.

**2.10 Boundaries**
- **Not edited:** the canvas; `streaming/tileViewportStreamManager.ts`; `canvas/tileResidentSet.ts`; `canvas/tileIngest.ts`; `canvas/viewportBbox.ts`; every string; any existing test but for two tests added to `canvas/tileGrid.test.ts`; `engine/`, `kernel/`, `protocol/`, `renderer/`.
- **The seam** is canvas to App to session. Its product caller is `App.tsx`. A1 to A4 prove it through the real App, the real canvas and the real session.
- **Posture.** docs/09: changes nothing; no file of the kernel, the engine, the protocol or `capabilities/` is touched. The data plane's admission of a consumer (ADR-019, ADR-020): changes nothing, by the file list. The page's calls: changes nothing; the same commands with the same arguments.
- **The human's three rules** of 2026-12-17, verbatim: "An operation says which records it will use, and how many when that is known, beside its button." Kept: no operation, button or count changes. "Scrolling never changes a control that is not open." Kept: no control is touched. "Opening a tool never moves the map." Kept: the camera is never written.
- **No OS-dependent code,** so no Portability item.
- **Other forms under way.** The covering form (`COVERING-UNPLACED-ROWS-HELD-AND-THE-COUNT-SHOWN-FULL-PREREGISTRATION.md`, with its Amendments 1 and 2) changes `isFillComplete`, `emitResidencyStatus`, `reissueUnrestricted`, the look's terminal, the end of `handleViewportChange`, `residencyStatus.ts` and one member in `App.tsx`; it also brings its own note to ADR-028 and its own known limitation. The new cause joins row 6 of its §2.6, for a tile that is not whole, and its count and limit fact may follow the sentence there. A change of size asks for no tile, so it neither stops nor starts its statement. `SEVERAL-FEATURES-UNDER-THE-POINTER-PREREGISTRATION.md` shares only the `<WorkingCanvas …>` element in `App.tsx`, and `A-CLICK-IN-NAVIGATE-ANSWERS-WHERE-THE-USER-LOOKS-PREREGISTRATION.md` changes only the `StudioLayout` call there. Whichever merges later takes main in, with a narrow read.

**2.11 The guard of the first-look piece** (ADV-2026-12-23-25 item 3). By reading, its second half, S9 and M10 are no longer needed to keep the complete sentence away. Order by order, without that half:
- **a move, the fit, its plan, a row cut outside, a larger map:** if the larger view passes the cover, the look's entry is partial, so there is no exemption, and the not-loaded sentence stands. If it does not pass the cover, the planned tiles bring the row;
- **a map with no size at the fit:** §2.4; no complete sentence over an unplanned view;
- **inside the fitted view's wait:** a change is waiting, so no sentence is settled;
- **a Cancel, or a failed look:** their own sentences stand.

Nothing of that guard is removed here. It still brings the over-budget sentence, which S9 asserts, so its removal would be a piece of its own on the advisor's word. V18 gives the evidence by run.

**One more way to that form's moment (i):** a map made larger while the first look runs, before any view was reported. Nothing changes there. No plan has run, so `viewShown` only stores the box; the line is silent until the look ends, and its clean end plans the larger view.

## §3 Fixtures

The rig of `residency/candidateArmSession.fitAfterMove.test.tsx`: the real session, manager and canvas, deck's `Deck` replaced, streams scripted. Added to it:
- its `onViewShown` and `onViewportWithinLastQuery` call the session as `App.tsx` does, by an optional call, so that the base fails by assertion;
- the size changes by redefining `clientWidth` and `clientHeight` and calling deck's `onResize`.

**Limits lowered:** `UNTILED_FIRST_LOOK_ROW_LIMIT` to 2 in every test of the two new files; `MAX_RESIDENT_VERTICES` in V11 and V18 alone, through a getter in the file's one mock of `canvas/limits.ts`, since a mock holds for the whole file. The rig tells a look by its row limit, not by a missing area, so that V7's look is not taken for a tile. The real engine, the shipped limits and a real layout are met only in the app.

**Setup assertions** where a test enlarges past the cover: before it, the complete sentence stands; the larger view needs a cell outside the last plan's cover; a passing row lies in that margin and is not resident; a plan asks for at most 160 tiles. The canvas is 400 by 300. By arithmetic 800 by 600 passes the cover. 404 by 303 does not stay inside it after an open: a fit on the look's whole extent ends on a cell's edge, so one pixel more passes. V5 therefore uses a fit on a smaller box than the frame was made from: with the rig's rows, after an open on rows 1 and 2 and an Apply whose look sends rows 1 and 4, 404 by 303 stays inside. At 800 by 600 a plan of the open's fitted view needs 320 tiles, so V17 moves to a small view.

## §4 Tests and mutations

**4.1 `App.viewShown.test.tsx`, new:** the real `App`, canvas and session. The client, data-plane and stream mocks are those of `App.colourRefill.test.tsx`. The canvas is the real one in a thin wrapper that keeps its props. Each test reads `.residency-status` and counts `viewportQuery` calls with an area.
- **A1** `view shown, A1: in the app, a larger map after the automatic fit changes the complete sentence to the not-loaded one and asks for nothing`
- **A2** `view shown, A2: in the app, a map that grows in width alone after the automatic fit does the same`
- **A3** `view shown, A3: in the app, after a Colour-by refill that kept the camera, a larger map gives the not-loaded sentence`. The refill comes through the real effect; the not-held fact is raised by the kept prop.
- **A4** `view shown, A4: in the app, a map made smaller and then larger inside an area reported but never planned gives the not-loaded sentence`

**4.2 `residency/candidateArmSession.viewShown.test.tsx`, new**
- **V1** `view shown, V1: past the look's row limit, a larger map gives the not-loaded sentence with no request, and the first size brings the complete one back`
- **V2** `view shown, V2: a look that ended clean below its row limit keeps the complete sentence at a larger size`
- **V3** `view shown, V3: a map that had no size and comes back larger gives the not-loaded sentence`
- **V4** `view shown, V4: after a saved view applied in the turn of the open, a larger map gives the not-loaded sentence`
- **V5** `view shown, V5: a growth inside the planned cells keeps the complete sentence and sends no status`. The look reached its limit.
- **V6** `view shown, V6: a map made larger inside the fitted view's wait does not read complete when that plan is filled`
- **V7** `view shown, V7: a look that asked for an area gives no exemption, although it ended clean below its limit`
- **V8** `view shown, V8: a look whose rows were let go gives no exemption`. `clearTile` of the look's key stands for an eviction. The look's row lies outside the planned cells (a saved view beside it) and inside the larger map: a row inside them would leave its tile with a lost row, and M1 would then stay green here.
- **V9** `view shown, V9: a look that ended clean with no row keeps the complete sentence at a larger size`
- **V10** `view shown, V10: a larger map does not displace the failed-load sentence`
- **V11** `view shown, V11: a larger map does not displace the over-budget sentence`
- **V12** `view shown, V12: after a Cancel a larger map sends no status and the stopped sentence stands`
- **V13** `view shown, V13: a map made larger while tiles are loading says nothing until rest, and then the not-loaded sentence`
- **V14** `view shown, V14: after the session has ended a larger map sends no status`
- **V15** `view shown, V15: a run of sizes out of the planned cells and back sends one not-loaded status and one complete one, and no request`
- **V16** `view shown, V16: a look that failed gives no exemption to a view a tile's batch fitted later`
- **V17** `view shown, V17: a move after the larger map asks for the view and ends with the complete sentence`. The last view lies far enough away that the larger box is not inside its cover.
- **V18** `view shown, V18: a move, the fit, its plan, a row the look had to cut and a larger map never end under the complete sentence`
- **V19** `view shown, V19: a look stopped by a Cancel does not inherit the exemption of the look before it`

**4.3 Added to `canvas/tileGrid.test.ts`**
- **U1** `coverContains compares whole cells: a box past the planned box and inside its cells is contained, one cell more is not`
- **U2** `coverContains answers false for a shown box that is not finite`. One case has a coordinate that is NaN: with an infinite one alone M17 stays green.

**4.4 On the base.** Red, at the last sentence: A1 to A4, V1, V3, V4, V6, V7, V8, V13, V15, V16, V19. U1 and U2 fail because the function is absent. Green: V2, V5, V9 to V12, V14, V17, V18; they hold what must not change.

**4.5 Mutations,** each applied alone, observed, reverted. A failure beyond the named tests is recorded and is not a stop.

| # | Mutation | Must fail |
|---|---|---|
| M1 | `isFillComplete` does not ask `shownViewIsPlanned` | A1 to A4, V1, V3, V4, V6, V7, V8, V13, V15, V16, V19 |
| M2 | `viewShown` stores the box and sends nothing | A1 to A4, V1, V3, V4, V7, V8, V15, V16, V19 |
| M3 | `viewShown` sends a status at every call | V5, V15 |
| M4 | App's `onViewShown` does not tell the session | A1, A2, A3 |
| M5 | App's `onViewportWithinLastQuery` does not tell it | A4 |
| M6 | the exemption is removed | V2, V9 |
| M7 | it ignores `bbox === null` | V7 |
| M8 | it ignores the terminal's kind | V16 |
| M9 | it ignores the row limit, and the partial mark at the limit is not set | A1 to A4, V1, V3, V4, V6, V13, V15 |
| M10 | it ignores whether the look's rows are whole | V8 |
| M11 | it leaves out the case of no row | V9 |
| M12 | a plan sets `shownBox` to null | V6 |
| M13 | `onViewportChanged` leaves `shownBox` as it was | V17 |
| M14 | a reissue leaves `lookDeliveredAll` as it was | V19 |
| M15 | `viewShown` does not ask whether the session has ended | V14 |
| M16 | `coverContains` compares the boxes, not the cells | U1, V5 |
| M17 | `coverContains` is written as "not outside", four comparisons turned round | U2 |
| M18 | `viewShown` itself sends the not-loaded event whenever the answer is no | V10, V11, V12, V13 |
| M19 | M1, together with M10 of the first-look form | V18 |

The row limit is held twice (§2.2), so M9 takes both away; V18's order is held twice, so M19 does. **One observation beside M19:** with M10 of the first-look form alone, V18 is predicted to stay green. That is the evidence for §2.11.

Above each new test: `// RECORDED MUTATION (M<n>, this form, section 4.5): …`, later `// OBSERVED AT <commit> …`. `verify-mutation` checks names only; it observes nothing.

## §5 Runs, predictions, stops

Preparation: `npm ci` in `renderer/bundle-viewer` and `frontends/shell`, then the shell's `npm run build`. Each run in the machine hold, with a time limit and a log bound.
- **R0, first.** A1 to A4 and V1 to V19 set up on the base before any product line changes.
- **R1.** Red and green on the base as §4.4 says.
- **R2.** Green at the head, with every canvas, session and App test file.
- **R3.** M1 to M19, and the observation beside M19.
- **R4.** `npx vitest run` and `npx tsc --noEmit`.
- **R5.** `verify-cites`, `verify-mutation`, `verify-test-claims`.
- **R6, the app.** `100k-happy-path.parquet`, no filter, the driver of the base run (`drive.mjs`, sha256 c0d53f3257f4e6b3eef9bdd576ca5a7cb638fc497170c927008d6b72f3e11482) with one step added and its folders and exe path set for this run; the edited file's sha256 is recorded. One try on the base, since the reports are of an earlier main; three at the head. The file's sha256 is compared, before and after, with `FIXTURE_SHA256` in `e2e/open-fills-fit-view.mjs`; the base report gives none.

| Step | At the head, the line | Requests with an area | Drawn |
|---|---|---|---|
| window 900 by 700, open, fit, rest | complete, 38370 loaded | 54 | all 31428 in view |
| window 1500 by 950 | the not-loaded sentence, whole | 0 | 38374 of 72593 |
| back to 900 by 700 (added) | complete, 38370 loaded | 0 | all in view |
| 1500 by 950 again | the not-loaded sentence | 0 | as in step 2 |
| one drag of 6 px, rest | complete | more than 0 | all in view |

  On the base the line stays complete at every step; the requests and the drawing are the same. The line and "0 requests" are the claim. A figure a few cells off is recorded and is no stop.
- **R6, the display scale.** On a maximised window, after an open and its fit with no pan or zoom since, before and after one change of the display scale: the canvas's client width and height, the device pixel ratio, and the line. If the client size grows past the cover, the line must read as in step 2; if it does not grow, nothing may change. The setting is put back. It is a setting of the whole machine, so it is changed only when the custodian says the machine is free for it; else it is recorded as not made and goes to the advisor.
- **R7, at the head, pass or fail only:**
  - `npm run e2e:open-fills-fit-view -- --measure-build <the head's measure build>`: the complete sentence after an open with no input;
  - `npm run e2e:layout`: it changes the map's size in the app and counts the requests;
  - `npm run e2e:export-view`: its step E-CV-RESIZE makes the map smaller after a refit, through a handler this piece edits;
  - `npm run e2e:regression`: open, filter, pan;
  - `npm run e2e:selection`: it reads the same view-box handlers.

**Declared unchanged:** every request, its count and its order; the camera; every string; the baseline arm.

**Stops, to the advisor:**
- a fact of §0 no longer holds at the base;
- R1 gives another set;
- an existing test fails at the head, or needs an edit;
- a change of size sends a request that the base does not send;
- the canvas or another file of §2.10 needs an edit;
- a setup needs more than 160 tiles;
- R6 shows the complete sentence with a feature in view not drawn, or the not-loaded sentence at the smaller size.

If V18 cannot be set up, that is recorded, §2.11 rests on reading, and the piece goes on.

**Falsified as a whole** if the app shows the complete sentence at the larger size at the head.

## §6 Instruments

Assertions only: sentences, events, request counts, resident ids. No measurement, and no row for docs/08.

## §7 Ceilings

Insertions plus deletions, by `git diff --numstat <base> HEAD`:

| File | At most |
|---|---|
| `residency/candidateArmSession.ts` | 42 |
| `canvas/tileGrid.ts` | 14 |
| `App.tsx` | 12 |
| `residency/residencyStatus.ts`, comment only | 4 |
| **Product, 4 files** | **72** |
| `App.viewShown.test.tsx` | 340 |
| `residency/candidateArmSession.viewShown.test.tsx` | 620 |
| `canvas/tileGrid.test.ts` | 30 |
| **Tests, 3 files** | **990** |
| the ADR-028 note | 8 |
| `KNOWN-LIMITATIONS.md` | 6 |
| **In all, 9 files** | **1076** |

The paper said 40 to 55 product lines. The rest is for the look with an area, the resize inside a wait, the report inside the area last asked for, and comments. The tests are larger than the paper's because no App test mounts the real canvas today, and because each of the five ways in and each clause of the exemption has its own. An overrun is class 8. Past 85 product lines or 1150 in all, stop. No new constant.

## §8 Block on sight

1. A request, a plan or a camera write added by a change of size.
2. A string changed, or a word of the human's in items 39 or 64.
3. A file of §2.10's not-edited list in the diff, or an existing test changed.
4. The exemption, or any part of it, decided anywhere but in `shownViewIsPlanned`.
5. A loop over tiles before the new check, or in `viewShown`.
6. `lastQueriedRef` kept across a refill.
7. The guard of the first-look piece, S9 or M10 changed.
8. `viewShown` without its caller in `App.tsx`, or A1 to A4 with a stand-in for the canvas or the session.
9. A claim beyond §1, or a claim of speed.
10. A `verify-mutation` run called an observation.

## §9 Order and gates

1. The form gates, by the reviewer and by an architect who did not draft this form. The architect answers §2.6 again. Then the advisor's one ruling, with the words of §2.8 and §2.9 fenced. No code before it.
2. The first-look piece merges; the base line is filled; the facts are read again.
3. Commits: the tests and their setup, seen on the base; the product change; the observed mutations; the note and the limitation; the record of R6.
4. Both build gates. Each answers §2.7 word by word and §2.8 clause by clause. The reviewer repeats R1, R2, M1, M2, M5, M7, M12, M14 and M19, and reads R6.
5. The closing amendment, of references only, then the merge request to the advisor.

This piece touches main alone. Whether v0.2 takes it is the human's. **Operator's sight,** optional, one row: open a large file in a small window, enlarge the window, read the line, drag a little, read it again.

## §10 Amendments

*Opens empty, append-only, classes 1 to 9 of `docs/PREREGISTRATION-TEMPLATE.md`.*

### Amendment 1, 2026-12-24 (class 1, before any code): the ruling and the base

Above this heading the form stands byte for byte as draft 2 (36646 bytes, sha256 5c114609431bc0fef364a13dab7aaa645e8e242378499125e62524b458ce7c87), the text that ADV-2026-12-24-01 (`state/directives/2026-12-24-advisor-ruling-adv-2026-12-24-01-a-larger-window-the-one-ruling-after-both-form-gates.md`) takes after both form gates.

- **The second cost** of §2.7 and §2.9 is accepted as a declared limit (item 2 of the ruling).
- **The words** of the ADR-028 note (§2.8) and of the new limitation (§2.9) are the fences of its items 3 and 4, each with its size and hash there: the note's heading and text, the limitation's title, paragraph and the line on how it was found. The item is laid out as item 108 of KNOWN-LIMITATIONS.md is, and its source comment is written as §2.9 says, with the two additions of item 4. Both build gates say of every clause true or not.
- **The base** that the head of this form leaves blank: the commit of main that adds this form. It comes after 89014c8ed1b296901b419a1114b75224e690ce84, the merge of the first-look piece. The branch is cut from it, so it is the parent of the branch's first commit; its full id is written in the worker's report and in the closing amendment.
- **The display scale** (§5, R6): recorded as not made. No agent changes a setting of the whole machine (item 8). What a change of the scale does stays among the things §1 does not claim.

### Amendment 2, 2026-12-24 (class 1, before any line of the repair; for the tests class 8, budget overrun, §7 not edited): the rows of a running look that were let go

Ordered by ADV-2026-12-24-07 (`state/directives/2026-12-24-advisor-ruling-adv-2026-12-24-07-a-larger-window-the-exemption-repaired-in-the-piece-after-the-architects-build-gate.md`) after the architect's build gate at 16237d748113a09d46638430b85f4e6b774b0293 ended FAIL on its finding F1 (`state/consults/gates/2026-12-24-a-larger-window-the-line-reads-the-view-shown-build-gate-architect.md`). Nothing above this heading is edited.

**The finding,** the gate's words, verbatim:

````text
**Mechanism.**
- `evictTile` deletes the look's entry, and its partial mark with it.
- The look's next batch reaches `addBatch`. That calls `markTileResidentEmpty`, which creates a new entry with `partial: false` and no lost ids.
- `untiledRowsSeen` still counts every row. A clean end below the limit sets `lookDeliveredAll`.
- `isTileComplete` then answers true for an entry that holds only the later rows.
````

It was found by reading; nothing was run. By it, claim C1 and one clause of the ADR-028 note (§2.8), that no such need stands only where the look's rows are whole, are falsified at 16237d748. Main shows the same false sentence in the same order, so nothing got worse. The words of §2.2, that the clause is false after an eviction, hold for an eviction after the look's end and not for one during it.

**The repair,** in `residency/candidateArmSession.ts` alone: one more variable of the session, `lookRowsLetGo`.
- It is set in two places, where a batch of the running look is taken in: before the batch goes to the map, if earlier rows of that look were taken in and the map holds no entry for the look any more; and after it, if the look's own key is among the keys which that batch made the map let go.
- It is cleared in `reissueUnrestricted`, beside `lookDeliveredAll`.
- It is read in the look's terminal, as one more condition of `lookDeliveredAll`. The exemption of §2.2 then does not hold for such a look, and the line is judged by the cover.
- Nothing else changes: no request, no eviction, no partial mark, no string.

**Two tests,** V20, added to `residency/candidateArmSession.viewShown.test.tsx`. The row limit is raised for these two alone, through a getter as `MAX_RESIDENT_VERTICES` has one (§3): with the limit of 2 a look below it holds one row, which is why no test saw this.
- **V20a** `view shown, V20a: a look whose earlier rows were let go between two of its batches gives no exemption`. `clearTile` of the look's key, between two batches of the look, stands for the cascade.
- **V20b** `view shown, V20b: a look whose own batch made the map let its earlier rows go gives no exemption`. The vertex ceiling is lowered and the look's key is not protected when its second batch comes, because the last plan lies elsewhere.
- Setup assertions of both: the look ended clean below its row limit; the map holds an entry for the look, not marked partial, without the earlier rows; no over-budget sentence was raised; the complete sentence stands at the first size; a passing row that is not resident lies in the larger view and outside the planned cells.
- Both end at the larger size with the not-loaded sentence.

**Predicted at 16237d748, before the repair:** both red at their last sentence, with the complete sentence standing. Both are seen red there before the repair is committed. One that is green there, or red at a setup line, is a stop.

**Two mutations,** each applied alone, observed, reverted:

| # | Mutation | Must fail |
|---|---|---|
| M20 | the check before the batch goes to the map is left out | V20a |
| M21 | the check of the keys that the batch made the map let go is left out | V20b |

M10 of §4.5 may now turn V20a or V20b red too, or not; that is recorded and is no stop. A reissue that leaves the variable set is held by no mutation: it would make the line too cautious and never falsely complete.

**The size,** by §7's command. At 16237d748: product 53 of 72, the session's test file 633 of 620, the tests 981 of 990, in all 1044 of 1076. The repair adds at most 10 product lines and at most 85 test lines. The tests then pass their ceiling and the whole passes 1076; both are this class 8, and the final figures at the head are in the closing amendment. The two stops of §7 stand as they are: past 85 product lines or 1150 in all, stop.

**The order.** This amendment on main. One commit of the repair with V20, both cases seen red first and both mutations seen red after. One commit of words: the two comments' places the gate names (its F4 and F5), and the words of the note and of the limitation's source comment, once the advisor has fenced them (its F2 and F6). Then the reviewer's build gate at that head, whole, as its first read, which reads this amendment with the code; the architect's narrow read at that head, with a verdict there; then the runs of the app of §5, at that head only.

### Amendment 3, 2026-12-24 (the closing amendment, written after the results were seen)

- **Class 8, the size** (budget overrun, §7 not edited). At b0fc9cfe7, added plus removed against main at e6b517bf8: product 60 of 72; tests 1032 of 990, the session test file 684 of 620; in all 1102 of 1076. Amendment 2 says why. Neither stop of §7 was reached.
- **The base:** ec2a4f077c67397b238c3cdde7c926816d806e56, the parent of the branch's first commit.
- **§2.11 rests on reading** (ADV-2026-12-24-07 item 4). Under mutation M19, V18 went red at its setup line, against the prediction, so no run shows that the second half of the first-look guard is no longer needed. The guard stays. A later piece that removes it needs its own run.
- **V6 was strengthened once,** in de8db9d06, after M12 had left it green.
- **One sentence of a commit message is inexact** and is not amended: de8db9d06 says that the first observation of M12 is in the form's section 4.5.
- **The runs of the app** (`state/consults/gates/2026-12-24-a-larger-window-the-line-reads-the-view-shown-the-app-runs-tester-report.md`), at 0583e0a42, are as §5 predicts. **The display scale was not changed:** it is a setting of the whole machine.
- **Main taken in** at 08baf03d0; the limitation is item 110. The reviewer's narrow read: PASS WITH NOTES (`state/consults/gates/2026-12-24-a-larger-window-the-line-reads-the-view-shown-main-taken-in-reviewer.md`).
- **Two source comments** in `candidateArmSession.ts` were the architect's words and were corrected on the reviewer's narrow read, by ADV-2026-12-24-22 item 1, in b0fc9cfe7. No code line changed after that read.
- **The gates.** Architect at 16237d748: FAIL (`state/consults/gates/2026-12-24-a-larger-window-the-line-reads-the-view-shown-build-gate-architect.md`), closed by the same reader's narrow read at 0583e0a42 (`state/consults/gates/2026-12-24-a-larger-window-the-line-reads-the-view-shown-narrow-read-architect.md`). Reviewer at 0583e0a42: PASS WITH NOTES (`state/consults/gates/2026-12-24-a-larger-window-the-line-reads-the-view-shown-build-gate-reviewer.md`).
- **The checks at b0fc9cfe7:** all ten succeeded, read 2026-12-24T09:51:05Z. No Rust job runs there: this piece changes no Rust file. They ran at 08baf03d0, where main was taken in: the workspace's tests succeeded on Ubuntu and on macOS; the Windows job was still running when this was written.
