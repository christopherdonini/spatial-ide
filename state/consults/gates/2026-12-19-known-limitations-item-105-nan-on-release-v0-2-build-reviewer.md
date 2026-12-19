VERDICT: PASS WITH NOTES — cut/known-limitations-item-105-nan-on-release-v0-2 @ f1f035b14fe7373e5f6fcfb4adecfdb819b65272. The item's bytes match the filed fence, it sits where the form says, and no clause is untrue. Own byte check OK. Clauses 62: hold 62, untrue 0, cannot settle 0. By line: 1 holds 3 of 3; 2 holds 25 of 25; 3 holds 8 of 8; 4 holds 26 of 26. Posture: (a) changes nothing, (b) changes nothing, (c) changes nothing, (d) reaches none.

I reviewed BASE = 23730b73d63f448380cf5ee03deb9edd7febb505 against HEAD = f1f035b14fe7373e5f6fcfb4adecfdb819b65272, over the range BASE...HEAD. I read the records checkout at main 38f05f84f445e6a2dfa88cb509b0a105f4e13be3.

## Check 1: the bytes, by my own script

Command (preliminary reads, exit codes as printed):
```
timeout 60 git -C D:/wt/kl105-v02 rev-parse HEAD; echo "rc=$?"; timeout 60 git -C D:/wt/kl105-v02 status --porcelain; echo "rc=$?"; timeout 60 git -C D:/wt/kl105-v02 show --stat HEAD | grep -v -i 'signed-off-by' | grep -v '@'; echo "rc=$?"; timeout 60 git -C D:/wt/kl105-v02 diff --numstat 23730b73d63f448380cf5ee03deb9edd7febb505...HEAD; echo "rc=$?"; timeout 60 git -C D:/wt/kl105-v02 log --format=%H%x20%P 23730b73d63f448380cf5ee03deb9edd7febb505..HEAD; echo "rc=$?"
```
Output, verbatim. The author line and the sign-off line were filtered out by the command.
```
f1f035b14fe7373e5f6fcfb4adecfdb819b65272
rc=0
rc=0
commit f1f035b14fe7373e5f6fcfb4adecfdb819b65272
Date:   Sat Dec 19 12:19:20 2026 +0100

    docs: KNOWN-LIMITATIONS item 105 on release/v0.2, a filter on a floating-point column holding NaN, in the advisor's words (ADV-2026-12-19-23)
    
    The item is inserted by script from the filed fence at the form's place, size and hash, and nothing else changed.
    

 KNOWN-LIMITATIONS.md | 4 ++++
 1 file changed, 4 insertions(+)
rc=0
4	0	KNOWN-LIMITATIONS.md
rc=0
f1f035b14fe7373e5f6fcfb4adecfdb819b65272 23730b73d63f448380cf5ee03deb9edd7febb505
rc=0
```

The script is D:/wt-data/kl105-v02-gate-1219/r/r-01-bytes.mjs. I wrote it by a quoted here-document, and the write gave exit code 0. It reads the form's three sets of figures from the form's own text, so none of them is typed into the script. The `Signed-off-by` text in it is a match pattern; it does not quote any sign-off line. Here is the script whole, verbatim:
```
// Reviewer's own byte check, KL item 105 on release/v0.2. Read-only.
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';

const REC = 'D:/wt/read-main-38f05f84';
const PIECE = 'D:/wt/kl105-v02';
const BASE = '23730b73d63f448380cf5ee03deb9edd7febb505';
const HEAD = 'f1f035b14fe7373e5f6fcfb4adecfdb819b65272';
const RULING = REC + '/state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-23-known-limitations-item-105-on-release-v0-2-the-words-and-the-piece-that-carries-them.md';
const FORM = REC + '/governance/forms/root/V0-2-KNOWN-LIMITATIONS-ITEM-105-NAN-PREREGISTRATION.md';

let fails = 0;
function check(name, ok, detail) {
  if (!ok) fails++;
  console.log((ok ? 'PASS ' : 'FAIL ') + name + ' :: ' + detail);
}
const sha = (b) => createHash('sha256').update(b).digest('hex');
const git = (args) => execFileSync('git', ['-C', PIECE, ...args], { maxBuffer: 64 * 1024 * 1024, timeout: 60000 });
function figs(buf) {
  const s = buf.toString('latin1');
  const nl = (s.match(/\n/g) || []).length;
  const cr = (s.match(/\r/g) || []).length;
  return { lines: nl, bytes: buf.length, sha: sha(buf), cr, endsNl: buf.length > 0 && buf[buf.length - 1] === 0x0a };
}
function splitLines(buf) {
  // returns array of Buffers, each including its trailing \n
  const out = []; let start = 0;
  for (let i = 0; i < buf.length; i++) if (buf[i] === 0x0a) { out.push(buf.subarray(start, i + 1)); start = i + 1; }
  if (start < buf.length) out.push(buf.subarray(start));
  return out;
}

// Form figures, parsed from the form's text (not typed here).
const form = readFileSync(FORM, 'utf8');
const mFence = form.match(/\*\*The fence of ADV-2026-12-19-23:\*\*[^\n]*?(\d+) lines, (\d+) bytes, sha256 `([0-9a-f]{64})`/);
const mBase = form.match(/\*\*The base file:\*\*[^\n]*?(\d+) lines, (\d+) bytes, sha256 `([0-9a-f]{64})`/);
const mHead = form.match(/\*\*The head file the change makes from that base:\*\* (\d+) lines, (\d+) bytes, sha256 `([0-9a-f]{64})`/);
check('form figures parsed', !!(mFence && mBase && mHead), 'fence=' + (mFence && mFence.slice(1).join('/')) + ' base=' + (mBase && mBase.slice(1).join('/')) + ' head=' + (mHead && mHead.slice(1).join('/')));

// Fence from the filed ruling.
const rbuf = readFileSync(RULING);
const rlines = splitLines(rbuf);
const isFenceMark = (b) => b.toString('latin1').replace(/\n$/, '') === '````';
const f1 = rlines.findIndex(isFenceMark);
let f2 = -1; for (let i = f1 + 1; i < rlines.length; i++) if (isFenceMark(rlines[i])) { f2 = i; break; }
check('two fence marks found', f1 >= 0 && f2 > f1, 'marks at ruling line ' + (f1 + 1) + ' and ' + (f2 + 1));
const fenceLines = rlines.slice(f1 + 1, f2);
const fence = Buffer.concat(fenceLines);
const ff = figs(fence);
console.log('fence computed: lines=' + ff.lines + ' bytes=' + ff.bytes + ' sha256=' + ff.sha + ' CR=' + ff.cr);
check('fence vs form', mFence && ff.lines === +mFence[1] && ff.bytes === +mFence[2] && ff.sha === mFence[3] && ff.cr === 0,
  'computed ' + [ff.lines, ff.bytes, ff.sha, 'CR' + ff.cr].join('/') + ' form ' + (mFence && mFence.slice(1).join('/')));
check('fence first line begins 105. **', fenceLines.length > 0 && fenceLines[0].toString('utf8').startsWith('105. **'), JSON.stringify(fenceLines[0].toString('utf8').slice(0, 10)));

// Base and head files.
const baseBuf = git(['show', BASE + ':KNOWN-LIMITATIONS.md']);
const headBuf = git(['show', HEAD + ':KNOWN-LIMITATIONS.md']);
const wtBuf = readFileSync(PIECE + '/KNOWN-LIMITATIONS.md');
const fb = figs(baseBuf), fh = figs(headBuf);
console.log('base computed: lines=' + fb.lines + ' bytes=' + fb.bytes + ' sha256=' + fb.sha + ' CR=' + fb.cr + ' endsNl=' + fb.endsNl);
console.log('head computed: lines=' + fh.lines + ' bytes=' + fh.bytes + ' sha256=' + fh.sha + ' CR=' + fh.cr + ' endsNl=' + fh.endsNl);
check('base vs form', mBase && fb.lines === +mBase[1] && fb.bytes === +mBase[2] && fb.sha === mBase[3] && fb.endsNl,
  'computed ' + [fb.lines, fb.bytes, fb.sha].join('/') + ' form ' + (mBase && mBase.slice(1).join('/')));
check('head vs form', mHead && fh.lines === +mHead[1] && fh.bytes === +mHead[2] && fh.sha === mHead[3],
  'computed ' + [fh.lines, fh.bytes, fh.sha].join('/') + ' form ' + (mHead && mHead.slice(1).join('/')));
check('checkout file equals HEAD blob', Buffer.compare(wtBuf, headBuf) === 0, 'worktree bytes=' + wtBuf.length + ' sha256=' + sha(wtBuf));

// Splice.
const bl = splitLines(baseBuf);
const expected = Buffer.concat([...bl.slice(0, 265), fence, ...bl.slice(265)]);
check('head == base[1..265] + fence + base[266..]', Buffer.compare(expected, headBuf) === 0, 'expected sha256=' + sha(expected) + ' head sha256=' + fh.sha);
console.log('base line 262 starts: ' + JSON.stringify(bl[261].toString('utf8').slice(0, 8)));
console.log('base line 265 starts: ' + JSON.stringify(bl[264].toString('utf8').trimStart().slice(0, 4)));
console.log('base line 266: ' + JSON.stringify(bl[265].toString('utf8')));
console.log('base line 267: ' + JSON.stringify(bl[266].toString('utf8').replace(/\n$/, '')));

// numstat and commit count.
const ns = git(['diff', '--numstat', BASE + '...' + HEAD]).toString('utf8');
check('numstat KNOWN-LIMITATIONS.md alone 4/0', ns === '4\t0\tKNOWN-LIMITATIONS.md\n', JSON.stringify(ns));
const lg = git(['log', '--format=%H %P', BASE + '..' + HEAD]).toString('utf8').trim().split('\n');
check('one commit, one parent BASE', lg.length === 1 && lg[0] === HEAD + ' ' + BASE, JSON.stringify(lg));

// 105. ** once.
const hl = splitLines(headBuf).map((b) => b.toString('utf8'));
const n105 = hl.filter((l) => l.startsWith('105. **')).length;
check('one line begins 105. ** in head', n105 === 1, 'count=' + n105);

// Commit message: sign-off present (not printed), subject names ADV-2026-12-19-23.
const msg = git(['log', '-1', '--format=%B', HEAD]).toString('utf8');
const subj = msg.split('\n')[0];
const so = msg.split('\n').filter((l) => /^Signed-off-by: /.test(l)).length;
check('commit signed off', so >= 1, 'sign-off lines=' + so);
check('subject names ADV-2026-12-19-23', subj.includes('ADV-2026-12-19-23'), 'subject length=' + subj.length);

console.log(fails === 0 ? 'ALL-OK' : 'FAILS=' + fails);
process.exit(fails === 0 ? 0 : 1);
```

The run, once, whole, in the foreground:
```
timeout 120 node D:/wt-data/kl105-v02-gate-1219/r/r-01-bytes.mjs 2>&1 | head -c 2000000 > D:/wt-data/kl105-v02-gate-1219/r/r-02-bytes-output.txt; echo "rc=${PIPESTATUS[0]}"; cat D:/wt-data/kl105-v02-gate-1219/r/r-02-bytes-output.txt
```
Its output, whole and verbatim (also saved as D:/wt-data/kl105-v02-gate-1219/r/r-02-bytes-output.txt):
```
rc=0
PASS form figures parsed :: fence=4/5042/f6b246c0fa5f1db99f7dfff8c3e507efd97a6401ec7a521ac87aadee001fba8b base=660/317112/6440da4ad784160450506afb6a1cc442dc3a06a1a665856c26210c1b699f3f50 head=664/322154/4e09056e4520dcbfd3d93094d558351609bcc7fbfad151b0803acc180639ba78
PASS two fence marks found :: marks at ruling line 21 and 26
fence computed: lines=4 bytes=5042 sha256=f6b246c0fa5f1db99f7dfff8c3e507efd97a6401ec7a521ac87aadee001fba8b CR=0
PASS fence vs form :: computed 4/5042/f6b246c0fa5f1db99f7dfff8c3e507efd97a6401ec7a521ac87aadee001fba8b/CR0 form 4/5042/f6b246c0fa5f1db99f7dfff8c3e507efd97a6401ec7a521ac87aadee001fba8b
PASS fence first line begins 105. ** :: "105. **A f"
base computed: lines=660 bytes=317112 sha256=6440da4ad784160450506afb6a1cc442dc3a06a1a665856c26210c1b699f3f50 CR=0 endsNl=true
head computed: lines=664 bytes=322154 sha256=4e09056e4520dcbfd3d93094d558351609bcc7fbfad151b0803acc180639ba78 CR=0 endsNl=true
PASS base vs form :: computed 660/317112/6440da4ad784160450506afb6a1cc442dc3a06a1a665856c26210c1b699f3f50 form 660/317112/6440da4ad784160450506afb6a1cc442dc3a06a1a665856c26210c1b699f3f50
PASS head vs form :: computed 664/322154/4e09056e4520dcbfd3d93094d558351609bcc7fbfad151b0803acc180639ba78 form 664/322154/4e09056e4520dcbfd3d93094d558351609bcc7fbfad151b0803acc180639ba78
PASS checkout file equals HEAD blob :: worktree bytes=322154 sha256=4e09056e4520dcbfd3d93094d558351609bcc7fbfad151b0803acc180639ba78
PASS head == base[1..265] + fence + base[266..] :: expected sha256=4e09056e4520dcbfd3d93094d558351609bcc7fbfad151b0803acc180639ba78 head sha256=4e09056e4520dcbfd3d93094d558351609bcc7fbfad151b0803acc180639ba78
base line 262 starts: "104. **A"
base line 265 starts: "<!--"
base line 266: "\n"
base line 267: "## In v0.2.0, since v0.1.0"
PASS numstat KNOWN-LIMITATIONS.md alone 4/0 :: "4\t0\tKNOWN-LIMITATIONS.md\n"
PASS one commit, one parent BASE :: ["f1f035b14fe7373e5f6fcfb4adecfdb819b65272 23730b73d63f448380cf5ee03deb9edd7febb505"]
PASS one line begins 105. ** in head :: count=1
PASS commit signed off :: sign-off lines=1
PASS subject names ADV-2026-12-19-23 :: subject length=141
ALL-OK
```
The own byte check is OK, and its exit code is 0.

## Check 2: each clause of the item

I read the item at HEAD as the four fenced lines, which check 1 proves are byte-equal to the inserted lines. Every clause has a source and a result below.

The reports are named here by short names:
- **R-v02** is state/consults/2026-12-19-nan-row-group-statistics-probe-release-v0-2-tester-report.md.
- **R-main** is state/consults/2026-12-19-nan-row-group-statistics-probe-tester-report.md. I used its probe source, sha256 90aaccb3…, which R-v02's section p-02-copies.txt shows is the same file run on the branch.
- **R-wd** is state/consults/2026-12-18-wide-decimal-run-at-release-v0-2-and-main-tester-report.md.
- **R-v010p** is state/consults/2026-12-19-nan-row-group-statistics-probe-v0-1-0-tag-polygons-tester-report.md.
- **R-opt** is state/consults/2026-12-19-nan-disabled-optimizers-deciding-probe-tester-report.md.

All code is read at BASE.

**Line 1 (the headline): 3 clauses, 3 hold**
- 1.1. A filter on a NaN-holding float column can return the wrong rows. Source: R-v02, the S2 table. Under `f > 0`, id 4 (NaN) is delivered, and the IEEE set is [3, 5]. **Holds.**
- 1.2. It does so with no message. Sources: R-v02's tables section (every filter ended `Ok (None)`, and every filter was admitted); a `git grep -w NaN` over engine/src, kernel/src, protocol and frontends/shell/src, which finds no message on the filter or result path. **Holds.**
- 1.3. The same filter can keep the NaN rows of one part of a file and leave out another's. Source: R-v02's closing paragraph on the compare (id 4 kept, id 2 left out). **Holds.**

**Line 2 (the paragraph): 25 clauses, 25 hold**
- 2.1. A 64-bit or 32-bit float column can hold NaN. Source: R-main's probe (`write_file`, the S2 and S3 values), and R-v02's file statistics (DOUBLE and FLOAT). **Holds.**
- 2.2. NaN is a value that is not a number. This is the definition. **Holds.**
- 2.3. For a 64-bit column, the Feature tab and the Table show it as `NaN`. **Holds.** Sources:
  - frontends/shell/src/attributes/values.ts, `readCell`: a float vector becomes kind "float64".
  - The same file, `displayValue`'s float64 arm: String(NaN) is "NaN".
  - FeatureTab.tsx and TableTab.tsx call `displayValue`.
  - R-wd, "X at W2": the engine delivered the NaN bits 0x7ff8000000000000 on the projected path at release/v0.2 7f366ca6.
- 2.4. A filter that compares such a column with a number is accepted. Sources: R-v02 (all five filters admitted on Float64 and Float32), and engine/src/predicate.rs, `duckdb_type_name`, which maps Float64 to DOUBLE and Float32 to REAL. **Holds.**
- 2.5. What the filter does with a NaN row is not the same everywhere. Source: R-v02, S2. **Holds.**
- 2.6. A Parquet file stores its rows in groups. Source: R-v02, the `row_groups=` lines. **Holds.**
- 2.7. A file can keep the smallest and largest value for each group and column. Source: R-v02, "statistics present: min=… max=…". **Holds.**
- 2.8. The files written for the check keep them. Source: the same lines. **Holds.**
- 2.9. In them, those two values left NaN out. Source: R-v02. Every min and max is is_nan=false, and S2's group 1 has min 1, max 3 although id 4 is NaN. **Holds.**
- 2.10. In a run of the engine built from release/v0.2, in a two-group file, `f > 0` and `f >= 0` left out the NaN row of the group whose largest stored value is below 0, and kept the one of the group whose largest stored value is above 0. Source: R-v02, S2. Group 0 has max -2, and id 2 was left out; group 1 has max 3, and id 4 was kept. **Holds.**
- 2.11. In a one-group file whose largest stored value is below 0, they left the NaN row out. Source: R-v02, S1 (max -1; both filters delivered []). **Holds.**
- 2.12. `f > 1e200` kept no NaN row in any file. Source: R-v02; S1, S2 and S3 all delivered []. **Holds.**
- 2.13. `NOT (f > 0)` kept the NaN row in the one-group file. Source: R-v02, S1, which delivered [1, 2, 3]. **Holds.**
- 2.14. It left out both NaN rows in the two-group file. Source: R-v02, S2, which delivered [1]. **Holds.**
- 2.15. `f <> 1` kept every NaN row. Source: R-v02; S1 delivered [1, 2, 3] and S2 delivered [1, 2, 4, 5]. **Holds.**
- 2.16. The 32-bit file gave the same rows as the 64-bit file. Source: R-v02, which says S3's rows are identical to S2's. **Holds.**
- 2.17. In an earlier run built from release/v0.2, on a one-group file whose largest value is above 0, `f > 0` kept the NaN row. **Holds.** Sources:
  - R-wd, "X at W2": ids {1, 2, 3} were delivered, and id 2 is NaN; the values are 1, NaN, 3, -2 and null, so the largest is 3.
  - R-wd, step 1: W2 is at 7f366ca6.
  - `git merge-base --is-ancestor 7f366ca6 BASE` gave rc 0, and `git branch -a --contains` lists origin/release/v0.2.
  - "One group" rests on R-wd's probe writer: one `w.write` of a 5-row batch with default WriterProperties. No printed row-group line states it (see note N2).
- 2.18. A result can hold NaN rows that the usual rule leaves out. Source: R-v02, S2, `f > 0`, where id 4 is kept against IEEE. **Holds.**
- 2.19. A result can lack NaN rows that the same filter keeps elsewhere in the same file. Source: R-v02, S2 (id 2 against id 4). **Holds.**
- 2.20. Nothing says so. This is the same source as 1.2. **Holds.**
- 2.21. Each filter gave the same rows with an area that held every row and with a row limit above the row count. Source: R-main's "Opens and filters" section (the bbox holds every point; the limit of 10 is more than the file holds), and R-v02's tables, which match for plain, bbox and limit. **Holds.**
- 2.22. These runs did not isolate the cause. Source: R-v02, whose "My reading" section is labelled reading, not measurement. **Holds.**
- 2.23. Not run in them: `<`, `<=`, `=`, a range, a list, two columns, infinities, a partial area, other writers. **Holds**, read as being about a NaN-holding column (see note N3). Sources:
  - R-main's `filters()` lists only >, >=, > 1e200, NOT, <>.
  - The bbox holds all points.
  - All the files come from the arrow-rs ArrowWriter.
  - R-wd's filter on x is `f > 0` only, and x holds no infinity.
- 2.24. Other writers may store those two values differently. This is a hedge, stated as a possibility. **Holds.**
- 2.25. The app was not run on such a file. Sources: R-v02, R-main, R-wd and R-v010p, each an engine test run with no app. **Holds.**

**Line 3 (found): 8 clauses, 8 hold**
- 3.1. Found on 2026-12-18 and 2026-12-19. Source: the report dates of R-wd, R-main and R-v02. **Holds.**
- 3.2. Found by runs of the engine built from source. Source: the reports' cargo test builds. **Holds.**
- 3.3. True of v0.1.0's engine too, for a 64-bit column. Source: R-v010p, S1 and S2. **Holds.**
- 3.4. Built from source at the v0.1.0 tag. Source: R-v010p, step 1 (HEAD b391e436). **Holds.**
- 3.5. Run on the same three files, written with polygons in place of the points. Source: R-v010p's p-03 diff (the geometry, bbox and metadata change, not the values) and its statistics, identical to main's. **Holds.**
- 3.6. It gave the same rows in the two 64-bit files. Source: R-v010p's "Same as main" section (all 30 lines of S1 and S2 identical), with R-v02's `differ 0` against main. **Holds.**
- 3.7. It refused every filter on the 32-bit column. Source: R-v010p, the S3 table. **Holds.**
- 3.8. No installed v0.1.0 or v0.2.0 was run. Sources: every report builds from source, and R-wd's first line says no released binary was run. **Holds.**

**Line 4 (the comment): 26 clauses, 26 hold**
- 4.1. The advisor's wording under the 2026-11-13 delegation, not the human's. Source: ADV-23, line 1. **Holds.**
- 4.2. Ruled in ADV-2026-12-19-23. Source: ADV-23, item 1. **Holds.**
- 4.3. Made from the words ADV-2026-12-19-13 ruled for main. Sources: ADV-23 item 1, and ADV-13's file exists under state/directives on main. **Holds.**
- 4.4. Ruled under the human's approval of ADV-2026-12-19-11. Source: the approval file on main. **Holds.**
- 4.5. Each report is on main and not in this branch's tree. Source: `git ls-tree` gave main=1 and head=0 for all five. **Holds.**
- 4.6. R-v02 is the probe's run at release/v0.2 23730b73. Source: R-v02, step 1. **Holds.**
- 4.7. S1 to S3 were written by the arrow-rs writer at its default statistics settings. Source: R-main's `write_file` (it sets only the row-group size and the metadata) and "Statistics settings are the writer's defaults". **Holds.**
- 4.8. The files were opened through `Dataset::open`. Source: R-main's `run_file`. **Holds.**
- 4.9. Each filter was admitted through `AdmittedPredicate::admit`. Source: the same function. **Holds.**
- 4.10. Each was streamed through `Dataset::stream_with_cancel`. Source: R-main's `drain`. **Holds.**
- 4.11. With `ViewportQuery::all`, with `ViewportQuery::viewport`, and with a limit of 10. Source: R-main's variants (`with_limit(10)`). **Holds.**
- 4.12. No app. Source: R-v02. **Holds.**
- 4.13. Compared with the log of main's run at c9f2e354, it ends `differ 0`. Source: R-v02, the p-07-compare section, and the custodian's note. **Holds.**
- 4.14. The earlier run: file x, column f, filter `f > 0`, in R-wd, read at release/v0.2 7f366ca6. Source: R-wd, "X at W2", and its step 1. **Holds.**
- 4.15. The run at the v0.1.0 tag b391e436 on polygon files is R-v010p. Source: R-v010p, its header and step 1. **Holds.**
- 4.16. Its S1 and S2 gave the rows of the run on main. Source: R-v010p's "Same as main". **Holds.**
- 4.17. Its S3 had each filter refused at admission because the column is Float32. Source: R-v010p's S3 refusal text. **Holds.**
- 4.18. `Dataset::build_sql` in engine/src/stream.rs puts the admitted filter's sql_text, in parentheses, into the WHERE clause. Source: `build_sql`'s `filter_clause` (`format!("({})", f.sql_text())`), used by `open_where` and by the no-bbox branch. **Holds.**
- 4.19. This holds for `stream_with_cancel`, `stream_projected_with_cancel` and `stream_for_publish` alike, each through `stream_inner`. Source: each of the three calls `self.stream_inner(`, and `stream_inner` calls `self.build_sql(`. **Holds.**
- 4.20. So DuckDB decides which rows pass. Source: the statement goes to DuckDB, and I read no Rust-side row filter on that path. **Holds.**
- 4.21. `displayValue`'s float64 arm in values.ts shows String(value.number). Source: values.ts `displayValue`. **Holds for NaN**, with one exception (see note N1).
- 4.22. FeatureTab.tsx and TableTab.tsx show a value through `displayValue`. Source: FeatureTab.tsx (the dd element) and TableTab.tsx (two call sites). **Holds.**
- 4.23. A later run on main, R-opt, looked for the cause. Source: R-opt's header, which tested disabled_optimizers filter_pushdown and statistics_propagation each alone and both. **Holds.**
- 4.24. The containment is a piece on main (the PLAN node named). Source: main's governance/PLAN.yaml, node `nan-rows-returned-by-a-greater-than-filter-on-a-float-column`: status proposed, gate a full form under governance/forms/engine. **Holds** as "placed on main", which does not claim it is merged.
- 4.25. Neither is in this branch. Sources: the R-opt ls-tree at HEAD gives 0; `git grep -e disabled_optimizers -e statistics_propagation` over engine, kernel, protocol and frontends at HEAD gives rc 1 (no match); the node id is absent from HEAD's PLAN.yaml (rc 1). **Holds.**
- 4.26. Not covered beyond the item's own list: 16-bit floats, every-NaN-out, how a 32-bit NaN shows, the map, the Filtered scope and export, the window. Source: a statement of scope that matches what the reports ran. **Holds.**

**Summary.** 62 clauses hold, 0 are untrue, and 0 cannot be settled. By line: 1 is 3 of 3, 2 is 25 of 25, 3 is 8 of 8, 4 is 26 of 26. No clause holds only on main. Every code clause was read at BASE, and every run clause rests on a release/v0.2 run: 23730b73, or 7f366ca6, which is an ancestor of BASE. Main's runs (R-main, R-opt) are cited for method and design only, or are explicitly placed off the branch (4.23 to 4.25).

## Check 3: the form's other lines

From the first command and my script above:
- **Only one file is changed.** numstat gives `KNOWN-LIMITATIONS.md` alone, 4 added and 0 removed. Exit code 0; script line PASS.
- **No other line is changed.** HEAD's file equals BASE's lines 1 to 265, then the fence, then BASE's lines from 266, byte for byte. Script line PASS.
- **Nothing from main is merged.** BASE..HEAD shows one commit with one parent, BASE. The git log exit code is 0; script line PASS.
- **The commit is signed off.** The script counted 1 sign-off line; I did not quote it.
- **The subject names ADV-2026-12-19-23.** Shown in the stat output above; script line PASS.

## Check 4: posture

Posture (a): it changes nothing in what docs/09 covers; the diff is four lines of KNOWN-LIMITATIONS.md.
Posture (b): it changes nothing in how the data plane admits a consumer (ADR-019, ADR-020); it touches no protocol/, kernel/ or engine/ path.
Posture (c): it changes nothing in what the page may call; it touches no command and no file under capabilities/.
Posture (d): the change reaches no integration binary, because KNOWN-LIMITATIONS.md is not built into any of them.

## Findings

- **Correctness:** none.
- **Evidence:** none.
- **Architecture:** none.
- **Documentation:** none that blocks or that must be fixed. The notes below are observations for the advisor's information. None is a byte difference, an untrue clause or a clause I cannot settle, so none triggers the form's rule that such a finding goes to the advisor before any change. I propose no words.
  - **N1 (clause 4.21).** The float64 arm of values.ts `displayValue` is `Object.is(value.number, -0) ? "-0" : String(value.number)`, so for negative zero it shows "-0", not String(-0). The clause is exact for NaN, which is the item's subject. Not blocking; no change required.
  - **N2 (clause 2.17).** File x being one row group is my inference from R-wd's probe writer (one 5-row write, default properties). No printed row-group line confirms it. Not blocking.
  - **N3 (clause 2.23).** R-wd ran `=` filters on the decimal column d, which DuckDB reports as Float64 at precisions 39 to 76. That column holds no NaN, so "not run: `=`" holds when read as being about a NaN-holding column, which is the paragraph's subject. Not blocking.
  - **N4 (clauses 1.2 and 2.20 against the comment's last sentence).** The comment lists "whether anything in the window says so" as not covered by the runs. I settled those two clauses by code reading instead (no NaN message on the filter or result path at BASE). Not blocking.

**Disclosures about my own commands:**
- One command started with `cd /d/wt/read-main-38f05f84 2>/dev/null` before a `wc` that used full paths. That breaks the brief's no-cd limit. It changed nothing and read only the allowed records checkout.
- One `git grep` used the literal word BASE as a revision and failed (`fatal: unable to resolve revision: BASE`). I re-ran it with the hash. It was a read, not a check.
- One `grep -i` with several patterns on R-main ended with rc 134 and printed nothing. I read the same file with the Read tool instead. It was a read, not a check.

## Files read

Records checkout D:/wt/read-main-38f05f84:
- governance/forms/root/V0-2-KNOWN-LIMITATIONS-ITEM-105-NAN-PREREGISTRATION.md, whole.
- The ADV-2026-12-19-23 ruling under state/directives, whole.
- The approval of ADV-2026-12-19-11 under state/directives, whole.
- The ADV-2026-12-19-11 draft under state/consults, lines 1 to 19 (whole).
- R-v02, whole.
- R-main, lines 1 to 459 of 621.
- R-v010p, whole.
- R-wd, in part: lines 1 to 30, 100 to 115, 190 to 210, 660 to 672, 830 to 850 and 905 to 925, plus grep hits.
- R-opt, lines 1 to 12.
- governance/PLAN.yaml, the node `nan-rows-returned-by-a-greater-than-filter-on-a-float-column` (15 lines).
- ls-tree of state/directives (names only).

Piece checkout D:/wt/kl105-v02:
- KNOWN-LIMITATIONS.md at BASE and at HEAD (by my script), plus the checkout file.
- engine/src/stream.rs at BASE, lines 915 to 965, 1008 to 1030, 1150 to 1200, 1420 to 1470 and 1700 to 1730, plus grep hits.
- frontends/shell/src/attributes/values.ts at BASE, lines 30 to 60 and 105 to 140.
- Grep hits only in frontends/shell/src/feature/FeatureTab.tsx, frontends/shell/src/table/TableTab.tsx and engine/src/predicate.rs.
- A `git grep -w NaN` over engine/src, kernel/src, protocol and frontends/shell/src.
- The commit message by the script, with the sign-off counted, not printed.

My folder D:/wt-data/kl105-v02-gate-1219/r holds r-01-bytes.mjs and r-02-bytes-output.txt. I read nothing from the worker's folder D:/wt-data/kl105-v02-1219/w.

REPORT PATH: state/consults/gates/2026-12-19-known-limitations-item-105-nan-on-release-v0-2-build-reviewer.md

No call was refused.
