CLOSING READ AT 2dcac691: amendment 4 7 of 7 references resolve and hash; record figures 278 of 278 as the reading files; readings as the form; proposals as §10; count same; rulings' asks 3 of 3 met; findings 6 | reviewed main @ 2dcac691a785011a33cc5344d429b11bb865ef79 (the branch cut/recentre-stall-three-observations @ 9d002d69eb969f8962aee71aa2692354b50e7dfc)

Verdict by §22: no Correctness finding and no Evidence finding. There are six Documentation findings (F1 to F6 below), and each must be fixed before the merge. The form and the record are append-only, so each fix is appended text; the words I propose are mine. None of the six sentences is the human's wording.

## Check 1: Amendment 4

- `git -C C:/dev/spatial-ide diff MAIN^ MAIN -- governance/forms/frontends/RECENTRE-STALL-THREE-OBSERVATIONS-PREREGISTRATION.md`, exit 0.
  - One hunk, `@@ -590,3 +590,12 @@`. It adds 9 lines after the form's last line (Amendment 3 item 6) and removes none.
  - The result: the change only adds lines at the end.
- Each named path hashed by `git show MAIN:<path> | sha256sum`, rc 0 for each, every value equal to the amendment's:
  - s3-run-report: 42d95ac6…1740
  - s4-record: 888b26c9…4652
  - words-worker-report: 9fc5f806…1b49
  - code-gate-architect: ba1f5f9d…c522
  - code-gate-reviewer: a2e73d18…055e
  - code-gate-architect-second-attempt: 3a7f49f2…aa1f
  - code-gate-reviewer-second-attempt: 962d3644…8061
- `merge-base --is-ancestor 1a4fb3512a30… MAIN`: exit 0. `git log MAIN -- <run report>` shows only 1a4fb3512, so "filed at 1a4fb351" holds.
- References and hashes only: holds except for item 3's words "exit code 0" (F1). Items 3 and 4 also carry no `@ <rev>` (F2).

## Check 2: the record's figures

My script is `D:/wt-data/closing-read-recentre/r-01-check.mjs`: 11295 bytes, sha256 ac3f1e1766667eea05689388ff698005e7fc190a882bcdbccaedb8d65af8da07. I wrote it by one quoted here-document; the write had exit 0.

It reads these files itself:
- the four reading files t-15, t-20, t-25 and t-30;
- the five suite logs t-09, t-13, t-18, t-23 and t-28.

`timeout 120 node D:/wt-data/closing-read-recentre/r-01-check.mjs`: exit 0. Every line it prints starting "as recorded" comes from its own comparison. Per section:
- hashes against the runs' report: as recorded 9, differs 0
- section 2: as recorded 60, differs 0. This covers counts, controls, M0's and every suite's last line, and the clock half-widths.
- section 3: as recorded 144, differs 0. This is 13 R-span rows of 11 fields, plus the row count.
- the form's terms against the reader's readings: as recorded 49, differs 0
- section 4: as recorded 17, differs 0
- section 5: as recorded 78, differs 0. This is 7 gaps of 8 fields, plus three checks per gap (length = end − start, length ≥ 2000, flag = share > 1%), plus the largest share.
- `SUMMARY as recorded 357 differs 0`

Of the 357 comparisons, 278 are figures of the record. The other 79 are 9 hashes and 70 checks against the form's terms.

Sample output lines (verbatim):
```
as recorded | row 13 O2 | file: neither, 72, 62.7, 40, 14 / 0 / true | record: neither, 72, 62.7, 40, 14 / 0 / true
as recorded | D1 clock 1 | file: close-clock (load 1) 8224.2 | record: close-clock (load 1) 8224.2
as recorded | largest share per cent | file: 0.392 | record: 0.392
as recorded | sha256 t-30-read-s3-1220-d1.json | file: 4fef8e86c8638d615b8e9f757cfd90e7d8acf27016b78c598c5659c0001dad84 | record: 4fef8e86c8638d615b8e9f757cfd90e7d8acf27016b78c598c5659c0001dad84
```

Info lines (verbatim):
```
info | D1 R-span types (all, incl. opens): 1:open:open 2:seam:first-new-origin-line
info | D1 step 2 O2 least layerCount over R-span and others 1; other layers lines 40; gapTimes 0
```

Rounding: times to one decimal, ratios to two, shares to three. The instruments' share is printed in per cent to three decimals, which matches the record's "per cent" label.

The script, whole:
```
// r-01-check.mjs: the closing read's figure check. Reads the four reading files and the
// five suite logs of the S3 series; prints each figure beside the S4 record's.
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";

const T = "D:/wt-data/recentre-s3-1220/t/";
let ok = 0, bad = 0;
function cmp(label, got, rec) {
  const same = String(got) === String(rec);
  if (same) ok++; else bad++;
  console.log((same ? "as recorded" : "DIFFERS") + " | " + label + " | file: " + got + " | record: " + rec);
}
const f1 = (x) => Number(x).toFixed(1);
const f2 = (x) => Number(x).toFixed(2);
const f3 = (x) => Number(x).toFixed(3);

const runs = {
  M1: { file: "t-15-read-s3-1220-m1.json", log: "t-13-m1.log" },
  M2: { file: "t-20-read-s3-1220-m2.json", log: "t-18-m2.log" },
  M3: { file: "t-25-read-s3-1220-m3.json", log: "t-23-m3.log" },
  D1: { file: "t-30-read-s3-1220-d1.json", log: "t-28-d1.log" },
};
const R = {};
for (const k of Object.keys(runs)) R[k] = JSON.parse(readFileSync(T + runs[k].file, "utf8"));

// The runs' report's sha256 values, section "Raw files".
const reportHash = {
  "t-09-m0.log": "ae332b49459dc704bcd9f0784e05525675d13a6ac8555a1f0a82a902fc915d56",
  "t-13-m1.log": "7a5ad82bf01e9313c6738381117c7d4f8b5cec3428bd60f67b27546922ce2f96",
  "t-18-m2.log": "fd67f341830202f2f2ab14386530822c2e51d699fdf435e8472ab50f942e7e3c",
  "t-23-m3.log": "695a2b35a195e8ab219b8bfcb4db1f3425f2c1577114f3e2c4c44fa71357d869",
  "t-28-d1.log": "5a84bbde3554f458be72db5f32a92018b0d36e97af6cdee48cd00f35b958a872",
  "t-15-read-s3-1220-m1.json": "12e41c3a2bfaccc4e11fa5cfb078173e090c702fe8f7358156eaba70769fdc3a",
  "t-20-read-s3-1220-m2.json": "8fd795f606f4829fe4461f10a0088663e7d548028002cd797076ee107ddd8374",
  "t-25-read-s3-1220-m3.json": "264f1e3e5477ddb1b9fd940297707f038814ade90a815095d941843e000556c8",
  "t-30-read-s3-1220-d1.json": "4fef8e86c8638d615b8e9f757cfd90e7d8acf27016b78c598c5659c0001dad84",
};
console.log("== hashes against the runs' report");
for (const [n, h] of Object.entries(reportHash)) {
  const got = createHash("sha256").update(readFileSync(T + n)).digest("hex");
  cmp("sha256 " + n, got, h);
}

function lastSuiteLine(name) {
  const lines = readFileSync(T + name, "utf8").split(/\r?\n/).filter((l) => l.startsWith("===="));
  return lines[lines.length - 1];
}

// Record section 2.
const rec2 = {
  M1: [4200, 89, 189, 6, 0, 0, "true (2)", 0, "none", 0, "==== 6/6 PASS ===="],
  M2: [4209, 94, 189, 6, 0, 0, "true (2)", 0, "none", 0, "==== 6/6 PASS ===="],
  M3: [4203, 91, 189, 6, 0, 0, "true (2)", 0, "none", 0, "==== 6/6 PASS ===="],
  D1: [6829, 3067, 49, 16, 7, 0, "true (1)", 0, "close-clock", 0, "==== 16/16 PASS ===="],
};
const cols = ["records", "spans", "metrics lines", "kept gaps", "long gaps", "unpaired layers", "positive control (count)", "hidden at a control", "controls failed", "VOIDs", "suite last line"];
console.log("== section 2");
for (const k of Object.keys(runs)) {
  const r = R[k], c = r.counts, ct = r.controls;
  const got = [c.records, c.spans, c.metrics, c.gaps, c.longGaps, c.unpairedLayers,
    String(ct.positivePass) + " (" + ct.positives.length + ")", ct.hiddenAt.length,
    ct.failed.length ? ct.failed.join(",") : "none", r.voids.length, lastSuiteLine(runs[k].log)];
  got.forEach((g, i) => cmp(k + " " + cols[i], g, rec2[k][i]));
}
cmp("M0 suite last line", lastSuiteLine("t-09-m0.log"), "==== 6/6 PASS ====");

const recClocks = {
  M1: ["open-clock (load 1) 0.9", "open-clock (load 2) 0.7", "close-clock (load 2) 1.2"],
  M2: ["open-clock (load 1) 2.0", "open-clock (load 2) 0.8", "close-clock (load 2) 27.3"],
  M3: ["open-clock (load 1) 2.1", "open-clock (load 2) 0.7", "close-clock (load 2) 21.7"],
  D1: ["open-clock (load 1) 1.4", "close-clock (load 1) 8224.2"],
};
for (const k of Object.keys(runs)) {
  const got = R[k].controls.clocks.map((c) => c.name + " (load " + c.load + ") " + f1(c.halfWidthMs));
  cmp(k + " clock count", got.length, recClocks[k].length);
  got.forEach((g, i) => cmp(k + " clock " + i, g, recClocks[k][i]));
}

// Record section 3.
const rec3 = [
  ["M1", 37, "drag", 573544, 49, "47.4", "14.0 (6)", "3.39", "0.192", "neither", "confirm, 49, 34.1, 0, 175 / 0 / true"],
  ["M1", 76, "drag", 573544, 49, "49.3", "14.0 (6)", "3.52", "0.226", "neither", "confirm, 49, 30.7, 0, 175 / 0 / true"],
  ["M1", 116, "wheel", 573544, 49, "42.9", "14.0 (6)", "3.06", "0.172", "neither", "confirm, 49, 34.9, 0, 175 / 0 / true"],
  ["M1", 117, "fit", 573544, 49, "41.3", "14.0 (6)", "2.95", "0.191", "neither", "not read (0 metrics window(s) follow the R-span's t1)"],
  ["M2", 37, "drag", 573544, 49, "51.5", "13.0 (8)", "3.95", "0.225", "neither", "confirm, 49, 35.0, 0, 174 / 0 / true"],
  ["M2", 76, "drag", 573544, 49, "54.0", "13.0 (8)", "4.14", "0.220", "neither", "confirm, 49, 29.7, 0, 174 / 0 / true"],
  ["M2", 116, "wheel", 573544, 49, "46.7", "13.0 (8)", "3.58", "0.199", "neither", "confirm, 49, 36.3, 0, 174 / 0 / true"],
  ["M2", 117, "fit", 573544, 49, "47.0", "13.0 (8)", "3.60", "0.208", "neither", "not read (0 metrics window(s) follow the R-span's t1)"],
  ["M3", 37, "drag", 573544, 49, "56.8", "16.4 (9)", "3.46", "0.265", "neither", "confirm, 49, 33.6, 0, 173 / 0 / true"],
  ["M3", 76, "drag", 573544, 49, "49.9", "16.4 (9)", "3.04", "0.224", "neither", "confirm, 49, 30.9, 0, 173 / 0 / true"],
  ["M3", 116, "wheel", 573544, 49, "46.1", "16.4 (9)", "2.81", "0.177", "neither", "confirm, 49, 35.5, 0, 173 / 0 / true"],
  ["M3", 117, "fit", 573544, 49, "49.6", "16.4 (9)", "3.02", "0.210", "neither", "not read (1 metrics window(s) follow the R-span's t1)"],
  ["D1", 2, "seam", 487315, 41, "38.6", "11.5 (4)", "3.36", "0.167", "neither", "neither, 72, 62.7, 40, 14 / 0 / true"],
];
console.log("== section 3");
const o1Rows = [];
for (const k of Object.keys(runs)) for (const s of R[k].rSpans) if (s.o1) o1Rows.push([k, s]);
cmp("O1 R-span rows (opens excluded)", o1Rows.length, rec3.length);
const o2Str = (o) => o.reading === "not-read" ? "not read (" + o.why + ")" :
  o.reading + ", " + o.summedCount + ", " + f1(o.summedTimeMs) + ", " + o.otherLayers.length + ", " + o.control.pairs + " / " + o.control.median + " / " + o.control.pass;
o1Rows.forEach(([k, s], i) => {
  const e = rec3[i] || [];
  const got = [k, s.step, s.type, s.totalPositions, s.layerCount, f1(s.o1.durMs), f1(s.o1.baselineMs) + " (" + s.o1.baselineSpans + ")", f2(s.o1.ratio), f3(s.o1.keptGapShare), s.o1.reading, o2Str(s.o2)];
  const names = ["run", "step", "type", "totalPositions", "layerCount", "R-span ms", "baseline", "ratio", "kept-gap share", "O1", "O2"];
  got.forEach((g, j) => cmp("row " + (i + 1) + " " + names[j], g, e[j]));
});
// Open R-spans and the step types present.
for (const k of Object.keys(runs)) console.log("info | " + k + " R-span types (all, incl. opens): " + R[k].rSpans.map((s) => s.step + ":" + s.type + ":" + s.rule).join(" "));

// The form's terms, applied by this script to the reader's own fields (section 3 of the check).
console.log("== the form's terms against the reader's readings");
for (const [k, s] of o1Rows) {
  const d = s.o1.durMs, rt = s.o1.ratio;
  const mine = (d >= 100 && rt >= 2.0) ? "confirm" : (rt < 1.5 ? "kill" : "neither");
  cmp(k + " step " + s.step + " O1 by 5.1", mine, s.o1.reading);
  cmp(k + " step " + s.step + " ratio = dur/baseline (2dp)", f2(d / s.o1.baselineMs), f2(rt));
  cmp(k + " step " + s.step + " baseline spans >= 3", s.o1.baselineSpans >= 3, true);
  const o = s.o2;
  if (o.reading !== "not-read") {
    const least = Math.min(o.layerCount, ...o.otherLayers);
    const m2 = (o.summedCount >= o.layerCount && o.otherLayers.length === 0 && o.control.pairs > 0 && o.control.median < 1) ? "confirm" : (o.summedCount < least ? "kill" : "neither");
    cmp(k + " step " + s.step + " O2 by 5.1", m2, o.reading);
    console.log("info | " + k + " step " + s.step + " O2 least layerCount over R-span and others " + least + "; other layers lines " + o.otherLayers.length + "; gapTimes " + o.gapTimes.length);
  }
}

// Record section 4.
console.log("== section 4");
const tally = (arr) => arr.reduce((m, x) => (m[x] = (m[x] || 0) + 1, m), {});
const o1t = tally(o1Rows.map(([, s]) => s.o1.reading));
cmp("O1 read", o1Rows.length, 13);
cmp("O1 neither", o1t.neither || 0, 13);
cmp("O1 confirm", o1t.confirm || 0, 0);
cmp("O1 kill", o1t.kill || 0, 0);
const durs = o1Rows.map(([, s]) => s.o1.durMs), rats = o1Rows.map(([, s]) => s.o1.ratio);
cmp("O1 shortest ms", f1(Math.min(...durs)), "38.6");
cmp("O1 longest ms", f1(Math.max(...durs)), "56.8");
cmp("O1 least ratio", f2(Math.min(...rats)), "2.81");
cmp("O1 greatest ratio", f2(Math.max(...rats)), "4.14");
const o2t = tally(o1Rows.map(([, s]) => s.o2.reading));
cmp("O2 confirm", o2t.confirm || 0, 9);
cmp("O2 not-read", o2t["not-read"] || 0, 3);
cmp("O2 neither", o2t.neither || 0, 1);
cmp("O2 confirms all at drag or wheel of M1-M3", o1Rows.filter(([k, s]) => s.o2.reading === "confirm").every(([k, s]) => k !== "D1" && (s.type === "drag" || s.type === "wheel")), true);
let timeReadings = 0;
for (const k of Object.keys(runs)) for (const s of R[k].rSpans) if (s.o2 && s.o2.gapTimes) timeReadings += s.o2.gapTimes.length;
cmp("O2 time readings (all R-spans incl. opens)", timeReadings, 0);
cmp("long gaps M1+M2+M3", R.M1.longGaps.length + R.M2.longGaps.length + R.M3.longGaps.length, 0);
cmp("long gaps D1", R.D1.longGaps.length, 7);
cmp("D1 long gaps read kill", R.D1.longGaps.filter((g) => g.reading === "kill").length, 7);
cmp("D1 long gaps with a near R-span", R.D1.longGaps.filter((g) => g.nearRSpans.length > 0).length, 0);

// Record section 5.
console.log("== section 5");
const rec5 = [
  ["32676.5", "36611.2", "3934.7", "0.346", false, "kill", 0, "11 drag start; 11 drag up"],
  ["44601.9", "62138.5", "17536.6", "0.344", false, "kill", 0, "15 seam start; 16 drag start"],
  ["63677.6", "80067.4", "16389.8", "0.357", false, "kill", 0, "16 drag settle; 17 seam start"],
  ["80880.8", "99948.4", "19067.6", "0.360", false, "kill", 0, "18 drag start; 18 drag up"],
  ["116526.5", "118779.5", "2253.0", "0.386", false, "kill", 0, "24 drag settle; 25 seam start"],
  ["119925.3", "140210.4", "20285.1", "0.392", false, "kill", 0, "26 drag start; 26 drag up"],
  ["148652.8", "171962.9", "23310.1", "0.377", false, "kill", 0, "30 seam start; 31 drag start"],
];
const mk = (m) => m.step + " " + m.type + " " + m.phase;
R.D1.longGaps.forEach((g, i) => {
  const e = rec5[i];
  const got = [f1(g.gapStart), f1(g.gapEnd), f1(g.gapMs), f3(g.instrumentShare * 100), g.instrumentShareFlag, g.reading, g.nearRSpans.length, mk(g.nearestMarks.before) + "; " + mk(g.nearestMarks.after)];
  const names = ["start", "end", "length", "share per cent", "flag", "O3", "near", "marks"];
  got.forEach((x, j) => cmp("gap " + (i + 1) + " " + names[j], x, e[j]));
  cmp("gap " + (i + 1) + " length = end - start (1dp)", f1(g.gapEnd - g.gapStart), f1(g.gapMs));
  cmp("gap " + (i + 1) + " length >= LONG_GAP_MS 2000", g.gapMs >= 2000, true);
  cmp("gap " + (i + 1) + " flag = share over 1 per cent", g.instrumentShare > 0.01, g.instrumentShareFlag);
});
cmp("largest share per cent", f3(Math.max(...R.D1.longGaps.map((g) => g.instrumentShare)) * 100), "0.392");

console.log("SUMMARY as recorded " + ok + " differs " + bad);
process.exitCode = bad ? 1 : 0;
```

## Check 3: the readings against the form

- **O1** (§5.1: confirm needs at least 100 ms and a ratio of at least 2.0; kill needs a ratio below 1.5). All 13 R-spans read run from 38.6 to 56.8 ms, with ratios from 2.81 to 4.14, so all 13 read neither. The script recomputed each one from durMs and ratio, and recomputed each ratio as durMs / baselineMs. Every baseline has at least 3 spans (the fewest is 4).
  - O1 is read only at the step types §5.1 lists: drags 37 and 76, wheel tick 116 and fit 117 (case 3) in M1 to M3, and seam 2 in D1.
  - The opens have o1 null. There is no double-click R-span.
- **O2.** The nine confirms each have a summed count of 49, at least their layerCount of 49, with otherLayers [] and a control median of 0 over 173 to 175 pairs.
  - D1's seam has 40 other `layers` lines in its interval. The least layerCount over the R-span's line and those lines is 1, and 72 is not below 1, so it reads neither.
  - There are no time readings (gapTimes is empty everywhere).
  - Note: the three not-read cases (fewer than two windows after t1) come from the reader's own case at W: the O2 function in `e2e/stallObserverRead.mjs` returns `not-read` when `after.length < 2`. §5.1 does not name that case. The code gates passed the reader (§2.4, §9), and the record reports the case as the reader's. This is not a finding.
- **O3.** M1 to M3 have no long gaps. D1 has 7 long gaps, each at least 2,000 ms, with nearRSpans [], so all 7 read kill.
- **§5.1 "A run that matches neither":** the second case holds, with no long gap in any measure-build run and long gaps under run D. The record names this case, labels its wording a paraphrase, and gets it right.
- **§5.3, by name:**
  - positive control: positivePass is true in all four runs;
  - hidden at a control: hiddenAt is [];
  - gap visibility: voids is [];
  - metrics lines: 189, 189, 189 and 49;
  - unpaired `layers` lines: 0;
  - E1: M0 to M3 all end at 6/6 PASS;
  - fixture hash: per the runs' report, "Before, builds", step 8 and "After all";
  - instruments' share: at most 0.392%;
  - held head: none (`git log --merges B..W` prints 0 lines);
  - dependency: none (B..W changes only the 13 Scope files).

  The record's section 6 names all ten, and each holds.
- **Instruments' share against Amendment 3 item 3:** the record states it as the sum of the carried costs of span lines whose t1 lies in the gap, says what that sum may hold and what it leaves out, and says it is not the whole cost. This holds.
- **§10's proposals:**
  - the fourth applies (no long gap on the measure build, long gaps under D);
  - the third applies by its second clause (the long gaps stay unexplained: all kill);
  - the first does not apply (O1 never confirms);
  - the second does not apply (no time reading);
  - the fifth does not apply (D has long gaps).

  This is as §10, and none is placed.
- **Lead, not a finding:** D1's reading holds one non-open R-span (the seam at step 2) among 3067 spans. pan-anchor.mjs at W comments its recenter-crossing loop as a pan that "crosses the recenter threshold mid-drag", with the re-centre deferred to gesture end. Yet the reader records no drag R-span in D1. D1's gaps 1, 4 and 6 each lie between one drag's start and up marks.
  - The record's sentences hold as the reader's output.
  - Whether D1's drags re-centred at all cannot be shown from the files this read may open; the JSONL was outside my permission.
  - This bears on what D1's seven kills mean, so I send it to the advisor as a lead.

## Check 4: §7's count

- `git -C D:/wt/recentre-1220 log --no-merges --numstat W --not B -- <13 Scope paths>`, exit 0. There are no merge commits in B..W, so no parents are excluded and no `--cc` lines are added. Per-file sums, each equal to the record's section 7:

| Scope file | Counted |
|---|---|
| watchdog.ts | 25 (11+0, 8+6) |
| stallTrace.ts | 55 (41, 9+5) |
| WorkingCanvas.tsx | 8 |
| watchdog.test.ts | 60 (47+1, 11+1) |
| stallTrace.test.ts | 87 (66, 18+1, 1+1) |
| WorkingCanvas.stallObservation.test.tsx | 116 |
| stallObserver.mjs | 114 |
| recentre-crossing.mjs | 40 (35+1, 3+1) |
| pan-anchor.mjs | 15 |
| checkDistClean.mjs | 5 |
| README.md | 4 (2, 1+1) |
| stallObserverRead.mjs | 220 (218, 1+1) |
| stallObserverRead.test.mjs | 218 (187, 25+2, 2+2) |

- The total is 967 lines in 13 files. The planned figures match §7, and their sum is 960.
- `diff --numstat B W` changes the same 13 files and nothing else, exit 0.
- The fourth commit in `log --reverse B..W` is e3d44c846c21. `diff --numstat e3d44c84^ e3d44c84` gives `8	6	frontends/shell/src/diagnostics/watchdog.ts`, exit 0. This matches the record.
- `rev-parse origin/cut/recentre-stall-three-observations` (the worktree's tracking ref, not fetched) returns 9d002d69…, exit 0.

## Check 5: the rulings' asks

1. **check:dist-clean line** (ADV-2026-12-20-21 item 6). `grep -c -F` of the backticked line gives 1 each in the record and in both architect gate reports (rc 0). The line, verbatim from the record:
```
`check:dist-clean: PASS -- 0 hits for 28 instrument identifiers, 0 surviving call sites for 2 expected-absent-caller identifiers, and >=1 surviving call site each for 7 expected-present identifiers, across 4 dist file(s).`
```
   Met. The record also gives the fourth commit's 8 and 6. It does not repeat the first S1 report's carried-cost sentence ("The cost of every emit goes through the shared `lastEmitMs`…", S1 worker report, its notes): `grep -n -i 'carried|prevEmitMs'` on the record finds only the Amendment 3 item 3 paragraph.
2. **The lead of ADV-2026-12-20-20 item 6.** The sentence "the gate's file does not say that its call must be the whole test of a statement for the release build to drop the guarded code." is found by `grep -c -F` once in the record and once in the directive (rc 0 each). Byte for byte: met.
3. **No docs/08 claim, and the stalls stay S3.** A grep for docs/08, p50, p95 and measurement finds only the header's "not docs/08 measurements, and the stalls stay S3 (§10)". Met.

Not among the three asks, but ordered by ADV-2026-12-20-22 item 2: the closing record should give the corrections' difference as git gives it, 6 files, 67 and 11. It is absent (F3). `diff --numstat e3d44c84 a6a43966` gives 6 files, 1+3+25+18+9+11 = 67 insertions and 1+1+2+1+5+1 = 11 deletions.

## Findings, sentence by sentence

Every finding below was read at MAIN 2dcac691 unless it says otherwise.

**Amendment 4**
- Opening, "The closing amendment (§9), made after the runs…; references and hashes only.": holds in form. Its first line says it comes after the runs. The words "references and hashes only" are untrue at one place (F1).
- Opening, "It changes no prediction, value, ceiling, test or mutation, and it invalidates no result.": holds (the diff adds references only).
- Item 1: holds (hash, filing commit, and on main).
- Item 2: holds (the hash matches at MAIN; "filed with this amendment" is MAIN).
- Item 3: the hash holds, and the words report's line 1 says "reader test exit 0 at 9d002d69".
  - **F1, Documentation:** "exit code 0" restates a claim the reference carries, which the record cap's closing rule forbids.
  - **F2, Documentation:** items 3 and 4 give a sha256 with no `@ <rev>` at a commit on main (round 15 (e)).
- Item 4: the four hashes hold; F2 applies.

**The record**
- Header, "Every figure below is printed by the custodian's filing script … none is typed."
  - **F4, cannot be shown, Documentation:** the script is not in the tree at MAIN. Every figure it covers resolves (278 of 278, check 4, sections 1 and 8).
  - The header's rounding sentence holds, and so do "observations … not docs/08 measurements … stay S3".
- §1: all three bullets hold. W is the head with no merge since B. The run report hash holds. 20/20 and exit 0 at 9d002d69 are in the words report's checks list. "The reader did not change after that run" holds because the runs are at W.
- §2: the table, M0's line, the half-widths, and the close-clock sentence all hold. §2.4 (d) records a failure by name, and the close-clock check is not a §5.3 invalidator.
- §3, the first sentence holds.
  - **F5, Documentation:** "The open's R-spans are the baseline's, not O1's, and are left out." This reads as if the opens belong to the baseline. §5's Baseline term counts the open's span as an R-span so that it is kept out of the baseline (§4 T17).
  - The column sentence and all 13 rows hold.
- §4: all five bullets hold, as the reader's counts, and they say so (section 2's lead sentence). The paraphrase is labelled.
- §5: the table and the share paragraph hold.
- §6: the E1 bullet holds.
  - **F6, Documentation:** "at the code gates' head" is singular, but the two architect reports are at two heads, e3d44c84 and a6a43966. The line given is whole and holds.
  - The invalidators bullet holds.
- §7: the count, the ceilings, the plan total, the table and the fourth commit all hold.
  - **F3, Documentation:** the corrections' difference that ADV-2026-12-20-22 item 2 orders is missing.
- §8, "the custodian checked the values … with no mismatch": partly shown. The 9 values this read may open match. The JSONL files, app logs, build logs and images were outside my permission.
  - "session logs … by name only": holds (run report, its Session logs section).
  - The ADV-2026-12-13-28 item 3 reason about the S3 brief: I did not read the brief; it was not in this read.
  - "§10 asks for the session log's hash": holds.
- §9: all three bullets and "Neither proposal is placed" hold.
- §10: both leads hold. The ADV-20 item 6 sentence is byte for byte, and "item 3's correction having confirmed it" holds by the architect gate's "corrected site meets 2.1 yes and 2.5 yes; dist-clean at H PASS".

**Proposed words (mine, each as appended text; the form and the record are append-only):**
- **F1 and F2**, a correction after Amendment 4:
  > "Correction to Amendment 4, items 3 and 4: each sha256 is of the file at main 2dcac691a785011a33cc5344d429b11bb865ef79; the words worker's report was filed at 3043d5f89dbc1e31601ff40df7ca63373f7d51d3, the first two code gate reports at 235bae2e0c29d419c05d121f1e1432f6921470de and the two second attempts at 03423f7d7626c3cb91938a9c461680767ae28e2a. Item 3's words "exit code 0" are withdrawn; the reference carries them."

  Checked against git: `git log MAIN -- <path>` shows each file touched only at that commit, and each commit is an ancestor of MAIN (exit 0).
- **F3**, appended to the record:
  > "The corrections' difference, e3d44c846c212f4ec7906fb6b2a30ec2f777fc89 to a6a43966d4f0045885d6becd84f488a3a9334d60, as git gives it: 6 files, 67 insertions and 11 deletions (ADV-2026-12-20-22 item 2)."

  Checked by `diff --numstat`.
- **F4**:
  > "The header's words on the filing script name no script in the tree; read: every figure below is one that the reader's output files in the series' output folder, git, or the filed reports it names give."
- **F5**:
  > "Read section 3's sentence on the opens as: the open's R-spans are not O1's; §5's Baseline counts the span after the open's fit `view-state` line as an R-span to keep it out of the baseline, and those R-spans are left out here."

  Checked: o1 is null at steps 1 and 78 in M1 to M3 and at step 1 in D1.
- **F6**:
  > "Read section 6's "at the code gates' head" as: at each architect gate's head, e3d44c846c212f4ec7906fb6b2a30ec2f777fc89 and a6a43966d4f0045885d6becd84f488a3a9334d60."

  Checked against each report's verdict line.

## Files read

- **At MAIN, by git show:**
  - the form, whole;
  - the S4 record, whole;
  - the S3 run report, whole (lines cut at 600 characters, the filing note's tail cut);
  - ADV-2026-12-20-20, whole;
  - ADV-2026-12-20-21, to 3000 characters a line (its fences included);
  - ADV-2026-12-20-22, whole except its fence-marker lines;
  - the two architect code gate reports: the verdict line, plus lines 20 to 25 and 48 to 53 respectively;
  - the two reviewer code gate reports: grep for the dist-clean line only;
  - the words worker report: grep lines only;
  - the S1 worker report: grep for carried, prevEmitMs and emit cost only;
  - the diff MAIN^..MAIN of the form, CUT-STATE and PLAN.yaml;
  - the ls-tree of state/directives and state/consults/gates.
- **On the branch, by git:**
  - log and numstat for B..W, e3d44c84 and e3d44c84..a6a43966;
  - `show W:frontends/shell/e2e/pan-anchor.mjs`: grep lines, plus lines 60 to 80, 126 to 145 and 280 to 312;
  - `show W:frontends/shell/e2e/stallObserverRead.mjs`: grep lines for not-read and follow only.
- **D:/wt-data/recentre-s3-1220/t:**
  - t-15, t-20 and t-25 read by my script;
  - t-15 whole by cat;
  - t-30 by cat with bare-number lines filtered out, and whole by my script;
  - t-28-d1.log whole;
  - t-09, t-13, t-18 and t-23 by my script;
  - a folder listing.
- **D:/wt-data/closing-read-recentre:** r-01-check.mjs, my own file.

REPORT PATH: state/consults/gates/2026-12-21-recentre-stall-three-observations-closing-narrow-read-reviewer.md

No call was refused.

---

*Custodian's filing note (2026-12-21): the reviewer's narrow read of the closing (§9 of governance/forms/frontends/RECENTRE-STALL-THREE-OBSERVATIONS-PREREGISTRATION.md; ADV-2026-12-20-22 item 5), whole as it arrived, its lines without the two-space indent the message frame adds (28272 bytes, sha256 877dbaaf8cf58d3652ab3afb371275356b86b388f3d55e12939c595d5c5ba5a8). Agent ab75457738ff52d0a (reviewer), claude-opus-5-5 alone by the facts script, its calls from 2026-12-21T00:58:42Z to 2026-12-21T01:06:58Z; dispatched at 2026-12-21T00:58:20Z with a brief of 8483 bytes, sha256 4ab15416a2fdcb1f4767f1d8eb2031871090b309afdd358d0148d00895d052e7, naming main at 2dcac691a785011a33cc5344d429b11bb865ef79. By the facts script the main checkout is named in 92 Bash command inputs, which the brief allows by git -C only (the script gives no command text), and is the starting folder of 41 Bash calls. The six Documentation findings and the lead go to the advisor (ADV-2026-12-20-14); the proposed words are the reviewer's and are not placed. PR 464 stays a draft (ADV-2026-12-20-22 item 5).*
