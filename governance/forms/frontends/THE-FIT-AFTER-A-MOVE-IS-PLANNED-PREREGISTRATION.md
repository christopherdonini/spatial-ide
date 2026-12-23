# frontends/shell: when the automatic fit replaces a move, the fitted view is asked for — full form, all four gates

*Node: `apply-then-a-pan-before-the-first-batch-the-complete-sentence-over-a-view-never-planned`. Drafted by reading at main 49b59e4a. Every outcome is a prediction. Committed before any code; append-only. §10 opens empty.*

**§0 Disclosure.** Authority: ADV-2026-12-22-36 item 4; ADV-2026-12-23-13, which grades the fault S1, takes this repair, and places the piece after lead A and before row 34's choice 1; ADV-2026-12-23-16, the one ruling on the two form gates and the narrow read; docs/01 principles 7 and 8; ADR-010 rule 5; ADR-006 class 1; ADR-028 Amendment 2 (c). Evidence: the tester's run (state/consults/2026-12-22-apply-then-a-pan-before-the-first-batch-one-run-of-the-app-tester-report.md) and the architect's paper by reading (state/consults/gates/2026-12-23-apply-then-a-pan-the-paper-on-the-mechanism-and-the-smallest-repair-architect.md), whose section 7 this form was. Clear, the first open and the move after a Cancel are reached by reading and by no run. Beneath the branch: lead A's merge, named here before the first commit of code. Facts to confirm there, by symbol:
- the look's terminal guards (iv) and (viii);
- `fitToExtent(…, false)` reports nothing to the session;
- `reissueUnrestricted` keeps the manager's frame (`manager.gridFrame`), and resets the session's own `frameEstablished`;
- `isFillComplete` reads the last plan's cover, each tile through `isTileWhole`, and besides it `hasPlanned`, the budget flag, the tracked count, the truncation and the recorded failures;
- `onBatch` is the last act of the manager's sink.

A fact that no longer holds stops the piece.

Lead A's merge is cf85993b26586b15e91ab1a8b8c4c597e649f537. At it the five facts hold as written here; `isTileWhole` reads `tilesEndedShort` since that merge.

**§1 Claims.** Each in the harness of §3.
- **C1.** After an Apply or a Clear, when the fit replaces a view already planned, the fitted view is asked for, and the complete sentence comes only when it is filled. *Falsified by* P1 or P3.
- **C2.** The same when the moved view was still waiting to be planned, on a reissue or a first open. *Falsified by* P2 or P5.
- **C3.** The same when a tile's batch makes the fit after a Cancel. *Falsified by* P4.
- **C4.** With no move, the look's end plans the fitted view once, as before. *Falsified by* P6.
- **C5.** A batch that does not fit the map starts no plan. *Falsified by* P7.
- **C6.** After a Cancel pressed inside the fitted view's wait, with a tile frame, the stopped sentence stands until the fitted view is planned, and the complete sentence does not come before every tile of that view is whole. *Falsified by* P8.
- **Not claimed:** any speed; how often this happened; that the fit should replace a move; a window enlarged after a fit, inside the wait or later (its node is the first of ADV-2026-12-23-13 item 8); a map that has no size when the fit comes (the same node, ADV-2026-12-23-16 item 7); that the fitted view is planned when a move or an Apply comes inside its wait; that a Cancel inside its wait stops its plan (a node of its own, ADV-2026-12-23-16 item 4); `release/v0.2` or v0.1.0; anything over the render budget beyond what stands today; the dev-only baseline arm.

**§2 The change.** Two blocks of code, the comments they make untrue, and the ADR-028 note.
- `WorkingCanvas.tsx`: `TileBatchIngestOutcome` gains an optional `cameraFitted?: boolean`. `pushTileBatch` answers it from its existing `renderedByAutoFit`.
- Comments this change would make untrue, corrected with it: `shownViewportBbox`'s doc in `WorkingCanvas.tsx` names its second product caller; in `candidateArmSession.ts`, `pendingViewportChange`'s doc names the fit as a second place that sets it, the top comment on when tile planning starts names the fitted view's wait, and `relinquishFill`'s doc names the plan that a Cancel inside the wait does not stop.
- `candidateArmSession.ts`, in `ingestAndMaybeEstablishFrame`, just before its last `emitResidencyStatus()`:

```ts
if (outcome.cameraFitted === true && (hasPlanned || pendingViewportChange)) {
  const box = canvas.shownViewportBbox?.() ?? null;
  if (box !== null) {
    pendingViewportChange = true;
    debounced.call(box);
  }
}
```

- **The ADR-028 note,** in the words ADV-2026-12-23-16 item 3 fences: its heading, one line of 156 bytes, sha256 d4b47cc1a7f11a1f237ae6df8e8a73190de8846de1ad570425a6917a6bd1a841, and the note, one line of 1793 bytes, sha256 92c79e7b3bfddcc8aa2e5fd5ca8d1c6019fe982c17491126cde5f9f38e631a4a, which stands here too. Both are taken from the ruling by a script and appended at the end of ADR-028 in the piece's own pull request. Both build gates say of every clause true or not against the built code; an untrue clause goes to the advisor before the merge.

> **Trigger.** Amendment 2's reopen condition (2) is met: in a run of the app (`state/consults/2026-12-22-apply-then-a-pan-before-the-first-batch-one-run-of-the-app-tester-report.md`), a map moved before a new filter's first batch was then fitted to that batch, and the complete sentence stood over a view whose tiles were not all asked for. The piece `apply-then-a-pan-before-the-first-batch-the-complete-sentence-over-a-view-never-planned` is the answer. **What changes.** When the automatic fit replaces a view that was planned or was waiting to be planned, the fitted view takes its place in the session's ordinary wait, and is planned when the wait ends, as a move of the map is. A later move or a new look takes its place in turn. Where no tile frame exists when the wait ends, the clean end of the first look plans the shown view, as before, unless a Cancel came first. While the fitted view waits, no completeness claim is made. **What does not.** The rules of the latch, the protection and the cover are unchanged, and so is the fit: it still replaces the move. **What is left.** A window enlarged after an automatic fit can show area that is not asked for until the next move. A Cancel pressed while the fitted view waits does not stop its plan if a tile frame exists when the wait ends, as a Cancel pressed just after a move does not. A map that has no size when the fit comes gives no view to ask for, and the fitted view is then not planned. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **Reopen.** The complete sentence over a view that an automatic fit placed on a map with a size, when no plan asked for the area shown at the fit, reopens this as a defect.

| Clause of the note | Rests on |
|---|---|
| the reopen condition is met by a run | the tester's table: the complete sentence over a view not all asked for |
| the fitted view takes the replaced view's place in the wait, and is planned as a move is | the block above; `debounced`, whose latest box wins; `handleViewportChange` |
| a later move or a new look takes its place | `onViewportChanged` gives the same wait a new box; `reissueUnrestricted` cancels it |
| with no tile frame when the wait ends, the look's clean end plans the shown view, unless a Cancel came first | the manager's `onCameraChange` answers `no-frame`; the look's terminal in `issueUntiledQuery`, whose guards (iii) and (vii) stop it after a Cancel |
| no completeness claim while the fitted view waits | `settledState` with a pending change, sent by the `emitResidencyStatus()` after the block |
| the rules of the latch, the protection and the cover, and the fit, are unchanged | none of them is in the diff |
| a window enlarged after a fit can show area not asked for until the next move | `lastQueriedRef` is null after the fit, so `viewportAfterResize` asks for nothing |
| a Cancel in the wait does not stop the plan if a tile frame exists when the wait ends | `relinquishFill` does not cancel the wait; `handleViewportChange` goes on unless the answer is `no-frame` |
| a map with no size at the fit: the fitted view is not planned | `shownViewportBbox` answers null at a zero size, and the block then does nothing |
| the Reopen paragraph is met by nothing the note leaves | a larger window shows more than the area shown at the fit, which was asked for; a map with no size is left out by its words |
| a later comparison of arms declares the change | Amendment 3, consequence 5 |
| class 1; no wire change; no performance claim | §2, the next lines |

- **KNOWN-LIMITATIONS** takes no item for this fault, and item 64 keeps its words, if the piece merges within the three days of ADV-2026-12-23-13 item 7; if not, both gates' words go to the advisor for one fence. One clause of item 64's source comment becomes too wide with this piece: that after a Cancel during the first look no plan runs until the next pan or zoom. A Cancel inside the fitted view's wait is the exception. The clause is corrected in this piece: the worker proposes the words, both build gates check them, and the advisor fences them before the merge (ADV-2026-12-23-16 item 5). No shown word of that file changes.
- No string, constant, request form or message changes. Shell only (docs/02); no control-plane, data-plane or MCP surface; no undo; no OS-dependent code.
- The seam: the session is the one product caller of `cameraFitted`. P1 proves it through the real canvas.
- Posture: docs/09, data-plane admission (ADR-019, ADR-020), and the page's commands and `capabilities/` are not changed.
- The human's three design rules are kept. An operation says its records beside its button: no operation, button or count changes. Scrolling changes no control that is not open: no control is touched. Opening a tool never moves the map: the camera is read through `shownViewportBbox` and never written.
- Not edited: `tileViewportStreamManager.ts`, `residencyStatus.ts`, `App.tsx`, `tileIngest.ts`, `tileResidentSet.ts`, anything in `KNOWN-LIMITATIONS.md` but that one source comment, any existing test, `engine/`, `kernel/`, `protocol/`, `renderer/`.
- Named and left: for up to 120 ms after a fit nothing may be running, so Cancel can go and come back, as after any pan.
- Named and left: a Cancel pressed inside that wait does not stop the fitted view's plan if a tile frame exists when the wait ends, so the filling starts again by itself, and a second Cancel stops it. Today the same is so for a Cancel pressed just after a move. After a fit that replaced a view already planned it is new: on main such a Cancel holds until the next camera change. On a first open that has no frame by then, the Cancel does stop it: the look's end plans nothing after a Cancel, and the stopped sentence stands. If the Cancel stopped a tile whose rows are on the map in the fitted view, the plan can read the over-budget state: the tiles it started go on, the queued ones wait for the next camera change, and the line names the render budget. That too is so today after a Cancel and a move. `relinquishFill` is not changed here, and the comment at the block says so. A node of its own carries this case, with the over-budget line and `App.tsx`'s comment at the Cancel handler (ADV-2026-12-23-16 item 4).
- Named and left: a move or an Apply inside that wait takes the fitted view's place, as it does for any waiting move. A canvas of no size gives no box, and the block then plans nothing. After a Cancel between a reissue and its mint, or a first look that fails, the fitted view may stay unplanned until the next move; the line then says that filling stopped or that loading failed, and never the complete sentence. The source comment says these.

**§3 Fixtures.** The mocks and rig of `candidateArmSession.lostRows.test.tsx`, with the shipped vertex cap; canvas 400 by 300.
- Rows of 4 vertices: row 1 at (0..1, 0..1), row 2 at (10..11, 0..1), row 3 at (5..6, 0..1). P4 adds row 4 at (0.5..9, 0.2..0.4).
- The open's look sends rows 1 and 2, so that a tile is over one unit wide.
- V is a box around row 1.
- A tile query is answered with the scene's rows that meet its box, then a clean end.
- Later looks send rows 1 and 2 and leave row 3 out. That stands for a look cut by its row limit.
- Setup assertions: after the fit the shown view meets row 3; V's cover does not; a plan asks for at most 160 tiles.

**§4 Tests.** New file `frontends/shell/src/residency/candidateArmSession.fitAfterMove.test.tsx`, describe "the fit after a move is planned". In P1 to P5 and in P8 the expectations are soft: row 3 is resident; every tile of the shown view is whole at rest (`isTileCompleteInCandidateSet` is true for each key of `tilesCoveringBbox` at the box `shownViewportBbox` answers); the last sentence is the complete one; no complete event came while row 3 was missing. Where a test needs events inside the wait, a setup assertion shows that no plan ran between the fit and the last of them.
- **P1**, `fit after a move, P1: after an Apply, a planned move that the first batch's fit replaces ends with the fitted view filled`. **The run's own order.** A settled open; a reissue with a filter; the canvas's `resetFitForNewGeneration` once more, as `applyFilter` does; a move to V, planned, its tiles held; the look's batch, which fits; V's tiles end; the look ends, all inside the wait. Also: exactly one plan and no fit after that batch.
- **P2**, `fit after a move, P2: a move still waiting when the fit comes does not bring back the old view's plan`. The batch and the look's end both fall inside the move's wait.
- **P3**, `fit after a move, P3: after a Clear, the same order ends with the fitted view filled`. As P1 from a filtered state; the tile queries carry no filter.
- **P4**, `fit after a move, P4: after a Cancel before any batch, a move whose tile fits the map ends with the fitted view filled`. On a reissue with a tile frame, whose look the Cancel stops. V's tile sends rows 1 and 4, and V's tiles end inside the wait that the fit starts.
- **P5**, `fit after a move, P5: on a first open, a move waiting when the look delivers and ends does not leave the fitted view unasked`. The move is an interactive camera change on the empty map.
- **P6**, `fit after a move, P6: with no move, the look's end plans the fitted view once`. The look ends in the turn of its batch. Expected: one `candidate-first-look-view-planned` line; one plan; row 3 resident.
- **P7**, `fit after a move, P7: a later batch that does not fit the map starts no plan`. On a reissue, so that a grid stands: the look's batch fits; a move to V is planned; a second look batch comes. Expected: no more calls of `applyTileViewportContext` after a full wait.
- **P8**, `fit after a move, P8: after a Cancel inside the wait, the complete sentence comes only when the fitted view is filled`. As P1 up to the batch that fits; V's tiles end, so that none is cut short; then, inside the wait and with the look still running, the session's `relinquishFill`, as the app's Cancel calls it. The test reads the shown line through `nextResidencyStatus` at every event. Expected: the stopped sentence stands from the press until the plan of the fitted view, which comes when the wait ends; from the press on, no event brings the complete sentence while a tile of the shown view is not whole; then the end of P1 to P5.
- **U1**, added to `frontends/shell/src/canvas/WorkingCanvas.wiring.test.tsx`: `cameraFitted is true for the batch that fits the map and for no other`. The first batch true, the second false, a batch after a `keepCamera` reset false.

**On the base:** P1 to P5 fail, at row 3, at the tiles of the shown view, and at "no complete event while row 3 was missing": V alone was planned. P8 fails at row 3, at the tiles of the shown view and at the last sentence: no plan follows the Cancel, and the stopped sentence stands. No complete event comes in it. U1 fails, the field being absent. P6 and P7 pass.

**Existing tests.** None changes.
- MW2 and MW3 in `candidateArmSession.mintWindow.test.ts`, RK-S2 in `candidateArmSession.refillKeepsView.test.ts`, and the describe "the first look plans its shown view at its Completed terminal (open-first-look-fills-fit-view)" in `candidateArmSession.test.ts` hold the order without a move.
- "the auto-fit's unreported camera write calls onViewShown once with the box it shows, and issues no query" in the wiring test holds the unreported fit.
- None holds a move before the fit.
- Stubs that leave the optional field out keep today's path.

**Mutations,** each applied alone, observed, then reverted. A test that fails beyond the named ones is recorded by name and is not a stop.

| # | Mutation | Must fail |
|---|---|---|
| M1 | the session ignores `cameraFitted` | P1 to P5, P8 |
| M2 | the condition reads `outcome.cameraFitted === true && hasPlanned` | P2, P5 |
| M3 | the condition reads `outcome.cameraFitted === true && pendingViewportChange` | P1, P3, P4, P8 |
| M4 | the condition reads `outcome.cameraFitted === true` alone | P6 |
| M5 | the change is marked pending, but the wait is not given the shown box | P1 to P5, P8 |
| M6 | the wait is given the box, but the change is not marked pending | P1, P3, P4 |
| M7 | the canvas answers `cameraFitted: true` for every batch | U1, P7 |
| M8 | the wait is given `outcome.fitAnchor`, the data's extent, and not the shown box | P1 to P5 and P8, at the tiles of the shown view |

**Whether P8 can fail.** By reading, M8 makes it fail at its own claim: the complete sentence comes while a tile of the shown view is not whole. Between the press and the plan three things keep that sentence away, each alone: the pending change, `hasPlanned`, and the refusal of a stopped sentence to give way in `nextResidencyStatus`. So no single mutation of this list brings it there, and M6 is predicted to leave P8 green. Both build gates say whether the test can fail (ADV-2026-12-23-16 item 2).

Above each new test: `// RECORDED MUTATION (M<n>, this form, section 4): …`, later `// OBSERVED AT <commit> …`. They name M1 and M8 for P1, M2 for P2 and P5, M6 for P3, M3 for P4, M4 for P6, M7 for P7 and U1, M8 for P8. `verify-mutation` checks names only; it observes nothing.

**§5 Runs.** Preparation: `npm ci` in `renderer/bundle-viewer` and `frontends/shell`, then the shell's `npm run build`.
- **R0, first.** P1 to P8 set up on the base before any product line changes.
- **R1.** Red on the base, as §4 says.
- **R2.** Green at the head, with every session and canvas test file.
- **R3.** M1 to M8.
- **R4.** `npx vitest run` and `npx tsc --noEmit`.
- **R5.** `verify-cites`, `verify-mutation`, `verify-test-claims`.
- **R6, the app, from the real shape.** The file and driver of the tester's run of 2026-12-22 (`H.parquet` and `drive.mjs`, with the sha256 its report gives) at the head: at least ten drags and four zooms before the first batch. Predicted: each ends with every cell of the shown view drawn and the complete sentence, with no small drag. The report states the shown view at rest in numbers. For each attempt it also states: whether the moved view was planned or still waiting when the fit came; the requests with an area after the fit; the cells in view, drawn and not drawn; the sentence. Both cases must occur.
- **R7.** `npm run e2e:regression`, `npm run e2e:selection`, `npm run e2e:open-fills-fit-view -- --measure-build <the head's measure build>`, for pass or fail only. The third stops without its argument; the worker makes that build in a shared hold (ADV-2026-12-23-16 item 8).

Each run in the machine hold, with a time limit and a log bound. The gates repeat R1, R2, M1, M2, M3, M4, M6, M7 and M8, and read R6.

**Stops, to the advisor:** R1 fails another set; an existing test fails at the head; P5 cannot be set up through an interactive camera change; a plan asks for more than 160 tiles in the harness; R6 shows the complete sentence with a cell of the shown view not drawn, ends an attempt in any other way than predicted, or does not reach both cases in the attempts it counts; a second fit or an unbounded run of plans.

**A timed series is not owed.** One plan is added per fit that replaced a move, and none per batch or camera change. docs/08: no claim.

**§6 Instruments.** Assertions only.

**§7 Ceilings,** insertions plus deletions by `git diff --numstat <base> HEAD`:

| File | At most |
|---|---|
| `WorkingCanvas.tsx` | 16 |
| `candidateArmSession.ts` | 26 |
| `candidateArmSession.fitAfterMove.test.tsx` | 480 |
| `WorkingCanvas.wiring.test.tsx` | 35 |
| the ADR-028 note | 20 |
| `KNOWN-LIMITATIONS.md`, the source comment of item 64 | 2 |
| **In all, 6 files** | **579** |

An overrun is class 8. Past 600, stop. No new constant.

**§8 Block on sight:** a write of the camera; a change to `fitToExtent`, `lastQueriedRef` or the look's terminal guards; a plan started by a batch whose fit replaced no planned or waiting view; a changed string; a changed shown word of `KNOWN-LIMITATIONS.md`; a file of the not-edited list in the diff; a claim of speed.

**§9 Operator's sight.** Optional, one row: apply a filter, drag at once, let the map fit itself, and see that the view fills without another move.

**§10 Amendments.** *Opens empty.*

### Amendment 1, 2026-12-23 (the closing amendment, before the merge request; no claim, test, mutation or ceiling changes)

- **The head** is 6aa0b8edf98b5caf086fb57c81990e2f3d1b1613, on pull request 472. After both build gates it takes one commit of comment lines, in the words of ADV-2026-12-23-22 (`state/directives/2026-12-23-advisor-ruling-adv-2026-12-23-22-the-fit-after-a-move-two-texts-after-its-build-gates.md`); no gate reads again (its item 6). The worker's report on it: `state/consults/gates/2026-12-23-the-fit-after-a-move-is-planned-the-words-of-both-gates-worker-report.md`.
- **The gates,** both at 1ebb48a2ac20dbeb04558a3175f4d9d55f356ab2, both pass with notes:
  - the architect: `state/consults/gates/2026-12-23-the-fit-after-a-move-is-planned-build-gate-architect.md`;
  - the reviewer: `state/consults/gates/2026-12-23-the-fit-after-a-move-is-planned-build-gate-reviewer.md`.
- **R6, what the worker's report left out.** Of the twenty attempts in the app, the moved view was planned when the fit came in fourteen (g01, g05, g08, g09, g11 to g16, z1 to z4) and still waiting in six (g02, g03, g04, g06, g07, g10). Both gates read this from the worker's log; the reviewer's table in its check 7 gives each attempt's requests.
- **P8 can fail:** the reviewer turned it red at its own claim with M8.
- **The reviewer's search with three acts of the user stopped at its own cap** and is not complete: it reached 4,063,189 states, without a false complete sentence. The search with two acts closed.
- **The reviewer's bounds script ended red on a comparison of its own that was too wide:** it took in five files of `engine/` and `kernel/` that came from main with pull request 471. Every bound of this form holds.
- **Beyond the named tests,** M7 also turns P1 to P6 and P8 red, since every batch then starts a new wait. Recorded as section 4 has it.
- **Lines,** by section 7's own command at the head: 530 of 579, six files; `candidateArmSession.ts` 21 of 26. No overrun.
- **What stays open** has its own nodes: a Cancel pressed inside the wait (ADV-2026-12-23-16 item 4), and a window enlarged, or a map without a size, after an automatic fit (items 7 of that ruling and 8 of ADV-2026-12-23-13).
- **CI at the head:** every job is green. Runs 51356064683 and 51356052586 (Product CI — shell, for the pull request and the branch), 51356064304 (Governance CI — plan, queue, site), 51356064593 (DCO sign-off), 51356064346 (Exposure scan), 51356064956 and 51356052552 (Ported notices).
