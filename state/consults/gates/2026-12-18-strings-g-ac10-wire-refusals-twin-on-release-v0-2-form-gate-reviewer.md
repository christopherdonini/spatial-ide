VERDICT: PASS WITH NOTES — the wire twin form at a2df5097 (main @ a2df5097c81ce48570750596b5cc96e38666edbb; release/v0.2 @ 270ab47fa7e4cfcdcb601b8c129267860263a945); draft part equal yes; answers carry the ruling yes; facts 4 of 4 confirmed; patch applies at 270ab47f yes; Olds found 9 of 9; News equal 8 of 8; clauses hold 19 of 19; named tests exist 14 of 14; fixtures as stated; ceiling 343 over 13; rules equal, untouched; detail shown other; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) reaches

The gate has no Correctness or Evidence finding, so nothing blocks. There are four Documentation findings, each a must-fix before the merge. They are under FINDINGS, with exact amendment text where the form is the thing to correct.

Names used below: F = a2df5097c81ce48570750596b5cc96e38666edbb, Z = b0340e1dbf83eabb651ad7b92e7ea9b8d9b92b15, V = 270ab47fa7e4cfcdcb601b8c129267860263a945, M = 7789dc3b78f3eb0a1db6f340e566b3f547821476, P = 013e36790825b61c89922756a2af1b6c7be674f3, C = c943ade863a73eb2f14e8adc8f27a17c46036cde. Every file was read as a git object through `git -C D:/wt/read-main-1218r`. Every script and log is in D:/wt-data/wiretwin-formgate-1218/r. Some log lines hold a path, a colon and a line number, which the Cites rule says not to write. Those logs are given as labelled paraphrase tables, never as edited output.

---

## Check 1. The draft part is the draft's

Commands: `git show F:<form>` > r-01-form.md (rc 0); `git show F:<draft>` > r-02-draft.md (rc 0); then `node r-16-check1.mjs r-01-form.md r-02-draft.md` > r-16-check1.log (rc 0).

```js
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const [formPath, draftPath] = process.argv.slice(2);
const form = readFileSync(formPath);
const draft = readFileSync(draftPath);
const h = (b) => createHash('sha256').update(b).digest('hex');
const fs = form.toString('utf8');
const startMark = "## The architect's draft, sections 1 to 10 (byte for byte)\n\n";
const endMark = "\n\n## As ruled by ADV-2026-12-18-11 (the custodian's words, not the human's)\n";
const a = fs.indexOf(startMark);
const b = fs.indexOf(endMark);
if (fs.indexOf(startMark, a + 1) !== -1 || fs.indexOf(endMark, b + 1) !== -1) { console.log('MARK NOT UNIQUE'); process.exit(2); }
if (a < 0 || b < 0) { console.log('MARK NOT FOUND', a, b); process.exit(2); }
// form part: from after start mark (incl blank line) up to and including the newline ending the last line before the blank line
const formPart = Buffer.from(fs.slice(a + startMark.length, b + 1), 'utf8');
const ds = draft.toString('utf8');
const lines = ds.split('\n');
// draft from its third line to end of open point 9
const op9 = lines.findIndex((l) => l.startsWith('9. **The plan node**'));
if (op9 < 0) { console.log('OP9 NOT FOUND'); process.exit(2); }
const draftPart = Buffer.from(lines.slice(2, op9 + 1).join('\n') + '\n', 'utf8');
console.log('draft lines used: 3 to', op9 + 1, 'next line:', JSON.stringify(lines[op9 + 1]));
console.log('form part bytes', formPart.length, 'sha256', h(formPart));
console.log('draft part bytes', draftPart.length, 'sha256', h(draftPart));
console.log(Buffer.compare(formPart, draftPart) === 0 ? 'EQUAL' : 'DIFFER');
console.log('form CR count', [...form].filter((x) => x === 13).length, 'draft CR count', [...draft].filter((x) => x === 13).length);
```

```text
draft lines used: 3 to 425 next line: ""
form part bytes 29780 sha256 9adb9215a7131da606ac2ae966b2ba7633412e05d0d7c99662c6035bc610c60b
draft part bytes 29780 sha256 9adb9215a7131da606ac2ae966b2ba7633412e05d0d7c99662c6035bc610c60b
EQUAL
form CR count 0 draft CR count 0
```

Result: equal, byte for byte (29780 B each).

## Check 2. The answers carry the ruling

I read ADV-2026-12-18-11 (r-08) item by item against the form's section "As ruled by ADV-2026-12-18-11":

- **Item 1:** carried, every condition included: the patch from the first parent to the merge over the 13 paths, exported once with its size and sha256 printed and never edited; `--check` then apply, with no 3-way, no fuzz and no whitespace option; stop and hand back on failure; the worker's own commit, with nothing of main picked or merged; §4.4 and step 3 stay.
- **Item 2:** carried. The date comes from the clock at the commit and is set by script after the apply. Port equality excepts that span alone and names it. Main keeps its own line at the post-tag merge, with a note on that node.
- **Item 3:** carried, and answer 3 names main's form by path.
- **Item 4:** carried: may-not-claim, OP-1, ADV-2026-12-17-54 item 3 standing, gates naming the places, the reading and the ledger line. Answer 4 lists the Console's row and the Table tab, which are the ruling's own two. Check 11 finds three more places (finding D-1). That does not depart from the ruling.
- **Items 5 to 8:** carried.
- **Item 9:** carried, and the stated fact is confirmed below.
- **Item 10:** carried.
- **Item 11:** carried, and the stated facts are confirmed below.

No departure.

Facts, by command, logged to r-17-check2-facts.log (outer rc 0):

```text
--- M parents
013e36790825b61c89922756a2af1b6c7be674f3
53e454b6fd8165a74c01754b3bbc1ef0e84411d6
rc=0
--- numstat P M
127	30	engine/src/attributes.rs
2	0	engine/tests/b1_projection_hostile_names.rs
6	6	kernel/src/skp.rs
153	1	kernel/tests/skp_projection.rs
2	0	protocol/skp/SKP-V0.md
1	1	protocol/skp/tests/data/v0-error-projection_column_duplicated.json
1	1	protocol/skp/tests/data/v0-error-projection_column_is_geometry.json
1	1	protocol/skp/tests/data/v0-error-projection_column_is_identity.json
1	1	protocol/skp/tests/data/v0-error-projection_column_name_not_addressable.json
1	1	protocol/skp/tests/data/v0-error-projection_column_unknown.json
1	1	protocol/skp/tests/data/v0-error-projection_empty_list.json
1	1	protocol/skp/tests/data/v0-error-projection_too_many_columns.json
1	1	protocol/skp/tests/data/v0-error-projection_type_not_admitted.json
rc=0
--- stat bb02 V engine kernel protocol
rc=0
--- PR443 files
KNOWN-LIMITATIONS.md
frontends/shell/MANUAL-WALKTHROUGH.md
frontends/shell/src/App.selection.test.tsx
frontends/shell/src/feature/OpenDuringExportAsk.tsx
rc=0
--- PR446 files
frontends/shell/src/project/reopenNotices.ts
rc=0
--- subjects
a781fc0607e059db731933b2853c2363da7669fc 883e2ce6c968d06f865e9ff0dc965272580e76be 70414feef3ca998a6b0dd746bd14def2b8c0c186 Merge pull request #443 from <user>/cut/strings-n2-the-ask-while-an-export-runs
f579d2462419c5809cfb867bb453b134ba190b09 6f6e31f794c920c47f2f284cb206ab6ce0619892 c4c2b9e132054d80cc94ca0b1eecb037833f645b Merge pull request #446 from <user>/cut/strings-3-and-19-on-main
270ab47fa7e4cfcdcb601b8c129267860263a945 bb02c0390837c99e6bdeff5b9cbea300456832f0 cd75d7b7d0172e70c92dd3b7f5ed68537a57930e Merge pull request #445 from <user>/cut/strings-block-v-the-twenty-marks-twin-on-release-v0-2
```

The numstat sum, by awk over the same diff:

```text
13 298 45 343
```

- **Fact 1:** P is M's first parent. Confirmed.
- **Fact 2:** 13 files, 298 in and 45 out. Confirmed.
- **Fact 3:** the stat from bb02c039 to V over engine, kernel and protocol is empty. Confirmed. V's first parent is bb02c039, the merge of PR 445.
- **Fact 4:** PR 443's 4 files and PR 446's 1 file share no path with the 13. Confirmed.

Answer 11's description is also right: KNOWN-LIMITATIONS.md plus three files under frontends/shell/, and one file under frontends/shell/. PR 445's own files (`git diff --name-only V^1 V`) are 7, all under frontends/shell/.

## Check 3. The port applies

Commands:
- `git -C … diff --name-only P M` > r-18-paths.txt (rc 0).
- `git -C … diff P M -- <the 13 paths>` > r-19-pr444-net.patch (rc 0).
- `wc -c`: 29787 B.
- `sha256sum`: 066215adb84459a3b7fc6178ade487d03ad7ead993f039f855aab210dd5b14ca.
- `cmp` against the unrestricted `git diff P M`: rc 0, identical.
- The architect's D:/wt-data/twin-wire-1218/ref/pr444-net.diff has the same sha256, 066215ad….

Then, logged to r-20-check3.log (outer rc 0):

```text
--- read-tree
rc=0
--- apply --cached --check
rc=0
--- apply --cached --check -v
Checking patch engine/src/attributes.rs...
Hunk #6 succeeded at 1080 (offset -15 lines).
Checking patch engine/tests/b1_projection_hostile_names.rs...
Checking patch kernel/src/skp.rs...
Hunk #1 succeeded at 1778 (offset -117 lines).
Hunk #2 succeeded at 1870 (offset -117 lines).
Checking patch kernel/tests/skp_projection.rs...
Checking patch protocol/skp/SKP-V0.md...
Hunk #1 succeeded at 1263 (offset -68 lines).
Checking patch protocol/skp/tests/data/v0-error-projection_column_duplicated.json...
Checking patch protocol/skp/tests/data/v0-error-projection_column_is_geometry.json...
Checking patch protocol/skp/tests/data/v0-error-projection_column_is_identity.json...
Checking patch protocol/skp/tests/data/v0-error-projection_column_name_not_addressable.json...
Checking patch protocol/skp/tests/data/v0-error-projection_column_unknown.json...
Checking patch protocol/skp/tests/data/v0-error-projection_empty_list.json...
Checking patch protocol/skp/tests/data/v0-error-projection_too_many_columns.json...
Checking patch protocol/skp/tests/data/v0-error-projection_type_not_admitted.json...
rc=0
```

The commands were run with `GIT_INDEX_FILE=D:/wt-data/wiretwin-formgate-1218/r/r-idx`, then `read-tree V`, then `apply --cached --check`.

Result: the patch applies with no 3-way, no fuzz and no whitespace option. Only line offsets occur, and those are not fuzz: each hunk's context matched exactly.

Extra prediction of the form's §4.4 step 3. This is my own script and goes beyond the brief; it reads only, and writes only into my folder. r-44 applies the patch in memory to each file at V, with exact context and offsets allowed. Then `git diff --no-index` compares the V file with the result.

```js
// Applies the exported patch to each of the 13 files at V in memory (exact context, offsets allowed, no fuzz),
// writes the V file and the result into this folder, so that `git diff --no-index` can read the pair.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
const [repo, V, patchPath, outDir] = process.argv.slice(2);
mkdirSync(outDir, { recursive: false });
const patch = readFileSync(patchPath, 'utf8').split('\n');
const files = [];
let cur = null, hunk = null;
for (const l of patch) {
  if (l.startsWith('diff --git ')) { cur = { path: l.split(' b/')[1], hunks: [] }; files.push(cur); hunk = null; continue; }
  if (!cur) continue;
  if (l.startsWith('@@')) { const m = l.match(/^@@ -(\d+)(?:,\d+)? \+(\d+)/); hunk = { oldStart: +m[1], old: [], neu: [] }; cur.hunks.push(hunk); continue; }
  if (!hunk) continue;
  if (l.startsWith(' ')) { hunk.old.push(l.slice(1)); hunk.neu.push(l.slice(1)); }
  else if (l.startsWith('-')) hunk.old.push(l.slice(1));
  else if (l.startsWith('+')) hunk.neu.push(l.slice(1));
  else if (l.startsWith('\\')) { /* no newline marker */ }
}
let i = 0;
for (const f of files) {
  i++;
  const text = execFileSync('git', ['-C', repo, 'show', `${V}:${f.path}`], { encoding: 'utf8', maxBuffer: 1 << 26 });
  const lines = text.split('\n');
  let shift = 0; const report = [];
  for (const [k, hk] of f.hunks.entries()) {
    const want = hk.oldStart - 1 + shift;
    const matchAt = (p) => hk.old.every((x, j) => lines[p + j] === x);
    let found = -1;
    for (let d = 0; d < lines.length; d++) { if (want - d >= 0 && matchAt(want - d)) { found = want - d; break; } if (want + d < lines.length && matchAt(want + d)) { found = want + d; break; } }
    if (found < 0) { report.push(`hunk ${k + 1} NOT FOUND`); continue; }
    report.push(`hunk ${k + 1} at ${found + 1} (offset ${found + 1 - hk.oldStart - shift + shift})`);
    lines.splice(found, hk.old.length, ...hk.neu);
    shift += hk.neu.length - hk.old.length;
  }
  const base = `${outDir}/f${String(i).padStart(2, '0')}`;
  writeFileSync(`${base}-v.txt`, text);
  writeFileSync(`${base}-patched.txt`, lines.join('\n'));
  console.log(`f${String(i).padStart(2, '0')} ${f.path}: ${report.join('; ')}`);
}
```

r-44-portsim.log (rc 0). The "offset" it prints is measured in the already-shifted file, an artifact of my print. The positions agree with git's: 1080, 1778, 1870, 1263.

```text
f01 engine/src/attributes.rs: hunk 1 at 197 (offset 0); hunk 2 at 244 (offset 15); hunk 3 at 281 (offset 25); hunk 4 at 429 (offset 46); hunk 5 at 503 (offset 46); hunk 6 at 1080 (offset 33)
f02 engine/tests/b1_projection_hostile_names.rs: hunk 1 at 411 (offset 0)
f03 kernel/src/skp.rs: hunk 1 at 1778 (offset -117); hunk 2 at 1870 (offset -117)
f04 kernel/tests/skp_projection.rs: hunk 1 at 26 (offset 0); hunk 2 at 708 (offset 0)
f05 protocol/skp/SKP-V0.md: hunk 1 at 1263 (offset -68)
f06 protocol/skp/tests/data/v0-error-projection_column_duplicated.json: hunk 1 at 1 (offset 0)
f07 protocol/skp/tests/data/v0-error-projection_column_is_geometry.json: hunk 1 at 1 (offset 0)
f08 protocol/skp/tests/data/v0-error-projection_column_is_identity.json: hunk 1 at 1 (offset 0)
f09 protocol/skp/tests/data/v0-error-projection_column_name_not_addressable.json: hunk 1 at 1 (offset 0)
f10 protocol/skp/tests/data/v0-error-projection_column_unknown.json: hunk 1 at 1 (offset 0)
f11 protocol/skp/tests/data/v0-error-projection_empty_list.json: hunk 1 at 1 (offset 0)
f12 protocol/skp/tests/data/v0-error-projection_too_many_columns.json: hunk 1 at 1 (offset 0)
f13 protocol/skp/tests/data/v0-error-projection_type_not_admitted.json: hunk 1 at 1 (offset 0)
```

```js
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
const [patchPath, simDir] = process.argv.slice(2);
const h = (s) => createHash('sha256').update(Buffer.from(s, 'utf8')).digest('hex');
const patch = readFileSync(patchPath, 'utf8').split('\n');
const per = []; let cur = null;
for (const l of patch) {
  if (l.startsWith('diff --git ')) { cur = { path: l.split(' b/')[1], pm: [] }; per.push(cur); continue; }
  if (!cur || l.startsWith('---') || l.startsWith('+++')) continue;
  if (l.startsWith('+') || l.startsWith('-')) cur.pm.push(l);
}
per.forEach((f, i) => {
  const base = `${simDir}/f${String(i + 1).padStart(2, '0')}`;
  const r = spawnSync('git', ['diff', '--no-index', '--no-color', '--no-ext-diff', `${base}-v.txt`, `${base}-patched.txt`], { encoding: 'utf8', maxBuffer: 1 << 26 });
  const pm = r.stdout.split('\n').filter((l) => (l.startsWith('+') || l.startsWith('-')) && !l.startsWith('---') && !l.startsWith('+++'));
  const a = f.pm.join('\n') + '\n', b = pm.join('\n') + '\n';
  console.log(`${a === b ? 'EQUAL ' : 'DIFFER'} ${f.path}: PR444 ${f.pm.length} lines ${Buffer.byteLength(a)} B ${h(a).slice(0, 16)} | branch ${pm.length} lines ${Buffer.byteLength(b)} B ${h(b).slice(0, 16)} (git diff rc ${r.status})`);
});
```

r-45-porteq.log (rc 0):

```text
EQUAL  engine/src/attributes.rs: PR444 157 lines 8895 B ef2acdc609a3f398 | branch 157 lines 8895 B ef2acdc609a3f398 (git diff rc 1)
EQUAL  engine/tests/b1_projection_hostile_names.rs: PR444 2 lines 62 B aebc45cea2211b77 | branch 2 lines 62 B aebc45cea2211b77 (git diff rc 1)
EQUAL  kernel/src/skp.rs: PR444 12 lines 1101 B 63354e77aad9fa09 | branch 12 lines 1101 B 63354e77aad9fa09 (git diff rc 1)
EQUAL  kernel/tests/skp_projection.rs: PR444 154 lines 6868 B aeaddeec7427542c | branch 154 lines 6868 B aeaddeec7427542c (git diff rc 1)
EQUAL  protocol/skp/SKP-V0.md: PR444 2 lines 650 B 50a23282f201441e | branch 2 lines 650 B 50a23282f201441e (git diff rc 1)
EQUAL  protocol/skp/tests/data/v0-error-projection_column_duplicated.json: PR444 2 lines 169 B d872960c8cb2167d | branch 2 lines 169 B d872960c8cb2167d (git diff rc 1)
EQUAL  protocol/skp/tests/data/v0-error-projection_column_is_geometry.json: PR444 2 lines 225 B 153ad167b306a04a | branch 2 lines 225 B 153ad167b306a04a (git diff rc 1)
EQUAL  protocol/skp/tests/data/v0-error-projection_column_is_identity.json: PR444 2 lines 266 B 52a60cbafee63575 | branch 2 lines 266 B 52a60cbafee63575 (git diff rc 1)
EQUAL  protocol/skp/tests/data/v0-error-projection_column_name_not_addressable.json: PR444 2 lines 518 B a1104afbaad13d69 | branch 2 lines 518 B a1104afbaad13d69 (git diff rc 1)
EQUAL  protocol/skp/tests/data/v0-error-projection_column_unknown.json: PR444 2 lines 219 B 9674d05e732501ae | branch 2 lines 219 B 9674d05e732501ae (git diff rc 1)
EQUAL  protocol/skp/tests/data/v0-error-projection_empty_list.json: PR444 2 lines 248 B d506eb3a604270fb | branch 2 lines 248 B d506eb3a604270fb (git diff rc 1)
EQUAL  protocol/skp/tests/data/v0-error-projection_too_many_columns.json: PR444 2 lines 183 B 7273c74b3c21594e | branch 2 lines 183 B 7273c74b3c21594e (git diff rc 1)
EQUAL  protocol/skp/tests/data/v0-error-projection_type_not_admitted.json: PR444 2 lines 457 B 220f279f9467986f | branch 2 lines 457 B 220f279f9467986f (git diff rc 1)
```

So port equality is predicted EQUAL for 13 of 13 before the date edit. Git's diff on the branch aligns the same way as on main. A git diff exits 1 when it finds differences, which is expected here.

## Check 4. Each Old on the branch

The script reads main's form at M (r-04). It takes each fenced "Old, verbatim" block of §0.2 and the X17 Old of §2.2, strips the 2-space list indent, and counts whole-block occurrences in the named file at V, C and M. It then runs `git grep -F -l` on each Old's key line over the whole tree, excluding state/, governance/, site/ and spikes/. `node r-21-check4.mjs <repo> r-04-mainform.md V C M` > r-21-check4.log (rc 0).

```js
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
const [repo, mainForm, ...revs] = process.argv.slice(2);
const git = (args) => execFileSync('git', ['-C', repo, ...args], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
const h = (s) => createHash('sha256').update(Buffer.from(s, 'utf8')).digest('hex');
const lines = readFileSync(mainForm, 'utf8').split('\n');
const olds = [];
for (let i = 0; i < lines.length; i++) {
  const l = lines[i];
  if (/^- Old, verbatim/.test(l) || /^- The X17 comment changes\. Its Old, verbatim/.test(l)) {
    let j = i + 1;
    while (!/^  ```text$/.test(lines[j])) j++;
    let k = j + 1;
    const body = [];
    while (!/^  ```$/.test(lines[k])) { body.push(lines[k].startsWith('  ') ? lines[k].slice(2) : lines[k]); k++; }
    const file = /kernel\/src\/skp\.rs/.test(l) || /X17/.test(l) ? 'kernel/src/skp.rs' : 'engine/src/attributes.rs';
    olds.push({ formLine: i + 1, file, body });
  }
}
console.log('Old blocks found in main form:', olds.length);
for (const rev of revs) {
  console.log('=== at', rev);
  for (const o of olds) {
    const text = git(['show', `${rev}:${o.file}`]);
    const block = o.body.join('\n') + '\n';
    let n = 0, p = -1, at = [];
    while ((p = text.indexOf(block, p + 1)) !== -1) { n++; at.push(text.slice(0, p).split('\n').length); }
    const key = o.body.find((x) => /refused:|operator-visible-text/.test(x)).trim();
    let hits = '';
    try {
      hits = git(['grep', '-F', '-l', '-e', key, rev, '--', '.', ':!state', ':!governance', ':!site', ':!spikes']).trim().split('\n').map((x) => x.replace(rev + ':', '')).join(', ');
    } catch (e) { hits = '(none, git grep rc ' + e.status + ')'; }
    console.log(`form line ${o.formLine}: ${o.file}, ${o.body.length} lines, sha256 ${h(block)}: found ${n} time(s) whole${n ? ' at file line ' + at.join(',') : ''}; key line in: ${hits}`);
  }
}
```

```text
Old blocks found in main form: 9
=== at 270ab47fa7e4cfcdcb601b8c129267860263a945
form line 67: engine/src/attributes.rs, 6 lines, sha256 4d19560477390bce9d04189036a51158c66fa9013efe219f807b239c07123f2a: found 1 time(s) whole at file line 258; key line in: engine/src/attributes.rs
form line 87: engine/src/attributes.rs, 4 lines, sha256 0128932ccb16b252bce607e0224f885a3cd1b3c487127cc805197823de9a5b0f: found 1 time(s) whole at file line 241; key line in: engine/src/attributes.rs
form line 105: engine/src/attributes.rs, 5 lines, sha256 be157ff0a734a37f74ae11dd7dc61e7682ba1cce8d5b4c339a2ba02e3670e31c: found 1 time(s) whole at file line 245; key line in: engine/src/attributes.rs
form line 125: engine/src/attributes.rs, 5 lines, sha256 dec4b8cc5a24e3315a54ac96ebde7f073661f1cd022d1a9a30ee3416937d80f2: found 1 time(s) whole at file line 272; key line in: engine/src/attributes.rs
form line 164: engine/src/attributes.rs, 10 lines, sha256 a5163735e3d227ba9f3e3c77484ffeb9c68b047d4a013ee4df7c584aa73a9c7c: found 1 time(s) whole at file line 230; key line in: engine/src/attributes.rs
form line 198: kernel/src/skp.rs, 2 lines, sha256 cb5b3b612989f248a357354a609d1f83806d4bf6dc32c983b2238519cd5a63dd: found 1 time(s) whole at file line 1785; key line in: kernel/src/skp.rs
form line 212: engine/src/attributes.rs, 5 lines, sha256 0abcf07ca920ec401fcb3b5abc94dea2a657862b98b0a7b3b8d8ad780114e5c1: found 1 time(s) whole at file line 206; key line in: engine/src/attributes.rs
form line 231: engine/src/attributes.rs, 8 lines, sha256 6a7a9b91a9b43fefedbe2f8e5b103637879eb428cdab079af713314123d6e89f: found 1 time(s) whole at file line 264; key line in: engine/src/attributes.rs
form line 362: kernel/src/skp.rs, 3 lines, sha256 22d7e3141f69fe13534e3a9ebad1cd8523d24ea320ea5c02591b0006d67fa1f9: found 1 time(s) whole at file line 1781; key line in: kernel/src/skp.rs
=== at c943ade863a73eb2f14e8adc8f27a17c46036cde
form line 67: engine/src/attributes.rs, 6 lines, sha256 4d19560477390bce9d04189036a51158c66fa9013efe219f807b239c07123f2a: found 1 time(s) whole at file line 258; key line in: engine/src/attributes.rs
form line 87: engine/src/attributes.rs, 4 lines, sha256 0128932ccb16b252bce607e0224f885a3cd1b3c487127cc805197823de9a5b0f: found 1 time(s) whole at file line 241; key line in: engine/src/attributes.rs
form line 105: engine/src/attributes.rs, 5 lines, sha256 be157ff0a734a37f74ae11dd7dc61e7682ba1cce8d5b4c339a2ba02e3670e31c: found 1 time(s) whole at file line 245; key line in: engine/src/attributes.rs
form line 125: engine/src/attributes.rs, 5 lines, sha256 dec4b8cc5a24e3315a54ac96ebde7f073661f1cd022d1a9a30ee3416937d80f2: found 1 time(s) whole at file line 272; key line in: engine/src/attributes.rs
form line 164: engine/src/attributes.rs, 10 lines, sha256 a5163735e3d227ba9f3e3c77484ffeb9c68b047d4a013ee4df7c584aa73a9c7c: found 1 time(s) whole at file line 230; key line in: engine/src/attributes.rs
form line 198: kernel/src/skp.rs, 2 lines, sha256 cb5b3b612989f248a357354a609d1f83806d4bf6dc32c983b2238519cd5a63dd: found 1 time(s) whole at file line 1902; key line in: kernel/src/skp.rs
form line 212: engine/src/attributes.rs, 5 lines, sha256 0abcf07ca920ec401fcb3b5abc94dea2a657862b98b0a7b3b8d8ad780114e5c1: found 1 time(s) whole at file line 206; key line in: engine/src/attributes.rs
form line 231: engine/src/attributes.rs, 8 lines, sha256 6a7a9b91a9b43fefedbe2f8e5b103637879eb428cdab079af713314123d6e89f: found 1 time(s) whole at file line 264; key line in: engine/src/attributes.rs
form line 362: kernel/src/skp.rs, 3 lines, sha256 22d7e3141f69fe13534e3a9ebad1cd8523d24ea320ea5c02591b0006d67fa1f9: found 1 time(s) whole at file line 1898; key line in: kernel/src/skp.rs
=== at 7789dc3b78f3eb0a1db6f340e566b3f547821476
form line 67: engine/src/attributes.rs, 6 lines, sha256 4d19560477390bce9d04189036a51158c66fa9013efe219f807b239c07123f2a: found 0 time(s) whole; key line in: (none, git grep rc 1)
form line 87: engine/src/attributes.rs, 4 lines, sha256 0128932ccb16b252bce607e0224f885a3cd1b3c487127cc805197823de9a5b0f: found 0 time(s) whole; key line in: (none, git grep rc 1)
form line 105: engine/src/attributes.rs, 5 lines, sha256 be157ff0a734a37f74ae11dd7dc61e7682ba1cce8d5b4c339a2ba02e3670e31c: found 0 time(s) whole; key line in: (none, git grep rc 1)
form line 125: engine/src/attributes.rs, 5 lines, sha256 dec4b8cc5a24e3315a54ac96ebde7f073661f1cd022d1a9a30ee3416937d80f2: found 0 time(s) whole; key line in: (none, git grep rc 1)
form line 164: engine/src/attributes.rs, 10 lines, sha256 a5163735e3d227ba9f3e3c77484ffeb9c68b047d4a013ee4df7c584aa73a9c7c: found 0 time(s) whole; key line in: (none, git grep rc 1)
form line 198: kernel/src/skp.rs, 2 lines, sha256 cb5b3b612989f248a357354a609d1f83806d4bf6dc32c983b2238519cd5a63dd: found 0 time(s) whole; key line in: (none, git grep rc 1)
form line 212: engine/src/attributes.rs, 5 lines, sha256 0abcf07ca920ec401fcb3b5abc94dea2a657862b98b0a7b3b8d8ad780114e5c1: found 0 time(s) whole; key line in: (none, git grep rc 1)
form line 231: engine/src/attributes.rs, 8 lines, sha256 6a7a9b91a9b43fefedbe2f8e5b103637879eb428cdab079af713314123d6e89f: found 0 time(s) whole; key line in: (none, git grep rc 1)
form line 362: kernel/src/skp.rs, 3 lines, sha256 22d7e3141f69fe13534e3a9ebad1cd8523d24ea320ea5c02591b0006d67fa1f9: found 0 time(s) whole; key line in: (none, git grep rc 1)
```

Result: 9 of 9 Olds are found whole, once, at V in the file the form names, and each key line appears only in that file outside the excluded folders. This recomputes the span check (Z) as "clean", with the same 9 blocks at the same main-form line numbers (67 to 362). At M none remains, as expected.

The span-check record at Z prints every key line with `'` where the code holds a backtick (finding D-4).

Wider search, logged to r-41-oldfrags-V.log. I ran `git grep -n -F` at V for each Old's distinctive fragment, excluding state/, governance/, site/ and spikes/. The log holds path, colon and line forms, so it is given here as a paraphrase:

- "is named twice in the declared projection" and "name(s) containing a comma omitted" appear only in engine/src/attributes.rs (the `Display` arm) and in their fixture.
- "it already travels as GeoArrow" appears in the same arm and fixture. It also appears in shared phrases: the `ColumnIsGeometry` doc, publish's `From` text in attributes.rs, the filter's text in engine/src/predicate.rs, and docs/adr/ADR-023.
- "a second identity-shaped column" appears in the arm and fixture, plus the `ColumnIsIdentity` doc and the publish-text assertion of `the_reserved_id_refusal_states_the_reserved_name_on_the_wire_and_keeps_publishs_text`. That test asserts publish's text, not the `Display` Old.
- "is not addressable —" appears in the arm and fixture, plus doc comments in engine/src/addressability.rs and engine/src/identity.rs.
- "is not a column this dataset carries" appears in the arm and fixture, plus the filter message's places that main's §2.4 lists: engine/src/predicate.rs, KNOWN-LIMITATIONS.md, frontends/shell/MANUAL-WALKTHROUGH.md, frontends/shell/e2e/filter.mjs and filter-panel.mjs, and frontends/shell/src/App.test.ts.
- "over the declared ceiling" appears in the arm and fixture, plus engine/src/descriptor.rs, engine/src/predicate.rs (twice), kernel/src/dataset_ref.rs and frontends/shell/e2e/residency-harness.mjs.
- The X17 comment appears only in kernel/src/skp.rs.

Every hit outside the arm and the fixture is one main's §2.4 names as another message. The two files the draft's §2.4 left unchecked on the branch (kernel/src/dataset_ref.rs and residency-harness.mjs) exist at V and hold other texts. No hit falls in frontends/shell/e2e/README.md.

## Check 5. Each New

The script takes New n from block (iii) at M (lines 56 + 2n, between the first and the last backtick), with U+2400 replaced by the six characters `\u0000` for 16. It compares:

- (a) each fixture's parsed `message` at M, and the patch's added `"message"` line;
- (b) the kernel test's eight literals from the patch's added lines, unescaped as Rust reads them;
- (c) the 18 product literal;
- (d) the format strings with their placeholders, with 16 and 17 compared span by span;
- (e) the advisor's sentence against ADV-2026-12-15-07 item 10's fenced line at M.

Block (iii) has the same blob at F and at M (f2db24f0607cc8597f63ccc10edc34a3ef2b8aae). It is not in V's tree, and §4.4 step 1 rightly reads it from M. `node r-42-check5.mjs <repo> M r-19-pr444-net.patch` > r-42-check5.log (rc 0).

```js
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
const [repo, M, patchPath] = process.argv.slice(2);
const git = (args) => execFileSync('git', ['-C', repo, ...args], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
const B = (s) => Buffer.byteLength(s, 'utf8');
const h = (s) => createHash('sha256').update(Buffer.from(s, 'utf8')).digest('hex');
const names = { 0x201c: 'LEFT DOUBLE QUOTATION MARK', 0x201d: 'RIGHT DOUBLE QUOTATION MARK', 0x2400: 'SYMBOL FOR NULL', 0x2014: 'EM DASH', 0x2019: 'RIGHT SINGLE QUOTATION MARK' };
const above = (s) => { const m = new Map(); for (const ch of s) { const c = ch.codePointAt(0); if (c > 0x7f) m.set(c, (m.get(c) || 0) + 1); } return [...m].map(([c, n]) => `U+${c.toString(16).toUpperCase().padStart(4, '0')} ${names[c] || '(unnamed here)'} x${n}`).join('; ') || 'none'; };
const blk = git(['show', `${M}:state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-iii.md`]).split('\n');
const NEW = {};
for (let n = 13; n <= 20; n++) {
  const line = blk[56 + 2 * n - 1];
  const a = line.indexOf('`'), b = line.lastIndexOf('`');
  let t = line.slice(a + 1, b);
  if (!line.startsWith(`${n}. `)) console.log(`LINE ${56 + 2 * n} does not start with "${n}. "`);
  NEW[n] = t;
  console.log(`block (iii) line ${56 + 2 * n}: New ${n}: ${B(t)} B, sha256 ${h(t)}; above U+007F: ${above(t)}`);
}
const N16 = NEW[16].replace('\u2400', '\\u0000');
const expectMsg = { 13: NEW[13], 14: NEW[14], 15: NEW[15], 16: N16, 17: NEW[17], 18: NEW[18], 19: NEW[19], 20: NEW[20] };
const stem = { 13: 'column_duplicated', 14: 'column_is_geometry', 15: 'column_is_identity', 16: 'column_name_not_addressable', 17: 'column_unknown', 18: 'empty_list', 19: 'too_many_columns', 20: 'type_not_admitted' };
const out = (label, got, exp) => console.log(`${got === exp ? 'EQUAL ' : 'DIFFER'} ${label}: ${B(got)} B vs New ${B(exp)} B`);
// (a) fixtures at M and the patch's added message lines
const patch = readFileSync(patchPath, 'utf8').split('\n');
for (let n = 13; n <= 20; n++) {
  const f = `protocol/skp/tests/data/v0-error-projection_${stem[n]}.json`;
  const atM = JSON.parse(git(['show', `${M}:${f}`])).message;
  out(`(a) ${n} fixture at M, parsed message`, atM, expectMsg[n]);
  const fi = patch.findIndex((l) => l === `+++ b/${f}`);
  const add = patch.slice(fi).find((l) => l.startsWith('+  "message": '));
  const val = JSON.parse('{' + add.slice(1).replace(/,\s*$/, '') + '}').message;
  out(`(a) ${n} fixture, patch added line, parsed`, val, expectMsg[n]);
}
// (b) kernel test literals in the patch's added lines (Rust unescape)
const unRust = (s) => s.replace(/\\u\{([0-9a-fA-F]+)\}|\\(.)/g, (m, u, c) => u ? String.fromCodePoint(parseInt(u, 16)) : ({ n: '\n', t: '\t', '\\': '\\', '"': '"', '0': '\0' })[c]);
const kStart = patch.findIndex((l) => l === '+++ b/kernel/tests/skp_projection.rs');
const kEnd = patch.findIndex((l, i) => i > kStart && l.startsWith('diff --git'));
const kAdded = patch.slice(kStart, kEnd).filter((l) => l.startsWith('+'));
for (let n = 13; n <= 20; n++) {
  const i = kAdded.findIndex((l) => l.includes(`"v0-error-projection_${stem[n]}",`));
  const lit = kAdded.slice(i, i + 5).find((l) => /^\+\s+"refused: /.test(l));
  const m = lit.match(/^\+\s+"((?:[^"\\]|\\.)*)",\s*$/);
  out(`(b) ${n} kernel test literal (patch), as compiled`, unRust(m[1]), expectMsg[n]);
}
// (c) and (d) product strings in the patch's added lines
const added = patch.filter((l) => l.startsWith('+') && !l.startsWith('+++'));
const findLit = (re) => { const l = added.find((x) => re.test(x)); return l ? unRust(l.match(/"((?:[^"\\]|\\.)*)"/)[1]) : null; };
out('(c) 18 product literal (kernel/src/skp.rs, patch)', findLit(/"refused: columns cannot/), NEW[18]);
out('(d) 13 format string', findLit(/"refused: the attribute list includes/), NEW[13].replace('“zone”', '“{column}”'));
out('(d) 14 format string', findLit(/already included as the feature geometry/), NEW[14].replace('“geometry”', '“{column}”'));
out('(d) 15 format string', findLit(/already included as the feature ID/), NEW[15].replace('“id”', '“{column}”'));
out('(d) 19 format string', findLit(/attribute fields were requested/), NEW[19].replace('33', '{saw}').replace('32', '{limit}'));
out('(d) 20 format string', findLit(/has type \{arrow_type\}/), NEW[20].replace('“d32”', '“{column}”').replace('Date32', '{arrow_type}'));
// 16 span by span
const s1 = findLit(/contains a hidden null character/), s2 = findLit(/DuckDB recognizes the full name/), s3 = findLit(/The app cannot reliably select/);
const n16 = NEW[16];
const p1 = n16.slice('refused: '.length, n16.indexOf(' DuckDB'));
const p2 = n16.slice(n16.indexOf('DuckDB'), n16.indexOf(' The app'));
const p3 = n16.slice(n16.indexOf('The app'));
out('(d) 16 sentence 1 span', s1, p1.replace('“nu\u2400l”', '“{}”'));
out('(d) 16 sentence 2 span', s2, p2.replace('“nu”', '“{}”'));
out('(d) 16 sentence 3 span', s3, p3);
const pre16 = added.find((l) => l.includes('write!(f, "refused: {}", sentences.join(" "))'));
console.log(pre16 ? 'EQUAL  (d) 16 opening "refused: " and one-space join present in the patch' : 'DIFFER (d) 16 opening/join not found');
const u1 = findLit(/"refused: this dataset has no field named/), u2 = findLit(/" Available fields: /);
out('(d) 17 sentence 17a span', u1, NEW[17].slice(0, NEW[17].indexOf(' Available')).replace('“nope”', '“{}”'));
out('(d) 17 list span', u2, NEW[17].slice(NEW[17].indexOf(' Available')).replace('id, geometry, area, zone', '{}'));
// (e) advisor sentence
const adv = git(['show', `${M}:state/directives/2026-12-15-advisor-ruling-adv-2026-12-15-07-g-ac10-two-pieces-shell-and-wire-wording-6-held-out-for-the-human-full-forms.md`]).split('\n');
const i10 = adv.findIndex((l) => /^10\. /.test(l));
let fenced = null; for (let i = i10; i < adv.length; i++) { if (/^\s*```/.test(adv[i])) { fenced = adv[i + 1].trim(); break; } if (i > i10 && /^11\. /.test(adv[i])) break; }
out('(e) advisor sentence (patch) vs ADV-2026-12-15-07 item 10 fenced line', findLit(/" Not listed: /).trim(), (fenced || '').replace('{omitted}', '{omitted}'));
console.log('advisor fenced line:', JSON.stringify(fenced));
// Code points in the patch's added code strings
console.log('above U+007F in the patch added lines:', above(added.join('\n')));
console.log('above U+007F in the patch removed lines:', above(patch.filter((l) => l.startsWith('-') && !l.startsWith('---')).join('\n')));
```

```text
block (iii) line 82: New 13: 76 B, sha256 f3dc2c119b6d1c747af84f3b20eeb91659989d91dac82688c1e227011ef192e1; above U+007F: U+201C LEFT DOUBLE QUOTATION MARK x1; U+201D RIGHT DOUBLE QUOTATION MARK x1
block (iii) line 84: New 14: 115 B, sha256 a89782f664ec3f641a1ac878d1ea7553cb6bf584c89524154a4dc9d694b48a6e; above U+007F: U+201C LEFT DOUBLE QUOTATION MARK x1; U+201D RIGHT DOUBLE QUOTATION MARK x1
block (iii) line 86: New 15: 92 B, sha256 e7c639a32c353f86a005daab18d36225c97b902ec7ae0f7656b3790f5ae06d5c; above U+007F: U+201C LEFT DOUBLE QUOTATION MARK x1; U+201D RIGHT DOUBLE QUOTATION MARK x1
block (iii) line 88: New 16: 210 B, sha256 aaa25fc8eca059c94ad5c39e2fc1a7c0414c34fd879d5b06af4f683f364cb9a9; above U+007F: U+201C LEFT DOUBLE QUOTATION MARK x2; U+2400 SYMBOL FOR NULL x1; U+201D RIGHT DOUBLE QUOTATION MARK x2
block (iii) line 90: New 17: 96 B, sha256 61fd41513183a2b7566ad74deab85f3c64f6a4e89167945ae4e5e133d27ba311; above U+007F: U+201C LEFT DOUBLE QUOTATION MARK x1; U+201D RIGHT DOUBLE QUOTATION MARK x1
block (iii) line 92: New 18: 97 B, sha256 7af1f20da1b9cf5a4b7fcf03589695f9e6e20a32c796b21056c89ad860fd4555; above U+007F: none
block (iii) line 94: New 19: 63 B, sha256 f523d5bcf82783d0bf6ec76ab926e8526268f3864eab692c8a8f8616adbbb30e; above U+007F: none
block (iii) line 96: New 20: 208 B, sha256 b8dda9554a34b91cd2145acd888f10dab486bd551e59aace5df699d6cc059570; above U+007F: U+201C LEFT DOUBLE QUOTATION MARK x1; U+201D RIGHT DOUBLE QUOTATION MARK x1
EQUAL  (a) 13 fixture at M, parsed message: 76 B vs New 76 B
EQUAL  (a) 13 fixture, patch added line, parsed: 76 B vs New 76 B
EQUAL  (a) 14 fixture at M, parsed message: 115 B vs New 115 B
EQUAL  (a) 14 fixture, patch added line, parsed: 115 B vs New 115 B
EQUAL  (a) 15 fixture at M, parsed message: 92 B vs New 92 B
EQUAL  (a) 15 fixture, patch added line, parsed: 92 B vs New 92 B
EQUAL  (a) 16 fixture at M, parsed message: 213 B vs New 213 B
EQUAL  (a) 16 fixture, patch added line, parsed: 213 B vs New 213 B
EQUAL  (a) 17 fixture at M, parsed message: 96 B vs New 96 B
EQUAL  (a) 17 fixture, patch added line, parsed: 96 B vs New 96 B
EQUAL  (a) 18 fixture at M, parsed message: 97 B vs New 97 B
EQUAL  (a) 18 fixture, patch added line, parsed: 97 B vs New 97 B
EQUAL  (a) 19 fixture at M, parsed message: 63 B vs New 63 B
EQUAL  (a) 19 fixture, patch added line, parsed: 63 B vs New 63 B
EQUAL  (a) 20 fixture at M, parsed message: 208 B vs New 208 B
EQUAL  (a) 20 fixture, patch added line, parsed: 208 B vs New 208 B
EQUAL  (b) 13 kernel test literal (patch), as compiled: 76 B vs New 76 B
EQUAL  (b) 14 kernel test literal (patch), as compiled: 115 B vs New 115 B
EQUAL  (b) 15 kernel test literal (patch), as compiled: 92 B vs New 92 B
EQUAL  (b) 16 kernel test literal (patch), as compiled: 213 B vs New 213 B
EQUAL  (b) 17 kernel test literal (patch), as compiled: 96 B vs New 96 B
EQUAL  (b) 18 kernel test literal (patch), as compiled: 97 B vs New 97 B
EQUAL  (b) 19 kernel test literal (patch), as compiled: 63 B vs New 63 B
EQUAL  (b) 20 kernel test literal (patch), as compiled: 208 B vs New 208 B
EQUAL  (c) 18 product literal (kernel/src/skp.rs, patch): 97 B vs New 97 B
EQUAL  (d) 13 format string: 80 B vs New 80 B
EQUAL  (d) 14 format string: 115 B vs New 115 B
EQUAL  (d) 15 format string: 98 B vs New 98 B
EQUAL  (d) 19 format string: 71 B vs New 71 B
EQUAL  (d) 20 format string: 219 B vs New 219 B
EQUAL  (d) 16 sentence 1 span: 66 B vs New 66 B
EQUAL  (d) 16 sentence 2 span: 79 B vs New 79 B
EQUAL  (d) 16 sentence 3 span: 50 B vs New 50 B
EQUAL  (d) 16 opening "refused: " and one-space join present in the patch
EQUAL  (d) 17 sentence 17a span: 50 B vs New 50 B
EQUAL  (d) 17 list span: 22 B vs New 22 B
EQUAL  (e) advisor sentence (patch) vs ADV-2026-12-15-07 item 10 fenced line: 55 B vs New 55 B
advisor fenced line: "Not listed: {omitted} field name(s) containing a comma."
above U+007F in the patch added lines: U+201C LEFT DOUBLE QUOTATION MARK x27; U+201D RIGHT DOUBLE QUOTATION MARK x27; U+00A7 (unnamed here) x7; U+2014 EM DASH x2
above U+007F in the patch removed lines: U+2014 EM DASH x5
```

Result: News equal for 8 of 8, from the patch's added lines and from M.

Code points above U+007F, by name:
- in the News: U+201C LEFT DOUBLE QUOTATION MARK, U+201D RIGHT DOUBLE QUOTATION MARK and U+2400 SYMBOL FOR NULL (16 only, which the code renders as `\u0000`);
- in the patch's other added lines: U+00A7 SECTION SIGN (unnamed in my table; it sits in comments such as "§0.4") and U+2014 EM DASH (comments).

I also checked the form's own verbatim fences (r-65). The 8 "New n, verbatim (line X)" fences each equal block (iii)'s whole line X, 8 of 8. Of the 8 "Branch text, verbatim" fences, 7 are found whole once at V. The 17 fence is three lines that are not adjacent at V (finding D-2).

```js
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
const [repo, V, M, formPath] = process.argv.slice(2);
const git = (args) => execFileSync('git', ['-C', repo, ...args], { encoding: 'utf8', maxBuffer: 1 << 26 });
const lines = readFileSync(formPath, 'utf8').split('\n');
const attrs = git(['show', `${V}:engine/src/attributes.rs`]), skp = git(['show', `${V}:kernel/src/skp.rs`]);
const blk = git(['show', `${M}:state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-iii.md`]).split('\n');
let nb = 0, nn = 0, okb = 0, okn = 0;
for (let i = 0; i < lines.length; i++) {
  const l = lines[i];
  const isBranch = /Branch text, verbatim:$/.test(l);
  const mNew = l.match(/^New (\d+), verbatim \(line (\d+)\):$/);
  if (!isBranch && !mNew) continue;
  let j = i + 1; while (lines[j] !== '```text') j++;
  const body = []; let k = j + 1; while (lines[k] !== '```') { body.push(lines[k]); k++; }
  if (isBranch) {
    nb++;
    const block = body.join('\n') + '\n';
    const inA = attrs.split(block).length - 1, inS = skp.split(block).length - 1;
    const ok = inA + inS === 1; if (ok) okb++;
    console.log(`${ok ? 'FOUND ' : 'CHECK '} form line ${i + 1}: branch text, ${body.length} line(s): in attributes.rs ${inA}, in skp.rs ${inS}`);
  } else {
    nn++;
    const src = blk[+mNew[2] - 1];
    const ok = body.length === 1 && body[0] === src; if (ok) okn++;
    console.log(`${ok ? 'EQUAL ' : 'DIFFER'} form line ${i + 1}: New ${mNew[1]} fence vs block (iii) line ${mNew[2]} whole`);
  }
}
console.log(`branch-text fences found whole once: ${okb} of ${nb}; New fences equal to block (iii) lines: ${okn} of ${nn}`);
```

```text
FOUND  form line 32: branch text, 1 line(s): in attributes.rs 1, in skp.rs 0
EQUAL  form line 36: New 13 fence vs block (iii) line 82 whole
FOUND  form line 41: branch text, 1 line(s): in attributes.rs 1, in skp.rs 0
EQUAL  form line 45: New 14 fence vs block (iii) line 84 whole
FOUND  form line 50: branch text, 2 line(s): in attributes.rs 1, in skp.rs 0
EQUAL  form line 55: New 15 fence vs block (iii) line 86 whole
FOUND  form line 61: branch text, 1 line(s): in attributes.rs 1, in skp.rs 0
EQUAL  form line 65: New 16 fence vs block (iii) line 88 whole
CHECK  form line 70: branch text, 3 line(s): in attributes.rs 0, in skp.rs 0
EQUAL  form line 76: New 17 fence vs block (iii) line 90 whole
FOUND  form line 82: branch text, 2 line(s): in attributes.rs 0, in skp.rs 1
EQUAL  form line 87: New 18 fence vs block (iii) line 92 whole
FOUND  form line 92: branch text, 2 line(s): in attributes.rs 1, in skp.rs 0
EQUAL  form line 97: New 19 fence vs block (iii) line 94 whole
FOUND  form line 102: branch text, 1 line(s): in attributes.rs 1, in skp.rs 0
EQUAL  form line 106: New 20 fence vs block (iii) line 96 whole
branch-text fences found whole once: 7 of 8; New fences equal to block (iii) lines: 8 of 8
```

Running `grep -n -x -F` with the three lines of the 17 fence against attributes.rs at V finds each one alone, at lines 232, 237 and 239.

## Check 6. The clauses on the branch

First I ran `git diff --numstat` from C to V over the 13 paths, and from C to P and P to V (r-23-diffs.log, rc 0):

```text
--- C vs P, 13 paths
rc=0
--- C vs V, 13 paths
5	20	engine/src/attributes.rs
16	162	kernel/src/skp.rs
22	208	protocol/skp/SKP-V0.md
rc=0
--- P vs V, 13 paths
5	20	engine/src/attributes.rs
16	162	kernel/src/skp.rs
22	208	protocol/skp/SKP-V0.md
rc=0
--- C vs V, other symbol files
25	197	engine/src/dataset.rs
0	164	engine/src/fixture.rs
10	53	engine/src/predicate.rs
2	2	engine/src/stream.rs
4	61	frontends/shell/src/skp/__tests__/fixtures.test.ts
1	43	kernel/tests/publish.rs
0	46	protocol/skp/src/v0/error.rs
14	294	protocol/skp/tests/fixtures.rs
rc=0
```

Main has not changed the 13 files between C and P. Several files the clauses rest on do differ from C to V, so the clauses were compared symbol by symbol. The script below extracts each item from its matching line to the brace that closes it, at C and at V. `node r-27-symbols.mjs <repo> C V` > r-27-symbols-CV.log (rc 0).

```js
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
const [repo, revA, revB] = process.argv.slice(2);
const git = (args) => execFileSync('git', ['-C', repo, ...args], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
const h = (s) => createHash('sha256').update(Buffer.from(s, 'utf8')).digest('hex');
const items = [
  ['engine/src/dataset.rs', /fn probe_schema\b/],
  ['engine/src/fixture.rs', /pub fn write_hostile_names\b/],
  ['engine/src/fixture.rs', /pub struct HostileColumn\b/],
  ['engine/src/addressability.rs', /fn not_addressable\b/],
  ['engine/src/addressability.rs', /fn not_addressable_for_field\b/],
  ['engine/src/addressability.rs', /struct NotAddressableFact\b/],
  ['engine/src/addressability.rs', /fn render\b/],
  ['engine/src/addressability.rs', /fn render_visible_escape\b/],
  ['engine/src/attributes.rs', /pub enum ProjectionError\b/],
  ['engine/src/attributes.rs', /impl std::fmt::Display for ProjectionError\b/],
  ['engine/src/attributes.rs', /impl From<ProjectionError> for EngineError\b/],
  ['engine/src/attributes.rs', /fn admit_projection\b/],
  ['engine/src/attributes.rs', /fn check_geometry_and_identity\b/],
  ['engine/src/attributes.rs', /fn type_check\b/],
  ['engine/src/attributes.rs', /fn admit_attribute_type\b/],
  ['engine/src/attributes.rs', /fn is_admitted_scalar\b/],
  ['engine/src/attributes.rs', /fn known_columns_wire_field\b/],
  ['engine/src/attributes.rs', /pub const MAX_PROJECTED_ATTRIBUTES\b/],
  ['engine/src/stream.rs', /fn admit_projection\b/],
  ['engine/src/stream.rs', /fn build_sql\b/],
  ['kernel/src/skp.rs', /fn viewport_query_build_error_of\b/],
  ['kernel/src/skp.rs', /fn projection_error_of\b/],
  ['kernel/src/skp.rs', /fn build_viewport_query\b/],
  ['kernel/src/skp.rs', /fn viewport_query_mint\b/],
  ['kernel/src/skp.rs', /fn require_live\b/],
  ['kernel/src/skp.rs', /pub fn viewport_query\b/],
  ['protocol/skp/src/v0/error.rs', /pub struct SkpError\b/],
  ['frontends/shell/src/attributes/projection.ts', /function projectionFor\b/],
];
function extract(text, re) {
  const lines = text.split('\n');
  const starts = [];
  lines.forEach((l, i) => { if (re.test(l)) starts.push(i); });
  if (starts.length === 0) return { n: 0 };
  const i0 = starts[0];
  if (/;\s*$/.test(lines[i0]) && !lines[i0].includes('{')) return { n: starts.length, line: i0 + 1, len: 1, text: lines[i0] };
  let depth = 0, seen = false, j = i0;
  for (; j < lines.length; j++) {
    for (const ch of lines[j]) { if (ch === '{') { depth++; seen = true; } else if (ch === '}') depth--; }
    if (seen && depth <= 0) break;
  }
  const t = lines.slice(i0, j + 1).join('\n');
  return { n: starts.length, line: i0 + 1, len: j - i0 + 1, text: t };
}
for (const [file, re] of items) {
  const res = [revA, revB].map((r) => { try { return extract(git(['show', `${r}:${file}`]), re); } catch (e) { return { n: -1 }; } });
  const fmt = (x) => x.n <= 0 ? `matches ${x.n}` : `matches ${x.n}, line ${x.line}, ${x.len} lines, sha256 ${h(x.text).slice(0, 16)}`;
  const eq = res[0].n > 0 && res[1].n > 0 && res[0].text === res[1].text ? 'SAME' : 'DIFFER';
  console.log(`${eq}  ${file} ${re.source}\n   A: ${fmt(res[0])}\n   B: ${fmt(res[1])}`);
}
```

```text
SAME  engine/src/dataset.rs fn probe_schema\b
   A: matches 1, line 1166, 63 lines, sha256 4ec4bd90d298a0a6
   B: matches 1, line 1115, 63 lines, sha256 4ec4bd90d298a0a6
SAME  engine/src/fixture.rs pub fn write_hostile_names\b
   A: matches 1, line 1892, 19 lines, sha256 eaf5906353c4335e
   B: matches 1, line 1728, 19 lines, sha256 eaf5906353c4335e
SAME  engine/src/fixture.rs pub struct HostileColumn\b
   A: matches 1, line 1877, 4 lines, sha256 06c107e12c8d20f1
   B: matches 1, line 1713, 4 lines, sha256 06c107e12c8d20f1
SAME  engine/src/addressability.rs fn not_addressable\b
   A: matches 1, line 86, 12 lines, sha256 908ca52f89a9893c
   B: matches 1, line 86, 12 lines, sha256 908ca52f89a9893c
SAME  engine/src/addressability.rs fn not_addressable_for_field\b
   A: matches 1, line 101, 6 lines, sha256 4b13b200beb7e558
   B: matches 1, line 101, 6 lines, sha256 4b13b200beb7e558
SAME  engine/src/addressability.rs struct NotAddressableFact\b
   A: matches 1, line 51, 5 lines, sha256 277aa80320830962
   B: matches 1, line 51, 5 lines, sha256 277aa80320830962
SAME  engine/src/addressability.rs fn render\b
   A: matches 1, line 63, 16 lines, sha256 6432bc839b4a1f57
   B: matches 1, line 63, 16 lines, sha256 6432bc839b4a1f57
SAME  engine/src/addressability.rs fn render_visible_escape\b
   A: matches 1, line 38, 7 lines, sha256 d72901e216c5f957
   B: matches 1, line 38, 7 lines, sha256 d72901e216c5f957
SAME  engine/src/attributes.rs pub enum ProjectionError\b
   A: matches 1, line 156, 46 lines, sha256 223789f759068023
   B: matches 1, line 156, 46 lines, sha256 223789f759068023
SAME  engine/src/attributes.rs impl std::fmt::Display for ProjectionError\b
   A: matches 1, line 203, 77 lines, sha256 53f489aa08e64720
   B: matches 1, line 203, 77 lines, sha256 53f489aa08e64720
SAME  engine/src/attributes.rs impl From<ProjectionError> for EngineError\b
   A: matches 2, line 153, 49 lines, sha256 570a71d53436032f
   B: matches 2, line 153, 49 lines, sha256 570a71d53436032f
SAME  engine/src/attributes.rs fn admit_projection\b
   A: matches 1, line 536, 66 lines, sha256 dc6c03294ab92863
   B: matches 1, line 536, 66 lines, sha256 dc6c03294ab92863
SAME  engine/src/attributes.rs fn check_geometry_and_identity\b
   A: matches 1, line 451, 25 lines, sha256 8fbf04c46fb97ae5
   B: matches 1, line 451, 25 lines, sha256 8fbf04c46fb97ae5
SAME  engine/src/attributes.rs fn type_check\b
   A: matches 1, line 480, 17 lines, sha256 0f3a3494c1c46496
   B: matches 1, line 480, 17 lines, sha256 0f3a3494c1c46496
DIFFER  engine/src/attributes.rs fn admit_attribute_type\b
   A: matches 1, line 82, 38 lines, sha256 bd5b61eda9657017
   B: matches 1, line 78, 40 lines, sha256 23a100f020eacf92
DIFFER  engine/src/attributes.rs fn is_admitted_scalar\b
   A: matches 1, line 123, 18 lines, sha256 2125f58d4b5a1b86
   B: matches 1, line 121, 20 lines, sha256 2e3e88318e5ab1f8
SAME  engine/src/attributes.rs fn known_columns_wire_field\b
   A: matches 1, line 288, 8 lines, sha256 573e129e2e322603
   B: matches 1, line 288, 8 lines, sha256 573e129e2e322603
SAME  engine/src/attributes.rs pub const MAX_PROJECTED_ATTRIBUTES\b
   A: matches 1, line 70, 1 lines, sha256 1800a43754da424e
   B: matches 1, line 70, 1 lines, sha256 1800a43754da424e
SAME  engine/src/stream.rs fn admit_projection\b
   A: matches 1, line 989, 14 lines, sha256 a7682f25451e7c78
   B: matches 1, line 989, 14 lines, sha256 a7682f25451e7c78
SAME  engine/src/stream.rs fn build_sql\b
   A: matches 1, line 1424, 307 lines, sha256 42f39e2da9f270a6
   B: matches 1, line 1424, 307 lines, sha256 42f39e2da9f270a6
SAME  kernel/src/skp.rs fn viewport_query_build_error_of\b
   A: matches 1, line 1895, 14 lines, sha256 acab5a009eec9410
   B: matches 1, line 1778, 14 lines, sha256 acab5a009eec9410
SAME  kernel/src/skp.rs fn projection_error_of\b
   A: matches 1, line 1936, 63 lines, sha256 d610e3af76669302
   B: matches 1, line 1819, 63 lines, sha256 d610e3af76669302
SAME  kernel/src/skp.rs fn build_viewport_query\b
   A: matches 1, line 2006, 55 lines, sha256 ef3163544af31d5e
   B: matches 1, line 1889, 55 lines, sha256 ef3163544af31d5e
SAME  kernel/src/skp.rs fn viewport_query_mint\b
   A: matches 1, line 1582, 69 lines, sha256 bf36e768aefbbed6
   B: matches 1, line 1465, 69 lines, sha256 bf36e768aefbbed6
SAME  kernel/src/skp.rs fn require_live\b
   A: matches 1, line 1807, 24 lines, sha256 8fa34c88620f5152
   B: matches 1, line 1690, 24 lines, sha256 8fa34c88620f5152
SAME  kernel/src/skp.rs pub fn viewport_query\b
   A: matches 1, line 1550, 8 lines, sha256 fcae143926c03a55
   B: matches 1, line 1433, 8 lines, sha256 fcae143926c03a55
SAME  protocol/skp/src/v0/error.rs pub struct SkpError\b
   A: matches 1, line 17, 6 lines, sha256 e73bc76a5908992c
   B: matches 1, line 17, 6 lines, sha256 e73bc76a5908992c
SAME  frontends/shell/src/attributes/projection.ts function projectionFor\b
   A: matches 1, line 15, 4 lines, sha256 b0e6f4d46a2fab14
   B: matches 1, line 15, 4 lines, sha256 b0e6f4d46a2fab14
```

The `From` row above matched a doc line first, at line 153. It is replaced by the anchored run below. `node r-33-symbols2.mjs <repo> C V` > r-33-symbols2.log (rc 0).

```js
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
const [repo, revA, revB] = process.argv.slice(2);
const git = (args) => execFileSync('git', ['-C', repo, ...args], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
const h = (s) => createHash('sha256').update(Buffer.from(s, 'utf8')).digest('hex');
const findFile = (rev, re) => git(['grep', '-l', '-E', re, rev, '--', 'protocol', 'kernel/src', 'engine/src']).trim().split('\n').map((x) => x.slice(rev.length + 1));
const items = [
  ['engine/src/attributes.rs', /^impl From<ProjectionError> for EngineError/],
  ['kernel/src/skp.rs', /^enum ViewportQueryBuildError/],
  ['engine/src/attributes.rs', /fn known_columns\b/],
  ['engine/src/stream.rs', /fn known_columns\b/],
  ['engine/src/attributes.rs', /^mod tests|^pub mod tests|^#\[cfg\(test\)\]/],
];
function extract(text, re) {
  const lines = text.split('\n');
  const starts = [];
  lines.forEach((l, i) => { if (re.test(l)) starts.push(i); });
  if (starts.length === 0) return { n: 0 };
  const i0 = starts[0];
  let depth = 0, seen = false, j = i0;
  for (; j < lines.length; j++) {
    for (const ch of lines[j]) { if (ch === '{') { depth++; seen = true; } else if (ch === '}') depth--; }
    if (seen && depth <= 0) break;
  }
  return { n: starts.length, line: i0 + 1, len: j - i0 + 1, text: lines.slice(i0, j + 1).join('\n') };
}
const fmt = (x) => x.n <= 0 ? `matches ${x.n}` : `matches ${x.n}, line ${x.line}, ${x.len} lines, sha256 ${h(x.text).slice(0, 16)}`;
for (const [file, re] of items) {
  const res = [revA, revB].map((r) => { try { return extract(git(['show', `${r}:${file}`]), re); } catch (e) { return { n: -1 }; } });
  const eq = res[0].n > 0 && res[1].n > 0 && res[0].text === res[1].text ? 'SAME' : 'DIFFER';
  console.log(`${eq}  ${file} ${re.source}\n   A: ${fmt(res[0])}\n   B: ${fmt(res[1])}`);
}
for (const rev of [revA, revB]) {
  const files = findFile(rev, 'pub struct ViewportQueryRequest');
  console.log('ViewportQueryRequest at', rev.slice(0, 8), 'in', files.join(', '));
  for (const f of files) {
    const x = extract(git(['show', `${rev}:${f}`]), /pub struct ViewportQueryRequest\b/);
    console.log('  ', f, fmt(x));
  }
}
```

```text
SAME  engine/src/attributes.rs ^impl From<ProjectionError> for EngineError
   A: matches 1, line 302, 90 lines, sha256 377924b0165828c2
   B: matches 1, line 302, 90 lines, sha256 377924b0165828c2
SAME  kernel/src/skp.rs ^enum ViewportQueryBuildError
   A: matches 1, line 1887, 6 lines, sha256 c32c11757114c6e0
   B: matches 1, line 1770, 6 lines, sha256 c32c11757114c6e0
DIFFER  engine/src/attributes.rs fn known_columns\b
   A: matches 0
   B: matches 0
DIFFER  engine/src/stream.rs fn known_columns\b
   A: matches 0
   B: matches 0
DIFFER  engine/src/attributes.rs ^mod tests|^pub mod tests|^#\[cfg\(test\)\]
   A: matches 2, line 603, 448 lines, sha256 9b85469b7074d302
   B: matches 2, line 603, 433 lines, sha256 846adf0f15c7c6c6
ViewportQueryRequest at c943ade8 in protocol/skp/src/v0/commands.rs
   protocol/skp/src/v0/commands.rs matches 1, line 455, 21 lines, sha256 b56b3e340ee3ce04
ViewportQueryRequest at 270ab47f in protocol/skp/src/v0/commands.rs
   protocol/skp/src/v0/commands.rs matches 1, line 448, 21 lines, sha256 b56b3e340ee3ce04
```

How to read the misses: `known_columns` is a variant field, not a function, so the "matches 0" rows are not evidence. The test module differs by the 15 lines of the LargeUtf8 test the branch lacks.

For 15a, `IdSource::source_column` (engine/src/identity.rs) is outside every hunk of `git diff C V -- engine/src/identity.rs` (r-31; hunks at 198, 228, 245, 314, 335, 351, 378 and test lines). It reads, at V: `File` gives `crate::envelope::ID_COLUMN`, `Mapped` gives `column`, and `SessionOrdinal` gives `FILE_ROW_NUMBER_COLUMN`, the same as main's clause.

20c. `git diff C V -- engine/src/attributes.rs` (r-29), the first two hunks, whole lines:

```text
@@ -75,14 +75,12 @@ pub const MAX_PROJECTED_ATTRIBUTES: usize = 32;
 /// The list is deliberately short. Everything absent from it is refused with a message that says
 /// what would have had to happen to admit it. Returns the **emitted** field type: identical to `ty`
 /// for every directly-admitted type, and the **value type** for an admitted dictionary.
-///
-/// Of the three Arrow text types, `Utf8` alone is admitted: the product connection exports text only
-/// as plain `Utf8` (pinned by `engine/tests/large_utf8_and_utf8_view_admission.rs`), so `LargeUtf8`
-/// and `Utf8View`, and a dictionary over either, are refused rather than offered unproven.
 pub fn admit_attribute_type(column: &str, ty: &DataType) -> Result<DataType> {
     use DataType as D;
     match ty {
         D::Utf8
+        | D::LargeUtf8
+        | D::Utf8View
         | D::Boolean
         | D::Int8
         | D::Int16
@@ -125,6 +123,8 @@ fn is_admitted_scalar(ty: &DataType) -> bool {
     matches!(
         ty,
         D::Utf8
+            | D::LargeUtf8
+            | D::Utf8View
             | D::Boolean
             | D::Int8
             | D::Int16
```

At V, `admit_attribute_type` admits Utf8, LargeUtf8, Utf8View, Boolean, Int8 to Int64, UInt8 to UInt64, Float64, Float32, and `Dictionary(_, value)` when `is_admitted_scalar(value)`. `is_admitted_scalar` admits the same 14 scalars. The words "UTF-8 text, Boolean, 8/16/32/64-bit integers, Float32, Float64, or a dictionary over one of those types" hold directly: all three Arrow string types are UTF-8 text. `type_check` at V (r-34), whole lines of its `detail`:

```text
            detail: format!(
                "[B1 close placeholder] type is {}; not in the admissible set for a live \
                 projection (utf8, boolean, the 8/16/32/64-bit integers, float32, float64, or a \
                 dictionary over one of those)",
```

That is D-8 as declared.

Results by clause:
- **13a and 13b, 17a, 19a and 19b:** hold. `admit_projection` and `MAX_PROJECTED_ATTRIBUTES` are SAME.
- **14a and 14b:** hold. `check_geometry_and_identity` and the `ColumnIsGeometry` doc are SAME, the enum being SAME.
- **15a and 15b:** hold. `Dataset::admit_projection` (stream.rs), `build_sql` and `source_column` are SAME.
- **16a to 16d:** hold. `probe_schema`, `not_addressable`, `not_addressable_for_field`, `NotAddressableFact`, `render` and `render_visible_escape` are SAME, and addressability.rs and lib.rs have empty diffs.
- **17b:** holds. `admit_projection` and `known_columns_wire_field` are SAME.
- **18a and 18b:** hold. `build_viewport_query`, `ViewportQueryBuildError` and `ViewportQueryRequest` are SAME.
- **20a and 20b:** hold. `type_check` is SAME, and `TypeNotAdmitted` is raised exactly when `admit_attribute_type` refuses.
- **20c:** holds directly on the branch's own lists, as above.

That is 19 of 19. The advisor's sentence also holds, since `known_columns_wire_field` is SAME. `SkpError` is SAME. Its error.rs diff from C to V only removes four recover-session constructors.

## Check 7. The test plan on the branch

`node r-38-check7.mjs <repo> C V` > r-38-check7.log (rc 0).

```js
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
const [repo, revC, revV] = process.argv.slice(2);
const git = (args) => { try { return execFileSync('git', ['-C', repo, ...args], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }); } catch (e) { return ''; } };
const h = (s) => createHash('sha256').update(Buffer.from(s, 'utf8')).digest('hex').slice(0, 16);
const names = [
  'every_projection_refusal_matches_its_committed_error_fixture_shape',
  'every_projection_refusal_is_synchronous_typed_and_pre_mint',
  'a_projection_naming_a_nul_named_column_is_refused_synchronously_typed_and_pre_mint',
  'projectable_and_admission_agree_on_a_nul_named_column',
  'describe_projectable_agrees_with_viewport_query_admission_for_every_column',
  'columns_empty_list_is_refused_never_read_as_null',
  'the_reserved_id_refusal_states_the_reserved_name_on_the_wire_and_keeps_publishs_text',
  'each_projection_refusal_is_its_own_variant',
  'the_count_ceiling_is_checked_before_any_name_is_resolved',
  'the_multi_failure_order_is_count_then_names_then_per_column_rules',
  'a_nul_in_a_column_name_is_refused_by_admission_before_any_stream_opens',
  'the_schema_probe_classifies_by_position_and_keeps_duckdbs_own_renames',
  'every_new_projection_error_fixture_round_trips',
  'a_nul_in_a_name_renders_as_a_visible_escape_in_every_engine_message_and_detail',
  'every_live_projection_refusal_equals_its_committed_error_fixture',
  'the_not_addressable_message_shows_only_the_sentences_that_apply',
  'the_unknown_field_message_states_the_names_left_out_for_a_comma',
];
function body(rev, file, name) {
  const text = git(['show', `${rev}:${file}`]);
  const lines = text.split('\n');
  const i0 = lines.findIndex((l) => new RegExp(`fn ${name}\\b`).test(l));
  if (i0 < 0) return null;
  let depth = 0, seen = false, j = i0;
  for (; j < lines.length; j++) { for (const ch of lines[j]) { if (ch === '{') { depth++; seen = true; } else if (ch === '}') depth--; } if (seen && depth <= 0) break; }
  return { line: i0 + 1, text: lines.slice(i0, j + 1).join('\n') };
}
for (const name of names) {
  const where = (rev) => git(['grep', '-n', '-E', `fn ${name}\\b`, rev, '--', 'engine', 'kernel', 'protocol']).trim().split('\n').filter(Boolean).map((x) => x.slice(rev.length + 1));
  const wv = where(revV), wc = where(revC);
  let cmp = '';
  if (wv.length === 1 && wc.length === 1) {
    const f = wv[0].split(':')[0];
    const a = body(revC, wc[0].split(':')[0], name), b = body(revV, f, name);
    cmp = a && b ? (a.text === b.text ? 'body SAME as C' : `body DIFFER (C ${h(a.text)} V ${h(b.text)})`) : 'body n/a';
  }
  console.log(`${name}\n   V: ${wv.length ? wv.join(' | ') : 'ABSENT'}\n   C: ${wc.length ? wc.join(' | ') : 'ABSENT'}\n   ${cmp}`);
}
const vit = 'a projection_column_name_not_addressable refusal carries column and detail (skp/0.7)';
for (const rev of [revV, revC]) {
  const r = git(['grep', '-n', '-F', vit, rev, '--', 'frontends/shell/src']).trim();
  console.log(`vitest at ${rev.slice(0, 8)}: ${r ? r.split('\n').map((x) => x.slice(rev.length + 1, rev.length + 1 + 80)).join(' | ') : 'ABSENT'}`);
}
```

The log holds path, colon and line forms, so it is given here as a paraphrase table, one row per name: file at V and line, line at C, body.

| name | file at V, line | line at C | body |
|---|---|---|---|
| `every_projection_refusal_matches_its_committed_error_fixture_shape` | kernel/tests/skp_projection.rs, 592 | 592 | SAME |
| `every_projection_refusal_is_synchronous_typed_and_pre_mint` | same file, 387 | 387 | SAME |
| `a_projection_naming_a_nul_named_column_is_refused_synchronously_typed_and_pre_mint` | same file, 725 | 725 | SAME |
| `projectable_and_admission_agree_on_a_nul_named_column` | same file, 1255 | 1255 | SAME |
| `describe_projectable_agrees_with_viewport_query_admission_for_every_column` | same file, 1120 | 1120 | SAME |
| `columns_empty_list_is_refused_never_read_as_null` | same file, 1076 | 1076 | SAME |
| `the_reserved_id_refusal_states_the_reserved_name_on_the_wire_and_keeps_publishs_text` | engine/src/attributes.rs, 1013 | 1028 | SAME |
| `each_projection_refusal_is_its_own_variant` | engine/src/attributes.rs, 698 | 713 | SAME |
| `the_count_ceiling_is_checked_before_any_name_is_resolved` | engine/src/attributes.rs, 729 | 744 | SAME |
| `the_multi_failure_order_is_count_then_names_then_per_column_rules` | engine/src/attributes.rs, 775 | 790 | SAME |
| `a_nul_in_a_column_name_is_refused_by_admission_before_any_stream_opens` | engine/tests/b1_projection_hostile_names.rs, 332 | 332 | SAME |
| `the_schema_probe_classifies_by_position_and_keeps_duckdbs_own_renames` | same file, 812 | 812 | SAME |
| `every_new_projection_error_fixture_round_trips` | protocol/skp/tests/fixtures.rs, 339 | 371 | SAME |
| N-1a `a_nul_in_a_name_renders_as_a_visible_escape_in_every_engine_message_and_detail` (§4.2, changed) | engine/tests/b1_projection_hostile_names.rs, 392 | 392 | SAME |
| the three added names | ABSENT at V and at C, as expected; the patch adds them | | |
| Vitest "a projection_column_name_not_addressable refusal carries column and detail (skp/0.7)" | frontends/shell/src/skp/__tests__/fixtures.test.ts, 488 | 545 | it reads keys, `code`, `fields.column` and `fields.detail` only; `message` appears only in its `assertExactKeys` key list |

§4.1's names exist 14 of 14 (13 backticked plus the Vitest test). The test plan holds on the branch.

§3.2's helpers at V (r-35, r-36; given as paraphrase, since the log holds path, colon and line forms):
- `fixture_dir`, `multitype_fixture`, `sha256_file`, `base_request`, `mod watch_support` and `watch_support::no_watch_arm` are all in kernel/tests/skp_projection.rs and kernel/tests/watch_support/mod.rs, and the file is identical to C.
- `session_end_channel` and `GenerationRegistry::mint_for_open` are in kernel/src/skp.rs.
- `SkpHost::new(catalog, tickets, arm, events)` takes 4 arguments at V.
- `SkpHost::generations` and `SessionRef::mint` (protocol/skp/src/v0/handles.rs) exist.
- `pub use error::SkpError` is in protocol/skp/src/v0/mod.rs.
- `serde_json` is a kernel dependency.
- `write_hostile_names` and `HostileColumn` are SAME as C.
- The engine fixture's C-to-V diff (r-24) removes only the `NullBearing` identity mode, which none of the cases uses. `multitype_fixture` uses `AttributeMode::MultiType` with the default identity.

§4.3 mutations against the patch, read from its added lines:
- **M-13, M-14, M-15, M-18, M-19, M-20:** each restores one Old and changes only that case's live `message`. The kernel test's `assert_eq!(live, fixture, …)` then fails first in that case's iteration, the case order being empty_list, too_many, column_unknown, geometry, identity, duplicated, type, not_addressable. In the patched kernel test file the `assert_eq!(` opens at new-file line 842 (hunk new start 708, plus 134). That matches the form's "line 842 expected".
- **M-16:** with the pattern `{ column, detail, .. }`, the Old body compiles against the four-member variant. The kernel test fails in the not-addressable case, and the engine test fails at its first `assert_eq!`. That `assert_eq!` sits at M's line 1113 (hunk new start 1095, plus 18), so at the head the branch's offset of 15 gives 1098.
- **M-17:** the kernel test fails in the unknown case. The engine 17 test's first `assert_eq!` fails at M 1138, which is 1123 on the branch.
- **M-16b:** writing `if true {` makes the third case, `built("abc", Some("ab"), None)`, gain sentence 1, so that assertion fails (M 1121, branch 1106). The kernel case has `nul_offset` Some and is unaffected.
- **M-17b:** writing `if true {` makes `unknown(&["a,b"])` gain " Available fields: .", so the second `assert_eq!` fails (M 1142, branch 1127).

Every row's prediction follows from the patch.

## Check 8. The fixtures

`node r-43-check8.mjs <repo> V C M` > r-43-check8.log (rc 0).

```js
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
const [repo, V, C, M] = process.argv.slice(2);
const show = (rev, p) => execFileSync('git', ['-C', repo, 'show', `${rev}:${p}`], { maxBuffer: 1 << 26 });
const h = (b) => createHash('sha256').update(b).digest('hex');
const stems = ['column_duplicated', 'column_is_geometry', 'column_is_identity', 'column_name_not_addressable', 'column_unknown', 'empty_list', 'too_many_columns', 'type_not_admitted'];
for (const s of stems) {
  const p = `protocol/skp/tests/data/v0-error-projection_${s}.json`;
  const v = show(V, p), c = show(C, p), m = show(M, p);
  const lv = v.toString('utf8').split('\n'), lm = m.toString('utf8').split('\n');
  const diffIdx = [];
  for (let i = 0; i < Math.max(lv.length, lm.length); i++) if (lv[i] !== lm[i]) diffIdx.push(i + 1);
  const onlyMsg = diffIdx.length > 0 && diffIdx.every((i) => /^  "message": /.test(lv[i - 1] || '') && /^  "message": /.test(lm[i - 1] || ''));
  console.log(`${s}: V ${v.length} B sha256 ${h(v)}\n   V vs C: ${Buffer.compare(v, c) === 0 ? 'EQUAL' : 'DIFFER'}; C sha256 ${h(c)}\n   V vs M: ${Buffer.compare(v, m) === 0 ? 'EQUAL' : 'DIFFER'}; M ${m.length} B sha256 ${h(m)}; lines differing ${diffIdx.join(',') || 'none'}; ${onlyMsg ? 'only the "message" line' : 'NOT only the message line'}; line counts V ${lv.length} M ${lm.length}`);
}
```

```text
column_duplicated: V 163 B sha256 c2a16ff58dfc34f2a78d3b735f8386123475fed642eb14c796031436685a4fed
   V vs C: EQUAL; C sha256 c2a16ff58dfc34f2a78d3b735f8386123475fed642eb14c796031436685a4fed
   V vs M: DIFFER; M 182 B sha256 417a47d9fc48b7ab6839ee490f1b22335db1833008ffd9ff19696e9df456cd9d; lines differing 3; only the "message" line; line counts V 8 M 8
column_is_geometry: V 185 B sha256 0f61e05adab3bfb0166ee303ebea3296f6f712966793a6c43e99124e14a0340a
   V vs C: EQUAL; C sha256 0f61e05adab3bfb0166ee303ebea3296f6f712966793a6c43e99124e14a0340a
   V vs M: DIFFER; M 226 B sha256 5ddbe18ad71a6d122964e346605444282ae66335ea348c48c2a5f1cef7f506b6; lines differing 3; only the "message" line; line counts V 8 M 8
column_is_identity: V 266 B sha256 0f82e93a320f2695841848c9ab62ad66b666cbc450e0a115317f837a1ef4781d
   V vs C: EQUAL; C sha256 0f82e93a320f2695841848c9ab62ad66b666cbc450e0a115317f837a1ef4781d
   V vs M: DIFFER; M 220 B sha256 3944745622a471f3fdec01943cda8ba95f5048a87de3509cb20edde64359128e; lines differing 3; only the "message" line; line counts V 9 M 9
column_name_not_addressable: V 630 B sha256 04e3b55d64f02f49c2bab3d39564d47051b4585a6206c18e881554d4f4f79f51
   V vs C: EQUAL; C sha256 04e3b55d64f02f49c2bab3d39564d47051b4585a6206c18e881554d4f4f79f51
   V vs M: DIFFER; M 576 B sha256 5bfe94b3970ef47435f934924dfd5626781e60dc2fd0774d2f5e6ae7a635acf6; lines differing 3; only the "message" line; line counts V 9 M 9
column_unknown: V 236 B sha256 efcff1dcf210e3faa44f4a4533f68facf705c4a9f17bb069bf32ecd324e8470a
   V vs C: EQUAL; C sha256 efcff1dcf210e3faa44f4a4533f68facf705c4a9f17bb069bf32ecd324e8470a
   V vs M: DIFFER; M 245 B sha256 9f2e4c108cea1e13b9ffe9ea3d3e0b941305384ff1e0912181dbfaba9b58d4a9; lines differing 3; only the "message" line; line counts V 9 M 9
empty_list: V 190 B sha256 f31a1bd243e71b6f59a2586323774acd704bee28a31c4e2210df55dd8308a5e1
   V vs C: EQUAL; C sha256 f31a1bd243e71b6f59a2586323774acd704bee28a31c4e2210df55dd8308a5e1
   V vs M: DIFFER; M 172 B sha256 e4584e6623a37d17d375290bcb54fcf599d5db9a09cef8795857c0721c86767e; lines differing 3; only the "message" line; line counts V 6 M 6
too_many_columns: V 203 B sha256 38850bb2cec1920a150525ffc3f95868bc8fdf4af1c465c29bc5b74ea13c7f4c
   V vs C: EQUAL; C sha256 38850bb2cec1920a150525ffc3f95868bc8fdf4af1c465c29bc5b74ea13c7f4c
   V vs M: DIFFER; M 182 B sha256 2a49126680c756c10297a6d48a03b27a92bbbe9a3aa98102fe1570d1611bf302; lines differing 3; only the "message" line; line counts V 9 M 9
type_not_admitted: V 548 B sha256 a2ec38bc10e3313c7df8fac4120e1535dfe0c394d7eae36207ea28cd5d7826f4
   V vs C: EQUAL; C sha256 a2ec38bc10e3313c7df8fac4120e1535dfe0c394d7eae36207ea28cd5d7826f4
   V vs M: DIFFER; M 543 B sha256 d1f967433fc6e942a8e621138437b59ee2949629d693670508340ea34dc0ed16; lines differing 3; only the "message" line; line counts V 10 M 10
```

All 8 are as stated: each equals C byte for byte and differs from M only on its `"message"` line. After the patch, §4.4 step 4 (head equals M's blob) follows for 8 of 8.

## Check 9. The ceiling and the date

The patch's numstat is 298 in and 45 out, 343 over 13 files (check 2). §7 and answer 8 say 343 over 13, each file equal to that numstat. That agrees.

The date edit replaces 10 bytes inside one line that is already added, so it does not change the count: SKP-V0.md stays at 2 in and 0 out.

The dated note's span is the patch's line 454, its only occurrence of "2026-12-17". It is the added line that begins `+> **Dated note (2026-12-17; no literal change).**`, line 1334 of SKP-V0.md at M. On the branch it lands at line 1266, in my simulated result.

```text
1334:> **Dated note (2026-12-17; no literal change).** The `message` of each of 
1266:> **Dated note (2026-12-17; no literal change).** The `message` of each of 
454:2026-12-17
```

Those three lines came from `git show M:protocol/skp/SKP-V0.md | grep -n -F`, then `grep -n -F` over r-44-sim/f05-patched.txt, then `grep -n -o -F` over the patch. The first two are cut at 80 columns by my display command. They are given only to show the line numbers, not as the lines' text.

The port-equality exception therefore covers exactly the 10 bytes "2026-12-17" in that one added line of protocol/skp/SKP-V0.md, and nothing else. Without the edit, port equality is EQUAL for 13 of 13 (check 3). With it, SKP-V0.md's added line differs only in that span.

The note's clauses hold at V:
- codes, `fields` and order unchanged;
- checks before lease and mint (check 12b);
- `protocol/data-plane/` absent from the patch;
- no `SkpError` member changed;
- "the literal §4 item 3 states stands" names no value;
- §4 item 13 is at V's line 305.

## Check 10. The three rules

Logged to r-47-check10.log (rc 0):

```text
--- lines 20-22 at F
9fa7a0b394f516593bfa10c2ffda7b998805c0a880f6501389ea19f5a36f92c9 *-
--- lines 20-22 at M
9fa7a0b394f516593bfa10c2ffda7b998805c0a880f6501389ea19f5a36f92c9 *-
--- main form section 10 fence lines 659-661 at M
9fa7a0b394f516593bfa10c2ffda7b998805c0a880f6501389ea19f5a36f92c9 *-
--- blob ids F, M
96aa9290e6e342429427e80bdaeec1fd43937128
96aa9290e6e342429427e80bdaeec1fd43937128
--- twin form lines mentioning the three rules
215:## 5. The twin's form, §0 to §10
382:**§10 The three rules.** As main's §10, the same three lines from the same filed message. Not touched (§7 below).
395:## 7. The three rules
```

The twin form names the rules by reference to main's §10, whose fence equals lines 20 to 22 (sha256 9fa7a0b3…). It gives one "Not touched" line per rule in the draft's section 7. Each rule against the patch:

1. Not touched. The patch has no path under frontends/ (`grep -c` for `^diff --git a/(frontends|protocol/data-plane)/` over the patch printed 0), and no operation, button or count changes.
2. Not touched. No scroll handler or control.
3. Not touched. No tool or camera code. The refusal stays synchronous and before the mint (check 12b).

Result: equal, untouched.

## Check 11. Where the branch shows `detail`

Read at V by symbol (r-48 to r-58; paraphrase, since the grep logs hold path, colon and line forms):

- **The Console's row.** `ConsolePanel`'s `ConsoleRow`, case "class-a", renders `<RefusalBlock refusal={formatRefusal(vm.refusal)} …/>` when `vm.outcome === "refused"`. `surfaceRegistry.ts` holds `{ class: "A", command: "viewport_query" }`. `formatRefusal` returns `fields: Object.entries(error.fields)` sorted, and `RefusalBlock` renders every `[key, value]` as `<dt>`/`<dd>`. So `detail` shows.
- **The Table tab, Filtered scope.** `TableTab` renders `{scope === "filtered" && snapshot.refusal !== null && <RefusalBlock refusal={snapshot.refusal} />}`. `TableSource.refuse` sets `this.refusal = formatRefusal(err.skpError)` for an `SkpCallError` from its `viewportQuery(…, this.opts.projection)`. So `detail` shows.
- **The map's strip.** App.tsx's `"attention.viewportRefusal"` renders `viewportRefusal.code` and `viewportRefusal.message` and a dismiss button: code and message only.
- **Beyond those two, also on the branch** (finding D-1). A refused filter Apply or clause change goes through `applyFilterWith`, then `applyFilter`, then `requestViewport`, then `issueQueryRef` (`issueViewportQuery`, or the candidate session's `reissueUnrestricted`, which rejects with the real `SkpCallError` per its own comment). That issues a `viewport_query` carrying the open's `projectionFor` columns. `applyFilter`'s catch returns `{ kind: "refused", refusal: formatRefusal(e.skpError) }`, which is rendered whole by:
  - `FilterPanel`: `setRefusal(outcome.kind === "refused" ? outcome.refusal : null)`, then `<RefusalBlock refusal={refusal} />`, in the Inspector's `"section.filter"`;
  - `ClauseCards`: `<RefusalBlock refusal={result.refusal} />`, from `changeClauses`;
  - `CommandBar`'s note: `<RefusalBlock refusal={note.refusal} />`, from `filter.addClause`, then `StudioLayout`'s `onAddClause`, then App.tsx's `changeClauses({ kind: "add", text: condition })`.

  A projection refusal on that path would show `detail` in all three. As for the Console and the Table, ordinary use does not reach it (D-6): `projectionFor` is SAME at V and is the only source of `columns`.

I did not read main's code for these three places. The ruling on them is the advisor's.

## Check 12. Posture, as the form plans it

The evidence:
- docs/09 at V, read by its headings and whole (r-60): Posture, Capability grants, Threats we design for, Local listening sockets, Predicate admission, Telemetry and training, To be specified.
- The Status and Context of ADR-019 and ADR-020 at V (r-61).
- The patch's paths: no frontends/, no src-tauri/, no capabilities/, no protocol/data-plane/.
- `viewport_query_mint` at V: `require_live`, then `build_viewport_query(ds, req).map_err(viewport_query_build_error_of)?`, before `open_engine_stream` and `self.tickets.mint` (r-62). The symbols are SAME as C.
- frontends/shell/src-tauri/src/commands.rs `viewport_query` calls `host.viewport_query(request)`, registered in src-tauri/src/lib.rs as `commands::viewport_query`.
- kernel binaries at V: `slice-host` (kernel/src/main.rs) and kernel/src/bin/publish-bundle.rs. Neither names `viewport_query`, and main.rs names no `SkpHost`.

Posture (a) changes nothing: docs/09's posture, grants, threats (field names from data already stood in these messages, and 16 and 17 keep `render_visible_escape`), sockets, predicate admission and telemetry are untouched by a change of eight message texts.
Posture (b) changes nothing: no file under protocol/data-plane/ changes, and every projection check stays in `build_viewport_query`, before `open_engine_stream` and `tickets.mint` (ADR-019's ticket admission and ADR-020's origin admission are untouched).
Posture (c) changes nothing: no file under frontends/shell/src-tauri/ or its capabilities/ changes, so the page's commands and capabilities are as before.
Posture (d) reaches: the change is compiled into the shell app, where the messages reach the page through the Tauri `viewport_query` command, and into the engine's and the kernel's cargo integration-test binaries, `b1_projection_hostile_names` and `skp_projection` among them; `slice-host` and `publish-bundle` link the changed crates but name no `viewport_query`.

---

## FINDINGS

### Correctness

None.

### Evidence

None.

### Architecture

None.

### Documentation (each must-fix before the merge; none blocks)

**D-1. Where the branch shows `detail` is wider than answer 4 and §9.3 name.**
- Evidence: check 11, by symbol at V. `FilterPanel` (`refusal` state from `onApply`, which is `handleApplyFilter`, `applyFilterWith`, then `applyFilter`), `ClauseCards` (`result.refusal` from `changeClauses`) and `CommandBar`'s note (`note.refusal`, from `filter.addClause` through `StudioLayout`'s `onAddClause` to `changeClauses`) each render the whole `RefusalBlock` for a refused `viewport_query`. Each sends the open's `projectionFor` columns.
- The form's §1 sentence ("the Console shows it, and the branch's Table tab shows it too") is not untrue, but answer 4 directs the build gates to two places only.
- Not reached in ordinary use (D-6).
- It goes to the advisor under ADV-2026-12-17-54 item 3 ("What a gate finds beyond the Console's row comes to me", paraphrased). Proposed amendment item 1 below.

**D-2. The draft's section 1, wording 17: the "Branch text, verbatim" fence is three lines that are not adjacent, with no elision mark.**
- Evidence: r-65 and `grep -x -F`. The three lines are at 232, 237 and 239 of engine/src/attributes.rs at V. Each line is verbatim; the block is not.
- This is code, not the human's words, so it is Documentation. It sits inside the byte-copied draft part, so the correction is an amendment.
- The Old of record, main's form §0.2 item 17 whole, is found once at V (check 4). Proposed amendment item 2 below.

**D-3. §4.4 step 2's "the reviewer's (f)" names no source.**
- Evidence: the check is "(f)" of the reviewer's build gate report for the main piece, state/consults/gates/2026-12-18-strings-g-ac10-wire-refusals-13-to-20-build-reviewer.md, section "(f) extra: the engine tests' literals against New 16 and New 17 with slots". A worker cannot run "(f)" from the form alone. Proposed amendment item 3 below.

**D-4. The span-check record at Z shows `'` where the code holds a backtick, in all nine key lines, under "Its output, whole".**
- Example from the record, whole line: `  - Its line `"refused: '{column}' is named twice in the declared projection"` is in 1 file(s) outside state/, governance/, site/ and spikes/: engine/src/attributes.rs. As the form names it.` At V the code line reads `"refused: `{column}` is named twice in the declared projection"`; my `git grep -F` with the backtick form matched it (check 4).
- The record does not say whether the script printed `'` or the filing changed it. The script lives in the session's scratch folder, outside the repository, so I cannot say which.
- The result itself is recomputed and unchanged: 9 of 9, clean (check 4).
- The fix belongs to the custodian, in the record, not the form. Suggested text for one line appended to that record: "In the output above each key line shows ' where the code at 270ab47f holds a backtick; <the script printed them so | they were changed at filing>. The form gate recomputed the result with the code's own bytes, 9 of 9 found whole once (state/consults/gates/2026-12-18-strings-g-ac10-wire-refusals-twin-on-release-v0-2-form-gate-reviewer.md, check 4)."

### Observations (no class; nothing owed)

- The exported patch is 29787 B with sha256 066215adb84459a3b7fc6178ade487d03ad7ead993f039f855aab210dd5b14ca, the same as the architect's reference. Answer 1 has the worker print these values but names none to compare against. Port equality (step 3) already proves the bytes per file, so nothing is owed. Since `git diff` output follows the user's configuration (prefixes, abbreviation length), a mismatch would be a false stop, not a false pass.
- My apply check used the index's LF blobs (`--cached`). The worker's `git apply` reads the working tree. If a checkout had CRLF working files the check could fail. Answer 1 then stops the worker and hands back, so that would be fail-safe.
- The draft's §2.4 "Not checked on the branch: `kernel/src/dataset_ref.rs` and `frontends/shell/e2e/residency-harness.mjs`" is closed by check 4: both exist at V and hold other texts. The e2e README the draft's §2.5 did not read holds no Old fragment.

### Proposed corrections (exact text, appended at the form's end under "## Amendments"; the reviewer's words, not the human's)

```text
### Amendment 1 — the form gate, attempt 1 (the reviewer's words, not the human's)

1. Answer 4 and §9.3, where the branch shows `detail`. At release/v0.2 270ab47fa7e4cfcdcb601b8c129267860263a945 a refused `viewport_query` also reaches `RefusalBlock` (`frontends/shell/src/admission/RefusalBlock.tsx`), which lists every member of `fields`, in three more places: `FilterPanel` (`frontends/shell/src/filter/FilterPanel.tsx`, its `refusal` state from `onApply`, which is App.tsx's `handleApplyFilter` through `applyFilterWith` to `applyFilter`); `ClauseCards` (`frontends/shell/src/filter/ClauseCards.tsx`, `result.refusal`, from App.tsx's `changeClauses`); and `CommandBar`'s note (`frontends/shell/src/command/CommandBar.tsx`, `note.refusal`, from `filter.addClause` through `StudioLayout`'s `onAddClause` to `changeClauses`). Each sends the open's `projectionFor` columns, so none is reached in ordinary use (D-6). Each build gate names these three places beside the Console's row and the Table tab in its Filtered scope, and the finding goes to the advisor (ADV-2026-12-17-54 item 3).
2. The draft's section 1, wording 17: its fence "Branch text, verbatim" holds three lines of the `ColumnUnknown` arm of `engine/src/attributes.rs` that are not adjacent at 270ab47f (the format-string line, the `; {omitted} …` write and the closing `write!(f, ")")`), joined with no elision mark. Each line is verbatim; the block is not. The Old of record is main's form §0.2, item 17, whole.
3. §4.4 step 2, "the reviewer's (f)": the check (f) of `state/consults/gates/2026-12-18-strings-g-ac10-wire-refusals-13-to-20-build-reviewer.md`, its byte-check script, which compares the five engine-test literals (three in `the_not_addressable_message_shows_only_the_sentences_that_apply`, two in `the_unknown_field_message_states_the_names_left_out_for_a_comma`) with New 16, New 17 and the advisor's sentence of ADV-2026-12-15-07 item 10, each slot filled.
```

No byte of the human's was found different. All 8 New fences equal block (iii)'s lines, and the three-rules lines equal their source.

---

## Files read

As git objects through D:/wt/read-main-1218r:
- **At F:**
  - governance/forms/protocol/G-AC10-WIRE-REFUSALS-TWIN-ON-RELEASE-V0-2-PREREGISTRATION.md: whole.
  - state/drafts/2026-12-18-strings-g-ac10-wire-refusals-twin-on-release-v0-2-architect-draft.md: whole by script; read by eye at lines 1 to 12 and 420 to 456.
  - state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-iii.md: lines 50 to 99, by script lines 82 to 96 (from M, same blob).
  - The ruling files, each whole: ADV-2026-12-18-11, ADV-2026-12-18-07, ADV-2026-12-17-53, ADV-2026-12-17-54, ADV-2026-12-17-55, ADV-2026-12-16-56 and ADV-2026-12-17-39.
  - state/directives/2026-12-17-the-humans-message-design-direction-for-map-studio-the-finder-prototype-as-reference-panels-history-command-bar-three-rules-a-finishing-pass.md: whole.
  - `ls-tree` of state/directives/ and state/consults/gates/.
- **At Z:** state/consults/2026-12-18-the-wire-twin-form-the-span-check-at-the-branch-tip-by-the-custodians-script.md, whole, plus the `git diff --stat F Z`.
- **At M:**
  - governance/forms/protocol/G-AC10-WIRE-REFUSALS-13-TO-20-PREREGISTRATION.md: whole, with Amendments 1 to 4.
  - The 8 fixtures: whole, by script.
  - protocol/skp/SKP-V0.md: by grep for the note.
  - ADV-2026-12-15-07: by script, item 10's fence.
  - state/consults/gates/2026-12-18-strings-g-ac10-wire-refusals-13-to-20-build-reviewer.md: by grep for "(f)" at F.
- **The diffs:** `git diff P M`, whole, as r-19-pr444-net.patch; `git diff C V` over engine/src/attributes.rs (hunk text), engine/src/fixture.rs (hunk headers and two hunks), engine/src/identity.rs (hunk headers), engine/src/stream.rs and protocol/skp/src/v0/error.rs (whole diffs), and engine/src/dataset.rs (hunk headers).
- **At V, in part:**
  - engine/src/attributes.rs: lines 60 to 142, 226 to 241 and 480 to 497, the symbols of check 6 by script, and the whole file by script for check 4.
  - kernel/src/skp.rs: lines 1055 to 1075 and 1433 to 1533 by grep, plus the symbols by script.
  - kernel/tests/skp_projection.rs: lines 40 to 62, 700 to 712 and 835 to 850, plus grep.
  - kernel/tests/watch_support/mod.rs: grep. kernel/Cargo.toml: lines 1 to 25. kernel/src/main.rs: grep.
  - engine/src/identity.rs: lines 60 to 110. engine/src/addressability.rs, engine/src/dataset.rs `probe_schema`, engine/src/fixture.rs `write_hostile_names` and `HostileColumn`, engine/src/stream.rs, protocol/skp/src/v0/error.rs `SkpError`, protocol/skp/src/v0/mod.rs and handles.rs: by script or grep.
  - protocol/skp/SKP-V0.md: lines 1240 to 1268 and 303 to 306.
  - frontends/shell/src/admission/RefusalBlock.tsx: lines 25 to 53 (as exported). formatRefusal.ts: 30 to 60. console/ConsolePanel.tsx: 160 to 185. table/tableSource.ts: 245 to 275, plus grep. table/TableTab.tsx: 130 to 150.
  - App.tsx: 330 to 400, 1105 to 1135, 1575 to 1640, 1800 to 1830, 1960 to 1995, 2160 to 2180, 2240 to 2262 and 2514 to 2526, plus grep.
  - filter/FilterPanel.tsx, filter/ClauseCards.tsx, command/CommandBar.tsx, layout/StudioLayout.tsx, console/surfaceRegistry.ts, skp/client.ts, streaming and residency callers, attributes/projection.ts (lines 1 to 25), skp/__tests__/fixtures.test.ts (lines 480 to 505), src-tauri/src/commands.rs and lib.rs: grep, as noted.
  - docs/09_Security_and_Privacy.md: whole. docs/adr/ADR-019-control-plane-admission-tickets.md: lines 1 to 42, Status and Context. docs/adr/ADR-020-data-plane-origin-admission-for-an-embedded-consumer.md: lines 1 to 55, Status, History and Context.
- **D:/wt-data/twin-wire-1218/ref:** the directory listing, and the sha256 of pr444-net.diff. Nothing else opened.

REPORT PATH: state/consults/gates/2026-12-18-strings-g-ac10-wire-refusals-twin-on-release-v0-2-form-gate-reviewer.md

No call was refused.