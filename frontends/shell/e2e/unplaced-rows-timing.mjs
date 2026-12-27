// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

// The timed runs Q1 to Q5 of the unplaced-rows form (section 6), on a measure build. One invocation is one cell: a question, a file, a build.
// Usage: node e2e/unplaced-rows-timing.mjs --q 1|2|3|4|5 --file <parquet> --as S|P|BA|share --label head|base [--exe <spatial-ide-shell.exe>] [--short]
// 20 counted trials after a warm-up; `--short` is 1 warm-up and 2 counted trials, to show that a cell ends, and no figure of it is a result.
// It reads the app at the page's own boundary: the render trace, the status line, the IPC requests (the session-log lines and the queries). Nothing under the profile is read.
// The stops of section 6 compare two cells; this script prints the cells and judges none. Every wait is a harness bound on readiness (ADR-018).
import { mkdirSync, mkdtempSync, realpathSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const RUN = mkdtempSync(join(realpathSync.native(tmpdir()), "spatial-unplaced-timing-"));
mkdirSync(join(RUN, "spatial-store"), { recursive: true });
process.env.LOCALAPPDATA = join(RUN, "spatial-store");
process.env.SPATIAL_IDE_AUDIT_LOG ??= join(RUN, "audit.jsonl");
const { attachOrLaunchExe } = await import("./lib.mjs");
const { CAMERA_TRACE_STEPS, percentileNearestRank } = await import("./residencyTrace.mjs");

const argv = process.argv.slice(2);
const arg = (name) => (argv.includes(name) ? argv[argv.indexOf(name) + 1] : undefined);
const Q = Number(arg("--q"));
const FILE = resolve(arg("--file") ?? "");
const AS = arg("--as");
const LABEL = arg("--label");
const SHORT = argv.includes("--short");
const TRIALS = SHORT ? 2 : 20;
const MAX_REMADE = SHORT ? 2 : 20;
const EXE = arg("--exe") ?? join(process.env.CARGO_TARGET_DIR ?? resolve("src-tauri/target"), "release", "spatial-ide-shell.exe");
const PREDICATE = "id >= 0";
const BOUND_MS = SHORT ? 90_000 : 300_000;
if (![1, 2, 3, 4, 5].includes(Q) || !AS || !["head", "base"].includes(LABEL)) {
  console.error("unplaced-rows-timing: --q 1..5 --file <path> --as S|P|BA|share --label head|base [--exe <path>] [--short]");
  process.exit(2);
}

const sleep = (ms) => new Promise((done) => setTimeout(done, ms));
/** The IPC requests in the order the page made them: `{cmd, body, at, ms, reply}`. */
const ipc = [];
const since = (mark) => ipc.slice(mark);
const logLines = (mark) => since(mark).filter((r) => r.cmd === "binding_log_session_event");
const queries = (mark) => since(mark).filter((r) => r.cmd.includes("viewport_query"));
const connectionRefusals = (mark) => since(mark).filter((r) => /connection capacity/i.test(`${r.reply ?? ""} ${r.body?.message ?? ""}`));
const unplacedEnded = (mark) => logLines(mark).some((r) => /^candidate-unplaced-rows-(terminal|cut|refused)$/.test(r.body.level));
const gaveWay = (mark) => logLines(mark).find((r) => r.body.level === "candidate-unplaced-rows-gave-way");
const asked = (r) => r.body?.request ?? r.body?.req ?? r.body;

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

/** In the page: the render trace with its times, the status line's every change, the last wheel or pointer release, and two frames after the first batch. */
const installRecorder = (page) =>
  page.evaluate(() => {
    const t = (window.__timing = {});
    t.reset = () => Object.assign(t, { lines: [], status: [], input: null, rendered: null });
    t.reset();
    const debug = console.debug.bind(console);
    console.debug = (...args) => {
      if (args[0] === "[render-trace]") {
        t.lines.push({ event: args[1], data: args[2], at: performance.now() });
        if (args[1] === "batch" && t.rendered === null) {
          t.rendered = 0;
          requestAnimationFrame(() => requestAnimationFrame(() => (t.rendered = performance.now())));
        }
      }
      debug(...args);
    };
    let last = null;
    new MutationObserver(() => {
      const text = document.querySelector(".residency-status")?.textContent ?? null;
      if (text !== last) t.status.push({ text: (last = text), at: performance.now() });
    }).observe(document.body, { subtree: true, childList: true, characterData: true });
    for (const kind of ["wheel", "pointerup"]) window.addEventListener(kind, () => (t.input = performance.now()), true);
  });
const timing = (page) => page.evaluate(() => ({ lines: window.__timing.lines, status: window.__timing.status, input: window.__timing.input, rendered: window.__timing.rendered }));

async function until(what, ready, boundMs = BOUND_MS) {
  const start = Date.now();
  while (Date.now() - start < boundMs) {
    if (await ready()) return;
    await sleep(100);
  }
  throw new Error(`waited ${boundMs}ms for ${what}`);
}
/** Rest: nothing in flight or queued, no new trace line for 3000ms, and at the head, after an open, the statement ended (its own log line). */
async function rest(page, mark, needsEnd, counter = true) {
  let count = -1;
  let stableSince = 0;
  let seen = "";
  await until("rest", async () => {
    const busy = await page.evaluate(async () => (await window.__SPATIAL_E2E__.residencyInFlightStreamCount()) + (await window.__SPATIAL_E2E__.residencyQueuedTileCount()));
    const lines = await page.evaluate(() => window.__timing.lines.length);
    seen = `in flight or queued ${busy}, trace lines ${lines}, statement end seen ${unplacedEnded(mark)}, gave way ${gaveWay(mark) !== undefined}`;
    if ((counter && busy !== 0) || lines !== count) {
      count = lines;
      stableSince = Date.now();
      return false;
    }
    return Date.now() - stableSince >= 3000 && (!needsEnd || LABEL === "base" || unplacedEnded(mark));
  }).catch((e) => {
    throw new Error(`${e.message} (${seen})`);
  });
}
/** Opens the file again: a new dataset, so a new generation. Returns the IPC mark and the page's own time of the call. */
async function open(page) {
  const mark = ipc.length;
  const from = await page.evaluate(async (path) => {
    window.__timing.reset();
    const at = performance.now();
    const outcome = await window.__SPATIAL_E2E__.openPath(path);
    if (outcome?.kind !== "admitted") throw new Error(`openPath: ${JSON.stringify(outcome)}`);
    return at;
  }, FILE);
  return { mark, from };
}
const tileQuery = (line) => line.event === "viewport_query" && line.data.bbox !== null;
/** One wheel event at the canvas's centre that zooms out, so the wider view has tiles to fetch: the one camera change. */
async function move(page) {
  const box = await page.locator(".working-canvas").boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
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
  await rest(page, mark, true);
  const { status } = await timing(page);
  const last = status.at(-1);
  const overSent = status.some((s) => s.text?.includes("to stay within the render budget"));
  const counts = AS !== "share" || (last?.text?.includes("More rows with") === true && !overSent);
  return { value: last.at - from, counts, note: `status ${JSON.stringify(last.text)}` };
};
/** Q3: the same camera change, with the statement running (kind "running") or ended (kind "ended"). */
const q3 = (kind) => async (page) => {
  const { mark } = await open(page);
  if (kind === "running") await until("the statement's query", async () => queries(mark).some((r) => asked(r)?.unplaced_rows === true));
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
  const counts = kind === "ended" || LABEL === "base" || (line !== null && !minting);
  return {
    value,
    counts,
    note: `longest of the first three tickets ${Math.max(...tickets)}ms; to the sentence at rest ${(resting.at - t.input).toFixed(1)}ms; gave way: ${JSON.stringify(line)}${minting ? " (ticket being minted)" : ""}`,
  };
};
/** Q5 on P: an Apply pressed once a plan has cancelled the statement and asked for three tiles. */
const applyAfterPlan = async (page) => {
  const { mark } = await open(page);
  await until("the statement's query", async () => queries(mark).some((r) => asked(r)?.unplaced_rows === true));
  await page.fill("input.filter-predicate", PREDICATE);
  const after = ipc.length;
  await page.evaluate(() => {
    const debug = console.debug;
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
  // Not by the in-flight counter here: seen on the measure build to stay at 3 after an Apply that cancelled tiles in flight.
  await rest(page, mark, true, false);
  if (!queries(after).some((r) => asked(r)?.filter?.predicate === PREDICATE)) return { value: NaN, counts: false, note: "the plan asked for fewer than three tiles, so no Apply was pressed" };
  const own = since(after).findIndex((r) => asked(r)?.filter?.predicate === PREDICATE);
  const before = since(after).slice(0, own);
  const way = before.find((r) => r.body?.level === "candidate-unplaced-rows-gave-way");
  const tiles = before.filter((r) => r.cmd.includes("viewport_query") && asked(r)?.bbox !== null).length;
  const ended = before.filter((r) => r.body?.level === "candidate-tile-terminal").length;
  const counts = way !== undefined && tiles >= 3 && ended === 0;
  return { value: way ? since(after)[own].at - way.at : 0, counts, note: `gave-way line before: ${way !== undefined}; tile queries before: ${tiles}; tiles ended before: ${ended}` };
};
/** Q4: the harness camera trace at rest, by real input; the frame-time differences of every step, pooled. */
const q4 = async (page) => {
  const { mark } = await open(page);
  await rest(page, mark, true);
  const frames = [];
  for (const step of CAMERA_TRACE_STEPS) {
    await page.evaluate((id) => window.__SPATIAL_E2E__.residencyBeginStep(id), step.id);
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
    const at = (await page.evaluate(() => window.__SPATIAL_E2E__.residencyEndStep())).frameTimestamps;
    frames.push(...at.slice(1).map((v, i) => v - at[i]));
  }
  const resident = await page.evaluate(() => window.__SPATIAL_E2E__.residentCounts());
  return { value: percentileNearestRank([...frames].sort((a, b) => a - b), 95), frames, note: `${frames.length} frames; resident ${JSON.stringify(resident)}` };
};

function figures(values) {
  const sorted = [...values].sort((a, b) => a - b);
  return `p50 ${percentileNearestRank(sorted, 50)?.toFixed(1)}ms, p95 ${percentileNearestRank(sorted, 95)?.toFixed(1)}ms, longest ${sorted.at(-1)?.toFixed(1)}ms, n ${sorted.length}`;
}
/** One warm-up, then counted trials; a trial that does not count is printed and made again, `MAX_REMADE` at most. */
async function cell(page, name, trial) {
  const values = [];
  const frames = [];
  let remade = 0;
  for (let i = 0; values.length < TRIALS; i++) {
    const mark = ipc.length;
    const r = await trial(page);
    const counts = r.counts !== false;
    console.log(`${name} trial ${i}${i === 0 ? " (warm-up)" : ""}: ${r.value.toFixed(1)}ms${counts ? "" : " NOT COUNTED"}${r.note ? `; ${r.note}` : ""}`);
    for (const refusal of connectionRefusals(mark)) console.log(`${name} trial ${i}: REFUSED for want of a connection: ${refusal.reply ?? JSON.stringify(refusal.body)}`);
    if (i === 0) continue;
    if (!counts) {
      if (++remade > MAX_REMADE) {
        console.log(`${name}: more than ${MAX_REMADE} trials made again; this goes to the advisor`);
        break;
      }
      continue;
    }
    values.push(r.value);
    frames.push(...(r.frames ?? []));
  }
  console.log(`${name}: ${values.length ? figures(values) : "no counted trial"}; made again ${remade}`);
  if (frames.length) console.log(`${name} frame times over all counted trials: ${figures(frames)}`);
}

console.log(`unplaced-rows-timing Q${Q} on ${AS} (${FILE}), ${LABEL}, exe ${EXE}${SHORT ? "; SHORT RUN (--short): 1 warm-up, 2 trials, no figure of it is a result" : ""}`);
const session = await attachOrLaunchExe(EXE);
if (!session.launched) throw new Error("an app is already listening on the CDP port; stop it and run again");
let code = 0;
try {
  const { page } = session;
  watchIpc(page);
  await until("the e2e hooks", () => page.evaluate(() => typeof window.__SPATIAL_E2E__?.openPath === "function" && typeof window.__SPATIAL_E2E__?.residencyBeginStep === "function").catch(() => false), 90_000);
  await installRecorder(page);
  await page.evaluate(() => window.__SPATIAL_E2E__.residencyInstrumentSetEnabled(true));
  if (Q === 1) await cell(page, "Q1 open to first rendered batch", q1);
  if (Q === 2) await cell(page, "Q2 open to the sentence at rest", q2);
  if (Q === 3) {
    await cell(page, "Q3 camera change to first tile batch, statement running", q3("running"));
    await cell(page, "Q3 camera change to first tile batch, no statement", q3("ended"));
  }
  if (Q === 4) {
    console.log("Q4: the statement is asked again after each plan of the trace, so these frame times are not taken at rest and stand as a worst case.");
    await cell(page, "Q4 trace p95 of frame time", q4);
  }
  if (Q === 5) await cell(page, AS === "S" ? "Q5 opens" : "Q5 gave-way line to the Apply's query", AS === "S" ? q2 : applyAfterPlan);
  if (!ipc.some((r) => r.cmd === "binding_log_session_event")) throw new Error("no session-log request was seen: the IPC reading does not work here");
} catch (e) {
  console.error(`unplaced-rows-timing: ${e.stack ?? e.message}`);
  code = 2;
} finally {
  await session.stop();
}
console.log(`unplaced-rows-timing: ${code === 0 ? "the cell ended" : "the cell did not end"}`);
process.exit(code);
