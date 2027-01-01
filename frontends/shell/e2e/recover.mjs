#!/usr/bin/env node
// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

// E2E TEST SURFACE (e2e/README.md) -- E-RECOVER of the recovery offer (B2-1C-STEP-3-RECOVERY-OFFER-PREREGISTRATION.md, section 4): a session an
// earlier run left behind is offered at the next start, Recover brings its filter and style back, the next step continues that record, and
// Discard asks, and its answer removes it. A1 and A2: after a Discard or a Recover, a second click at the same point reaches no record
// (AN-ANSWERED-RECORD-KEEPS-ITS-PLACE-IN-THE-RECOVERY-LIST-FULL-PREREGISTRATION.md, section 5). Sibling to `recording.mjs` (same scratch store, same kill) and `reopen.mjs` (the same read of the applied workspace).
//
// **One scratch store, a launch for each step and for each record that A1 and A2 need.** LOCALAPPDATA is set to a fresh folder before lib.mjs is loaded, so every app this suite launches
// uses <scratch>\spatial-ide\sessions and nothing else; it launches its own app each time (after the earlier one's port is free) and refuses
// one already listening. A live history is locked, and on Windows that blocks a read, so every read of history.jsonl follows a kill.
// Recover is read through e2eReadWorkspace (the dev seam reopen.mjs uses). The data is the unchanged fixture, so no reopen notice is expected.
// What it proves not: the recover's check against changed data (K-C5 and S-6), the native pickers, and the operator's reading of the offer's words.

import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// `LOCALAPPDATA` must be in place before `lib.mjs` reads the environment for the spawn it makes.
const SCRATCH = mkdtempSync(join(tmpdir(), "spatial-recover-"));
process.env.LOCALAPPDATA = SCRATCH;

const { attachOrLaunch, CDP_PORT } = await import("./lib.mjs");

const OUT_DIR = join(dirname(fileURLToPath(import.meta.url)), "out");
const STORE_ROOT = join(SCRATCH, "spatial-ide", "sessions");

const FIXTURE = "C:\\dev\\spatial-ide\\target\\fixtures\\manual-walkthrough\\filter-zoned.parquet";
const FIXTURE_NAME = "filter-zoned.parquet";
const REGEN_COMMAND = "cargo test -p spatial-kernel --test manual_walkthrough_fixtures generate_the_filter_fixture -- --ignored --nocapture";

const PREDICATE = "zone = 'residential'";
const SET_COLOUR = "#112233";
const NEXT_OPACITY = "0.5";
const MOUNT_READY_TIMEOUT_MS = 90_000;
/** The stated wait after a press, before what it may have done is counted. */
const SETTLE_MS = 3_000;
/** A question before a Discard that stands: an answered one loses the class. */
const QUESTION = ".panel-question .discard-ask";

function dropScratch() {
  try {
    rmSync(SCRATCH, { recursive: true, force: true, maxRetries: 10, retryDelay: 500 });
  } catch (e) {
    console.error(`recover: could not remove the scratch store ${SCRATCH}: ${e.message}`);
  }
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const withTimeout = (promise, ms, stepId) =>
  Promise.race([promise, sleep(ms).then(() => Promise.reject(new Error(`${stepId}: timed out after ${ms}ms`)))]);

/** A bounded poll is a readiness gate (has this state arrived yet), never a claim about how fast anything happened (ADR-018). */
async function waitForCondition(getValue, predicate, timeoutMs, pollMs = 150) {
  const start = Date.now();
  let last;
  while (Date.now() - start < timeoutMs) {
    last = await getValue();
    if (predicate(last)) return { ok: true, last };
    await sleep(pollMs);
  }
  return { ok: false, last };
}

async function waitForMountReady(page) {
  const probe = () => page.evaluate(() => document.querySelector(".app-header") !== null && typeof window.__SPATIAL_E2E__?.openPath === "function").catch(() => false);
  if (!(await waitForCondition(probe, (ready) => ready === true, MOUNT_READY_TIMEOUT_MS, 300)).ok) {
    throw new Error(`mount-readiness gate: .app-header and the openPath hook did not appear within ${MOUNT_READY_TIMEOUT_MS}ms`);
  }
}

/** True once nothing answers on the CDP port: the earlier app is gone. */
async function waitForPortFree() {
  const free = await waitForCondition(
    () => fetch(`http://127.0.0.1:${CDP_PORT}/json/version`).then(() => false, () => true),
    (isFree) => isFree === true,
    60_000,
    500
  );
  if (!free.ok) throw new Error(`CDP port ${CDP_PORT} still answers 60 s after the kill`);
}

/** Launches this suite's own app on the scratch store, or throws. */
async function launch(label) {
  await waitForPortFree();
  const session = await attachOrLaunch();
  if (!session.launched) {
    await session.browser.close().catch(() => {});
    throw new Error(`${label}: an app is already listening on CDP port ${CDP_PORT}, started with another LOCALAPPDATA; stop it and run again`);
  }
  await waitForMountReady(session.page);
  return session;
}

const folders = () => (existsSync(STORE_ROOT) ? readdirSync(STORE_ROOT) : []);

/** After a kill: the one record folder's history, once the lock is freed, as parsed steps. */
async function readSteps(folder) {
  const found = await waitForCondition(
    () => {
      try {
        return readFileSync(join(STORE_ROOT, folder, "history.jsonl"), "utf8");
      } catch {
        return null;
      }
    },
    (text) => text !== null,
    30_000,
    500
  );
  if (!found.ok) throw new Error(`no readable history.jsonl in ${folder}; a live lock would read as this`);
  const lines = found.last.replace(/\n$/, "").split("\n");
  return lines.slice(1).map((line) => JSON.parse(line).step);
}

async function recordStepRows(page) {
  await page.evaluate(() => {
    const panel = document.querySelector(".console-disclosure");
    if (panel && panel.getAttribute("aria-expanded") !== "true") panel.click();
    document.querySelectorAll('.console-group-header[aria-expanded="false"]').forEach((el) => el.click());
  });
  return page.evaluate(() =>
    Array.from(document.querySelectorAll(".console-entry-class-a"))
      .filter((el) => el.querySelector(".console-entry-header")?.textContent === "record_step")
      .map((el) => el.querySelector(".console-outcome")?.textContent ?? null)
  );
}

/** The Console's `list_recoverable` rows, each with its outcome, in the Console's order. Read only for the report of a wait that failed. */
async function listRecoverableRows(page) {
  await page.evaluate(() => {
    const panel = document.querySelector(".console-disclosure");
    if (panel && panel.getAttribute("aria-expanded") !== "true") panel.click();
    document.querySelectorAll('.console-group-header[aria-expanded="false"]').forEach((el) => el.click());
  });
  return page.evaluate(() =>
    Array.from(document.querySelectorAll(".console-entry-class-a"))
      .filter((el) => el.querySelector(".console-entry-header")?.textContent === "list_recoverable")
      .map((el) => el.querySelector(".console-outcome")?.textContent ?? null)
  );
}

/** Waits until exactly `count` `record_step` rows exist and all are `ok`: the kernel replied, after its flush. */
async function waitForRows(page, count) {
  const polled = await waitForCondition(() => recordStepRows(page), (rows) => rows.length >= count && rows.every((o) => o === "ok"), 30_000);
  if (!polled.ok || polled.last.length !== count) {
    // A refused Apply records no step: its code and words are under the filter field, so the failure carries them (`null` when absent).
    const refusal = await page.evaluate(() => document.querySelector(".filter-refusal")?.textContent ?? null).catch((e) => `not read: ${e.message}`);
    throw new Error(`expected exactly ${count} record_step rows, all ok; saw ${JSON.stringify(polled.last)}; .filter-refusal: ${JSON.stringify(refusal)}`);
  }
}

async function openStyleControls(page) {
  await page.click("#inspector-tab-style");
  if (!(await page.evaluate(() => document.querySelector(".style-disclosure")?.getAttribute("aria-expanded") === "true"))) await page.click(".style-disclosure");
  const ready = await waitForCondition(() => page.evaluate(() => document.querySelector(".style-fill-opacity") !== null), (v) => v === true, 5_000);
  if (!ready.ok) throw new Error("the style controls did not appear after the disclosure was clicked");
}

const readWorkspace = (page) => page.evaluate(() => window.__SPATIAL_E2E__.e2eReadWorkspace());

/** RUN-1: open, apply a filter, commit a fill colour, then kill the process tree. */
async function stepFirstRun(ctx) {
  const session = await launch("RUN-1");
  ctx.sessions.push(session);
  const { page } = session;
  const outcome = await page.evaluate((p) => window.__SPATIAL_E2E__.openPath(p), FIXTURE);
  if (outcome.kind !== "admitted") throw new Error(`openPath(fixture) returned ${JSON.stringify(outcome)}, expected {kind:"admitted"}`);
  await page.fill("input.filter-predicate", PREDICATE);
  await page.click("button.filter-apply");
  await waitForRows(page, 1);
  await openStyleControls(page);
  await page.fill("input.style-fill-color", SET_COLOUR);
  await waitForRows(page, 2);
  await session.stop();

  const [folder, ...others] = folders();
  if (others.length > 0 || !/^unsaved-[0-9a-f]{32}$/.test(folder ?? "")) throw new Error(`expected one unsaved-<32 hex> folder, saw ${JSON.stringify(folders())}`);
  ctx.folder = folder;
  const steps = await readSteps(folder);
  if (steps.length !== 2) throw new Error(`expected 2 recorded steps, found ${steps.length}`);
  ctx.lastKeptId = steps[1].id;
  return `${folder}: two steps recorded (filter.apply, style.set), the process tree killed`;
}

/** One more record in the store: open, apply a filter, then kill; read after the kill, so its lock is free. */
async function makeRecord(ctx) {
  const before = folders();
  const session = await launch("RECORD");
  ctx.sessions.push(session);
  const { page } = session;
  const outcome = await page.evaluate((p) => window.__SPATIAL_E2E__.openPath(p), FIXTURE);
  if (outcome.kind !== "admitted") throw new Error(`openPath(fixture) returned ${JSON.stringify(outcome)}, expected {kind:"admitted"}`);
  await page.fill("input.filter-predicate", PREDICATE);
  await page.click("button.filter-apply");
  await waitForRows(page, 1);
  await session.stop();
  const added = folders().filter((f) => !before.includes(f));
  if (added.length !== 1) throw new Error(`expected one new record folder, saw ${JSON.stringify(added)}`);
  await readSteps(added[0]);
}

/** Each entry of the offer: its height, and the box of each of its buttons. */
const readEntries = (page) =>
  page.evaluate(() =>
    Array.from(document.querySelectorAll(".recovery-offer .recovery-entry")).map((li) => ({
      height: li.getBoundingClientRect().height,
      buttons: Array.from(li.querySelectorAll("button")).map((b) => {
        const { x, y, width, height } = b.getBoundingClientRect();
        return { name: b.className, x, y, width, height, disabled: b.disabled };
      }),
    }))
  );

/** The outcomes of the Console's rows of one command. Three reads: one opens the panel, one its groups, and a group's rows are drawn only after the call that opened it. */
async function commandRows(page, command) {
  const read = () =>
    page.evaluate((name) => {
      const panel = document.querySelector(".console-disclosure");
      if (panel && panel.getAttribute("aria-expanded") !== "true") panel.click();
      document.querySelectorAll('.console-group-header[aria-expanded="false"]').forEach((el) => el.click());
      return Array.from(document.querySelectorAll(".console-entry-class-a"))
        .filter((el) => el.querySelector(".console-entry-header")?.textContent === name)
        .map((el) => el.querySelector(".console-outcome")?.textContent ?? null);
    }, command);
  await read();
  await read();
  return read();
}

const questions = (page) => page.evaluate((q) => document.querySelectorAll(q).length, QUESTION);

/** A1: after the first press, a second at the same point asks again, and removes nothing; then the question is answered with Discard. */
async function pressAgainThenAnswer(page, point) {
  await page.waitForSelector(QUESTION, { timeout: 10_000 });
  const under = await page.evaluate(([x, y]) => document.elementFromPoint(x, y)?.className ?? null, point);
  if (under !== "recovery-discard") throw new Error(`with the question standing, the pressed point holds ${JSON.stringify(under)}, not the entry's Discard`);
  await page.mouse.click(...point);
  // Both questions have the same words in the same element. The press gave the focus to the list's button, and only a new question takes it back.
  const again = await waitForCondition(() => page.evaluate(() => document.activeElement?.classList.contains("panel-question") === true), (v) => v === true, 5_000);
  if (!again.ok) throw new Error("the second press brought no new question: the focus is not on the block");
  await sleep(SETTLE_MS);
  const standing = await questions(page);
  if (standing !== 1 || folders().length !== 2) throw new Error(`after two presses expected one question and two record folders; saw ${standing} and ${folders().length}`);
  await page.click(`${QUESTION} .discard-ask-go`);
}

/**
 * A1 and A2: A1, two mouse presses on the first entry's Discard, each of which asks, then the answer, then a press at the same point; A2, a mouse press on the first entry's Recover, and once the page shows its answer a second one at the same point.
 * RECORDED MUTATION for A1 and A2: the change taken out (the answered entry leaves the list). Expected failure: A2, a second row of the pressed command; A1, a question after the last press.
 */
async function stepSecondClick(ctx, { label, width, button, command, other, openFirst }) {
  while (folders().length < 2) await makeRecord(ctx);
  const session = await launch(label);
  ctx.sessions.push(session);
  const { page } = session;
  try {
    await page.setViewportSize({ width: 1366, height: 768 });
    if (openFirst) {
      const outcome = await page.evaluate((p) => window.__SPATIAL_E2E__.openPath(p), FIXTURE);
      if (outcome.kind !== "admitted") throw new Error(`openPath(fixture) returned ${JSON.stringify(outcome)}`);
      await page.waitForSelector("button.save-project", { timeout: 30_000 });
      if (await page.evaluate(() => document.querySelector(".region-layers").textContent.includes("Declare an identity column…"))) throw new Error("the opened file offers to declare an identity column");
    }
    await page.waitForFunction((b) => document.querySelectorAll(`.recovery-offer ${b}:enabled`).length === 2, button, { timeout: 30_000 });
    for (let i = 0; i < 20; i += 1) {
      const now = Number(await page.getAttribute("#splitter-layers", "aria-valuenow"));
      if (now === width) break;
      await page.press("#splitter-layers", now > width ? "ArrowLeft" : "ArrowRight");
    }
    const sizes = await page.evaluate(() => ({ window: `${window.innerWidth}x${window.innerHeight}`, layers: Number(document.querySelector("#splitter-layers").getAttribute("aria-valuenow")) }));
    if (sizes.window !== "1366x768" || sizes.layers !== width) throw new Error(`expected 1366x768 and Layers at ${width}px, saw ${JSON.stringify(sizes)}`);

    const before = await readEntries(page);
    const pressed = before[0].buttons.find((b) => `.${b.name}` === button);
    const point = [pressed.x + pressed.width / 2, pressed.y + pressed.height / 2];
    const clickedAt = Date.now();
    await page.mouse.click(...point);
    if (command === "discard_recoverable") await pressAgainThenAnswer(page, point);
    await page.waitForFunction(
      (b) => document.querySelectorAll(`.recovery-offer ${b}`).length === 1 && !document.querySelector(`.recovery-offer ${b}`).disabled,
      button,
      { timeout: 60_000, polling: "raf" }
    );
    const answeredMs = Date.now() - clickedAt;
    const answered = await readEntries(page);
    await page.mouse.click(...point);
    await sleep(SETTLE_MS);
    const after = await readEntries(page);
    const asked = await questions(page);
    const rows = await commandRows(page, command);
    const otherRows = await commandRows(page, other);
    const facts = `${JSON.stringify(sizes)}; point ${JSON.stringify(point)}; answer on the page ${answeredMs}ms after the first click; before ${JSON.stringify(before)}; answered ${JSON.stringify(answered)}; ${SETTLE_MS}ms after the second click ${JSON.stringify(after)}; ${command} rows ${JSON.stringify(rows)}; ${other} rows ${JSON.stringify(otherRows)}; record folders ${folders().length}; questions ${asked}`;
    console.log(`[${label}] facts: ${facts}`);

    if (asked !== 0) throw new Error(`the press after the answer brought a question`);
    // One row in the whole launch: for A1, neither of the two presses before the answer discarded anything.
    if (rows.length !== 1 || rows[0] !== "ok") throw new Error(`expected one ${command} row, ok; saw ${JSON.stringify(rows)}`);
    if (otherRows.length !== 0) throw new Error(`expected no ${other} row; saw ${JSON.stringify(otherRows)}`);
    const [first, second] = after;
    if (after.length !== 2 || first.buttons.length !== 0 || second.buttons.length !== 2) throw new Error(`expected the answered entry without buttons and the second with its two: ${JSON.stringify(after)}`);
    const higher = second.buttons.filter((b, i) => b.y < before[1].buttons[i].y - 0.01);
    if (higher.length > 0) throw new Error(`a button of the second record stands higher than before the first click: ${JSON.stringify(higher)}`);
    // A Recover keeps its record's folder, so the folders say something after a Discard alone: one of the two is left, the second's.
    if (command === "discard_recoverable" && folders().length !== 1) throw new Error(`expected the second record's folder alone, saw ${JSON.stringify(folders())}`);
    return facts;
  } finally {
    await session.stop();
  }
}

/** The offer an earlier run's record produces: one entry, naming the file and carrying a time. */
async function readOffer(page) {
  const shown = await waitForCondition(
    () => page.evaluate(() => Array.from(document.querySelectorAll(".recovery-offer .recovery-entry-text")).map((el) => el.textContent ?? "")),
    (texts) => texts.length >= 1,
    30_000
  );
  if (!shown.ok) {
    const rows = await listRecoverableRows(page).catch((e) => `unreadable: ${e.message}`);
    console.error(`recover: no offer appeared; the Console's list_recoverable rows and their outcomes: ${JSON.stringify(rows)}`);
    throw new Error("no .recovery-entry-text appeared at start");
  }
  if (shown.last.length !== 1) throw new Error(`expected one offered entry, saw ${JSON.stringify(shown.last)}`);
  const [text] = shown.last;
  if (!text.includes(FIXTURE_NAME)) throw new Error(`the offer's entry does not name ${FIXTURE_NAME}: ${JSON.stringify(text)}`);
  if (!/\d/.test(text.slice(text.indexOf(FIXTURE_NAME) + FIXTURE_NAME.length))) throw new Error(`the offer's entry carries no time after the file name: ${JSON.stringify(text)}`);
  return text;
}

/** RUN-2: the offer, Recover, the workspace read back, and one more style step continuing the record. */
async function stepRecover(ctx) {
  const session = await launch("RUN-2");
  ctx.sessions.push(session);
  const { page } = session;
  const offered = await readOffer(page);
  await page.click(".recovery-offer .recovery-recover");
  const applied = await waitForCondition(
    () => readWorkspace(page),
    (w) => w.filter === PREDICATE && w.style?.fillColor === SET_COLOUR,
    60_000
  );
  if (!applied.ok) throw new Error(`the recovered workspace is not the filter and fill colour of the killed run: ${JSON.stringify(applied.last)}`);
  const gone = await waitForCondition(() => page.evaluate(() => document.querySelectorAll(".recovery-entry").length), (n) => n === 0, 10_000);
  if (!gone.ok) throw new Error("the entry stayed in the offer after Recover succeeded");
  if (await page.evaluate(() => document.querySelector(".reopen-notice") !== null)) throw new Error("a reopen notice appeared for unchanged data");

  await openStyleControls(page);
  await page.fill("input.style-fill-opacity", NEXT_OPACITY);
  await waitForRows(page, 1);
  await session.stop();

  const steps = await readSteps(ctx.folder);
  if (steps.length !== 3) throw new Error(`expected 3 steps in ${ctx.folder} after one more, found ${steps.length}`);
  if (steps[2].parent !== ctx.lastKeptId) throw new Error(`the new step's parent is ${JSON.stringify(steps[2].parent)}, not the last kept id ${ctx.lastKeptId}`);
  if (steps[2].intent.action !== "style.set" || steps[2].intent.params.property !== "fillOpacity") throw new Error(`step 3 is not style.set fillOpacity: ${JSON.stringify(steps[2].intent)}`);
  return `offered ${JSON.stringify(offered)}; the filter and fill colour came back; the next step's parent is the last kept id`;
}

/** RUN-3: Discard asks, and its answer removes the record's folder. */
async function stepDiscard(ctx) {
  const session = await launch("RUN-3");
  ctx.sessions.push(session);
  const { page } = session;
  await readOffer(page);
  await page.click(".recovery-offer .recovery-discard");
  await page.waitForSelector(QUESTION, { timeout: 10_000 });
  await sleep(SETTLE_MS);
  if (!existsSync(join(STORE_ROOT, ctx.folder))) throw new Error(`${ctx.folder} is gone before the question is answered`);
  await page.click(`${QUESTION} .discard-ask-go`);
  const gone = await waitForCondition(() => page.evaluate(() => document.querySelectorAll(".recovery-entry").length), (n) => n === 0, 10_000);
  if (!gone.ok) throw new Error("the entry stayed in the offer after Discard");
  const removed = await waitForCondition(() => existsSync(join(STORE_ROOT, ctx.folder)), (exists) => exists === false, 10_000);
  if (!removed.ok) throw new Error(`${ctx.folder} is still on disk after Discard`);
  await session.stop();
  return `${ctx.folder} is removed from the store`;
}

async function main() {
  const DEADLINE_MS = Number(process.env.SPATIAL_E2E_DEADLINE_MS ?? 2_400_000);
  const watchdog = setTimeout(() => {
    console.error(`recover: SPATIAL_E2E_DEADLINE_MS (default 2400000) exceeded -- presumed hung, failing loudly`);
    process.exit(2);
  }, DEADLINE_MS);
  watchdog.unref();

  if (!existsSync(FIXTURE)) {
    console.error(`recover: fixture not found: ${FIXTURE}`);
    console.error(`Regenerate with:\n  ${REGEN_COMMAND}`);
    process.exitCode = 1;
    dropScratch();
    return;
  }

  console.log(`recover: the store for this run is ${STORE_ROOT} (LOCALAPPDATA=${SCRATCH})`);
  /** @type {Array<{id: string, status: "PASS"|"FAIL", note: string}>} */
  const results = [];
  const ctx = { sessions: [] };

  async function runStep(id, timeoutMs, fn) {
    const startedAt = Date.now();
    try {
      const note = await withTimeout(fn(), timeoutMs, id);
      results.push({ id, status: "PASS", note });
      console.log(`[${id}] PASS (${Date.now() - startedAt}ms): ${note}`);
      return true;
    } catch (e) {
      const note = e?.message ?? String(e);
      results.push({ id, status: "FAIL", note });
      console.error(`[${id}] FAIL (${Date.now() - startedAt}ms): ${note}`);
      return false;
    }
  }

  try {
    // RECOVER and DISCARD need the record the run before left, so a failure among the first three ends the suite (the kill still happens, in `finally`).
    let ok =
      (await runStep("RUN-1", 400_000, () => stepFirstRun(ctx))) &&
      (await runStep("RECOVER", 400_000, () => stepRecover(ctx))) &&
      (await runStep("DISCARD", 400_000, () => stepDiscard(ctx)));
    if (ok) {
      // A1 and A2 make their own records and end their own app, so one of them runs whatever the other did.
      const a1 = await runStep("A1", 900_000, () => stepSecondClick(ctx, { label: "A1", width: 260, button: ".recovery-discard", command: "discard_recoverable", other: "recover_session", openFirst: false }));
      const a2 = await runStep("A2", 900_000, () => stepSecondClick(ctx, { label: "A2", width: 200, button: ".recovery-recover", command: "recover_session", other: "discard_recoverable", openFirst: true }));
      ok = a1 && a2;
    }

    console.log("");
    console.log("== Summary ==");
    const idWidth = Math.max(...results.map((r) => r.id.length), "Step".length);
    console.log(`${"Step".padEnd(idWidth)}  Status  Note`);
    for (const r of results) console.log(`${r.id.padEnd(idWidth)}  ${r.status.padEnd(6)}  ${r.note}`);
    process.exitCode = ok ? 0 : 1;
  } catch (e) {
    console.error(`recover: harness failure: ${e.stack ?? e.message}`);
    process.exitCode = 1;
  } finally {
    for (const session of ctx.sessions) await session.stop().catch(() => {});
    mkdirSync(OUT_DIR, { recursive: true });
    writeFileSync(join(OUT_DIR, `recover-results-${Date.now()}.json`), JSON.stringify({ results }, null, 2));
    if (process.exitCode === 0) dropScratch();
    else console.log(`recover: the scratch store is kept for inspection at ${SCRATCH}`);
    await new Promise((resolve) => process.stdout.write("", resolve));
    process.exit(process.exitCode ?? 0);
  }
}

await main();
