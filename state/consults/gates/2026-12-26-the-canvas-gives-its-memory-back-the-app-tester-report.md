THE CANVAS GIVES ITS MEMORY BACK, THE APP at 6906e8d86: base contexts 4, canvases 4, listeners 4; head 1, 1, 1 and 1, 1, 1; the map follows size yes and ratio no at the base, yes and no at the head; development build 1, 1, 1; regression green, reopen green; opens admitted 16 of 16; windows lost none; floors held yes

**Read first**
- **The pixel ratio did not move the canvas, at the base or at the head.** `devicePixelRatio` in the page went from 1 to 1.5 and back, and the canvas's `width` and `height` stayed 828 by 792. Form §5 says of a base like this: that change says nothing about the head, and C2's ratio half stays unproven until another way to make it is found. §5 also lists "a living map that does not follow its size or its pixel ratio" as a stop. I went on, as the brief says for the base case. The reading is for you and the advisor. The listeners did hear the change (new queries were set, see below). Why the buffer did not change is not determined by these runs. A grep found no `useDevicePixels` in the canvas file.
- **One page error on the development build.** It was printed before "page ready" and before the first open, so not at a replacement. Verbatim: `PAGE-ERROR|console|Failed to load resource: the server responded with a status of 404 (Not Found)`. The message does not name the resource. No base run on a development build exists to compare with.
- **The app's log was only partly readable**, see "What the runs do not show".

**Model and hand-off:** I observe myself as Sonnet 5.6 (`claude-sonnet-5-6`). I know of no model override. There was no context handoff. Usage figures are not at hand.

**The four failure classes, for this harness**
1. **The product's interface:** opens go through the app's `openPath` hook and counts through `residentCounts`. The file dialog is not exercised.
2. **Claims point to existing files:** every figure below is from a log in D:\wt-data\canvasfree-runs-1226\t.
3. **Lines describe this commit:** the base is 875eae48301cd4057a6c2ba728810f48991da146 and the head is 6906e8d86bfb87943cae9da29b32c915c98d6af3.
4. **Runs reach their assertion:** every driver run printed its `COUNT` and `LISTENERS` lines, and both suites printed their summary. The driver itself asserts only what ends a run.

**Runs against §5**

| Run | Where | Predicted | Measured (contexts, canvases, listeners) | Window stayed | Log |
|---|---|---|---|---|---|
| A1 | base, measure build | 4, 4, 4 | 4, 4, 4; after A3 4, 4, 4 | yes | t-09-run-A1.log |
| A2, life 1 | head, measure build | 1, 1, 1 | 1, 1, 1; after A3 1, 1, 1 | yes | t-11-run-A2-1.log |
| A2, life 2 | head, measure build | 1, 1, 1 | 1, 1, 1 | yes | t-13-run-A2-2.log |
| A3 | base and head | width and height change each time; listeners stay | size: changed at both. Ratio: **not changed at either, prediction not met**. Listeners stayed (4 and 1) | yes | t-09, t-11 |
| warm-up | head, development build | none | launched, page ready | yes | t-16-warmup.log |
| A4 | head, development build | 1, 1, 1 and follows size | 1, 1, 1, follows size | yes | t-17-run-A4.log |
| A5 regression | head | pass | 17 PASS, 0 FAIL, `NET'` INFO, rc=0 | yes | t-19-regression.log |
| A5 reopen | head | pass | 12 PASS, 0 FAIL, rc=0 | yes | t-21-reopen.log |

Each driver life started on a fresh empty store under D:\wt-data\canvasfree-runs-1226\tmp.

**Opens** (every answer was `{"kind":"admitted"}`; "limit" means the quiet wait ended at its 120 s limit, "quiet" means it ended by quiet)

| Open | File | A1 base | A2 life 1 | A2 life 2 | A4 dev |
|---|---|---|---|---|---|
| 1 | A | 400000, limit | 400000, limit | 400000, limit | 400000, limit |
| 2 | A | 400000, limit | 400000, limit | 400000, limit | 400000, limit |
| 3 | B | 9121, quiet | 10960, quiet | 7110, quiet | 4632, quiet |
| 4 | A | 400000, limit | 400000, limit | 400000, limit | 400000, limit |

The figures are `totalResidentFeatures`. Every open of A ended at the limit, at base and head alike.

**Steps of A3 and A4** (canvas `width` x `height`, before to after)

| Run | Window made larger | Ratio 1 to 1.5 | Ratio put back | Listeners noted / living after the second collection |
|---|---|---|---|---|
| A1 base | 668x712 to 828x792 | 828x792 to 828x792 | 828x792 to 828x792 | 12 / 4 |
| A2 life 1 head | 668x712 to 828x792 | 828x792 to 828x792 | 828x792 to 828x792 | 6 / 1 |
| A2 life 2 head | 668x712 to 828x792 | not run | not run | not taken |
| A4 dev | 668x712 to 828x792 | not run | not run | not taken |

The page saw every change. The inner size went from 1280x800 to 1440x880. Before A3, noted and living were 4 and 4 at the base, and 4 noted and 1 living at the head.

**Page errors:** none in A1 or either life of A2. One in A4, quoted above.

**The builds** (all rc=0, no tracked change afterwards)
- Base and head `npm run build:measure`: t-01-build-base.log and t-08-build-head.log. The compiler line is not in those logs. It is in each target's `release/build/libduckdb-sys-*/output`, verbatim at base and head: `CXX_x86_64-pc-windows-msvc = Some(clang-cl)`.
- Head debug `cargo build --no-default-features --locked`: t-15-build-debug.log.

**The driver**
- Source: D:\wt-data\memrun2-1226\t\t-04-memrun-drive.mjs, sha256 `151c01221f2de48a0ce2802f719c1229059dbb0ff7264ecfdb46b5fdcb3a8d18`, the same before and after.
- Copy used: D:\wt-data\canvasfree-runs-1226\t\t-02-memrun-drive.mjs, sha256 `15881310511acc2c7165872cb3f2d1516df03739fa4a521d76a5642c4006d42a`, the same before the first run and after the last.

The whole difference:

```diff
--- D:/wt-data/memrun2-1226/t/t-04-memrun-drive.mjs	2026-12-26 06:22:06.570297800 +0100
+++ t-02-memrun-drive.mjs	2026-12-26 14:13:17.883774900 +0100
@@ -5,26 +5,29 @@
 // A copy of D:/wt-data/memrun-1226/t/t-04-memrun-drive.mjs (read only) with the changes named in the brief.
 // No filter, no Cancel, no drag, no click, no reload; the residency instrument is left as the app starts it (read back, never set).
 // It asserts nothing but what ends the run: it prints what the page said.
-// Usage: node t-04-memrun-drive.mjs <checkout's frontends/shell folder> <same-page|second> <time limit in seconds>
+// THE-CANVAS-GIVES-ITS-MEMORY-BACK section 5: a copy of D:/wt-data/memrun2-1226/t/t-04-memrun-drive.mjs, its second life, with the changes the form lists.
+// Usage: node t-02-memrun-drive.mjs <checkout's frontends/shell folder> <measure|dev> <time limit in seconds> <a3|size>, with MR_RUN, MR_APPOUT and CARGO_TARGET_DIR set
 import { pathToFileURL } from "node:url";
 import { closeSync, openSync, readSync, statSync, writeFileSync } from "node:fs";
-import { readSamples, valueAt } from "./t-08-values.mjs";
 
 const SHELL = process.argv[2];
-const MODE = process.argv[3];
+const KIND = process.argv[3];
 const LIMIT_S = Number(process.argv[4]);
+const STEPS = process.argv[5];
 const RUN = process.env.MR_RUN;
-const SAMPLER = process.env.MR_SAMPLER;
-const T = "D:/wt-data/memrun2-1226/t";
-const EXE = "D:/wt-targets/twin4-1224/release/spatial-ide-shell.exe";
-const FILE_H = "D:\\wt-data\\applypan-1222\\files\\H.parquet";
+const T = "D:/wt-data/canvasfree-runs-1226/t";
+const EXE = `${process.env.CARGO_TARGET_DIR}/release/spatial-ide-shell.exe`;
+const LAUNCHED_AS = KIND === "dev" ? "npx" : EXE;
+const FILE_A = "D:\\wt-data\\applypan-1222\\files\\H.parquet";
+const FILE_B = "D:\\wt-data\\canvasfree-runs-1226\\in\\polygons-100k.parquet";
+const OPEN_FILES = [FILE_A, FILE_A, FILE_B, FILE_A];
 const REST_MS = 30000;
-const APPOUT = { N1: "t-18-appout-N1.log", N1b: "t-19-appout-N1b.log" }[RUN];
-if (!SHELL || !["same-page", "second"].includes(MODE) || !(LIMIT_S > 0) || !APPOUT || (MODE === "second" && !SAMPLER)) {
-  console.log("DRIVER-ERROR|usage: <shell folder> <same-page|second> <seconds>, with MR_RUN set to N1 or N1b (and MR_SAMPLER for second)");
+const APPOUT = process.env.MR_APPOUT;
+if (!SHELL || !["measure", "dev"].includes(KIND) || !["a3", "size"].includes(STEPS) || !(LIMIT_S > 0) || !APPOUT || !RUN || !process.env.CARGO_TARGET_DIR) {
+  console.log("DRIVER-ERROR|usage: <shell folder> <measure|dev> <seconds> <a3|size>, with MR_RUN, MR_APPOUT and CARGO_TARGET_DIR set");
   process.exit(3);
 }
-const OPENS = MODE === "second" ? 4 : 8;
+const OPENS = OPEN_FILES.length;
 
 // ---- what is printed at a loss of the window (copied) ----
 // The launch call of lib.mjs is passed on unchanged; its handle is kept so that its exit can be read.
@@ -34,7 +37,7 @@
 let launchedChild = null;
 childProcess.spawn = function (...a) {
   const c = realSpawn.apply(this, a);
-  if (a[0] === EXE) launchedChild = c;
+  if (a[0] === LAUNCHED_AS) launchedChild = c;
   return c;
 };
 syncBuiltinESMExports();
@@ -58,12 +61,12 @@
   })());
 }
 
-const APPLOG = `${SHELL}/e2e/out/measure-app.log`;
+const APPLOG = `${SHELL}/e2e/out/${KIND === "dev" ? "app" : "measure-app"}.log`;
 const sizeOf = (p) => { try { return statSync(p).size; } catch { return 0; } };
 const appLogBefore = sizeOf(APPLOG);
 
 const lib = await import(pathToFileURL(SHELL + "/e2e/lib.mjs").href);
-const { attachOrLaunchExe } = lib;
+const { attachOrLaunch, attachOrLaunchExe } = lib;
 
 const emit = (s) => console.log(s);
 const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
@@ -121,7 +124,7 @@
   }
 }
 
-async function extraPrints(cdp, label) {
+async function extraPrints(cdp, page, label) {
   await cdp.send("HeapProfiler.collectGarbage");
   const restStart = new Date().toISOString();
   await sleep(REST_MS);
@@ -133,10 +136,12 @@
   const canvases = await living(cdp, "HTMLCanvasElement", length);
   const states = await living(cdp, "WebSocket", "function () { return Array.from(this, (s) => s.readyState); }");
   emit(`COUNT|${label}|contexts=${contexts}|canvases=${canvases}|sockets=${states.length}|socket readyStates=${JSON.stringify(states)}`);
+  const listeners = await page.evaluate(COUNT_LISTENERS);
+  emit(`LISTENERS|${label}|${JSON.stringify(listeners)}`);
   return { contexts, canvases, sockets: states.length };
 }
 
-// ---- the second life: the wrap, the listeners taken away, the fall, the observers ----
+// ---- the wrap ----
 // Every call is handed on unchanged. Each query and each change listener is noted by WeakRef alone, with the number of the open it was added in.
 const WRAP = () => {
   if (window.__MM) return { ok: false, why: "already wrapped" };
@@ -156,89 +161,83 @@
   return { ok: true };
 };
 
-// The listeners noted before the newest open are those of the canvases before the newest; the newest canvas keeps its own.
-const TAKE_AWAY = () => {
+// The living listeners, counted without being touched: nothing is removed, and only numbers leave the page.
+const COUNT_LISTENERS = () => {
   const m = window.__MM;
-  let lived = 0, taken = 0;
-  const each = m.listeners.map((e) => {
-    const q = e.q.deref(), fn = e.fn.deref();
-    const alive = !!(q && fn);
-    if (alive) lived += 1;
-    const away = alive && e.open < m.open;
-    if (away) { q.removeEventListener("change", fn); taken += 1; }
-    return { open: e.open, alive, takenAway: away };
-  });
-  return { newestOpen: m.open, queriesNoted: m.queries.length, queriesLiving: m.queries.filter((w) => w.deref() !== undefined).length, listenersNoted: m.listeners.length, listenersLiving: lived, listenersTakenAway: taken, each };
-};
-
-// A fall: in the renderer or the graphics process, the value at 4-after-listeners lies below the one at 4-after-collection by at least half of that process's mean step between points 1 and 4.
-function decideFall(contexts) {
-  const mb = (x) => (x / 1048576).toFixed(1);
-  try {
-    const samples = readSamples(SAMPLER);
-    let fall = false;
-    for (const k of ["renderer", "gpu-process"]) {
-      const at = (label) => { const r = valueAt(samples, k, restEnds.get(label)); if (!r) throw new Error(`no value of ${k} at ${label}`); return r.priv; };
-      const p1 = at("1"), p4 = at("4"), before = at("4-after-collection"), after = at("4-after-listeners");
-      const step = (p4 - p1) / 3;
-      const falls = after < before && before - after >= step / 2;
-      emit(`FALL|${k}|MB at 4-after-collection=${mb(before)}|MB at 4-after-listeners=${mb(after)}|mean step MB (points 1 to 4)=${mb(step)}|falls=${falls}`);
-      if (falls) fall = true;
-    }
-    emit(`FALL|decision=${fall ? "fall" : "no fall"}|by the sampler's log`);
-    return fall;
-  } catch (e) {
-    const fall = !(contexts > 1);
-    emit(`FALL|the sampler's log could not be read: ${String(e.message).split("\n")[0]}|living contexts=${contexts}|decision=${fall ? "fall" : "no fall"}`);
-    return fall;
+  const livingByOpen = {};
+  let living = 0;
+  for (const e of m.listeners) {
+    if (e.q.deref() !== undefined && e.fn.deref() !== undefined) { living += 1; livingByOpen[e.open] = (livingByOpen[e.open] ?? 0) + 1; }
   }
-}
+  return { queriesNoted: m.queries.length, queriesLiving: m.queries.filter((w) => w.deref() !== undefined).length, listenersNoted: m.listeners.length, listenersLiving: living, livingByOpen };
+};
 
-async function observersStep(cdp) {
-  const cut = "function () { for (const o of this) o.disconnect(); return this.length; }";
-  const resize = await living(cdp, "ResizeObserver", cut);
-  const intersection = await living(cdp, "IntersectionObserver", cut);
-  emit(`OBSERVERS|disconnected|ResizeObserver=${resize}|IntersectionObserver=${intersection}|wall=${new Date().toISOString()}`);
-  await extraPrints(cdp, "4-after-observers");
+// ---- the changes of size and of the pixel ratio (A3, A4) ----
+const READ_CANVAS = () => {
+  const all = document.querySelectorAll("canvas.working-canvas");
+  const c = all[0];
+  return { canvases: all.length, width: c?.width ?? null, height: c?.height ?? null, clientWidth: c?.clientWidth ?? null, clientHeight: c?.clientHeight ?? null, ratio: window.devicePixelRatio, innerWidth: window.innerWidth, innerHeight: window.innerHeight };
+};
+const FRAMES = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(true))));
+async function step(page, name, act, pageChanged) {
+  const before = await page.evaluate(READ_CANVAS);
+  await act();
+  let changed = true;
+  try { await page.waitForFunction(pageChanged, before, { timeout: 10000 }); } catch { changed = false; }
+  await page.evaluate(FRAMES);
+  await sleep(2000);
+  await page.evaluate(FRAMES);
+  const after = await page.evaluate(READ_CANVAS);
+  emit(`STEP|${name}|page saw the change=${changed}|before=${JSON.stringify(before)}|after=${JSON.stringify(after)}|canvas width or height changed=${before.width !== after.width || before.height !== after.height}`);
 }
+const INNER_CHANGED = (b) => window.innerWidth !== b.innerWidth || window.innerHeight !== b.innerHeight;
+const RATIO_CHANGED = (b) => window.devicePixelRatio !== b.ratio;
 
-let session = null; let rc = 0; let admitted = 0;
+let session = null; let rc = 0; let admitted = 0; let pageErrors = 0;
 const watchdog = setTimeout(async () => { emit(`DRIVER-ERROR|time limit ${LIMIT_S} s reached`); ending = true; try { await session?.stop(); } catch {} process.exit(2); }, LIMIT_S * 1000);
 try {
-  emit(`MR|run=${RUN}|mode=${MODE}|shell=${SHELL}|T0=${new Date().toISOString()}`);
-  session = await attachOrLaunchExe(EXE, { timeoutMs: 300_000 });
+  emit(`MR|run=${RUN}|kind=${KIND}|steps=${STEPS}|shell=${SHELL}|T0=${new Date().toISOString()}`);
+  session = KIND === "dev" ? await attachOrLaunch({ timeoutMs: 300_000 }) : await attachOrLaunchExe(EXE, { timeoutMs: 300_000 });
   emit(`MR|launched=${session.launched}`);
   if (!session.launched) throw new Error("attached to an app this driver did not launch");
   const page = session.page;
+  page.on("pageerror", (e) => { pageErrors += 1; emit(`PAGE-ERROR|uncaught|${String(e?.stack ?? e).replace(/\r?\n/g, " // ")}`); });
+  page.on("console", (m) => { if (m.type() === "error") { pageErrors += 1; emit(`PAGE-ERROR|console|${m.text().replace(/\r?\n/g, " // ")}`); } });
   page.on("close", () => lossReport("event: page close"));
   page.on("crash", () => lossReport("event: page crash"));
   page.context().on("close", () => lossReport("event: context close"));
   session.browser.on("disconnected", () => lossReport("event: browser disconnected"));
   await page.waitForFunction(HOOKS_READY, null, { timeout: 60000 });
   emit(`MR|page ready|url=${page.url()}|wall=${new Date().toISOString()}`);
-  if (MODE === "second") emit(`MR|wrap|${JSON.stringify(await page.evaluate(WRAP))}`);
+  emit(`MR|wrap|${JSON.stringify(await page.evaluate(WRAP))}`);
   await point(page, 0, "none (no file open)");
   for (let n = 1; n <= OPENS && !lost; n++) {
-    if (MODE === "second") await page.evaluate((k) => { window.__MM.open = k; }, n);
-    emit(`MR|${n}|open begins|wall=${new Date().toISOString()}`);
-    const opened = await page.evaluate((x) => window.__SPATIAL_E2E__.openPath(x), FILE_H);
+    await page.evaluate((k) => { window.__MM.open = k; }, n);
+    emit(`MR|${n}|open begins|file=${OPEN_FILES[n - 1]}|wall=${new Date().toISOString()}`);
+    const opened = await page.evaluate((x) => window.__SPATIAL_E2E__.openPath(x), OPEN_FILES[n - 1]);
     const answer = JSON.stringify(opened);
     emit(`MR|${n}|openPath answer whole|${answer}|wall=${new Date().toISOString()}`);
     if (!(opened && opened.kind === "admitted")) { emit(`MR|${n}|the open was not admitted; the run ends`); rc = 4; break; }
     admitted += 1;
     emit(`MR|${n}|quiet=${JSON.stringify(await quiet(page, 120000, 3000))}`);
+    const resident = await page.evaluate(() => window.__SPATIAL_E2E__.residentCounts());
+    emit(`MR|${n}|residentCounts=${JSON.stringify(resident)}`);
+    if (!(resident && resident.totalResidentFeatures > 0)) { emit(`MR|${n}|no feature is resident; the run ends`); rc = 4; break; }
     await point(page, n, answer);
   }
   if (rc === 0 && !lost) {
     const cdp = await page.context().newCDPSession(page);
-    if (MODE === "same-page") {
-      await extraPrints(cdp, "8-after-collection");
-    } else {
-      await extraPrints(cdp, "4-after-collection");
-      emit(`LISTENERS|${JSON.stringify(await page.evaluate(TAKE_AWAY))}|wall=${new Date().toISOString()}`);
-      const counts = await extraPrints(cdp, "4-after-listeners");
-      if (decideFall(counts.contexts)) emit("OBSERVERS|the step is not made: a fall shows after the listeners were taken away");
-      else await observersStep(cdp);
+    await extraPrints(cdp, page, "4-after-collection");
+    await step(page, "size-larger", async () => {
+      const { windowId } = await cdp.send("Browser.getWindowForTarget");
+      const { bounds } = await cdp.send("Browser.getWindowBounds", { windowId });
+      await cdp.send("Browser.setWindowBounds", { windowId, bounds: { width: bounds.width + 160, height: bounds.height + 80, windowState: "normal" } });
+    }, INNER_CHANGED);
+    if (STEPS === "a3") {
+      const ratio = await page.evaluate(() => window.devicePixelRatio);
+      await step(page, "ratio-changed", () => cdp.send("Emulation.setDeviceMetricsOverride", { width: 0, height: 0, deviceScaleFactor: ratio + 0.5, mobile: false }), RATIO_CHANGED);
+      await step(page, "ratio-put-back", () => cdp.send("Emulation.clearDeviceMetricsOverride"), RATIO_CHANGED);
+      await extraPrints(cdp, page, "4-after-A3");
     }
   }
 } catch (e) {
@@ -249,7 +248,7 @@
 } finally {
   clearTimeout(watchdog);
   await Promise.all(lossReports);
-  emit(`MR|opens admitted=${admitted}|window lost=${lost}|wall=${new Date().toISOString()}`);
+  emit(`MR|opens admitted=${admitted}|window lost=${lost}|page errors=${pageErrors}|wall=${new Date().toISOString()}`);
   ending = true;
   try { await session?.stop(); } catch (e) { emit(`STOP-ERROR|${e.message}`); }
   // this run's own part of the app's output, which lib.mjs appends to the checkout's e2e/out/measure-app.log
```

**What the runs do not show**
- What §5 lists: the installer's build, the file dialog, another system, the collector without forcing, short memory, `Deck` objects, layers and rows, cases 3, 6 and 13, and a `finalize` that throws.
- That the map on the screen follows the pixel ratio.
- Pixels, apart from what the regression suite reads.
- Anything about memory. None was sampled and no figure is given.
- **Errors in the app's own logs.** For the measure-build runs, the app's captured output is 277 bytes a run (t-10, t-12, t-14), three start-up lines and no error. For A4 it is 0 bytes (t-18; the checkout's `e2e/out/app.log` was empty), so the development app's output was not captured. The app's session log is in its own log folder, which is off limits, and I did not read it.

**Hold lines and exit codes**
- m-01 to m-10 in the `t` folder, one per heavy call: base build, head build, A1, A2 life 1, A2 life 2, debug build, warm-up, A4, regression, reopen.
- Each reads `MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF`, then `/c above floor` and `/d above floor` before and after, then `MACHINE_RELEASED project=SpatialIDE`. Several waited first (`MACHINE_WAITING`).
- Each app hold reads `app free after 0 s`.
- Every command ended rc=0. No exit code 94, 95 or 96 to 99.

**Opening and closing checks**
- Opening: both HEADs as given, porcelains empty, both file hashes as given, both floors above, no `spatial-ide-shell.exe`, nothing listening on 5180 or 9223.
- Closing: both HEADs unchanged, porcelains empty, file A `d87b65d811481e0d3ad764bc19fe91fe67af5f3237ce1dd254039825e2199f41`, file B `9ecd79242ac7d99e09f1989c8c124fd53dcd697689546ec6013949f806ca6043`, both unchanged, both floors above.
- At the closing check one `spatial-ide-shell.exe` ran and both ports listened, while I held nothing. Its command line does not hold `canvasfree-`, so it is not from these checkouts.

**Processes stopped**
- The driver and the warm-up stopped the apps they launched.
- After the regression suite, t-07-leftovers.ps1 found 7 matches in 3 listed trees (t-20-close-regression.log):
  - `cmd.exe` pid 55188, `cmd.exe /d /s /c "npx tauri dev --config D:\wt\canvasfree-build-1226\frontends\shell\e2e\out\tauri.e2e.conf.json"`, with its `node.exe` and `cmd.exe` children 77016, 63884 and 64068. `taskkill /T /F` rc=0.
  - `node.exe` pid 62180, running `D:\wt\canvasfree-build-1226\frontends\shell\node_modules\.bin\\..\vite\bin\vite.js`, with `esbuild.exe` 72952. taskkill answered rc=128.
  - `spatial-ide-shell.exe` pid 34444, `"D:/wt-targets/canvasfree-build-1226\debug\spatial-ide-shell.exe"`. taskkill answered rc=128.
  - I take the two 128 answers to mean those processes had already gone with the first tree. That is a reading. The reopen run then found the app free.
- After the reopen suite: `matches=0`.
- **Left running, not mine:** the closing listing showed `timeout.exe` pid 14236 (`"C:\Program Files\Git\usr\bin\timeout.exe" 25 du -sm D:/wt/canvasfree-build-1226`) and `du.exe` pid 72220 (`"C:\Program Files\Git\usr\bin\du.exe" -sm D:/wt/canvasfree-build-1226`).

**Departures from the brief:**
1. The two `du` processes hold `canvasfree-` and I did not stop them, because I did not start them.
2. A2 life 2 also made the window larger after its counts, because the driver has no mode without that step and I did not edit it between runs. The table asks for no change of size there. The counts were taken before it.
3. Removing the take-away step also removed the fall decision, the observers step, the "same-page" branch and the memory sampler, so t-06-run.sh was not copied and the driver was run directly. The copied header comment still describes the removed modes.
4. The driver ends a run if `residentCounts` shows 0 features (never met).
5. The choices the form leaves open: the window grew by 160 x 80, the ratio was set 0.5 higher, and it was put back with `Emulation.clearDeviceMetricsOverride`.
6. My added scripts are t-05-edit-driver.mjs (made the driver's edits), t-06-warmup.mjs and t-07-leftovers.ps1. The suites ran under `timeout 1800`, with t-07 `-Stop` inside their holds.

**Files** are under D:\wt-data\canvasfree-runs-1226\t. I committed nothing, made no git write and removed nothing myself. The reopen suite removes its own scratch folders.

REPORT PATH: state/consults/gates/2026-12-26-the-canvas-gives-its-memory-back-the-app-tester-report.md

No call was refused.

---

The custodian's note, not the tester's words: filed as handed back, unchanged; the driver's difference was made again by the same command from the two files and stands here. The custodian compared by command both driver hashes, the counts of contexts, canvases and listeners, the canvas's sizes at each step and the page errors in the four run logs, and the result lines of the two suites: each as the report says. The change of the pixel ratio, which moved the drawing buffer neither at the base nor at the head, went to the advisor as a stop of the form's section 5 before the build gates.


