#!/usr/bin/env node
// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors
// E2E (A-TILE-WHOSE-STREAM-FAILED-PART-WAY-IS-ASKED-FOR-AGAIN-PREREGISTRATION.md): a tile whose stream delivered rows and then failed is asked for again; real WebView2, run as `node e2e/broken-row.mjs` from frontends/shell.
// The fixture is `broken-last-row.parquet` (50,001 points, the last row's WKB cut short), made by
//   cargo test --locked -p spatial-kernel --test manual_walkthrough_fixtures generate_the_broken_last_row_fixture -- --ignored --nocapture
// into this checkout's target/fixtures/manual-walkthrough; `--fixture <path>` names another copy. The app's store is a scratch LOCALAPPDATA; the session log is read from the app's own log folder (the profile's Local AppData).
// Steps: open the fixture through `openPath`; wait for a `candidate-tile-terminal` line whose kind is not `Completed` (its tile is K) and for the render trace to be quiet; drag a small distance with the square still in view; wait for a second terminal
// line for K from another stream (or the complete sentence), then for quiet, reading the status line (`.residency-status`) every 100 ms.
// Preconditions (else VOID, exit 2): such a line within the wait, with a render-trace `batch` line for its stream handle; the square's centre inside the view after the drag.
// Asserts (exit 1 when any fails): (a) that line is `ProducerFailed` with a detail beginning `engine.wkb: `; (b) before the drag the status line is the failure sentence; (c) after the drag a second terminal line names K from another stream, its detail again
//   beginning `engine.wkb: ` (a wait that runs out fails (c), it is not a VOID); (d) at no reading after the drag is the status line the complete sentence, and at quiet it is the failure sentence; (e) the fixture's sha256 is the same before and after.
// Option `--strip none|shown` adds two readings of the attention strip (`.canvas-refusal[role="alert"]`): E-B4 at quiet before the drag, E-B5 at quiet after the second failure. `none` expects nothing on the strip at each (the base); `shown` expects one report each time (LF-1, `engine.wkb`, a message beginning `wkb: `) and, at E-B5, no `Raised` line. Without the option they are not read; both are among the checks and count in the exit code.
// Page members called: `window.__SPATIAL_E2E__.openPath`; the rest is DOM reads and pointer input. It proves no docs/08 figure, nothing on macOS or Linux, no other file and no timing; waits are harness bounds on readiness (ADR-018).
import { createHash } from "node:crypto";
import { existsSync, mkdtempSync, readdirSync, readFileSync, realpathSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
// `LOCALAPPDATA` must be in place before `lib.mjs` reads the environment for the spawn it makes.
const SCRATCH = mkdtempSync(join(realpathSync.native(tmpdir()), "spatial-broken-row-"));
const PROFILE_LOCALAPPDATA = process.env.LOCALAPPDATA;
process.env.LOCALAPPDATA = SCRATCH;
const LOG_DIR = PROFILE_LOCALAPPDATA ? join(PROFILE_LOCALAPPDATA, "dev.spatialide.shell", "logs") : null;
let LAUNCH_MS = 0;
const { newestSessionLogSinceLaunch } = await import("./residencyTrace.mjs");
const { attachOrLaunch, attachConsole, waitForSettle, canvasRect, CDP_PORT } = await import("./lib.mjs");
const HERE = dirname(fileURLToPath(import.meta.url));
const argv = process.argv.slice(2);
const fixtureAt = argv.indexOf("--fixture");
const stripAt = argv.indexOf("--strip");
const STRIP = stripAt !== -1 ? argv[stripAt + 1] : undefined;

// The strip's readings (the failed-load form, section 5): the elements `.canvas-refusal[role="alert"]`, each as its text. `--strip none|shown` names the prediction E-B1 to E-B5 are compared with: `none` is the base (nothing on the strip), `shown` the head.
const LF1 = "A load of the map\u2019s data stopped, because a row it read cannot be loaded. Any load that reads this row stops in the same way. A filter that leaves this row out can let the rest load.";
const stripTexts = (page) => page.evaluate(() => [...document.querySelectorAll('.canvas-refusal[role="alert"]')].map((el) => el.textContent ?? ""));
/** One report: LF-1, the code `engine.wkb`, a message that begins `wkb: `, then the button's `Dismiss`, and no `Raised` line (an S-5 line). */
const isWkbReport = (text) => text.startsWith(LF1 + "engine.wkb" + "wkb: ") && text.endsWith("Dismiss") && !text.includes("Raised");
const FIXTURE = fixtureAt !== -1 ? argv[fixtureAt + 1] : join(HERE, "..", "..", "..", "target", "fixtures", "manual-walkthrough", "broken-last-row.parquet");
const SQUARE_CENTRE = { x: 2_600_000 + 5_000, y: 1_200_000 + 5_000 }; // the generator's square (E_LO, N_LO and its 4,990 m offset plus 10 m), restated: an e2e module imports no product constant
const DRAG_PX = 30; // CSS px of pointer travel, in 10 steps
const FAILURE = "Filling has finished for this view, but part of this view failed to load";
const COMPLETE = "Showing all features in view.";
const MOUNT_READY_TIMEOUT_MS = 90_000;
const FIRST_FAILURE_TIMEOUT_MS = 240_000;
const SECOND_ASK_TIMEOUT_MS = 60_000;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const sha256 = (path) => createHash("sha256").update(readFileSync(path)).digest("hex");
class Void extends Error {}
const results = [];
function record(name, ok, detail) {
  results.push({ name, ok, detail });
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}  ::  ${detail}`);
}
async function waitFor(what, read, predicate, timeoutMs, pollMs = 200) {
  const start = Date.now();
  let last;
  while (Date.now() - start < timeoutMs) {
    try {
      last = await read();
      if (predicate(last)) return last;
    } catch (e) {
      last = { readFailed: e.message };
    }
    await sleep(pollMs);
  }
  throw new Void(`waited ${timeoutMs}ms for ${what}; the last reading was ${JSON.stringify(last)}`);
}
/** The path of the session log (the app's own log folder) with the newest name stamp no earlier than 5 s before this launch (`newestSessionLogSinceLaunch`), chosen again at each call; null when none. */
function sessionLogPath() {
  if (!LOG_DIR || !existsSync(LOG_DIR)) return null;
  const listing = readdirSync(LOG_DIR).map((name) => ({ name, mtimeMs: statSync(join(LOG_DIR, name)).mtimeMs }));
  const name = newestSessionLogSinceLaunch(listing, LAUNCH_MS);
  return name === null ? null : join(LOG_DIR, name);
}
/** The `candidate-tile-terminal` lines in file order: `<ms> candidate-tile-terminal <tileKey> <streamHandle>: <kind> — <detail>`. */
function terminalLines() {
  const p = sessionLogPath();
  if (p === null) return [];
  const out = [];
  for (const line of readFileSync(p, "utf8").split("\n")) {
    const m = /^\d+ candidate-tile-terminal (\S+) (\S+): (\S+) — (.*)$/.exec(line);
    if (m) out.push({ tile: m[1], stream: m[2], kind: m[3], detail: m[4] });
  }
  return out;
}
/** The `batch` render-trace lines naming a stream handle: { rows }. */
const batchesOf = (consoleHandle, stream) => {
  const out = [];
  for (const e of consoleHandle.renderTrace()) {
    const m = /batch \{streamHandle: ([^,\s]+),[^}]*rows: (\d+)/.exec(e.text);
    if (m && m[1] === stream) out.push({ rows: Number(m[2]) });
  }
  return out;
};
const lastViewState = (consoleHandle) => {
  let last = null;
  for (const e of consoleHandle.renderTrace()) {
    const m = /view-state \{targetX: (\S+), targetY: (\S+), zoom: (\S+), originX: (\S+), originY: (\S+)\}/.exec(e.text);
    if (m) last = { targetX: Number(m[1]), targetY: Number(m[2]), zoom: Number(m[3]), originX: Number(m[4]), originY: Number(m[5]) };
  }
  return last;
};
/** Whether a point is inside the box a view shows at a client size (viewportBbox.ts's computeAuthoritativeViewportBbox, restated: centre = target + origin, 2^zoom px per metre). */
const inView = (v, size, p) => {
  const [cx, cy, s] = [v.targetX + v.originX, v.targetY + v.originY, 2 ** v.zoom];
  return Math.abs(p.x - cx) <= size.w / 2 / s && Math.abs(p.y - cy) <= size.h / 2 / s;
};
const clientSize = (page) => page.evaluate(() => { const el = document.querySelector(".working-canvas"); return el ? { w: el.clientWidth, h: el.clientHeight } : null; });
const statusText = (page) => page.evaluate(() => document.querySelector(".residency-status")?.textContent ?? "(none)");
/** E-B4 and E-B5: with `--strip none` the strip holds nothing; with `shown` exactly one report (`isWkbReport`); without the option nothing is read. */
async function recordStrip(id, page, shownWords) {
  if (STRIP === undefined) return;
  const texts = await stripTexts(page);
  const ok = STRIP === "none" ? texts.length === 0 : texts.length === 1 && isWkbReport(texts[0]);
  record(id, ok, `${STRIP === "none" ? "nothing on the strip" : shownWords}; strip: ${JSON.stringify(texts)}`);
}
async function run(page, consoleHandle) {
  await waitFor("the app header and the openPath hook", () => page.evaluate(() => document.querySelector(".app-header") !== null && typeof window.__SPATIAL_E2E__?.openPath === "function"), (r) => r === true, MOUNT_READY_TIMEOUT_MS, 300);
  const hashBefore = sha256(FIXTURE);
  const opened = await page.evaluate((p) => window.__SPATIAL_E2E__.openPath(p), FIXTURE);
  if (opened?.kind !== "admitted") throw new Void(`openPath did not admit the fixture: ${JSON.stringify(opened)}`);
  const first = (await waitFor("a candidate-tile-terminal line of a kind other than Completed", () => terminalLines().find((l) => l.kind !== "Completed") ?? null, (l) => l !== null, FIRST_FAILURE_TIMEOUT_MS, 300));
  const quiet = async (what) => {
    const outcome = await waitForSettle(() => consoleHandle.renderTrace(), { quietMs: 2000, timeoutMs: 120_000 });
    if (!outcome.settled) throw new Void(`the render trace was not quiet for 2000ms within 120000ms (${what})`);
  };
  await quiet("before the drag");
  const batches = batchesOf(consoleHandle, first.stream);
  const allBatches = consoleHandle.renderTrace().filter((e) => /batch \{streamHandle/.test(e.text));
  console.log(`K = ${first.tile}; first stream ${first.stream}: ${first.kind} — ${first.detail}; render-trace batch lines for that stream: ${batches.length} (${batches.reduce((n, b) => n + b.rows, 0)} rows); batch lines in all: ${allBatches.length}, the last: ${allBatches.length ? allBatches[allBatches.length - 1].text.slice(0, 160) : "none"}`);
  if (batches.length === 0) throw new Void(`the render trace shows no batch line for stream ${first.stream}: the stream delivered nothing before it failed`);
  const K = first.tile;
  const lineCountBefore = terminalLines().filter((l) => l.tile === K).length;
  const before = await statusText(page);
  record("(a) the first non-Completed terminal line is ProducerFailed with an engine.wkb detail", first.kind === "ProducerFailed" && first.detail.startsWith("engine.wkb: "), `${first.kind} — ${first.detail}`);
  record("(b) before the drag the status line is the failure sentence", before.startsWith(FAILURE), `status line: ${before}`);
  await recordStrip("E-B4", page, "after the first failed tile the strip shows LF-1 once");
  // A small drag, the square still in view.
  const rect = await canvasRect(page);
  const centre = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  await page.mouse.move(centre.x, centre.y);
  await page.mouse.down();
  for (let i = 1; i <= 10; i++) await page.mouse.move(centre.x + (DRAG_PX * i) / 10, centre.y + (DRAG_PX * i) / 20);
  await page.mouse.up();
  const view = lastViewState(consoleHandle);
  const size = await clientSize(page);
  if (!view || !size || !inView(view, size, SQUARE_CENTRE)) throw new Void(`the square's centre is not in view after the drag: ${JSON.stringify({ view, size })}`);
  // Read the status line every 100 ms from the drag until the second ask (or the complete sentence, or the wait's end), then until the render trace is quiet.
  const readings = [];
  const read = async () => readings.push(await statusText(page));
  const second = () => terminalLines().filter((l) => l.tile === K).slice(lineCountBefore).find((l) => l.stream !== first.stream) ?? null;
  const t0 = Date.now();
  while (Date.now() - t0 < SECOND_ASK_TIMEOUT_MS && second() === null && !readings.some((r) => r.startsWith(COMPLETE))) { await read(); await sleep(100); }
  let settled = false;
  let quietError = null;
  const quietDone = quiet("after the drag").catch((e) => { quietError = e; }).then(() => { settled = true; });
  while (!settled) { await read(); await sleep(100); }
  await quietDone;
  if (quietError !== null) throw quietError;
  await read();
  const again = second();
  record("(c) after the drag a second terminal line names K from another stream, its detail again beginning engine.wkb", again !== null && again.detail.startsWith("engine.wkb: "), again === null ? `no second line for ${K} within ${SECOND_ASK_TIMEOUT_MS}ms` : `${again.stream}: ${again.kind} — ${again.detail}`);
  const completeReadings = readings.filter((r) => r.startsWith(COMPLETE));
  const last = readings[readings.length - 1];
  record("(d) at no reading after the drag is the status line the complete sentence, and at quiet it is the failure sentence", completeReadings.length === 0 && last.startsWith(FAILURE), `${readings.length} readings, ${completeReadings.length} of them the complete sentence; at quiet: ${last}`);
  await recordStrip("E-B5", page, "after the drag and the second failure there is still one report and no Raised line");
  const hashAfter = sha256(FIXTURE);
  record("(e) the fixture's sha256 is the same before and after", hashAfter === hashBefore, `${hashBefore} -> ${hashAfter}`);
}

async function main() {
  if (STRIP !== undefined && STRIP !== "none" && STRIP !== "shown") {
    console.error("broken-row: --strip none|shown");
    process.exit(2);
  }
  if (!existsSync(FIXTURE)) {
    console.error(`broken-row: fixture missing: ${FIXTURE}\nRegenerate with: cargo test --locked -p spatial-kernel --test manual_walkthrough_fixtures generate_the_broken_last_row_fixture -- --ignored --nocapture`);
    process.exit(2);
  }
  if (LOG_DIR === null) {
    console.error("broken-row: the app's log folder cannot be found: LOCALAPPDATA is not set in this environment.");
    process.exit(2);
  }
  console.log(`broken-row: fixture ${FIXTURE} sha256 ${sha256(FIXTURE)}; LOCALAPPDATA=${SCRATCH}; session logs read from ${LOG_DIR}`);
  LAUNCH_MS = Date.now();
  const session = await attachOrLaunch();
  if (!session.launched) {
    console.error(`broken-row: an app is already listening on CDP port ${CDP_PORT}, started with another LOCALAPPDATA; stop it and run again.`);
    await session.browser.close().catch(() => {});
    process.exit(2);
  }
  const consoleHandle = attachConsole(session.page);
  let voided = null;
  try {
    await run(session.page, consoleHandle);
  } catch (e) {
    if (!(e instanceof Void)) { console.error("broken-row.mjs fatal:", e?.stack ?? e); voided = `fatal: ${e?.message ?? e}`; } else voided = e.message;
  } finally {
    consoleHandle.dispose();
    await session.stop().catch(() => {});
    console.log(`the scratch store is kept: ${SCRATCH}; the session log read: ${sessionLogPath() ?? "none"}`);
  }
  if (voided) { console.log(`\nVOID  ${voided} -- not a PASS (checks recorded before it: ${results.length})`); process.exit(2); }
  const failed = results.filter((r) => !r.ok);
  console.log(`\n==== ${results.length - failed.length}/${results.length} PASS ====`);
  if (failed.length) { console.log("FAILED:", failed.map((f) => f.name).join("; ")); process.exit(1); }
  process.exit(0);
}
await main();
