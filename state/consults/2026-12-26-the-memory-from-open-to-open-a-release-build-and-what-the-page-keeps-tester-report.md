THE MEMORY FROM OPEN TO OPEN, A RELEASE BUILD: eight opens: renderer grows, graphics grows, app mixed; after a forced collection: renderer stays, graphics stays, contexts 8, canvases 8, sockets 0; second life, listeners taken away: renderer falls, graphics falls, contexts 4 to 1; observers disconnected: not made; opens admitted 12 of 12; windows lost none; floors held yes

Run on 2026-12-26, a run to learn, on D:/wt/twin4-1224 at 18036c1ea63847358e701efe11908581c5249877, clean before and after. One run of each life. "Grows" and "mixed" are the table script's rule. "Falls" and "stays" use the fall fixed for the listeners step (at least half the mean step, points 1 to 4 of the same life). I applied the same yardstick to the plain collection.

Nothing of the app was changed, and no print had to be left out. Every one of the 12 quiet waits ended at its 120 s limit, not by the quiet rule (see "The opens").

**Model and handoff:** I observe Sonnet 5.6 (`claude-sonnet-5-6`). I made no override. There was no context handoff.

## First life (N1), eight opens in one page

Private bytes in MB of 1048576 bytes. The clock is the rest's end in UTC. A value is the lowest in the last 15 s of the rest.

| point | rest end | app MB | app handles | renderer MB | renderer handles | GPU MB | GPU handles | browser MB | browser handles | app highest MB since point before | sampler lines in 15 s |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 | 06:34:17 | 6.4 | 358 | 66.7 | 267 | 36.7 | 455 | 33.8 | 1270 | 6.4 | 7 |
| 1 | 06:36:54 | 271.0 | 397 | 559.5 | 340 | 359.5 | 475 | 31.6 | 1263 | 4074.1 | 7 |
| 2 | 06:39:33 | 262.8 | 399 | 1026.3 | 343 | 634.0 | 479 | 33.2 | 1270 | 4115.3 | 7 |
| 3 | 06:42:13 | 244.6 | 383 | 1499.1 | 346 | 907.9 | 480 | 32.7 | 1264 | 4262.9 | 8 |
| 4 | 06:44:54 | 219.9 | 383 | 1964.6 | 349 | 1185.0 | 485 | 32.7 | 1259 | 4157.4 | 7 |
| 5 | 06:47:36 | 233.6 | 383 | 2447.9 | 352 | 1458.1 | 488 | 32.7 | 1254 | 4208.5 | 7 |
| 6 | 06:50:18 | 302.4 | 383 | 2899.4 | 355 | 1732.0 | 491 | 32.6 | 1250 | 4152.8 | 8 |
| 7 | 06:53:01 | 378.9 | 399 | 3365.9 | 358 | 2010.9 | 494 | 32.5 | 1246 | 4196.6 | 7 |
| 8 | 06:55:44 | 286.5 | 383 | 3891.8 | 377 | 2287.6 | 495 | 32.6 | 1250 | 4533.4 | 7 |
| 8-after-collection | 06:56:20 | 286.5 | 383 | 3835.1 | 361 | 2287.6 | 497 | 32.6 | 1250 | 286.5 | 7 |

- **The rule, points 2 to 8:** app private mixed, handles flat. Renderer private grows, handles flat. GPU private grows, handles flat. Browser, crashpad handler and both utility processes flat and flat.
- **One more row from the table script:** a `browser(orphan)` with no value at any point. It is the GPU process's pid in the sampler's last line, after the app was stopped. That pid no longer exists.
- **Living objects after point 8:** 8 `WebGL2RenderingContext`, 8 `HTMLCanvasElement`, 0 `WebSocket`.
- **The collection:** renderer 3891.8 to 3835.1 (down 56.7), GPU 2287.6 to 2287.6. The mean step of points 1 to 4 is about 468 for the renderer.
- **Free memory:** lowest 66 percent of the run's first.

## Second life (N1b), the `matchMedia` wrap, four opens

| point | rest end | app MB | app handles | renderer MB | renderer handles | GPU MB | GPU handles | browser MB | browser handles | app highest MB since point before | sampler lines in 15 s |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 | 07:03:13 | 6.1 | 352 | 45.6 | 273 | 36.8 | 455 | 34.0 | 1275 | 6.1 | 8 |
| 1 | 07:05:50 | 176.6 | 377 | 560.3 | 341 | 360.0 | 475 | 31.8 | 1266 | 3446.9 | 8 |
| 2 | 07:08:29 | 160.9 | 377 | 1013.7 | 344 | 637.2 | 479 | 32.0 | 1272 | 4147.8 | 8 |
| 3 | 07:11:09 | 279.6 | 377 | 1487.1 | 347 | 916.5 | 482 | 32.9 | 1266 | 3782.2 | 7 |
| 4 | 07:13:49 | 249.2 | 377 | 1952.3 | 350 | 1187.2 | 485 | 32.8 | 1261 | 4144.9 | 7 |
| 4-after-collection | 07:14:21 | 249.2 | 377 | 1950.6 | 350 | 1187.2 | 485 | 32.8 | 1259 | 249.2 | 8 |
| 4-after-listeners | 07:16:51 | 249.2 | 377 | 585.1 | 341 | 391.5 | 473 | 32.8 | 1259 | 249.2 | 7 |

- **No rule for this life:** the table's rule needs points 2 to 8 and answers n/a.
- **4-after-collection:** contexts 4, canvases 4, sockets 0.
- **Listeners:** 4 queries noted, 4 living. 4 `change` listeners noted, 4 living, 3 taken away (opens 1, 2 and 3). The listener of open 4 stayed.
- **4-after-listeners:** contexts 1, canvases 1, sockets 0.
- **The fall, by the driver from the sampler's log:**

| process | at 4-after-collection | at 4-after-listeners | down by | mean step, points 1 to 4 | decision |
|---|---|---|---|---|---|
| renderer | 1950.6 | 585.1 | 1365.5 | 464.0 | falls |
| GPU | 1187.2 | 391.5 | 795.7 | 275.7 | falls |

- **The observers step was not made**, because a fall showed. No observer was disconnected.
- **When the fall shows:** the listeners line is stamped 07:16:20.4. The sampler's line at 07:16:19.455 reads renderer 3942.2 and GPU 1187.2. The line at 07:16:21.525 reads renderer 595.4 and GPU 634.9.
- **The counting inflates the renderer for a while.**
  - In this life it ran between the after-collection rest and the removal. The renderer rose to at least 5003.1 and never went below 1972.3 in those 59 sampler lines. GPU stayed at 1187.2 throughout. So the counting's own collection freed nothing before the removal.
  - In the first life the renderer read 9775.9 at 07:00:20 and 6871.7 at 07:00:26, when the app was stopped.
  - No table value is taken inside a counting.
- **Free memory:** lowest 82 percent of the run's first.

## Beside them: R1's table, made again by my copy of the table script

R1 is the development build with the harness's instrument.

| point | rest end | app MB | app handles | renderer MB | renderer handles | GPU MB | GPU handles | browser MB | browser handles | app highest MB since point before | sampler lines in 15 s |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 | 03:45:40 | 6.3 | 361 | 110.2 | 334 | 36.8 | 455 | 34.7 | 1283 | 6.3 | 7 |
| 1 | 03:46:34 | 189.8 | 396 | 599.9 | 346 | 360.4 | 477 | 33.9 | 1291 | 4140.4 | 7 |
| 2 | 03:47:30 | 252.8 | 392 | 1068.3 | 349 | 630.9 | 479 | 33.7 | 1276 | 3978.0 | 7 |
| 3 | 03:48:25 | 323.8 | 408 | 1538.9 | 352 | 907.6 | 482 | 33.7 | 1275 | 4383.4 | 8 |
| 4 | 03:49:23 | 283.7 | 392 | 2133.8 | 377 | 1186.2 | 488 | 33.6 | 1274 | 3960.1 | 7 |
| 5 | 03:50:23 | 284.1 | 392 | 2476.7 | 358 | 1456.5 | 489 | 33.8 | 1288 | 4255.0 | 7 |
| 6 | 03:51:23 | 366.6 | 412 | 2941.7 | 361 | 1729.0 | 492 | 33.8 | 1282 | 4244.2 | 8 |
| 7 | 03:52:53 | 329.2 | 396 | 3533.3 | 382 | 2007.8 | 495 | 33.8 | 1277 | 4550.6 | 8 |
| 8 | 03:54:03 | 367.7 | 408 | 3875.0 | 367 | 2282.1 | 496 | 33.8 | 1272 | 4324.7 | 8 |

R1's rule: app mixed, renderer grows, GPU grows, browser flat.

## The first four points of the two lives

| point | renderer N1 | renderer N1b | GPU N1 | GPU N1b | app N1 | app N1b |
|---|---|---|---|---|---|---|
| 1 | 559.5 | 560.3 | 359.5 | 360.0 | 271.0 | 176.6 |
| 2 | 1026.3 | 1013.7 | 634.0 | 637.2 | 262.8 | 160.9 |
| 3 | 1499.1 | 1487.1 | 907.9 | 916.5 | 244.6 | 279.6 |
| 4 | 1964.6 | 1952.3 | 1185.0 | 1187.2 | 219.9 | 249.2 |

The wrap did not change the growth of the renderer or the graphics process: at points 1 to 4 the two lives lie within 13 MB of each other in both, while the app's own process moves up and down in both.

## The four readings of architect.md

| reading | what the prints show for it | what they show against it | standing |
|---|---|---|---|
| 1. The library's watchers keep each earlier canvas, context and Deck | Contexts and canvases count up with the opens (8 and 8, 4 and 4). A forced collection frees none. After the three earlier listeners were taken away: contexts 4 to 1, canvases 4 to 1, renderer down 1365.5 and GPU down 795.7 | Nothing. After removal the renderer is 24.8 and the GPU process 31.5 above this life's point 1; I did not look further into that | **Shown**, for the listeners: in this build the earlier canvases' `change` listeners on the `matchMedia` queries are what keeps that memory |
| 2. Nothing holds it; it waits for the collector | Nothing in the prints before the removal | The forced collection and 30 s gave back 56.7 (N1) and 1.7 (N1b) in the renderer and 0.0 in the GPU process. Contexts stayed 8 and 4 | Not borne out |
| 3. A socket that never ended keeps the old session | Nothing | 0 living `WebSocket` objects at all three counts | Not borne out at the moments counted |
| 4. Development mode or the harness | Nothing | A release-profile build with no page instrument steps as R1 did (point 8: renderer 3891.8 against 3875.0, GPU 2287.6 against 2282.1) | Not needed for the growth. The attached debugger connection and the `openPath` hook were still there |

The prints name the listeners as the holder. They do not count Decks, layers or rows, so the later links of chain A stay a reading. The fall that ADV-2026-12-26-16, item 4, asks for is there. The reviewer's reading under item 5 is not mine.

## The opens

- **Answers:** all 8 of N1 and all 4 of N1b answered, verbatim, `{"kind":"admitted"}`.
- **Status bar at point 0, both lives:** empty, and no residency sentence.
- **Status bar at points 1 to 8 (N1) and 1 to 4 (N1b),** the same every time, verbatim: `"Showing 400000 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling is paused until the next pan or zoom.\n[P6 placeholder] source watch: watching"`
- **Residency sentence at the same points:** the part of that string before `\n`.
- **Residency instrument:** read back `false` at every point.
- **Quiet:** `quiet: false` at all 12 opens, waits between 120080 and 120846 ms. The rule asks for both counts at zero, and the driver did not print the counts, so which one stayed above zero is not recorded.
- **What that changes against R1:** each point here follows about 120 s of waiting plus the 30 s rest. R1's quiet waits were about 15 to 30 s.

## What the two lives do not show

- **The installer's build:** this is the measure build (release profile, `measure-build` feature). The test hooks are compiled in, the debug port is open, and the file is opened by `openPath`, not by the dialog.
- **Scope:** one file, one machine, Windows, one run of each life, no more than eight opens. Whether the browser later drops old contexts is not shown.
- **Not run:** a filter, a Cancel, a drag, a reload, another file, the head 2e3cb4a0.
- **Not counted:** what hangs from each listener (Deck, layers, rows, buffers). Sockets were counted only at the ends, not at each point.
- **The observers:** whether they hold anything by themselves, as the step was not made.
- **After the removal:** whether the page works normally. Nothing was done after it but the prints.
- **A repair:** none was tried.

## The harness

The files are in D:/wt-data/memrun2-1226/t. Script hashes are the same before and after the lives.

| script | bytes | sha256 | copied from |
|---|---|---|---|
| t-02-check.sh | 768 | 603e6fd6bac654424c68ab78dbf00413387678b552470b864f1625598472ab21 | R1's t-02-check.sh |
| t-03-proclist.ps1 | 1234 | c31589ebbbe6d1d7f6ead7ffa0158a3cee470c91aa9f021e67b4efcf0a3d7c0e | R1's, byte-identical |
| t-04-memrun-drive.mjs | 14242 | 151c01221f2de48a0ce2802f719c1229059dbb0ff7264ecfdb46b5fdcb3a8d18 | R1's, diff below |
| t-05-sampler.ps1 | 2774 | 72e63da87aff77843960173b1d2bddd2fdbcac205857ebf285eee680d712349e | R1's, byte-identical |
| t-06-run.sh | 720 | c549fae7ae7f62982968a276e1256017b52f73ae29d84e720ea7397c3675826b | R1's, diff below |
| t-07-table.mjs | 4748 | a46c7ebbabbb6abbaaa749acb50ca31afe8ca8e381a4568c75b192bfa0d6a7b8 | R1's, byte-identical |
| t-08-values.mjs | 1478 | 2115059a6e91155c919957bee5bd20f275736504e8b7d501c22dddd92b68bb32 | new (value-taking, used by driver and extra script) |
| t-09-extra.mjs | 1787 | 237653315e035e99455da7e78e60bbfc80b8b4c3effc481d5e6c33eb0ba05c40 | new |
| t-22-leftovers.ps1 | 714 | 403898bc36ff1c42505c9cfbb52447b548e1e07417197a2c68d6d2153147a143 | R1's t-22, two lines changed |

**Offline check before any app run (t-11-selftest.log):** on R1's two logs, with point 8 renamed to an EXTRA line in a copy (t-10), the extra script gave the table script's row 8 exactly.

**t-02-check.sh diff:** line 4, `for w in twin4-1224 cancel-runs-1224; do` became `for w in twin4-1224; do`.

**t-06-run.sh diff:**
```
3c3
< # Usage: t-06-run.sh <run name> <shell folder of the checkout> <same-page|reload> <sampler log>
---
> # Usage: t-06-run.sh <run name> <shell folder of the checkout> <same-page|second> <sampler log>
5c5
< T=D:/wt-data/memrun-1226/t
---
> T=D:/wt-data/memrun2-1226/t
```

**t-22-leftovers.ps1 diff:** the match `'twin4-1224|cancel-runs-1224|memrun-1226'` became `'twin4-1224|memrun2-1226'`, and "three folder names" in line 1 became "two folder names".

**Driver diff,** as `diff` printed it, but for the one marked cut:
```
1,3c1,6
< // Driver for "memory from open to open" (2026-12-26). One life of the app: point 0 with no file open, then eight opens of one file.
< // INSTALL, HOOKS_READY, quiet and the loss printout are copied from D:/wt-data/lostwindow-1226/t/t-05-drive-branch.mjs (read only).
< // No filter, no Cancel, no drag, no click; the residency instrument is left as the app starts it (read back, never set).
---
> // Driver for "memory from open to open, second" (2026-12-26): a build with the release profile, no page instrument.
> // Life "same-page": point 0 with no file open, eight opens of one file, then the prints.
> // Life "second": a wrap of matchMedia before the first open, four opens, the prints, the earlier canvases' listeners taken away,
> // the prints, and, only where no fall shows there, the living observers disconnected and the prints once more.
> // A copy of D:/wt-data/memrun-1226/t/t-04-memrun-drive.mjs (read only) with the changes named in the brief.
> // No filter, no Cancel, no drag, no click, no reload; the residency instrument is left as the app starts it (read back, never set).
5c8
< // Usage: node t-04-memrun-drive.mjs <checkout's frontends/shell folder> <same-page|reload> <time limit in seconds>
---
> // Usage: node t-04-memrun-drive.mjs <checkout's frontends/shell folder> <same-page|second> <time limit in seconds>
7a11
> import { readSamples, valueAt } from "./t-08-values.mjs";
13c17,19
< const T = "D:/wt-data/memrun-1226/t";
---
> const SAMPLER = process.env.MR_SAMPLER;
> const T = "D:/wt-data/memrun2-1226/t";
> const EXE = "D:/wt-targets/twin4-1224/release/spatial-ide-shell.exe";
16,17c22,24
< if (!SHELL || !["same-page", "reload"].includes(MODE) || !(LIMIT_S > 0) || !RUN) {
<   console.log("DRIVER-ERROR|usage: <shell folder> <same-page|reload> <seconds>, with MR_RUN set");
---
> const APPOUT = { N1: "t-18-appout-N1.log", N1b: "t-19-appout-N1b.log" }[RUN];
> if (!SHELL || !["same-page", "second"].includes(MODE) || !(LIMIT_S > 0) || !APPOUT || (MODE === "second" && !SAMPLER)) {
>   console.log("DRIVER-ERROR|usage: <shell folder> <same-page|second> <seconds>, with MR_RUN set to N1 or N1b (and MR_SAMPLER for second)");
19a27
> const OPENS = MODE === "second" ? 4 : 8;
29c37
<   if (Array.isArray(a[1]) && a[1].includes("tauri")) launchedChild = c;
---
>   if (a[0] === EXE) launchedChild = c;
53c61
< const APPLOG = `${SHELL}/e2e/out/app.log`;
---
> const APPLOG = `${SHELL}/e2e/out/measure-app.log`;
58c66
< const { attachOrLaunch } = lib;
---
> const { attachOrLaunchExe } = lib;
64,114c72
[cut: the 51 removed lines are R1's lines 64 to 114, the whole INSTALL function and its heading]
---
> // Quiet: the status text and the two counts, asked of the page each time and kept here; three seconds without a change with both counts at zero.
117,118c75,80
<   const key = () => page.evaluate(() => `${window.__CR.evs.length}|${window.__CR.st.length}|${window.__CR.poll.length}`);
<   let last = await key(), lc = Date.now();
---
>   const read = () => page.evaluate(async () => {
>     const h = window.__SPATIAL_E2E__;
>     const [i, q] = await Promise.all([h.residencyInFlightStreamCount(), h.residencyQueuedTileCount()]);
>     return { s: document.querySelector(".residency-status")?.textContent ?? null, i, q };
>   });
>   let last = JSON.stringify(await read()), lc = Date.now();
121c83,84
<     const k = await key();
---
>     const v = await read();
>     const k = JSON.stringify(v);
123c86
<     if (Date.now() - lc >= quietMs) return { quiet: true, waitedMs: Date.now() - start };
---
>     if (v.i === 0 && v.q === 0 && Date.now() - lc >= quietMs) return { quiet: true, waitedMs: Date.now() - start };
127a91,92
> const restEnds = new Map();
> 
131a97
>   restEnds.set(String(n), Date.parse(restEnd));
143a110,204
> // ---- the prints after point 8 (or 4): a collection, a rest, then the living objects, each result released at once ----
> async function living(cdp, name, fn) {
>   const objectGroup = "mr-living";
>   try {
>     const proto = await cdp.send("Runtime.evaluate", { expression: `${name}.prototype`, objectGroup });
>     const found = await cdp.send("Runtime.queryObjects", { prototypeObjectId: proto.result.objectId, objectGroup });
>     const r = await cdp.send("Runtime.callFunctionOn", { objectId: found.objects.objectId, functionDeclaration: fn, returnByValue: true });
>     if (r.exceptionDetails) throw new Error(`living ${name}: ${r.exceptionDetails.text}`);
>     return r.result.value;
>   } finally {
>     await cdp.send("Runtime.releaseObjectGroup", { objectGroup });
>   }
> }
> 
> async function extraPrints(cdp, label) {
>   await cdp.send("HeapProfiler.collectGarbage");
>   const restStart = new Date().toISOString();
>   await sleep(REST_MS);
>   const restEnd = new Date().toISOString();
>   restEnds.set(label, Date.parse(restEnd));
>   emit(`EXTRA|${label}|restStart=${restStart}|restEnd=${restEnd}`);
>   const length = "function () { return this.length; }";
>   const contexts = await living(cdp, "WebGL2RenderingContext", length);
>   const canvases = await living(cdp, "HTMLCanvasElement", length);
>   const states = await living(cdp, "WebSocket", "function () { return Array.from(this, (s) => s.readyState); }");
>   emit(`COUNT|${label}|contexts=${contexts}|canvases=${canvases}|sockets=${states.length}|socket readyStates=${JSON.stringify(states)}`);
>   return { contexts, canvases, sockets: states.length };
> }
> 
> // ---- the second life: the wrap, the listeners taken away, the fall, the observers ----
> // Every call is handed on unchanged. Each query and each change listener is noted by WeakRef alone, with the number of the open it was added in.
> const WRAP = () => {
>   if (window.__MM) return { ok: false, why: "already wrapped" };
>   const notes = { queries: [], listeners: [], open: 0 };
>   window.__MM = notes;
>   const original = window.matchMedia;
>   window.matchMedia = function (...a) {
>     const list = original.apply(this, a);
>     notes.queries.push(new WeakRef(list));
>     const add = list.addEventListener;
>     list.addEventListener = function (...b) {
>       if (b[0] === "change" && b[1]) notes.listeners.push({ q: new WeakRef(this), fn: new WeakRef(b[1]), open: notes.open });
>       return add.apply(this, b);
>     };
>     return list;
>   };
>   return { ok: true };
> };
> 
> // The listeners noted before the newest open are those of the canvases before the newest; the newest canvas keeps its own.
> const TAKE_AWAY = () => {
>   const m = window.__MM;
>   let lived = 0, taken = 0;
>   const each = m.listeners.map((e) => {
>     const q = e.q.deref(), fn = e.fn.deref();
>     const alive = !!(q && fn);
>     if (alive) lived += 1;
>     const away = alive && e.open < m.open;
>     if (away) { q.removeEventListener("change", fn); taken += 1; }
>     return { open: e.open, alive, takenAway: away };
>   });
>   return { newestOpen: m.open, queriesNoted: m.queries.length, queriesLiving: m.queries.filter((w) => w.deref() !== undefined).length, listenersNoted: m.listeners.length, listenersLiving: lived, listenersTakenAway: taken, each };
> };
> 
> // A fall: in the renderer or the graphics process, the value at 4-after-listeners lies below the one at 4-after-collection by at least half of that process's mean step between points 1 and 4.
> function decideFall(contexts) {
>   const mb = (x) => (x / 1048576).toFixed(1);
>   try {
>     const samples = readSamples(SAMPLER);
>     let fall = false;
>     for (const k of ["renderer", "gpu-process"]) {
>       const at = (label) => { const r = valueAt(samples, k, restEnds.get(label)); if (!r) throw new Error(`no value of ${k} at ${label}`); return r.priv; };
>       const p1 = at("1"), p4 = at("4"), before = at("4-after-collection"), after = at("4-after-listeners");
>       const step = (p4 - p1) / 3;
>       const falls = after < before && before - after >= step / 2;
>       emit(`FALL|${k}|MB at 4-after-collection=${mb(before)}|MB at 4-after-listeners=${mb(after)}|mean step MB (points 1 to 4)=${mb(step)}|falls=${falls}`);
>       if (falls) fall = true;
>     }
>     emit(`FALL|decision=${fall ? "fall" : "no fall"}|by the sampler's log`);
>     return fall;
>   } catch (e) {
>     const fall = !(contexts > 1);
>     emit(`FALL|the sampler's log could not be read: ${String(e.message).split("\n")[0]}|living contexts=${contexts}|decision=${fall ? "fall" : "no fall"}`);
>     return fall;
>   }
> }
> 
> async function observersStep(cdp) {
>   const cut = "function () { for (const o of this) o.disconnect(); return this.length; }";
>   const resize = await living(cdp, "ResizeObserver", cut);
>   const intersection = await living(cdp, "IntersectionObserver", cut);
>   emit(`OBSERVERS|disconnected|ResizeObserver=${resize}|IntersectionObserver=${intersection}|wall=${new Date().toISOString()}`);
>   await extraPrints(cdp, "4-after-observers");
> }
> 
148c209
<   session = await attachOrLaunch({ timeoutMs: 300_000 });
---
>   session = await attachOrLaunchExe(EXE, { timeoutMs: 300_000 });
158c219
<   emit(`MR|instrument|${JSON.stringify(await page.evaluate(INSTALL))}`);
---
>   if (MODE === "second") emit(`MR|wrap|${JSON.stringify(await page.evaluate(WRAP))}`);
160,165c221,222
<   for (let n = 1; n <= 8 && !lost; n++) {
<     if (MODE === "reload") {
<       await page.reload({ waitUntil: "load", timeout: 60000 });
<       await page.waitForFunction(HOOKS_READY, null, { timeout: 60000 });
<       emit(`MR|${n}|reloaded|instrument|${JSON.stringify(await page.evaluate(INSTALL))}`);
<     }
---
>   for (let n = 1; n <= OPENS && !lost; n++) {
>     if (MODE === "second") await page.evaluate((k) => { window.__MM.open = k; }, n);
174a232,243
>   if (rc === 0 && !lost) {
>     const cdp = await page.context().newCDPSession(page);
>     if (MODE === "same-page") {
>       await extraPrints(cdp, "8-after-collection");
>     } else {
>       await extraPrints(cdp, "4-after-collection");
>       emit(`LISTENERS|${JSON.stringify(await page.evaluate(TAKE_AWAY))}|wall=${new Date().toISOString()}`);
>       const counts = await extraPrints(cdp, "4-after-listeners");
>       if (decideFall(counts.contexts)) emit("OBSERVERS|the step is not made: a fall shows after the listeners were taken away");
>       else await observersStep(cdp);
>     }
>   }
186c255
<   // this run's own part of the app's output, which lib.mjs appends to the checkout's e2e/out/app.log
---
>   // this run's own part of the app's output, which lib.mjs appends to the checkout's e2e/out/measure-app.log
191,192c260,261
<     writeFileSync(`${T}/appout-${RUN}.log`, buf, { flag: "wx" });
<     emit(`MR|app output of this run copied to t/appout-${RUN}.log|bytes=${buf.length}`);
---
>     writeFileSync(`${T}/${APPOUT}`, buf, { flag: "wx" });
>     emit(`MR|app output of this run copied to t/${APPOUT}|bytes=${buf.length}`);
```

## The build

- **Command:** `npm run build:measure` with the PREFIX, from D:/wt/twin4-1224/frontends/shell, exit 0 (t-12-build.log).
- **Program:** D:/wt-targets/twin4-1224/release/spatial-ide-shell.exe, 72721408 bytes, sha256 82a9862ff184626ef49d9f7b79a4d55607da50095d3cf053a355648b8c331b72.
- **The compiler line,** verbatim: `CXX_x86_64-pc-windows-msvc = Some(clang-cl)`. It is not in the npm log. I read it from D:/wt-targets/twin4-1224/release/build/libduckdb-sys-6f12b9b82e30e21b/output, which has no `= None` line for that variable.
- **Checkout:** porcelain empty after the build.

## Holds and exit codes

| hold note | what | command rc | waiting lines |
|---|---|---|---|
| m-01-hold.txt | build, 95 min | 0 | 39 |
| m-02-hold.txt | first life, 40 min, `timeout 2100` | 0 (driver 0, sampler 0) | 16 |
| m-03-hold.txt | second life, 30 min, `timeout 1500` | 0 (driver 0, sampler 0) | 2 |

Each note has its `MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF` line and its `MACHINE_RELEASED` line. The floor script printed both drives above their floors before and after each command. Both app holds printed `app free after 0 s`. The driver logs are t-14 (N1) and t-16 (N1b), the sampler logs t-15 and t-17, the tables t-21.

## Opening and closing checks

| | opening (t-01, 05:22:07Z) | closing (t-20, 07:17:37Z) |
|---|---|---|
| HEAD | 18036c1ea63847358e701efe11908581c5249877 | the same |
| porcelain lines | 0 | 0 |
| H.parquet | 1025956625 bytes, sha256 begins d87b65d811481e0d | the same |
| floor script | both above | both above |
| `spatial-ide-shell` processes | 1 | 1 |
| listening 5180 and 9223 | 1 and 1 | 1 and 1 |

The shell process seen at both checks is not mine: no app or web view process holds `twin4-1224` or `memrun2-1226` in its command line, and my build serves no port 5180. I did not touch it.

**Processes stopped:** none. The listing by my two folder names (t-23-leftovers.log) found three `bash.exe` processes, those of the listing command itself, which I may not stop.

## The four failure classes, for this harness

- **The product's interface:** the opens go through the `openPath` hook into the admission code, not the file dialog, on a measure build.
- **Claims and tables:** every figure above is from the tables or sampler lines in t-15, t-17 and t-21, or the driver logs t-14 and t-16.
- **What was measured:** this head only. The R1 table is labelled as R1's.
- **Reaching the measurement:** the harness asserts nothing. Both lives reached their last print with driver rc 0.

Departures from the brief:
1. The driver reads the app's output from `e2e/out/measure-app.log`, not `app.log`, which `attachOrLaunchExe` forces. Its copies are named t-18-appout-N1.log and t-19-appout-N1b.log, to keep the t-NN naming.
2. The value-taking code sits in a module of its own (t-08), used by the driver and the extra script. The second life's command also sets `MR_SAMPLER`, so that the driver can find the sampler's log.
3. The wrap notes with each listener the number of the open, a plain number beside the `WeakRef`s, to tell the earlier canvases from the newest.
4. The driver's reload branch went out with `INSTALL`, which it called.
5. I ran an offline self-test of the table and extra scripts on R1's logs (t-10, t-11), which the brief did not ask for.
6. From R1's folder I also listed the files, copied t-02-check.sh and read t-12-build-branch.log and m-01-hold.txt, beyond the files the brief names.
7. To write the driver I read, in the checkout, `e2e/lib.mjs`, the measure overlay script, `package.json`, `.env.measure`, `tauri.conf.json`, parts of `App.tsx`, `AdmissionPanel.tsx`, `e2e-test-surface.ts` and `lib.rs`, and luma.gl's `canvas-observer.js`. I also read the two tool scripts in D:/wt-data/tools.
8. I printed the two app-output lines after the first of N1's copy, with profile paths masked. They are the expected-origin line and the debug-port line.

REPORT PATH: state/consults/2026-12-26-the-memory-from-open-to-open-a-release-build-and-what-the-page-keeps-tester-report.md

No call was refused.

---

The custodian's note, not the tester's words: filed as handed back, unchanged (27727 bytes, sha256 67db1fb5642932eff441770327dbb43fd369555be0c9ce1c6cdb7b7b2b3fde4c). After the hand-back the custodian took the values and handle counts of the app, the renderer, the graphics process and the browser at every point of both lives again from the samplers' lines, by a script of its own, and all of them are as the two tables have them; the counts of contexts and the two lines on the fall were read in the drivers' logs. One run of each life; no figure here is a claim of performance, and none is held against docs/08. "Shown" is the tester's word under ADV-2026-12-26-16 item 4; the reviewer's reading that item 5 asks for is a report of its own.


