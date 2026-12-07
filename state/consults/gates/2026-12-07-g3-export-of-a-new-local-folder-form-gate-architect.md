# G3, the export of a new local folder: the architect's form gate, attempt 1 (FAIL: C-1 and C-2, E-1 to E-4, words before code)

*Filed by the custodian through a script from the final message of the architect (Opus), asked for the form committed at 2ead2703 under ADV-2026-12-07-06 items 6 to 10 (`state/directives/2026-12-07-advisor-ruling-adv-2026-12-07-06-amendment-79-of-the-recovery-offer-g3s-four-questions-and-the-marks-on-block-vi.md`). Gate-log row 1038, FAIL. Its proposed amendment goes to the advisor with the reviewer's form gate before anything is appended to the form (ADV-2026-11-27-10 item 2); by the facts script its first call was at 2026-12-07T03:53:29.699Z and its last at 2026-12-07T04:06:17.954Z, on claude-opus-5-5 alone, its calls Read 66, Glob 16, Grep 64, SubagentHandback 1. Received before 2026-12-07T04:10:40Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (26280 bytes, sha256 bf8539eb2677345dc6bc56ba087c55599bae889cd015c8471926191933720890). Nothing is changed.*

---

VERDICT: FAIL — main @ a1d6124ed424b81d298ed6bef244def1d94c0c20 (read at D:/wt/read-1207a); the form committed at 2ead2703a5f44ad3fda07be3f0766e79260b6ab0. Two Correctness findings (C-1: an overstated proof claim; C-2: an undeclared cancel and concurrency seam) and four Evidence findings (E-1 to E-4). Every fix is to the form's words, before any code, as one §10 amendment for the advisor.

GROUNDS (ADV-2026-11-18-02 item 2): security.

## Check 1. The commit

- The form equals the revised draft's form text (the draft from its form heading on) with Edits 3 to 19 applied as the edits draft writes them.
- Edit 8 is cut to its reference: §1, the ADR-024 bullet, ends "with the one replacement ADV-2026-12-06-43 item 3 rules. Nothing else of the fence changes." (verbatim, the form).
- Edits 1 and 2 fall with the filing note and the opening lines, as ADV-2026-12-07-06 item 7 rules.
- The read basis is filled (a9660b48…). The Made-from bullet is added under the Header's Authority.
- One other difference: the draft's last line, its hand-back refusals line, is not carried. It is not form text, so this is not a defect, but the Made-from bullet does not name it.
- "Changes from the filed draft" stays, with its stale K-c pointer to open point 1, which ADV-2026-12-07-06 item 9 agreed.
- Method: comparison by reading, not by script.

## Check 2. The class

- The full form and both gates are correct.
- The Header's reading holds against ADV-2026-11-16-06 item 2 and AUTONOMY §21a to §21c. Each of these triggers applies on its own:
  - an ADR note (ADR-024);
  - security and permissions (item 2(a));
  - a cross-module seam (K-a to H-a and H-b);
  - size, well over §21c's limits.
- Note: the Grounds name ADV-2026-11-18-02 item 2 but not ADV-2026-11-16-06 item 2(a). No change is needed.

## Check 3. Clause by clause

The human's terms, ADV-2026-12-06-11 items 1 to 11:

| Item | Status | Where |
|---|---|---|
| 1 | met, within gap D-3 | H-b; the page; R4 to R7, R10, P1, P4 |
| 2 | met | S-1, S-3, P2 |
| 3 | met | H-b step 2, R3, P3, E-TAKEN′ |
| 4 | met | K-b, K-c, K1, K2, K5, R5 |
| 5 | met | H-e, R8, P6; the words are D-b and D-e |
| 6 | met | H-a, H-b, C1, C2 |
| 7 | met | H-f, the page removals, `EXPORT_GRANT_LIFETIME` 60 s, R9, P5 |
| 8 | met | the kernel is unchanged; `default.json` is unchanged |
| 9 | met | the walkthrough rows, G12, not in v0.2 |
| 10 | met | the ADR-024 note, copied by script, §8 item 14 |
| 11 | met | §9 |

- Item 1's fourth condition ("differs from what was shown") is met only up to what the host can prove; the form declares this as D-3. Whether the ADR-024 note should carry D-3's limit goes to the advisor (point 1 below).
- ADV-2026-12-06-41 items 1 to 16: all met. Item 9's `AuditLog::path()` words need D-b. Item 14's branch rule is in the Header.
- ADV-2026-12-06-43 items 1 to 4: all met.
  - S-17 is the fence of item 1.
  - D-5 is item 2.
  - The §1 ADR-024 bullet carries item 3's replacement.
  - S-8 and S-11 carry item 4.
  - The verbatim spans in S-3 and S-4 match `PublishDialog.tsx`, the header div and the three `dt` labels. S-11's kept text matches `compose_outcome_summary`.
  - S-5, S-14 and S-16 are gone.

## Check 4. §9's architect items

The ADR-024 note, clause by clause, against the code and the eleven items (paraphrase of the fence in ADV-2026-12-06-41 item 1, with ADV-2026-12-06-43 item 3's replacement):

- (i) The approval is the picker accept: true by H-b step 1.
- (ii) The destination and the approval rest on the one picker answer: true. Step 1's answer feeds step 2's `resolve_destination`, the grant and the phrase.
- (iii) "the boundary's check shows that the destination executed is the destination picked" (verbatim, ADV-2026-12-06-43 item 3's fence and the context of ADV-2026-12-06-41 item 1):
  - This is true only if the grant is scoped to the picked destination.
  - `approval::check` compares only the trimmed final component. `approval.rs`'s module doc says a basename does not tell two folders of the same name apart, and that this is the grant's job (paraphrase).
  - `boundary::execute`'s grant check (`grant.rs`, `DestinationScope::covers`; `Exact(p)` means p equals the resolved destination) is what closes it.
  - H-b step 5 does not declare the scope. The note's clause stands once C-1's words land. The note itself needs no change, and it is red-line text, so I propose none.
- (iv) It no longer shows that a person typed the name: true. There is no typed value.
- (v) The debug seam stands in for both the picker and the click: true by H-c.

The eight posture points:

- Points 1 and 3 to 8 are true against the design and the code.
  - Point 4 rests on disclosure 2, which I confirmed in `boundary.rs`: `fn execute` sets `approval_route` before `respond`; then `fn error_kind` and `fn outcome_of`.
  - Point 8: 60 s at most `MAX_GRANT_LIFETIME`.
- Point 2 overstates. It credits "the approval's check" alone. See C-1.

docs/09's sentence on export and publish as distinct capabilities:

- The code has one capability for this act, `OperationKind::Publish`, and the grant model is unchanged.
- The app's word "export" adds no capability and removes none. So the change does not make the capability-model half of the sentence untrue.
- Whether the operator word "export" for what the code and docs/09 call publish conflicts with the sentence's vocabulary, I cannot say.
- Both halves go to the human, as §9 posture (a) requires.
- For the human's reading: the kernel's own `PermissionError::NoGrant` text cites that sentence (`kernel/src/permission/error.rs`, `fmt` for `NoGrant`).

docs/01:

- The never-block-the-canvas principle: the picker has its own Cancel, and step 4's pin is cancellable.
- Step 6's write has no declared cancel (C-2).
- H-a does not say it runs off the UI thread (A-1).
- Principle on classed undo (ADR-006): class 3 is kept, irreversible, and approval-gated.

docs/02 and docs/10:

- Both name in-process native bindings as one of the API's bindings under one permission model (docs/02, the module tree; docs/10, its opening).
- The commands are binding-local. Every write still goes through the kernel boundary.
- No SKP or MCP surface, no bulk data on a control path, and no data-plane change.

Seams:

- K-a to H-a and H-b: the real shape was read. `preflight_pinless` returns `Result<(), PublishError>` today. `preflight_pinless_parts` never reads `req.destination`. It has 15 callers in 5 files (grep): the shell's `publish.rs`, the kernel's `mod.rs`, and three kernel test files. All of these are named in K-a.
- K-b to the reader: `plain_route` has a catch-all arm. K-c's second arm must sit where the route is in hand (D-a).
- H-b to the page's Cancel: not declared (C-2).
- End-to-end proof: E-APPROVED′ and E-CHANGED′ through the real export path behind the seam.
- Product callers: `PinlessFacts` has two product callers. `AuditLog::path()` already has one (D-b). No `pub` item is left without a product caller.

Operator-visible rule:

- S-6 and S-8 are composed by the owner (the host and the page).
- H-b suppresses the kernel's `ApprovalRefused` display text, which speaks of a typed confirmation.
- S-17 is the kernel reader's statement of its own refusal.
- Passes.

## Check 5. §2 against the code

- K-a is true as stated (`kernel/src/publish/mod.rs`: `preflight_pinless`, the private `PreflightPinless`, `preflight_pinless_parts`).
- K-b is true (`record.rs`, `enum ApprovalRoute`, `as_str`, ShellDialog's expiry doc).
- K-c does not name where the route-aware arm lives. `plain_reason` takes only `error_kind` (D-a).
- H-a and H-b steps 1 to 3 are true against `commands.rs` `binding_publish_prepare` (`set_file_name`, then `save_file`) and `grant.rs` `resolve_destination`.
- Step 4 names `with_registered_cancel`. Its insert replaces, and its doc limits it to the prepare phase (C-2).
- Step 6's disclosure-2 facts are true.
- H-e: `AuditLog::path()` already has a product caller, `boundary::execute` (D-b).
- H-f is an accurate list of today's symbols.
- A consequence the code would not have: "What the check now proves" and posture point 2 (C-1).
- §0 disclosure 3 is true by the code read: `"csp": null`, and the picker opens first in `binding_publish_prepare`.

## Check 6. §4 to §8

- Mutations:
  - Each new row's mutation fails its test by name, except R6 (E-4) and E-APPROVED′ (E-3).
  - R7's mutation is not reachable from a unit test as declared (E-2).
- Removed tests: the bullet would sweep away kept properties (E-1).
- Predictions and invalidators are complete, except for C-2's seam. A second export of one dataset and a cancel during the write have no declared outcome.
- §7 ceilings: with §4's list and D-d's two kernel doc files, the files touched come to about 38 to 42 against the ceiling of 40. That is tight. Going over is class 8 and is never edited to match (Round 25). No finding.
- §8: every item can be enforced by a gate reading the diff. Item 12 is read at the release branch. I propose item 15 for C-1.

## Check 7. Posture

Posture (a) docs/09: changes nothing in its text. The export/publish sentence goes to the human with my answer above: not untrue as a capability model, and cannot say as vocabulary.
Posture (b) ADR-019/ADR-020: changes nothing. No ticket, no listener, no origin or CSP change, and page script still cannot accept the picker.
Posture (c) what the page may call, the commands, capabilities/: changes. Two commands are removed (`_prepare`, `_execute`) and two added (`_summary`, `_export`), and the debug seam is renamed and widened. `capabilities/default.json` is unchanged.

## Findings

Correctness and Evidence block. Each must be fixed before code, and each is words only.

**C-1. Correctness: a guarantee claimed beyond the code**
- The claim: H-b "*What the check now proves*" and §9 posture point 2 credit the approval's check with proving that the destination executed is the one picked.
- The evidence:
  - `kernel/src/permission/approval.rs`: the module doc and `check` compare the basename only.
  - `kernel/src/permission/grant.rs`: `DestinationScope::covers`, and the `Exact` and `DirectChildOf` variants.
  - Today's `prepare_with_query` mints `DestinationScope::exact(&destination)`.
  - H-b step 5 declares no scope.
- The property holds only from the grant's scope together with the basename.
- The ADR-024 note's clause (iii) is true once step 5 is bound. Neither form sentence is the human's wording.

**C-2. Correctness: the cancel and concurrency seam is not declared**
- H-b takes "the cancel key" from the page. It names `with_registered_cancel` for step 4 only.
- The form does not say:
  - what key step 6's write runs under, or whether it can be cancelled;
  - what id the progress events carry;
  - what a second export of the same dataset gets while one runs.
- Today the execute registers through `run_exclusive`, so a collision runs nothing and leaves the running token. `with_registered_cancel`'s insert replaces. A replaced token is unreachable by `binding_publish_cancel` and by the exit drain (`RunningPublishes`). Its owner's `remove` then drops the second run's token.
- H-f removes `ExecuteOutcome::UnknownAttempt`, which is today's answer.
- Evidence: `publish.rs` (`run_exclusive`, `with_registered_cancel`, `prepare_cancel_key`, the `RunningPublishes` doc); `commands.rs` (`binding_publish_execute`, `binding_publish_prepare`); `PublishPanel.tsx` (`reportPrepareRun`, `executeInStagedScope`); `client.ts` (`prepareCancelKey`).

**E-1. Evidence: the removal bullet would delete tests of properties the piece keeps**
- "the `publish.rs` tests of … `execute(typed_phrase)`" covers every test that calls `execute` or `execute_with_progress`.
- Those tests guard properties the piece keeps: I2, the grant ceiling, consumption, the exit drain, redaction, typed refusal codes, progress phases and the running-key collision.

**E-2. Evidence: R7's mutation cannot be reached**
- The picker-cancel arm lives in the `#[tauri::command]` today. A unit test cannot reach it without a live app; the doc of `publish.rs` `with_registered_cancel`, M4, says the same of that command.

**E-3. Evidence: E-APPROVED′'s mutation names a removed type**
- Its mutation names `ShellApproval`, which H-f removes, so it cannot be built.

**E-4. Evidence: R6 does not catch the echo mutation**
- With a destination of the same final component, the echo mutation `Approval::new(prompt.confirmation_phrase.clone())` and the true answer give the same string.
- R6 passes under the mutation unless the boundary's destination has a different final component, with its own grant.

**A-1. Architecture: must-fix before code, words only, not blocking**
- H-a does not say it runs off the UI thread. Under docs/01's never-block-the-canvas principle, it must run as `binding_publish_prepare`'s body does today, on `spawn_blocking`.

Documentation findings (must-fix before the merge; words only):

- D-a. K-c does not name where the route-aware reason lives. `fn plain_reason` takes `error_kind` alone (`reader.rs`).
- D-b. H-e says `AuditLog::path()` "gains a product caller". It already has one: `boundary::execute` calls `attempt.audit.path()`.
- D-c. The Platform section does not meet R3 of `state/directives/PORTABILITY-2026-09-30.md` (the owning boundary, the grade per platform, the tests per platform, where a deferral is recorded). It also points the macOS and Linux picker gap at D-1, when that gap is D-4. Per `KNOWN-LIMITATIONS.md` item 1, the shell is not built off Windows.
- D-d. §4's "What holds the old behaviour" omits two doc comments that name `binding_publish_prepare`: `kernel/src/permission/grant.rs` (the pruning doc) and `kernel/src/publish/ceilings.rs`.
- D-e. H-e's reason for not using `display_path()` is incomplete. `normalize_destination` also replaces the home folder with a token.

## The §10 amendment proposed (for the advisor before any commit, ADV-2026-11-27-10 item 2)

Each Old is byte-copied from the form at 2ead2703 and stands once in it. None of the sentences is the human's wording. The ADR-024 note and the strings S-1 to S-17 are untouched.

```
### Amendment 1 (after the architect's form gate, before any code; no outcome seen)

Made on the architect's form gate of 2026-12-07 (findings C-1, C-2, E-1 to E-4, A-1, D-a to D-e). Class: the advisor's to name. Each Old below stands once in the form as committed at 2ead2703; the New governs from this amendment.

1. (C-1) Old: `5. Mint the grant on the host side, with `EXPORT_GRANT_LIFETIME` (§7).`
   New: `5. Mint the grant on the host side, scoped `DestinationScope::exact` to the destination step 2 resolved and to nothing else, with `EXPORT_GRANT_LIFETIME` (§7).`
2. (C-1) Old: `- *What the check now proves:* the destination executed is the one picked, and the export matches the digest that the page returned.`
   New: `- *What the checks now prove:* the grant, scoped exactly to the destination resolved from the picker's answer (step 5), and the approval's answer, that destination's final component (step 6), together show that the destination executed is the one picked; the approval's answer is given only when the export matches the digest that the page returned.`
3. (C-1) Old: `2. The approval's check proves that the destination executed is the destination picked.`
   New: `2. The boundary's checks show that the destination executed is the destination picked: the grant is scoped exactly to the picked destination, and the approval's answer is that destination's final component.`
4. (C-1) Old: `14. The ADR-024 note differing from the fence of ADV-2026-12-06-41 item 1 with the one replacement of ADV-2026-12-06-43 item 3, or any change above its heading.`
   New: the same line, followed by: `15. An export grant minted with any scope other than `DestinationScope::exact` of the destination step 2 resolved.`
5. (C-2) Old: `- *Inputs:* `dataset_handle`, `style_doc`, `scope`, `filter_active`, `summary_digest` and the cancel key. It takes no destination and no typed value.`
   New: `- *Inputs:* `dataset_handle`, `style_doc`, `scope`, `filter_active` and `summary_digest`. It takes no destination, no typed value and no cancel key (step 4).`
6. (C-2) Old: `4. Pin with progress and cancel (`ensure_pinned_with_progress`, `with_registered_cancel`), then `preflight`.`
   New: `4. Pin with progress (`ensure_pinned_with_progress`), then `preflight`. Steps 2 to 6 run under one `CancelToken`, registered in `RunningPublishes` by `run_exclusive` under the host-made key `prepare_cancel_key(dataset_handle)`, which the page computes for its Cancel as it does today. Every progress event of steps 4 and 6 carries that key. Step 6 runs with that token, as `execute_with_progress` runs with its token today. A second export of the same dataset while one runs gets the new outcome `ExportRunning` (name proposed; its page words a new marked placeholder S-18, for the advisor): it runs nothing and leaves the running token registered. New test R11, `publish.rs` tests · `a_second_export_of_a_running_dataset_runs_nothing_and_leaves_the_running_token`; red-first: does not compile; mutation: register with `with_registered_cancel`.`
7. (E-1) Old: `- the `publish.rs` tests of `PendingAttempts`, the TTL and `execute(typed_phrase)`.`
   New: `- the `publish.rs` tests whose property goes with the piece: `PendingAttempts`'s single use and prune, `PENDING_ATTEMPT_TTL`, a phrase that does not match, and `ExecuteOutcome::UnknownAttempt`, each named in the PR body. Every other `publish.rs` test that calls `prepare`, `prepare_with_progress`, `execute` or `execute_with_progress` is re-pointed to the shared inner function and keeps its assertion, among them `seventy_sequential_prepare_execute_cycles_never_hit_the_grant_ceiling`, `a_concurrent_prepare_is_not_held_behind_a_running_publishs_grant_lock`, `a_grant_added_while_a_publish_runs_survives_that_publishs_consumption`, `execute_with_progress_emits_every_phase_reached_stamped_with_the_right_attempt_id` (stamped with step 4's key), `an_execute_time_publish_refusal_carries_its_typed_code_and_a_permission_refusal_does_not`, `a_publish_whose_styled_column_holds_a_path_is_refused_by_the_redaction_scan_and_nothing_reaches_the_destination` and `exit_requested_cancels_a_running_publish_and_its_staging_directory_is_removed`. `a_successful_publish_is_audited_with_the_shell_dialog_route_and_a_fresh_log_per_attempt` becomes R5. `a_second_execute_under_a_running_attempt_id_is_unknown_and_leaves_the_running_token_registered` becomes R11.`
8. (E-2) Old: ``a_dismissed_picker_after_a_success_exports_nothing` | does not compile |`
   New: ``a_dismissed_picker_after_a_success_exports_nothing` (the shared inner function takes the picker's answer as `Option<PathBuf>`, and the `#[tauri::command]` only passes `save_file`'s result to it; after a success, a `None` answer gives `PickerCancelled`, and the grant count, the audit line count and the directory listing are unchanged) | does not compile |`
9. (E-3) Old: `the seam builds the old `ShellApproval``
   New: ``ShellPickerApproval::route` returns `ApprovalRoute::ShellDialog``
10. (E-4) Old: `(the boundary is given a destination other than the picked one, and refuses with `ApprovalRefused`)`
    New: `(the picked destination's final component is `parcels`; the boundary is given a destination in another folder whose final component is `other`, with a grant minted `DestinationScope::exact` for it, and refuses with `ApprovalRefused`)`
11. (A-1) Old: `- *Inputs:* `dataset_handle`, `style_doc`, `scope` and `filter_active`.`
    New: the same line, followed by: `- *Thread:* it runs on `spawn_blocking`, off the UI thread, as `binding_publish_prepare`'s body does today.`
12. (D-a) Old: `A second reader arm gives a refused approval on a `"shell-picker"` record`
    New: `A second reader arm, in `fn render_pair`'s `"refused"` arm, where the outcome record and its `approval_route` are in hand, gives a refused approval on a `"shell-picker"` record`
13. (D-b) Old: `That accessor gains a product caller, the export command's success Details,`
    New: `That accessor, whose one product caller today is `boundary::execute`, gains a second, the export command's success Details,`
14. (D-c) Old: `macOS and Linux get no claim; their picker and replace-prompt behaviour is gap D-1.`
    New: `Owning boundary: native integration and packaging, `frontends/shell/src-tauri` (the picker) and `frontends/shell/src` (the page). Grades: Windows 10 22H2 with WebView2 supported, by §4's tests and the operator's row G12; macOS and Linux unavailable, because the shell is not built there (`KNOWN-LIMITATIONS.md` item 1), so no test runs and no claim is made there. Their picker is gap D-4; the replace prompt, on any platform, is gap D-1. The deferral is recorded in D-4 and in KNOWN-LIMITATIONS item 1, which this piece does not change.`
15. (D-d) Old: `  - `frontends/shell/src/console/recorder.ts` (a doc comment naming `binding_publish_execute`);`
    New: the same line, followed by: `  - `kernel/src/permission/grant.rs` (the pruning doc names `binding_publish_prepare`) and `kernel/src/publish/ceilings.rs` (a doc comment names `binding_publish_prepare`);`
16. (D-e) Old: `` `AuditLog::display_path()` is not used, because it normalizes to forward slashes.``
    New: `` `AuditLog::display_path()` is not used, because it normalizes to forward slashes and replaces the home folder with a token (`normalize_destination`).``
17. §1's strings range "S-1 to S-17" reads "S-1 to S-18" for item 6's S-18 alone.
```

Each clause checked against the code:

- Edits 1 to 4: `grant.rs` `DestinationScope::exact`, which calls `resolve_destination`; `covers`, where `Exact(p)` means p equals the resolved destination; `approval.rs` `check`.
- Edits 5 and 6: `publish.rs` `run_exclusive` (absent-only insert; it removes only its own key), `prepare_cancel_key`, the `RunningPublishes` doc; `PublishPanel.tsx` `reportPrepareRun`, which cancels by `prepareCancelKey(datasetHandle)`.
- Edit 7: test names as read in `publish.rs`.
- Edit 8: `commands.rs` `binding_publish_prepare`'s picker arm.
- Edit 10: `approval::check`, the trimmed basename compare.
- Edit 13: `boundary.rs` `execute`, `attempt.audit.path()`.
- Edit 14: `KNOWN-LIMITATIONS.md` item 1.
- Edit 15: grep for `binding_publish` in both files.
- Edit 16: `audit/normalize.rs` `normalize_destination`.

Nothing here needs timing, a dev-only switch or an instrumented build.

## Points for the advisor

1. Whether the ADR-024 note, which is red-line text in the advisor's words, should carry gap D-3's limit (the host cannot prove what the page rendered). I do not choose between the readings.
2. docs/09's sentence on export and publish, for the human, with check 4's answer.
3. C-2's answer to a second concurrent export:
   - The words above choose run-exclusive with a refusal and a new placeholder, S-18.
   - Any other answer is the advisor's to rule, and it must keep the exit drain's reach to every running token.
4. §7's files ceiling of 40 is tight (about 38 to 42). Going over is class 8.

## Files read (all under D:/wt/read-1207a)

- Whole:
  - `governance/forms/frontends/G3-EXPORT-OF-A-NEW-LOCAL-FOLDER-PREREGISTRATION.md`
  - `state/drafts/2026-12-06-g3-the-export-of-a-new-local-folder-full-form-architect-draft-revised-to-adv-2026-12-06-41.md`
  - `state/drafts/2026-12-07-g3-the-export-of-a-new-local-folder-form-edits-to-adv-2026-12-06-43-architect.md`
  - `state/consults/2026-12-06-advisor-draft-adv-2026-12-06-11-for-the-humans-approval-on-g3-the-export-of-a-new-local-folder-not-the-humans-words.md`
  - `state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-41-g3-the-fourteen-open-points-of-the-export-flows-form-draft-and-adr-024s-appended-note.md`
  - `state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-43-g3s-three-open-points-and-three-strings-ruled-the-shell-halfs-invalidator-4-confirmed-and-pr-370s-comment-line-taken.md`
  - `state/directives/2026-12-07-advisor-ruling-adv-2026-12-07-06-amendment-79-of-the-recovery-offer-g3s-four-questions-and-the-marks-on-block-vi.md`
  - `state/directives/2026-11-16-advisor-ruling-adv-2026-11-16-06-…` (item 2)
  - `state/directives/2026-12-06-the-humans-message-adv-2026-12-06-32-14-and-11-approved-the-toolchain-stays-the-results-of-labs-10-and-11-as-leads-for-the-advisor.md`
  - `state/directives/PORTABILITY-2026-09-30.md`
  - `docs/09_Security_and_Privacy.md`, `docs/01_Principles.md`
  - `docs/adr/ADR-024-class-3-permission-boundary-and-first-exposure.md`
  - `kernel/src/permission/approval.rs`
  - `frontends/shell/src/publish/client.ts`
- In part:
  - ADV-2026-12-06-34 (item 4, by grep)
  - `governance/AUTONOMY.md` §21 to §21d
  - `docs/PREREGISTRATION-TEMPLATE.md` (the full form, the Round 25 additions, Platform)
  - `kernel/src/permission/boundary.rs` (to the end of `execute` and its mappings)
  - `kernel/src/permission/grant.rs` (`DestinationScope`, `resolve_destination`, `MAX_GRANT_LIFETIME`, `remove_matching`, the grant-check order, by grep and read)
  - `kernel/src/permission/error.rs` (`NoGrant`, by grep)
  - `kernel/src/publish/mod.rs` (the preflight functions and `publish_prepared`)
  - `kernel/src/publish/ceilings.rs` (grep)
  - `kernel/src/permission/audit/log.rs`, `normalize.rs`, `record.rs` (`ApprovalRoute`), `reader.rs` (`plain_route`, `plain_reason`, `render_pair`)
  - `frontends/shell/src-tauri/src/publish.rs` (to the `RunningPublishes` helpers, and the test names)
  - `frontends/shell/src-tauri/src/commands.rs` (the publish commands)
  - `frontends/shell/src-tauri/src/lib.rs` (grep)
  - `frontends/shell/src-tauri/capabilities/default.json`
  - `frontends/shell/src/publish/PublishPanel.tsx` (the props and the run and cancel functions)
  - `frontends/shell/src/publish/PublishDialog.tsx` (grep)
  - `docs/02_Architecture.md` and `docs/10_SKP_Protocol.md` (grep on bindings)
  - ADR-019 and ADR-020 (Status and Context)
  - `KNOWN-LIMITATIONS.md` (item 1 and the headings of items 5, 8, 42, 58, 66)
  - `.claude/agents/architect.md` (grep, one line)
  - a grep of `preflight_pinless(` callers across `*.rs`

REPORT PATH: state/consults/gates/2026-12-07-g3-export-of-a-new-local-folder-form-gate-architect.md

No call was refused.
