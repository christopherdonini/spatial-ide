#!/usr/bin/env node
// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors
// E2E (governance/forms/frontends/A-COMPLETE-SENTENCE-DOES-NOT-OUTLIVE-A-CAMERA-CHANGE-FULL-PREREGISTRATION.md section 6): when the status bar's complete
// sentence goes, as the map moves; real WebView2, run from frontends/shell as
//   node e2e/complete-sentence-on-a-move.mjs --at base|head --file <100k-happy-path.parquet> --out <folder>
// `--file` is the parcel file of layout.mjs's FILL step; the suite opens it and never writes it. `--out` takes the app's store (`spatial-store`), the audit log
// (`SPATIAL_IDE_AUDIT_LOG`, when the environment sets none) and one picture. `--at` names the column the run is compared with.
// It records, in the order of the page's console, each change of `.residency-status` (the line), each view-state line and each tile request, and judges that
// order alone, never a time. It proves no docs/08 figure, nothing on macOS or Linux, nothing about a screen reader and not the order of painting.
//   A  a drag in ten steps downwards, onto parcels in the north, the button held, let go at once after the tenth step. Base: the line goes after the drag's
//      last view-state line. Head: before it. VOID if a tile request comes before that line (the wait ended inside the drag), or if no tile is asked for.
//   B  one wheel turn inwards, at rest. Base and head: the line does not change.
//   C  a drag back to ground already whole. Base and head: the line does not change. VOID if a tile is asked for.
//   D  ten wheel turns outwards, close together. The count of changes of the line is printed: the head's is not larger than the base's, which the reader
//      compares between the two runs. VOID if a tile request comes before the last view-state line.
//   E  one double click, and one arrow key with the map focused. Printed: did the view change, and how many reports. Nothing is judged.
// The picture for the human is taken last, in a drag of its own after a second open, with the button held; it is not judged.
// Exit 0 when A, B and C meet their column, 1 when one does not, 2 when a step or the run is VOID, 3 when the app did not come up.
// Page members called: `window.__SPATIAL_E2E__.openPath`, `residencyInFlightStreamCount`, `residencyQueuedTileCount`. This file is ASCII.
import { existsSync, mkdirSync } from "node:fs";
import { join, resolve } from "node:path";

const argv = process.argv.slice(2);
const argOf = (name) => (argv.indexOf(name) !== -1 ? argv[argv.indexOf(name) + 1] : undefined);
const [AT, FILE, OUT_ARG] = [argOf("--at"), argOf("--file"), argOf("--out")];
if ((AT !== "base" && AT !== "head") || FILE === undefined || OUT_ARG === undefined || !existsSync(FILE)) {
  console.error("complete-sentence-on-a-move: --at base|head --file <existing parquet> --out <folder>");
  process.exit(2);
}
const OUT = resolve(OUT_ARG);
mkdirSync(join(OUT, "spatial-store"), { recursive: true });
// `LOCALAPPDATA` and the audit log must be in place before `lib.mjs` reads the environment for the spawn it makes.
process.env.LOCALAPPDATA = join(OUT, "spatial-store");
if (process.env.SPATIAL_IDE_AUDIT_LOG === undefined) process.env.SPATIAL_IDE_AUDIT_LOG = join(OUT, "audit.jsonl");
const { attachOrLaunch, attachConsole, waitForSettle, canvasRect, doWheel, ZOOM_NOTCH_DELTA_Y, CDP_PORT } = await import("./lib.mjs");

const COMPLETE = /^Showing all features in view\. \d+ features loaded, including any outside the view\./;
const STEPS = 10;
const PREDICTED = {
  A: { base: "the line goes after the drag's last view-state line", head: "the line goes before the drag's last view-state line" },
  B: { base: "no change", head: "no change" },
  C: { base: "no change", head: "no change" },
  D: { base: "count printed", head: "count printed; not larger than the base run's" },
  E: { base: "printed", head: "printed" },
};
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));
class Void extends Error {}
const results = [];
function record(id, verdict, read) {
  results.push({ id, verdict });
  console.log(`${id}  ${verdict}  column ${AT}: ${PREDICTED[id][AT]}  ::  read: ${read}`);
}

/** What the console holds from `mark` on, as three ordered lists of positions in it. */
function since(consoleHandle, mark) {
  const entries = consoleHandle.renderTrace().slice(mark);
  const views = [], asks = [], changes = [];
  entries.forEach((e, at) => {
    if (e.text.includes("[render-trace] view-state ")) views.push({ at, text: e.text });
    else if (/\[render-trace\] viewport_query \{[^}]*bbox: Object/.test(e.text)) asks.push(at);
    else if (e.text.startsWith("[render-trace] e2e-line ")) changes.push({ at, line: JSON.parse(e.text.slice("[render-trace] e2e-line ".length)) });
  });
  return { views, asks, changes };
}
const said = (s) => `view-state lines at ${JSON.stringify(s.views.map((v) => v.at))}, tile requests ${s.asks.length} (first at ${s.asks[0] ?? "none"}), changes of the line ${JSON.stringify(s.changes)}`;
const cameraOf = (text) => /view-state \{(.*)\}/.exec(text ?? "")?.[1] ?? null;

/** Quiet console for 3 s and no tile stream in flight or queued (layout.mjs's `settleFully`, restated). */
async function settle(page, consoleHandle, label) {
  const quiet = await waitForSettle(() => consoleHandle.renderTrace(), { quietMs: 3000, timeoutMs: 60_000 });
  const counts = () => page.evaluate(async () => (await window.__SPATIAL_E2E__.residencyInFlightStreamCount?.() ?? 0) + (await window.__SPATIAL_E2E__.residencyQueuedTileCount?.() ?? 0));
  for (let i = 0; i < 150 && (await counts()) !== 0; i += 1) await sleep(200);
  if (!quiet.settled || (await counts()) !== 0) throw new Void(`${label}: the map did not come to rest`);
}
const lineNow = (page) => page.evaluate(() => document.querySelector(".residency-status")?.textContent ?? null);

/** Opens the file and waits for the complete sentence at rest. */
async function open(page, consoleHandle, label) {
  const outcome = await page.evaluate((p) => window.__SPATIAL_E2E__.openPath(p), resolve(FILE));
  if (outcome?.kind !== "admitted") throw new Void(`${label}: openPath returned ${JSON.stringify(outcome)}`);
  for (let i = 0; i < 900 && !COMPLETE.test((await lineNow(page)) ?? ""); i += 1) await sleep(200);
  await settle(page, consoleHandle, label);
  const line = await lineNow(page);
  if (!COMPLETE.test(line ?? "")) throw new Void(`${label}: the line reads ${JSON.stringify(line)}, not the complete sentence`);
}

/** A drag on the canvas's upright middle line from one height of it to another, in ten steps; `held` runs before the button is let go. */
async function drag(page, from, to, held) {
  const r = await canvasRect(page);
  const x = r.left + r.width / 2;
  const [y0, y1] = [r.top + r.height * from, r.top + r.height * to];
  await page.mouse.move(x, y0);
  await page.mouse.down();
  for (let i = 1; i <= STEPS; i += 1) await page.mouse.move(x, y0 + ((y1 - y0) * i) / STEPS);
  if (held) await held();
  await page.mouse.up();
}
const centre = async (page) => canvasRect(page).then((r) => ({ x: r.left + r.width / 2, y: r.top + r.height / 2 }));

/** Runs `act` from rest to rest and returns what was recorded over it. */
async function over(page, consoleHandle, label, act) {
  await settle(page, consoleHandle, label);
  const mark = consoleHandle.renderTrace().length;
  await act();
  await settle(page, consoleHandle, label);
  return since(consoleHandle, mark);
}

async function run(page, consoleHandle) {
  for (let i = 0; i < 300 && !(await page.evaluate(() => typeof window.__SPATIAL_E2E__?.openPath === "function").catch(() => false)); i += 1) await sleep(300);
  // Each change of the line, its removal included, goes into the console beside the app's own trace lines.
  await page.evaluate(() => {
    let last = document.querySelector(".residency-status")?.textContent ?? null;
    new MutationObserver(() => {
      const now = document.querySelector(".residency-status")?.textContent ?? null;
      if (now !== last) console.debug("[render-trace] e2e-line " + JSON.stringify((last = now)));
    }).observe(document.body, { subtree: true, childList: true, characterData: true });
  });
  await open(page, consoleHandle, "the open");

  const a = await over(page, consoleHandle, "A", () => drag(page, 0.2, 0.8));
  const lastView = a.views.at(-1)?.at;
  const gone = a.changes.find((c) => c.line === null)?.at;
  if (lastView === undefined || a.asks.length === 0 || a.asks[0] < lastView) record("A", "VOID", said(a));
  else record("A", gone !== undefined && (AT === "base" ? gone > lastView : gone < lastView) ? "PASS" : "FAIL", `the line goes at ${gone ?? "never"}, the last view-state line at ${lastView}; ${said(a)}`);

  const b = await over(page, consoleHandle, "B", async () => doWheel(page, await centre(page), ZOOM_NOTCH_DELTA_Y));
  record("B", b.changes.length === 0 ? "PASS" : "FAIL", said(b));

  const c = await over(page, consoleHandle, "C", () => drag(page, 0.8, 0.2));
  record("C", c.asks.length > 0 ? "VOID" : c.changes.length === 0 ? "PASS" : "FAIL", said(c));

  const d = await over(page, consoleHandle, "D", async () => {
    const at = await centre(page);
    await page.mouse.move(at.x, at.y);
    for (let i = 0; i < 10; i += 1) await page.mouse.wheel(0, -ZOOM_NOTCH_DELTA_Y);
  });
  const dVoid = d.asks.length > 0 && d.asks[0] < (d.views.at(-1)?.at ?? 0);
  record("D", dVoid ? "VOID" : "RECORDED", `count of changes of the line ${d.changes.length}; ${said(d)}`);

  for (const [what, act] of [
    ["one double click", async () => { const at = await centre(page); await page.mouse.dblclick(at.x, at.y); }],
    ["one ArrowLeft", async () => { await page.focus(".working-canvas"); await page.keyboard.press("ArrowLeft"); }],
  ]) {
    const before = cameraOf(consoleHandle.renderTrace().filter((e) => e.text.includes("[render-trace] view-state ")).at(-1)?.text);
    const e = await over(page, consoleHandle, "E", act);
    const focused = await page.evaluate(() => document.activeElement?.classList.contains("working-canvas") ?? false);
    const changed = e.views.length > 0 && cameraOf(e.views.at(-1).text) !== before;
    record("E", "RECORDED", `${what}: the view changed ${changed}, reports ${e.views.length}, the map holds the focus ${focused}; ${said(e)}`);
  }

  await open(page, consoleHandle, "the second open, for the picture");
  const picture = join(OUT, `complete-sentence-on-a-move-${AT}.png`);
  await drag(page, 0.2, 0.8, async () => {
    await sleep(100); // the page draws what the last step changed
    await page.screenshot({ path: picture });
  });
  console.log(`picture, not judged: ${picture}`);
}

async function main() {
  let session;
  try {
    session = await attachOrLaunch();
  } catch (e) {
    console.error(`complete-sentence-on-a-move: the app did not come up: ${e.message}`);
    process.exit(3);
  }
  if (!session.launched) {
    console.error(`complete-sentence-on-a-move: an app is already listening on CDP port ${CDP_PORT}; stop it and run again.`);
    await session.browser.close().catch(() => {});
    process.exit(2);
  }
  const consoleHandle = attachConsole(session.page);
  let voided = null;
  try {
    await run(session.page, consoleHandle);
  } catch (e) {
    voided = e instanceof Void ? e.message : `fatal: ${e?.stack ?? e}`;
  } finally {
    consoleHandle.dispose();
    await session.stop().catch(() => {});
  }
  if (voided) console.log(`\nVOID  ${voided} -- not a PASS (steps recorded before it: ${results.length})`);
  const of = (verdict) => results.filter((r) => r.verdict === verdict).map((r) => r.id);
  console.log(`\n==== at ${AT}: PASS ${of("PASS")}; FAIL ${of("FAIL")}; VOID ${of("VOID")}; recorded ${of("RECORDED")} ====`);
  process.exit(voided || of("VOID").length ? 2 : of("FAIL").length ? 1 : 0);
}
await main();
