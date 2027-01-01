#!/usr/bin/env node
// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors
// E2E (governance/forms/frontends/THE-PAGE-CANCELS-A-STREAM-WHOSE-CONNECTION-FAILED-FULL-PREREGISTRATION.md section 6): a data channel connection that fails, in real WebView2.
// Run from frontends/shell: `node e2e/failed-connection.mjs --at base|head --file <path> --out <folder> --e1|--e2|--e3` (--e3: head only). `<path>` is the file BA; the suite compares its sha256 and only reads it.
// Before the file is opened, `page.evaluate` replaces `window.WebSocket`: of the connections that carry the data channel's subprotocol, the next n go to a loopback port of this suite (E1, E2: opened and closed; E3: one that never answers). The product is not changed.
//   E1: one failure, at the open. The failed-load sentence in both columns. base: no `cancel` row in the Console, no close line. head: one `cancel` row at ok, one close line in this launch's session log.
//   E2: four failures, by the open and three Applies of `id >= 0`, each waited for; then one Apply over a working connection; all within 25 s of the open. base: refused with engine.connections_exhausted. head: not refused.
//       VOID if the 25 s are passed, or the base is not refused. The suite makes the failures itself: it shows the mechanism, not that a user meets it.
//   E3, head only (A-CLEAR-OF-THE-MAP-ASKS-FOR-NO-TILE-FULL-PREREGISTRATION.md section 6 (b)): the Filter panel at a refused Apply. The first four data connections go to a server that accepts and never answers, so the open and three Applies
//       of `id >= 0` hold the four stream connections; the fifth request, an Apply of `id >= 1`, is refused. Read: the refusal, the applied line, the field, a picture of the panel, the status line (recorded, not predicted), and this launch's `candidate-look-refused`
//       lines (two, engine.connections_exhausted, class stream, filter=set, no filter text). VOID if the fifth press comes over 25 s after the open, fewer than four connections were made, one of the four closed or failed before the refusal was read,
//       or the log was not copied; after a VOID it is run once more and both are reported. It shows the panel only: the second request is refused too, so the map stays empty.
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
const { attachOrLaunch, attachConsole, waitForSettle } = await import("./lib.mjs");

const argv = process.argv.slice(2);
const argOf = (name) => (argv.includes(name) ? argv[argv.indexOf(name) + 1] : undefined);
const AT = argOf("--at");
const FILE = resolve(argOf("--file") ?? "");
const OUT = argOf("--out");
const STEPS = ["E1", "E2", "E3"].filter((s) => argv.includes(`--${s.toLowerCase()}`));
const STEP = STEPS.length === 1 ? STEPS[0] : null;
const FILE_SHA256 = "ecd374021e32b099a6360f7383ca5be6fd0f349c5e4f09041ff34cb10ed149c1";
const SUBPROTOCOL = "spatial-dp.v0";
const FAILED_LOAD = "The map couldn\u2019t load data from this file. Reopen the file to try again.";
const EXHAUSTED = "engine.connections_exhausted";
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
    }))
  );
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
  if (panel.refusal === null) console.log("E3  NO REFUSAL under the field: stop and report, nothing is patched");
  const rows = await consoleRows(page);
  return { rows, ok: panel.refusal?.includes(EXHAUSTED) === true && !!panel.words && panel.field === "id >= 1" && panel.applied === "Applied: id >= 0" };
}

/** E1, E2 or E3. Returns what the page showed, and `ok`: whether it is as the column `--at` names has it. */
async function run(page, consoleHandle) {
  await waitFor("the app header and openPath", () => page.evaluate(() => document.querySelector(".app-header") !== null && typeof window.__SPATIAL_E2E__?.openPath === "function"), (r) => r === true, 90_000);
  const port = STEP === "E3" ? await silentPort() : await closedPort();
  await page.evaluate(replaceSocket, { port, failures: STEP === "E1" ? 1 : 4, subprotocol: SUBPROTOCOL });
  const opened = Date.now();
  const outcome = await page.evaluate((p) => window.__SPATIAL_E2E__.openPath(p), FILE);
  if (outcome?.kind !== "admitted") throw new Void(`openPath returned ${JSON.stringify(outcome)}`);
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
  if ((AT !== "base" && AT !== "head") || !argOf("--file") || !OUT || STEP === null || (STEP === "E3" && AT === "base")) {
    console.error("failed-connection: --at base|head --file <path> --out <folder> --e1|--e2|--e3 (--e3: head only)");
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
  if (STEP === "E3" && closes === null) voided ??= "E3: this launch's log was not copied";
  if (voided) {
    console.log(`VOID  ${voided}`);
    process.exit(2);
  }
  const lookOk = (l) => l.includes(`${EXHAUSTED} {"class":"stream"`) && l.includes(" filter=set ") && !l.includes("id >=");
  const logOk = STEP === "E3" ? looks.length === 2 && looks.every(lookOk) : STEP !== "E1" || closes === null || closes.length === (AT === "base" ? 0 : 1);
  const ok = result.ok && logOk;
  console.log(`==== ${STEP} ${ok ? "as" : "NOT as"} the column ${AT} has it${closes === null ? "; the log was not read" : ""} ====`);
  process.exit(ok ? 0 : 1);
}
await main();
