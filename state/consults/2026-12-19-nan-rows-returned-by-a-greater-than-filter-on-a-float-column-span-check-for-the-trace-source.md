**A consult, not gate evidence:** the span check of the NaN containment's form for engine/src/trace.rs alone, run by the custodian after Amendment 1's commit and before the form gates, as ADV-2026-12-19-22 item 5 and the amendment's item 4 order.

*Custodian's filing note: run on 2026-12-19 with the amendment read at main e5d437cd5d8f61b62f02a919aced7b9c6fbac86b, read only (git and gh). The script and its output follow whole; the output file is 4152 bytes, sha256 1fed3383beb16f98271d3bd8c8ac1df3897ea7eca870b5cf91bda5afd574fe53; the script is 5565 bytes, sha256 6f68f3cc4f96855c4add404a269e057f7f3ac55aee2f1b19f6fca7d6c2e097c9. Its ancestry test reads the exit status of git merge-base --is-ancestor, as the first span check's fixed script did. The custodian's reading:*

- **Open pull requests:** 1 open, pull request 457 (the wide decimal's); it does not name engine/src/trace.rs.
- **Remote branches:** 21 of 343 live heads name engine/src/trace.rs. 20 are already in `origin/release/v0.2` (step 3b), and the remaining one is `release/v0.2` itself, which changes the file by one line added and one removed. Those changes come to main only by the one merge after the tag (the human's message of 2026-11-26), a piece of its own, checked then (the form's Amendment 1, item 4).
- **To the advisor:** nothing. ADV-2026-12-19-22 sends a hit other than `release/v0.2` and the branches already in it to the advisor; there is none.
- **Heads not read:** none.

## The script

````
// Piece guard: span-nanform-trace-1219 (written fresh by Write). The NaN form's span check run again for engine/src/trace.rs alone,
// as ADV-2026-12-19-22 item 4 and Amendment 1 item 4 order, read only: the amendment read at its commit on main; every open pull
// request whose changed files include the path; every remote branch (the live list by ls-remote) whose origin/main...origin/<branch>
// diff names it, each with whether it is an ancestor of origin/main and of origin/release/v0.2 by exit code. Writes fenced lines.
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
const FORM = 'governance/forms/engine/NAN-ROWS-UNDER-A-FLOAT-FILTER-DECIDED-ROW-BY-ROW-FULL-PREREGISTRATION.md';
const form = g('show', FC + ':' + FORM);
const am = form.indexOf('\n### Amendment 1\n');
if (am < 0 || !form.slice(am).includes('`engine/src/trace.rs` joins §7 with a ceiling of 12')) throw new Error('amendment 1');
const PATH = 'engine/src/trace.rs';
const MAIN = g('rev-parse', 'origin/main');
const REL = g('rev-parse', 'origin/release/v0.2');
if (anc(FC, MAIN) !== 'yes') throw new Error('amendment commit not on origin/main');
const out = [];
const fence = (title, lines) => { out.push('**' + title + '**', '', '```text', ...(lines.length ? lines : ['(none)']), '```', ''); };
out.push('# Span check of the NaN containment\'s form for engine/src/trace.rs alone (Amendment 1 item 4), by the custodian\'s script', '', 'The amendment read at main ' + FC + ' (origin/main is ' + MAIN + '; origin/release/v0.2 is ' + REL + '). Each answer stands as whole fenced lines; ancestry by the exit code of git merge-base --is-ancestor.', '');
fence('Step 1: the path searched', [PATH]);
const prs = JSON.parse(execFileSync('gh', ['pr', 'list', '--state', 'open', '--limit', '200', '--json', 'number,headRefName,baseRefName,isDraft'], { cwd: R, encoding: 'utf8' }));
const L2 = [];
let prHits = 0;
for (const p of prs) {
  let files = null, how = 'gh pr diff';
  try { files = execFileSync('gh', ['pr', 'diff', String(p.number), '--name-only'], { cwd: R, encoding: 'utf8', maxBuffer: 1 << 26 }).replace(/\r/g, '').split('\n').filter(Boolean); } catch { files = null; }
  if (!files) { how = 'git three-dot'; const ex = g('rev-parse', '--verify', '-q', 'origin/' + p.headRefName); files = ex ? g('diff', '--name-only', 'origin/' + p.baseRefName + '...origin/' + p.headRefName).split('\n').filter(Boolean) : []; if (!ex) how = 'no remote head; no files read'; }
  const hit = files.includes(PATH);
  if (hit) prHits++;
  L2.push(`#${p.number} ${p.headRefName} -> ${p.baseRefName}${p.isDraft ? ' (draft)' : ''}: ${files.length} files by ${how}; ${hit ? 'HIT ' + PATH : 'no hit'}`);
}
fence('Step 2: open pull requests, each with its hit', L2);
const live = g('ls-remote', '--heads', 'origin').split('\n').filter(Boolean).map((l) => { const [sha, ref] = l.split('\t'); return { sha, name: ref.replace(/^refs\/heads\//, '') }; }).filter((x) => x.name !== 'main');
const inRel = [], other = [], notRead = [];
for (const x of live) {
  const loc = g('rev-parse', '--verify', '-q', 'origin/' + x.name);
  if (loc !== x.sha) { notRead.push(`${x.name}: the remote head ${x.sha.slice(0, 12)} is not the local ref ${(loc || 'none').slice(0, 12)}; not read`); continue; }
  const files = g('diff', '--name-only', 'origin/main...origin/' + x.name).split('\n').filter(Boolean);
  if (!files.includes(PATH)) continue;
  const ns = g('diff', '--numstat', 'origin/main...origin/' + x.name, '--', PATH).split('\n').filter(Boolean).map((l) => l.split('\t')).map(([ad, rm, f]) => `${f} +${ad}/-${rm}`);
  const m = anc(x.sha, MAIN), r = anc(x.sha, REL);
  const line = `${x.name} @ ${x.sha.slice(0, 12)}: ${ns.join('; ')}; ancestor of origin/main: ${m}; of origin/release/v0.2: ${r}`;
  if (r === 'yes' && x.name !== 'release/v0.2') inRel.push(line); else other.push(line);
}
fence('Step 3a: hits on release/v0.2 itself and on branches not merged into it', other);
fence('Step 3b: hits on branches already merged into origin/release/v0.2 (their three-dot diff from main carries release/v0.2\'s own changes)', inRel);
fence('Step 3c: live heads not read (the local ref differs)', notRead);
out.push('Open pull requests with a hit: ' + prHits + ' of ' + prs.length + '. Remote branches with a hit: ' + (other.length + inRel.length) + ' of ' + live.length + ' (' + other.length + ' in 3a, ' + inRel.length + ' in 3b). Heads not read: ' + notRead.length + '.', '');
fs.writeFileSync(OUT, mask(out.join('\n')), { flag: 'wx' });
console.log('SPAN-TRACE prs', prs.length, 'prHits', prHits, 'branches', live.length, '3a', other.length, '3b', inRel.length, 'notread', notRead.length);
````

## Its output

# Span check of the NaN containment's form for engine/src/trace.rs alone (Amendment 1 item 4), by the custodian's script

The amendment read at main e5d437cd5d8f61b62f02a919aced7b9c6fbac86b (origin/main is e5d437cd5d8f61b62f02a919aced7b9c6fbac86b; origin/release/v0.2 is 23730b73d63f448380cf5ee03deb9edd7febb505). Each answer stands as whole fenced lines; ancestry by the exit code of git merge-base --is-ancestor.

**Step 1: the path searched**

```text
engine/src/trace.rs
```

**Step 2: open pull requests, each with its hit**

```text
#457 cut/wide-decimal-above-precision-38-read-as-a-number -> main (draft): 9 files by gh pr diff; no hit
```

**Step 3a: hits on release/v0.2 itself and on branches not merged into it**

```text
release/v0.2 @ 23730b73d63f: engine/src/trace.rs +1/-1; ancestor of origin/main: no; of origin/release/v0.2: yes
```

**Step 3b: hits on branches already merged into origin/release/v0.2 (their three-dot diff from main carries release/v0.2's own changes)**

```text
cut/docs-only-piece-after-the-sitting-on-release-v0-2 @ cb2da3fd0af4: engine/src/trace.rs +1/-1; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/known-limitations-covering-value-fault-on-release-v0-2 @ eb4f4d3812c7: engine/src/trace.rs +1/-1; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/known-limitations-item-104-wide-decimal-on-release-v0-2 @ 3cee32fc439c: engine/src/trace.rs +1/-1; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/known-limitations-n1-accepted-case-on-release-v0-2 @ 6a28b42aea23: engine/src/trace.rs +1/-1; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/sitting-result-logs-on-release-v0-2 @ f18d742dd095: engine/src/trace.rs +1/-1; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/sitting-result-logs-second-piece-on-release-v0-2 @ 132deeef5097: engine/src/trace.rs +1/-1; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/strings-3-and-19-twin-on-release-v0-2 @ 5ce33eaf56ef: engine/src/trace.rs +1/-1; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/strings-ac10-wording-5-twin-on-release-v0-2 @ 1672a45cad5a: engine/src/trace.rs +1/-1; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/strings-block-v-the-twenty-marks-twin-on-release-v0-2 @ cd75d7b7d017: engine/src/trace.rs +1/-1; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/strings-g-ac10-shell-wordings-twin-on-release-v0-2 @ c301f183bdee: engine/src/trace.rs +1/-1; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/strings-g-ac10-wire-refusals-twin-on-release-v0-2 @ 3e83f456473c: engine/src/trace.rs +1/-1; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/strings-g-ad-twin-on-release-v0-2 @ e76f4d736703: engine/src/trace.rs +1/-1; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/strings-g-n1-twin-on-release-v0-2 @ 803a5f6e641c: engine/src/trace.rs +1/-1; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/strings-g-n2-twin-on-release-v0-2 @ 093f9ea191db: engine/src/trace.rs +1/-1; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/strings-g-st-twin-on-release-v0-2 @ 7f1c4312d280: engine/src/trace.rs +1/-1; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/strings-g-y4-twin-on-release-v0-2 @ 092dbd630d9c: engine/src/trace.rs +1/-1; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/strings-n2-twin-on-release-v0-2 @ d6a661226be5: engine/src/trace.rs +1/-1; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/v0-2-known-limitations-item-76-online-only-first-open @ 74dfbda2c938: engine/src/trace.rs +1/-1; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/v0-2-open-path-hive-key-and-footer-column-fix @ 774bdb32a106: engine/src/trace.rs +1/-1; ancestor of origin/main: no; of origin/release/v0.2: yes
cut/version-fields-0-2-0-on-release-v0-2 @ abce3342eed3: engine/src/trace.rs +1/-1; ancestor of origin/main: no; of origin/release/v0.2: yes
```

**Step 3c: live heads not read (the local ref differs)**

```text
(none)
```

Open pull requests with a hit: 0 of 1. Remote branches with a hit: 21 of 343 (1 in 3a, 20 in 3b). Heads not read: 0.
