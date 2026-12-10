# G3, the export of a new local folder: the architect's revised Amendment 1 to ADV-2026-12-07-13 (43 items), a draft, not the form

*Filed by the custodian through a script from the final message of the architect (Opus), asked under ADV-2026-12-07-13. It is a draft: nothing of it is appended to the form. The advisor answered its points in ADV-2026-12-07-14 (`state/directives/2026-12-07-advisor-ruling-adv-2026-12-07-14-g3-way-a-by-one-wait-the-seam-taken-the-files-ceiling-the-marks-and-the-words-of-s-19-and-s-20.md`) from the custodian's message, without reading it; the architect's final amendment follows; by the facts script its first call was at 2026-12-07T04:59:13.956Z and its last at 2026-12-07T05:09:56.356Z, on claude-opus-5-5 alone, its calls Read 28, Grep 116, SubagentHandback 1. Received before 2026-12-07T05:12:54Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (49762 bytes, sha256 e83126daa62bd7a4e09e1f7d43bbfd5f856540e614b74b3f89a47431ac3a6816). Nothing is changed.*

---

G3 AMENDMENT 1 REVISED: DRAFTED (43 items)

Read basis: main @ 4d456ab4, in D:/wt/read-1207c (detached, read-only), plus my draft in D:/wt-data/g3-am1. I changed no file.

`````text
### Amendment 1 (a declaration before code, written before any code and before any outcome on the gates' findings)

Made from the architect's form gate and the reviewer's form gate of 2026-12-07 (gate-log rows 1038 and 1039), with the choices of ADV-2026-12-07-11 items 2 to 12 and the words and answers of ADV-2026-12-07-13 items 1 to 11. It touches §1, §2 (K-c, H-a, H-b, H-c, H-e, the page, Platform, the items table), §4, §5, §7, §8, §9 and the strings list, and invalidates nothing. Each Old below is byte-copied from the form as it stands at main 4d456ab4 and stands once in it; each New governs from this amendment. Each item's source is on its own line.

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
   Source: ADV-2026-12-07-13 items 1 and 5 (S-24).
   Old:
~~~text
  - Composes the row-scope sentence (`PublishScope::row_scope_sentence`), the filter sentence (`filter_scope_sentence`) and the columns (`compose_published_columns(style_attributes)`).
~~~
   New:
~~~text
  - Composes the row-scope sentence (`PublishScope::row_scope_sentence`), the filter sentence (`filter_scope_sentence`) and the columns (`compose_published_columns(style_attributes)`).
  - Under Current view the row-scope sentence is S-24, in place of today's words, which name the click (`row_scope_sentence`'s `ViewportBbox` arm). Today's words are the human's typed words, as the `publish.rs` test `the_viewport_bbox_row_scope_sentence_is_the_humans_words_with_the_four_numbers` records. That test is re-pointed to S-24, and its name and doc comment are changed so that neither calls S-24 the human's words. `e2e/export-view.mjs`'s `ROW_SCOPE` pattern and walkthrough row Y2, both already in §4, follow it.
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
    Source: architect 6 (S-18); ADV-2026-12-07-11 items 5 (S-23) and 12 (the added bullets); ADV-2026-12-07-13 item 11. One item, because all of them touch this line.
    [For the advisor, not form text: the New is written two ways, (a) and (b), under ADV-2026-12-07-13 item 11, because the panel holds no settled value of the view today. One way is kept before the commit; this bracket and the other way fall.]
    Old:
~~~text
- The panel's new states settle `NameTaken` (S-6) and `SummaryChanged` (S-8) as refusals. The user clears them by clicking Export again; the panel never re-calls by itself.
~~~
    New, way (a), a settled value of the view added:
~~~text
- The panel's new states settle `NameTaken` (S-6), `SummaryChanged` (S-8), `ExportRunning` (S-18) and `NameRefused` (S-23) as refusals. The user clears them by clicking Export again; the panel never re-calls by itself.
- **When the page takes the summary again** (ADV-2026-12-07-11 item 12; ADV-2026-12-07-13 item 11). No new timer is added and no bound is named.
  - While the Export section is open, the page calls `publishSummary` when the section opens, and again whenever one of the summary's four inputs changes: the dataset handle, the style, the row-scope choice or the filter flag. Under Current view it also calls it whenever the settled view box changes, and never on every move of the camera.
  - The settled view box is a value this piece adds. The panel holds none today: `getViewBox` is read at call time, and the store behind it (`createViewBoxStore`, written by `App.tsx`'s `showBox`) changes on every pan or zoom tick. The settled box is written where each arm's existing viewport debounce fires (`App.tsx`'s `[admitted]` effect, `debounce(…, VIEWPORT_QUERY_MIN_INTERVAL_MS)`, for the baseline arm; `candidateArmSession.ts`'s own debounce, reached through `makeCandidateViewportDispatcher`, for the candidate arm) and where the canvas reports a view with no pan (`onViewShown`, `onViewportWithinLastQuery`). It is passed to the panel beside `getViewBox`. This way touches `App.tsx` and `candidateArmSession.ts`, which the form does not yet name.
  - It stages the scope (`stageScope`) with each summary it asks for.
  - The page keys each summary by the inputs it was asked for, the settled box among them under Current view. The Export section shows a summary, and enables the Export button, only while that key equals the key of the current inputs. So from an input change until the summary for the current inputs arrives, the earlier summary is withdrawn and the button is disabled. An answer for inputs that are no longer current is never shown and never enables the button.
  - At the click, `checkStagedScope` runs against the scope staged with the shown summary, before `publishExport` is called; a refusal there shows S-22. `publishExport` is sent the inputs the shown summary was asked for, with its digest. Under Current view the box sent is the shown summary's, which its row scope names in S-24's words.
  - One predicate of the panel (its name the worker's choice) holds the key comparison; P7 pins it.
~~~
    New, way (b), no settled value; a camera move alone takes no summary:
~~~text
- The panel's new states settle `NameTaken` (S-6), `SummaryChanged` (S-8), `ExportRunning` (S-18) and `NameRefused` (S-23) as refusals. The user clears them by clicking Export again; the panel never re-calls by itself.
- **When the page takes the summary again** (ADV-2026-12-07-11 item 12; ADV-2026-12-07-13 item 11). No new timer is added and no bound is named.
  - While the Export section is open, the page calls `publishSummary` when the section opens, when Current view becomes available (`currentViewAvailable`), and again whenever one of the summary's four inputs changes: the dataset handle, the style, the row-scope choice or the filter flag. A move of the camera alone asks for no summary and withdraws none.
  - Under Current view the summary is asked for on the view box read by `getViewBox` when it is asked for, and carries that box. No settled value is added: the panel holds none today (`getViewBox` is read at call time, and the store behind it changes on every pan or zoom tick).
  - It stages the scope (`stageScope`) with each summary it asks for.
  - The page keys each summary by the four inputs it was asked for; the box travels with the summary and is not part of the key. The Export section shows a summary, and enables the Export button, only while that key equals the key of the current inputs. So from an input change until the summary for the current inputs arrives, the earlier summary is withdrawn and the button is disabled. An answer for inputs that are no longer current is never shown and never enables the button.
  - At the click, `checkStagedScope` runs against the scope staged with the shown summary, before `publishExport` is called; a refusal there shows S-22. `publishExport` is sent the inputs the shown summary was asked for, with its digest and, under Current view, its box. So after a pan, Export exports the extent the shown summary names in S-24's words, not the extent the map then shows.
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

18. §2, Platform (R3 Portability).
    Source: architect 14.
    Old:
~~~text
macOS and Linux get no claim; their picker and replace-prompt behaviour is gap D-1.
~~~
    New:
~~~text
Owning boundary: native integration and packaging, `frontends/shell/src-tauri` (the picker) and `frontends/shell/src` (the page). Grades: Windows 10 22H2 with WebView2 supported, by §4's tests and the operator's row G12; macOS and Linux unavailable, because the shell is not built there (`KNOWN-LIMITATIONS.md` item 1), so no test runs and no claim is made there. Their picker is gap D-4; the replace prompt, on any platform, is gap D-1. The deferral is recorded in D-4 and in KNOWN-LIMITATIONS item 1, which this piece does not change.
~~~

19. §2, the eleven items table, row 10.
    Source: ADV-2026-12-07-11 item 10.
    Old:
~~~text
words from ADV-2026-12-06-41 item 1 with the one replacement of ADV-2026-12-06-43 item 3, copied by the custodian's script
~~~
    New:
~~~text
words from ADV-2026-12-06-41 item 1 with the one replacement of ADV-2026-12-06-43 item 3 and the one sentence of ADV-2026-12-07-11 item 10, copied by the custodian's script
~~~

20. §4, row K3, mutation.
    Source: reviewer L.
    Old:
~~~text
add `if req.destination.exists() { return Err(DestinationExists) }` in `preflight_pinless_parts`
~~~
    New:
~~~text
add `if req.destination.exists() { return Err(PublishError::DestinationExists { path: req.destination.display().to_string() }); }` in `preflight_pinless_parts`
~~~

21. §4, row R1, mutation.
    Source: reviewer I.
    Old:
~~~text
| call `grants.add` in the summary |
~~~
    New:
~~~text
| the summary creates its host-made destination (`std::fs::create_dir_all`); the grant clause is structural: the summary's inner function takes no `GrantSet` |
~~~

22. §4, row R6.
    Source: architect 10.
    Old:
~~~text
(the boundary is given a destination other than the picked one, and refuses with `ApprovalRefused`)
~~~
    New:
~~~text
(the picked destination's final component is `parcels`; the boundary is given a destination in another folder whose final component is `other`, with a grant minted `DestinationScope::exact` for it, and refuses with `ApprovalRefused`)
~~~

23. §4, row R7.
    Source: reviewer G; ADV-2026-12-07-11 item 9.
    Old:
~~~text
| R7 | same · `a_dismissed_picker_after_a_success_exports_nothing` | does not compile | the picker-cancel arm falls back to the last destination |
~~~
    New:
~~~text
| R7 | same · `a_dismissed_picker_exports_nothing` (the shared inner function takes the picker's answer as `Option<PathBuf>`; `None` returns `PickerCancelled` with no grant, no audit line and no file) | does not compile | the `None` arm continues with `PathBuf::from(&default_name)` |
~~~

24. §4, a new row R12, after R10.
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

25. §4, row P5, mutation.
    Source: reviewer J.
    Old:
~~~text
| re-render `<PublishDialog>` in the panel |
~~~
    New:
~~~text
| render an `<input className="publish-dialog-phrase">` in `PublishControls` |
~~~

26. §4, new rows P7 and P8, after P6.
    Source: ADV-2026-12-07-11 item 12 (P7); ADV-2026-12-07-13 item 2 (P8). One item, because both follow this row.
    Old:
~~~text
| P6 | same · the success view's Details carry the style hash, the grantor, the source hash and the audit path | fails | omit the audit path |
~~~
    New:
~~~text
| P6 | same · the success view's Details carry the style hash, the grantor, the source hash and the audit path | fails | omit the audit path |
| P7 | same · a summary of an earlier state never enables Export: with the shown summary's inputs key unequal to the current inputs key, `PublishControls` renders no summary and the Export button disabled; with the keys equal, the summary and an enabled button | fails: no such predicate | the predicate returns true without comparing the keys |
| P8 | same · after `NameRefused`, `publishExport` was called exactly once and S-23 is shown, not S-8 | fails | settle `NameRefused` as `SummaryChanged` |
~~~

27. §4, row E-APPROVED′, mutation.
    Source: architect 9.
    Old:
~~~text
the seam builds the old `ShellApproval`
~~~
    New:
~~~text
`ShellPickerApproval::route` returns `ApprovalRoute::ShellDialog`
~~~

28. §4, row E-CHANGED′.
    Source: reviewer H.
    Old:
~~~text
| E-CHANGED′ (new; the summary is taken, then the filter is changed, then the export is called with the old digest) | same | the step is absent | skip the digest comparison (the destination appears) |
~~~
    New:
~~~text
| E-CHANGED′ (new; the summary is taken and its digest kept, then the style is changed — a change `checkStagedScope` does not watch — then `publishExportWithDestination` is called with the kept digest) | same | the step is absent | skip the digest comparison (the destination appears) |
~~~

29. §4, Removed tests.
    Source: architect 7.
    Old:
~~~text
- the `publish.rs` tests of `PendingAttempts`, the TTL and `execute(typed_phrase)`.
~~~
    New:
~~~text
- the `publish.rs` tests whose property goes with the piece: `PendingAttempts`'s single use and prune, `PENDING_ATTEMPT_TTL`, a phrase that does not match, and `ExecuteOutcome::UnknownAttempt`, each named in the PR body. Every other `publish.rs` test that calls `prepare`, `prepare_with_progress`, `execute` or `execute_with_progress` is re-pointed to the shared inner function and keeps its assertion, among them `seventy_sequential_prepare_execute_cycles_never_hit_the_grant_ceiling`, `a_concurrent_prepare_is_not_held_behind_a_running_publishs_grant_lock`, `a_grant_added_while_a_publish_runs_survives_that_publishs_consumption`, `execute_with_progress_emits_every_phase_reached_stamped_with_the_right_attempt_id` (stamped with step 4's key), `an_execute_time_publish_refusal_carries_its_typed_code_and_a_permission_refusal_does_not`, `a_publish_whose_styled_column_holds_a_path_is_refused_by_the_redaction_scan_and_nothing_reaches_the_destination` and `exit_requested_cancels_a_running_publish_and_its_staging_directory_is_removed`. `a_successful_publish_is_audited_with_the_shell_dialog_route_and_a_fresh_log_per_attempt` becomes R5. `a_second_execute_under_a_running_attempt_id_is_unknown_and_leaves_the_running_token_registered` becomes R11.
~~~

30. §4, what holds the old behaviour: two kernel doc comments.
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

31. §4, KNOWN-LIMITATIONS.
    Source: reviewer M.
    Old:
~~~text
items 5, 8, 42, 58 and 66 name the approval dialog
~~~
    New:
~~~text
items 5, 8, 42, 59 and 66 name the approval dialog
~~~

32. §4, documents: the docs-lane lead.
    Source: reviewer O.
    Old:
~~~text
  - `docs/02_Architecture.md` and `docs/adr/ADR-026-…`: a lead for the docs lane after the piece merges (ADV-2026-12-06-41 item 10). An ADR is only ever appended to.
~~~
    New:
~~~text
  - `docs/02_Architecture.md`, `docs/adr/ADR-026-…`, ADR-020's Consequences bullet on `commands::binding_publish_prepare_e2e_destination`, and `docs/README.md`'s ADR-024 index line: a lead for the docs lane after the piece merges (ADV-2026-12-06-41 item 10). An ADR is only ever appended to.
~~~

33. §5, invalidator 3 (added).
    Source: reviewer S.
    It is observed at walkthrough rows G1 to G6 and G12 at the sitting; if it is observed after the merge, the piece stays in no release and the human is told.

34. §5, declared gaps: D-6.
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

35. §7, Budget: product lines removed (a declaration before code, ADV-2026-12-07-11 item 6).
    Source: reviewer F; ADV-2026-12-07-11 item 6.
    Old:
~~~text
  - product lines removed: 350 to 700;
~~~
    New:
~~~text
  - product lines removed: 950 to 1600 (from 947, the whole items §2 removes, counted by script at a1d6124e);
~~~

36. §7, Budget: test lines added (a declaration before code, ADV-2026-12-07-13 item 7).
    Source: ADV-2026-12-07-13 item 7.
    Old:
~~~text
  - test lines added: 300 to 600;
~~~
    New:
~~~text
  - test lines added: 300 to 800 (the architect's estimate: R11, R12, P7 and P8 add about 150 to 200 lines to the 600 declared before this amendment);
~~~

37. §7, Budget: files touched (a declaration before code, ADV-2026-12-07-11 item 6).
    Source: ADV-2026-12-07-11 item 6; ADV-2026-12-07-13 items 5 and 6.
    The two kernel doc files of this amendment's item 30 join §4's list. S-24 and S-25 touch no file the form does not already touch: `publish.rs`, `e2e/export-view.mjs`, `MANUAL-WALKTHROUGH.md` and `surfaceRegistry.ts`.
    Old:
~~~text
  - files touched: at most 40.
~~~
    New:
~~~text
  - files touched: at most 44.
~~~

38. §8, item 14, and a new item 15.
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

39. §9, the clause checks: the note's added sentence and the new strings.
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

40. §9, posture point 2.
    Source: architect 3; ADV-2026-12-07-11 item 8.
    Old:
~~~text
2. The approval's check proves that the destination executed is the destination picked.
~~~
    New:
~~~text
2. The boundary's checks show that the destination executed is the destination picked: the grant is scoped exactly to the picked destination, and the approval's answer is that destination's final component.
~~~

41. §9, posture (a): the merge waits for the human's answer on docs/09's sentence.
    Source: ADV-2026-12-07-11 item 11; ADV-2026-12-07-13 item 4.
    Old:
~~~text
Either answer goes to the human.
~~~
    New:
~~~text
Either answer goes to the human. ADV-2026-12-07-12 is the advisor's draft of the human's words on that sentence. The merge waits for the human's answer to it; the form gates' narrow reads and the code do not.
~~~

42. Strings, S-9.
    Source: reviewer R.
    Old:
~~~text
- **S-9** (executing phase and its cancel, moved to export wording): Exporting… · Cancel export · Cancelling
~~~
    New:
~~~text
- **S-9** (executing phase and its cancel, moved to export wording): Exporting… · Cancel export · Cancelling (the last kept unchanged; verbatim, `frontends/shell/src/publish/PublishPanel.tsx`, `PublishControls`: `Cancelling`)
~~~

43. Strings: S-17 replaced; S-18 to S-25 added.
    Source: ADV-2026-12-07-11 items 5 (S-17, S-23) and 7 (numbered once); ADV-2026-12-07-13 items 1 (the words of S-18 to S-25), 5 (S-24) and 6 (S-25); reviewer P as ADV-2026-12-07-11 item 7 changes it; architect 6 (S-18). One item, because all of them touch this place in the list.
    The S-17 words are byte-copied from the fence of ADV-2026-12-07-11 item 5. The words of S-18 to S-25 are byte-copied from the fences of ADV-2026-12-07-13 item 1. They are not the human's words and not in force. Each stays a marked P6 placeholder until the human's sitting, as the form has it for the page's strings; the Console's effect texts, S-19, S-20, S-21 and S-25, take the form the registry's rows have today (ADV-2026-12-07-13 item 1).
    Old:
~~~text
- **S-17** (the CLI reader's refused reason for a `"shell-picker"` record with `ApprovalRefused`; the fence of ADV-2026-12-06-43 item 1, by item 4; its second half covers test R6's case, a destination other than the picked one): the approval from the app's Save picker did not hold for this export (it no longer matched what was shown, or its destination was not the one picked)
~~~
    New:
~~~text
- **S-17** (the CLI reader's refused reason for a `"shell-picker"` record with `ApprovalRefused`; the fence of ADV-2026-12-07-11 item 5, which replaces the fence of ADV-2026-12-06-43 item 1; its second clause covers test R6's case, a destination other than the picked one, and its third gap D-6): the approval from the app's Save picker did not hold for this export (it no longer matched what was shown, its destination was not the one picked, or the folder's name began or ended with a space)
- **S-18** (the page's refusal of a second export of the same dataset while one runs; shown in the Export section when the host answers `ExportRunning`): An export of this dataset is already running, so nothing was started. Wait for it to finish, or cancel it, then choose Export interactive map… again.
- **S-19** (the Console's `effect` text for the class B row `binding_publish_summary` in `surfaceRegistry.ts`; shown in each Console entry that command records): reads what an export would hold and returns it as a summary with a digest the host makes: the row scope, the filter sentence, the columns and the style hash. It mints no grant, pins nothing, opens no audit log and writes no file (ADR-024).
- **S-20** (the Console's `effect` text for the class B row `binding_publish_export` in `surfaceRegistry.ts`; shown in each Console entry that command records): opens the native OS Save picker host-side, refuses a name that is already taken before anything else, mints a single-use, TTL-bounded PublishGrant for exactly the picked destination from facts the host itself holds, and runs the permission boundary with the picker's answer as the approval; an export that no longer matches the summary's digest is refused there (ADR-024).
- **S-21** (the Console's `effect` text for the class B row `binding_publish_export_e2e_destination` in `surfaceRegistry.ts`; shown in each Console entry that command records, in debug builds only, where the command exists): dev-only E2E test seam, compiled out of every release build (#[cfg(debug_assertions)] on both its definition and its handler registration): mirrors binding_publish_export but accepts a destination string directly, standing in for the native Save picker and for the approving click, which no CDP-driven E2E suite can reach; the grant is still minted host-side from that destination.
- **S-22** (the page's refusal when the scope changed, `scopeChangedOutcome` in `PublishPanel.tsx`: today's sentence but for its two clauses on preparing, which name a Prepare step that will not exist; `SCOPE_CHANGE_WORDS` are kept and fill `${what}` as today; shown in the Export section when `checkStagedScope` refuses at the Export click): The export was not run, because ${what} changed after the summary was shown. Nothing was written. Check the summary, then choose Export interactive map… again.
- **S-23** (the page's refusal of gap D-6, a picked folder whose name begins or ends with a space; shown in the Export section when the host answers `NameRefused`): Not exported: the folder's name begins or ends with a space, and an export to such a name cannot be approved. No folder was written. Choose Export interactive map… again and pick a name without one.
- **S-24** (the host's row-scope sentence for Current view, `PublishScope::row_scope_sentence`'s `ViewportBbox` arm in `frontends/shell/src-tauri/src/publish.rs`: today's words but for "when Export interactive map… was clicked"; each `{}` is one of the four numbers, as today; shown as the summary's row scope under Current view; H-a): row scope: the map's extent when this export's summary was taken (xmin {}, ymin {}, xmax {}, ymax {}) — not the whole file
- **S-25** (the Console's `effect` text for the class B row `binding_publish_cancel` in `surfaceRegistry.ts`, in place of today's, which names an attempt id; every export now runs under the host-made key of H-b step 4): cancels the running export under the given key, if one is still running; finding none is not an error.
~~~
`````

## Source map

Draft numbers are my merged draft's (sha256 d8c0fe6f…). "ADV-11" below is ADV-2026-12-07-11 and "ADV-13" is ADV-2026-12-07-13. In the amendment I write the full ids.

| Item | Draft item | Source | Where the text comes from |
|---|---|---|---|
| 1 | 1 | reviewer N | as written |
| 2 | 2 | ADV-11 item 7; ADV-13 item 5 | mine; the range is now S-25 |
| 3 | 3 | ADV-11 item 10 | my bullet, with the ruling's fence byte for byte |
| 4 | 4 | architect 12 | as written |
| 5 | 5 | architect 11 | as written |
| 6 | new | ADV-13 items 1 and 5 | mine, from the code (`row_scope_sentence`, its test, `export-view.mjs`, walkthrough Y2) |
| 7 | 6 | architect 5; ADV-11 item 4; ADV-13 item 9 | as written |
| 8 | new | ADV-11 item 9; ADV-13 item 3 | mine; two Old/New pairs |
| 9 | 7 | architect 6; ADV-11 item 4; ADV-13 items 1 and 9 | architect 6, with S-18 named and the Cancel key sentence from ADV-13 item 9 |
| 10 | 8 | architect 1 | as written |
| 11 | 9 | reviewer E as ADV-11 item 5 changes it; ADV-13 items 2 and 10 | rewritten by me; "white space as `str::trim` has it"; tests R12 and P8 named |
| 12 | 10 | architect 2; ADV-13 item 8 | architect 2, extended over the next sentence ("They no longer prove …") |
| 13 | 11 | architect 13 | as written |
| 14 | 12 | architect 16 | as written |
| 15 | 13 | reviewer Q | as written |
| 16 | 14 | architect 6; ADV-11 items 5 and 12; ADV-13 item 11 | merged; written two ways, (a) and (b), and I choose neither |
| 17 | new | reviewer P as ADV-11 item 7 changes it; ADV-13 items 1 and 6 | mine |
| 18 | 15 | architect 14 | as written |
| 19 | 16 | ADV-11 item 10 | mine |
| 20 | 17 | reviewer L | as written |
| 21 | 18 | reviewer I | as written |
| 22 | 19 | architect 10 | as written |
| 23 | 20 | reviewer G; ADV-11 item 9 | as written |
| 24 | new | ADV-13 item 2 | the R12 row as I proposed it |
| 25 | 21 | reviewer J | as written, with `\"` written as `"` |
| 26 | 22 | ADV-11 item 12; ADV-13 item 2 | P7 as drafted; P8 as I proposed it |
| 27 | 23 | architect 9 | as written |
| 28 | 24 | reviewer H | as written |
| 29 | 25 | architect 7 | as written |
| 30 | 26 | architect 15 | as written |
| 31 | 27 | reviewer M | as written |
| 32 | 28 | reviewer O | as written |
| 33 | 29 | reviewer S | as written |
| 34 | 30 | ADV-11 item 5; ADV-13 items 2 and 10 | mine; the white-space wording follows ADV-13 item 10 |
| 35 | 31 | reviewer F; ADV-11 item 6 | as written |
| 36 | new | ADV-13 item 7 | mine, with my estimate |
| 37 | 32 | ADV-11 item 6; ADV-13 items 5 and 6 | mine; the cross-reference now points to item 30 |
| 38 | 33 | architect 4; ADV-11 item 10 | merged |
| 39 | 34 | ADV-11 item 10; ADV-13 item 1 | mine; a third bullet for the strings' clause check |
| 40 | 35 | architect 3; ADV-11 item 8 | as written |
| 41 | new | ADV-11 item 11; ADV-13 item 4 | mine |
| 42 | 36 | reviewer R | as written |
| 43 | 37 | ADV-11 items 5 and 7; ADV-13 items 1, 5 and 6; reviewer P; architect 6 | merged; the S-17 to S-25 words are the rulings' fences, byte for byte |

## Grep counts

I counted each Old in `governance/forms/frontends/G3-EXPORT-OF-A-NEW-LOCAL-FOLDER-PREREGISTRATION.md` under D:/wt/read-1207c. I used the Grep tool in count mode, escaped the regex, and anchored it with ^ and $ where the Old is a whole line. Every count is 1.

| Item | Old | Count |
|---|---|---|
| 2 | `marked P6 placeholder (S-1 to S-17)` | 1 |
| 3 | `with the one replacement ADV-2026-12-06-43 item 3 rules. Nothing else of the fence changes.` | 1 |
| 4 | `A second reader arm gives a refused approval on a "shell-picker" record` span | 1 |
| 5 | the H-a Inputs line (anchored) | 1 |
| 6 | the H-a "Composes the row-scope sentence …" line (anchored) | 1 |
| 7 | the H-b Inputs line (anchored) | 1 |
| 8 | `If the picker is dismissed, the result is PickerCancelled and nothing more happens.` span | 1 |
| 8 | the H-c "It takes destination in place of step 1. …" line (anchored) | 1 |
| 9 | step 4 (anchored) | 1 |
| 10 | step 5's first sentence (span) | 1 |
| 11 | `     - Any other boundary result is mapped as today.` (anchored) | 1 |
| 12 | the whole "What the check now proves" line, both sentences (anchored) | 1 |
| 13 | `That accessor gains a product caller, …` span | 1 |
| 14 | the `display_path()` sentence | 1 |
| 15 | `- In client.ts: publishExecute.` (anchored) | 1 |
| 16 | the panel-states line (anchored) | 1 |
| 17 | the `surfaceRegistry.ts` bullet (anchored) | 1 |
| 18 | the Platform sentence | 1 |
| 19 | the table-row span | 1 |
| 20 | K3's mutation span | 1 |
| 21 | R1's mutation cell | 1 |
| 22 | R6's parenthetical | 1 |
| 23 | the R7 row (anchored) | 1 |
| 24 | the R10 row (anchored) | 1 |
| 25 | P5's mutation cell | 1 |
| 26 | the P6 row (anchored) | 1 |
| 27 | E-APPROVED′'s mutation span | 1 |
| 28 | the E-CHANGED′ row (anchored) | 1 |
| 29 | the removed-tests line (anchored) | 1 |
| 30 | the recorder.ts line (anchored) | 1 |
| 31 | the KNOWN-LIMITATIONS span | 1 |
| 32 | the docs-lead line (anchored) | 1 |
| 34 | the end of D-5 (span) | 1 |
| 35 | `  - product lines removed: 350 to 700;` (anchored) | 1 |
| 36 | `  - test lines added: 300 to 600;` (anchored) | 1 |
| 37 | `  - files touched: at most 40.` (anchored) | 1 |
| 38 | §8 item 14 (anchored) | 1 |
| 39 | the §9 clause-check line (anchored) | 1 |
| 40 | posture point 2's first sentence (span) | 1 |
| 41 | `Either answer goes to the human.` | 1 |
| 42 | the S-9 line (anchored) | 1 |
| 43 | the S-17 line (anchored) | 1 |

Items 1 and 33 are additions with no Old. Grep's count mode counts matching lines. No span is short enough to stand twice on one line.

No two items touch the same text. Two pairs come close but stay apart. Item 11's Old (the "Any other boundary result" line) is not item 12's Old (the next line). Item 24 adds after R10, which is not R7 (item 23).

## Step 6 lists

**What changed from my draft, item by item** (new number, then the draft's number in brackets):
- 2 [2]: the range now reads S-1 to S-25.
- 6 [new]: S-24 at H-a. It also re-points the row-scope test and names the e2e pattern and walkthrough row Y2.
- 8 [new]: H-b step 1 and H-c now say that the shared inner function takes the picker's answer (point 2).
- 9 [7]: S-18 is now named rather than marked "for the advisor". The Cancel-key sentence follows ADV-13 item 9. The rest is unchanged.
- 11 [9]: "whitespace" becomes "white space, as `str::trim` has it"; tests R12 and P8 are named.
- 12 [10]: the Old now runs to the end of the line, and the New ends "They no longer prove that a person typed anything." (point 7).
- 16 [14]: S-18 and S-23 are no longer marked "for the advisor". The summary bullet is written two ways, (a) and (b) (point 10). Both say "No new timer is added and no bound is named."
- 17 [new]: the surfaceRegistry bullet names S-19, S-20 and S-21, and S-25 for the cancel row (points 4 and 5).
- 24 [new]: row R12 (point 1).
- 26 [22]: row P8 added after P7 (point 1).
- 34 [30]: D-6's heading and its first bullet use "white space as the kernel's trim has it", with `str::trim`'s Unicode White_Space reach. R12 and P8 are named.
- 36 [new]: §7 test lines added go from 300–600 to 300–800, with my estimate (point 6).
- 37 [32]: the cross-reference points to item 30 (it was 26). One sentence says that S-24 and S-25 touch no new file.
- 39 [34]: a third bullet, the strings' clause check (ADV-13 item 1).
- 41 [new]: the §9 merge-wait line (point 3).
- 43 [37]: S-18 to S-25 carry the ruled words in place of placeholders, S-24 and S-25 are added, and the marking sentence follows ADV-13 item 1.
- Throughout: "ruling item N" is written as the full id, ADV-2026-12-07-11 or ADV-2026-12-07-13. The header names ADV-2026-12-07-13 and H-c, and the read basis is now "as it stands at main 4d456ab4".
- Every other item is unchanged except for its number.

**What I could not place, or what is outside the ruling (for the advisor):**
1. **Point 10: the panel holds no settled value of the view.**
   - `PublishPanel` takes `getViewBox` ("at CALL TIME … never a snapshotted value", per its prop doc, paraphrase). It holds only the boolean `currentViewAvailable`.
   - The store behind `getViewBox` is `createViewBoxStore` in `feature/FeaturePanel.tsx`. `App.tsx`'s `showBox` writes it from `onViewportChanged`, and the canvas fires that on each pan or zoom tick (`WorkingCanvas.tsx`, the prop's doc).
   - `workspace/scope.ts`'s scope excludes the camera.
   - The only settle is `App.tsx`'s viewport-query debounce, and it stores no box the panel can read.
   - So item 16 is written two ways and I choose neither:
     - **Way (a)** adds a settled box. It touches `App.tsx` and `residency/candidateArmSession.ts`, adds product lines, and may press §7's files ceiling.
     - **Way (b)** adds nothing. After a pan, Export exports the extent the shown summary names, not the one the map then shows.
2. **A seam that is not on the form.** `ExportRunEnd` in `PublishPanel.tsx` is `{ phase: "prepare" | "execute" … }`.
   - `feature/OpenDuringExportAsk.tsx` `lateCancelOutcome` returns the late-cancel statement only for `phase === "execute"`. That statement uses the human's approved words.
   - `App.tsx` `handleExportRunning` cancels the table's stream (`tableSourceRef.current?.cancel()`) at every run report.
   - The form does not say:
     - what `ExportRunEnd` becomes once prepare and execute merge into one command;
     - whether the late-cancel statement still shows;
     - that `publishSummary` must never be reported as a run. If it were, every summary refresh would end the table's stream.
   - `OpenDuringExportAsk.tsx`, `App.tsx` and `App.table.test.tsx` are not on §4's list. `App.table.test.tsx` ends a run with `{ phase: "execute", outcome: { status: "unknown-attempt" } }`, and H-f removes `unknown-attempt`.
   - Proposed item, not in the amendment: "§2, the page, what changes (added): a run is reported to `onExportRunning` at the Export click alone, never for `publishSummary`. `ExportRunEnd` carries the export command's outcome. `lateCancelOutcome` shows the statement when that outcome is a finished bundle, as it does today for an execute. `feature/OpenDuringExportAsk.tsx`, `App.tsx` and `App.table.test.tsx` join §4's list." It would need one panel row ("a summary call reports no run") and may take §7's files ceiling past 44.
3. **S-24 replaces the human's typed words.** The test `the_viewport_bbox_row_scope_sentence_is_the_humans_words_with_the_four_numbers` records today's Current view sentence as the human's typed words. Item 6 renames the test and changes its doc so that neither claims S-24 as the human's. The words themselves are for the human at the sitting.
4. **How S-19, S-20, S-21, S-24 and S-25 carry the mark in the code.** §8 item 9 blocks "any user-visible string added or changed that is not a marked P6 placeholder" (byte-copied from the form, §8). Today the registry's `effect` rows and `row_scope_sentence` carry no `[P6 placeholder]` prefix, and ADV-13 item 1 gives the Console texts the registry's present form. A gate could read §8 item 9 against them, so how they are marked needs one word from the advisor.
5. **Clauses I name early for the gates' check.** None is a block now.
   - S-19's colon list (row scope, filter sentence, columns, style hash) leaves out what H-a also returns: the class words, the outcome sentence, the class line, the grantor, and the source hash when known.
   - S-20's "before anything else": in H-b step 2, `resolve_destination` runs before the taken-name pre-check.
   - S-20's "with the picker's answer as the approval": the approval's answer is the resolved destination's final component, and it is withheld when the digests differ (H-b step 6).
6. **A kernel doc that is untrue.** The module doc of `kernel/src/permission/approval.rs` says the comparison trims "ASCII whitespace". `check` calls `str::trim`, which removes Unicode white space. This is a lead for the proposed kernel node on the trim, not this piece.

**User-visible words in the amendment that are mine:** none.
- S-17 to S-25 and the ADR-024 sentence are the advisor's fences, byte for byte.
- `ExportRunning` and `NameRefused` are type names (proposed). The page settles them into S-18 and S-23.

## Files read (all under D:/wt/read-1207c unless named)

- D:/wt-data/g3-am1/amendment-1-merged-draft-architect-1207.md: whole.
- `governance/forms/frontends/G3-EXPORT-OF-A-NEW-LOCAL-FOLDER-PREREGISTRATION.md`: whole, plus the Grep counts.
- `state/consults/gates/2026-12-07-g3-export-of-a-new-local-folder-form-gate-reviewer.md`: whole.
- `state/consults/gates/2026-12-07-g3-export-of-a-new-local-folder-form-gate-architect.md`: the headings by Grep, and Findings through Points for the advisor.
- `frontends/shell/src/publish/PublishPanel.tsx`: whole.
- `frontends/shell/src/workspace/scope.ts`: whole.
- `frontends/shell/src/feature/OpenDuringExportAsk.tsx`: whole.
- `frontends/shell/src/App.tsx`:
  - `fromWireBbox` and `makeCandidateViewportDispatcher`, with their docs;
  - `lastViewportBboxRef` through `viewportDebounceRef`;
  - `handleExportRunning`;
  - the `[admitted]` effect's debounce block;
  - the canvas's view callbacks and `showBox`;
  - Grep hits on viewBox, the debounce, `ExportRunEnd` and the panel props.
- `frontends/shell/src/feature/FeaturePanel.tsx`: `ViewBoxStore` and `createViewBoxStore`, by Grep with context.
- `frontends/shell/src/canvas/WorkingCanvas.tsx`: the `onViewportChanged` and `onViewportWithinLastQuery` prop docs and `reportViewport`, by Grep with context.
- `frontends/shell/src-tauri/src/publish.rs`: `filter_scope_sentence` and `row_scope_sentence`; the test `the_viewport_bbox_row_scope_sentence_is_the_humans_words_with_the_four_numbers`.
- `frontends/shell/src/console/surfaceRegistry.ts`: the four `binding_publish` rows, by Grep with context.
- `kernel/src/permission/approval.rs`: Grep on `trim`, with context.
- Grep only:
  - "was clicked" across `frontends/` (publish.rs, `e2e/export-view.mjs`, MANUAL-WALKTHROUGH row Y2);
  - `row_scope_sentence` and "for the given attempt id" across the tree outside `state/`;
  - the late-cancel and phase names across `frontends/shell`;
  - the two gate reports for the run and view seam names (no hits).

REPORT PATH: state/drafts/2026-12-07-g3-export-of-a-new-local-folder-amendment-1-revised-to-adv-2026-12-07-13-architect.md

No call was refused.
