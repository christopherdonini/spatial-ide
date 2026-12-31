VERDICT: PASS WITH NOTES — a reopened project starts from its saved filter at 3f65d5aa0, architect: a mark written too early none found; the base in memory only yes; an ADR note owed no; the note's join true yes; item 70 true yes (one word of its source comment, M1); another row than 14 changes what a user is told yes: rows 1, 4, 5, 6, 9, 11, 12, 18, 20, 21, 22, and 23 where it is as 1 or 6; block-on-sight clear; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: the branch of pull request 540 @ 3f65d5aa0cb7d80da22daae9990351fc8865da31 (the brief gave no branch name). I ran nothing. Every test result named here is the worker's run.

## Checks

**1. A mark written too early: none found.** By reading `StepRecorder::mark_saved_here`, `StepRecorder::reopened`, `StepRecorder::push`, `differs`, `Projects::save` and `Projects::open_project`:
- `mark_saved_here` has one caller, `Projects::history`, reached only after `replace` has put the file in place. A failed save returns before it.
- The comparison and the append are under the same state lock.
- `differs` uses the base only where no recorded step set the filter. A recorded clearing step also stands over the base. So a recorded filter change cannot be hidden by the base.

Sequences I tried:
- (i) A step in flight during a save. If it lands before the mark it is compared. If it lands after, it follows the mark and is offered.
- (ii) F2, then back to F1, both in flight, then a save of F1. The mark covers earlier steps only.
- (iii) F2 recorded, the return to F1 not recorded, a save of F1: withheld.
- (iv) A second open while the first open's steps are in an `unsaved-` record: that record stays and is offered at the next start.
- (v) Another window saves F2 between a close and this run's reopen: the base is F2, from this open's own read.
- (vi) The project file changes between the read and the lock: the base and the workspace come from the same read.
- (vii) A recovered record: `Reached` is rebuilt from the kept steps, the filter among them.
- (viii) The append fails after the file is replaced: the file does hold the steps.
- (ix) A saved filter that the map refused at the reopen: the shell keeps it as the view's filter (`handleReopened`), the save holds it, and the mark is true.

No open can carry another open's, project's or run's base. The base is keyed by a handle minted per open, is set only by `reopened`, and lives only in memory.

One case for the row-8 node, not a too-early mark: F4.

**2. The base in memory only: yes.** It is in no record line, project file or reply.
- Close: the entry stays in memory for the run and cannot be reached, because a save of a closed handle is refused at the catalog.
- Recover at the open: the base is unchanged. Recover at a start: a new open, with no base (`adopt_new`).
- Discard: untouched.
- Second open of the same folder: its own handle and its own base.
- Failed save: unchanged. Successful save: unchanged (T2).

**3. An ADR note owed before this piece: no.**
- ADR-006 is not affected: this is still the class 2 record.
- ADR-036 section 6's mark has the same shape. The 2026-12-10 note's statement that the steps reach the project file stays true, counted from where the session started.
- The nearest sentence is ADR-036 section 12's "The kernel holds no workspace state and applies nothing". `Reached` has held comparison values since piece 1c. The base is what one file said at one moment; it is not applied and not the current state. So it is nothing new in kind. See F5.

**4. The note in SKP-V0.md: true, and the right form.** Section 8 already carries dated notes for a reply member that changes value under an unchanged literal; the note of 2026-11-14 is the exact precedent. It is appended at section 8's end. By clause:
- Literal, shapes and fixtures unchanged: true. The diff touches no file under `protocol/skp/src` and no fixture.
- First case (now written): true. It needs a step in the record (else `NoStep`), equal style values (`differs`) and a line the history takes (`History::append`).
- Second case (now withheld): true. The base is a filter, the workspace has none and no clearing step is recorded.
- No key, value, command or data-plane change: true.
- Section 11.2's sentence, with no base for any other open: true for `open_dataset` and for a start's Recover. Section 11.3's bracket: true.

**5. Item 70: the paragraph is true by clause.**
- The changes stay in the history when the project has one: true. The held record keeps them.
- A save can show the line: true, through `WorkspaceDiffers`.
- After a crash the next open can offer them: true. `clearable` is false and `judge` offers (T9).
- The three removed sentences were no longer true.
- Source comment, the queue-full and history-full clauses: true by `createStepQueue` and `History::append`.
- Source comment, clause (9): one word is too strong. A step on its way when Save is pressed can land before the mark, and then the mark is written. See F1.

**6. Rows other than 14: yes.** In rows 1, 4, 5, 6, 9, 11, 12, 18, 20, 21, 22, and 23 where it is as 1 or 6, the line no longer shows at that save, and after a crash the untrue offer no longer comes. Row 14 is the only row where a line newly comes. Rows 2, 3, 7, 8, 10, 13, 15, 16, 17 and 19 change nothing. The form's section 6 says the same. No string changes. The walkthrough rows that name the line (AD1, AF3a, AI5) stay true: AD1 and AF3a are plain opens, and AI5 has no filter.

**7. Boundaries: clear.** The change is inside the kernel. No new public name: `mark_saved_here` was already public and has one product caller; `reopened` is `pub(crate)`, also with one. No shell file and no dependency. The seam is read against the real code, and T1 proves it with the wire requests of a real reopen.

**8. Block-on-sight: clear, all four.**
- Base taken from a save's request: no.
- Base taken from the disk at a save: no (T5).
- A mark over a filter step the workspace lacks: no (T7, T8, T9).
- A new member in a record line, or a change to `clearable` or `judge`: no. `recovery.rs` is not in the diff.

**9. The next pieces.**
- Row 8's node (steps left behind in the same run): the base is not in its way. Once a recorded line sets the old steps aside, `Reached` starts empty and the new open's own base is right. That piece must change T9, item 70's sentence and clause (9), and must never empty `Reached` without that line.
- A renumbered edition: no conflict. The base is filter text, not a file fact. The mark must not be read there as the user's confirmation of the new file.
- Another file while a project is open: no conflict. A new open has no base unless that piece passes one through `reopened`, and without one the save withholds, which is the safe side.

**10. The human's three rules.**
- A press that works on records must say which records and how many. No button or operation changes.
- Scrolling must leave closed controls as they are. No control changes.
- Opening a tool must leave the map where it is. No tool or view changes.

None arises here.

**11. Posture.**

Posture (a): changes nothing. No path, permission, egress or log changes; the text was already read from the project file.

Posture (b): changes nothing.

Posture (c): changes nothing. No command, request, reply shape or capability changes.

## Findings (none blocks)

**F1, Documentation, must-fix before the merge.** `KNOWN-LIMITATIONS.md`, item 70, source comment, clause (9): see check 5. It is a timing case inside one save, in a comment, not in the operator's sentence. The words were ruled (ADV-2026-12-31-30, item 4), so the advisor is told. They are not the human's wording. No line count changes.

**M1, `KNOWN-LIMITATIONS.md`, item 70, source comment, end of clause (9)**
OLD: `or was refused because the history is full, shows the same line. Item 43 is cited by number only.`
NEW: `or was refused because the history is full, can show the same line. Item 43 is cited by number only.`
Clause check: with a step still on its way, the step can land before or after the mark, so "can" is true. For a step not sent or refused, the line shows, and "can" is still true.

**F2, Documentation, must-fix before the merge.** `kernel/src/session_history.rs`, module header, says the module holds no workspace state beyond the last step's id. That was already untrue with `Reached`, and the base makes it more so. One line replaced by one line; it touches neither tight ceiling.

**M2, `kernel/src/session_history.rs`, module header, the end of the first paragraph**
OLD: `//! and holds no workspace state beyond the last step's id.`
NEW: `//! and applies nothing; it holds in memory what the steps last set and a reopen's saved filter.`
Clause check: "applies nothing", nothing here changes a view; "what the steps last set", `Reached`; "a reopen's saved filter", `Open.started_filter`; "in memory", check 2.

**F3, Evidence, does not block.** The worker's report has `verify-cites` on the two documents only, not on the whole tree. The note moves later lines of `SKP-V0.md`. My search outside `state/` and `governance/` found no unpinned line cite into that file past the insertion. Read a whole-tree run before the merge.

**F4, Architecture, does not block; a note for the row-8 node.** Two folders answered as the same project share one record.
1. The run holds the record: folder A is filtered F1, with a style step of opacity 0.6 left unsaved.
2. Folder B is opened, and its file holds F1 and opacity 0.6.
3. B is saved. The mark is written, and A's unsaved 0.6 is not offered at A's next open.

The file that was saved does hold those values, so the mark is true for B. This is already so today for projects without a filter; this piece extends it to filtered ones. It needs values that happen to be equal.

**F5, Architecture, does not block.** When the row-8 node writes its ADR-036 note, one clause could say that the kernel holds, for comparison only, what the steps last set and what the reopened file said (section 12).

**F6, Evidence, a note.** T1 to T9 assert what the form asks. The report has nine of nine mutations seen red, and T1 red before the change. The test source names each mutation but not its observation; the report carries that.

**F7, Architecture, a note.** `handleReopened` takes the view's filter from the saved clauses when there are any, while the base is the file's `filter` member. In a file the app wrote these are the same text. If someone edits the file by hand so that they differ, a save can be withheld, which is the safe side. I did not check whether the kernel refuses such a file at the open.

## To the advisor, in one place

- F1: one word of ruled text, "shows" to "can show" (M1).
- F4 and F5: to be entered on the node `a-project-reopened-in-the-same-run-keeps-the-steps-left-behind-unsaved`.

## Files read

- Whole: the form; ADV-2026-12-31-25, -30 and -32; docs 01, 02 and 09; ADR-006; ADR-036 with its amendments and note; `kernel/src/session_history.rs`; `kernel/src/recovery.rs`; the diff; the worker's report (leads only); `stepRecorder.ts`; `saveProject.ts`.
- In part: `kernel/src/project/mod.rs`; `kernel/src/skp.rs`; `protocol/skp/SKP-V0.md` (section 8's notes, sections 11 to 14.3); `protocol/skp/src/v0/commands.rs` and `handles.rs`; `App.tsx`; the shell host's `commands.rs`; ADR-019 and ADR-020 (their openings); `KNOWN-LIMITATIONS.md` (item 70, and searches); the walkthrough's rows AD1, AF3a and AI5; the plan's node.
- Not read: the base checkout beyond the diff; `kernel/README.md`; the text of item 43; the rest of ADR-019 and ADR-020.

REPORT PATH: state/consults/gates/2026-12-31-a-reopened-project-starts-from-its-saved-filter-build-gate-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
