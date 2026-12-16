C-3 FIX FULL FORM: drafted; COUNT AT ingestTileBatch (frontends/shell/src/canvas/tileIngest.ts), with held rows found through a new read-only TileResidentSet.ownerOf; CASES 2 carried, 2 left with a reason; SESSION LINK tested; ELEVEN TESTS 11 unchanged, 0 changed; STRINGS CHANGED 0; E-1 ORDER E-1 first; V0.2 SAME CHECK yes; OPEN POINTS 6; CEILING 405 lines over 4 files

Read at: records D:/wt/read-cov34-1216 @ main f1439064c179536d0a034029ab0ef49a0fb93e50; code D:/wt/c3seam @ 03c161829167a97cf94c8aabcc0992a00d2dd507 (the seam test, one commit on main 5c01a53a); release/v0.2 D:/wt/read-v02-1216r @ 25ab5a28f87d6a529e30da18e5347ed38aad0066. I ran nothing. Every outcome below is a prediction made by reading.

## 1. The facts, by path and symbol

- **Where the count is taken today.** In `frontends/shell/src/canvas/tileIngest.ts`, `ingestTileBatch` computes `projected` as `tileSet.totalResidentVertices + batch.totalVertices`, which counts every row as decoded. When `projected` is over `maxResidentVertices` and a grid exists, it calls `planTileEviction` with `incomingVertices: batch.totalVertices` and `tileVertices: (k) => tileSet.tileVertexCount(k)`. It applies `plan.evict` through `tileSet.evictTile(key, viewportTileKeys)` and takes `overBudget = plan.overBudget`. When over budget it calls `trimBatchToVertexBudget(batch, cap − resident)`, which keeps a prefix sized by every row's ring lengths. Then `trimmed = overBudget && toAdmit.ids.length < batch.ids.length`, and `tileSet.addBatch(tileKey, toAdmit, trimmed)`.
- **Where the rows already held are known.** Only inside `TileResidentSet` (`frontends/shell/src/canvas/tileResidentSet.ts`), in its private `knownIds` and `idOwner`, which move in lockstep.
  - `addBatch` drops a row whose id is in `knownIds` and records its suppressor, unless the tile is the id's owner.
  - It calls `markTileResidentEmpty(tileKey, partial)` before it returns. So a trimmed batch whose rows were all duplicates still marks its tile partial.
  - It adds only the kept rows' ring lengths.
  - No public member answers whether an id is held, or who holds it.
- **Where the fix moves the count.** It stays in `ingestTileBatch`, but it counts only rows that `tileSet.ownerOf(id)` reports as not held. A new read-only accessor `TileResidentSet.ownerOf(id)` over `idOwner` provides this, and its product caller is `ingestTileBatch`.
  - The same count feeds `planTileEviction`'s `incomingVertices`.
  - The plan's `tileVertices` becomes each tile's vertices net of this batch's held rows that it owns, and a tile whose net is zero is not offered.
  - The verdict is taken again after eviction, against the rows still held.
  - `trimBatchToVertexBudget` gains an optional `isHeld` row predicate, and a held row costs 0 in its prefix.
- **How the flag reaches the user** (`frontends/shell/src/residency/candidateArmSession.ts`, unchanged by the fix):
  1. `ingestAndMaybeEstablishFrame` calls `manager.setOverBudget(true, …)` on any `outcome.overBudget`, and self-cancels a non-initial tile's stream.
  2. `emitResidencyStatus` then sends `candidate-over-budget` with `viewportTotal: null`.
  3. `handleViewportChange` re-derives `fits` from the canvas's `applyTileViewportContext` (`WorkingCanvas.tsx`), which returns `!plan.overBudget && !anyPartialInView…`. `anyPartialInView` never names `INITIAL_TILE_KEY`.
  4. While the flag is set, `TileViewportStreamManager.onCameraChange` skips new candidates unless `hasHeadroom` holds (0.9 × the cap, `HEADROOM_REFETCH_FRACTION`), and `drainQueueIfRoom` holds the queue.
  5. A partial mark is cleared only by `markTileComplete` after an untrimmed refetch reaches Completed (`tileGenerationUntrimmed`), or by `clearAll` and `clearAllTiles` at a reissue.
- **Callers.**
  - `trimBatchToVertexBudget` is called from `tileIngest.ts` and `tileIngest.test.ts` only. A grep of `WorkingCanvas.tsx` found no call.
  - `ingestTileBatch` has one product caller, `WorkingCanvas.tsx` `pushTileBatch`, which runs `withinAttributes(decodeBatch(…))` with `MAX_RESIDENT_VERTICES` from `frontends/shell/src/canvas/limits.ts`.
- **`release/v0.2`** carries the same `projected` line, the same `incomingVertices: batch.totalVertices`, the same trim, the same mark before the drop in `addBatch`, and the same "minor inefficiency" comment.

## 2. The form

````markdown
# frontends/shell: C-3's fix — the budget check counts what a batch would add (c3-fix-the-budget-check-counts-what-a-batch-would-add) — full form, all four gates

*File: `governance/forms/frontends/C-3-FIX-THE-BUDGET-CHECK-COUNTS-WHAT-A-BATCH-WOULD-ADD-PREREGISTRATION.md`. PLAN node `c3-fix-the-budget-check-counts-what-a-batch-would-add`; it depends on `c3-budget-check-on-a-batch-before-its-duplicates-are-dropped` (the seam test's merge).*
*Drafted by the architect (claude-opus-5-5), by reading only. Records were read at main f1439064c179536d0a034029ab0ef49a0fb93e50. Code was read at 03c161829167a97cf94c8aabcc0992a00d2dd507, the seam test's commit on main 5c01a53a. `release/v0.2` was read at 25ab5a28f87d6a529e30da18e5347ed38aad0066. Nothing was run, and every outcome below is a prediction.*
*Committed before any code. Append-only once committed. Self-references are by section, amendment and item, never by line. §10 opens empty.*
*Form: full, all four gates (ADV-2026-12-16-35 item 4). The piece changes what the map keeps and lets go, and when the status line says that parts of the view are not drawn: a property under test and a stated guarantee (AUTONOMY §21a).*
*Rulings are cited by id and item. Every sentence about a ruling is a paraphrase, and none is the human's words. Text marked verbatim is byte-copied from the file named, at the commit named.*
*ADV-2026-12-16-35 item 4's eight things are in these places: (1) §2.1 to §2.3; (2) §2.4; (3) §4.3; (4) §2.5; (5) §4.2; (6) §2.6; (7) §2.7; (8) §2.8.*

## §0 Disclosure

**0.1 Authority.**
- ADV-2026-12-16-35:
  - item 2: C-3 is S2;
  - item 4: this form, its four gates and its eight things;
  - item 5: KNOWN-LIMITATIONS is a piece of its own and is not in this diff;
  - item 6: the place after E-1's fix.
- ADV-2026-12-16-16:
  - item 2: S2 by reading;
  - item 4: row 34 belongs to this node, and this form says whether it is carried (§2.4);
  - item 5: notes 2 and 4, and the comment corrected in this piece and not before (§2.5);
  - item 7: v0.2 by reading (§2.8).
- ADV-2026-12-16-24:
  - item 2 point 1: the session's link (§4.3);
  - item 2 point 5: the cap of 900 through the parameter (§4.1);
  - item 5: v0.2 holds the same check.
- ADV-2026-12-16-23:
  - item 4: E-1's fix first, C-3 a piece of its own, and C-3's count brought into play one camera change earlier on the first-look route (§2.7);
  - item 6: no string's words change (§2.6).
- ADR-028:
  - Decision items 2 and 3, and the architect-gate clarifications 2 (durable partiality) and 3 (the dedupe-owner cascade as the declared exception). This piece keeps both and changes only when a batch counts as trimmed.
- All of these are the advisor's rulings under the delegation of 2026-11-13, except ADR-028, which is accepted.

**0.2 Evidence, not Authority.**
- The architect's C-3 reading (`state/consults/2026-12-16-c3-budget-check-on-a-batch-before-its-duplicates-are-dropped-architect-reading.md`), its sections 2 to 6.
- The seam form (`governance/forms/frontends/C-3-BUDGET-CHECK-ON-A-BATCH-BEFORE-ITS-DUPLICATES-ARE-DROPPED-SEAM-TEST-PREREGISTRATION.md`), Amendment 1 included.
- The seam build worker's report and the seam build reviewer's report (`state/consults/gates/`): the observation of red, and the mutation run that names twelve failures.
- E-1's fix form (`governance/forms/frontends/E-1-FIX-A-PAN-AFTER-A-PAUSED-VIEW-ISSUES-THE-NEW-VIEWS-TILES-PREREGISTRATION.md`): its §2.4, §2.7, §4.3b and §5.

**0.3 Not read by this draft:**
- the engine's tile query (whether a tile's answer carries a row's whole geometry), docs/08, ADR-010 beyond what ADR-028 restates, `decodeBatch`'s body, `withinAttributes`'s body, and the e2e suites.
- E-1's form gate: it was not in the records checkout at f1439064.
- The consequence of the first item is bounded. Only the plan's net arithmetic (§2.2) uses a held row's vertices as the batch carries them, and §2.2's recount takes the verdict on the admission's own arithmetic whatever the engine sends.

**0.4 Facts to confirm (at the base, by symbol).**
- **F1, the count today.** It is as described in `ingestTileBatch` (§2.1, "Today").
- **F2, the held rows.**
  - `TileResidentSet.knownIds` and `idOwner` are private, with the same key set.
  - `addBatch` drops a held row (counting it in `duplicatesDropped`) and records a suppressor unless the tile owns the id.
  - `addBatch` calls `markTileResidentEmpty(tileKey, partial)` whatever it keeps.
  - `addBatch` adds the kept rows' ring lengths.
- **F3, the plan.**
  - `planTileEviction` returns `{ evict: [], overBudget: false }` when `currentTotalVertices + incomingVertices <= maxResidentVertices`.
  - Otherwise it orders the non-protected, non-reserved tiles farthest first, with the reserved keys last, and subtracts `tileVertices(k)` until the total fits.
  - Its `overBudget` is whether the total is still over after that.
- **F4, the cascade.** `evictTile(key, protectedTileKeys)` evicts the tile's owned ids' unprotected suppressors too. It marks a protected suppressor partial instead.
- **F5, the trim.** `trimBatchToVertexBudget` keeps the largest whole-feature prefix by summed ring lengths. Its only callers are `tileIngest.ts` and `tileIngest.test.ts`.
- **F6, the flag at the session.** As listed in this draft's facts: `ingestAndMaybeEstablishFrame`, `emitResidencyStatus`, `handleViewportChange` with `fits`, the skip line, `drainQueueIfRoom`, and `markTileComplete` after an untrimmed refetch.
- **F7, the first-look route.**
  - The untiled sink's Completed terminal calls `handleViewportChange` on the shown box when no plan has run.
  - `protectionSetFor` adds `INITIAL_TILE_KEY` while the first look's extent meets the view.
  - `anyPartialInView` never names `INITIAL_TILE_KEY`.
- **F8, the canvas under test.** `WorkingCanvas.wiring.test.tsx` mounts the real `WorkingCanvas` with a stand-in for deck's `Deck` only. It mocks `./limits` through `importOriginal`, and drives `pushTileBatch(INITIAL_TILE_KEY, …)` on the candidate arm with real IPC bytes from `attributeBatchIpc` (U-FL4, RK-C).
- **F9, the seam test** "C-3: a batch of rows the map already holds, while the distinct data fits, lets no tile go, trims no row, marks no tile partial and is not over budget" carries `{ fails: true }`.

## §1 Claims

1. **C1, the count.** In `ingestTileBatch`, a row whose id the set already holds costs 0:
   - in the check;
   - in `planTileEviction`'s `incomingVertices`;
   - in the trim's prefix.
   A batch whose rows not yet held fit lets no tile go, trims nothing, marks nothing partial and reports `overBudget: false`.
2. **C2, the flag.** `overBudget` is true only when a row not yet held was cut. A trimmed tile is then marked partial, as today (Defect A, ADR-028).
3. **C3, the plan.** The plan counts each tile at what its eviction frees net of this batch's rows that the tile owns. It does not offer a tile whose net is zero or less.
4. **C4, the ceiling.** After every ingest the resident total is at or under `maxResidentVertices`, as today.
5. **C5, the session's link.** In the plain case the session sends no `candidate-over-budget` status. The plain case is a first look that fits, then the shown view's covering tiles delivering the rows it holds. The claim holds at the session level, through the real canvas and the real ingest, with the cap lowered by a test mock (§4.3). Not e2e.
- **Not claimed:**
  - row 34's place-blind cases (§2.4);
  - the partial tile's refetch (§2.4, by reading only);
  - any measurement;
  - anything on `release/v0.2`.

## §2 The change

**2.1 The count (ADV-2026-12-16-35 item 4, the first thing).**
- **Today:** the check counts the batch as decoded, duplicates included (F1).
- **The fix, in `ingestTileBatch`:**
  1. One pass over the batch computes each row's vertices (the sum of its ring lengths, the arithmetic `addBatch` and the trim use).
  2. The same pass reads `tileSet.ownerOf(id)`. `incomingNew` is the sum over rows with no owner. `heldByOwner` maps each owner tile to the vertices of this batch's rows it owns.
  3. `projected = totalResidentVertices + incomingNew`.
  4. At or under the cap, nothing is planned or trimmed, and the batch goes to `addBatch` whole. This is exact: `addBatch` admits the rows with no owner, and nothing changes the held ids between the count and the add.
- **The count is taken in `ingestTileBatch`** because the held rows are known only inside `TileResidentSet`, and `addBatch` must still see every row to record suppressors (F2, F4). A trim that cut held rows would lose their suppressor records, so held rows are kept in the batch, not filtered out before it.
- **`TileResidentSet.ownerOf(id: bigint): string | undefined`** is a new read-only accessor over `idOwner`. Its product caller is `ingestTileBatch`. No mutator is added.

**2.2 The plan (the first thing; the reading's note 2).**
- With a grid, `planTileEviction` is called with:
  - `incomingVertices: incomingNew`;
  - `tileVertices: (k) => tileVertexCount(k) − (heldByOwner.get(k) ?? 0)`;
  - `residentTileKeys` filtered to keys whose net is above 0.
- The other arguments are unchanged. `planTileEviction` itself is unchanged.
- `plan.evict` is applied through `evictTile(key, viewportTileKeys)` as today, cascade included.
- **The verdict:** `overBudget = totalResidentVertices + (vertices of rows with no owner now) > maxResidentVertices`, taken after eviction.
  - By reading, this agrees with `plan.overBudget` in every case this draft found.
  - It is kept so that the ceiling rests on the admission's own arithmetic and not on the plan's model. Note 2 is a case where the two arithmetics differed.
  - No test can tell them apart, and none is claimed.
- **Without a grid,** `overBudget = true` as today. It is now reached only when the rows not yet held do not fit.

**2.3 The trim (the first thing).**
- `trimBatchToVertexBudget(batch, remainingVertices, isHeld?)` gains an optional third parameter, `(row: number) => boolean`. A row for which it answers true costs 0 in the prefix. When it is absent, behaviour is unchanged.
- `ingestTileBatch` passes `(i) => tileSet.ownerOf(batch.ids[i]) !== undefined`, read after eviction.
- The prefix therefore breaks only at a row not held that does not fit. `trimmed` (unchanged) is true only when such a row was cut (C2).
- The admitted vertices are at most `remainingVertices`, so the ceiling holds structurally (C4).

**2.4 The cases the seam test left out (the second thing).**
- **2b, a trim that cuts distinct rows that would have fitted: carried** (§4.1, test 2b).
- **2c, letting go with no flag, with the cascade to a protected tile: carried** (§4.1, test 2c). A batch of held rows that fits no longer reaches the plan.
- **Row 34, the first look's trim: left as a piece of its own.**
  - The first look's own rows are all distinct, so the count does not change its trim.
  - `ingestAndMaybeEstablishFrame` raises the flag whatever the place of the cut rows. Making the flag know place is not the count.
  - The duplicate share is carried: rows that a reissue's tiles deliver before the first look's later batches carry them again now cost 0.
- **Row 34, a trim that falls only outside the view: left as a piece of its own,** for the same reason. The trim is a prefix in feature order. Its held-row share is carried.
- **The partial tile's refetch: by reading only, not claimed.** A refetch re-sends rows the tile owns. Today they count, so the refetch can be trimmed again. Under §2.1 they cost 0, so an untrimmed refetch can reach `markTileComplete`.

**2.5 The reading's notes 2 and 4, and the comment (the fourth thing).**
- **Note 2** (the plan does not know that evicting an owner makes that owner's rows new): §2.2's net `tileVertices` and filter, and the recount.
- **Note 4** (the traces log decoded counts; the ingest trace is gated to the instrumented build): no trace changes.
  - `traceStreamBatch` is the identity guard's field line.
  - `traceTileIngest` already logs `rowsAdmitted`, `duplicatesDropped`, the evicted keys and `overBudget`.
  - After this piece, `overBudget` in that trace means a distinct row was cut.
- **The comment.** The "Ordering note, disclosed" paragraph of `ingestTileBatch`'s doc comment is replaced by these words:
  "**The count (C-3's fix).** The check counts what the batch would add, not what it carries: a row whose id this set already holds (`TileResidentSet.ownerOf`) costs nothing, since `addBatch` drops it as a duplicate. The same count is the plan's `incomingVertices`; the plan counts each tile at what its eviction frees net of this batch's rows it owns, and is offered no tile that frees nothing, since evicting an owner makes its rows in this batch new again. After eviction the verdict is taken again on the rows still held, so the ceiling rests on the admission's own arithmetic. The trim gives a held row no cost, so a trim cuts only rows that would be admitted, and `overBudget` is true only when such a row is cut. Before this fix the check counted every row as decoded, which let tiles go, trimmed held rows, marked tiles partial and raised the over-budget flag while the distinct data fitted (C-3)."
- `TileBatchIngestResult.overBudget`'s doc says it is true only when a row not already held was cut. `trimBatchToVertexBudget`'s doc names the new parameter.

**2.6 What the user is told (the sixth thing).**
- No word of any string changes, and no code that builds a shown line changes. `residencyStatus.ts` is not in the diff.
- These strings change their moment of showing:
  - the no-total over-budget sentence of `residencyStatusText` (case `candidate-over-budget`, `viewportTotal` null);
  - `STALLED_SUFFIX` and `SETTLED_PARTIAL_SUFFIX` (fewer occasions);
  - the within-budget complete sentence (case `candidate-within-budget`), which can now show where the over-budget sentence showed, and only when it is true.
- The list goes to the advisor before this form gates (ADV-2026-12-16-35 item 4). `STALLED_SUFFIX` and `SETTLED_PARTIAL_SUFFIX` are the human's sitting, and their words are theirs.

**2.7 E-1's fix beside it (the seventh thing).**
- **Files.**
  - C-3's: `tileIngest.ts`, `tileResidentSet.ts`, `tileIngest.test.ts`, and the new `candidateArmSession.realIngest.test.tsx`.
  - E-1's: `candidateArmSession.ts`, `candidateArmSession.test.ts`, `candidateArmSession.refusal.test.ts`, and one comment line of `residencyStatus.ts`.
  - They are disjoint.
- **Order: E-1 first.**
  - By code, either order works.
  - E-1's §5 base check requires `tileResidentSet.ts` and `WorkingCanvas.tsx` to be unchanged since 54584812, so C-3 merging first would stop E-1's work.
  - ADV-2026-12-16-35 item 6 also places C-3 after E-1.
- **The first-look route once both are in.**
  - A first look that fits raises no flag. Its terminal plans the shown view, the covering tiles' held rows cost 0, and the fill settles complete.
  - A first look trimmed at the budget raises the flag. E-1's re-plan clears it at the terminal and issues the covering tiles. Their held rows cost 0, and only the rows the first look cut count, so the flag comes back only when such a row does not fit.
  - Where those rows lie wholly outside the view, the flag still comes back: that is row 34's overhang (§2.4).

**2.8 `release/v0.2` (the eighth thing).** By reading at 25ab5a28, it holds the same check, the same plan input, the same trim, the same mark before the drop and the same comment. Nothing goes there.

## §3 Fixtures

- The unit tests use `tileIngest.test.ts`'s `batch(…)` and `baseParams(…)`, with the cap of 900 through `maxResidentVertices` (ADV-2026-12-16-24 item 2 point 5).
- The session test uses `attributeBatchIpc([1n], [])` (one row, one ring of 4 vertices) as both the first look's batch and each covering tile's answer. A tile whose query box meets the row's box receives those same bytes. Any other tile receives no batch. Each stream ends with its Completed terminal.

## §4 Tests

**4.1 New unit tests** (`tileIngest.test.ts`, new describe block "C-3's fix: the check counts what a batch would add"). Each asserts the resident total is at or under the cap.
- **2b**, "C-3 fix, 2b: a batch of held and new rows keeps every held row in the prefix and cuts only the new rows that do not fit".
  - Setup: `INITIAL_TILE_KEY` holds ids 1 to 5 at 100. `0:0` delivers ids 1 to 11 at 100, with cap 900 and `viewportTileKeys` {`0:0`, `INITIAL_TILE_KEY`}.
  - Expected: `rowsAdmitted` 4 (asserted first), `duplicatesDropped` 5, `overBudget` true, `0:0` partial, total 900.
- **2c**, "C-3 fix, 2c: a batch of held rows that fits lets no tile go, so no protected suppressor is marked partial".
  - Setup, at cap 10,000: `INITIAL_TILE_KEY` holds ids 1 to 3 at 100; `9:9` holds id 20 at 400; `0:1` delivers id 20 (suppressed).
  - Then `0:0` delivers ids 1 to 3 at cap 900, with `viewportTileKeys` {`0:0`, `0:1`, `INITIAL_TILE_KEY`}.
  - Expected: `evictedTileKeys` [] (asserted first), `0:1` not partial, `overBudget` false, `9:9` resident, total 700.
- **N2**, "C-3 fix, note 2: a tile is counted at what its eviction frees net of the batch's rows it owns".
  - Setup, at cap 10,000: `9:9` holds ids 1 to 3 at 100, `5:5` holds id 30 at 100, `0:0` holds ids 40 to 44 at 100.
  - Then `0:1` delivers ids 1, 2, 3 and 50 at cap 900, with `viewportTileKeys` {`0:0`, `0:1`}.
  - Expected: `evictedTileKeys` [`5:5`] (asserted first), `overBudget` false, `rowsAdmitted` 1, `9:9` resident, total 900.

**4.2 The existing tests (the fifth thing).**
- The seam test:
  - its `{ fails: true }` mark is removed;
  - its RECORDED MUTATION line is replaced by M1 below;
  - its RECORDED EXPECTED FAILURE and OBSERVED lines stay as history, under a line saying the mark was removed by this piece.
  - Its name and assertions are unchanged.
- The eleven others that went red under the seam mutation are each unchanged by the fix and predicted green. With no held rows in them, every tile's net equals its vertices, and no tile in them holds 0 vertices.
  - "evicts the farthest non-viewport tile to make room, admits the incoming batch whole": unchanged.
  - "never evicts a tile intersecting the current viewport, even to make room": unchanged.
  - "F1/entry-44 pin: an over-budget admission whose only distance-ordered candidate is an in-viewport PARTIAL tile evicts nothing and stays over budget": unchanged.
  - "when full eviction of everything evictable still cannot make room, truncates the incoming batch at the boundary": unchanged.
  - "with no grid context yet, degrades to truncate-at-budget rather than exceeding the ceiling": unchanged.
  - "never throws, even at zero remaining budget with nothing evictable -- returns overBudget: true, not a baseline-style refusal": unchanged.
  - "a batch trimmed at the budget boundary marks its own tile partial, not merely resident": unchanged.
  - "B1: evictedTileKeys is the TRUE list -- a protected suppressor survives eviction of the id's owner, marked partial": unchanged.
  - "is null when trimmed to zero admitted rows at the budget boundary": unchanged.
  - "fitAnchor (unionedExtent) is unchanged by this fix -- it still reflects the FULL pre-trim batch, while batchExtent reflects only the admitted prefix": unchanged.
  - "test 2: the same fixture DOES evict a resident tile the viewport genuinely does not cover": unchanged.
- None is removed. No other test of `tileIngest.test.ts` changes.

**4.3 The session's link (the third thing; ADV-2026-12-16-24 item 2).** New file `frontends/shell/src/residency/candidateArmSession.realIngest.test.tsx`, one test: "C-3 fix, the session's link: a first look that fits, then its shown view's covering tiles delivering its rows, shows no over-budget status".
- **What is real:**
  - `startCandidateArmSession` and `TileViewportStreamManager`;
  - the canvas, the real `WorkingCanvas` mounted on the candidate arm as `WorkingCanvas.wiring.test.tsx` mounts it, with only deck's `Deck` replaced;
  - the decode, `withinAttributes`, `ingestTileBatch`, `TileResidentSet`, `planTileEviction`, `protectionSetFor` and `anyPartialInView`.
- **What is mocked:**
  - the kernel's boundary, with the mock set of `candidateArmSession.refillKeepsView.test.ts`;
  - `../diagnostics/log`;
  - `../instrument/residencyInstrument` through `importOriginal`;
  - `../canvas/limits` through `importOriginal`, with `MAX_RESIDENT_VERTICES` set to 7. The first look's 4 vertices fit. One covering tile's held row takes today's count to 8.
- **Steps:**
  1. The first look (bbox null) answers one batch, then Completed.
  2. Its terminal plans the shown view (F7).
  3. Each tile query is answered as §3 says.
- **Assertions:**
  - at least one tile received the row;
  - the resident total stays 4;
  - no `candidate-over-budget` event is received over the whole run;
  - every tile that received the row reads complete (`isTileCompleteInCandidateSet`).
- **Declared:**
  - the property is the ingest's arithmetic and does not depend on the cap's size, so the shipped cap of 2,000,000 is not driven;
  - no e2e.
- **Stops:** if the mount cannot be driven, or the plan issues more than 64 tile queries, the work stops and goes to the advisor.

**4.4 Mutations** (each applied alone, run, restored; the restore checked by `git diff --exit-code <base> -- frontends/shell/src/canvas/tileIngest.ts`):
- **M1, the count.** In §2.1's pass, add every row to `incomingNew` (the owner test dropped from the sum; `heldByOwner` unchanged).
  - Predicted to fail: the seam test at "the batch is not over budget while the distinct data fits"; 2c at its `evictedTileKeys`; N2 at its `overBudget`; the session test at its no-over-budget assertion.
  - Predicted to pass: 2b.
- **M2, the trim.** Drop the `isHeld` argument from the trim call. Predicted: 2b fails at `rowsAdmitted` (0 received). All else passes.
- **M3, note 2.** `tileVertices: (k) => tileSet.tileVertexCount(k)` and the unfiltered `residentTileKeys()`. Predicted: N2 fails at `evictedTileKeys` ([`9:9`] received). All else passes.
- A `verify-mutation` run is not an observation of a mutation. `node scripts/plan/verify-mutation.mjs` is a pre-gate self-check of the names and nothing more.

## §5 Predictions, runs, invalidators

- **The base.** `<base>` is the 40-hex merge base of the worker's branch with main. Before any run, these commands must exit 0:
  - `git diff --quiet <seam merge> <base> -- frontends/shell/src/canvas/tileIngest.ts frontends/shell/src/canvas/tileResidentSet.ts frontends/shell/src/canvas/tileIngest.test.ts frontends/shell/src/canvas/WorkingCanvas.tsx frontends/shell/src/canvas/limits.ts frontends/shell/src/streaming/tileViewportStreamManager.ts`
  - `git diff --quiet <E-1 merge> <base> -- frontends/shell/src/residency/candidateArmSession.ts frontends/shell/src/residency/residencyStatus.ts`
  - `<seam merge>` and `<E-1 merge>` are the 40-hex merge commits on main of the seam test's pull request and of E-1's fix. The custodian writes them in before this form commits, and the form does not commit with a placeholder.
  - If either command does not exit 0, the work stops and goes to the advisor.
- **R1, the fix's reach.** The product change is applied, and `tileIngest.test.ts` is at `<base>` (mark on). Its run is predicted to fail exactly the seam test, with `Error: Expect test to fail`.
- **R2, red on the base.** All test changes are applied, and `tileIngest.ts` and `tileResidentSet.ts` are at `<base>`. Predicted to fail exactly:
  - the seam test, at "no tile is let go while the distinct data fits" ([`9:9`] received);
  - 2b, at `rowsAdmitted` (0 received);
  - 2c, at `evictedTileKeys` ([`9:9`] received);
  - N2, at `evictedTileKeys` ([`9:9`, `5:5`] received);
  - the session test, at its no-over-budget assertion.
  - Nothing else fails.
- **R3, the head.** Both test files pass in full.
- **M1 to M3** fail as §4.4 predicts.
- **The whole shell:** `npx vitest run` exits 0, and `npx tsc --noEmit` exits 0.
- **From the repository root:** `node scripts/plan/verify-cites.mjs`, `node scripts/plan/verify-mutation.mjs --base <base> --head HEAD` and `node scripts/plan/verify-test-claims.mjs`, each predicted to exit 0.
- **The tree:** `npm ci` in `renderer/bundle-viewer` and in `frontends/shell`, then `npm run build` in `frontends/shell`.
- **How each run is made:** in a shared hold with a ten-minute bound, with its start and end taken by `date -u` and its exit code recorded. No port, no e2e, no sleep. A whole vitest or tsc run that passes the bound is recorded with its time, not cut.
- **The gate repeats** R2, R3, M1 and M3.
- **Invalidators, each a stop that goes to the advisor:**
  - R1 or R2 failing any other set of tests;
  - any test outside these two files failing;
  - any admitted total over the cap;
  - an unhandled rejection in the head run.
- **The stop on strings.** A gate may find that a string is shown at a moment where it is untrue and was not shown there before, or that a line of `residencyStatus.ts` or `candidateArmSession.ts` is in the diff. If so, the piece stops, and the advisor brings it to the human before any merge.
- **Falsification.** If R2's seam test passes, the account in §2.1 is wrong. The work stops before any commit.

## §6 Instruments

Assertions only: return values, the set's getters, and the session's received events. No measurement. The change adds one owner lookup per row of each tile batch, and no performance claim is made (docs/08).

## §7 Declared values and ceilings

- **No new constant.** The test-only cap of 7 is declared in §4.3.
- **Size,** by `git diff --numstat <base> HEAD`, insertions plus deletions:
  - `tileIngest.ts`: at most 70 (§2.1 to §2.3, §2.5);
  - `tileResidentSet.ts`: at most 15 (§2.1's accessor);
  - `tileIngest.test.ts`: at most 120 (§4.1, §4.2);
  - `candidateArmSession.realIngest.test.tsx`: at most 200 (§4.3);
  - in all, at most 405 over 4 files.
  - An overrun is recorded as class 8 (budget overrun, §7 not edited). Past 450, the work stops and goes to the advisor.
- **Budget:** 300 minutes. The node carries 0.

## §8 Block-on-sight

1. The `{ fails: true }` mark is still on the seam test, or any `fails`, `it.fails`, `skip` or `todo` is added.
2. Any of the eleven tests of §4.2, or any other existing test, is changed or removed, beyond the seam test's mark and comment lines.
3. A product file other than `tileIngest.ts` and `tileResidentSet.ts` is in the diff. Or `planTileEviction`, `addBatch`, `evictTile` or a mark method is edited. Or a mutator is added to `TileResidentSet`.
4. An admission path not bounded by §2.3's arithmetic, or any way past `maxResidentVertices`.
5. A word of a status string changes, or `residencyStatus.ts`, `candidateArmSession.ts` or `KNOWN-LIMITATIONS.md` is in the diff.
6. Anything of E-1's files is in the diff, or anything goes into `release/v0.2`.
7. `traceStreamBatch` or `traceTileIngest` is changed (§2.5).
8. The session test replaces anything beyond §4.3's mocks, or calls `ingestTileBatch` itself.
9. A new export or parameter has no product caller.
10. A claim beyond §1, or a `verify-mutation` run called an observation.

## §9 Gates

- **Architect:** the form gate and the build gate. ADR-028 (durable partiality, the cascade exception), ADR-010, docs/01 and docs/08 are checked, and §8 item by item.
- **Reviewer:** the full diff, and §4.1 to §4.3 test by test. It repeats R2, R3, M1 and M3. It gives the posture lines, each predicted to change nothing: (a) docs/09; (b) ADR-019 and ADR-020; (c) the page's calls. Posture (d) reaches no integration binary.
- **Both build gates** state in so many words:
  1. no word of a status string changed;
  2. no code that builds a shown line changed;
  3. `residencyStatus.ts` and `candidateArmSession.ts` are not in the diff.
  They apply §5's stop on strings.
- **Suites:** the runs of §5, and the shell CI job.
- **Operator:** one walkthrough row, committed with a blank result log and queued for the next sitting.
  - The row: open a file of 10,000 rows or fewer whose vertices are over half the render budget.
  - Watch: the status line never says that parts of the view are not drawn, and every feature draws.
  - The custodian names the fixture from the walkthrough's existing files when the row is committed. If none meets the row, that goes to the advisor, and no fixture is made in this piece.
- **The seam node** closes when this piece merges, since the mark no longer stands.
- **Row 34's two place-blind cases** are recorded in the node as a piece of their own (§2.4). That record is the custodian's.

## §10 Amendments

*Opens empty; append-only.*
````

## 3. Status-line strings (outside the fence)

All are in `frontends/shell/src/residency/residencyStatus.ts`, read at 03c16182. No string's words change. "Moment" is the time at which the string is shown.

1. **The over-budget sentence with no total.** Symbol: `residencyStatusText`, case `candidate-over-budget`, the `viewportTotal === null` arm.
   - Verbatim: `Showing ${status.residentFeatureCount} features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail.`
   - Words: unchanged.
   - Moment: changes. It is no longer shown when only held rows were counted or cut. It shows when a row not yet held was cut, or when an in-view tile is partial for another cause.
   - Whose: the advisor's words (C-2), which the human approved in ADV-2026-12-06-14 item 5.
2. **The paused suffix.** Symbol: `STALLED_SUFFIX`.
   - Words: unchanged.
   - Moment: changes. It goes with the flag, so it shows on fewer occasions.
   - **The human's sitting** (ruled 2026-09-05). Its words are not reproduced here because the brief says to quote nothing of the human's; a script can byte-copy them at the symbol.
3. **The settled-partial suffix.** Symbol: `SETTLED_PARTIAL_SUFFIX`.
   - Words: unchanged.
   - Moment: changes, to fewer occasions.
   - **The human's sitting** (the human's own wording). Words not reproduced, for the same reason.
4. **The within-budget complete sentence.** Symbol: `residencyStatusText`, case `candidate-within-budget`, its last return.
   - Verbatim: `Showing all features in view. ${status.residentFeatureCount} features loaded, including any outside the view.`
   - Words: unchanged.
   - Moment: changes. It can now show where sentence 1 showed while every row was drawn, which is where it is true.
   - Whose: the advisor's words (C-1).
5. **The over-budget sentence with a total.** Symbol: the `viewportTotal !== null` arm.
   - Verbatim: `Showing ${status.residentFeatureCount} of ~${status.viewportTotal} features — areas farthest from view are not drawn, to stay within the render budget. Pan or zoom in to see them.`
   - Unchanged in words and moment. The candidate arm never sends a total.
6. **The settled within-budget partial sentence.** Symbol: `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT`.
   - Unchanged in words. By reading, its moment is also unchanged.
   - **The human's sitting** (ruled, entry 45). Words not reproduced.
7. **Unchanged in words and moment, by reading:** `SETTLED_PARTIAL_FAILURE_TEXT`, `relinquishedText`, `relinquishedUntiledStillRunningText`, `FIRST_LOOK_FAILED_TEXT` and `FIRST_LOOK_FAILED_NO_FRAME_TEXT`.

STRINGS CHANGED 0 in words. Four strings change their moment: 1, 2, 3 and 4.

## 4. Plain facts for KNOWN-LIMITATIONS (ruling item 5; paraphrase from the code, by reading)

- **What the user sees.**
  - The status line shows the over-budget sentence with no total (`residencyStatusText`, `candidate-over-budget`, `viewportTotal` null from `emitResidencyStatus`) while every row of the view is drawn.
  - It sometimes carries the paused suffix (`STALLED_SUFFIX`, when `fillActivity` reads stalled) or the settled-partial suffix (`SETTLED_PARTIAL_SUFFIX`).
  - In a second form, some rows that would have fitted are not drawn, and the sentence blames the budget.
- **Tiles let go.**
  - Tiles outside the view can be let go when nothing needed the room (`ingestTileBatch` → `planTileEviction` → `evictTile`). They are fetched again when the view returns to them, because planning re-requests tiles that are not resident.
  - When the let-go tile owned a feature that a tile in the view also met (`evictTile`'s protected diversion → `markTilePartial`), that feature can vanish from the view until the tile in view is fetched again. The over-budget sentence then appears at the next pan or zoom (`anyPartialInView`).
- **The fill is held.** While the sentence stands with no headroom, new tiles are not fetched (`onCameraChange`'s skip line; `drainQueueIfRoom`). Ground that a pan newly exposes then stays empty.
- **When it happens.**
  - It happens when a tile's batch carries rows the map already holds and those rows take the decoded count past `MAX_RESIDENT_VERTICES` (2,000,000).
  - Moments: at open (the first look holds up to `UNTILED_FIRST_LOOK_ROW_LIMIT`, 10,000 rows, and every covering tile delivers them again), at Zoom to layer, and on pans and zooms that fill tiles. Rows that meet several tiles add to it.
  - The plain example from the C-3 reading: a file of 10,000 rows or fewer with more than 1M vertices.
- **How long it stands.** While the tile marked partial stays in the view's cover, `fits` reads false at every `handleViewportChange`, and there is no headroom (`hasHeadroom`, below 0.9 × the cap).
- **What brings the missing parts back.** Any one of these:
  - a pan or zoom whose cover no longer holds the partial tile (`setOverBudget(false)`, after which the queue drains);
  - an untrimmed refetch of that tile reaching Completed (`tileGenerationUntrimmed` → `markTileComplete`), which needs headroom while the sentence stands. By reading, today such a refetch re-delivers rows the tile already holds, and they count again;
  - a reissue (Apply, Clear, the Colour-by refill: `reissueUnrestricted` → `clearAll` and `clearAllTiles`);
  - opening the file again.
  Let-go tiles outside the view come back when the view returns over them.

## 5. E-1's fix beside this one

- **Files.**
  - C-3 changes `frontends/shell/src/canvas/tileIngest.ts`, `frontends/shell/src/canvas/tileResidentSet.ts` and `frontends/shell/src/canvas/tileIngest.test.ts`, and adds `frontends/shell/src/residency/candidateArmSession.realIngest.test.tsx`.
  - E-1 changes `candidateArmSession.ts`, `candidateArmSession.test.ts`, `candidateArmSession.refusal.test.ts` and one comment line of `residencyStatus.ts`.
  - The two sets are disjoint. E-1's tests stub `pushTileBatch`, and C-3's session test takes no path that E-1's change touches: the plain case never sets the flag.
- **Order: E-1 first.**
  - By code, either order works.
  - By record, E-1's §5 base check runs `git diff --quiet 54584812 <base>` over a list that includes `tileResidentSet.ts` and `WorkingCanvas.tsx`. If C-3 merged first, E-1's work would stop and go to the advisor.
  - ADV-2026-12-16-35 item 6 places C-3 after E-1 as well.
  - C-3's own base check (§5) is written against E-1's merge.
- **The first-look route once both are in.**
  - A first look that fits sets no flag. Its terminal plans the shown view, the covering tiles' held rows cost 0, nothing is trimmed or let go, and the fill settles to the complete sentence.
  - A first look trimmed at the budget sets the flag. At its terminal, E-1's re-plan clears the flag and issues the covering tiles in the same change. Held rows cost 0, and only the rows the first look cut are counted. The flag returns only if such a row does not fit, and then the sentence is true in budget terms.
  - It is still place-blind when the cut rows lie only outside the view (row 34's overhang, left as a piece of its own).
  - With E-1 alone, the route brings C-3's overcount into play one camera change earlier (ADV-2026-12-16-23 item 4). C-3's fix removes that overcount.

## 6. Open points

1. **Row 34's two cases** (the first look's trim, and a trim falling only outside the view). Default: left as a piece of their own, because the flag does not know place and fixing that is not the count. Their held-row share is carried.
2. **The session test's canvas.** Default: the real `WorkingCanvas` mounted with a stand-in `Deck`, and the cap lowered by mocking `../canvas/limits`. Alternative, if the mount cannot be driven: a typed fake canvas whose `pushTileBatch` calls the real `ingestTileBatch` on a real `TileResidentSet`, and whose `applyTileViewportContext` mirrors the canvas body with the real `planTileEviction` and `anyPartialInView`. That alternative skips decode and `withinAttributes`, and would be declared so.
3. **The base check's commits.** Default: the custodian writes the seam test's and E-1's 40-hex merge commits on main into §5 before the form commits. No branch commit is pinned.
4. **The partial tile's refetch.** Default: by reading only, not claimed and not tested. Alternative: one more unit test (about 25 lines, inside the ceiling's margin).
5. **Tiles whose net is zero.** Default: they are not offered to the plan, and N2 pins this. Alternative: they stay offered, N2 then expects `[9:9, 5:5]`, and an out-of-view tile can be let go for no gain.
6. **Note 4's traces.** Default: no change. Alternative: an always-on admitted count, which would change a trace line that the identity guard reads.

## 7. The ceiling, by section

- §2.1 to §2.3 and §2.5: `tileIngest.ts`, at most 70.
- §2.1's accessor: `tileResidentSet.ts`, at most 15.
- §4.1 and §4.2: `tileIngest.test.ts`, at most 120.
- §4.3: `candidateArmSession.realIngest.test.tsx`, at most 200.
- In all: 405 lines over 4 files. The stop is past 450, and an overrun is class 8.

## 8. Files read

Records (D:/wt/read-cov34-1216):
- D:/wt/read-cov34-1216/state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-35-c3-red-as-predicted-taken-the-seam-tests-pull-request-the-fix-a-node-of-its-own.md
- D:/wt/read-cov34-1216/state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-16-c3-s2-by-reading-a-seam-test-first-a-five-line-form-by-the-architect.md
- D:/wt/read-cov34-1216/state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-24-c3-seam-form-the-six-defaults-and-d8s-words-taken.md
- D:/wt/read-cov34-1216/state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-23-e1-fix-the-draft-is-the-base-open-point-1-the-alternative-no-string-to-the-human.md
- D:/wt/read-cov34-1216/state/consults/2026-12-16-c3-budget-check-on-a-batch-before-its-duplicates-are-dropped-architect-reading.md
- D:/wt/read-cov34-1216/governance/forms/frontends/C-3-BUDGET-CHECK-ON-A-BATCH-BEFORE-ITS-DUPLICATES-ARE-DROPPED-SEAM-TEST-PREREGISTRATION.md
- D:/wt/read-cov34-1216/state/consults/gates/2026-12-16-c3-budget-check-on-a-batch-before-its-duplicates-are-dropped-build-worker-report.md
- D:/wt/read-cov34-1216/state/consults/gates/2026-12-16-c3-budget-check-on-a-batch-before-its-duplicates-are-dropped-build-reviewer.md
- D:/wt/read-cov34-1216/governance/forms/frontends/E-1-FIX-A-PAN-AFTER-A-PAUSED-VIEW-ISSUES-THE-NEW-VIEWS-TILES-PREREGISTRATION.md
- D:/wt/read-cov34-1216/docs/PREREGISTRATION-TEMPLATE.md
- D:/wt/read-cov34-1216/governance/AUTONOMY.md (§21a, §25)
- D:/wt/read-cov34-1216/KNOWN-LIMITATIONS.md
- D:/wt/read-cov34-1216/docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md (Decision items 2 and 3, clarifications 2 and 3)
- The E-1 fix form gate under D:/wt/read-cov34-1216/state/consults/gates/ was looked for by Glob and not found.

Code (D:/wt/c3seam):
- D:/wt/c3seam/frontends/shell/src/canvas/tileIngest.ts
- D:/wt/c3seam/frontends/shell/src/canvas/tileResidentSet.ts
- D:/wt/c3seam/frontends/shell/src/canvas/tileIngest.test.ts
- D:/wt/c3seam/frontends/shell/src/canvas/WorkingCanvas.tsx
- D:/wt/c3seam/frontends/shell/src/canvas/WorkingCanvas.wiring.test.tsx (in part)
- D:/wt/c3seam/frontends/shell/src/residency/candidateArmSession.ts
- D:/wt/c3seam/frontends/shell/src/residency/candidateArmSession.test.ts (in part)
- D:/wt/c3seam/frontends/shell/src/residency/candidateArmSession.refillKeepsView.test.ts (in part)
- D:/wt/c3seam/frontends/shell/src/residency/residencyStatus.ts
- D:/wt/c3seam/frontends/shell/src/streaming/tileViewportStreamManager.ts
- D:/wt/c3seam/frontends/shell/src/streaming/transport.ts (StreamSink)
- D:/wt/c3seam/frontends/shell/src/testUtils/attributeBatchIpc.ts
- Grep only: D:/wt/c3seam/frontends/shell/src/canvas/limits.ts

release/v0.2 (D:/wt/read-v02-1216r):
- D:/wt/read-v02-1216r/frontends/shell/src/canvas/tileIngest.ts
- D:/wt/read-v02-1216r/frontends/shell/src/canvas/tileResidentSet.ts

REPORT PATH: state/drafts/2026-12-16-c3-fix-the-budget-check-counts-what-a-batch-would-add-full-form-architect-draft.md
No call was refused.
