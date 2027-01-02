# A CLICK THAT FINDS NOTHING SAYS SO ONLY WHERE THE PLACE IS WHOLE: FULL PREREGISTRATION

**A sketch of this change stood before this form, with its tests. No line of the build did.**

- **Path when filed:** governance/forms/frontends/A-CLICK-THAT-FINDS-NOTHING-WHILE-THE-VIEW-FILLS-FULL-PREREGISTRATION.md
- **Node:** `a-click-that-finds-nothing-while-the-view-is-still-filling-says-no-feature-there`. Grade S3, full form. Not built beside another piece on the status path. At the dispatch the custodian writes here which pieces are open on that path, or that there is none.
- **Drafted by:** the architect. Another architect and a reviewer gate the form and the build.
- **Authority:** ADV-2026-12-30-38 items 1 and 2; ADV-2026-12-31-07 items 4 and 7; ADV-2026-12-31-45; ADV-2027-01-01-71 item 4; ADV-2027-01-01-93 items 1 to 6; ADV-2027-01-01-97; ADV-2027-01-01-98.
- **Read at:** main 4799a5dfd1d3620cb03f10d29c1a136ee3220922; for the corrections of 2.4, 4.1, 7, 8 and 9, main b3abb2063cb7c2e7201fff3d9c847973191ae99b. By the custodian's count only two lines of limitation 136 changed between them in code and public documents.
- Committed before any code of the build. Changed only by amendments at the end.
- Paths without a folder are under `frontends/shell/src`. "The session" is `residency/candidateArmSession.ts`. "The canvas" is `canvas/WorkingCanvas.tsx`.

## 0. Disclosure

The sketch's base is the first commit above. In its first two runs its diff had the sha256 ad03f1a33d3995426812028f68892e9cebb3ac7b820cf5c53a3c74a54b47f9a3. In the third its head is ed56e93aed1bcf61e7711facaeb6d6145d701b86 and its diff has the sha256 cb1781e98910c796ecda5cfd6387b8ad49ec795d101e982e62da4d33a537247f. It is thrown away. The build's worker is not given it; this form holds what the build needs. Section 4 says what was seen with it, in three runs: the first; a second of the unchanged sketch before the gates; a third after them, of the design as it stands here. The author ran nothing.

**The form gates.** The architect: PASS WITH NOTES, eleven findings, none blocking; it ran nothing. The reviewer: FAIL, nine findings, one of them blocking and wording alone. Limitation 130's words in section 8 were untrue for a file whose first load brings every row; T-7 had shown it. That finding closes by the words ruled in ADV-2027-01-01-98 item 2, and the reviewer reads the corrected form again with a verdict (ADV-2027-01-01-97 item 1). The reviewer also ran some tests by hand (4.2). The answers to both gates were read at main ca543d04692d5a6a6eb4674b8301d42a321ef7db.

**The facts are read again at the real base before the build.** A fact that has changed is an amendment before code.

**The defect.** `resolveClickPick` (`canvas/clickPick.ts`) picks among what is drawn. It gives `nothing` for no candidate, for one that resolves to no row, and for a row with no bounds. `clickEffect` (`feature/clickEffect.ts`) then clears an inspected feature in Navigate if it is not pinned, and gives the row `feature.inspect`. `lastClickLine` (`feature/FeatureTab.tsx`) says "Last click: no feature there." None of them asks whether the place is loaded. Limitation 130 says so.

## 1. What may and may not be claimed

**May:** the app says "no feature there", and clears the inspected feature for it, only where the session knows that everything of the file at that place, under the filter in force, is on the map.

**May not:**
- that a feature is there when the new line shows; nobody knows;
- that waiting helps;
- anything about a feature whose stored box does not enclose it (limitation 90), or a row that could not be read (limitation 127);
- anything about the moment between deck being given layers and its next frame (2.3);
- anything about speed, screen readers, macOS or Linux.

## 2. The facts and the decisions

### 2.1 Whose words today's line is

The line has no placeholder mark. The comment at the top of `feature/FeatureTab.tsx` counts it among the strings that the human said yes to as they stand (ADV-2026-12-06-06 item 3, ADV-2026-12-06-10 item 1). **Its words do not change. When it shows does:** it no longer shows where the place is not known to be whole. So the human answers before the merge (section 7).

### 2.2 What "whole" means

A place is the box that a click looks at (2.5). It is **whole** if one of two things holds:

1. **The first look held every row** under the filter in force, and they are still on the map. That is today's last part of `shownViewIsPlanned`: `lookDeliveredAll`, and either the look's own entry is complete or the look had no row.
2. **There is a tile frame, and** every tile of the place is whole (`isTileWhole`) and has no stream queued, being made or open (`manager.isTileTracked`), **and** the unplaced rows are answered, without `more`, and none of them is lost (`unplacedRowLost`).

Everything else is "not known".

| Case | Answer | Why no wrong "no feature there" is left |
|---|---|---|
| Tile's mark alone | Not enough | `isTileComplete` is true from the first uncut batch (ADV-2026-12-30-38 item 2) |
| Stream still open | Not known | `isTileTracked` is asked per tile |
| Stream ended short: failed, refused, stopped | Not known | `tilesEndedShort`, read by `isTileWhole` |
| Tile ended with no rows | Whole | `markTileResidentEmpty` makes an entry that is not partial |
| Tile let go for room | Not known | It has no entry |
| Tile cut by the budget, or a row lost with its owner | Not known | `isTilePartial` is true for both |
| Unplaced rows due, running, cut or failed | Not known | One of them may lie there |
| The same, past their limit (`more`) | Not known | Some were never read |
| No usable box column | Only by 1 | State `unavailable`; tiles are refused as well |
| First look running, cut or at its limit | Not by 1 | `lookDeliveredAll` is set only at a completed end below the limit, with no row let go |
| A filter being replaced | Not known | `reissueUnrestricted` resets the look, tiles and unplaced rows in the same turn |
| A filter refused twice (limitation 126) | Not known | The map was emptied and nothing was delivered |
| Cancel | Not known for what it stopped | `relinquishFill` marks open tiles as ended short and sets running unplaced rows back to `due` |
| The dataset's session has ended | Not asked | `clickEffect` answers the end first, as today |
| Session stopped, or another dataset | Not known | App drops its reference in the same cleanup and compares the dataset |
| Cover of the place past the tile bound | Not known | The cover's `kind` is then not `complete`. A guard; no test reaches it |

`isBoxWhole` is not used. It is true for ground that a plan has only asked for, and true with no frame.

**Left, and named in the function's comment:** limitation 90; a click on a polygon's outline outside its fill, or on a line's casing beyond the reach, which are drawn and cannot be picked, as today; and rows that could not be read. Those have no known place, and the status bar counts them (`unread`), save a row with no geometry, one too short to read and an empty point, which are left out without a count (limitation 127). They do not stop "whole".

### 2.3 Rows that arrived and are not drawn

`pushTileBatch` takes the rows in at once and asks for a drawing in the next frame (`coalescedRenderRef`). So a tile can be whole while its last rows are not in the layers.

**Cured in the canvas:** a mark is set where `pushTileBatch` asks for that drawing, and taken back in `render()` once deck has the layers. While it stands, no place is known to be whole. The pending frame itself is not asked, because a highlight or a style also waits for one and adds no row.

**What may stay:** the canvas's comment in `capturePixels` says that deck 9.3.9 updates layers in its own frame loop. A click between `render()` and that frame may still miss a row. By deck's source `pickObject` does miss it: it reads the layers of deck's last frame. No run shows it. There is a second gap: when a batch leaves the map, a feature can stay on the screen until the next drawing while the pick no longer finds it. A batch leaves in two ways. A new batch makes room for itself in `pushTileBatch`: `shouldScheduleTileRender` is true for any tile let go, also when no row is taken in, so the mark is set. Or `clearTile`, `clearAllTiles` or a plan (`applyTileViewportContext`) lets it go: each calls `render()` at once and sets no mark, and there the residency answers "not known", since the tile's entry is gone or a tile has lost rows. Either way a click in that gap gives the new line and keeps the inspected feature; only "no drawn feature was found there" can be untrue to what is still on the screen. A user cannot aim at either. Both are written in the source comment.

### 2.4 The opposite error: the new line where everything is there

| Case | What the line says | True? | Cost of better |
|---|---|---|---|
| No rows and no camera yet, or a filter that matches nothing | The old line | Yes | Cured: with no camera the canvas asks with no place, and the session answers by 1 alone |
| Unplaced rows cut, failed or not asked yet | The new line | Yes: the session does not know | Knowing would need a request; none is added |
| Loaded data, anywhere on the map, that is not drawn yet | The new line at every place until the next drawing | Yes, it says "may" | Telling which places the undrawn rows touch would mean keeping their boxes |
| First fill of a large file | The new line until the tiles and the unplaced rows are in | Yes, it says "may" | Telling where an unplaced row lies needs the row |
| A later pan to loaded ground | The old line, unless a row that the unplaced answer counts on was let go for room; then the new line until that request has run again | Yes | None: `answered` stays over pans otherwise |
| Points or lines, a click nearer to the map's edge than the reach | The new line, if the place enters a tile that was not asked for; also under "Showing all features in view." | Yes: a symbol from there can reach into the view | None needed |
| No usable box column, 10,000 rows or more | The new line everywhere, unless a filter leaves fewer than 10,000 rows | Yes: rows are not loaded | For the line: a first look with no row limit would need no change in the engine, but it serves only a file that fits the render budget and changes what is fetched, so it is a piece of its own; above the budget, none seen without the engine |

**What it costs the user:** in these cases a click on nothing does not clear the inspected feature. Product code sends `inspect.set` only from `clickEffect` and from `endViewGeneration` (`workspace/viewTransitions.ts`), the end of a view's generation. Inspecting another feature still replaces it, unless one is pinned.

**The file with no usable box column and 10,000 rows or more** (ADV-2027-01-01-93 item 3):
- **When the old line still comes:** only while a filter is in force that leaves fewer than 10,000 rows, once its first look has ended with every row on the map. `applyFilter` asks with no area, also after a pan, so `lookDeliveredAll` is then set. Without such a filter it never comes.
- **How the inspected feature is cleared there:** by a click on nothing under such a filter, in Navigate and not pinned; by any open that goes through, of another file, the same file or a project, or by a Recover that opens data (`admit` in `workspace/workspaceState.ts`), which also ends the filter, the selection and Colour by; and when the session ends because the file changed or can no longer be watched (`endGeneration`). Unpin, Clear selection, a filter change, a pan and a zoom do not clear it.
- **Our own sample files:** none is such a file. The fixture writer adds the box column unless told not to (`FixtureSpec`). The walkthrough's files without one hold at most ten rows, and no file in the corpus manifest holds more than 1,375. Two kernel test files, `publish.rs` and `permission_boundary.rs`, write a `huge.parquet` of this kind for a refusal; the app does not open it. R2 makes the first one for the app.
- **Alike by another cause:** `unplaced-share.parquet` has the column, but all its 100,000 boxes are broken. Its unplaced rows pass their limit, so the new line stays there too.

### 2.5 How far the click looks

`pickCandidateAt` calls `pickObject` at the pixel, with a radius for lines only (`pickingRadiusFor`, 4).

| Kind | What can be picked (`canvas/buildLayers.ts`) | Reach on each side, CSS pixels |
|---|---|---|
| Polygon | The fill. The outline is not pickable | 0 |
| Line | The line, 2 wide. The casing is not pickable | 4 + 1 |
| Point | The dot, radius 4, with its stroke | 4 + half the outline width |

The place is the clicked pixel, widened by the reach. It is laid off the box of the camera the canvas last wrote (`computeAuthoritativeViewportBbox`). deck's unprojected coordinate is not read (ADR-010, rule 1). A feature drawn inside the place has a stored box that meets it, save for limitation 90, so one of the place's tiles asks for it. deck's real reach is shown only in the window (R4).

### 2.6 The arm with no session

It knows nothing of places. It answers "not known", so a click on nothing there gives the new line and clears nothing. This takes the clear away in that arm. Only `setResidencyArm`, a hook of instrumented builds, reaches it; the shipped default is the other arm (`residency/residencyArm.ts`). No e2e suite but `selection.mjs` reads the last-click line, and that one does not click on nothing.

### 2.7 The callback

In `createTapHandler` it is **required**: a caller that leaves it out does not compile. The canvas's prop `isPlaceWhole` is optional, as its neighbours are, but **absent means "not known"**. So a lost wire shows the new line everywhere, and T-1 turns red. Making the prop required would change eleven more test files and protect no more.

### 2.8 The record

`handleClickPick` records only the action's name, not the place or the result. Today the row `feature.inspect` stands for a clear. In the new case nothing is cleared, so a row would be untrue. A recording loses no change of state. It gains nothing either: the click leaves no trace, as today in Select, with a pin or below the pick resolution. This is view state (ADR-006); no command is sent, so the command log is the same.

### 2.9 What each case shows

| Case | Today | After, place not known to be whole |
|---|---|---|
| Navigate, feature inspected | Old line, cleared, one row | New line, kept, no row |
| Navigate, pinned | Old line, kept | New line, kept |
| Select | Old line, nothing changes | New line, nothing changes |
| Inspector closed | Nothing is seen | The same; pull request 477 is for that |
| Session ended | The text of the end | The same |
| Below the pick resolution | The refusal, if something was picked | The same |
| Screen reader | The line is a paragraph with no role; what is spoken is not shown | The same |

The line speaks of the last click and is not written again when the place fills later, as today.

**The human's three rules.** No operation is added, so none has records to name. Scrolling changes nothing here. No tool is opened, and nothing moves the map.

## 3. The change

**`residency/candidateArmSession.ts`**
- `lookHoldsEveryRow()`: the last part of `shownViewIsPlanned` on its own. `shownViewIsPlanned` calls it and answers as before.
- `isPlaceWhole(place: AuthoritativeBbox | null): boolean`, on the session's interface: 2.2. With `null` only part 1 counts. Tiles by `tileCoverForBbox(frame, manager.activeLevel, place)`. Its comment says that `isBoxWhole` is not the one to ask for a click. The comment of `isBoxWhole` says that it is true for ground only planned and with no frame, and that a click must ask `isPlaceWhole`.

**`canvas/viewportBbox.ts`**
- `computeAuthoritativePixelBbox(input, x, y, reachPx)`. With `p` = 2 to the power of minus zoom, and the shown box: xmin = shown.xmin + (x − reach)·p; xmax = shown.xmin + (x + 1 + reach)·p; ymin = shown.ymax − (y + 1 + reach)·p; ymax = shown.ymax − (y − reach)·p.

**`canvas/clickPick.ts`**
- `ClickPick` gets `{ kind: "nothing-not-loaded" }`. `resolveClickPick` does not change.
- `createTapHandler` gets a required fourth parameter `isPlaceWholeAt(x, y)`. It is asked only when the pick gave `nothing`. If the answer is false, the new kind is emitted.

**`canvas/WorkingCanvas.tsx`**
- The prop `isPlaceWhole?: (place: AuthoritativeBbox | null) => boolean`, held in a ref like its neighbours.
- The mark of 2.3.
- The function for `createTapHandler`: false while the mark stands; else the prop's answer for the place, or for `null` with no camera or no size; false with no prop.

**`App.tsx`:** passes `isPlaceWhole`. It is the session's answer if the dataset is the admitted one and there is a session, else false.

**`feature/clickEffect.ts`:** the new kind returns with no transition and no row, next to `below-pick-resolution`. Its comment gets one line.

**`feature/FeatureTab.tsx`:** one case, ruled in ADV-2027-01-01-98 item 1: "Last click: no drawn feature was found there. The map may not have shown everything at that place." It is built without the mark `[P6 placeholder]`. What the file's head comment then says stands in section 8.

| Clause | Checked at the code |
|---|---|
| No drawn feature was found there | The pick reads only drawn layers and gave nothing |
| The map may not have shown everything at that place | Said only where `isPlaceWhole` is false or the mark stands. True while loading, settled incomplete, after a failure or a stop, on new ground, and for rows not drawn yet |

It names no cause and does not say that waiting helps. One sentence pair serves every case, because the session's answer does not tell them apart.

**No change** in the engine, the kernel, the protocol, or in how anything is fetched. **Portability:** no code that depends on the system.

## 4. Tests

### 4.1 Seen with the sketch

The script ran each test at the base, at the sketch and under its change. All eleven were green at the sketch. Both suites were green: 830 and 239 tests. T-1 to T-9 are in `App.viewShown.test.tsx`, T-10 in `canvas/WorkingCanvas.wiring.test.tsx`, T-11 in `App.selection.test.tsx`.

| # | Name | Base, seen | Change, seen red |
|---|---|---|---|
| T-1 | `empty click, whole ground: it says no feature there, clears the inspected feature and records a row` | green | M-1: unplaced rows must *not* be answered |
| T-2 | `empty click, tile stream still open: the tile reads complete from its first batch and the place is still not whole` | red | M-2: `isTileTracked` not asked |
| T-3 | `empty click, ground panned to and not asked for: the inspected feature stays and no row is recorded` | red | M-3: a tile need not be on the map. M-4: the new kind clears and records. M-5: the new line reads as the old |
| T-4 | `empty click, tile stream ended short after a batch: the place is not whole` | red | M-6: the canvas's mark in place of `isTileWhole` |
| T-5 | `empty click, one tile in and its neighbour open: only the tile that is in answers no feature there` | red | M-7: no tile at all may be tracked |
| T-6 | `empty click, tile in before the rows no view can place were asked: the place is not whole` | red | M-8: unplaced rows not waited for |
| T-7 | `empty click, first look: not whole while it runs, whole once it has ended with every row` | red | M-9: no frame means whole. M-10: the look is not asked |
| T-8 | `empty click, a filter's data being replaced: a first look that held every row no longer counts` | red | M-11: the reissue keeps `lookDeliveredAll` |
| T-9 | `click on a feature while the view is filling: it is inspected and the line names it` | green | M-12: see below |
| T-10 | `a tap on nothing asks about the tapped pixel's box, widened for a line or a point symbol` | red: never asked | M-13: no widening, fails at the line and the point file. M-14: y laid off the bottom, fails at all three kinds |
| T-11 | `empty click, the arm with no candidate session: no place is known to be whole` | red by a TypeError, the prop is absent: **proves nothing** | M-15: no session means whole; `expected true to be false` |

**What the reasons show.** Before the gates the unchanged sketch was run again: T-1 to T-8 at the base and under M-1 to M-11, each once. The three members were read from vitest's printed difference. At the base T-1 is green and T-2 to T-8 are red. All eleven changes are red, none for another reason than the one meant. M-4 leaves the line and turns the inspected feature and the rows. M-5 turns the line alone. M-3 and the others turn all three; M-1, M-7 and M-10 do so the other way, with the new line where the old one was expected.

**What they still do not show.** At the base T-2 to T-8 read alike: those reds show that nobody asks about the place, not which case was at work. The second looks of T-5 and T-7, T-9 to T-11 and M-12 to M-15 were not seen in that run; the third run showed them. So the build still asserts the line, the inspected feature and the number of rows one by one, each with a name, and its report gives the message of each red.

**The third run** was of the sketch brought to this form's design, with the ruled line. All 21 tests of 4.1 and 4.2 were green at it, and all 32 changes were red for the reason meant, each read once. Both suites were green, 837 and 242 tests, and `tsc` gave no error. The App tests use three named `expect.soft`, so one red shows all that differs.

**At the base:** T-1, T-9 and P-3 are green. T-2 to T-8 and P-6 are red and read alike: nobody asks about the place. T-10, P-1, P-2, P-4 and P-9 are red by an assertion: the question or the new kind is missing. T-11, P-5, P-7, P-8 and P-10 are red by a TypeError, which proves nothing; their proof is their changes. No test holds that a batch which only lets others go sets the mark (2.3).

**What no longer holds.** M-12 changed `resolveClickPick`, which this design leaves alone. The new M-12: in `createTapHandler` ask for every result and, where the place is not whole, replace every result by the new kind. T-9 was seen red under it. Where every result is asked for and only `nothing` is replaced, T-9 stays green and P-9 alone is red. T-3's words become the ruled ones. Every change is made again at the build; the sheet is no proof of the build.

**How the rig works.** `App.viewShown.test.tsx` runs the real App, canvas and session over a mocked deck and mocked streams. Its lowered look limit of 2 becomes a getter, so that T-7, T-8, P-3 and P-8 can raise it to 10. A test inspects a feature, then sends deck's `onClick` with a pixel and nothing under it.

### 4.2 Added here

**Seen once by hand, in the form gate:** the reviewer wrote P-1 to P-4, P-9 and the new M-12 and undid them. Each was red under its change for the reason in its row, P-1 under its first change. A mark that is never taken back left all 18 tests then in `App.viewShown` green. **All ten were seen in the third run** (4.1), P-1 under both its changes. All of them are made again at the build.

| # | File | Name | Base | Change, and the failure, seen |
|---|---|---|---|---|
| P-1 | wiring | `a tap on nothing while rows that arrived are not drawn yet is not known to be whole, and is once they are` | red | The mark is never set: the first tap gives `nothing`. A second change: the mark is never taken back: the last tap gives the new kind |
| P-2 | wiring | `a tap on nothing with no camera asks with no place` | red | Answer false with no camera: the prop is not called |
| P-3 | `App.viewShown` | `empty click, a file with no rows and no camera: it says no feature there` | green | The session answers false for `null`: the new line |
| P-4 | wiring | `a tap on nothing in a canvas given no isPlaceWhole is not known to be whole` | red | Absent means true: `nothing` |
| P-5 | `residency/candidateArmSession.unplacedRows` | `a place is not whole while the unplaced rows are cut, failed, over their limit or lost` | red by a TypeError, **proves nothing** | One change per condition: `cut-by-budget` passes; `failed` passes; `more` not asked; `unplacedRowLost` not asked. Each fails at its own named line |
| P-6 | `App.viewShown` | `empty click, a tile stopped by Cancel after a batch: the place is not whole` | red | M-6 again: the old line |
| P-7 | `feature/clickEffect` | `nothing found where the place is not whole changes nothing in Select, with a pin and in Navigate` | red by a TypeError, **proves nothing** | The new kind clears: a transition where none was expected |
| P-8 | `App.viewShown` | `a canvas of an earlier dataset gets no answer from the session of the next` | red: absent prop, **proves nothing** | The dataset is not compared: true |
| P-9 | `canvas/clickPick` | `only a pick that gave nothing asks whether the place is whole` | red: never asked; `tsc` refuses it as well | The new M-12: asked for a feature. Red already where the change only asks |
| P-10 | `residency/candidateArmSession.unplacedRows` | `a place is not whole over a tile not on the map or marked partial, with the unplaced rows unavailable, or after a first look at its limit` | red: no such function, **proves nothing** | One change per assertion, below |

P-2 and P-4 are also red at the base only because the prop is unknown there. Their proof is their change. T-10's mock must accept `null`, or `tsc` refuses it.

**P-10** has four assertions, each with a name, and one change for each, made in turn. In (i) to (iii) the first look ends as failed after a batch, and not by its limit: with the limit as the cause, the change of (iv) would turn all four red. A move follows, since without one the unplaced rows are not asked for.
- (i) A tile with no entry, unplaced rows answered. Change: `isPlaceWhole` asks only `tilesEndedShort`, not the canvas. It turns (ii) and (iv) red as well.
- (ii) A tile that ended and then got the canvas's `markTilePartial`. Change: it asks whether the tile is on the map, not whether it is complete.
- (iii) Whole tiles, and the unplaced request refused with `engine.no_covering_bbox`. Change: `unavailable` passes as answered.
- (iv) A first look that reached its limit, over ground with no tile. Change, in the one line that sets `lookDeliveredAll`: the limit goes out of it, and `markTileComplete` takes the partial mark of the look's entry back. One of the two alone turns nothing red; both halves were tried.

All four were built in that rig.

**Old tests that change,** and why: "a tap on nothing emits nothing-kind" (wiring) is given a prop that answers true, since absent no longer means whole; the two `createTapHandler` calls in `canvas/clickPick.test.ts` get the fourth argument. No old expectation changes.

## 5. Predictions, and what would disprove them

- Every other test stays green, `noCoordinateLeak.test.ts` and the move tests of the complete sentence among them.
- No request is added, lost or moved.

**Disproved if:** the old line stands for a place with a tile not loaded, still loading or cut, while the first look did not hold every row; the new line stands at rest under "Showing all features in view." at a place that, with the reach of 2.5, lies whole inside the view shown; an inspected feature is cleared under the new line; a click on a feature changes in any way.

## 6. Evidence in the app's window

jsdom has no real pick, no real fill and no real pixel. One new suite, `e2e/a-click-that-finds-nothing.mjs`, with `--at base|head`. It starts the app as `complete-sentence-on-a-move.mjs` does and shows the Feature tab. At the fit a parcel is below the 9 px rule (`isBelowPickResolution`), and a click inspects nothing. So for R1 to R3 it zooms in until the hover names a feature, again after the filter of R2, and then waits for rest. It finds a feature and an empty pixel by the hover's own answer, the empty pixel farther from the map's edge than the reach. "The loads have ended" means: the `settle` of that other suite, and no Cancel button in the Filter section. It reads `.feature-last-click` and `.feature-id`.

| Step | File | Base | Head |
|---|---|---|---|
| R1: at rest under the complete sentence, inspect, then click an empty pixel | `100k-happy-path.parquet` | Old line, cleared | The same |
| R2: the same, once the loads have ended; the complete sentence never comes there | A file of 12,000 polygons with no box column, made by `cargo run -p spatial-engine --features fixture --example make-fixture -- --out <path> --features 12000 --no-covering` | Old line, cleared | New line, kept |
| R2, second half: apply the filter `id < 5000`, which leaves 5,000 rows, wait until the loads have ended and not for the complete sentence, inspect, then click an empty pixel | As R2 | Old line, cleared | The same |
| R3: inspect, drag on until the view is past what the fitted view loaded, let go, click there at once. Up to five tries; a try counts only if a batch of a tile arrives after the line has changed | As R1 | Old line, cleared | New line, kept |
| R3, second way: inspect, drag on in the same way, press Cancel while tiles load, then at rest click ground with no parcel. Up to five tries; a try counts only if the status bar says that filling stopped and the hover finds no parcel within one parcel's width of the pixel | As R1 | Old line, cleared | New line, kept |
| R4: at rest, on each of the four sides, clicks at growing distance from a lone line and a lone point | `line-l1.parquet`, `point-p1.parquet` | The largest distance that still finds it, printed | On each of the four sides, no click finds the feature when the feature lies outside the box of section 3 |

R2 does not depend on timing. deck waits before it delivers a click, so R3 may find no counting try. Then R3 is "not shown", and the report says so.

**What each proves.** R1: the wire, and the old line on whole ground. R2: only that a place not known to be whole gives the new line and keeps the feature; nothing about a fill. R3: the filling map. Its second way: ground left unloaded by a stopped fill, at rest; not a running fill. R4: how far deck's pick reaches, with no stroke and at the pixel ratio of the run. If the first way of R3 finds no counting try, the running fill rests on T-2 to T-7 alone.
 R1, R2 or R4 without its feature or its empty pixel is VOID and is run again once.

**Runs:** the suite once at the base and once at the head; `selection.mjs` once at the head. Three runs. The gap of 2.3 cannot be forced in the window and is not claimed.

**Walkthrough row AV1** (`MANUAL-WALKTHROUGH.md`, a new Part, its log blank), ruled in ADV-2027-01-01-98 item 3: "Open `100k-happy-path.parquet` and zoom in until the readout under the pointer names a parcel. With Navigate, click a parcel. Drag the map downwards again and again without waiting, until it shows ground where no parcel is drawn yet, and click there at once. **Watch:** the Feature tab keeps the parcel and says that the map may not have shown everything. If it says "no feature there", that ground had loaded first: click a parcel and try further on. Wait for "Showing all features in view." and click an empty place: the parcel goes."

## 7. Ceiling, stops and the human

The sketch in its third run: 13 files, 465 lines, 97 of them outside tests. By kind: 70 of product code, 37 of comments, 325 of unit tests, 33 blank. It holds no suite and no document.

**Ceiling: 18 files and 850 lines,** added plus removed, this form and its plan lines not counted. At most 80 lines of product code, 85 of comments, 350 of unit tests, 40 blank lines beside these, 265 of the suite and its README entry, 30 of documents. The first four figures are those of the third run with some room: 10 lines for product code, 48 for comments (the head of `FeatureTab.tsx`, and the reds that the build records beside its tests), 25 for unit tests, 7 blank. Blank lines had no figure before. The suite was raised by 60 after the form gates, since the one it follows has 190 lines and this one also opens four files, zooms, stops a fill and clicks on four sides. Expected files: the seven of section 3, the six test files of section 4, the suite, `e2e/README.md`, `KNOWN-LIMITATIONS.md`, `MANUAL-WALKTHROUGH.md`.

**The worker stops and reports if:** a fact of section 2 is otherwise at the real base; an old expectation would have to change; a test of section 4 is not red under its change, or red for another reason; a request would be needed; R1 or R2 fails, or is VOID twice; a counting try of R3, in either way, gives the old line or clears; R4 finds a larger reach; a ceiling is near; any hook or check refuses.

**The human, before the merge:** (1) a yes that the sentence "Last click: no feature there." shows only where the place is known to be whole, and that elsewhere the click keeps the inspected feature; (2) the sight of the new line, whole, as it stands in section 3, in one picture of R2. The text to the human is the advisor's, written once the reviewer's second read has passed, and it says each point of the list at the end of section 8. The build does not wait for the human's word; the merge does. Neither waits for pull requests 469 and 477 (section 9).

## 8. Words that become untrue

**Limitation 130.** Its whole bold sentence becomes untrue on `main`, and so does its advice to click again. The item stays, with new words. Ruled in ADV-2027-01-01-98 item 2, once the second read has found every clause true:

"130. **Where the app does not know that it has loaded everything at a place, a click there that finds nothing does not clear the inspected feature.** On `main`, the Feature tab then says *"Last click: no drawn feature was found there. The map may not have shown everything at that place."*. Where the first load under the filter in use brings every row, which needs fewer than 10,000 of them, and the map keeps them all, this is so only until that load has ended. Otherwise it is so at a place that is not loaded, is being loaded, or whose loading was cut, stopped or failed. It is then also so at every place while the request for the features with a missing or broken bounding box has not ended, or where that request was cut, stopped, failed or reached its limit (item 127), and, after one of those features was let go to make room, until the request has run again. In every file it can also be so at any place for a moment, while loaded data is not drawn yet. In a file with 10,000 rows or more and no usable box column it is so at every place, unless a filter that leaves fewer than 10,000 rows is applied and all of them are on the map. Opening a file or a project also clears the inspected feature. With the Navigate tool, a click on another feature still replaces the inspected one, unless it is pinned. Where the tab says *"Last click: no feature there."*, a feature whose stored bounding box does not enclose it (item 90), or one that could not be read (item 127), can still lie there."

| Clause | At the code |
|---|---|
| The first load brings every row, until it has ended | `lookDeliveredAll`, set only at that load's end, below `UNTILED_FIRST_LOOK_ROW_LIMIT` |
| The map keeps them all | `lookHoldsEveryRow`: the look's entry is there and complete, or there was no row |
| Not loaded; being loaded; cut; stopped or failed | No entry; `isTileTracked`; the canvas's partial mark; `tilesEndedShort` |
| The request not ended, cut, failed | `unplaced.kind` |
| The request stopped; at its limit | `cancelUnplacedRows` takes it back to `due`; `more` |
| One of its features let go | `unplacedRowLost`; `askUnplacedRowsIfDue` asks again |
| Loaded data not drawn yet, in every file | The mark of 2.3: set in `pushTileBatch`, taken back in `render()`, asked before the session |
| 10,000 rows or more, no box column | `UNTILED_FIRST_LOOK_ROW_LIMIT`, `lookDeliveredAll`; if a filter leaves fewer, the look holds them all |
| Opening clears it | `admit` and `endViewGeneration`; the same file opened again has a new key |
| Another feature replaces it | `clickEffect`, its branches for the tool and the pin |
| What the old line can still miss | Tiles ask by the stored box; `unread` does not stop "whole" |

**Tried on three kinds of file, by reading:**
- The first load brings every row: the new line while it runs; the old line once it has ended and its last rows are drawn, also while tiles load, since a tile's batch then brings only rows that the map holds and sets no mark, and before the request is asked for (T-7).
- It does not: the old line at a place only once its tiles are whole and the request has ended with all it found on the map (T-1, T-2, T-6).
- No usable box column and 10,000 rows or more: the old line only under a filter as the text says; the reviewer saw this in the test rig.

Its comment is written anew: the ruling, the symbols of section 3, the two gaps of 2.3, the outline and the casing of 2.2, that after the end of the dataset's session the tab shows the text of that end and the click clears nothing, and that it replaces the sentence of ADV-2026-12-31-07 item 7.

**Item 94 keeps its text.** Its comment stays too: the new line is built without the mark (ADV-2027-01-01-98 item 1), so two marked lines begin "Last click", as now.

**Items 90, 126 and 127 keep their texts.** 90 is the one place a wrong "no feature there" can still come from a file's own box. 126: a click on the emptied map now gives the new line. 127: its limits are what part 2 of 2.2 reads.

**Comments:** the head of `canvas/clickPick.ts` (what `nothing` means), the prop `onClickPick`, the list in `feature/clickEffect.ts`; and the head of `feature/FeatureTab.tsx`. Its sentence on the twelve unmarked strings stays, and this follows it: "The unmarked line for `nothing-not-loaded` is not one of the twelve: its words are the advisor's (ADV-2027-01-01-98 item 1), not the human's, and the human's yes to the change is asked before the merge."

**What the text to the human must say:**
1. The old line comes only where the app knows that everything the file holds at that place, under the filter in use, is on the map.
2. The app cannot know of a feature whose box in the file does not enclose it, or of a row that could not be read. There the old line can still be wrong, as today. The old line can also come on the outer part of a polygon's outline or of a line's casing: they are drawn, and a click does not find them, as today.
3. With the old line, a click in Navigate clears the inspected feature unless it is pinned, as today. With the new line the feature stays.
4. The new line comes: where a place is not loaded or is being loaded; for a moment at any place, while loaded data is not drawn yet; after a change of the filter, until the first load has ended; where loading was cut for room, failed, or was stopped by Cancel.
5. In a file whose first load did not bring every row, it also comes at every place until the app has asked for the features whose box is missing or broken and has them all, even if there are none; and, when there are too many of them, for as long as the filter stays the same.
6. In a file with 10,000 rows or more and no usable box column it comes everywhere, except under a filter that leaves fewer than 10,000 rows, once they are all loaded. There the inspected feature goes by a click on nothing under such a filter, by an open, by a Recover that opens data, or when the session ends. None of our own sample files is of this kind; one test file, whose boxes are all broken, behaves like it.
7. Moving over loaded ground does not bring the new line, save for the moment of point 4, or where data was let go to make room. With points or lines, a click close to the map's edge can bring it, also under "Showing all features in view."
8. In Navigate, a click on another feature replaces the inspected one unless it is pinned.
9. In Select the same two lines come; nothing else changes there.
10. The new line does not say that a feature is there, or that waiting helps.

## 9. The two open pull requests

469 (several features under the pointer) rewrites the inside of `resolveClickPick` and hands the pixel on from `createTapHandler`. 477 (the click answered in the status bar) holds 469's changes and adds `clickAnswerOf`.

**Survives either one:** the session's part, the box, App's wire, the mark, and the step after the pick, since `createTapHandler` still gives `nothing` in one place.

**Worked out again if they are in first:** the reach of 2.5, from their own pick; the two unions and the early return in `clickEffect`; one case in `clickAnswerOf`. There 477's own sentence for nothing is true of the new kind too, so no new string is needed in the bar. Also 477's note of a gap between a batch leaving the map and the next drawing: a click in it gives the new line here (2.3). The mark stands where a new batch made the room; where a batch is let go without one, the residency answers "not known". An answer "several" at a place that is not whole may leave some out; that is theirs and not claimed here.

**If this piece is in first,** this is redone there:
- **469:** the required `isPlaceWholeAt` in its `createTapHandler`, beside the pixel it hands on, asked only for `nothing` and not for `several` or `too-many`; the new kind in both unions, its early return in `clickEffect` and its line in `lastClickLine`; the reach of 2.5, worked out from its own pick, `pickMultipleObjects`, and R4 run with it; the fourth argument in its tests; and the deck fakes of T-9, T-10 and P-1 to P-4, which answer `pickObject`, made to answer its own pick.
- **477:** the same, since it holds 469's changes, and one case in `clickAnswerOf`, with its own sentence for nothing. Its comment on a batch leaving the map is read again beside the mark of 2.3.

**Order** (ADV-2027-01-01-93 item 4): this piece does not wait for 469 and 477. Whichever of the three merges later takes main in and gets its reviewer's narrow read.

## 10. Posture

Nothing new is read, stored, sent or logged, and no file or permission is touched (docs/09). The data plane admits no new consumer, ticket or stream; the answer comes from what the session already holds (ADR-019, ADR-020). The page may call nothing it could not call before.

## 11. Gates

Both form gates; the advisor's ruling on the new line, limitation 130 and row AV1 (ADV-2027-01-01-98); the reviewer's second read, with a verdict; then the build; then both build gates.

**Asked at the form gate.** The architect: is there a cure without the engine for the file of 2.4? The reviewer: does each clause of the new line hold at the sketch, and does a sentence of the human's become untrue because rows that could not be read do not stop "whole" (2.2)?

**Blocked on sight:** a missing answer that reads as whole; "whole" that rests on the tile's mark alone; `isBoxWhole` used for a click; deck's unprojected coordinate read; a request, timer or wait added; the human's sentence reworded, or its new use merged without the human's yes; a prediction told as seen; a red accepted for another reason than the one meant; the new line promising that waiting helps.

## 12. Amendments

None yet. Append only.

### Amendment 1, 2027-01-02: the second read, the ruling and what is open beside the build (class 3, references; the point on the picture by the ruling)

- **The second read.** The reviewer read the corrected form again: PASS WITH NOTES, nothing blocking (`state/consults/gates/2027-01-01-a-click-that-finds-nothing-while-the-view-is-still-filling-form-gate-second-reviewer.md`). With it the FAIL of section 0 is closed. The pairs of that read and those of the author after the third run (`state/consults/2027-01-01-a-click-that-finds-nothing-while-the-view-is-still-filling-form-pairs-after-the-third-run-architect.md`) stand in the text above, by ADV-2027-01-02-04 (`state/directives/2027-01-02-advisor-ruling-adv-2027-01-02-04-the-form-on-the-click-that-finds-nothing-after-the-second-read-limitation-130.md`).
- **Beside the build.** At its dispatch no other piece is being built on the status path. Pull requests 469 and 477 change some of the same files and wait; section 9 says what each does again when it takes main in.
- **The human's sight of the new line.** Section 7 asks for it in one picture of R2 before the merge. By ADV-2027-01-02-04 item 6 the words are enough for the merge: the human sees the new line whole in the draft ADV-2027-01-02-06, and the merge waits for their yes to that draft. The picture is laid on the page of questions when the suite of the build has run, and does not hold the merge.
- **The base of the build** is the main that holds this form. The worker reads every fact of it there before the first line.
