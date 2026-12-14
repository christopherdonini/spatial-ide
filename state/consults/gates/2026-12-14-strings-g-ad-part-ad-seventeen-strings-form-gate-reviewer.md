# G-AD, the Part AD strings: the reviewer's form gate, attempt 1, at 77bfc335

*Filed by the custodian. The report of the reviewer's form gate of G-AD, attempt 1, at the form's commit 77bfc335 (node:strings-g-ad-part-ad-seventeen-strings@form-gate-reviewer). By the facts script its first call was at 2026-12-14T13:26:04.739Z and its last at 2026-12-14T13:35:47.345Z, on claude-opus-5-5 alone, its calls Bash 108, Read 2, SubagentHandback 1; its 54 calls the facts script lists as in the main checkout are all by the shell's starting folder only (via cwd), none naming a main path; the brief named the read checkout by full path. Received before 2026-12-14T13:36:57Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (21883 bytes, sha256 6b5d620578e6f377774183f532b2db361bf6390262221ac62f5cde8f139494e7). Nothing is changed.*

*Gate-log row 1115 (state/gate-log.json).*

---

VERDICT: PASS WITH NOTES — main @ 77bfc3354f20ac5389d5c3d416335ac62ebe23f3 (the form), read in the checkout at 3f4a32551af9e29b02e3c7e54a714264f21d816c. There are no Correctness or Evidence findings. Five Documentation findings must be fixed before code, in the amendment already owed by ADV-2026-12-14-05.

## Check 1: every New against its filed source, byte for byte

Commands:
- Source A, read with `cat -A`, rc 0. It is LF only and ends each line with no trailing space.
- A hash loop: for each string N, `grep "^N: " sourceA | sed -n 's/^N: //p' | sha256sum`, set against `sed -n '<line>p' form | sha256sum`. rc 0.
- `od -c` on form lines 101 and 110, rc 0 each.
- `grep -c $'\r'` on the form, the string 15 message and the S-8 draft: 0 in each (rc 1 = no match).
- New 15 and New S-8 hashed the same way against their sources, rc 0.
- A placeholder and quote loop with `grep -o '{[a-z_]*}'` and `grep -c '["\\]'`, rc 0.

Results:
- **Strings 1, 2, 4, 5, 6, 7, 9, 10, 12, 18, 19, 20, 21, 23, 25** (against source A, "the text after N: "): identical. The prefix occurs once each in source A. String 3's typed New in §0.2 is also identical (b810c207…).
- **U+2019:** form line 101 holds `342 200 231` in "project’s" (string 7), and line 110 holds it in "project’s history" (string 9). Neither line holds an ASCII apostrophe.
- **String 15:** identical to the text after "For string 15 I want instead: " in the human's message (sha256 0fcb4933…).
- **S-8:** identical to the second indented paragraph of item 3 of the ADV-2026-12-11-01 draft, indent removed (sha256 af0c8a41…).
- **Placeholders:** each New holds exactly the placeholders its Old holds: {parts} (2), {observed} (4), {admission} (5), {file_name} (6), {members} (19), {column} (20). No New holds `"` or `\`.
- **Joining space of 4 and 5:** the filed text after "4: " and "5: " has no leading space. §0.1 says the literal is one space followed by the New, as ADV-2026-12-06-14 item 4 keeps it. That is correct.
- **The pending draft ADV-2026-12-14-02:** six of its distinctive spans each count 0 in the form ("The project opened with the file you chose", "says what is true in both cases", "v0.2 takes item 2", "I choose one text", "ordinary use reaches on main", "The first says what is true"). The form quotes no word of it. The only string 3 text the form holds is source A's typed New and main's Old.
- **Other passages the form marks verbatim:**
  - Both "the Old the human sat with" lines (15 and 3) occur once in state/drafts/2026-12-05-part-ad-seventeen-strings-full-form-architect-draft.md.
  - The fence of ADV-2026-12-14-03 item 4 matches the ruling as a whole line, and it sits inside AH7's New.
  - The architect's sentence in open point 1 is the fence of ADV-2026-12-14-05 item 1, once.
  - New 15 and S-8 sit byte for byte inside the AH7 and AH8 New spans.
  - "I see both lines at a sitting" is in the draft's item 3.

**The counts (the advisor's lead).** §0.1 has 17 New fences (`sed -n '36,206p' | grep -c '^New, verbatim'` gives 17), and string 3 is not among them.
- §1's "sixteen literals" is wrong. It should be seventeen.
- §2.2's "fifteen" in reopenNotices.ts is right (1, 2, 4, 5, 6, 7, 9, 10, 12, 15, S-8, 18, 19, 20, 21), and so are its two in saveProject.ts. §7's "fifteen literals 30" is right.
- The Header's Grounds says "eighteen lines". That counts string 3, which this form does not change, and calls the parts 4 and 5 "lines". It is wrong as it stands. ADV-2026-12-14-03 item 1 says "the other seventeen".
- The words are finding D1.

## Check 2: every Old at the checkout

Commands: `git -C … grep -c -F -e "<form line>" -- <file>`, with the form's two-space list indent stripped for the §2.2 blocks, rc 0. `git grep -x` was refused by git as an unknown switch (rc 129), so I re-ran with `grep -c -x -F`: 1, rc 0. A tampered control (Old + "X") gave rc 1, no match. For the walkthrough I used `grep -o -F … | wc -l`, rc 0.

- **§0.1, reopenNotices.ts** (form lines 48, 57, 68, 78, 88, 97, 106, 115, 124, 133, 146, 155, 164, 173, 182): 1 each. The §0.2 Old (line 211) is 1.
- **§0.1, saveProject.ts** (191, 200): 1 each.
- **§2.2, reopenNotices.ts:** the five header lines (310 to 314) are 1 each. The R-ENG, S-8 and W-TEXT doc comments (337, 346, 355) are 1 each. The W-TEXT comment is on `workspaceTextNotice`.
- **§2.2, saveProject.ts:** the bullet's two lines (368, 369) are 1 each.
- **§2.3:** the test assertion (385) is 1. Both `stepChanged` lines (391, 392) are 1 each. admission-remediation.mjs `ENGINE_REFUSAL_NOTICE` (398) is 1.
- **§2.4:**
  - The AH7 step span occurs once.
  - The AH8 expected span occurs once.
  - **The AH7 expected span occurs 4 times**: in rows AF6, AG6, AH7 and AI8 (finding D3).
  - The open point's lead-paragraph Old occurs once.
- The M-AD1 token `check.admission.length > 0` occurs once in reopenNotices.ts (`partsOf`).
- The brief names "row C-A8" of the walkthrough. No such row exists (grep for C-?A8 in MANUAL-WALKTHROUGH.md: 0). C-A8 is the test in frontends/shell/src/App.conditions.test.tsx.

## Check 3: §4's tests and mutations

Read: reopenNotices.test.ts, whole. `grep -n` for the two saveProject.test.ts names, rc 0. `git ls-files` for the §4.1 files, rc 0.

**M-AD1** (`>= 0` in `partsOf`):
- In `the changed-file notice names each component`, the loop uses non-empty lists, so the mutation changes nothing there.
- At the assertion "an empty list is not named", changedFileNotice({observed:["mtime"], admission:[]}) gains " Differences in how the data was opened: ." With the New literal "how the data was opened", the assertion fails, and it is the first failing expect.
- The other three tests stay green. `the slots are filled…` reaches `fileNotFoundNotice` and `workspaceTextNotice` only. `replaces hidden characters…` reaches `shownText` only. `a_reopen_refused_after_the_choice_names_the_choice` reaches refusal places only, not `partsOf`.
- Verdict: yes.

**M-AD2** (the literal back to "admission"): the mutated text holds no "admission", and the other assertions are as above. It stays green, all four tests: yes.

**Unmutated after the build** (my reading): the four sentences split on "(?<=\.) " still isolate "size, footer-hash" and "crs, identity". "how the data was opened" is in neither New 2 nor New 4, so the test is green.

**§4.1 names:** all four reopenNotices.test.ts names and both saveProject.test.ts names are exact. The other five files exist. Both saveProject tests reach S7 and O-9 by constant (`lineAt(FOLDER_HOLDS_PROJECT_NOTICE)`, `THROUGH_LINK_NOTICE`).

**Runnable and recordable:** yes.
- vitest on the one file works; the 05bca4e0 OBSERVED line in App.conditions.test.tsx records such a run without the pretest build.
- §4.3 records each failure by test name and assertion at the build commit, then reverts, and states that no `verify-mutation` run is called an observation. That satisfies Round 25 item 2's mutation wording.

## Check 4: the byte check (§4.4)

**Can a script read each literal by `noticeText`'s shape?** Only in part.
- `noticeText`'s regex (in reopen.mjs) requires `export const NAME =`. Eight of the seventeen constants are not exported: CHANGED_FILE, FILE_PART, ADMISSION_PART, NOT_FOUND, NOT_FOUND_NONE, VIEW_NOT_APPLIED, WORKSPACE_TEXT and COLOUR_BY_NOT_RESTORED.
- §0.1's Conventions define the shape as one line with one double-quoted literal, so a script can follow it with `export` made optional. As literally written it would throw on those eight. It cannot pass falsely.
- `\s*` in that regex accepts a literal on the next line. So a script that copies the regex would not catch §8 item 4's "a declaration other than one double-quoted line"; the build gate's diff read would.

**Coverage of §2.3:** step 2 names all three places. But "the same way" (byte equality with a New) cannot be applied to the spans. §2.3 itself calls "File differences: mtime.", "Differences in how the data was opened" and "how the data was opened" form's layout, not quotations of any filed text, and a whole-New byte compare fails on a correct build. No comparator is stated (finding D2).

**§8 items 4 and 5:** byte equality with the filed New, with " " + New for 4 and 5, catches any byte change, U+2019 included. It catches a lost or doubled joining space, and a dropped or doubled placeholder (each New holds each placeholder once). The one-line rule is caught only with D2's words.

## Check 5: the e2e series (§4.5)

Read: README.md ("Running it", Reopen spec, "The store of a launched app", Declare-session, Row-position, Recorded-declaration), lib.mjs (`storeForLaunch`, `attachRefusal`, `launchEnv`, the launch in `attachOrLaunch`, `stopSession`), reopen.mjs (`noticeText`, R4, R9, `stepChanged`, `main`'s end), and admission-remediation.mjs (lines 95 to 106, TEXTID-C1 (5)).

- **Commands:** `npm run e2e:reopen` and `npm run e2e:admission` match package.json and the README.
- **Order:** reopen.mjs ends with `session.stop()`, which kills the tree it launched (`stopSession(browser, true, child)`). admission-remediation.mjs leaves its app running (Row-position entry: "leaves the app running, so stop that app before you run another suite"). The order reopen first, then admission, then the tester stops it, is right.
- **Environment:**
  - Each suite sets `process.env.LOCALAPPDATA` to a `spatial-`-prefixed mkdtemp folder before importing lib.mjs ("spatial-reopen-", "spatial-textid-store-"). `storeForLaunch` keeps it (kind "kept").
  - `attachRefusal` refuses a listening app unless SPATIAL_E2E_OWN_STORE or SPATIAL_E2E_STARTER_STORE is set. The CDP port defaults to 9223.
  - An inherited non-empty SPATIAL_IDE_AUDIT_LOG is passed through.
  - All of this is as the form says.
- **`launchEnv`:** the form's reading is right. It prints `e2e: the launched app's store is <dir> (<kind>)` and no line naming the audit log. Neither suite mentions an audit log or publishes (grep -i audit: two comment lines in admission-remediation.mjs, about a 2026-09-07 arm audit; publish: comments only).
  - A note for the advisor (no finding): on these suites' "kept" stores `fresh` is false. With no inherited value, lib.mjs sets no SPATIAL_IDE_AUDIT_LOG, so the app's default sits under the scratch LOCALAPPDATA, not the profile.
- **R4:** compares `.admission-refusal-owner` with `noticeText("OPEN_ELSEWHERE_OWN_NOTICE")`, so it reads New 1 from the source. Yes.
- **E-CHANGED:** after §2.3's change it reads "File differences: mtime." and the absence of "Differences in how the data was opened". Yes.
- **R9:** checks only that `.admission-reopen-not-found p` includes the file's basename. New 6 keeps {file_name}. The form claims no more. Yes.
- **TEXTID-C1 (5):** `shown.owner !== ENGINE_REFUSAL_NOTICE`, the suite's copy, which becomes New 15. Yes.
- **§2.6:** I agree no README sentence is made untrue. The Recorded-declaration entry still says the step compares R-ENG with a copy, and Reopen's R4, R9 and E-CHANGED sentences stay true.

## Check 6: §5 to §8

- **Predictions** cover the tests, both mutations, the byte check, both suites and verify/CI. Each is fixed before any run. The invalidators are stop conditions, and none can be satisfied by choosing after an outcome. The falsifications match the predictions. The one gap is the span comparator (D2).
- **§7 line by line:**
  - reopenNotices.ts: header 5 deletions + 10 insertions = 15; fifteen literals 30; three one-line doc comments 6; total 51.
  - saveProject.ts: two literals 4; bullet 2 + 4 = 6; total 10.
  - Test 2; reopen.mjs 4; admission-remediation.mjs 2.
  - Walkthrough: AH7's step and expected spans are on one line (2200) and AH8's on one (2201), so 4.
  - Total 73 without string 3.
  - The fourth span is one line (2187): +2, 75.
  - String 3: literal 2 + doc comment 6 deletions + n insertions, about 12 to 14.
  - Largest is about 89, at most 110, on 6 files. The ceiling holds in all four combinations.
- **§8:** each item is enforceable by a diff read, `git diff --name-only`, commit order, or the byte check. Item 4's one-line clause needs D2 for the script. Items 8 and 9 hold against the four-occurrence AH7 span and the two OBSERVED lines once D3 and D5 name them.

## Check 7: the fourth span

- **Is the Old once?** Yes. The sentence "The strings named below are the advisor's words (ADV-2026-11-23-36 item 3), as the words commit set them." occurs once in MANUAL-WALKTHROUGH.md (line 2187, Part AH). The span check at 77bfc335 found the same.
- **Do AH7 and AH8 make the architect's sentence true?** Yes. After §2.4:
  - AH7's step names the line beside the refusal as New 15 (the human's typed words) and S-8 (approved).
  - AH8's expected column names New 15.
  - So "except the line beside the refusal (R-ENG) and S-8, whose words the human typed or approved (rows AH7 and AH8)" is true. R-ENG is in AH7 and AH8, and S-8 is in AH7.
- **The sentence before it:** I read it as ADV-2026-12-14-05 item 1 does. "Every sentence in it" is the Part's own steps and expected outcomes. After the build those are still drafts in the architect's and advisor's words, including AH7's new expected sentence from ADV-2026-12-14-03 item 4. The quoted app lines are what the next sentence names. I give no Old or New.

## Check 8: posture

Posture (a) changes nothing: docs/09 (Security and Privacy) — the change is the text of shell string constants, comments, one test literal, two suite literals and walkthrough spans; no grant, network path, log or attribution changes.
Posture (b) changes nothing: ADR-019 and ADR-020 — no control-plane or data-plane code is in §7's files.
Posture (c) changes nothing: what the page may call — no Tauri command and no file under capabilities/ is in §7's files, and §8 item 3 blocks either.

## Findings

None is Correctness or Evidence, and none is the human's wording. All are the architect's form text: under the wording-blocks paragraph the worker applies the words below with no re-gate, and the PR body lists them. Each goes to the advisor in the appended amendment that ADV-2026-12-14-05 item 2 orders, before the build's first commit. Each Old below is found once in the form (`grep -c -F`, 1 each, rc 0).

**D1, Documentation: the counts (Header, Grounds; §1). Must fix before code. Class 3.**
- Header Grounds:
  - Old: `The piece changes eighteen lines the user is shown at a reopen and a save, most in the human's own words.`
  - New: `The piece changes seventeen strings the user is shown at a reopen and a save, eighteen if string 3's amendment lands (§0.2), most in the human's own words.`
  - Clause check: §0.1 has 17 New fences. "Shown at a reopen" covers the reopenNotices.ts places; "and a save" covers 23 and 25 in saveProject.ts. Sixteen are typed by the human and S-8 is approved. ADV-2026-12-14-03 item 1 says "the other seventeen".
- §1:
  - Old: `the sixteen literals of §0.1 hold their New byte for byte`
  - New: `the seventeen literals of §0.1 hold their New byte for byte`

**D2, Documentation: §4.4's byte check is not runnable as written for §2.3's spans or the unexported constants. Must fix before code.**
- No route yields a false PASS, which is why it is not Evidence. Class: the advisor's to name; it changes an instrument's words, which class 3 does not strictly fit.
- Old (the whole line): `1. It reads each changed constant's literal from its source line by the shape \`noticeText\` uses, parses it as JSON, and compares it byte for byte with the New read from its filed source. For 4 and 5, the comparison is with one space followed by the New.`
- New: `1. It reads each changed constant's literal by the shape of §0.1's Conventions: one line that holds \`const NAME = \` (after \`export \` where the constant is exported), one double-quoted literal and \`;\`, matched within that one line; a constant not found on one line is a failure. It parses the literal as JSON and compares it byte for byte with the New read from its filed source. For 4 and 5, the comparison is with one space followed by the New.`
- Old (the whole line): `2. It compares the literals of §2.3 the same way: New 15 in \`admission-remediation.mjs\`, and the spans in the test and in \`reopen.mjs\`.`
- New: `2. It reads the literals of §2.3. The const \`ENGINE_REFUSAL_NOTICE\` in \`admission-remediation.mjs\` is read by the shape of step 1 and compared byte for byte with New 15. The literal of the test's assertion whose message is "an empty list is not named", and the two \`text.includes\` literals of \`stepChanged\` in \`reopen.mjs\`, are each parsed as JSON and checked as spans: "how the data was opened" and "Differences in how the data was opened" each occur once in New 5 and in neither New 2 nor New 4, and "File differences: mtime." equals New 4 with \`{observed}\` replaced by \`mtime\`.`
- Clause check: unexported constants at reopenNotices.ts lines 34, 42, 43, 68, 69, 94, 116, 123. Each span is in New 5 once and absent from New 2 and New 4 (read above). `stepChanged`'s two `includes` lines are the §2.3 Olds.

**D3, Documentation: the AH7 expected span is in four rows (§2.4). Must fix before code. Class 3.**
- Old: `**AH7, expected column. Old span**, verbatim:`
- New: `**AH7, expected column. Old span**, verbatim; the same text stands in the expected column of rows AF6, AG6 and AI8 too, which stay, so only row AH7's occurrence changes:`
- Clause check: `grep -n -F` on that span gives lines 2135 (AF6), 2168 (AG6), 2200 (AH7) and 2247 (AI8).

**D4, Documentation: the code comments say the strings are "copied by script from the form" (§2.2, both whose-words comments). Must fix before code.**
- This contradicts §0.1's Filing ("The build copies each New from its filed source into the code by script") and §2.4. The bytes are equal either way; the comment states the wrong process.
- Old (in the reopenNotices.ts header New): `Each of these is copied by script from the form of the strings piece G-AD`
- New: `Each of these is copied by script from the filed source that the form of the strings piece G-AD names for it`
- Old (in the saveProject.ts bullet New): `approved with ADV-2026-12-06-14 item 4 and copied by script from the form of the strings piece G-AD`
- New: `approved with ADV-2026-12-06-14 item 4 and copied by script from the filed sources that the form of the strings piece G-AD names`
- Neither file wraps its comments to a fixed width (reopenNotices.ts line 7 is over 150 columns), so no reflow is forced.
- The other reading, for the advisor and not chosen: keep the comments and change §0.1's Filing to copy from the form's fences.
- This must be made consistent with ADV-2026-12-14-06's item 3 cite fix in the same header New.

**D5, Documentation: the C-A8 comment (§2.5). Must fix before code. Class 3.**
- Old: `It holds S19's Old cut to its first 38 characters and an ellipsis.`
- New: `It holds S19's Old cut to its first 37 characters and an ellipsis. A second line under it, "OBSERVED AT 05bca4e0…" (2026-12-13), holds S19's Old cut to its first 24 characters; it stays as well.`
- Clause check: line 522 holds 'The saved view was not applied: it wa…', which is 37 bytes before the ellipsis (`wc -c`). Line 523 holds 'The saved view was not a', which is 24.

**Notes, no finding.**
- KNOWN-LIMITATIONS.md line 553's paraphrase "a line says that a save of it will be refused" stays true of New 10.
- The broader search for Old fragments in product files (24 fragments; state, governance, site and spikes left out) found no place that §2 does not name. Its extra hits (kernel/src/main.rs, kernel/src/project/mod.rs, protocol/skp/SKP-V0.md) are the kernel's own texts.
- No saveProject or reopen unit test asserts a changed string's words.

## Files read

Whole:
- governance/forms/frontends/G-AD-PART-AD-STRINGS-PREREGISTRATION.md
- frontends/shell/src/project/reopenNotices.ts
- frontends/shell/src/project/saveProject.ts
- frontends/shell/src/project/reopenNotices.test.ts
- state/directives/2026-12-14-advisor-ruling-adv-2026-12-14-05-…md
- state/directives/2026-12-14-advisor-ruling-adv-2026-12-14-03-…md
- state/directives/2026-12-13-advisor-ruling-adv-2026-12-13-28-…md (whole; items 1, 3 and 5 used)
- state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-40-…md (whole; items 3 to 6 used)
- state/directives/2026-12-05-the-humans-answers-at-the-sitting-of-2026-12-05-part-ad.md
- state/directives/2026-12-06-the-humans-message-for-string-15-of-adv-2026-12-06-14-other-words.md
- state/consults/2026-12-06-advisor-draft-adv-2026-12-06-14-…md
- state/consults/2026-12-11-advisor-draft-adv-2026-12-11-01-…md
- state/consults/2026-12-14-advisor-draft-adv-2026-12-14-02-…md
- state/consults/2026-12-14-g-ad-the-part-ad-strings-the-span-check-at-the-forms-commit-77bfc335-by-the-custodians-script.md

In part:
- docs/PREREGISTRATION-TEMPLATE.md: §10 classes and the Round 25 additions.
- docs/09_Security_and_Privacy.md: the first 5 lines.
- frontends/shell/package.json: lines 1 to 60.
- frontends/shell/e2e/reopen.mjs: lines 1 to 135, 255 to 273, 348 to 366, 389 to 413 and 500 to 554.
- frontends/shell/e2e/admission-remediation.mjs: lines 95 to 106 and grep lines.
- frontends/shell/e2e/lib.mjs: `storeForLaunch` through `launchEnv`, lines 125 to 140, 255 to 335, `stopSession`.
- frontends/shell/e2e/README.md: lines 11 to 24, 874 to 889, 912 to 919, 937 to 978.
- frontends/shell/MANUAL-WALKTHROUGH.md: lines 2185 to 2226.
- frontends/shell/src/App.conditions.test.tsx: lines 515 to 560.
- frontends/shell/src/project/saveProject.test.ts: lines 45 to 60 and 144 to 175.
- frontends/shell/src/project/openProject.ts: grep lines only.
- state/drafts/2026-12-05-part-ad-seventeen-strings-full-form-architect-draft.md: grep counts and lines 56 and 136 only.

REPORT PATH: state/consults/gates/2026-12-14-strings-g-ad-part-ad-seventeen-strings-form-gate-reviewer.md

No call was refused.
