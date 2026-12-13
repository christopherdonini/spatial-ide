# G3, the export of a new local folder: the architect's final Amendment 1 (45 items), way (A), the draft the form's Amendment 1 is appended from

*Filed by the custodian through a script from the final message of the architect (Opus), the agent of the revised draft resumed a second time under ADV-2026-12-07-15, so the facts below span its three rounds; by the facts script its first call was at 2026-12-07T04:59:13.956Z and its last at 2026-12-07T05:48:59.139Z, on claude-opus-5-5 alone, its calls Read 44, Grep 148, SubagentHandback 5. Received before 2026-12-07T05:53:36Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (45113 bytes, sha256 80aac3d9d660ed92bfd5ebb67e3035012b67925cfb352f410f9832767d5fbf8c). Nothing is changed. Its amendment, the fenced block, is appended to the form by script, `governance/forms/frontends/G3-EXPORT-OF-A-NEW-LOCAL-FOLDER-PREREGISTRATION.md`, with one change: its heading takes the form's dash style and the date.*

---

G3 AMENDMENT 1 FINAL: DRAFTED (45 items)

**Read basis.** Main at 4d456ab4, read in D:/wt/read-1207c (detached, read-only), and my revised draft in D:/wt-data/g3-am1. I changed no file.

**Placement.**
- The seam is item 18. Its first Old is the `e2e-test-surface.ts` bullet in §2, "the page, what changes"; its second is the `App.command.test.tsx` line in §4, "What holds the old behaviour".
- Row P9 is in item 27, under the P6 row's Old, after P7 and P8.

`````text
### Amendment 1 (a declaration before code, written before any code and before any outcome on the gates' findings)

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
`````

## Source map

Items 1–17, 19–26, 28–36, 40–44 are those of the revised draft. "Rev" is the revised draft's number.

| Item | Rev | Source | Change in this round |
|---|---|---|---|
| 1–5 | 1–5 | as there | none |
| 6 | 6 | ADV-13 items 1, 5; ADV-14 items 4, 6 | adds S-24's mark, the fact that the mark is not published, the test's new name and doc calling S-24 the advisor's words, and the `ROW_SCOPE` prefix |
| 7–15 | 7–15 | as there | none |
| 16 | 16 | + ADV-14 item 1; ADV-15 G3 item 1 | way (b) and the bracket fall; one New, with the wait in the panel and the size-0 sentence |
| 17 | 17 | as there | none |
| 18 | new | ADV-14 item 2 | the seam: my revised report's proposed item, verbatim, plus one sentence and P9; the §4 list bullet |
| 19–26 | 18–25 | as there | renumbered |
| 27 | 26 | + ADV-14 items 1, 2 | P7 changed (see the lists below); P9 added |
| 28–36 | 27–35 | as there | renumbered |
| 37 | 36 | + ADV-14 item 2 | 800 becomes 850, for P9 (see the lists below) |
| 38 | 37 | + ADV-14 item 3 | 44 becomes 48; the joining files are named |
| 39 | new | ADV-14 item 4 | the registry line on §8 item 9 |
| 40–44 | 38–42 | as there | renumbered |
| 45 | 43 | + ADV-14 items 4, 5 | S-19 and S-20 take the new fences; a marks bullet is added; the lead is revised |

## Grep counts

All counts are by the Grep tool, count mode, on `governance/forms/frontends/G3-EXPORT-OF-A-NEW-LOCAL-FOLDER-PREREGISTRATION.md` under D:/wt/read-1207c. The regex was escaped, and anchored with ^ and $ where the Old is a whole line. Every count is 1.
- **Counted in the earlier rounds at the same commit:** the Olds of items 2–17 (item 8 has two), 19–26, 28–33, 35–38 and 40–45, the same Olds as revised items 2–43. The brief says the form is unchanged on main since.
- **Counted this round:**
  - item 18 Old 1, the `e2e-test-surface.ts` bullet, anchored: 1;
  - item 18 Old 2, the `App.command.test.tsx` line, anchored: 1;
  - item 39, §8 item 9, anchored: 1.
- **No Old:** items 1 and 34.

| Item | Count | Item | Count | Item | Count |
|---|---|---|---|---|---|
| 2 | 1 | 16 | 1 | 31 | 1 |
| 3 | 1 | 17 | 1 | 32 | 1 |
| 4 | 1 | 18 (both Olds) | 1, 1 | 33 | 1 |
| 5 | 1 | 19 | 1 | 35 | 1 |
| 6 | 1 | 20 | 1 | 36 | 1 |
| 7 | 1 | 21 | 1 | 37 | 1 |
| 8 (both Olds) | 1, 1 | 22 | 1 | 38 | 1 |
| 9 | 1 | 23 | 1 | 39 | 1 |
| 10 | 1 | 24 | 1 | 40 | 1 |
| 11 | 1 | 25 | 1 | 41 | 1 |
| 12 | 1 | 26 | 1 | 42 | 1 |
| 13 | 1 | 27 | 1 | 43 | 1 |
| 14 | 1 | 28 | 1 | 44 | 1 |
| 15 | 1 | 29 | 1 | 45 | 1 |
| | | 30 | 1 | | |

No two items share an Old.
- Item 18's first Old (the `e2e-test-surface.ts` bullet) is not item 17's (the `surfaceRegistry.ts` bullet).
- Item 18's second Old (the `App.command.test.tsx` line) is not item 31's (the `recorder.ts` line).

## Step 8 lists

**What changed from the revised draft, item by item:**
- **Header:** names ADV-2026-12-07-14 items 1 to 6 and ADV-2026-12-07-15 G3 item 1.
- **Item 6:**
  - S-24 carries a visible `[P6 placeholder] ` prefix, as `FILTER_SCOPE_SENTENCE` does in `publish.rs`.
  - Today `row_scope` reaches only `PublishPromptData`, not `PublishRequest` (`prepare_with_query`), so the mark is not published.
  - The test's new name and doc call S-24 the advisor's words.
  - `ROW_SCOPE` and Y2 take the prefix.
- **Item 16:**
  - Way (b) and the advisor bracket fall.
  - The store's change, heard by the panel's `subscribeViewBox` listener, withdraws at once.
  - One trailing `debounce(…, VIEWPORT_QUERY_MIN_INTERVAL_MS)` lives in `PublishPanel.tsx`, and the settled box is read from `getViewBox()` when it ends.
  - There is no new prop, and `candidateArmSession.ts` is not touched.
  - The wait is "the only wait this piece adds", with no bound and no measure.
  - The size-0 sentence is added, citing `PublishPanelProps.getViewBox`'s doc.
  - The key holds the box under Current view.
- **Item 18 (new):** the seam. My proposed item is verbatim, from "a run is reported" to "join §4's list." (its "§2, the page, what changes (added):" label is the item's heading). Added after it: the human's words are kept unchanged (ADV-14 item 2), and test P9. A §4 bullet names the three files.
- **Item 27:**
  - **P7:** its assertion now includes the case "under Current view the view box alone differs". Its mutation changes from "the predicate returns true without comparing the keys" to "the key leaves out the view box", the case the New makes binding.
  - **P9 is added in `App.selection.test.tsx`**, the suite that renders App with the real panel and already drives the open-during-export ask (RB12d).
- **Item 37:** test lines added go from 300 to 800 up to 300 to 850, for P9. I did this as a consequence of ADV-14 item 2; the ruling did not name it, so the advisor may wish to see it.
- **Item 38:** at most 48, naming the files that join; `App.tsx` counts once.
- **Item 39 (new):** §8 item 9 does not read on the registry's effect texts; the four are listed for the human's sight.
- **Item 45:**
  - S-19 and S-20 carry ADV-14 item 5's words, and keep their locators.
  - The lead is revised.
  - A "The marks" bullet is added.
- **Everything else:** renumbered from item 18 on; the cross-references in item 38 now point to 31 and 18.

**What I could not place:**
1. **No row pins the wait itself** (withdrawal at once, then one request after the settle). P7 pins the key and box comparison only. A fake-timer panel test could pin the wait, but `PublishPanel.test.ts` renders statically today, so I propose no row.
2. **`App.colour.test.tsx` imports the `ExportRunEnd` type** and holds a promise that never resolves. It compiles whatever shape `ExportRunEnd` takes, so I did not add it to the list. If the worker has to change it, it is one file over the declared list, inside the ceiling of 48 only if another file is not touched.
3. **Leads for the batch, not this piece** (ADV-14 item 6; ADV-15 G3 item 1):
   - the kernel's trim, with `approval.rs`'s module doc ("ASCII whitespace");
   - whether ordinary use brings the map to a size of 0 (layout lane).

**User-visible words in the amendment that are mine:** none. S-17 to S-25 and the ADR-024 sentence are the advisor's fences, byte for byte. The `[P6 placeholder] ` prefix is the existing mark, not new words. `ExportRunning` and `NameRefused` are proposed type names.

## Files read this round (all under D:/wt/read-1207c unless named)

- `D:/wt-data/g3-am1/amendment-1-revised-draft-architect-1207.md`: the amendment's items 38 to 42 and the could-not-place list, items 1 to 6; the seam item was byte-copied from there.
- `frontends/shell/src-tauri/src/publish.rs`:
  - Grep on `P6 placeholder` and `row_scope`;
  - read: the `PublishPromptData` fields `row_scope` and `filter_scope` with their docs; the head of `prepare_with_query`; the `PublishPromptData` built at its end.
- `frontends/shell/src/publish/PublishPanel.test.ts`: Grep on its imports.
- `frontends/shell/src/App.selection.test.tsx`: Grep on the run, ask and panel names (RB7, RB12d).
- `governance/forms/frontends/G3-EXPORT-OF-A-NEW-LOCAL-FOLDER-PREREGISTRATION.md`: the three new Grep counts.
- **From the earlier rounds and not re-read:**
  - the form, whole;
  - `PublishPanel.tsx`, whole;
  - `OpenDuringExportAsk.tsx`, whole;
  - `App.tsx`, `WorkingCanvas.tsx`, `viewportBbox.ts` and `scope.ts`, in the parts listed then;
  - `streaming/debounce.ts` and `streaming/viewportStreamManager.ts`, the Grep hits for `debounce` and `VIEWPORT_QUERY_MIN_INTERVAL_MS`.

REPORT PATH: state/drafts/2026-12-07-g3-export-of-a-new-local-folder-amendment-1-final-architect.md

No call was refused.
