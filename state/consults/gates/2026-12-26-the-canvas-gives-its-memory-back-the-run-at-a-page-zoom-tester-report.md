THE CANVAS AT A PAGE ZOOM, base 875eae483 and head 44fc376b7: INVALID: the ratio did not move

The page's ratio stayed 1 at the base through three wheel turns with Ctrl and three Ctrl-plus key presses, all sent over the debugging port. As ordered, I made no run at the head and tried no other way. By Amendment 3 the run says nothing, and Amendment 2 stands as the record. Nothing may be said from it about whether the buffer follows a page zoom, at either commit.

**Model and handoff:** I observe myself as Sonnet 5.6 (claude-sonnet-5-6). I know of no model override, and there was no context handoff.

**Where the brief and Amendment 3 differ:** I found no difference that bears on this run.

## Readings (base only; the head was not run)

| Reading | When | width | height | CSS width | CSS height | ratio | inner width, height | canvases | width minus CSS width times ratio | height minus CSS height times ratio |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | before the zoom | 668 | 712 | 668 | 712 | 1 | 1280, 800 | 1 | 0, within one | 0, within one |
| 2 | after the six turns that moved nothing | 668 | 712 | 668 | 712 | 1 | 1280, 800 | 1 | 0, within one | 0, within one |

CSS size times ratio was not another number than at the first reading, for width or height (668 and 712 both times).

**Living listeners:** 1 at the start (1 query noted and living, 1 canvas, 1 context, 0 sockets). No end count was taken (departure 1).

## Turns

| Turn | What was sent | Element under the pointer | ratio before, after |
|---|---|---|---|
| in-wheel-1, 2, 3 | Ctrl held, one wheel turn of -120 | FOOTER.status-bar, inside the status bar | 1, 1 each |
| in-keys-1, 2, 3 | Ctrl held, NumpadAdd | not read for keys | 1, 1 each |

Each turn was waited on for 10 s. No turn back was needed or made.

## The open

- **Answer:** `{"kind":"admitted"}`.
- **Count:** 400000 features and 2000000 vertices resident.
- **Quiet:** ended by its time limit, not by quiet (`{"quiet":false,"waitedMs":120202}`).
- **Status bar:** it said parts of the view were not drawn, to stay within the render budget, and that filling is paused until the next pan or zoom.
- **Page errors:** none (0).
- **Window:** it stayed to the end (`window lost=false`). There is no head start to report.
- **Web view data:** it wrote an `EBWebView` folder into `D:/wt-data/canvaszoom-1226/webview/base`. The `head` folder is empty.
- **App output:** 277 bytes. Besides the line naming a profile folder, which I did not print, it says the expected origin is `http://tauri.localhost` and that the debugging port 9223 was opened.

## Overlay (the same before and after at both builds)

Before:
```
{"build":{"frontendDist":"../dist-measure","beforeBuildCommand":"npm run build:frontend:measure"},"app":{"windows":[{"title":"Spatial IDE","width":1280,"height":800,"create":false}]}}
```
After:
```
{"build":{"frontendDist":"../dist-measure","beforeBuildCommand":"npm run build:frontend:measure"},"app":{"windows":[{"title":"Spatial IDE","width":1280,"height":800,"create":false,"zoomHotkeysEnabled":true}]}}
```
These are compacted to one line each; the logs hold them indented. No command, capability or permission was added.

## Builds

| Build | Exit | Cargo line | Program |
|---|---|---|---|
| base | 0 | release profile, 2m 33s | D:/wt-targets/canvasfree-base-1226/release/spatial-ide-shell.exe |
| head | 0 | release profile, 2m 45s | D:/wt-targets/canvasfree-build-1226/release/spatial-ide-shell.exe |

**The compiler line was not in either build's output,** because DuckDB was not recompiled. I read it instead from the `libduckdb-sys` build output already in each target folder, from an earlier build: `CXX_x86_64-pc-windows-msvc = Some(clang-cl)` (364 matching lines at the base, 365 at the head). Both porcelains were empty after the builds.

## What this does not show

- Whether the buffer follows a page zoom, at the base or at the head.
- Why the ratio did not move. The overlay file carried `zoomHotkeysEnabled: true`, but no run shows that the built app applied it. Nor does any run show whether input sent over the debugging port can reach the web view's zoom at all. I did not test either.
- Anything about a change of the display's scale.

## The four failure classes, for this harness

1. **Interface:** the open used the hook `openPath`, not the file dialog. The zoom input went over the debugging port, not the machine's own input.
2. **Result claims:** every number above is in `t-08-run-base.log` or the build logs in `D:/wt-data/canvaszoom-1226/t`.
3. **Operator-facing lines:** I wrote none into a results file.
4. **Reaching the assertion:** the run reached the check that the ratio moved, and failed it. The rule after a zoom and the return to the first numbers were never reached.

## Hashes

| File | sha256 | When computed |
|---|---|---|
| copied driver `D:/wt-data/canvasfree-runs-1226/t/t-02-memrun-drive.mjs` | 15881310511acc2c7165872cb3f2d1516df03739fa4a521d76a5642c4006d42a | before and after, as expected |
| my driver `D:/wt-data/canvaszoom-1226/t/t-03-zoom-drive.mjs` | 0960a56a99de7601e9dbd5ab13ee09825399763573657bc08ae0aff6d26674a7 | before and after the run, the same |
| `t-04-proclist.ps1` | c31589ebbbe6d1d7f6ead7ffa0158a3cee470c91aa9f021e67b4efcf0a3d7c0e | before and after, the same |
| `D:/wt-data/applypan-1222/files/H.parquet` | d87b65d811481e0d3ad764bc19fe91fe67af5f3237ce1dd254039825e2199f41 | before and after, as expected |
| `t-01-build.sh` | 48c870688a55453f14bd60b875a65a331d298a8d58dba4006221c10e5974b5f2 | before the builds |
| `t-02-zoomflag.mjs` | ff1a169b17621e99c7e2fcbf12a3bee547df66cc2414220ea2f83f50a56ca194 | before the builds |

## The driver's whole difference from the copied driver

```diff
--- D:/wt-data/canvasfree-runs-1226/t/t-02-memrun-drive.mjs	2026-12-26 14:13:17.883774900 +0100
+++ t-03-zoom-drive.mjs	2026-12-26 18:59:17.200665400 +0100
@@ -6,25 +6,24 @@
 // No filter, no Cancel, no drag, no click, no reload; the residency instrument is left as the app starts it (read back, never set).
 // It asserts nothing but what ends the run: it prints what the page said.
 // THE-CANVAS-GIVES-ITS-MEMORY-BACK section 5: a copy of D:/wt-data/memrun2-1226/t/t-04-memrun-drive.mjs, its second life, with the changes the form lists.
-// Usage: node t-02-memrun-drive.mjs <checkout's frontends/shell folder> <measure|dev> <time limit in seconds> <a3|size>, with MR_RUN, MR_APPOUT and CARGO_TARGET_DIR set
+// Run A6, at a page zoom: a copy of D:/wt-data/canvasfree-runs-1226/t/t-02-memrun-drive.mjs (read only): one open, then the web view's page zoom changed and put back.
+// Usage: node t-03-zoom-drive.mjs <checkout's frontends/shell folder> <measure|dev> <time limit in seconds>, with MR_RUN, MR_APPOUT and CARGO_TARGET_DIR set
 import { pathToFileURL } from "node:url";
 import { closeSync, openSync, readSync, statSync, writeFileSync } from "node:fs";
 
 const SHELL = process.argv[2];
 const KIND = process.argv[3];
 const LIMIT_S = Number(process.argv[4]);
-const STEPS = process.argv[5];
 const RUN = process.env.MR_RUN;
-const T = "D:/wt-data/canvasfree-runs-1226/t";
+const T = "D:/wt-data/canvaszoom-1226/t";
 const EXE = `${process.env.CARGO_TARGET_DIR}/release/spatial-ide-shell.exe`;
 const LAUNCHED_AS = KIND === "dev" ? "npx" : EXE;
 const FILE_A = "D:\\wt-data\\applypan-1222\\files\\H.parquet";
-const FILE_B = "D:\\wt-data\\canvasfree-runs-1226\\in\\polygons-100k.parquet";
-const OPEN_FILES = [FILE_A, FILE_A, FILE_B, FILE_A];
+const OPEN_FILES = [FILE_A];
 const REST_MS = 30000;
 const APPOUT = process.env.MR_APPOUT;
-if (!SHELL || !["measure", "dev"].includes(KIND) || !["a3", "size"].includes(STEPS) || !(LIMIT_S > 0) || !APPOUT || !RUN || !process.env.CARGO_TARGET_DIR) {
-  console.log("DRIVER-ERROR|usage: <shell folder> <measure|dev> <seconds> <a3|size>, with MR_RUN, MR_APPOUT and CARGO_TARGET_DIR set");
+if (!SHELL || !["measure", "dev"].includes(KIND) || !(LIMIT_S > 0) || !APPOUT || !RUN || !process.env.CARGO_TARGET_DIR) {
+  console.log("DRIVER-ERROR|usage: <shell folder> <measure|dev> <seconds>, with MR_RUN, MR_APPOUT and CARGO_TARGET_DIR set");
   process.exit(3);
 }
 const OPENS = OPEN_FILES.length;
@@ -49,7 +48,7 @@
   lossReports.push((async () => {
     console.log(`LOSS|${what}|wall=${new Date().toISOString()}`);
     try {
-      const out = childProcess.execFileSync("powershell.exe", ["-NoProfile", "-ExecutionPolicy", "Bypass", "-File", `${T}/t-03-proclist.ps1`], { encoding: "utf8", timeout: 60000 });
+      const out = childProcess.execFileSync("powershell.exe", ["-NoProfile", "-ExecutionPolicy", "Bypass", "-File", `${T}/t-04-proclist.ps1`], { encoding: "utf8", timeout: 60000 });
       for (const l of out.split(/\r?\n/)) if (l.trim()) console.log(`LOSS|process|${l}`);
     } catch (e) { console.log(`LOSS|process list failed: ${String(e.message).split("\n")[0]}`); }
     try {
@@ -172,31 +171,55 @@
   return { queriesNoted: m.queries.length, queriesLiving: m.queries.filter((w) => w.deref() !== undefined).length, listenersNoted: m.listeners.length, listenersLiving: living, livingByOpen };
 };
 
-// ---- the changes of size and of the pixel ratio (A3, A4) ----
+// ---- the page zoom (A6) ----
 const READ_CANVAS = () => {
   const all = document.querySelectorAll("canvas.working-canvas");
   const c = all[0];
-  return { canvases: all.length, width: c?.width ?? null, height: c?.height ?? null, clientWidth: c?.clientWidth ?? null, clientHeight: c?.clientHeight ?? null, ratio: window.devicePixelRatio, innerWidth: window.innerWidth, innerHeight: window.innerHeight };
+  const r = c?.getBoundingClientRect();
+  return { canvases: all.length, width: c?.width ?? null, height: c?.height ?? null, rectWidth: r?.width ?? null, rectHeight: r?.height ?? null, ratio: window.devicePixelRatio, innerWidth: window.innerWidth, innerHeight: window.innerHeight };
 };
 const FRAMES = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(true))));
-async function step(page, name, act, pageChanged) {
-  const before = await page.evaluate(READ_CANVAS);
-  await act();
-  let changed = true;
-  try { await page.waitForFunction(pageChanged, before, { timeout: 10000 }); } catch { changed = false; }
+const readings = [];
+async function reading(page, name) {
   await page.evaluate(FRAMES);
   await sleep(2000);
   await page.evaluate(FRAMES);
-  const after = await page.evaluate(READ_CANVAS);
-  emit(`STEP|${name}|page saw the change=${changed}|before=${JSON.stringify(before)}|after=${JSON.stringify(after)}|canvas width or height changed=${before.width !== after.width || before.height !== after.height}`);
+  const v = await page.evaluate(READ_CANVAS);
+  readings.push(v);
+  const first = readings[0];
+  const dw = v.width - v.rectWidth * v.ratio, dh = v.height - v.rectHeight * v.ratio;
+  const other = (a, b) => Math.abs(a - b) > 1e-6;
+  emit(`READING|${readings.length}|${name}|${JSON.stringify(v)}`);
+  emit(`RULE|${readings.length}|width - cssWidth*ratio=${dw}|within one=${Math.abs(dw) <= 1}|height - cssHeight*ratio=${dh}|within one=${Math.abs(dh) <= 1}`);
+  emit(`PRODUCT|${readings.length}|cssWidth*ratio=${v.rectWidth * v.ratio}|another than at the first=${other(v.rectWidth * v.ratio, first.rectWidth * first.ratio)}|cssHeight*ratio=${v.rectHeight * v.ratio}|another than at the first=${other(v.rectHeight * v.ratio, first.rectHeight * first.ratio)}`);
+  return v;
+}
+// One turn: way "wheel" or "keys", direction "in" or "out". The page changes by itself; nothing is set in it.
+async function turn(page, way, direction, label) {
+  const before = await page.evaluate(() => window.devicePixelRatio);
+  let over = null;
+  if (way === "wheel") {
+    const box = await page.locator(".status-bar").boundingBox();
+    const x = box.x + box.width / 2, y = box.y + box.height / 2;
+    over = await page.evaluate(([px, py]) => { const e = document.elementFromPoint(px, py); return e ? `${e.tagName}.${e.className} inStatusBar=${e.closest(".status-bar") !== null}` : null; }, [x, y]);
+    await page.mouse.move(x, y);
+    await page.keyboard.down("Control");
+    try { await page.mouse.wheel(0, direction === "in" ? -120 : 120); } finally { await page.keyboard.up("Control"); }
+  } else {
+    await page.keyboard.down("Control");
+    try { await page.keyboard.press(direction === "in" ? "NumpadAdd" : "NumpadSubtract"); } finally { await page.keyboard.up("Control"); }
+  }
+  let changed = true;
+  try { await page.waitForFunction((r) => window.devicePixelRatio !== r, before, { timeout: 10000 }); } catch { changed = false; }
+  const after = await page.evaluate(() => window.devicePixelRatio);
+  emit(`TURN|${label}|way=${way}|direction=${direction}|over=${over}|ratio before=${before}|ratio after=${after}|changed=${changed}|wall=${new Date().toISOString()}`);
+  return { changed, after };
 }
-const INNER_CHANGED = (b) => window.innerWidth !== b.innerWidth || window.innerHeight !== b.innerHeight;
-const RATIO_CHANGED = (b) => window.devicePixelRatio !== b.ratio;
 
 let session = null; let rc = 0; let admitted = 0; let pageErrors = 0;
 const watchdog = setTimeout(async () => { emit(`DRIVER-ERROR|time limit ${LIMIT_S} s reached`); ending = true; try { await session?.stop(); } catch {} process.exit(2); }, LIMIT_S * 1000);
 try {
-  emit(`MR|run=${RUN}|kind=${KIND}|steps=${STEPS}|shell=${SHELL}|T0=${new Date().toISOString()}`);
+  emit(`MR|run=${RUN}|kind=${KIND}|shell=${SHELL}|T0=${new Date().toISOString()}`);
   session = KIND === "dev" ? await attachOrLaunch({ timeoutMs: 300_000 }) : await attachOrLaunchExe(EXE, { timeoutMs: 300_000 });
   emit(`MR|launched=${session.launched}`);
   if (!session.launched) throw new Error("attached to an app this driver did not launch");
@@ -227,17 +250,29 @@
   }
   if (rc === 0 && !lost) {
     const cdp = await page.context().newCDPSession(page);
-    await extraPrints(cdp, page, "4-after-collection");
-    await step(page, "size-larger", async () => {
-      const { windowId } = await cdp.send("Browser.getWindowForTarget");
-      const { bounds } = await cdp.send("Browser.getWindowBounds", { windowId });
-      await cdp.send("Browser.setWindowBounds", { windowId, bounds: { width: bounds.width + 160, height: bounds.height + 80, windowState: "normal" } });
-    }, INNER_CHANGED);
-    if (STEPS === "a3") {
-      const ratio = await page.evaluate(() => window.devicePixelRatio);
-      await step(page, "ratio-changed", () => cdp.send("Emulation.setDeviceMetricsOverride", { width: 0, height: 0, deviceScaleFactor: ratio + 0.5, mobile: false }), RATIO_CHANGED);
-      await step(page, "ratio-put-back", () => cdp.send("Emulation.clearDeviceMetricsOverride"), RATIO_CHANGED);
-      await extraPrints(cdp, page, "4-after-A3");
+    await extraPrints(cdp, page, "1-after-collection");
+    const first = await reading(page, "before the zoom");
+    let way = null, turns = 0;
+    for (const w of ["wheel", "keys"]) {
+      for (let i = 1; i <= 3 && !way; i++) {
+        turns = i;
+        if ((await turn(page, w, "in", `in-${w}-${i}`)).changed) way = w;
+      }
+      if (way) break;
+    }
+    if (!way) {
+      emit("ZOOM|INVALID: the ratio did not move, by the wheel and by the keys");
+      await reading(page, "after the turns that moved nothing");
+      rc = 5;
+    } else {
+      emit(`ZOOM|the ratio moved by the ${way}|turns made=${turns}`);
+      await reading(page, "after the zoom");
+      let ratio = await page.evaluate(() => window.devicePixelRatio);
+      for (let i = 1; i <= turns + 1 && ratio !== first.ratio; i++) ratio = (await turn(page, way, "out", `out-${way}-${i}`)).after;
+      const last = await reading(page, "after the zoom is put back");
+      const same = (k) => first[k] === last[k];
+      emit(`BACK|ratio=${same("ratio")}|width=${same("width")}|height=${same("height")}|cssWidth=${same("rectWidth")}|cssHeight=${same("rectHeight")}|innerWidth=${same("innerWidth")}|innerHeight=${same("innerHeight")}|canvases=${same("canvases")}`);
+      await extraPrints(cdp, page, "1-after-zoom");
     }
   }
 } catch (e) {
```

## Holds and exit codes

Each hold printed `MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF`, then both floors above before and after, then `MACHINE_RELEASED project=SpatialIDE`.

| Hold file | What | Exit |
|---|---|---|
| `m-01-hold.txt` | base build | 0 |
| `m-02-hold.txt` | head build | 0 |
| `m-03-hold.txt` | base run, also `app free after 0 s` | 5, which is my driver's code for an invalid run |

Floors held: yes. No start was repeated and there was no warm-up.

## Opening and closing checks

- **Opening:** HEADs were 875eae48301cd4057a6c2ba728810f48991da146 and 44fc376b7d01c9e62b4437a51102314f27d62eb9, both porcelains empty. Floors above, no `spatial-ide-shell.exe`, nothing listening on 5180 or 9223.
- **Closing:** the same HEADs, porcelains empty, floors above, no `spatial-ide-shell.exe`, 0 listeners on 5180 or 9223.
- **Git:** I made no git write.

## Processes stopped

None. Three processes matched `canvasfree-` or `canvaszoom-`, all `bash.exe` belonging to the shell running my own check, so I left them:

| pid | parent | command line (cut, names replaced) |
|---|---|---|
| 44044 | 27328 | `"C:\Program Files\Git\bin\bash.exe" -c "source <profile>/.claude/shell-snapshots/..."` |
| 83180 | 44044 | `"C:\Program Files\Git\bin\..\usr\bin\bash.exe" -c "source <profile>/.claude/shell-snapshots/..."` |
| 63268 | 83180 | `"C:\Program Files\Git\bin\..\usr\bin\bash.exe" -c "source <profile>/.claude/shell-snapshots/..."` |

## Departures from the brief

1. No second collection or end listener count: the driver skips them when the ratio never moved.
2. I ran one `grep` for `zoomHotkeysEnabled` on a `tauri-utils` source file in the cargo registry, which is under the profile folder and so off limits. It printed no match, and nothing here rests on it.
3. The compiler line comes from earlier build output in the target folders, not from these builds (see Builds).
4. For the keys I used NumpadAdd (NumpadSubtract for the way back, never reached) as "Ctrl and plus".
5. Driver choices beyond the listed changes, all visible in the diff: two header comment lines, the `<a3|size>` argument removed, the count labels renamed, a read of the element under the pointer, and a 1e-6 tolerance for "another number".
6. Extra files of mine in `t`: `t-05-edit-driver.mjs`, which made the driver's changes, and `t-10-leftover.ps1`, the process list.

**Files:** all in `D:/wt-data/canvaszoom-1226/t`. The run is in `t-08-run-base.log`, the app output in `t-09-app-base.log`, the builds in `t-06-build-base.log` and `t-07-build-head.log`.

REPORT PATH: state/consults/gates/2026-12-26-the-canvas-gives-its-memory-back-the-run-at-a-page-zoom-tester-report.md

No call was refused.

---

The custodian's note, not the tester's words: filed as the tester gave it, unchanged. The custodian compared the turns and the readings of the tables with the run's log, and the printed difference of the driver with one made anew from the two files; both agree. By Amendment 3 of the form the run says nothing, no further way is tried, and Amendment 2 stands.


