SF BUILD C, FIRST STEP: the filter asked in the picking pass yes; a refused layer not found yes; status empty yes

Written code: none apart from the throwaway edit, which is taken back. HEAD is 16a68645f1093fa3bac778fc93a03264796e2878 and equals origin's branch. Status was empty before and is empty now.

Reading (deck 9.3.9 as installed, core/src/passes and dist/passes):
- pick-layers-pass.ts `_drawPickingBuffer` hands `layerFilter` to `super._render` with `isPicking: true`.
- layers-pass.ts `_shouldDrawLayer` asks `layerFilter(drawContext)` once per root layer id per pass. A refused layer returns false and is not drawn.
- deck-picker passes `this.layerFilter` in both of its pick calls. The dist js says the same.

The edit (full diff in D:/wt-data/sf-build-1222/wc/c-02-throwaway.diff, 2088 bytes), all in WorkingCanvas.tsx:
- `new Deck({...})` gets `layerFilter: ({layer,isPicking}) =>`. It reads `window.__SF_PROBE__` and, in a picking pass, counts `pickCalls` and `pickLayers[layer.id]`. If `layer.id === p.refuse`, it counts `refused` and returns false. Otherwise it returns true. A non-picking call only counts `drawCalls`.
- In the DEV effect, beside `severalFeaturesCost`, it sets `window.__SF_PROBE__ = {refuse:null,pickCalls:0,drawCalls:0,refused:0,pickLayers:{}}`. It also sets `window.__SF_PROBE_PICK__ = (x,y)`, which calls `pickPassAt(x,y,2)` and returns the candidate batch ids, `atLimit`, `leftOut` and the ids of `activeBatches()`.
- The probe script is D:/wt-data/sf-build-1222/wc/c-02-probe.mjs. It is untracked and lives only in wc. It opens `points-cost-1m.parquet` at 1280 x 801. It puts the camera at the pile of 1 (cost site 0) at zoom 3 and picks at the canvas-centre pixel.

The two answers and the counts, verbatim from c-02-probe.log:
- A (filter open): found 1, id `sh_44f87aa604cbe86f83db4dc34918a4de:0`, atLimit false, leftOut false. Batches held 162. pickCalls 324 (two passes times 162 layers), layers asked 162, refused 0.
- Every held batch layer was named in the counted calls: held 162, named 162, everyBatchNamed true, no non-batch layer named.
- B (that layer refused): found 0, pickCalls 162 (one pass, since nothing was found), layers asked 162, the refused layer was asked once, refused 1, leftOut false.
- C (filter open again): found 1, the same id, pickCalls 324, refused 0.
- Verdict line: filterAskedInPickingPass true, refusedLayerNotFound true, foundWithFilterOpen true, everyBatchNamed true.

The run:
- Command, from D:/wt/sf-build-1222/frontends/shell, inside a shared hold: PREFIX `timeout 1500 node D:/wt-data/sf-build-1222/wc/c-02-probe.mjs`. PREFIX is the brief's, written out in full at the head of the command.
- Exit code 0. Log: wc/c-02-probe.log, 1316 bytes. Hold lines: wc/m-01-hold.txt. The hold waited behind the turns of pids 82852 and 22840 (MACHINE_WAITING lines), then MACHINE_HOLD with affinity FFFF, then MACHINE_RELEASED. No code 96 to 99.
- It was the first launch, with no warm-up end at the attach wait.
- Audit log: no output line named it, so none named the path above. The only store line was "the launched app's store is D:\wt-data\sf-build-1222\tmp\spatial-store-Z7lA6F (fresh)".

App checks:
- Before: no spatial-ide-shell.exe, and 0 LISTENING rows on 9223 and 5180.
- After: the same, and no process with `sf-build-1222` in its command line among spatial-ide-shell, msedgewebview2, cmd, node, cargo and rustc. The probe's own `stop()` ended the app, so I killed nothing.
- Log folder <profile>/AppData/Local/dev.spatialide.shell/logs, listed by name only, before and after (wc/c-03-logs-before-run1.txt, wc/c-04-logs-after-run1.txt). One new session log: session-1798004236.log. I did not open it, and its hash was not taken.

Floor check at the start: /c above floor, /d above floor.

Departures and readings:
- (1) The probe used `points-cost-1m` and not a small fixture, so that 162 batch layers could be named. The pile of 1 has one feature, so refusing its single batch finds nothing.
- (2) The filter is asked per root layer. For these points layers the root and the pick layer share an id.
- (3) deck asks again for a depth-2 pick only when the first pass found something. That is why A counts 324 and B counts 162. This bears on part F item 6's pass counts.

Waiting for the custodian's resumption with the final form (steps 3 to 9). Nothing of mine runs.

REPORT PATH: state/consults/gates/2026-12-23-several-features-build-stage-c-worker-report.md

No call was refused.

---

The custodian's note, not the worker's words: the first step of part G of Amendment 3, as it arrived (4470 bytes, sha256 fabba4ceb4f9d97ee312f26779d6d3c964be552a800b2f61937409d16dfa42f0). The path it names is that of the worker's final report, which comes later and stands alone. The step was run before the amendment's commit, as the brief of the piece ordered it; its edit was taken back.
