# The strings piece G-N2 (N3 to N6 and the Extent row at A3): the reviewer's second reading of the build at e690db92: PASS WITH NOTES, with its closing note at 0d7e4ebf

*Filed by the custodian. The reviewer's second reading (Opus) of the build e690db923ad928abeed27efdb3837d8402e7a178 on the branch cut/strings-g-n2-n2-to-n6-and-the-extent-row (draft PR 421), narrow, under ADV-2026-12-15-08 item 4 (`state/directives/2026-12-15-advisor-ruling-adv-2026-12-15-08-g-n2-n2-leaves-the-piece-the-other-five-go-on-a-class-5-amendment-first-n2-to-the-human.md`) and the form `governance/forms/frontends/G-N2-N2-TO-N6-AND-THE-EXTENT-ROW-PREREGISTRATION.md` (§9). By the facts script, over both its runs (the reading and the closing note), its first call was at 2026-12-15T10:05:17.935Z and its last at 2026-12-15T10:20:30.058Z, on claude-opus-5-5 alone, its calls Bash 24, Read 36, Grep 6, SubagentHandback 3; the script lists calls naming the main checkout: {"cwd":12} (by the working folder alone). The reading was received before 2026-12-15T10:09:56Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (12055 bytes, sha256 cb8a11f4a30d8352016c6b8ff93387b83acdf656e9aebe394862a310f4f9f1e4). Its finding 1 (W11 leaves out the open-dataset-closed clause, words only) went to the advisor with the other gate's; the advisor's ADV-2026-12-15-12 (`state/directives/2026-12-15-advisor-ruling-adv-2026-12-15-12-g-n2-w11-takes-both-findings-in-one-span-of-the-advisors-each-gate-asked-once.md`) gave W11 a span of its own, put in at 0d7e4ebf57203fd4ed449fddfa116f82333af8fe (`state/consults/gates/2026-12-15-strings-g-n2-n2-to-n6-and-the-extent-row-w11-three-clauses-worker-report.md`). Below the second rule, the closing note ADV-2026-12-15-12 item 2 asks for, no new attempt: received before 2026-12-15T10:21:03Z and saved the same way (4327 bytes, sha256 4b5f1ac2bed8b5b91c3b08fc986a4c8bac2eae434448c1881e691c0cc784756e).*

---

G-N2 BUILD AT e690db923ad928abeed27efdb3837d8402e7a178, REVIEWER, SECOND READING: PASS WITH NOTES; N2 findings left with N2: all; what stays depended on N2: none; W11 true: yes; 10 files, 66 lines of 130; CI: 2 pending; posture: docs/09 changes nothing, ADR-019/020 changes nothing, page calls changes nothing; findings: 1, of which before the merge: 1 — cut/strings-g-n2-n2-to-n6-and-the-extent-row @ e690db923ad928abeed27efdb3837d8402e7a178

**Why PASS WITH NOTES.** There are no Correctness or Evidence findings. Finding 1 is a Documentation finding, so it does not block. Two CI jobs were still running when ci.txt was read; that is a condition for the merge, not a finding.

Preflight (r-02-git.txt, exit 0):
- HEAD is e690db92, and its only parent is 3dc446a6.
- The merge base with origin/main is a4e3b2ff.
- The remote branch is at e690db92, and the porcelain is empty.

## 1. My N2 findings

My first report had two findings. Only finding 1 concerned N2 and D-1, and it left with N2. The checks that served N2 inside the gate left with it too.

- **Finding 1 (D-1, cannot say) left.**
  - Its place was the N2 New in `frontends/shell/src/feature/OpenDuringExportAsk.tsx`, read against App.tsx's `confirmOpen`, `handleExportRunning` and `answerOpenAsk`.
  - At e690 that file is blob 0959c22c, which is its blob at the base a4e3b2ff (r-02; check.log agrees).
  - The `<p>` holds the base's `[P6 placeholder]` line again, and the doc comment again says the line is a P6 placeholder. The N2 New is gone.
  - No N2 New fragment is anywhere in the tree at e690 outside state/, governance/ and site/ (r-10, git grep rc=1).
  - The edge is still there in the base's placeholder ("An export of the open dataset is still running"), as D-1 said the old words carried it. It is now held by ADV-2026-12-15-09 and the proposed node of item 7, not by this piece.
- **The N2 parts of my first report left as well:**
  - §2's N2 clauses (a) to (e) and §3's D-1 analysis: their object, the N2 New, is gone.
  - §6's OpenDuringExportAsk comment check: the comment is back to the base.
  - §10's M-N2 and RB12a's added assertion: `frontends/shell/src/App.selection.test.tsx` is blob ff294e51, equal to the base. The assertion and its RECORDED MUTATION line are removed (commit.diff).
  - §1's N2 count of 312 in the byte check.
- **Finding 2 was not about N2.** It was the worker report's +61/−15 against a numstat of +54/−22. Under ADV-2026-12-15-08 item 4 it closes on the figures recounted at the new head (section 4).

## 2. What stays, and N2: none depended on it

- **The ten files that stay.** I searched them at e690 for "N2", "OpenDuringExport", "open-during-export", "M-N2" and "D-1" (r-10).
  - The only hits are `App.command.test.tsx`'s two `.open-during-export-ask` checks in "RC8 case b".
  - Those lines are at the base already (lines 318 and 322 there) and outside the piece's hunks (r-11).
  - The class name they read was never changed by the piece: the 3dc446a6 diff of the ask file touched only the comment and the `<p>` text (r-11).
- **N3, N4, N5, N6, the Extent row and their comments.** None of their hunks names N2 or the ask (r-10).
  - The ToolSwitch comment cites ADV-2026-12-06-14 item 4 for N3 alone.
- **Tests and mutations.** Per §4.4, no stay-green or must-fail test of M-N3, M-N4, M-N5, M-N6 or M-EXT is in `App.selection.test.tsx`. Their target files' blobs are unchanged from 3dc446a6 (check.log's whole-tree compare), so the mutation records made at 3dc446a6 still stand on those blobs.
- **AB11.** Its New names only N4, and it is unchanged by the commit: the walkthrough's only line that differs from 3dc446a6 is W11, line 1886 (r-04).
- **W11's New.** Its N3 sentence reads ToolSwitch's `TOOLS`, which is unchanged.

## 3. The commit: it does what Amendment 3 and item 2 say, and nothing else; W11 is true clause by clause

- **One commit, three paths.**
  - The paths are the walkthrough, `App.selection.test.tsx` and `OpenDuringExportAsk.tsx` (r-02 name-status).
  - The custodian's whole-tree compare over 5886 paths names the same three (check.log, CHECK-OK).
  - The two code files equal their base blobs (r-02).
- **W11's span.**
  - The ruling's fence equals Amendment 3's fence: 371 bytes, sha256 22767030…0d1b (r-08).
  - In the W11 row at e690, the text between "are read again here. " and the row's closing full stop equals that fence, and it occurs once in the file (r-04).
  - My own whole-file check (r-13, exit 0): 3dc446a6's walkthrough with the old span replaced by the fence equals e690's walkthrough byte for byte. The old span (154 bytes, sha256 dc29bee8…92e7) occurs once, at byte 333838, and there is no CR.
  - The spans' hashes equal check.log's.
- **W11's New, each clause against the code at e690:**
  - "the ask's still-running clause (untrue once the run ends while the ask stands)": **true.**
    - In App.tsx `handleExportRunning`, `report.ended.then` deletes the run from `exportRunsRef`. It touches neither `askRef` nor `asking`, so the ask stays up and still reads "is still running".
    - Ordinary use reaches this: an export ends while a person reads the ask.
  - "the ask's new-dataset-opened clause (untrue for a refused open)": **true.**
    - `answerOpenAsk(true)` answers the ask's promise. Then AdmissionPanel.tsx `runAdmitPath` sets `kind: "refused"` on a refused outcome and calls `onAdmitted` only for an admitted one.
    - A refused open is ordinary use.
  - "Two [P6 placeholder] strings are untrue in ordinary use": the two named are true. Counting clauses of the one ask line as "strings" is the base row's own usage (the base said "Three …", r-10/r-11), so it is not new.
  - "The tool switch's two click lines carry the replacement words the human said yes to at the sitting of 2026-12-05 (N3), with no mark": **true.** ToolSwitch.tsx `TOOLS` holds both click lines with no mark (r-10), unchanged from 3dc446a6, where my first reading matched them to the sitting script.
  - The rest of the row is unchanged.
- **One omission (finding 1).** The ask's third clause, "the open dataset is closed once the export has ended", is also untrue for a refused open, and W11 does not list it.
  - The view's consumer leaves the old resource only on `resource.admitted` (workspaceState.ts `admit`, reached from `handleAdmitted`).
  - `selectClosable` closes only a resource with no consumer left.
  - So on a refused open the old resource keeps its view and is not closed.
  - The base row left this out too, so it is not a regression.

## 4. The count (closes the count finding)

From numstat-base.txt, which my own `git diff --numstat a4e3b2ff e690db92` in r-02 matches:
- 10 files, all among §7's twelve; the two N2 files are no longer in the diff.
- +47 −19 = **66 lines, within 130.**
- The worker's report (+47/−19 over 10; +4/−8 over 3 against 3dc446a6) agrees.
- My first report's finding 2 is closed on these figures (ADV-2026-12-15-08 item 4).

## 5. CI at e690 (ci.txt, read by the custodian at 2026-12-15T10:04:32Z)

- **Completed success:** Rust fmt, Exposure scan, DCO sign-off, Ported notices (two runs), Governance CI, and Product CI — shell (two runs).
- **Product CI — Rust workspace (run 49511754135) was in progress:**
  - ubuntu-24.04 L1: success;
  - macos-latest L1: in progress;
  - windows-latest cargo test: in progress.
- **Nothing failed.** The shell run's success covers the two restored files' tests at e690.
- **The two pending jobs.** No Rust file changed between 3dc446a6 and e690 (r-02). Both jobs still have to finish green before the merge.

## 6. Posture

- (a) docs/09: **changes nothing.**
- (b) How the data plane admits a consumer (ADR-019, ADR-020): **changes nothing.**
- (c) What the page may call (the app's commands and the files under `capabilities/`): **changes nothing.**

The commit only takes away: it touches one walkthrough row, one test file and one component's JSX text and comment. The piece's posture at 3dc446a6 was "changes nothing" on all three, and the commit narrows that piece.

## 7. Verdict: PASS WITH NOTES

1. **W11's New omits a third clause of the ask that is untrue in ordinary use.**
   - Place: `frontends/shell/MANUAL-WALKTHROUGH.md`, row W11, the expected column.
   - Defect: "the open dataset is closed once the export has ended" is untrue for a refused open, and W11 does not list it.
   - Class: Documentation. It is not a claim of a guarantee, a limit or a measurement, and it is not a quote of the human.
   - Before the merge: yes, under the proportional-gates rule.
   - Words only: yes.
   - **The words are the advisor's, not the human's.** ADV-2026-12-15-08 item 3 fixed them, so the worker may not apply other words; this goes to the advisor.
   - Words offered, for the advisor's decision:
     > Three [P6 placeholder] strings are untrue in ordinary use and are to be read at this sitting: the ask's still-running clause (untrue once the run ends while the ask stands), the ask's new-dataset-opened clause and its open-dataset-closed clause (each untrue for a refused open). The tool switch's two click lines carry the replacement words the human said yes to at the sitting of 2026-12-05 (N3), with no mark
   - Clause check of those words:
     - still-running: `handleExportRunning`'s `ended.then` leaves `askRef` and `asking` untouched.
     - new-dataset-opened: `runAdmitPath` never calls `onAdmitted` on a refused outcome.
     - open-dataset-closed: the view consumer moves off the old resource only in `resource.admitted`, and `selectClosable` needs zero consumers.
     - N3 sentence: as in section 3.
   - These are W11's words, not N2's (item 5 forbids other words for N2 only).
   - If the advisor accepts the row as it stands, the omission should be recorded with the held N2 (ADV-2026-12-15-09 or the item 7 node).

Merge condition, not a finding: the two pending Rust jobs (macos-latest L1, windows-latest) finish green.

## Every file read

**In D:/wt-data/gn2-g2-1215/ref:** adv-08.md, form.md (§7, §8, §9, §4, §5 and Amendments 1 to 3, by Read; headings by grep), first-report-reviewer.md, commit.diff, numstat-base.txt, check.mjs, check.log, ci.txt and worker-report.md. I did not open first-report-architect.md.

**In D:/wt/gn2, at e690 (read only):**
- frontends/shell/src/feature/OpenDuringExportAsk.tsx, whole;
- frontends/shell/src/App.tsx, lines 1360 to 1449 and by grep;
- frontends/shell/src/admission/AdmissionPanel.tsx, by grep;
- frontends/shell/src/workspace/workspaceState.ts, by grep;
- frontends/shell/src/feature/ToolSwitch.tsx, by grep;
- the walkthrough's W11 and AB11 rows;
- App.command.test.tsx's diff against the base;
- by git: show, diff, grep, rev-parse, rev-list, merge-base and status.

**Scripts and outputs,** in D:/wt-data/gn2-g2-1215/rv:
- r-01: the form's headings;
- r-02: git facts;
- r-03 → r-04: W11 span and fence, exit 1 (see departures);
- r-05 → r-06: debugging r-03;
- r-07 → r-08: the form's Amendment 3 fence against the ruling's fence, and the old span's hash;
- r-09: grep of the close and admission paths;
- r-10: the N2 dependence search;
- r-11: the command test's diff and the ask's class names;
- r-12 → r-13: the whole-file W11 check, exit 0.

## Paths needed and not given

check.mjs reads D:/wt-data/gn2-rev-1215/ref/w11-old.txt and w11-new.txt, which are outside my allowed folder. I did not open them. Instead I derived both spans from commit.diff and the ruling's fence, and their bytes and sha256 equal check.log's. I did not read the worker's logs in D:/wt-data/gn2-rev-1215/w either.

## Departures from the brief

- r-03 exited 1 because of a fault in my own script: it took the form's first ````text fence (§0.1) instead of Amendment 3's. r-07 and r-08 compare the correct fence: equal. Nothing in the commit was at fault.
- My first line appends `<branch> @ <commit id>`, per Round 25 item 2.
- I made no gh calls; CI is read from ci.txt only.

REPORT PATH: state/consults/gates/2026-12-15-strings-g-n2-n2-to-n6-and-the-extent-row-build-reviewer-2.md

No call was refused.

---

## Closing note (ADV-2026-12-15-12 item 2), at 0d7e4ebf57203fd4ed449fddfa116f82333af8fe

G-N2 W11 AT 0d7e4ebf, REVIEWER, CLOSING NOTE: every clause true: yes; closes my finding 1: yes; other changes in the commit: none

cut/strings-g-n2-n2-to-n6-and-the-extent-row @ 0d7e4ebf57203fd4ed449fddfa116f82333af8fe. This is a closing note to my second report, not a new attempt (ADV-2026-12-15-12 item 2).

## The commit (r-14 → r-15, exit 0)
- HEAD is 0d7e4ebf. Its only parent is e690db92, and the porcelain is empty.
- **One path changed:** `frontends/shell/MANUAL-WALKTHROUGH.md`. Only line 1886, the W11 row, differs from e690db92, and the file has the same number of lines.
- **The span is the advisor's fence.** In W11, the text between "are read again here. " and the row's closing full stop equals the fence of ADV-2026-12-15-12 item 1, byte for byte: 420 bytes, sha256 b0ece84f…1cde. The row's text before the span is unchanged.
- The custodian's check.log (CHECK-OK) agrees: a whole-tree compare finds no other path changed.
- **No code changed,** so the code at 0d7e4ebf is the code at e690db92. The symbols below were confirmed again at 0d7e4ebf by git grep (r-16).

## Each clause of the span, against the code at 0d7e4ebf
1. **"Three clauses of the ask's [P6 placeholder] line are untrue in ordinary use and are to be read at this sitting": true.**
   - There is one string: the `<p className="open-during-export-text">` in `frontends/shell/src/feature/OpenDuringExportAsk.tsx` `OpenDuringExportAsk`, which still carries the mark.
   - Clauses 2 to 4 below are its three clauses that are untrue in ordinary use.
   - Its "Keep exporting, and the new dataset is not opened" holds: on `answerOpenAsk(false)`, `runAdmitPath` returns before its first `setState`.
   - D-1's edge stays a "cannot say" and is not claimed here. It is held by ADV-2026-12-15-09 and the proposed node.
2. **"its still-running clause (untrue once the run ends while the ask stands)": true.**
   - In `frontends/shell/src/App.tsx` `handleExportRunning`, the `report.ended.then` callback removes the run with `exportRunsRef.current.delete(id)`. It touches neither `askRef` nor `asking`.
   - The ask is put away only by `confirmOpen` (a later open, or no run standing) and by `answerOpenAsk`.
   - So the line still says "is still running" after the export has ended. An export ending while a person reads the ask is ordinary use.
3. **"its new-dataset-opened clause … (untrue for a refused open)": true.**
   - `answerOpenAsk(true)` answers the ask's promise.
   - In `frontends/shell/src/admission/AdmissionPanel.tsx` `runAdmitPath`, an outcome of kind `"refused"` sets the refused state. `deps.onAdmitted(outcome.admitted)` is reached only on an admitted outcome, so nothing new is opened.
4. **"its open-dataset-closed clause (each untrue for a refused open)": true.**
   - In `frontends/shell/src/workspace/workspaceState.ts` `admit`, the view's consumer leaves the old resource (`consumers.filter((c) => c !== viewId)`) only on `resource.admitted`, which comes from `handleAdmitted`.
   - `selectClosable` returns only a resource with `consumers.length === 0`.
   - On a refused open the old dataset keeps its view's consumer, so it is not closed when the export ends.
5. **"The tool switch's two click lines carry the replacement words the human said yes to at the sitting of 2026-12-05 (N3), with no mark": true.**
   - `frontends/shell/src/feature/ToolSwitch.tsx` `TOOLS` holds both click lines with no mark.
   - The file is unchanged since 3dc446a6, where my first reading matched those lines to the sitting script.

## Finding 1
**Closed.** The open-dataset-closed clause my finding said was missing is now in the list, under the same refused-open case. The words differ from the ones I offered, but every clause above checks against the code.

## Every file read
- D:/wt-data/gn2-w11-1215/ref: adv-12.md, commit.diff, check.mjs, check.log and worker-report.md.
- D:/wt/gn2 at 0d7e4ebf, read only:
  - by git: rev-parse, rev-list, status, diff --name-status, and show of the walkthrough at 0d7e4ebf and e690db92;
  - by git grep: App.tsx, AdmissionPanel.tsx, workspaceState.ts, OpenDuringExportAsk.tsx and ToolSwitch.tsx.

My own scripts and outputs are in D:/wt-data/gn2-g2-1215/rv: r-14 → r-15 and r-16. I overwrote none. I needed no path I was not given, and I did not depart from the brief.

No call was refused.
