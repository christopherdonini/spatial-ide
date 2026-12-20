**A consult, not gate evidence:** the span check of item 90's form, run by the custodian after the form's commit and Amendment 1 and before the form gates, as the form's section "The span check" and ADV-2026-12-20-01 order.

*Custodian's filing note: run on 2026-12-20 with the form read with Amendment 1 at main, read only (git and gh). The script and its output follow whole; the output file is 5961 bytes, sha256 087fc35017a9597cecad34be9e67b9cb7a512087a8a86a9927034432ac87ec6f; the script is 6331 bytes, sha256 077a4a1b13cd3a2ff671183afcb13f1ca30a16b6427741c33c8656242c25556f. It is the containment's filed span script, written fresh with item 90's paths, ADR-021 among them by Amendment 1 item 2. Each hit goes to the advisor before the form gates.*

---

## What it found

- **Open pull requests:** none open.
- **Remote branches:** 23 of 347 live heads name a watched file. The custodian's reading:
  - 21 are already in `origin/release/v0.2` (step 3b), and none of them is an ancestor of main. Each names `KNOWN-LIMITATIONS.md`, `engine/src/stream.rs` and `engine/src/trace.rs` through `release/v0.2`'s own commits, which come to main only by the one merge after the tag (the human's message of 2026-11-26).
  - `release/v0.2` itself names `KNOWN-LIMITATIONS.md`, `engine/src/stream.rs` and `engine/src/trace.rs`. Its one merge into main after the tag would bring those changes to three files this piece changes.
  - `cut/b1-close-nul-names` names `engine/src/stream.rs`. As the containment's span check found, it has no pull request of its own: pull request 143, from `cut/b1-close-nul-names-2`, merged into main on 2026-09-29, and the old branch's commits are not ancestors of main.
  - No branch of the covering fix (node `covering-value-fault-rows-left-out-of-a-query-with-an-area`) exists, so none is among the hits; the form expects one only if it exists. The four live heads whose names hold "covering" are two earlier pieces and the two KNOWN-LIMITATIONS pieces on the covering fault, and none of them names a watched file.
- **Heads not read:** none.

## The script

````
// Piece guard: span-i90-1220b (written fresh by Write, after the containment's filed span script span-nanform-1219b; span-i90-1220.mjs, a first draft, was never run).
// The span check of item 90's form, its last section, read only: the form read at its Amendment 1 commit on main; its §7 paths, ADR-021 (joined to §7 by
// Amendment 1 item 2) and its own path; every open pull request whose changed files include one; every remote branch (the live list by ls-remote) whose
// origin/main...origin/<branch> diff names one, each with whether it is an ancestor of origin/main and of origin/release/v0.2 by exit code.
// Usage: node it <OUT> <AMENDMENT-COMMIT>
import fs from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';
const [OUT, FC] = process.argv.slice(2);
if (!OUT || !/^[0-9a-f]{40}$/.test(FC || '') || fs.existsSync(OUT)) throw new Error('usage or exists');
const R = 'C:/dev/spatial-ide';
const g = (...a) => { try { return execFileSync('git', ['-C', R, ...a], { encoding: 'utf8', maxBuffer: 1 << 28 }).replace(/\r/g, '').trimEnd(); } catch (e) { if (e.status === 1) return ''; throw e; } };
const anc = (x, y) => { const r = spawnSync('git', ['-C', R, 'merge-base', '--is-ancestor', x, y], { encoding: 'utf8' }); if (r.status === 0) return 'yes'; if (r.status === 1) return 'no'; throw new Error('is-ancestor ' + x + ' ' + y + ' status ' + r.status); };
if (anc('HEAD', 'HEAD') !== 'yes' || anc('origin/main', 'origin/main~1') !== 'no') throw new Error('ancestry self-test');
const mask = (s) => s.replace(/github\.com\/[^/\s]+\//g, 'github.com/<owner>/');
const FORM = 'governance/forms/engine/NAN-IN-A-STORED-BOX-LEFT-OUT-OF-AN-AREA-FULL-PREREGISTRATION.md';
const ADR = 'docs/adr/ADR-021-row-filter-on-viewport-query.md';
const form = g('show', FC + ':' + FORM);
const a = form.indexOf('\n## §7. Ceilings\n'); const b = form.indexOf('\n## §8.', a);
const span = form.indexOf('\n## The span check (after the form\'s commit, before the form gates)\n');
if (a < 0 || b < 0 || span < 0) throw new Error('form sections');
if (!form.includes('`docs/adr/ADR-021-row-filter-on-viewport-query.md` joins §7 with a ceiling of 10')) throw new Error('amendment 1 item 2 not read');
const rows = form.slice(a, b).split('\n').filter((l) => /^\| `[^`]+`/.test(l));
const S7 = rows.map((l) => l.match(/^\| `([^`]+)`/)[1]);
if (S7.length !== 7 || !form.slice(a, b).includes('**2,494 over 7 files**')) throw new Error('section 7 rows ' + S7.length);
const PATHS = [...S7, ADR, FORM];
const MAIN = g('rev-parse', 'origin/main');
const REL = g('rev-parse', 'origin/release/v0.2');
if (anc(FC, MAIN) !== 'yes') throw new Error('amendment commit not on origin/main');
const out = [];
const fence = (title, lines) => { out.push('**' + title + '**', '', '```text', ...(lines.length ? lines : ['(none)']), '```', ''); };
out.push('# Span check of item 90\'s form (its last section), by the custodian\'s script', '', 'The form read with Amendment 1 at main ' + FC + ' (origin/main is ' + MAIN + '; origin/release/v0.2 is ' + REL + '). Each answer stands as whole fenced lines; ancestry by the exit code of git merge-base --is-ancestor.', '');
fence('Step 1: the paths searched, the form\'s §7 rows, ADR-021 (Amendment 1 item 2) and the form\'s own path', PATHS);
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

````
# Span check of item 90's form (its last section), by the custodian's script

The form read with Amendment 1 at main 348d1fe9c85f83de3ed0bad0c799c4f72f2000a1 (origin/main is 348d1fe9c85f83de3ed0bad0c799c4f72f2000a1; origin/release/v0.2 is 514f9e11f640ec9a53b3dcfa6528020263ee4bed). Each answer stands as whole fenced lines; ancestry by the exit code of git merge-base --is-ancestor.

**Step 1: the paths searched, the form's §7 rows, ADR-021 (Amendment 1 item 2) and the form's own path**

```text
engine/src/stream.rs
engine/src/trace.rs
engine/tests/nan_box_area_rows.rs
kernel/tests/nan_box_area_rows_skp.rs
kernel/tests/nan_box_area_cost.rs
kernel/RESULTS.md
KNOWN-LIMITATIONS.md
docs/adr/ADR-021-row-filter-on-viewport-query.md
governance/forms/engine/NAN-IN-A-STORED-BOX-LEFT-OUT-OF-AN-AREA-FULL-PREREGISTRATION.md
```

**Step 2: open pull requests, each with its hits**

```text
(none)
```

**Step 3a: hits on release/v0.2 itself and on branches not merged into it**

```text
cut/b1-close-nul-names @ 1507845063b3: engine/src/stream.rs +1/-1; ancestor of origin/main: no; of origin/release/v0.2: no
release/v0.2 @ 514f9e11f640: KNOWN-LIMITATIONS.md +138/-33; engine/src/stream.rs +10/-6; engine/src/trace.rs +1/-1; ancestor of origin/main: no; of origin/release/v0.2: yes
```

**Step 3b: hits on branches already merged into origin/release/v0.2 (their three-dot diff from main carries release/v0.2's own changes)**

```text
cut/docs-only-piece-after-the-sitting-on-release-v0-2 @ cb2da3fd0af4: KNOWN-LIMITATIONS.md +128/-33; engine/src/stream.rs +10/-6; engine/src/trace.rs +1/-1; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/known-limitations-covering-value-fault-on-release-v0-2 @ eb4f4d3812c7: KNOWN-LIMITATIONS.md +25/-5; engine/src/stream.rs +10/-6; engine/src/trace.rs +1/-1; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/known-limitations-item-104-wide-decimal-on-release-v0-2 @ 3cee32fc439c: KNOWN-LIMITATIONS.md +134/-33; engine/src/stream.rs +10/-6; engine/src/trace.rs +1/-1; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/known-limitations-item-105-nan-on-release-v0-2 @ f1f035b14fe7: KNOWN-LIMITATIONS.md +138/-33; engine/src/stream.rs +10/-6; engine/src/trace.rs +1/-1; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/known-limitations-n1-accepted-case-on-release-v0-2 @ 6a28b42aea23: KNOWN-LIMITATIONS.md +20/-5; engine/src/stream.rs +10/-6; engine/src/trace.rs +1/-1; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/sitting-result-logs-on-release-v0-2 @ f18d742dd095: KNOWN-LIMITATIONS.md +25/-5; engine/src/stream.rs +10/-6; engine/src/trace.rs +1/-1; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/sitting-result-logs-second-piece-on-release-v0-2 @ 132deeef5097: KNOWN-LIMITATIONS.md +25/-5; engine/src/stream.rs +10/-6; engine/src/trace.rs +1/-1; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/strings-3-and-19-twin-on-release-v0-2 @ 5ce33eaf56ef: KNOWN-LIMITATIONS.md +27/-7; engine/src/stream.rs +10/-6; engine/src/trace.rs +1/-1; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/strings-ac10-wording-5-twin-on-release-v0-2 @ 1672a45cad5a: KNOWN-LIMITATIONS.md +27/-7; engine/src/stream.rs +10/-6; engine/src/trace.rs +1/-1; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/strings-block-v-the-twenty-marks-twin-on-release-v0-2 @ cd75d7b7d017: KNOWN-LIMITATIONS.md +27/-7; engine/src/stream.rs +10/-6; engine/src/trace.rs +1/-1; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/strings-g-ac10-shell-wordings-twin-on-release-v0-2 @ c301f183bdee: KNOWN-LIMITATIONS.md +27/-7; engine/src/stream.rs +10/-6; engine/src/trace.rs +1/-1; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/strings-g-ac10-wire-refusals-twin-on-release-v0-2 @ 3e83f456473c: KNOWN-LIMITATIONS.md +31/-7; engine/src/stream.rs +10/-6; engine/src/trace.rs +1/-1; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/strings-g-ad-twin-on-release-v0-2 @ e76f4d736703: KNOWN-LIMITATIONS.md +17/-3; engine/src/stream.rs +10/-6; engine/src/trace.rs +1/-1; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/strings-g-n1-twin-on-release-v0-2 @ 803a5f6e641c: KNOWN-LIMITATIONS.md +19/-5; engine/src/stream.rs +10/-6; engine/src/trace.rs +1/-1; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/strings-g-n2-twin-on-release-v0-2 @ 093f9ea191db: KNOWN-LIMITATIONS.md +20/-5; engine/src/stream.rs +10/-6; engine/src/trace.rs +1/-1; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/strings-g-st-twin-on-release-v0-2 @ 7f1c4312d280: KNOWN-LIMITATIONS.md +17/-3; engine/src/stream.rs +10/-6; engine/src/trace.rs +1/-1; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/strings-g-y4-twin-on-release-v0-2 @ 092dbd630d9c: KNOWN-LIMITATIONS.md +17/-3; engine/src/stream.rs +10/-6; engine/src/trace.rs +1/-1; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/strings-n2-twin-on-release-v0-2 @ d6a661226be5: KNOWN-LIMITATIONS.md +31/-7; engine/src/stream.rs +10/-6; engine/src/trace.rs +1/-1; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/v0-2-known-limitations-item-76-online-only-first-open @ 74dfbda2c938: KNOWN-LIMITATIONS.md +13/-0; engine/src/stream.rs +10/-6; engine/src/trace.rs +1/-1; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/v0-2-open-path-hive-key-and-footer-column-fix @ 774bdb32a106: KNOWN-LIMITATIONS.md +9/-0; engine/src/stream.rs +10/-6; engine/src/trace.rs +1/-1; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/version-fields-0-2-0-on-release-v0-2 @ abce3342eed3: KNOWN-LIMITATIONS.md +134/-33; engine/src/stream.rs +10/-6; engine/src/trace.rs +1/-1; ancestor of origin/main: no; of origin/release/v0.2: yes
```

**Step 3c: live heads not read (the local ref differs)**

```text
(none)
```

Open pull requests with a hit: 0 of 0. Remote branches with a hit: 23 of 347 (2 in 3a, 21 in 3b). Heads not read: 0.
````
