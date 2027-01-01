// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

// The timed runs Q1 to Q5 of the unplaced-rows form (section 6), on a measure build. One invocation is one cell: a question, a file, a build.
// Usage: node e2e/unplaced-rows-timing.mjs --q 1|2|2b|3|4|5 --file <parquet> --as S|P|BA|share --label head|base [--exe <spatial-ide-shell.exe>] [--out <folder>] [--short]. Exit 0: ended, also at a limit; 2: an error; 3: a third failed first connection in a cell.
// 20 counted trials after a warm-up; `--short` is 1 warm-up and 2 counted trials, to show that a cell ends, and no figure of it is a result.
// It reads the app at the page's own boundary: the render trace, the status line, the IPC requests (the session-log lines and the queries). Under the profile it lists the app's log folder by name, copies this launch's own session log into `--out`, and opens no other file there.
// With `--out`, Q4 also writes `q4-gaps.json` into that folder.
// `--q 6 --marks on|off` (THE-TIME-FROM-A-RECEIVED-BATCH-TO-THE-FIRST-COMPLETE-PICTURE): 10 counted opens split by `receiveSplit.mjs`, exit codes as above; `--out` also writes `q6-receive.json`.
// The stops of section 6 compare two cells; this script prints the cells and judges none. Every wait is a harness bound on readiness (ADR-018).
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readdirSync, realpathSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { kindFigures, spansOf, splitGaps } from "./gapKinds.mjs";
import { ROWS, splitOpen } from "./receiveSplit.mjs";

const LOG_DIR = join(process.env.LOCALAPPDATA ?? "", "dev.spatialide.shell", "logs"); // the profile's own, taken before it is replaced below
const RUN = mkdtempSync(join(realpathSync.native(tmpdir()), "spatial-unplaced-timing-"));
mkdirSync(join(RUN, "spatial-store"), { recursive: true });
process.env.LOCALAPPDATA = join(RUN, "spatial-store");
process.env.SPATIAL_IDE_AUDIT_LOG ??= join(RUN, "audit.jsonl");
const { attachOrLaunchExe, openOverChanges } = await import("./lib.mjs");
const { CAMERA_TRACE_STEPS, percentileNearestRank } = await import("./residencyTrace.mjs");

const argv = process.argv.slice(2);
const arg = (name) => (argv.includes(name) ? argv[argv.indexOf(name) + 1] : undefined);
const Q = arg("--q") === "2b" ? "2b" : Number(arg("--q"));
const FILE = resolve(arg("--file") ?? "");
const AS = arg("--as");
const LABEL = arg("--label");
const OUT = arg("--out");
const SHORT = argv.includes("--short");
const TRIALS = SHORT ? 2 : Q === 6 ? 10 : 20;
const MAX_REMADE = SHORT ? 2 : Q === 6 ? 10 : 20;
const MARKS = Q === 6 ? arg("--marks") : undefined;
const EXE = arg("--exe") ?? join(process.env.CARGO_TARGET_DIR ?? resolve("src-tauri/target"), "release", "spatial-ide-shell.exe");
const PREDICATE = "id >= 0";
const BOUND_MS = SHORT ? 90_000 : 300_000;
if (![1, 2, "2b", 3, 4, 5, 6].includes(Q) || (Q === 6 && !["on", "off"].includes(MARKS)) || !AS || !["head", "base"].includes(LABEL) || ((Q === "2b" || Q === 3) && AS !== "P")) {
  console.error("unplaced-rows-timing: --q 1|2|2b|3|4|5|6 (2b and 3 --as P; 6 with --marks on|off) --file <path> --as S|P|BA|share|POLY100K --label head|base [--exe <path>] [--out <folder>] [--short]");
  process.exit(2);
}

const sleep = (ms) => new Promise((done) => setTimeout(done, ms));
/** The IPC requests in the order the page made them: `{cmd, body, at, ms, reply}`. */
const ipc = [];
const since = (mark) => ipc.slice(mark);
const logLines = (mark) => since(mark).filter((r) => r.cmd === "binding_log_session_event");
const queries = (mark) => since(mark).filter((r) => r.cmd.includes("viewport_query"));
const connectionRefusals = (mark) => since(mark).filter((r) => /connection capacity/i.test(`${r.reply ?? ""} ${r.body?.message ?? ""}`));
const gaveWay = (mark) => logLines(mark).find((r) => r.body.level === "candidate-unplaced-rows-gave-way");
const asked = (r) => r.body?.request ?? r.body?.req ?? r.body;

// Pure readings, no page and no clock: the dry checks evaluate the lines from here to the end mark alone.
const COMPLETE = "Showing all features in view.";
const BUDGET = "to stay within the render budget";
const stalledQueue = (at) => at.queued > 0 && at.status?.includes("Filling is paused until the next pan or zoom.") === true;
/** Z21's rest but for the quiet time and the statement's end. `floor` is what the streams in flight read where nothing is in flight. */
const mayRest = (at, { floor, counter, sentence }) => (!counter || at.inFlight <= floor) && (at.queued === 0 || stalledQueue(at)) && (!sentence || Boolean(at.status));
/** Whether the statement asked for last has its end logged, null where none was asked; a cut at the vertex limit is no end. */
const lastStatementEnded = (entries) => {
  const last = entries.findLastIndex((r) => r.cmd.includes("viewport_query") && asked(r)?.unplaced_rows === true);
  return last === -1 ? null : entries.slice(last).some((r) => /^candidate-unplaced-rows-(terminal|cut|refused)$/.test(r.body?.level) && !r.body.message.includes("the stream goes on"));
};
const endSeen = (at, entries, needsEnd, label, sentence) => !needsEnd || label === "base" || stalledQueue(at) || (lastStatementEnded(entries) ?? Boolean(sentence && at.status));
const failedFirstLook = (entries) => entries.find((r) => r.body?.level === "candidate-untiled-terminal" && r.body.message.includes(": TransportFailed"))?.body.message ?? null; // any first look's, the Apply's too
const placeReading = ({ originX, originY, targetX, targetY, zoom }) => {
  const [x, y] = [originX + targetX, originY + targetY];
  const pixels = Math.hypot(x - 2_640_940, y - 1_288_254) * 2 ** zoom;
  return { x, y, zoom: zoom.toFixed(4), pixels, ok: pixels <= 10 && zoom.toFixed(4) === "-4.4697" };
};
const q2Counts = (as, last, sent) => (as === "S" ? last?.startsWith(COMPLETE) === true : as === "P" ? last?.includes(BUDGET) === true : as !== "share" || (last?.includes("More rows with") === true && !sent.some((s) => s?.includes(BUDGET))));
const q2bCounts = (inPlace, last, askedSince, label) => inPlace && last?.startsWith(COMPLETE) === true && (label === "base" || askedSince);
const q3Counts = (kind, label, inPlace, line) => inPlace && (kind === "ended" || label === "base" || line?.startsWith("sh_") === true);
const q5Counts = (inPlace, way, tiles, ended) => inPlace && way && tiles >= 3 && ended === 0;
const fellAt = (at, { place, change }, gave) => (place === undefined ? "in a trial with no place" : change !== undefined && at >= change ? "after the change" : at >= place ? "at the place" : "before the place") + (gave !== -1 && at > gave ? ", after the giving way" : "");
const queryKind = (r) => (!r.cmd.includes("viewport_query") ? (r.body?.level ?? r.cmd) : asked(r)?.unplaced_rows ? "the statement" : asked(r)?.limit != null ? "a first look" : "a tile");
const ownLogs = (names, second) => names.filter((name) => Number(/^session-(\d+)\.log$/.exec(name)?.[1] ?? -1) >= second);
const limitLine = (name, remade, max, values) => (remade <= max ? null : `${name}: the cell ended at its limit, ${remade} trials made again; its ${values.length} counted trials are readings [${values.map((v) => v.toFixed(1)).join(", ")}]ms, and no claim on a time is made`);
// End of the pure readings.
class FailedFirst extends Error {}
let now = { mark: 0 }; // the trial running: its IPC mark, and those of its way to the place and of its change
let inFlightFloor = 0; // Z21, Q5: what the streams in flight read at the end of the Q5 trial before

function watchIpc(page) {
  const open = new Map();
  page.on("request", (request) => {
    const url = new URL(request.url());
    if (url.hostname !== "ipc.localhost") return;
    let body = null;
    try {
      body = request.postDataJSON();
    } catch {
      body = null;
    }
    const entry = { cmd: decodeURIComponent(url.pathname.slice(1)), body, at: Date.now(), ms: null, reply: null };
    open.set(request, entry);
    ipc.push(entry);
  });
  page.on("response", async (response) => {
    const entry = open.get(response.request());
    if (!entry) return;
    entry.ms = Date.now() - entry.at;
    entry.reply = await response.text().catch(() => null);
  });
}

/** In the page: the render trace with its times, the status line's every change, the last wheel or pointer release, the wheel events' count, and two frames after the first batch. */
const installRecorder = (page) =>
  page.evaluate(() => {
    const t = (window.__timing = {});
    t.reset = () => Object.assign(t, { lines: [], stall: [], status: [], input: null, wheels: 0, rendered: null });
    t.reset();
    const debug = console.debug.bind(console);
    console.debug = (...args) => {
      if (args[0] === "[render-trace]") {
        t.lines.push({ event: args[1], data: args[2], at: performance.now() });
        if (args[1] === "batch" && t.rendered === null) {
          t.rendered = 0;
          requestAnimationFrame(() => requestAnimationFrame(() => (t.rendered = performance.now())));
        }
      } else if (String(args[0]).startsWith("[stall-obs]")) t.stall.push(args[0]);
      debug(...args);
    };
    let last = null;
    new MutationObserver(() => {
      const text = document.querySelector(".residency-status")?.textContent ?? null;
      if (text !== last) t.status.push({ text: (last = text), at: performance.now() });
    }).observe(document.body, { subtree: true, childList: true, characterData: true });
    for (const kind of ["wheel", "pointerup"]) window.addEventListener(kind, () => (t.input = performance.now()), true);
    window.addEventListener("wheel", () => t.wheels++, true);
  });
const timing = (page) => page.evaluate(() => ({ lines: window.__timing.lines, status: window.__timing.status, input: window.__timing.input, rendered: window.__timing.rendered }));

async function until(what, ready, boundMs = BOUND_MS, every = 100) {
  const start = Date.now();
  while (Date.now() - start < boundMs) {
    const failed = failedFirstLook(since(now.mark));
    if (failed) throw new FailedFirst(failed);
    if (await ready()) return;
    await sleep(every);
  }
  throw new Error(`waited ${boundMs}ms for ${what}`);
}
/** Rest (Z21): `mayRest` and no new trace line for 3000ms; at the head, after an open, also the end of the statement asked for last, or, where a sentence is asked for, that none was asked. */
async function rest(page, mark, needsEnd, { counter = true, sentence = false } = {}) {
  let count = -1;
  let stableSince = 0;
  let seen = "";
  await until("rest", async () => {
    const at = await page.evaluate(async () => ({ inFlight: await window.__SPATIAL_E2E__.residencyInFlightStreamCount(), queued: await window.__SPATIAL_E2E__.residencyQueuedTileCount(), status: document.querySelector(".residency-status")?.textContent ?? null, lines: window.__timing.lines.length }));
    seen = `${JSON.stringify(at)}, statement end seen ${lastStatementEnded(since(mark))}, gave way ${gaveWay(mark) !== undefined}`;
    if (!mayRest(at, { floor: inFlightFloor, counter, sentence }) || at.lines !== count) {
      count = at.lines;
      stableSince = Date.now();
      return false;
    }
    return Date.now() - stableSince >= 3000 && endSeen(at, since(mark), needsEnd, LABEL, sentence);
  }).catch((e) => {
    e.message += ` (${seen})`;
    throw e;
  });
}
/** Opens the file again: a new dataset, so a new generation. Returns the IPC mark and the page's own time of the call. */
async function open(page) {
  const mark = ipc.length;
  // Q5 on P opens over changes, the Apply of the trial before. The question may not come: the first trial follows no Apply, and a trial can end with none pressed.
  if (Q === 5 && AS !== "S") {
    await page.evaluate(() => window.__timing.reset());
    const outcome = await openOverChanges(page, FILE, { mayNotCome: true });
    if (outcome?.kind !== "admitted") throw new Error(`openPath: ${JSON.stringify(outcome)}`);
    return { mark, from: null };
  }
  const from = await page.evaluate(async (path) => {
    window.__timing.reset();
    const at = performance.now();
    const outcome = await window.__SPATIAL_E2E__.openPath(path);
    if (outcome?.kind !== "admitted") throw new Error(`openPath: ${JSON.stringify(outcome)}`);
    return at;
  }, FILE);
  return { mark, from };
}
/** Goes to the place on P by the third probe's input (Z21): one drag, three wheel events inwards with no wait between them. Answers whether the trial stands there, and the last wheel event's time. */
async function place(page) {
  now.place = ipc.length;
  await page.mouse.move(600, 76);
  await page.mouse.down();
  await page.mouse.move(600, 716, { steps: 10 });
  await page.mouse.up();
  await page.mouse.move(600, 396);
  for (let i = 0; i < 3; i++) await page.mouse.wheel(0, -300);
  let seen;
  await until("the view at the place", async () => {
    seen = await page.evaluate(() => ({ wheels: window.__timing.wheels, input: window.__timing.input, view: window.__timing.lines.findLast((l) => l.event === "view-state") }));
    return seen.wheels >= 3 && seen.view?.at >= seen.input;
  }, BOUND_MS, 10);
  const here = placeReading(seen.view.data);
  console.log(`${now.tag}: at the place, centre ${here.x.toFixed(0)} / ${here.y.toFixed(0)}, zoom ${here.zoom}, ${here.pixels.toFixed(1)}px from it${here.ok ? "" : ", NOT AT THE PLACE"}`);
  return { ok: here.ok, input: seen.input };
}
const tileQuery = (line) => line.event === "viewport_query" && line.data.bbox !== null;
/** One wheel event at the canvas's centre that zooms out, so the wider view has tiles to fetch: the one camera change. */
async function move(page) {
  const box = await page.locator(".working-canvas").boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.evaluate(() => (window.__timing.input = null)); // the way to the place has already set it
  now.change = ipc.length;
  await page.mouse.wheel(0, 900);
}
const firstTileBatch = (lines, from) => {
  const asked = lines.findIndex((l) => l.at >= from && tileQuery(l));
  return asked === -1 ? undefined : lines.slice(asked).find((l) => l.event === "batch");
};

const q1 = async (page) => {
  const { from } = await open(page);
  await until("a rendered batch", async () => (await timing(page)).rendered > 0);
  const value = (await timing(page)).rendered - from;
  await rest(page, 0, false);
  return { value };
};
const q2 = async (page) => {
  const { mark, from } = await open(page);
  await rest(page, mark, true, { sentence: true });
  const { status } = await timing(page);
  const last = status.at(-1);
  const counts = Q !== 2 || q2Counts(AS, last.text, status.map((s) => s.text)); // Q5 on S is opens with no such rule
  return { value: last.at - from, counts, note: `status ${JSON.stringify(last.text)}` };
};
/** Q2b: from the last wheel event of the way to the place to the complete sentence at rest. */
const q2b = async (page) => {
  const { mark } = await open(page);
  await rest(page, mark, true);
  const here = await place(page);
  await rest(page, mark, true, { sentence: true });
  const { lines, status } = await timing(page);
  const last = status.at(-1);
  const stmt = lines.some((l) => l.at >= here.input && l.event === "viewport_query" && l.data.bbox === null);
  return { value: last.at - here.input, counts: q2bCounts(here.ok, last.text, stmt, LABEL), note: `statement asked after the time started: ${stmt}; status ${JSON.stringify(last.text)}` };
};
/** Q3: the same camera change from the place, with the statement running (kind "running") or ended (kind "ended"). */
const q3 = (kind) => async (page) => {
  const { mark } = await open(page);
  await rest(page, mark, true);
  const here = await place(page);
  if (kind === "running") await until("the statement's query", async () => queries(now.place).some((r) => asked(r)?.unplaced_rows === true), BOUND_MS, 10);
  else await rest(page, mark, true);
  const after = ipc.length;
  await move(page);
  await until("the wheel event", async () => (await timing(page)).input !== null);
  await rest(page, mark, true);
  const t = await timing(page);
  const batch = firstTileBatch(t.lines, t.input);
  if (batch === undefined) return { value: NaN, counts: false, note: "no tile batch followed the camera change" };
  const value = batch.at - t.input;
  const line = gaveWay(after)?.body.message ?? null;
  const minting = line?.startsWith("its ticket was being minted") === true;
  const tickets = queries(after).filter((r) => asked(r)?.bbox !== null).slice(0, 3).map((r) => r.ms);
  const resting = (await timing(page)).status.at(-1);
  const counts = q3Counts(kind, LABEL, here.ok, line);
  return {
    value,
    counts,
    note: `longest of the first three tickets ${Math.max(...tickets)}ms; to the sentence at rest ${(resting.at - t.input).toFixed(1)}ms; gave way: ${JSON.stringify(line)}${minting ? " (ticket being minted)" : ""}`,
  };
};
/** Q5 on P: an Apply pressed once a plan has cancelled the statement and asked for three tiles. */
const applyAfterPlan = async (page) => {
  const { mark } = await open(page);
  await rest(page, mark, true);
  await page.fill("input.filter-predicate", PREDICATE); // typed before the drag
  const here = await place(page);
  await until("the statement's query", async () => queries(now.place).some((r) => asked(r)?.unplaced_rows === true), BOUND_MS, 10);
  const after = ipc.length;
  await page.evaluate(() => {
    const debug = console.debug;
    window.__disarmApply = () => (console.debug = debug);
    let tiles = 0;
    console.debug = (...args) => {
      debug(...args);
      if (args[1] === "viewport_query" && args[2].bbox !== null && ++tiles === 3) {
        console.debug = debug;
        setTimeout(() => document.querySelector("button.filter-apply").click(), 0);
      }
    };
  });
  await move(page);
  await until("the wheel event", async () => (await timing(page)).input !== null);
  // Not by the in-flight counter here (Z21): an Apply can leave it above zero, and what it then reads is the next trial's zero.
  await rest(page, mark, true, { counter: false }).finally(async () => (inFlightFloor = await page.evaluate(() => window.__SPATIAL_E2E__.residencyInFlightStreamCount()))); // read also where the Apply's look failed
  if (!queries(after).some((r) => asked(r)?.filter?.predicate === PREDICATE)) return { value: NaN, counts: false, note: "the plan asked for fewer than three tiles, so no Apply was pressed" };
  const own = since(after).findIndex((r) => asked(r)?.filter?.predicate === PREDICATE);
  const before = since(after).slice(0, own);
  const way = before.find((r) => r.body?.level === "candidate-unplaced-rows-gave-way");
  const tiles = before.filter((r) => r.cmd.includes("viewport_query") && asked(r)?.bbox !== null).length;
  const ended = before.filter((r) => r.body?.level === "candidate-tile-terminal").length;
  const counts = q5Counts(here.ok, way !== undefined, tiles, ended);
  return { value: way ? since(after)[own].at - way.at : 0, counts, note: `gave-way line before: ${way !== undefined}; tile queries before: ${tiles}; tiles ended before: ${ended}` };
};
/** Q4: the harness camera trace at rest, by real input; the frame-time differences of every step, pooled. */
const q4 = async (page) => {
  const { mark } = await open(page);
  await rest(page, mark, true);
  const frames = [];
  const steps = [];
  for (const step of CAMERA_TRACE_STEPS) {
    const from = await page.evaluate(async (id) => {
      const mark = [window.__timing.lines.length, window.__timing.stall.length];
      await window.__SPATIAL_E2E__.residencyBeginStep(id);
      return mark;
    }, step.id);
    await page.evaluate((ms) => window.__SPATIAL_E2E__.residencyArmFirstPixel(ms), BOUND_MS); // frame times are recorded while the render hook is armed
    const box = await page.locator(".working-canvas").boundingBox();
    const [cx, cy] = [box.x + box.width / 2, box.y + box.height / 2];
    if (step.kind === "fit" || step.kind === "zoom-to-layer") await page.locator(".zoom-to-layer").click();
    else if (step.kind === "zoom") {
      await page.mouse.move(cx, cy);
      await page.mouse.wheel(0, step.params.factor >= 1 ? -300 : 300);
    } else {
      const { direction: d, distanceBasis, distanceMultiplier } = step.params;
      const far = (distanceBasis === "width" ? box.width : box.height) * distanceMultiplier * (d.length === 2 ? Math.SQRT1_2 : 1);
      const clamp = (v, size) => Math.max(-size * 0.45, Math.min(size * 0.45, v));
      await page.mouse.move(cx, cy);
      await page.mouse.down();
      await page.mouse.move(cx + clamp(d.includes("E") ? -far : d.includes("W") ? far : 0, box.width), cy + clamp(d.includes("N") ? far : d.includes("S") ? -far : 0, box.height), { steps: 10 });
      await page.mouse.up();
    }
    await rest(page, mark, false);
    await page.evaluate(() => window.__SPATIAL_E2E__.residencyDisarmFirstPixel());
    const end = await page.evaluate(async ([lines, stall]) => {
      const result = await window.__SPATIAL_E2E__.residencyEndStep();
      return { at: result.frameTimestamps, truncated: result.frameTimestampsTruncated, lines: window.__timing.lines.slice(lines), stall: window.__timing.stall.slice(stall) };
    }, from);
    const at = end.at;
    // A position sample is rows of the file, so it is not kept.
    steps.push({ id: step.id, kind: step.kind, drawings: at, truncated: end.truncated, lines: end.lines.map((l) => (l.data?.sample ? { ...l, data: { ...l.data, sample: undefined } } : l)), spans: spansOf(end.stall), metrics: end.stall.filter((l) => l.startsWith("[stall-obs] metrics")) });
    frames.push(...at.slice(1).map((v, i) => v - at[i]));
  }
  for (const line of await page.evaluate(() => window.__timing.lines.filter((l) => l.event === "layers"))) maxLayers = Math.max(maxLayers ?? 0, line.data.layerCount); // every layers line since the open
  const resident = await page.evaluate(() => window.__SPATIAL_E2E__.residentCounts());
  return { value: percentileNearestRank([...frames].sort((a, b) => a - b), 95), frames, steps, note: `${frames.length} frames; resident ${JSON.stringify(resident)}` };
};

/** Q6 with `--marks on`: wraps in the script's page, not in the app, for the socket callbacks, the frame callbacks, their draws and the long tasks, as page times. */
const installWraps = (page) =>
  page.evaluate(() => {
    const q = (window.__q6 = { socket: [], frames: [], long: PerformanceObserver.supportedEntryTypes.includes("longtask") ? [] : null, now: null });
    const run = (list, fn, self, args) => { const mark = { start: performance.now(), end: 0 }; const outer = q.now; list.push((q.now = mark)); try { return fn.apply(self, args); } finally { mark.end = performance.now(); q.now = outer; } };
    const listen = WebSocket.prototype.addEventListener;
    WebSocket.prototype.addEventListener = function (type, fn, ...more) { return listen.call(this, type, type === "message" ? function (...args) { return run(q.socket, fn, this, args); } : fn, ...more); };
    const frame = window.requestAnimationFrame;
    window.requestAnimationFrame = (fn) => frame.call(window, (...args) => run(q.frames, fn, window, args));
    const gl = WebGL2RenderingContext.prototype;
    for (const name of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) {
      const draw = gl[name];
      gl[name] = function (...args) { if (q.now) q.now.first ??= performance.now(); try { return draw.apply(this, args); } finally { if (q.now) q.now.last = performance.now(); } };
    }
    if (q.long) new PerformanceObserver((list) => q.long.push(...list.getEntries().map((e) => [e.startTime, e.startTime + e.duration]))).observe({ type: "longtask" });
  });
const opens = []; // Q6: every open in order, the warm-up first
const REFUSED = (r) => /-refused$/.test(r.body?.level) || (/-terminal$/.test(r.body?.level) && /: (ProducerFailed|TransportFailed)/.test(r.body.message));
const sum = (list, of) => list.reduce((total, x) => total + of(x), 0);
/** Q6: one open to rest, split into the form's rows. An open with a reason against it does not count; it is printed with what it has. */
const q6 = async (page) => {
  await page.evaluate(() => { for (const list of [window.__q6?.socket, window.__q6?.frames, window.__q6?.long]) list?.splice(0); window.__hidden = document.hidden; document.onvisibilitychange = () => (window.__hidden ||= document.hidden); });
  const { mark, from } = await open(page);
  const why = [];
  await until("a rendered batch", async () => (await timing(page)).rendered > 0).then(() => rest(page, mark, false)).catch((e) => { if (!e.message.startsWith("waited ")) throw e; why.push(`a wait reached its bound: ${e.message}`); });
  const t = await page.evaluate(async () => { const { lines, stall, status } = window.__timing; const { socket = [], frames = [], long } = window.__q6 ?? {}; const c = document.querySelector(".working-canvas"); return { lines, stall, status, socket, frames, long, hidden: window.__hidden, resident: await window.__SPATIAL_E2E__.residentCounts(), size: `canvas ${c?.clientWidth}x${c?.clientHeight}, pixel ratio ${devicePixelRatio}, window ${innerWidth}x${innerHeight}` }; });
  const events = (name) => t.lines.filter((l) => l.event === name);
  const keep = (d) => ({ streamHandle: d.streamHandle, batchSeq: d.batchSeq, rows: d.rows, vertices: d.vertices, rowsAdmitted: d.rowsAdmitted, layerCount: d.layerCount });
  const stamps = { lines: ["stream-issued", "batch", "tile-ingest", "layers"].flatMap(events).sort((a, b) => a.at - b.at).map(({ event, at, data }) => ({ event, at, data: keep(data) })), stall: t.stall.filter((l) => /^\[stall-obs\] (span|decode) /.test(l)), socket: t.socket, frames: t.frames };
  const s = splitOpen(stamps, MARKS === "on");
  why.push(...s.why, ...(t.hidden ? ["the page was hidden"] : []), ...(connectionRefusals(mark).length || logLines(mark).some(REFUSED) ? ["a stream was refused"] : []));
  opens.push({ counted: why.length === 0, figures: s, stamps: { ...stamps, long: t.long, from } });
  const [batches, ingests, layers] = [events("batch"), events("tile-ingest"), events("layers").map((l) => l.data.layerCount)];
  const views = events("view-state").map((l) => `${l.data.originX} ${l.data.originY}`);
  const share = (ms, of = s.whole) => `${((100 * ms) / of).toFixed(1)}%`;
  const note = [`status ${JSON.stringify(t.status.at(-1)?.text)}`, t.size, `open call to first stream ${(stamps.lines.find((l) => l.event === "stream-issued")?.at - from).toFixed(1)}ms, in no share; first stream to last layers line ${s.control?.toFixed(1)}ms; prevEmitMs summed ${s.prevEmitMs.toFixed(1)}ms`, `batches ${batches.length}, rows ${sum(batches, (l) => l.data.rows)}, vertices ${sum(batches, (l) => l.data.vertices)}; held at the end ${JSON.stringify(t.resident)}`];
  note.push(`batches with no row added ${ingests.filter((l) => l.data.rowsAdmitted === 0).length}, letting a tile go ${ingests.filter((l) => l.data.evictedTileKeys.length).length}, over the limit ${ingests.filter((l) => l.data.overBudget).length}`, `layers largest ${Math.max(...layers)}, last ${layers.at(-1)}; origin moves ${views.filter((v, i) => i && v !== views[i - 1]).length}`);
  if (s.rows) note.push(ROWS.map((row) => `${row} ${s.rows[row].toFixed(1)}ms ${share(s.rows[row])}`).join(", "), `row 2a of the time at work ${share(s.rows["2a"], sum(["2a", "2b", "3a", "3b", "4", "R1", "R2"], (row) => s.rows[row]))}; decoded after the first complete picture ${s.late.count} batches, ${s.late.ms.toFixed(1)}ms`, t.long ? `long tasks inside row 1: ${t.long.filter(([a, b]) => s.receipt.some(([x, y]) => a >= x && b <= y)).length}` : "long tasks: the browser gives none");
  if (why.length) note.push(`thrown out: ${why.join("; ")}`);
  return { value: (MARKS === "on" ? s.whole : s.control) ?? NaN, counts: why.length === 0, note: note.join("; ") };
};
/** After a Q6 cell, however it ended: the medians over its counted opens, and with `--out` the stamps of every open. */
function q6Keep() {
  const counted = opens.slice(1).filter((o) => o.counted).map((o) => o.figures);
  const median = (of) => (counted.length ? percentileNearestRank(counted.map(of).sort((a, b) => a - b), 50).toFixed(1) : "-");
  console.log(`Q6 marks ${MARKS}, medians over ${counted.length} counted opens (nearest rank, the upper middle value of an even count): first stream to last layers line ${median((s) => s.control)}ms`);
  if (MARKS === "on") console.log(`Q6 median shares of the whole: row 2 ${median((s) => (100 * (s.rows["2a"] + s.rows["2b"])) / s.whole)}%, ${ROWS.map((row) => `${row} ${median((s) => (100 * s.rows[row]) / s.whole)}%`).join(", ")}`);
  if (!OUT) return;
  mkdirSync(OUT, { recursive: true });
  writeFileSync(join(OUT, "q6-receive.json"), JSON.stringify({ marks: MARKS, opens: opens.map((o, trial) => ({ trial, counted: o.counted, ...o.stamps })) }));
}

let maxLayers = null;
/** After Q4's figures: the gaps by kind, over the counted trials; with `--out`, what another split needs. */
function q4Split({ steps, printed }) {
  const gaps = steps.flatMap((s) => splitGaps({ step: s.kind, stamps: s.drawings, lines: s.lines, spans: s.spans }));
  const ms = (v) => (v === null ? "-" : `${v.toFixed(1)}ms`);
  for (const [of, title] of [["ms", "time between two drawings"], ["covered", "of it covered by [stall-obs] spans (share of the whole time)"]])
    for (const f of kindFigures(gaps, of)) console.log(`Q4 ${title}, ${f.kind}: count ${f.count}, share ${(100 * f.share).toFixed(1)}%, p50 ${ms(f.p50)}, p95 ${ms(f.p95)}, longest ${ms(f.longest)}`);
  const moves = gaps.filter((g) => g.kind === "move");
  console.log(`Q4 move gaps that also hold a plan's line: ${moves.filter((g) => g.plan).length} of ${moves.length}`);
  console.log(`Q4 largest layer count of the run, warm-up included: ${maxLayers === null ? "no layers line seen" : `${maxLayers}, reached 255: ${maxLayers >= 255 ? "yes" : "no"}`}`);
  const truncated = steps.filter((s) => s.truncated).length;
  if (truncated) console.log(`Q4 steps that hit the instrument's ceiling for stamps: ${truncated} of ${steps.length}`);
  const counted = kindFigures(gaps).reduce((sum, f) => sum + f.count, 0);
  console.log(`Q4 gaps counted in the kinds ${counted}, frames printed ${printed}: ${counted === printed ? "equal" : "NOT EQUAL"}`);
  if (!OUT) return;
  mkdirSync(OUT, { recursive: true });
  writeFileSync(join(OUT, "q4-gaps.json"), JSON.stringify({ steps }));
}
function figures(values) {
  const sorted = [...values].sort((a, b) => a - b);
  return `p50 ${percentileNearestRank(sorted, 50)?.toFixed(1)}ms, p95 ${percentileNearestRank(sorted, 95)?.toFixed(1)}ms, longest ${sorted.at(-1)?.toFixed(1)}ms, n ${sorted.length}`;
}
/** One warm-up, then counted trials; a trial that does not count is printed and made again, to the limit. A failed first connection is an occurrence, not a trial: a new one takes its place. */
async function cell(page, name, trial) {
  const values = [];
  const frames = [];
  const steps = [];
  let remade = 0;
  let failed = 0;
  let warm = true;
  for (let i = 0; warm || values.length < TRIALS; i++) {
    now = { mark: ipc.length, tag: `${name} trial ${i}${warm ? " (warm-up)" : ""}` };
    const r = await trial(page)
      .catch((e) => { if (!(e instanceof FailedFirst)) throw e; })
      .finally(async () => {
        await page.evaluate(() => window.__disarmApply?.()).catch(() => {}); // an Apply not pressed must not wait for the next trial
        const gave = ipc.findIndex((e, k) => k >= now.mark && e.body?.level === "candidate-unplaced-rows-gave-way");
        for (const refusal of connectionRefusals(now.mark)) console.log(`${now.tag}: REFUSED for want of a connection, ${queryKind(refusal)}, ${fellAt(ipc.indexOf(refusal), now, gave)}: ${refusal.reply ?? JSON.stringify(refusal.body)}`);
      });
    const failure = failedFirstLook(since(now.mark));
    if (failure) {
      console.log(`${now.tag}: A FIRST CONNECTION FAILED, not timed, occurrence ${++failed} in this cell, for the advisor at once: ${failure}`);
      if (failed === 3) throw Object.assign(new Error(`${name}: a third first connection failed in one cell`), { exit: 3 });
      continue;
    }
    const counts = r.counts !== false;
    console.log(`${now.tag}: ${r.value.toFixed(1)}ms${counts ? "" : " NOT COUNTED"}${r.note ? `; ${r.note}` : ""}`);
    if (warm) { warm = false; continue; }
    if (!counts) {
      const atLimit = limitLine(name, ++remade, MAX_REMADE, values);
      if (atLimit === null) continue;
      console.log(atLimit);
      return; // Z22: the counted trials as readings, and no p50, p95 or longest
    }
    values.push(r.value);
    frames.push(...(r.frames ?? []));
    steps.push(...(r.steps ?? []).map((s) => ({ trial: values.length, ...s })));
  }
  console.log(`${name}: ${values.length ? figures(values) : "no counted trial"}; made again ${remade}`);
  if (frames.length) console.log(`${name} frame times over all counted trials: ${figures(frames)}`);
  return { steps, printed: frames.length };
}

console.log(`unplaced-rows-timing Q${Q} on ${AS} (${FILE}), ${LABEL}, exe ${EXE}${SHORT ? "; SHORT RUN (--short): 1 warm-up, 2 trials, no figure of it is a result" : ""}`);
const launched = Math.floor(Date.now() / 1000);
const session = await attachOrLaunchExe(EXE);
if (!session.launched) throw new Error("an app is already listening on the CDP port; stop it and run again");
let code = 0;
try {
  const { page } = session;
  watchIpc(page);
  await until("the e2e hooks", () => page.evaluate(() => typeof window.__SPATIAL_E2E__?.openPath === "function" && typeof window.__SPATIAL_E2E__?.residencyBeginStep === "function").catch(() => false), 90_000);
  await installRecorder(page);
  if (MARKS !== "off") await page.evaluate(() => window.__SPATIAL_E2E__.residencyInstrumentSetEnabled(true));
  if (MARKS === "on") await installWraps(page);
  if (Q === 1) await cell(page, "Q1 open to first rendered batch", q1);
  if (Q === 2) await cell(page, "Q2 open to the sentence at rest", q2);
  if (Q === "2b") await cell(page, "Q2b camera change to the complete sentence at the place", q2b);
  if (Q === 3) {
    await cell(page, "Q3 camera change to first tile batch, statement running", q3("running"));
    await cell(page, "Q3 camera change to first tile batch, no statement", q3("ended"));
  }
  if (Q === 4) {
    console.log("Q4's frame times were not taken at rest: the view moves and is filled while they are taken, and on BA the statement is also asked again after each plan. They stand as a worst case.");
    q4Split(await cell(page, "Q4 trace p95 of frame time", q4));
  }
  if (Q === 6) await cell(page, `Q6 receive, marks ${MARKS}`, q6).finally(q6Keep);
  if (Q === 5) await cell(page, AS === "S" ? "Q5 opens" : "Q5 gave-way line to the Apply's query", AS === "S" ? q2 : applyAfterPlan);
  if (!ipc.some((r) => r.cmd === "binding_log_session_event")) throw new Error("no session-log request was seen: the IPC reading does not work here");
} catch (e) {
  console.error(`unplaced-rows-timing: ${e.stack ?? e.message}`);
  code = e.exit ?? 2;
} finally {
  await session.stop();
}
// This launch's own session log and no other: the one whose stamp is not before the launch second.
const mine = OUT && existsSync(LOG_DIR) ? ownLogs(readdirSync(LOG_DIR), launched) : [];
if (mine.length === 1) { mkdirSync(OUT, { recursive: true }); copyFileSync(join(LOG_DIR, mine[0]), join(OUT, mine[0])); }
console.log(!OUT ? "session log NOT copied: no --out was given" : mine.length === 1 ? `session log copied: ${join(OUT, mine[0])}` : `session log NOT copied: ${mine.length} files qualify`);
console.log(`unplaced-rows-timing: ${code === 0 ? "the cell ended" : "the cell did not end"}`);
process.exit(code);
