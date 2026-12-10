*The architect's form gate on the finding-D shell half's form (node:finding-d-shell-half-refusal-guidance-true-at-an-open@form-gate-architect, attempt 1 in the gate log): FAIL on the form `governance/forms/frontends/FINDING-D-SHELL-HALF-REFUSAL-GUIDANCE-TRUE-AT-AN-OPEN-PREREGISTRATION.md` at `232edca284edb5fbee231b45c9009c79ebd0a34a`, read against PR 363's branch at `4e422392454b1c1129dddf8401797b3597d759d8`, on two Evidence findings (E-1, E-2), each words only and before any code, with D-1 to D-4 and four points to the advisor (R-1 to R-4). The two gates propose different words for the same places of the form (§0 item 1 and §2a); by ADV-2026-11-27-10 item 2 both sets go to the advisor before any commit, with the architect's R-1 to R-4. Filed by the custodian from the agent's final message, received before 2026-12-06T12:20:01Z (date -u, the hold note), with the harness's two-space indent removed (19718 bytes, sha256 cf244c5c5fdfa92d014be7e7cae63687483485a65f4a5a909401d843cbf0f610); the agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-06T12:10:20.149Z to 2026-12-06T12:18:41.717Z, the model claude-opus-5-5 only (121 records); tool_use items Read 92, Glob 6, Grep 62, SubagentHandback 1 as the script counts them over the records; no call matched the main checkout.*

VERDICT: FAIL — form at main @ 232edca284edb5fbee231b45c9009c79ebd0a34a (the custodian's text commits it there). Code read at cut/relink-after-refusal @ 4e422392454b1c1129dddf8401797b3597d759d8. Records and rulings read in the MAIN checkout, at main's commit that files ADV-2026-12-06-43. I did not read that commit's id from the checkout; the session's git status names it as 8b57a405. There are two Evidence findings (E-1, E-2). Each is fixed by words in a §10 amendment before any code, and no code exists yet.

**Check 1: the class.** Full form. Met.
- ADV-2026-12-06-35 item 8 rules the full form and both gates.
- The class holds without that ruling too. The change is new user-visible behaviour (a line stops showing), so it crosses one of AUTONOMY §21c's four bounds, and §21a applies. It also touches a property under test (T-11, the session-ended guidance tests), which is a §21a category.
- ADV-2026-11-16-06 item 2 (a) names "a refusal". That ruling's item 0 limits it to the week from 2026-11-16, and I cannot say whether it was extended. The class does not rest on it.
- §7 states the full form by ruling, and an overrun is class 8, as the Round 25 additions require.

**Check 2: the rulings, clause by clause.**
- ADV-2026-12-06-42:
  - item 1: met (§0 item 6, §1);
  - item 2: met (§2b item 3, S-4);
  - item 3: met (§1, §8 item 8, §9's class 9);
  - item 4: met (the header's Base bullet, §9a, the commit named; the reviewer gate reads at that commit);
  - item 5: met (§9 Operator);
  - item 6: met as a record (§0 item 6). The act itself belongs to the kernel half's next draft, so I cannot say more from this form;
  - item 7: met (§1, "Left by this piece");
  - item 8: met (§9 Suites);
  - item 9: not this form's;
  - item 10: met (§9 Order, §9a);
  - item 11: not applicable.
- ADV-2026-12-06-43 item 6:
  - The stop condition is met in substance.
  - Two points go to the advisor (R-1 and R-2 below):
    - The ruling sets the scope as "a place the form quotes or changes". The form's bullet narrows it to the 5 files and `formatRefusal.ts`.
    - The steps after a stop (lead-data re-reads the form, an appended amendment, a narrow read by both gates) are in the ruling only, not in the form.

**Check 3: §9's architect items.**
- **§8, item by item:**
  - item 1: enforceable only after D-1. Read literally, "A string added" fires on the piece's own two code literals in `SESSION_ENDED_GUIDANCE_CODES`.
  - items 2 to 5 and 7 to 8: enforceable by the diff, a grep and S-1b's default case.
  - item 6: the diff range is not named (D-2). The base is PR 363's branch, so `origin/main...HEAD` would count PR 363's own diff until it merges.
  - item 9: enforceable. D-4 clarifies the harness's reset line.
- **docs/01:** no blocking change, and principle 7 is untouched. Principle 8 holds: the code, the message and the fields stay on the block, and only the owner's line goes.
- **docs/02 and docs/10:** no wire change. `protocol/`, `kernel/`, `engine/` and `src-tauri/` are declared with empty diffs, and MCP is untouched. The shell's decision is presentation keyed on a typed code. That matches the existing `ASSERTION_GUIDANCE_CODES` precedent, so docs/02's "Clients only — no logic" holds.
- **The seam:**
  - The kernel side was read. `error_of` maps `EngineError::SourceChanged` and `EngineError::SourceCoverageLost` to the `source_changed` and `source_coverage_lost` codes, each with a `detail` field. `engine_error_of_pre_admission_signal` gives the code at an open.
  - The Console's interface was read. `vm.commandLabel` is `row.command` (`consoleViewModel.ts`, `buildRowViewModel`), and the command strings `open_dataset` and `open_project` come from `skp/client.ts`'s `call`.
  - The product callers `AdmissionPanel` (its one render, in the `refused` state) and `ConsolePanel` (`ConsoleRow`'s class-a render) exist.
  - S-1 and S-2 read `v0-error-source_changed.json`, the wire fixture tied to the kernel's pinned bytes. That fixture is the data-plane shape, not the open's; the code is the same, and the form declares that gap.
  - For `engine.source_coverage_lost` the form types the input by hand, although the kernel-pinned shapes exist in the tree (E-2).
- **The operator-visible rule:** consistent. The withheld line is the owner's consequence, and at an open the owner did not perform it (check 4).
  - The engine's message still says "while it was open" at an open. The form names this under "Left by this piece", and ADV-2026-12-06-42 item 7 places it.
  - The owner line `ENGINE_REFUSAL_NOTICE` is out of scope under §1.

**Check 4: §2a to §2e against the code at 4e422392.**
- **The `engine.source_changed` guidance at an open: no clause happens.**
  - Paraphrase of the line's opening clause: the file changed while it was open. In `kernel/src/skp.rs`, `SkpHost::open_dataset` returns the refusal on its `Watching` arm and on its `ChecksOnly` arm before `SessionRef::mint` and `mint_for_open` run. The latch stays `PreAdmission`, and `self.catalog.remove` runs.
  - Paraphrase of its middle clauses: the canvas's reads were cleared and features can no longer be identified. The clearing is reached only through `App.tsx`'s `handleSessionEnded`, by way of `endSession`. Every caller of `endSession` is bound to `admitted.dataset`: the stream manager's `onSessionEnded` (three sites), the catch for a viewport outcome, and `listenDatasetSessionEnded`. `AdmissionPanel.tsx`'s `runAdmitPath` refused branch only sets `State`.
  - Paraphrase of its last clause: reopen the dataset. No dataset is open.
- **The `engine.source_coverage_lost` guidance:** the same places apply.
- **Does `AdmissionPanel` show either code after admission?** No. `admitDataset` also carries `describe`'s refusals into the refused state. But `describe` does not call `require_live`, whose callers are `viewport_query`, `record_step`, `save_project` and `release_ended`, so `describe` does not refuse with either code.
- **Is any true line withheld?** No. Suppose an earlier session of the same file ended. Its true line stays on App's `attention.sessionEnded` block, gated on `admitted && sessionEnded`, which only `admitAndResetStaleUiState` clears at the next admission.
- **Is any untrue line kept?** None found.
  - The axis-order, `crs_assertion_conflict` (dataset open only) and `internal_inconsistency` lines are true at an open.
  - `publish.` never reaches an open.
  - For `engine.identity_ordinal_partitioned_unsupported` at Open project, its advice to declare an identity column names a route the reopen flow does not offer (`runAdmitPath` sets `formFamily` to `null` for a reopen). I cannot say whether that code reaches Open project at all. It is not an untrue consequence.

**Check 5: §4 to §8.**
- **Predictions:** P-1 and P-2 are complete for S-1 to S-4.
  - S-4's red-first point depends on which assertion runs first, because at the base both rows show the guidance (D-3).
  - Each mutation discriminates. S-3's mutation (`atOpen={state.options.reopen !== undefined}`) separates the dataset open from S-2.
- **Invalidators:** no invalidator can be met only after an outcome is seen. 5 and 6 are met during the build, and 4 at a re-read.
- **Invalidator 4:** see check 2, and R-1 and R-2.
- **§7:**
  - Three product files and two test files, the five that §2b and §4 name.
  - The ranges are plausible: one changed line is 2 lines in each of AdmissionPanel and ConsolePanel; the signature, the guidance line, the set with its doc comment and one paragraph come to about 9 to 14 lines in RefusalBlock.
  - S-3 needs the mock's queue and an edit to the reset line, inside the 30 to 50 lines declared.

**Check 6: posture.**
Posture (a): docs/09: the change as the form declares it changes nothing: render conditions only, with no input, output, file, process, network call or grant.
Posture (b): ADR-019 and ADR-020: the change changes nothing; no data-plane code, ticket or origin admission is touched.
Posture (c): what the page may call, the app's commands and the files under capabilities/: the change changes nothing, since `src-tauri/` has an empty diff and no command is newly called.

**Findings**

**E-1 (Evidence; must be fixed before code; words only; lead-data's wording, not the human's).** The form cites kernel tests for properties they do not pin.
- §0 item 1 says a refused open's no-session, no-generation and no-event are pinned by two kernel tests. The second, `source_watch_ordering.rs::coverage_loss_refuses_with_its_own_code_never_source_changed`, opens successfully, then signals `CoverageLost` after admission (its `expect("open")`). It pins nothing about a refused open.
- §2a cites the same test for "a coverage loss before admission refuses the open with this code".
- The pins that exist:
  - `a_signal_recorded_before_a_checks_only_outcome_refuses_the_open` (GS1);
  - `a_coverage_loss_recorded_before_a_checks_only_outcome_refuses_with_its_own_code` (GS2): code, no catalog entry, no event, `ChecksOnly` arm;
  - K6: the `Change` case, `Watching` arm.
- No test pins the absent generation. K6's own doc comment says that clause "stays unproven here" (verbatim, `a_signal_between_arming_and_admission_refuses_the_open`'s doc comment).
- The property holds by the code (check 4), so the piece is unaffected. The record's evidence claim is wrong.

**E-2 (Evidence, the seam; must be fixed before code; words only in the form).**
- §3 has the `engine.source_coverage_lost` input typed inline.
- The kernel-pinned shape exists: `frontends/shell/src/testUtils/terminalShapes.ts`, `REAL_SOURCE_COVERAGE_LOST_PRE_CHECK_REFUSAL_DETAIL`. Its doc comment names `kernel/tests/typed_terminal_codes.rs::a_coverage_lost_pre_check_refusal_carries_its_typed_code_and_exact_text`. I verified the test's name exists and did not read its body.
- With a typed input, a wrong literal in the new set and in the test would pass together. The seam's second code must come from real bytes, as the first does from the fixture.

**D-1 (Documentation; must be fixed before the merge; words only).** §8 item 1 and invalidator 1 say "a string". Read literally, they fire on the set's own code literals.

**D-2 (Documentation; must be fixed before the merge; words only).** §8 item 6 names no diff range for a piece built on PR 363's branch.

**D-3 (Documentation; must be fixed before the merge; words only).** Two points on S-4:
- Its red-first point needs the `open_dataset` assertion to run first.
- `consoleRecorder` has no reset and still holds T-11's rows, so rows must be found by command and code. `groupConsecutiveEntries` also groups consecutive rows of the same command.

**D-4 (Documentation; must be fixed before the merge; words only).** S-3 edits `beforeEach`'s reset line, and §8 item 9 and invalidator 6 should say that line is harness, not a test.

**To the advisor (not chosen here):**
- R-1: the scope of invalidator 4's second bullet against ADV-2026-12-06-43 item 6's "place". The form quotes places outside the six files: App's session-ended slot, `reopenRefusalPlace`, `ENGINE_REFUSAL_NOTICE` (which S-2 asserts), `kernel/src/skp.rs`, `engine/src/error.rs`, the fixture and KNOWN-LIMITATIONS.
- R-2: whether the form carries item 6's steps after a stop.
- R-3: the class of Amendment 1. Class 3 fits items 1 to 3. The rest is a declaration before code under ADV-2026-11-16-06 item 2 (d), and none of classes 1 to 9 fits it cleanly.
- R-4: whether the architect re-reads Amendment 1 narrowly before code. I recommend a narrow read of items 1 to 4.

**Proposed §10 text, whole.** Each Old below is byte-copied from the form and occurs there once. These words go to the advisor before any commit (ADV-2026-11-27-10 item 2).

---
### Amendment 1 (written before any code and before any outcome; it answers the architect's form gate, attempt 1; its class is the advisor's to name)

It touches §0 item 1, §2a, §3, §4 (S-3, S-4), §5 invalidator 1 and §8 items 1 and 6. No code exists, so it invalidates no work. Each New reads in place of its Old.

1. §0 item 1. Old: «A refused open mints no session and no generation, and sends no event. This is pinned by two kernel tests, both present at 4e422392:» New: «A refused open mints no session and no generation, and sends no event: in `kernel/src/skp.rs`, `SkpHost::open_dataset` returns the refusal on its `Watching` arm and on its `ChecksOnly` arm before `SessionRef::mint` and `mint_for_open` run. Kernel tests present at 4e422392 pin the refusal's code, the absent event and the absent catalog entry; none pins the absent generation, which the first test's own doc comment says stays unproven:»
2. §0 item 1. Old: «`kernel/tests/source_watch_ordering.rs::coverage_loss_refuses_with_its_own_code_never_source_changed` (the kernel's owner's index, the watcher-arming row).» New: «`kernel/tests/source_watch_ordering.rs::a_signal_recorded_before_a_checks_only_outcome_refuses_the_open` and `kernel/tests/source_watch_ordering.rs::a_coverage_loss_recorded_before_a_checks_only_outcome_refuses_with_its_own_code` (a `Change` or a `CoverageLost` recorded before a `ChecksOnly` outcome refuses the open with its own code, and leaves no catalog entry and no event). No test at 4e422392 records a `CoverageLost` before admission on the `Watching` arm; that arm builds its refusal with the same function, `engine_error_of_pre_admission_signal`, by the code.»
3. §2a. Old: «A coverage loss before admission refuses the open with this code (the second kernel test in §0 item 1).» New: «A coverage loss before admission refuses the open with this code (`a_coverage_loss_recorded_before_a_checks_only_outcome_refuses_with_its_own_code`, §0 item 1 as this amendment's item 2 reads it).»
4. §3. Old: «Inline `SkpError` values serve the other codes: `engine.source_coverage_lost` and the kept codes.» New: «The `engine.source_coverage_lost` value that S-1 and S-2 use takes its code and its message from `REAL_SOURCE_COVERAGE_LOST_PRE_CHECK_REFUSAL_DETAIL` in `frontends/shell/src/testUtils/terminalShapes.ts`, the kernel's bytes pinned by `kernel/tests/typed_terminal_codes.rs::a_coverage_lost_pre_check_refusal_carries_its_typed_code_and_exact_text`, split at its first `": "`; its `fields` are empty, since the decision reads the code alone. Neither its code nor its message is typed by hand. Inline `SkpError` values serve the kept codes.»
5. §4, S-3. Old: «the mocked client's `openDataset` gains a refusal queue (a `mocks` field; it throws `SkpCallError` when one is queued)» New: «the mocked client's `openDataset` gains a refusal queue (a `mocks` field, emptied in `beforeEach`'s existing reset line, which is the harness and not a test under §8 item 9 or invalidator 6; it throws `SkpCallError` when one is queued)»
6. §4, S-4. Old: «| fails at the `open_dataset` row | `ConsolePanel` passes» New: «| fails at the `open_dataset` row, whose assertion runs first; each row is found by its command and its refusal code, since `consoleRecorder` still holds T-11's rows | `ConsolePanel` passes»
7. §5, invalidator 1. Old: «1. a string is added or reworded, or `formatRefusal.ts` is changed;» New: «1. a user-visible string is added or reworded, or `formatRefusal.ts` is changed;»
8. §8 item 1. Old: «1. A string added or changed, or any diff in `formatRefusal.ts`.» New: «1. A user-visible string added or changed, or any diff in `formatRefusal.ts`. The two code literals of `SESSION_ENDED_GUIDANCE_CODES` and its doc comment are not user-visible strings.»
9. §8 item 6. Old: «6. Any diff in `protocol/`, `kernel/`, `engine/`, `src-tauri/` or `KNOWN-LIMITATIONS.md`.» New: «6. Any diff in `protocol/`, `kernel/`, `engine/`, `src-tauri/` or `KNOWN-LIMITATIONS.md` made by the piece's own commits: read from the PR 363 commit the code is built on to the piece's head until PR 363 merges, and as `origin/main...HEAD` after it.»
---

**Each clause checked against the code at 4e422392.**
- Item 1:
  - Both arms return before the mint: `SkpHost::open_dataset`, the `Watching` refusal branch and the `ChecksOnly` `if let` branch, each ahead of `SessionRef::mint()`. Holds.
  - No event and no catalog entry: asserted by K6, GS1 and GS2 (`rx.recv_timeout(..).is_err()`, `catalog().names().is_empty()`). Holds.
  - The generation is not pinned: K6's doc comment. Holds.
- Item 2:
  - Both test names exist, with the asserts as stated. Holds.
  - The only callers of `fire_on_next_arm` are K6 (`Change`) and the `ChecksOnly` helper. Holds.
- Item 4: the constant exists and its doc names the kernel test, whose name exists; I did not read that test's body.
- Item 5: the `beforeEach` `Object.assign(mocks, ...)` line exists. Holds.
- Item 6: `ConsoleRecorder` exports no reset, and T-11 records `open_project` and `open_dataset` rows in the same file. Holds.
- Items 7 to 9 are words about gates and change no claim about the code.

**Files read** (MAIN = D:/wt/read-1206ah, BRANCH = D:/wt/read-363):
- **MAIN, whole:**
  - governance/forms/frontends/FINDING-D-SHELL-HALF-REFUSAL-GUIDANCE-TRUE-AT-AN-OPEN-PREREGISTRATION.md
  - state/consults/2026-12-06-finding-d-shell-half-the-forms-text-lead-datas-changes-from-the-draft-base-against-main-and-one-open-point.md
  - the ADV-2026-12-06-42, -43, -35 and -09 rulings and ADV-2026-11-16-06, under state/directives/
  - docs/PREREGISTRATION-TEMPLATE.md
  - docs/README.md
  - docs/09_Security_and_Privacy.md
- **MAIN, in part:**
  - ADV-2026-12-06-39: item 7, by a grep;
  - governance/AUTONOMY.md: §21 to §21c;
  - .claude/agents/architect.md: a grep for the rule;
  - docs/01_Principles.md: the principles and derived rules;
  - docs/02_Architecture.md: the SKP section and the module map;
  - docs/10_SKP_Protocol.md: the sections through Conformance;
  - ADR-019: the Status and Context;
  - ADR-020: the Status, the header and Context.
- **BRANCH, whole:**
  - frontends/shell/src/admission/RefusalBlock.tsx, formatRefusal.ts, RefusalBlock.test.tsx and admitDataset.ts
  - frontends/shell/src/testUtils/terminalShapes.ts
  - protocol/skp/tests/data/v0-error-source_changed.json
- **BRANCH, in part:**
  - AdmissionPanel.tsx: the state union, `relinkOffer`, `runAdmitPath`, the hooks and the render;
  - ConsolePanel.tsx: whole except its imports;
  - consoleViewModel.ts: `groupConsecutiveEntries`;
  - console/recorder.ts: its exports;
  - App.reopen.test.tsx: the harness and T-10 to T-12;
  - App.tsx: `admitAndResetStaleUiState`'s setters, `handleSessionEnded` and the session-ended slot, plus greps;
  - project/openProject.ts: `reopenRefusalPlace`;
  - reopenNotices.ts: `ENGINE_REFUSAL_NOTICE`;
  - kernel/src/skp.rs: `engine_error_of_pre_admission_signal`, `open_dataset`'s two arms, `viewport_query_attribute`, `require_live` and the `error_of` arms for the two codes;
  - kernel/src/project/mod.rs: `release_ended` to `save_project`;
  - kernel/tests/source_watch_ordering.rs: K4 to GS2, K7 to K9;
  - kernel/tests/typed_terminal_codes.rs: a grep for the test names;
  - engine/src/error.rs: the `Display` arms from `SourceChanged` to `SourceCoverageLost`;
  - engine/src/descriptor.rs: `refuse_if_changed` and `refuse_if_changed_or_unreadable`;
  - protocol/skp/SKP-V0.md: the three-codes paragraph;
  - KNOWN-LIMITATIONS.md: a grep for items 24 and 75;
  - greps over frontends/shell/src for `RefusalBlock`, `commandLabel`, the open commands, `REAL_SOURCE_COVERAGE_LOST` and `formatTerminalRefusal`.
- **Not read:** the ADV-2026-12-06-37 draft and the architect's three-ways consult. The reviewer reads the form's quotes of them.

REPORT PATH: state/consults/gates/2026-12-06-finding-d-shell-half-refusal-guidance-true-at-an-open-form-gate-architect.md

No call was refused.
