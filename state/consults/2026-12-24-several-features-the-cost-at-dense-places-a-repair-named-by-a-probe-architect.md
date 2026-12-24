SEVERAL FEATURES, THE COST AT DENSE PLACES: draw only the parts at the pointer, not their whole batches; the time goes to up to 21 picking passes that each redraw every whole batch at the place (known), at more per pass than the vertex count explains (hypothesis); candidates 5; probe 17 cells, 7 hypotheses; words made untrue by the repair 2 (both in the picking note, none fenced); form amendment class 1; for the human nothing yet; posture (a) changes nothing (b) changes nothing (c) changes nothing

Read: `cut/several-features-under-the-pointer @ a484029dbf00d54b7d7d52f82f40ec031638aec3`; main's tree at 964a7617. This is a consult and gives no gate verdict. "Mine" marks my arithmetic or estimate; every other duration is the tester's, from a development build in which gaps come in whole refreshes.

## 1. Where a click's time goes

**The steps, from release to answer**

| Step | What happens | Standing |
|---|---|---|
| Release | `onPointerRelease` arms the settle. That look runs before the click and is outside the click's figure (`measurePlace` starts at the look's end) | known |
| Wait | deck waits for a possible second press, then `onTap` → `resolveClickPick` → `readPick` at depth 21 | known; the page is free meanwhile |
| Passes | `pickPassAt` → `deck.pickMultipleObjects` → `DeckPicker._pickClosestObject`: one pass for each object found, up to 21, in one uninterrupted call | known |
| What a pass draws | Every layer `layerMayDrawAt` lets through, whole. The scissor limits pixels, not vertices | known |
| Reading back | Once a pass, `gl.readPixels`, 9 x 9 pixels for lines and one for points. The page waits there for the graphics card | known; that most of the time is this wait is a hypothesis |
| Hiding | After each find but the last, `disablePickingIndex` writes into that layer's picking colours; `restorePickingColors` rewrites the whole buffer at the end | known; its cost is a hypothesis |
| Answer | `clickAnswer` builds up to 21 features, then the list or the refusal is drawn | known; small, since the ordered pile of 25 does all of this inside 33.2 ms p50 |

All of it runs on the page's one thread, and nothing can cancel it.

**The three places.** The harness did not count a click's passes. That there are 21 follows from the answers, "too many" and "list 20 more".

| Place | Layers a pass | Vertices a pass (mine: layers x mean batch) | Click p50 / p95 / max | Per pass at p50 (mine, upper bound) |
|---|---|---|---|---|
| shuffled lines, pile of 25 | 3 of 180 | about 17,000 | 200.1 / 233.3 / 266.5 | 9.5 ms |
| shuffled lines, centre of the grid | 10 of 180 | about 56,000 | 316.6 / 350.0 / 483.3 | 15 ms |
| long lines, centre of the extent | 16 of 103 | about 155,000 | 700.0 / 899.9 / 999.9 | 33 ms |
| for comparison: ordered lines, pile of 25 | 1 | about 5,100 | 33.2 / 33.4 / 50.1 | 1.6 ms |

- **Long lines against the pile.** Both take 21 passes, but the long lines draw about nine times the vertices in each. Every line crosses a tenth of the extent and the rows are in no order of place, so a batch's box covers much of the map and 16 batches pass the box test. Only about 80 of their roughly 3,100 lines have a box that holds the place (mine: a line's box is on average about 0.4 % of the extent).
- **Points in random order.** They draw 8 layers and about 42,000 vertices a pass at the centre, for 83.3 / 100.0 ms. `ScatterplotLayer` draws one plain square for each point. `PathLayer` draws a jointed piece for each segment and reads four neighbouring positions for it. The lower cost per point is known in kind, not in amount.
- **A surplus the code does not explain.** Main's one pass over all 1,000,000 line vertices ends within gaps of 66 to 83 ms. In proportion, 155,000 vertices would take about 11 to 13 ms, not 33. Two hypotheses:
  - Buffers written by hiding make later passes dearer. This fits the shuffled centre, where a two-pass look stays within one refresh. It does not fit the long lines, where deck's own single pass, with no hiding in it, already shows 33.3 ms.
  - The graphics card runs slower when asked rarely. I cannot test this by reading.
- The readback alone is not the cost: 21 of them fit inside the ordered pile's 33.2 ms.

**Against my earlier paper.** Borne out: time follows passes times what each pass draws, and files whose rows lie in no order of place cost more. Not borne out: that drawing "a few" batches is enough.

## 2. Where a look's time goes at the long lines

- A look is the same call at depth 2: two passes, 16 layers each (32 of 206 asked), two readbacks, one hide. It shows 83.3 / 100.1 / 266.7 ms against its limit of 50.
- The moving pointer, which is deck's own single pass, shows 33.3 / 50.1 / 50.2. One, two and 21 passes therefore run roughly in line, at 33 to 42 ms a pass (mine).
- No second look is made there, because two different lines end it. Asking for less cannot help: two objects is the least that can tell "one" from "several". Only a cheaper pass can bring this look under its limit.

## 3. The candidates

| | 1. Draw only the parts at the place | 2. Ask one pick for fewer objects | 3. One pass that finds many | 4. Answer early, fill the list after | 5. Stop after a time and say so |
|---|---|---|---|---|---|
| **What changes, where** | In a pick of ours on lines or points, one small pick-only layer holds the parts whose own widened box holds the place. New `pickParts.ts`; `buildLayers.ts`, `WorkingCanvas.tsx` | `CLICK_PICK_DEPTH`, `PICK_LIST_MAX` in `pickedHere.ts` | `deck.pickObjects` on a square in `pickPassAt` | An own pass loop over several frames | An own pass loop with a clock |
| **Library** | Allowed. Doing it inside the same call needs one internal, `layerManager.updateLayers` | Allowed | Allowed, but it returns only objects visible in the square, with no positions | Not allowed by the public call, which runs to its end; needs internals. The readback stays a wait | The same |
| **Time taken away** | Vertices and layers of every pass, and the size of the buffers hiding writes. All seven places, looks and clicks | In line with the depth: 11 passes still leave about 370 ms at the long lines (mine). Nothing for the look | Much where features lie apart; nothing at a pile, where identical lines hide each other | None in total. The longest gap falls to one pass, still 33 ms or more at the long lines | Caps the click. Nothing for the look |
| **What the user sees** | Nothing different | A shorter list, an earlier refusal | Another order in the list | A list that grows, or a sentence replaced by an id | "There may be more features here than this list shows." with, at the long lines, about 3 lines inside 100 ms (mine) |
| **What it can break** | The index map (ADR-010 rule 2); a part left out; a layer not ready | C4; items 36, 38, 106; Amendment 5 clause 8 | Order; reach (square, not disc); C13; covered features need peeling again | C1, C2; a camera change in between; sight 10 | The same click answers differently on another machine; C2, C4; the refusal's rule |
| **Size (mine)** | 4 or 5 files, 120 to 160 product lines, 150 to 200 test lines | 2 files, 10 lines, and many words | 2 files, about 100 lines | 3 files, about 200 lines | 2 files, about 120 lines |
| **What the gates read again** | SF23, SF24, SF25, E-SF-DRAWN and their mutations; C13; two sentences of `PICKING.md`; ADR-010 rules 1, 2, 5, 6 | Strings, three items, Amendment 5, C4 to C6 | C3, C13, all list tests | The rule table and section 2.5 | The rule table, Amendment 5 clauses 4, 5, 8 |

**Looked at and left out**
- Working out in the page which lines lie at the pointer. It is a second way to pick (section 8, sight 3), and it would differ from the drawing at pixel edges.
- The count before a pick, ruled out by ADV-2026-12-23-30. It is not the only repair. Of the three misses it could cover only the pile of 25. At the shuffled centre too few lines are certain, and at the long lines the answer is a list, which the count does not replace.

## 4. The repair I recommend: candidate 1

**Why.** It is the only one that lowers the cost of a pass, so the only one that helps the look, and it changes no answer. It does not depend on which hypothesis explains the surplus, because it removes the vertices, the layers and the large written buffers together. Its measured likeness is the ordered lines file's pile of 25: one layer, about 5,100 vertices, 21 passes, 33.2 / 33.4 ms. At the long lines I expect about 80 lines, about 4,000 vertices. That is an estimate and no claim.

**The design, bound by the constitution**
- `pickPassAt` stays the one pick. The drawn map, its layers and the depths do not change. Polygons keep today's path.
- The parts come only from batches that are resident and whose layer deck now holds, in draw order, then in datum order. Closeness and "on top" then decide the list's order as now.
- A table gives, for each index of the small layer, its batch and its ordinal there. `resolvePick` then runs unchanged (ADR-010 rule 2). `checkPickCeiling` is called on the table (rule 6).
- A layer with no resident batch is still drawn, so `leftOut` keeps its meaning.
- `layerFilter` refuses the small layer when the map is drawn and in every pick not ours.
- It falls back to today's path when deck has a layer update pending, so that a pick never shows data the map has not drawn (rule 5), and when the small layer is not held after the update. Without the second fallback, a layer that failed to start would read as "nothing here".
- After the pick, deck's redraw flag is cleared only if none stood before. Otherwise each look would redraw the whole map.

**What it does not cover.** Lines of very many vertices whose boxes nest, such as contours: each whole line whose box holds the place is still drawn 21 times. The step after would be to draw only each line's run of segments near the place. No file of the seven has this shape. See question 3.

**What decides.** No other candidate is close. The probe decides whether the pass becomes cheap in fact, and whether preparing the layer eats the gain.

## 5. The probe

**Shape.** Temporary lines in a scratch checkout of a484029dbf00d54b7d7d52f82f40ec031638aec3, never committed to the piece's branch. A stand-alone page would not carry the app's own batches, answers and gaps. One development build, one hold. The seven places with both arms take about twice the tester's 31 minutes, plus the build; limit two hours, log at most 20 MB. Main is not needed: the moving pointer met its limit at all seven places, and arm A is the control.

**Exact changes** (sketch; the tester or a worker fixes the types and reports the diff)

1. `canvas/pickParts.ts`, new. `partsAt(batch, kind, reach, scale, x, y): number[]`.
   - Points: tests each coordinate through `mayLieAt`.
   - Lines: one box for each part from `batch.parts`, in f64, kept in a `WeakMap` by batch, then `mayLieAt`.
2. `canvas/buildLayers.ts`: export `pathsForBatch` and `pointsForBatch`. Add `pickPartsLayer(kind, data, draw)`, id `pick-parts`, with the props of the pickable `PathLayer` or `ScatterplotLayer` there and one constant colour. By the shaders the picking colour does not depend on the fill; H6 checks it.
3. `canvas/WorkingCanvas.tsx`, `pickPassAt`, before its one call:

```ts
const lm = (deck as any).layerManager;
const pending = deck.needsRedraw({ clearRedrawFlags: false });
partsTable = null; // a ref in the real lines
if (cost.arm === "parts" && !cost.everyLayer && kind !== "polygonal" && !lm.needsUpdate()) {
  const table = [], data = [];
  for (const layer of lm.getLayers()) {
    const batch = liveBatchIndex().get(layer.id);
    if (batch === undefined || !layerMayDrawAt(layer.id, { x, y })) continue;
    for (const k of partsAt(batch, kind, reach, scale, at.x, at.y)) {
      table.push({ batch, gpuOrdinal: k }); data.push(geometryOf(batch)[k]);
    }
  }
  checkPickCeiling(table.length);
  deck.setProps({ layers: [...deck.props.layers.filter((l) => l.id !== "pick-parts"), pickPartsLayer(kind, data, draw)] });
  lm.updateLayers();
  if (lm.getLayers().some((l) => l.id === "pick-parts")) partsTable = table;
}
```

   - After the call: an object of `pick-parts` gives `partsTable[info.index]`, every other as now. If `partsTable !== null && !pending`, call `deck.needsRedraw({ clearRedrawFlags: true })`.
   - `reach`, `scale` and `at` are worked out as in `layerMayDrawAt`.
4. `canvas/WorkingCanvas.tsx`, `layerFilter`:
   - map drawing: refuse `pick-parts`, count one map redraw;
   - a pick not ours, or `partsTable` null: refuse `pick-parts`;
   - ours with a table: pass `pick-parts` and the layers with no resident batch, refuse the rest.
5. The hook `severalFeaturesCost`:
   - commands `batches` and `parts` set the arm;
   - `singles` makes, at the pointer's pixel in arm A, 21 calls at depth 1 and then one call at depth 21, and returns both times;
   - `read` also returns a record for every `pickPassAt`: depth, objects returned, passes, parts, vertices, time to prepare, time in deck's call, map redraws up to two frames later, and whether it fell back.
6. `e2e/several-features.mjs`, `runCost`: a flag `--arms`. At each place both arms run, the answer first and then `measurePlace`, in the order A, B at the first place, B, A at the next, and so on. Each arm's answer is compared with every layer drawn, ids in order, as the harness does now. The pick records are printed as p50 / p95 / max for each depth, with the first use of each place apart.

**Cells.** 7 places x 2 arms = 14, each 10 to warm up and 100 trials. Then 3 cells of `singles`, at the three places that missed, 5 to warm up and 30 trials. All 17 as Amendment 3 part F items 3, 6 and 7 have it.

**Hypotheses, each with what falsifies it, fixed now**

| # | Hypothesis | Falsified when |
|---|---|---|
| H1 | In arm A the time in deck's call is most of a click's gap at the three places | its p50 is under 0.7 of the gap's p50 at any of them |
| H2 | In arm B a click's p95 is at most 100 ms at all seven | one is above |
| H3 | In arm B a look at rest is at most 50 ms at p95 at all seven | one is above |
| H4 | Preparing the layer costs at most 16.7 ms at p95 after warm-up | one place is above; first use is reported apart and decides nothing |
| H5 | In arm B a look or a click causes no map redraw that arm A does not cause | a count above arm A's |
| H6 | Every answer of arm B equals the answer with every layer drawn, ids in order | one differs |
| H7 | Hiding makes later passes dearer (diagnostic, decides nothing) | the 21 single calls take 0.8 or more of the depth-21 call at p50, at all three |

**Decision lines, in this order**
1. A row not held, or a declared answer missed: that cell has no outcome and goes to the advisor.
2. The control does not show a click's p95 above 200 ms at all three places: the run settles nothing, to the advisor.
3. H6 false anywhere: the repair is not built, to the advisor with the answer.
4. H1 false: the time lies elsewhere; to the architect again, whatever H2 says.
5. H2, H3 and H5 hold: build candidate 1. If only H4 fails, build it too: the gaps already contain that cost.
6. H2 false, but no click above 200 ms at p95, or H3 or H5 false: to the advisor with the figures. My recommendation then is to build it and state the rest as a limit, if every place is better than arm A.
7. A click above 200 ms at p95 in arm B: not built. Candidate 5 is weighed only for the click, or the human is told the cost as a limit (part 6).
8. Fallbacks in more than 5 of 100 trials at a place: that cell measures arm A and has no outcome.

## 6. The way back to the piece

**The amendment.** The form's Amendment 5, class 1, since it is made after a result was seen. It names the probe's result, the change of part 4, exceptions to Amendment 3 part A item 2 (when the map is drawn, every layer but the pick-only one passes; in a pick of ours the parts are drawn, not their batches), the new tests, and the reruns. No declared limit moves. The lines go into the class 8 row of the closing amendment.

**Tests it owes**
- The parts are a superset of what a pick can find, for points with an outline and for lines. Mutation: reach 0.
- The table maps across batches and multi-part features. Mutation: use the index as the ordinal.
- The small layer is refused in the drawn map and in deck's own pick. Mutation: let it through.
- Both fallbacks. Mutation: drop each.
- E-SF-DRAWN widened to the long lines, with a list in order. Mutation: reverse the parts' order.

**The order**
1. The advisor's word on the probe; the probe; the advisor's ruling on its figures.
2. The amendment, committed before any code.
3. One worker commit; each mutation seen red.
4. The tester: the suites of Amendment 3 part L, then the seven dense places on the committed head. The 19 point and line places of the 22 lose their standing, since the picking path changes; I would rerun all 22.
5. Both gates read the change narrowly.
6. The advisor's last fence: Amendment 5 of ADR-028, the cost sentence of the piece's item, the human's one draft.
7. The branch takes main in, and both gates read the final head.

**Merging without the repair.** Possible only by the human's word (part G item 4; ADV-2026-12-23-30 item 5). The facts for it:
- docs/01's derived rule reads (verbatim, `docs/01_Principles.md`, section "Derived rules") "Never block the canvas." A click of up to a second that nothing can cancel is against it, and against principle 7. As architect I would not recommend it while a repair of this size is untried.
- For the other side: the moving pointer is faster than main's at the dense places, and every answer is right.
- Main's click at the long lines shows 83.3 / 100.1 / 116.6 ms, but it answers with one id, not with a list. For the click the piece is slower there.

The sentence that would then be true (my draft, not the human's words; it fits a merge without the repair only):

> Where many lines or points lie under the pointer, the map stands still while a click is answered, and the wait cannot be cancelled. It is longest in a file of long lines, or one whose rows are not stored in the order of their place: in one run of the development build the longest wait was about one second for a click and about a quarter of a second for a pointer at rest.

| Clause | Checked against |
|---|---|
| many lines or points; the map stands still | the longest gap between two frames; `_pickClosestObject` runs in one call |
| cannot be cancelled | the call has no stop, and the page's thread is in it |
| long lines, or rows not in order of place | clicks of 700.0 at the long lines and 316.6 at the shuffled centre, against 83.3 at the ordered centre, p50 |
| one run, development build | the tester's report |
| about one second; a quarter of a second | maxima 999.9 (click) and 266.7 (rest), both at the long lines |

It does not say that larger data cannot take longer; that is unmeasured.

**Words the repair makes untrue**
- The fifteen strings: none.
- Amendment 5 of ADR-028, clauses 1 to 8: none. Its cost consequence already waits for the later fence. Its third reopen condition stays met by the figures already recorded.
- Items 60 and 106: none in the fences of ADV-2026-12-23-34. I did not read the items' bodies.
- `PICKING.md`, two sentences: "A look draws only the batches that lie at the pixel", and "Each object is resolved through" where it goes on to say that the ordinal is looked up in the arrays the layer was built from. Both need the table named.
- Comments and two test titles that speak of batches or of every layer: `pickPassAt`, `layerFilter`, `pickReach.ts`, SF23, SF24.

## 7. What the other pieces meet

- **The click's answer in the status bar.** No change. It reads the same `ClickPick`, in the same order, after the same event. Its branch must take the repaired head before its own click timings mean anything.
- **The larger window.** No change in what it reads. The place is worked out from the canvas's size and camera at each pick. A larger window at the whole-file view spreads the features, so fewer lie at one pixel.
- **The line width control.** It meets one more place. Its width must reach three uses: the drawn layer, `drawnReachPx` and the small layer. If the small layer kept 2 pixels while the map drew 10, a hover would miss a line it stands on. The repair should take the width from one source in `buildLayers.ts`, and that piece needs one test with a wide line.

## 8. Posture

Posture (a), docs/09: changes nothing.
Posture (b), the data plane's admission of a consumer (ADR-019, ADR-020): changes nothing.
Posture (c), the page's calls, its commands and capabilities/: changes nothing.

The human's rule that opening a tool never moves the map is untouched: no camera value is written.

## To the advisor

1. **May the probe of part 5 run?** I recommend yes, as written, without main.
2. **May the repair use one internal of the library,** `layerManager.updateLayers`, with `needsUpdate` beside it? I recommend yes, named in the amendment and in the source, with a test that fails by name if either is missing in another version. The public way waits for the next frame and redraws the whole map at every look.
3. **Lines of very many vertices with nested boxes, such as contours, are not among the seven places.** I recommend one made file of that shape in the rerun after the repair, registered in the form's Amendment 5 before any figure, so that this cost is not found after the merge. Not in the probe: it would not change which repair is tried.
4. **Rerun all 22 ordered places after the repair, or only the dense seven?** I recommend all 22: C12a and C13 were judged on the old path.

## Files read

**Whole**
- In D:/wt-data/sf-repair-1224/a: `tester-report.md`, `t-11-tables.md`, `t-09-run-piece.log`.
- In the piece's `src/canvas`: `pickedHere.ts`, `pickReach.ts`, `pick.ts`, `clickPick.ts`, `buildLayers.ts`, `PICKING.md`.
- On main: the form; ADV-2026-12-23-12, -24, -30 and -34; my earlier paper.
- Library: deck's `deck-picker.js`, `pick-layers-pass.js`, `layers-pass.js`, `query-object.js`, `pick-info.js`, the path and scatterplot layers' code and shaders as far as picking needs them.

**In part**
- `WorkingCanvas.tsx`, `pickResolution.ts` (to `answersBelowPickResolution`), `e2e/several-features.mjs`, `RESULTS.md` (from the second run on), ADR-028 (Amendment 5; two long lines were cut by the search tool).
- docs/01, docs/08 and ADR-010 (rules 1 to 7).
- `deck.js`, `layer.js`, `layer-manager.js`, `data-column.js`; luma's buffer, readback, pipeline and picking code.

**Folders listed:** `@deck.gl/core/dist` with `lib` and `lib/picking`; three layer folders of `@deck.gl/layers/dist`; main's `state/directives`, `docs` and `docs/adr`, the last two by name pattern.

**Not read:** `clickEffect.ts`, `FeatureTab.tsx`, `t-08-run-main.log` (main's figures are from the tester's tables), the bodies of the KNOWN-LIMITATIONS items, the first part of ADR-028.

## Departures from the brief

- Three searches in the piece's checkout went to files the brief does not name: `KNOWN-LIMITATIONS.md` (headings of items 36, 38, 60 and 106, and one unrelated line), and `decodeBatch.ts` (the interface `ResidentBatch` and the start of `decodeBatch`). The third was a search of `limits`-type words in `docs/08_Testing.md` on main, which the brief allows as needed. Nothing here rests on the first.
- I ran nothing. No file was written.

REPORT PATH: state/consults/2026-12-24-several-features-the-cost-at-dense-places-a-repair-named-by-a-probe-architect.md

No call was refused.

---

*Filed by the custodian, whole, as it arrived (23572 bytes, sha256 dc064c108741dce28ff774394445ccab1468205887e0c71b463b4a7f772f3ce9). A consult, no gate; it orders nothing. The probe it writes waits for the advisor's word (ADV-2026-12-22-25).*
