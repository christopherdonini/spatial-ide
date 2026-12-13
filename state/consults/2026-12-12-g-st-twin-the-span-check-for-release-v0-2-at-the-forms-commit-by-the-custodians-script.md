# G-ST's twin: the span check for release/v0.2 at the form's commit, by the custodian's script

*The custodian's span check for G-ST's twin (ADV-2026-12-12-30 item 11; the twin form's Amendment 1 item 13), read only, at main b72c2ead (the form's commit) and release/v0.2 68e6997b, run before 2026-12-12T21:21:03Z (date -u, the hold note). The script was written fresh for it. The script and its output follow byte for byte: the script 3593 bytes, sha256 3f92227b71955743ca7e8888ab33e047d96c78232d1da6029fe0d966f308fb92; the output 3515 bytes, sha256 4d397ec83bbe257efd30555942c265a7a3f12ad97eed1d3d0c055a8975909839.*

*What the custodian read, before 2026-12-12T21:21:51Z (date -u, the hold note): its G-ST lines on release/v0.2 are the same as those in the release/v0.2 section of G-ST's record (`state/consults/2026-12-12-g-st-the-span-check-at-the-forms-commit-by-the-custodians-script.md`); the two differ only in their headers and in G-N1's lines, which this check does not search. No pull request into release/v0.2 is open.*

## The script

```js
// Span check for G-ST's twin on release/v0.2 (ADV-2026-12-12-30 item 11), written fresh on 2026-12-12.
// Read only: git grep on release/v0.2's head; the open pull requests whose base is release/v0.2, in their own files,
// hit lines whose text differs between the PR's head and release/v0.2's head. Product places exclude state/, governance/, site/, spikes/.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
const R = 'C:/dev/spatial-ide';
const OUT = process.argv[2];
if (!OUT || fs.existsSync(OUT)) throw new Error('out path missing or exists');
const git = (...a) => { try { return execFileSync('git', ['-C', R, ...a], { encoding: 'utf8', maxBuffer: 1 << 28 }); } catch (e) { if (e.status === 1) return ''; throw e; } };
const FR = [
  ['C-1', 'features in view'],
  ['C-2', 'the farthest areas of this view are not drawn'],
  ['C-2', 'Zoom in to see more detail'],
  ['W1', 'The data for the map failed to load'],
  ['W1', 'Open the file again to retry'],
  ['W2', 'The data for this view failed to load'],
  ['W2', 'Pan or zoom to retry'],
];
const RECORD = /^(state|governance|site|spikes)\//;
const hitsAt = (ref, f, paths) => {
  const out = git('grep', '-n', '-F', '-e', f, ref, '--', ...(paths || []));
  return out.split('\n').filter(Boolean).map((l) => l.slice(ref.length + 1)).filter((h) => !RECORD.test(h))
    .map((h) => { const m = h.match(/^([^:]+):(\d+):(.*)$/s); return { file: m[1], n: m[2], text: m[3].trim() }; });
};
const main = git('rev-parse', 'origin/main').trim();
const rel = git('rev-parse', 'origin/release/v0.2').trim();
const prs = JSON.parse(execFileSync('gh', ['pr', 'list', '--state', 'open', '--base', 'release/v0.2', '--json', 'number,headRefOid,baseRefName'], { cwd: R, encoding: 'utf8' }));
if (prs.some((p) => p.baseRefName !== 'release/v0.2')) throw new Error('base filter');
const L = [];
const P = (s) => L.push(s);
P(`# Span check, G-ST's twin. release/v0.2 ${rel}; main ${main} (the form's commit); generated ${new Date().toISOString()}`);
P('Product places exclude state/, governance/, site/, spikes/. G-ST\'s seven Old fragments, read on release/v0.2 alone.');
P(`\n## release/v0.2 (${rel.slice(0, 8)})`);
for (const [s, f] of FR) {
  const hs = hitsAt(rel, f);
  P(`\n### G-ST ${s}, "${f}": ${hs.length} product lines`);
  const byFile = {};
  for (const h of hs) (byFile[h.file] ||= []).push(h.n);
  for (const [file, ns] of Object.entries(byFile)) P(`- ${file} (${ns.length}): lines ${ns.join(', ')}`);
}
P(`\n## Open pull requests whose base is release/v0.2 (gh pr list --base release/v0.2): ${prs.length}`);
for (const pr of prs.sort((a, b) => a.number - b.number)) {
  const files = execFileSync('gh', ['pr', 'diff', String(pr.number), '--name-only'], { cwd: R, encoding: 'utf8' }).split('\n').filter(Boolean).filter((p) => !RECORD.test(p));
  const found = [];
  if (files.length) for (const [s, f] of FR) {
    const a = hitsAt(rel, f, files).map((h) => `${h.file}\t${h.text}`);
    const b = hitsAt(pr.headRefOid, f, files).map((h) => `${h.file}\t${h.text}`);
    const cnt = new Map();
    for (const x of a) cnt.set(x, (cnt.get(x) || 0) - 1);
    for (const x of b) cnt.set(x, (cnt.get(x) || 0) + 1);
    for (const [k, v] of cnt) if (v !== 0) found.push(`G-ST ${s} "${f}" ${v > 0 ? '+' + v : v} ${k.split('\t')[0]}`);
  }
  P(`\n### PR ${pr.number} (${pr.headRefOid.slice(0, 8)}; ${files.length} product files): ${found.length}`);
  for (const x of found) P(`- ${x}`);
}
if (!prs.length) P('None is open.');
fs.writeFileSync(OUT, L.join('\n') + '\n', { flag: 'wx' });
console.log('SPAN-OK', L.length);
```

## Its output

```
# Span check, G-ST's twin. release/v0.2 68e6997b8624cb3645a283df4820e643539afbec; main b72c2ead2929c807bf0f8eac211fd45bd39d2d91 (the form's commit); generated 2026-12-12T21:21:01.768Z
Product places exclude state/, governance/, site/, spikes/. G-ST's seven Old fragments, read on release/v0.2 alone.

## release/v0.2 (68e6997b)

### G-ST C-1, "features in view": 35 product lines
- KNOWN-LIMITATIONS.md (3): lines 106, 538, 539
- QUICKSTART.md (2): lines 63, 65
- docs/adr/ADR-033-connection-lease-classes-for-admission-work.md (1): lines 35
- frontends/shell/MANUAL-WALKTHROUGH.md (6): lines 750, 821, 826, 887, 895, 896
- frontends/shell/e2e/layout.mjs (1): lines 424
- frontends/shell/e2e/open-fills-fit-view.mjs (2): lines 68, 70
- frontends/shell/e2e/regression.mjs (2): lines 2008, 2011
- frontends/shell/e2e/source-changed.mjs (2): lines 119, 1118
- frontends/shell/src/App.lateResult.test.tsx (1): lines 1290
- frontends/shell/src/residency/candidateArmSession.refusal.test.ts (2): lines 278, 515
- frontends/shell/src/residency/candidateArmSession.test.ts (3): lines 630, 3110, 4025
- frontends/shell/src/residency/candidateArmSession.ts (5): lines 350, 528, 650, 663, 787
- frontends/shell/src/residency/residencyStatus.test.ts (3): lines 19, 21, 155
- frontends/shell/src/residency/residencyStatus.ts (2): lines 353, 487

### G-ST C-2, "the farthest areas of this view are not drawn": 11 product lines
- frontends/shell/MANUAL-WALKTHROUGH.md (3): lines 749, 826, 887
- frontends/shell/src/residency/candidateArmSession.refusal.test.ts (1): lines 58
- frontends/shell/src/residency/residencyStatus.test.ts (5): lines 34, 79, 86, 135, 171
- frontends/shell/src/residency/residencyStatus.ts (2): lines 357, 492

### G-ST C-2, "Zoom in to see more detail": 13 product lines
- KNOWN-LIMITATIONS.md (1): lines 107
- QUICKSTART.md (1): lines 64
- frontends/shell/MANUAL-WALKTHROUGH.md (3): lines 749, 826, 887
- frontends/shell/src/residency/candidateArmSession.refusal.test.ts (1): lines 58
- frontends/shell/src/residency/residencyStatus.test.ts (5): lines 34, 79, 86, 135, 171
- frontends/shell/src/residency/residencyStatus.ts (2): lines 358, 492

### G-ST W1, "The data for the map failed to load": 4 product lines
- frontends/shell/src/App.streamFailure.test.tsx (1): lines 160
- frontends/shell/src/residency/candidateArmSession.refusal.test.ts (1): lines 52
- frontends/shell/src/residency/residencyStatus.test.ts (1): lines 586
- frontends/shell/src/residency/residencyStatus.ts (1): lines 452

### G-ST W1, "Open the file again to retry": 4 product lines
- frontends/shell/src/App.streamFailure.test.tsx (1): lines 160
- frontends/shell/src/residency/candidateArmSession.refusal.test.ts (1): lines 52
- frontends/shell/src/residency/residencyStatus.test.ts (1): lines 586
- frontends/shell/src/residency/residencyStatus.ts (1): lines 452

### G-ST W2, "The data for this view failed to load": 3 product lines
- frontends/shell/src/residency/candidateArmSession.refusal.test.ts (1): lines 53
- frontends/shell/src/residency/residencyStatus.test.ts (1): lines 587
- frontends/shell/src/residency/residencyStatus.ts (1): lines 459

### G-ST W2, "Pan or zoom to retry": 3 product lines
- frontends/shell/src/residency/candidateArmSession.refusal.test.ts (1): lines 53
- frontends/shell/src/residency/residencyStatus.test.ts (1): lines 587
- frontends/shell/src/residency/residencyStatus.ts (1): lines 459

## Open pull requests whose base is release/v0.2 (gh pr list --base release/v0.2): 0
None is open.
```
