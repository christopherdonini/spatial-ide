#!/usr/bin/env node
// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

// E2E TEST SURFACE (e2e/README.md) -- E1 to E8 of AN-OPEN-OVER-CHANGES-IN-NO-PROJECT-ASKS-FIRST-FULL-PREREGISTRATION.md, section 4, and E9a and E9b of its Amendment 2. E1, E2, E9a and E9b are where the question of an open during an export stands;
// E3 to E8 are the question before an open over changes that may not be saved, and one open at a time. A mutation named beside a step is what the step is there to catch.
// Its own store (LOCALAPPDATA set before lib.mjs loads, as recover.mjs has it), with records an earlier run left. `node e2e/open-over-changes.mjs [E9a] [E9b] [E1] ... [E8]`; no word runs all ten.
// A launch exports only from a map at rest; a step whose export had ended before the press or at the reading is inconclusive and never a pass. Each press's export is then ended by the app's Cancel. The boxes are recorded and claim no performance.

import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const SCRATCH = mkdtempSync(join(tmpdir(), "spatial-open-over-"));
process.env.LOCALAPPDATA = SCRATCH;
const { attachOrLaunch, attachConsole, waitForSettle, CDP_PORT } = await import("./lib.mjs");

const FIXTURES = "C:\\dev\\spatial-ide\\target\\fixtures\\manual-walkthrough\\";
const ZONED = `${FIXTURES}filter-zoned.parquet`, LARGE = `${FIXTURES}100k-happy-path.parquet`, SLOW = `${FIXTURES}slow-filter-scan.parquet`;
const STORE = join(SCRATCH, "spatial-ide", "sessions");

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const expect = (ok, message) => { if (!ok) throw new Error(message); };
const portAnswers = () => fetch(`http://127.0.0.1:${CDP_PORT}/json/version`).then(() => true, () => false);
const hashes = () => [ZONED, LARGE, SLOW].map((path) => createHash("sha256").update(readFileSync(path)).digest("hex"));
const records = () => (existsSync(STORE) ? readdirSync(STORE).filter((name) => name.startsWith("unsaved-")).length : 0);

async function launch(label) {
  for (let i = 0; await portAnswers(); i += 1) {
    expect(i < 120, `${label}: the CDP port did not come free`);
    await sleep(500);
  }
  const session = await attachOrLaunch();
  expect(session.launched, `${label}: an app is already listening; stop it and run again`);
  await session.page.waitForFunction(() => document.querySelector(".app-header") !== null && typeof window.__SPATIAL_E2E__?.openPath === "function", null, { timeout: 90_000 })
    .catch(async (error) => {
      await sayAndStop(session, label);
      throw error;
    });
  console.log(`launch ${label}: app.log ${readFileSync(new URL("out/app.log", import.meta.url)).length} bytes`);
  return session;
}

/** For a start whose page did not come up in time: one line of what the page held (none of its text), one picture in e2e/out, and the app of this start stopped. */
async function sayAndStop(session, label) {
  const failed = (what) => (error) => console.log(`launch ${label}: ${what} failed: ${error.message.split("\n")[0]}`);
  let timer;
  const held = await Promise.race([
    session.page.evaluate(() => {
      const root = document.getElementById("root"), hook = window.__SPATIAL_E2E__;
      return { readyState: document.readyState, appHeader: document.querySelector(".app-header") !== null, rootChildren: root?.childElementCount ?? null, rootTextLength: root?.textContent.length ?? null, hook: hook !== undefined, openPath: typeof hook?.openPath === "function" };
    }),
    new Promise((_, reject) => (timer = setTimeout(() => reject(new Error("no answer within 10000 ms")), 10_000))),
  ]).catch(failed("reading the page"));
  clearTimeout(timer);
  console.log(`launch ${label}: the page at the failure: ${JSON.stringify({ address: session.page.url(), ...(held ?? { read: false }) })}`);
  const name = `open-over-start-failed-${Date.now()}.png`;
  await session.page.screenshot({ path: fileURLToPath(new URL(`out/${name}`, import.meta.url)), timeout: 10_000 })
    .then(() => console.log(`launch ${label}: picture kept as e2e/out/${name}`), failed("the picture"));
  await session.stop().catch(failed("stopping the app"));
}

async function open(page, path) {
  const outcome = await page.evaluate((p) => window.__SPATIAL_E2E__.openPath(p), path);
  expect(outcome.kind === "admitted", `openPath returned ${JSON.stringify(outcome)}`);
}

/** The Console's rows of one command: three reads, since a group's rows are drawn only after the call that opened it. */
async function rows(page, name) {
  // A class C row is drawn without its name, so it is matched by words of its own sentence.
  const words = { "dataset.openDuringExport": "answering the question asked when a dataset is opened while an export runs", "dataset.openOverChanges": "answering the question about changes that may not be saved" }[name] ?? null;
  const read = () => page.evaluate(([command, sentence]) => {
    const panel = document.querySelector(".console-disclosure");
    if (panel && panel.getAttribute("aria-expanded") !== "true") panel.click();
    document.querySelectorAll('.console-group-header[aria-expanded="false"]').forEach((el) => el.click());
    const heads = Array.from(document.querySelectorAll(".console-entry-class-a .console-entry-header"), (el) => el.textContent);
    const prose = Array.from(document.querySelectorAll(".console-entry-class-b .console-entry-prose"), (el) => el.textContent);
    const said = Array.from(document.querySelectorAll(".console-entry-class-c .console-entry-prose"), (el) => el.textContent).filter((t) => sentence !== null && t.includes(sentence));
    return heads.filter((t) => t === command).length + prose.filter((t) => t.includes(`(${command})`)).length + said.length;
  }, [name, words]);
  await read();
  await read();
  return read();
}

/** Records an earlier run left: a filter applied, then the process tree killed. */
async function makeRecords(count) {
  while (records() < count) {
    const session = await launch("RECORD");
    try {
      await open(session.page, ZONED);
      await session.page.fill("input.filter-predicate", "zone = 'residential'");
      await session.page.click("button.filter-apply");
      for (let i = 0; (await rows(session.page, "record_step")) < 1; i += 1, await sleep(300)) expect(i < 100, "no record_step row");
      await sleep(1000);
    } finally {
      await session.stop();
    }
  }
}

async function size(page, width, height, layers) {
  await page.setViewportSize({ width, height });
  const now = async () => Number(await page.getAttribute("#splitter-layers", "aria-valuenow"));
  for (let i = 0; i < 40 && (await now()) !== layers; i += 1) await page.press("#splitter-layers", (await now()) > layers ? "ArrowLeft" : "ArrowRight");
  const seen = `${await page.evaluate(() => `${window.innerWidth}x${window.innerHeight}`)} ${await now()}`;
  expect(seen === `${width}x${height} ${layers}`, `the sizes are ${seen}, not ${width}x${height} ${layers}`);
}

/** A new whole-file export of the dataset on the map, started after the one before has ended. */
async function startExport(page) {
  await page.evaluate(() => window.__run?.promise);
  await page.waitForFunction(() => typeof window.__SPATIAL_E2E__?.publishSummary === "function"); // the panel of the file on the map is mounted
  await page.evaluate(() => document.querySelector('.publish-disclosure:not([aria-expanded="true"])')?.click());
  const taken = await page.evaluate(() => window.__SPATIAL_E2E__.publishSummary("whole"));
  expect(taken.status === "summary", `publishSummary returned ${JSON.stringify(taken)}`);
  const folder = join(SCRATCH, "bundles", String(Date.now())); mkdirSync(folder, { recursive: true });
  await page.evaluate(([destination, digest]) => {
    const run = (window.__run = { done: false });
    run.promise = window.__SPATIAL_E2E__.publishExportWithDestination(destination, digest, "whole").then((o) => ((run.done = true), (run.outcome = o)));
  }, [join(folder, "bundle"), taken.summary.summary_digest]);
}

const read = (page) =>
  page.evaluate(() => {
    const box = (el) => { const r = el?.getBoundingClientRect(); return r === undefined ? null : { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }; };
    const text = document.querySelector(".open-during-export-text"), style = text === null ? null : getComputedStyle(text);
    return {
      panel: box(document.querySelector(".region-layers")), map: box(document.querySelector(".region-map")),
      block: box(document.querySelector(".panel-question")), maxHeight: document.querySelector(".panel-question")?.style.maxHeight, side: document.querySelector(".panel-question")?.dataset.side,
      entries: Array.from(document.querySelectorAll(".recovery-entry"), box), scrollTop: document.querySelector(".region-layers").scrollTop,
      text: text === null ? null : { scrollHeight: text.scrollHeight, clientHeight: text.clientHeight, top: text.getBoundingClientRect().top, height: text.getBoundingClientRect().height, bar: text.offsetWidth - text.clientWidth - parseFloat(style.borderLeftWidth) - parseFloat(style.borderRightWidth) },
      lines: style === null ? 0 : Math.floor(text.clientHeight / (parseFloat(style.lineHeight) || 1.2 * parseFloat(style.fontSize))), cut: text !== null && text.scrollHeight > text.clientHeight,
      buttons: Array.from(document.querySelectorAll(".open-during-export-choices button"), (b) => {
        const r = b.getBoundingClientRect(), inWindow = r.x >= 0 && r.y >= 0 && r.right <= window.innerWidth && r.bottom <= window.innerHeight;
        return { ...box(b), inWindow: inWindow && document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2) === b };
      }),
    };
  });

const meets = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
const inside = (a, b) => a.x >= b.x - 1 && a.y >= b.y - 1 && a.x + a.w <= b.x + b.w + 1 && a.y + a.h <= b.y + b.h + 1;
const middle = (b) => [b.x + b.w / 2, b.y + b.h / 2];
const outOfTheBlock = (page) => page.mouse.move(550, 350); // over the map

/** Ends the press's export by the app's own Cancel, by a call in the page: the pointer and the panel's scroll stay as they are. With no Cancel button the end is waited for. */
async function endExport(page, label) {
  const how = await page.evaluate(() => { const cancel = document.querySelector("button.publish-preparing-cancel"); cancel?.click(); return cancel === null ? "waited for, no Cancel button" : "Cancel pressed"; });
  console.log(`${label}: export ${how}, its end ${await page.evaluate(() => window.__run.promise.then((o) => (o.status === "refused" ? `refused: ${o.message}` : o.status)))}`);
}

/** For a press that gets no question: the export, what is under the pressed point, and the file the Layers row names. */
const standing = (page, spot) => page.evaluate(([x, y]) => {
  const el = document.elementFromPoint(x, y), run = window.__run, end = run?.outcome;
  const under = el && `${el.tagName} .${el.getAttribute("class") ?? ""} "${el.textContent.trim().slice(0, 80)}"`;
  return { ended: run?.done, status: end?.status, words: end?.message ?? end?.detail, under, file: document.querySelector(".layers-row-label")?.textContent };
}, spot);

/** A real press on `target` with an export running: the boxes before and after. */
async function pressDuringExport(page, target, label) {
  await startExport(page);
  await target.scrollIntoViewIfNeeded();
  const before = await read(page);
  const { x, y, width: w, height: h } = await target.boundingBox(), pressed = { x, y, w, h };
  const spot = middle(pressed), was = await standing(page, spot);
  expect(!was.ended, `${label}: INCONCLUSIVE, never a pass: the export had ended before the click. Before the click ${JSON.stringify(was)}`);
  await page.mouse.click(...spot);
  await page.waitForSelector(".open-during-export-ask", { state: "attached", timeout: 10_000 }).catch(async (error) => {
    const now = await standing(page, spot);
    console.log(`${label}: no question came. Before the click ${JSON.stringify(was)}; after the wait ${JSON.stringify(now)}; another file open: ${now.file !== was.file}`);
    throw error;
  });
  const after = await read(page);
  expect(!(await page.evaluate(() => window.__run.done)), `${label}: INCONCLUSIVE, never a pass: the export had ended at the reading`);
  return { before, after, pressed };
}

async function stepE1(page, entries, [width, height, layers]) {
  for (let press = 0; press <= entries; press += 1) {
    const label = `E1 entries=${entries}, ${layers} px, ${width}x${height}, ${press === 0 ? "Open" : `Recover ${press}`}`;
    let target = page.locator(".recovery-offer .recovery-recover").nth(press - 1);
    if (press === 0) {
      expect(await page.evaluate(() => typeof window.__SPATIAL_E2E__.e2eSupplyOpenFile === "function"), "no slot for Open: it is not pressed, the real picker would open");
      await page.evaluate((p) => window.__SPATIAL_E2E__.e2eSupplyOpenFile(p), ZONED);
      target = page.locator(".region-layers button", { hasText: "Open GeoParquet" });
    }
    const { before, after, pressed } = await pressDuringExport(page, target, label);
    console.log(`${label}: ${JSON.stringify({ pressed, panel: after.panel, block: after.block, buttons: after.buttons, lines: after.lines, cut: after.cut, text: after.text, maxHeight: after.maxHeight, scrollTop: [before.scrollTop, after.scrollTop], entries: [before.entries, after.entries] })}`);
    expect(before.entries.length === entries, `${label}: ${before.entries.length} entries in the list`);
    expect(after.buttons.length === 2 && after.buttons.every((b) => b.inWindow), `${label}: a button of the question is not inside the window`);
    expect(after.lines >= 3, `${label}: ${after.lines} lines of the question's text show`);
    expect(!(after.text.scrollHeight > after.text.clientHeight + 1 && after.block.h < parseFloat(after.maxHeight) - 1), `${label}: the question's text is cut (${after.text.scrollHeight} px in ${after.text.clientHeight}) while the block, ${after.block.h} px high, is lower than its greatest height ${after.maxHeight} (one pixel allowed for rounding)`);
    expect(JSON.stringify(after.entries) === JSON.stringify(before.entries) && after.scrollTop === before.scrollTop, `${label}: an entry moved`);
    expect(after.block !== null && inside(after.block, after.panel), `${label}: the block is not inside the Layers panel`);
    expect(!meets(after.block, after.map), `${label}: the block covers a part of the map`);
    expect(Math.max(after.block.y - pressed.y - pressed.h, pressed.y - after.block.y - after.block.h) >= 7, `${label}: the block comes nearer than 8 px to the pressed control (one pixel allowed for rounding): block ${after.block.y} to ${after.block.y + after.block.h}, control ${pressed.y} to ${pressed.y + pressed.h}`);
    await page.mouse.click(...middle(after.buttons[0])); // Keep
    await outOfTheBlock(page);
    await page.waitForSelector(".panel-question", { state: "detached", timeout: 5_000 });
    await endExport(page, label);
  }
  return entries + 1;
}

async function stepE2(page) {
  const { after } = await pressDuringExport(page, page.locator(".recovery-offer .recovery-recover").first(), "E2");
  const spot = middle(after.buttons[0]);
  const counts = async () => `${await rows(page, "dataset.openDuringExport")} answers, ${await rows(page, "recover_session")} recoveries`;
  const first = await counts();
  await page.mouse.click(...spot);
  await sleep(500);
  const atSpot = () => page.evaluate(([x, y]) => {
    const found = document.elementFromPoint(x, y);
    const button = found?.closest("button") ?? null;
    return { block: found?.closest(".panel-question") != null, working: button !== null && button.getAttribute("aria-disabled") !== "true", question: document.querySelector(".open-during-export-ask") !== null };
  }, spot);
  const answered = await atSpot();
  expect(answered.block && !answered.question && !answered.working, `E2: after Keep the block does not stand over the spot with its buttons off: ${JSON.stringify(answered)}`);
  const kept = await counts();
  await page.mouse.click(...spot);
  await sleep(1500);
  const second = await atSpot(), then = await counts();
  const readings = `before Keep ${first}; after Keep ${JSON.stringify(answered)}, ${kept}; after the second click ${JSON.stringify(second)}, ${then}`;
  console.log(`E2: spot ${JSON.stringify(spot)}; ${readings}`);
  const failed = [
    [first === "0 answers, 0 recoveries", "0 answers and 0 recoveries before Keep"],
    [kept === "1 answers, 0 recoveries", "1 answer and 0 recoveries after Keep"],
    [then === "1 answers, 0 recoveries", "still 1 answer and 0 recoveries after the second click"],
    [second.block, "the block over the spot after the second click"],
    [!second.question, "no question after the second click"],
  ].filter(([held]) => !held).map(([, condition]) => condition);
  expect(failed.length === 0, `E2: did not hold: ${failed.join("; ")}. Read: ${readings}`);
  await outOfTheBlock(page);
  await page.waitForSelector(".panel-question", { state: "detached", timeout: 5_000 });
  await endExport(page, "E2");
  return "the block stood over the spot, the second click met no button, and the block went when the pointer left it";
}

// E9a and E9b (Amendment 2, item 5): "shown" is both buttons inside the window and inside the block. A condition that does not hold is named.
const shown = (r) => r.block !== null && r.buttons.length === 2 && r.buttons.every((b) => b.inWindow && inside(b, r.block));
const holds = (label, list) => { const failed = list.filter(([held]) => !held).map(([, condition]) => condition); expect(failed.length === 0, `${label}: did not hold: ${failed.join("; ")}`); };
const keepAt = async (page, r) => { await page.mouse.click(...middle(r.buttons[0])); await outOfTheBlock(page); await page.waitForSelector(".panel-question", { state: "detached", timeout: 5_000 }); };
async function reading(page, label) {
  const r = await read(page);
  console.log(`${label}: ${JSON.stringify({ side: r.side, maxHeight: r.maxHeight, panel: r.panel, map: r.map, block: r.block, buttons: r.buttons, lines: r.lines })}`);
  expect(!(await page.evaluate(() => window.__run.done)), `${label}: INCONCLUSIVE, never a pass: the export had ended at the reading`);
  return r;
}

async function stepE9a(page) {
  console.log(`E9a: pressed ${JSON.stringify((await pressDuringExport(page, page.locator(".recovery-offer .recovery-recover").first(), "E9a")).pressed)}`);
  let last;
  for (const [step, height, side] of [["as pressed", 800, "bottom"], ["made lower", 480, "top"], ["high again", 800, "bottom"]]) {
    const label = `E9a ${step}, 1280x${height}`;
    // the new place is waited for before it is read
    if (last !== undefined) await page.setViewportSize({ width: 1280, height }).then(() => page.waitForFunction((was) => document.querySelector(".panel-question")?.style.maxHeight !== was, last.maxHeight, { timeout: 5_000 })).then(() => sleep(500));
    last = await reading(page, label);
    holds(label, [[shown(last), "both buttons inside the window and the block"], [last.block !== null && inside(last.block, last.panel) && !meets(last.block, last.map), "the block inside the panel and not over the map"], [last.side === side, `the question at the ${side}`]]);
  }
  await keepAt(page, last);
  await endExport(page, "E9a");
  return "the buttons shown at 800, at the top at 480, and at the bottom at 800 again";
}

async function stepE9b(page) {
  await pressDuringExport(page, page.locator(".recovery-offer .recovery-recover").first(), "E9b");
  const first = await reading(page, "E9b at the first press");
  holds("E9b at the first press", [[shown(first), "both buttons inside the window and the block"]]);
  await keepAt(page, first);
  const ground = await page.evaluate(() => { // a point where the panel itself is on top, its scrollbar left out
    const panel = document.querySelector(".region-layers"), r = panel.getBoundingClientRect(), left = r.x + panel.clientLeft;
    for (let y = r.y + panel.clientTop + panel.clientHeight - 2; y > r.y; y -= 4) for (let x = left + 2; x < left + panel.clientWidth; x += 8) if (document.elementFromPoint(x, y) === panel) return { x, y, scrollTop: panel.scrollTop, file: document.querySelector(".layers-row-label")?.textContent };
    return null;
  });
  expect(ground !== null, "E9b: no point of the Layers panel has the panel itself as its topmost element");
  await page.mouse.click(ground.x, ground.y);
  const scrollTop = await page.evaluate(() => document.querySelector(".region-layers").scrollTop);
  console.log(`E9b: the panel's ground pressed at ${ground.x} ${ground.y}, scrollTop ${ground.scrollTop} then ${scrollTop}`);
  expect(scrollTop === ground.scrollTop, "E9b: the press on the ground scrolled the panel");
  await page.evaluate((p) => { window.__opened = window.__SPATIAL_E2E__.openPath(p); }, ZONED); // not awaited: it ends only after the answer
  await page.waitForSelector(".open-during-export-ask", { state: "attached", timeout: 10_000 });
  const label = "E9b after the press on the ground", then = await reading(page, label);
  holds(label, [[then.side === first.side, `the same end (${first.side}, then ${then.side})`], [then.maxHeight === first.maxHeight, `the same greatest height (${first.maxHeight}, then ${then.maxHeight})`], [shown(then), "both buttons inside the window and the block"]]);
  await keepAt(page, then);
  const [answer, file] = [await page.evaluate(() => window.__opened), await page.evaluate(() => document.querySelector(".layers-row-label")?.textContent)];
  console.log(`E9b: openPath answered ${answer.code ?? answer.kind}; the file on the map ${file === ground.file ? "is the same" : "changed"}`);
  expect(answer.code === "open.dropped" && file === ground.file, "E9b: after Keep the file was opened");
  await endExport(page, "E9b");
  return "after a press on the panel's ground the question came at the same end and height, and Keep opened nothing";
}

let session = null;
/** A launch with at least `count` entries in the start's list; the window and Layers sized while the map is empty, then the large file on it; `work`; the app killed after. */
async function withApp(count, sizes, work) {
  await makeRecords(count);
  session = await launch(`${count} entries, ${sizes.join(" ")}`);
  const { page } = session;
  await page.waitForFunction((n) => document.querySelectorAll(".recovery-offer .recovery-recover:enabled").length >= n, count, { timeout: 30_000 });
  await size(page, ...sizes);
  const trace = attachConsole(page);
  await open(page, LARGE);
  const rest = await waitForSettle(() => trace.renderTrace(), { quietMs: 2000, timeoutMs: 45_000 });
  console.log(`map at rest: ${rest.settled}, ${rest.count} render-trace lines`);
  expect(rest.settled && rest.count > 0, `${count} entries, ${sizes.join(" ")}: the map did not come to rest before the first export: quiet for 2000 ms ${rest.settled}, ${rest.count} render-trace lines`);
  const result = await work(page, sizes);
  await page.evaluate(() => window.__run?.promise);
  console.log(`window stayed: ${await page.evaluate(() => document.querySelector(".app-header") !== null)}`);
  await session.stop();
  session = null;
  return result;
}

// E3 to E8. No hook answers a question here: each is answered by a real click, and the pointer is then moved out of the answered block.
const ASK = ".open-over-changes-ask";
const asked = (page) => page.waitForSelector(ASK, { state: "attached", timeout: 10_000 });
const workspace = (page) => page.evaluate(() => window.__SPATIAL_E2E__.e2eReadWorkspace());
/** The entry just recovered says so. Only where the list still holds another entry: with none left the answered entries leave. */
const entryAnswered = (page) => page.waitForSelector(".recovery-answered", { timeout: 30_000 });
const recoverButton = (page) => page.locator(".recovery-offer .recovery-recover").first();
/** Presses the answer `button` of the changes question with a real click, then moves the pointer out of the block and waits until it has gone. */
async function answer(page, button) {
  await asked(page);
  await page.locator(button).click();
  await outOfTheBlock(page);
  await page.waitForSelector(".panel-question", { state: "detached", timeout: 5_000 });
}

/** A launch with `count` entries in the start's list and no dataset on the map; `work`; the app killed after. */
async function withEntries(count, label, work) {
  await makeRecords(count);
  session = await launch(label);
  const { page } = session;
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.waitForFunction((n) => document.querySelectorAll(".recovery-offer .recovery-recover:enabled").length >= n, count, { timeout: 30_000 });
  const result = await work(page);
  await session.stop();
  session = null;
  return result;
}

/** An open begun by the hook and not awaited: `window.__open.done` once it has ended or was dropped. */
const beginOpen = (page, path, opts) => page.evaluate(([p, o]) => {
  const open = (window.__open = { done: false });
  open.promise = window.__SPATIAL_E2E__.openPath(p, o).then((out) => ((open.done = true), (open.outcome = out)));
}, [path, opts]);

// C4. Mutation: Recover writes the view as it is.
async function stepE3(page) {
  await recoverButton(page).click();
  await entryAnswered(page);
  const sent = await rows(page, "recover_session");
  await recoverButton(page).click();
  await answer(page, ".open-over-changes-keep");
  await sleep(1000);
  const after = await rows(page, "recover_session"), said = await rows(page, "dataset.openOverChanges");
  expect(sent === 1 && after === 1 && said === 1, `E3: ${sent} recover_session before the second press, ${after} after Keep, ${said} answers`);
  return "the second Recover asked, and Keep sent no recover_session";
}

// Mutation: `admit` resets the style.
async function stepE4(page) {
  await recoverButton(page).click();
  await entryAnswered(page);
  await page.click("#inspector-tab-style");
  if ((await page.$(".style-outline-width")) === null) await page.click(".style-disclosure");
  await page.fill(".style-outline-width", "4"); // a width the second session did not set
  await page.click("#inspector-tab-layer");
  const before = await workspace(page);
  await recoverButton(page).click();
  await answer(page, ".open-over-changes-go");
  await page.waitForFunction(() => document.querySelector(".recovery-cancel") === null, null, { timeout: 60_000 });
  const after = await workspace(page);
  expect(before.style.outlineWidth === 4 && after.style.outlineWidth === 4, `E4: the outline width was ${before.style.outlineWidth} and is ${after.style.outlineWidth}`);
  return "going on, the outline width that the second session did not set stayed";
}

// C2. Mutation: Keep answers true.
async function stepE5(page) {
  await open(page, ZONED);
  await page.fill("input.filter-predicate", "zone = 'residential'");
  await page.click("button.filter-apply");
  await page.waitForSelector(".filter-active", { timeout: 20_000 });
  const sent = await rows(page, "open_dataset");
  await page.evaluate((p) => window.__SPATIAL_E2E__.e2eSupplyOpenFile(p), LARGE);
  await page.locator(".region-layers button", { hasText: "Open GeoParquet" }).click();
  await answer(page, ".open-over-changes-keep");
  await sleep(1000);
  const after = await rows(page, "open_dataset");
  expect(sent === 1 && after === 1, `E5: ${sent} open_dataset before the press, ${after} after Keep`);
  return "the open over an applied filter asked, and Keep sent no open_dataset";
}

// C9 and C10. Mutation: the place is not looked at.
async function stepE6(page) {
  await beginOpen(page, SLOW, { identity: { column: "id" } });
  await page.waitForSelector(".admission-open-cancel", { timeout: 30_000 });
  const held = await recoverButton(page).isDisabled();
  expect(!(await page.evaluate(() => window.__open.done)), "E6: INCONCLUSIVE, never a pass: the slow open had ended at the reading");
  expect(held, "E6: Recover is enabled while the slow open holds the place");
  await page.click(".admission-open-cancel");
  const freed = await recoverButton(page).isEnabled();
  expect(freed, "E6: Recover is not enabled at the Cancel");
  await page.evaluate(() => window.__open.promise);
  return "Recover was disabled while the slow open ran, and enabled at its Cancel";
}

// The values a Recover brought back, saved. Mutation: the save writes no baseline.
async function stepE7(page) {
  await recoverButton(page).click();
  await page.waitForSelector(".filter-active", { timeout: 30_000 }); // the recovered filter is applied
  const folder = join(SCRATCH, "project-e7"); mkdirSync(folder, { recursive: true });
  expect((await page.evaluate((f) => window.__SPATIAL_E2E__.e2eSaveProjectToFolder(f), folder)) === "asked", "E7: the save asked for no folder");
  const saved = readFileSync(join(folder, "project.spatial"), "utf8");
  expect(saved.includes("zone = 'residential'"), "E7: the project file does not hold the recovered filter");
  await beginOpen(page, LARGE);
  await page.waitForFunction((ask) => window.__open.done || document.querySelector(ask) !== null, ASK, { timeout: 60_000 });
  const state = await page.evaluate((ask) => ({ question: document.querySelector(ask) !== null, outcome: window.__open.outcome?.kind }), ASK);
  expect(!state.question && state.outcome === "admitted", `E7: the open after the save: ${JSON.stringify(state)}`);
  return "the saved file held the recovered filter, and the next open did not ask";
}

// C14 and Amendment 4, item 6: the question that follows, in two cells, each with an export that still runs at its readings. Open: the bottom end; the follower's buttons stand at the same place before and
// after they go live. The first Recover with Layers at 200 px: the top end; the block that follows is as high as the answered one. Mutations: a following question is live at once. Open: no `justifyContent`, and the buttons
// move. Recover: no least height, and the block is lower than the answered one; the spot stayed covered when this was run, so the cell shows the height and not the covering.
async function stepE8(page, cell) {
  const label = `E8 ${cell}`;
  await page.click("#inspector-tab-style"); // a change that asks the map for nothing, so that the export starts from a map at rest
  if ((await page.$(".style-outline-width")) === null) await page.click(".style-disclosure");
  await page.fill(".style-outline-width", "3");
  await page.click("#inspector-tab-layer");
  await startExport(page);
  let target = recoverButton(page);
  if (cell === "Open") {
    await page.evaluate((p) => window.__SPATIAL_E2E__.e2eSupplyOpenFile(p), ZONED);
    target = page.locator(".region-layers button", { hasText: "Open GeoParquet" });
  }
  await target.scrollIntoViewIfNeeded();
  await target.click();
  await asked(page);
  const answered = await page.evaluate(() => document.querySelector(".panel-question").getBoundingClientRect().height);
  const go = await page.locator(".open-over-changes-go").boundingBox();
  const spot = middle({ x: go.x, y: go.y, w: go.width, h: go.height });
  await page.mouse.click(...spot);
  const state = () => page.evaluate(([x, y]) => {
    const block = document.querySelector(".panel-question");
    const height = block.getBoundingClientRect().height, least = block.style.minHeight;
    block.style.minHeight = ""; // read and put back in one turn of the page: nothing is painted between
    const without = block.getBoundingClientRect().height;
    block.style.minHeight = least;
    return {
      ended: window.__run.done,
      question: document.querySelector(".open-during-export-ask") !== null,
      off: Array.from(document.querySelectorAll(".open-during-export-choices button"), (b) => b.getAttribute("aria-disabled") === "true"),
      under: document.elementFromPoint(x, y)?.closest(".panel-question") != null,
      side: block.dataset.side, height, without,
      buttons: Array.from(document.querySelectorAll(".open-during-export-choices button"), (b) => { const r = b.getBoundingClientRect(); return [Math.round(r.x), Math.round(r.y)]; }),
    };
  }, spot);
  const first = await state();
  await page.mouse.click(...spot); // the second click of a double click
  await sleep(500);
  const second = await state();
  console.log(`${label}: the answered block ${answered} px high; the following one ${JSON.stringify(first)}; after the second click ${JSON.stringify(second)}`);
  expect(!first.ended, `${label}: INCONCLUSIVE, never a pass: the export had ended at the first reading: ${JSON.stringify([first, second])}`);
  expect(first.question && JSON.stringify(first.off) === "[true,true]" && first.under, `${label}: straight after the first click: ${JSON.stringify(first)}`);
  expect(!second.ended, `${label}: INCONCLUSIVE, never a pass: the export had ended at the second reading: ${JSON.stringify([first, second])}`);
  expect(second.question && (await rows(page, "dataset.openDuringExport")) === 0, `${label}: after the second click the export's question does not stand unanswered: ${JSON.stringify(second)}`);
  if (cell === "Open") {
    await outOfTheBlock(page);
    await page.waitForFunction(() => document.querySelector(".open-during-export-choices button[aria-disabled]") === null, null, { timeout: 5_000 });
    const live = await state();
    console.log(`${label}: the buttons ${JSON.stringify(first.buttons)} while off and ${JSON.stringify(live.buttons)} live; the block ${first.height} then ${live.height} px high`);
    expect(!live.ended, `${label}: INCONCLUSIVE, never a pass: the export had ended at a reading`);
    expect(first.side === "bottom" && live.side === "bottom", `${label}: the question is not at the bottom: ${first.side}, then ${live.side}`);
    expect(live.buttons.length === 2 && live.buttons.every((b, i) => Math.abs(b[0] - first.buttons[i][0]) <= 1 && Math.abs(b[1] - first.buttons[i][1]) <= 1), `${label}: a button moved when it went live`);
    expect(live.height < first.height - 1, `${label}: INCONCLUSIVE, never a pass: the block did not become lower when its buttons came alive, so the cell cannot tell`);
  } else {
    expect(first.side === "top", `${label}: the question is not at the top: ${first.side}`);
    expect(first.height >= answered - 1, `${label}: the following block, ${first.height} px high, is lower than the answered one, ${answered} px`);
    expect(first.without < first.height - 1, `${label}: INCONCLUSIVE, never a pass: the following question is as high without a least height, so the cell cannot tell`);
  }
  await outOfTheBlock(page);
  await page.locator(".open-during-export-keep").click();
  await outOfTheBlock(page);
  await page.waitForSelector(".panel-question", { state: "detached", timeout: 5_000 });
  await endExport(page, label);
  return cell === "Open"
    ? "Open: the export's question came off and under the pointer, the second click did not answer it, and no button moved when it went live"
    : "Recover at 200 px: the following question was as high as the answered one and covered the pressed spot, and the second click did not answer it";
}

/** E3 to E8: the entries each launch needs, and its step. E8 takes `withApp`, since it exports, once for each of its two cells. */
const LATER = {
  E3: () => withEntries(2, "E3", stepE3),
  E4: () => withEntries(2, "E4", stepE4),
  E5: () => withEntries(0, "E5", stepE5),
  E6: () => withEntries(1, "E6", stepE6),
  E7: () => withEntries(1, "E7", stepE7),
  E8: async () => `${await withApp(1, [1366, 768, 260], (page) => stepE8(page, "Open"))}. ${await withApp(1, [1366, 768, 200], (page) => stepE8(page, "Recover"))}`,
};

const steps = process.argv.length > 2 ? process.argv.slice(2) : ["E9a", "E9b", "E1", "E2", ...Object.keys(LATER)];
const hashesBefore = hashes();
const results = [];
try {
  // E9a and E9b first: each wants one entry in the start's list, and E1 and E2 leave three.
  for (const [step, work] of [["E9a", stepE9a], ["E9b", stepE9b]]) if (steps.includes(step)) results.push(`[${step}] PASS: ${await withApp(1, [1280, 800, 260], work)}`);
  if (steps.includes("E1")) {
    let cells = await withApp(1, [1366, 420, 200], (page, at) => stepE1(page, 1, at)); // a window where the block is held to its greatest height
    for (const count of [1, 3]) for (const layers of [200, 260]) for (const [width, height] of [[1366, 768], [1280, 800]]) cells += await withApp(count, [width, height, layers], (page, at) => stepE1(page, count, at));
    results.push(`[E1] PASS: ${cells} cells`);
  }
  if (steps.includes("E2")) results.push(`[E2] PASS: ${await withApp(3, [1366, 768, 200], stepE2)}`);
  for (const [name, run] of Object.entries(LATER)) if (steps.includes(name)) results.push(`[${name}] PASS: ${await run()}`);
} catch (error) {
  results.push(`FAIL (${steps.join(" ")}): ${error.message}`, `debug port answers: ${await portAnswers()}`);
  process.exitCode = 1;
} finally {
  await session?.stop().catch((error) => results.push(`stop: ${error.message}`));
  const same = JSON.stringify(hashes()) === JSON.stringify(hashesBefore);
  process.exitCode ||= same ? 0 : 1;
  console.log([...results, `fixtures' sha256 ${same ? "unchanged" : "CHANGED"}: ${hashesBefore.join(" ")}`].join("\n"));
  rmSync(SCRATCH, { recursive: true, force: true, maxRetries: 10, retryDelay: 500 });
}
