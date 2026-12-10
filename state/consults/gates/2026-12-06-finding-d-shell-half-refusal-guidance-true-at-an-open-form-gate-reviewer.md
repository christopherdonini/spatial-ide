*The reviewer's form gate on the finding-D shell half's form (node:finding-d-shell-half-refusal-guidance-true-at-an-open@form-gate-reviewer, attempt 1 in the gate log): PASS WITH NOTES on the form `governance/forms/frontends/FINDING-D-SHELL-HALF-REFUSAL-GUIDANCE-TRUE-AT-AN-OPEN-PREREGISTRATION.md` at `232edca284edb5fbee231b45c9009c79ebd0a34a`, read against PR 363's branch at `4e422392454b1c1129dddf8401797b3597d759d8`: every quoted text matches byte for byte, every §4 mutation fails its test by reading, no Correctness or Evidence finding; D-1 and D-2 are words, recommended before code. The two gates propose different words for the same places of the form (§0 item 1 and §2a); by ADV-2026-11-27-10 item 2 both sets go to the advisor before any commit, with the architect's R-1 to R-4. Its scripts and outputs are in D:/wt-data/fd-formgate-rv. Filed by the custodian from the agent's final message, received before 2026-12-06T12:21:00Z (date -u, the hold note), with the harness's two-space indent removed (17625 bytes, sha256 4b29acdf6ff78fe4c59d72747b29d73166bfd9dcaab8c23a236174445307e664); the agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-06T12:10:20.201Z to 2026-12-06T12:19:07.209Z, the model claude-opus-5-5 only (124 records); tool_use items Bash 122, Read 20, SubagentHandback 1 as the script counts them over the records; its 61 calls that match the main checkout match it only by the working folder the agent started in (via cwd); its git commands named the read checkouts by -C, by its report.*

VERDICT: PASS WITH NOTES — form `governance/forms/frontends/FINDING-D-SHELL-HALF-REFUSAL-GUIDANCE-TRUE-AT-AN-OPEN-PREREGISTRATION.md` on main @ 232edca284edb5fbee231b45c9009c79ebd0a34a (read in a checkout at 8b57a405b3aeba016086e8d5cacdd7d9c134ade7), against code on `cut/relink-after-refusal` @ 4e422392454b1c1129dddf8401797b3597d759d8. I found no Correctness or Evidence finding. There are two Documentation findings, and both must be fixed before the merge.

## Check 1. §2a's verbatim texts, byte for byte
I checked each text with a Node script that reads the file through `git show 4e422392:<path>` and counts exact substring matches. The fenced blocks were taken from the form by the script, with their own indentation. Script and output: `D:/wt-data/fd-formgate-rv/check1.mjs`, `check1.out`.
- **`engine.source_changed`.** File `frontends/shell/src/admission/formatRefusal.ts`, symbol `refusalGuidance`, case `"engine.source_changed"`. The 2-line fence, with its 8 leading spaces, `+` and newline: MATCH, 1 occurrence.
- **`engine.source_coverage_lost`.** Same file and function, case `"engine.source_coverage_lost"`. The 3-line fence: MATCH, 1 occurrence.

No text differs.

## Check 2. Every other quoted text that names a code file
Same script and output files.
- §0 item 1 fence, `RefusalBlock.tsx`, `RefusalBlock` (guidance line): MATCH ×1.
- §0 item 1 fence, `AdmissionPanel.tsx`, the component's render: MATCH ×1. It is also byte-identical on main 8b57a405, which agrees with §0 item 5.
- §0 item 1 fence, `ConsolePanel.tsx`, `ConsoleRow` class-a: MATCH ×1.
- §0 item 1, `App.tsx` `"attention.sessionEnded": admitted && sessionEnded && (` and `<RefusalBlock refusal={sessionEnded} />`: MATCH ×1 each.
- §0 item 1, `kernel/src/skp.rs` `engine_error_of_pre_admission_signal` detail: MATCH. The 2 occurrences are the function and a test.
- §0 item 1 and §1, `engine/src/error.rs` `Self::SourceChanged` Display arm, `refused: the source file changed while it was open ({detail})`: MATCH ×1. The arm begins with it.
- §0, `ASSERTION_GUIDANCE_CODES` holds `engine.crs_assertion_conflict` alone: MATCH.
- §2d, `KNOWN-LIMITATIONS.md` item 75: MATCH. The source wraps the text in `**…**`, and the words are byte-equal. The `online-only` Grep gives 3 lines, all in item 75, which is the last item.
- §9, `KNOWN-LIMITATIONS.md` item 24, "The advisory source-change watch runs on Windows only.": MATCH. It is item 24's bold heading.
- §9, `.claude/agents/architect.md`, "Engine messages state engine facts; owners state consequences.": MATCH.
- Counts:
  - `refusalGuidance` has 8 case labels and 7 `return (` texts (by `grep -c`).
  - The non-test `<RefusalBlock` renders in `frontends/shell/src` number 8: AdmissionPanel, App, CommandBar, ConsolePanel, ClauseCards, FilterPanel, PublishPanel, TableTab.
- Ruling quotes, checked as well with `check2.mjs` and `check2.out`. They are not code files.
  - All 20 match byte for byte: ADV-42 items 1–8 and 10, ADV-39 item 7 (×2), ADV-09 item 2, the architect consult §1, and ADV-37 items 1, 2, 5 and 6.
  - The form carries no path:line cite (checked by grep).

## Check 3. §4, row by row
Every §4 id is new: `atOpen`, `SESSION_ENDED_GUIDANCE_CODES` and all five test titles are absent at 4e422392 (`check3.out`). Each file named exists. The "Unchanged and green" names exist (`check3.out`).
- **S-1** (`RefusalBlock.test.tsx`).
  - New. The file is right.
  - Mutation: `new Set([...2 codes])` becomes `new Set(["engine.source_changed"])`, one anchored change.
  - Under it the coverage-lost assertion fails. At the base the first assertion fails, because the prop is ignored and `refusalGuidance` returns the text.
- **S-1b** (same file).
  - New.
  - Mutation: the condition `atOpen && SESSION_ENDED_GUIDANCE_CODES.has(...)` becomes `atOpen`, one change.
  - Under it the axis-order assertion fails. It is green at the base, as declared. `markup(fixture)` keeping guidance also catches a mutation that withholds without `atOpen`.
- **S-2** (`App.reopen.test.tsx`).
  - New.
  - Mutation: delete `atOpen` from the `AdmissionPanel` render, one change.
  - The `engine.` codes get `ENGINE_REFUSAL_NOTICE` (`reopenRefusalPlace`). The guidance shows, so the test fails.
- **S-3** (same file).
  - New. The harness change stays inside the test file: the mocked `openDataset` throws the mock's own `SkpCallError`, `admitDataset` imports that same mocked class and returns `refused`, and `pickFile` is already mocked from `mocks.files`.
  - Mutation: `atOpen={state.options.reopen !== undefined}`, one change.
  - Under it a dataset open shows the guidance, so the test fails. Invalidator 5 is not expected to fire.
- **S-4** (`RefusalBlock.test.tsx`).
  - New.
  - Mutation: drop `|| vm.commandLabel === "open_dataset"`, one change.
  - Under it the `open_dataset` row shows the guidance, so the test fails.

No row's mutation would leave its test green. The build hazards for S-4 are under Notes.

## Check 4. §2b and §2c against the code
- `RefusalBlock` exists with props `reopen` and `owner`, and `ASSERTION_GUIDANCE_CODES` is a non-exported module const.
- `AdmissionPanel`: `state.kind === "refused"` is set only in `runAdmitPath`. Its routes are `handlePick` (and `requestPick` for `/open`), the form resubmits through `admitPath`, `reopenPath` (Open project, the S8 choices, S11 and the item-73 re-link through `handleRelink`), and the DEV `openPath` hook.
- `ConsolePanel`: `ConsoleRow` class-a takes `commandLabel` from `row.command`, which is `"open_dataset"` or `"open_project"` in `skp/client.ts`.
- Both new props and the new set have product callers: AdmissionPanel and ConsolePanel.
- App's session-ended block is reached only through `handleSessionEnded`. `attention.viewportRefusal` renders no `RefusalBlock`.
- `CommandBar`'s block is `clauseResultLine` (`/filter`).
- Kernel reach (this confirms §0 and §2a):
  - The two codes reach an open only from `SkpHost::open_dataset`'s pre-admission refusal, in both the `Watching` and `ChecksOnly` arms, before `SessionRef::mint` and `mint_for_open`.
  - `describe` never refuses with either code; it returns `session_end`.
  - `Projects::open_project` has no liveness refusal after `open_under`.
  - `check_source_unchanged` is a query-path check only.
- §2c is met: the decision is keyed on `refusal.code` plus a caller-fixed boolean.

## Check 5. §5 predictions and invalidators
- P-1 and P-2 are stated before any run, and each names the assertion a gate can check.
- Invalidators 1–3 are design-time checks on the diff.
- Invalidator 4:
  - First bullet: a read of `refusalGuidance` at build time and at each merge-in, which a gate can check by reading.
  - Second bullet, as ADV-2026-12-06-43 item 6 confirms it: `git diff 4e422392 <build base> --` over the 5 files plus `formatRefusal.ts`, which is mechanical. ADV-43 item 6 adds what follows a stop: lead-data re-reads, an appended amendment, and narrow reads by both gates.
- Invalidators 5 and 6 are stops on the harness and on test edits.
- None of them can be satisfied by reading an outcome.
- The premise of §9a (the remote refs as of the checkout's last fetch):
  - The five branches whose `formatRefusal.ts` differs from main are exactly #366, #368, #369, #370 and #371.
  - Only `cut/b2-piece-1c-step-3-recovery-offer` (#370) @ 3989179e adds case labels: four `skp.recoverable_record_*` (12 labels in all).
  - No held branch edits `RefusalBlock.tsx` against 4e422392.

## Check 6. §7's ceilings
Today's file sizes at 4e422392, by script (`check3.out`):
| File | Lines | Bytes |
|---|---|---|
| `RefusalBlock.tsx` | 52 | 3242 |
| `AdmissionPanel.tsx` | 607 | 34894 |
| `ConsolePanel.tsx` | 208 | 8635 |
| `RefusalBlock.test.tsx` | 134 | 8933 |
| `App.reopen.test.tsx` | 468 | 26295 |
| `formatRefusal.ts` (empty diff) | 154 | 9734 |

§7 declares changed-line ranges, not sizes: 12–24 product, 70–110 tests, 82–134 total, over 5 files, which matches §2's five files. The ranges are plausible against the code:
- AdmissionPanel and ConsolePanel are one changed line each (2).
- `RefusalBlock.tsx` comes to about 10–16: the signature, the guidance line, the set with its doc comment, and the "At a reopen" paragraph, whose 4 lines are long.

## Check 7. The suites §9 names
- `npm run verify` is in `frontends/shell/package.json` (scripts.verify).
- `verify-mutation` is `scripts/plan/verify-mutation.mjs`. It is a node script, not an npm script, and its flags are `--base` and `--head`.
- CI's `node --test` is in `.github/workflows/governance-ci.yml`, the step "node --test (scripts/plan, scripts/hooks, scripts/evidence)".
- `e2e/admission-remediation.mjs` runs as `npm run e2e:admission`.
- There is no root `package.json`.

None was run.

## Check 8. Posture
Posture (a): changes nothing. docs/09 was read whole. The piece stops rendering one existing paragraph on two surfaces, and adds no input, output, file, process, network call, grant or log line. The open's refusal is still logged unchanged by `admitDataset` and `admitProject`.
Posture (b): changes nothing. No data-plane, ticket, origin or token code is touched, and `protocol/`, `kernel/`, `engine/` and `src-tauri/` keep empty diffs.
Posture (c): changes nothing. No new client call or command: `skp/client.ts` is untouched, `src-tauri/` is untouched, and no file under capabilities/ changes.

## Findings

### Correctness
None.

### Evidence
None.

### Documentation (must-fix before the merge; words only; not needed before code)
I recommend the fix lands before code, so that it stays class 3 and not class 1. The words are lead-data's, not the human's. Per ADV-2026-11-27-10 item 2 they go to the advisor before any commit.

**D-1. §0 item 1 and §2a: a wrong kernel test is cited, and the claim is over-pinned.**
- `kernel/tests/source_watch_ordering.rs::coverage_loss_refuses_with_its_own_code_never_source_changed` (K4) admits the open (`expect("open")`) and then refuses a later `viewport_query`. It pins nothing about a refused open, yet §2a's coverage-lost reason cites it.
- `a_signal_between_arming_and_admission_refuses_the_open`'s own doc comment says its "no-generation clause stays unproven here".
- The claim is true by the code (`SkpHost::open_dataset`) and by GS2, so it is a miscitation and not an unsupported guarantee. That is my reading; the advisor may class it otherwise, and the fix stays words only either way.

**D-2. §5: the "alone" claim.** The Grep at 4e422392 for `admission-refusal-guidance` and the two guidance texts, outside `frontends/shell/src` and `frontends/shell/e2e`, also finds two records:
- `state/consults/2026-11-24-shell-migration-milestone-5-pr-a-re-sweep-at-the-base-architect.md` (the class name);
- `state/consults/2026-11-21-b2-piece-1c-save-and-reopen-p6-strings-inventory-evidence-reader-report.md` (the coverage-lost text).

Each Old below is found exactly once in the form (`check4.mjs`, `check4.out`). Proposed §10 text, whole:

```
### Amendment 1 — cite fixes in §0 item 1, §2a and §5 (class 3)

Written before any code and before any outcome has been seen. It touches no test, mutation, prediction, invalidator, budget or file of the piece.

1. §0 item 1 cites `kernel/tests/source_watch_ordering.rs::coverage_loss_refuses_with_its_own_code_never_source_changed`, which admits its open and refuses a later `viewport_query`, so it pins nothing about a refused open, and the first test's own doc comment says it does not assert the no-generation clause. Read "A refused open mints no session and no generation, and sends no event. This is pinned by two kernel tests, both present at 4e422392:" as "A refused open mints no session and no generation, and sends no event: `SkpHost::open_dataset` (`kernel/src/skp.rs`) returns the refusal before `SessionRef::mint` and `mint_for_open`; two kernel tests, both present at 4e422392, pin that it sends no event and leaves no catalog entry:", and read "`kernel/tests/source_watch_ordering.rs::coverage_loss_refuses_with_its_own_code_never_source_changed` (the kernel's owner's index, the watcher-arming row)." as "`kernel/tests/source_watch_ordering.rs::a_coverage_loss_recorded_before_a_checks_only_outcome_refuses_with_its_own_code` (a `CoverageLost` recorded before a `ChecksOnly` arming refuses the open with `engine.source_coverage_lost`)." §2a's "the second kernel test in §0 item 1" names that test.

2. §5's Grep also finds two records. Read "Outside `frontends/shell/src` and `frontends/shell/e2e`, the same Grep, together with the two guidance texts, finds `frontends/shell/MANUAL-WALKTHROUGH.md` alone." as "Outside `frontends/shell/src` and `frontends/shell/e2e`, the same Grep, together with the two guidance texts, finds `frontends/shell/MANUAL-WALKTHROUGH.md` and two records under `state/consults/` (`2026-11-24-shell-migration-milestone-5-pr-a-re-sweep-at-the-base-architect.md`, `2026-11-21-b2-piece-1c-save-and-reopen-p6-strings-inventory-evidence-reader-report.md`), which hold no behaviour and are not edited."
```

Each clause was checked against the code:
- Both arms of `SkpHost::open_dataset` return `Err` before `SessionRef::mint()` and `self.generations.mint_for_open`.
- K6 asserts that no event is received (`rx.recv_timeout(...).is_err()`) and that `catalog().names()` is empty.
- GS2's helper `a_checks_only_open_refuses_a_recorded_signal` calls `mark_checks_only` and `fire_on_next_arm`, and asserts the code, an empty catalog and no event.

### Notes for the build (not form defects)
- **S-4 rows.** `consoleRecorder` is a module singleton with no reset, so T-11's Console rows stay in it.
  - `groupConsecutiveEntries` folds consecutive same-command entries into a collapsed ×N row that renders no `RefusalBlock`.
  - The existing `row()` helper matches by header text and returns the first match.
  - So S-4 must pick rows by code, or avoid consecutive same-command rows.
  - It must also assert the `open_dataset` row before the `open_project` row, or P-2's "fails at the `open_dataset` row" turns into a class-2 deviation. At the base both rows fail.
- **verify-mutation's base.** It defaults to `--base origin/main`. Since the base is PR 363's branch, run it with `--base` set to the commit the code is built on, so PR 363's own new tests are not counted.
- **Budget.** `RefusalBlock.tsx`'s 16-line ceiling is tight if the "At a reopen" paragraph is reflowed. An overrun is class 8, as §7 says.
- **#370 at merge-in.** If #370 lands first, `refusalGuidance` will have 12 labels. Its four `skp.recoverable_record_*` texts (read at 3989179e) speak of recovering changes, not of an ended session. The read invalidator 4 orders still applies at that merge-in.
- **The fixture's detail.** It is the query pre-check's component list, not the pre-admission placeholder. That does no harm, because the decision reads the code alone, and §9's declared gaps disclose it.

## Files read
**MAIN** (D:/wt/read-1206ah):
- The form: whole.
- ADV-2026-12-06-42: whole.
- ADV-2026-12-06-43: whole.
- ADV-2026-12-06-37 (advisor draft): items 1–6.
- ADV-2026-12-06-39 and ADV-2026-12-06-09: searched by script for the quoted spans only.
- The architect consult `2026-12-06-finding-d-the-three-ways-read-again-with-the-labs-leads-architect.md`: headings, plus the one quote by script.

**BRANCH** (D:/wt/read-363 @ 4e422392), whole:
- `frontends/shell/src/admission/RefusalBlock.tsx`
- `formatRefusal.ts`
- `AdmissionPanel.tsx`
- `frontends/shell/src/console/ConsolePanel.tsx`
- `RefusalBlock.test.tsx`
- `frontends/shell/src/App.reopen.test.tsx`
- `protocol/skp/tests/data/v0-error-source_changed.json`
- `docs/09_Security_and_Privacy.md`

**BRANCH**, in part:
- `admitDataset.ts`: `admitDataset` and `describeOpened`.
- `project/openProject.ts`: `admitProject` and `reopenRefusalPlace`.
- `project/reopenNotices.ts`: the two constants.
- `App.tsx`: the attention slots and the `handleSessionEnded` grep.
- `command/CommandBar.tsx`: its render.
- `console/consoleViewModel.ts`: `groupKeyOf` and `groupConsecutiveEntries`.
- `console/recorder.ts`: grep only.
- `kernel/src/skp.rs`: `engine_error_of_pre_admission_signal`, the admission arms of `open_dataset`, `describe`, `viewport_query_attribute` and `require_live`.
- `kernel/src/project/mod.rs`: `save_project` and `open_project` after `open_under`.
- `kernel/src/session_history.rs`: the head of `record_step`.
- `kernel/src/lib.rs`: the terminal-detail arm.
- `engine/src/error.rs`: the SourceChanged arm.
- `engine/src/descriptor.rs`: `refuse_if_changed*`.
- `engine/src/dataset.rs`: `check_source_unchanged`.
- `kernel/tests/source_watch_ordering.rs`: K4, K6, and GS1/GS2 with their helper.
- `KNOWN-LIMITATIONS.md`: items 24 and 75, by script.
- `.claude/agents/architect.md`: by script.
- `frontends/shell/MANUAL-WALKTHROUGH.md`: rows N6, N7 and AD2, by grep.
- `e2e/admission-remediation.mjs`, `source-changed.mjs`, `source-watch-idle.mjs`: grep only.
- `formatRefusal.test.ts`, `App.lateResult.test.tsx`, `App.test.ts`: test names, by grep.
- `frontends/shell/package.json`: scripts.
- `scripts/plan/verify-mutation.mjs`: the header.
- `.github/workflows/governance-ci.yml` and `product-ci-shell.yml`: grep.
- `docs/adr/ADR-019-*`, `ADR-020-*`: the first lines.
- The held branches' diffs on the piece's files, through their origin refs (`git diff --stat` and the `formatRefusal.ts` hunks).

**Scripts and outputs:** `D:/wt-data/fd-formgate-rv/check1.mjs` to `check4.mjs`, and their `.out` files.

REPORT PATH: state/consults/gates/2026-12-06-finding-d-shell-half-refusal-guidance-true-at-an-open-form-gate-reviewer.md

No call was refused.
