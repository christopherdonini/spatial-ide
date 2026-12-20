#!/usr/bin/env node
// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

// The re-centring stall observer's READER (RECENTRE-STALL-THREE-OBSERVATIONS-PREREGISTRATION.md section 2.4 "The reader", section 5, section 7's values). It computes every reading of
// section 5 from the run's JSONL, mechanically; nothing is read by hand. It is proven by `node e2e/stallObserverRead.test.mjs` (T12 to T28 and T30 to T32), run at the commit that holds this file.
// Run:  node e2e/stallObserverRead.mjs <e2e/out/stall-<tag>.jsonl>   (prints the readings as JSON). Not wired into `npm run verify` or CI.
//
// The records (stallObserver.mjs writes them, one JSON object a line, in the order node received or made them): every record carries `n` (arrival number), `load` (the page load it came
// from: page times restart at each reload, so they are only compared within one load) and `kind`: `console` (a `[stall-obs]` line, as `text`), `layers` and `view-state` (the
// `[render-trace]` line's third argument's fields), `mark` (`step`, `type`, `phase`) and `control`. Observations from one machine, not docs/08 measurements.

import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Values (section 7), each declared at its own site. HEARTBEAT_MS, KEEP_GAP_MS and the controls' 300 ms loop and 2,000 ms idle are the harness's.
export const LONG_GAP_MS = 2_000;
export const ADJACENT_MS = 100; // 2 x the harness's HEARTBEAT_MS
export const POSITIVE_GAP_MIN_MS = 300; // the positive control passes when its gap is 300 to 400 ms long and the loop lies inside it
export const POSITIVE_GAP_MAX_MS = 400;
export const O1_MIN_MS = 100;
export const O1_CONFIRM_RATIO = 2.0;
export const O1_KILL_RATIO = 1.5;
export const O2_INSIDE_SHARE = 0.5;
export const O2_OUTSIDE_SHARE = 0.1;
export const BASELINE_BAND = 0.05;
export const BASELINE_MIN_SPANS = 3;
export const O3_POSITIONS = 1_800_000;
export const INSTRUMENT_SHARE_FLAG = 0.01;
const LOAD_STRIDE_MS = 1e9; // page times are made comparable across loads by this stride; no load lasts that long

export function parseJsonl(text) {
  return text.split("\n").filter((l) => l.trim() !== "").map((l) => JSON.parse(l));
}
const median = (xs) => {
  const s = [...xs].sort((a, b) => a - b), m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};
const page = (t, load) => t - load * LOAD_STRIDE_MS;

function toEvents(records) {
  const out = [];
  for (const r of records) {
    const load = r.load ?? 0, base = load * LOAD_STRIDE_MS, e = { n: r.n, load };
    if (r.kind === "console") {
      const m = /^\[stall-obs\] (span|metrics|gap|visibilitychange) (.*)$/.exec(r.text);
      if (!m) continue;
      const f = Object.fromEntries([...m[2].matchAll(/(\w+)=(\S+)/g)].map(([, k, v]) => [k, Number.isNaN(Number(v)) ? v : Number(v)]));
      if (m[1] === "span") out.push({ ...e, k: "span", t0: base + f.t0, t1: base + f.t1, prevEmitMs: f.prevEmitMs, layers: null });
      else if (m[1] === "metrics") out.push({ ...e, k: "metrics", t: base + f.t, count: f.updateAttributesCount, time: f.updateAttributesTime });
      else if (m[1] === "gap") out.push({ ...e, k: "gap", start: base + f.gapStart, end: base + f.gapEnd, ms: f.gapEnd - f.gapStart, vis: f.visibilityState });
      else out.push({ ...e, k: "vis", t: base + f.t, vis: f.visibilityState });
    } else if (r.kind === "layers") out.push({ ...e, k: "layers", layerCount: r.layerCount, totalPositions: r.totalPositions, span: null });
    else if (r.kind === "view-state") out.push({ ...e, k: "view", origin: `${r.originX},${r.originY}` });
    else if (r.kind === "mark") out.push({ ...e, k: "mark", step: r.step, type: r.type, phase: r.phase });
    else if (r.kind === "control") out.push({ ...e, k: "control", c: r, base });
  }
  return out;
}

// The next span after a `layers` line is that render's span (section 2.3: nothing logs between them). A `layers` line followed by another `layers` line, or by nothing, is unpaired.
function pairLayers(ev) {
  let pending = null, unpaired = 0;
  for (const e of ev) {
    if (e.k === "layers") {
      if (pending) unpaired++;
      pending = e;
    } else if (e.k === "span" && pending) {
      e.layers = pending;
      pending.span = e;
      pending = null;
    }
  }
  return unpaired + (pending ? 1 : 0);
}

// R-spans (section 5, Terms). The type comes from the step's node mark, never from the line pattern. A step whose view-state lines show no origin change has none.
function rSpansOf(ev) {
  const views = ev.filter((e) => e.k === "view"), spans = ev.filter((e) => e.k === "span"), starts = ev.filter((e) => e.k === "mark" && e.phase === "start");
  const stepAt = (n) => starts.filter((m) => m.n < n).at(-1) ?? null;
  const spanAfter = (n) => spans.find((s) => s.n > n);
  const isChange = (i) => i > 0 && views[i - 1].load === views[i].load && views[i - 1].origin !== views[i].origin;
  const out = [];
  const add = (span, step, rule) => span && !out.some((r) => r.span === span) && out.push({ span, step: step.step, type: step.type, rule });
  for (const st of starts.filter((s) => s.type === "open")) {
    const first = views.find((v) => stepAt(v.n) === st); // the open's fit view-state line
    if (first) add(spanAfter(first.n), st, "open");
  }
  for (const st of starts.filter((s) => s.type !== "open")) {
    const mine = views.map((v, i) => i).filter((i) => stepAt(views[i].n) === st);
    let changes = mine.filter(isChange);
    if (!changes.length) continue;
    for (const i of changes) {
      const lastOld = ["drag", "wheel", "dblclick"].includes(st.type);
      add(spanAfter(lastOld ? views[i - 1].n : views[i].n), st, lastOld ? "last-old-origin-line" : "first-new-origin-line");
    }
  }
  return out.sort((a, b) => a.span.n - b.span.n);
}

function o1Of(r, spans, excluded, gaps) {
  const s = r.span, dur = s.t1 - s.t0, held = gaps.find((g) => g.start <= s.t0 && s.t1 <= g.end);
  const share = held ? dur / held.ms : null;
  if (r.type === "open") return null;
  if (!s.layers) return { reading: "not-read", why: "no layers line is paired with this span: O1 pairing is invalid for this render", keptGapShare: share };
  const tp = s.layers.totalPositions;
  const band = spans.filter((x) => !excluded.has(x) && x.layers && Math.abs(x.layers.totalPositions - tp) <= BASELINE_BAND * tp);
  if (band.length < BASELINE_MIN_SPANS) return { reading: "not-read", why: `${band.length} baseline span(s) in the band, fewer than ${BASELINE_MIN_SPANS}`, baselineSpans: band.length, keptGapShare: share };
  const base = median(band.map((x) => x.t1 - x.t0)), ratio = dur / base;
  const reading = dur >= O1_MIN_MS && ratio >= O1_CONFIRM_RATIO ? "confirm" : ratio < O1_KILL_RATIO ? "kill" : "neither";
  return { reading, durMs: dur, baselineMs: base, baselineSpans: band.length, ratio, keptGapShare: share };
}

// The control of O2: the median summed count over every pair of consecutive windows (each with the next, one load) with no `layers` line in either.
function o2Control(metrics, lines) {
  const quiet = (w) => !lines.some((l) => l.span.t1 > w.start && l.span.t1 <= w.end);
  const wins = metrics.map((m, i) => ({ load: m.load, count: m.count, end: m.t, start: metrics[i - 1]?.load === m.load ? metrics[i - 1].t : m.load * LOAD_STRIDE_MS }));
  const sums = [];
  for (let i = 0; i + 1 < wins.length; i++) if (wins[i].load === wins[i + 1].load && quiet(wins[i]) && quiet(wins[i + 1])) sums.push(wins[i].count + wins[i + 1].count);
  return { pairs: sums.length, median: sums.length ? median(sums) : null, pass: sums.length > 0 && median(sums) < 1 };
}

function o2Of(r, ctx) {
  const s = r.span, floor = s.load * LOAD_STRIDE_MS;
  if (!s.layers) return { reading: "not-read", why: "no layers line is paired with this span" };
  const same = ctx.metrics.filter((m) => m.load === s.load), before = same.filter((m) => m.t < s.t1), after = same.filter((m) => m.t > s.t1);
  if (after.length < 2) return { reading: "not-read", why: `${after.length} metrics window(s) follow the R-span's t1` };
  const [w1, w2] = after, start = before.at(-2)?.t ?? floor;
  const others = ctx.lines.filter((l) => l.span !== s && l.span.t1 >= start && l.span.t1 <= w2.t);
  const own = s.layers.layerCount, sum = w1.count + w2.count, least = Math.min(own, ...others.map((l) => l.layerCount));
  let reading = "neither";
  if (sum >= own && !others.length && ctx.control.pass) reading = "confirm";
  else if (sum < least) reading = "kill";
  const timeSum = w1.time + w2.time, lo = before.at(-1)?.t ?? floor;
  const gapTimes = reading !== "confirm" ? [] : ctx.longGaps.filter((g) => g.end > lo && g.end <= w2.t).map((g) => {
    const share = timeSum / g.ms;
    return { gapStart: page(g.start, g.load), gapMs: g.ms, share, reading: share >= O2_INSIDE_SHARE ? "inside-attribute-timer" : share <= O2_OUTSIDE_SHARE ? "outside-attribute-timer" : "between" };
  });
  return { reading, summedCount: sum, summedTimeMs: timeSum, layerCount: own, otherLayers: others.map((l) => l.layerCount), control: ctx.control, gapTimes };
}

function controlsOf(ev, gaps) {
  const cs = ev.filter((e) => e.k === "control");
  const positives = cs.filter((e) => e.c.name === "positive").map((e) => {
    const lo = e.base + e.c.loopStart, hi = e.base + e.c.loopEnd, hit = gaps.filter((g) => g.load === e.load && g.start <= hi && g.end >= lo), g = hit[0];
    return { load: e.load, gaps: hit.length, gapMs: g?.ms ?? null, pass: hit.length === 1 && g.ms >= POSITIVE_GAP_MIN_MS && g.ms <= POSITIVE_GAP_MAX_MS && g.start <= lo && hi <= g.end };
  });
  return {
    positives,
    positivePass: positives.length > 0 && positives.every((p) => p.pass),
    hiddenAt: cs.filter((e) => e.c.vis === "hidden").map((e) => e.c.name),
    failed: cs.filter((e) => e.c.ok === false).map((e) => e.c.name),
    clocks: cs.filter((e) => /clock/.test(e.c.name) && e.c.ok !== false).map((e) => ({ name: e.c.name, load: e.load, offsetMs: e.c.pageT - (e.c.nodeT0 + e.c.nodeT1) / 2, halfWidthMs: (e.c.nodeT1 - e.c.nodeT0) / 2 })),
    recorded: cs.map((e) => e.c),
  };
}

export function readRun(records) {
  const ev = toEvents([...records].sort((a, b) => a.n - b.n));
  const unpairedLayers = pairLayers(ev);
  const spans = ev.filter((e) => e.k === "span"), gaps = ev.filter((e) => e.k === "gap"), marks = ev.filter((e) => e.k === "mark"), changes = ev.filter((e) => e.k === "vis");
  const metrics = ev.filter((e) => e.k === "metrics").sort((a, b) => a.t - b.t), lines = ev.filter((e) => e.k === "layers" && e.span);
  const longGaps = gaps.filter((g) => g.ms >= LONG_GAP_MS), controls = controlsOf(ev, gaps), rs = rSpansOf(ev);
  const excluded = new Set(rs.map((r) => r.span)); // the open's span counts as an R-span in the baseline
  const ctx = { metrics, lines, longGaps, control: o2Control(metrics, lines) };
  const voids = [];
  if (!metrics.length) voids.push({ what: "O2", why: "no metrics line arrived" });
  if (!controls.positivePass) voids.push({ what: "O3 and every gap reading", why: "the positive control failed or is absent" });
  if (controls.hiddenAt.length) voids.push({ what: "O3", why: `visibilityState was hidden at control ${controls.hiddenAt.join(", ")}` });

  const gapVoid = (g) => {
    if (!controls.positivePass) return "the positive control failed or is absent";
    if (controls.hiddenAt.length) return `visibilityState was hidden at control ${controls.hiddenAt.join(", ")}`;
    if (g.vis !== "visible") return `the gap line's own visibilityState is ${g.vis}`;
    const v = changes.find((x) => x.load === g.load && x.t >= g.start && x.t <= g.end + ADJACENT_MS);
    if (v) return `a visibilitychange line (${v.vis}) at page time ${page(v.t, v.load)} lies inside the gap or within ${ADJACENT_MS} ms after its end`;
    return null;
  };
  // Near (section 5, O3): the R-span's t1 lies inside the gap, or no more than ADJACENT_MS before its start, or the R-span lies inside a kept gap that ends no more than ADJACENT_MS before it.
  const nearTo = (r, g) => {
    const t1 = r.span.t1;
    const inside = t1 >= g.start && t1 <= g.end;
    const justBefore = t1 < g.start && g.start - t1 <= ADJACENT_MS;
    const heldBefore = gaps.some((h) => h !== g && h.start <= r.span.t0 && t1 <= h.end && h.end <= g.start && g.start - h.end <= ADJACENT_MS);
    return inside || justBefore || heldBefore;
  };
  const o3Of = (g) => {
    const share = spans.filter((s) => s.t1 >= g.start && s.t1 <= g.end).reduce((a, s) => a + s.prevEmitMs, 0) / g.ms;
    const base = { gapStart: page(g.start, g.load), gapEnd: page(g.end, g.load), gapMs: g.ms, instrumentShare: share, instrumentShareFlag: share > INSTRUMENT_SHARE_FLAG };
    const why = gapVoid(g);
    if (why) return { ...base, reading: "void", why };
    const near = rs.filter((r) => nearTo(r, g)), totals = near.map((r) => r.span.layers?.totalPositions ?? null);
    const confirming = totals.some((p) => p !== null && p >= O3_POSITIONS);
    const reading = !near.length ? "kill" : confirming ? "confirm" : "neither";
    const nearestMarks = reading !== "kill" ? null : { before: marks.filter((m) => m.n < g.n).at(-1) ?? null, after: marks.find((m) => m.n > g.n) ?? null };
    return { ...base, reading, nearRSpans: near.map((r) => ({ step: r.step, type: r.type, t1: page(r.span.t1, r.span.load) })), nearTotalPositions: totals, nearestMarks };
  };
  return {
    counts: { records: records.length, spans: spans.length, metrics: metrics.length, gaps: gaps.length, longGaps: longGaps.length, unpairedLayers },
    controls,
    voids,
    rSpans: rs.map((r) => ({
      step: r.step, type: r.type, rule: r.rule, load: r.span.load, t0: page(r.span.t0, r.span.load), t1: page(r.span.t1, r.span.load),
      layerCount: r.span.layers?.layerCount ?? null, totalPositions: r.span.layers?.totalPositions ?? null,
      o1: o1Of(r, spans, excluded, gaps), o2: metrics.length ? o2Of(r, ctx) : { reading: "void", why: "no metrics line arrived" },
    })),
    longGaps: longGaps.map(o3Of),
  };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (!process.argv[2]) {
    console.error("usage: node e2e/stallObserverRead.mjs <e2e/out/stall-<tag>.jsonl>");
    process.exit(2);
  }
  console.log(JSON.stringify(readRun(parseJsonl(readFileSync(process.argv[2], "utf8"))), null, 2));
}
