**A consult, not gate evidence:** the span check of the NaN containment's form, run by the custodian after the form's commit and before the form gates, as the form's section "The span check" orders.

*Custodian's filing note: run on 2026-12-19 with the form read at main 19efcae9aa7231f11dd0bf25439b29c3970f6fdc, read only (git and gh). The script and its output follow whole; the output file is 6020 bytes, sha256 a8165791f6c49b64f34620d64ea81d055a4f7dae4ef31beda279c4a27f4d9931; the script is 6005 bytes, sha256 0f5cf144213676bf0c43d83c765bdc5550f96c4ddd5312764fe3fbc69c413fe2. A first script (5039 bytes, sha256 49a478cd71df645325015e499e29ec1639894f4735727fbed5259b01b054c0b1) read the exit 1 of git merge-base --is-ancestor as yes and so called every hit merged into main; its output was set aside unfiled, and this script, written fresh, tests ancestry by exit code after a self-test. Each hit goes to the advisor before the form gates.*

---

## What it found

- **Open pull requests:** none open.
- **Remote branches:** 23 of 343 live heads name a watched file. The custodian's reading:
  - 20 are already in `origin/release/v0.2` (step 3b). They name the watched files through `release/v0.2`'s own commits, which come to main only by the one merge after the tag (the human's message of 2026-11-26).
  - `release/v0.2` itself names `KNOWN-LIMITATIONS.md`, `engine/src/dataset.rs` and `engine/src/stream.rs`. Its one merge into main after the tag would bring those changes to the files the NaN build changes.
  - `cut/wide-decimal-above-precision-38-read-as-a-number` names `KNOWN-LIMITATIONS.md` and `engine/src/dataset.rs`, as the form expects; the build waits on its merge (the form's §11).
  - `cut/b1-close-nul-names` has no pull request of its own; pull request 143, from `cut/b1-close-nul-names-2`, merged into main on 2026-09-29. The old branch's commits are not ancestors of main, so its diff still names `engine/src/dataset.rs` and `engine/src/stream.rs`.
- **Heads not read:** none.

## The script

````
// Piece guard: span-nanform-1219b (written fresh by Write; span-nanform-1219.mjs's ancestry test read exit 1 as yes, so its output is not filed).
// The span check of the NaN containment's form, its last section, read only: the form read at its commit on main; its §7 paths and its
// own path; every open pull request whose changed files include one; every remote branch (the live list by ls-remote) whose
// origin/main...origin/<branch> diff names one, each with whether it is an ancestor of origin/main and of origin/release/v0.2 by exit code.
// Usage: node it <OUT> <FORM-COMMIT>
import fs from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';
const [OUT, FC] = process.argv.slice(2);
if (!OUT || !/^[0-9a-f]{40}$/.test(FC || '') || fs.existsSync(OUT)) throw new Error('usage or exists');
const R = 'C:/dev/spatial-ide';
const g = (...a) => { try { return execFileSync('git', ['-C', R, ...a], { encoding: 'utf8', maxBuffer: 1 << 28 }).replace(/\r/g, '').trimEnd(); } catch (e) { if (e.status === 1) return ''; throw e; } };
const anc = (x, y) => { const r = spawnSync('git', ['-C', R, 'merge-base', '--is-ancestor', x, y], { encoding: 'utf8' }); if (r.status === 0) return 'yes'; if (r.status === 1) return 'no'; throw new Error('is-ancestor ' + x + ' ' + y + ' status ' + r.status); };
if (anc('HEAD', 'HEAD') !== 'yes' || anc('origin/main', 'origin/main~1') !== 'no') throw new Error('ancestry self-test');
const mask = (s) => s.replace(/github\.com\/[^/\s]+\//g, 'github.com/<owner>/');
const FORM = 'governance/forms/engine/NAN-ROWS-UNDER-A-FLOAT-FILTER-DECIDED-ROW-BY-ROW-FULL-PREREGISTRATION.md';
const form = g('show', FC + ':' + FORM);
const a = form.indexOf('\n## §7. Ceilings\n'); const b = form.indexOf('\n## §8.', a);
const span = form.indexOf('\n## The span check (after the form\'s commit, before the form gates)\n');
if (a < 0 || b < 0 || span < 0) throw new Error('form sections');
const rows = form.slice(a, b).split('\n').filter((l) => /^\| `[^`]+`/.test(l));
const S7 = rows.map((l) => l.match(/^\| `([^`]+)`/)[1]);
if (S7.length !== 8 || !form.slice(a, b).includes('**1,730 over 8 files**')) throw new Error('section 7 rows ' + S7.length);
const PATHS = [...S7, FORM];
const MAIN = g('rev-parse', 'origin/main');
const REL = g('rev-parse', 'origin/release/v0.2');
if (anc(FC, MAIN) !== 'yes') throw new Error('form commit not on origin/main');
const out = [];
const fence = (title, lines) => { out.push('**' + title + '**', '', '```text', ...(lines.length ? lines : ['(none)']), '```', ''); };
out.push('# Span check of the NaN containment\'s form (its last section), by the custodian\'s script', '', 'The form read at main ' + FC + ' (origin/main is ' + MAIN + '; origin/release/v0.2 is ' + REL + '). Each answer stands as whole fenced lines; ancestry by the exit code of git merge-base --is-ancestor.', '');
fence('Step 1: the paths searched, the form\'s §7 rows and the form\'s own path', PATHS);
const prs = JSON.parse(execFileSync('gh', ['pr', 'list', '--state', 'open', '--limit', '200', '--json', 'number,headRefName,baseRefName,isDraft'], { cwd: R, encoding: 'utf8' }));
const L2 = [];
let prHits = 0;
for (const p of prs) {
  let files = null, how = 'gh pr diff';
  try { files = execFileSync('gh', ['pr', 'diff', String(p.number), '--name-only'], { cwd: R, encoding: 'utf8', maxBuffer: 1 << 26 }).replace(/\r/g, '').split('\n').filter(Boolean); } catch { files = null; }
  if (!files) { how = 'git three-dot'; const ex = g('rev-parse', '--verify', '-q', 'origin/' + p.headRefName); files = ex ? g('diff', '--name-only', 'origin/' + p.baseRefName + '...origin/' + p.headRefName).split('\n').filter(Boolean) : []; if (!ex) how = 'no remote head; no files read'; }
  const hit = PATHS.filter((x) => files.includes(x));
  if (hit.length) prHits++;
  L2.push(`#${p.number} ${p.headRefName} -> ${p.baseRefName}${p.isDraft ? ' (draft)' : ''}: ${files.length} files by ${how}; ${hit.length ? 'HIT ' + hit.join(', ') : 'no hit'}`);
}
fence('Step 2: open pull requests, each with its hits', L2);
const live = g('ls-remote', '--heads', 'origin').split('\n').filter(Boolean).map((l) => { const [sha, ref] = l.split('\t'); return { sha, name: ref.replace(/^refs\/heads\//, '') }; }).filter((x) => x.name !== 'main');
const inRel = [], other = [], notRead = [];
for (const x of live) {
  const loc = g('rev-parse', '--verify', '-q', 'origin/' + x.name);
  if (loc !== x.sha) { notRead.push(`${x.name}: the remote head ${x.sha.slice(0, 12)} is not the local ref ${(loc || 'none').slice(0, 12)}; not read`); continue; }
  const files = g('diff', '--name-only', 'origin/main...origin/' + x.name).split('\n').filter(Boolean);
  const hit = PATHS.filter((p) => files.includes(p));
  if (!hit.length) continue;
  const ns = g('diff', '--numstat', 'origin/main...origin/' + x.name, '--', ...hit).split('\n').filter(Boolean).map((l) => l.split('\t')).map(([ad, rm, f]) => `${f} +${ad}/-${rm}`);
  const m = anc(x.sha, MAIN), r = anc(x.sha, REL);
  const line = `${x.name} @ ${x.sha.slice(0, 12)}: ${ns.join('; ')}; ancestor of origin/main: ${m}; of origin/release/v0.2: ${r}`;
  if (r === 'yes' && x.name !== 'release/v0.2') inRel.push(line); else other.push(line);
}
fence('Step 3a: hits on release/v0.2 itself and on branches not merged into it', other);
fence('Step 3b: hits on branches already merged into origin/release/v0.2 (their three-dot diff from main carries release/v0.2\'s own changes)', inRel);
fence('Step 3c: live heads not read (the local ref differs)', notRead);
out.push('Open pull requests with a hit: ' + prHits + ' of ' + prs.length + '. Remote branches with a hit: ' + (other.length + inRel.length) + ' of ' + live.length + ' (' + other.length + ' in 3a, ' + inRel.length + ' in 3b). Heads not read: ' + notRead.length + '.', '');
fs.writeFileSync(OUT, mask(out.join('\n')), { flag: 'wx' });
console.log('SPAN prs', prs.length, 'prHits', prHits, 'branches', live.length, '3a', other.length, '3b', inRel.length, 'notread', notRead.length);
````

## Its output

# Span check of the NaN containment's form (its last section), by the custodian's script

The form read at main 19efcae9aa7231f11dd0bf25439b29c3970f6fdc (origin/main is 19efcae9aa7231f11dd0bf25439b29c3970f6fdc; origin/release/v0.2 is 23730b73d63f448380cf5ee03deb9edd7febb505). Each answer stands as whole fenced lines; ancestry by the exit code of git merge-base --is-ancestor.

**Step 1: the paths searched, the form's §7 rows and the form's own path**

```text
engine/src/stream.rs
engine/src/dataset.rs
engine/tests/nan_filter_rows.rs
engine/tests/nan_filter_cost.rs
kernel/tests/nan_filter_rows_skp.rs
kernel/RESULTS.md
KNOWN-LIMITATIONS.md
docs/adr/ADR-021-row-filter-on-viewport-query.md
governance/forms/engine/NAN-ROWS-UNDER-A-FLOAT-FILTER-DECIDED-ROW-BY-ROW-FULL-PREREGISTRATION.md
```

**Step 2: open pull requests, each with its hits**

```text
(none)
```

**Step 3a: hits on release/v0.2 itself and on branches not merged into it**

```text
cut/b1-close-nul-names @ 1507845063b3: engine/src/dataset.rs +147/-9; engine/src/stream.rs +1/-1; ancestor of origin/main: no; of origin/release/v0.2: no
cut/wide-decimal-above-precision-38-read-as-a-number @ 3166d3ae4320: KNOWN-LIMITATIONS.md +3/-0; engine/src/dataset.rs +205/-12; ancestor of origin/main: no; of origin/release/v0.2: no
release/v0.2 @ 23730b73d63f: KNOWN-LIMITATIONS.md +134/-33; engine/src/dataset.rs +69/-10; engine/src/stream.rs +10/-6; ancestor of origin/main: no; of origin/release/v0.2: yes
```

**Step 3b: hits on branches already merged into origin/release/v0.2 (their three-dot diff from main carries release/v0.2's own changes)**

```text
cut/docs-only-piece-after-the-sitting-on-release-v0-2 @ cb2da3fd0af4: KNOWN-LIMITATIONS.md +128/-33; engine/src/dataset.rs +69/-10; engine/src/stream.rs +10/-6; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/known-limitations-covering-value-fault-on-release-v0-2 @ eb4f4d3812c7: KNOWN-LIMITATIONS.md +25/-5; engine/src/dataset.rs +69/-10; engine/src/stream.rs +10/-6; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/known-limitations-item-104-wide-decimal-on-release-v0-2 @ 3cee32fc439c: KNOWN-LIMITATIONS.md +134/-33; engine/src/dataset.rs +69/-10; engine/src/stream.rs +10/-6; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/known-limitations-n1-accepted-case-on-release-v0-2 @ 6a28b42aea23: KNOWN-LIMITATIONS.md +20/-5; engine/src/dataset.rs +69/-10; engine/src/stream.rs +10/-6; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/sitting-result-logs-on-release-v0-2 @ f18d742dd095: KNOWN-LIMITATIONS.md +25/-5; engine/src/dataset.rs +69/-10; engine/src/stream.rs +10/-6; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/sitting-result-logs-second-piece-on-release-v0-2 @ 132deeef5097: KNOWN-LIMITATIONS.md +25/-5; engine/src/dataset.rs +69/-10; engine/src/stream.rs +10/-6; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/strings-3-and-19-twin-on-release-v0-2 @ 5ce33eaf56ef: KNOWN-LIMITATIONS.md +27/-7; engine/src/dataset.rs +69/-10; engine/src/stream.rs +10/-6; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/strings-ac10-wording-5-twin-on-release-v0-2 @ 1672a45cad5a: KNOWN-LIMITATIONS.md +27/-7; engine/src/dataset.rs +69/-10; engine/src/stream.rs +10/-6; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/strings-block-v-the-twenty-marks-twin-on-release-v0-2 @ cd75d7b7d017: KNOWN-LIMITATIONS.md +27/-7; engine/src/dataset.rs +69/-10; engine/src/stream.rs +10/-6; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/strings-g-ac10-shell-wordings-twin-on-release-v0-2 @ c301f183bdee: KNOWN-LIMITATIONS.md +27/-7; engine/src/dataset.rs +69/-10; engine/src/stream.rs +10/-6; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/strings-g-ac10-wire-refusals-twin-on-release-v0-2 @ 3e83f456473c: KNOWN-LIMITATIONS.md +31/-7; engine/src/dataset.rs +69/-10; engine/src/stream.rs +10/-6; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/strings-g-ad-twin-on-release-v0-2 @ e76f4d736703: KNOWN-LIMITATIONS.md +17/-3; engine/src/dataset.rs +69/-10; engine/src/stream.rs +10/-6; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/strings-g-n1-twin-on-release-v0-2 @ 803a5f6e641c: KNOWN-LIMITATIONS.md +19/-5; engine/src/dataset.rs +69/-10; engine/src/stream.rs +10/-6; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/strings-g-n2-twin-on-release-v0-2 @ 093f9ea191db: KNOWN-LIMITATIONS.md +20/-5; engine/src/dataset.rs +69/-10; engine/src/stream.rs +10/-6; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/strings-g-st-twin-on-release-v0-2 @ 7f1c4312d280: KNOWN-LIMITATIONS.md +17/-3; engine/src/dataset.rs +69/-10; engine/src/stream.rs +10/-6; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/strings-g-y4-twin-on-release-v0-2 @ 092dbd630d9c: KNOWN-LIMITATIONS.md +17/-3; engine/src/dataset.rs +69/-10; engine/src/stream.rs +10/-6; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/strings-n2-twin-on-release-v0-2 @ d6a661226be5: KNOWN-LIMITATIONS.md +31/-7; engine/src/dataset.rs +69/-10; engine/src/stream.rs +10/-6; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/v0-2-known-limitations-item-76-online-only-first-open @ 74dfbda2c938: KNOWN-LIMITATIONS.md +13/-0; engine/src/dataset.rs +69/-10; engine/src/stream.rs +10/-6; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/v0-2-open-path-hive-key-and-footer-column-fix @ 774bdb32a106: KNOWN-LIMITATIONS.md +9/-0; engine/src/dataset.rs +69/-10; engine/src/stream.rs +10/-6; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/version-fields-0-2-0-on-release-v0-2 @ abce3342eed3: KNOWN-LIMITATIONS.md +134/-33; engine/src/dataset.rs +69/-10; engine/src/stream.rs +10/-6; ancestor of origin/main: no; of origin/release/v0.2: yes
```

**Step 3c: live heads not read (the local ref differs)**

```text
(none)
```

Open pull requests with a hit: 0 of 0. Remote branches with a hit: 23 of 343 (3 in 3a, 20 in 3b). Heads not read: 0.
