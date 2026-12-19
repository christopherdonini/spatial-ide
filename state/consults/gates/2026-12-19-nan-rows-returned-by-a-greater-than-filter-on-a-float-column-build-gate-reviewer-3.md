VERDICT: PASS WITH NOTES — the NaN piece at 0b6444fe, attempt 3; bytes check OK; item 2 all hold; items 1, 3, 4 true; verdict stands; posture (a) changes nothing (b) changes nothing (c) changes nothing — reviewed: cut/nan-rows-returned-by-a-greater-than-filter-on-a-float-column @ 0b6444fec155cd148683187fa610a5c5728952cf

Why: the single commit PREV..HEAD is exactly the four pairs from ADV-2026-12-19-40 plus the three G1 blocks from my attempt-2 report, byte for byte, and nothing else changed (check 1). Every clause of item 2's New holds against the code at HEAD (check 2). Items 1, 3 and 4 each say correctly which item of ADV-2026-12-19-39 worded which sentence or clause (check 3). G1 and G2 are closed. One Documentation finding, D1, is open. It is in my own attempt-2 record, not in the piece's code. It does not block.

======================================================================
CHECK 1 — the commit's bytes, by my own script
======================================================================
Commands (each in the foreground, exit codes shown):
- `git -C D:/wt/nan-build-1219 log --format='%H %P %s' PREV..HEAD`: rc 0. Output: one commit, 0b6444fec155cd148683187fa610a5c5728952cf, with the single parent d091ae009f929abf30d4c632527a57d913e9b0eb, subject "docs: the advisor's words for items 105 and 90's source comments and ADR-021's Note line, and the reviewer's words for three comments in produce (ADV-2026-12-19-40; nan-rows-returned-by-a-greater-than-filter-on-a-float-column)".
- `git -C D:/wt/nan-build-1219 diff --numstat PREV HEAD`: rc 0. KNOWN-LIMITATIONS.md 2/2, ADR-021 1/1, engine/src/stream.rs 7/7.
- `git -C D:/wt/nan-build-1219 diff PREV HEAD`: rc 0. I read it whole. It is not repeated here because the script below proves it byte for byte.
- The script was written by one quoted here-document, D:/wt-data/nan-gate3-1219/r/r-01-bytes.mjs (7822 bytes, sha256 29f27bce9a660fd16d73ec8984e60c61975df4d6f62e62ff502047df0503f784). It ran once with `timeout 180 node D:/wt-data/nan-gate3-1219/r/r-01-bytes.mjs 2>&1 | head -c 2000000 > D:/wt-data/nan-gate3-1219/r/r-02-bytes.out`, giving `node rc=0 head rc=0`. The output file is 5128 bytes, sha256 562edada43b0ed32dffe682b65181be5b47c31fb2a38b674804496ffde58976f, and I read it with cat (rc 0).

The script, whole:
```
// r-01-bytes.mjs: the reviewer's bytes check, attempt 3 (ADV-2026-12-19-40 item 8).
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const MAIN = 'D:/wt/read-main-1219zt';
const REPO = 'D:/wt/nan-build-1219';
const HEAD = '0b6444fec155cd148683187fa610a5c5728952cf';
const PREV = 'd091ae009f929abf30d4c632527a57d913e9b0eb';
const BASE = '136d199c90c625a4572134a7d1ca33c7f0ff0c8b';
const RULING = MAIN + '/state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-40-d3-taken-g2-recorded-in-item-105s-comment-item-90-and-the-note-name-the-ruling-g1-from-the-report-one-narrow-read.md';
const REPORT2 = MAIN + '/state/consults/gates/2026-12-19-nan-rows-returned-by-a-greater-than-filter-on-a-float-column-build-gate-reviewer-2.md';
const KL = 'KNOWN-LIMITATIONS.md';
const ADR = 'docs/adr/ADR-021-row-filter-on-viewport-query.md';
const SR = 'engine/src/stream.rs';

let failures = 0;
function line(ok, text) {
  if (!ok) failures += 1;
  console.log((ok ? 'PASS ' : 'FAIL ') + text);
}
function git(args) {
  return execFileSync('git', ['-C', REPO, ...args], { timeout: 60000, maxBuffer: 256 * 1024 * 1024 });
}
function sha(buf) { return createHash('sha256').update(buf).digest('hex'); }
function count(hay, needle) {
  let n = 0; let i = 0;
  while ((i = hay.indexOf(needle, i)) !== -1) { n += 1; i += needle.length; }
  return n;
}

// 1. The ruling's bytes and sha256; eight fences.
const rb = readFileSync(RULING);
const rsha = sha(rb);
line(rb.length === 7111, 'ruling bytes ' + rb.length + ' (expected 7111)');
line(rsha === 'f5f9d8ffd4c179514eb047020a706032da6c39f5664508cea331b05cf0c29ba2', 'ruling sha256 ' + rsha);
const rtext = rb.toString('utf8');
line(Buffer.from(rtext, 'utf8').equals(rb), 'ruling round-trips as UTF-8');
line(!rtext.includes('\r'), 'ruling has no CR byte: ' + !rtext.includes('\r'));
const rlines = rtext.split('\n');
const fences = [];
for (let i = 0; i < rlines.length; i++) {
  if (rlines[i] === '   ```text') {
    let j = i + 1; const body = [];
    while (j < rlines.length && rlines[j] !== '   ```') { body.push(rlines[j]); j++; }
    if (j >= rlines.length) { line(false, 'fence opened at ruling line ' + (i + 1) + ' never closes'); break; }
    const allIndented = body.every(l => l.startsWith('   '));
    line(allIndented, 'fence ' + (fences.length + 1) + ' (ruling lines ' + (i + 2) + '..' + j + '): every line indented by three spaces: ' + allIndented);
    fences.push(body.map(l => l.slice(3)).join('\n'));
    i = j;
  }
}
const otherFenceOpeners = rlines.filter(l => /^\s*```/.test(l)).length;
line(fences.length === 8, 'ruling fences ' + fences.length + ' (expected 8)');
line(otherFenceOpeners === 16, 'ruling lines that open or close a fence: ' + otherFenceOpeners + ' (expected 16)');
fences.forEach((f, k) => console.log('  fence ' + (k + 1) + ': ' + Buffer.byteLength(f) + ' bytes, ' + (f.split('\n').length) + ' line(s), sha256 ' + sha(Buffer.from(f, 'utf8'))));
const pairs = [
  { item: 1, file: KL, old: fences[0], neu: fences[1] },
  { item: 2, file: KL, old: fences[2], neu: fences[3] },
  { item: 3, file: KL, old: fences[4], neu: fences[5] },
  { item: 4, file: ADR, old: fences[6], neu: fences[7] },
];

// 2. The attempt-2 report's G1 blocks, as filed.
const pb = readFileSync(REPORT2);
console.log('attempt-2 report: ' + pb.length + ' bytes, sha256 ' + sha(pb));
const ptext = pb.toString('utf8');
line(Buffer.from(ptext, 'utf8').equals(pb), 'attempt-2 report round-trips as UTF-8');
const plines = ptext.split('\n');
function blocksAfter(marker) {
  const idx = plines.findIndex(l => l.startsWith(marker));
  if (idx === -1) return { idx, blocks: [] };
  const blocks = []; let i = idx + 1;
  while (blocks.length < 3 && i < plines.length) {
    if (plines[i] === '```') {
      let j = i + 1; const body = [];
      while (j < plines.length && plines[j] !== '```') { body.push(plines[j]); j++; }
      blocks.push(body.join('\n') + '\n');
      i = j + 1;
    } else if (blocks.length > 0 && !plines[i].startsWith('```')) {
      break;
    } else { i++; }
  }
  return { idx, blocks };
}
const g1head = plines.findIndex(l => l.startsWith('**G1 '));
const atHead = blocksAfter('- At HEAD, verbatim (whole lines):');
const words = blocksAfter('- Words for the custodian, line for line.');
line(g1head !== -1 && atHead.idx > g1head && words.idx > atHead.idx, 'G1 heading at report line ' + (g1head + 1) + ', "At HEAD, verbatim" at ' + (atHead.idx + 1) + ', "Words for the custodian" at ' + (words.idx + 1));
line(atHead.blocks.length === 3, 'G1 "At HEAD, verbatim" blocks: ' + atHead.blocks.length + ' (expected 3)');
line(words.blocks.length === 3, 'G1 "Words for the custodian" blocks: ' + words.blocks.length + ' (expected 3)');

// 3. PREV is HEAD's one parent; PREV..HEAD changes three files only.
const parents = git(['rev-list', '--parents', '-n', '1', HEAD]).toString('utf8').trim().split(' ');
line(parents.length === 2 && parents[0] === HEAD && parents[1] === PREV, 'HEAD parents: ' + parents.slice(1).join(',') + ' (expected exactly ' + PREV + ')');
const names = git(['diff', '--name-only', PREV, HEAD]).toString('utf8').trim().split('\n').sort();
const want = [KL, ADR, SR].sort();
line(JSON.stringify(names) === JSON.stringify(want), 'PREV..HEAD files: ' + names.join(', '));

// 4. Each file at HEAD equals PREV with the pairs and the blocks applied.
function apply(file, edits) {
  const prevB = git(['show', PREV + ':' + file]);
  const headB = git(['show', HEAD + ':' + file]);
  let s = prevB.toString('utf8');
  line(Buffer.from(s, 'utf8').equals(prevB), file + ' at PREV round-trips as UTF-8');
  for (const e of edits) {
    const nOld = count(s, e.old);
    const nNew = count(s, e.neu);
    line(nOld === 1, file + ': ' + e.label + ' Old occurs ' + nOld + ' time(s) before applying (expected 1)');
    line(nNew === 0, file + ': ' + e.label + ' New occurs ' + nNew + ' time(s) before applying (expected 0)');
    if (nOld === 1) s = s.replace(e.old, () => e.neu);
  }
  const outB = Buffer.from(s, 'utf8');
  line(outB.equals(headB), file + ': PREV with the edits applied equals HEAD byte for byte (' + outB.length + ' vs ' + headB.length + ' bytes; sha256 ' + sha(outB) + ' vs ' + sha(headB) + ')');
}
apply(KL, pairs.filter(p => p.file === KL).map(p => ({ label: 'ruling item ' + p.item, old: p.old, neu: p.neu })));
apply(ADR, pairs.filter(p => p.file === ADR).map(p => ({ label: 'ruling item ' + p.item, old: p.old, neu: p.neu })));
// Whole lines: each block begins at a line start.
const srPrev = git(['show', PREV + ':' + SR]).toString('utf8');
atHead.blocks.forEach((b, k) => {
  const at = srPrev.indexOf(b);
  line(at > 0 && srPrev[at - 1] === '\n', SR + ': G1 block ' + (k + 1) + ' Old begins at a line start: ' + (at > 0 && srPrev[at - 1] === '\n'));
});
apply(SR, atHead.blocks.map((b, k) => ({ label: 'G1 block ' + (k + 1), old: b, neu: words.blocks[k] })));
const newLines = words.blocks.join('').split('\n').filter(l => l.length > 0);
const widest = Math.max(...newLines.map(l => [...l].length));
line(newLines.length === 7 && widest <= 100 && newLines.every(l => /^\s*\/\/ /.test(l)), 'G1 New lines: ' + newLines.length + ', every one a // comment line, widest ' + widest + ' columns (expected 7, at most 100)');

// 5. Against BASE.
const ns = git(['diff', '--numstat', BASE, HEAD, '--', KL, ADR, SR]).toString('utf8').trim().split('\n');
const got = {};
for (const l of ns) { const [a, d, f] = l.split('\t'); got[f] = a + ' ' + d; }
const expect = { [KL]: '5 5', [ADR]: '8 0', [SR]: '587 3' };
for (const f of [KL, ADR, SR]) line(got[f] === expect[f], 'BASE..HEAD ' + f + ': ' + got[f] + ' (expected ' + expect[f] + ')');

console.log(failures === 0 ? 'ALL PASS' : 'FAILURES ' + failures);
process.exit(failures === 0 ? 0 : 1);
```

Its output, whole (exit code 0):
```
PASS ruling bytes 7111 (expected 7111)
PASS ruling sha256 f5f9d8ffd4c179514eb047020a706032da6c39f5664508cea331b05cf0c29ba2
PASS ruling round-trips as UTF-8
PASS ruling has no CR byte: true
PASS fence 1 (ruling lines 12..12): every line indented by three spaces: true
PASS fence 2 (ruling lines 18..18): every line indented by three spaces: true
PASS fence 3 (ruling lines 26..26): every line indented by three spaces: true
PASS fence 4 (ruling lines 32..32): every line indented by three spaces: true
PASS fence 5 (ruling lines 40..40): every line indented by three spaces: true
PASS fence 6 (ruling lines 46..46): every line indented by three spaces: true
PASS fence 7 (ruling lines 54..54): every line indented by three spaces: true
PASS fence 8 (ruling lines 60..60): every line indented by three spaces: true
PASS ruling fences 8 (expected 8)
PASS ruling lines that open or close a fence: 16 (expected 16)
  fence 1: 149 bytes, 1 line(s), sha256 714d17522f7e0ed7c4f7c4f1d9e50b96ef0857bb2730107e2d6d8be7b49db98b
  fence 2: 288 bytes, 1 line(s), sha256 9661e27da408409185822594d79d8e3aaea499d301b1426180277f2e6a4356ca
  fence 3: 68 bytes, 1 line(s), sha256 33160f9a5a266b83ba5fc270b3f671185f85fa7cb654fb39f2e79500b9654866
  fence 4: 682 bytes, 1 line(s), sha256 e4b665b91dfa23642068df1ab1d6fe71e727972bd01fc0d895631c6a07f9ec39
  fence 5: 88 bytes, 1 line(s), sha256 a3b39468adf99b9fdbe53637fdc89d8a9b09571c49f6d2eeed79accef45aa770
  fence 6: 134 bytes, 1 line(s), sha256 99b9f0bca9418c2361fb534e06084f0d8665038e164d1eb47d21f69a59dedd89
  fence 7: 122 bytes, 1 line(s), sha256 2df38ff4d412ca032c31781336dc22493c98b8e2b9cb492ce2f3eae0919a4aaf
  fence 8: 227 bytes, 1 line(s), sha256 dd5849e4b36976ba0252d3848e91df302bc0fe09b70a01ab90014b96126ff51e
attempt-2 report: 69791 bytes, sha256 a7a3db32c7fd1d781e0a952c9802a5f75e82470e33f62b2929d0e94504053660
PASS attempt-2 report round-trips as UTF-8
PASS G1 heading at report line 744, "At HEAD, verbatim" at 747, "Words for the custodian" at 761
PASS G1 "At HEAD, verbatim" blocks: 3 (expected 3)
PASS G1 "Words for the custodian" blocks: 3 (expected 3)
PASS HEAD parents: d091ae009f929abf30d4c632527a57d913e9b0eb (expected exactly d091ae009f929abf30d4c632527a57d913e9b0eb)
PASS PREV..HEAD files: KNOWN-LIMITATIONS.md, docs/adr/ADR-021-row-filter-on-viewport-query.md, engine/src/stream.rs
PASS KNOWN-LIMITATIONS.md at PREV round-trips as UTF-8
PASS KNOWN-LIMITATIONS.md: ruling item 1 Old occurs 1 time(s) before applying (expected 1)
PASS KNOWN-LIMITATIONS.md: ruling item 1 New occurs 0 time(s) before applying (expected 0)
PASS KNOWN-LIMITATIONS.md: ruling item 2 Old occurs 1 time(s) before applying (expected 1)
PASS KNOWN-LIMITATIONS.md: ruling item 2 New occurs 0 time(s) before applying (expected 0)
PASS KNOWN-LIMITATIONS.md: ruling item 3 Old occurs 1 time(s) before applying (expected 1)
PASS KNOWN-LIMITATIONS.md: ruling item 3 New occurs 0 time(s) before applying (expected 0)
PASS KNOWN-LIMITATIONS.md: PREV with the edits applied equals HEAD byte for byte (356456 vs 356456 bytes; sha256 a961b3f5b7f8037282d236938284b6578b34b23c32ebd9bf4a3fc81624f344ae vs a961b3f5b7f8037282d236938284b6578b34b23c32ebd9bf4a3fc81624f344ae)
PASS docs/adr/ADR-021-row-filter-on-viewport-query.md at PREV round-trips as UTF-8
PASS docs/adr/ADR-021-row-filter-on-viewport-query.md: ruling item 4 Old occurs 1 time(s) before applying (expected 1)
PASS docs/adr/ADR-021-row-filter-on-viewport-query.md: ruling item 4 New occurs 0 time(s) before applying (expected 0)
PASS docs/adr/ADR-021-row-filter-on-viewport-query.md: PREV with the edits applied equals HEAD byte for byte (30119 vs 30119 bytes; sha256 1f58ba211a79484765b18484f235265fdca54dfe6a3f55a2af85dd80313f5461 vs 1f58ba211a79484765b18484f235265fdca54dfe6a3f55a2af85dd80313f5461)
PASS engine/src/stream.rs: G1 block 1 Old begins at a line start: true
PASS engine/src/stream.rs: G1 block 2 Old begins at a line start: true
PASS engine/src/stream.rs: G1 block 3 Old begins at a line start: true
PASS engine/src/stream.rs at PREV round-trips as UTF-8
PASS engine/src/stream.rs: G1 block 1 Old occurs 1 time(s) before applying (expected 1)
PASS engine/src/stream.rs: G1 block 1 New occurs 0 time(s) before applying (expected 0)
PASS engine/src/stream.rs: G1 block 2 Old occurs 1 time(s) before applying (expected 1)
PASS engine/src/stream.rs: G1 block 2 New occurs 0 time(s) before applying (expected 0)
PASS engine/src/stream.rs: G1 block 3 Old occurs 1 time(s) before applying (expected 1)
PASS engine/src/stream.rs: G1 block 3 New occurs 0 time(s) before applying (expected 0)
PASS engine/src/stream.rs: PREV with the edits applied equals HEAD byte for byte (232734 vs 232734 bytes; sha256 2e0d5c4518dfabfa7e973ecf7062ef5b11cd01f9b61acdd838a36a8395dab7f4 vs 2e0d5c4518dfabfa7e973ecf7062ef5b11cd01f9b61acdd838a36a8395dab7f4)
PASS G1 New lines: 7, every one a // comment line, widest 100 columns (expected 7, at most 100)
PASS BASE..HEAD KNOWN-LIMITATIONS.md: 5 5 (expected 5 5)
PASS BASE..HEAD docs/adr/ADR-021-row-filter-on-viewport-query.md: 8 0 (expected 8 0)
PASS BASE..HEAD engine/src/stream.rs: 587 3 (expected 587 3)
ALL PASS
```
Bytes check: OK. One follow-up read: the width of each of the seven new comment lines at HEAD, measured with `git show HEAD:engine/src/stream.rs | sed -n` on each line, piped to `wc -L` (rc 0). The widths are 97, 98, 94, 95, 100, 93 and 82. The line at exactly 100 columns is the second line of the comment above the `prepare_float_filter` call in `produce`. This bears on D1.

======================================================================
CHECK 2 — item 2's New, clause by clause, against the code at HEAD
======================================================================
Reads (all rc 0): `git show HEAD:engine/src/stream.rs | sed -n` over `stream_inner` up to the spawn, `Dataset::float_filter`, the producer closure's lease match, the FLOAT_FILTER constants, `FloatFilter`, `nan_fact`, `prepare_float_filter`, `check_nan`, the head of `produce` up to `SQL_PREPARED`, and T6, T9 to T12. I also read `CancelToken::execute_guarded` in engine/src/cancel.rs, and ran `git grep` at HEAD for every naming of `nan_facts`, `float_filter(`, `prepare_float_filter(`, `check_nan(`, `FloatFilter::default` and the `Dataset::open` variants across engine/src, kernel/src and frontends/shell/src-tauri/src. I give the code by symbol below; I have not reproduced the long reads.

What the code does (paraphrase). The NaN check is a SELECT with `isnan` and `LIMIT 1`. It runs in exactly one place, `check_nan`. In product code its only caller is the loop in `prepare_float_filter`, and `produce` is that function's only caller; the other callers sit inside `mod tests` in engine/src/stream.rs. A fact is written only when `check_nan` finishes with `Guarded::Ok`. Neither engine/src nor kernel/src ever removes a fact or clears the map. `Dataset::nan_facts` starts empty when the file is opened (`Arc::default()` in engine/src/dataset.rs). Every stream on that dataset shares the map, through the `Arc::clone` in `Dataset::float_filter`.

Clauses:
1. "Not stated in the item or in ADR-021's Note of 2026-12-19," — HOLDS. Item 105's body at HEAD says the areas loaded together "can each read it" and that "it is read again after a read that did not finish". The Note's item 2 at HEAD says "every stream that names it reads the column". Neither names any of the exceptions below.
2. "each being a read that is not made:" — HOLDS. Each case below is a check that is never made (clauses 3 to 8).
3. "a stream reads a column only when it reaches its own check of it (prepare_float_filter, check_nan)" — HOLDS. "Read" here is the check's read, as the item and the Note use the word. `check_nan` is the only statement that reads a column to learn its NaN fact, and a stream reaches it only through its own `prepare_float_filter` call in `produce`. (The stream's main statement also scans the column under the filter; that is not the read the item and the Note mean.)
4. "while that column's fact is still unknown." — HOLDS. Two code paths enforce it. First, `prepare_float_filter` returns before the SET when every named fact is `Some(false)`. Second, the loop's `filter(|c| fact(c).is_none())` re-reads the fact for each column as the loop reaches it. Another stream's read can complete between that test and the check's query, so a read can start just as the fact becomes known. That timing is inside one request round trip.
5. "A stream that is cancelled before its float-filter step ... makes no read of it" — HOLDS. In `produce`, the `cancel.is_cancelled()` test returns `Cancelled` before `prepare_float_filter` is called. A cancel that lands after that test but before the check's query is caught by step 2 of `execute_guarded`, which returns `Guarded::Cancelled` without running the query. T12 part (ii), `a_cancel_before_the_nan_check_completes_stores_nothing`, cancels between the check's prepare and its query: the call ends `Cancelled` and the fact stays `None`.
6. "or whose SET fails" — HOLDS. In `prepare_float_filter`, the `execute_batch(FLOAT_FILTER_SET)` call returns its error through `?` before the loop starts. No test makes the SET fail, so this is by code only.
7. "or whose check of another of the filter's floating-point columns ends early first, makes no read of it" — HOLDS. The `check_nan(...)?` call in the loop sends the first failed check's error straight back, so no column after it in `FloatFilter::columns` is checked. A name missing from the file's schema counts as a float column (doc and arm of `Dataset::float_filter`). Its check fails at prepare, so it is also an "ends early" case. "It" refers to the later column, and that column is not read, which is the correction the ruling makes to my attempt-2 G2 words.
8. "nor does a stream that finds the fact already stored by another stream's completed read" — HOLDS. Facts are stored only by a completed `check_nan`. The map is shared per open dataset, and a stored fact either drops the column from the loop or ends the function at the early return. T11, `the_setting_is_decided_only_by_a_float_column_that_holds_nan`, runs the "known true" and "known false" cases: known false makes no SET; known true leaves the setting live and runs no check for `f`. T11 asserts the setting, not the absence of a read; the absence of a read is by code.
9. "and after a read that did not finish, a column is read again only while no other read of it has completed." — HOLDS, within one open file, which is the scope both the item ("in the open file", "after a file is opened") and the Note give it. A read that does not finish stores nothing. That covers a cancel (`Guarded::Cancelled`, including a cancel noticed after the query ran, step 4), an error (`Guarded::Err`) and a failed prepare. T12 part (ii) asserts `None` after such a read, and T12 part (i) asserts the fact is never `Some(false)` after a cancelled stream. No fact is ever removed, so a later stream reads only while no completed read has stored one. A new open of the file starts a new, empty map, which is outside this clause's scope.

Tally: all nine clauses hold. None is untrue and none is "cannot say". Nothing goes to the advisor under item 8 of the ruling.

======================================================================
CHECK 3 — items 1, 3 and 4's New against ADV-2026-12-19-39 as filed
======================================================================
Read: ADV-2026-12-19-39 whole (`cat`, rc 0). I also listed the item headings of ADV-2026-12-19-38 with `grep -n` (rc 0) to settle what "its item" refers to in item 4.
- Item 1, item 105's source comment: "with the sentence on a filter whose floating-point columns all hold no NaN and the sentence after it worded in ADV-2026-12-19-39 (item 3)". TRUE. Item 3 of ADV-2026-12-19-39 replaced exactly those two sentences of item 105's body: the "A filter whose floating-point columns all hold no NaN ..." sentence and the "To find out, ..." sentence, with its added clause. Its New fence holds both sentences whole. No other item of ADV-2026-12-19-39 touches item 105.
- Item 3, item 90's source comment: ", a clause added in ADV-2026-12-19-39 (item 4)". TRUE. It sits right after the clause that item 4 of ADV-2026-12-19-39 added, "the deciding probe's summary says of its file N ... (state/consults/2026-12-19-nan-disabled-optimizers-deciding-probe-tester-report.md)". Item 4 states that item 90's body stands, and no other item of ADV-2026-12-19-39 touches item 90.
- Item 4, the Note's italic line: "with a clause of its item 1 and two sentences of its item 2 worded in ADV-2026-12-19-39 (items 2 and 1)". TRUE, reading "its" as the Note. The Note is the subject of "Appended", and the Note has a numbered item 1 and item 2 directly below. Item 2 of ADV-2026-12-19-39 worded one clause of the Note's item 1 ("set before the statement and, after it, undone or the connection discarded"). Item 1 of ADV-2026-12-19-39 worded two sentences of the Note's item 2 ("A statement whose named float columns all hold no NaN ..." and "Until it is known ..."). The pairing "(items 2 and 1)" is in the right order. See note N1 on the other reading.

======================================================================
CHECK 4 — verdict and posture at HEAD
======================================================================
Verdict for the piece at HEAD: PASS WITH NOTES, and it stands. G1 is closed: the three comments in `produce` are my attempt-2 words, byte for byte (check 1), and each clause I checked then still holds against the unchanged `prepare_float_filter`. G2 is closed: it is recorded in item 105's source comment in the advisor's words, and those words hold (check 2). No Correctness or Evidence finding is open. Since PREV only words changed, so my attempt-2 holdings stand at HEAD. D1 is a Documentation finding in my own filed attempt-2 record.
Posture (a): changes nothing — docs/09's "Predicate admission" is untouched; PREV..HEAD changes words only, and at HEAD the check's SQL is engine-written with the column quoted by `quote_ident` from the admitted predicate's `referenced_columns`.
Posture (b): changes nothing — no ticket, frame or field of the data plane's admission of a consumer (ADR-019, ADR-020) changes; PREV..HEAD touches no protocol/ or kernel/ file (check 1, files line).
Posture (c): changes nothing — no command or capabilities/ file the page may call changes; PREV..HEAD touches no frontends/ file (check 1, files line).

======================================================================
FINDINGS
======================================================================
**D1 — Documentation, must-fix before the merge, does not block.** In my attempt-2 report as filed (state/consults/gates/2026-12-19-nan-rows-returned-by-a-greater-than-filter-on-a-float-column-build-gate-reviewer-2.md, FINDINGS, G1), the "Words for the custodian" line says "Every line is under 100 columns". One of the seven lines is exactly 100 columns: the second line of the comment above the `prepare_float_filter` call in `produce`. Evidence: the `wc -L` read in check 1 and the script's "widest 100 columns" line. This does not affect the code: the limit is 100 columns, and ADV-2026-12-19-40 item 5 says "at most 100", which is true. This is my own sentence, not the human's. Proposed words for the custodian, as one appended note to that filed report or one PR-body line: "Correction (reviewer, attempt 3): G1's words are at most 100 columns, not under 100; the comment line above `prepare_float_filter`'s call in `produce` is exactly 100 (attempt-3 report, check 1)."

**N1 — note for the advisor; not a finding.** In the Note's italic line, "its item 1 ... its item 2" can also be read with "its" pointing at ADV-2026-12-19-38. That ruling's items 1 and 2 are about R6 and contain none of the Note's words (by `grep` of its headings). The line is true on the reading its grammar supports, so I make no Correctness or Evidence finding. Because the Note is red-line text, I also do not file it as Documentation. If the advisor wants the referent made explicit, the words I would put are: "*Appended under the advisor's ruling ADV-2026-12-19-38, with a clause of this Note's item 1 and two sentences of this Note's item 2 worded in ADV-2026-12-19-39 (items 2 and 1), under the human's delegation of 2026-11-13, not the human's words.*" These are the advisor's words to rule; they are not proposed as a condition of the merge.

**N2 — note.** Clause 3 of item 2 uses "reads a column" for the check's read only, the sense the item and the Note give it; the stream's own statement also scans the column. Clause 9 holds within one open file. Both readings are the ones the item and the Note give, and neither is visible to an operator, so no finding.

The words worker's departures 1 and 3, as its filed report gives them, do not touch this gate's evidence: check 1 proves the commit's bytes by my own script from the committed blobs.

======================================================================
FILES READ (whole or in part)
======================================================================
MAIN, D:/wt/read-main-1219zt at 50059dbd:
- state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-40-...-one-narrow-read.md (whole; also by script)
- state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-39-...-both-gates-again-narrowly.md (whole)
- state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-38-...-the-build-gates-after-the-words.md (item heading lines only, by grep; found by git ls-files)
- state/consults/gates/2026-12-19-nan-rows-returned-by-a-greater-than-filter-on-a-float-column-build-gate-reviewer-2.md (heading and G1/G2 lines by grep; FINDINGS through the filing note; CHECK 4 to CHECK 6; whole by script)
- state/consults/gates/2026-12-19-nan-rows-returned-by-a-greater-than-filter-on-a-float-column-words-worker-report-3.md (whole, with its filing note)
Checkout D:/wt/nan-build-1219 (by git log, diff, show, grep, rev-list, at HEAD unless named):
- the diff PREV..HEAD (whole), its numstat and log; BASE..HEAD numstat for the three files (by script)
- engine/src/stream.rs: `stream_inner` (whole to the spawn), the producer closure's lease match, `Dataset::float_filter`, the FLOAT_FILTER constants, `FloatFilter`, `nan_fact`, `prepare_float_filter`, `check_nan`, `produce` to `SQL_PREPARED`, the default-`FloatFilter` test caller, T6, T9 (head), T10 (part), T11 and T12 (whole); grep for `mod tests` bounds and removals; whole at PREV and HEAD by script
- engine/src/cancel.rs: `execute_guarded` and the doc beside it
- engine/src/dataset.rs: `nan_facts` field, initializer and accessor (by grep)
- kernel/src, frontends/shell/src-tauri/src: `Dataset::open` variants (by grep)
- docs/adr/ADR-021-row-filter-on-viewport-query.md: the last 8 lines at HEAD; whole at PREV and HEAD by script
- KNOWN-LIMITATIONS.md: items 90 and 105 (in the diff); whole at PREV and HEAD by script
Lead folder D:/wt-data/nan-words3-1219: a listing of its files only (ls); no file opened.
My folder D:/wt-data/nan-gate3-1219/r: r-01-bytes.mjs (written by me), r-02-bytes.out (written by the script; read with cat); both sized and hashed with stat and sha256sum (rc 0).

Every command exited 0. The script ran once. I ran no build, test, cargo, npm, gh, fetch or push, and took no hold. I wrote only in D:/wt-data/nan-gate3-1219/r.

No call was refused.

---

*Custodian's filing note (2026-12-19): the reviewer's narrow-read hand-back, attempt 3, whole as it arrived, its lines without the two-space indent the message frame adds (29639 bytes, sha256 554f6285c489b14ab5f521c3b6a303867f37bd52f4dec03387e9f5536d88e57d). The reviewer a945fca9af5c3d133, claude-opus-5-5 alone by the facts script, its calls from 2026-12-19T22:19:05Z to 2026-12-19T22:25:09Z; the main checkout appears only as the shell's working folder. The custodian's check: the two files in the reviewer's folder D:/wt-data/nan-gate3-1219/r (r-01-bytes.mjs, r-02-bytes.out) each equal, byte for byte, the script and the output this report gives. D1 goes into the body of pull request 460 in the reviewer's proposed words before the merge request; N1 goes to the advisor with that request.*
