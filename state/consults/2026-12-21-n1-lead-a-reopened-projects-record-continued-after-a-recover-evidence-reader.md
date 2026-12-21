N-1 LEAD READ AT d274603b: line 1 carried; line 2 carried; line 3 carried (kernel part by reading; shell display part by reading); a test that shows it exists no

Status: partial. I did not read the shell tests' bodies, the Tauri commands' bodies (only a grep of their names) or most of kernel/tests/recovery.rs. The coordinator's turn-limit message cut me short. Nothing was run.

**Q1. Does the code do what the lead says?**

Line 1: carried, in both halves.
- Half A, `reopened` binds the new open to the held record.
  - `kernel/src/session_history.rs`, `StepRecorder::reopened` (lines 403-413). Verbatim:
    - `let holds = state.records.iter().any(|r| r.holder == held);`
    - `open.reopened_as = Some(project.clone());`
    - `if holds {`
    - `open.bound = Some(project.clone());`
  - `kernel/src/project/mod.rs:874-875` (in `open_project`) calls `self.recorder.reopened(handle.as_str(), uri.clone(), &identity);`.
  - Recover's `push` (`kernel/src/recovery.rs:1193-1220`) puts a `Record` with `holder: Holder::Project` into `state.records`. Verbatim: `state.records.push(Record {`.
  - Closing P removes no record. The only code I found that empties `records` is `end_session`, at `session_history.rs:451-459`. Verbatim: `std::mem::take(&mut self.state.lock().unwrap_or_else(|e| e.into_inner()).records);`. I found no `.retain`, `.remove` or `.drain` on `records` in kernel/src.
  - So after close and reopen, `holds` is true and the new open is bound to the held record.
- Half B, `handleReopened` shows the project file's state.
  - `frontends/shell/src/App.tsx`, `handleReopened` (1285-1313). It builds from `reopened.workspace`. Verbatim:
    - `} else if (reopened.workspace.filter !== null) {`
    - `activeFilterRef.current = reopened.workspace.filter;`
    - `transitions.push(...styleTransitions(prior === undefined ? DEFAULT_STYLE_STATE : { ...prior.style, fillMatch: null }, applied.style));`
  - It applies nothing from the held record's steps.
- Step the lead does not name: the offer is suppressed because the record is held. `recovery.rs`, `list_recoverable`, lines 766-771. Verbatim: `if !held.contains(&name) {`. Because of that, no recovery offer appears at the second reopen. The `held_names` function (lines 708-712) feeds that check.

Line 2: carried.
- `session_history.rs`, `record_step`, lines 319 and 326-333. Verbatim: `let (uri, holder) = (open.uri.clone(), open.holder());` and `let same = |r: &Record| r.holder == holder;`.
- `Open::holder` (153-158) returns `Holder::Project` once `bound` is set. The step is appended to the held record's `rec.history`, whose kept lines are the recovered ones (`recovery.rs:1155`, `cut(&file, a.kept)`).
- `rec.reached.note(...)` (line 347) updates the record's reached values.

Line 3: carried by reading.
- The record holds the recovered steps and the later steps in one history. `recover_session` reads `read_kept_intents` (`recovery.rs:972-990`), which keeps the last intent for each key. Verbatim: `out.intents[key] = Some(intent);`.
- The reply carries `steps: a.kept_intents.intents.iter().flatten().cloned().collect(),` (lines 1125 and 1163).
- So a key not changed after the reopen returns its earlier recovered value. The user's last view of that key was the project file's value, from `handleReopened`.
- Steps the lead does not name:
  - A `saved-here` mark. `scan` (256-284) and `clearable` (410-416) use it. A save after the reopen writes a mark through `mark_saved_here` (session_history.rs:422-447), and then a record with no step after the mark is cleared at an open (`at_open`, 377-405). Steps recorded before such a mark are still returned by `recover_session`. `read_kept_intents` does not cut at a mark.
  - `mark_saved_here` only writes when the workspace matches what the record's steps reach (`Reached`). The held record's recovered values differ from the workspace shown after the reopen, so the mark would return `Differs`. I did not trace that case further.
  - `bindable` (recovery.rs:1169-1188) requires `open.bound.is_none()` and no record held. After the reopen, `bound` is set and the record is held, so a Recover on that open would be refused by `adopt_bound` with `not_here()`. This follows from the offer being absent.

**Q2. What would a user see after a crash and a Recover?**

This sequence rests on my reading of the code. I did not run it or read the shell tests.
1. After the crash, the next run's start lists the record. `RecoveryOffer`, the mount list with `projectDataset` null, shows `OFFER_HEADING` and `ENTRY_TEXT`, with the `RECOVER_LABEL` and `DISCARD_LABEL` buttons (all in `frontends/shell/src/project/RecoveryOffer.tsx`).
   - This applies if the record is a project record whose kernel `judge` offers it. For a project's record at a reopen, the offer is `PROJECT_OFFER_TEXT`, shown by `RecoveryOffer` when `projectDataset` is not null. It is rendered through `App.tsx:2473`, `{admitted && projectOffer === admitted.dataset && <RecoveryOffer key={projectOffer} projectDataset={projectOffer} .../>}`.
2. Recover calls `admitRecovered`, then `onRecovered`, which calls `handleRecovered` (`App.tsx:1324-1357`).
   - Filter: `commit(step.params.filter)` sets `activeFilterRef.current` and dispatches `filter.apply`. It uses the last recovered filter step's filter, which comes from the record (the earlier recovered value, when the key was not changed again).
   - Style: `styleTransitions(current, target)` is applied, where `target` is built from the returned style steps. `lastCommittedStyle.current = target`.
   - Not-applied mark: `writeMark(... origin: "recovery")` is written for the filter.
3. If the check names a difference, `CHANGED_TEXT` is shown through the `reopen-notice` route.
   - It is filled with the file name and the components.
4. Which record the values come from: all of them come from the kernel's returned `steps`, the record's last intent for each key. None comes from the project file.
   - I did not check how the `reopen-notice` text from `reopenNotices.ts` mixes in.

**Q3. Which test would show it?**

Existing test that comes closest: `kernel/tests/recovery.rs`, `a_projects_record_recovered_then_its_open_closed_is_not_offered_at_a_reopen_in_the_run_and_is_removed_at_a_normal_end` (line 1360), kernel harness.
- It shows line 1's kernel half only. Its assertions are that the record is not offered at the reopen (`r.list(Some(&again)).records.is_empty()`) and that `end_session` removes it.
- It records no step after the reopen, runs no crash and no second recover, and has no shell part. Its doc comment calls the removal "the loss" and names it "N-1, line 4's kernel part". That is a different fix item from this lead.
- It does not show lines 2 or 3.
- I did not find a shell test that reaches the lead. `App.recover.test.tsx` has `a_reopen_asks_for_its_projects_record` (line 262) and two tests of a recovered filter after a refused reopen (lines 391 and 408). I read only their titles.

Test that would show it (description only, no test code):
- Kernel harness, in `kernel/tests/recovery.rs`. The steps use the file's helpers `site`, `saved`, `run`, `reopened`, `recover`, `list` and `held`.
  1. `saved(&s, ...)` makes a project record and a crashed run's copy.
  2. Run 2 opens the project (`reopened`) and recovers the record on that open. The recovered steps set key K, say the filter.
  3. Close that open. Reopen the project, which binds the new open to the held record.
  4. Record one step for a different key, through the recorder's `record_step`.
  5. Simulate a crash. This needs a copy of the record's two files into a second folder, as the unit test `Rig` does in `recovery.rs`, because `end_session` would remove the record.
  6. In run 3, reopen and `recover_session` the copy.
- Assertion: the reply's `steps` hold the first recovered value for K together with the new step, and `Open.bound` and `holder` match the held project.
- A shell test would add: `handleReopened` shows the project file's filter and style, then `handleRecovered` is fed that reply and the active filter is the earlier recovered value. That is `App.recover.test.tsx` territory.

**Files read**
- `D:/wt/read-main-d274603b/kernel/src/recovery.rs`: lines 1-430 and 690-1270 (whole functions `held_names`, `list_recoverable`, `recover_session`, `adopt_new`, `adopt_bound`, `bindable`, `push`, `read_kept_intents`).
- `D:/wt/read-main-d274603b/kernel/src/session_history.rs`: lines 100-520 (`Open`, `State::open`, `Reached`, `record_step`, `adopt_project`, `reopened`, `mark_saved_here`, `end_session`, `create`).
- `D:/wt/read-main-d274603b/kernel/src/project/mod.rs`: lines 840-910 only.
- `D:/wt/read-main-d274603b/frontends/shell/src/App.tsx`: lines 1225-1360 only.
- `D:/wt/read-main-d274603b/frontends/shell/src/project/RecoveryOffer.tsx`: whole.
- `D:/wt/read-main-d274603b/kernel/tests/recovery.rs`: lines 1340-1394, plus a grep of function names.
- `D:/wt/read-main-d274603b/frontends/shell/src-tauri/src/commands.rs`: grep only, with no body read.
- `D:/wt/read-main-d274603b/frontends/shell/src/App.recover.test.tsx`: grep of test titles only.
- Not read: `session_history.rs` outside 100-520, `kernel/tests/session_history.rs`, `reopenNotices.ts`, `AdmissionPanel.tsx`, and all other shell tests.

**Unresolved**
- Whether the shell's second reopen ever shows any offer.
- Whether a save after the second reopen, or the mark's `Differs` result, changes what the later record holds. This needs reading `save_project` and the shell's save path.
- Whether `last_step`/parent chaining across the recovered and later steps reads back cleanly. The kernel's `recover_bytes` was not read.

REPORT PATH: state/consults/2026-12-21-n1-lead-a-reopened-projects-record-continued-after-a-recover-evidence-reader.md

No call was refused.
