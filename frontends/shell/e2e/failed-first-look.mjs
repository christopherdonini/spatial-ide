#!/usr/bin/env node
// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors
// E2E (governance/forms/frontends/A-FAILED-FIRST-LOOK-THE-THREE-UNTRUE-SENTENCES-PREREGISTRATION.md section 5): what the status bar says after a first load that failed, in a file opened directly and in a project, and after the open has ended;
// real WebView2, run as `node e2e/failed-first-look.mjs --at base|head` from frontends/shell. `--at` names the form's column the run is compared with: `base` is the sentences before the change, `head` the ones after it.
// The fixture is `broken-first-row.parquet` (5,000 points; row 0 is a point cut short, its box 1 km west of the others), made by
//   cargo test --locked -p spatial-kernel --test manual_walkthrough_fixtures generate_the_broken_first_row_fixture -- --ignored --nocapture
// into this checkout's target/fixtures/manual-walkthrough; `--fixture <path>` names another copy. The suite never writes the fixture or `filter-zoned.parquet`: it copies each into its own run folder under the OS temp folder (the run's folder),
// where the app's store (`spatial-store`), the records and the audit log (`SPATIAL_IDE_AUDIT_LOG`, when the environment sets none) also lie.
// Steps, each read from `.residency-status` (the line) and compared with the column named by `--at`:
//   E1 opens the scratch copy of the fixture through `openPath`: the first look fails at row 0, nothing is drawn. Base and head: the file sentence (W1).
//   E2 applies `id > 0` (the filter leaves row 0 out, so the look reads whole): the complete sentence. Base and head the same.
//   E3 clears the filter (the look fails again, now with a grid): the view sentence (W2). Base and head the same.
//   E4 saves the project into the folder that holds the scratch copy; opens `filter-zoned.parquet`; opens the project through `e2eOpenProjectFolder` (each open waits for the close of the one before it, a `close_dataset` row at `ok` in the Console as `reopen.mjs` waits at its R5);
//      opens `filter-zoned.parquet`; opens the project again; then clears. Both project opens must be admitted. Base: W1 at each of the three readings. Head: the project sentence (PS) at each.
//   E5 touches the modification time of the scratch copy while the map is idle, as `source-watch-idle.mjs` does (no byte changes, the suite makes no request after it) and waits for `.canvas-session-ended`. Base: W1 stands beside it. Head: the line is gone.
// Option `--strip none|shown` adds three readings of the attention strip (`.canvas-refusal[role="alert"]`), each taken at the end of the step it is named after, E-B1 after E1 (the strip), E-B2 after E2, E-B3 after E3: `none` expects nothing on the strip at each (the base), `shown` expects E-B1 one report (LF-1, `engine.wkb`, a message beginning `wkb: `), E-B2 an empty strip, E-B3 one report again. Without the option they are not read.
// Exit 0 when all five steps meet their column, 1 when one does not, 2 when the run is VOID (an open refused, a save not asked, a bound that ran out before a step could read), 3 when the app did not come up (a warm-up).
// The sha256 of the fixture and of the scratch copy is printed before and after each try; the two pairs must be equal (check (e)).
// Page members called: `window.__SPATIAL_E2E__.openPath`, `e2eSaveProjectToFolder`, `e2eOpenProjectFolder`, `capturePixels`; the rest is DOM reads and clicks. It proves no docs/08 figure, nothing on macOS or Linux and no timing; every wait is a harness bound on readiness (ADR-018).
// This file is ASCII; the curved apostrophe of the sentences is written as an escape.
import { createHash } from "node:crypto";
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, utimesSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// `LOCALAPPDATA` and the audit log must be in place before `lib.mjs` reads the environment for the spawn it makes.
const RUN = mkdtempSync(join(realpathSync.native(tmpdir()), "spatial-failed-first-look-"));
const STORE = join(RUN, "spatial-store");
mkdirSync(STORE, { recursive: true });
process.env.LOCALAPPDATA = STORE;
if (process.env.SPATIAL_IDE_AUDIT_LOG === undefined) process.env.SPATIAL_IDE_AUDIT_LOG = join(RUN, "audit.jsonl");
const { attachOrLaunch, attachConsole, waitForSettle, CDP_PORT } = await import("./lib.mjs");

const HERE = dirname(fileURLToPath(import.meta.url));
const argv = process.argv.slice(2);
const argOf = (name) => (argv.indexOf(name) !== -1 ? argv[argv.indexOf(name) + 1] : undefined);
const AT = argOf("--at");
const STRIP = argOf("--strip");

// The strip's readings (the failed-load form, section 5): the elements `.canvas-refusal[role="alert"]`, each as its text. `--strip none|shown` names the prediction E-B1 to E-B5 are compared with: `none` is the base (nothing on the strip), `shown` the head.
const LF1 = "A load of the map\u2019s data stopped, because a row it read cannot be loaded. Any load that reads this row stops in the same way. A filter that leaves this row out can let the rest load.";
const stripTexts = (page) => page.evaluate(() => [...document.querySelectorAll('.canvas-refusal[role="alert"]')].map((el) => el.textContent ?? ""));
/** One report: LF-1, the code `engine.wkb`, a message that begins `wkb: `, then the button's `Dismiss`, and no `Raised` line (an S-5 line). */
const isWkbReport = (text) => text.startsWith(LF1 + "engine.wkb" + "wkb: ") && text.endsWith("Dismiss") && !text.includes("Raised");
const FIXTURE = argOf("--fixture") ?? join(HERE, "..", "..", "..", "target", "fixtures", "manual-walkthrough", "broken-first-row.parquet");
// Read only: the main checkout's fixture, as `reopen.mjs` takes it; the suite copies it into its own folder and never writes it.
const ZONED = "C:\\dev\\spatial-ide\\target\\fixtures\\manual-walkthrough\\filter-zoned.parquet";
const PROJECT_FOLDER = join(RUN, "project");
const OTHER_FOLDER = join(RUN, "other");
const COPY = join(PROJECT_FOLDER, "first-row.parquet");
const OTHER = join(OTHER_FOLDER, "zoned.parquet");

// The sentences, restated (an e2e module imports no product constant); the curved apostrophe is U+2019.
const W1 = "The map couldn\u2019t load data from this file. Reopen the file to try again.";
const W2 = "The map couldn\u2019t load data for this view. Pan or zoom to try again.";
const PS = "The map couldn\u2019t load data from this file. To try again, open another file or project, then open this project again.";
const COMPLETE = "Showing all features in view.";
const PREDICTED = {
  E1: { base: W1, head: W1 },
  E2: { base: COMPLETE, head: COMPLETE },
  E3: { base: W2, head: W2 },
  E4: { base: W1, head: PS },
  E5: { base: `${W1} beside .canvas-session-ended`, head: "no line beside .canvas-session-ended" },
};

const MOUNT_READY_TIMEOUT_MS = 90_000;
const STATUS_TIMEOUT_MS = 180_000;
const IDLE_END_WAIT_TIMEOUT_MS = 60_000;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const sha256 = (path) => createHash("sha256").update(readFileSync(path)).digest("hex");
class Void extends Error {}
const results = [];
function record(id, ok, expected, read) {
  results.push({ id, ok });
  console.log(`${id}  ${ok ? "PASS" : "FAIL"}  column ${AT}: ${JSON.stringify(expected)}  ::  read: ${read}`);
}
async function waitFor(what, read, predicate, timeoutMs, pollMs = 100) {
  const start = Date.now();
  let last;
  while (Date.now() - start < timeoutMs) {
    try {
      last = await read();
      if (predicate(last)) return { ok: true, last };
    } catch (e) {
      last = { readFailed: e.message };
    }
    await sleep(pollMs);
  }
  return { ok: false, last };
}
const must = (waited, what, timeoutMs) => {
  if (!waited.ok) throw new Void(`waited ${timeoutMs}ms for ${what}; the last reading was ${JSON.stringify(waited.last)}`);
  return waited.last;
};
const statusText = (page) => page.evaluate(() => document.querySelector(".residency-status")?.textContent ?? null);
const endedShown = (page) => page.evaluate(() => document.querySelector(".canvas-session-ended") !== null);
async function quiet(consoleHandle, what) {
  const outcome = await waitForSettle(() => consoleHandle.renderTrace(), { quietMs: 3000, timeoutMs: 60_000 });
  if (!outcome.settled) throw new Void(`the render trace was not quiet for 3000ms within 60000ms (${what})`);
}
/** The Console as the page shows it, expanded with every group open (as `reopen.mjs` reads it): the label, and every row in order. */
async function readConsole(page) {
  await page.evaluate(() => {
    const panel = document.querySelector(".console-disclosure");
    if (panel && panel.getAttribute("aria-expanded") !== "true") panel.click();
  });
  await page.evaluate(() => document.querySelectorAll('.console-group-header[aria-expanded="false"]').forEach((el) => el.click()));
  return page.evaluate(() => ({
    rows: [...document.querySelectorAll(".console-entry")].map((el) => ({
      header: el.querySelector(".console-entry-header")?.textContent ?? el.querySelector(".console-entry-prose")?.textContent ?? null,
      request: el.querySelector(".console-request-text")?.textContent ?? null,
      outcome: el.querySelector(".console-outcome")?.textContent ?? null,
    })),
  }));
}
const closedTexts = (reading) => reading.rows.filter((row) => row.header === "close_dataset").map((row) => row.request);
/** Waits for a `close_dataset` row at `ok` whose request text is not among `known` (read before the open), so no older row's staying in the ring matters. */
async function waitClosed(page, known, what) {
  const waited = await waitFor(
    `a new close_dataset row at ok (${what})`,
    async () => { const r = await readConsole(page); return r.rows.find((row) => row.header === "close_dataset" && row.outcome === "ok" && !known.includes(row.request)) ?? null; },
    (row) => row !== null,
    30_000,
    300
  );
  must(waited, `a new close_dataset row at ok (${what})`, 30_000);
}
const firstPixels = async (page) => must(await waitFor("the first pixels", () => page.evaluate(async () => (await window.__SPATIAL_E2E__.capturePixels([])).nonBackgroundCount), (n) => n > 0, 60_000, 500), "the first pixels", 60_000);

/** Opens another file (the scratch copy of `filter-zoned.parquet`) and waits for the close of the open before it. */
async function openOther(page, consoleHandle, what) {
  const known = closedTexts(await readConsole(page));
  const outcome = await page.evaluate((p) => window.__SPATIAL_E2E__.openPath(p), OTHER);
  if (outcome?.kind !== "admitted") throw new Void(`openPath(${what}) returned ${JSON.stringify(outcome)}, expected {kind:"admitted"}`);
  await waitClosed(page, known, `${what}: the close of the open before it`);
  await firstPixels(page);
  await quiet(consoleHandle, `after ${what}`);
}
/** Opens the project and waits for the line the failed first load gives. */
async function openProject(page, consoleHandle, what) {
  const answer = await page.evaluate((f) => window.__SPATIAL_E2E__.e2eOpenProjectFolder(f), PROJECT_FOLDER);
  if (answer !== "admitted") throw new Void(`${what}: e2eOpenProjectFolder answered ${JSON.stringify(answer)}, expected "admitted" (an open of E4 refused)`);
  const waited = await waitFor("a status line after the project's open", () => statusText(page), (t) => t !== null, STATUS_TIMEOUT_MS);
  await quiet(consoleHandle, `after ${what}`);
  return waited.ok ? await statusText(page) : `(none within ${STATUS_TIMEOUT_MS}ms)`;
}

/** E-B1 to E-B3: with `--strip none` the strip holds nothing; with `shown` it holds what `shownCheck` accepts; without the option nothing is read. */
async function recordStrip(id, page, shownCheck, shownWords) {
  if (STRIP === undefined) return;
  const texts = await stripTexts(page);
  const ok = STRIP === "none" ? texts.length === 0 : shownCheck(texts);
  record(id, ok, STRIP === "none" ? "nothing on the strip" : shownWords, `strip: ${JSON.stringify(texts)}`);
}

async function run(page, consoleHandle) {
  await waitFor("the app header and the hooks", () => page.evaluate(() => document.querySelector(".app-header") !== null && ["openPath", "e2eSaveProjectToFolder", "e2eOpenProjectFolder"].every((h) => typeof window.__SPATIAL_E2E__?.[h] === "function")), (r) => r === true, MOUNT_READY_TIMEOUT_MS, 300)
    .then((w) => must(w, "the app header and the hooks", MOUNT_READY_TIMEOUT_MS));
  // E1
  const outcome = await page.evaluate((p) => window.__SPATIAL_E2E__.openPath(p), COPY);
  if (outcome?.kind !== "admitted") throw new Void(`openPath(the scratch copy) returned ${JSON.stringify(outcome)}, expected {kind:"admitted"}`);
  let waited = await waitFor("a status line after the open", () => statusText(page), (t) => t !== null, STATUS_TIMEOUT_MS);
  const first = waited.last;
  await quiet(consoleHandle, "after E1");
  let read = await statusText(page);
  record("E1", read === PREDICTED.E1[AT], PREDICTED.E1[AT], `${JSON.stringify(read)} (first reading ${JSON.stringify(first)})`);
  await recordStrip("E-B1", page, (t) => t.length === 1 && isWkbReport(t[0]), "one report: LF-1, engine.wkb, a message beginning wkb: ");
  // E2
  await page.fill("input.filter-predicate", "id > 0");
  await page.click("button.filter-apply");
  waited = await waitFor("the complete sentence", () => statusText(page), (t) => t !== null && t.startsWith(COMPLETE), STATUS_TIMEOUT_MS);
  await quiet(consoleHandle, "after E2");
  read = await statusText(page);
  record("E2", read !== null && read.startsWith(PREDICTED.E2[AT]), PREDICTED.E2[AT], `${JSON.stringify(read)}`);
  await recordStrip("E-B2", page, (t) => t.length === 0, "the strip is empty");
  // E3
  await page.click("button.filter-clear");
  waited = await waitFor("the view sentence", () => statusText(page), (t) => t === W2, STATUS_TIMEOUT_MS);
  await quiet(consoleHandle, "after E3");
  read = await statusText(page);
  record("E3", read === PREDICTED.E3[AT], PREDICTED.E3[AT], `${JSON.stringify(read)}`);
  await recordStrip("E-B3", page, (t) => t.length === 1 && isWkbReport(t[0]), "one report again");
  // E4
  const saved = await page.evaluate((f) => window.__SPATIAL_E2E__.e2eSaveProjectToFolder(f), PROJECT_FOLDER);
  if (saved !== "asked") throw new Void(`e2eSaveProjectToFolder answered ${JSON.stringify(saved)}, expected "asked" (E3 left no view to save, or the project was not written)`);
  await openOther(page, consoleHandle, "filter-zoned.parquet (first)");
  const readings = [];
  readings.push(await openProject(page, consoleHandle, "the project (first)"));
  await openOther(page, consoleHandle, "filter-zoned.parquet (second)");
  readings.push(await openProject(page, consoleHandle, "the project (second)"));
  await page.click("button.filter-clear");
  await sleep(1000);
  await quiet(consoleHandle, "after E4's Clear");
  readings.push(await statusText(page));
  record("E4", readings.every((r) => r === PREDICTED.E4[AT]), PREDICTED.E4[AT], `after the first project open ${JSON.stringify(readings[0])}; after the second ${JSON.stringify(readings[1])}; after the Clear ${JSON.stringify(readings[2])}`);
  // E5
  const copyBefore = sha256(COPY);
  const later = new Date(Date.now() + 120_000);
  utimesSync(COPY, later, later);
  if (sha256(COPY) !== copyBefore) throw new Void("the scratch copy's bytes changed by the touch");
  waited = await waitFor(".canvas-session-ended", () => endedShown(page), (v) => v === true, IDLE_END_WAIT_TIMEOUT_MS, 250);
  if (!waited.ok) {
    record("E5", false, PREDICTED.E5[AT], `.canvas-session-ended did not appear within ${IDLE_END_WAIT_TIMEOUT_MS}ms of the touch; the line reads ${JSON.stringify(await statusText(page))}`);
  } else {
    await quiet(consoleHandle, "after E5's end");
    read = await statusText(page);
    const ok = AT === "base" ? read === W1 : read === null;
    record("E5", ok, PREDICTED.E5[AT], `.canvas-session-ended shown; the line reads ${JSON.stringify(read)}`);
  }
}

async function main() {
  if (STRIP !== undefined && STRIP !== "none" && STRIP !== "shown") {
    console.error("failed-first-look: --strip none|shown");
    process.exit(2);
  }
  if (AT !== "base" && AT !== "head") {
    console.error("failed-first-look: --at base|head is required");
    process.exit(2);
  }
  if (!existsSync(FIXTURE) || !existsSync(ZONED)) {
    console.error(`failed-first-look: fixture missing: ${!existsSync(FIXTURE) ? FIXTURE : ZONED}\nRegenerate with: cargo test --locked -p spatial-kernel --test manual_walkthrough_fixtures generate_the_broken_first_row_fixture -- --ignored --nocapture`);
    process.exit(2);
  }
  mkdirSync(PROJECT_FOLDER, { recursive: true });
  mkdirSync(OTHER_FOLDER, { recursive: true });
  copyFileSync(FIXTURE, COPY);
  copyFileSync(ZONED, OTHER);
  const before = { fixture: sha256(FIXTURE), copy: sha256(COPY) };
  console.log(`failed-first-look --at ${AT}: run folder ${RUN}; fixture ${FIXTURE}; sha256 before: fixture ${before.fixture}, scratch copy ${before.copy}`);
  let session;
  try {
    session = await attachOrLaunch();
  } catch (e) {
    console.error(`failed-first-look: the app did not come up: ${e.message}`);
    process.exit(3);
  }
  if (!session.launched) {
    console.error(`failed-first-look: an app is already listening on CDP port ${CDP_PORT}, started with another LOCALAPPDATA; stop it and run again.`);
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
  const after = { fixture: sha256(FIXTURE), copy: sha256(COPY) };
  console.log(`sha256 after: fixture ${after.fixture}, scratch copy ${after.copy}; fixture equal ${after.fixture === before.fixture}, scratch copy equal ${after.copy === before.copy}`);
  console.log(`the run folder is kept: ${RUN}`);
  if (voided) { console.log(`\nVOID  ${voided} -- not a PASS (steps recorded before it: ${results.length})`); process.exit(2); }
  const failed = results.filter((r) => !r.ok);
  const unchanged = after.fixture === before.fixture && after.copy === before.copy;
  console.log(`\n==== ${results.length - failed.length}/${results.length} PASS${unchanged ? "" : "; the sha256 pairs differ"} ====`);
  if (failed.length) console.log("FAILED:", failed.map((f) => f.id).join("; "));
  process.exit(failed.length || !unchanged ? 1 : 0);
}
await main();
