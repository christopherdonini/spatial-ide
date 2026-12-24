SEVERAL FEATURES, AMENDMENT 5, A DRAFT: parts 13; product lines about 205; tests new 11, changed 1; mutations 24; exceptions to earlier parts 8; the long-line look brought to two frames by a layer filter that draws nothing in deck's own pick while no answer stands (a hypothesis until the rerun); internal used at 1 place, version 9.3.9; places run again 31; open points 5
REPORT PATH: state/drafts/2026-12-24-several-features-under-the-pointer-amendment-5-the-parts-at-the-pointer-an-architects-draft.md

Read at: cut/several-features-under-the-pointer @ a484029dbf00d54b7d7d52f82f40ec031638aec3. No code was written and nothing was run.

<!-- amendment 5 begins -->
### Amendment 5, 2026-12-24 (class 1, made after a result was seen; part H is written before any figure of its file exists)

- **The rulings.** ADV-2026-12-24-04 and ADV-2026-12-24-12, the advisor's under the delegation of 2026-11-13. Sections 0 to 9 and Amendments 1 to 4 are not edited; where this amendment differs, it holds. No code of it is written before it is committed.

**A. What was seen, and what it decides**
1. The probe at a484029dbf00d54b7d7d52f82f40ec031638aec3: `state/consults/2026-12-24-several-features-the-parts-at-the-pointer-a-probe-tester-report.md`. At the seven places of Amendment 4 a look drew either whole batches or only the parts at the pointer. The answers were equal at all 14 comparisons. The click's p95 with parts was at most 33.5 ms at every place; with batches it was 249.9, 383.2 and 849.9 ms at the three dense line places.
2. **No place was made worse.** The six cells of the two empty places and of the pile of points differ by at most 0.3 ms at p95, now to one side and now to the other, where one frame is 16.7 ms. It is not claimed that every place is better.
3. **The look at rest at the long lines is recorded at p95 50.1 ms against the declared 50.** The limit does not move and the figure is not called met. The probe's hypothesis H3 is falsified there.
4. Decided: the probe's line 6, the repair is built. **The figures of record are the rerun's (part I), not the probe's.**

**B. The change**
1. `canvas/pickParts.ts`, new, pure: `partsAt(batch, kind, reachPx, pixelsPerWorldUnit, x, y)` gives, rising, the ordinals of the batch's parts whose box, widened by the reach, holds the place, by `mayLieAt`. A part counts as `partToRow` counts it: one per point, per LineString row, and per linestring of a MultiLineString row. A point's box is its coordinate. A line's box is that of all its vertices, in f64 from the authoritative coordinates, worked out at the first look that needs the batch and kept per batch in a `WeakMap`.
2. The reach is `drawnReachPx`, unchanged: half a line's width or a point's radius, a point's whole outline width, the pick radius, the margin. The four widths come from one function in `WorkingCanvas.tsx`, `drawnWidthsNow`, which `layerMayDrawAt` and `pickPassAt` both call. The casing of a line is not pickable and not counted.
3. `buildLayers.ts`: `PICK_PARTS_ID` is `pick-parts`. `pickPartsLayer(kind, data, draw, onError)` gives one `PathLayer` or `ScatterplotLayer`. Width, radius, outline, units and rounding come from one function per kind, spread into this layer and into the pickable layer of `buildLayers`; no such value is written twice. Its colour is the constant `draw.fillColor`, which carries the style's one opacity, as every category's colour does. Its data are the very positions of `pathsForBatch` and `pointsForBatch`, which are exported (ADR-010 rule 3).
4. `WorkingCanvas.tsx`, `pickPassAt`, on points and lines, unless the development hook lets every layer through, in this order:
   a. Read `needsUpdate` and `updateLayers` on deck's `layerManager`. One missing or not a function: whole batches (**third fallback**).
   b. `needsUpdate()` is truthy, or the camera or the canvas is missing: whole batches (**first fallback**). A map still being filled can meet this; the answer is then as slow as before, and right.
   c. Read whether a redraw is due: `deck.needsRedraw({ clearRedrawFlags: false })`.
   d. Go through `deck.props.layers` in its order. For each layer with a resident batch for which `layerMayDrawAt` holds, take `partsAt`; each ordinal gives a row `{ batch, gpuOrdinal }` of the table and its position data. The table is therefore in the order the map draws.
   e. `checkPickCeiling(table.length)`.
   f. `deck.setProps({ layers })` with the present layers less any `pick-parts`, then the new small layer; then `updateLayers()`.
   g. The small layer's `onError` was called, or `needsUpdate()` is still truthy: whole batches (**second fallback**). That `onError` writes `deckgl-error` to the session log and returns true, so the look goes on.
   h. Otherwise the table is set and deck's pick made. An object of `pick-parts` is `table[info.index]`; every other object is treated as before. The table is dropped in the same `finally` as the pixel. If no redraw was due at (c), `deck.needsRedraw({ clearRedrawFlags: true })` clears the flags this look set; if one was due, nothing is cleared.
5. `layerFilter`: `pick-parts` passes only in a pick of ours with a table, and otherwise is refused before the counters. The map's own drawing lets every other layer through. In a pick of ours with a table, beside the small layer only layers with no resident batch pass. Every other case is as today, but for part E.
6. `leftOut` keeps its meaning: an object of a layer with no resident batch. The passes are counted as before, one for each object found and one that finds none; the layers drawn are now one in each pass, plus any left-out layer. Such a layer is held only between the loss of its batch and the next drawing. It then lies under the small layer, so which objects come first can differ for that moment; the pass still does not count as ended.
7. **An empty place:** an empty table, one pass, nothing. **Parts of several streams' or tiles' layers:** one table over all of them; a canvas shows one file and one kind. **A file replaced or a tile let go:** the table is made, used and dropped inside one synchronous call, so nothing can change between the look and its result. A change already given to deck and not yet taken up is the first fallback. The entries of an open list are copies, as section 2.5 has it.
8. **Polygons keep today's path whole.**

**C. The library's internal**
1. Read in `@deck.gl/core` 9.3.9: `Deck.layerManager` (`dist/lib/deck.js`), and `LayerManager.needsUpdate` and `updateLayers` (`dist/lib/layer-manager.js`). Version and names stand in the source at the one place of use, `pickPassAt`. The product uses no other internal. The development-only `capturePixels` already calls `updateLayers`; it stays, and its comment is corrected (part K).
2. **What it does to the drawn layers.** `updateLayers` hands the new list to `setLayers`, which matches layers by id. A drawn layer is in both lists as the same object: `Layer._transferState` returns at once, and `Layer._update` does nothing when the layer has no change of its own. Nothing of it is uploaded again. Only the small layer is started or takes new data.
3. **Why no redraw follows.** The update marks the map as due for a redraw. The look clears that mark, and only when none stood before it. The probe counted no map redraw over 4,242 pick records. If a redraw comes for another reason, the filter keeps the small layer out of the picture.
4. The five terms of ADV-2026-12-24-04 item 3 hold. SF35 is its third. A changed version, dependency or lockfile is the human's.

**D. The probe's lines (section 11 of its report)**

| Departure | In the repair |
|---|---|
| 1, types and casts | one typed cast, at the place of use |
| 2, constant colour, same widths | kept; both layers now take the widths from one function |
| 3, redraw flag read before, cleared after | kept; its timing goes |
| 4, fallback conditions | kept; "the layer is held" becomes B.4 (g), because the library also holds a layer that failed to start |
| 5, redraws counted in `layerFilter`; `pick-parts` tested first | the count goes; the test first is kept |
| 6, 7, 8, 12: accounting per pick, hook commands, redraw count, its reset | measuring only, go |
| 9, harness arms and per-pick records | measuring only, go |
| 10, 11, 13 to 17, how the run was made | no line of the product |

Corrected in the architect's paper: its vertices per pass took the mean batch, and the batches at a dense place are larger. The probe counted 84,780, 131,740 and 538,800 vertices a pass at the three line places. About 80 long lines at the centre were 154, with 7,700 vertices. The paper's small layer took the style's colours; one constant colour is enough.

**E. The look at the long lines**
1. **Where the time goes.** Not in the look: preparing it took 1.5 ms at the median and 2.2 at p95, its two passes 4.9 and 5.6. The figure runs from the pointer's arrival, and on arrival deck makes a pick of its own, which still draws the whole batches at the place, 538,800 vertices in one pass. Two such passes took 88.9 ms at the median in the other arm, so one is about 44 ms, by calculation. That fills the three frames of 50.0 and 50.1, and it is why the moving pointer stands at 33.3 ms in both arms.
2. **The change, part of the repair.** In `layerFilter`, on points and lines, a pick that `pickPassAt` did not ask for draws no layer while no hover answer stands (`lastHoverReadoutRef.current === null`). Its result is read only to keep or clear a standing answer (`onTopOf`, `standingAfterMove`), so with none standing nothing is lost, and deck still calls `onHover`. Test SF39. Expected, and for the rerun to show: at most two frames.
3. **What it does not reach.** While an answer stands and the pointer moves on, deck's pick still draws whole batches. The harness's path starts with a rest, so on a dense place its moving figure is not expected to change.

**F. Exceptions to earlier parts,** each only as far as said
1. Section 2.3, first item: an object of the small layer takes its batch from the table, not from its layer's id.
2. Amendment 3 part A item 2: the map refuses `pick-parts`; a pick of ours on points and lines draws the small layer and the layers with no resident batch; deck's own pick draws none there while no answer stands. On polygons and in the three fallbacks the item stands.
3. Amendment 3 part A item 8: the layers drawn are the small layer and any left-out one. "Every layer" never includes `pick-parts`.
4. Amendment 3 part D, C13 reads: drawing only the parts, or the batches, at the pointer changes no answer.
5. Amendment 3 part E, E-SF-DRAWN: as part G below has it.
6. Amendment 3 part F items 4, 5, 7 and 8: the places, main's part and the holds are those of part I.
7. Amendment 3 part G item 4 and Amendment 4 part A item 3: the count before a pick is no longer the prepared remedy; part H names the next step.
8. Amendment 4 part B items 5 and 6, for the seven places: part I item 5.

No row of the rule table changes. Section 8 stands whole: sight 3 holds because `pickPassAt` stays the one way to pick.

**G. Tests and mutations.** Each mutation is applied, run, recorded by name with its commit, and reverted.

| Test | File | Mutations, each apart |
|---|---|---|
| `SF31: the parts chosen hold every part a pick can find, for points with an outline and for lines at their drawn width`, at a coarse and a fine zoom, against a distance worked out part by part | `pickParts.test.ts`, new | reach 0; a line's box from its first vertex |
| `SF32: a chosen part's ordinal is its place among all parts of its batch, also behind a row of several parts` | same | count rows |
| `SF33: a look finds the batch and ordinal of each part across batches and rows of several parts, and its table is checked against the pick ceiling` | `WorkingCanvas.wiring.test.tsx` | return the small layer's index as the ordinal; drop `checkPickCeiling` |
| `SF34: the small layer is drawn in a look of ours and nowhere else, and a polygon open makes none` | same | pass it in the map; pass it in deck's own pick; pass it with every layer let through; refuse a layer with no resident batch beside it |
| `SF35: the installed library has layerManager, updateLayers and needsUpdate`, on the real `LayerManager` class and on the text of `deck.js`, since a `Deck` needs a graphics context | same | give the check a class without `updateLayers` |
| `SF36: a look takes the whole batches when an update is due, when there is no camera, when the small layer fails to start and when the internal is missing`, and gives their answer | same | drop each of the four conditions |
| `SF37: a look leaves the redraw flag as it found it` | same | clear it always; never clear it |
| `SF38: the small layer holds its parts in the order the map draws them` | same | reverse the batches |
| `SF39: on points and lines deck's own pick draws no layer while no answer stands, and draws as before while one stands or on polygons` | same | drop the condition; apply it also while an answer stands; apply it to polygons |
| `SF40: the small layer has the widths, outline and opacity of the drawn one` | `buildLayers.test.ts` | another line width |
| `generate_the_nested_lines_fixture`, ignored | `manual_walkthrough_fixtures.rs` | one line's radius set to its neighbour's |

**E-SF-DRAWN changes.** Every look with the filter drew exactly one layer in each pass, which is red in the app if the small layer is not used. It gains the pile of 20 of `lines-cost-shuffled-100k.parquet`: hover several, click a list of 20, the ids in the same order as with every layer drawn. Its new mutations: never set the table; reverse the table and its data. It asks more than before, and none of its assertions goes.

`FakeDeck` gains a stand-in for the internal and for `needsRedraw`, set only by the tests that name it. No present unit test changes: without the stand-in they run the third fallback, today's path, which must stay right.

**H. The file of long nested lines**
1. `lines-nested-2k.parquet`, by an ignored generator beside the others, with `NESTED_LINES_SEED` in the code. 2,000 closed lines of 500 vertices, 1,000,000 vertices, one part each, around the centre of the 9,000 m extent. The radii rise in equal steps from 300 m to 4,350 m. One waviness of 3 per cent, its phase from the seed, is the same for all, so that no two lines meet. The rows stand in one random order from the seed. The generator asserts the count, that each line is closed, that all lie in the extent, that each lies outside the one before at every angle, and that every row is written once.
2. **Two places,** the whole file in view: half way out, 2,325 m east of the centre, where about half the boxes hold the pointer; and the centre, where all of them hold it and no line is drawn near. **The answers are recorded, not declared,** and compared with every layer drawn.
3. **The limits of Amendment 3 part C are marks here and not stops,** as Amendment 4 part B item 5 has it. If a click's p95 is above 200 ms, or a look at rest is over its limit, the figures go to the advisor with the architect's word on the next step, and the advisor rules whether it is built before the merge. A merge with a limit missed stays the human's.
4. **The next step, not built:** draw only the run of a line's segments near the place. Its cost, an estimate: 40 to 70 product lines and about 80 test lines.

**I. The runs after the build,** in this order
1. The suites of Amendment 3 part L. A red suite ends the round.
2. **First hold:** main, only the answer and the moving pointer, at the 22 places of Amendment 3 part F item 4; then the piece, everything, at the same places.
3. **Second hold:** the same at the seven places and the two of part H. Main is the commit the piece was last merged with. Main's rests and clicks are not timed again: their limits are absolute and main's figures are on file. The whole-batch path is not timed: its figures are on file, and timing it would need a switch in the product. At most two hours for each hold's part of a build.
4. Amendment 3 part F items 3, 5, 6 and 7 hold otherwise. Every timed figure prints its longest trial and that trial's number. A hold's timing starts only after the machine's status reads quiet by its own rule; the report gives the status before and after. Until it ends no build, test, app or records gate of this project runs; agents that only read may go on, and the report says so.
5. **What the runs decide.** C12a is judged anew on the 22 places, C13 on all 31. On the 22, Amendment 3 part G items 2 to 6 hold. On the seven, a different answer is a stop; a limit of part C missed is called a limit missed, stops no run, and goes into the one draft to the human, with whom the merge stays. On the two of part H, item 3 there.
6. No figure on record is replaced. The figures on file stay as the record of the old path.

**J. Files and size,** estimates in changed lines

| File | Product | Test, harness, generator | Row of section 7 |
|---|---|---|---|
| `canvas/pickParts.ts`, new | 60 | | none; class 8 |
| `canvas/pickParts.test.ts`, new | | 75 | none; class 8 |
| `canvas/buildLayers.ts` | 50 | | none; class 8 |
| `canvas/buildLayers.test.ts` | | 25 | none; class 8 |
| `canvas/WorkingCanvas.tsx` | 90 | | its own |
| `canvas/WorkingCanvas.wiring.test.tsx` | | 220 | its own |
| `canvas/pickReach.ts` | 5 | | none, as Amendment 3 part I |
| `e2e/several-features.mjs`, `e2e/README.md` | | 80 | the harness's |
| `kernel/tests/manual_walkthrough_fixtures.rs` | | 70 | its own |
| **Sum** | **205** | **470** | |

Documents, about 15 lines, are not counted. **The worker stops above 270 product lines or 620 of the others.** The closing amendment's row begins: class 8, budget overrun, §7 not edited. It gives the counted sums against 640 and 1,530.

**K. Documents and comments**
1. `PICKING.md`, two sentences, for the advisor's last fence.
   Old: "A look draws only the batches that lie at the pixel (`pickReach.ts`, asked through the canvas's
`layerFilter` while deck picks)."
   New: On points and lines a look draws only the parts whose box, widened by how far a part is drawn and picked, holds the pixel, in one small layer made for the look and never shown (`pickParts.ts`). On polygons, and when that layer cannot be used, it draws the whole batches that lie there (`pickReach.ts`, asked through the canvas's `layerFilter` while deck picks).
   Old: "Each object is resolved through `resolvePick` (`pick.ts`) instead: **GPU ordinal → part → row → stable feature id → authoritative f64**, looked
up from the exact same `ids`/`parts`/`partToRow` a layer was built from (`buildLayers.ts`), never
through unprojection."
   New: the same sentence, and after it: An ordinal of a look's small layer is first turned into its batch and that batch's own part ordinal, by the table made with the layer (`pickPassAt`).
2. Source comments corrected with the code: `pickPassAt`, `layerMayDrawAt`, `layerFilter` and the line above it in `new Deck`, `lastMovePxRef`, `SeveralFeaturesLook`, `SeveralFeaturesCost`, `severalFeaturesCost`, `costRef`, the head of `pickReach.ts`, `buildLayers` (its rule on one layer for everything is about the drawn map), and `capturePixels`, which says `updateLayers` is called nowhere in product code.
3. The titles of SF23, SF24 and SF25 stay, since earlier parts name them. A comment at SF23 says that it proves the whole-batch path.
4. Amendment 5 of ADR-028 waits whole for the advisor's last fence, with the cost sentence of the piece's own item.

**L. For the pieces behind this one.** The line width piece adds a test with a wide line and takes the width of the drawn layer, the reach and the small layer from the one source of B.2 and B.3. The click's piece takes this repaired head in before its suites run at its final head.

**M. Block on sight, new**
1. An internal of the library beyond the three names, or any of them in the product outside `pickPassAt`.
2. A look that throws, or answers nothing, because the internal is missing.
3. A width, a radius, an outline or a reach written a second time.
4. `pick-parts` drawn in the map, in deck's own pick or with every layer let through.
5. The table or a place kept after the pick returns.
6. A line of the probe that only measures.
7. A polygon open that reaches the small layer or the filter of part E.
8. A changed dependency, version or lockfile, or a branch on a file's name or size.
<!-- amendment 5 ends -->

## Where the probe's figures do not carry the build

**What differs from the probe's lines**
- The small layer's failure is read from its own `onError` and from `needsUpdate`, not from the list of held layers.
- The layers come from `deck.props.layers` (public), not from the internal's `getLayers`. That keeps to the three names of the ruling.
- `pick-parts` is refused before the counters. With the probe's order, E-SF-DRAWN's check that every layer asked was drawn would go red once a small layer is held.
- The part E filter was not in the probe. "At most two frames" is my hypothesis from the probe's figures.
- The timers and per-pick accounting are gone, which can only remove work.

**What could make the rerun slower than the probe**
- **First fallback.** The probe ran on a still, filled map and met no fallback. While tiles arrive or a style is applied, a look can take the old path at the old cost. The harness waits for all rows and will not show this.
- **Dense resident points.** `partsAt` walks every part of each batch at the place. The probe walked 44,985 points in 2.9 ms at the median and 3.7 at p95. If a place touched a million, the same rate gives roughly 65 to 80 ms (my proportion, not a measurement). No registered place does that.
- **First look on a batch.** It works out the line boxes, and took up to 13.2 ms. Warm-up trials hide it.
- **The rest figure covers one kind of arrival.** The harness brings the pointer from outside the map, so nothing stands. Someone moving inside a dense place with an answer standing still pays deck's whole-batch pick, about 44 ms at the long lines by calculation. The gain of part E must not be described as wider than that.
- **The nested file.** I expect both marks to be missed half way out: about 1,000 whole lines, near 500,000 vertices, in each pass, about what the old path drew at the long lines (click p95 849.9 ms, rest p95 99.9 ms). At the centre one pass draws all 1,000,000 vertices.

**One point for both gates.** The small layer should share the drawn layer's linked shader program, so a first look should not meet an unlinked one. I read that for my paper. A search for the caching option in the installed luma folder found nothing this time, so I did not confirm it again. The probe's first answers were equal.

## Open points

None changes a declared limit or a product string, or installs or updates anything.

1. **Deck's own pick while an answer stands.** It could be replaced by a one-object `pickPassAt` in `onHover`. That would run `updateLayers` inside deck's render frame, which was not probed, and it goes against Amendment 3 part A item 4. Recommendation: not in this piece; decide on the rerun's moving figures. The advisor's.
2. **Main timed for the moving pointer only.** Recommendation: as written. It keeps the one comparison that must share a hold and shortens main's part. The advisor's.
3. **The seven places: limits or marks.** Amendment 4 made them marks; ADV-2026-12-24-12 item 4 calls a look over 50 a limit missed. Recommendation: part I item 5 as written, a limit missed that stops no run. The advisor's.
4. **E-SF-DRAWN needs the shuffled line file.** The suite then depends on one more generated file at every run. Recommendation: accept. It is the only place where the order of a list across batches is proven in the app. The advisor's, with the custodian for the file.
5. **A small layer that fails to start is logged and not thrown.** Deck's own handler rethrows (ADR-010 rule 7). Recommendation: as written, because the look is still answered rightly and the failure is on record. Both gates to read, the advisor to rule.

## Posture

- (a) docs/09: changes nothing.
- (b) How the data plane admits a consumer: changes nothing.
- (c) What the page may call: changes nothing.

## Files read

- C:/dev/spatial-ide/state/consults/2026-12-24-several-features-the-parts-at-the-pointer-a-probe-tester-report.md, whole.
- The ruling ADV-2026-12-24-12 at the path given, whole. ADV-2026-12-24-04 in C:/dev/spatial-ide/state/directives, whole.
- My own paper on main, parts 4 and 5 again. Parts 2 and 6 were used from my own work on it, not read a second time.
- C:/dev/spatial-ide/governance/forms/frontends/SEVERAL-FEATURES-UNDER-THE-POINTER-PREREGISTRATION.md, whole.
- C:/dev/spatial-ide/docs/PREREGISTRATION-TEMPLATE.md, the amendment classes and the Round 25 additions.
- D:/wt/sf-build-1222/frontends/shell, whole: `src/canvas/buildLayers.ts`, `pickReach.ts`, `PICKING.md`. In part: `src/canvas/WorkingCanvas.tsx`, `pickResolution.ts`, `WorkingCanvas.wiring.test.tsx`, `e2e/several-features.mjs`. By search only: the test titles of `buildLayers.test.ts`, the numbers of the SF tests, `e2e/README.md`.
- D:/wt/sf-build-1222/kernel/tests/manual_walkthrough_fixtures.rs, the generators of Amendment 4.
- D:/wt/sf-costmain-1223/frontends/shell: the probe's `pickParts.ts` whole and the changes in its other three files.
- The installed `@deck.gl/core` 9.3.9: `deck.js`, `layer-manager.js`, `layer.js`, `deck-picker.js` and three type files, in part.

## Not read

- The amendment was written without opening docs/01, docs/10 or ADR-010 again in this task; their rules are cited as the form and the source cite them.
- The rest of the installed library, the kernel's product code, any transcript and any output file.

## Departures

- The product gains no switch for the whole-batch path, so the rerun has one arm of the piece, not two as in the probe. The reason is in part I item 3.
- The nested file has its innermost line at 300 m and one shared waviness, so that its centre is a place where every box holds the pointer and no line is drawn.
- Counts, by me: the length of the amendment was estimated by eye, since I have no tool that counts. Please check it against 16,000 characters. If it is over, the first text to cut is the table of part D.
- Line counts in part J are estimates. The present sums of the piece were not counted.

No call was refused.

---

*Filed whole by the custodian as it arrived, (26432 bytes, sha256 e8a862e58cb8c893f80ba23c5f8953e8d5b21d134bc86af3a1582412d99fcba5). A draft and no part of the form: it binds nothing until it is committed there with the corrections of the reviewer's narrow read and the advisor's word.*
