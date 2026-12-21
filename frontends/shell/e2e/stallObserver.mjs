// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

// E2E TEST SURFACE (e2e/README.md) -- the re-centring stall observer (RECENTRE-STALL-THREE-OBSERVATIONS-PREREGISTRATION.md section 2.3 and 2.4). HARNESS ONLY, behind `--stall-observe <tag>` in
// `recentre-crossing.mjs` and `pan-anchor.mjs`; it is no product code and registers no hook. It installs a page heartbeat by `page.evaluate` after each reload (the diagnostic's precedent), runs the
// controls, and writes `e2e/out/stall-<tag>.jsonl` (opened with `wx`, never overwritten): every record, console lines and node marks alike, through ONE ordered queue in the order node receives or makes
// it, each with its arrival number `n` and its page load `load` (page times restart at each reload). `stallObserverRead.mjs` computes every reading from that file. Observations from one machine.

import { closeSync, mkdirSync, openSync, writeSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Values (section 7), each declared at its own site; the reader declares the rest.
export const LINE_PREFIX = "[stall-obs]";
export const HEARTBEAT_MS = 50;
export const KEEP_GAP_MS = 200;
export const POSITIVE_LOOP_MS = 300; // the positive control's busy loop
export const NEGATIVE_IDLE_MS = 2_000; // the negative control's idle time
export const TIMER_READS = 1_000;
export const TICK_BODIES = 10_000;
export const CLOSE_BOUND_MS = 10_000; // each closing read is raced against this
const OUT_DIR = join(dirname(dirname(fileURLToPath(import.meta.url))), "e2e", "out"); // gitignored
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** The tag after `--stall-observe`, or null when the flag is absent. A missing or odd tag is a usage error (exit 2): the tag names a file. */
export function stallObserveTag(argv) {
  const at = argv.indexOf("--stall-observe");
  if (at === -1) return null;
  const tag = argv[at + 1];
  if (!tag || !/^[A-Za-z0-9._-]+$/.test(tag)) {
    console.error("--stall-observe needs a <tag> of letters, digits, '.', '_' and '-' (it names e2e/out/stall-<tag>.jsonl)");
    process.exit(2);
  }
  return tag;
}

// In the page: the heartbeat. Each kept gap is sent once, at the tick that ends it, with the page times of the tick that begins it and of that tick, and `document.visibilityState` as that tick reads it.
function installHeartbeat(cfg) {
  const old = window.__stallObs;
  if (old) clearInterval(old.timer);
  const tick = (s) => {
    const now = performance.now();
    s.ticks++;
    if (now - s.last >= cfg.keepGapMs) {
      s.kept++;
      console.debug(`${cfg.prefix} gap gapStart=${s.last} gapEnd=${now} visibilityState=${document.visibilityState}`);
    }
    s.last = now;
  };
  const s = { ticks: 0, kept: 0, last: performance.now(), tick };
  s.timer = setInterval(() => tick(s), cfg.heartbeatMs);
  if (!old) document.addEventListener("visibilitychange", () => console.debug(`${cfg.prefix} visibilitychange t=${performance.now()} visibilityState=${document.visibilityState}`));
  window.__stallObs = s;
}

export async function openStallObserver(page, tag) {
  mkdirSync(OUT_DIR, { recursive: true });
  const file = join(OUT_DIR, `stall-${tag}.jsonl`);
  const fd = openSync(file, "wx"); // never overwrites
  let n = 0, load = 0, step = 0, type = null, queue = Promise.resolve();
  // `make` runs in the queue, so a record that needs an await (a console argument's value) cannot overtake an earlier one; `n` and `load` are fixed at receipt.
  const push = (make) => {
    const arrival = ++n, rcv = Date.now(), at = load;
    queue = queue.then(async () => {
      try {
        const rec = await make();
        if (rec) writeSync(fd, `${JSON.stringify({ n: arrival, rcv, load: at, ...rec })}\n`);
      } catch { /* a preview-only line */ }
    });
  };
  page.on("console", (m) => {
    const text = m.text();
    if (text.startsWith(LINE_PREFIX)) push(() => ({ kind: "console", text }));
    else if (text.startsWith("[render-trace] layers") || text.startsWith("[render-trace] view-state")) {
      const a = m.args(), kind = text.startsWith("[render-trace] layers") ? "layers" : "view-state";
      push(async () => (a.length >= 3 ? { kind, ...(await a[2].jsonValue()) } : null));
    }
  });
  const control = (name, fields) => push(() => ({ kind: "control", name, ...fields }));
  const clockCheck = async (name) => {
    const nodeT0 = performance.now(), pageT = await page.evaluate(() => performance.now()), nodeT1 = performance.now();
    control(name, { nodeT0, pageT, nodeT1 });
  };
  const bounded = (p) => {
    let timer;
    return Promise.race([p, new Promise((_, rej) => { timer = setTimeout(() => rej(new Error(`no answer within ${CLOSE_BOUND_MS} ms`)), CLOSE_BOUND_MS); })]).finally(() => clearTimeout(timer));
  };
  return {
    file,
    /** Call just before the suite reloads the page: every later record is of the new page load. */
    newLoad() { load++; },
    /** A step's start; the node marks that follow belong to it. `kind` is open, drag, wheel, dblclick, fit or seam. */
    step(kind) { step++; type = kind; this.mark("start"); },
    mark(phase) { const s = step, t = type; push(() => ({ kind: "mark", step: s, type: t, phase })); },
    /** After a reload and before the fixture is opened: install the heartbeat and run the controls. */
    async installAndControl() {
      await page.evaluate(installHeartbeat, { prefix: LINE_PREFIX, heartbeatMs: HEARTBEAT_MS, keepGapMs: KEEP_GAP_MS });
      control("negative", { idleMs: NEGATIVE_IDLE_MS, ...(await page.evaluate(async (ms) => { const s = window.__stallObs, k0 = s.kept; await new Promise((r) => setTimeout(r, ms)); return { keptGaps: s.kept - k0, vis: document.visibilityState }; }, NEGATIVE_IDLE_MS)) });
      control("positive", { loopMs: POSITIVE_LOOP_MS, ...(await page.evaluate((ms) => { const a = performance.now(); while (performance.now() - a < ms); return { loopStart: a, loopEnd: performance.now(), vis: document.visibilityState }; }, POSITIVE_LOOP_MS)) });
      await sleep(500); // the tick after the loop sends the gap line
      control("timer-resolution", await page.evaluate((reads) => { let min = Infinity, prev = performance.now(); for (let i = 0; i < reads; i++) { const t = performance.now(), d = t - prev; if (d > 0 && d < min) min = d; prev = t; } return { reads, minNonZeroDiffMs: Number.isFinite(min) ? min : null }; }, TIMER_READS));
      control("tick-cost", await page.evaluate((bodies) => { const s = { ticks: 0, kept: 0, last: performance.now() }, t0 = performance.now(); for (let i = 0; i < bodies; i++) window.__stallObs.tick(s); const ms = performance.now() - t0; return { bodies, totalMs: ms, perBodyMs: ms / bodies }; }, TICK_BODIES));
      await clockCheck("open-clock");
    },
    /** In `main`'s finally, before `stop`: a closing clock check and the tick count, each raced against a bound; a failure is recorded by name. */
    async finish() {
      try { await bounded(clockCheck("close-clock")); } catch (e) { control("close-clock", { ok: false, error: String(e?.message ?? e) }); }
      try { control("close-ticks", { ticks: await bounded(page.evaluate(() => window.__stallObs?.ticks ?? null)) }); } catch (e) { control("close-ticks", { ok: false, error: String(e?.message ?? e) }); }
      await queue;
      closeSync(fd);
      console.log(`  stall observer: ${file}`);
    },
  };
}
