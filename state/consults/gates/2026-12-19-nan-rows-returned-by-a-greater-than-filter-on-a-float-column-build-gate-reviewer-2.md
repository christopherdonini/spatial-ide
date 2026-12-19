VERDICT: PASS WITH NOTES — the NaN piece at d091ae00, attempt 2; bytes check OK; F2 rerun OK; words all hold; F1 closed F3 closed F4 closed F5 closed; posture (a) changes nothing (b) changes nothing (c) changes nothing — reviewed: cut/nan-rows-returned-by-a-greater-than-filter-on-a-float-column @ d091ae009f929abf30d4c632527a57d913e9b0eb

Why: the commit PREV..HEAD is the nine pairs of ADV-2026-12-19-39, byte for byte, and changes nothing else (check 1). Every clause of the nine New texts holds at HEAD in what an operator can observe in the shipped app (check 3). F1, F3, F4 and F5 are closed. The notes are G1, a Documentation finding to fix before the merge (I missed it in attempt 1): three `//` comments in `produce` still carry F5's overstatement. G2 names two cases under §31 that only a trace can show, for the source comment. Neither blocks.

======================================================================
CHECK 1 — the commit's bytes against the fences (my own script)
======================================================================
Reads before the script (all exit 0, output paraphrased):
- `cat` of the ruling in MAIN.
- `git -C D:/wt/nan-build-1219 log --format=%H%x20%P%x20%s PREV..HEAD`: one commit, d091ae00, with parent 8a69b64e.
- `git diff --numstat PREV HEAD`: 2/2 KNOWN-LIMITATIONS.md, 2/2 ADR-021, 7/5 engine/src/trace.rs, 2/1 engine/tests/nan_filter_rows.rs, 4/3 kernel/tests/nan_filter_rows_skp.rs.
- `git diff PREV HEAD`: read whole.
- The form's §7 and Amendments 1 to 6, for the ceilings.

Script written with one quoted here-document (write rc 0). Run once, in the foreground:
  timeout 300 node D:/wt-data/nan-gate2-1219/r/r-01-bytes.mjs 2>&1 | head -c 2000000 > D:/wt-data/nan-gate2-1219/r/r-02-bytes.out
  exit=0. Script 7320 bytes, sha256 fe6e503a982a19e847ece400f88e0fed05977a7a111292e28983dbc58f0059bc. Output 7387 bytes, sha256 deeaf45649806637b5ff318274c5d62803f8ef5c84c44bbdbb2702f54ac98398.

The script, D:/wt-data/nan-gate2-1219/r/r-01-bytes.mjs, whole, verbatim:
```
// Gate 2, check 1: the commit PREV..HEAD against the eighteen fences of ADV-2026-12-19-39.
// Read only: git and file reads. Every PASS/FAIL line is printed from its comparison.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const WT = 'D:/wt/nan-build-1219';
const MAIN = 'D:/wt/read-main-1219zq';
const MAINHEAD = '66b1292a602b1eb1c69906111edac77060eaa99f';
const BASE = '136d199c90c625a4572134a7d1ca33c7f0ff0c8b';
const PREV = '8a69b64e1da710a2137c46a7f5b742105e3b6b2d';
const HEAD = 'd091ae009f929abf30d4c632527a57d913e9b0eb';
const BRANCH = 'cut/nan-rows-returned-by-a-greater-than-filter-on-a-float-column';
const RPATH = 'state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-39-f1-holds-the-words-for-the-note-items-105-and-90-two-test-comments-three-trace-docs-both-gates-again-narrowly.md';
const R_BYTES = 11109;
const R_SHA = '491a8d908aee9cc94927d56cf4cd7444877bcfdc4b29b5f1cbdc5f9a3ea74c16';

let fails = 0;
function line(ok, what) { if (!ok) fails++; console.log((ok ? 'PASS ' : 'FAIL ') + what); }
function info(s) { console.log('INFO ' + s); }
function git(dir, args, enc = 'utf8') {
  return execFileSync('git', ['-C', dir, ...args], { encoding: enc, maxBuffer: 256 * 1024 * 1024, timeout: 120000 });
}
const blob = (rev, p) => git(WT, ['show', `${rev}:${p}`], 'buffer');
const sha = (b) => createHash('sha256').update(b).digest('hex');
const count = (s, sub) => s.split(sub).length - 1;

// A. The ruling as filed in MAIN.
const rbuf = readFileSync(`${MAIN}/${RPATH}`);
line(rbuf.length === R_BYTES && sha(rbuf) === R_SHA, `ruling file in MAIN: ${rbuf.length} bytes, sha256 ${sha(rbuf)} against ${R_BYTES} / ${R_SHA}`);
const mainHeadNow = git(MAIN, ['rev-parse', 'HEAD']).trim();
line(mainHeadNow === MAINHEAD, `MAIN checkout at ${mainHeadNow} (expected ${MAINHEAD})`);
const rCommitted = git(MAIN, ['show', `${MAINHEAD}:${RPATH}`], 'buffer');
line(rCommitted.equals(rbuf), `ruling as committed at ${MAINHEAD.slice(0, 12)} equals the file read (${rCommitted.length} bytes)`);
line(!rbuf.includes(13), `ruling holds no CR byte: ${!rbuf.includes(13)}`);
const rt = rbuf.toString('utf8');
const fences = [...rt.matchAll(/````text\n([\s\S]*?)\n````/g)].map((m) => m[1]);
line(fences.length === 18, `fences in the ruling: ${fences.length} (expected 18)`);
const heads = [...rt.matchAll(/New \((\d+) lines?, (\d+) bytes with the final newline, sha256 ([0-9a-f]{64})\)/g)];
line(heads.length === 9, `New headers with figures in the ruling: ${heads.length} (expected 9)`);
const oldHeads = [...rt.matchAll(/^\s*Old( \(|:)/gm)];
line(oldHeads.length === 9, `Old headers in the ruling: ${oldHeads.length} (expected 9)`);
for (let k = 0; k < 9; k++) {
  const neu = fences[2 * k + 1];
  const b = Buffer.from(neu + '\n', 'utf8');
  const nl = neu.split('\n').length;
  const [, wl, wb, ws] = heads[k];
  line(b.length === Number(wb) && sha(b) === ws && nl === Number(wl),
    `pair ${k + 1} New: ${nl} line(s), ${b.length} bytes with final newline, sha256 ${sha(b)} against the ruling's ${wl} / ${wb} / ${ws}`);
}

// B. The commit.
const parents = git(WT, ['log', '-1', '--format=%P', HEAD]).trim().split(' ');
line(parents.length === 1 && parents[0] === PREV, `HEAD's parents: ${parents.join(' ')} (expected one, ${PREV})`);
const co = git(WT, ['rev-parse', 'HEAD']).trim();
const br = git(WT, ['rev-parse', BRANCH]).trim();
line(co === HEAD && br === HEAD, `checkout HEAD ${co}; branch ${BRANCH} at ${br}`);
const range = git(WT, ['log', '--format=%H', `${PREV}..${HEAD}`]).trim().split('\n');
line(range.length === 1 && range[0] === HEAD, `commits in PREV..HEAD: ${range.length}`);
const FILES = [
  'KNOWN-LIMITATIONS.md',
  'docs/adr/ADR-021-row-filter-on-viewport-query.md',
  'engine/src/trace.rs',
  'engine/tests/nan_filter_rows.rs',
  'kernel/tests/nan_filter_rows_skp.rs',
];
const changed = git(WT, ['diff', '--name-only', PREV, HEAD]).trim().split('\n').sort();
line(JSON.stringify(changed) === JSON.stringify([...FILES].sort()), `PREV..HEAD changes ${changed.length} files: ${changed.join(', ')}`);
const status = git(WT, ['diff', '--name-status', PREV, HEAD]).trim().split('\n').map((l) => l.split('\t')[0]);
line(status.every((s) => s === 'M'), `PREV..HEAD statuses: ${status.join(',')} (all M expected)`);

// C. Each file at HEAD equals PREV with the pairs applied.
const plan = {
  'docs/adr/ADR-021-row-filter-on-viewport-query.md': [0, 1],
  'KNOWN-LIMITATIONS.md': [2, 3],
  'engine/tests/nan_filter_rows.rs': [4],
  'kernel/tests/nan_filter_rows_skp.rs': [5],
  'engine/src/trace.rs': [6, 7, 8],
};
for (const [f, ks] of Object.entries(plan)) {
  const prevB = blob(PREV, f), headB = blob(HEAD, f);
  line(!prevB.includes(13) && !headB.includes(13), `${f}: no CR byte at PREV or HEAD`);
  let s = prevB.toString('utf8');
  const h = headB.toString('utf8');
  for (const k of ks) {
    const old = fences[2 * k], neu = fences[2 * k + 1];
    if (k <= 3) {
      line(!old.includes('\n') && !neu.includes('\n'), `pair ${k + 1} (${f}): Old and New are each within one line`);
      line(count(s, old) === 1 && count(s, neu) === 0, `pair ${k + 1} (${f}): Old stands ${count(s, old)} time(s) and New ${count(s, neu)} time(s) before it is applied`);
      s = s.replace(old, () => neu);
    } else {
      const o = old + '\n', n = neu + '\n';
      const at = s.indexOf(o);
      const lineStart = at === 0 || (at > 0 && s[at - 1] === '\n');
      line(count(s, o) === 1 && lineStart && count(s, n) === 0, `pair ${k + 1} (${f}): Old (${old.split('\n').length} whole line(s)) stands ${count(s, o)} time(s), at a line start: ${lineStart}; New stands ${count(s, n)} time(s) before it is applied`);
      s = s.slice(0, at) + n + s.slice(at + o.length);
    }
  }
  const built = Buffer.from(s, 'utf8');
  line(built.equals(headB), `${f}: HEAD equals PREV with pair(s) ${ks.map((k) => k + 1).join(', ')} applied (${built.length} against ${headB.length} bytes; sha256 ${sha(headB).slice(0, 16)})`);
  for (const k of ks) {
    const old = fences[2 * k], neu = fences[2 * k + 1];
    line(count(h, old) === 0 && count(h, neu) === 1, `pair ${k + 1} (${f}) at HEAD: Old ${count(h, old)} time(s), New ${count(h, neu)} time(s)`);
  }
}

// D. Against BASE: the three files' numstat within the form's ceilings
// (section 7 for KNOWN-LIMITATIONS.md 12 and ADR-021 8; Amendment 1 item 2 for trace.rs 12).
const want = {
  'docs/adr/ADR-021-row-filter-on-viewport-query.md': [8, 0, 8],
  'KNOWN-LIMITATIONS.md': [5, 5, 12],
  'engine/src/trace.rs': [8, 3, 12],
};
const ns = git(WT, ['diff', '--numstat', `${BASE}...${HEAD}`]).trim().split('\n').map((l) => l.split('\t'));
for (const [f, [wa, wd, c]] of Object.entries(want)) {
  const r = ns.find((x) => x[2] === f);
  const a = r ? Number(r[0]) : -1, d = r ? Number(r[1]) : -1;
  line(a === wa && d === wd && a + d <= c, `${f} against BASE: ${a} added, ${d} removed (expected ${wa} and ${wd}); ${a + d} against ceiling ${c}`);
}
for (const r of ns) info(`numstat BASE...HEAD: ${r[0]}\t${r[1]}\t${r[2]}`);
const mb = git(WT, ['merge-base', HEAD, MAINHEAD]).trim();
line(mb === BASE, `merge base of HEAD and MAIN ${MAINHEAD.slice(0, 12)}: ${mb} (expected BASE)`);

console.log(fails === 0 ? 'BYTES OK' : `BYTES FAIL ${fails}`);
process.exit(fails === 0 ? 0 : 1);
```

The output, D:/wt-data/nan-gate2-1219/r/r-02-bytes.out, whole, verbatim:
```
PASS ruling file in MAIN: 11109 bytes, sha256 491a8d908aee9cc94927d56cf4cd7444877bcfdc4b29b5f1cbdc5f9a3ea74c16 against 11109 / 491a8d908aee9cc94927d56cf4cd7444877bcfdc4b29b5f1cbdc5f9a3ea74c16
PASS MAIN checkout at 66b1292a602b1eb1c69906111edac77060eaa99f (expected 66b1292a602b1eb1c69906111edac77060eaa99f)
PASS ruling as committed at 66b1292a602b equals the file read (11109 bytes)
PASS ruling holds no CR byte: true
PASS fences in the ruling: 18 (expected 18)
PASS New headers with figures in the ruling: 9 (expected 9)
PASS Old headers in the ruling: 9 (expected 9)
PASS pair 1 New: 1 line(s), 280 bytes with final newline, sha256 4625f11887990c767b89090022f402d39cd79f04b00ba1ae2472cd979a581662 against the ruling's 1 / 280 / 4625f11887990c767b89090022f402d39cd79f04b00ba1ae2472cd979a581662
PASS pair 2 New: 1 line(s), 98 bytes with final newline, sha256 690722af0bb1b92b9a71692cc35be6b345cc962872c6f66418b269214a1fde43 against the ruling's 1 / 98 / 690722af0bb1b92b9a71692cc35be6b345cc962872c6f66418b269214a1fde43
PASS pair 3 New: 1 line(s), 381 bytes with final newline, sha256 f252482a4d793ba2838e5effd63a426023d78d6868a6e80ad430bae916867917 against the ruling's 1 / 381 / f252482a4d793ba2838e5effd63a426023d78d6868a6e80ad430bae916867917
PASS pair 4 New: 1 line(s), 302 bytes with final newline, sha256 4c908bba85c6987a6b822ab61bfdca62b87bdb6f28025dccf02a9b4986bf3888 against the ruling's 1 / 302 / 4c908bba85c6987a6b822ab61bfdca62b87bdb6f28025dccf02a9b4986bf3888
PASS pair 5 New: 2 line(s), 194 bytes with final newline, sha256 c2f291e6c7de8b70ad9b104cc27f1460018a05d8b6d7ec36568220e220c4199d against the ruling's 2 / 194 / c2f291e6c7de8b70ad9b104cc27f1460018a05d8b6d7ec36568220e220c4199d
PASS pair 6 New: 4 line(s), 381 bytes with final newline, sha256 a31a949784664885f2a6ae74cdc30fa5945c0968499d4145360ee7c733f414da against the ruling's 4 / 381 / a31a949784664885f2a6ae74cdc30fa5945c0968499d4145360ee7c733f414da
PASS pair 7 New: 3 line(s), 245 bytes with final newline, sha256 993fc680f19ebc9811dac1c294e532b5fea25eae3a75a94dda623acfaaaed4ae against the ruling's 3 / 245 / 993fc680f19ebc9811dac1c294e532b5fea25eae3a75a94dda623acfaaaed4ae
PASS pair 8 New: 1 line(s), 101 bytes with final newline, sha256 cadec0d64896fe10837f104b394c45989a3058f8a54cadba05cd5ea97b06f578 against the ruling's 1 / 101 / cadec0d64896fe10837f104b394c45989a3058f8a54cadba05cd5ea97b06f578
PASS pair 9 New: 3 line(s), 235 bytes with final newline, sha256 eb45ba5a4f7e9dc259d2eeade926fcd83979424adb80ad16fdce9f57acf3cea3 against the ruling's 3 / 235 / eb45ba5a4f7e9dc259d2eeade926fcd83979424adb80ad16fdce9f57acf3cea3
PASS HEAD's parents: 8a69b64e1da710a2137c46a7f5b742105e3b6b2d (expected one, 8a69b64e1da710a2137c46a7f5b742105e3b6b2d)
PASS checkout HEAD d091ae009f929abf30d4c632527a57d913e9b0eb; branch cut/nan-rows-returned-by-a-greater-than-filter-on-a-float-column at d091ae009f929abf30d4c632527a57d913e9b0eb
PASS commits in PREV..HEAD: 1
PASS PREV..HEAD changes 5 files: KNOWN-LIMITATIONS.md, docs/adr/ADR-021-row-filter-on-viewport-query.md, engine/src/trace.rs, engine/tests/nan_filter_rows.rs, kernel/tests/nan_filter_rows_skp.rs
PASS PREV..HEAD statuses: M,M,M,M,M (all M expected)
PASS docs/adr/ADR-021-row-filter-on-viewport-query.md: no CR byte at PREV or HEAD
PASS pair 1 (docs/adr/ADR-021-row-filter-on-viewport-query.md): Old and New are each within one line
PASS pair 1 (docs/adr/ADR-021-row-filter-on-viewport-query.md): Old stands 1 time(s) and New 0 time(s) before it is applied
PASS pair 2 (docs/adr/ADR-021-row-filter-on-viewport-query.md): Old and New are each within one line
PASS pair 2 (docs/adr/ADR-021-row-filter-on-viewport-query.md): Old stands 1 time(s) and New 0 time(s) before it is applied
PASS docs/adr/ADR-021-row-filter-on-viewport-query.md: HEAD equals PREV with pair(s) 1, 2 applied (30014 against 30014 bytes; sha256 3175869ed653eb8c)
PASS pair 1 (docs/adr/ADR-021-row-filter-on-viewport-query.md) at HEAD: Old 0 time(s), New 1 time(s)
PASS pair 2 (docs/adr/ADR-021-row-filter-on-viewport-query.md) at HEAD: Old 0 time(s), New 1 time(s)
PASS KNOWN-LIMITATIONS.md: no CR byte at PREV or HEAD
PASS pair 3 (KNOWN-LIMITATIONS.md): Old and New are each within one line
PASS pair 3 (KNOWN-LIMITATIONS.md): Old stands 1 time(s) and New 0 time(s) before it is applied
PASS pair 4 (KNOWN-LIMITATIONS.md): Old and New are each within one line
PASS pair 4 (KNOWN-LIMITATIONS.md): Old stands 1 time(s) and New 0 time(s) before it is applied
PASS KNOWN-LIMITATIONS.md: HEAD equals PREV with pair(s) 3, 4 applied (355657 against 355657 bytes; sha256 f3096e2c58c646ce)
PASS pair 3 (KNOWN-LIMITATIONS.md) at HEAD: Old 0 time(s), New 1 time(s)
PASS pair 4 (KNOWN-LIMITATIONS.md) at HEAD: Old 0 time(s), New 1 time(s)
PASS engine/tests/nan_filter_rows.rs: no CR byte at PREV or HEAD
PASS pair 5 (engine/tests/nan_filter_rows.rs): Old (1 whole line(s)) stands 1 time(s), at a line start: true; New stands 0 time(s) before it is applied
PASS engine/tests/nan_filter_rows.rs: HEAD equals PREV with pair(s) 5 applied (22491 against 22491 bytes; sha256 b7106c8986c9cfef)
PASS pair 5 (engine/tests/nan_filter_rows.rs) at HEAD: Old 0 time(s), New 1 time(s)
PASS kernel/tests/nan_filter_rows_skp.rs: no CR byte at PREV or HEAD
PASS pair 6 (kernel/tests/nan_filter_rows_skp.rs): Old (3 whole line(s)) stands 1 time(s), at a line start: true; New stands 0 time(s) before it is applied
PASS kernel/tests/nan_filter_rows_skp.rs: HEAD equals PREV with pair(s) 6 applied (6477 against 6477 bytes; sha256 d46352d99ab1a265)
PASS pair 6 (kernel/tests/nan_filter_rows_skp.rs) at HEAD: Old 0 time(s), New 1 time(s)
PASS engine/src/trace.rs: no CR byte at PREV or HEAD
PASS pair 7 (engine/src/trace.rs): Old (2 whole line(s)) stands 1 time(s), at a line start: true; New stands 0 time(s) before it is applied
PASS pair 8 (engine/src/trace.rs): Old (1 whole line(s)) stands 1 time(s), at a line start: true; New stands 0 time(s) before it is applied
PASS pair 9 (engine/src/trace.rs): Old (2 whole line(s)) stands 1 time(s), at a line start: true; New stands 0 time(s) before it is applied
PASS engine/src/trace.rs: HEAD equals PREV with pair(s) 7, 8, 9 applied (41947 against 41947 bytes; sha256 c8ea20da3c26b9a0)
PASS pair 7 (engine/src/trace.rs) at HEAD: Old 0 time(s), New 1 time(s)
PASS pair 8 (engine/src/trace.rs) at HEAD: Old 0 time(s), New 1 time(s)
PASS pair 9 (engine/src/trace.rs) at HEAD: Old 0 time(s), New 1 time(s)
PASS docs/adr/ADR-021-row-filter-on-viewport-query.md against BASE: 8 added, 0 removed (expected 8 and 0); 8 against ceiling 8
PASS KNOWN-LIMITATIONS.md against BASE: 5 added, 5 removed (expected 5 and 5); 10 against ceiling 12
PASS engine/src/trace.rs against BASE: 8 added, 3 removed (expected 8 and 3); 11 against ceiling 12
INFO numstat BASE...HEAD: 5	5	KNOWN-LIMITATIONS.md
INFO numstat BASE...HEAD: 8	0	docs/adr/ADR-021-row-filter-on-viewport-query.md
INFO numstat BASE...HEAD: 13	0	engine/src/dataset.rs
INFO numstat BASE...HEAD: 587	3	engine/src/stream.rs
INFO numstat BASE...HEAD: 8	3	engine/src/trace.rs
INFO numstat BASE...HEAD: 295	0	engine/tests/nan_filter_cost.rs
INFO numstat BASE...HEAD: 688	0	engine/tests/nan_filter_rows.rs
INFO numstat BASE...HEAD: 66	0	kernel/RESULTS.md
INFO numstat BASE...HEAD: 158	0	kernel/tests/nan_filter_rows_skp.rs
PASS merge base of HEAD and MAIN 66b1292a602b: 136d199c90c625a4572134a7d1ca33c7f0ff0c8b (expected BASE)
BYTES OK
```
Bytes check: OK. Pairs 1 to 4 were checked as parts of one line and pairs 5 to 9 as whole lines. Each Old stood once at PREV and each New not at all; at HEAD each Old stands 0 times and each New once. The ceilings hold: ADR-021 8/8, KNOWN-LIMITATIONS.md 10/12, trace.rs 11/12.

======================================================================
CHECK 2 — F2: the pattern was corrected after a result, and the script was run again at HEAD
======================================================================
The pattern was corrected after a result. Attempt 1's r-02-bounds.mjs printed FAIL on section 8 item 8 for TEST_LOCK. Its pattern was `pub const NAME: &str`, which cannot see TEST_LOCK. `git -C D:/wt/nan-build-1219 grep -n TEST_LOCK BASE -- engine/src/trace.rs` (exit 0) shows that TEST_LOCK is defined at BASE as a `pub(crate) static`.

The corrected pattern counts a name as defined at BASE when trace.rs at BASE declares it as a pub or pub(crate) const or static, of any type. The new file is D:/wt-data/nan-gate2-1219/r/r-03-bounds.mjs; the old one was not edited. Its header names every other change from r-02. None of them is to a pattern:
- HEAD, MAIN and MAINHEAD are the new ones, and 7 commits are expected.
- The lines on ruling -38's words and on engine/src since fee3246 read at PREV.
- The lines that read the R6 logs in D:/wt-data/nan-r6-1219 are dropped, because that folder is outside this gate's read bounds.

Write: one quoted here-document, write rc 0. My self-check for non-ASCII bytes in it did not run: `grep -c -P` exited 2 with `grep: -P supports only unibyte and UTF-8 locales`. I did not run it again. The file's one non-ASCII need, the section sign, is written as the escape \u00a7.

Run once, in the foreground:
  timeout 300 node D:/wt-data/nan-gate2-1219/r/r-03-bounds.mjs 2>&1 | head -c 2000000 > D:/wt-data/nan-gate2-1219/r/r-04-bounds.out
  exit=0. Script 16244 bytes, sha256 07837b4d9a2c5cd672009be715e2bfddc11f72ce0b8ebd757a9ab586dfadc214. Output 6422 bytes, sha256 ef20f39b4d41d76c3d0c467f80c2ec6ebdc5c4c236d82e02c1b31988e852c1c1.

The corrected script, D:/wt-data/nan-gate2-1219/r/r-03-bounds.mjs, whole, verbatim:
```
// The reviewer's bounds check for the NaN piece, gate 2: r-02-bounds.mjs of D:/wt-data/nan-gate-1219/r
// with the section 8 item 8 pattern CORRECTED AFTER A RESULT (attempt 1 printed FAIL on TEST_LOCK,
// a pub(crate) static that the old pattern, which looked for "pub const NAME: &str" only, could not see).
// Other changes from r-02, each forced by the new head or by this gate's read bounds, none to a pattern:
//  - HEAD is d091ae00; MAIN is D:/wt/read-main-1219zq at 66b1292a; commits in BASE..HEAD expected 7.
//  - The lines on ruling -38's words and on engine/src since fee3246 read at PREV (8a69b64e), the head
//    attempt 1 read; the commit PREV..HEAD is gate 2's check 1 (r-01-bytes.mjs).
//  - The lines that read the R6 run logs in D:/wt-data/nan-r6-1219 are dropped: that folder is outside
//    this gate's read bounds. kernel/RESULTS.md's prefix lines stay.
// Read only: git show / git diff and file reads.
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';

const WT = 'D:/wt/nan-build-1219';
const MAIN = 'D:/wt/read-main-1219zq';
const BASE = '136d199c90c625a4572134a7d1ca33c7f0ff0c8b';
const HEAD = 'd091ae009f929abf30d4c632527a57d913e9b0eb';
const PREV = '8a69b64e1da710a2137c46a7f5b742105e3b6b2d';
const FIX = 'fee324647226dbed50842f8eda3c240c824073bb';
const HARN = 'fafaca5d7047f30e4e41fb2ad69daab12edcb3fb';
const R6A = 'f83186d853a175509ce5e356f1cfe99f9e66c819';
const R6B = 'b931653c20e03d6d8fad308c03ab59f497dd28cc';
const MAINHEAD = '66b1292a602b1eb1c69906111edac77060eaa99f';

let fails = 0;
function line(ok, what) { if (!ok) fails++; console.log((ok ? 'PASS ' : 'FAIL ') + what); }
function info(s) { console.log('INFO ' + s); }
function git(dir, args, enc = 'utf8') {
  return execFileSync('git', ['-C', dir, ...args], { encoding: enc, maxBuffer: 256 * 1024 * 1024, timeout: 120000 });
}
function blob(rev, path) { return git(WT, ['show', `${rev}:${path}`], 'buffer'); }
const sha = (b) => createHash('sha256').update(b).digest('hex');

// 0. The range.
const mb = git(WT, ['merge-base', HEAD, MAINHEAD]).trim();
line(mb === BASE, `merge base of HEAD and main ${MAINHEAD.slice(0, 12)} is ${mb} (expected BASE)`);
const log = git(WT, ['log', '--format=%H', `${BASE}..${HEAD}`]).trim().split('\n');
line(log.length === 7, `commits in BASE..HEAD: ${log.length} (expected 7)`);
const pieceFiles = git(WT, ['diff', '--name-only', `${BASE}...${HEAD}`]).trim().split('\n');
const mainMoved = git(WT, ['diff', '--name-only', BASE, MAINHEAD, '--', ...pieceFiles]).trim();
line(mainMoved === '', `files of the piece changed on main since BASE: ${mainMoved === '' ? 'none' : mainMoved.replace(/\n/g, ', ')}`);

// 1. Ceilings: section 7 as Amendment 2 item 15, Amendment 4 item 3 and Amendment 6 item 4 set them.
const ceil = {
  'engine/src/stream.rs': 720,
  'engine/src/dataset.rs': 40,
  'engine/src/trace.rs': 12,
  'engine/tests/nan_filter_rows.rs': 1000,
  'engine/tests/nan_filter_cost.rs': 450,
  'kernel/tests/nan_filter_rows_skp.rs': 260,
  'kernel/RESULTS.md': 110,
  'KNOWN-LIMITATIONS.md': 12,
  'docs/adr/ADR-021-row-filter-on-viewport-query.md': 8,
};
const ceilTotal = Object.values(ceil).reduce((a, b) => a + b, 0);
line(ceilTotal === 2612, `ceilings sum to ${ceilTotal} over ${Object.keys(ceil).length} files (Amendment 6 item 4: 2,612 over 9)`);
const numstat = git(WT, ['diff', '--numstat', `${BASE}...${HEAD}`]).trim().split('\n').map((l) => l.split('\t'));
let total = 0;
for (const [a, d, f] of numstat) {
  const n = Number(a) + Number(d);
  total += n;
  if (!(f in ceil)) { line(false, `file ${f} is not in section 7 (${a}+${d}=${n})`); continue; }
  line(n <= ceil[f], `file ${f}: ${a}+${d}=${n} against ceiling ${ceil[f]}`);
}
line(numstat.length <= 9 && total <= 2612, `total ${total} over ${numstat.length} files against 2612 over 9`);

// 2. Section 8 items 1 and 2: no file in the barred set.
const barred = [/^Cargo\.toml$/, /\/Cargo\.toml$/, /^Cargo\.lock$/, /^protocol\//, /^renderer\//, /^frontends\//,
  /^engine\/src\/predicate\.rs$/, /^engine\/src\/pool\.rs$/, /^engine\/src\/fixture\.rs$/, /^kernel\/src\//];
const hit = pieceFiles.filter((f) => barred.some((r) => r.test(f)));
line(hit.length === 0, `section 8 items 1 and 2: files in the barred set: ${hit.length === 0 ? 'none' : hit.join(', ')}`);
const branchHead = git(WT, ['rev-parse', 'HEAD']).trim();
line(branchHead === HEAD, `the checkout is at HEAD (${branchHead}); BASE on origin/release/v0.2: ` +
  `${git(WT, ['branch', '-r', '--contains', BASE, '--list', 'origin/release/v0.2']).trim() === '' ? 'no' : 'yes'}`);

// Unified diff, zero context, for line-level sights.
const diff = git(WT, ['diff', '-U0', `${BASE}...${HEAD}`]);
const files = {};
let cur = null, oldLn = 0, newLn = 0;
for (const l of diff.split('\n')) {
  if (l.startsWith('diff --git ')) { cur = null; continue; }
  if (l.startsWith('+++ ')) { cur = l.slice(6); files[cur] = { add: [], del: [] }; continue; }
  if (l.startsWith('--- ')) continue;
  const h = /^@@ -(\d+)(?:,\d+)? \+(\d+)(?:,\d+)? @@/.exec(l);
  if (h) { oldLn = Number(h[1]); newLn = Number(h[2]); continue; }
  if (!cur) continue;
  if (l.startsWith('+')) { files[cur].add.push({ n: newLn, t: l.slice(1) }); newLn++; }
  else if (l.startsWith('-')) { files[cur].del.push({ n: oldLn, t: l.slice(1) }); oldLn++; }
}

// Section 8 item 6: no new pub item (pub(crate) is section 2.9's accessor, counted apart).
const rsFiles = Object.keys(files).filter((f) => f.endsWith('.rs'));
const barePub = [], crate = [];
for (const f of rsFiles) for (const a of files[f].add) {
  if (/^\s*pub\s/.test(a.t)) barePub.push(`${f} ${a.t.trim()}`);
  if (/^\s*pub\(crate\)/.test(a.t)) crate.push(`${f} ${a.t.trim()}`);
}
line(barePub.length === 0, `section 8 item 6: added bare pub items: ${barePub.length}${barePub.length ? ' ' + barePub.join(' | ') : ''}`);
info(`added pub(crate) lines: ${crate.length}: ${crate.join(' | ')}`);

// Section 8 item 8 and Amendment 1 item 2: no new trace mark; trace.rs doc-comment lines only.
const tr = files['engine/src/trace.rs'];
const trNonDoc = [...tr.add, ...tr.del].filter((x) => !/^\s*\/\/\//.test(x.t));
line(trNonDoc.length === 0, `engine/src/trace.rs: added or removed lines that are not doc comments: ${trNonDoc.length}`);
const baseTrace = blob(BASE, 'engine/src/trace.rs').toString('utf8');
const marks = new Set();
for (const f of rsFiles) for (const a of files[f].add) {
  for (const m of a.t.matchAll(/trace::([A-Z][A-Z_]+)/g)) marks.add(m[1]);
}
// CORRECTED PATTERN (after attempt 1's result): a name used is defined at BASE when trace.rs at BASE
// declares it as a pub or pub(crate) const or static, of any type.
const defAtBase = (m) => new RegExp(`^\\s*pub(?:\\(crate\\))?\\s+(?:const|static)\\s+${m}\\s*:`, 'm').exec(baseTrace);
for (const m of marks) { const d = defAtBase(m); info(`trace name ${m} at BASE: ${d ? d[0].trim() + ' ...' : 'not declared'}`); }
const newMarks = [...marks].filter((m) => !defAtBase(m));
line(newMarks.length === 0, `section 8 item 8: trace names used in added lines: ${[...marks].join(', ')}; not defined at BASE: ${newMarks.length ? newMarks.join(', ') : 'none'}`);

// Section 8 item 12: no assertion line of a test existing at BASE changed.
const allDel = [];
for (const f of Object.keys(files)) for (const d of files[f].del) allDel.push(`${f}#${d.n}: ${d.t.trim().slice(0, 110)}`);
const delAssert = allDel.filter((s) => /assert/.test(s));
line(delAssert.length === 0, `section 8 item 12: removed lines naming assert: ${delAssert.length}`);
for (const s of allDel) info(`removed ${s}`);
const testFilesAtBase = Object.keys(files).filter((f) => /\/tests\//.test(f)).filter((f) => {
  try { blob(BASE, f); return true; } catch { return false; }
});
line(testFilesAtBase.length === 0, `test files of the piece that exist at BASE: ${testFilesAtBase.length ? testFilesAtBase.join(', ') : 'none'}`);
const baseStream = blob(BASE, 'engine/src/stream.rs').toString('utf8').split('\n');
const testsStart = baseStream.findIndex((l) => /^mod tests \{/.test(l)) + 1;
const st = files['engine/src/stream.rs'];
const inOldTests = st.add.filter((a) => a.n >= testsStart);
const firstNew = inOldTests.findIndex((a) => /NaN under a float filter/.test(a.t));
const touchOld = inOldTests.slice(0, firstNew < 0 ? inOldTests.length : firstNew);
info(`stream.rs mod tests starts at BASE line ${testsStart}; added lines in it before the new nan_filter block: ${touchOld.length}: ${touchOld.map((a) => a.t.trim()).join(' | ')}`);
line(touchOld.every((a) => !/assert/.test(a.t)), `no added line inside BASE's existing stream.rs tests names assert`);

// Section 2.1 and 2.6 texts, byte for byte against the form in MAIN.
const form = readFileSync(`${MAIN}/governance/forms/engine/NAN-ROWS-UNDER-A-FLOAT-FILTER-DECIDED-ROW-BY-ROW-FULL-PREREGISTRATION.md`);
info(`form in MAIN: ${form.length} bytes, sha256 ${sha(form)}`);
const formT = form.toString('utf8');
const fence = /\n### \u00a72\.6[^\n]*\n[\s\S]*?\n```\n([\s\S]*?)\n```\n/.exec(formT);
const words = fence ? fence[1].split('\n') : [];
const addedStream = st.add.map((a) => a.t).join('\n');
const lits = [...addedStream.matchAll(/"(float filter[^"]*)"/g)].map((m) => m[1]);
line(words.length === 3, `section 2.6 fence lines read from the form: ${JSON.stringify(words)}`);
line(lits.length > 0 && lits.every((w) => words.includes(w)), `phase-word literals added in stream.rs: ${JSON.stringify(lits)}; each one of section 2.6's three`);
const s21 = /`(SET disabled_optimizers = [^`]*)` and `(RESET disabled_optimizers)`/.exec(formT);
const setC = /const FLOAT_FILTER_SET: &str = "([^"]*)";/.exec(addedStream);
const resetC = /const FLOAT_FILTER_RESET: &str = "([^"]*)";/.exec(addedStream);
line(!!s21 && !!setC && s21[1] === setC[1], `FLOAT_FILTER_SET equals section 2.1's text: ${setC && setC[1]}`);
line(!!s21 && !!resetC && s21[2] === resetC[1], `FLOAT_FILTER_RESET equals section 2.1's text: ${resetC && resetC[1]}`);

// Section 8 item 3: build_sql's body is untouched (no added or removed line inside it at HEAD).
const headStream = blob(HEAD, 'engine/src/stream.rs').toString('utf8').split('\n');
const bs = headStream.findIndex((l) => /^    fn build_sql\(/.test(l)) + 1;
let be = bs; while (be < headStream.length && headStream[be - 1] !== '    }') be++;
const inBuild = st.add.filter((a) => a.n >= bs && a.n <= be);
line(bs > 0 && inBuild.length === 0, `build_sql at HEAD lines ${bs}..${be}: added lines inside it: ${inBuild.length}`);

// The code the words' comment names "as read at fee3246": engine/src unchanged since (read at PREV).
const srcSince = git(WT, ['diff', '--name-only', FIX, PREV, '--', 'engine/src', 'kernel/src']).trim();
line(srcSince === '', `engine/src and kernel/src unchanged from ${FIX.slice(0, 12)} to PREV: ${srcSince === '' ? 'yes' : srcSince}`);
info(`engine/src and kernel/src files changed from PREV to HEAD: ${git(WT, ['diff', '--name-only', PREV, HEAD, '--', 'engine/src', 'kernel/src']).trim().replace(/\n/g, ', ') || 'none'}`);

// 3. The words: attempt 1's last commit's bytes against ADV-2026-12-19-38 as filed in MAIN (read at PREV).
const rdir = `${MAIN}/state/directives`;
const rname = readdirSync(rdir).filter((n) => n.startsWith('2026-12-19-advisor-ruling-adv-2026-12-19-38-'));
line(rname.length === 1, `ruling -38 files in MAIN: ${rname.length}`);
const ruling = readFileSync(`${rdir}/${rname[0]}`);
info(`ruling -38: ${ruling.length} bytes, sha256 ${sha(ruling)}`);
const rt = ruling.toString('utf8');
const fences = [...rt.matchAll(/````text\n([\s\S]*?)\n````/g)].map((m) => m[1]);
line(fences.length === 6, `fences of ruling -38: ${fences.length}`);
const want = [
  ['d1633a7f9447a20e80b5cb5dff84120941d95742c6fd01835f27c303e3aad4a5', 5118, 'fence 1, item 105'],
  null,
  ['30a48f9a0081fcc3a6ba6c7e5a9193e7c5bd0829376dafe76ba207798cbc5398', 209, 'fence 3, item 90 body'],
  null,
  ['24a08e165ede6a31ce44bb119e2744597c7ce013fabfe99621c9bf324a1a2413', 319, 'fence 5, item 90 comment'],
  ['799b3e7dfe40dee1dabddf23a73b0269ca31559890099fab7d045237621e377a', 2285, 'fence 6, ADR-021 Note'],
];
for (let i = 0; i < 6; i++) {
  if (!want[i]) continue;
  const b = Buffer.from(fences[i] + '\n', 'utf8');
  line(sha(b) === want[i][0] && b.length === want[i][1], `${want[i][2]}: ${b.length} bytes with final newline, sha256 ${sha(b)} against the ruling's ${want[i][1]} / ${want[i][0].slice(0, 16)}`);
}
const klBefore = blob(R6B, 'KNOWN-LIMITATIONS.md').toString('utf8');
const klHead = blob(PREV, 'KNOWN-LIMITATIONS.md').toString('utf8');
const kl = klBefore.split('\n');
line(kl[kl.length - 1] === '' && /^105\. /.test(kl[kl.length - 4]), `KNOWN-LIMITATIONS.md before: ends with a newline, its third line from the end begins "105. "`);
let built = kl.slice(0, kl.length - 4).join('\n') + '\n' + fences[0] + '\n';
const count = (s, sub) => s.split(sub).length - 1;
line(count(built, fences[1]) === 1, `item 5 body anchor (fence 2) stands once after item 105's replacement`);
built = built.replace(fences[1], fences[1] + fences[2]);
line(count(built, fences[3]) === 1, `item 5 comment anchor (fence 4) stands once`);
const at = built.indexOf(fences[3]) + fences[3].length;
built = built.slice(0, at) + fences[4] + built.slice(at);
line(built === klHead, `KNOWN-LIMITATIONS.md at PREV equals the file at ${R6B.slice(0, 12)} with items 4 and 5 applied (${Buffer.byteLength(built)} against ${Buffer.byteLength(klHead)} bytes)`);
const adrBefore = blob(R6B, 'docs/adr/ADR-021-row-filter-on-viewport-query.md');
const adrHead = blob(PREV, 'docs/adr/ADR-021-row-filter-on-viewport-query.md');
line(Buffer.concat([adrBefore, Buffer.from(fences[5] + '\n', 'utf8')]).equals(adrHead), `ADR-021 at PREV equals the file at ${R6B.slice(0, 12)} followed by fence 6`);
const lastFiles = git(WT, ['diff', '--name-only', R6B, PREV]).trim().split('\n');
line(lastFiles.length === 2, `attempt 1's last commit changes: ${lastFiles.join(', ')}`);
const klBase = blob(BASE, 'KNOWN-LIMITATIONS.md'), adrBase = blob(BASE, 'docs/adr/ADR-021-row-filter-on-viewport-query.md');
line(klBase.equals(Buffer.from(klBefore, 'utf8')) && adrBase.equals(adrBefore), `KNOWN-LIMITATIONS.md and ADR-021 at ${R6B.slice(0, 12)} equal BASE (only the last commit touches them)`);

// 4. R6: harness, append-only results (the run-log lines of r-02 are dropped; see the header).
const harnSince = git(WT, ['diff', '--name-only', HARN, HEAD, '--', 'engine/tests/nan_filter_cost.rs']).trim();
line(harnSince === '', `engine/tests/nan_filter_cost.rs unchanged from ${HARN.slice(0, 12)} to HEAD`);
const harnSha = sha(blob(HEAD, 'engine/tests/nan_filter_cost.rs'));
line(harnSha === 'deef7a9864a6bf64a4d6b6698266cb1a733bf7a9739fbcc8133be37aaed4109c', `harness sha256 at HEAD ${harnSha} equals the tester's step-1 reading`);
const resBase = blob(BASE, 'kernel/RESULTS.md'), resA = blob(R6A, 'kernel/RESULTS.md'), resB = blob(R6B, 'kernel/RESULTS.md'), resH = blob(HEAD, 'kernel/RESULTS.md');
const pre = (a, b) => b.length >= a.length && b.subarray(0, a.length).equals(a);
line(pre(resBase, resA), `kernel/RESULTS.md: BASE is a byte prefix of ${R6A.slice(0, 12)} (the first entry appended)`);
line(pre(resA, resB), `kernel/RESULTS.md: ${R6A.slice(0, 12)} is a byte prefix of ${R6B.slice(0, 12)} (the first entry unedited, the correction appended)`);
line(resB.equals(resH), `kernel/RESULTS.md: unchanged from ${R6B.slice(0, 12)} to HEAD`);
line(count(resBase.toString('utf8'), '### Correction before merge (') >= 1, `the page at BASE heads a correction "### Correction before merge (": ${count(resBase.toString('utf8'), '### Correction before merge (')} time(s)`);
const corr = resB.subarray(resA.length).toString('utf8');
line(/^\n### Correction before merge \(the tester, 2026-12-19\)\n/.test(corr), `the appended block begins with that heading`);
const claimWords = /(faster|slower|budget met|within budget|meets docs\/08|p95 under|speed-?up)/i;
const addedRes = files['kernel/RESULTS.md'].add.map((a) => a.t).filter((t) => claimWords.test(t));
line(addedRes.length === 0, `section 8 item 11: added RESULTS.md lines naming a speed or budget word: ${addedRes.length}`);

console.log(fails === 0 ? 'BOUNDS OK' : `BOUNDS FAIL ${fails}`);
process.exit(fails === 0 ? 0 : 1);
```

Attempt 1's output, D:/wt-data/nan-gate-1219/r/r-03-bounds.out (6593 bytes; exit 1), whole, verbatim (read with cat):
```
PASS merge base of HEAD and main 78f6aa0085c9 is 136d199c90c625a4572134a7d1ca33c7f0ff0c8b (expected BASE)
PASS commits in BASE..HEAD: 6 (expected 6)
PASS files of the piece changed on main since BASE: none
PASS ceilings sum to 2612 over 9 files (Amendment 6 item 4: 2,612 over 9)
PASS file KNOWN-LIMITATIONS.md: 5+5=10 against ceiling 12
PASS file docs/adr/ADR-021-row-filter-on-viewport-query.md: 8+0=8 against ceiling 8
PASS file engine/src/dataset.rs: 13+0=13 against ceiling 40
PASS file engine/src/stream.rs: 587+3=590 against ceiling 720
PASS file engine/src/trace.rs: 6+3=9 against ceiling 12
PASS file engine/tests/nan_filter_cost.rs: 295+0=295 against ceiling 450
PASS file engine/tests/nan_filter_rows.rs: 687+0=687 against ceiling 1000
PASS file kernel/RESULTS.md: 66+0=66 against ceiling 110
PASS file kernel/tests/nan_filter_rows_skp.rs: 157+0=157 against ceiling 260
PASS total 1835 over 9 files against 2612 over 9
PASS section 8 items 1 and 2: files in the barred set: none
PASS the checkout is at HEAD (8a69b64e1da710a2137c46a7f5b742105e3b6b2d); BASE on origin/release/v0.2: no
PASS section 8 item 6: added bare pub items: 0
INFO added pub(crate) lines: 1: engine/src/dataset.rs pub(crate) fn nan_facts(
PASS engine/src/trace.rs: added or removed lines that are not doc comments: 0
FAIL section 8 item 8: trace names used in added lines: PRODUCER_CANCELLED, TEST_LOCK; not defined at BASE: TEST_LOCK
PASS section 8 item 12: removed lines naming assert: 0
INFO removed KNOWN-LIMITATIONS.md#639: A GeoParquet file can store a bounding box for each row, in the columns its `covering.bbox` names. The map loa
INFO removed KNOWN-LIMITATIONS.md#641: <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in ADV-202
INFO removed KNOWN-LIMITATIONS.md#643: 105. **A filter on a column of floating-point numbers that holds NaN can return the wrong rows, with no messag
INFO removed KNOWN-LIMITATIONS.md#644: A column of 64-bit or 32-bit floating-point numbers can hold NaN, a value that is not a number; for a 64-bit c
INFO removed KNOWN-LIMITATIONS.md#645: <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in ADV-202
INFO removed engine/src/stream.rs#1307: Ok(()) => lease.release_healthy(),
INFO removed engine/src/stream.rs#1791: // bracketing both would have conflated.
INFO removed engine/src/stream.rs#1810: // (`producer_started → sql_prepared`), not assumed from its name.
INFO removed engine/src/trace.rs#411: /// both would have conflated.
INFO removed engine/src/trace.rs#417: /// assumed.
INFO removed engine/src/trace.rs#502: /// scored against this segment's share of [`SPAN_LEASE_TO_FIRST_ROW`].
fatal: path 'engine/tests/nan_filter_cost.rs' exists on disk, but not in '136d199c90c625a4572134a7d1ca33c7f0ff0c8b'
fatal: path 'engine/tests/nan_filter_rows.rs' exists on disk, but not in '136d199c90c625a4572134a7d1ca33c7f0ff0c8b'
fatal: path 'kernel/tests/nan_filter_rows_skp.rs' exists on disk, but not in '136d199c90c625a4572134a7d1ca33c7f0ff0c8b'
PASS test files of the piece that exist at BASE: none
INFO stream.rs mod tests starts at BASE line 2768; added lines in it before the new nan_filter block: 2: &FloatFilter::default(), | 
PASS no added line inside BASE's existing stream.rs tests names assert
INFO form in MAIN: 58660 bytes, sha256 6e87df1b955bf5bfd7ec04785ab1c9d06772e68c12f48652f353310a61c967fc
PASS section 2.6 fence lines read from the form: ["float filter setting","float filter NaN check","float filter reset"]
PASS phase-word literals added in stream.rs: ["float filter setting","float filter NaN check"]; each one of section 2.6's three
PASS FLOAT_FILTER_SET equals section 2.1's text: SET disabled_optimizers = 'filter_pushdown,statistics_propagation'
PASS FLOAT_FILTER_RESET equals section 2.1's text: RESET disabled_optimizers
PASS build_sql at HEAD lines 1463..1769: added lines inside it: 0
PASS engine/src and kernel/src unchanged from fee324647226 to HEAD: yes
PASS ruling -38 files in MAIN: 1
INFO ruling -38: 13710 bytes, sha256 0141f4cbffb184b438a529bcabb0ec5cd7e7a8035ac0e435af4a437918bc248f
PASS fences of ruling -38: 6
PASS fence 1, item 105: 5118 bytes with final newline, sha256 d1633a7f9447a20e80b5cb5dff84120941d95742c6fd01835f27c303e3aad4a5 against the ruling's 5118 / d1633a7f9447a20e
PASS fence 3, item 90 body: 209 bytes with final newline, sha256 30a48f9a0081fcc3a6ba6c7e5a9193e7c5bd0829376dafe76ba207798cbc5398 against the ruling's 209 / 30a48f9a0081fcc3
PASS fence 5, item 90 comment: 319 bytes with final newline, sha256 24a08e165ede6a31ce44bb119e2744597c7ce013fabfe99621c9bf324a1a2413 against the ruling's 319 / 24a08e165ede6a31
PASS fence 6, ADR-021 Note: 2285 bytes with final newline, sha256 799b3e7dfe40dee1dabddf23a73b0269ca31559890099fab7d045237621e377a against the ruling's 2285 / 799b3e7dfe40dee1
PASS KNOWN-LIMITATIONS.md before: ends with a newline, its third line from the end begins "105. "
PASS item 5 body anchor (fence 2) stands once after item 105's replacement
PASS item 5 comment anchor (fence 4) stands once
PASS KNOWN-LIMITATIONS.md at HEAD equals the file at b931653c20e0 with items 4 and 5 applied (355303 against 355303 bytes)
PASS ADR-021 at HEAD equals the file at b931653c20e0 followed by fence 6
PASS the last commit changes: KNOWN-LIMITATIONS.md, docs/adr/ADR-021-row-filter-on-viewport-query.md
PASS KNOWN-LIMITATIONS.md and ADR-021 at b931653c20e0 equal BASE (only the last commit touches them)
PASS engine/tests/nan_filter_cost.rs unchanged from fafaca5d7047 to HEAD
PASS harness sha256 at HEAD deef7a9864a6bf64a4d6b6698266cb1a733bf7a9739fbcc8133be37aaed4109c equals the tester's step-1 reading
PASS kernel/RESULTS.md: BASE is a byte prefix of f83186d853a1 (the first entry appended)
PASS kernel/RESULTS.md: f83186d853a1 is a byte prefix of b931653c20e0 (the first entry unedited, the correction appended)
PASS kernel/RESULTS.md: unchanged from b931653c20e0 to HEAD
PASS the page at BASE heads a correction "### Correction before merge (": 1 time(s)
PASS the appended block begins with that heading
PASS first entry: 14 table rows equal the 14 FIGURE lines of the first run's log
PASS correction: 14 table rows equal the 14 FIGURE lines of the second run's log
PASS second run: TRIAL lines 124, rows other than 12494 / 17934: 0
PASS second run: TRACED lines 62, none "cannot"
INFO second run result line: test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 1 filtered out; finished in 39.66s
PASS section 8 item 11: added RESULTS.md lines naming a speed or budget word: 0
BOUNDS FAIL 1
```

The new output, D:/wt-data/nan-gate2-1219/r/r-04-bounds.out (exit 0), whole, verbatim:
```
PASS merge base of HEAD and main 66b1292a602b is 136d199c90c625a4572134a7d1ca33c7f0ff0c8b (expected BASE)
PASS commits in BASE..HEAD: 7 (expected 7)
PASS files of the piece changed on main since BASE: none
PASS ceilings sum to 2612 over 9 files (Amendment 6 item 4: 2,612 over 9)
PASS file KNOWN-LIMITATIONS.md: 5+5=10 against ceiling 12
PASS file docs/adr/ADR-021-row-filter-on-viewport-query.md: 8+0=8 against ceiling 8
PASS file engine/src/dataset.rs: 13+0=13 against ceiling 40
PASS file engine/src/stream.rs: 587+3=590 against ceiling 720
PASS file engine/src/trace.rs: 8+3=11 against ceiling 12
PASS file engine/tests/nan_filter_cost.rs: 295+0=295 against ceiling 450
PASS file engine/tests/nan_filter_rows.rs: 688+0=688 against ceiling 1000
PASS file kernel/RESULTS.md: 66+0=66 against ceiling 110
PASS file kernel/tests/nan_filter_rows_skp.rs: 158+0=158 against ceiling 260
PASS total 1839 over 9 files against 2612 over 9
PASS section 8 items 1 and 2: files in the barred set: none
PASS the checkout is at HEAD (d091ae009f929abf30d4c632527a57d913e9b0eb); BASE on origin/release/v0.2: no
PASS section 8 item 6: added bare pub items: 0
INFO added pub(crate) lines: 1: engine/src/dataset.rs pub(crate) fn nan_facts(
PASS engine/src/trace.rs: added or removed lines that are not doc comments: 0
INFO trace name PRODUCER_CANCELLED at BASE: pub const PRODUCER_CANCELLED: ...
INFO trace name TEST_LOCK at BASE: pub(crate) static TEST_LOCK: ...
PASS section 8 item 8: trace names used in added lines: PRODUCER_CANCELLED, TEST_LOCK; not defined at BASE: none
PASS section 8 item 12: removed lines naming assert: 0
INFO removed KNOWN-LIMITATIONS.md#639: A GeoParquet file can store a bounding box for each row, in the columns its `covering.bbox` names. The map loa
INFO removed KNOWN-LIMITATIONS.md#641: <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in ADV-202
INFO removed KNOWN-LIMITATIONS.md#643: 105. **A filter on a column of floating-point numbers that holds NaN can return the wrong rows, with no messag
INFO removed KNOWN-LIMITATIONS.md#644: A column of 64-bit or 32-bit floating-point numbers can hold NaN, a value that is not a number; for a 64-bit c
INFO removed KNOWN-LIMITATIONS.md#645: <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in ADV-202
INFO removed engine/src/stream.rs#1307: Ok(()) => lease.release_healthy(),
INFO removed engine/src/stream.rs#1791: // bracketing both would have conflated.
INFO removed engine/src/stream.rs#1810: // (`producer_started → sql_prepared`), not assumed from its name.
INFO removed engine/src/trace.rs#411: /// both would have conflated.
INFO removed engine/src/trace.rs#417: /// assumed.
INFO removed engine/src/trace.rs#502: /// scored against this segment's share of [`SPAN_LEASE_TO_FIRST_ROW`].
fatal: path 'engine/tests/nan_filter_cost.rs' exists on disk, but not in '136d199c90c625a4572134a7d1ca33c7f0ff0c8b'
fatal: path 'engine/tests/nan_filter_rows.rs' exists on disk, but not in '136d199c90c625a4572134a7d1ca33c7f0ff0c8b'
fatal: path 'kernel/tests/nan_filter_rows_skp.rs' exists on disk, but not in '136d199c90c625a4572134a7d1ca33c7f0ff0c8b'
PASS test files of the piece that exist at BASE: none
INFO stream.rs mod tests starts at BASE line 2768; added lines in it before the new nan_filter block: 2: &FloatFilter::default(), | 
PASS no added line inside BASE's existing stream.rs tests names assert
INFO form in MAIN: 58660 bytes, sha256 6e87df1b955bf5bfd7ec04785ab1c9d06772e68c12f48652f353310a61c967fc
PASS section 2.6 fence lines read from the form: ["float filter setting","float filter NaN check","float filter reset"]
PASS phase-word literals added in stream.rs: ["float filter setting","float filter NaN check"]; each one of section 2.6's three
PASS FLOAT_FILTER_SET equals section 2.1's text: SET disabled_optimizers = 'filter_pushdown,statistics_propagation'
PASS FLOAT_FILTER_RESET equals section 2.1's text: RESET disabled_optimizers
PASS build_sql at HEAD lines 1463..1769: added lines inside it: 0
PASS engine/src and kernel/src unchanged from fee324647226 to PREV: yes
INFO engine/src and kernel/src files changed from PREV to HEAD: engine/src/trace.rs
PASS ruling -38 files in MAIN: 1
INFO ruling -38: 13710 bytes, sha256 0141f4cbffb184b438a529bcabb0ec5cd7e7a8035ac0e435af4a437918bc248f
PASS fences of ruling -38: 6
PASS fence 1, item 105: 5118 bytes with final newline, sha256 d1633a7f9447a20e80b5cb5dff84120941d95742c6fd01835f27c303e3aad4a5 against the ruling's 5118 / d1633a7f9447a20e
PASS fence 3, item 90 body: 209 bytes with final newline, sha256 30a48f9a0081fcc3a6ba6c7e5a9193e7c5bd0829376dafe76ba207798cbc5398 against the ruling's 209 / 30a48f9a0081fcc3
PASS fence 5, item 90 comment: 319 bytes with final newline, sha256 24a08e165ede6a31ce44bb119e2744597c7ce013fabfe99621c9bf324a1a2413 against the ruling's 319 / 24a08e165ede6a31
PASS fence 6, ADR-021 Note: 2285 bytes with final newline, sha256 799b3e7dfe40dee1dabddf23a73b0269ca31559890099fab7d045237621e377a against the ruling's 2285 / 799b3e7dfe40dee1
PASS KNOWN-LIMITATIONS.md before: ends with a newline, its third line from the end begins "105. "
PASS item 5 body anchor (fence 2) stands once after item 105's replacement
PASS item 5 comment anchor (fence 4) stands once
PASS KNOWN-LIMITATIONS.md at PREV equals the file at b931653c20e0 with items 4 and 5 applied (355303 against 355303 bytes)
PASS ADR-021 at PREV equals the file at b931653c20e0 followed by fence 6
PASS attempt 1's last commit changes: KNOWN-LIMITATIONS.md, docs/adr/ADR-021-row-filter-on-viewport-query.md
PASS KNOWN-LIMITATIONS.md and ADR-021 at b931653c20e0 equal BASE (only the last commit touches them)
PASS engine/tests/nan_filter_cost.rs unchanged from fafaca5d7047 to HEAD
PASS harness sha256 at HEAD deef7a9864a6bf64a4d6b6698266cb1a733bf7a9739fbcc8133be37aaed4109c equals the tester's step-1 reading
PASS kernel/RESULTS.md: BASE is a byte prefix of f83186d853a1 (the first entry appended)
PASS kernel/RESULTS.md: f83186d853a1 is a byte prefix of b931653c20e0 (the first entry unedited, the correction appended)
PASS kernel/RESULTS.md: unchanged from b931653c20e0 to HEAD
PASS the page at BASE heads a correction "### Correction before merge (": 1 time(s)
PASS the appended block begins with that heading
PASS section 8 item 11: added RESULTS.md lines naming a speed or budget word: 0
BOUNDS OK
```
F2: the rerun is OK. Sight 8 is clear: both trace names used in added lines are declared at BASE. The "fatal:" lines are git's stderr from the script's guarded tries, as in attempt 1. The R6 log comparisons were not repeated (outside my read bounds); attempt 1's results on them stand as filed.

======================================================================
CHECK 3 — each New, clause by clause, against the code at HEAD
======================================================================
None of these words is the human's. All are the advisor's, under the delegation of 2026-11-13. The code was read at HEAD by `git show d091ae00:<file>`, exit 0. It was read by symbol: stream_inner's producer closure, `Dataset::float_filter`, `FloatFilter`, `nan_fact`, `prepare_float_filter`, `check_nan`, `produce`, and the unit tests T1, T9, T10, T11 and T12 in stream.rs's nan_filter module. Since fee3246, where R1 and R3 ran, `git diff --numstat fee3246 HEAD -- engine/src engine/tests kernel/src kernel/tests` (exit 0) shows only:
- trace.rs 7/5;
- the new R6 harness;
- nan_filter_rows.rs 2/1 and nan_filter_rows_skp.rs 4/3, which are comment lines only (check 1).
So R3's green covers the test bodies at HEAD. This is paraphrase of my read unless a fence is marked verbatim.

**Pair 1, ADR-021 Note item 2**
- "A statement whose named float columns all hold no NaN in the open file keeps its plan." HOLDS.
  - `prepare_float_filter` returns before the SET when every named column's fact is Some(false). That is also the case when `float_filter` gives no columns.
  - When a fact is unknown, the SET, `check_nan` and the RESET all run before `conn.prepare(sql)` in `produce`. So the statement is prepared without the setting.
  - T11's "clean" cases test this (the NaN-free file, both unknown and known false), and so do T5 and T8.
  - The failed RESET is the Note's own "one case apart".
- "Until it is known whether a column holds NaN, every stream that names it reads the column to find out:" HOLDS.
  - The fact becomes Some only in `check_nan`, after its statement completes.
  - Every stream whose `prepare_float_filter` finds the fact None runs `check_nan` for that column. Every stream path reaches `produce` through `stream_inner`, which builds `self.float_filter(q)`.
  - Named cases under §31 are in G2.
- "the first," HOLDS.
- "any others started beside it," HOLDS.
  - Each stream has its own lease and its own producer thread.
  - `nan_fact` holds the lock only to read, and `check_nan` never holds it across the query. So nothing waits on another stream's check, and each concurrent stream finds the fact None.
- "and any stream after a read that did not finish." HOLDS.
  - `check_nan` stores nothing on `Guarded::Cancelled` or on an error. T12 (ii) asserts the fact is None after a check is cancelled.
  - The next stream finds None and checks. T11's "not yet known" case shows a check is made when the fact is None.

**Pair 2, ADR-021 Note item 1**
- "set before the statement" HOLDS. `prepare_float_filter`, which makes the SET, runs before `conn.prepare(sql)` in `produce`.
- "and, after it, undone or the connection discarded," HOLDS. In stream_inner's producer closure:
  - On an `Ok` outcome, FLOAT_FILTER_RESET runs when `setting_live` is set. If it fails, the closure calls `drop(lease)`.
  - On an `Err` outcome, the closure calls `drop(lease)`.
  - T9 shows that a dropped lease is not returned: after a cancel the next lease is another physical connection, with an empty setting.
  - T12 (i) shows the same discard after a cancel before the first batch.
  - T10 shows the completed path: the same connection comes back with an empty setting.
- "on the bundled DuckDB" HOLDS. The SET runs on the lease's connection, and T1 shows the bundled DuckDB accepts both names.

**Pair 3, KNOWN-LIMITATIONS item 105 body**
- "A filter whose floating-point columns all hold no NaN in the open file is decided as before." HOLDS, as pair 1's first clause.
- "To find out, the first filter that names a floating-point column after a file is opened reads that column, the whole of it where it holds no NaN, before its first rows come;" HOLDS.
  - `check_nan` runs `SELECT 1 ... WHERE isnan(col) LIMIT 1` with the SET already made, so no statistic can skip a group. It finds nothing until the last row of a NaN-free column.
  - It runs before `conn.prepare(sql)`, so before any rows.
  - The facts belong to the open Dataset: `nan_facts` starts as `Arc::default()` in `open_inner`.
  - G2 (i) applies.
- "the areas loaded together at that moment can each read it," HOLDS, as pair 1's "started beside it". "can" is hedged.
- "and it is read again after a read that did not finish." HOLDS, as pair 1's last clause. G2 (ii) applies.

**Pair 4, KNOWN-LIMITATIONS item 90 comment**
- "no file with such a stored value was run under such a filter;" HOLDS. This clause is retained from the Old text. The probe's N run had no filter (below).
- "the deciding probe's summary says of its file N that, in one area's query run with both names forced and no filter, the row with such a value was left out (state/consults/2026-12-19-nan-disabled-optimizers-deciding-probe-tester-report.md)." HOLDS.
  - The summary line ends, verbatim (part of the line, as it ends): `statement equals the engine's yes; N's q4 NaN row with both left out`.
  - The report's §5 labels N's statement, verbatim (whole line): `PLAN-EXPLAIN-BEGIN N | area [2599950, 1199950, 2600350, 1200350], no filter | none`.
  - Its §8 says (paraphrase) that N's NaN row is left out under both names.
  - The row is N's id 1, whose stored xmin is NaN, so it is "such a value".
  - The summary line itself carries only "N's q4 NaN row with both left out". "One area's query" and "no filter" come from §5 and §8. I take "summary" to cover the line and §8's reading. That is not untrue, so no finding.

**Pair 5, T7's doc (engine/tests/nan_filter_rows.rs, `a_duckdb_copy_written_file_gives_the_same_rows`)**
- "DuckDB's `COPY` wrote no smallest or largest value for the float column of the deciding probe's file C (its statistics lines);" HOLDS. The probe report's §4, verbatim (whole lines):
```
FILE C group 0 column f physical_type=DOUBLE statistics present: min=none max=none null_count=Some(0) distinct=Some(2)
FILE C group 1 column f physical_type=DOUBLE statistics present: min=none max=none null_count=Some(0) distinct=Some(3)
```
- "this test was green on main in R2" HOLDS. Build worker report 2's R2 section, verbatim (whole line): `    - Green: T5, T7, T8.`
- "and must stay green." This is an instruction. T7 is green at fee3246 by R3, and its body has not changed since.

**Pair 6, the kernel test file's module doc (kernel/tests/nan_filter_rows_skp.rs)**
- "statistics read -inf and -inf (the arrow-rs writer leaves NaN out of them)." HOLDS. This clause is retained. It matches the form's §4 K1 shape and FILTER_WITNESS_F64 (id 4 is -inf, id 5 is NaN).
- "The form's section 4 took that shape to lose id 5 on main;" HOLDS. §4's K1 row says main is red, with the NaN ids in such groups missing.
- "in R2 on main it did not (Amendment 5, item 1)," HOLDS.
  - Build worker report 2's R2 section, verbatim (whole line): `    - K1 passed.`
  - Amendment 5 item 1 records the failed prediction. It records it from the trial run, which R2 then repeats.
- "so K1 is a guard, green before and after the change." HOLDS.
  - Amendment 5 item 1 keeps K1 "as a guard".
  - R2 shows K1 green on main. R3's kernel run exited 0 at fee3246, and K1's body is unchanged since.
- "K2 is the test that was red on main:" HOLDS. R2, verbatim (whole line): `    - FAILED: `a_float_filter_above_a_groups_stored_values_keeps_its_nan_row_through_viewport_query` (K2, id 12 alone missing).`
- "its filter `f64 > 1e20` lost id 12 alone," HOLDS. K2 calls `delivered_ids("k2-above-1e20.parquet", "f64 > 1e20")`, and R2 is quoted above.
- "the NaN row of the row group it shares with 1e20." HOLDS. 12 % 7 = 5 gives NaN, and 13 % 7 = 6 gives 1e20. The file has two rows to a group, so ids 12 and 13 share a group.

**Pairs 7 to 9, engine/src/trace.rs**
- PRODUCER_STARTED: "For a stream whose filter names a float column not known to hold no NaN, the float-filter setting and, where they are made, the NaN check and the RESET also run after this mark and before [`SQL_PREPARED`]." HOLDS.
  - The SET is made when any named column's fact is not Some(false). The check runs only for None facts. The RESET runs only when all facts are then Some(false).
  - `prepare_float_filter` is called after the PRODUCER_STARTED mark and before `conn.prepare` and the SQL_PREPARED mark.
- SQL_PREPARED: "Where a float filter's setting, NaN check and RESET are made, that span holds them too." HOLDS, by the same order in `produce`.
- SPAN_STATEMENT_PREPARE: "For a stream whose filter names a Float32 or Float64 column not known to hold no NaN, the span also holds the float-filter setting and, where they are made, the NaN check and the RESET of the setting, so its cost then is not `conn.prepare()` alone." HOLDS. A name the schema lacks also gets the SET (`float_filter` counts it as a float column, and it fails closed). The sentence is an "if", not an "only if", so it stays true.

Tally: every clause holds. None is untrue, and there is none I cannot say. G2 names two cases that only a trace can show; under §31 they do not block.

======================================================================
CHECK 4 — F1, F3, F4, F5 at HEAD
======================================================================
- **F1: CLOSED.** "reads the column once" is gone from the Note (pair 1; at HEAD, Old 0 times, New once). The new sentence names the concurrent streams and the stream after a read that did not finish, and it holds (check 3).
- **F3: CLOSED.** The kernel module doc no longer says the K1 shape loses id 5 on main. It names R2's result and K2's red, and each clause holds (pair 6).
- **F4: CLOSED.** T7's doc no longer says DuckDB's writer keeps NaN in its statistics. It names file C's statistics lines and R2 (pair 5).
- **F5: CLOSED for its scope.** F5 named the three docs in trace.rs, and all three now say "not known to hold no NaN" and "where they are made" (pairs 7 to 9). The same overstatement remains in three `//` comments in stream.rs's `produce`. That is G1, which I missed in attempt 1.

======================================================================
CHECK 5 — the words worker's departure
======================================================================
The departure: the worker's report names its script and log by path and does not give them whole. I read both in D:/wt-data/nan-words2-1219.
- w-03-apply.mjs (4657 bytes):
  - It reads its copy w-02-ruling.md and checks the bytes and sha256 (that file's sha256 is 491a8d90…4c16 by my `sha256sum`, exit 0).
  - It takes the fences line by line and checks there are 18.
  - It checks each New against typed figures, which equal the ruling's.
  - It checks pre-conditions on the working-tree files: Old once (whole lines at a line start for pairs 5 to 9) and New absent.
  - It applies the pairs in order, checks post-conditions, then writes the five files.
- w-04-apply.log (2066 bytes, exit=0): every pre- and post-condition is true, the five files end with a newline, and 5 files were written.

It touches no evidence this gate relies on:
- Check 1 compares the committed blobs at PREV and HEAD with the ruling as filed in MAIN, by my own script.
- The worker's script worked on the working tree, not on blobs, but check 1 shows the committed bytes equal PREV plus the nine pairs, with no CR byte.

======================================================================
CHECK 6 — verdict and posture
======================================================================
Verdict for the piece at HEAD: PASS WITH NOTES.
- There is no Correctness or Evidence finding open. F1 is closed.
- G1 is Documentation, to fix before the merge. G2 is a record note under §31.
- Attempt 1's other holdings stand at HEAD: ceilings, sights (sight 8 now proven by script), R6, posture and decision 3. Since PREV only words changed (check 1).

Posture (a): changes nothing — docs/09's "Predicate admission" is untouched. The commit changes words only, and the setting's texts and the check stay engine-written, with the column quoted by `quote_ident` from the admitted `referenced_columns`.
Posture (b): changes nothing — no ticket, frame or field of the data plane's admission of a consumer (ADR-019, ADR-020) changes. No protocol/ or kernel/src file is in the diff (r-04, barred set none).
Posture (c): changes nothing — no command or capabilities/ file the page may call changes. No frontends/ file is in the diff (r-04, barred set none).

======================================================================
FINDINGS
======================================================================
**G1 — Documentation, must-fix before the merge. Does not block.** These comments are the worker's, not the human's wording.
- Where: three `//` comments in `produce` in engine/src/stream.rs. They carry the overstatement F5 found in trace.rs. With every named fact Some(false), `prepare_float_filter` returns at once and makes no setting, check or RESET. With a fact true, the setting is made but no check and no RESET.
- I missed this in attempt 1.
- At HEAD, verbatim (whole lines):
```
    // bracketing both would have conflated. For a filter naming a float column the span also holds
    // the float-filter setting, the NaN check and the RESET (`prepare_float_filter`), which run
    // between this mark and `SQL_PREPARED`.
```
```
    // The float-filter setting, the NaN check and the RESET, when the filter names a float column
    // (section 2.4); nothing at all otherwise.
```
```
    // (`producer_started → sql_prepared`), not assumed from its name; for a float filter that span
    // also holds the setting, the NaN check and the RESET made just above.
```
- Words for the custodian, line for line. Every line is under 100 columns, and the line counts are unchanged, so stream.rs stays at 590 of 720:
```
    // bracketing both would have conflated. For a filter naming a float column not known to hold
    // no NaN the span also holds the float-filter setting and, where they are made, the NaN check
    // and the RESET (`prepare_float_filter`), which run between this mark and `SQL_PREPARED`.
```
```
    // The float-filter setting and, where they are made, the NaN check and the RESET, when the
    // filter names a float column not known to hold no NaN (section 2.4); nothing at all otherwise.
```
```
    // (`producer_started → sql_prepared`), not assumed from its name; where a float filter's
    // setting, NaN check and RESET are made just above, that span holds them too.
```
- Clause check:
  - "not known to hold no NaN … setting": the SET runs unless every fact is Some(false).
  - "where they are made, the NaN check and the RESET": `check_nan` runs only for None facts, and the RESET only when all facts are then Some(false).
  - "after this mark and before SQL_PREPARED" / "made just above": the call sits between the two marks in `produce`.
  - "nothing at all otherwise": the early `return Ok(())`.
- The wording-blocks paragraph lets the worker apply these words with no re-gate and list them in the PR body. A correction that touches a code file's comment lines may still need the narrow read your practice asks for.

**G2 — Documentation (record), named cases under §31. Does not block.** These are the advisor's words. Two cases go past the literal "every" or "again" in pair 1 and pair 3, and only a trace shows them. A read that is not made costs nothing an operator can see.
- (i) A stream that ends before its float-filter step reads no column. That is a stream cancelled before its producer starts (the pre-prepare cancel check in `produce`), one whose SET fails, or one where an earlier named column's check fails. Each of these is reachable in ordinary use, for example on a pan, but the read it does not make cannot be observed.
- (ii) A stream reads nothing when another stream's read completes between `prepare_float_filter`'s first test and its check loop. The loop reads the fact again, lazily, for each column. The same holds after a read that did not finish, if another stream's read has completed meanwhile. This is timing inside one request.
- The custodian may bring them to the advisor for item 105's source comment. Proposed words, the advisor's to rule: "Not stated in the item, as no operator can see it: a stream that ends before its float-filter step (cancelled before its producer starts, or its SET or an earlier column's check failing) reads no column, and a stream that finds the fact stored by another stream's completed read before its own check reads nothing (prepare_float_filter)."

F2 (attempt 1) is closed by check 2. F6 and A1 are settled by the ruling's items 9 and 10. D1 to D7 stay recorded (item 11).

======================================================================
FILES READ (whole or in part)
======================================================================
MAIN D:/wt/read-main-1219zq at 66b1292a:
- state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-39-…-both-gates-again-narrowly.md (whole)
- state/consults/gates/2026-12-19-nan-rows-returned-by-a-greater-than-filter-on-a-float-column-build-gate-reviewer.md (CHECK 1's head, CHECKS 5 to 9, FINDINGS, FILES READ and the filing note)
- state/consults/gates/2026-12-19-nan-rows-returned-by-a-greater-than-filter-on-a-float-column-words-worker-report-2.md (whole, with its filing note)
- state/consults/gates/2026-12-19-nan-rows-returned-by-a-greater-than-filter-on-a-float-column-build-worker-report.md (by grep for R2)
- state/consults/gates/2026-12-19-nan-rows-returned-by-a-greater-than-filter-on-a-float-column-build-worker-report-2.md (by grep: R2, K1, K2, T7)
- governance/forms/engine/NAN-ROWS-UNDER-A-FLOAT-FILTER-DECIDED-ROW-BY-ROW-FULL-PREREGISTRATION.md (§7; Amendment 1 item 2, Amendment 2 item 15, Amendment 4 item 3 and Amendment 6 item 4 by grep; Amendment 5 whole; §4's T7, K1, M1 and M6 lines; §2.1 and §2.6 by script)
- state/directives ADV-2026-12-19-38 (by script only)
- state/consults/2026-12-19-nan-disabled-optimizers-deciding-probe-tester-report.md (summary line; §4's file C and N lines; §5's N plan head; §8; headings by grep)
- directory listing of state/consults/gates (the NaN files)
Checkout D:/wt/nan-build-1219 at HEAD d091ae00 (by git show, diff, grep, log):
- the diff PREV..HEAD (whole), its numstat and log
- engine/src/stream.rs (stream_inner's producer closure; float_filter; the FLOAT_FILTER constants; FloatFilter; nan_fact; prepare_float_filter; check_nan; produce to the parameter assembly; T1's head, T9, T10, T11 and T12; by grep for disabled_optimizers, float-filter comments and callers)
- engine/src/dataset.rs (by grep: nan_facts)
- engine/src/trace.rs (diff; TEST_LOCK by grep at BASE and HEAD)
- engine/tests/nan_filter_rows.rs (diff; test list by grep)
- kernel/tests/nan_filter_rows_skp.rs (module doc; expected_above; K1; K2)
- KNOWN-LIMITATIONS.md items 90 and 105 and ADR-021's Note (diff; the whole files by script)
- kernel/RESULTS.md, engine/tests/nan_filter_cost.rs (by script)
- rustfmt.toml and .rustfmt.toml (ls: absent)
Lead folders:
- D:/wt-data/nan-gate-1219/r: r-02-bounds.mjs (whole), r-03-bounds.out (whole), sizes of all three files
- D:/wt-data/nan-words2-1219: w-03-apply.mjs (whole), w-04-apply.log (whole), w-02-ruling.md (sha256 only), sizes of all ten files
My folder D:/wt-data/nan-gate2-1219/r: r-01-bytes.mjs, r-02-bytes.out, r-03-bounds.mjs, r-04-bounds.out (written by me, read back by cat, cut, awk, wc and sha256sum).

Command exit codes, outside the scripts: every read command exited 0, with three exceptions:
- the `grep -c -P` self-check exited 2, as reported in check 2;
- `ls` of the two rustfmt files reported both absent;
- my first `wc`/`grep` outline of the attempt-1 report exited 0.
I ran no build, test, cargo, npm, gh, fetch or push, and took no hold.

No call was refused.

---

*Custodian's filing note (2026-12-19): the reviewer's build-gate hand-back, attempt 2, narrow, whole as it arrived; the harness kept the message's full text in a file, copied here byte for byte (68666 bytes, sha256 3c07de77c810a344043c2d1c2c28273b05f03ea407cda7c39ff42f51528c8655, no final newline). The reviewer af991f3485c548025, claude-opus-5-5 alone by the facts script, its calls from 2026-12-19T21:00:36Z to 2026-12-19T21:12:07Z; the main checkout appears only as the shell's working folder. The custodian's check: the four files in the reviewer's folder D:/wt-data/nan-gate2-1219/r (r-01-bytes.mjs, r-02-bytes.out, r-03-bounds.mjs, r-04-bounds.out) each equal, byte for byte, a script or an output this report gives. Check 2 reran its bounds script with the pattern corrected after a result, as ADV-2026-12-19-39 item 8 allows, the old script unedited. Its G1 (three comments in produce in engine/src/stream.rs that carry F5's overstatement), with words, and its G2 (two cases only a trace shows, for item 105's source comment), with words, go to the advisor before the merge request, with the architect's D3.*
