VERDICT: PASS WITH NOTES — the form of the reopened project that starts from its saved filter, form gate, architect: the cause right yes; the base in the right place yes; the least change yes; an order that marks too early no; cases missing 2; claims wider than their evidence 2; blocking findings 0; posture (a) nothing (b) nothing (c) nothing

main @ 09ad833319ecde8dffc2c993cf837ca65d91b6dc; the form as given (sha256 5820b77c… by the brief, not recomputed). By reading only; nothing was run.

**1. The cause.** Right. `differs` always compares the filter; `reopened` records no step; a new record starts with `Reached::default()`. So the mark is withheld for `filter`, `clearable` finds no mark after the last step, and `judge` offers. The effects are concluded, not seen, and section 0 says so; T1 is the proof.

**2. Where the base lives.** Right. `clearable` and `judge` read where the mark stands, not values. Recover's steps go onto a reopened project that already has the file's filter. No reader takes the steps alone for the state of the file. Already today `differs` does not compare a style property that no step set, so the mark means "from where the session started". ADR-036's lineage could be such a reader one day; it is unbuilt, and its own piece must answer this. No ADR change.

**3. Other forms.** The choice is the least one that keeps OPEN-9 (A).
- A record line needs an ADR-036 amendment and changes to readers.
- "Only when a step set it" is less code and loses nothing, as the form admits. It would loosen OPEN-9 (A) and a test that pins it, and would mark rows 14 and 17. Rightly argued.
- A base in the shell puts kernel state in a client and changes a request (docs/02).
`reopened` and `mark_saved_here` each have one product caller.

**4. Too early.** I found no such order.
- The file is replaced before `history` runs. Comparison and append are under one recorder lock: a step before the mark is compared, a later one stands after it and is offered.
- Held record: left-behind steps are still compared.
- Recover first: its steps enter `reached`; if they are not in the saved workspace, the mark is withheld.
- Handles are minted for each open, so no base crosses opens.

**5. The table.** Two cases are missing; neither changes the design (F5).
- The offer answered with Discard, then a style step and a save: as row 1, written.
- A second folder answered "same": the base is that folder's own file; then as rows 1, 6 or 8.
Two windows (16), a copy (11), closed and reopened in one run (6 to 8) are there; save as another project does not exist.
Row 14 to withheld is right: a mark would say the steps reach a state they do not.

**6. What the user is told.** Yes: rows 1, 4, 5, 6, 9, 11 and 12 also change it, in two ways. The line on the missing mark no longer shows at the save. After a crash, the next open no longer offers changes that the file holds; it clears the record. Row 14: the line comes. In every other row nothing changes. Section 6 names only the line (F1).

**7. Row 8.** So. Emptying `reached` while the steps stay would let a mark follow steps the file lacks, and `clearable` would then remove them in silence. The existing `restored` mark cannot say "before the first step", and its readers treat it as a later version's. The cure needs a line and a note to ADR-036. The ruled sentence reads true to me; the reviewer's trial decides.

**8. The protocol.** Enough, and the literal is rightly left. The precedent in section 8 is "Note: each open of one file keeps its own session record (2026-11-14; no literal change)": a reply's value changed in named cases, with no key, value or command added. That practice has a heading and brings section 11 current in place. The form has no heading and leaves 11.3 as it is. My words: F2. No shape and no literal changes.

**9. Claims.** Two are wider than their evidence: "fully" for item 70's first sentence, because of row 14 (F3), and the protocol note's first sentence (F2). The three sentences may go. Question 1 is ruled, so section 7 must carry its result (F3). I found no other standing text made untrue in the walkthrough, `kernel/README.md`, ADR-036 or `HistoryMarkState`; some code comments become incomplete (F4).

**10. The three rules.** Section 12 says of each that it does not arise. No operation, control, tool or view changes, so that is so.

**11. Posture.** (a) docs/09: changes nothing; the filter was already read, and no reply or log carries it. (b) ADR-019, ADR-020: changes nothing. (c) What the page may call: changes nothing.

**12. What a build could get wrong and pass**
1. A wrong base or record on the "same" answer or after a Discard: no test goes there (F5).
2. The mark after a real reopen in the app: step R7 of `reopen.mjs` proves that the file's workspace comes back unchanged, but presses no style step and does not look at the mark. The kernel tests and R7 together suffice; section 10 should say it this way.
3. Comments left saying "what the steps reach" without the start (F4).

**FINDINGS** (none blocks; each is fixed before the form is committed)

**F1, wording.** Section 6.
OLD
```
The line goes in rows 1, 4, 5, 6, 9, 11 and 12, and comes in row 14.
```
NEW
```
The line goes in rows 1, 4, 5, 6, 9, 11 and 12, and comes in row 14. In the same seven rows, after a crash, the next open no longer offers those changes as not saved: the project file holds them, and the record is cleared. Row 14 needs a save while the clearing step is still on its way, or after it was refused; if that step never lands, a crash after it can bring an offer of changes the file holds.
```

**F2, wording.** The protocol texts of section 7.
OLD
```
For a project that was reopened, the steps are taken from the filter its file held at the open.
```
NEW
```
For a project that was reopened, the filter is compared with the last one a recorded step applied or cleared or, where none did, with the one its file held at the open.
```
OLD
```
A save of a reopened project whose filter no step changed now replies `written` where it replied `withheld`, when its other recorded steps reach the workspace. One whose filter is gone with no recorded step now replies `withheld`.
```
NEW
```
This is for a reopened project whose file held a filter at the open, and whose record holds at least one step and none that applied or cleared a filter. A save that holds that filter now replies `written` where it replied `withheld`, when the other recorded steps reach the workspace. A save that holds no filter now replies `withheld` where it replied `written`. No key, value or command is added or removed, and `protocol/data-plane/` has an empty diff. §11.2 and §11.3 are brought current in place.
```
Above it, with the date of the commit:
```
### Note: a reopened project's steps start from the filter its file held (<date>; no literal change)
```
It stands at the end of section 8, before section 9. In 11.3:
OLD
```
when the recorded steps reach the workspace.
```
NEW
```
when the recorded steps reach the workspace (for a reopened project, from the filter its file held at the open, §11.2).
```

**F3, wording.** Item 70, section 7. In the first row of its table:
OLD
```
| fully |
```
NEW
```
| yes, but for row 14, which is named in the item's source comment |
```
Section 7 adds the sentence ruled in ADV-2026-12-31-25 item 3, at the place that ruling gives, if the reviewer finds it true. Questions 1 and 2 are marked answered by items 3 and 4. For the source comment, in place of clauses (9) to (11):
```
(9) The line after a reopen in the same run, ruled in ADV-2026-12-31-25 item 3: StepRecorder::reopened binds the open to the project's record this run holds, with the steps recorded before it; differs in kernel/src/project/mod.rs compares the last value each of them set with the saved workspace, and Projects::history then returns Withheld::WorkspaceDiffers. With no mark after those steps, clearable in kernel/src/recovery.rs does not clear the record, and judge offers it. Not in the paragraph, named under AUTONOMY §31: a save pressed while the step that cleared a reopened project's filter is still on its way to the history, or after that step was refused, shows the same line.
```

**F4, wording.** Section 3.
OLD
```
4. The doc comments of `reopened` and `mark_saved_here` say this in one sentence each.
```
NEW
```
4. The doc comments of `reopened`, `mark_saved_here` (with its new `open`), `Reached`, `SavedHere::Differs` and `Withheld::WorkspaceDiffers` say this in one sentence or clause each: the filter is compared with the one the project was opened with where no step set one.
```

**F5, evidence, not blocking.** Add to section 2 the two cases of answer 5, and one arm each: T1 also in a second folder answered "same"; T4 also with the offer answered by Discard, then a style step and a save, `written`. By my reading the code is right in both, so a build that follows the form leaves no fault there. The ceiling of 300 for that file seems to allow it.

**READ.** The form, both rulings, the list of open paths. Whole: `session_history.rs`, `recovery.rs`, `project/mod.rs`, the template, the human's design message. In part: `project/file.rs`; `project_save.rs` (the three named tests); `recovery.rs` and `project_reopen.rs` of the tests (names and helpers); SKP-V0 sections 8, 11, 13, 14; `commands.rs` at `HistoryMarkState`; `App.tsx`, `stepRecorder.ts`, `saveProject.ts`, `RecoveryOffer.tsx`; `reopen.mjs` at R7; ADR-036 from section 6 on; items 43 and 70 with comments; AUTONOMY section 40.

**NOT ESTABLISHED.** No hash was recomputed. T1 to T9 and their mutations were checked by reasoning only: the predicted colours look right. docs/01, 02, 05, 09 and ADR-006, 019, 020 were not reopened; I judged by the project's digest and my knowledge of them. `project_save_skp.rs` was not read. For the walkthrough and `kernel/README.md` I searched only for "saved-here mark", with no hit. A known edge, not new: two folders answered "same" share one record, so a save in one can mark steps left unsaved in the other; it is so today for projects without a filter.

REPORT PATH: state/consults/gates/2026-12-31-a-reopened-project-starts-from-its-saved-filter-form-gate-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
