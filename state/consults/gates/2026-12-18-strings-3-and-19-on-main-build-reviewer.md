VERDICT: PASS WITH NOTES — strings 3 and 19 at c4c2b9e1; own byte check OK; worker's check agrees; mutations 4 of 4 as predicted; ceiling fits (15 lines); clauses hold 6 of 6; the case of 2026-12-06 holds; comments true; places that stay out; checks all exit 0; rules untouched, kept; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) reaches none
Reviewed: cut/strings-3-and-19-on-main @ c4c2b9e132054d80cc94ca0b1eecb037833f645b (BASE 66fdad7cbc59f4aac582b7764e14bda57cde5614; records read at main 93712a3d3999e4fc105d06a4ddc0f75dece87dc8, called ZS below).

Nothing blocks. No finding is Correctness, Architecture or Documentation. The three notes are Evidence, and none blocks: each concerns how the worker's script or logs check something, and my own check covers it.

## Setup and the gate range

My folder is D:/wt-data/s319main-gate-1218/r.
- `mkdir -p` on that folder: exit 0.
- `git merge-base 66fdad7c… c4c2b9e1…`: exit 0, log r-01.
```
66fdad7cbc59f4aac582b7764e14bda57cde5614
```
- Gate range diff (r-02), `--numstat` (r-03), `show --stat` (r-04) and `log --format='%H %P' BASE..HEAD` (r-05): each exit 0. The range holds one commit, and its parent is BASE.
```
8	7	frontends/shell/src/project/reopenNotices.ts
```
```
c4c2b9e132054d80cc94ca0b1eecb037833f645b 66fdad7cbc59f4aac582b7764e14bda57cde5614
```
- `git status --porcelain` in the checkout: exit 0, empty (r-12).
- The worker's form copy against the form at ZS: `cmp w-00-form.md r-06-form.md` exit 0, so they are identical.

## Check 1. My own byte check (§4.4, as Amendment 3 item 3 amends it)

**Inputs, all exit 0:**
- The base file: `git show BASE:frontends/shell/src/project/reopenNotices.ts` into r-13.
- The two approved drafts and the approval at ZS (r-08-src5, r-08-src6, r-08-src1). Each is byte-identical to the checkout's copy (`cmp`, exit 0 for each of the three).

**The script.** r-14-bytecheck.mjs, written by a quoted here-document. It reads files only and does the following:
- Step 1: decodes strictly as UTF-8, checks for CR bytes, finds the heading once, checks the empty line, three spaces and a non-space, then the empty line after, and prints the size, sha256 and code points above U+007E.
- The advisor's values are read from the form's §4.4 line, not typed into the script.
- Step 2: no `"` or `\`, the placeholder once, and New 3 ending with `{parts}`.
- Step 3: the approval's one body line after `---` names both ids.
- Step 4: it reads the working-tree file and finds each `const NAME = "…";` on one line. It parses the literal as JSON and compares bytes.
- Step 5: an LCS line diff against BASE.
  - Each changed line must lie in RELINKED_FILE's declaration or its doc-comment block, WORKSPACE_TEXT's declaration, W-TEXT's doc line or the header line.
  - All 25 other constants must equal the base's.
  - Extra check: each of the form's three §2.2 "New" blocks must stand verbatim at the head.
- Step 6: the verdict line.

**Run on the head's file:** `node r-14-bytecheck.mjs <draft3> <draft19> <approval> <form> D:/wt/s319main/frontends/shell/src/project/reopenNotices.ts <base>`: exit 0, log r-15.
```
New 3: heading at draft line 17; 169 bytes sha256 7d6514b23c990e920b92f216068538a395fa89b4768f58f5c1d856ba09eaedb5; code points above U+007E: []
New 19: heading at draft line 17; 181 bytes sha256 fdad4682a7bc61420b3f37f3b7bab86e77fa266e6b387f94c980d5268892fdf6; code points above U+007E: []
form 4.4 advisor values: New 3 169 bytes 7d6514b23c990e920b92f216068538a395fa89b4768f58f5c1d856ba09eaedb5; New 19 181 bytes fdad4682a7bc61420b3f37f3b7bab86e77fa266e6b387f94c980d5268892fdf6
New 3 vs advisor: same size and sha256
New 19 vs advisor: same size and sha256
New 3: no quote true, no backslash true, {parts} count 1
New 19: no quote true, no backslash true, {members} count 1
New 3 ends with {parts}: true
approval body lines: 1
approval body line names both: true
head RELINKED_FILE: literal 169 bytes sha256 7d6514b23c990e920b92f216068538a395fa89b4768f58f5c1d856ba09eaedb5; equals New byte for byte: true
head WORKSPACE_TEXT: literal 181 bytes sha256 fdad4682a7bc61420b3f37f3b7bab86e77fa266e6b387f94c980d5268892fdf6; equals New byte for byte: true
step 5: 8 lines added, 7 removed against the base
step 5: other constants compared with the base: 25
form 2.2 New blocks: 3
form 2.2 New block 1 (7 lines): found at head line 40
form 2.2 New block 2 (1 lines): found at head line 124
form 2.2 New block 3 (1 lines): found at head line 10
head file: 137 lines, 12983 bytes, sha256 75eca02bce507249e304d24747a88d73f386f861bd9c656e8ea937421cbd43ed
base file: 136 lines, 12190 bytes, sha256 d69fd56f827bd1bfc42369bd1e8c30efee23c34658a667683642ed442f7d876b
BYTE CHECK OK
```

**A control that mutates nothing.** I ran the same script with the base file as the head: exit 1, log r-16. It shows the check is not vacuous.
```
FAIL RELINKED_FILE: literal differs from its New
FAIL WORKSPACE_TEXT: literal differs from its New
FAIL form 2.2 New block 1 not found at head
FAIL form 2.2 New block 2 not found at head
FAIL form 2.2 New block 3 not found at head
BYTE CHECK FAIL: 5 failure(s)
```

**The committed blob equals the working tree.** `git show c4c2b9e1:…reopenNotices.ts` into r-17 was exit 0. `sha256sum` gives the same value for both:
```
75eca02bce507249e304d24747a88d73f386f861bd9c656e8ea937421cbd43ed *D:/wt-data/s319main-gate-1218/r/r-17-head-blob.ts
75eca02bce507249e304d24747a88d73f386f861bd9c656e8ea937421cbd43ed *D:/wt/s319main/frontends/shell/src/project/reopenNotices.ts
```

## Check 2. The worker's byte check against mine

I read w-03, w-08 and w-17-bytecheck.log whole, and w-03-bytecheck.mjs with w-lib.mjs.
- The three logs are byte-identical: `cmp` w-03 against w-08 exit 0, and w-03 against w-17 exit 0.
- Each ends with these lines:
```
step 5: 8 lines added, 7 removed against the base
BYTE CHECK OK
rc=0
```

**The worker's script, step by step against §4.4:**
- **Step 1, done.** `newFromDraft` decodes strictly, checks CR bytes, checks the heading once, the empty line, three spaces then a non-space, and the empty line after. It prints the size, sha256 and code points.
- **The advisor's values** are typed as constants in the script rather than read from the form. They equal the form's values. A script constant is not a record, so this is acceptable.
- **Step 2, done.**
- **Step 3, done, but weaker than written** (note N1). It accepts any line of the approval file that names both ids. The approval's title line already names both, so this step could not fail on a body line that lacked them. My step 3 reads the body line alone and passes.
- **Step 4, done.** It reads the working tree, as Amendment 3 item 3 requires. It matches `const NAME = ` at the start of a line, which is right for these two non-exported constants.
- **Step 5, done.** It runs `git diff -U0 BASE` and checks each line by content against the form's §0.1 and §2.2 Olds and News. It compares every other constant and the constant count.
  - It skips any diff line beginning with `---` or `+++` (note N2). No line of this file does, and my independent LCS diff gives the same 8 and 7.
- **Step 6, done.**

**Outputs:** the worker's sizes, hashes, literal equality and 8/7 counts all agree with mine.

## Check 3. The mutations' record (§4.3)

I read w-11-mut.mjs, w-12 to w-15, and the two vitest-out logs. I ran no mutation.

**How the script works.** It edits one line found by content, exactly once. It runs the named tests, or the byte check for the two controls. It then restores the file with `git checkout --` and prints the sha256 before and after.

**M-S3.** The edit is the one the form names (w-12):
```
  return RELINKED_FILE.replace("{parts}", () => partsOf(check));
  return CHANGED_FILE.replace("{parts}", () => partsOf(check));
EXIT CODE 1
RESTORED sha256 75eca02bce507249e304d24747a88d73f386f861bd9c656e8ea937421cbd43ed (equals the first)
```
The named test failed at the named assertion. The other three tests of the file stayed green (w-M-S3-vitest-out):
```
     × the changed-file notice names each component 13ms
      Tests  1 failed | 3 passed (4)
AssertionError: the re-linked notice is not the first one: expected 'The project opened with the current d…' not to be 'The project opened with the current d…' // Object.is equality
```

**M-S19.** The edit is the one the form names (w-13):
```
  return WORKSPACE_TEXT.replace("{members}", () => members.join(", "));
  return WORKSPACE_TEXT.replace("{members}", () => members.join(" and "));
EXIT CODE 1
RESTORED sha256 75eca02bce507249e304d24747a88d73f386f861bd9c656e8ea937421cbd43ed (equals the first)
```
The named test failed. openProject.test.ts and App.reopen.test.tsx stayed green, and so did the other three tests of the file (w-M-S19-vitest-out):
```
     × the slots are filled as given: a file name, a member list 11ms
 Test Files  1 failed | 2 passed (3)
      Tests  1 failed | 28 passed (29)
AssertionError: expected 'Saved text in filter and style contai…' to contain 'filter, style'
```

**M-BC3.** The full stop after "save it" was removed. Every failure names RELINKED_FILE and no other constant (w-14):
```
FAIL RELINKED_FILE: literal differs from its New
WORKSPACE_TEXT: literal equals its New byte for byte
FAIL step 5: added line not allowed: constant RELINKED_FILE: const RELINKED_FILE = "The project opened with the file you chose, an
BYTE CHECK FAIL: 2 failure(s)
EXIT CODE 1
RESTORED sha256 75eca02bce507249e304d24747a88d73f386f861bd9c656e8ea937421cbd43ed (equals the first)
```

**M-BC19.** The full stop after "direction of text" was removed. Every failure names WORKSPACE_TEXT and no other constant (w-15):
```
RELINKED_FILE: literal equals its New byte for byte
FAIL WORKSPACE_TEXT: literal differs from its New
FAIL step 5: added line not allowed: constant WORKSPACE_TEXT: const WORKSPACE_TEXT = "Saved text in {members} contains invisible ch
BYTE CHECK FAIL: 2 failure(s)
EXIT CODE 1
RESTORED sha256 75eca02bce507249e304d24747a88d73f386f861bd9c656e8ea937421cbd43ed (equals the first)
```

**Which commit they ran at.** The worker's report names C, c4c2b9e1, as the commit for all four. The logs themselves do not print HEAD (note N3). Two facts tie them to C:
- The sha256 recorded before each run equals the blob of C, which I recomputed in check 1.
- Every mutation log and run started at 03:29 or later, after the commit's time of 03:28:39.

Each restore matches the first sha256. Whether the PR body records the mutations I cannot say, because I ran no `gh`.

## Check 4. The ceiling (§7)

From r-03, 8 insertions and 7 deletions make **15 changed lines in one file**, against a ceiling of 40. It fits. The only path is frontends/shell/src/project/reopenNotices.ts.

## Check 5. The clauses (§2.1 with Amendments 1 to 3), against the code that lands

The support files are unchanged between BASE and main ZS:
- `git diff --name-only BASE ZS` over §0.4 step 5's files, filterClauses.ts and the §4.1 tests: exit 0, empty (r-32).
- The same between BASE and ZS over all code (r-34, exit 0): no file under kernel/src/project, and no shell file. Main's changes are under engine/attributes, kernel skp and protocol/skp only.

**String 3, "The project opened with the file you chose": holds on routes N and R.**
- `reopenApply` (openProject.ts) gives `relinkedFileNotice` only when `reopened.relinked` is set.
- `admitProject` sets `relinked: relink !== null` on an `opened` reply.
- `handleRelink` (AdmissionPanel.tsx) sends the picked file as `relink`. It does so from `relinkOffer`'s `not_found` state and from a refused reopen whose owner place is `REOPEN_LOCATOR_REFUSAL_NOTICE`.
- `reopenRetryOptions` keeps `relink` across a later answer.
- The kernel half is Amendment 1 item 2: `open_project` opens a relink before `data_at`. The kernel is unchanged since BASE.

**String 3, "and it records that file's place when you save it": holds.**
- The support is Amendment 1 item 2: `Projects::save` judges the place from the path the data was opened from.
- D-1 (a refused save, `SaveFailure::LineageNotKept`, item 71) stays declared and is carried in the doc comment.

**String 3, "That file differs from what the project recorded when it was saved": holds.**
- `reopenApply` pushes S12 only when `check.observed` or `check.admission` is not empty.

**String 3, `{parts}`: holds.**
- It stands once and at the end (check 1).
- `partsOf` is unchanged (check 1, step 5).
- T-6 stays green (w-09 and w-16).

**String 19, "Saved text in {members} contains invisible characters or characters that change the direction of text": holds.**
- `hiddenTextMembers` adds `filter`, `filter clauses` or `style` only when `holdsHiddenText` finds a match.
- `HIDDEN` in shownText.ts is Cc plus the Bidi_Control set.
- `reopenApply` shows W-TEXT only when `hidden.length > 0`.

**String 19, "The text was not changed": holds in each case.**
- (i) Clauses arm:
  - `handleReopened` maps `clause.text` as it is.
  - `activeFilterRef` is `combineClauses(clauses)`. combineClauses (workspace/filterClauses.ts) only wraps the enabled texts in parentheses and joins them with " AND ", with no trimming or normalising. By Amendment 2 item 1, that equals the saved predicate.
  - The no-clause arm assigns `reopened.workspace.filter` as it is.
- (ii) A refused first look: the reopen's first look goes through `issueViewportQuery(null, null, activeFilterRef.current)` in App.tsx's `[admitted]` effect. Only `commitFilterChange` commits a filter change, so the first look commits none.
- (iii) Clauses: copied as they are (as in (i)).
- (iv) to (vi) Style:
  - `readStyleDocument` and its helpers `literalOf` and `matchOf` copy values as they stand.
  - (v) leaves the match out of the state and names the column.
  - (vi) answers null, and the default is shown.
  - Nothing writes the saved text at the open.
- The kernel half is Amendment 1 item 2, unchanged since BASE.

**String 19, "so what you see may not show everything it contains": holds, hedged by "may".**
- The filter and the clauses are shown as they are.
- The only workspace text bounded by `shownText` is O-18's column, and only in the shown copy (Amendment 2 item 2).

**String 19, `{members}`: holds.** It stands once and is joined with ", " (`workspaceTextNotice`).

**The case of 2026-12-06 (ADV-2026-12-14-07 item 3): holds.** In both (v), the Colour by not applied, and (vi), the style not applied, the app changes no saved text. The style is left out or the default is shown, and O-18 and W-STYLE say that a save replaces the saved style.

**Clauses found untrue: none.** Nothing goes to the advisor.

## Check 6. The comments (§2.2)

**Header line** ("S12's words are named in its own doc comment, and W-TEXT's in its own."): true. Both doc comments now name their source, and "Every other text" no longer covers W-TEXT.

**RELINKED_FILE's doc comment:** each clause is true.
- "those of ADV-2026-12-14-02 item 2, which the human approved": the approval file's body names ADV-2026-12-14-02.
- "copied by script from that filed draft": w-02-change.mjs builds the declaration from `newFromDraft(D3, 3)`.
- "which the form … `strings-3-and-19-on-main` names": the form's Authority.
- "Its first sentence is true for both routes": check 5.
- `relinkOffer` in `admission/AdmissionPanel.tsx`: exists, with both arms.
- The last two sentences are carried from main and are supported by Amendment 1 item 2 and item 71.

**W-TEXT's doc comment:** each clause is true.
- "`members` are one or more of …": `hiddenTextMembers`.
- "Its words are those of ADV-2026-12-14-07 item 2, which the human approved; … copied by script": the approval and w-02-change.mjs.
- "`hiddenTextMembers` … only tests it": it calls `holdsHiddenText`, which is `HIDDEN.test`, a regex with no g flag.
- "`handleReopened` … gives the saved filter and the clauses' texts to the view as they are and a refused first look commits no filter change": check 5 (i) and (ii).
- "`readStyleDocument` … re-normalises no value … whole, without its Colour by (O-18) or not at all (W-STYLE)": check 5 (iv) to (vi), and its own doc comment.

**Builders, `partsOf` and the doc above `relinkedFileNotice`:** unchanged (check 1, step 5).

## Check 7. The places that stay (§2.3)

- The three files exist at the head (r-26, exit 0): KNOWN-LIMITATIONS.md, frontends/shell/MANUAL-WALKTHROUGH.md and frontends/shell/e2e/README.md.
- Pattern file r-24 holds the two whole Olds, the two whole News and six fragments.
- `git grep -n -F -f r-24 HEAD -- <the three files>`: exit 1, no match (r-25, 0 lines).
- Positive control, the same pattern file over frontends/shell/src: exit 0. It hits only the two new declarations in reopenNotices.ts (r-27).
- The same over the whole tree outside state/, governance/ and site/: exit 0, with the same two hits only (r-28).
- None of the three files is in the diff. They are **out**.

## Check 8. The checks the form names (§9)

**w-09-vitest.log, run before the commit on the same bytes (the file's sha256 equals C's blob):**
```
 Test Files  4 passed (4)
      Tests  35 passed (35)
rc=0
```

**w-16-verify.log (the shell's `npm run verify`, at C):**
```
 Test Files  142 passed (142)
      Tests  1776 passed | 1 expected fail (1777)
rc=0
```

**w-18-cites.log:**
```
verify:cites PASS — every rooted (in-tree) path:line reference across 5774 file(s) resolves. (308 loose reference(s) advised above.)
rc=0
```

**w-19-quotes.log:**
```
verify:quotes PASS — 425 checked, 393 verified, 30 baselined, 2 advisory, 0 baseline entry errors, 0 hash-reference errors (2 hash-baselined), 0 hash-baseline entry errors, 988 ruling cites resolved, 0 ruling-cite errors.
rc=0
```

**Build and holds:** w-07-build.log ends `rc=0`. m-04 to m-10 each end with MACHINE_RELEASED. The first build hold (w-06 `rc=97`, m-03) is the stop that ADV-2026-12-18-08 item 1 resumed.

## Check 9. The three rules (§10; the design message's lines 20 to 22, read at ZS, r-30)

```
- An operation says which records it will use, and how many when that is known, beside its button.
- Scrolling never changes a control that is not open.
- Opening a tool never moves the map.
```
The diff changes two string literals, two doc comments and one header comment line, and nothing else (check 1, step 5). No operation, button, control, scroll handling, tool or view code changes, so each of the three rules is untouched and kept.

## Check 10. Posture

Posture (a) changes nothing: docs/09 covers network grants, capability grants, logging, sockets and credentials, and the diff touches none of them; it only changes two shown strings and comments.
Posture (b) changes nothing: no data-plane, origin or admission-ticket code changes (ADR-019, ADR-020); the only path is reopenNotices.ts.
Posture (c) changes nothing: no Tauri command and no file under capabilities/ is in the diff (r-03, one path).
Posture (d) reaches none: no Rust file changes, so no cargo integration-test binary is reached; the two literals reach only the shell's page, which the app bundles.

## Findings

No finding is Correctness, Architecture or Documentation.

**N1 (Evidence, does not block; covered by my own check).** In w-lib.mjs and w-03-bytecheck.mjs, §4.4 step 3 accepts any line of the approval file that names both ids. The approval's title line names both, so this step would pass even if the body line lacked an id. My r-14 step 3 reads the one body line after `---` and passes. No correction is owed, because the script is not committed.

**N2 (Evidence, does not block; covered by my own check).** In w-03-bytecheck.mjs step 5, the diff parser skips any line beginning with `---` or `+++`. A removed source line beginning with `--`, or an added one beginning with `++`, would go unchecked. reopenNotices.ts has no such line, and my LCS diff agrees: 8 added, 7 removed, all in the allowed places.

**N3 (Evidence, does not block).** The mutation logs (w-12 to w-15) do not print the commit id. They are tied to C by the file sha256, which equals C's blob, and by times after the commit; the worker's report names C. Whether the PR body names the mutations and C, which §4.3 asks for: I cannot say, because I ran no `gh`.

**Process observation, not a finding on the piece.** The worker's report says that while verify-quotes ran it sent "small background `echo` calls to receive notices" (paraphrase). That may sit against ADV-2026-12-04-29 item 5, which allows one way to wait. I leave it to the custodian and the advisor.

**Proposed corrections:** none to the comments, the test text or the form. No byte of the human's approved text differs.

## Files read

- At ZS, whole:
  - governance/forms/frontends/STRINGS-3-AND-19-ON-MAIN-PREREGISTRATION.md, with Amendments 1 to 4 and the custodian's line.
  - The approval of 2026-12-15 (state/directives/2026-12-15-the-humans-message-adv-2026-12-14-02-14-07-14-13-and-15-09-approved.md).
  - The two approved drafts (state/consults/2026-12-14-advisor-draft-adv-2026-12-14-02-… and …-adv-2026-12-14-07-…).
  - ADV-2026-12-18-02, ADV-2026-12-18-04 and ADV-2026-12-18-08.
  - The worker's report and interim report.
- At ZS, in part: the reviewer's and architect's form gates (verdict lines and the reviewer's findings list); state/directives' listing; lines 20 to 22 of the design message of 2026-12-17.
- Worker folder D:/wt-data/s319main-1218/w, whole: w-lib.mjs, w-02-change.mjs/.log, w-03-bytecheck.mjs/.log, w-08 and w-17-bytecheck.log, w-09-vitest.log, w-11-mut.mjs, w-12 to w-15, w-M-S3 and w-M-S19-vitest-out.log, w-06-build.log, and m-04 to m-10-hold.txt.
- Worker folder, in part: w-07-build.log (tail); w-16-verify.log (tail and grep); w-18-cites.log and w-19-quotes.log (grep). w-00-form.md was compared by cmp only.
- In the checkout at c4c2b9e1:
  - Whole: frontends/shell/src/project/reopenNotices.ts; frontends/shell/src/project/shownText.ts; docs/09_Security_and_Privacy.md.
  - reopenNotices.test.ts: header and its first two describe blocks.
  - openProject.ts: `Reopened`, `admitProject`, `reopenRefusalPlace`, `lineagePlaces`, `stringsOf`, `hiddenTextMembers` and `reopenApply`.
  - App.tsx: `commitFilterChange`, the end of `handleAdmitted`, `handleReopened`, and the first-look part of the `[admitted]` effect.
  - AdmissionPanel.tsx: `relinkOffer`, `reopenRetryOptions` (by grep) and `handleRelink`.
  - style/document.ts: `literalOf`, `matchOf` and `readStyleDocument`.
  - workspace/filterClauses.ts: `combineClauses`.
  - ADR-019: Status and Context. ADR-020: Status and Context.
  - KNOWN-LIMITATIONS.md and e2e/README.md: grep lines only.
- Git: the diff, numstat, stat and log of the range; the merge base; BASE's reopenNotices.ts; C's blob; name-only diffs from BASE to ZS; sign-off trailers of 8 recent commits on main (`git log`), to judge the sign-off convention.

REPORT PATH: state/consults/gates/2026-12-18-strings-3-and-19-on-main-build-reviewer.md

No call was refused.
