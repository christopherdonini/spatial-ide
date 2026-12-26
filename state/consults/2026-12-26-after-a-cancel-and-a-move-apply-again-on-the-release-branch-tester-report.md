APPLY AGAIN ON THE BRANCH at 18036c1ea: starts 4, valid 1; after Apply the view came back yes 1 of 1; the map fitted itself again yes; the sentence at rest "Showing all features in view. 25600 features loaded, including any outside the view."; the window stayed to the end; processes stopped no; floors held yes

**Read this before wording the limitation.**
- The run got only **1 valid start of the 2 wanted**.
- In the other 3 starts (s02, s03, s04), the view did **not** stand unfilled after the Cancel and the move. It filled by itself, and Apply was never pressed there.
- At the 20 s reading each of those three showed "Showing all features in view. 25600 features loaded, including any outside the view.", with nothing queued and 110 of 160 regions drawn.
- Main's B4 reached the unfilled state in both of its 2 starts, although other acts in that report had starts of this same kind. These counts are small and I make no cause claim.
- "After a Cancel and a move the view stands unfilled" is therefore not what every start on this branch did. It happened in 1 of 4.

**Identity and harness**
- I observe myself running as Sonnet 5.6 (claude-sonnet-5-6), with no override and no handoff. I have no usage figures at hand.
- Real interface: Apply, Cancel and the drag are real mouse acts. The file is opened by the e2e `openPath` hook, and drawn regions are read by the `capturePixels` hook.
- Result claims point to `D:/wt-data/b4-1226/t/t-07-driver.log` and the pictures in `D:/wt-data/b4-1226/run`. All exist.
- Every line here describes commit 18036c1ea.
- The one valid start reached its printed result. The three void starts stopped at the state check and say nothing about Apply.

**Each start**

| start | state at the press (in flight, queued) | earlier state reached | Apply clicked | result |
|---|---|---|---|---|
| B4-s01 | 1, 119 | yes | yes | valid |
| B4-s02 | 2, 120 | no | no | void |
| B4-s03 | 0, 118 | no | no | void |
| B4-s04 | 1, 119 | no | no | void |

In all four, the Jobs tab could not be opened (a 10000 ms click timeout, as on main). The Cancel used was the filter's button.

**B4-s01, the valid start**
- **Earlier state:** reached. The sentence was "Showing 10490 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail." Nothing was in flight, 121 areas were queued, 109 of 160 regions were drawn, and Cancel stood.
- **Apply:** the button was present and enabled, the filter text read "k = 1", and a real click was made with the text untouched. The Enter fallback was not needed.
- **Cleared:** the sentence line went empty (null) at +50.8 ms, and the queue dropped to 0 and then rose to 137. No picture was taken of a cleared canvas, so clearing is read from these two, not seen.
- **Fitted again:** yes. The view after was centre [2607950, 1207950], zoom -5.3002. At rest before the first Apply it was [2608000, 1207984], zoom -4.8226, which is the unfiltered open.
  - This log does not print the centre just before the second Apply.
  - The 12-24 log of the same driver on the same commit (`t-22-ob-driver.log`, control start) has [2604285.6, 1207950] after the same drag.
  - In this run's pictures the data square sits right of centre before Apply and centred after it.
- **At rest:** "Showing all features in view. 25600 features loaded, including any outside the view." came at +15656.2 ms. Nothing was in flight or queued, 100 of 160 regions were drawn and 60 not, and Cancel and the Jobs row were gone.
- **Requests:** 141 `viewport_query` lines, 140 of them with an area, from +642.5 ms to +15569.6 ms. There were 141 `stream-issued` lines and 67 `tile-ingest` lines carrying 25600 rows. In flight peaked at 3. The wait ended at 20951 ms.
- **Further driver steps:** none after B4 apart from two pictures.
- **Pictures, by eye** (`pic-b-B4-s01-reached-window.png`, then `pic-b-B4-s01-after-B4-window.png` and `pic-b-B4-s01-after-B4.png`):
  - Before Apply there is a **part missing**. The data square is drawn only as sparse vertical stripes with gaps, plus one dense block at bottom left.
  - After Apply the view is **whole**: one evenly dotted square, centred, with no gaps. The regions counted as not drawn lie outside the square.
  - The view is not over the render budget by itself.

**B4-s02, s03 and s04 (void)**
In each, 20 s after the drag the line read as quoted at the top, with 0 queued, 0 in flight and 110 of 160 drawn. Requests had still been in flight during the last 10 s of that wait (maximum 2).

**Against main's two starts** (from main's report)

| | main s01 / s02 | branch s01 |
|---|---|---|
| area requests | 140 / 140 | 140 |
| first area request | +989 / +625 ms | +642.5 ms |
| all-shown sentence | +16.8 / +15.3 s | +15.7 s |
| rows | 25600 / 25600 | 25600 |
| in flight peak, queued peak | 3, 137 | 3, 137 |
| regions drawn | 109 to 100 | 109 to 100 |
| feature count | 10490 to 25600 | 10490 to 25600 |
| wait ended | 22.1 / 20.7 s | 21.0 s |

In the valid start, Apply behaves as main's did. The times are page clocks on a shared laptop: they show order, and no speed is claimed.

**What the run does not show**
- A second valid Apply start on the branch.
- Why three starts filled by themselves.
- What the canvas looks like at the moment of clearing.
- Anything about Apply from a view that was already filled.
- Whether `tauri dev` rebuilt before launching, because the app log is empty.
- The loss printout never fired, so that added code is **untested**.
- No frame time or memory was measured.

**Script and copy** (all in `D:/wt-data/b4-1226/t`)
- `t-03-make-copy.mjs`: 4342 bytes, sha256 08cfb6c973b469344e18494087536e4e8475806c83ab3e8517eac7d328bb61ea
- `t-04-drive-b4.mjs` (the copy): 26488 bytes, sha256 ab83eed7c86b90fbbc8150bdf6080c06c8c347121255a76db31886d1b6691fae
- `t-05-proclist.ps1` (used by the addition): 800 bytes, sha256 148a060f2cfbe5797a7daf18995a4c85077566ea556b9e38e4d355c46b27b012
- `t-01-before.sh`: 888 bytes, sha256 274ea9e9a82185fd253732bc5d3c5194be3dc2c4700a8e3b7448c5561ae5fd3f
- `t-09-procs.ps1`: 466 bytes, sha256 34172883b84ba2b15bb2d44fda7cea1bc7431ad3fd05be3525fe8b484edc46c9
- Source driver: hash matched the brief.

The diff changes four things:
- T.
- The loss printout. To read the launched process's exit code, the copy wraps `spawn` and passes its arguments through unchanged.
- The event hooks.
- "No further start" after a loss.

The diff as printed, from `t-03-make-copy.log`:

```diff
@@ -6,8 +6,40 @@ import { pathToFileURL } from "node:url";
 import { copyFileSync, existsSync } from "node:fs";
 
 const SHELL = "D:/wt/twin4-1224/frontends/shell";
-const T = "D:/wt-data/twin4-r6-1224/ob";
+const T = "D:/wt-data/b4-1226/run";
 const FILE_H = "D:\\wt-data\\applypan-1222\\files\\H.parquet";
+// ---- addition: what is printed at a loss of the window ----
+// The launch call of lib.mjs is passed on unchanged; its handle is kept so that its exit can be read.
+import childProcess from "node:child_process";
+import { syncBuiltinESMExports } from "node:module";
+const realSpawn = childProcess.spawn;
+let launchedChild = null;
+childProcess.spawn = function (...a) {
+  const c = realSpawn.apply(this, a);
+  if (Array.isArray(a[1]) && a[1].includes("tauri")) launchedChild = c;
+  return c;
+};
+syncBuiltinESMExports();
+let lost = false, ending = false;
+const lossReports = [];
+function lossReport(what) {
+  if (ending) return;
+  lost = true;
+  lossReports.push((async () => {
+    console.log(`LOSS|${what}|wall=${new Date().toISOString()}`);
+    try {
+      const out = childProcess.execFileSync("powershell.exe", ["-NoProfile", "-ExecutionPolicy", "Bypass", "-File", "D:/wt-data/b4-1226/t/t-05-proclist.ps1"], { encoding: "utf8", timeout: 60000 });
+      for (const l of out.split(/\r?\n/)) if (l.trim()) console.log(`LOSS|process|${l}`);
+    } catch (e) { console.log(`LOSS|process list failed: ${String(e.message).split("\n")[0]}`); }
+    try {
+      const res = await fetch("http://127.0.0.1:9223/json/version", { signal: AbortSignal.timeout(5000) });
+      console.log(`LOSS|port 9223 /json/version answers|status=${res.status}|${(await res.text()).replace(/\s+/g, " ")}`);
+    } catch (e) { console.log(`LOSS|port 9223 /json/version does not answer: ${e.message}`); }
+    const c = launchedChild;
+    console.log(c ? `LOSS|launched process|pid=${c.pid}|ended=${c.exitCode !== null || c.signalCode !== null}|exit code=${c.exitCode}|signal=${c.signalCode}|wall=${new Date().toISOString()}` : "LOSS|launched process|no handle: the driver launched none");
+  })());
+}
+// ---- end of the addition's first part ----
 const lib = await import(pathToFileURL(SHELL + "/e2e/lib.mjs").href);
 const { attachOrLaunch, canvasRect, doWheel } = lib;
 
@@ -327,16 +359,20 @@ try {
   session = await attachOrLaunch({ timeoutMs: 300_000 });
   emit(`CR|launched=${session.launched}|store=${session.store}`);
   const page = session.page;
+  page.on("close", () => lossReport("event: page close"));
+  page.on("crash", () => lossReport("event: page crash"));
+  page.context().on("close", () => lossReport("event: context close"));
+  session.browser.on("disconnected", () => lossReport("event: browser disconnected"));
   await page.waitForFunction(HOOKS_READY, null, { timeout: 60000 });
   emit(`CR|page ready|url=${page.url()}`);
   for (const act of ACTS) {
     const need = act === "control" ? 1 : 2;
     let valid = 0, starts = 0; const outcomes = [];
-    while (valid < need && starts < 4) {
+    while (!lost && valid < need && starts < 4) {
       starts += 1;
       const label = `${act}-s${String(starts).padStart(2, "0")}`;
       let o;
-      try { o = await oneStart(page, label, act); } catch (e) { emit(`CR|${label}|stopped by an error of the instrument or the app: ${String(e.message).split("\n")[0]}`); o = "error"; }
+      try { o = await oneStart(page, label, act); } catch (e) { emit(`CR|${label}|stopped by an error of the instrument or the app: ${String(e.message).split("\n")[0]}`); o = "error"; if (/has been closed/.test(String(e.message))) lossReport(`a call in ${label} answered: ${String(e.message).split("\n")[0]}`); }
       emit(`CR|${label}|RESULT|${o}`);
       outcomes.push(o);
       if (o === "valid") valid += 1;
@@ -346,8 +382,11 @@ try {
 } catch (e) {
   emit(`DRIVER-ERROR|${String(e && e.stack ? e.stack : e).replace(/\r?\n/g, " // ")}`);
   rc = 1;
+  if (/has been closed/.test(String(e && e.message))) lossReport(`a call answered: ${String(e.message).split("\n")[0]}`);
 } finally {
   clearTimeout(watchdog);
+  await Promise.all(lossReports);
+  ending = true;
   try { await session?.stop(); } catch (e) { emit(`STOP-ERROR|${e.message}`); }
   for (const f of ["app.log"]) { const src = `${SHELL}/e2e/out/${f}`; if (existsSync(src)) { try { copyFileSync(src, `${T}/appout-${TAG}-${f}`); emit(`CR|copied ${f} to t/appout-${TAG}-${f}`); } catch (e) { emit(`CR|copy of ${f} failed: ${e.message}`); } } }
 }
```

**Build**
- `cargo build --no-default-features --locked` ran from `frontends/shell` and ended with rc=0 (`t-06-build.log`).
- The target folder `D:/wt-targets/twin4-1224` was absent at the start, so **DuckDB was compiled from the start**.

**Hold lines and exit codes**
- Each was one background call in the brief's hold form, and both ended with exit code 0.
- `m-01-hold.txt` (build, 60 min): the hold was granted, both drives were above the floor before and after, and it was released.
- `m-02-hold.txt` (app run, 60 min): it first waited twice behind another turn of SpatialIDE, then was granted. Floors were above before and after, `app free after 0 s`, and it was released.
- The driver ended with rc=0 (`t-07-driver.log`).
- There were no warm-ups and no launch beyond the driver's one. It made no LOSS line and no "has been closed" answer.

**Opening and closing checks** (`t-01-before.log`, `t-08-after.log`)
- HEAD was 18036c1ea63847358e701efe11908581c5249877 and porcelain was clean, both times.
- The driver sha256 was 1b318add3827ce60216b9f7048c2c51e447704de02d6bc7d6cc573074beb225e.
- The file is 1025956625 bytes, sha256 d87b65d811481e0d3ad764bc19fe91fe67af5f3237ce1dd254039825e2199f41.
- Floors were above, no `spatial-ide-shell.exe` ran, and nothing listened on 5180 or 9223.

**Processes stopped**
- None.
- The closing search (`t-10-procs.log`) matched three `bash.exe` processes (pids 21376, 65048 and 73084), nested one in another. I take them to be the shell of my own search call. I did not stop them.

**Departures from the brief:**
- The three matched processes are given here by name and pid only. Their command lines hold the profile path, so they are in `t-10-procs.log` and not reproduced.
- Otherwise none.

REPORT PATH: state/consults/2026-12-26-after-a-cancel-and-a-move-apply-again-on-the-release-branch-tester-report.md

No call was refused.

---

The custodian's note, not the tester's words: filed as the tester gave it, unchanged. The custodian compared the four results, the states at the press and the sentences with the driver's log: equal. The run is the one that ADV-2026-12-25-21 item 5 allows for the words of the release branch. Two places of the architect's draft follow from it: the count of the script's tries, which was 5 of 6 and is 6 of 10 with these four starts, and the clause on Apply, which is now run on the branch, one start.
