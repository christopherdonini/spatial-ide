# frontends/shell: the first look raises the over-budget flag only when a row it cut meets the shown view, or that view is not known (C-3, row 34, choice 1) — full form, all four gates

*File: `governance/forms/frontends/C-3-ROW-34-CHOICE-1-THE-FIRST-LOOK-JUDGES-PLACE-PREREGISTRATION.md`. PLAN node: `c3-row-34-the-partial-flag-does-not-know-place`.*
*Drafted by the architect, by reading only, at main 3e6e5ffc862afa50e9c2ad81409e646ba5bf553b, on the drafted form of the B and C repair. Nothing was run by the drafter; every outcome of a test named here is a prediction.*
*Committed before any code. Append-only once committed. An amendment written after an outcome was seen says so in its first line. Self-references are by section, amendment and item, never by line. §10 opens empty.*
*Form: full, all four gates. The piece changes when the map tells the user that parts of the view are not drawn: a stated guarantee.*
*Every sentence about a ruling is a paraphrase. Text marked verbatim is copied from the file named.*

## §0 Disclosure

**0.1 Authority.**
- ADV-2026-12-22-04: choice 1, and what it must show.
- ADV-2026-12-22-07 items 2, 5 and 6: the repairs of leads B and C and of lead A go first; the third ending, widened by the next line; choice 2 waits.
- ADV-2026-12-22-30. Item 1 accepts the claim of §1 with two kinds of row excluded by name (C2). Item 2, point 3, allows every honest ending, which changes ADV-2026-12-22-07 item 5 in that point: over budget, not loaded, failed, and filling stopped after a Cancel. Point 5 puts this piece before the shell's half of the covering fix. Points 6 and 7 accept what §2.5 and §2.6 say of a first open and of a stroke. Point 8: no note for ADR-028. Item 4 orders the first step of §5.
- ADV-2026-12-22-33: what lead A's repair adds to the code this piece stands on.
- ADV-2026-12-22-36, on this form's two gates. Item 1 accepts the four moments §2.5 names. Item 3 orders the second half of the guard of §2.3. Item 4 gives the order on main with no cut (§2.6) a node of its own. Item 5 gives choice 2 its own node.
- docs/01 principles 7 and 8; ADR-006 class 1; ADR-010 rules 5 and 6; ADR-028 with its amendments and notes, kept and not amended.

**0.2 Evidence, not Authority.** The architect's two reports on row 34 and the tester's probe of the leads beside it, all dated 2026-12-22, in `state/drafts/` and `state/consults/`.

**0.3 Must be beneath this branch, on main.**
- The repair of leads B and C, node `a-streaming-tile-that-loses-rows-still-reads-complete`.
- The repair of lead A, node `a-failed-tile-stream-that-delivered-rows-reads-complete-at-the-next-plan`.
- Their merge commits are entered here as two lines of record before the first commit of code. The architect re-reads §0.4 at the later of the two, and with it: the block of F2; the predicate the latch reads (F3); the look's terminal (F4); `isFillComplete` and the residency accessor (F8); where `emitResidencyStatus` clears the failed-load sentence; `relinquishFill`; and lead A's note on ADR-028 against §2.7. A fact that holds in other words is entered in those words. A fact that no longer holds stops the piece.

**0.4 Facts to confirm at the base, by symbol.**
- **F1.** `ingestTileBatch` (`frontends/shell/src/canvas/tileIngest.ts`): when the rows a batch would add pass the cap, it lets tiles go if a grid exists. If the batch still does not fit, it keeps a prefix by `trimBatchToVertexBudget` and returns `overBudget: true`. A held row costs nothing.
- **F2.** `ingestAndMaybeEstablishFrame` (`frontends/shell/src/residency/candidateArmSession.ts`): on `outcome.overBudget` it calls `manager.setOverBudget(true, …)` for any key, and cancels the tile for any key but `INITIAL_TILE_KEY`.
- **F3.** `handleViewportChange` sets the flag again from `applyTileViewportContext` at every plan. `anyPartialInView` never names `INITIAL_TILE_KEY`.
- **F4.** The look's terminal, when a plan has already run, calls `emitResidencyStatus()` and does not plan. The flag then stands until the next camera change.
- **F5.** `pushTileBatch` (`frontends/shell/src/canvas/WorkingCanvas.tsx`) calls `ingestTileBatch` before its one-shot auto-fit. The auto-fit fits the extent of the batch before its trim, cut rows included. A covering tile's batch can take the auto-fit, as a batch of the look can.
- **F6.** `resetFitForNewGeneration` clears `hasAutoFitRef` unless `keepCamera` is given, and leaves the camera where it stands.
- **F7.** `shownViewportBbox` answers from the camera as it stands, in the dataset's own CRS. The decoded `parts` are in the same CRS.
- **F8.** Complete is sent only when `isFillComplete()` holds, no change is pending and no look is running.
- **F9.** `reissueUnrestricted` cancels a waiting plan, then calls the canvas's `clearAllTiles` once, just before its `resetFitForNewGeneration`. After an issued Apply or Clear, `applyFilter` (`frontends/shell/src/App.tsx`) calls `resetFitForNewGeneration` a second time, and not `clearAllTiles`. So a view reported while the request was being issued is gone from `lastQueriedRef` before the look's first batch, and its plan still runs. The one other caller of `clearAllTiles`, `endCandidateSession`, ends the session: no batch is admitted after it.

**0.5 Hypothesis, with its discriminator.** *That the false sentence outlasts the look on a reissue where a plan ran during the look, and not on a first open.* Discriminator: S7 fails on the base at its final sentence, and S1 fails there only at its no-over-budget assertion. That there is no third way rests on reading F3 and F4, not on a test.

**0.6 Not read by the drafter.** `release/v0.2`; the engine's row order in a first look; the bodies of the e2e suites; lead A's form, which was being drafted at the same time.

## §1 Claims

Each holds in the harness of §3: the real session, manager, canvas, decode, ingest and resident set, with the kernel's boundary mocked and the cap lowered to 7.

1. **C1, the false sentence.** While the shown view is known (C4 says when), a batch of the look whose cut rows, those the map does not hold, all lie outside that view raises no over-budget status. *Falsified by* S1 or S7 receiving a `candidate-over-budget` event.
2. **C2, the move.** After a move onto rows the look cut, the view at rest shows one of these: the rows with the complete sentence; the over-budget sentence; `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT`; or another honest sentence of incompleteness (a failure, or a fill the user stopped). It never shows the complete sentence while a row that a query of the area returns is missing. *Falsified by* S2, S3 or S4 ending otherwise.
   - **Excluded by name (ADV-2026-12-22-30 item 1), two kinds of row** that an area query can leave out, so that the complete sentence can stand without them:
     - a row whose stored box is finite and in order but does not enclose its geometry. That is KNOWN-LIMITATIONS item 90, and no planned repair closes it;
     - a row whose stored box is missing, not finite or inverted, until the covering fix, which is to close these, is on main. Item 90 names these too.
   - For both kinds the false sentence shows after a move on main today as often as with this piece.
3. **C3, a cut row in view.** When a cut row the map does not hold meets the shown view, the look raises the flag as before. *Falsified by* U2 at the ingest, or S10 through the canvas and the session.
4. **C4, an unknown view.** The shown view is **known** when the canvas has a camera and a size, no auto-fit is still to come, and no auto-fit has run after the newest view reported since the last clear of all tiles. If one has, the view is known again from the next reported view on. While the view is not known, the look raises the flag as before. §1 and §2 use the word in this sense only; §2.3 says how the canvas tells. *Falsified by* U3, S6 or S9.
5. **C5, tiles.** A covering tile's cut raises the flag, leaves the tile incomplete and cancels its stream wherever its cut rows lie, as before. *Falsified by* S5, which asserts all three, or S3 for the flag.
6. **C6, a failed look.** On a reissue after a plan, a look that cut rows only outside the view, while that view was known (C4), and then failed ends in `SETTLED_PARTIAL_FAILURE_TEXT`, not in the over-budget sentence. *Falsified by* S8.

**May not be claimed:** anything at the shipped cap or on the real engine; how often the false sentence showed or for how long; any speed; anything about choice 2, lead A, B or C, item 90 or `release/v0.2`; that `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT` is right in its second half for a file with no usable covering column; that `SETTLED_PARTIAL_FAILURE_TEXT` is strictly true in C6, where the tiles may have brought every part of the view; that the status line is right during a move, before its plan runs; that a test passed before its run is filed.

## §2 The change

**2.1 `frontends/shell/src/canvas/extent.ts`**
- `bboxesIntersect` moves here from the session, unchanged. Touching edges meet.

**2.2 `frontends/shell/src/canvas/tileIngest.ts`**
- `ingestTileBatch` takes one new optional parameter, `viewBox?: () => AuthoritativeBbox | null`. It is called at most once, and only when a trim cut a row.
- `TileBatchIngestResult` gains `cutOnlyOutsideView: boolean`. It is true only when all of these hold:
  - a trim cut at least one row;
  - `viewBox` was given and answered a box;
  - no cut row meets that box, among the cut rows the set does not hold.
- The rows are judged after the trim and before `addBatch`. Each row's own extent is taken with the injected `extentOfBatch`. A row with no geometry draws nothing and does not count. A cut row the set holds is on the map and does not count.
- `overBudget`, `trimmed`, the partial mark, the order of admission and the cap do not change.

**2.3 `frontends/shell/src/canvas/WorkingCanvas.tsx`**
- `pushTileBatch` passes `viewBox` for `INITIAL_TILE_KEY` only. The function answers the shown box when the view is known (C4), and null otherwise. Beside the camera and the size, known means here: `hasAutoFitRef.current` is true, and no auto-fit has run after the newest view reported since the last `clearAllTiles`.
- Whether one has is one new ref with three values. It starts as "none", and `clearAllTiles` sets it back to "none". `reportViewport` sets it to "reported". The auto-fit in `pushTileBatch` turns "reported" into "replaced" and leaves the other two as they are. Only "replaced" makes the view unknown.
- `resetFitForNewGeneration` does not touch this ref, because of its second call after an Apply (F9). `applyView` does not either: its product caller runs in the turn of the first look's reissue, after `clearAllTiles`.
- The body of `shownViewportBbox` becomes one local function that both callers use. Its answer does not change.
- `TileBatchIngestOutcome` gains `cutOnlyOutsideView?: boolean`, passed on from the result. It is optional: a stub that leaves it out keeps today's meaning.

**Why the auto-fit guard.** After an Apply or a Clear the camera still shows the old view while the new look's first batch is judged. The auto-fit then moves the camera onto that batch's whole extent, cut rows included. Judged against the old view, the flag would stay down with cut rows in the new one.

**Why the second half of the guard.** After an Apply the user can pan before the new look's first batch arrives. That view is planned; the auto-fit then moves the camera elsewhere without a plan. The tiles' answer is then about a view no longer shown. Without the guard the complete sentence could show there with rows missing, where main shows the over-budget sentence.

**2.4 `frontends/shell/src/residency/candidateArmSession.ts`**
- In `ingestAndMaybeEstablishFrame`, the block under `if (outcome.overBudget)` runs only when `outcome.cutOnlyOutsideView !== true`. The field is never true for a tile, so a tile's path does not change.
- `bboxesIntersect` is imported from `extent.ts` and still exported here, where the existing test imports it.
- The comment at that block says why.

**2.5 What the user is told.**
- No string changes, and no code that builds a line changes. `residencyStatus.ts` is not in the diff.
- During a first open, while the view is known (C4), the over-budget sentence no longer shows for rows cut outside the view. Nothing shows in its place until the look ends, as when nothing was cut. At rest after an open the line is what it is on main: the look's end plans, and the plan sets the flag again.
- On a reissue with a plan during the look, when the view is known and every cut row lies outside it, the line at the end of a look that does not fail is the tiles' own answer. For one that fails, see (iii).
- **Four moments where main shows the over-budget sentence and this piece does not, named and left (accepted by ADV-2026-12-22-36 item 1):**
  - **(i) A move during a first open** onto rows the look has already cut. No tile frame exists yet, so the move plans nothing. Nothing shows until a later cut in the new view raises the flag, or the look ends. A look that ends clean has the shown view planned; one that fails shows the failure sentence. The complete sentence cannot show, since the look is running (F8). No test covers this move.
  - **(ii) A move onto the cut rows after a reissue** whose look ended after a plan. The complete sentence was true when it came. It stands through the move and the 120 ms after its last camera change, until the plan runs, and is untrue meanwhile. On main this is so after any settled complete view; this piece adds one way to it.
  - **(iii) C6.** The failure sentence says that part of the view failed to load, also when the tiles brought every part. Main shows it in the same way when such a look fails with nothing cut.
  - **(iv) A file with no usable covering column,** on such a reissue. The "not loaded" sentence shows at the look's end, and its second half is untrue, as after any plan on main. It has its node (§2.6).

**2.6 What this piece leaves.**
- **Choice 2:** a tile's trim that falls only outside the view. It gets a node of its own when this piece merges (ADV-2026-12-22-36 item 5).
- A look's cut **inside** the view on a reissue after a plan: the flag stands until the next camera change, as today.
- A cut judged while the view is not known (C4): on a reissue after a plan the flag stands until the next camera change, as today, even when the cut rows lie outside the view.
- **An auto-fit after a plan.** After an Apply and a pan before the first batch, main can show the complete sentence over a view that was never planned: with no cut, or with a cut that came before the panned view's plan, since that plan sets the flag again. This piece neither repairs it nor adds to it. It has a node of its own (ADV-2026-12-22-36 item 4).
- A cut row just outside the view whose stroke or symbol would reach into it.
- KNOWN-LIMITATIONS item 90; and the second half of the third ending for a file with no usable covering column, which keeps its own node (ADV-2026-12-22-30 item 2, point 2).
- The node `complete-sentence-does-not-outlive-an-accepted-camera-change`: §2.5 (ii) is one more way to it, and is written on its record. §2.5 (i) and (iii) each get a line there (ADV-2026-12-22-36 item 2).
- The node `over-budget-sentence-stays-up-through-a-fill`.

**2.7 Constitution.**
- Shell only (docs/02). No control-plane, data-plane or MCP surface. ADR-006 class 1: no undo.
- ADR-010 rule 5: a cut in the view as it stands when the batch arrives is told at once, and so is every cut while the view is not known. One the view moves onto later is told by that view's own plan or by a later cut in it; on a first open, at the latest when the look ends (§2.5 (i)). Rule 6: no new constant.
- **ADR-028:** no note (ADV-2026-12-22-30 item 2, point 8). The look is not part of the cover, so the notes on the latch do not speak of it. The latch, the protection of tiles in view, durable partiality and Amendment 2's reopen condition 2 are not touched.
- docs/08: no claim. No OS-dependent code.

**2.8 The human's three rules of 2026-12-17** (verbatim).
- "An operation says which records it will use, and how many when that is known, beside its button." Kept: no operation or button is touched.
- "Scrolling never changes a control that is not open." Kept: no control or scrolling is touched.
- "Opening a tool never moves the map." Kept: the camera is read and never written.

**2.9 Posture.**
- (a) docs/09: this piece changes nothing.
- (b) The data plane's admission of a consumer (ADR-019, ADR-020): this piece changes nothing.
- (c) The page's calls, its commands and `capabilities/`: this piece changes nothing. The same commands are called; the number of tile queries can differ.
- (d) It reaches no integration binary: TypeScript in frontends/shell only.

**2.10 Declared unchanged and not edited.** `tileResidentSet.ts`, `tileGrid.ts`, `tileGridConstants.ts`, `tileViewportStreamManager.ts`, `residencyStatus.ts`, `App.tsx`, `KNOWN-LIMITATIONS.md`, every existing test, `engine/`, `kernel/`, `protocol/`, `renderer/`, `src-tauri`, lockfiles.

## §3 Fixtures

No file fixture. The scene is the probe's, rebuilt in the new test file.
- **Mocks:** those of `candidateArmSession.realIngest.test.tsx`, with `MAX_RESIDENT_VERTICES` at 7. Canvas 400 by 300. One plan per camera change, after the session's own debounce.
- **Rows:** 4 vertices each, each with its own box, built by a local builder like the probe's. A one-row batch of the shared `attributeBatchIpc` always lies at (0..1, 0..1), so it cannot place a row elsewhere.
  - row 1 at (0..1, 0..1);
  - row 2 at (10..11, 0..1);
  - row 3, placed by each test that uses it: beside row 2, or in S10 inside row 1's box.
- **The kernel's part:** a tile query is answered with the scene's rows whose boxes meet the tile's box, then a clean end, unless a test says otherwise.
- **Setup assertions,** in S1 to S5: after the look's first batch the shown view meets row 1 and not row 2; after the move, where a test has one, it meets row 2 and not row 1. The other tests follow §4.2.
- **Tile counts are not asserted,** since the frame comes from the look's whole extent. S5 is the one exception: its setup asserts that one tile is asked for after the move.

## §4 Tests

**4.1 In `frontends/shell/src/canvas/tileIngest.test.ts`**, new describe "ingestTileBatch: where the cut rows lie (row 34, choice 1)".
- **U1**, `row 34, U1: a trim whose cut rows all lie outside the view says so`. Row 1 in view is kept, row 2 is cut. Expected: `overBudget` true, `cutOnlyOutsideView` true.
- **U2**, `row 34, U2: a trim that cuts one row in the view does not say so`. Two rows cut, the first outside the view and the last in it. Expected: false.
- **U3**, `row 34, U3: with no view known, a trim does not say its cut rows are outside`. `viewBox` answers null, then is left out. Expected: false both times.
- **U4**, `row 34, U4: a cut row the map already holds does not count as missing from the view`. A new row outside the view does not fit; a held row in view follows it and is cut with it. Expected: true.

**4.2 New file `frontends/shell/src/residency/candidateArmSession.firstLookPlace.test.tsx`**, describe "row 34, choice 1: the first look judges place". "No over-budget event" means none over the whole run; in S7 and S8, none from the reissue on.
- **S1**, `row 34, S1: a first look that cuts rows only outside the view shows no over-budget status`. The look sends [1], then [1, 2], and ends; the tiles answer. Expected: no over-budget event; complete; row 1 resident.
- **S2**, `row 34, S2: a move onto the cut row, within the budget, ends complete with the row there`. As S1, then the view moves onto row 2. Expected: row 2 resident; complete; no over-budget event.
- **S3**, `row 34, S3: a move onto the cut row where the view is over the budget ends on the over-budget sentence`. Rows 2 and 3 both lie in the new view. Expected: over budget at rest; rows 2 and 3 not both resident.
- **S4**, `row 34, S4: in a file with no usable covering column, a move onto the cut row ends on the some-areas-not-loaded sentence`. Every tile query is refused with an `SkpCallError` of code `engine.no_covering_bbox`. Expected: at rest after the move, exactly `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT`; row 2 not resident; no over-budget event.
- **S5**, `row 34, S5: a covering tile that cuts a row outside the view still raises the over-budget status`. The look sends [1] only, so the tiles are small. Row 3 is at (11..12, 0..1), so rows 2 and 3 meet at x = 11. The view moves inside the one tile whose right edge is x = 11, taken from the manager's own frame and level, and stays left of 11. That tile sends [2, 3]. Setup assertions: one tile is asked for after the move; its box meets row 3; the shown view does not. Expected: an over-budget event; the tile's stream cancelled; the tile not complete.
- **S6**, `row 34, S6: after an Apply, a first batch cut before the auto-fit raises the over-budget status`. A settled open whose look sends [1], then [1, 2], so that a tile is 1.375 wide; then a reissue without `keepCamera`, whose first batch is [1, 2]. Expected: the last event after that batch is over budget.
- **S7**, `row 34, S7: a refill whose look cuts rows outside the view after a pan ends on the tiles' own answer`. A settled open as in S6, then a reissue with `keepCamera`, as a Colour-by refill makes; events are counted from the reissue; its look sends [1]; a small camera change plans and the tiles end; the look sends [1, 2] and ends. Expected: complete; no over-budget event.
- **S8**, `row 34, S8: a refill whose look cuts rows outside the view and then fails ends on the failure sentence`. As S7, with the look ending in `ProducerFailed`. Expected: exactly `SETTLED_PARTIAL_FAILURE_TEXT`; no over-budget event.
- **S9**, `row 34, S9: after an Apply, a fit that replaced the user's own move raises the over-budget status for a later cut`. A settled open as in S6, then a reissue without `keepCamera`; a small camera change is reported; the canvas's `resetFitForNewGeneration` is called once more, as `applyFilter` does after an issued request (F9); the plan runs and the tiles end, before the look's first batch, so that a tile's batch with row 1 takes the auto-fit; the look sends [1], then [1, 2]. Setup assertion: before the look's first batch the shown view is not the reported one, and does not meet row 2. Expected: the last event after that batch is over budget.
- **S10**, `row 34, S10: a first look that cuts a row in the shown view raises the over-budget status`. The look sends [1], and the auto-fit shows row 1. It then sends [1, 3], with row 3 at (0.2..0.8, 0.2..0.8). Setup assertion: the shown view is known and meets row 3. Expected: the last event after that batch is over budget; row 3 not resident.

**4.3 On the base.** U1 to U4 fail (the field does not exist). S1, S2, S4, S7 and S8 fail, each at its no-over-budget assertion, and S7 and S8 also at the final sentence. In these five the no-over-budget assertion and the final sentence are both `expect.soft`, so that one run shows which of the two failed. **S3, S5, S6, S9 and S10 pass:** they hold what must not change.

**4.4 Existing tests.** None changes. Stubs that give the look `overBudget: true` leave the new field out and keep today's result.

**4.5 Mutations.** Each is applied alone in the worker's tree, observed, then reverted. "Must fail" is the prediction. Any other failure is recorded by name and is not a stop.

| # | Mutation | Must fail |
|---|---|---|
| M1 | the session ignores `cutOnlyOutsideView` | S1, S2, S4, S7, S8 |
| M2 | the ingest answers true whenever a trim cut a row | U2, U3, S3, S5, S6, S9, S10 |
| M3 | the ingest judges the whole batch's extent and not the cut rows' | U1, U4, S1, S2, S4, S7, S8 |
| M4 | a cut row the set holds counts | U4 |
| M5 | an unknown view counts as "outside"; a call without `viewBox` keeps its answer | U3 (its null half), S6, S9 |
| M6 | the canvas passes `viewBox` for every key | S5 |
| M7 | the canvas answers the shown box while an auto-fit is still to come | S6 |
| M8 | the session never raises the flag at an ingest | S3, S5, S6, S9, S10 |
| M9 | `isFillComplete` skips its check of each covering tile | S4 |
| M10 | the canvas ignores that the auto-fit replaced a reported view | S9 |

Directly above each new `it(`, within 500 characters of its name: `// RECORDED MUTATION (M<n>, row 34 choice 1's form, section 4.5): <the mutation in words>.` Later: `// OBSERVED AT <commit> (mutation M<n>): <the assertion as printed> Reverted after observing.` The comment names M3 for U1; M2 for U2 and S10; M5 for U3; M4 for U4; M1 for S1, S2, S7 and S8; M8 for S3; M9 for S4; M6 for S5; M7 for S6; M10 for S9. `scripts/plan/verify-mutation.mjs` checks the names only; a run of it is not an observation of a mutation.

## §5 Predictions, runs, invalidators

**Preparation, in the piece's own worktree:** `npm ci` in `renderer/bundle-viewer` and in `frontends/shell`, then the shell's `npm run build`.

**Before the commit, by the worker**
- **The base check.** Both merges of §0.3 are ancestors of the base. `git diff --quiet <later merge> <base> --` over the five existing files of §7, `tileResidentSet.ts`, `tileViewportStreamManager.ts` and `residencyStatus.ts` exits 0. If not, stop.
- **R0, the first step (ADV-2026-12-22-30 item 4).** Before any product line changes, S5, S6, S9 and S10 are set up on the base and must pass there. If one cannot be set up as §4.2 says, or does not pass, stop.
- **R1, red on the base.** All test changes, the four product files at `<base>`. Predicted to fail exactly as §4.3 says.
- **R2, the head.** Both test files pass in full, and so do the session test files of the B and C repair and of lead A's repair.
- **R3, M1 to M10** as §4.5 predicts. After each, the product files match the head again.
- **R4, the whole shell.** `npx vitest run` and `npx tsc --noEmit`, each exit 0.
- **R5, from the root.** `verify-cites`, `verify-mutation --base <base> --head HEAD`, `verify-test-claims`, each exit 0.

**After the commit, one at a time**
- `npm run e2e:regression` and `npm run e2e:selection`.
- `npm run e2e:open-fills-fit-view -- --measure-build <exe>`, run for its pass or fail and not for its numbers. It asserts the complete sentence after an open.
- These show nothing broken. None is claimed to reach a look that cuts rows.

**How each run is made:** in the project's machine hold, with its start and end by `date -u`, its exit code recorded, and a bound on time and log size.

**The gate repeats** R1, R2, M1, M2, M5, M6, M7 and M10.

**Stops that go to the advisor**
- R1 fails any other set.
- An existing test fails at the head.
- S2, S3 or S4 ends complete with row 2 missing.
- A plan asks for more than 160 tiles in the harness.
- R0 does not pass.
- A string is shown at a moment when it is untrue and was not shown there before, other than the three sentences that §2.5 names at (ii), (iii) and (iv).
- Lead A's repair on main changed a symbol that §2 edits.

**A timed series is not owed.** The added work is one pass over the cut rows of a look's batch, only when a trim cut something. No such pass is added per tile batch or per row that is kept. The guard adds one assignment per reported view, so one per camera tick of a drag. On a reissue the tile queue is no longer held back by the look's flag, so more tile queries can run beside the look. That is a reading, not a measurement. What would show either: the time of `ingestTileBatch` for a trimmed look batch, and the tile queries counted during a look, both in the residency harness on the declared large dataset.

## §6 Instruments

Assertions only: the session's events reduced to the shown sentence, the resident ids, and the ingest's result. No measurement.

## §7 Declared values and ceilings

- **No new product constant.** Test-only values: cap 7; at most 160 tiles in one plan.
- **Size**, insertions plus deletions by `git diff --numstat <base> HEAD`:

| File | At most |
|---|---|
| `frontends/shell/src/canvas/tileIngest.ts` | 40 |
| `frontends/shell/src/canvas/WorkingCanvas.tsx` | 42 |
| `frontends/shell/src/residency/candidateArmSession.ts` | 25 |
| `frontends/shell/src/canvas/extent.ts` | 12 |
| `frontends/shell/src/canvas/tileIngest.test.ts` | 90 |
| `frontends/shell/src/residency/candidateArmSession.firstLookPlace.test.tsx` | 455 |
| **In all, 6 files: product 119, tests 545** | **664** |

- An overrun is recorded as class 8, with this section not edited. Past 700, stop.

## §8 Block on sight

1. Any line of `residencyStatus.ts`, `App.tsx`, `tileResidentSet.ts`, `tileViewportStreamManager.ts` or `KNOWN-LIMITATIONS.md` is in the diff.
2. A word of a string, or code that builds a shown line, changes.
3. A tile's trim is judged by place.
4. A view that is not known in C4's sense is read as "outside".
5. `overBudget`, the partial mark, the cap or the order of admission changes.
6. The repair of leads B and C, or of lead A, is not beneath the branch.
7. An existing test is changed or removed, or any `skip`, `todo` or `fails` is added.
8. A new parameter or field has no product caller or reader.
9. The new session test calls `ingestTileBatch` or `TileResidentSet` itself, or replaces more than §3's mocks.
10. Anything of choice 2, of item 90 or of `release/v0.2`.
11. A claim beyond §1, a performance claim, or a `verify-mutation` run called an observation.

## §9 Gates

Four: two on this form, two on the build.
- **Architect, on the form:** §1 against §2; ADR-028 and ADR-010 rules 5 and 6; the facts of §0.4 at the base; §8's list as complete.
- **Reviewer, on the form:** each test against its claim; each mutation against its test; the red set of §4.3; the area sum of §7.
- **Architect, on the build:** docs/01 principles 7 and 8, ADR-006, ADR-010, ADR-028, and §8 item by item. The seam from ingest to canvas to session is read on both sides, and S1 is its test from the real shape.
- **Reviewer, on the build:** the full diff and each test; the repeats of §5; the four posture lines; the three rules.
- **Both build gates** say in so many words: no word of a string changed, and no code that builds a shown line changed.
- **Operator:** no walkthrough row. The case needs a look past the render budget whose cut rows all lie outside the view, which a person cannot set up on purpose.

## §10 Amendments

*Opens empty; append-only.*

### Amendment 1, 2026-12-23 (class 3, pointers and tense, before any code; ADV-2026-12-23-13 item 5)

No claim, test, mutation or ceiling changes.

- **§0.3.** The two merges are made: the repair of leads B and C is `cb9498560` (pull request 467), the repair of lead A is `cf85993b2` (pull request 470). A third goes between them and this piece: the piece of node `apply-then-a-pan-before-the-first-batch-the-complete-sentence-over-a-view-never-planned`, whose merge commit is entered here before the first commit of code. The architect re-reads §0.4 at the latest of the three, and the base check of §5 names that one as the later merge.
- **§2.3, "Why the second half of the guard".** With that piece beneath, the view the automatic fit shows is asked for after the session's ordinary wait. The sentence that the fit moves the camera elsewhere without a plan is then true only until that wait has run. The guard stays as written; by the architect's reading it is then stricter than needed and never claims too much.
- **§2.6, "An auto-fit after a plan".** It says what main does without that piece. Its last statement stands: this piece neither repairs that case nor adds to it.
- **Unchanged by the same reading, and confirmed at the re-read:** F1 to F9; S9 passes and M10 fails it.

### Amendment 2, 2026-12-23 (class 3, what is read again before any code; ADV-2026-12-23-16 item 6)

No claim, test, mutation or ceiling changes here. The list is topic 8 of the architect's form gate of the piece named in Amendment 1 (`state/consults/gates/2026-12-23-the-fit-after-a-move-is-planned-form-gate-architect.md`), which found Amendment 1's list not whole. "The wait" is the session's ordinary wait before a plan. Each entry is by reading, and is confirmed or corrected at the re-read of §0.4, at that piece's merge.

- **F4, last sentence.** Untrue when the fitted view is still in the wait at the look's end: its plan sets the flag again.
- **F9, the pending change whose plan still runs.** Untrue when the first batch comes inside that wait: the fitted view takes the move's place.
- **§2.6, a cut judged while the view is not known.** That it stands until the next camera change becomes conditional, for the same reason.
- **§0.5, no third way between F3 and F4.** Read again against the merged code.
- **§5.** R2 also runs that piece's session test file. The base check and the last stop name that piece's merge beside the two of §0.3, and so does §8 item 6. That piece changes `TileBatchIngestOutcome`, `pushTileBatch` and `ingestAndMaybeEstablishFrame`.
- **S9** is read directly after the look's batch, since the fitted view's plan comes one wait later and can clear the flag. M10 is still predicted to fail it.
- **The second half of the guard** (C4's second half, the three-valued ref of §2.3, the assignment in `reportViewport`, S9 and M10) stays for now. At the re-read the architect names each order in which a fitted view stays unplanned: a map with no size at the fit, a Cancel between a reissue and its mint, a first look that fails, and any other. Of each the architect says whether that half is what keeps the line true there. The advisor rules on keeping or dropping it from that paper, before the first commit of code.

### Amendment 3, 2026-12-23 (class 3, lines of record and words, before any code; the re-read of §0.4 that §0.3 and Amendment 2 order)

No claim, test, mutation, ceiling or shown string changes here. Everything is by reading, at main e9d80ef0580261bbd34d91743aa4e7101c7869ca.

- **The merges beneath this branch (§0.3).**
  - The repair of leads B and C: cb949856091a0d3374d894c5a0d9bda27dc46135 (pull request 467).
  - The repair of lead A: cf85993b26586b15e91ab1a8b8c4c597e649f537 (pull request 470).
  - The fit after a move is planned: e9d80ef0580261bbd34d91743aa4e7101c7869ca (pull request 472). It is the latest, and the later merge of §5's base check.
- **F1, F2, F3, F5, F6, F7 and F8 hold as written.** Beside F3: the latch reads `isTileCutShort`, a tile trimmed or stopped before its end. Beside F8: `isFillComplete` and the residency accessor read each tile through `isTileWhole`.
- **F4, last sentence, holds in these words:** the flag then stands until the next plan: that of the next camera change, or that of a fitted view still in the wait when the look ends.
- **F9, the end of its fourth sentence, holds in these words:** and its plan still runs, unless the first batch that fits the map comes inside the wait on a map with a size: the fitted view then takes the move's place in the wait.
- **§0.5.** The hypothesis stands. The fitted view's plan is one more way for the flag to be set again on a reissue. It is no way for the false sentence to outlast the look on a first open, where no plan runs before the look ends.
- **§2.3, "Why the second half of the guard", and Amendment 1's word on it.** The fitted view is now planned when the wait ends, on a map that had a size at the fit. In most orders the second half is stricter than needed. In one it is what keeps the over-budget sentence up: a map made larger after such a fit, and a row cut after the fitted view's plan, outside the area then shown.
- **§2.6, two entries.** A look's cut inside the view on a reissue after a plan, and a cut judged while the view is not known: where the cut comes before the plan of a fitted view in the wait, the flag stands until that plan. Otherwise it stands until the next camera change, as written.
- **§2.6, "An auto-fit after a plan".** The third merge answers it for a map that has a size at the fit. What is left has its own node: a map with no size at the fit, and a map made larger after it. This piece repairs neither.
- **§5.** R2 runs, of the three pieces beneath, `candidateArmSession.lostRows.test.tsx`, `candidateArmSession.failedTile.test.tsx` and `candidateArmSession.fitAfterMove.test.tsx`. Lead A and the repair of leads B and C changed no symbol that §2 edits. The third merge changed `TileBatchIngestOutcome`, `pushTileBatch` and `ingestAndMaybeEstablishFrame`; §2 holds for each of them as written.
- **§4.3 and §4.5.** The base predictions stand. Each mutation has its line.
- **ADV-2026-12-23-25, the ruling on this re-read.** The second half of the guard stays, with S9 and M10 (item 1). The last stop of §5 is recorded as closed (item 4), on two grounds: Amendment 2 already names the three symbols that the third merge, e9d80ef0580261bbd34d91743aa4e7101c7869ca, changed, and by the architect's reading §2 holds for each as written. Both build gates read the form with this amendment and say whether the nine facts of §0.4 hold at their head (item 5).

### Amendment 4, 2026-12-23 (closing; class 8 and the record of the build): budget overrun, §7 not edited

This amendment is the custodian's. It carries references, figures and departures. It changes no claim, no limit and no test.

- **Size (class 8).** §7 gives the new session test 455 lines. By `git diff --numstat 91cdaa202aa20b41a3713394054d83abff2cf905 a7fdebe7bbf67813456c35dfa24d33c9ce927970` it has 475, and the tests in all 565 against 545; the rest are inside their rows: `tileIngest.ts` 20 of 40, `WorkingCanvas.tsx` 25 of 42, `candidateArmSession.ts` 17 of 25, `extent.ts` 5 of 12, `tileIngest.test.ts` 90 of 90. In all 632 of 664, in 6 files. The row was passed because it did not count the comment lines that record the mutations beside the tests, as §4.5 asks. §7 stays as it was written.
- **The range the gates read:** 91cdaa202aa20b41a3713394054d83abff2cf905...a7fdebe7bbf67813456c35dfa24d33c9ce927970, two commits: 19be24792b81ebfdff5219c81fd9d3a9107483b8, the repair with its tests; a7fdebe7bbf67813456c35dfa24d33c9ce927970, the recorded mutations. Main at 91cdaa202 holds the three merges beneath the piece that Amendment 3 names.
- **Departures of the build,** by the worker's report: the doc comment of `bboxesIntersect` was written shorter when the function moved to `extent.ts`, and its body is the same text; the first type check found 15 errors in the piece's own new test, which were mended before the commit, and the whole shell suite was run again at the head.
- **§2.5 (i), one more way to it.** A map made larger while the look runs, before any view was reported since the last clear of all tiles, plans nothing: on a first open, an Apply, a Clear or a refill. When rows the look has already cut lie in the added area, nothing shows until a later cut in the shown view raises the flag, or the look ends, as (i) says. The complete sentence cannot show, since the look is running (F8). No test covers it. (The architect's words, D2 of their gate; taken by the advisor's word by message of 2026-12-23. No sentence that is untrue shows there, and no code changes.)
- **§2.5 (i), beside it:** the same silence comes on a reissue, where a tile frame exists. A move during the look onto rows it has already cut shows nothing until its plan has run and that view has come to rest, or a later cut raises the flag. A window made larger before any move is planned only when the look ends clean. (The reviewer's words, N3. The third sentence stays, since the words above say it only by pointing to (i); ADV-2026-12-23-36 item 6.)
- **Moment (v) of §2.5,** in the words of ADV-2026-12-23-36 item 2: §2.5, a fifth moment: the over-budget sentence can stand longer than on main. A plan that takes the flag down and finds no tile to fetch, while the look still runs, leaves the sentence up; main does the same. On main a later cut of the look outside the view raises the flag again, and the next plan that has tiles to fetch then clears the sentence. With this piece that cut raises nothing, so the sentence stands until the look has ended and the fill is at rest, or until a later plan that runs under a raised flag and has tiles to fetch. It is one more way to the node `over-budget-sentence-stays-up-through-a-fill`.
- **The stop.** §5's stop on an untrue sentence at a new moment was met by moment (v). It went to the advisor, and ADV-2026-12-23-36 item 1 closed it: the moment is a named limit of this piece. §5 is not edited.
- **§3, setup assertions:** S5 asserts the setup §4.2 gives it, and not the one §3 names for S1 to S5. (The reviewer's words, N3.)
- **The count of the orders, and moment (ii).** The reviewer's corrected model ran once, at a7fdebe7b. Its limit: every order of up to three camera changes, in 224 scenes of one dimension with two grid tiles, all explored whole. At rest, 1717966643 orders, the head shows the complete sentence falsely where main does not in none; with no plan waiting, in none. While a camera change waits its 120 ms it does so in 4149 pairs of states, which 134320 orders reach. The script compared every pair: in each the plan takes the sentence away, and each of the 4770 ways into one is a reported camera change over a sentence that was true just before. That is §2.5 (ii), and no other cause was found. The 3616 orders of the reviewer's first count came from a fault of its first model, and not from the piece. ADV-2026-12-23-41 rules that item 3 of ADV-2026-12-23-36 is met.
- **The three suites** in the app, at a7fdebe7b, one start each, all green: regression, selection, open-fills-fit-view. None of them reaches a first look that cuts rows; they show that nothing else broke.
- **The second half of the first-look guard** stays, with S9 and M10 (ADV-2026-12-23-25). The piece on the larger window reads again whether they are still needed (ADV-2026-12-23-33 item 7).
- **What this piece leaves,** as §2.6 and §5 say it: a tile's own cut outside the view still raises the sentence. It is choice 2, which gets a node of its own when this piece merges (ADV-2026-12-22-36).
- **Gates:** `state/consults/gates/2026-12-23-row-34-choice-1-the-first-look-judges-place-build-gate-architect.md`, PASS WITH NOTES, and `state/consults/gates/2026-12-23-row-34-choice-1-the-first-look-judges-place-build-gate-reviewer.md`, PASS WITH NOTES, with its dated addition at the same head, `state/consults/gates/2026-12-23-row-34-choice-1-the-first-look-judges-place-build-gate-reviewer-addition-the-corrected-count.md`, PASS WITH NOTES. **Reports of the build:** `state/consults/gates/2026-12-23-row-34-choice-1-the-first-look-judges-place-build-worker-report.md` and `state/consults/gates/2026-12-23-row-34-choice-1-the-first-look-judges-place-the-three-suites-at-a7fdebe7b-tester-report.md`.
