VERDICT: FAIL — several features, Amendment 5 as drafted, reviewer's narrow read: blocking 6, notes 6, pairs 12; steps that leave a choice 3; tests that could not fail as named 3; mutations counted 24; clauses of the form broken and not named 1; sentences of the two rulings missing 3; characters that can go about 900; back to the architect 0; posture (a) changes nothing (b) changes nothing (c) changes nothing
REPORT PATH: state/consults/gates/2026-12-24-several-features-under-the-pointer-amendment-5-narrow-read-reviewer.md

Read at: cut/several-features-under-the-pointer @ a484029dbf00d54b7d7d52f82f40ec031638aec3, with the uncommitted draft `D:/wt-data/sf-am5-1224/a/amendment-5-draft.md`. The design stands. All six blocking findings close with the pairs as written, and none needs a new design. With the pairs applied the mutations are 29. All of this is by reading; nothing was built or run.

## 1. Part B against the code

**Sound**
- **`deck.props.layers` at (d).** Once `needsUpdate()` is falsy at (b), it is the same array the library last rendered (`LayerManager._lastRenderedLayers`). A React `render()` in between gives a new array, so the next look takes the first fallback until the frame.
- **Drawn layers.** They are the same objects in both lists, so `Layer._transferState` returns at once and nothing is uploaded again.
- **Order (c), (f), (h).** `Deck.needsRedraw` reads and clears synchronously, so the order is right.
- **Next render.** The small layer is in no list that `buildLayers` gives, so the next `render()` drops and finalises it. A polygon open never makes one, and a file change mounts the canvas afresh.
- **Pick index.** At most 2,000,000 resident vertices against `DECKGL_PICK_INDEX_CEILING` (16,777,215). `checkPickCeiling` cannot throw here in practice.
- **Precision.** The boxes are f64. The small layer's data are the offset-relative positions the drawn layer uses. The 2 px margin covers the rounding of `canvas.clientWidth`.

**Findings**
- **BLOCKING, R1: a failed small layer can answer "nothing".**
  - deck's drawing pass (`LayersPass._drawLayersInViewport`) catches a layer's drawing error and hands it to `Layer.raiseError`. With an `onError` that returns true, the error stops there, and the pick returns nothing or a short list.
  - It can persist. A layer that failed to start is held without `state.model`. At the next look it is matched by id, and its `updateState` makes no new model. (g) then passes, and `ScatterplotLayer.draw` or `PathLayer.draw` fails silently again until the next `render()`.
  - This is a wrong answer shown as right, which part M, sight 2 forbids only for a missing internal.
- **(g)'s second test tells no failure.** After `updateLayers()`, `needsUpdate()` is normally falsy, also when the small layer failed. It is a harmless guard, and only `onError` tells a failure.
- **Note, R2: the flags after the second fallback.** (h) clears the flags only on its own path, so after the second fallback one map redraw follows. The draft does not say which is meant.
- **Note, no pair: memory.** After a look at the nested file's centre, the small layer holds up to 1,000,000 vertices until the next `render()`, and `limits.ts` does not count them. One source comment is enough.

## 2. Part E

- **deck's own pick is read nowhere else.** `onHover` reads it only through `onTopOf`, and only while an answer stands. `getCursor` reads `isDragging` and the tool. `onClick` ignores its info. No `getTooltip` is set, and I saw no layer `onHover`.
- **"No answer stands" holds at each order.** deck's filter and `onHover` run in one synchronous step.
  - Move and rest: the settle writes the answer.
  - Leave: the off-canvas branch of `onHover` clears it.
  - File change: a new mount starts with none.
  - Tool change: the filter reads no tool.
- **BLOCKING (Evidence), R3: the arithmetic.** The draft takes one pass as about 44 ms from 88.9 over two passes. The same report gives 707.0 over 21 passes, which is about 34 ms a pass. The draft also states the cause as proven, and no arm measured deck's own pick alone.
- **Note, R4: a choice.** The place of the new test beside the every-layer case and the button test is not given.

## 3. Part G

- **`FakeDeck`.** It has no `layerManager` and no `needsRedraw`, so the present tests run the third fallback and stay green. Its `duringPick` can call the small layer's `onError`, so R7's cases can be built.
- **SF35.** The check is sound. `LayerManager` is exported by `@deck.gl/core`, and its `exports` map blocks subpath imports, so the text of `deck.js` has to be read as a file. Only one of the three names has a mutation (R6). The text check cannot tell a member that is not a function; (a) does that at run time.
- **BLOCKING, R7: SF36.**
  - No case covers a failure while deck picks.
  - The still-standing update of (g) is not named.
  - No mutation covers the dropped table. A table kept after a look makes `layerFilter` refuse every batch in the next whole-batch look, so the answer is wrong.
  - The "no camera" case has no resident batch in the shipped canvas, because `fitToExtent` writes the camera with the first geometry. The test there can only show that nothing throws.
- **E-SF-DRAWN.** It can fail on a silent fallback, but only at the centre of the grid. `frontends/shell/RESULTS.md` gives 8 of 422 layers over 2 passes there, and 2 of 422 at the pile of 2, where whole batches also draw one layer a pass (R8). The pile of 20 in the shuffled file has no layer count on file.
- **Mutations, 24 as drafted.** SF31 2, SF32 1, SF33 2, SF34 4, SF35 1, SF36 4, SF37 2, SF38 1, SF39 3, SF40 1, generator 1, E-SF-DRAWN 2. The rest can be red for the reason named.

## 4. Parts F, H, I, J, K, M

- **F: BLOCKING, R5.** Amendment 4 part B item 4 orders the whole series on main at the seven places. Part I item 3 shortens it, and F names only items 5 and 6 of that part.
- **H**
  - The file is possible with `SplitMix64`, `cover`, `encode_multilinestring` and `write_rows`.
  - Scaled copies of one curve about one centre do not meet. The largest radius is 4,480.5 m, under 4,500. Both places lie inside the drawn map. The innermost line is about 20 px from the centre, outside the reach.
  - **BLOCKING, R9:** the number of waves, the geometry type and the angles are left open. The file must be registered before any figure of it exists.
- **I: BLOCKING, R10.**
  - Amendment 4 part B item 6 sends three cases to the advisor before the human is asked: a click over 200 ms, a look at rest over its limit, and a moving pointer over its limit.
  - ADV-2026-12-24-12 item 4 lifts that only for the look at rest at the long lines. The draft lifts it for all three.
  - It also drops part G item 6 for the seven places, and does not say that a different answer stops the run at the two new ones.
- **J.** The sums 205 and 470 are right. The stops are workable: the probe changed 186 lines in `WorkingCanvas.tsx` and 39 in `buildLayers.ts`, much of it for measuring only. Class 8 fits the files without a row.
- **K.** Both Old sentences occur once in `PICKING.md`. The new words agree with part B. One case is left out: a layer with no resident batch is also drawn, for the moment before the next frame. That belongs in the source comment and does not block.
- **M.** Workable. With R1, a swallowed failure is covered by B.4.

## 5. The two rulings, item by item

**ADV-2026-12-24-04**

| Item | Held at |
|---|---|
| 3, named with its version | C.1 |
| 3, used in `pickPassAt` only, no other internal | C.1, M.1 |
| 3, one test for three names | SF35, with R6 |
| 3, today's path at run time | B.4 (a), M.2 |
| 3, both gates read the internal | C.4 by reference; said outright with R11 |
| 3, no dependency or lockfile change | C.4, M.8 |
| 4, file, seed, places, "recorded, not declared", marks, 200 ms, the next step's cost | H.1 to H.4 |
| 5, 22 places again, C12a and C13 anew, old figures stay | I.2, I.3, I.5, I.6 |
| 6, order of the way back | head, I.1, K.4; the gates' narrow read is missing (R11) |

**ADV-2026-12-24-12**

| Item | Held at |
|---|---|
| 3, no place worse, not "every place better" | A.2 |
| 4, 50.1 recorded, limit unmoved, rerun's figures | A.3, A.4 |
| 4, a miss goes into the one draft "with the figure and what it means at the screen" | I.5; the quoted part is missing (R10) |
| 4, the paragraph and the change with its test | E, with R3 |
| 5, quiet status before and after, no other run, readers named | I.4 |
| 6, the departures item by item | D |
| 6, the four files never committed from the checkout | missing (R11) |
| 7, order, runs, five terms | head, G, I, C.4 |

## 6. Length

16,000 characters cannot be reached without losing binding sentences. About 900 can go:
- the paragraph after the table in part D (359, R12);
- the `capturePixels` sentence of C.1 (116), which part K item 2 repeats;
- the measuring-only rows of part D merged into one (about 150);
- the figures in A.1 that the cited report holds (about 250).

The pairs add about 1,600, so the text ends near 21,000. I recommend accepting that.

## 7. The architect's five open points, and the shader point

1. **Agree:** not in this piece.
2. **Agree:** main may be shortened, because the moving pointer's comparison stays inside one hold (I.2, I.3). R5 names the clause it departs from.
3. **Not as drafted:** see R10.
4. **Accept.**
5. **Accept logging instead of throwing,** only with R1. Without it the look is not "still answered rightly".

**The shader point is settled by reading; the program is shared.**
- luma's `Device` defaults set `_cacheShaders`, `_cachePipelines` and `_sharePipelines` to true, and the app passes no device settings.
- `PipelineFactory._hashSharedRenderPipeline` keys only on the two shader sources and the varyings. No layer id goes in: `SHADER_NAME` is a constant in the path and scatterplot shaders.
- So the small layer draws with the drawn layer's linked program.

## 8. The pairs

**R1, BLOCKING.** `LayersPass._drawLayersInViewport` and `Layer.raiseError`: a failure during the pick is swallowed.
Old:
```
   g. The small layer's `onError` was called, or `needsUpdate()` is still truthy: whole batches (**second fallback**). That `onError` writes `deckgl-error` to the session log and returns true, so the look goes on.
```
New:
```
   g. The small layer's `onError` was called, or `needsUpdate()` is still truthy: whole batches (**second fallback**). That `onError` writes `deckgl-error` to the session log and returns true, so the look goes on. If it is called while deck picks, which is where deck reports a layer it could not draw, that pick's answer is thrown away, the table is dropped, and the pick is made once more with whole batches.
```

**R2, NOTE.** `Deck.needsRedraw`: the second fallback leaves the flags set.
Old:
```
   h. Otherwise the table is set and deck's pick made. An object of `pick-parts` is `table[info.index]`; every other object is treated as before. The table is dropped in the same `finally` as the pixel. If no redraw was due at (c), `deck.needsRedraw({ clearRedrawFlags: true })` clears the flags this look set; if one was due, nothing is cleared.
```
New:
```
   h. Otherwise the table is set and deck's pick made. An object of `pick-parts` is `table[info.index]`; every other object is treated as before. The table is dropped in the same `finally` as the pixel. On every way out after (f), the second fallback among them: if no redraw was due at (c), `deck.needsRedraw({ clearRedrawFlags: true })` clears the flags this look set; if one was due, nothing is cleared.
```

**R3, BLOCKING (Evidence).** The report's two figures give 34 to 44 ms a pass, and the cause was not measured.
Old:
```
1. **Where the time goes.** Not in the look: preparing it took 1.5 ms at the median and 2.2 at p95, its two passes 4.9 and 5.6. The figure runs from the pointer's arrival, and on arrival deck makes a pick of its own, which still draws the whole batches at the place, 538,800 vertices in one pass. Two such passes took 88.9 ms at the median in the other arm, so one is about 44 ms, by calculation. That fills the three frames of 50.0 and 50.1, and it is why the moving pointer stands at 33.3 ms in both arms.
```
New:
```
1. **Where the time goes.** Not in the look: preparing it took 1.5 ms at the median and 2.2 at p95, its two passes 4.9 and 5.6. The figure runs from the pointer's arrival, and on arrival deck makes a pick of its own, which still draws the whole batches at the place, 538,800 vertices in one pass. In the other arm two such passes took 88.9 ms at the median and twenty-one took 707.0, so one is between about 34 and 44 ms, by calculation; it was not measured alone. That is consistent with the three frames of 50.0 and 50.1, and with the moving pointer's 33.3 ms in both arms.
```

**R4, NOTE.** `layerFilter`: the place of the test is a choice.
Old:
```
2. **The change, part of the repair.** In `layerFilter`, on points and lines, a pick that `pickPassAt` did not ask for draws no layer while no hover answer stands (`lastHoverReadoutRef.current === null`). Its result is read only to keep or clear a standing answer (`onTopOf`, `standingAfterMove`), so with none standing nothing is lost, and deck still calls `onHover`. Test SF39. Expected, and for the rerun to show: at most two frames.
```
New:
```
2. **The change, part of the repair.** In `layerFilter`, after the development hook's every-layer case and beside the test for a button, on points and lines, a pick that `pickPassAt` did not ask for draws no layer while no hover answer stands (`lastHoverReadoutRef.current === null`). Its result is read only to keep or clear a standing answer (`onTopOf`, `standingAfterMove`), so with none standing nothing is lost, and deck still calls `onHover`. Test SF39. Expected, and for the rerun to show: at most two frames.
```

**R5, BLOCKING.** Amendment 4 part B item 4 is changed and not named.
Old:
```
8. Amendment 4 part B items 5 and 6, for the seven places: part I item 5.
```
New:
```
8. Amendment 4 part B items 4, 5 and 6, for the seven places: part I items 3 and 5.
```

**R6, NOTE.** `LayerManager.needsUpdate` and `Deck.layerManager`: two of the three names have no mutation.
Old:
```
| `SF35: the installed library has layerManager, updateLayers and needsUpdate`, on the real `LayerManager` class and on the text of `deck.js`, since a `Deck` needs a graphics context | same | give the check a class without `updateLayers` |
```
New:
```
| `SF35: the installed library has layerManager, updateLayers and needsUpdate`, on the real `LayerManager` class and on the text of `deck.js`, since a `Deck` needs a graphics context | same | give the check a class without `updateLayers`; a class without `needsUpdate`; a text that sets no `layerManager` |
```

**R7, BLOCKING.** `pickPassAt`: no test for R1's case or for a table left standing.
Old:
```
| `SF36: a look takes the whole batches when an update is due, when there is no camera, when the small layer fails to start and when the internal is missing`, and gives their answer | same | drop each of the four conditions |
```
New:
```
| `SF36: a look takes the whole batches when an update is due, when there is no camera, when the small layer fails to start or to draw, when an update still stands after it was made, and when the internal is missing`, and gives their answer; a whole-batch look made after a look with parts gives it too | same | drop each of the five conditions of B.4 (a), (b) and (g); keep the first answer when the failure comes while deck picks; keep the table after the look |
```

**R8, NOTE.** `stepDrawn`: says where the assertion can fail.
Old:
```
**E-SF-DRAWN changes.** Every look with the filter drew exactly one layer in each pass, which is red in the app if the small layer is not used. It gains the pile of 20 of `lines-cost-shuffled-100k.parquet`: hover several, click a list of 20, the ids in the same order as with every layer drawn. Its new mutations: never set the table; reverse the table and its data. It asks more than before, and none of its assertions goes.
```
New:
```
**E-SF-DRAWN changes.** Every look with the filter drew exactly one layer in each pass, which is red in the app if the small layer is not used: at the centre of the grid, where whole batches drew four layers a pass in the run on file. At the pile of 2 whole batches drew one as well, so that place cannot show it. It gains the pile of 20 of `lines-cost-shuffled-100k.parquet`: hover several, click a list of 20, the ids in the same order as with every layer drawn. Its new mutations: never set the table; reverse the table and its data. It asks more than before, and none of its assertions goes.
```

**R9, BLOCKING.** The generator: waves, type and angles are open, and the file must be fixed before its figures.
Old:
```
1. `lines-nested-2k.parquet`, by an ignored generator beside the others, with `NESTED_LINES_SEED` in the code. 2,000 closed lines of 500 vertices, 1,000,000 vertices, one part each, around the centre of the 9,000 m extent. The radii rise in equal steps from 300 m to 4,350 m. One waviness of 3 per cent, its phase from the seed, is the same for all, so that no two lines meet. The rows stand in one random order from the seed. The generator asserts the count, that each line is closed, that all lie in the extent, that each lies outside the one before at every angle, and that every row is written once.
```
New:
```
1. `lines-nested-2k.parquet`, by an ignored generator beside the others, with `NESTED_LINES_SEED` in the code. 2,000 closed lines, each one MultiLineString part of 500 vertices, the last equal to the first, 1,000,000 vertices, around the centre of the square of 9,000 m from (`E_LO`, `N_LO`). The other 499 stand at the same equal angles in every line. The radii rise in equal steps from 300 m to 4,350 m. One waviness, the radius times 1 + 0.03 sin(8 x angle + phase), its phase from the seed, is the same for all, so that no two lines meet. The rows stand in one random order from the seed. The generator asserts the count, that each line is closed, that all lie in the extent, that each lies outside the one before at every angle, and that every row is written once.
```

**R10, BLOCKING.** Amendment 4 part B item 6 is lifted further than ADV-2026-12-24-12 item 4 lifts it.
Old:
```
5. **What the runs decide.** C12a is judged anew on the 22 places, C13 on all 31. On the 22, Amendment 3 part G items 2 to 6 hold. On the seven, a different answer is a stop; a limit of part C missed is called a limit missed, stops no run, and goes into the one draft to the human, with whom the merge stays. On the two of part H, item 3 there.
```
New:
```
5. **What the runs decide.** C12a is judged anew on the 22 places, C13 on all 31. On the 22, Amendment 3 part G items 2 to 6 hold. On the seven and the two of part H, a different answer is a stop, and a row not measured goes to the advisor. On the seven, a limit of part C missed is called a limit missed and stops no run. The look at rest over 50 ms at the long lines goes into the one draft to the human, with the figure and what it means at the screen; so does a click's p95 from 100 to 200 ms. A click's p95 above 200 ms, any other look at rest over its limit, or a moving pointer over its limit against main goes to the advisor first, as Amendment 4 part B item 6 has it. A merge with a limit missed stays the human's. On the two of part H, item 3 there.
```

**R11, NOTE.** ADV-2026-12-24-04 item 6 and ADV-2026-12-24-12 item 6: two sentences are missing.
Old:
```
6. No figure on record is replaced. The figures on file stay as the record of the old path.
```
New:
```
6. No figure on record is replaced. The figures on file stay as the record of the old path. The repair is one worker commit, and nothing is committed from the probe's checkout. After the runs both build gates read the new head narrowly, the library's code of part C with it.
```

**R12, NOTE.** Length: it corrects the paper and binds nothing here. If the architect wants it kept on record, it belongs with the paper.
Old:
```
Corrected in the architect's paper: its vertices per pass took the mean batch, and the batches at a dense place are larger. The probe counted 84,780, 131,740 and 538,800 vertices a pass at the three line places. About 80 long lines at the centre were 154, with 7,700 vertices. The paper's small layer took the style's colours; one constant colour is enough.
```
New: nothing; the line goes, with the empty line after it.

A script checked that each Old line stands in the draft once, as a whole line. No two pairs touch the same line.

## 9. Posture

(a) docs/09: changes nothing.
(b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
(c) What the page may call: changes nothing.

## 10. What I did not read

- The probe report's diff (section 13), beyond the changed files themselves.
- `RESULTS.md` and `several-features.mjs` beyond the parts named here.
- The architect's paper itself, the timed logs and the analysis script.
- deck's view manager. That a new layer list marks no view as due for a redraw rests on the probe's count of none.
- `PipelineFactory` was read for its keys only, not for its release of cached programs.

## 11. Departures

- Two small scripts were written in `D:/wt-data/sf-am5-1224/r` (`check.py`, `pairs.py`). They read the draft only. `pairs.py` still holds an earlier wording of R8 and one pair I dropped, so this report is the text that counts.
- One read of `buildLayers.ts` was too long. It was cut and run again, and the saved copy was not opened.

No call was refused.

---

*Filed by the custodian: the reviewer's narrow read of the draft of Amendment 5 (ADV-2026-12-24-12 item 7), whole, as it arrived (21613 bytes, sha256 0d04f12053b8d4d6ca1d2dc8128e215a3f8d1f247787dd1eef8c422ef78dd7f8). The FAIL is on a draft: nothing is committed to the form and no code is written. Its twelve pairs go to the advisor in one joined list.*
