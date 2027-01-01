#!/usr/bin/env node
// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors
// E2E (governance/forms/frontends/THE-PAGE-CANCELS-A-STREAM-WHOSE-CONNECTION-FAILED-FULL-PREREGISTRATION.md section 6): a data channel connection that fails, in real WebView2.
// Run from frontends/shell: `node e2e/failed-connection.mjs --at base|head --file <path> --out <folder> --e1|--e2|--e3|--e4|--e5`. `<path>` is the file BA; the suite compares its sha256 and only reads it.
// Before the file is opened, `page.evaluate` replaces `window.WebSocket`: of the connections that carry the data channel's subprotocol, the next n go to a loopback port of this suite (E1, E2: opened and closed; E3: one that never answers). The product is not changed.
//   E1: one failure, at the open. The failed-load sentence in both columns. base: no `cancel` row in the Console, no close line. head: one `cancel` row at ok, one close line in this launch's session log.
//   E2: four failures, by the open and three Applies of `id >= 0`, each waited for; then one Apply over a working connection; all within 25 s of the open. base: refused with engine.connections_exhausted. head: not refused.
//       VOID if the 25 s are passed, or the base is not refused. The suite makes the failures itself: it shows the mechanism, not that a user meets it.
//   E3 (A-CLEAR-OF-THE-MAP-ASKS-FOR-NO-TILE-FULL-PREREGISTRATION.md section 6 (b)): the Filter panel at a refused Apply. The first four data connections go to a server that accepts and never answers, so the open and three Applies
//       of `id >= 0` hold the four stream connections; the fifth request, an Apply of `id >= 1`, is refused. Read: the refusal, the applied line, the field, a picture of the panel, the status line (recorded, not predicted), and this launch's `candidate-look-refused`
//       lines (two, engine.connections_exhausted, class stream, filter=set, no filter text). VOID if the fifth press comes over 25 s after the open, fewer than four connections were made, one of the four closed or failed before the refusal was read,
//       or the log was not copied; after a VOID it is run once more and both are reported. It shows the panel only: the second request is refused too, so the map stays empty.
//       That is the column base. head (THE-MAP-COMES-BACK-AFTER-A-FILTER-CHANGE-REFUSED-TWICE-FULL-PREREGISTRATION.md section 6, as are E4 and E5): the change stops the look before it, so the fifth is not refused and the Console has a `cancel` at ok for each of the four replaced looks.
//   E4 (its R1 and R3): the map fills under `id >= 0`. The suite holds the four stream connections with four tickets it asks for with the page's own `viewport_query` (the dataset's handle read from the Console) and does not redeem, applies `id >= 1`, waits 5 s, gives the four back with `cancel`, pans once.
//       base: two refusals and no sentence. head: two refusals, the not-loaded sentence inside the window, no request in the 5 s, and after the pan batches, with that sentence gone. VOID if fewer than four tickets are granted, the change is not refused twice, over 25 s pass from the first ticket to the refusals, or the log was not copied.
//   E5 (its R2): as E4, on a map that never drew, its first connection having failed. base: after the pan no request, and no batch. head: as E4, and the pan sends one request with no area.
// The session log is this launch's own alone (the rule of `ownLogs`, unplaced-rows-timing.mjs): a stamp not before the second of the launch, exactly one match, copied into --out. The log folder is listed by name; no other file there is opened.
// The store and the audit log lie in the run's own folder. Exit 0 as the column has it (the close line only where the log was read; the last line says when it was not), 1 not as it has it, 2 VOID, 3 the app did not come up. No docs/08 figure, nothing on macOS or Linux, no timing (every wait is a harness bound on readiness, ADR-018).
import { createHash } from "node:crypto";
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, realpathSync } from "node:fs";
import net from "node:net";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const LOG_DIR = join(process.env.LOCALAPPDATA ?? "", "dev.spatialide.shell", "logs"); // the profile's own, taken before it is replaced below
const RUN = mkdtempSync(join(realpathSync.native(tmpdir()), "spatial-failed-connection-"));
mkdirSync(join(RUN, "spatial-store"), { recursive: true });
process.env.LOCALAPPDATA = join(RUN, "spatial-store");
process.env.SPATIAL_IDE_AUDIT_LOG ??= join(RUN, "audit.jsonl");
const { attachOrLaunch, attachConsole, waitForSettle, canvasRect } = await import("./lib.mjs");

const argv = process.argv.slice(2);
const argOf = (name) => (argv.includes(name) ? argv[argv.indexOf(name) + 1] : undefined);
const AT = argOf("--at");
const FILE = resolve(argOf("--file") ?? "");
const OUT = argOf("--out");
const STEPS = ["E1", "E2", "E3", "E4", "E5"].filter((s) => argv.includes(`--${s.toLowerCase()}`));
const STEP = STEPS.length === 1 ? STEPS[0] : null;
const FILE_SHA256 = "ecd374021e32b099a6360f7383ca5be6fd0f349c5e4f09041ff34cb10ed149c1";
const SUBPROTOCOL = "spatial-dp.v0";
const FAILED_LOAD = "The map couldn\u2019t load data from this file. Reopen the file to try again.";
const EXHAUSTED = "engine.connections_exhausted";
const NOT_LOADED = "The map couldn\u2019t load data for this view. Pan or zoom to try again.";
const LOOK_ROWS = "10000"; // the first look's row limit, as its request carries it
const PAN_PX = 200;
const E2_BOUND_MS = 25_000;
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));
const sha256 = (path) => createHash("sha256").update(readFileSync(path)).digest("hex");
const ownLogs = (names, second) => names.filter((name) => Number(/^session-(\d+)\.log$/.exec(name)?.[1] ?? -1) >= second);
class Void extends Error {}

async function waitFor(what, read, predicate, timeoutMs) {
  const start = Date.now();
  let last;
  while (Date.now() - start < timeoutMs) {
    last = await read();
    if (predicate(last)) return last;
    await sleep(100);
  }
  throw new Void(`waited ${timeoutMs}ms for ${what}; the last reading was ${JSON.stringify(last)}`);
}
/** A loopback port that was open and is closed again. */
const closedPort = () =>
  new Promise((done, failed) => {
    const server = net.createServer().once("error", failed);
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      server.close(() => done(port));
    });
  });

/** A loopback port that accepts and never answers (E3). The process's exit closes it. */
const silentPort = () =>
  new Promise((done, failed) => {
    const server = net.createServer((socket) => socket.on("error", () => {})).once("error", failed);
    server.listen(0, "127.0.0.1", () => done(server.address().port));
  });

/** In the page. Of the connections with the data channel's subprotocol, the next `failures` go to `port`; each one's events are kept, never its address or protocols. */
function replaceSocket({ port, failures, subprotocol }) {
  const Real = window.WebSocket;
  const connections = (window.__failedConnection = []);
  let left = failures;
  window.WebSocket = class extends Real {
    constructor(url, protocols) {
      const data = [].concat(protocols ?? []).includes(subprotocol);
      const refuse = data && left > 0;
      const target = new URL(url);
      if (refuse) {
        left -= 1;
        target.hostname = "127.0.0.1";
        target.port = String(port);
      }
      super(refuse ? target.href : url, protocols);
      if (!data) return;
      const seen = { toSuitePort: refuse, events: [] };
      connections.push(seen);
      for (const name of ["open", "error"]) this.addEventListener(name, () => seen.events.push(name));
      this.addEventListener("close", (ev) => seen.events.push(`close ${ev.code} ${ev.wasClean ? "clean" : "not clean"}`));
    }
  };
}
const connections = (page) => page.evaluate(() => window.__failedConnection ?? null);
const closedCount = (list) => (list ?? []).filter((c) => c.events.some((e) => e.startsWith("close"))).length;
const failure = (page, n) => waitFor(`failed connection ${n}`, () => connections(page), (list) => closedCount(list) >= n, 20_000);
const textOf = (page, selector) => page.evaluate((s) => document.querySelector(s)?.textContent ?? null, selector);
const made = (page, n) => waitFor(`data connection ${n}`, () => connections(page), (list) => (list?.length ?? 0) >= n, 20_000);
async function apply(page, text = "id >= 0") {
  await page.fill("input.filter-predicate", text);
  await page.click("button.filter-apply");
}
/** The Console's rows, expanded with every group open (as `failed-first-look.mjs` reads it). */
async function consoleRows(page) {
  await page.evaluate(() => {
    const panel = document.querySelector(".console-disclosure");
    if (panel && panel.getAttribute("aria-expanded") !== "true") panel.click();
  });
  await sleep(500);
  await page.evaluate(() => document.querySelectorAll('.console-group-header[aria-expanded="false"]').forEach((el) => el.click()));
  await sleep(500);
  return page.evaluate(() =>
    [...document.querySelectorAll(".console-entry")].map((el) => ({
      header: el.querySelector(".console-entry-header")?.textContent ?? el.querySelector(".console-entry-prose")?.textContent ?? "",
      outcome: el.querySelector(".console-outcome")?.textContent ?? "",
      refusal: el.querySelector(".console-refusal")?.textContent ?? "",
      request: el.querySelector(".console-request-text")?.textContent ?? "",
    }))
  );
}
/** A Console row of a look: `viewport_query` with no area and the first look's limit, not the rows with no place. */
function isLook(row) {
  if (row.header !== "viewport_query") return false;
  const request = JSON.parse(row.request);
  return request.bbox === null && request.limit === LOOK_ROWS && request.unplaced_rows === false;
}
async function pan(page) {
  const rect = await canvasRect(page);
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  for (let i = 1; i <= 12; i++) await page.mouse.move(x + (PAN_PX * i) / 12, y + (PAN_PX * i) / 24);
  await page.mouse.up();
}

/** E3 from the fifth press on: four data connections wait unanswered and hold the four tickets. No refusal is a result, printed and not ok; it is no VOID. */
async function refusedPanel(page, consoleHandle, opened) {
  await apply(page, "id >= 1");
  const pressed = Date.now() - opened;
  if (pressed > E2_BOUND_MS) throw new Void(`E3: the fifth press came ${pressed}ms after the open, over the ${E2_BOUND_MS}ms`);
  const read = async () => ({ refusal: await textOf(page, ".filter-refusal"), connections: (await connections(page))?.length ?? 0 });
  await waitFor("a refusal or a fifth connection", read, (r) => r.refusal !== null || r.connections >= 5, 20_000).catch((e) => {
    if (!(e instanceof Void)) throw e;
  });
  await waitForSettle(() => consoleHandle.renderTrace(), { quietMs: 3000, timeoutMs: 30_000 });
  const panel = await page.evaluate(() => {
    const text = (s) => document.querySelector(s)?.textContent ?? null;
    return {
      refusal: text(".filter-refusal"),
      words: text(".filter-refusal .admission-refusal-message"),
      applied: text(".filter-active"),
      status: text(".residency-status"),
      field: document.querySelector("input.filter-predicate")?.value ?? null,
      sockets: window.__failedConnection ?? [],
    };
  });
  const held = panel.sockets.filter((c) => c.toSuitePort);
  if (held.length < 4 || held.some((c) => c.events.some((e) => e === "error" || e.startsWith("close")))) throw new Void(`E3: not four connections still waiting when the panel was read: ${JSON.stringify(held)}`);
  await page.locator(".filter-panel").screenshot({ path: join(OUT, `E3-filter-panel-${Math.floor(opened / 1000)}.png`) });
  console.log(`E3  the fifth press within ${E2_BOUND_MS}ms of the open: yes; filter refusal ${JSON.stringify(panel.refusal)}; applied ${JSON.stringify(panel.applied)}; field ${JSON.stringify(panel.field)}; status line (recorded, not predicted) ${JSON.stringify(panel.status)}`);
  if (panel.refusal === null && AT === "base") console.log("E3  NO REFUSAL under the field: stop and report, nothing is patched");
  const rows = await consoleRows(page);
  if (AT === "base") return { rows, ok: panel.refusal?.includes(EXHAUSTED) === true && !!panel.words && panel.field === "id >= 1" && panel.applied === "Applied: id >= 0" };
  const fifthLook = rows.flatMap((r, i) => (isLook(r) ? [i] : []))[4];
  const cancelled = rows.slice(0, fifthLook).filter((r) => r.header === "cancel" && r.outcome === "ok").length;
  console.log(`E3  cancel rows at ok before the fifth look's request: ${cancelled}; the fifth look's request ${fifthLook === undefined ? "not found" : "found"}`);
  return { rows, ok: panel.refusal === null && panel.field === "id >= 1" && panel.applied === "Applied: id >= 1" && fifthLook !== undefined && cancelled === 4 };
}

/** E4 and E5: four tickets asked for and not redeemed hold the four stream connections; the change is refused twice; the four are given back; one pan. */
async function heldByTickets(page, consoleHandle, opened) {
  const settle = () => waitForSettle(() => consoleHandle.renderTrace(), { quietMs: 3000, timeoutMs: 30_000 });
  const traced = (name) => consoleHandle.renderTrace().filter((e) => e.text.includes(`[render-trace] ${name} `)).length;
  const shot = (name) => page.screenshot({ path: join(OUT, `${STEP}-window-${name}-${Math.floor(opened / 1000)}.png`) });
  if (STEP === "E4") {
    await settle();
    await apply(page);
    await waitFor("the applied line", () => textOf(page, ".filter-active"), (t) => t === "Applied: id >= 0", 20_000);
  } else {
    await failure(page, 1);
    await waitFor("the failed-load sentence", () => textOf(page, ".residency-status"), (t) => t === FAILED_LOAD, 30_000);
  }
  await settle();
  const drawn = traced("batch");
  if (drawn > 0 !== (STEP === "E4")) throw new Void(`${STEP}: ${drawn} batch line(s) before the hold`);
  const look = (await consoleRows(page)).find(isLook);
  await page.evaluate(() => document.querySelector(".console-disclosure")?.click()); // closed again: the window is as the person had it
  if (!look) throw new Void(`${STEP}: no look's request in the Console`);
  const request = { ...JSON.parse(look.request), filter: null };
  await settle();

  const firstTicket = Date.now();
  const tickets = await page.evaluate(async (request) => {
    const got = [];
    for (let i = 0; i < 4; i++) got.push(await window.__TAURI_INTERNALS__.invoke("viewport_query", { request }).then((r) => r.stream, (e) => ({ refused: e })));
    return got;
  }, request);
  if (tickets.some((t) => typeof t !== "string")) throw new Void(`${STEP}: not four tickets granted: ${JSON.stringify(tickets)}`);
  await apply(page, "id >= 1");
  await waitFor("a refusal under the field", () => textOf(page, ".filter-refusal"), (t) => t !== null, 20_000);
  await settle();
  const toRefusals = Date.now() - firstTicket; // an upper bound: the reading comes after the second refusal
  if (toRefusals > E2_BOUND_MS) throw new Void(`${STEP}: ${toRefusals}ms from the first ticket, over the ${E2_BOUND_MS}ms`);
  const queries = traced("viewport_query");
  await sleep(5000);
  const inWait = traced("viewport_query") - queries;
  const seen = await page.evaluate(() => {
    const line = document.querySelector(".residency-status");
    const box = line?.getBoundingClientRect();
    return {
      line: line?.textContent ?? null,
      applied: document.querySelector(".filter-active")?.textContent ?? null,
      inWindow: !!box && box.width > 0 && box.height > 0 && box.left >= 0 && box.top >= 0 && box.right <= window.innerWidth && box.bottom <= window.innerHeight,
      window: `${window.innerWidth}x${window.innerHeight}`,
    };
  });
  await shot("refused");

  const givenBack = await page.evaluate(
    ({ skp, handles }) => Promise.all(handles.map((handle) => window.__TAURI_INTERNALS__.invoke("cancel", { request: { skp, handle } }).then(() => "ok", (e) => JSON.stringify(e)))),
    { skp: request.skp, handles: tickets }
  );
  await sleep(2000); // a connection comes back a moment after its cancel, and nothing in the page shows it
  const before = traced("batch");
  await pan(page);
  await settle();
  const batches = traced("batch") - before;
  const lineAfterPan = await textOf(page, ".residency-status");
  await shot("after-pan");

  const rows = await consoleRows(page);
  const refusals = rows.flatMap((r, i) => (r.header === "viewport_query" && r.outcome === "refused" && r.refusal.includes(EXHAUSTED) ? [i] : []));
  if (refusals.length < 2) throw new Void(`${STEP}: ${refusals.length} refused viewport_query row(s): the change was not refused twice, the hold had gone`);
  const sent = rows.slice(refusals[1] + 1).filter((r) => r.header === "viewport_query");
  const noArea = sent.filter(isLook).length;
  console.log(`${STEP}  four tickets given back: ${JSON.stringify(givenBack)}; refused rows ${refusals.length}; status line ${JSON.stringify(seen.line)}, inside the window ${seen.inWindow} (window ${seen.window}); applied ${JSON.stringify(seen.applied)}; requests in the 5 s ${inWait}`);
  console.log(`${STEP}  after the pan: ${sent.length} viewport_query row(s), ${noArea} of them a look with no area; ${batches} batch line(s); status line ${JSON.stringify(lineAfterPan)}`);
  if (AT === "base") return { rows, ok: STEP === "E4" ? seen.line === null : sent.length === 0 && batches === 0 };
  const said = seen.line === NOT_LOADED && seen.inWindow && inWait === 0 && batches > 0 && lineAfterPan !== NOT_LOADED;
  return { rows, ok: said && (STEP === "E4" ? seen.applied === "Applied: id >= 0" : noArea === 1) };
}

/** One step. Returns what the page showed, and `ok`: whether it is as the column `--at` names has it. */
async function run(page, consoleHandle) {
  await waitFor("the app header and openPath", () => page.evaluate(() => document.querySelector(".app-header") !== null && typeof window.__SPATIAL_E2E__?.openPath === "function"), (r) => r === true, 90_000);
  const port = STEP === "E3" ? await silentPort() : await closedPort();
  await page.evaluate(replaceSocket, { port, failures: { E1: 1, E2: 4, E3: 4, E4: 0, E5: 1 }[STEP], subprotocol: SUBPROTOCOL });
  const opened = Date.now();
  const outcome = await page.evaluate((p) => window.__SPATIAL_E2E__.openPath(p), FILE);
  if (outcome?.kind !== "admitted") throw new Void(`openPath returned ${JSON.stringify(outcome)}`);
  if (STEP === "E4" || STEP === "E5") return heldByTickets(page, consoleHandle, opened);
  const next = STEP === "E3" ? made : failure; // E3's connections never fail: it waits for each to be made
  await next(page, 1);
  if (STEP === "E1") {
    await waitFor("a status line", () => textOf(page, ".residency-status"), (t) => t !== null, 30_000);
    await waitForSettle(() => consoleHandle.renderTrace(), { quietMs: 3000, timeoutMs: 30_000 });
    const line = await textOf(page, ".residency-status");
    const rows = await consoleRows(page);
    const cancels = rows.filter((r) => r.header === "cancel");
    const asColumn = AT === "base" ? cancels.length === 0 : cancels.length === 1 && cancels[0].outcome === "ok";
    console.log(`E1  status line ${JSON.stringify(line)}; cancel rows ${JSON.stringify(cancels.map((r) => r.outcome))}`);
    return { rows, ok: line === FAILED_LOAD && asColumn };
  }
  for (let n = 2; n <= 4; n++) {
    await apply(page);
    await next(page, n);
  }
  if (STEP === "E3") return refusedPanel(page, consoleHandle, opened);
  const lineAfterFour = await textOf(page, ".residency-status");
  await apply(page);
  const fifth = await waitFor(
    "the fifth request's refusal or connection",
    async () => ({ refusal: await textOf(page, ".filter-refusal"), connections: (await connections(page))?.length ?? 0 }),
    (r) => r.refusal !== null || r.connections >= 5,
    20_000
  );
  const elapsed = Date.now() - opened;
  if (elapsed > E2_BOUND_MS) throw new Void(`E2: ${elapsed}ms since the open, over the ${E2_BOUND_MS}ms`);
  await waitForSettle(() => consoleHandle.renderTrace(), { quietMs: 3000, timeoutMs: 30_000 });
  const line = await textOf(page, ".residency-status");
  const refused = fifth.refusal?.includes(EXHAUSTED) === true;
  console.log(`E2  within ${E2_BOUND_MS}ms of the open: yes; status line after four failures ${JSON.stringify(lineAfterFour)}; the fifth: filter refusal ${JSON.stringify(fifth.refusal)}; status line ${JSON.stringify(line)}`);
  if (AT === "base" && !refused) throw new Void("E2: the base is not refused");
  const rows = await consoleRows(page);
  return { rows, ok: AT === "base" ? refused : fifth.refusal === null && fifth.connections >= 5 };
}

async function main() {
  if ((AT !== "base" && AT !== "head") || !argOf("--file") || !OUT || STEP === null) {
    console.error("failed-connection: --at base|head --file <path> --out <folder> --e1|--e2|--e3|--e4|--e5");
    process.exit(2);
  }
  if (!existsSync(FILE) || sha256(FILE) !== FILE_SHA256) {
    console.error("failed-connection: the file is missing or its sha256 is not the form's");
    process.exit(2);
  }
  mkdirSync(OUT, { recursive: true });
  console.log(`failed-connection --at ${AT} --${STEP.toLowerCase()}: run folder ${RUN}; the file's sha256 is the form's`);
  const launched = Math.floor(Date.now() / 1000);
  let session;
  try {
    session = await attachOrLaunch();
  } catch (e) {
    console.error(`failed-connection: the app did not come up: ${e.message}`);
    process.exit(3);
  }
  if (!session.launched) {
    console.error("failed-connection: an app is already listening on the debug port; stop it and run again");
    await session.browser.close().catch(() => {});
    process.exit(2);
  }
  const consoleHandle = attachConsole(session.page);
  let result = null;
  let voided = null;
  let seen = null;
  try {
    result = await run(session.page, consoleHandle);
  } catch (e) {
    voided = e instanceof Void ? e.message : `fatal: ${e?.stack ?? e}`;
  } finally {
    seen = await connections(session.page).catch(() => null);
    console.log(`the window stayed: ${await session.page.evaluate(() => true).catch(() => false)}; page errors: ${consoleHandle.entries.filter((e) => e.kind === "pageerror").length}`);
    consoleHandle.dispose();
    await session.stop().catch(() => {});
  }
  console.log(`data connections, in order: ${JSON.stringify(seen)}`);
  if (result) console.log(`Console rows: ${JSON.stringify(result.rows.map((r) => [r.header, r.outcome, r.refusal].filter(Boolean).join(" | ")))}`);

  const mine = existsSync(LOG_DIR) ? ownLogs(readdirSync(LOG_DIR), launched) : [];
  let closes = null;
  let looks = [];
  if (mine.length === 1) {
    copyFileSync(join(LOG_DIR, mine[0]), join(OUT, mine[0]));
    const lines = readFileSync(join(OUT, mine[0]), "utf8").split("\n").map((l) => l.replace(/^\d+ /, ""));
    closes = lines.filter((l) => l.startsWith("stream-connection-closed "));
    looks = lines.filter((l) => l.startsWith("candidate-look-refused "));
    const kept = lines.filter((l) => /^(stream-connection-closed|failed-connection-cancel-rejected|candidate-untiled-terminal|candidate-look-refused|filter-recovery-failed) /.test(l));
    console.log(`session log copied to ${join(OUT, mine[0])}: ${closes.length} close line(s); lines read: ${JSON.stringify(kept)}`);
  } else {
    console.log(`session log NOT copied: ${mine.length} files qualify; nothing is claimed of the log`);
  }
  if (["E3", "E4", "E5"].includes(STEP) && closes === null) voided ??= `${STEP}: this launch's log was not copied`;
  if (voided) {
    console.log(`VOID  ${voided}`);
    process.exit(2);
  }
  const lookOk = (l) => l.includes(`${EXHAUSTED} {"class":"stream"`) && (STEP === "E5" || l.includes(" filter=set ")) && !l.includes("id >=");
  const refusedLooks = { E3: AT === "base" ? 2 : 0, E4: 2, E5: 2 }[STEP];
  const logOk = refusedLooks !== undefined ? looks.length === refusedLooks && looks.every(lookOk) : STEP !== "E1" || closes === null || closes.length === (AT === "base" ? 0 : 1);
  const ok = result.ok && logOk;
  console.log(`==== ${STEP} ${ok ? "as" : "NOT as"} the column ${AT} has it${closes === null ? "; the log was not read" : ""} ====`);
  process.exit(ok ? 0 : 1);
}
await main();
