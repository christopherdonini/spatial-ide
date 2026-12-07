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
