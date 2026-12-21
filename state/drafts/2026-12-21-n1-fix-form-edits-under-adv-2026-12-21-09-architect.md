N-1 FORM EDITS FOR ADV-2026-12-21-09: edits 26; form first line "**Path:** `governance/forms/frontends/N-1-FIX-A-RECOVER-REPLY-IS-APPLIED-ONLY-TO-THE-PROJECT-IT-WAS-ASKED-FOR-PREREGISTRATION.md`. Full form, four gates. PLAN node `n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for`. It depends on E-1's and C-3's fixes (both merged)."; form last line "- Choice 5 adds kernel scope, changes K and the ordinary path, and needs a ruling on ADR-036 §9."

Notes for the custodian:
- **Where the form text sits.** In my section 3 as handed back, the form text runs from the first-line quote above to the last-line quote above. The heading `## 3. The form, as a draft (choice 3)` is not form text. After the edits, the first line is the `# frontends/shell: N-1's fix …` title (EDIT 1) and the last line is `*Opens empty; append-only.*` (EDIT 26).
- **How the edits were made.** I made them from my hand-back text. ADV-2026-12-21-09 and the filed draft are not in the reader at d274603b, so I did not read the ruling. Items 1 to 5 and 7 are entered from your paraphrase.
- **The ruling must be on main before the form's commit.** The form cites ADV-2026-12-21-09 as Authority, and nothing tracked may cite an untracked file as Authority.
- **A placeholder for you to fill.** EDIT 5 leaves the token `SHA256-OF-THE-LINE` for your filing script. It is the sha256 of `handleRecovered`'s doc-comment line that holds both spans, taken at d274603b. I ran no command.
- **Two corrections to my own draft:**
  - T4, as drafted, would have passed on the base. EDIT 9 adds a disabled assertion while the other open is held, and EDIT 13 corrects R2's prediction to match.
  - M5, as drafted, could also have disabled Recover at T1's own click. EDIT 11 redefines M5 so that only T4 fails.
- **The three rules.** EDIT 25 states them in paraphrase and cites them by item 5 of the design-direction message. My draft had marked them verbatim with bold added and cited them by line number.

EDIT 1
````OLD
**Path:** `governance/forms/frontends/N-1-FIX-A-RECOVER-REPLY-IS-APPLIED-ONLY-TO-THE-PROJECT-IT-WAS-ASKED-FOR-PREREGISTRATION.md`. Full form, four gates. PLAN node `n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for`. It depends on E-1's and C-3's fixes (both merged).
````
````NEW
# frontends/shell: N-1's fix — a Recover reply is applied only to the project it was asked for (n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for) — full form, all four gates

*File: `governance/forms/frontends/N-1-FIX-A-RECOVER-REPLY-IS-APPLIED-ONLY-TO-THE-PROJECT-IT-WAS-ASKED-FOR-PREREGISTRATION.md`. PLAN node `n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for`, S2. It depends on E-1's fix and C-3's fix, both merged (pull requests 435 and 436).*
*Drafted by the architect (claude-opus-5-5), by reading only, from main d274603b6d5875df81dde83413f98f32f042f15e, and completed for choice 3 under ADV-2026-12-21-09. Nothing was run, and every outcome below is a prediction.*
*Committed before any code. Append-only once committed. Self-references are by section, amendment and item, never by line. Rulings are cited by id and item. Every sentence about a ruling is a paraphrase, and none is the human's words. Text marked verbatim is byte-copied from the file named, at main d274603b6d5875df81dde83413f98f32f042f15e.*
*Form: full, all four gates (ADV-2026-12-16-28 item 4; ADV-2026-12-17-07 item 2).*
````

EDIT 2
````OLD
**§0 Disclosure.**
- Authority: ADV-2026-12-16-28 items 4 and 6; ADV-2026-12-17-07 items 2 and 5; the advisor's ruling on this draft.
- Evidence, not Authority: the reading; the seam form with Amendment 1; the seam tests of PR 430.
- Facts to confirm at the base, by symbol: §1 of this report, line by line.
````
````NEW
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
  - ADV-2026-12-17-07 items 2 and 5.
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
````

EDIT 3
````OLD
**§2 The change.** `App.tsx`, `RecoveryOffer.tsx` and `AdmissionPanel.tsx`.
````
````NEW
**§2 The change** (ADV-2026-12-21-09 item 1, choice 3).
- Product code: `frontends/shell/src/App.tsx`, `frontends/shell/src/project/RecoveryOffer.tsx` and `frontends/shell/src/admission/AdmissionPanel.tsx`.
- Record text: `KNOWN-LIMITATIONS.md`, item 89 alone (§2.y).
````

EDIT 4
````OLD
- Discard, the start offer's controls, `confirmOpen` and every string are unchanged.
````
````NEW
- Discard, the start offer's controls, `confirmOpen` and every string the app shows are unchanged.
- **Binding, by ADV-2026-12-21-09:**
  - `confirmOpen` gains no wait on an in-flight Recover: variant 3b is not taken (item 2);
  - a dropped reply writes no session-log line and raises no condition (item 3);
  - Discard keeps its present enabled state while an open is in flight (item 5);
  - `kernel/tests/recovery.rs`, including the doc comment of its N-1 test, is not edited (item 5);
  - the lead on a later reopen of the same project in the same run is a node of its own, and nothing of it is in this piece (item 6).
````

EDIT 5
````OLD
- **Old, verbatim, two sub-line spans** of the comment's fourth line. The line's sha256 at d274603b is the custodian's to compute; I run no command.
````
````NEW
- **Old, verbatim, two sub-line spans** of the comment's fourth line, byte-copied from `frontends/shell/src/App.tsx` at main d274603b6d5875df81dde83413f98f32f042f15e. Both spans are on one line, whose sha256, over the whole line with its LF at that commit, is SHA256-OF-THE-LINE.
````

EDIT 6
````OLD
- **Draft words** (the architect's; the build reviewer signs each clause against the built code). For span 1: `whose steps apply to the open on the map only while it is the open they were asked for (`askedFor`, read against `admittedDatasetRef`); a reply that lands after another open is admitted applies nothing, and the offer does not enable Recover while an open is in flight (`openInFlight`)`. For span 2: `Not covered, AUTONOMY section 31: a Recover clicked after an open has started and before the offer has rendered it, or an open started after Recover's click and admitted inside Recover's call, drops the reply after the kernel has bound the project's record to that project's open, so the record is not offered again in the run and a normal end removes it; the open's first look answered after the refusal can clear it; nor the baseline arm, a dev-only switch, whose 120 ms throttle can leave this query unissued).`
````
````NEW
- **New words.** They are the architect's, not the human's or the advisor's, and the worker applies them as written. The build reviewer signs each clause against the built code. A clause it cannot sign goes to the advisor with its words before any correction is committed.
  - In place of span 1:
    ```text
    whose steps apply to the open on the map only while it is the open they were asked for (`askedFor`, read against `admittedDatasetRef`); a reply that lands after another open is admitted applies nothing, and the offer does not enable Recover while an open is in flight (`openInFlight`)
    ```
  - In place of span 2:
    ```text
    Not covered, AUTONOMY section 31: a Recover clicked after an open has started and before the offer has rendered it, or an open started after Recover's click and admitted inside Recover's call, drops the reply after the kernel has bound the project's record to that project's open, so the record is not offered again in the run and a normal end removes it; the open's first look answered after the refusal can clear it; nor the baseline arm, a dev-only switch, whose 120 ms throttle can leave this query unissued).
    ```
````

EDIT 7
````OLD
**§3 Fixtures.** None. The page harness of `App.recover.test.tsx` (seam form F5).
````
````NEW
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
  - A mismatch stops the work, and the item goes to the advisor. The check is never edited by its runner after a failure.
- **No other line of `KNOWN-LIMITATIONS.md` changes,** and no other item's number moves.
- **The build reviewer** signs each clause of item 89 against the built code. A clause it cannot sign stops the piece and goes to the advisor.

**§3 Fixtures.** None. The page harness of `App.recover.test.tsx` (seam form F5).
````

EDIT 8
````OLD
**§4 Tests.** Files: `App.recover.test.tsx` and `RecoveryOffer.test.tsx`.
````
````NEW
**§4 Tests.** Files: `frontends/shell/src/App.recover.test.tsx` and `frontends/shell/src/project/RecoveryOffer.test.tsx`. `kernel/tests/recovery.rs` is read and not edited.
````

EDIT 9
````OLD
- **T4, new:** "N-1's fix: when the other open is refused, the project's Recover can be clicked again". Q's reopen is held and then refused. P's Recover is enabled.
````
````NEW
- **T4, new:** "N-1's fix: when the other open is refused, the project's Recover can be clicked again".
  - Q's reopen is held. P's Recover is disabled ("Recover cannot be clicked while another open is in flight").
  - Q's reopen is then refused. P is still on the map, P's offer is shown, and its Recover is enabled ("Recover can be clicked again after the other open is refused").
````

EDIT 10
````OLD
- **K, the kernel seam test** `a_projects_record_recovered_then_its_open_closed_is_not_offered_at_a_reopen_in_the_run_and_is_removed_at_a_normal_end`: unchanged and green, and read again. Under choice 3 it records the record's life after a Recover the page applied and whose open was then closed. That is the ordinary path, and the loss only in the named residual. Its comment is not edited (open point 5).
````
````NEW
- **K, the kernel seam test** `a_projects_record_recovered_then_its_open_closed_is_not_offered_at_a_reopen_in_the_run_and_is_removed_at_a_normal_end`: unchanged and green, and read again.
  - After this fix it records the record's life after a Recover the page applied and whose open was then closed. That is the ordinary path, and it is the loss only in the residual of §2.x's clause 3 and §2.y.
  - The test and its comment are not edited (ADV-2026-12-21-09 item 5).
````

EDIT 11
````OLD
  - **M5:** the panel reports only `true`. T4 fails.
````
````NEW
  - **M5:** `AdmissionPanel`'s report effect calls `onOpenInFlightChange` only when `isOpenInFlight(state)` is true. T4 fails at "Recover can be clicked again after the other open is refused", and T1, T2 and T3 pass. Any other failure is recorded by name and is not a stop.
````

EDIT 12
````OLD
- **R0:** `git diff --quiet d274603b6d5875df81dde83413f98f32f042f15e <base> --` over the three product files, the two test files, `kernel/src/recovery.rs`, `kernel/src/session_history.rs` and `kernel/tests/recovery.rs` exits 0. Otherwise the work stops and goes to the advisor.
````
````NEW
- **R0:**
  - `git diff --quiet d274603b6d5875df81dde83413f98f32f042f15e <base> --` over the three product files, the two test files, `kernel/src/recovery.rs`, `kernel/src/session_history.rs` and `kernel/tests/recovery.rs` exits 0;
  - at `<base>`, `KNOWN-LIMITATIONS.md` holds no item numbered 89.
  - Otherwise the work stops and goes to the advisor.
````

EDIT 13
````OLD
- **R2, the test changes on the base product:** T1 fails at its filter assertion; T2, T3 and T4 fail at their disabled or enabled assertions; nothing else fails.
````
````NEW
- **R2, the test changes on the base product:** T1 fails at its filter assertion. T2, T3 and T4 each fail at their first disabled assertion. Nothing else fails.
````

EDIT 14
````OLD
- **From the repository root:** `node scripts/plan/verify-cites.mjs`, `verify-mutation.mjs --base <base> --head HEAD`, `verify-test-claims.mjs`.
````
````NEW
- **From the repository root:** `node scripts/plan/verify-cites.mjs`, `verify-mutation.mjs --base <base> --head HEAD` and `verify-test-claims.mjs`, each predicted to exit 0. They run after item 89 is entered, and so before the build gates.
- **The item 89 byte check** (§2.y), after the item is entered and before the build gates. Predicted: a match for the heading and for the text, and exit 0.
````

EDIT 15
````OLD
  - in all, at most 210 over 5 files.
````
````NEW
  - `KNOWN-LIMITATIONS.md` at most 20, item 89 and its comment alone (§2.y);
  - in all, at most 230 over 6 files.
````

EDIT 16
````OLD
- An overrun is class 8, with §7 not edited. Past 250, the work stops.
````
````NEW
- An overrun is recorded as class 8, with §7 not edited. Past 270, the work stops and goes to the advisor.
````

EDIT 17
````OLD
3. A kernel, engine, protocol or src-tauri file is in the diff, or `capabilities/` is.
````
````NEW
3. A kernel, engine, protocol or src-tauri file is in the diff, `kernel/tests/recovery.rs` included, or `capabilities/` is (ADV-2026-12-21-09 item 5).
````

EDIT 18
````OLD
4. Any string's words change, or a string is added.
````
````NEW
4. A word of a string the app shows changes, or such a string is added. Item 89 is record text, not such a string.
````

EDIT 19
````OLD
5. Discard, the start offer's controls or `confirmOpen` change.
````
````NEW
5. Discard, the start offer's controls or `confirmOpen` change, or anything waits on an in-flight Recover before an open starts (ADV-2026-12-21-09 items 2 and 5).
````

EDIT 20
````OLD
8. `KNOWN-LIMITATIONS.md` is edited.
````
````NEW
8. Any of the following (ADV-2026-12-21-09 item 4):
   - a line of `KNOWN-LIMITATIONS.md` other than item 89 and its comment changes;
   - item 89's heading or text differs by a byte from the advisor's ruling, read as §2.y states;
   - item 89's words come from anyone but the advisor;
   - item 89 is entered without the byte check's recorded output;
   - the words of ADV-2026-12-17-07 item 3 are landed.
````

EDIT 21
````OLD
9. A claim beyond §1, or a `verify-mutation` run called an observation.
````
````NEW
9. A claim beyond §1, or a `verify-mutation` run called an observation.
10. A dropped reply writes a session-log line or raises a condition (ADV-2026-12-21-09 item 3).
````

EDIT 22
````OLD
- The build reviewer signs each clause of §2.x's New against the built code.
````
````NEW
- The build reviewer signs each clause of §2.x's New words and each clause of item 89 against the built code (§2.x; §2.y).
````

EDIT 23
````OLD
- Posture, each in so many words:
````
````NEW
- **Posture** (ADV-2026-12-21-09 item 7). Each of the four gates states each part below in so many words, and says whether the piece changes it: the form gates against this form, and the build gates against the built diff. The predictions, which item 89 changes in no part:
````

EDIT 24
````OLD
- Operator: one walkthrough row, the custodian's, outside the diff. From a project's offer, start opening another file: Recover greys while it opens. Reopen the project: the offer shows again.
````
````NEW
- **Operator:** one walkthrough row, the custodian's, outside the diff, with its fixture named by the custodian. From a project's offer, start opening another file: Recover greys while it opens. Reopen the project: the offer shows again. The merge does not wait for a sitting (ADV-2026-12-21-09 item 5).
````

EDIT 25
````OLD
**The three rules** (the design-direction file, the three rules at lines 20 to 22):
- **"An operation says which records it will use, and how many when that is known, beside its button."** (sub-line span of line 20, verbatim.) Not engaged. No operation is added and no button's words change; R-S6 beside Recover still names the one record's offer.
- **"Scrolling never changes a control that is not open."** (line 21, verbatim.) Kept. No scroll handler is added; Recover's enabled state follows only an open's in-flight state.
- **"Opening a tool never moves the map."** (line 22, verbatim.) Kept. No tool opens and no camera call is added. The fix removes a path where a late reply changed the filter and style on another open's map.
````
````NEW
**The three rules** (the human's message of 2026-12-17 on the design direction, `state/directives/2026-12-17-the-humans-message-design-direction-for-map-studio-the-finder-prototype-as-reference-panels-history-command-bar-three-rules-a-finishing-pass.md`, item 5; ADV-2026-12-17-39 item 4). Each rule is given here in paraphrase.
- **The first rule** (an operation names, beside its button, the records it will use and their count when known): not engaged. No operation is added, and no button's words change. R-S6 beside Recover still names the one record's offer.
- **The second rule** (scrolling never changes a control that is not open): kept. No scroll handler is added, and Recover's enabled state follows only an open's in-flight state.
- **The third rule** (opening a tool never moves the map): kept. No tool opens and no camera call is added. The fix removes a path where a late reply changed the filter and style on another open's map.
````

EDIT 26
````OLD
**Where another choice changes the form:**
- Choice 1 drops §2 (c) to (e), T2 to T4 and M2 to M5.
- Choice 2 adds a string (P6, the advisor's) and its raise, a T5, and §8 item 4 reversed for that one string.
- Choice 4 rewrites §2 and §7, moves posture (a) to cannot say, (c) to changes and (d) to reaches, adds protocol/kernel/src-tauri scope, changes K to assert the give-back, and takes the protocol slot.
- Choice 5 adds kernel scope, changes K and the ordinary path, and needs a ruling on ADR-036 §9.
````
````NEW
**§10 Amendments**

*Opens empty; append-only.*
````

REPORT PATH: state/drafts/2026-12-21-n1-fix-form-edits-under-adv-2026-12-21-09-architect.md
No call was refused.
