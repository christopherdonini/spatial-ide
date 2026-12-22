#!/usr/bin/env node
// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

// E2E for several features under the pointer (`governance/forms/frontends/SEVERAL-FEATURES-UNDER-THE-POINTER-PREREGISTRATION.md` section 4.3; ADR-028 Amendment 5), on real WebView2.
//
// Nine steps, each at the two window sizes (E-SF-WHEEL also at 1280 x 600, form amendment 2: nineteen step runs) 1280 x 801 and 1600 x 900 (`page.setViewportSize`): E-SF-SAME-PLACE, E-SF-CROSSING, E-SF-POLYGONS, E-SF-COARSE, E-SF-ALL-SAME, E-SF-MORE, E-SF-WHEEL, E-SF-STILL and
// E-SF-CLOSE. A step first waits until the drawing buffer equals the canvas's CSS size times the device pixel ratio; if it does not within its bound the step fails by that name and picks nothing. Each opens its
// own file (a fresh session), sets the deterministic camera (`e2eSetViewState`, a dev-build seam) so that the place lies at a computed pixel, leaves the canvas, waits for the readout to clear, moves to the pixel
// and reads the readout (the barrier `hoverIdAfterBarrier` in lib.mjs uses, for a sentence in place of an id), and clicks there without moving. What the page shows is read from the DOM (the readout, the list, the
// Feature tab, the status bar's scale); what the app holds is read through `residentCounts`.
//
// `--only <step id>` runs one step. `--cost` runs the hover's cost (form section 6) in place of the steps: `--warmup <n>` and `--trials <n>` set the runs (declared: 20 and 200); it prints figures, claims no
// docs/08 budget, and is for the development build (`tauri dev`) only. Fixtures come from the kernel's generators (`kernel/tests/manual_walkthrough_fixtures.rs`), looked for under this checkout's own `target/`;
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

// RECORDED MUTATION for "E-SF-SAME-PLACE": the hover of `WorkingCanvas.tsx` reads deck's own `info.index` and `info.layer` for its one candidate instead of the shared pick. OBSERVED at commit 7523db8ae: the step failed as "E-SF-SAME-PLACE 1280x801 pair: the hover said {"text":"id 12 @ (2600005.123, 1200005.988)", ...}, not "Several features are here." (the same at 1600x900)", and the edit was reverted.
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
];

// --- The hover's cost (form section 6): the cost files' places, as the generator lays them out. ---
const COST_PILES = [1, 2, 5, 20, 25];
const costSite = (k) => ({ x: E_LO + 500 + 1000 * k, y: N_LO - 600 });
const COST_FILES = [
  { name: "points-cost-1m.parquet", places: [0, 1, 2, 3, 4, 7], cameras: ["all in view"] },
  { name: "lines-cost-100k.parquet", places: [0, 1, 2, 3, 4, 5, 6, 7], cameras: ["all in view"] },
  { name: "polygons-cost-100k.parquet", places: [0, 1, 2, 3, 4, 5, 6, 7], cameras: ["all in view", "above the rule"] },
];
const placeName = (k) => (k < 5 ? `pile of ${COST_PILES[k]}` : k === 5 ? "feature of two overlapping parts" : k === 6 ? "feature of 25 parts" : "empty place");
const quantile = (xs, q) => [...xs].sort((a, b) => a - b)[Math.max(0, Math.ceil(q * xs.length) - 1)];
const figures = (xs) => `p50 ${quantile(xs, 0.5).toFixed(3)} p95 ${quantile(xs, 0.95).toFixed(3)} max ${Math.max(...xs).toFixed(3)} ms (n ${xs.length})`;

async function runCost(page, ch, warmup, trials) {
  console.log(`[cost] development build (tauri dev), window ${SIZES[0].width} x ${SIZES[0].height}; options --warmup ${warmup} --trials ${trials}${warmup === 20 && trials === 200 ? " (the declared series)" : " (a short run: the declared series is --warmup 20 --trials 200)"}`);
  await setSize(page, SIZES[0]);
  const hook = (command) => page.evaluate((c) => window.__SPATIAL_E2E__.severalFeaturesCost(c), command);
  for (const file of COST_FILES) {
    const held = await openFile(page, ch, file.name, `cost ${file.name}`, null, 180_000);
    for (const camera of file.cameras) {
      for (const k of file.places) {
        const label = `${file.name} / ${camera} / ${placeName(k)}`;
        const site = costSite(k);
        // "all in view": the file's whole extent (about 9 km by 9.6 km) at zoom -4 centred on it; "above the rule": zoom 1, centred on the place.
        const zoom = camera === "all in view" ? -4 : 1;
        const centre = camera === "all in view" ? { x: E_LO + 4500, y: N_LO + 4200 } : site;
        const s = 2 ** zoom;
        const pt = await cameraAt(page, ch, centre, zoom, { dx: (site.x - centre.x) * s, dy: -(site.y - centre.y) * s });
        const counts = await page.evaluate(() => window.__SPATIAL_E2E__.residentCounts());
        const rect = await canvasRect(page);
        const leave = rect.top >= 4 ? { x: pt.x, y: rect.top - 4 } : { x: rect.left - 4, y: pt.y };
        const closeList = async () => {
          if ((await readList(page)) !== null) await page.keyboard.press("Escape");
          await expectNoList(page, label);
        };
        // One hover and one click at the place: the recorded times (a, b, c) of exactly that hover and click.
        const trial = async () => {
          await hook("on");
          await page.mouse.move(leave.x, leave.y);
          await page.mouse.move(pt.x, pt.y);
          const hovered = await pollUntil(() => hook("read"), (r) => r.a.length >= 1 && r.b.length >= 1, READ_TIMEOUT_MS, 20);
          expect(hovered.ok, `${label}: no hover was recorded within ${READ_TIMEOUT_MS}ms`);
          await clickHere(page);
          const clicked = await pollUntil(() => hook("read"), (r) => r.c.length >= 1, READ_TIMEOUT_MS, 20);
          expect(clicked.ok, `${label}: no click was recorded within ${READ_TIMEOUT_MS}ms`);
          await closeList();
          const r = clicked.last;
          return { ab: r.a[0] + r.b[0], b: r.b[0], c: r.c[0], batches: r.batches };
        };
        // The answer the place gave, read once and not timed: what the readout says, and what the click left (the list's header, or the last-click line once it changed; 1.5 s without a change is reported as such).
        await hook("off");
        const hovered = await hoverAt(page, pt, label);
        const prior = (await readTab(page)).lastClick;
        await clickHere(page);
        const left = await pollUntil(async () => ({ list: await readList(page), tab: await readTab(page) }), (r) => r.list !== null || r.tab.lastClick !== prior, 1_500, 20);
        const click = left.last.list !== null ? `${left.last.list.header} (${left.last.list.items.length} buttons)` : left.ok ? left.last.tab.lastClick : `no change: ${left.last.tab.lastClick}`;
        await closeList();
        for (let i = 0; i < warmup; i += 1) await trial();
        const runs = [];
        for (let i = 0; i < trials; i += 1) runs.push(await trial());
        await hook("off");
        console.log(`[cost] ${label}: resident ${counts?.totalResidentFeatures} features, ${counts?.totalResidentVertices} vertices, ${runs.at(-1).batches} batches (open held ${held?.totalResidentFeatures}); hover answered ${JSON.stringify(hovered?.text ?? "nothing")}, click answered ${JSON.stringify(click)}`);
        console.log(`[cost]   a + b: ${figures(runs.map((r) => r.ab))}; b alone: ${figures(runs.map((r) => r.b))}; c: ${figures(runs.map((r) => r.c))}`);
      }
    }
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
      await runCost(page, consoleHandle, Number(arg("--warmup", 20)), Number(arg("--trials", 200)));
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
