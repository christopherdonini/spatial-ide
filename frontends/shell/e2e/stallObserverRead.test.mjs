#!/usr/bin/env node
// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

// T12 to T28 of RECENTRE-STALL-THREE-OBSERVATIONS-PREREGISTRATION.md section 4 and T30 to T32 of its Amendment 3, item 4: the reader (stallObserverRead.mjs) on synthetic JSONL with a known answer.
// Run by hand:  node e2e/stallObserverRead.test.mjs   (exit 0 when every test passes, 1 otherwise). No package.json line, so `npm run verify` and CI do not run it.
// Its proof is that run, at the commit whose reader computes the readings; a reader changed after it is tested again before any reading is computed with it.
// The mutation each test is aimed at is in the form's tables: M12 to M28 in section 4, M30 to M32 in Amendment 3, item 4. A page time is in ms; `Run` writes the records the harness writes.

import assert from "node:assert/strict";
import { readRun } from "./stallObserverRead.mjs";

class Run {
  constructor({ positive = true, vis = "visible" } = {}) {
    this.records = [];
    this.n = 0;
    this.clock = 10_000;
    this.step = 0;
    this.origin = 0;
    this.add({ kind: "control", name: "positive", loopStart: 100, loopEnd: 400, vis });
    this.gap(90, positive ? 450 : 150);
  }
  add(r) { this.records.push({ n: ++this.n, rcv: this.n, load: 0, ...r }); return this; }
  mark(type) { return this.add({ kind: "mark", step: ++this.step, type, phase: "start" }); }
  view(o) { return this.add({ kind: "view-state", targetX: 0, targetY: 0, zoom: 0, originX: o, originY: 0 }); }
  line(text) { return this.add({ kind: "console", text: `[stall-obs] ${text}` }); }
  render(t0, t1, layerCount = 1, positions = 1000, prevEmitMs = 0) {
    this.add({ kind: "layers", layerCount, totalPositions: positions });
    return this.line(`span t0=${t0} t1=${t1} prevEmitMs=${prevEmitMs}`);
  }
  base(positions, dur, count) { for (let i = 0; i < count; i++, this.clock += 1000) this.render(this.clock, this.clock + dur, 1, positions); return this; }
  drag(t0, t1, layerCount = 1, positions = 1000) { this.mark("drag"); this.view(this.origin); this.view(this.origin); this.render(t0, t1, layerCount, positions); return this.view(++this.origin); }
  metrics(t, count, time = 0) { return this.line(`metrics t=${t} updateAttributesCount=${count} updateAttributesTime=${time} framesRedrawn=0 setPropsTime=0`); }
  gap(start, end, vis = "visible") { return this.line(`gap gapStart=${start} gapEnd=${end} visibilityState=${vis}`); }
  change(t, vis) { return this.line(`visibilitychange t=${t} visibilityState=${vis}`); }
  read() { return readRun(this.records); }
}
const kinds = (r) => r.read().rSpans.map((s) => [s.type, s.rule, s.t0]);
const o1 = (r) => r.read().rSpans.map((s) => s.o1?.reading ?? null);

// O2's run: the drag's R-span (layerCount 4) ends at 5500, inside window 6 (5000, 6000]; windows 1 to 5 end at 1000 to 5000 with `counts`; w1 is window 6 and w2 window 7.
function o2Run({ counts = [0, 0, 0, 0, 0], w1 = [0, 0], w2 = [4, 0], early = () => {}, extra = () => {} } = {}) {
  const r = new Run();
  early(r);
  counts.forEach((c, i) => r.metrics((i + 1) * 1000, c));
  r.drag(5400, 5500, 4, 1000);
  extra(r);
  r.metrics(6000, ...w1).metrics(7000, ...w2);
  return r;
}
const o2 = (r) => r.read().rSpans.at(-1).o2;

const tests = [];
const test = (name, fn) => tests.push([name, fn]);

test("T12: the R pairing of both types", () => {
  const r = new Run();
  r.mark("drag").view(0).view(0).render(1000, 1010).view(7).render(1100, 1105); // the drag's span is the first after the last old-origin line
  r.mark("fit").view(7).render(2000, 2010).view(9).render(2100, 2120); // a batch render's span lies between the old-origin line and the fit's new-origin line
  assert.deepEqual(kinds(r), [["drag", "last-old-origin-line", 1000], ["fit", "first-new-origin-line", 2100]]);
});

test("T13: section 5.1's thresholds at their edges", () => {
  const r = new Run().base(1_000_000, 50, 3).base(2_000_000, 100, 3).base(3_000_000, 100, 3).base(4_000_000, 40, 3);
  r.drag(5000, 5100, 1, 1_000_000); // 100 ms, ratio 2.0
  r.drag(6000, 6150, 1, 2_000_000); // ratio 1.5
  r.drag(7000, 7149, 1, 3_000_000); // ratio below 1.5
  r.drag(8000, 8099, 1, 4_000_000); // ratio 2.475, under 100 ms
  assert.deepEqual(o1(r), ["confirm", "neither", "kill", "neither"]);
});

test("T14: the R pairing of a double-click step that holds an origin change", () => {
  const r = new Run();
  r.mark("dblclick").view(0).view(0).render(1000, 1010).view(4).render(1100, 1110);
  assert.deepEqual(kinds(r), [["dblclick", "last-old-origin-line", 1000]]);
});

test("T15: a drag and a seam call with no origin change have no R-span", () => {
  const r = new Run();
  r.mark("drag").view(0).view(0).render(1000, 1010); // the last view-state line is followed by a batch render's span
  r.mark("seam").view(0).render(2000, 2010);
  r.add({ kind: "layers", layerCount: 1, totalPositions: 1000 }); // a layers line with no span after it
  assert.deepEqual(r.read().rSpans, []);
  assert.equal(r.read().counts.unpairedLayers, 1);
});

test("T16: the baseline's minimum is three spans", () => {
  const two = new Run().base(1_000_000, 50, 2).base(1_060_000, 50, 1).drag(5000, 5120, 1, 1_000_000); // the third span is outside the 5% band
  const three = new Run().base(1_000_000, 50, 2).base(1_040_000, 50, 1).drag(5000, 5120, 1, 1_000_000);
  const [a, b] = [two.read().rSpans[0].o1, three.read().rSpans[0].o1];
  assert.deepEqual([a.reading, a.baselineSpans], ["not-read", 2]);
  assert.deepEqual([b.reading, b.baselineSpans], ["confirm", 3]);
});

test("T17: the open's span is an R-span and stays out of the baseline", () => {
  const r = new Run();
  r.mark("open").view(0).render(1000, 1050, 1, 1_000_000);
  r.base(1_000_000, 50, 2).drag(5000, 5120, 1, 1_000_000);
  const [open, drag] = r.read().rSpans;
  assert.deepEqual([open.type, open.rule, open.o1], ["open", "open", null]);
  assert.deepEqual([drag.o1.reading, drag.o1.baselineSpans], ["not-read", 2]);
});

test("T18: O2 sums the first two windows after the R-span and confirms the trigger", () => {
  const x = o2(o2Run({ w1: [0, 300], w2: [4, 900], extra: (r) => r.gap(4800, 6900) }));
  assert.equal(x.reading, "confirm");
  assert.deepEqual([x.summedCount, x.control.pairs, x.control.median], [4, 4, 0]);
  assert.deepEqual(x.gapTimes.map((g) => [g.gapMs, g.reading]), [[2100, "inside-attribute-timer"]]); // 1200 ms of 2100
});

test("T19: another layers line after the R-span's reads neither, with its layerCount recorded", () => {
  const x = o2(o2Run({ extra: (r) => r.render(6100, 6200, 2, 500) }));
  assert.deepEqual([x.reading, x.otherLayers], ["neither", [2]]);
});

test("T20: the control's pairs, five quiet windows 0, 1, 0, 1, 0, read neither", () => {
  const x = o2(o2Run({ counts: [0, 1, 0, 1, 0] }));
  assert.deepEqual([x.reading, x.control.pairs, x.control.median], ["neither", 4, 1]);
});

test("T21: near through a kept gap that holds the R-span; a long gap far from any is a kill with its nearest marks", () => {
  const r = new Run();
  r.drag(10100, 10400, 1, 2_000_000).gap(10000, 10500).gap(10550, 13000).render(11000, 11001, 1, 100, 50);
  r.drag(19100, 19500, 1, 2_000_000).gap(19000, 19600).gap(20000, 22500);
  const [a, b] = r.read().longGaps;
  assert.deepEqual([a.reading, a.instrumentShareFlag], ["confirm", true]); // 50 ms carried inside 2450 ms
  assert.equal(b.reading, "kill");
  assert.ok(b.nearestMarks.before);
});

test("T22: an R-span that ends 50 ms before a long gap starts is near it", () => {
  const r = new Run();
  r.drag(30000, 30050, 1, 2_000_000).gap(30100, 33000);
  assert.equal(r.read().longGaps[0].reading, "confirm");
});

test("T23: only R-spans below 1,800,000 positions near a long gap is neither", () => {
  const r = new Run();
  r.drag(40000, 40100, 1, 1_000_000).drag(41000, 41100, 1, 1_700_000).gap(39900, 42500);
  const g = r.read().longGaps[0];
  assert.deepEqual([g.reading, g.nearTotalPositions], ["neither", [1_000_000, 1_700_000]]);
});

test("T24: a long gap whose own line says hidden, or a failed or hidden control, is VOID", () => {
  const r = new Run();
  r.gap(40000, 43000, "hidden");
  assert.equal(r.read().longGaps[0].reading, "void");
  for (const opts of [{ positive: false }, { vis: "hidden" }]) {
    const c = new Run(opts);
    c.gap(40000, 43000);
    assert.equal(c.read().longGaps[0].reading, "void");
  }
});

test("T25: a visibilitychange line inside a long gap, or 50 ms after its end, makes it VOID", () => {
  const r = new Run();
  r.gap(50000, 53000).change(51000, "hidden").gap(60000, 63000).change(63050, "visible");
  assert.deepEqual(r.read().longGaps.map((g) => g.reading), ["void", "void"]);
});

test("T26: another layers line between the second-last metrics line and the R-span reads neither", () => {
  const x = o2(o2Run({ early: (r) => r.render(4200, 4300, 2, 500) }));
  assert.deepEqual([x.reading, x.otherLayers], ["neither", [2]]);
});

test("T27: another layers line below the R-span's layerCount, whose count the windows hold, reads neither", () => {
  const x = o2(o2Run({ w2: [2, 0], extra: (r) => r.render(6100, 6200, 2, 500) }));
  assert.equal(x.reading, "neither");
});

test("T28: a run in which no pair of windows is quiet has no control and reads neither", () => {
  const x = o2(o2Run({ counts: [1, 1, 1, 1, 1], early: (r) => r.render(1400, 1500, 1, 500).render(3400, 3500, 1, 500) }));
  assert.deepEqual([x.reading, x.control.pairs], ["neither", 0]);
});

// O2's time reading (section 5.1): the summed `updateAttributesTime` of the first two windows after the R-span, as a share of a 2,000 ms long gap that ends inside them.
const timeRead = (w1Time, w2Time) => {
  const x = o2(o2Run({ w1: [0, w1Time], w2: [4, w2Time], extra: (r) => r.gap(4800, 6800) }));
  return [x.reading, x.gapTimes.map((g) => g.reading)];
};

test("T30: O2's time reading at its upper edge: exactly 50% of the long gap is inside the attribute timer, just below it is between", () => {
  assert.deepEqual(timeRead(400, 600), ["confirm", ["inside-attribute-timer"]]); // 1000 ms of 2000
  assert.deepEqual(timeRead(400, 599), ["confirm", ["between"]]); // 999 ms
});

test("T31: O2's time reading at its lower edge: exactly 10% of the long gap is outside the attribute timer, just above it is between", () => {
  assert.deepEqual(timeRead(100, 100), ["confirm", ["outside-attribute-timer"]]); // 200 ms of 2000
  assert.deepEqual(timeRead(100, 101), ["confirm", ["between"]]); // 201 ms
});

test("T32: O3's threshold at its edge: one near R-span of exactly 1,800,000 positions confirms, 1,799,999 reads neither", () => {
  const near = (positions) => new Run().drag(30000, 30050, 1, positions).gap(30100, 33000).read().longGaps[0];
  const [at, below] = [near(1_800_000), near(1_799_999)];
  assert.deepEqual([at.reading, at.nearTotalPositions], ["confirm", [1_800_000]]);
  assert.deepEqual([below.reading, below.nearTotalPositions], ["neither", [1_799_999]]);
});

let failed = 0;
for (const [name, fn] of tests) {
  try {
    fn();
    console.log(`PASS  ${name}`);
  } catch (e) {
    failed++;
    console.log(`FAIL  ${name}  ::  ${String(e.message).split("\n")[0]}`);
  }
}
console.log(`${tests.length - failed}/${tests.length} passed`);
process.exit(failed ? 1 : 0);
