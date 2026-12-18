VERDICT: PASS WITH NOTES — cut/kernel-approval-module-doc-quotations-of-docs-09-and-the-third-producer @ e6e15b13cbb154ea3a15b7d074d80507cc724b81: the diff is the form's five changes and nothing else, and every clause holds against the code at the head and against docs/09; own byte check OK; clauses signed 19 of 19; comment lines only yes; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) reaches none

Reviewer's build gate, attempt 1, for the node `kernel-approval-module-doc-quotations-of-docs-09-and-the-third-producer`. Gate range: cdecb95a5e856de33ba96cfbb3ffa92bb1c7451c...e6e15b13cbb154ea3a15b7d074d80507cc724b81. The checkout D:/wt/read-kw-1218 is at e6e15b13cbb154ea3a15b7d074d80507cc724b81 (`git rev-parse HEAD`, exit 0). My files are r-01 to r-09 in D:/wt-data/kw-gate-1218/r. I overwrote none of them.

## Check 1. The diff is the form's change, by my own script

Commands that prepared the inputs. Each printed rc=0.
- `git -C D:/wt/read-kw-1218 show cdecb95a…:kernel/src/permission/approval.rs > r-01-approval-base.rs`
- `git -C D:/wt/read-kw-1218 show e6e15b13…:kernel/src/permission/approval.rs > r-02-approval-head.rs`
- `git -C D:/wt/read-kw-1218 show e6e15b13…:docs/09_Security_and_Privacy.md > r-03-docs09-head.md`
- `git -C D:/wt/read-kw-1218 diff -U0 BASE...HEAD > r-04-diff-u0.txt`
- `git -C D:/wt/read-kw-1218 diff --numstat BASE...HEAD > r-05-numstat.txt`

`sha256sum` of those files:
- r-01 (base): 873b2e577c178c02a00712b84ca846acf5e116bdc96716223e684c5537bc27b6
- r-02 (head): 2651fb9c3a42b8502f99995e9c4e5c87d4ed8ffc6c34e77c6874b07d9ec134bc
- r-03: b43a4915961eacb625dfbd0d6157dc9ad136a0e341524e1b1d36106a7116f32e

`git show --stat e6e15b13…` (exit 0) shows one file, kernel/src/permission/approval.rs, with 18 insertions and 10 deletions. I have left out its author line because it carries an email address. The numstat is `18	10	kernel/src/permission/approval.rs` (exit 0).

The script, D:/wt-data/kw-gate-1218/r/r-06-check.mjs, whole:

```
// Reviewer's own byte check for e6e15b13 (gate attempt 1). Reads only; prints one line per comparison.
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const R = 'D:/wt-data/kw-gate-1218/r/';
const FORM = 'D:/wt/read-kw-1218/governance/forms/kernel/KERNEL-APPROVAL-MODULE-DOC-QUOTATIONS-OF-DOCS-09-AND-THE-THIRD-PRODUCER-PREREGISTRATION.md';
const form = readFileSync(FORM, 'utf8');
const base = readFileSync(R + 'r-01-approval-base.rs', 'utf8');
const head = readFileSync(R + 'r-02-approval-head.rs', 'utf8');
const d09 = readFileSync(R + 'r-03-docs09-head.md', 'utf8');
const diff = readFileSync(R + 'r-04-diff-u0.txt', 'utf8');
const numstat = readFileSync(R + 'r-05-numstat.txt', 'utf8');

let fails = 0;
function line(ok, msg) { if (!ok) fails++; console.log((ok ? 'PASS ' : 'FAIL ') + msg); }
const sha = (s) => createHash('sha256').update(Buffer.from(s, 'utf8')).digest('hex');
const count = (hay, needle) => { let n = 0, i = 0; while ((i = hay.indexOf(needle, i)) !== -1) { n++; i += 1; } return n; };
const width = (s) => [...s].length;

line(!form.includes('\r'), 'form has no CR: ' + !form.includes('\r'));
line(!base.includes('\r') && !head.includes('\r'), 'base and head approval.rs have no CR: ' + (!base.includes('\r') && !head.includes('\r')));

// 1. fences and their stated figures
const fl = form.split('\n');
const fences = [];
for (let i = 0; i < fl.length; i++) {
  if (fl[i] === '````text') {
    let j = i + 1; const body = [];
    while (fl[j] !== '````') { body.push(fl[j]); j++; }
    fences.push(body.join('\n')); i = j;
  }
}
line(fences.length === 13, 'fence count ' + fences.length + ' (expected 13)');
const stated = [...form.matchAll(/(\d+) bytes without a final newline, sha256 `([0-9a-f]{64})`/g)].map(m => [Number(m[1]), m[2]]);
line(stated.length === 13, 'stated figure count ' + stated.length + ' (expected 13)');
const names = ['c1 Old', 'c1 New', 'c2 Old', 'c2 New', 'c3 Old', 'c3 New', 'c4 Old', 'c4 New', 'c5 Old', 'c5 New', 'joined', 'source A', 'source B'];
for (let k = 0; k < 13; k++) {
  const f = fences[k]; const b = Buffer.byteLength(f, 'utf8'); const h = sha(f);
  const [sb, sh] = stated[k] || [NaN, ''];
  line(b === sb && h === sh, `fence ${k + 1} (${names[k]}): computed ${b} bytes ${h}; stated ${sb} bytes ${sh}`);
}
const [c1o, c1n, c2o, c2n, c3o, c3n, c4o, c4n, c5o, c5n, joined, srcA, srcB] = fences;

// 2. each Old gone from the head, found once at BASE
for (const [nm, o] of [['c1 Old', c1o], ['c2 Old', c2o], ['c3 Old', c3o], ['c4 Old', c4o], ['c5 Old sentence', c5o]]) {
  const nb = count(base, o), nh = count(head, o);
  line(nb === 1 && nh === 0, `${nm}: found ${nb} at BASE, ${nh} in head`);
}
// change 5 Old inside the line before change 4 Old at BASE
const bl = base.split('\n');
const c4oFirst = c4o.split('\n')[0];
const c4oIdx = bl.indexOf(c4oFirst);
const before = bl[c4oIdx - 1];
line(before.includes(c5o), 'c5 Old sentence is inside the base line before c4 Old (base line ' + c4oIdx + '): ' + before.includes(c5o));

// 3. each New of changes 1 to 3 once in the head as whole lines
const headNL = '\n' + head;
for (const [nm, nw] of [['c1 New', c1n], ['c2 New', c2n], ['c3 New', c3n]]) {
  const n = count(headNL, '\n' + nw + '\n');
  line(n === 1, `${nm}: found ${n} in head as whole lines`);
}

// 4. paragraph under change 3's heading joined equals the form's joined text
const hl = head.split('\n');
const hIdx = hl.indexOf(c3n);
line(hIdx >= 0 && hl[hIdx + 1] === '//!', 'heading at head line ' + (hIdx + 1) + ', followed by a blank //! line: ' + (hl[hIdx + 1] === '//!'));
const para = [];
for (let i = hIdx + 2; i < hl.length && hl[i] !== '//!'; i++) para.push(hl[i]);
const strip = (s) => s.startsWith('//! ') ? s.slice(4) : null;
const stripped = para.map(strip);
line(stripped.every(s => s !== null), 'every paragraph line starts with "//! ": ' + stripped.every(s => s !== null) + ' (' + para.length + ' lines, head lines ' + (hIdx + 3) + ' to ' + (hIdx + 2 + para.length) + ')');
const pj = stripped.join(' ');
line(pj === joined, `paragraph joined: ${Buffer.byteLength(pj, 'utf8')} bytes ${sha(pj)}; equal to the form's joined text: ${pj === joined}`);

// 5. paragraph lines from the third on equal change 4 New lines from the second on
const c4nl = c4n.split('\n');
const tailP = para.slice(2).join('\n'), tailN = c4nl.slice(1).join('\n');
line(tailP === tailN, `paragraph lines 3..${para.length} (${para.length - 2}) equal c4 New lines 2..${c4nl.length} (${c4nl.length - 1}): ${tailP === tailN}`);
// the wrap: paragraph lines 1 and 2 joined equal the base line with change 5 made, plus c4 New's first line, joined
const rewrapSrc = strip(before.replace(c5o, c5n)) + ' ' + strip(c4nl[0]);
const rewrapHead = stripped[0] + ' ' + stripped[1];
line(rewrapSrc === rewrapHead, 'paragraph lines 1-2 joined equal (base line before c4 Old with c5 made) + c4 New line 1, joined: ' + (rewrapSrc === rewrapHead));
console.log('INFO base line before c4 Old with c5 made would be ' + width(before.replace(c5o, c5n)) + ' chars wide; c4 New line 1 is ' + width(c4nl[0]) + '; head paragraph lines 1 and 2 are ' + width(para[0]) + ' and ' + width(para[1]));

// 6. diff: one file, changed lines all //!, numstat within 30
const files = diff.split('\n').filter(l => l.startsWith('diff --git '));
line(files.length === 1 && files[0] === 'diff --git a/kernel/src/permission/approval.rs b/kernel/src/permission/approval.rs', 'diff files: ' + files.length + ' [' + files.join(' | ') + ']');
const changed = diff.split('\n').filter(l => (l.startsWith('+') || l.startsWith('-')) && !l.startsWith('+++ ') && !l.startsWith('--- '));
const plus = changed.filter(l => l.startsWith('+')).length, minus = changed.filter(l => l.startsWith('-')).length;
const nonDoc = changed.filter(l => !(l.slice(1) === '//!' || l.slice(1).startsWith('//! ')));
line(nonDoc.length === 0, `changed lines ${changed.length} (+${plus} -${minus}); not a //! line: ${nonDoc.length}`);
const ns = numstat.trim().split('\n').map(l => l.split('\t'));
const nsTotal = ns.reduce((a, r) => a + Number(r[0]) + Number(r[1]), 0);
line(ns.length === 1 && nsTotal <= 30 && Number(ns[0][0]) === plus && Number(ns[0][1]) === minus, `numstat rows ${ns.length}: ${numstat.trim()} total ${nsTotal} (ceiling 30); agrees with the -U0 counts: ${Number(ns[0][0]) === plus && Number(ns[0][1]) === minus}`);
// all //! lines are one contiguous block at the top (so a //! line is a line of the module doc)
function docBlock(lines) {
  const idx = lines.map((l, i) => l.startsWith('//!') ? i : -1).filter(i => i >= 0);
  const contiguous = idx.every((v, k) => k === 0 || v === idx[k - 1] + 1);
  return { idx, contiguous };
}
const db = docBlock(bl), dh = docBlock(hl);
line(db.contiguous && dh.contiguous, `//! lines contiguous: base lines ${db.idx[0] + 1}-${db.idx.at(-1) + 1} (${db.idx.length}), head lines ${dh.idx[0] + 1}-${dh.idx.at(-1) + 1} (${dh.idx.length})`);
line(dh.idx.length - db.idx.length === plus - minus, `module doc grew by ${dh.idx.length - db.idx.length} lines = diff net ${plus - minus}`);
// non-doc remainder identical
const restB = bl.filter(l => !l.startsWith('//!')).join('\n'), restH = hl.filter(l => !l.startsWith('//!')).join('\n');
line(restB === restH, 'every line that is not a //! line is identical at BASE and head: ' + (restB === restH));

// 7. widths
const wB = Math.max(...db.idx.map(i => width(bl[i]))), wH = Math.max(...dh.idx.map(i => width(hl[i])));
const widestH = dh.idx.filter(i => width(hl[i]) === wH).map(i => i + 1);
const widestB = db.idx.filter(i => width(bl[i]) === wB).map(i => i + 1);
line(wH <= 101 && wH <= wB, `widest module doc line: head ${wH} (lines ${widestH.join(',')}), BASE ${wB} (lines ${widestB.join(',')}); head within 101 and within BASE`);
const wChanged = Math.max(...changed.filter(l => l.startsWith('+')).map(l => width(l.slice(1))));
console.log('INFO widest added line ' + wChanged);

// 8. the two quotations as they stand in the head
const aLine = hl.find(l => l.startsWith('//! exemption: "'));
const qA = aLine.slice(aLine.indexOf('"') + 1, aLine.lastIndexOf('"'));
const bLines = hl.filter(l => l.startsWith('//! > '));
const qB = bLines.length === 1 ? bLines[0].slice(6) : null;
line(bLines.length === 1, 'one block-quote line in head: ' + bLines.length);
function sourceCheck(nm, q, fence) {
  const n = count(d09, q);
  const i = d09.indexOf(q);
  const pre = d09.slice(Math.max(0, i - 2), i), post = d09[i + q.length];
  const sentenceStart = i === 0 || d09[i - 1] === '\n' || pre === '. ' || pre === '" ';
  const sentenceEnd = (q.endsWith('.') || q.endsWith('."')) && (post === ' ' || post === '\n' || post === undefined);
  line(q === fence, `${nm}: head quotation ${Buffer.byteLength(q, 'utf8')} bytes ${sha(q)}; equal to the form's source fence: ${q === fence}`);
  line(n === 1 && sentenceStart && sentenceEnd, `${nm}: found ${n} in docs/09 at head; bounded as a whole sentence (start ${sentenceStart}, end ${sentenceEnd}; preceded by ${JSON.stringify(pre)}, followed by ${JSON.stringify(post)}); docs/09 line ${d09.slice(0, i).split('\n').length}`);
}
sourceCheck('quotation A', qA, srcA);
sourceCheck('quotation B', qB, srcB);

console.log(fails === 0 ? 'ALL-PASS' : 'FAILS ' + fails);
process.exit(fails === 0 ? 0 : 1);
```

I ran it once, in the foreground: `node D:/wt-data/kw-gate-1218/r/r-06-check.mjs > D:/wt-data/kw-gate-1218/r/r-07-check.log 2>&1; echo "exit=$?"; cat …r-07-check.log`. It printed **exit=0**. The output, whole:

```
PASS form has no CR: true
PASS base and head approval.rs have no CR: true
PASS fence count 13 (expected 13)
PASS stated figure count 13 (expected 13)
PASS fence 1 (c1 Old): computed 62 bytes 6d2beed45727219d757f7bca00f6da0fd229cce07cf9545a79c5c235cb68689f; stated 62 bytes 6d2beed45727219d757f7bca00f6da0fd229cce07cf9545a79c5c235cb68689f
PASS fence 2 (c1 New): computed 72 bytes fd90d4eac75c6f8fa872b568ef2f246aa05397924d27a38e9b9d4216f7e36acc; stated 72 bytes fd90d4eac75c6f8fa872b568ef2f246aa05397924d27a38e9b9d4216f7e36acc
PASS fence 3 (c2 Old): computed 274 bytes 2167c18581d2bc8cc41f89ec1865ab86671fb908abfcf729e2caa55293eed3d0; stated 274 bytes 2167c18581d2bc8cc41f89ec1865ab86671fb908abfcf729e2caa55293eed3d0
PASS fence 4 (c2 New): computed 354 bytes 9ed60cda599cb09b2a7a1454b85f840ea5a3285a4a27df04a36c947dabe76f25; stated 354 bytes 9ed60cda599cb09b2a7a1454b85f840ea5a3285a4a27df04a36c947dabe76f25
PASS fence 5 (c3 Old): computed 31 bytes b6bf45947cef880e803390578eee93b5ab4755afa36edc155ffcb435ba855724; stated 31 bytes b6bf45947cef880e803390578eee93b5ab4755afa36edc155ffcb435ba855724
PASS fence 6 (c3 New): computed 33 bytes 8afdd5a77ecca31f9b302cf9e013caa086c691b654d439a8278e8d7a535b4147; stated 33 bytes 8afdd5a77ecca31f9b302cf9e013caa086c691b654d439a8278e8d7a535b4147
PASS fence 7 (c4 Old): computed 303 bytes 54dfcf54a07ac7b08fbe23eb9e7dd4d92e1e7b3771afb2e38d2b073ac3c358d8; stated 303 bytes 54dfcf54a07ac7b08fbe23eb9e7dd4d92e1e7b3771afb2e38d2b073ac3c358d8
PASS fence 8 (c4 New): computed 640 bytes 25e1107cbf4efe9c02aa3b7a35c51c20c05c78126a57221c18b80b9b3f6c52e4; stated 640 bytes 25e1107cbf4efe9c02aa3b7a35c51c20c05c78126a57221c18b80b9b3f6c52e4
PASS fence 9 (c5 Old): computed 34 bytes 81315f74d251702ad1b35ec5e65ffe929c88783dc04670bd3a0d8d3a303e25d2; stated 34 bytes 81315f74d251702ad1b35ec5e65ffe929c88783dc04670bd3a0d8d3a303e25d2
PASS fence 10 (c5 New): computed 58 bytes 846a39fadd9b15bbccc83e8494644dcc30c0c78aad3723a7996c7490bf8be405; stated 58 bytes 846a39fadd9b15bbccc83e8494644dcc30c0c78aad3723a7996c7490bf8be405
PASS fence 11 (joined): computed 728 bytes fa0e64a42bbeee021f3df4175bb86b62ece5af997fce332cce75679639159ff6; stated 728 bytes fa0e64a42bbeee021f3df4175bb86b62ece5af997fce332cce75679639159ff6
PASS fence 12 (source A): computed 55 bytes 96dcac2d78652e2f757f2cfc716177257483de4f73a074f37a3209cd807ff5ef; stated 55 bytes 96dcac2d78652e2f757f2cfc716177257483de4f73a074f37a3209cd807ff5ef
PASS fence 13 (source B): computed 75 bytes d3cda62cffe183c9547c3a776350513937e71ec12665c8194eef266df65d6ba3; stated 75 bytes d3cda62cffe183c9547c3a776350513937e71ec12665c8194eef266df65d6ba3
PASS c1 Old: found 1 at BASE, 0 in head
PASS c2 Old: found 1 at BASE, 0 in head
PASS c3 Old: found 1 at BASE, 0 in head
PASS c4 Old: found 1 at BASE, 0 in head
PASS c5 Old sentence: found 1 at BASE, 0 in head
PASS c5 Old sentence is inside the base line before c4 Old (base line 17): true
PASS c1 New: found 1 in head as whole lines
PASS c2 New: found 1 in head as whole lines
PASS c3 New: found 1 in head as whole lines
PASS heading at head line 19, followed by a blank //! line: true
PASS every paragraph line starts with "//! ": true (9 lines, head lines 21 to 29)
PASS paragraph joined: 728 bytes fa0e64a42bbeee021f3df4175bb86b62ece5af997fce332cce75679639159ff6; equal to the form's joined text: true
PASS paragraph lines 3..9 (7) equal c4 New lines 2..8 (7): true
PASS paragraph lines 1-2 joined equal (base line before c4 Old with c5 made) + c4 New line 1, joined: true
INFO base line before c4 Old with c5 made would be 123 chars wide; c4 New line 1 is 62; head paragraph lines 1 and 2 are 94 and 91
PASS diff files: 1 [diff --git a/kernel/src/permission/approval.rs b/kernel/src/permission/approval.rs]
PASS changed lines 28 (+18 -10); not a //! line: 0
PASS numstat rows 1: 18	10	kernel/src/permission/approval.rs total 28 (ceiling 30); agrees with the -U0 counts: true
PASS //! lines contiguous: base lines 4-66 (63), head lines 4-74 (71)
PASS module doc grew by 8 lines = diff net 8
PASS every line that is not a //! line is identical at BASE and head: true
PASS widest module doc line: head 101 (lines 38,55,62,63,70), BASE 101 (lines 30,47,54,55,62); head within 101 and within BASE
INFO widest added line 98
PASS one block-quote line in head: 1
PASS quotation A: head quotation 55 bytes 96dcac2d78652e2f757f2cfc716177257483de4f73a074f37a3209cd807ff5ef; equal to the form's source fence: true
PASS quotation A: found 1 in docs/09 at head; bounded as a whole sentence (start true, end true; preceded by "\" ", followed by "\n"); docs/09 line 21
PASS quotation B: head quotation 75 bytes d3cda62cffe183c9547c3a776350513937e71ec12665c8194eef266df65d6ba3; equal to the form's source fence: true
PASS quotation B: found 1 in docs/09 at head; bounded as a whole sentence (start true, end true; preceded by ". ", followed by " "); docs/09 line 21
ALL-PASS
```

The 101-character lines at the head are unchanged lines, moved down by 8. The widest added line is 98 characters.

**Where the 18th added line comes from.** The form plans 10 lines removed and 17 added. The draft's Part 2 counted 9 removed and 17 added for changes 1 to 4, leaving the line before change 4's Old unchanged. Change 5 changes that line (base line 17), so it is removed as well, which gives 10. The form's 17, however, does not count the line that replaces it.

With change 5 made, base line 17 would be 123 characters wide. It was therefore wrapped together with change 4's New first line (62 characters) into two lines of 94 and 91. The word `[`PreNamedApproval`] carries` moved from the first line to the second.

That gives 1 + 7 + 1 + 9 = 18 added lines. The script shows that:
- head paragraph lines 1 and 2, joined, equal the base line with change 5 made plus change 4's New line 1, joined;
- lines 3 to 9 equal change 4's New lines 2 to 8;
- the whole paragraph, joined, equals the form's joined text.

So only the line of change 5 and the next were wrapped again, and no other word changed. That keeps the form's wrap rule. The extra line is a miscount in the form's plan, not an extra change. The total of 28 is within the ceiling of 30.

**Comment lines only: yes.** Every one of the 28 changed lines is a `//!` line. Every line that is not a `//!` line is byte-identical at BASE and at the head.

## Check 2. Each clause against the code at the head and against docs/09

Clauses are numbered as in the draft's Part 3. I added 5.1.

**Change 1**
- **1.1 "the one `docs/09` states without exemption": signed.** docs/09 §Capability grants says class-3 side effects always require approval. In the code, the only product caller of the guarded publish, `publish::publish_prepared`, is `boundary::execute`, step 7. `publish_unguarded` is referenced only from kernel/tests, and the shell crate's sole_caller_scan test asserts it is absent there.
- **1.2, quotation A: signed.** It is byte-equal to the docs/09 sentence under Capability grants, found once there and bounded as a whole sentence (my script).

**Change 2**
- **2.1 "each has its own typed refusal": signed.** kernel/src/permission/error.rs `PermissionError` has `NoGrant`, `GrantScopeMismatch` and `GrantExpired` for the grant, and `ApprovalRefused` and `ApprovalUnavailable` for the approval.
- **2.2 "neither substitutes for the other": signed.** `boundary::execute` runs `grants.find` (step 4), then `approval.respond` and `approval::check` (step 5), then `grants.find` again (step 6). Each returns `Err(finish(..))` before `publish_prepared`.
- **2.3 "`docs/09`, under Capability grants, says:" and the block quote: signed.** The quote is byte-equal to the source sentence (my script), and that sentence stands under docs/09's `## Capability grants`.
- **2.4 "The division here is the same idea carried one step further": signed,** as the module's own extension (2.2). It does not claim the two are equal.
- **2.5 "having the capability is not the same as having exercised it deliberately": signed.** A grant found at step 4 approves nothing. Only `check` returning `Ok` passes step 5.

**Change 3**
- **3.1 "One check": signed.** `approval::check` is `pub(crate)`. Its only non-test caller is `boundary::execute` (git grep for `approval::check` and `check(&prompt`).
- **3.2 "three producers": signed.** git grep for `ApprovalSource for` finds `StdinApproval` and `PreNamedApproval` in approval.rs and `ShellPickerApproval` in the shell's publish.rs. The fourth hit, `Scripted` in kernel/tests/permission_boundary.rs, is a test double.

**Change 4**
- **4.1 "`PreNamedApproval` carries `--approve <value>`": signed.** In kernel/src/bin/publish-bundle.rs `run`, the `--approve` argument becomes `Some(a) => Box::new(PreNamedApproval(a))`, and `None` becomes `StdinApproval`.
- **4.2 "`ShellPickerApproval` (in `frontends/shell/src-tauri/src/publish.rs`)": signed.** The struct and its impl are in that file.
- **4.3 "answers with the final path component of the resolved destination picked in the shell's Save dialog": signed for the shipped (release) build.**
  - `respond` returns `picked_phrase` when `summary_unchanged` is true.
  - In `export_with_progress`, `picked_phrase` is `boundary::confirmation_phrase(&resolved)`. `resolved` is `permission::grant::resolve_destination(&picked)`, and `confirmation_phrase` is `file_name()` of that.
  - `picked` comes from commands.rs `binding_publish_export`'s `.save_file(...)` callback, through `publish::run_export` into `export_with_progress`.
  - The debug-only case: commands.rs `binding_publish_export_e2e_destination` is under `#[cfg(debug_assertions)]` both there and on its `generate_handler!` entry in lib.rs. It passes a page-supplied `destination` as `picked`, with no dialog. Its own doc comment adds that a packaged `tauri build --debug` build carries it too. Release builds compile it out. No ordinary use of the shipped app reaches it, so under §31 it does not make the clause untrue. **I name it here, as the form's reading asks.**
- **4.4 "or with an empty string, which `check` refuses, when the summary recomposed for the export has a digest other than the one the page passed back": signed.**
  - `unchanged` is `compose_summary(inputs)`'s `summary_digest == summary_digest`, where `summary_digest` is the command argument the page passes.
  - `respond` gives `String::new()` when `unchanged` is false.
  - `check` compares `"".trim()` with `prompt.confirmation_phrase`, and that phrase is never empty: it is a `file_name()` of an `OsStr`, which is never `Some("")`, and `resolve_destination` already refuses a path with no final component (grant.rs `resolve_destination`). The unreachable fallback is `"(unnamed)"`. So the result is `ApprovalRefused { NotMatched }`.
- **4.5 "All three reach `check` through `boundary::execute`": signed.**
  - publish-bundle.rs `run` calls `boundary::execute(&attempt, …)` with the boxed CLI source.
  - The shell's `export_with_progress` calls `boundary::execute(&attempt, cancel, progress)` with `approval: &approval`, the `ShellPickerApproval`.
  - `execute` step 5 calls `approval.respond`, then `approval::check`.
- **4.6 "so exactly one comparison can approve": signed.** The only way past step 5 is `check` returning `Ok`. A producer supplies only an answer, or an `Err`, which refuses.
- **4.7 "at the command line and in the shell alike": signed** (4.5).
- **4.8 "That is the seam, and it is why this is a trait rather than an inlined `read_line`": signed** as to the code's shape. `PublishAttempt.approval` takes the trait object, and the three implementations differ only there. The "why" is design intent.
- **4.9, the link target is public: signed.** lib.rs has `pub mod permission`, permission/mod.rs has `pub mod boundary`, and boundary.rs has `pub fn execute`. The doc build no longer warns about it (check 4).

**Change 5**
- **5.1 "the trait `ApprovalSource` has the two methods `respond` and `route`": signed.** approval.rs `pub trait ApprovalSource` declares exactly `fn respond(&self, prompt: &ApprovalPrompt) -> Result<Approval, PermissionError>` and `fn route(&self) -> super::audit::ApprovalRoute`.

**Clause 4.3's debug-only case.** Its absence from the doc makes no clause untrue at what an operator can observe in the shipped app. 19 of 19 clauses signed. docs/09 is touched by no clause beyond 1.1, 1.2 and 2.3. I found no disagreement in substance between the module doc and docs/09.

## Check 3. The module doc's other sentences, read again with the changes in place

None is made untrue by the changes, and none contradicts them.
- **"What must be typed, and why it is the basename"**, and its trim rule, are consistent with the new paragraph. The shell's answer is the same basename, and the trim rule applies to it in `check`.
- **Three sentences carry tensions that were already there and are not this piece's:**
  - the "What must be typed" section speaks only of the command-line routes;
  - the claim that the grant is checked "before the prompt, so an unauthorized operation is never even described to an operator" holds for the boundary's prompt but not for the shell's summary and Save dialog;
  - "std has no `isatty`".

  The first two are the matters of ADV-2026-12-16-49 item 5, which go to the human. The third is that ruling's item 4 lead. Placing the shell's producer in this module makes the second matter easier to see, but adds no new contradiction. I changed nothing.
- **The removed sentence on a "future SKP surface" leaves no dangling reference** in the module doc.

## Check 4. The worker's checks, from its logs in D:/wt-data/kw-build-1218/w

I ran none of them.
- **fmt.** `cat -A w-01-fmt-base.log` and `cat -A w-12-fmt-head.log` each show only `rc=0$`.
- **The kernel's lib tests.**
  - `tail -n 5 w-02-test-base.log` shows `test result: ok. 211 passed; 0 failed; 1 ignored; 0 measured; 0 filtered out; finished in 6.18s`, then `rc=0`.
  - `tail -n 5 w-13-test-head.log` shows `test result: ok. 211 passed; 0 failed; 1 ignored; 0 measured; 0 filtered out; finished in 6.57s`, then `rc=0`.
- **The doc build** (grep for the approval warning, "unresolved", rc, Generated):
  - The base log w-03 has `warning: public documentation for `approval` links to private item `check``, with its location in approval.rs (the base's `[`check`]` link), then `generated 18 warnings`, `Finished`, and `rc=0`.
  - The head log w-14 has `generated 17 warnings`, `Finished`, and `rc=0`. `grep -c -i approval w-14-doc-head.log` gives 0 (grep rc 1). No line has "unresolved".
- **The two doc logs' warning lines compared** (`diff r-08-doc-base-warnings.txt r-09-doc-head-warnings.txt`, diff rc=1). The only differences are the removed `approval`→`check` warning and the count, 18 to 17. The remaining warnings under permission/ are in audit/log.rs and boundary.rs, at both base and head.
- **The head log is tied to the commit.** `grep` on w-06-apply.log shows the after-sha256 2651fb9c…134bc, which equals my r-02 (the blob at e6e15b13), and the before-sha256 equals my r-01. The log ends `rc=0`.
- **verify-cites.** `tail -n 3 w-16-cites.log` ends with `verify:cites PASS — every rooted (in-tree) path:line reference across 5837 file(s) resolves. (309 loose reference(s) advised above.)`, and grep finds `rc=0` and no FAIL.
- **The worker's other logs:**
  - `w-11-check.log` (git diff --check) reads `rc=0`.
  - `w-10-count.log` (non-`//!` changed lines) reads `0`.
  - `w-07-numstat.log` reads `18	10	kernel/src/permission/approval.rs`, then `rc=0`.
- **The logs carry no commit id of their own.** They are tied to the head by the apply log's hashes and by their times: apply at 11:27, head doc at 11:28, commit at 11:30.

## Check 5. The form's other lines

- **Out-of-scope items untouched.** The diff has one file (my script). docs/09, `check` (approval.rs, identical non-`//!` lines), `confirmation_phrase` (boundary.rs, not in the diff), every test, and every line that is not a `//!` line are untouched.
- **No records in the diff.** No file under state/ or governance/ is in it.

## Check 6. Posture

Posture (a): changes nothing. docs/09 is not touched. The module doc now quotes two of its sentences byte for byte and no longer cuts them, so what docs/09 covers is unchanged.
Posture (b): changes nothing. No data-plane, admission or origin code or document is in the diff (ADR-019 Proposed; ADR-020 Accepted 2026-08-13).
Posture (c): changes nothing. No command, `generate_handler!` entry or file under capabilities/ is in the diff.
Posture (d): reaches none. The change is `//!` module-doc text in one kernel module, so no integration binary's code changes.

## Findings

**Correctness: none.**

**Evidence: none.** My script reproduced every claim of the worker's apply log that I relied on. The worker's runs are shown by their logs (check 4).

**Architecture: none.**

**Documentation** (must-fix before the merge; not blocking; no re-gate):
- **D1. The form's planned count is wrong by one.** The form's Scope line plans 17 lines added, and the diff has 18. The 18th is the replacement of base line 17, the line of change 5, which the form counts among the 10 removed but not among the added. It is within the 30-line ceiling and keeps the wrap rule (check 1). The PR body or the closing amendment records 18 against the planned 17 with this cause. The form is append-only, so its Scope line is not edited.

**For the advisor (not a finding on the diff).** On clause 4.3, §31 has a dev-only case named "so that it is recorded in the sentence's source comment". The form's reading ("The debug-only case") instead names it in the form and at each build gate, with no source comment, on ADV-2026-12-16-49 item 1 taking the draft as drafted. I have named it at clause 4.3. Whether a source comment is still owed is the advisor's; adding one would be a new change outside this form.

No clause I could not sign. No disagreement in substance between the module doc and docs/09.

## Files read

- **The form,** whole: governance/forms/kernel/KERNEL-APPROVAL-MODULE-DOC-QUOTATIONS-OF-DOCS-09-AND-THE-THIRD-PRODUCER-PREREGISTRATION.md.
- **The rulings,** whole:
  - state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-49-kernel-doc-words-four-changes-taken-a-fifth-the-piece-when-free-of-s2-a-lead-node-for-three-other-module-docs.md
  - state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-40-kernel-approval-doc-three-leads-one-s3-words-only-node-the-architect-drafts-the-words.md
- **The architect's draft:** state/drafts/2026-12-16-kernel-approval-module-doc-quotations-of-docs-09-and-the-third-producer-words-architect.md, Parts 2 and 3, plus its heading list.
- **The worker's report,** whole: state/consults/gates/2026-12-18-kernel-approval-module-doc-quotations-of-docs-09-and-the-third-producer-build-worker-report.md.
- **The diff and approval.rs:** the diff (full, -U0, numstat, show --stat), and kernel/src/permission/approval.rs at the head, whole, and at the base, through my script.
- **kernel/src/permission/boundary.rs,** in part: `execute` and the end of `classify`, `confirmation_phrase`, and the tail of `finish`.
- **kernel/src/permission/error.rs:** the variant lines of `PermissionError` and `RefusalReason`.
- **kernel/src/permission/grant.rs and kernel/src/bin/publish-bundle.rs:** grep lines around `resolve_destination`, and grep lines for the approval sources and `boundary::execute`.
- **kernel/src/lib.rs and kernel/src/permission/mod.rs:** the `pub mod` lines.
- **frontends/shell/src-tauri/src/publish.rs,** in part: `ShellPickerApproval` and its impl, `export_with_progress` through the `boundary::execute` call, and `run_export` through its `export_with_progress` call.
- **frontends/shell/src-tauri/src/commands.rs,** in part: `binding_publish_export` and `binding_publish_export_e2e_destination`. lib.rs: grep lines only.
- **Repo-wide grep lines:** `ApprovalSource for`, `approval::check`, `publish_unguarded(` and `publish_prepared(`.
- **docs/09_Security_and_Privacy.md** at the head, whole.
- **The ADRs:**
  - ADR-006: Status and Context.
  - ADR-019: header and Context.
  - ADR-020: header (Status, History, Related) and Context.
- **The worker's logs** in D:/wt-data/kw-build-1218/w: w-01, w-07, w-10, w-11 and w-12, whole; tails of w-02, w-13 and w-16; grep lines of w-03, w-06, w-14 and w-16.
- **My own files,** r-01 to r-09 in D:/wt-data/kw-gate-1218/r.

REPORT PATH: state/consults/gates/2026-12-18-kernel-approval-module-doc-quotations-of-docs-09-and-the-third-producer-build-reviewer.md

No call was refused.
