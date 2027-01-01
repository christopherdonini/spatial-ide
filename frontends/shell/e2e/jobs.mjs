#!/usr/bin/env node
// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

// E2E (SHELL-MIGRATION-MILESTONE-5-PREREGISTRATION.md section 4, J-E1 and J-E2 as Amendments 2, 4, 15 and 52 leave them): the Jobs tab on the shipped candidate arm, on real WebView2,
// run as `node e2e/jobs.mjs` from frontends/shell. WRITTEN, NOT RUN, by the build that added it: the run is the tester's.
// Fixtures, from this checkout's target/fixtures/manual-walkthrough (the manual-walkthrough fixture generator): `slow-filter-scan.parquet` (J-E1) and `100k-happy-path.parquet` (J-E2);
// `--slow <path>` and `--fixture <path>` name others. Neither is written. The app's store is a scratch LOCALAPPDATA. The arm is the shipped one: `getResidencyArm()` is read back as
// "candidate" before the first `openPath`, and `setResidencyArm` is never called. The words are read by name from `src/jobs/jobs.ts`, never typed here.
//
// In J-E1 after its Apply, and in J-E2 after its export starts, before any other check of that test: a check that Activity lists the Jobs tab (FAIL, and the run ends with exit 1, when it does not; VOID when Activity does not open).
//   J-E1  open the slow fixture, wait for the first look's settle, and apply the slow predicate through the Filter panel as `filter-panel.mjs`'s FIND' does (Amendment 4's N-2, in place of
//         the pan of H6, which this run neither confirms nor refutes): on the reading where `button.filter-cancel` first stands (VOID if it never does), the Jobs scan row shows S-8 and its
//         Cancel; click Cancel in Jobs (a click that fails is a FAIL while `button.filter-cancel` still stands and a VOID when it is gone; that FAIL branch is unmutated: it has no recorded
//         mutation, and it can turn a VOID into a FAIL, never a FAIL into a PASS); the row and `button.filter-cancel` are gone, `.residency-status` is the owner's relinquished statement
//         (`residencyStatus.ts`), and `.scan-incomplete` stays absent over a bounded settle window. Any other status FAILS.
//   J-E2  open the 100k fixture, wait for the `publishSummary` and `publishExportWithDestination` hooks, open the Export section and wait for its Export button, take the summary and start the
//         export through the hook without waiting for it (the hook stands in for the Save picker, so a cancel token is registered before any work): on the reading where the Export section's
//         own Cancel first stands (shown after the export's first progress event; VOID if the export's outcome comes first) the export row shows S-9; count the Console's
//         `binding_publish_cancel` rows; click Cancel in Jobs; S-11 does not show while the export runs; the Console gains exactly one `binding_publish_cancel` row; the export's outcome is
//         `cancelled` (FAIL on any outcome when no call was recorded, VOID on `success` after one recorded call, FAIL on any other outcome, `succeeded-unaudited` among them); the row leaves when
//         the export ends. A Cancel that reaches the host after the token's removal answers false, and S-11 then shows on a row that stands until the export's end removes it: step 11's FAIL
//         together with step 13's VOID, which this suite does not turn into a VOID.
// Exit 0 all PASS; 1 a check failed, a Jobs tab or an export row absent while its job runs, a wait after a Cancel click that timed out and a check that failed before a VOID included; 2 VOID with no check failed (a precondition failed: the arm, a fixture, a hook, a scan never seen in flight, an export that ended before its Cancel could be pressed or before the cancel took effect, any other wait that timed out).
// What this does not prove: any docs/08 figure, macOS or Linux, the baseline arm, or a timing. Waits are harness bounds on readiness (ADR-018).
import { existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// `LOCALAPPDATA` must be in place before `lib.mjs` reads the environment for the spawn it makes.
const TEMP_BASE = realpathSync.native(tmpdir());
const SCRATCH = mkdtempSync(join(TEMP_BASE, "spatial-jobs-"));
process.env.LOCALAPPDATA = SCRATCH;

const { attachOrLaunch, attachConsole, waitForSettle, openOverChanges, CDP_PORT } = await import("./lib.mjs");

const HERE = dirname(fileURLToPath(import.meta.url));
const argv = process.argv.slice(2);
const argAfter = (flag, fallback) => (argv.indexOf(flag) !== -1 ? argv[argv.indexOf(flag) + 1] : fallback);
const FIXTURES = join(HERE, "..", "..", "..", "target", "fixtures", "manual-walkthrough");
const SLOW = argAfter("--slow", join(FIXTURES, "slow-filter-scan.parquet"));
const HAPPY = argAfter("--fixture", join(FIXTURES, "100k-happy-path.parquet"));
const JOBS_SOURCE = join(HERE, "..", "src", "jobs", "jobs.ts");
const MOUNT_READY_TIMEOUT_MS = 90_000;
const WAIT_TIMEOUT_MS = 60_000;
const NO_INCOMPLETE_WINDOW_MS = 3_000;
// The slow fixture's own predicate, as filter-panel.mjs builds it: 4,000,000 features, the last 100 matching.
const SLOW_PREDICATE = `id > ${4_000_000 - 100}`;
// The owner's relinquished statement (`relinquishedText`, src/residency/residencyStatus.ts): the count is the only part that varies.
const RELINQUISHED = /^Filling stopped — showing \d+ features already loaded; the rest of this view was not loaded\.$/;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
class Void extends Error {}
/** The run ends here with a FAIL already recorded: no VOID, and the exit code is 1. */
class Ended extends Error {}
const results = [];
function record(name, ok, detail) {
  results.push({ name, ok, detail });
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}  ::  ${detail}`);
}

async function waitFor(what, read, predicate, timeoutMs = WAIT_TIMEOUT_MS, pollMs = 100) {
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

/** A string constant of jobs.ts, by its exported name. */
function jobsWord(name) {
  const found = new RegExp(`export const ${name} =\\s*("(?:[^"\\\\]|\\\\.)*");`).exec(readFileSync(JOBS_SOURCE, "utf8"));
  if (found === null) throw new Void(`${JOBS_SOURCE} holds no exported ${name} constant`);
  return JSON.parse(found[1]);
}

const settle = async (consoleHandle, what, quietMs = 2000) => {
  const outcome = await waitForSettle(() => consoleHandle.renderTrace(), { quietMs, timeoutMs: 120_000 });
  if (!outcome.settled) throw new Void(`the render trace was not quiet for ${quietMs}ms within 120000ms (${what})`);
};

/** The Jobs tab, FilterPanel's own Cancel and the Export section's own button and Cancel as the page shows them, in one read. */
const read = (page) =>
  page.evaluate(() => {
    const jobs = document.querySelector("#activity-panel-jobs");
    const row = (kind) => jobs?.querySelector(`.jobs-row-${kind}`) ?? null;
    return {
      scanRow: row("scan")?.textContent ?? null,
      scanCancel: (row("scan")?.querySelector("button.jobs-cancel") ?? null) !== null,
      exportRow: row("export")?.textContent ?? null,
      exportCancel: row("export")?.querySelector("button.jobs-cancel")?.textContent ?? null,
      exportCancelDisabled: row("export")?.querySelector("button.jobs-cancel")?.disabled ?? null,
      notCancelled: row("export")?.querySelector(".jobs-not-cancelled")?.textContent ?? null,
      empty: jobs?.querySelector(".jobs-empty")?.textContent ?? null,
      filterCancel: document.querySelector("button.filter-cancel") !== null,
      residency: document.querySelector(".residency-status")?.textContent ?? null,
      incomplete: document.querySelector(".scan-incomplete") !== null,
      exportEnabled: document.querySelector("button.publish-open") === null ? null : document.querySelector("button.publish-open").disabled === false,
      sectionCancel: document.querySelector("button.publish-preparing-cancel") !== null,
    };
  });

/** The Console's `binding_publish_cancel` rows (class B), read as `colour.mjs` reads its rows: the console group expanded, every collapsed group opened, the rendered rows counted. */
async function consoleCancelRows(page) {
  await page.evaluate(async () => {
    const panel = document.querySelector(".console-disclosure");
    if (panel && panel.getAttribute("aria-expanded") !== "true") panel.click();
    document.querySelectorAll('.console-group-header[aria-expanded="false"]').forEach((el) => el.click());
    await Promise.race([new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))), new Promise((resolve) => setTimeout(resolve, 500))]);
  });
  return page.evaluate(
    () => [...document.querySelectorAll(".console-entry-class-b")].filter((el) => (el.querySelector(".console-entry-prose")?.textContent ?? "").endsWith("(binding_publish_cancel)")).length
  );
}

/** Shows the Jobs tab: Activity open, the check that Activity lists the tab (a FAIL ends the run), then the tab. */
async function showJobs(page, label) {
  const opened = await page.evaluate(() => document.querySelector("#region-activity")?.hasAttribute("hidden") === false);
  if (!opened) {
    await page.click('.top-bar-toggle[aria-controls="region-activity"]', { timeout: 10_000 }).catch(() => {
      throw new Void("Activity could not be opened: its toggle could not be clicked");
    });
    await waitFor("Activity to open", () => page.evaluate(() => document.querySelector("#region-activity")?.hasAttribute("hidden") === false), (v) => v === true, 20_000);
  }
  const listed = await waitFor("the Jobs tab", () => page.evaluate(() => document.querySelector("#activity-tab-jobs") !== null), (v) => v === true, 10_000).then(() => true, () => false);
  record(`${label}: Activity lists the Jobs tab`, listed, listed ? "#activity-tab-jobs stands" : "no #activity-tab-jobs within 10000ms of Activity opening");
  if (!listed) throw new Ended("Activity does not list the Jobs tab");
  await page.click("#activity-tab-jobs");
  await waitFor("the Jobs tab selected", () => page.evaluate(() => document.querySelector("#activity-tab-jobs")?.getAttribute("aria-selected")), (v) => v === "true", 20_000);
}

async function openFixture(page, consoleHandle, path, overChanges = false) {
  const opened = overChanges ? await openOverChanges(page, path) : await page.evaluate((p) => window.__SPATIAL_E2E__.openPath(p), path);
  if (opened?.kind !== "admitted") throw new Void(`openPath did not admit ${path}: ${JSON.stringify(opened)}`);
  await settle(consoleHandle, "after the open");
}

async function jE1(page, consoleHandle) {
  await openFixture(page, consoleHandle, SLOW);
  await page.fill("input.filter-predicate", SLOW_PREDICATE);
  await page.click("button.filter-apply");
  await showJobs(page, "J-E1");
  // The one reading on which `button.filter-cancel` first stands: the scan row and its Cancel render from the same `scanState` in the same commit. VOID if that button never stands.
  const standing = await waitFor("FilterPanel's Cancel (the scan in flight)", () => read(page), (r) => r.filterCancel);
  record("J-E1: the Jobs scan row shows S-8 and its Cancel", standing.scanRow !== null && standing.scanRow.includes(jobsWord("SCAN_JOB_TEXT")) && standing.scanCancel, `row ${JSON.stringify(standing.scanRow)}, its Cancel ${standing.scanCancel}`);
  await page.click("#activity-panel-jobs .jobs-row-scan button.jobs-cancel", { timeout: 5_000 }).catch(async () => {
    // One reading after the failed click: FAIL while `button.filter-cancel` still stands (the scan runs and the click found no Cancel in Jobs), VOID when it is gone (the scan ended first).
    // This FAIL branch is unmutated: it has no recorded mutation, and it can turn a VOID into a FAIL, never a FAIL into a PASS.
    const now = await read(page);
    if (!now.filterCancel) throw new Void("the scan row was gone before the click: the scan ended first");
    record("J-E1: the Jobs scan row's Cancel could be clicked while button.filter-cancel stands", false, `row ${JSON.stringify(now.scanRow)}, its Cancel ${now.scanCancel}`);
    throw new Ended("the Jobs scan row's Cancel could not be clicked while the scan ran");
  });
  const after = await waitFor("the row and FilterPanel's Cancel to go", () => read(page), (r) => r.scanRow === null && !r.filterCancel, 20_000).catch(() => read(page));
  record("J-E1: the row and button.filter-cancel are gone", after.scanRow === null && !after.filterCancel, `row ${JSON.stringify(after.scanRow)}, filter-cancel ${after.filterCancel}`);
  const status = await waitFor("the relinquished statement", () => read(page), (r) => RELINQUISHED.test(r.residency ?? ""), 20_000).catch((e) => e);
  record("J-E1: .residency-status is the owner's relinquished statement", !(status instanceof Error), status instanceof Error ? status.message : JSON.stringify(status.residency));
  let incomplete = false;
  for (const start = Date.now(); Date.now() - start < NO_INCOMPLETE_WINDOW_MS; await sleep(100)) incomplete ||= (await read(page)).incomplete;
  record("J-E1: .scan-incomplete stays absent over the settle window", !incomplete, `${NO_INCOMPLETE_WINDOW_MS}ms window, present ${incomplete}`);
}

async function jE2(page, consoleHandle) {
  await openFixture(page, consoleHandle, HAPPY, true); // opens over changes: J-E1's filter, so the app asks first
  // 2. Both hooks; a missing hook is VOID.
  await waitFor(
    "the publishSummary and publishExportWithDestination hooks",
    () => page.evaluate(() => [typeof window.__SPATIAL_E2E__?.publishSummary, typeof window.__SPATIAL_E2E__?.publishExportWithDestination]),
    (types) => types[0] === "function" && types[1] === "function",
    20_000
  );
  // 3. The Export section open, and its own Export button enabled.
  await page.evaluate(() => {
    const disclosure = document.querySelector(".publish-disclosure");
    if (disclosure?.getAttribute("aria-expanded") !== "true") disclosure?.click();
  });
  await waitFor("the Export section's Export button enabled", () => read(page), (r) => r.exportEnabled === true, 30_000);
  // 4. The summary for the whole file; any answer but a summary is VOID.
  const summary = await page.evaluate(() => window.__SPATIAL_E2E__.publishSummary("whole"));
  if (summary?.status !== "summary") throw new Void(`publishSummary("whole") answered ${JSON.stringify(summary)}, not a summary`);
  const parent = mkdtempSync(join(TEMP_BASE, "spatial-jobs-bundle-"));
  mkdirSync(parent, { recursive: true });
  // 5. The export, not awaited: it is the run the row stands for. Its outcome is kept as it settles.
  const exported = { done: false, outcome: null };
  const exporting = page.evaluate(([d, g]) => window.__SPATIAL_E2E__.publishExportWithDestination(d, g, "whole"), [join(parent, "bundle"), summary.summary.summary_digest]);
  const settled = exporting.then(
    (outcome) => ((exported.outcome = outcome), (exported.done = true)),
    (e) => ((exported.outcome = { status: `the hook threw: ${e?.message ?? e}` }), (exported.done = true))
  );
  // 6. Jobs shown.
  await showJobs(page, "J-E2");
  // 7. The reading on which the Export section's own Cancel stands (shown only after the export's first progress event, which proves its token is registered), or the outcome.
  const standing = await waitFor("the Export section's own Cancel, or the export's outcome", () => read(page), (r) => r.sectionCancel || exported.done, 30_000);
  if (!standing.sectionCancel) throw new Void(`the export ended (${exported.outcome?.status}) before its token was shown`);
  // 8. E-1: on that reading, the export row shows S-9 while the Export section's Cancel stands; a FAIL when the row is absent.
  record("J-E2: the export row shows S-9 while the Export section's Cancel stands", standing.exportRow !== null && standing.exportRow.includes(jobsWord("EXPORT_JOB_TEXT")), JSON.stringify(standing.exportRow));
  // 9. The Console's `binding_publish_cancel` rows before the click.
  const rowsBefore = await consoleCancelRows(page);
  // 10. The row's Cancel; a failed click is VOID when the outcome has come, otherwise a FAIL.
  await page.click("#activity-panel-jobs .jobs-row-export button.jobs-cancel", { timeout: 5_000 }).catch(() => {
    if (exported.done) throw new Void(`the export ended (${exported.outcome?.status}) before the Cancel click`);
    record("J-E2: the export row's Cancel could be clicked while the export ran", false, JSON.stringify(exported.outcome));
    throw new Ended("the export row's Cancel could not be clicked while the export ran");
  });
  // 11. Until the row leaves, S-11 does not show. The wait is bounded: a row that never leaves is step 14's FAIL.
  let shownNotCancelled = null;
  const left = await waitFor(
    "the export row to leave",
    async () => {
      const reading = await read(page);
      if (reading.notCancelled !== null && shownNotCancelled === null) shownNotCancelled = reading.notCancelled;
      return reading;
    },
    (r) => r.exportRow === null,
    30_000,
    50
  ).then(() => true, () => false);
  record("J-E2: S-11 does not show while the export runs", shownNotCancelled === null, shownNotCancelled === null ? `no S-11 over the wait${left ? "" : " (the row had not left in 30000ms)"}` : `S-11 read ${JSON.stringify(shownNotCancelled)}`);
  // 12. The Console gains exactly one `binding_publish_cancel` row (E-3).
  const rowsAfter = await waitFor("a new binding_publish_cancel row", () => consoleCancelRows(page), (n) => n > rowsBefore, 3_000).catch(() => consoleCancelRows(page));
  const calls = rowsAfter - rowsBefore;
  record("J-E2: the Console gains exactly one binding_publish_cancel row", calls === 1, `${rowsBefore} rows before the click, ${rowsAfter} after`);
  // 13. The export's outcome: a FAIL on any outcome when no call was recorded; otherwise PASS on `cancelled`, VOID on `success` after one recorded call, a FAIL on any other outcome.
  await Promise.race([settled, sleep(60_000)]);
  if (!exported.done) {
    record("J-E2: the export's outcome is cancelled", false, "no outcome within 60000ms of the Cancel click");
    return;
  }
  const status = exported.outcome?.status;
  if (calls === 0) record("J-E2: the export's outcome is cancelled", false, `no binding_publish_cancel row was recorded; the outcome is ${JSON.stringify(status)}`);
  else if (status === "cancelled") record("J-E2: the export's outcome is cancelled", true, JSON.stringify(status));
  else if (status === "success" && calls === 1) throw new Void("the export ended before the cancel took effect (success after one recorded cancel call)");
  else record("J-E2: the export's outcome is cancelled", false, `the outcome is ${JSON.stringify(status)} after ${calls} recorded cancel call(s)`);
  // 14. The row leaves when the export ends (Amendment 48's M2, unchanged).
  const gone = await waitFor("the row to leave at the export's end", () => read(page), (r) => r.exportRow === null, 20_000).catch(() => read(page));
  record("J-E2: the row leaves when the export ends", gone.exportRow === null, `S-7 reads ${JSON.stringify(gone.empty)}`);
}

async function run(page, consoleHandle) {
  await waitFor("the app header and the openPath hook", () => page.evaluate(() => document.querySelector(".app-header") !== null && typeof window.__SPATIAL_E2E__?.openPath === "function"), (ready) => ready === true, MOUNT_READY_TIMEOUT_MS, 300);
  const arm = await page.evaluate(() => window.__SPATIAL_E2E__.getResidencyArm?.());
  if (arm !== "candidate") throw new Void(`getResidencyArm() read ${JSON.stringify(arm)}, expected "candidate": the shipped arm is the one this suite proves`);
  await jE1(page, consoleHandle);
  await jE2(page, consoleHandle);
}

async function main() {
  for (const path of [SLOW, HAPPY]) {
    if (!existsSync(path)) {
      console.error(`jobs: fixture missing: ${path}\nRegenerate with the manual-walkthrough fixture generator (frontends/shell/MANUAL-WALKTHROUGH.md names it), or pass --slow / --fixture <path>.`);
      process.exit(2);
    }
  }
  const session = await attachOrLaunch();
  if (!session.launched) {
    console.error(`jobs: an app is already listening on CDP port ${CDP_PORT}, started with another LOCALAPPDATA; stop it and run again.`);
    await session.browser.close().catch(() => {});
    process.exit(2);
  }
  const consoleHandle = attachConsole(session.page);
  let voided = null;
  try {
    await run(session.page, consoleHandle);
  } catch (e) {
    if (e instanceof Ended) console.log(`\nThe run ended at a FAIL: ${e.message}`);
    else if (!(e instanceof Void)) { console.error("jobs.mjs fatal:", e?.stack ?? e); voided = `fatal: ${e?.message ?? e}`; } else voided = e.message;
  } finally {
    consoleHandle.dispose();
    await session.stop().catch(() => {});
    console.log(`the scratch store, with the session log, is kept: ${SCRATCH}`);
  }
  if (voided) { console.log(`\nVOID  ${voided} -- not a PASS (checks recorded before it: ${results.length})`); if (results.every((r) => r.ok)) process.exit(2); }
  const failed = results.filter((r) => !r.ok);
  console.log(`\n==== ${results.length - failed.length}/${results.length} PASS ====`);
  if (failed.length) { console.log("FAILED:", failed.map((f) => f.name).join("; ")); process.exit(1); }
  process.exit(0);
}

await main();
