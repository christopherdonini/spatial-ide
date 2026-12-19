VERDICT: PASS WITH NOTES — cut/known-limitations-item-105-replaced-on-main @ 781fe776852882764c709392c95e832b2bc725c6: the bytes match exactly, and no Correctness or Evidence finding blocks. Two clauses cannot be settled from their sources and go to the advisor before the merge (Documentation). own byte check OK; 105 lines 1-2 clauses 28, hold 27, untrue 0, cannot settle 1; comment clauses 29, hold 28, untrue 0, cannot settle 1; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) reaches none

Range BASE...HEAD: BASE = 4f0a6c6160c778b67d2e421573ba9e46ab1401c6, HEAD = 781fe776852882764c709392c95e832b2bc725c6. Checkout D:/wt/kl105-main. `git rev-parse HEAD` gave 781fe776… and `git status --porcelain` printed nothing (rc=0).

## Check 1: the bytes, by my own script

Script: D:/wt-data/kl105-gate-1219/r/r-01-bytecheck.mjs, whole:

```
// Reviewer's byte check, gate KL item 105, attempt 1. Read-only.
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';

const REPO = 'D:/wt/kl105-main';
const BASE = '4f0a6c6160c778b67d2e421573ba9e46ab1401c6';
const HEAD = '781fe776852882764c709392c95e832b2bc725c6';
const RULING = REPO + '/state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-09-item-105s-words-for-main-one-clause-of-the-comment-made-plain-it-replaces-the-fence-of-adv-2026-12-19-08.md';
const FORM = REPO + '/governance/forms/root/KNOWN-LIMITATIONS-ITEM-105-REPLACED-ON-MAIN-AFTER-THE-NAN-PROBE-PREREGISTRATION.md';

let fails = 0;
function check(name, ok, detail) {
  if (!ok) fails++;
  console.log((ok ? 'PASS ' : 'FAIL ') + name + ' :: ' + detail);
}
function git(args) {
  return execFileSync('git', ['-C', REPO, ...args], { timeout: 60000, maxBuffer: 64 * 1024 * 1024 });
}
function sha(buf) { return createHash('sha256').update(buf).digest('hex'); }
function lines(buf) { const s = buf.toString('latin1'); const n = (s.match(/\n/g) || []).length; return n; }
function crs(buf) { let c = 0; for (const b of buf) if (b === 13) c++; return c; }
function splitLines(buf) { // returns array of Buffers each including its trailing \n
  const out = []; let start = 0;
  for (let i = 0; i < buf.length; i++) if (buf[i] === 10) { out.push(buf.subarray(start, i + 1)); start = i + 1; }
  if (start < buf.length) out.push(buf.subarray(start));
  return out;
}

// Form figures, parsed from the form itself (not typed here).
const form = readFileSync(FORM, 'utf8');
const mFence = form.match(/\*\*The fence of ADV-2026-12-19-09 \(item 105\):\*\* (\d+) lines, (\d+) bytes, sha256 `([0-9a-f]{64})`/);
const mBase = form.match(/\*\*The base file:\*\* `KNOWN-LIMITATIONS.md` at [0-9a-f]+, (\d+) lines, (\d+) bytes, sha256 `([0-9a-f]{64})`/);
const mHead = form.match(/\*\*The head file the change makes from that base:\*\* the base's lines 1 to 639, then the fence: (\d+) lines, (\d+) bytes, sha256 `([0-9a-f]{64})`/);
check('form figures parsed', !!(mFence && mBase && mHead), 'fence=' + (mFence && mFence.slice(1).join('/')) + ' base=' + (mBase && mBase.slice(1).join('/')) + ' head=' + (mHead && mHead.slice(1).join('/')));

// Ruling fence
const ruling = readFileSync(RULING);
const rl = splitLines(ruling);
const fenceIdx = [];
rl.forEach((b, i) => { const t = b.toString('utf8').replace(/\r?\n$/, ''); if (t === '````') fenceIdx.push(i); });
check('ruling: exactly one pair of four-backtick lines', fenceIdx.length === 2, 'count=' + fenceIdx.length + ' at ruling lines ' + fenceIdx.map(i => i + 1).join(','));
const fence = Buffer.concat(rl.slice(fenceIdx[0] + 1, fenceIdx[1]));
const fL = lines(fence), fB = fence.length, fH = sha(fence), fC = crs(fence);
console.log('INFO fence computed: lines=' + fL + ' bytes=' + fB + ' sha256=' + fH + ' CR=' + fC + ' endsLF=' + (fence[fence.length - 1] === 10));
check('fence lines vs form', String(fL) === mFence[1], fL + ' vs ' + mFence[1]);
check('fence bytes vs form', String(fB) === mFence[2], fB + ' vs ' + mFence[2]);
check('fence sha256 vs form', fH === mFence[3], fH + ' vs ' + mFence[3]);
check('fence no CR', fC === 0, 'CR=' + fC);
check('fence first line begins "105. **"', fence.toString('utf8').startsWith('105. **'), JSON.stringify(fence.toString('utf8').slice(0, 7)));

// Base file
const base = git(['show', BASE + ':KNOWN-LIMITATIONS.md']);
const bL = lines(base), bB = base.length, bH = sha(base);
console.log('INFO base computed: lines=' + bL + ' bytes=' + bB + ' sha256=' + bH + ' CR=' + crs(base) + ' endsLF=' + (base[base.length - 1] === 10));
check('base lines vs form', String(bL) === mBase[1], bL + ' vs ' + mBase[1]);
check('base bytes vs form', String(bB) === mBase[2], bB + ' vs ' + mBase[2]);
check('base sha256 vs form', bH === mBase[3], bH + ' vs ' + mBase[3]);
const bl = splitLines(base);
check('base line 640 begins "105. **"', bl[639].toString('utf8').startsWith('105. **'), JSON.stringify(bl[639].toString('utf8').slice(0, 7)));
const b642 = bl[641].toString('utf8').replace(/\n$/, '');
check('base line 642 is last, begins (after spaces) <!-- and ends -->', bl.length === 642 && /^\s*<!--/.test(b642) && b642.endsWith('-->'), 'nlines=' + bl.length);

// Head file
const head = git(['show', HEAD + ':KNOWN-LIMITATIONS.md']);
const hL = lines(head), hB = head.length, hH = sha(head);
console.log('INFO head computed: lines=' + hL + ' bytes=' + hB + ' sha256=' + hH + ' CR=' + crs(head) + ' endsLF=' + (head[head.length - 1] === 10));
check('head lines vs form', String(hL) === mHead[1], hL + ' vs ' + mHead[1]);
check('head bytes vs form', String(hB) === mHead[2], hB + ' vs ' + mHead[2]);
check('head sha256 vs form', hH === mHead[3], hH + ' vs ' + mHead[3]);
const work = readFileSync(REPO + '/KNOWN-LIMITATIONS.md');
check('working-tree file equals HEAD blob', Buffer.compare(work, head) === 0, 'workBytes=' + work.length);

// Head == base 1..639 + fence
const expected = Buffer.concat([...bl.slice(0, 639), fence]);
check('head == base lines 1-639 + fence, byte for byte', Buffer.compare(expected, head) === 0, 'expectedBytes=' + expected.length + ' headBytes=' + head.length);

// numstat and commit count
const ns = git(['diff', '--numstat', BASE + '...' + HEAD]).toString('utf8').trim();
check('numstat BASE...HEAD is KNOWN-LIMITATIONS.md alone, 3/3', ns === '3\t3\tKNOWN-LIMITATIONS.md', JSON.stringify(ns));
const revs = git(['rev-list', BASE + '..' + HEAD]).toString('utf8').trim().split('\n').filter(Boolean);
check('one commit in BASE..HEAD', revs.length === 1 && revs[0] === HEAD, 'count=' + revs.length + ' ' + revs.join(','));
const parents = git(['log', '--format=%H %P', BASE + '..' + HEAD]).toString('utf8').trim();
check('that commit has one parent, BASE', parents === HEAD + ' ' + BASE, JSON.stringify(parents));

// 104 / 105 occurrences
const hl = splitLines(head).map(b => b.toString('utf8'));
const c104 = hl.filter(s => s.startsWith('104. **')).length;
const c105 = hl.filter(s => s.startsWith('105. **')).length;
check('one line begins "104. **" in head', c104 === 1, 'count=' + c104);
check('one line begins "105. **" in head', c105 === 1, 'count=' + c105);

// Ruling -09 figures stated in its item 2 vs computed
const r09 = ruling.toString('utf8');
const m09 = r09.match(/The fence: (\d+) lines, (\d+) bytes, sha256 ([0-9a-f]{64})\. Main's file after the piece: (\d+) lines, (\d+) bytes, sha256 ([0-9a-f]{64})/);
check('ruling -09 item 2 figures equal computed', !!m09 && m09[1] == fL && m09[2] == fB && m09[3] === fH && m09[4] == hL && m09[5] == hB && m09[6] === hH, m09 ? m09.slice(1).join('/') : 'no match');

console.log(fails === 0 ? 'BYTECHECK-OK' : 'BYTECHECK-FAIL fails=' + fails);
process.exit(fails === 0 ? 0 : 1);
```

Command (run once, in the foreground): `timeout 120 node D:/wt-data/kl105-gate-1219/r/r-01-bytecheck.mjs 2>&1 | head -c 2000000 > D:/wt-data/kl105-gate-1219/r/r-02-bytecheck-output.txt; echo "exit=${PIPESTATUS[0]}"; cat …r-02-bytecheck-output.txt`. Output, whole (verbatim):

```
exit=0
PASS form figures parsed :: fence=3/3932/ccfacdbf3475d6f5bca320063cc2d0bcd188fa95fc280629a7e852bf1a2f81f4 base=642/346473/0e5c96618cbcf31ffc66a8d75564a98cdee8bbe5f9efd768ee1cc380ff2f3fd1 head=642/347925/e613fa87f257f0459ef41c5308e5b6af52dbb0c740d79395621551b85a619e6c
PASS ruling: exactly one pair of four-backtick lines :: count=2 at ruling lines 15,19
INFO fence computed: lines=3 bytes=3932 sha256=ccfacdbf3475d6f5bca320063cc2d0bcd188fa95fc280629a7e852bf1a2f81f4 CR=0 endsLF=true
PASS fence lines vs form :: 3 vs 3
PASS fence bytes vs form :: 3932 vs 3932
PASS fence sha256 vs form :: ccfacdbf3475d6f5bca320063cc2d0bcd188fa95fc280629a7e852bf1a2f81f4 vs ccfacdbf3475d6f5bca320063cc2d0bcd188fa95fc280629a7e852bf1a2f81f4
PASS fence no CR :: CR=0
PASS fence first line begins "105. **" :: "105. **"
INFO base computed: lines=642 bytes=346473 sha256=0e5c96618cbcf31ffc66a8d75564a98cdee8bbe5f9efd768ee1cc380ff2f3fd1 CR=0 endsLF=true
PASS base lines vs form :: 642 vs 642
PASS base bytes vs form :: 346473 vs 346473
PASS base sha256 vs form :: 0e5c96618cbcf31ffc66a8d75564a98cdee8bbe5f9efd768ee1cc380ff2f3fd1 vs 0e5c96618cbcf31ffc66a8d75564a98cdee8bbe5f9efd768ee1cc380ff2f3fd1
PASS base line 640 begins "105. **" :: "105. **"
PASS base line 642 is last, begins (after spaces) <!-- and ends --> :: nlines=642
INFO head computed: lines=642 bytes=347925 sha256=e613fa87f257f0459ef41c5308e5b6af52dbb0c740d79395621551b85a619e6c CR=0 endsLF=true
PASS head lines vs form :: 642 vs 642
PASS head bytes vs form :: 347925 vs 347925
PASS head sha256 vs form :: e613fa87f257f0459ef41c5308e5b6af52dbb0c740d79395621551b85a619e6c vs e613fa87f257f0459ef41c5308e5b6af52dbb0c740d79395621551b85a619e6c
PASS working-tree file equals HEAD blob :: workBytes=347925
PASS head == base lines 1-639 + fence, byte for byte :: expectedBytes=347925 headBytes=347925
PASS numstat BASE...HEAD is KNOWN-LIMITATIONS.md alone, 3/3 :: "3\t3\tKNOWN-LIMITATIONS.md"
PASS one commit in BASE..HEAD :: count=1 781fe776852882764c709392c95e832b2bc725c6
PASS that commit has one parent, BASE :: "781fe776852882764c709392c95e832b2bc725c6 4f0a6c6160c778b67d2e421573ba9e46ab1401c6"
PASS one line begins "104. **" in head :: count=1
PASS one line begins "105. **" in head :: count=1
PASS ruling -09 item 2 figures equal computed :: 3/3932/ccfacdbf3475d6f5bca320063cc2d0bcd188fa95fc280629a7e852bf1a2f81f4/642/347925/e613fa87f257f0459ef41c5308e5b6af52dbb0c740d79395621551b85a619e6c
BYTECHECK-OK
```

Every figure was recomputed. The script takes the form's figures from the form by regex, and none is typed into it. The form states its base figures at 14d8bfbd. BASE's file has the same sha256, so the file did not change between those two commits.

## Check 2: item 105, lines 1 and 2 (the form; ADV-2026-12-19-08 item 2)

Sources:
- P = state/consults/2026-12-19-nan-row-group-statistics-probe-tester-report.md
- W = state/consults/2026-12-18-wide-decimal-run-at-release-v0-2-and-main-tester-report.md
- V = state/consults/2026-12-19-nan-row-group-statistics-probe-v0-1-0-tag-tester-report.md (named by line 2's last clause)
- A2 = state/consults/2026-12-19-nan-row-group-statistics-architect-reading.md

All judgements are paraphrase.

Line 1 (the headline):
- 1.1 "can return the wrong rows". **Holds.** P's S2 and S3 tables give "matches NEITHER" for `f > 0` and `f >= 0`. ADV-2026-12-19-08 item 1 grades this S1.
- 1.2 "with no message". **Holds** at the engine. P's "Opens and filters" says every filter was admitted and every stream ended "ended Ok (None)". By git grep at BASE, neither engine/src/predicate.rs nor the shell's attribute path handles NaN. The window was not run (2.24).
- 1.3 "the same filter can keep the NaN rows of one part of a file and leave out those of another". **Holds.** P, S2 and S3 under `f > 0` and `f >= 0`: id 2 (group 0) is left out and id 4 (group 1) is kept.

Line 2:
- 2.1 64-bit or 32-bit columns can hold NaN. **Holds.** P's S2 opens as Float64 and S3 as Float32, each with NaN rows.
- 2.2 For a 64-bit column, the Feature tab and the Table show NaN as `NaN`. **Holds, by code, not by a run.** The float64 arm of `displayValue` in frontends/shell/src/attributes/values.ts returns `String(value.number)`, except for -0. Its product callers are `FeatureTab` (frontends/shell/src/feature/FeatureTab.tsx) and `TableTab` (frontends/shell/src/table/TableTab.tsx), both at BASE.
- 2.3 The filter is accepted. **Holds.** P: every filter was admitted. W, "X at W2": `f > 0` was admitted.
- 2.4 What it does with NaN is not the same everywhere. **Holds.** P: S1 against S2, and group 0 against group 1.
- 2.5 Parquet stores rows in groups. **Holds.** P, "The files": S2 and S3 have row_groups=2.
- 2.6 Parquet "keeps, for each group and column, the smallest and the largest value". **Cannot settle** as a general statement. P shows statistics present only for column f, in S1 to S3, from one writer. Neither report shows that every Parquet file keeps them. The Parquet format makes column statistics optional; that is my knowledge, not a record in the checkout. For the check's files it holds.
- 2.7 In the check's files those two values left NaN out. **Holds.** P, "The files" and "My reading": min and max are finite in every group, and is_nan is false.
- 2.8 The run was of the engine built from `main`. **Holds.** P's step 1 and step 5 give the head as c9f2e354. git log shows c9f2e354 in BASE's history.
- 2.9 In the file of two groups, the NaN row of the group whose stored maximum is below 0 was left out and the one above 0 was kept, under `f > 0` and `f >= 0`. **Holds.** P, the S2 and S3 tables. Group 0's maximum is -2.0 and group 1's is 3.0.
- 2.10 In the file of one group, with its stored maximum below 0, the NaN row was left out. **Holds.** P's S1 maximum is -1.0, and both filters return [].
- 2.11 `f > 1e200` kept no NaN row in any file. **Holds.** P: [] in S1, S2 and S3.
- 2.12 `NOT (f > 0)` kept the NaN row in the one-group file. **Holds.** P, S1: [1, 2, 3].
- 2.13 It left out both NaN rows in the two-group file. **Holds.** P, S2 and S3: [1].
- 2.14 `f <> 1` kept every NaN row. **Holds.** P, all three files.
- 2.15 The 32-bit file gave the same rows as the 64-bit one. **Holds.** P: "Every row equals S2's."
- 2.16 Earlier run, engine built from `release/v0.2`, one-group file with its largest value above 0: `f > 0` kept the NaN row. **Holds.**
  - W, "X at W2": `f > 0` delivered {1, 2, 3}, and id 2 is NaN. X was run at W2 only (W's first line and "Worktree runs").
  - W2's head is 7f366ca6 (W's step 1). By git log, 7f366ca6 is in origin/release/v0.2's history in the checkout.
  - The values are 1, NaN, 3, -2 and null, so the largest is 3.
  - "One group" is not printed in W's logs. It follows from the probe source W prints whole: `write_file`, Kind::X, makes one `write` of a 5-row batch with default `WriterProperties` and no row-group setting. That relies on the parquet crate's default row-group limit being far above 5, which I did not read in the checkout.
- 2.17 A result can hold NaN rows that the usual rule leaves out. **Holds.** P, S2: id 4 under `f > 0`. W: id 2.
- 2.18 A result can lack NaN rows that the same filter keeps elsewhere in the file. **Holds.** P, S2: id 2 against id 4.
- 2.19 "nothing says so". **Holds.** Same basis as 1.2.
- 2.20 Each filter gave the same rows with an area holding every row and with a row limit above the row count. **Holds for the run on main.** P, "Opens and filters" and the tables. W's X run used `ViewportQuery::all` only (its `run_filter`). The comment ties the area and the limit to the run on main.
- 2.21 The cause has not been isolated. **Holds.** P, "My reading" and its first hand-back's last line: mechanism not isolated. A2's §1, "What stays unknown", lists DuckDB's deciding code as unknown.
- 2.22 Not run: `<`, `<=`, `=`, a range, a list, two columns, infinities, and an area holding part of the rows. **Holds.** P's "Stated limits" and its bbox note.
- 2.23 Files from other writers were not run, and may store those two values differently. **Holds.** P's "Stated limits" and "My reading".
- 2.24 The app was not run. **Holds.** The comment says "no app". W wrote no operator-facing claim.
- 2.25 v0.1.0 has not been checked. **Holds.** V: at b391e436 the open refused all three point files, so no filter ran ("not observable here"). ADV-2026-12-19-08 item 3 orders a run on polygons.

Count: 28 clauses. 27 hold, 0 untrue, 1 cannot settle (2.6).

## Check 3: the comment (item 105's third line)

All judgements are paraphrase.
- C1 The advisor's wording under the delegation of 2026-11-13, not the human's words. **Holds.** ADV-2026-12-19-08 opens with that delegation, and its item 2 says the words are the advisor's.
- C2 Ruled in ADV-2026-12-19-08 and ADV-2026-12-19-09. **Holds.** Both are filed at BASE, and -09 item 1 rewords the clause.
- C3 They replace the item's words of ADV-2026-12-18-48. **Holds.** BASE's comment on line 642 says it was "ruled in ADV-2026-12-18-48".
- C4 After the probe that ADV-2026-12-19-05 ordered. **Holds.** P's first line says so.
- C5 The probe showed the old words untrue for some files. **Holds.** BASE's line 641 says `f > 0` "keeps every row whose value is NaN". P's S1 kept none and S2 left out id 2.
- C6 The evidence path. **Holds.** P exists at BASE; git log puts its first commit at 95b023ac.
- C7 "the report of a run of the engine built from main at c9f2e354…". **Holds.** P's first line, step 1 and step 5. P was filed at 95b023ac and the run was at c9f2e354, so -09's reworded clause is accurate.
- C8 Files S1, S2 and S3. **Holds.** P.
- C9 Written by the arrow-rs writer at its default statistics settings. **Holds.** P's `write_file` sets only a row-group size and key-value metadata. See also P's departure 2.
- C10 Opened through `Dataset::open`. **Holds.** P's `run_file`.
- C11 Admitted through `AdmittedPredicate::admit`. **Holds.** P's `run_file`.
- C12 Streamed through `Dataset::stream_with_cancel`. **Holds.** P's `drain`.
- C13 With `ViewportQuery::all`, with `ViewportQuery::viewport`, and with a limit of 10. **Holds.** P's `run_file` variants.
- C14 No app. **Holds.** P.
- C15 For the earlier run: file x, column f, filter f > 0, in W. **Holds.** W, "X at W2".
- C16 Read at release/v0.2 7f366ca6 only. **Holds.** W's first line ("X was run at W2 only"), "Worktree runs" (the WM log has no X section) and its step 1. By git log, 7f366ca6 is in origin/release/v0.2's history.
- C17 As read for ADV-2026-12-18-48 at 665a7b5d. **Holds.** BASE's line-642 comment carries the same read at 665a7b5d. The commit resolves in the checkout and is in BASE's history.
- C18 `Dataset::build_sql` in engine/src/stream.rs puts `sql_text` into the WHERE clause unchanged. **Holds** at 665a7b5d and identically at BASE. `filter_clause` is `format!("({})", f.sql_text())`, which adds one pair of brackets around the unchanged text. `open_where` and the no-bbox branch push it after " WHERE ".
- C19 For `stream_with_cancel`, `stream_projected_with_cancel` and `stream_for_publish` alike, each through `stream_inner`. **Holds.** Each of the three calls `self.stream_inner(…)`, and `stream_inner` calls `self.build_sql(…)`, at 665a7b5d and at BASE.
- C20 So DuckDB decides which rows pass. **Holds** by that read. No NaN or row filter in the engine was found by grep.
- C21 The float64 arm of `displayValue` shows `String(value.number)`. **Holds.** The arm is `Object.is(value.number, -0) ? "-0" : String(value.number)`; the -0 case does not touch NaN.
- C22 The architect's reading, state/consults/2026-12-19-nan-under-greater-than-on-a-float-column-architect-reading.md. **Holds.** It exists, first on main at c9f2e354.
- C23 The reading ADV-2026-12-19-06 orders was not filed when these words were ruled. **Holds.**
  - A2's header names -06 item 3.
  - A2's filing note says -08 was "ruled before this reading was filed".
  - By git, A2 first enters main at BASE, the same commit that files -08 and -09.
- C24a 16-bit floats are not covered. **Holds.** Not run.
- C24b "whether a filter can leave NaN out" is not covered. **Cannot settle.**
  - Read literally, the item does cover it: 2.10 and 2.11 say filters left NaN rows out.
  - Read as carried from BASE's comment, where the old item said every NaN row was kept, it means whether an operator can write a filter that deliberately leaves NaN out. On that reading it holds, since no such filter was run.
  - Which reading the advisor intends is not settled by any named source.
- C24c What a 32-bit NaN shows as. **Holds.** Not run. The float32 arm is `float32Text` and was not read for NaN.
- C24d The map, the Table's Filtered scope and an export, named as places. **Holds.** Not run.
- C24e Whether anything in the window says so. **Holds.** The app was not run.
- C24f v0.1.0. **Holds.** V.

Count: 29 clauses. 28 hold, 0 untrue, 1 cannot settle (C24b).

## Check 4: the form's other lines

- `git -C D:/wt/kl105-main diff --numstat BASE...HEAD`, rc=0. Output: `3	3	KNOWN-LIMITATIONS.md`. No other file changed.
- `git … diff -U0 BASE...HEAD | grep -E '^(@@|diff|---|\+\+\+)'`, rc=0. It shows one hunk, `@@ -640,3 +640,3 @@`. Only lines 640 to 642 changed. The byte check confirms lines 1 to 639 are unchanged.
- `git … show --stat --format='%H%n%P%n%s' HEAD`, rc=0:
  - parent 4f0a6c6160c778b67d2e421573ba9e46ab1401c6;
  - `KNOWN-LIMITATIONS.md | 6 +++---`, 1 file changed, 3 insertions(+), 3 deletions(-).
- `git … log --format=%H%x20%P BASE..HEAD`, rc=0. Output: `781fe776852882764c709392c95e832b2bc725c6 4f0a6c6160c778b67d2e421573ba9e46ab1401c6`. One commit with one parent, BASE, so nothing was merged into the branch.
- Sign-off: `git … log -1 --format=%B HEAD | grep -c '^Signed-off-by: '` printed 1 (rc=0). The line is not quoted here.
- The subject, verbatim: `docs: KNOWN-LIMITATIONS item 105 on main replaced after the NaN probe, in the advisor's words (ADV-2026-12-19-08, -09)`. It names -08 and -09.

## Check 5: posture

Posture (a) changes nothing: the diff is three lines of KNOWN-LIMITATIONS.md, and nothing that docs/09 covers is touched.
Posture (b) changes nothing: there is no protocol/, kernel/ or engine/ path and nothing on the data plane, so the way the data plane admits a consumer (ADR-019, ADR-020) is untouched.
Posture (c) changes nothing: there is no src-tauri/ command and no file under capabilities/.
Posture (d) reaches none: `git grep KNOWN-LIMITATIONS` at HEAD, over *.rs, *.ts, *.tsx, *.json, *.toml, *.mjs, *.js, *.yml and *.yaml outside governance/, state/ and site/ (rc=0), finds only comments and scripts/plan tools; no include or bundling of the file into any binary.

## Findings

Correctness: none.

Evidence: none. The bytes, the base, the head and the numstat all match the form and ruling -09, recomputed by my script (r-01, output r-02).

Architecture: none.

Documentation (both go to the advisor through the custodian before any change, as the form requires; must be ruled before the merge; neither blocks under the proportional-gates rule):
- **D1. Line 2, clause 2.6, cannot settle.** "A Parquet file stores its rows in groups and keeps, for each group and column, the smallest and the largest value" is general, but P shows it only for column f of S1 to S3 from one writer. I class it Documentation and not Correctness because it describes the file format, not a guarantee, limit or measurement of the project. The advisor may class it otherwise. I propose no words, per the brief.
- **D2. Comment, clause C24b, cannot settle.** "Not covered … whether a filter can leave NaN out" now sits beside text showing filters leaving NaN rows out. Read literally, it conflicts with item lines 2.10, 2.11 and 2.13. On the reading carried from the old comment it holds. The words are identical in -08's and -09's fences. I propose no words. (The wording-blocks rule would have me write replacement words, but the brief and the form route these to the advisor; I followed the brief.)

Notes, which do not need the advisor:
- The new comment no longer names `FeatureTab` and `TableTab` as callers of `displayValue`, as the old comment did. Clause 2.2 still holds by those callers at BASE.
- The run at the v0.1.0 tag (V) is filed but not named in the comment. 2.25 stays true because no filter ran there.
- The NaN probe's run on release/v0.2 (state/consults/2026-12-19-nan-row-group-statistics-probe-release-v0-2-tester-report.md) is not named either. I did not read it, and ADV-2026-12-19-08 item 4 keeps release/v0.2 out of this piece.
- 2.16's "one group" rests on the parquet crate's default row-group limit, which I did not read in the checkout.

## Files read

- governance/forms/root/KNOWN-LIMITATIONS-ITEM-105-REPLACED-ON-MAIN-AFTER-THE-NAN-PROBE-PREREGISTRATION.md, whole.
- state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-09-…-replaces-the-fence-of-adv-2026-12-19-08.md, whole.
- state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-08-…-on-polygons.md, whole.
- state/consults/2026-12-19-nan-row-group-statistics-probe-tester-report.md, whole.
- state/consults/2026-12-18-wide-decimal-run-at-release-v0-2-and-main-tester-report.md, in part: its opening and step 1; the probe source from `written_columns` through `describe_file`; its `run_filter` head; "The files"; "X at W2"; and step 6 to the v0.1.0 run. Also grep hits on NaN, groups and release.
- state/consults/2026-12-19-nan-row-group-statistics-probe-v0-1-0-tag-tester-report.md, whole.
- state/consults/2026-12-19-nan-row-group-statistics-architect-reading.md, in part: its header and filing note, its §1, and grep hits on cause and isolation.
- state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-06-…-before-the-class-is-ruled.md, grep hits on the architect and the reading only.
- KNOWN-LIMITATIONS.md at BASE and at HEAD, through my script and `sed -n '640,642p'` at BASE.
- engine/src/stream.rs at 665a7b5d: grep for the stream symbols (also at BASE), and `build_sql`'s filter composition and no-bbox branch.
- frontends/shell/src/attributes/values.ts at 665a7b5d and at BASE: grep for `displayValue` and the float arms.
- Callers of `displayValue` at BASE, by grep; a NaN grep of frontends/shell/src and engine/src/predicate.rs at BASE.
- git: `rev-parse` of the cited commits and of origin/release/v0.2; `log` ancestry; `show --stat` of 14d8bfbd and BASE; `log --diff-filter=A` for the cited records; `grep` for KNOWN-LIMITATIONS and "item 105" at HEAD.
- I did not use the worker's folder D:/wt-data/kl105-1219/w; every figure here is my own.

Budget: all five checks were made whole, within the 45 minutes.

REPORT PATH: state/consults/gates/2026-12-19-known-limitations-item-105-replaced-on-main-build-reviewer.md

No call was refused.
