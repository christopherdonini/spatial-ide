VERDICT: FAIL — four items go to the advisor: three fault rows that no KNOWN-LIMITATIONS item holds, and one quote I cannot settle. Every byte and every ruled word holds. Own byte check OK; numbers (i) holds (ii) holds; fault rows 13, with an item 10; quotes holding 77 of 79; sentences true 13 of 13; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) reaches none. Commit reviewed: d6391b005213373f79e663491004fde634a715d9 — cut/docs-only-piece-after-the-sitting-on-release-v0-2 @ d6391b005213373f79e663491004fde634a715d9

Gate range: BASE 7f366ca6c2423c1c96e935acf405cc5b39f17f74...HEAD d6391b005213373f79e663491004fde634a715d9. Piece checkout D:/wt/docsonly; records checkout D:/wt/read-main-1218zo at main 29eb4a881831cc502a6b0862717830854d4a2d50; my folder D:/wt-data/docsonly-gate-1218/r.

Disclosures before the checks:
- This run was compacted part way through. Commands run before the compaction are not given word for word below; their results are in my folder files r-04 to r-12, and each check says which file. Commands run after it are given whole.
- The cite rule forbids writing a path followed by a colon and a digit. Where a command printed git grep lines in that form, its output is given in substance, by path and symbol.
- r-01-check.cjs was written and never run. Before it ran I found three faults in it:
  - `fence()` was used on inner lines of ADV-2026-12-17-36, so its fence-bound check would have thrown.
  - The K2 count at the head for the first New label would have been wrong, because the paragraphs of items 9 and 14 carry the same label.
  - The README-equals-8a3f6cf1 test should be information, not pass or fail.
- I fixed these with r-02-fix.sed, which made r-03-check.cjs. r-03 was run once, exit 0. Nothing was edited or rerun after a FAIL; there was no FAIL.
- r-00a-base-KL.md and r-00b-head-KL.md (copies of KNOWN-LIMITATIONS.md at BASE and at HEAD, written with git show) are named outside the r-01-onward scheme.
- Which checks were made whole: checks 1, 2, 4, 5, 6, 7 and 8 whole. Check 3 in part: I gathered the quote set by reading the three documents, not by a script that pulls out every marked span. Check 9 in part: docs/09, ADR-019 and ADR-020 were not read (see check 9).

## Check 1 — own byte script

Command: `node D:/wt-data/docsonly-gate-1218/r/r-03-check.cjs > D:/wt-data/docsonly-gate-1218/r/r-04-check-output.txt` — exit 0. The output, whole (r-04, 89 lines):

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
SUMMARY passes 70 fails 0
```

r-02-fix.sed, whole (applied to r-01 to make r-03 by `sed -f`):

```
s/fence(A36, 16, 16)/L(A36)[15]/
s/fence(A36, 47, 47)/L(A36)[46]/
s/fence(A36, 45, 45)/L(A36)[44]/
s/count(hK, m\[3\]) === k2c\[i\]/count(hK, m[3]) === count(bK, m[3]) + k2c[i] + (i === 0 ? 2 : 0)/
s/res(bR === show('8a3f6cf1487fb15b2f986e407f90f062eea76091', 'README.md'), /info(/
```

The script, whole (D:/wt-data/docsonly-gate-1218/r/r-03-check.cjs, 272 lines, 22116 B):

```js
// Reviewer's own byte check, docs-only piece on release/v0.2. Read-only: git show/diff/rev-list, file reads.
'use strict';
const { execFileSync } = require('child_process');
const fs = require('fs');
const crypto = require('crypto');
const REPO = 'D:/wt/docsonly';
const REC = 'D:/wt/read-main-1218zo';
const BASE = '7f366ca6c2423c1c96e935acf405cc5b39f17f74';
const HEAD = 'd6391b005213373f79e663491004fde634a715d9';
const D = 'state/directives/';
const A34 = D + '2026-12-17-advisor-ruling-adv-2026-12-17-34-the-readme-on-release-v0-2-three-sections-and-three-spans-and-what-comes-next-on-main.md';
const A36 = D + '2026-12-17-advisor-ruling-adv-2026-12-17-36-known-limitations-on-release-v0-2-part-a-words-part-b-four-fault-items-part-c-the-check.md';
const A40 = D + '2026-12-17-advisor-ruling-adv-2026-12-17-40-the-readme-words-after-the-clause-check-nine-corrections-mains-section-may-start-three-checks-for-later-pieces.md';
const A41 = D + '2026-12-17-advisor-ruling-adv-2026-12-17-41-the-quickstart-draft-taken-with-two-changes-d2-item-2-holds-d5-to-the-check-of-36-a-reviewer-read-of-thirteen-sentences.md';
const A48 = D + '2026-12-17-advisor-ruling-adv-2026-12-17-48-the-part-b-draft-taken-item-98-with-one-replacement-a-clause-of-46-withdrawn-row-34-graded-s2.md';
const A49 = D + '2026-12-17-advisor-ruling-adv-2026-12-17-49-the-two-runs-of-the-clause-check-answered-the-words-corrected-no-further-reading-a-node-for-the-merge-after-the-tag.md';
const A52 = D + '2026-12-17-advisor-ruling-adv-2026-12-17-52-the-docs-only-pieces-seven-open-points-ruled-every-comment-line-in-full.md';
const QSD = 'state/drafts/2026-12-17-v0-2-docs-only-piece-quickstart-for-v0-2-0-architect-draft.md';
const PBD = 'state/drafts/2026-12-17-v0-2-docs-only-piece-known-limitations-part-b-items-95-to-98-architect-draft.md';
const CON = 'state/consults/2026-11-22-untiled-reissue-mint-window-v0-2-line-architect-draft-2.md';

let fails = 0, passes = 0;
function res(ok, msg) { console.log((ok ? 'PASS ' : 'FAIL ') + msg); if (ok) passes++; else fails++; }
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

console.log(`SUMMARY passes ${passes} fails ${fails}`);
process.exitCode = fails ? 1 : 0;
```

Result: own byte check OK (70 PASS, 0 FAIL). All three files at HEAD equal the base with the filed fences applied, byte for byte. numstat is within the form's Scope budgets, and exact for README and QUICKSTART. Numbers (i) holds and (ii) holds.

## Check 2 — fault rows in the result logs, and the KNOWN-LIMITATIONS item that holds each

Source: the added lines of `git diff 983869bc1~1 7f366ca6 -- frontends/shell/MANUAL-WALKTHROUGH.md` (r-06, 866 lines), condensed by r-07-rows.cjs into r-08 (415 lines). I read these with the head walkthrough (r-05) and with ADV-2026-11-26-06 items 4 and 5 and ADV-2026-12-07-06 item 12. These commands ran before the compaction; their outputs are in those files.

| Row | Fault | KL item at HEAD |
|---|---|---|
| P1 | radius, no control | 35 |
| P2 | topmost point "not acceptable" | 36 |
| T2 | crossing lines not accepted | 38 |
| T4 | 2 px line width | 37 |
| V3 | a splitter resize did not fill | 39 |
| L5 | map stopped mostly empty, over budget, paused | 98 and 97 (and 7) |
| AC12 | the "in view" number | 7 |
| AC5 | "not found" at the served address | 92 |
| Z3 | Narrator did not read the notice | 93 |
| AD2, 2026-12-05 | online-only file refused, `engine.source_changed` | 76 (and 75) |
| P5 | refusal shown in the Console only, and a line drawn | in part: item 9 holds the refusal; the Console-only display and the drawn line, none |
| AD1 block (i), Finding A | a second save shows nothing | none |
| AD2 block (i), Finding B | after a Ctrl+R reload, a changed-data line and an "already open" line | none |

Fault rows: 13. With an item: 10. P5 is held in part; two rows have none.

I read the following as requests or felt verdicts, not faults: G3, W2, W3, AA2, AB4a, AB6, AB7, P7(b), P7(c), T6(b), T6(d), W11, AC1, AC2, AC4, AC8 and AC9. L2 is a doubt, not marked a fault; item 7 holds it.

Commands after the compaction, for Findings A and B:

- `git -C D:/wt/docsonly grep -n -i -E -e 'ctrl\+r|"F5"|key === "r"|reload' d6391b00 -- frontends/shell/src frontends/shell/src-tauri/src` (with the test and comment filters) — exit 0. The only hits are comment lines in frontends/shell/src/admission/DescribeSummary.tsx about a Colour by reload of features. No key handling and no reload handling.
- `sed -n '20,30p'` of the ADV-2026-11-26-06 directive — exit 0. Items 4 and 5 are as summarised in the table. Item 7 places one architect read.
- `ls state/consults | grep …` — exit 0. It lists the "a second save is announced" consults (2026-11-26 to 2026-11-30), the reload-keys consults (2026-11-27 to 2026-11-29) and 2026-11-26-part-ad-findings-a-b-c-architect-read.md. Both findings were made pieces.
- `git -C D:/wt/docsonly grep … SAVED_NOTICE` and `sed -n '100,130p'` of frontends/shell/src/project/saveProject.ts — exit 0. `SAVED_NOTICE` is "The project was saved.", with no time. Every confirmed save returns the same notice list.
- `git log --oneline -n 400 d6391b00 | grep -i -E 'second save|reload'` — exit 0, no lines.

Neither fix is on release/v0.2 at HEAD.

## Check 3 — quoted app strings, by symbol

Scripts: r-09-quotes.cjs (output r-10) and r-11-quotes2.cjs (output r-12), both run before the compaction, exit 0. Each probe that found 0 hits was a probe spelling, and I settled it by symbol. For example, "▸ Style" is `{expanded ? "▾" : "▸"} Style` in StylePanel, and the audit line is reader.rs's format "{head} APPROVED via {route} and SUCCEEDED (…)".

Holds (77):
- Admission (4): CrsAssertionForm legends "Pick a pinned definition" and "Or paste a definition"; DescribeSummary "[P6 placeholder] Geometry (encoding chosen by the engine)" and "Session identity".
- Canvas and status (6): HoverReadoutView `HOVER_BELOW_RESOLUTION_TEXT`; residencyStatus.ts within-budget, over-budget and settled-partial sentences, `FIRST_LOOK_FAILED_TEXT` and `FIRST_LOOK_FAILED_NO_FRAME_TEXT`.
- Hover readout (1): `id <value>`. HoverReadoutView's formatter gives `id ${pick.id}`, with an optional ` @ (…)`.
- Layout labels (9): contributions.ts Layer, Style, Feature, Console, Notices, Source, Filter and Export, and "[P6 placeholder] Table".
- Actions (10): actionRegistry Zoom to layer, Navigate, Select, key N, key S, Save project, `/save`, Ctrl+K (chord k), Ctrl+J (chord j) and the filter command.
- Table scope (3): Filtered, Selected, and Selected, ignoring filter.
- Filter (6): FilterPanel placeholder "e.g. zone = 'residential'", "Applied:", Apply, Clear and Cancel; CommandBar "[P6 placeholder] A filter change is still being applied."
- Style (8): StylePanel "▸ Style", Fill colour, Fill opacity, Outline colour, Outline width and Reset to default; "[P6 placeholder] Colour by"; Legend `LEGEND_OTHER_LABEL`.
- Project (3): commands.rs `PROJECT_FOLDER_PICKER_TITLE`; AdmissionPanel "Open GeoParquet…" and `OPEN_PROJECT_IDLE`.
- Export (7): PublishPanel Row scope, Current view, Whole dataset, "Preparing…" and "Export interactive map…"; PublishDialog Publish; `FILTER_SCOPE_SENTENCE`.
- Notices (2): NoticesPanel "▸ Notices"; Dismiss.
- Shell binary (3): lib.rs "Spatial IDE could not start" and "origin-self-check ok"; tauri.conf.json title "Spatial IDE".
- Engine and kernel (11):
  - the three engine refusal codes, `crs:format-default` and `axis:format-override`, and the crs-catalog names;
  - skp.rs `filter_unknown_column`;
  - the audit reader format;
  - `PROJECT_FILE_NAME` "project.spatial";
  - ceilings.json `MAX_FEATURES` 2000000;
  - the kernel publish error "no degrees path".
- Renderer (1): serve-bundle.mjs prints `/viewer/index.html`.
- FeatureTab (3): the two marked "[P6 placeholder] Last click:" lines and the unmarked "Last click: no feature there."

Not held, or cannot say (2):
- README "**Colour by**" carries no mark, but the app's label is "[P6 placeholder] Colour by" (actionRegistry `layer.revealStyle`; StylePanel). I cannot say whether the bold is meant as a quote of the app string. This goes to the advisor.
- `Spatial IDE_0.2.0_x64-setup.exe`: tauri.conf.json `version` is "0.1.0" at HEAD. It was ruled to hold once the version piece lands (ADV-2026-12-17-40 item 6, ADV-2026-12-17-49 item 5). It is not a quote the code "no longer" holds.

Quotes holding: 77 of 79.

Not checked: the QUICKSTART clause that the `@` coordinates are those of the feature's "first vertex" (the source of `pick.anchor` was not read). It is not among the 13 sentences.

## Check 4 — the 13 new sentences (N) of the QUICKSTART draft

Commands after the compaction (all exit 0): the git grep for the ToolSwitch hints, `shortcutLabel` and the hover format; the git grep for `project.save` and `OPEN_PROJECT_IDLE`; `sed -n '2219,2232p'` of App.tsx; the git grep for `fn style_attributes`; the git grep for `reopenApply` and the not-restored lines; the reopenNotices.ts const list; the git grep for remove_dir and remove_file; `sed` of the store.rs `remove_stale_temps` region and the session_history.rs record removals; `grep` of the draft's N rows; `sed -n` of QUICKSTART HEAD sections 3, 5 and 6; the FeatureTab attributes grep; the awk read of KL item 62 at HEAD.

| Sentence | Verdict | Evidence |
|---|---|---|
| S5 | true | the result logs and `state/directives/` hold the sittings (ruled wording) |
| S6 | true | tauri.conf.json bundle targets nsis, installMode currentUser, x64 |
| S27 | true | engine/src/dataset.rs `admit_identity` gives `DatasetIdentity::new_session_ordinal` when there is no id column and no declaration; DescribeSummary "Session identity"; AdmissionPanel maps the identity form only from `engine.identity_unusable`; kernel/src/project/mod.rs reopen passes only the declaration |
| S35 | true | ToolSwitch hints: navigate "a click on a feature inspects it, unless a feature is pinned."; select "applies the mode to the selection"; FeatureTab `NOT_HELD_TEXT` and `NO_COLUMN_PROJECTED_TEXT` (why none); actionRegistry keys N and S; tableScope labels |
| S44 | true | ClauseCards `CLAUSE_STATEMENT` (combined with AND); CommandBar `/filter`; command.focus chord k |
| S48 | true | App.tsx "region.layers" renders `actionEntry("project.save").label` only when `admitted`; actionRegistry `/save`; kernel project file.rs holds filter, clauses, style and view; `PROJECT_FILE_NAME` |
| S49 | true | saveProject.ts asks `pickFolder` only when the dataset is not in `saved`, otherwise `folder` stays null |
| S50 | true | AdmissionPanel `OPEN_PROJECT_IDLE` is rendered inside "region.layers"; commands.rs `binding_pick_project_folder`; openProject.ts `reopenApply`; reopenNotices.ts `STYLE_NOT_APPLIED_NOTICE`, `COLOUR_BY_NOT_RESTORED` and `VIEW_NOT_APPLIED` |
| S51 | true | kernel/src/project/mod.rs reopen passes `crs_assertion: admission.crs_assertion, identity: admission.identity` to `OpenDatasetRequest` |
| S52 | true | kernel/src/project/store.rs removes only temp files (`remove_stale_temps`; the temp drops). session_history.rs removes only its own run's records under `sessions` (item 43's folder), not the `projects/<hex>` folder. reopenNotices.ts `LINEAGE_NOT_KEPT_NOTICE` covers the history case |
| S60 | true | kernel/src/publish/mod.rs `preflight_pinless_parts` → `GeographicCrsNotPublishable` |
| S61 | true | `GeometryEncodingNotPublishable` (encoding not geoarrow.polygon) and `SessionIdentityNotPublishable`; shell publish.rs `prepare_with_progress` calls `preflight_pinless` before it builds the prompt data |
| S63 | true | shell publish.rs `style_attributes` returns at most the style's `match_column` |

Sentences true: 13 of 13.

## Check 5 — item 98's first new sentence, against the Part B draft's section 4

The sentence, verbatim from KNOWN-LIMITATIONS.md at HEAD: "The map also does not look at where the rows it leaves out lie, so the status line can say that parts of the view are not drawn when every row left out lies outside the view."

Commands (exit 0 each):
- `sed -n '154,164p'` of the Part B draft;
- the git grep for the section 4 symbols;
- `sed -n` of WorkingCanvas.tsx (`anyPartialInView`) and tileIngest.ts (`trimBatchToVertexBudget`);
- the git grep for `setOverBudget` and `overBudget`;
- `sed -n` of residencyStatus.ts (the candidate-over-budget case) and of candidateArmSession.ts (the `setOverBudget(true, …)` call in `ingestAndMaybeEstablishFrame`, and the `fits` recompute in the camera-change plan).

What the code shows:
- `trimBatchToVertexBudget` keeps a feature-order prefix and reads no place.
- `ingestAndMaybeEstablishFrame` calls `manager.setOverBudget(true, …)` on `outcome.overBudget`, whatever the place of the rows it cut.
- `emitResidencyStatus` reads `manager.overBudget`. residencyStatus.ts's over-budget case, when `viewportTotal` is null, reads "parts of this view are not drawn, to stay within the render budget".
- `anyPartialInView` tests tiles, not rows.

The sentence holds ("can say").

## Check 6 — ADV-2026-12-17-49 item 11, reads 1, 3, 4, 6 and 7

- **Item 1.** `awk` over r-00b, first part (lines 22 to 260), for lines naming v0.2.0 — exit 0. The lines are 29, 69, 79, 89, 140, 151, 188, 197, 210, 239, 249 and 258. Each paragraph begins with words that name v0.2.0. Line 29's first words are "Per-platform support levels in v0.2.0", the ruled K2 New text. Holds.
- **Item 3.** `git grep -F` at HEAD over engine, kernel and frontends/shell, once each for "this slice reads polygons only", "include non-polygon types" and "non-polygon types" — exit 0, 0 hits each. Item 32's bold line is in the second part. Item 31's v0.2.0 paragraph lists Polygon, MultiPolygon, Point, LineString and MultiLineString. Holds.
- **Item 4.** The spans hold (check 1's row_scope lines). Holds.
- **Item 6.** git grep for `role="status"` and `sed -n '2612,2630p'` of App.tsx — exit 0. "status.selectionEnded" renders `<div className="selection-ended" role="status">{noticeText(notice)}</div>` only when `notice?.kind === "ended"`. The announcing region therefore appears together with its text, as item 93 says. Holds.
- **Item 7.** I wrote r-13-marks.cjs with a quoted here-document and ran `node D:/wt-data/docsonly-gate-1218/r/r-13-marks.cjs > …/r-14-marks-output.txt` — exit 0.
  - It found 153 non-comment, non-test source lines at HEAD holding "[P6 placeholder]". It counts lines, not strings, and its test filter is rough: lines containing `assert` are dropped, but other lines in Rust `#[cfg(test)]` modules are not.
  - Per file: surfaceRegistry.ts 21, engine wkb.rs 21, StylePanel.tsx 15, CommandBar.tsx 11, ClauseCards.tsx 9, engine watch.rs 9, kernel skp.rs 8, TableTab.tsx 7, tableSource.ts 7, and the rest at 1 to 4 each.
  - FeatureTab carries two marked "Last click" lines; the third, "Last click: no feature there.", is unmarked.
  - `git grep -F` of surfaceRegistry.ts — exit 0. It has 21 marked "no API equivalent exists" statements: regions 7, tools 2, selection 3, inspecting 1, pinning 1, and 7 others (Colour by, One colour, Reset to default, a filter change not sent, the open-during-export answer, the Table's scope, the Table's Cancel).
  - "many strings still carry it" holds. "Fourteen … twelve statements … and two of the three lines of the Feature tab" fits the code by count. Which twelve the operator left marked is a record fact that I cannot resolve from code. At least one other marked string is one the human accepted, per the ruling.

## Check 7 — clauses of the 2026-11-22 comment fence in item 68's comment, against the code

Commands (exit 0 except where noted):
- `grep -n -F '2026-11-22'` and `sed -n '561p' | fold` of r-00b;
- git grep for the session symbols in candidateArmSession.ts, and `sed -n` of `cancelUntiledStream`, the untiled sink's `onBatch` and the `reissueUnrestricted` body;
- `sed -n '1718,1790p' | grep -c -E 'cancelUntiledStream|untiledStreamHandle'` printed 0 and exited 1, which is grep's code for zero matches;
- `grep` and `sed -n '65,78p'` of governance/forms/frontends/UNTILED-REISSUE-MINT-WINDOW-PREREGISTRATION.md;
- `grep -o` of r-00b for the "drawn wrongly" clause.

| Clause | Verdict | Evidence |
|---|---|---|
| "the item's clause that no feature is drawn wrongly because of the grid is about the grid alone" | holds | the item says verbatim "No feature is drawn wrongly because of the grid." |
| "the untiled sink's onBatch checks only untiledStreamHandle" | holds | the sink's `onBatch` has one guard, `if (untiledStreamHandle !== stream) return;`; the rest is a dev-only count and the ingest |
| "which still names the previous load's stream" | holds | the `reissueUnrestricted` body neither calls `cancelUntiledStream` nor touches `untiledStreamHandle` (count 0); `issueUntiledQuery` assigns `untiledStreamHandle = stream` only after `await viewportQuery(…)` and `await dataPlaneAttach()` |
| "batches of the previous load are still admitted after reissueUnrestricted's clear, through ingestAndMaybeEstablishFrame under INITIAL_TILE_KEY" | holds | `onBatch` calls `ingestAndMaybeEstablishFrame(INITIAL_TILE_KEY, stream, seq, batchPayload, filter)` |
| "Their rows were selected under the filter the previous load carried (issueUntiledQuery's viewportQuery call)" | holds | `viewportQuery(dataset, bbox, null, …, filter, …)` takes that call's own `filter` parameter |
| "This needs timing inside one request round trip (§1 of …, whose §2.2 states the same)" | holds | §1, verbatim: "The window needs timing inside one request round trip."; §2.2 states that the earlier look is current inside the mint window |

## Check 8 — no fourth file and no protected folder

From r-04: 3 files (KNOWN-LIMITATIONS.md, QUICKSTART.md, README.md), 3 diff headers, 1 commit. None is under frontends/shell/, kernel/, engine/, protocol/, capabilities/, state/ or governance/. A second confirmation, `git diff --name-only 7f366ca6…d6391b00` — exit 0 — printed the same three names. Holds.

## Check 9 — posture

Basis: the diff is three root Markdown files and nothing else (check 8).
- Command: git grep at HEAD for those three names in the `*.rs`, `*.ts`, `*.tsx`, `*.json`, `*.toml`, `*.mjs` and `*.cjs` files, filtered to include_str, include_bytes, resources, `?raw`, readFileSync and import. It printed no lines; the pipeline's exit was 0, from cut and head.
- Command: the tauri.conf.json `"resources"` block — exit 0. It holds the bundle-viewer dist, viewer-asset-hashes.json and NOTICE.txt only.
- Not read: docs/09, ADR-019 and ADR-020. The answers below rest on the diff touching none of their files and no code.

- Posture (a), what docs/09 covers: changes nothing.
- Posture (b), how the data plane admits a consumer (ADR-019/020): changes nothing.
- Posture (c), what the page may call (commands, capabilities/): changes nothing.
- Posture (d), integration binaries: reaches none.

## Findings

Correctness / Evidence. These block, and each goes to the advisor before any change, with no words of mine proposed.

- **E1 — Evidence; may be Correctness.** AD1 Finding A (ADV-2026-11-26-06 item 4, "a second save shows nothing") is held by no KNOWN-LIMITATIONS item.
  - Its fix piece ("a second save is announced") is not on release/v0.2: frontends/shell/src/project/saveProject.ts `SAVED_NOTICE` has no time, and HEAD's log has no such commit.
  - The KL opening at HEAD says the second part holds "the faults that v0.2.0 is known to hold and does not fix". If v0.2.0 holds this fault, that claim is untrue.
- **E2 — Evidence.** AD2 Finding B (ADV-2026-11-26-06 item 5, a Ctrl+R reload followed by a changed-data line and an "already open" line) is held by no item.
  - frontends/shell/src-tauri/src and frontends/shell/src have no reload handling at HEAD, and the reload-keys piece's commits are not in HEAD's log.
  - Whether Ctrl+R reaches the installed v0.2.0 build is not established by me. The KL completeness claim is affected as in E1.
- **E3 — Evidence.** P5 is held only in part. The refusal is shown in the Console only, and a line was drawn. ADV-2026-12-07-06 item 12 grades this S2 until a read, and no KL item holds it.
- **E4 — Evidence (cannot say).** The README's "**Colour by**" is unmarked, but the app label is "[P6 placeholder] Colour by" (actionRegistry `layer.revealStyle`; StylePanel). I cannot say whether the README bold is a quote. The text is the advisor's wording (ADV-2026-12-17-34 and -40), not the human's.

Architecture: none.

Documentation. Must be settled before the merge; none fails the gate.

- **D1.** The installer name `Spatial IDE_0.2.0_x64-setup.exe` (README; KL item 14's v0.2.0 paragraph; QUICKSTART) is not held at HEAD, where tauri.conf.json `version` is "0.1.0". The rulings ADV-2026-12-17-40 item 6 and ADV-2026-12-17-49 item 5 tie it to the version piece. No change belongs in this piece, but the merge order must keep the version piece ahead of the tag.
- **D2.** In KL item 94, which twelve statements the operator left marked cannot be resolved from code: surfaceRegistry.ts holds 21 marked statements, and 14 of them concern regions, tools, the selection, inspecting and pinning. This is noted for the advisor's record. No words are proposed.

Process notes, not findings against the piece: r-01 was never run and r-03 is the corrected check, run once; r-00a and r-00b are named outside the scheme; check 3's quote set was gathered by reading, and the QUICKSTART "first vertex" clause is unchecked; check 9 did not read docs/09 or ADR-019/020.

## Files read

Whole:
- governance/forms/root/V0-2-DOCS-ONLY-PIECE-AFTER-THE-SITTING-PREREGISTRATION.md
- The rulings ADV-2026-12-17-34, -36, -40, -41, -48, -49 and -52, under state/directives/ in D:/wt/read-main-1218zo
- state/drafts/2026-12-17-v0-2-docs-only-piece-the-edit-map-worker-draft.md
- My own files: r-02, r-03 and r-04

In part:
- Records:
  - state/drafts/2026-12-17-v0-2-docs-only-piece-quickstart-for-v0-2-0-architect-draft.md (the headings and the sentence rows)
  - state/drafts/2026-12-17-v0-2-docs-only-piece-known-limitations-part-b-items-95-to-98-architect-draft.md (the fences, section 2 and section 4)
  - state/consults/2026-11-22-untiled-reissue-mint-window-v0-2-line-architect-draft-2.md (the Words and Comment sections)
  - state/directives/2026-11-26-advisor-ruling-adv-2026-11-26-06-part-ad-over-the-hold-ends-the-result-log-from-the-humans-words-findings-a-b-c-to-one-architect-read.md (items 3 to 7)
  - The ADV-2026-12-07-06 directive (item 12) and the ADV-2026-11-26-25 directive (by grep)
  - governance/forms/frontends/UNTILED-REISSUE-MINT-WINDOW-PREREGISTRATION.md (the headings, §1 and §2.2)
  - A directory listing of state/consults and state/directives
- At HEAD in D:/wt/docsonly: README.md, QUICKSTART.md and KNOWN-LIMITATIONS.md, whole through the script, and in parts by sed
- Walkthrough: frontends/shell/MANUAL-WALKTHROUGH.md at HEAD (r-05) and its result-log diff (r-06/r-08)
- Shell, frontends/shell/src:
  - layout: contributions.ts, actionRegistry.ts, regionParts.tsx
  - canvas: HoverReadoutView.tsx, WorkingCanvas.tsx, tileIngest.ts
  - residency: residencyStatus.ts, candidateArmSession.ts
  - feature: ToolSwitch.tsx, FeatureTab.tsx
  - filter: FilterPanel.tsx, ClauseCards.tsx
  - style: StylePanel.tsx, Legend.tsx
  - admission: AdmissionPanel.tsx, CrsAssertionForm.tsx, DescribeSummary.tsx
  - publish: PublishPanel.tsx, PublishDialog.tsx
  - project: saveProject.ts, openProject.ts, reopenNotices.ts
  - other: App.tsx, NoticesPanel, console/surfaceRegistry.ts, table/tableScope.ts, command/CommandBar.tsx
- Shell binary, frontends/shell/src-tauri: src/publish.rs, src/commands.rs, src/lib.rs and tauri.conf.json
- Kernel: kernel/src/project/mod.rs, store.rs, resolver.rs (grep) and file.rs; kernel/src/session_history.rs; kernel/src/publish/mod.rs and error.rs; kernel/src/skp.rs; the kernel audit reader.rs
- Engine: engine/src/dataset.rs; engine/src/wkb.rs and geoparquet.rs (grep)
- Other: renderer/bundle-viewer/scripts/serve-bundle.mjs; the bundle-viewer ceilings.json

Every source file under "In part" was read by git show or git grep at HEAD.

REPORT PATH: state/consults/gates/2026-12-18-docs-only-piece-after-the-sitting-on-release-v0-2-build-reviewer.md
No call was refused.
