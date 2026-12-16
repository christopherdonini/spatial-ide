N-1 READING AT ab4d8300: done; USER SEES the second open drawn under the first project's recovered filter and style, with no message; LOSS OR WRONG WRITE yes; ORDINARY CLICKS yes; NOTES 5
Checkout read: (detached) @ ab4d8300232cdb549c0240b3e71f644bca077cf9, D:/wt/read-cov-1216r. This is a reading. It gives no grade.

1. Five lines (all paraphrase, from the code at the head)
   1. **The order of events.** The user reopens project P, and P's offer appears. The user starts opening another file (Open dataset or Open project). While that open is loading, they click Recover on P's offer, because the offer's buttons read only the offer's own busy state. The kernel's `recover_session`, given P's handle, binds P's record to P's open and replies. Before that reply reaches the page, the other open finishes and is admitted: the view moves to it and P's offer unmounts. Then the reply lands. P's handle is closed by the close effect after the admission.
   2. **What the second open's session does with the late reply.** `RecoveryOffer.recover` still calls `onRecovered`. `handleRecovered` takes its null arm and reads `admittedDatasetRef`, which now holds the second open. It applies P's filter steps and P's style to the view that now shows the second open, and writes the "recovery" not-applied mark for the second open. It issues one map query under P's filter against the second open and reports the outcome. It records no step. It shows no R-S4 notice, because the check is null in this arm.
   3. **What the user sees.**
      - The map shows the second dataset drawn with P's recovered filter and style.
      - The Filter section holds that filter. It is shown as a recovered filter that was not applied if its query is refused.
      - If the second dataset cannot take the filter (for example, a column it lacks), a viewport refusal appears in the conditions strip and in Problems.
      - P's offer is gone, and no message says the recovery went to a different open.
      - P's project file is not touched. If the second open was a reopen, its own saved filter and style are replaced on screen.
   4. **Loss or wrong write: yes.** The kernel has already made P's record one of this run's records (bound to P's open, which is closing). So it is not offered again when P is reopened in this run, and a normal end of the app deletes it. The crash-time changes the user asked to recover are never applied to P and are then lost. Nothing is written silently: the second open's history gets no step for them. But a later Save of the second open writes the filter and style on its map, which are P's, into its project file.
   5. **Ordinary clicks: yes, rarely.** Ordinary clicks reach it: open another file, then click Recover while that file loads. But the second open must be admitted inside the Recover call's own round trip, which is a single blocking call of a few file operations. By reading it is rare; the reading cannot say how often.

2. Symbols each line rests on
   - Line 1:
     - frontends/shell/src/project/RecoveryOffer.tsx: `RecoveryOffer` (`idle`, `recover`), `admitRecovered`
     - frontends/shell/src/App.tsx: the `RecoveryOffer` mount condition (`projectOffer === admitted.dataset`), `handleAdmitted`, `handleReopened` (`setProjectOffer`), the close effect over `selectClosable`
     - frontends/shell/src-tauri/src/commands.rs: `recover_on_page` (a handle goes straight to `spawn_blocking`, with no gate)
     - kernel/src/recovery.rs: `StepRecorder::recover_session`, `adopt_bound`, `bindable`, `push`
   - Line 2: frontends/shell/src/App.tsx, `handleRecovered` (`resource`, `commit`, `writeMark`, `issueQueryRef`, `reportViewportOutcome`, `styleTransitions`, `lastCommittedStyle`); RecoveryOffer.tsx, `admitRecovered` (the `applied` arm with check null).
   - Line 3: App.tsx, `handleRecovered`, the `reportViewportOutcome` rejected arm (the viewport-refusal raise) and the `RecoveryOffer` mount condition.
   - Line 4:
     - kernel/src/session_history.rs: `StepRecorder::end_session`, `StepRecorder::reopened`, `Holder`
     - kernel/src/recovery.rs: `held_names`, `list_recoverable` (a project record this run holds is skipped), `reserve`
     - kernel/src/project/mod.rs: `Projects::release_ended` (does not touch records)
     - App.tsx: `handleSaveProject` (saves the drawn view's filter, clauses and style)
   - Line 5: RecoveryOffer.tsx, `idle`; commands.rs, `recover_on_page`; recovery.rs, `recover_session` (lock, read, twin removal, `cut`, `push`).

3. Tests that already pin a part of it (none pins the late landing itself)
   - frontends/shell/src/App.recover.test.tsx: `recover_of_a_projects_record_applies_the_steps_to_the_open_and_records_none` and `a_refused_recovered_filter_of_a_projects_record_is_shown_and_stays_the_views_filter`. These pin line 2's application to the open on the map when nothing is late. I read only their names and their recorded-mutation comments.
   - kernel/tests/recovery.rs:
     - `a_normal_end_after_recovery_clears_the_record` pins the deletion at a normal end, on an `unsaved-` record; I read its body.
     - `a_second_recover_of_a_record_this_run_holds_is_refused_as_unknown` pins that a held record cannot be recovered again; I read its name only.
     - `a_project_record_a_live_run_holds_is_neither_cleared_nor_offered_at_its_open`; I read its body.

4. Notes
   1. The doc comment of `handleRecovered` already names this case as not covered under AUTONOMY §31 (in paraphrase: an open admitted while Recover's call is in flight can get these steps). So the shipped comment records the gap but not the loss in line 4.
   2. The fix the 2026-12-06 round gate proposed (in `RecoveryOffer.recover`, drop `onRecovered` when the offer's dataset is no longer the admitted one) would stop line 2 and line 3. It would not stop line 4: the kernel binding has already happened, so the record would still be deleted at a normal end unless the fix also decides what becomes of it.
   3. A variant: the kernel runs `recover_session` after `close_dataset` of P. Then `adopt_bound` refuses with `unknown_dataset`. The page logs `recover-refused`, and `setShown` acts on an unmounted offer. The user sees nothing, the record stays on disk and is offered again at P's next reopen. Nothing is lost there.
   4. The reviewer's lead filed with N-1 (a step recorded during Recover's round trip) is a different window. `push` re-checks `bindable` and refuses. I did not read it further.
   5. The start arm (`projectDataset` null, which goes through `runAdmitPath`) is not this case. I did not open `runAdmitPath`.

5. Every file read (D:/wt/read-cov-1216r)
   - state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-10-the-readers-table-taken-its-node-closes-the-new-nodes-graded-and-placed-row-45-for-the-human.md (grep hits: item 4 point 8, item 8)
   - state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-36-pr-370s-round-gates-l5-not-a-departure-the-doc-comment-pair-by-one-amendment-s-15-no-further-assertion-class-9.md (grep hits: items 2 to 6)
   - governance/PLAN.yaml (the node and its summary line)
   - state/consults/2026-12-16-advisor-rulings-node-lines-since-2026-12-01-reader-table.md (row 42, grep)
   - state/consults/gates/2026-12-06-b2-piece-1c-step-3-recovery-offer-amendment-76-round-gate-architect.md (grep hits)
   - state/consults/gates/2026-12-06-b2-piece-1c-step-3-recovery-offer-amendment-76-round-gate-reviewer.md (grep hits)
   - the listing of state/consults/gates files named 2026-12-0* that contain "N-1" (file names only)
   - one grep for "second open" across state/consults, read from its preview only; the persisted full output was not opened
   - frontends/shell/src/project/RecoveryOffer.tsx (whole)
   - frontends/shell/src/App.tsx (`projectOffer` and the saver, `handleAdmitted` to `handleRecovered`, `heldProject`, the export and confirm callbacks, the viewport outcome arms, the close effect, `handleSaveProject`, the render of the Layers slot)
   - grep hits only: frontends/shell/src/skp/client.ts, frontends/shell/src/skp/types.ts, frontends/shell/src/console/surfaceRegistry.ts, frontends/shell/src/admission/formatRefusal.ts, frontends/shell/src/admission/admitDataset.ts, frontends/shell/src/project/openProject.ts, frontends/shell/src/style/document.ts, frontends/shell/src/admission/DescribeSummary.tsx
   - frontends/shell/src/App.recover.test.tsx and frontends/shell/src/project/RecoveryOffer.test.tsx (test names, grep)
   - grep hits only: frontends/shell/src-tauri/src/commands.rs, frontends/shell/src-tauri/src/lib.rs, frontends/shell/src-tauri/src/page.rs
   - kernel/src/recovery.rs (`held_names` to `recover_session`, `adopt_bound`, `bindable`, `push`; GATE grep)
   - kernel/src/session_history.rs (module doc, `Holder`, `Open`, `Record`, `State`, `record_step`, `adopt_project`, `reopened`, `mark_saved_here`, `end_session`, `create`)
   - kernel/src/project/mod.rs (`Projects::release_ended`)
   - kernel/tests/recovery.rs (the list of test functions; the bodies of `a_project_record_a_live_run_holds_is_neither_cleared_nor_offered_at_its_open` and `a_normal_end_after_recovery_clears_the_record`)
   - grep hits only: kernel/tests/*.rs, for test names

REPORT PATH: state/consults/2026-12-16-n1-recover-reply-lands-after-a-second-open-is-admitted-architect-reading.md
No call was refused.
