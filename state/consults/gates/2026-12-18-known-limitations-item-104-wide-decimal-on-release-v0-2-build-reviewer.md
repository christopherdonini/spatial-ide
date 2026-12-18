VERDICT: PASS WITH NOTES — cut/known-limitations-item-104-wide-decimal-on-release-v0-2 @ 3cee32fc439cf6556a523cf1b2b7e692b509ba85: the six lines are the filed fence of ADV-2026-12-18-49 at the form's place, and every clause of item 104 holds on the release branch; own byte check OK; clauses 45, hold 45, untrue 0, cannot settle 0; by line <L1: 4 of 4, L2: 21 of 21, L3: 5 of 5, L4: 15 of 15>; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) reaches none

Gate range BASE...HEAD, where BASE = 728a6fbe47d19fb21bea694fc8aff7cdf1886c32 and HEAD = 3cee32fc439cf6556a523cf1b2b7e692b509ba85. All four checks were made in full, inside the budget.

## Check 1: the bytes, by my own script

My gate folder was empty before I started. `ls -A D:/wt-data/kl104-gate-1218/r` printed nothing, rc=0.

The script is D:/wt-data/kl104-gate-1218/r/r-01-bytecheck.mjs (7522 bytes, sha256 9ff484ad1cd279712826d5ffab010a5fa884f4cf3a35f265dfb05edffbb4e624). It takes no expected figure from the brief or the worker. It parses the form's three figure lines and the ruling's item 2 and item 3 sentences, then compares them with figures it computes itself. The whole script follows:

```js
// Reviewer's own byte check, gate 1 of known-limitations-item-104-wide-decimal-on-release-v0-2.
// Expected figures are parsed from the filed form and ruling, never typed here.
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';

const REC = 'D:/wt/read-main-434e7eca';
const PIECE = 'D:/wt/kl104-v02';
const BASE = '728a6fbe47d19fb21bea694fc8aff7cdf1886c32';
const HEAD = '3cee32fc439cf6556a523cf1b2b7e692b509ba85';
const RULING = REC + '/state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-49-the-humans-approval-of-adv-2026-12-18-44-placed-item-104-on-release-v0-2-and-main-two-docs-pieces.md';
const FORM = REC + '/governance/forms/root/V0-2-KNOWN-LIMITATIONS-ITEM-104-WIDE-DECIMAL-PREREGISTRATION.md';

let fails = 0;
function check(name, ok, detail) {
  if (!ok) fails++;
  console.log((ok ? 'PASS ' : 'FAIL ') + name + ' :: ' + detail);
}
function git(args) {
  return execFileSync('git', ['-C', PIECE, ...args], { maxBuffer: 64 * 1024 * 1024, timeout: 60000 });
}
function sha(b) { return createHash('sha256').update(b).digest('hex'); }
function lines(buf) {
  // split keeping the newline on each line
  const out = [];
  let start = 0;
  for (let i = 0; i < buf.length; i++) {
    if (buf[i] === 0x0a) { out.push(buf.subarray(start, i + 1)); start = i + 1; }
  }
  if (start < buf.length) out.push(buf.subarray(start));
  return out;
}
function crs(buf) { let n = 0; for (const c of buf) if (c === 0x0d) n++; return n; }
function figs(buf) {
  return { lines: lines(buf).length, bytes: buf.length, sha: sha(buf), cr: crs(buf), endsNl: buf.length > 0 && buf[buf.length - 1] === 0x0a };
}

// The fence.
const rulingBuf = readFileSync(RULING);
const rl = lines(rulingBuf);
const strip = (l) => l.toString('utf8').replace(/\n$/, '');
const open = rl.findIndex((l) => strip(l) === '````text');
let close = -1;
for (let i = open + 1; i < rl.length; i++) if (strip(rl[i]) === '````') { close = i; break; }
console.log('fence open at ruling line ' + (open + 1) + ', close at line ' + (close + 1));
const fence = Buffer.concat(rl.slice(open + 1, close));
const ff = figs(fence);
console.log('fence computed: lines=' + ff.lines + ' bytes=' + ff.bytes + ' sha256=' + ff.sha + ' cr=' + ff.cr + ' endsNl=' + ff.endsNl);

// Expected figures from the form.
const formText = readFileSync(FORM, 'utf8');
const fl = formText.split('\n');
function parseFig(prefix) {
  const l = fl.find((x) => x.startsWith(prefix));
  const m = l && l.match(/(\d+) lines, (\d+) bytes, sha256 `([0-9a-f]{64})`/);
  return m ? { lines: +m[1], bytes: +m[2], sha: m[3] } : null;
}
const formFence = parseFig('- **The fence of ADV-2026-12-18-49 item 2:**');
const formBase = parseFig('- **The base file:**');
const formHead = parseFig('- **The head file the change makes from that base:**');
console.log('form states fence ' + JSON.stringify(formFence));
console.log('form states base ' + JSON.stringify(formBase));
console.log('form states head ' + JSON.stringify(formHead));
const formSaysOneNewline = fl.some((x) => x.startsWith('- **The fence of') && x.includes('each line ending in one newline'));
const formSaysBaseEndsNl = fl.some((x) => x.startsWith('- **The base file:**') && x.includes('ending with a newline'));

// Expected figures from the ruling, too.
const rText = rulingBuf.toString('utf8');
const rf = rText.match(/The fence is (\d+) lines, (\d+) bytes, sha256 ([0-9a-f]{64})/);
const rb = rText.match(/at 728a6fbe is (\d+) lines, (\d+) bytes, sha256 ([0-9a-f]{64})/);
const rh = rText.match(/With the six lines it is (\d+) lines, (\d+) bytes, sha256 ([0-9a-f]{64})/);
console.log('ruling states fence ' + (rf ? rf.slice(1).join(' ') : 'NOT FOUND') + '; base ' + (rb ? rb.slice(1).join(' ') : 'NOT FOUND') + '; head ' + (rh ? rh.slice(1).join(' ') : 'NOT FOUND'));

check('fence lines = form', formFence && ff.lines === formFence.lines, ff.lines + ' vs ' + (formFence && formFence.lines));
check('fence bytes = form', formFence && ff.bytes === formFence.bytes, ff.bytes + ' vs ' + (formFence && formFence.bytes));
check('fence sha256 = form', formFence && ff.sha === formFence.sha, ff.sha + ' vs ' + (formFence && formFence.sha));
check('fence carriage returns = 0 and every line ends in one newline (form)', formSaysOneNewline && ff.cr === 0 && ff.endsNl && lines(fence).every((l) => l[l.length - 1] === 0x0a), 'cr=' + ff.cr + ' endsNl=' + ff.endsNl);
check('fence first line empty', lines(fence)[0].length === 1, 'first line bytes=' + lines(fence)[0].length);
check('fence second line starts at column 0', lines(fence)[1][0] !== 0x20, 'first byte=' + lines(fence)[1][0]);
check('fence figures = ruling item 2', rf && ff.lines === +rf[1] && ff.bytes === +rf[2] && ff.sha === rf[3], rf ? rf.slice(1).join(' ') : 'none');

// Base and head files.
const base = git(['show', BASE + ':KNOWN-LIMITATIONS.md']);
const head = git(['show', HEAD + ':KNOWN-LIMITATIONS.md']);
const bf = figs(base), hf = figs(head);
console.log('base computed: lines=' + bf.lines + ' bytes=' + bf.bytes + ' sha256=' + bf.sha + ' cr=' + bf.cr + ' endsNl=' + bf.endsNl);
console.log('head computed: lines=' + hf.lines + ' bytes=' + hf.bytes + ' sha256=' + hf.sha + ' cr=' + hf.cr + ' endsNl=' + hf.endsNl);
check('base lines/bytes/sha256 = form', formBase && bf.lines === formBase.lines && bf.bytes === formBase.bytes && bf.sha === formBase.sha, bf.lines + '/' + bf.bytes + '/' + bf.sha);
check('base ends with a newline (form)', formSaysBaseEndsNl && bf.endsNl, 'endsNl=' + bf.endsNl);
check('base figures = ruling item 3', rb && bf.lines === +rb[1] && bf.bytes === +rb[2] && bf.sha === rb[3], rb ? rb.slice(1).join(' ') : 'none');
check('head lines/bytes/sha256 = form', formHead && hf.lines === formHead.lines && hf.bytes === formHead.bytes && hf.sha === formHead.sha, hf.lines + '/' + hf.bytes + '/' + hf.sha);
check('head figures = ruling item 3', rh && hf.lines === +rh[1] && hf.bytes === +rh[2] && hf.sha === rh[3], rh ? rh.slice(1).join(' ') : 'none');

// Head = base 1..259 + fence + base 260..end.
const bl = lines(base);
const expected = Buffer.concat([...bl.slice(0, 259), fence, ...bl.slice(259)]);
check('head = base lines 1-259 + fence + base lines 260-end, byte for byte', Buffer.compare(expected, head) === 0, 'expected bytes=' + expected.length + ' head bytes=' + head.length);
console.log('base line 259 starts: ' + JSON.stringify(bl[258].toString('utf8').slice(0, 40)));
console.log('base line 260: ' + JSON.stringify(bl[259].toString('utf8')));
console.log('base line 261: ' + JSON.stringify(bl[260].toString('utf8')));

// numstat and commit count.
const ns = git(['diff', '--numstat', BASE + '...' + HEAD]).toString('utf8');
console.log('numstat: ' + JSON.stringify(ns));
check('numstat is KNOWN-LIMITATIONS.md alone, 6 added 0 removed', ns === '6\t0\tKNOWN-LIMITATIONS.md\n', JSON.stringify(ns));
const rv = git(['rev-list', BASE + '..' + HEAD]).toString('utf8').split('\n').filter(Boolean);
check('one commit in BASE..HEAD, and it is HEAD', rv.length === 1 && rv[0] === HEAD, 'count=' + rv.length + ' ' + rv.join(','));

// One line beginning "104. **".
const hl = lines(head).map((l) => l.toString('utf8'));
const n104 = hl.filter((l) => l.startsWith('104. **')).length;
const idx104 = hl.findIndex((l) => l.startsWith('104. **'));
check('exactly one line beginning "104. **" in head', n104 === 1, 'count=' + n104 + ' at line ' + (idx104 + 1));

console.log(fails === 0 ? 'ALL CHECKS PASS' : 'FAILS: ' + fails);
process.exit(fails === 0 ? 0 : 1);
```

**The run.** I ran it once, whole, in the foreground:
`timeout 120 node D:/wt-data/kl104-gate-1218/r/r-01-bytecheck.mjs 2>&1 | head -c 2000000 > D:/wt-data/kl104-gate-1218/r/r-02-bytecheck-output.txt; echo "rc=${PIPESTATUS[0]}"; cat …r-02-bytecheck-output.txt`

It exited with rc=0. The output file is r-02-bytecheck-output.txt (2661 bytes, sha256 7e6e29d6cf2893b92535517d8a78cd6689c9dff7eaa9cf330e977ee38a5851ad). The whole output follows:

```
fence open at ruling line 11, close at line 18
fence computed: lines=6 bytes=3469 sha256=2f7916c84fac505a11c68950f9d7d9cc5cb58aba66ad234baadcc8ffae87f846 cr=0 endsNl=true
form states fence {"lines":6,"bytes":3469,"sha":"2f7916c84fac505a11c68950f9d7d9cc5cb58aba66ad234baadcc8ffae87f846"}
form states base {"lines":654,"bytes":313643,"sha":"f8a3c96c8b922929c927a65987c0d55b5ecd4fed46a1112d175738ff50bd9610"}
form states head {"lines":660,"bytes":317112,"sha":"6440da4ad784160450506afb6a1cc442dc3a06a1a665856c26210c1b699f3f50"}
ruling states fence 6 3469 2f7916c84fac505a11c68950f9d7d9cc5cb58aba66ad234baadcc8ffae87f846; base 654 313643 f8a3c96c8b922929c927a65987c0d55b5ecd4fed46a1112d175738ff50bd9610; head 660 317112 6440da4ad784160450506afb6a1cc442dc3a06a1a665856c26210c1b699f3f50
PASS fence lines = form :: 6 vs 6
PASS fence bytes = form :: 3469 vs 3469
PASS fence sha256 = form :: 2f7916c84fac505a11c68950f9d7d9cc5cb58aba66ad234baadcc8ffae87f846 vs 2f7916c84fac505a11c68950f9d7d9cc5cb58aba66ad234baadcc8ffae87f846
PASS fence carriage returns = 0 and every line ends in one newline (form) :: cr=0 endsNl=true
PASS fence first line empty :: first line bytes=1
PASS fence second line starts at column 0 :: first byte=60
PASS fence figures = ruling item 2 :: 6 3469 2f7916c84fac505a11c68950f9d7d9cc5cb58aba66ad234baadcc8ffae87f846
base computed: lines=654 bytes=313643 sha256=f8a3c96c8b922929c927a65987c0d55b5ecd4fed46a1112d175738ff50bd9610 cr=0 endsNl=true
head computed: lines=660 bytes=317112 sha256=6440da4ad784160450506afb6a1cc442dc3a06a1a665856c26210c1b699f3f50 cr=0 endsNl=true
PASS base lines/bytes/sha256 = form :: 654/313643/f8a3c96c8b922929c927a65987c0d55b5ecd4fed46a1112d175738ff50bd9610
PASS base ends with a newline (form) :: endsNl=true
PASS base figures = ruling item 3 :: 654 313643 f8a3c96c8b922929c927a65987c0d55b5ecd4fed46a1112d175738ff50bd9610
PASS head lines/bytes/sha256 = form :: 660/317112/6440da4ad784160450506afb6a1cc442dc3a06a1a665856c26210c1b699f3f50
PASS head figures = ruling item 3 :: 660 317112 6440da4ad784160450506afb6a1cc442dc3a06a1a665856c26210c1b699f3f50
PASS head = base lines 1-259 + fence + base lines 260-end, byte for byte :: expected bytes=317112 head bytes=317112
base line 259 starts: "    <!-- The advisor's wording under the"
base line 260: "\n"
base line 261: "## In v0.2.0, since v0.1.0\n"
numstat: "6\t0\tKNOWN-LIMITATIONS.md\n"
PASS numstat is KNOWN-LIMITATIONS.md alone, 6 added 0 removed :: "6\t0\tKNOWN-LIMITATIONS.md\n"
PASS one commit in BASE..HEAD, and it is HEAD :: count=1 3cee32fc439cf6556a523cf1b2b7e692b509ba85
PASS exactly one line beginning "104. **" in head :: count=1 at line 262
ALL CHECKS PASS
```

Result: own byte check OK. No byte differs, so nothing on the bytes goes to the advisor.

## Check 2: each clause of item 104

**The item's place at HEAD.** The six lines are HEAD lines 260 to 265:
- line 260 is the fence's empty line;
- line 261 is the column-0 comment;
- line 262 is `104. **`;
- line 263 is the body;
- line 264 is the italic line;
- line 265 is the comment that ends the item.

From `104.` to that comment there are four lines, L1 to L4 below. The column-0 comment on line 261 stands before `104.`, so it is outside the clause range, and I did not count it.

**The run commit and the release branch's code.** Both runs were at release/v0.2 7f366ca6c2423c1c96e935acf405cc5b39f17f74, not at BASE. I checked the code between them:
- `git -C D:/wt/kl104-v02 merge-base --is-ancestor 7f366ca6… 728a6fbe…` gave rc=0.
- `git -C D:/wt/kl104-v02 diff --stat 7f366ca6… 728a6fbe…` gave rc=0 and changes three files only: KNOWN-LIMITATIONS.md, QUICKSTART.md and README.md.

No engine, kernel or shell code changed between the run commit and BASE, so the runs' facts apply to the release branch's code at BASE.

**Sources.** R1 is `state/consults/2026-12-18-wide-decimal-run-at-release-v0-2-and-main-tester-report.md`. R2 is `state/consults/2026-12-18-wide-decimal-run-at-v0-1-0-with-polygon-files-tester-report.md`. Code is cited by file and symbol at BASE.

### L1: the bold first line (HEAD line 262)

1. "can be read as a 64-bit floating-point number". Source: R1 "Worktree runs", d39/d57/d76 `open reports column d: type Float64`; R2 "At the tip of release/v0.2". **Holds.**
2. "with no refusal and no message". Source: R1, the attribute admission, projection and filter admission are all Ok at 39/57/76. In the code, describe_dataset in kernel/src/skp.rs carries only `arrow_type` (Float64). A search of product code in engine/src, kernel/src, frontends/shell/src and frontends/shell/src-tauri/src finds no decimal-specific message. **Holds.**
3. "some of its values then read wrong". Source: R1 d39 ids 1 to 4 DIFFERENT, and d57/d76 id 2 DIFFERENT. **Holds.**
4. "two different values can read as one". Source: R1 d57 ids 1 and 2 both bits 0x4340000000000000, and d39 ids 1 and 2 both 0x46c0000000000000. **Holds.**

L1: 4 of 4 hold.

### L2: the body (HEAD line 263)

1. "A decimal column is set aside by name, as other types the app does not read are." **Holds.** The code:
   - admit_attribute_type in engine/src/attributes.rs: its final arm refuses every type outside the admitted list, every decimal type among them;
   - describe_dataset in kernel/src/skp.rs: `projectable` comes from admit_projection_column;
   - projectionSummary in frontends/shell/src/attributes/projection.ts: `notProjected`;
   - unprojectedLine in frontends/shell/src/feature/FeatureTab.tsx: names them.

   The D38 control in R1 and R2 shows this. My reading: the clause states the rule for any column the engine receives as a decimal type, and the item's next sentence states its exception. See note N1.
2. "In runs of the engine built from release/v0.2, on files written for the check, a decimal column of precision 38 was set aside". Source: R1 "=== FILE d38" (SET ASIDE, projection REFUSED, filters REFUSED); R2 "At the tip of release/v0.2", D38. **Holds.**
3. "and one of precision 39, 57 or 76 was not". Source: R1 d39/d57/d76 "attribute admission: admitted". **Holds.**
4. "the engine read it as a 64-bit floating-point number". Source: R1 "open reports column d: type Float64". In the code, probe_schema in engine/src/dataset.rs takes the type from DuckDB's Arrow export. **Holds.**
5. "admitted it for display". Source: R1 `PROJECTION ["d", "k"]` "projection admitted, emitted fields: d:Float64" through admit_projection and stream_projected_with_cancel. **Holds.**
6. "and admitted a filter on it". Source: R1 FILTER `d = …` "admission: Ok" at 39/57/76. **Holds.**
7. "Each column had a scale of 0." Source: R1 "The files", `scale=0` and `Decimal256(p, 0)` in write_file; R2 "The four new files". **Holds.**
8. "At precision 39, stored in 17 bytes". Source: R1 d39 `type_length=17`. **Holds.**
9. "every value other than an empty one read wrong". Source: R1 d39 ids 1 to 4 DIFFERENT, and id 5 null EQUAL. **Holds.**
10. "1 as 72057594037927936 and -500 as -35956739424926040064". Source: R1 d39 id 3 and id 4. **Holds.**
11. "a filter for equality with 9007199254740992, with 9007199254740993 or with -500 found no feature". Source: R1 d39 filters "ids delivered: {} (rows 0)" for all three. **Holds.**
12. "At precision 57 and 76, stored in 24 and 32 bytes". Source: R1 `type_length=24` and `type_length=32`. **Holds.**
13. "1 and -500 read right". Source: R1 d57 ids 3 and 4 EQUAL (d76 the same); R2 tip D57/D76. **Holds.**
14. "but 9007199254740993 read as 9007199254740992". Source: R1 d57 id 2. **Holds.**
15. "a filter for equality with either of those two values found both features". Source: R1 d57 `{1, 2}` for both filters; R2 tip "equality ids {1, 2}, {1, 2}, {4}" for D57 and D76. **Holds.**
16. "By the shell's code, the field names offered after @ in /filter then show such a column as `Float64`". **Holds.** The code:
    - describe_dataset in kernel/src/skp.rs: `arrow_type: f.data_type().to_string()`;
    - App in frontends/shell/src/App.tsx: `filterFields` is `admitted.describe.schema`;
    - fieldOptions in frontends/shell/src/command/fieldCompletion.ts: maps `arrow_type` to `arrowType`;
    - CommandBar in frontends/shell/src/command/CommandBar.tsx: renders `option.arrowType` when `draft.kind === "filter"`.
17. "and the Feature tab and the Table show its values as they were read". **Holds.** The code:
    - projectionFor in frontends/shell/src/attributes/projection.ts: projects every `projectable` column, and App passes it on every query;
    - attributesSection in FeatureTab.tsx and TableTab in frontends/shell/src/table/TableTab.tsx: both call displayValue;
    - displayValue's float64 arm in frontends/shell/src/attributes/values.ts: `String(value.number)`.

    See note N2 on the digits shown.
18. "The app was not run on such a file." Source: R1 says no results file and nothing operator-facing is claimed; the engine probe only. R2 says the build from source ran the probe only. **Holds.**
19. "Such a column cannot be chosen for Colour by". **Holds.** In StylePanel in frontends/shell/src/style/StylePanel.tsx, the candidates are `columns.filter((c) => admitsMatchKeyType(c.arrowType))`. admitsMatchKeyType in renderer/style-ts/src/style.ts admits only Utf8, LargeUtf8 and Utf8View, and the panel has no other Colour by mode.
20. "so a bundle exported from the app does not carry it (item 59)". **Holds.** style_attributes in frontends/shell/src-tauri/src/publish.rs returns only the style's `match_column()`, and both callers in that file use it. Item 59 at BASE is the line beginning `59. **A bundle exported from the app carries at most one attribute column, the one a Colour by style colours by.**`.
21. "Other precisions above 38, other widths and a scale other than 0 have not been run." Source: the R1 and R2 file tables hold precisions 38, 39, 57 and 76 only, widths 16, 17, 24 and 32, and scale 0. **Holds.**

L2: 21 of 21 hold.

### L3: the italic line (HEAD line 264)

1. "Found 2026-12-18 by runs of the engine built from source." Source: the R1 and R2 headers and their "Builds and runs" sections (cargo test builds). **Holds.**
2. "True of v0.1.0's engine too". Source: R2 "Readings" and "Tag against branch on the same files". **Holds.**
3. "built from source at the v0.1.0 tag". Source: R2 at b391e43622056324c56d35cc33065305140a8415. My `git -C D:/wt/kl104-v02 rev-parse 'v0.1.0^{commit}'` printed b391e43622056324c56d35cc33065305140a8415, rc=0. **Holds.**
4. "it read files with the same columns the same way, with the same types, values and filter results". Source: R2 "Tag against branch on the same files": the opens, the types reported for `d`, every delivered value and every filter id are the same, and the differences are wording only. The tag's projected stream is stream_for_publish, and its D38 refusal is AttributeUnpublishable instead of TypeNotAdmitted, but both refuse. **Holds.**
5. "No installed v0.1.0 or v0.2.0 was run." Source: R1 and R2 both say no released binary was run. **Holds.**

L3: 5 of 5 hold.

### L4: the closing comment (HEAD line 265)

1. "The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in ADV-2026-12-18-49". Source: the ruling's line 1 and its item 2. **Holds.**
2. "on the architect's draft (…its section 8, on main)". Source: `state/consults/2026-12-18-wide-decimal-above-precision-38-architect-assessment.md`, section "8. Draft of item 104". **Holds.**
3. "under the human's approval of ADV-2026-12-18-44". Source: `state/directives/2026-12-18-the-humans-message-adv-2026-12-18-44-approved-v0-2-ships-holding-the-wide-decimal-fault-and-says-so.md`. **Holds.**
4. The R1 cite: "release/v0.2 at 7f366ca6… and main at 665a7b5d…, with the same lines for these columns". Source: R1 "Worktree runs", the D sections are byte-equal. **Holds.**
5. The R2 cite: "the v0.1.0 tag's commit b391e436… and release/v0.2, on the same files". Source: R2 header and "The four new files". **Holds.**
6. "probe_schema in engine/src/dataset.rs takes each column's type from the bundled DuckDB". Source: probe_schema (query_arrow, get_schema); engine/Cargo.toml has duckdb with the `bundled` feature. **Holds.**
7. "admit_attribute_type in engine/src/attributes.rs admits Float64 and refuses a decimal type". Source: admit_attribute_type, its first arm and its final `other` arm. **Holds.**
8. "describe_dataset in kernel/src/skp.rs gives arrow_type and projectable". Source: describe_dataset, the `schema` FieldInfo. **Holds.**
9. "fieldOptions … shows arrow_type". Source: fieldOptions and the CommandBar render. **Holds.**
10. "unprojectedLine … names the columns set aside". Source: unprojectedLine, "Fields not shown in this view: …". **Holds.**
11. "admitsMatchKeyType … admits text types only". Source: admitsMatchKeyType. **Holds.**
12. "style_attributes … names the exported column". Source: style_attributes. **Holds.**
13. "Where the advisor's words differ from the draft's, the reviewer of the piece that entered them read the clauses." Source: this gate is that reading, and the clauses above include every one where section 8's draft differs. **Holds once this report is filed.**
14. "The containment that sets such a column aside goes first on main (ADV-2026-12-18-46)". Source: ADV-2026-12-18-49 item 7. One `adv-2026-12-18-46-` directive is filed in the records checkout (count 1). **Holds.**
15. "this item is rewritten there when it merges". Source: ADV-2026-12-18-49 item 7. It states a later step, and the ruling orders that step. **Holds.**

L4: 15 of 15 hold.

### Totals

Per line: L1 4 of 4, L2 21 of 21, L3 5 of 5, L4 15 of 15; in all, 45 clauses and 45 hold. ADV-2026-12-18-49 item 4 asks for the count of "the item's second, third and fourth lines". If that means the fence's lines 2 to 4 (the column-0 comment, `104.` and the body), the counted lines among them hold 4 + 21 = 25 of 25, and the comment line is not a clause line. If it means the item's own lines from `104.`, that is L2 to L4: 41 of 41.

Every clause holds on the release branch's code at BASE. No clause holds only on main.

## Check 3: the form's other lines

- **Only KNOWN-LIMITATIONS.md changed.** `git -C D:/wt/kl104-v02 diff --numstat BASE...HEAD` gave rc=0, output `6	0	KNOWN-LIMITATIONS.md`. `git -C D:/wt/kl104-v02 show --stat HEAD` gave rc=0, output `KNOWN-LIMITATIONS.md | 6 ++++++`, `1 file changed, 6 insertions(+)`. I ran the stat through a filter that removes the sign-off line, and the author line is not reproduced here.
- **No other line of the file changed.** The script's byte-for-byte reconstruction (check 1) proves it. The diff shows one hunk, `@@ -258,6 +258,12 @@`, with six `+` lines and no `-` line.
- **Nothing from main merged.** `git -C D:/wt/kl104-v02 log --format='%H %P' BASE..HEAD` gave rc=0, output `3cee32fc439cf6556a523cf1b2b7e692b509ba85 728a6fbe47d19fb21bea694fc8aff7cdf1886c32`: one commit, one parent, BASE. `git -C D:/wt/kl104-v02 rev-parse origin/release/v0.2` gave rc=0, output 728a6fbe47d19fb21bea694fc8aff7cdf1886c32. `git -C D:/wt/kl104-v02 status --porcelain` was empty, rc=0.
- **Signed off, and the subject names the ruling.** Counting message lines that begin with the sign-off trailer gave 1, rc=0. Counting `ADV-2026-12-18-49` in `%s` gave 1, rc=0. The subject is "docs: KNOWN-LIMITATIONS item 104 on release/v0.2, a decimal column above precision 38, in the advisor's words (ADV-2026-12-18-49)".

## Check 4: posture

Posture (a) changes nothing: the diff is six lines of KNOWN-LIMITATIONS.md, and no command, capability, file-access path or filter-admission code that docs/09 covers is touched.
Posture (b) changes nothing: no protocol/, kernel/ or engine/ path is in the diff, so how the data plane admits a consumer (ADR-019, ADR-020) is untouched.
Posture (c) changes nothing: no src-tauri/ command and no file under capabilities/ is in the diff, so what the page may call is as at BASE.
Posture (d) reaches none: KNOWN-LIMITATIONS.md is read by no product code. `git grep` for an include_str, import, readFile or quoted-path use of it under engine, frontends, kernel, protocol and renderer found none. The resources in frontends/shell/src-tauri/tauri.conf.json bundle only the viewer's dist, viewer-asset-hashes.json and NOTICE.txt. The file is named only in comments, CI and governance scripts, and plan data.

## Findings

No Correctness, Evidence, Architecture or Documentation finding. Nothing blocks, and no clause is untrue or unsettled, so nothing goes to the advisor under the form's rule. Two notes, which are not findings:

- **N1 (a reading, for the advisor's information).** L2 clause 1, "A decimal column is set aside by name", read alone, also covers the precision above 38 that the item is about. I counted it as holding because the item's next sentence states the exception ("and one of precision 39, 57 or 76 was not"), and the code refuses every type the engine receives as a decimal (admit_attribute_type, final arm). I propose no words.
- **N2 (a fact the item does not state; the clause holds).** L2 clause 17 says the Feature tab and the Table show such values "as they were read". displayValue's float64 arm in frontends/shell/src/attributes/values.ts prints `String(value.number)`, which is the same double but not the exact integer digits that L2 clause 10 prints. My script r-03-jsdisplay.mjs (sha256 f34e5122da7c8b41ffdac7262bffa81f1be53a263984bb5393ad22471e61b49c) ran once with rc=0. Its output, r-04-jsdisplay-output.txt (sha256 a772711df6073639fce3ce5e9019d89b7ac11edf5bc005b6a52230fcdbb84541), whole:
```
72057594037927936 -> 72057594037927940 (same double as written text: true)
-35956739424926040064 -> -35956739424926040000 (same double as written text: true)
649037107316853453566312041152512 -> 6.490371073168535e+32 (same double as written text: true)
9007199254740992 -> 9007199254740992 (same double as written text: true)
9007199254740993 -> 9007199254740992 (same double as written text: true)
1 -> 1 (same double as written text: true)
-500 -> -500 (same double as written text: true)
```
  So someone who opens a precision-39 file would see 72057594037927940 where the item's engine sentence gives 72057594037927936. The item does not claim the shell shows those digits, and the app was not run (L2 clause 18), so the clause holds. This goes to the advisor for information only. I propose no words.

## Files I read

Records checkout, D:/wt/read-main-434e7eca @ 434e7eca0e9c5191bb865507596ed9832956daa1:
- governance/forms/root/V0-2-KNOWN-LIMITATIONS-ITEM-104-WIDE-DECIMAL-PREREGISTRATION.md, whole;
- state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-49-the-humans-approval-of-adv-2026-12-18-44-placed-item-104-on-release-v0-2-and-main-two-docs-pieces.md, whole;
- state/consults/2026-12-18-advisor-draft-adv-2026-12-18-44-for-the-humans-approval-v0-2-ships-holding-the-wide-decimal-fault-and-says-so-not-the-humans-words.md, whole;
- state/directives/2026-12-18-the-humans-message-adv-2026-12-18-44-approved-v0-2-ships-holding-the-wide-decimal-fault-and-says-so.md, whole;
- state/consults/2026-12-18-wide-decimal-run-at-release-v0-2-and-main-tester-report.md, whole;
- state/consults/2026-12-18-wide-decimal-run-at-v0-1-0-with-polygon-files-tester-report.md, whole;
- state/consults/2026-12-18-wide-decimal-above-precision-38-architect-assessment.md: its headings, and section 8 whole;
- state/directives/ listing, counted for the ADV-2026-12-18-46 filing.

Piece checkout, D:/wt/kl104-v02 @ HEAD:
- the diff BASE...HEAD, the numstat, `show --stat HEAD`, `log BASE..HEAD`, `status`, and the commit message by count only;
- KNOWN-LIMITATIONS.md at BASE and HEAD, through the script, plus the line of item 59 by grep;
- engine/src/attributes.rs: admit_attribute_type and is_admitted_scalar's opening, and admit_projection_column;
- engine/src/dataset.rs: probe_schema;
- engine/Cargo.toml: the duckdb line;
- kernel/src/skp.rs: describe_dataset, as far as the schema FieldInfo;
- frontends/shell/src/command/fieldCompletion.ts, whole;
- frontends/shell/src/command/CommandBar.tsx, by grep;
- frontends/shell/src/App.tsx and frontends/shell/src/layout/StudioLayout.tsx, by grep for filterFields and projectionFor;
- frontends/shell/src/feature/FeatureTab.tsx, the first 140 lines;
- frontends/shell/src/attributes/projection.ts and frontends/shell/src/attributes/values.ts, by grep;
- frontends/shell/src/table/TableTab.tsx, by grep;
- frontends/shell/src/style/StylePanel.tsx, the first 140 lines;
- renderer/style-ts/src/style.ts, from the module's import to DrawParameters;
- frontends/shell/src-tauri/src/publish.rs: style_attributes and the text around it, and its callers by grep;
- frontends/shell/src-tauri/tauri.conf.json: the resources block;
- `git grep` for "decimal" in product source, and for KNOWN-LIMITATIONS in non-markdown files;
- `rev-parse` of v0.1.0 and of origin/release/v0.2; `merge-base` and `diff --stat` from 7f366ca6 to BASE.

My own folder: r-01 to r-04, written by me. I read nothing in the worker's folder D:/wt-data/kl104-1218/w, and nothing I rely on comes from it.

REPORT PATH: state/consults/gates/2026-12-18-known-limitations-item-104-wide-decimal-on-release-v0-2-build-reviewer.md

No call was refused.
