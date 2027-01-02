# What the sketch of a-click-that-finds-nothing-while-the-view-is-still-filling-says-no-feature-there shows

Written by scripts/plan/sketch-facts.mjs. Base 4799a5dfd1d3620cb03f10d29c1a136ee3220922. The sketch is 13 files, diff sha256 cb1781e98910c796ecda5cfd6387b8ad49ec795d101e982e62da4d33a537247f. It is thrown away: these are facts of the sketch and not of the build. No time was measured.

## Tests (21)

| Test | File | What it holds | At the base | Mutation, and what it did |
|---|---|---|---|---|
| T-1 `empty click, whole ground: it says no feature there, clears the inspected feature and records a row` | `frontends/shell/src/App.viewShown.test.tsx` | a settled view: an empty click behaves as today | **green**, and stays | M-1, the session asks the opposite of the unplaced rows' answer: **red**, `AssertionError: the click: the line: expected 'Last click: no drawn feature was foun…' to be 'Last click: no feature there.' // Object.is equality` |
| T-2 `empty click, tile stream still open: the tile reads complete from its first batch and the place is still not whole` | `frontends/shell/src/App.viewShown.test.tsx` | the complete mark alone is not enough; the stream's end is asked | **red**: `AssertionError: the click: the line: expected 'Last click: no feature there.' to be 'Last click: no drawn feature was foun…' // Object.is equality` | M-2, the session no longer asks whether the tile's stream is still open: **red**, `AssertionError: the click: the line: expected 'Last click: no feature there.' to be 'Last click: no drawn feature was foun…' // Object.is equality` |
| T-3 `empty click, ground panned to and not asked for: the inspected feature stays and no row is recorded` | `frontends/shell/src/App.viewShown.test.tsx` | ground no plan has asked for is not whole; nothing is cleared or recorded | **red**: `AssertionError: the click: the line: expected 'Last click: no feature there.' to be 'Last click: no drawn feature was foun…' // Object.is equality` | M-3, a tile never asked for counts as whole: **red**, `AssertionError: the click: the line: expected 'Last click: no feature there.' to be 'Last click: no drawn feature was foun…' // Object.is equality`<br>M-4, a not-loaded click clears the inspected feature and records a row, as an empty click does: **red**, `AssertionError: the click: the inspected feature: expected null to be 'id 7' // Object.is equality`<br>M-5, the not-loaded line reads as the old one: **red**, `AssertionError: the click: the line: expected 'Last click: no feature there.' to be 'Last click: no drawn feature was foun…' // Object.is equality` |
| T-4 `empty click, tile stream ended short after a batch: the place is not whole` | `frontends/shell/src/App.viewShown.test.tsx` | a tile that failed after a batch keeps its complete mark and is not whole | **red**: `AssertionError: the click: the line: expected 'Last click: no feature there.' to be 'Last click: no drawn feature was foun…' // Object.is equality` | M-6, the session reads the canvas's mark and not the record of streams ended short: **red**, `AssertionError: the click: the line: expected 'Last click: no feature there.' to be 'Last click: no drawn feature was foun…' // Object.is equality` |
| T-5 `empty click, one tile in and its neighbour open: only the tile that is in answers no feature there` | `frontends/shell/src/App.viewShown.test.tsx` | the answer is by the tiles of the clicked place, not of the whole view | **red**: `AssertionError: the open neighbour: the line: expected 'Last click: no feature there.' to be 'Last click: no drawn feature was foun…' // Object.is equality` | M-7, any tile in flight anywhere makes every place not whole: **red**, `AssertionError: the tile that is in: the line: expected 'Last click: no drawn feature was foun…' to be 'Last click: no feature there.' // Object.is equality` |
| T-6 `empty click, tile in before the rows no view can place were asked: the place is not whole` | `frontends/shell/src/App.viewShown.test.tsx` | the rows no view can place must be in | **red**: `AssertionError: the click: the line: expected 'Last click: no feature there.' to be 'Last click: no drawn feature was foun…' // Object.is equality` | M-8, the unplaced rows' answer is not waited for: **red**, `AssertionError: the click: the line: expected 'Last click: no feature there.' to be 'Last click: no drawn feature was foun…' // Object.is equality` |
| T-7 `empty click, first look: not whole while it runs, whole once it has ended with every row` | `frontends/shell/src/App.viewShown.test.tsx` | no tile frame yet is not whole; a first look that held every row is | **red**: `AssertionError: while the first look runs: the line: expected 'Last click: no feature there.' to be 'Last click: no drawn feature was foun…' // Object.is equali` | M-9, with no tile frame the place counts as whole: **red**, `AssertionError: while the first look runs: the line: expected 'Last click: no feature there.' to be 'Last click: no drawn feature was foun…' // Object.is equali`<br>M-10, a first look that held every row is not counted: **red**, `AssertionError: once it has ended: the line: expected 'Last click: no drawn feature was foun…' to be 'Last click: no feature there.' // Object.is equality` |
| T-8 `empty click, a filter's data being replaced: a first look that held every row no longer counts` | `frontends/shell/src/App.viewShown.test.tsx` | after Apply, what the replaced data held counts for nothing | **red**: `AssertionError: the click: the line: expected 'Last click: no feature there.' to be 'Last click: no drawn feature was foun…' // Object.is equality` | M-11, a new first look keeps the earlier look's held-every-row fact: **red**, `AssertionError: the click: the line: expected 'Last click: no feature there.' to be 'Last click: no drawn feature was foun…' // Object.is equality` |
| T-9 `click on a feature while the view is filling: it is inspected and the line names it` | `frontends/shell/src/App.viewShown.test.tsx` | a click that finds a feature is as today while filling | **green**, and stays | M-12, the place is asked for every result, and every result where it is not whole is replaced: **red**, `AssertionError: the click: the line: expected 'Last click: no drawn feature was foun…' to be '[P6 placeholder] Last click: id 1 @ (…' // Object.is equality` |
| T-10 `a tap on nothing asks about the tapped pixel's box, widened for a line or a point symbol` | `frontends/shell/src/canvas/WorkingCanvas.wiring.test.tsx` | the asked box is the tapped pixel in the file's coordinates, widened by the line radius and symbol | **red**: `AssertionError: geoarrow.polygon: the box asked: expected [] to deeply equal [ [ { …(4) } ] ]` | M-13, the box is not widened for a drawn line or point symbol: **red**, `AssertionError: geoarrow.linestring: the box asked: expected [ [ { …(4) } ] ] to deeply equal [ [ { …(4) } ] ]`<br>M-14, the box is laid off the bottom edge instead of the top: **red**, `AssertionError: geoarrow.polygon: the box asked: expected [ [ { …(4) } ] ] to deeply equal [ [ { …(4) } ] ]` |
| T-11 `empty click, the arm with no candidate session: no place is known to be whole` | `frontends/shell/src/App.selection.test.tsx` | with no candidate session nothing is known | **red**: `TypeError: props(...).isPlaceWhole is not a function` | M-15, the arm with no session answers whole: **red**, `AssertionError: the answer with no candidate session: expected true to be false // Object.is equality` |
| P-1 `a tap on nothing while rows that arrived are not drawn yet is not known to be whole, and is once they are` | `frontends/shell/src/canvas/WorkingCanvas.wiring.test.tsx` | rows taken in and not drawn yet make no place whole, until the frame that draws them | **red**: `AssertionError: the tap before the frame: expected { kind: 'nothing' } to deeply equal { kind: 'nothing-not-loaded' }` | M-16, the mark is never set: **red**, `AssertionError: the tap before the frame: expected { kind: 'nothing' } to deeply equal { kind: 'nothing-not-loaded' }`<br>M-17, the mark is never taken back: **red**, `AssertionError: the tap after the frame: expected { kind: 'nothing-not-loaded' } to deeply equal { kind: 'nothing' }` |
| P-2 `a tap on nothing with no camera asks with no place` | `frontends/shell/src/canvas/WorkingCanvas.wiring.test.tsx` | with no camera the canvas asks with null | **red**: `AssertionError: what the canvas asked: expected [] to deeply equal [ [ null ] ]` | M-18, no camera answers not known without asking: **red**, `AssertionError: what the canvas asked: expected [] to deeply equal [ [ null ] ]` |
| P-3 `empty click, a file with no rows and no camera: it says no feature there` | `frontends/shell/src/App.viewShown.test.tsx` | a first look with no row answers with no place | **green**, and stays | M-19, the session answers not whole for no place: **red**, `AssertionError: the click: the line: expected 'Last click: no drawn feature was foun…' to be 'Last click: no feature there.' // Object.is equality` |
| P-4 `a tap on nothing in a canvas given no isPlaceWhole is not known to be whole` | `frontends/shell/src/canvas/WorkingCanvas.wiring.test.tsx` | an absent prop means not known | **red**: `AssertionError: the result emitted: expected [ [ { kind: 'nothing' } ] ] to deeply equal [ [ { kind: 'nothing-not-loaded' } ] ]` | M-20, an absent prop means whole: **red**, `AssertionError: the result emitted: expected [ [ { kind: 'nothing' } ] ] to deeply equal [ [ { kind: 'nothing-not-loaded' } ] ]` |
| P-5 `a place is not whole while the unplaced rows are cut, failed, over their limit or lost` | `frontends/shell/src/residency/candidateArmSession.unplacedRows.test.tsx` | each of the four states of the unplaced rows keeps a whole tile not whole | **red**: `TypeError: rig.session.isPlaceWhole is not a function` | M-21, rows cut by the budget pass as answered: **red**, `AssertionError: the unplaced rows cut by the render budget: expected true to be false // Object.is equality`<br>M-22, failed rows pass as answered: **red**, `AssertionError: the unplaced rows failed: expected true to be false // Object.is equality`<br>M-23, an answer over its limit is not asked about: **red**, `AssertionError: the unplaced rows over their limit: expected true to be false // Object.is equality`<br>M-24, a lost row of the answer is not asked about: **red**, `AssertionError: a row of the unplaced answer lost: expected true to be false // Object.is equality` |
| P-6 `empty click, a tile stopped by Cancel after a batch: the place is not whole` | `frontends/shell/src/App.viewShown.test.tsx` | a tile a Cancel stopped keeps the canvas's mark and is not whole | **red**: `AssertionError: the click: the line: expected 'Last click: no feature there.' to be 'Last click: no drawn feature was foun…' // Object.is equality` | M-25, M-6 again: the canvas's mark and not the record of streams ended short: **red**, `AssertionError: the click: the line: expected 'Last click: no feature there.' to be 'Last click: no drawn feature was foun…' // Object.is equality` |
| P-7 `nothing found where the place is not whole changes nothing in Select, with a pin and in Navigate` | `frontends/shell/src/feature/clickEffect.test.ts` | the new kind makes no transition and no row in any tool or with a pin | **red**: `TypeError: Cannot read properties of undefined (reading 'id')` | M-26, the new kind clears and records: **red**, `AssertionError: Select: the inspected feature: expected [ { action: 'inspect.set', …(1) } ] to deeply equal []` |
| P-8 `a canvas of an earlier dataset gets no answer from the session of the next` | `frontends/shell/src/App.viewShown.test.tsx` | App answers only for the admitted dataset | **red**: `TypeError: mocks.canvas.props.isPlaceWhole is not a function` | M-27, the dataset is not compared: **red**, `AssertionError: the answer to the earlier dataset's canvas: expected true to be false // Object.is equality` |
| P-9 `only a pick that gave nothing asks whether the place is whole` | `frontends/shell/src/canvas/clickPick.test.ts` | the place is asked after nothing alone | **red**: `AssertionError: asked after nothing, at the tap's pixel: expected undefined to deeply equal [ 5, 6 ]` | M-28, M-12 again: asked and replaced for every result: **red**, `AssertionError: asked after a feature and after a refusal: expected [ [ 5, 6 ], [ 5, 6 ] ] to deeply equal []` |
| P-10 `a place is not whole over a tile not on the map or marked partial, with the unplaced rows unavailable, or after a first look at its limit` | `frontends/shell/src/residency/candidateArmSession.unplacedRows.test.tsx` | four ways a place is not whole, each by its own assertion | **red**: `TypeError: rig.session.isPlaceWhole is not a function` | M-29, a tile need not be on the map: **red**, `AssertionError: a tile with no entry: expected true to be false // Object.is equality`<br>M-30, a tile on the map counts, partial or not: **red**, `AssertionError: a tile that ended and is marked partial: expected true to be false // Object.is equality`<br>M-31, unavailable passes as answered: **red**, `AssertionError: the unplaced rows unavailable: expected true to be false // Object.is equality`<br>M-32, the limit is out of lookDeliveredAll and the look is not left partial: **red**, `AssertionError: a first look at its limit, over ground with no tile: expected true to be false // Object.is equality` |

## Suites

- feature-canvas-residency: 837 tests, 0 red
- app-clicks-inspection-session: 242 tests, 0 red

## Checks

- typecheck: exit 0

## Files and size: 465 lines, 97 of them outside tests

| File | Added | Removed |
|---|---|---|
| `frontends/shell/src/App.selection.test.tsx` | 5 | 0 |
| `frontends/shell/src/App.tsx` | 2 | 0 |
| `frontends/shell/src/App.viewShown.test.tsx` | 165 | 5 |
| `frontends/shell/src/canvas/WorkingCanvas.tsx` | 29 | 5 |
| `frontends/shell/src/canvas/WorkingCanvas.wiring.test.tsx` | 58 | 1 |
| `frontends/shell/src/canvas/clickPick.test.ts` | 16 | 2 |
| `frontends/shell/src/canvas/clickPick.ts` | 8 | 4 |
| `frontends/shell/src/canvas/viewportBbox.ts` | 12 | 0 |
| `frontends/shell/src/feature/FeatureTab.tsx` | 3 | 0 |
| `frontends/shell/src/feature/clickEffect.test.ts` | 15 | 0 |
| `frontends/shell/src/feature/clickEffect.ts` | 4 | 2 |
| `frontends/shell/src/residency/candidateArmSession.ts` | 26 | 2 |
| `frontends/shell/src/residency/candidateArmSession.unplacedRows.test.tsx` | 101 | 0 |

## New texts in product code (1)

- `Last click: no drawn feature was found there. The map may not have shown everything at that place.`

## The mutations, exactly

M-1, in `frontends/shell/src/residency/candidateArmSession.ts`:

````diff
-frame === null || unplaced.kind !== "answered"
+frame === null || unplaced.kind === "answered"
````

M-2, in `frontends/shell/src/residency/candidateArmSession.ts`:

````diff
-return isTileWhole(tileKey) && !manager.isTileTracked(tileKey);
+return isTileWhole(tileKey);
````

M-3, in `frontends/shell/src/residency/candidateArmSession.ts`:

````diff
-return isTileWhole(tileKey) && !manager.isTileTracked(tileKey);
+return !tilesEndedShort.has(tileKey) && !manager.isTileTracked(tileKey);
````

M-4, in `frontends/shell/src/feature/clickEffect.ts`:

````diff
-if (click.kind === "below-pick-resolution" || click.kind === "nothing-not-loaded") return
+if (click.kind === "nothing-not-loaded") return { lastClick: click, transitions: [{ action: "inspect.set", params: null }], row: "feature.inspect" }; if (click.kind === "below-pick-resolution") return
````

M-5, in `frontends/shell/src/feature/FeatureTab.tsx`:

````diff
-Last click: no drawn feature was found there. The map may not have shown everything at that place.
+Last click: no feature there.
````

M-6, in `frontends/shell/src/residency/candidateArmSession.ts`:

````diff
-return isTileWhole(tileKey) && !manager.isTileTracked(tileKey);
+return canvas.isTileCompleteInCandidateSet(tileKey) && !manager.isTileTracked(tileKey);
````

M-7, in `frontends/shell/src/residency/candidateArmSession.ts`:

````diff
-return isTileWhole(tileKey) && !manager.isTileTracked(tileKey);
+return isTileWhole(tileKey) && manager.trackedTileCount === 0;
````

M-8, in `frontends/shell/src/residency/candidateArmSession.ts`:

````diff
-frame === null || unplaced.kind !== "answered" || 
+frame === null || 
````

M-9, in `frontends/shell/src/residency/candidateArmSession.ts`:

````diff
-if (place === null || canvas === null || frame === null || 
+if (frame === null) return true; if (place === null || canvas === null || frame === null || 
````

M-10, in `frontends/shell/src/residency/candidateArmSession.ts`:

````diff
-if (lookHoldsEveryRow()) return true;
````

M-11, in `frontends/shell/src/residency/candidateArmSession.ts`:

````diff
-      lookDeliveredAll = false;
````

M-12, in `frontends/shell/src/canvas/clickPick.ts`:

````diff
-emit(result.kind === "nothing" && !isPlaceWholeAt(pos.x, pos.y) ? { kind: "nothing-not-loaded" } : result);
+emit(!isPlaceWholeAt(pos.x, pos.y) ? { kind: "nothing-not-loaded" } : result);
````

M-13, in `frontends/shell/src/canvas/WorkingCanvas.tsx`:

````diff
-(pickingRadiusFor(kind) ?? 0) + symbolPx
+(pickingRadiusFor(kind) ?? 0)
````

M-14, in `frontends/shell/src/canvas/viewportBbox.ts`:

````diff
-ymax: shown.ymax - (y - reachPx) * perPixel,
+ymax: shown.ymin + (y - reachPx) * perPixel,
````

M-15, in `frontends/shell/src/App.tsx`:

````diff
-(candidateSessionRef.current?.isPlaceWhole(place) ?? false)
+(candidateSessionRef.current?.isPlaceWhole(place) ?? true)
````

M-16, in `frontends/shell/src/canvas/WorkingCanvas.tsx`:

````diff
-undrawnRowsRef.current = true;
````

M-17, in `frontends/shell/src/canvas/WorkingCanvas.tsx`:

````diff
-undrawnRowsRef.current = false;
````

M-18, in `frontends/shell/src/canvas/WorkingCanvas.tsx`:

````diff
-heightPx <= 0) return ask(null);
+heightPx <= 0) return false;
````

M-19, in `frontends/shell/src/residency/candidateArmSession.ts`:

````diff
-if (lookHoldsEveryRow()) return true;
+if (place === null) return false; if (lookHoldsEveryRow()) return true;
````

M-20, in `frontends/shell/src/canvas/WorkingCanvas.tsx`:

````diff
-if (ask === undefined || undrawnRowsRef.current) return false;
+if (ask === undefined) return true; if (undrawnRowsRef.current) return false;
````

M-21, in `frontends/shell/src/residency/candidateArmSession.ts`:

````diff
-frame === null || unplaced.kind !== "answered" || unplaced.more
+frame === null || (unplaced.kind !== "answered" && unplaced.kind !== "cut-by-budget") || unplaced.more
````

M-22, in `frontends/shell/src/residency/candidateArmSession.ts`:

````diff
-frame === null || unplaced.kind !== "answered" || unplaced.more
+frame === null || (unplaced.kind !== "answered" && unplaced.kind !== "failed") || unplaced.more
````

M-23, in `frontends/shell/src/residency/candidateArmSession.ts`:

````diff
-unplaced.more || unplacedRowLost()) return false;
+unplacedRowLost()) return false;
````

M-24, in `frontends/shell/src/residency/candidateArmSession.ts`:

````diff
-unplaced.more || unplacedRowLost()) return false;
+unplaced.more) return false;
````

M-25, in `frontends/shell/src/residency/candidateArmSession.ts`:

````diff
-return isTileWhole(tileKey) && !manager.isTileTracked(tileKey);
+return canvas.isTileCompleteInCandidateSet(tileKey) && !manager.isTileTracked(tileKey);
````

M-26, in `frontends/shell/src/feature/clickEffect.ts`:

````diff
-if (click.kind === "below-pick-resolution" || click.kind === "nothing-not-loaded") return
+if (click.kind === "nothing-not-loaded") return { lastClick: click, transitions: [{ action: "inspect.set", params: null }], row: "feature.inspect" }; if (click.kind === "below-pick-resolution") return
````

M-27, in `frontends/shell/src/App.tsx`:

````diff
-admitted.dataset === admittedDatasetRef.current && (candidateSessionRef.current?.isPlaceWhole(place) ?? false)
+(candidateSessionRef.current?.isPlaceWhole(place) ?? false)
````

M-28, in `frontends/shell/src/canvas/clickPick.ts`:

````diff
-emit(result.kind === "nothing" && !isPlaceWholeAt(pos.x, pos.y) ? { kind: "nothing-not-loaded" } : result);
+emit(!isPlaceWholeAt(pos.x, pos.y) ? { kind: "nothing-not-loaded" } : result);
````

M-29, in `frontends/shell/src/residency/candidateArmSession.ts`:

````diff
-return isTileWhole(tileKey) && !manager.isTileTracked(tileKey);
+return !tilesEndedShort.has(tileKey) && !manager.isTileTracked(tileKey);
````

M-30, in `frontends/shell/src/residency/candidateArmSession.ts`:

````diff
-return isTileWhole(tileKey) && !manager.isTileTracked(tileKey);
+return canvas.isTileResidentInCandidateSet(tileKey) && !tilesEndedShort.has(tileKey) && !manager.isTileTracked(tileKey);
````

M-31, in `frontends/shell/src/residency/candidateArmSession.ts`:

````diff
-frame === null || unplaced.kind !== "answered" || unplaced.more
+frame === null || (unplaced.kind !== "answered" && unplaced.kind !== "unavailable") || unplaced.more
````

M-32, in `frontends/shell/src/residency/candidateArmSession.ts`:

````diff
-lookDeliveredAll = bbox === null && terminal.kind === "Completed" && untiledRowsSeen < UNTILED_FIRST_LOOK_ROW_LIMIT && !lookRowsLetGo;
+{ lookDeliveredAll = bbox === null && terminal.kind === "Completed" && !lookRowsLetGo; canvas?.markTileComplete(INITIAL_TILE_KEY); }
````

## PROBLEMS: none

## To read: nothing


---

*Filed by the custodian as the script gave it, unchanged.*
