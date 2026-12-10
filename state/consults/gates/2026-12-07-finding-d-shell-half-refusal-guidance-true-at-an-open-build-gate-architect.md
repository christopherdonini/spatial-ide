# Finding D's shell half, refusal guidance true at an open: the architect's build gate at 8e90e4cd, PR 397 (PASS WITH NOTES; E-1, D-1 to D-3 in words, D-4 a note)

*Filed by the custodian through a script from the final message of the architect (Opus), asked for the build gate of the code at 8e90e4cd; by the facts script its first call was at 2026-12-07T04:49:35.314Z and its last at 2026-12-07T04:55:22.883Z, on claude-opus-5-5 alone, its calls Read 78, Glob 12, Grep 50, SubagentHandback 1. Received before 2026-12-07T04:58:23Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (15799 bytes, sha256 bb1a2c1a1c2341804298f94625bdbc904836b15ef4b0e547d392fc8e001f8c8f). Nothing is changed. The advisor chose between the two gates' words in ADV-2026-12-07-15 (`state/directives/2026-12-07-advisor-ruling-adv-2026-12-07-15-g3-a-map-of-size-0-way-a-pr-397s-comment-words-and-pr-363-first.md`): D-1 taken (item 3), the reviewer's words taken for D-2's place (item 4), D-3 as Amendment 4 (item 6), D-4 a note.*

---

FD BUILD GATE (ARCHITECT): PASS WITH NOTES — cut/finding-d-shell-half-refusal-guidance-true-at-an-open @ 8e90e4cd6b34c4a24daff7cec76f063ac5fe0da8. No Correctness finding. One Evidence finding, E-1 (the `verify-mutation` run §9 names was never run), which I do not count as blocking. Three Documentation findings, D-1 to D-3, each with replacement words, all must-fix before the merge. One note on the records, D-4.

I have no git or shell tool. The commit id comes from the brief and report 3. The branch name comes from report 3. The diff range 4e422392..8e90e4cd comes from the brief, and I checked it against the exported patch.

## Items 1 to 11

**1. §8, item by item.** Read against the patch (5 files) and against the three product files at the head, read whole.
- **Item 1: met.** `formatRefusal.ts` is not in the diff. No user-visible string is added or changed. The new literals are the set's two codes, doc comments and test data.
- **Item 2: met.** A Grep of `<RefusalBlock` outside tests finds the same 8 renders. Only `AdmissionPanel` and `ConsolePanel` pass `atOpen`. App's session-ended render (`<RefusalBlock refusal={sessionEnded} />`), `CommandBar`, `ClauseCards`, `FilterPanel`, `PublishPanel` and `TableTab` are unchanged.
- **Item 3: met.**
  - `withheld` is `(reopen && ASSERTION_GUIDANCE_CODES.has(refusal.code)) || (atOpen && SESSION_ENDED_GUIDANCE_CODES.has(refusal.code))`.
  - The set holds exactly `engine.source_changed` and `engine.source_coverage_lost`.
  - The Console passes `atOpen` only for `open_project` or `open_dataset` rows.
- **Item 4: met.** The decision reads `refusal.code` and `atOpen` alone.
- **Item 5: met.**
  - The prop has two product callers: `AdmissionPanel`'s refused render and `ConsolePanel`'s `ConsoleRow`, class-a.
  - The set is module-private and read by `RefusalBlock`.
- **Item 6: met.** Over the range 4e422392..8e90e4cd, the diff holds exactly 5 files, all under `frontends/shell/src`.
- **Items 7 and 8: met.** No cause, way, frequency, timing or "try again" line appears.
- **Item 9: met.**
  - In `App.reopen.test.tsx`, the edits are the `mocks.openRefusals` field, the mocked `openDataset`'s queue and the `beforeEach` reset line. Amendment 1 item 5 declares all three harness.
  - The widened import line in `RefusalBlock.test.tsx` is not a test.
  - No existing `it(` body is edited.

**2. docs/01.** The change is a render condition only. Principle 7 is untouched. Principle 8 holds: the code, the message, the fields and the owner line stay on the block.

**3. docs/02 and docs/10.** No wire change. `protocol/`, `kernel/`, `engine/` and `src-tauri/` are not in the diff, and MCP is untouched. The decision is presentation keyed on a typed code, as the existing `ASSERTION_GUIDANCE_CODES` decision is, so docs/02's "Clients only — no logic" holds.

**4. The seam rule.** Met. I read the consuming side's actual interfaces at the head.
- **S-1 and S-1b.** `realSourceChangedRefusal()` reads `protocol/skp/tests/data/v0-error-source_changed.json` through `formatRefusal`.
- **S-2 and S-3.** `wireChanged()` reads the same fixture.
  - Both go through the real `App`, `AdmissionPanel` and `runAdmitPath`, and through the real `admitProject` or `admitDataset`.
  - The mocked client throws `SkpCallError`, which is the class `admitDataset` and `admitProject` catch.
- **The coverage-lost value.** It is split from `REAL_SOURCE_COVERAGE_LOST_PRE_CHECK_REFUSAL_DETAIL`, as Amendment 1 item 4 requires.
- **S-4.** It drives `consoleRecorder.record(request, command).resolveRefused(error)`. That is the same API that `skp/client.ts`'s `call` uses, its one capture site.
- **What I checked on the kernel side.**
  - The two codes reach an open only from `SkpHost::open_dataset`'s pre-admission arms, `open_project` included through `open_under`.
  - `describe` does not call `require_live`.
  - After `open_under`, `Projects::open_project` refuses with neither code.
  - So `atOpen={true}` on every `AdmissionPanel` refusal withholds no true line.
- **The gap, already declared (§9).** Neither input is the open's own bytes. The fixture is the data-plane terminal shape, and the coverage-lost constant is a query pre-check refusal made after admission. The decision reads the code alone, so this does not block. It is the subject of D-2.

**5. The operator-visible rule.** Met.
- The withheld line is the owner's consequence: cleared, can no longer be identified, reopen.
- At an open that consequence did not happen. The clearing runs only through `handleSessionEnded`, and the open's refusal path only sets `AdmissionPanel` state.
- Every other owner line is kept:
  - `ENGINE_REFUSAL_NOTICE` (asserted by S-2);
  - the kept codes' guidance (S-1b and S-3);
  - the session-ended block's guidance (S-1b without `atOpen`; `App.tsx` is not in the diff).
- The engine's message, "changed while it was open", is left by the piece and named in §1.

**6. The full diff against §2, §2a, §2c, §2e and Amendment 3.**
- **§2a.** `formatRefusal.ts` has an empty diff, so the two texts stand as quoted.
- **§2b items 1 to 4.** Done as written.
  - The doc paragraph is added after the "At a reopen" paragraph rather than inside it. That is equivalent.
  - D-1 corrects the doc comment's wording.
- **§2c.** Met.
- **Amendment 3.** It concerns kernel prose in §0 only. No code is touched, and none needed.
- **§2e.** The panel matches. The Console's `open_project` row shows no owner line, so §2e's "At Open project it also shows the owner line" holds for the panel only (D-3).
- The code does nothing more than §2 describes.

**7. The §4 mutations, observed by name.** Each mutation was applied alone at 8e90e4cd, by report 3. The logs give results only, not the applied edit; the reviewer reruns the mutations. Every failure is the one §4 expects.
- **S-1, M1, `r-10-mut1.log`.** `× at an open the session-ended guidance of engine.source_changed and engine.source_coverage_lost is withheld`, with `AssertionError: engine.source_coverage_lost at an open: expected '<div class="admission-refusal" role="…' not to contain 'admission-refusal-guidance'` (verbatim). This is the coverage-lost assertion. `Tests  1 failed | 5 passed (6)`.
- **S-1b, M2, `r-11-mut2.log`.** `AssertionError: engine.axis_order_unestablished keeps its guidance at an open: expected '<div class="admission-refusal" role="…' to contain 'admission-refusal-guidance'` (verbatim). This is the axis-order assertion. S-4 and T-11's Console test also fail; both guard kept guidance on an open's row, so this is consistent. `Tests  3 failed | 3 passed (6)`.
- **S-2, M3, `r-12-mut3.log`.** `AssertionError: engine.source_changed: no guidance at an open: expected <p …(1)></p> to be null` (verbatim). This is the absent-guidance assertion. S-3 also fails, which is expected, since the dataset open loses `atOpen` too. `Tests  2 failed | 13 passed (15)`.
- **S-3, M4, `r-13-mut4.log`.** `AssertionError: no guidance at a dataset open: expected <p …(1)></p> to be null` (verbatim). S-3 fails alone and S-2 stays green, so the mutation separates the two. `Tests  1 failed | 14 passed (15)`.
- **S-4, M5, `r-14-mut5.log`.** `AssertionError: withheld on an open_dataset row: expected <p …(1)></p> to be null` (verbatim). This is the `open_dataset` row. `Tests  1 failed | 5 passed (6)`.
- **P-2.**
  - `r-03-red.log`: S-1 fails at its first assertion and S-4 at the `open_dataset` row. `Tests  2 failed | 4 passed (6)`, so S-1b passed.
  - `r-06-reopen-red.log`: S-2 and S-3 fail at the named assertions. `Tests  2 failed | 13 passed (15)`.

**8. The suites.**
- **Green run of the two files, `r-07-green.log`.** `Test Files  2 passed (2)`, `Tests  21 passed (21)`.
- **`npm run verify`, `r-08-verify.log`.**
  - `Test Files  128 passed (128)`, `Tests  1630 passed (1630)`.
  - The `&&` chain reaches its last script, `test:scratch-store`, with `pass 23`, `fail 0`.
  - The log carries no exit code. Report 3 gives exit 0.
- **CI's `node --test`, `r-09-nodetest.log`.** `tests 623`, `pass 623`, `fail 0`, `cancelled 0`.
- **`verify-mutation` over §4: not run (E-1).** Report 3 says so, and does not call the observed mutations a `verify-mutation` run, as Round 25 item 2 requires.
  - I read the tool at 8e90e4cd (`runVerifyMutation`, `hasMutationMention`, `JS_TEST`). Each of the 5 new `it(` lines has a `RECORDED MUTATION` comment within 500 characters. By reading, the tool would print PASS for 5 new tests.

**9. Posture.**
- **(a) docs/09, read whole: changes nothing.** The change stops rendering one existing paragraph on two surfaces. It adds no input, output, file, process, network call, grant or log line. `admitDataset` and `admitProject` still log the refusal as before.
- **(b) ADR-019 and ADR-020: changes nothing.** No data-plane, ticket, origin or token code is touched.
- **(c) The app's commands and capabilities: changes nothing.** Nothing under `src-tauri/` or `capabilities/` is in the diff, `skp/client.ts` is untouched, and no command is newly called.

**10. The e2e decision: do not run `e2e/admission-remediation.mjs` for this piece.**
- The AXISTRAP' and CONFLICT' steps read the axis-order and conflict guidance. Neither code is in the new set, and the decision is a pure render condition.
- S-1b (at `RefusalBlock`) and S-3 (the real App over the real admit path) already prove that the kept guidance shows at a dataset open.
- The e2e would add only the real IPC and kernel, which this diff does not touch.
- It stays covered by the next normal e2e series.

**11. The declared gaps and the order.** All still hold at the head.
- No run on a real online-only file.
- No test drives a refusal made before admission through the real kernel and the real shell together. S-2 and S-3 use a mocked client.
- macOS and Linux: the diff changes nothing there.
- `release/v0.2` was not read.
- **Order.**
  - Report 1, step 2: PR 363's head was 4e422392 and `refusalGuidance` had the 8 labels, so invalidator 4 had no stop at the build's start.
  - Report 3: `ls-remote` still printed 4e422392 at commit C.
  - The piece merges after PR 363.
- **§7.** 17 product lines, 101 test lines, 118 in all; each file is inside its range. No class 8 is needed.

## Findings

**E-1 (Evidence; not blocking; must be done before the merge). The `verify-mutation` run §9 names was never run.**
- Place: §9, "Suites".
- No run of `scripts/plan/verify-mutation.mjs` exists.
- Why I do not block: the property the tool checks can be settled by reading (item 8), and five logs show each mutation failing its test, which is the stronger evidence.
- Change: one run, `node scripts/plan/verify-mutation.mjs --base 4e422392454b1c1129dddf8401797b3597d759d8 --head 8e90e4cd6b34c4a24daff7cec76f063ac5fe0da8`. Its log goes in the PR body. The expected result is PASS for 5 new tests.

**D-1 (Documentation; must-fix; the worker's words, not the human's).** Place: `frontends/shell/src/admission/RefusalBlock.tsx`, the "At an open" paragraph and the doc comment of `SESSION_ENDED_GUIDANCE_CODES`.
- The sentence "a refused open mints no session" is too broad. Some refused opens do follow a mint:
  - `admitDataset`'s `describe` failure, after `open_dataset` returned;
  - `Projects::open_project`'s refusals after `open_under`.
- It is true of the two codes.
- First pair:
  - Old: «`SESSION_ENDED_GUIDANCE_CODES`: a refused open mints no session, so a line»
  - New: «`SESSION_ENDED_GUIDANCE_CODES`: an open refused with one of these codes is refused before its session is minted, so a line»
- Second pair:
  - Old: «withheld at an open, where none was minted.»
  - New: «withheld at an open, which refuses with these codes before a session is minted.»
- Clause check:
  - The two codes arise at an open only in `SkpHost::open_dataset`'s `Watching` and `ChecksOnly` refusal arms, which return before `SessionRef::mint` and `mint_for_open`. `open_project` reaches them through `open_under`.
  - `describe` has no `require_live`.
  - It is a doc comment, so no operator sees it.

**D-2 (Documentation; must-fix; the worker's words).** Place: `RefusalBlock.test.tsx`, the doc comment of `coverageLost` in the "RefusalBlock at an open" describe.
- Old: «The `engine.source_coverage_lost` refusal the kernel builds before admission: the code and message from the kernel's pinned bytes, split at the first ": "; no fields.»
- New: «The `engine.source_coverage_lost` refusal a query's pre-check returns after admission (`REAL_SOURCE_COVERAGE_LOST_PRE_CHECK_REFUSAL_DETAIL`), split at the first ": " for its code and message; no fields. An open's own refusal carries another message; the decision reads the code alone.»
- Clause check:
  - The constant's doc names `viewport_query`'s `live_generation` arm.
  - Its detail is `require_live`'s "[P6 placeholder] this dataset's session ended when the advisory watch on its source lost coverage" (verbatim, `kernel/src/skp.rs`, `require_live`).
  - At an open, `engine_error_of_pre_admission_signal` uses the signal's `cause` as the detail.

**D-3 (Documentation; must-fix as an appended form item; lead-data's words, not the human's).** Place: §2e, its first paragraph.
- Old: «At Open project it also shows the owner line.»
- New: «At Open project the panel's block also shows the owner line; the Console's `open_project` row shows none.»
- Clause check:
  - `AdmissionPanel` passes `owner={state.owner ?? null}`, and `reopenRefusalPlace` gives `ENGINE_REFUSAL_NOTICE` for `engine.` codes (S-2 asserts it).
  - `ConsoleRow` passes no `owner`, so it is `null` and no `.admission-refusal-owner` is rendered.

**D-4 (records; note only, no clause, under the record cap).**
- Report 3 item 7 says `verify-mutation`'s "form argument is not in this branch's tree". At 8e90e4cd the tool takes `--base`, `--head` and `--quiet` (`parseArgs`), and no form.
- Report 3 item 8 and report 1 carry bare line cites into branch files.
- The PR body and the closing amendment should repeat neither. Cite by symbol, and cite E-1's log.

## Files read
- D:/wt/read-1207c:
  - the form, whole (Amendment 3, then 2 and 1, then the rest);
  - the three code worker reports, whole;
  - the narrow reads of Amendments 1 and 2, whole;
  - both 2026-12-06 form gates, whole;
  - docs/09, whole;
  - docs/01, whole;
  - docs/02, the SKP section and the module map;
  - docs/10, through Conformance;
  - ADR-019, its Status;
  - ADR-020, its Decision;
  - `.claude/agents/architect.md`, a Grep for the rule;
  - `scripts/plan/verify-mutation.mjs`, its header.
- D:/wt/read-1207b:
  - `RefusalBlock.tsx` and `ConsolePanel.tsx`, whole;
  - `RefusalBlock.test.tsx`, whole (the old part, plus the new part through the patch);
  - `AdmissionPanel.tsx`: `runAdmitPath` and the render;
  - `admitDataset.ts`, whole;
  - `openProject.ts`: `admitProject` and `reopenRefusalPlace`;
  - `skp/client.ts`: `call`;
  - `testUtils/terminalShapes.ts`: the constants;
  - the wire fixture;
  - `kernel/src/skp.rs`: `engine_error_of_pre_admission_signal`, the `Watching` arm, `require_live`, and the head of `describe`;
  - `kernel/src/project/mod.rs`: `release_ended` to `save`, `save_project`, and `open_project` after `open_under`;
  - `verify-mutation.mjs`: `findTestsInFile` to `main`;
  - Greps for `atOpen`, `<RefusalBlock`, `kind: "refused"` and the open commands.
- D:/wt-data/fd-build: the patch, whole.
- D:/wt-data/fdshell:
  - `r-10-mut1.log` and `r-13-mut4.log`, whole;
  - `r-03`, `r-06`, `r-07`, `r-11`, `r-12` and `r-14`, by Grep;
  - `r-08`, the head and the tail;
  - `r-09`, its summary lines;
  - `m-08` and `m-09`.

Model: I observe myself running as Opus 5.5 (claude-opus-5-5).

REPORT PATH: state/consults/gates/2026-12-07-finding-d-shell-half-refusal-guidance-true-at-an-open-build-gate-architect.md

No call was refused.
