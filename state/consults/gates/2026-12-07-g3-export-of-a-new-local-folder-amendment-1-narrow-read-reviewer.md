# G3, the export of a new local folder: the reviewer's narrow read of Amendment 1 at main 10ea1176 (DOES NOT HOLD; R-1 and R-2 in words before the code, R-3 to R-5 in words before the merge)

*Filed by the custodian through a script from the final message of the reviewer (Opus), asked for the narrow read of Amendment 1 before the code; by the facts script its first call was at 2026-12-07T06:23:12.311Z and its last at 2026-12-07T06:34:30.467Z, on claude-opus-5-5 alone, its calls Bash 90, Read 28, SubagentHandback 1; the 45 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-07T06:36:38Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (22623 bytes, sha256 0e0ca99ecdee715a77a88598f7cbf6b65ffd1d732fc89b18481218bd3ce211ee). Nothing is changed. Gate-log row 1043. The two narrow reads give different words for three places (N-2 and R-2, N-3 and R-3, N-4 and R-4), and both name the 850 test lines (N-1, R-6): these go to the advisor, and nothing is appended to the form before the advisor rules (ADV-2026-11-27-10 item 2).*

---

G3 AMENDMENT 1 NARROW READ (REVIEWER): DOES NOT HOLD — main @ 10ea1176afff3fdbdbe6b2dafcfa9cbb65cb98f9

Read at D:/wt/read-1207d, detached at that commit, read-only. Nothing was built, run, installed or written.

Summary: the security core holds against the code at the read basis. Approval is the Save picker's accept. That picker answer is held by a grant scoped `DestinationScope::exact` to the destination step 2 resolved, and by an approval answer that is that destination's final component. The answer is withheld when the digest differs. Every refusal path is fail-closed and tells the user in its own words. Two Evidence findings block. Both are about test rows, not the design, and each is fixed by words before code (R-1 and R-2). Five more items are Documentation findings or notes; none blocks.

## Findings

**R-1 — Evidence. Blocks. Where: item 27, row P9.** The row's own mutation does not fail it.
- The row checks "a summary call reports no run" only after `publishSummary` has answered.
- `App.tsx` `handleExportRunning` deletes a run from `exportRunsRef` when its `ended` resolves. `confirmOpen` shows the ask only while `exportRunsRef` is not empty.
- The natural form of the mutation copies today's `reportPrepareRun`: a run whose `ended` resolves when the summary answers. That run is gone by the time the test opens the other file. So P9 passes under the mutation, and only a mutant whose `ended` never resolves is caught. The row does not say which.
- The property matters while the summary call is still pending, and the row never tests that window.
- Not the human's wording.
- Old: «with the Export section open and `publishSummary` answered, an open of another file shows no open-during-export ask (`open-during-export-ask`);»
- New: «with the Export section open, an open of another file while a `publishSummary` call is still pending, and again after it is answered, shows no open-during-export ask (`open-during-export-ask`);»
- Clause check:
  - "while … still pending" catches a run ended at the answer (`confirmOpen` finds the run in `exportRunsRef`).
  - "again after it is answered" catches a run that never ends.
  - The red-first ("fails: no `publishSummary`") and the mutation stay as they are.

**R-2 — Evidence. Blocks. Where: §4 "What holds the old behaviour" (item 18's second New) and §4 "Removed tests" (item 30's New).** One test file and one harness module that this piece breaks are not declared.
- `frontends/shell/e2e/exportElapsed.test.mjs`, test T1 ("the TTL read from the real publish.rs is 600000 ms"):
  - it reads the `pub const PENDING_ATTEMPT_TTL` line from `src-tauri/src/publish.rs` and asserts 600 s;
  - it runs in CI: `package.json`'s `verify` chain includes `test:export-elapsed`, and `.github/workflows/product-ci-shell.yml` runs `npm run verify`.
- `frontends/shell/e2e/exportElapsed.mjs`:
  - `initTtl` / `readTtlMs` throw "harness failure" when that line is absent;
  - `publish.mjs` (in `main`) and `selection.mjs` both call `initTtl`, and §9 requires both suites green;
  - `verdict` reads `"unknown-attempt"`.
- H-f removes `PENDING_ATTEMPT_TTL` and `ExecuteOutcome::UnknownAttempt`. So T1 goes red, T2 and T3 lose their subject, and both e2e suites stop at start.
- Neither the form nor Amendment 1 names these files. The removal of T1 to T3 would therefore be decided after the red is seen. Item 30's list covers `publish.rs` tests only.
- Files ceiling: with these two files added, my count still fits 48 (point 4).
- Not the human's wording. Two pairs.
- Old: «`frontends/shell/src/App.table.test.tsx` (it ends a run with an `"unknown-attempt"` outcome, which H-f removes);»
- New: «`frontends/shell/src/App.table.test.tsx` (it ends a run with an `"unknown-attempt"` outcome, which H-f removes); `frontends/shell/e2e/exportElapsed.mjs` (`initTtl` reads the `PENDING_ATTEMPT_TTL` line H-f removes and stops the suite as a harness failure when it cannot; `verdict` reads `"unknown-attempt"`; `publish.mjs` and `selection.mjs` import it) and `frontends/shell/e2e/exportElapsed.test.mjs` (run by `npm run verify`, so by CI);»
- Old: «`a_second_execute_under_a_running_attempt_id_is_unknown_and_leaves_the_running_token_registered` becomes R11.»
- New: «`a_second_execute_under_a_running_attempt_id_is_unknown_and_leaves_the_running_token_registered` becomes R11. In `frontends/shell/e2e/exportElapsed.test.mjs`, T1 (the `PENDING_ATTEMPT_TTL` line read from `publish.rs`) goes with the TTL, and T2 and T3 (the verdict on an `unknown-attempt` outcome) go with `ExecuteOutcome::UnknownAttempt`; each is named in the PR body.»
- Clause check: `readTtlMs`'s regex and throw, `initTtl`'s callers in `publish.mjs` and `selection.mjs`, `verdict`'s `"unknown-attempt"` test, and T1's `readFileSync` of the real `publish.rs` were each read at the read basis. T4 (no verdict for a success or a refusal) stays under the list's "each changes or is checked".

**R-3 — Documentation. Does not block; must be fixed before the merge. Where: item 16, the size-0 bullet.**
- The bullet says "the store keeps the box from before: the summary is not withdrawn".
- The doc it cites (`PublishPanelProps.getViewBox` in `PublishPanel.tsx`) names two cases: after a resize to 0, the box from before; after a fit at size 0, "a box computed for 1 px". In the fit case the store does change, so the summary is withdrawn and taken again on a 1 px box.
- If the layout-lane lead (ADV-2026-12-07-15 item 1) finds that ordinary use reaches size 0, this becomes a claim of a limit that the code does not support. That is a Correctness finding.
- Not the human's wording (the architect's, on ADV-2026-12-07-15 item 1). It is kept to one sentence, as that item asks.
- Old: «  - At a width or height of 0 the map shows no area but the canvas reports nothing, so the store keeps the box from before: the summary is not withdrawn, and Current view sends that box, as it does today (the doc of `PublishPanelProps.getViewBox` in `frontends/shell/src/publish/PublishPanel.tsx`).»
- New: «  - At a width or height of 0 the map shows no area, and the store follows the canvas as the doc of `PublishPanelProps.getViewBox` in `frontends/shell/src/publish/PublishPanel.tsx` has it: after a resize to 0 the canvas reports nothing, so the store keeps the box from before, the summary is not withdrawn and Current view sends that box, as it does today; after a fit at size 0 the store holds a box computed for 1 px, which the summary follows as it follows any change of the store.»
- Clause check: both cases are byte-for-byte what that prop doc states. "The summary follows" is item 16's own listener-and-wait design.

**R-4 — Documentation. Does not block; must be fixed before the merge. Where: item 2 (§1, Strings) against item 39 and item 45's "The marks".**
- §1 as amended says every added or changed string "is a marked P6 placeholder (S-1 to S-25)".
- Items 39 and 45 make S-19, S-20, S-21 and S-25 unmarked, so the two contradict each other.
- Not the human's wording.
- Old: «marked P6 placeholder (S-1 to S-25)»
- New: «marked P6 placeholder (S-1 to S-25), but the Console registry's `effect` texts S-19, S-20, S-21 and S-25, which take the registry's unmarked form (§8 item 9),»
- Clause check: `surfaceRegistry.ts`'s class B rows carry no `[P6 placeholder]` prefix today.
- Side note: "The marks" names no mark for S-13 or S-17 (the CLI reader's words in `reader.rs`). §1's sentence still governs them, so they are marked.

**R-5 — Documentation. Does not block; must be fixed before the merge. Where: item 29, row E-CHANGED′.**
- Item 16 says the click sends "the inputs the shown summary was asked for". The row does not say which inputs `publishExportWithDestination` sends with the kept digest.
- The row only reaches the host's digest comparison if the hook sends the current inputs. If it sends the shown summary's inputs, the result depends on timing: before the new summary arrives, no summary is shown and the page refuses.
- Not the human's wording.
- Old: «then `publishExportWithDestination` is called with the kept digest)»
- New: «then `publishExportWithDestination` is called with the kept digest; the hook sends the page's current inputs with the digest it is given)»

**R-6 — Note, for the advisor (an addition that no ruling names).** Item 37 raises the test-lines-added ceiling to 850.
- ADV-2026-12-07-13 item 7 took the architect's estimate, which was then 800.
- ADV-2026-12-07-14 item 2 added P9 but named no number. The final draft states that 850 is its own choice. ADV-2026-12-07-15 came before that draft.
- It is declared before code, so it is not a class-8 edit. It needs the advisor's confirmation.
- I found no other addition that no ruling or gate finding names (point 1).

**R-7 — Note, does not block. Where: §7 Budget.** Two ceilings were not revisited although the amendment adds features.
- Product lines added stays at 250 to 450. The amendment adds the `ExportRunning` and `NameRefused` paths, the trailing wait, the key predicate, run reporting in `App.tsx` and R11's registration in the shared inner function.
- That inner function folds `prepare_with_progress`, `prepare_with_query` and `execute_with_progress` (roughly 456 lines of `publish.rs` today) and three commands (323 lines of `commands.rs` today). The rendering of `PublishDialog.tsx` (333 lines) moves into the panel, and moved lines count as added.
- Test lines removed (236 to 500) was not revisited either.
- I cannot count code that is not yet written, so this is not a finding. An overrun found later is class 8 and §7 is never edited to match, so the advisor may wish to restate these ceilings before code.

**Nits (do not block):**
- R7's mutation, `PathBuf::from(&default_name)`, resolves against the test process's working folder. A mutation run with a matching digest could write a bundle into the crate. The test should pass a digest that does not match.
- R1 does not name which directory it lists; it must be the host-made destination's parent.
- My form gate's two nits were not taken: E-FILTERED′'s mutation is still unnamed, and §9 still names no cargo command.

## Point 1. Each item against its Source

- Items 1, 15, 21, 22, 24, 26, 29, 32, 33, 34 and 44 are my items N, Q, L, I, G, J, H, M, O, S and R, as ADV-2026-12-07-11 item 3 takes them. The words match my proposed amendment.
- Items 2 to 5, 7, 9, 10, 12 to 14, 19, 23, 28, 30, 31, 40 and 42 match the architect's items 17, 1 to 16 and 3, as ADV-2026-12-07-11 items 2, 4, 8 and 9 and ADV-2026-12-07-13 items 3, 5 and 9 adjust them:
  - item 7 and item 9 together give "no cancel key" and "the page computes `prepareCancelKey`" (ADV-2026-12-07-13 item 9);
  - item 8 is ADV-2026-12-07-13 item 3.
- Item 6 is ADV-2026-12-07-13 items 1 and 5 with ADV-2026-12-07-14 items 4 and 6: the mark, the re-pointed test and its doc, `ROW_SCOPE`, and Y2.
- Items 11 and 35 are ADV-2026-12-07-11 item 5 with ADV-2026-12-07-13 items 2 and 10: no check before the approval, D-6, R12 and P8, "white space as the kernel's trim has it", and the lead.
- Item 16 is ADV-2026-12-07-11 item 12 with ADV-2026-12-07-14 item 1 (one trailing wait, in the panel, no new prop, `candidateArmSession.ts` not touched, no bound claimed) and ADV-2026-12-07-15 G3 item 1 (way (A)).
- Item 17 is my item P with ADV-2026-12-07-13 items 1 and 6. Item 18 is ADV-2026-12-07-14 item 2.
- Items 20 and 41 are ADV-2026-12-07-11 item 10 with ADV-2026-12-07-13 item 1.
- Item 25 is ADV-2026-12-07-13 item 2. Item 27 is ADV-2026-12-07-11 item 12 with ADV-2026-12-07-14 items 1 and 2.
- Item 36 is ADV-2026-12-07-11 item 6 (950 to 1,600). Item 38 is ADV-2026-12-07-14 item 3 (48). Item 39 is ADV-2026-12-07-14 item 4. Item 43 is ADV-2026-12-07-11 item 11 with ADV-2026-12-07-13 item 4.
- Item 45 is ADV-2026-12-07-11 items 5 and 7, ADV-2026-12-07-13 items 1, 5 and 6, and ADV-2026-12-07-14 items 4 and 5.
- Additions that no ruling names: item 37's 850 only (R-6).
- Item 18's Source says "verbatim from the revised report". I resolved that against the tracked `state/drafts/2026-12-07-g3-export-of-a-new-local-folder-amendment-1-revised-to-adv-2026-12-07-13-architect.md`: its quoted proposed item is the prefix of item 18's New line, and the line adds only the two ruled sentences.

## Point 2. My form gate's findings

- C1: met by items 10, 12, 42, 23 and 40 (the architect's words, as ADV-2026-12-07-11 item 2 takes them in place of my items A to D).
- C2: met by items 11, 35 and 45 (S-17, S-23). "ASCII" was corrected to Unicode White_Space by ADV-2026-12-07-13 item 10, which is true of `str::trim`.
- E1: met by item 36. E2: met by items 8 and 24. E3: met by item 29, with item 16 for when the page stages and refreshes; R-5 is a remaining wording point. E4: met by items 21, 22, 26 and 28.
- D1 to D7: met by items 1, 32, 33, 17 with 39 and 45, 15, 44 and 34.
- Suggestions: all four were taken (items 5, 7, 9 and 16). Nits: not taken.

## Point 3. Statements about today's code, and the test rows

True at the read basis:
- **Kernel reader and approval.** `reader.rs`: `fn render_pair`'s `"refused"` arm has `outcome.approval_route` in hand, and `plain_reason` takes `kind` alone (item 4). `approval.rs`: `check` compares `given.answer().trim()` with the untrimmed `prompt.confirmation_phrase` (items 11 and 35). Its module doc says "ASCII whitespace", which is the lead already named.
- **Kernel boundary and grant.** `boundary.rs`: `confirmation_phrase` is `file_name().to_string_lossy()`, untrimmed. `grant.rs`: `resolve_destination` joins the untouched final component, so R12's ` parcels` reaches the check intact; `DestinationScope::exact` and `covers` behave as item 10 says.
- **Kernel audit log.** `log.rs`: `AuditLog::path()`'s one product caller is `boundary::execute` (`log_is_inside(attempt.audit.path(), …)`); the only other caller is a kernel test (item 13). `display_path()` calls `normalize_destination`, which maps the profile roots to `<user-home>` (item 14).
- **Shell host, `commands.rs`.**
  - `binding_publish_prepare` runs its body under `spawn_blocking` (item 5).
  - The picker's `None` arm returns `PickerCancelled` (items 8 and 24).
  - `binding_publish_execute` registers through `run_exclusive`, and `None` gives `UnknownAttempt` (item 9).
  - `binding_publish_cancel` takes the key string (item 9).
- **Shell host, `publish.rs`.**
  - `run_exclusive` is absent-only and removes only its own key; `with_registered_cancel` replaces (item 9 and R11's mutation).
  - `prepare_cancel_key` exists (item 9).
  - `FILTER_SCOPE_SENTENCE` carries the `[P6 placeholder] ` prefix (item 6).
  - `row_scope_sentence`'s `ViewportBbox` arm holds the "was clicked" words, and the named test asserts them (item 6).
  - `row_scope` reaches only `PublishPromptData` inside `prepare_with_query`, not the `PublishRequest` (item 6).
  - All nine test names in item 30 exist.
- **Page, `PublishPanel.tsx`.**
  - `PublishPanelProps` has `getViewBox`, `subscribeViewBox`, `stageScope` and `checkStagedScope` (item 16).
  - `scopeChangedOutcome` and `SCOPE_CHANGE_WORDS` with `${what}` exist (S-22).
  - "Cancelling" is in `PublishControls` (item 44).
  - `reportPrepareRun` cancels by `prepareCancelKey` (item 9).
- **Page, streaming.** `debounce` is exported from `streaming/debounce.ts`, and `VIEWPORT_QUERY_MIN_INTERVAL_MS` (120) from `streaming/viewportStreamManager.ts`. The App test mocks of that module supply the constant (item 16).
- **Page, other files.** `feature/OpenDuringExportAsk.tsx`'s `lateCancelOutcome` reads `end.phase`; `App.tsx` has `handleExportRunning`; `App.table.test.tsx` ends a run with `"unknown-attempt"` (item 18). `e2e/export-view.mjs`'s `ROW_SCOPE` is anchored `^row scope:` (item 6). `client.ts` holds `publishPrepare`, `publishExecute` and `publishPrepareWithDestination` (item 15). The `surfaceRegistry.ts` cancel row's effect text names an attempt id (item 17).
- **Kernel doc comments.** `grant.rs` (the `prune_expired` doc) and `ceilings.rs` name `binding_publish_prepare` (item 31).
- **Documents.** KNOWN-LIMITATIONS: item 59 names the dialog, item 58 does not (item 32). ADR-020 has the seam bullet; `docs/README.md` has the "DOM approval" ADR-024 line (item 33).

Test rows (red-first and mutation):
- K3, R1, R6, R7, R11, R12, P5, P7, P8, E-APPROVED′ and E-CHANGED′ can each be built, and each mutation fails its row by name as worded. Two exceptions: R-5 (which inputs E-CHANGED′'s hook sends) and the R7 and R1 nits.
- P9 does not fail by name under its mutation: R-1.

## Point 4. The amendment as a whole

- No item contradicts another or a part of the form it leaves standing, except §1 against items 39 and 45 (R-4).
- H-d ("binding_publish_cancel" unchanged in the host) agrees with item 17: only the registry text changes.
- Posture points 2 and 4 agree with items 10, 11 and 12.
- Security reading:
  - How an export is approved: the picker accept, bound by the step-5 exact grant together with the step-6 final-component answer.
  - Against which summary: the host recomputes the summary from the inputs the call itself sends. The page sends the shown summary's inputs, and shows a summary only while its key equals the current key. So inside the product, "differs from what was shown" is held by the page; the host's digest check holds against a page that sends mismatched inputs, which is D-3 and the added ADR-024 sentence.
  - What the user is told: S-6, S-8, S-18, S-22 and S-23 for the refusals, each from the owner. The kernel's `ApprovalRefused` text is never shown for a `"shell-picker"` approval. S-17 in the CLI reader is true of all three refused cases.
- Budget:
  - Files touched: 48. Certain on my count are 38 files (7 in the kernel, 3 in the host, 18 in the page, 7 e2e files, the walkthrough, KNOWN-LIMITATIONS and ADR-024), plus R-2's 2, which makes 40.
  - Seven more files change only if a check finds a claim untrue: `publish_identity_tier.rs`, `skp_projection.rs`, `surfaceCompleteness.test.ts`, `README.md`, `SKP-V0.md`, `QUICKSTART.md` and `App.colour.test.tsx`. With all of them, 47.
  - §7 does not say whether the PR's record files count.
  - R-7 covers the lines ceilings.

## Point 5. Byte equality, by script (node, exact string comparison)

- S-17 (the amendment's New line) ends with the fence of ADV-2026-12-07-11 item 5.
- S-18 and S-21 to S-25 each end with the corresponding fence of ADV-2026-12-07-13 item 1.
- S-19 and S-20 each end with the fences of ADV-2026-12-07-14 item 5. The superseded ADV-2026-12-07-13 S-19 and S-20 fences appear nowhere in the amendment.
- The ADR-024 sentence in item 3 equals the second fence of ADV-2026-12-07-11 item 10.
- The anchor "An export that differs from what was shown is refused." stands exactly once in ADV-2026-12-06-41's ruling.
- All nine strings and the sentence are byte-equal.
- Also checked:
  - the form at 10ea1176 begins with the form at 4d456ab4 byte for byte;
  - the appended block equals the final draft's fenced block, but for its heading line;
  - all 45 Olds stand exactly once in the form as it was at 4d456ab4;
  - the form has no CR bytes.

## Point 6. What stops the code from starting

- R-1 and R-2. Each is a words-only item, and both can go into one short Amendment 2 before code.
- R-3 to R-5 are must-fix before the merge and do not hold the code. R-6 needs the advisor's confirmation.
- Nothing else stops the start. The merge, not the code, waits for the human's answer on ADV-2026-12-07-12 (item 43).

## Commands run (all read-only, in D:/wt/read-1207d; each exited 0)

1. `git rev-parse HEAD`; `git status --porcelain`; `wc -l` and `grep -n` of the form's headings; `ls` of `state/directives` and `state/consults/gates`.
2. `wc -l` of the four rulings and the two gates; `ls` of `state/drafts`.
3. `wc`, `grep` and `git log` on the final draft and the form.
4. `node`: the draft's fenced block against the form's appended block (3 differences: the heading, and the fence close and trailing line).
5. `git diff --stat 4d456ab4 10ea1176` on the form (545 insertions only); `node`: prefix equality and the count of the 45 Olds in the base (each 1).
6. `node`: the fences of ADV-11, ADV-13 and ADV-14 against S-17 to S-25 and the ADR-024 sentence.
7. `node`: S-17's New line, ADV-06-43's old S-17, and the anchor counts.
8. to 42. `grep`, `sed`, `awk`, `git grep` and `cat` reads of the code files listed below, and `node` counts of the candidate Olds for R-1 to R-5 (each 1).

## Files read (all under D:/wt/read-1207d)

- **Read whole:**
  - `governance/forms/frontends/G3-EXPORT-OF-A-NEW-LOCAL-FOLDER-PREREGISTRATION.md`
  - the four rulings ADV-2026-12-07-11, -13, -14 and -15 in `state/directives/`
  - both form gates in `state/consults/gates/`
  - `frontends/shell/e2e/exportElapsed.test.mjs`
- **The final draft:** the first 16 lines and the Source map, Grep counts, Step 8 lists and Files read sections, plus the whole block by script. The revised draft and the stopped draft: the first 8 lines, and the revised draft's proposed-item line.
- **Kernel:** `audit/reader.rs` (`plain_route`, `plain_reason`, `render_pair`); `approval.rs` (grep); `boundary.rs` (`confirmation_phrase`, grep); `audit/log.rs` (`display_path`, `path`); `audit/normalize.rs` (grep); `grant.rs` (`DestinationScope`, `resolve_destination`, grep); `publish/mod.rs` (`preflight_pinless_parts` and the 30 lines before it); `publish/ceilings.rs` (grep).
- **Host:** `commands.rs` (from line 380 to the start of its tests); `publish.rs` (the opening through `PublishScope`, `prepare_with_query`'s head, `prepare_cancel_key`, `RunningPublishes`, `run_exclusive`, `with_registered_cancel`, two named tests, and grep).
- **Page:** `PublishPanel.tsx` (the opening section and the props through `executeInStagedScope`); `App.tsx` (`handleExportRunning`, `confirmOpen`, `answerOpenAsk`); `feature/OpenDuringExportAsk.tsx` (`lateCancelOutcome`); `console/surfaceRegistry.ts` (the publish rows); grep only: `client.ts`, `e2e-test-surface.ts`, `App.selection.test.tsx`, `App.table.test.tsx`, `streaming/*`, `workspace/scope.ts`.
- **e2e and CI:** `e2e/exportElapsed.mjs` (the first 40 lines); grep of `e2e/publish.mjs`, `selection.mjs`, `export-view.mjs` and `README.md`; `package.json` (grep); `.github/workflows/product-ci-shell.yml` (the verify step).
- **Documents:** `KNOWN-LIMITATIONS.md` (items 5, 8, 42, 58, 59 and 66, by script); `docs/README.md` and ADR-020 (grep); `MANUAL-WALKTHROUGH.md` (grep).

REPORT PATH: state/consults/gates/2026-12-07-g3-export-of-a-new-local-folder-amendment-1-narrow-read-reviewer.md

No call was refused.
