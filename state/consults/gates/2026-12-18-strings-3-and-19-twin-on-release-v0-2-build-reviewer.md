VERDICT: FAIL — cut/strings-3-and-19-twin-on-release-v0-2 @ 5ce33eaf56ef5c3fe9c4d5dcd9d062ad21075730 — strings 3 and 19 twin at 5ce33eaf; own byte check FAIL; worker's check agrees; the new pre-check checks less than the form asks no; mutations 4 of 4 as predicted; ceiling fits (15 lines); clauses hold 6 of 6; case (ii) read; comments true; places that stay out; checks all exit 0; rules untouched, kept; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) reaches none

The FAIL comes from one Evidence finding (E1), and the fault is in my own instrument, not in the tree. My byte check printed `BYTE CHECK FAIL` for one comparison only: Amendment 1's string 19 figure. My pattern for the ruling's figure line did not allow the full stop that ends that line. Every other step held. A read command shows that the ruling's line carries exactly the figures my script computed. Under the brief's rule I did not edit the check, and I hand it back with its output. I found no Correctness finding: the code, the bytes and the clauses all hold. Re-running a corrected byte check (one named change, see E1) is the only thing between this gate and a pass.

Gate range: BASE...H, where BASE = 270ab47fa7e4cfcdcb601b8c129267860263a945 and H = 5ce33eaf56ef5c3fe9c4d5dcd9d062ad21075730. Records were read at ZS = e462bb0e9f8fa67a82e915132a006c4d75c1b648. My folder is D:/wt-data/s319twin-gate-1218/r (r-01 to r-30).

Preliminary commands. Each was a git read, exit 0.
- `git -C D:/wt/s319twin rev-parse HEAD` printed 5ce33eaf56ef5c3fe9c4d5dcd9d062ad21075730.
- `git -C D:/wt/s319twin merge-base origin/release/v0.2 5ce33eaf…` printed 270ab47fa7e4cfcdcb601b8c129267860263a945, which is BASE as stated.
- `git log --format='%H %P' BASE..H` printed one commit; its only parent is BASE, so there is no merge and no commit taken from main:
```
5ce33eaf56ef5c3fe9c4d5dcd9d062ad21075730 270ab47fa7e4cfcdcb601b8c129267860263a945
```
- `git diff --numstat BASE...H`:
```
11	4	frontends/shell/src/project/reopenNotices.ts
```
- `git show --stat H` showed one file, 11 insertions and 4 deletions. The subject is "fix: strings 3 and 19 on release/v0.2 in the words the human approved (ADV-2026-12-18-14)".
- `git status --porcelain` printed nothing: the checkout is clean.

Order of commits on main, from `git log -1 --format='%H %cI'`:
- the form at c4b8c0d2, 07:02:30+01:00;
- the span check at 6f584914, 07:19:20;
- the form gate and Amendment 1 at 8f533724, 07:53:39;
- the build H at 08:01:05.

So the code came after the form, the span check and the form gate (§8 item 1).

## 1. My own byte check (§4.4 with Amendment 1)

I wrote the script by a quoted here-document to D:/wt-data/s319twin-gate-1218/r/r-09-bytecheck.mjs. It reads git objects and the working-tree file, and writes nothing. Its steps:
- **Step 1:** each draft at ZS, decoded strictly; the New taken as main's §4.4 step 1 takes it. Also main's two literals at f579d246, and, for Amendment 1, the ruling's figures read from c4b8c0d2.
- **Step 2:** the shape of each New.
- **Step 3:** the approval's body line after `---`, at ZS.
- **Step 4:** the working-tree literals, parsed as JSON, after first asserting that the working-tree file equals the HEAD blob.
- **Step 5:** the three lines equal f579d246's.
- **Step 6:** the seven doc lines and the header line equal the form's item 3 and item 5 fences at ZS. The run stands once, directly above `RELINKED_FILE`.
- **Step 7:** a line diff against the merge base, plus `git diff --numstat`. Every other constant's line equals the base's. I also asserted that the base's Olds are the form's section 1 Olds (invalidator 5).
- **Step 8:** base and head ids, and each file's size and sha256.

Command: `node D:/wt-data/s319twin-gate-1218/r/r-09-bytecheck.mjs > …/r-09-bytecheck.log 2>&1`. Exit code 1. Output, whole:
```
base 270ab47fa7e4cfcdcb601b8c129267860263a945
head 5ce33eaf56ef5c3fe9c4d5dcd9d062ad21075730
ok: S3: draft decodes strictly as UTF-8
ok: S3: draft holds no CR byte
ok: S3: heading line occurs exactly once (1)
ok: S3: line after heading is empty
ok: S3: next line begins with exactly three spaces then a non-space
ok: S3: line after the New is empty
S3 New: 169 bytes, sha256 7d6514b23c990e920b92f216068538a395fa89b4768f58f5c1d856ba09eaedb5
S3 code points above U+007E: none
ok: S3: no code point above U+007E
ok: S19: draft decodes strictly as UTF-8
ok: S19: draft holds no CR byte
ok: S19: heading line occurs exactly once (1)
ok: S19: line after heading is empty
ok: S19: next line begins with exactly three spaces then a non-space
ok: S19: line after the New is empty
S19 New: 181 bytes, sha256 fdad4682a7bc61420b3f37f3b7bab86e77fa266e6b387f94c980d5268892fdf6
S19 code points above U+007E: none
ok: S19: no code point above U+007E
ok: figure line for string 3 found once in the ruling
FAIL: figure line for string 19 found once in the ruling
string 3 ruling figure: 169 bytes, sha256 7d6514b23c990e920b92f216068538a395fa89b4768f58f5c1d856ba09eaedb5
ok: string 3: New size equals the ruling's figure
ok: string 3: New sha256 equals the ruling's figure
FAIL: string 19: New compared with the ruling's figures
ok: main: one line holds const RELINKED_FILE = (1)
ok: main: RELINKED_FILE is one double-quoted literal and ;
ok: main: one line holds const WORKSPACE_TEXT = (1)
ok: main: WORKSPACE_TEXT is one double-quoted literal and ;
ok: main RELINKED_FILE literal equals New 3 byte for byte
ok: main WORKSPACE_TEXT literal equals New 19 byte for byte
ok: New 3: holds no double quote
ok: New 3: holds no backslash
ok: New 3: holds {parts} exactly once
ok: New 19: holds no double quote
ok: New 19: holds no backslash
ok: New 19: holds {members} exactly once
ok: New 3 ends with {parts}
approval body lines: 1
ok: approval body line names ADV-2026-12-14-02 and ADV-2026-12-14-07
ok: working tree file equals the HEAD blob
ok: working tree file holds no CR byte
ok: tree: one line holds const RELINKED_FILE = (1)
ok: tree: RELINKED_FILE is one double-quoted literal and ;
ok: tree: one line holds const WORKSPACE_TEXT = (1)
ok: tree: WORKSPACE_TEXT is one double-quoted literal and ;
ok: RELINKED_FILE literal equals New 3
ok: WORKSPACE_TEXT literal equals New 19
ok: RELINKED_FILE line: once in the tree (1) and once at f579d246 (1)
ok: RELINKED_FILE line: equals the line at f579d246
ok: WORKSPACE_TEXT line: once in the tree (1) and once at f579d246 (1)
ok: WORKSPACE_TEXT line: equals the line at f579d246
ok: W-TEXT doc line: once in the tree (1) and once at f579d246 (1)
ok: W-TEXT doc line: equals the line at f579d246
ok: form item 3 has one fence of 7 lines
ok: form item 5 has two fences (Old, New) of 1 line each
ok: the 7 doc lines stand as one run directly above RELINKED_FILE
ok: the 7-line run occurs once (1)
ok: doc text line 2 occurs once (1)
ok: doc text line 3 occurs once (1)
ok: doc text line 4 occurs once (1)
ok: doc text line 5 occurs once (1)
ok: doc text line 6 occurs once (1)
ok: header New line occurs once (1)
ok: header Old line occurs nowhere (0)
line diff base->tree: +11 -4
ok: removed lines are exactly the four of section 2.2 (header, RELINKED_FILE, WORKSPACE_TEXT, W-TEXT doc)
ok: added lines are exactly the eleven of section 2.2
numstat: 11	4	frontends/shell/src/project/reopenNotices.ts
ok: numstat is 11 in and 4 out over the one file
ok: base RELINKED_FILE line is the form's Old 3
ok: base WORKSPACE_TEXT line is the form's Old 19
other constant lines: base 24, tree 24
ok: every other constant's line equals the base's, in order
file S3 draft @ZS: 3654 bytes, sha256 5be954ff0cb46c45e488a1d8bf4173b94e7840079e1c1070910df6d2b0b16a43
file S19 draft @ZS: 3618 bytes, sha256 de0ca97420d08fef6970370e0266eb33a7b43aa74c710ec84d661451c5988930
file ADV-2026-12-18-02 @c4b8c0d2: 2893 bytes, sha256 ee14159820f64f213904c63dceeb659cb374f8052f34aef6c262e262dcde4918
file reopenNotices.ts @f579d246: 12983 bytes, sha256 75eca02bce507249e304d24747a88d73f386f861bd9c656e8ea937421cbd43ed
file approval @ZS: 1827 bytes, sha256 ffafd87e3d8812f479f7ca007e0607c55a4ce4974e33e2d425ff075911c8f798
file reopenNotices.ts working tree: 11370 bytes, sha256 1873882e6e6fcb666641b7a7b693e10e42d52a43e5f4baa50ed70dd6d995d7cb
file reopenNotices.ts @HEAD: 11370 bytes, sha256 1873882e6e6fcb666641b7a7b693e10e42d52a43e5f4baa50ed70dd6d995d7cb
file twin form @ZS: 31439 bytes, sha256 09bbfb2297f1f67cab75914bc4703d32f84799caa7b1ae5681bcdb14a6537e17
file reopenNotices.ts @base: 9792 bytes, sha256 dd41219552c85ade3bcfd48eb4b02242a9609e19da8a105450e98dae3ad45a9f
BYTE CHECK FAIL: figure line for string 19 found once in the ruling
BYTE CHECK FAIL: string 19: New compared with the ruling's figures
rc=1
```
Step 1's figures against ADV-2026-12-18-02 item 2:
- **New 3:** 169 bytes, 7d6514b2…. The script compared these and they equal the ruling.
- **New 19:** 181 bytes, fdad4682…. The script could not compare these. Its pattern `^   - string 19: (\d+) bytes, sha256 ([0-9a-f]{64});?$` allows an optional `;` at the end of the line, but the ruling's line ends in `.`.

I then ran a read command, not a re-run of the check, saved as r-10-fig19.log. It greps the ruling at c4b8c0d2 for its string 19 line, and counts that line against the figures in my own log. Exit 0:
```
11:   - string 19: 181 bytes, sha256 fdad4682a7bc61420b3f37f3b7bab86e77fa266e6b387f94c980d5268892fdf6.
grep rc=0
from my log: 181 bytes, sha256 fdad4682a7bc61420b3f37f3b7bab86e77fa266e6b387f94c980d5268892fdf6
1
count rc=0
4fcfc60e9c3cb0521088c4528d2eecab4c5cb0d3
4fcfc60e9c3cb0521088c4528d2eecab4c5cb0d3
rc=0
```
The last two lines are the ruling's blob id at c4b8c0d2 and at ZS; they are the same blob. My check stays FAIL as run (see E1).

## 2. The worker's checks against mine

I read D:/wt-data/s319twin-build-1218/w/w-05-bytecheck.mjs and w-lib.mjs whole, and the logs w-05-bytecheck-tree.log and w-11-bytecheck-head.log. Both logs end:
```
BYTE CHECK OK
rc=0
```
The two logs differ only at their `head` line (`cmp` exit 1, at line 35): the tree run was taken before the commit, when HEAD was BASE.

What the worker's script does, step by step:
- **Step 1:** takes the New as main's step 1 does. It prints the count of code points above U+007E rather than each one with its index; the count is 0, so this is equivalent here. It reads the figures from the ruling at c4b8c0d2 with a pattern that ends `[;.]$`, so it does compare string 19's figures, which mine failed to read. It asserts main's literals at f579d246.
- **Step 2:** done.
- **Step 3:** any non-heading line naming both ids. In this file that is only the body line. Mine took the body line after `---`. The two agree.
- **Step 4:** done; tree mode reads the working tree.
- **Step 5:** done.
- **Step 6:** the header line once and the 7 lines as one run once. It does not also assert that the run sits directly above `RELINKED_FILE`; the form does not ask for that.
- **Step 7:** the 11/4 count from a `-U0` diff, the expected added and removed sets, and each other constant once (24 checked).
- **Step 8:** done.

The worker read the drafts, the approval and the form at 8f533724. `git rev-parse` shows each of those four blobs is identical at e462bb0e (r-11-blobs.log, exit 0), and 8f533724 is an ancestor of ZS (exit 0).

Its outputs agree with mine: 169 bytes and 7d6514b2…, 181 bytes and fdad4682…; base file 9792 bytes, dd412195…; head file 11370 bytes, 1873882e…. They agree on every step.

## 3. The two pre-check scripts

Command: `diff w-02-precheck.mjs w-03-precheck.mjs > r-12-precheck-diff.txt`. Exit 1, meaning the files differ. `cmp` against the worker's own w-03-diff.txt exits 0: the two are identical. The difference, whole:
```
27,28c27,37
< for (const l of s.doc7) if (L.countLine(lines, l) !== 0) L.fail("item 3 line already stands in file: " + l.slice(0, 40));
< console.log("item 3: no line stands in the file (checked each)");
---
> else {
>   const text5 = s.doc7.slice(1, 6);
>   const standing = text5.filter((l) => L.countLine(lines, l) !== 0);
>   let runAt = -1;
>   for (let i = 0; i + 7 <= lines.length; i++) {
>     if (s.doc7.every((l, k) => lines[i + k] === l)) { runAt = i; break; }
>   }
>   console.log(`item 3: text lines (2 to 6) standing in the file: ${standing.length}; the seven lines as one consecutive run: ${runAt >= 0 ? "found at index " + runAt : "not found"}`);
>   if (standing.length !== 0 || runAt >= 0) L.fail("item 3 text lines or run stand in the file");
>   else console.log("item 3: none of the five text lines stands in the file, and the seven lines are not a consecutive run in it");
> }
30,31c39,41
< console.log("line above RELINKED_FILE begins: " + lines[ri - 1].slice(0, 30));
< if (!lines[ri - 1].startsWith("const CHANGED_FILE = ")) L.fail("line above RELINKED_FILE");
---
> const above = ri > 0 ? lines[ri - 1] : "";
> console.log("line above RELINKED_FILE begins: " + above.slice(0, 30));
> if (!above.startsWith("const CHANGED_FILE = ")) L.fail("line above RELINKED_FILE");
```
The two changes ADV-2026-12-18-19 item 1 names are both in the first hunk:
- none of the five text lines stands in the file, and the seven do not stand in it as one run;
- the summary line prints only when that holds (in the `else` branch).

The first hunk's `else {` hangs on the unchanged shape check on the line before it, which is the same in both scripts.

It makes one other change, the second hunk: a guard `above` for `ri <= 0`. The worker disclosed it as a departure. It does not check less. In the old script, `ri` of 0 or -1 made `lines[ri - 1]` undefined and the script threw a TypeError. In the new one the check fails by name. At the base `ri` is greater than 0, so both scripts behave the same.

Does the new script check less than the form asks? No. §2.2 item 3 says the branch has no doc comment over the constant. That is shown by:
- none of the five text lines stands in the file;
- the seven do not stand in it as one run;
- the line above `RELINKED_FILE` is `const CHANGED_FILE = …`.

The rest stays: both Olds once, item 5's Old once, the W-TEXT doc line once and equal to P's, and main's two lines once.

w-03-precheck.log ends `PRECHECK OK` and `rc=0`. That last line is printed from `process.exitCode`.

My own check proves the same independently: exactly four lines removed, eleven added, and the seven-line run once at the head.

## 4. The mutations' record (§4.3)

I read D:/wt-data/s319twin-build-1218/w/w-12-mut.mjs, the logs w-13, w-14, w-15-mut-M-BC3.log and w-15-mut-M-BC19.log, and the four w-12-*-run.out files. Each log opens `<id> at 5ce33eaf56ef5c3fe9c4d5dcd9d062ad21075730`, which is the build commit in full. Each log confirms that the text replaced stands once, prints the line before and after, and ends:
```
RESTORED
sha256 after restore: 1873882e6e6fcb666641b7a7b693e10e42d52a43e5f4baa50ed70dd6d995d7cb
restore sha equals the first: true
```
The restore is `git checkout -- <file>`; the equality line is printed from the comparison.

- **M-S3.** Edit, as the form names it:
```
line before:   return RELINKED_FILE.replace("{parts}", () => partsOf(check));
line after:    return CHANGED_FILE.replace("{parts}", () => partsOf(check));
```
  Run exit code 1:
```
 FAIL  src/project/reopenNotices.test.ts > the reopen's notices (Amendment 54 T-6) > the changed-file notice names each component
AssertionError: the re-linked notice is not the first one: expected 'The project opened with the current d…' not to be 'The project opened with the current d…' // Object.is equality
      Tests  1 failed | 2 passed (3)
```
  The other two tests of the file stayed green, as predicted.
- **M-S19.** Edit: `members.join(", ")` became `members.join(" and ")`. Run exit code 1:
```
 FAIL  src/project/reopenNotices.test.ts > the reopen's notices (Amendment 54 T-6) > the slots are filled as given: a file name, a member list
AssertionError: expected 'Saved text in filter and style contai…' to contain 'filter, style'
 Test Files  1 failed | 2 passed (3)
      Tests  1 failed | 19 passed (20)
```
  openProject.test.ts (which holds T-9) and App.reopen.test.tsx (which holds T-13) passed whole. As predicted.
- **M-BC3.** Edit: the full stop after "save it" removed (`when you save it. That file` became `when you save it That file`). Byte check exit 1. Its FAIL lines:
```
BYTE CHECK FAIL: RELINKED_FILE: literal equals its New
BYTE CHECK FAIL: RELINKED_FILE: line occurs once and equals M's
BYTE CHECK FAIL: every added line is one of §2.2's -- RELINKED_FILE
BYTE CHECK FAIL: the added lines are exactly §2.2's eleven
BYTE CHECK FAIL: 4 check(s)
```
  It names only `RELINKED_FILE`; the last two lines name no constant. As predicted.
- **M-BC19.** Edit: the full stop after "direction of text" removed. Byte check exit 1. Its FAIL lines:
```
BYTE CHECK FAIL: WORKSPACE_TEXT: literal equals its New
BYTE CHECK FAIL: WORKSPACE_TEXT: line occurs once and equals M's
BYTE CHECK FAIL: every added line is one of §2.2's -- WORKSPACE_TEXT
BYTE CHECK FAIL: the added lines are exactly §2.2's eleven
BYTE CHECK FAIL: 4 check(s)
```
  It names only `WORKSPACE_TEXT`. As predicted.

No record calls a `verify-mutation` run an observation. I ran no mutation.

## 5. The ceiling (§7)

The numstat is `11	4	frontends/shell/src/project/reopenNotices.ts`: 15 changed lines in one file, against 30. It fits. The source is the preliminary command and step 7 of r-09.

## 6. The six clauses, case by case at the head

Every symbol below was read at H.

- **3a, "The project opened with the file you chose": holds.**
  - `reopenApply` (in `frontends/shell/src/project/openProject.ts`) picks `relinkedFileNotice` only when `reopened.relinked` is set.
  - `admitProject` sets `relinked: relink !== null`.
  - A non-null relink comes only from `handleRelink` (in `AdmissionPanel.tsx`). Its product caller is the `not_found` state's button `admission-reopen-relink`. The e2e hook `e2eRelinkFile` is guarded by `at.kind !== "not_found"`. The question's buttons carry `state.options.reopen?.relink` forward.
  - In `Projects::open_project` (in `kernel/src/project/mod.rs`), `let path = match relink { Some(at) => at.to_path_buf(), … }` comes before `data_at`. A copy with a relink has `found` as `None`, and `OpenDatasetRequest.path` is that path.
  - Route R does not exist. `data_at` sends a `Locator::ProjectRelative` to `check_inside`, which gives `Data::At` or `OpenFailure::TargetRefused`. `Data::NotFound` comes only from the machine-store arm: no `locations.json`, no entry for the dataset, or the recorded path missing.
- **3b, "and it records that file's place when you save it": holds.**
  - `Projects::save` judges with `judge(&reference, ds.path(), &folder)` and writes `locations_to_bytes(&uri, &at)` from `ds.path()`, which is the relinked path. It then replaces `project.spatial`.
  - `judge` (in `resolver.rs`) takes "the data path the dataset was opened with".
  - D-1 is carried: `SaveFailure::LineageNotKept` returns before any write.
- **3c, "That file differs from what the project recorded when it was saved": holds.** `check = file.dataset.check(&ds)` runs on the opened dataset, which is the chosen file. `reopenApply` shows S12 only when `check.observed` or `check.admission` is not empty.
- **3, `{parts}`:** once, at the end. `partsOf` prefixes each part with a space. The test `the changed-file notice names each component` is green (w-09).
- **19a, "Saved text in {members} contains invisible characters or characters that change the direction of text": holds.**
  - `hiddenTextMembers` adds a member only when `holdsHiddenText` is true.
  - `HIDDEN` in `shownText.ts` is `[\u0000-\u001F\u007F-\u009F\u061C\u200E\u200F\u202A-\u202E\u2066-\u2069]`: Cc plus the twelve Bidi_Control characters.
  - The members are `filter`, `filter clauses` and `style`.
- **19b, "The text was not changed": holds in every case.**
  - **(i) A filter that reaches the map.** `handleReopened` copies `clause.text` as it is. With clauses, the filter is `combineClauses`. The kernel's `workspace` refuses a file whose filter is not `combine(&clauses)`, and `combine` is the same rule, so the filter equals the saved predicate byte for byte. With no clauses, the filter must be null, so the `else if (reopened.workspace.filter !== null)` arm is reached by no accepted file. The kernel's `text` returns the string as read, and `opened_of` passes `predicate` and `c.text` through.
  - **(ii) The first look is refused. I read case (ii) in the branch's code at the head.**
    - The rejected arm of `reportViewportOutcome` (in `App.tsx`) calls `setViewportRefusal(formatRefusal(e.skpError))`. When `isSessionEndedRefusal(e)` is true, it also calls `endSession`.
    - `endSession` goes to `endSessionForDataset` and then `handleSessionEnded`. That sets `sessionEndedRef`, `setSessionEnded` and the hover, and dispatches `resource.generationEnded`.
    - In the reducer, `endGeneration` calls `endViewGeneration`, which applies only `selection.end` and `inspect.set` null.
    - None of these touches `activeFilterRef` or the view's filter.
    - `commitFilterChange` has exactly two calls: from `commitActiveFilter`, and from the clause path `applyFilterWith(…, (f) => commitFilterChange(…))`. Neither is in `reportViewportOutcome`.
    - No test on the branch asserts this (D-2), and `App.reopenNotApplied.test.tsx` is not on the branch (`ls-tree` grep exit 1).
  - **(iii) The clauses.** They are copied unchanged, and T-13 is present.
  - **(iv) to (vi) The style.**
    - `readStyleDocument` (in `style/document.ts`) copies `literal` values and the `match` fields as they are. A Colour by whose column is missing becomes the default fill with `colourByNotRestored`; a document outside the shape gives `null` (W-STYLE).
    - The kernel's `style_document` accepts only the canonical form equal to the file's, and `opened_of` re-serialises that canonical form.
- **19c, "so what you see may not show everything it contains": holds, hedged by "may".** `FilterPanel` renders `Applied: {appliedFilter.predicate}` as it is. Only `shownText`'s copy for O-18's notice is bounded.
- **19, `{members}`:** once, joined by `", "` in `workspaceTextNotice`.

Six of six text clauses hold, and both placeholders hold. No clause goes to the advisor.

## 7. The comments (§2.2)

**The doc comment over `RELINKED_FILE`.**
- "S12, after a re-link." True: `relinkedFileNotice`.
- "Its words are those of ADV-2026-12-14-02 item 2, which the human approved." True: check 1 compared the literal with the draft's item 2 line, and the approval file's body line names ADV-2026-12-14-02.
- "copied by script from that filed draft." True: w-04-change.mjs builds the line from `newFromDraft(ZS, D3, 3)` and asserts it equal to main's line at M (w-04-change.log: `built S3 line equals M's line: true`).
- "which the form of the strings piece `strings-3-and-19-on-main` names." True: that form's header names both draft paths (grep on r-06).
- "Its first sentence is true of the one route to a re-link in this version: the data file not found where this machine recorded it, or no place for it recorded on this machine (`handleRelink` in `admission/AdmissionPanel.tsx`)." True: `data_at`'s machine-store arm gives `Data::NotFound(None)` or `Data::NotFound(name)`; `handleRelink` is reached only from `not_found`.
- "A refusal at the place the project file records offers no re-link (KNOWN-LIMITATIONS item 73)." True: a `TargetRefused` refusal reaches the `refused` state, which has no relink button. Item 73 at the head says the app does not offer to choose the file again, and that the choice is offered only when the path this machine recorded is missing or no path is recorded.
- "The open is on the file chosen, and its place is recorded when the project is saved." True: `open_project` step 5 and `Projects::save`.
- "The case a gate gave as not ordinary use: a save that is refused records nothing (`SaveFailure::LineageNotKept`, KNOWN-LIMITATIONS item 71)." True as scoped by its parenthesis: `LineageNotKept` returns before any write, and item 71 says the file is left as it was. An observation, not a finding: read without the parenthesis, "a save that is refused records nothing" would not hold for every refusal. `ProjectFileUnwritable` is returned by `replace` after `locations.json` is written. Main's comment at f579d246 has the same sentence, and the form's fence fixes the bytes.

**W-TEXT's doc line.** It equals main's line at f579d246 byte for byte (check 1, step 5).
- "saved text holds characters that do not show or that change the direction of text": true, by `HIDDEN`.
- "`members` are one or more of `filter`, `filter clauses` and `style`": true.
- "Its words are those of ADV-2026-12-14-07 item 2 … copied by script from that filed draft … which the form of `strings-3-and-19-on-main` names": true (w-04 and check 1).
- "`hiddenTextMembers` … only tests it": true.
- "`handleReopened` … gives the saved filter and the clauses' texts to the view as they are": true, case (i).
- "a refused first look commits no filter change": true, case (ii).
- "`readStyleDocument` … re-normalises no value … whole, without its Colour by (O-18) or not at all (W-STYLE)": true.

**The header line.** "S12's words are named in its own doc comment, and W-TEXT's in its own." True. With that line, "Every other text … the rest from ADV-2026-11-20-05 item 2" no longer covers the two new texts. Neither S12 nor W-TEXT is in the header's list of the human's typed words.

All three comments are true on the branch, including the one route to a re-link and the reference to item 73.

## 8. The places that stay

The script D:/wt-data/s319twin-gate-1218/r/r-26-places.sh runs `git grep -l -F` at HEAD over the whole tree, then `git grep -c -F` over the three places, for the two whole Olds, the two whole News and one fragment of each. Exit 0. For all eight patterns, the three-places search exited 1 (nothing found):
```
  three-places rc=1
```
Where each pattern was found in the whole tree:
- The whole News and their fragments: only `frontends/shell/src/project/reopenNotices.ts`.
- The whole Olds: only the four records that form section 3 lists, plus nothing else. Old 19's whole text is in two of them.
- The fragment "On this machine the project now finds its data": those records plus `state/consults/gates/2026-11-22-relink-after-refusal-at-the-recorded-place-form-gate-architect.md`, another record that stays.

`git diff --name-only BASE...H` over the three paths printed nothing, exit 0. frontends/shell/e2e/README.md, frontends/shell/MANUAL-WALKTHROUGH.md and KNOWN-LIMITATIONS.md are out of the piece.

## 9. The checks the form names (the worker's logs)

- **npm ci:** w-06 (bundle-viewer) `rc=0`; w-07 (shell) `rc=0`. Build w-08 `rc=0`.
- **vitest** (w-09-vitest.log):
```
 Test Files  3 passed (3)
      Tests  20 passed (20)
rc=0
```
- **`npm run verify`** (w-16-verify.log). It runs typecheck, build, the dist checks and the full test run:
```
 Test Files  124 passed (124)
      Tests  1576 passed (1576)
ℹ pass 7
ℹ fail 0
rc=0
```
- **Cites** (w-18-cites.log): `verify:cites PASS — every rooted (in-tree) path` (the line continues), then `rc=0`.
- **Quotes** (w-19-quotes.log):
```
verify:quotes PASS — 167 checked, 136 verified, 30 baselined, 1 advisory, 0 baseline entry errors, 0 hash-reference errors (2 hash-baselined), 0 hash-baseline entry errors, 950 ruling cites resolved, 0 ruling-cite errors.
rc=0
```
- **Numstat** (w-17): `11	4	frontends/shell/src/project/reopenNotices.ts`, `rc=0`.

I did not run verify-cites myself. The diff adds no path-and-line reference and no quotation.

The pull request's `Product CI — shell` run is still owed: there is no PR yet.

## 10. The three rules

r-27-rules.log, exit 0: lines 20 to 22 of the human's message at ZS hash to 9fa7a0b394f516593bfa10c2ffda7b998805c0a880f6501389ea19f5a36f92c9. The form's byte-copied block hashes the same.

The diff changes two string literals, adds one doc comment and changes two comment lines in `reopenNotices.ts`. It changes no button, operation, control, scroll handler, tool or view code.
- **Rule 1** (an operation names its records beside its button): not touched, kept.
- **Rule 2** (scrolling never changes a control that is not open): not touched, kept.
- **Rule 3** (opening a tool never moves the map): not touched, kept.

## 11. Posture

Posture (a) changes nothing: docs/09 covers grants, threats, sockets, predicate admission and telemetry, and the diff changes none of them; it changes only notice text in one shell module.
Posture (b) changes nothing: ADR-019 is Proposed and binds nothing, ADR-020 is Accepted, and no protocol, kernel, data-plane or admission file is in the diff.
Posture (c) changes nothing: neither `commands.rs` nor anything under `capabilities/` is in the diff, and no call from the page changes.
Posture (d) reaches none: no Rust or Cargo file changes, so no cargo integration-test binary is reached. Main's form §9 reads (d) this way. The two literals reach the shell's built page.

---

## Findings

**Correctness: none.**

**E1 — Evidence. Blocking for this attempt. The fault is in my instrument, not the tree.**
- **What failed.** In D:/wt-data/s319twin-gate-1218/r/r-09-bytecheck.mjs, the function `fig` has the pattern `;?$`, which does not match ADV-2026-12-18-02's string 19 line, because that line ends with `.`. The check printed `BYTE CHECK FAIL` for Amendment 1's string 19 figure comparison only.
- **What still holds.** Every other step of §4.4 held. The read command in r-10 shows the ruling's line carries exactly the figures my script computed. The worker's check, whose pattern ends `[;.]$`, compared them and they were equal.
- **What I did not do.** I have not edited or re-run the check.
- **Proposed correction.** A new script file, r-31-bytecheck.mjs, identical to r-09 except for one named change in `fig`: `";?$"` becomes `"[;.]?$"`. It does not ask less of the form: it reads the line as written. It is run once on H by the reviewer, on the custodian's or the advisor's word. No code change is needed.

**Architecture: none.**

**D1 — Documentation (the record of the resumption). Must be fixed before the merge, in the PR body.**
- The new pre-check, w-03-precheck.mjs, makes a third change, the `above` guard. ADV-2026-12-18-19 item 1 says "with your two changes and no other" (that is the ruling's wording, not the human's).
- It checks no less (see check 3), and the worker disclosed it.
- The PR body should name it beside the scripts' difference.

**D2 — Documentation (a record on main, outside the piece). Must be fixed before the merge, by the custodian's appended note.**
- The worker's second report, filed at `…-build-worker-report-2.md`, ends with a REPORT PATH line that names the first report's path, without `-2`.

No byte of the human's was found different. Nothing goes to the advisor under that rule.

**Proposed corrections to comments or test text:** none.
**Amendment to the form:** none.

## Files read

At ZS (e462bb0e…):
- governance/forms/frontends/STRINGS-3-AND-19-TWIN-ON-RELEASE-V0-2-PREREGISTRATION.md, whole.
- governance/forms/frontends/STRINGS-3-AND-19-ON-MAIN-PREREGISTRATION.md: §4 to §11 and its Amendments, plus the header by grep.
- The rulings, each whole:
  - state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-14-the-strings-3-and-19-twins-form-may-be-written-a-on-each-point-not-to-the-human-again.md;
  - state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-19-the-strings-3-and-19-worker-is-resumed-with-a-new-pre-check-script-and-such-workers-are-resumed-by-the-custodian.md;
  - state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-02-the-strings-3-and-19-form-committed-as-drafted-a-on-the-six-open-points-the-fence-is-item-2s-paragraph.md, which covers item 2.
- state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-11-the-wire-twin-option-a-its-own-net-diff-by-script-the-table-named-the-three-twins-may-be-in-work.md: items 10 and 11.
- state/directives/2026-12-15-the-humans-message-adv-2026-12-14-02-14-07-14-13-and-15-09-approved.md, whole.
- state/consults/2026-12-14-advisor-draft-adv-2026-12-14-02-…-not-the-humans-words.md and state/consults/2026-12-14-advisor-draft-adv-2026-12-14-07-…-not-the-humans-words.md, each whole.
- state/consults/gates/2026-12-18-strings-3-and-19-twin-on-release-v0-2-form-gate-reviewer.md: its first three lines and its Findings and Files read sections.
- state/consults/gates/2026-12-18-strings-3-and-19-twin-on-release-v0-2-build-worker-report.md and its `-2` twin, each whole.
- state/directives/2026-12-17-the-humans-message-design-direction-for-map-studio-the-finder-prototype-as-reference-panels-history-command-bar-three-rules-a-finishing-pass.md: lines 20 to 22.
- The state/directives/ listing.

At c4b8c0d2: ADV-2026-12-18-02, whole, through the script, plus its string 19 line by grep.

At f579d246: frontends/shell/src/project/reopenNotices.ts, whole through the script, and the comment over `RELINKED_FILE` and the W-TEXT doc line by grep.

At H, by git show:
- frontends/shell/src/project/reopenNotices.ts, whole through the script, plus lines 1 to 80 printed and the W-TEXT line.
- openProject.ts, lines 40 to 175.
- admission/AdmissionPanel.tsx, by grep.
- App.tsx: lines 680 to 760, 1060 to 1080, 1180 to 1250, 1486 to 1510 and 1590 to 1680, plus grep.
- workspace/workspaceState.ts: lines 164 to 205.
- workspace/viewTransitions.ts: `endViewGeneration`.
- workspace/filterClauses.ts: `combineClauses`.
- style/document.ts: lines 200 to 300.
- project/shownText.ts, by grep.
- filter/FilterPanel.tsx, by grep.
- reopenNotices.test.ts: test names. openProject.test.ts and App.reopen.test.tsx: T-9 and T-13 by grep.
- kernel/src/project/mod.rs: lines 272 to 410, 760 to 870, 967 to 1010 and 1090 to 1135, plus grep.
- kernel/src/project/file.rs: lines 220 to 262 and 389 to 460.
- kernel/src/project/resolver.rs: the doc and signature of `judge`.
- KNOWN-LIMITATIONS.md: items 71 to 74.
- docs/09_Security_and_Privacy.md, whole.
- ADR-019 and ADR-020: Context, and Status by grep.

At BASE: reopenNotices.ts, whole through the script.

Worker's folder D:/wt-data/s319twin-build-1218/w (listed once):
- w-lib.mjs, w-05-bytecheck.mjs, w-03-precheck.mjs, w-04-change.mjs and w-12-mut.mjs, each whole; w-02-precheck.mjs, lines 24 to 32.
- Logs whole: w-04-change.log, w-05-bytecheck-tree.log, w-11-bytecheck-head.log, w-13, w-14, both w-15 logs and w-09-vitest.log.
- w-03-precheck.log, with each line cut at 200 characters.
- The four w-12 run outputs, without their ok lines.
- w-16-verify.log: its tail and grep. w-18-cites.log and w-19-quotes.log: their tails. w-17-numstat.txt.
- w-06, w-07 and w-08: their tails.
- w-03-diff.txt: compared by cmp, plus its tail.

My folder: r-01 to r-30, each written by my own commands.

REPORT PATH: state/consults/gates/2026-12-18-strings-3-and-19-twin-on-release-v0-2-build-reviewer.md

No call was refused.
