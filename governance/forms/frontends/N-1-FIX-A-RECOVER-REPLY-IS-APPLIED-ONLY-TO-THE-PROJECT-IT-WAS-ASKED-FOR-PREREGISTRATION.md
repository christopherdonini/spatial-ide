# frontends/shell: N-1's fix — a Recover reply is applied only to the project it was asked for (n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for) — full form, all four gates

*File: `governance/forms/frontends/N-1-FIX-A-RECOVER-REPLY-IS-APPLIED-ONLY-TO-THE-PROJECT-IT-WAS-ASKED-FOR-PREREGISTRATION.md`. PLAN node `n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for`, S2. It depends on E-1's fix and C-3's fix, both merged (pull requests 435 and 436).*
*Drafted by the architect (claude-opus-5-5), by reading only, from main d274603b6d5875df81dde83413f98f32f042f15e, and completed for choice 3 under ADV-2026-12-21-09. Nothing was run, and every outcome below is a prediction.*
*Committed before any code. Append-only once committed. Self-references are by section, amendment and item, never by line. Rulings are cited by id and item. Every sentence about a ruling is a paraphrase, and none is the human's words. Text marked verbatim is byte-copied from the file named, at main d274603b6d5875df81dde83413f98f32f042f15e.*
*Form: full, all four gates (ADV-2026-12-16-28 item 4; ADV-2026-12-17-07 item 2).*

**§0 Disclosure.**
- **Authority.**
  - ADV-2026-12-21-09 (`state/directives/2026-12-21-advisor-ruling-adv-2026-12-21-09-n1-fix-choice-3-the-guard-and-prevention-at-the-page-item-89-for-the-residual.md`):
    - item 1: choice 3 (§2);
    - item 2: variant 3b not taken (§2, §8);
    - item 3: no session-log line for a dropped reply (§2, §8);
    - item 4: KNOWN-LIMITATIONS item 89 for the residual (§2.y, §5, §7, §8);
    - item 5: the kernel seam test's comment, Discard and the operator row (§2, §4, §8, §9);
    - item 7: this body, and the gates' posture sentences (§9).
    - Its item 6 places a lead outside this form.
  - ADV-2026-12-16-28 items 4 and 6.
  - ADV-2026-12-17-07 items 2, 4 and 5, and item 3, whose words are not landed (§2.y).
  - All of these are the advisor's rulings under the delegation of 2026-11-13, not the human's words.
- **Evidence, not Authority:**
  - the architect's reading, `state/consults/2026-12-16-n1-recover-reply-lands-after-a-second-open-is-admitted-architect-reading.md`;
  - the seam form, `governance/forms/frontends/N-1-RECOVER-REPLY-LANDS-AFTER-A-SECOND-OPEN-IS-ADMITTED-SEAM-TEST-PREREGISTRATION.md`, with its Amendment 1;
  - the two seam tests of pull request 430;
  - the architect's draft of this form, `state/drafts/2026-12-21-n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for-form-architect-draft.md`.
- **Facts to confirm at the base, by symbol** (paraphrase, except the spans marked verbatim):
  - **F1, the offer.** In `frontends/shell/src/project/RecoveryOffer.tsx`, `RecoveryOffer`'s `recover`, project arm (`projectDataset !== null`), awaits `admitRecovered(entry.record, newCancelKey(), projectDataset)`. On `applied` it calls, verbatim, `onRecovered(null, outcome.recovery, entry.file);`, whether or not the offer is still mounted. Its buttons read, verbatim, `const idle = !busy && !isOpenInFlight(state);`, which is the offer's own state only.
  - **F2, the host and the kernel.** In `frontends/shell/src-tauri/src/commands.rs`, `recover_on_page` sends a request that carries a dataset straight to `spawn_blocking`, with no page gate. In `kernel/src/recovery.rs`, `StepRecorder::recover_session` → `adopt_bound` → `bindable` → `cut` → `push` binds the open (`open.bound`) and pushes the `Record` held by `Holder::Project` before it replies.
  - **F3, the second open.** In `frontends/shell/src/App.tsx`:
    - `handleReopened` calls `handleAdmitted` (which writes `admittedDatasetRef` first) and then `setProjectOffer(next.dataset)`;
    - the project offer mounts only while `projectOffer === admitted.dataset`, keyed by `projectOffer`;
    - the close effect over `selectClosable` closes the first handle.
  - **F4, the late reply.** In `App.tsx`, `handleRecovered`'s null arm takes `resource` from `admittedDatasetRef.current`. For each filter step it runs `commit`. It issues one `issueQueryRef` query, reported by `reportViewportOutcome`, then runs `styleTransitions` and sets `lastCommittedStyle`. It records no step and raises no R-S4 notice.
  - **F5, the record.** In `kernel/src/session_history.rs`, `StepRecorder::reopened` binds a later reopen of the project in the same run to a record this recorder holds. In `recovery.rs`, `held_names` makes `list_recoverable` skip that record. `StepRecorder::end_session` removes it.
  - **F6, the panel.** `frontends/shell/src/admission/AdmissionPanel.tsx` `isOpenInFlight` reads, verbatim, `return state.kind === "opening" || (state.kind === "refused" && state.inFlight);`. The two Open controls and the handle's `requestPick` and `requestProjectPick` (the command bar's route) read it. `App`'s `confirmOpen` resolves true at once when no export run stands.
  - **F7, the page harness.** `frontends/shell/src/App.recover.test.tsx`, as the seam form's F5 has it. `mocks.reopenReply` and `mocks.recoverReply` can each return a held promise, and `mocks.lists` queues list replies.
  - **F8, the neighbours.** E-1's fix and C-3's fix touch none of the files of §2 (their forms' §2.7 and §7).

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

**§2 The change** (ADV-2026-12-21-09 item 1, choice 3).
- Product code: `frontends/shell/src/App.tsx`, `frontends/shell/src/project/RecoveryOffer.tsx` and `frontends/shell/src/admission/AdmissionPanel.tsx`.
- Record text: `KNOWN-LIMITATIONS.md`, item 89 alone (§2.y).
- (a) `RecoveryOffer`'s `onRecovered` gains a fourth parameter, `askedFor: string | null`. The project arm passes `projectDataset`; the start arm passes `null`.
- (b) `handleRecovered`: when `next === null && askedFor !== admittedDatasetRef.current`, return first, before any read or write.
- (c) `AdmissionPanel` gains the required prop `onOpenInFlightChange: (inFlight: boolean) => void`, called from an effect on `isOpenInFlight(state)`.
- (d) `RecoveryOffer` gains two required props:
  - `onOpenInFlightChange`, the same report for its own `runAdmitPath` state;
  - `openInFlight: boolean`, read only when `projectDataset !== null`, which disables the Recover button and returns early at the start of `recover`'s project arm.
- (e) `App` holds two booleans, one per reporter: `AdmissionPanel`, and the start instance (`projectDataset === null`). It passes their OR as `openInFlight` to the project instance and `false` to the start instance. The project instance's `onOpenInFlightChange` writes neither boolean, so its mount cannot report `false` over an open the start offer has in flight.
- (f) The doc comment correction below. In `RecoveryOffer.tsx`'s file comment, "(`admission/AdmissionPanel.tsx`, not edited)" becomes "(`admission/AdmissionPanel.tsx`)", since this piece edits that file.
- Discard, the start offer's controls, `confirmOpen` and every string the app shows are unchanged.
- **Binding, by ADV-2026-12-21-09:**
  - `confirmOpen` gains no wait on an in-flight Recover: variant 3b is not taken (item 2);
  - a dropped reply writes no session-log line and raises no condition (item 3);
  - Discard keeps its present enabled state while an open is in flight (item 5);
  - `kernel/tests/recovery.rs`, including the doc comment of its N-1 test, is not edited (item 5);
  - the lead on a later reopen of the same project in the same run is a node of its own, and nothing of it is in this piece (item 6).
- Under the constitution:
  - shell control plane only (docs/02);
  - ADR-006: Recover stays a workspace mutation with no step recorded, and the guard adds no class;
  - docs/01: no canvas work is blocked; only a control's enabled state changes;
  - ADR-037's page gate is untouched;
  - no new constant.
- `release/v0.2`: nothing goes there (ADV-2026-12-17-07 item 4).

**§2.x The doc comment of `handleRecovered`** (`App.tsx`, symbol `handleRecovered`, ADV-2026-12-17-07 item 5). It is not the human's wording.
- **Old, verbatim, two sub-line spans** of the comment's fourth line, byte-copied from `frontends/shell/src/App.tsx` at main d274603b6d5875df81dde83413f98f32f042f15e. Both spans are on one line, whose sha256, over the whole line with its LF at that commit, is bd3fe62122f36468f8551ef2510aa1de97da4a90f2700e42e1a90b79b5516557.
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
  3. Not covered (AUTONOMY §31), named: a reply that lands after another open is admitted, where that open started before Recover's click and the offer had not yet rendered it as in flight, or started after the click and was admitted inside Recover's call. An `applied` reply comes only after the kernel has bound the record (`adopt_bound`, `push`), so when the page drops it the record is not offered again in that run (`reopened`, `held_names`) and a normal end removes it (`end_session`). That is the loss. An open started in either way that is refused or cancelled, or admitted after the reply lands, drops nothing.
  4. The first-look clause and the baseline-arm clause stay in substance.
- **New words.** They are the architect's, not the human's or the advisor's, and the worker applies them as written. The build reviewer signs each clause against the built code. A clause it cannot sign goes to the advisor with its words before any correction is committed.
  - In place of span 1:
    ```text
    whose steps apply to the open on the map only while it is the open they were asked for (`askedFor`, read against `admittedDatasetRef`); a reply that lands after another open is admitted applies nothing, and the offer does not enable Recover while an open is in flight (`openInFlight`)
    ```
  - In place of span 2:
    ```text
    Not covered, AUTONOMY section 31: when another open is admitted before the reply lands, having started before Recover's click while the offer had not yet shown it in flight, or after the click and inside Recover's call, a reply the kernel gave after binding the project's record to that project's open is dropped, so the record is not offered again in the run and a normal end removes it; the first look of the open on the map, answered after this query's refusal, can clear that refusal; nor the baseline arm, a dev-only switch, whose 120 ms throttle can leave this query unissued).
    ```

**§2.y KNOWN-LIMITATIONS item 89, for the residual** (ADV-2026-12-21-09 item 4).
- **What it records.** `KNOWN-LIMITATIONS.md` gains item 89, in that number's place between item 88 and item 90. It is for the residual alone: the two timing-only cases of §2.x's clause 3, in which the first project's record is lost.
- **Its words.** Its heading and text are the advisor's, ruled before the build gates from §2.x's statement of the residual and the build's tests. This form holds no words for it, and no worker or gate drafts any.
- **What is not landed.** The words of ADV-2026-12-17-07 item 3 are not landed. The custodian re-describes the node `known-limitations-n1-recover-clicked-while-another-file-opens-on-main` in this form's commit.
- **The step that enters it.** After the product and test commits, the worker enters the heading and the text byte for byte from the fences of the advisor's ruling that words item 89. The pull request body names that ruling by id and path. The item is laid out as the neighbouring items are.
  - The item's comment names: that ruling by id and path; this form by path; T1 to T4 by name; and, by symbol, where the code does each clause (`handleRecovered` in `App.tsx`; `StepRecorder::adopt_bound`, `StepRecorder::push` and `held_names` in `kernel/src/recovery.rs`; `StepRecorder::reopened` and `StepRecorder::end_session` in `kernel/src/session_history.rs`). It gives no line number.
  - If that ruling is not on main when the build reaches this step, the step stops and the work goes to the advisor.
- **The byte check.** Before the build gates, a script in a file makes the check, and its output and exit code are recorded in the pull request body:
  - it takes item 89's lines from the line that starts `89. ` up to its comment;
  - it removes the `89. ` prefix and each line's leading indentation;
  - it compares the heading line, and the text's lines joined with single spaces, each with its fence line in the ruling, byte for byte.
  - If the ruling does not give item 89 as one fence line for the heading, its bold markers included, and one for the text, as ADV-2026-12-17-07 item 3 gives its item, the step stops and goes to the advisor before the item is entered.
  - A mismatch stops the work, and the item goes to the advisor. The check is never edited by its runner after a failure.
- **No other line of `KNOWN-LIMITATIONS.md` changes,** and no other item's number moves.
- **The build reviewer** signs each clause of item 89 against the built code. A clause it cannot sign stops the piece and goes to the advisor.

**§3 Fixtures.** None. The page harness of `App.recover.test.tsx` (seam form F5).

**§4 Tests.** Files: `frontends/shell/src/App.recover.test.tsx` and `frontends/shell/src/project/RecoveryOffer.test.tsx`. `kernel/tests/recovery.rs` is read and not edited.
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
  - The start list holds one `unsaved-` record. The start offer's Recover is clicked, with its reply held, and P is then reopened, so that P's offer mounts while the start offer's open is in flight.
  - Assertions: P's Recover is disabled; after release, `mocks.recovers` holds only the start record.
- **T4, new:** "N-1's fix: when the other open is refused, the project's Recover can be clicked again".
  - Q's reopen is held. P's Recover is disabled ("Recover cannot be clicked while another open is in flight").
  - Q's reopen is then refused with a code other than `engine.cancelled`, so that the panel's state is "refused". P is still on the map, P's offer is shown, and its Recover is enabled ("Recover can be clicked again after the other open is refused").
- **K, the kernel seam test** `a_projects_record_recovered_then_its_open_closed_is_not_offered_at_a_reopen_in_the_run_and_is_removed_at_a_normal_end`: unchanged and green, and read again.
  - After this fix it records the record's life after a Recover the page applied and whose open was then closed. That is the ordinary path, and it is the loss only in the residual of §2.x's clause 3 and §2.y.
  - The test and its comment are not edited (ADV-2026-12-21-09 item 5).
- **`RecoveryOffer.test.tsx`:** its three renders gain the two required props. No assertion changes.
- **Mutations.** Each is applied in the worker's tree only, observed, then reverted.
  - **M1:** delete the guard of §2 (b). T1 fails at "the second open's filter is untouched by the late reply", with `Applied: zone = 'a'` received.
  - **M2:** drop `openInFlight` from the Recover condition and the early return. T2 fails at its disabled assertion, and T3 and T4 likewise.
  - **M3:** delete `AdmissionPanel`'s report effect. T2 fails, and T4 at its first disabled assertion. This proves the seam from the panel's real state.
  - **M4:** delete the start offer's report effect. T3 fails.
  - **M5:** `AdmissionPanel`'s report effect returns before it reports while `state.kind === "refused"`. T4 fails at "Recover can be clicked again after the other open is refused", and T1, T2 and T3 pass. Any other failure is recorded by name and is not a stop.
  - **M6:** `App` passes the start instance's report to the project instance as well. T3 fails at its disabled assertion.
  - Reached by no row, and declared: the early return at the start of `recover`'s project arm (a disabled button takes no click in the harness), and the panel's report of a remediation resubmit in flight (`state.kind === "refused" && state.inFlight`).
  - A `verify-mutation` run is not an observation of a mutation.

**§5 Runs.**
- **R0:**
  - `git diff --quiet d274603b6d5875df81dde83413f98f32f042f15e <base> --` over the three product files, the two test files, `kernel/src/recovery.rs`, `kernel/src/session_history.rs` and `kernel/tests/recovery.rs` exits 0;
  - at `<base>`, `KNOWN-LIMITATIONS.md` holds no item numbered 89.
  - Otherwise the work stops and goes to the advisor.
- **R1, the product change on the base tests:** `App.recover.test.tsx` alone is run, and it fails exactly T1, with "Expect test to fail". `RecoveryOffer.test.tsx` is not run at R1: its base renders lack the two required props.
- **R2, the test changes on the base product:** T1 fails at its filter assertion. T2, T3 and T4 each fail at their first disabled assertion. Nothing else fails.
- **R3, the head:** both files pass. Then the whole `npx vitest run` and `npx tsc --noEmit`.
- **M1 to M6** as predicted in §4. After each, the restore is checked with `git diff --exit-code HEAD -- <file>`.
- **From the repository root:** `node scripts/plan/verify-cites.mjs`, `verify-mutation.mjs --base <base> --head HEAD` and `verify-test-claims.mjs`, each predicted to exit 0. They run after item 89 is entered, and so before the build gates.
- **The item 89 byte check** (§2.y), after the item is entered and before the build gates. Predicted: a match for the heading and for the text, and exit 0.
- **End to end, before the product commit (on the base) and after it (at the head):**
  - `node e2e/recover.mjs` (E-RECOVER) and `npm run e2e:reopen` (E-REOPEN), from `frontends/shell`;
  - each on the suites' own launch: `npx tauri dev`, dev server on localhost:5180, CDP port 9223;
  - each predicted to exit 0, as regression runs of the touched components. Neither asserts the window.
  - The custodian's launch-brief standing lines apply.
- **The tree:** `npm ci` in `renderer/bundle-viewer` and `frontends/shell`, then `npm run build`.
- Every run is made in a shared hold, with bounds, `date -u` start and end, and its exit code recorded.
- The gate repeats R2, R3 and M1 to M6.
- **Invalidators, each a stop that goes to the advisor:**
  - R1 or R2 failing any other set;
  - any other test failing;
  - an e2e suite red at the head and green at the base.
- **Falsification:** if R2's T1 passes, the guard's account is wrong.

**§6 Instruments.** Assertions only; no measurement.

**§7 Ceilings and budget.**
- Size, insertions plus deletions, by `git diff --numstat <base>...HEAD`:
  - `App.tsx` at most 30;
  - `RecoveryOffer.tsx` at most 30;
  - `AdmissionPanel.tsx` at most 12;
  - `App.recover.test.tsx` at most 130;
  - `RecoveryOffer.test.tsx` at most 8;
  - `KNOWN-LIMITATIONS.md` at most 20, item 89 and its comment alone (§2.y);
  - in all, at most 230 over 6 files.
- An overrun is recorded as class 8, with §7 not edited. Past 270, the work stops and goes to the advisor.
- Budget: 240 minutes. The node carries 0.

**§8 Block-on-sight.**
1. The mark is still on T1, or any `fails`, `skip` or `todo` is added.
2. The guard tests anything other than `askedFor` against `admittedDatasetRef.current` (for example a mounted ref), or it runs after any write.
3. A kernel, engine, protocol or src-tauri file is in the diff, `kernel/tests/recovery.rs` included, or `capabilities/` is (ADV-2026-12-21-09 item 5).
4. A word of a string the app shows changes, or such a string is added. Item 89 is record text, not such a string.
5. Discard, the start offer's controls or `confirmOpen` change, or anything waits on an in-flight Recover before an open starts (ADV-2026-12-21-09 items 2 and 5).
6. A new prop is optional, or has no product caller, or the project instance's `onOpenInFlightChange` writes either of `App`'s two booleans (§2 (e)).
7. The doc comment's first-look or baseline-arm clauses are dropped, or are reworded beyond §2.x.
8. Any of the following (ADV-2026-12-21-09 item 4):
   - a line of `KNOWN-LIMITATIONS.md` other than item 89 and its comment changes;
   - item 89's heading or text differs by a byte from the advisor's ruling, read as §2.y states;
   - item 89's words come from anyone but the advisor;
   - item 89 is entered without the byte check's recorded output;
   - the words of ADV-2026-12-17-07 item 3 are landed.
9. A claim beyond §1, or a `verify-mutation` run called an observation.
10. A dropped reply writes a session-log line or raises a condition (ADV-2026-12-21-09 item 3).

**§9 Gates.**
- Architect: form gate and build gate. docs/01, docs/02, ADR-006 and ADR-037 are checked, and §8 item by item.
- Reviewer: form gate and build gate. The full diff; it repeats the runs of §5.
- Suites: the shell CI run and the checks of §5 (`verify-cites`, `verify-mutation`, `verify-test-claims`, the item 89 byte check) are green before the build gates.
- The build reviewer signs each clause of §2.x's New words and each clause of item 89 against the built code (§2.x; §2.y).
- **Posture** (ADV-2026-12-21-09 item 7). Each of the four gates states each part below in so many words, and says whether the piece changes it: the form gates against this form, and the build gates against the built diff. The predictions, which item 89 changes in no part:
  - **(a) docs/09: changes nothing.** No capability, command, data or file.
  - **(b) Data-plane admission of a consumer under ADR-019 and ADR-020: changes nothing.** No consumer, origin or stream. The dropped reply's one `viewport_query` is simply not issued.
  - **(c) The page's calls, its commands and `capabilities/`: change nothing.** The set is unchanged; the occasions of `recover_session` and of one `viewport_query` narrow.
  - **(d) The change reaches no integration binary.**
- **Operator:** one walkthrough row, the custodian's, outside the diff, with its fixture named by the custodian. From a project's offer, start opening another file: Recover greys while it opens. Reopen the project: the offer shows again. The merge does not wait for a sitting (ADV-2026-12-21-09 item 5).

**The three rules** (the human's message of 2026-12-17 on the design direction, `state/directives/2026-12-17-the-humans-message-design-direction-for-map-studio-the-finder-prototype-as-reference-panels-history-command-bar-three-rules-a-finishing-pass.md`, item 5; ADV-2026-12-17-39 item 4). Each rule is given here in paraphrase.
- **The first rule** (an operation names, beside its button, the records it will use and their count when known): not engaged. No operation is added, and no button's words change. R-S6 beside Recover still names the one record's offer.
- **The second rule** (scrolling never changes a control that is not open): kept. No scroll handler is added, and Recover's enabled state follows only an open's in-flight state.
- **The third rule** (opening a tool never moves the map): kept. No tool opens and no camera call is added. The fix removes a path where a late reply changed the filter and style on another open's map.

**§10 Amendments**

*Opens empty; append-only.*

### Amendment 1

Made after the piece's results were seen: the build had run R0 to R3, the e2e runs and M1 to M6 when it stopped at §5's checks. A deviation recorded with its reason, on the advisor's ruling ADV-2026-12-21-18; none of it is the human's words. The build worker's report is filed at state/consults/gates/2026-12-21-n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for-build-worker-report.md.

1. The deviation. §5 predicts that `verify-mutation.mjs --base <base> --head HEAD` exits 0. At the build's head f716a6f03146b74e22df3fb589b415f646420acd it exited 1. It marked T1 ok and T2, T3 and T4 MISS, and its last line was, verbatim:
   ```text
   verify:mutation FAIL — 3 of 4 new test(s) have no recorded mutation naming them.
   ```
   The cause is this form's: §4 orders the recorded-mutation comment on T1 only, while the check needs one naming each new test, and T2, T3 and T4 are new.

2. The order. A recorded-mutation comment stands above each of T2, T3 and T4 in frontends/shell/src/App.recover.test.tsx, naming the mutations of §4 already observed red against that test:
   - T2: M2 and M3;
   - T3: M2, M4 and M6;
   - T4: M2, M3 and M5.
   Each comment names where its mutations were observed, the test commit b76c4a0edd94f9b8edfe19245f2b756e86055f63, and the worker's log of each run in its run folder: w-23-m2.log for M2, w-24-m3.log for M3, w-25-m4.log for M4, w-26-m5.log for M5 and w-27-m6.log for M6. The three comments are added in one commit with nothing else. No assertion and no product line changes.

3. The second deviation. §4 puts T1's observation of M1 at `<base>`, where the guard that M1 deletes does not exist. T1's comment stands as the worker wrote it: it says that M1 was observed at the product commit d5ecda40f7e7cd4e08ef6d055a10be62a61f13bb, with T1's text in the working tree. M1 was red against T1 again at b76c4a0e (w-22-m1.log).

4. After that commit, the mutation check, verify-cites and verify-test-claims run again from the repository's root, and the two test files run once more; each is predicted to exit 0. A second exit other than 0 from any of them stops the build and goes to the advisor. A run of the mutation check is still no observation of a mutation, as §4 says.

5. Both build gates read this amendment with the form and resolve each of its clauses. The reviewer checks, from the worker's logs at b76c4a0e, that each mutation named above a test was red against that test (ADV-2026-12-21-18 item 5).

### Amendment 2

Made after the piece's results were seen: the build had made the comments commit that Amendment 1 orders and run the mutation check once at it. A deviation recorded with its reason, on the advisor's ruling ADV-2026-12-21-21; none of it is the human's words. The build worker's second report is filed at state/consults/gates/2026-12-21-n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for-build-worker-report-2.md.

1. The second exit. Amendment 1 item 4 predicts that the mutation check exits 0 after the comments commit. At that commit, 7c650fc7f40f4c27527c3a20afd64a7a2660ce27, it exited 1. It marked T1, T2 and T3 ok and T4 MISS, and its last line was, verbatim:
   ```text
   verify:mutation FAIL — 1 of 4 new test(s) have no recorded mutation naming them.
   ```
   The cause: the check wants the word that marks a recorded mutation within its window of the test's name (`MUTATION_WINDOW` in scripts/plan/verify-mutation.mjs), and the comment above T4 is longer than the window. That word stands only at the start of the comment's first line, and that is farther from T4's name than the window reaches. The check is right and stays as it is.

2. The order. The comment above T4 is laid out again, with nothing of what it says changed: its second line also begins with the words RECORDED MUTATION, and each line names the mutations it records. The sets, the commit of the observation and the logs stay as Amendment 1 item 2 gives them. It is made in one commit with nothing else; no assertion and no product line changes.

3. After that commit the four checks of Amendment 1 item 4 run again, each predicted to exit 0, and then the build publishes. A third exit other than 0 from any of them stops the build and goes to the advisor. A run of the mutation check is still no observation of a mutation.

4. Both build gates read this amendment and Amendment 1 with the form and resolve each of their clauses.

### Amendment 3

Made after the build gates were read, on the advisor's ruling ADV-2026-12-21-24 (`state/directives/2026-12-21-advisor-ruling-adv-2026-12-21-24-n-1-both-build-gates-taken-fence-x2-replaces-fence-x-and-the-reviewers-words-for-the-parentheses.md`); none of it is the human's wording. No line above it is edited.

1. Item 89's text follows fence X2 of ADV-2026-12-21-24 in place of fence X of ADV-2026-12-21-15. Fence H of ADV-2026-12-21-15 stands as its heading. Fence X2 drops the clause the reviewer could not sign and states both orders of the timing case the architect found (ADV-2026-12-21-24 items 2 and 3).
2. Item 89's comment takes the architect's paragraph from part 5 of its build gate report (`state/consults/gates/2026-12-21-n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for-build-gate-architect.md`), as it stands, and names ADV-2026-12-21-24 beside ADV-2026-12-21-15 (item 4).
3. The doubled parentheses in the doc comment of `handleRecovered` take the reviewer's words from its finding D-1 (`state/consults/gates/2026-12-21-n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for-build-gate-reviewer.md`; item 5).
4. The same build worker makes one commit with the three changes. It runs the item's byte check against fences H and X2 and the three checks from the repository's root, once each. Any exit other than 0, or a line that differs, stops it and goes to the advisor. Then it publishes, and the pull request's body lists the two comment changes with their authors (item 6).
5. The reviewer's second attempt is a narrow read of that commit: fence X2 clause by clause against the built code, the order of item 2 included, with the architect's clause check before it; the two comment changes; the byte check by its own comparison. The architect is not run again (item 7).

### Amendment 4

Made after the reviewer's narrow read was filed (`state/consults/gates/2026-12-21-n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for-build-narrow-read-reviewer.md`), on the advisor's ruling ADV-2026-12-21-25 (`state/directives/2026-12-21-advisor-ruling-adv-2026-12-21-25-n-1-the-narrow-read-taken-n-d1-closed-in-the-reviewers-words-fence-x3-replaces-fence-x2.md`); none of it is the human's wording. No line above it is edited.

1. Item 89's text follows fence X3 of ADV-2026-12-21-25 (1468 bytes with its line feed, sha256 0401709507a843a760c33e0484c99d387a4cb4d9407b4966b05f8db79e447f71) in place of fence X2 of ADV-2026-12-21-24. Fence X3 is fence X2 with one clause in the reviewer's words (item 3). Fence H of ADV-2026-12-21-15 stands as its heading.
2. Item 89's comment takes the reviewer's two changes to the architect's paragraph under its finding N-D1, word for word, and names ADV-2026-12-21-25 (item 4).
3. The same build worker makes one commit with these changes and nothing else, runs the item's byte check against fences H and X3 and the three checks once each, publishes, and the pull request leaves draft. No further read by a gate (items 5 and 6).

### Amendment 5

The main-in, by the standing rule of ADV-2026-12-12-25 item 8; none of it is the human's wording. No line above it is edited.

1. Main changed KNOWN-LIMITATIONS.md, a file of this piece, after the branch was cut. Main at 41ae429aefae4345db0ff7578dc73db5d97c4960 was merged into the branch by git alone, with no conflict and no hand edit, as 512de8fcf1701aabfe88754dc9f0faeac56463c7. The worker's report is `state/consults/gates/2026-12-21-n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for-build-worker-report-6.md`.
2. The reviewer read the merge narrowly, a PASS with no finding: `state/consults/gates/2026-12-21-n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for-main-in-narrow-read-reviewer.md`.

### Amendment 6

The second and third main-in, by the standing rule of ADV-2026-12-12-25 item 8 and by ADV-2026-12-24-21 item 2; none of it is the human's wording. No line above it is edited.

1. Main was taken in twice more, by git alone, with no conflict and no hand edit: main at e6b517bf84461e5c332e09dfd9e5d9118e156172 as 8e0d344ba795f1a3f813c129828dd54dca217f87, and main at 096831fba1e7ea32e46438341dee129bf655de01 as b3b637edd728c69075a78dfca4daecca08445acc. The workers' reports: `state/consults/gates/2026-12-24-n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for-main-taken-in-again-worker-report.md` and `state/consults/gates/2026-12-24-n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for-main-taken-in-after-479-worker-report.md`.
2. The reviewer read the two merges as one, a PASS with no finding: `state/consults/gates/2026-12-24-n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for-main-in-after-479-narrow-read-reviewer.md`.
3. At b3b637edd the shell's build, its typecheck, its whole suite, the recover suite and the reopen suite are green, and the custodian ran the three checks of section 5 there once each: the citations of KNOWN-LIMITATIONS.md, the test claims, and the mutation check with main's 096831fba as the base. Each exited 0.
4. The piece changes no Rust, Cargo or workflow file, so the human's approval of ADV-2026-12-22-16 governs its macOS job. The Rust files at b3b637edd are the same as at main's 00c2be8e3, whose Rust run is green on macOS, Windows and Ubuntu.

### Amendment 7

The closing amendment, references only; none of it is the human's wording. No line above it is edited.

1. Pull request 466 was merged at `764d3ff1354ad0eca5e5a031d9ffe492ab3227ae` on 2026-12-24, head `b3b637edd728c69075a78dfca4daecca08445acc`; the merge check is `state/consults/merge-checks/PR-466-b3b637edd728.md`.
2. Item 4 of Amendment 6 was not used. The Rust workflow was started twice by hand at the head: in run 51574596713 the macOS job ended with no machine and no step run, and in run 51578235288 Windows, Ubuntu and macOS are green, twelve steps each.
3. §7 holds: six files, 109 lines added and 23 removed against main at the merge base, no overrun.
