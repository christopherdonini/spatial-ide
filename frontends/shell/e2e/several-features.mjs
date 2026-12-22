#!/usr/bin/env node
// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

// E2E for several features under the pointer (`governance/forms/frontends/SEVERAL-FEATURES-UNDER-THE-POINTER-PREREGISTRATION.md`; ADR-028 Amendment 5), on real WebView2.
//
// E-SF-SAME-PLACE, the hover half, at the two window sizes 1280 x 801 and 1600 x 900 (`page.setViewportSize`; each size is checked against the canvas's own box and the drawing buffer
// before the step reads anything): `points-same-place.parquet` is opened; the deterministic camera (`e2eSetViewState`, a dev-build seam) is centred on the place where ids 11 and 12 lie at
// one identical point, and then on the place where 25 points lie at another; at each the pointer leaves the canvas, the readout is waited clear, the pointer goes to the canvas centre, and the
// readout is read. Asserted: the pair says "Several features are here." with no id and no marker, and so does the pile of 25. Every readout read is the one the pointer move produced: the barrier is
// the one `hoverIdAfterBarrier` (lib.mjs) uses, for a sentence in place of an id.
//
// The fixture comes from the kernel's generator (`kernel/tests/manual_walkthrough_fixtures.rs`, `generate_the_points_same_place_fixture`) and is looked for under this checkout's own `target/`.
// What this proves not: the click's list, the instants the form's section 2.5 names, a speed or any measurement.
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { attachOrLaunch, attachConsole, waitForSettle, canvasRect } from "./lib.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "..", "..", "..");
const FIXTURE = join(REPO_ROOT, "target", "fixtures", "manual-walkthrough", "points-same-place.parquet");
const SIZES = [
  { width: 1280, height: 801 },
  { width: 1600, height: 900 },
];
// The two places, in LV95 metres, as the generator writes them (E_LO 2600000, N_LO 1200000).
const PAIR = { x: 2_600_000 + 5.123_456_789, y: 1_200_000 + 5.987_654_321 };
const PILE = { x: 2_600_000 + 15.234_567_891, y: 1_200_000 + 4.345_678_912 };
const CAMERA_ZOOM = 3; // 8 CSS px per metre: the two places are 80 px and more apart
const SEVERAL_TEXT = "Several features are here.";
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
// Harness bounds, not measurements (ADR-018).
const CLEAR_TIMEOUT_MS = 5_000;
const READ_TIMEOUT_MS = 5_000;
const SIZE_TIMEOUT_MS = 10_000;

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

/** The readout as the page shows it: its text, whether it carries the confirming marker, and the id digits of an id line. */
const readReadout = (page) =>
  page.evaluate(() => {
    const el = document.querySelector(".hover-readout");
    if (!el) return null;
    return { text: el.textContent ?? "", marker: el.querySelector(".hover-readout-confirming-marker") !== null, id: /^id (\d+)/.exec(el.textContent ?? "")?.[1] ?? null };
  });

/** The viewport set, then waited until the canvas fills a box and its drawing buffer is that box times the device pixel ratio. */
async function setSize(page, size) {
  await page.setViewportSize(size);
  const read = async () => {
    const rect = await canvasRect(page);
    const frame = await page.evaluate(() => window.__SPATIAL_E2E__.capturePixels([]));
    const dpr = await page.evaluate(() => window.devicePixelRatio);
    return { rect, frame, dpr, inner: await page.evaluate(() => ({ w: window.innerWidth, h: window.innerHeight })) };
  };
  const done = (r) => r.rect !== null && r.inner.w === size.width && r.inner.h === size.height && Math.abs(r.frame.width - r.rect.width * r.dpr) <= 1 && Math.abs(r.frame.height - r.rect.height * r.dpr) <= 1;
  const got = await pollUntil(read, done, SIZE_TIMEOUT_MS, 250);
  expect(got.ok, `the window ${size.width} x ${size.height}: the canvas box and the drawing buffer did not agree within ${SIZE_TIMEOUT_MS}ms (last ${JSON.stringify(got.last)})`);
  return got.last;
}

/** Leave the canvas, wait for the readout to clear, go to the canvas centre, and read the first readout that stands. */
async function hoverCentre(page, label) {
  const rect = await canvasRect(page);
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
  await page.mouse.move(rect.left + rect.width / 2, rect.top + rect.height / 2);
  const read = await pollUntil(() => readReadout(page), (r) => r !== null && !r.marker, READ_TIMEOUT_MS);
  console.log(`[hover] ${label}: ${JSON.stringify(read.last)}`);
  return read.last;
}

async function cameraAt(page, consoleHandle, place, label) {
  const set = await page.evaluate(([x, y, z]) => window.__SPATIAL_E2E__.e2eSetViewState(x, y, z), [place.x, place.y, CAMERA_ZOOM]);
  expect(set === true, `${label}: e2eSetViewState returned ${JSON.stringify(set)}`);
  await waitForSettle(() => consoleHandle.renderTrace(), { quietMs: 1500, timeoutMs: 30_000 });
}

async function stepSamePlaceHover(page, consoleHandle, size) {
  const at = await setSize(page, size);
  const label = `E-SF-SAME-PLACE ${size.width}x${size.height}`;
  const notes = [`canvas ${at.rect.width} x ${at.rect.height} CSS px, drawing buffer ${at.frame.width} x ${at.frame.height}, ratio ${at.dpr}`];
  for (const [name, place, what] of [["pair", PAIR, "two features at one identical point"], ["pile", PILE, "25 features at one identical point"]]) {
    await cameraAt(page, consoleHandle, place, `${label} ${name}`);
    const readout = await hoverCentre(page, `${label} ${name}`);
    expect(readout !== null, `${label}: over ${what} the hover said nothing`);
    expect(readout.id === null, `${label}: over ${what} the hover named id ${readout.id} (${JSON.stringify(readout)})`);
    expect(readout.text === SEVERAL_TEXT && !readout.marker, `${label}: over ${what} the hover said ${JSON.stringify(readout.text)}${readout.marker ? " under the confirming marker" : ""}, not ${JSON.stringify(SEVERAL_TEXT)}`);
    notes.push(`${name}: ${JSON.stringify(readout.text)}`);
  }
  return notes.join("; ");
}

async function main() {
  const { browser, page } = await attachOrLaunch();
  const consoleHandle = attachConsole(page);
  const results = [];
  try {
    expect(existsSync(FIXTURE), `the fixture ${FIXTURE} is absent: run the kernel's generate_the_points_same_place_fixture first`);
    for (let i = 0; i < 300 && !(await page.evaluate(() => typeof window.__SPATIAL_E2E__?.openPath === "function").catch(() => false)); i += 1) await sleep(300);
    const opened = await page.evaluate((p) => window.__SPATIAL_E2E__.openPath(p), FIXTURE);
    expect(opened.kind === "admitted", `openPath(points-same-place.parquet) returned ${JSON.stringify(opened)}`);
    await waitForSettle(() => consoleHandle.renderTrace(), { quietMs: 2000, timeoutMs: 45_000 });
    for (const size of SIZES) {
      const id = `E-SF-SAME-PLACE (hover) ${size.width}x${size.height}`;
      const startedAt = Date.now();
      try {
        const note = await stepSamePlaceHover(page, consoleHandle, size);
        results.push({ id, status: "PASS" });
        console.log(`[${id}] PASS (${Date.now() - startedAt}ms): ${note}`);
      } catch (e) {
        results.push({ id, status: "FAIL" });
        console.log(`[${id}] FAIL (${Date.now() - startedAt}ms): ${e.message}`);
      }
    }
    const errors = consoleHandle.errors();
    if (errors.length > 0) console.log(`[console] ${errors.length} error entries; the first: ${errors[0].text}`);
  } catch (e) {
    console.error(`[several-features] harness failure: ${e.stack ?? e.message}`);
    process.exitCode = 1;
  } finally {
    const failed = results.filter((r) => r.status !== "PASS").length;
    console.log(`[several-features] ${results.length - failed} of ${results.length} steps passed`);
    if (failed > 0) process.exitCode = 1;
    consoleHandle.dispose();
    await browser.close().catch(() => {});
    process.exit(process.exitCode ?? 0);
  }
}

await main();
