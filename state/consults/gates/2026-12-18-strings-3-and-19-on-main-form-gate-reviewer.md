VERDICT: PASS WITH NOTES — the strings 3 and 19 form at 66fdad7c; form equals draft yes, with the three additions; ruling carried departures 1; Olds found 2 of 2; News equal 2 of 2, figures agree; clauses hold 6 of 6, kernel halves hold; comments true; span agrees; named tests exist 12 of 12; mutations would fail as stated; ceiling fits; rules named, untouched; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) reaches none — main @ 66fdad7cbc59f4aac582b7764e14bda57cde5614

I read every file as a git object through D:/wt/read-main-1218g at F = 66fdad7cbc59f4aac582b7764e14bda57cde5614. My scripts and logs are in D:/wt-data/s319-formgate-1218/r, named r-01 to r-86.

**Start: the read commit and the code directories**
- `git rev-parse HEAD` returned rc=0 and `66fdad7cbc59f4aac582b7764e14bda57cde5614` (r-01).
- `git diff --stat a781fc06…66fdad7c -- kernel engine frontends protocol renderer` returned rc=0 with a 0-byte output (r-02). No file under kernel/, engine/, frontends/, protocol/ or renderer/ changed between a781fc06 and F.

## Check 1. The form is the draft's

Script r-08-cmp.js, run as `node r-08-cmp.js r-04-draft.md r-03-form.md`, rc=0:
```js
// Check 1: the form is the draft's. Reads two files given as arguments; prints sizes, sha256 and a line diff.
const fs = require('fs');
const crypto = require('crypto');
const [draftPath, formPath] = process.argv.slice(2);
const draft = fs.readFileSync(draftPath, 'utf8');
const form = fs.readFileSync(formPath, 'utf8');
const dl = draft.split('\n');
const start = dl.findIndex(l => l.startsWith('# strings-3-and-19-on-main:'));
const end = dl.findIndex(l => l === '## \u00a711. Amendments');
if (start < 0 || end < 0) { console.log('ANCHOR NOT FOUND', start, end); process.exit(2); }
let sub = dl.slice(start, end);
if (!sub[0].endsWith(' \u2014 DRAFT')) { console.log('TITLE SUFFIX NOT FOUND'); process.exit(2); }
sub[0] = sub[0].slice(0, -' \u2014 DRAFT'.length);
const draftText = sub.join('\n');
const h = s => crypto.createHash('sha256').update(Buffer.from(s, 'utf8')).digest('hex');
console.log('draft slice: lines', start + 1, 'to', end, '(exclusive of the heading line', end + 1, ')');
console.log('draft slice bytes', Buffer.byteLength(draftText, 'utf8'), 'sha256', h(draftText));
console.log('form bytes', Buffer.byteLength(form, 'utf8'), 'sha256', h(form));
console.log('form has CR:', form.includes('\r'), 'draft has CR:', draft.includes('\r'));
// LCS line diff
const a = sub, b = form.split('\n');
const n = a.length, m = b.length;
const dp = Array.from({ length: n + 1 }, () => new Int32Array(m + 1));
for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--)
  dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
let i = 0, j = 0;
const out = [];
while (i < n || j < m) {
  if (i < n && j < m && a[i] === b[j]) { i++; j++; continue; }
  if (j < m && (i === n || dp[i][j + 1] >= dp[i + 1][j])) { out.push('+ form line ' + (j + 1) + ': ' + b[j]); j++; }
  else { out.push('- draft line ' + (start + i + 1) + ': ' + a[i]); i++; }
}
console.log('differences:', out.length);
for (const l of out) console.log(l);
```
Output (r-09), whole:
```text
draft slice: lines 7 to 391 (exclusive of the heading line 392 )
draft slice bytes 34588 sha256 78ea6563ae3f5106923dd414044b1ef5600995225909637bc881c238f4c4f262
form bytes 36646 sha256 7a546ca958b383e6cf9c570047a065203fd402e97aa9321fbe888e4a79537435
form has CR: false draft has CR: false
differences: 23
+ form line 20: - **The advisor's word on the draft:** ADV-2026-12-18-02 (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-02-the-strings-3-and-19-form-committed-as-drafted-a-on-the-six-open-points-the-fence-is-item-2s-paragraph.md`): the form committed as drafted, with (a) on each open point, written in below. The draft is `state/drafts/2026-12-18-strings-3-and-19-on-main-architect-draft.md`; the span check of §0.4 ran before the commit and is filed at `state/consults/2026-12-18-strings-3-and-19-on-main-span-check-before-the-form.md`.
+ form line 295: The advisor's script (ADV-2026-12-18-02 item 2) gave: New 3, 169 bytes, sha256 7d6514b23c990e920b92f216068538a395fa89b4768f58f5c1d856ba09eaedb5; New 19, 181 bytes, sha256 fdad4682a7bc61420b3f37f3b7bab86e77fa266e6b387f94c980d5268892fdf6. The byte check computes its own and compares them with these. The twin on release/v0.2 takes the same two wordings by the same sizes and hashes (item 9).
+ form line 296: 
+ form line 389: 
+ form line 390: ## Open points, as ruled by ADV-2026-12-18-02 (the custodian's words, not the human's)
+ form line 391: 
+ form line 392: 1. **The fence: (a).** Each New is the one paragraph under item 2 of its approved draft, without its three spaces of indent (item 2). The sizes and hashes are in §4.4.
+ form line 393: 2. **No e2e series: (a).** No suite reads either string (item 3).
+ form line 394: 3. **The header sentence: (a).** §2.2 item 5 stands, so that the header does not call W-TEXT's words the advisor's (item 4).
+ form line 395: 4. **The kernel halves: (a).** The two form gates read them at the form's base and say so; a clause found untrue goes to the advisor unreworded (item 5).
+ form line 396: 5. **A related claim outside the piece: (a), out of the piece.** One lead, graded S3, goes on the ledger for after v0.2 (item 6).
+ form line 397: 6. **The pieces in work:** named by the span check. N2 merged as PR 443 and does not change the notices file; if the wire part's branch changes it, ADV-2026-12-15-10 item 7 applies (item 7).
+ form line 398: 7. **The class stays:** the full form, both form gates and both build gates (item 8).
+ form line 399: 
+ form line 400: ## Estimates
+ form line 401: 
+ form line 402: About 17 changed lines (9 in, 8 out), in 1 file, plus the form.
+ form line 403: 
+ form line 404: 
+ form line 405: ## §11. Amendments
+ form line 406: 
+ form line 407: (Opens empty.)
+ form line 408: 
```
No line of the draft was removed or changed. The only differences are additions, and they are the three the brief names:
- the header line on the advisor's word;
- the §4.4 paragraph and the blank line after it;
- the block after §10: the open-points section, the draft's Estimates, and an empty §11. Line 408 is the empty string after the file's final LF.

## Check 2. The ruling carried

I read ADV-2026-12-18-02 (r-05) item by item:
- **Item 1** (the form committed as drafted, with the answers written in where the draft says "open point"): carried in substance, departed from in placement.
  - The body keeps "(open point 1)" in §0.1, "open point 4" in §0.3, §5 D-2/D-3 and §9, "Open point 3" in §2.2 item 5, "(open point 2)" in §4.5, and "open point 5" in §2.3.
  - The answers stand only in the section after §10. Each reference resolves by its number to that section's items 1 to 6.
  - This is a departure from the item's letter. The advisor must hear it, because the instruction was the advisor's. It changes no rule of the piece (Documentation finding D4).
- **Item 2:** carried in §0.1's Conventions, the open-points section's item 1 and the §4.4 paragraph.
  - My figures agree (check 4).
  - Its sentence "Each stands once as a whole line in the architect's draft, and main's two present declarations stand in it as whole lines" holds by r-15: each New occurs 1 time and each Old 1 time.
- **Items 3 and 4:** carried in §4.5 and §2.2 item 5, and the section's items 2 and 3.
- **Item 5:** carried in §9 and the section's item 4. This gate reads the kernel halves (check 5).
- **Items 6 and 7:** carried in the section's items 5 and 6, and in §0.4 step 6.
- **Items 8 and 9:** carried in the section's item 7 and the §4.4 paragraph.

## Check 3. The Olds, and the places §0.1 to §2.3 name

By r-14-bytecheck.js (script under check 4). Output lines 13 to 20 of r-15:
```text
Old RELINKED_FILE: declaration lines in reopenNotices.ts 1; form lines that start the same 1; form line equals main line true; whole-line occurrences of main line in the source 1; substring occurrences in source 1
  step 4 shape match true, literal bytes 180, sha256 c86478446ac975f1d99e422c510b438599005f33cac7a6256963a202dd8454ee
  in the architect draft as a whole line (indent stripped) 1
  draft 3 item 3 quotes main literal exactly (inside double quotes): true
Old WORKSPACE_TEXT: declaration lines in reopenNotices.ts 1; form lines that start the same 1; form line equals main line true; whole-line occurrences of main line in the source 1; substring occurrences in source 1
  step 4 shape match true, literal bytes 168, sha256 74477cd1663ba403b26f5b79db327a8fa86db28853a94a7755077a8b4a37e763
  in the architect draft as a whole line (indent stripped) 1
  WORKSPACE_TEXT literal holds U+0027 apostrophe count 0
```
- **G-AD's Old for 19:** I matched main's WORKSPACE_TEXT line against the G-AD form with `grep -x -F -f`. It occurs 1 time (rc=0), so G-AD §0.1's Old for 19 equals main's line, as §0.1 says.
- **The places, found at F by symbol:**
  - in `reopenNotices.ts`: `relinkedFileNotice`, `workspaceTextNotice` and `partsOf`;
  - in `openProject.ts`: `reopenApply`, `admitProject`, `hiddenTextMembers` and the header item 5 (k);
  - in `AdmissionPanel.tsx`: `relinkOffer`, `handleRelink`, `reopenRetryOptions` and the two `admission-reopen-relink` buttons;
  - in `App.tsx`: `handleReopened` and `commitFilterChange`;
  - in `shownText.ts`: `HIDDEN` and `holdsHiddenText`;
  - `FilterPanel` and its two not-applied lines;
  - `readStyleDocument` in `style/document.ts`;
  - in the e2e suite: `e2e/reopen.mjs` (R9, R10 and `stepChanged`) and the E-REOPEN entry in `e2e/README.md`;
  - in the walkthrough: Part AE;
  - KNOWN-LIMITATIONS items 4, 71, 73 and 74.
- **Callers:** `git grep -n -F` for the two constants and the two builders outside the records (r-57, rc=0) gives only `reopenNotices.ts`, its test, `openProject.ts`, `openProject.test.ts` (T-9) and `App.reopen.test.tsx` (T-13).

## Check 4. The News (§4.4 steps 1 to 3)

Script r-14-bytecheck.js, run as `node r-14-bytecheck.js r-11-draft3.md r-12-draft19.md r-13-approval.md r-10-reopenNotices.ts r-03-form.md r-04-draft.md`, rc=0:
```js
// Checks 3 and 4: the Olds in reopenNotices.ts; §4.4 steps 1 to 3 on the approved drafts; comparisons.
// Arguments: draft3 draft19 approval reopenNotices.ts form architectDraft
const fs = require('fs');
const crypto = require('crypto');
const [d3, d19, appr, src, form, adraft] = process.argv.slice(2);
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
const dec = new TextDecoder('utf-8', { fatal: true });
let fail = [];
function takeNew(path, n) {
  const buf = fs.readFileSync(path);
  const text = dec.decode(buf);
  if (buf.includes(0x0d)) fail.push('CR in ' + n);
  const lines = text.split('\n');
  const anchor = '2. **String ' + n + ' becomes:**';
  const idx = lines.reduce((a, l, i) => (l === anchor ? a.concat(i) : a), []);
  if (idx.length !== 1) { fail.push('anchor count ' + idx.length + ' for ' + n); return null; }
  const i = idx[0];
  if (lines[i + 1] !== '') fail.push('line after anchor not empty for ' + n);
  const l = lines[i + 2];
  if (!/^   [^ ]/.test(l)) fail.push('indent shape for ' + n);
  const nw = l.slice(3);
  if (lines[i + 3] !== '') fail.push('line after New not empty for ' + n);
  const b = Buffer.from(nw, 'utf8');
  const high = [];
  [...nw].forEach((c, k) => { if (c.codePointAt(0) > 0x7e) high.push(k + ' U+' + c.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')); });
  console.log('New ' + n + ': anchor at line ' + (i + 1) + ', New at line ' + (i + 3) + ', bytes ' + b.length + ', sha256 ' + sha(b) + ', code points above U+007E: ' + (high.length ? high.join('; ') : 'none'));
  return nw;
}
const n3 = takeNew(d3, 3), n19 = takeNew(d19, 19);
// step 2
for (const [n, s, ph] of [[3, n3, '{parts}'], [19, n19, '{members}']]) {
  if (s === null) continue;
  const q = s.includes('"'), bs = s.includes('\\');
  const cnt = s.split(ph).length - 1;
  console.log('step 2, New ' + n + ': holds " ' + q + ', holds \\ ' + bs + ', ' + ph + ' count ' + cnt + (n === 3 ? ', ends with {parts} ' + s.endsWith('{parts}') : ''));
  if (q || bs || cnt !== 1 || (n === 3 && !s.endsWith('{parts}'))) fail.push('shape ' + n);
}
// step 3
const at = dec.decode(fs.readFileSync(appr));
const al = at.split('\n');
const sep = al.lastIndexOf('---');
const body = al.slice(sep + 1).filter(l => l.trim() !== '');
console.log('step 3: approval ends with LF ' + at.endsWith('\n') + '; body lines after the last --- : ' + body.length);
for (const l of body) console.log('  body: ' + l + ' | names 14-02 ' + l.includes('ADV-2026-12-14-02') + ', names 14-07 ' + l.includes('ADV-2026-12-14-07'));
// expected figures
const exp = { 3: [169, '7d6514b23c990e920b92f216068538a395fa89b4768f58f5c1d856ba09eaedb5'], 19: [181, 'fdad4682a7bc61420b3f37f3b7bab86e77fa266e6b387f94c980d5268892fdf6'] };
for (const [n, s] of [[3, n3], [19, n19]]) {
  const b = Buffer.from(s, 'utf8');
  console.log('figures, New ' + n + ': size agrees ' + (b.length === exp[n][0]) + ', sha256 agrees ' + (sha(b) === exp[n][1]));
}
// the form's §0.1 fences: the line after "New, verbatim from ADV-2026-12-14-0x item 2:" and a ```` line
const fl = dec.decode(fs.readFileSync(form)).split('\n');
for (const [n, s, id] of [[3, n3, 'ADV-2026-12-14-02'], [19, n19, 'ADV-2026-12-14-07']]) {
  const k = fl.findIndex(l => l === 'New, verbatim from ' + id + ' item 2:');
  const fenced = fl[k + 2];
  console.log('form §0.1 New ' + n + ' at form line ' + (k + 3) + ': fence open ' + (fl[k + 1] === '````text') + ', fence close ' + (fl[k + 3] === '````') + ', equals the draft New byte for byte ' + (fenced === s));
  const whole = fl.filter(l => l === s).length;
  console.log('  New ' + n + ' as a whole line in the form: ' + whole + ' time(s)');
}
// architect draft: whole-line counts (ruling item 2's claim)
const al2 = dec.decode(fs.readFileSync(adraft)).split('\n');
// Olds
const st = dec.decode(fs.readFileSync(src));
const sl = st.split('\n');
for (const name of ['RELINKED_FILE', 'WORKSPACE_TEXT']) {
  const decl = sl.filter(l => l.startsWith('const ' + name + ' = '));
  const formOld = fl.filter(l => l.startsWith('const ' + name + ' = '));
  console.log('Old ' + name + ': declaration lines in reopenNotices.ts ' + decl.length + '; form lines that start the same ' + formOld.length + '; form line equals main line ' + (decl.length === 1 && formOld.length === 1 && decl[0] === formOld[0]) + '; whole-line occurrences of main line in the source ' + sl.filter(l => l === decl[0]).length + '; substring occurrences in source ' + (st.split(decl[0]).length - 1));
  const m = /^const [A-Z_0-9]+ = ("(?:[^"\\]|\\.)*");$/.exec(decl[0]);
  console.log('  step 4 shape match ' + !!m + (m ? ', literal bytes ' + Buffer.byteLength(JSON.parse(m[1]), 'utf8') + ', sha256 ' + sha(Buffer.from(JSON.parse(m[1]), 'utf8')) : ''));
  console.log('  in the architect draft as a whole line (indent stripped) ' + al2.filter(l => l.trim() === decl[0]).length);
  if (name === 'RELINKED_FILE') {
    const lit = JSON.parse(m[1]);
    const d3t = dec.decode(fs.readFileSync(d3));
    const qi = d3t.indexOf('"' + lit + '"');
    console.log('  draft 3 item 3 quotes main literal exactly (inside double quotes): ' + (qi >= 0));
  }
  if (name === 'WORKSPACE_TEXT') {
    const lit = JSON.parse(m[1]);
    console.log('  WORKSPACE_TEXT literal holds U+0027 apostrophe count ' + (lit.split("'").length - 1));
  }
}
for (const [n, s] of [[3, n3], [19, n19]]) console.log('New ' + n + ' as a whole line (indent stripped) in the architect draft: ' + al2.filter(l => l.trim() === s).length + '; exact unindented whole line: ' + al2.filter(l => l === s).length);
// apostrophes in New 3 and Old 3
console.log('New 3 U+0027 count ' + (n3.split("'").length - 1) + ', U+2019 count ' + (n3.split('\u2019').length - 1));
// constant count in the file by the step 4 shape
const consts = sl.filter(l => /^(export )?const [A-Z_0-9]+ = "(?:[^"\\]|\\.)*";$/.test(l)).length;
const constsAll = sl.filter(l => /^(export )?const [A-Z_0-9]+ = /.test(l)).length;
console.log('constants on one line by the shape: ' + consts + ' of ' + constsAll + ' const declarations');
console.log(fail.length ? 'BYTE CHECK FAIL ' + fail.join(', ') : 'STEPS 1 TO 3 OK');
```
Output (r-15), lines 1 to 12 and 21 to 25 (lines 13 to 20 are under check 3):
```text
New 3: anchor at line 17, New at line 19, bytes 169, sha256 7d6514b23c990e920b92f216068538a395fa89b4768f58f5c1d856ba09eaedb5, code points above U+007E: none
New 19: anchor at line 17, New at line 19, bytes 181, sha256 fdad4682a7bc61420b3f37f3b7bab86e77fa266e6b387f94c980d5268892fdf6, code points above U+007E: none
step 2, New 3: holds " false, holds \ false, {parts} count 1, ends with {parts} true
step 2, New 19: holds " false, holds \ false, {members} count 1
step 3: approval ends with LF false; body lines after the last --- : 1
  body: approved ADV-2026-12-14-02, ADV-2026-12-14-07, ADV-2026-12-14-13 and ADV-2026-12-15-09. | names 14-02 true, names 14-07 true
figures, New 3: size agrees true, sha256 agrees true
figures, New 19: size agrees true, sha256 agrees true
form §0.1 New 3 at form line 51: fence open true, fence close true, equals the draft New byte for byte true
  New 3 as a whole line in the form: 1 time(s)
form §0.1 New 19 at form line 62: fence open true, fence close true, equals the draft New byte for byte true
  New 19 as a whole line in the form: 1 time(s)
New 3 as a whole line (indent stripped) in the architect draft: 1; exact unindented whole line: 1
New 19 as a whole line (indent stripped) in the architect draft: 1; exact unindented whole line: 1
New 3 U+0027 count 1, U+2019 count 0
constants on one line by the shape: 27 of 27 const declarations
STEPS 1 TO 3 OK
```
- The figures agree with §4.4's paragraph and with the ruling's item 2.
- §0.1's quoted News equal the drafts byte for byte, 2 of 2.
- The apostrophe in "file's" is U+0027, as §0.1 says.

## Check 5. The clauses of §2.1, against the code at F

**String 3**
- **"The project opened with the file you chose": holds on route N and route R.**
  - In the shell: `handleRelink` passes the picked file through `reopenRetryOptions`, which keeps it as `relink` across a later answer. `relinkOffer` offers the choice in two states: `not_found`, and a refused reopen that is not in flight and whose owner place is `REOPEN_LOCATOR_REFUSAL_NOTICE`. `admitProject` sets `relinked: relink !== null`, and `reopenApply` pushes `relinkedFileNotice` only when `reopened.relinked` is set.
  - The kernel half: in `Projects::open_project`, the `relink` arm takes the path given as `at.to_path_buf()` before `data_at`, and `host.open_under` opens that path.
  - `rowPositionOptions` keeps `reopen`, so a re-link also survives the choice to open by row position.
- **"and it records that file's place when you save it": holds.**
  - The kernel half: `Projects::save` calls `judge(&reference, ds.path(), &folder)`. `ds.path()` is the path that was opened, which is the chosen file.
  - `judge` (resolver.rs) carries `ProjectRelative` when the file is inside the folder, reached without a link and spelled canonically. Otherwise it carries `MachineRecordedOnly`, and `locations.json` is written with `std::path::absolute(ds.path())`.
  - D-1 is the refused save (`SaveFailure::LineageNotKept` returns before any write). It is as declared.
- **"That file differs from what the project recorded when it was saved": holds.**
  - `check = file.dataset.check(&ds)` compares the opened, chosen file with the record. `reopenApply` shows S12 only when `observed` or `admission` is not empty.
  - `DatasetRef::check` (dataset_ref.rs) marks `crs` or `identity` from the opened dataset's admission against the recorded claims, so a difference there is a difference of the chosen file as opened. This is the reading G-AD row 2 took for S10.
- **`{parts}`:** held once, at the end. `partsOf` puts a space before each part.

**String 19**
- **"Saved text in {members} contains invisible characters or characters that change the direction of text": holds.**
  - `hiddenTextMembers` adds a member only when `holdsHiddenText` is true.
  - `HIDDEN` is `/[\u0000-\u001F\u007F-\u009F\u061C\u200E\u200F\u202A-\u202E\u2066-\u2069]/`: Cc and the 12 Bidi_Control characters, with no g flag, so `.test` keeps no state.
- **"The text was not changed": holds in each case (i) to (vi), and in the kernel half.**
  - **(i)** The clause holds, but the form's evidence names a branch no reply reaches (finding D1).
    - `workspace` in kernel/src/project/file.rs refuses a file whose `filter != combine(&clauses)`. A saved filter with no enabled clause is therefore refused, and `handleReopened`'s `else if (reopened.workspace.filter !== null)` arm is never reached.
    - The reachable arm sets `activeFilterRef.current = combineClauses(clauses)`. By the same rule (`combineClauses` in workspace/filterClauses.ts: one clause byte for byte, several in brackets joined by ` AND `), that equals the saved predicate byte for byte.
  - **(ii)** `commitFilterChange` is the only writer of a committed filter change, and `applyFilter` calls it only on an issued outcome. A refused first look leaves the saved filter, marked "project", in place.
  - **(iii)** `handleReopened` copies `text: clause.text`. T-13 asserts the filter and the clauses are written back unchanged at a save.
  - **(iv) to (vi)** `readStyleDocument` copies values as they stand (`matchOf` keeps `when` and `then`). It drops the match when its column is missing, and answers null outside the shell's shape. O-18 and W-STYLE each say that a save replaces the saved style. This is the case of ADV-2026-12-14-07 item 3, and I find the sentence true of it.
  - **The kernel half:**
    - `strict_json::parse` refuses a bad escape and a lone surrogate, and `read` refuses bytes that differ from the writer's spelling.
    - `text()` in file.rs returns the decoded string unchanged. `filter` and `clauses` move the `String` into the workspace, and `opened_of` moves `predicate` and `c.text` into the reply.
    - `style_document` accepts only a style equal to its canonical re-write, and `opened_of` re-writes that same canonical form.
    - The shell's `openProject` in skp/client.ts passes the reply through.
    - So the workspace text arrives byte for byte, or the open is refused.
- **"so what you see may not show everything it contains": holds (hedged by "may").**
  - `FilterPanel` shows `appliedFilter.predicate` raw on the Applied line and on both not-applied lines.
  - The form's evidence sentence is inaccurate (finding D2). It says shownText's list "holds no workspace text", but `reopenApply` passes O-18's column, which comes from the saved style, through `shownText`.
  - Only that shown copy is bounded, so both clauses still hold.
- **`{members}`:** held once, joined by `", "`.

Clauses hold: 6 of 6. Kernel halves: hold. No clause is untrue, so nothing goes to the advisor under invalidator 1.

## Check 6. The doc comments and the header sentence (§2.2)

Script r-41-docolds.js, run as `node r-41-docolds.js r-03-form.md r-10-reopenNotices.ts`, rc=0:
```js
// Check 6 (part): the Olds of §2.2 items 3 to 5 against reopenNotices.ts at F; the News' line shapes.
const fs = require('fs');
const [formPath, srcPath] = process.argv.slice(2);
const fl = fs.readFileSync(formPath, 'utf8').split('\n');
const src = fs.readFileSync(srcPath, 'utf8');
const sl = src.split('\n');
// collect fenced blocks inside §2.2 (between "### 2.2" and "### 2.3")
const a = fl.findIndex(l => l.startsWith('### 2.2 ')), b = fl.findIndex(l => l.startsWith('### 2.3 '));
const blocks = [];
for (let i = a; i < b; i++) {
  if (fl[i].trim() === '````text') {
    const start = i + 1; let j = start;
    while (fl[j].trim() !== '````') j++;
    const ind = fl[i].length - fl[i].trimStart().length;
    blocks.push({ formLine: start + 1, ind, lines: fl.slice(start, j).map(l => l.slice(ind)) });
    i = j;
  }
}
console.log('fenced blocks in §2.2: ' + blocks.length);
blocks.forEach((bl, k) => {
  const text = bl.lines.join('\n');
  const idx = src.indexOf(text);
  let count = 0, p = -1; while ((p = src.indexOf(text, p + 1)) >= 0) count++;
  const firstLine = idx >= 0 ? src.slice(0, idx).split('\n').length : 0;
  console.log('block ' + (k + 1) + ' at form line ' + bl.formLine + ', indent ' + bl.ind + ', ' + bl.lines.length + ' line(s); found in source ' + count + ' time(s)' + (count ? ', at source line ' + firstLine : '') + '; longest line ' + Math.max(...bl.lines.map(l => l.length)) + ' chars');
});
// header: sixth line of text after "/**"
const open = sl.indexOf('/**');
console.log('header opens at line ' + (open + 1) + '; sixth text line is line ' + (open + 7) + ': equals block 5 ' + (sl[open + 6] === blocks[4].lines[0]));
```
Output (r-42), whole:
```text
fenced blocks in §2.2: 6
block 1 at form line 157, indent 3, 6 line(s); found in source 1 time(s), at source line 40; longest line 186 chars
block 2 at form line 166, indent 3, 7 line(s); found in source 0 time(s); longest line 162 chars
block 3 at form line 185, indent 3, 1 line(s); found in source 1 time(s), at source line 123; longest line 166 chars
block 4 at form line 189, indent 3, 1 line(s); found in source 0 time(s); longest line 858 chars
block 5 at form line 197, indent 3, 1 line(s); found in source 1 time(s), at source line 10; longest line 142 chars
block 6 at form line 201, indent 3, 1 line(s); found in source 0 time(s); longest line 167 chars
header opens at line 4; sixth text line is line 10: equals block 5 true
```
The three Olds stand once each, verbatim. The News are not yet in the file, as expected.
- **The New of `RELINKED_FILE`'s doc comment: true.**
  - Its first sentence, "Its first sentence is true for both routes", holds by check 5's string-3 rows.
  - "The open is on the file chosen" holds by the `relink` arm of `Projects::open_project`.
  - "its place is recorded when the project is saved" holds by `judge` and `locations_to_bytes` in `Projects::save`.
  - The last sentence is carried from main, and KNOWN-LIMITATIONS items 71 and 73 back it.
- **The New of W-TEXT's doc comment: true.**
  - "only tests it": `holdsHiddenText` is `HIDDEN.test`.
  - "gives the saved filter and the clauses' texts to the view as they are": true by the clauses arm plus the reader's combine rule (D1 above).
  - "a refused first look commits no filter change": true by `commitFilterChange` and `applyFilter`.
  - "re-normalises no value": true by `readStyleDocument`.
- **The header New: true after the build.** With it, "Every other text" no longer covers W-TEXT, whose doc comment then names its source. Without it, the sentence "the rest from ADV-2026-11-20-05 item 2" would wrongly cover W-TEXT.

No word change is proposed for these.

## Check 7. The span check

Script r-43-span.sh, run as `sh r-43-span.sh`, rc=0:
```sh
#!/bin/sh
# Check 7: §0.4 step 2 at F, the ten fragments, records (state/, governance/, site/) apart.
G="git -C D:/wt/read-main-1218g"
F=66fdad7cbc59f4aac582b7764e14bda57cde5614
for frag in \
  "The file you chose differs from what the project recorded" \
  "The project was opened on the file you chose" \
  "records that file's place when you save it" \
  "The last sentence is true for both" \
  "Saved text holds characters that do not show" \
  "It was applied as saved" \
  "what you see of it may not be all of it" \
  "saved text holds characters that do not show or that change the direction of text" \
  "The project opened with the file you chose" \
  "The text was not changed"
do
  echo "== FRAGMENT: $frag"
  $G grep -n -F -e "$frag" $F > D:/wt-data/s319-formgate-1218/r/r-44-tmp.log 2>&1
  rc=$?
  echo "git grep rc=$rc"
  echo "-- non-record hits:"
  grep -v -E "^$F:(state|governance|site)/" D:/wt-data/s319-formgate-1218/r/r-44-tmp.log | cut -c1-220
  echo "-- record hits (count by file):"
  grep -E "^$F:(state|governance|site)/" D:/wt-data/s319-formgate-1218/r/r-44-tmp.log | awk -F: '{print $2}' | sort | uniq -c
done
```
Output (r-45): these are the fragment and non-record lines, whole. The record counts are in r-45.
```text
== FRAGMENT: The file you chose differs from what the project recorded
git grep rc=0
-- non-record hits:
66fdad7cbc59f4aac582b7764e14bda57cde5614:frontends/shell/src/project/reopenNotices.ts:46:const RELINKED_FILE = "The file you chose differs from what the project recorded when it was saved.{parts} The project was opened o
== FRAGMENT: The project was opened on the file you chose
git grep rc=0
-- non-record hits:
66fdad7cbc59f4aac582b7764e14bda57cde5614:frontends/shell/src/project/reopenNotices.ts:46:const RELINKED_FILE = "The file you chose differs from what the project recorded when it was saved.{parts} The project was opened o
== FRAGMENT: records that file's place when you save it
git grep rc=0
-- non-record hits:
66fdad7cbc59f4aac582b7764e14bda57cde5614:frontends/shell/src/project/reopenNotices.ts:46:const RELINKED_FILE = "The file you chose differs from what the project recorded when it was saved.{parts} The project was opened o
== FRAGMENT: The last sentence is true for both
git grep rc=0
-- non-record hits:
66fdad7cbc59f4aac582b7764e14bda57cde5614:frontends/shell/src/project/reopenNotices.ts:41: * S12, after a re-link. Its words are the advisor's under the human's delegation of 2026-11-13, from ADV-2026-11-22-44 item 2, and
== FRAGMENT: Saved text holds characters that do not show
git grep rc=0
-- non-record hits:
66fdad7cbc59f4aac582b7764e14bda57cde5614:frontends/shell/src/project/reopenNotices.ts:121:const WORKSPACE_TEXT = "Saved text holds characters that do not show, or that change the direction of text, in: {members}. It was 
== FRAGMENT: It was applied as saved
git grep rc=0
-- non-record hits:
66fdad7cbc59f4aac582b7764e14bda57cde5614:frontends/shell/src/project/reopenNotices.ts:121:const WORKSPACE_TEXT = "Saved text holds characters that do not show, or that change the direction of text, in: {members}. It was 
== FRAGMENT: what you see of it may not be all of it
git grep rc=0
-- non-record hits:
66fdad7cbc59f4aac582b7764e14bda57cde5614:frontends/shell/src/project/reopenNotices.ts:121:const WORKSPACE_TEXT = "Saved text holds characters that do not show, or that change the direction of text, in: {members}. It was 
== FRAGMENT: saved text holds characters that do not show or that change the direction of text
git grep rc=0
-- non-record hits:
66fdad7cbc59f4aac582b7764e14bda57cde5614:frontends/shell/src/project/reopenNotices.ts:123:/** W-TEXT: saved text holds characters that do not show or that change the direction of text. `members` are one or more of `filte
== FRAGMENT: The project opened with the file you chose
git grep rc=0
-- non-record hits:
== FRAGMENT: The text was not changed
git grep rc=0
-- non-record hits:
```
- Every non-record hit is in `reopenNotices.ts`, lines 41, 46, 121 and 123, and each is a place §2.2 names. My run at F agrees with the filed step 2.
- **Where the filed check ran:** at main 647f77db, not at F.
  - `git merge-base --is-ancestor 647f77db 66fdad7c` returned rc=0.
  - `git diff --stat 647f77db 66fdad7c` (r-46, rc=0) shows only records, the form and site/ changed between them.
- **Steps 4 to 6 of the filed output:**
  - **Step 4** names 11 branches that change the notices file. All are on release/v0.2's line, and each is reported "0 touch a place of strings 3 or 19". The output gives counts instead of the `git diff -U0` print that §0.4 step 4 asks for, and does not say the match was by content (finding D7, a record finding).
  - **Step 5** answers its question.
  - **Step 6** names the wire part and N2.
    - `git cat-file -t 1e9180f1` gives commit. `git diff --name-only c943ade8 1e9180f1` gives 13 paths, none under frontends/shell and none under kernel/src/project (r-85).
    - N2's 70414feef3ca is the merge base of itself and F, so it is merged (r-86, 0 paths).

## Check 8. Tests and mutations

- **§4.1:** r-38 lists every test name in the four files, and each name the form gives exists there.
  - In reopenNotices.test.ts: "the changed-file notice names each component"; "the slots are filled as given: a file name, a member list"; "replaces hidden characters, then cuts past 1,024 units on a code-point boundary with the kernel's mark"; "a_reopen_refused_after_the_choice_names_the_choice".
  - In openProject.test.ts: "T-9: O-18's place names the column, bounded; S19's basis is bounded".
  - In App.reopen.test.tsx: "T-13: workspace text with a control or format character applies whole and the owner names the member".
  - In App.reopenNotApplied.test.tsx: T-R1 to T-R6.
  - That is 12 of 12: 6 backticked full names and 6 by their T-R id.
- **§4.3 mutations:**
  - **M-S3** makes `relinkedFileNotice` equal `changedFileNotice`.
    - The loop's assertions hold for both texts, so the test fails first at line 57's assertion, with the message "the re-linked notice is not the first one".
    - The other three tests in the file do not call `relinkedFileNotice`, so they stay green.
  - **M-S19** makes the join `" and "`.
    - The test fails at `expect(workspaceTextNotice(["filter", "style"])).toContain("filter, style")` (r-18 test file, the second test).
    - T-9 (one member) and T-13 compare with the builder, so they stay green.
  - **M-BC3 and M-BC19:** the full stops after "save it" and after "direction of text" exist in each New, so each control changes only its own declaration line. Step 4 fails for that constant alone, and step 5 still allows the line.
  - With New 3, T-6 splits the notice into four sentences, and its assertions hold.
- **§4.4:** the byte check can be built and run as written.
  - All 27 constants match the one-line shape of G-AD Amendment 4 step 1 (r-15).
  - Step 5 can be built: compare each removed and added line by content against the Olds and News of §2.2.
  - Two gaps of wording:
    - it must read the working tree for the controls to bite (finding D6);
    - "the approval file's body line" is the last line after `---`, with no final LF.

## Check 9. The ceiling (§7)

The change is one file. By §2.2:
- the header line, 1 out and 1 in;
- `RELINKED_FILE`, 1 and 1;
- its doc comment, 4 out and 5 in (3 and 4 if git keeps the unchanged last line as context);
- `WORKSPACE_TEXT`, 1 and 1;
- W-TEXT's doc, 1 and 1.

That is 15 to 17 lines, under 40. It fits.

## Check 10. Block-on-sight (§8) and §5

- §8 items 2 to 12 can each be tested by the diff, the byte check or a reading.
- §8 item 1, "the span check has run at its commit", is not met as written: the check ran at 647f77db (finding D3).
- §5:
  - The predictions and falsifications can be tested.
  - Invalidators 1, 2, 3 and 5 can be recorded.
  - Invalidator 4, read with §9, sends every (d) answer to the advisor, because (d)'s answer is "reaches none", not "changes nothing" (finding D5).
  - D-2 and D-3 are now answered by the form gates. The closing amendment should name the two gate reports.

## Check 11. The three rules (§10)

- §10 names each of lines 20 to 22 of the filed message, by its own short labels. The labels are not marked as quotations.
- It says each rule is untouched, and that the piece keeps them by changing no operation, button, control, handler or view code.
- As planned, the piece changes two literals and three comment spans in one file, and touches none of the three.

## Check 12. Posture

Posture (a) changes nothing: two shown literals and three comment spans in a TypeScript file. No capability grant, socket, predicate admission or telemetry, and no docs/09 heading is reached.
Posture (b) changes nothing: no data-plane code, origin or ticket path is touched (ADR-019, which is Proposed; ADR-020, which is Accepted).
Posture (c) changes nothing: no Tauri command and no file under frontends/shell/src-tauri/capabilities/ changes.
Posture (d) reaches none: no Rust file changes. The one cargo integration test under src-tauri (tests/sole_caller_scan.rs) reads only src-tauri/src `.rs` files. The literals reach the built page, which a packaged app embeds from ../dist (`frontendDist`).

## Findings

**Correctness:** none.

**Evidence:** none. The figures, Olds, News, test names and span step 2 are recomputed above.

**Architecture:** none.

**Documentation (must-fix before any code, as §11 amendments; none blocks):**
- **D1.** §2.1 case (i) names `handleReopened`'s no-clause filter arm, which no reply reaches (the reader's combine rule, `workspace` in kernel/src/project/file.rs). The clause holds by the clauses arm.
- **D2.** §2.1, the row of string 19's third clause: the sentence "`shownText` … holds no workspace text" is not true. O-18's column comes from the saved style and goes through `shownText` in `reopenApply`.
- **D3.** §0.4's lead says "Before the form is committed". The Header's Order step 3, §0.4 step 2 and §8 item 1 say the span check runs "at the form's commit". The filed check ran at 647f77db, which matches ADV-2026-12-06-40 item 3 and ADV-2026-12-18-02.
- **D4.** The open-point answers stand in one section after §10, not where the body says "open point". This departs from the letter of ADV-2026-12-18-02 item 1, and the advisor must hear it. The text below is offered for the advisor's acceptance.
- **D5.** Posture (d) against invalidator 4 and §9, as in check 10.
- **D6.** The byte check must read `reopenNotices.ts` from the working tree for M-BC3 and M-BC19 to bite. Its script must not be committed (§8 item 2).
- **D7 (record, not the form):** the filed span check's step 4 gives counts, not the `git diff -U0` that §0.4 step 4 asks for. The custodian either appends the diffs or records the departure. No form amendment is proposed for it.

**Proposed amendments for §11** (my words; no word of the human's is changed):
````text
## Amendment 1 — 2026-12-18 — class 3, words only, before any code: §2.1's evidence in two places, on the reviewer's form gate (D1, D2); no clause, comment or step changes

*Made after the reviewer's form gate at 66fdad7c was seen. It touches the evidence of §2.1 case (i) and of the row of string 19's third clause, and invalidates nothing.*

1. §2.1, case (i): the arm named there, `handleReopened`'s arm for a saved filter with no clause, is reached by no `opened` reply. The kernel's reader refuses a project file whose filter is not what its enabled clauses combine to (`workspace` and `combine` in `kernel/src/project/file.rs`). The reachable arm sets `activeFilterRef` to `combineClauses(clauses)` (`workspace/filterClauses.ts`), which by the same rule equals the saved predicate byte for byte. The clause holds on that arm.
2. §2.1, the row of string 19's third clause: one text of Amendment 54 item 5 (j)'s list is workspace text, O-18's column. `reopenApply` takes it from the saved style (`readStyleDocument`'s `colourByNotRestored`) and shows it through `shownText`. Only that shown copy is bounded; the saved text and the state are not changed. Both clauses hold.

## Amendment 2 — 2026-12-18 — class 3, words only, before any code: where the span check ran, posture (d), and how the byte check reads the file (D3, D5, D6)

1. The span check filed at `state/consults/2026-12-18-strings-3-and-19-on-main-span-check-before-the-form.md` ran at main 647f77db1b1e5fb6a16495e970147e3ba7cd925b, before the form's commit 66fdad7cbc59f4aac582b7764e14bda57cde5614, as ADV-2026-12-06-40 item 3 has it. Only records changed between the two commits. The Header's Order step 3, §0.4 step 2, §8 item 1 and §9's Span check bullet are read as that run. The reviewer's form gate repeated §0.4 step 2 at 66fdad7c and found the same places.
2. For posture (d), "reaches none" stands where §9 and §5 invalidator 4 say "changes nothing". "Reaches", with the binary named, or "cannot say", goes to the advisor.
3. §4.4 steps 4 and 5 read `frontends/shell/src/project/reopenNotices.ts` from the build checkout's working tree, so that M-BC3 and M-BC19, applied and reverted there (§4.3), are what the check reads. At a clean build head the two are the same bytes. The script's file stays outside the repository and is not committed.

## Amendment 3 — 2026-12-18 — class 3, words only, before any code, if the advisor accepts the placement (D4)

Each "open point N" in the body above is answered by item N of the section "Open points, as ruled by ADV-2026-12-18-02", for N from 1 to 6.
````

## Files read (at F unless stated otherwise)

- The form, whole.
- The draft, whole.
- ADV-2026-12-18-02, whole.
- The span check, whole.
- The approval of 2026-12-15, whole, and both approved drafts (14-02 and 14-07), whole.
- ADV-2026-12-15-10, ADV-2026-12-17-53, ADV-2026-12-06-40 and ADV-2026-12-17-39, each whole.
- The design message of 2026-12-17, whole (lines 20 to 22 as checked).
- G-AD's form: §0.1's Old for 19, §0.2, and Amendments 1 to 5.
- `reopenNotices.ts`, `reopenNotices.test.ts`, `openProject.ts`, `shownText.ts` and `FilterPanel.tsx`, whole.
- `openProject.test.ts`: lines 145 to 179 and the test names.
- `App.reopen.test.tsx`: lines 386 to 465 and the test names.
- `App.reopenNotApplied.test.tsx`: the test names.
- `App.tsx`: lines 326 to 385, 1110 to 1149 and 1270 to 1319, plus grep lines.
- `AdmissionPanel.tsx`: `relinkOffer`, `reopenRetryOptions`, `rowPositionOptions` and `handleRelink`, plus grep lines.
- `style/document.ts`: lines 95 to 249.
- `workspace/filterClauses.ts`: lines 25 to 60.
- `skp/client.ts`: lines 160 to 195.
- `e2e/reopen.mjs`: lines 395 to 410, plus grep lines.
- `e2e/README.md`, `MANUAL-WALKTHROUGH.md` (row AI8) and KNOWN-LIMITATIONS: grep lines.
- KNOWN-LIMITATIONS items 71 to 74, whole.
- `kernel/src/project/mod.rs`: lines 265 to 430, 690 to 904 and 1010 to 1099.
- `kernel/src/project/file.rs`: lines 1 to 120, 220 to 309 and 380 to 469.
- `kernel/src/project/strict_json.rs`: lines 1 to 60, plus grep lines.
- `kernel/src/project/resolver.rs`: lines 1 to 130.
- `kernel/src/dataset_ref.rs`: lines 300 to 345.
- `frontends/shell/src-tauri`: the file list, grep lines, and `tests/sole_caller_scan.rs` lines 15 to 54.
- docs/09: its headings.
- ADR-019 and ADR-020: Status and Context.
- Commit 1e9180f1: its path list against c943ade8.

REPORT PATH: state/consults/gates/2026-12-18-strings-3-and-19-on-main-form-gate-reviewer.md

No call was refused.
