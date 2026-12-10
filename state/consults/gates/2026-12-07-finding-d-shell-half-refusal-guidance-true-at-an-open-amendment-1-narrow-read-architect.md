# Finding D's shell half, refusal guidance true at an open: the architect's narrow read of Amendment 1 (DOES NOT HOLD; words before code)

*Filed by the custodian through a script from the final message of the architect (Opus), asked under ADV-2026-12-07-03 item 5 (`state/directives/2026-12-07-advisor-ruling-adv-2026-12-07-03-finding-d-shell-halfs-amendment-1-the-architects-nine-items-the-reviewers-item-2-and-an-eleventh.md`) after c5ac29d9 was published; by the facts script its first call was at 2026-12-07T02:24:54.888Z and its last at 2026-12-07T02:29:46.266Z, on claude-opus-5-5 alone, its calls Grep 44, Read 22, Glob 4, SubagentHandback 1. Received before 2026-12-07T02:30:55Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (9712 bytes, sha256 a992246d74b4507100fd0b8d4f83064170c77f4b64d7b2eb4c8658960289484d). Gate-log row 1036, FAIL. Nothing is changed. Its words for E-A, F-2 and F-3 go to the advisor before anything is appended to the form; F-4 is for the human through the advisor.*

---

**Verdict: DOES NOT HOLD.** I read the form on main @ c5ac29d9 (that id is from the session's git status; I have no git tool and did not read it from the checkout). I read the code on cut/relink-after-refusal @ 4e422392454b1c1129dddf8401797b3597d759d8 in D:\wt\read-363.

There is one Evidence finding, E-A. It is words only, and the words are my own from 2026-12-06. Items 1 and 2 each say something that is untrue of the tests at 4e422392. The code the piece builds does not change. The replacement words are below. They are not the human's wording, so under §31 and item 2 of 2026-10-11 the worker applies them with no re-gate and the PR body lists them. Once they are appended, the code may be built on Amendment 1.

REPORT PATH: state/consults/gates/2026-12-07-finding-d-shell-half-refusal-guidance-true-at-an-open-amendment-1-narrow-read-architect.md

## Per item

1. **Does not hold (E-A).**
   - The Old stands once (form, §0 item 1).
   - True at 4e422392: `kernel/src/skp.rs`, `SkpHost::open_dataset`, returns before `SessionRef::mint` and `mint_for_open` on both arms. On the `Watching` arm the return precedes the mint at line 1294; on the `ChecksOnly` arm, at line 1336.
   - Untrue: "none pins the absent generation". The in-crate test `kernel/src/skp.rs`, `tests::a_coverage_loss_racing_admission_refuses_with_its_own_code_and_leaves_no_mark` (K15), refuses an open on the `Watching` arm (`racing_coverage_loss_arm`) and asserts `st.live.is_empty()`, with the message "a refused-before-admission open must mint no generation".
   - It closes E-1's over-claim but carries a new under-claim. My 2026-12-06 gate read only `kernel/tests/` and missed this in-crate test.
2. **Does not hold (E-A).**
   - The Old stands once.
   - True: GS1 and GS2 exist and assert as stated (`kernel/tests/source_watch_ordering.rs`, `a_checks_only_open_refuses_a_recorded_signal`).
   - Untrue: "No test at 4e422392 records a `CoverageLost` before admission on the `Watching` arm". K15 does exactly that: `RacingCoverageLossWatch` delivers it from `Drop` while the latch is `PreAdmission`, and the test asserts `engine.source_coverage_lost`.
   - Also unsaid: the `Watching` arm has a fallback, `None => EngineError::SourceCoverageLost { .. }`, which is not built by `engine_error_of_pre_admission_signal`.
3. **Holds.** The Old stands once in §2a. GS2 pins a coverage loss before admission refusing with this code on the `ChecksOnly` arm. Closes E-1's §2a part.
4. **Holds.** The Old stands once in §3. `frontends/shell/src/testUtils/terminalShapes.ts`, `REAL_SOURCE_COVERAGE_LOST_PRE_CHECK_REFUSAL_DETAIL`, is `"engine.source_coverage_lost: …"`, so splitting at the first `": "` gives the code. Its doc names `kernel/tests/typed_terminal_codes.rs::a_coverage_lost_pre_check_refusal_carries_its_typed_code_and_exact_text`, which exists and drives a real `SkpHost`. Closes E-2.
5. **Holds.** The Old stands once in S-3. `App.reopen.test.tsx`, `beforeEach`: `Object.assign(mocks, { opens: 0, … })` exists. Closes D-4.
6. **Holds.** The Old stands once; the line's second "fails at the `open_dataset` row |" is not followed by " `ConsolePanel` passes". `console/recorder.ts` exports `consoleRecorder` and has no reset or clear method. T-11 records `open_project` and `open_dataset` rows (`RefusalBlock.test.tsx`). Closes D-3.
7. **Holds.** The Old stands once (invalidator 1). Closes D-1.
8. **Holds.** The Old stands once (§8 item 1). The set and its doc comment are code (§2b item 1). Closes D-1.
9. **Holds.** The Old stands once (§8 item 6). These are words about the gate's range. Closes D-2.
10. **Holds.** The Old stands once in §5. A Grep of D:\wt\read-363, excluding `frontends/shell/src`, `frontends/shell/e2e`, node_modules, target and dist, finds exactly `MANUAL-WALKTHROUGH.md` and the two named records. Closes the reviewer's D-2.
11. **Holds with notes (F-2, F-3).**
    - The steps after a stop match ADV-2026-12-06-43 item 6 and ADV-2026-12-07-03 item 3, second bullet, in substance and order: lead-data re-reads, an appended amendment, both gates read narrowly before the code goes on.
    - The scope sentence answers R-1, and the list of 24 is counted right.
    - Missing files: `frontends/shell/src/testUtils/terminalShapes.ts` and `kernel/tests/typed_terminal_codes.rs`, which item 4 adds. Also `frontends/shell/src/console/recorder.ts`, which §4 S-4 names by the symbol `consoleRecorder` and item 6 rests on.
    - No listed file is extra. But the nine unresolved `state/` names do not exist at 4e422392, so "reads by hand at the same point" has nothing to compare against.

**The heading's class words.** They match ruling item 4's words; only the ruling's own frame, "named as what they are:", is left out. They invent no class number.

Per ruling item 4, I say so (F-4): the template does not cleanly allow this. `docs/PREREGISTRATION-TEMPLATE.md` §10 says "Use one of the pre-declared classes below" and "if none fits, that is a finding to route to the human". Its class 3 "Never changes a claim, only where it points", yet items 1, 2 and 10 change a claim. This goes to the human and does not block.

## Findings

**E-A (Evidence; must fix before code; words only; the architect's wording, not the human's).** Append to §10 as a further amendment item.

- Old «none pins the absent generation, which the first test's own doc comment says stays unproven:» (checked: once)
- New «the absent generation is pinned on the `Watching` arm for a `CoverageLost` alone, by the in-crate test `kernel/src/skp.rs`, `tests::a_coverage_loss_racing_admission_refuses_with_its_own_code_and_leaves_no_mark` (K15), which also pins the code, the absent catalog entry, the absent invalidated mark and the absent event; for a `Change`, and on the `ChecksOnly` arm, no test pins it, and the first test's own doc comment says that clause stays unproven there:»
- Old «No test at 4e422392 records a `CoverageLost` before admission on the `Watching` arm; that arm builds its refusal with the same function, `engine_error_of_pre_admission_signal`, by the code.» (checked: once)
- New «On the `Watching` arm, K15 (§0 item 1) records a `CoverageLost` before admission and pins its code; that arm builds a recorded signal's refusal with the same function, `engine_error_of_pre_admission_signal`, and with no signal recorded it refuses as `engine.source_coverage_lost` with a detail of its own, by the code.»

Each clause checked against the code at 4e422392:
- K15's arm is `Watching`: `RacingCoverageLossArm::arm` returns `ArmOutcome::Watching`.
- K15 asserts the code, an empty catalog (`names().is_empty()`), no generation (`st.live.is_empty()`), no invalidated mark (`st.invalidated.is_empty()`) and no event (`recv_timeout(..).is_err()`).
- "for a `Change`, and on the `ChecksOnly` arm, no test pins it":
  - K6 and the GS1/GS2 helper make no generation assertion.
  - Every `expect_err(` in `kernel/src` was checked. The only open refusals are K15 and `a_close_during_open_admission_…`, which refuses `skp.unknown_dataset`.
  - A multiline Grep over `kernel/tests` for an `open_dataset(...)` followed by `expect_err` finds only K6, the GS helper and the admission-remediation codes.
- The `Watching` arm's refusal matches `Some(signal) => engine_error_of_pre_admission_signal(signal)` and `None => EngineError::SourceCoverageLost { detail: "[P6 placeholder] … could not be recovered after disarming" }`.
- "stays unproven there" paraphrases K6's doc comment ("stays unproven here"). It is not marked verbatim.

**F-2 (Documentation; must fix before code, since the worker runs the stop at the build's start).**
- Old «(24 files):» (checked: once)
- New «(24 files), and with them three the form names by symbol or that this amendment adds, `frontends/shell/src/console/recorder.ts` (`consoleRecorder`, §4 S-4, item 6), `frontends/shell/src/testUtils/terminalShapes.ts` and `kernel/tests/typed_terminal_codes.rs` (item 4), 27 in all:»
- All three paths exist at 4e422392.

**F-3 (Documentation; must fix before code).**
- Old «which the worker reads by hand at the same point:» (checked: once)
- New «which are records and rulings on main that no path at 4e422392 holds, so PR 363's branch moving cannot change them and the stop does not compare them:»

**F-4 (Documentation; to the human under ruling item 4; no words proposed).** The template's class rule against the heading, as set out under "The heading's class words" above.

## Posture

Beyond its items, the amendment changes no test, mutation, prediction or budget row and no file of the piece. Item 4's import reads `terminalShapes.ts` and does not change it; the piece still changes 5 files.

- **docs/09:** changes nothing.
- **ADR-019 and ADR-020:** changes nothing.
- **Page calls (the app's commands and capabilities):** changes nothing.

Files read:
- C:\dev\spatial-ide\governance\forms\frontends\FINDING-D-SHELL-HALF-REFUSAL-GUIDANCE-TRUE-AT-AN-OPEN-PREREGISTRATION.md (whole)
- the ADV-2026-12-07-03 and ADV-2026-12-06-43 rulings (whole)
- both 2026-12-06 form-gate reports
- docs/PREREGISTRATION-TEMPLATE.md §10's class list
- under D:\wt\read-363: `kernel/src/skp.rs` (`engine_error_of_pre_admission_signal`, `open_dataset`'s arms, the K15 fixture and test), `kernel/tests/source_watch_ordering.rs` (K4 to GS2), `kernel/tests/typed_terminal_codes.rs` (the named test), `frontends/shell/src/testUtils/terminalShapes.ts`, the `App.reopen.test.tsx` harness, `console/recorder.ts` exports, `RefusalBlock.test.tsx` T-11, and Greps over `state/` and the tree.

One Grep failed on my own pattern: ripgrep rejected a literal "\n" without multiline mode. That was a tool error, not a refusal.

No call was refused.
