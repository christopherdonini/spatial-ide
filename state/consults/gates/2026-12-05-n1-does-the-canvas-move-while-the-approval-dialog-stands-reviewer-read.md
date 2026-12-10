*The reviewer's read on N1, whether the canvas moves while the approval dialog stands. Its dispatch is noted at 2026-12-05T21:25:34Z (date -u, the hold note). Filed by the custodian from the agent final message, received before 2026-12-05T21:28:37Z (date -u, the hold note), with the harness's two-space indent removed (14062 bytes, sha256 4c279aaddd644ee133422106aada22181c1fe75884e9a142329fe6ee9d52cd86); the agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-05T21:25:24.412Z to 2026-12-05T21:27:43.158Z, the model claude-opus-5-5 only (45 records); tool_use items Bash 52 as the script counts them over the records (the completion notice figure was not recorded in the hold note, so the counts stand as the script gives them); 26 Bash calls had the main checkout as their starting folder, the shell default; the facts script does not show their commands. No call refused. It is a read for the advisor, not a gate verdict.*

---

CANVAS AT THE DIALOG: moves; ROUTES mouse drag, wheel, double-click, Zoom to layer button, /zoom-to-layer and /zoom-to-selection in the command bar, panel resize (a splitter drag, a Ctrl+B/I/J region toggle, a window resize); keyboard pan through deck's own controller cannot be judged from src

Reviewed: main @ 4c949646322a764027067607f58af2e5a981dc32 (read-only worktree D:/wt/read-1205m)

**Answer 1.** The canvas takes a pan or a zoom while the dialog stands. Nothing at the dialog blocks the canvas's input. Nothing at Publish compares the view box with the box the prepare sent. So for the human's N1 sentence, "current" means current at the click on "Export interactive map…". At Publish it can be out of date, and an operator can reach this in ordinary use with a drag or the wheel. Everything below is paraphrase unless marked verbatim.

**Answer 2. The routes that move the view, and what reaches each while the dialog stands**

The layout first: the dialog sits next to the map, not over it.
- The Export section is a slot inside the Inspector aside: `frontends/shell/src/layout/StudioLayout.tsx:390-419 @ 4c949646` (`region-inspector`, `slots[`section.${section.id}`]`). The map is a separate grid cell: `frontends/shell/src/layout/StudioLayout.tsx:385-387 @ 4c949646` (`<main ... className="region-map" ... tabIndex={0}>`).
- The grid puts `map` and `inspector` in separate columns: `frontends/shell/src/styles.css:33-41 @ 4c949646` (`.app` grid-template-areas). So both are on screen and both take pointer input at the same time.

The routes:
- **Mouse drag, wheel and double-click.** The Deck is built with `controller: true`: `frontends/shell/src/canvas/WorkingCanvas.tsx:2086-2091 @ 4c949646` (`new Deck({... controller: true ...})`). That is the only `controller` setting in src (I searched for it). No code sets it to false or changes it by tool or by dialog state. Each gesture runs `onViewStateChange`: `frontends/shell/src/canvas/WorkingCanvas.tsx:2128-2212 @ 4c949646`. That handler calls `reportViewport(computeAuthoritativeViewportBbox(...))` at :2200-2210. `reportViewport` (:1110-1113) calls `onViewportChanged`. In App that goes to `showBox`, then `viewBox.set(bbox)`: `frontends/shell/src/App.tsx:2396-2398 @ 4c949646` (`showBox`) and `frontends/shell/src/App.tsx:2462-2473 @ 4c949646` (`onViewportChanged`). The double-click zoom goes through the same controller (the comment at `frontends/shell/src/canvas/WorkingCanvas.tsx:2103-2108 @ 4c949646`, `onClick`).
- **Keyboard pan or zoom on the canvas.** Cannot say from src. Whether deck's `controller: true` takes keys, and on which element, is decided inside @deck.gl/core and its input library under node_modules, which this read did not cover. The `<canvas>` element has no tabIndex of its own: `frontends/shell/src/canvas/WorkingCanvas.tsx:2438-2444 @ 4c949646`. Its parent `<main>` has `tabIndex={0}`: `StudioLayout.tsx:385 @ 4c949646`. This gap does not change the answer, because the drag and the wheel already move the view.
- **Zoom to layer, from the button.** The `LayersRow` button sits in the Layers aside: `frontends/shell/src/layout/regionParts.tsx:177-188 @ 4c949646` and `frontends/shell/src/layout/StudioLayout.tsx:375 @ 4c949646`. It runs `runAction("layer.zoomToLayer")`, then `onZoomToLayer`: `frontends/shell/src/layout/StudioLayout.tsx:247 @ 4c949646`. Then `canvasRef.current?.fitToBounds()`: `frontends/shell/src/App.tsx:2233 @ 4c949646`. Then `fitToExtent(bbox, true)`: `frontends/shell/src/canvas/WorkingCanvas.tsx:1618-1634 @ 4c949646`. Then `reportViewport(bboxForFit(...))`: `frontends/shell/src/canvas/WorkingCanvas.tsx:1426-1460 @ 4c949646` (:1453). The only gate is `available("layer.zoomToLayer")`, which is just "a dataset is open": `StudioLayout.tsx:205-206 @ 4c949646`.
- **Zoom to layer and Zoom to selection, from the command bar.** The commands are `zoom-to-layer` and `zoom-to-selection`: `frontends/shell/src/layout/actionRegistry.ts:75,78 @ 4c949646`. Both reach the same `runAction`, which is passed to the bar as `run={runAction}`: `StudioLayout.tsx:349 @ 4c949646`. Zoom to selection goes to `handleZoomToSelection`, then `canvasRef.current?.fitToBbox?.(union)`: `frontends/shell/src/App.tsx:2127-2132 @ 4c949646`. Then `fitToExtent(bbox, true)`: `WorkingCanvas.tsx:1636-1638 @ 4c949646`. It needs a selection: `StudioLayout.tsx:210-211 @ 4c949646`.
- **A resize of the map.** This covers a splitter drag (`StudioLayout.tsx:324-342 @ 4c949646`), a region toggle by Ctrl+B, Ctrl+I or Ctrl+J, and a window resize. The toggle chords are at `actionRegistry.ts:72-74 @ 4c949646`. They are matched by `matchChord` (`actionRegistry.ts:134-145 @ 4c949646`) from the one window `keydown` listener (`StudioLayout.tsx:279-304 @ 4c949646`), and that listener does not check which element holds the focus, so the chords also work with the focus in the dialog's phrase input. A resize keeps the camera's target and zoom but changes the box shown. `onResize` reports the new box through `reportViewport`, `onViewportWithinLastQuery` or `onViewShown`: `frontends/shell/src/canvas/WorkingCanvas.tsx:2116-2127 @ 4c949646`. All three reach `showBox`, then `viewBox.set`: `App.tsx:2422 @ 4c949646`, `App.tsx:2462-2480 @ 4c949646`.

**Answer 3. Is anything at the dialog blocking these routes? Nothing found.**
- The dialog is a plain `div` with `role="dialog" aria-modal="true"`: `frontends/shell/src/publish/PublishDialog.tsx:236 @ 4c949646`. `aria-modal` is an accessibility attribute only; it does not stop input reaching other elements. The component traps no focus, sets no `inert` and blocks no pointer input: `PublishDialog.tsx:181-333 @ 4c949646`, read whole. Its only key handler is Enter on the phrase input (:215-217).
- The CSS places it in the normal flow with a border and no overlay: `frontends/shell/src/styles.css:917-929 @ 4c949646` (`.publish-dialog`). Its comment says, verbatim: "never an absolute/fixed overlay".
- I searched src for `inert`, `pointer-events`, `pointerEvents`, focus-trap and `aria-modal`. The only `pointer-events: none` is on `.hover-readout` (`styles.css:551-562 @ 4c949646`), and it blocks nothing. No code passes the dialog's state to `WorkingCanvas`: its props at `App.tsx:2400-2481 @ 4c949646` carry no export or dialog flag.
- `handleExportRunning` (`frontends/shell/src/App.tsx:1288-1306 @ 4c949646`) takes a consumer on the resource and cancels the table stream. It does nothing to the canvas or the camera.

**Answer 4. Would anything at Publish notice a moved view? No.**
- The view box is read once, when the prepare starts: `getViewBox()` in `runPrepare`, `frontends/shell/src/publish/PublishPanel.tsx:410-436 @ 4c949646` (:411). The resulting `scopeInput` is sent to the host in `publishPrepare(...)` at :430. The doc on `getViewBox` says it is read at call time: `PublishPanel.tsx:328-331 @ 4c949646`.
- At Publish, `executeInStagedScope` (`PublishPanel.tsx:513-523 @ 4c949646`) calls only `checkStagedScope(stagedScopeRef.current)`, and then `publishExecute(attemptId, typedPhrase)`. `publishExecute` sends no box: `frontends/shell/src/publish/client.ts:61-64 @ 4c949646` (`invoke("binding_publish_execute", { attemptId, typedPhrase })`). `getViewBox` is not read again on this path.
- `checkStagedExportScope` (`frontends/shell/src/App.tsx:2142-2146 @ 4c949646`) compares `resolveScope(...)` results with `checkScope`. `ResolvedScope` has five fields: view id, resource, generation, filter as applied, and selection (`frontends/shell/src/workspace/scope.ts:27-34 @ 4c949646`). `checkScope` compares only those (`scope.ts:74-85 @ 4c949646`). The module's own doc rules the camera out, verbatim: "The camera is not one of them, so a pan never refuses an action." (`frontends/shell/src/workspace/scope.ts:10 @ 4c949646`).
- So the export uses the box from the click on Export interactive map…, and a pan, zoom or resize made while the dialog stands does not refuse the Publish and does not change the box sent.

Side note for the architect, outside the question: closing the Inspector (Ctrl+I) only hides the aside with `hidden`, so the dialog stays mounted but out of sight (`styles.css:53-55`, `StudioLayout.tsx:390 @ 4c949646`). The map then widens, which is the resize route above.

Commands run, one per line:
git --no-optional-locks -C D:/wt/read-1205m log -1 --format=%H; ls D:/wt/read-1205m/frontends/shell/src D:/wt/read-1205m/frontends/shell/src/publish D:/wt/read-1205m/frontends/shell/src/canvas
cd D:/wt/read-1205m/frontends/shell/src && wc -l publish/PublishPanel.tsx publish/PublishDialog.tsx App.tsx canvas/WorkingCanvas.tsx styles.css && grep -n "publish-dialog\|publish-panel\|pointer-events\|overlay\|inert\|position: fixed\|z-index" styles.css
cat -n D:/wt/read-1205m/frontends/shell/src/publish/PublishDialog.tsx
sed -n '540,620p;800,935p' D:/wt/read-1205m/frontends/shell/src/styles.css
cat -n D:/wt/read-1205m/frontends/shell/src/publish/PublishPanel.tsx (the tool kept only a 2 KB preview; I did not open the saved overflow file)
cd D:/wt/read-1205m/frontends/shell/src && grep -n "checkScope\|checkStagedExportScope\|bbox\|Bbox\|viewBox\|currentView\|\"current\"\|ScopeCheck\|stage\|Stage" publish/PublishPanel.tsx | head -120
sed -n '320,782p' D:/wt/read-1205m/frontends/shell/src/publish/PublishPanel.tsx | cat -n | sed 's/^ *\([0-9]*\)/\1+319/' | head -0; awk 'NR>=320 && NR<=782 {printf "%d\t%s\n", NR, $0}' D:/wt/read-1205m/frontends/shell/src/publish/PublishPanel.tsx
cd D:/wt/read-1205m/frontends/shell/src && grep -n "checkScope\|checkStagedExportScope\|stageScope\|checkStagedScope\|resolveScope\|viewBox\|showBox\|<PublishPanel\|<WorkingCanvas\|exportRunning\|ExportRunning\|inert\|zoomToLayer\|fitTo\|recentre\|onViewportChanged\|onViewShown" App.tsx | head -100
cd D:/wt/read-1205m/frontends/shell/src && awk 'NR>=2100 && NR<=2260 {printf "%d\t%s\n", NR, $0}' App.tsx
cd D:/wt/read-1205m/frontends/shell/src && wc -l workspace/scope.ts && awk '{printf "%d\t%s\n", NR, $0}' workspace/scope.ts
cd D:/wt/read-1205m/frontends/shell/src && grep -n "controller\|onViewStateChange\|addEventListener\|onWheel\|onPointer\|onMouse\|onKey\|keyboard\|dragPan\|scrollZoom\|fitToBounds\|fitToBbox\|ResizeObserver\|resize\|disabled\|interactive" canvas/WorkingCanvas.tsx | head -80
cd D:/wt/read-1205m/frontends/shell/src && awk 'NR>=2060 && NR<=2200 {printf "%d\t%s\n", NR, $0}' canvas/WorkingCanvas.tsx
cd D:/wt/read-1205m/frontends/shell/src && grep -rn "controller" --include=*.tsx --include=*.ts . | grep -v "\.test\." | grep -v "^./canvas/WorkingCanvas.tsx:\(98\|482\|2091\|2095\|2131\|2136\|2137\|2175\)" | head -30; echo ---; grep -rn "inert\|pointer-events\|pointerEvents\|aria-modal\|focus-trap\|focusTrap" --include=*.tsx --include=*.ts --include=*.css . | grep -v "\.test\." | head -40
cd D:/wt/read-1205m/frontends/shell/src && ls layout; grep -n "section.export\|region.canvas\|region.map\|onZoomToLayer\|onZoomToSelection\|onRevealExport\|overlays\|keydown\|onKeyDown" layout/*.tsx layout/*.ts | grep -v "\.test\." | head -50
cd D:/wt/read-1205m/frontends/shell/src && awk 'NR>=195 && NR<=420 {printf "%d\t%s\n", NR, $0}' layout/StudioLayout.tsx
cd D:/wt/read-1205m/frontends/shell/src && grep -n "region-map\|region-inspector\|grid-template\|\.app {" styles.css | head;
cd D:/wt/read-1205m/frontends/shell/src && awk 'NR>=20 && NR<=125 {printf "%d\t%s\n", NR, $0}' styles.css
cd D:/wt/read-1205m/frontends/shell/src && awk 'NR>=1280 && NR<=1345 {printf "%d\t%s\n", NR, $0}' App.tsx
cd D:/wt/read-1205m/frontends/shell/src && awk 'NR>=2385 && NR<=2500 {printf "%d\t%s\n", NR, $0}' App.tsx
cd D:/wt/read-1205m/frontends/shell/src && awk 'NR>=1605 && NR<=1645 {printf "%d\t%s\n", NR, $0}' canvas/WorkingCanvas.tsx; echo ----; awk 'NR>=2198 && NR<=2240 {printf "%d\t%s\n", NR, $0}' canvas/WorkingCanvas.tsx
cd D:/wt/read-1205m/frontends/shell/src && grep -n "function reportViewport\|const reportViewport\|function fitToExtent\|const fitToExtent" canvas/WorkingCanvas.tsx; grep -n "zoomToLayer\|selection.zoomTo\|chord:" layout/actionRegistry.ts | head -30
cd D:/wt/read-1205m/frontends/shell/src && awk 'NR>=1100 && NR<=1125 {printf "%d\t%s\n", NR, $0}' canvas/WorkingCanvas.tsx; echo ---; awk 'NR>=1426 && NR<=1475 {printf "%d\t%s\n", NR, $0}' canvas/WorkingCanvas.tsx
cd D:/wt/read-1205m/frontends/shell/src && grep -n "tabIndex\|<canvas\|keyboard" canvas/WorkingCanvas.tsx; grep -rn "keyboard" --include=*.ts --include=*.tsx canvas layout | grep -v "\.test\." | head
cd D:/wt/read-1205m/frontends/shell/src && grep -n "export function publishExecute\|export async function publishExecute\|export function publishPrepare\|export async function publishPrepare" -A6 publish/client.ts | head -40
cd D:/wt/read-1205m/frontends/shell/src && grep -n "export function matchChord" -A14 layout/actionRegistry.ts; awk 'NR>=175 && NR<=190 {printf "%d\t%s\n", NR, $0}' layout/regionParts.tsx
cd D:/wt/read-1205m/frontends/shell/src && awk 'NR>=2432 && NR<=2447 {printf "%d\t%s\n", NR, $0}' canvas/WorkingCanvas.tsx

Files read (all under D:/wt/read-1205m/frontends/shell/src/):
- publish/PublishDialog.tsx: whole (1-333)
- publish/PublishPanel.tsx: lines 1-34 (the preview), 320-782, and grep hits
- publish/client.ts: lines 31-37, 61-67 and 132-138 (grep with context)
- workspace/scope.ts: whole (1-85)
- App.tsx: lines 1280-1345, 2100-2260 and 2385-2500, plus grep hits
- canvas/WorkingCanvas.tsx: lines 1100-1125, 1426-1475, 1605-1645 and 2060-2240, lines 2432-2447, plus grep hits
- layout/StudioLayout.tsx: lines 195-420, plus grep hits
- layout/actionRegistry.ts: lines 134-145, plus grep hits (lines 72-90 of the action table)
- layout/regionParts.tsx: lines 175-190
- styles.css: lines 20-125, 540-620 and 800-935, plus grep hits
- Directory listings of src/, src/publish/, src/canvas/ and src/layout/

I read nothing outside D:/wt/read-1205m, and nothing under node_modules, so deck's controller internals were not read.

REPORT PATH: state/consults/gates/2026-12-05-n1-does-the-canvas-move-while-the-approval-dialog-stands-reviewer-read.md

No call was refused.
