THE FORM'S DESIGN IN THE SKETCH: head ed56e93aed1bcf61e7711facaeb6d6145d701b86; 465 lines in 13 files against the base; red other than predicted none; not built none.

REPORT PATH: state/consults/gates/2027-01-01-a-click-that-finds-nothing-while-the-view-is-still-filling-third-run-of-the-sketch-worker.md

Built with the ruled line, no mark (ADV-2027-01-01-98 item 1). tsc 0. The six touched test files each ran whole and green. All 32 changes were red and taken back. One commit, status empty.

**Product difference against 206c50a35**, code lines. Comment lines are left out: with them it is 9,755 bytes, over this report's limit. Whole (`-U0`) in D:/wt-data/sketch-click-0101/r3/product.diff, sha256 e9aa6f353fc3774e4def49a86ef432a84f1c138fd58d69376c164cea44a0772a.
```
canvas/WorkingCanvas.tsx
-  isPlaceWhole?: (place: AuthoritativeBbox) => boolean;
+  isPlaceWhole?: (place: AuthoritativeBbox | null) => boolean;
+  const undrawnRowsRef = useRef(false);
-    if (ask === undefined) return true;
+    if (ask === undefined || undrawnRowsRef.current) return false;
-    if (camera === null || widthPx <= 0 || heightPx <= 0) return false;
+    if (camera === null || widthPx <= 0 || heightPx <= 0) return ask(null);
+      undrawnRowsRef.current = false;      (render, after deck.setProps)
+          undrawnRowsRef.current = true;   (pushTileBatch, before schedule)
-        nothingIsKnownAt: isTappedPlaceWhole,
-      canvas
+      canvas,
+      isTappedPlaceWhole
canvas/clickPick.ts  (resolveClickPick and ClickPickDeps are as at the base)
-  nothingIsKnownAt?: ...            and the helper nothing() with its four uses
-createTapHandler(deps, emit, canvas)
+createTapHandler(deps, emit, canvas, isPlaceWholeAt: (x: number, y: number) => boolean)
-    emit(resolveClickPick(deps, pos.x, pos.y));
+    const result = resolveClickPick(deps, pos.x, pos.y);
+    emit(result.kind === "nothing" && !isPlaceWholeAt(pos.x, pos.y) ? { kind: "nothing-not-loaded" } : result);
feature/FeatureTab.tsx
-  [P6 placeholder] Last click: nothing found here, but this place is not fully loaded.
+  Last click: no drawn feature was found there. The map may not have shown everything at that place.
residency/candidateArmSession.ts  (the type gains | null in the interface and the function)
-    if (canvas === null || frame === null || ...
+    if (place === null || canvas === null || frame === null || ...
```
App.tsx, viewportBbox.ts and clickEffect.ts did not change.

**Readings.** W means three messages: "X: the line: expected 'Last click: no feature there.' to be 'Last click: no drawn feature was foun…'", "X: the inspected feature: expected null to be 'id 7'", "X: the rows the click recorded: expected 1 to be +0". R is the reverse of each. X is "the click" unless named.

| test | change | predicted | seen |
|---|---|---|---|
| T-1 | M-1 | red | R |
| T-2,3,4,6,8 | M-2,3,6,8,11 | red | W each |
| T-3 | M-4 | red | W's feature and rows only |
| T-3 | M-5 | red | W's line only |
| T-5 | M-7 | red | R at "the tile that is in"; neighbour holds |
| T-7 | M-9 | red | W at "while the first look runs" |
| T-7 | M-10 | red | R at "once it has ended" |
| T-9 | new M-12 | red | "the line: expected 'Last click: no drawn…' to be '[P6 placeholder] Last click: id 1 @ (…'"; "feature: expected null to be 'id 1 @ (0.000, 0.000)'"; "rows: expected +0 to be 1" |
| T-10 | M-13 | line, point | "geoarrow.linestring: the box asked: expected [ [ { …(4) } ] ] to deeply equal [ [ { …(4) } ] ]", same for point |
| T-10 | M-14 | polygon | "the box asked", all three kinds |
| T-11 | M-15 | red | "the answer with no candidate session: expected true to be false" |
| P-1 | never set | first tap | "the tap before the frame: expected { kind: 'nothing' } to deeply equal { kind: 'nothing-not-loaded' }" |
| P-1 | never taken back | last tap | "the tap after the frame: expected { kind: 'nothing-not-loaded' } to deeply equal { kind: 'nothing' }" |
| P-2 | no camera: false | not called | "what the canvas asked: expected [] to deeply equal [ [ null ] ]"; "the result emitted" too |
| P-3 | false for null | new line | R |
| P-4 | absent means true | nothing | "the result emitted: expected [ [ { kind: 'nothing' } ] ] to deeply equal [ [ { kind: 'nothing-not-loaded' } ] ]" |
| P-5 | four, singly | own line | "expected true to be false", each alone, at "the unplaced rows cut by the render budget", "…failed", "…over their limit", "a row of the unplaced answer lost" |
| P-6 | M-6 | old line | W |
| P-7 | new kind clears | red | at "Select", "with a pin", "Navigate": "the inspected feature: expected [ { action: 'inspect.set', …(1) } ] to deeply equal []", "the row recorded: expected 'feature.inspect' to be null" |
| P-8 | dataset not compared | true | "the answer to the earlier dataset's canvas: expected true to be false" |
| P-9 | new M-12 | asked | "asked after a feature and after a refusal: expected [ [ 5, 6 ], [ 5, 6 ] ] to deeply equal []"; "the results of a feature and of a refusal: expected [ 'nothing-not-loaded', …(1) ] to deeply equal [ 'feature', 'below-pick-resolution' ]" |
| P-10 (i) | need not be on map | red | "a tile with no entry", and also (ii)'s and (iv)'s lines |
| P-10 (ii) | on map counts | red | "a tile that ended and is marked partial" alone |
| P-10 (iii) | unavailable passes | red | "the unplaced rows unavailable" alone |
| P-10 (iv) | limit out, not partial | red | "a first look at its limit, over ground with no tile" alone; each half alone is green |

At the base: green T-1, T-9, P-3 (the pins). T-2 to T-8 and P-6 read W. T-10, P-1, P-2, P-4, P-9 are red by assertion. T-11, P-5, P-7, P-8, P-10 are red by TypeError, which proves nothing.

**Against the base** (added/removed): App.selection.test 5/0, App.tsx 2/0, App.viewShown.test 165/5, WorkingCanvas.tsx 29/5, wiring.test 58/1, clickPick.test 16/2, clickPick.ts 8/4, viewportBbox.ts 12/0, FeatureTab.tsx 3/0, clickEffect.test 15/0, clickEffect.ts 4/2, candidateArmSession.ts 26/2, unplacedRows.test 101/0. sha256 of the whole `git diff` cb1781e98910c796ecda5cfd6387b8ad49ec795d101e982e62da4d33a537247f.

**Where the form is wrong or silent**
1. Section 7's ceilings do not hold. Added plus removed, without blanks and comments: product code 70 against 60; unit tests 325 (368 with blanks and comments) against 320. Comments 37 of 45. The build would stop here unless they are raised.
2. New M-12, "ask for every result": asking for all but still replacing only `nothing` leaves T-9 green (P-9 red). T-9 turns only if every result is also replaced. Both tried.
3. Section 9 says the mark is not set for a batch leaving the map. `shouldScheduleTileRender` is also true for a batch that admits no row and evicts, so it is set. The other evictions (`clearTile`, `clearAllTiles`, the plan's) call `render()` at once. The first batch, which fits the map, sets no mark.
4. P-10 does not say how the look in (i) to (iii) falls short, and (iv) looks where (i) does. With the limit as the cause, (iv)'s change would turn all four red, so I used a look that ends failed. After it, the unplaced rows were not asked for until a move, which the test makes. (iv)'s two places are one `old` on the later line, which drops the limit and undoes the mark with `markTileComplete`.
5. 4.2's base column says red for P-5 and P-7; both are TypeErrors.
6. FeatureTab's head comment reads "the twelve unmarked" strings as the human's yes. The new unmarked line is the advisor's ruling; the form does not say what the comment becomes. Unchanged.

**How the tests assert.** App tests use three named `expect.soft`, so one red shows all that differ and the second looks of T-5 and T-7 are read. Other tests have named assertions; T-11 and P-8 call the prop and read no line.

**Surprise and fault.** One whole run of the unplaced-rows file wrote a 1.9 MB log, over the 1 MB bound. I deleted it and reran with `--silent`. It had one red, my own P-10 setup (item 4), fixed before the commit.

**Not established.** The two suites and untouched test files on this head; anything in the app's window; the gaps of 2.3; the mark for an eviction-only batch (no test). Each reading was taken once. Documents and the e2e suite are not in the sketch.

New sketch file D:/wt-data/sketch-click-0101/r3/sketch.json: 21 tests, 32 changes, each `old` once.

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
