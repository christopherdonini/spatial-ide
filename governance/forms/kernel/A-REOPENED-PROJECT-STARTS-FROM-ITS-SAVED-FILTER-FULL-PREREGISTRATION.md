# A reopened project starts from its saved filter: full preregistration

- **Path when filed:** `governance/forms/kernel/A-REOPENED-PROJECT-STARTS-FROM-ITS-SAVED-FILTER-FULL-PREREGISTRATION.md`.
- **Authority:** PLAN node `reopened-project-starts-from-its-saved-filter`; ADV-2026-12-10-03 items 8 to 10; ADV-2026-12-31-25; ADV-2026-12-31-30.
- **Both form gates PASS WITH NOTES** on the first draft, 2026-12-31 (`state/consults/gates/2026-12-31-a-reopened-project-starts-from-its-saved-filter-form-gate-architect.md`, `state/consults/gates/2026-12-31-a-reopened-project-starts-from-its-saved-filter-form-gate-reviewer.md`); their words are in.
- **Drafted by** lead-data on the custodian's brief, from `main` at 09ad833319ecde8dffc2c993cf837ca65d91b6dc.
- **Committed before any code. Append-only once committed.** An amendment made after an outcome was seen says so in its first line.

## 0. Disclosure

**Read in the code, not run:** everything below. No test or build was run for this form. T1 (section 9) is the run that shows the fault.

**The fault.** `differs` (`kernel/src/project/mod.rs`) always compares the workspace's filter with the last `filter.apply` step of the record. A reopen records no step, and a new record starts with nothing reached. So in a later run a project saved with filter F1, given one style step and saved, gets `Withheld(WorkspaceDiffers("filter"))`. After a crash, `clearable` finds no mark after the last step, and the next open offers as unsaved what the file holds.

**Facts for a grade**
- Told: at each such save, that the history holds no saved-here mark; after a crash, that there are changes not saved. The second is untrue.
- Lost or overwritten: nothing in the project file. While the false offer is unanswered, later runs' saves are withheld too. A Recover then puts older values over newer ones on the map; the file changes only at a save.
- How often: the line, at every filtered project reopened in a later run, restyled and saved. The false offer also needs a crash.

**Grade: S3,** by ADV-2026-12-31-25 item 1.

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
| 18 | Found by the reviewer: later run, a save while the project's earlier offer is unanswered (withheld, unwritable), then Discard, a style step, and a save in the same open | second withheld | **second written** |
| 19 | Found by the reviewer: this run holds the record with last filter F1; another window opens the project and saves F2; this run reopens it and saves. No step is unsaved, so row 8's words do not cover it | withheld | same |
| 20 | Found by the reviewer: later run, record not held; a change that is not saved, then the project opened again. The first open's steps are in an `unsaved-` record and the second open is unbound. Then a style step and a save. The earlier changes are offered at the next start | withheld | **written** |
| 21 | Found by the reviewer: a saved filter that the data now refuses; the view keeps it and the save sends it, after a style step. The file holds it | withheld | **written** |
| 22 | Found by the architect: the offer answered with Discard, then a style step and a save | withheld | **written** |
| 23 | Found by the architect: a second folder answered "same". The base is that folder's own file; then as rows 1, 6 or 8 | as there | as there |

Rows 2, 7 and 10 assume the save holds the last recorded values. Row 14 moves to the safe side: the file holds the state, and nothing is lost. Its line shows at every later save of that open until a filter step is recorded, and after a crash the next open can offer style changes the file already holds. Where the clear was refused by a failed write, the mark is withheld today too, as unwritable.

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
4. The doc comments of `reopened`, `mark_saved_here` (with its new `open`), `Reached`, `SavedHere::Differs` and `Withheld::WorkspaceDiffers` say this in one sentence or clause each: the filter is compared with the one the project was opened with where no step set one.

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

- **Style.** "Only if a step set it" would be safe for the filter too: with no step there is no change to lose. The strict comparison is kept because OPEN-9 (A) rules it and `a_workspace_the_steps_do_not_reach_is_saved_and_the_mark_is_withheld` pins it. With the base known it is exact for a reopen, except after row 14.
- **`Workspace.clauses` and `view`** take no part in `differs` before or after. The file holds both. The history holds neither, so an unsaved disabled card or map move is never offered back. That is no fault of the mark, and is not changed.
- **A second member with the same fault:** none.
- **Finding, not cured: row 8.** The held record keeps steps the user left behind by reopening. The mark is withheld for a filter or a style, and after a crash Recover replays them. Emptying `reached` at the reopen would mark over steps the file does not hold and lose them silently. A true cure needs a line saying that a reopen set steps aside, which is an ADR-036 amendment and its own piece: node `a-project-reopened-in-the-same-run-keeps-the-steps-left-behind-unsaved` (ADV-2026-12-31-25 item 3).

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
| 18, 20, 21, 22 | as row 1 |
| 19 | the held record's last filter step is not the filter the file now holds: withheld |
| 23 | the base is that folder's own file; as rows 1, 6 or 8 |
| a step landing during a save | before the mark: compared under the same lock. After it: a step after the mark, so offered |

T7, T8 and T9 hold this side.

## 6. What the user reads

`HistoryMarkState` keeps its two values. `withheld` shows "The session history holds no saved-here mark for this save." (`MARK_WITHHELD_NOTICE`). The line goes in rows 1, 4, 5, 6, 9, 11 and 12, and comes in row 14. In the same seven rows, after a crash, the next open no longer offers those changes as not saved: the project file holds them, and the record is cleared. Row 14 needs a save while the clearing step is still on its way, or when it was never sent because the queue was full, or was refused because the history is full; if that step never lands, a crash after it can bring an offer of changes the file holds. Rows 18, 20, 21 and 22 are like row 1 in both. No string changes, and none is made untrue.

## 7. The documents

**Item 70's three sentences,** in place after the piece:

| Sentence | Cured |
|---|---|
| "A project that was saved with a filter and is opened again in a later run shows the same line when it is changed and saved there, until a filter is applied or cleared in that run: that run's history holds no step that applied the project's filter." | yes, but for row 14, which is named in the item's source comment |
| "If the app crashes after such a save, the next open of the project offers the changes as not saved, although the project file holds them." | fully: "such a save" is the one above |
| "Neither Recover nor Discard then changes the project file." | goes with them; it stays true, but has nothing left to speak of |

All three are removed; none is kept for a case. **In their place,** after `and makes no file of its own.` and one space, stands one sentence (ADV-2026-12-31-25 item 3; its words by ADV-2026-12-31-30): "Filter or style changes that you had not saved before opening it again stay in that history, so a save after it can show the same line, and after a crash the next open of the project can offer those changes." Rows 3 and 16 still show the line in a later run, with or without a filter: item 70's earlier sentence covers row 16, and the S3 node of section 0 concerns the line at a save with no step. In the item's source comment go: `, and the paragraph's last three sentences in ADV-2026-12-10-03 item 9`; clauses (9), (10) and (11); and the sentence that begins `Sentences (9) to (11)`. In place of the clauses (9) to (11) stands:
```
(9) The line after a reopen in the same run, ruled in ADV-2026-12-31-30 item 1: StepRecorder::reopened binds the open to the project's record this run holds, with the steps recorded before it; differs in kernel/src/project/mod.rs compares the last value each of them set with the saved workspace, and Projects::history then returns Withheld::WorkspaceDiffers. With no mark after those steps, clearable in kernel/src/recovery.rs does not clear the record, and judge offers it. Not in the paragraph, named under AUTONOMY §31: a save pressed while the step that cleared a reopened project's filter is still on its way to the history, or when it was never sent because the queue was full, or was refused because the history is full, shows the same line.
```
No line moves.

**`protocol/skp/SKP-V0.md`.** §11.2's "the recorded steps do not reach the saved workspace" and §11.3's "when the recorded steps reach the workspace" stay true only if read from where the session started. The words, by ADV-2026-12-31-25 item 4 and ADV-2026-12-31-30:
- §11.2, one sentence after the `withheld` sentence: "Where no recorded step applied or cleared a filter, the saved filter is compared with the one the project file held when this open reopened it, or with none for any other open."
- §11.3, after "when the recorded steps reach the workspace": " (for a reopened project, from the filter its file held at the open, §11.2)".
- §8, a dated note at its end, before section 9, as earlier pieces did when a reply changed and no shape did, with the date of the commit:
```
### Note: a reopened project's steps start from the filter its file held (<date>; no literal change)

`skp/0.23` stands; no literal is bumped, no shape and no fixture changes. A save of a reopened project whose filter is the one its file held at the open, with no recorded step that applied or cleared a filter, now replies `written` where it replied `withheld` for that filter alone: at least one step is recorded, the style values the steps set are the saved ones, and the history takes the line. A save of a reopened project whose file held a filter at the open and that now has none, with no recorded step that cleared it, now replies `withheld` where it could reply `written`. No key, value or command is added or removed, and `protocol/data-plane/` has an empty diff. §11.2 and §11.3 are brought current in place.
```

The note moves later lines, so `verify-cites` runs before the gates.

**Searched for other sentences resting on the fault:** none in the walkthrough, `kernel/README.md` or ADR-036. AI5 keeps "apply no filter" (ADV-2026-12-10-03 item 11). The recovery offer's form names the fault in two places; it is append-only and stays. `HistoryMarkState`'s comment in `protocol/skp/src/v0/commands.rs` stays true in the same sense and is not touched.

## 8. The second turn of the question before an open

It reads neither the mark nor `history_mark`. Its comparison is between the view and a baseline the page holds, and a resolved save writes that baseline whatever the mark. E7, "recover, then save", rests on that baseline too. S8's "only after a crash can the app offer them again" agrees with row 8 as kept. **Neither piece must come first.** Both edit KNOWN-LIMITATIONS.md, in different items. The second turn asks before row 8 can arise, which makes it rarer.

## 9. Tests

All in `kernel/tests/recovery.rs`, by public calls. Helpers: `save_with(handle, folder, filter)`, which returns the reply and which `Run::save` then calls; a filter step; a close; and a first run that applies F1, saves and ends with `end_session`. Style steps are 0.35, the value `STYLE` holds. "Reads" means a new `Run` on the same store reopens the project and lists.

| | Test and what it asserts | Rows | The one change that turns it red |
|---|---|---|---|
| T1 | `a_reopened_project_with_a_filter_and_a_style_step_takes_the_mark_and_is_not_offered`: later run, style step, save: `written`, one mark line after the step; the next run lists nothing and the record is gone. Once in its own folder, once as a copy, once in a second folder answered "same" | 1, 11, 23 | `open_project` passes `None` |
| T2 | `a_save_does_not_use_up_the_filter_a_project_started_from`: save, step, save, step, save: withheld, written, written | 4, 5 | `.clone()` becomes `.take()` in `mark_saved_here` |
| T3 | `a_second_reopen_in_the_run_that_holds_the_record_starts_from_the_filter_too` | 6 | `reopened` stores the filter only when the record is not held |
| T4 | `a_save_after_a_recover_with_no_filter_step_takes_the_mark`, and the next run lists nothing. Also with the offer answered by Discard, then a style step and a save: `written` | 9, 22 | `push` sets `started_filter` to `None` |
| T5 | `a_project_file_changed_on_the_disk_does_not_change_the_filter_a_reopen_started_from`: the project's own earlier, unfiltered file is put back before the save | 12 | the base given is the filter of the file the save reads before replacing it |
| T6 | `a_filter_that_changed_with_no_step_recorded_takes_no_mark`: saved with none, then with F2: withheld twice | 14 | `differs` skips the filter when no step set one |
| T7 | `a_filter_step_counts_over_the_filter_the_project_started_from`: step F2, a save that still holds F1: withheld, and offered in the next run | 2, section 5 | the base is taken before the step's value |
| T8 | `a_filter_cleared_by_a_step_is_not_taken_for_no_step`: a save with F1 withheld, then one with none written | 2, section 5 | `reached.filter.flatten()` falls back to the base |
| T9 | `a_filter_step_left_behind_by_a_reopen_in_the_same_run_still_withholds_the_mark`, and offered in the next run | 8 | `reopened` empties the held record's `reached` |

T6 to T9 read the reason from `Projects::save` (`Withheld::WorkspaceDiffers("filter")`), or end with a save in the same open that is `written`. T1 sends back the filter the reopen replied.

**Notes for the build,** from the reviewer: `save_with` sends `clauses` that combine to the filter, or the reader refuses the file; T1 drops the run before it reads history lines; T9 saves once before its step, so that the step is in the project's own record. Three mutations are not alone: T1's also turns T2 to T6 red; T6's also `a_workspace_the_steps_do_not_reach_is_saved_and_the_mark_is_withheld`; T7's also T8 and T9.

**Predicted at the tests' own commit, before the change:** T1 to T6 red (T6 at its first save), T7 to T9 green. T1 lands first, alone, and its failure is recorded. Each mutation is applied, seen and reverted.

**Existing tests:** none that I read pins the fault. These stay green unchanged: in `project_save.rs`, `a_workspace_the_steps_do_not_reach_is_saved_and_the_mark_is_withheld` (row 17), `a_save_appends_one_saved_here_mark_that_recover_chains` and `a_save_after_a_recorded_match_marks_only_a_workspace_holding_that_match`; all of `project_reopen.rs`, where no save after a reopen has a filter and the withheld marks are for an unwritable history; `project_save_skp.rs`; and `recovery.rs` as it stands.

## 10. Evidence in the app's window

**None is needed. The kernel tests carry the claim.** The one seam is that the shell sends back the file's filter unchanged. The app already shows it: `frontends/shell/e2e/reopen.mjs` step R7 saves after a reopen with a filter and compares the file's whole workspace with the one before. It presses no style step and does not look at the mark: the kernel tests and R7 together suffice. `recover.mjs` presses no save of a filtered project. Neither suite is changed.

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

None.

### Amendment 1, 2026-12-31 (post-result, closing): pull request 540 at ce93cd5379ac936d5c33fd20882ee7030eb66417

- **Size:** 376 lines added plus removed in five files, by section 11's command; the ceiling is 400 lines and five files.
- **FAIL in all: none.** Both build gates read 3f65d5aa0 and ended PASS WITH NOTES (`state/consults/gates/2026-12-31-a-reopened-project-starts-from-its-saved-filter-build-gate-architect.md`, `state/consults/gates/2026-12-31-a-reopened-project-starts-from-its-saved-filter-build-gate-reviewer.md`).
- **After the gates three entries from their notes followed,** as ADV-2026-12-31-62 rules them, in two commits (`state/consults/gates/2026-12-31-a-reopened-project-starts-from-its-saved-filter-entries-after-the-gates-worker-report.md`): eight lines at the end of test T6 at 99724d9f0, and two comment lines at a183c431e. No line of product code changed. The reviewer read them at a183c431e: PASS (`state/consults/gates/2026-12-31-a-reopened-project-starts-from-its-saved-filter-narrow-read-reviewer.md`).
- **A tenth mutation, the reviewer's own (class 4, added after a gate):** in `mark_saved_here` the base is taken from the first open that has one. `a_filter_that_changed_with_no_step_recorded_takes_no_mark` alone goes red; without the mutation `recovery` passes with 50 tests and `project_save` with 23.
- **Main was taken in once,** at 894f8a6e2, by a merge commit at ce93cd537. Both sides had changed `KNOWN-LIMITATIONS.md`; Git joined it with no conflict, and the piece's own change is the same before and after. The reviewer read the merge: PASS (`state/consults/gates/2026-12-31-a-reopened-project-starts-from-its-saved-filter-main-taken-in-narrow-read-reviewer.md`).
- **The check of file and line references** passed over the whole tree at ce93cd537.
- **Posture:** both gates and both narrow reads say that the piece changes nothing in what the app exposes, in how the data plane admits a consumer, and in what the page may call.
- **The machine:** the entries after the gates were tested in one shared hold; the app was not started, as section 10 has it.
- **CI at ce93cd537:** 16 rows, all green. The workspace tests: macOS job 164233559049, Windows job 164233559220, Ubuntu job 164233558686; the shell's type check, build and tests: jobs 164233558709 and 164233530776.
