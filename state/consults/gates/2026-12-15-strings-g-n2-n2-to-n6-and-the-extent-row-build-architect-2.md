# The strings piece G-N2 (N3 to N6 and the Extent row at A3): the architect's second reading of the build at e690db92: PASS WITH NOTES, with its closing note at 0d7e4ebf

*Filed by the custodian. The architect's second reading (Opus) of the build e690db923ad928abeed27efdb3837d8402e7a178 on the branch cut/strings-g-n2-n2-to-n6-and-the-extent-row (draft PR 421), narrow, under ADV-2026-12-15-08 item 4 (`state/directives/2026-12-15-advisor-ruling-adv-2026-12-15-08-g-n2-n2-leaves-the-piece-the-other-five-go-on-a-class-5-amendment-first-n2-to-the-human.md`) and the form `governance/forms/frontends/G-N2-N2-TO-N6-AND-THE-EXTENT-ROW-PREREGISTRATION.md` (§9). By the facts script, over both its runs (the reading and the closing note), its first call was at 2026-12-15T10:10:23.523Z and its last at 2026-12-15T10:20:31.248Z, on claude-opus-5-5 alone, its calls Read 46, Grep 18, SubagentHandback 3; none into the main checkout. The reading was received before 2026-12-15T10:13:17Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (10088 bytes, sha256 b082ffc37e2193fcbd2923438eecfa73044e3e9089e703c21f8ffa9754471af5). Its finding 1 (W11 counts two clauses of one line as two strings, words only) went to the advisor with the other gate's; the advisor's ADV-2026-12-15-12 (`state/directives/2026-12-15-advisor-ruling-adv-2026-12-15-12-g-n2-w11-takes-both-findings-in-one-span-of-the-advisors-each-gate-asked-once.md`) gave W11 a span of its own, put in at 0d7e4ebf57203fd4ed449fddfa116f82333af8fe (`state/consults/gates/2026-12-15-strings-g-n2-n2-to-n6-and-the-extent-row-w11-three-clauses-worker-report.md`). Below the second rule, the closing note ADV-2026-12-15-12 item 2 asks for, no new attempt: received before 2026-12-15T10:21:03Z and saved the same way (4438 bytes, sha256 60f6a5dad6b20f6afbc6bc1d8a01de070215b04a552ca2d8e387ba1a749c3fa0).*

---

G-N2 BUILD AT e690db923ad928abeed27efdb3837d8402e7a178, ARCHITECT, SECOND READING: PASS WITH NOTES; N2 findings left with N2: all (2 of 2; the count finding 3 closes in section 4); what stays depended on N2: none; W11 true: yes; 10 files, 66 lines of 130; CI: 1 pending (the Rust workspace run: its macOS and Windows jobs in progress, ubuntu success), every other run success; posture: docs/09 changes nothing, ADR-019/020 changes nothing, page calls changes nothing; findings: 2, of which before the merge: 2 — cut/strings-g-n2-n2-to-n6-and-the-extent-row @ e690db923ad928abeed27efdb3837d8402e7a178

**Verdict under AUTONOMY §22.**
- **Correctness:** closed. N2 has left the piece. Every clause of the five strings that stay, and of their comments, was read at 3dc446a6. Those files are byte-equal at this head (check.log, the line listing the paths whose blobs differ).
- **Evidence:** closed for this reading. One condition on the merge: the Rust workspace run at this head must conclude success (finding 2). This is not a block, because the commit changes no Rust file.
- **Documentation:** finding 1, to fix before the merge. It is the advisor's wording, not the human's.

## 1. My N2 findings
- **Finding 1 (D-1 reach, cannot say): left with N2.**
  - The finding was about N2's words in `frontends/shell/src/feature/OpenDuringExportAsk.tsx`. That file now equals its blob at the base, a4e3b2ff (0959c22c on both sides, check.log).
  - The places it named stay as they were and were never changed by the piece: `App.tsx` `handleExportRunning`, `confirmOpen` and `answerOpenAsk`; `PublishPanel.runExport`; commands.rs; publish.rs; the kernel's `run_inner`.
  - The piece now writes no line that the edge concerns. The edge itself is held for the human (ADV-2026-12-15-09) and in the proposed node (ADV-2026-12-15-08 item 7).
- **Finding 2 (D-1 understates the edge, clause (e)): left with N2.**
  - Clause (e) was part of N2's New, and that New is gone from `OpenDuringExportAsk.tsx`.
  - The Old carries the same clause and stands on main with its mark. Its truth goes with N2's hold, not with this piece.
- **Finding 3 (the record's line split):** closed by the recount in section 4.
- **My first report's observation on rustfmt and `wkb.rs`:** settled. `engine/src/wkb.rs` is unchanged since 3dc446a6, and the Rust fmt run at this head succeeded (run 49511754122).

## 2. What stays and N2
**None** of it depended on N2.
- A Grep of the nine remaining product and test files (`wkb.rs`, `App.command.test.tsx`, `DescribeSummary.tsx`, `DescribeSummary.test.tsx`, `CommandBar.tsx`, `ToolSwitch.tsx`, `ToolSwitch.test.tsx`, `stepRecorder.ts`, `stepRecorder.test.ts`) for N2, OpenDuringExport, open-during-export, M-N2 and RB12a found only two hits, in `App.command.test.tsx`. Both are in the test "RC8 case b", which asserts only that `.open-during-export-ask` is present.
  - That test predates the piece: its recorded observation is at 6f83d537, and the piece's hunk in that file is RC-UNKNOWN (10/1).
  - It does not read the ask's line, so the line returning to its Old leaves it as it was.
- **Comments:** no comment that stays names N2. The `ToolSwitch.tsx` comment names N3 and ADV-2026-12-06-14 item 4 only.
- **Mutations:** M-N3, M-N4, M-N5, M-N6 and M-EXT touch files that are byte-equal to 3dc446a6 at this head. Their recorded results stand, and only M-N2 left.
- **AB11:** it names N4 only and is unchanged by the commit.
- **W11:** its new span describes the Old that has returned (section 3).

## 3. The commit
**It does what Amendment 3 and ADV-2026-12-15-08 item 2 say, and nothing else.**
- The new head has one parent, 3dc446a6 (check.log).
- The two files equal their blobs at the base: `OpenDuringExportAsk.tsx` 0959c22c, `App.selection.test.tsx` ff294e51.
- The walkthrough at the new head equals its bytes at 3dc446a6 with the span replaced once (check.log).
- The whole-tree comparison lists only those three paths.
- commit.diff shows three hunks, each one undoing the piece's hunk in that file or replacing W11's span alone.

**W11's span equals the fence.**
- The custodian's script compares the walkthrough with w11-new.txt (371 bytes, sha256 22767030…). The script does not tie w11-new.txt to the ruling itself.
- To close that, I ran one escaped-regex Grep of the whole fence text. It matches once in the walkthrough, at the right place: after "are read again here. " and before the closing full stop and cell bar. It also matches once each in adv-08.md and in the form's Amendment 3 fence.

**W11's span, clause by clause, against the code at the new head:**
- **"the ask's still-running clause":** the Old's sentence `An export of the open dataset is still running.` (verbatim, `OpenDuringExportAsk.tsx`, `OpenDuringExportAsk`).
- **"untrue once the run ends while the ask stands": true, and ordinary use reaches it.**
  - When a run ends, `handleExportRunning`'s `report.ended.then` callback removes it from `exportRunsRef` but never calls `setAsking(false)`.
  - `asking` is cleared only in `confirmOpen` and `answerOpenAsk`, and the ask has no timer.
- **"the ask's new-dataset-opened clause … untrue for a refused open": true.**
  - After `confirmOpen` answers true, `runAdmitPath` (AdmissionPanel.tsx) sets `kind: "refused"` on a refusal and does not call `onAdmitted`, so the new dataset is not opened.
- **"The tool switch's two click lines carry the replacement words … (N3), with no mark": true.**
  - In `ToolSwitch.tsx`, `TOOLS`'s two `click` literals are the N3 words, with no `[P6 placeholder]`.
- **"are to be read at this sitting":** an instruction, not a claim.
- **"Two [P6 placeholder] strings": imprecise (finding 1).**
  - The two clauses belong to one string under one mark, the `<p className="open-during-export-text">` line.
  - The ask's other marked string, its `aria-label`, is not one of the two the colon names.
  - This does not make any clause about the code untrue, so it is a Documentation finding.

## 4. The count
- From numstat-base.txt (base a4e3b2ff to the new head): **10 files, +47/-19 = 66 changed lines.** The ceiling is 130 lines over 12 files.
- The worker's report gives the same figures: +47/-19 over 10 files.
- My count finding 3 is closed by these figures. The §7 line is unedited and there is no overrun (not class 8).

## 5. CI at e690db92 (ci.txt)
- **Success:** Rust fmt, Exposure scan, DCO sign-off, Ported notices (two runs), Governance CI, and Product CI — shell (two runs).
- **In progress:** Product CI — Rust workspace (run 49511754135):
  - ubuntu-24.04 job: success;
  - macos-latest job: in progress;
  - windows-latest job: in progress.

## 6. Posture
- **(a) docs/09: changes nothing.** The commit restores a JSX literal and a comment to the base, removes one test assertion and its mutation comment, and replaces one walkthrough span.
- **(b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.** No protocol, kernel, engine or consumer code is touched.
- **(c) What the page may call: changes nothing.** No Tauri command and no file under `capabilities/` is in the diff.

## 7. Verdict: PASS WITH NOTES
1. **W11's "Two [P6 placeholder] strings" names two clauses of one string as two strings.**
   - Place: `frontends/shell/MANUAL-WALKTHROUGH.md`, row W11, the expected-outcome cell.
   - Class: Documentation. Before the merge: yes. Words only: yes.
   - Whose wording: the advisor's (ADV-2026-12-15-08 item 3), not the human's. Because the text is the advisor's own, it goes to the advisor once, by analogy with the form's §5 invalidator 7. If the advisor accepts, the worker applies it with no re-gate and the PR body lists it.
   - My words, replacing the first sentence of the span up to "(untrue for a refused open).": "Two clauses of the ask's [P6 placeholder] line are untrue in ordinary use and are to be read at this sitting: its still-running clause (untrue once the run ends while the ask stands) and its new-dataset-opened clause (untrue for a refused open)."
   - Each clause of my words, checked against the code:
     - "the ask's [P6 placeholder] line": the `open-during-export-text` paragraph begins with that mark.
     - "still-running clause … untrue once the run ends while the ask stands": the `ended.then` callback in `handleExportRunning` leaves `asking` set.
     - "new-dataset-opened clause … untrue for a refused open": `runAdmitPath`'s refused branch does not call `onAdmitted`.
2. **Before the merge, the Rust workspace run 49511754135 at this head must conclude success.**
   - Class: Evidence, pending, not a block. The commit touches no Rust file, and the required checks hold the merge until the run ends.
   - Words only: no.

No record I read calls a verify-mutation run an observation of a mutation.

**Files read:**
- In D:/wt-data/gn2-g2-1215/ref, whole: adv-08.md, first-report-architect.md, commit.diff, numstat-base.txt, check.mjs, check.log, ci.txt, worker-report.md.
- In the same folder, in part: form.md, from §5 to the end (§9 and Amendments 1 to 3 whole).
- In D:/wt/gn2, whole: `frontends/shell/src/feature/OpenDuringExportAsk.tsx` and `frontends/shell/src/feature/ToolSwitch.tsx`.
- In D:/wt/gn2, in part:
  - `frontends/shell/src/App.tsx`: the export-run block, `confirmOpen` and `answerOpenAsk`;
  - `frontends/shell/src/App.command.test.tsx`: RC8, RC-UNKNOWN and RC8 case b;
  - `frontends/shell/MANUAL-WALKTHROUGH.md`: the W11 and AB11 rows.
- By Grep only: `frontends/shell/src/admission/AdmissionPanel.tsx` (`runAdmitPath`, `confirmOpen`), the nine remaining piece files, and the ref folder (the fence match).

**Paths needed and not given:** none. I did not read the commit message.

**Departures:**
- The first line appends the branch and the commit after the brief's form (Round 25 item 2).
- The second regex check of the fence (section 3) is my own. It resolves character by character, not byte by byte. The custodian's script holds the byte equality.

REPORT PATH: state/consults/gates/2026-12-15-strings-g-n2-n2-to-n6-and-the-extent-row-build-architect-2.md

No call was refused.

---

## Closing note (ADV-2026-12-15-12 item 2), at 0d7e4ebf57203fd4ed449fddfa116f82333af8fe

G-N2 W11 AT 0d7e4ebf, ARCHITECT, CLOSING NOTE: every clause true: yes; closes my finding 1: yes; other changes in the commit: none — cut/strings-g-n2-n2-to-n6-and-the-extent-row @ 0d7e4ebf57203fd4ed449fddfa116f82333af8fe

**Every clause of the new span is true, and the span closes my finding 1. The commit changes nothing else.**

**What the commit changes.**
- It changes W11's span alone. commit.diff has one hunk, in `frontends/shell/MANUAL-WALKTHROUGH.md`, +1/-1.
- check.log shows the rest:
  - the commit's one parent is e690db92;
  - the walkthrough equals its bytes at e690db92 with the old span replaced once;
  - no other path's blob differs.
- The span matches the item 1 fence of ADV-2026-12-15-12 byte for byte (check.log, the w11-new.txt line). The fence is cut on its own line breaks, so the final line feed before the closing fence is not part of it, which is the worker's stated departure.
- The count against the base is unchanged: 10 files, +47/-19.

**What the ask says at this head.** The ask's line is one string under one mark, in `frontends/shell/src/feature/OpenDuringExportAsk.tsx`, `OpenDuringExportAsk`, the `<p className="open-during-export-text">`. Its words are unchanged from the base.

**Each clause of the span against the code at 0d7e4ebf:**
1. **"Three clauses of the ask's [P6 placeholder] line": true.**
   - One line under one mark, and the span names three of its clauses.
   - The line's other clauses are true in ordinary use: "Keep exporting, and the new dataset is not opened", and "the export is asked to stop" (`answerOpenAsk` calls `run.cancel()`).
   - The one remaining case for the line's first sentence is the replaced-dataset edge (D-1). No gate has shown that ordinary use reaches it; it is held with N2, and the span does not claim it.
2. **"its still-running clause (untrue once the run ends while the ask stands)": true.**
   - In `App.tsx`, `handleExportRunning`'s `report.ended.then` removes the run from `exportRunsRef` but never clears `asking`.
   - Only `confirmOpen` and `answerOpenAsk` call `setAsking`, and the ask has no timer, so ordinary use reaches this case.
3. **"its new-dataset-opened clause … (untrue for a refused open)": true.**
   - In `AdmissionPanel.tsx`, `runAdmitPath` sets `kind: "refused"` and returns before `deps.onAdmitted` when the open is refused.
   - So nothing is admitted: `resource.admitted` is dispatched only from the `setAdmitted` dependency in `App.tsx`, on the path an admission takes.
4. **"its open-dataset-closed clause (each untrue for a refused open)": true.**
   - With no admission, `admit` in `workspaceState.ts` never runs. `admit` is the only place that drops the view's consumer from the old resource.
   - When the export ends, `consumer.released` removes only the export's consumer. The open dataset keeps its view consumer, so `selectClosable` (non-empty `consumers`) never returns it, and `App.tsx` never dispatches `resource.closed` for it.
   - A refused open is ordinary use: any file the engine refuses.
5. **"are to be read at this sitting":** an instruction, not a claim.
6. **"The tool switch's two click lines carry the replacement words the human said yes to at the sitting of 2026-12-05 (N3), with no mark": true.**
   - In `ToolSwitch.tsx`, the two `click` literals in `TOOLS` are the N3 words, with no `[P6 placeholder]`. The file is unchanged since e690db92 (check.log).

**My finding 1** was that the span counted two clauses of one string as two strings. The span now says "Three clauses of the ask's [P6 placeholder] line". That closes it. The third clause, which my words did not have, is true (clause 4 above).

**Files read:**
- In D:/wt-data/gn2-w11-1215/ref, whole: adv-12.md, commit.diff, check.mjs, check.log, worker-report.md.
- In D:/wt/gn2, at 0d7e4ebf:
  - `frontends/shell/src/admission/AdmissionPanel.tsx`: `runAdmitPath`;
  - `frontends/shell/src/workspace/workspaceState.ts`: `admit`'s tail, `workspaceReducer`, `selectClosable`;
  - `frontends/shell/src/App.tsx`: the `setAdmitted` dependency; by Grep, the `resource.admitted`, `resource.closed` and `selectClosable` sites.
- From my second reading at this same branch, not read again: `OpenDuringExportAsk.tsx`, `ToolSwitch.tsx`, and App.tsx's `handleExportRunning`, `confirmOpen` and `answerOpenAsk`. Those files are byte-equal at 0d7e4ebf (check.log).

**Paths needed and not given:** none. **Departures:** none.

No call was refused.
