#!/usr/bin/env node
// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

// E2E TEST SURFACE (e2e/README.md) -- E2E-1 of governance/forms/engine/WIDE-DECIMAL-ABOVE-PRECISION-38-SET-ASIDE-BY-NAME-FULL-PREREGISTRATION.md section 4, on real WebView2: a file whose
// column `d` is declared a decimal of precision 39 is opened, and the app sets that column aside by name.
//
//   E-OPEN    `wide-decimal.parquet` (fixture W: five polygons, `k` an integer, `zone` text, `d` decimal(39, 0)) is opened. In the command bar the field list after `@` shows `d` with its type
//             `Decimal256(39, 0)`. A feature inspected on the map shows, in the Feature tab, a line that names `d` among the fields not shown. The Table has no `d` column and has `k`.
//             Colour by does not offer `d`, and does offer `zone`.
//   E-FILTER  The condition `"d" = 1` is refused with its code, `skp.filter_column_not_filterable`, shown in the bar. `"k" = 3` applies.
//   E-REOPEN  A project saved with the condition `"k" = 3` is edited by bytes to `"d" = 1`, as `reopen.mjs`'s E-REFUSED edits its clause, and reopened through the window. The reopen is admitted, the
//             first look is refused with the same code, and the filter panel says the saved filter was not applied. The strip, the filter panel's line and the Feature tab are each recorded whole
//             in the step's note (ADV-2026-12-18-51 item 7); the strip's code and the panel's line are asserted, the Feature tab's text is recorded and not asserted.
//
// The fixture's sha256 is read before the run and after it and must be equal. Every wait is a harness bound on a condition, never a claim about how long anything takes (ADR-018).
// The folders and the store are scratch folders under the OS temp folder, removed at the end, a failing run included; the suite launches its own app and refuses one already listening, as `reopen.mjs` does.
//
// RECORDED MUTATIONS: E2E-1's mutation is its red run on main at R2 of the form, its failure recorded by name at E-OPEN. It is not run again under R4.
//
// Not claimed: values, a nested decimal's own type, or any timing.

import { createHash } from "node:crypto";
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// `LOCALAPPDATA` must be in place before `lib.mjs` reads the environment for the spawn it makes.
const TEMP_BASE = realpathSync.native(tmpdir());
const SCRATCH = mkdtempSync(join(TEMP_BASE, "spatial-wide-decimal-"));
const FOLDER_W = mkdtempSync(join(TEMP_BASE, "spatial-wide-decimal-project-"));
process.env.LOCALAPPDATA = SCRATCH;

const { attachOrLaunch, attachConsole, waitForSettle, CDP_PORT, canvasRect, bufferPointToCss, findInteriorCandidate, hoverIdAfterBarrier } = await import("./lib.mjs");

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = join(HERE, "out");
// Read only: the generator's output (`cargo test -p spatial-kernel --test manual_walkthrough_fixtures generate_the_wide_decimal_fixture -- --ignored --nocapture`), copied by the suite and never written.
const FIXTURE = process.env.SPATIAL_E2E_WIDE_DECIMAL_FIXTURE ?? "C:\\dev\\spatial-ide\\target\\fixtures\\manual-walkthrough\\wide-decimal.parquet";
const REGEN_COMMAND = "cargo test -p spatial-kernel --test manual_walkthrough_fixtures generate_the_wide_decimal_fixture -- --ignored --nocapture";

const BAR = ".command-input";
const MOUNT_READY_TIMEOUT_MS = 90_000;
const WIDE_TYPE = "Decimal256(39, 0)";
const REFUSAL_CODE = "skp.filter_column_not_filterable";
const CLAUSE_K = `"k" = 3`;
const CLAUSE_D = `"d" = 1`;
const HOOKS = ["openPath", "e2eSaveProjectToFolder", "e2eOpenProjectFolder", "e2eReadWorkspace"];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const sha256 = (path) => createHash("sha256").update(readFileSync(path)).digest("hex");

function dropFolders() {
  for (const path of [FOLDER_W, SCRATCH]) {
    try {
      rmSync(path, { recursive: true, force: true, maxRetries: 10, retryDelay: 500 });
    } catch (e) {
      console.error(`wide-decimal: could not remove ${path}: ${e.message}`);
    }
  }
}

function withTimeout(promise, ms, stepId) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(`${stepId}: timed out after ${ms}ms`)), ms);
    Promise.resolve(promise).then(
      (value) => (clearTimeout(timer), resolve(value)),
      (err) => (clearTimeout(timer), reject(err))
    );
  });
}

/** Polls `read` until `predicate` holds. The bound is a readiness gate; its failure names what was waited for and the last reading. */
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
  throw new Error(`waited ${timeoutMs}ms for ${what}; the last reading was ${JSON.stringify(last)}`);
}

async function settle(consoleHandle, what) {
  const outcome = await waitForSettle(() => consoleHandle.renderTrace(), { quietMs: 3000, timeoutMs: 45_000 });
  if (!outcome.settled) throw new Error(`the render trace was not quiet for 3000ms within 45000ms (${what})`);
}

/** Opens `path` as `reopen.mjs`'s `openFile` does: admitted, the Save control, the first pixels, a quiet render trace. */
async function openFile(page, consoleHandle, path, what) {
  const outcome = await page.evaluate((p) => window.__SPATIAL_E2E__.openPath(p), path);
  if (outcome.kind !== "admitted") throw new Error(`openPath(${what}) returned ${JSON.stringify(outcome)}, expected {kind:"admitted"}`);
  await waitFor("the Save control", () => page.evaluate(() => document.querySelector("button.save-project") !== null), (v) => v, 60_000);
  await waitFor("the first pixels", () => page.evaluate(async () => (await window.__SPATIAL_E2E__.capturePixels([])).nonBackgroundCount), (n) => n > 0, 60_000, 500);
  await settle(consoleHandle, `after ${what}'s first look`);
}

/** One `/filter` condition typed and sent; what the bar then shows: whether it cleared, a refusal's code, or a note's line. */
async function sendCondition(page, condition) {
  await page.focus(BAR);
  await page.fill(BAR, `/filter ${condition}`);
  await sleep(250);
  await page.keyboard.press("Enter");
  return waitFor(
    `the bar's answer to /filter ${condition}`,
    () => page.evaluate((selector) => ({ cleared: document.querySelector(selector).value === "", code: document.querySelector(".command-result .admission-refusal-code")?.textContent ?? null, line: document.querySelector(".command-note:not(.command-result)")?.textContent ?? null }), BAR),
    (o) => o.cleared || o.code !== null || o.line !== null,
    30_000
  );
}

const readCards = (page) =>
  page.evaluate(() => ({
    texts: [...document.querySelectorAll(".clause-card .clause-text")].map((e) => e.textContent),
    applied: document.querySelector(".filter-active")?.textContent ?? null,
  }));

/** Hovers the interior candidate of the current frame (both buffer row orders are tried) until an id is confirmed, then clicks it, as `attributes.mjs` does, and returns the Feature tab's reading. */
async function inspectOneFeature(page) {
  await page.locator(".tool-switch-button", { hasText: "Navigate" }).click();
  await page.evaluate(() => document.getElementById("inspector-tab-feature")?.click());
  const rect = await canvasRect(page);
  const { candidate, bufferWidth: bw, bufferHeight: bh } = await findInteriorCandidate(page);
  for (const flip of [true, false]) {
    const exact = bufferPointToCss(candidate, rect, bw, bh, flip);
    const css = { x: Math.round(exact.x), y: Math.round(exact.y) };
    const hover = await hoverIdAfterBarrier(page, css, "wide-decimal");
    if (!hover.ok) continue;
    await page.mouse.click(css.x, css.y);
    return waitFor(
      "the Feature tab to show an inspected feature",
      () => page.evaluate(() => ({ id: document.querySelector(".feature-id")?.textContent ?? null, unprojected: document.querySelector(".feature-attributes-unprojected")?.textContent ?? null, whole: document.querySelector(".feature-tab")?.textContent ?? null })),
      (t) => t.id !== null,
      10_000
    );
  }
  throw new Error("no hover at the interior candidate confirmed a feature id, in either buffer row order");
}

async function stepOpen(page, consoleHandle) {
  const data = join(FOLDER_W, "wide-decimal.parquet");
  copyFileSync(FIXTURE, data);
  await openFile(page, consoleHandle, data, "fixture W");
  // The field list after `@`.
  await page.focus(BAR);
  await page.fill(BAR, "/filter @d");
  await sleep(400);
  const options = await page.evaluate(() => [...document.querySelectorAll(".command-list .command-option")].map((li) => ({ name: li.querySelector(".command-field-name")?.textContent ?? null, type: li.querySelector(".command-field-type")?.textContent ?? null })));
  const field = options.find((o) => o.name === "d");
  if (field === undefined) throw new Error(`E-OPEN: /filter @d lists ${JSON.stringify(options)}, expected the field d among them`);
  if (field.type !== WIDE_TYPE) throw new Error(`E-OPEN: the field list shows d with the type ${JSON.stringify(field.type)}, expected ${JSON.stringify(WIDE_TYPE)}`);
  await page.fill(BAR, "");
  // The Feature tab's line, for an inspected feature.
  const tab = await inspectOneFeature(page);
  if (tab.unprojected === null || !/(^|[ ,])d([,.]|$)/.test(tab.unprojected.replace(/^Fields not shown in this view: /, ""))) throw new Error(`E-OPEN: the Feature tab's line reads ${JSON.stringify(tab.unprojected)}, expected it to name d`);
  // The Table.
  await page.evaluate(() => document.getElementById("activity-tab-table")?.click());
  const headers = await waitFor("the Table's column headers", () => page.evaluate(() => [...document.querySelectorAll('[role="columnheader"]')].map((e) => e.textContent)), (h) => h.length > 0, 30_000);
  if (headers.includes("d") || !headers.includes("k")) throw new Error(`E-OPEN: the Table's columns read ${JSON.stringify(headers)}, expected k and not d`);
  // Colour by.
  await page.click("#inspector-tab-style");
  if (!(await page.evaluate(() => document.querySelector(".style-disclosure")?.getAttribute("aria-expanded") === "true"))) await page.click(".style-disclosure");
  const choices = await waitFor("the Colour by choices", () => page.evaluate(() => [...document.querySelectorAll("select.style-colour-column option")].map((o) => o.value)), (c) => c.length > 1, 15_000);
  if (choices.includes("d") || !choices.includes("zone")) throw new Error(`E-OPEN: Colour by offers ${JSON.stringify(choices)}, expected zone and not d`);
  return `the field list shows d as ${field.type}; the Feature tab's line reads ${JSON.stringify(tab.unprojected)}; the Table's columns ${JSON.stringify(headers)}; Colour by offers ${JSON.stringify(choices)}`;
}

async function stepFilter(page) {
  await page.click("#inspector-tab-layer");
  const refused = await sendCondition(page, CLAUSE_D);
  if (refused.code !== REFUSAL_CODE) throw new Error(`E-FILTER: the bar showed ${JSON.stringify(refused)} for ${CLAUSE_D}, expected the refusal code ${REFUSAL_CODE}`);
  await page.fill(BAR, "");
  const applied = await sendCondition(page, CLAUSE_K);
  if (!applied.cleared) throw new Error(`E-FILTER: ${CLAUSE_K} was not applied (${JSON.stringify(applied)})`);
  const cards = await waitFor(`the card ${CLAUSE_K} applied`, () => readCards(page), (c) => c.texts.length === 1 && c.texts[0] === CLAUSE_K && c.applied === `Applied: ${CLAUSE_K}`, 30_000);
  return `${CLAUSE_D} was refused as ${refused.code}; ${CLAUSE_K} applied (${JSON.stringify(cards)})`;
}

async function stepReopen(page, consoleHandle) {
  // The saved clause is `"k" = 3`, applied by E-FILTER; the project is saved into its own folder through the hook.
  const saved = await withTimeout(page.evaluate((f) => window.__SPATIAL_E2E__.e2eSaveProjectToFolder(f), FOLDER_W), 60_000, "e2eSaveProjectToFolder");
  if (saved !== "asked") throw new Error(`E-REOPEN: the first e2eSaveProjectToFolder answered ${JSON.stringify(saved)}, expected "asked"`);
  // Another file is opened, so the window's open no longer holds the project's lock (as `reopen.mjs`'s E-REFUSED does).
  await openFile(page, consoleHandle, FIXTURE, "another file");
  // The clause's JSON-escaped text is replaced by bytes. It must stand in exactly two places: `workspace.filter.predicate` and `workspace.clauses[0].text`.
  const file = join(FOLDER_W, "project.spatial");
  const from = JSON.stringify(CLAUSE_K).slice(1, -1);
  const to = JSON.stringify(CLAUSE_D).slice(1, -1);
  const text = readFileSync(file).toString("latin1");
  const places = text.split(from).length - 1;
  if (places !== 2) throw new Error(`E-REOPEN: ${file} holds the clause ${from} in ${places} places, expected exactly 2`);
  writeFileSync(file, Buffer.from(text.split(from).join(to), "latin1"));
  const answer = await withTimeout(page.evaluate((f) => window.__SPATIAL_E2E__.e2eOpenProjectFolder(f), FOLDER_W), 90_000, "e2eOpenProjectFolder");
  if (answer !== "admitted") throw new Error(`E-REOPEN: the reopen answered ${JSON.stringify(answer)}, expected "admitted"`);
  const strip = await waitFor(
    "the first look's refusal in the canvas strip",
    () => page.evaluate(() => ({ code: document.querySelector(".canvas-refusal .admission-refusal-code")?.textContent ?? null, whole: document.querySelector(".canvas-refusal")?.textContent ?? null })),
    (s) => s.code !== null,
    60_000
  );
  if (strip.code !== REFUSAL_CODE) throw new Error(`E-REOPEN: the strip's code reads ${strip.code}, expected ${REFUSAL_CODE}`);
  await page.click("#inspector-tab-layer");
  const panel = await page.evaluate(() => ({ notApplied: document.querySelector(".filter-not-applied")?.textContent ?? null, applied: document.querySelector(".filter-active")?.textContent ?? null }));
  const expected = `Saved with the project, not applied to the map: ${CLAUSE_D}`;
  if (panel.notApplied !== expected) throw new Error(`E-REOPEN: the not-applied line reads ${JSON.stringify(panel.notApplied)}, expected ${JSON.stringify(expected)}`);
  if (panel.applied !== null) throw new Error(`E-REOPEN: the Applied line reads ${JSON.stringify(panel.applied)}, expected none`);
  await page.evaluate(() => document.getElementById("inspector-tab-feature")?.click());
  const feature = await page.evaluate(() => document.querySelector(".feature-tab")?.textContent ?? null);
  return `the reopen was admitted; the strip, whole: ${JSON.stringify(strip.whole)}; the filter panel's line: ${JSON.stringify(panel.notApplied)}; the Feature tab, whole: ${JSON.stringify(feature)}`;
}

async function main() {
  const watchdog = setTimeout(() => {
    console.error("wide-decimal: SPATIAL_E2E_DEADLINE_MS (default 900000) exceeded -- presumed hung, failing loudly");
    process.exit(2);
  }, Number(process.env.SPATIAL_E2E_DEADLINE_MS ?? 900_000));
  watchdog.unref();

  if (!existsSync(FIXTURE)) {
    console.error(`wide-decimal: fixture not found: ${FIXTURE}\nRegenerate with:\n  ${REGEN_COMMAND}`);
    process.exitCode = 1;
    dropFolders();
    return;
  }
  const hashBefore = sha256(FIXTURE);
  console.log(`wide-decimal: the store for this run is ${SCRATCH}; the project folder is ${FOLDER_W}; ${basename(FIXTURE)} sha256 ${hashBefore}`);
  let session;
  try {
    session = await attachOrLaunch();
  } catch (e) {
    console.error(`wide-decimal: could not attach to or launch the app: ${e.message}`);
    process.exitCode = 1;
    dropFolders();
    return;
  }
  const { page, launched } = session;
  if (!launched) {
    console.error(`wide-decimal: an app is already listening on CDP port ${CDP_PORT}, started with another LOCALAPPDATA; stop it (and its process tree) and run again.`);
    await session.browser.close().catch(() => {});
    process.exitCode = 1;
    dropFolders();
    return;
  }
  const consoleHandle = attachConsole(page);
  const results = [];

  async function runStep(id, timeoutMs, fn) {
    const startedAt = Date.now();
    try {
      const note = await withTimeout(Promise.resolve().then(fn), timeoutMs, id);
      results.push({ id, status: "PASS", note });
      console.log(`[${id}] PASS (${Date.now() - startedAt}ms): ${note}`);
      return true;
    } catch (e) {
      const note = `${id}: ${e?.message ?? String(e)}`;
      results.push({ id, status: "FAIL", note });
      console.error(`[${id}] FAIL (${Date.now() - startedAt}ms): ${note}`);
      return false;
    }
  }

  try {
    console.log(`wide-decimal: waiting for the app to mount (up to ${MOUNT_READY_TIMEOUT_MS}ms)...`);
    await waitFor(
      `the app header and the hooks ${HOOKS.join(", ")}`,
      () => page.evaluate((hooks) => document.querySelector(".app-header") !== null && hooks.every((h) => typeof window.__SPATIAL_E2E__?.[h] === "function"), HOOKS),
      (ready) => ready === true,
      MOUNT_READY_TIMEOUT_MS,
      300
    );
    // Each step needs the one before it, so the first failure ends the run (the cleanup still happens, in `finally`).
    const ok =
      (await runStep("E-OPEN", 300_000, () => stepOpen(page, consoleHandle))) &&
      (await runStep("E-FILTER", 120_000, () => stepFilter(page))) &&
      (await runStep("E-REOPEN", 400_000, () => stepReopen(page, consoleHandle)));
    const hashAfter = sha256(FIXTURE);
    results.push({ id: "FIXTURES", status: hashBefore === hashAfter ? "PASS" : "FAIL", note: `${basename(FIXTURE)} sha256 ${hashBefore} -> ${hashAfter}` });
    console.log("\n== Summary ==");
    for (const r of results) console.log(`${r.id.padEnd(10)}  ${r.status.padEnd(6)}  ${r.note}`);
    process.exitCode = results.some((r) => r.status === "FAIL") || !ok ? 1 : 0;
  } catch (e) {
    console.error(`wide-decimal: harness failure: ${e.stack ?? e.message}`);
    process.exitCode = 1;
  } finally {
    try {
      mkdirSync(OUT_DIR, { recursive: true });
      const ledgerPath = join(OUT_DIR, `wide-decimal-console-ledger-${Date.now()}.json`);
      writeFileSync(ledgerPath, JSON.stringify({ results, allConsoleEntries: consoleHandle.entries }, null, 2));
      console.log(`Full console ledger: ${ledgerPath}`);
    } catch (e) {
      console.error(`wide-decimal: failed to write the ledger: ${e.message}`);
    }
    consoleHandle.dispose();
    await session.stop().catch(() => {});
    dropFolders();
    await new Promise((resolve) => process.stdout.write("", resolve));
    process.exit(process.exitCode ?? 0);
  }
}

await main();
