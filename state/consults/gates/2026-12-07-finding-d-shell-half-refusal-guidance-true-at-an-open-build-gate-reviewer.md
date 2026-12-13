# Finding D's shell half, refusal guidance true at an open: the reviewer's build gate at 8e90e4cd, PR 397 (PASS WITH NOTES; F-1 and F-2 in words)

*Filed by the custodian through a script from the final message of the reviewer (Opus), asked for the build gate of the code at 8e90e4cd, with its own runs; by the facts script its first call was at 2026-12-07T04:49:35.302Z and its last at 2026-12-07T05:18:39.409Z, on claude-opus-5-5 alone, its calls Bash 116, Read 16, SubagentHandback 1; the 58 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-07T05:21:34Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (19112 bytes, sha256 0bcfecc016691811ddd3fd4259bd369db3ace1e3ad7968e629a412adc5336c8e). Nothing is changed. The advisor chose between the two gates' words in ADV-2026-12-07-15 (`state/directives/2026-12-07-advisor-ruling-adv-2026-12-07-15-g3-a-map-of-size-0-way-a-pr-397s-comment-words-and-pr-363-first.md`): F-1 taken (item 4); for F-2's place the architect's two pairs (item 3); no e2e run (item 7).*

---

FD BUILD GATE (REVIEWER): PASS WITH NOTES — cut/finding-d-shell-half-refusal-guidance-true-at-an-open @ 8e90e4cd6b34c4a24daff7cec76f063ac5fe0da8. The code is correct and the evidence is complete. Every suite is green, and all five §4 mutations fail their rows by name. There are two Documentation findings, both comment words: must-fix before the merge, not the human's wording, no re-gate.

Base 4e422392454b1c1129dddf8401797b3597d759d8. The form was read on main at 4d456ab44b5fb5a3cbfeb50f6bbfe3ba2e3331a9 (D:/wt/read-1207c), Amendment 3 first, then 2, then 1, then the whole form.

## Steps

**0. Pre-checks.**
- HEAD is 8e90e4cd6b34c4a24daff7cec76f063ac5fe0da8, on branch cut/finding-d-shell-half-refusal-guidance-true-at-an-open.
- The porcelain is empty.
- ls-remote of the branch prints 8e90e4cd6b34c4a24daff7cec76f063ac5fe0da8.
- ls-remote of refs/heads/cut/relink-after-refusal still prints 4e422392454b1c1129dddf8401797b3597d759d8, and 4e422392 is an ancestor of the head. So nothing triggers invalidator 4's stop.

**1. Disk (`df -m /c /d`).**
- At the start: C: 48,491 MB, D: 75,871 MB. Both are over the floors (40,960 and 30,720 MB).
- Read again before each heavy call. The lowest figures were C: 48,478 MB and D: 63,727 MB, the last read after all runs.

**2. Preparation.**
- Both node_modules folders exist (renderer/bundle-viewer and frontends/shell), so no npm ci ran.
- `npm run build` in frontends/shell exited 0 (log g-01-build.log, hold m-01-hold.txt).
- After it: HEAD 8e90e4cd, porcelain empty, frontends/shell/src/generated/NOTICE.txt exists (3,506,979 bytes).

**3. Full diff, `git diff 4e422392 8e90e4cd`.**
- It has two commits: c503455e (the tests, red) and 8e90e4cd (the change). It touches 5 files.
- **§2a's two verbatim texts, by script.** Each block is byte-identical to a span of `formatRefusal.ts`, once at the base and once at the head: 197 bytes and 250 bytes. `formatRefusal.ts` is byte-identical between base and head. `refusalGuidance` has the 8 case labels §2a lists.
- **§0's three verbatim lines** (the old guidance line, `AdmissionPanel`'s render, `ConsolePanel`'s render) each occur once at the base.
- **§2b.**
  - `RefusalBlock` gains `atOpen = false`. `SESSION_ENDED_GUIDANCE_CODES` holds exactly `engine.source_changed` and `engine.source_coverage_lost`.
  - `withheld` is `(reopen && ASSERTION_GUIDANCE_CODES.has(code)) || (atOpen && SESSION_ENDED_GUIDANCE_CODES.has(code))`.
  - `AdmissionPanel` passes `atOpen` (true). `ConsoleRow` passes `atOpen={vm.commandLabel === "open_project" || vm.commandLabel === "open_dataset"}`.
  - The prop is documented in a new "At an open" paragraph placed after the "At a reopen" one, rather than inside it. §2b item 1's intent holds, so this is no finding.
- **§2c.** The decision reads `refusal.code` and `atOpen` only: no fields, message, detail, event or kernel output.
- **§2e, checked against the code.**
  - Every refused state in `AdmissionPanel` comes from `runAdmitPath`'s `admit`, that is `admitDataset` or `admitProject`.
  - The two codes reach those routes only as refusals before admission. `SkpHost::open_under` returns them from the engine-open outcome and from the `Watching` and `ChecksOnly` arms, all before `SessionRef::mint`.
  - `SkpHost::describe` never refuses with either code.
  - `open_project`'s refusals after `open_under` are `skp.unknown_dataset` and the machine-write codes.
  - So the block at an open shows the code, the message, the fields and (at Open project) the owner line, with no guidance line, as §2e says.
- **Amendment 3's New, read in place in Amendment 2 item 3: true.**
  - In `kernel/src/skp.rs` `SkpHost::open_under`, the `Watching` arm refuses on `recorded.is_some() || !resolves_unchanged`, re-reads the latch after `drop(watch)`, maps `Some(signal)` through `engine_error_of_pre_admission_signal`, and maps `None` to `EngineError::SourceCoverageLost` with its own `[P6 placeholder]` detail.
  - K15 (`tests::a_coverage_loss_racing_admission_refuses_with_its_own_code_and_leaves_no_mark`) exists, once.
  - Amendment 1 item 2's two `source_watch_ordering.rs` test names both exist.
  - kernel/src/skp.rs is unchanged by the piece.
- **§7, by script (git diff --numstat, insertions plus deletions):**

| File | Lines | Bound |
|---|---|---|
| RefusalBlock.tsx | 11+2 = 13 | 8 to 16 |
| AdmissionPanel.tsx | 1+1 = 2 | 2 to 4 |
| ConsolePanel.tsx | 1+1 = 2 | 2 to 4 |
| **Product** | **17** | **12 to 24** |
| RefusalBlock.test.tsx | 58+1 = 59 | 40 to 60 |
| App.reopen.test.tsx | 41+1 = 42 | 30 to 50 |
| **Tests** | **101** | **70 to 110** |
| **Total** | **118, across 5 files** | **82 to 134, across 5 files** |

  There is no overrun, so there is no class 8. No constant is added beyond the set, which holds 2 codes.
- **§8, item by item:**
  1. No user-visible string is added. The set's two code literals and its doc comment are exempt by Amendment 1 item 8. `formatRefusal.ts` has an empty diff.
  2. App's session-ended slot, FilterPanel, ClauseCards, TableTab, PublishPanel and CommandBar are unchanged and do not pass `atOpen`.
  3. Guidance is withheld only for the two codes, and only where `atOpen` is set.
  4. The decision reads the code alone.
  5. The prop and the set have product callers.
  6. `git diff --stat 4e422392 8e90e4cd` over protocol, kernel, engine, frontends/shell/src-tauri, KNOWN-LIMITATIONS.md, formatRefusal.ts and both lockfiles is empty.
  7. The doc comment states what a refused open leaves, not why it is refused. No download, way, frequency or timing is named.
  8. No "try again" line.
  9. No existing test is edited. The App.reopen `beforeEach` reset line gains `openRefusals: []`, which is the harness by Amendment 1 item 5. The `openDataset` mock gains the queue, as S-3 declares. RefusalBlock.test.tsx's import line is widened.
- **JSON.parse** in App.reopen.test.tsx reads the SKP error wire fixture in a test. That is not a data path (ADR-004 is not engaged).
- **Caller grep** (`atOpen`, `SESSION_ENDED_GUIDANCE_CODES`) over frontends/shell/src, every hit:
  - admission/AdmissionPanel.tsx, the refused render: `... owner={state.owner ?? null} atOpen />` (product)
  - console/ConsolePanel.tsx, `ConsoleRow`'s class-a render: `atOpen={vm.commandLabel === "open_project" || vm.commandLabel === "open_dataset"}` (product)
  - admission/RefusalBlock.tsx: the doc paragraph (2 hits), the signature, `withheld`, and the set's declaration
  - admission/RefusalBlock.test.tsx: S-1 (2), S-1b (the name and 2 lines), S-4's recorded-mutation comment
  - App.reopen.test.tsx: the S-2 and S-3 recorded-mutation comments

**4. Every §4 row by name.**
- **S-1**, RefusalBlock.test.tsx, "at an open the session-ended guidance of engine.source_changed and engine.source_coverage_lost is withheld". It uses the wire fixture through the existing `realSourceChangedRefusal`, and coverage-lost from `REAL_SOURCE_COVERAGE_LOST_PRE_CHECK_REFUSAL_DETAIL` split at the first ": " with `fields: {}`. Both markups have no `admission-refusal-guidance`.
- **S-1b**, same file and name as §4. All four kept codes keep their guidance with `atOpen: true`, and `atOpen: false` equals no prop. The fixture and coverage-lost keep their guidance without the prop.
- **S-2**, App.reopen.test.tsx, named "S-2: " plus §4's name (the file's T-n prefix convention). It runs through the real App's Open project control, with the refusal thrown by the mocked `openProject` into the real `admitProject`. It asserts the code, no guidance, and `[ENGINE_REFUSAL_NOTICE]`, for both codes.
- **S-3**, same file, "S-3: " plus §4's name. A refusal queue in `mocks.openRefusals` is thrown as `SkpCallError`. The file comes from `mocks.files`. The button is `.admission-panel > button:first-child`, the "Open GeoParquet…" button. It asserts no guidance and no owner line, and that axis-order keeps its guidance.
- **S-4**, RefusalBlock.test.tsx. It uses real `consoleRecorder` rows and the real `ConsolePanel`. Rows are found by command and refusal code, and the `open_dataset` assertion runs first, as Amendment 1 item 6 has it.
- **Red-first, against the worker's logs.**
  - r-03-red.log: S-1 and S-4 fail. The log has no per-test line for S-1b; its pass is inferred from "Tests  2 failed | 4 passed (6)", the 4 being the three existing tests and S-1b. App.reopen did not load there; ADV-2026-12-07-08 rules that run void for S-2 and S-3 alone.
  - r-06-reopen-red.log, at c503455e: S-2 fails at "engine.source_changed: no guidance at an open" and S-3 at "no guidance at a dataset open".
  - S-1's red is at its first rendering assertion, the first in §4's Asserts column. The test's first `expect`, a code sanity check, passes.
  - P-2 holds.

**5. Suites, at the head, each in its own hold.**
- `npm run verify` in frontends/shell: exit 0, "Test Files  128 passed (128)", "Tests  1630 passed (1630)" (g-02-verify.log, m-02-hold.txt).
- `node scripts/plan/verify-mutation.mjs --base 4e422392 --head 8e90e4cd`: exit 0, "verify:mutation PASS — all 5 new test(s) have a recorded mutation naming them." (g-03-verify-mutation.log, m-03-hold.txt). This is a check that a mutation is recorded by name. It is not an observation of a mutation; step 6 is.
- CI's command, byte for byte from .github/workflows/governance-ci.yml (the step "node --test (scripts/plan, scripts/hooks, scripts/evidence)"), run in D:/wt/fdshell: `node --test "scripts/plan/*.test.mjs" "scripts/hooks/*.test.mjs" "scripts/evidence/*.test.mjs"`. Exit 0: tests 623, pass 623, fail 0, cancelled 0 (g-04-nodetest.log, m-04-hold.txt).

**6. Mutations, observed by name.** Each was applied by one anchored `node -e` (its Old asserted once, exit 3 otherwise), run with `npx vitest run <file>` in a hold, reverted with `git checkout --`, and the porcelain was empty after each. Failure lines are copied verbatim from each log.

- **S-1** (the set holds `engine.source_changed` alone), RefusalBlock.test.tsx, g-05-mut-s1.log, exit 1:
  - `× at an open the session-ended guidance of engine.source_changed and engine.source_coverage_lost is withheld`
  - `AssertionError: engine.source_coverage_lost at an open: expected '<div class="admission-refusal" role="…' not to contain 'admission-refusal-guidance'`
  - Line 149. "Tests  1 failed | 5 passed (6)". This is the coverage-lost assertion, as §4 predicts.
- **S-1b** (`(atOpen && SESSION_ENDED_GUIDANCE_CODES.has(...))` becomes `(atOpen)`), g-06-mut-s1b.log, exit 1, "Tests  3 failed | 3 passed (6)":
  - `× at an open every other code keeps its guidance, and without atOpen the block is as before`, with `AssertionError: engine.axis_order_unestablished keeps its guidance at an open: expected '<div class="admission-refusal" role="…' to contain 'admission-refusal-guidance'` (line 156). This is the axis-order assertion §4 names.
  - Also failing: T-11's Console test (`AssertionError: kept on a dataset open's row: expected null not to be null`, line 130) and S-4 (`AssertionError: another code keeps its guidance on an open_dataset row: expected null not to be null`, line 187).
- **S-2** (`AdmissionPanel` passes no `atOpen`), App.reopen.test.tsx, g-07-mut-s2.log, exit 1, "Tests  2 failed | 13 passed (15)":
  - `× S-2: an Open project refused as engine.source_changed or engine.source_coverage_lost shows no guidance and keeps the owner's line`, with `AssertionError: engine.source_changed: no guidance at an open: expected <p …(1)></p> to be null` (line 489).
  - S-3 fails too: `AssertionError: no guidance at a dataset open: expected <p …(1)></p> to be null` (line 501).
- **S-3** (`atOpen={state.options.reopen !== undefined}`), g-08-mut-s3.log, exit 1, "Tests  1 failed | 14 passed (15)":
  - `× S-3: an Open GeoParquet refused as engine.source_changed shows no guidance, and one refused as engine.axis_order_unestablished keeps its own`
  - `AssertionError: no guidance at a dataset open: expected <p …(1)></p> to be null` (line 501)
- **S-4** (`ConsolePanel` passes `atOpen` for `open_project` only), RefusalBlock.test.tsx, g-09-mut-s4.log, exit 1, "Tests  1 failed | 5 passed (6)":
  - `× the Console's open_dataset and open_project rows withhold the session-ended guidance, and keep another code's`
  - `AssertionError: withheld on an open_dataset row: expected <p …(1)></p> to be null` (line 184)
- No mutation left its row passing. These agree with the worker's r-10 to r-14.

**7. Posture.**
- (a) docs/09, read whole: **changes nothing.** The diff is render conditions in three React files and two test files. It adds no input, output, file, process, network call, grant or socket, and touches neither predicate admission nor telemetry.
- (b) ADR-019 and ADR-020 (Status, Decision): **change nothing.** No ticket, data-plane or origin code is touched.
- (c) Commands and capabilities: **change nothing.** `git diff --stat 4e422392 8e90e4cd -- frontends/shell/src-tauri frontends/shell/src-tauri/capabilities` is empty. The diff calls no new client function; product code adds only a prop.

**8. The e2e decision: do not run `e2e/admission-remediation.mjs` for this piece.**
- Its AXISTRAP' and CONFLICT' steps read `.admission-refusal-guidance` for `engine.axis_order_unsupported` and `engine.crs_assertion_conflict` at a dataset open.
- The piece changes kept codes only through membership in a two-code set, which neither code is in.
- Kept guidance at a dataset open through the real App is already proven by S-3 (axis_order_unestablished) and S-1b (four codes). Mutation S-1b shows a widened set is caught.
- The run would add only the real kernel's code reaching the panel, a seam this piece does not change. It would not reach the declared gap (no refusal of the two codes before admission through the real kernel).

## Findings

**F-1. Documentation, must-fix before the merge; not blocking; not the human's wording, so the worker applies it with no re-gate and the PR body lists it.**
- **Place:** frontends/shell/src/admission/RefusalBlock.test.tsx, the doc comment of `coverageLost` in the describe "RefusalBlock at an open".
- **What is wrong:** it says the value is the refusal "the kernel builds before admission". It is not. `REAL_SOURCE_COVERAGE_LOST_PRE_CHECK_REFUSAL_DETAIL` is pinned by `kernel/tests/typed_terminal_codes.rs::a_coverage_lost_pre_check_refusal_carries_its_typed_code_and_exact_text`, whose comment, verbatim: "A coverage loss AFTER admission". It is `require_live`'s refusal of a `viewport_query`. This is Documentation and not Evidence: the decision reads `refusal.code` alone (`withheld` in RefusalBlock.tsx), and Amendment 1 item 4 chose this value on that ground.
- Old: «The `engine.source_coverage_lost` refusal the kernel builds before admission: the code and message from the kernel's pinned bytes, split at the first ": "; no fields.»
- New: «An `engine.source_coverage_lost` refusal: the code and message from the kernel's pinned bytes of the refusal a `viewport_query` gets after admission, split at the first ": "; no fields. The decision reads the code alone.»
- **Clause check:**
  - "pinned bytes of the refusal a `viewport_query` gets after admission": the kernel test above opens, signals `CoverageLost` after admission, then calls `host.viewport_query`.
  - "split at the first ': '; no fields": the function body.
  - "reads the code alone": `withheld` reads `refusal.code` and the two props.

**F-2. Documentation, must-fix before the merge; not blocking; not the human's wording; worker applies, no re-gate, PR body lists it.**
- **Place:** frontends/shell/src/admission/RefusalBlock.tsx, the top doc comment's "At an open" paragraph.
- **What is wrong:** "a refused open mints no session" is stated of every refused open, which is too wide. In `kernel/src/project/mod.rs` `open_project`, `host.open_under` admits and mints, and a failed locations write then calls `close()` and returns a machine-record refusal. So an Open project refused there did mint a session.
- **Why not Correctness:** the withheld set holds only two codes, and for both codes the clause holds on every open route. In `SkpHost::open_under` both are returned before `SessionRef::mint`; `describe` never refuses with either; `open_project`'s refusals after `open_under` are other codes. No operator can see a minted-then-closed session in the shipped app, and the block shows the right guidance in every case.
- Old: «a refused open mints no session, so a line that speaks of an admitted session that has ended is untrue there.»
- New: «an open refused with either code was refused before admission and minted no session, so a line that speaks of an admitted session that has ended is untrue there.»
- **Clause check:**
  - "refused with either code was refused before admission": `SkpHost::open_under`'s engine-outcome return and its `Watching` and `ChecksOnly` arm returns come before `SessionRef::mint` and `mint_for_open`; `open_project`'s later refusals are `skp.unknown_dataset` and machine-write codes.
  - "minted no session": the same order.
  - "a line … is untrue there": §2a, by the code.

There are no Correctness or Evidence findings. Non-findings already covered above: S-2 and S-3 names carry an id prefix; S-1's red is at its first rendering assertion.

## Files read
- **Under D:/wt/read-1207c:**
  - the form, whole (Amendments 3, 2 and 1 first);
  - the three code worker reports (`...-code-worker-report.md`, `-report-2.md`, `-report-3.md`), whole;
  - the architect's narrow read of Amendment 2, whole;
  - docs/09_Security_and_Privacy.md, whole;
  - ADR-019 (Status and Decision items 1 to 2 head);
  - ADR-020 (Status, History, Decision).
- **Under D:/wt/fdshell at 8e90e4cd:**
  - the full diff;
  - RefusalBlock.tsx, whole;
  - AdmissionPanel.tsx (`runAdmitPath`, `AdmitPathDeps`, the render from `offer` to the refused block);
  - admitDataset.ts (`admitDataset`, `describeOpened`);
  - project/openProject.ts (`admitProject`, `reopenRefusalPlace`);
  - App.reopen.test.tsx (the client and dialog mocks, `opened`, `refusedWith`, `beforeEach`, the helpers, T-2's head, S-2, S-3);
  - RefusalBlock.test.tsx (the fixture doc and helper, S-1, S-1b, S-4);
  - testUtils/terminalShapes.ts (the two coverage-lost constants);
  - ConsolePanel.tsx (the header line);
  - kernel/src/skp.rs (`SkpHost::open_under`'s refusal and mint points, the `Watching` arm, `describe`, `viewport_query`'s ended arms, `require_live`);
  - kernel/src/project/mod.rs (`open_project`, after `open_under`);
  - kernel/tests/typed_terminal_codes.rs (`a_coverage_lost_pre_check_refusal_carries_its_typed_code_and_exact_text`, its doc and head);
  - scripts/plan/verify-mutation.mjs (header);
  - .github/workflows/governance-ci.yml (the node --test step, by grep);
  - e2e/admission-remediation.mjs (the guidance reads, by grep).
- **Under D:/wt-data/fdshell:** r-03, r-06 to r-14 (key lines by grep).
- **Under D:/wt-data/fd-build/rev:** my own g-01 to g-09 and m-01 to m-09.
- I observe myself running as claude-opus-5-5.

REPORT PATH: state/consults/gates/2026-12-07-finding-d-shell-half-refusal-guidance-true-at-an-open-build-gate-reviewer.md

No call was refused.
