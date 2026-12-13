# The scale display (shell-scale-display), item 15's run at fe0bfeed: the tester's report

*Filed by the custodian. The report of the tester (Sonnet, by its agent definition), the run of ADV-2026-12-06-12 item 15 at fe0bfeed (ADV-2026-12-13-06 items 1 and 4; ADV-2026-12-13-09 item 4); by the facts script its first call was at 2026-12-13T03:13:38.081Z and its last at 2026-12-13T03:47:55.178Z, on claude-sonnet-5-5 alone, its calls Bash 48, SubagentHandback 1; the 24 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it; 8 of its calls name the compatibility corpus's file #8 and its manifest in the main checkout, which its brief has it hash in place. Received before 2026-12-13T03:48:55Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (16677 bytes, sha256 3f4a85bb280539e90aa359ce62618708bc59428c4fbe5f93138b46ad63b492bf). Its brief named this path and asked for a REPORT PATH line; the report carries none. Nothing is changed.*

---

SCALE ITEM 15 AT fe0bfeed: MEASURED 3 of 3; inside the content box yes at 1024, yes at 1280, yes at 1366; bar scrolls no at 1024, no at 1280, no at 1366; busier case not run

Model: I observe myself running as Sonnet 5.5 (claude-sonnet-5-5, from the harness note; no file opened). No model override. No context handoff. No token usage figures at hand.

Four failure classes for this harness:
- Interface: the probe uses the product's own surface. It uses lib.mjs attachOrLaunch (tauri dev), window.__SPATIAL_E2E__.openPath, the CDP Browser.setWindowBounds resize, and the live DOM.
- Result claims: every claim below points to a file in D:/wt-data/scale-i15-1213/t, listed at the end.
- Operator-facing lines: these describe only this run at fe0bfeed. Corpus #8 only; the busier case is not run.
- Assertions: the probe asserts nothing. The two answers are derived by the probe (insideContentBox, scrollHeightExceedsClientHeight) and checked against the raw rects below. I did not read the browser's scroll position beyond forcing scrollTop to 0.

## Step 1 (t-01-before.txt)
- HEAD fe0bfeed171815437cdf604fdc140b5bb767a9f5. The remote ref cut/shell-scale-display printed the same. Porcelain empty. node_modules is present in frontends/shell and renderer/bundle-viewer.
- df before: C: 44274 MB available (floor 40960); D: 239818 MB available (floor 30720).
- Corpus #8 sha256 79dabf9db66acad5c3adf6c001d1be2a68ecb4ea08afd73690dfaa1519a96bb7, 21483 bytes. The MANIFEST entry has the same sha256 and bytes 21483.
- No PAUSE in D:/wt-data/port-1130 before any launch (checked before the warm-up, the probe, and after the builds). No ACK or wait was needed.
- Process check before each launch: no spatial-ide-shell.exe, nothing listening on 5180 or 9223, and no process under D:/wt-targets/scale.

## Builds
- bundle-viewer build: rc=0 (t-03-build-bv.log). Porcelain empty afterwards.
- shell build: rc=0 (t-04-build-shell.log). Porcelain empty afterwards.

## Warm-up (t-06-warm.log)
- Noted time 2026-12-13T03:17:08Z.
- Lines, verbatim:
  - `e2e: the launched app's store is D:\wt-data\scale-i15-1213\tmp\spatial-store-FVGqwn (fresh)`
  - `WARM-UP ATTACHED launched=true`
  - `rc=0`
- The app was left running and I stopped it (leftovers below).

## Probe (probe.mjs)
`node --check` exit code: 0 (t-02-check.txt).

```js
// Scale item 15 layout probe: corpus #8 at three window sizes. Instrument only.
import { pathToFileURL } from "node:url";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const lib = await import(pathToFileURL("D:/wt/scale/frontends/shell/e2e/lib.mjs").href);
const { attachOrLaunch, attachConsole, waitForSettle } = lib;

const FIXTURE = "C:\\dev\\spatial-ide\\target\\fixtures\\compat-corpus\\gdal\\ogr2ogr-epsg4326-default.parquet";
const MANIFEST = "C:\\dev\\spatial-ide\\target\\fixtures\\compat-corpus\\MANIFEST.json";
const S3_TEXT = "No scale bar: this dataset's coordinates are not known to be in metres.";
const SIZES = [[1024, 640], [1280, 800], [1366, 768]];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function waitForMountReady(page, timeoutMs = 90_000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const ready = await page.evaluate(() => document.querySelector(".app-header") !== null && typeof window.__SPATIAL_E2E__?.openPath === "function");
      if (ready) return;
    } catch {}
    await sleep(300);
  }
  throw new Error("mount-readiness timed out");
}

async function resizeWindow(page, w, h) {
  try {
    const client = await page.context().newCDPSession(page);
    const { windowId } = await client.send("Browser.getWindowForTarget");
    await client.send("Browser.setWindowBounds", { windowId, bounds: { width: w, height: h, windowState: "normal" } });
    await sleep(700);
    return { ok: true };
  } catch (e) {
    return { ok: false, error: String(e?.message ?? e) };
  }
}

const readScaleText = (page) => page.evaluate(() => document.querySelector(".status-scale")?.textContent ?? null);

async function waitScale(page) {
  let last = null;
  for (let i = 0; i < 150; i += 1) {
    last = await readScaleText(page);
    if (last === S3_TEXT) return { ok: true, text: last };
    await sleep(200);
  }
  return { ok: false, text: last };
}

const measure = (page) => page.evaluate(() => {
  const bar = document.querySelector(".status-bar");
  const item = document.querySelector(".status-scale");
  const r = (el) => { const b = el.getBoundingClientRect(); return { left: b.left, top: b.top, right: b.right, bottom: b.bottom, width: b.width, height: b.height }; };
  if (bar === null || item === null) return { error: "missing", bar: bar !== null, item: item !== null };
  bar.scrollTop = 0;
  const cs = getComputedStyle(bar);
  const px = (n) => parseFloat(cs[n]);
  const bw = { top: px("borderTopWidth"), right: px("borderRightWidth"), bottom: px("borderBottomWidth"), left: px("borderLeftWidth") };
  const pd = { top: px("paddingTop"), right: px("paddingRight"), bottom: px("paddingBottom"), left: px("paddingLeft") };
  const br = r(bar);
  const content = { left: br.left + bw.left + pd.left, top: br.top + bw.top + pd.top, right: br.right - bw.right - pd.right, bottom: br.bottom - bw.bottom - pd.bottom };
  const ir = r(item);
  const inside = ir.left >= content.left && ir.right <= content.right && ir.top >= content.top && ir.bottom <= content.bottom;
  return {
    scrollTop: bar.scrollTop, scaleRect: ir, barRect: br, border: bw, padding: pd, contentBox: content,
    scrollHeight: bar.scrollHeight, clientHeight: bar.clientHeight,
    children: Array.from(bar.children).map((c) => ({ class: c.className, text: c.textContent })),
    innerWidth: window.innerWidth, innerHeight: window.innerHeight, dpr: window.devicePixelRatio,
    insideContentBox: inside, scrollHeightExceedsClientHeight: bar.scrollHeight > bar.clientHeight,
  };
});

const entry = JSON.parse(readFileSync(MANIFEST, "utf8")).files.find((f) => f.path.endsWith("gdal/ogr2ogr-epsg4326-default.parquet"));
const hash = createHash("sha256").update(readFileSync(FIXTURE)).digest("hex");
if (entry?.sha256 !== hash) { console.log(JSON.stringify({ error: "hash mismatch", hash, manifest: entry?.sha256 })); process.exit(3); }

const { browser, page, launched } = await attachOrLaunch();
const consoleHandle = attachConsole(page);
await waitForMountReady(page);
const outcome = await page.evaluate((p) => window.__SPATIAL_E2E__.openPath(p), FIXTURE);
console.log(JSON.stringify({ step: "open", launched, outcome }));
if (outcome.kind !== "admitted") { console.log("PROBE-FAILED open"); process.exit(4); }
const s0 = await waitScale(page);
console.log(JSON.stringify({ step: "scale-settled", ...s0 }));
if (!s0.ok) { console.log("PROBE-FAILED scale"); process.exit(5); }

let measured = 0;
for (const [w, h] of SIZES) {
  const rs = await resizeWindow(page, w, h);
  const quiet = await waitForSettle(() => consoleHandle.renderTrace(), { quietMs: 3000, timeoutMs: 45_000 });
  await page.evaluate(() => window.__SPATIAL_E2E__.capturePixels?.()).catch(() => {});
  await sleep(300);
  const sc = await waitScale(page);
  const m = await measure(page);
  console.log(JSON.stringify({ asked: { w, h }, resize: rs, quiet, scaleSettled: sc, ...m }));
  if (!m.error) measured += 1;
}
consoleHandle.dispose();
await browser.close().catch(() => {});
if (measured === 3) { console.log("PROBE-DONE"); process.exit(0); }
console.log("PROBE-INCOMPLETE");
process.exit(6);
```

Probe run: noted time 2026-12-13T03:31:22Z, rc=0 (t-12-probe.log), launched=true. The log, verbatim:

```
e2e: the launched app's store is D:\wt-data\scale-i15-1213\tmp\spatial-store-wC3KDF (fresh)
(node:23196) [DEP0190] DeprecationWarning: Passing args to a child process with shell option true can lead to security vulnerabilities, as the arguments are not escaped, only concatenated.
(Use `node --trace-deprecation ...` to show where the warning was created)
{"step":"open","launched":true,"outcome":{"kind":"admitted"}}
{"step":"scale-settled","ok":true,"text":"No scale bar: this dataset's coordinates are not known to be in metres."}
{"asked":{"w":1024,"h":640},"resize":{"ok":true},"quiet":{"settled":true,"count":495},"scaleSettled":{"ok":true,"text":"No scale bar: this dataset's coordinates are not known to be in metres."},"scrollTop":0,"scaleRect":{"left":12,"top":619.453125,"right":408.28125,"bottom":636.453125,"width":396.28125,"height":17},"barRect":{"left":0,"top":592,"right":1024,"bottom":640,"width":1024,"height":48},"border":{"top":1,"right":0,"bottom":0,"left":0},"padding":{"top":2.4,"right":12,"bottom":2.4,"left":12},"contentBox":{"left":12,"top":595.4,"right":1012,"bottom":637.6},"scrollHeight":47,"clientHeight":47,"children":[{"class":"residency-status","text":"Showing all features in view. 240 features loaded, including any outside the view."},{"class":"status-source-watch","text":"[P6 placeholder] source watch: watching"},{"class":"status-scale","text":"No scale bar: this dataset's coordinates are not known to be in metres."}],"innerWidth":1024,"innerHeight":640,"dpr":1,"insideContentBox":true,"scrollHeightExceedsClientHeight":false}
{"asked":{"w":1280,"h":800},"resize":{"ok":true},"quiet":{"settled":true,"count":495},"scaleSettled":{"ok":true,"text":"No scale bar: this dataset's coordinates are not known to be in metres."},"scrollTop":0,"scaleRect":{"left":12,"top":779.453125,"right":408.28125,"bottom":796.453125,"width":396.28125,"height":17},"barRect":{"left":0,"top":752,"right":1280,"bottom":800,"width":1280,"height":48},"border":{"top":1,"right":0,"bottom":0,"left":0},"padding":{"top":2.4,"right":12,"bottom":2.4,"left":12},"contentBox":{"left":12,"top":755.4,"right":1268,"bottom":797.6},"scrollHeight":47,"clientHeight":47,"children":[{"class":"residency-status","text":"Showing all features in view. 240 features loaded, including any outside the view."},{"class":"status-source-watch","text":"[P6 placeholder] source watch: watching"},{"class":"status-scale","text":"No scale bar: this dataset's coordinates are not known to be in metres."}],"innerWidth":1280,"innerHeight":800,"dpr":1,"insideContentBox":true,"scrollHeightExceedsClientHeight":false}
{"asked":{"w":1366,"h":768},"resize":{"ok":true},"quiet":{"settled":true,"count":495},"scaleSettled":{"ok":true,"text":"No scale bar: this dataset's coordinates are not known to be in metres."},"scrollTop":0,"scaleRect":{"left":903.546875,"top":736,"right":1299.828125,"bottom":753,"width":396.28125,"height":17},"barRect":{"left":0,"top":720,"right":1366,"bottom":768,"width":1366,"height":48},"border":{"top":1,"right":0,"bottom":0,"left":0},"padding":{"top":2.4,"right":12,"bottom":2.4,"left":12},"contentBox":{"left":12,"top":723.4,"right":1354,"bottom":765.6},"scrollHeight":47,"clientHeight":47,"children":[{"class":"residency-status","text":"Showing all features in view. 240 features loaded, including any outside the view."},{"class":"status-source-watch","text":"[P6 placeholder] source watch: watching"},{"class":"status-scale","text":"No scale bar: this dataset's coordinates are not known to be in metres."}],"innerWidth":1366,"innerHeight":768,"dpr":1,"insideContentBox":true,"scrollHeightExceedsClientHeight":false}
PROBE-DONE
rc=0
```

## Per-size tables (CSS px; scrollTop 0 at each)
Items present at all three sizes (class: text), in order:
1. residency-status: "Showing all features in view. 240 features loaded, including any outside the view."
2. status-source-watch: "[P6 placeholder] source watch: watching"
3. status-scale: "No scale bar: this dataset's coordinates are not known to be in metres."

| | 1024 x 640 | 1280 x 800 | 1366 x 768 |
|---|---|---|---|
| Window asked / page inner size | 1024x640 / 1024x640 | 1280x800 / 1280x800 | 1366x768 / 1366x768 |
| devicePixelRatio | 1 | 1 | 1 |
| Resize call | ok | ok | ok |
| .status-scale rect (l, t, r, b) | 12, 619.453, 408.281, 636.453 | 12, 779.453, 408.281, 796.453 | 903.547, 736, 1299.828, 753 |
| .status-bar rect (l, t, r, b) | 0, 592, 1024, 640 | 0, 752, 1280, 800 | 0, 720, 1366, 768 |
| Border (t/r/b/l) | 1/0/0/0 | 1/0/0/0 | 1/0/0/0 |
| Padding (t/r/b/l) | 2.4/12/2.4/12 | 2.4/12/2.4/12 | 2.4/12/2.4/12 |
| Content box (l, t, r, b) | 12, 595.4, 1012, 637.6 | 12, 755.4, 1268, 797.6 | 12, 723.4, 1354, 765.6 |
| scrollHeight / clientHeight | 47 / 47 | 47 / 47 | 47 / 47 |
| Scale item wholly inside content box | yes | yes | yes |
| scrollHeight exceeds clientHeight | no | no | no |

No size was VOID. The page read the asked size at each. The scale item's bottom is 1.147 px above the content box's bottom at 1024 and at 1280, and 12.6 px above at 1366. I judge nothing beyond the two answers.

## Busier case
Not run: no fixture for a dataset in degrees that raises the other status items (item 15). Corpus #8 raised only the residency item and the source-watch item, plus the scale item.

## Leftovers stopped
Both launches left an app running. I stopped each from its root with `MSYS_NO_PATHCONV=1 taskkill /T /F /PID <pid>`. Every process was created after the time I noted before that launch. Each root's command line holds `wt\scale\` or `wt-targets/scale` (candidate lists in t-08 and t-14).
- Warm-up (created about 04:17 local):
  - Roots stopped: cmd.exe 38420 (npx tauri dev --config D:\wt\scale\frontends\shell\e2e\out\tauri.e2e.conf.json), spatial-ide-shell.exe 68312 (D:/wt-targets/scale\debug\spatial-ide-shell.exe, created 04:30:56), node.exe 67460 (vite.js under D:\wt\scale).
  - Tree members taskkill reported: node 75924, cmd 67976, node 66532 (the tauri CLI), cargo.exe 10300, cmd 67188, and others, 19 SUCCESS lines in all (t-09-stopped-warm.txt).
- Probe (created about 04:45 local):
  - Roots stopped: cmd.exe 49532, spatial-ide-shell.exe 59600 (created 04:46:37), node.exe 16660 (vite).
  - 19 SUCCESS lines (t-15-stopped-probe.txt).
- After each stop, "not found" errors came only for the shell and vite roots, which the first root's tree-kill had already ended.
- Clear check after each: no spatial-ide-shell.exe, no cargo, nothing listening on 5180 or 9223.

## Step 6 copies
- e2e/out: only tauri.e2e.conf.json was rewritten by the launches. Copied as t-10-out-tauri.e2e.conf.json and t-16-out-tauri.e2e.conf.json. app.log (0 bytes, dated Nov 30, unchanged) was copied as t-10-out-app.log and t-16-out-app.log. The three layout-results files in e2e/out predate this run and were not copied.
- Session logs: none of the stores (spatial-store-FVGqwn, spatial-store-wC3KDF) held a session-*.log, so none were copied.
- Free space after the warm-up: C: 44252 MB, D: 232728 MB. After the probe: C: 44239 MB, D: 232655 MB.

## Step 7 (t-17-after.txt)
- HEAD fe0bfeed171815437cdf604fdc140b5bb767a9f5, porcelain empty.
- Corpus #8 sha256 79dabf9db66acad5c3adf6c001d1be2a68ecb4ea08afd73690dfaa1519a96bb7, unchanged.
- df: C: 44239 MB available, D: 232655 MB available.

## Files written (all under D:/wt-data/scale-i15-1213/t unless named)
- probe.mjs.
- m-01 to m-04-hold.txt.
- t-01-before.txt, t-02-check.txt, t-03-build-bv.log, t-04-build-shell.log.
- t-05-out-before.txt, t-05-time-warm.txt, t-06-warm.log, t-07-df-warm.txt.
- t-08-leftover-candidates.txt, t-09-stopped-warm.txt.
- t-10-out-app.log, t-10-out-tauri.e2e.conf.json, t-11-time-probe.txt.
- t-12-probe.log, t-13-df-probe.txt.
- t-14-leftover-candidates.txt, t-15-stopped-probe.txt.
- t-16-out-app.log, t-16-out-tauri.e2e.conf.json, t-17-after.txt.
- D:/wt-data/scale-i15-1213/tmp (app stores, caches), and D:/wt-targets/scale (builds).
- Untracked or ignored changes inside the worktree: the builds' outputs and e2e/out/tauri.e2e.conf.json (ignored; porcelain stayed empty).
- No report file written by me. The custodian files this message at the REPORT PATH.

## Departures
- The warm-up's app was stopped before the probe, so the probe launched its own fresh app. That is step 5 read with step 6, not a re-run.
- The first PAUSE check ran inside the first build's background call, so I did not read its output. I re-checked right after: no PAUSE (also before the shell build and before each launch).
- The probe's "wait after resize" is my reading of pan-anchor's own wait (700 ms sleep in resizeWindow, then a capturePixels redraw) plus layout's render-trace quiet wait (3000 ms), then the S-3 text check. The probe does not import the shell's scaleBar module, so S-3's text is a literal copied from scaleBar.ts's SCALE_NOT_METRE_TEXT.
- The page's inner size equalled the asked size at all three sizes. I did not set the window's outer size or inspect the frame.
- The "Never write a path followed by a colon and a digit" rule was applied. No such form appears.

No call was refused.
