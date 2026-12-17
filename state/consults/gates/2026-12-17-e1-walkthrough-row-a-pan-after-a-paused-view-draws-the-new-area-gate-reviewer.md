GATE: PASS WITH NOTES — cut/e1-walkthrough-row-a-pan-after-a-paused-view-draws-the-new-area @ 64dff9da71fd2b6ddb4fa5e79932c3894626b541; base 196e0d3b93def13bb259e8732e5a191f1957f765; block equal; head file equal; sentences 4 equal of 4; point 4 confirmed (the fixture grid and row order; which features are drawn first was not read); quotes rc 0; cites rc 0; three rules touched none; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) no

## Branch facts (paraphrase)
- `git -C D:/wt/e1row rev-parse HEAD` returns 64dff9da71fd2b6ddb4fa5e79932c3894626b541.
- `merge-base HEAD F` returns 196e0d3b93def13bb259e8732e5a191f1957f765, which is B.
- `status --porcelain` is empty, both at the start and at the end.
- The form commit f8c162caba84 is an ancestor of B, so the branch was cut after the form's commit.
- E-1's merge 631693f7cb64 is an ancestor of B.
- Between B and F the form changed only by an append: its bytes at B are a byte prefix of its bytes at F (Amendment 1, 12 lines).
- Open point 3 was met before the commit. The filed wheel-anchor read (state/consults/2026-12-17-e1-walkthrough-row-a-pan-after-a-paused-view-draws-the-new-area-wheel-anchor-read-reviewer.md, at F) has the verdict line CONFIRMED. Its file's last commit is 196e0d3b9 at 13:03:52+01:00, and the worker's commit is at 13:24:40+01:00.

## Numstat (git diff --numstat B HEAD)
```
24	0	frontends/shell/MANUAL-WALKTHROUGH.md
```

## Check 1 and 2 — script D:/wt-data/e1row-1217/rev/check12.mjs
```
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
const W = 'D:/wt/e1row';
const B = '196e0d3b93def13bb259e8732e5a191f1957f765';
const F = '9d5a8e61c4a22eb9b6c02d3137f04262d6bfd185';
const H = '64dff9da71fd2b6ddb4fa5e79932c3894626b541';
const FORM = 'governance/forms/frontends/E1-WALKTHROUGH-ROW-A-PAN-AFTER-A-PAUSED-VIEW-DRAWS-THE-NEW-AREA-PREREGISTRATION.md';
const WALK = 'frontends/shell/MANUAL-WALKTHROUGH.md';
const git = (...a) => execFileSync('git', ['-C', W, ...a], { maxBuffer: 1 << 28 });
const sha = (b) => createHash('sha256').update(b).digest('hex');
let fail = 0;
function out(k, v) { console.log(k + ': ' + v); }
// check 1
const head = git('rev-parse', 'HEAD').toString().trim();
out('head', head); if (head !== H) fail++;
const parents = git('log', '--format=%P', '-1', H).toString().trim();
out('parents', parents); if (parents !== B) fail++;
const count = git('rev-list', '--count', B + '..' + H).toString().trim();
out('commits over B', count); if (count !== '1') fail++;
const numstat = git('diff', '--numstat', B, H).toString();
out('numstat', JSON.stringify(numstat));
const rows = numstat.trim().split('\n');
const [ins, del, path] = rows[0].split('\t');
const ok1 = rows.length === 1 && path === WALK && Number(ins) <= 50 && del === '0';
out('numstat one file, ins<=50, del 0', ok1); if (!ok1) fail++;
const msg = git('log', '--format=%B', '-1', H).toString();
const lines = msg.split('\n');
out('subject', lines[0]);
const so = lines.filter((l) => /^signed-off-by:/i.test(l));
out('sign-off lines', so.length);
const cn = git('log', '--format=%cn', '-1', H).toString().trim();
const ce = git('log', '--format=%ce', '-1', H).toString().trim();
const expect = 'Signed-off-by: ' + cn + ' <' + ce + '>';
const soGit = so.length === 1 && so[0] === expect;
out('sign-off equals committer identity (git -s form)', soGit); if (!soGit) fail++;
const trailers = lines.filter((l) => /^[A-Za-z-]+: /.test(l) && !/^signed-off-by:/i.test(l)).map((l) => l.split(':')[0]);
out('other trailer keys', trailers.join(','));
// check 2
const formAt = (rev) => git('show', rev + ':' + FORM);
function fence(buf) {
  const t = buf.toString('utf8');
  const ls = t.split(/(?<=\n)/);
  const hi = ls.findIndex((l) => l.startsWith('## The block the worker appends'));
  if (hi < 0) throw new Error('heading missing');
  let s = -1;
  for (let i = hi + 1; i < ls.length; i++) { if (ls[i] === '````text\n') { s = i; break; } }
  let e = -1;
  for (let i = s + 1; i < ls.length; i++) { if (ls[i] === '````\n') { e = i; break; } }
  if (s < 0 || e < 0) throw new Error('fence missing');
  return Buffer.from(ls.slice(s + 1, e).join(''), 'utf8');
}
const fF = fence(formAt(F));
let fB;
try { fB = fence(formAt(B)); out('form at B', 'present'); } catch (e) { out('form at B', 'error ' + e.message); fB = null; }
const blockEq = fB !== null && Buffer.compare(fF, fB) === 0;
out('fence F == fence B', blockEq); if (!blockEq) fail++;
const nl = fF.toString('utf8').split('\n').length - 1;
out('block lines', nl);
out('block bytes', fF.length);
out('block sha256', sha(fF));
const wB = git('show', B + ':' + WALK);
const wH = git('show', H + ':' + WALK);
const exp = Buffer.concat([wB, fF]);
const headEq = Buffer.compare(exp, wH) === 0;
out('B file bytes', wB.length);
out('B file ends with newline', wB[wB.length - 1] === 0x0a);
out('head file bytes', wH.length);
out('head file == B file + fence', headEq); if (!headEq) fail++;
const endsNl = wH[wH.length - 1] === 0x0a;
out('head file ends with newline', endsNl); if (!endsNl) fail++;
out('head file has CR', wH.includes(0x0d));
out('block has CR', fF.includes(0x0d));
const wt = execFileSync('git', ['-C', W, 'hash-object', WALK]).toString().trim();
const hb = git('rev-parse', H + ':' + WALK).toString().trim();
out('worktree file blob == head blob', wt === hb);
out('FAILS', fail);
process.exit(fail ? 1 : 0);
```
Output (D:/wt-data/e1row-1217/rev/check12.out); exit code rc=0:
```
head: 64dff9da71fd2b6ddb4fa5e79932c3894626b541
parents: 196e0d3b93def13bb259e8732e5a191f1957f765
commits over B: 1
numstat: "24\t0\tfrontends/shell/MANUAL-WALKTHROUGH.md\n"
numstat one file, ins<=50, del 0: true
subject: docs: E-1's walkthrough row AK1: a zoom in after a paused over-budget view draws the new area (ADV-2026-12-17-38 item 8)
sign-off lines: 1
sign-off equals committer identity (git -s form): true
other trailer keys: docs,Co-Authored-By,Claude-Session
form at B: present
fence F == fence B: true
block lines: 24
block bytes: 4740
block sha256: 732a8f5445769af4507fe232f6a4df3eb275746e9218ebed61adbf23798bdff4
B file bytes: 418650
B file ends with newline: true
head file bytes: 423390
head file == B file + fence: true
head file ends with newline: true
head file has CR: false
block has CR: false
worktree file blob == head blob: true
FAILS: 0
```
The "docs" entry in the trailer keys is the subject line, which the script's loose pattern also matched; it is not a trailer. The trailers are Co-Authored-By and Claude-Session. Recent commits on main carry the same attribution trailer. There is one sign-off line, and it is git's own form.

## Check 3 — script D:/wt-data/e1row-1217/rev/check3.mjs
```
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
const W = 'D:/wt/e1row';
const H = '64dff9da71fd2b6ddb4fa5e79932c3894626b541';
const B = '196e0d3b93def13bb259e8732e5a191f1957f765';
const git = (...a) => execFileSync('git', ['-C', W, ...a], { maxBuffer: 1 << 28 });
const ts = git('show', H + ':frontends/shell/src/residency/residencyStatus.ts').toString('utf8');
const head = git('show', H + ':frontends/shell/MANUAL-WALKTHROUGH.md');
const base = git('show', B + ':frontends/shell/MANUAL-WALKTHROUGH.md');
const block = head.subarray(base.length).toString('utf8');
// quotes in the block: *"...."* spans
const quotes = [...block.matchAll(/\*"([^"]*)"\*/g)].map((m) => m[1].replace(/`/g, ''));
console.log('quoted spans found: ' + quotes.length);
function constOf(name) {
  const re = new RegExp('const ' + name + ' =\\s*"([^"]*)";');
  const m = ts.match(re);
  if (!m) throw new Error('no const ' + name);
  return m[1];
}
function tmpl(startsWith) {
  const all = [...ts.matchAll(/`([^`]*)`/g)].map((m) => m[1]);
  const hits = all.filter((s) => s.startsWith(startsWith));
  if (hits.length !== 1) throw new Error('template hits ' + hits.length + ' for ' + startsWith);
  return hits[0].replace(/\$\{status\.residentFeatureCount\}/g, '<N>');
}
const STALLED = constOf('STALLED_SUFFIX');
const SPS = constOf('SETTLED_PARTIAL_SUFFIX');
const SPW = constOf('SETTLED_PARTIAL_WITHIN_BUDGET_TEXT');
const overBase = tmpl('Showing ${status.residentFeatureCount} features — parts');
const within = tmpl('Showing all features in view.');
const expected = [
  ['residencyStatusText candidate-over-budget, viewportTotal null base + STALLED_SUFFIX', overBase + STALLED],
  ['residencyStatusText candidate-within-budget, final return (not partial, not partial-failure)', within],
  ['SETTLED_PARTIAL_SUFFIX (its leading space dropped: the quote is the words the sentence ends with)', SPS.replace(/^ /, '')],
  ['SETTLED_PARTIAL_WITHIN_BUDGET_TEXT', SPW],
];
console.log('SETTLED_PARTIAL_SUFFIX leading char is a space: ' + (SPS[0] === ' '));
let fail = 0;
let eq = 0;
for (let i = 0; i < Math.max(quotes.length, expected.length); i++) {
  const q = quotes[i];
  const [sym, e] = expected[i] || ['(none)', undefined];
  const same = q !== undefined && e !== undefined && Buffer.compare(Buffer.from(q), Buffer.from(e)) === 0;
  console.log('--- sentence ' + (i + 1));
  console.log('block : ' + q);
  console.log('symbol: ' + sym);
  console.log('code  : ' + e);
  console.log(same ? 'equal' : 'differ');
  if (same) eq++; else fail++;
}
// check the over-budget sentence also ends with the suffix in the code's form
console.log('over-budget + SETTLED_PARTIAL_SUFFIX ends with quoted case-2 words: ' + (overBase + SPS).endsWith(quotes[2]));
console.log('sentences equal ' + eq + ' of ' + quotes.length);
process.exit(fail ? 1 : 0);
```
Output (D:/wt-data/e1row-1217/rev/check3.out); exit code rc=0:
```
quoted spans found: 4
SETTLED_PARTIAL_SUFFIX leading char is a space: true
--- sentence 1
block : Showing <N> features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling is paused until the next pan or zoom.
symbol: residencyStatusText candidate-over-budget, viewportTotal null base + STALLED_SUFFIX
code  : Showing <N> features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling is paused until the next pan or zoom.
equal
--- sentence 2
block : Showing all features in view. <N> features loaded, including any outside the view.
symbol: residencyStatusText candidate-within-budget, final return (not partial, not partial-failure)
code  : Showing all features in view. <N> features loaded, including any outside the view.
equal
--- sentence 3
block : Filling has finished for this view — the render budget is full; pan or zoom to see other areas.
symbol: SETTLED_PARTIAL_SUFFIX (its leading space dropped: the quote is the words the sentence ends with)
code  : Filling has finished for this view — the render budget is full; pan or zoom to see other areas.
equal
--- sentence 4
block : Filling has finished for this view — some areas were not loaded; pan or zoom to load them.
symbol: SETTLED_PARTIAL_WITHIN_BUDGET_TEXT
code  : Filling has finished for this view — some areas were not loaded; pan or zoom to load them.
equal
over-budget + SETTLED_PARTIAL_SUFFIX ends with quoted case-2 words: true
sentences equal 4 of 4
```
Which over-budget branch is shown: sentence 1 uses the template for `viewportTotal` null. In the shell's product code, the only emitter of `candidate-over-budget` is in `candidateArmSession.ts`, and it sets `viewportTotal: null` (line 788). Its doc comment says the total is always null in this cut. So the operator sees the null-branch sentence, and the quote matches it. residencyStatus.ts is unchanged between B and HEAD.

## Check 6 — script D:/wt-data/e1row-1217/rev/check6.mjs
```
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
const W = 'D:/wt/e1row';
const F = '9d5a8e61c4a22eb9b6c02d3137f04262d6bfd185';
const MSG = 'state/directives/2026-12-17-the-humans-message-design-direction-for-map-studio-the-finder-prototype-as-reference-panels-history-command-bar-three-rules-a-finishing-pass.md';
const FORM = 'governance/forms/frontends/E1-WALKTHROUGH-ROW-A-PAN-AFTER-A-PAUSED-VIEW-DRAWS-THE-NEW-AREA-PREREGISTRATION.md';
const git = (...a) => execFileSync('git', ['-C', W, ...a], { maxBuffer: 1 << 28 });
const sha = (b) => createHash('sha256').update(b).digest('hex');
const msgLines = git('show', F + ':' + MSG).toString('utf8').split(/(?<=\n)/);
const span = msgLines.slice(19, 22).join('');
console.log('message lines 20-22 sha256: ' + sha(Buffer.from(span, 'utf8')));
console.log('message has CR: ' + msgLines.join('').includes('\r'));
const form = git('show', F + ':' + FORM).toString('utf8');
const fl = form.split(/(?<=\n)/);
const ai = fl.findIndex((l) => l.startsWith('## Amendment 1'));
console.log('amendment heading line: ' + (ai + 1));
const ruleLines = [];
for (let i = ai + 1; i < fl.length; i++) if (fl[i].startsWith('- ')) ruleLines.push(fl[i]);
const am = ruleLines.join('');
console.log('amendment rule lines: ' + ruleLines.length);
console.log('amendment three lines == message lines 20-22: ' + (am === span));
const stated = '9fa7a0b394f516593bfa10c2ffda7b998805c0a880f6501389ea19f5a36f92c9';
console.log('stated hash in amendment present: ' + form.includes(stated));
console.log('stated hash == recomputed: ' + (stated === sha(Buffer.from(span, 'utf8'))));
const msgCommit = git('log', '--format=%H', '-1', F, '--', MSG).toString().trim();
console.log('message file last changed at: ' + msgCommit);
const ok = am === span && stated === sha(Buffer.from(span, 'utf8'));
process.exit(ok ? 0 : 1);
```
Output (D:/wt-data/e1row-1217/rev/check6.out); exit code rc=0:
```
message lines 20-22 sha256: 9fa7a0b394f516593bfa10c2ffda7b998805c0a880f6501389ea19f5a36f92c9
message has CR: false
amendment heading line: 71
amendment rule lines: 3
amendment three lines == message lines 20-22: true
stated hash in amendment present: true
stated hash == recomputed: true
message file last changed at: 7afbfb5e2d770a9b875b31878ebd9823d9659858
```
The commits Amendment 1 names check out:
- f8c162caba8459fd4594bdc92386a93b4b56f5fb added the form, at 11:59:59+01:00.
- 84b311381c90fb2a0b3e4e75fbf9f6891903545e added the ADV-39 ruling, at 11:42:52+01:00.

## Form append-only since B — script D:/wt-data/e1row-1217/rev/check-append.mjs
```
import { execFileSync } from 'node:child_process';
const W = 'D:/wt/e1row';
const P = 'governance/forms/frontends/E1-WALKTHROUGH-ROW-A-PAN-AFTER-A-PAUSED-VIEW-DRAWS-THE-NEW-AREA-PREREGISTRATION.md';
const g = (r) => execFileSync('git', ['-C', W, 'show', r + ':' + P]);
const b = g('196e0d3b93def13bb259e8732e5a191f1957f765');
const f = g('9d5a8e61c4a22eb9b6c02d3137f04262d6bfd185');
const pre = Buffer.compare(f.subarray(0, b.length), b) === 0;
console.log('form at B is a byte prefix of form at F: ' + pre + ' (B ' + b.length + ' bytes, F ' + f.length + ' bytes)');
process.exit(pre ? 0 : 1);
```
Output; exit code rc=0:
```
form at B is a byte prefix of form at F: true (B 9487 bytes, F 11058 bytes)
```

## Check 5 — the two checks the form names
`node D:/wt/e1row/scripts/plan/verify-cites.mjs`, foreground, output to D:/wt-data/e1row-1217/rev/verify-cites.out, rc=0. Its last line:
```
verify:cites PASS — every rooted (in-tree) path:line reference across 5704 file(s) resolves. (308 loose reference(s) advised above.)
```
Only one of the 308 advisories names the walkthrough or the form. It is about the walkthrough's line 914, which predates this piece and is not in the diff.

`node D:/wt/e1row/scripts/plan/verify-quotes.mjs`:
- First run: the tool moved it to the background. The notice came, and I read my own log D:/wt-data/e1row-1217/rev/verify-quotes.out, whose last line was PASS. The exit code I had echoed went to the tool's task file, which I did not open.
- Second run: to have the exit code, I ran it again with the code written to D:/wt-data/e1row-1217/rev/verify-quotes-2.rc. The tool moved it to the background as well. After its notice the .rc file reads rc=0, and the two logs are byte-identical (cmp rc 0).

Last line, from D:/wt-data/e1row-1217/rev/verify-quotes-2.out:
```
verify:quotes PASS — 400 checked, 368 verified, 30 baselined, 2 advisory, 0 baseline entry errors, 0 hash-reference errors (2 hash-baselined), 0 hash-baseline entry errors, 984 ruling cites resolved, 0 ruling-cite errors.
```

## Check 4 — open point 4 (ADV-2026-12-17-38 item 4)
I read the `parcel` grid in engine/src/fixture.rs.
- `CoordinateDomain::grid` gives a cell of 40.0 for `Lv95Metres`. `Lv95Metres` is the `FixtureSpec` default domain.
- `parcel` puts feature id `id` in column `gx = id % cols` and row `gy = id / cols`, with `cols = ceil(sqrt(features))`. Its centre is at `cy = y_lo + gy*cell + cell/2`, so ids fill row by row from `y_lo` (the bottom) upward.
- `grid_bounds` gives `rows = ceil(features/cols)`. For 100000 features (Part K's fixture command) that is 317 columns by 316 rows, so the layer is about as tall as it is wide.

This confirms two parts of the block's words: the layer goes on above its bottom strip, and it is about as tall as a full-width bottom strip is wide. I did not read which features the candidate arm draws first over budget; that is fill order, not something fixture.rs holds. So the words "the strip drawn first at its bottom" are confirmed only for where the low-id rows lie. I did not read make-fixture's flag handling to confirm that it keeps the default domain. Either domain gives the same column and row counts.

## Check 6 — the three rules, touched or not
- "An operation says which records it will use…" (the first rule; paraphrase): not touched. No operation, button or string changes, and the diff is one markdown file.
- Scrolling never changes a closed control: not touched. No control or input handler changes.
- Opening a tool never moves the map: not touched. No tool or camera code changes.

Ground for all three: the numstat names only frontends/shell/MANUAL-WALKTHROUGH.md. No code, config or app string changes.

## Check 7 — posture (ADV-2026-11-29-06)
- (a) docs/09 changes nothing. Its sections are Posture, Capability grants, Threats we design for, Local listening sockets, Predicate admission, Telemetry and training, and To be specified, and all of them govern app behaviour. The diff changes no code and does not touch docs/ (an empty diff stat over src-tauri, engine, kernel, protocol, renderer and docs).
- (b) How the data plane admits a consumer changes nothing. No file under protocol/, kernel/, engine/ or src-tauri/ changed, and ADR-019 and ADR-020 are untouched. I read only their file names.
- (c) What the page may call changes nothing. frontends/shell/src-tauri (capabilities/default.json among it) is unchanged. The walkthrough is not a bundle resource: the tauri.conf.json `resources` block lists bundle-viewer/dist, viewer-asset-hashes.json and NOTICE.txt only.
- (d) The change does not reach an integration binary. A git grep at HEAD found no code that reads the file's contents (no include_str, readFile or read_to_string naming it). Its mentions in .rs, .mjs and .ts files are comments or console text. tools/corpus/MANIFEST.json cites the file's lines 933 to 935, which the append does not move.

## Findings
- **Correctness:** none.
- **Evidence:** none.
- **Documentation (must-fix before the merge):** none against the piece.
- **Process note (does not block):** ADV-2026-12-17-38's preamble names the draft's clause check as "which the reviewer reads" (verbatim, from the filed ruling's line 5). My brief did not name the draft, and I did not read that clause check. The custodian should confirm another gate read it, for example the wheel-anchor read, or route it to the advisor.

## Verdict on the worker's departures
- **W-1:** this is a departure from committing only on the check's exit code. It harmed nothing: my rerun of verify-quotes at the branch head exits 0 with PASS, and the commit is byte-correct. It does not block.
- **W-2:** the worker's reading is correct. The block quotes case (2)'s words as what the over-budget sentence is "ending", and those words equal `SETTLED_PARTIAL_SUFFIX` without its leading space. The code builds that sentence as `${base}${SETTLED_PARTIAL_SUFFIX}`, and I checked that the sentence ends with the quoted words. It does not block.

## Files read, and the part read
- The form at F, whole (saved to rev/form-F.md).
- ADV-2026-12-17-38's directive at F, whole.
- ADV-2026-12-17-39's directive at F, whole.
- The human's message at F: lines 20 to 22 printed, and the whole file hashed by script.
- The diff B..HEAD: its header and tail printed; the whole of it compared by script.
- The commit message.
- frontends/shell/src/residency/residencyStatus.ts at HEAD: lines 410 to 507 (`STALLED_SUFFIX`, `SETTLED_PARTIAL_SUFFIX`, `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT`, `residencyStatusText`).
- engine/src/fixture.rs: `CoordinateDomain::grid` (lines 80 to 109), `FixtureSpec::default` (lines 828 to 857), `grid_bounds` (lines 1105 to 1119) and `parcel` (lines 1566 to 1590).
- frontends/shell/MANUAL-WALKTHROUGH.md: lines 753 to 760 (Part K's fixture and its command).
- frontends/shell/src/residency/*.ts: a grep for `viewportTotal` only.
- docs/09_Security_and_Privacy.md: its headings and lines 1 to 12.
- docs/adr: the file names of ADR-019 and ADR-020 only.
- frontends/shell/src-tauri/tauri.conf.json: lines 36 to 50.
- The file names under capabilities/.
- git grep at HEAD for the walkthrough's name in code and config files.
- The wheel-anchor read at F: its first three lines.
- The heads of scripts/plan/verify-quotes.mjs and verify-cites.mjs, by grep only, for how each finds the repository root.
- The two check logs in rev.

## Paths needed and not given
state/drafts/2026-12-17-e1-walkthrough-row-a-pan-after-a-paused-view-draws-the-new-area-architect-draft.md, for the draft's clause check that ADV-38's preamble names. I did not read it.

## Departures from this brief
1. I read three things beyond the brief's list: the wheel-anchor read's first three lines (to see whether open point 3's precondition held before the commit), a grep of `viewportTotal` in the shell's residency code (to settle which over-budget template the operator sees), and the walkthrough's Part K fixture lines and tauri.conf.json's resources block (for point 4 and posture (d)).
2. I ran verify-quotes twice, for the reason given under check 5. The tool moved both runs, and the first verify-quotes run, to the background despite foreground calls. I waited only by the completion notices and read only my own logs in rev.
3. The first verify-quotes run and the verify-cites run were issued in the same message, so they ran side by side.

REPORT PATH: state/consults/gates/2026-12-17-e1-walkthrough-row-a-pan-after-a-paused-view-draws-the-new-area-gate-reviewer.md

No call was refused.

---

## Addendum, the same reviewer: the row draft's clause check

*Filed by the custodian with the gate it belongs to. ADV-2026-12-17-38's preamble gives the clause check of the row's architect draft to the reviewer; the custodian's brief did not name it, and the same reviewer, resumed with its context, read it after the gate above. Its second hand-back follows whole.*

ADDENDUM: clause check read — clauses 18; in the block 18; ground holds at head 18 (16 by my own read of the symbol, clause 6 in part, clause 4 by the record, clause 7 partly by the filed wheel-anchor read); not covered 6; findings 0

All 18 clauses the architect's clause check names are in the block as committed at 64dff9da, and every ground still holds at head. Nothing blocks.

**Why the draft's ground carries over to head.** The draft read main at 9f33157d488451848276787c70d23fa52d7b5e86, which is an ancestor of B. `git log 9f33157d..64dff9da -- frontends/shell/src` lists no commit, so every shell source file the check names is byte-unchanged between the draft's read and head. I still read each symbol at head myself; the grounds are in the table.

## Table: each clause of the draft's section 4 (draft at F, its lines 79 to 116), the block's words, and the ground at head

| # | Clause (paraphrase) | In the block at 64dff9da (the block's words) | Ground at head, by my read |
|---|---|---|---|
| 1 | Runs only on a build carrying E-1's fix | Yes: "a dev build of `main` at or after E-1's merge commit `631693f7`" | Holds. `if (plannedUnderFlag && fits)` in `handleViewportChange` (candidateArmSession.ts, line 1713). 631693f7 is an ancestor of B and is PR 435's merge. |
| 2 | No duration appears | Yes: "No duration appears in the row or its expected outcome" | Holds. My scan of the block found only "second" three times, each an ordinal ("no second camera change", "a second pan or zoom"), never a duration. |
| 3 | A fresh launch with no DevTools call runs the default arm and tile size | Yes: "Launch it fresh … so the map runs the shipped default arm and tile size" | Holds. `DEFAULT_RESIDENCY_ARM` is `"candidate"` (residencyArm.ts, line 50), and `currentArm` starts at it (line 58). The tile size: `getResidencyTileSizeLevel()` returns null until a gated set (residencyTileSizeLevel.ts doc). App.tsx passes it as `tileGridLevel`, the session passes `deps.tileGridLevel ?? undefined` (candidateArmSession.ts, line 962), and `opts.level ?? DEFAULT_TILE_GRID_LEVEL` (tileViewportStreamManager.ts, line 421) falls back to `"medium"` (tileGridConstants.ts, line 35). |
| 4 | `release/v0.2` does not carry E-1's fix | Yes: "not a `release/v0.2` build, which does not carry E-1's fix (the form's §2.5)" | Holds by the record. E-1's form at head has its §2.5 paragraph and its Amendment 1 item 20. I did not read the branch, nor did the draft. |
| 5 | Wheeling out notch by notch reaches the paused sentence, which then stands | Yes: the step's "wheel out one notch at a time … until the status line reads the paused sentence" | Holds by reading. `fillActivity` returns `"stalled"` on queued > 0, over budget and no headroom (residencyStatus.ts). `emitResidencyStatus` passes it as `stalled`. The `outcome.overBudget` branch of `ingestAndMaybeEstablishFrame` calls `manager.setOverBudget(true, …)`. `drainQueueIfRoom` returns while `overBudgetFlag` is set. |
| 6 | The layer goes on above the drawn features; it is about as tall as the strip drawn first at its bottom is wide | Yes: "the layer goes on there, since it is about as tall as the strip drawn first at its bottom is wide" | Holds in part (the draft said cannot say; my gate read `parcel`). `parcel`: `gx = id % cols`, `gy = id / cols`, `cy = y_lo + gy*cell + cell/2`, with `cols` 317. `grid_bounds` gives 316 rows. So ids 0 to 9999 fill the bottom 32 rows across the full width, and the layer is about square. `UNTILED_FIRST_LOOK_ROW_LIMIT` is 10_000 (tileGridConstants.ts, line 185). That the first look delivers the lowest ids, in file order, is Part L's note, not my read. |
| 7 | Wheel in toward that point | Yes: "Wheel in toward that point in one continuous motion" | Holds. `controller: true` at WorkingCanvas.tsx, line 2098, by my read. That the wheel zooms about the pointer rests on the filed wheel-anchor read (CONFIRMED, deck.gl core 9.3.9). Its inputs are unchanged at head: no commit to frontends/shell/src or the shell's package files since 84b31138, and the lock still pins @deck.gl/core 9.3.9. |
| 8 | The paused sentence, verbatim | Yes, the first quote | Holds. Byte-equal; my gate's check 3, sentence 1. `emitResidencyStatus` sends `viewportTotal: null` (candidateArmSession.ts, line 788). |
| 9 | By the time the wheel stops, that sentence has gone | Yes | Holds. `applyTileViewportContext` returns `!plan.overBudget && !anyPartialInViewNow` (WorkingCanvas.tsx, line 1959). `setOverBudget(!fits, …)` runs, then the E-1 re-plan. `if (manager.trackedTileCount > 0)` sends `candidate-fill-progress` (candidateArmSession.ts, lines 1705 to 1726). `nextResidencyStatus` maps `candidate-fill-progress` to null. App.tsx renders `.residency-status` only when `residencyStatus` is non-null (line 2663). |
| 10 | No residency sentence shows while the new area fills | Yes | Holds. With the flag clear and the state not settled, `emitResidencyStatus` reaches `if (settled !== "settled-complete")` and sends nothing; `standingWithinBudgetComplete` is false, because the over-budget branch set it false (lines 792, 873 to 878). |
| 11 | The new area's features draw with no further pan or zoom | Yes | Holds. The re-plan's `replan.issued` (lines 1717 to 1725). `setOverBudget(false)` calls `drainQueueIfRoom` (tileViewportStreamManager.ts, line 513). `ingestTileBatch` calls `planTileEviction` with `incomingVertices: batch.totalVertices` and `viewportTileKeys` (tileIngest.ts, lines 142 to 151). |
| 12 | The closing within-budget sentence, conditionally | Yes, the second quote | Holds as conditioned. On `settled-complete` the session sends `candidate-within-budget`, and `residencyStatusText` gives the final within-budget template; byte-equal (check 3, sentence 2). The condition's failure is recorded case (5). |
| 13 | The Watch sentence | Yes | Holds, as clauses 9 and 11. My script also found the block's Watch words equal to E-1's form, Amendment 1 item 22's New line, with the bold removed. |
| 14 | Recorded case (1): the status line changes while the wheel still turns | Yes | Holds. `onCameraChange` prunes queued tiles out of cover and membership (tileViewportStreamManager.ts, lines 588 to 595). `emitResidencyStatus` runs after each plan (candidateArmSession.ts, line 1732). |
| 15 | Recorded case (2) | Yes | Holds. The skip line `if (this.overBudgetFlag && !headroomDespiteOverBudget) continue;` (line 668). `currentArm = DEFAULT_RESIDENCY_ARM` on reset (residencyArm.ts, line 124). The quoted suffix equals `SETTLED_PARTIAL_SUFFIX` without its leading space (check 3, sentence 3). |
| 16 | Recorded case (3): drawn features still inside the view after the wheel in | Yes | Holds. `anyPartialInView` makes `fits` false, so the `plannedUnderFlag && fits` block does not run. Issue order is nearest-first (the sort at line 653), so the last tiles issued are the farthest, at the edge. |
| 17 | Recorded case (4): the over-budget sentence comes back | Yes | Holds. With no camera change, only the `outcome.overBudget` branch sets the flag (candidateArmSession.ts, lines 1192 to 1199). |
| 18 | Recorded case (5): the string-6 sentence | Yes, the fourth quote | Holds. `settled === "settled-partial"` within budget sends `settled: "partial"` (lines 837 to 844), and `residencyStatusText` returns `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT`; byte-equal (check 3, sentence 4). |

## Clauses of the block that the clause check does not cover (6)

1. **The Part's attribution:** E-1 §9, as its Amendment 1 items 16, 18 and 22 amend it. I checked it: E-1's form at head has `## §9 Gates`, and items 16 and 18 are §9 Operator items and item 22 is §9's Watch line. It is true.
2. **The Watch sentence has the advisor's words of item 22.** I checked it by script: the same words as item 22's New line, which is present once in E-1's form; the block differs only by the bold. It is true.
3. **Part K holds the fixture's path and the command that makes it.** I checked it: the walkthrough holds the make-fixture command with `--features 100000 --vertices 100`. It is true.
4. **"`npm run tauri dev`, the Prerequisites".** I checked it: the walkthrough's `## Prerequisites` section (line 132) names `npm run tauri dev`. It is true.
5. **"read the form's §10, the last amendment first".** E-1's form has `## §10 Amendments`. It is true.
6. **The row's remedies:**
   - the step's "about two notches more than you wheeled out";
   - case (2): "wheel out more notches in one motion";
   - case (3): "a point farther from them";
   - case (4): "wheeling in one notch more".

   Neither the draft nor I checked these, and I cannot say whether they reach their aim. They give operator guidance and claim no guarantee, limit or measurement; a miss shows on screen and is recorded through the row's own cases. Not a finding.

Instructions that make no claim about the app ("Use no filter, Colour by or Recover", "run on Windows", the result log's put-answers line) need no check.

## Findings
None. No Correctness, Evidence or Documentation finding. Nothing blocks.

## Script: D:/wt-data/e1row-1217/rev/addendum.mjs
```
import { execFileSync } from 'node:child_process';
const W = 'D:/wt/e1row';
const H = '64dff9da71fd2b6ddb4fa5e79932c3894626b541';
const B = '196e0d3b93def13bb259e8732e5a191f1957f765';
const git = (...a) => execFileSync('git', ['-C', W, ...a], { maxBuffer: 1 << 28 });
const head = git('show', H + ':frontends/shell/MANUAL-WALKTHROUGH.md');
const base = git('show', B + ':frontends/shell/MANUAL-WALKTHROUGH.md');
const block = head.subarray(base.length).toString('utf8');
const e1 = git('show', H + ':governance/forms/frontends/E-1-FIX-A-PAN-AFTER-A-PAUSED-VIEW-ISSUES-THE-NEW-VIEWS-TILES-PREREGISTRATION.md').toString('utf8');
// 1. the Watch sentence against E-1 Amendment 1 item 22's New line
const newLine = 'Watch: the paused sentence goes at that pan or zoom, and the new area\'s features draw with no second camera change.';
console.log('E-1 form holds item 22 New line once: ' + (e1.split(newLine + '\n').length - 1));
const m = block.match(/\*\*Watch:\*\* ([^*]*?)\s\*\*The finding/);
const blockWatch = m ? 'Watch: ' + m[1] : null;
console.log('block Watch (bold removed): ' + blockWatch);
console.log('block Watch words == item 22 New: ' + (blockWatch === newLine));
// 2. E-1 form sections the block names
for (const h of ['## §9 Gates', '## §10 Amendments', '### Amendment 1 ']) console.log('E-1 form has heading ' + JSON.stringify(h) + ': ' + e1.split('\n').some((l) => l.startsWith(h)));
console.log('E-1 form has a §2.5 heading: ' + e1.split('\n').some((l) => /^#+ §?2\.5\b/.test(l)));
// 3. duration scan of the block
const dur = /\b(\d+(\.\d+)?\s*(ms|s|sec|secs|seconds?|minutes?|mins?|hours?|h)\b|seconds?|minutes?|milliseconds?|hours?)\b/gi;
const hits = block.match(dur) || [];
console.log('duration-word hits in block: ' + hits.length + (hits.length ? ' ' + JSON.stringify(hits) : ''));
// 4. walkthrough Prerequisites names npm run tauri dev
const wl = head.toString('utf8').split('\n');
const pi = wl.findIndex((l) => /^#+ .*Prerequisites/.test(l));
console.log('walkthrough Prerequisites heading at line: ' + (pi + 1) + ' ' + JSON.stringify(wl[pi] || null));
let next = wl.findIndex((l, i) => i > pi && /^#{1,2} /.test(l));
const pre = wl.slice(pi, next).join('\n');
console.log('Prerequisites section names npm run tauri dev: ' + pre.includes('npm run tauri dev'));
// 5. Part K names the fixture path and command
console.log('walkthrough names the fixture command: ' + head.toString('utf8').includes('--example make-fixture -- --out\ntarget/fixtures/slice-budgets/polygons-100k.parquet --features 100000 --vertices 100'));
```
Output (D:/wt-data/e1row-1217/rev/addendum.out); exit code rc=0:
```
E-1 form holds item 22 New line once: 1
block Watch (bold removed): Watch: the paused sentence goes at that pan or zoom, and the new area's features draw with no second camera change.
block Watch words == item 22 New: true
E-1 form has heading "## §9 Gates": true
E-1 form has heading "## §10 Amendments": true
E-1 form has heading "### Amendment 1 ": true
E-1 form has a §2.5 heading: false
duration-word hits in block: 3 ["second","second","second"]
walkthrough Prerequisites heading at line: 132 "## Prerequisites"
Prerequisites section names npm run tauri dev: true
walkthrough names the fixture command: true
```
The "§2.5 heading: false" line does not mean §2.5 is missing. E-1's form gives §2.5 as a bold paragraph, not a heading: a grep found it at its line 211, beginning `**2.5`, and item 20 cites it. The three "second" hits are ordinals; a grep of the block showed "no second camera change" (twice) and "a second pan or zoom".

Drift check: `git log 9f33157d..64dff9da -- frontends/shell/src` printed nothing. The same log from 84b311381c90 over frontends/shell/src and the shell's package files also printed nothing (the output file D:/wt-data/e1row-1217/rev/drift.out is empty, rc=0).

## Files read, and the part read
- The draft at F (saved to rev/draft.md): its headings, its section 3 (lines 65 to 77) and its section 4 (lines 79 to 116), whole. I did not read section 2: I matched the clauses against the committed block, which my gate found byte-equal to the form's fence.
- candidateArmSession.ts at head: lines 736 to 883 (`currentSettledState`, `emitResidencyStatus`), lines 1180 to 1209 (the `outcome.overBudget` branch), lines 1575 to 1749 (`handleViewportChange`'s plan, `fits` and E-1 block), plus greps for the manager's construction and `tileGridLevel`.
- residencyStatus.ts at head: lines 205 to 264 (`nextResidencyStatus`'s tail, `fillActivity`); from the gate, lines 410 to 507.
- tileViewportStreamManager.ts at head: lines 495 to 516 (`setOverBudget`), lines 580 to 675 (prune, candidates, skip line), lines 936 to 955 (`drainQueueIfRoom`), and a grep for `DEFAULT_TILE_GRID_LEVEL`.
- WorkingCanvas.tsx at head: lines 1892 to 1961 (`applyTileViewportContext`), and a grep for `controller: true`.
- tileIngest.ts at head: lines 130 to 154.
- App.tsx at head: lines 2658 to 2669, and a grep for `tileGridLevel`.
- residencyArm.ts, tileGridConstants.ts, residencyTileSizeLevel.ts, viewportStreamManager.ts: by grep, for the named constants.
- E-1's form at head (saved to rev/e1form.md): its headings and numbered items by grep, and lines 570 to 580 (item 22).
- frontends/shell/package-lock.json at head: the @deck.gl/core entry.
- From the gate: engine/src/fixture.rs's `parcel` and `grid_bounds`.

## Departures
- I read beyond the two parts the addendum named: the symbols each clause names at head, E-1's form at head (to resolve the block's attribution lines), the shell's package lock (to confirm the wheel-anchor read's input), and residencyTileSizeLevel.ts (to trace the default tile size).
- I did not read the draft's section 2; I matched against the committed block instead, for the reason given above.
- Nothing was run but my scripts and git reads.

REPORT PATH: state/consults/gates/2026-12-17-e1-walkthrough-row-a-pan-after-a-paused-view-draws-the-new-area-gate-reviewer.md

No call was refused.
