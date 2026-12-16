C-3 READING AT 2fb111e6: done; COUNTS before the drop; HELD ROWS RAISE THE FLAG WHILE THE DATA FITS yes; ROW 34 yes; ORDINARY USE reaches it; NOTES 4

Branch and commit read: detached @ 2fb111e691ebf12a66e0b884e895ec35cba215c2 (D:/wt/read-c3-1216). This is a reading, not a gate. It gives no grade.

**1. What the check counts**
The check counts before the drop.
- In `ingestTileBatch` (frontends/shell/src/canvas/tileIngest.ts), the check is `projected = tileSet.totalResidentVertices + batch.totalVertices`. `batch` is the decoded batch, and `batch.totalVertices` still includes rows whose id is already in `TileResidentSet.knownIds`.
- The same undeduped number goes to `planTileEviction` as `incomingVertices`.
- When the plan reports `overBudget`, `trimBatchToVertexBudget(batch, remaining)` keeps the largest prefix of rows whose ring lengths fit. It counts every row, duplicates included.
- Duplicates are dropped only afterwards, inside `TileResidentSet.addBatch`, which adds the deduped `trimmed.totalVertices` to `totalVertices`.
- So the resident side of the sum is distinct data and the incoming side is not.
- The function's doc comment discloses this order. Verbatim: "the budget check runs against the batch's OWN (undeduped)"

**2. A batch of rows the map already holds**
Yes, it can evict, trim and raise the flag while the distinct data would fit.

How it happens:
- Take resident distinct vertices R and a batch whose new distinct vertices are n and whose duplicate vertices are d. If R + n ≤ `MAX_RESIDENT_VERTICES` (2,000,000, `canvas/limits.ts`) but R + n + d is over it, `planTileEviction` runs.
- Eviction: it evicts the non-protected, non-reserved tiles farthest from the centre first, and `INITIAL_TILE_KEY` last. This can happen even when nothing needs to go.
- Flag: if every resident tile is protected (covering membership, plus `INITIAL_TILE_KEY` while `firstLookRunningExtent` meets the bbox), `plan.overBudget` is true. The batch is then trimmed, and `trimmed` is true as soon as any id is cut, even one that was a duplicate. `addBatch` → `markTileResidentEmpty(tileKey, true)` marks the tile partial.

Path to the status line:
1. `WorkingCanvas.tsx` `pushTileBatch` returns `outcome.overBudget`.
2. `candidateArmSession.ts` `ingestAndMaybeEstablishFrame` calls `manager.setOverBudget(true, …)` for any tile key, and cancels the tile's stream (except for `INITIAL_TILE_KEY`).
3. `emitResidencyStatus` sees `manager.overBudget` and sends `candidate-over-budget` with `viewportTotal: null`.
4. `residencyStatusText` renders the no-total sentence.

How long it stands:
- `handleViewportChange` recomputes `fits` via `applyTileViewportContext`: `!plan.overBudget && !anyPartialInView`. With `incomingVertices: 0`, `plan.overBudget` is false, but the tile marked partial is in the view's membership. So `setOverBudget(!fits)` keeps the flag on every camera change while that tile is in the cover.
- It clears only through `markTileComplete` after an untrimmed refetch. A refetch while the flag is set needs `hasHeadroom()`: resident below `HEADROOM_REFETCH_FRACTION` × the cap.
- While the flag is set, `drainQueueIfRoom` mints nothing, so the queued covering tiles stay held.

Ordinary use reaches it, by reading only:
- Camera moves: opening a file (the first look, then the first plan), Zoom to layer, and ordinary pans and zooms that fill new tiles.
- Data: a view whose distinct vertices sit under 2,000,000 but within one batch's duplicate vertices of it.
- Duplicates already occur today in two ways: (a) every row the first look holds under `INITIAL_TILE_KEY` (up to `UNTILED_FIRST_LOOK_ROW_LIMIT`, 10,000 rows) comes again in each covering tile; (b) a row whose geometry meets more than one tile comes again in each of them.
- A plain example: a file of 10,000 rows or fewer with more than 1M vertices. The first look holds every row, so every tile batch is all duplicates, and one batch larger than 2,000,000 − V triggers the check (V is the file's total vertices).
- No dev switch is needed. Nothing was run, no fixture is named, and I did not read the batch sizes.

**3. Row 34**
Yes, for both cases.
- `ingestAndMaybeEstablishFrame` calls `setOverBudget(true)` on any `outcome.overBudget`. It never asks where the trimmed rows lie.
- A trimmed first-look batch: when the grid frame is still null, `ingestTileBatch` sets `overBudget = true` directly; with a frame, the plan decides. Either way the flag goes up. This needs only the first look's 10,000 rows to pass 2,000,000 vertices, or a first look on a reissue while the view is zoomed elsewhere. The flag then stands until the next `handleViewportChange`, which clears it: `anyPartialInView` excludes `INITIAL_TILE_KEY` (channel 2), and `plan.overBudget` is false.
- Overhang rows: the trim is a prefix in feature order, not by place. An edge covering tile whose cut rows lie wholly outside the view still raises the flag. That tile is in the cover, so it is marked partial, and `anyPartialInView` keeps the flag on later camera changes, as in 2.

**4. The covering form's dependence**
This paragraph does not judge the covering form. As the code stands, each copy of a kept row after the first counts at its full vertex count in `batch.totalVertices`. That number feeds the check, `planTileEviction`'s `incomingVertices`, and the prefix sum of the trim, before `addBatch` drops the copy. The overcount for one row is (tiles it touches − 1) × its vertices, and it lands batch by batch. So a large polygon that meets many cells adds to every check its later copies take part in. By answer 2, that widens three cases while the distinct data fits:
- out-of-view tiles evicted for nothing;
- in-view tiles marked partial when a trim cuts only duplicates, or cuts distinct rows that would have fitted;
- the over-budget flag raised and then held by the partial tile, which also holds the fill queue.
The distinct budget is never exceeded. What grows is how often the app reports and acts as if it were.

**5. What the app would show**
The status line is `residencyStatusText`, case `candidate-over-budget`, with `viewportTotal` always null from `emitResidencyStatus`. The base sentence, verbatim: "`Showing ${status.residentFeatureCount} features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail.`" It gets `STALLED_SUFFIX` when `fillActivity` reads stalled (queued tiles, flag set, no headroom), or `SETTLED_PARTIAL_SUFFIX` when settled-partial.

What the map shows in each case:
- (2a) A trim that cut only duplicates: every distinct row is drawn, so "parts of this view are not drawn" is untrue. It stands while the partial tile stays in the cover and there is no headroom.
- (2b) A trim that cut distinct rows that would have fitted: those rows are not drawn, so the sentence holds in fact, but its cause, the budget, is overstated.
- (2c) Eviction only, with no flag: no new sentence. Out-of-view tiles go. If the cascade in `evictTile` hits a protected suppressor, that tile is marked partial and a feature that straddles into it can vanish from the view until a refetch. The next camera change then raises the flag through `anyPartialInView`.
- (3) A first-look trim: the over-budget sentence shows until the next camera change. The rows the trim cut (by place, possibly all outside the view) are not drawn.
- (3) An overhang trim: the over-budget sentence shows with every in-view row drawn. It stands as in (2a).

**6. Anything else**
1. The ordering note's own excuse ("a real but minor inefficiency, not a correctness gap", paraphrased) speaks only of wasted trim room. It does not speak of the over-budget flag, the partial mark or the held fill queue, which answer 2 shows follow.
2. `planTileEviction` does not know that evicting the owner of a batch's duplicates would make those rows non-duplicate. So the plan's arithmetic and the admission's arithmetic differ in both directions.
3. A grep of `canvas/tileIngest.test.ts` for dedupe and duplicate terms found no case that pins the count before or after the drop. I did not read that file whole, so this is not a claim that no such test exists.
4. `traceTileIngest` and `traceStreamBatch` log decoded, not admitted, vertices, and the first is gated to the instrumented build. A field run would need the instrumented build to tell an all-duplicate trim from a real one.

**Files read (all under D:/wt/read-c3-1216)**
- governance/PLAN.yaml (the node, by Grep)
- frontends/shell/src/canvas/tileIngest.ts (whole)
- frontends/shell/src/canvas/tileResidentSet.ts (whole)
- frontends/shell/src/canvas/tileGridConstants.ts (whole)
- frontends/shell/src/canvas/limits.ts (the `MAX_RESIDENT_VERTICES` line, by Grep)
- frontends/shell/src/canvas/WorkingCanvas.tsx (`pushTileBatch` through `applyTileViewportContext`; `withinAttributes`)
- frontends/shell/src/canvas/tileIngest.test.ts (Grep only)
- frontends/shell/src/residency/candidateArmSession.ts (`isFillComplete`, `emitResidencyStatus`, `hasHeadroom`, `ingestAndMaybeEstablishFrame`, the untiled `onBatch`, `handleViewportChange`)
- frontends/shell/src/residency/residencyStatus.ts (the string constants and `residencyStatusText`)
- frontends/shell/src/streaming/tileViewportStreamManager.ts (`overBudgetFlag`: its setter, its clear in the wholesale invalidation, the plan's headroom exception, and the drain hold)
- state/directives: ADV-2026-12-16-10 (items 4 to 9 region); ADV-2026-12-06-02 item 4 (Grep line); ADV-2026-12-06-08 items 3 to 7; ADV-2026-12-12-13 items 2 to 6; ADV-2026-12-16-09 item 8 (Grep lines); also by Grep only, the C-3 lines of ADV-2026-12-06-13 item 4 and ADV-2026-12-07-18 item 8
- state/drafts/2026-12-12-the-status-line-words-g-st-refreshed-architect-draft.md (§2 C-1 and C-2 rows; §5 points 1 to 4)
- state/drafts/2026-12-06-the-status-line-words-c-1-c-2-w1-and-w2-full-form-architect-draft.md (the "C-3, declared" paragraph)

Departures from the brief:
1. My first Grep, over frontends/shell/src, returned more than the tool shows. The harness saved the overflow to a file under the profile folder (<profile>). I did not open it, and narrowed the Grep instead.
2. In the ADV-2026-12-16-10 file I read item 4's region by offset and did not see its point 3 text whole. The work-order line of that ruling confirms the reading of C-3.

Refused calls: none

REPORT PATH: state/consults/2026-12-16-c3-budget-check-on-a-batch-before-its-duplicates-are-dropped-architect-reading.md
