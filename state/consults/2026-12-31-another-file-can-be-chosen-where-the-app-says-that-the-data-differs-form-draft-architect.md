FORM DRAFT: another file can be chosen where the app says that the data differs — class full; cases 12, tests 6; files 14, lines 530; new strings 2; kernel or protocol changes; ADR change ADR-036 (an appended amendment, the human's); the user can lose nothing that turn 2's question has not asked about; posture (a) changes nothing (b) changes nothing (c) changes nothing; questions for the advisor 3

REPORT PATH: state/consults/2026-12-31-another-file-can-be-chosen-where-the-app-says-that-the-data-differs-form-draft-architect.md

**This comes back as a finding. The form below is not to be filed before question 1 is answered.** Read at 8546cd5ddd75f97d1bc5ac24ca650dc5490243af. Nothing was run.

## 1. The finding

**The placed cure does not cure the fault.**

1. **The press would be refused.** An open project holds its lock. `Projects::open_project` calls `release_ended`, then `ProjectLock::try_lock` (`kernel/src/project/mod.rs:783-784`). `release_ended` keeps every entry whose dataset is live. A `relink` is not looked at there. The user would read "This project is already open in this window. It was left unchanged." Test K-O4 and step R4 of `reopen.mjs` hold that refusal, both without a `relink`.
2. **It would end half the fault.** `reopenApply` raises S10 or S12 only when the check differs. After a save, the wrong file's facts are the recorded ones. At the next open there is no notice, so no choice.

**What does cure it, in two parts.**
- **Kernel:** a `relink` of a project that this same `Projects` has open from the same folder shares the lock already held, and is not refused.
- **Shell:** the choice stands in the Layers panel while a project opened by Open project is on the map, whether or not the data differs.

**The way without a kernel change, not chosen.** The shell opens the chosen file as a plain file, waits for the project's close, then opens the project with it. Every file is opened twice. If the second open is refused, the chosen file is on the map without the project. Even this way needs one sentence in `SKP-V0.md` section 12.3, which names only two cases for a `relink`.

## 2. Class

**Full, both gates.** AUTONOMY section 40 (ii) names "concurrency, cancellation or undo classes", "a change to a stated guarantee or invariant", "a piece that crosses a seam between modules" and "a piece over 260 changed lines". Each applies.

## 3. What is built

**Kernel, `kernel/src/project/mod.rs`.**
- `SavedProject._lock` becomes `Arc<store::ProjectLock>`.
- In `open_project`, when `try_lock` answers `Held` and `relink` is present, the call looks in `saved` for an entry with the same identity and the same `folder`. If there is one, it takes a clone of that entry's lock. Otherwise it refuses as today.
- The old entry is not touched. A refusal, a cancel or a failed write drops only the clone.
- On success both opens have an entry. The shell's ordinary close of the old dataset ends the old one. The operating system's lock is held throughout, so no other process can get between.

**Shell, `AdmissionPanel.tsx`.**
- `standing: {dataset, folder} | null` is set when `reopenPath` admits a project. It is held apart from `state`, so a refusal, a cancel or a dismissed picker does not remove it.
- A pure function `standingRelink(state, standing, datasetOnMap)` gives the offer while `standing.dataset` is the dataset on the map, `relinkOffer(state)` is null and no question stands. So one choice shows at a time. The button is off while an open is in flight.
- The press runs `handleRelink(folder, {reopen: {answer: null, relink: null}})`: the picker, then `confirmOpen` (turn 2's question), then `open_project` with the file as `relink`. An earlier answer "A copy" is never sent again.
- A refusal of such a call shows P2 (section 7) in place of `reopenRefusalPlace`'s line. The existing lines begin "The project was not opened in this window.", which would mislead beside a project that is still open. `OPEN_PANICKED_NOTICE` stays.
- `e2eRelinkFile` reads either offer.

**Shell, `App.tsx`.** Save project is off, as a button and as the command bar's entry, while such a re-link is in flight. Without this, a save made during a slow open would be written, and the new open would then show the workspace read before it.

## 4. The points settled

1. **The press.** The old data stays on the map, usable, until the new open is admitted. A dismissed picker, "Keep this view", a cancel, or a file that cannot be opened leaves the project, its view and its lock as they were. One rare exception: if `describe` fails after the open succeeded, `describeOpened` closes the new open and the old stands, but this machine's record already names the chosen file.
2. **Changes since the open.** The press passes turn 2's question in S1's words. S1 is true here: the filter and Colour by of the data on the map go, and the project's saved ones come back from its file. Saving first keeps them, and the choice still stands after a save.
   - **The record.** `StepRecorder::reopened` continues the project's record when this run holds it. Otherwise the old open's record stays with the run.
   - **The recovery list.** Neither is offered again in this run, and a normal end clears both. After a crash they are offered as item 76 says.
3. **Cases A and B.** Offered in both, so the shell need not know which it is.
   - **A** (the project file holds the place): before a save, the next open goes to the recorded place. After a save, it opens the chosen file.
   - **B** (only this machine's record holds it): the next open uses the chosen file at once.
4. **How long.** Until other data comes on the map. A save, or S10 or S12 leaving the strip, does not end it. The next Open project starts it again.
5. **A wrong file that does not differ, or was saved.** The way out is left in both.
6. **A second folder.** After "A copy", only the new identity's record is written. After "The same project", the shared record is written, so in case B the other folder opens the chosen file too. The limitation says so.
7. **The neighbour.** Nothing is added to the strip, to Problems or to `ConditionView`.

   With my choice only:
   ```
   strip   S10 or S12
   Layers  [Open GeoParquet…] [Open project…]
           P1
           [Choose the data file…]
   ```
   With the neighbour's line:
   ```
   strip   S10 or S12
           L1  [L1's button]
   Layers  as above
   ```
   L1's button keeps this file and uses the saved settings. Mine replaces the file. They stand in different regions, and P1 names mine. Neither piece waits for the other.
8. **The wire.** No command, member, word or code changes, and `skp/0.23` stays. The kernel's answer to one call changes, and section 12.3's text with it. By the brief's rule that is a finding.

## 5. Cases

| # | Case | Today | After |
|---|---|---|---|
| 1 | B, wrong file, not saved | no choice | choice; the right file opens |
| 2 | B, wrong file, saved, opened again | no notice, no choice | choice |
| 3 | A, wrong file, not saved | no choice while open | choice |
| 4 | A, wrong file, saved | no choice | choice |
| 5 | Wrong file, no difference seen | no choice | choice |
| 6 | Picker dismissed, or "Keep this view" | does not arise | nothing changes |
| 7 | Chosen file refused, or cancelled | does not arise | project stays open; choice stays |
| 8 | Open project on the project already open | refused, S9-own | the same |
| 9 | `relink` while another process holds it | refused | the same |
| 10 | `relink` from another folder of the identity | refused | the same |
| 11 | Other data opened | does not arise | choice goes |
| 12 | Save during the re-link | does not arise | Save project is off |

## 6. Tests, each with its one mutation

1. **K1**, `project_reopen.rs`: a `relink` over this `Projects`' own open gives `opened`. `locations.json` names the new file. After the old dataset's close and `release_ended`, the lock is still held; after the new one's, it is free. *Mutation:* the own-entry lookup returns none. Red: `OpenElsewhere`.
2. **K2**, same file: a `relink` to a file the engine refuses, and one cancelled before the engine's open. The old open then saves, the lock is held, and `locations.json` is byte for byte as before. *Mutation:* the old entry is removed when the lock is shared. Red: the save is refused, because the folder already holds a project.
3. **K3**, same file: a `relink` from a second folder answered `same`, and one through another `Projects`, are both refused. *Mutation:* the folder comparison is removed. Red: the first opens.
4. **S1**, `AdmissionPanel.test.ts`: `standingRelink` over each state: refused, idle after a cancel, in flight, question, `not_found`, other data. *Mutation:* the dataset comparison is removed. Red: offered over other data.
5. **S2**, `App.reopen.test.tsx`: the press sends the folder, `answer: null` and the file. "Keep this view" sends nothing. A refusal shows P2 and keeps the button. Save project is off in flight. *Mutation:* `standing` is cleared on a refusal. Red: the button is gone.
6. **R11**, `reopen.mjs`, after R9, case B: re-link to a wrong file and save; open other data; Open project; choose the right file through the hook; open other data; Open project again opens the right file. *Mutation:* the lookup returns none, as in K1. Red: the hook answers `skp.project_open_elsewhere`.

K-O4, K-O26 and R4 stay unchanged and green: they send no `relink`. R11 is the end-to-end proof of the seam. A capture of a reopened project from a development build is no evidence of the view.

## 7. Strings

- **Used as it is:** `RELINK_CHOICE`, "Choose the data file…".
- **P1, placeholder for the human's sight,** above the button: "[P6 placeholder] To open this project with another data file:". Without it the button could be taken for Open GeoParquet….
- **P2, placeholder for the human's sight:** "[P6 placeholder] The file you chose was not opened. The project is still open as it was."

No sentence that the head comment of `reopenNotices.ts` calls the human's is changed or moved. S12's first sentence is the light batch's.

## 8. Other words that become untrue

- **Item 131,** proposed: "**When you choose another data file for a project, nothing asks whether it is the right one.** While a project that you opened with Open project is on the map, the Layers panel offers the choice again, before and after a save. When the project's file does not hold the place of its data, as when the data is outside the project folder, this computer keeps your choice as soon as the project opens, saved or not, and uses it for every folder you said is the same project. If the file that Open project would use is there but cannot be opened, no choice is offered: move or rename that file, and open the project again."
- **Item 69, last sentence,** proposed: "A data file that you choose for a project is opened as you chose it, with no check of the names on its path." Its code map gains `standingRelink`.
- **`SKP-V0.md` section 12.3:** the `relink` bullet gains its third case, and "open once at a time" gains the exception. A dated note follows the form of 2026-11-23, with no literal change. Section 12.4's row for `skp.project_open_elsewhere` gains the same exception.
- **Comments:** the `relink` doc in `protocol/skp/src/v0/commands.rs`; `open_project`, `release_ended` and `SavedProject._lock` in the kernel; `relinkOffer`, `handleRelink` and `reopenRetryOptions` in the panel.
- **`frontends/shell/e2e/README.md:886`:** its last sentence, on when a choice is offered. R11 is added at line 888.
- **Walkthrough:** the row at `frontends/shell/MANUAL-WALKTHROUGH.md:2848` stays true. One row is added.
- **Read and still true:** items 72 and 73, and the comment on W1 in `residencyStatus.ts`.
- **Not read whole:** `surfaceRegistry.ts:132`. The builder reads it before the first edit.

## 9. The ADRs

- **ADR-036 changes.** Amendment 1 item 3 says a second open of the same identity, "in this process or another, is refused by name". Proposed text for the human: "**Amendment 5.** Amendment 1, item 3, is read with one exception. A reopen that carries a file the user chose is not refused when the same process already has that project open from the same folder. Both opens then share the one lock until the earlier is closed, and it is freed when neither stands. Every other second open is refused as before."
- **ADR-037, unchanged.** Both opens are the page's opens, and a page's end closes both.
- **ADR-006, unchanged.** No step is recorded, and nothing is called undoable.
- **ADR-018, unchanged.** Cancel is as at any open, and no duration is stated.
- **ADR-016, unchanged.** The choice to open by row position keeps its `relink` (`rowPositionOptions`).
- **ADR-019 and ADR-020, unchanged.** The data plane is not touched.

## 10. Posture and the three rules

**Posture.** (a) docs/09: changes nothing. (b) Data plane admission, ADR-019 and ADR-020: changes nothing. (c) What the page may call: changes nothing; it is the same command with the same members.

- "An operation says which records it will use, and how many when that is known, beside its button." P1 says that this project is opened with another file. No count is known before a file is chosen, so none is stated.
- "Scrolling never changes a control that is not open." The piece adds a button only.
- "Opening a tool never moves the map." The button and the picker leave the map as it is. The view changes only when the project opens, as at any open.

## 11. Declared files and lines (added and removed)

| File | Lines |
|---|---|
| `kernel/src/project/mod.rs` | 60 |
| `kernel/tests/project_reopen.rs` | 140 |
| `protocol/skp/SKP-V0.md` | 22 |
| `protocol/skp/src/v0/commands.rs` (comment) | 4 |
| ADR-036 | 14 |
| `frontends/shell/src/admission/AdmissionPanel.tsx` | 70 |
| `frontends/shell/src/admission/AdmissionPanel.test.ts` | 40 |
| `frontends/shell/src/App.tsx` | 10 |
| `frontends/shell/src/App.reopen.test.tsx` | 80 |
| `frontends/shell/src/project/reopenNotices.ts` | 8 |
| `frontends/shell/e2e/reopen.mjs` | 60 |
| `frontends/shell/e2e/README.md` | 6 |
| `KNOWN-LIMITATIONS.md` | 8 |
| `frontends/shell/MANUAL-WALKTHROUGH.md` | 8 |
| **Sum** | **530** |

Ceiling 640 lines and 15 files. Estimates, not counts from code.

**Portability.** The sharing is inside one process and takes no second lock, so it adds nothing that depends on the operating system.

**Order.** Built after turn 2 and the light batch, from the main of that day. Turn 2's `confirmOpen` and its rules for a re-link are read again there first.

## 12. Stops, block on sight, what is given up

**Stops.** The sharing needs a new member, word or code. K-O4, K-O26 or R4 needs an edit. A ceiling is passed. Turn 2 as merged does not ask before a re-link.

**Block on sight.** The old entry dropped before the new open is admitted. A lock shared without a `relink`, or across folders. A choice that sends an earlier answer. Any change to S10, S12, `ConditionView` or the conditions store.

**Given up.**
- The choice stands in Layers and not beside the notice.
- A project first saved in this window gets no choice until it is opened again.
- A recorded file that exists but cannot be opened still gives none (item 131 says so).
- A second client sharing this kernel could re-link over the window's open project. Today there is one client, and ADR-037 leaves client scope undecided.
- **Timing inside one round trip,** for the source comment: a save already running when the button is pressed can land after the reopen has read the project file.

**Not settled by reading.** With a slow file, whether two opens at once make the map wait. R11 on a large fixture would show it. No figure is claimed.

## 13. Prior art

```
No prior art recorded for "re-link file". Research it before planning an implementation.
No prior art recorded for "choose the data file again". Research it before planning an implementation.
No prior art recorded for "file differs from what the project recorded". Research it before planning an implementation.
```
No other program's behaviour is claimed.

## 14. Questions for the advisor

1. **May the kernel share the lock at a re-link, with ADR-036's amendment put to the human?** I recommend yes. If no, the way without a kernel change in section 1 is the one to draft, and its form must say what the user can lose.
2. **May the choice stand in Layers while the project is open, in place of beside the notice as ADV-2026-12-31-03 item 2 has it?** I recommend yes. Beside the notice, cases 2, 4 and 5 stay without a way out.
3. **Will you rule the words of P1, P2 and items 69 and 131?** I recommend the texts above, with P1 and P2 to the human's sight.

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
