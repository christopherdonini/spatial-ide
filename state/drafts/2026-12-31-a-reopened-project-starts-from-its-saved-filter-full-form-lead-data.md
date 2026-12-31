DRAFT: a reopened project starts from its saved filter — files 5, ceiling 400 lines; cases 17, changed 8; the base filter is held in memory; tests 9; ADR change none; protocol literal unchanged; posture (a) changes nothing (b) changes nothing (c) changes nothing; proposed grade S3; questions for the advisor 2

# A reopened project starts from its saved filter: full preregistration

- **Authority:** PLAN node `reopened-project-starts-from-its-saved-filter`; ADV-2026-12-10-03 items 8 to 10.
- **Drafted by** lead-data on the custodian's brief, from `main` at 09ad833319ecde8dffc2c993cf837ca65d91b6dc.
- **Committed before any code. Append-only once committed.** An amendment made after an outcome was seen says so in its first line.

## 0. Disclosure

**Read in the code, not run:** everything below. No test or build was run for this form. T1 (section 9) is the run that shows the fault.

**The fault.** `differs` (`kernel/src/project/mod.rs`) always compares the workspace's filter with the last `filter.apply` step of the record. A reopen records no step, and a new record starts with nothing reached. So in a later run a project saved with filter F1, given one style step and saved, gets `Withheld(WorkspaceDiffers("filter"))`. After a crash, `clearable` finds no mark after the last step, and the next open offers as unsaved what the file holds.

**Facts for a grade**
- Told: at each such save, that the history holds no saved-here mark; after a crash, that there are changes not saved. The second is untrue.
- Lost or overwritten: nothing in the project file. While the false offer is unanswered, later runs' saves are withheld too. A Recover then puts older values over newer ones on the map; the file changes only at a save.
- How often: the line, at every filtered project reopened in a later run, restyled and saved. The false offer also needs a crash.

**Proposed: S3.** I found no definition of S2 or S3 in `governance/AUTONOMY.md`. I compare with `saved-here-line-shows-at-a-plain-open-and-save`, graded S3.

**Prior art,** the lookup as it came:
```
No prior art recorded for "saved project filter reopen history saved-here mark recovery offer". Research it before planning an implementation.
## session history
capability: append-log-torn-tail-recovery → LevelDB [CONCEPTUAL], RocksDB [CONCEPTUAL], etcd [CONCEPTUAL], SQLite [CONCEPTUAL], nedb [REJECT]   (worth-owning, P0)
```
That row is about a torn last line, which this piece does not touch. No outside research was done: the change is one comparison inside this kernel's own record.

## 1. What this form does not claim

No performance number. No change to a record line, the project file, an ADR, a command, a reply's shape or a string the app shows. No OS-dependent feature.

## 2. The cases

F1 is the filter in the project file. "Later run" means a run that does not hold the project's record. `differs` decides unless another function is named.

| # | Case | Today | After |
|---|---|---|---|
| 1 | Later run, one style step, save | withheld | **written** |
| 2 | The same, with F1 applied again, changed to F2, or cleared by a step | written | written |
| 3 | Later run, no step, save | withheld, no step (`mark_saved_here`) | same |
| 4 | Later run, a save before any step, then a style step and a save | second withheld | **second written** |
| 5 | Later run, two saves, each after a style step | both withheld | **both written** |
| 6 | Same run, record held with no filter step in it (first made by row 1), reopened again, style step, save | withheld | **written** |
| 7 | Same run, record held, its last filter step is F1, nothing unsaved | written | written |
| 8 | Same run, record held, a step before the reopen that was not saved and differs from the file (F2, or a style value), then a save without it | withheld | **same, on purpose** (section 4) |
| 9 | Reopen, Recover of a record with no filter step, save | withheld | **written** |
| 10 | Reopen, Recover of a record with a filter step, save | written | written |
| 11 | A second folder. A later save ignores `folder` (`Projects::save`), so that save does not exist. A copied folder answered "copy" has a new identity and the same F1; then as row 1 | withheld | **written** |
| 12 | The file changed on the disk between open and save. The save replaces it with the session's workspace; the base is what the reopen read | withheld | **written** |
| 13 | A project saved without a filter | written | written |
| 14 | Found: F1 cleared on the map with no step recorded (refused, or still on its way), after a style step | written | **withheld** |
| 15 | Found: a Recover at a start of such a run's own record. It is a plain open with no base (`adopt_new`) | written | same |
| 16 | Found: the project's earlier offer is unanswered, or another window holds the record | withheld, unwritable (`adopt_project`) | same |
| 17 | Found: a plain open with a filter that no step applied | withheld | same |

Rows 2, 7 and 10 assume the save holds the last recorded values. Row 14 moves to the safe side: the file holds the state, and nothing is lost.

## 3. The change

**Held in memory, on `Open`.** A reader in another run does not need the base. `clearable` and `judge` read only where the mark stands, and a later run reads the file's filter itself at its own reopen. ADR-036 can be avoided, plainly: its mark keeps its shape, and its Note 2026-12-10 item 1 stays true, since the steps, from where the session started, reach the file the mark followed.

`kernel/src/session_history.rs`:

1. `Open` gains a last member, and `State::open`'s literal gains `started_filter: None,`.
```rust
    /// The filter of the workspace the reopen read from the project file; `None` for a file with
    /// none and for every other open. Set by [`StepRecorder::reopened`] alone: a save never
    /// changes it. Memory only.
    pub(crate) started_filter: Option<String>,
```
2. `reopened` gains a last parameter `filter: Option<&str>`. Beside `open.reopened_as = …`, whether or not the record is held: `open.started_filter = filter.map(str::to_string);`
3. `mark_saved_here` becomes `(&self, open: &str, project: &ProjectUri, differs: impl FnOnce(&Reached, Option<&str>) -> Option<&'static str>)`. Right after the lock: `let started = state.open(open).started_filter.clone();`. The call becomes `differs(&rec.reached, started.as_deref())`.
4. The doc comments of `reopened` and `mark_saved_here` say this in one sentence each.

`kernel/src/project/mod.rs`:

5. `open_project`: `.reopened(handle.as_str(), uri.clone(), &identity, file.workspace.filter.as_deref());`. That is the workspace the reopen read, never a save's request.
6. `history`: `.mark_saved_here(name, project, |reached, started| differs(reached, started, workspace))`.
7. `differs(reached: &Reached, started: Option<&str>, workspace: &Workspace)`; its first two statements become:
```rust
    let reaches = reached.filter.as_ref().map_or(started, |set| set.as_deref());
    if reaches != workspace.filter.as_deref() {
```
The later local `reaches` for the style is renamed `styled`. The doc's filter sentence becomes: "The filter is compared always: with the last one a step applied or cleared, else with the one the project was opened with."

**When it is replaced:** never within an open. A filter step takes precedence through `Reached::filter`. Each reopen is a new handle (`DatasetHandle::mint`) with its own base. `recovery.rs` does not change: `push` leaves the member as it is.

## 4. Style and filter cards

- **Style.** "Only if a step set it" would be safe for the filter too: with no step there is no change to lose. The strict comparison is kept because OPEN-9 (A) rules it and `a_workspace_the_steps_do_not_reach_is_saved_and_the_mark_is_withheld` pins it. With the base known it is exact for a reopen.
- **`Workspace.clauses` and `view`** take no part in `differs` before or after. The file holds both. The history holds neither, so an unsaved disabled card or map move is never offered back. That is no fault of the mark, and is not changed.
- **A second member with the same fault:** none.
- **Finding, not cured: row 8.** The held record keeps steps the user left behind by reopening. The mark is withheld for a filter or a style, and after a crash Recover replays them. Emptying `reached` at the reopen would mark over steps the file does not hold and lose them silently. A true cure needs a line saying that a reopen set steps aside, which is an ADR-036 amendment and its own piece. Question 1.

## 5. Why the mark is never written too early

It is written only after `replace` put the workspace in the file, and only if the last recorded filter and each style value a step set equal that workspace's. The piece changes only the branch where **no step** set the filter; there, no recorded filter change exists to be lost.

| Rows | Why not too early |
|---|---|
| 1, 4, 5, 11 | no filter step; the saved filter equals the opened one; style steps are compared as today |
| 2, 7, 10 | a step's value stands over the base, a clearing step too |
| 3, 16 | nothing is written |
| 6, 9 | the held or recovered record has no filter step; its style steps are compared |
| 8 | the left-behind step is still compared, so withheld |
| 12 | the base is not read from the disk; the file holds the session's workspace after the save |
| 13, 15, 17 | base `None`: today's comparison |
| 14 | withheld |
| a step landing during a save | before the mark: compared under the same lock. After it: a step after the mark, so offered |

T7, T8 and T9 hold this side.

## 6. What the user reads

`HistoryMarkState` keeps its two values. `withheld` shows "The session history holds no saved-here mark for this save." (`MARK_WITHHELD_NOTICE`). The line goes in rows 1, 4, 5, 6, 9, 11 and 12, and comes in row 14. No string changes, and none is made untrue.

## 7. The documents

**Item 70's three sentences,** in place after the piece:

| Sentence | Cured |
|---|---|
| "A project that was saved with a filter and is opened again in a later run shows the same line when it is changed and saved there, until a filter is applied or cleared in that run: that run's history holds no step that applied the project's filter." | fully |
| "If the app crashes after such a save, the next open of the project offers the changes as not saved, although the project file holds them." | fully: "such a save" is the one above |
| "Neither Recover nor Discard then changes the project file." | goes with them; it stays true, but has nothing left to speak of |

All three are removed; none is kept for a case. Rows 3 and 16 still show the line in a later run, with or without a filter: item 70's earlier sentence covers row 16, and the S3 node of section 0 concerns the line at a save with no step. In the item's source comment go: `, and the paragraph's last three sentences in ADV-2026-12-10-03 item 9`; clauses (9), (10) and (11); and the sentence that begins `Sentences (9) to (11)`. No line moves.

**`protocol/skp/SKP-V0.md`.** §11.2's "the recorded steps do not reach the saved workspace" and §11.3's "when the recorded steps reach the workspace" stay true only if read from where the session started. Proposed (question 2):
- §11.2, one sentence after the `withheld` sentence: "For a project that was reopened, the steps are taken from the filter its file held at the open."
- §8, a dated note after `skp/0.23`'s entry, as earlier pieces did when a reply changed and no shape did: "`skp/0.23` stands; no literal is bumped and no fixture changes. A save of a reopened project whose filter no step changed now replies `written` where it replied `withheld`, when its other recorded steps reach the workspace. One whose filter is gone with no recorded step now replies `withheld`."

The note moves later lines, so `verify-cites` runs before the gates.

**Searched for other sentences resting on the fault:** none in the walkthrough, `kernel/README.md` or ADR-036. AI5 keeps "apply no filter" (ADV-2026-12-10-03 item 11). The recovery offer's form names the fault in two places; it is append-only and stays. `HistoryMarkState`'s comment in `protocol/skp/src/v0/commands.rs` stays true in the same sense and is not touched.

## 8. The second turn of the question before an open

It reads neither the mark nor `history_mark`. Its comparison is between the view and a baseline the page holds, and a resolved save writes that baseline whatever the mark. E7, "recover, then save", rests on that baseline too. S8's "only after a crash can the app offer them again" agrees with row 8 as kept. **Neither piece must come first.** Both edit KNOWN-LIMITATIONS.md, in different items. The second turn asks before row 8 can arise, which makes it rarer.

## 9. Tests

All in `kernel/tests/recovery.rs`, by public calls. Helpers: `save_with(handle, folder, filter)`, which returns the reply and which `Run::save` then calls; a filter step; a close; and a first run that applies F1, saves and ends with `end_session`. Style steps are 0.35, the value `STYLE` holds. "Reads" means a new `Run` on the same store reopens the project and lists.

| | Test and what it asserts | Rows | The one change that turns it red |
|---|---|---|---|
| T1 | `a_reopened_project_with_a_filter_and_a_style_step_takes_the_mark_and_is_not_offered`: later run, style step, save: `written`, one mark line after the step; the next run lists nothing and the record is gone. Once in its own folder, once as a copy | 1, 11 | `open_project` passes `None` |
| T2 | `a_save_does_not_use_up_the_filter_a_project_started_from`: save, step, save, step, save: withheld, written, written | 4, 5 | `.clone()` becomes `.take()` in `mark_saved_here` |
| T3 | `a_second_reopen_in_the_run_that_holds_the_record_starts_from_the_filter_too` | 6 | `reopened` stores the filter only when the record is not held |
| T4 | `a_save_after_a_recover_with_no_filter_step_takes_the_mark`, and the next run lists nothing | 9 | `push` sets `started_filter` to `None` |
| T5 | `a_project_file_changed_on_the_disk_does_not_change_the_filter_a_reopen_started_from`: the project's own earlier, unfiltered file is put back before the save | 12 | the base given is the filter of the file the save reads before replacing it |
| T6 | `a_filter_that_changed_with_no_step_recorded_takes_no_mark`: saved with none, then with F2: withheld twice | 14 | `differs` skips the filter when no step set one |
| T7 | `a_filter_step_counts_over_the_filter_the_project_started_from`: step F2, a save that still holds F1: withheld, and offered in the next run | 2, section 5 | the base is taken before the step's value |
| T8 | `a_filter_cleared_by_a_step_is_not_taken_for_no_step`: a save with F1 withheld, then one with none written | 2, section 5 | `reached.filter.flatten()` falls back to the base |
| T9 | `a_filter_step_left_behind_by_a_reopen_in_the_same_run_still_withholds_the_mark`, and offered in the next run | 8 | `reopened` empties the held record's `reached` |

**Predicted at the tests' own commit, before the change:** T1 to T6 red (T6 at its first save), T7 to T9 green. T1 lands first, alone, and its failure is recorded. Each mutation is applied, seen and reverted.

**Existing tests:** none that I read pins the fault. These stay green unchanged: in `project_save.rs`, `a_workspace_the_steps_do_not_reach_is_saved_and_the_mark_is_withheld` (row 17), `a_save_appends_one_saved_here_mark_that_recover_chains` and `a_save_after_a_recorded_match_marks_only_a_workspace_holding_that_match`; all of `project_reopen.rs`, whose saves have no filter and whose withheld marks are for an unwritable history; `project_save_skp.rs`; and `recovery.rs` as it stands.

## 10. Evidence in the app's window

**None is needed. The kernel tests carry the claim.** The one seam is that the shell sends back the file's filter unchanged. The app already shows it: `frontends/shell/e2e/reopen.mjs` step R7 saves after a reopen with a filter and compares the file's whole workspace with the one before. `recover.mjs` presses no save of a filtered project. Neither suite is changed.

## 11. Scope and ceilings

| File | Estimate, added plus removed | Ceiling |
|---|---|---|
| `kernel/src/session_history.rs` | 24 | 40 |
| `kernel/src/project/mod.rs` | 22 | 35 |
| `kernel/tests/recovery.rs` | 235 | 300 |
| `protocol/skp/SKP-V0.md` | 10 | 20 |
| `KNOWN-LIMITATIONS.md` (item 70) | 4 | 5 |
| **Total** | **295** | **400** |

Count: `git diff --numstat origin/main...HEAD` over these files. **Stop** at a sixth file, or at a ceiling with work left. KNOWN-LIMITATIONS.md is in open pull requests and there is no other way: the item is the order. `kernel/README.md` is in one too and is not touched; no pointer of the owner's index moves.

## 12. The gate's sentences

- "An operation says which records it will use, and how many when that is known, beside its button." Does not arise: no operation or button changes.
- "Scrolling never changes a control that is not open." Does not arise: no control changes.
- "Opening a tool never moves the map." Does not arise: no tool or view changes.
- (a) Posture as docs/09 has it: **changes nothing.** No new path, permission or egress; the filter is text the kernel already read from the project file and is held in memory only.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): **changes nothing.**
- (c) What the page may call: **changes nothing.**
- The protocol's literal stays `skp/0.23`; no fixture changes.

**Gates:** architect and reviewer, at the form and at the build. Before the build gates: the kernel's tests, clippy, the format check, `verify-cites`, and section 9's mutations. No operator row.

**Block on sight:** a base read from a save's request or from the disk at a save; a mark over a filter step the workspace does not hold; a new member in a record line; a change to `clearable` or `judge`.

## 13. What would show the design wrong

Stop, and go to the custodian before the build ends, if:
1. T1 is green before the change, or withheld for a reason other than `filter`: the fault is not the one read here.
2. T7, T8 or T9 is red before the change, or can only be made green by loosening the comparison.
3. An existing test must change.
4. A second caller of `mark_saved_here` or `reopened` is found, or a reader in another run needs the base.
5. An open can carry another open's base.
6. The shell is seen sending, after a reopen with no change of filter, a filter that is not the file's text.

## 14. Amendments

Opens empty.

## Questions for the advisor

1. **Row 8 is on main and no document says that the line shows there.** Do you want a node for it (a reopen that sets unsaved steps aside, with an ADR-036 amendment), and this sentence in item 70 with this piece? "If you change the filter or the style of a project, open it again in the same run without saving, and then save it, the save can show the same line, and after a crash the next open can offer the earlier changes." By the code: `reopened` binds to the held record; its `reached` keeps the last value of each; `differs` withholds; `clearable` then does not clear it. My recommendation: yes to both, the node after this piece.
2. **Do the two SKP-V0 texts of section 7 stand?** They describe a changed reply and change no shape. My recommendation: yes.

REPORT PATH: state/drafts/2026-12-31-a-reopened-project-starts-from-its-saved-filter-full-form-lead-data.md

No call was refused.

---

*Filed by the custodian as lead-data gave it, unchanged.*
