VERDICT: PASS WITH NOTES — cut/known-limitations-items-104-and-105-on-main @ d68d259bb8c7cf0028039a6ea01686655aed1447: the ten lines are the two filed fences at the form's places, item 104's fence is the one I gated, and every code clause of 104 and every clause of 105 holds on main at BASE; own byte check OK; 104 fence as gated yes, code clauses re-read 14, hold 14, untrue 0, cannot settle 0; 105 clauses 24, hold 24, untrue 0, cannot settle 0; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) reaches none

BASE is b28069f21b3bf3b8dd151f3ce2c4311b8e788ec5 and HEAD is d68d259bb8c7cf0028039a6ea01686655aed1447; the gate range is BASE...HEAD. I made all five checks in full, inside the budget.

**Departure from this brief.** At the start of this gate I ran one `cmp` that read a folder this brief puts off limits:
- the command was `timeout 60 cmp D:/wt/km-main/state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-49-….md D:/wt/read-main-434e7eca/state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-49-….md`;
- it gave rc=0 (the two copies are the same);
- nothing below relies on it, because my script reads the ruling from D:/wt/km-main only.

Before that call, my folder was empty (`ls -A D:/wt-data/km-gate-1218/r` printed nothing, rc=0). `git -C D:/wt/km-main rev-parse HEAD` gave d68d259bb8c7cf0028039a6ea01686655aed1447, rc=0, and `status --porcelain` was empty, rc=0.

## Check 1: the bytes, by my own script

The script is D:/wt-data/km-gate-1218/r/r-01-bytecheck.mjs (9251 bytes, sha256 f22733be51d6d0e3dcf4b4ccdf79f518a8163e8e405ab463d312d933aacc3b51). It takes every expected figure from somewhere filed, never from me:
- from the form's four figure lines;
- from the figure sentences of ADV-2026-12-18-48 and ADV-2026-12-18-49;
- from the earlier gate's output file.

The script, whole:

```js
// Reviewer's own byte check, gate 1 of known-limitations-items-104-and-105-on-main.
// Expected figures are parsed from the filed form, the rulings and the earlier gate's output, never typed here.
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';

const CO = 'D:/wt/km-main';
const BASE = 'b28069f21b3bf3b8dd151f3ce2c4311b8e788ec5';
const HEAD = 'd68d259bb8c7cf0028039a6ea01686655aed1447';
const R49 = CO + '/state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-49-the-humans-approval-of-adv-2026-12-18-44-placed-item-104-on-release-v0-2-and-main-two-docs-pieces.md';
const R48 = CO + '/state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-48-item-105-nan-under-greater-than-ruled-for-main-a-docs-piece-the-architects-run-2-line-taken.md';
const FORM = CO + '/governance/forms/root/KNOWN-LIMITATIONS-ITEMS-104-AND-105-ON-MAIN-PREREGISTRATION.md';
const EARLIER = 'D:/wt-data/kl104-gate-1218/r/r-02-bytecheck-output.txt';

let fails = 0;
function check(name, ok, detail) {
  if (!ok) fails++;
  console.log((ok ? 'PASS ' : 'FAIL ') + name + ' :: ' + detail);
}
function git(args) {
  return execFileSync('git', ['-C', CO, ...args], { maxBuffer: 64 * 1024 * 1024, timeout: 60000 });
}
function sha(b) { return createHash('sha256').update(b).digest('hex'); }
function lines(buf) {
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
const strip = (l) => l.toString('utf8').replace(/\n$/, '');
// The nth fence (0-based): lines strictly between the nth line exactly ````text and the next line exactly ````.
function fence(buf, nth) {
  const ls = lines(buf);
  let seen = -1;
  for (let i = 0; i < ls.length; i++) {
    if (strip(ls[i]) === '````text') {
      seen++;
      if (seen === nth) {
        for (let j = i + 1; j < ls.length; j++) {
          if (strip(ls[j]) === '````') {
            console.log('fence ' + nth + ' open at line ' + (i + 1) + ', close at line ' + (j + 1));
            return Buffer.concat(ls.slice(i + 1, j));
          }
        }
      }
    }
  }
  return null;
}
function show(name, f) {
  console.log(name + ' computed: lines=' + f.lines + ' bytes=' + f.bytes + ' sha256=' + f.sha + ' cr=' + f.cr + ' endsNl=' + f.endsNl);
}

const r49 = readFileSync(R49);
const r48 = readFileSync(R48);
const A = fence(r49, 0);
const B = fence(r49, 1);
const F48 = fence(r48, 0);
const fa = figs(A), fb = figs(B), f48 = figs(F48);
show('fence A', fa); show('fence B', fb); show('fence of ADV-48 item 2', f48);

// Expected figures from the form.
const fl = readFileSync(FORM, 'utf8').split('\n');
function parseFig(prefix) {
  const l = fl.find((x) => x.startsWith(prefix));
  const m = l && l.match(/(\d+) lines, (\d+) bytes, sha256 `([0-9a-f]{64})`/);
  return m ? { lines: +m[1], bytes: +m[2], sha: m[3], text: l } : null;
}
const formA = parseFig('- **The fence of ADV-2026-12-18-49 item 2 (item 104):**');
const formB = parseFig('- **The fence of ADV-2026-12-18-49 item 6 (item 105):**');
const formBase = parseFig('- **The base file:**');
const formHead = parseFig('- **The head file the change makes from that base:**');
for (const [n, f] of [['A', formA], ['B', formB], ['base', formBase], ['head', formHead]]) {
  console.log('form states ' + n + ' ' + (f ? f.lines + ' ' + f.bytes + ' ' + f.sha : 'NOT FOUND'));
}
const everyNl = (buf) => lines(buf).every((l) => l[l.length - 1] === 0x0a);

check('fence A lines/bytes/sha256 = form', formA && fa.lines === formA.lines && fa.bytes === formA.bytes && fa.sha === formA.sha, fa.lines + '/' + fa.bytes + '/' + fa.sha);
check('fence A carriage returns 0, each line ends in one newline (form says so)', formA && formA.text.includes('each line ending in one newline') && fa.cr === 0 && everyNl(A), 'cr=' + fa.cr);
check('fence A first line empty, second at column 0', lines(A)[0].length === 1 && lines(A)[1][0] !== 0x20, 'first line bytes=' + lines(A)[0].length + ' second first byte=' + lines(A)[1][0]);
check('fence B lines/bytes/sha256 = form', formB && fb.lines === formB.lines && fb.bytes === formB.bytes && fb.sha === formB.sha, fb.lines + '/' + fb.bytes + '/' + fb.sha);
check('fence B carriage returns 0, each line ends in one newline (form says so)', formB && formB.text.includes('each line ending in one newline') && fb.cr === 0 && everyNl(B), 'cr=' + fb.cr);
check('fence B first line empty', lines(B)[0].length === 1, 'first line bytes=' + lines(B)[0].length);

// Fence A against the earlier gate's printed sha256.
const earlier = readFileSync(EARLIER, 'utf8').split('\n').find((l) => l.startsWith('fence computed:'));
const em = earlier && earlier.match(/sha256=([0-9a-f]{64})/);
console.log('earlier gate (' + EARLIER + ') line: ' + earlier);
check('fence A sha256 = the item 104 gate\'s printed fence sha256', em && em[1] === fa.sha, (em ? em[1] : 'none') + ' vs ' + fa.sha);

// Fence B after its first empty line = fence of ADV-48 item 2.
const Brest = Buffer.concat(lines(B).slice(1));
check('fence B lines 2-end = fence of ADV-2026-12-18-48 item 2, byte for byte', Buffer.compare(Brest, F48) === 0, 'B rest bytes=' + Brest.length + ' ADV-48 fence bytes=' + F48.length);
const r48t = r48.toString('utf8').match(/The fence is (\d+) lines, (\d+) bytes, sha256 ([0-9a-f]{64})/);
check('fence of ADV-48 item 2 = its own stated figures', r48t && f48.lines === +r48t[1] && f48.bytes === +r48t[2] && f48.sha === r48t[3], r48t ? r48t.slice(1).join(' ') : 'none');

// Ruling -49's own figures for A, B, base and head on main.
const t49 = r49.toString('utf8');
const a49 = t49.match(/The fence is (\d+) lines, (\d+) bytes, sha256 ([0-9a-f]{64})/);
const b49 = t49.match(/(\d+) lines, the first empty, (\d+) bytes, sha256 ([0-9a-f]{64})/);
const m49 = t49.match(/Main's file at d88b47cf is (\d+) lines, (\d+) bytes, sha256 ([0-9a-f]{64})\. With both it is (\d+) lines, (\d+) bytes, sha256 ([0-9a-f]{64})/);
check('fence A = ruling -49 item 2 figures', a49 && fa.lines === +a49[1] && fa.bytes === +a49[2] && fa.sha === a49[3], a49 ? a49.slice(1).join(' ') : 'none');
check('fence B = ruling -49 item 6 figures', b49 && fb.lines === +b49[1] && fb.bytes === +b49[2] && fb.sha === b49[3], b49 ? b49.slice(1).join(' ') : 'none');

// Base and head.
const base = git(['show', BASE + ':KNOWN-LIMITATIONS.md']);
const head = git(['show', HEAD + ':KNOWN-LIMITATIONS.md']);
const bf = figs(base), hf = figs(head);
show('base', bf); show('head', hf);
check('base lines/bytes/sha256 = form', formBase && bf.lines === formBase.lines && bf.bytes === formBase.bytes && bf.sha === formBase.sha, bf.lines + '/' + bf.bytes + '/' + bf.sha);
check('base ends with a newline (form says so)', formBase && formBase.text.includes('ending with a newline') && bf.endsNl, 'endsNl=' + bf.endsNl);
check('head lines/bytes/sha256 = form', formHead && hf.lines === formHead.lines && hf.bytes === formHead.bytes && hf.sha === formHead.sha, hf.lines + '/' + hf.bytes + '/' + hf.sha);
check('base and head = ruling -49 item 6 figures', m49 && bf.lines === +m49[1] && bf.bytes === +m49[2] && bf.sha === m49[3] && hf.lines === +m49[4] && hf.bytes === +m49[5] && hf.sha === m49[6], m49 ? m49.slice(1).join(' ') : 'none');

// Head = base 1..241 + A + base 242..end + B.
const bl = lines(base);
const expected = Buffer.concat([...bl.slice(0, 241), A, ...bl.slice(241), B]);
check('head = base 1-241 + fence A + base 242-end + fence B, byte for byte', Buffer.compare(expected, head) === 0, 'expected bytes=' + expected.length + ' head bytes=' + head.length);
console.log('base line 235 starts: ' + JSON.stringify(bl[234].toString('utf8').slice(0, 30)));
console.log('base line 241 starts: ' + JSON.stringify(bl[240].toString('utf8').slice(0, 40)));
console.log('base line 242: ' + JSON.stringify(bl[241].toString('utf8')));
console.log('base line 243: ' + JSON.stringify(bl[242].toString('utf8')));
console.log('base line 632 starts: ' + JSON.stringify(bl[631].toString('utf8').slice(0, 40)));

// numstat and commits.
const ns = git(['diff', '--numstat', BASE + '...' + HEAD]).toString('utf8');
check('numstat is KNOWN-LIMITATIONS.md alone, 10 added 0 removed', ns === '10\t0\tKNOWN-LIMITATIONS.md\n', JSON.stringify(ns));
const rv = git(['rev-list', BASE + '..' + HEAD]).toString('utf8').split('\n').filter(Boolean);
check('one commit in BASE..HEAD, and it is HEAD', rv.length === 1 && rv[0] === HEAD, 'count=' + rv.length + ' ' + rv.join(','));

// One 104 and one 105.
const hl = lines(head).map((l) => l.toString('utf8'));
for (const p of ['104. **', '105. **']) {
  const idx = [];
  hl.forEach((l, i) => { if (l.startsWith(p)) idx.push(i + 1); });
  check('exactly one line beginning "' + p + '" in head', idx.length === 1, 'count=' + idx.length + ' at ' + idx.join(','));
}

console.log(fails === 0 ? 'ALL CHECKS PASS' : 'FAILS: ' + fails);
process.exit(fails === 0 ? 0 : 1);
```

**The run.** I ran it once, whole, in the foreground:
`timeout 120 node D:/wt-data/km-gate-1218/r/r-01-bytecheck.mjs 2>&1 | head -c 2000000 > D:/wt-data/km-gate-1218/r/r-02-bytecheck-output.txt; echo "rc=${PIPESTATUS[0]}"; cat …r-02-bytecheck-output.txt`

It exited with rc=0. The output file is r-02-bytecheck-output.txt (3787 bytes, sha256 7ba86cc1b657add339753c7a1e34d671d9da9b4788ffd14b0b9297097443c87b). The whole output:

```
fence 0 open at line 11, close at line 18
fence 1 open at line 32, close at line 37
fence 0 open at line 11, close at line 15
fence A computed: lines=6 bytes=3469 sha256=2f7916c84fac505a11c68950f9d7d9cc5cb58aba66ad234baadcc8ffae87f846 cr=0 endsNl=true
fence B computed: lines=4 bytes=2481 sha256=193d9ee792a42a1676fbf5160f292a70bb4442741b8959c56235bafb4c2c0b28 cr=0 endsNl=true
fence of ADV-48 item 2 computed: lines=3 bytes=2480 sha256=19f2bef5f2054534a9eb886d1899fe887889e4add470cb45c18ce8a5a3f51a20 cr=0 endsNl=true
form states A 6 3469 2f7916c84fac505a11c68950f9d7d9cc5cb58aba66ad234baadcc8ffae87f846
form states B 4 2481 193d9ee792a42a1676fbf5160f292a70bb4442741b8959c56235bafb4c2c0b28
form states base 632 340523 8dff6fbe267f6eb15b8c4d461d4991e6a392639b79fec8057246a80adb617388
form states head 642 346473 0e5c96618cbcf31ffc66a8d75564a98cdee8bbe5f9efd768ee1cc380ff2f3fd1
PASS fence A lines/bytes/sha256 = form :: 6/3469/2f7916c84fac505a11c68950f9d7d9cc5cb58aba66ad234baadcc8ffae87f846
PASS fence A carriage returns 0, each line ends in one newline (form says so) :: cr=0
PASS fence A first line empty, second at column 0 :: first line bytes=1 second first byte=60
PASS fence B lines/bytes/sha256 = form :: 4/2481/193d9ee792a42a1676fbf5160f292a70bb4442741b8959c56235bafb4c2c0b28
PASS fence B carriage returns 0, each line ends in one newline (form says so) :: cr=0
PASS fence B first line empty :: first line bytes=1
earlier gate (D:/wt-data/kl104-gate-1218/r/r-02-bytecheck-output.txt) line: fence computed: lines=6 bytes=3469 sha256=2f7916c84fac505a11c68950f9d7d9cc5cb58aba66ad234baadcc8ffae87f846 cr=0 endsNl=true
PASS fence A sha256 = the item 104 gate's printed fence sha256 :: 2f7916c84fac505a11c68950f9d7d9cc5cb58aba66ad234baadcc8ffae87f846 vs 2f7916c84fac505a11c68950f9d7d9cc5cb58aba66ad234baadcc8ffae87f846
PASS fence B lines 2-end = fence of ADV-2026-12-18-48 item 2, byte for byte :: B rest bytes=2480 ADV-48 fence bytes=2480
PASS fence of ADV-48 item 2 = its own stated figures :: 3 2480 19f2bef5f2054534a9eb886d1899fe887889e4add470cb45c18ce8a5a3f51a20
PASS fence A = ruling -49 item 2 figures :: 6 3469 2f7916c84fac505a11c68950f9d7d9cc5cb58aba66ad234baadcc8ffae87f846
PASS fence B = ruling -49 item 6 figures :: 4 2481 193d9ee792a42a1676fbf5160f292a70bb4442741b8959c56235bafb4c2c0b28
base computed: lines=632 bytes=340523 sha256=8dff6fbe267f6eb15b8c4d461d4991e6a392639b79fec8057246a80adb617388 cr=0 endsNl=true
head computed: lines=642 bytes=346473 sha256=0e5c96618cbcf31ffc66a8d75564a98cdee8bbe5f9efd768ee1cc380ff2f3fd1 cr=0 endsNl=true
PASS base lines/bytes/sha256 = form :: 632/340523/8dff6fbe267f6eb15b8c4d461d4991e6a392639b79fec8057246a80adb617388
PASS base ends with a newline (form says so) :: endsNl=true
PASS head lines/bytes/sha256 = form :: 642/346473/0e5c96618cbcf31ffc66a8d75564a98cdee8bbe5f9efd768ee1cc380ff2f3fd1
PASS base and head = ruling -49 item 6 figures :: 632 340523 8dff6fbe267f6eb15b8c4d461d4991e6a392639b79fec8057246a80adb617388 642 346473 0e5c96618cbcf31ffc66a8d75564a98cdee8bbe5f9efd768ee1cc380ff2f3fd1
PASS head = base 1-241 + fence A + base 242-end + fence B, byte for byte :: expected bytes=346473 head bytes=346473
base line 235 starts: "85. **A file in a folder named"
base line 241 starts: "    <!-- The advisor's wording under the"
base line 242: "\n"
base line 243: "## On main since v0.1.0 — not in any release yet\n"
base line 632 starts: "    <!-- The advisor's wording under the"
PASS numstat is KNOWN-LIMITATIONS.md alone, 10 added 0 removed :: "10\t0\tKNOWN-LIMITATIONS.md\n"
PASS one commit in BASE..HEAD, and it is HEAD :: count=1 d68d259bb8c7cf0028039a6ea01686655aed1447
PASS exactly one line beginning "104. **" in head :: count=1 at 244
PASS exactly one line beginning "105. **" in head :: count=1 at 640
ALL CHECKS PASS
```

Result: own byte check OK. Fence A is the same, by sha256, as the fence I gated for item 104 on release/v0.2, so the answer to "104 fence as gated" is yes.

## Check 2: item 104 on main

My clause reading of item 104 from the release/v0.2 gate stands for this piece, except where a clause rests on code. I re-read each of those clauses against main's code at BASE; the clause numbers are the ones in my earlier report. At HEAD, item 104 is lines 244 to 247.

**The runs and main's code.** The runs' main commit, 665a7b5d5392c54f402e4fb83d1bb4505edbde52, is an ancestor of BASE: `git -C D:/wt/km-main merge-base --is-ancestor 665a7b5d… b28069f2…` gave rc=0. `git -C D:/wt/km-main diff --stat 665a7b5d… b28069f2… -- engine kernel protocol renderer frontends Cargo.toml Cargo.lock` gave rc=0 with empty output: no product code changed. So R1's main run applies to BASE. R1's section "Worktree runs" says its D sections at main are byte-equal to the release ones, so the run-based clauses (L2 clauses 2 to 15) also hold on main.

The code clauses, re-read on main:

- **L1 clause 2, "with no refusal and no message"**, the code part. Holds.
  - admit_attribute_type in engine/src/attributes.rs admits Float64.
  - describe_dataset in kernel/src/skp.rs gives `arrow_type` as `f.data_type().to_string()`.
  - `git grep -i decimal` over frontends/shell/src, frontends/shell/src-tauri/src and kernel/src at BASE finds no handling or message for a decimal column.
- **L2 clause 1, "A decimal column is set aside by name…"**. Holds.
  - admit_attribute_type: its final `other` arm refuses with AttributeUnpublishable.
  - describe_dataset: `projectable` comes from admit_attribute_type's caller admit_projection_column.
  - projectionSummary in frontends/shell/src/attributes/projection.ts: `notProjected`.
  - unprojectedLine in frontends/shell/src/feature/FeatureTab.tsx.
- **L2 clause 4, "the engine read it as a 64-bit floating-point number"**, the code part. Holds. probe_schema in engine/src/dataset.rs takes its types from `query_arrow` / `get_schema`, and the fields keep `f.data_type()`.
- **L2 clause 16, the /filter field names show `Float64`**. Holds.
  - describe_dataset `arrow_type`.
  - App in frontends/shell/src/App.tsx: `filterFields={… admitted.describe.schema …}`.
  - fieldOptions in frontends/shell/src/command/fieldCompletion.ts.
  - CommandBar in frontends/shell/src/command/CommandBar.tsx: `option.arrowType`, under `draft.kind === "filter"`.
- **L2 clause 17, the Feature tab and the Table show its values as read**. Holds.
  - projectionFor in frontends/shell/src/attributes/projection.ts: projects every `projectable` column, and App passes it on every query.
  - attributesSection in FeatureTab.tsx and TableTab in frontends/shell/src/table/TableTab.tsx: both call displayValue.
  - displayValue's float64 arm in frontends/shell/src/attributes/values.ts: `String(value.number)`.
- **L2 clause 19, cannot be chosen for Colour by**. Holds.
  - StylePanel in frontends/shell/src/style/StylePanel.tsx: `candidates = columns.filter((c) => admitsMatchKeyType(c.arrowType))`.
  - admitsMatchKeyType in renderer/style-ts/src/style.ts admits only Utf8, LargeUtf8 and Utf8View.
- **L2 clause 20, an exported bundle does not carry it (item 59)**. Holds.
  - style_attributes in frontends/shell/src-tauri/src/publish.rs returns only `match_column()`.
  - Its one product caller is the `request` method that builds PublishRequest. The other `attributes:` hits are test fixtures' AttributeMode.
  - Item 59 on main is the line beginning `59. **A bundle exported from the app carries at most one attribute column, the one a Colour by style colours by.**`.
- **L4 clause 6, probe_schema and the bundled DuckDB**. Holds. See L2 clause 4; engine/Cargo.toml has duckdb with `features = ["bundled", …]`.
- **L4 clause 7, admit_attribute_type admits Float64 and refuses a decimal type**. Holds. Main's list has no LargeUtf8 or Utf8View, which does not touch this clause.
- **L4 clause 8, describe_dataset gives arrow_type and projectable**. Holds.
- **L4 clause 9, fieldOptions shows arrow_type**. Holds.
- **L4 clause 10, unprojectedLine names the columns set aside**. Holds.
- **L4 clause 11, admitsMatchKeyType admits text types only**. Holds.
- **L4 clause 12, style_attributes names the exported column**. Holds.

Re-read: 14 clauses, all 14 hold. No clause that held on release/v0.2 fails on main.

## Check 3: item 105

At HEAD, item 105 is lines 639 to 642: line 639 is the fence's empty line, and the item's lines are L1 to L3 below.

**What the code reading rests on.** The comment's code commit is 665a7b5d, and as check 2 showed, no product code changed from it to BASE. Main's engine/Cargo.toml pins duckdb 1.10505.0, the same as the run. R1 is `state/consults/2026-12-18-wide-decimal-run-at-release-v0-2-and-main-tester-report.md`; its section "X at W2" has the X file at release/v0.2 only.

### L1: the bold first line (line 640)

1. "A filter with "greater than" on a column of 64-bit floating-point numbers keeps the rows whose value is NaN." Holds.
   - R1 "X at W2": `f > 0` delivered {1, 2, 3}, and id 2 is the NaN row.
   - The code passes the filter to DuckDB unchanged (L3 clauses 7 to 9).

L1: 1 of 1 holds.

### L2: the body (line 641)

1. "A column of 64-bit floating-point numbers can hold NaN, a value that is not a number". Holds. R1 "X at W2": `f` delivered NaN at id 2, bits 0x7ff8000000000000, EQUAL.
2. "which the Feature tab and the Table show as `NaN`". Holds.
   - readCell in frontends/shell/src/attributes/values.ts gives a float64 `number`.
   - displayValue's float64 arm prints `String(value.number)`, which for NaN is `NaN`.
   - It is called from attributesSection in FeatureTab.tsx and from TableTab.tsx.
3. "A filter such as `f > 0` on such a column is accepted". Holds.
   - R1: admission Ok at release/v0.2.
   - On main, by code: namespace_admit calls filter_surrogate, which calls filterable_column_type, which calls admit_attribute_type (Float64 admitted), and duckdb_type_name maps Float64 to DOUBLE (all in engine/src/predicate.rs).
   - check_comparison calls check_pair, which calls is_admitted_comparison. Its "rule 6(i)" admits a float column against a numeric literal within bounds, and `0` is one.
4. "and it keeps every row whose value is NaN as well as the rows whose value is greater than 0". Holds. R1: ids {1, 2, 3}. Dataset::build_sql in engine/src/stream.rs hands the predicate to DuckDB. See note N3.
5. "although by the usual rule for floating-point numbers NaN is not greater than any number". Holds. Under IEEE 754, an ordered comparison with NaN is false; R1's probe text says the same of id 2.
6. "Wherever that filter is used, those rows are kept with the others". Holds.
   - By `git grep`, the only product use of `sql_text()` at BASE is Dataset::build_sql in engine/src/stream.rs.
   - Every stream reaches build_sql through stream_inner: stream_with_cancel, stream_projected_with_cancel, stream_for_publish, and the experimental variants.
   - So every filtered read is DuckDB's.
7. "so your result holds rows the filter's words leave out". Holds; it follows from clauses 4 and 5.
8. "Seen in a run of the engine built from `release/v0.2`, on a file written for the check". Holds. R1 "X at W2" (7f366ca6), the file written by write_file `Kind::X`.
9. "`f > 0` kept the rows holding 1, 3 and NaN, and left out the rows holding -2 and an empty value." Holds. R1: delivered {1, 2, 3}; id 4 (-2) and id 5 (null) not delivered.
10. "The app was not run on such a file." Holds. R1 makes no app run; it is the engine probe only.
11. "v0.1.0 has not been checked." Holds. R1's W1 build ran no X, and R2 (the v0.1.0 report) set no WIDEDEC_X.

L2: 11 of 11 hold.

### L3: the comment (line 642)

1. "The architect's draft of 2026-12-18 under ADV-2026-12-18-37 item 6 (…item-105-draft-architect.md, on main), not the human's words". Holds. `state/consults/2026-12-18-wide-decimal-run-2-one-line-and-item-105-draft-architect.md`, section "Part 2: item 105 (ADV-2026-12-18-37 item 6)", holds the draft with a `<ruling>` placeholder.
2. "ruled in ADV-2026-12-18-48, which adds the last sentence". Holds. ADV-2026-12-18-48 item 2.
3. "admit_attribute_type in engine/src/attributes.rs admits Float64". Holds.
4. "reached from namespace_admit through filterable_column_type and filter_surrogate in engine/src/predicate.rs (duckdb_type_name: Float64 is DOUBLE)". Holds. Those four functions, as read above.
5. "walk_expr's COMPARISON arm in the same file admits every COMPARE_* type alike". Holds. The arm walks the left and right children only, and its comment says the operator is not restricted.
6. "comparison_construct_name maps COMPARE_GREATERTHAN to ">"". Holds.
7. "Dataset::build_sql in engine/src/stream.rs puts the admitted filter's sql_text into the WHERE clause unchanged". Holds. `filter_clause` is `format!("({})", f.sql_text())`, put first by `open_where`, or alone in the no-bbox branch.
8. "for stream_with_cancel, stream_projected_with_cancel and stream_for_publish alike (each through stream_inner)". Holds. Each calls `self.stream_inner(…)`, and stream_inner calls `self.build_sql(…)`.
9. "so DuckDB decides which rows pass". Holds.
10. "displayValue's float64 arm …, called in …FeatureTab.tsx and …TableTab.tsx, shows String(value.number)". Holds.
11. "Evidence: file x, column f, filter f > 0, in [R1], read at release/v0.2 7f366ca6… only". Holds. R1 "X at W2", and "(and nothing at WM, by the brief)".
12. "Not covered: …" (32-bit and 16-bit floats; operators other than ">"; infinite values; whether a filter can leave NaN out; the places; v0.1.0; a run at main). Holds; none of these is in R1 or R2.

L3: 12 of 12 hold. Item 105 in all: 24 clauses, 24 hold.

## Check 4: the form's other lines

- **Only KNOWN-LIMITATIONS.md changed.** `git -C D:/wt/km-main diff --numstat BASE...HEAD` gave rc=0, output `10	0	KNOWN-LIMITATIONS.md`. `git -C D:/wt/km-main show --stat --format=%s HEAD` gave rc=0: the subject, then `KNOWN-LIMITATIONS.md | 10 ++++++++++`, `1 file changed, 10 insertions(+)`.
- **No other line changed.** The script's reconstruction proves it. The hunk and removed-line grep over the diff gave rc=0 and showed only `@@ -240,6 +240,12 @@ …` and `@@ -630,3 +636,7 @@ …`, with no removed line.
- **Nothing merged.** `git -C D:/wt/km-main log --format='%H %P' BASE..HEAD` gave rc=0, output `d68d259bb8c7cf0028039a6ea01686655aed1447 b28069f21b3bf3b8dd151f3ce2c4311b8e788ec5`: one commit, one parent, BASE.
- **Signed off, and the subject names the ruling.** Counting message lines that begin with the sign-off trailer gave 1, rc=0. Counting `ADV-2026-12-18-49` in the subject gave 1, rc=0. The subject is "docs: KNOWN-LIMITATIONS items 104 and 105 on main, a decimal column above precision 38 and a greater-than filter keeping NaN rows, in the advisor's words (ADV-2026-12-18-49)".

## Check 5: posture

Posture (a) changes nothing: the diff is ten lines of KNOWN-LIMITATIONS.md, and no command, capability, file-access path or filter-admission code that docs/09 covers is touched.
Posture (b) changes nothing: no protocol/, kernel/ or engine/ path is in the diff, so how the data plane admits a consumer (ADR-019, ADR-020) is untouched.
Posture (c) changes nothing: no src-tauri/ command and no file under capabilities/ is in the diff.
Posture (d) reaches none: no product code reads the file. `git grep` at HEAD for an include_str, import, readFile or quoted-path use under engine, frontends, kernel, protocol and renderer gave rc=1, no match. The resources in frontends/shell/src-tauri/tauri.conf.json bundle only the viewer's dist, viewer-asset-hashes.json and NOTICE.txt. The engine's mentions of the file, in engine/src/dataset.rs and engine/src/watch.rs, are doc comments.

## Findings

No Correctness, Evidence, Architecture or Documentation finding. Nothing blocks, and no clause is untrue or unsettled, so nothing goes to the advisor under the form's rule. Four notes for the advisor's information, none of them a finding:

- **N1 (from the 104 gate; it stands on main).** Read alone, item 104's L2 clause 1 ("A decimal column is set aside by name") would also cover the case the item is about. I count it as holding, as the rule that the next sentence qualifies. I propose no words.
- **N2 (from the 104 gate; it stands on main).** For the values the runs read, displayValue's float64 arm prints the shortest round-trip text: 72057594037927940 for 2^56, -35956739424926040000, and 6.490371073168535e+32. Those are not the exact integers item 104 gives for the engine. My earlier output, D:/wt-data/kl104-gate-1218/r/r-04-jsdisplay-output.txt, shows it. The clause "show its values as they were read" still holds.
- **N3 (item 105, L2 clause 4).** R1's X file has one row group, and its non-NaN values include some above 0. A file where a row group's statistics leave NaN out and hold no value above 0 was not run. Whether DuckDB would skip such a group is DuckDB's own behaviour and cannot be read from this repository's code. The clause states the filter's result as the run and build_sql show it, and I count it as holding. ADV-2026-12-18-48's own "Not covered" list does not name this case.
- **N4 (where main stands).** `git -C D:/wt/km-main rev-parse origin/main` gave cc2d878bab501b49dd6f95fc8cd391ca851e3b52, not BASE, so main has moved on since BASE. `git -C D:/wt/km-main diff --stat BASE cc2d878b… -- KNOWN-LIMITATIONS.md engine kernel frontends renderer protocol` gave rc=0 with empty output. So neither the file nor product code has moved since BASE, and the byte and code readings above hold at that tip for those paths.

**A malformed command of mine (not a check).** `git -C D:/wt/km-main grep -n -E '"resources"' -A 5 <HEAD> -- …tauri.conf.json` gave rc=128, `fatal: unable to resolve revision: -A`, because the option followed the revision. I ran it again with the option before the revision (rc=0); the result is in check 5.

## Files I read

In D:/wt/km-main, at HEAD unless noted:
- governance/forms/root/KNOWN-LIMITATIONS-ITEMS-104-AND-105-ON-MAIN-PREREGISTRATION.md, whole;
- state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-48-item-105-nan-under-greater-than-ruled-for-main-a-docs-piece-the-architects-run-2-line-taken.md, whole;
- state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-49-… : through the script and the `cmp` above;
- state/consults/2026-12-18-wide-decimal-run-2-one-line-and-item-105-draft-architect.md: headings and grep hits;
- KNOWN-LIMITATIONS.md at BASE and HEAD, through the script; the line of item 59; lines 639 and 640;
- engine/src/attributes.rs: admit_attribute_type;
- engine/src/dataset.rs: probe_schema, whole;
- kernel/src/skp.rs: describe_dataset's schema part;
- frontends/shell/src/command/fieldCompletion.ts: fieldTrigger's end and fieldOptions; CommandBar.tsx by grep;
- frontends/shell/src/feature/FeatureTab.tsx: unprojectedLine and attributesSection;
- frontends/shell/src/attributes/projection.ts: projectionFor and projectionSummary;
- frontends/shell/src/attributes/values.ts: readCell and displayValue;
- TableTab.tsx and App.tsx by grep;
- renderer/style-ts/src/style.ts: admitsMatchKeyType; StylePanel.tsx by grep;
- frontends/shell/src-tauri/src/publish.rs: style_attributes and the `request` method; page.rs: the head doc and its test-rig lines;
- frontends/shell/src-tauri/tauri.conf.json: the resources block;
- engine/src/predicate.rs: namespace_admit, filterable_column_type, filter_surrogate, duckdb_type_name, walk_expr's COMPARISON arm, TypeRefusalReason, is_admitted_comparison to rule 6(ii), comparison_construct_name, check_pair, check_comparison;
- engine/src/stream.rs: build_sql's composition, the no-bbox branch and the stream_inner callers;
- git log, diff, show, rev-parse and grep as listed above.

From my earlier folder: D:/wt-data/kl104-gate-1218/r/r-02-bytecheck-output.txt, its `fence computed` line, through the script. I also cite D:/wt-data/kl104-gate-1218/r/r-04-jsdisplay-output.txt from the earlier gate.

Also, outside this brief's limits: D:/wt/read-main-434e7eca, by the one `cmp` above. Nothing in the worker's folder D:/wt-data/km-1218/w was read.

REPORT PATH: state/consults/gates/2026-12-18-known-limitations-items-104-and-105-on-main-build-reviewer.md

No call was refused.
