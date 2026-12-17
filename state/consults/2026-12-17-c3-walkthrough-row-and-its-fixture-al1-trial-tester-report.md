# C-3's walkthrough row and its fixture: the tester's one trial of row AL1 at 92e1342d (consult)

*Filed by the custodian. The tester's report (Sonnet), the one trial of ADV-2026-12-17-50 item 5 on a dev build of the piece's branch at 92e1342d54f4e37fde2f174c72e872358cc2bb2b, as the tester handed it back, byte for byte but for the harness's two-space indent, removed. The custodian checked its runs against the tester's own files in D:/wt-data/c3row-1217/t, by script: the trial's log holds 15 AL1 lines, its last `AL1|DONE`, and ends `rc=0`; the status at both ends and the count of not-drawn lines are as the report quotes them; the logs of the two npm ci runs, the shell build and the cargo build each end `rc=0`; the images are t-07-open.png 6635 bytes and t-07-zoom.png 7688 bytes; the fixture's sha256 is still `c3b8e9d9d02b858f20bce97dff39273d326794b3109d0082cf07acb8f3bd7a37`; the worktree's head is unchanged. A consult: no gate-log row. The trial is an agent's, not the Operator gate.*

C-3 AL1 TRIAL AT 92e1342d: AS THE ROW EXPECTS; open: 1 shapes, status the within-budget sentence; zoom to layer: 10 shapes, status the within-budget sentence; not-drawn line none seen; warm-up none; fixture unchanged

Model: I observe myself as Sonnet 5.5 (claude-sonnet-5-5), per the environment note. No model override. No context handoff. No usage figures at hand.

Four failure classes for this harness:
- The harness uses the product's interface. It launches by `attachOrLaunch` and opens the file through `window.__SPATIAL_E2E__.openPath`. It presses Zoom to layer with one DOM click on the `.layers-row` button whose visible text is "Zoom to layer". It calls no other page member and sends no wheel, drag or key.
- Every result claim points to a file that exists. The log is t-07-al1.log and the images are t-07-open.png and t-07-zoom.png, all in D:/wt-data/c3row-1217/t.
- Every line below describes what was measured at 92e1342d.
- The script asserts nothing. It reads the status text and takes screenshots, and the report holds them against the row. The settle wait was reached in both steps: settled=true, bound not hit.

## Every AL1| line of the run (verbatim)
```
AL1|launched=true
AL1|status-change step=open text=null
AL1|openPath outcome={"kind":"admitted"}
AL1|status-change step=open text="Showing all features in view. 10 features loaded, including any outside the view."
AL1|open waitForSettle settled=true count=96 bound_hit=false (quietMs=3000, timeoutMs=180000)
AL1|status-at-open-end="Showing all features in view. 10 features loaded, including any outside the view."
AL1|screenshot t-07-open.png clip={"x":266,"y":40,"width":668,"height":712}
AL1|zoom-to-layer clicked=true
AL1|status-change step=zoom text=null
AL1|status-change step=zoom text="Showing all features in view. 10 features loaded, including any outside the view."
AL1|zoom waitForSettle settled=true count=475 bound_hit=false (quietMs=3000, timeoutMs=180000)
AL1|status-at-zoom-end="Showing all features in view. 10 features loaded, including any outside the view."
AL1|screenshot t-07-zoom.png clip={"x":266,"y":40,"width":668,"height":712}
AL1|not-drawn lines seen=0
AL1|DONE
```
In the log, `text=null` means `.residency-status` was absent from the page at that poll. The poller read the status about every 100 ms. The log's last line is `rc=0`.

## The four items of ADV-2026-12-17-50 item 5, as read from the app
1. **After the open:** the map showed one round shape, filling the view (image t-07-open.png). **After Zoom to layer:** the map showed ten round shapes in two rows of five (t-07-zoom.png).
2. **Shapes drawn:** 1 after the open, 10 after Zoom to layer.
3. **Status line when features stopped appearing**, at the open and again after Zoom to layer (lines `status-at-open-end` and `status-at-zoom-end` above). Both read:
```
Showing all features in view. 10 features loaded, including any outside the view.
```
4. **Any status line saying parts of the view are not drawn:** none. The run counted 0 such lines in 2 steps; the only texts seen were `null` and the sentence above.

The wait for features to stop used `waitForSettle`: render-trace quiet for 3000 ms, bound 180000 ms. Both calls settled and neither hit the bound. Before each settle the script waited for the first render-trace line of that step.

## The row's clauses against what the app showed
- **Expected, on the open:** one round shape, with neighbours' edges perhaps showing. The image shows one round shape and no neighbour edges. The status is the within-budget sentence with N = 10. This matches the row.
- **Expected, after Zoom to layer:** ten round shapes in two rows of five, and the same sentence with N = 10. This matches the row.
- **Watch** (the status line never says parts of the view are not drawn, and every feature draws): 0 not-drawn lines, and 10 shapes drew.
- **The finding** (the over-budget sentence at any point, or fewer than ten shapes): not seen.
- **Recorded case 1** (the "some areas were not loaded" sentence at either end): not seen.
- **Recorded case 2** (the "part of this view failed to load" sentence at either end): not seen.
- **Recorded case 3** (an error in place of the shapes): not seen. `openPath` returned `{"kind":"admitted"}`.
- **Interim state:** after the click, `.residency-status` was briefly absent (`null`) before the sentence returned. The row does not mention this.

## The two images (paraphrase)
- **t-07-open.png:** one large round shape, light blue on white, centred and filling most of the canvas. No other shape and no neighbour edges are visible.
- **t-07-zoom.png:** ten equal round shapes, light blue on white, in two rows of five. They are evenly spaced and sit in the middle band of the canvas, with white above and below.

## The script
The file is D:/wt-data/c3row-1217/t/t-07-al1.mjs.
````
// C-3 AL1 trial script (tester). Prints AL1| lines only; writes only t-07-open.png and t-07-zoom.png.
import { pathToFileURL } from "node:url";
import { writeFileSync } from "node:fs";

const lib = await import(pathToFileURL("D:/wt/c3row/frontends/shell/e2e/lib.mjs").href);
const { attachOrLaunch, attachConsole, waitForSettle } = lib;

const FIXTURE = "D:\\wt\\c3row\\target\\fixtures\\manual-walkthrough\\ten-large-rings.parquet";
const OUTDIR = "D:/wt-data/c3row-1217/t";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const say = (s) => console.log(`AL1|${s}`);

let step = "start";
const seen = [];
let poll = true;
let session = null;

async function readStatus(page) {
  try {
    return await page.evaluate(() => {
      const el = document.querySelector(".residency-status");
      return el ? el.textContent : null;
    });
  } catch {
    return undefined;
  }
}

async function poller(page) {
  let last = "\u0000never";
  while (poll) {
    const t = await readStatus(page);
    if (t !== undefined && t !== last) {
      last = t;
      seen.push({ step, t });
      say(`status-change step=${step} text=${JSON.stringify(t)}`);
    }
    await sleep(100);
  }
}

async function shot(page, name) {
  const box = await page.evaluate(() => {
    const r = document.querySelector(".working-canvas").getBoundingClientRect();
    return { x: r.left, y: r.top, width: r.width, height: r.height };
  });
  const cdp = await page.context().newCDPSession(page);
  const { data } = await cdp.send("Page.captureScreenshot", { format: "png", clip: { ...box, scale: 1 } });
  writeFileSync(`${OUTDIR}/${name}`, Buffer.from(data, "base64"));
  say(`screenshot ${name} clip=${JSON.stringify(box)}`);
}

async function settle(consoleHandle, label) {
  // wait for the first render-trace line after the step began, then for quiet (waitForSettle: 3000 ms quiet, own bound 180000 ms)
  const base = consoleHandle.renderTrace().length;
  const t0 = Date.now();
  while (consoleHandle.renderTrace().length === base && Date.now() - t0 < 30_000) await sleep(200);
  const r = await waitForSettle(() => consoleHandle.renderTrace(), { quietMs: 3000, timeoutMs: 180_000 });
  say(`${label} waitForSettle settled=${r.settled} count=${r.count} bound_hit=${!r.settled} (quietMs=3000, timeoutMs=180000)`);
  return r;
}

try {
  step = "launch";
  session = await attachOrLaunch();
  const { page, launched } = session;
  say(`launched=${launched}`);
  const consoleHandle = attachConsole(page);
  for (let i = 0; i < 100; i++) {
    const has = await page.evaluate(() => typeof window.__SPATIAL_E2E__?.openPath === "function");
    if (has) break;
    await sleep(200);
  }
  poller(page);
  step = "open";
  const outcome = await page.evaluate((p) => window.__SPATIAL_E2E__.openPath(p), FIXTURE);
  say(`openPath outcome=${JSON.stringify(outcome)}`);
  await settle(consoleHandle, "open");
  const openText = await readStatus(page);
  say(`status-at-open-end=${JSON.stringify(openText)}`);
  await shot(page, "t-07-open.png");

  step = "zoom";
  const clicked = await page.evaluate(() => {
    const row = document.querySelector(".layers-row");
    const btn = row ? Array.from(row.querySelectorAll("button")).find((b) => (b.textContent || "").trim() === "Zoom to layer") : null;
    if (!btn) return false;
    btn.click();
    return true;
  });
  say(`zoom-to-layer clicked=${clicked}`);
  if (!clicked) throw new Error("Zoom to layer button not found in .layers-row");
  await settle(consoleHandle, "zoom");
  const zoomText = await readStatus(page);
  say(`status-at-zoom-end=${JSON.stringify(zoomText)}`);
  await shot(page, "t-07-zoom.png");

  const notDrawn = seen.filter((s) => /not drawn/.test(s.t || ""));
  say(`not-drawn lines seen=${notDrawn.length}`);
  for (const s of notDrawn) say(`not-drawn step=${s.step} text=${JSON.stringify(s.t)}`);
  poll = false;
  say("DONE");
} catch (e) {
  poll = false;
  say(`ERROR ${e && e.message ? e.message : String(e)}`);
}
process.exit(0);
````

## Heavy calls
Every command below ran with the prefix `TMP=D:/wt-data/c3row-1217/t/tmp TEMP=D:/wt-data/c3row-1217/t/tmp CARGO_TARGET_DIR=D:/wt-targets/c3row SPATIAL_IDE_AUDIT_LOG=D:/wt-data/c3row-1217/t/audit/publish.jsonl`, each in its own hold with the brief's shape. The hold files are m-01 to m-05, and I did not read other projects' lines in them.

| Step | Command | Exit | Log |
|---|---|---|---|
| 1 | `npm --prefix D:/wt/c3row/frontends/shell ci` | 0 | t-03-npmci-shell.log |
| 2 | `npm --prefix D:/wt/c3row/renderer/bundle-viewer ci` | 0 | t-04-npmci-viewer.log |
| 3 | `npm --prefix D:/wt/c3row/frontends/shell run build` | 0 | t-05-build.log |
| 4 | `timeout 2700 cargo build --manifest-path D:/wt/c3row/frontends/shell/src-tauri/Cargo.toml --locked` | 0 | t-06-cargo.log |
| 5 | `timeout 1800 node D:/wt-data/c3row-1217/t/t-07-al1.mjs` | 0 | t-07-al1.log |

Last lines of each log:
- **t-03 (shell npm ci):** `6 vulnerabilities (3 moderate, 2 high, 1 critical)`, then `npm audit fix` hints, then an allow-scripts warning for `esbuild@0.25.12 (postinstall: node install.js)`, then `rc=0`.
- **t-04 (viewer npm ci):** the same shape with `esbuild@0.28.2`, then `rc=0`.
- **t-05 (build):** `✓ built in 6.26s`, preceded by a chunk-over-500-kB warning, then `rc=0`.
- **t-06 (cargo):** its last compile lines were `Compiling spatial-engine v0.0.0 (D:\wt\c3row\engine)` and `Compiling spatial-kernel v0.0.0 (D:\wt\c3row\kernel)`. Then `Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 14m 14s` and `rc=0`.
- **t-07:** the AL1| lines above, then `rc=0`.

Hold and release lines (masked):
- The hold lines read `MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF shell=bash.exe:<pid> also=bash.exe:<pid> (commands started from now on inherit it; release when done)`.
- The release lines read `MACHINE_RELEASED project=SpatialIDE shell=bash.exe:<pid> affinity=FF (cores 0-7)`.
- m-01 also holds `MACHINE_WAITING shared: turn of SpatialIDE held by pid 15680 since 2026-12-17T16:29:57.320Z` repeated, from before its hold was granted.
- The other four hold files hold one hold line and one release line each.
- No exit code of 96 to 99.

## Audit log
No line naming an audit log was printed by any output. D:/wt-data/c3row-1217/t/audit is empty after the run.

## app.log
D:/wt/c3row/frontends/shell/e2e/out/app.log is 0 bytes, so it has no ` warn ` or ` error ` lines. The launch wrote no stderr file into e2e/out. The e2e/out folder after the run held only app.log and tauri.e2e.conf.json; I copied both as t-09-out-app.log and t-09-out-tauri.e2e.conf.json. The config overlay's debugging port is 9223.

## Before and after
- **Before** (in D:/wt-data/c3row-1217/t/t-01-before.txt):
  - HEAD was 92e1342d54f4e37fde2f174c72e872358cc2bb2b.
  - The porcelain was empty.
  - Disk free was C: 98412 MB and D: 183948 MB.
  - No spatial-ide-shell.exe was running and 0 LISTENING rows were on 5180 or 9223.
  - The fixture was 22973718 bytes with sha256 c3b8e9d9d02b858f20bce97dff39273d326794b3109d0082cf07acb8f3bd7a37, as given.
  - The log folder held 2262 session files, and its listing is saved as t-02-logs-before.txt.
  - PAUSE did not exist in D:/wt-data/port-1130, so step 4 did not apply. I wrote no ACK.
- **After:**
  - HEAD was unchanged and the porcelain was empty.
  - Disk free was C: 98360 MB and D: 176493 MB, above both floors.
  - The fixture's size and sha256 were identical to before.
  - The log folder gained one name: `session-1797528748.log`. I opened nothing in it. The after listing is t-08-logs-after.txt.
- **Right after the run,** the app was still running, as the harness leaves it. 5180 was held by vite pid 27924 and 9223 by pid 43172.

## Processes stopped
All were mine, with command lines holding `wt\c3row\` or `wt-targets/c3row`. I stopped them by one `taskkill //T //F //PID 13776` on the tree's root. The two further calls (pids 27924 and 20332) found their processes already gone.
- cmd.exe 13776: `cmd.exe /d /s /c "npx tauri dev --config D:\wt\c3row\frontends\shell\e2e\out\tauri.e2e.conf.json"`.
- node.exe 76444: the npx child of that cmd.
- cmd.exe 52812: the tauri child cmd.
- node.exe 48884: tauri.js dev.
- node.exe 27924: the vite process.
- spatial-ide-shell.exe 20332: `D:/wt-targets/c3row\debug\spatial-ide-shell.exe`.
- The same taskkill also ended 12 other children of that tree, with no command line checked: pids 14612, 55864, 70192, 54328, 71008, 65036, 43172, 51120, 17724, 53832, 71532, 67440, 67776.
- Afterwards no spatial-ide-shell.exe was running and 0 LISTENING rows were on 5180 or 9223.

## Files I wrote and read
- **Wrote**, in D:/wt-data/c3row-1217/t/:
  - t-01-before.txt, t-02-logs-before.txt, t-08-logs-after.txt
  - t-03-npmci-shell.log, t-04-npmci-viewer.log, t-05-build.log, t-06-cargo.log
  - t-07-al1.mjs, t-07-al1.log, t-07-open.png, t-07-zoom.png
  - t-09-out-app.log, t-09-out-tauri.e2e.conf.json
  - m-01-hold.txt to m-05-hold.txt
- **Written by builds and the launch, not by me directly:** the npm ci runs wrote node_modules in two folders of the worktree, the build wrote frontends/shell/dist, the launch wrote e2e/out, and the folder tmp got the app's scratch store.
- **Read:**
  - D:/wt/c3row/frontends/shell/MANUAL-WALKTHROUGH.md, Part AL.
  - The form, via `git show origin/main:`.
  - e2e/README.md, e2e/open-fills-fit-view.mjs, e2e/debug-session.mjs, e2e/lib.mjs.
  - src/layout/regionParts.tsx.
  - The files in my folder.

## Paths needed and not given
None.

## Departures from the brief
- The git porcelain check printed nothing at all, rather than untracked lines under target/. This is not a departure in outcome.
- My first `cat` of t-01-before.txt printed the whole log folder listing, which the tool cut. I then read only counts and the tail. This happened before the "ls by name only" listing was saved, so the log folder was listed by name only, as required.
- The script ends with `process.exit(0)`, which leaves the launched app running by the harness's design. I stopped the app afterwards, as step 6 says.
- The `.layers-row` click is found by the button's exact visible text "Zoom to layer", inside `.layers-row`.

REPORT PATH: state/consults/2026-12-17-c3-walkthrough-row-and-its-fixture-al1-trial-tester-report.md

No call was refused.
