# G3, the export of a new local folder: the architect's narrow read of Amendment 1 at main 10ea1176 (HOLDS WITH NOTES; N-1 to N-5 in words, none blocking the code)

*Filed by the custodian through a script from the final message of the architect (Opus), asked for the narrow read of Amendment 1 before the code; by the facts script its first call was at 2026-12-07T06:23:12.252Z and its last at 2026-12-07T06:31:52.145Z, on claude-opus-5-5 alone, its calls Grep 80, Read 44, Glob 10, SubagentHandback 1. Received before 2026-12-07T06:32:51Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (18361 bytes, sha256 640607902f31e3c97658f90920b39fa1b5bc222007b05c54af05b924b0b390e4). Nothing is changed. Gate-log row 1042. The two narrow reads give different words for three places (N-2 and R-2, N-3 and R-3, N-4 and R-4), and both name the 850 test lines (N-1, R-6): these go to the advisor, and nothing is appended to the form before the advisor rules (ADV-2026-11-27-10 item 2).*

---

G3 AMENDMENT 1 NARROW READ (ARCHITECT): HOLDS WITH NOTES (main @ 10ea1176afff3fdbdbe6b2dafcfa9cbb65cb98f9, read at D:/wt/read-1207d, detached)

GROUNDS (ADV-2026-11-18-02 item 2): security.

**Verdict under AUTONOMY §22:** Correctness: nothing open. Evidence: nothing open. Documentation: N-1 to N-5, each must be fixed before the merge. None blocks the code, and none is the human's wording. The only finding the advisor may want carried before code is N-2, because it touches the declared file list and the files ceiling.

## Findings

**N-1. Item 37 (§7, test lines added: 850). Not blocking. Documentation.**
- No ruling names the last 50 lines.
- ADV-2026-12-07-13 item 7 rules the architect's estimate. The revised draft (`state/drafts/2026-12-07-g3-export-of-a-new-local-folder-amendment-1-revised-to-adv-2026-12-07-13-architect.md`, its item 36) puts that estimate at 300 to 800, for R11, R12, P7 and P8.
- ADV-2026-12-07-14 item 2 takes P9 and its row but names no ceiling. Even so, the item's Source line credits it with the raise.
- The draft discloses the raise (the final draft, "Step 8 lists", item 37). It is a declaration made before code and before any outcome, so it is not class 8.
- The advisor either confirms 850 or sets 800. If 850 is confirmed, these words make the Source line true:
- Old: «    Source: ADV-2026-12-07-13 item 7; ADV-2026-12-07-14 item 2 (P9).»
- New: «    Source: ADV-2026-12-07-13 item 7 (the architect's estimate for R11, R12, P7 and P8, to 800); the further 50 lines for P9 are the architect's, as a consequence of ADV-2026-12-07-14 item 2, which takes the row and names no ceiling.»

**N-2. §4, "What holds the old behaviour", and §7's files ceiling. Not blocking for this read. Documentation. The advisor's call whether it rides before code.**
- Neither form gate saw this, and the amendment does not list these files.
- `frontends/shell/e2e/exportElapsed.mjs`, `readTtlMs` and `initTtl`: reads `PENDING_ATTEMPT_TTL` from the text of `publish.rs` and throws a "harness failure" when it cannot.
  - `publish.mjs` and `selection.mjs` both call `initTtl()`.
  - `verdict` reads the `unknown-attempt` outcome.
- `exportElapsed.test.mjs`, T1: reads the real `publish.rs`. It is run as `npm run test:export-elapsed`, which is a step of `npm run verify` (`frontends/shell/package.json`).
- H-f removes both `PENDING_ATTEMPT_TTL` and `ExecuteOutcome::UnknownAttempt`. So §5's prediction ("every e2e suite listed in §4 is green after re-pointing") cannot hold unless these files change.
- If they are touched without a declaration, a later gate faces a Round 25 scope question.
- These files bring my file count to about 44 to 47, against the ceiling of 48. Going over would be class 8; that is not a finding here.
- Old: «  - `frontends/shell/e2e/README.md`.»
- New: «  - `frontends/shell/e2e/README.md`; and `frontends/shell/e2e/exportElapsed.mjs` with its test `exportElapsed.test.mjs` (`npm run test:export-elapsed`, part of `npm run verify`): `initTtl`, which `publish.mjs` and `selection.mjs` call, and test T1 read `PENDING_ATTEMPT_TTL` from `publish.rs`'s text and stop when it is absent, and `verdict` reads the `unknown-attempt` outcome; H-f removes both, so each changes or goes, with `package.json`'s `test:export-elapsed` script if the test goes.»
- Each clause checked against the code:
  - `initTtl` is called in `publish.mjs` and in `selection.mjs`.
  - `readTtlMs` throws when the line is absent.
  - T1 is `readTtlMs(readFileSync(…publish.rs))`.
  - `verdict` returns null unless the status is `unknown-attempt`.
  - The `verify` script in `package.json` includes `test:export-elapsed`.

**N-3. Item 16, the size-0 bullet. Not blocking. Documentation.**
- The bullet is true for a resize to 0 only.
- The doc it cites (`PublishPanel.tsx`, `PublishPanelProps.getViewBox`) also says that after a fit at size 0 the box is "computed for 1 px". In that case the store does change, and the summary is withdrawn and taken again on that box.
- The export stays correct in both cases, because the box is part of the summary's key. The words still misstate half of the declared limit.
- The ordinary-use reach of a size-0 map is ADV-2026-12-07-15's open lead, so the sentence's source comment records it.
- Old: «  - At a width or height of 0 the map shows no area but the canvas reports nothing, so the store keeps the box from before: the summary is not withdrawn, and Current view sends that box, as it does today (the doc of `PublishPanelProps.getViewBox` in `frontends/shell/src/publish/PublishPanel.tsx`).»
- New: «  - At a width or height of 0 the map shows no area, and the view-box store does not say so: after a resize to 0 the canvas reports nothing and the store keeps the box from before, so the summary is not withdrawn; after a fit at size 0 the store takes a box computed for 1 px, and the summary follows it as any other change. Either way Current view sends the box the store holds, as it does today (the doc of `PublishPanelProps.getViewBox` in `frontends/shell/src/publish/PublishPanel.tsx`).»
- Each clause checked:
  - Resize to 0 keeps the box from before: the doc of `getViewBox`.
  - A fit at size 0 gives a 1 px box: the same doc.
  - "Follows it": item 16's own `subscribeViewBox` listener and its key rule.
  - "Sends the box the store holds": the same doc ("Current view sends it as it is").

**N-4. Item 2 against items 39 and 45 (a contradiction). Not blocking. Documentation.**
- Item 2 extends §1's sentence, "Every user-visible string added or changed here is a marked P6 placeholder", to S-25.
- Items 39 and 45 say that S-19, S-20, S-21 and S-25 take the registry's unmarked form.
- §8 item 9, as item 39 amends it, governs, so a worker reading both is not misled. The record still contradicts itself.
- Old: «Every user-visible string added or changed here is a marked P6 placeholder (S-1 to S-17) until the human's sitting.»
- New: «Every user-visible string added or changed here is a marked P6 placeholder (S-1 to S-25) until the human's sitting, but for S-19, S-20, S-21 and S-25, the Console registry's `effect` texts, which take the registry's unmarked form (§8 item 9) and are listed for the human's sight at the sitting.»
- The Old stands once. Item 2's Old fence holds only the shorter span.

**N-5. The amendment's opening paragraph. Not blocking. Documentation.**
- The "touches" list leaves out the Header, which item 1 touches.
- Old: «It touches §1, §2 (K-c, H-a, H-b, H-c, H-e, the page, Platform, the items table), §4, §5, §7, §8, §9 and the strings list, and invalidates nothing.»
- New: «It touches the Header (Made from), §1, §2 (K-c, H-a, H-b, H-c, H-e, the page, Platform, the items table), §4, §5, §7, §8, §9 and the strings list, and invalidates nothing.»

## 1. Each item against its Source

- **The architect's items, as ADV-2026-12-07-11 item 2 takes them:** 1→10, 2→12, 3→42, 4→40, 5→7, 6→9, 7→30, 9→28, 10→23, 11→5, 12→4, 13→13, 14→19, 15→31, 16→14.
- **The architect's item 8 is not taken.** R7 is the reviewer's item G (item 24), as ADV-11 item 3 rules.
- **The reviewer's items:** N→1, E→11 (as ADV-11 item 5 changes it), F→36, G→24, H→29, I→22, J→26, L→21, M→32, O→33, P→17 and 45 (as ADV-11 item 7 changes it), Q→15, R→44, S→34.
- **The reviewer's A, B, C, D and K are not taken**, as ADV-11 item 2 rules.
- **ADV-2026-12-07-11:**
  - item 4: item 9;
  - item 5: items 11, 35, 45 (S-17, S-23);
  - item 6: superseded at 48 by ADV-2026-12-07-14 item 3 (item 38);
  - item 8: item 42;
  - item 9: items 8, 24;
  - item 10: items 3, 20, 40, 41;
  - item 11: item 43;
  - item 12: items 16 and 27 (P7);
  - item 13: the leads are in items 33 and 35.
- **ADV-2026-12-07-13:**
  - items 1 to 11 are met by items 2, 6, 9, 11, 12, 17, 25, 27, 35, 37, 43 and 45;
  - item 11 is superseded by ADV-14 item 1 for the one wait.
  - I cannot read the point numbers of the custodian's message behind items 8 and 9 (item 12's "They", item 7's key). The items agree with the ruling's text.
- **ADV-2026-12-07-14:**
  - item 1: item 16;
  - item 2: items 18 and 27 (P9);
  - item 3: item 38;
  - item 4: items 6, 39, 45;
  - item 5: item 45;
  - item 6: item 6 (the test's name and doc). The module-doc lead is a custodian node, not form text.
- **ADV-2026-12-07-15, G3 item 1:** item 16's size-0 bullet (see N-3).
- **Additions no ruling names:** only item 37's +50 for P9 (N-1).
  - Item 16's "one predicate … P7 pins it" and its `stageScope` bullet serve ADV-11 item 12's row.
  - Item 6's `ROW_SCOPE` re-pointing follows from S-24.
  - Item 11's `NameRefused` follows from ADV-11 item 5's "own words".
  - None of these widens anything.
- **Item 18's "verbatim from the revised report":** the passage matches byte for byte its text in the tracked revised draft (`…-revised-to-adv-2026-12-07-13-architect.md`). I checked with one anchored, escaped Grep, which matched once in that draft and once in the final draft.

## 2. My form gate's findings

All are met:
- C-1: items 10, 12, 23, 40 (§8 item 15) and 42.
- C-2: items 7, 9 (R11, the one token, the key, the progress id), 16 (S-18) and 30.
- E-1: item 30.
- E-2: items 8 and 24.
- E-3: item 28.
- E-4: item 23.
- A-1: item 5.
- D-a: item 4. D-b: item 13. D-c: item 19. D-d: item 31. D-e: item 14.
- The points for the advisor: 1 → item 3, 2 → item 43, 3 → item 9, 4 → item 38.
- Check 1's undeclared dropped line: item 1.

## 3. News that state what the code does today: all true at the read basis

- **Item 4:** `kernel/src/permission/audit/reader.rs`, `render_pair`. Its `"refused"` arm holds `outcome: &Outcome`, whose field is `approval_route`. Today it maps only `error_kind` through `plain_reason`.
- **Item 5:** `frontends/shell/src-tauri/src/commands.rs`, `binding_publish_prepare`. Its body runs `prepare_with_progress` inside `tokio::task::spawn_blocking`.
- **Item 6:**
  - `publish.rs`, `PublishScope::row_scope_sentence`, the `ViewportBbox` arm: "when Export interactive map… was clicked".
  - The test `the_viewport_bbox_row_scope_sentence_is_the_humans_words_with_the_four_numbers` exists, and its doc says "the human's typed words".
  - `FILTER_SCOPE_SENTENCE` carries `[P6 placeholder] `.
  - `row_scope` reaches `PublishPromptData` only: `prepare_with_progress` and `prepare_with_query` build `PublishRequest` with no row-scope field.
  - `e2e/export-view.mjs`, `ROW_SCOPE`, is anchored `^row scope:`.
- **Item 8:** `binding_publish_prepare` holds `default_name`, `set_file_name`, `save_file`, and `PickerCancelled` on `None`.
  - R7's mutation names `default_name`, which today is a local of the command. In the inner function the same value is `publish::dataset_name_for(&dataset)`, so the mutation is still one anchored change. Not a finding.
- **Item 9:**
  - `publish.rs`: `run_exclusive` (`try_insert`; `None` registers and removes nothing), `with_registered_cancel` (its insert replaces), `prepare_cancel_key`, and `RunningPublishes`.
  - `binding_publish_execute` runs `execute_with_progress` with the `run_exclusive` token.
  - `PublishPanel.tsx`, `reportPrepareRun`, cancels by `publishCancel(prepareCancelKey(datasetHandle))`.
  - `client.ts`, `publishCancel`, invokes `binding_publish_cancel`.
- **Item 10:** `kernel/src/permission/grant.rs`, `DestinationScope::exact`, gives `Exact(resolve_destination(..))`.
- **Items 11 and 35:**
  - `approval.rs`, `check`, compares `given.answer().trim()` with the untrimmed `prompt.confirmation_phrase`.
  - Rust's `str::trim` is White_Space-based.
  - The module doc says "ASCII whitespace". That is the lead ADV-14 item 6 places.
- **Item 13:** the only product call of `AuditLog::path()` is `boundary.rs`, `execute` (`attempt.audit.path()`). The other hit is a kernel test.
- **Item 14:** `log.rs`, `display_path`, calls `normalize_destination`, which maps the user-profile roots to `<user-home>` and the like (`normalize.rs`).
- **Item 15:** `client.ts` exports `publishPrepare`, `publishExecute` and `publishPrepareWithDestination`.
- **Item 16:**
  - `PublishPanelProps` has `getViewBox`, `subscribeViewBox`, `stageScope` and `checkStagedScope`.
  - `streaming/debounce.ts`, `debounce`, exists.
  - `streaming/viewportStreamManager.ts`, `VIEWPORT_QUERY_MIN_INTERVAL_MS`, exists.
  - `residency/candidateArmSession.ts` exists.
  - The size-0 bullet is half true (N-3).
- **Item 17:** `surfaceRegistry.ts`, the `binding_publish_cancel` row's `effect`, says "for the given attempt id".
- **Item 18:**
  - `OpenDuringExportAsk.tsx`, `lateCancelOutcome`, returns null unless `end.phase === "execute"`.
  - `App.tsx` has `handleExportRunning`.
  - `App.table.test.tsx` ends a run with `{ status: "unknown-attempt" }`.
  - `ExportRunEnd` is a `prepare`/`execute` union in `PublishPanel.tsx`.
- **Item 21:** `kernel/src/publish/error.rs`, `DestinationExists { path: String }`.
- **Item 22:** `grant.rs` has `GrantSet`.
- **Item 29:** `workspace/scope.ts`, `ScopeChange`, has no `style`.
- **Item 30:** all nine named tests exist in `publish.rs`, `mod tests`.
- **Item 31:** `grant.rs` (the pruning doc) and `kernel/src/publish/ceilings.rs` (a doc comment) name `binding_publish_prepare`.
- **Item 44:** `PublishPanel.tsx`, `PublishControls`, renders `"Cancelling"`.
- **Item 45, the locators:**
  - `scopeChangedOutcome` and `SCOPE_CHANGE_WORDS` in `PublishPanel.tsx`, with today's words "…after it was prepared. … Prepare it again." carrying the mark.
  - The S-24 locator is as item 6.
- **Items 19, 32 and 33:** the form gates verified these at a1d6124e. Not re-read.

## 4. The amendment against the form

- The one contradiction is N-4.
- **Read together, items 8 and 9 put the `run_exclusive` registration inside the shared inner function**, since "the command … only passes it on". So the debug seam's run is registered and cancellable, unlike today's seam, which has a throwaway token (`binding_publish_prepare_e2e_destination`'s doc). This is consistent with the e2e cancel steps that today reach the real execute. No finding. The worker should keep the registration inside the shared function.
- **Item 10 replaces part of step 5's line.** "Only the host mints it (F-5)." stays.
- **No contradictions** with §0 disclosure 2, §3 CHANGED′ (still two audit lines), §5 falsification, §8 items 4 and 13, §9 posture points 4 and 5 (D-6 adds no field value; the same fault stands today on the typed path, so the posture is unchanged there), or C2's exact key set (item 7).

## 5. S-17 to S-25 and the ADR-024 sentence: byte-equal

- **The method:** the Grep tool. Each fence line was written as one regex, with every metacharacter escaped and no wildcard, and with `…`, `—` and the straight `'` written literally.
  - On the ruling it was anchored `^…$`.
  - On the form it was anchored `\): …$` (the string after its locator), or `^…$` for the ADR-024 sentence.
  - The same character sequence matching on both sides proves equality over the span. No hash was computed: I had no shell.
- **S-17:** ADV-11 item 5's fence. 1 match in the ruling and 1 in the form, on the New line only. The Old's different words do not match.
- **ADR-024 sentence:** ADV-11 item 10's fence. 1 match in the ruling and 1 in the form.
  - Its insertion point, "An export that differs from what was shown is refused.", stands once in ADV-2026-12-06-41's fence.
- **S-18 and S-21 to S-25:** ADV-13 item 1's fences, 6 of 6. Each matched once in the ruling (its fence lines) and once in the form (item 45).
- **S-19 and S-20:** ADV-14 item 5's fences, 2 of 2 in the ruling and 2 of 2 in the form.

## 6. What could stop the code from starting

Nothing in the form stops it.
- ADV-11 item 1 and ADV-14 item 7 order: the amendment, both narrow reads, then the code.
- The merge, not the code, waits for the human's answer to ADV-2026-12-07-12 (item 43).
- The custodian names the branch to build on (Header).
- N-2 should be declared before the code touches `exportElapsed.mjs`. It does not stop the code from starting.

## Files read (all under D:/wt/read-1207d)

- **Whole:**
  - `governance/forms/frontends/G3-EXPORT-OF-A-NEW-LOCAL-FOLDER-PREREGISTRATION.md`
  - `state/directives/2026-12-07-advisor-ruling-adv-2026-12-07-11-…`, `-13-…`, `-14-…` and `-15-…`
  - `state/consults/gates/2026-12-07-g3-export-of-a-new-local-folder-form-gate-architect.md` and `…-form-gate-reviewer.md`
  - `frontends/shell/e2e/exportElapsed.mjs`, `frontends/shell/e2e/exportElapsed.test.mjs`
- **In part:**
  - `state/drafts/2026-12-07-g3-export-of-a-new-local-folder-amendment-1-final-architect.md`: the head, item 45, the Source map, the Grep counts, the Step 8 lists, and a grep
  - `state/drafts/…-revised-to-adv-2026-12-07-13-architect.md`, the ADV-2026-12-06-41 directive and the other `state/drafts` G3 files: grep only
  - `kernel/src/permission/audit/reader.rs`: `plain_route`, `plain_reason`, `render_pair`
  - `frontends/shell/src-tauri/src/commands.rs`: `binding_publish_prepare` to the head of `binding_publish_prepare_e2e_destination`
  - `frontends/shell/src-tauri/src/publish.rs`: `PENDING_ATTEMPT_TTL` to `row_scope_sentence`, `prepare_with_progress`, `prepare_with_query`, `prepare_cancel_key` to `with_registered_cancel`, the viewport row-scope test, and a grep of test names
  - `kernel/src/permission/audit/normalize.rs`: the module doc to `normalize_with`
  - `frontends/shell/src/publish/PublishPanel.tsx`: `PublishPanelProps`, and grep
  - `frontends/shell/src/feature/OpenDuringExportAsk.tsx`: the head to `lateCancelOutcome`
- **Grep or glob only:**
  - kernel: `approval.rs`, `audit/log.rs`, `grant.rs`, `kernel/src/publish/error.rs`, `kernel/src/publish/mod.rs`, `ceilings.rs`
  - page: `client.ts`, `surfaceRegistry.ts`, `workspace/scope.ts`, `streaming/debounce.ts`, `streaming/viewportStreamManager.ts`, `residency/candidateArmSession.ts`
  - App files: `App.tsx`, `App.table.test.tsx`, `App.selection.test.tsx`, `App.colour.test.tsx`
  - e2e: `export-view.mjs`, `publish.mjs`, `selection.mjs`, `frontends/shell/package.json`, `frontends/shell/e2e/README.md`
  - a repository grep for `exportElapsed`, whose `governance/forms` hits I read as listed lines only

REPORT PATH: state/consults/gates/2026-12-07-g3-export-of-a-new-local-folder-amendment-1-narrow-read-architect.md

No call was refused.
