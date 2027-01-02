# What the sketch of a-click-that-finds-nothing-while-the-view-is-still-filling-says-no-feature-there shows

Written by scripts/plan/sketch-facts.mjs. Base 4799a5dfd1d3620cb03f10d29c1a136ee3220922. The sketch is 10 files, diff sha256 ad03f1a33d3995426812028f68892e9cebb3ac7b820cf5c53a3c74a54b47f9a3. It is thrown away: these are facts of the sketch and not of the build. No time was measured.

## Tests (11)

| Test | File | What it holds | At the base | Mutation, and what it did |
|---|---|---|---|---|
| T-1 `empty click, whole ground: it says no feature there, clears the inspected feature and records a row` | `frontends/shell/src/App.viewShown.test.tsx` | a settled view: an empty click behaves as today | **green**, and stays | M-1, the session asks the opposite of the unplaced rows' answer: **red**, `AssertionError: expected { …(3) } to deeply equal { …(3) }` |
| T-2 `empty click, tile stream still open: the tile reads complete from its first batch and the place is still not whole` | `frontends/shell/src/App.viewShown.test.tsx` | the complete mark alone is not enough; the stream's end is asked | **red**: `AssertionError: expected { …(3) } to deeply equal { …(3) }` | M-2, the session no longer asks whether the tile's stream is still open: **red**, `AssertionError: expected { …(3) } to deeply equal { …(3) }` |
| T-3 `empty click, ground panned to and not asked for: the inspected feature stays and no row is recorded` | `frontends/shell/src/App.viewShown.test.tsx` | ground no plan has asked for is not whole; nothing is cleared or recorded | **red**: `AssertionError: expected { …(3) } to deeply equal { …(3) }` | M-3, a tile never asked for counts as whole: **red**, `AssertionError: expected { …(3) } to deeply equal { …(3) }`<br>M-4, a not-loaded click clears the inspected feature and records a row, as an empty click does: **red**, `AssertionError: expected { …(3) } to deeply equal { …(3) }`<br>M-5, the not-loaded line reads as the old one: **red**, `AssertionError: expected { …(3) } to deeply equal { …(3) }` |
| T-4 `empty click, tile stream ended short after a batch: the place is not whole` | `frontends/shell/src/App.viewShown.test.tsx` | a tile that failed after a batch keeps its complete mark and is not whole | **red**: `AssertionError: expected { …(3) } to deeply equal { …(3) }` | M-6, the session reads the canvas's mark and not the record of streams ended short: **red**, `AssertionError: expected { …(3) } to deeply equal { …(3) }` |
| T-5 `empty click, one tile in and its neighbour open: only the tile that is in answers no feature there` | `frontends/shell/src/App.viewShown.test.tsx` | the answer is by the tiles of the clicked place, not of the whole view | **red**: `AssertionError: expected { …(3) } to deeply equal { …(3) }` | M-7, any tile in flight anywhere makes every place not whole: **red**, `AssertionError: expected { …(3) } to deeply equal { …(3) }` |
| T-6 `empty click, tile in before the rows no view can place were asked: the place is not whole` | `frontends/shell/src/App.viewShown.test.tsx` | the rows no view can place must be in | **red**: `AssertionError: expected { …(3) } to deeply equal { …(3) }` | M-8, the unplaced rows' answer is not waited for: **red**, `AssertionError: expected { …(3) } to deeply equal { …(3) }` |
| T-7 `empty click, first look: not whole while it runs, whole once it has ended with every row` | `frontends/shell/src/App.viewShown.test.tsx` | no tile frame yet is not whole; a first look that held every row is | **red**: `AssertionError: expected { …(3) } to deeply equal { …(3) }` | M-9, with no tile frame the place counts as whole: **red**, `AssertionError: expected { …(3) } to deeply equal { …(3) }`<br>M-10, a first look that held every row is not counted: **red**, `AssertionError: expected { …(3) } to deeply equal { …(3) }` |
| T-8 `empty click, a filter's data being replaced: a first look that held every row no longer counts` | `frontends/shell/src/App.viewShown.test.tsx` | after Apply, what the replaced data held counts for nothing | **red**: `AssertionError: expected { …(3) } to deeply equal { …(3) }` | M-11, a new first look keeps the earlier look's held-every-row fact: **red**, `AssertionError: expected { …(3) } to deeply equal { …(3) }` |
| T-9 `click on a feature while the view is filling: it is inspected and the line names it` | `frontends/shell/src/App.viewShown.test.tsx` | a click that finds a feature is as today while filling | **green**, and stays | M-12, the place is asked before a found feature is used: **red**, `AssertionError: expected [ …(2) ] to deeply equal [ …(2) ]` |
| T-10 `a tap on nothing asks about the tapped pixel's box, widened for a line or a point symbol` | `frontends/shell/src/canvas/WorkingCanvas.wiring.test.tsx` | the asked box is the tapped pixel in the file's coordinates, widened by the line radius and symbol | **red**: `AssertionError: geoarrow.polygon: expected [] to deeply equal [ [ { …(4) } ] ]` | M-13, the box is not widened for a drawn line or point symbol: **red**, `AssertionError: geoarrow.linestring: expected [ [ { …(4) } ] ] to deeply equal [ [ { …(4) } ] ]`<br>M-14, the box is laid off the bottom edge instead of the top: **red**, `AssertionError: geoarrow.polygon: expected [ [ { …(4) } ] ] to deeply equal [ [ { …(4) } ] ]` |
| T-11 `empty click, the arm with no candidate session: no place is known to be whole` | `frontends/shell/src/App.selection.test.tsx` | with no candidate session nothing is known | **red**: `TypeError: props(...).isPlaceWhole is not a function` | M-15, the arm with no session answers whole: **red**, `AssertionError: expected true to be false // Object.is equality` |

## Suites

- feature-canvas-residency: 830 tests, 0 red
- app-clicks-inspection-session: 239 tests, 0 red

## Checks

- typecheck: exit 0

## Files and size: 240 lines, 85 of them outside tests

| File | Added | Removed |
|---|---|---|
| `frontends/shell/src/App.selection.test.tsx` | 5 | 0 |
| `frontends/shell/src/App.tsx` | 2 | 0 |
| `frontends/shell/src/App.viewShown.test.tsx` | 126 | 5 |
| `frontends/shell/src/canvas/WorkingCanvas.tsx` | 22 | 3 |
| `frontends/shell/src/canvas/WorkingCanvas.wiring.test.tsx` | 19 | 0 |
| `frontends/shell/src/canvas/clickPick.ts` | 9 | 4 |
| `frontends/shell/src/canvas/viewportBbox.ts` | 12 | 0 |
| `frontends/shell/src/feature/FeatureTab.tsx` | 3 | 0 |
| `frontends/shell/src/feature/clickEffect.ts` | 4 | 2 |
| `frontends/shell/src/residency/candidateArmSession.ts` | 23 | 1 |

## New texts in product code (1)

- `[P6 placeholder] Last click: nothing found here, but this place is not fully loaded.`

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
-[P6 placeholder] Last click: nothing found here, but this place is not fully loaded.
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
-if (canvas === null || frame === null || 
+if (frame === null) return true; if (canvas === null || 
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
-if (candidate === null) return nothing();
+if (candidate === null || deps.nothingIsKnownAt?.(x, y) === false) return nothing();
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

## PROBLEMS: none

## To read: nothing


---

*Filed by the custodian as the script gave it, unchanged.*
