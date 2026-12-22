LEADS B AND C FORM DRAFTED AT c425292e: the probe agrees with the reading yes; ways a streaming tile loses rows 6, covered by the probe 2; choices 6, recommended 4; files 5; lines about 640; tests 10; mutations 6; gates 4; timed series owed no; ADR note needed ADR-028, one appended note (the over-budget latch sentence of the 2026-09-13 note); new string needed no; shares a file with pull request 466 no; posture (a) nothing (b) nothing (c) nothing (d) none; open points 9

By reading only, at c425292e456321f01b2fa315949cc513830c4157. I ran nothing. The probe's runs are the tester's, at 5fb5612f. Outcomes of tests not yet written are predictions. "The look" is the untiled first look; "A" is the tile that owns a shared row; "T" is the tile still streaming that gave that row up as a duplicate.

---

# ITEM 1. THE CAUSE

`TileResidentSet` stores a shared row once, under the first tile to deliver it, and records the later tile as a suppressor. When the owner is let go, `evictTile` either marks a protected suppressor partial or lets an unprotected one go whole. Either way the suppressor has lost rows. The proof that a tile is complete is kept elsewhere: the session's `tileGenerationUntrimmed` entry says only that no batch of the stream was trimmed. A lost row does not change that entry. At the stream's `Completed` terminal the session calls `markTileComplete`, which clears the partial mark and checks nothing.
- **Lead B:** the mark is set, then wiped.
- **Lead C:** `clearTile` calls `evictTile` with no protected set, so T is let go whole while in view. Its next batch creates a fresh, unmarked entry, and `Completed` finds nothing wrong.

**Every way a streaming tile can lose a delivered or given-up row**

| # | Caller | Protected set passed | Meets a tile in flight? | Known from |
|---|---|---|---|---|
| 1 | `ingestTileBatch` → `evictTile`, on T's own batch | the canvas's `currentViewportTileKeysRef` (last plan's view, plus the look while its extent meets the view) | yes; T is protected and marked, then the mark is wiped | **probe: B1, B1g** |
| 2 | the same, on another tile's batch | the same | yes | reading |
| 3 | the same, on a batch of the look, when an Apply, Clear or refill streams it beside tiles | the same | yes | reading |
| 4 | `applyTileViewportContext` → `evictTile` | the new plan's | yes in principle, but it evicts only when the total is over the cap, which ingest prevents | reading; ordinarily not reached |
| 5 | `clearTile`, from `onTileSuperseded`, from the camera-change prune | **none** | yes; T is let go whole | **probe: C1, C3, C4** |
| 6 | `clearTile`, from `drainQueueIfRoom` dropping a queued tile that holds rows from an earlier ask | **none** | yes, nested in the same prune | reading |

**Not ways of losing rows silently**
- `clearAllTiles` → `clear()`: nothing tracked survives it.
- `clearTile` on a reissue or a session end: a whole clear follows at once.
- `markTilePartial` from the budget self-cancel, from `relinquishFill` (a stream the user stopped) and from the look's row limit: each keeps the rows and leaves the tile partial.
- Late frames of a cancelled stream: the manager's `onBatch` sink drops them by its handle check. This is a reading.

---

# ITEM 2. THE CHOICES

**The trap that separates them.** A partial tile in view makes `applyTileViewportContext` return false. The session then raises the over-budget flag, shows the over-budget sentence and freezes the queue until the next camera change. If a lost row uses the ordinary partial mark, the user is told it is the render budget. This happens even in lead C, where the budget plays no part.

"Not loaded" below means the existing sentence `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT`. Costs are readings; I make no performance claim.

**1. (i) alone: the loss voids the proof, and `clearTile` is unchanged.** The set must remember, by tile, that a tile was let go while its stream ran.
- User sees: in C, T's drawn rows vanish; the fill ends on "not loaded".
- Asked again: at the next plan, once per camera change.
- Sentence: true, if the loss does not feed the latch.
- Cost: a small record for tiles that no longer exist.
- Leaves: a tile in view is still blanked, against ADR-028 Amendment 3.

**2. (ii) alone: `clearTile` passes a protected set.**
- User sees: T keeps its rows, and the fill ends on the complete sentence with the shared row missing.
- Asked again: never.
- Sentence: false.
- Leaves: B whole, and the false sentence in C. **Not a repair.**

**3. (iii) both, using today's partial mark, which `Completed` no longer wipes.**
- User sees: T keeps its rows, and the fill first ends on "not loaded".
- Asked again: at the next plan. In that same plan the latch reads false and the over-budget sentence appears. It stays after the row has arrived, until one more camera change.
- Sentence: false in between. This is the trap.

**4. (iii) both, with the loss kept as its own fact that never feeds the over-budget latch. RECOMMENDED.** `clearTile` protects what the canvas's last plan protects, except the named tile itself.
- During the fill: T keeps its drawn rows. Only A's own rows go, among them the shared one.
- At the end: "Filling has finished for this view — some areas were not loaded; pan or zoom to load them." It is true, and it names no budget.
- Asked again: at the next camera change. A tile that had already finished when it lost the row is asked again in the same plan. Rows it holds cost nothing against the budget, the missing row arrives, and the complete sentence is then true. If the row does not fit, the ordinary trim raises the over-budget sentence, which is then true as well.
- Round without end: no. Asks come only from a camera-change plan, and never for a tile already tracked, so at most one ask per tile per camera change.
- Cost: one string field written per batch, one more field per tile, and more tile queries after a loss.
- Leaves: a tile that is in the new view but was outside the last one, and shares a row with a cancelled tile. It is still let go whole and asked for in the same plan, as today. Nothing false is said.

**5. As 4, and T is asked for again at once, without waiting for a pan.**
- User sees: the row returns by itself.
- Cost: a new path in the stream manager, and a bound is needed so that two tiles cannot take turns evicting each other.
- Leaves: nothing of B or C, but it is a larger piece with an endless-asking risk of its own.

**6. As 4, but `clearTile` protects the new plan's view, passed in by the session.**
- Gains: closes what choice 4 leaves.
- Cost: `clearTile` changes signature, the session's plan code is reordered, and the assertion `expect(canvas.clearTile).not.toHaveBeenCalledWith(tileKey)` in `candidateArmSession.test.ts` would pass without testing anything and must be rewritten.

**Why 4.** It is the smallest choice in which every sentence shown is true and no tile seen in the last plan is blanked. A tile whose stream is running was in the last plan's view, or it would have been pruned. So the canvas's own protection already covers every tile that can be in flight, with no seam changed.

---

# ITEM 3. THE FORM

Everything between the two rulers is the form.

---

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
2. **C2, the loss.** A tile that loses a given-up row under its latest stream stays incomplete after that stream's clean end. *Falsified by* U1's first half.
3. **C3, recovery.** Such a tile is asked for again at the next camera change that covers it. If its rows fit, it reads complete with the rows resident. *Falsified by* S6.
4. **C4, no endless asking.** It is asked for at most once per camera change, and not again once complete. *Falsified by* S6's query counts.
5. **C5, drawn rows.** When a camera change cancels one tile, a tile in both views keeps the rows it owns. *Falsified by* S5 or S7.
6. **C6, the sentence.** A lost row alone raises no over-budget status. *Falsified by* S6 or S7 receiving a `candidate-over-budget` event.

**May not be claimed:** anything at the shipped cap or on the real engine; how often the fault occurs; any speed; anything about lead A or row 34; anything on `release/v0.2`; that a test passed before its run is filed.

## §2 The change

**2.1 `frontends/shell/src/canvas/tileResidentSet.ts`**
- `TileEntry` gains two fields:
  - `stream: string | null`: the stream whose batch this tile last ingested;
  - `lostUnder: string | null`: that stream at the moment the tile last lost a given-up row; null when nothing is lost.
- `addBatch` sets `stream` to `batch.streamHandle`, whatever it keeps.
- `markTileResidentEmpty` creates entries with both fields null.
- `evictTile`, at a protected suppressor: sets `lostUnder = stream` on that entry in place of calling `markTilePartial`. Nothing else in the cascade changes.
- `isTilePartial` becomes true for the partial mark **or** a loss. `isTileComplete` reads it, so a protected suppressor is still marked partial in ADR-028's sense, and `isTilePartial` keeps a product caller.
- New `isTileCutShort(tileKey): boolean`: true for the partial mark alone (a trimmed batch, or a stream stopped before its end). Its product caller is §2.2's latch.
- `markTileComplete` clears the partial mark as today. It clears `lostUnder` only when `lostUnder` differs from `stream`, that is, when a later stream has delivered the tile again.
- The doc comments of these members say the above.

**Why a later stream clears it.** A tile's stream re-sends everything in its box. A loss before a later stream's first batch is therefore repaired by that stream. A loss after it may or may not be, so the tile stays incomplete and is asked for once more. The rule can cost one extra ask; it cannot give a false completion.

**2.2 `frontends/shell/src/canvas/WorkingCanvas.tsx`**
- `clearTile(tileKey)`: `evictTile` is given a predicate that is true for a key the canvas's `currentViewportTileKeysRef` holds, except `tileKey` itself. The named tile always goes; a suppressor in view is kept with its loss recorded.
- `applyTileViewportContext`: the function passed to `anyPartialInView` is `isTileCutShort` in place of `isTilePartial`.
- The interface comments of `clearTile` and `applyTileViewportContext`, and the comment at the latch, say so.
- No signature changes. `anyPartialInView` and `protectionSetFor` are not edited.

**2.3 `frontends/shell/src/residency/candidateArmSession.ts`, comments only.** The comment at the manager's `onTerminal` calls the untrimmed clean end exactly the proof needed. One line is added: the set also declines while a row was lost under that same stream. No code line changes.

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
- The missing row waits for the next camera change when the losing stream ends after the last plan.

**2.6 ADR-028.**
- Clarification 2 and Amendment 3 are kept, and better than today: `clearTile` no longer blanks a tile the last plan protected.
- Amendment 2's reopen condition 2 names evidence of a completeness claim over a partial view. The probe is such evidence, and this piece is the answer to it.
- The note of 2026-09-13 says the over-budget latch counts partial tiles. After this piece it counts tiles cut short and not tiles whose only shortfall is a lost row. An appended note is therefore proposed. It is the human's to type or refuse:
  - **Context:** the latch read every partial tile. A row lost with its owner marked a tile partial and told the user it was the render budget.
  - **Decision:** the latch counts a covering tile that was trimmed or stopped before its end. A tile that lost a row it had given up is partial for completeness and for re-asking, and does not count in the latch.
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
- **U1**, "lost rows, U1: a row lost under the tile's latest stream outlives that stream's completion, and a later stream's completion clears it".
  - `A` delivers 2 under `sh_a`; `T` delivers 2 and 3 under `sh_t1`; `A` is let go with `T` protected; `markTileComplete("T")`.
  - Expected: `T` not complete, `isTilePartial` true.
  - Then `T` delivers 2 and 3 under `sh_t2`, and `markTileComplete("T")`. Expected: complete.
- **U2**, "lost rows, U2: a clean end clears a trim while a lost row keeps the tile incomplete, and a lost row alone is not cut short".
  - As U1, with `T`'s first batch marked trimmed.
  - Expected after `markTileComplete`: `isTileCutShort` false, `isTilePartial` true, `isTileComplete` false.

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

**4.3 Existing tests.** None changes. Predicted green: "B1: a protected (current-viewport) suppressor survives a cascade …" and "B1: evictedTileKeys is the TRUE list …", since `isTilePartial` stays true after a diversion; and the lifecycle test of `markTileComplete`.

**4.4 Mutations.** Each is applied alone in the worker's tree, observed, then reverted. "Must fail" is the prediction. Any other failure is recorded by name and is not a stop.

| # | Mutation | Must fail |
|---|---|---|
| M1 | `evictTile` calls `markTilePartial` on the protected suppressor and records no loss | U1, U2, S1, S2, S3, S8 |
| M2 | `clearTile` calls `evictTile(tileKey)` with no protection | S3, S5, S7, S8 |
| M3 | the latch reads `isTilePartial` in place of `isTileCutShort` | S6, S7, each at its no-over-budget assertion |
| M4 | `markTileComplete` never clears `lostUnder` | U1 (second half), S6, S7, S8 |
| M5 | `clearTile` does not except the named tile from the protection | S4, at "A is not resident" |
| M6 | `markTileComplete` returns before clearing the partial mark while a loss stands | U2 |

Directly above each new `it(`, within 500 characters of its name: `// RECORDED MUTATION (M<n>, the lost-rows form, section 4.4): <the mutation in words>.` Later: `// OBSERVED AT <commit> (mutation M<n>): <the assertion as printed> Reverted after observing.` The comment names M1 for U1, S1, S2, S3 and S8; M6 for U2; M5 for S4; M2 for S5; M4 for S6; M3 for S7. `scripts/plan/verify-mutation.mjs` checks the names only; a run of it is not an observation of a mutation.

## §5 Predictions, runs, invalidators

**Before the commit, by the worker**
- **The base check.** `git diff --quiet c425292e456321f01b2fa315949cc513830c4157 <base> --` over `tileResidentSet.ts`, `tileIngest.ts`, `WorkingCanvas.tsx`, `candidateArmSession.ts`, `residencyStatus.ts`, `tileViewportStreamManager.ts` and `tileResidentSet.test.ts` exits 0. If not, stop.
- **R1, red on the base.** All test changes, the three product files at `<base>`. Predicted to fail exactly: U1, U2, S1, S2, S3, S5, S6, S7, S8. S4 passes.
- **R2, the head.** Both test files pass in full.
- **R3, M1 to M6** as §4.4 predicts. After each, the product files match the head again.
- **R4, the whole shell.** `npx vitest run` and `npx tsc --noEmit`, each exit 0.
- **R5, from the root.** `verify-cites`, `verify-mutation --base <base> --head HEAD`, `verify-test-claims`, each exit 0.

**After the commit, on the port 5180 where the suite uses it, one at a time**
- `npm run e2e:regression` and `npm run e2e:selection`.
- `npm run e2e:open-fills-fit-view -- --measure-build <exe>`, which launches its own build. It is run for its pass or fail, not for its numbers.
- These show nothing broken. None is claimed to reach a lost row.

**How each run is made:** in the project's machine hold, with its start and end by `date -u`, its exit code recorded, and a bound on time and log size.

**The gate repeats** R1, R2, M1, M2 and M3.

**Stops that go to the advisor**
- R1 fails any other set, or S1 or S3 passes on the base.
- An existing test fails at the head.
- S8 finds an order that ends complete with a row missing, or one that needs more than two camera changes to recover.
- The first plan of S8 has more than two tiles.
- A string is shown at a moment when it is untrue and was not shown there before.

**A timed series is not owed:** the change adds one field write per batch and no work per frame or per row, and it claims no speed. If a cost is ever suspected, the count of tile queries per camera change on the declared large dataset would show it.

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
| `frontends/shell/src/canvas/tileResidentSet.test.ts` | 70 |
| `frontends/shell/src/residency/candidateArmSession.lostRows.test.tsx` | 454 |
| **In all, 5 files** | **640** |

- An overrun is recorded as class 8, with this section not edited. Past 720, stop.

## §8 Block on sight

1. A code line of `candidateArmSession.ts`, or any line of `residencyStatus.ts`, `tileIngest.ts`, `tileViewportStreamManager.ts`, `App.tsx` or `KNOWN-LIMITATIONS.md`, is in the diff.
2. A word of a string, or code that builds a shown line, changes.
3. A lost row feeds the over-budget latch.
4. `clearTile` can keep the tile it is asked to drop.
5. `lostUnder` is cleared by anything but a clean end of a later stream, a let-go of the tile, or a whole clear.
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
- **Operator:** no walkthrough row. The case needs two tiles to share a feature, one still streaming, and a camera change or an eviction between two of its batches, which a person cannot set up on purpose.
- **ADR-028's appended note** (§2.6) waits for the human's typed word.

## §10 Amendments

*Opens empty; append-only.*

---

End of the form.

**KNOWN-LIMITATIONS.** None is owed for B and C once this merges; item 7's sentences stay true. One is owed for **lead A** while it stands: an area whose loading failed part-way can be told as complete. I name it and do not word it.

---

# ITEM 4. LEAD A

1. **Cause:** a tile's stream delivers a batch and then fails. The tile has an unmarked entry, so `isTileComplete` is true.
2. The session records the failure in `failedCoveringTerminals`, which the next plan clears. After that nothing remembers the failure: the complete sentence shows, and the tile is not asked for again (the probe's A2).
3. A tile that fails before any batch has no entry, and is asked for again (A3).
4. **The trap:** marking the tile partial at the failure would feed the over-budget latch at the next plan and tell the failure as the render budget.
5. **This piece makes the repair smaller.** It adds a way for a tile to be incomplete without feeding that latch, cleared by a later clean stream.
6. Lead A then needs one way for the session to record "not whole under this stream" at a terminal that is not `Completed`, and its tests.
7. Its sentence exists already (`SETTLED_PARTIAL_FAILURE_TEXT`). Its form must say what the user reads after the next plan clears the failure record and before the tile's new stream ends.

---

# ITEM 5. WHAT A READING CANNOT SETTLE

| Question | The run that would settle it |
|---|---|
| Whether the predicted reds and greens hold | R1 to R3 |
| Whether B or C happens with the real engine at the shipped cap, and how often | an instrumented run on the declared large dataset, counting losses by tile while panning; not owed here |
| Ways 2, 3, 4 and 6 | S2 covers way 2. Ways 3, 4 and 6 use the same `evictTile` line but have no session test |
| How long the walk takes | its first run. From the harness's own waits, about 34 orders × 4 waits × 0.35 s ≈ 48 s: a reading |
| Whether the fault is in `release/v0.2` | a reading of that branch, then the probe there |

---

# ITEM 6. OPEN POINTS

1. **Which choice?** Default: choice 4.
2. **Is ADR-028's appended note needed, and does the merge wait for it?** Default: yes, and the merge waits. Otherwise an accepted text would say something the code no longer does. It needs the human's typed word.
3. **Does the probe's evidence formally fire Amendment 2's reopen condition 2?** Default: yes. The same note says so, with this piece as the answer.
4. **`clearTile` protects the last plan's view, not the new one.** Default: accept, with the leftover named in §2.5. Choice 6 closes it at the cost of a changed signature.
5. **Is "some areas were not loaded" true of a row that was loaded and then let go?** Default: yes. The row is not on the map, and a pan or zoom does load it. No new string.
6. **The missing row waits for the next pan or zoom.** Default: accept; the sentence says so. Choice 5 would remove the wait.
7. **The walk adds roughly a minute to the shell's tests.** Default: keep all 34 orders, since it is the only test of the general claim. If its first run is over two minutes, the worker reports it and does not cut it.
8. **Size: about 640 lines, most of it one test file.** Default: one piece, since B's repair alone would leave C false, and the reverse.
9. **`release/v0.2`.** Default: nothing goes there in this piece, and a separate reading says whether it has the fault.

---

**Files read again for this report**
- Whole: `frontends/shell/src/canvas/tileResidentSet.ts`; `frontends/shell/src/residency/candidateArmSession.realIngest.test.tsx`; `scripts/plan/verify-mutation.mjs`; ADR-028.
- In part:
  - `frontends/shell/src/residency/candidateArmSession.ts` (the manager's construction, `ingestAndMaybeEstablishFrame`, `handleViewportChange` to the end);
  - `frontends/shell/src/canvas/WorkingCanvas.tsx` (the handle's interface, `protectionSetFor`, `anyPartialInView`, the candidate-arm methods);
  - `frontends/shell/src/canvas/tileIngest.ts` (`ingestTileBatch` and the trim);
  - `frontends/shell/src/streaming/tileViewportStreamManager.ts` (`onCameraChange`, `clearAll`, `drainQueueIfRoom`, `mintAndStart`, `cancelTileStream`);
  - `frontends/shell/src/residency/residencyStatus.ts` (the strings);
  - `frontends/shell/src/canvas/tileResidentSet.test.ts` and `tileIngest.test.ts` (the partial and cascade tests);
  - `KNOWN-LIMITATIONS.md` (items 6 to 8, and the places that say "not loaded");
  - the E-1 and C-3 fix forms, up to their amendments.
- The probe report is now read whole, its test files included, across two sittings. The ruling ADV-2026-12-22-07 and my own stop report were read whole earlier.

REPORT PATH: state/drafts/2026-12-22-a-streaming-tile-that-loses-rows-still-reads-complete-leads-b-and-c-form-architect-draft.md

No call was refused.

---

*Custodian's filing note (2026-12-22): the architect's full form for the repair of leads B and C, with the six choices before it and lead A's start after it, whole as it arrived, its lines without the two-space indent the message frame adds (34170 bytes, sha256 cbe53ed70091467c0fb8f9b6999e5b8b22aeb054e4bba91ad8bb381689156cd2). A draft for the advisor by ADV-2026-12-22-07 and -09: nothing of it is committed as a form, no word of the note for ADR-028 is approved, and no gate has read it. By reading alone, at c425292e; main has moved since by records alone.*
