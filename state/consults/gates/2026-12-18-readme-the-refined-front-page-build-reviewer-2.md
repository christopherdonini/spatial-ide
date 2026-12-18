REVIEW 2: PASS. cut/readme-the-refined-front-page @ 4060e26b39b7727aff291e7286c401b5a25bd162. The second commit puts the source's closing "(see 02)." back into the quotation, by script, and changes nothing else. Second commit changes item 2's lines alone; paragraphs both equal the source; page figures item 2's; D1 closed; carried: the License-tail byte check, the sentence reading, the three statements, the form's other lines and posture (a) to (d). The bytes are re-proved for this head; the License tail is re-hashed.

All five statements below come from my own script, D:/wt-data/readme-gate-1218/r/r-05-second-commit.mjs. I wrote it with one quoted here-document. The rulings are read from their named commits. It ran once, in the foreground, with its output in r-06-second-commit.out and exit code 0. Every pass line is printed from its comparison. The script and its output, whole, are at the end of this report.

**Commands run besides the script** (all rc=0):
- `git -C D:/wt/readme rev-parse HEAD HEAD^` printed 4060e26b39b7727aff291e7286c401b5a25bd162 and ab94583769ac90f6b5edd56f2d50de743b63d5eb.
- `git -C D:/wt/readme status --porcelain` printed nothing, both before and after the script.
- `git -C D:/wt/readme show 8e808d66…:state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-27-…md | cat -A` let me read ADV-2026-12-18-27 whole. It has no carriage returns.
- `git -C D:/wt/readme show 338b9741…:state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-29-…md` let me read ADV-2026-12-18-29 whole.
- `git -C D:/wt/readme show --stat HEAD`, with the Signed-off-by line filtered out, printed (whole):

```
4060e26b39b7727aff291e7286c401b5a25bd162
ab94583769ac90f6b5edd56f2d50de743b63d5eb
docs: README on main: the quotation's second paragraph takes docs/00's closing cross-reference whole (ADV-2026-12-18-27)

 README.md | 3 ++-
 1 file changed, 2 insertions(+), 1 deletion(-)
```

- `git -C D:/wt/readme diff HEAD^ HEAD` printed (whole):

```
diff --git a/README.md b/README.md
index 663c27499..49029543c 100644
--- a/README.md
+++ b/README.md
@@ -94,7 +94,8 @@ The project's own statement of what it is building (`docs/00_Vision.md`):
 > directness, Jupyter's reproducibility — combined into an AI-native spatial computing platform.
 >
 > Not a next-generation QGIS. Not a clone with better defaults. A different category: the platform
-> is a headless spatial kernel; the UI, the CLI, the notebooks, and the AI are all clients of it.
+> is a headless spatial kernel; the UI, the CLI, the notebooks, and the AI are all clients of it
+> (see 02).
 
 That is the aim. What exists today is the release described above.
 
```

## 1. The second commit changes item 2's lines and nothing else

**Yes, by my own commands.**
- HEAD is 4060e26b39b7727aff291e7286c401b5a25bd162 and its parent is ab94583769ac90f6b5edd56f2d50de743b63d5eb, my first report's head.
- `git diff --numstat HEAD^ HEAD` gives `2	1	README.md` and no other row: 2 added, 1 removed. The script compares that with the count it parses from ADV-2026-12-18-29 item 1 ("2 lines added and 1 removed, as git counts them"), and they match.
- `git diff --name-only HEAD^ HEAD` gives README.md alone.
- ADV-2026-12-18-27's Old and New fences match that ruling's stated figures for each: 2/196/ebf26611… and 3/207/01ca73fa…, both measured without a final newline.
- HEAD^'s README.md holds Old once and New not at all.
- **The rebuild:** I took HEAD^'s README.md, put Old out and New in, and compared the result with HEAD's README.md. They are equal byte for byte (cmp=0, both sha256 3d07ca604d989920ba9e360560547637e2cab71e68a009fc2e69db8657e4d7e8).
- The diff above shows why git counts 2 and 1: the first line of Old and the first line of New are the same line.

## 2. Both quoted paragraphs equal the source

**Yes, by my own comparison.**
- The quotation sits at page lines 93–98 of HEAD's README.md, in two paragraphs.
- For each paragraph I took out the leading `> ` and joined the lines with one space. I did the same to its paragraph in docs/00_Vision.md at HEAD, joining that paragraph's lines with one space.
- Paragraph 1 equals the source byte for byte (sha256 a2462c67… on both sides).
- Paragraph 2 equals the source byte for byte (sha256 fc3abd88… on both sides). It now ends "clients of it (see 02)." as the source does.
- docs/00_Vision.md is not changed by the second commit.

## 3. The page's size and hash are those of item 2

**Yes.**
- README.md at HEAD is 160 lines, 9097 bytes, sha256 3d07ca604d989920ba9e360560547637e2cab71e68a009fc2e69db8657e4d7e8. It has a final newline and no carriage return.
- The script compares these with the figures it parses from ADV-2026-12-18-27 item 2's text, and they match.
- From `## License` to the end it is 15 lines, 821 bytes, sha256 1650b425…, matching that item's figures and equal byte for byte to HEAD^.

## 4. D1 is closed

D1 is closed, because the quotation's second paragraph now carries the source's closing "(see 02)." whole, and both quoted paragraphs equal docs/00_Vision.md byte for byte once their lines are joined.

## 5. What carries from the first report

**Carried unchanged:**
- **Check 2, the sentence reading.** Sentence 49 is now the source's words whole and is still true. No other sentence changed, so the totals stand: 82 sentences, 82 true, 0 stale, 0 new in substance, 0 cannot say.
- **Check 3, the three statements.**
  - No new claim: "(see 02)" is the source's cross-reference, not a claim.
  - No stale sentence.
  - In-page links still resolve, 5 of 5. No heading or link line is in the diff, and the hunk sits between the `## Where this is going` heading and the text that follows it.
- **Check 4, the form's other lines.**
  - README.md is the only file.
  - Nothing under state/ or governance/ is in the second commit.
  - No duration, rate or performance figure, and no v0.2.0 date: the only new token with a digit is "02", a document number.
- **Check 5, posture.** (a) changes nothing; (b) changes nothing; (c) changes nothing; (d) reaches none. The second commit touches no file but README.md, and no build input reads that file (first report, check 4).
- **The License-tail byte check.** It is re-proved for this head (statement 3), not merely carried.

**Touched by this change:**
- **Check 1's page figures.** My first report checked the page against ADV-2026-12-18-15 item 2: 159 lines, 9086 bytes, eb717157…. Those figures are replaced for this head by ADV-2026-12-18-27 item 2's, and statements 1 and 3 re-prove the page against them.
- **Check 1's branch-wide numstat** of 116 added and 97 removed, with one commit. It is no longer the figure for BASE...HEAD; the branch now has two commits. I did not re-run the branch-wide numstat, because this brief asks for the second commit's own count. The custodian can run it if the merge request needs it.

**Findings:** none. Correctness: none. Evidence: none. Documentation: none.

## The script, whole

```
// Reviewer's second-commit check for readme-the-refined-front-page. Read-only.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';

const PIECE = 'D:/wt/readme';
const HEAD_EXPECT = '4060e26b39b7727aff291e7286c401b5a25bd162';
const PARENT_EXPECT = 'ab94583769ac90f6b5edd56f2d50de743b63d5eb';
const R27 = '8e808d66f861facb76d84ed5071f45c1b3630be6:state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-27-the-readme-quotation-gets-the-sources-paragraph-whole-a-second-commit-the-same-reviewer-reads-it.md';
const R29 = '338b9741369788cbe52d866889a0d7796114d9e2:state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-29-the-readme-second-commit-counts-2-lines-added-and-1-removed-as-git-counts-them.md';

let fails = 0;
function line(ok, label, detail) { if (!ok) fails++; console.log((ok ? 'PASS ' : 'FAIL ') + label + ' :: ' + detail); }
const git = (...a) => execFileSync('git', ['-C', PIECE, ...a], { maxBuffer: 1 << 26 });
const sha = (b) => createHash('sha256').update(b).digest('hex');
const nl = (b) => { let n = 0, cr = 0; for (const x of b) { if (x === 10) n++; if (x === 13) cr++; } return { n, cr }; };
function need(m, what) { if (!m) { console.log('FAIL could not parse ' + what); process.exit(2); } return m; }

// Statement 1: heads.
const head = git('rev-parse', 'HEAD').toString().trim();
const parent = git('rev-parse', 'HEAD^').toString().trim();
line(head === HEAD_EXPECT, 'HEAD is the named head', `HEAD=${head}`);
line(parent === PARENT_EXPECT, 'HEAD^ is the first report head', `HEAD^=${parent}`);

// The rulings' text.
const r27 = git('show', R27).toString('utf8');
const r29 = git('show', R29).toString('utf8');
const rl = r27.split('\n');
const opens = [], closes = [];
rl.forEach((l, i) => { if (l === '````text') opens.push(i); else if (l === '````') closes.push(i); });
line(opens.length === 2 && closes.length === 2, 'ADV-27 has two text fences', `opens=${JSON.stringify(opens)} closes=${JSON.stringify(closes)}`);
const oldLines = rl.slice(opens[0] + 1, closes[0]);
const newLines = rl.slice(opens[1] + 1, closes[1]);
const OLD = oldLines.join('\n'), NEW = newLines.join('\n');
const fOld = need(r27.match(/Old \((\d+) lines, (\d+) bytes without a final newline, sha256 ([0-9a-f]{64})\)/), 'Old figures');
const fNew = need(r27.match(/New \((\d+) lines, (\d+) bytes, sha256 ([0-9a-f]{64})\)/), 'New figures');
const fPage = need(r27.match(/The page is then (\d+) lines, (\d+) bytes, sha256 ([0-9a-f]{64}), with a final newline and no carriage return/), 'page figures');
const fLic = need(r27.match(/it is unchanged: (\d+) lines, (\d+) bytes, sha256 ([0-9a-f]{64})/), 'License figures');
const fCnt = need(r29.match(/becomes "(\d+) lines added and (\d+) removed, as git counts them"/), 'ADV-29 count');
const ob = Buffer.from(OLD, 'utf8'), nb = Buffer.from(NEW, 'utf8');
line(oldLines.length === +fOld[1] && ob.length === +fOld[2] && sha(ob) === fOld[3], 'Old fence vs its stated figures (no final newline)', `fence ${oldLines.length}/${ob.length}/${sha(ob)} stated ${fOld[1]}/${fOld[2]}/${fOld[3]}`);
line(newLines.length === +fNew[1] && nb.length === +fNew[2] && sha(nb) === fNew[3], 'New fence vs its stated figures (no final newline)', `fence ${newLines.length}/${nb.length}/${sha(nb)} stated ${fNew[1]}/${fNew[2]}/${fNew[3]}`);

// Statement 1: numstat, names, and the rebuild.
const ns = git('diff', '--numstat', 'HEAD^', 'HEAD').toString().trim().split('\n').filter(Boolean);
console.log('INFO numstat HEAD^ HEAD: ' + JSON.stringify(ns));
line(ns.length === 1 && ns[0] === `${fCnt[1]}\t${fCnt[2]}\tREADME.md`, 'numstat names README.md alone with the ADV-29 count', `rows=${ns.length} got=${JSON.stringify(ns[0])} ADV-29=${fCnt[1]} added ${fCnt[2]} removed`);
const names = git('diff', '--name-only', 'HEAD^', 'HEAD').toString().trim().split('\n').filter(Boolean);
line(names.length === 1 && names[0] === 'README.md', 'second commit touches README.md alone', `names=${JSON.stringify(names)}`);
const before = git('show', 'HEAD^:README.md').toString('utf8');
const after = git('show', 'HEAD:README.md');
const countOf = (s, t) => s.split(t).length - 1;
line(countOf(before, OLD) === 1 && countOf(before, NEW) === 0, 'HEAD^ holds Old once and New not at all', `old=${countOf(before, OLD)} new=${countOf(before, NEW)}`);
const rebuilt = Buffer.from(before.replace(OLD, NEW), 'utf8');
line(Buffer.compare(rebuilt, after) === 0, 'HEAD^ README with Old out and New in equals HEAD README byte for byte', `cmp=${Buffer.compare(rebuilt, after)} rebuiltSha=${sha(rebuilt)} headSha=${sha(after)}`);
const as = after.toString('utf8');
line(countOf(as, NEW) === 1, 'HEAD holds New once', `new=${countOf(as, NEW)}`);

// Statement 3: page figures vs item 2.
const a = nl(after);
const finalNL = after[after.length - 1] === 10;
line(a.n === +fPage[1] && after.length === +fPage[2] && sha(after) === fPage[3] && a.cr === 0 && finalNL, 'HEAD README vs ADV-27 item 2 page figures', `head ${a.n}/${after.length}/${sha(after)}/cr=${a.cr}/finalNL=${finalNL} stated ${fPage[1]}/${fPage[2]}/${fPage[3]}/cr=0/finalNL=true`);
const lic = (s) => Buffer.from(s.slice(s.indexOf('\n## License\n') + 1), 'utf8');
const lh = lic(as), lp = lic(before);
line(nl(lh).n === +fLic[1] && lh.length === +fLic[2] && sha(lh) === fLic[3], 'License tail at HEAD vs ADV-27 item 2 figures', `tail ${nl(lh).n}/${lh.length}/${sha(lh)} stated ${fLic[1]}/${fLic[2]}/${fLic[3]}`);
line(Buffer.compare(lh, lp) === 0, 'License tail at HEAD equals HEAD^', `cmp=${Buffer.compare(lh, lp)}`);

// Statement 2: quotation paragraphs vs docs/00_Vision.md at HEAD.
const pl = as.split('\n');
const qStart = pl.findIndex((l) => l.startsWith('> A **Spatial IDE**'));
let qEnd = qStart; while (qEnd < pl.length && pl[qEnd].startsWith('>')) qEnd++;
const qLines = pl.slice(qStart, qEnd);
const paras = []; let cur = [];
for (const l of qLines) { if (l === '>' || l === '> ') { if (cur.length) paras.push(cur); cur = []; } else cur.push(l.replace(/^> /, '')); }
if (cur.length) paras.push(cur);
const qp = paras.map((p) => p.join(' '));
console.log(`INFO quotation at page lines ${qStart + 1}-${qEnd}, paragraphs=${qp.length}`);
const src = git('show', 'HEAD:docs/00_Vision.md').toString('utf8').split('\n');
function srcPara(prefix) {
  const i = src.findIndex((l) => l.startsWith(prefix));
  if (i < 0) return null;
  let j = i; const out = [];
  while (j < src.length && src[j].trim() !== '') out.push(src[j++]);
  return { text: out.join(' '), from: i + 1, to: j };
}
const s1 = srcPara('A **Spatial IDE**'), s2 = srcPara('Not a next-generation QGIS');
line(qp.length === 2, 'quotation has two paragraphs', `count=${qp.length}`);
line(s1 && qp[0] === s1.text, 'quoted paragraph 1 equals docs/00_Vision.md paragraph byte for byte', `source lines ${s1 && s1.from}-${s1 && s1.to}; quoteSha=${sha(Buffer.from(qp[0] ?? ''))} srcSha=${s1 && sha(Buffer.from(s1.text))}`);
line(s2 && qp[1] === s2.text, 'quoted paragraph 2 equals docs/00_Vision.md paragraph byte for byte', `source lines ${s2 && s2.from}-${s2 && s2.to}; quoteSha=${sha(Buffer.from(qp[1] ?? ''))} srcSha=${s2 && sha(Buffer.from(s2.text))}`);
console.log('INFO quoted paragraph 2 joined: ' + qp[1]);
console.log('INFO source paragraph 2 joined: ' + (s2 && s2.text));
const vis = git('diff', '--name-only', 'HEAD^', 'HEAD', '--', 'docs/00_Vision.md').toString().trim();
line(vis === '', 'docs/00_Vision.md unchanged by the second commit', `names=${JSON.stringify(vis)}`);

console.log(fails === 0 ? 'ALL-PASS' : `FAILURES=${fails}`);
process.exit(fails === 0 ? 0 : 1);
```

## The script's output, whole

Command: `node D:/wt-data/readme-gate-1218/r/r-05-second-commit.mjs > D:/wt-data/readme-gate-1218/r/r-06-second-commit.out 2>&1; echo rc=$?; cat …r-06-second-commit.out`. Exit code: rc=0.

```
PASS HEAD is the named head :: HEAD=4060e26b39b7727aff291e7286c401b5a25bd162
PASS HEAD^ is the first report head :: HEAD^=ab94583769ac90f6b5edd56f2d50de743b63d5eb
PASS ADV-27 has two text fences :: opens=[10,17] closes=[13,21]
PASS Old fence vs its stated figures (no final newline) :: fence 2/196/ebf26611ed3a0f69d1240075be491620e8e02b348690168df74a0cda571fe54e stated 2/196/ebf26611ed3a0f69d1240075be491620e8e02b348690168df74a0cda571fe54e
PASS New fence vs its stated figures (no final newline) :: fence 3/207/01ca73fa92445d1de66d4dd2f7803ac7bf21e72073c2669bce9835bbf1d877d1 stated 3/207/01ca73fa92445d1de66d4dd2f7803ac7bf21e72073c2669bce9835bbf1d877d1
INFO numstat HEAD^ HEAD: ["2\t1\tREADME.md"]
PASS numstat names README.md alone with the ADV-29 count :: rows=1 got="2\t1\tREADME.md" ADV-29=2 added 1 removed
PASS second commit touches README.md alone :: names=["README.md"]
PASS HEAD^ holds Old once and New not at all :: old=1 new=0
PASS HEAD^ README with Old out and New in equals HEAD README byte for byte :: cmp=0 rebuiltSha=3d07ca604d989920ba9e360560547637e2cab71e68a009fc2e69db8657e4d7e8 headSha=3d07ca604d989920ba9e360560547637e2cab71e68a009fc2e69db8657e4d7e8
PASS HEAD holds New once :: new=1
PASS HEAD README vs ADV-27 item 2 page figures :: head 160/9097/3d07ca604d989920ba9e360560547637e2cab71e68a009fc2e69db8657e4d7e8/cr=0/finalNL=true stated 160/9097/3d07ca604d989920ba9e360560547637e2cab71e68a009fc2e69db8657e4d7e8/cr=0/finalNL=true
PASS License tail at HEAD vs ADV-27 item 2 figures :: tail 15/821/1650b42525d2fbba37ba0384a154ab9e5da4f9655f24db7274e346d205ccace9 stated 15/821/1650b42525d2fbba37ba0384a154ab9e5da4f9655f24db7274e346d205ccace9
PASS License tail at HEAD equals HEAD^ :: cmp=0
INFO quotation at page lines 93-98, paragraphs=2
PASS quotation has two paragraphs :: count=2
PASS quoted paragraph 1 equals docs/00_Vision.md paragraph byte for byte :: source lines 9-9; quoteSha=a2462c67fbf5bd289861b0fd1d9fb267242895da01dfb3b970e861b9b9af4f28 srcSha=a2462c67fbf5bd289861b0fd1d9fb267242895da01dfb3b970e861b9b9af4f28
PASS quoted paragraph 2 equals docs/00_Vision.md paragraph byte for byte :: source lines 11-11; quoteSha=fc3abd884bafc487eb1107f0906923fde8ee977d452c732a63e4eb3c4122f3b5 srcSha=fc3abd884bafc487eb1107f0906923fde8ee977d452c732a63e4eb3c4122f3b5
INFO quoted paragraph 2 joined: Not a next-generation QGIS. Not a clone with better defaults. A different category: the platform is a headless spatial kernel; the UI, the CLI, the notebooks, and the AI are all clients of it (see 02).
INFO source paragraph 2 joined: Not a next-generation QGIS. Not a clone with better defaults. A different category: the platform is a headless spatial kernel; the UI, the CLI, the notebooks, and the AI are all clients of it (see 02).
PASS docs/00_Vision.md unchanged by the second commit :: names=""
ALL-PASS
```

## Files read, departures and model

**Files read:**
- **Whole:** ADV-2026-12-18-27 at 8e808d66… and ADV-2026-12-18-29 at 338b9741…, both by `git show` from D:/wt/readme.
- **Through the script:** README.md at HEAD and at HEAD^; docs/00_Vision.md at HEAD.
- **Not read:** the worker's second report and its folder.

**Departures from this brief:** none. I wrote only r-05-second-commit.mjs and r-06-second-commit.out in my folder.

**Model:** Opus 5.5 (claude-opus-5-5), from the harness note.

REPORT PATH: state/consults/gates/2026-12-18-readme-the-refined-front-page-build-reviewer-2.md

No call was refused.
