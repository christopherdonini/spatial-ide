DRAFT READY. I recommend that the click asks the session whether the clicked place is known to be whole, in one step after the pick, and that every missing or unsure answer counts as "not known"; then the tab says so and nothing is cleared.

REPORT PATH: state/consults/2027-01-01-a-click-that-finds-nothing-while-the-view-is-still-filling-form-draft-architect.md

For the custodian (I ran nothing: Read, Grep and Glob only):
1. **Question A, the new line (advisor).** PROPOSED: "Last click: no drawn feature was found there. The map may not have shown everything at that place." Its first sentence is the one pull request 477 has for the status bar.
2. **Question B, the human, before the merge.** "Last click: no feature there." is a string the human has approved. Its words stay, but it shows in fewer cases, and there the click no longer clears. A yes is needed.
3. **Question C.** In a file with no usable box column and 10,000 rows or more, no place ever counts as whole. A click on nothing then never clears the inspected feature. I recommend accepting this and saying it in limitation 130.
4. **Question D, order.** I recommend 469, then 477, then this piece. Both are finished work and this one is not built, so only this one adapts. If the human has not answered when this form has passed, it can go first; section 9 says what 469 and 477 must then redo.
5. **Question E.** Rows that could not be read have no known place. I let them not stop "whole", since the status bar counts them. The stricter way costs the clear in the whole file.
6. **Other texts for the advisor:** limitation 130 (section 8) and walkthrough row AV1 (section 6).
7. **The sheet leaves open** which field differed in T-1 to T-8: every reason is only "expected { …(3) } to deeply equal { …(3) }". M-3, M-4 and M-5 fail with the same text.
8. **One run of the sketch, please, before the gates:** T-1 to T-8 at the base and under their changes, with the whole object difference printed.
9. **T-11's red at the base proves nothing.** It is a TypeError because the prop is absent. Only its change M-15 proves it.
10. **Where I leave the sketch:** the new kind is made in `createTapHandler` and not inside `resolveClickPick`; a missing callback means "not known" and not "whole"; no camera is passed on as "no place"; rows that arrived but are not drawn yet count as not known. M-12 no longer fits and is replaced.
11. **Could not check:** deck's source is not in the read tree, so whether `pickObject` sees layers in the frame they are handed over, and its exact reach, stay open. The places I would need are `@deck.gl/core` 9.3.9, `lib/deck.js`, `lib/layer-manager.js` and `lib/deck-picker.js`.
12. Not checked: whether `noCoordinateLeak.test.ts` was in the sketch's suites (the build runs it), and whether v0.2 has the same behaviour for limitation 130.
13. The comment of limitation 94 speaks of two marked "Last click" lines. It needs a third only if the new line is still marked at the merge.

# A CLICK THAT FINDS NOTHING SAYS SO ONLY WHERE THE PLACE IS WHOLE: FULL PREREGISTRATION

**A sketch of this change stood before this form, with its tests. No line of the build did.**

- **Path when filed:** governance/forms/frontends/A-CLICK-THAT-FINDS-NOTHING-WHILE-THE-VIEW-FILLS-FULL-PREREGISTRATION.md
- **Node:** `a-click-that-finds-nothing-while-the-view-is-still-filling-says-no-feature-there`. Grade S3, full form. Not built beside another piece on the status path.
- **Drafted by:** the architect. Another architect and a reviewer gate the form and the build.
- **Authority:** ADV-2026-12-30-38 items 1 and 2; ADV-2026-12-31-07 items 4 and 7; ADV-2026-12-31-45; ADV-2027-01-01-71 item 4.
- **Read at:** main 4799a5dfd1d3620cb03f10d29c1a136ee3220922.
- Committed before any code of the build. Changed only by amendments at the end.
- Paths without a folder are under `frontends/shell/src`. "The session" is `residency/candidateArmSession.ts`. "The canvas" is `canvas/WorkingCanvas.tsx`.

## 0. Disclosure

The sketch's base is the commit above. Its diff has the sha256 ad03f1a33d3995426812028f68892e9cebb3ac7b820cf5c53a3c74a54b47f9a3. It is thrown away. The build's worker is not given it; this form holds what the build needs. Section 4 says what was seen with it. For this draft nothing was run.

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

**Left, and named in the function's comment:** limitation 90; and rows that could not be read. Those have no known place, and the status bar counts them (`unread`). They do not stop "whole".

### 2.3 Rows that arrived and are not drawn

`pushTileBatch` takes the rows in at once and asks for a drawing in the next frame (`coalescedRenderRef`). So a tile can be whole while its last rows are not in the layers.

**Cured in the canvas:** a mark is set where `pushTileBatch` asks for that drawing, and taken back in `render()` once deck has the layers. While it stands, no place is known to be whole. The pending frame itself is not asked, because a highlight or a style also waits for one and adds no row.

**What may stay:** the canvas's comment in `capturePixels` says that deck 9.3.9 updates layers in its own frame loop. A click between `render()` and that frame may still miss a row. Whether `pickObject` does is not shown. A user cannot aim at one frame. It is written in the source comment.

### 2.4 The opposite error: the new line where everything is there

| Case | What the line says | True? | Cost of better |
|---|---|---|---|
| No rows and no camera yet, or a filter that matches nothing | The old line | Yes | Cured: with no camera the canvas asks with no place, and the session answers by 1 alone |
| Unplaced rows cut, failed or not asked yet | The new line | Yes: the session does not know | Knowing would need a request; none is added |
| First fill of a large file | The new line until the tiles and the unplaced rows are in | Yes, it says "may" | Telling where an unplaced row lies needs the row |
| A later pan to loaded ground | The old line | Yes | None: `answered` stays over pans |
| No usable box column, 10,000 rows or more | The new line everywhere, for good | Yes: rows are not loaded | None without a change in the engine |

**What it costs the user:** in these cases a click on nothing does not clear the inspected feature. Product code sends `inspect.set` only from `clickEffect` and from the end of a selection (`workspace/viewTransitions.ts`). Inspecting another feature still replaces it.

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
- `isPlaceWhole(place: AuthoritativeBbox | null): boolean`, on the session's interface: 2.2. With `null` only part 1 counts. Tiles by `tileCoverForBbox(frame, manager.activeLevel, place)`.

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

**`feature/FeatureTab.tsx`:** one case. **PROPOSED:** "Last click: no drawn feature was found there. The map may not have shown everything at that place." It keeps the mark `[P6 placeholder]` until it is ruled.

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
| T-10 | `a tap on nothing asks about the tapped pixel's box, widened for a line or a point symbol` | red: never asked | M-13: no widening, fails at the line file. M-14: y laid off the bottom, fails at the polygon file |
| T-11 | `empty click, the arm with no candidate session: no place is known to be whole` | red by a TypeError, the prop is absent: **proves nothing** | M-15: no session means whole; `expected true to be false` |

**What the reasons do not show.** In T-1 to T-8 each reason is that two objects of three members differ. Which member differed is not shown. So the build asserts the line, the inspected feature and the number of rows one by one, each with a name, and its report gives the message of each red.

**What no longer holds.** M-12 changed `resolveClickPick`, which this design leaves alone. The new M-12: in `createTapHandler` ask for every result and not only for `nothing`. T-9 is seen again under it. T-3's words become the ruled ones. Every change is made again at the build; the sheet is no proof of the build.

**How the rig works.** `App.viewShown.test.tsx` runs the real App, canvas and session over a mocked deck and mocked streams. Its lowered look limit of 2 becomes a getter, so that T-7, T-8, P-3 and P-8 can raise it to 10. A test inspects a feature, then sends deck's `onClick` with a pixel and nothing under it.

### 4.2 Added here: predictions, not seen

| # | File | Name | Base | Change, and the predicted failure |
|---|---|---|---|---|
| P-1 | wiring | `a tap on nothing while rows that arrived are not drawn yet is not known to be whole, and is once they are` | red | The mark is never set: the first tap gives `nothing` |
| P-2 | wiring | `a tap on nothing with no camera asks with no place` | red | Answer false with no camera: the prop is not called |
| P-3 | `App.viewShown` | `empty click, a file with no rows and no camera: it says no feature there` | green | The session answers false for `null`: the new line |
| P-4 | wiring | `a tap on nothing in a canvas given no isPlaceWhole is not known to be whole` | red | Absent means true: `nothing` |
| P-5 | `residency/candidateArmSession.unplacedRows` | `a place is not whole while the unplaced rows are cut, failed, over their limit or lost` | red | One change per condition: `cut-by-budget` passes; `failed` passes; `more` not asked; `unplacedRowLost` not asked. Each fails at its own named line |
| P-6 | `App.viewShown` | `empty click, a tile stopped by Cancel after a batch: the place is not whole` | red | M-6 again: the old line |
| P-7 | `feature/clickEffect` | `nothing found where the place is not whole changes nothing in Select, with a pin and in Navigate` | red | The new kind clears: a transition where none was expected |
| P-8 | `App.viewShown` | `a canvas of an earlier dataset gets no answer from the session of the next` | red: absent prop, **proves nothing** | The dataset is not compared: true |
| P-9 | `canvas/clickPick` | `only a pick that gave nothing asks whether the place is whole` | does not compile | The new M-12: asked for a feature |

P-2 and P-4 are also red at the base only because the prop is unknown there. Their proof is their change.

**Old tests that change,** and why: "a tap on nothing emits nothing-kind" (wiring) is given a prop that answers true, since absent no longer means whole; the two `createTapHandler` calls in `canvas/clickPick.test.ts` get the fourth argument. No old expectation changes.

## 5. Predictions, and what would disprove them

- Every other test stays green, `noCoordinateLeak.test.ts` and the move tests of the complete sentence among them.
- No request is added, lost or moved.

**Disproved if:** the old line stands for a place with a tile not loaded, still loading or cut; the new line stands at rest under "Showing all features in view."; an inspected feature is cleared under the new line; a click on a feature changes in any way.

## 6. Evidence in the app's window

jsdom has no real pick, no real fill and no real pixel. One new suite, `e2e/a-click-that-finds-nothing.mjs`, with `--at base|head`. It starts the app as `complete-sentence-on-a-move.mjs` does and shows the Feature tab. It finds a feature and an empty pixel by the hover's own answer. It reads `.feature-last-click` and `.feature-id`.

| Step | File | Base | Head |
|---|---|---|---|
| R1: at rest under the complete sentence, inspect, then click an empty pixel | `100k-happy-path.parquet` | Old line, cleared | The same |
| R2: the same at rest | A file of 12,000 polygons with no box column, by the engine's `make-fixture` with `--features 12000 --no-covering` | Old line, cleared | New line, kept |
| R3: inspect, drag onto new ground, let go, click there at once. Up to five tries; a try counts only if a batch of a tile arrives after the line has changed | As R1 | Old line, cleared | New line, kept |
| R4: at rest, clicks at growing distance from a lone line and a lone point | `line-l1.parquet`, `point-p1.parquet` | The largest distance that still finds it, printed | Not larger than the reach of 2.5 plus one pixel |

R2 does not depend on timing. deck waits before it delivers a click, so R3 may find no counting try. Then R3 is "not shown", and R2 carries the proof. R1, R2 or R4 without its feature or its empty pixel is VOID and is run again once.

**Runs:** the suite once at the base and once at the head; `selection.mjs` once at the head. Three runs. The gap of 2.3 cannot be forced in the window and is not claimed.

**Walkthrough row AV1** (`MANUAL-WALKTHROUGH.md`, a new Part, its log blank), PROPOSED: "Open `100k-happy-path.parquet`. With Navigate, click a parcel, then drag to parcels the window has not shown and click between them at once. **Watch:** the Feature tab keeps the parcel and says that the map may not have shown everything. Wait for "Showing all features in view." and click an empty place: the parcel goes."

## 7. Ceiling, stops and the human

The sketch: 10 files, 240 lines, 85 of them outside tests.

**Ceiling: 18 files and 640 lines,** added plus removed, this form and its plan lines not counted. At most 60 lines of product code, 45 of comments, 300 of unit tests, 205 of the suite and its README entry, 30 of documents. Expected files: the seven of section 3, the six test files of section 4, the suite, `e2e/README.md`, `KNOWN-LIMITATIONS.md`, `MANUAL-WALKTHROUGH.md`.

**The worker stops and reports if:** a fact of section 2 is otherwise at the real base; an old expectation would have to change; a test of 4.1 is not red under its change, or red for another reason; a request would be needed; R1 fails; R4 finds a larger reach; a ceiling is near; any hook or check refuses.

**The human, before the merge:** (1) a yes that the sentence "Last click: no feature there." shows only where the place is known to be whole, and that elsewhere the click keeps the inspected feature; (2) the sight of the new line, in the advisor's words, in one picture of R2. Without the yes the pull request waits.

## 8. Words that become untrue

**Limitation 130.** Its whole bold sentence becomes untrue on `main`, and so does its advice to click again. The item stays, with new words. PROPOSED, for the advisor:

"130. **Where the app does not know that it has loaded everything at a place, a click there that finds nothing does not clear the inspected feature.** On `main`, the Feature tab then says *"<the ruled line>"*. This is so while the map fills, and where an area was not loaded, was cut or failed. It is also so until the features with a missing or broken bounding box have been asked for, and where that request was cut, failed or reached its limit (item 127). In a file with 10,000 rows or more and no usable box column it is so at every place, for good. A click on another feature still replaces the inspected one, unless it is pinned."

| Clause | At the code |
|---|---|
| While filling; not loaded, cut, failed | 2.2, the tile rows |
| The features without a usable box | `unplaced.kind`, `more` |
| 10,000 rows or more, no box column | `UNTILED_FIRST_LOOK_ROW_LIMIT`, `lookDeliveredAll`; if a filter leaves fewer, the look holds them all |
| Another feature replaces it | `clickEffect`, Navigate |

Its comment is written anew: the ruling, the symbols of section 3, the gap of 2.3, and that it replaces the sentence of ADV-2026-12-31-07 item 7.

**Items 90, 126 and 127 keep their texts.** 90 is the one place a wrong "no feature there" can still come from a file's own box. 126: a click on the emptied map now gives the new line. 127: its limits are what part 2 of 2.2 reads.

**Comments:** the head of `canvas/clickPick.ts` (what `nothing` means), the prop `onClickPick`, the list in `feature/clickEffect.ts`.

## 9. The two open pull requests

469 (several features under the pointer) rewrites the inside of `resolveClickPick` and hands the pixel on from `createTapHandler`. 477 (the click answered in the status bar) holds 469's changes and adds `clickAnswerOf`.

**Survives either one:** the session's part, the box, App's wire, the mark, and the step after the pick, since `createTapHandler` still gives `nothing` in one place.

**Worked out again if they are in first:** the reach of 2.5, from their own pick; the two unions and the early return in `clickEffect`; one case in `clickAnswerOf`. There 477's own sentence for nothing is true of the new kind too, so no new string is needed in the bar. Also 477's note of a gap between a batch leaving the map and the next drawing: the mark covers it for a click. An answer "several" at a place that is not whole may leave some out; that is theirs and not claimed here.

**If this piece is in first,** each of them takes main in, adds those cases and has them read again.

**Recommended order:** 469, 477, then this piece. They are finished; this one is not built, so the work is done once. If they still wait for the human when this form has passed, this piece may go first. The advisor decides.

## 10. Posture

Nothing new is read, stored, sent or logged, and no file or permission is touched (docs/09). The data plane admits no new consumer, ticket or stream; the answer comes from what the session already holds (ADR-019, ADR-020). The page may call nothing it could not call before.

## 11. Gates

Both form gates, then the build, then both build gates.

**Blocked on sight:** a missing answer that reads as whole; "whole" that rests on the tile's mark alone; `isBoxWhole` used for a click; deck's unprojected coordinate read; a request, timer or wait added; the human's sentence reworded, or its new use merged without the human's yes; a prediction told as seen; a red accepted for another reason than the one meant; the new line promising that waiting helps.

## 12. Amendments

None yet. Append only.

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
