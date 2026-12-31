VERDICT: PASS WITH NOTES — the form of the reopened project that starts from its saved filter, form gate, reviewer: statements untrue 4; rows wrong 1 of 17; cases missing 4; an order that marks too early no; the sentence for item 70 other words; tests buildable 9 of 9; mutations red as named 9 of 9; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: checkout D:/wt/read-main-9bb47a4e @ 9bb47a4e651730338556bea0b414e9027c81b63e; draft sha256 5820b77cc6e0e555245151b75de729a13ccdb74763dbd7d0acf1ce3c1f0975d7. By reading only: nothing was built or run.

"Blocking 0" assumes two things before the form's commit: my words for the two SKP texts go in (ruling ADV-2026-12-31-25 item 4), and section 7 takes in the ruling's item-70 sentence (N1, N2).

**1. Facts.** The mechanism is as described. `differs` always compares the filter, a reopen records no step, and a new record starts from an empty `Reached`. `mark_saved_here` and `reopened` have one caller each. Untrue:
- (a) Row 14, "Today: written", for a clear *refused* by a failed write or flush: the history has stopped, so the mark is already withheld as unwritable. The row holds for a step still on its way, never sent (queue full), or refused because the history is full.
- (b) Section 4, "With the base known it is exact for a reopen." After row 14 the base stays F1, so later saves are withheld although the file holds everything.
- (c) Section 9, "all of `project_reopen.rs`, whose saves have no filter". `a_saved_project_reopens_with_its_data_claims_and_workspace` saves with one, before the reopen. No result changes.
- (d) The first claim of the proposed section 8 note (answer 7).

**2. Table.** Rows 1 to 13 and 15 to 17 are right, today and after. Row 14 is wrong in part, as in (a). Missing, none blocking:
- A. Later run: a save while the earlier offer is unanswered (withheld, unwritable), then Discard, then a save in the same open. Today withheld for the filter; after, **written**.
- B. This run holds the record with last filter F1; another window opens the project and saves F2; this run reopens and saves. Withheld before and after, with no unsaved step, so row 8's words do not cover it.
- C. Later run, record not held: a change, not saved, then the project opened again. The first open's steps are in an `unsaved-` record and the second open is unbound (`reopened`). A step and a save: after, written. A save with no step: no mark. The earlier changes are offered at the next start.
- D. A saved filter the data now refuses: the view keeps it and the save sends it. After: written, and the file holds it.

**3. Too early: no.** The mark follows `replace`, and every recorded filter and style value is still compared under the lock the line is written under. I tried: a step refused or in flight; a step landing before or after the mark; a late step from the closed handle; a held record with an unsaved step; Recover onto another base; the file replaced on disk; a second window. Each is withheld, or the step is offered after the mark.

**4. What a user is told.** Rows 1, 4, 5, 6, 9, 11 and 12, and case A, lose the line. They also lose the false offer after a crash, since `clearable` then holds; section 6 names only the line. Row 14's new line is true: no mark is there. It repeats at each save of that open until a filter step is recorded, and after a crash style changes the file already holds can be offered. The other rows change nothing.

**5. Item 70's sentence: OTHER WORDS** (wording, not blocking; goes to the advisor). For a record this run holds, each clause is true: `reopened` keeps `reached`, `differs` withholds, `judge` offers. But the sentence's condition also takes in case C, which ordinary use reaches. There the earlier changes never cause the line, and they are offered at the next start, not at the project's next open. "Can" saves it from being false but not from misleading. My words tie it to the sentence before it:
```text
Filter or style changes that you had not saved before opening it again stay in that history, so a save after it can show the same line, and after a crash the next open of the project can offer those changes.
```
Clause check: "stay in that history": `reopened` leaves the held record's lines and `reached`. "can show": `differs`; not if the values are set back. "next open can offer": `at_open`, `judge`.

**6. The three sentences.** The first two are fully cured and the third goes with them. Later-run reopens that still show the line: row 16 is covered by the paragraph's earlier sentence; row 3 by none, before or after (it has its own S3 node); row 14 by none. The source-comment cuts are right.

**7. Protocol texts.** No shape, fixture or literal changes: so. Both need other words, to be entered as they are.

Section 11.2: unclear, since steps are not "taken from" a filter.
OLD
```text
For a project that was reopened, the steps are taken from the filter its file held at the open.
```
NEW
```text
Where no recorded step applied or cleared a filter, the saved filter is compared with the one the project file held when this open reopened it, or with none for any other open.
```
Section 8 note: untrue for row 3, where no step is recorded and the reply stays `withheld`, and for row 16.
OLD
```text
`skp/0.23` stands; no literal is bumped and no fixture changes. A save of a reopened project whose filter no step changed now replies `written` where it replied `withheld`, when its other recorded steps reach the workspace. One whose filter is gone with no recorded step now replies `withheld`.
```
NEW
```text
`skp/0.23` stands; no literal is bumped, no shape and no fixture changes. A save of a reopened project whose filter is the one its file held at the open, with no recorded step that applied or cleared a filter, now replies `written` where it replied `withheld` for that filter alone: at least one step is recorded, the style values the steps set are the saved ones, and the history takes the line. A save of a reopened project whose file held a filter at the open and that now has none, with no recorded step that cleared it, now replies `withheld` where it could reply `written`.
```

**8. Tests.** All nine can be built with public calls, and the predictions are right: T1 to T6 red (T6 at its first save), T7 to T9 green. Each mutation reds its own test for the reason given. Three are not alone: T1's also reds T2 to T6; T6's also reds `a_workspace_the_steps_do_not_reach_is_saved_and_the_mark_is_withheld`; T7's also reds T8 and T9. Build notes:
- `save_with` must send `clauses` that combine to the filter, or the reader refuses the file.
- T1 must drop the run before it reads history lines (Windows lock).
- T9 needs the step in the project's own record, so save once before it.
- T6 can be green for a wrong reason; see N3.

I found no existing test whose result changes.

**9. App evidence.** None needed: right. R7 compares the file's whole workspace before and after a save that follows a reopen, so it shows the shell sends the filter back unchanged (one enabled card). It does not show the line gone; kernel tests carry that.

**10. Size.** The files are right, the ceilings sum to 400 and the count command is right. `kernel/tests/recovery.rs` at 300 is tight for nine tests with their docs. The docs of `Reached` and `Withheld::WorkspaceDiffers` become incomplete: one clause each, in files already in scope. No other standing text is made untrue: walkthrough rows AD1, AF3a and AI5 stay true.

**11. The human's three rules.** Section 12 quotes all three and the words match the directive of 2026-12-17. It says "does not arise" for each. That is so: no operation, button, control, tool or view changes.

**12. Posture.** (a), (b), (c): changes nothing. The filter is text the kernel already read, held in memory; no command, path, permission or stream is added. I searched docs/09, ADR-019 and ADR-020 for the relevant places and did not read them whole.

**13. What a build could get wrong, worst first.**
1. Enter the untrue section 8 note, and leave out the item-70 sentence (N1, N2).
2. Pass T6 on any `withheld`, such as an unwritable history (N3).
3. Leave row 14's repeated line and offer unsaid (N4).

**Findings** (none blocks)
- **N1, correctness of a document's words.** The two SKP texts, as in answer 7. As drafted, the note would claim what is not so; the ruling already has my words entered.
- **N2, wording.** Section 7 predates the ruling. Add the item-70 sentence once the advisor settles it, and a source-comment clause naming `reopened`, `differs`, `judge` and ADV-2026-12-31-25 item 3.
- **N3, evidence.** The wire reply carries no reason, so T6 and stop 13.1 cannot tell `filter` from another cause. T7 to T9 share the weakness. Add to section 9:
```text
T6 to T9 read the reason from `Projects::save` (`Withheld::WorkspaceDiffers("filter")`), or end with a save in the same open that is `written`. T1 sends back the filter the reopen replied.
```
- **N4, wording.** Row 14.
OLD
```text
Row 14 moves to the safe side: the file holds the state, and nothing is lost.
```
NEW
```text
Row 14 moves to the safe side: the file holds the state, and nothing is lost. Its line shows at every later save of that open until a filter step is recorded, and after a crash the next open can offer style changes the file already holds. Where the clear was refused by a failed write, the mark is withheld today too, as unwritable.
```
- **N5, wording.** Section 4.
OLD
```text
With the base known it is exact for a reopen.
```
NEW
```text
With the base known it is exact for a reopen, except after row 14.
```
- **N6, wording.** Section 9.
OLD
```text
whose saves have no filter and whose withheld marks are for an unwritable history
```
NEW
```text
where no save after a reopen has a filter and the withheld marks are for an unwritable history
```
- **N7, wording.** Add cases A to D to the table, and to section 6 that the offer after a crash goes with the line.

**Not established.** Compilation and every red or green result (read, not run). Section 8's claims on the second turn (E7, S8): its form was not among my inputs. docs/01, ADR-006 and `docs/PREREGISTRATION-TEMPLATE.md` were not read whole.

**Files read.** Whole: the draft, both rulings, `kernel/src/recovery.rs`, `kernel/src/project/mod.rs`, the design directive. In part: `kernel/src/session_history.rs`, `kernel/src/project/file.rs`, `kernel/tests/` (`recovery.rs`, `project_save.rs`, `project_save_skp.rs`, `project_reopen.rs`, `project_reopen_skp.rs`), `protocol/skp/SKP-V0.md`, `protocol/skp/src/v0/commands.rs`, ADR-036, KNOWN-LIMITATIONS.md, `governance/AUTONOMY.md` §40, `kernel/README.md`, the walkthrough, the shell's save, reopen, recover and step-queue code, `e2e/reopen.mjs`, `e2e/recover.mjs`, the open-paths list.

REPORT PATH: state/consults/gates/2026-12-31-a-reopened-project-starts-from-its-saved-filter-form-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
