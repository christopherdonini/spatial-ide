ITEM 90 CORRECTIONS: PUBLISHED 27c6416c5f56a9dba498ed363a2b81ff59363cab; B2 byte for byte yes; items 4 to 8 byte for byte yes; header the sibling's three lines yes; no compiled line changed yes; ceilings held yes; fmt exit 0; cites exit 0

Condensed against the brief's "whole" asks: scripts, outputs and the RESULTS.md diff are in files, not pasted. Every file is under D:/wt-data/i90-corr-1220.

**Step 1** (w-01-before.txt): HEAD e70f4ef32307f608c7cefd01faa2b5e866ac35e0, porcelain empty, fetch rc 0, origin branch ref the same hash, `diff --quiet BASE origin/main` over the six files rc 0, floors "/c above floor" and "/d above floor".

**Commits** (both `-s`, Co-Authored-By trailer, no email typed):
- b2346392e "docs: item 90's KNOWN-LIMITATIONS comment, fence B2 ..." changes only KNOWN-LIMITATIONS.md, 1 added and 1 removed. It replaced line 642, the only whole-line occurrence of fence B (2416 chars old, 2508 new).
- 27c6416c5 "docs: item 90's comment, doc and record words and the harness's licence header ..." changes four files: stream.rs 6/3, nan_box_area_rows.rs 2/1, nan_box_area_cost.rs 3/0, RESULTS.md 3/7 (added/removed).

**Scripts and outputs**
- w-02-b2.mjs with output w-02-b2.txt, exit 0.
- w-03-corr.mjs with output w-03-corr.txt, exit 0.
- Both parse each fence from the ruling's bytes by `git show origin/main:`, check its own line's bytes, line count and sha256, then check the brief's figures for all eight fences of -15 and fence B of -14. All passed.
- The old texts replaced and the read-backs are in w-03-corr.txt.

**Commit 2 diffs**
- stream.rs: the old three comment lines became fence P's four lines, and the old one doc line became fence Q's three lines.
- nan_box_area_rows.rs: one old line became fence R's two lines.
- nan_box_area_cost.rs: the three header lines were added before line 1:
```
+// SPDX-License-Identifier: AGPL-3.0-or-later
+// Copyright (C) 2026 <owner> and the Spatial IDE contributors
+
```
  Header bytes: sha256 ae98c81bc34ef128fa23ed5a77fce6099da8006860696ec7b98538e6dd34878c. The sibling's first three lines were checked as two "//" lines and an empty one, and the harness's first line is not the sibling's.
- RESULTS.md: S0 replaced the "Harness:" sentence inside its line. S1 and S2 each replaced a line, an empty line and a "> " line with one line. The empty line after each quoted line stayed.

**Checks at the head**
- `cargo +1.100.0 fmt --all --manifest-path D:/wt/i90-build-1220/Cargo.toml -- --check`: exit 0, no output (w-04-fmt.txt).
- `git diff --numstat BASE...HEAD` (w-04-numstat.txt): the eight files of the piece and nothing else. Each is within its ceiling as added plus removed:

| File | Added/removed | Total | Ceiling |
|---|---|---|---|
| KNOWN-LIMITATIONS.md | 4/2 | 6 | 12 |
| docs/adr/ADR-021-row-filter-on-viewport-query.md | 8/0 | 8 | 10 |
| engine/src/stream.rs | 375/17 | 392 | 450 |
| engine/src/trace.rs | 5/0 | 5 | 12 |
| engine/tests/nan_box_area_rows.rs | 761/0 | 761 | 800 |
| kernel/RESULTS.md | 39/0 | 39 | 120 |
| kernel/tests/nan_box_area_cost.rs | 251/0 | 251 | 500 |
| kernel/tests/nan_box_area_rows_skp.rs | 431/0 | 431 | 600 |

- `node D:/wt/i90-build-1220/scripts/plan/verify-cites.mjs`: exit 0 ("verify:cites PASS ... 6086 file(s) resolves. (310 loose reference(s) advised above.)"). The 310 are advisories in drafts and other files (w-04-cites.txt, 63576 bytes).

**Publish and after:** the push returned rc 0. `ls-remote` shows 27c6416c5f56a9dba498ed363a2b81ff59363cab for the branch, `git status --porcelain` is empty, and both floors are above after.

**Files I wrote** (all in D:/wt-data/i90-corr-1220):
- w-01-before.txt, w-02-b2.mjs, w-02-b2.txt, w-02-msg.txt
- w-03-corr.mjs, w-03-corr.txt, w-03-msg.txt
- w-04-fmt.txt, w-04-numstat.txt, w-04-cites.txt
- r14.txt and r15.txt, the two rulings as `git show` read them

**Departures and readings**
- In w-03-corr.mjs I fixed one script bug by `sed` before its first run. It had tested the heading as exactly "## Item 90, R6", but the real heading continues after those words, so I changed it to "begins with" and required one match. The script's own fail output would otherwise have stopped the run.
- I read the brief's "Harness:" occurring once as once within the R6 entry (lines 4941 to 4983), and the S1 and S2 starts the same way.
- The numstat check of commit 2 was the ruling's list of four files, and it passed.
- I made no build or test run, took no hold and wrote no file under /tmp.

No call was refused.

---

*Custodian's filing note (2026-12-20): the corrections worker's hand-back, whole as it arrived, its lines without the two-space indent the message frame adds (4482 bytes, sha256 f0492ee5c8289eba177743ef4d65225365cdcf6ab1fcaabb45160a0417a517d6). Worker aaded6674a99757c3, claude-sonnet-5-5 alone by the facts script, its calls from 2026-12-20T14:55:35Z to 2026-12-20T14:59:13Z; the main checkout appears only as the recorded starting folder of 10 Bash calls, the shell's own. The fences were taken from the rulings as filed, `state/directives/2026-12-20-advisor-ruling-adv-2026-12-20-15-item-90s-build-gates-taken-fence-b2-draft-11-item-3-unchanged-the-corrections-and-amendment-8.md` and, for fence B, `state/directives/2026-12-20-advisor-ruling-adv-2026-12-20-14-item-90s-r6-taken-as-run-the-words-for-known-limitations-90-and-105-and-the-adr-021-note-in-five-fences.md`, each checked against its own line's bytes, line count and sha256. Checked by the custodian by script, each printed passed: the branch at 27c6416c5f56a9dba498ed363a2b81ff59363cab here and on the remote; the worktree clean; two new commits on e70f4ef32307f608c7cefd01faa2b5e866ac35e0, b2346392e20093ede7c888aaccaced34f945746c then 27c6416c5f56a9dba498ed363a2b81ff59363cab; their subjects as the brief ordered; main has not changed the six files since the merge base cb861719c4c6825e0b8808fe700f181a13b47e73; commit 1 changes KNOWN-LIMITATIONS.md alone, 1 line added and 1 removed; KNOWN-LIMITATIONS.md at commit 1 equals the file at e70f4ef32307f608c7cefd01faa2b5e866ac35e0 with the one line equal to fence B replaced by fence B2, byte for byte; commit 2 changes KNOWN-LIMITATIONS.md not at all, and changes the four files alone; engine/src/stream.rs at the head equals the file at e70f4ef32307f608c7cefd01faa2b5e866ac35e0 with fence P for the three comment lines and fence Q for the one doc line, byte for byte; engine/tests/nan_box_area_rows.rs at the head equals the file at e70f4ef32307f608c7cefd01faa2b5e866ac35e0 with fence R for the one module-doc line, byte for byte; kernel/tests/nan_box_area_cost.rs at the head equals the first three lines of kernel/tests/nan_box_area_rows_skp.rs at the head followed by the harness at e70f4ef32307f608c7cefd01faa2b5e866ac35e0, byte for byte; the header's sha256 is the one the report gives; kernel/RESULTS.md at the head equals the file at e70f4ef32307f608c7cefd01faa2b5e866ac35e0 with fences S0, S1 and S2 placed in the R6 entry as the ruling's item 8 describes, byte for byte; every line commit 2 adds or removes in the three .rs files is empty or a comment line; the numstat against the merge base: the eight files of the piece, each within its ceiling. The header's three lines are 121 bytes. One departure from the brief: the report names its two scripts, their outputs and the commits' differences by file instead of giving them whole; they follow here.*

## The worker's scripts and their outputs

From the worker's folder, each whole, by bytes and sha256.

### w-02-b2.mjs (4024 bytes, sha256 933f392340fabe86585845ab7cc971a764eb249a9a4f33af9a813a6eea7c671a)

````text
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';

const W = 'D:/wt/i90-build-1220';
const P15 = 'state/directives/2026-12-20-advisor-ruling-adv-2026-12-20-15-item-90s-build-gates-taken-fence-b2-draft-11-item-3-unchanged-the-corrections-and-amendment-8.md';
const P14 = 'state/directives/2026-12-20-advisor-ruling-adv-2026-12-20-14-item-90s-r6-taken-as-run-the-words-for-known-limitations-90-and-105-and-the-adr-021-note-in-five-fences.md';
const sha = (b) => createHash('sha256').update(b).digest('hex');
const die = (m) => { console.log('FAIL: ' + m); process.exit(1); };
const show = (p) => execFileSync('git', ['-C', W, 'show', 'origin/main:' + p], { maxBuffer: 1 << 26 });

function fences(buf) {
  const lines = buf.toString('utf8').split('\n');
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    const m = /^Fence (\S+) \((\d+) lines?, (\d+) bytes, sha256 ([0-9a-f]{64})\):$/.exec(lines[i]);
    if (!m) continue;
    let j = i + 1;
    while (j < lines.length && lines[j] !== '```text') j++;
    let k = j + 1;
    while (k < lines.length && lines[k] !== '```') k++;
    const body = lines.slice(j + 1, k).join('\n') + '\n';
    const f = { id: m[1], n: +m[2], bytes: +m[3], hex: m[4], text: body };
    const b = Buffer.from(body, 'utf8');
    if (b.length !== f.bytes) die(`fence ${f.id} bytes ${b.length} != ${f.bytes}`);
    if (body.split('\n').length - 1 !== f.n) die(`fence ${f.id} lines`);
    if (sha(b) !== f.hex) die(`fence ${f.id} sha`);
    console.log(`ok fence ${f.id}: ${b.length} bytes, ${f.n} lines, sha256 ${sha(b)} (computed, equals its line)`);
    out.push(f);
  }
  return out;
}

const f15 = fences(show(P15));
const want15 = [
  ['B2', 2509, '6098ee2e70cfd2e96bcd9e008f7c0c4499a2e5ba4e1036b5d289550d86b08cd7'],
  ['P', 382, 'c655d6ca846bd87cbe0a7bdcd06e5595311809be2944dedbab8ccce33876b20b'],
  ['Q', 253, '2709f24f85a902476857f171bd5bef579efabd520255ee42215d08d3ad02bfd0'],
  ['R', 130, '7445f0bb08f8ef4a1e3a866993d90306603301e53aa19acca58a2b97303f4938'],
  ['M', 1146, '62cdba3c8ed30d047988b4317ea9e989b527b51188556273783a43c26c00dc14'],
  ['S0', 308, 'd0c7192edf295cd96d6d6efb39c2f37a4de739c03dd80afadb1f6ac9e3c7fb9b'],
  ['S1', 243, 'a2908e8b59181bc049647dc6f14084caf2e30c008a934cf03d44ebc70c2600a9'],
  ['S2', 363, '3c3ef972910b8b5b8b2ae765b9a56cb02db9177819326d326d45c6237e9093db'],
];
if (f15.length !== want15.length) die('fence count 15: ' + f15.length);
want15.forEach((w, i) => {
  const f = f15[i];
  if (f.id !== w[0] || Buffer.byteLength(f.text) !== w[1] || sha(Buffer.from(f.text)) !== w[2]) die('ruling-15 fence ' + w[0] + ' vs brief figures');
  console.log(`ok brief figures for ${w[0]}: ${w[1]} bytes, ${w[2]}`);
});
const f14 = fences(show(P14));
const fB = f14.find((f) => f.id === 'B');
if (!fB || Buffer.byteLength(fB.text) !== 2417 || sha(Buffer.from(fB.text)) !== 'f1621260e026e16b532fdab3328a46f18783c70ae99e5493f87eb2ba08abe868') die('fence B of ruling 14');
console.log('ok ruling-14 fence B: 2417 bytes, f1621260e026e16b532fdab3328a46f18783c70ae99e5493f87eb2ba08abe868');
const B2 = f15[0];

const path = W + '/KNOWN-LIMITATIONS.md';
const orig = fs.readFileSync(path);
const o = orig.toString('utf8');
const oldLine = fB.text.slice(0, -1);
const newLine = B2.text.slice(0, -1);
const parts = o.split('\n');
const idx = parts.map((l, i) => (l === oldLine ? i : -1)).filter((i) => i >= 0);
console.log('occurrences of fence B as a whole line: ' + idx.length);
if (idx.length !== 1) die('fence B line occurs ' + idx.length + ' times');
parts[idx[0]] = newLine;
const built = Buffer.from(parts.join('\n'), 'utf8');
fs.writeFileSync(path, built);
const back = fs.readFileSync(path);
if (Buffer.compare(back, built) !== 0) die('read-back differs');
console.log(`ok read-back equals built bytes: ${back.length} bytes, sha256 ${sha(back)}`);
console.log(`replaced line ${idx[0] + 1} of KNOWN-LIMITATIONS.md (${oldLine.length} chars old, ${newLine.length} chars new)`);
process.exit(0);
````

### w-02-b2.txt (2875 bytes, sha256 524d5e30a8ef530933fff29ce2c787e1b9e250e445cadc9fe8e8069a530c2b00)

````text
ok fence B2: 2509 bytes, 1 lines, sha256 6098ee2e70cfd2e96bcd9e008f7c0c4499a2e5ba4e1036b5d289550d86b08cd7 (computed, equals its line)
ok fence P: 382 bytes, 4 lines, sha256 c655d6ca846bd87cbe0a7bdcd06e5595311809be2944dedbab8ccce33876b20b (computed, equals its line)
ok fence Q: 253 bytes, 3 lines, sha256 2709f24f85a902476857f171bd5bef579efabd520255ee42215d08d3ad02bfd0 (computed, equals its line)
ok fence R: 130 bytes, 2 lines, sha256 7445f0bb08f8ef4a1e3a866993d90306603301e53aa19acca58a2b97303f4938 (computed, equals its line)
ok fence M: 1146 bytes, 6 lines, sha256 62cdba3c8ed30d047988b4317ea9e989b527b51188556273783a43c26c00dc14 (computed, equals its line)
ok fence S0: 308 bytes, 1 lines, sha256 d0c7192edf295cd96d6d6efb39c2f37a4de739c03dd80afadb1f6ac9e3c7fb9b (computed, equals its line)
ok fence S1: 243 bytes, 1 lines, sha256 a2908e8b59181bc049647dc6f14084caf2e30c008a934cf03d44ebc70c2600a9 (computed, equals its line)
ok fence S2: 363 bytes, 1 lines, sha256 3c3ef972910b8b5b8b2ae765b9a56cb02db9177819326d326d45c6237e9093db (computed, equals its line)
ok brief figures for B2: 2509 bytes, 6098ee2e70cfd2e96bcd9e008f7c0c4499a2e5ba4e1036b5d289550d86b08cd7
ok brief figures for P: 382 bytes, c655d6ca846bd87cbe0a7bdcd06e5595311809be2944dedbab8ccce33876b20b
ok brief figures for Q: 253 bytes, 2709f24f85a902476857f171bd5bef579efabd520255ee42215d08d3ad02bfd0
ok brief figures for R: 130 bytes, 7445f0bb08f8ef4a1e3a866993d90306603301e53aa19acca58a2b97303f4938
ok brief figures for M: 1146 bytes, 62cdba3c8ed30d047988b4317ea9e989b527b51188556273783a43c26c00dc14
ok brief figures for S0: 308 bytes, d0c7192edf295cd96d6d6efb39c2f37a4de739c03dd80afadb1f6ac9e3c7fb9b
ok brief figures for S1: 243 bytes, a2908e8b59181bc049647dc6f14084caf2e30c008a934cf03d44ebc70c2600a9
ok brief figures for S2: 363 bytes, 3c3ef972910b8b5b8b2ae765b9a56cb02db9177819326d326d45c6237e9093db
ok fence A: 4624 bytes, 1 lines, sha256 a00a0aacc74bf65cb4ce44769013fbc42ea6b3c46b277afdbc9b716bbfbd9fab (computed, equals its line)
ok fence B: 2417 bytes, 1 lines, sha256 f1621260e026e16b532fdab3328a46f18783c70ae99e5493f87eb2ba08abe868 (computed, equals its line)
ok fence C: 2368 bytes, 1 lines, sha256 8c2843cc87185237d1dab19be443209aea3923f7484ec9a10314e4d6f690829c (computed, equals its line)
ok fence D: 1117 bytes, 1 lines, sha256 4a236019a68571d15e9e9f63b65042f9f55a88964676a361a47fcd2087f028d1 (computed, equals its line)
ok fence E: 2065 bytes, 8 lines, sha256 02fc21e641c7b647061c7eda8f62a0410293aec04ead801af2acf3846d5e107b (computed, equals its line)
ok ruling-14 fence B: 2417 bytes, f1621260e026e16b532fdab3328a46f18783c70ae99e5493f87eb2ba08abe868
occurrences of fence B as a whole line: 1
ok read-back equals built bytes: 362176 bytes, sha256 99e0dbda37051e8e8402f7fe574bf7d418ab7fa5c865ee07446fc5d21a4f8d24
replaced line 642 of KNOWN-LIMITATIONS.md (2416 chars old, 2508 chars new)
exit=0
````

### w-03-corr.mjs (8161 bytes, sha256 7195566b37fc5be25f79d7446d1ef34f133ff99d5d00fc4e8fd694eadced69e4)

````text
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';

const W = 'D:/wt/i90-build-1220';
const P15 = 'state/directives/2026-12-20-advisor-ruling-adv-2026-12-20-15-item-90s-build-gates-taken-fence-b2-draft-11-item-3-unchanged-the-corrections-and-amendment-8.md';
const sha = (b) => createHash('sha256').update(b).digest('hex');
const die = (m) => { console.log('FAIL: ' + m); process.exit(1); };
const git = (...a) => execFileSync('git', ['-C', W, ...a], { maxBuffer: 1 << 26 });

function fences(buf) {
  const lines = buf.toString('utf8').split('\n');
  const out = {};
  for (let i = 0; i < lines.length; i++) {
    const m = /^Fence (\S+) \((\d+) lines?, (\d+) bytes, sha256 ([0-9a-f]{64})\):$/.exec(lines[i]);
    if (!m) continue;
    let j = i + 1;
    while (j < lines.length && lines[j] !== '```text') j++;
    let k = j + 1;
    while (k < lines.length && lines[k] !== '```') k++;
    const body = lines.slice(j + 1, k).join('\n') + '\n';
    const b = Buffer.from(body, 'utf8');
    if (b.length !== +m[3]) die(`fence ${m[1]} bytes`);
    if (body.split('\n').length - 1 !== +m[2]) die(`fence ${m[1]} lines`);
    if (sha(b) !== m[4]) die(`fence ${m[1]} sha`);
    console.log(`ok fence ${m[1]}: ${b.length} bytes, ${m[2]} lines, sha256 ${m[4]} (computed, equals its line)`);
    out[m[1]] = body;
  }
  return out;
}

const F = fences(git('show', 'origin/main:' + P15));
const want = { B2: [2509, '6098ee2e70cfd2e96bcd9e008f7c0c4499a2e5ba4e1036b5d289550d86b08cd7'], P: [382, 'c655d6ca846bd87cbe0a7bdcd06e5595311809be2944dedbab8ccce33876b20b'], Q: [253, '2709f24f85a902476857f171bd5bef579efabd520255ee42215d08d3ad02bfd0'], R: [130, '7445f0bb08f8ef4a1e3a866993d90306603301e53aa19acca58a2b97303f4938'], M: [1146, '62cdba3c8ed30d047988b4317ea9e989b527b51188556273783a43c26c00dc14'], S0: [308, 'd0c7192edf295cd96d6d6efb39c2f37a4de739c03dd80afadb1f6ac9e3c7fb9b'], S1: [243, 'a2908e8b59181bc049647dc6f14084caf2e30c008a934cf03d44ebc70c2600a9'], S2: [363, '3c3ef972910b8b5b8b2ae765b9a56cb02db9177819326d326d45c6237e9093db'] };
const ids = Object.keys(F);
if (ids.join(',') !== Object.keys(want).join(',')) die('fence ids/order: ' + ids.join(','));
for (const id of ids) {
  const b = Buffer.from(F[id]);
  if (b.length !== want[id][0] || sha(b) !== want[id][1]) die('brief figures for ' + id);
  console.log(`ok brief figures for ${id}`);
}

const rd = (p) => {
  const buf = fs.readFileSync(W + '/' + p);
  if (buf.includes(13)) die(p + ' holds a CR byte');
  return buf.toString('utf8');
};
const out = {}; // path -> new text
const lns = (t) => t.slice(0, -1).split('\n'); // fence lines
const trimS = (l) => l.replace(/^ +/, '');
const show = (what, text) => console.log(`REPLACED OLD TEXT (${what}):\n<<<\n${text}\n>>>`);

// item 4 and 5: stream.rs
{
  const p = 'engine/src/stream.rs';
  let L = rd(p).split('\n');
  const a = L.map((l, i) => (trimS(l).startsWith('// The float-filter setting and, where they are made') ? i : -1)).filter((i) => i >= 0);
  if (a.length !== 1) die('item 4 start occurs ' + a.length);
  const i = a[0];
  for (const d of [0, 1, 2]) if (!trimS(L[i + d]).startsWith('//')) die('item 4 line ' + d + ' not a comment');
  if (trimS(L[i + 3]).startsWith('//')) die('item 4 line after is a comment');
  show('stream.rs item 4', L.slice(i, i + 3).join('\n'));
  L.splice(i, 3, ...lns(F.P));
  const b = L.map((l, k) => (/^\s*\/\/\/ \(`q\.bbox` is `Some`\)/.test(l) ? k : -1)).filter((k) => k >= 0);
  if (b.length !== 1) die('item 5 occurs ' + b.length);
  show('stream.rs item 5', L[b[0]]);
  L.splice(b[0], 1, ...lns(F.Q));
  out[p] = L.join('\n');
}
// item 6
{
  const p = 'engine/tests/nan_box_area_rows.rs';
  const L = rd(p).split('\n');
  const a = L.map((l, i) => (l.startsWith('//! producer, on one open dataset per test') ? i : -1)).filter((i) => i >= 0);
  if (a.length !== 1) die('item 6 occurs ' + a.length);
  show('nan_box_area_rows.rs item 6', L[a[0]]);
  L.splice(a[0], 1, ...lns(F.R));
  out[p] = L.join('\n');
}
// item 7
{
  const p = 'kernel/tests/nan_box_area_cost.rs';
  const sib = rd('kernel/tests/nan_box_area_rows_skp.rs').split('\n');
  const head3 = sib.slice(0, 3);
  if (!(head3[0].startsWith('//') && head3[1].startsWith('//') && head3[2] === '')) die('sibling first three lines not //, //, empty');
  const t = rd(p);
  const first = t.split('\n')[0];
  if (first === head3[0]) die('harness first line is the sibling first line');
  const hdr = head3.join('\n') + '\n';
  console.log(`header: 3 lines, ${Buffer.byteLength(hdr)} bytes, sha256 ${sha(Buffer.from(hdr))} (text withheld: line 2 holds a person's name)`);
  for (let k = 0; k < 3; k++) console.log(`  header line ${k + 1}: ${Buffer.byteLength(head3[k] + '\n')} bytes incl LF, sha256 ${sha(Buffer.from(head3[k] + '\n'))}`);
  out[p] = hdr + t;
}
// item 8
{
  const p = 'kernel/RESULTS.md';
  const L = rd(p).split('\n');
  const h = L.map((l, i) => (l === '## Item 90, R6' || l.startsWith('## Item 90, R6') ? i : -1)).filter((i) => i >= 0);
  console.log('heading lines starting "## Item 90, R6": ' + h.length);
  const exact = L.map((l, i) => (l.startsWith('## Item 90, R6') ? i : -1)).filter((i) => i >= 0);
  if (exact.length !== 1) die('heading line occurs ' + exact.length + ' (headings beginning so: ' + h.length + ')');
  const s = exact[0];
  let e = L.length;
  for (let i = s + 1; i < L.length; i++) if (/^## /.test(L[i])) { e = i; break; }
  console.log(`entry spans lines ${s + 1} to ${e} of kernel/RESULTS.md`);
  const inEntry = (pred) => { const r = []; for (let i = s + 1; i < e; i++) if (pred(L[i])) r.push(i); return r; };
  // S0
  const h0 = inEntry((l) => l.includes('Harness:'));
  const total = h0.reduce((n, i) => n + (L[i].split('Harness:').length - 1), 0);
  if (h0.length !== 1 || total !== 1) die('S0 "Harness:" occurs ' + total);
  const li = h0[0];
  const st = L[li].indexOf('Harness:');
  const endTok = 'in both builds.';
  const en = L[li].indexOf(endTok, st);
  if (en < 0) die('S0 end not within the line');
  const old0 = L[li].slice(st, en + endTok.length);
  show('RESULTS.md S0', old0);
  L[li] = L[li].slice(0, st) + F.S0.slice(0, -1) + L[li].slice(en + endTok.length);
  // S1, S2 (line count unchanged by S0)
  for (const [id, pre] of [['S1', "docs/08's first-pixels line"], ['S2', "The form's section 2.4"]]) {
    const r = inEntry((l) => l.startsWith(pre));
    if (r.length !== 1) die(id + ' start occurs ' + r.length);
    const i = r[0];
    if (L[i + 1] !== '') die(id + ' line after is not empty');
    if (!L[i + 2].startsWith('> ')) die(id + ' third line does not begin "> "');
    show('RESULTS.md ' + id, L.slice(i, i + 3).join('\n'));
    L.splice(i, 3, F[id].slice(0, -1));
    e -= 2;
  }
  out[p] = L.join('\n');
}

for (const [p, text] of Object.entries(out)) {
  const built = Buffer.from(text, 'utf8');
  fs.writeFileSync(W + '/' + p, built);
  const back = fs.readFileSync(W + '/' + p);
  if (Buffer.compare(back, built) !== 0) die('read-back differs for ' + p);
  console.log(`ok read-back equals built bytes: ${p}, ${back.length} bytes, sha256 ${sha(back)}`);
}

// no compiled line changed
const d = git('diff', '-U0', '--', 'engine/src/stream.rs', 'engine/tests/nan_box_area_rows.rs', 'kernel/tests/nan_box_area_cost.rs').toString('utf8').split('\n');
let changed = 0;
for (const l of d) {
  if (l.startsWith('+++') || l.startsWith('---')) continue;
  if (l[0] !== '+' && l[0] !== '-') continue;
  changed++;
  const c = l.slice(1);
  if (!(c === '' || trimS(c).startsWith('//'))) die('a compiled line changed: ' + l);
}
console.log(`ok every one of ${changed} added or removed lines of the three .rs files is empty or begins with // after spaces`);

const ns = git('diff', '--numstat').toString('utf8').trim().split('\n').sort();
console.log('numstat:\n' + ns.join('\n'));
const files = ns.map((l) => l.split('\t')[2]).sort().join(',');
const wf = ['engine/src/stream.rs', 'engine/tests/nan_box_area_rows.rs', 'kernel/RESULTS.md', 'kernel/tests/nan_box_area_cost.rs'].join(',');
if (files !== wf) die('numstat files: ' + files);
console.log('ok numstat names exactly the four files');
process.exit(0);
````

### w-03-corr.txt (3939 bytes, sha256 6090a03202d61cc29cd9807ef82efd130c42f42a5f67fa2bbc14d6d190baa9b5)

````text
ok fence B2: 2509 bytes, 1 lines, sha256 6098ee2e70cfd2e96bcd9e008f7c0c4499a2e5ba4e1036b5d289550d86b08cd7 (computed, equals its line)
ok fence P: 382 bytes, 4 lines, sha256 c655d6ca846bd87cbe0a7bdcd06e5595311809be2944dedbab8ccce33876b20b (computed, equals its line)
ok fence Q: 253 bytes, 3 lines, sha256 2709f24f85a902476857f171bd5bef579efabd520255ee42215d08d3ad02bfd0 (computed, equals its line)
ok fence R: 130 bytes, 2 lines, sha256 7445f0bb08f8ef4a1e3a866993d90306603301e53aa19acca58a2b97303f4938 (computed, equals its line)
ok fence M: 1146 bytes, 6 lines, sha256 62cdba3c8ed30d047988b4317ea9e989b527b51188556273783a43c26c00dc14 (computed, equals its line)
ok fence S0: 308 bytes, 1 lines, sha256 d0c7192edf295cd96d6d6efb39c2f37a4de739c03dd80afadb1f6ac9e3c7fb9b (computed, equals its line)
ok fence S1: 243 bytes, 1 lines, sha256 a2908e8b59181bc049647dc6f14084caf2e30c008a934cf03d44ebc70c2600a9 (computed, equals its line)
ok fence S2: 363 bytes, 1 lines, sha256 3c3ef972910b8b5b8b2ae765b9a56cb02db9177819326d326d45c6237e9093db (computed, equals its line)
ok brief figures for B2
ok brief figures for P
ok brief figures for Q
ok brief figures for R
ok brief figures for M
ok brief figures for S0
ok brief figures for S1
ok brief figures for S2
REPLACED OLD TEXT (stream.rs item 4):
<<<
    // The float-filter setting and, where they are made, the NaN check and the RESET, when the
    // filter names a float column not known to hold no NaN (section 2.4); `AREA_SETTING_SET` when
    // the statement carries an area and that setting is not made; nothing at all otherwise.
>>>
REPLACED OLD TEXT (stream.rs item 5):
<<<
    /// (`q.bbox` is `Some`), so that a statement with an area also runs under `AREA_SETTING_SET`.
>>>
REPLACED OLD TEXT (nan_box_area_rows.rs item 6):
<<<
//! producer, on one open dataset per test, so a later stream runs on a reused connection.
>>>
header: 3 lines, 121 bytes, sha256 ae98c81bc34ef128fa23ed5a77fce6099da8006860696ec7b98538e6dd34878c (text withheld: line 2 holds a person's name)
  header line 1: 46 bytes incl LF, sha256 3f2a187fdf27c9b36f7e45dc207dd01aa40cec322e697f37ce0f413003e19363
  header line 2: 74 bytes incl LF, sha256 4b8119b3c6724befaa1587311f6ba3deebd618714bbc6e58e84ba771986a4083
  header line 3: 1 bytes incl LF, sha256 01ba4719c80b6fe911b091a7c05124b64eeece964e09c058ef8f9805daca546b
heading lines starting "## Item 90, R6": 1
entry spans lines 4941 to 4983 of kernel/RESULTS.md
REPLACED OLD TEXT (RESULTS.md S0):
<<<
Harness: `kernel/tests/nan_box_area_cost.rs`, sha256 `0ece806215cf82aa93420f61e686e2b328d1d696b5b30f5b528145929e2e4446` after formatting, the same bytes in both builds.
>>>
REPLACED OLD TEXT (RESULTS.md S1):
<<<
docs/08's first-pixels line (line 6 of docs/08_Testing.md), docs/08's words:

> - First pixels < 100 ms after query start (06)
>>>
REPLACED OLD TEXT (RESULTS.md S2):
<<<
The form's section 2.4, second sentence, the form's words:

> For every stream with an area, `AREA_SETTING_SET` falls between the `PRODUCER_STARTED` and `SQL_PREPARED` marks, inside `SPAN_STATEMENT_PREPARE`.
>>>
ok read-back equals built bytes: engine/src/stream.rs, 250118 bytes, sha256 80b05d69f52178e5ca5cf41ee6a83052f194297dd28fc3327ebf1b28b20b1687
ok read-back equals built bytes: engine/tests/nan_box_area_rows.rs, 28353 bytes, sha256 cbb8ac95d32207ef0aa45cedbaec663f5ee5c89bb579261b84622313ba15e8b1
ok read-back equals built bytes: kernel/tests/nan_box_area_cost.rs, 9023 bytes, sha256 b31bf090e652272b05ebd7e1659ed1d95f474a7f184bcbf63dc9ebb7318c9bbf
ok read-back equals built bytes: kernel/RESULTS.md, 374110 bytes, sha256 f6caea64ae60274405d2479771561bcb588ff726f9fb9b417c77aa8cb97633ba
ok every one of 15 added or removed lines of the three .rs files is empty or begins with // after spaces
numstat:
2	1	engine/tests/nan_box_area_rows.rs
3	0	kernel/tests/nan_box_area_cost.rs
3	7	kernel/RESULTS.md
6	3	engine/src/stream.rs
ok numstat names exactly the four files
exit=0
````

## Commit 1's difference, by `git show --format= b2346392e20093ede7c888aaccaced34f945746c`

````diff
diff --git a/KNOWN-LIMITATIONS.md b/KNOWN-LIMITATIONS.md
index d2978a541..b09563c7a 100644
--- a/KNOWN-LIMITATIONS.md
+++ b/KNOWN-LIMITATIONS.md
@@ -639,7 +639,7 @@ header above describes. They move into the next release's list when that release
     A GeoParquet file can store a bounding box for each row, in the columns its `covering.bbox` names. The map loads what is in view one area at a time, and an export with **Current view** chosen reads one area, the extent given in the row-scope line of the Export section's summary. Each of these reads only the rows whose stored box meets its area, and the app does not check a stored box against its feature, when the file is opened or later. A feature whose stored box is missing, or has one of its four values missing, is left out of every such area. A feature whose stored box is the wrong way round in one direction, its smallest x larger than its largest x or the same for y, is left out of every area that does not hold, in that direction, the whole span between its two stored values; where those values are the feature's own, swapped, that is every area that does not hold the whole feature in that direction. On `main`, a feature whose stored smallest x or smallest y is not a number is left out of every such area. The engine has DuckDB make every query that has an area with one step of its planning, `statistics_propagation`, turned off; the four comparisons of a row's stored values with the area's edges then stayed in the query for every area tried, and DuckDB orders a value that is not a number above every number (item 105), so such a row fails the comparison of its smallest value. A feature whose stored largest x or largest y is not a number passes the comparison of that value, and that part is as it was: it can be read for an area it does not meet, as a test of the engine shows, and by the same reading it can be left out of an area it lies in, which no run has shown. Under a filter that item 105 says is decided row by row, the area's comparisons are decided row by row as well: a feature whose stored smallest x or smallest y is not a number is left out as without that filter, and one whose stored largest x or largest y is not a number can be read for an area that it is left out of without that filter, as the engine's tests show for one area. A feature whose stored box does not enclose it, such as a box of four zeros or a box smaller than the feature, is left out of an area that meets the feature but not that box, and is read for an area that meets that box but not the feature. A feature left out of an area is not drawn by that area's load, and an export of the Current view does not carry it. An export of the Current view finds its rows the same way, so it can also carry a feature from outside the extent when that feature is read for an area it does not meet; the only such files exported were ones with a value that is not a number as a stored smallest x, through the kernel and not the app. A feature left out of an area can still be drawn when it is among the up to 10,000 rows the map reads first, from anywhere in the file, after the file is opened or the filter changes; whether it stays drawn after a pan or a zoom has not been tried. Nothing says that a feature was left out: the file opens with no notice, the status line can say *"Showing all features in view. `<N>` features loaded, including any outside the view."*, the row-scope line gives only the extent, and after an export the Rows count is the number of rows the bundle carries. An export with **Whole dataset** chosen reads no area and carries such features. Before this change on `main`, a feature whose stored smallest x or smallest y is not a number was read for an area only when the area met the stored box of every feature in the file, that feature's own included, a value that is not a number counting as no limit on its side; for every other area it was left out, also where it lies in the area. So an export of the Current view made before the change can carry such a feature where one made after it, from the same file and the same extent, does not, and the records of the two bundles name the same operation and the same extent. What is said here of a value that is not a number rests on tests of the engine, of the kernel's query and of an export through the kernel, and on a trial run before the change, all on small files of at most four groups of rows written by the project's own test code, with the DuckDB the app bundles now (v1.5.5); files written by other programs were not tried. The v0.2 branch does not have this change, and the change is in no release. Where item 8 speaks of a feature's bounding box meeting the extent, that is this stored box, and what this item says of a stored value that is not a number holds there too. Item 31 says what happens to a row whose geometry is null.
     *Found 2026-12-16 by a probe of the engine on `main`. The app was not run on such a file.*
     <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in ADV-2026-12-16-08 (item 2), with the sentence on a box the wrong way round corrected in ADV-2026-12-17-12 (item 2) on the reviewer's finding F1, and made for main in ADV-2026-12-17-15 (items 3 and 4) beside ADV-2026-12-17-09 (item 8), on lead-data's draft (state/drafts/2026-12-16-known-limitations-covering-value-fault-on-release-v0-2-lead-data-draft.md), under ADV-2026-12-16-02 part B item 4 and ADV-2026-12-16-03 item 10, for main, with no fix either. The number is 90, after item 87, the last item on main at 0b1d7ee75bf80fec8041bffb2a9282926870c24c; numbers 88 and 89 are placed for other pieces, and this item enters neither. Evidence: the probe's report, state/consults/2026-12-16-covering-value-fault-probe-tester-report.md (files B, A and N, opened through Dataset::open and streamed through stream_with_cancel with ViewportQuery::all and ViewportQuery::viewport, on main at e6f0d36110f50acb81f06ec2f70f9d0aa155db44, with no app); the platform run, state/consults/2026-12-06-platform-run-empty-or-wrong-covering-box.md, a lead, through the kernel's viewport_query on main at 4c949646; lead-data's read, state/consults/2026-12-05-covering-value-lead-rows-a-query-with-an-area-may-never-draw-lead-data-read.md. Where main's code does each clause, at 0b1d7ee75bf80fec8041bffb2a9282926870c24c, by symbol: Dataset::build_sql in engine/src/stream.rs, whose arm for a query with an area appends four comparisons of the covering's paths with the area's edges, bound by produce; stream_with_cancel, stream_projected_with_cancel and StreamPlan::for_publish all plan with IndexUse::Off, so the product reaches the plain scan arm; open_engine_stream in kernel/src/lib.rs (the map's queries) and mintAndStart in frontends/shell/src/streaming/tileViewportStreamManager.ts (each tile's query carries the tile's area); PublishScope::to_query in frontends/shell/src-tauri/src/publish.rs (Current view, a query with the extent; Whole dataset, ViewportQuery::all with no area) and run_inner in kernel/src/publish/mod.rs, which streams through stream_for_publish and counts rows_total; judge_covering and field_path_exists in engine/src/dataset.rs, which judge the covering's names only, and sanity_check, which reads no value under no format rule and otherwise only aggregates (covering_statistics, covering_sample); the clean end passed on by EngineSource::next_into in kernel/src/lib.rs, whose total_batches is None, and StreamStats in engine/src/stream.rs, which counts rows produced and none left out; residencyStatusText in frontends/shell/src/residency/residencyStatus.ts (the within-budget sentence); row_scope_sentence in frontends/shell/src-tauri/src/publish.rs; the summary's Rows in frontends/shell/src/publish/PublishPanel.tsx; issueUntiledQuery in frontends/shell/src/residency/candidateArmSession.ts with UNTILED_FIRST_LOOK_ROW_LIMIT in frontends/shell/src/canvas/tileGridConstants.ts, called with no area by reissueUnrestricted at an open and by applyFilter in frontends/shell/src/App.tsx. The same clause, the same three plans and the same open checks are in that code, and Cargo.lock pins duckdb 1.10505.0 at that commit. The sentence on a feature read for an area that meets its stored box and not the feature rests on the probe's file B, whose row with a box of four zeros was streamed for the area around the origin. The sentence on an export carrying a feature from outside the extent rests on that row and on the probe's file N, whose row with a value that is not a number was streamed for an area it does not meet, both through stream_with_cancel, and on stream_for_publish building its WHERE through the same Dataset::build_sql; it was not run. The sentence on item 8 is the advisor's reading of that item as it stands on main. Not covered: the app was not run on such a file; the probe ran on main at e6f0d36110f50acb81f06ec2f70f9d0aa155db44, an earlier commit, not at 0b1d7ee75bf80fec8041bffb2a9282926870c24c; a stored value that is infinite was not tried; why a value that is not a number is read for some areas and not others was not determined; the publish stream and publish-bundle --bbox were not run and rest on the same Dataset::build_sql; whether a feature the first load drew stays drawn after a pan or a zoom was not traced (the eviction in frontends/shell/src/canvas/tileResidentSet.ts); the recovery query after a refused Apply, which carries the last area, was not traced; whether v0.1.0 does the same was not read. The sentence on a filter that item 105 says is decided row by row is the advisor's, ruled in ADV-2026-12-19-38 for the merge of the piece nan-rows-returned-by-a-greater-than-filter-on-a-float-column, from that piece's form, section 2.10, its item 90 fact; no file with such a stored value was run under such a filter; the deciding probe's summary says of its file N that, in one area's query run with both names forced and no filter, the row with such a value was left out (state/consults/2026-12-19-nan-disabled-optimizers-deciding-probe-tester-report.md), a clause added in ADV-2026-12-19-39 (item 4). -->
-    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in ADV-2026-12-20-14 for the merge of the piece item-90-area-comparisons-a-row-whose-stored-box-holds-nan (governance/forms/engine/NAN-IN-A-STORED-BOX-LEFT-OUT-OF-AN-AREA-FULL-PREREGISTRATION.md): the three sentences that follow the sentence on a box the wrong way round, the sentence on a filter that item 105 says is decided row by row, the clause on which files were exported, and the four sentences from "Before this change" to "in no release". The comment above stands for the item's other sentences and for `main` before this piece. Evidence: the piece's tests, engine/tests/nan_box_area_rows.rs (E1 to E9; E3 for a stored largest value with no filter, E5 for both kinds under a filter on a column that holds NaN) and kernel/tests/nan_box_area_rows_skp.rs (K1 and K4 through the kernel's viewport_query, K2 and K5 through publish_unguarded with a Current view's query, K3 with the Whole dataset's, each bundle's manifest read for its operation and extent), and, for the setting itself, the unit tests beside the code in engine/src/stream.rs; the trial run on `main` before the piece, state/consults/2026-12-20-item-90-nan-box-area-trial-run-tester-report.md, for what was read before the change and for the plans DuckDB printed with and without the setting. Where the code does it, by symbol, in engine/src/stream.rs: AREA_SETTING_SET, the area field of FloatFilter, set by Dataset::float_filter, and prepare_float_filter. The change in what an export of the Current view carries was put to the human as the advisor's draft ADV-2026-12-20-11 (state/consults/2026-12-20-advisor-draft-adv-2026-12-20-11-for-the-humans-approval-item-90s-change-to-what-a-current-view-export-carries-not-the-humans-words.md), and the piece does not merge without the human's approval of it. Not covered: files written by other programs; a file of more than four groups of rows; a stored value that is infinite; the app, publish-bundle and slice-host, none of them run on such a file; the v0.2 branch and v0.1.0, since the trial run and the tests ran on `main` only; a stored largest value that is not a number in an area the feature lies in; a stream whose second setting, made after a check finds no NaN in a filter's column, fails, which then runs under both of item 105's names with no message and which no test reaches. -->
+    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in ADV-2026-12-20-14, with one clause of this comment corrected in ADV-2026-12-20-15, for the merge of the piece item-90-area-comparisons-a-row-whose-stored-box-holds-nan (governance/forms/engine/NAN-IN-A-STORED-BOX-LEFT-OUT-OF-AN-AREA-FULL-PREREGISTRATION.md): the three sentences that follow the sentence on a box the wrong way round, the sentence on a filter that item 105 says is decided row by row, the clause on which files were exported, and the four sentences from "Before this change" to "in no release". The comment above stands for the item's other sentences and for `main` before this piece. Evidence: the piece's tests, engine/tests/nan_box_area_rows.rs (E1 to E9; E3 for a stored largest value with no filter, E5 for both kinds under a filter on a column that holds NaN) and kernel/tests/nan_box_area_rows_skp.rs (K1 and K4 through the kernel's viewport_query, K2 and K5 through publish_unguarded with a Current view's query, K3 with the Whole dataset's; K2's and K5's manifests read for their operation and extent, K3's for its operation), and, for the setting itself, the unit tests beside the code in engine/src/stream.rs; the trial run on `main` before the piece, state/consults/2026-12-20-item-90-nan-box-area-trial-run-tester-report.md, for what was read before the change and for the plans DuckDB printed with and without the setting. Where the code does it, by symbol, in engine/src/stream.rs: AREA_SETTING_SET, the area field of FloatFilter, set by Dataset::float_filter, and prepare_float_filter. The change in what an export of the Current view carries was put to the human as the advisor's draft ADV-2026-12-20-11 (state/consults/2026-12-20-advisor-draft-adv-2026-12-20-11-for-the-humans-approval-item-90s-change-to-what-a-current-view-export-carries-not-the-humans-words.md), and the piece does not merge without the human's approval of it. Not covered: files written by other programs; a file of more than four groups of rows; a stored value that is infinite; the app, publish-bundle and slice-host, none of them run on such a file; the v0.2 branch and v0.1.0, since the trial run and the tests ran on `main` only; a stored largest value that is not a number in an area the feature lies in; a stream whose second setting, made after a check finds no NaN in a filter's column, fails, which then runs under both of item 105's names with no message and which no test reaches. -->
 
 105. **A filter on a column of floating-point numbers that holds NaN counts NaN as larger than every number, and each area then reads the whole file. The v0.2 branch and v0.1.0 do not have this change: there the same filter can return the wrong rows, with no message.**
     A column of 64-bit or 32-bit floating-point numbers can hold NaN, a value that is not a number; for a 64-bit column the Feature tab and the Table show it as `NaN`. On `main`, when a filter names such a column and that column holds NaN in the open file, the engine has DuckDB decide the filter row by row, and DuckDB orders NaN above every number and equal to itself. So `f > 0` and `f > 1e200` keep every NaN row, `f < 0` and `NOT (f > 0)` keep none, and `f <> 1` keeps every one, whichever part of the file a row is stored in. This is DuckDB's rule, not the usual rule for floating-point numbers, under which `f > 0` keeps no NaN row. The price is in reading: for such a filter each area the map loads reads every row of the file, where it otherwise reads only the rows whose stored box meets the area, so a large file can draw more slowly under it; the app was not timed on such a file. A filter whose floating-point columns all hold no NaN in the open file is not decided row by row: its query with no area is made as before, and its query with an area is made as item 90 says every query with an area is, with `statistics_propagation` turned off. To find out, the first filter that names a floating-point column after a file is opened reads that column, the whole of it where it holds no NaN, before its first rows come; the areas loaded together at that moment can each read it, and it is read again after a read that did not finish. This is shown by tests of the engine, two of them through the kernel's query, on files written by the arrow-rs writer and on one written by DuckDB, with `>`, `>=`, `<`, `<=`, `=`, `<>`, `NOT`, a range, a list and a comparison of two columns, with infinite values, with an area that holds every row, an area that holds part of them and a row limit; the app was not run on such a file. Before this change on `main`, and still on the v0.2 branch, the same filter could keep the NaN rows of one part of a file and leave out those of another, with no message: in a file of two groups of rows, `f > 0` left out the NaN row of the group whose largest stored value is below 0 and kept the NaN row of the group whose largest stored value is above 0. The engine built from v0.1.0's source gave those rows too for a 64-bit column, and refused every filter on a 32-bit column. No released installer was run. The change is in no release.
````

## Commit 2's difference, by `git show --format= 27c6416c5f56a9dba498ed363a2b81ff59363cab`, the licence header's second line with the person's name written <owner>

````diff
diff --git a/engine/src/stream.rs b/engine/src/stream.rs
index 482abe43a..a28d12292 100644
--- a/engine/src/stream.rs
+++ b/engine/src/stream.rs
@@ -1441,7 +1441,9 @@ impl Dataset {
     /// file schema does not hold counts as a float column, which fails closed: its check fails at
     /// bind and the stream ends with the check's error. No filter, or a filter naming no float
     /// column, gives an empty `columns` and today's path. Its `area` is whether `q` carries an area
-    /// (`q.bbox` is `Some`), so that a statement with an area also runs under `AREA_SETTING_SET`.
+    /// (`q.bbox` is `Some`), so that a statement with an area also runs with
+    /// `statistics_propagation` off: under `AREA_SETTING_SET`, or under `FLOAT_FILTER_SET` where a
+    /// named float column holds NaN or the setting after the check fails.
     fn float_filter(&self, q: &ViewportQuery) -> FloatFilter {
         let named = q
             .filter
@@ -1983,8 +1985,9 @@ fn produce(
     }
 
     // The float-filter setting and, where they are made, the NaN check and the RESET, when the
-    // filter names a float column not known to hold no NaN (section 2.4); `AREA_SETTING_SET` when
-    // the statement carries an area and that setting is not made; nothing at all otherwise.
+    // filter names a float column not known to hold no NaN (section 2.4), with `AREA_SETTING_SET`
+    // in place of the RESET when the statement carries an area; `AREA_SETTING_SET` alone when the
+    // statement carries an area and no such column is named; nothing at all otherwise.
     prepare_float_filter(conn, path, cancel, float)?;
 
     // A prepare error read under a cancel ends the stream `Cancelled` through `classify`, which
diff --git a/engine/tests/nan_box_area_rows.rs b/engine/tests/nan_box_area_rows.rs
index 50f22b73f..ca5e68767 100644
--- a/engine/tests/nan_box_area_rows.rs
+++ b/engine/tests/nan_box_area_rows.rs
@@ -10,7 +10,8 @@
 //! The files are written here by the arrow-rs writer, which leaves NaN out of a row group's stored
 //! smallest and largest values, one row group per group given, with the covering box of each row
 //! given row by row. Each stream goes through `Dataset::stream_with_cancel`, the engine's own
-//! producer, on one open dataset per test, so a later stream runs on a reused connection.
+//! producer, on one open dataset per file written (`open_file`), so a later stream on that file
+//! runs on a reused connection.
 //!
 //! The expected rows come from DuckDB's own ordering (NaN above every number and equal to NaN)
 //! applied to `build_sql`'s four comparisons, row by row. Where a file's NaN is a stored largest
diff --git a/kernel/RESULTS.md b/kernel/RESULTS.md
index a8615aa0e..558f98558 100644
--- a/kernel/RESULTS.md
+++ b/kernel/RESULTS.md
@@ -4940,7 +4940,7 @@ The span holds the setting, the check, the RESET and the prepare together; the c
 
 ## Item 90, R6: what the area's setting costs (the tester, 2026-12-20)
 
-R6 of the NaN-in-a-stored-box form (`governance/forms/engine/NAN-IN-A-STORED-BOX-LEFT-OUT-OF-AN-AREA-FULL-PREREGISTRATION.md`, section 6 and Amendment 2 item 12), second machine turn. Machine alone: each series ran inside one hold, and the machine's status read "holds none" and "bookings none" just before the first series and just after the last. Release builds. Harness: `kernel/tests/nan_box_area_cost.rs`, sha256 `0ece806215cf82aa93420f61e686e2b328d1d696b5b30f5b528145929e2e4446` after formatting, the same bytes in both builds. The first machine turn's figures are not entered here; they are in the tester's first report, `state/consults/gates/2026-12-20-item-90-area-comparisons-a-row-whose-stored-box-holds-nan-r6-tester-report.md`.
+R6 of the NaN-in-a-stored-box form (`governance/forms/engine/NAN-IN-A-STORED-BOX-LEFT-OUT-OF-AN-AREA-FULL-PREREGISTRATION.md`, section 6 and Amendment 2 item 12), second machine turn. Machine alone: each series ran inside one hold, and the machine's status read "holds none" and "bookings none" just before the first series and just after the last. Release builds. Harness: `kernel/tests/nan_box_area_cost.rs` as commit `fafe33bc5cdc234b05f156f4b24d93457fc515e7` holds it, sha256 `0ece806215cf82aa93420f61e686e2b328d1d696b5b30f5b528145929e2e4446` after formatting, the same bytes in both builds; the file's licence header was added after the run and is not in those bytes. The first machine turn's figures are not entered here; they are in the tester's first report, `state/consults/gates/2026-12-20-item-90-area-comparisons-a-row-whose-stored-box-holds-nan-r6-tester-report.md`.
 
 **The file.** S, `FileId::S` of `kernel/tests/first_batch_factorial.rs`: 100,000 features, 13 row groups, 151629665 bytes, sha256 `fe61e704fcc01d40b0e453d81a4987fc23862dcc38d62bd1f9635d124433ac7a`, the same size and hash as the cost run's S; the harness checks both before it times anything. **The area**, `ViewId::FarQuarter` rebuilt in the harness: xmin 2600000, ymin 1206320, xmax 2606340, ymax 1212660 (metres, the file's own CRS).
 
@@ -4971,12 +4971,8 @@ R6 of the NaN-in-a-stored-box form (`governance/forms/engine/NAN-IN-A-STORED-BOX
 | 4 | after | export_whole_ms | 4991.632 | 5173.305 | 4875.677 | 5222.280 |
 | 4 | after | export_build_millis | 2273.372 | 2370.809 | 2232.755 | 2378.471 |
 
-docs/08's first-pixels line (line 6 of docs/08_Testing.md), docs/08's words:
+These figures are set beside docs/08's first-pixels line (docs/08_Testing.md, section "Performance budgets", its first-pixels bullet; in paraphrase: first pixels in under 100 ms after the query starts), which is cited here and not reproduced.
 
-> - First pixels < 100 ms after query start (06)
-
-The form's section 2.4, second sentence, the form's words:
-
-> For every stream with an area, `AREA_SETTING_SET` falls between the `PRODUCER_STARTED` and `SQL_PREPARED` marks, inside `SPAN_STATEMENT_PREPARE`.
+The form's section 2.4, its second sentence as its Amendment 2 item 8 reads it (paraphrase): the area's SET runs after the `PRODUCER_STARTED` mark and before `SQL_PREPARED`, inside `SPAN_STATEMENT_PREPARE`, for every stream with an area under which `AREA_SETTING_SET` runs, case (c) and case (d) at step 4; both R6 measures carry an area and no filter, case (c).
 
 Nothing is claimed: no docs/08 budget is met or missed by this entry, and no cost or speed is claimed for the setting. A 95th percentile of 31 trials is the 30th value and is a coarse figure. One file, one area, a warm file cache; a larger file and a cold cache are not timed. Each series' log is the tester's own and is not committed.
diff --git a/kernel/tests/nan_box_area_cost.rs b/kernel/tests/nan_box_area_cost.rs
index eff62eb99..00e6972a1 100644
--- a/kernel/tests/nan_box_area_cost.rs
+++ b/kernel/tests/nan_box_area_cost.rs
@@ -1,3 +1,6 @@
+// SPDX-License-Identifier: AGPL-3.0-or-later
+// Copyright (C) 2026 <owner> and the Spatial IDE contributors
+
 //! Item 90's R6: what the area's setting costs, timed on the reference file S, release build.
 //!
 //! `#[ignore]`d: it needs S (`target/slice-evidence/first-batch/parcels-145mb.parquet`, the path
````
