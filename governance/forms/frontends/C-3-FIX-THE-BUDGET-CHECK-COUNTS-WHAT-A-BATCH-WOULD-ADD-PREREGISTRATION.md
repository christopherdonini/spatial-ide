# frontends/shell: C-3's fix — the budget check counts what a batch would add (c3-fix-the-budget-check-counts-what-a-batch-would-add) — full form, all four gates

*File: `governance/forms/frontends/C-3-FIX-THE-BUDGET-CHECK-COUNTS-WHAT-A-BATCH-WOULD-ADD-PREREGISTRATION.md`. PLAN node `c3-fix-the-budget-check-counts-what-a-batch-would-add`; it depends on `c3-budget-check-on-a-batch-before-its-duplicates-are-dropped` (the seam test's merge).*
*Drafted by the architect (claude-opus-5-5), by reading only. Records were read at main f1439064c179536d0a034029ab0ef49a0fb93e50. Code was read at 03c161829167a97cf94c8aabcc0992a00d2dd507, the seam test's commit on main 5c01a53a. `release/v0.2` was read at 25ab5a28f87d6a529e30da18e5347ed38aad0066. Nothing was run, and every outcome below is a prediction.*
*Pass 2 (ADV-2026-12-16-39) read records and code at main f765ab6ea4e25deab4cef923741c2a6ce59644d3, where the seam test is merged as 7ccfab00edcde410489ba8a840cf0f83bf8fbb9d. There, `tileIngest.ts` and `tileResidentSet.ts` read as F1 to F5 state. Nothing was run.*
*Committed before any code. Append-only once committed. Self-references are by section, amendment and item, never by line. §10 opens empty.*
*Form: full, all four gates (ADV-2026-12-16-35 item 4). The piece changes what the map keeps and lets go, and when the status line says that parts of the view are not drawn: a property under test and a stated guarantee (AUTONOMY §21a).*
*Rulings are cited by id and item. Every sentence about a ruling is a paraphrase, and none is the human's words. Text marked verbatim is byte-copied from the file named, at the commit named.*
*ADV-2026-12-16-35 item 4's eight things are in these places: (1) §2.1 to §2.3; (2) §2.4; (3) §4.3; (4) §2.5; (5) §4.2; (6) §2.6; (7) §2.7; (8) §2.8.*
*ADV-2026-12-16-39's items are in these places: item 2 in §2.6, §5's stop on strings, §8 item 5 and §9; item 3 in §2.2 (point 5), §2.4 (points 1 and 4), §2.5 (point 6), §4.1 test R (point 4), §4.3 (point 2) and §5 (point 3); item 4 in §5; item 5 in §2.7 and §7.*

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
- ADV-2026-12-16-39:
  - item 2: no string comes to the human as a question for this piece, on three conditions (§2.6, §8 item 5, §9);
  - item 3: the six points, with 1, 2, 3, 5 and 6 the defaults and 4 the alternative, one more unit test (§2.2, §2.4, §2.5, §4.1, §4.3, §5);
  - item 4: this form commits now, with the seam test's merge commit written in and E-1's entered later by the custodian (§5);
  - item 5: E-1's fix first, and the ceiling of 405 lines over four files with its stop (§2.7, §7).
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
- **F10, the refetch's completion** (`frontends/shell/src/residency/candidateArmSession.ts`, unchanged by this piece).
  - For a tile other than `INITIAL_TILE_KEY`, `ingestAndMaybeEstablishFrame` folds `!outcome.overBudget` into `tileGenerationUntrimmed`'s `allUntrimmed` for the tile's current stream handle.
  - The manager's `onTerminal` calls `markTileComplete` on the canvas when the terminal is `Completed`, the stream is that generation's, and `allUntrimmed` still holds.
  - While the flag is set, a partial tile is fetched again only while `hasHeadroom` holds: the resident total under `HEADROOM_REFETCH_FRACTION` (0.9) times `MAX_RESIDENT_VERTICES`.
  - The existing test "the sticky-partial exit: trim -> partial -> headroom refetch (untrimmed, Completed) -> complete -> isFillComplete true -> no further re-issue" (`candidateArmSession.test.ts`) observes this with `pushTileBatch` stubbed.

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
6. **C6, the refetch** (ADV-2026-12-16-39 item 3.4). A refetch of a tile marked partial delivers the rows the tile already owns together with the rows its trim cut. When the rows not yet held fit, `ingestTileBatch` trims nothing and returns `overBudget: false`; the held rows cost 0 and are dropped as duplicates (§4.1, test R).
   - Observed at the ingest, by test R.
   - That outcome is what the session's unchanged rule turns into `markTileComplete` at the refetch's `Completed` terminal (F10). That half is observed by the existing test F10 names, with the ingest stubbed.
   - No one test drives both halves, and none is claimed to.
- **Not claimed:**
  - row 34's place-blind cases (§2.4);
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
- **Row 34, the first look's trim: left as a piece of its own,** the lead node `c3-row-34-the-partial-flag-does-not-know-place` (ADV-2026-12-16-39 item 3.1).
  - The first look's own rows are all distinct, so the count does not change its trim.
  - `ingestAndMaybeEstablishFrame` raises the flag whatever the place of the cut rows. Making the flag know place is not the count.
  - The duplicate share is carried: rows that a reissue's tiles deliver before the first look's later batches carry them again now cost 0.
- **Row 34, a trim that falls only outside the view: left as a piece of its own,** in the same lead node, for the same reason. The trim is a prefix in feature order. Its held-row share is carried.
- **The partial tile's refetch: carried and observed (ADV-2026-12-16-39 item 3.4; §4.1, test R; C6).** A refetch re-sends rows the tile owns. Today they count, so the refetch can be trimmed again, and a trimmed batch leaves `allUntrimmed` false (F10). Under §2.1 they cost 0, so a refetch whose rows not yet held fit is untrimmed, and the session's unchanged rule can reach `markTileComplete`.

**2.5 The reading's notes 2 and 4, and the comment (the fourth thing).**
- **Note 2** (the plan does not know that evicting an owner makes that owner's rows new): §2.2's net `tileVertices` and filter, and the recount.
- **Note 4** (the traces log decoded counts; the ingest trace is gated to the instrumented build): no trace changes.
  - `traceStreamBatch` is the identity guard's field line.
  - `traceTileIngest` already logs `rowsAdmitted`, `duplicatesDropped`, the evicted keys and `overBudget`.
  - After this piece, `overBudget` in that trace means that the trim cut a row the set did not already hold (ADV-2026-12-16-39 item 3.6).
- **The comment.** The "Ordering note, disclosed" paragraph of `ingestTileBatch`'s doc comment is replaced by these words:
  "**The count (C-3's fix).** The check counts what the batch would add, not what it carries: a row whose id this set already holds (`TileResidentSet.ownerOf`) costs nothing, since `addBatch` drops it as a duplicate. The same count is the plan's `incomingVertices`; the plan counts each tile at what its eviction frees net of this batch's rows it owns, and is offered no tile that frees nothing, since evicting an owner makes its rows in this batch new again. After eviction the verdict is taken again on the rows still held, so the ceiling rests on the admission's own arithmetic. The trim gives a held row no cost, so a trim cuts only rows that would be admitted, and `overBudget` is true only when such a row is cut. Before this fix the check counted every row as decoded, which let tiles go, trimmed held rows, marked tiles partial and raised the over-budget flag while the distinct data fitted (C-3)."
- `TileBatchIngestResult.overBudget`'s doc says it is true only when a row not already held was cut. `trimBatchToVertexBudget`'s doc names the new parameter.

**2.6 What the user is told (the sixth thing).**
- No word of any string changes, and no code that builds a shown line changes. `residencyStatus.ts` is not in the diff.
- These strings change their moment of showing:
  - the no-total over-budget sentence of `residencyStatusText` (case `candidate-over-budget`, `viewportTotal` null);
  - `STALLED_SUFFIX` and `SETTLED_PARTIAL_SUFFIX` (fewer occasions);
  - the within-budget complete sentence (case `candidate-within-budget`), which can now show where the over-budget sentence showed, and only when it is true.
- No string comes to the human as a question for this piece (ADV-2026-12-16-39 item 2), on three conditions: no word of a string changes, no code that builds a shown line changes, and `residencyStatus.ts`, the status module, is not in the diff. §8 item 5 says each, and both build gates say them (§9). `STALLED_SUFFIX` and `SETTLED_PARTIAL_SUFFIX` are the human's sitting, and their words are theirs.

**2.7 E-1's fix beside it (the seventh thing).**
- **Files.**
  - C-3's: `tileIngest.ts`, `tileResidentSet.ts`, `tileIngest.test.ts`, and the new `candidateArmSession.realIngest.test.tsx`.
  - E-1's: `candidateArmSession.ts`, `candidateArmSession.test.ts`, `candidateArmSession.refusal.test.ts`, and one comment line of `residencyStatus.ts`.
  - They are disjoint.
- **Order: E-1 first.**
  - By code, either order works.
  - E-1's §5 base check requires `tileResidentSet.ts` and `WorkingCanvas.tsx` to be unchanged since 54584812, so C-3 merging first would stop E-1's work.
  - ADV-2026-12-16-35 item 6 and ADV-2026-12-16-39 item 5 also place C-3 after E-1. C-3's base check runs against E-1's merge commit (§5).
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
- **R**, "C-3 fix, the refetch: a partial tile's refetch, delivering the rows it already holds, is not trimmed again" (ADV-2026-12-16-39 item 3.4).
  - Setup, at cap 900: `1:1` holds ids 20 to 24 at 100. `0:0` delivers ids 1 to 6 at 100, with `viewportTileKeys` {`0:0`, `1:1`}. Nothing is evictable, the trim keeps ids 1 to 4, and `0:0` is partial. Then `tileSet.evictTile("1:1")` makes room, leaving a total of 400, under 0.9 times 900 (F10's headroom).
  - Setup assertions: `0:0` partial, total 400. Each is predicted true at the base and at the head.
  - Then the refetch: `0:0` delivers ids 1 to 6 at 100 again, at cap 900, with `viewportTileKeys` {`0:0`}.
  - Expected: `overBudget` false (asserted first), `evictedTileKeys` [], `duplicatesDropped` 4, `rowsAdmitted` 2, total 600, and `0:0` still partial. The ingest never clears the mark. The test does not call `markTileComplete`, which is the session's (C6, F10).
  - Predicted at the base: fails at `overBudget` (true received). The projected total is 1,000, over 900; the only resident tile is in view; and the trim keeps ids 1 to 5.
  - Predicted at the head: passes. Ids 1 to 4 are owned by `0:0`, so the count is 400 + 200 = 600, and the batch goes to `addBatch` whole.
  - Its mutation is M1 (§4.4).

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
- **If the mount cannot be driven** (ADV-2026-12-16-39 item 3.2):
  - The alternative is taken only when the worker shows that the mount cannot be driven, with the failure quoted whole.
  - The canvas is then a fake typed as `WorkingCanvasHandle` (`WorkingCanvas.tsx`). Its `pushTileBatch` calls the real `ingestTileBatch` on a real `TileResidentSet`, and its `applyTileViewportContext` does what the canvas's own body does, with the real `planTileEviction` and `anyPartialInView`.
  - It is a recorded departure that says what the test no longer passes through: the canvas's own `pushTileBatch` and `applyTileViewportContext` bodies, the decode and `withinAttributes`. The reviewer's build gate judges it.
- **Stop:** if the plan issues more than 64 tile queries, the work stops and goes to the advisor.

**4.4 Mutations** (each applied alone, run, restored; the restore checked by `git diff --exit-code <base> -- frontends/shell/src/canvas/tileIngest.ts`):
- **M1, the count.** In `ingestTileBatch`, the owner test is dropped wherever the count decides. Every row of the batch counts as not held, both in `incomingNew` (and so in the check and in the plan's `incomingVertices`) and in the verdict taken after eviction (§2.2). `heldByOwner` and the trim's `isHeld` are unchanged.
  - Predicted to fail: the seam test at "the batch is not over budget while the distinct data fits"; 2c at its `evictedTileKeys`; N2 at its `overBudget`; R at its `overBudget` (true received); the session test at its no-over-budget assertion.
  - Predicted to pass: 2b.
- **M2, the trim.** Drop the `isHeld` argument from the trim call. Predicted: 2b fails at `rowsAdmitted` (0 received). All else passes.
- **M3, note 2.** `tileVertices: (k) => tileSet.tileVertexCount(k)` and the unfiltered `residentTileKeys()`. Predicted: N2 fails at `evictedTileKeys` ([`9:9`] received). All else passes.
- A `verify-mutation` run is not an observation of a mutation. `node scripts/plan/verify-mutation.mjs` is a pre-gate self-check of the names and nothing more.

## §5 Predictions, runs, invalidators

- **The base.** `<base>` is the 40-hex merge base of the worker's branch with main. Before any run, these commands must exit 0:
  - `git diff --quiet 7ccfab00edcde410489ba8a840cf0f83bf8fbb9d <base> -- frontends/shell/src/canvas/tileIngest.ts frontends/shell/src/canvas/tileResidentSet.ts frontends/shell/src/canvas/tileIngest.test.ts frontends/shell/src/canvas/WorkingCanvas.tsx frontends/shell/src/canvas/limits.ts frontends/shell/src/streaming/tileViewportStreamManager.ts`
  - `git diff --quiet <E-1 merge> <base> -- frontends/shell/src/residency/candidateArmSession.ts frontends/shell/src/residency/residencyStatus.ts`
  - 7ccfab00edcde410489ba8a840cf0f83bf8fbb9d is the seam test's merge commit on main (ADV-2026-12-16-39 item 4).
  - `<E-1 merge>` is the 40-hex merge commit of E-1's fix on main. It does not exist when this form commits. When it exists, the custodian enters it by one appended line of record in §10 (ADV-2026-12-16-39 item 4). No worker starts before that line is in.
  - If E-1's fix as merged changes any file or symbol the facts (§0.4) name, the architect reads the facts again before the worker starts, and what changed goes to the advisor. E-1's fix changes `handleViewportChange` (its form's §2.1), which F6 and F7 name, so that reading is expected.
  - If either command does not exit 0, the work stops and goes to the advisor.
- **R1, the fix's reach.** The product change is applied, and `tileIngest.test.ts` is at `<base>` (mark on). Its run is predicted to fail exactly the seam test, with `Error: Expect test to fail`.
- **R2, red on the base.** All test changes are applied, and `tileIngest.ts` and `tileResidentSet.ts` are at `<base>`. Predicted to fail exactly:
  - the seam test, at "no tile is let go while the distinct data fits" ([`9:9`] received);
  - 2b, at `rowsAdmitted` (0 received);
  - 2c, at `evictedTileKeys` ([`9:9`] received);
  - N2, at `evictedTileKeys` ([`9:9`, `5:5`] received);
  - R, at `overBudget` (true received);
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
- **The stop on strings** (ADV-2026-12-16-39 item 2). A gate may find that a string is shown at a moment where it is untrue and was not shown there before, or that a line of `residencyStatus.ts`, of `candidateArmSession.ts` or of the page's status code (`App.tsx`) is in the diff. If so, the piece stops, and the advisor brings it to the human before any merge.
- **Falsification.** If R2's seam test passes, the account in §2.1 is wrong. The work stops before any commit.

## §6 Instruments

Assertions only: return values, the set's getters, and the session's received events. No measurement. The change adds one owner lookup per row of each tile batch, and up to two more per row when the batch is over budget (the verdict after eviction and the trim's `isHeld`). No performance claim is made (docs/08).

## §7 Declared values and ceilings

- **No new constant.** The test-only cap of 7 is declared in §4.3.
- **Size,** by `git diff --numstat <base> HEAD`, insertions plus deletions:
  - `tileIngest.ts`: at most 70 (§2.1 to §2.3, §2.5);
  - `tileResidentSet.ts`: at most 15 (§2.1's accessor);
  - `tileIngest.test.ts`: at most 120 (§4.1 with test R, and §4.2);
  - `candidateArmSession.realIngest.test.tsx`: at most 200 (§4.3);
  - in all, at most 405 over 4 files.
  - An overrun is recorded as class 8 (budget overrun, §7 not edited). Past 450, the work stops and goes to the advisor.
- **Budget:** 300 minutes. The node carries 0.

## §8 Block-on-sight

1. The `{ fails: true }` mark is still on the seam test, or any `fails`, `it.fails`, `skip` or `todo` is added.
2. Any of the eleven tests of §4.2, or any other existing test, is changed or removed, beyond the seam test's mark and comment lines.
3. A product file other than `tileIngest.ts` and `tileResidentSet.ts` is in the diff. Or `planTileEviction`, `addBatch`, `evictTile` or a mark method is edited. Or a mutator is added to `TileResidentSet`.
4. An admission path not bounded by §2.3's arithmetic, or any way past `maxResidentVertices`.
5. Any of the three conditions on the strings fails (ADV-2026-12-16-39 item 2):
   - a word of a status string changes;
   - code that builds a shown line changes, including `residencyStatusText` and the strings it returns, `emitResidencyStatus`, and the status line's render in `App.tsx`;
   - `residencyStatus.ts`, the status module, is in the diff.
   Or `candidateArmSession.ts` or `KNOWN-LIMITATIONS.md` is in the diff.
6. Anything of E-1's files is in the diff, or anything goes into `release/v0.2`.
7. `traceStreamBatch` or `traceTileIngest` is changed (§2.5).
8. The session test replaces anything beyond §4.3's mocks, or calls `ingestTileBatch` itself, except through the fake canvas of §4.3's recorded departure.
9. A new export or parameter has no product caller.
10. A claim beyond §1, or a `verify-mutation` run called an observation.

## §9 Gates

- **Architect:** the form gate and the build gate. ADR-028 (durable partiality, the cascade exception), ADR-010, docs/01 and docs/08 are checked, and §8 item by item.
- **Reviewer:** the full diff, and §4.1 to §4.3 test by test. It repeats R2, R3, M1 and M3. It gives the posture lines, each predicted to change nothing: (a) docs/09; (b) ADR-019 and ADR-020; (c) the page's calls. Posture (d) reaches no integration binary. If §4.3's departure is taken, it judges it.
- **Both build gates** state in so many words:
  1. no word of a status string changed;
  2. no code that builds a shown line changed;
  3. `residencyStatus.ts`, the status module, and `candidateArmSession.ts` are not in the diff (ADV-2026-12-16-39 item 2).
  They apply §5's stop on strings.
- **Suites:** the runs of §5, and the shell CI job.
- **Operator:** one walkthrough row, committed with a blank result log and queued for the next sitting.
  - The row: open a file of 10,000 rows or fewer whose vertices are over half the render budget.
  - Watch: the status line never says that parts of the view are not drawn, and every feature draws.
  - The custodian names the fixture from the walkthrough's existing files when the row is committed. If none meets the row, that goes to the advisor, and no fixture is made in this piece.
- **The seam node** closes when this piece merges, since the mark no longer stands.
- **Row 34's two place-blind cases** are the lead node `c3-row-34-the-partial-flag-does-not-know-place`, with this form's §2.4 as its account (ADV-2026-12-16-39 item 3.1). It is not scheduled until the advisor grades it, on the form gates' reading of that account.

## §10 Amendments

*Opens empty; append-only.*
