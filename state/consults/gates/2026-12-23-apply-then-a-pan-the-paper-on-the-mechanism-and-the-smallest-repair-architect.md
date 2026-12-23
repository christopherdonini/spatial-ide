APPLY, THEN A PAN, THE PAPER: the mechanism as the tester reads it in part; Clear reaches it yes; a first open yes; repair recommended R-1 (the fitted view takes the moved view's place in the session's own wait), about 16 product lines; goes into a piece of its own; merges before choice 1; ADR-028 a note; the human's to decide none
REPORT PATH: state/consults/gates/2026-12-23-apply-then-a-pan-the-paper-on-the-mechanism-and-the-smallest-repair-architect.md
main @ 49b59e4a93b1ca06e15c75fd2df67fa16a757068. By reading alone; nothing was run. **Every test outcome below is a prediction.** Rulings and records are paraphrased unless quoted.

Files: S = `frontends/shell/src/residency/candidateArmSession.ts`; W = `frontends/shell/src/canvas/WorkingCanvas.tsx`; A = `frontends/shell/src/App.tsx`. V is the view the user moved to. F is the view the automatic fit shows.

**Verdict on main as it stands:** docs/01 principle 8 and ADR-010 rule 5 are not kept here, and ADR-028 Amendment 2's reopen condition (2) is met. The line claims completeness while tiles of the shown view are absent.

## 1. The mechanism

"In part": the tester's reading is right for the ten held drags and the four zooms. There is a second route, through another guard, and a repair at the first guard alone misses it.

| # | Event | Source |
|---|---|---|
| 1 | Apply: `applyFilter` (A) calls `reissueUnrestricted` (S). Tiles are cleared, the fit is armed again, `hasPlanned` is false. The tile grid frame is kept. | code; the kept frame also seen |
| 2 | The user moves. `reportViewport` (W) calls `onViewportChanged` (S), which sets `pendingViewportChange` and starts the 120 ms wait with box V. | code |
| 3 | The wait ends. `handleViewportChange(V)` plans, sets `hasPlanned`, and stores V's cover in `lastCoveringTileKeys`. | code; V's 4 to 36 requests seen |
| 4 | The look's first batch arrives. `pushTileBatch` (W) takes the one-shot fit: `fitToExtent(extent, false)`. The map shows F. | code; camera event seen in g01 |
| 5 | V's tiles end. The look still runs, so nothing is said. | code |
| 6 | The look ends. In its `onTerminal`, `hasPlanned` is true, so it only calls `emitResidencyStatus`. `isFillComplete` checks V's cover, finds it whole, and the complete sentence goes out over F. | code; sentence seen |
| 7 | The next block would plan the shown view. Its guard (iv), `!hasPlanned`, stops it. | code; no request for F seen |
| 8 | A small drag plans F. | code; about 120 requests seen |

**Why the fit brings no plan.** With `notifyViewport` false, `fitToExtent` calls only `onViewShown`, never `reportViewport`. That is by design: the look's end is meant to plan the fitted view. Guard (iv) then swallows that plan.

**The second route.** The move comes first, but the first batch arrives inside its 120 ms wait. The fit shows F and the wait still holds V.
- If the look ends inside the wait, guard (viii), `!pendingViewportChange`, swallows the look's plan and the wait then plans V.
- If the look ends later, V was planned first and guard (iv) swallows it.

**The six "not held" drags.**
- g06, g09, g10 and g13: the first area request came 8 to 41 ms after the first batch. A request comes at least 120 ms after the last camera change, so that change came before the batch. These are the second route, not a move after the first batch.
- g04 and g07 cannot be settled from the report. It says the view at rest equals V. It also says 25,600 cells were in view, which is F's count. Both cannot hold. The tester's log can answer; no new run is needed.

**Since the run.** The run used the shell of 2026-12-21. The repair of leads B and C is on main since. By reading it does not touch these steps.

## 2. How far it reaches

Can the complete sentence stand over a view that was never planned?

| Way in | Answer | Why |
|---|---|---|
| Apply | **Yes** | Seen, and read. A card change, Recover, and the re-issue after a refused Apply use the same path. |
| Clear, late first batch | **Yes, by reading** | Clear is `applyFilter` with a null filter. Nothing on the path looks at the filter. It needs the first batch after the move, or within 120 ms of it, and a view inside the budget. Over the budget the over-budget sentence shows, as in c1 and c2. |
| First open | **Yes, narrow** | Before the look ends there is no frame, so a plan answers `no-frame` and the look's end plans F. It fails only when the first batch and the look's end both fall in one 120 ms wait. |
| Reopen | No with a saved view that applies: `applyView` marks the fit as done. Otherwise as a first open. | |
| Cancel during the look | Not at once: the stopped sentence stands. **Yes after the next move**, if the Cancel came before any batch. | The fit is still armed. The move plans V, V's first tile batch fits the map, and no look will end. The same holds after a look that failed before its first batch. |
| A move after the first batch | **No** | The fit is spent. The moved view is shown and planned. |
| A window resize | **Yes, two ways** | After steps 1 to 4 it changes nothing. Separately, after any automatic fit, `viewportAfterResize` answers `none` because no view was reported. A larger window then uncovers area that was never asked for. |

The second resize case is declared in KNOWN-LIMITATIONS item 39 as "asks for nothing new until the next pan or zoom". The item does not say that the complete sentence can still stand. It needs a node of its own: `after-an-automatic-fit-a-larger-window-shows-area-never-asked-for-under-the-complete-sentence`.

## 3. The repairs

**R-1, recommended. The fitted view takes the moved view's place in the wait.**
- W: `TileBatchIngestOutcome` gains an optional `cameraFitted?: boolean`. `pushTileBatch` answers it from its existing `renderedByAutoFit`. About 5 lines.
- S, in `ingestAndMaybeEstablishFrame`, just before its last `emitResidencyStatus()`. About 11 lines with the comment:
```ts
if (outcome.cameraFitted === true && (hasPlanned || pendingViewportChange)) {
  const box = canvas.shownViewportBbox?.() ?? null;
  if (box !== null) {
    pendingViewportChange = true;
    debounced.call(box);
  }
}
```
- **The user sees** the look's rows and V's tiles in F. F's missing tiles are asked for 120 ms after the fit.
- **The status line:** a pending change is never settled, so the line is silent, or gives the over-budget sentence as today. At rest it speaks of F. Every sentence is true.
- **Requests:** F's cover once, less what is held or running. That is what the small drag asks for today. V's tiles outside F are cancelled. With no move, nothing changes.
- **Moves the map:** no. It reads the camera.
- **Loop:** no. A plan never writes the camera, and the fit is one-shot per reset. `applyFilter` resets the fit twice, so at most two fits and two plans.
- **A user who moved on purpose:** the fit still replaces their move, as today. If they are still moving, the next camera change replaces F in the wait.
- It closes both routes, Clear, the first open, and the move after a Cancel or a failed look.

**R-2. At the look's end only.** Replace guard (iv) by comparing the shown box with the planned box, before the status is sent. About 25 lines. It misses the move after a Cancel, where no look ends. It misses a wait that fires after the look's end, unless that wait also re-reads the box. It makes fact F4 of choice 1's form untrue.

**R-3. The fit reports its view** (`fitToExtent(…, true)`). One line, but it changes every open and every Apply. A plan would run beside every look. `lastQueriedRef` would be set, which makes item 39's exception untrue, and that is the human's wording. The existing tests of the unreported fit would break.

**A fault of its own, left:** the fit replaces a move the user made on purpose. Node: `the-automatic-fit-replaces-a-move-the-user-made-while-the-look-ran`.

## 4. The three design rules

- "An operation says which records it will use, and how many when that is known, beside its button." Not touched.
- "Scrolling never changes a control that is not open." Not touched.
- "Opening a tool never moves the map." Not touched: the camera is read, never written.

## 5. Where it belongs

**A piece of its own, full form, all four gates.** It changes when the map says a view is complete, which is a stated guarantee (AUTONOMY sections 21a and 21c). An amendment to choice 1 would be class 5 or class 9. Class 5 narrows, and class 9 needs a standing rule. Neither fits.

**Choice 1 as its form stands** neither closes this order, nor changes it, nor makes it more frequent. Section 2.6 says so, rightly.

**Order: lead A, then this, then choice 1.** This fault is a false "all shown" and needs no cut. Lead A edits S but not `ingestAndMaybeEstablishFrame`, and it does not edit W. Neither makes a sentence of the other untrue.

**What this makes untrue in choice 1's form, if it merges first:**
- Section 0.3 and the base check of section 5 name lead A's merge as the later one. S and W will differ from it, so the check stops.
- Section 2.3, "Why the second half of the guard": the auto-fit then moves the camera "elsewhere without a plan".
- Section 2.6, "An auto-fit after a plan".
- F1 to F9 stay true. S9 still passes and M10 still fails it: the "replaced" value still raises the flag. The guard is then stricter than needed and stays honest.

These go into choice 1's form before its code, as class 3 (pointers and tense; no claim changes).

**If choice 1 merges first,** its two sentences become history. This piece would then name `cutOnlyOutsideView` beside `cameraFitted`.

## 6. ADR-028 and the other texts

**ADR-028: no clause becomes untrue.** Amendment 2 (b) still holds: a re-plan that is pending is never settled. A short appended note is owed, because reopen condition (2) is met by a run and the repair answers it. The notes of leads A and B/C do the same. ADR notes are the advisor's to rule (ADV-2026-12-22-30 item 2, point 8). Draft:

> **Trigger.** Amendment 2's reopen condition (2) is met: in a run of the app, a map moved before a new filter's first batch was then fitted to that batch, and the complete sentence stood over a view whose tiles were not all asked for. **What changes.** When the automatic fit replaces a view that was planned or was waiting to be planned, the fitted view is planned after the session's ordinary wait, and no completeness claim is made until it is. **What does not.** The latch, the protection, the cover and the fit are unchanged. ADR-006 class 1; no wire change; no performance claim.

Clause check: the run, the tester's table; the plan, R-1's block; no claim until then, `settledState` with a pending change; the rest, not in the diff.

**KNOWN-LIMITATIONS.** Item 64 (the advisor's wording) says the look's end plans the shown view. That fails today in the narrow first-open case, and R-1 makes it hold. Items 7, 39 and 42 (the human's wording) stay true with R-1, because `lastQueriedRef` stays null. **QUICKSTART and the walkthrough:** no sentence found by search that changes. No sentence of the human's has to change.

**Limitation item for a build without the repair:**

> **After you apply or clear a filter, moving the map too early can leave features out of the view.** If you pan or zoom before the first results are drawn, the map can then fit itself to those results after asking only for the area you had moved to. Some features in view are then not drawn, while the status line can still say that all features in view are shown. Nothing is missing from the file. Pan or zoom a little, and the map asks for the rest of the view.

| Clause | Code |
|---|---|
| after an Apply or a Clear | `applyFilter`; Clear by reading only |
| fits itself; asked only for the moved area | `pushTileBatch`; `handleViewportChange`; guards (iv) and (viii) |
| not drawn; can still say all shown | `isFillComplete` checks the planned cover; seen |
| nothing missing from the file | the cause is an area never asked for |
| a move asks for the rest | `handleViewportChange`; seen |

Source comment: also possible on a first open, inside one 120 ms wait, and after a Cancel before any data. `release/v0.2` and v0.1.0 were not read. ADV-2026-12-22-36 item 4 keeps that run for the advisor's word.

## 7. The form, ready to be filed

**Path:** `governance/forms/frontends/THE-FIT-AFTER-A-MOVE-IS-PLANNED-PREREGISTRATION.md`

# frontends/shell: when the automatic fit replaces a move, the fitted view is asked for — full form, all four gates

*Node: `apply-then-a-pan-before-the-first-batch-the-complete-sentence-over-a-view-never-planned`. Drafted by reading at main 49b59e4a. Every outcome is a prediction. Committed before any code; append-only. §10 opens empty.*

**§0 Disclosure.** Authority: ADV-2026-12-22-36 item 4 and the ruling on this paper; docs/01 principles 7 and 8; ADR-010 rule 5; ADR-006 class 1; ADR-028 Amendment 2 (c). Evidence: the tester's run and this paper. Beneath the branch: lead A's merge, named here before the first commit of code. Facts to confirm there, by symbol:
- the look's terminal guards (iv) and (viii);
- `fitToExtent(…, false)` reports nothing to the session;
- `reissueUnrestricted` keeps the frame;
- `isFillComplete` reads the last plan's cover;
- `onBatch` is the last act of the manager's sink.

A fact that no longer holds stops the piece.

**§1 Claims.** Each in the harness of §3.
- **C1.** After an Apply or a Clear, when the fit replaces a view already planned, the fitted view is asked for, and the complete sentence comes only when it is filled. *Falsified by* P1 or P3.
- **C2.** The same when the moved view was still waiting to be planned, on a reissue or a first open. *Falsified by* P2 or P5.
- **C3.** The same when a tile's batch makes the fit after a Cancel. *Falsified by* P4.
- **C4.** With no move, the look's end plans the fitted view once, as before. *Falsified by* P6.
- **C5.** A batch that does not fit the map starts no plan. *Falsified by* P7.
- **Not claimed:** any speed; how often this happened; that the fit should replace a move; a resize after a fit; `release/v0.2` or v0.1.0; anything over the render budget beyond what stands today; the dev-only baseline arm.

**§2 The change.** The two blocks of R-1, and the ADR-028 note.
- No string, constant, request form or message changes. Shell only (docs/02); no control-plane, data-plane or MCP surface; no undo; no OS-dependent code.
- The seam: the session is the one product caller of `cameraFitted`. P1 proves it through the real canvas.
- Posture: docs/09, data-plane admission (ADR-019, ADR-020), and the page's commands and `capabilities/` are not changed.
- The three design rules: kept; the camera is only read.
- Not edited: `tileViewportStreamManager.ts`, `residencyStatus.ts`, `App.tsx`, `tileIngest.ts`, `tileResidentSet.ts`, `KNOWN-LIMITATIONS.md`, any existing test, `engine/`, `kernel/`, `protocol/`, `renderer/`.
- Named and left: for up to 120 ms after a fit nothing may be running, so Cancel can go and come back, as after any pan.

**§3 Fixtures.** The mocks and rig of `candidateArmSession.lostRows.test.tsx`, with the shipped vertex cap; canvas 400 by 300.
- Rows of 4 vertices: row 1 at (0..1, 0..1), row 2 at (10..11, 0..1), row 3 at (5..6, 0..1). P4 adds row 4 at (0.5..9, 0.2..0.4).
- The open's look sends rows 1 and 2, so that a tile is over one unit wide.
- V is a box around row 1.
- A tile query is answered with the scene's rows that meet its box, then a clean end.
- Later looks send rows 1 and 2 and leave row 3 out. That stands for a look cut by its row limit.
- Setup assertions: after the fit the shown view meets row 3; V's cover does not; a plan asks for at most 160 tiles.

**§4 Tests.** New file `frontends/shell/src/residency/candidateArmSession.fitAfterMove.test.tsx`, describe "the fit after a move is planned". In P1 to P5 the expectations are soft: row 3 is resident; the last sentence is the complete one; no complete event came while row 3 was missing.
- **P1**, `fit after a move, P1: after an Apply, a planned move that the first batch's fit replaces ends with the fitted view filled`. **The run's own order.** A settled open; a reissue with a filter; the canvas's `resetFitForNewGeneration` once more, as `applyFilter` does; a move to V, planned, its tiles held; the look's batch, which fits; V's tiles end; the look ends, all inside the wait. Also: exactly one plan and no fit after that batch.
- **P2**, `fit after a move, P2: a move still waiting when the fit comes does not bring back the old view's plan`. The batch and the look's end both fall inside the move's wait.
- **P3**, `fit after a move, P3: after a Clear, the same order ends with the fitted view filled`. As P1 from a filtered state; the tile queries carry no filter.
- **P4**, `fit after a move, P4: after a Cancel before any batch, a move whose tile fits the map ends with the fitted view filled`. V's tile sends rows 1 and 4.
- **P5**, `fit after a move, P5: on a first open, a move waiting when the look delivers and ends does not leave the fitted view unasked`. The move is an interactive camera change on the empty map.
- **P6**, `fit after a move, P6: with no move, the look's end plans the fitted view once`. The look ends in the turn of its batch. Expected: one `candidate-first-look-view-planned` line; one plan; row 3 resident.
- **P7**, `fit after a move, P7: a later batch that does not fit the map starts no plan`. The look's batch fits; a move to V is planned; a second look batch comes. Expected: no more calls of `applyTileViewportContext` after a full wait.
- **U1**, added to `frontends/shell/src/canvas/WorkingCanvas.wiring.test.tsx`: `cameraFitted is true for the batch that fits the map and for no other`. The first batch true, the second false, a batch after a `keepCamera` reset false.

**On the base:** P1 to P5 fail, at row 3 and at "no complete event while row 3 was missing": V alone was planned. U1 fails, the field being absent. P6 and P7 pass.

**Existing tests.** None changes.
- MW2 and MW3 in `candidateArmSession.mintWindow.test.ts`, RK-S2 in `candidateArmSession.refillKeepsView.test.ts`, and the describe "the first look plans its shown view at its Completed terminal (open-first-look-fills-fit-view)" in `candidateArmSession.test.ts` hold the order without a move.
- "the auto-fit's unreported camera write calls onViewShown once with the box it shows, and issues no query" in the wiring test holds the unreported fit.
- None holds a move before the fit.
- Stubs that leave the optional field out keep today's path.

**Mutations,** each applied alone, observed, then reverted.

| # | Mutation | Must fail |
|---|---|---|
| M1 | the session ignores `cameraFitted` | P1 to P5 |
| M2 | the condition reads `hasPlanned` alone | P2, P5 |
| M3 | the condition reads `pendingViewportChange` alone | P1, P3, P4 |
| M4 | the condition is dropped | P6 |
| M5 | the change is marked pending, but the wait is not given the shown box | P1 to P5 |
| M6 | the wait is given the box, but the change is not marked pending | P1, P3 |
| M7 | the canvas answers `cameraFitted: true` for every batch | U1, P7 |

Above each new test: `// RECORDED MUTATION (M<n>, this form, section 4): …`, later `// OBSERVED AT <commit> …`. They name M1 for P1, M2 for P2 and P5, M6 for P3, M3 for P4, M4 for P6, M7 for P7 and U1. `verify-mutation` checks names only; it observes nothing.

**§5 Runs.** Preparation: `npm ci` in `renderer/bundle-viewer` and `frontends/shell`, then the shell's `npm run build`.
- **R0, first.** P1 to P7 set up on the base before any product line changes.
- **R1.** Red on the base, as §4 says.
- **R2.** Green at the head, with every session and canvas test file.
- **R3.** M1 to M7.
- **R4.** `npx vitest run` and `npx tsc --noEmit`.
- **R5.** `verify-cites`, `verify-mutation`, `verify-test-claims`.
- **R6, the app, from the real shape.** The tester's file and driver of 2026-12-23 at the head: at least ten drags and four zooms before the first batch. Predicted: each ends with every cell of the shown view drawn and the complete sentence, with no small drag. The report states the shown view at rest in numbers.
- **R7.** `npm run e2e:regression`, `npm run e2e:selection`, `npm run e2e:open-fills-fit-view`, for pass or fail only.

Each run in the machine hold, with a time limit and a log bound. The gates repeat R1, R2, M1, M2, M3, M4 and M7, and read R6.

**Stops, to the advisor:** R1 fails another set; an existing test fails at the head; P5 cannot be set up through an interactive camera change; a plan asks for more than 160 tiles in the harness; R6 shows the complete sentence with a cell of the shown view not drawn; a second fit or an unbounded run of plans.

**A timed series is not owed.** One plan is added per fit that replaced a move, and none per batch or camera change. docs/08: no claim.

**§6 Instruments.** Assertions only.

**§7 Ceilings,** insertions plus deletions by `git diff --numstat <base> HEAD`:

| File | At most |
|---|---|
| `WorkingCanvas.tsx` | 10 |
| `candidateArmSession.ts` | 18 |
| `candidateArmSession.fitAfterMove.test.tsx` | 420 |
| `WorkingCanvas.wiring.test.tsx` | 35 |
| the ADR-028 note | 12 |
| **In all, 5 files** | **495** |

An overrun is class 8. Past 540, stop. No new constant.

**§8 Block on sight:** a write of the camera; a change to `fitToExtent`, `lastQueriedRef` or the look's terminal guards; a plan where no fit replaced a move; a changed string; a file of the not-edited list in the diff; a claim of speed.

**§9 Operator's sight.** Optional, one row: apply a filter, drag at once, let the map fit itself, and see that the view fills without another move.

**§10 Amendments.** *Opens empty.*

## 8. Open points for the advisor

1. **The repair.** Default: R-1.
2. **The order.** Default: after lead A, before choice 1, with the class 3 entry in choice 1's form.
3. **The ADR-028 note.** Default: yes, as drafted; the words are yours to rule.
4. **g04 and g07.** Default: the tester reads its own log and says which view was at rest. The form does not wait for it.
5. **The limitation item.** Default: not on main if the repair lands there soon. For `release/v0.2`, only after the same run there, on your word.
6. **The two nodes:** the resize after a fit (section 2) and the fit over a user's move (section 3). Default: both proposed, ungraded.
7. **Clear.** Default: no run of its own. P3 holds it in the harness; R6 can add two Clears on a file inside the budget if you want it seen.

The human's to decide: nothing by the record. The node on the fit over a user's move would be a design question if it is taken up.

Refusals: none.

---

*Custodian's filing note (2026-12-23): the architect's paper by reading, ordered by the advisor's word in a message of the same day, filed whole (22614 bytes, sha256 0e693bc864277b84f3775be10eed91fdfe1055716783f994eb76086d2e942d23). Its section 1 leaves the drags g04 and g07 open. The run's log answers, read by the custodian: in both the view at rest is the fitted view, the same box as in the other drags, and the areas asked for are those around the moved view. The driver had read "V" only after the fit, and so took the fitted view for it. Both are the second route of section 1.*
