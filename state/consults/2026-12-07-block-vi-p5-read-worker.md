# Block (vi), P5: what the canvas shows for a file with no covering on the build the human sat (2e3cb4a0), and what the line can have been (the worker's read; findings, nothing changed)

*Filed by the custodian through a script from the final message of a worker (Sonnet), asked under ADV-2026-12-07-06 item 12 (`state/directives/2026-12-07-advisor-ruling-adv-2026-12-07-06-amendment-79-of-the-recovery-offer-g3s-four-questions-and-the-marks-on-block-vi.md`); by the facts script its first call was at 2026-12-07T02:40:01.444Z and its last at 2026-12-07T02:41:40.598Z, on claude-sonnet-5-5 alone, its calls Bash 42, SubagentHandback 1. Received before 2026-12-07T02:42:17Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (8156 bytes, sha256 da50157dc50e5a041382adf47971435f5aec24be0a4df88b1e256c2b8afac1d5). One change by script, and no other: each of its 3 cites of a path under a top-level folder followed by a colon and a line is written as the path, a comma and the line; those paths and lines are at 2e3cb4a0, not main. P5 stays graded S2 until the advisor marks it (the ruling's item 12).*

---

Read-only; nothing written, no commit, no build. All code read through `git show` / `git grep` at 2e3cb4a0. Short answer: on that build the first look has no bbox, so it is not refused and it draws; only the later per-tile viewport queries are refused, and they reach the Console and the session log, not the canvas. "A line rendered" is most likely the file's 300 collinear points.

**1. Where the refusal shows**
- **Raised** at `engine/src/stream.rs` (`build_sql`, bbox branch only): `if let Some(view) = q.bbox.as_ref() { let c = self.covering().ok_or_else(|| EngineError::NoCoveringBbox { detail: self.no_covering_bbox_detail(""), })?;`. The detail is "the file's `geo` metadata declares no covering.bbox" (`engine/src/dataset.rs`, `no_covering_bbox_detail`).
- **Wire code**: `kernel/src/skp.rs, lines 2200-2201`: `EngineError::NoCoveringBbox { detail } => { ("no_covering_bbox", vec![("detail", detail.clone())])`.
- **Refused synchronously, before the mint**: `kernel/src/skp.rs, line 1500`, comment: "`ViewportCrsUnidentifiable` and `NoCoveringBbox` return here, synchronously".
- **A query without a bbox is not refused.** `engine/src/stream.rs, lines 1712-1717`: "No bbox: the predicate is the whole `WHERE` clause." The architect consult `state/consults/2026-11-24-files-with-no-covering-bbox-load-by-view-and-the-lod-tiers-architect-consult.md` at 4630fa09 says the same. 4630fa09 is an ancestor of 2e3cb4a0, and 25 commits lie between them. I did not diff them.
- **Shell, first look.** `frontends/shell/src/App.tsx` (the `[admitted]` effect, near 1831): `reportViewportOutcome(session.reissueUnrestricted(null, activeFilterRef.current), admitted.dataset);`. The candidate arm is the default, per `residency/residencyArm.ts` ("`DEFAULT_RESIDENCY_ARM` is `"candidate"`"). `candidateArmSession.ts` `issueUntiledQuery` (near 1304) sends `viewportQuery(dataset, bbox, null, encodeDecU64(BigInt(UNTILED_FIRST_LOOK_ROW_LIMIT)), ...)` with `bbox: null`. The consult gives the limit as 10,000 (`tileGridConstants.ts:185`). This first look is not refused.
- **Shell, per-tile queries.** `streaming/tileViewportStreamManager.ts` `mintAndStart` catch:
  - It calls `logMintRefused(tileKey, err)`, which calls `logSessionEvent("tile-stream-mint-refused", \`${tileKey}: ${code} ${JSON.stringify(fields)}\`)`.
  - `isSessionEndedRefusal` (`streaming/liveTicketSet.ts:80-85`) matches only `SOURCE_CHANGED_CODE` and `SOURCE_COVERAGE_LOST_CODE`, so `engine.no_covering_bbox` does not end the session.
  - The tile state is then deleted and `onTileDropped` is called.
  - Nothing there calls `setViewportRefusal`.
- **Console.** `skp/client.ts:59` `const entry = consoleRecorder.record(request, command);` and `entry.resolveRefused(e)` on any SKP refusal. So each refused `viewport_query` is a Console entry carrying the code. This matches "Error just in the Console".
- **Banner.** `App.tsx` `"attention.viewportRefusal"` (a `.canvas-refusal` with `admission-refusal-code`) is set only through `reportViewportOutcome`'s rejected arm. That arm is fed by the first look and, I did not trace it, the baseline arm's `requestViewport`. It does not receive per-tile refusals.
- **Verdict.** "The canvas then shows a refusal with the code `engine.no_covering_bbox`" is not true of this build.

**2. What the canvas can draw**
- `WorkingCanvas.tsx` sets `deck.setProps({ layers: [...layers, ...highlightResult.layers] })` (line 1378).
- Data layers (`canvas/buildLayers.ts`): `PathLayer` for lines and polygon outlines, `SolidPolygonLayer`, and for points one `ScatterplotLayer` per batch: `radiusUnits: "pixels"`, `getRadius: POINT_RADIUS_PX` (`POINT_RADIUS_PX = 4`), `filled: true`.
- Highlight layers (`canvas/highlightLayers.ts`): selected and inspected rings only, none without a pick.
- A grep of `frontends/shell/src` (non-test) for scale bar, graticule, basemap and extent box found nothing. The only `<canvas>` is `WorkingCanvas.tsx:2439`.
- So a degrees file with no covering can draw through the unrestricted first look, as `ScatterplotLayer` symbols, up to 10,000 rows. The tile queries draw nothing, since each is refused. The consult says "nobody has seen it run" and that the status bar then shows the settled-partial sentence ("Filling has finished for this view — some areas were not loaded; pan or zoom to load them.", `residency/residencyStatus.ts:443`). I did not read that file at 2e3cb4a0 for that sentence.

**3. Candidates for "a line"**
- **A. The file's own points (leading).** `engine/compat-corpus/of-record/scripts/gen_duckdb.py` (the generator at 2e3cb4a0, dated 2026-09-10 in MANIFEST.json) writes: `ST_Point(-3.0 + (i * 0.01), 47.0 + (i * 0.007)) AS geom ... FROM range(0, 300)`.
  - That is 300 points on one straight diagonal, 0.01 in x and 0.007 in y apart.
  - I did not open the fixture, so that it matches the script is an assumption.
  - Drawn by `buildLayers.ts` `ScatterplotLayer`. The 4 px symbols overlap at zoom-to-layer and read as a thick diagonal line.
  - Tell-apart: zoom in. If it is points, the line breaks into separate round dots about 4 px in radius. Hover or click a dot to get a pick readout. At a high zoom only a few dots remain.
- **B. A selection or inspection ring.** `highlightLayers.ts` `ringLayer`. This needs a prior click, so it is unlikely.
- **C. A line from a different layer left on the canvas.** Only a PathLayer from an earlier open could draw a line, and nothing at 2e3cb4a0 makes that likely. This is weak. Tell-apart: open the file in a fresh app start and look at the layers list.
- No code at 2e3cb4a0 draws an outline, extent box, graticule, bounds line or scale bar for a point dataset.

**4. Is the row right as written**
Untrue of the build:
- "The canvas then shows a refusal with the code `engine.no_covering_bbox`" (the refusal is in the Console and session log only, and no banner is set).
- "because ... a viewport query needs one" (true only of a bbox query; the first look is unrestricted).
- "No point is drawn" (the first look draws up to 10,000 rows).

Also true of the same row: the consult at 4630fa09 already says the row "expects a canvas refusal and no point drawn" and that its result line was blank, so it had never been run.

**5. Not settled**
- Whether the fixture on the human's disk matches `gen_duckdb.py`; I did not open it.
- Whether the status bar showed the settled-partial sentence; I did not read it at 2e3cb4a0.
- Whether the first look settled before the human looked; I did not trace the fit.
- The baseline arm's refusal path for a bbox query. The default is the candidate arm, so it is irrelevant here.

**6. Commands run** (all `git`, from C:\dev\spatial-ide, plus reads of the tracked ruling, the script and the evidence-reader table)
- `git grep -n "no_covering_bbox" 2e3cb4a0`
- `git show 2e3cb4a0:engine/src/stream.rs` (lines 1470-1510 and 1710-1718)
- `git show 2e3cb4a0:engine/src/dataset.rs` (lines 1000-1020)
- `git show 2e3cb4a0:kernel/src/skp.rs` (lines 1494-1506 and 2198-2203)
- `git grep` at 2e3cb4a0 for `NoCoveringBbox`, `covering_bbox`, `canvas-refusal`, `attention.*`, `tile-stream-mint-refused`, `new *Layer`, scalebar and graticule patterns, and `POINT_RADIUS_PX`
- `git show 2e3cb4a0:frontends/shell/src/App.tsx` (lines 1585-1700, 1820-1840 and 2455-2540)
- `git show 2e3cb4a0:frontends/shell/src/streaming/tileViewportStreamManager.ts` (lines 270-292 and 940-1010)
- `git show 2e3cb4a0:frontends/shell/src/streaming/liveTicketSet.ts`, `.../skp/client.ts`, `.../diagnostics/log.ts`, `.../canvas/buildLayers.ts` and `.../residency/candidateArmSession.ts` (grep and line ranges)
- `git show 2e3cb4a0:state/consults/2026-11-24-files-with-no-covering-bbox-load-by-view-and-the-lod-tiers-architect-consult.md`
- `git show 2e3cb4a0:engine/compat-corpus/of-record/scripts/gen_duckdb.py` and `.../MANIFEST.json`
- `git ls-tree -r --name-only 2e3cb4a0 frontends/shell/src` and `... engine/compat-corpus`
- `git merge-base --is-ancestor 4630fa09 2e3cb4a0`, `git log --oneline 4630fa09..2e3cb4a0`

REPORT PATH: state/consults/2026-12-07-block-vi-p5-read-worker.md (not written, per the read-only instruction; this message is the report).

No call was refused.
