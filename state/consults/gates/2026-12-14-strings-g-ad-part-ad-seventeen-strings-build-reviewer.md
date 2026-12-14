# G-AD, the Part AD strings: the reviewer's build gate at 525fa076

*Filed by the custodian. The report of the reviewer's build gate of G-AD, attempt 2 (its form gate was attempt 1), the second start under ADV-2026-12-14-09 (the first stopped on a refused call with no verdict, and is filed apart with no row), at the build head 525fa076, draft PR 412 (node:strings-g-ad-part-ad-seventeen-strings@build-gate-reviewer). By the facts script its first call was at 2026-12-14T15:04:57.480Z and its last at 2026-12-14T15:13:08.794Z, on claude-opus-5-5 alone, its calls Bash 64, Read 28, Grep 2, SubagentHandback 1; its 32 entries the facts script lists as in the main checkout are all by the shell's starting folder only (via cwd), none naming a main path. Received before 2026-12-14T15:14:11Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (19367 bytes, sha256 fbb95fb87a1f37e608cf9eabb12fde919dd53f078845ffdbd02febc3552a6ad5). Nothing is changed.*

*Gate-log row 1119 (state/gate-log.json).*

---

G-AD BUILD AT 525fa076fbcc25e18b0c53b1c45a5ac485150a9a, REVIEWER: PASS WITH NOTES; constants byte-equal: 16 of 16; comments and spans byte-equal: 8 of 8; clauses untrue: 0; 6 files, 39 added, 32 removed; M-AD1 and M-AD2 as the form: yes; posture: docs/09 changes nothing, ADR-019/020 changes nothing, page calls changes nothing; findings: 4, of which before the merge: 4; cut/strings-g-ad-part-ad-seventeen-strings @ 525fa076fbcc25e18b0c53b1c45a5ac485150a9a

Verdict by AUTONOMY §22: Correctness: none. Evidence: none. Documentation: 4 findings (13 below). All four are words only, and each must be fixed before the merge. None blocks.

Preflight (r-02-preflight.out, exit 0): rev-parse HEAD printed H; ls-remote printed H for refs/heads/cut/strings-g-ad-part-ad-seventeen-strings; porcelain was empty (rc 0). r-01-preflight.out is from the first start and was left untouched.

## 1. The byte check, my own (r-12-bytecheck.mjs, output r-13-bytecheck.out, exit 0, 128 pass, 0 fail)
- **How it reads each New.** Every New is read afresh at D:/wt/gad from its filed source:
  - source A, the text after "N: ";
  - the string-15 message, the text after "For string 15 I want instead: ";
  - ADV-2026-12-11-01 draft item 3, the second line that begins "   The project was not opened", without its indent. Finding 4 covers this pointer.

  Each of the form's §0.1 New fences equals its filed source byte for byte (16 of 16).
- **Step 1 (Amendment 4 shape).** Each constant is matched as one line `^(export )?const NAME = "<literal>";$`, required once, and JSON-parsed. All 16 equal their New, and strings 4 and 5 equal one space plus the New. **16 of 16.** No literal holds an escape. Each New keeps every placeholder of its Old, once.
- **U+2019.** Strings 7 and 9 each hold one, equal to their New, and the Old at B held none. The file totals are reopenNotices.ts 0 at B and 2 at H, saveProject.ts 0 and 0, walkthrough 0 and 0. None was lost or added elsewhere.
- **Step 2.**
  - admission-remediation.mjs `ENGINE_REFUSAL_NOTICE`, read by the step 1 shape, equals New 15.
  - Exactly one assertion carries the message "an empty list is not named". Its literal, JSON-parsed, is "how the data was opened", which occurs once in New 5 and in neither New 2 nor New 4.
  - `stepChanged` holds exactly two `text.includes` literals. "File differences: mtime." equals New 4 with `{observed}` set to `mtime`. "Differences in how the data was opened" occurs once in New 5 and in neither New 2 nor New 4.
- **Step 3.** I took `noticeText`'s regex from reopen.mjs itself. It matches `OPEN_ELSEWHERE_OWN_NOTICE` at H and parses to New 1.
- **Step 4.** New 15 stands, quoted, in AH7 and in AH8, and New S-8 stands, quoted, in AH7. All are byte-equal to their sources.
- **Strings 3 and 19.** The `RELINKED_FILE` and `WORKSPACE_TEXT` lines are the same at H as at B.

## 2. Comments and spans, byte for byte (same script and output): 8 of 8
- **The header.** The §2.2 fence with Amendment 1's two spans applied (each applied once) stands once at H. The form's spans and those of ADV-2026-12-14-08 item 3 agree.
- **The R-ENG and S-8 doc comments.** Each New stands once at H, and each Old stood once at B.
- **The saveProject.ts bullet.** The §2.2 fence with Amendment 3 item 1 applied stands once at H.
- **The walkthrough spans.**
  - Row AH7 at H equals row AH7 at B with the step span and the expected span replaced.
  - Row AH8 at H equals B's row with its one span replaced.
  - The fourth span stood once at B and stands once at H. Amendment 2's New equals the fence of ADV-2026-12-14-05 item 1, and §2.4's advisor sentence equals the fence of ADV-2026-12-14-03 item 4.
  - Rows AF6, AG6 and AI8 are unchanged and still hold the shared expected text.
- **Whole files.** All six files at H equal their B blobs with only these replacements applied:
  - reopenNotices.ts: the header, the two doc comments and the fourteen literals;
  - saveProject.ts: the bullet and the two literals;
  - the test: its one literal;
  - reopen.mjs: its two literals;
  - admission-remediation.mjs: its one literal;
  - the walkthrough: its four spans.

## 3. Each clause against the code at H (r-14 to r-22, r-32, r-33, r-36)
All clauses are true. None is untrue, and invalidator 1 is not met.
- **1.**
  - "already open in this window": true. `reopenRefusalPlace` in openProject.ts gives S9-own only when the refusal's `project` equals `heldProject`.
  - "It was left unchanged": true. In `Projects::open_project` (kernel/src/project/mod.rs), `ProjectLock::try_lock` refuses `OpenElsewhere` before any write: the folders, copy and lineage writes all come after the lock.
- **2.**
  - "opened with the current data": true. `data_at` resolves the path as it is now.
  - "The data differs … saved.{parts}": true. `reopenApply` pushes S10 only for a non-empty check without a re-link.
- **4 and 5.** True. `partsOf` fills `{observed}` and `{admission}` from the check's lists, and the joining space is kept in the literal.
- **6.** "not found at its recorded location on this machine: {file_name}": true. `data_at` returns `Data::NotFound(name)` from the machine store's path, and `fileNotFoundNotice` fills it.
- **6 and 7.** "Choose the data file to reconnect it to the project": true. `RELINK_CHOICE` "Choose the data file…" sits in AdmissionPanel.tsx beside `fileNotFoundNotice`.
- **7.** True. `data_at` returns `NotFound(None)` when there is no locations document or no entry.
- **9, all three clauses.** True. In `read_lineage` (kernel/src/session_history.rs), `NotTheRecordedOne` covers the folder file or the previous file on a hash or step mismatch, and such a file's lines are never returned. `lineagePlaces` pushes S16 for either.
- **10.**
  - "cannot preserve": true. `Projects::save` writes `lineage: Lineage::NotKept`.
  - "You cannot save this project in this version": true. A later save of a file whose lineage is not `NotKept` returns `SaveFailure::LineageNotKept`.
- **12.** Both clauses true. `view_state` returns `SavedInAnotherSpace` (the "no space" case included); `reopenApply` pushes S19 when the state is not `applies` and returns `view` null, so the fit runs.
- **15.**
  - Sentence 1 is the refused outcome of `admitProject`.
  - "Any statements about the data came from the project file": true. `OpenProjectRequest` (protocol/skp/src/v0/commands.rs) has no claim member, only `set_aside_file_id`, a choice that is never recorded.
  - "None were entered in this window": true. R-ENG shows only when `options.setAsideFileId !== true` (`admitProject`).
- **S-8.**
  - Sentences 1 and 2: true, as for 15.
  - Sentence 3: true. S-8 is given only when the place is R-ENG and `setAsideFileId === true`, and `chosenOptions` in AdmissionPanel.tsx (the choice's click) is its only setter.
- **18.**
  - Sentence 1: true. A panic maps to `open_project_panicked` (src-tauri commands.rs), which takes S-PANIC.
  - Sentence 2: true as hedged (D-2).
- **20.** All three clauses true. `readStyleDocument` sets `colourByNotRestored` when the column is not among the offered `columns` and applies the rest. A save sends the style shown (draft read; I did not re-read `handleSaveProject`).
- **21.** All three clauses true. The reader returns null, `DEFAULT_STYLE_STATE` is applied, and "If you save now" holds at "now".
- **23.** True. `resolver::judge` returns `only(Why::ThroughLink)` when the data is reached through a link, which is machine-recorded only (`project_relative_of`).
- **25.** True. `Projects::save` refuses a first save when `symlink_metadata(project.spatial)` succeeds (D-4 is declared).
- **Placeholders.** Each is kept once (step 1).
- **The header comment.**
  - The list of S9-own, S10, the two parts, S11, S11-none, S16, S17, S19, S-PANIC, O-18 and W-STYLE maps to strings 1, 2, 4, 5, 6, 7, 9, 10, 12, 18, 20 and 21. All are in source A, and ADV-2026-12-06-14 item 4 keeps the joining space: true.
  - R-ENG and S-8: true, by the filed records.
  - "S12's words are named in its own doc comment": true (ADV-2026-11-22-44 item 2).
  - R-CODE locator: true (ADV-2026-11-22-44 item 3).
  - "the rest from ADV-2026-11-20-05 item 2": carried from main's header. I cannot prove it beyond main's own claim, and the form says the same.
- **The R-ENG and S-8 doc comments.** Every clause is true against `reopenRefusalPlace` and `admitProject`. `SET_ASIDE_REFUSAL_NOTICE` is imported by openProject.ts alone among product files.
- **The saveProject.ts bullet.** True. The other strings carry no other provenance in the file.
- **The walkthrough spans.**
  - AH6's reopen carries no choice, so R-ENG shows.
  - S-8 is not reached, because after the click the reopen is admitted.
  - "other than a cancel" is from `reopenRefusalPlace`.
  - AH8 clicks nothing, so R-ENG shows.
  - Fourth span: S-1, S-2, S-3 and S-5 are the advisor's, and R-ENG and S-8 are the human's typed or approved words.
  - I read the sentence before the fourth span as ADV-2026-12-14-05 item 1 does, so nothing goes to the advisor.

## 4. Strings 3 and 19 out
`RELINKED_FILE`, the W-TEXT literal (`WORKSPACE_TEXT`) and both doc comments are the same at H as at B. The literal lines are checked in r-13; the doc comments are proved by the whole-file reconstruction of reopenNotices.ts in r-13.

## 5. The ceiling (r-03-numstat.out, exit 0)
- Exactly §7's six files changed:
  - MANUAL-WALKTHROUGH.md 3/3;
  - admission-remediation.mjs 1/1;
  - reopen.mjs 2/2;
  - reopenNotices.test.ts 1/1;
  - reopenNotices.ts 26/21;
  - saveProject.ts 6/4.
- 39 added and 32 removed make 71, within 110. The merge base equals B (r-30).
- numstat.txt is right. The worker report's first-line "+45/-26" is wrong, though its total of 71 and its per-file NUMSTAT line are right (finding 1). round.diff is byte-identical to my own diff (r-04, cmp 0).

## 6. Declared unchanged and §8 item 3
None changed. No builder, routing, `admitProject`, `hiddenTextMembers`, `timed`, `saveTimeText`, saver branch, condition, command or capability changed (the r-13 whole-file reconstructions). openProject.ts, src-tauri, kernel, engine, protocol and docs are not in the diff (r-35).

## 7. The places
Every hunk is a §2 place: the whole-file equality in r-13 leaves no other byte. The §2.5 places are unchanged, among them App.conditions.test.tsx (not in the diff) and the doc comment above string 23 (inside the reopenNotices.ts and saveProject.ts reconstructions).

How I read the doc comment above string 23: it is a description of the condition, `project_relative: "through-link"`, and of its consequence. It holds no quotation marks and is true of `judge`. I do not read it as a quotation of the old line, so invalidator 3 is not met.

## 8. The tests and the mutations (r-24, r-25, r-09, r-10, r-11)
- **The test change.** The §2.3 literal is the only test change (the whole-file test check in r-13), and no test file was added.
- **M-AD1 (w-12-m-ad1.log, rc 1).** Only `the changed-file notice names each component` fails, at the line "AssertionError: an empty list is not named: expected 'The project opened with the current d…' not to contain 'how the data was opened'" (verbatim from the log). The other three tests are green ("Tests  1 failed | 3 passed (4)", verbatim).
- **M-AD2 (w-12-m-ad2.log, rc 0).** "Tests  4 passed (4)" (verbatim).
- **The mutation script.** w-12-mutations.mjs applies exactly the form's edits, anchored once each, and restores in `finally`. The sha256 values are the same before and after, and both equal H's blobs and the worktree files (r-25). The runs were at 15:56, after the commit at 15:43:01+01:00.
- **vitest and verify.**
  - w-09: 2 files and 11 tests passed, rc 0.
  - w-10: Test Files 141 passed, Tests 1762 passed; the node:test blocks end "tests 23 / pass 23 / fail 0"; rc 0.
  - Both logs predate the commit and name no commit id (finding 3). CI at H ran the shell's typecheck, build and vitest green (item 10).
- **The worker's byte check.**
  - w-07 failed on S-8 alone. Its script filtered the whole draft for lines beginning "   The project was not opened" and took the second, which is New 15's line, not S-8's.
  - w-07b restricts the filter to item 3 and passes. The report's account holds.
  - Note: in w-07, step 4's "New S-8 inside AH7" check passed vacuously, because it was comparing New 15. Only w-07b's step 4 is a valid check.
- **The worker's texts scripts.**
  - w-02 wrote the News and stopped with "FAIL: no line /^  Old, verbatim from the file at the read commit \(the header/" (verbatim).
  - w-02b is byte-identical to w-02 and has no output file.
  - w-02c drops that one anchor line and passes; its output equals w-02d's.
  - w-02d adds writing of the o*.txt Olds.

  The departure that follows: the report names only w-02d and omits w-02's failed run and the w-02b re-run (finding 2). The build is not affected: w-04-change.mjs reads only the w-02d texts, and my check reads every New afresh.
- **`verify-mutation`.** No record calls a `verify-mutation` run an observation: zero matches in the worker report, the commit message and the PR body (r-30).

## 9. The e2e README
It is unchanged in the diff and out of the piece. No sentence is made untrue:
- R4 is "with S9's own-window place";
- E-CHANGED, "the notice names `mtime` alone", still holds with "File differences: mtime.";
- TEXTID-C1 still "compares the line with a copy of it".

Invalidator 4 is not met (r-28, r-29).

## 10. CI (r-26-prchecks.out, exit 0; r-27-runs.out, exit 0)
PR 412 is a draft at head H. Every check passes, and every run's headSha is H:
- every commit is signed off: pass;
- no profile path in the range: pass;
- ported-notices: pass twice (push and pull_request);
- tauri build (NSIS, build-only, no signing): pass twice;
- typecheck · build · vitest · cargo test: pass twice.

## 11. Block-on-sight (§8)
None seen. The span check at the form's commit 77bfc335 is filed, the form gates are filed, and Amendments 1 to 4 are at B, H's parent.

## 12. Posture (§9)
- (a) What docs/09 (Security and Privacy) covers: changes nothing.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- (c) What the page is allowed to call, the app's commands and the files under `capabilities/`: changes nothing. No src-tauri path is in the diff.

## 13. Findings
1. **The +45/-26 split.** The worker report's first line gives +45/-26, but numstat gives 39 added and 32 removed (the total of 71 is right). The report is in D:/wt-data/gad-g1-1214/ref/worker-report.md and will be filed at state/consults/gates/2026-12-14-strings-g-ad-part-ad-seventeen-strings-build-worker-report.md.
   - Class: Documentation. Must fix before the merge: yes. Words only: yes.
   - Fix: the closing amendment cites numstat, 39 and 32. The PR body already does.
2. **Unreported texts scripts.** The worker report omits its texts scripts w-02, w-02b and w-02c, and w-02's failed run.
   - Class: Documentation. Must fix before the merge: yes. Words only: yes.
   - Fix: one line in the PR body naming the three scripts and w-02's failure.
3. **The PR body's "Checks" bullet.** It says "by the worker's report, run on the tree 525fa076 holds". The report does not say this; w-09 (start 15:25:27) and w-10 (15:42) predate the commit (15:43:01 +01:00) and carry no commit id.
   - Class: Documentation. Must fix before the merge: yes. Words only: yes. Not the human's wording.
   - Replacement words for the lead-in, mine: "**Checks**, by the worker's report, run on the working tree before the commit (the logs carry no commit id; the commit's time, 15:43:01 +01:00, follows them), and CI at 525fa076, where the shell's typecheck, build and vitest ran green on push and on pull_request:"
   - Each clause checked:
     - "logs carry no commit id": w-09 and w-10 hold none.
     - "commit's time follows them": `git log` gives 2026-12-14T15:43:01+01:00; w-10's mtime is 15:42 and w-09 starts at 15:25:27.
     - "CI at 525fa076 … green": runs 49315161069 (push) and 49315955673 (pull_request), headSha H, success.
4. **The S-8 source pointer.** Form §0.1 points to S-8's New as "ADV-2026-12-11-01 item 3, its second indented paragraph". Read literally, item 3's second indented paragraph is "It merges as it stands…". The New is the draft's line 27, the second quoted line. The form's fence and the code are byte-equal to line 27, so the bytes are right; only the pointer is ambiguous.
   - Class: Documentation. Must fix before the merge: yes. Words only: yes.
   - Fix: one reference in the closing amendment: `state/consults/2026-12-11-advisor-draft-adv-2026-12-11-01-for-the-humans-approval-string-15-and-text-id-pr-400-not-the-humans-words.md` line 27 @ 3d57414bca60 sha256:288d7341bc1789c876b3bb870ebae68e3dd7d8f5b85dc6b93ce7adbcbcf36c52 (r-37, exit 0).

## Files read
- **In D:/wt/gad:**
  - the form, whole;
  - source A;
  - the string-15 message;
  - the ADV-2026-12-11-01 draft;
  - ADV-2026-12-14-05, ADV-2026-12-14-08 and ADV-2026-12-14-03 (by script);
  - the ADV-2026-12-06-14 draft, from "1. **My numbers in Part AD.**" through item 3, plus a grep;
  - the six changed files at H, by script, and at B through git show;
  - openProject.ts, `admitProject` through `reopenApply`;
  - style/document.ts, `readStyleDocument`;
  - kernel/src/project/mod.rs: `ViewState`, `view_state`, `data_at`, `Projects::save`'s first-save and lineage checks, `open_project` up to the data path, `project_relative_of`;
  - kernel/src/session_history.rs, `read_lineage`;
  - kernel/src/project/resolver.rs, `judge` (by grep);
  - protocol/skp/src/v0/commands.rs, `OpenProjectRequest`;
  - frontends/shell/package.json, the verify script;
  - frontends/shell/e2e/README.md, the reopen and TEXTID-C1 entries;
  - greps of AdmissionPanel.tsx, admitDataset.ts, client.ts, RowPositionChoice.tsx and src-tauri commands.rs;
  - the ls-files list of state/consults;
  - the docs listing and the head of docs/09.
- **In D:/wt-data/gad-g1-1214/ref:** worker-report.md, round.diff, numstat.txt, SIZES.txt.
- **In D:/wt-data/gad-1214/w:**
  - w-02-texts.out, w-02c-texts.out and w-02d-texts.out;
  - w-02, w-02b, w-02c and w-02d texts scripts, compared by diff;
  - w-04-change.mjs and w-06-change.out;
  - w-07-bytecheck.out, w-07b-bytecheck.out, and the diff of the two scripts;
  - w-09-vitest.log, w-10-verify.log (grep and tail), w-11-msg.txt;
  - w-12-mutations.mjs, w-12-mutations.log, w-12-m-ad1.log and w-12-m-ad2.log;
  - the folder listing and the texts listing.

  I opened no m-* file.
- **gh, read-only:** `pr checks 412`, `pr view 412` (head and body) and `run view` for six runs.

## Paths needed and not given
None.

## Departures from the brief
- I gave `gh pr checks 412` the flag `--repo` set to the origin URL of D:/wt/gad, so the repository was not resolved from the shell's start folder, which is the main checkout.
- I made two read-only gh calls beyond the brief: `pr view` and `run view`. They confirm the PR's head and the runs' commits and read the PR body.
- The first line ends with the branch @ commit, which Round 25 item 2 requires beside the verdict.
- I read kernel, protocol and state files in D:/wt/gad, which the brief allows.
- I ran no test, build or install, and made no write outside D:/wt-data/gad-g1-1214/rv.

REPORT PATH: state/consults/gates/2026-12-14-strings-g-ad-part-ad-seventeen-strings-build-reviewer.md

No call was refused.
