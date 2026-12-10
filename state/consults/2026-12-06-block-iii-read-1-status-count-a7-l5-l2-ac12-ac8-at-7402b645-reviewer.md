*The reviewer's read 1 of ADV-2026-12-06-01 item 6 (`state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-01-the-humans-block-iii-answers-nothing-is-withheld-at-filing-no-row-is-sat-again-on-my-word-and-nothing-is-recorded-as-void-or-fail-now.md`), reading only, on the human answers of block (iii): the status count, A7, L5, L2, AC12 and AC8, at the sitting build 7402b64564ca9476664f7871716588335261aaa5 (release/v0.2) in a detached read checkout, with a line on where main differs. Its dispatch is noted at 2026-12-06T00:10:57Z (date -u, the hold note). Filed by the custodian from the agent final message, received before 2026-12-06T00:23:45Z (date -u, the hold note), with the harness's two-space indent removed (23782 bytes, sha256 46e481f3c4cca65979c78af2e61ffafbc042983c05464ee782a807716fd8e15e); the agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-06T00:10:50.622Z to 2026-12-06T00:22:00.101Z, the model claude-opus-5-5 only (136 records); tools Bash 160, Read 8; 80 Bash calls ran with the main checkout as their working folder, the shell default, and the report's own text names the main checkout once; no call refused. It is a read for the advisor, not a gate.*

---

READ 1: ANSWERED — all five questions are answered from the code at detached HEAD @ 7402b64564ca9476664f7871716588335261aaa5 (7402b645). Main at 4c949646 changes none of the symbols the answers rest on.

Checks: HEAD was 7402b645 and the porcelain was empty. The byte sizes and sha256 values in ref/SIZES.txt matched both copies (9086 / 577e0f4e…, 9654 / 7972a9a4…). MAIN is a commit in this store, and SIT is its ancestor (merge-base exit 0).

## Q1. The status count

**Answer.** At SIT, none of the three sentences that carry N is a named constant. They are template strings in `residencyStatusText`, `frontends/shell/src/residency/residencyStatus.ts`:

1. **Within budget.** The `"candidate-within-budget"` branch, verbatim:
```
return `Showing all ${status.residentFeatureCount} features in view`;
```
2. **Over budget.** The `base` template of the `"candidate-over-budget"` branch, the `viewportTotal === null` arm. This is the only arm reachable: `emitResidencyStatus` always sends `viewportTotal: null`. The suffix constants `STALLED_SUFFIX` and `SETTLED_PARTIAL_SUFFIX` carry no N.
3. **Relinquished.** `relinquishedText(residentFeatureCount)`. Its sibling `relinquishedUntiledStillRunningText` covers the frameless window only.

The baseline-ceiling string also carries N, but on the baseline arm only.

In every case N is `TileResidentSet.totalResidentFeatures`, read through `WorkingCanvasHandle.getResidentCounts` (candidate arm, `WorkingCanvas.tsx`) at the moment of emission:
- `emitResidencyStatus` reads it for 1 and 2.
- `emitResidencyRelinquished` reads it for 3.

It counts the distinct feature ids admitted across every resident tile:
- the first look's batches under `INITIAL_TILE_KEY`;
- tiles that lie wholly outside the current view;
- the parts of covering cells that hang past the view's edge.

It is never limited to the view.

**Can N pass the number in view after pans within budget? Yes.**
- Eviction runs only when resident vertices would pass `MAX_RESIDENT_VERTICES` (2,000,000, `limits.ts`). See the early return in `planTileEviction` (`tileResidentSet.ts`), `ingestTileBatch` (`tileIngest.ts`, the `projected > maxResidentVertices` guard), and `applyTileViewportContext` (`WorkingCanvas.tsx`, called with `incomingVertices: 0`).
- So while the session stays within budget, tiles a pan leaves behind stay resident and stay counted.
- Sentence 1 is emitted only at `settled === "settled-complete"`, which needs every covering tile complete (`isFillComplete`, `candidateArmSession.ts`). So every in-view feature is resident when it shows, and N is larger than the in-view count whenever anything resident lies outside the view.
- The human's AC12 series (20650, then 31300, then 53800, with the view held about the same) is what this predicts. For 300,000 squares at about 5 vertices each, 53,800 features is about 270,000 vertices, far under the budget.

**What holds it.**
- The code read above.
- Tests pin the wording but not N against an in-view count: `residencyStatus.test.ts` "candidate, within budget: 'Showing all {N} features in view'", and `candidateArmSession.test.ts` "U-FL3: … settles complete-in-view …". Both stub `getResidentCounts`.

**Main.** These are unchanged on main: `residencyStatus.ts`, `WorkingCanvas.tsx`, `tileResidentSet.ts`, `tileIngest.ts` and `limits.ts`. `candidateArmSession.ts` changes in the untiled-look generation (`untiledLookGeneration`, inside `issueUntiledQuery` and its sink, and in `reissueUnrestricted`) and in the S-b comment in `onTileSuperseded`. No hunk touches `emitResidencyStatus`, `emitResidencyRelinquished` or `isFillComplete`.

## Q2. A7 and L5 on polygons-100k

**The fixture, from its generator.** Arithmetic from the code, not a measurement. The spec is `features: 100_000, avg_vertices: 100, hole_every: 7` (`kernel/tests/slice_budgets.rs` and `engine/tests/common/mod.rs` `polygons_100k`), drawn by `parcel` and `ring` (`engine/src/fixture.rs`).
- **Layout.** One parcel per 40 m cell, in 317 columns by 316 rows, row-major by id from the south edge (`CoordinateDomain::grid`, `parcel`). That is about 12,680 m by 12,640 m with no empty cell inside the layer, except that the top row is partly filled.
- **Vertices.** The outer ring has 50 to 150 vertices with its closure, mean 100. Every 7th id has a hole of about n/3 vertices. That is about 104.8 vertices per feature and about 10.5 million in all, roughly 5.2 times the 2,000,000 budget.
- **Budget in features.** The budget holds about 19,100 features. The human saw 19,106 at both A7 and L5, which is consistent with a view trimmed to the budget at either level.
- **Fixture check (inference).** 19,106 cannot be read on Part A's own fixture, `100k-happy-path.parquet` (`avg_vertices: 18`, about 1.9 million vertices in all). That supports the question's premise that the sitting's A7 was on polygons-100k. Part A's A3 names the other file.

**Why over budget.**
- "Zoom to layer" is `WorkingCanvas.fitToBounds`, which fits `chooseFitTarget(fitAnchorRef)`.
- `fitAnchorRef` is `outcome.unionedExtent`, which is `unionBbox(priorExtent, extentOfBatch(batch))` over every batch as delivered, before trim or dedupe (`ingestTileBatch`).
- So at A7 the anchor is everything any fill delivered since the open, the pans' fills included. At L5 (after a reload, no pans) it is the first look plus the batches of the open's own fill of its shown view (`issueUntiledQuery`'s sink, then `handleViewportChange(canvas.shownViewportBbox())`).
- The fit view's covering tiles are protected from eviction (`coverMembershipFor` membership, then `applyTileViewportContext`, `planTileEviction`). Once they hold more than 2,000,000 vertices, the batch that crosses the line is trimmed (`trimBatchToVertexBudget`), its tile is marked partial, and `manager.setOverBudget(true)` runs (`ingestAndMaybeEstablishFrame`). The layer is uniformly dense, so this happens at any level once the view's covering cells hold more than about 19% of the layer.

**Why paused.**
- `fillActivity` reads `"stalled"` when `queuedCount > 0 && overBudget && !hasHeadroom`.
- `hasHeadroom` is resident vertices under 0.9 × 2,000,000. After a trim, resident vertices are within one feature of 2,000,000, so there is no headroom.
- Any plan with more than `MAX_IN_FLIGHT_TILE_STREAMS` (3) new covering tiles has a queue.
- `drainQueueIfRoom` returns while `overBudgetFlag` is set, so the queue is held, and `STALLED_SUFFIX` is appended.

**fine against the reload's level.**
- After Ctrl+R the level is `null` (`residencyTileSizeLevel.ts`). It reaches the manager as `level: deps.tileGridLevel ?? undefined` and resolves to `DEFAULT_TILE_GRID_LEVEL`, `"medium"`.
- The frame is derived once from the first look's union (`establishFrameFromExtent`, `deriveTileGridFrame`, padded ×2). With the strip as the anchor, as Part L's preamble records, `baseSpan` is about 25.4 km, so a fine cell is about 790 m (about 16 by 16 cells over the layer) and a medium cell about 1,585 m (about 8 by 8).
- The level does not decide whether the view is over budget. It changes three things:
  - Coarser cells hang further past the view, so the same view's protected set holds more at medium.
  - The open's fill reaches further beyond the shown view at medium, which widens the anchor.
  - Whether the plan truncates: more than `MAX_IN_FLIGHT_TILE_STREAMS + MAX_QUEUED_TILES` = 515 new tiles. That is far likelier at fine.
- The canvas size, which sets the fit view, is not fixed by the code. So which case the human met is not determinable here.

**"The farthest areas of this view are not drawn" when most of the view is empty.**
- Inside the layer, an empty screen area is data not drawn. The generator leaves no gap.
- **Untruncated plan.** `onCameraChange` issues `toConsider = newCandidates` in `tileCoverForBbox` order, which is row-major with rows ascending (`materialiseCells`), so the south rows come first. The drawn part is then the first look's strip (the layer's south edge, protected through `FIRST_LOOK_PROTECTED_KEYS` while it meets the view) plus the earliest-issued southern tiles. The undrawn part is the northern remainder, not the area farthest from the centre: the south edge is as far from the centre as the north edge, and it is drawn.
- **Truncated plan.** Candidates are sorted nearest-first, so the clause holds roughly, except for the strip.
- **In either case**, when about 80% of the layer's data in view is undrawn, the clause calls most of the view "the farthest areas". See finding C-2.

**What holds it.**
- Code read.
- Tests that pin parts of it:
  - `tileViewportStreamManager.test.ts`: "a covering set exceeding capacity truncates farthest-first, …" and "never mints a queued tile while overBudget is set, …".
  - `residencyStatus.test.ts`: "reads stalled exactly under queuedCount > 0 && overBudget && !hasHeadroom".
  - `candidateArmSession.test.ts`: "over-budget with a queued backlog and no headroom emits stalled: true".
  - `tileIngest.test.ts`: "a batch trimmed at the budget boundary marks its own tile partial, not merely resident".
- No test at SIT pins this fixture's fit-view outcome.

**Main.**
- Unchanged: `engine/src/fixture.rs`, `tileGrid.ts`, `tileGridConstants.ts`, `residencyTileSizeLevel.ts`, `tileIngest.ts`, `tileResidentSet.ts`, `WorkingCanvas.tsx`.
- `engine/tests/common/mod.rs` and `kernel/tests/slice_budgets.rs` change, but no `features`, `avg_vertices`, `hole_every` or `CLASS_*` line is added or removed (grep of the diff, rn-05, found none).
- `tileViewportStreamManager.ts` changes only its `issueEpoch` bookkeeping (`beginIssue`, `releaseIssueEpoch`, and the drop sites now delete). `onCameraChange`'s ordering, truncation and over-budget skip are unchanged, as is `drainQueueIfRoom`'s over-budget return.
- `extent.ts` changes only the doc comment of `fitViewStateForBbox`.
- `App.tsx` wraps the first look's `reissueUnrestricted` (the reissue mark). The call is unchanged.

## Q3. L2: the count at a Cancel

**Answer.** Yes, it can be equal.
- The map's Cancel is the Filter section's `onCancel` (`App.tsx`, `"section.filter"`). It acts only while `isScanInFlight`, and calls `relinquishFill` (`candidateArmSession.ts`).
- `relinquishFill` runs `manager.relinquishOutstanding()`, then `emitResidencyRelinquished()`, which reads `totalResidentFeatures` at that instant.
- Batches arriving afterwards on the cancelled streams are refused: `tileViewportStreamManager.ts`, the sink's `onBatch` check against `inFlightStreams`.

So N at the Cancel equals N at the open's settle exactly when every batch admitted between the two carried no feature that was not already resident (net of any evictions). That holds when:
- the Cancel comes before the click's fill has admitted any new feature (tiles still minting or in flight); or
- the click's fill so far delivered only rows already held (`TileResidentSet.addBatch` drops them as duplicates) or no rows at all.

The code makes the second case ordinary early in the fill. An untruncated plan issues south rows first. The fit view's south margin (`fitViewStateForBbox`, 10% margin) lies at or below the layer's south edge, where the first look's 10,000-row strip already holds the features or none exist. This is a reading, not a reproduction.

The human's two readings of 10160 fit this. Whether the arm and the level were verified is not in the answer.

**What holds it.**
- Code read.
- `candidateArmSession.test.ts` "emits candidate-relinquished with the current resident feature count -- distinct from within/over-budget, never silent".
- `tileResidentSet` dedupe tests.

**Main.** `relinquishFill`, `emitResidencyRelinquished` and `residencyStatus.ts` are unchanged. `relinquishOutstanding` changes only from an epoch set to an epoch delete. `FilterPanel.tsx` adds only the `notAppliedToMap` display. The `onCancel` body in `App.tsx` is unchanged; the hunk there adds the prop line above it.

## Q4. AC12: "attributes were not held"

**What sets it.**
- `withinAttributes` in `WorkingCanvas.tsx`, called from `pushTileBatch` and `pushBatch` on each decoded batch, calls `withinAttributeCeiling(decoded, residentAttributeBytes(held), matchColumn)` (`limits.ts`).
- When the batch's `attributes.bytes` (the Arrow IPC byte length of the projected columns), added to the bytes of the batches resident now, would pass `RESIDENT_ATTRIBUTE_MAX_BYTES` (268,435,456), the batch is kept without its attributes (or with its match column only), and `onAttributesNotHeld` fires.
- `App.tsx` then sets `attributesNotHeld`, and `ATTRIBUTES_NOT_HELD_TEXT` shows until the next open.
- The sum is over the batches the map holds. It is not over the file. Resident batches are bounded by the vertex budget and by what has been loaded.
- A duplicate drop keeps the whole data block, so its bytes stay counted (`addBatch`'s row map).

**Can waiting at the first view reach it? Only if the first view's own batches already pass 268,435,456 bytes.**
- Those batches are the first look (at most `UNTILED_FIRST_LOOK_ROW_LIMIT` = 10,000 rows) and the tiles of the open's fill of the shown view.
- After that fill settles, no batch arrives without a pan, zoom, filter change or Colour by refill, and the check runs only on an arriving batch. Waiting adds nothing.
- For the human's first view of 20,650 features, that needs more than about 13,000 bytes of projected attribute data per resident feature on average. This is arithmetic. The file itself was not read.
- The human's further observation fits the code: Colour by and Apply did not clear the map, because the refill effect in `App.tsx` requires `attributesNotHeld === dataset`.

**What holds it.**
- `limits.test.ts` "PA-U6: a batch that would pass the ceiling keeps its geometry and is marked not-held, and clearing releases the bytes".
- `App.attributes.test.tsx` "shows a status item when the canvas keeps a batch without attributes, and not for the next open".
- KNOWN-LIMITATIONS item 51, which correctly says "over every batch of features it keeps" (paraphrase).

**Main.** `limits.ts`, `WorkingCanvas.tsx`, `decodeBatch.ts`, `attributes/values.ts` and `MANUAL-WALKTHROUGH.md` are unchanged. The `App.tsx` hunks do not touch `ATTRIBUTES_NOT_HELD_TEXT` or `attributesNotHeld`. `KNOWN-LIMITATIONS.md` changes items 67 and 68 and adds 85; item 51 is untouched.

## Q5. AC8: the Table's Cancel

**What it cancels.** The Table's Cancel button (`TableTab`, `className="table-cancel"`) calls `recordCancel()`, which records the console row `table.cancel`, and then `source.cancel()` (`TableSource.cancel`, `table/tableSource.ts`). That cancels the source's one handle, `this.handle`, through `skpCancel`, and sets the phase to `"cancelled"`. The kernel's `cancel` (`kernel/src/skp.rs`, `SkpHost::cancel`, then `tickets.cancel(handle)`) cancels one ticket by its handle.

**Can it stop the map's fill? No.** It reaches neither the map's tile streams (`TileViewportStreamManager.inFlightStreams` and its queue) nor the untiled look (`untiledStreamHandle`). The map's Cancel is the Filter section's `onCancel`, which calls `relinquishFill`. Both can be on screen at once in AC8's step.

Lead, by reading only. The Table's open stream can take one of the dataset's four stream connections. A map tile can then be refused with `engine.connections_exhausted`, asked for once more, and then dropped (KNOWN-LIMITATIONS item 56; `tableSource.test.ts` "PC-U6 …"). So the Table's stream, not its Cancel, can leave areas of the map unloaded. That may be what the human read as both stopping. It was not reproduced.

**What holds it.**
- Code read.
- `TableTab.test.tsx` "PC-R1 …" and "… Cancel and a scope change are recorded at the action …".
- `tableSource.test.ts` "PC-U1 …".
- `e2e/table.mjs` PC-E4 (not run, by the brief's limits).

**Main.** `TableTab.tsx`, `tableSource.ts` and `skp.rs` are unchanged. `tableConstants.ts` changes only the doc comment of the 64 MiB ceiling. `surfaceRegistry.ts` adds `lane: "stream"` marks and `isStreamLaneName`; the `table.cancel` row is unchanged. The `TableTab` wiring in `App.tsx` is unchanged.

## Findings

No Architecture finding.

**C-1. Correctness.** `frontends/shell/src/residency/residencyStatus.ts`, `residencyStatusText`, the `"candidate-within-budget"` branch.
- The sentence says N features are "in view", but N is `TileResidentSet.totalResidentFeatures`. That includes resident features outside the view: tiles left behind by pans within budget, covering-cell overhang, and the first look.
- Ordinary use reaches it: the human's AC12 series.
- Evidence: Q1. No test pins N against an in-view count; tests stub `getResidentCounts`.
- Words only? The untrue part is the words, since N is a true count of what is loaded. The human's requested "<n> of them in view" would be a code change.
- The doc comment calls the sentence decisions 24(a)/(b)'s wording, sighted by the human. It is not red-line.
- This confirms ADV-2026-12-06-01 item 4's condition.

**C-2. Correctness.** `residencyStatus.ts`, `residencyStatusText`, the `"candidate-over-budget"` `base` (no-total) sentence, the clause on "the farthest areas of this view".
- For an untruncated plan, what is not drawn is chosen by row-major issue order (south first), not by distance (`onCameraChange`, `materialiseCells`).
- The first look's strip at the south edge stays drawn while it meets the view.
- When most of the view is undrawn (polygons-100k at a whole-layer fit, about 81%), the clause calls most of the view "the farthest areas".
- Only a truncated plan issues nearest-first.
- Evidence: Q2, by code read. Which case the human met depends on the canvas size, which the code does not fix.
- Words only? The clause is untrue of what the code does, so either words or the issue order would have to change. No proposal here.
- Ruled wording per the doc comment (24(a)/(b)).

**C-3. Correctness lead; reach not established.** `frontends/shell/src/canvas/tileIngest.ts`, `ingestTileBatch`.
- The budget check uses the batch's undeduped `totalVertices`. Its "Ordering note, disclosed" calls this a minor inefficiency.
- So a batch whose rows are already resident can set `overBudget`, mark its tile partial and bring up the over-budget sentence, even when the distinct data would fit.
- Whether ordinary use reaches this, for example on `100k-happy-path` at about 1.9 million vertices in all, is not shown by this read.
- Not words only.

**E-1. Evidence; outside the five questions.**
- `tileViewportStreamManager.test.ts`, "clearing overBudget resumes issuance on the next camera change", calls `setOverBudget(false)` before `onCameraChange`.
- The product's `handleViewportChange` (`candidateArmSession.ts`) calls `onCameraChange` first, under the old flag. Its new candidates are skipped, not queued, unless there is headroom. Only then does it call `setOverBudget(!fits)`.
- So the test encodes an order the product does not use (the seam rule).
- The consequence, by reading: after a paused over-budget view, a pan whose new view fits drains only the queue retained from before, and the new view's own new tiles wait for a further camera change. `STALLED_SUFFIX`'s "until the next pan or zoom" (paraphrase) is then only partly true.
- `candidateArmSession.test.ts` "test 5: … (headroom-dropped) …" shows the skip is known.
- Not words only.

**D-1. Documentation.** `frontends/shell/MANUAL-WALKTHROUGH.md`, Part AC: row AC12's step and the AC12 sentence of "Before AC1".
- The step waits at the first view for a line that only an arriving batch can set.
- The file condition, attribute data that passes the limit, does not make the map hold that much: the sum is over resident batches.
- Evidence: Q4.
- Words only.

**D-2. Documentation.** `MANUAL-WALKTHROUGH.md`, Part AC, row AC8's step.
- "click Cancel" does not name which Cancel, while the Filter section's map Cancel can show at the same time.
- The row says nothing of the map's fill, which the Table's Cancel cannot stop.
- Evidence: Q5 and the human's AC8 answer.
- Words only.

**D-3. Documentation.** `MANUAL-WALKTHROUGH.md`, Part L, rows L1 and L5, the "fit view is WITHIN budget" account.
- At SIT, the Zoom-to-layer view fits an anchor that is the union of every batch's whole extent, the open's fill included. Whether it is within budget depends on that anchor, the level and the canvas.
- The rows' within-budget expectation is a prediction the code does not fix. The human saw the over-budget sentence with the paused suffix at L5.
- The rows are already marked "changed by reading; not sighted since".
- Words only.

## Files read and commands run

Every Bash command began with `cd D:/wt/read-1206a` (or a cd into D:/wt-data/read-1206a). Exit codes are 0 unless stated.
- HEAD and porcelain check, `ls` of the data folder (0). SIZES.txt, `stat` and `sha256sum` of both refs (0). Read tool: ref/ADV-2026-12-06-01.md and ref/block-iii-answers.md.
- `MANUAL-WALKTHROUGH.md`: `wc` and heading/row grep, then `sed` of Part A rows A1–A10, the Part L preamble and rows L1–L5, and Part AC's header, rows and result log (0).
- `frontends/shell/src`:
  - Read tool: `residency/residencyStatus.ts`, whole.
  - `sed`/`grep` of `residency/candidateArmSession.ts` (several ranges), `canvas/WorkingCanvas.tsx`, `canvas/tileResidentSet.ts`, `canvas/tileIngest.ts`, `canvas/tileGrid.ts`, `canvas/tileGridConstants.ts`, `canvas/extent.ts`, `canvas/limits.ts`, `canvas/decodeBatch.ts`, `streaming/tileViewportStreamManager.ts`, `residency/residencyTileSizeLevel.ts`, `App.tsx`, `table/TableTab.tsx`, `table/tableSource.ts`, `table/tableConstants.ts` and `console/surfaceRegistry.ts`, all exit 0.
  - Test-name greps in `residencyStatus.test.ts`, `candidateArmSession.test.ts`, `tileViewportStreamManager.test.ts`, `tileResidentSet.test.ts`, `tileIngest.test.ts`, `limits.test.ts`, `App.attributes.test.tsx`, `App.colour.test.tsx`, `App.table.test.tsx`, `tableSource.test.ts` and `TableTab.test.tsx`; `sed` of `tileViewportStreamManager.test.ts` (465–532) and `candidateArmSession.test.ts` (4000–4026), exit 0.
- Fixtures and kernel: `engine/src/fixture.rs` (`grid`, `FixtureSpec` default, `grid_bounds`, `parcel`, `ring`), `engine/tests/common/mod.rs`, `kernel/tests/slice_budgets.rs` (480–520, constants), `kernel/tests/manual_walkthrough_fixtures.rs` (38–60), `kernel/src/skp.rs` (`cancel`, two places), `frontends/shell/e2e/table.mjs` header, `KNOWN-LIMITATIONS.md` items 51 and 56. All exit 0.
- Non-zero exits:
  - A `grep` of `frontends/shell/KNOWN-LIMITATIONS.md` and one of `docs/KNOWN-LIMITATIONS.md`: 2 (no such file). The file was then found by `git ls-files` (0).
  - One command, `grep … ; sed -n "$(grep …),+75p" … | grep -v`: 1. sed printed "unknown command" on an empty address. It was redone as a plain grep (0).
  - The grep of rn-05 for fixture-spec lines: 1 (no match).
- Logs written in D:/wt-data/read-1206a:
  - rn-01-diff-name-only.txt: `git diff --name-only SIT MAIN` per file, plus `cat-file -t` (rc=0) and `merge-base --is-ancestor` (rc=0).
  - rn-02-diff-stat.txt (rc=0).
  - rn-03-diff-residency.txt: `candidateArmSession.ts`, `tileViewportStreamManager.ts`, `extent.ts` (rc=0). Read with the Read tool.
  - rn-04-diff-app-filter-table.txt: `App.tsx`, `FilterPanel.tsx`, `tableConstants.ts`, `surfaceRegistry.ts`, `KNOWN-LIMITATIONS.md` (rc=0). Read with `sed`/`grep` (0).
  - rn-05-diff-fixture-callers.txt (rc=0).
- One tool output was too large and the harness saved it to a file under <profile>. I did not read that file.
- No git write. Nothing under C:/dev/spatial-ide, D:/wt/sit-v02, D:/dev/labs, a temp folder or a transcript was read. No data file was read.

REPORT PATH: state/consults/2026-12-06-block-iii-read-1-status-count-a7-l5-l2-ac12-ac8-at-7402b645-reviewer.md

No call was refused.
