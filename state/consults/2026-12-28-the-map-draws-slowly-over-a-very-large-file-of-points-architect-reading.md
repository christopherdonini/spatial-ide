READING: the frame time on P, by the code at 82ac49b3f: most likely cause all two million held points drawn as overlapping 8-pixel discs on every frame, in a series that also counts the waits between arriving batches; the code decides it no; first measurement split the gaps Q4 already records by the trace lines between their two ends

"By the code" = [C], "my inference" = [I]. Nothing was run or changed.

**0. What the figure is (read first)**
- [C] Frame stamps come from deck's `onAfterRender` (`recordFrame`, `residencyInstrument.ts`). Deck calls it only when it really draws: `redraw` returns early without a reason (`deck.js`). `q4` (`unplaced-rows-timing.mjs`) takes the differences of consecutive stamps in a step, and a step stays open until rest.
- So a "frame" of Q4 is the gap between two drawings, idle waits included. Once the view has stopped, each arriving batch gives one drawing, and the gap is then the time between arrivals.
- [I] BA: 999 gaps over 20 trials of five pans, each a ten-step drag, is about ten a pan. That is the drag alone, with almost no arrivals. P has 2021, so about half of its gaps are probably not drag gaps. The two series are not like for like.
- [I] Waits alone hardly explain P's median. If P's roughly 1000 drag gaps were as short as BA's, nearly every other gap would have to exceed 241 ms. So some drag gaps on P are probably slow too.

**1. A frame while the view moves and nothing arrives**
- [C] `onViewStateChange` (`WorkingCanvas.tsx`): constant work (threshold, one trace line, camera ref, box, restart of the 120 ms debounce). No `render()`, no `buildLayers`, no loop over rows.
- [C] Deck: `needsRedraw`, `_getDrawLayerParams` and `_drawLayersInViewport` (`layer-manager.js`, `layers-pass.js`) loop over layers. Small parameter objects are made per layer. No attribute is rebuilt and no buffer made. Grows with batches, not with features or vertices.
- [C] Loops over all held rows: none. New layers: none.
- [C] Exception: `frame.maybeRecenter` answers true at a gesture's end after a long move. Then see 2.

**2. What is added**
- **A batch arrives** (`pushTileBatch`), on the main thread, once per batch and not spread:
  - [C] `decodeBatch`, `ingestTileBatch`, `addBatch`: per row of the batch, with a Set and a Map entry per id (`tileResidentSet.ts`).
  - [C] Then one `render()`, at most one per animation frame: a new layer object per held batch, attributes only for the new batch, and **one pass over every held vertex**, `pickResolutionExtentFor`. This is the only loop over all held rows in an ordinary render.
- **A tile is let go:** [C] per id of that tile; its layer is finalized.
- **A plan:** [C] `applyTileViewportContext` grows with tiles held; `render()` only if a tile went.
- **Recentre or fit** (`fitToExtent` calls `forceRecenter`): [C] every batch misses its geometry cache, so a new array per point is made, and all position attributes are rebuilt and uploaded. The trace has two such steps, `fit` and `zoom-to-layer`.
- **Pointer at rest:** [C] nothing per frame. A pointer move with no button down gives one pick at the next frame.
- **How often:** [C] up to 3 tile streams at once. The debounce fires after 120 ms without a tick. [I] If ticks on P come slower than that, plans run inside the drag and arrivals follow, which slows it further.

**3. The graphics card, one frame**
- [C] One `ScatterplotLayer` (P) or `SolidPolygonLayer` (BA) per held batch, one draw call each, plus one per polygon batch when an outline is set. Deck skips nothing outside the view (`_shouldDrawLayer` tests only visibility and a filter that is not set). The layer count is not in the reports; the `layers` trace line carries it.
- [C] P: 2,000,000 instances of a four-corner square, so 8,000,000 vertex runs. BA: about 2,000,000 indexed vertices.
- [C] A point is a disc of radius 4 CSS px at every zoom (`POINT_RADIUS_PX`), blended. The depth test is less-or-equal and each later layer is pulled nearer, so covered discs are still shaded. Points are drawn over one another.
- [I] A disc is about 50 pixels. With all points in view that is about a hundred million blended pixels a frame at a pixel ratio of one. BA's fill covers each pixel about once.
- **Picking:** [C] `pickAsync` is unset, so on WebGL it is synchronous: every pickable layer is drawn again into a one-pixel scissor, then `readPixels` waits for the card. It runs on hover without a button, on pointer-down, on a tap and at the settle re-pick; never on a move with a button down. [I] In Q4 the picks fall before a step's first drawing, so they are hardly in the series.

**4. P against BA**

| Place | Difference | Could it give about 14? |
|---|---|---|
| Blended pixels | many layers of discs against about one | yes, if many points are in view [I] |
| Gaps that are waits | about half on P, about none on BA | yes, for part of the series [I] |
| Work per row at an arrival | about 100 times the rows for the same vertices | yes, on arrival frames only [I] |
| Vertex runs | about 4 to 1 | no, not alone [I] |
| Pass over held vertices per render | same count, more small arrays on P | no, not alone; not run on drag frames [I] |
| Layers and draw calls | unknown | cannot say |
| JavaScript per drag tick | the same | no [C] |

An older measurement helps. The ADR-003 spike's README (M1.5) has 2,000,000 points at about 33 ms and 1,000,000 at the display interval, on an Intel UHD 630. I did not find its disc size, and the card used in Q4 is not in the reports. [I] The count of points alone therefore does not reach 226 to 241 ms; disc area or arrivals must add to it.

**5. Ranking**
1. **Disc drawing on the card.**
   - For: it is the only cost on a pure drag frame that differs greatly; the median argument in 0.
   - Against: invisible in the code; the card and the number of points in view are unknown.
   - Measurement: among Q4's gaps, take those with only `view-state` lines between their ends. About a quarter of a second settles it for the card; about one interval rules it out.
   - Then, to tell disc area from vertex count: repeat with a wide style outline, which enlarges each disc and needs no code. Time that grows with area means pixels.
2. **Arrivals: waits plus main-thread work.**
   - For: the gap counts; the work per row.
   - Against: it cannot slow a drag with no arrivals.
   - Measurement: the same split, for gaps holding a `batch` or `tile-ingest` line. The `[stall-obs]` span gives the `render()` part. Decode and ingest have no span of their own.
3. **Full rebuild at a fit or recentre.**
   - For: it touches every held point; it fits the longest gaps (2192.8 and 2410.7 ms).
   - Against: too rare to move the median.
   - Measurement: `updateAttributesTime` and the span at the `fit` and `zoom-to-layer` steps.

Instruments: the existing ones suffice. The script's recorder already stamps each `[render-trace]` line on the same clock as the frames. It must keep the lines and stamps per step, and also keep the `[stall-obs]` lines it now drops. The kept reports hold only totals, so a new run is needed. Garbage collection (four small arrays per point on P) is possible; no instrument here shows it.

The code cannot decide between 1 and 2, nor say how long any part takes.

**6. Binding documents**
- docs/01, derived rule: "60 fps pan/zoom at 10M features". If the drag-only gaps are slow, P is at odds with it. Today's figure does not prove that by itself.
- docs/08: the budget is one display interval. P's class is "Points | 10M total, defined visible count". No visible count is defined there, so the row is not complete for P. docs/06 says there is no single "10M features" number.
- ADR-010: rules 1 and 3 are kept. Rule 4 already records that a large held buffer is not made cheap by the editing split.
- **Beside the question, ADR-010 rule 6:** deck picks only the first 255 pickable layers (`encodeColor`, `pick-layers-pass.js`) and only warns beyond that. I found no declaration of this limit in the shell. Whether a view reaches it I cannot say; `layerCount` would.
- ADR-028 records its own frame-time gate (G4) as failed in both campaigns, so slow frames in this arm are known. ADR-034 has no line on frame time in what I searched.

**7. Smallest file and view**
The code does not let me say. [I] It should depend on points held times points in view, not on file size, and be worst with the whole extent in view. The spike's bound is for its own card and disc size: 1,000,000 held the interval, 2,000,000 did not.

**8. Roads (none chosen)**
Classes by `governance/AUTONOMY.md` section 40. "Look" = changes how many features are drawn or how they look.

| Road | Touches | Class | Look | Picking contract |
|---|---|---|---|---|
| a. Split the gaps in the script | `unplaced-rows-timing.mjs` | (iii) five-line | no | no |
| b. Keep count and box (points) or extent sum (polygons) per batch | `pickResolution.ts`, `render()` | (iii); in doubt (ii) | no | its input only; the polygon sum may differ in the last bits |
| c. Leave out layers outside the view | `buildLayers.ts`, canvas | (ii): then a camera tick must rebuild the layer list | no | yes: must pick what is drawn |
| d. Flat typed arrays for points | decode, ingest, build, pick | (ii), by size | no | yes: ordinal to id |
| e. Spread arrivals over frames, or decode in a worker | ingest, session | (ii), concurrency | no | no |
| f. Smaller discs when dense | `buildLayers.ts`, KNOWN-LIMITATIONS 35 | (ii) | **yes, the human's** | yes: drawn footprint |
| g. Fewer or aggregated points, or a lower budget for points | engine or shell, status words | (ii) | **yes, the human's** | yes |
| h. Batches with their own origin, partial updates | renderer | (ii), needs an ADR | no | yes |

- Cause 1 is met by c (zoomed in only), f and g. Cause 2 by b, d and e. Cause 3 by d and h.
- ADR-011 speaks of h, and in its fallback of a worker for the rebuild, as an unmeasured direction that binds nothing. It proposes nothing against overlapping discs.

**Security postures** ((a) docs/09; (b) how the data plane admits a consumer, ADR-019 and ADR-020; (c) what the page may call)

| | (a) | (b) | (c) |
|---|---|---|---|
| The reading | changes nothing | changes nothing | changes nothing |
| Roads a, b, c, d, f | changes nothing | changes nothing | changes nothing |
| Road e, spreading only | changes nothing | changes nothing | changes nothing |
| Road e, a worker | cannot say | nothing if the page keeps the socket; else cannot say | cannot say |
| Road g, in the shell | changes nothing | changes nothing | changes nothing |
| Road g, in the engine | cannot say | cannot say | cannot say (a new request may be needed) |
| Road h | cannot say | cannot say | cannot say |

**9. Sentences that change**
- **ADV-2026-12-28-09 item 4, the ordered KNOWN-LIMITATIONS item (not in the read checkout). Hold it, or reword it before it merges.**
  - "a frame took about a quarter of a second" and "It was measured while the view moved" say more than the series shows: it also holds waits after the view stopped.
  - The same holds for "drew a frame in 17 ms" as a comparison, since BA's series is nearly all drag.
  - Words the code supports: "the time from one drawing of the map to the next was 226 to 241 ms at the median, waits for data included".
- **The same ruling, item 2**, and the title of the PLAN node ("while it moves"): same reason.
- **`frontends/shell/RESULTS.md`**, "Unplaced rows held across views": "all frames (n 2021)" and "frame time over all frames" are gaps between drawings. The figures stand; the definition is missing. [I] Its older G4 sections use the same stamps and probably need the same note.
- **Comments:**
  - `averageFeatureExtent` (`pickResolution.ts`) and `averageFeatureExtentRef` (`WorkingCanvas.tsx`) say the pass is the same order of work `buildLayers` does each render. Since the geometry cache it is not: `buildLayers` skips unchanged batches.
  - `debounce.ts`, "zero queries fire" during continuous motion: untrue when ticks come more than 120 ms apart.

**Read whole:** in `src/canvas/`: `buildLayers.ts`, `decodeBatch.ts`, `tileResidentSet.ts`, `tileIngest.ts`, `highlightLayers.ts`, `limits.ts`, `coalesceOncePerFrame.ts`, `offsetFrame.ts`, `PICKING.md`, `extent.ts`, `matchGroups.ts`, `pickResolution.ts`, `tileGridConstants.ts`; `residencyInstrument.ts`, `stallTrace.ts`, `renderTrace.ts`, `debounce.ts`, `unplaced-rows-timing.mjs`; deck.gl 9.3.9 (the lockfile's version): `deck.js`, `layer-manager.js`, `layer.js`, `deck-picker.js`, `layers-pass.js`, `pick-layers-pass.js`, `attribute-manager.js`, `attribute.js`, the scatterplot layer with its two GLSL shaders, `solid-polygon-layer.js`; docs/01, 08, 09; ADR-010, ADR-011; both tester reports, the timed cells' raw lines, ADV-2026-12-28-09.

**In part:** `WorkingCanvas.tsx` (from line 380), `candidateArmSession.ts`, `App.tsx`, `residencyTrace.mjs`, `RESULTS.md`, KNOWN-LIMITATIONS, AUTONOMY section 40, ADR-028, the spike's README. By search only: `tileViewportStreamManager.ts`, `pick.ts`, docs/06, ADR-003, ADR-019, ADR-020, ADR-034, the PLAN node.

**Not read:** `residentSet.ts` (the other arm), the polygon tesselator and shaders, the source of luma.gl (9.3.6), the watchdog, the cells' logs. In `renderer/` the canvas imports only `style-ts/src/style`, which I did not open.

No call was refused. One search named a folder that does not exist (the spike's `src`) and returned an error.

---

*Filed by the custodian as the architect gave it, unchanged.*
