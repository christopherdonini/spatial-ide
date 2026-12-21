N-1 FIX FORM DRAFTED AT d274603b: path changed since the reading no; choices 5, recommended 3; files 5; lines about 160; tests 5; mutations 5; gates 4; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) reaches none; open points 8
Read at: main @ d274603b6d5875df81dde83413f98f32f042f15e, in the reader worktree D:/wt/read-main-d274603b. This is a reading only: nothing was run. Code text marked verbatim is byte-copied from that tree. Everything else is paraphrase.

## 1. The fault at main's tip

The path is the one the reading describes, symbol by symbol. I checked it by reading at d274603b. I did not diff it against ab4d8300.
- **Line 1.** `RecoveryOffer.recover`'s project arm (`projectDataset !== null`) runs `setBusy(true)`, awaits `admitRecovered(entry.record, newCancelKey(), projectDataset)`, then on `applied` calls, verbatim, `onRecovered(null, outcome.recovery, entry.file);`. It does this whether or not the offer is still mounted. The buttons read `idle = !busy && !isOpenInFlight(state)`, and that is only the offer's own state. In `commands.rs`, `recover_on_page` with a handle goes straight to `spawn_blocking(recorder.recover_session)`, with no page gate. In the kernel, `recover_session` → `adopt_bound` → `bindable` → `cut` → `push` binds P's open (`open.bound`) and pushes the `Record` with `Holder::Project(P)` before it replies.
- **Line 2.** `App.tsx` `handleRecovered`: `resource = next === null ? admittedDatasetRef.current : next.dataset`. For each filter step it runs `commit`, which writes `activeFilterRef`, calls `writeMark` with origin "recovery" and applies `filter.apply`. Then it makes one `issueQueryRef` call through `reportViewportOutcome`, then runs `styleTransitions` and sets `lastCommittedStyle`. No step is recorded, and no R-S4 notice is raised (`check` is null).
- **Line 3.** The offer's mount condition is `admitted && projectOffer === admitted.dataset`, keyed by `projectOffer`. `handleReopened` calls `handleAdmitted` (which writes `admittedDatasetRef` first) and then `setProjectOffer(next.dataset)`. The close effect over `selectClosable(workspace)` closes P's handle.
- **Line 4.** `StepRecorder::reopened` binds a later reopen of P in the same run to the record this recorder already holds. `held_names` makes `list_recoverable` skip that record. `end_session` removes it.
- **Merged since the reading.**
  - E-1's fix (PR 435): its form's §2.1 and §2.7 change `candidateArmSession.ts` and one comment line of `residencyStatus.ts`, and list `App.tsx` as not edited.
  - C-3's fix (PR 436): its form's §7 sizes `tileIngest.ts`, `tileResidentSet.ts` and two test files.
  - Neither touches `RecoveryOffer.tsx`, `App.tsx`'s recovery path, `AdmissionPanel.tsx`, `commands.rs` or `kernel/src/recovery.rs` / `session_history.rs`.
  - The seam piece (PR 430) added only the two tests.
  - I read the forms, not the merged diffs of 435 and 436. The draft form's §5 step R0 proves "no change" mechanically against d274603b.

## 2. The choices on the first project's record

All five choices drop a late reply at the page (choice 5 adds no guard of its own). The fixed part: `handleRecovered`'s null arm gets the dataset the Recover was asked for, and returns before touching anything when that dataset is not `admittedDatasetRef.current`. That is the same pattern as the `forDataset !== admittedDatasetRef.current` returns elsewhere in `App.tsx`. The choices differ in what becomes of P's record, which the kernel has already bound.

Strings in play, by place (none is the human's; the `RecoveryOffer.tsx` ones are the advisor's, under P6):
- `RecoveryOffer.tsx`: `PROJECT_OFFER_TEXT` (R-S6), `RECOVER_LABEL` / `DISCARD_LABEL` (R-S3), `CHANGED_TEXT` (R-S4, not reached in the null arm).
- `AdmissionPanel.tsx`: `OPEN_PROJECT_IDLE`, `OPEN_PROJECT_OPENING`, and the render literals "Opening…" / "Open GeoParquet…".
- `FilterPanel.tsx` render: "Applied: {predicate}", "Recovered, not applied to the map: {predicate}", "Saved with the project, not applied to the map: {predicate}".

**Choice 1: the guard alone** (the 2026-12-06 round-gate fix, moved into `App`).
- **What the code does:** it drops the late reply. The kernel keeps P's record bound: it is not offered at P's reopen in the run, and a normal end removes it.
- **What the user is told:** Q keeps its own "Applied: …" (or "Saved with the project, not applied to the map: …"). P's offer was already unmounted. Nothing says P's changes were lost, and R-S6 does not come back at P's reopen in the run.
- **Cost:** `App.tsx` and `RecoveryOffer.tsx`, about 15 product lines, plus the seam test's mark removed (about 6).
- **Leaves undone:** the loss, in both click orders. ADV-2026-12-16-28 item 4 already rules this not enough alone.

**Choice 2: the guard plus a notice that the recovery did not apply.**
- **What the code does:** the same as choice 1, plus one `dispatchConditions` raise when a reply is dropped, the way R-S4 is raised in `handleRecovered`.
- **What the user is told:** one new string is needed. It is the advisor's to word, and I write no words for it. It would sit on Q's resource, where the reopen's notices show, and would have to state the consequence (not applied; not offered again in this run; removed at a normal close).
- **Cost:** about 25 product lines and one constant, plus about 40 test lines.
- **Leaves undone:** the loss. It is told, not prevented.

**Choice 3: the guard plus prevention at the page (recommended).**
- **What the code does:** the offer's Recover is not enabled while any open is in flight, in the panel (`isOpenInFlight(state)`) or in the start offer (its own `runAdmitPath` state).
  - In the reading's order (open first, then Recover), no `recover_session` is ever sent, so nothing is bound.
  - If Q is admitted, P's record stays on disk, not held by the run. It is offered again (R-S6) at P's next open, in this run or a later one, and a normal end does not touch it.
  - If Q is refused or cancelled, Recover is enabled again.
  - In the other order (Recover in flight, then an open is admitted inside its one call), the guard drops the reply, so there is no wrong write. The record is lost there, as in choice 1. That needs timing inside one request round trip, and it is recorded in the doc comment under AUTONOMY §31.
- **What the user is told:** no new string. The Recover button greys while the panel shows `OPEN_PROJECT_OPENING` or "Opening…" (or while the start offer's open runs), and comes back if that open fails. After Q is admitted, R-S6 shows again when P is next opened.
- **Cost:** 5 files.
  - `App.tsx`: guard, two in-flight booleans, props, doc comment. About 20 lines.
  - `RecoveryOffer.tsx`: two required props, a report effect, the Recover condition, `askedFor`. About 20 lines.
  - `AdmissionPanel.tsx`: one required prop and a report effect. About 10 lines.
  - Tests: about 110 lines.
  - No kernel, wire, src-tauri or string change.
- **Leaves undone:** the residual loss in two timing-only cases, which are named. Discard and the start offer's controls are unchanged.

**Choice 4: the guard plus giving the record back (a new SKP command).**
- **What the code does:** when the page drops a reply, it calls a new command. The kernel then removes the `Record` from `state.records` (which frees its lock) and clears the open's binding. The cut prefix and the removed twins stay as `adopt_bound` left them.
- **What the user is told:** no string at the drop, unless one is wanted (a refused give-back would at least need a log line). R-S6 is shown at P's next open, and the record survives a normal end. It is complete in every order.
- **Cost:**
  - SKP-V0.md gets a new section, plus a request/response in `commands.rs`. `SKP_VERSION` moves from `skp/0.18`: 139 occurrences in 28 files outside state/governance/docs/site at d274603b.
  - Kernel: a method and tests.
  - src-tauri: a command, `generate_handler!`, and the command-list test in `commands.rs`.
  - Shell: `client.ts`, `types.ts`, `surfaceRegistry.ts`, `RecoveryOffer.tsx` and `App.tsx`.
  - Several hundred lines across about 40 files, and it takes the one protocol/ slot.
  - Posture changes: (c) a new page call and command, (d) it reaches the integration binary, and (a) docs/09 cannot say (a new command that changes what stays on disk after a normal end).
- **Leaves undone:** nothing of N-1.

**Choice 5: kernel release when the bound open closes with no step after the Recover** (no wire change).
- **What the code does:** it needs a hook from the close into the recorder. The kernel cannot tell a reply the page applied from one it dropped. So a recovery that was applied, looked at and left would also come back at P's next open and outlive a normal end.
- **What the user is told:** R-S6 again at P's next open, in both cases.
- **Cost:** `recovery.rs`, `session_history.rs`, and the src-tauri close path. It changes the record's life in the ordinary path, which is ADR-036 §9's "a normal end clears" as KL item 76 reads it, so it probably needs a ruling, possibly the human's.
- **Leaves undone:** nothing of N-1, but it changes behaviour beyond it.

**Recommendation: 3.**
- It closes the ordinary-click order the grade rests on, with no record bound.
- It removes every wrong write, including in the residual.
- It changes no wire, kernel, string or binary, and keeps the record's designed life ("a Recover binds a record whose steps were applied").
- What it leaves is timing-only and named.
- Choice 4 is the complete alternative if the advisor weighs the residual loss above a wire change.

## 3. The form, as a draft (choice 3)

**Path:** `governance/forms/frontends/N-1-FIX-A-RECOVER-REPLY-IS-APPLIED-ONLY-TO-THE-PROJECT-IT-WAS-ASKED-FOR-PREREGISTRATION.md`. Full form, four gates. PLAN node `n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for`. It depends on E-1's and C-3's fixes (both merged).

**§0 Disclosure.**
- Authority: ADV-2026-12-16-28 items 4 and 6; ADV-2026-12-17-07 items 2 and 5; the advisor's ruling on this draft.
- Evidence, not Authority: the reading; the seam form with Amendment 1; the seam tests of PR 430.
- Facts to confirm at the base, by symbol: §1 of this report, line by line.

**§1 Claims.**
- May claim, through the real App with transport and canvas stubbed:
  - a project's Recover reply that lands after another open is admitted applies nothing to that open (filter, style, query, step);
  - while an open is in flight in the panel or the start offer, the project offer's Recover cannot be clicked and no `recover_session` is sent;
  - when that open is refused, Recover can be clicked again;
  - the runs of §5 on Windows; the shell CI run id.
- May not claim:
  - anything of the residual beyond its naming;
  - the record's preservation in the residual;
  - how often either order is reached;
  - any duration;
  - an e2e or operator observation of the window;
  - macOS or Linux;
  - `release/v0.2`;
  - that a test passed before its run is filed.

**§2 The change.** `App.tsx`, `RecoveryOffer.tsx` and `AdmissionPanel.tsx`.
- (a) `RecoveryOffer`'s `onRecovered` gains a fourth parameter, `askedFor: string | null`. The project arm passes `projectDataset`; the start arm passes `null`.
- (b) `handleRecovered`: when `next === null && askedFor !== admittedDatasetRef.current`, return first, before any read or write.
- (c) `AdmissionPanel` gains the required prop `onOpenInFlightChange: (inFlight: boolean) => void`, called from an effect on `isOpenInFlight(state)`.
- (d) `RecoveryOffer` gains two required props:
  - `onOpenInFlightChange`, the same report for its own `runAdmitPath` state;
  - `openInFlight: boolean`, read only when `projectDataset !== null`, which disables the Recover button and returns early at the start of `recover`'s project arm.
- (e) `App` holds two booleans, one per reporter, and passes their OR as `openInFlight` to the project instance and `false` to the start instance.
- (f) The doc comment correction below.
- Discard, the start offer's controls, `confirmOpen` and every string are unchanged.
- Under the constitution:
  - shell control plane only (docs/02);
  - ADR-006: Recover stays a workspace mutation with no step recorded, and the guard adds no class;
  - docs/01: no canvas work is blocked; only a control's enabled state changes;
  - ADR-037's page gate is untouched;
  - no new constant.
- `release/v0.2`: nothing goes there (ADV-2026-12-17-07 item 4).

**§2.x The doc comment of `handleRecovered`** (`App.tsx`, symbol `handleRecovered`, ADV-2026-12-17-07 item 5). It is not the human's wording.
- **Old, verbatim, two sub-line spans** of the comment's fourth line. The line's sha256 at d274603b is the custodian's to compute; I run no command.
  - Span 1:
    ```text
    whose steps apply to the open on the map
    ```
  - Span 2:
    ```text
    Not covered, AUTONOMY section 31: an open admitted while Recover's call is in flight can get these steps in place of the record's open, and the open's first look answered after the refusal can clear it; nor the baseline arm, a dev-only switch, whose 120 ms throttle can leave this query unissued).
    ```
- **The New must say:**
  1. A project's steps apply only while the open they were asked for is the one on the map (`askedFor` against `admittedDatasetRef`). A reply that lands after another open is admitted applies nothing: no filter, mark, query, style or notice.
  2. The offer does not enable Recover while an open is in flight (`openInFlight`, from `AdmissionPanel` and the start offer).
  3. Not covered (AUTONOMY §31), named: a Recover clicked after an open has started and before the offer has rendered that state; and an open started after Recover's click and admitted inside Recover's call. In both the reply is dropped after the kernel has bound the record (`adopt_bound`, `push`), so the record is not offered again in that run (`reopened`, `held_names`) and a normal end removes it (`end_session`). That is the loss.
  4. The first-look clause and the baseline-arm clause stay in substance.
- **Draft words** (the architect's; the build reviewer signs each clause against the built code). For span 1: `whose steps apply to the open on the map only while it is the open they were asked for (`askedFor`, read against `admittedDatasetRef`); a reply that lands after another open is admitted applies nothing, and the offer does not enable Recover while an open is in flight (`openInFlight`)`. For span 2: `Not covered, AUTONOMY section 31: a Recover clicked after an open has started and before the offer has rendered it, or an open started after Recover's click and admitted inside Recover's call, drops the reply after the kernel has bound the project's record to that project's open, so the record is not offered again in the run and a normal end removes it; the open's first look answered after the refusal can clear it; nor the baseline arm, a dev-only switch, whose 120 ms throttle can leave this query unissued).`

**§3 Fixtures.** None. The page harness of `App.recover.test.tsx` (seam form F5).

**§4 Tests.** Files: `App.recover.test.tsx` and `RecoveryOffer.test.tsx`.
- **T1, the page seam test** (name unchanged).
  - `{ fails: true }` is removed; steps and assertions are unchanged. It drives Recover first, then an instant open, which reaches the guard.
  - The comment keeps one history line (red, observed at 5c01a53a by the seam piece; mark removed here), then RECORDED MUTATION M1 with OBSERVED AT `<base>`.
- **T2, new:** "N-1's fix: while another open is in flight, a project's offer cannot start Recover, and the record is not asked for".
  - P is reopened with its offer. Q's reopen is held, then Open project is clicked.
  - Assertions:
    - `.recovery-recover` is disabled;
    - clicking it does nothing, and `mocks.recovers` is `[]`;
    - when Q is released admitted, the offer is gone, Q shows "Applied: zone = 'q'", and `mocks.recovers` is still `[]`.
- **T3, new:** "N-1's fix: while the start offer's Recover is opening, a project's offer cannot start Recover".
  - The start list holds one `unsaved-` record and P is reopened. The start offer's Recover is clicked, with its reply held.
  - Assertions: P's Recover is disabled; after release, `mocks.recovers` holds only the start record.
- **T4, new:** "N-1's fix: when the other open is refused, the project's Recover can be clicked again". Q's reopen is held and then refused. P's Recover is enabled.
- **K, the kernel seam test** `a_projects_record_recovered_then_its_open_closed_is_not_offered_at_a_reopen_in_the_run_and_is_removed_at_a_normal_end`: unchanged and green, and read again. Under choice 3 it records the record's life after a Recover the page applied and whose open was then closed. That is the ordinary path, and the loss only in the named residual. Its comment is not edited (open point 5).
- **`RecoveryOffer.test.tsx`:** its three renders gain the two required props. No assertion changes.
- **Mutations.** Each is applied in the worker's tree only, observed, then reverted.
  - **M1:** delete the guard of §2 (b). T1 fails at "the second open's filter is untouched by the late reply", with `Applied: zone = 'a'` received.
  - **M2:** drop `openInFlight` from the Recover condition and the early return. T2 fails at its disabled assertion, and T3 likewise.
  - **M3:** delete `AdmissionPanel`'s report effect. T2 fails. This proves the seam from the panel's real state.
  - **M4:** delete the start offer's report effect. T3 fails.
  - **M5:** the panel reports only `true`. T4 fails.
  - A `verify-mutation` run is not an observation of a mutation.

**§5 Runs.**
- **R0:** `git diff --quiet d274603b6d5875df81dde83413f98f32f042f15e <base> --` over the three product files, the two test files, `kernel/src/recovery.rs`, `kernel/src/session_history.rs` and `kernel/tests/recovery.rs` exits 0. Otherwise the work stops and goes to the advisor.
- **R1, the product change on the base tests:** `App.recover.test.tsx` fails exactly T1, with "Expect test to fail".
- **R2, the test changes on the base product:** T1 fails at its filter assertion; T2, T3 and T4 fail at their disabled or enabled assertions; nothing else fails.
- **R3, the head:** both files pass. Then the whole `npx vitest run` and `npx tsc --noEmit`.
- **M1 to M5** as predicted in §4. After each, the restore is checked with `git diff --exit-code <base> -- <file>`.
- **From the repository root:** `node scripts/plan/verify-cites.mjs`, `verify-mutation.mjs --base <base> --head HEAD`, `verify-test-claims.mjs`.
- **End to end, before the product commit (on the base) and after it (at the head):**
  - `node e2e/recover.mjs` (E-RECOVER) and `npm run e2e:reopen` (E-REOPEN), from `frontends/shell`;
  - each on the suites' own launch: `npx tauri dev`, dev server on localhost:5180, CDP port 9223;
  - each predicted to exit 0, as regression runs of the touched components. Neither asserts the window.
  - The custodian's launch-brief standing lines apply.
- **The tree:** `npm ci` in `renderer/bundle-viewer` and `frontends/shell`, then `npm run build`.
- Every run is made in a shared hold, with bounds, `date -u` start and end, and its exit code recorded.
- The gate repeats R2, R3 and M1 to M5.
- **Invalidators, each a stop that goes to the advisor:**
  - R1 or R2 failing any other set;
  - any other test failing;
  - an e2e suite red at the head and green at the base.
- **Falsification:** if R2's T1 passes, the guard's account is wrong.

**§6 Instruments.** Assertions only; no measurement.

**§7 Ceilings and budget.**
- Size, by `git diff --numstat`:
  - `App.tsx` at most 30;
  - `RecoveryOffer.tsx` at most 30;
  - `AdmissionPanel.tsx` at most 12;
  - `App.recover.test.tsx` at most 130;
  - `RecoveryOffer.test.tsx` at most 8;
  - in all, at most 210 over 5 files.
- An overrun is class 8, with §7 not edited. Past 250, the work stops.
- Budget: 240 minutes. The node carries 0.

**§8 Block-on-sight.**
1. The mark is still on T1, or any `fails`, `skip` or `todo` is added.
2. The guard tests anything other than `askedFor` against `admittedDatasetRef.current` (for example a mounted ref), or it runs after any write.
3. A kernel, engine, protocol or src-tauri file is in the diff, or `capabilities/` is.
4. Any string's words change, or a string is added.
5. Discard, the start offer's controls or `confirmOpen` change.
6. A new prop is optional, or has no product caller.
7. The doc comment's first-look or baseline-arm clauses are dropped, or are reworded beyond §2.x.
8. `KNOWN-LIMITATIONS.md` is edited.
9. A claim beyond §1, or a `verify-mutation` run called an observation.

**§9 Gates.**
- Architect: form gate and build gate. docs/01, docs/02, ADR-006 and ADR-037 are checked, and §8 item by item.
- Reviewer: form gate and build gate. The full diff; it repeats the runs of §5.
- The build reviewer signs each clause of §2.x's New against the built code.
- Posture, each in so many words:
  - **(a) docs/09: changes nothing.** No capability, command, data or file.
  - **(b) Data-plane admission of a consumer under ADR-019 and ADR-020: changes nothing.** No consumer, origin or stream. The dropped reply's one `viewport_query` is simply not issued.
  - **(c) The page's calls, its commands and `capabilities/`: change nothing.** The set is unchanged; the occasions of `recover_session` and of one `viewport_query` narrow.
  - **(d) The change reaches no integration binary.**
- Operator: one walkthrough row, the custodian's, outside the diff. From a project's offer, start opening another file: Recover greys while it opens. Reopen the project: the offer shows again.

**The three rules** (the design-direction file, the three rules at lines 20 to 22):
- **"An operation says which records it will use, and how many when that is known, beside its button."** (sub-line span of line 20, verbatim.) Not engaged. No operation is added and no button's words change; R-S6 beside Recover still names the one record's offer.
- **"Scrolling never changes a control that is not open."** (line 21, verbatim.) Kept. No scroll handler is added; Recover's enabled state follows only an open's in-flight state.
- **"Opening a tool never moves the map."** (line 22, verbatim.) Kept. No tool opens and no camera call is added. The fix removes a path where a late reply changed the filter and style on another open's map.

**Where another choice changes the form:**
- Choice 1 drops §2 (c) to (e), T2 to T4 and M2 to M5.
- Choice 2 adds a string (P6, the advisor's) and its raise, a T5, and §8 item 4 reversed for that one string.
- Choice 4 rewrites §2 and §7, moves posture (a) to cannot say, (c) to changes and (d) to reaches, adds protocol/kernel/src-tauri scope, changes K to assert the give-back, and takes the protocol slot.
- Choice 5 adds kernel scope, changes K and the ordinary path, and needs a ruling on ADR-036 §9.

## 4. What a reading cannot settle

1. Whether the native file and folder pickers are modal to the window, so that Recover cannot be clicked while one is up. Settled by the operator row, or a hand check.
2. The size of the gap between the panel entering "opening" and the offer rendering disabled (one effect and a render). Not settled by any run; it is named in §2.x.
3. Whether T3's harness can hold the start offer's and the project offer's lists in order. By reading of seam F5 (`mocks.lists`) it can; R2 and R3 settle it.
4. How often the residual is reached. No run settles a rate; it is not claimed.
5. That PRs 435 and 436 left the path untouched. Read from their forms, not their diffs; R0 settles it against d274603b.

## 5. Open points for the advisor

1. The choice: 1 to 5, recommended 3.
2. Variant 3b: `confirmOpen` also waits for an in-flight project Recover. That closes the Recover-first order too, but T1's steps then no longer reach a late landing (its name's premise fails), and every open waits behind a call that has no Cancel. Default: not taken.
3. Should a dropped reply write a session-log line? The event name would be the advisor's. Default: none.
4. The KNOWN-LIMITATIONS node `known-limitations-n1-recover-clicked-while-another-file-opens-on-main` is still proposed.
   - Its words do not stand in `KNOWN-LIMITATIONS.md` at d274603b: the items go from 88 to 90, and no item names N-1 or this case.
   - Under choice 3, its ordinary-click clauses would be untrue once the fix merges.
   - The node's fate is yours: withdraw it, reword it for the residual, or land it first and remove it with the fix.
5. The kernel seam test's comment "which is the loss": after choice 3 it is true only of the residual. Default: no edit, which keeps the kernel lane out.
6. Should Discard also be disabled while an open is in flight? Default: no.
7. The operator row and its fixture are the custodian's.
8. A lead, by reading, outside N-1 and not graded:
   - after a Recover that was applied, P closed and P reopened in the same run, `reopened` binds the new open to the held record while `handleReopened` shows the project file's state;
   - later steps continue that record;
   - after a crash, recovering it brings back the earlier recovered value for any key the user did not change again, which is not what they last saw.

## Files read (D:/wt/read-main-d274603b)
- state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-28-… (whole)
- state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-07-… (whole)
- state/consults/2026-12-16-n1-recover-reply-lands-after-a-second-open-is-admitted-architect-reading.md (whole)
- governance/forms/frontends/N-1-RECOVER-REPLY-LANDS-AFTER-A-SECOND-OPEN-IS-ADMITTED-SEAM-TEST-PREREGISTRATION.md (whole)
- governance/PLAN.yaml (the three N-1 nodes by grep; the summaries of the fix node and the KL node)
- governance/forms/frontends/E-1-FIX-A-PAN-AFTER-A-PAUSED-VIEW-ISSUES-THE-NEW-VIEWS-TILES-PREREGISTRATION.md (lines 1–60, §1 to §9, the heading list)
- governance/forms/frontends/C-3-FIX-THE-BUDGET-CHECK-COUNTS-WHAT-A-BATCH-WOULD-ADD-PREREGISTRATION.md (grep hits: App.tsx, §2.1, §7 sizes)
- governance/forms/kernel/B2-1C-STEP-3-RECOVERY-OFFER-PREREGISTRATION.md (the heading grep, from its preview only; the saved full output was not opened; §2.1 to §2.10)
- state/directives/2026-12-17-the-humans-message-design-direction-… (lines 15–24)
- KNOWN-LIMITATIONS.md (greps for recover, N-1, "second open", item headings; items 75–76)
- frontends/shell/src/project/RecoveryOffer.tsx (whole)
- frontends/shell/src/App.tsx (projectOffer and saver; `handleAdmitted` to `heldProject`; `confirmOpen`; close effect; symbol greps)
- frontends/shell/src/admission/AdmissionPanel.tsx (`isOpenInFlight`, `openCancelKey`; `AdmitPathDeps` to the two Open controls)
- frontends/shell/src/App.recover.test.tsx (from the end of the previous test to the end of the file)
- frontends/shell/src/project/RecoveryOffer.test.tsx (greps)
- frontends/shell/src/filter/FilterPanel.tsx (greps)
- frontends/shell/src-tauri/src/commands.rs (`list_recoverable` to `discard_and_log`)
- frontends/shell/src-tauri/capabilities/default.json (whole)
- kernel/src/recovery.rs (`Reservation` to `push`; GATE grep)
- kernel/src/session_history.rs (module doc to the start of `create`)
- kernel/tests/recovery.rs (the N-1 test)
- kernel/src (close/retain greps)
- frontends/shell/e2e/README.md (the reopen, second-open and recovery-offer specs; run-command grep)
- frontends/shell/e2e/recover.mjs, e2e/lib.mjs, vite.config.ts, src-tauri/tauri.conf.json (port greps)
- protocol/skp/src/v0/mod.rs (SKP_VERSION grep); the `skp/0.18` count across the tree
- docs/README.md (grep 09)
- the list of test files naming AdmissionPanel (grep)

REPORT PATH: state/drafts/2026-12-21-n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for-form-architect-draft.md
No call was refused.
