#!/usr/bin/env node
// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors
// E2E (governance/forms/frontends/A-CLICK-THAT-FINDS-NOTHING-WHILE-THE-VIEW-FILLS-FULL-PREREGISTRATION.md section 6): what a click that finds nothing says and does;
// real WebView2, run from frontends/shell as
//   node e2e/a-click-that-finds-nothing.mjs --at base|head --parcels <100k-happy-path.parquet> --no-box <12000.parquet> --line <line-l1.parquet> --point <point-p1.parquet> --out <folder>
// `--no-box`: make-fixture --features 12000 --no-covering. The files are never written. `--out` takes the app's store, the audit log (when the environment sets none) and one
// picture, of R2. Each step prints one line. R1, R2b: base and head give the old line and clear. R2, R3a, R3b: the base clears, the head keeps the feature under the new
// line. R3a counts a try only if the click finds nothing and a tile's batch comes after the line changed; R3b only if filling stopped and the hover finds no parcel within
// a parcel's width; five tries, else NOT SHOWN. R4 prints, for a line and a point, how far on four sides a click still finds the feature, and at the head fails where
// that feature lies outside the clicked pixel widened by the reach. R2 runs last: a later open would ask about its filter. A step without its feature or empty pixel is
// VOID. Exit 0 no FAIL and no VOID, 1 a FAIL, 2 VOID, 3 the app did not come up. Page members: `__SPATIAL_E2E__.openPath`, `residencyInFlightStreamCount`,
// `residencyQueuedTileCount`, `e2eReadWorkspace`. It proves no docs/08 figure and nothing on macOS or Linux. This file is ASCII.
import { existsSync, mkdirSync } from "node:fs";
import { join, resolve } from "node:path";

const argv = process.argv.slice(2);
const argOf = (name) => (argv.indexOf(name) !== -1 ? argv[argv.indexOf(name) + 1] : undefined);
const [AT, OUT_ARG] = [argOf("--at"), argOf("--out")];
const FILES = { parcels: argOf("--parcels"), noBox: argOf("--no-box"), line: argOf("--line"), point: argOf("--point") };
if ((AT !== "base" && AT !== "head") || OUT_ARG === undefined || Object.values(FILES).some((f) => f === undefined || !existsSync(f))) {
  console.error("a-click-that-finds-nothing: --at base|head --parcels <file> --no-box <file> --line <file> --point <file> --out <folder>");
  process.exit(2);
}
const OUT = resolve(OUT_ARG);
mkdirSync(join(OUT, "spatial-store"), { recursive: true });
// `LOCALAPPDATA` and the audit log must be in place before `lib.mjs` reads the environment for the spawn it makes.
process.env.LOCALAPPDATA = join(OUT, "spatial-store");
process.env.SPATIAL_IDE_AUDIT_LOG ??= join(OUT, "audit.jsonl");
const { attachOrLaunch, attachConsole, waitForSettle, canvasRect, doWheel, hoverIdAfterBarrier, ZOOM_NOTCH_DELTA_Y, MAX_ZOOM_NOTCHES, CDP_PORT } = await import("./lib.mjs");
const OLD = "Last click: no feature there.";
const NEW = "Last click: no drawn feature was found there. The map may not have shown everything at that place.";
const FOUND = /Last click: id \d+/;
const CLICK_SETTLE_MS = 700; // a harness bound (ADR-018): deck's tap and a React commit; longer than a double click's interval
const [TRIES, PARCEL_M] = [5, 40]; // PARCEL_M: the fixture's grid cell (engine/src/fixture.rs, CoordinateDomain::grid)
const REACH = { line: 5, point: 4 }; // section 2.5, with no stroke
const FIRST_VERTEX = [2_600_000.123456789, 1_200_000.876543211]; // point P-1's first point and line L-1's first vertex (engine/src/fixture.rs)
const LINE_END = [2_600_060.246913578, 1_200_000.753086422]; // line L-1, first row, second vertex
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));
class Void extends Error {}
const results = [];
const record = (id, verdict, read) => (results.push({ id, verdict }), console.log(`${id}  ${verdict}  column ${AT}  ::  ${read}`));
const text = (page, selector) => page.evaluate((s) => document.querySelector(s)?.textContent ?? null, selector);
const tab = (page, name) => page.evaluate((n) => document.getElementById(`inspector-tab-${n}`)?.click(), name);
async function cameraOf(page) {
  const view = await page.evaluate(async () => (await window.__SPATIAL_E2E__.e2eReadWorkspace()).view);
  if (view === null) throw new Void("the canvas holds no view");
  return { centre: view.centre, zoom: view.zoom, scale: 2 ** view.zoom, rect: await canvasRect(page) };
}
/** Quiet console for 3 s, no tile stream in flight or queued, and no Cancel button in the Filter section: "the loads have ended". */
async function settle(page, consoleHandle, label) {
  const quiet = await waitForSettle(() => consoleHandle.renderTrace(), { quietMs: 3000, timeoutMs: 90_000 });
  const busy = () => page.evaluate(async () => (await window.__SPATIAL_E2E__.residencyInFlightStreamCount?.() ?? 0) + (await window.__SPATIAL_E2E__.residencyQueuedTileCount?.() ?? 0) + (document.querySelector(".filter-cancel") ? 1 : 0));
  for (let i = 0; i < 300 && (await busy()) !== 0; i += 1) await sleep(200);
  if (!quiet.settled || (await busy()) !== 0) throw new Void(`${label}: the loads did not end`);
}
async function open(page, consoleHandle, file, label) {
  const outcome = await page.evaluate((p) => window.__SPATIAL_E2E__.openPath(p), resolve(file));
  if (outcome?.kind !== "admitted") throw new Void(`${label}: openPath returned ${JSON.stringify(outcome)}`);
  await sleep(1500);
  await settle(page, consoleHandle, label);
  await tab(page, "feature");
}
/** The feature under a canvas pixel by the hover's own answer: its id, or null; `clear` where nothing is there, `refused` below the pick resolution. */
async function hoverAt(page, rect, [x, y], label) {
  const answer = await hoverIdAfterBarrier(page, { x: rect.left + x + 0.5, y: rect.top + y + 0.5 }, label);
  return { id: answer.ok ? answer.last.id : null, refused: answer.last?.state === "refusal", clear: answer.last?.state === "clear" };
}
/** Zooms in about `anchor` (fractions of the canvas) until the hover names a feature near it; answers that feature's pixel. */
async function zoomUntilNamed(page, consoleHandle, anchor, label) {
  for (let notch = 0; notch <= MAX_ZOOM_NOTCHES; notch += 1) {
    const { rect, zoom } = await cameraOf(page);
    const at = [Math.floor(rect.width * anchor[0]), Math.floor(rect.height * anchor[1])];
    for (const [dx, dy] of zoom >= -2 ? [[0, 0], [14, 0], [0, 14], [-14, -14]] : []) {
      const pixel = [at[0] + dx, at[1] + dy];
      const hover = await hoverAt(page, rect, pixel, `${label} notch ${notch}`);
      if (hover.refused) break;
      if (hover.id === null) continue;
      await settle(page, consoleHandle, label);
      return pixel;
    }
    await doWheel(page, { x: rect.left + at[0], y: rect.top + at[1] }, ZOOM_NOTCH_DELTA_Y);
    await waitForSettle(() => consoleHandle.renderTrace(), { quietMs: 1500, timeoutMs: 30_000 });
  }
  throw new Void(`${label}: the hover named no feature after ${MAX_ZOOM_NOTCHES} wheel turns`);
}
/** A pixel near `from` that the hover answers with no feature, farther from the canvas's edge than any reach. */
async function emptyPixel(page, from, label) {
  const { rect } = await cameraOf(page);
  for (let ring = 7; ring <= 56; ring += 7) for (const [dx, dy] of [[1, 1], [-1, 1], [1, -1], [-1, -1], [1, 0], [0, 1]]) {
    const [x, y] = [from[0] + dx * ring, from[1] + dy * ring];
    if (x >= 20 && y >= 20 && x <= rect.width - 20 && y <= rect.height - 20 && (await hoverAt(page, rect, [x, y], `${label} empty pixel`)).clear) return [x, y];
  }
  throw new Void(`${label}: no empty pixel`);
}
const read = async (page) => ({ line: await text(page, ".feature-last-click"), id: await text(page, ".feature-id") });
async function clickPixel(page, [x, y], wait = CLICK_SETTLE_MS) {
  const rect = await canvasRect(page);
  await page.mouse.click(rect.left + x + 0.5, rect.top + y + 0.5);
  await sleep(wait);
  return read(page);
}
async function inspect(page, pixel, label) {
  const inspected = await clickPixel(page, pixel);
  if (inspected.id === null || !FOUND.test(inspected.line ?? "")) throw new Void(`${label}: the click on the feature inspected nothing: ${JSON.stringify(inspected)}`);
  return inspected.id;
}
/** Judges a click that found nothing: the old line clears, the new one keeps `held`. */
function judge(id, after, held, expected, more) {
  const ok = expected === "old" ? after.line === OLD && after.id === null : after.line === NEW && after.id === held;
  record(id, ok ? "PASS" : "FAIL", `expected the ${expected} line; line ${JSON.stringify(after.line)}, inspected before ${JSON.stringify(held)}, after ${JSON.stringify(after.id)}; ${more}`);
}
/** Inspect a feature, then click an empty pixel beside it. */
async function inspectThenEmpty(page, feature, id, expected) {
  const empty = await emptyPixel(page, feature, id);
  const held = await inspect(page, feature, id);
  judge(id, await clickPixel(page, empty), held, expected, `status ${JSON.stringify(await text(page, ".residency-status"))}`);
}
/** A fresh open, zoomed in, a feature inspected; then drags downwards, with no wait, until the view is past what the fitted view loaded. */
async function dragPastTheFit(page, consoleHandle, label, beforeDrags) {
  await open(page, consoleHandle, FILES.parcels, label);
  const fit = await cameraOf(page);
  const held = await inspect(page, await zoomUntilNamed(page, consoleHandle, [0.5, 0.5], label), label);
  await beforeDrags?.();
  const { centre, scale, rect } = await cameraOf(page);
  const north = fit.centre[1] + fit.rect.height / 2 / fit.scale;
  const drags = Math.ceil(Math.max(0, north - (centre[1] - rect.height / 2 / scale)) / ((rect.height * 0.7) / scale)) + 1;
  const x = rect.left + rect.width / 2;
  for (let i = 0; i < drags; i += 1) {
    await page.mouse.move(x, rect.top + rect.height * 0.15).then(() => page.mouse.down());
    await page.mouse.move(x, rect.top + rect.height * 0.85, { steps: 4 }).then(() => page.mouse.up());
  }
  return { held, drags, rect, middle: [Math.floor(rect.width / 2), Math.floor(rect.height / 2)] };
}
/** Up to five tries; `attempt` answers true when its try counted and was judged. */
async function tries(id, attempt) {
  for (let n = 1; n <= TRIES; n += 1) if (await attempt(n)) return;
  record(id, "NOT SHOWN", `no counting try in ${TRIES}`);
}
const expectedWhileFilling = AT === "base" ? "old" : "new";
const r3running = (page, consoleHandle) => tries("R3a", async (n) => {
  const { held, drags, middle } = await dragPastTheFit(page, consoleHandle, "R3a");
  const mark = consoleHandle.renderTrace().length;
  const after = await clickPixel(page, middle, CLICK_SETTLE_MS * 2);
  await settle(page, consoleHandle, "R3a");
  const trace = consoleHandle.renderTrace().slice(mark).map((e) => e.text);
  const changed = trace.findIndex((t) => t.startsWith("[render-trace] e2e-last-click "));
  const batchAfter = changed !== -1 && trace.slice(changed).some((t) => /\[render-trace\] tile-ingest \{tileKey: -?\d+:-?\d+/.test(t));
  const what = `try ${n}: ${drags} drags, line ${JSON.stringify(after.line)}, a tile's batch after the line changed ${batchAfter}`;
  const counts = batchAfter && (after.line === OLD || after.line === NEW);
  if (counts) judge("R3a", after, held, expectedWhileFilling, what);
  else console.log(`R3a does not count, ${what}`);
  return counts;
});
const r3stopped = (page, consoleHandle) => tries("R3b", async (n) => {
  const { held, middle, rect } = await dragPastTheFit(page, consoleHandle, "R3b", () => tab(page, "layer"));
  const pressed = await page.click(".filter-cancel", { timeout: 10_000 }).then(() => true, () => false);
  await tab(page, "feature");
  await settle(page, consoleHandle, "R3b");
  const status = await text(page, ".residency-status");
  const width = PARCEL_M * (await cameraOf(page)).scale;
  let bare = pressed && /^Filling stopped/.test(status ?? "");
  for (const [dx, dy] of [[0, 0], [0.5, 0], [-0.5, 0], [0, 0.5], [0, -0.5], [0.5, 0.5], [-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5]]) {
    bare = bare && (await hoverAt(page, rect, [Math.round(middle[0] + dx * width), Math.round(middle[1] + dy * width)], "R3b")).clear;
  }
  const what = `try ${n}: Cancel pressed ${pressed}, status ${JSON.stringify(status)}, no parcel by the hover ${bare}`;
  if (bare) judge("R3b", await clickPixel(page, middle), held, expectedWhileFilling, what);
  else console.log(`R3b does not count, ${what}`);
  return bare;
});
/** Whether the segment from `a` to `b` (a point when they are equal) touches the box, by 10,001 points of it. */
const touches = (a, b, [x0, y0, x1, y1]) =>
  Array.from({ length: 10_001 }, (_, i) => [a[0] + ((b[0] - a[0]) * i) / 10_000, a[1] + ((b[1] - a[1]) * i) / 10_000]).some(([x, y]) => x >= x0 && x <= x1 && y >= y0 && y <= y1);

async function r4(page, consoleHandle, kind) {
  const id = `R4 ${kind}`;
  await open(page, consoleHandle, FILES[kind], id);
  const { centre, scale, zoom, rect } = await cameraOf(page);
  const pixelOf = ([x, y]) => [rect.width / 2 + (x - centre[0]) * scale, rect.height / 2 - (y - centre[1]) * scale];
  const a = pixelOf(FIRST_VERTEX);
  const b = kind === "line" ? pixelOf(LINE_END) : a;
  const middle = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const first = await clickPixel(page, a.map(Math.floor));
  const anchor = /@ \(([-\d.]+), ([-\d.]+)\)/.exec(first.id ?? "");
  if (anchor === null || FIRST_VERTEX.some((v, i) => Math.abs(Number(anchor[i + 1]) - v) > 0.01)) throw new Void(`${id}: the click on the first vertex did not inspect that feature: ${JSON.stringify(first)}`);
  const largest = {}, outside = [];
  for (const [side, [from, dx, dy]] of Object.entries({ left: [a, -1, 0], right: [b, 1, 0], up: [middle, 0, -1], down: [middle, 0, 1] })) {
    largest[side] = null;
    for (let d = 0; d <= 16; d += 1) {
      const pixel = [Math.floor(from[0] + dx * d), Math.floor(from[1] + dy * d)];
      if (pixel[0] < 0 || pixel[1] < 0 || pixel[0] >= rect.width || pixel[1] >= rect.height) break;
      if (!FOUND.test((await clickPixel(page, pixel)).line ?? "")) continue;
      largest[side] = d;
      // The pixel the page itself read from the tap (`tapPixel`): the box is laid on it.
      const tap = await page.evaluate(() => window.__e2eTap);
      const [ix, iy] = [Math.trunc(tap[0] - rect.left), Math.trunc(tap[1] - rect.top)];
      if (!touches(a, b, [ix - REACH[kind], iy - REACH[kind], ix + 1 + REACH[kind], iy + 1 + REACH[kind]])) outside.push({ side, d, pixel: [ix, iy] });
    }
  }
  const verdict = Object.values(largest).includes(null) ? "VOID" : AT === "base" ? "RECORDED" : outside.length > 0 ? "FAIL" : "PASS";
  record(id, verdict, `largest distance that finds it, CSS px ${JSON.stringify(largest)}; found with the feature outside the box of section 3: ${JSON.stringify(outside)}; pixel ratio ${await page.evaluate(() => window.devicePixelRatio)}; zoom ${zoom}`);
}

async function run(page, consoleHandle) {
  for (let i = 0; i < 300 && !(await page.evaluate(() => typeof window.__SPATIAL_E2E__?.openPath === "function").catch(() => false)); i += 1) await sleep(300);
  // Each change of the last-click line goes into the console beside the app's own trace lines, and each pointer release leaves its point.
  await page.evaluate(() => {
    let last = document.querySelector(".feature-last-click")?.textContent ?? null;
    new MutationObserver(() => {
      const now = document.querySelector(".feature-last-click")?.textContent ?? null;
      if (now !== last) console.debug("[render-trace] e2e-last-click " + JSON.stringify((last = now)));
    }).observe(document.body, { subtree: true, childList: true, characterData: true });
    document.addEventListener("pointerup", (e) => (window.__e2eTap = [e.clientX, e.clientY]), true);
  });
  const step = (ids, act) => act().catch((e) => {
    for (const id of ids) if (!results.some((r) => r.id === id)) record(id, "VOID", e instanceof Void ? e.message : `${e?.stack ?? e}`);
  });
  await step(["R1"], async () => {
    await open(page, consoleHandle, FILES.parcels, "R1");
    const feature = await zoomUntilNamed(page, consoleHandle, [0.5, 0.5], "R1");
    const status = await text(page, ".residency-status");
    if (!/^Showing all features in view\./.test(status ?? "")) throw new Void(`R1: the line reads ${JSON.stringify(status)}, not the complete sentence`);
    await inspectThenEmpty(page, feature, "R1", "old");
  });
  await step(["R3a"], () => r3running(page, consoleHandle));
  await step(["R3b"], () => r3stopped(page, consoleHandle));
  await step(["R4 line"], () => r4(page, consoleHandle, "line"));
  await step(["R4 point"], () => r4(page, consoleHandle, "point"));
  await step(["R2", "R2b"], async () => {
    await open(page, consoleHandle, FILES.noBox, "R2");
    const feature = await zoomUntilNamed(page, consoleHandle, [0.5, 0.6], "R2");
    const status = await text(page, ".residency-status");
    if (/^Showing all features in view\./.test(status ?? "")) throw new Void(`R2: the complete sentence stands: ${JSON.stringify(status)}`);
    await inspectThenEmpty(page, feature, "R2", expectedWhileFilling);
    const picture = join(OUT, `a-click-that-finds-nothing-R2-${AT}.png`);
    await page.screenshot({ path: picture });
    console.log(`picture, not judged: ${picture}`);
    await tab(page, "layer");
    await page.fill(".filter-predicate", "id < 5000");
    await page.click(".filter-apply");
    await sleep(1500);
    await settle(page, consoleHandle, "R2b");
    await tab(page, "feature");
    await inspectThenEmpty(page, await zoomUntilNamed(page, consoleHandle, [0.5, 0.5], "R2b"), "R2b", "old");
  });
}

async function main() {
  const session = await attachOrLaunch().catch((e) => {
    console.error(`a-click-that-finds-nothing: the app did not come up: ${e.message}`);
    process.exit(3);
  });
  if (!session.launched) {
    console.error(`a-click-that-finds-nothing: an app is already listening on CDP port ${CDP_PORT}; stop it and run again.`);
    await session.browser.close().catch(() => {});
    process.exit(2);
  }
  const consoleHandle = attachConsole(session.page);
  const voided = await run(session.page, consoleHandle).then(() => null, (e) => `fatal: ${e?.stack ?? e}`);
  consoleHandle.dispose();
  await session.stop().catch(() => {});
  if (voided) console.log(`\nVOID  ${voided} -- not a PASS (steps recorded before it: ${results.length})`);
  const of = (verdict) => results.filter((r) => r.verdict === verdict).map((r) => r.id);
  console.log(`\n==== at ${AT}: PASS ${of("PASS")}; FAIL ${of("FAIL")}; VOID ${of("VOID")}; NOT SHOWN ${of("NOT SHOWN")}; recorded ${of("RECORDED")} ====`);
  process.exit(voided || of("VOID").length ? 2 : of("FAIL").length ? 1 : 0);
}
await main();
