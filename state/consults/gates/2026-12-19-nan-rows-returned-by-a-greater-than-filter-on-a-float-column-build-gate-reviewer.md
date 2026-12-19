VERDICT: FAIL — the NaN piece at 8a69b64e; own bounds check FAIL; ceilings held; sights clear; -34 questions answered; T7 comment wrong; words 1 untrue, 0 cannot say; posture (a) changes nothing (b) changes nothing (c) changes nothing; check's statement changes nothing; decision 3 as §3 — reviewed: cut/nan-rows-returned-by-a-greater-than-filter-on-a-float-column @ 8a69b64e1da710a2137c46a7f5b742105e3b6b2d

Why it fails: the code's Correctness and Evidence are closed. One sentence of the ADR-021 Note is untrue as a limit, in a way ordinary use reaches. That is red-line text, so under the proportional-gates paragraph it counts as Correctness. Replacement words are in F1. The own bounds check FAIL is a fault in my instrument, not in the piece; check 1 explains it. The script and its output are given whole and were not edited or rerun.

Some read commands ran before a context break in this session. For those, the outputs below are labelled paraphrase. Every command was a read command, and each exited 0 unless I state otherwise.

======================================================================
CHECK 1 — own bounds script
======================================================================
Command (one run, foreground):
  timeout 600 node D:/wt-data/nan-gate-1219/r/r-02-bounds.mjs 2>&1 | head -c 2000000 > D:/wt-data/nan-gate-1219/r/r-03-bounds.out
  exit=1 (BOUNDS FAIL 1)

r-01-bounds.mjs was written and never run. It held a non-ASCII character and a heading pattern (`\n## §2\.6`) that could not match the form's `### §2.6`. r-02 was written fresh with a quoted here-document.

The script, D:/wt-data/nan-gate-1219/r/r-02-bounds.mjs, whole (17470 bytes), verbatim:
```
// The reviewer's bounds check for the NaN piece. Read only: git show / git diff and file reads.
// r-01-bounds.mjs was never run: it held a non-ASCII character and a heading pattern that could not match.
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';

const WT = 'D:/wt/nan-build-1219';
const MAIN = 'D:/wt/read-main-1219zn';
const BASE = '136d199c90c625a4572134a7d1ca33c7f0ff0c8b';
const HEAD = '8a69b64e1da710a2137c46a7f5b742105e3b6b2d';
const FIX = 'fee324647226dbed50842f8eda3c240c824073bb';
const HARN = 'fafaca5d7047f30e4e41fb2ad69daab12edcb3fb';
const R6A = 'f83186d853a175509ce5e356f1cfe99f9e66c819';
const R6B = 'b931653c20e03d6d8fad308c03ab59f497dd28cc';
const MAINHEAD = '78f6aa0085c931e8ae85523bb06c9ca738098231';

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
line(log.length === 6, `commits in BASE..HEAD: ${log.length} (expected 6)`);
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
const newMarks = [...marks].filter((m) => !new RegExp(`pub const ${m}: &str`).test(baseTrace));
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

// The code the words' comment names "as read at fee3246": engine/src unchanged since.
const srcSince = git(WT, ['diff', '--name-only', FIX, HEAD, '--', 'engine/src', 'kernel/src']).trim();
line(srcSince === '', `engine/src and kernel/src unchanged from ${FIX.slice(0, 12)} to HEAD: ${srcSince === '' ? 'yes' : srcSince}`);

// 3. The words: the last commit's bytes against ADV-2026-12-19-38 as filed in MAIN.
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
const klHead = blob(HEAD, 'KNOWN-LIMITATIONS.md').toString('utf8');
const kl = klBefore.split('\n');
line(kl[kl.length - 1] === '' && /^105\. /.test(kl[kl.length - 4]), `KNOWN-LIMITATIONS.md before: ends with a newline, its third line from the end begins "105. "`);
let built = kl.slice(0, kl.length - 4).join('\n') + '\n' + fences[0] + '\n';
const count = (s, sub) => s.split(sub).length - 1;
line(count(built, fences[1]) === 1, `item 5 body anchor (fence 2) stands once after item 105's replacement`);
built = built.replace(fences[1], fences[1] + fences[2]);
line(count(built, fences[3]) === 1, `item 5 comment anchor (fence 4) stands once`);
const at = built.indexOf(fences[3]) + fences[3].length;
built = built.slice(0, at) + fences[4] + built.slice(at);
line(built === klHead, `KNOWN-LIMITATIONS.md at HEAD equals the file at ${R6B.slice(0, 12)} with items 4 and 5 applied (${Buffer.byteLength(built)} against ${Buffer.byteLength(klHead)} bytes)`);
const adrBefore = blob(R6B, 'docs/adr/ADR-021-row-filter-on-viewport-query.md');
const adrHead = blob(HEAD, 'docs/adr/ADR-021-row-filter-on-viewport-query.md');
line(Buffer.concat([adrBefore, Buffer.from(fences[5] + '\n', 'utf8')]).equals(adrHead), `ADR-021 at HEAD equals the file at ${R6B.slice(0, 12)} followed by fence 6`);
const lastFiles = git(WT, ['diff', '--name-only', R6B, HEAD]).trim().split('\n');
line(lastFiles.length === 2, `the last commit changes: ${lastFiles.join(', ')}`);
const klBase = blob(BASE, 'KNOWN-LIMITATIONS.md'), adrBase = blob(BASE, 'docs/adr/ADR-021-row-filter-on-viewport-query.md');
line(klBase.equals(Buffer.from(klBefore, 'utf8')) && adrBase.equals(adrBefore), `KNOWN-LIMITATIONS.md and ADR-021 at ${R6B.slice(0, 12)} equal BASE (only the last commit touches them)`);

// 4. R6: harness, append-only results, the tables against the run logs.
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
const first = resA.subarray(resBase.length).toString('utf8');
function tables(text) {
  const rows = new Map();
  for (const l of text.split('\n')) {
    let m = /^\| (S'|FW) \| (first|later) \| (first batch|drain) \| (\d+) \| (\d+) \| (\d+) \| (\d+) \|$/.exec(l);
    if (m) { rows.set(`${m[1]}|${m[2]}|${m[3]}`, m.slice(4, 8).join(',')); continue; }
    m = /^\| (S'|FW) \| (first stream, span|first stream, first batch less span|later stream, span) \| (\d+) \| (\d+) \| (\d+) \| (\d+) \|$/.exec(l);
    if (m) rows.set(`${m[1]}|${m[2]}`, m.slice(3, 7).join(','));
  }
  return rows;
}
function figures(path) {
  const rows = new Map();
  const fn = { sprime: "S'", fw: 'FW' };
  const tn = { first_span: 'first stream, span', first_rest: 'first stream, first batch less span', later_span: 'later stream, span' };
  for (const l of readFileSync(path, 'utf8').split(/\r?\n/)) {
    let m = /^FIGURE file=(sprime|fw) stream=(first|later) clock=(first_batch|drain) n=31 p50_us=(\d+) p95_us=(\d+) min_us=(\d+) max_us=(\d+)$/.exec(l);
    if (m) { rows.set(`${fn[m[1]]}|${m[2]}|${m[3] === 'first_batch' ? 'first batch' : 'drain'}`, m.slice(4, 8).join(',')); continue; }
    m = /^FIGURE file=(sprime|fw) traced (first_span|first_rest|later_span) n=31 p50_us=(\d+) p95_us=(\d+) min_us=(\d+) max_us=(\d+)$/.exec(l);
    if (m) rows.set(`${fn[m[1]]}|${tn[m[2]]}`, m.slice(3, 7).join(','));
  }
  return rows;
}
function same(a, b) { return a.size === b.size && [...a].every(([k, v]) => b.get(k) === v); }
const t1 = tables(first), f1 = figures('D:/wt-data/nan-r6-1219/r-15-run-1.log');
line(t1.size === 14 && same(t1, f1), `first entry: ${t1.size} table rows equal the ${f1.size} FIGURE lines of the first run's log`);
const t2 = tables(corr), f2 = figures('D:/wt-data/nan-r6-1219/r-29-run-2.log');
line(t2.size === 14 && same(t2, f2), `correction: ${t2.size} table rows equal the ${f2.size} FIGURE lines of the second run's log`);
const run2 = readFileSync('D:/wt-data/nan-r6-1219/r-29-run-2.log', 'utf8');
const trial = [...run2.matchAll(/^TRIAL file=(\w+) trial=\d+ stream=\w+ first_batch_us=\d+ drain_us=\d+ rows=(\d+)/gm)];
const badRows = trial.filter((m) => m[2] !== (m[1] === 'sprime' ? '12494' : '17934'));
line(trial.length === 124 && badRows.length === 0, `second run: TRIAL lines ${trial.length}, rows other than 12494 / 17934: ${badRows.length}`);
const traced = [...run2.matchAll(/^TRACED file=\w+ trial=\d+ (.*)$/gm)];
line(traced.length === 62 && traced.every((m) => !/cannot/.test(m[1])), `second run: TRACED lines ${traced.length}, none "cannot"`);
info(`second run result line: ${(/^test result:.*$/m.exec(run2) || ['none'])[0]}`);
const claimWords = /(faster|slower|budget met|within budget|meets docs\/08|p95 under|speed-?up)/i;
const addedRes = files['kernel/RESULTS.md'].add.map((a) => a.t).filter((t) => claimWords.test(t));
line(addedRes.length === 0, `section 8 item 11: added RESULTS.md lines naming a speed or budget word: ${addedRes.length}`);

console.log(fails === 0 ? 'BOUNDS OK' : `BOUNDS FAIL ${fails}`);
process.exit(fails === 0 ? 0 : 1);
```

Its output, D:/wt-data/nan-gate-1219/r/r-03-bounds.out, whole (6593 bytes), verbatim:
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

The one FAIL is a fault in my instrument. Sight 8 is clear on reading:
- My test treated every `trace::NAME` used in the added lines as a mark and required a `pub const NAME: &str` at BASE.
- The added test code uses `crate::trace::TEST_LOCK` five times (`git diff -U0 BASE...HEAD -- engine/src/stream.rs | grep -c "trace::TEST_LOCK"` gives 5).
- At BASE, TEST_LOCK in engine/src/trace.rs is a `pub(crate) static TEST_LOCK: Mutex<()>`, the existing serialisation lock for the trace tests. It is not a mark. The command was `git grep -n -E "TEST_LOCK:|pub const PRODUCER_CANCELLED" BASE -- engine/src/trace.rs`, rc 0; paraphrase of its output: both items exist at BASE.
- PRODUCER_CANCELLED is a `pub const` at BASE.
- No mark is added; trace.rs changes doc lines only (PASS above).

The three "fatal:" lines are git's stderr from my try/catch probe for test files that did not exist at BASE. They are expected.

Ceilings held: 1835 lines over 9 files, against 2612 over 9.

Sights:
- 1 and 2: no barred file.
- 6: no bare pub. The one pub(crate) is §2.9's accessor, `nan_facts`.
- 8: clear on reading (above).
- 12: no assertion of an existing test changed. The only added lines inside BASE's existing tests are one `&FloatFilter::default(),` argument and a blank line.

======================================================================
CHECK 2 — the change against the form, by reading
======================================================================
Commands: git show HEAD:engine/src/stream.rs, HEAD:engine/src/dataset.rs and HEAD:engine/src/cancel.rs, read in parts with sed -n; git diff BASE...HEAD for engine/src/stream.rs, engine/src/dataset.rs and engine/src/trace.rs; and the git grep of call sites below. All rc 0.

- **§2's order in the producer (paraphrase).** `produce` marks PRODUCER_STARTED and checks for cancel before the prepare. It then calls `prepare_float_filter(conn, path, cancel, float)?`, and only after that runs `conn.prepare`.
  - `prepare_float_filter` returns early when the list is empty or every named column is known false.
  - Otherwise it runs the SET (an error goes through classify with "float filter setting") and sets `setting_live`.
  - It then runs `check_nan` for each column whose fact is unknown.
  - If every fact is then false and the RESET succeeds, it clears `setting_live`. That is the step-4 undo.
  - This is §2.4's order.
- **The setting's two texts.** They equal §2.1 byte for byte (script lines 42–43).
- **The check.**
  - Statement: `SELECT 1 FROM read_parquet(?, hive_partitioning = 0) WHERE isnan(<quoted column>) LIMIT 1`.
  - It runs under `CancelToken::execute_guarded` and drains its rows.
  - On Guarded::Cancelled it marks PRODUCER_CANCELLED and returns Cancelled. Guarded::Err goes through classify with "float filter NaN check".
  - The fact is written only on Ok. The mutex is held only to read or insert, and a poisoned lock is recovered.
- **RESET on every way out** (in `stream_inner`'s lease decision, after `thread_cancel.detach()`):
  - Ok: `undone = !setting_live || execute_batch(FLOAT_FILTER_RESET).is_ok()`; undone leads to `release_healthy`, otherwise the lease is dropped (discarded).
  - Err, which covers error, cancel and a dropped consumer (flush leads to Cancelled leads to Err): `drop(lease)`.
  - A row limit ends Ok and so gets the RESET.
  - T9 (cancel) and T10 (drain) show a clean setting on the next lease.
- **§2.10 In.** Every stream through `stream_inner`. The 2-line pub(crate) accessor and the constants are as listed.
- **§2.10 Out.**
  - build_sql untouched (script line 44); admission, predicate.rs, pool.rs and CONFIGURE_SQL untouched.
  - `stream_for_publish` shares stream_inner, but a publish with a row filter is refused before streaming. The frontends test `a_row_predicate_refuses_through_the_export_with_the_p0_message_and_stashes_nothing` in frontends/shell/src-tauri/src/publish.rs shows this.
  - slice-host's raw `StreamParams` carry no filter: `EngineSourceFactory::create_from_raw_params` in kernel/src/lib.rs builds only `ViewportQuery::viewport`, `all` or `with_limit`.
  - Nothing else is outside the list.
- **The facts on the open dataset.** `Dataset.nan_facts: Arc<Mutex<HashMap<String,bool>>>` is made in `open_inner`, so it lives as long as the open dataset. `float_filter` clones the Arc.
- **§2.6's three phase words.** Two are used ("float filter setting", "float filter NaN check"), each byte-equal to the fence (script lines 40–41). "float filter reset" is unused because a failed RESET discards the lease without a message, which §2.6 allows (it names the word, not a duty to emit it).
- **Caller rule.**
  - Command: `git grep -n -E "prepare_float_filter\(|check_nan\(|float_filter\(|FLOAT_FILTER_..|nan_facts\(|setting_live" HEAD -- engine kernel frontends`, rc 0.
  - Paraphrase: `float_filter` is called by `stream_inner`; `prepare_float_filter` by `produce`; `check_nan` by `prepare_float_filter`; `nan_facts` by `float_filter`. The rest are tests.
  - `stream_inner` is reached from `open_engine_stream` in kernel/src/lib.rs, which is the product caller. Every new item is private apart from `pub(crate) nan_facts`.
- **§9's other drafter checks.**
  - No JSON on the path.
  - The setting is per connection; the lease is either undone or discarded.
  - No blocking on the caller's thread: `float_filter` is a schema read in memory; the check runs on the producer thread.
  - No CRS or float32 coordinate touch.
- **Note.** The doc-line edits in engine/src/trace.rs (on PRODUCER_STARTED, SQL_PREPARED and SPAN_STATEMENT_PREPARE) say the setting, check and RESET run "for a stream whose filter names a float column". They run only when that column's fact is true or unknown. See F5.

======================================================================
CHECK 3 — the tests' power; R4
======================================================================
Commands: git show HEAD:engine/tests/nan_filter_rows.rs, HEAD:kernel/tests/nan_filter_rows_skp.rs, and the stream.rs `nan_filter` module (sed -n in parts); grep of the build worker's logs in D:/wt-data/nan-build-1219/w (R1, R2 and the M-logs). All rc 0.

- **T2–T8 and the model.**
  - Every case compares the stream's ids with an independent model, `ord`: NaN is greatest and NaN==NaN.
  - The filter set covers `>`, `>=`, `>1e200`, `NOT(>)`, `<>`, `<`, `<=`, `=`, BETWEEN and IN, plus S4–S7, which include `f > g`, `f + 1 > 0` and `f * 2 > g`.
  - Shapes are All, Area(1,n), Area(2,4), Area(4,12) for six groups, and Limit, where the test checks a subset and the count.
  - These turn red on main. From R2's engine log w-12-r2-engine.log:
    - `grep -c` gives 70 failing-case lines;
    - S2 `f > 0` All gave [3, 4, 5] against [2, 3, 4, 5];
    - S3 and Float32 gave the same.
- **T9–T12, unit tests in stream.rs.**
  - T9 (cancel) and T10 (drain) cover the RESET and the lease outcome.
  - T1 covers the two texts and that a misspelt name is refused.
  - T6 covers the check's shapes.
  - T11 covers the setting under each fact state, including step 4's RESET at function level, beyond what Amendment 2 item 4 declares.
  - T12 (i) cancels before the first batch. T12 (ii) uses the scan hook between the prepare and the query, and asserts Err(Cancelled) with the fact left at None.
- **R4 (paraphrase of the logs, by grep).**
  - Each mutation in the worker's table turned the tests it names red.
  - M1 and M6: K2 red (delivered [2, 3, 5, 9, 10]), K1 green.
  - M2: S2 `f > 0` red. M3: S1 `f > 0` red. M8: T4 and T2's S3 red. M10: T12 (ii) red.
  - T12 (i) does not reach M10; (ii) does.
  - Power is adequate.
- **Gap.** The mutations' diffs are not recorded, only described in words (F6, Documentation).
- **Commit 1.**
  - `git diff --numstat BASE 3e7573ef` gives stream.rs +227 (a single hunk inside `mod tests`), nan_filter_rows.rs +687 and nan_filter_rows_skp.rs +157.
  - `git diff --stat 3e7573ef HEAD` on the two test files is empty, so they are unchanged since red-first.
  - K2's test name is present at 3e7573ef.

======================================================================
CHECK 4 — ADV-34 item 4's three questions; item 5's T7 comparison
======================================================================
- **(i) K2 on main in R2.** Per D:/wt-data/nan-build-1219/w/w-14-r2-kernel.log (grep, rc 0; paraphrase):
  - K2 FAILED, delivered [2, 3, 5, 9, 10] against the expected {2, 3, 5, 9, 10, 12}. Only id 12 is missing.
  - K1 passed on main.
- **(ii) K1 and K2 under M1 and M6.** Per w-23 (M1) and w-29 (M6): K2 is red with the same [2, 3, 5, 9, 10] in both; K1 is green in both.
- **(iii) Does any other sentence of the form rest on the failed premise** (that ids 4 and 5's −inf/−inf group loses id 5)?
  - None of the form's binding sentences does. §1 claims rows only after the change, and K1 is green at HEAD. Amendment 2 item 12 (K1 and K2 cross the seam) holds. Amendment 5 already records the premise as failed.
  - Outside the form, the module header comment of kernel/tests/nan_filter_rows_skp.rs still asserts the premise (F3, Documentation).
  - Item 105's sentence on "the group whose largest stored value is below 0" is an instance from the probe's S2 (a finite −2.0 bound), not a claim about every such group, so it holds. K1 shows that a −inf-bounded group kept its NaN on main, which ADV-34 item 7 records.
- **Item 5, T7 against the probe's file C.**
  - T7's COPY CASE expression, `range(1,4097)`, ROW_GROUP_SIZE 2048 and two groups equal the probe's C-WRITE-SQL. The NaN ids are 2 and 2050.
  - T7 adds a bbox struct column, the `geo` KV metadata, and a fixed point at (2600000, 1200000) where the probe used (2600001, 1200001). That does not matter for T7's cases, All and Limit(5).
  - The values and the row groups are the same.

======================================================================
CHECK 5 — ADV-38 item 8: the T7 comment against the probe
======================================================================
The comment in engine/tests/nan_filter_rows.rs, in the doc of `a_duckdb_copy_written_file_gives_the_same_rows`, reads (verbatim, the whole line):
```
/// it. DuckDB's writer keeps NaN in its statistics, so this is green on main and must stay green.
```
- It is wrong. The deciding probe's report (state/consults/2026-12-19-nan-disabled-optimizers-deciding-probe-tester-report.md; paraphrase) shows file C, groups 0 and 1, with min=none and max=none, null_count Some(0), and distinct counts Some(2) and Some(3).
- The writer stores no smallest or largest value for the column at all. The ADR Note's own third item agrees: "DuckDB's own `COPY` wrote neither for the float column".
- Corrected words for that line, worker's text, not the human's: "it. DuckDB's `COPY` stores no smallest or largest value for this column (the deciding probe's file C: min=none, max=none in both groups), so no statistics-based drop can lose a NaN row here; this is green on main and must stay green."

======================================================================
CHECK 6 — R6
======================================================================
- **Harness.** engine/tests/nan_filter_cost.rs is unchanged since fafaca5, with sha256 deef7a98… (script lines 60–61). By reading, it matches §6 R6 and Amendment 1 item 3:
  - S′ is first_batch_factorial's spec_s (100k features, 100 vertices, a hole every 7, chunk and row group 8192, DeclaredBySource) with MultiType; FW uses FilterWitness;
  - far-quarter bbox; `area > 4980.356077036669` and `"f64" > 1`;
  - 1 warm-up plus 31 trials; first and later streams; first-batch and drain clocks;
  - nearest-rank p50 (the 16th value) and p95 (the 30th);
  - a traced series of the PRODUCER_STARTED→SQL_PREPARED span;
  - NaN counted with the parquet crate.
- **Correction against Amendment 6.**
  - The first entry is unedited and the correction is appended under the page's existing heading form (script lines 62–66).
  - Both tables equal their logs' FIGURE lines (lines 67–68).
  - The second run: 124 trials with the expected rows, 62 traced lines, and result ok (lines 69–71).
- **No cost or docs/08 claim.** Script line 72 finds no speed or budget words. By reading, both blocks say no docs/08 budget or claim.
- **Note.** The first entry still says the run had the machine alone; the appended correction says that was untrue of it. That is acceptable under Amendment 6 item 3, which keeps the first entry unedited.

======================================================================
CHECK 7 — the advisor's words, clause by clause
======================================================================
The bytes equal ADV-38's fences (check 1). Command: `git diff BASE HEAD -- KNOWN-LIMITATIONS.md docs/adr | grep -E "^[+-]" | cut -c1-3000`, rc 0. None of these words is the human's; all are the advisor's, under the delegation of 2026-11-13.

**Item 105**
- Title, "counts NaN as larger than every number, and each area then reads the whole file": holds. T1 and T2 show the ordering. The cost run shows the whole-file read: with the setting, 100,000 rows out of the scan.
- Title, "The v0.2 branch and v0.1.0 do not have this change: there the same filter can return the wrong rows, with no message": holds.
  - The v0.2 probe reports "differ 0" against main's rows.
  - The v0.1.0 polygons probe says the 64-bit files gave main's rows and the Float32 filters were refused.
  - release/v0.2's tip is 514f9e11. 23730b73 is its ancestor (`merge-base --is-ancestor`, rc 0), and `git log 23730b73..origin/release/v0.2 -- engine/src kernel/src Cargo.lock` is empty.
- "for a 64-bit column the Feature tab and the Table show it as `NaN`": holds. `displayValue`'s float64 arm in frontends/shell/src/attributes/values.ts shows `String(value.number)`.
- "On `main`, when a filter names such a column and that column holds NaN … DuckDB decide the filter row by row, and DuckDB orders NaN above every number and equal to itself": holds (prepare_float_filter; T1; T2).
- "So `f > 0` and `f > 1e200` keep every NaN row, `f < 0` and `NOT (f > 0)` keep none, and `f <> 1` keeps every one, whichever part of the file a row is stored in": holds. T2 and T3 compare with `ord` over one to six groups.
- "This is DuckDB's rule, not the usual rule … under which `f > 0` keeps no NaN row": holds.
- "The price is in reading: … each area the map loads reads every row of the file, where it otherwise reads only the rows whose stored box meets the area": holds, in item 90's sense of "reads" (the rows the area's read yields).
  - Cost run, no setting: 12,494 rows out of S′'s scan (area and filter) and 25,108 out of the 145 MB file's scan (area only).
  - With the setting: 100,000 rows.
  - As physical row-group reading it is not shown, and the sentence does not claim that.
- "so a large file can draw more slowly under it; the app was not timed on such a file": holds. It is hedged.
- "A filter on a floating-point column that holds no NaN in the open file is decided as before": holds.
  - T5 and T11: no SET when the fact is false.
  - A filter that also names a NaN column falls under the sentence before. The failed-RESET case is named in the item's comment.
- "the first filter that names a floating-point column after a file is opened reads that column, the whole of it where it holds no NaN, before its first rows come": holds literally.
  - The check is `LIMIT 1` over the whole file. It runs before `conn.prepare`. The facts are per open dataset.
  - It makes no count claim (contrast F1).
- "This is shown by tests …" (the list of operators, infinite values, areas and row limit; two tests through the kernel; files from arrow-rs and one from DuckDB): holds. These are std_filters, S4–S7, Area(…), Limit, K1, K2 and T7.
- "Before this change on `main`, and still on the v0.2 branch, … `f > 0` left out the NaN row of the group whose largest stored value is below 0 and kept the NaN row of the group whose largest stored value is above 0": holds. It is the probe's S2, reproduced by R2's log.
- "The engine built from v0.1.0's source gave those rows too for a 64-bit column, and refused every filter on a 32-bit column": holds (the polygons probe).
- "No released installer was run. The change is in no release.": holds.

**Item 90**
- The inserted body sentence, "Under a filter that item 105 says is decided row by row, the area's comparisons are decided row by row as well, so such a feature can be read for other areas than without that filter; no run has shown which": holds.
  - With filter_pushdown off, the bbox comparisons sit in a FILTER above the scan (cost run plans, MEASUREMENT 3).
  - The "no run" clause is honest.
- The comment insertion: holds. It is the byte-equal fence 5.

**ADR-021 Note of 2026-12-19**
1. "set before the statement and undone after it": holds in substance. On error or cancel the connection is discarded, so no later statement sees the setting (T9, T10).
   - The libduckdb-sys version 1.10505.0 matches Cargo.lock.
   - "a saved filter … can return other rows … from the same text": holds.
   - "An upgrade of DuckDB reads the two names and `isnan` again": an instruction, not a claim.
2. "Decision 3: this is not a second dialect …": holds.
   - "Decisions 4 and 6: … untouched, and admission is not touched": holds (build_sql and admission are untouched).
   - "A float column that holds no NaN in the open file keeps its plan": holds.
   - **"the first stream that names it reads the column once to find that out": UNTRUE as a limit** (F1).
   - "The one case apart, which no test reaches, is a stream whose reset of the setting fails": holds.
3. "Such a statement reads the whole file for each area; no `docs/08` claim is made": holds.
   - "The arrow-rs writer's statistics leave NaN out …; DuckDB's own `COPY` wrote neither for the float column": holds (probe file C).
   - The quote "fully replayable from its own predicate text" exists in ADR-021's Consequences, byte for byte.
   - The before-the-Note statement holds.

Tally: 1 untrue (the Note's "once"), 0 cannot say. Under the brief, it goes to the advisor before the merge request.

======================================================================
CHECK 8 — the departures
======================================================================
Each is a finding (D1–D7 under Documentation, none blocking). Whether it touches evidence this gate relies on:
- **Build worker.**
  - Trial runs before commit 1: they touch nothing. The formal R1 and R2 were rerun on commit 1, and I rely on w-12 and w-14 only.
  - Its read of worker.md: touches nothing.
- **Tester (R6).**
  - Its read of tester.md in the checkout: touches nothing.
  - rustfmt on its own harness before its check: touches nothing. The harness bytes are fixed at fafaca5 and are the bytes that ran (script lines 60–61).
  - NaN counted with the parquet crate: by design, it avoids the optimizer's shortcuts. It is the harness's own function.
- **R6 report 2.**
  - Times taken from file modification times: touches the record's times only, not the tables.
  - "Alone" rests on the status readings: touches the condition of the series. It is accepted under Amendment 6; there is no docs/08 claim.
- **First R6 tester report, departures 1–14.** They touch the first series only, which Amendment 6 says is not R6. That includes 11, the status call exiting 124 under `timeout 60`. This gate relies on the second series.
- **Words worker: its script and log not pasted whole.** It touches nothing, because I checked the bytes independently (check 1, lines 46–59).

======================================================================
CHECK 9 — posture and the form's statements
======================================================================
Posture (a): changes nothing. The setting's texts are constant and engine-written; admission and CONFIGURE_SQL are untouched.
Posture (b): changes nothing. There is no new ticket, frame or field.
Posture (c): changes nothing. viewport_query keeps its shape; protocol/ is untouched.
Posture (d):
- The shell app takes the path: viewport_query, then open_engine_stream (kernel/src/lib.rs), then stream_with_cancel or stream_projected_with_cancel, then stream_inner.
- slice-host (kernel/src/main.rs, EngineSourceFactory in Raw mode) reaches stream_inner without a filter: `create_from_raw_params` builds no filter, so `float_filter` is empty and `prepare_float_filter` returns at once.
- publish-bundle and the shell's export reach stream_inner through stream_for_publish, but a row filter is refused before streaming.
- The test binaries that take the path: the engine unit tests (the `nan_filter` module), engine/tests/nan_filter_rows.rs, engine/tests/nan_filter_cost.rs (ignored, R6) and kernel/tests/nan_filter_rows_skp.rs.
- This is as Amendment 2 item 9 and Amendment 3 item 3 read.
The check's statement: changes nothing. It is engine-written. The column name comes from the admitted `referenced_columns` and is quoted by `quote_ident`, and no caller text reaches it as SQL. docs/09's "Predicate admission" section is unaffected.
Decision 3: as §3.
Three rules (§10): hold. No shell code is changed (no frontends/ file in the diff, script line 15).

======================================================================
FINDINGS
======================================================================
**F1 — Correctness (red-line text; a claim of a limit the code does not keep). BLOCKS.**
- Where: the ADR-021 Note of 2026-12-19, item 2, "the first stream that names it reads the column once to find that out".
- The code's behaviour:
  - A fact is written only when a check ends Ok (`check_nan`). Every stream that finds the fact unknown runs its own check (`prepare_float_filter`).
  - Streams run concurrently on separate pooled leases.
  - After a filter change, the map issues up to `MAX_IN_FLIGHT_TILE_STREAMS = 3` tile queries at once (frontends/shell/src/canvas/tileGridConstants.ts). Each finds the fact unknown, and each reads the whole column of a NaN-free file.
  - A first stream cancelled before its check ends (T12 (ii) asserts the fact stays None) leaves the next stream to read it again. A pan does that.
- Both cases are ordinary use. §3 accepts the risk; the Note's words do not carry it.
- Words for the advisor, who rules under the delegation (a red-line text; not the human's wording): "A float column that holds no NaN in the open file keeps its plan; a stream that names it before that is known reads the column to find that out, so streams that start together, or one cancelled before its read ends, each read it."
- Clause check:
  - (1) "keeps its plan": `prepare_float_filter` returns before the SET when every named fact is Some(false). T11 covers this.
  - (2) "a stream that names it before that is known reads the column": `check_nan` runs for each column whose `nan_fact` is None.
  - (3) "streams that start together … each read it": the fact is inserted only after a check's Ok, with the lock held only to read or insert, so there is no wait on another stream's check.
  - (4) "one cancelled before its read ends": `check_nan` inserts nothing on Guarded::Cancelled (T12 (ii)).
- Item 105's matching sentence ("the first filter … reads that column") makes no count claim and holds. It needs no change, though the advisor may align it.

**F2 — Evidence (instrument). Does not block the piece.** My own bounds check exited 1 on sight 8 because of my test's fault (check 1). It is handed back unedited and was not rerun. Sight 8 is clear on reading, from git grep at BASE.

**F3 — Documentation, must-fix before the merge.**
- Where: the module header comment of kernel/tests/nan_filter_rows_skp.rs.
- It asserts the premise that failed on main. Verbatim, whole lines:
```
//! inf, -inf, NaN, 1e20, and ids start at 0. Ids 4 and 5 therefore share a row group whose
//! statistics read -inf and -inf (the arrow-rs writer leaves NaN out of them), which is the shape
//! that makes a statistics-based drop lose id 5, a row whose NaN DuckDB's own ordering puts above
//! every number.
```
- R2: K1 green on main; K2 lost id 12 alone.
- Words (worker's text): "inf, -inf, NaN, 1e20, and ids start at 0. Ids 4 and 5 share a row group whose statistics read -inf and -inf (the arrow-rs writer leaves NaN out of them); on main that group kept id 5 (R2: K1 green), and K2's group of NaN and 1e20, stored largest value 1e20, lost id 12 (Amendment 5)."

**F4 — Documentation, must-fix.** The T7 doc comment is wrong (check 5). The words are given there.

**F5 — Documentation, must-fix.**
- Where: the engine/src/trace.rs doc lines on PRODUCER_STARTED, SQL_PREPARED and SPAN_STATEMENT_PREPARE.
- "For a stream whose filter names a float column" overstates when the SET and the check run.
- Words: replace that phrase with "For a stream whose filter names a float column not yet known to hold no NaN".
- Clause check: `prepare_float_filter` returns before the SET when every fact is Some(false).

**F6 — Documentation (record), must-fix.**
- R4's table gives each mutation in words only, with no diff or exact changed line. The logs show red as stated, and my reading of the code matches each description, so the gate's view of power stands.
- Record each mutation's one changed line, or its diff, in the worker report's table.

**D1–D7 — the departures in check 8.** Documentation, recorded; none touches evidence this gate relies on beyond what check 8 says.

Not findings, confirmed holding: item 105 in full; item 90's two insertions; the Note's items 1 and 3 and the rest of item 2; ceilings; the sights; posture (a)–(d); the check's statement; decision 3; §10.

======================================================================
FILES READ (whole or in part)
======================================================================
Checkout D:/wt/nan-build-1219 at HEAD 8a69b64e (and at BASE and the piece's commits, by git show):
- engine/src/stream.rs (in part: stream_inner, float_filter, the constants, FloatFilter, nan_fact, prepare_float_filter, check_nan, produce, classify, build_sql's span, the `nan_filter` test module, the edited existing test)
- engine/src/dataset.rs (diff; open_inner, nan_facts, duckdb_literal_path, read_parquet_file_only)
- engine/src/trace.rs (diff; TEST_LOCK and PRODUCER_CANCELLED at BASE)
- engine/src/cancel.rs (execute_guarded; the test_support scan hook)
- engine/tests/nan_filter_rows.rs (whole)
- engine/tests/nan_filter_cost.rs (whole)
- kernel/tests/nan_filter_rows_skp.rs (whole)
- kernel/RESULTS.md (diff)
- KNOWN-LIMITATIONS.md (diff)
- docs/adr/ADR-021-row-filter-on-viewport-query.md (diff; Consequences)
- kernel/src/lib.rs (open_engine_stream, EngineSourceFactory, create_from_raw_params)
- kernel/src/main.rs (by grep)
- kernel/src/skp.rs (with_filter, in part)
- kernel/src/publish/mod.rs (stream_for_publish, in part)
- frontends/shell/src-tauri/src/publish.rs (the named test)
- frontends/shell/src/canvas/tileGridConstants.ts and frontends/shell/src/streaming (by grep)
- frontends/shell/src/attributes/values.ts (by grep)
- docs/09_Security_and_Privacy.md ("Predicate admission")
- Cargo.lock (libduckdb-sys, by grep)
- origin/release/v0.2 (rev-parse, log, merge-base)

Main D:/wt/read-main-1219zn at 78f6aa00:
- governance/forms/engine/NAN-ROWS-UNDER-A-FLOAT-FILTER-DECIDED-ROW-BY-ROW-FULL-PREREGISTRATION.md (whole)
- the rulings ADV-2026-12-19-34, -37 and -38 in state/directives (whole)
- state/consults/gates/2026-12-19-nan-rows-returned-by-a-greater-than-filter-on-a-float-column-build-worker-report.md and -build-worker-report-2.md (whole)
- the R6 tester reports 1 (in part) and 2 (whole)
- the words worker's report (whole)
- state/consults/2026-12-19-nan-disabled-optimizers-deciding-probe-tester-report.md (in part)
- state/consults/2026-12-19-nan-containment-cost-run-tester-report.md (by grep)
- state/consults/2026-12-19-nan-row-group-statistics-probe-release-v0-2-tester-report.md and -v0-1-0-tag-polygons-tester-report.md (heads and result lines)

Lead folders:
- D:/wt-data/nan-build-1219/w: w-12-r2-engine.log, w-14-r2-kernel.log, w-23 and w-29, and the other M-logs, by grep
- D:/wt-data/nan-r6-1219: r-15-run-1.log and r-29-run-2.log, by my script
- D:/wt-data/nan-words-1219: the words worker's files, by listing and in part

My folder D:/wt-data/nan-gate-1219/r: r-01-bounds.mjs (never run), r-02-bounds.mjs, r-03-bounds.out.

No call was refused.

---

*Custodian's filing note (2026-12-19): the reviewer's build-gate hand-back, attempt 1, whole as it arrived; the harness kept the message's full text in a file, copied here byte for byte (54384 bytes, sha256 a93c62c80e385c3733a0aed16ee009023774963cad3b136ff32b76a0d00e0ec8, no final newline). The reviewer a3cb32bc375532789, claude-opus-5-5 alone by the facts script, its calls from 2026-12-19T19:34:29Z to 2026-12-19T19:50:27Z; the main checkout appears only as the shell's working folder. The custodian's check: r-02-bounds.mjs and r-03-bounds.out in the reviewer's folder D:/wt-data/nan-gate-1219/r equal, byte for byte, the script and the output this report gives. The verdict FAIL rests on F1, one sentence of ADR-021's Note of 2026-12-19; it goes to the advisor before the merge request (ADV-2026-12-19-38 item 9), with the two gates' differing words for the T7 comment and the kernel test file's module doc and this report's F5 and F6.*
