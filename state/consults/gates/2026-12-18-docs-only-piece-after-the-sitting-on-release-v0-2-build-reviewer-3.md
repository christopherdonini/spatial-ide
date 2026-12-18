VERDICT: PASS WITH NOTES — cut/docs-only-piece-after-the-sitting-on-release-v0-2 @ fd0eb20ded37647cf2f9832a3c2434c075263533. No Correctness or Evidence finding. Two record items go to the advisor: item 100's sitting sentence leaves out the "line about changed data" in its answer, and no item names that line of AD2 (2026-11-26); attempt 2 at fd0eb20ded37647cf2f9832a3c2434c075263533, the same reviewer resumed; own byte check OK; result at -33 item 3's figures yes; numbers (i) holds (ii) holds; clauses true 56 of 56; item 31 rows the second sentence holds for 8 of 8; parser clause true; sitting sentences as their answers 2 of 3; fault rows 13, with an item 13; first vertex true; twelve marked 12 of 12; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) reaches none

Basis of the reading:
- Piece checkout: D:/wt/docsonly. HEAD is fd0eb20ded37647cf2f9832a3c2434c075263533 (r-20, exit 0). Status is clean (r-21, 0 bytes, exit 0).
- Records checkout: D:/wt/read-main-665a7b5d. HEAD is 665a7b5d5392c54f402e4fb83d1bb4505edbde52 (r-22, exit 0).
- All code was read with `git -C D:/wt/docsonly show|grep <rev>` at fd0eb20d. Nothing was built or run except my own node script.

## Check 1. Bytes

How I wrote it: following ADV-2026-12-18-32 item 3, as seven whole files. Each was written by its own quoted here-document (exit 0 each). A main file requires the rest and was run once.

Run:
- Command: `node D:/wt-data/docsonly-gate-1218/r/r-29-main.cjs > D:/wt-data/docsonly-gate-1218/r/r-30-check-output.txt 2>&1`
- Exit code: 0.
- Output: r-30, 137 lines, 12741 B, sha256 ba1ec61ccb53dcb46ae8f58d97d1e252c27c5d50b083845719cd8cf7788729ed. SUMMARY passes 109, fails 0.

The first check's part (output lines 1–88) is unchanged:
- Command: `diff <(sed -n '1,88p' …/r-30-check-output.txt) <(sed -n '1,88p' …/r-04-check-output.txt) > …/r-31-first88-vs-r04.txt`
- Exit code: 0. r-31 is 0 bytes.

Changes from r-03:
- Command: `diff -u …/r-03-check.cjs <(cat …/r-23-lib.cjs … …/r-29-main.cjs) > …/r-32-diff-r03-vs-new.txt`
- Exit code: 1 (the files differ).
- r-32: 197 lines, 15408 B, sha256 3190de3a94ca15f7de793932478a2d4bd1a6202c3d19ae8538d2bef2571d9214.
- The changes it names:
  - the header comment;
  - REC set to read-main-665a7b5d;
  - the constants H2, H3, A30 and A33;
  - `tally` in place of `let fails/passes`;
  - the helpers `nums` and `asc`, and `module.exports`;
  - each part's require header, wrapped in a `module.exports = function …() {` … `};` block;
  - the new second and third sections;
  - SUMMARY moved into the main file.
- r-03's logic lines are otherwise unchanged.

Results:

| Check | Result | What the run showed |
|---|---|---|
| (a) | PASS | KL at a6f8a7ad equals the d6391b00 file with ADV-30's six fences entered, byte for byte. Each fence matches its ruled lines, bytes and sha, and is absent from the prior file. The result is 646 lines, 308917 B, sha ac1472e1…. |
| (b) | PASS | KL at fd0eb20d equals the a6f8a7ad file with ADV-33's three fences entered, byte for byte. First diff: none. |
| (c) | PASS | 654 lines, 313472 B, d640e1ac6d0e63ab26bc3a469ac2ab148f3a6dfe11fbc1f7524851ae1643a733, no CR. My r-33 (git show of KL at H3) has the same sha. |
| (d)(i) | holds | 87 numbers: BASE's 74 in order, then 91 to 103. |
| (d)(ii) | holds | Middle heading at line 261. Before it, 20 numbers ascending; after it, 67 ascending. |
| (e) | PASS | README and QUICKSTART at fd0eb20d equal those at d6391b00. |
| (f) | PASS | d6391b00..a6f8a7ad changes KL only (numstat 14/2). a6f8a7ad..fd0eb20d changes KL only (numstat 8/0). |
| (g) | PASS | Numstat for BASE...H3: KL 98/27 (budget at most 110/30), QUICKSTART 133/108, README 58/47. Merge-base is BASE; 3 commits. |

The files, whole:

r-23-lib.cjs (4820 B, sha256 eb5624faf0212cf56d3a72c689e23ad53ba1ba63bad2de04ceafe6dd49a6ab7e)
```
// Reviewer's own byte check, docs-only piece on release/v0.2, attempt 2: shared constants and helpers. Read-only: git show/diff/rev-list, file reads.
'use strict';
const { execFileSync } = require('child_process');
const fs = require('fs');
const crypto = require('crypto');
const REPO = 'D:/wt/docsonly';
const REC = 'D:/wt/read-main-665a7b5d';
const BASE = '7f366ca6c2423c1c96e935acf405cc5b39f17f74';
const HEAD = 'd6391b005213373f79e663491004fde634a715d9';
const H2 = 'a6f8a7adbe85b07281ec5cf146ae7c13322f8533';
const H3 = 'fd0eb20ded37647cf2f9832a3c2434c075263533';
const D = 'state/directives/';
const A34 = D + '2026-12-17-advisor-ruling-adv-2026-12-17-34-the-readme-on-release-v0-2-three-sections-and-three-spans-and-what-comes-next-on-main.md';
const A36 = D + '2026-12-17-advisor-ruling-adv-2026-12-17-36-known-limitations-on-release-v0-2-part-a-words-part-b-four-fault-items-part-c-the-check.md';
const A40 = D + '2026-12-17-advisor-ruling-adv-2026-12-17-40-the-readme-words-after-the-clause-check-nine-corrections-mains-section-may-start-three-checks-for-later-pieces.md';
const A41 = D + '2026-12-17-advisor-ruling-adv-2026-12-17-41-the-quickstart-draft-taken-with-two-changes-d2-item-2-holds-d5-to-the-check-of-36-a-reviewer-read-of-thirteen-sentences.md';
const A48 = D + '2026-12-17-advisor-ruling-adv-2026-12-17-48-the-part-b-draft-taken-item-98-with-one-replacement-a-clause-of-46-withdrawn-row-34-graded-s2.md';
const A49 = D + '2026-12-17-advisor-ruling-adv-2026-12-17-49-the-two-runs-of-the-clause-check-answered-the-words-corrected-no-further-reading-a-node-for-the-merge-after-the-tag.md';
const A52 = D + '2026-12-17-advisor-ruling-adv-2026-12-17-52-the-docs-only-pieces-seven-open-points-ruled-every-comment-line-in-full.md';
const A30 = D + '2026-12-18-advisor-ruling-adv-2026-12-18-30-the-words-of-v0-2s-limitation-items-99-to-101-and-a-sentence-under-item-9.md';
const A33 = D + '2026-12-18-advisor-ruling-adv-2026-12-18-33-the-words-of-v0-2s-limitation-items-102-and-103-item-31-unchanged-the-workers-third-commit.md';
const QSD = 'state/drafts/2026-12-17-v0-2-docs-only-piece-quickstart-for-v0-2-0-architect-draft.md';
const PBD = 'state/drafts/2026-12-17-v0-2-docs-only-piece-known-limitations-part-b-items-95-to-98-architect-draft.md';
const CON = 'state/consults/2026-11-22-untiled-reissue-mint-window-v0-2-line-architect-draft-2.md';

const tally = { fails: 0, passes: 0 };
function res(ok, msg) { console.log((ok ? 'PASS ' : 'FAIL ') + msg); if (ok) tally.passes++; else tally.fails++; }
function info(msg) { console.log('INFO ' + msg); }
function git(args) { return execFileSync('git', ['-C', REPO, ...args], { maxBuffer: 1 << 28 }).toString('utf8'); }
function show(rev, p) { return git(['show', rev + ':' + p]); }
function sha(s) { return crypto.createHash('sha256').update(Buffer.from(s, 'utf8')).digest('hex'); }
function nlines(s) { return (s.match(/\n/g) || []).length; }
function bytes(s) { return Buffer.byteLength(s, 'utf8'); }
function count(hay, needle) { let n = 0, i = 0; if (!needle) return -1; while ((i = hay.indexOf(needle, i)) !== -1) { n++; i += needle.length; } return n; }
const cache = {};
function recText(p) { if (!(p in cache)) { const t = fs.readFileSync(REC + '/' + p, 'utf8'); if (t.includes('\r')) throw new Error('CR in ' + p); cache[p] = t; } return cache[p]; }
function L(p) { return recText(p).split('\n'); }
function fence(p, a, b) {
  const ls = L(p);
  const open = ls[a - 2], close = ls[b];
  if (!/^`{3,}(text|markdown)?$/.test(open) || !/^`{3,}$/.test(close)) throw new Error(`fence bounds ${p} ${a}-${b}: open=${JSON.stringify(open)} close=${JSON.stringify(close)}`);
  return ls.slice(a - 1, b).join('\n');
}
function inl(p, line, re) { const s = L(p)[line - 1]; const m = s.match(re); if (!m) throw new Error(`inline ${p}:${line} no match`); return m; }
function rep1(s, o, n, tag) { const c = count(s, o); if (c !== 1) throw new Error(`${tag}: Old count ${c}`); return s.replace(o, () => n); }
function firstDiff(a, b) {
  const x = a.split('\n'), y = b.split('\n');
  for (let i = 0; i < Math.max(x.length, y.length); i++) if (x[i] !== y[i]) return `line ${i + 1}: expected ${JSON.stringify((x[i] || '').slice(0, 160))} head ${JSON.stringify((y[i] || '').slice(0, 160))}`;
  return 'none';
}
function section(name, fn) { try { fn(); } catch (e) { res(false, `${name}: exception ${e.message}`); } }
function nums(t) { return t.split('\n').map((l, i) => { const m = l.match(/^(\d+)\. \*\*/); return m ? [+m[1], i + 1] : null; }).filter(Boolean); }
function asc(a) { return a.every((v, i) => i === 0 || v > a[i - 1]); }

module.exports = { REPO, REC, BASE, HEAD, H2, H3, A34, A36, A40, A41, A48, A49, A52, A30, A33, QSD, PBD, CON,
  tally, res, info, git, show, sha, nlines, bytes, count, L, fence, inl, rep1, firstDiff, section, nums, asc };
```

r-24-first-a.cjs (6622 B, sha256 12c3b1c89d6c816664c1244f4189af5beaaa05651347100da52a5a04a37a1e6f)
```
// First head d6391b00: r-03 sections 1 (range), 2 (QUICKSTART) and 3 (README), unchanged in substance.
'use strict';
const { BASE, HEAD, A34, A40, A41, A49, QSD, res, info, git, show, sha, nlines, bytes, count, fence, inl, rep1, firstDiff, section } = require('./r-23-lib.cjs');

module.exports = function runFirstA() {
const bR = show(BASE, 'README.md'), hR = show(HEAD, 'README.md');
const bQ = show(BASE, 'QUICKSTART.md'), hQ = show(HEAD, 'QUICKSTART.md');
const bK = show(BASE, 'KNOWN-LIMITATIONS.md'), hK = show(HEAD, 'KNOWN-LIMITATIONS.md');
for (const [n, t] of [['base README', bR], ['head README', hR], ['base QUICKSTART', bQ], ['head QUICKSTART', hQ], ['base KL', bK], ['head KL', hK]]) {
  info(`${n}: ${nlines(t)} lines, ${bytes(t)} bytes, sha256 ${sha(t)}, CR present ${t.includes('\r')}`);
}

// ---- 1. range, files, numstat, commits
section('range', () => {
  const mb = git(['merge-base', BASE, HEAD]).trim();
  res(mb === BASE, `merge-base(BASE, HEAD) = ${mb}`);
  const nc = git(['rev-list', '--count', `${BASE}..${HEAD}`]).trim();
  res(nc === '1', `commits in BASE..HEAD = ${nc}`);
  const names = git(['diff', '--name-only', `${BASE}...${HEAD}`]).trim().split('\n');
  res(JSON.stringify(names) === JSON.stringify(['KNOWN-LIMITATIONS.md', 'QUICKSTART.md', 'README.md']), `files in diff: ${names.join(', ')}`);
  const ns = git(['diff', '--numstat', `${BASE}...${HEAD}`]).trim().split('\n').map(l => l.split('\t'));
  const budget = { 'README.md': [58, 47, true], 'QUICKSTART.md': [133, 108, true], 'KNOWN-LIMITATIONS.md': [85, 30, false] };
  for (const [a, d, f] of ns) {
    const bgt = budget[f];
    if (!bgt) { res(false, `numstat file outside the three: ${f}`); continue; }
    const within = (+a <= bgt[0]) && (+d <= bgt[1]);
    const exact = (+a === bgt[0]) && (+d === bgt[1]);
    res(within && (!bgt[2] || exact), `numstat ${f}: ${a} added ${d} removed; budget ${bgt[0]}/${bgt[1]}${bgt[2] ? ' (exact)' : ' (at most)'}; within=${within} exact=${exact}`);
  }
  const all = git(['diff', `${BASE}...${HEAD}`]);
  const heads = all.split('\n').filter(l => l.startsWith('diff --git '));
  res(heads.length === 3 && heads.every(h => /^diff --git a\/(README|QUICKSTART|KNOWN-LIMITATIONS)\.md b\//.test(h)), `diff headers ${heads.length}: ${heads.join(' | ')}`);
});

// ---- 2. QUICKSTART
section('QUICKSTART', () => {
  res(nlines(hQ) === 159 && bytes(hQ) === 11573 && sha(hQ) === 'c6962f20ebb214c91f3abf3724e74d52a6ef46eb811fe9f2fc9d61fc6b153ad6',
    `QUICKSTART head figures: ${nlines(hQ)} lines, ${bytes(hQ)} bytes, ${sha(hQ)} vs 159/11573/c6962f20...`);
  let q = fence(QSD, 10, 168) + '\n';
  const o2 = inl(A41, 10, /^   Old: ``(.*)``$/)[1], n2 = inl(A41, 11, /^   New: ``(.*)``$/)[1];
  q = rep1(q, o2, n2, 'A41 item 2');
  q = rep1(q, fence(A41, 16, 17), fence(A41, 23, 24), 'A41 item 3');
  info(`composed QUICKSTART: ${nlines(q)} lines, ${bytes(q)} bytes, sha256 ${sha(q)}`);
  res(q === hQ, `QUICKSTART head equals ADV-2026-12-17-52 item 5's page (draft section 1 fence + ADV-2026-12-17-41 items 2, 3), byte for byte; first diff ${firstDiff(q, hQ)}`);
  res(count(hQ, o2) === 0 && count(hQ, n2) === 1, `QS A41 item 2: Old at head ${count(hQ, o2)}, New at head ${count(hQ, n2)}`);
  res(count(hQ, fence(A41, 16, 17)) === 0 && count(hQ, fence(A41, 23, 24)) === 1, `QS A41 item 3: Old at head ${count(hQ, fence(A41, 16, 17))}, New at head ${count(hQ, fence(A41, 23, 24))}`);
});

// ---- 3. README
section('README', () => {
  res(nlines(hR) === 134 && bytes(hR) === 8891 && sha(hR) === '3e5897f2f56305185d9c2ec9d93bdb84d9a256eb6e4b7535248db6b31cdb8259',
    `README head figures: ${nlines(hR)} lines, ${bytes(hR)} bytes, ${sha(hR)} vs 134/8891/3e5897f2...`);
  info(`README at BASE equals README at 8a3f6cf1 (the map's TIP): ${bR === show('8a3f6cf1487fb15b2f986e407f90f062eea76091', 'README.md')}`);
  function replaceSection(s, startLine, endLine, text, tag) {
    const sa = '\n' + startLine + '\n', ea = '\n' + endLine + '\n';
    if (count(s, sa) !== 1 || count(s, ea) !== 1) throw new Error(`${tag}: anchors ${count(s, sa)} ${count(s, ea)}`);
    const i = s.indexOf(sa) + 1, j = s.indexOf(ea) + 1;
    if (j <= i) throw new Error(tag + ': order');
    return s.slice(0, i) + text + s.slice(j);
  }
  let f1 = fence(A34, 12, 49);
  const o1 = inl(A40, 8, /^   Old: `(.*)`$/)[1], n1 = inl(A40, 9, /^   New: `(.*)`$/)[1];
  f1 = rep1(f1, o1, n1, 'A40 item 1');
  const ps = 'Every sentence of that list', pe = 'claimed for it.';
  if (count(f1, ps) !== 1 || count(f1, pe) !== 1) throw new Error('A40 item 2 anchors');
  f1 = f1.slice(0, f1.indexOf(ps)) + fence(A40, 14, 22) + f1.slice(f1.indexOf(pe) + pe.length);
  f1 = rep1(f1, fence(A49, 89, 90), fence(A49, 96, 97), 'A49 item 10');
  let r = replaceSection(bR, '## What works today', '## What this repository is', f1 + '\n\n', 'R1');
  let f2 = fence(A34, 55, 70).split('\n');
  if (!f2[f2.length - 4].startsWith('check this release offers')) throw new Error('A40 item 4 anchor');
  f2 = f2.slice(0, f2.length - 4).join('\n') + '\n' + fence(A40, 40, 44);
  r = replaceSection(r, '## Install', '## First five minutes', f2 + '\n\n', 'R2');
  let f3 = fence(A34, 76, 80).split('\n');
  if (f3.length !== 5 || f3[0] !== '## First five minutes' || f3[1] !== '') throw new Error('A34 item 3 shape');
  f3 = f3.slice(0, 2).join('\n') + '\n' + fence(A40, 32, 34);
  r = replaceSection(r, '## First five minutes', '## Local-first', f3 + '\n\n', 'R3');
  const spans = [84, 85, 86].map(n => inl(A34, n, /Old `([^`]+)`; New `([^`]+)`/));
  for (const m of spans) r = rep1(r, m[1], m[2], 'R4-6 ' + m[1]);
  const s7 = 'in all three build modes of v0.1.0 (M12)', e7 = '(M13, on v0.1.0).';
  if (count(r, s7) !== 1 || count(r, e7) !== 1) throw new Error('R7 anchors');
  r = r.slice(0, r.indexOf(s7)) + fence(A40, 52, 54) + r.slice(r.indexOf(e7) + e7.length);
  info(`composed README: ${nlines(r)} lines, ${bytes(r)} bytes, sha256 ${sha(r)}`);
  res(r === hR, `README head equals BASE with R1-R7 composed from the filed fences, byte for byte; first diff ${firstDiff(r, hR)}`);
  // each entered text found at head; each Old gone
  for (const [tag, t] of [['R1 section', f1], ['R2 section', f2], ['R3 section', f3], ['R7 fence', fence(A40, 52, 54)]]) res(count(hR, t) === 1, `${tag} found at head ${count(hR, t)} time(s)`);
  for (const [tag, t] of [['A40 item 1 Old', o1], ['A49 item 10 Old', fence(A49, 89, 90)], ['R4 Old', spans[0][1]], ['R5 Old', spans[1][1]], ['R6 Old', spans[2][1]],
    ['base opening line', 'What works today is what the last release does: v0.1.0']]) res(count(hR, t) === 0, `${tag} at head: ${count(hR, t)}`);
});
};
```

r-25-first-b.cjs (9558 B, sha256 5847842fa2e1114b2e234ac77e2d762fa8aa666698891852496d94561a957ff6)
```
// First head d6391b00: r-03 section 4 (KNOWN-LIMITATIONS composition and placement), unchanged in substance.
'use strict';
const { BASE, HEAD, A36, A48, A49, A52, PBD, CON, res, info, show, sha, nlines, bytes, count, L, fence, inl, rep1, firstDiff, section } = require('./r-23-lib.cjs');

module.exports = function runFirstB() {
const bK = show(BASE, 'KNOWN-LIMITATIONS.md'), hK = show(HEAD, 'KNOWN-LIMITATIONS.md');
// ---- 4. KNOWN-LIMITATIONS
section('KNOWN-LIMITATIONS', () => {
  const c = n => fence(A52, n, n);
  let k = bK;
  const e1 = 'no performance claim at all (`docs/08_Testing.md`).*\n';
  if (count(k, e1) !== 1 || !k.startsWith('# Known limitations — Spatial IDE v0.1.0\n')) throw new Error('K1 anchors');
  k = fence(A49, 10, 29) + '\n' + c(12) + '\n' + k.slice(k.indexOf(e1) + e1.length);
  const k2 = [35, 36, 37, 38].map(n => inl(A36, n, /Old (?:``(.+?)``|`([^`]+)`), [^;]*; New `(.+)`\.$/));
  const k2c = [6, 1, 1, 1];
  k2.forEach((m, i) => { const o = m[1] || m[2]; const n0 = count(k, o); res(n0 === k2c[i], `K2 Old ${JSON.stringify(o)} at BASE-composition ${n0} (ruled ${k2c[i]}); at head ${count(hK, o)}`); k = k.split(o).join(m[3]); res(count(hK, o) === 0 && count(hK, m[3]) === count(bK, m[3]) + k2c[i] + (i === 0 ? 2 : 0), `K2 New ${JSON.stringify(m[3])} at head ${count(hK, m[3])}`); });
  const a3 = 'a line says so when the style, Colour by or the view is not restored.';
  if (count(k, a3) !== 1) throw new Error('K3 anchor ' + count(k, a3));
  const s3 = fence(PBD, 110, 110);
  k = k.replace(a3, () => a3 + ' ' + s3);
  {
    const ls = k.split('\n'); const i = ls.findIndex(l => l.includes(a3)); const cl = ls[i + 1];
    if (!/^ +<!--/.test(cl) || !cl.endsWith(' -->')) throw new Error('K3 comment shape');
    ls[i + 1] = cl.slice(0, -4) + c(72) + ' -->'; k = ls.join('\n');
  }
  const a4 = '\n\n10. **One file per session';
  if (count(k, a4) !== 1) throw new Error('K4 anchor');
  k = k.replace(a4, () => '\n\n   ' + fence(A49, 46, 46) + '\n' + c(18) + a4);
  const a5 = '\n\n15. **The installer bundles no Visual C++';
  if (count(k, a5) !== 1) throw new Error('K5 anchor');
  k = k.replace(a5, () => '\n\n    ' + fence(A36, 67, 67) + '\n' + c(24) + a5);
  k = rep1(k, fence(A49, 54, 54), fence(A49, 60, 60), 'K6');
  {
    const ls = k.split('\n'); const ix = ls.map((l, i) => l.includes('In v0.2.0, fixed by export-current-view-after-unreported-fit:') ? i : -1).filter(i => i >= 0);
    if (ix.length !== 1) throw new Error('K6 comment anchor ' + ix.length);
    ls.splice(ix[0] + 1, 0, c(30)); k = ls.join('\n');
  }
  {
    const ls = k.split('\n'); const ix = ls.map((l, i) => l.startsWith('*Found 2026-11-16, true of v0.1.0') ? i : -1).filter(i => i >= 0);
    if (ix.length !== 1 || !ls[ix[0] + 1].startsWith('<!--') || ls[ix[0] + 2] !== '') throw new Error('K7 anchor');
    ls.splice(ix[0] + 2, 0, '', fence(A36, 59, 59), c(36)); k = ls.join('\n');
  }
  {
    const h0 = '## On main since v0.1.0 — not in any release yet\n';
    const e8 = "header above describes. They move into the next release's list when that release is cut.*\n";
    if (count(k, h0) !== 1 || count(k, e8) !== 1) throw new Error('K8 anchors');
    const h = fence(A36, 45, 47).split('\n'); if (h[1] !== '') throw new Error('K8 heading shape');
    const i = k.indexOf(h0), j = k.indexOf(e8) + e8.length; if (j - i > 400) throw new Error('K8 span too long');
    k = k.slice(0, i) + h[0] + '\n\n' + fence(A49, 37, 38) + '\n' + k.slice(j);
  }
  // K9 and item 68's comment
  const consLines = L(CON);
  function nthFenceUnder(heading, n) { let i = consLines.indexOf(heading), seen = 0; for (i = i + 1; i < consLines.length; i++) { if (/^```text$/.test(consLines[i])) { seen++; let j = i + 1; const body = []; while (!/^```$/.test(consLines[j])) body.push(consLines[j++]); if (seen === n) return body.join('\n'); i = j; } } throw new Error('no fence'); }
  const ten = nthFenceUnder('## Words', 2);
  res(sha(ten) === '41d53a78078ea37f1f90807b23e113dc8e8e00904377697fcdbb1baa462c52a8' && bytes(ten) === 867, `consult second fence under Words: ${bytes(ten)} bytes, sha256 (no final newline) ${sha(ten)}`);
  const a9 = 'it has not been seen in the running app.';
  if (count(k, a9) !== 1) throw new Error('K9 anchor');
  const add9 = ' ' + ten + ' ' + fence(A36, 75, 75) + ' ' + fence(A36, 81, 81);
  k = k.replace(a9, () => a9 + add9);
  const cm2 = nthFenceUnder('## Comment', 2);
  const sentence = inl(A52, 81, /after the sentence `([^`]+)`, one space, then the second fence/)[1];
  info(`ADV-2026-12-17-52 item 2 sentence: ${JSON.stringify(sentence)}; count at BASE ${count(bK, sentence)}`);
  if (count(k, sentence) !== 1) throw new Error('item 68 comment anchor');
  k = k.replace(sentence, () => sentence + ' ' + cm2);
  {
    const ls = k.split('\n'); const i = ls.findIndex(l => l.includes(sentence));
    if (!/^ +<!--/.test(ls[i]) || !ls[i].endsWith(' -->')) throw new Error('item 68 comment shape');
    ls[i] = ls[i].slice(0, -4) + c(78) + ' -->'; k = ls.join('\n');
  }
  // K10
  if (!k.endsWith('\n')) throw new Error('K10 file end');
  let i93 = fence(A36, 99, 100);
  i93 = rep1(i93, inl(A49, 67, /Old: `([^`]+)` New:$/)[1], fence(A49, 70, 70), 'item 93');
  let i98 = fence(PBD, 80, 81);
  i98 = rep1(i98, inl(A48, 10, /^   Old: `(.*)`$/)[1], inl(A48, 11, /^   New: `(.*)`$/)[1], 'item 98');
  const items = [[91, fence(A36, 89, 90), c(42)], [92, fence(A36, 94, 95), c(42)], [93, i93, c(48)], [94, fence(A49, 76, 77), c(54)],
    [95, fence(PBD, 11, 12), c(60)], [96, fence(PBD, 35, 36), c(60)], [97, fence(PBD, 58, 59), c(60)], [98, i98, c(66)]];
  for (const [n, t, cm] of items) { if (!t.startsWith(n + '. **')) throw new Error('K10 item ' + n); k += '\n' + t + '\n' + cm + '\n'; }
  info(`composed KL: ${nlines(k)} lines, ${bytes(k)} bytes, sha256 ${sha(k)}`);
  res(k === hK, `KNOWN-LIMITATIONS head equals BASE with K1-K10 and ADV-2026-12-17-52 items 1-3, 6 composed from the filed fences, byte for byte; first diff ${firstDiff(k, hK)}`);
  // per-text finds at head, with placement by neighbour
  const hl = hK.split('\n');
  function lineAfter(t, expectPrevPred, tag) { const i = hl.indexOf(t); const n = hl.filter(l => l === t).length; res(n >= 1 && expectPrevPred(i), `${tag}: whole line found at head ${n} time(s), at head line ${i + 1}; neighbour ok ${n >= 1 && expectPrevPred(i)}`); }
  res(hK.startsWith(fence(A49, 10, 29) + '\n' + c(12) + '\n\n1. **Windows only.**'), 'K1 opening (ADV-49 item 1) then its comment (ADV-52) then empty line then item 1, at head');
  res(count(hK, a3 + ' ' + s3 + ' Nothing restores') === 1, `K3 item 4 sentence after its anchor with one space each side: ${count(hK, a3 + ' ' + s3 + ' Nothing restores')}`);
  res(hl.some(l => /^ +<!--/.test(l) && l.endsWith(c(72) + ' -->')), 'item 4 comment ends with the ADV-52 fence then " -->"');
  lineAfter('   ' + fence(A49, 46, 46), i => hl[i - 1] === '' && hl[i + 1] === c(18) && hl[i + 2] === '' && hl[i + 3].startsWith('10. **One file per session'), 'K4 item 9 paragraph, empty line before, ADV-52 comment after, then empty line and item 10');
  lineAfter('    ' + fence(A36, 67, 67), i => hl[i - 1] === '' && hl[i + 1] === c(24) && hl[i + 2] === '' && hl[i + 3].startsWith('15. **The installer bundles'), 'K5 item 14 paragraph, comment, then item 15');
  res(count(hK, fence(A49, 60, 60)) === 1 && count(hK, fence(A49, 54, 54)) === 0, `K6 New at head ${count(hK, fence(A49, 60, 60))}, Old at head ${count(hK, fence(A49, 54, 54))}`);
  lineAfter(c(30), i => hl[i - 1].startsWith('    In v0.2.0, fixed by export-current-view-after-unreported-fit:'), 'K6 comment after the item 42 paragraph');
  lineAfter(fence(A36, 59, 59), i => hl[i - 1] === '' && hl[i - 2].startsWith('<!--') && hl[i - 3].startsWith('*Found 2026-11-16, true of v0.1.0') && hl[i + 1] === c(36) && hl[i + 2] === '', 'K7 Found 2026-11-16 paragraph with its comment');
  res(count(hK, '\n' + L(A36)[44] + '\n\n' + fence(A49, 37, 38) + '\n\n17. **') === 1, 'K8 middle heading, empty line, ADV-49 item 2 lines, empty line, item 17');
  res(count(hK, a9 + add9 + '\n') === 1, `K9 item 68 additions after its anchor, ending the line: ${count(hK, a9 + add9 + '\n')}`);
  res(count(hK, sentence + ' ' + cm2 + ' Not examined:') === 1, `item 68 comment: sentence, one space, the Comment heading's second fence, then " Not examined:": ${count(hK, sentence + ' ' + cm2 + ' Not examined:')}`);
  res(hl.some(l => l.includes(cm2) && l.endsWith(c(78) + ' -->')), 'item 68 comment ends with the ADV-52 "one sentence more" fence then " -->"');
  for (const [n, t, cm] of items) res(count(hK, '\n\n' + t + '\n' + cm + '\n') === 1, `K10 item ${n} with empty line before and its comment after: ${count(hK, '\n\n' + t + '\n' + cm + '\n')}`);
  res(hK.endsWith(i98 + '\n' + c(66) + '\n'), 'file ends with item 98 and its comment');
  // Olds gone
  for (const [tag, t] of [['old title', '# Known limitations — Spatial IDE v0.1.0'], ['old heading', '## On main since v0.1.0'], ['old italic', "They move into the next release's list when that release is cut."],
    ['old opening', 'Every line below is true of the\nartifact that carries the v0.1.0 tag'], ['item 93 Old', inl(A49, 67, /Old: `([^`]+)` New:$/)[1]], ['item 98 Old', inl(A48, 10, /^   Old: `(.*)`$/)[1]],
    ['K6 Old', fence(A49, 54, 54)], ['ADV-36 item 4 paragraph (replaced by ADV-49 item 3)', fence(A36, 53, 53)], ['ADV-36 item 1 opening line 3', L(A36)[15]], ['ADV-36 italic line', L(A36)[46]], ['ADV-36 item 94 line 2', L(A36)[104]]])
    res(count(hK, t) === 0, `${tag} at head: ${count(hK, t)}`);
});
};
```

r-26-first-c.cjs (3037 B, sha256 0871306f3b47018a34e326d4f9f6419d25356855bea06f43e12dbc9eb85703e3)
```
// First head d6391b00: r-03 sections 5 (row_scope_sentence spans) and 6 (list numbers 91..98), unchanged in substance.
'use strict';
const { BASE, HEAD, A49, res, info, show, fence, section } = require('./r-23-lib.cjs');

module.exports = function runFirstC() {
const bK = show(BASE, 'KNOWN-LIMITATIONS.md'), hK = show(HEAD, 'KNOWN-LIMITATIONS.md');
// ---- 5. row_scope_sentence spans
section('row_scope', () => {
  const src = show(HEAD, 'frontends/shell/src-tauri/src/publish.rs').split('\n');
  const fi = src.findIndex(l => /fn row_scope_sentence\(/.test(l));
  const ai = src.findIndex((l, i) => i > fi && l.includes('Self::ViewportBbox { bbox } => format!('));
  if (fi < 0 || ai < 0 || ai - fi > 10) throw new Error('arm not found');
  let lit = '', i = ai + 1;
  let line = src[i].trim(); if (!line.startsWith('"')) throw new Error('literal start');
  line = line.slice(1);
  for (;;) {
    const endq = line.indexOf('"');
    if (endq >= 0) { lit += line.slice(0, endq); break; }
    if (line.endsWith('\\')) { lit += line.slice(0, -1); i++; line = src[i].replace(/^\s+/, ''); } else { lit += line + '\n'; i++; line = src[i]; }
  }
  info(`row_scope_sentence map's-extent arm format string (joined): ${JSON.stringify(lit)}`);
  const spans = [...fence(A49, 60, 60).matchAll(/"([^"]+)"/g)].map(m => m[1]);
  res(spans.length === 2, `ADV-49 item 4 New fence quoted spans: ${spans.length}`);
  for (const s of spans) res(lit.includes(s), `span ${JSON.stringify(s)} in the format string: ${lit.includes(s)}`);
});

// ---- 6. list numbers
section('numbers', () => {
  const nums = t => t.split('\n').map((l, i) => { const m = l.match(/^(\d+)\. \*\*/); return m ? [+m[1], i + 1] : null; }).filter(Boolean);
  const bn = nums(bK).map(x => x[0]), hn0 = nums(hK), hn = hn0.map(x => x[0]);
  const expect = bn.concat([91, 92, 93, 94, 95, 96, 97, 98]);
  info(`BASE numbers (${bn.length}): ${bn.join(' ')}`);
  info(`HEAD numbers (${hn.length}): ${hn.join(' ')}`);
  res(JSON.stringify(hn) === JSON.stringify(expect), `(i) head numbers in file order = BASE's in the same order followed by 91..98: ${JSON.stringify(hn) === JSON.stringify(expect)}`);
  const hls = hK.split('\n'); const mids = hls.map((l, i) => l.startsWith('## ') ? [i + 1, l] : null).filter(Boolean);
  info(`level-2 headings at head: ${mids.map(m => m[0] + ' ' + JSON.stringify(m[1])).join('; ')}`);
  const mid = mids.filter(m => m[1] === '## In v0.2.0, since v0.1.0');
  if (mid.length !== 1) throw new Error('middle heading count ' + mid.length);
  const ml = mid[0][0]; info(`middle heading at head line ${ml}: ${JSON.stringify(mid[0][1])}`);
  const before = hn0.filter(x => x[1] < ml).map(x => x[0]), after = hn0.filter(x => x[1] > ml).map(x => x[0]);
  const asc = a => a.every((v, i) => i === 0 || v > a[i - 1]);
  info(`before (${before.length}): ${before.join(' ')}`);
  info(`after (${after.length}): ${after.join(' ')}`);
  res(asc(before) && asc(after), `(ii) before the middle heading ascending ${asc(before)}; after it ascending ${asc(after)}`);
});
};
```

r-27-second.cjs (3718 B, sha256 e9a123abd16f48df0145e6e4c537b670b83bb8c983b86847077c61d8e9fb7588)
```
// Second head a6f8a7ad: ADV-2026-12-18-30 items 1 to 4 (six fences at their figures, the composition, the result's figures). New.
'use strict';
const { HEAD, H2, A30, res, info, git, show, sha, nlines, bytes, count, fence, firstDiff, section } = require('./r-23-lib.cjs');

module.exports = function runSecond() {
section('second head', () => {
  const hK = show(HEAD, 'KNOWN-LIMITATIONS.md'), h2K = show(H2, 'KNOWN-LIMITATIONS.md');
  info(`H2 KL: ${nlines(h2K)} lines, ${bytes(h2K)} bytes, sha256 ${sha(h2K)}, CR present ${h2K.includes('\r')}`);
  const parent = git(['rev-parse', H2 + '^']).trim();
  res(parent === HEAD, `parent of H2 = ${parent}`);
  const n12 = git(['diff', '--name-only', HEAD, H2]).trim().split('\n');
  res(JSON.stringify(n12) === JSON.stringify(['KNOWN-LIMITATIONS.md']), `files changed by the second commit (d6391b00..a6f8a7ad): ${n12.join(', ')}`);
  info(`numstat d6391b00..a6f8a7ad: ${git(['diff', '--numstat', HEAD, H2]).trim().replace(/\t/g, ' ')}`);
  const F = [['item 99', fence(A30, 12, 13), 2, 1092, '5635829c1266d1d060d8eaf792111077e972f5b3ef07e7db086ceb712ff52e68'],
    ['item 100', fence(A30, 19, 20), 2, 1452, 'c2651726d6ccea793c6c1e5cffb26d8d80a7c98ea37be228e2d39d82a7fb3de3'],
    ['item 101', fence(A30, 26, 27), 2, 1525, 'f40c0af6d6a2cd9c9bfe4535c599d0ef891920487c220a42ccfd1d2f32d762f8'],
    ['item 9 sentence', fence(A30, 33, 33), 1, 313, '4099e840f9e4460a887d304d0668af98ea048833883fdf1977c01c61609279f4'],
    ['item 9 comment text', fence(A30, 39, 39), 1, 365, 'f8e67e62b82ff7d3df656ffff9cc6988fa31806aab4d9c8fd88bbb2de6b94506'],
    ['items 99-101 comment line', fence(A30, 45, 45), 1, 528, '036a96131f064f610295c7a45123c60331b5d4070a6f7caac36bc879d7d37768']];
  for (const [tag, t, nl, nb, h] of F) {
    const lines = t.split('\n').length;
    res(lines === nl && bytes(t) === nb && sha(t) === h, `-30 ${tag} fence: ${lines} lines, ${bytes(t)} bytes, sha256 ${sha(t)} vs ruled ${nl}/${nb}/${h.slice(0, 8)}`);
    res(count(hK, t) === 0, `-30 ${tag} fence absent from the d6391b00 file: count ${count(hK, t)}`);
  }
  const end9 = 'and item 32 which files that open cannot be published.';
  const ls = hK.split('\n');
  const ix = ls.map((l, i) => (l.endsWith(end9) ? i : -1)).filter(i => i >= 0);
  res(ix.length === 1 && count(hK, end9) === 1, `item 9 ending found once in the d6391b00 file: lines ending with it ${ix.length}, occurrences ${count(hK, end9)}`);
  if (ix.length !== 1) throw new Error('item 9 anchor');
  const i9 = ix[0];
  res(/^ +\*\*In v0\.2\.0/.test(ls[i9]), `that line begins with the label "In v0.2.0": ${JSON.stringify(ls[i9].slice(0, 40))}`);
  ls[i9] = ls[i9] + ' ' + F[3][1];
  const cl = ls[i9 + 1];
  if (!/^ +<!--/.test(cl) || !cl.endsWith(' -->')) throw new Error('item 9 comment shape');
  ls[i9 + 1] = cl.slice(0, -4) + ' ' + F[4][1] + ' -->';
  let k2 = ls.join('\n');
  if (!k2.endsWith('\n')) throw new Error('d6391b00 file end');
  for (const [n, t] of [[99, F[0][1]], [100, F[1][1]], [101, F[2][1]]]) { if (!t.startsWith(n + '. **')) throw new Error('item ' + n + ' start'); k2 += '\n' + t + '\n' + F[5][1] + '\n'; }
  info(`composed a6f8a7ad KL: ${nlines(k2)} lines, ${bytes(k2)} bytes, sha256 ${sha(k2)}`);
  res(k2 === h2K, `(a) KNOWN-LIMITATIONS.md at a6f8a7ad equals the d6391b00 file with ADV-2026-12-18-30 items 1 to 3 entered, byte for byte; first diff ${firstDiff(k2, h2K)}`);
  res(nlines(h2K) === 646 && bytes(h2K) === 308917 && sha(h2K) === 'ac1472e11fbff368f7c0e4e9f407af7d51d27638c9eae567bac9e4e795b24f3a' && !h2K.includes('\r'),
    `a6f8a7ad KL at ADV-2026-12-18-30 item 4's figures: ${nlines(h2K)} lines, ${bytes(h2K)} bytes, ${sha(h2K)}, CR ${h2K.includes('\r')} vs 646/308917/ac1472e1.../no CR`);
});
};
```

r-28-third.cjs (5111 B, sha256 6c6f15071dfa6c49f7df8dc6a656fa613d7dd2f5ccb685983879c7f2d555a3f0)
```
// Third head fd0eb20d: ADV-2026-12-18-33 items 1 to 3 and 6; README and QUICKSTART unchanged; each later commit changes KL alone; Amendment 5 item 3 budget. New.
'use strict';
const { BASE, HEAD, H2, H3, A33, res, info, git, show, sha, nlines, bytes, count, fence, firstDiff, section, nums, asc } = require('./r-23-lib.cjs');

module.exports = function runThird() {
section('third head', () => {
  const h2K = show(H2, 'KNOWN-LIMITATIONS.md'), h3K = show(H3, 'KNOWN-LIMITATIONS.md'), bK = show(BASE, 'KNOWN-LIMITATIONS.md');
  info(`H3 KL: ${nlines(h3K)} lines, ${bytes(h3K)} bytes, sha256 ${sha(h3K)}, CR present ${h3K.includes('\r')}`);
  const parent = git(['rev-parse', H3 + '^']).trim();
  res(parent === H2, `parent of H3 = ${parent}`);
  const nc = git(['rev-list', '--count', `${BASE}..${H3}`]).trim();
  res(nc === '3', `commits in BASE..H3 = ${nc}`);
  res(git(['merge-base', BASE, H3]).trim() === BASE, 'merge-base(BASE, H3) = BASE');
  const n23 = git(['diff', '--name-only', H2, H3]).trim().split('\n');
  res(JSON.stringify(n23) === JSON.stringify(['KNOWN-LIMITATIONS.md']), `(f) files changed by the third commit (a6f8a7ad..fd0eb20d): ${n23.join(', ')}`);
  const n12 = git(['diff', '--name-only', HEAD, H2]).trim().split('\n');
  res(JSON.stringify(n12) === JSON.stringify(['KNOWN-LIMITATIONS.md']), `(f) files changed by the second commit (d6391b00..a6f8a7ad): ${n12.join(', ')}`);
  info(`numstat a6f8a7ad..fd0eb20d: ${git(['diff', '--numstat', H2, H3]).trim().replace(/\t/g, ' ')}`);
  for (const f of ['README.md', 'QUICKSTART.md']) { const a = show(HEAD, f), b = show(H3, f); res(a === b, `(e) ${f} at fd0eb20d equals at d6391b00: ${a === b}`); }
  const nsAll = git(['diff', '--numstat', `${BASE}...${H3}`]).trim().split('\n').map(l => l.split('\t'));
  info(`numstat BASE...H3: ${nsAll.map(x => x.join(' ')).join(' | ')}`);
  for (const [a, d, f] of nsAll) {
    if (f === 'KNOWN-LIMITATIONS.md') res(+a <= 110 && +d <= 30, `(g) numstat KNOWN-LIMITATIONS.md over BASE...H3: ${a} added ${d} removed; Amendment 5 item 3 at most 110/30`);
    else if (f === 'README.md') res(+a === 58 && +d === 47, `numstat README.md over BASE...H3: ${a}/${d} (form 58/47)`);
    else if (f === 'QUICKSTART.md') res(+a === 133 && +d === 108, `numstat QUICKSTART.md over BASE...H3: ${a}/${d} (form 133/108)`);
    else res(false, `numstat file outside the three over BASE...H3: ${f}`);
  }
  const F = [['item 102', fence(A33, 12, 13), 2, 2718, 'be4e27df1b283e76b35d5aca605fc3043556023576bbf34237a070eae891ac19'],
    ['item 103', fence(A33, 19, 20), 2, 847, '604caff059aafa086d95fea3bca5f222c38a1154b924a95dad8dbaa7708968f2'],
    ['items 102-103 comment line', fence(A33, 26, 26), 1, 492, 'b72785f73ce57a4dde511fbd6df8123be05561b7034296798f805117502122a2']];
  for (const [tag, t, nl, nb, h] of F) {
    const lines = t.split('\n').length;
    res(lines === nl && bytes(t) === nb && sha(t) === h, `-33 ${tag} fence: ${lines} lines, ${bytes(t)} bytes, sha256 ${sha(t)} vs ruled ${nl}/${nb}/${h.slice(0, 8)}`);
    res(count(h2K, t) === 0, `-33 ${tag} fence absent from the a6f8a7ad file: count ${count(h2K, t)}`);
  }
  let k3 = h2K;
  if (!k3.endsWith('\n')) throw new Error('a6f8a7ad file end');
  for (const [n, t] of [[102, F[0][1]], [103, F[1][1]]]) { if (!t.startsWith(n + '. **')) throw new Error('item ' + n + ' start'); k3 += '\n' + t + '\n' + F[2][1] + '\n'; }
  info(`composed fd0eb20d KL: ${nlines(k3)} lines, ${bytes(k3)} bytes, sha256 ${sha(k3)}`);
  res(k3 === h3K, `(b) KNOWN-LIMITATIONS.md at fd0eb20d equals the a6f8a7ad file with ADV-2026-12-18-33 items 1 and 2 entered, byte for byte; first diff ${firstDiff(k3, h3K)}`);
  res(nlines(h3K) === 654 && bytes(h3K) === 313472 && sha(h3K) === 'd640e1ac6d0e63ab26bc3a469ac2ab148f3a6dfe11fbc1f7524851ae1643a733' && !h3K.includes('\r'),
    `(c) fd0eb20d KL at ADV-2026-12-18-33 item 3's figures: ${nlines(h3K)} lines, ${bytes(h3K)} bytes, ${sha(h3K)}, CR ${h3K.includes('\r')} vs 654/313472/d640e1ac.../no CR`);
  res(h3K.endsWith(F[1][1] + '\n' + F[2][1] + '\n'), 'fd0eb20d file ends with item 103, its comment line and one newline');
  const bn = nums(bK).map(x => x[0]), hn0 = nums(h3K), hn = hn0.map(x => x[0]);
  const expect = bn.concat([91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103]);
  info(`H3 numbers (${hn.length}): ${hn.join(' ')}`);
  res(JSON.stringify(hn) === JSON.stringify(expect), `(d)(i) H3 numbers in file order = BASE's in the same order followed by 91..103: ${JSON.stringify(hn) === JSON.stringify(expect)}`);
  const mid = h3K.split('\n').map((l, i) => (l === '## In v0.2.0, since v0.1.0' ? i + 1 : 0)).filter(Boolean);
  if (mid.length !== 1) throw new Error('H3 middle heading count ' + mid.length);
  const ml = mid[0];
  const before = hn0.filter(x => x[1] < ml).map(x => x[0]), after = hn0.filter(x => x[1] > ml).map(x => x[0]);
  info(`H3 middle heading at line ${ml}; before (${before.length}): ${before.join(' ')}; after (${after.length}): ${after.join(' ')}`);
  res(asc(before) && asc(after), `(d)(ii) H3 before the middle heading ascending ${asc(before)}; after it ascending ${asc(after)}`);
});
};
```

r-29-main.cjs (426 B, sha256 13909aa961fd96afd616d42e5c0b1bd0fb5c7993a7bb55c2b530474cd97d1e54)
```
// Main file of the attempt-2 byte check: requires the parts and runs them once, in order.
'use strict';
const lib = require('./r-23-lib.cjs');
require('./r-24-first-a.cjs')();
require('./r-25-first-b.cjs')();
require('./r-26-first-c.cjs')();
require('./r-27-second.cjs')();
require('./r-28-third.cjs')();
console.log(`SUMMARY passes ${lib.tally.passes} fails ${lib.tally.fails}`);
process.exitCode = lib.tally.fails ? 1 : 0;
```

r-30-check-output.txt (137 lines, whole)
```
INFO base README: 123 lines, 7800 bytes, sha256 0fab409de34bd3fa0b900b8e9634a5cc565f886177cb2d7ce50690da1661ce73, CR present false
INFO head README: 134 lines, 8891 bytes, sha256 3e5897f2f56305185d9c2ec9d93bdb84d9a256eb6e4b7535248db6b31cdb8259, CR present false
INFO base QUICKSTART: 134 lines, 9928 bytes, sha256 2116f7895eb240c020f4002ba4caf0718011e7dabd2cc3cd4954ae3f7e11caeb, CR present false
INFO head QUICKSTART: 159 lines, 11573 bytes, sha256 c6962f20ebb214c91f3abf3724e74d52a6ef46eb811fe9f2fc9d61fc6b153ad6, CR present false
INFO base KL: 583 lines, 283241 bytes, sha256 0268dd578aa147a2a0f754527f2cc11f50357baf790c3edfad75342fe773546a, CR present false
INFO head KL: 634 lines, 302575 bytes, sha256 e54c292207cbae2756c7842c01052b8446e3aaebc3ae0f6c8645f496b464af64, CR present false
PASS merge-base(BASE, HEAD) = 7f366ca6c2423c1c96e935acf405cc5b39f17f74
PASS commits in BASE..HEAD = 1
PASS files in diff: KNOWN-LIMITATIONS.md, QUICKSTART.md, README.md
PASS numstat KNOWN-LIMITATIONS.md: 78 added 27 removed; budget 85/30 (at most); within=true exact=false
PASS numstat QUICKSTART.md: 133 added 108 removed; budget 133/108 (exact); within=true exact=true
PASS numstat README.md: 58 added 47 removed; budget 58/47 (exact); within=true exact=true
PASS diff headers 3: diff --git a/KNOWN-LIMITATIONS.md b/KNOWN-LIMITATIONS.md | diff --git a/QUICKSTART.md b/QUICKSTART.md | diff --git a/README.md b/README.md
PASS QUICKSTART head figures: 159 lines, 11573 bytes, c6962f20ebb214c91f3abf3724e74d52a6ef46eb811fe9f2fc9d61fc6b153ad6 vs 159/11573/c6962f20...
INFO composed QUICKSTART: 159 lines, 11573 bytes, sha256 c6962f20ebb214c91f3abf3724e74d52a6ef46eb811fe9f2fc9d61fc6b153ad6
PASS QUICKSTART head equals ADV-2026-12-17-52 item 5's page (draft section 1 fence + ADV-2026-12-17-41 items 2, 3), byte for byte; first diff none
PASS QS A41 item 2: Old at head 0, New at head 1
PASS QS A41 item 3: Old at head 0, New at head 1
PASS README head figures: 134 lines, 8891 bytes, 3e5897f2f56305185d9c2ec9d93bdb84d9a256eb6e4b7535248db6b31cdb8259 vs 134/8891/3e5897f2...
INFO README at BASE equals README at 8a3f6cf1 (the map's TIP): true
INFO composed README: 134 lines, 8891 bytes, sha256 3e5897f2f56305185d9c2ec9d93bdb84d9a256eb6e4b7535248db6b31cdb8259
PASS README head equals BASE with R1-R7 composed from the filed fences, byte for byte; first diff none
PASS R1 section found at head 1 time(s)
PASS R2 section found at head 1 time(s)
PASS R3 section found at head 1 time(s)
PASS R7 fence found at head 1 time(s)
PASS A40 item 1 Old at head: 0
PASS A49 item 10 Old at head: 0
PASS R4 Old at head: 0
PASS R5 Old at head: 0
PASS R6 Old at head: 0
PASS base opening line at head: 0
PASS K2 Old "**On `main` (not the v0.1.0 artifact above).**" at BASE-composition 6 (ruled 6); at head 0
PASS K2 New "**In v0.2.0 (not in the v0.1.0 artifact above).**" at head 8
PASS K2 Old "**Per-platform support levels on `main` (not the v0.1.0 artifact above).**" at BASE-composition 1 (ruled 1); at head 0
PASS K2 New "**Per-platform support levels in v0.2.0 (not in the v0.1.0 artifact above).**" at head 1
PASS K2 Old "On `main` (not the v0.1.0 artifact above), the map's own load" at BASE-composition 1 (ruled 1); at head 0
PASS K2 New "In v0.2.0 (not in the v0.1.0 artifact above), the map's own load" at head 1
PASS K2 Old "On main, fixed by export-current-view-after-unreported-fit:" at BASE-composition 1 (ruled 1); at head 0
PASS K2 New "In v0.2.0, fixed by export-current-view-after-unreported-fit:" at head 1
PASS consult second fence under Words: 867 bytes, sha256 (no final newline) 41d53a78078ea37f1f90807b23e113dc8e8e00904377697fcdbb1baa462c52a8
INFO ADV-2026-12-17-52 item 2 sentence: "For a Clear the filter recorded is none, so the earlier view's tiles are asked for unfiltered."; count at BASE 1
INFO composed KL: 634 lines, 302575 bytes, sha256 e54c292207cbae2756c7842c01052b8446e3aaebc3ae0f6c8645f496b464af64
PASS KNOWN-LIMITATIONS head equals BASE with K1-K10 and ADV-2026-12-17-52 items 1-3, 6 composed from the filed fences, byte for byte; first diff none
PASS K1 opening (ADV-49 item 1) then its comment (ADV-52) then empty line then item 1, at head
PASS K3 item 4 sentence after its anchor with one space each side: 1
PASS item 4 comment ends with the ADV-52 fence then " -->"
PASS K4 item 9 paragraph, empty line before, ADV-52 comment after, then empty line and item 10: whole line found at head 1 time(s), at head line 140; neighbour ok true
PASS K5 item 14 paragraph, comment, then item 15: whole line found at head 1 time(s), at head line 188; neighbour ok true
PASS K6 New at head 1, Old at head 0
PASS K6 comment after the item 42 paragraph: whole line found at head 1 time(s), at head line 240; neighbour ok true
PASS K7 Found 2026-11-16 paragraph with its comment: whole line found at head 1 time(s), at head line 249; neighbour ok true
PASS K8 middle heading, empty line, ADV-49 item 2 lines, empty line, item 17
PASS K9 item 68 additions after its anchor, ending the line: 1
PASS item 68 comment: sentence, one space, the Comment heading's second fence, then " Not examined:": 1
PASS item 68 comment ends with the ADV-52 "one sentence more" fence then " -->"
PASS K10 item 91 with empty line before and its comment after: 1
PASS K10 item 92 with empty line before and its comment after: 1
PASS K10 item 93 with empty line before and its comment after: 1
PASS K10 item 94 with empty line before and its comment after: 1
PASS K10 item 95 with empty line before and its comment after: 1
PASS K10 item 96 with empty line before and its comment after: 1
PASS K10 item 97 with empty line before and its comment after: 1
PASS K10 item 98 with empty line before and its comment after: 1
PASS file ends with item 98 and its comment
PASS old title at head: 0
PASS old heading at head: 0
PASS old italic at head: 0
PASS old opening at head: 0
PASS item 93 Old at head: 0
PASS item 98 Old at head: 0
PASS K6 Old at head: 0
PASS ADV-36 item 4 paragraph (replaced by ADV-49 item 3) at head: 0
PASS ADV-36 item 1 opening line 3 at head: 0
PASS ADV-36 italic line at head: 0
PASS ADV-36 item 94 line 2 at head: 0
INFO row_scope_sentence map's-extent arm format string (joined): "row scope: the map's extent when Export interactive map… was clicked (xmin {}, ymin {}, xmax {}, ymax {}) — not the whole file"
PASS ADV-49 item 4 New fence quoted spans: 2
PASS span "the map's extent when Export interactive map… was clicked" in the format string: true
PASS span "not the whole file" in the format string: true
INFO BASE numbers (74): 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 29 42 44 85 17 18 19 20 21 22 23 24 25 26 27 28 30 31 32 33 34 35 36 37 38 39 40 41 45 46 47 51 52 53 54 55 56 57 58 59 60 61 62 64 65 66 67 68 69 70 71 72 73 74 75 76 77 88
INFO HEAD numbers (82): 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 29 42 44 85 17 18 19 20 21 22 23 24 25 26 27 28 30 31 32 33 34 35 36 37 38 39 40 41 45 46 47 51 52 53 54 55 56 57 58 59 60 61 62 64 65 66 67 68 69 70 71 72 73 74 75 76 77 88 91 92 93 94 95 96 97 98
PASS (i) head numbers in file order = BASE's in the same order followed by 91..98: true
INFO level-2 headings at head: 261 "## In v0.2.0, since v0.1.0"
INFO middle heading at head line 261: "## In v0.2.0, since v0.1.0"
INFO before (20): 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 29 42 44 85
INFO after (62): 17 18 19 20 21 22 23 24 25 26 27 28 30 31 32 33 34 35 36 37 38 39 40 41 45 46 47 51 52 53 54 55 56 57 58 59 60 61 62 64 65 66 67 68 69 70 71 72 73 74 75 76 77 88 91 92 93 94 95 96 97 98
PASS (ii) before the middle heading ascending true; after it ascending true
INFO H2 KL: 646 lines, 308917 bytes, sha256 ac1472e11fbff368f7c0e4e9f407af7d51d27638c9eae567bac9e4e795b24f3a, CR present false
PASS parent of H2 = d6391b005213373f79e663491004fde634a715d9
PASS files changed by the second commit (d6391b00..a6f8a7ad): KNOWN-LIMITATIONS.md
INFO numstat d6391b00..a6f8a7ad: 14 2 KNOWN-LIMITATIONS.md
PASS -30 item 99 fence: 2 lines, 1092 bytes, sha256 5635829c1266d1d060d8eaf792111077e972f5b3ef07e7db086ceb712ff52e68 vs ruled 2/1092/5635829c
PASS -30 item 99 fence absent from the d6391b00 file: count 0
PASS -30 item 100 fence: 2 lines, 1452 bytes, sha256 c2651726d6ccea793c6c1e5cffb26d8d80a7c98ea37be228e2d39d82a7fb3de3 vs ruled 2/1452/c2651726
PASS -30 item 100 fence absent from the d6391b00 file: count 0
PASS -30 item 101 fence: 2 lines, 1525 bytes, sha256 f40c0af6d6a2cd9c9bfe4535c599d0ef891920487c220a42ccfd1d2f32d762f8 vs ruled 2/1525/f40c0af6
PASS -30 item 101 fence absent from the d6391b00 file: count 0
PASS -30 item 9 sentence fence: 1 lines, 313 bytes, sha256 4099e840f9e4460a887d304d0668af98ea048833883fdf1977c01c61609279f4 vs ruled 1/313/4099e840
PASS -30 item 9 sentence fence absent from the d6391b00 file: count 0
PASS -30 item 9 comment text fence: 1 lines, 365 bytes, sha256 f8e67e62b82ff7d3df656ffff9cc6988fa31806aab4d9c8fd88bbb2de6b94506 vs ruled 1/365/f8e67e62
PASS -30 item 9 comment text fence absent from the d6391b00 file: count 0
PASS -30 items 99-101 comment line fence: 1 lines, 528 bytes, sha256 036a96131f064f610295c7a45123c60331b5d4070a6f7caac36bc879d7d37768 vs ruled 1/528/036a9613
PASS -30 items 99-101 comment line fence absent from the d6391b00 file: count 0
PASS item 9 ending found once in the d6391b00 file: lines ending with it 1, occurrences 1
PASS that line begins with the label "In v0.2.0": "   **In v0.2.0 (not in the v0.1.0 artifa"
INFO composed a6f8a7ad KL: 646 lines, 308917 bytes, sha256 ac1472e11fbff368f7c0e4e9f407af7d51d27638c9eae567bac9e4e795b24f3a
PASS (a) KNOWN-LIMITATIONS.md at a6f8a7ad equals the d6391b00 file with ADV-2026-12-18-30 items 1 to 3 entered, byte for byte; first diff none
PASS a6f8a7ad KL at ADV-2026-12-18-30 item 4's figures: 646 lines, 308917 bytes, ac1472e11fbff368f7c0e4e9f407af7d51d27638c9eae567bac9e4e795b24f3a, CR false vs 646/308917/ac1472e1.../no CR
INFO H3 KL: 654 lines, 313472 bytes, sha256 d640e1ac6d0e63ab26bc3a469ac2ab148f3a6dfe11fbc1f7524851ae1643a733, CR present false
PASS parent of H3 = a6f8a7adbe85b07281ec5cf146ae7c13322f8533
PASS commits in BASE..H3 = 3
PASS merge-base(BASE, H3) = BASE
PASS (f) files changed by the third commit (a6f8a7ad..fd0eb20d): KNOWN-LIMITATIONS.md
PASS (f) files changed by the second commit (d6391b00..a6f8a7ad): KNOWN-LIMITATIONS.md
INFO numstat a6f8a7ad..fd0eb20d: 8 0 KNOWN-LIMITATIONS.md
PASS (e) README.md at fd0eb20d equals at d6391b00: true
PASS (e) QUICKSTART.md at fd0eb20d equals at d6391b00: true
INFO numstat BASE...H3: 98 27 KNOWN-LIMITATIONS.md | 133 108 QUICKSTART.md | 58 47 README.md
PASS (g) numstat KNOWN-LIMITATIONS.md over BASE...H3: 98 added 27 removed; Amendment 5 item 3 at most 110/30
PASS numstat QUICKSTART.md over BASE...H3: 133/108 (form 133/108)
PASS numstat README.md over BASE...H3: 58/47 (form 58/47)
PASS -33 item 102 fence: 2 lines, 2718 bytes, sha256 be4e27df1b283e76b35d5aca605fc3043556023576bbf34237a070eae891ac19 vs ruled 2/2718/be4e27df
PASS -33 item 102 fence absent from the a6f8a7ad file: count 0
PASS -33 item 103 fence: 2 lines, 847 bytes, sha256 604caff059aafa086d95fea3bca5f222c38a1154b924a95dad8dbaa7708968f2 vs ruled 2/847/604caff0
PASS -33 item 103 fence absent from the a6f8a7ad file: count 0
PASS -33 items 102-103 comment line fence: 1 lines, 492 bytes, sha256 b72785f73ce57a4dde511fbd6df8123be05561b7034296798f805117502122a2 vs ruled 1/492/b72785f7
PASS -33 items 102-103 comment line fence absent from the a6f8a7ad file: count 0
INFO composed fd0eb20d KL: 654 lines, 313472 bytes, sha256 d640e1ac6d0e63ab26bc3a469ac2ab148f3a6dfe11fbc1f7524851ae1643a733
PASS (b) KNOWN-LIMITATIONS.md at fd0eb20d equals the a6f8a7ad file with ADV-2026-12-18-33 items 1 and 2 entered, byte for byte; first diff none
PASS (c) fd0eb20d KL at ADV-2026-12-18-33 item 3's figures: 654 lines, 313472 bytes, d640e1ac6d0e63ab26bc3a469ac2ab148f3a6dfe11fbc1f7524851ae1643a733, CR false vs 654/313472/d640e1ac.../no CR
PASS fd0eb20d file ends with item 103, its comment line and one newline
INFO H3 numbers (87): 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 29 42 44 85 17 18 19 20 21 22 23 24 25 26 27 28 30 31 32 33 34 35 36 37 38 39 40 41 45 46 47 51 52 53 54 55 56 57 58 59 60 61 62 64 65 66 67 68 69 70 71 72 73 74 75 76 77 88 91 92 93 94 95 96 97 98 99 100 101 102 103
PASS (d)(i) H3 numbers in file order = BASE's in the same order followed by 91..103: true
INFO H3 middle heading at line 261; before (20): 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 29 42 44 85; after (67): 17 18 19 20 21 22 23 24 25 26 27 28 30 31 32 33 34 35 36 37 38 39 40 41 45 46 47 51 52 53 54 55 56 57 58 59 60 61 62 64 65 66 67 68 69 70 71 72 73 74 75 76 77 88 91 92 93 94 95 96 97 98 99 100 101 102 103
PASS (d)(ii) H3 before the middle heading ascending true; after it ascending true
SUMMARY passes 109 fails 0
```

The diff against r-03: D:/wt-data/docsonly-gate-1218/r/r-32-diff-r03-vs-new.txt (sha above), whole.
```
--- D:/wt-data/docsonly-gate-1218/r/r-03-check.cjs	2026-12-18 14:06:31.256746000 +0100
+++ /dev/fd/63	2026-12-18 18:38:59.000000000 +0100
@@ -1,12 +1,14 @@
-// Reviewer's own byte check, docs-only piece on release/v0.2. Read-only: git show/diff/rev-list, file reads.
+// Reviewer's own byte check, docs-only piece on release/v0.2, attempt 2: shared constants and helpers. Read-only: git show/diff/rev-list, file reads.
 'use strict';
 const { execFileSync } = require('child_process');
 const fs = require('fs');
 const crypto = require('crypto');
 const REPO = 'D:/wt/docsonly';
-const REC = 'D:/wt/read-main-1218zo';
+const REC = 'D:/wt/read-main-665a7b5d';
 const BASE = '7f366ca6c2423c1c96e935acf405cc5b39f17f74';
 const HEAD = 'd6391b005213373f79e663491004fde634a715d9';
+const H2 = 'a6f8a7adbe85b07281ec5cf146ae7c13322f8533';
+const H3 = 'fd0eb20ded37647cf2f9832a3c2434c075263533';
 const D = 'state/directives/';
 const A34 = D + '2026-12-17-advisor-ruling-adv-2026-12-17-34-the-readme-on-release-v0-2-three-sections-and-three-spans-and-what-comes-next-on-main.md';
 const A36 = D + '2026-12-17-advisor-ruling-adv-2026-12-17-36-known-limitations-on-release-v0-2-part-a-words-part-b-four-fault-items-part-c-the-check.md';
@@ -15,12 +17,14 @@
 const A48 = D + '2026-12-17-advisor-ruling-adv-2026-12-17-48-the-part-b-draft-taken-item-98-with-one-replacement-a-clause-of-46-withdrawn-row-34-graded-s2.md';
 const A49 = D + '2026-12-17-advisor-ruling-adv-2026-12-17-49-the-two-runs-of-the-clause-check-answered-the-words-corrected-no-further-reading-a-node-for-the-merge-after-the-tag.md';
 const A52 = D + '2026-12-17-advisor-ruling-adv-2026-12-17-52-the-docs-only-pieces-seven-open-points-ruled-every-comment-line-in-full.md';
+const A30 = D + '2026-12-18-advisor-ruling-adv-2026-12-18-30-the-words-of-v0-2s-limitation-items-99-to-101-and-a-sentence-under-item-9.md';
+const A33 = D + '2026-12-18-advisor-ruling-adv-2026-12-18-33-the-words-of-v0-2s-limitation-items-102-and-103-item-31-unchanged-the-workers-third-commit.md';
 const QSD = 'state/drafts/2026-12-17-v0-2-docs-only-piece-quickstart-for-v0-2-0-architect-draft.md';
 const PBD = 'state/drafts/2026-12-17-v0-2-docs-only-piece-known-limitations-part-b-items-95-to-98-architect-draft.md';
 const CON = 'state/consults/2026-11-22-untiled-reissue-mint-window-v0-2-line-architect-draft-2.md';
 
-let fails = 0, passes = 0;
-function res(ok, msg) { console.log((ok ? 'PASS ' : 'FAIL ') + msg); if (ok) passes++; else fails++; }
+const tally = { fails: 0, passes: 0 };
+function res(ok, msg) { console.log((ok ? 'PASS ' : 'FAIL ') + msg); if (ok) tally.passes++; else tally.fails++; }
 function info(msg) { console.log('INFO ' + msg); }
 function git(args) { return execFileSync('git', ['-C', REPO, ...args], { maxBuffer: 1 << 28 }).toString('utf8'); }
 function show(rev, p) { return git(['show', rev + ':' + p]); }
@@ -45,7 +49,16 @@
   return 'none';
 }
 function section(name, fn) { try { fn(); } catch (e) { res(false, `${name}: exception ${e.message}`); } }
+function nums(t) { return t.split('\n').map((l, i) => { const m = l.match(/^(\d+)\. \*\*/); return m ? [+m[1], i + 1] : null; }).filter(Boolean); }
+function asc(a) { return a.every((v, i) => i === 0 || v > a[i - 1]); }
 
+module.exports = { REPO, REC, BASE, HEAD, H2, H3, A34, A36, A40, A41, A48, A49, A52, A30, A33, QSD, PBD, CON,
+  tally, res, info, git, show, sha, nlines, bytes, count, L, fence, inl, rep1, firstDiff, section, nums, asc };
+// First head d6391b00: r-03 sections 1 (range), 2 (QUICKSTART) and 3 (README), unchanged in substance.
+'use strict';
+const { BASE, HEAD, A34, A40, A41, A49, QSD, res, info, git, show, sha, nlines, bytes, count, fence, inl, rep1, firstDiff, section } = require('./r-23-lib.cjs');
+
+module.exports = function runFirstA() {
 const bR = show(BASE, 'README.md'), hR = show(HEAD, 'README.md');
 const bQ = show(BASE, 'QUICKSTART.md'), hQ = show(HEAD, 'QUICKSTART.md');
 const bK = show(BASE, 'KNOWN-LIMITATIONS.md'), hK = show(HEAD, 'KNOWN-LIMITATIONS.md');
@@ -129,7 +142,13 @@
   for (const [tag, t] of [['A40 item 1 Old', o1], ['A49 item 10 Old', fence(A49, 89, 90)], ['R4 Old', spans[0][1]], ['R5 Old', spans[1][1]], ['R6 Old', spans[2][1]],
     ['base opening line', 'What works today is what the last release does: v0.1.0']]) res(count(hR, t) === 0, `${tag} at head: ${count(hR, t)}`);
 });
+};
+// First head d6391b00: r-03 section 4 (KNOWN-LIMITATIONS composition and placement), unchanged in substance.
+'use strict';
+const { BASE, HEAD, A36, A48, A49, A52, PBD, CON, res, info, show, sha, nlines, bytes, count, L, fence, inl, rep1, firstDiff, section } = require('./r-23-lib.cjs');
 
+module.exports = function runFirstB() {
+const bK = show(BASE, 'KNOWN-LIMITATIONS.md'), hK = show(HEAD, 'KNOWN-LIMITATIONS.md');
 // ---- 4. KNOWN-LIMITATIONS
 section('KNOWN-LIMITATIONS', () => {
   const c = n => fence(A52, n, n);
@@ -227,7 +246,13 @@
     ['K6 Old', fence(A49, 54, 54)], ['ADV-36 item 4 paragraph (replaced by ADV-49 item 3)', fence(A36, 53, 53)], ['ADV-36 item 1 opening line 3', L(A36)[15]], ['ADV-36 italic line', L(A36)[46]], ['ADV-36 item 94 line 2', L(A36)[104]]])
     res(count(hK, t) === 0, `${tag} at head: ${count(hK, t)}`);
 });
+};
+// First head d6391b00: r-03 sections 5 (row_scope_sentence spans) and 6 (list numbers 91..98), unchanged in substance.
+'use strict';
+const { BASE, HEAD, A49, res, info, show, fence, section } = require('./r-23-lib.cjs');
 
+module.exports = function runFirstC() {
+const bK = show(BASE, 'KNOWN-LIMITATIONS.md'), hK = show(HEAD, 'KNOWN-LIMITATIONS.md');
 // ---- 5. row_scope_sentence spans
 section('row_scope', () => {
   const src = show(HEAD, 'frontends/shell/src-tauri/src/publish.rs').split('\n');
@@ -267,6 +292,113 @@
   info(`after (${after.length}): ${after.join(' ')}`);
   res(asc(before) && asc(after), `(ii) before the middle heading ascending ${asc(before)}; after it ascending ${asc(after)}`);
 });
+};
+[lines +87 to +187 of the diff are r-27-second.cjs and r-28-third.cjs exactly as given whole above, each line prefixed "+", with one context line, the empty line, between them; then:]
-console.log(`SUMMARY passes ${passes} fails ${fails}`);
-process.exitCode = fails ? 1 : 0;
+[r-28's body, as above]
+// Main file of the attempt-2 byte check: requires the parts and runs them once, in order.
+'use strict';
+const lib = require('./r-23-lib.cjs');
+require('./r-24-first-a.cjs')();
+require('./r-25-first-b.cjs')();
+require('./r-26-first-c.cjs')();
+require('./r-27-second.cjs')();
+require('./r-28-third.cjs')();
+console.log(`SUMMARY passes ${lib.tally.passes} fails ${lib.tally.fails}`);
+process.exitCode = lib.tally.fails ? 1 : 0;
```
(Disclosure: the last hunk of r-32 is shortened in the two bracketed places. Those lines are the r-27 and r-28 text given whole above, each with a "+" prefix. The file in my folder holds every line.)

## Check 2. Each clause of items 99 to 103 and of the item 9 sentence

The answer for each clause comes from my own reading of the code at fd0eb20d, by symbol, or of the result logs. I did not take any answer from a draft's table.

Item 99 (8 clauses, 8 true):

| # | Clause (paraphrase) | Answer | Behind it |
|---|---|---|---|
| 1 | Sitting of 2026-11-26: two saves, the message after the first only, nothing at the second | true | AD1 row, check 3 |
| 2 | The second save is made all the same | true | `project/saveProject.ts` saver. After `saved.add`, a save skips `pickFolder` and calls `deps.save(dataset, null, workspace)`. |
| 3 | No folder picker after the first save | true | Same saver: `pickFolder` runs only when `!saved.has(dataset)`. |
| 4 | Writes `project.spatial` again, whole, with filter, cards, style and view as they are | true | `App.tsx` `handleSaveProject` sends filter, `viewClauses`, style and `currentView`. `kernel/src/project/mod.rs` `save_project` writes the whole text with `replace(&folder, text.as_bytes())`. `PROJECT_FILE_NAME` is "project.spatial". `/save` is `actionRegistry.ts` "project.save" (command "save") → `StudioLayout` → `onSaveProject`. |
| 5 | The same lines leave the strip unchanged and give a screen reader nothing new | true | `App.tsx` slot "attention.canvasRefusal": `shownSaveNotices.map` renders `div.save-notice role="alert"`, keyed by index. The same texts re-render the same text nodes. |
| 6 | A refused save, or one with different lines, changes the strip | true | `setSaveNotices` with new texts. The saver's error branch returns `FOLDER_HOLDS_PROJECT_NOTICE` or `notSavedNotice`. |
| 7 | A click while a save runs is dropped | true | Saver `if (inFlight) return null`. `handleSaveProject` acts only `if (texts !== null)`. |
| 8 | The Console lists a `save_project` entry, `ok` once the file is written | true | `skp/client.ts` `saveProject` → `call("save_project")` → `consoleRecorder.record` / `resolveOk` after `invoke` returns. The kernel returns after `replace`. `ConsolePanel` class-a shows `vm.outcome`. |

Item 100 (11 clauses, 11 true):

| # | Clause | Answer | Behind it |
|---|---|---|---|
| 1 | Sitting: pressed Ctrl+R instead of restarting; saw an already-open line or words like it | true as far as it goes (it says less; check 3) | AD2 row of 2026-11-26 |
| 2 | A reload starts the window afresh: no data; it no longer knows the file or the project | true | No `localStorage`, `sessionStorage` or `indexedDB` in `frontends/shell/src` (grep printed nothing). `heldProject` and the workspace are React state. |
| 3 | Nothing closes the earlier open at a reload | true | `src-tauri/src/lib.rs` `.on_page_load` only checks the origin and writes the session log. No reload handling closes anything. |
| 4 | The app still holds the file, and a saved or opened project | true | Kernel `save_project` keeps a `SavedProject { _lock }` on a first save. `open_project` takes `ProjectLock::try_lock`. |
| 5 | A reopen is refused with `skp.project_open_elsewhere`; the message names the project and says it is already open | true | `protocol/skp/src/v0/error.rs` `project_open_elsewhere`: message `format!("{project} is already open")`. Mapped in `kernel/src/project/mod.rs` `OpenFailure::OpenElsewhere`. |
| 6 | The Layers region shows it, with the "Close it where it is open" line | true | `project/openProject.ts` `reopenRefusalPlace`: `heldProject` is null after a reload, so `OPEN_ELSEWHERE_OTHER_NOTICE` is chosen. `AdmissionPanel` `RefusalBlock owner=` sits in slot "region.layers". The string's bytes equal the code's (grep -F count 1 on each side). |
| 7 | The reloaded window cannot close what the earlier one opened | true | `commands.rs` `close_dataset` takes a kernel-minted dataset handle the new page does not have. No other close command is in the command list. |
| 8 | Closing the app frees the project; after a restart it opens | true | `kernel/src/project/store.rs` `ProjectLock` (the doc names E-CRASH-UNLOCK and `kernel/tests/project_lock_crash.rs`). I read the doc and the test name; I did not run them. |
| 9 | Unsaved work is gone; a save never keeps the selection | true | `handleSaveProject` sends `selectionCount` only, for the notice. |
| 10 | The file keeps the last save | true | Nothing writes at a reload (see 3). |
| 11 | Ctrl+R in the installed build has not been checked | true, by the record | No result-log row in r-06 or r-08 checks it. The head walkthrough's Ctrl+R line is a dev arm-switch step. |

Item 101 (12 clauses, 12 true):

| # | Clause | Answer | Behind it |
|---|---|---|---|
| 1 | A file with no covering opens | true | `engine/src/dataset.rs` open: covering is None and the open succeeds |
| 2 | So does one naming a missing column | true | `covering_unusable_reason` / `CoveringFinding::detail` `Absent` → covering None |
| 3 | The first request is from anywhere and is not refused | true | `candidateArmSession.ts` `issueUntiledQuery` sends bbox null. `engine/src/stream.rs` checks `covering()` only `if let Some(view) = q.bbox` |
| 4 | At most 10,000 rows; the map draws no others | true | `UNTILED_FIRST_LOOK_ROW_LIMIT = 10_000` (`tileGridConstants.ts`); tiles are refused (5) |
| 5 | Each tile request is refused with `engine.no_covering_bbox` | true | `tileViewportStreamManager.ts` `mintAndStart` sends a bbox. Kernel `viewport_query_mint` returns `NoCoveringBbox` before a handle. `skp.rs` `error_of` maps it to "no_covering_bbox". |
| 6 | Console, one entry per tile asked for, and the session log | true | Each mint calls `viewportQuery` → `call` → `consoleRecorder.record` / `resolveRefused`. No requeue: `RETRYABLE_ENGINE_CODE` is "engine.connections_exhausted" only. `logMintRefused` writes "tile-stream-mint-refused". |
| 7 | Not on the map or the strip | true | The catch branch drops the tile and calls `onTileDropped`, which only syncs and emits status. No `setCanvasRefusal` on the candidate arm. `DEFAULT_RESIDENCY_ARM` is "candidate"; the baseline arm is reached only through the dev e2e hook. |
| 8 | A pan or zoom brings no more rows; each new tile is refused the same way | true | Same path, with the frame from the first look |
| 9 | The status bar can say "Filling has finished … some areas were not loaded …" | true | `onTileDropped` adds nothing to `failedCoveringTerminals`. `settledState` then gives "settled-partial" → `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT`. The bytes equal the KL quote (r-35 against r-36). |
| 10 | Sitting of 2026-12-06: a line drawn, the error in the Console alone | true | P5 row, check 3 |
| 11 | Apply or Clear asks again for ≤10,000 rows from the filter's matches | true | `App.tsx` `applyFilter` → `requestViewport(null, filter)` → `reissueUnrestricted` → `issueUntiledQuery` with the limit |
| 12 | A file rewritten with a usable covering is not refused this way | true | The refusal exists only when `covering()` is None |

The item 9 sentence (3 clauses, 3 true): what is refused is each tile request; it shows in the Console and not on the map; at most 10,000 rows. The evidence is the same as item 101 clauses 2 and 5–7, and 4.

Item 102 (16 clauses, 16 true):

| # | Clause | Answer | Behind it |
|---|---|---|---|
| 1 | An empty Polygon, empty rings, or an empty MultiPolygon stops each request that reads it | true | `engine/src/wkb.rs` `push_wkb` of both polygon builders: "polygon with zero rings" / "part … has zero rings". `read_ring` refuses fewer than 4 positions. The MultiPolygon builder refuses "MultiPolygon with zero parts". |
| 2 | The open is not stopped; it reads no geometry | true | `dataset.rs` queries are metadata, schema, covering stats and `LIMIT 0`. `push_wkb` is called only from `stream.rs` (and tests). |
| 3 | The request stops at the row with `engine.wkb` and reads no row after | true | `stream.rs` row loop: `pending.builder.push_wkb(wkb)?` returns out of the loop. `error_of` gives "wkb". |
| 4 | Parts end by size; parts already sent arrive; rows since the last part are not sent | true (see note N1) | `flush` runs at `TARGET_BATCH_BYTES` / `FIRST_TARGET_BATCH_BYTES` via `cut_reason`. `pending` is not flushed on the error. |
| 5 | Met before any part → no row arrives | true | Same |
| 6 | The first request with no filter: ≤10,000 rows from anywhere, so a file of ≤10,000 rows always meets the row; reopening meets it again | true | bbox null; limit 10,000 |
| 7 | None arrived → nothing drawn, a pan or zoom loads nothing, the "Reopen the file" sentence | true | `candidateArmSession.ts` untiled terminal: `latestUnionedExtent` is set only from a batch, so `establishFrameFromExtent(null)` gives no frame. "candidate-first-look-failed" with `frame: false` → `FIRST_LOOK_FAILED_NO_FRAME_TEXT`. The bytes equal the KL quote. |
| 8 | Some arrived → drawn; "part of this view failed to load"; a pan or zoom asks for tiles | true | The branch `manager.gridFrame !== null && untiledRowsSeen > 0` gives "partial-failure" → `SETTLED_PARTIAL_FAILURE_TEXT`. The bytes are equal. |
| 9 | A tile reads rows whose box meets it; a missing box or value is read by no tile | true | `stream.rs` predicate `{xmin} <= ? AND {xmax} >= ? …`. A NULL comparison is not true, so the row is excluded. |
| 10 | A tile reading no such row is not stopped | true | Same |
| 11 | All tiles ended, one stopped → the same sentence | true | `onTerminal` (not Completed) → `failedCoveringTerminals` → "settled-partial-failure" |
| 12 | The code and text go to the session log; not on the map, the strip or the Console; the Console entry reads `ok` | true | The refusal arrives as a data-plane terminal (`kernel/src/lib.rs` uses `terminal_detail_of`, "code: message"). It is logged by "candidate-tile-terminal" / "candidate-untiled-terminal". `viewport_query` had already returned a handle → `resolveOk`. No `setCanvasRefusal` on the candidate arm. |
| 13 | A filter that leaves the rows out stops nothing | true | The filter is in the query, so the rows are not produced |
| 14 | A file rewritten without such rows is not refused this way | true | |
| 15 | EWKB Z in a Polygon-only file stops in the same way; the refusal speaks of the EWKB flags and names no type | true | `PolygonBuilder::push_wkb`: `raw_type & EWKB_FLAGS` (SRID, Z and M flags) → "EWKB flags (SRID/Z/M) present; …", with no type number |
| 16 | The advisor's second sentence | true | 8 of 8 rows, below |

ADV-33 item 4, the advisor's two sentences:
- The first sentence (EWKB) is clause 15 above: true.
- The second sentence holds, by the code, for each item 31 row that stops a stream. Each row's refusal is an `EngineError::Wkb`, returned by `?` inside the same `stream.rs` row loop, before the pending part is flushed. Each takes the same terminal path: the session log, and the Console `ok`.

| Item 31 row | Where it is refused | Holds |
|---|---|---|
| (1) Point row under the MultiPolygon encoding | MultiPolygon `push_wkb` `other =>` arm | holds |
| (2) Line row under the MultiPolygon encoding | Same arm | holds |
| (3) MultiPolygon row in a Polygon-only file | Polygon `push_wkb` `raw_type != WKB_POLYGON` | holds |
| (4) Polygon row in a Point-only file | Point builder `push_wkb` `raw_type != WKB_POINT` | holds |
| (5) Point row in a LineString-only file | LineString builder `push_wkb` type check | holds |
| (6) Empty Point (NaN) | Point builder `x.is_nan() \|\| y.is_nan()` | holds |
| (7) Line with fewer than 2 positions | `read_line` `n_pts < 2` | holds |
| (8) Null geometry | `stream.rs` `binary_value` → `Wkb("row … has a null geometry")`, in the same loop before `push_wkb` | holds |

Item 103 (6 clauses, 6 true):

| # | Clause | Answer | Behind it |
|---|---|---|---|
| 1 | `geo` is read as JSON at open | true | `dataset.rs` open calls `GeoMeta::parse(&geo_json)` |
| 2 | The parser reads no NaN, Infinity or -Infinity | true | ADV-33 item 9, below |
| 3 | Refused at open with `engine.geo_metadata`; the message says `geo` is not JSON | true | `engine/src/geoparquet.rs` `GeoMeta::parse` maps any `serde_json::from_str` error to `GeoMetadata("`geo` is not JSON: {e}")`. `error_of` gives "geo_metadata". |
| 4 | The Layers region shows it; the Console lists the open as refused | true | `AdmissionPanel` state "refused" → `RefusalBlock`, in "region.layers". `openDataset` → `call` → `resolveRefused`; Console class-a shows "refused". |
| 5 | `null` in the bbox member is not refused; a member without 4 or 6 numbers is read as absent | true | `geoparquet.rs` `parse_bbox_member`: `filter_map(Value::as_f64)` drops the nulls; on a length mismatch it returns None |
| 6 | Rewritten with numbers, or with no bbox, it is not refused for it | true (scoped "for it") | A numeric bbox can still meet `dataset.rs` `convict_or_record` / `inside_crs84_domain`. That is another reason, which the sentence's "for it" leaves out. |

ADV-33 item 9, how I know the parser clause:
- The parser is `serde_json::from_str`. Cargo.lock pins serde_json 1.0.151. engine/Cargo.toml has `serde_json = "1"` with no feature, and my grep found no `arbitrary_precision` or similar there.
- serde_json parses strict JSON (RFC 8259), whose grammar has no NaN or Infinity tokens. A value starting with `N` or `I` is "expected value", and a `-` not followed by a digit is "invalid number". This is my knowledge of the crate; I did not read its source in this gate. No test in this tree asserts it (grep for NaN and Infinity in engine/src/geoparquet.rs, engine/src/dataset.rs and engine/tests found none on this path).
- The platform run report (state/consults/2026-12-18-platform-run-unusual-geoparquet-files.md, table rows d_geo_bbox_nan_tokens and d_geo_bbox_infinity_tokens) shows exactly those two messages, "expected value" and "invalid number". By ADV-2026-12-18-31 that report is a lead, not gate evidence, so I cite it only as agreeing.

Totals: clauses true 56 of 56 (8 + 11 + 12 + 3 + 16 + 6).

## Check 3. The sitting sentences

- Item 99, against AD1 (2026-11-26), from the result log in r-08 (the human's answer, line 10 of that block). The answer, verbatim excerpt: "it saved, the message appeared after the first save only, the file is there, everything is clear beside the 2 saves and the fact that after the 2nd save nothing happens." The sentence (two saves, the message after the first only, nothing at the second) says the same, no more and no less. Holds.
- Item 100, against AD2 (2026-11-26), from the same answer line. Verbatim excerpt: "I saw a line about changed data when i didn't restart the app but i just CTRL+R. Also i saw the line, the project is already opened or something similar." The sentence gives the Ctrl+R in place of a restart, and the already-open line "or words like it". It leaves out the "line about changed data". ADV-2026-11-26-06 item 5 (Finding B) names both lines. **It says less than its answer → to the advisor.**
- Item 101, against P5 (2026-12-06), from r-08's P5 row. Verbatim excerpt: "There's a line rendered. Error just in the Console: engine.no_covering_bbox". The sentence (a line drawn, the error in the Console alone) says the same. Holds.

Total: 2 of 3.

The other changes in ADV-30 item 5, read against state/consults/2026-12-18-docs-only-piece-after-the-sitting-on-release-v0-2-items-99-to-101-architect-draft.md (on main):

| Change | Holds | What I found |
|---|---|---|
| The answers are in the advisor's words | holds | The three sitting sentences carry no quotation of the human. The draft had quoted words. |
| Item 99 drops the Console-heading and text-editor sentences | holds | "its heading counts each save" and "Opened in a text editor" are absent at the head |
| Item 99: "After an open's first save is confirmed" → "After the first save"; "the clauses" → "its cards" | holds | Both are as listed |
| Item 100's first sentence says what the human did and saw | holds | |
| Item 100's last sentence is new | holds | The draft ends at "keeps what the last save wrote" |
| Item 101's head line is shorter | holds | |
| Item 101 drops "opening the file again" | holds | |
| The item 9 sentence also names the file whose covering names a missing column | holds | |

Differences that ADV-30 item 5 does not list: in item 100 the draft's "The project is held by the app itself, and" was dropped, and the "If the window had saved…" sentence was merged into the one before. In item 101, "in the Activity region" was dropped. These are the advisor's own fence text (check 1 proves the bytes), so they are not a fault.

## Check 4. Fault rows

Every item number below is at fd0eb20d.

| Row | Item |
|---|---|
| P1 | 35 |
| P2 | 36 |
| T2 | 38 |
| T4 | 37 |
| V3 | 39 |
| L5 | 98 and 97 (and 7) |
| AC12 | 7 |
| AC5 | 92 |
| Z3 | 93 |
| AD2 (2026-12-05) | 76 and 75 |
| AD1 (2026-11-26), Finding A | 99 |
| AD2 (2026-11-26), Finding B | 100 |
| P5 (2026-12-06) | 101, and the item 9 sentence |

That is 13 rows, each with an item. Items 102 and 103 come from platform-run leads (ADV-31), not from sitting result-log rows.

Part of one row has no item: the "line about changed data" in AD2 (2026-11-26) Finding B is named by no item. Item 76 may be about it (an open refused in words not true of an open), but the answer does not give the line's words, so I cannot say. **To the advisor.**

## Check 5. QUICKSTART "first vertex"

QUICKSTART's "may add after `@` the coordinates of its first vertex": **true**.
- `frontends/shell/src/canvas/pick.ts` `resolvePick`: `anchor = batch.parts[row][0][0][0]`, that is the first part, its first ring, its first position, or null when empty.
- `decodeBatch.ts` `ResidentBatch.parts` holds "`[x, y]` pairs in the dataset's own CRS" (`Ring = Array<[number, number]>`, `Part = Ring[]`).
- The readout prints it after `@` with `toFixed(3)`, and only when the anchor is not null.

## Check 6. Item 7 reading (ADV-28 item 7, D2)

The split's table is state/consults/2026-11-21-operator-sitting-queue-sitting-script-2026-11-24-split-worker-report.md, the table rows marked set B. ADV-2026-12-06-06 item 3 moves twenty of set B to set A: table rows 165–167, 170–180 and 182–187. Set B then holds rows 153–164, 168, 169 and 181.

The twelve statements are table rows 153–164: surfaceRegistry.ts statements at registry lines 294, 301, 308, 315, 329, 336, 343, 350, 357, 364, 371 and 385. They are: Layers, Inspector and Activity show/hide; the Inspector tabs; the Source/Filter expand; the splitter; Navigate/Select; the click mode; changing the selection by click; clearing; Zoom to selection; pinning.

`git grep -F '[P6 placeholder] no API equivalent exists'` at fd0eb20d lists 21 marked statements. All twelve are among them, at the same lines: **12 of 12**.

The count fits item 94:
- Rows 168 and 169 are the two marked "Last click" lines (FeatureTab.tsx, two marked; the third is unmarked).
- Row 181 (the ToolSwitch entry label) is no longer marked at the head (grep found no mark in ToolSwitch.tsx).
- That gives twelve plus two, which is fourteen.

## Check 7. Which first checks carry

The diff is saved:
- Command: `git -C D:/wt/docsonly diff d6391b00… fd0eb20d… > D:/wt-data/docsonly-gate-1218/r/r-34-diff-d6391b00-fd0eb20d.txt`
- Exit code: 0.
- r-34: 39 lines, 17026 B, sha256 f5ca011be2d70f3c37f180db832e1e0faa0018f9fbf7890bad0226a62a69f626.
- Numstat: KNOWN-LIMITATIONS.md 22/2.
- It has two hunks:
  - `@@ -137,8 +137,8 @@`: lines 140 and 141 replaced in place. These are item 9's "In v0.2.0" line with the sentence appended, and its comment with the text entered.
  - `@@ -632,3 +632,23 @@`: items 99–103 appended after item 98's comment. Item 98's lines are context only.

| First check | Carries | Why |
|---|---|---|
| 2 (fault rows) | no | KL gained items; re-done in check 4 |
| 3 (quoted strings) | yes, for the old text | Line 140's old bytes are kept as a prefix (proved by 1(a)), and the appended sentence holds no quote. The new items' quotes were checked here (r-35/r-36 and the two grep -F checks). |
| 4 (QUICKSTART's 13 sentences) | yes | QUICKSTART unchanged (1(e)); item numbers unchanged |
| 5 (the item 98 sentence) | yes | Item 98 untouched |
| 6 (ADV-49 item 11 reads) | yes | Read 1 names line 140, which still begins with the same words. Reads 3, 4 and 6 touch nothing in the diff. Read 7 is re-done as check 6 above. |
| 7 (item 68's comment clauses) | yes | Item 68 untouched |
| 8 (no fourth file) | yes, and holds | 1(f) and 1(g): three files over BASE...H3 |

The new quoted-string checks:
- r-35-kl-status-strings.txt (387 B, sha256 dcf870d378635993f76c8f09d233e656a2c2750d304da792b983192d93d89500): the italic quotes from KL lines 630–660 at the head.
- r-36-code-status-strings.txt (334 B, sha256 dd483b1b73f505d5074c85f2b9157bc45474d0ab3ffe8bcd55f50d7dfd1c7d1d): the residencyStatus.ts constants.
- `comm -23` printed only the "Showing `<N>` features …" template, which is in an older item outside the diff. The three new status sentences are found byte for byte.
- `git grep -c -F` found `"The project was saved."` once and the open-elsewhere line once in the code. The KL head has each once.

## Check 8. Posture

- Posture (a), what docs/09 covers: changes nothing.
- Posture (b), how the data plane admits a consumer (ADR-019/020): changes nothing.
- Posture (c), what the page may call (commands, capabilities/): changes nothing.
- Posture (d), integration binaries: reaches none.

The diff is still three root Markdown files (KNOWN-LIMITATIONS.md, QUICKSTART.md, README.md). Since d6391b00 it changes KL alone. The first report's grep showed that no build input or bundle resource names these files, and no code or config changed since. So the earlier basis stands: no build reads them and no bundle ships them.

## Findings

Correctness: none.
Evidence: none.
Architecture: none.

Documentation. These do not fail the gate. Each goes to the advisor, and I propose no words:
- D1: item 100's sitting sentence leaves out the "line about changed data" in the AD2 (2026-11-26) answer (check 3). The words are the advisor's (ADV-30), not the human's.
- D2: no item names the changed-data line of AD2 (2026-11-26) Finding B (check 4).

Notes. None of these is untrue, none blocks, and they are recorded for the advisor's reading:
- N1, item 102 clause 4: the engine also ends a part at a row cap (`cut_reason` with `policy.max_rows`), and the first part also at `FIRST_BATCH_TIME_BUDGET`. "Whose ends depend on the rows' size" is true, but it is not the only cause. The clauses that follow hold whatever the cause.
- N2: the Console keeps at most `MAX_CONSOLE_ENTRIES = 256` (`console/recorder.ts`). "Lists each save" (item 99) and "one entry for each tile" (item 101) hold until older entries are dropped past that cap. This can be reached in ordinary use after many pans or saves.
- N3, item 103 clause 6: a numeric bbox can still be refused for another reason (`inside_crs84_domain` under `convict_or_record`). The sentence's "for it" excludes that.
- N4: no test in the tree pins the parser clause (ADV-33 item 9).

## Commands of this phase

The ones before the compaction were reconstructed from my notes; I lost their exact text there:
- `git rev-parse HEAD` → r-20 (exit 0)
- `git status --porcelain` → r-21 (exit 0, 0 bytes)
- the records checkout's `git rev-parse HEAD` → r-22 (exit 0)
- seven quoted here-document writes, r-23 to r-29 (exit 0 each)
- the node run → r-30 (exit 0)
- the r-31 diff (exit 0) and the r-32 `diff -u` (exit 1, files differ)
- `cmp` of ADV-28 and ADV-30 at 665a7b5d against the fa36dc45 copies (0 and 0)
- sed reads of ADV-32, ADV-33 and the form's Amendment 5.

**Disclosure:** the command that printed sizes and hashes began with `cd /;`, which breaks the no-cd rule. Every path in it was absolute, so it read the same files.

After the compaction, the commands were:
- read-only `git -C D:/wt/docsonly show|grep fd0eb20d…` reads of the symbols named in check 2 (each exit 0);
- `git -C D:/wt/read-main-665a7b5d show|grep|ls-tree 665a7b5d…` reads of ADV-28 item 7, ADV-2026-12-17-36 item 12, ADV-2026-12-06-06, ADV-2026-11-26-06, the split's table, the platform report, the 99–101 draft, and my first filed gate report (each exit 0);
- `git show fd0eb20d:KNOWN-LIMITATIONS.md > r-33` (exit 0);
- r-34 (exit 0), and r-35/r-36 by grep and sed (exit 0 each, `comm` as above);
- reads of my own r-08, r-06 and r-05;
- the sizes and hashes loop (no cd; exit 0).

Each output that the checks rely on is quoted or summarised in the check above.

My folder's new files, with size and sha256: r-23 to r-32 as above; r-33-h3-KL.md 313472 B, d640e1ac6d0e63ab26bc3a469ac2ab148f3a6dfe11fbc1f7524851ae1643a733; r-34, r-35 and r-36 as above.

## Files read

Piece checkout at fd0eb20d, the parts named by symbol:
- KNOWN-LIMITATIONS.md: whole, saved as r-33; read items 9, 31, 77, 94 and 99–103.
- QUICKSTART.md: lines 61–66.
- frontends/shell/src:
  - App.tsx: `handleSaveProject`, the "attention.canvasRefusal" slot, the "region.layers" slot, `handleSessionEnded`, the baseline arm's `onFailureTerminal`, the arm branch, `setCanvasRefusal` uses.
  - residency/candidateArmSession.ts: `isFillComplete`, `currentSettledState`, `emitResidencyStatus`, `onTerminal`, `onTileDropped`, the untiled terminal, `establishFrameFromExtent`.
  - residency/residencyStatus.ts: `settledState` and the five text constants with their docs.
  - residency/residencyArm.ts: `shouldConstructCandidateSession`, `DEFAULT_RESIDENCY_ARM`.
  - streaming/tileViewportStreamManager.ts: `mintAndStart`'s catch, `RETRYABLE_ENGINE_CODE`.
  - skp/client.ts: `call`, `viewportQuery`, `saveProject`.
  - console/ConsolePanel.tsx: `ConsoleRow`.
  - console/recorder.ts: outcomes, `MAX_CONSOLE_ENTRIES`.
  - console/collapsedCountSync.ts: header.
  - console/surfaceRegistry.ts: the marked lines.
  - project/openProject.ts: `reopenRefusalPlace`.
  - admission/AdmissionPanel.tsx: refused state, `RefusalBlock`.
  - layout/StudioLayout.tsx and layout/actionRegistry.ts: "project.save".
  - canvas/pick.ts: `resolvePick`.
  - canvas/decodeBatch.ts: `Ring`, `Part`, `ResidentBatch`.
  - feature/FeatureTab.tsx and feature/ToolSwitch.tsx: marks.
  - The `localStorage` grep.
- frontends/shell/src-tauri/src: lib.rs `on_page_load`; the commands.rs command list.
- kernel/src:
  - project/mod.rs: `save_project` lock section, `OpenFailure::OpenElsewhere`, `PROJECT_FILE_NAME`.
  - project/store.rs: the `ProjectLock` doc.
  - skp.rs: `viewport_query` mint, `terminal_detail_of`, `error_of` arms.
  - lib.rs: `terminal_detail_of` uses.
- protocol/skp/src/v0/error.rs: `project_open_elsewhere`.
- engine/src:
  - wkb.rs: the five builders' `push_wkb`, `read_ring`, `read_line`, `EWKB_FLAGS`.
  - stream.rs: the row loop, `binary_value`, the bbox predicates, the batch constants.
  - dataset.rs: open queries, `GeoMeta::parse` call.
  - geoparquet.rs: `GeoMeta::parse`, `parse_bbox_member`.
  - error.rs: `GeoMetadata` display.
- engine/Cargo.toml (serde_json line); Cargo.lock (serde_json).
- engine/tests/admission_property_campaign.rs: the NaN case, which is a filter test and does not apply.

Records checkout at 665a7b5d:
- ADV-2026-12-18-32 and ADV-2026-12-18-33: whole.
- ADV-2026-12-18-28 item 7.
- ADV-2026-12-18-30: by fence and item 5.
- ADV-2026-12-17-36 item 12.
- ADV-2026-12-06-06: lines matched for table, items 3 and 4.
- ADV-2026-11-26-06 items 4–6.
- state/consults/2026-11-21-operator-sitting-queue-sitting-script-2026-11-24-split-worker-report.md: table rows 122–187.
- state/consults/2026-12-18-docs-only-piece-after-the-sitting-on-release-v0-2-items-99-to-101-architect-draft.md: item lines and the item 9 sentence.
- state/consults/2026-12-18-platform-run-unusual-geoparquet-files.md: matched lines.
- state/consults/gates/2026-12-18-docs-only-piece-after-the-sitting-on-release-v0-2-build-reviewer.md: check 2, 6 and 9 sections.
- The form's Amendment 5, and the rulings r-23 cites, read by the script.

My folder: r-03, r-04, r-05, r-06 and r-08 (my own phase-1 files).

REPORT PATH: state/consults/gates/2026-12-18-docs-only-piece-after-the-sitting-on-release-v0-2-build-reviewer-3.md

No call was refused.
