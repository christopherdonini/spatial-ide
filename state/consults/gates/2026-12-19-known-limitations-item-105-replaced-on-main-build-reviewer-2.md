VERDICT: PASS WITH NOTES — cut/known-limitations-item-105-replaced-on-main @ 4c39b13dffd1e59487c79785792b7f6e70618b00: the bytes match ADV-2026-12-19-13's fence and Amendment 1's figures, and every changed clause holds against its source. The two notes need no change. own byte check OK; changed clauses 14, hold 14, untrue 0, cannot settle 0; D1 closed; D2 closed; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) reaches none

T (main's tip, read by `git -C D:/wt/kl105-main rev-parse origin/main`, not fetched) = 4903e4fa9c72d14409a88f9394c6fd47e5e38765. BASE = 4f0a6c6160c778b67d2e421573ba9e46ab1401c6. HEAD = 4c39b13dffd1e59487c79785792b7f6e70618b00. The checkout's porcelain was empty.

## Check 1: the bytes, by my own script

Commands that gathered the inputs. Each exited 0.
- `git -C D:/wt/kl105-main show T:<path> | head -c 2000000 > D:/wt-data/kl105-gate-1219/r2/r2-0N-...` for the form (r2-01), ADV-2026-12-19-13 (r2-02), ADV-2026-12-19-12 (r2-03) and the first gate's report (r2-04).
- `git -C D:/wt/kl105-main diff --numstat BASE...HEAD` printed `3	3	KNOWN-LIMITATIONS.md`, rc=0.
- `git -C D:/wt/kl105-main show --stat HEAD` printed 1 file changed, 2 insertions and 2 deletions against 781fe776 (line 640, the bold heading, is the same in both), rc=0.
- `git -C D:/wt/kl105-main log --format='%H %P %s' BASE..HEAD` printed two commits: 4c39b13d with parent 781fe776, and 781fe776 with parent 4f0a6c61. rc=0.

The script, whole: D:/wt-data/kl105-gate-1219/r2/r2-05-bytecheck.mjs
```
// r2-05: the reviewer's own byte check, gate attempt 2 for item 105 on main.
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';

const REPO = 'D:/wt/kl105-main';
const DIR = 'D:/wt-data/kl105-gate-1219/r2';
const BASE = '4f0a6c6160c778b67d2e421573ba9e46ab1401c6';
const FIRST = '781fe776852882764c709392c95e832b2bc725c6';
const HEADC = '4c39b13dffd1e59487c79785792b7f6e70618b00';
const T = '4903e4fa9c72d14409a88f9394c6fd47e5e38765';
let fails = 0;
function line(name, ok, detail) { if (!ok) fails++; console.log((ok ? 'PASS ' : 'FAIL ') + name + ' :: ' + detail); }
function git(args) { return execFileSync('git', ['-C', REPO, ...args], { maxBuffer: 64 * 1024 * 1024, timeout: 60000 }); }
function sha(b) { return createHash('sha256').update(b).digest('hex'); }
function nlines(b) { let n = 0; for (const x of b) if (x === 10) n++; return n; }
function ncr(b) { let n = 0; for (const x of b) if (x === 13) n++; return n; }
function figs(b) { return { lines: nlines(b), bytes: b.length, sha: sha(b), cr: ncr(b), endsNL: b.length > 0 && b[b.length - 1] === 10 }; }
function fmt(f) { return `${f.lines} lines, ${f.bytes} bytes, sha256 ${f.sha}, CR ${f.cr}, ends-NL ${f.endsNL}`; }
function splitLines(b) { // returns array of Buffers each including its trailing LF
  const out = []; let s = 0;
  for (let i = 0; i < b.length; i++) if (b[i] === 10) { out.push(b.subarray(s, i + 1)); s = i + 1; }
  if (s < b.length) out.push(b.subarray(s));
  return out;
}

// 1. The ruling's fence.
const ruling = readFileSync(DIR + '/r2-02-adv-13.md');
const rl = splitLines(ruling);
const isFenceLine = (l) => l.toString('utf8').replace(/\r?\n$/, '') === '````';
const fenceIdx = rl.map((l, i) => (isFenceLine(l) ? i : -1)).filter((i) => i >= 0);
line('ruling: lines exactly four backticks', fenceIdx.length === 2, `count ${fenceIdx.length}, at 1-based lines ${fenceIdx.map((i) => i + 1).join(',')}`);
const fence = Buffer.concat(rl.slice(fenceIdx[0] + 1, fenceIdx[1]));
const ff = figs(fence);

// Amendment 1's figures, read from the form at T.
const form = readFileSync(DIR + '/r2-01-form-at-T.md', 'utf8');
const amIdx = form.indexOf('### Amendment 1');
line('form: Amendment 1 heading present once', amIdx >= 0 && form.indexOf('### Amendment 1', amIdx + 1) < 0, `index ${amIdx}`);
const am = form.slice(amIdx);
const mFence = am.match(/The fence is -13's: (\d+) lines, (\d+) bytes, sha256 ([0-9a-f]{64})/);
const mAfter = am.match(/Main's file after the piece: (\d+) lines, (\d+) bytes, sha256 ([0-9a-f]{64})/);
line('form: Amendment 1 fence figures parsed', !!mFence, mFence ? mFence.slice(1).join(' / ') : 'none');
line('form: Amendment 1 after-figures parsed', !!mAfter, mAfter ? mAfter.slice(1).join(' / ') : 'none');
line('fence vs Amendment 1: lines', mFence && ff.lines === +mFence[1], `fence ${ff.lines} vs amendment ${mFence && mFence[1]}`);
line('fence vs Amendment 1: bytes', mFence && ff.bytes === +mFence[2], `fence ${ff.bytes} vs amendment ${mFence && mFence[2]}`);
line('fence vs Amendment 1: sha256', mFence && ff.sha === mFence[3], `fence ${ff.sha} vs amendment ${mFence && mFence[3]}`);
line('fence: carriage returns', ff.cr === 0, `CR ${ff.cr}; ends-NL ${ff.endsNL}`);
line('fence: first line begins "105. **"', fence.toString('utf8').startsWith('105. **'), JSON.stringify(fence.toString('utf8').slice(0, 7)));

// Also the ruling's own item 3 figures.
const rtext = ruling.toString('utf8');
const rF = rtext.match(/The fence: (\d+) lines, (\d+) bytes, sha256 ([0-9a-f]{64})/);
const rA = rtext.match(/Main's file after the piece: (\d+) lines, (\d+) bytes, sha256 ([0-9a-f]{64})/);
line('fence vs ruling item 3 figures', rF && ff.lines === +rF[1] && ff.bytes === +rF[2] && ff.sha === rF[3], `ruling ${rF && rF.slice(1).join(' / ')}`);

// 2. The base file figures of the form.
const mBase = form.match(/\*\*The base file:\*\* `KNOWN-LIMITATIONS\.md` at [0-9a-f]{40}, (\d+) lines, (\d+) bytes, sha256 `([0-9a-f]{64})`/);
line('form: base figures parsed', !!mBase, mBase ? mBase.slice(1).join(' / ') : 'none');
const kl = {};
for (const [name, rev] of [['BASE', BASE], ['T', T], ['FIRST', FIRST], ['HEAD', HEADC]]) kl[name] = git(['show', `${rev}:KNOWN-LIMITATIONS.md`]);
for (const name of ['BASE', 'T']) {
  const f = figs(kl[name]);
  line(`KL at ${name} vs form base figures`, mBase && f.lines === +mBase[1] && f.bytes === +mBase[2] && f.sha === mBase[3], fmt(f));
  const l640 = splitLines(kl[name])[639];
  line(`KL at ${name}: line 640 begins "105. **"`, !!l640 && l640.toString('utf8').startsWith('105. **'), JSON.stringify(l640 ? l640.toString('utf8').slice(0, 7) : null));
}

// 3. HEAD against Amendment 1's after-figures.
const fh = figs(kl.HEAD);
line('KL at HEAD vs Amendment 1 after-figures', mAfter && fh.lines === +mAfter[1] && fh.bytes === +mAfter[2] && fh.sha === mAfter[3], fmt(fh));
line('KL at HEAD vs ruling item 3 after-figures', rA && fh.lines === +rA[1] && fh.bytes === +rA[2] && fh.sha === rA[3], `ruling ${rA && rA.slice(1).join(' / ')}`);

// 4. HEAD == BASE lines 1..639 + fence.
const baseLines = splitLines(kl.BASE);
const expected = Buffer.concat([...baseLines.slice(0, 639), fence]);
line('KL at HEAD equals BASE lines 1-639 + fence, byte for byte', Buffer.compare(expected, kl.HEAD) === 0, `expected ${expected.length} bytes sha256 ${sha(expected)}; head ${kl.HEAD.length} bytes`);

// 5. numstat, commits, parent.
const ns = git(['diff', '--numstat', `${BASE}...${HEADC}`]).toString('utf8').trim();
line('numstat BASE...HEAD: KNOWN-LIMITATIONS.md alone, 3 added, 3 removed', ns === '3\t3\tKNOWN-LIMITATIONS.md', JSON.stringify(ns));
const revs = git(['rev-list', `${BASE}..${HEADC}`]).toString('utf8').trim().split('\n').filter(Boolean);
line('commits in BASE..HEAD: two', revs.length === 2, revs.join(','));
const parents = git(['rev-list', '--parents', '-n', '1', HEADC]).toString('utf8').trim().split(' ').slice(1);
line('HEAD has one parent, 781fe776', parents.length === 1 && parents[0] === FIRST, parents.join(','));

// 6. 104 and 105 each once.
const hl = splitLines(kl.HEAD).map((b) => b.toString('utf8'));
const c104 = hl.filter((s) => s.startsWith('104. **')).length;
const c105 = hl.filter((s) => s.startsWith('105. **')).length;
line('KL at HEAD: one line begins "104. **"', c104 === 1, `count ${c104}`);
line('KL at HEAD: one line begins "105. **"', c105 === 1, `count ${c105}`);

console.log(fails === 0 ? 'ALL-PASS' : `FAILS ${fails}`);
process.exit(fails === 0 ? 0 : 1);
```

Run once, whole, in the foreground: `timeout 120 node D:/wt-data/kl105-gate-1219/r2/r2-05-bytecheck.mjs 2>&1 | head -c 2000000 > D:/wt-data/kl105-gate-1219/r2/r2-06-bytecheck-output.txt; echo "exit=${PIPESTATUS[0]}"; cat ...r2-06-bytecheck-output.txt`. It printed exit=0. Its output, whole:
```
PASS ruling: lines exactly four backticks :: count 2, at 1-based lines 17,21
PASS form: Amendment 1 heading present once :: index 7012
PASS form: Amendment 1 fence figures parsed :: 3 / 4889 / ed1816c7b9578359e216af1b1ade3fba88f1d3a73881da52273649c2b3bebf48
PASS form: Amendment 1 after-figures parsed :: 642 / 348882 / 967cf8fa3e5d7631a6a18420eb0be8dff1b1c4decb1bc518f287e3857425cef6
PASS fence vs Amendment 1: lines :: fence 3 vs amendment 3
PASS fence vs Amendment 1: bytes :: fence 4889 vs amendment 4889
PASS fence vs Amendment 1: sha256 :: fence ed1816c7b9578359e216af1b1ade3fba88f1d3a73881da52273649c2b3bebf48 vs amendment ed1816c7b9578359e216af1b1ade3fba88f1d3a73881da52273649c2b3bebf48
PASS fence: carriage returns :: CR 0; ends-NL true
PASS fence: first line begins "105. **" :: "105. **"
PASS fence vs ruling item 3 figures :: ruling 3 / 4889 / ed1816c7b9578359e216af1b1ade3fba88f1d3a73881da52273649c2b3bebf48
PASS form: base figures parsed :: 642 / 346473 / 0e5c96618cbcf31ffc66a8d75564a98cdee8bbe5f9efd768ee1cc380ff2f3fd1
PASS KL at BASE vs form base figures :: 642 lines, 346473 bytes, sha256 0e5c96618cbcf31ffc66a8d75564a98cdee8bbe5f9efd768ee1cc380ff2f3fd1, CR 0, ends-NL true
PASS KL at BASE: line 640 begins "105. **" :: "105. **"
PASS KL at T vs form base figures :: 642 lines, 346473 bytes, sha256 0e5c96618cbcf31ffc66a8d75564a98cdee8bbe5f9efd768ee1cc380ff2f3fd1, CR 0, ends-NL true
PASS KL at T: line 640 begins "105. **" :: "105. **"
PASS KL at HEAD vs Amendment 1 after-figures :: 642 lines, 348882 bytes, sha256 967cf8fa3e5d7631a6a18420eb0be8dff1b1c4decb1bc518f287e3857425cef6, CR 0, ends-NL true
PASS KL at HEAD vs ruling item 3 after-figures :: ruling 642 / 348882 / 967cf8fa3e5d7631a6a18420eb0be8dff1b1c4decb1bc518f287e3857425cef6
PASS KL at HEAD equals BASE lines 1-639 + fence, byte for byte :: expected 348882 bytes sha256 967cf8fa3e5d7631a6a18420eb0be8dff1b1c4decb1bc518f287e3857425cef6; head 348882 bytes
PASS numstat BASE...HEAD: KNOWN-LIMITATIONS.md alone, 3 added, 3 removed :: "3\t3\tKNOWN-LIMITATIONS.md"
PASS commits in BASE..HEAD: two :: 4c39b13dffd1e59487c79785792b7f6e70618b00,781fe776852882764c709392c95e832b2bc725c6
PASS HEAD has one parent, 781fe776 :: 781fe776852882764c709392c95e832b2bc725c6
PASS KL at HEAD: one line begins "104. **" :: count 1
PASS KL at HEAD: one line begins "105. **" :: count 1
ALL-PASS
```
Result: KNOWN-LIMITATIONS.md is the same at BASE and at T, and both match the form's base figures. The fence matches both Amendment 1 and ADV-2026-12-19-13 item 3. The byte check is OK.

## Check 2: the changed clauses

How I compared: `git -C D:/wt/kl105-main diff 781fe776852882764c709392c95e832b2bc725c6 HEAD` (to r2-07, rc=0), and the same diff with `--word-diff=plain --word-diff-regex='[^ ]+'` (to r2-08, rc=0). I listed the changed spans by grep from r2-08 (rc=0). Line 640 is unchanged. Below, every rendering of a clause is a paraphrase, except where marked verbatim.

Item line 641:
1. "can keep" replaces "keeps": a Parquet file can store each group's smallest and largest value. Source: the main probe report (r2-09), its statistics section, which shows statistics present for every group. Parquet statistics are optional by format. **Holds.**
2. New: the files written for the check keep those two values. Source: r2-09, and r2-10 "Files and row-group statistics", where every group of S1 to S3 shows "statistics present". The polygon files in r2-11 "Files written" show the same statistics as main's. **Holds.**
3. Rescoped to "in them": those two values left NaN out. Source: the same sections, where every min and max has is_nan=false. **Holds.**
4. "These runs did not isolate the cause." replaces "The cause has not been isolated.". Sources:
   - r2-09 "My reading" says outright that the cause was not isolated.
   - r2-10 and r2-11 give only labelled readings.
   - The wide-decimal report (r2-13) does not look at the cause.
   - The architect's reading ran nothing.
   **Holds.**
5. "Not run in them:" replaces "Not run:", with the list unchanged. Sources:
   - The filters in r2-09, r2-10 and r2-11 were f > 0, f >= 0, f > 1e200, NOT (f > 0) and f <> 1.
   - The earlier run (r2-13, its filters section) put only f > 0 on column f.
   - No file held infinite values.
   - The area held every row: the viewport is 2599000..2601000 by 1199000..1201000 in r2-09, and r2-13 used ViewportQuery::all.
   - Every file came from the arrow-rs ArrowWriter.
   **Holds**, on the item's reading, which is filters on the column that holds NaN. See note N1.
6. New: the same run of the engine built from release/v0.2 gave the same rows in all three files. Source: r2-10, whose first line says "same as main yes", and its p-07-compare section ("differ 0", 67 lines kept on each side). **Holds.** See note N2.
7. New: the engine built from v0.1.0's source, on the same three files with polygons in place of the points, gave the same rows in the two files with a 64-bit column. Sources:
   - r2-11 "Same as main" says S1 and S2 match main: all 30 lines, with no difference.
   - The files' statistics and row values match main's (r2-11, its statistics and tables).
   **Holds.**
8. New: v0.1.0 refused every filter on the 32-bit column. Source: r2-11 "Tables", S3, where admission refused all five filters. **Holds.**
9. New: no released installer was run. Source: every named run was a `cargo test` of the engine (the Build and run sections of r2-09, r2-10 and r2-11, and the harness of r2-13). None of them uses an installer. **Holds.**
- Removed: "v0.1.0 has not been checked." The removal agrees with clauses 7 and 8 and with ADV-2026-12-19-12 item 3.

Item line 642 (the comment):
10. The rulings are now listed as ADV-2026-12-19-08, -09, -12 and -13. Source: all four are filed under state/directives at T (`git ls-tree` at T). **Holds.**
11. New: the probe's run at release/v0.2 23730b73…, at the report's path, whose comparison with main's log ends "differ 0". Source: r2-10, its first paragraph (the tip is 23730b73d63f448380cf5ee03deb9edd7febb505) and its p-07-compare section. **Holds.**
12. New: the run at the v0.1.0 tag b391e436… on polygon files, at the report's path. Its S1 and S2 gave main's rows, and admission refused each filter on its S3 because the column is Float32. Source: r2-11, its first paragraph, "Same as main", and the S3 refusal text, which names "type is Float32". **Holds.**
13. The architect's second reading is now named by its path, "which ADV-2026-12-19-06 ordered". Sources:
    - The file is at T, and it was filed in BASE, commit 4f0a6c61.
    - Its first line names ADV-2026-12-19-06 item 3.
    - ADV-2026-12-19-06 item 3 (r2-14) orders a bounded reading by the architect.
    **Holds.**
14. Not covered: "whether any filter leaves every NaN row out whatever the file" replaces "whether a filter can leave NaN out". The item shows only that f > 1e200 left NaN out in the three files written for the check. No run reaches "whatever the file". **Holds.**
- Removed: "; v0.1.0" from the not-covered list. This agrees with clauses 7 and 8.

Count: 14 changed clauses, all 14 hold; none untrue; none that I cannot settle.

## Check 3: D1 and D2

- **D1: closed.** The general claim that a Parquet file "keeps" the statistics now says "can keep". The claim that the values were kept is now confined to the check's own files, and that is what the reports show.
- **D2: closed.** The not-covered clause now asks whether any filter leaves every NaN row out in every file. The item's lines showing filters that left some NaN rows out no longer contradict it.

## Check 4: the commit

Commands:
- `git -C D:/wt/kl105-main log -1 --format=%B HEAD | grep -c '^Signed-off-by: '` printed 1, rc=0.
- `git -C D:/wt/kl105-main log -1 --format=%s HEAD | grep -c 'ADV-2026-12-19-13'` printed 1, rc=0.

The commit is signed off, and its subject names ADV-2026-12-19-13. The subject says the new words "replace those of -09". That is accurate on the branch: 781fe776 carried -09's fence, and -12's fence was never committed.

## Check 5: posture

Commands:
- `git -C D:/wt/kl105-main diff --name-only BASE...HEAD` printed only KNOWN-LIMITATIONS.md, rc=0.
- My first search for code that reads the file by name printed more than the tool shows, so its output was cut. I did not open the saved copy.
- The narrowed rerun, `git grep -n -I -E '(include_str|include_bytes|readFileSync|read_to_string)[^;]{0,80}KNOWN-LIMITATIONS' HEAD -- '*.rs' '*.ts' '*.tsx' '*.js' '*.mjs' '*.toml' '*.json'`, printed nothing. Its pipeline rc=0 is head's, not grep's.

Posture (a): changes nothing. The diff is one markdown file, and docs/09's coverage is untouched.
Posture (b): changes nothing. Nothing in protocol/, kernel/ or engine/ changes, and nothing on the data plane, so the admission rules of ADR-019 and ADR-020 are untouched.
Posture (c): changes nothing. No command and no file under capabilities/ changes.
Posture (d): reaches none. KNOWN-LIMITATIONS.md is not embedded in or read by any binary. Code names it only in comments, and scripts/plan reads it only as a record.

## Findings

Correctness: none.
Evidence: none.
Architecture: none.
Documentation: none.
Nothing goes to the advisor: no byte differs, and no clause is untrue or unsettled.

Notes. Neither blocks or needs a change, and both hold on the reading I give. The custodian may take either to the advisor if they read the words otherwise.
- **N1 (clause 5):** "Not run in them: … `=` …" holds for filters on the NaN-holding column. Read literally against the earlier run, it does not: that run (r2-13, its harness filter list) did run `=` filters on columns d and k, though never on f. The comment names that run narrowly as "file x, column f, filter f > 0", which supports the item's reading.
- **N2 (clause 6):** "The same run of the engine built from `release/v0.2`" follows a sentence about "an earlier run" on release/v0.2, which used file x only. "in all three files" ties it to the NaN probe's run, and the comment names that run. So it holds.

## Files read

Whole:
- r2-01: the form at T
- r2-02: ADV-2026-12-19-13 at T
- r2-03: ADV-2026-12-19-12 at T
- r2-10: the release/v0.2 probe report at T
- r2-11: the v0.1.0 polygon probe report at T

In part:
- r2-04, the first gate's report at T: its first line and lines 255 to 270 (Findings, D1 and D2, Notes).
- r2-09, the main probe report at T: by grep for install, cause, isolat, prun, bbox, viewport, writer, inf and reading.
- r2-12, the architect's second reading at T: lines 1 to 6.
- r2-13, the wide-decimal report at T: by grep for install, writer, inf, NaN, filter, isolat and cause.
- r2-14, ADV-2026-12-19-06 at T: by grep for architect.

Diffs and git output: r2-07 (diff 781fe776..HEAD) in part, its header lines and every removed line; r2-08 (the word diff), by grep for changed spans; and the git outputs quoted above. My own script's output (r2-06) I read whole. Nothing under C:/dev/spatial-ide was read, and the worker's folder D:/wt-data/kl105-1219/w2 was not opened.

Files I wrote, all in D:/wt-data/kl105-gate-1219/r2: r2-01 to r2-04, r2-05-bytecheck.mjs, r2-06-bytecheck-output.txt, r2-07-diff-first-head.txt, r2-08-wordiff-first-head.txt, and r2-09 to r2-14.

REPORT PATH: state/consults/gates/2026-12-19-known-limitations-item-105-replaced-on-main-build-reviewer-2.md

No call was refused.
