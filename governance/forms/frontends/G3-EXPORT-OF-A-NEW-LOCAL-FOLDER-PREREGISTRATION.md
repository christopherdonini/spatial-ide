# G3: the export of a new local folder (preregistration, full form)

## Header

- **Authority.**
  - PLAN node `g3-export-of-a-new-local-folder`, placed by ADV-2026-12-06-34 item 4.
  - The human's terms are ADV-2026-12-06-11, items 1 to 11.
    - They were approved in the human's message filed at `state/directives/2026-12-06-the-humans-message-adv-2026-12-06-32-14-and-11-approved-the-toolchain-stays-the-results-of-labs-10-and-11-as-leads-for-the-advisor.md`, cited here by its file.
    - The approved draft is filed at `state/consults/2026-12-06-advisor-draft-adv-2026-12-06-11-for-the-humans-approval-on-g3-the-export-of-a-new-local-folder-not-the-humans-words.md`.
  - The advisor's ruling on this form's open points is ADV-2026-12-06-41, filed at `state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-41-g3-the-fourteen-open-points-of-the-export-flows-form-draft-and-adr-024s-appended-note.md`.
  - The advisor's ruling on this form's later open points 1 to 3 and its strings is ADV-2026-12-06-43, items 1 to 4, filed at `state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-43-g3s-three-open-points-and-three-strings-ruled-the-shell-halfs-invalidator-4-confirmed-and-pr-370s-comment-line-taken.md`.
  - **Made from** two filed drafts, under ADV-2026-12-06-41, ADV-2026-12-06-43 and ADV-2026-12-07-06 items 6 to 10: the architect's form revised to ADV-2026-12-06-41, `state/drafts/2026-12-06-g3-the-export-of-a-new-local-folder-full-form-architect-draft-revised-to-adv-2026-12-06-41.md`, and the architect's edits writing ADV-2026-12-06-43 items 1 to 4 into it, `state/drafts/2026-12-07-g3-the-export-of-a-new-local-folder-form-edits-to-adv-2026-12-06-43-architect.md`. Its Edits 3 to 19 are applied by the custodian's script, each Old checked to stand once; Edit 8 is cut to its reference (ADV-2026-12-07-06 item 8); Edits 1 and 2 fall with the draft's filing note and opening lines, which are not the form (item 7). The read basis below is filled by the custodian's rev-parse.
  - Grade S2. Not in v0.2.
- **Grounds.** Security (ADV-2026-11-18-02 item 2; the year corrected at the commit of the form from the brief's ADV-2018-11-18-02, ADV-2026-12-06-41 item 13). The piece changes:
  - how an irreversible export is approved;
  - what the audit record carries;
  - what the page may call.
- **Drafted by** the architect agent, on the custodian's brief. Inputs:
  - ADV-2026-12-06-11, ADV-2026-12-06-34 item 4 and ADV-2026-12-06-41;
  - the architect consults `state/consults/2026-12-06-g3-a-design-for-the-export-of-a-new-local-folder-architect-consult.md` and `state/consults/2026-12-06-g3-the-decisions-behind-the-typed-confirmation-and-the-class-3-label-of-a-local-export-architect-read.md`;
  - the code and documents listed under "Files read".
  - The first draft was read at main in D:/wt/read-1206h (`6baa20330dc45459eceec047e955860ea9285517`, the custodian's rev-parse). This revision was read at main in D:/wt/read-1206ae (`a9660b48d9884c97fe662e3f3dae53e744cc350f`).
- **Committed before any code.** The order is: the advisor has ruled the strings and open points 1 to 3 (ADV-2026-12-06-43 items 1 to 4); then the form is committed with those words; then both form gates run. No code is written before both form gates have closed (ADV-2026-12-06-41 items 12 and 15).
- **Append-only once committed.** An amendment made after any outcome has been seen says so in its first line, and names what it touches or invalidates.
- **Held branches touching these files:** the custodian's section of held branches, by file, in the filed draft, kept as it stands.
- **The branch the code is built on** (ADV-2026-12-06-41 item 14). When the piece's code starts, it is built on the first branch, by the ledger's turn to merge, that then changes one of its files. If no branch does, it is built from main. The custodian names the branch then.

## §0. Disclosure

1. Both architect consults named in the Header informed this form. Where this form departs from the design consult, it says so. The departures are:
   - disclosure 3;
   - the seam in §2 (K-a);
   - the flow for an export that differs from what was shown (§2 H-b, ADV-2026-12-06-41 item 6).
2. **Item 6, read in the code: no new value in any field, and no change to the kernel's check.** A refused picker approval writes the refused pair through today's code. Read in `kernel/src/permission/boundary.rs` and `approval.rs`:
   - `fn execute` sets `ctx.approval_route` from `attempt.approval.route()` before it calls `respond`. Every outcome record written by `fn finish` after that point carries the route.
   - `approval::check` refuses any answer whose trimmed form is not `prompt.confirmation_phrase`. The refusal is `PermissionError::ApprovalRefused { reason: NotMatched, .. }`.
   - `fn error_kind` maps that refusal to `"ApprovalRefused"`, and `fn outcome_of` maps it to `Outcome::Refused`. This is the outcome and kind a refused approval has today (the shell-dialog route's wrong phrase).
   - `confirmation_phrase` is never empty. It is the final component of a resolved destination, and `resolve_destination` refuses a destination that has none.
   - So `ShellPickerApproval` answers with an empty string when the digest differs, and the kernel's own check refuses that answer. The outcome record is then `outcome "refused"`, `error_kind "ApprovalRefused"`, `approval_route "shell-picker"`.
   - The only new value is the route value that item 4 already adds. `approval::check`, `boundary::execute` and the 16 keys are unchanged.
   - One consequence outside those two questions is the reader's words for that record. The reader gets its own words for it, S-17, pinned by test K5 (K-c; ADV-2026-12-06-43 item 1); that changes the reader alone.
3. **What the typed phrase did and did not guard.** Read from `frontends/shell/src-tauri/src/publish.rs` (`prepare_with_query`, `PublishPromptData.destination_display`) and `kernel/src/permission/boundary.rs` (`confirmation_phrase`):
   - Today the expected phrase is the final component of a destination that the page is shown.
   - So a script in the page, under `"csp": null` (docs/09, Local listening sockets), could already compute it.
   - **Release builds:** against page script, the only barrier has always been the human's accept on the native picker.
   - **Debug builds:** through `binding_publish_prepare_e2e_destination`, the page supplies both the destination and the phrase.
   - So removing the phrase removes a guard against human inattention, not against the page. This is a reading of the code, not a test result. §5 and the posture list rely on it. Test R6 and the e2e steps TAKEN′ and APPROVED′ pin the parts of it that the piece keeps.
4. No pilot, no measurement and no 5 GB fixture. The fixture-drive confound does not apply.
5. No word of an untracked brief is adopted, and none is cited (ADV-2026-12-06-41 item 3).

## §1. What this preregistration may and may not claim

- **May claim:**
  - the approval route, the commands and the dialog removal set out in §2;
  - the typed outcomes in §4, proven by the named tests.
- **May not claim:**
  - any performance number or docs/08 row;
  - any duration, or drift in the cancellation vocabulary (ADR-018);
  - any SKP or MCP wire change (none is made);
  - that the export is reversible, or anything weaker than `irreversible` (ADV-2026-12-06-11 item 2);
  - that the host proves what the page rendered (gap D-3);
  - that the Windows Save picker's own replace prompt behaves in any stated way (gap D-1).
- **Strings.** Every user-visible string added or changed here is a marked P6 placeholder (S-1 to S-17) until the human's sitting. The advisor ruled the words of the list after this form in ADV-2026-12-06-43 item 4, as ADV-2026-12-06-41 item 12 required.
- **ADRs.** Cited: ADR-006, ADR-017, ADR-018, ADR-019, ADR-020, ADR-024 and ADR-027. This form amends none of them.
  - ADR-024 gets the appended note whose words stand in the fence of ADV-2026-12-06-41 item 1 (the directive named in the Header). The note is in the advisor's words. This form does not copy them; the custodian copies them by script, with the one replacement ADV-2026-12-06-43 item 3 rules. Nothing else of the fence changes.
  - The note is appended in this piece's own pull request, under the heading `## Appended note, ` followed by the date of the commit that appends it. Nothing above that heading changes.

## §2. The change, stated before it is applied

### Kernel module (`kernel/`)

**K-a. Pinless facts** (ADV-2026-12-06-41 item 4, the first way).
- *Today:* `kernel/src/publish/mod.rs`, `pub fn preflight_pinless`, returns `Result<(), PublishError>`. The style hash is reachable only through the private `PreflightPinless` (from `preflight_pinless_parts`), or through `PublishPreflight`, which needs the content pin.
- *Change:* `preflight_pinless` returns a public `PinlessFacts` that carries at least `style_hash`. The struct name is a proposal.
- *Product callers:* the shell's summary command and the export command.
- *The destination:* `preflight_pinless_parts` never reads `req.destination`, and test K3 pins that. The summary command builds its `PublishRequest` with a destination that the host makes. It never comes from the page.
- *Existing callers:* the kernel tests in `kernel/tests/publish.rs`, `kernel/tests/publish_identity_tier.rs` and `kernel/tests/skp_projection.rs` keep compiling, or are adjusted in this diff.

**K-b. A new value in `ApprovalRoute`** (item 2).
- Where: `kernel/src/permission/audit/record.rs`, `enum ApprovalRoute` and `fn as_str`.
- The value: `ShellPicker`, written `"shell-picker"`.
- Its doc comment carries the same expiry term as `ShellDialog`'s, and cites ADR-024 by section.
- The outcome record's 16-key set is unchanged. The `spatial-audit/1` tag is unchanged.

**K-c. The reader.** In `kernel/src/permission/audit/reader.rs`, `fn plain_route` gets one arm for `"shell-picker"`. Its words are placeholder S-13. A second reader arm gives a refused approval on a `"shell-picker"` record (`error_kind` `"ApprovalRefused"`) its own reason words, placeholder S-17, in place of `fn plain_reason`'s `"ApprovalRefused"` words, which every other route keeps. Test K5 pins it. It changes the reader alone: no record field and no check (ADV-2026-12-06-43 item 1).

**Unchanged in the kernel:**
- `approval::check`, `StdinApproval`, `PreNamedApproval` and `ApprovalPrompt::render`;
- `boundary::execute` and `boundary::confirmation_phrase`;
- `REVERSIBILITY_CLASS = "irreversible"`, `OPERATION_CLASS = 3` and `OPERATION = "publish-static-bundle"`;
- `publish_prepared`'s `DestinationExists` check and `Staging::finalize`'s second check (item 3: the kernel's checks stay);
- `publish-bundle`'s typed phrase (item 8).

### Shell host (`frontends/shell/src-tauri/`)

**H-a. The summary command.** Proposed name: `binding_publish_summary`.
- *Inputs:* `dataset_handle`, `style_doc`, `scope` and `filter_active`.
- *Process:*
  - Calls `preflight_pinless` and gets `PinlessFacts`. The request carries the host-made destination (K-a).
  - Composes the row-scope sentence (`PublishScope::row_scope_sentence`), the filter sentence (`filter_scope_sentence`) and the columns (`compose_published_columns(style_attributes)`).
  - Adds the plain class words (S-1), the outcome sentence (S-11) and the raw class line (S-3).
  - Details: the style hash; the grantor (`Principal::from_environment`); and the source content hash, only if the handle's content pin is already `Some`.
- *Returns:* the summary plus `summary_digest`. This is a sha256 over the canonical fields: the source's name, the row scope, the filter flag, the columns and the style hash (item 7).
  - The source hash is not in the digest. It can become known between the two calls with nothing shown having changed.
  - The digest is made by the host and passed back by the page. It is not a typed value in the sense of the human's item 6.
- *It may not:*
  - mint a grant or touch `grants`;
  - stash an attempt;
  - open a picker;
  - pin (no `ensure_pinned_with_progress`);
  - open the audit log;
  - write any file.
- *Admitted by:* registration in `lib.rs` `generate_handler!`. No capability file changes: `frontends/shell/src-tauri/capabilities/default.json` is unchanged, and `build.rs` has no app manifest. It gets a surfaceRegistry class B row (ADR-027 decision 4).

**H-b. The export command.** Proposed name: `binding_publish_export`. It replaces `binding_publish_prepare` and `binding_publish_execute`.
- *Inputs:* `dataset_handle`, `style_doc`, `scope`, `filter_active`, `summary_digest` and the cancel key. It takes no destination and no typed value.
- *Order* (item 6):
  1. Open the Save picker on the host side. This is the same `set_file_name(&default_name).save_file` as `binding_publish_prepare` today, with a title added (`set_title`, placeholder S-7; ADV-2026-12-06-41 item 9). If the picker is dismissed, the result is `PickerCancelled` and nothing more happens.
  2. `resolve_destination`, then a host pre-check that the destination does not exist.
     - A taken name gives the new outcome `NameTaken` (name proposed).
     - It leaves no grant, no attempt, no `AuditLog::open_for` and no file (item 3). The page shows S-6.
  3. Recompute the summary from this call's inputs, and compare the digests. A mismatch refuses nothing here: the host notes it, and step 6 uses it.
  4. Pin with progress and cancel (`ensure_pinned_with_progress`, `with_registered_cancel`), then `preflight`.
  5. Mint the grant on the host side, with `EXPORT_GRANT_LIFETIME` (§7). Only the host mints it (F-5).
  6. `AuditLog::open_for`, then `boundary::execute` with a new `ShellPickerApproval`. Its `route()` returns `ApprovalRoute::ShellPicker`.
     - **Digests equal:** its answer is `boundary::confirmation_phrase` of the destination the picker returned, captured at step 2. It never echoes `prompt.confirmation_phrase` (test R6).
     - **Digests differ:** it withholds the answer and returns an empty string. `approval::check` refuses that with `ApprovalRefused`, and the boundary writes the refused pair with the route `"shell-picker"` (§0, disclosure 2). Nothing is written to the destination.
     - The host maps that refusal to the new outcome `SummaryChanged` (name proposed), and the page shows S-8.
     - The host never shows the kernel's `ApprovalRefused` display text for this case: that text speaks of a typed confirmation. The engine states its fact; the host, as owner, states the consequence.
     - Any other boundary result is mapped as today.
- *What the check now proves:* the destination executed is the one picked, and the export matches the digest that the page returned. It no longer proves that a person typed anything.
- *It may not:*
  - take a destination or any path from the page;
  - reopen the picker by itself;
  - remember a picker answer, grant or attempt across calls (no `PendingAttempts`; item 1, "nothing is remembered").
- *Admitted by:* `generate_handler!`, plus a class B row.

**H-c. The debug seam.**
- `binding_publish_prepare_e2e_destination` becomes `binding_publish_export_e2e_destination` (name proposed). It stays `#[cfg(debug_assertions)]`.
- It takes `destination` in place of step 1. Every later step runs through one inner function shared with H-b, so the seam cannot skip step 2, step 3 or step 6's withheld answer (block-on-sight 4).
- It stands in for both the picker and the approving click. It is still present in `tauri build --debug`.

**H-d. Unchanged in the host:** `binding_publish_cancel`.

**H-e. Path display.** A new private function in `publish.rs`; its name is the worker's choice.
- `\\?\C:\…` is shown as `C:\…`; `\\?\UNC\srv\share\…` is shown as `\\srv\share\…`; any other path is unchanged.
- It applies to every path the page is shown: the bundle path after the export, and the audit record's path.
- The resolved path used for the grant, the check and the audit record is unchanged (item 5).
- The audit path comes from `AuditLog::path()` in `kernel/src/permission/audit/log.rs`. That accessor gains a product caller, the export command's success Details, and its doc comment is corrected to say so (ADV-2026-12-06-41 item 9). `AuditLog::display_path()` is not used, because it normalizes to forward slashes.

**H-f. Removed from `frontends/shell/src-tauri/src/publish.rs`:**
- `ShellApproval`;
- `PendingAttempt` and `PendingAttempts` (`insert`, `take`, prune);
- `mint_attempt_id`;
- `PENDING_ATTEMPT_TTL`;
- `PrepareOutcome::Prompt` and `PublishPromptData` (replaced by the summary type);
- `prepare`, `prepare_with_progress` and `prepare_with_query` as separate entry points (folded into the shared inner function);
- `execute` and `execute_with_progress(…, typed_phrase)`;
- `ExecuteOutcome::UnknownAttempt`.

`compose_outcome_summary` changes: today it names the destination, which is not known before the click (S-11).

**Removed from `commands.rs` and `lib.rs`:**
- `binding_publish_prepare`, `binding_publish_execute` and `binding_publish_prepare_e2e_destination`, with their `generate_handler!` entries;
- the `PendingAttempts` state registration in `lib.rs`.

### Shell page (`frontends/shell/src/`)

**What goes (item 7):**
- `frontends/shell/src/publish/PublishDialog.tsx`, the whole file: `APPROVAL_EXPIRY_MINUTES`, `APPROVAL_EXPIRY_SENTENCE`, `PublishDialogState`, `nextPublishDialogState`, `submitPublishAttempt`, `settleExecuteOutcome`, `usePublishPhase`, the phrase input `publish-dialog-phrase`, the instruction, the dialog's warning line and the **Publish** button.
- `PublishDialog.test.ts`, the whole file.
- In `PublishPanel.tsx`: the `dialog` state variant, `nextStateFromDialogSettled` and its unknown-attempt text, `handleDialogSettled`, `attemptIdRef`, `runExecute`, and the `publishExecute` e2e hook.
- In `client.ts`: `publishExecute`.
- In `types.ts`: `PublishPromptData` and `PrepareOutcome.Prompt`.
- In `styles.css`: the `.publish-dialog*` rules.
- `usePublishPhase`'s phase display moves into the panel; it is not lost.

**What changes:**
- `PublishControls` shows the summary in the Export section before the button is enabled:
  - the row scope, the filter sentence, the columns, the outcome sentence (S-11) and the plain class words (S-1);
  - **Details** (S-2), holding the class line (S-3), the style hash, the grantor, and the source hash only when it is known (S-4).
- The button calls `publishExport`.
- The panel's new states settle `NameTaken` (S-6) and `SummaryChanged` (S-8) as refusals. The user clears them by clicking Export again; the panel never re-calls by itself.
- `executeInStagedScope`'s `checkStagedScope` stays, as the page-side half of the "differs from what was shown" condition.
- After a success, Details show all fields, plus the folder and where the audit record is (item 5; S-12).
- `client.ts` gets `publishSummary` and `publishExport`. Each is recorded with `recordNamed("binding-command", …)` and a literal command name, as surfaceCompleteness requires.
- `surfaceRegistry.ts`: the rows for `_prepare`, `_execute` and `_prepare_e2e_destination` go. Class B rows for `_summary`, `_export` and `_export_e2e_destination` come in.
- `e2e-test-surface.ts`: the `publishPrepare`, `publishPrepareWithDestination` and `publishExecute` hooks become `publishSummary` and `publishExportWithDestination`.

**What stays (item 8):**
- "Exported." and the button label `Export interactive map…`;
- `CURRENT_VIEW_DISABLED_REASON` and `EXPORT_SELECTION_SENTENCE`;
- `FILTER_SCOPE_SENTENCE` (both copies, pinned equal by `PublishPanel.test.ts`);
- `RefusalBlock` and `formatPublishRefusal.ts`.

### Platform (R3 Portability)

The approval now rests on a native Save picker (tauri-plugin-dialog, `save_file`). Only Windows 10 22H2 with WebView2 is validated. macOS and Linux get no claim; their picker and replace-prompt behaviour is gap D-1.

### The eleven items: where each lands

| Item | Lands in (path, symbol) | Pinned by |
|---|---|---|
| 1 Picker accept = approval, on four conditions | H-b (`binding_publish_export`, `ShellPickerApproval`); page `PublishControls` | R4, R5, R6, R7, R10, P1, P4, C2, the `checkStagedScope` test; e2e APPROVED′, CHANGED′ |
| 2 Stays irreversible; plain words; class line under Details | kernel constants unchanged; summary type; `PublishControls` Details | P2; `record.rs` and the existing intent-record tests (unchanged) |
| 3 Taken name refused before approval, no record, no automatic reopen | H-b step 2; panel `NameTaken` settle | R3, P3; e2e TAKEN′ |
| 4 One new route value | K-b, K-c, `ShellPickerApproval::route` | K1, K2, K5, R5, R10; e2e APPROVED′, CHANGED′ |
| 5 Details before and after; paths without the prefix | H-a, H-e, panel success view, `AuditLog::path()` | R8, P6, R2 |
| 6 One read-only summary command; one export command; no typed value | H-a, H-b; `client.ts` | R1, R2, C1, C2, surfaceCompleteness |
| 7 Dialog, expiry sentence and the 10-minute note go; grant keeps a stated lifetime | H-f, page removals; `EXPORT_GRANT_LIFETIME` | P5, R9; the PublishDialog tests deleted |
| 8 `publish-bundle` keeps its phrase; "export" in the app; no new capability | kernel unchanged; `default.json` unchanged | the existing `kernel/src/bin/publish-bundle.rs` tests (unchanged, green); §9 posture (a) |
| 9 Exposure review at a sitting; rewritten rows; in no release | MANUAL-WALKTHROUGH rows (§4); the PLAN node not in v0.2 | the operator gate |
| 10 ADR-024 appended note | `docs/adr/ADR-024-class-3-permission-boundary-and-first-exposure.md`, appended in this PR; words from ADV-2026-12-06-41 item 1 with the one replacement of ADV-2026-12-06-43 item 3, copied by the custodian's script | both gates' clause check (§9) |
| 11 Full form, both gates, merge condition | §9 | §9 posture list |

## §3. Fixtures, with pre-declared outcomes

| Fixture | Use | Predicted outcome |
|---|---|---|
| `filter-zoned.parquet` (existing, Part E fixtures) | e2e APPROVED′, FILTERED′, TAKEN′, CHANGED′ | **APPROVED′:** success, and the outcome record carries `"shell-picker"`. **FILTERED′:** the filter sentence is in the summary and the manifest. **TAKEN′:** `NameTaken`; no audit line added; the existing directory's bytes are unchanged. **CHANGED′:** `SummaryChanged`; exactly two audit lines added (an intent, and an outcome with `refused`, `ApprovalRefused` and `shell-picker`); nothing at the destination. |
| Kernel publish test fixtures (existing, `kernel/tests/publish.rs`) | K3, K4 | The facts are equal across destinations. The pinless style hash equals the preflight style hash. |

No new fixture file. Each fixture is hash-verified before and after the run, as the existing suites do.

## §4. Tests, and the mutation per new test

Each row gives: the id; the file and the test's symbol or proposed name; the expected red-first failure; and its one mutation. Test names are proposals; the worker fixes them in the first commit.

| Id | File · test | Red-first | Mutation that makes it fail by name |
|---|---|---|---|
| K1 | `kernel/src/permission/audit/record.rs` · `shell_picker_serializes_as_shell_picker_and_the_key_set_is_unchanged` | does not compile: no variant | `as_str` maps `ShellPicker` to `"shell-dialog"` |
| K2 | `kernel/src/permission/audit/reader.rs` · `plain_route_names_the_picker_route` | the value prints raw through the catch-all arm | delete the new arm |
| K3 | `kernel/tests/publish.rs` · `pinless_facts_do_not_depend_on_the_destination` (one destination absent, one existing) | does not compile: `preflight_pinless` returns `()` | add `if req.destination.exists() { return Err(DestinationExists) }` in `preflight_pinless_parts` |
| K4 | `kernel/tests/publish.rs` · `pinless_style_hash_equals_preflight_style_hash` | does not compile | hash the style document with a different serialization in the pinless path |
| K5 | `kernel/src/permission/audit/reader.rs` · `a_refused_picker_approval_reads_in_its_own_words` (a refused pair with `ApprovalRefused` and `"shell-picker"` renders S-17; the same pair with `"shell-dialog"` renders `fn plain_reason`'s words as today) | the pair renders `fn plain_reason`'s `"ApprovalRefused"` words | delete the new arm |
| R1 | `frontends/shell/src-tauri/src/publish.rs` tests · `summary_mints_no_grant_and_writes_nothing` (grant count, audit line count and directory listing unchanged) | does not compile: no summary function | call `grants.add` in the summary |
| R2 | same · `summary_never_pins_an_unpinned_source` (the pin stays `None`; the source hash is absent from Details and from the digest's fields) | does not compile | call `ensure_pinned_with_progress` in the summary |
| R3 | same · `a_taken_name_is_refused_before_any_grant_or_audit_record` | does not compile: no `NameTaken` | delete the host pre-check (the kernel then refuses inside `boundary::execute` with an audit pair, and the line-count assertion fails) |
| R4 | same · `an_export_whose_summary_changed_is_refused_and_writes_nothing` (outcome `SummaryChanged`; the destination does not exist) | does not compile | skip the digest comparison (the export succeeds) |
| R5 | same · `an_export_records_the_picker_route` | the existing `"shell-dialog"` assertion test is replaced; the new one does not compile | `ShellPickerApproval::route` returns `ShellDialog` |
| R6 | same · `the_picker_approval_holds_the_picked_destination` (the boundary is given a destination other than the picked one, and refuses with `ApprovalRefused`) | does not compile | `respond` returns `Approval::new(prompt.confirmation_phrase.clone())` |
| R7 | same · `a_dismissed_picker_after_a_success_exports_nothing` | does not compile | the picker-cancel arm falls back to the last destination |
| R8 | same · `shown_paths_drop_the_verbatim_prefix` (disk, UNC, plain) | does not compile | the display function returns `path.display().to_string()` |
| R9 | same · `the_grant_lifetime_is_the_declared_constant` (the audit outcome's `grant_lifetime_s` is 60) | does not compile | mint with 600 s |
| R10 | same · `a_changed_summary_leaves_the_refused_pair_with_the_picker_route` (exactly two audit lines added; the outcome is `refused`, `ApprovalRefused`, `shell-picker`; the grant is consumed) | does not compile | return `SummaryChanged` at step 3, before the grant (no pair is written) |
| C1 | `frontends/shell/src/publish/client.test.ts` · publishSummary invokes `binding_publish_summary` with exactly the four inputs | fails: no export | add a `destination` argument |
| C2 | same · publishExport invokes `binding_publish_export` with no typed key and no destination key (exact key set) | fails | add `typedPhrase` |
| P1 | `frontends/shell/src/publish/PublishPanel.test.ts` · the Export button is disabled until the summary is shown | fails | enable the button unconditionally |
| P2 | same · the class line renders inside Details, and the plain words outside | fails | render the class line above Details |
| P3 | same · after `NameTaken`, `publishExport` was called exactly once and S-6 is shown | fails | re-call `publishExport` on `NameTaken` |
| P4 | same · after `SummaryChanged`, `publishExport` was called exactly once and S-8 is shown, not the generic refusal block | fails | settle `SummaryChanged` through `RefusalBlock` with the host message |
| P5 | same · no element `publish-dialog-phrase` and no expiry sentence render in any state | fails while PublishDialog exists | re-render `<PublishDialog>` in the panel |
| P6 | same · the success view's Details carry the style hash, the grantor, the source hash and the audit path | fails | omit the audit path |
| E-APPROVED′ | `frontends/shell/e2e/publish.mjs` | today asserts `"shell-dialog"` | the seam builds the old `ShellApproval` |
| E-TAKEN′ (new) | same | the step is absent | delete the host pre-check (an audit pair appears) |
| E-CHANGED′ (new; the summary is taken, then the filter is changed, then the export is called with the old digest) | same | the step is absent | skip the digest comparison (the destination appears) |
| E-FILTERED′ | same, adapted to the summary | — | (existing step; its earlier mutation is re-run) |

**Removed tests:**
- `PublishDialog.test.ts`, the whole file;
- the e2e steps REFUSED′ (wrong phrase) and EXPIRED′ (there is no waiting attempt any more);
- the `publish.rs` tests of `PendingAttempts`, the TTL and `execute(typed_phrase)`.

Each removal is listed in the PR body by name. Under Round 25, no record calls a `verify-mutation` run an observation of a mutation. The end-to-end proof of the seams K-a → H-a and K-b → H-b is E-APPROVED′ and E-CHANGED′, driven through the real export path behind the seam.

### What holds the old behaviour (each changes or is checked)

- **Tests and suites:**
  - `frontends/shell/src/publish/PublishPanel.test.ts`, `client.test.ts` and `PublishDialog.test.ts`;
  - `frontends/shell/src/App.command.test.tsx`, `App.layout.test.tsx` and `App.selection.test.tsx` (the `publishPrepare` mocks);
  - `frontends/shell/src/console/surfaceRegistry.test.ts` (its fixtures name `binding_publish_prepare`) and `surfaceCompleteness.test.ts`;
  - `frontends/shell/src/console/recorder.ts` (a doc comment naming `binding_publish_execute`);
  - the e2e suites `publish.mjs`, `colour.mjs`, `console.mjs`, `export-view.mjs` and `selection.mjs` (all call `publishPrepareWithDestination`), and `command-bar.mjs` (E-REVEAL asserts on `.publish-dialog`);
  - `frontends/shell/e2e/README.md`.
- **Walkthrough** (`frontends/shell/MANUAL-WALKTHROUGH.md`), by Part and row. Their new text is not written here.
  - Part F: F7.
  - Part G: G1, G2, G3, G4, G5, G6, G8, the G10 decision block, and the table "What `e2e/publish.mjs` covers" (OPEN, APPROVED′, REFUSED′, FILTERED′, EXPIRED′). G7, G9 and G11 are unchanged.
  - Part G, a new row **G12** (proposed by id; its text is not written here). It is the operator's check of gap D-1 (ADV-2026-12-06-41 item 8).
  - Part H: H6.
  - Part J: J4, and Part J's coverage row CLASSB′.
  - Part M: M8, M10.
  - Part N: N5.
  - Part R: R1.
  - Part S: S3 and the prose after its table.
  - The second Part P (points): P4 and the prose after its table.
  - Part T: T5 and the prose after its table.
  - Part Y: Y2, Y3, Y4.
  - Part AB: AB8.
  - Part AC: AC5.
  - The result logs stay as history.
- **KNOWN-LIMITATIONS** (`KNOWN-LIMITATIONS.md`): items 5, 8, 42, 58 and 66 name the approval dialog. Each is re-read, then changed or closed. `governance/forms/root/KNOWN-LIMITATIONS-ITEM-42-CURRENT-VIEW-PREREGISTRATION.md` is a closed form and stays.
- **Documents naming the shell-dialog route or the two-command seam:**
  - `README.md`, `protocol/skp/SKP-V0.md` and `QUICKSTART.md`: each is checked for a claim the piece makes untrue, and changed in this PR if so.
  - `docs/02_Architecture.md` and `docs/adr/ADR-026-…`: a lead for the docs lane after the piece merges (ADV-2026-12-06-41 item 10). An ADR is only ever appended to.
  - The `"shell-dialog"` value stays in the domain, because old records carry it.
  - The kernel fixtures naming `"shell-dialog"` (`kernel/src/bin/publish-bundle.rs`, `kernel/src/permission/audit/log.rs`, `record.rs`, `reader.rs`) stay, because they read old records.
- **A lead for the docs lane, named once:** ADR-024's sentence on its own crate's reader (Decision, the paragraph headed "`ApprovalRoute::ShellDialog` within `spatial-audit/1`"). It is not in this piece and not in the note (ADV-2026-12-06-41 item 5).

## §5. Predictions · declared unchanged · invalidators · falsification

**Predicted:**
- every row in §3 and §4 goes red first, then green;
- every e2e suite listed in §4 is green after re-pointing to the new seam;
- surfaceCompleteness is green, with three rows out and three rows in.

**Declared unchanged:**
- the kernel's approval check, its phrase derivation and the `DestinationExists` checks;
- `publish-bundle`'s CLI flow;
- the `spatial-audit/1` tag and its 16 keys; no field gains a value except `approval_route`'s `"shell-picker"`;
- `capabilities/default.json`;
- no SKP or MCP surface;
- the data plane, the ADR-019 tickets, and the ADR-020 origin and CSP.

**Invalidators (stop the piece):**
- item 6 cannot be built as ruled: the refused pair needs a new value in another field, or a change to the kernel's check. That question is the human's (ADV-2026-12-06-41 items 6 and 16).
- K-a cannot be made without breaking a kernel caller's contract.
- the Windows picker returns without the human's accept in any observed case.

**Falsification:**
- a test shows the summary command minting, pinning or writing;
- a taken name leaves an audit record or a write;
- a changed summary leaves no refused pair, leaves a pair with another route or kind, or writes to the destination;
- the export runs with any page-supplied path in a release build.

**Declared gaps:**
- **D-1. The OS Save picker's own replace prompt** (ADV-2026-12-06-41 item 8).
  - When an existing file is picked, Windows may ask "replace?" before returning. A "yes" there is then refused by the app (item 3), and S-6 says that nothing was replaced. Picking an existing folder name usually navigates into it rather than returning.
  - No test this repository can run asserts either behaviour: there is no CDP reach into the picker. Nothing changes in the picker's behaviour. The operator checks it in row G12.
- **D-2.** No automated suite can reach the native picker. Only the operator proves the approving click, at the sitting (item 9).
- **D-3.** The host proves that the export equals the summary it composed for the digest the page returned. It cannot prove what the page rendered.
- **D-4.** The macOS and Linux pickers are not validated (Platform).
- **D-5.** An export whose inputs changed so that `preflight_pinless` or `preflight` refuses is refused by that preflight, with no record. This is the same as every preflight refusal today (`kernel/src/permission/boundary.rs`, module doc, "What is **not** audited"). The page shows that refusal, not S-8. ADV-2026-12-06-43 item 2 confirms this gap as D-5, and reads the heading of ADV-2026-12-06-41 item 6 as the refusal on the digest (paraphrase).

## §6. Instruments

All instruments are assertions: typed outcomes, grant and audit line counts, audit field values, directory listings, exact invoke argument key sets, and rendered DOM. Nothing is measured, and nothing goes against docs/08.

## §7. Declared values and ceilings

- **`EXPORT_GRANT_LIFETIME`** (the name is a proposal). Its value is **60 s** (ADV-2026-12-06-41 item 9).
  - It bounds the span from the grant mint to `boundary::execute`'s second grant check, with no user wait in between.
  - It is at or below `MAX_GRANT_LIFETIME` (20 min).
  - It replaces `PENDING_ATTEMPT_TTL` (600 s) as the stated lifetime of item 7.
- **Budget.** These are declared ceilings. Going over one is class 8, and §7 is never edited to match.
  - product lines added: 250 to 450;
  - product lines removed: 350 to 700;
  - test lines added: 300 to 600;
  - test lines removed: 236 to 500 (from 236, the `PublishDialog.test.ts` file alone);
  - files touched: at most 40.
- **Current sizes**, counted by line count at read-1206ae (equal to the counts at read-1206h):

| File | Lines |
|---|---|
| `publish.rs` | 3769 |
| `commands.rs` | 874 |
| `lib.rs` | 610 |
| `PublishDialog.tsx` | 333 |
| `PublishDialog.test.ts` | 236 |
| `PublishPanel.tsx` | 782 |
| `PublishPanel.test.ts` | 512 |
| `client.ts` | 201 |
| `client.test.ts` | 211 |
| `types.ts` | 134 |
| `e2e/publish.mjs` | 677 |

## §8. Block-on-sight

1. Any code committed before both form gates have closed (ADV-2026-12-06-41 item 15).
2. A destination or path accepted from the page by any release-build command.
3. The summary command minting, pinning, opening the audit log or writing.
4. The debug seam reaching `boundary::execute` by a path that skips the taken-name pre-check, the digest comparison or the withheld answer. It must share one inner function with the export command.
5. `ShellPickerApproval::respond` deriving its answer from the prompt.
6. A picker approval recorded as `"shell-dialog"`, `"interactive"` or `"flag"`.
7. Any change to `publish-bundle`'s typed phrase, `approval::check`, `boundary::execute`, `REVERSIBILITY_CLASS` or the kernel's `DestinationExists` checks.
8. A `pub` item without a product caller. `PinlessFacts` is called by the summary and export commands; `AuditLog::path()` is called by the success Details.
9. Any user-visible string added or changed that is not a marked P6 placeholder.
10. A `generate_handler!` command without a class B surfaceRegistry row.
11. Any wording that calls the export reversible, or that drops the class from Details.
12. The piece in any release branch, v0.2 included, before the exposure review passes.
13. A changed-summary refusal returned before the grant, or recorded with a route other than `"shell-picker"` or a kind other than `ApprovalRefused`.
14. The ADR-024 note differing from the fence of ADV-2026-12-06-41 item 1 with the one replacement of ADV-2026-12-06-43 item 3, or any change above its heading.

## §9. Gates

- **Architect and reviewer** (both full).
  - Each gate checks each clause of the ADR-024 note against the code that lands and against the human's eleven items, and says so (ADV-2026-12-06-41 item 1).
  - Each gate report states in so many words whether the security posture changes in the points below and in no other (item 11):
    1. The approval of a new local folder is the click on the Save picker's accept: no typed phrase and no second confirmation.
    2. The approval's check proves that the destination executed is the destination picked. The destination and the approval rest on the one picker answer.
    3. A taken name is refused before approval, with no audit record.
    4. An export that differs from what was shown is refused after the pick and the taken-name check, through the boundary as any other attempt. The picker approval does not hold; the kernel's own check refuses it; and the pair of records is written with outcome `refused`, kind `ApprovalRefused` and the route `"shell-picker"`. Nothing is written to the destination. The page is told by S-8.
    5. The audit record gains one `approval_route` value, `"shell-picker"`, under ADR-024's expiry term. No other field gains a value.
    6. The page's command set changes: one read-only summary command; one export command in place of prepare and execute; no typed value.
    7. In a debug build, the test seam stands in for both the picker and the approving click.
    8. The approval's lifetime: the 600 s pending attempt goes, and a 60 s grant minted at the act takes its place.
- **Posture.**
  - **(a) docs/09: no change to its text** (ADV-2026-12-06-41 item 11).
    - "Irreversible actions": the class is still declared before approval, in plain words, with the raw line under Details.
    - Class-3 approval: the approval is the picker accept, by the human's item 1.
    - Each gate says whether the app's word "export" makes docs/09's sentence on export and publish as distinct capabilities untrue, or that it cannot say. Either answer goes to the human.
  - **(b) ADR-019 and ADR-020: change nothing.** No SKP command, no admission ticket, no data-plane listener, and no origin or CSP change. Under ADR-020's `"csp": null`, page script can already reach the binding commands. It can open the picker but cannot accept it (§0, disclosure 3).
  - **(c) The app's commands and capabilities: change.** Three commands are removed and two added, and the debug seam is renamed and widened (posture point 7). `capabilities/default.json` is unchanged. `dialog:default` stays, and no page script imports the dialog plugin.
- **Suites:** cargo tests (kernel and shell), vitest, surfaceCompleteness, and the e2e suites listed in §4. All are green before the gates.
- **Operator:** the walkthrough rows listed in §4, G12 among them, rewritten with blank result logs and taken at a sitting as an exposure review (item 9).

## §10. Amendments

(Opens empty.)

---

## Strings, as the advisor ruled them

These are the architect's proposals as the advisor ruled them in ADV-2026-12-06-43 item 4: each stands as proposed but S-8, S-11 and S-17, which carry the ruling's words; S-1 holds the clauses of the human's item 2 and no other, by the advisor's comparison; and S-5, S-14 and S-16 go. They are not the human's words and not in force. In the form, each string stays a marked placeholder until the human's sitting. Where a proposal reuses today's text, the reused text is byte-copied and marked.

- **S-1** (plain class words, built from the clauses of the human's item 2, adding none): This writes a new folder. The app cannot undo that. You can delete the folder yourself, but that does not take back copies made of it. Nothing that exists is replaced, and nothing is sent anywhere.
- **S-2** (the disclosure label): Details
- **S-3** (the raw class line, moved under Details): today's form, unchanged. Verbatim, `frontends/shell/src/publish/PublishDialog.tsx`, the header `div`: `{prompt.operation} — class {prompt.class} — {prompt.reversibility}`. On screen it reads publish-static-bundle — class 3 — irreversible.
- **S-4** (Details labels before the click): today's dialog labels, kept. Verbatim, same file, the `dt` elements: `Style hash`, `Grantor`, `Source content hash`. The last is shown only when the hash is known.
- **S-6** (taken name): A file or folder with that name already exists. Nothing was written and nothing was replaced. To export, choose Export interactive map… again and pick a new name.
- **S-7** (Save picker title): Name the new folder for the export
- **S-8** (changed summary; ADV-2026-12-06-43 item 4): Not exported: what would be exported changed after it was shown. No folder was written. Check the summary above, then choose Export interactive map… again.
- **S-9** (executing phase and its cancel, moved to export wording): Exporting… · Cancel export · Cancelling
- **S-10** (the pin phase): kept unchanged. Verbatim, `frontends/shell/src/publish/PublishPanel.tsx`, `PublishControls`: `Preparing…`
- **S-11** (outcome sentence without a destination; ADV-2026-12-06-43 item 4): today's sentence, byte for byte as `compose_outcome_summary` in `frontends/shell/src-tauri/src/publish.rs` renders it, but for its clause on the destination, `named \"{basename}\" at {parent_display}`, which becomes "named in the Save picker": This will create a folder named in the Save picker, containing the selected rows as one or more data partitions, the interactive viewer page, and a manifest.
- **S-12** (success Details labels): S-4's three labels, plus Folder and Audit record.
- **S-13** (`plain_route`'s CLI words; it renders as "APPROVED via …"): the app's Save picker
- **S-15** (cancel during the pin): kept unchanged. Verbatim, `frontends/shell/src/publish/PublishPanel.tsx`, `PublishControls`: `Preparing stopped — nothing was written.`
- **S-17** (the CLI reader's refused reason for a `"shell-picker"` record with `ApprovalRefused`; the fence of ADV-2026-12-06-43 item 1, by item 4; its second half covers test R6's case, a destination other than the picked one): the approval from the app's Save picker did not hold for this export (it no longer matched what was shown, or its destination was not the one picked)

**Strings that go, and why:**
- **S-5.** When the source hash is not yet known, its row is omitted. Nothing is shown in its place, so there are no words. This meets the human's item 5, "when it is already known".
- **S-14.** The unknown-attempt text goes with `nextStateFromDialogSettled`. Nothing is remembered between calls, so an unknown attempt cannot occur.
- **S-16.** The dialog's warning line goes with the dialog (item 7). S-1 carries the class in its place. The CLI copy in `approval.rs`'s `ApprovalPrompt::render` stays.

---

## Changes from the filed draft

- **Header:**
  - the ruling and the second read basis added;
  - "committed before any code" restated to items 12 and 15, with the unmarked quote of ADV-2026-12-06-34 item 4 removed;
  - the line on the branch the code is built on added (item 14);
  - the held-branches line points to the custodian's section, kept as it stands (item 14);
  - the Grounds line left as it stands (item 13).
- **§0:**
  - disclosure 2 (the reader's tolerance, with two verbatim quotes) removed; it is a docs-lane lead, named once in §4 (item 5);
  - a new disclosure 2 gives my reading of item 6 in the code (item 6);
  - disclosure 5 added (item 3);
  - disclosure 1 names the item-6 departure.
- **§1:** strings are ruled by the advisor before the commit (item 12). The ADR-024 sentence now names the fence by path and item 1, says the note is appended in the piece's PR under `## Appended note, ` with the date of the appending commit, and says nothing above it changes (item 1).
- **§2:**
  - K-a: the destination is host-made and never from the page, pinned by K3 (item 4);
  - K-b: the value is fixed as `ShellPicker`, written `"shell-picker"` (item 2);
  - K-c: points to open point 1;
  - H-a: the digest's fields are reduced to five, with no source hash (item 7);
  - H-b: steps 3 and 6 rewritten so that a changed summary goes through the boundary and leaves the refused pair, with the host's `SummaryChanged` mapping (item 6); the picker title (item 9);
  - H-c: the seam's shared path now includes the withheld answer;
  - H-e: `AuditLog::path()` gains a product caller and its doc is corrected (item 9);
  - the item table updated for items 4, 6, 10 and 11, and the page section for S-8 and S-12.
- **§3:** CHANGED′ predicts the refused pair (item 6).
- **§4:**
  - R4 now asserts the destination is absent (item 6);
  - R10 and P4 added (item 6);
  - E-CHANGED′'s mutation changed (item 6);
  - walkthrough row G12 proposed by id (item 8);
  - `docs/02` and ADR-026 moved to a docs-lane lead after the merge (item 10);
  - the ADR-024 reader sentence named once as a docs-lane lead (item 5).
- **§5:**
  - invalidator 1 replaced with item 6's "cannot be built as ruled" (items 6 and 16);
  - falsification adds the changed-summary case (item 6);
  - D-1 restated as a declared gap with row G12 and no change to the picker (item 8);
  - D-5 (the reader's tolerance) removed (item 5);
  - a new D-5 for preflight refusals on a changed export (item 6).
- **§7:** the lifetime is fixed at 60 s (item 9); test lines added are raised from 550 to 600 for R10 and P4 (item 6); the sizes were recounted at read-1206ae and are unchanged.
- **§8:**
  - item 1 restated to item 15;
  - item 4 extended (item 6);
  - item 7 adds `boundary::execute` (item 6);
  - items 13 and 14 added (items 6 and 1).
- **§9:**
  - the note's clause check added (item 1);
  - posture point 4 rewritten to item 6, and point 5 extended to "no other field";
  - point 8 fixed at 60 s;
  - posture (a) now asks each gate the docs/09 question, sending either answer to the human (item 11);
  - posture (c) count corrected to three commands removed, two added.
- **Open points:** the former points 1 to 14 are removed as ruled. S-4 drops the audit-record label, because the audit path is known only after the export (item 5), and moves it to S-12.

## Open points

None. Open points 1 to 3 of this revision are ruled by ADV-2026-12-06-43:
1. **The CLI reader's words for item 6's record:** yes, and not a matter for the human (item 1). K-c gives the record its own words, S-17, pinned by K5.
2. **A changed export that a preflight refuses:** confirmed as D-5 (item 2).
3. **The note's words "the host's check":** changed in the one place item 3 names (§1, the ADR-024 bullet).

## Files read (all under D:/wt/read-1206ae)

- `state/drafts/2026-12-06-g3-the-export-of-a-new-local-folder-full-form-architect-draft.md` (whole).
- `state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-41-g3-the-fourteen-open-points-of-the-export-flows-form-draft-and-adr-024s-appended-note.md` (whole).
- `state/directives/2026-12-06-the-humans-message-adv-2026-12-06-32-14-and-11-approved-the-toolchain-stays-the-results-of-labs-10-and-11-as-leads-for-the-advisor.md` (whole).
- `state/consults/2026-12-06-advisor-draft-adv-2026-12-06-11-for-the-humans-approval-on-g3-the-export-of-a-new-local-folder-not-the-humans-words.md` (whole).
- `kernel/src/permission/boundary.rs`: the module doc, `error_kind`, `outcome_of`, `publish_outcome`, `execute`, `OutcomeContext`, `finish` and `confirmation_phrase`.
- `kernel/src/permission/approval.rs`: the module doc through `check`.
- `kernel/src/permission/error.rs`: `RefusalReason` and the `ApprovalRefused` variant and its Display (grep with context).
- `kernel/src/permission/audit/record.rs`: `ApprovalRoute` and `as_str`; grep hits on `approval_route`.
- `kernel/src/permission/audit/reader.rs`: `plain_route`, `plain_reason` and `render_pair`; grep hits on `approval_route`.
- `kernel/src/permission/audit/log.rs`: grep hits on `path`, `display_path` and `append_outcome`.
- `kernel/PERMISSION-BOUNDARY.md`: "The model, in one pass" and grep hits.
- `docs/adr/ADR-024-class-3-permission-boundary-and-first-exposure.md`: the Status header, the `ApprovalRoute::ShellDialog` paragraph, the appended notes, and its headings by grep.
- `frontends/shell/src-tauri/src/publish.rs`: `compose_outcome_summary`, `execute` and `execute_with_progress`; grep hits.
- `frontends/shell/src-tauri/src/commands.rs`: grep hits on the picker title and `save_file`.
- `frontends/shell/src/publish/PublishDialog.tsx`: the field list and header; grep hits.
- `frontends/shell/src/publish/PublishPanel.tsx`, `client.ts`, `types.ts`, `styles.css` and `MANUAL-WALKTHROUGH.md`: grep hits only, and the Part G row ids.
- Line counts by grep count for the files in §7.

### Amendment 1 — 2026-12-07 — a declaration before code, written before any code and before any outcome on the gates' findings

Made from the architect's form gate and the reviewer's form gate of 2026-12-07 (gate-log rows 1038 and 1039), with the choices of ADV-2026-12-07-11 items 2 to 12, the words and answers of ADV-2026-12-07-13 items 1 to 11, ADV-2026-12-07-14 items 1 to 6, and item 1 of ADV-2026-12-07-15's G3 part. It touches §1, §2 (K-c, H-a, H-b, H-c, H-e, the page, Platform, the items table), §4, §5, §7, §8, §9 and the strings list, and invalidates nothing. Each Old below is byte-copied from the form as it stands at main 4d456ab4 and stands once in it; each New governs from this amendment. Each item's source is on its own line.

1. Header, Made from (added).
   Source: reviewer N.
   The draft's last two lines, an empty line and `Refusals: none`, the architect's report line, also fall as not the form.

2. §1, Strings: the range.
   Source: ADV-2026-12-07-11 item 7; ADV-2026-12-07-13 item 5.
   Old:
~~~text
marked P6 placeholder (S-1 to S-17)
~~~
   New:
~~~text
marked P6 placeholder (S-1 to S-25)
~~~

3. §1, ADRs, the ADR-024 bullet.
   Source: ADV-2026-12-07-11 item 10.
   Old:
~~~text
with the one replacement ADV-2026-12-06-43 item 3 rules. Nothing else of the fence changes.
~~~
   New:
~~~text
with the one replacement ADV-2026-12-06-43 item 3 rules, and the one sentence ADV-2026-12-07-11 item 10 adds in the note's paragraph on the four conditions, after the sentence "An export that differs from what was shown is refused." (byte-copied from ADV-2026-12-07-11 item 10). Nothing else of the fence changes. The added sentence, byte-copied from the fence of ADV-2026-12-07-11 item 10, is below.
~~~
````text
The host holds an export to the summary that it composed itself and whose digest the page passes back; it cannot show what the page drew, as it could not for the dialog.
````

4. §2, K-c.
   Source: architect 12.
   Old:
~~~text
A second reader arm gives a refused approval on a `"shell-picker"` record
~~~
   New:
~~~text
A second reader arm, in `fn render_pair`'s `"refused"` arm, where the outcome record and its `approval_route` are in hand, gives a refused approval on a `"shell-picker"` record
~~~

5. §2, H-a, Inputs.
   Source: architect 11.
   Old:
~~~text
- *Inputs:* `dataset_handle`, `style_doc`, `scope` and `filter_active`.
~~~
   New:
~~~text
- *Inputs:* `dataset_handle`, `style_doc`, `scope` and `filter_active`.
- *Thread:* it runs on `spawn_blocking`, off the UI thread, as `binding_publish_prepare`'s body does today.
~~~

6. §2, H-a, Process: the row-scope sentence under Current view.
   Source: ADV-2026-12-07-13 items 1 and 5 (S-24); ADV-2026-12-07-14 items 4 and 6.
   Old:
~~~text
  - Composes the row-scope sentence (`PublishScope::row_scope_sentence`), the filter sentence (`filter_scope_sentence`) and the columns (`compose_published_columns(style_attributes)`).
~~~
   New:
~~~text
  - Composes the row-scope sentence (`PublishScope::row_scope_sentence`), the filter sentence (`filter_scope_sentence`) and the columns (`compose_published_columns(style_attributes)`).
  - Under Current view the row-scope sentence is S-24, in place of today's words, which name the click (`row_scope_sentence`'s `ViewportBbox` arm). Today's words are the human's typed words, as the `publish.rs` test `the_viewport_bbox_row_scope_sentence_is_the_humans_words_with_the_four_numbers` records. S-24 carries the mark as `FILTER_SCOPE_SENTENCE` in the same file does: a visible `[P6 placeholder] ` prefix before `row scope:`. Today the sentence reaches only what the page is shown (`PublishPromptData.row_scope`), not the `PublishRequest`, so the mark is not published. That test is re-pointed to the marked S-24, and its new name and doc comment call S-24 the advisor's words. `e2e/export-view.mjs`'s `ROW_SCOPE` pattern, anchored today at the start on `row scope:`, takes the prefix and S-24's words; walkthrough row Y2, already in §4, follows it.
~~~

7. §2, H-b, Inputs.
   Source: architect 5; ADV-2026-12-07-11 item 4; ADV-2026-12-07-13 item 9.
   Old:
~~~text
- *Inputs:* `dataset_handle`, `style_doc`, `scope`, `filter_active`, `summary_digest` and the cancel key. It takes no destination and no typed value.
~~~
   New:
~~~text
- *Inputs:* `dataset_handle`, `style_doc`, `scope`, `filter_active` and `summary_digest`. It takes no destination, no typed value and no cancel key (step 4).
~~~

8. §2, H-b step 1 and H-c: the shared inner function takes the picker's answer. One item, because both carry the one ruling.
   Source: ADV-2026-12-07-11 item 9; ADV-2026-12-07-13 item 3.
   Old (H-b step 1):
~~~text
If the picker is dismissed, the result is `PickerCancelled` and nothing more happens.
~~~
   New:
~~~text
The command passes the picker's answer, as `Option<PathBuf>`, to the inner function it shares with H-c, and only passes it on: every later step is in that function. If the picker is dismissed, the answer is `None`; the inner function returns `PickerCancelled` with no grant, no audit line and no file, and nothing more happens (test R7).
~~~
   Old (H-c):
~~~text
- It takes `destination` in place of step 1. Every later step runs through one inner function shared with H-b, so the seam cannot skip step 2, step 3 or step 6's withheld answer (block-on-sight 4).
~~~
   New:
~~~text
- It takes `destination` in place of step 1, and passes it to the inner function shared with H-b as the picker's answer, `Some(PathBuf::from(destination))`; it only passes it on. Every later step runs through that inner function, so the seam cannot skip step 2, step 3 or step 6's withheld answer (block-on-sight 4).
~~~

9. §2, H-b, step 4.
   Source: architect 6; ADV-2026-12-07-11 item 4; ADV-2026-12-07-13 items 1 (S-18) and 9.
   Old:
~~~text
  4. Pin with progress and cancel (`ensure_pinned_with_progress`, `with_registered_cancel`), then `preflight`.
~~~
   New:
~~~text
  4. Pin with progress (`ensure_pinned_with_progress`), then `preflight`. Steps 2 to 6 run under one `CancelToken`, registered in `RunningPublishes` by `run_exclusive` under the host-made key `prepare_cancel_key(dataset_handle)`. The export command takes no key: the page's Cancel computes `prepareCancelKey(datasetHandle)` as it does today and passes it to `binding_publish_cancel`. Every progress event of steps 4 and 6 carries that key. Step 6 runs with that token, as `execute_with_progress` runs with its token today. A second export of the same dataset while one runs gets the new outcome `ExportRunning` (name proposed), and the page shows S-18: it runs nothing and leaves the running token registered. New test R11, `publish.rs` tests · `a_second_export_of_a_running_dataset_runs_nothing_and_leaves_the_running_token`; red-first: does not compile; mutation: register with `with_registered_cancel`.
~~~

10. §2, H-b, step 5.
    Source: architect 1.
    Old:
~~~text
5. Mint the grant on the host side, with `EXPORT_GRANT_LIFETIME` (§7).
~~~
    New:
~~~text
5. Mint the grant on the host side, scoped `DestinationScope::exact` to the destination step 2 resolved and to nothing else, with `EXPORT_GRANT_LIFETIME` (§7).
~~~

11. §2, H-b, step 6: a picked name that begins or ends with white space.
    Source: reviewer E, as ADV-2026-12-07-11 item 5 changes it; ADV-2026-12-07-13 items 2 and 10.
    Old:
~~~text
     - Any other boundary result is mapped as today.
~~~
    New:
~~~text
     - Any other boundary result is mapped as today.
     - **Digests equal, refused all the same (gap D-6, §5):** `approval::check` compares the trimmed answer with the untrimmed `prompt.confirmation_phrase`. So a picked folder whose name begins or ends with white space, as `str::trim` has it (a space among it), never matches, even when the digests are equal. No check is added before the approval for this case: ADV-2026-12-07-11 item 5 reads the human's item 3 as exempting the taken name alone (paraphrase). It goes through the boundary as any refused approval does. The pair of records is written with outcome `refused`, kind `ApprovalRefused` and the route `"shell-picker"`, and nothing is written to the destination. The host noted at step 3 that the digests were equal. It maps the refusal to the new outcome `NameRefused` (name proposed), not to `SummaryChanged`, and the page shows S-23 (tests R12 and P8). The host never shows the kernel's `ApprovalRefused` display text for a `"shell-picker"` approval. This piece does not change the kernel's check.
~~~

12. §2, H-b, what the checks prove, with the sentence that follows.
    Source: architect 2; ADV-2026-12-07-13 item 8.
    Old:
~~~text
- *What the check now proves:* the destination executed is the one picked, and the export matches the digest that the page returned. It no longer proves that a person typed anything.
~~~
    New:
~~~text
- *What the checks now prove:* the grant, scoped exactly to the destination resolved from the picker's answer (step 5), and the approval's answer, that destination's final component (step 6), together show that the destination executed is the one picked; the approval's answer is given only when the export matches the digest that the page returned. They no longer prove that a person typed anything.
~~~

13. §2, H-e, `AuditLog::path()`'s callers.
    Source: architect 13.
    Old:
~~~text
That accessor gains a product caller, the export command's success Details,
~~~
    New:
~~~text
That accessor, whose one product caller today is `boundary::execute`, gains a second, the export command's success Details,
~~~

14. §2, H-e, `display_path()`.
    Source: architect 16.
    Old:
~~~text
`AuditLog::display_path()` is not used, because it normalizes to forward slashes.
~~~
    New:
~~~text
`AuditLog::display_path()` is not used, because it normalizes to forward slashes and replaces the home folder with a token (`normalize_destination`).
~~~

15. §2, the page, what goes, `client.ts`.
    Source: reviewer Q.
    Old:
~~~text
- In `client.ts`: `publishExecute`.
~~~
    New:
~~~text
- In `client.ts`: `publishPrepare`, `publishExecute` and `publishPrepareWithDestination`.
~~~

16. §2, the page, what changes: the panel's refusals, and when the page takes the summary again.
    Source: architect 6 (S-18); ADV-2026-12-07-11 items 5 (S-23) and 12 (the added bullets); ADV-2026-12-07-13 item 11; ADV-2026-12-07-14 item 1; ADV-2026-12-07-15, G3 item 1. One item, because all of them touch this line.
    Old:
~~~text
- The panel's new states settle `NameTaken` (S-6) and `SummaryChanged` (S-8) as refusals. The user clears them by clicking Export again; the panel never re-calls by itself.
~~~
    New:
~~~text
- The panel's new states settle `NameTaken` (S-6), `SummaryChanged` (S-8), `ExportRunning` (S-18) and `NameRefused` (S-23) as refusals. The user clears them by clicking Export again; the panel never re-calls by itself.
- **When the page takes the summary again** (ADV-2026-12-07-11 item 12; ADV-2026-12-07-14 item 1).
  - While the Export section is open, the page calls `publishSummary` when the section opens, and again whenever one of the summary's four inputs changes: the dataset handle, the style, the row-scope choice or the filter flag. Under Current view the summary also follows the map, as below.
  - Under Current view, a change of the view-box store, heard by the panel's `subscribeViewBox` listener, withdraws the shown summary and disables the Export button at once, on that change, before any wait ends.
  - The same listener arms one trailing wait, `debounce(…, VIEWPORT_QUERY_MIN_INTERVAL_MS)`: `debounce` from `streaming/debounce.ts`, and the interval the map's viewport requests already use, from `streaming/viewportStreamManager.ts`. Each further change restarts it. When the wait ends, the panel reads the settled box from `getViewBox()` and asks for the summary on it.
  - The wait lives in `PublishPanel.tsx`, which already takes `subscribeViewBox` and `getViewBox`. It needs no new prop, and `candidateArmSession.ts` is not touched. It is the only wait this piece adds. No bound is claimed and nothing is measured.
  - At a width or height of 0 the map shows no area but the canvas reports nothing, so the store keeps the box from before: the summary is not withdrawn, and Current view sends that box, as it does today (the doc of `PublishPanelProps.getViewBox` in `frontends/shell/src/publish/PublishPanel.tsx`).
  - It stages the scope (`stageScope`) with each summary it asks for.
  - The page keys each summary by the inputs it was asked for; under Current view the box is among them. The Export section shows a summary, and enables the Export button, only while that key equals the key of the current inputs, the box from `getViewBox()` among them under Current view. So from an input change or a move of the map until the summary for the current inputs arrives, the earlier summary is withdrawn and the button is disabled. An answer for inputs that are no longer current is never shown and never enables the button.
  - At the click, `checkStagedScope` runs against the scope staged with the shown summary, before `publishExport` is called; a refusal there shows S-22. `publishExport` is sent the inputs the shown summary was asked for, with its digest. Under Current view the box sent is the shown summary's, which its row scope names in S-24's words.
  - One predicate of the panel (its name the worker's choice) holds the key comparison; P7 pins it.
~~~

17. §2, the page, what changes: the Console registry's rows and their effect texts.
    Source: reviewer P as ADV-2026-12-07-11 item 7 changes it; ADV-2026-12-07-13 items 1 and 6.
    Old:
~~~text
- `surfaceRegistry.ts`: the rows for `_prepare`, `_execute` and `_prepare_e2e_destination` go. Class B rows for `_summary`, `_export` and `_export_e2e_destination` come in.
~~~
    New:
~~~text
- `surfaceRegistry.ts`: the rows for `_prepare`, `_execute` and `_prepare_e2e_destination` go. Class B rows for `_summary`, `_export` and `_export_e2e_destination` come in, with the `effect` texts S-19, S-20 and S-21. The `binding_publish_cancel` row stays; its `effect` text becomes S-25, because every export now runs under the host-made key of H-b step 4 and not under an attempt id.
~~~

18. §2, the page, what changes (added): the run an export reports; and §4, what holds the old behaviour. One item, because both carry the one seam.
    Source: ADV-2026-12-07-14 item 2 (the architect's proposed item, verbatim from the revised report).
    Old (§2, the page, what changes):
~~~text
- `e2e-test-surface.ts`: the `publishPrepare`, `publishPrepareWithDestination` and `publishExecute` hooks become `publishSummary` and `publishExportWithDestination`.
~~~
    New:
~~~text
- `e2e-test-surface.ts`: the `publishPrepare`, `publishPrepareWithDestination` and `publishExecute` hooks become `publishSummary` and `publishExportWithDestination`.
- a run is reported to `onExportRunning` at the Export click alone, never for `publishSummary`. `ExportRunEnd` carries the export command's outcome. `lateCancelOutcome` shows the statement when that outcome is a finished bundle, as it does today for an execute. `feature/OpenDuringExportAsk.tsx`, `App.tsx` and `App.table.test.tsx` join §4's list. The statement keeps the human's words unchanged (ADV-2026-12-07-14 item 2). Test P9.
~~~
    Old (§4, what holds the old behaviour):
~~~text
  - `frontends/shell/src/App.command.test.tsx`, `App.layout.test.tsx` and `App.selection.test.tsx` (the `publishPrepare` mocks);
~~~
    New:
~~~text
  - `frontends/shell/src/App.command.test.tsx`, `App.layout.test.tsx` and `App.selection.test.tsx` (the `publishPrepare` mocks);
  - `frontends/shell/src/feature/OpenDuringExportAsk.tsx` (`lateCancelOutcome` reads `ExportRunEnd`'s phase), `frontends/shell/src/App.tsx` (`handleExportRunning`) and `frontends/shell/src/App.table.test.tsx` (it ends a run with an `"unknown-attempt"` outcome, which H-f removes);
~~~

19. §2, Platform (R3 Portability).
    Source: architect 14.
    Old:
~~~text
macOS and Linux get no claim; their picker and replace-prompt behaviour is gap D-1.
~~~
    New:
~~~text
Owning boundary: native integration and packaging, `frontends/shell/src-tauri` (the picker) and `frontends/shell/src` (the page). Grades: Windows 10 22H2 with WebView2 supported, by §4's tests and the operator's row G12; macOS and Linux unavailable, because the shell is not built there (`KNOWN-LIMITATIONS.md` item 1), so no test runs and no claim is made there. Their picker is gap D-4; the replace prompt, on any platform, is gap D-1. The deferral is recorded in D-4 and in KNOWN-LIMITATIONS item 1, which this piece does not change.
~~~

20. §2, the eleven items table, row 10.
    Source: ADV-2026-12-07-11 item 10.
    Old:
~~~text
words from ADV-2026-12-06-41 item 1 with the one replacement of ADV-2026-12-06-43 item 3, copied by the custodian's script
~~~
    New:
~~~text
words from ADV-2026-12-06-41 item 1 with the one replacement of ADV-2026-12-06-43 item 3 and the one sentence of ADV-2026-12-07-11 item 10, copied by the custodian's script
~~~

21. §4, row K3, mutation.
    Source: reviewer L.
    Old:
~~~text
add `if req.destination.exists() { return Err(DestinationExists) }` in `preflight_pinless_parts`
~~~
    New:
~~~text
add `if req.destination.exists() { return Err(PublishError::DestinationExists { path: req.destination.display().to_string() }); }` in `preflight_pinless_parts`
~~~

22. §4, row R1, mutation.
    Source: reviewer I.
    Old:
~~~text
| call `grants.add` in the summary |
~~~
    New:
~~~text
| the summary creates its host-made destination (`std::fs::create_dir_all`); the grant clause is structural: the summary's inner function takes no `GrantSet` |
~~~

23. §4, row R6.
    Source: architect 10.
    Old:
~~~text
(the boundary is given a destination other than the picked one, and refuses with `ApprovalRefused`)
~~~
    New:
~~~text
(the picked destination's final component is `parcels`; the boundary is given a destination in another folder whose final component is `other`, with a grant minted `DestinationScope::exact` for it, and refuses with `ApprovalRefused`)
~~~

24. §4, row R7.
    Source: reviewer G; ADV-2026-12-07-11 item 9.
    Old:
~~~text
| R7 | same · `a_dismissed_picker_after_a_success_exports_nothing` | does not compile | the picker-cancel arm falls back to the last destination |
~~~
    New:
~~~text
| R7 | same · `a_dismissed_picker_exports_nothing` (the shared inner function takes the picker's answer as `Option<PathBuf>`; `None` returns `PickerCancelled` with no grant, no audit line and no file) | does not compile | the `None` arm continues with `PathBuf::from(&default_name)` |
~~~

25. §4, a new row R12, after R10.
    Source: ADV-2026-12-07-13 item 2.
    Old:
~~~text
| R10 | same · `a_changed_summary_leaves_the_refused_pair_with_the_picker_route` (exactly two audit lines added; the outcome is `refused`, `ApprovalRefused`, `shell-picker`; the grant is consumed) | does not compile | return `SummaryChanged` at step 3, before the grant (no pair is written) |
~~~
    New:
~~~text
| R10 | same · `a_changed_summary_leaves_the_refused_pair_with_the_picker_route` (exactly two audit lines added; the outcome is `refused`, `ApprovalRefused`, `shell-picker`; the grant is consumed) | does not compile | return `SummaryChanged` at step 3, before the grant (no pair is written) |
| R12 | same · `a_picked_name_with_a_leading_space_is_refused_with_the_picker_pair` (the picked final component is ` parcels`; equal digests; outcome `NameRefused`; exactly two audit lines added, `refused`, `ApprovalRefused`, `shell-picker`; the destination does not exist) | does not compile | map the refusal to `SummaryChanged` whatever step 3 found |
~~~

26. §4, row P5, mutation.
    Source: reviewer J.
    Old:
~~~text
| re-render `<PublishDialog>` in the panel |
~~~
    New:
~~~text
| render an `<input className="publish-dialog-phrase">` in `PublishControls` |
~~~

27. §4, new rows P7, P8 and P9, after P6.
    Source: ADV-2026-12-07-11 item 12 and ADV-2026-12-07-14 item 1 (P7); ADV-2026-12-07-13 item 2 (P8); ADV-2026-12-07-14 item 2 (P9). One item, because all three follow this row.
    Old:
~~~text
| P6 | same · the success view's Details carry the style hash, the grantor, the source hash and the audit path | fails | omit the audit path |
~~~
    New:
~~~text
| P6 | same · the success view's Details carry the style hash, the grantor, the source hash and the audit path | fails | omit the audit path |
| P7 | same · a summary of an earlier state never enables Export: with the shown summary's inputs key unequal to the current inputs key, among the cases one where under Current view the view box alone differs, `PublishControls` renders no summary and the Export button disabled; with the keys equal, the summary and an enabled button | fails: no such predicate | the key leaves out the view box |
| P8 | same · after `NameRefused`, `publishExport` was called exactly once and S-23 is shown, not S-8 | fails | settle `NameRefused` as `SummaryChanged` |
| P9 | `frontends/shell/src/App.selection.test.tsx` · a summary call reports no run: with the Export section open and `publishSummary` answered, an open of another file shows no open-during-export ask (`open-during-export-ask`); with a `publishExport` still pending after the Export click, the same open shows it | fails: no `publishSummary` | report a run to `onExportRunning` from the summary call |
~~~

28. §4, row E-APPROVED′, mutation.
    Source: architect 9.
    Old:
~~~text
the seam builds the old `ShellApproval`
~~~
    New:
~~~text
`ShellPickerApproval::route` returns `ApprovalRoute::ShellDialog`
~~~

29. §4, row E-CHANGED′.
    Source: reviewer H.
    Old:
~~~text
| E-CHANGED′ (new; the summary is taken, then the filter is changed, then the export is called with the old digest) | same | the step is absent | skip the digest comparison (the destination appears) |
~~~
    New:
~~~text
| E-CHANGED′ (new; the summary is taken and its digest kept, then the style is changed — a change `checkStagedScope` does not watch — then `publishExportWithDestination` is called with the kept digest) | same | the step is absent | skip the digest comparison (the destination appears) |
~~~

30. §4, Removed tests.
    Source: architect 7.
    Old:
~~~text
- the `publish.rs` tests of `PendingAttempts`, the TTL and `execute(typed_phrase)`.
~~~
    New:
~~~text
- the `publish.rs` tests whose property goes with the piece: `PendingAttempts`'s single use and prune, `PENDING_ATTEMPT_TTL`, a phrase that does not match, and `ExecuteOutcome::UnknownAttempt`, each named in the PR body. Every other `publish.rs` test that calls `prepare`, `prepare_with_progress`, `execute` or `execute_with_progress` is re-pointed to the shared inner function and keeps its assertion, among them `seventy_sequential_prepare_execute_cycles_never_hit_the_grant_ceiling`, `a_concurrent_prepare_is_not_held_behind_a_running_publishs_grant_lock`, `a_grant_added_while_a_publish_runs_survives_that_publishs_consumption`, `execute_with_progress_emits_every_phase_reached_stamped_with_the_right_attempt_id` (stamped with step 4's key), `an_execute_time_publish_refusal_carries_its_typed_code_and_a_permission_refusal_does_not`, `a_publish_whose_styled_column_holds_a_path_is_refused_by_the_redaction_scan_and_nothing_reaches_the_destination` and `exit_requested_cancels_a_running_publish_and_its_staging_directory_is_removed`. `a_successful_publish_is_audited_with_the_shell_dialog_route_and_a_fresh_log_per_attempt` becomes R5. `a_second_execute_under_a_running_attempt_id_is_unknown_and_leaves_the_running_token_registered` becomes R11.
~~~

31. §4, what holds the old behaviour: two kernel doc comments.
    Source: architect 15.
    Old:
~~~text
  - `frontends/shell/src/console/recorder.ts` (a doc comment naming `binding_publish_execute`);
~~~
    New:
~~~text
  - `frontends/shell/src/console/recorder.ts` (a doc comment naming `binding_publish_execute`);
  - `kernel/src/permission/grant.rs` (the pruning doc names `binding_publish_prepare`) and `kernel/src/publish/ceilings.rs` (a doc comment names `binding_publish_prepare`);
~~~

32. §4, KNOWN-LIMITATIONS.
    Source: reviewer M.
    Old:
~~~text
items 5, 8, 42, 58 and 66 name the approval dialog
~~~
    New:
~~~text
items 5, 8, 42, 59 and 66 name the approval dialog
~~~

33. §4, documents: the docs-lane lead.
    Source: reviewer O.
    Old:
~~~text
  - `docs/02_Architecture.md` and `docs/adr/ADR-026-…`: a lead for the docs lane after the piece merges (ADV-2026-12-06-41 item 10). An ADR is only ever appended to.
~~~
    New:
~~~text
  - `docs/02_Architecture.md`, `docs/adr/ADR-026-…`, ADR-020's Consequences bullet on `commands::binding_publish_prepare_e2e_destination`, and `docs/README.md`'s ADR-024 index line: a lead for the docs lane after the piece merges (ADV-2026-12-06-41 item 10). An ADR is only ever appended to.
~~~

34. §5, invalidator 3 (added).
    Source: reviewer S.
    It is observed at walkthrough rows G1 to G6 and G12 at the sitting; if it is observed after the merge, the piece stays in no release and the human is told.

35. §5, declared gaps: D-6.
    Source: ADV-2026-12-07-11 item 5; ADV-2026-12-07-13 items 2 and 10.
    Old:
~~~text
reads the heading of ADV-2026-12-06-41 item 6 as the refusal on the digest (paraphrase).
~~~
    New:
~~~text
reads the heading of ADV-2026-12-06-41 item 6 as the refusal on the digest (paraphrase).
- **D-6. A picked name that begins or ends with white space, as the kernel's trim has it** (ADV-2026-12-07-11 item 5).
  - `approval::check` compares `given.answer().trim()` with the untrimmed `prompt.confirmation_phrase`. `str::trim` removes white space as Unicode's White_Space property has it, a space among it. So the picker approval of a folder whose name begins or ends with such white space never holds.
  - The export is refused after the pick, through the boundary, with the refused pair (`refused`, `ApprovalRefused`, `"shell-picker"`). Nothing is written to the destination. The page shows S-23, and the CLI reader shows S-17. No check is added before the approval (H-b step 6). Tests R12 and P8 pin it.
  - The fault stands today on the typed path. This piece does not change the kernel's check. Its fix is a proposed node with no slot, in the kernel lane: a lead, not this piece.
  - Whether the Windows Save picker returns such a name is not stated: no test this repository can run reaches the picker (D-2).
~~~

36. §7, Budget: product lines removed (a declaration before code, ADV-2026-12-07-11 item 6).
    Source: reviewer F; ADV-2026-12-07-11 item 6.
    Old:
~~~text
  - product lines removed: 350 to 700;
~~~
    New:
~~~text
  - product lines removed: 950 to 1600 (from 947, the whole items §2 removes, counted by script at a1d6124e);
~~~

37. §7, Budget: test lines added (a declaration before code, ADV-2026-12-07-13 item 7).
    Source: ADV-2026-12-07-13 item 7; ADV-2026-12-07-14 item 2 (P9).
    Old:
~~~text
  - test lines added: 300 to 600;
~~~
    New:
~~~text
  - test lines added: 300 to 850 (the architect's estimate: R11, R12, P7, P8 and P9 add about 190 to 250 lines to the 600 declared before this amendment);
~~~

38. §7, Budget: files touched (a declaration before code, ADV-2026-12-07-11 item 6; ADV-2026-12-07-14 item 3).
    Source: ADV-2026-12-07-11 item 6; ADV-2026-12-07-13 items 5 and 6; ADV-2026-12-07-14 item 3.
    - Joining §4's list: the two kernel doc files of this amendment's item 31, and the three files of item 18 (`feature/OpenDuringExportAsk.tsx`, `App.tsx` and `App.table.test.tsx`).
    - The wait of item 16 lives in `PublishPanel.tsx` and adds no file. `App.tsx` joins through item 18 alone and counts once.
    - S-24 and S-25 touch no file the form does not already touch: `publish.rs`, `e2e/export-view.mjs`, `MANUAL-WALKTHROUGH.md` and `surfaceRegistry.ts`.
    Old:
~~~text
  - files touched: at most 40.
~~~
    New:
~~~text
  - files touched: at most 48.
~~~

39. §8, item 9: the registry's effect texts.
    Source: ADV-2026-12-07-14 item 4.
    Old:
~~~text
9. Any user-visible string added or changed that is not a marked P6 placeholder.
~~~
    New:
~~~text
9. Any user-visible string added or changed that is not a marked P6 placeholder. This item does not read on the Console registry's `effect` texts: S-19, S-20, S-21 and S-25 take the registry's unmarked form, as every row there has today, and are listed for the human's sight at the sitting with the other strings (ADV-2026-12-07-14 item 4).
~~~

40. §8, item 14, and a new item 15.
    Source: architect 4; ADV-2026-12-07-11 item 10. One item, because both touch item 14.
    Old:
~~~text
14. The ADR-024 note differing from the fence of ADV-2026-12-06-41 item 1 with the one replacement of ADV-2026-12-06-43 item 3, or any change above its heading.
~~~
    New:
~~~text
14. The ADR-024 note differing from the fence of ADV-2026-12-06-41 item 1 with the one replacement of ADV-2026-12-06-43 item 3 and the one sentence ADV-2026-12-07-11 item 10 adds, or any change above its heading.
15. An export grant minted with any scope other than `DestinationScope::exact` of the destination step 2 resolved.
~~~

41. §9, the clause checks: the note's added sentence and the new strings.
    Source: ADV-2026-12-07-11 item 10; ADV-2026-12-07-13 item 1. One item, because both follow this line.
    Old:
~~~text
  - Each gate checks each clause of the ADR-024 note against the code that lands and against the human's eleven items, and says so (ADV-2026-12-06-41 item 1).
~~~
    New:
~~~text
  - Each gate checks each clause of the ADR-024 note against the code that lands and against the human's eleven items, and says so (ADV-2026-12-06-41 item 1).
  - Each gate checks the sentence ADV-2026-12-07-11 item 10 adds to the note, clause by clause, against the code that lands and against how the dialog was drawn (`PublishDialog.tsx`, which drew the `PublishPromptData` the host composed), and says so (ADV-2026-12-07-11 item 10).
  - Each gate checks each clause of S-18 to S-25 against the code that lands, and says so. A clause found untrue goes to the advisor (ADV-2026-12-07-13 item 1).
~~~

42. §9, posture point 2.
    Source: architect 3; ADV-2026-12-07-11 item 8.
    Old:
~~~text
2. The approval's check proves that the destination executed is the destination picked.
~~~
    New:
~~~text
2. The boundary's checks show that the destination executed is the destination picked: the grant is scoped exactly to the picked destination, and the approval's answer is that destination's final component.
~~~

43. §9, posture (a): the merge waits for the human's answer on docs/09's sentence.
    Source: ADV-2026-12-07-11 item 11; ADV-2026-12-07-13 item 4.
    Old:
~~~text
Either answer goes to the human.
~~~
    New:
~~~text
Either answer goes to the human. ADV-2026-12-07-12 is the advisor's draft of the human's words on that sentence. The merge waits for the human's answer to it; the form gates' narrow reads and the code do not.
~~~

44. Strings, S-9.
    Source: reviewer R.
    Old:
~~~text
- **S-9** (executing phase and its cancel, moved to export wording): Exporting… · Cancel export · Cancelling
~~~
    New:
~~~text
- **S-9** (executing phase and its cancel, moved to export wording): Exporting… · Cancel export · Cancelling (the last kept unchanged; verbatim, `frontends/shell/src/publish/PublishPanel.tsx`, `PublishControls`: `Cancelling`)
~~~

45. Strings: S-17 replaced; S-18 to S-25 added; the marks.
    Source: ADV-2026-12-07-11 items 5 (S-17, S-23) and 7 (numbered once); ADV-2026-12-07-13 items 1 (the words of S-18, S-21 to S-25), 5 (S-24) and 6 (S-25); ADV-2026-12-07-14 items 4 (the marks) and 5 (the words of S-19 and S-20); reviewer P as ADV-2026-12-07-11 item 7 changes it; architect 6 (S-18). One item, because all of them touch this place in the list.
    The S-17 words are byte-copied from the fence of ADV-2026-12-07-11 item 5. The S-19 and S-20 words are byte-copied from the fences of ADV-2026-12-07-14 item 5, which replace those of ADV-2026-12-07-13. The words of S-18 and S-21 to S-25 are byte-copied from the fences of ADV-2026-12-07-13 item 1. None of them is the human's words or in force; each stays a placeholder until the human's sitting.
    Old:
~~~text
- **S-17** (the CLI reader's refused reason for a `"shell-picker"` record with `ApprovalRefused`; the fence of ADV-2026-12-06-43 item 1, by item 4; its second half covers test R6's case, a destination other than the picked one): the approval from the app's Save picker did not hold for this export (it no longer matched what was shown, or its destination was not the one picked)
~~~
    New:
~~~text
- **S-17** (the CLI reader's refused reason for a `"shell-picker"` record with `ApprovalRefused`; the fence of ADV-2026-12-07-11 item 5, which replaces the fence of ADV-2026-12-06-43 item 1; its second clause covers test R6's case, a destination other than the picked one, and its third gap D-6): the approval from the app's Save picker did not hold for this export (it no longer matched what was shown, its destination was not the one picked, or the folder's name began or ended with a space)
- **S-18** (the page's refusal of a second export of the same dataset while one runs; shown in the Export section when the host answers `ExportRunning`): An export of this dataset is already running, so nothing was started. Wait for it to finish, or cancel it, then choose Export interactive map… again.
- **S-19** (the Console's `effect` text for the class B row `binding_publish_summary` in `surfaceRegistry.ts`; shown in each Console entry that command records): reads what an export would hold and returns the host's summary of it, with a digest the host makes. It mints no grant, pins nothing, opens no audit log and writes no file (ADR-024).
- **S-20** (the Console's `effect` text for the class B row `binding_publish_export` in `surfaceRegistry.ts`; shown in each Console entry that command records): opens the native OS Save picker host-side, refuses a name that is already taken before any grant or audit record, mints a single-use, TTL-bounded PublishGrant for exactly the picked destination from facts the host itself holds, and runs the permission boundary, where the approval's answer is the picked destination's name and is withheld when the export no longer matches the summary's digest (ADR-024).
- **S-21** (the Console's `effect` text for the class B row `binding_publish_export_e2e_destination` in `surfaceRegistry.ts`; shown in each Console entry that command records, in debug builds only, where the command exists): dev-only E2E test seam, compiled out of every release build (#[cfg(debug_assertions)] on both its definition and its handler registration): mirrors binding_publish_export but accepts a destination string directly, standing in for the native Save picker and for the approving click, which no CDP-driven E2E suite can reach; the grant is still minted host-side from that destination.
- **S-22** (the page's refusal when the scope changed, `scopeChangedOutcome` in `PublishPanel.tsx`: today's sentence but for its two clauses on preparing, which name a Prepare step that will not exist; `SCOPE_CHANGE_WORDS` are kept and fill `${what}` as today; shown in the Export section when `checkStagedScope` refuses at the Export click): The export was not run, because ${what} changed after the summary was shown. Nothing was written. Check the summary, then choose Export interactive map… again.
- **S-23** (the page's refusal of gap D-6, a picked folder whose name begins or ends with a space; shown in the Export section when the host answers `NameRefused`): Not exported: the folder's name begins or ends with a space, and an export to such a name cannot be approved. No folder was written. Choose Export interactive map… again and pick a name without one.
- **S-24** (the host's row-scope sentence for Current view, `PublishScope::row_scope_sentence`'s `ViewportBbox` arm in `frontends/shell/src-tauri/src/publish.rs`: today's words but for "when Export interactive map… was clicked"; each `{}` is one of the four numbers, as today; shown as the summary's row scope under Current view; H-a): row scope: the map's extent when this export's summary was taken (xmin {}, ymin {}, xmax {}, ymax {}) — not the whole file
- **S-25** (the Console's `effect` text for the class B row `binding_publish_cancel` in `surfaceRegistry.ts`, in place of today's, which names an attempt id; every export now runs under the host-made key of H-b step 4): cancels the running export under the given key, if one is still running; finding none is not an error.
- **The marks** (ADV-2026-12-07-14 item 4). In the code, S-18, S-22, S-23 and S-24 carry the visible `[P6 placeholder] ` prefix, as the page's placeholders and the host's `FILTER_SCOPE_SENTENCE` carry it today. S-19, S-20, S-21 and S-25 take the registry's unmarked form (§8 item 9).
~~~

### Amendment 2 — 2026-12-07 — a declaration before code, written before any code and before any outcome, on the two narrow reads of Amendment 1, with no class

Made from the two narrow reads of Amendment 1 at main 10ea1176: the architect's (gate-log row 1042, `state/consults/gates/2026-12-07-g3-export-of-a-new-local-folder-amendment-1-narrow-read-architect.md`) and the reviewer's (row 1043, `state/consults/gates/2026-12-07-g3-export-of-a-new-local-folder-amendment-1-narrow-read-reviewer.md`), with the choices of ADV-2026-12-07-16 (`state/directives/2026-12-07-advisor-ruling-adv-2026-12-07-16-g3-amendment-2-before-code-the-reviewers-words-the-850-the-ceilings-left-and-pr-363s-and-pr-397s-folders.md`) items 1 to 10. Each Old and New below is copied by script from the report its Source names, and each of the advisor's sentences by script from the ruling. Each Old stands once in the form as it stood before this amendment (counted by script). The places are named by the items of Amendment 1 whose words they change.

1. Item 27, row P9.
   Source: the reviewer's narrow read, R-1; ADV-2026-12-07-16 item 2.
   Old:
~~~text
with the Export section open and `publishSummary` answered, an open of another file shows no open-during-export ask (`open-during-export-ask`);
~~~
   New:
~~~text
with the Export section open, an open of another file while a `publishSummary` call is still pending, and again after it is answered, shows no open-during-export ask (`open-during-export-ask`);
~~~

2. Item 18's second New, §4, "What holds the old behaviour".
   Source: the reviewer's narrow read, R-2, its first pair; ADV-2026-12-07-16 item 3.
   Old:
~~~text
`frontends/shell/src/App.table.test.tsx` (it ends a run with an `"unknown-attempt"` outcome, which H-f removes);
~~~
   New:
~~~text
`frontends/shell/src/App.table.test.tsx` (it ends a run with an `"unknown-attempt"` outcome, which H-f removes); `frontends/shell/e2e/exportElapsed.mjs` (`initTtl` reads the `PENDING_ATTEMPT_TTL` line H-f removes and stops the suite as a harness failure when it cannot; `verdict` reads `"unknown-attempt"`; `publish.mjs` and `selection.mjs` import it) and `frontends/shell/e2e/exportElapsed.test.mjs` (run by `npm run verify`, so by CI);
~~~

3. Item 30's New, §4, "Removed tests".
   Source: the reviewer's narrow read, R-2, its second pair; ADV-2026-12-07-16 item 3.
   Old:
~~~text
`a_second_execute_under_a_running_attempt_id_is_unknown_and_leaves_the_running_token_registered` becomes R11.
~~~
   New:
~~~text
`a_second_execute_under_a_running_attempt_id_is_unknown_and_leaves_the_running_token_registered` becomes R11. In `frontends/shell/e2e/exportElapsed.test.mjs`, T1 (the `PENDING_ATTEMPT_TTL` line read from `publish.rs`) goes with the TTL, and T2 and T3 (the verdict on an `unknown-attempt` outcome) go with `ExecuteOutcome::UnknownAttempt`; each is named in the PR body.
~~~

4. §4: what is left of the two files (added).
   Source: ADV-2026-12-07-16 item 3, the advisor's words, byte-copied.
~~~text
After T1 to T3 go, what is left of `frontends/shell/e2e/exportElapsed.mjs` and of its test is kept or removed as the code needs, and the PR body says which. If `verdict` goes, T4 goes with it. If the test file goes whole, the `test:export-elapsed` line and its entry in the `verify` line go from the `scripts` of `frontends/shell/package.json`, and nothing else in that file changes; the file then counts among the files touched.
~~~
   Also in ADV-2026-12-07-16 item 3 (paraphrase; the ruling is what counts): no dependency line and no lockfile changes; if the code needs more of that file than the item says, it stops and the matter goes to the advisor; both build gates say in one line what `npm run verify` no longer runs, and why; the files ceiling stays at 48.

5. Item 16, the size-0 bullet.
   Source: the reviewer's narrow read, R-3; ADV-2026-12-07-16 item 4.
   Old:
~~~text
  - At a width or height of 0 the map shows no area but the canvas reports nothing, so the store keeps the box from before: the summary is not withdrawn, and Current view sends that box, as it does today (the doc of `PublishPanelProps.getViewBox` in `frontends/shell/src/publish/PublishPanel.tsx`).
~~~
   New:
~~~text
  - At a width or height of 0 the map shows no area, and the store follows the canvas as the doc of `PublishPanelProps.getViewBox` in `frontends/shell/src/publish/PublishPanel.tsx` has it: after a resize to 0 the canvas reports nothing, so the store keeps the box from before, the summary is not withdrawn and Current view sends that box, as it does today; after a fit at size 0 the store holds a box computed for 1 px, which the summary follows as it follows any change of the store.
~~~

6. Item 2, §1, Strings.
   Source: the reviewer's narrow read, R-4; ADV-2026-12-07-16 item 5.
   Old:
~~~text
marked P6 placeholder (S-1 to S-25)
~~~
   New:
~~~text
marked P6 placeholder (S-1 to S-25), but the Console registry's `effect` texts S-19, S-20, S-21 and S-25, which take the registry's unmarked form (§8 item 9),
~~~

7. Item 29, row E-CHANGED′.
   Source: the reviewer's narrow read, R-5; ADV-2026-12-07-16 item 7.
   Old:
~~~text
then `publishExportWithDestination` is called with the kept digest)
~~~
   New:
~~~text
then `publishExportWithDestination` is called with the kept digest; the hook sends the page's current inputs with the digest it is given)
~~~

8. Item 37's Source line (§7, test lines added: 850, confirmed).
   Source: the architect's narrow read, N-1; ADV-2026-12-07-16 item 6.
   Old:
~~~text
    Source: ADV-2026-12-07-13 item 7; ADV-2026-12-07-14 item 2 (P9).
~~~
   New:
~~~text
    Source: ADV-2026-12-07-13 item 7 (the architect's estimate for R11, R12, P7 and P8, to 800); the further 50 lines for P9 are the architect's, as a consequence of ADV-2026-12-07-14 item 2, which takes the row and names no ceiling.
~~~

9. Amendment 1's opening paragraph, the places it touches.
   Source: the architect's narrow read, N-5; ADV-2026-12-07-16 item 7.
   Old:
~~~text
It touches §1, §2 (K-c, H-a, H-b, H-c, H-e, the page, Platform, the items table), §4, §5, §7, §8, §9 and the strings list, and invalidates nothing.
~~~
   New:
~~~text
It touches the Header (Made from), §1, §2 (K-c, H-a, H-b, H-c, H-e, the page, Platform, the items table), §4, §5, §7, §8, §9 and the strings list, and invalidates nothing.
~~~

10. §7, Budget: the two ceilings (added).
   Source: ADV-2026-12-07-16 item 8, the advisor's words, byte-copied.
~~~text
The ceilings for product lines added (250 to 450) and for test lines removed (236 to 500) are left as declared. The reviewer's narrow read of Amendment 1 doubted both before any code (its note R-7). Going over either is class 8, and its amendment names this note.
~~~

11. §4, row R7 (added).
   Source: ADV-2026-12-07-16 item 9, the advisor's words, byte-copied. The reviewer's narrow read of this amendment says whether the sentence is true of the design, and gives its own if it is not (the same item, paraphrase).
~~~text
Row R7's test passes a digest that is not the summary's, so that under the row's mutation the run is refused at the approval and no bundle is written under the test's working folder.
~~~

12. Not taken (ADV-2026-12-07-16 items 3, 4, 5 and 9, paraphrase): the pairs of N-2, N-3 and N-4; the reviewer's nits on row R1's folder, row E-FILTERED′'s mutation and §9's cargo command. The worker names the folder and the mutation in the tests' recorded-mutation comments, and the build gates read them there.

13. What follows (ADV-2026-12-07-16 items 10 and 11, paraphrase): the reviewer alone reads this amendment narrowly, before the code; the architect does not read again. If the reviewer's read holds, the code starts at once, on the held branch the custodian names under the human's rule of 2026-11-23 as ADV-2026-12-06-39 item 7 reads it, or on main if no held branch changes one of the piece's files. The merge, not the code, waits for the human's answer to ADV-2026-12-07-12.

### Amendment 3 — 2026-12-10 — the custodian's: the commit the code starts from (ADV-2026-12-07-19 item 5; ADV-2026-12-10-02 item 5)

*Appended before the first code commit of the piece. Nothing above is edited.*

1. **The starting commit** is 5cf18082e38dbfcf8f3bd1fae72b7f3ef4b73f65, the head of PR 365 (branch `cut/colour-by-refill-keeps-the-view`) after its merge of main and its README words. ADV-2026-12-07-19 item 5 (`state/directives/2026-12-07-advisor-ruling-adv-2026-12-07-19-pr-370-part-2s-words-drafted-by-lead-data-g3s-workflow-comment-untouched-g3-after-pr-365s-merge-in-and-pr-365s-way.md`) asks that the header name it; the header is not edited, so this line names it.
2. **The branch** is `cut/g3-export-of-a-new-local-folder`. If the branch of PR 365 gains a later commit before it merges, this branch takes it in by a merge (`state/directives/2026-12-10-advisor-ruling-adv-2026-12-10-02-pr-365-the-reviewers-words-land-e-rk1-joins-the-series-and-g3-starts-from-the-words-commit.md`, item 5).
3. **The code comes in two phases** on that branch: the kernel and the shell host first, then the page, the suites and the documents. §7 counts both together, and the gates read both together.

Read the last amendment first.

Nothing above is edited.

### Amendment 4 — 2026-12-10 — the custodian's: post-result amendment, class 8: phase 1 over its figures, the figures of phase 2, and the one commit before phase 2 declared before its tests are run (ADV-2026-12-10-09; ADV-2026-12-10-10)

*Outcomes of the piece were seen before this was written: phase 1 at 71b7c7e301e54b9c33ebf92e1ae8614b10c63c31, its tests and its recorded mutations. Items 5 and 6 are written before any of their tests or mutations is run. §7 and everything above are not edited.*

1. **The overrun of phase 1** (class 8). The reviewer read phase 1 alone (`state/consults/2026-12-10-g3-export-of-a-new-local-folder-phase-1-read-at-71b7c7e3-reviewer.md`): product 652 added and 1030 removed, tests 866 added and 712 removed, 11 files. Over §7: product added (450), tests added (850), tests removed (500). Its part 3 gives what was not foreseen. Amendment 2 item 10 carries the note that doubted two of these ceilings before any code.
2. **The figures of phase 2 alone** (ADV-2026-12-10-10 item 1, `state/directives/2026-12-10-advisor-ruling-adv-2026-12-10-10-g3-phase-2s-figures-53-files-one-commit-before-phase-2-the-marks-and-the-five-effects.md`), each a ceiling:

   | | Added | Removed |
   |---|---|---|
   | Product | 700 | 1200 |
   | Tests, e2e included | 1250 | 1400 |
   | Documents, counted apart | 220 | 170 |

   - Documents are the Markdown files in the piece's diff. Phase 1 has none.
   - The count is by the reviewer's script r-02-count.mjs (2779 bytes, sha256 bc99f4a3ffcf11a68811552be9e2cf8f56bc3b5065de48498ccc4e973324859f), by the rule of the split in part 2 of its report. Documents are taken out of it by name.
   - Phase 2 is counted from the head of the commit of item 4. Phase 1 is counted again at that head, and the next amendment records both counts and their sum.
   - The worker stops before any figure is passed, and a stop goes to the advisor.
   - **Files: 53 for the piece.** The five above 48 are only files that findings 4 and 5 of the read name. The two Cargo files are among them only if the human approves the draft ADV-2026-12-10-11 (`state/consults/2026-12-10-advisor-draft-adv-2026-12-10-11-for-the-humans-approval-g3-removes-two-unused-crates-from-the-shell-not-the-humans-words.md`). Until then the piece changes no Cargo file.
3. **The worker's departure** in phase 1: it went on after a refused read. Its report is filed with its two answers (`state/consults/2026-12-10-g3-export-of-a-new-local-folder-phase-1-kernel-and-host-worker-report.md`).
4. **One commit before phase 2** (ADV-2026-12-10-10 item 3; ADV-2026-12-10-09 item 4, `state/directives/2026-12-10-advisor-ruling-adv-2026-12-10-09-pr-372-one-words-commit-of-four-pairs-g3-phase-1-read-alone-before-phase-2.md`). It holds:
   - the removals A, B and C of the read's part 3: `with_registered_cancel`, `RunningPublishes::insert` and `ShellPickerApproval::new`;
   - finding 1, removal D: `Authority` and the shared-set fallback go, and the boundary reads a call-local set only;
   - finding 2: the taken-name check also looks at the picked path, `picked.exists()`;
   - findings 6 and 7;
   - the tests and mutations of items 5 and 6.
5. **Two new rows,** in `frontends/shell/src-tauri/src/publish.rs`, each on `export_with_progress`, with no sleep and no retry:

   | Row | Test (name proposed) | What it does | Mutation | Predicted to fail at |
   |---|---|---|---|---|
   | R13, finding 1 | a destination whose folder is replaced during the pin is refused | The source is unpinned. The pin's own progress callback, at its first call, renames the picked folder's parent and puts a link to another folder in its place (a junction on Windows, a symlink elsewhere). Asserted: the outcome is `Refused`; nothing is written in either folder; the audit log holds an intent and an outcome `refused` with the kind `NoGrant` | the fallback put back: with the call-local set empty, the boundary is handed the shared set under its lock | its first assertion, the outcome: the export returns `Success` |
   | R14, finding 2, Windows alone | a taken name picked with a trailing dot is refused before any grant or audit record | A folder `parcels` exists, and the picked name is `parcels.`. Asserted: the outcome is `NameTaken`; no audit log; no grant in the shared set; the folder is as it was | `picked.exists()` deleted from the check | its first assertion, the outcome: `Refused`, with the kernel's text for a destination that exists |

6. **Three mutations of tests that stand,** each applied alone and reverted:
   - **R11,** in the reviewer's words (`state/consults/2026-12-10-g3-export-of-a-new-local-folder-phase-1-read-at-71b7c7e3-reviewer.md`, under the findings): in `run_exclusive`, the three lines that return `None` when `try_insert` fails are replaced by `running.remove(key); let _ = running.try_insert(key.to_string(), cancel.clone());`. Predicted: its first assertion, that the second call must be refused, with the second export returning `Success`. It takes the place of the recorded mutation, which named `with_registered_cancel`.
   - **The older test of the key that is gone after any outcome** moves to `run_exclusive` and keeps its three outcomes and its assertions. Mutation: `running.remove(key)` deleted from `run_exclusive`. Predicted: the assertion that a finished export leaves no entry behind, 1 against 0.
   - **M3, the test of a grant added while a publish runs** (finding 7). Mutation: the removal from the shared set moved to after the boundary. Predicted: its last assertion, that C's grant survived, 0 against 1.
   - A mutation that fails anywhere else, or does not fail, is recorded as it happened and goes to the advisor before phase 2.
7. **A deviation of phase 1:** under its mutation, R3 fails at the outcome. Its row predicted the audit line count.
8. **The marks** (ADV-2026-12-10-10 item 5).
   - A string that the page shows, and whose words the piece adds or changes, carries the visible prefix: S-1 and S-11 now, and S-6, S-8, S-9 and the new labels of S-2 and S-12 in phase 2, beside S-18, S-22, S-23 and S-24.
   - A string that reads on screen byte for byte as main shows it carries none: S-3, S-4, S-10 and S-15, if that is so. The narrow read of item 9 says it for S-3.
   - S-7, S-13 and S-17 carry a code comment alone, because the page shows none of them.
   - With §8 item 9 and the strings section, "marked" reads so: by the visible prefix where the page shows the piece's own words, and by the code comment for those three. The Console's effect texts stay as Amendment 1 has them.
   - S-1 and S-11 take their prefix in the commit of item 4. The sitting's rows name S-7, S-13 and S-17, and the PR body lists every marked string and these three.
9. **Then the reviewer reads that commit narrowly,** with the host's and the kernel's tests run at it, and gives its early word on the posture again. Phase 2 starts when that read holds.
10. **The five effects** of part 6 of the read go to both build gates one by one, as ADV-2026-12-10-10 item 7 has it.
11. **Findings 3 and 10** change nothing. **Findings 5 and 8** go into phase 2.

Read the last amendment first.

### Amendment 5 — 2026-12-10 — the custodian's: a declaration before code on a gate's finding, with no class: one host commit after the page, and phase 1 counted again (ADV-2026-12-10-14)

*Outcomes of the piece were seen before this was written: phase 1, the commit before phase 2 at 66b0a9fb22efe948a275b4c81d51d8f8438c7b2c with its tests and mutations, and the page's part of phase 2. Items 3 and 4 are written before any of their code, tests or mutations exists. Everything above is not edited.*

1. **The commit of Amendment 4 item 4** is 66b0a9fb22efe948a275b4c81d51d8f8438c7b2c (`state/consults/2026-12-10-g3-export-of-a-new-local-folder-the-commit-before-phase-2-worker-report.md`). The reviewer read it narrowly: it holds, with six findings, none of them before phase 2 (`state/consults/2026-12-10-g3-export-of-a-new-local-folder-the-commit-before-phase-2-narrow-read-reviewer.md`). Findings 1, 2 and 4 are taken up here (`state/directives/2026-12-10-advisor-ruling-adv-2026-12-10-14-g3-the-leftover-grant-and-the-dangling-link-in-one-host-commit-amendment-5-first.md`). Findings 3, 5 and 6 change nothing.
2. **Phase 1 counted again** at that commit, from 5cf18082e38dbfcf8f3bd1fae72b7f3ef4b73f65, by the script of Amendment 4 item 2 (the read's part 8): product 650 added and 1089 removed, tests 1005 added and 699 removed, 11 files.
   - Phase 2's count and the sum of both are recorded when phase 2 has its last code commit. The commit of item 3 counts in phase 2.
   - The script splits Rust files only. For the page, a file is test by its name, `*.test.ts` or `*.test.tsx`, and an e2e file by its folder. The script's count for such a file, whole, goes under tests.
3. **One host commit, after the page's part** (ADV-2026-12-10-14 items 1 and 2), in `frontends/shell/src-tauri/src/publish.rs` alone:
   - **Finding 1.** In `export_with_progress` the grant is added to the shared set only if its scope equals the destination that step 2 resolved. Otherwise the call-local set stays empty, and the boundary refuses at its grant step with its two records, as now. R13's present assertions stay as they are.
   - **Finding 2.** The comment above the critical section takes the reviewer's New. The worker checks each clause of it against the code after the fix. A clause that no longer holds goes to the advisor, and the worker rewords nothing alone.
   - **Finding 4.** The taken-name check looks at the resolved path and at the picked one by a call that does not follow a link, `symlink_metadata().is_ok()` in place of `exists()`.
4. **The tests and mutations,** each mutation applied alone and reverted, with no sleep, no retry and no skip:

   | Row | Test | What is asserted | Mutation | Predicted to fail at |
   |---|---|---|---|---|
   | R13, one more assertion | `a_destination_whose_folder_is_replaced_during_the_pin_is_refused` | after its present assertions on the records: the shared set is empty | the condition of finding 1 removed, so that the grant is always added | the new assertion, 1 against 0; every assertion before it passes |
   | R15, new | a name held by a link whose target is gone is refused before any grant or audit record (name proposed) | The link is made at the picked name with `make_link`, and its target is then removed. First, that the case is what it claims: the link is there, and the name does not exist when the link is followed. Then: the outcome is `NameTaken`; no audit log; the shared set is empty; the link is still there | the check put back as it is at 66b0a9fb22efe948a275b4c81d51d8f8438c7b2c, `resolved.exists() \|\| picked.exists()` | the outcome, the first assertion after the two on the case: `Refused` |
   | R14, again, because its line changes | `a_taken_name_picked_with_a_trailing_dot_is_refused_before_any_grant_or_audit_record` | as it stands | the picked path's half deleted from the new check | its first assertion, the outcome: `Refused`, with the kernel's text for a destination that exists |

   - If the link cannot be made on the machine as `make_link` makes it, the worker stops, and it goes to the advisor.
   - A mutation that fails anywhere else, or does not fail, is recorded as it happened and goes to the advisor before the build gates.
5. **§8 item 15, as it happened.** Phase 1's worker, and the worker of the commit before phase 2, answered it as met. Finding 1 shows that it was not met in one case: when the folder is replaced during the pin, the grant names the other folder, and it stays in the shared set after the call. That is also the grant remembered across calls that §2 H-b forbids.
6. **The reviewer then reads the commit narrowly,** with the host's tests run at it. The read lists every return of `export_with_progress` that comes after the grant is added, and says for each whether the shared set still holds a grant of that call (ADV-2026-12-10-14 item 3).
7. **Each build gate** takes §8 item 15 and that sentence of §2 H-b with this case by name, beside the five effects of Amendment 4 item 10.

Read the last amendment first.

### Amendment 6 — 2026-12-10 — the custodian's: a declaration before code on a gate's finding, with no class: no grant is built for another folder, the test R16, and the words (ADV-2026-12-10-17)

*Outcomes of the piece were seen before this was written: phase 1, the page's part of phase 2, and the host commit of Amendment 5 at d6f3ba6c0bf42aebe23a9ff215b40cb86fbb35c5 with its tests and mutations. Items 2 to 4 are written before any of their code, tests or mutations exists, but for the two mutations that the reviewer ran at that commit and that items 3 and 5 name. Everything above is not edited.*

1. **The host commit of Amendment 5** is d6f3ba6c0bf42aebe23a9ff215b40cb86fbb35c5 (`state/consults/2026-12-10-g3-export-of-a-new-local-folder-phase-2-the-host-commit-of-amendment-5-worker-report.md`). The reviewer read it narrowly: it holds, with seven findings (`state/consults/2026-12-10-g3-export-of-a-new-local-folder-phase-2-the-host-commit-of-amendment-5-narrow-read-reviewer.md`). All seven are taken up here (`state/directives/2026-12-10-advisor-ruling-adv-2026-12-10-17-g3-no-grant-is-built-for-another-folder-test-r16-the-words-no-separate-narrow-read.md`).
   - **§8 item 15, as it happened.** When the folder is replaced during the pin, that commit still built a grant with the other folder's scope, and dropped it. Its worker said so in its report, as an open point. The reviewer's finding 1 holds item 15 not met as written there. The sentence of §2 H-b on a grant remembered across calls is met.
2. **The code, in `export_with_progress`** (`frontends/shell/src-tauri/src/publish.rs`), ADV-2026-12-10-17 item 1:
   - The scope of where the path leads now is computed first and compared with `DestinationScope::Exact` of the destination step 2 resolved. `PublishGrant::new` is called only when the two are equal.
   - When they differ, no grant is built. Everything else stays as it is at d6f3ba6c: the audit log is opened, the critical section finds nothing, the call-local set is empty, and the boundary refuses at its grant step with its intent and outcome records.
3. **The tests and mutations,** each mutation applied alone and reverted, the one test run by its exact name, with no sleep, no retry and no skip. Each observation is a dated line at its test.

   | Row | Test | What is asserted | Mutation | Predicted to fail at |
   |---|---|---|---|---|
   | R13, again | `a_destination_whose_folder_is_replaced_during_the_pin_is_refused` | as it stands at d6f3ba6c. Its doc, the comment at its last assertion on the call and its mutation line are written for the new code. | the comparison removed, so that the grant is always built and added | the assertion that the shared set is empty, 1 against 0; every assertion before it passes |
   | R16, new | the case of R13 with a grant for the other folder already in the shared set (the worker names it) | One grant is put into the shared set before the call, for the export's own dataset name and content hash, at the destination in the other folder where the picked path leads after the swap. Then, in this order: R13's three assertions that the swap happened; the outcome is `Refused`; nothing is written in the folder that was picked, and nothing in the other folder; two records, intent and outcome, the outcome refused with the error kind that R13 asserts; the shared set holds one grant, the one put in. | the fallback put back: with the call-local set empty, the boundary is handed the shared set | the outcome: `Success`, with the bundle in the other folder |

   - **Why R16:** the reviewer put that fallback back at d6f3ba6c, and all 61 tests under `publish::` passed. R13 caught it before that commit. Now the shared set is empty in R13's case, and the fallback has nothing to hand over.
   - If either mutation does not fail where predicted, the worker stops before part B, and it goes to the advisor.
4. **The words,** in the same commit, each an Old and a New of the read:
   - pair B and its companion (its part 3): step 5 of the doc of `export_with_progress`, and the comment above the critical section;
   - finding 5 (RB12g) and finding 6 (P9), both in `frontends/shell/src/App.selection.test.tsx`;
   - finding 7, the doc of `remove_matching` in `kernel/src/permission/grant.rs`;
   - finding 7, the doc of `prune_expired` there, with other words than the read's, because an export with no grant puts none in the set. New: "calls this once in each export that reaches its grant step, directly before that export's grant, if it has one, is put in the set.";
   - finding 3 (RC9), in `frontends/shell/src/App.command.test.tsx`: the read's New, with the words "by the reviewer's run of 2026-12-10" after the commit it names.

   The worker checks each clause of each New against the code and the logs as its commit leaves them. A clause that does not hold goes to the advisor, and the worker rewords nothing alone.
5. **RC9, as it happened.**
   - The line of the first worker said that its mutation failed. That worker's own log of the run shows a pass.
   - The second worker changed the line to say that the mutation survives, from that log.
   - The reviewer ran the recorded mutation at d6f3ba6c, and it failed with the message of the first line.
   - The reviewer infers from file times that the logged pass belongs to an earlier form of the mutation.
   - The custodian's note on the first worker's report, and ledger 1210o, say that the claim does not hold. Ledger 1210p corrects both.
6. **The order.** One commit with items 2 to 4 and nothing else in it, then part B in its own commits. There is no separate narrow read of the commit (ADV-2026-12-10-17 item 5). Its lines count in phase 2, whose ceilings stay.
7. **The reviewer's build gate,** by name: repeats the mutations of R13 and R16 at the head it gates; lists again every return of `export_with_progress` after the comparison, and says for each whether the shared set holds a grant of that call; says in so many words whether any call can build an export grant with a scope other than the exact scope of the destination step 2 resolved; and reads the words of item 4 clause by clause.
8. **The architect's build gate,** by name: §8 item 15, the sentence of §2 H-b, this commit and R16, beside the five effects of Amendment 4 item 10.

Read the last amendment first.

### Amendment 7 — 2026-12-10 — the custodian's: post-result amendment, class 3: the prediction for FILTERED′ in §3 is corrected before any suite has run in the app (ADV-2026-12-10-21 items 5 to 7)

*Outcomes seen before this was written: the unit tests of the piece and their mutations, up to 92647defb5f57a9480f3b825c8e688e70f4e7fb8. The standing step FILTERED′ has asserted on main, since before the piece, what item 1 says. No e2e suite has run in the app on this piece. Everything above is not edited.*

1. **The prediction.** The table of §3 says for FILTERED′, verbatim: "the filter sentence is in the summary and the manifest." That is wrong, and the error is the draft's. The step exports under the whole-file scope with a filter on. What it asserts, on main and at 92647def alike, and what is now predicted:
   - the summary's `filter_scope` is null: it carries no sentence about the filter;
   - the manifest's `operation.filter` is whole-file;
   - the bundle holds all 2000 rows.

   The suite does not change.
2. **Where the sentence is carried:** under the current view with a filter on, and in no other case (`filter_scope_sentence` in `frontends/shell/src-tauri/src/publish.rs`). It is tested there by `the_whole_dataset_scope_carries_no_filter_scope_sentence_with_or_without_a_filter` and `the_current_view_scope_carries_the_filter_scope_sentence_only_with_a_filter_active`, and in the app by EV2 and EV4 of the step E-CV in `frontends/shell/e2e/export-view.mjs`.
3. **For both build gates, by name.** The first condition of the human's item 1 (ADV-2026-12-06-11) is that what will be exported is shown before the click, and it names "whether my filter is included". Under the whole-file scope with a filter on, the summary shows the row-scope line for the whole file and no sentence about the filter. Each gate says in so many words whether the condition is met in this case, and where. If a gate cannot say that it is met, it goes to the human under their item 11.
4. **Two test names in `publish.rs` that say prepare stay:** `a_multipolygon_encoded_dataset_reaches_prepare_refused_with_its_typed_code_before_any_pin_is_taken` and `a_session_tier_dataset_reaches_prepare_refused_with_its_typed_code_before_any_pin_is_taken_in_both_scopes`. The lines of their recorded mutations and filed reports name them. The closing amendment names them with this reason. If a build gate asks for the rename, it is made then, with the gate's words.
5. **The comment in `.github/workflows/product-ci-shell.yml`** above the step that runs `npm run verify` names `test:export-elapsed`, which this piece removes as Amendment 2 allows. The comment stays out of the piece: a workflow file changes only with the human's word, and the advisor's draft for it is ADV-2026-12-10-22. The closing amendment says that the comment names a step that no longer exists. The PR body says in plain words that CI runs one check fewer, and why.

The ruling: `state/directives/2026-12-10-advisor-ruling-adv-2026-12-10-21-the-six-marks-d-2-in-other-words-and-row-u10-g3-the-prediction-for-filtered-corrected-before-the-run.md`.

Read the last amendment first.

### Amendment 8 — 2026-12-10 — the custodian's: outcomes were seen before this was written (the six suites at 92647def); a declaration before the correcting code, with no class: the two red steps of the first runs in the app (ADV-2026-12-10-25)

*Written after the first run of the six re-pointed suites in the real app and before any of the code below. Nothing above is edited.*

1. **What was seen,** at 92647defb5f57a9480f3b825c8e688e70f4e7fb8, each suite once: publish, selection, export-view and command-bar green; colour red at PB-E2 (ii) and console red at CLASSB′, every other step of those two green or skipped by design. No mutation was run. The report: `state/consults/gates/2026-12-10-g3-export-of-a-new-local-folder-phase-2-e2e-suites-and-mutations-at-92647def-tester-report.md`, sha256 aa7ef60d92a95db2c8d059ab2c24f69f2ffcbdccc3d5b1115715a1bc4a95be99.
2. **The causes are read from the code and not shown by a run.**
   - CLASSB′: the step calls `publishSummary` and `publishExportWithDestination` inside one call into the page. `answerRef` is set by an effect after the next render, so the dev seam finds no staged scope, and the staged-scope check refuses. The click reads the state `answer` and never the reference.
   - PB-E2 (ii): the step asks the hook for the whole file while the section's own choice is Current view. The section draws a summary only for its own choice, as it is meant to.
3. **The correction of CLASSB′** is in `frontends/shell/src/publish/PublishPanel.tsx`, because a wait in the suite would hide a fault of the seam. Two pairs.

Pair 1, Old:

```
  // The latest answer, readable outside a render (the e2e hook below reads it), and the sequence number of the latest ask.
  const answerRef = useRef<SummaryAnswer | null>(null);
  useEffect(() => {
    answerRef.current = answer;
  }, [answer]);
```

Pair 1, New:

```
  // The latest answer, set together with the state and so readable before the next render (the e2e hook below reads it), and the sequence number of the latest ask.
  const answerRef = useRef<SummaryAnswer | null>(null);
```

Pair 2, Old:

```
    if (seq === askSeq.current) setAnswer({ key: summaryInputsKey(inputs), inputs, staged, outcome });
```

Pair 2, New:

```
    if (seq === askSeq.current) {
      answerRef.current = { key: summaryInputsKey(inputs), inputs, staged, outcome };
      setAnswer(answerRef.current);
    }
```

4. **The correction of PB-E2** is in `frontends/shell/e2e/colour.mjs`: one line before the line that makes the folder `spatial-colour-bundle-`. The suite chooses Whole dataset in the open section, as a user would.

```
  await waitFor("the open section's Whole dataset choice", () => page.evaluate(() => { const r = document.querySelector('input[name="publish-scope"][value="whole"]'); if (r && !r.checked) r.click(); return r?.checked === true; }), (on) => on === true, 20_000);
```

5. **No assertion of either step changes.** Items 3 and 4 are one commit, and nothing else is in it.
6. **The prediction,** at the new head: CLASSB′ passes; PB-E2 passes in (i) to (v); the four other suites pass as before.
7. **What refutes it:** either step red again. The tester then stops, and it goes to the advisor.
8. **No unit test is added for item 3.** CLASSB′ is red without the change, by the report of item 1, and is its test.
9. **The runs at the new head:** all six suites again, then the 11 recorded mutations and the closing run of publish.
10. **For both build gates, by name** (ADV-2026-12-10-25 item 4), beside the items of Amendments 6 and 7: each says whether, after item 3, the dev seam still goes through the same run and the same staged-scope check as the click, and that nothing in a release build reads the reference. The reviewer also says whether CLASSB′ at the new head is a test of item 3. No separate narrow read follows the commit.
11. **The size:** the ceilings of phase 2 stay as Amendment 4 item 2 has them. What would pass one goes to the advisor before its commit.
12. **KNOWN-LIMITATIONS, class 3.** The documentation rows of this form name items 5, 8, 42, 58 and 66. The text of item 58 names no dialog; the comment of item 59 does. They are read as 5, 8, 42, 59 and 66. The five pairs for items 5, 8 and 66, and the dated clause for their comments, are items 7 and 8 of the ruling. The worker of the documents reads items 5, 8 and 66 whole, item 42's paragraph on main and item 59, clause by clause, and writes no words of its own.
13. **The store of the colour run** (the ruling's item 10): the suite removes it itself at its end, by `dropFolders` in `colour.mjs`. The word `kept` in its log is the launcher's, which does not remove it. Nothing of it stands.

The ruling: `state/directives/2026-12-10-advisor-ruling-adv-2026-12-10-25-g3-the-two-red-steps-are-corrected-and-five-pairs-for-known-limitations.md`.

Read the last amendment first.

### Amendment 9 — 2026-12-10 — the custodian's: outcomes were seen before this was written (the six suites and mutation rows 1, 2, 5, 6, 8, 9, 10 and 11 at 1b9f03c9); class 2, deviation recorded after results, with the reason: the predictions of rows 2 and 9, and the runs still to make (ADV-2026-12-10-29; ADV-2026-12-10-30)

*Written after those runs and before any further run. Nothing above is edited.*

1. **What was seen,** at 1b9f03c98f543c156b047b97f5d0198ed5e341d8. The report: `state/consults/gates/2026-12-10-g3-export-of-a-new-local-folder-phase-2-e2e-suites-and-mutations-at-1b9f03c9-tester-report.md`, sha256 c8b4cfab01b6083227b3a764b4020c45a9c94004476c9fe45e711685c3687bcb.
   - The six suites are green, each in one run. This is what Amendment 8 item 6 predicted.
   - Rows 1, 5, 6, 8, 10 and 11 failed at the step each names and at no other.
   - Rows 2 and 9 differed from their predictions (items 2 and 3). Rows 3, 4 and 7 and the closing run of publish were not run.
   - The predictions of rows 2 and 9 stand in the headers of `publish.mjs` and `command-bar.mjs` at 1b9f03c9 and in the worker's list of the mutations. No row of this form holds them.
2. **Row 2, M-APPROVED: the prediction was short by one step.** It named APPROVED′ alone, and CHANGED′ failed too.
   - The reason: the last assertion of CHANGED′ reads `approval_route` in its own outcome record, so the mutation must fail it. TAKEN′ leaves no record, and OPEN and FILTERED′ assert no route.
   - The prediction as it now stands: APPROVED′ and CHANGED′ fail, each on that field; OPEN, TAKEN′ and FILTERED′ pass.
   - The row counts as observed. It is not a VOID and is not run again. The value `shell-dialog` in the records shows that the mutation was in the app: outside one comment, no line of the shell host names it at this head.
3. **Row 9, M-REVEAL: half of the prediction is refuted at this head.** E-REVEAL failed with the first of its two messages, as predicted. E-SLASH was predicted to fail and passed.
   - The row counts for E-REVEAL. Why E-SLASH passed is not shown.
   - By the code, the click that the mutation makes opens the host's Save picker, and the host does not answer until the picker is answered. Either the picker stood while E-SLASH passed, or the click opened no picker. No suite reaches the picker (gap D-2). So the row is run once more, with a watch of the app's own windows (item 6).
   - Why E-SLASH failed on 2026-10-19 is not looked into, whatever that run shows.
4. **A departure of the tester.** It ran rows 10, 11 and 2 after row 9 had differed from its prediction. The three rows count as observed. From here on a difference stops the tester at that row, and no later row runs before the advisor's word.
5. **Rows 3, 4 and 7, step by step, before they are run.** Each is one change in `frontends/shell/src-tauri/src/publish.rs`.
   - **Row 3, M-TAKEN** (publish): the check for a taken name before the export is removed. The export goes on to the kernel, which refuses the taken name. TAKEN′ fails at its first assertion: the outcome's status is refused, where name-taken is expected. OPEN, APPROVED′, CHANGED′ and FILTERED′ pass.
   - **Row 4, M-CHANGED** (publish): the comparison of the two digests is skipped. CHANGED′ fails at its first assertion: the outcome's status is success, where summary-changed is expected. OPEN, APPROVED′, TAKEN′ and FILTERED′ pass.
   - **Row 7, M-PB-E2c** (colour): the summary names no attribute column. PB-E2 fails at (i) alone. Its (ii) to (v) pass, because the section shows the same changed line that the hook returns, and the export composes the summary again by the same changed function, so the digests agree. PB-E1, PB-E5, PB-E3 and PB-E4 pass.
6. **Row 9 again, once,** under the same patch, applied alone.
   - **The watch.** Once a second, from the launch to the end of the run, it writes the clock time and the title of every top-level window that belongs to the process of the app this run launched. It reads the title of no window of any other process. It is the tester's own script, kept out of the repository, and its text goes into the report. Nobody clicks in the picker.
   - **Declared:** E-REVEAL fails with one of its two written messages; E-SLASH passes; the other 13 steps pass; and a window titled `Name the new folder for the export` is on the watch's lines from E-REVEAL's failure to the end of E-SLASH.
   - **How that is read.** The suite's step lines carry no clock time, so a second script of the tester's writes the time before each line as it comes. The title must be in every sample from the time of E-REVEAL's failure line to that of E-SLASH's line, and in the first sample after it.
   - **The watch is tried first** on a Save dialog with that title, opened and closed by a process of the tester's own. If it does not show that dialog, row 9 is not run.
   - Any difference from what is declared, and above all no such window, stops the tester, and it goes to the advisor with the watch's lines.
   - Afterwards the tester stops the app it launched, and says that no window of that title is left and that no folder was made by it.
7. **The order:** rows 3, 4 and 7, then row 9 again, then the closing run of publish last, on the committed host and the committed page. The closing run is predicted green in its five steps.
8. **The rule that shows which host ran.** The custodian's brief made a host row a VOID without a compile line of the shell host. The launcher's log holds 0 bytes, so no run could have met that rule, and it goes. In its place (ADV-2026-12-10-30 items 1 to 5):
   - **Rows 3, 4 and 7:** the sha256 and the time of the exe, before the launch and after the run. They must differ, and the new time must be after the launch began. If not, the run is a VOID.
   - **Row 9:** the same. Also, the diff of the whole worktree against 1b9f03c9, saved before its launch, names `frontends/shell/src/publish/PublishPanel.tsx` and no other file. If either does not hold, the run is a VOID.
   - **The closing run:** the exe before the launch and after the run. Either it is the same file, by sha256 and time, as after row 9, or it was built again, with a time after the closing run's launch began. Anything else is a VOID.
   - **After the closing run:** the worktree differs from 1b9f03c9 in no file, shown by a command's output, and the exe on disk is named by its sha256 and time. The report says which launch built it from the committed host sources, row 9's or the closing run's.
   - **A VOID** is run once more. A second VOID goes to the advisor. This holds for all five runs.
9. **The words,** in the commit that adds the observed lines, after the runs: the three pairs of ADV-2026-12-10-29 item 6. Pair 1 is for `publish.mjs`. Pairs 2 and 3 are for `command-bar.mjs` and go in only if row 9's second run shows all that item 6 declares. If E-REVEAL fails there with its second message, pair 3 goes to the advisor before the commit. The ceilings of phase 2 stay (Amendment 8 item 11).
10. **For the gates, by name,** beside the items of Amendments 6, 7 and 8. The reviewer says whether, by the code, each of the eleven rows' predictions as it now stands names every step its mutation must fail. Both build gates read this amendment with the tester's reports.

The rulings: `state/directives/2026-12-10-advisor-ruling-adv-2026-12-10-29-g3-the-mutations-rows-2-and-9-and-row-9-once-more-with-a-window-watch.md` and `state/directives/2026-12-10-advisor-ruling-adv-2026-12-10-30-g3-the-exe-rule-for-row-9-and-for-the-closing-run.md`.

Read the last amendment first.

### Amendment 10 — 2026-12-10 — the custodian's: outcomes were seen before this was written (the architect's narrow re-read at 58c60087, its finding 7); class 1, post-result amendment: §9 point 8 is read in new words (ADV-2026-12-10-37 item 3)

Written after the outcomes. The architect's narrow re-read at 58c60087 (`state/consults/gates/2026-12-10-g3-export-of-a-new-local-folder-build-gate-architect-narrow-re-read-at-58c60087.md`, gate-log row 1059) found, as its finding 7, that the ADR-024 note's clause on when the grant is minted is untrue on its plain reading, and that the same words stand in §9's posture point 8. The ruling is ADV-2026-12-10-37 (`state/directives/2026-12-10-advisor-ruling-adv-2026-12-10-37-g3-the-words-for-when-the-grant-is-minted-the-forms-point-8-and-a-comment.md`). §9 is not rewritten.

1. **§9 point 8 is read from now on in these words,** byte-copied from the fence of ADV-2026-12-10-37 item 3:

````text
8. The approval's lifetime: the 600 s pending attempt goes. A 60 s grant takes its place; the export's run mints it after the taken-name check, the pin and the preflight, not at the click.
````

   - **What it supersedes:** point 8 as filed, line 395 of this file at 71d290c4, sha256 23ac907e2d6842aa4f9146e655e41bef01b2440ad96a44eef816edf1170a3b28 of the line with its LF. Nothing else of §9 changes.
   - **What it does not say:** that the time between the click and the grant, which has no bound, is accepted. That is the human's, as the architect's effect 4, in the advisor's draft (ADV-2026-12-10-37 items 2 and 8).
   - **The code and the ADR:** this amendment changes neither. The note's pair (item 2) and the pair in the comment above `EXPORT_GRANT_LIFETIME` in `frontends/shell/src-tauri/src/publish.rs` (item 4) go in one words commit on the piece's branch, after the reviewer's build gate hands back and before the commit of the two crates (item 5). The architect closes finding 7 at that commit (item 6).

Read the last amendment first.

### Amendment 11 — 2026-12-11 — the custodian's: scope addition, class 9, written before any code of this round, under the human's message of 2026-12-11 (`state/directives/2026-12-11-the-humans-message-adv-2026-12-11-01-and-adv-2026-12-10-42-approved.md`) and ADV-2026-12-11-10

*Written before any code of this round. The round's commits start from 95b5f2b3a7523e45ffbc44fbbaabe6ec8df12620. The words of the rulings are not copied here except the string's; the build takes them from their files. No form gate reads this amendment alone (ADV-2026-12-11-10 item 7).*

1. **Authority.** The human's message of 2026-12-11 (`state/directives/2026-12-11-the-humans-message-adv-2026-12-11-01-and-adv-2026-12-10-42-approved.md`), approving ADV-2026-12-10-42 (`state/consults/2026-12-10-advisor-draft-adv-2026-12-10-42-for-the-humans-approval-g3-four-things-found-by-both-build-gates-not-the-humans-words.md`) with no word added; the advisor's ruling ADV-2026-12-11-10 (`state/directives/2026-12-11-advisor-ruling-adv-2026-12-11-10-g3-the-humans-approval-placed-the-sentence-under-whole-dataset-the-pickers-parent-one-amendment-one-read-each.md`), which places it, under the human's delegation of 2026-11-13.
2. **The sentence under Whole dataset** (the ruling, item 2).
   - **S-26,** a marked placeholder until the human's sitting: the fence of the ruling's item 2, byte for byte, its line with its LF of sha256 89372b57b91a76437718ecb0988727fde2c1b52297dfc2978278d90a0a3b5a40.
   - **The shape:** a new constant `WHOLE_FILE_FILTER_SENTENCE` in `frontends/shell/src-tauri/src/publish.rs`, whose name does not contain the older constant's name. `filter_scope_sentence` gives S-26 for the whole file with a filter active, the present sentence for the current view with a filter active, and nothing without a filter. It travels in `filter_scope`. No page code changes, and the digest does not change.
   - **Declared:** under Whole dataset no sentence shows while no summary is shown; the page's echo stays for Current view alone. The gates say from the code whether an export can start while no summary is shown.
   - **The host test:** the test that line 1314 names first is replaced by `the_whole_dataset_scope_carries_the_whole_file_filter_sentence_only_with_a_filter_active`, which asserts S-26 with a filter and nothing without one. **M-WF:** the whole-file arm gives nothing. Predicted: that test fails by name at its filter-on assertion.
   - **The suite:** in `frontends/shell/e2e/publish.mjs` the step FILTERED′ asserts S-26, read from `publish.rs` by its constant as `export-view.mjs` reads the other. Predicted under M-WF: that assertion fails, and every other step passes.
   - **Words made true in the same commit:** the docs in `publish.rs` and `frontends/shell/src/publish/types.ts` that say the field is null in every other case or that Whole dataset shows no sentence; the step doc of `publish.mjs` and any other comment of the suites that says so; the two places in `frontends/shell/e2e/README.md`.
   - **Line 1314 is superseded** for its first test name: `governance/forms/frontends/G3-EXPORT-OF-A-NEW-LOCAL-FOLDER-PREREGISTRATION.md:1314` @ 107d4674afddc44fbca4d346511968388e90f48e sha256:11c16406373e622c84c7c68c0ab8f080b0668d0f82b771d72108785d7fc9b0b1. Its second name stands.
3. **KNOWN-LIMITATIONS item 8 and rows G8 and G16** (the ruling, item 3): the three pairs of its fences, byte for byte, in `KNOWN-LIMITATIONS.md` and `frontends/shell/MANUAL-WALKTHROUGH.md`. Each Old stands once at 95b5f2b3.
4. **The Save picker's parent** (the ruling, item 4).
   - In `binding_publish_export` (`frontends/shell/src-tauri/src/commands.rs`) the Save picker gets the plugin's own `set_parent` with the window that called the command, injected by Tauri. No argument the page supplies is added. No dependency, manifest or lockfile changes. If it cannot be built so with the locked versions, nothing is built in its place and it goes back to the human.
   - **The text pin:** `the_publish_export_save_picker_is_given_the_calling_window_as_its_parent`, in that file's test module, asserts that in the lines above its test module the picker chain of `binding_publish_export` holds `set_parent`. **M-PARENT:** the call removed. Predicted: the pin fails by name.
   - **Declared gap:** no run of this project shows that the window takes no input while the picker is open. The reviewer reads in the locked versions that a parent given so reaches the system's dialog as its owner. The other two pickers of that file are named, not changed.
   - **Row G20** after G19 in `frontends/shell/MANUAL-WALKTHROUGH.md`: the fence of the ruling's item 4, byte for byte.
5. **The banner above the M4 test** in `publish.rs`: the pair of the ruling's item 6 (ADV-2026-12-11-08 item 6).
6. **The human's items 2 and 3 need no code** (the ruling, item 5). The closing amendment names the three effects and the open time in the human's words, with the message's path.
7. **The size.** §7 is not edited. The count against its declared ceilings goes into the closing amendment, class 8 if over.
8. **The order and the reads** (the ruling, items 7 to 9): the worker builds on 95b5f2b3; the tester runs the publish suite once at the final head and once under M-WF, a warm-up build first, which is also the run on the app built without the two crates; then the architect and the reviewer each read once at the final head, a verdict and a row each, and each says in so many words what item 8 of the ruling asks; then the advisor's merge check. The surface is in no release until the human has passed it at a sitting, and it is not in v0.2.

Read the last amendment first.

### Amendment 12 — 2026-12-11 — the custodian's closing amendment, written after round 11's runs and both gates' reads at 1d096648 and 3b53a1b5; all of it but the case with no handle (ADV-2026-12-11-21 item 3)

*Written after the outcomes. References, figures and the quotations the rulings ask for; every figure is counted by script, and every quotation is copied by script. The case with no handle takes its own item in the next amendment, on the human's answer (ADV-2026-12-11-21 items 2 and 3, `state/directives/2026-12-11-advisor-ruling-adv-2026-12-11-21-g3-the-pins-doc-words-stay-the-case-with-no-handle-before-the-human-in-two-drafts-the-pull-request-opened-now-as-a-draft.md`).*

1. **The head and the gates.** The head is 3b53a1b518a77c335199c3743eee6821e6529a46, and it stays the head (ADV-2026-12-11-21 item 1). Pull request 402 is open as a draft (its item 4). Round 11's gates:
   - at 1d096648: the architect, PASS WITH NOTES, gate-log row 1074, `state/consults/gates/2026-12-11-g3-export-of-a-new-local-folder-round-11-gate-at-1d096648-architect.md`; the second reviewer, PASS WITH NOTES, row 1075, `state/consults/gates/2026-12-11-g3-export-of-a-new-local-folder-round-11-gate-at-1d096648-second-reviewer.md`; the first reviewer's read stopped on a refusal and has no row, `state/consults/gates/2026-12-11-g3-export-of-a-new-local-folder-round-11-gate-at-1d096648-reviewer.md`;
   - at 3b53a1b5: the reviewer's narrow read, PASS, row 1077, `state/consults/gates/2026-12-11-g3-export-of-a-new-local-folder-round-11-narrow-read-at-3b53a1b5-reviewer.md`; the architect's addendum, PASS WITH NOTES, row 1078, `state/consults/gates/2026-12-11-g3-export-of-a-new-local-folder-round-11-addendum-at-3b53a1b5-architect.md`.
2. **Item 5 of ADV-2026-12-11-19** (`state/directives/2026-12-11-advisor-ruling-adv-2026-12-11-19-g3-round-11-the-pins-predicate-four-sets-of-words-one-commit-then-one-read-by-each-gate.md`), its sentence as it stands, verbatim:
   ```text
   Amendment 11 item 2's "line 1314" is the line its last bullet pins at 107d4674afddc44fbca4d346511968388e90f48e, sha256 11c16406373e622c84c7c68c0ab8f080b0668d0f82b771d72108785d7fc9b0b1.
   ```
3. **M-PARENT-C,** the architect's sentence as it stands in its addendum's finding 1, verbatim:
   ```text
   M-PARENT-C (ADV-2026-12-11-19 item 6): observed at 3b53a1b518a77c335199c3743eee6821e6529a46, the pin failed by name, reverted; state/consults/gates/2026-12-11-g3-export-of-a-new-local-folder-round-11-pin-and-words-worker-report.md, Step 7.
   ```
4. **The human's items 2 and 3** (Amendment 11 item 6). No code was built for them. Their words are ADV-2026-12-10-42's items 2 and 3 (`state/consults/2026-12-10-advisor-draft-adv-2026-12-10-42-for-the-humans-approval-g3-four-things-found-by-both-build-gates-not-the-humans-words.md`), approved with no word added by the human's message of 2026-12-11 (`state/directives/2026-12-11-the-humans-message-adv-2026-12-11-01-and-adv-2026-12-10-42-approved.md`). Copied by script, 985 bytes, sha256 ef7a769f2c9018a3dad6b93cc1fb27f00555962528f59437ff44899236b13ba5, verbatim:

   ```text
   2. **Three effects that my eleven items did not name. I accept them as part of this change.**
      - While an export runs, a script in the page can cancel it, for the whole export and no longer for its preparation alone. Cancelling is all that it can do.
      - A second export of the same dataset, started while one runs, does nothing.
      - Before any click, a script in the page can read what the summary holds under Details, the grantor and the source hash among them. That is new with the summary command that my item 6 allowed. That a script in the page can call the page's commands is not new (ADR-020).

   3. **The time between my click and the grant.** My click approves the export. The app then prepares the source file, which has no time limit and can take long on a large file. Only after that does it make the grant, which lives 60 seconds. I can cancel during the preparation. I accept this for the merge, and I look at it at my sitting on the large file (walkthrough row G15).
   ```

5. **The size against §7** (Amendment 11 item 7): **class 8.** §7 is not edited.
   - **The rule of the count** (a script of the custodian's, read only): product is a code file under frontends/, kernel/, engine/, protocol/ or renderer/ outside tests; test is a `*.test.*` file, a file under `e2e/` or `tests/`, and the lines of a `.rs` file from its `#[cfg(test)]` and `mod tests` pair on; docs, records, manifests and the lockfile are neither.
   - **The whole piece,** from the merge base 5cf18082e38dbfcf8f3bd1fae72b7f3ef4b73f65 to the head: 50 files (ceiling 40); product +1214 (ceiling 450) and −2097 (ceiling 700); tests +2304 (ceiling 600) and −1975 (ceiling 500). Every ceiling is over. Phase 1's overrun is Amendment 4 item 1, and phase 2's figures are ADV-2026-12-10-10 item 1.
   - **Round 11 alone,** from 95b5f2b3a7523e45ffbc44fbbaabe6ec8df12620 to the head: 8 files; product +17 and −6; tests +59 and −12.
6. **The README** (ADV-2026-12-11-15 item 3): round 11 changes `frontends/shell/e2e/README.md` by +2 and −3 lines. The null of the `APPROVED′` text stays, as that item has it.
7. **The two new tests,** both added in a386b6e391234e5eb0ccf837cd01e06025182fa7: `the_whole_dataset_scope_carries_the_whole_file_filter_sentence_only_with_a_filter_active` in `frontends/shell/src-tauri/src/publish.rs`, and `the_publish_export_save_picker_is_given_the_calling_window_as_its_parent` in `frontends/shell/src-tauri/src/commands.rs`.
8. **The mutation observations,** by reference: M-WF on the host test and M-PARENT, `state/consults/gates/2026-12-11-g3-export-of-a-new-local-folder-round-11-sentence-and-picker-parent-worker-report.md`; the publish suite at 1d096648 and under M-WF, `state/consults/gates/2026-12-11-g3-export-of-a-new-local-folder-round-11-publish-at-1d096648-and-m-wf-tester-report.md`; M-PARENT-C, item 3 above.
9. **Amendment 11 item 4's declared gap stands:** no run of this project shows that the window takes no input while the picker is open. The case with no handle (the second reviewer's finding 5 at 1d096648; section 4 of the narrow read at 3b53a1b5) is before the human in two drafts, of which they approve one: `state/consults/2026-12-11-advisor-draft-adv-2026-12-11-22-for-the-humans-approval-g3-the-case-with-no-handle-accepted-for-the-merge-not-the-humans-words.md` and `state/consults/2026-12-11-advisor-draft-adv-2026-12-11-23-for-the-humans-approval-g3-the-export-refused-when-the-picker-cannot-be-tied-to-the-window-not-the-humans-words.md`. Its own item is the next amendment.

Read the last amendment first.

**Amendment 12, its last item,** written after the human approved ADV-2026-12-11-22 by their message of 2026-12-11 (`state/directives/2026-12-11-the-humans-message-adv-2026-12-11-22-approved.md`), as ADV-2026-12-11-21 item 3 orders:

10. **The case with no handle** (ADV-2026-12-11-21 item 3). The human approved ADV-2026-12-11-22 (`state/directives/2026-12-11-the-humans-message-adv-2026-12-11-22-approved.md`). By it, items 1 and 2 of that message are accepted for the merge, and nothing is built for them: the case in which the picker comes up tied to no window, the second reviewer's finding 5 at 1d096648 (`state/consults/gates/2026-12-11-g3-export-of-a-new-local-folder-round-11-gate-at-1d096648-second-reviewer.md`), and the one way the reviewer could not read to the end, section 4 of the narrow read at 3b53a1b5 (`state/consults/gates/2026-12-11-g3-export-of-a-new-local-folder-round-11-narrow-read-at-3b53a1b5-reviewer.md`). The message's words are the draft's (`state/consults/2026-12-11-advisor-draft-adv-2026-12-11-22-for-the-humans-approval-g3-the-case-with-no-handle-accepted-for-the-merge-not-the-humans-words.md`). Nothing more is read by a gate.

Read the last amendment first.

### Amendment 13 — 2026-12-12 — the custodian's: scope addition, class 9, written before any code of this round, under ADV-2026-12-12-02 (an export runs only for the page that asked for it)

*Written before any code of this round. The round's commits start from e42549bd056d4179c0435b47256a460435ec203f, the head after the main-in and the cites commit. No form gate reads this amendment alone: both gates read it with the round (ADV-2026-12-12-02 item 7). The further amendment that records the main-in, the cites commit and the claims commit (ADV-2026-12-11-30 item 5) comes after this one and is the closing amendment.*

1. **Authority.**
   - The advisor's ruling ADV-2026-12-12-02 (`state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-02-g3-an-export-that-outlives-its-page-route-b-the-architects-shape-after-the-registration.md`). It was made on the two reads at e42549bd: `state/consults/gates/2026-12-12-g3-export-of-a-new-local-folder-main-in-addendum-at-e42549bd-architect.md` (its F1) and `state/consults/gates/2026-12-12-g3-export-of-a-new-local-folder-main-in-narrow-read-at-e42549bd-reviewer.md` (its findings 1 and 2).
   - ADR-037 (`docs/adr/ADR-037-main-window-page-lifecycle-and-kernel-held-opens.md`) is accepted and is cited as it stands. Its note is ruled at the round's head (the ruling, item 7).

2. **The case** (the ruling, item 1). An export whose page ends before its Save picker answers is reached by nothing. If the picker is then accepted, the export writes the bundle and its audit record for a page that is gone. On main the like case wrote nothing. The case is fixed by code, not accepted.

3. **The shape** (the ruling, item 3): the architect's, placed after the registration.
   - **The page's number.** `Pages` (`frontends/shell/src-tauri/src/page.rs`) gains one read: the current page's number, read under its mutex. Nothing else of `Pages` changes.
   - **At entry.** `binding_publish_export` (`frontends/shell/src-tauri/src/commands.rs`) takes the managed `Arc<Pages>` as a `State` that Tauri injects. It reads the current page's number when it enters, before `export_inputs` and before the picker. The page's arguments do not change.
   - **The comparison.** `run_export` (`frontends/shell/src-tauri/src/publish.rs`) takes a check of that number, which it runs first inside `run_exclusive`'s body. That is after `RunningPublishes::try_insert` has registered the export's token, and before `export_with_progress`: before the taken-name check, the digest comparison, the pin, the grant, the audit record and the write. The check compares the number taken at entry with the current page's number. If they differ, the export ends there: no name check, no pin, no grant, no audit record, no write and no destination. The body returns, and `run_exclusive` removes the key it inserted.
   - **The outcome it answers:** `ExportOutcome::Cancelled`, the outcome that a page end's cancel of a running export already gives. No outcome, string or text the window shows is added or changed.
   - **The session log:** one line, through the managed `SessionLog`'s `append`, at the level of `run_end`'s own line. It is written only when the check ends an export. Its words are fixed, with no path, name, handle, key or number: `an export did not run: its page ended before its Save picker answered`. An export that runs writes no such line.
   - **Where the line is written.** No call to `.append(` is written in `commands.rs`: that file's test `the_session_log_binding_calls_append_redacted_and_no_other_line_here_calls_append` forbids one there, and it stands unchanged.
     - `frontends/shell/src-tauri/src/lib.rs` gains one function that writes one line through the managed `SessionLog`'s `append`, as the page end's closure in that file does.
     - It takes the level and the message as `&'static str`, so no text the page supplies can reach it.
     - The commands pass it to `run_export` as a closure. Nothing else of `lib.rs` changes.
   - **The debug command.** `binding_publish_export_e2e_destination` (debug builds only) takes the page's number at entry and passes the same check, so the suites' exports run the shipped order.
   - **Unchanged:** no dependency, manifest, lockfile, capability, command, conf or CSP line. The registry and the exit path (`on_exit_requested`, `EXIT_DRAIN_CEILING`, `RunningPublishes::cancel_all`) and the page end (`page_started`, `run_end`) are not changed (the ruling, item 4).

4. **The order is the point of the shape** (the ruling, item 3, its third point).
   - `page_started` raises the page's number under the mutex before the end's thread calls `RunningPublishes::cancel_all`.
   - An end that lands before the comparison is seen by the comparison. An end that lands after it finds the token registered and cancels it, as ADR-037 §3 (i) has it.
   - No test can show this order. Both gates read it in the code.

5. **Declared gap** (the ruling, item 5). The host may receive a call of the old page only after the page's number was raised. Such a call counts as the new page's, for an export as for an open. The gates say whether ADR-037 already carries this for opens.

6. **Tests and mutations** (the ruling, item 6). They are host tests in the test module of `frontends/shell/src-tauri/src/publish.rs`, or of `page.rs` if the build needs its rig there.
   - **PE-1, `an_export_whose_page_ended_before_its_picker_answered_runs_nothing`.**
     - The shape:
       - a real `Pages` is used, and its number is taken by the new read;
       - the page ends by `Pages::page_started`, its end's thread joined;
       - the export then runs with an accepted destination and a check that reads that same `Pages`.
     - The test sits in whichever of the two test modules needs fewer lines; the round's report says which, and why.
     - It asserts, the destination first:
       - the destination does not exist;
       - the outcome is `ExportOutcome::Cancelled`;
       - no audit log is opened;
       - no grant is held afterwards;
       - the source is not pinned;
       - the session-log line is written once, with the fixed words;
       - the key is not left registered.
     - **M-PE:** the comparison removed. Predicted: PE-1 fails by name at its assertion that the destination does not exist.
     - Red before the code: the round's first commit holds PE-1, PE-2, the page's read and the check's parameter, with the comparison absent, which is M-PE's state. PE-1 is red there at that assertion, and the run is recorded. The comparison and the line come in the round's second commit, where PE-1 is green.
     - M-PE is also run once at the round's final head: applied by script, run, reverted by script, and the tree checked clean.
   - **PE-2, `an_export_of_the_current_page_runs_and_writes_no_page_line`.** An export whose page has not ended reaches `ExportOutcome::Success`, and no such session-log line is written.
     - **M-PE2:** the line written on every export. Predicted: PE-2 fails by name at its assertion that no line is written.
   - **The existing tests stand:**
     - `a_page_end_cancels_registered_publishes` (`page.rs`);
     - `exit_requested_cancels_a_running_publish_and_its_staging_directory_is_removed`;
     - the export tests of `publish.rs`.
     A test is re-pointed only where `run_export`'s new parameter needs it, and it keeps every assertion.

7. **Block-on-sight**, added to §8:
   - (a) the comparison placed before the token's registration (before `try_insert`), anywhere;
   - (b) the comparison placed after any of the export's work has begun (the taken-name check or later);
   - (c) a token registered before the picker answers;
   - (d) any change to `on_exit_requested`, `EXIT_DRAIN_CEILING`, `RunningPublishes::cancel_all`, `page_started` or `run_end`;
   - (e) a new or changed string the window shows;
   - (f) a path, name, handle, key or number in the new session-log line;
   - (g) a call to `.append(` in `commands.rs`, a change to its scan test, or a session-log function that takes anything but `&'static str`.

8. **Invalidators.** If one of the following holds, the round is void and goes to the advisor before any further commit:
   - PE-1 is not red under M-PE at its destination assertion;
   - an existing test needs an assertion changed, not only a call re-pointed;
   - the build needs a dependency, a command, or a change to the page's arguments.

9. **Files and counts.**
   - Code and tests touch only `page.rs`, `commands.rs`, `publish.rs` and `lib.rs` (the one function of item 3 alone), under `frontends/shell/src-tauri/src/`.
   - The ADR-037 note and the KNOWN-LIMITATIONS sentence on a picker left from before a reload come later, in the words commit, as ruled at the round's head (the ruling, item 7).
   - The ceiling for this round is 200 lines inserted and deleted in all, tests included, counted by `git diff --numstat` from e42549bd. A count over it is class 8 in the closing amendment.

10. **The order** (the ruling, item 7).
    1. One worker round from e42549bd. The head and the worker's report go to the advisor, who rules the two texts against the code.
    2. One words commit with those two texts, and the claims commit of ADV-2026-12-12-01 items 1 and 2.
    3. Both gates at that head, each with a verdict and a row. The reviewer also reads there the table of ADV-2026-12-12-01 item 3. Each gate says the posture sentence with the change in view.
    4. Then: the suites that start no app; the e2e series once; the push runs, read; the closing amendment; PR 402 out of draft; the merge request.

11. **The 60 and the 61** (the ruling, item 8) go into the closing amendment, as the custodian's script shows them. It also says whether the reload form's two rows, which cite `commands.rs`, still point at the lines they meant.

Read the last amendment first.

### Amendment 14 — 2026-12-12 — the custodian's closing amendment, written after both reads at 4f1eb71a, the suites that start no app, the e2e series and the push runs (ADV-2026-12-11-30 item 5; ADV-2026-12-12-05)

*Written after the outcomes. References, figures and the texts the rulings ask for. Every figure was counted by script, and every quotation was copied by script. Amendments 12 and 13 are not edited.*

1. **The head and the gates.** The final head is 4f1eb71ae3e0dd6b5bc45eed688ad6fb70ae06c6 (ADV-2026-12-12-05 item 4, `state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-05-g3-the-architects-f1-in-the-closing-amendment-nothing-carried-clippy-not-a-check-of-this-piece.md`). The first-parent chain from the main-in:
   - cc93270f592eab151203c6ccf207c097c8f35964 (the merge);
   - e42549bd056d4179c0435b47256a460435ec203f (the cites commit);
   - d49be29245acb0d1a4e05b22078798c4f07b5231 (PE-1 and PE-2, red);
   - fb0be2f84e100c2f6e529fd4c83f36738b909976 (the page check, green);
   - 0b9c370984e3d02e462611345475c89a3f181f04 (the two texts of ADV-2026-12-12-03);
   - 8312a5973e98448761d2c795fcc897dba4a2c36e (the claims commit: superseded pins for the 17 test claims in eight documents);
   - 4f1eb71ae3e0dd6b5bc45eed688ad6fb70ae06c6 (the two additions of ADV-2026-12-12-04).

   The gates:
   - **At e42549bd:** the architect, BLOCK, gate-log row 1086, `state/consults/gates/2026-12-12-g3-export-of-a-new-local-folder-main-in-addendum-at-e42549bd-architect.md`; the reviewer, BLOCK, row 1087, `state/consults/gates/2026-12-12-g3-export-of-a-new-local-folder-main-in-narrow-read-at-e42549bd-reviewer.md`. Both were closed by Amendment 13's round, under ADV-2026-12-12-02.
   - **At 8312a597:** the architect, PASS WITH NOTES, row 1088, `state/consults/gates/2026-12-12-g3-export-of-a-new-local-folder-page-check-addendum-at-8312a597-architect.md`; the reviewer, PASS WITH NOTES, row 1089, `state/consults/gates/2026-12-12-g3-export-of-a-new-local-folder-page-check-read-at-8312a597-reviewer.md`.
   - **At 4f1eb71a:** the architect, PASS WITH NOTES, row 1090, `state/consults/gates/2026-12-12-g3-export-of-a-new-local-folder-narrow-read-of-the-two-additions-at-4f1eb71a-architect.md`; the reviewer, PASS WITH NOTES, row 1091, `state/consults/gates/2026-12-12-g3-export-of-a-new-local-folder-narrow-read-of-the-two-additions-at-4f1eb71a-reviewer.md`. Each says the posture sentence of the human's item 6 (ADV-2026-12-10-42) at that head.

2. **The main-in** (ADV-2026-12-11-30 item 5).
   - **The merge.** cc93270f has two parents: G3's 3b53a1b518a77c335199c3743eee6821e6529a46 and main's 6ae28e782e09bcb0b73f4a0a3f9ef7b7458c0d6a.
   - **Its three lines beyond the two sides.** The two `Ok(())` arms on `preflight_pinless` become `Ok(_)`. The page registry's insert in `page.rs` becomes an asserted `try_insert`, in rustfmt's layout (ADV-2026-12-11-33 item 2).
   - **The worker reports:**
     - `state/consults/gates/2026-12-12-g3-export-of-a-new-local-folder-main-in-adv-30-worker-report.md`;
     - `state/consults/gates/2026-12-12-g3-export-of-a-new-local-folder-main-in-continued-adv-31-worker-report.md`;
     - `state/consults/gates/2026-12-12-g3-export-of-a-new-local-folder-main-in-completed-adv-33-worker-report.md`.
   - **The cites commit.** e42549bd adds 56 entries to `scripts/plan/verify-cites-shortened-target.json`, taking it from 10 entries to 66. The 56 entries cover the 60 cites that the cite check gated at the merge. The commit also moves KNOWN-LIMITATIONS item 5's comment cite to the Display's lines. Its worker report is `state/consults/gates/2026-12-12-g3-export-of-a-new-local-folder-cites-commit-worker-report.md`. The reads at e42549bd are in item 1.

3. **The 60 and the 61** (ADV-2026-12-12-02 item 8; Amendment 13 item 11).
   - **The 61st is not identified.** The custodian's trace of 2026-12-10 named a cite of the reload form, whose target grew with G3. The script confirms only the lines: G3's `commands.rs` had 735 lines at 917d158e00620d6bff6895718ae87e574569e18c, and the cite is to lines 733 to 741. No output of the cite check at that commit was kept, so the trace cannot be checked.
   - **The check's own count at cc93270f is 60.** Its output there reads `verify:cites FAIL — 60 unresolved in-tree reference(s)` (D:/wt-data/g3-nr-mainin-1212/ref/verify-cites-at-cc93270f.txt). All 60 are covered by the 56 entries: entries 10, 17, 19 and 45 each cover two rows. This was shown in the reviewer's read at e42549bd: 56 of 56 entries pass, with 60 citing-line rows. At e42549bd the check passes (verify-cites-at-e42549bd.txt, in the same folder).
   - **The reload form's two rows** (`governance/forms/frontends/RELOAD-ENDS-THE-OLD-PAGES-OPENS-PREREGISTRATION.md`):
     - Its line 666 is a pinned cite of lines 733 to 741 of `frontends/shell/src-tauri/src/commands.rs`, at 88ce3c6575a81f248bcc0a203355c3a49a86ca30, sha256 9aa9558733847ee8e2fa46a1bc6d4d4d81ad6cf10677fc53c3ac5d6e509d5343. Those lines at that commit hash to the pin; they are PR 356's test pattern, and their first line is `#[test]`. **It still points at the lines it meant.**
     - Its line 707 lists the form's line 291, whose cite of the same lines of `commands.rs` carries no pin. Lines 733 to 741 of `commands.rs` are other code at main 6ae28e78 (922 lines), at 3b53a1b5 (767), at cc93270f (815) and at the final head (828). **That cite does not point at the lines it meant,** on main before G3 as at the final head. A cite that resolves only because its target grew is not thereby true. The cite is the reload form's, and G3 does not change it. It goes to the daily batch.

4. **The table of the nine removed tests** (ADV-2026-12-12-01 item 2), copied from `state/consults/gates/2026-12-12-g3-export-of-a-new-local-folder-nine-removed-tests-table-worker-report.md` with its two slips corrected (ADV-2026-12-12-04 item 6). "At e42549bd" names the test that pins each property there, or the removal.
   1. `a_license_refusal_reaches_prepare_with_progress_before_any_pin_is_taken`, renamed by a68e08ed: at e42549bd it is `a_license_refusal_reaches_export_with_progress_before_any_pin_is_taken`. Whole.
   2. `a_pending_attempt_121s_old_is_still_taken_within_the_ttl`, removed by 71b7c7e3 with its behaviour. `PENDING_ATTEMPT_TTL` goes, and the 60 s grant takes its place. That grant is pinned by `the_grant_lifetime_is_the_declared_constant`, a different property.
   3. `a_pending_attempt_past_its_ttl_is_treated_as_unknown`, removed by 71b7c7e3 with its behaviour.
   4. `a_second_execute_under_a_running_attempt_id_is_unknown_and_leaves_the_running_token_registered`, removed by 71b7c7e3: at e42549bd it is `a_second_export_of_a_running_dataset_runs_nothing_and_leaves_the_running_token` (R11), with the outcome `ExportRunning`. Whole.
   5. `a_second_execute_on_the_same_attempt_id_is_unknown_not_a_stale_approval`, removed by 71b7c7e3 with its behaviour. The form names it at e42549bd in its line 153 (`PendingAttempt` and `PendingAttempts`) and **its line 159** (`ExecuteOutcome::UnknownAttempt`); the report's "160" was a slip.
   6. `a_successful_publish_is_audited_with_the_shell_dialog_route_and_a_fresh_log_per_attempt`, removed by 71b7c7e3: at e42549bd it is `an_export_records_the_picker_route` (R5), with the route `shell-picker`. Whole. This is the test of ADR-024's audited export.
   7. `the_whole_dataset_scope_carries_no_filter_scope_sentence_with_or_without_a_filter`, removed by a386b6e3. At e42549bd it is replaced by `the_whole_dataset_scope_carries_the_whole_file_filter_sentence_only_with_a_filter_active` (Amendment 11 item 2). The no-filter half is carried. The half that showed no sentence under a filter is removed with its behaviour.
   8. `a_row_predicate_refuses_through_prepare_with_the_p0_message_and_stashes_nothing`, renamed by a68e08ed: at e42549bd it is `a_row_predicate_refuses_through_the_export_with_the_p0_message_and_stashes_nothing`. Whole.
   9. `an_unpinned_dataset_still_refuses_through_the_pin_free_path_but_prepare_now_pins_it`, renamed by a68e08ed: at e42549bd it is `an_unpinned_dataset_still_refuses_through_the_pin_free_path_but_the_export_now_pins_it`. Whole.

   **The 17 claims,** each with the commit that wrote its line, by blame at e42549bd. All 17 are on G3's branch before the merge, so none came in only with the merge.
   - ADR-024 line 99: 4091022d3c4e6dc7dafed29ebddcbd291f7b5354.
   - MULTIPOLYGON-MP1 line 329: 1bf49b25196531ecc44175dfb6abdf52e0e83b21.
   - PUBLISH-APPROVAL-TTL lines 9 and 107: f2052681230089450643c35a38f86de0eb82103f.
   - PUBLISH-APPROVAL-TTL line 218: bf2d2d508d0883ea785016bbe48e32c57116c3e5.
   - PUBLISH-ATTEMPT-LIFECYCLE lines 203, 219 and 220: ff5783296af7fb79d408fd05d7e754a9bded8b1f.
   - PUBLISH-FILTER-SENTENCE line 187: 2869813b10df65d4c6280a69c613af6c8a098dbf.
   - PUBLISH-FILTER-SENTENCE line 198: b005d5556e4d2e7908a756d9463691d1b3d58938.
   - PUBLISH-REFUSAL-CODE lines 97, 98, 99, 102 and 105: 4a2bb003ec9de50780270154d523bcc7b6182484.
   - BUNDLE-REDACTION-SCAN line 222: ed2024c2401500c26d7a2bf2944f995dd43f04e8.
   - MODULE-DOCS-STALE-STATEMENTS line 271: **4fd7aa64f92c13b025dfd45df712092caceb4532**. The report's "4fd7aa64f092" names no commit.

5. **The record that ADV-2026-12-12-05 item 1 orders, in its words, verbatim:**

   ```text
   **The provenance of the two additions (the architect's F1 at 4f1eb71a).** ADR-037's Note 2026-12-12, item 7, and the sentences of KNOWN-LIMITATIONS item 87's comment from "One case writes no session-log line" to "says the same." are the advisor's words in ADV-2026-12-12-04, items 2 and 3, ruled on the code at 8312a5973e98448761d2c795fcc897dba4a2c36e. They are not on the architect's draft, and none is the human's. The note's header and the comment's first sentence name the earlier rulings alone. They were not edited: ADV-2026-12-12-04 item 2 leaves everything above item 7 unedited, and ADV-2026-12-12-05 item 1 places this record here.
   ```

6. **The suites at the final head** (ADV-2026-12-12-05 item 2). No carry is claimed anywhere: every suite below ran at 4f1eb71a itself.
   - **The suites that start no app** (`state/consults/gates/2026-12-12-g3-export-of-a-new-local-folder-suites-that-start-no-app-at-4f1eb71a-tester-report.md`). HEAD was 4f1eb71a at the start and at the end, and the porcelain was empty at both. The folder is `frontends/shell/src-tauri` unless named:
     - `cargo test --locked`: exit 0. The library has 113 passed and 0 failed; `tests/sole_caller_scan.rs` has 2 passed. Both page-check tests ran and passed: `an_export_whose_page_ended_before_its_picker_answered_runs_nothing` and `an_export_of_the_current_page_runs_and_writes_no_page_line`.
     - `cargo fmt -- --check`: exit 0.
     - `cargo clippy --locked --all-targets -- -D warnings`: exit 101, with 2 errors (item 7).
     - `npm run verify` (`frontends/shell`): exit 0.
     - `npx vitest run` (`frontends/shell`): exit 0, with 134 files passed (134) and 1711 tests passed (1711).
     - `node --test` over `scripts/plan`, `scripts/hooks` and `scripts/evidence` (the repository's root): exit 0, with 623 tests, 623 pass and 0 fail.
     - `node scripts/plan/verify.mjs` and `node scripts/plan/queue.mjs --check`: exit 0 each.
   - **The readers search went by name** (the custodian's, at 8312a597). It missed the test that reads the ADR folder: `frontends/shell/src/docs/adrIndex.test.ts` ("the real docs/adr"), which reads ADR-037 with every ADR through `readAdrStatuses`. That was the reviewer's finding 1 at 4f1eb71a. The shell vitest suite that holds that test ran at 4f1eb71a, as above. In `npm run verify` the index check printed `adrIndex: PASS -- 35 ADRs, index in docs/README.md matches every Status line`.
   - **The e2e series** (`state/consults/gates/2026-12-12-g3-export-of-a-new-local-folder-e2e-series-at-4f1eb71a-tester-report.md`). HEAD was 4f1eb71a at the start and at the end. The porcelain was empty at both, and the fixtures' hashes were the same before and after. One warm-up launch built the app, and the six suites reused that build. Each suite ran once, by `npm run <suite>` in `frontends/shell`, and exited 0:
     - `e2e:publish`: 5 steps pass (OPEN, APPROVED', TAKEN', CHANGED' and FILTERED').
     - `e2e:selection`: 18 pass, 0 fail. Its EXPORT-TODAY line is skipped as a recorded observation.
     - `e2e:colour`: PB-E1 to PB-E5 pass.
     - `e2e:console`: 12 steps pass. REGRESS' ran `e2e:regression` and `e2e:admission` on the same app, each exiting 0. MEASURE' is skipped because it is opt-in.
     - `e2e:export-view`: 4 pass, 0 fail.
     - `e2e:command-bar`: 15 steps pass, none skipped.

7. **Clippy** (ADV-2026-12-12-05 item 3). It is not a check of this piece: G3's form does not name it, and CI does not run it. It was observed at 4f1eb71a with exit 101 and two errors:
   - `clippy::large_enum_variant` at `frontends/shell/src-tauri/src/publish.rs` line 226, `pub enum SummaryOutcome`. Blame at the final head gives the line's commit as 71b7c7e301e54b9c33ebf92e1ae8614b10c63c31 (G3 phase 1, the shell host).
   - `clippy::needless_borrows_for_generic_args` at line 2145 of the same file, in its test module. Blame gives 359d42346d558f8c93d4af05b1ed98adf32423ec (a G3 fix).
   - Neither commit is an ancestor of main's 6ae28e78, and `SummaryOutcome` is not in main's publish module there. By blame, both lines are G3's.
   - Nothing is changed for them on this branch. They go to the daily batch as a proposed node, with main's own clippy state.

8. **The push runs at the final head:**
   - **Push:** Ported notices, run 48922419263; Governance CI — plan, queue, site, run 48922419269. Each completed with success.
   - **The pull request's runs at the same head:** Product CI — Rust workspace, run 48922423571; DCO sign-off, run 48922423638; Ported notices, run 48922423557; Rust fmt, run 48922423528; Exposure scan, run 48922423527; Governance CI — plan, queue, site, run 48922423523; Product CI — shell, run 48922423558. Each completed with success.

9. **The size against Amendment 13 item 9,** by `git diff --numstat` from e42549bd:
   - **The worker round of item 10.1,** to fb0be2f8: 4 files, the four that item 9 names, with +180 and −1, **181** lines. The ceiling is 200.
   - **To the final head:** 14 files, with +248 and −1, 249 lines. This takes in the words and claims commits of item 10.2. The ten further files are documents: `KNOWN-LIMITATIONS.md`, ADR-024, ADR-037 and seven forms.
   - The custodian reads item 9's "this round" as item 10.1's worker round, whose code and tests item 9's first bullet names.

10. **The page check** (ADV-2026-12-12-02 items 4 to 6; Amendment 13), by reference to `state/consults/gates/2026-12-12-g3-export-of-a-new-local-folder-page-check-round-worker-report.md`.
    - PE-1 was red at d49be292, at its destination assertion, and green at fb0be2f8.
    - M-PE and M-PE2 were each red at their named assertions and reverted by script.
    - The export of an ended page answers `ExportOutcome::Cancelled`. No string the window shows is added or changed.
    - The declared gap of Amendment 13 item 5 stands, as does the block-on-sight item of its item 7.

11. **The strings of the human's sitting** (ADV-2026-12-12-06 item 3, `state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-06-g3-changes-none-of-the-strings-of-the-humans-sitting-nothing-goes-to-the-human.md`). `state/consults/gates/2026-12-12-g3-export-of-a-new-local-folder-strings-table-for-pr-402-worker-report.md` finds four places changed in two strings, N1 and Y4. The words of both are unchanged. Its one departure: the old-words spans for Y4 and AC10 come from the evidence-reader's part 2 table, which none of the four sources names.

### Amendment 15 — 2026-12-12 — the custodian's, under ADV-2026-12-12-07: the 16 claims that no test file holds, on fifteen lines, pinned superseded at 5d3957d4; records only

The first run of the closing records' commit gate had the node done, and verify-test-claims failed on 16 claims, naming 11 tests, on the fifteen lines below. The closing records went to main at 2723ebcc67f21bec1accb284ed191f05920d12da with the node not done (ledger 1212i). Each line is pinned at 5d3957d41e89f5e14b211319bd4d0c5f138eb72f, the commit that put Amendment 14 on main; the file is the same at 2723ebcc. Each clause says where the test went. No removed or old name is written in this amendment (ADV-2026-12-12-07 items 1 and 2). Nothing above it is edited. The ruling: `state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-07-g3-amendment-15-and-the-node-done-the-shells-clippy-node-six-strings-nodes-the-reload-forms-cite.md`.

1. **Line 242 is superseded:** `governance/forms/frontends/G3-EXPORT-OF-A-NEW-LOCAL-FOLDER-PREREGISTRATION.md:242` @ 5d3957d41e89f5e14b211319bd4d0c5f138eb72f sha256:b8484ec451056d0e5c23fa47a989174d472cf816abc3bc44eee13c298f1035cd. It is row R7's first name. The form's own correction of that row replaced it: its Old is line 804, and its New, at line 808, names `a_dismissed_picker_exports_nothing`, which stands in the shell's `publish.rs`.
2. **Line 581 is superseded:** `governance/forms/frontends/G3-EXPORT-OF-A-NEW-LOCAL-FOLDER-PREREGISTRATION.md:581` @ 5d3957d41e89f5e14b211319bd4d0c5f138eb72f sha256:80386afa398048bef5a4902d38cfa653ba61afc0ed5f5efcfe1bdb5d2388efc4. The line itself says that the test is re-pointed to S-24 and renamed. It stands in the shell's `publish.rs` as `the_viewport_bbox_row_scope_sentence_is_the_advisors_words_with_the_four_numbers`, and its doc comment names S-24 and the advisor's words.
3. **Line 804 is superseded:** `governance/forms/frontends/G3-EXPORT-OF-A-NEW-LOCAL-FOLDER-PREREGISTRATION.md:804` @ 5d3957d41e89f5e14b211319bd4d0c5f138eb72f sha256:b8484ec451056d0e5c23fa47a989174d472cf816abc3bc44eee13c298f1035cd. It is the Old of the form's own correction of row R7. Its New, at line 808, names `a_dismissed_picker_exports_nothing`, which stands in the shell's `publish.rs`.
4. **Line 878 is superseded:** `governance/forms/frontends/G3-EXPORT-OF-A-NEW-LOCAL-FOLDER-PREREGISTRATION.md:878` @ 5d3957d41e89f5e14b211319bd4d0c5f138eb72f sha256:478cdffd54c141cf9b69dc2ba33f0498e2f799888e59e24339075edca257329b. Its two names are rows 6 and 4 of Amendment 14 item 4. They stand in the shell's `publish.rs` as `an_export_records_the_picker_route` (R5) and `a_second_export_of_a_running_dataset_runs_nothing_and_leaves_the_running_token` (R11).
5. **Line 1091 is superseded:** `governance/forms/frontends/G3-EXPORT-OF-A-NEW-LOCAL-FOLDER-PREREGISTRATION.md:1091` @ 5d3957d41e89f5e14b211319bd4d0c5f138eb72f sha256:c1c30870e7d41ce3b4904195b828f9c0a44d595c1163ae00e2291cbe74797a58. Its name is row 4 of Amendment 14 item 4. It stands in the shell's `publish.rs` as `a_second_export_of_a_running_dataset_runs_nothing_and_leaves_the_running_token` (R11).
6. **Line 1095 is superseded:** `governance/forms/frontends/G3-EXPORT-OF-A-NEW-LOCAL-FOLDER-PREREGISTRATION.md:1095` @ 5d3957d41e89f5e14b211319bd4d0c5f138eb72f sha256:5cde72fd535ad252bb4c6219b500e7111e5591bd047bb77754ed2cad65820d74. Its name is row 4 of Amendment 14 item 4. It stands in the shell's `publish.rs` as `a_second_export_of_a_running_dataset_runs_nothing_and_leaves_the_running_token` (R11).
7. **Line 1633 is superseded:** `governance/forms/frontends/G3-EXPORT-OF-A-NEW-LOCAL-FOLDER-PREREGISTRATION.md:1633` @ 5d3957d41e89f5e14b211319bd4d0c5f138eb72f sha256:3a47cd712ba988702f891a854d44b3f68b7091d1311cd3c064e44405860224eb. It is row 1 of Amendment 14 item 4. It stands under the name the row gives, `a_license_refusal_reaches_export_with_progress_before_any_pin_is_taken`.
8. **Line 1634 is superseded:** `governance/forms/frontends/G3-EXPORT-OF-A-NEW-LOCAL-FOLDER-PREREGISTRATION.md:1634` @ 5d3957d41e89f5e14b211319bd4d0c5f138eb72f sha256:0e730041f6154670f73450a1dbabdb054428697924d210f0684469cd646acf0b. It is row 2 of Amendment 14 item 4. The test was removed with its behaviour.
9. **Line 1635 is superseded:** `governance/forms/frontends/G3-EXPORT-OF-A-NEW-LOCAL-FOLDER-PREREGISTRATION.md:1635` @ 5d3957d41e89f5e14b211319bd4d0c5f138eb72f sha256:35668206f5a7e58258358a3287d65256e78280443e9ffed7efcfccdfd7b6e89b. It is row 3 of Amendment 14 item 4. The test was removed with its behaviour.
10. **Line 1636 is superseded:** `governance/forms/frontends/G3-EXPORT-OF-A-NEW-LOCAL-FOLDER-PREREGISTRATION.md:1636` @ 5d3957d41e89f5e14b211319bd4d0c5f138eb72f sha256:e796fa8345b2430e768334d9363a0ac5c3e6dfc3aa790bcc2b4379047f6810d3. It is row 4 of Amendment 14 item 4. It stands under the name the row gives, `a_second_export_of_a_running_dataset_runs_nothing_and_leaves_the_running_token` (R11).
11. **Line 1637 is superseded:** `governance/forms/frontends/G3-EXPORT-OF-A-NEW-LOCAL-FOLDER-PREREGISTRATION.md:1637` @ 5d3957d41e89f5e14b211319bd4d0c5f138eb72f sha256:24904e2cb2bceb49f92a2e449e38c47cacbaaffafc417e1e89081eab326c02f8. It is row 5 of Amendment 14 item 4. The test was removed with its behaviour.
12. **Line 1638 is superseded:** `governance/forms/frontends/G3-EXPORT-OF-A-NEW-LOCAL-FOLDER-PREREGISTRATION.md:1638` @ 5d3957d41e89f5e14b211319bd4d0c5f138eb72f sha256:7cbc6647cbd1db900b505106ee3c12afa63fe5ddd85003dd2426d0be6ecfd911. It is row 6 of Amendment 14 item 4. It stands under the name the row gives, `an_export_records_the_picker_route` (R5).
13. **Line 1639 is superseded:** `governance/forms/frontends/G3-EXPORT-OF-A-NEW-LOCAL-FOLDER-PREREGISTRATION.md:1639` @ 5d3957d41e89f5e14b211319bd4d0c5f138eb72f sha256:7c39eda1da2341fa6e2aa3a544e4879058b59ecfe9a1cb0bf0417b6aac808029. It is row 7 of Amendment 14 item 4. Its replacement stands, `the_whole_dataset_scope_carries_the_whole_file_filter_sentence_only_with_a_filter_active`. The no-filter half is carried; the half that showed no sentence under a filter went with its behaviour.
14. **Line 1640 is superseded:** `governance/forms/frontends/G3-EXPORT-OF-A-NEW-LOCAL-FOLDER-PREREGISTRATION.md:1640` @ 5d3957d41e89f5e14b211319bd4d0c5f138eb72f sha256:40245f2108d67f6866e300465a9d5371f6d24d82753faa7a2fb5a09c3a00e931. It is row 8 of Amendment 14 item 4. It stands under the name the row gives, `a_row_predicate_refuses_through_the_export_with_the_p0_message_and_stashes_nothing`.
15. **Line 1641 is superseded:** `governance/forms/frontends/G3-EXPORT-OF-A-NEW-LOCAL-FOLDER-PREREGISTRATION.md:1641` @ 5d3957d41e89f5e14b211319bd4d0c5f138eb72f sha256:a980a378a663e2f96c300a1c2a8bd5557e381143c80b717cd0d40c3aace7b67e. It is row 9 of Amendment 14 item 4. It stands under the name the row gives, `an_unpinned_dataset_still_refuses_through_the_pin_free_path_but_the_export_now_pins_it`.

Read the last amendment first.
