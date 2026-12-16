# frontends/shell and kernel: N-1, a Recover reply that lands after a second open is admitted, one page seam test and one kernel test (n1-recover-reply-lands-after-a-second-open-is-admitted) — five-line short form (`AUTONOMY.md` §21d)

Committed before any code; append-only once committed. The PLAN node `n1-recover-reply-lands-after-a-second-open-is-admitted` carries out ADV-2026-12-16-28 items 3 and 8 and ADV-2026-12-16-30 item 7. Those rulings are the advisor's under the delegation of 2026-11-13, not the human's words; every sentence about them here is a paraphrase. Drafted by the architect from the code at main 5c01a53a854f8ef67ce5b4e2501a333d5f6961e1, on the architect's reading (`state/consults/2026-12-16-n1-recover-reply-lands-after-a-second-open-is-admitted-architect-reading.md`); the facts are by that reading and the gate checks them. Text marked verbatim is byte-copied from the file named. Every outcome of a run below is a prediction; none has run.

---

## 1. Facts to confirm

- **F1, the offer.** In `frontends/shell/src/project/RecoveryOffer.tsx`, `RecoveryOffer`'s `recover`, for a project's record, awaits `admitRecovered(entry.record, newCancelKey(), projectDataset)` and, on `applied`, calls, verbatim, `onRecovered(null, outcome.recovery, entry.file);`, mounted or not. Its buttons read only the offer's own `idle`; the Open controls in `admission/AdmissionPanel.tsx` read only the panel's `isOpenInFlight(state)`.
- **F2, the host and the kernel.** `frontends/shell/src-tauri/src/commands.rs` `recover_on_page` sends a request that carries a dataset straight to `spawn_blocking` with no page gate. `kernel/src/recovery.rs` `recover_session` → `adopt_bound` → `bindable` → `cut` → `push`: the open is bound to the project and the record joins `state.records` held by the project. The reply carries the open's handle, `opened` none and the kept steps.
- **F3, the second open.** `App.tsx` `handleReopened` calls `handleAdmitted` (which writes `admittedDatasetRef` first) and then `setProjectOffer(next.dataset)`. The offer's mount condition (`projectOffer === admitted.dataset`, keyed by `projectOffer`) unmounts the first project's offer. The close effect over `selectClosable` closes the first handle.
- **F4, the late reply.** `App.tsx` `handleRecovered`, null arm: `resource` is `admittedDatasetRef.current`, which is the second open. It runs `commit` (the ref, `writeMark`, `filter.apply` on the first view) for each filter step, one `issueQueryRef` query under the last filter reported by `reportViewportOutcome`, and then `styleTransitions` and `lastCommittedStyle`. No step is recorded, and no R-S4 notice is raised (the check is null).
- **F5, the page harness.** `frontends/shell/src/App.recover.test.tsx`:
  - the client stand-in's `recoverSession` returns `mocks.recoverReply!()`, and `openProject` returns `mocks.reopenReply!()`;
  - `.admission-open-project` and `.recovery-recover` are the controls;
  - the candidate stand-in records each issued filter in `mocks.requests`;
  - the canvas stand-in records `props.style` in `mocks.styles` and renders `data-dataset`;
  - the helpers are `mount`, `click`, `settle`, `texts`, `reopenedWith`, `filterOf`, `recordOf` and `PROJECT_RECORD`;
  - the shipped arm is `"candidate"` (`residency/residencyArm.ts` `DEFAULT_RESIDENCY_ARM`).
- **F6, the kernel harness.** `kernel/tests/recovery.rs`:
  - `Run` (`reopened`, `list`, `recover`, `host`, `recorder`), with `site`, `saved` and `names`. `SkpHost::close_dataset` is `pub`. `Projects::open_project` runs `release_ended` before its lock, so a reopen after the close in the same run is admitted.
  - `StepRecorder::reopened` binds a new open when this recorder holds the project's record. `list_recoverable` skips a held name. `StepRecorder::end_session` removes this run's records.
- **F7, the existing tests.** None of them pins a late landing:
  - `recover_of_a_projects_record_applies_the_steps_to_the_open_and_records_none` and `a_refused_recovered_filter_of_a_projects_record_is_shown_and_stays_the_views_filter` (page, nothing late);
  - `a_normal_end_after_recovery_clears_the_record` (an `unsaved-` record);
  - `a_second_recover_of_a_record_this_run_holds_is_refused_as_unknown`;
  - `a_project_record_a_live_run_holds_is_neither_cleared_nor_offered_at_its_open`.

## 2. The change

- **Two files:** `frontends/shell/src/App.recover.test.tsx` and `kernel/tests/recovery.rs`. No product line is committed. No import changes: in the page file, `RecoverSessionResponse`, `Filter` and `act` are already imported; in the kernel file, the close request is named by its full path, `spatial_skp::v0::CloseDatasetRequest`, so the `use` block is not reflowed.
- **The page test** is appended as the last `it` of the describe block "App: the recovery offer (the recovery offer's Part 1), through the real App". Its name: "N-1: a Recover reply for a project's record that lands after a second open is admitted leaves that open's filter and style as they were and issues no query under the record's filter". It is an `it` call with that name, `{ fails: true }` as its second argument and an async body.
  - **Steps:**
    1. `setResidencyArm("candidate")`.
    2. `mocks.reopenReply = reopenedWith(null)`; `mount()`; push the project's list (`recordOf(PROJECT_RECORD)`); click `.admission-open-project`. This is the first project, P, on `ds_00000000000000000000000000000002`.
    3. Hold the reply: `mocks.recoverReply` returns a `Promise<RecoverSessionResponse>` whose resolver the test keeps.
    4. Click `.recovery-recover`. Precondition, with a message: `mocks.recovers` equals `[{ record: PROJECT_RECORD, dataset: "ds_00000000000000000000000000000002" }]`.
    5. The second open, Q: `mocks.reopenReply` is an inline `opened` reply on the pattern of `reopenedWith`, with:
       - project `spatial://project/0000000000000000000000000000000b`;
       - dataset `ds_00000000000000000000000000000003`;
       - session `sr_00000000000000000000000000000003`;
       - saved filter `filterOf("zone = 'q'")`, with no clauses and the default style.

       Then click `.admission-open-project`.
    6. Preconditions, each with a message:
       - the canvas stand-in's `data-dataset` is Q's ("the second open is on the map");
       - no `.recovery-recover` is shown ("the first project's offer is gone");
       - `texts(".filter-active")` equals `["Applied: zone = 'q'"]` ("the second open's own filter is applied").

       The test then keeps `styleBefore = mocks.styles.at(-1)` and `requestsBefore = mocks.requests.length`.
    7. Let the reply go, inside `act`, with `{ dataset: "ds_00000000000000000000000000000002", opened: null, steps: [filter.apply zone = 'a', style.set fillOpacity 0.5] }`, then `settle()`.
    8. Assertions, in this order:
       - `mocks.recorded` equals `[]` ("no step is recorded for the late reply"), which passes on main;
       - **`texts(".filter-active")` equals `["Applied: zone = 'q'"]` ("the second open's filter is untouched by the late reply")**;
       - `texts(".filter-not-applied")` equals `[]` ("no recovered filter is shown on the second open");
       - `mocks.styles.at(-1)` equals `styleBefore` ("the second open's style is untouched by the late reply");
       - `mocks.requests.slice(requestsBefore)` does not contain `filterOf("zone = 'a'")` ("no query is issued for the second open under the first project's filter").
  - **The comment directly above the `it(`** records, in E-1's mark form (the comment above E-1's `it(` in `frontends/shell/src/residency/candidateArmSession.test.ts`):
    - RECORDED EXPECTED FAILURE (this form's F1 to F4), with the reason: the offer applies an `applied` reply whatever open is admitted by then, and `handleRecovered`'s null arm reads `admittedDatasetRef`;
    - OBSERVED AT `<base>`, run without the mark: FAILED, with `<the error as printed>`;
    - the line, as E-1's: "The fix piece removes the mark.";
    - RECORDED MUTATION (section 3), with OBSERVED AT `<base>` and vitest's message as printed;
    - "Reverted after observing."

    The word "mutation" stays within 500 characters of the `it(`.
  - **Why the `fails` option and not `it.fails`:** for the same reason as E-1's form, §2.
- **The kernel test** is appended at the end of `kernel/tests/recovery.rs`. It is a `#[test] fn a_projects_record_recovered_then_its_open_closed_is_not_offered_at_a_reopen_in_the_run_and_is_removed_at_a_normal_end()`. Its doc comment follows the file's convention (a bold id "N-1, line 4's kernel part", the mutation, and "Expected failure: this test, at …"). It also says three things: the test records the kernel's present behaviour; the fix's form decides what becomes of the record (ADV-2026-12-16-28 item 4) and reads this test again; and OBSERVED AT `<base>` for the mutation.
  - **Steps:**
    1. `let s = site("n1-late-recover"); let hex = saved(&s, 1, 2); let r = run(&s); let p = r.reopened(&s.folder);`
    2. `listed(&r.list(Some(&p)))` equals `[hex.as_str()]` ("the project's record is offered at its open").
    3. `let reply = r.recover(&hex, Some(&p)).expect("recovered");`. Then `(reply.dataset.as_str() == p.as_str(), reply.opened.is_none(), !reply.steps.is_empty())` is `(true, true, true)` ("the reply the page applies: the open's handle, nothing opened, the kept steps"). This is the shape the page test's held reply carries.
    4. The close the page's close effect makes: `r.host.close_dataset(spatial_skp::v0::CloseDatasetRequest { skp: SKP_VERSION.to_string(), dataset: p.clone() }).expect("closed");`
    5. `let again = r.reopened(&s.folder);`. Then `r.list(Some(&again)).records` is empty ("not offered at the project's next reopen in this run").
    6. `r.recorder.end_session();`. Then `s.root.join(&hex)` does not exist ("removed at a normal end").
  - It carries no expected-failure mark. What should hold for the record is the fix's decision, so the test asserts what the kernel does now, by the reading's line 4. It is predicted green on main.
- **Which level asserts what** (ADV-2026-12-16-28 item 3):
  - **Line 2, at the page:** the filter, the style, the query and no step, as §2's page assertions have them.
    - By reading: the not-applied mark's write for the second open, because the issued query ends it in the same turn, so the page cannot see it.
  - **Line 3, at the page:** that the second open's own saved filter and style stand, and that the first project's offer is gone (a precondition). By reading:
    - that no message says where the recovery went: what the user is told is the fix's to decide (item 4), so this test does not assert it;
    - the viewport-refusal variant, when the second dataset lacks the filter's column: a second case, left out;
    - that the first project's file is untouched: no page path saves it.
  - **Line 4, at the kernel:** the record bound, then not offered at a reopen in the run, then removed at a normal end, by the kernel test.
    - By reading: the later Save of the second open (`App.tsx` `handleSaveProject` saves `selectDrawnViews(...)[0]`'s filter, clauses and style, which the page test asserts), because the `saveProject` stand-in does not keep its request.
- **What does not change:** no product file and no other test, the shared mocks and the `beforeEach` included. No string. No sleep or retry. No word of duration, rate or performance.
- **The cases this piece leaves out,** which the fix's form records:
  - the reading's note 3 (the recover after the first handle's close; nothing is lost);
  - note 4 (a step recorded during the round trip);
  - note 5 (the start arm);
  - the viewport-refusal variant of line 3;
  - the click order in which the second open is started first and Recover is clicked while it loads (the window is the same, F1 to F3).

## 3. Prediction and mutation

- **The base.** `<base>` is the 40-hex merge base of the worker's branch with main. Before any run, `git diff --quiet 5c01a53a854f8ef67ce5b4e2501a333d5f6961e1 <base> -- frontends/shell/src/project/RecoveryOffer.tsx frontends/shell/src/App.tsx frontends/shell/src/App.recover.test.tsx kernel/src/recovery.rs kernel/src/session_history.rs kernel/src/project/mod.rs kernel/tests/recovery.rs` must exit 0. If it does not, the work stops and goes to the advisor.
- **The page observation run** (red on main if the reading is right) is made at the head with the `fails` option removed, in the worker's tree only and never committed.
  - The new test fails at "the second open's filter is untouched by the late reply", with `["Applied: zone = 'a'"]` received against `["Applied: zone = 'q'"]` expected.
  - The preconditions and the first assertion pass, and every other test in the file passes.
  - The worker records the failure line as printed into the comment.
  - For the report alone, one line added in the worker's tree for that run prints three values before the assertions: `mocks.styles.at(-1)?.fillOpacity`, `mocks.requests.slice(requestsBefore)` and `texts(".filter-not-applied")`. The line is never committed. Predicted: 0.5, one request under `zone = 'a'`, and `[]`.
- **The kernel run at the head:** the new kernel test passes, predicted. If it fails, the reading's line 4 is wrong at the kernel: the work stops and goes to the advisor with the run.
- **If the page observation run passes** (green on main), the prediction failed. Nothing of either test is committed, and the reading goes back to the architect with both runs (ADV-2026-12-16-28 item 3). No expectation is changed to fit.
- **Any other outcome stops the work** and goes to the advisor: a failure at another assertion or message, a precondition failing, another test failing, or a file not loading or compiling.
- **The head run, with the mark:** the page file passes whole, the new test included.
- **The page mutation** is made in the worker's tree only: in `RecoveryOffer`'s `recover`, the line `onRecovered(null, outcome.recovery, entry.file);` is deleted.
  - Prediction: the late reply applies nothing and every assertion of the body holds, so the marked test fails with vitest's expected-to-fail message, which the worker records as printed.
  - The file's other project-record tests will fail too. Each is recorded by name, and that is not a stop. The new test not failing is a stop.
  - **The restore:** `git diff --exit-code <base> -- frontends/shell/src/project/RecoveryOffer.tsx` exits 0.
- **The kernel mutation** is made in the worker's tree only: in `StepRecorder::push` (`kernel/src/recovery.rs`), the statement that pushes the `Record` into `state.records` is deleted.
  - Prediction: the record is neither held nor locked after the reply, so the new test fails at "not offered at the project's next reopen in this run".
  - `a_normal_end_after_recovery_clears_the_record` and other tests that need the push will fail as well. Each is recorded by name, and that is not a stop.
  - **The restore:** `git diff --exit-code <base> -- kernel/src/recovery.rs` exits 0.
- A `verify-mutation` run is not an observation of a mutation. `node scripts/plan/verify-mutation.mjs` is a pre-gate self-check of the names and nothing more.

## 4. The runs

- **The tree:**
  - `npm ci` in `renderer/bundle-viewer` and in `frontends/shell`;
  - then `npm run build` once in `frontends/shell`, which writes the ignored `src/generated/NOTICE.txt`.

  These run inside a shared hold. A failed step stops the work and goes to the advisor.
- **From `frontends/shell`:**
  - the page runs of section 3: `npx vitest run src/App.recover.test.tsx --reporter=verbose`;
  - the shell's whole vitest run, `npx vitest run`, predicted exit 0;
  - `npx tsc --noEmit`, predicted exit 0.
- **From the repository root:**
  - the kernel runs of section 3: `cargo test -p spatial-kernel --test recovery --locked -- --nocapture`, predicted exit 0 at the head;
  - `cargo fmt --all -- --check --color never`, predicted exit 0;
  - `node scripts/plan/verify-cites.mjs`, predicted exit 0.
- Each run is inside a shared hold with a ten-minute bound (the first kernel build: thirty minutes), with its start and end by `date -u` and its exit code recorded. The gate repeats the page observation run, the page head run, the kernel head run and both mutation runs. No port, no e2e, no sleep.

## 5. The form

- **The node:** `n1-recover-reply-lands-after-a-second-open-is-admitted`, S2 by reading (ADV-2026-12-16-28 item 2). The grade is read again on this test's outcome.
- **Its class:** the five-line form and the reviewer alone (ADV-2026-12-16-28 item 3). It is test code in two files. It touches no ADR, wire, CRS, persistence or seam contract, and nothing that ADR-020, ADR-009 or ADR-021 governs. It changes no product line, no guarantee and no existing test.
- **The five lines:**
  - Authority: PLAN node `n1-recover-reply-lands-after-a-second-open-is-admitted`; ADV-2026-12-16-28 items 3 and 8; ADV-2026-12-16-30 item 7.
  - Scope: `frontends/shell/src/App.recover.test.tsx` and `kernel/tests/recovery.rs`, 2 files; declared line budget 140.
  - Change: one new page-level test through the real App, marked as an expected failure, holds a project's Recover reply until a second open is admitted and asserts that the late reply leaves that open's filter and style untouched and issues no query under the record's filter; one new kernel test asserts that a project's record recovered into its open, once that open is closed, is not offered at the project's next reopen in the run and is removed at a normal end.
  - Tests+mutation: the page test "N-1: a Recover reply for a project's record that lands after a second open is admitted leaves that open's filter and style as they were and issues no query under the record's filter", whose mutation deletes `onRecovered(null, outcome.recovery, entry.file);` from `RecoveryOffer`'s `recover`, and the marked test fails by vitest's expected-to-fail message; the kernel test `a_projects_record_recovered_then_its_open_closed_is_not_offered_at_a_reopen_in_the_run_and_is_removed_at_a_normal_end`, whose mutation deletes the push of the `Record` into `state.records` in `StepRecorder::push`, and the test fails at "not offered at the project's next reopen in this run".
  - Out-of-scope: no ADR, no security posture, no wire or MCP surface, no stated guarantee or invariant.
- **Size:** about 105 changed lines by the drafter's count, all insertions: about 65 in the page file and about 40 in the kernel file. The declared budget is 140, against §21c's 150 lines and 8 files. Past 140 it is a class 6 amendment with the Scope not edited. Past 150 the work stops and goes to the advisor.
- **Budget:** 120 minutes (the node carries 0).
- **The posture,** given by the reviewer; predicted:
  - (a) docs/09: changes nothing;
  - (b) ADR-019 and ADR-020: change nothing;
  - (c) the page's calls: change nothing.
- **What the piece does not carry:**
  - no KNOWN-LIMITATIONS item (ADV-2026-12-16-28 item 5: the advisor rules it on this test's outcome);
  - no correction of `handleRecovered`'s doc comment, the reading's note 1 (item 6: the fix's piece corrects it);
  - no product change.
- **`release/v0.2`** (item 7): read at 25ab5a28f87d6a529e30da18e5347ed38aad0066, the branch does not hold this code:
  - it has no `frontends/shell/src/project/RecoveryOffer.tsx`;
  - it has no `kernel/src/recovery.rs`;
  - no `recover_session` or `list_recoverable` is in `kernel/src`;
  - its `commands.rs` names no recover command;
  - its `App.tsx` uses "recovery" only for the filter refusal's re-issue.

  Nothing of this piece goes to that branch.
- **Place** (item 8; ADV-2026-12-16-30 item 7): drafted now, without waiting on E-1's fix form. The test runs when a slot is free and displaces nothing at its gates.
- **If red as predicted,** the advisor places the fix, a node of its own on the full form with four gates (item 4). The fix removes the page test's mark and reads the kernel test again with its decision on the record.
- **May claim:**
  - that a page-level test through the real App, with the transport and canvas stubbed, observes the late reply applied or not applied to the second open;
  - that a kernel test, through the real host, recorder and project store, observes the record not offered at a reopen in the run and removed at a normal end;
  - the observation, head and mutation runs on Windows, by the worker and the gate;
  - the shell and Rust CI jobs' run ids.
- **May not claim:**
  - how often the window is reached, or any duration, rate or performance;
  - what the user is told;
  - the Save's write into the second project's file (by reading);
  - the viewport-refusal variant, and the reading's notes 3 to 5;
  - any e2e or operator-visible run;
  - macOS or Linux beyond the Rust CI jobs' own runs;
  - that a test passed before its run is filed.

---

## Amendment 1, 2026-12-16 (ADV-2026-12-16-32)

By `state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-32-n1-form-taken-the-seven-defaults-taken-a-worker-then-the-reviewer.md` (2245 bytes, sha256 65dc6c67b77e21a4596f45566eba8e437c3e7e6a67f320a8cdf6e430ab067269). Paraphrase; the ruling's words are the advisor's under the delegation of 2026-11-13, not the human's.
- The draft is taken and committed as drafted; then a worker, then the reviewer alone; two files, 140 lines at most (item 1).
- Each of the seven open points takes the draft's default (item 2). For point 3, the kernel test's doc comment says in so many words that it records what the kernel does today, which is the loss, and that the fix's form decides what becomes of the record and reads the test again.
- `release/v0.2` does not hold this code (item 3).
- The outcome goes to the advisor as item 4 lists it.
