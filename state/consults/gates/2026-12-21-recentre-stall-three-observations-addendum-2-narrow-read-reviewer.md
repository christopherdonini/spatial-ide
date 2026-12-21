ADDENDUM 2 READ AT c04bcd72: commit as ruled; items 3 of 4 hold; findings 1

Reviewed: main @ c04bcd72ebb79987cdd467be7d454d5f2da5c32e (MAIN). The comment was read at W = 9d002d69eb969f8962aee71aa2692354b50e7dfc.

**Summary.** The commit is as ruled, and items 1, 2 and 4 hold. Item 3 has one sentence the trace does not support: "each of its seven long gaps lies at step 11 or later". Read by item 1's own rule for a step's interval, gap 1 begins in step 10. One of my own checks (in r-02) returned DIFFERS on this point. I did not edit it or run it again.

## Check 1: the commit

`git -C C:/dev/spatial-ide diff --name-status MAIN^ MAIN` (exit 0). MAIN^ is c751131815ef60985eec04f042479e509dd3f581.
- The steps read is new at MAIN (A). `cat-file -e MAIN^:<steps read>` exits 128 ("exists on disk, but not in 'c04bcd72…^'").
- The record is modified (M).

`git diff MAIN^ MAIN -- <record>` (exit 0): one hunk, `@@ -121,3 +121,12 @@`. It adds 9 lines after the last line: one empty line, then the 8 lines of fence C. Nothing else in the record changed.

Byte checks, each exit 0:
- The record has 123 lines at MAIN^ and 132 at MAIN.
- `cmp` of MAIN^'s record against the first 123 lines of MAIN's record: identical.
- Line 9 from the end is a lone line feed, and the file ends in a line feed.
- The last 8 lines are 1754 bytes, sha256 49167fc93db2d6342670489f255e2d6c3dbe7c747e6614510cc2c59f74f192ed.
- The ````text fence in ADV-2026-12-21-04 (lines 25 to 34 of that file, inner lines only) is 8 lines and 1754 bytes with the same sha256.
- `diff` of the two: exit 0, no output.

Result: as ruled.

## Check 2: items 1 and 2

**The filed blocks.** Extracted by `sed` from `MAIN:state/consults/gates/2026-12-21-recentre-stall-three-observations-d1-steps-read.md`, each exit 0:
- The script block (the ```js fence) is 29 lines, 2199 bytes, sha256 33a41592b08f83af4d202c05f76987137b8fb073776157a78a9a890f3f18dc52. This matches the filing note.
- The output block (the ```text fence) is 34 lines, 1367 bytes, sha256 cd958aa0ee964a9d99d6b9739ab418b8fc59e97625c7c0b1f900f9082ea224b5. This matches the filing note and item 1.

**The two files.** `wc -c` and `sha256sum` (exit 0):
- trace: 866953 bytes, d09420c9ab35b29d48b21a2f627f9b107573053a55b217e3f57159e6cdaf58af
- reading: 9516 bytes, 4fef8e86c8638d615b8e9f757cfd90e7d8acf27016b78c598c5659c0001dad84

Both match the filed steps read.

**Reading the filed script against item 1's rules** (paraphrase):
- It reads exactly the two files with `fs.readFileSync`, imports only `node:fs`, writes nothing and spawns nothing.
- A step's interval is `[steps[i].first, steps[i+1].first)`, where `first` is the n of the step's first mark.
- It compares the step's first `view-state` line against the last `view-state` line before the step, then each later line against the one before it. That is equivalent to counting against the origin before the step. r-02 confirms the two rules agree at every step.

**r-01** (exploration): `D:/wt-data/fencec-read-recentre/r-01-kinds.mjs`, 762 bytes, sha256 a4d9b3b9fd46294d05aeecd3b3daad5211bdf024de42d95658f3e169bfe2fb9a. Written by a quoted here-document and run by `node` (exit 0). Script whole:
```js
// r-01: list the kinds of D1's trace lines, their counts and their keys; reads the trace only.
import fs from 'node:fs';
const P = 'D:/wt-data/recentre-s3-1220/t/t-29-out-stall-s3-1220-d1.jsonl';
const rows = fs.readFileSync(P, 'utf8').split('\n').filter((l) => l.length > 0).map((l) => JSON.parse(l));
const kinds = new Map();
for (const r of rows) {
  const k = String(r.kind);
  if (!kinds.has(k)) kinds.set(k, { count: 0, keys: new Set(), example: r });
  const e = kinds.get(k);
  e.count++;
  for (const key of Object.keys(r)) e.keys.add(key);
}
console.log('lines ' + rows.length);
for (const [k, e] of kinds) {
  console.log(k + ' | ' + e.count + ' | ' + [...e.keys].join(','));
  console.log('  example: ' + JSON.stringify(e.example).slice(0, 400));
}
```
Output, by kind (paraphrase): 6829 lines in all. control 8, console 3132, mark 63, layers 3067, view-state 559. Every view-state line carries the keys n, rcv, load, kind, targetX, targetY, zoom, originX and originY.

**r-02** (the check): `D:/wt-data/fencec-read-recentre/r-02-check.mjs`, 8264 bytes, sha256 a944caba788ff0f425d20bfa75e24932be62a64df448e3ab4b9dc952e8e12a19. Written by a quoted here-document and run by `node` (exit 0). Script whole:
```js
// r-02: the reviewer's check of Addendum 2 items 1 to 3 against D1's trace and D1's reading.
// Reads two files only; writes nothing; runs nothing.
import fs from 'node:fs';
import crypto from 'node:crypto';
const T = 'D:/wt-data/recentre-s3-1220/t/';
const TRACE = T + 't-29-out-stall-s3-1220-d1.jsonl';
const READ = T + 't-30-read-s3-1220-d1.json';
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
const as = (ok, what, got, filed) => console.log((ok ? 'AS STATED' : 'DIFFERS') + ' | ' + what + ' | computed ' + got + ' | filed ' + filed);

// The files' sizes and sha256 against the filed steps read.
const tb = fs.readFileSync(TRACE);
const rb = fs.readFileSync(READ);
as(tb.length === 866953, 'trace bytes', tb.length, 866953);
as(sha(tb) === 'd09420c9ab35b29d48b21a2f627f9b107573053a55b217e3f57159e6cdaf58af', 'trace sha256', sha(tb), 'd09420c9ab35b29d48b21a2f627f9b107573053a55b217e3f57159e6cdaf58af');
as(rb.length === 9516, 'reading bytes', rb.length, 9516);
as(sha(rb) === '4fef8e86c8638d615b8e9f757cfd90e7d8acf27016b78c598c5659c0001dad84', 'reading sha256', sha(rb), '4fef8e86c8638d615b8e9f757cfd90e7d8acf27016b78c598c5659c0001dad84');

const rows = tb.toString('utf8').split('\n').filter((l) => l.length > 0).map((l) => JSON.parse(l));
const reading = JSON.parse(rb.toString('utf8'));
const badN = rows.filter((r) => !Number.isFinite(r.n)).length;
const uniqN = new Set(rows.map((r) => r.n)).size;
as(badN === 0 && uniqN === rows.length, 'every line has a finite and unique n (lines, unique n, non-finite n)', rows.length + ', ' + uniqN + ', ' + badN, 'n/a');
rows.sort((a, b) => a.n - b.n);

// Steps by their node marks; a step's interval runs from its first mark to the next step's first mark.
const marks = rows.filter((r) => r.kind === 'mark');
const byStep = new Map();
for (const m of marks) {
  if (!byStep.has(m.step)) byStep.set(m.step, { step: m.step, first: m.n, types: [], phases: [] });
  const s = byStep.get(m.step);
  if (!s.types.includes(m.type)) s.types.push(m.type);
  s.phases.push(m.phase);
}
const steps = [...byStep.values()].sort((a, b) => a.first - b.first);
const nTypes = (t) => steps.filter((s) => s.types.length === 1 && s.types[0] === t).length;
const mixed = steps.filter((s) => s.types.length !== 1).length;
as(steps.length === 31, 'number of steps', steps.length, 31);
as(nTypes('open') === 1, 'open steps by mark', nTypes('open'), 1);
as(nTypes('seam') === 14, 'seam-call steps by mark', nTypes('seam'), 14);
as(nTypes('drag') === 16, 'drag steps by mark', nTypes('drag'), 16);
as(mixed === 0, 'steps whose marks carry more than one type', mixed, 0);
const order = steps.map((s) => s.step).join(',') === steps.map((s) => s.step).sort((a, b) => a - b).join(',');
as(order, 'steps in mark order are in step-number order', order, true);

// view-state lines: every one carries finite originX and originY.
const vs = rows.filter((r) => r.kind === 'view-state');
const badO = vs.filter((v) => !Number.isFinite(v.originX) || !Number.isFinite(v.originY)).length;
as(badO === 0, 'view-state lines without finite originX/originY (of ' + vs.length + ')', badO, 0);
const distinct = new Set(vs.map((v) => v.originX + ',' + v.originY));
console.log('INFO | distinct origins over all view-state lines | ' + [...distinct].join(' ; '));
const beforeFirst = vs.filter((v) => v.n < steps[0].first).length;
console.log('INFO | view-state lines before step 1 first mark | ' + beforeFirst);

// Item 1's rule: an origin change is counted against the origin of the last view-state line before the step.
const rSteps = new Set(reading.rSpans.map((s) => s.step));
const out = ['step | type by mark | phases | view-state lines | origin change | R-span in the reading'];
const changed = [];
let firstOriginStep = null;
let fault = 0;
let chainDisagree = 0;
steps.forEach((s, i) => {
  const end = i + 1 < steps.length ? steps[i + 1].first : Infinity;
  const before = vs.filter((v) => v.n < s.first);
  const o0 = before.length ? before[before.length - 1] : null;
  const mine = vs.filter((v) => v.n >= s.first && v.n < end);
  let ch;
  if (!o0) ch = mine.length ? 'first origin' : 'no';
  else ch = mine.some((v) => v.originX !== o0.originX || v.originY !== o0.originY) ? 'yes' : 'no';
  // cross-check: consecutive comparison from o0
  if (o0) {
    let prev = o0; let c2 = false;
    for (const v of mine) { if (v.originX !== prev.originX || v.originY !== prev.originY) c2 = true; prev = v; }
    if ((ch === 'yes') !== c2) chainDisagree++;
  }
  if (ch === 'yes') changed.push(s.step);
  if (ch === 'first origin') firstOriginStep = s.step;
  const r = rSteps.has(s.step);
  if (ch === 'yes' && !r) fault++;
  out.push([s.step, s.types.join('+'), s.phases.join(','), mine.length, ch, r ? 'yes' : 'no'].join(' | '));
  s.ch = ch;
});
out.push('steps ' + steps.length + '; steps with an origin change and no R-span: ' + fault);
out.push(fault ? 'STOP: a step shows an origin change and has no R-span' : 'EVERY STEP WITHOUT AN R-SPAN SHOWS NO ORIGIN CHANGE');
const text = out.join('\n') + '\n';
as(chainDisagree === 0, 'rule against o0 and consecutive rule disagree at steps', chainDisagree, 0);
as(firstOriginStep === 1 && byStep.get(1).types[0] === 'open', 'origin first set at the open (step, type)', firstOriginStep + ', ' + (firstOriginStep ? byStep.get(firstOriginStep).types.join('+') : '-'), '1, open');
as(changed.join(',') === '2' && byStep.get(2).types.join('+') === 'seam', 'steps with an origin change (type of each)', changed.join(',') + ' (' + changed.map((k) => byStep.get(k).types.join('+')).join(',') + ')', '2 (seam)');
const dragsChanged = steps.filter((s) => s.types[0] === 'drag' && s.ch === 'yes').length;
as(dragsChanged === 0, 'drags with an origin change', dragsChanged, 0);
const otherSeamsNo = steps.filter((s) => s.types[0] === 'seam' && s.step !== 2 && s.ch === 'no').length;
as(otherSeamsNo === 13, 'seam calls other than step 2 with no origin change', otherSeamsNo, 13);
const rList = [...rSteps].sort((a, b) => a - b).join(',');
as(rList === '1,2', 'steps for which the reading holds an R-span', rList, '1,2');
as(fault === 0, 'steps with an origin change and no R-span', fault, 0);
const lc = text.split('\n').length - 1;
as(lc === 34, 'reproduced output line count', lc, 34);
as(sha(text) === 'cd958aa0ee964a9d99d6b9739ab418b8fc59e97625c7c0b1f900f9082ea224b5', 'reproduced output sha256', sha(text), 'cd958aa0ee964a9d99d6b9739ab418b8fc59e97625c7c0b1f900f9082ea224b5');
as(Buffer.byteLength(text) === 1367, 'reproduced output bytes', Buffer.byteLength(text), 1367);

// Item 3: each of the seven long gaps lies at step 11 or later.
const stepAt = (n) => { let k = null; for (const s of steps) { if (s.first <= n) k = s.step; } return k; };
const timed = [];
for (const r of rows) {
  if (r.kind !== 'console') continue;
  let m = /^\[stall-obs\] span t0=(\S+) t1=(\S+)/.exec(r.text);
  if (m) { timed.push({ n: r.n, t: Number(m[2]) }); continue; }
  m = /^\[stall-obs\] gap gapStart=(\S+) gapEnd=(\S+)/.exec(r.text);
  if (m) timed.push({ n: r.n, t: Number(m[2]), gs: Number(m[1]) });
}
const lg = reading.longGaps;
as(lg.length === 7, 'long gaps in the reading', lg.length, 7);
let allLate = true;
lg.forEach((g, i) => {
  const line = timed.find((x) => x.gs === g.gapStart);
  const prior = timed.filter((x) => x.t <= g.gapStart);
  const lastBefore = prior.length ? prior.reduce((a, b) => (b.n > a.n ? b : a)) : null;
  const sStart = lastBefore ? stepAt(lastBefore.n) : null;
  const sEnd = line ? stepAt(line.n) : null;
  const sMark = g.nearestMarks && g.nearestMarks.before ? g.nearestMarks.before.step : null;
  const rNear = reading.rSpans.map((r) => (g.gapStart - r.t1).toFixed(1)).join(',');
  const lo = Math.min(sStart, sEnd, sMark);
  if (!(lo >= 11)) allLate = false;
  console.log('GAP ' + (i + 1) + ' | gapStart ' + g.gapStart + ' | gap line n ' + (line ? line.n : 'none') + ' | step at last timed line before start ' + sStart + ' (n ' + (lastBefore ? lastBefore.n : '-') + ') | step at gap line ' + sEnd + ' | reader nearestMarks.before.step ' + sMark + ' | reading ' + g.reading + ' | nearRSpans ' + g.nearRSpans.length + ' | gapStart minus each R-span t1 (ms) ' + rNear);
});
as(allLate, 'each of the seven long gaps lies at step 11 or later', allLate, true);
```
r-02 output whole (byte-copied from the run):
```text
AS STATED | trace bytes | computed 866953 | filed 866953
AS STATED | trace sha256 | computed d09420c9ab35b29d48b21a2f627f9b107573053a55b217e3f57159e6cdaf58af | filed d09420c9ab35b29d48b21a2f627f9b107573053a55b217e3f57159e6cdaf58af
AS STATED | reading bytes | computed 9516 | filed 9516
AS STATED | reading sha256 | computed 4fef8e86c8638d615b8e9f757cfd90e7d8acf27016b78c598c5659c0001dad84 | filed 4fef8e86c8638d615b8e9f757cfd90e7d8acf27016b78c598c5659c0001dad84
AS STATED | every line has a finite and unique n (lines, unique n, non-finite n) | computed 6829, 6829, 0 | filed n/a
AS STATED | number of steps | computed 31 | filed 31
AS STATED | open steps by mark | computed 1 | filed 1
AS STATED | seam-call steps by mark | computed 14 | filed 14
AS STATED | drag steps by mark | computed 16 | filed 16
AS STATED | steps whose marks carry more than one type | computed 0 | filed 0
AS STATED | steps in mark order are in step-number order | computed true | filed true
AS STATED | view-state lines without finite originX/originY (of 559) | computed 0 | filed 0
INFO | distinct origins over all view-state lines | 2603460.114163697,1200019.902370003 ; 2606340,1206320
INFO | view-state lines before step 1 first mark | 0
AS STATED | rule against o0 and consecutive rule disagree at steps | computed 0 | filed 0
AS STATED | origin first set at the open (step, type) | computed 1, open | filed 1, open
AS STATED | steps with an origin change (type of each) | computed 2 (seam) | filed 2 (seam)
AS STATED | drags with an origin change | computed 0 | filed 0
AS STATED | seam calls other than step 2 with no origin change | computed 13 | filed 13
AS STATED | steps for which the reading holds an R-span | computed 1,2 | filed 1,2
AS STATED | steps with an origin change and no R-span | computed 0 | filed 0
AS STATED | reproduced output line count | computed 34 | filed 34
AS STATED | reproduced output sha256 | computed cd958aa0ee964a9d99d6b9739ab418b8fc59e97625c7c0b1f900f9082ea224b5 | filed cd958aa0ee964a9d99d6b9739ab418b8fc59e97625c7c0b1f900f9082ea224b5
AS STATED | reproduced output bytes | computed 1367 | filed 1367
AS STATED | long gaps in the reading | computed 7 | filed 7
GAP 1 | gapStart 32676.5 | gap line n 743 | step at last timed line before start 10 (n 539) | step at gap line 11 | reader nearestMarks.before.step 11 | reading kill | nearRSpans 0 | gapStart minus each R-span t1 (ms) 28373.6,25887.1
GAP 2 | gapStart 44601.90000152588 | gap line n 1775 | step at last timed line before start 14 (n 859) | step at gap line 15 | reader nearestMarks.before.step 15 | reading kill | nearRSpans 0 | gapStart minus each R-span t1 (ms) 40299.0,37812.5
GAP 3 | gapStart 63677.60000038147 | gap line n 2670 | step at last timed line before start 16 (n 1794) | step at gap line 16 | reader nearestMarks.before.step 16 | reading kill | nearRSpans 0 | gapStart minus each R-span t1 (ms) 59374.7,56888.2
GAP 4 | gapStart 80880.80000114441 | gap line n 3691 | step at last timed line before start 17 (n 2675) | step at gap line 18 | reader nearestMarks.before.step 18 | reading kill | nearRSpans 0 | gapStart minus each R-span t1 (ms) 76577.9,74091.4
GAP 5 | gapStart 116526.5 | gap line n 4009 | step at last timed line before start 23 (n 3849) | step at gap line 24 | reader nearestMarks.before.step 24 | reading kill | nearRSpans 0 | gapStart minus each R-span t1 (ms) 112223.6,109737.1
GAP 6 | gapStart 119925.30000114441 | gap line n 4918 | step at last timed line before start 25 (n 4014) | step at gap line 26 | reader nearestMarks.before.step 26 | reading kill | nearRSpans 0 | gapStart minus each R-span t1 (ms) 115622.4,113135.9
GAP 7 | gapStart 148652.8000011444 | gap line n 5964 | step at last timed line before start 29 (n 5034) | step at gap line 30 | reader nearestMarks.before.step 30 | reading kill | nearRSpans 0 | gapStart minus each R-span t1 (ms) 144349.9,141863.4
DIFFERS | each of the seven long gaps lies at step 11 or later | computed false | filed true
```
Items 1 and 2: every figure is as stated. The last line is a failed check of item 3. I did not edit it or run it again.

## Check 3: item 3

**Against the form's terms** (`MAIN:governance/forms/frontends/RECENTRE-STALL-THREE-OBSERVATIONS-PREREGISTRATION.md`, §5 Terms), verbatim:
```text
- **No R-span:** a step whose `view-state` lines show no origin change has none (in run D, a seam call to the origin already set).
```
- Item 3's first sentence matches this term.
- O3's kill (§5.1) is "no R-span is near it". The reading lists `nearRSpans: []` and `"reading": "kill"` for all 7 long gaps.

**Against the record's sections 3 to 5:**
- Section 3 has D1's only O1 row at step 2, a seam.
- Section 4's O3 line reads "D1 holds 7; 7 read kill".
- Section 5 lists 7 gaps, each read kill with 0 near R-spans.

These agree with item 3.

**"each of its seven long gaps lies at step 11 or later", against the trace.** My own check failed on this sentence: the DIFFERS line above, on gap 1. After that run I read the trace lines around step 11's first mark by `grep -E '^\{"n":(53[5-9]|5[4-5][0-9]|56[0-5]),'` (exit 0). These are the lines that matter, byte-copied from the trace:
```text
{"n":536,"rcv":1797807001617,"load":1,"kind":"mark","step":10,"type":"seam","phase":"start"}
{"n":539,"rcv":1797807001664,"load":1,"kind":"console","text":"[stall-obs] span t0=32535.40000152588 t1=32579 prevEmitMs=0.9000034332275391"}
{"n":541,"rcv":1797807001826,"load":1,"kind":"console","text":"[stall-obs] span t0=32700.40000152588 t1=32740.10000038147 prevEmitMs=0.10000038146972656"}
{"n":561,"rcv":1797807002168,"load":1,"kind":"mark","step":11,"type":"drag","phase":"start"}
```
Gap 1's `gapStart` is 32676.5 (`t-30-read-s3-1220-d1.json`, `longGaps[0]`). In page time, that falls between span n 539 (t1 32579) and span n 541 (t0 32700.4). Both of those spans arrived after step 10's mark (n 536) and before step 11's first mark (n 561).

So by item 1's own rule for a step's interval, gap 1 begins in step 10's interval, which is a seam call. Its gap line (n 743) arrives in step 11's interval.

The other six gaps each begin after a timed line in step 14, 16, 17, 23, 25 or 29 (r-02, "step at last timed line before start"), so they begin at step 14 or later.

The sentence holds only if "lies at" is read as section 5's "Nearest marks, before" column (11, 15, 16, 18, 24, 26, 30). That column comes from the reading's `nearestMarks.before`. For gap 1, that mark (n 561) was received after the gap had begun in page time.

The rest of item 3 holds:
- **"D1 re-centred once, at step 2"**: r-02 finds origin changes at step 2 only. Step 1 is where the origin is first set.
- **"The seven kills say that no re-centring was near those gaps"**: by the form, a kill means no R-span is near. The nearest R-span's t1 is 25887.1 ms before any gap's start (r-02).
- **"They do not say what a re-centring drag does under run D: this run held none"**: r-02 gives 0 drags with an origin change.

## Check 4: item 4

Command: `git -C C:/dev/spatial-ide show W:frontends/shell/e2e/pan-anchor.mjs | grep -n -F 'a zoomed-out pan that crosses the recenter threshold mid-drag'`, exit 0. Its output, verbatim:
```text
295:  // THE DISCRIMINATOR (candidate 3): a zoomed-out pan that crosses the recenter threshold mid-drag.
```
- The quoted span matches byte for byte inside the quotation marks.
- The comment introduces the `recenter-crossing-A` loop, so "calls one of its cases" holds (`sed -n '288,312p'`, exit 0).
- W is the head the runs measured (record, section 1).
- §10 of the form has five proposal bullets. The fourth, verbatim:
```text
  - if no long gap appears on the measure build but long gaps appear under run D: a node on what run D adds (the dev build, pan-anchor's cases or its seam);
```

## Findings, sentence by sentence (fence C at MAIN)

**Header (italic line)**
- "Nothing above is changed." Holds (check 1, `cmp`).
- "The words are the advisor's." Holds (fence identical to ADV-2026-12-21-04).
- The script filed whole with its output at the named path: holds (check 2).
- "on a lead of the reviewer's closing read": outside the four items; not read.

**Item 1:** each sentence holds.
- One script read the two files: from the script's text.
- "Nothing was run and the reader was not changed": holds on the script's text, which spawns nothing and writes nothing. Beyond that it rests on the custodian's filing note.
- The interval rule and the origin rule: from the script's text, and r-02 finds no disagreement between the two comparison rules.
- 34 lines and the sha256: from the filed block and reproduced by r-02.

All read at MAIN plus the trace and reading named above.

**Item 2:** every sentence holds. r-02 gives 31 steps (1 open, 14 seam calls, 16 drags), the origin first set at the open and changed at step 2 (a seam), 0 drags changed, 13 other seams unchanged, R-spans at steps 1 and 2 only, and 0 faults.

**Item 3**
- Sentence 1 holds (form §5 Terms).
- Sentence 2 holds in part: "D1 re-centred once, at step 2" holds. **"each of its seven long gaps lies at step 11 or later" is untrue** under item 1's own interval rule. Gap 1 begins in step 10's interval: trace n 539 and n 541 against reading `longGaps[0].gapStart`, with step marks n 536 and n 561. This was read at the files whose sha256 match the filed steps read.
  - **Class: Evidence.** It is a stated observation the run's own trace does not support. It does not change the sentence's conclusion: no R-span is near any gap, and the nearest is more than 25 s before.
  - **Words that can be shown (mine, not the human's; the words being replaced are the advisor's):** "D1 re-centred once, at step 2, and each of its seven long gaps begins at step 10 or later; the first begins in step 10's interval, a seam call that shows no origin change."
  - **Each clause checked against the evidence:**
    - "re-centred once, at step 2": r-02, origin changes at step 2 only.
    - "begins at step 10 or later": gap 1 begins after n 539, which is in step 10. Gaps 2 to 7 begin after timed lines in steps 14 to 29.
    - "the first begins in step 10's interval": n 539 < gapStart < n 541, with both inside [n 536, n 561).
    - "a seam call that shows no origin change": filed output row 10 and r-02.
- Sentences 3 and 4 hold.

**Item 4:** every sentence holds (check 4). "Why no drag of D1 changed the origin is not read here" is a statement of scope.

One trace fact outside fence C, passed to the advisor and not a finding: the record's section 5 lists gap 1's "Nearest marks, before" as "11 drag start". That mark (n 561) arrived after the gap had begun in page time.

## Files read
- By `git show MAIN:<path>`, each whole:
  - `state/consults/gates/2026-12-21-recentre-stall-three-observations-s4-record.md`
  - `state/consults/gates/2026-12-21-recentre-stall-three-observations-d1-steps-read.md`
  - `state/directives/2026-12-21-advisor-ruling-adv-2026-12-21-04-the-read-of-d1s-steps-taken-a-second-addendum-one-narrow-read-then-the-merge-check.md`
- `governance/forms/frontends/RECENTRE-STALL-THREE-OBSERVATIONS-PREREGISTRATION.md` at MAIN: in part. A grep of its R-span, Baseline and heading lines, then the §5 opening and Terms and §10 whole.
- The record at MAIN^, by `cmp` and `diff` only.
- `frontends/shell/e2e/pan-anchor.mjs` at W: in part, by grep and lines 288 to 312.
- D1's reading `D:/wt-data/recentre-s3-1220/t/t-30-read-s3-1220-d1.json`: whole, by cat and by r-02.
- D1's trace `D:/wt-data/recentre-s3-1220/t/t-29-out-stall-s3-1220-d1.jsonl`: by r-01 and r-02, by `wc` and `sha256sum`, and in part by grep (sample lines; n 535 to 565; n 743).
- ADV-2026-12-21-03: **not read**, although the brief's READ FIRST list named it. None of the four checks depended on it.
- Files written: `D:/wt-data/fencec-read-recentre/r-01-kinds.mjs` and `D:/wt-data/fencec-read-recentre/r-02-check.mjs`.

REPORT PATH: state/consults/gates/2026-12-21-recentre-stall-three-observations-addendum-2-narrow-read-reviewer.md

No call was refused.

---

*Custodian's filing note (2026-12-21): the reviewer's narrow read of fence C, Addendum 2 of the record of S4 (ADV-2026-12-21-04 item 4), whole as it arrived, its lines without the two-space indent the message frame adds (24719 bytes, sha256 b4047253fd460b633014818cdad6f7c4f14556c910a9379c010e5dcfca55446b). Agent a0553c4444a9fde65 (reviewer), claude-opus-5-5 alone by the facts script, its calls from 2026-12-21T02:22:35Z to 2026-12-21T02:27:39Z; its brief of 8242 bytes, sha256 5214e008e5fa3ae0bbee3bdda22faa876e453bdada6153bbfd43121f63e387d0, written 2026-12-21T02:22:12Z (the file's modification time), naming main at c04bcd72ebb79987cdd467be7d454d5f2da5c32e. By the facts script the main checkout is named in 68 Bash command inputs, which the brief allows by git -C only (the script gives no command text), and is the starting folder of 18 Bash calls. The reviewer's folder holds the two scripts its report names, measured at filing: r-01-kinds.mjs 762 bytes, sha256 a4d9b3b9fd46294d05aeecd3b3daad5211bdf024de42d95658f3e169bfe2fb9a; r-02-check.mjs 8264 bytes, sha256 a944caba788ff0f425d20bfa75e24932be62a64df448e3ab4b9dc952e8e12a19. The one finding, an Evidence finding on item 3's second sentence, goes to the advisor (ADV-2026-12-21-04 item 5); the proposed words are the reviewer's and are not placed. Pull request 464 stays a draft.*
