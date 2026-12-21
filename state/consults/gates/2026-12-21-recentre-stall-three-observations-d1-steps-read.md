# The re-centring stall piece: D1's steps, read by script under ADV-2026-12-21-03 item 5

*Filed by the custodian under ADV-2026-12-21-04 item 3 (`state/directives/2026-12-21-advisor-ruling-adv-2026-12-21-04-the-read-of-d1s-steps-taken-a-second-addendum-one-narrow-read-then-the-merge-check.md`), the script and its output whole; ADV-2026-12-21-03 item 5 (`state/directives/2026-12-21-advisor-ruling-adv-2026-12-21-03-the-recentre-stall-closing-read-taken-two-appended-texts-and-one-read-of-run-d.md`) ordered the read. The custodian wrote the script and ran it once by node, from a scratch folder outside the tree. It read two files of the series' output folder D:/wt-data/recentre-s3-1220/t and no other: D1's trace `t-29-out-stall-s3-1220-d1.jsonl` (866953 bytes, sha256 d09420c9ab35b29d48b21a2f627f9b107573053a55b217e3f57159e6cdaf58af) and D1's reading `t-30-read-s3-1220-d1.json` (9516 bytes, sha256 4fef8e86c8638d615b8e9f757cfd90e7d8acf27016b78c598c5659c0001dad84), each as measured at this filing. Nothing was run and the reader was not changed. The script: 2199 bytes, sha256 33a41592b08f83af4d202c05f76987137b8fb073776157a78a9a890f3f18dc52. Its output: 34 lines, 1367 bytes, sha256 cd958aa0ee964a9d99d6b9739ab418b8fc59e97625c7c0b1f900f9082ea224b5, written 2026-12-21T01:36:00Z (the output file's modification time). The record of S4 takes these figures in its Addendum 2, in the advisor's words (`state/consults/gates/2026-12-21-recentre-stall-three-observations-s4-record.md`).*

## The script, whole

```js
// ADV-2026-12-21-03 item 5: one read of D1's files in the series' output folder; nothing run, the reader unchanged.
// For each step of D1: its number, its type by its node mark, the count of view-state lines in its interval,
// whether they show an origin change (against the origin in force before the step), and whether D1's reading holds an R-span for it.
import fs from 'node:fs';
const T = 'D:/wt-data/recentre-s3-1220/t/';
const lines = fs.readFileSync(T + 't-29-out-stall-s3-1220-d1.jsonl', 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)).sort((a, b) => a.n - b.n);
const reading = JSON.parse(fs.readFileSync(T + 't-30-read-s3-1220-d1.json', 'utf8'));
const rSteps = new Set(reading.rSpans.map((s) => s.step));
const marks = lines.filter((l) => l.kind === 'mark');
const steps = [];
for (const m of marks) { let s = steps.find((x) => x.step === m.step); if (!s) { s = { step: m.step, types: new Set(), first: m.n, phases: [] }; steps.push(s); } s.types.add(m.type); s.phases.push(m.phase); }
steps.sort((a, b) => a.first - b.first);
let origin = null; let fault = 0;
const vs = lines.filter((l) => l.kind === 'view-state');
console.log('step | type by mark | phases | view-state lines | origin change | R-span in the reading');
steps.forEach((s, i) => {
  const end = i + 1 < steps.length ? steps[i + 1].first : Infinity;
  const before = vs.filter((v) => v.n < s.first);
  const o0 = before.length ? before[before.length - 1] : null;
  const mine = vs.filter((v) => v.n >= s.first && v.n < end);
  let changed = false; let prev = o0;
  for (const v of mine) { if (prev && (v.originX !== prev.originX || v.originY !== prev.originY)) changed = true; prev = v; }
  if (!o0 && mine.length) changed = 'first origin';
  const r = rSteps.has(s.step);
  if (changed === true && !r) fault++;
  console.log([s.step, [...s.types].join('+'), s.phases.join(','), mine.length, changed === true ? 'yes' : (changed || 'no'), r ? 'yes' : 'no'].join(' | '));
});
console.log('steps ' + steps.length + '; steps with an origin change and no R-span: ' + fault);
console.log(fault ? 'STOP: a step shows an origin change and has no R-span' : 'EVERY STEP WITHOUT AN R-SPAN SHOWS NO ORIGIN CHANGE');
```

## Its output, whole

```text
step | type by mark | phases | view-state lines | origin change | R-span in the reading
1 | open | start | 1 | first origin | yes
2 | seam | start | 1 | yes | yes
3 | drag | start,up,settle | 41 | no | no
4 | seam | start | 1 | no | no
5 | drag | start,up,settle | 41 | no | no
6 | seam | start | 1 | no | no
7 | drag | start,up,settle | 41 | no | no
8 | seam | start | 1 | no | no
9 | drag | start,up,settle | 41 | no | no
10 | seam | start | 1 | no | no
11 | drag | start,up,settle | 41 | no | no
12 | drag | start,up,settle | 41 | no | no
13 | seam | start | 1 | no | no
14 | drag | start,up,settle | 13 | no | no
15 | seam | start | 1 | no | no
16 | drag | start,up,settle | 13 | no | no
17 | seam | start | 1 | no | no
18 | drag | start,up,settle | 41 | no | no
19 | seam | start | 1 | no | no
20 | drag | start,up,settle | 41 | no | no
21 | seam | start | 1 | no | no
22 | drag | start,up,settle | 41 | no | no
23 | seam | start | 1 | no | no
24 | drag | start,up,settle | 41 | no | no
25 | seam | start | 1 | no | no
26 | drag | start,up,settle | 41 | no | no
27 | drag | start,up,settle | 41 | no | no
28 | seam | start | 1 | no | no
29 | drag | start,up,settle | 13 | no | no
30 | seam | start | 1 | no | no
31 | drag | start,up,settle | 13 | no | no
steps 31; steps with an origin change and no R-span: 0
EVERY STEP WITHOUT AN R-SPAN SHOWS NO ORIGIN CHANGE
```
