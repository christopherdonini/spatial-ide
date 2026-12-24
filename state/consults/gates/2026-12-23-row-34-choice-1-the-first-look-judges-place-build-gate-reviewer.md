VERDICT: PASS WITH NOTES — row 34 choice 1 at a7fdebe7b; own bounds check FAIL (38 of 39 hold; the one that does not is the 455 row); ceilings over 1 (test file 475 of 455; sum 632 of 664); sights clear; a false complete in the model that main does not have 3616 (the one order printed is a fault of my model; by reading of the code 0); a cut in a known view unsaid 0; a fifth moment 1; R1 as predicted; R2 green; mutations 6 of 6 as named; suites 3 of 3 green; the two words of §9 said; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: `cut/the-first-look-judges-place @ a7fdebe7bbf67813456c35dfa24d33c9ce927970`, base 91cdaa202aa20b41a3713394054d83abff2cf905.

**Nothing blocks on the code.** Before the merge:
1. **The advisor's word on N1.** By its letter, §5's stop on an untrue string at a new moment is met.
2. **The closing amendment carries N1, N2 and N3.** I give the words.

Sentences about rulings and records are paraphrases unless in quotation marks or a fence.

# Check 1. Bounds

Script `D:/wt-data/c1-gate-1222/r/r-01-bounds.cjs` (sha256 e49eb933ce041851b270d3240e5d1b77ca299e6044e91d29f27a082636e372d9), run once, **exit code 1**. The single OVER line is the 455 row. The 700 stop is not reached. I did not edit or rerun it.

```js
// The form's bounds for row 34 choice 1, compared by script. Every line printed comes from its comparison.
const { spawnSync } = require('node:child_process');
const T = 'D:/wt/c1-repair-1222';
const BASE = '91cdaa202aa20b41a3713394054d83abff2cf905';
const HEAD = 'a7fdebe7bbf67813456c35dfa24d33c9ce927970';
const S = 'frontends/shell/src/';
const git = (...a) => { const r = spawnSync('git', ['-C', T, ...a], { encoding: 'utf8', maxBuffer: 1 << 28 }); return { rc: r.status, out: r.stdout }; };
let fails = 0; let n = 0;
const cmp = (what, got, want) => { n++; const g = JSON.stringify(got); const w = JSON.stringify(want); const ok = g === w; if (!ok) fails++; console.log(`${ok ? 'OK  ' : 'FAIL'} ${what}: got ${g}${ok ? '' : ' want ' + w}`); };
const atMost = (what, got, max) => { n++; const ok = got <= max; if (!ok) fails++; console.log(`${ok ? 'OK  ' : 'OVER'} ${what}: got ${got}, ceiling ${max}${ok ? '' : ', over by ' + (got - max)}`); };
cmp('HEAD of the checkout', git('rev-parse', 'HEAD').out.trim(), HEAD);
cmp('merge base of BASE and HEAD', git('merge-base', BASE, HEAD).out.trim(), BASE);
const TABLE = {
  [S + 'canvas/tileIngest.ts']: 40, [S + 'canvas/WorkingCanvas.tsx']: 42, [S + 'residency/candidateArmSession.ts']: 25,
  [S + 'canvas/extent.ts']: 12, [S + 'canvas/tileIngest.test.ts']: 90, [S + 'residency/candidateArmSession.firstLookPlace.test.tsx']: 455,
};
const rows = git('diff', '--numstat', `${BASE}...${HEAD}`).out.trim().split('\n').map((l) => { const [a, d, p] = l.split('\t'); return { p, a: +a, d: +d }; });
cmp('files in BASE...HEAD are the table\'s', rows.map((r) => r.p).sort(), Object.keys(TABLE).sort());
let sum = 0;
for (const r of rows) { sum += r.a + r.d; atMost(`${r.p} added ${r.a} removed ${r.d}`, r.a + r.d, TABLE[r.p] ?? 0); }
cmp('the table\'s sum', Object.values(TABLE).reduce((a, b) => a + b, 0), 664);
atMost('sum against the form\'s sum', sum, 664); atMost('sum against the stop', sum, 700);
// sight 1
for (const p of [S + 'residency/residencyStatus.ts', S + 'App.tsx', S + 'canvas/tileResidentSet.ts', S + 'streaming/tileViewportStreamManager.ts', 'KNOWN-LIMITATIONS.md']) {
  cmp(`exists at BASE: ${p}`, git('cat-file', '-e', `${BASE}:${p}`).rc, 0);
  cmp(`no changed line: ${p}`, git('diff', '--numstat', BASE, HEAD, '--', p).out, '');
}
// changed product lines
const PRODUCT = Object.keys(TABLE).filter((p) => !/\.test\./.test(p));
const strip = (l) => (/^\s*(\/\/|\/\*|\*)/.test(l) ? '' : l.replace(/\s\/\/ .*$/, ''));
const lits = []; const code = [];
for (const p of PRODUCT) for (const l of git('diff', '-U0', BASE, HEAD, '--', p).out.split('\n')) {
  if (!/^[+-]/.test(l) || /^(\+\+\+|---) /.test(l)) continue;
  const c = strip(l.slice(1)); if (!c.trim()) continue; code.push(c);
  for (const m of c.matchAll(/"([^"\\]|\\.)*"|'([^'\\]|\\.)*'|`[^`]*`/g)) lits.push(m[0].slice(1, -1));
}
const INTERNAL = ['none', 'reported', 'replaced', '../canvas/extent', './extent', './viewportBbox'];
console.log('literals on changed product lines: ' + JSON.stringify([...new Set(lits)].sort()));
cmp('literals on changed product lines outside the ref values and import paths', [...new Set(lits)].filter((x) => !INTERNAL.includes(x)), []);
cmp('changed product lines naming a status emitter or text', code.filter((c) => /onResidencyStatusChange|residencyStatusText|emitResidencyStatus|_TEXT\b/.test(c)), []);
// sight 6
for (const m of ['cb949856091a0d3374d894c5a0d9bda27dc46135', 'cf85993b26586b15e91ab1a8b8c4c597e649f537', 'e9d80ef0580261bbd34d91743aa4e7101c7869ca']) cmp(`ancestor of BASE: ${m.slice(0, 9)}`, git('merge-base', '--is-ancestor', m, BASE).rc, 0);
// sight 7
const tests = git('diff', '--name-status', BASE, HEAD).out.trim().split('\n').filter((l) => /\.test\.|\/e2e\/|testUtils/.test(l));
console.log('test paths in the diff: ' + JSON.stringify(tests));
cmp('lines removed from an existing test file', rows.filter((r) => /\.test\./.test(r.p)).map((r) => r.d), [0, 0]);
const titles = (t) => [...t.matchAll(/^\s*(?:it|test)(?:\.\w+)*\(\s*(["'`])((?:\\.|(?!\1).)*)\1/gm)].map((m) => m[2]);
const f = S + 'canvas/tileIngest.test.ts';
const tb = titles(git('show', `${BASE}:${f}`).out); const th = titles(git('show', `${HEAD}:${f}`).out);
cmp('BASE titles missing at HEAD in tileIngest.test.ts', tb.filter((t) => !th.includes(t)), []);
cmp('titles added in tileIngest.test.ts', th.length - tb.length, 4);
const NT = git('show', `${HEAD}:${S}residency/candidateArmSession.firstLookPlace.test.tsx`).out;
cmp('tests in the new session file', titles(NT).length, 10);
const addedTest = git('diff', '-U0', BASE, HEAD, '--', f, S + 'residency/candidateArmSession.firstLookPlace.test.tsx').out.split('\n').filter((l) => /^\+/.test(l));
cmp('skip, todo, fails or only added', addedTest.filter((l) => /\b(it|test|describe)\.(skip|todo|fails|only|skipIf|runIf)|\bctx\.skip/.test(l)), []);
// sight 9
const ntCode = NT.split('\n').map(strip).join('\n');
cmp('direct uses of ingestTileBatch or TileResidentSet in the new session test', (ntCode.match(/\b(ingestTileBatch|TileResidentSet)\b/g) ?? []), []);
const mocks = (t) => [...t.matchAll(/vi\.(?:mock|doMock)\(\s*"([^"]+)"/g)].map((m) => m[1]).sort();
const RI = git('show', `${BASE}:${S}residency/candidateArmSession.realIngest.test.tsx`).out;
cmp('mocks of the new session test are those of realIngest', mocks(NT), mocks(RI));
cmp('the cap in the new session test', (NT.match(/MAX_RESIDENT_VERTICES: (\d+)/) ?? [])[1], '7');
console.log('spies in the new session test: ' + JSON.stringify(ntCode.match(/vi\.spyOn\([^)]*\)[^;\n]*/g)));
// bboxesIntersect
const body = (t) => { const i = t.indexOf('function bboxesIntersect('); if (i < 0) return null; const e = t.indexOf('\n}', i); return t.slice(i, e + 2); };
const was = body(git('show', `${BASE}:${S}residency/candidateArmSession.ts`).out); const now = body(git('show', `${HEAD}:${S}canvas/extent.ts`).out);
cmp('bboxesIntersect found at BASE and at HEAD', [was !== null, now !== null], [true, true]);
cmp('bboxesIntersect text equal', now === was, true); console.log(now);
cmp('definitions of bboxesIntersect left at HEAD under src', git('grep', '-l', 'function bboxesIntersect(', HEAD, '--', S).out.trim().split('\n'), [`${HEAD}:${S}canvas/extent.ts`]);
cmp('porcelain', git('status', '--porcelain').out, '');
console.log(`comparisons ${n}, not held ${fails}: ${fails === 0 ? 'OK' : 'NOT ALL HELD'}`);
process.exitCode = fails === 0 ? 0 : 1;
```

Output (`r-01-bounds.txt`):

```
OK   HEAD of the checkout: got "a7fdebe7bbf67813456c35dfa24d33c9ce927970"
OK   merge base of BASE and HEAD: got "91cdaa202aa20b41a3713394054d83abff2cf905"
OK   files in BASE...HEAD are the table's: got ["frontends/shell/src/canvas/WorkingCanvas.tsx","frontends/shell/src/canvas/extent.ts","frontends/shell/src/canvas/tileIngest.test.ts","frontends/shell/src/canvas/tileIngest.ts","frontends/shell/src/residency/candidateArmSession.firstLookPlace.test.tsx","frontends/shell/src/residency/candidateArmSession.ts"]
OK   frontends/shell/src/canvas/WorkingCanvas.tsx added 20 removed 5: got 25, ceiling 42
OK   frontends/shell/src/canvas/extent.ts added 5 removed 0: got 5, ceiling 12
OK   frontends/shell/src/canvas/tileIngest.test.ts added 90 removed 0: got 90, ceiling 90
OK   frontends/shell/src/canvas/tileIngest.ts added 20 removed 0: got 20, ceiling 40
OVER frontends/shell/src/residency/candidateArmSession.firstLookPlace.test.tsx added 475 removed 0: got 475, ceiling 455, over by 20
OK   frontends/shell/src/residency/candidateArmSession.ts added 5 removed 12: got 17, ceiling 25
OK   the table's sum: got 664
OK   sum against the form's sum: got 632, ceiling 664
OK   sum against the stop: got 632, ceiling 700
OK   exists at BASE: frontends/shell/src/residency/residencyStatus.ts: got 0
OK   no changed line: frontends/shell/src/residency/residencyStatus.ts: got ""
OK   exists at BASE: frontends/shell/src/App.tsx: got 0
OK   no changed line: frontends/shell/src/App.tsx: got ""
OK   exists at BASE: frontends/shell/src/canvas/tileResidentSet.ts: got 0
OK   no changed line: frontends/shell/src/canvas/tileResidentSet.ts: got ""
OK   exists at BASE: frontends/shell/src/streaming/tileViewportStreamManager.ts: got 0
OK   no changed line: frontends/shell/src/streaming/tileViewportStreamManager.ts: got ""
OK   exists at BASE: KNOWN-LIMITATIONS.md: got 0
OK   no changed line: KNOWN-LIMITATIONS.md: got ""
literals on changed product lines: ["../canvas/extent","./extent","none","replaced","reported"]
OK   literals on changed product lines outside the ref values and import paths: got []
OK   changed product lines naming a status emitter or text: got []
OK   ancestor of BASE: cb9498560: got 0
OK   ancestor of BASE: cf85993b2: got 0
OK   ancestor of BASE: e9d80ef05: got 0
test paths in the diff: ["M\tfrontends/shell/src/canvas/tileIngest.test.ts","A\tfrontends/shell/src/residency/candidateArmSession.firstLookPlace.test.tsx"]
OK   lines removed from an existing test file: got [0,0]
OK   BASE titles missing at HEAD in tileIngest.test.ts: got []
OK   titles added in tileIngest.test.ts: got 4
OK   tests in the new session file: got 10
OK   skip, todo, fails or only added: got []
OK   direct uses of ingestTileBatch or TileResidentSet in the new session test: got []
OK   mocks of the new session test are those of realIngest: got ["../canvas/limits","../diagnostics/log","../instrument/residencyInstrument","../skp/client","../streaming/adapterWs","../streaming/dataPlaneClient","@deck.gl/core"]
OK   the cap in the new session test: got "7"
spies in the new session test: ["vi.spyOn(session.manager, \"onCameraChange\")"]
OK   bboxesIntersect found at BASE and at HEAD: got [true,true]
OK   bboxesIntersect text equal: got true
function bboxesIntersect(a: AuthoritativeBbox, b: AuthoritativeBbox): boolean {
  return a.xmin <= b.xmax && a.xmax >= b.xmin && a.ymin <= b.ymax && a.ymax >= b.ymin;
}
OK   definitions of bboxesIntersect left at HEAD under src: got ["a7fdebe7bbf67813456c35dfa24d33c9ce927970:frontends/shell/src/canvas/extent.ts"]
OK   porcelain: got ""
comparisons 39, not held 1: NOT ALL HELD
```

# Check 2. The change against the form

- **§2.1: held.** The function body is equal by script. Its doc comment was reworded; the form asks for the function only.
- **§2.2: held.**
  - `viewBox` has one call site in `ingestTileBatch`, behind `trimmed`. So it is called at most once, and only when a trim cut a row.
  - Judging comes after the trim and before `addBatch`, by each row's own extent.
  - Rows the map holds, and rows with no geometry, do not count.
  - `overBudget`, `trimmed`, the partial mark, the order of admission and the cap are untouched.
- **§2.3: held.** The writers of `viewReplacedRef` are the three the form names:

| Writer | Effect |
|---|---|
| `clearAllTiles` | "none" |
| `reportViewport` | "reported" |
| the auto-fit in `pushTileBatch` | "reported" becomes "replaced"; the other two stay |

  - `resetFitForNewGeneration` and `applyView` do not touch it.
  - `viewBox` answers null with no camera, with no size, before the fit, and after a fit that replaced a reported view. That is C4.
- **§2.4: held.** Only the condition of the block changed. A tile gets no `viewBox`, so its field is always false.
- **Sights 3, 4, 5, 8, 10, 11: clear.**
  - 3: tiles are never judged by place (M6 proves it).
  - 4: unknown is never read as outside (M5, M7, M10).
  - 5: as §2.2 above.
  - 8: `viewBox` is passed by `pushTileBatch`; both `cutOnlyOutsideView` fields are read in the product.
  - 10: nothing of choice 2, item 90 or `release/v0.2`.
  - 11: no performance claim in the diff. The "OBSERVED AT" comments rest on real mutation runs, not on `verify-mutation`.
- **Seam.** I read ingest, canvas and session on both sides. S1 starts from the real shape.
- **Caller rule.** The session's `export { bboxesIntersect }` has only a test caller. It was exported there before, and §2.4 orders it kept. Not a finding.

# Check 3. My model

Script `D:/wt-data/c1-gate-1222/r/r-11-model.cjs`, written once and run once. The tool moved it to the background after 180 s; I waited for its notice. Its last line printed.

**What it shows**
- It reproduces the failing sets of the form's ten session scenes for main, head and five mutations: 0 differences.
- A look's cut in a known view that goes unsaid: **0**.
- Over budget at rest with no cut row missing from the view: main 75204271 orders, head 47062413. By reading, what remains comes from tile cuts (choice 2), from the unknown view, and from N1.
- It sees wrong guards. M2, M5 and M10 each give new false completes, where the head gives 0 at up to two camera changes.
- M7 gives none at that depth. S6 is what catches it.

**The 3616 false completes**
- The one order printed is a fault of my model. The model keeps a tile "whole" after it was let go.
- The code does not. `TileResidentSet.isTileComplete` asks `this.tiles.has(tileKey)`, and `isTileWhole` and the manager's residency accessor both go through it. In that order tile b is asked for again, and the complete sentence cannot come before it answers.
- The fault inflates main's and the head's false completes alike. I did not trace the other 3615.
- I did not write a corrected model: a failed check of mine is not run again. If you want a clean count, that is a new run and your word.

**Why the code has none, by reading**
1. The new rule keeps the flag down only while the view is known.
2. If no plan has run yet, the next plan sets the flag again, as on main (F3).
3. If a plan has run and the view is known, the last camera write was reported, and `lastQueriedRef` is not null.
   - The last fit left the ref at "none" or came before that report. No fit can follow, since `hasAutoFitRef` is true.
   - The second reset comes before the look's first batch.
4. From there, every pan and every growth past the asked area is reported and planned.
5. Complete then needs every tile of that plan on the map and whole. So no row those tiles return is missing.

**What the model leaves out:** Cancel; a stream that fails part way; a map with no size; streams in several batches; the queue limits; rows of item 90; strokes; the second dimension. Clear is taken as the same as Apply. "One growth per order" is judged on the path but not kept in the memo key, so the order counts are approximate.

**The nine facts at HEAD**
- **F1** holds: `ingestTileBatch`.
- **F2** held at the base. At HEAD the piece changes it as §2.4 says: `ingestAndMaybeEstablishFrame` skips the block only when `cutOnlyOutsideView` is true.
- **F3** holds: `handleViewportChange`, `applyTileViewportContext`.
- **F4** holds in Amendment 3's words: the look's `onTerminal`.
- **F5** holds: `pushTileBatch`.
- **F6** holds: `resetFitForNewGeneration`.
- **F7** holds: `shownViewportBbox`, now through `shownViewport`.
- **F8** holds: `isFillComplete`, `currentSettledState`.
- **F9** holds in Amendment 3's words: `reissueUnrestricted`, `applyFilter`, `endCandidateSession`.

**The second half of the guard does what Amendment 3 says.** Without it (M10), the model's shortest new false complete is an Apply, a pan, a fit by a tile's batch, the fitted view's plan, a cut outside, then a growth of the window. No tile is let go in that order, so the fault above does not touch it.

```js
// A 1-D model of the canvas (WorkingCanvas.tsx, tileIngest.ts, tileResidentSet.ts) and of the candidate session as read at a7fdebe7b.
// Two machines take the same events: "main" raises the flag at every over-budget ingest; the other uses the guard under test.
const ROW = { 1: [0, 1], 2: [10, 11], 3: [0.2, 0.8], 4: [11, 12] };          // each row costs 1; the cap is per scene
const TILE = { a: [-1, 5], b: [5, 13] };
const V = { A: [-0.3, 1.3], A2: [-0.2, 1.4], B: [9.7, 11.3], B2: [10.2, 10.8], C: [3, 4], W: [-1, 13] };
const meets = (p, q) => p[0] <= q[1] && p[1] >= q[0];
const uni = (p, q) => (p ? (q ? [Math.min(p[0], q[0]), Math.max(p[1], q[1])] : p) : q);
const inside = (p, q) => p[0] >= q[0] && p[1] <= q[1];
const ext = (ids) => ids.reduce((e, i) => uni(e, ROW[i]), null);
const keysOf = (box) => Object.keys(TILE).filter((k) => meets(TILE[k], box));
const GUARDS = { main: 'M1', head: 'head', M2: 'M2', M5: 'M5', M6: 'M6', M7: 'M7', M10: 'M10', stuck: 'stuck', noclear: 'noclear' };
function start(sc, guard) {
  return { g: guard, cam: sc.cam ?? null, fit: !!sc.fit, ref: guard === 'noclear' && sc.panned ? 'reported' : 'none', lastQ: null, frame: !!sc.frame, anchor: null, look: 'run', i: 0, lookExt: null,
    res: {}, own: {}, cut: [], track: [], cover: [], pv: null, planned: false, pend: null, flag: false, failed: false, lookFail: false, standing: false, say: null, unsaid: 0, rows: 0 };
}
const total = (s) => Object.keys(s.own).length;
const has = (s, r) => s.own[r] !== undefined;
const prot = (s, k) => (k === 'L' ? !!(s.pv && s.lookExt && meets(s.lookExt, s.pv)) : s.cover.includes(k));
function drop(s, k) {
  const t = s.res[k]; if (!t) return; delete s.res[k];
  for (const r of t.rows) { delete s.own[r]; for (const o of Object.keys(s.res)) if (s.res[o] && s.res[o].dup.includes(r)) { if (prot(s, o)) { if (!s.res[o].lost.includes(r)) s.res[o].lost.push(r); } else drop(s, o); } }
}
const whole = (s, k) => { const t = s.res[k]; return s.ended?.includes(k) && (!t || (!t.cutShort && t.lost.every((r) => has(s, r)))); };
const known = (s) => s.cam !== null && s.fit && s.ref !== 'replaced';
function viewFor(s, k) {                                                      // what viewBox answers; undefined when it is not passed
  if (k !== 'L' && s.g !== 'M6') return undefined;
  if (s.g === 'M7') return s.ref !== 'replaced' ? s.cam : null;
  return s.fit && s.ref !== 'replaced' ? s.cam : null;
}
function ingest(s, sc, k, ids) {
  let admit = ids.length; const fresh = (n) => ids.slice(0, n).filter((r) => !has(s, r)).length; let over = false;
  if (total(s) + fresh(ids.length) > sc.cap) {
    if (s.frame) for (const o of Object.keys(s.res).filter((o) => o !== k && !prot(s, o)).sort().reverse()) { if (total(s) + fresh(ids.length) <= sc.cap) break; drop(s, o); }
    over = total(s) + fresh(ids.length) > sc.cap || !s.frame;
    if (over) { let room = Math.max(0, sc.cap - total(s)); admit = 0; for (const r of ids) { if (!has(s, r)) { if (room === 0) break; room--; } admit++; } }
  }
  const trimmed = over && admit < ids.length; const cutIds = ids.slice(admit).filter((r) => !has(s, r));
  const vb = viewFor(s, k); let outside = false;
  if (s.g === 'M2') outside = trimmed;
  else if (s.g === 'M5') outside = trimmed && vb !== undefined && !(vb && cutIds.some((r) => meets(ROW[r], vb)));
  else if (s.g !== 'M1') outside = trimmed && !!vb && !cutIds.some((r) => meets(ROW[r], vb));
  const t = (s.res[k] ??= { rows: [], dup: [], lost: [], cutShort: false });
  for (const r of ids.slice(0, admit)) if (has(s, r)) { if (s.own[r] !== k && !t.dup.includes(r)) t.dup.push(r); } else { s.own[r] = k; t.rows.push(r); }
  if (trimmed) t.cutShort = true;
  for (const r of cutIds) if (!s.cut.includes(r)) s.cut.push(r);
  s.anchor = uni(s.anchor, ext(ids));
  if (k === 'L') { s.rows += ids.length; if (admit) s.lookExt = uni(s.lookExt, ext(ids.slice(0, admit))); }
  const judged = { inKnown: k === 'L' && known(s) && cutIds.some((r) => meets(ROW[r], s.cam)), outKnown: trimmed && known(s) && !cutIds.some((r) => meets(ROW[r], s.cam)) };
  let fitted = false;
  if (!s.fit && s.anchor) {
    s.fit = true; if (s.ref === 'reported' && s.g !== 'M10') s.ref = 'replaced';
    const w = (s.anchor[1] - s.anchor[0]) / 3; s.cam = [s.anchor[0] - w, s.anchor[1] + w]; s.lastQ = null; fitted = true;
  }
  if (over && !outside) { s.flag = true; if (k !== 'L') { s.track = s.track.filter((x) => x !== k); s.res[k].cutShort = true; s.selfCut = true; } }
  if (fitted && (s.planned || s.pend)) s.pend = s.cam;
  emit(s);
  if (judged.inKnown && s.say !== 'over') s.unsaid++;
  s.lastOut = judged.outKnown && k === 'L' ? 1 : 0;
  return s;
}
function emit(s) {
  if (s.flag) { s.say = 'over'; s.standing = false; return; }
  const settled = s.planned && !s.pend && s.track.length === 0 && s.look !== 'run';
  if (!settled) { if (s.standing) { s.standing = false; s.say = null; } return; }
  s.standing = true; s.say = s.failed ? 'failed' : s.cover.every((k) => whole(s, k)) ? 'complete' : 'partial';
}
function planOnce(s, sc, box) {
  s.cover = keysOf(box); s.pv = box;
  for (const k of [...s.track]) if (!s.cover.includes(k)) { s.track = s.track.filter((x) => x !== k); drop(s, k); }
  for (const k of s.cover) if (!s.track.includes(k) && !whole(s, k) && !(s.flag && total(s) >= 0.9 * sc.cap)) { s.track.push(k); s.track.sort(); }
}
function plan(s, sc, box) {
  s.pend = null; if (!s.frame) return; const under = s.flag; planOnce(s, sc, box);
  s.planned = true; s.failed = false; if (s.lookFail) { s.lookFail = false; s.say = null; }
  const fits = !s.cover.some((k) => s.res[k]?.cutShort); s.flag = !fits;
  if (under && fits) { planOnce(s, sc, box); if (s.track.length) s.say = null; }
  emit(s);
}
const report = (s, box) => { s.cam = box; s.lastQ = box; s.pend = box; if (!(s.g === 'stuck' && s.ref === 'replaced')) s.ref = 'reported'; };
const EV = {
  pan: (s, sc, v) => report(s, V[v]),
  grow: (s) => { const box = [s.cam[0] - 1, s.cam[1] + 10]; if (s.lastQ && !inside(box, s.lastQ)) report(s, box); else s.cam = box; },
  wait: (s, sc) => { if (s.pend) plan(s, sc, s.pend); },
  reset: (s) => { s.fit = false; s.lastQ = null; s.ref2 = 1; },
  look: (s, sc) => ingest(s, sc, 'L', sc.look[s.i++]),
  end: (s, sc) => { s.look = 'done'; if (s.anchor) s.frame = true; if (s.planned) emit(s); else if (!s.pend && s.cam && s.frame) plan(s, sc, s.cam); },
  fail: (s) => { s.look = 'done'; if (s.anchor) s.frame = true; s.failed = true; if (s.planned) emit(s); else { s.say = 'failed'; s.lookFail = true; } },
  ans: (s, sc, k) => {
    if (!s.track.includes(k)) return;
    if (sc.refused) { s.track = s.track.filter((x) => x !== k); emit(s); return; }
    if (s.res[k]) { s.res[k].cutShort = false; } s.selfCut = false; const ids = sc.data.filter((r) => meets(ROW[r], TILE[k]));
    if (ids.length) ingest(s, sc, k, ids); if (s.selfCut) return;
    s.track = s.track.filter((x) => x !== k); s.ended = [...new Set([...(s.ended ?? []), k])].sort(); if (s.res[k]) s.res[k].cutShort = false; emit(s);
  },
};
const missing = (s, sc) => sc.data.filter((r) => meets(ROW[r], s.cam ?? [1, 0]) && !has(s, r));
const untrue = (s, sc) => { if (s.say === null) return false; const m = missing(s, sc); return s.say === 'over' ? !m.some((r) => s.cut.includes(r)) : s.say === 'complete' ? m.length > 0 : m.length === 0; };
const resting = (s) => s.look !== 'run' && !s.pend && s.track.length === 0;
const clone = (s) => JSON.parse(JSON.stringify(s));
// ---- the ten session scenes of the form, main and head, and the mutations of the canvas and the ingest
const run = (sc, g, evs) => { const s = start(sc, g); const says = []; for (const e of evs) { const [n, a] = e.split(':'); EV[n](s, sc, a); says.push(s.say); } return { s, says, over: says.includes('over'), last: s.say }; };
const T = ['ans:a', 'ans:b'];
const D12 = { data: [1, 2], cap: 1 };
const S = {
  S1: [{ ...D12, look: [[1], [1, 2]] }, ['look', 'look', 'end', ...T], (r) => !r.over && r.last === 'complete'],
  S2: [{ ...D12, look: [[1], [1, 2]] }, ['look', 'look', 'end', ...T, 'pan:B', 'wait', ...T], (r) => !r.over && r.last === 'complete' && has(r.s, 2)],
  S3: [{ data: [1, 2, 4], cap: 1, look: [[1], [1, 2]] }, ['look', 'look', 'end', ...T, 'pan:B', 'wait', ...T], (r) => r.last === 'over'],
  S4: [{ ...D12, refused: true, look: [[1], [1, 2]] }, ['look', 'look', 'end', ...T, 'pan:B', 'wait', ...T], (r) => !r.over && r.last === 'partial' && !has(r.s, 2)],
  S5: [{ data: [1, 2, 4], cap: 1, look: [[1]] }, ['look', 'end', ...T, 'pan:B2', 'wait', ...T], (r) => r.over],
  S6: [{ ...D12, frame: true, cam: V.A, look: [[1, 2]] }, ['look'], (r) => r.last === 'over'],
  S7: [{ ...D12, frame: true, cam: V.A, fit: true, look: [[1], [1, 2]] }, ['look', 'pan:A2', 'wait', ...T, 'look', 'end'], (r) => !r.over && r.last === 'complete'],
  S8: [{ ...D12, frame: true, cam: V.A, fit: true, look: [[1], [1, 2]] }, ['look', 'pan:A2', 'wait', ...T, 'look', 'fail'], (r) => !r.over && r.last === 'failed'],
  S9: [{ ...D12, frame: true, cam: V.A, look: [[1], [1, 2]] }, ['pan:A2', 'reset', 'wait', ...T, 'look', 'look'], (r) => r.last === 'over'],
  S10: [{ data: [1, 3], cap: 1, look: [[1], [1, 3]] }, ['look', 'look'], (r) => r.last === 'over'],
};
const WANT = { main: 'S1 S2 S4 S7 S8', head: '', M2: 'S3 S5 S6 S9 S10', M5: 'S6 S9', M6: 'S5', M7: 'S6', M10: 'S9' };
let bad = 0;
console.log('A. the form\'s ten session scenes in the model, against the failing sets of sections 4.3 and 4.5');
for (const g of Object.keys(WANT)) { const got = Object.keys(S).filter((k) => !S[k][2](run(S[k][0], GUARDS[g], S[k][1]))).join(' '); const ok = got === WANT[g]; if (!ok) bad++; console.log(`  ${g}: fails ${got || 'none'}; the form says ${WANT[g] || 'none'}; equal ${ok}`); }
// ---- all orders
const STARTS = { 'first open': {}, 'first open, saved view': { cam: V.A, fit: true }, 'Apply or Clear': { frame: true, cam: V.A, apply: true, panned: true }, 'Apply or Clear, camera on row 2': { frame: true, cam: V.B, apply: true, panned: true },
  'refill, camera kept': { frame: true, cam: V.A, fit: true }, 'refill, camera kept on row 2': { frame: true, cam: V.B, fit: true } };
const DATA = [];
for (const cap of [1, 2]) for (const [data, look] of [[[1, 2], [[1], [1, 2]]], [[1, 2], [[1, 2]]], [[1, 2], [[2], [1]]], [[1, 2, 3], [[1], [1, 2]]], [[1, 2, 3], [[1], [2], [3]]], [[1, 2, 3], [[1], [3], [2]]], [[1, 2, 4], [[1], [2, 4]]]]) for (const refused of [false, true]) DATA.push({ cap, data, look, refused });
const VIEWS = ['A2', 'B', 'C', 'W'];
function explore(sc, g, maxCam) {
  const memo = new Map(); const st = { states: 0, moments: {}, samples: {}, silences: {}, unsaid: 0, unsaidSample: null };
  const add = (o, k, trail) => { st[o][k] = (st[o][k] ?? 0) + 1; st.samples[k] ??= trail; };
  const walk = (m, h, cam, trail) => {
    const key = JSON.stringify([m, h, cam]); const hit = memo.get(key); if (hit) return hit;
    st.states++; const r = { orders: 0, fcNew: 0, fcMain: 0, fcHead: 0, quietNew: 0, foMain: 0, foHead: 0 };
    memo.set(key, r);
    if (h.unsaid) { st.unsaid++; st.unsaidSample ??= trail; }
    if (untrue(h, sc) && h.say !== m.say && !(m.say === null && h.say === null)) {
      const cls = h.say === 'over' ? 'over, where main does not say it' : h.say === 'complete' && h.pend ? '(ii) complete, until the waiting plan runs' : h.say === 'complete' ? 'complete, no plan waiting' : h.say === 'failed' ? '(iii) failed, nothing missing in view' : '(iv) partial, nothing missing in view';
      add('moments', cls, trail);
    }
    if (h.say === null && m.say === 'over' && !untrue(m, sc)) add('silences', !h.frame ? '(i) no frame, look running' : h.pend ? 'frame, a camera change waits' : h.track.length ? 'frame, tiles on their way' : 'frame, look running, nothing waits', trail);
    if (resting(m) && resting(h)) {
      r.orders++; const mc = m.say === 'complete' && untrue(m, sc), hc = h.say === 'complete' && untrue(h, sc);
      if (mc) r.fcMain++; if (hc) r.fcHead++; if (hc && !mc) { r.fcNew++; st.samples.FALSE_COMPLETE ??= trail; }
      if (h.say === null && missing(h, sc).length && m.say !== null) { r.quietNew++; st.samples.QUIET ??= trail; }
      if (m.say === 'over' && untrue(m, sc)) r.foMain++; if (h.say === 'over' && untrue(h, sc)) r.foHead++;
    }
    const ev = [];
    if (cam < maxCam) { for (const v of VIEWS) ev.push('pan:' + v); if (m.cam && !trail.includes('grow')) ev.push('grow'); }
    if (m.pend || h.pend) ev.push('wait');
    if (sc.apply && m.i === 0 && m.look === 'run' && !m.ref2) ev.push('reset');
    if (m.look === 'run' && m.i < sc.look.length && (!sc.apply || m.ref2)) ev.push('look');
    if (m.look === 'run' && m.i === sc.look.length) ev.push('end');
    if (m.look === 'run' && m.i > 0) ev.push('fail');
    for (const k of new Set([...m.track, ...h.track])) ev.push('ans:' + k);
    for (const e of ev) {
      const [n, a] = e.split(':'); const m2 = clone(m), h2 = clone(h);
      EV[n](m2, sc, a); EV[n](h2, sc, a);
      const c = walk(m2, h2, cam + (n === 'pan' || n === 'grow' ? 1 : 0), [...trail, e]);
      for (const k of Object.keys(r)) r[k] += c[k];
    }
    return r;
  };
  const r = walk(start(sc, 'M1'), start(sc, GUARDS[g]), 0, []); return { r, st };
}
const sumUp = (g, maxCam, detail) => {
  const all = { orders: 0, fcNew: 0, fcMain: 0, fcHead: 0, quietNew: 0, foMain: 0, foHead: 0 }; const mom = {}, sil = {}, sam = {}; let states = 0, unsaid = 0;
  for (const [name, st0] of Object.entries(STARTS)) {
    const one = { ...all }; for (const k of Object.keys(one)) one[k] = 0; let ss = 0;
    for (const d of DATA) { const sc = { ...st0, ...d }; const { r, st } = explore(sc, g, maxCam); ss += st.states; unsaid += st.unsaid;
      for (const k of Object.keys(r)) { one[k] += r[k]; all[k] += r[k]; }
      for (const [k, n] of Object.entries(st.moments)) mom[k] = (mom[k] ?? 0) + n; for (const [k, n] of Object.entries(st.silences)) sil[k] = (sil[k] ?? 0) + n;
      for (const [k, t] of Object.entries(st.samples)) if (!sam[k] || t.length < sam[k].t.length) sam[k] = { t, d: `${name}; cap ${d.cap}, data ${d.data}, look ${JSON.stringify(d.look)}, tiles ${d.refused ? 'refused' : 'answer'}` }; }
    states += ss; if (detail) console.log(`  ${name}: states ${ss}; orders at rest ${one.orders}; false complete main ${one.fcMain}, head ${one.fcHead}, head and not main ${one.fcNew}; silent over a missing row where main speaks ${one.quietNew}; over budget at rest with no cut row missing from the view: main ${one.foMain}, head ${one.foHead}`);
  }
  return { all, mom, sil, sam, states, unsaid };
};
console.log('B. main and head in lockstep, every order of up to 3 camera changes (a pan to one of 4 views, or one growth of the window)');
const h = sumUp('head', 3, true);
console.log(`  in all: states ${h.states}; orders at rest ${h.all.orders}; false complete in head and not in main ${h.all.fcNew}; in main ${h.all.fcMain}, in head ${h.all.fcHead}`);
console.log(`  a look's cut in a known view after which the sentence is not the over-budget one: ${h.unsaid}`);
console.log(`  over budget at rest with no cut row missing from the view: main ${h.all.foMain}, head ${h.all.foHead}`);
console.log(`  silent at rest over a missing row where main speaks: ${h.all.quietNew}`);
console.log('  states where head shows an untrue sentence that main does not show there: ' + (JSON.stringify(h.mom, null, 1)));
console.log('  states where head is silent and main shows a true over-budget sentence: ' + (JSON.stringify(h.sil, null, 1)));
for (const [k, v] of Object.entries(h.sam)) console.log(`  shortest: ${k} :: ${v.d} :: ${v.t.join(' ')}`);
console.log('C. does the model see a fault? the same count for five wrong guards, up to 2 camera changes');
const base2 = sumUp('head', 2, false); console.log(`  head: new false complete ${base2.all.fcNew}, unsaid ${base2.unsaid}, false over budget at rest ${base2.all.foHead}`);
for (const g of ['M2', 'M5', 'M7', 'M10', 'stuck', 'noclear']) { const x = sumUp(g, 2, false); console.log(`  ${g}: new false complete ${x.all.fcNew}, unsaid ${x.unsaid}, false over budget at rest ${x.all.foHead}${x.sam.FALSE_COMPLETE ? '; shortest ' + x.sam.FALSE_COMPLETE.d + ' :: ' + x.sam.FALSE_COMPLETE.t.join(' ') : ''}`); }
console.log(`model rows that differ from the form's failing sets: ${bad}`);
```

Output (`r-11-model.txt`, sha256 1147c9f10ab4b9852cbdffcc5d5a135987f5d539bc53c395cf4417911aacff98):

```
A. the form's ten session scenes in the model, against the failing sets of sections 4.3 and 4.5
  main: fails S1 S2 S4 S7 S8; the form says S1 S2 S4 S7 S8; equal true
  head: fails none; the form says none; equal true
  M2: fails S3 S5 S6 S9 S10; the form says S3 S5 S6 S9 S10; equal true
  M5: fails S6 S9; the form says S6 S9; equal true
  M6: fails S5; the form says S5; equal true
  M7: fails S6; the form says S6; equal true
  M10: fails S9; the form says S9; equal true
B. main and head in lockstep, every order of up to 3 camera changes (a pan to one of 4 views, or one growth of the window)
  first open: states 44719; orders at rest 5776764; false complete main 10778, head 10778, head and not main 0; silent over a missing row where main speaks 0; over budget at rest with no cut row missing from the view: main 217689, head 217689
  first open, saved view: states 41117; orders at rest 6414844; false complete main 6338, head 6338, head and not main 0; silent over a missing row where main speaks 0; over budget at rest with no cut row missing from the view: main 258694, head 258694
  Apply or Clear: states 507516; orders at rest 479935699; false complete main 2508756, head 2510394, head and not main 1638; silent over a missing row where main speaks 0; over budget at rest with no cut row missing from the view: main 32521306, head 21125033
  Apply or Clear, camera on row 2: states 507516; orders at rest 479935699; false complete main 2508756, head 2510394, head and not main 1638; silent over a missing row where main speaks 0; over budget at rest with no cut row missing from the view: main 32521306, head 21125033
  refill, camera kept: states 233608; orders at rest 87321273; false complete main 205022, head 205192, head and not main 170; silent over a missing row where main speaks 0; over budget at rest with no cut row missing from the view: main 4843021, head 2168365
  refill, camera kept on row 2: states 230509; orders at rest 87245831; false complete main 207108, head 207278, head and not main 170; silent over a missing row where main speaks 0; over budget at rest with no cut row missing from the view: main 4842255, head 2167599
  in all: states 1564985; orders at rest 1146630110; false complete in head and not in main 3616; in main 5446758, in head 5450374
  a look's cut in a known view after which the sentence is not the over-budget one: 0
  over budget at rest with no cut row missing from the view: main 75204271, head 47062413
  silent at rest over a missing row where main speaks: 0
  states where head shows an untrue sentence that main does not show there: {
 "(iii) failed, nothing missing in view": 8700,
 "over, where main does not say it": 2160,
 "(ii) complete, until the waiting plan runs": 3912,
 "(iv) partial, nothing missing in view": 600,
 "complete, no plan waiting": 50
}
  states where head is silent and main shows a true over-budget sentence: {
 "(i) no frame, look running": 1106,
 "frame, a camera change waits": 36896,
 "frame, tiles on their way": 2958,
 "frame, look running, nothing waits": 994
}
  shortest: (i) no frame, look running :: first open, saved view; cap 1, data 1,2, look [[1,2]], tiles answer :: pan:A2 pan:A2 wait look pan:B
  shortest: frame, a camera change waits :: refill, camera kept; cap 1, data 1,2, look [[1,2]], tiles answer :: pan:A2 pan:A2 wait look pan:B
  shortest: (iii) failed, nothing missing in view :: refill, camera kept; cap 1, data 1,2, look [[1,2]], tiles answer :: pan:A2 pan:A2 pan:A2 wait look fail ans:a
  shortest: over, where main does not say it :: Apply or Clear; cap 1, data 1,2, look [[1],[1,2]], tiles answer :: pan:A2 pan:B wait reset ans:b look wait pan:C look wait
  shortest: (ii) complete, until the waiting plan runs :: refill, camera kept; cap 1, data 1,2, look [[1,2]], tiles answer :: pan:A2 pan:A2 wait look end ans:a pan:B
  shortest: frame, tiles on their way :: refill, camera kept; cap 1, data 1,2,3, look [[1],[2],[3]], tiles answer :: pan:A2 pan:A2 pan:B look look wait look
  shortest: frame, look running, nothing waits :: refill, camera kept; cap 1, data 1,2, look [[1,2]], tiles refused :: look grow
  shortest: (iv) partial, nothing missing in view :: refill, camera kept; cap 1, data 1,2, look [[1,2]], tiles refused :: pan:A2 pan:A2 pan:A2 wait look end ans:a
  shortest: complete, no plan waiting :: refill, camera kept; cap 1, data 1,2,3, look [[1],[2],[3]], tiles answer :: pan:B wait pan:A2 ans:b wait pan:B look look wait look end
  shortest: FALSE_COMPLETE :: refill, camera kept; cap 1, data 1,2,3, look [[1],[2],[3]], tiles answer :: pan:B wait pan:A2 ans:b wait pan:B look look wait look end
C. does the model see a fault? the same count for five wrong guards, up to 2 camera changes
  head: new false complete 0, unsaid 0, false over budget at rest 983685
  M2: new false complete 1413576, unsaid 107738, false over budget at rest 0; shortest first open; cap 1, data 1,2, look [[1,2]], tiles answer :: pan:A2 pan:A2 wait look end ans:a ans:b
  M5: new false complete 12318, unsaid 0, false over budget at rest 356543; shortest Apply or Clear; cap 1, data 1,2, look [[1,2]], tiles answer :: pan:A2 wait reset ans:a grow wait look end
  M7: new false complete 0, unsaid 0, false over budget at rest 983685
  M10: new false complete 4068, unsaid 0, false over budget at rest 356543; shortest Apply or Clear; cap 1, data 1,2, look [[1,2]], tiles answer :: pan:A2 wait reset ans:a wait look grow end
  stuck: new false complete 0, unsaid 0, false over budget at rest 1223265
  noclear: new false complete 0, unsaid 0, false over budget at rest 983685
model rows that differ from the form's failing sets: 0
```

# Check 4. The four moments, and a fifth

- **(i) to (iv) show as the form says,** by reading and in the model. One gap: (i) speaks of a first open only. The same silence comes on a refill or an Apply, for a move onto rows the look already cut, and there also for a window made larger before any move. Nothing untrue shows (N3).
- **A fifth moment: yes, one.** The untrue sentence is the over-budget one, standing longer than on main. An order, by reading the code:
  1. On a refill the user pans, and tiles are asked for.
  2. The look cuts a row in view. The sentence is raised, rightly.
  3. The tile brings the row. The flag stays up, as on main.
  4. A small pan plans with nothing to fetch. `handleViewportChange` takes the flag down but sends nothing, since no tile is tracked. The look still runs, so `emitResidencyStatus` sends nothing either. The sentence stands, as on main.
  5. The look cuts rows outside the view. Main raises the flag again. The head does not.
  6. The user pans to a view with tiles to fetch. On main the plan ran under the flag, so it clears the sentence. At the head it did not, so the sentence stands until the look has ended and the fill rests.
- The model reaches the same end by an Apply: "over, where main does not say it", 2160 states. No test covers it.

# Check 5. My runs

Each ran once, in its own shared hold, with the floor above in each hold note. No log is over 217 KB. After each restore, porcelain was empty and `diff --exit-code HEAD` gave 0.

| Run | Exit | Passed / failed | Failing set | As predicted |
|---|---|---|---|---|
| R2 | 0 | 44 / 0 | none | yes |
| R1 | 1 | 35 / 9 | U1 U2 U3 U4 S1 S2 S4 S7 S8 | yes |
| M1 | 1 | 39 / 5 | S1 S2 S4 S7 S8 | yes |
| M2 | 1 | 37 / 7 | U2 U3 S3 S5 S6 S9 S10 | yes |
| M5 | 1 | 41 / 3 | U3 S6 S9 | yes |
| M6 | 1 | 43 / 1 | S5 | yes |
| M7 | 1 | 43 / 1 | S6 | yes |
| M10 | 1 | 43 / 1 | S9 | yes |

**R1's soft assertions.** S1, S2 and S4 failed at the no-over-budget assertion only. S7 and S8 failed at both, the final sentence too. That is §4.3.

Changed lines:

```
M1  candidateArmSession.ts
-    if (outcome.overBudget && outcome.cutOnlyOutsideView !== true) {
+    if (outcome.overBudget) {
M2  tileIngest.ts
-    cutOnlyOutsideView,
+    cutOnlyOutsideView: trimmed,
M5  tileIngest.ts
-  if (view) {
+  if (trimmed && params.viewBox) {
-      if (extent && bboxesIntersect(extent, view)) {
+      if (extent && view !== null && bboxesIntersect(extent, view)) {
M6  WorkingCanvas.tsx
-          viewBox: tileKey === INITIAL_TILE_KEY ? () => (hasAutoFitRef.current && viewReplacedRef.current !== "replaced" ? shownViewport() : null) : undefined,
+          viewBox: true ? () => (hasAutoFitRef.current && viewReplacedRef.current !== "replaced" ? shownViewport() : null) : undefined,
M7  WorkingCanvas.tsx
-          viewBox: tileKey === INITIAL_TILE_KEY ? () => (hasAutoFitRef.current && viewReplacedRef.current !== "replaced" ? shownViewport() : null) : undefined,
+          viewBox: tileKey === INITIAL_TILE_KEY ? () => (viewReplacedRef.current !== "replaced" ? shownViewport() : null) : undefined,
M10 WorkingCanvas.tsx
-          if (viewReplacedRef.current === "reported") viewReplacedRef.current = "replaced";
+          void 0;
```

The comparison script, `r-03-cmp.cjs`, whole:

```js
// node r-03-cmp.cjs <run name> <log>: the failing set of one run against the form's prediction (sections 4.3 and 4.5).
const fs = require('node:fs');
const PRED = { R2: '', R1: 'U1 U2 U3 U4 S1 S2 S4 S7 S8', M1: 'S1 S2 S4 S7 S8', M2: 'U2 U3 S3 S5 S6 S9 S10', M3: 'U1 U4 S1 S2 S4 S7 S8', M4: 'U4',
  M5: 'U3 S6 S9', M6: 'S5', M7: 'S6', M8: 'S3 S5 S6 S9 S10', M9: 'S4', M10: 'S9' };
const [run, log] = process.argv.slice(2);
const t = fs.readFileSync(log, 'utf8').replace(/\x1b\[[0-9;]*m/g, '');
const L = t.split(/\r?\n/);
const pass = [], fail = [];
for (const l of L) { const m = l.match(/^\s*(✓|×|✗|↓)\s+(\S+\.test\.tsx?) > (.*?)(?:\s+\d+ms)?$/); if (!m) continue; const k = (m[3].match(/row 34, ([US]\d+):/) || [])[1] || m[3]; (m[1] === '✓' ? pass : fail).push(k); }
const ord = (a) => [...new Set(a)].sort((x, y) => (x[0] === y[0] ? (+x.slice(1) || 0) - (+y.slice(1) || 0) : x < y ? 1 : -1));
const want = ord(PRED[run].split(' ').filter(Boolean)), got = ord(fail);
console.log(`${run}: last line ${L.filter(Boolean).at(-1)}; passed ${pass.length}, failed ${fail.length}`);
console.log(`failed: ${got.join(' ') || 'none'}`); console.log(`predicted: ${want.join(' ') || 'none'}`);
console.log(`failing set equal to the prediction: ${JSON.stringify(got) === JSON.stringify(want)}`);
// each failure's assertion, once
const seen = new Set(); let cur = null;
for (let i = 0; i < L.length; i++) {
  const h = L[i].match(/^\s*FAIL\s+.*row 34, ([US]\d+):/); if (h) { cur = h[1]; continue; }
  if (!cur) continue;
  const e = L[i].match(/^\s*((?:Assertion|Type|Reference)?Error: .*)$/); if (e) { let at = ''; for (let j = i; j < Math.min(i + 45, L.length); j++) { const a = L[j].match(/❯ (src\/\S+\.test\.tsx?):(\d+):\d+/); if (a) { at = `${a[1].split('/').at(-1)} line ${a[2]}`; break; } }
    const s = `${cur}: ${e[1].slice(0, 260)} [${at}]`; if (!seen.has(s)) { seen.add(s); console.log('  ' + s); } }
}
```

# Check 6. The worker's logs

- **M1 to M10:** I read all ten logs with the same script. Each failing set equals §4.5. That includes M3 (U1 U4 S1 S2 S4 S7 S8), M4 (U4), M8 (S3 S5 S6 S9 S10) and M9 (S4), whose changed lines match §4.5's words. The per-mutation logs carry no exit line; I read their failing sets.
- **The recorded comments:** each "OBSERVED AT" text equals the assertion in the log it names. For M1, M2, M5, M6, M7 and M10 it also equals mine.
- **R0:** rc=0, "4 passed", one file. The log names no test. My R1 fills that: S5, S6, S9 and S10 pass by name on the base's product files. That R0 ran before any product line rests on file times only, since test and code came in one commit.
- **R1:** rc=1, the nine named. **R2:** rc=0, 75 passed in 5 files.
- **R4 (whole shell at the head):** rc=0, 1839 passed and 1 expected failure. **R5 (types):** rc=2 first, on 15 type errors in the new test only; then 0, and 0 at the head.
- **Departures:** none bears on the evidence. The first is N2.

# Check 7. The three suites

- Regression rc=0, every step PASS. Selection rc=0, 18 PASS, 0 FAIL. Open-fills-fit-view rc=0, 4/4 PASS.
- Status lines printed: the "not loaded" sentence after fifteen zoom-out steps (K7), and the complete sentence with 99 (FIND') and with 30443 features. None differs from what the form says stands there.
- None of the suites is claimed to reach a look that cuts rows.

# Check 8. What the user is told

**No word of a string changed. No code that builds a shown line changed.**

No sentence of `KNOWN-LIMITATIONS.md` is made untrue. Items 7 and 90 stay true.

# Check 9. Posture and the three rules

- **Posture (a)**, docs/09: changes nothing.
- **Posture (b)**, the data plane's admission of a consumer (ADR-019, ADR-020): changes nothing.
- **Posture (c)**, the page's calls, its commands and `capabilities/`: changes nothing. The number of tile queries can differ.
- **Posture (d)**: the change reaches no integration binary; it is TypeScript in `frontends/shell` only.
- **Three rules**: §2.8 holds at HEAD. No operation or button, no scrolling and no control is touched; the camera is read and never written by the new code.

# Findings

**Correctness**

**N1. A fifth moment (check 4). Does not block the code. Needs the advisor's word before the merge.**
- The sentence and its cause are on main today. The node `over-budget-sentence-stays-up-through-a-fill` already records it standing while a look runs after a plan took the flag down. This piece adds one way to it.
- §5's stop, by its letter, covers it. The advisor accepted four moments; this one was not before him. I recommend accepting it: closing it changes a plan's clearing rule, which belongs to that node.
- Evidence: `handleViewportChange` (the clear runs only when the plan ran under the flag), `emitResidencyStatus`, and the model's "over, where main does not say it".
- Words for the closing amendment, and for the node (not the human's wording):

```
- §2.5, a fifth moment: the over-budget sentence can stand longer than on main. A plan that takes the flag down and finds no tile to fetch, while the look still runs, leaves the sentence up; main does the same. On main a later cut of the look outside the view raises the flag again, and the next plan that has tiles to fetch then clears the sentence. With this piece that cut raises nothing, so the sentence stands until the look has ended and the fill is at rest, or until a later plan that runs under a raised flag and has tiles to fetch. It is one more way to the node `over-budget-sentence-stays-up-through-a-fill`.
```

Clause check: "leaves the sentence up" is the `trackedTileCount > 0` test with `emitResidencyStatus` returning unsettled. "raises nothing" is the new condition in `ingestAndMaybeEstablishFrame`. "then clears" and "under a raised flag" are `plannedUnderFlag && fits`. "ended and at rest" is `settledState`.

**Evidence:** none that blocks.

**Architecture:** none.

**Documentation, to be fixed before the merge (none blocks)**

**N2. The class 8 line is owed.** §10 on main at c902f17f has none. Words:

```
Class 8: budget overrun, §7 not edited. `frontends/shell/src/residency/candidateArmSession.firstLookPlace.test.tsx`: declared 455, final 475 by `git diff --numstat 91cdaa202aa20b41a3713394054d83abff2cf905 a7fdebe7bbf67813456c35dfa24d33c9ce927970`. Reason: the two comment lines §4.5 orders above each of its ten tests. The sum is 632 of 664.
```

**N3. Two gaps between the form and what was built.** Words for the closing amendment:

```
- §2.5 (i): the same silence comes on a reissue, where a tile frame exists. A move during the look onto rows it has already cut shows nothing until its plan has run and that view has come to rest, or a later cut raises the flag. A window made larger before any move is planned only when the look ends clean.
- §3, setup assertions: S5 asserts the setup §4.2 gives it, and not the one §3 names for S1 to S5.
```

Clause check: the first is `handleViewportChange` and `emitResidencyStatus`, with `viewportAfterResize` answering "none" while `lastQueriedRef` is null. The second is S5's five setup assertions.

**Suggestion, no action needed for this piece.** No test covers `clearAllTiles` setting the ref to "none", or a report turning "replaced" back to "reported". Broken, each could only warn too often. In the model neither gives a false complete, and the second raises the false over-budget count from 983685 to 1223265.

# Files read

- **Whole:** the form with its three amendments; ADV-2026-12-22-04, -07, -30 and -36; the reviewer's form gate; the §0.4 re-read; the worker's and tester's reports; ADR-028; the product diff; both commits' messages and file lists; `candidateArmSession.firstLookPlace.test.tsx`; `tileIngest.ts`; `extent.ts`.
- **In part:**
  - the architect's form gate (to its "Not read" list); the joined list (to pair J27); the narrow read (to the middle of its model)
  - `candidateArmSession.ts`, `WorkingCanvas.tsx`, `tileViewportStreamManager.ts`, `tileResidentSet.ts`, `residencyStatus.ts`, `App.tsx`
  - `tileIngest.test.ts` (the added part and the head of the old part); `candidateArmSession.realIngest.test.tsx` (its mocks)
  - `KNOWN-LIMITATIONS.md` (items 7 and 90, and lines found by search); `docs/PREREGISTRATION-TEMPLATE.md` (Round 25 additions); `governance/PLAN.yaml` (one node)
- **Logs:** those named in checks 5, 6 and 7, by search.

**Not read:** the rest of the joined list and of the narrow read; docs/09, ADR-019 and ADR-020 (the posture lines rest on the file list); CI, which I take from the brief.

**Departures from the brief**
- One early read command began with `cd` into a folder of the read-only main.
- Four outputs were longer than the tool shows. I never opened the saved copies. Three I reran narrowed; the fourth, the old part of `tileIngest.test.ts`, I did not read further.
- The model ran past 180 s and the tool moved it to the background.

# End checks

```
/c above floor
/d above floor
diff rc=0
a7fdebe7bbf67813456c35dfa24d33c9ce927970
```

`status --porcelain` printed nothing. Every hold is released. Nothing of mine runs.

REPORT PATH: state/consults/gates/2026-12-23-row-34-choice-1-the-first-look-judges-place-build-gate-reviewer.md

No call was refused.

---

*Filed by the custodian: the reviewer's build gate on the repair for choice 1 of row 34, at a7fdebe7b, whole, as it arrived (51097 bytes, sha256 808acc81236f3d951060728b0894b50472cde8d0b97328ae6bfaeeab7c95d476), with a line break added at its end. It names no hold for the model of its check 3, which ran for more than three minutes; no timed run was under way. The count of that model is not clean by the report's own words, and a corrected one follows.*
