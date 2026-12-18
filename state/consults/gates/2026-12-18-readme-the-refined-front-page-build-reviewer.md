VERDICT: PASS WITH NOTES. cut/readme-the-refined-front-page @ ab94583769ac90f6b5edd56f2d50de743b63d5eb. The bytes match the filed ruling, and I found no untrue, stale or new-in-substance sentence. One Documentation finding goes to the advisor and does not block. Own byte check OK; sentences 82, true 82, stale 0, new in substance 0, cannot say 0; in-page links resolving 5 of 5; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) reaches none.

Gate range: BASE...HEAD. BASE is dadb45dab204039ed30bdb49eab31410a8b5894a and HEAD is ab94583769ac90f6b5edd56f2d50de743b63d5eb. The records checkout is at main's tip, 29eb4a881831cc502a6b0862717830854d4a2d50.

**Preliminary checks**
- `git -C D:/wt/readme rev-parse HEAD` printed ab94583769ac90f6b5edd56f2d50de743b63d5eb (rc=0).
- `git -C D:/wt/readme status --porcelain` printed nothing (rc=0), so the checkout is clean.
- `git -C D:/wt/read-main-1218zo diff --stat dadb45dab… HEAD -- . ':!state' ':!governance' ':!site'` printed nothing, exit code 0. So main's tip differs from BASE in records only: that holds.
- `git -C D:/wt/readme show --stat HEAD` (Signed-off-by line filtered out) printed (rc=0):
  - parent dadb45dab204039ed30bdb49eab31410a8b5894a
  - subject "docs: README on main becomes the refined front page in the advisor's words (ADV-2026-12-18-15)"
  - `README.md | 213`, 1 file changed, 116 insertions, 97 deletions
- `git diff --numstat BASE...HEAD` printed `116	97	README.md` (rc=0).
- `git diff --name-only BASE...HEAD -- state governance` printed nothing (rc=0).
- I read both whole pages (`git show <rev>:README.md | cat -n`, rc=0 each) instead of the diff text. The commit replaces the file whole.

## Check 1: the bytes, by my own script

The script is D:/wt-data/readme-gate-1218/r/r-01-bytecheck.mjs, written by one quoted here-document. Its whole text:

```
// Reviewer's own byte check for readme-the-refined-front-page. Read-only.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const PIECE = 'D:/wt/readme';
const RECS = 'D:/wt/read-main-1218zo';
const BASE = 'dadb45dab204039ed30bdb49eab31410a8b5894a';
const HEAD = 'ab94583769ac90f6b5edd56f2d50de743b63d5eb';
const RULING = RECS + '/state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-15-mains-readme-becomes-a-refined-front-page-a-docs-piece-of-its-own-behind-the-three-twins.md';
const FORM = RECS + '/governance/forms/root/README-THE-REFINED-FRONT-PAGE-PREREGISTRATION.md';

let fails = 0;
function line(ok, label, detail) {
  if (!ok) fails++;
  console.log((ok ? 'PASS ' : 'FAIL ') + label + ' :: ' + detail);
}
function git(...args) { return execFileSync('git', ['-C', PIECE, ...args], { maxBuffer: 1 << 26 }); }
function figs(buf) {
  let nl = 0, cr = 0;
  for (const b of buf) { if (b === 10) nl++; if (b === 13) cr++; }
  return { lines: nl, bytes: buf.length, sha: createHash('sha256').update(buf).digest('hex'), cr, finalNL: buf.length > 0 && buf[buf.length - 1] === 10 };
}
function fmt(f) { return `lines=${f.lines} bytes=${f.bytes} sha256=${f.sha} cr=${f.cr} finalNL=${f.finalNL}`; }
function need(m, what) { if (!m) { console.log('FAIL could not parse ' + what); process.exit(2); } return m; }

// The fence: lines strictly between the two lines that are exactly four backticks.
const rulingBuf = readFileSync(RULING);
const rulingTxt = rulingBuf.toString('utf8');
const rl = rulingTxt.split('\n');
const fenceIdx = [];
rl.forEach((l, i) => { if (l === '````') fenceIdx.push(i); });
line(fenceIdx.length === 2, 'ruling has exactly two four-backtick lines', `found ${fenceIdx.length} at 0-based indices ${JSON.stringify(fenceIdx)}`);
const page = Buffer.from(rl.slice(fenceIdx[0] + 1, fenceIdx[1]).join('\n') + '\n', 'utf8');
const pf = figs(page);
console.log('INFO page from fence: ' + fmt(pf));

// Figures as the form and the ruling state them (parsed from their text, not typed here).
const formTxt = readFileSync(FORM).toString('utf8');
const fForm = need(formTxt.match(/\*\*The fence of ADV-2026-12-18-15\*\*[^\n]*?: (\d+) lines, (\d+) bytes[^\n]*?sha256 `([0-9a-f]{64})`, no carriage return/), 'form fence figures');
const fRul = need(rulingTxt.match(/It is (\d+) lines, (\d+) bytes, sha256 ([0-9a-f]{64}), with a final newline and no carriage return/), 'ruling item 2 figures');
const bForm = need(formTxt.match(/\*\*The base file:\*\* `README\.md`, (\d+) lines, (\d+) bytes, sha256 `([0-9a-f]{64})`/), 'form base figures');
const lForm = need(formTxt.match(/\*\*The text from `## License` to the end,\*\*[^\n]*?: (\d+) lines, (\d+) bytes, sha256 `([0-9a-f]{64})`/), 'form License figures');
const lRul = need(rulingTxt.match(/\((\d+) lines, (\d+) bytes, sha256 ([0-9a-f]{64})\); the script asserts/), 'ruling License figures');
const nForm = need(formTxt.match(/gives `README\.md` alone, (\d+) added and (\d+) removed/), 'form numstat figures');

const eqF = (f, m) => f.lines === +m[1] && f.bytes === +m[2] && f.sha === m[3];
line(eqF(pf, fForm) && pf.cr === 0, 'page vs form fence figures', `page ${pf.lines}/${pf.bytes}/${pf.sha}/cr=${pf.cr} form ${fForm[1]}/${fForm[2]}/${fForm[3]}/cr=0`);
line(eqF(pf, fRul) && pf.cr === 0 && pf.finalNL, 'page vs ruling item 2 figures', `page ${pf.lines}/${pf.bytes}/${pf.sha}/cr=${pf.cr}/finalNL=${pf.finalNL} ruling ${fRul[1]}/${fRul[2]}/${fRul[3]}/cr=0/finalNL=true`);

// README at HEAD equals the page.
const headBuf = git('show', HEAD + ':README.md');
const hf = figs(headBuf);
console.log('INFO README at HEAD: ' + fmt(hf));
line(Buffer.compare(headBuf, page) === 0, 'README at HEAD equals the page byte for byte', `cmp=${Buffer.compare(headBuf, page)} headSha=${hf.sha} pageSha=${pf.sha}`);

// README at BASE vs the form's base figures.
const baseBuf = git('show', BASE + ':README.md');
const bf = figs(baseBuf);
console.log('INFO README at BASE: ' + fmt(bf));
line(eqF(bf, bForm), 'README at BASE vs form base figures', `base ${bf.lines}/${bf.bytes}/${bf.sha} form ${bForm[1]}/${bForm[2]}/${bForm[3]}`);

// README unchanged from BASE to main's tip in the records checkout.
const tipBuf = execFileSync('git', ['-C', RECS, 'show', 'HEAD:README.md'], { maxBuffer: 1 << 26 });
const tipRev = execFileSync('git', ['-C', RECS, 'rev-parse', 'HEAD']).toString().trim();
line(Buffer.compare(tipBuf, baseBuf) === 0, 'README at main tip equals README at BASE', `tip=${tipRev} tipSha=${figs(tipBuf).sha} baseSha=${bf.sha}`);

// From the line "## License" to the end.
function fromLicense(buf) {
  const s = buf.toString('utf8');
  const i = s.startsWith('## License\n') ? 0 : s.indexOf('\n## License\n');
  if (i < 0) return null;
  return Buffer.from(i === 0 ? s : s.slice(i + 1), 'utf8');
}
const lb = fromLicense(baseBuf), lh = fromLicense(headBuf), lp = fromLicense(page);
const lbf = figs(lb), lhf = figs(lh);
console.log('INFO License tail at BASE: ' + fmt(lbf));
console.log('INFO License tail at HEAD: ' + fmt(lhf));
line(Buffer.compare(lb, lh) === 0, 'License tail BASE equals HEAD byte for byte', `cmp=${Buffer.compare(lb, lh)}`);
line(Buffer.compare(lp, lh) === 0, 'License tail of page equals HEAD', `cmp=${Buffer.compare(lp, lh)}`);
line(eqF(lbf, lForm), 'License tail vs form figures', `tail ${lbf.lines}/${lbf.bytes}/${lbf.sha} form ${lForm[1]}/${lForm[2]}/${lForm[3]}`);
line(eqF(lbf, lRul), 'License tail vs ruling item 2 figures', `tail ${lbf.lines}/${lbf.bytes}/${lbf.sha} ruling ${lRul[1]}/${lRul[2]}/${lRul[3]}`);

// numstat and commit count.
const ns = git('diff', '--numstat', BASE + '...' + HEAD).toString().trim().split('\n').filter(Boolean);
console.log('INFO numstat: ' + JSON.stringify(ns));
const nsOk = ns.length === 1 && ns[0] === `${nForm[1]}\t${nForm[2]}\tREADME.md`;
line(nsOk, 'numstat BASE...HEAD is README.md alone with the form figures', `rows=${ns.length} got=${JSON.stringify(ns[0])} form=${nForm[1]} added ${nForm[2]} removed`);
const cnt = git('rev-list', '--count', BASE + '..' + HEAD).toString().trim();
line(cnt === '1', 'one commit in BASE..HEAD', `count=${cnt}`);
const parent = git('rev-parse', HEAD + '^').toString().trim();
line(parent === BASE, 'HEAD parent is BASE', `parent=${parent}`);

console.log(fails === 0 ? 'ALL-PASS' : `FAILURES=${fails}`);
process.exit(fails === 0 ? 0 : 1);
```

Command: `node D:/wt-data/readme-gate-1218/r/r-01-bytecheck.mjs > D:/wt-data/readme-gate-1218/r/r-02-bytecheck.out 2>&1; echo rc=$?; cat …r-02-bytecheck.out`. It ran once, in the foreground. rc=0.

Its output, whole:

```
PASS ruling has exactly two four-backtick lines :: found 2 at 0-based indices [35,195]
INFO page from fence: lines=159 bytes=9086 sha256=eb7171573386d777fa459b7f243863dfa8d3a326f399cdc6e36549cb5dc40479 cr=0 finalNL=true
PASS page vs form fence figures :: page 159/9086/eb7171573386d777fa459b7f243863dfa8d3a326f399cdc6e36549cb5dc40479/cr=0 form 159/9086/eb7171573386d777fa459b7f243863dfa8d3a326f399cdc6e36549cb5dc40479/cr=0
PASS page vs ruling item 2 figures :: page 159/9086/eb7171573386d777fa459b7f243863dfa8d3a326f399cdc6e36549cb5dc40479/cr=0/finalNL=true ruling 159/9086/eb7171573386d777fa459b7f243863dfa8d3a326f399cdc6e36549cb5dc40479/cr=0/finalNL=true
INFO README at HEAD: lines=159 bytes=9086 sha256=eb7171573386d777fa459b7f243863dfa8d3a326f399cdc6e36549cb5dc40479 cr=0 finalNL=true
PASS README at HEAD equals the page byte for byte :: cmp=0 headSha=eb7171573386d777fa459b7f243863dfa8d3a326f399cdc6e36549cb5dc40479 pageSha=eb7171573386d777fa459b7f243863dfa8d3a326f399cdc6e36549cb5dc40479
INFO README at BASE: lines=140 bytes=8759 sha256=964a5225f87387a244c14487f9c1d76f3ea72080291dbc85e1d5d5ec54683fa7 cr=0 finalNL=true
PASS README at BASE vs form base figures :: base 140/8759/964a5225f87387a244c14487f9c1d76f3ea72080291dbc85e1d5d5ec54683fa7 form 140/8759/964a5225f87387a244c14487f9c1d76f3ea72080291dbc85e1d5d5ec54683fa7
PASS README at main tip equals README at BASE :: tip=29eb4a881831cc502a6b0862717830854d4a2d50 tipSha=964a5225f87387a244c14487f9c1d76f3ea72080291dbc85e1d5d5ec54683fa7 baseSha=964a5225f87387a244c14487f9c1d76f3ea72080291dbc85e1d5d5ec54683fa7
INFO License tail at BASE: lines=15 bytes=821 sha256=1650b42525d2fbba37ba0384a154ab9e5da4f9655f24db7274e346d205ccace9 cr=0 finalNL=true
INFO License tail at HEAD: lines=15 bytes=821 sha256=1650b42525d2fbba37ba0384a154ab9e5da4f9655f24db7274e346d205ccace9 cr=0 finalNL=true
PASS License tail BASE equals HEAD byte for byte :: cmp=0
PASS License tail of page equals HEAD :: cmp=0
PASS License tail vs form figures :: tail 15/821/1650b42525d2fbba37ba0384a154ab9e5da4f9655f24db7274e346d205ccace9 form 15/821/1650b42525d2fbba37ba0384a154ab9e5da4f9655f24db7274e346d205ccace9
PASS License tail vs ruling item 2 figures :: tail 15/821/1650b42525d2fbba37ba0384a154ab9e5da4f9655f24db7274e346d205ccace9 ruling 15/821/1650b42525d2fbba37ba0384a154ab9e5da4f9655f24db7274e346d205ccace9
INFO numstat: ["116\t97\tREADME.md"]
PASS numstat BASE...HEAD is README.md alone with the form figures :: rows=1 got="116\t97\tREADME.md" form=116 added 97 removed
PASS one commit in BASE..HEAD :: count=1
PASS HEAD parent is BASE :: parent=dadb45dab204039ed30bdb49eab31410a8b5894a
ALL-PASS
```

## Check 2: every sentence of the page at HEAD, read against main's tip

- I numbered sentences in page order. List items, table rows and the row of links each count. Headings do not count.
- **[NEW WORDS]** marks the words ADV-2026-12-18-15 item 3 lists as new. Each is true, not stale and not new in substance unless I say otherwise.
- "BASE Lnn" is the line of the page at BASE that holds the same claim.
- "KL" is KNOWN-LIMITATIONS.md at main's tip. Its title scopes it to v0.1.0, and its section "On main since v0.1.0" covers what came after.

**Opening**
1. "A desktop application for spatial data that stays on your machine: open, filter in SQL, style, publish a bundle for the browser" (paraphrase). [NEW WORDS: the opening sentence.]
   - Source: QUICKSTART §§3–6; docs/09 Posture; the page's own Local-first section.
   - True; not stale. BASE held the same claims at L14–28 (the list) and L113–115 (Local-first). Not new in substance.
2. "Current release: v0.1.0, a prototype for Windows x64." [NEW WORDS: the release line.]
   - Source: v0.1.0 is the only tag; governance/RELEASE-0.1.md Amendment 19 (a pre-release); CLAUDE.md (Prototype hero slice).
   - True; not stale. BASE L14–15.
3. "v0.2.0 is being prepared and has no date." [NEW WORDS: the release line.]
   - Source: origin/release/v0.2 at 7f366ca6 exists, and there is no v0.2 tag.
   - True; not stale. BASE L45.
4. The row of links. [NEW WORDS: the row of links.] All five targets exist (check 3). It makes no claim.

**What you can do**
5. "In the installed application you can:" BASE L15. True.
6. Open, with a summary of the file. Source: QUICKSTART §3; RELEASE-0.1 Amendments 15/16/18. BASE L17–18. True.
7. Filter with SQL, and Zoom to layer. Source: QUICKSTART §4. BASE L19–20. True.
8. Style: fill, opacity, outline, the same for every feature. Source: QUICKSTART §5; KL item 4. BASE L21–22. True.
9. Hover reads `id`. Source: KL item 4 ("the hover panel shows `id` only"). BASE L23. True.
10. Publish the whole file or an area, as a folder of data, a viewer page and a manifest. Source: QUICKSTART §6; KL items 8 and 12. BASE L24, L26–27. True.
    - The dialog in which you type the destination folder's name to confirm (BASE L24–25) is dropped. That removes a fact; it adds no claim.
11. It opens in a browser once served over HTTP, at `viewer/index.html`. Source: KL item 12. BASE L26–28. True.
12. The app does not serve it; the filter is not published. Source: KL items 8 and 12. BASE L25–26, L28. True.
13. "That is the whole claim, and it is a claim about v0.1.0." [NEW WORDS.] BASE L36 and L14. True.
14. "`main` is ahead of v0.1.0, and no behaviour on this page is claimed for it." Source: KL "On main since v0.1.0". BASE L33–34. True.

**Limits to know first**
15. "Windows only." [NEW WORDS: a head.] Source: KL item 1. BASE L40–41. True.
16. "Polygons only." [NEW WORDS: a head.] Source: KL item 9. BASE L40. True.
17. "It reads polygons only and styles by literal only." Source: KL items 9 and 4. BASE L40. True.
18. "Two coordinate reference systems are pinned: EPSG:2056 and EPSG:3857." [NEW WORDS: a head.]
    - Source: KL item 2; engine/src/crs-catalog.json at main's tip holds exactly two entries (`epsg-2056`, `epsg-3857`).
    - BASE L37–38. True.
19. A latitude-first declared CRS is refused, by decision. Source: KL item 2 (`engine.axis_order_unsupported`). BASE L38–40. True of v0.1.0.
20. That includes EPSG:4326, which most public GeoParquet declares. Source: KL item 2 and QUICKSTART §2 say the same. BASE L39. True of v0.1.0.
21. "The installer is not code-signed." [NEW WORDS: a head.] Source: KL item 14. BASE L97. True.
22. "See [Install](#install)." This is a cross-reference, part of that head. It resolves.
23. Every limit is declared in KNOWN-LIMITATIONS.md; read it first. BASE L36–37. True.

**Install**
24. "Windows, x64." BASE L91. True.
25. Download `Spatial.IDE_0.1.0_x64-setup.exe` from the v0.1.0 release, compare its SHA-256, run it.
    - Source: RELEASE-0.1 Amendment 19 (one asset `Spatial.IDE_0.1.0_x64-setup.exe`).
    - BASE L91–92, with the two names swapped. True.
26. "The file's own name is `Spatial IDE_0.1.0_x64-setup.exe`; GitHub shows the space as a dot." [NEW WORDS: "The file's own name is".]
    - Source: RELEASE-0.1 Amendments 17 and 19; KL item 14.
    - BASE L91 (the parenthetical). True.
27. It installs per-user into `%LOCALAPPDATA%\Spatial IDE` with no admin rights.
    - Source: RELEASE-0.1 Amendment 14's artifact table (`RequestExecutionLevel user`, `$INSTDIR`); MANUAL-WALKTHROUGH row M1.
    - BASE L92–93. True.
28. Not code-signed (Authenticode `NotSigned`), so Windows may say the publisher is unrecognised. Source: KL item 14. BASE L97–98. True.
29. Not a statement that the file is safe; the SHA-256 is the only check (KL entry 14). BASE L98–100. True.
30. The WebView2 bootstrapper download is the only network access in the install; the app makes none.
    - Source: RELEASE-0.1 Amendment 9 (the install-time network fact).
    - BASE L100–102. True.

**Quick start**
31. QUICKSTART covers what your file needs, the refusal messages, and the slice end to end.
    - Source: QUICKSTART §2 (easting-first axis order; identity column; typed refusals) and §§3–6.
    - BASE L107–109. True. The heading changed from "First five minutes" to "Quick start".

**Local-first**
32. "No network access without an explicit grant" (docs/09). Source: docs/09, Posture. BASE L113. True.
33. One loopback socket, own window's origin only, fetches nothing at runtime, CRSs pinned in the tree.
    - Source: ADR-020 (title, and its Related line naming ADR-012's loopback transport); engine/src/crs-catalog.json.
    - BASE L113–115. True at the depth read.
34. The ▸ Notices view and `NOTICE.txt` are the same bytes; a third notice is in `bundle-viewer\`.
    - Source: RELEASE-0.1 Amendment 17 (NOTICE byte-equal; bundle-viewer NOTICE); row M3.
    - BASE L115–117. True.
35. What the notices enumerate, the EPSG/IOGP acknowledgement, the AGPL §6(d) route (ADR-030).
    - Source: ADR-030 (title and status read).
    - BASE L118–120. True at the depth read.

**What comes next**
36. v0.2.0 is being prepared on `release/v0.2`. Source: origin/release/v0.2 at 7f366ca6. BASE L45. True.
37. "It is not released and has no date." Source: v0.1.0 is the only tag. BASE L45. True.
38. "As that branch stands, its build adds to v0.1.0:" BASE L45–46. True.
39. More kinds of file. Source: release/v0.2 KL item 31, and its "On main" paragraphs under items 2 and 3. BASE L48–50. True.
40. Filter cards and the Ctrl+K `/filter` command bar.
    - Source: release/v0.2 `frontends/shell/src/command/CommandBar.tsx`; KL items 45 and 46.
    - BASE L51–52. True.
41. Colour by. Source: release/v0.2 `App.colour.test.tsx`; KL item 59. BASE L53. True.
42. Attributes on a click, a Select tool, a table.
    - Source: release/v0.2 `feature/ToolSwitch.test.tsx`; KL items 40, 54 and 58.
    - BASE L54. True.
43. Projects: save and open again. Source: release/v0.2 KL items 62, 69 and 70. BASE L55. True.
44. "Until v0.2.0 is released, what works today is v0.1.0, as above." BASE L58. True.

**Where this is going**
45. "The project's own statement of what it is building (`docs/00_Vision.md`):" BASE L9 holds these words. Moved, not new. True.
46. The blockquote's first sentence ("A **Spatial IDE** — …"). Source: docs/00_Vision.md, the opening paragraph. The words are the same; only the line breaks differ. BASE L3–4. True.
47. "Not a next-generation QGIS." docs/00, same paragraph. BASE L6. True.
48. "Not a clone with better defaults." docs/00, same paragraph. BASE L6. True.
49. "A different category: … the AI are all clients of it."
    - The source ends "clients of it (see 02)."; the page drops "(see 02)" with no elision mark. See Documentation finding D1.
    - BASE L6–7 dropped it the same way. The content is true.
50. "That is the aim." [NEW WORDS: a framing sentence.] True.
51. "What exists today is the release described above." [NEW WORDS: a framing sentence.] BASE L10 said the same ("What follows is what exists today"). True.

**How this page was checked**
52. The operator ran each item under What you can do on the installed application. BASE L30. True.
53. The verdicts are in RELEASE-0.1 Amendments 15, 16 and 18, against Part M; Amendment 17 says which rows were re-run.
    - Source: those amendment headings in governance/RELEASE-0.1.md; MANUAL-WALKTHROUGH "Part M"; the opening paragraph of KL.
    - BASE L30–33. True.
54. "Opening a file was verified with a file in EPSG:2056." [NEW WORDS: list form.] BASE L17–18. True.
55. M1 (clean Windows account) and M2 (title, no console, no crash dialog). Source: MANUAL-WALKTHROUGH rows M1 and M2. BASE L93–95. True.
56. The WebView2 bootstrapper was not exercised in Part M; the runtime was present.
    - Source: RELEASE-0.1 Amendment 14 (WebView2 present machine-wide).
    - BASE L102–103. True.
57. Part M opened all three notices (M3). Source: row M3. BASE L121. True.
58. The origin pin and the session-log self-check (M12); refuses to start with a native dialog (M13). Source: rows M12 and M13. BASE L121–124. True.
59. The operator sat the walkthrough on `release/v0.2`; the answers are filed under `state/directives/`.
    - Source: state/directives/2026-12-16-the-humans-answers-at-the-sitting-of-2026-12-16-r1-and-the-rows-left-of-block-vi.md.
    - BASE L57–58. True.

**In this repository** (the table and what follows)
60. `kernel/`…`frontends/`: one directory per module (docs/02). All five exist. BASE L68–69. True.
61. `docs/` is the constitution with `docs/adr/`. Both exist. BASE L65–66. True.
62. "`docs/README.md` is its index." It exists. BASE L66. True.
63. "Accepted decisions are immutable; corrections are appended, dated." Source: CLAUDE.md; CONTRIBUTING (the rule on `docs/01`). BASE L66–67. True.
64. The `governance/` row: the plan, the ledger, the rules, the audits, the records, and the forms in `governance/forms/`.
    - Source: governance/README.md.
    - BASE L70–74, shortened. It drops the old exceptions and the MOVED.tsv clause, and claims nothing new. True.
65. The `state/` row: directives, consults, gate reports, the state of the work. Source: `state/` holds directives/, consults/, CUT-STATE.md and others. BASE L75–76. True.
66. The `site/` row: the status page generated from PLAN.yaml. Source: `site/index.html`, `site/data`. BASE L77. True.
67. The `scripts/` row. Source: the `scripts/` listing (plan, hooks, evidence, licence and notice audits). BASE L78–79. True.
68. The `tools/` row: `tools/corpus/` (MANIFEST.json) and `tools/mods/`. Both exist. BASE L80. True.
69. The `spikes/` row. BASE L81. True.
70. The `LICENSES/` row, with `LICENSES/README.md`. It exists. BASE L82. True.
71. The root files for readers and for tools. All ten exist at HEAD. BASE L62–64. True. The list is not presented as exhaustive.
72. The SKP specification and all file formats are open, permanently (docs/14).
    - Source: docs/14, the Licensing list ("open, permanently").
    - BASE L84. True.
73. How the work is run: `governance/README.md`. BASE L86–87. True.

**License and Contributing** (byte-identical to BASE per check 1)
74. Core is AGPL-3.0-or-later. Source: LICENSES/README.md, the table. True.
75. `docs/` is CC-BY-4.0. Source: the same table. True.
76. Apache-2.0, none yet. Source: the table ("no member yet"). True.
77. DCO 1.1; sign your commits. Source: CONTRIBUTING, the short version, item 2; `DCO` exists. True.
78. "Details … `LICENSES/README.md` and ADR-009." Both exist. True.
79. EPSG data © IOGP (DEPENDENCY-LICENSES.md). That file exists. Not read further, because the span is byte-locked. True as carried.
80. "Spatial IDE" is a working title, not a registered mark (docs/14). Source: docs/14, the trademark bullet (working title through the Prototype). True.
81. "[`CONTRIBUTING.md`](CONTRIBUTING.md)." The link resolves.
82. "Read `docs/00` and `docs/01` first; cite documents by number; never edit an accepted decision — append." Byte-identical to BASE L139–140. True as an instruction (see note N2).

Totals: 82 sentences; 82 true; 0 stale; 0 new in substance; 0 cannot say. Sentences 33 and 35 were read to the depth of the ADR's title and Related line. Sentences 6–12 were read against QUICKSTART, KL and the amendment headings, not against each sitting's verdict text.

## Check 3: the three statements

- **No new claim.** The page at HEAD holds no claim the page at BASE did not hold. Every one of the 82 sentences has a BASE counterpart (named above), or is a new framing of a BASE claim that ADV-2026-12-18-15 item 3 lists. The page drops some facts: the publish confirmation dialog, the forms-folder exceptions and MOVED.tsv. It adds none.
- **Nothing stale.** No sentence is stale at main's tip. The limits (sentences 18–20) are true of v0.1.0 and not of main, but sentences 13–14 scope the whole page to v0.1.0 (see N1).
- **Each in-page link resolves.** I checked this by my own script, D:/wt-data/readme-gate-1218/r/r-03-links.mjs. Its output is r-04-links.out. It ran once, rc=0, and printed ALL-PASS. The anchors were computed by GitHub's rule: lower case, punctuation but hyphens and spaces dropped, spaces to hyphens.

  In-page links (5 of 5 resolve):

  | Link | Page line | Heading it resolves to |
  |---|---|---|
  | `#install` | 8 | `## Install` (line 40) |
  | `#what-comes-next` | 8 | `## What comes next` (line 73) |
  | `#license` | 8 | `## License` (line 145) |
  | `#install` | 35 | `## Install` (line 40) |
  | `#what-you-can-do` | 103 | `## What you can do` (line 10) |

  Relative links (all exist at HEAD):

  | Link | Page lines |
  |---|---|
  | QUICKSTART.md | 8, 56 |
  | KNOWN-LIMITATIONS.md | 8, 37, 50 |
  | governance/README.md | 143 |
  | LICENSES/README.md | 151 |
  | CONTRIBUTING.md | 158 |

  Backticked names that are not links: all exist except these, each expected:
  - `viewer/index.html` and `NOTICE.txt` name paths in a bundle or an install;
  - `release/v0.2` is a branch;
  - `PLAN.yaml` is named inside the governance row;
  - `docs/14`, `docs/00` and `docs/01` are shorthands by document number.

The script r-03-links.mjs, whole:

```
// Reviewer's link and figure check on README.md at HEAD. Read-only.
import { execFileSync } from 'node:child_process';
const PIECE = 'D:/wt/readme';
const HEAD = 'ab94583769ac90f6b5edd56f2d50de743b63d5eb';
const page = execFileSync('git', ['-C', PIECE, 'show', HEAD + ':README.md']).toString('utf8');
const lines = page.split('\n');
let fails = 0;
const slug = (h) => h.trim().toLowerCase().replace(/[^\p{L}\p{N}\- _]/gu, '').replace(/ /g, '-');
const anchors = new Map();
lines.forEach((l, i) => { const m = l.match(/^(#{1,6}) (.*)$/); if (m) anchors.set(slug(m[2]), `${m[1]} ${m[2]} (page line ${i + 1})`); });
console.log('INFO headings and anchors: ' + JSON.stringify([...anchors.keys()]));
let inPage = 0, inPageOk = 0;
lines.forEach((l, i) => {
  for (const m of l.matchAll(/\]\((#[^)]*)\)/g)) {
    inPage++;
    const h = anchors.get(m[1].slice(1));
    if (h) inPageOk++; else fails++;
    console.log((h ? 'PASS' : 'FAIL') + ` in-page link ${m[1]} at page line ${i + 1} -> ${h ?? 'NO HEADING'}`);
  }
  for (const m of l.matchAll(/\]\(([^#)][^)]*)\)/g)) {
    let ok = true;
    try { execFileSync('git', ['-C', PIECE, 'cat-file', '-e', HEAD + ':' + m[1]], { stdio: 'ignore' }); } catch { ok = false; fails++; }
    console.log((ok ? 'PASS' : 'FAIL') + ` relative link ${m[1]} at page line ${i + 1} -> ${ok ? 'exists at HEAD' : 'MISSING at HEAD'}`);
  }
});
console.log(`INFO in-page links resolving ${inPageOk} of ${inPage}`);
// Backticked paths the page names (not links): existence at HEAD.
const named = new Set();
for (const m of page.matchAll(/`([A-Za-z0-9_.\-]+(?:\/[A-Za-z0-9_.\-]*)*)`/g)) { if (m[1].includes('/') || /\.(md|toml|lock|yaml|mjs|txt)$/.test(m[1]) || ['LICENSE','DCO'].includes(m[1])) named.add(m[1]); }
for (const p of named) {
  let ok = true;
  try { execFileSync('git', ['-C', PIECE, 'cat-file', '-e', HEAD + ':' + p.replace(/\/$/, '')], { stdio: 'ignore' }); } catch { ok = false; }
  console.log((ok ? 'EXISTS ' : 'ABSENT ') + 'named path `' + p + '`');
}
// Every digit-bearing token, for the May-not-claim line.
lines.forEach((l, i) => { const t = l.match(/[^\s]*\d[^\s]*/g); if (t) console.log(`DIGITS page line ${i + 1}: ${t.join(' ')}`); });
console.log(fails === 0 ? 'ALL-PASS' : `FAILURES=${fails}`);
process.exit(fails === 0 ? 0 : 1);
```

Its output, whole:

```
INFO headings and anchors: ["spatial-ide","what-you-can-do","limits-to-know-first","install","quick-start","local-first","what-comes-next","where-this-is-going","how-this-page-was-checked","in-this-repository","license","contributing"]
PASS in-page link #install at page line 8 -> ## Install (page line 40)
PASS in-page link #what-comes-next at page line 8 -> ## What comes next (page line 73)
PASS in-page link #license at page line 8 -> ## License (page line 145)
PASS relative link QUICKSTART.md at page line 8 -> exists at HEAD
PASS relative link KNOWN-LIMITATIONS.md at page line 8 -> exists at HEAD
PASS in-page link #install at page line 35 -> ## Install (page line 40)
PASS relative link KNOWN-LIMITATIONS.md at page line 37 -> exists at HEAD
PASS relative link KNOWN-LIMITATIONS.md at page line 50 -> exists at HEAD
PASS relative link QUICKSTART.md at page line 56 -> exists at HEAD
PASS in-page link #what-you-can-do at page line 103 -> ## What you can do (page line 10)
PASS relative link governance/README.md at page line 143 -> exists at HEAD
PASS relative link LICENSES/README.md at page line 151 -> exists at HEAD
PASS relative link CONTRIBUTING.md at page line 158 -> exists at HEAD
INFO in-page links resolving 5 of 5
ABSENT named path `viewer/index.html`
EXISTS named path `KNOWN-LIMITATIONS.md`
EXISTS named path `QUICKSTART.md`
EXISTS named path `docs/09_Security_and_Privacy.md`
ABSENT named path `NOTICE.txt`
ABSENT named path `release/v0.2`
EXISTS named path `docs/00_Vision.md`
EXISTS named path `governance/RELEASE-0.1.md`
EXISTS named path `frontends/shell/MANUAL-WALKTHROUGH.md`
EXISTS named path `state/directives/`
EXISTS named path `kernel/`
EXISTS named path `engine/`
EXISTS named path `renderer/`
EXISTS named path `protocol/`
EXISTS named path `frontends/`
EXISTS named path `docs/02_Architecture.md`
EXISTS named path `docs/`
EXISTS named path `docs/adr/`
EXISTS named path `docs/README.md`
EXISTS named path `governance/`
ABSENT named path `PLAN.yaml`
EXISTS named path `governance/forms/`
EXISTS named path `state/`
EXISTS named path `site/`
EXISTS named path `governance/PLAN.yaml`
EXISTS named path `scripts/`
EXISTS named path `tools/`
EXISTS named path `tools/corpus/`
EXISTS named path `tools/mods/`
EXISTS named path `spikes/`
EXISTS named path `LICENSES/`
EXISTS named path `LICENSES/README.md`
EXISTS named path `README.md`
EXISTS named path `LICENSE`
EXISTS named path `DEPENDENCY-LICENSES.md`
EXISTS named path `CONTRIBUTING.md`
EXISTS named path `DCO`
EXISTS named path `CLAUDE.md`
EXISTS named path `Cargo.toml`
EXISTS named path `Cargo.lock`
ABSENT named path `docs/14`
EXISTS named path `governance/README.md`
ABSENT named path `docs/00`
ABSENT named path `docs/01`
DIGITS page line 6: v0.1.0**, x64. v0.2.0
DIGITS page line 15: 100`,
DIGITS page line 25: v0.1.0. v0.1.0,
DIGITS page line 32: EPSG:2056 EPSG:3857.
DIGITS page line 33: EPSG:4326 84
DIGITS page line 42: x64. `Spatial.IDE_0.1.0_x64-setup.exe` v0.1.0
DIGITS page line 43: SHA-256
DIGITS page line 44: IDE_0.1.0_x64-setup.exe`;
DIGITS page line 49: SHA-256
DIGITS page line 50: 14). WebView2
DIGITS page line 62: (`docs/09_Security_and_Privacy.md`).
DIGITS page line 70: §6(d)
DIGITS page line 71: (ADR-030).
DIGITS page line 75: v0.2.0 `release/v0.2`.
DIGITS page line 76: v0.1.0:
DIGITS page line 79: 1.0.0 1.1.0 EPSG:4326
DIGITS page line 87: v0.2.0 v0.1.0,
DIGITS page line 91: (`docs/00_Vision.md`):
DIGITS page line 105: `governance/RELEASE-0.1.md`, 15, 16 18,
DIGITS page line 106: 17
DIGITS page line 109: EPSG:2056.
DIGITS page line 110: (M1),
DIGITS page line 111: (M2).
DIGITS page line 112: WebView2
DIGITS page line 114: (M3).
DIGITS page line 116: (M12)
DIGITS page line 118: (M13).
DIGITS page line 119: v0.2.0, `release/v0.2`;
DIGITS page line 126: (`docs/02_Architecture.md`).
DIGITS page line 140: (`docs/14`).
DIGITS page line 147: **AGPL-3.0-or-later**.
DIGITS page line 148: **CC-BY-4.0**.
DIGITS page line 149: **Apache-2.0**
DIGITS page line 150: 1.1
DIGITS page line 151: ADR-009.
DIGITS page line 154: (`docs/14`).
DIGITS page line 158: `docs/00` `docs/01`
ALL-PASS
```

## Check 4: the form's other lines

- **Only README.md changed.** numstat shows README.md alone (check 1).
- **Nothing under state/ or governance/** is in the diff: `--name-only -- state governance` printed nothing, rc=0.
- **May-not-claim line holds.** Every digit in the page is a version, a CRS code, an amendment or row number, a licence id, or a SHA-256 name (the DIGITS lines above). There is no duration, rate or performance figure. v0.2.0 appears only with "has no date" or "not released".
  - BASE's heading "First five minutes" is gone at HEAD.
  - The page claims nothing of release/v0.2's own README; the v0.2 list is BASE's L45–58 carried.
- **No build input reads the root README.**
  - `git -C D:/wt/readme grep -n -I "include_str!\|include_bytes!\|readme *=" HEAD -- '*.rs' '*.toml' | grep -i readme` printed nothing (rc=0).
  - A second grep for `../README.md` or `"README.md"` under the module folders and `*.json` found only other folders' READMEs and one test fixture (rc=0).

## Check 5: posture

Posture (a): changes nothing. The diff is README.md alone. Sentence 32 repeats BASE's sentence on docs/09's Posture, and docs/09 is not touched.
Posture (b): changes nothing. No `protocol/`, `kernel/` or `engine/` path is in the diff, and the data plane's admission under ADR-019 and ADR-020 is untouched.
Posture (c): changes nothing. No `src-tauri/` or `capabilities/` path is in the diff, and no command is added or changed.
Posture (d): reaches none. No integration binary or build input reads the root README.md (check 4's greps).

## Findings

**Correctness:** none.

**Evidence:** none.

**Architecture:** none.

**Documentation** (does not block; must be fixed or ruled before the merge):
- **D1. The vision blockquote drops a cross-reference without an elision mark.**
  - The page introduces the blockquote as "The project's own statement of what it is building (`docs/00_Vision.md`)".
  - The source paragraph is docs/00_Vision.md's opening, the paragraph beginning "Not a next-generation QGIS". It ends "clients of it (see 02)." The page ends "clients of it." with no `…`.
  - The dropped span is a cross-reference, not a negation, a condition or a qualifier. The rest matches word for word; only the line breaks differ.
  - BASE L6–7 omitted the same span, in prose under the same attribution. It is not new; it is now set as a blockquote.
  - The page is the advisor's bytes (ADV-2026-12-18-15 item 2), so the fix is the advisor's: this goes to the advisor before the merge request. I propose no words.
  - It is not marked verbatim, and I cannot say whether docs/00 is the human's words, so I class it Documentation rather than Correctness.

**Notes for the advisor** (no class, no action asked):
- **N1. The limits no longer name v0.1.0 in their own words.**
  - BASE L37 said "v0.1.0 carries two pinned coordinate reference systems … and refuses …". At HEAD the limit heads (sentences 18–20) carry no version. Sentences 13–14 just above scope the whole page to v0.1.0.
  - At main's tip, KL item 2's "On `main`" paragraph says EPSG:4326 files of GeoParquet 1.0.0 or 1.1.0 open on main. Sentence 39 says the same of release/v0.2.
  - Read with sentences 13–14, sentences 18–20 are true and not stale. I record the change of framing only.
- **N2. Sentence 82 lists a different first reading from CONTRIBUTING.**
  - It says "Read `docs/00` and `docs/01` first". CONTRIBUTING.md's short version, item 1, names `docs/README.md` and `docs/01_Principles.md`.
  - The sentence is in the byte-locked span from `## License` to the end, unchanged from BASE, and is not untrue as an instruction. This is outside this piece; the evidence-reader's QUICKSTART and CONTRIBUTING reading (item 8) may want it.

## Files read

Whole:
- governance/forms/root/README-THE-REFINED-FRONT-PAGE-PREREGISTRATION.md (records checkout)
- state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-15-mains-readme-becomes-a-refined-front-page-a-docs-piece-of-its-own-behind-the-three-twins.md, including the human's message as its item 1 gives it
- state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-25-the-lists-numbers-asserted-in-two-parts-in-the-tips-order-the-worker-resumed-the-readme-class-confirmed.md
- README.md at HEAD and at BASE

In part, at main's tip:
- KNOWN-LIMITATIONS.md: the opening and items 1–2 in full; the first lines of items 4, 9, 10, 12 and 14; the list of item headings.
- QUICKSTART.md: headings, and grepped lines of §2.
- docs/09_Security_and_Privacy.md: lines 1–12.
- docs/00_Vision.md: the opening two paragraphs.
- docs/14_Governance_and_Licensing.md: the bullets of the Licensing list and the Governance opening.
- docs/adr: the listing; ADR-030's head; ADR-020's grepped lines.
- governance/RELEASE-0.1.md: headings and grepped lines (Amendments 9, 14, 17 and 19).
- frontends/shell/MANUAL-WALKTHROUGH.md: rows M1–M3; the M12 and M13 rows to 400 columns; the Part M note.
- engine/src/crs-catalog.json: the id lines.
- LICENSES/README.md, governance/README.md, CONTRIBUTING.md, site/index.html: grepped lines.
- Listings of state/, tools/corpus, tools/mods, site, scripts, governance/forms and state/directives (names).

In part, at origin/release/v0.2 (7f366ca6), in the records checkout:
- KNOWN-LIMITATIONS.md: grepped lines.
- frontends/shell/src: file names from git grep.

Not read: the worker's report and its folder. I recomputed every fact I rely on.

REPORT PATH: state/consults/gates/2026-12-18-readme-the-refined-front-page-build-reviewer.md

No call was refused.
