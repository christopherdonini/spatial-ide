#!/usr/bin/env node
// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

// E2E for several features under the pointer (`governance/forms/frontends/SEVERAL-FEATURES-UNDER-THE-POINTER-PREREGISTRATION.md` section 4.3; ADR-028 Amendment 5), on real WebView2.
//
// Eleven steps, each at the two window sizes (E-SF-WHEEL also at 1280 x 600, form amendment 2; E-SF-DRAWN at 1280 x 801 only, form amendment 3: twenty-two step runs) 1280 x 801 and 1600 x 900 (`page.setViewportSize`): E-SF-SAME-PLACE, E-SF-CROSSING, E-SF-POLYGONS, E-SF-COARSE, E-SF-ALL-SAME, E-SF-MORE, E-SF-WHEEL, E-SF-STILL,
// E-SF-CLOSE, E-SF-MOVE (while the pointer moves an answer stands only with the marker, is bare at rest and is gone once the pointer has moved off; the page records each state of the readout) and E-SF-DRAWN (on the million-point cost file, a look
// draws fewer layers than the map holds and gives the answer it gives with every layer drawn), and three for the click's answer in the status bar (E-CA-CLOSED, E-CA-TAB, E-CA-OPEN; see the comment above them), each at the two sizes: fourteen steps, twenty-eight step runs in all. A step first waits until the drawing buffer equals the canvas's CSS size times the device pixel ratio; if it does not within its bound the step fails by that name and picks nothing. Each opens its
// own file (a fresh session), sets the deterministic camera (`e2eSetViewState`, a dev-build seam) so that the place lies at a computed pixel, leaves the canvas, waits for the readout to clear, moves to the pixel
// and reads the readout (the barrier `hoverIdAfterBarrier` in lib.mjs uses, for a sentence in place of an id), and clicks there without moving. What the page shows is read from the DOM (the readout, the list, the
// Feature tab, the status bar's scale); what the app holds is read through `residentCounts`.
//
// `--only <step id>` runs one step. `--cost` runs the hover's cost (form section 6 as amended in Amendment 3, part F) in place of the steps: `--warmup <n>` and `--trials <n>` set the runs (declared: 10 and 100); `--main` is for main, where the
// answer is recorded and not checked and no hook that main lacks is asked for. It prints figures, claims no docs/08 budget, and is for the development build (`tauri dev`) only. Each figure is the longest gap between two frames of the page, taken by a
// `requestAnimationFrame` recorder that this file installs (the app has no line for it). Fixtures come from the kernel's generators (`kernel/tests/manual_walkthrough_fixtures.rs`), looked for under this checkout's own `target/`;
// the suite never writes them.
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { attachOrLaunch, attachConsole, waitForSettle, canvasRect, doWheel, hasFreshRenderTraceMotion } from "./lib.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const FIXTURES = join(HERE, "..", "..", "..", "target", "fixtures", "manual-walkthrough");
const F = { same: "points-same-place.parquet", allSame: "points-all-same-place.parquet", polygons: "polygons-overlap.parquet", line: "line-l1.parquet" };
// E-SF-WHEEL also runs at 1280 x 600, where the map is lower than the list of 20 (form amendment 2, ruled in ADV-2026-12-22-43).
const WHEEL_LOW_SIZE = { width: 1280, height: 600 };
const SIZES = [
  { width: 1280, height: 801 },
  { width: 1600, height: 900 },
];
const E_LO = 2_600_000;
const N_LO = 1_200_000;
// The same-place file's two places, as the generator writes them, and the polygon file's two overlaps.
const PAIR = { x: E_LO + 5.123_456_789, y: N_LO + 5.987_654_321 };
const PILE = { x: E_LO + 15.234_567_891, y: N_LO + 4.345_678_912 };
const POLY_TWO = { x: E_LO + 8, y: N_LO + 5 }; // overlap of rows 0 and 1
const POLY_ONE = { x: E_LO + 8, y: N_LO + 35 }; // overlap of the two parts of row 3
const ALL_SAME_ZOOM = 6;
// The words, byte for byte from the form's section 2.9 (N1, N3, N4, N5, N7, N15) and the refusal that stays for a polygon open below the rule.
const SEVERAL = "Several features are here.";
const TOO_MANY = "Too many features or parts are drawn here for the app to list them. Zooming in can help where they lie apart.";
const MORE = "There are more features here than this list shows.";
const NAVIGATE_LINE = "Choose one to inspect it.";
const LIST_NAME = "Features at this place";
const BELOW_RESOLUTION = "below pick resolution";
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
// Harness bounds, not measurements (ADR-018).
const CLEAR_TIMEOUT_MS = 5_000;
const READ_TIMEOUT_MS = 5_000;
const SIZE_TIMEOUT_MS = 10_000;
const NOTCH = 300;

function expect(condition, message) {
  if (!condition) throw new Error(message);
}

async function pollUntil(read, predicate, timeoutMs, pollMs = 150) {
  const start = Date.now();
  let last;
  while (Date.now() - start < timeoutMs) {
    last = await read();
    if (predicate(last)) return { ok: true, last };
    await sleep(pollMs);
  }
  return { ok: false, last };
}

/** The readout as the page shows it: its text, the confirming marker, the id digits of an id line, and whether it is the below-resolution refusal. */
const readReadout = (page) =>
  page.evaluate(() => {
    const el = document.querySelector(".hover-readout");
    if (!el) return null;
    return { text: el.textContent ?? "", marker: el.querySelector(".hover-readout-confirming-marker") !== null, id: /^id (\d+)/.exec(el.textContent ?? "")?.[1] ?? null, refusal: el.classList.contains("hover-readout-below-resolution") };
  });

/** The Feature tab: the inspected id and the last-click line. */
const readTab = (page) =>
  page.evaluate(() => ({ id: /^id (\d+)/.exec(document.querySelector(".feature-id")?.textContent ?? "")?.[1] ?? null, lastClick: document.querySelector(".feature-last-click")?.textContent ?? null }));

/** The open list, or null: its words, its buttons' ids, its rectangle, and how far it scrolls. */
const readList = (page) =>
  page.evaluate(() => {
    const el = document.querySelector(".pick-list");
    if (!el) return null;
    const items = [...el.querySelectorAll(".pick-list-item")].map((b) => b.textContent ?? "");
    const r = el.getBoundingClientRect();
    return { header: el.querySelector(".pick-list-header")?.textContent ?? "", choice: el.querySelector(".pick-list-choice")?.textContent ?? "", name: el.getAttribute("aria-label"), items, ids: items.map((t) => /^id (\d+)/.exec(t)?.[1] ?? null), rect: { left: r.left, top: r.top, right: r.right, bottom: r.bottom }, scrollTop: el.scrollTop, scrollHeight: el.scrollHeight, clientHeight: el.clientHeight };
  });

/** What a wheel, an open or a close must not change: the scale bar, the canvas rectangle, every control's value and flag, every scrollable box's scroll position outside the list, and the window's. */
const pageState = (page) =>
  page.evaluate(() => {
    const scale = document.querySelector(".status-scale");
    const r = document.querySelector(".working-canvas").getBoundingClientRect();
    const name = (e) => e.id || e.name || String(e.className) || e.tagName;
    return JSON.stringify({
      scale: scale?.textContent ?? null,
      scaleBar: scale?.querySelector(".status-scale-bar")?.style.width ?? null,
      canvas: [r.left, r.top, r.width, r.height],
      controls: [...document.querySelectorAll("input, select, textarea")].map((e) => [name(e), e.value, e.checked]),
      flags: [...document.querySelectorAll("[aria-pressed], [aria-expanded], [aria-selected]")].map((e) => [name(e), e.getAttribute("aria-pressed"), e.getAttribute("aria-expanded"), e.getAttribute("aria-selected")]),
      scrolls: [...document.querySelectorAll("*")].filter((e) => !e.closest(".pick-list") && (e.scrollHeight > e.clientHeight || e.scrollWidth > e.clientWidth)).map((e) => [name(e), e.scrollTop, e.scrollLeft]),
      window: [window.scrollX, window.scrollY],
    });
  });

/** The viewport set, then waited until the canvas fills a box and its drawing buffer is that box times the device pixel ratio. A buffer that does not get there fails the step by that name, before any pick. */
let currentSize = null;

/** Sets the window size; the canvas is mounted only once a file is open, so the wait for the drawing buffer is `waitBuffer`, which `openFile` runs after the open. */
async function setSize(page, size) {
  currentSize = size;
  await page.setViewportSize(size);
}

async function waitBuffer(page, step) {
  const size = currentSize;
  const read = async () => {
    const rect = await canvasRect(page);
    const frame = await page.evaluate(() => window.__SPATIAL_E2E__.capturePixels([]));
    const dpr = await page.evaluate(() => window.devicePixelRatio);
    return { rect, frame, dpr, inner: await page.evaluate(() => ({ w: window.innerWidth, h: window.innerHeight })) };
  };
  const done = (r) => r.rect !== null && r.inner.w === size.width && r.inner.h === size.height && Math.abs(r.frame.width - r.rect.width * r.dpr) <= 1 && Math.abs(r.frame.height - r.rect.height * r.dpr) <= 1;
  const got = await pollUntil(read, done, SIZE_TIMEOUT_MS, 250);
  expect(got.ok, `${step}: the drawing buffer did not reach the canvas's CSS size times the device pixel ratio within ${SIZE_TIMEOUT_MS}ms at ${size.width} x ${size.height}; nothing was picked (last ${JSON.stringify(got.last)})`);
  return got.last;
}

/** Opens a file through the app's own open path, waits for the canvas to settle, shows the Feature tab, and checks the resident feature count when one is given. */
async function openFile(page, consoleHandle, name, label, features = null, timeoutMs = 45_000) {
  const path = join(FIXTURES, name);
  expect(existsSync(path), `${label}: the fixture ${path} is absent: run the kernel's generator for it first`);
  const opened = await page.evaluate((p) => window.__SPATIAL_E2E__.openPath(p), path);
  expect(opened.kind === "admitted", `${label}: openPath(${name}) returned ${JSON.stringify(opened)}`);
  await waitForSettle(() => consoleHandle.renderTrace(), { quietMs: 2000, timeoutMs });
  await page.evaluate(() => document.getElementById("inspector-tab-feature")?.click());
  if (currentSize !== null) await waitBuffer(page, label);
  const held = await page.evaluate(() => window.__SPATIAL_E2E__.residentCounts());
  if (features !== null) expect(held !== null && held.totalResidentFeatures === features, `${label}: the app holds ${JSON.stringify(held)}, expected ${features} resident features`);
  return held;
}

/** The camera set so that `place` lies at the canvas centre plus (dx, dy) CSS px; returns that pixel. One world unit is 2^zoom CSS px, and y runs up. */
async function cameraAt(page, consoleHandle, place, zoom, { dx = 0, dy = 0 } = {}) {
  const s = 2 ** zoom;
  const set = await page.evaluate(([x, y, z]) => window.__SPATIAL_E2E__.e2eSetViewState(x, y, z), [place.x - dx / s, place.y + dy / s, zoom]);
  expect(set === true, `e2eSetViewState returned ${JSON.stringify(set)}`);
  await waitForSettle(() => consoleHandle.renderTrace(), { quietMs: 1500, timeoutMs: 30_000 });
  const rect = await canvasRect(page);
  return { x: rect.left + rect.width / 2 + dx, y: rect.top + rect.height / 2 + dy };
}

/** Leave the canvas, wait for the readout to clear, go to `pt`, and read the first readout that stands without the marker. */
async function hoverAt(page, pt, label) {
  const leave = await page.evaluate((off) => {
    const c = document.querySelector(".working-canvas");
    const r = c.getBoundingClientRect();
    const outside = (p) => { const e = document.elementFromPoint(p.x, p.y); return !!e && e !== c && !c.contains(e); };
    return [{ x: r.left + r.width / 2, y: r.top - off }, { x: r.left - off, y: r.top + r.height / 2 }].find(outside) ?? null;
  }, 4);
  expect(leave !== null, `${label}: no point just outside the canvas to leave through`);
  await page.mouse.move(leave.x, leave.y);
  const cleared = await pollUntil(() => readReadout(page), (r) => r === null, CLEAR_TIMEOUT_MS);
  expect(cleared.ok, `${label}: the readout did not clear within ${CLEAR_TIMEOUT_MS}ms of the pointer leaving the canvas (last ${JSON.stringify(cleared.last)})`);
  await page.mouse.move(pt.x, pt.y);
  const read = await pollUntil(() => readReadout(page), (r) => r !== null && !r.marker, READ_TIMEOUT_MS);
  console.log(`[hover] ${label}: ${JSON.stringify(read.last)}`);
  if (read.last === null) {
    const seen = await page.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y); return { under: e ? `${e.tagName}.${e.className}` : null, inner: [window.innerWidth, window.innerHeight] }; }, [pt.x, pt.y]);
    console.log(`[hover] ${label}: nothing read at (${pt.x}, ${pt.y}); ${JSON.stringify(seen)}; app holds ${JSON.stringify(await page.evaluate(() => window.__SPATIAL_E2E__.residentCounts()))}; canvas ${JSON.stringify(await canvasRect(page))}; buffer ${JSON.stringify(await page.evaluate(async () => { const f = await window.__SPATIAL_E2E__.capturePixels([]); return [f.width, f.height, window.devicePixelRatio]; }))}; list ${JSON.stringify(await readList(page))}`);
  }
  return read.last;
}

const clickHere = async (page) => {
  await page.mouse.down();
  await page.mouse.up();
};
const waitList = async (page, label) => {
  const got = await pollUntil(() => readList(page), (l) => l !== null, READ_TIMEOUT_MS);
  expect(got.ok, `${label}: no list opened within ${READ_TIMEOUT_MS}ms of the click`);
  return got.last;
};
const expectNoList = async (page, label) => {
  const got = await pollUntil(() => readList(page), (l) => l === null, READ_TIMEOUT_MS);
  expect(got.ok, `${label}: the list still stands after ${READ_TIMEOUT_MS}ms`);
};
/** Hover, then click at the same place without moving; returns the hover and the list that opened. */
async function openListAt(page, pt, label) {
  const hover = await hoverAt(page, pt, label);
  await clickHere(page);
  return { hover, list: await waitList(page, label) };
}
const expectSeveral = (readout, label) => expect(readout !== null && readout.id === null && readout.text === SEVERAL && !readout.marker && !readout.refusal, `${label}: the hover said ${JSON.stringify(readout)}, not ${JSON.stringify(SEVERAL)}`);
const expectIds = (list, want, label) => expect(JSON.stringify([...list.ids].sort()) === JSON.stringify([...want].sort()), `${label}: the list names ${JSON.stringify(list.ids)}, expected ${JSON.stringify(want)}`);

// RECORDED MUTATION for "E-SF-SAME-PLACE": the settle gives the first feature its look read, in place of `hoverAnswer` (in `createHoverRepickScheduler` of `WorkingCanvas.tsx`, `hoverAnswer(readPick(...))` becomes `readPick(...).features[0]?.pick ?? null`). OBSERVED at commit f3697528c55ba4e5df599180c424bf6322a50ee1: the step failed at both sizes, as "E-SF-SAME-PLACE 1280x801 pair: the hover said {"text":"id 12 @ (2600005.123, 1200005.988)","marker":false,"id":"12","refusal":false}, not "Several features are here."" and the same at 1600x900, and the edit was reverted; the same command was then green at both sizes.
async function stepSamePlace(page, ch, size, step) {
  await setSize(page, size);
  await openFile(page, ch, F.same, step, 33);
  const notes = [];
  for (const [name, place, ids] of [["pair", PAIR, ["11", "12"]], ["pile", PILE, null]]) {
    const label = `${step} ${name}`;
    const pt = await cameraAt(page, ch, place, 3);
    if (ids === null) {
      expectSeveral(await hoverAt(page, pt, label), label);
      notes.push(`${name}: ${JSON.stringify(SEVERAL)}`);
      continue;
    }
    const { hover, list } = await openListAt(page, pt, label);
    expectSeveral(hover, label);
    expect(list.header === "2 features found here" && list.name === LIST_NAME && list.choice === NAVIGATE_LINE, `${label}: the list says ${JSON.stringify([list.header, list.name, list.choice])}`);
    expectIds(list, ids, label);
    for (const want of ids) {
      if (want !== ids[0]) await openListAt(page, pt, `${label} again`);
      await page.locator(".pick-list-item", { hasText: new RegExp(`^id ${want}( @|$)`) }).click();
      const shown = await pollUntil(() => readTab(page), (t) => t.id === want, READ_TIMEOUT_MS);
      expect(shown.ok, `${label}: choosing id ${want} left the Feature tab at ${JSON.stringify(shown.last)}`);
      await expectNoList(page, `${label}: after choosing id ${want}`);
    }
    notes.push(`${name}: several, listed ${JSON.stringify(list.ids)}, each chosen and inspected`);
  }
  return notes.join("; ");
}

/** The crossing of rows 1 and 3 of line-l1 (the generator's lattice, positions with their fractions), and a point 3 px from each of the two lines, on neither, found from the lines' own geometry. */
function crossingPlace() {
  const at = (i, j, k) => [E_LO + i * 10 + (k + 1) * 0.123_456_789, N_LO + j * 10 + 1 - (k + 1) * 0.123_456_789];
  const [a, b, c, d] = [at(0, 3, 2), at(4, 5, 3), at(1, 7, 10), at(7, 1, 11)];
  const [r, s] = [[b[0] - a[0], b[1] - a[1]], [d[0] - c[0], d[1] - c[1]]];
  const t = ((c[0] - a[0]) * s[1] - (c[1] - a[1]) * s[0]) / (r[0] * s[1] - r[1] * s[0]);
  const cross = { x: a[0] + t * r[0], y: a[1] + t * r[1] };
  const unit = (v) => [v[0] / Math.hypot(...v), v[1] / Math.hypot(...v)];
  const [n1, n3] = [unit([-r[1], r[0]]), unit([-s[1], s[0]])];
  const px = 3; // both distances, in CSS px: v . n1 = v . n3 = px, v in px with y up
  const det = n1[0] * n3[1] - n1[1] * n3[0];
  const v = [(px * n3[1] - px * n1[1]) / det, (n1[0] * px - n3[0] * px) / det];
  expect(Math.abs(v[0] * n1[0] + v[1] * n1[1] - px) < 1e-9 && Math.abs(v[0] * n3[0] + v[1] * n3[1] - px) < 1e-9, "the offset is 3 px from both lines");
  return { cross, dx: v[0], dy: -v[1] };
}

// RECORDED MUTATION for "E-SF-CROSSING": `pickPassAt` drops the line open's picking radius. OBSERVED at commit 7523db8ae: the step failed as "E-SF-CROSSING 1280x801: no list opened within 5000ms of the click (the same at 1600x900)", and the edit was reverted.
async function stepCrossing(page, ch, size, step) {
  await setSize(page, size);
  await openFile(page, ch, F.line, step, 5);
  const { cross, dx, dy } = crossingPlace();
  const centre = await cameraAt(page, ch, cross, 2);
  const pt = { x: centre.x + dx, y: centre.y + dy };
  const { hover, list } = await openListAt(page, pt, step);
  expectSeveral(hover, step);
  expect(list.header === "2 features found here", `${step}: the list says ${JSON.stringify(list.header)}`);
  expectIds(list, ["1", "3"], step);
  return `pointer ${dx.toFixed(2)} px right and ${(-dy).toFixed(2)} px up of the crossing; listed ${JSON.stringify(list.ids)}`;
}

// RECORDED MUTATION for "E-SF-POLYGONS": `look` in `pickedHere.ts` counts objects and not ids (the seen-set is dropped). OBSERVED at commit 7523db8ae: the step failed as "E-SF-POLYGONS 1280x801: over the two-part feature the hover said {"text":"Several features are here.", ...}, not id 3 (the same at 1600x900)", and the edit was reverted.
async function stepPolygons(page, ch, size, step) {
  await setSize(page, size);
  await openFile(page, ch, F.polygons, step, 4);
  const { hover, list } = await openListAt(page, await cameraAt(page, ch, POLY_TWO, 3), `${step} two`);
  expectSeveral(hover, step);
  expect(list.header === "2 features found here", `${step}: the list says ${JSON.stringify(list.header)}`);
  expectIds(list, ["0", "1"], step);
  await page.keyboard.press("Escape");
  await expectNoList(page, `${step}: after Escape`);
  const pt = await cameraAt(page, ch, POLY_ONE, 3);
  const one = await hoverAt(page, pt, `${step} one`);
  expect(one !== null && one.id === "3", `${step}: over the two-part feature the hover said ${JSON.stringify(one)}, not id 3`);
  await clickHere(page);
  const shown = await pollUntil(() => readTab(page), (t) => t.id === "3", READ_TIMEOUT_MS);
  expect(shown.ok, `${step}: a click on the two-part feature left the Feature tab at ${JSON.stringify(shown.last)}`);
  expect((await readList(page)) === null, `${step}: a list opened over a single feature of two parts`);
  return `two overlapping polygons listed ${JSON.stringify(list.ids)}; the two-part feature is id 3, no list`;
}

// RECORDED MUTATION for "E-SF-COARSE": `answersBelowPickResolution` returns false, so every kind refuses by the average. OBSERVED at commit 7523db8ae: the step failed as "E-SF-COARSE 1280x801 points: no list opened within 5000ms of the click (the same at 1600x900)", and the edit was reverted.
async function stepCoarse(page, ch, size, step) {
  await setSize(page, size);
  const notes = [];
  await openFile(page, ch, F.same, step, 33);
  let label = `${step} points`;
  let first = await openListAt(page, await cameraAt(page, ch, PAIR, 0), label);
  expectSeveral(first.hover, label);
  expect(first.list.header === "2 features found here", `${label}: the list says ${JSON.stringify(first.list.header)}`);
  expectIds(first.list, ["11", "12"], label);
  notes.push(`points at 1 px per metre: several, listed ${JSON.stringify(first.list.ids)}`);
  await openFile(page, ch, F.line, step, 5);
  label = `${step} lines`;
  first = await openListAt(page, await cameraAt(page, ch, crossingPlace().cross, -4), label);
  expectSeveral(first.hover, label);
  expect(first.list.items.length >= 2 && /^\d+ features found here$/.test(first.list.header), `${label}: the list says ${JSON.stringify([first.list.header, first.list.items.length])}`);
  notes.push(`lines at 1/16 px per metre: several, listed ${JSON.stringify(first.list.ids)}`);
  await openFile(page, ch, F.polygons, step, 4);
  label = `${step} polygons`;
  const pt = await cameraAt(page, ch, POLY_TWO, -2);
  const refused = await hoverAt(page, pt, label);
  expect(refused !== null && refused.refusal && refused.text.includes(BELOW_RESOLUTION), `${label}: the hover said ${JSON.stringify(refused)}, not today's refusal`);
  await clickHere(page);
  const shown = await pollUntil(() => readTab(page), (t) => (t.lastClick ?? "").includes(BELOW_RESOLUTION), READ_TIMEOUT_MS);
  expect(shown.ok && (await readList(page)) === null, `${label}: the click left ${JSON.stringify(shown.last)}`);
  notes.push("polygons at 1/4 px per metre: today's refusal, no list");
  return notes.join("; ");
}

// RECORDED MUTATION for "E-SF-ALL-SAME": the same edit as E-SF-COARSE's (`answersBelowPickResolution` returns false). OBSERVED at commit 7523db8ae: the step failed as "E-SF-ALL-SAME 1280x801 at the fit view: no list opened within 5000ms of the click (the same at 1600x900)", and the edit was reverted.
async function stepAllSame(page, ch, size, step) {
  await setSize(page, size);
  await openFile(page, ch, F.allSame, step, 3);
  const center = async () => {
    const rect = await canvasRect(page);
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  };
  // The place lies within one pixel of the canvas centre; a wheel about the pointer magnifies that offset, so the pointer is aimed at the pixel where the readout reads.
  const aim = async () => {
    const c = await center();
    const offsets = [[0, 0]];
    for (let r = 1; r <= 5; r += 1) for (let dx = -r; dx <= r; dx += 1) for (let dy = -r; dy <= r; dy += 1) if (Math.max(Math.abs(dx), Math.abs(dy)) === r) offsets.push([dx * 3, dy * 3]);
    for (const [dx, dy] of offsets) {
      await page.mouse.move(c.x + dx, c.y + dy);
      const got = await pollUntil(() => readReadout(page), (r) => r !== null && !r.marker, 500, 100);
      if (got.ok) return { x: c.x + dx, y: c.y + dy };
    }
    return c;
  };
  const listed = async (what) => {
    const { hover, list } = await openListAt(page, await aim(), `${step} ${what}`);
    expectSeveral(hover, `${step} ${what}`);
    expect(list.header === "3 features found here", `${step} ${what}: the list says ${JSON.stringify(list.header)}`);
    expectIds(list, ["0", "1", "2"], `${step} ${what}`);
    const zoomText = await page.evaluate(() => (document.body.innerText.match(/zoom in[^.\n]*/gi) ?? []).join(" | "));
    expect(zoomText === "", `${step} ${what}: the page says ${JSON.stringify(zoomText)}`);
    await page.keyboard.press("Escape");
    await expectNoList(page, `${step} ${what}`);
  };
  await listed("at the fit view");
  for (const [what, delta, notches] of [["zoomed in", -NOTCH, 4], ["zoomed out", NOTCH, 10]]) {
    for (let i = 0; i < notches; i += 1) {
      const mark = ch.renderTrace().length;
      await doWheel(page, await center(), delta);
      await waitForSettle(() => ch.renderTrace(), { quietMs: 1000, timeoutMs: 15_000 });
      expect(hasFreshRenderTraceMotion(ch.renderTrace(), mark), `${step} ${what}: notch ${i + 1} moved no camera`);
    }
    await listed(what);
  }
  return "three points at one place listed at the fit view, after 4 notches in and after 10 out; no text says to zoom in";
}

// RECORDED MUTATION for "E-SF-MORE": `clickAnswer` in `pickedHere.ts` sets `complete` to true where the pick did not end. OBSERVED at commit 7523db8ae: the step failed as "E-SF-MORE 1280x801: the header says "20 features found here" (the same at 1600x900)", and the edit was reverted.
async function stepMore(page, ch, size, step) {
  await setSize(page, size);
  await openFile(page, ch, F.same, step, 33);
  const above = await openListAt(page, await cameraAt(page, ch, PILE, 3), `${step} above`);
  expectSeveral(above.hover, step);
  const { list } = above;
  expect(list.items.length === 20 && new Set(list.ids).size === 20, `${step}: the list holds ${list.items.length} buttons, ${new Set(list.ids).size} distinct`);
  expect(list.header === MORE && !/\d/.test(list.header), `${step}: the header says ${JSON.stringify(list.header)}`);
  const last = list.ids.at(-1);
  await page.locator(".pick-list-item").last().click();
  const shown = await pollUntil(() => readTab(page), (t) => t.id === last, READ_TIMEOUT_MS);
  expect(shown.ok, `${step}: choosing the last of the 20 (id ${last}) left the Feature tab at ${JSON.stringify(shown.last)}`);
  await expectNoList(page, `${step}: after the choice`);
  const pt = await cameraAt(page, ch, PILE, 0);
  expectSeveral(await hoverAt(page, pt, `${step} below`), `${step} below`);
  await clickHere(page);
  const refused = await pollUntil(() => readTab(page), (t) => t.lastClick === TOO_MANY, READ_TIMEOUT_MS);
  expect(refused.ok && (await readList(page)) === null, `${step}: below the rule the click left ${JSON.stringify(refused.last)}`);
  return `above the rule 20 listed with "more", no number, id ${last} inspected; below it refused`;
}

// RECORDED MUTATION for "E-SF-WHEEL": `pointer-events: none` on `.pick-list` in `styles.css`. OBSERVED at commit 7523db8ae: the step failed as "E-SF-WHEEL 1280x801: a wheel over the list moved the camera; 1600x900 the same; 1280x600: a wheel over the list left its scroll position at undefined (was 0)", and the edit was reverted.
async function stepWheel(page, ch, size, step) {
  await setSize(page, size);
  await openFile(page, ch, F.same, step, 33);
  const { list } = await openListAt(page, await cameraAt(page, ch, PILE, 3), step);
  expect(list.items.length === 20, `${step}: the list holds ${list.items.length} buttons, expected 20`);
  const low = size.width === WHEEL_LOW_SIZE.width && size.height === WHEEL_LOW_SIZE.height;
  const overflow = list.scrollHeight > list.clientHeight;
  if (low) expect(overflow, `${step}: the list of 20 does not scroll at ${size.width} x ${size.height} (scroll height ${list.scrollHeight}, client height ${list.clientHeight})`);
  else expect(!overflow, `${step}: the list of 20 has something to scroll at ${size.width} x ${size.height} (scroll height ${list.scrollHeight}, client height ${list.clientHeight}), so the step's claim for a list with nothing to scroll does not apply`);
  await waitForSettle(() => ch.renderTrace(), { quietMs: 1500, timeoutMs: 30_000 });
  const before = await pageState(page);
  const mark = ch.renderTrace().length;
  await page.mouse.move((list.rect.left + list.rect.right) / 2, (list.rect.top + list.rect.bottom) / 2);
  for (let i = 0; i < 3; i += 1) await page.mouse.wheel(0, NOTCH);
  let scrolledTo = list.scrollTop;
  if (low) {
    const scrolled = await pollUntil(() => readList(page), (l) => l !== null && l.scrollTop > list.scrollTop, READ_TIMEOUT_MS);
    expect(scrolled.ok, `${step}: a wheel over the list left its scroll position at ${scrolled.last?.scrollTop} (was ${list.scrollTop})`);
    scrolledTo = scrolled.last.scrollTop;
  }
  await waitForSettle(() => ch.renderTrace(), { quietMs: 1500, timeoutMs: 30_000 });
  expect(!hasFreshRenderTraceMotion(ch.renderTrace(), mark), `${step}: a wheel over the list moved the camera`);
  const after = await pageState(page);
  expect(after === before, `${step}: a wheel over the list changed the page: ${before} became ${after}`);
  if (low) return `the list scrolled from ${list.scrollTop} to ${scrolledTo} of ${list.scrollHeight - list.clientHeight}; the camera, the scale bar and every control stood`;
  return `the list of 20 has nothing to scroll (scroll height ${list.scrollHeight}, client height ${list.clientHeight}); a wheel over it left the camera, the scale bar and every control as they were`;
}

// RECORDED MUTATION for "E-SF-STILL": `openList` calls `fitToExtent` on the resident extent. OBSERVED at commit 7523db8ae: the step failed as "E-SF-STILL 1280x801 the middle: no list opened within 5000ms of the click (the same at 1600x900)", and the edit was reverted.
async function stepStill(page, ch, size, step) {
  await setSize(page, size);
  await openFile(page, ch, F.same, step, 33);
  const rect = await canvasRect(page);
  const notes = [];
  for (const [where, dx, dy] of [["the middle", 0, 0], ["the lower right corner", rect.width / 2 - 12, rect.height / 2 - 12]]) {
    const label = `${step} ${where}`;
    const pt = await cameraAt(page, ch, PILE, 3, { dx, dy });
    const before = await pageState(page);
    const mark = ch.renderTrace().length;
    const { list } = await openListAt(page, pt, label);
    const map = await canvasRect(page);
    expect(list.rect.left >= map.left && list.rect.top >= map.top && list.rect.right <= map.left + map.width && list.rect.bottom <= map.top + map.height, `${label}: the list ${JSON.stringify(list.rect)} does not lie whole inside the map ${JSON.stringify(map)}`);
    expect(!hasFreshRenderTraceMotion(ch.renderTrace(), mark), `${label}: opening the list moved the camera`);
    const after = await pageState(page);
    expect(after === before, `${label}: opening the list changed the page: ${before} became ${after}`);
    await page.keyboard.press("Escape");
    await expectNoList(page, label);
    notes.push(`${where}: nothing moved, the list lies inside the map`);
  }
  return notes.join("; ");
}

// RECORDED MUTATION for "E-SF-CLOSE": the `closeList()` call is removed from `onViewStateChange`. OBSERVED at commit 7523db8ae: the step failed as "E-SF-CLOSE 1280x801 after a wheel notch on the map beside the list, with no press: the list still stands after 5000ms (the same at 1600x900)", and the edit was reverted.
async function stepClose(page, ch, size, step) {
  await setSize(page, size);
  await openFile(page, ch, F.same, step, 33);
  const rect = await canvasRect(page);
  const empty = { x: rect.left + 30, y: rect.top + 30 }; // nothing lies near the top left corner at this zoom
  const open = async (what) => (await openListAt(page, await cameraAt(page, ch, PILE, 3), `${step} ${what}`)).list;
  const closed = async (what) => expectNoList(page, `${step} after ${what}`);
  await open("Escape");
  await page.keyboard.press("Escape");
  await closed("Escape");
  await open("a press elsewhere");
  await page.mouse.click(empty.x, empty.y);
  await closed("a press elsewhere");
  const list = await open("a wheel notch");
  await doWheel(page, { x: list.rect.left - 120, y: list.rect.top }, -NOTCH);
  await closed("a wheel notch on the map beside the list, with no press");
  // After a gesture the hook `e2eSetViewState` is not applied again: deck ignores an initial view that equals the last one it was given. The file is opened again so that the next pick starts from the app's own first view.
  await openFile(page, ch, F.same, `${step} after the wheel`, 33);
  await open("a pan");
  await page.mouse.move(empty.x, empty.y);
  await page.mouse.down();
  await page.mouse.move(empty.x + 60, empty.y + 20, { steps: 8 });
  await page.mouse.up();
  await closed("a pan");
  await openFile(page, ch, F.same, `${step} after the pan`, 33);
  await open("a filter");
  const applied = await page.evaluate(() => window.__SPATIAL_E2E__.queryWithFilter("id >= 0"));
  expect(applied.kind === "applied", `${step}: queryWithFilter returned ${JSON.stringify(applied)}`);
  await closed("an applied filter");
  await waitForSettle(() => ch.renderTrace(), { quietMs: 2000, timeoutMs: 45_000 });
  await open("another open");
  const again = await page.evaluate((p) => window.__SPATIAL_E2E__.openPath(p), join(FIXTURES, F.same));
  expect(again.kind === "admitted", `${step}: the second open returned ${JSON.stringify(again)}`);
  await closed("another open");
  return "no list after Escape, a press elsewhere, a wheel notch beside the list, a pan, an applied filter and another open";
}

// The click's answer in the status bar (`governance/forms/frontends/A-CLICK-IN-NAVIGATE-ANSWERS-WHERE-THE-USER-LOOKS-PREREGISTRATION.md` section 4.3): E-CA-CLOSED, E-CA-TAB and E-CA-OPEN, each at the two sizes on
// `polygons-overlap.parquet`. The layout stands from step to step and the open selects the Feature tab, so each step reads the Inspector's state, sets its case's, and puts back what it found, also after a failure.
const CA_STEP_MS = 60_000; // the step's own timer: this suite has none for a step
const CA_TEXT = { nothing: "Last click: no drawn feature was found there.", several: "Last click: several features there.", below: "Last click: nothing was picked. At that zoom the features the map holds were, on average, too small on the screen. Zooming in helps." };
const readInspector = (page) => page.evaluate(() => ({ open: !document.getElementById("region-inspector").hidden, tab: document.querySelector('#region-inspector [role="tab"][aria-selected="true"]')?.id.replace("inspector-tab-", "") ?? null }));
async function setInspector(page, want) {
  const have = await readInspector(page);
  if (have.tab !== want.tab && want.tab !== null) await page.evaluate((t) => document.getElementById(`inspector-tab-${t}`)?.click(), want.tab);
  if (have.open !== want.open) await page.keyboard.press("Control+i");
  const got = await pollUntil(() => readInspector(page), (s) => s.open === want.open && (want.tab === null || s.tab === want.tab), READ_TIMEOUT_MS);
  expect(got.ok, `the Inspector did not reach ${JSON.stringify(want)} (last ${JSON.stringify(got.last)})`);
}
async function caStep(page, step, body) {
  let timer;
  const budget = new Promise((_, reject) => { timer = setTimeout(() => reject(new Error(`${step}: more than ${CA_STEP_MS} ms`)), CA_STEP_MS); });
  const found = await readInspector(page);
  const work = (async () => { try { return await body(); } finally { await setInspector(page, found).catch(() => {}); } })();
  try { return await Promise.race([work, budget]); } catch (e) { await work.catch(() => {}); throw e; } finally { clearTimeout(timer); }
}
const readBar = (page) => page.evaluate(() => {
  const rect = (e) => { if (!e) return null; const b = e.getBoundingClientRect(); return { left: b.left, top: b.top, right: b.right, bottom: b.bottom, width: b.width, height: b.height }; };
  const bar = document.querySelector(".status-bar"), group = bar.querySelector(".click-answer-group"), answer = bar.querySelector(".click-answer"), button = bar.querySelector(".click-answer-button");
  return { bar: rect(bar), group: rect(group), last: bar.lastElementChild === group, answer: answer?.textContent ?? null, answerRect: rect(answer), buttonRect: rect(button), scale: document.querySelector(".status-scale")?.textContent ?? null,
    items: [...bar.children].filter((c) => c !== group).map((c) => ({ key: String(c.className || c.tagName), rect: rect(c) })), inspector: { open: !document.getElementById("region-inspector").hidden, tab: document.querySelector('#region-inspector [role="tab"][aria-selected="true"]')?.id ?? null } };
});
const whole = (r, bar) => r !== null && r.left >= bar.left - 0.5 && r.right <= bar.right + 0.5 && r.top >= bar.top - 0.5 && r.bottom <= bar.bottom + 0.5;
const box = (r) => (r === null ? "none" : `[${r.left.toFixed(1)},${r.top.toFixed(1)},${r.right.toFixed(1)},${r.bottom.toFixed(1)}]`);
/** One click of a case: the bar read before, the click, then the answer, its rectangles, the status items, the Inspector, the canvas, the scale and the camera. Returns the note. */
async function clickAndCheck(page, ch, label, want, inspector) {
  const before = await readBar(page), canvas = await canvasRect(page), mark = ch.renderTrace().length;
  await clickHere(page);
  const got = await pollUntil(() => readBar(page), (b) => b.answer === want.text, READ_TIMEOUT_MS);
  expect(got.ok, `${label}: the bar's answer reads ${JSON.stringify(got.last?.answer)}, not ${JSON.stringify(want.text)}`);
  const after = got.last;
  expect(after.last && whole(after.answerRect, after.bar), `${label}: the answer ${box(after.answerRect)} is not whole inside the bar ${box(after.bar)} as its last child`);
  expect(want.button ? whole(after.buttonRect, after.bar) : after.buttonRect === null, `${label}: the button ${box(after.buttonRect)} against the bar ${box(after.bar)}, button expected ${want.button}`);
  for (const item of before.items) {
    if (item.rect.width === 0 || !whole(item.rect, before.bar)) continue;
    const now = after.items.find((i) => i.key === item.key);
    expect(now !== undefined && whole(now.rect, after.bar), `${label}: the status item ${item.key} was whole in the bar and is ${now ? box(now.rect) : "gone"} after the click (bar ${box(after.bar)})`);
  }
  expect(after.inspector.open === inspector.open && after.inspector.tab === `inspector-tab-${inspector.tab}` && after.scale === before.scale, `${label}: the Inspector ${JSON.stringify(after.inspector)} or the scale ${JSON.stringify(after.scale)} changed (scale was ${JSON.stringify(before.scale)})`);
  await waitForSettle(() => ch.renderTrace(), { quietMs: 1500, timeoutMs: 30_000 });
  const canvasAfter = await canvasRect(page);
  expect(JSON.stringify(canvasAfter) === JSON.stringify(canvas) && !hasFreshRenderTraceMotion(ch.renderTrace(), mark), `${label}: the canvas ${JSON.stringify(canvas)} became ${JSON.stringify(canvasAfter)}, or the camera moved`);
  return `${label}: ${JSON.stringify(want.text.slice(0, 40))} answer ${box(after.answerRect)} button ${box(after.buttonRect)} bar ${box(after.bar)}`;
}
const oneFeature = async (page, ch, label) => {
  const pt = await cameraAt(page, ch, POLY_ONE, 3);
  const hover = await hoverAt(page, pt, label);
  expect(hover !== null && hover.id === "3", `${label}: the hover said ${JSON.stringify(hover)}, not id 3`);
  return pt;
};
// RECORDED MUTATIONS for "E-CA-CLOSED", each applied alone. OBSERVED AT 8f9ab892f, each FAILED at both sizes and was reverted after observing. (M5) `--status-h` is 72 px while an answer stands: "E-CA-CLOSED 1280x801 one: the canvas {"left":266,"top":40,"width":1014,"height":713} became {"left":266,"top":40,"width":1014,"height":689}, or the camera moved". (M9) `.click-answer { margin-top: 48px; }` in `styles.css`: "E-CA-CLOSED 1280x801 one: the answer [12.0,825.0,92.3,842.0] is not whole inside the bar [0.0,753.0,1280.0,801.0] as its last child". (M6) the `clickAnswer` prop is `null`: "E-CA-CLOSED 1280x801 one: the bar's answer reads "", not "Last click: id 3."".
async function stepCaClosed(page, ch, size, step) {
  return caStep(page, step, async () => {
    await setSize(page, size);
    await openFile(page, ch, F.polygons, step, 4);
    await setInspector(page, { open: false, tab: "layer" });
    await waitBuffer(page, step);
    const closed = { open: false, tab: "layer" }, notes = [];
    await oneFeature(page, ch, `${step} one`);
    notes.push(await clickAndCheck(page, ch, `${step} one`, { text: "Last click: id 3.", button: true }, closed));
    const again = await pollUntil(() => readReadout(page), (r) => r !== null && r.id === "3", READ_TIMEOUT_MS);
    expect(again.ok, `${step}: after the click the hover at the same pixel said ${JSON.stringify(again.last)}, not id 3`);
    const empty = await cameraAt(page, ch, { x: E_LO - 10, y: N_LO + 5 }, 3);
    await page.mouse.move(empty.x, empty.y);
    await sleep(600);
    notes.push(await clickAndCheck(page, ch, `${step} nothing`, { text: CA_TEXT.nothing, button: false }, closed));
    expectSeveral(await hoverAt(page, await cameraAt(page, ch, POLY_TWO, 3), `${step} several`), `${step} several`);
    notes.push(await clickAndCheck(page, ch, `${step} several`, { text: CA_TEXT.several, button: false }, closed));
    await page.keyboard.press("Escape");
    await expectNoList(page, `${step} after Escape`);
    const refused = await hoverAt(page, await cameraAt(page, ch, POLY_TWO, -2), `${step} refusal`);
    expect(refused !== null && refused.refusal, `${step}: the hover said ${JSON.stringify(refused)}, not the refusal`);
    notes.push(await clickAndCheck(page, ch, `${step} refusal`, { text: CA_TEXT.below, button: false }, closed));
    return notes.join("; ");
  });
}
// RECORDED MUTATIONS for "E-CA-TAB", each applied alone. OBSERVED AT 8f9ab892f, each FAILED at both sizes and was reverted after observing. (M5) `--status-h` 72 px: "E-CA-TAB 1280x801 one: the canvas {"left":266,"top":40,"width":668,"height":713} became {"left":266,"top":40,"width":668,"height":689}, or the camera moved". (M9) the margin on `.click-answer`: "E-CA-TAB 1280x801 one: the answer [12.0,825.0,92.3,842.0] is not whole inside the bar [0.0,753.0,1280.0,801.0] as its last child". (M10) an inspect effect clicks the Feature tab: "E-CA-TAB 1280x801 one: the bar's answer reads "", not "Last click: id 3."". (M6) the `clickAnswer` prop is `null`: the same message.
async function stepCaTab(page, ch, size, step) {
  return caStep(page, step, async () => {
    await setSize(page, size);
    await openFile(page, ch, F.polygons, step, 4);
    await setInspector(page, { open: true, tab: "style" });
    await waitBuffer(page, step);
    await oneFeature(page, ch, `${step} one`);
    return clickAndCheck(page, ch, `${step} one`, { text: "Last click: id 3.", button: true }, { open: true, tab: "style" });
  });
}
// RECORDED MUTATIONS for "E-CA-OPEN", each applied alone. OBSERVED AT 8f9ab892f, each FAILED at both sizes and was reverted after observing. (M3) the focus effect removed: "E-CA-OPEN 1280x801: after Enter the page shows {"open":true,"tab":"inspector-tab-feature","focus":"","id":"3","answer":"","button":false,"scale":"10 m (CRS)"} (scale was "10 m (CRS)")". (M11) the reveal does not open a closed Inspector: the same step, with "open":false and the answer and button still standing. (M13) `featureShown` is `false`: the same step, with "open":true and the answer and button still standing. (M6) the `clickAnswer` prop is `null`: "E-CA-OPEN 1280x801: the bar's answer reads "", with button none".
async function stepCaOpen(page, ch, size, step) {
  return caStep(page, step, async () => {
    await setSize(page, size);
    await openFile(page, ch, F.polygons, step, 4);
    await setInspector(page, { open: false, tab: "layer" });
    await waitBuffer(page, step);
    const pt = await oneFeature(page, ch, `${step} one`);
    await clickHere(page);
    const shown = await pollUntil(() => readBar(page), (b) => b.answer === "Last click: id 3." && b.buttonRect !== null, READ_TIMEOUT_MS);
    expect(shown.ok, `${step}: the bar's answer reads ${JSON.stringify(shown.last?.answer)}, with button ${box(shown.last?.buttonRect ?? null)}`);
    const before = { canvas: await canvasRect(page), scale: shown.last.scale };
    expect(await page.evaluate(() => { const b = document.querySelector(".click-answer-button"); b.focus(); return document.activeElement === b; }), `${step}: the button did not take the focus`);
    await page.keyboard.press("Enter");
    const opened = await pollUntil(() => page.evaluate(() => ({ open: !document.getElementById("region-inspector").hidden, tab: document.querySelector('#region-inspector [role="tab"][aria-selected="true"]')?.id ?? null, focus: document.activeElement?.id ?? null, id: /^id (\d+)/.exec(document.querySelector(".feature-id")?.textContent ?? "")?.[1] ?? null, answer: document.querySelector(".click-answer")?.textContent ?? null, button: document.querySelector(".click-answer-button") !== null, scale: document.querySelector(".status-scale")?.textContent ?? null })),
      (s) => s.open && s.tab === "inspector-tab-feature", READ_TIMEOUT_MS);
    const s = opened.last;
    expect(opened.ok && s.focus === "inspector-tab-feature" && s.id === "3" && s.answer === "" && !s.button && s.scale === before.scale, `${step}: after Enter the page shows ${JSON.stringify(s)} (scale was ${JSON.stringify(before.scale)})`);
    await waitForSettle(() => ch.renderTrace(), { quietMs: 1500, timeoutMs: 30_000 });
    await page.mouse.move(pt.x, pt.y);
    const hoverAfter = await pollUntil(() => readReadout(page), (r) => r !== null, 1500);
    return `Enter on the button: Inspector open, Feature tab selected and focused, id 3, answer and button gone; recorded, not asserted: canvas width ${before.canvas.width} before, ${(await canvasRect(page)).width} after; the hover at the old pixel then reads ${JSON.stringify(hoverAfter.last?.text ?? null)}`;
  });
}

// RECORDED MUTATION for "E-SF-MOVE": `standingAfterMove` (pickResolution.ts) returns the standing answer without the marker (`return standing;` for a kept answer). OBSERVED at commit c30dc1831c5cdc8d189f9dfe415a780ec75e1e76: the step failed at both sizes as "E-SF-MOVE 1280x801: before the first bare state the page showed something other than id 3 with the marker, or no marked state at all (states [{"t":12124.8,"state":null}])" (1600x900 the same), and the edit was reverted.
/** The page records the readout itself, each state it shows, with the time of each pointer move, so that what stands between two moves is read from the page and not inferred from a poll. */
const installReadoutRecorder = (page) =>
  page.evaluate(() => {
    const states = [];
    const moves = [];
    const read = () => {
      const el = document.querySelector(".hover-readout");
      return el === null ? null : { text: el.textContent ?? "", marker: el.querySelector(".hover-readout-confirming-marker") !== null, refusal: el.classList.contains("hover-readout-below-resolution") };
    };
    let last = JSON.stringify(read());
    const note = () => {
      const now = read();
      const key = JSON.stringify(now);
      if (key === last) return;
      last = key;
      states.push({ t: performance.now(), state: now });
    };
    const observer = new MutationObserver(note);
    observer.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true });
    const onMove = () => moves.push(performance.now());
    window.addEventListener("pointermove", onMove, { capture: true, passive: true });
    window.__sfReadoutRecorder = { states, moves, stop: () => { observer.disconnect(); window.removeEventListener("pointermove", onMove, true); } };
  });
const stopReadoutRecorder = (page) =>
  page.evaluate(() => {
    const r = window.__sfReadoutRecorder;
    r.stop();
    return { states: r.states, moves: r.moves };
  });

async function stepMove(page, ch, size, step) {
  await setSize(page, size);
  await openFile(page, ch, F.polygons, step, 4);
  // Zoom 4: the two-part feature (row 3, 16 m by 10 m) is 256 by 160 px, centred on the pixel the camera puts under the pointer.
  const pt = await cameraAt(page, ch, POLY_ONE, 4);
  const rest = await hoverAt(page, pt, `${step} rest`);
  expect(rest !== null && rest.id === "3" && !rest.marker, `${step}: at rest over the feature the readout said ${JSON.stringify(rest)}, not a bare id 3`);
  await installReadoutRecorder(page);
  const MOVES = 8;
  try {
    // Eight moves of 3 px across the feature, one after the other with nothing between them, each nearer in time than the settle's 120 ms to the one before.
    for (let i = 1; i <= MOVES; i += 1) await page.mouse.move(pt.x + 3 * i, pt.y);
  } catch (e) {
    await stopReadoutRecorder(page).catch(() => {});
    throw e;
  }
  const bare = await pollUntil(() => readReadout(page), (r) => r !== null && !r.marker && r.id === "3", READ_TIMEOUT_MS);
  // Off the feature: 100 px below its centre lies 20 px beyond its lower edge.
  await page.mouse.move(pt.x + 3 * MOVES, pt.y + 100);
  const gone = await pollUntil(() => readReadout(page), (r) => r === null, READ_TIMEOUT_MS);
  const { states, moves } = await stopReadoutRecorder(page);
  expect(bare.ok, `${step}: after the moves stopped the readout did not come back to a bare id 3 within ${READ_TIMEOUT_MS}ms (last ${JSON.stringify(bare.last)})`);
  expect(moves.length >= MOVES + 1, `${step}: the page saw ${moves.length} pointer moves, expected at least ${MOVES + 1}`);
  const gaps = moves.slice(1, MOVES).map((t, i) => t - moves[i]);
  expect(Math.max(...gaps) < 100, `${step}: the harness's moves lay ${Math.max(...gaps).toFixed(0)} ms apart, not nearer than the settle's 120 ms (a harness fault, not a product one)`);
  const first = moves[0];
  const last = moves[MOVES - 1];
  const idOf = (st) => /^id (\d+)/.exec(st.text)?.[1] ?? null;
  // What the page showed from the first move on, in order: the id with the marker, once or more, then a bare id 3 that came after the last move, then nothing. deck reports a hover once a frame, so the first state may come after the last move; none may be bare before it.
  const seen = states.filter((st) => st.t >= first);
  const firstBare = seen.findIndex((st) => st.state !== null && !st.state.marker);
  const marked = firstBare < 0 ? seen : seen.slice(0, firstBare);
  expect(marked.length >= 1 && marked.every((st) => st.state !== null && st.state.marker && idOf(st.state) === "3"), `${step}: before the first bare state the page showed something other than id 3 with the marker, or no marked state at all (states ${JSON.stringify(seen)})`);
  expect(firstBare >= 0 && seen[firstBare].t > last && idOf(seen[firstBare].state) === "3", `${step}: the bare id 3 did not come after the last move (states ${JSON.stringify(seen)}; last move at ${last})`);
  expect(seen.at(-1).state === null, `${step}: the last state the page showed was not nothing (states ${JSON.stringify(seen)})`);
  expect(gone.ok, `${step}: the readout still stood ${READ_TIMEOUT_MS}ms after the pointer moved off the feature (last ${JSON.stringify(gone.last)})`);
  return `${MOVES} moves of 3 px, each nearer than the settle to the one before: id 3 with the marker between them, no other state; a bare id 3 once they stopped; nothing once the pointer was 20 px beyond the feature`;
}

// RECORDED MUTATION for "E-SF-DRAWN": the layer filter lets every layer through (the development hook's "every-layer" left on). OBSERVED at commit c30dc1831c5cdc8d189f9dfe415a780ec75e1e76, two forms, each apart: (1) `return true;` at the head of the layer filter: the step failed as "E-SF-DRAWN 1280x801 pile of 2: a look with the filter drew every layer it asked about" with every look at asked 0 and drawn 0, because the counters were skipped too; (2) `draws = place === null || layerMayDrawAt(layer.id, place) || true;`, the counters kept: the same failure with looks of "asked":212,"drawn":212 and "asked":424,"drawn":424 (212 batches), and each edit was reverted.
async function stepDrawn(page, ch, size, step) {
  await setSize(page, size);
  const file = COST_FILES[0];
  await openFile(page, ch, file.name, step, null, 180_000);
  const hook = (command) => page.evaluate((c) => window.__SPATIAL_E2E__.severalFeaturesCost(c), command);
  const view = await setWholeView(page, ch, file, null);
  const rows = await waitRowsHeld(page, file.rows);
  expect(rows.ok, `${step}: the app holds ${rows.last?.totalResidentFeatures} of ${file.rows} rows after ${ROWS_TIMEOUT_MS / 1000} s; nothing was compared`);
  await hook("filtered");
  const batches = (await hook("read")).batches;
  expect(batches <= 255, `${step}: the app holds ${batches} batches, more than the 255 that deck tells apart in one pass; the comparison is not made`);
  const grid = gridOf(file);
  const notes = [];
  for (const [name, at, hoverWant, clickWant] of [
    ["pile of 2", costSite(1), "several", "list 2"],
    ["centre of the grid", gridCentre(grid), "several", "too-many"],
  ]) {
    const label = `${step} ${name}`;
    const pt = view.project(at);
    const taken = {};
    for (const mode of ["filtered", "every-layer"]) {
      await hook(mode);
      await hook("on");
      await resetClick(page, view.rect);
      taken[mode] = await answerAt(page, pt, `${label} ${mode}`);
      taken[`${mode}Looks`] = (await hook("read")).looks;
    }
    await hook("filtered");
    await hook("off");
    const f = taken.filtered;
    const e = taken["every-layer"];
    expect(f.hover === hoverWant && f.click === clickWant, `${label}: the answer with the filter was hover ${JSON.stringify(f.hover)}, click ${JSON.stringify(f.click)}; declared ${hoverWant} and ${clickWant}`);
    expect(JSON.stringify(f) === JSON.stringify(e), `${label}: the answer with the filter ${JSON.stringify(f)} differs from the answer with every layer drawn ${JSON.stringify(e)}`);
    const fl = taken.filteredLooks;
    const el = taken["every-layerLooks"];
    expect(fl.length >= 1 && el.length >= 1, `${label}: no look was recorded (with the filter ${fl.length}, with every layer ${el.length})`);
    expect(fl.every((l) => l.passes >= 1 && l.drawn < l.asked), `${label}: a look with the filter drew every layer it asked about (${JSON.stringify(fl)}, ${batches} batches)`);
    expect(el.every((l) => l.asked > 0 && l.drawn === l.asked), `${label}: with every layer let through a look still left layers out (${JSON.stringify(el)}, ${batches} batches)`);
    notes.push(`${name}: ${f.hover} and ${f.click}, the same with every layer drawn; with the filter ${fl.map((l) => `${l.drawn} of ${l.asked}`).join(", ")} layers drawn, with every layer ${el.map((l) => `${l.drawn} of ${l.asked}`).join(", ")}`);
  }
  return `${batches} batches held, every row held; ${notes.join("; ")}`;
}

const STEPS = [
  ["E-SF-SAME-PLACE", stepSamePlace],
  ["E-SF-CROSSING", stepCrossing],
  ["E-SF-POLYGONS", stepPolygons],
  ["E-SF-COARSE", stepCoarse],
  ["E-SF-ALL-SAME", stepAllSame],
  ["E-SF-MORE", stepMore],
  ["E-SF-WHEEL", stepWheel, [...SIZES, WHEEL_LOW_SIZE]],
  ["E-SF-STILL", stepStill],
  ["E-SF-CLOSE", stepClose],
  ["E-CA-CLOSED", stepCaClosed],
  ["E-CA-TAB", stepCaTab],
  ["E-CA-OPEN", stepCaOpen],
  ["E-SF-MOVE", stepMove],
  ["E-SF-DRAWN", stepDrawn, [SIZES[0]]],
];

// --- The hover's cost (form section 6, Amendment 3 part F): the cost files' places, as the generator lays them out. ---
const REFRESH_MS = 1000 / 60; // the refresh the form's figures are declared against (three refreshes at 60 Hz are 50 ms)
const ROWS_TIMEOUT_MS = 120_000;
const WAIT_ONE_MS = 30_000; // one rest or one click: a slow answer is recorded and not lost
const CLICK_WINDOW_MS = 1_000; // harness bound, not a measurement: holds the renderer's click (about 300 ms after the release) and its answer
const PATH_MOVES = 200;
const COST_PILES = [1, 2, 5, 20, 25];
const costSite = (k) => ({ x: E_LO + 500 + 1000 * k, y: N_LO - 600 });
const COST_FILES = [
  { name: "points-cost-1m.parquet", kind: "point", rows: 1_000_000 },
  { name: "lines-cost-100k.parquet", kind: "line", rows: 100_000 },
  { name: "polygons-cost-100k.parquet", kind: "polygon", rows: 100_000 },
];
/** The grid of a cost file as the generator writes it (`write_cost_file`): side squared holds the rows that are not piles or features of several parts; the cell is 9,000 m over the side. */
function gridOf(file) {
  const sites = COST_PILES.reduce((a, b) => a + b, 0) + (file.kind === "point" ? 0 : 2);
  const side = Math.ceil(Math.sqrt(file.rows - sites));
  return { side, cell: 9000 / side };
}
const gridCentre = (grid) => ({ x: E_LO + ((grid.side - 1) / 2) * grid.cell, y: N_LO + ((grid.side - 1) / 2) * grid.cell });
// The file's extent, about 9 km by 9.6 km: the grid, and the strip of piles 600 m south of it.
const WHOLE = { width: 9000, height: 9600, centre: { x: E_LO + 4500, y: N_LO + 4200 } };

const quantile = (xs, q) => [...xs].sort((a, b) => a - b)[Math.max(0, Math.ceil(q * xs.length) - 1)];
const figures = (xs) => (xs.length === 0 ? "none" : `p50 ${quantile(xs, 0.5).toFixed(3)} p95 ${quantile(xs, 0.95).toFixed(3)} max ${Math.max(...xs).toFixed(3)} ms (n ${xs.length})`);

/** The frame recorder the harness installs: `requestAnimationFrame` stamps, on the page's own clock (`performance.now()`, the clock the development hook's looks use). The app has no line for it. */
const installFrameRecorder = (page) =>
  page.evaluate(() => {
    if (window.__sfFrames) return;
    const frames = [];
    window.__sfFrames = frames;
    const tick = (t) => {
      frames.push(t);
      if (frames.length > 60_000) frames.splice(0, 30_000);
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
const pageNow = (page) => page.evaluate(() => performance.now());
const oneFrame = (page) => page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => resolve())));
/** The gaps between two frames of which the first is not after `t1` and the second is not before `t0`: the gaps that overlap the window. */
const frameGaps = (page, t0, t1) =>
  page.evaluate(
    ([a, b]) => {
      const f = window.__sfFrames ?? [];
      const out = [];
      for (let i = 0; i + 1 < f.length; i += 1) if (f[i + 1] >= a && f[i] <= b) out.push(f[i + 1] - f[i]);
      return out;
    },
    [t0, t1]
  );

/** 60 idle frames; the run stops if their p95 is over two refreshes (a covered window, say). */
async function idleCheck(page, label) {
  const gaps = await Promise.race([
    page.evaluate(
      () =>
        new Promise((resolve) => {
          const stamps = [];
          const tick = (t) => {
            stamps.push(t);
            if (stamps.length < 61) requestAnimationFrame(tick);
            else resolve(stamps.slice(1).map((x, i) => x - stamps[i]));
          };
          requestAnimationFrame(tick);
        })
    ),
    sleep(30_000).then(() => null),
  ]);
  expect(gaps !== null, `${label}: 60 idle frames were not drawn within 30 s; the run stops`);
  const p95 = quantile(gaps, 0.95);
  console.log(`[cost] ${label}: 60 idle frames, p95 gap ${p95.toFixed(2)} ms (two refreshes are ${(2 * REFRESH_MS).toFixed(2)} ms)`);
  expect(p95 <= 2 * REFRESH_MS, `${label}: the idle frames' p95 gap is ${p95.toFixed(2)} ms, over two refreshes (${(2 * REFRESH_MS).toFixed(2)} ms); the window may be covered; the run stops`);
}

/** Waits until the app holds every row of the file (a feature count equal to the file's rows). */
const waitRowsHeld = (page, rows) => pollUntil(() => page.evaluate(() => window.__SPATIAL_E2E__.residentCounts()), (h) => h !== null && h.totalResidentFeatures === rows, ROWS_TIMEOUT_MS, 1000);

/** One camera for the whole file, its zoom worked out from the canvas (the extent fits with a margin of a tenth); the pointer moves and the camera does not. `nudgeSite` moves the camera by less than one pixel so that the place lies on a pixel's centre.
 * Returns the projection of a place to the page's pixel under that camera. Fails by name when the piles lie less than 20 px from the grid (four times the longest reach). */
async function setWholeView(page, ch, file, nudgeSite) {
  const rect0 = await canvasRect(page);
  const zoom = Math.log2(Math.min(rect0.width / WHOLE.width, rect0.height / WHOLE.height) * 0.9);
  const s = 2 ** zoom;
  expect(600 * s >= 20, `${file.name}: the piles lie ${(600 * s).toFixed(1)} px from the grid at zoom ${zoom.toFixed(3)}, under 20 px; the run stops`);
  let target = { ...WHOLE.centre };
  if (nudgeSite !== null) {
    const u = rect0.width / 2 + (nudgeSite.x - target.x) * s;
    const v = rect0.height / 2 - (nudgeSite.y - target.y) * s;
    target = { x: target.x - (Math.floor(u) + 0.5 - u) / s, y: target.y + (Math.floor(v) + 0.5 - v) / s };
  }
  await cameraAt(page, ch, target, zoom);
  const rect = await canvasRect(page);
  expect(rect.width === rect0.width && rect.height === rect0.height, `${file.name}: the canvas changed size while the camera was set`);
  return { zoom, s, rect, target, project: (p) => ({ x: rect.left + rect.width / 2 + (p.x - target.x) * s, y: rect.top + rect.height / 2 - (p.y - target.y) * s }) };
}

/** On polygons, the centre of the grid is the polygon nearest to it that covers a pixel's centre under the camera; the pointer goes to that pixel's centre. Worked out from the file's own coordinates (the generator's ring of 9 positions, radius 3 m). */
function polygonGridCentre(view, grid) {
  const mid = (grid.side - 1) / 2;
  const centre = gridCentre(grid);
  const ring = (at) => Array.from({ length: 9 }, (_, i) => [at.x + 3 * Math.cos((2 * Math.PI * i) / 9), at.y + 3 * Math.sin((2 * Math.PI * i) / 9)]);
  const inside = (poly, x, y) => {
    let c = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i, i += 1) {
      const [xi, yi] = poly[i];
      const [xj, yj] = poly[j];
      if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
    }
    return c;
  };
  let best = null;
  for (let di = -30; di <= 30; di += 1) {
    for (let dj = -30; dj <= 30; dj += 1) {
      const at = { x: E_LO + Math.round(mid + di) * grid.cell, y: N_LO + Math.round(mid + dj) * grid.cell };
      const poly = ring(at);
      const lo = view.project({ x: at.x - 3, y: at.y + 3 });
      const hi = view.project({ x: at.x + 3, y: at.y - 3 });
      for (let m = Math.floor(lo.x - view.rect.left) - 1; m <= Math.ceil(hi.x - view.rect.left) + 1; m += 1) {
        for (let n = Math.floor(lo.y - view.rect.top) - 1; n <= Math.ceil(hi.y - view.rect.top) + 1; n += 1) {
          const x = view.target.x + (m + 0.5 - view.rect.width / 2) / view.s;
          const y = view.target.y - (n + 0.5 - view.rect.height / 2) / view.s;
          if (!inside(poly, x, y)) continue;
          const d = Math.hypot(at.x - centre.x, at.y - centre.y);
          if (best === null || d < best.d) best = { d, at, pt: { x: view.rect.left + m + 0.5, y: view.rect.top + n + 0.5 } };
        }
      }
    }
  }
  expect(best !== null, "no polygon near the centre of the grid covers a pixel's centre under this camera");
  return best;
}

/** What the readout said, as a word: nothing, the refusal, several, too many, an id, or other (its text). */
function classifyHover(readout) {
  if (readout === null) return "nothing";
  if (readout.refusal) return "refusal";
  if (readout.text === SEVERAL) return "several";
  if (readout.text === TOO_MANY) return "too-many";
  if (readout.id !== null) return "id";
  return `other ${JSON.stringify(readout.text)}`;
}
/** What the click left, as a word: a list of n (and "more"), nothing, the refusal, too many, an id, or other (its text). */
function classifyClick(list, tab) {
  if (list !== null) return `list ${list.items.length}${list.header === MORE ? " more" : ""}`;
  const text = tab.lastClick ?? "";
  if (text.includes("no feature there")) return "nothing";
  if (text.includes(BELOW_RESOLUTION)) return "below-resolution";
  if (text === TOO_MANY) return "too-many";
  if (/Last click: id \d+/.test(text)) return "id";
  return `other ${JSON.stringify(text)}`;
}

/** A click on nothing (the canvas's top left corner, where no file lies under any camera of this file), so that the next click's answer is a change of the last-click line. */
async function resetClick(page, rect) {
  await page.mouse.move(rect.left + 3, rect.top + 3);
  await sleep(400);
  await clickHere(page);
  await sleep(500);
  if ((await readList(page)) !== null) await page.keyboard.press("Escape");
}

/** The answer at a pixel, read once and not timed: the hover after the pointer rests, then the click without moving; the click's change is waited for up to `clickWaitMs` (30 s, the bound of one click: with every layer drawn a click takes many passes over every layer; a place that declares nothing waits 1.5 s, since nothing is no change). The ids of a list are kept in their order. */
async function answerAt(page, pt, label, clickWaitMs = WAIT_ONE_MS) {
  const hover = await hoverAt(page, pt, label);
  const prior = (await readTab(page)).lastClick;
  await clickHere(page);
  const left = await pollUntil(async () => ({ list: await readList(page), tab: await readTab(page) }), (r) => r.list !== null || r.tab.lastClick !== prior, clickWaitMs, 20);
  // The last-click line can change a moment before the list is drawn: when it says several features, the list is waited for.
  const listed = left.last.list === null && (left.last.tab.lastClick ?? "").includes("several features there") ? await pollUntil(() => readList(page), (l) => l !== null, READ_TIMEOUT_MS, 20) : { last: left.last.list };
  const list = listed.last;
  const answer = { hover: classifyHover(hover), hoverId: hover?.id ?? null, click: classifyClick(list, left.last.tab), ids: list === null ? null : list.ids, header: list === null ? null : list.header, tabId: /Last click: id (\d+)/.exec(left.last.tab.lastClick ?? "")?.[1] ?? null };
  if (list !== null) {
    await page.keyboard.press("Escape");
    await expectNoList(page, label);
  }
  return answer;
}

/** The places of one file under one camera, with the answers the paper's section 6 declares (`hover` and `click`: a word or a list of words; null where the paper records and does not declare). */
function costPlaces(file, camera) {
  const grid = gridOf(file);
  const piles = (k, name, hover, click) => ({ name, at: costSite(k), hover, click });
  const empty = { name: "empty place", at: costSite(7), hover: "nothing", click: "nothing" };
  if (file.kind === "point" || file.kind === "line") {
    const six = [
      piles(0, "pile of 1", "id", "id"),
      piles(1, "pile of 2", "several", "list 2"),
      piles(3, "pile of 20", "several", "list 20"),
      piles(4, "pile of 25", "several", "too-many"),
      empty,
      { name: "centre of the grid", at: gridCentre(grid), hover: "several", click: file.kind === "line" ? null : "too-many" },
    ];
    if (file.kind === "point") return six;
    return [...six, piles(5, "feature of two overlapping parts", "id", "id"), piles(6, "feature of 25 parts", "too-many", "too-many")];
  }
  if (camera === "whole") {
    return [piles(3, "pile of 20", "refusal", "below-resolution"), { name: "centre of the grid", at: gridCentre(grid), polygonCentre: true, hover: "refusal", click: "below-resolution" }, empty];
  }
  return [
    piles(0, "pile of 1", "id", "id"),
    piles(3, "pile of 20", "several", "list 20"),
    piles(4, "pile of 25", "several", "list 20 more"),
    { name: "feature of 25 parts", at: costSite(6), hover: null, click: ["id", "list 1"] },
    empty,
  ];
}
const matches = (want, got) => want === null || (Array.isArray(want) ? want.includes(got) : want === got);

// The cost run's red marks, reported at its end.
const costProblems = [];

async function runCost(page, ch, warmup, trials, main) {
  const declaredSeries = warmup === 10 && trials === 100;
  console.log(`[cost] development build (tauri dev), window ${SIZES[0].width} x ${SIZES[0].height}; ${main ? "MAIN: answers recorded and not checked, passes, layers and the answer with every layer drawn not reported" : "the piece"}; options --warmup ${warmup} --trials ${trials}${declaredSeries ? " (the declared series)" : " (a short run: the declared series is --warmup 10 --trials 100; no limit is judged)"}`);
  await setSize(page, SIZES[0]);
  await installFrameRecorder(page);
  const hook = main ? null : (command) => page.evaluate((c) => window.__SPATIAL_E2E__.severalFeaturesCost(c), command);
  for (const file of COST_FILES) {
    const held = await openFile(page, ch, file.name, `cost ${file.name}`, null, 180_000);
    console.log(`[cost] ${file.name}: open held ${held?.totalResidentFeatures} of ${file.rows} rows`);
    // The hook is registered by the canvas, which is mounted once a file is open.
    if (!main) expect(await page.evaluate(() => typeof window.__SPATIAL_E2E__.severalFeaturesCost === "function"), "the development hook severalFeaturesCost is absent: this is main, or not a development build; run with --main on main");
    const grid = gridOf(file);
    for (const camera of file.kind === "polygon" ? ["whole", "zoom 1"] : ["whole"]) {
      let places = costPlaces(file, camera);
      let view = null;
      if (camera === "whole") {
        view = await setWholeView(page, ch, file, file.kind === "polygon" ? costSite(3) : null);
        console.log(`[cost] ${file.name} / whole: zoom ${view.zoom.toFixed(4)}, ${view.s.toFixed(5)} px per metre; the piles lie ${(600 * view.s).toFixed(1)} px from the grid and ${(1000 * view.s).toFixed(1)} px apart`);
        await idleCheck(page, `${file.name} / whole`);
      }
      for (const place of places) {
        const label = `${file.name} / ${camera} / ${place.name}`;
        let pt;
        let rect;
        if (camera === "whole") {
          rect = view.rect;
          pt = place.polygonCentre ? polygonGridCentre(view, grid).pt : view.project(place.at);
        } else {
          pt = await cameraAt(page, ch, place.at, 1);
          rect = await canvasRect(page);
          if (place.name === "pile of 1") await idleCheck(page, `${file.name} / zoom 1`);
        }
        const rows = await waitRowsHeld(page, file.rows);
        const counts = rows.last;
        if (!rows.ok) {
          const why = `${counts?.totalResidentFeatures} of ${file.rows} rows held after ${ROWS_TIMEOUT_MS / 1000} s`;
          console.log(`[cost] ${label}: NOT MEASURED, ${why}`);
          costProblems.push(`${label}: ${why}`);
          continue;
        }
        const batches = hook === null ? null : (await hook("filtered"), (await hook("read")).batches);
        // The answer first, with the filter and again with every layer drawn, then the clock.
        if (hook !== null) await hook("off");
        await resetClick(page, rect);
        const clickWait = place.click === "nothing" ? 1_500 : WAIT_ONE_MS;
        const answer = await answerAt(page, pt, label, clickWait);
        let every = "not reported (main)";
        if (hook !== null) {
          if (batches > 255) every = `not made (${batches} batches held, over the 255 that deck tells apart in one pass)`;
          else {
            await hook("every-layer");
            await resetClick(page, rect);
            const other = await answerAt(page, pt, `${label} (every layer drawn)`, clickWait);
            await hook("filtered");
            every = JSON.stringify(other) === JSON.stringify(answer) ? "equal" : `DIFFERENT: ${JSON.stringify(other)}`;
          }
        }
        const declaredNote = main ? "recorded, not checked" : matches(place.hover, answer.hover) && matches(place.click, answer.click) ? `as declared${place.hover === null ? " (hover recorded, not declared)" : ""}${place.click === null ? " (click recorded, not declared)" : ""}` : `DIFFERENT from declared (hover ${JSON.stringify(place.hover)}, click ${JSON.stringify(place.click)})`;
        console.log(`[cost] ${label}: rows held ${counts.totalResidentFeatures} of ${file.rows}${batches === null ? "" : `, ${batches} batches`}; hover ${answer.hover}${answer.hoverId === null ? "" : ` (id ${answer.hoverId})`}, click ${answer.click}${answer.header === null ? "" : ` (${JSON.stringify(answer.header)})`}; ${declaredNote}; with every layer drawn: ${every}`);
        if (!main && declaredNote.startsWith("DIFFERENT")) {
          costProblems.push(`${label}: ${declaredNote}; the answer was ${JSON.stringify(answer)}`);
          console.log(`[cost] ${label}: NOT MEASURED, the answer is not the declared one`);
          continue;
        }
        if (!main && every.startsWith("DIFFERENT")) {
          costProblems.push(`${label}: the answer differs with every layer drawn: ${every}`);
          console.log(`[cost] ${label}: NOT MEASURED, the answer differs with every layer drawn (a stop)`);
          continue;
        }
        await measurePlace(page, hook, label, pt, rect, place, warmup, trials, declaredSeries);
      }
    }
  }
  if (costProblems.length > 0) {
    console.log(`[cost] THE RUN ENDS RED: ${costProblems.length} problems`);
    for (const p of costProblems) console.log(`[cost]   ${p}`);
    process.exitCode = 1;
  } else console.log("[cost] every place gave its declared answer (or was recorded, on main) and every row was held");
}

/** The three figures at one place, each the longest gap between two frames of the page: along a path of 200 moves across the place; at rest, from the pointer's arrival to the end of its look; at a click, from the end of the look its release arms for one second. */
async function measurePlace(page, hook, label, pt, rect, place, warmup, trials, declaredSeries) {
  const leave = rect.top >= 4 ? { x: pt.x, y: rect.top - 4 } : { x: rect.left - 4, y: pt.y };
  const closeList = async () => {
    if ((await readList(page)) !== null) await page.keyboard.press("Escape");
    await expectNoList(page, label);
  };
  // A path of 200 moves of one pixel across the place, along a row.
  const x0 = Math.min(Math.max(pt.x - PATH_MOVES / 2, rect.left + 1), rect.left + rect.width - PATH_MOVES - 1);
  await page.mouse.move(x0, pt.y);
  await sleep(600);
  if (hook !== null) await hook("on");
  const tPath0 = await pageNow(page);
  for (let i = 1; i <= PATH_MOVES; i += 1) await page.mouse.move(x0 + i, pt.y);
  const tPath1 = await pageNow(page);
  await oneFrame(page);
  const pathGaps = await frameGaps(page, tPath0, tPath1);
  const pathLooks = hook === null ? null : (await hook("read")).looks.length;
  // At rest: from the arrival at the place to the end of its look (the development hook shows when it ended); on main, to the readout's arrival, or, where nothing is to be said, a harness wait of 600 ms.
  const rest = async () => {
    if (hook !== null) await hook("on");
    await page.mouse.move(leave.x, leave.y);
    await sleep(150);
    const t0 = await pageNow(page);
    await page.mouse.move(pt.x, pt.y);
    let look = null;
    let t1;
    if (hook !== null) {
      const got = await pollUntil(() => hook("read"), (r) => r.looks.length >= 1, WAIT_ONE_MS, 10);
      look = got.ok ? got.last.looks.at(-1) : null;
      t1 = look !== null ? look.endedAt : await pageNow(page);
    } else {
      if (place.hover === "nothing") await sleep(600);
      else await pollUntil(() => readReadout(page), (r) => r !== null && !r.marker, WAIT_ONE_MS, 10);
      t1 = await pageNow(page);
    }
    await oneFrame(page);
    await oneFrame(page);
    const gaps = await frameGaps(page, t0, t1);
    return { max: gaps.length === 0 ? WAIT_ONE_MS : Math.max(...gaps), slow: hook !== null && look === null, look };
  };
  const rests = [];
  for (let i = 0; i < warmup; i += 1) await rest();
  for (let i = 0; i < trials; i += 1) rests.push(await rest());
  // At a click: the pointer rests, then presses and releases without moving; from the end of the look the release arms (main: from the release) for the window.
  const click = async () => {
    await page.mouse.move(leave.x, leave.y);
    await sleep(150);
    await page.mouse.move(pt.x, pt.y);
    await sleep(400);
    if (hook !== null) await hook("on");
    await page.mouse.down();
    await page.mouse.up();
    const tUp = await pageNow(page);
    let t0 = tUp;
    if (hook !== null) {
      const got = await pollUntil(() => hook("read"), (r) => r.looks.length >= 1, WAIT_ONE_MS, 10);
      if (got.ok) t0 = got.last.looks.at(-1).endedAt;
    }
    const t1 = t0 + CLICK_WINDOW_MS;
    while ((await pageNow(page)) < t1 + 50) await sleep(25);
    const gaps = await frameGaps(page, t0, t1);
    await closeList();
    return gaps.length === 0 ? WAIT_ONE_MS : Math.max(...gaps);
  };
  const clicks = [];
  for (let i = 0; i < warmup; i += 1) await click();
  for (let i = 0; i < trials; i += 1) clicks.push(await click());
  if (hook !== null) await hook("off");
  const first = rests.filter((r) => r.look === null || r.look.passes <= 2).map((r) => r.max);
  const second = rests.filter((r) => r.look !== null && r.look.passes > 2).map((r) => r.max);
  const passes = {};
  for (const r of rests) if (r.look !== null) passes[r.look.passes] = (passes[r.look.passes] ?? 0) + 1;
  const drawn = rests.filter((r) => r.look !== null).map((r) => `${r.look.drawn}/${r.look.asked}`);
  console.log(`[cost]   moves (${PATH_MOVES}), frame gaps: ${figures(pathGaps)}${pathLooks === null ? "; looks during the path not reported (main)" : `; looks during the path ${pathLooks}`}`);
  console.log(`[cost]   rests, longest gap each: first look ${figures(first)}; second look ${figures(second)}${hook === null ? " (main: to the readout; passes not reported)" : `; passes ${JSON.stringify(passes)}; layers drawn of asked, per look: ${[...new Set(drawn)].slice(0, 6).join(" ")}; slow (no look within ${WAIT_ONE_MS / 1000} s) ${rests.filter((r) => r.slow).length}`}`);
  console.log(`[cost]   clicks, longest gap each: ${figures(clicks)}`);
  if (declaredSeries && hook !== null) {
    const over = [];
    if (first.length > 0 && quantile(first, 0.95) > 50) over.push(`rest, first look, p95 ${quantile(first, 0.95).toFixed(1)} ms over 50`);
    if (second.length > 0 && quantile(second, 0.95) > 100) over.push(`rest, second look, p95 ${quantile(second, 0.95).toFixed(1)} ms over 100`);
    if (quantile(clicks, 0.95) > 100) over.push(`click p95 ${quantile(clicks, 0.95).toFixed(1)} ms over 100`);
    if (over.length > 0) costProblems.push(`${label}: ${over.join("; ")}`);
    console.log(`[cost]   limits: ${over.length === 0 ? "within" : `OVER ${over.join("; ")}`}`);
  }
}

async function main() {
  const argv = process.argv.slice(2);
  const arg = (name, fallback) => (argv.includes(name) ? argv[argv.indexOf(name) + 1] : fallback);
  const only = arg("--only", null);
  const { browser, page } = await attachOrLaunch();
  const consoleHandle = attachConsole(page);
  const results = [];
  try {
    for (let i = 0; i < 300 && !(await page.evaluate(() => typeof window.__SPATIAL_E2E__?.openPath === "function").catch(() => false)); i += 1) await sleep(300);
    if (argv.includes("--cost")) {
      await runCost(page, consoleHandle, Number(arg("--warmup", 10)), Number(arg("--trials", 100)), argv.includes("--main"));
      console.log("[several-features] the cost run ended");
    } else {
      expect(only === null || STEPS.some(([id]) => id === only), `--only names no step: ${only}`);
      for (const [step, run, sizes = SIZES] of STEPS.filter(([id]) => only === null || id === only)) {
        for (const size of sizes) {
          const id = `${step} ${size.width}x${size.height}`;
          const startedAt = Date.now();
          try {
            const note = await run(page, consoleHandle, size, id);
            results.push({ id, status: "PASS" });
            console.log(`[${id}] PASS (${Date.now() - startedAt}ms): ${note}`);
          } catch (e) {
            results.push({ id, status: "FAIL" });
            console.log(`[${id}] FAIL (${Date.now() - startedAt}ms): ${e.message}`);
          }
        }
      }
    }
    const errors = consoleHandle.errors();
    if (errors.length > 0) console.log(`[console] ${errors.length} error entries; the first: ${errors[0].text}`);
  } catch (e) {
    console.error(`[several-features] harness failure: ${e.stack ?? e.message}`);
    process.exitCode = 1;
  } finally {
    const failed = results.filter((r) => r.status !== "PASS").length;
    if (!argv.includes("--cost")) console.log(`[several-features] ${results.length - failed} of ${results.length} steps passed`);
    if (failed > 0) process.exitCode = 1;
    consoleHandle.dispose();
    await browser.close().catch(() => {});
    process.exit(process.exitCode ?? 0);
  }
}

await main();
