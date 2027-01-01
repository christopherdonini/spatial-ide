// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

// The rows whose covering box is missing or broken, end to end (the unplaced-rows form, section 4): the suite's own launch, the real kernel, the real terminal frame.
// The two files come from `generate_the_unplaced_clean_fixture` and `generate_the_unplaced_counted_fixture` (kernel/tests/manual_walkthrough_fixtures.rs); their sha256 is checked before and after.
// Usage: node e2e/unplaced-rows.mjs [--only clean|counted|view]   (clean: E1, E2; counted: E3, E4; view: E5). Without `--only`, all five.
// Exit 0 when every step passes, 1 when one does not, 2 when the run is VOID (an open refused, or a bound that ran out before a step could read), 3 when the app did not come up (a warm-up).
// It proves no docs/08 figure and nothing on macOS or Linux; every wait is a harness bound on readiness (ADR-018).
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// `LOCALAPPDATA` and the audit log must be in place before `lib.mjs` reads the environment for the spawn it makes.
const RUN = mkdtempSync(join(realpathSync.native(tmpdir()), "spatial-unplaced-rows-"));
mkdirSync(join(RUN, "spatial-store"), { recursive: true });
process.env.LOCALAPPDATA = join(RUN, "spatial-store");
process.env.SPATIAL_IDE_AUDIT_LOG ??= join(RUN, "audit.jsonl");
const { attachOrLaunch, attachConsole, waitForSettle, hoverIdAfterBarrier, canvasRect, openOverChanges, CDP_PORT } = await import("./lib.mjs");
const { loadShellModule } = await import("./tsModuleLoader.mjs");
const { residencyStatusText } = await loadShellModule("src/residency/residencyStatus.ts");

const HERE = dirname(fileURLToPath(import.meta.url));
const FIXTURES = join(HERE, "..", "..", "..", "target", "fixtures", "manual-walkthrough");
const CLEAN = join(FIXTURES, "unplaced-clean.parquet");
const COUNTED = join(FIXTURES, "unplaced-counted.parquet");
const argv = process.argv.slice(2);
const ONLY = argv.includes("--only") ? argv[argv.indexOf("--only") + 1] : null;

// The sentences, as the product's own function writes them: a number no file here reaches stands where the loaded count goes.
const SENTINEL = 987654;
const sentence = (unplaced) => residencyStatusText({ kind: "candidate-within-budget", residentFeatureCount: SENTINEL, settled: "complete", unplaced });
const pattern = (text) => new RegExp(`^${text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(String(SENTINEL), "\\d+")}$`);
const COMPLETE = pattern(sentence(undefined));
const countSentence = (unread) => pattern(sentence({ unread, more: false }));
/** False where the product gives the count the complete sentence: it then has no count sentence at all. */
const hasCountSentence = (unread) => sentence({ unread, more: false }) !== sentence(undefined);

// The fixtures' layout (the generator's): the cluster's south-west square is at (E_LO + 8000, N_LO), 10 m apart, 40 to a row, 8 m square.
const E_LO = 2_600_000;
const N_LO = 1_200_000;
const CLUSTER = { xmin: E_LO + 8_000, ymin: N_LO, xmax: E_LO + 8_398, ymax: N_LO + 248 };
/** Row 11500 (column 20 of row 12), whose covering struct is NULL: the square's own centre. */
const NULL_STRUCT = { id: "11500", x: E_LO + 8_000 + 20 * 10 + 4, y: N_LO + 12 * 10 + 4 };
const ELSEWHERE = { x: E_LO + 500, y: N_LO + 500 };
const PREDICATE = "id <> 12000 AND id <> 12001";

const STATUS_TIMEOUT_MS = 180_000;
const sha256 = (path) => createHash("sha256").update(readFileSync(path)).digest("hex");
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms)); // the poll's own interval only
class Void extends Error {}
const results = [];
function record(id, ok, expected, read) {
  results.push({ id, ok });
  console.log(`${id}  ${ok ? "PASS" : "FAIL"}  expected: ${expected}  ::  read: ${read}`);
}
async function waitFor(read, predicate, timeoutMs = STATUS_TIMEOUT_MS) {
  const start = Date.now();
  let last;
  while (Date.now() - start < timeoutMs) {
    last = await read();
    if (predicate(last)) return { ok: true, last };
    await sleep(100);
  }
  return { ok: false, last };
}
const statusText = (page) => page.evaluate(() => document.querySelector(".residency-status")?.textContent ?? null);
const currentView = (page) => page.evaluate(async () => (await window.__SPATIAL_E2E__.e2eReadWorkspace()).view);
async function quiet(consoleHandle, what) {
  const outcome = await waitForSettle(() => consoleHandle.renderTrace(), { quietMs: 3000, timeoutMs: 60_000 });
  if (!outcome.settled) throw new Void(`the render trace was not quiet for 3000ms within 60000ms (${what})`);
}
/** Quiet, then the status line matching `wanted`; the reading comes back either way, for the step to judge. */
async function atRest(page, consoleHandle, wanted, what) {
  await quiet(consoleHandle, what);
  const read = await waitFor(() => statusText(page), (t) => t !== null && wanted.test(t), 60_000);
  await quiet(consoleHandle, what);
  return { ok: read.ok && wanted.test((await statusText(page)) ?? ""), text: await statusText(page) };
}
async function open(page, consoleHandle, path, overChanges = false) {
  const outcome = overChanges ? await openOverChanges(page, path) : await page.evaluate((p) => window.__SPATIAL_E2E__.openPath(p), path);
  if (outcome?.kind !== "admitted") throw new Void(`openPath gave ${JSON.stringify(outcome)} for ${path}`);
  const painted = await waitFor(() => page.evaluate(async () => (await window.__SPATIAL_E2E__.capturePixels?.([]))?.nonBackgroundCount ?? 0).catch(() => 0), (n) => n > 0); // it throws while the canvas remounts
  if (!painted.ok) throw new Void(`no pixels after the open of ${path}`);
}
/** A camera move by the app's own seam; the zoom differs from the standing one, since deck drops an equal view state. */
async function moveTo(page, consoleHandle, x, y, zoom) {
  const moved = await page.evaluate(([tx, ty, z]) => window.__SPATIAL_E2E__.e2eSetViewState(tx, ty, z), [x, y, zoom]);
  if (!moved) throw new Void(`e2eSetViewState(${x}, ${y}, ${zoom}) did not apply`);
  await quiet(consoleHandle, `the move to ${x}, ${y} at zoom ${zoom}`);
}
/** The Console's `viewport_query` rows with `unplaced_rows` true, every group open, and its own label (which carries what it has dropped). */
async function unplacedQueries(page) {
  await page.evaluate(() => {
    const panel = document.querySelector(".console-disclosure");
    if (panel && panel.getAttribute("aria-expanded") !== "true") panel.click();
  });
  await page.evaluate(() => document.querySelectorAll('.console-group-header[aria-expanded="false"]').forEach((el) => el.click()));
  const read = await page.evaluate(() => ({
    label: document.querySelector(".console-disclosure")?.textContent ?? "",
    requests: [...document.querySelectorAll(".console-entry-class-a")]
      .filter((el) => el.querySelector(".console-entry-header")?.textContent === "viewport_query")
      .map((el) => el.querySelector(".console-request-text")?.textContent ?? ""),
  }));
  return { label: read.label, rows: read.requests.map((r) => JSON.parse(r)).filter((q) => q.unplaced_rows === true) };
}
async function hoverAtCentre(page, label) {
  const rect = await canvasRect(page);
  return hoverIdAfterBarrier(page, { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }, label);
}
const describeHover = (hover) => (hover.ok ? `id ${hover.last.id}` : `no id (${JSON.stringify(hover.last)})`);

async function clean(page, consoleHandle) {
  await open(page, consoleHandle, CLEAN);
  const first = await atRest(page, consoleHandle, COMPLETE, "E1's open");
  await moveTo(page, consoleHandle, NULL_STRUCT.x, NULL_STRUCT.y, 2);
  const there = await atRest(page, consoleHandle, COMPLETE, "E1 at the cluster");
  const hover = await hoverAtCentre(page, "E1");
  const held = await page.evaluate(() => window.__SPATIAL_E2E__.residentCounts());
  record("E1", first.ok && there.ok && hover.ok && hover.last.id === NULL_STRUCT.id, `the complete sentence, and at the cluster a pointer reads id ${NULL_STRUCT.id}`, `${describeHover(hover)}; status at the open ${JSON.stringify(first.text)}, there ${JSON.stringify(there.text)}; held ${JSON.stringify(held)}`);

  await moveTo(page, consoleHandle, ELSEWHERE.x, ELSEWHERE.y, 3);
  await moveTo(page, consoleHandle, NULL_STRUCT.x, NULL_STRUCT.y, 2.01);
  const back = await atRest(page, consoleHandle, COMPLETE, "E2 back at the cluster");
  const again = await hoverAtCentre(page, "E2");
  const queries = await unplacedQueries(page);
  record("E2", back.ok && again.ok && again.last.id === NULL_STRUCT.id && queries.rows.length === 1, `id ${NULL_STRUCT.id} again, and one viewport_query with unplaced_rows true`, `${describeHover(again)}; ${queries.rows.length} such queries; Console ${JSON.stringify(queries.label)}; status ${JSON.stringify(back.text)}`);
}

async function counted(page, consoleHandle) {
  // The observer records every status sentence once the line has been seen absent, so a sentence of the file open before cannot count.
  await page.evaluate(() => {
    window.__unplacedSeen = { absent: false, texts: [] };
    const look = () => {
      const text = document.querySelector(".residency-status")?.textContent ?? null;
      const seen = window.__unplacedSeen;
      if (text === null) seen.absent = true;
      else if (seen.absent && seen.texts.at(-1) !== text) seen.texts.push(text);
    };
    new MutationObserver(look).observe(document.body, { subtree: true, childList: true, characterData: true });
    look();
  });
  await open(page, consoleHandle, COUNTED);
  const three = countSentence(3n);
  await atRest(page, consoleHandle, three, "E3's open");
  const view = await currentView(page);
  await moveTo(page, consoleHandle, view.centre[0] + 200, view.centre[1], view.zoom + 0.5);
  await moveTo(page, consoleHandle, view.centre[0], view.centre[1], view.zoom + 0.01);
  const rest = await atRest(page, consoleHandle, three, "E3 after the pan and the zoom");
  const seen = await page.evaluate(() => window.__unplacedSeen);
  if (!seen.absent || seen.texts.length === 0) throw new Void(`E3's observer saw no sentence of the counted file: ${JSON.stringify(seen)}`);
  const completeSeen = seen.texts.filter((t) => COMPLETE.test(t));
  // RECORDED MUTATION for E3 (M1). OBSERVED AT 4bc5056c5: in `decode` of src/streaming/wire.ts, the counted
  // terminal's `getBigUint64(1, false)` made `getBigUint64(1, true)`; `npm run e2e:unplaced-rows -- --only counted`
  // then failed E3, the status at rest reading "216172782113783808 rows could not be read and are not drawn.", and
  // E4 too, reading 72057594037927936. Reverted by checkout.
  record("E3", completeSeen.length === 0 && hasCountSentence(3n) && rest.ok, `the complete sentence never, and at rest ${JSON.stringify(sentence({ unread: 3n, more: false }))}`, `complete sentence seen ${completeSeen.length} times ${JSON.stringify(completeSeen.slice(0, 1))}; status ${JSON.stringify(rest.text)}; product has a count sentence: ${hasCountSentence(3n)}`);

  await page.fill("input.filter-predicate", PREDICATE);
  await page.click("button.filter-apply");
  const one = countSentence(1n);
  const after = await atRest(page, consoleHandle, one, "E4's Apply");
  const queries = await unplacedQueries(page);
  const filtered = queries.rows.filter((q) => q.filter?.predicate === PREDICATE);
  record("E4", filtered.length === 1 && hasCountSentence(1n) && after.ok, `one viewport_query with unplaced_rows true and the filter, and at rest ${JSON.stringify(sentence({ unread: 1n, more: false }))}`, `${filtered.length} such queries (${queries.rows.length} with any filter); Console ${JSON.stringify(queries.label)}; status ${JSON.stringify(after.text)}`);
}

async function shownView(page, consoleHandle) {
  const traceStart = consoleHandle.renderTrace().length;
  await open(page, consoleHandle, CLEAN, ONLY === null); // in a whole run it opens over changes, E4's Apply, so the app asks first
  const fitted = await currentView(page);
  const rest = await atRest(page, consoleHandle, COMPLETE, "E5's open");
  const settled = await currentView(page);
  const viewLines = consoleHandle.renderTrace().slice(traceStart).filter((e) => e.text.includes("view-state")).length;
  const same = JSON.stringify(fitted) === JSON.stringify(settled);
  await page.locator("button", { hasText: "Zoom to layer" }).first().click();
  await quiet(consoleHandle, "E5's Zoom to layer");
  const zoomed = await currentView(page);
  const rect = await canvasRect(page);
  const half = [rect.width / 2 / 2 ** zoomed.zoom, rect.height / 2 / 2 ** zoomed.zoom];
  const holds = zoomed.centre[0] - half[0] <= CLUSTER.xmin && zoomed.centre[0] + half[0] >= CLUSTER.xmax && zoomed.centre[1] - half[1] <= CLUSTER.ymin && zoomed.centre[1] + half[1] >= CLUSTER.ymax;
  record("E5", rest.ok && same && holds, "the shown view the same before and after the statement's rows; Zoom to layer then takes in the cluster", `view same: ${same} (${JSON.stringify(fitted)} then ${JSON.stringify(settled)}, ${viewLines} view-state lines since the open); after Zoom to layer the view holds the cluster: ${holds} (${JSON.stringify(zoomed)}, half extent ${JSON.stringify(half)}); status at rest ${JSON.stringify(rest.text)}`);
}

async function main() {
  const groups = { clean, counted, view: shownView };
  if (ONLY !== null && !(ONLY in groups)) {
    console.error("unplaced-rows: --only clean|counted|view");
    process.exit(2);
  }
  if (!existsSync(CLEAN) || !existsSync(COUNTED)) {
    console.error("unplaced-rows: fixtures missing; run: cargo test --locked -p spatial-kernel --test manual_walkthrough_fixtures -- --ignored --nocapture generate_the_unplaced_");
    process.exit(2);
  }
  const before = [sha256(CLEAN), sha256(COUNTED)];
  console.log(`unplaced-rows: run folder ${RUN}; sha256 before: clean ${before[0]}, counted ${before[1]}`);
  let session;
  try {
    session = await attachOrLaunch();
  } catch (e) {
    console.error(`unplaced-rows: the app did not come up: ${e.message}`);
    process.exit(3);
  }
  if (!session.launched) {
    console.error(`unplaced-rows: an app is already listening on CDP port ${CDP_PORT}; stop it and run again.`);
    await session.browser.close().catch(() => {});
    process.exit(2);
  }
  let code = 0;
  try {
    const { page } = session;
    const consoleHandle = attachConsole(page);
    const ready = await waitFor(() => page.evaluate(() => typeof window.__SPATIAL_E2E__?.openPath === "function" && typeof window.__SPATIAL_E2E__?.e2eReadWorkspace === "function").catch(() => false), (v) => v === true, 90_000); // the dev server may reload the page once
    if (!ready.ok) throw new Void("the e2e hooks were not registered within 90000ms");
    for (const [name, group] of Object.entries(groups)) if (ONLY === null || ONLY === name) await group(page, consoleHandle);
  } catch (e) {
    console.error(`unplaced-rows: ${e instanceof Void ? "VOID" : "ERROR"}: ${e.stack ?? e.message}`);
    code = 2;
  } finally {
    await session.stop();
  }
  const after = [sha256(CLEAN), sha256(COUNTED)];
  const unchanged = JSON.stringify(before) === JSON.stringify(after);
  console.log(`unplaced-rows: sha256 after: clean ${after[0]}, counted ${after[1]} (unchanged: ${unchanged})`);
  const failed = results.filter((r) => !r.ok).map((r) => r.id);
  console.log(`unplaced-rows: ${results.length - failed.length} passed, ${failed.length} failed${failed.length ? ` (${failed.join(", ")})` : ""}, of ${results.length} steps run`);
  process.exit(code || (failed.length || !unchanged ? 1 : 0));
}
await main();
