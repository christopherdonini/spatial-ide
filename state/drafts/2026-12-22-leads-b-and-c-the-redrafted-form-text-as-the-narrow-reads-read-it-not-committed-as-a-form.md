# frontends/shell: a tile that loses a row while its stream runs does not read complete (a-streaming-tile-that-loses-rows-still-reads-complete) — full form, all four gates

*File: `governance/forms/frontends/A-STREAMING-TILE-THAT-LOSES-ROWS-STILL-READS-COMPLETE-PREREGISTRATION.md`. PLAN node: `a-streaming-tile-that-loses-rows-still-reads-complete`, or the id the custodian has given it.*
*Drafted by the architect, by reading only, at main c425292e456321f01b2fa315949cc513830c4157. Nothing was run by the drafter; every outcome of a test named here is a prediction.*
*Committed before any code. Append-only once committed. Self-references are by section, amendment and item, never by line. §10 opens empty.*
*Form: full, all four gates. The piece changes when the map tells the user that a view is complete: a stated guarantee and a property under test.*
*Every sentence about a ruling is a paraphrase. Text marked verbatim is copied from the file named.*

## §0 Disclosure

**0.1 Authority.**
- ADV-2026-12-22-07: route 1; leads B and C are one piece; lead A is its own piece after it; row 34's choice 1 follows both.
- ADR-028: Decision items 2 and 3; clarifications 2 (partiality is durable and re-requestable) and 3; Amendment 2(c) and its reopen condition 2; Amendment 3 (a tile that meets the view is protected; a protected suppressor is marked partial, never let go); the note of 2026-09-13.
- docs/01 principles 7 and 8; ADR-006 class 1; ADR-010 rule 5.

**0.2 Evidence, not Authority.** The tester's probe report on the two leads beside row 34 and lead A, dated 2026-12-22 (`state/consults/`): its cases B1, B1g and C1 to C4, and its scene.

**0.3 Not read by the drafter.** `release/v0.2`; the engine's order of tile batches; the bodies of the e2e suites.

**0.4 Facts to confirm at the base, by symbol.**
- **F1.** The session's manager `onTerminal` calls `markTileComplete` when the terminal is `Completed`, the generation entry is this stream's, and `allUntrimmed` holds. `TileResidentSet.markTileComplete` sets `partial` to false with no check.
- **F2.** `evictTile` returns `[]` at once for a protected key. For an owned id it calls `markTilePartial` on a protected suppressor and lets an unprotected one go.
- **F3.** The canvas's `clearTile(tileKey)` calls `evictTile(tileKey)` with no second argument. Its one product caller is the session's `onTileSuperseded`.
- **F4.** In `handleViewportChange`, `manager.onCameraChange` (which prunes) runs before `applyTileViewportContext`. So during the prune, `currentViewportTileKeysRef` holds the last plan's protection.
- **F5.** The prune keeps every tracked tile in the new membership and drops the rest. So a tile in flight was in the last plan's view.
- **F6.** `applyTileViewportContext` returns `!plan.overBudget && !anyPartialInViewNow`. The session sets the over-budget flag to its negation.
- **F7.** `TileResidentSet.isTilePartial` has one product caller, F6's latch.
- **F8.** `ResidentBatch` carries `streamHandle`.
- **F9.** `onCameraChange` asks for a covering tile that is not tracked and for which `isTileCompleteInCandidateSet` is false.

## §1 Claims

Each claim holds in the harness of §3: the real session, manager, canvas, decode, ingest and resident set, with the kernel's boundary mocked and the cap lowered to 19.

1. **C1, the general claim.** No order of deliveries, evictions and camera changes in the harness ends with the complete sentence while a row that a covering tile's stream delivered or gave up is not resident.
   - *Falsified by* the walk (§4.2, S8) finding one such order, or by B1, B2 or C1 showing the complete sentence with a row missing.
   - *Not covered:* more than two sharing tiles in the walk; a stream that fails (lead A); the look streaming beside tiles; a filter; the drain's drop; the engine's real order; the shipped cap.
2. **C2, the loss.** A tile that loses a given-up row reads incomplete while that row is not on the map, its own stream's clean end included. *Falsified by* U1's first half, or by U3.
3. **C3, recovery.** While the row is not on the map, such a tile is asked for again at the next camera change that covers it. If its rows fit, it reads complete with the rows resident. *Falsified by* S6.
4. **C4, no endless asking.** It is asked for at most once per camera change, and not again once complete. *Falsified by* S6's query counts.
5. **C5, drawn rows.** When a camera change cancels one tile, a tile in both views keeps the rows it owns. *Falsified by* S5 or S7.
6. **C6, the sentence.** A lost row alone raises no over-budget status. *Falsified by* S6 or S7 receiving a `candidate-over-budget` event.
7. **C7, no untrue "not loaded" at rest.** When the fill has come to rest and every row a tile lost is on the map again, by whichever tile, the loss does not hold the "not loaded" sentence. *Falsified by* S9.

**May not be claimed:** anything at the shipped cap or on the real engine; how often the fault occurs; any speed; anything about lead A or row 34; anything on `release/v0.2`; that a test passed before its run is filed.

## §2 The change

**2.1 `frontends/shell/src/canvas/tileResidentSet.ts`**
- `TileEntry` gains one field, `lostIds: Set<bigint>`: the ids of the rows this tile gave up as duplicates and then lost when their owner was let go, and has not itself delivered again since.
- `markTileResidentEmpty` creates entries with an empty set. On an existing entry it leaves the set as it is.
- `evictTile`, at a protected suppressor: adds the id to that entry's `lostIds` in place of calling `markTilePartial`. Nothing else in the cascade changes.
- `addBatch(tileKey, …)`: takes each id of the batch off the `lostIds` of `tileKey`, and of no other tile. It does so whether the row is kept or dropped as a duplicate.
- `isTilePartial` becomes true for the partial mark **or** while an id in `lostIds` is not in `knownIds`, read at the call. `isTileComplete` reads it, so a protected suppressor is still partial in ADR-028's sense, and `isTilePartial` keeps a product caller.
- New `isTileCutShort(tileKey): boolean`: true for the partial mark alone (a trimmed batch, or a stream stopped before its end). Its product caller is §2.2's latch.
- `markTileComplete`: no code line changes. It clears the partial mark alone, so a tile with a lost row still reads incomplete after it.
- The doc comments of these members say the above.

**Why the map decides, and no stream.** What makes a tile incomplete is a row that is not there. A row that another tile brings back is there, so the tile that lost it reads complete. The id is kept all the same: if that other tile is let go in its turn, the row is missing again and the tile reads incomplete again. Only the tile's own delivery takes the id off, because the tile then owns the row or is recorded once more as its suppressor.

**What the removal is for.** It keeps the set small and changes no answer: an id the tile has delivered again is either on the map or added again by `evictTile`. So no test can fail when that one line is deleted, and none is claimed to.

**2.2 `frontends/shell/src/canvas/WorkingCanvas.tsx`**
- `clearTile(tileKey)`: `evictTile` is given a predicate that is true for a key the canvas's `currentViewportTileKeysRef` holds, except `tileKey` itself. The named tile always goes; a suppressor in view is kept with its loss recorded.
- `applyTileViewportContext`: the function passed to `anyPartialInView` is `isTileCutShort` in place of `isTilePartial`.
- The interface comments of `clearTile` and `applyTileViewportContext`, and the comment at the latch, say so.
- No signature changes. `anyPartialInView` and `protectionSetFor` are not edited.

**2.3 `frontends/shell/src/residency/candidateArmSession.ts`, comments only.** The comment at the manager's `onTerminal` calls the untrimmed clean end exactly the proof needed. One line is added: that end clears the partial mark alone, and the tile still reads incomplete while a row it lost is not on the map. No code line changes.

**2.4 What the user is told.**
- No string's words change, no code that builds a line changes, and `residencyStatus.ts` is not in the diff.
- The complete sentence no longer shows with a row missing in the cases of §4.
- `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT` shows there instead. Its doc comment already names "a covering tile that never completed" as a cause, and that covers a loss.
- The over-budget sentence no longer shows for a tile whose only shortfall is a lost row.

**2.5 What this piece leaves undone.**
- **Lead A:** a stream that fails after delivering leaves its tile reading complete.
- **Row 34, choice 1 and choice 2.**
- `relinquishFill` still marks stopped tiles partial, which feeds the over-budget latch at the next plan.
- A tile in the new view but outside the last one, sharing a row with a cancelled tile, is let go whole and asked for in the same plan, as today.
- **The "not loaded" sentence stands through the next fill.** Once shown, it stays until that fill comes to rest, because the session sends no status while tiles are tracked. That is so today for every cause of the sentence; with this piece a lost row is one more cause. During such a fill "Filling has finished for this view" is not true, and once the lost row has arrived neither is "some areas were not loaded".
- A row that its own tile's later clean stream does not send again would keep the tile incomplete, and asked for once per camera change. By reading there is no way to it: a changed filter clears every tile, and a changed source ends the session.
- The missing row waits for the next camera change when the losing stream ends after the last plan.

**2.6 ADR-028.**
- Clarification 2 and Amendment 3 are kept, and better than today: `clearTile` no longer blanks a tile the last plan protected.
- Amendment 2's reopen condition 2 names evidence of a completeness claim over a partial view. The probe is such evidence, and this piece is the answer to it.
- The note of 2026-09-13 says the over-budget latch counts partial tiles. After this piece it counts tiles cut short and not tiles whose only shortfall is a lost row. An appended note is therefore proposed. It waits for the advisor's ruling on its words:
  - **Context:** the latch read every partial tile. A row lost with its owner marked a tile partial and told the user it was the render budget.
  - **Decision:** the latch counts a covering tile that was trimmed or stopped before its end. A tile that lost a row it had given up is partial for completeness and for re-asking while that row is not on the map, whichever tile brings it back, and does not count in the latch.
  - **Consequences:** the view reads as filled with some areas not loaded. Amendment 3's rule and its kept exception are unchanged. Any later comparison of arms across this commit declares the change, by Amendment 3's consequence 5.

**2.7 Constitution.** Shell only (docs/02); no control-plane, data-plane or MCP surface; ADR-006 class 1, no undo. No new constant. No docs/08 claim. No OS-dependent code.

**2.8 The human's three rules of 2026-12-17.**
- "An operation says which records it will use, and how many when that is known, beside its button." Kept: no operation or button is touched.
- "Scrolling never changes a control that is not open." Kept: no control or scrolling is touched.
- "Opening a tool never moves the map." Kept: the camera is read and never written.

**2.9 Posture.**
- (a) docs/09: this piece changes nothing.
- (b) The data plane's admission of a consumer (ADR-019, ADR-020): this piece changes nothing.
- (c) The page's calls, its commands and `capabilities/`: this piece changes nothing. The same commands are called; more tile queries can be sent.
- (d) It reaches no integration binary: TypeScript in frontends/shell only.

**2.10 Not edited.** `tileIngest.ts`, `tileGrid.ts`, `tileViewportStreamManager.ts`, `residencyStatus.ts`, `App.tsx`, `KNOWN-LIMITATIONS.md`, every existing test, `engine/`, `kernel/`, `protocol/`, `renderer/`, `src-tauri`, lockfiles.

## §3 Fixtures

No file fixture. The scene is the probe's, rebuilt in the new test file.
- **Mocks:** those of `candidateArmSession.realIngest.test.tsx`, with `MAX_RESIDENT_VERTICES` at 19. Canvas 400 by 300. One plan per camera change, after the session's own debounce.
- **Tiles:** A is `7:7`, T is `7:8`, V is `7:9`.
- **Rows, 4 vertices each, each with its own box:**
  - row 1: the look's, (0..1, 0..1);
  - row 2: across the edge of A and T;
  - row 5: in A only;
  - rows 3 and 4: in T only;
  - rows 7 and 8: in V only.
- **Views:** S lies inside T only. S2 meets T and V and not A.
- **Setup assertions:** row 2 touches A and T and nothing else; S covers T only; S2 covers T and V and not A.
- **Holding tiles:** at most two tiles are held in flight while the first plan drains, since three streams is the manager's limit.
- **Why 19:** with rows 1, 2 and 5 resident (12 vertices), a batch of 8 passes the cap and lets A go. The largest full set asserted, rows 1 to 4, is 16 and fits.

## §4 Tests

**4.1 In `frontends/shell/src/canvas/tileResidentSet.test.ts`**, new describe "TileResidentSet: a row lost with its owner".
- **U1**, "lost rows, U1: a row lost under the tile's latest stream outlives that stream's completion, and the tile's own later delivery of it ends the loss".
  - `A` delivers 2 under `sh_a`; `T` delivers 2 and 3 under `sh_t1`; `A` is let go with `T` protected; `markTileComplete("T")`.
  - Expected: `T` not complete, `isTilePartial` true.
  - Then `T` delivers 2 and 3 under `sh_t2`, and `markTileComplete("T")`. Expected: complete.
- **U2**, "lost rows, U2: a clean end clears a trim while a lost row keeps the tile incomplete, and a lost row alone is not cut short".
  - As U1, with `T`'s first batch marked trimmed.
  - Expected after `markTileComplete`: `isTileCutShort` false, `isTilePartial` true, `isTileComplete` false.
- **U3**, "lost rows, U3: a lost row that another tile brings back leaves the tile complete, and is lost again when that tile is let go".
  - As U1's first half: `T` not complete. Then `B` delivers 2 under `sh_b`. Expected: `T` complete.
  - `B` is let go with `T` protected. Expected: `T` not complete.
  - `B` delivers 2 again; `T` delivers 2 and 3 under `sh_t2`; `B` is let go with `T` protected; `markTileComplete("T")`. Expected: `T` not complete.

**4.2 New file `frontends/shell/src/residency/candidateArmSession.lostRows.test.tsx`**, describe "a tile that loses a row while its stream runs". Unless a test says otherwise, its first assertion is the status line's words.
- **S1**, "lost rows, B1: a tile whose own batch lets the owner of its given-up row go does not read complete at its clean end".
  - A sends [2, 5] and completes; the view moves to S; T sends [2], then [3, 4], then completes.
  - Expected: the "not loaded" sentence; `isFillComplete` false; ids 1, 3, 4; no over-budget event.
- **S2**, "lost rows, B2: a streaming tile whose given-up row's owner is let go by another tile's batch does not read complete".
  - A sends [2, 5] and completes; T and V are held; the view moves to S2; T sends [2]; V sends [7, 8]; T and V complete.
  - Expected: the "not loaded" sentence; row 2 not resident.
- **S3**, "lost rows, C1: a streaming tile in view does not read complete after a camera change cancels the owner of its given-up row".
  - A sends [2, 5]; T sends [2, 3]; the view moves to S; T sends [4] and completes.
  - Expected: the "not loaded" sentence; ids 1, 3, 4; A not resident.
- **S4**, the control, "lost rows, C2: with no shared row, a camera change lets the cancelled tile go and the view reads complete".
  - A sends [5]; T sends [3]; the view moves to S; T sends [4] and completes.
  - Expected: A not resident (asserted first); the complete sentence; ids 1, 3, 4.
- **S5**, "lost rows, C3: a camera change that cancels a neighbour leaves the rows a tile in view has drawn".
  - As S3 to the move. Expected at once: row 3 resident.
  - T completes with no further batch. Expected: the "not loaded" sentence, row 3 still resident.
- **S6**, "lost rows, C4: the tile is asked for once at the next camera change, reads complete with the row there, and is not asked for again".
  - As S3, asserting one query for T after its end. One small camera change: two queries. T sends [2, 3, 4] and completes.
  - Expected: the complete sentence; ids 1, 2, 3, 4. Two more small camera changes: still two queries. No over-budget event over the run.
- **S7**, "lost rows, a finished tile: a tile already complete that loses a row is asked for in the same plan, keeps its drawn rows and raises no over-budget status".
  - A sends [2, 5] and stays in flight; T sends [2, 3] and completes; the view moves to S.
  - Expected: row 3 resident; two queries for T; no over-budget event. T sends [2, 3] and completes: the complete sentence; ids 1, 2, 3.
- **S8**, "lost rows, the walk: no order of the two tiles' deliveries and one camera change ends complete with a row missing".
  - Before the look's terminal, the view is set to a box that meets A and T only, so the first plan has two tiles.
  - The events are A: [2, 5], end; T: [2], [3, 4], end; and one move to S. The walk takes every distinct order that keeps each stream's own order. A sends nothing after the move, since the app has cancelled it. That is 34 orders, and the count is asserted.
  - Each order runs on a fresh mount. An event for a stream the app has cancelled is skipped.
  - After every event: if the status line shows the complete sentence, every row of every covering tile is resident. Rows of A: 2, 5. Rows of T: 2, 3, 4.
  - After the last event, any stream the app has started since is answered with its tile's whole rows. Then at most two small camera changes follow, each answered the same way. Expected: the complete sentence with rows 1 to 4 resident.
  - A failure names its order.
- **S9**, "lost rows, the pan back: a lost row that another tile brings back does not keep the view from reading complete".
  - A sends [2, 5]; T sends [2, 3]; the view moves to S, then back to the view of the first plan. Expected, asserted first: two queries for A, one for T.
  - A sends [2, 5] and completes; T completes with no further batch.
  - Expected: the complete sentence; ids 1, 2, 3, 5 (16 vertices); no over-budget event.

**4.3 Existing tests.** None changes. Predicted green: "B1: a protected (current-viewport) suppressor survives a cascade …" and "B1: evictedTileKeys is the TRUE list …", since `isTilePartial` stays true after a diversion; and the lifecycle test of `markTileComplete`.

**4.4 Mutations.** Each is applied alone in the worker's tree, observed, then reverted. "Must fail" is the prediction. Any other failure is recorded by name and is not a stop.

| # | Mutation | Must fail |
|---|---|---|
| M1 | `evictTile` calls `markTilePartial` on the protected suppressor and records no loss | U1, U2, U3, S1, S2, S3, S8, S9 |
| M2 | `clearTile` calls `evictTile(tileKey)` with no protection | S3, S5, S7, S8, S9 |
| M3 | the latch reads `isTilePartial` in place of `isTileCutShort` | S6, S7, each at its no-over-budget assertion; S9, at the status words |
| M4 | `isTilePartial` counts every id in `lostIds` as missing and does not ask whether it is on the map | U3, at "`T` complete"; S9, at the status words |
| M5 | `clearTile` does not except the named tile from the protection | S4, at "A is not resident"; S9, at "two queries for A" |
| M6 | `markTileComplete` returns before clearing the partial mark while a loss stands | U2 |
| M7 | `addBatch` takes a delivered id off the `lostIds` of every tile, not only of the tile it delivers for | U3, after `B` is first let go |

Directly above each new `it(`, within 500 characters of its name: `// RECORDED MUTATION (M<n>, the lost-rows form, section 4.4): <the mutation in words>.` Later: `// OBSERVED AT <commit> (mutation M<n>): <the assertion as printed> Reverted after observing.` The comment names M1 for U1, S1, S2, S3 and S8; M6 for U2; M7 for U3; M5 for S4; M2 for S5; M3 for S6 and S7; M4 for S9. `scripts/plan/verify-mutation.mjs` checks the names only; a run of it is not an observation of a mutation.

## §5 Predictions, runs, invalidators

**Before the commit, by the worker**
- **The base check.** `git diff --quiet c425292e456321f01b2fa315949cc513830c4157 <base> --` over `tileResidentSet.ts`, `tileIngest.ts`, `WorkingCanvas.tsx`, `candidateArmSession.ts`, `residencyStatus.ts`, `tileViewportStreamManager.ts` and `tileResidentSet.test.ts` exits 0. If not, stop.
- **R1, red on the base.** All test changes, the three product files at `<base>`. Predicted to fail exactly: U1, U2, U3, S1, S2, S3, S5, S6, S7, S8, S9. S4 passes.
- **R2, the head.** Both test files pass in full.
- **R3, M1 to M7** as §4.4 predicts. After each, the product files match the head again.
- **R4, the whole shell.** `npx vitest run` and `npx tsc --noEmit`, each exit 0.
- **R5, from the root.** `verify-cites`, `verify-mutation --base <base> --head HEAD`, `verify-test-claims`, each exit 0.

**After the commit, on the port 5180 where the suite uses it, one at a time**
- `npm run e2e:regression` and `npm run e2e:selection`.
- `npm run e2e:open-fills-fit-view -- --measure-build <exe>`, which launches its own build. It is run for its pass or fail, not for its numbers.
- These show nothing broken. None is claimed to reach a lost row.

**How each run is made:** in the project's machine hold, with its start and end by `date -u`, its exit code recorded, and a bound on time and log size.

**The gate repeats** R1, R2, M1, M2, M3, M4 and M7.

**Stops that go to the advisor**
- R1 fails any other set, or S1 or S3 passes on the base.
- An existing test fails at the head.
- S8 finds an order that ends complete with a row missing, or one that needs more than two camera changes to recover.
- The first plan of S8 has more than two tiles.
- A string is shown at a moment when it is untrue and was not shown there before, other than the "not loaded" sentence standing through a later fill, which §2.5 names.

**A timed series is not owed:** the change adds no work per frame, and it claims no speed. It adds one set insert per lost row; one removal per row of a batch, only while that batch's tile holds lost ids; and a walk over a tile's lost ids, ending at the first one missing, when its completeness is read at a plan or once no tile is tracked. If a cost is ever suspected, the count of tile queries per camera change on the declared large dataset would show the extra asks, and the size of `lostIds` at a plan would show the walk.

## §6 Instruments

Assertions only: the session's events reduced to the shown sentence, the resident ids, the query count per tile, and the canvas's own readers. No measurement.

## §7 Declared values and ceilings

- **No new product constant.** Test-only values: cap 19; 34 orders; at most two camera changes to recover.
- **Declared bound:** at most one ask per tile per camera change.
- **Size**, insertions plus deletions by `git diff --numstat <base> HEAD`:

| File | At most |
|---|---|
| `frontends/shell/src/canvas/tileResidentSet.ts` | 70 |
| `frontends/shell/src/canvas/WorkingCanvas.tsx` | 40 |
| `frontends/shell/src/residency/candidateArmSession.ts` (comments) | 6 |
| `frontends/shell/src/canvas/tileResidentSet.test.ts` | 90 |
| `frontends/shell/src/residency/candidateArmSession.lostRows.test.tsx` | 480 |
| **In all, 5 files** | **686** |

- An overrun is recorded as class 8, with this section not edited. Past 720, stop.

## §8 Block on sight

1. A code line of `candidateArmSession.ts`, or any line of `residencyStatus.ts`, `tileIngest.ts`, `tileViewportStreamManager.ts`, `App.tsx` or `KNOWN-LIMITATIONS.md`, is in the diff.
2. A word of a string, or code that builds a shown line, changes.
3. A lost row feeds the over-budget latch.
4. `clearTile` can keep the tile it is asked to drop.
5. An id leaves a tile's `lostIds` by anything but that tile's own delivery of it, a let-go of the tile, or a whole clear; or a tile reads complete while an id in its `lostIds` is not on the map.
6. An existing test is changed or removed, or any `skip`, `todo` or `fails` is added.
7. A new method or parameter has no product caller, or the signature of `clearTile` changes.
8. The new test file calls `ingestTileBatch` or `TileResidentSet` itself, or replaces more than §3's mocks.
9. Anything of lead A, of row 34 or of `release/v0.2`.
10. A claim beyond §1, a performance claim, or a `verify-mutation` run called an observation.

## §9 Gates

Four: two on this form, two on the build.
- **Architect, form and build:** docs/01 principles 7 and 8, ADR-006, ADR-010 rule 5, ADR-028 with §2.6, and §8 item by item.
- **Reviewer, form and build:** the full diff and each test; the repeats of §5; the four posture lines; the three rules.
- **Both build gates** say in so many words: no word of a string changed; no code that builds a shown line changed; every changed line of `candidateArmSession.ts` is a comment.
- **Operator:** no walkthrough row. The case needs two tiles to share a feature, one still streaming, and a camera change or an eviction between two of its batches. The case depends on what arrives between two batches of a tile, so no walkthrough row can be written that meets it reliably.
- **ADR-028's appended note** (§2.6) waits for the advisor's ruling.

## §10 Amendments

*Opens empty; append-only.*
