# G3, the export of a new local folder: one Amendment 1 merged from both form gates under ADV-2026-12-07-11, the architect's draft (37 items, placeholders S-18 to S-23), not the form

*Filed by the custodian through a script from the final message of the architect (Opus), asked under ADV-2026-12-07-11 item 1 (`state/directives/2026-12-07-advisor-ruling-adv-2026-12-07-11-g3-one-amendment-1-from-both-form-gates-the-architects-way-the-eight-asks-and-a-sentence-for-adr-024s-note.md`). It is a draft: nothing of it is appended to the form. The advisor worded the strings and answered its ten points in ADV-2026-12-07-13 (`state/directives/2026-12-07-advisor-ruling-adv-2026-12-07-13-g3-the-words-of-strings-s-18-to-s-25-and-the-architects-ten-points.md`) without reading it, from the custodian's message; the architect's revised draft follows, and that is what is committed; by the facts script its first call was at 2026-12-07T04:36:39.128Z and its last at 2026-12-07T04:44:49.951Z, on claude-opus-5-5 alone, its calls Read 14, Grep 92, SubagentHandback 1. Received before 2026-12-07T04:49:55Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (32589 bytes, sha256 d8c0fe6ff9668aff22b069db56b0c6268e3d43a40d208ef01ba2e0e6f9c9b9f1). Nothing is changed.*

---

G3 AMENDMENT 1: DRAFTED (37 items; 6 placeholders)

I drafted this at main @ 4d456ab4, read in D:/wt/read-1207c (detached and read-only). The form is unchanged since 2ead2703. I changed no file.

`````text
### Amendment 1 (a declaration before code, written before any code and before any outcome on the gates' findings)

Made from the architect's form gate and the reviewer's form gate of 2026-12-07 (gate-log rows 1038 and 1039), with the choices of ADV-2026-12-07-11 items 2 to 12. It touches §1, §2 (K-c, H-a, H-b, H-e, the page, Platform, the items table), §4, §5, §7, §8, §9 and the strings list, and invalidates nothing. Each Old below is byte-copied from the form as committed at 2ead2703 and stands once in it; each New governs from this amendment. Each item's source is on its own line.

1. Header, Made from (added).
   Source: reviewer N.
   The draft's last two lines, an empty line and `Refusals: none`, the architect's report line, also fall as not the form.

2. §1, Strings: the range.
   Source: ruling item 7.
   Old:
~~~text
marked P6 placeholder (S-1 to S-17)
~~~
   New:
~~~text
marked P6 placeholder (S-1 to S-23)
~~~

3. §1, ADRs, the ADR-024 bullet.
   Source: ruling item 10.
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

6. §2, H-b, Inputs.
   Source: architect 5; ruling item 4.
   Old:
~~~text
- *Inputs:* `dataset_handle`, `style_doc`, `scope`, `filter_active`, `summary_digest` and the cancel key. It takes no destination and no typed value.
~~~
   New:
~~~text
- *Inputs:* `dataset_handle`, `style_doc`, `scope`, `filter_active` and `summary_digest`. It takes no destination, no typed value and no cancel key (step 4).
~~~

7. §2, H-b, step 4.
   Source: architect 6; ruling item 4.
   Old:
~~~text
4. Pin with progress and cancel (`ensure_pinned_with_progress`, `with_registered_cancel`), then `preflight`.
~~~
   New:
~~~text
4. Pin with progress (`ensure_pinned_with_progress`), then `preflight`. Steps 2 to 6 run under one `CancelToken`, registered in `RunningPublishes` by `run_exclusive` under the host-made key `prepare_cancel_key(dataset_handle)`, which the page computes for its Cancel as it does today. Every progress event of steps 4 and 6 carries that key. Step 6 runs with that token, as `execute_with_progress` runs with its token today. A second export of the same dataset while one runs gets the new outcome `ExportRunning` (name proposed; its page words a new marked placeholder S-18, for the advisor): it runs nothing and leaves the running token registered. New test R11, `publish.rs` tests · `a_second_export_of_a_running_dataset_runs_nothing_and_leaves_the_running_token`; red-first: does not compile; mutation: register with `with_registered_cancel`.
~~~

8. §2, H-b, step 5.
   Source: architect 1.
   Old:
~~~text
5. Mint the grant on the host side, with `EXPORT_GRANT_LIFETIME` (§7).
~~~
   New:
~~~text
5. Mint the grant on the host side, scoped `DestinationScope::exact` to the destination step 2 resolved and to nothing else, with `EXPORT_GRANT_LIFETIME` (§7).
~~~

9. §2, H-b, step 6: a picked name that begins or ends with whitespace.
   Source: reviewer E, as ruling item 5 changes it.
   Old:
~~~text
     - Any other boundary result is mapped as today.
~~~
   New:
~~~text
     - Any other boundary result is mapped as today.
     - **Digests equal, refused all the same (gap D-6, §5):** `approval::check` compares the trimmed answer with the untrimmed `prompt.confirmation_phrase`. So a picked folder whose name begins or ends with whitespace that `str::trim` removes (a space among it) never matches, even when the digests are equal. No check is added before the approval for this case: ADV-2026-12-07-11 item 5 reads the human's item 3 as exempting the taken name alone (paraphrase). It goes through the boundary as any refused approval does. The pair of records is written with outcome `refused`, kind `ApprovalRefused` and the route `"shell-picker"`, and nothing is written to the destination. The host noted at step 3 that the digests were equal. It maps the refusal to the new outcome `NameRefused` (name proposed), not to `SummaryChanged`, and the page shows S-23. The host never shows the kernel's `ApprovalRefused` display text for a `"shell-picker"` approval. This piece does not change the kernel's check.
~~~

10. §2, H-b, what the check proves.
    Source: architect 2.
    Old:
~~~text
- *What the check now proves:* the destination executed is the one picked, and the export matches the digest that the page returned.
~~~
    New:
~~~text
- *What the checks now prove:* the grant, scoped exactly to the destination resolved from the picker's answer (step 5), and the approval's answer, that destination's final component (step 6), together show that the destination executed is the one picked; the approval's answer is given only when the export matches the digest that the page returned.
~~~

11. §2, H-e, `AuditLog::path()`'s callers.
    Source: architect 13.
    Old:
~~~text
That accessor gains a product caller, the export command's success Details,
~~~
    New:
~~~text
That accessor, whose one product caller today is `boundary::execute`, gains a second, the export command's success Details,
~~~

12. §2, H-e, `display_path()`.
    Source: architect 16.
    Old:
~~~text
`AuditLog::display_path()` is not used, because it normalizes to forward slashes.
~~~
    New:
~~~text
`AuditLog::display_path()` is not used, because it normalizes to forward slashes and replaces the home folder with a token (`normalize_destination`).
~~~

13. §2, the page, what goes, `client.ts`.
    Source: reviewer Q.
    Old:
~~~text
- In `client.ts`: `publishExecute`.
~~~
    New:
~~~text
- In `client.ts`: `publishPrepare`, `publishExecute` and `publishPrepareWithDestination`.
~~~

14. §2, the page, what changes: the panel's refusals, and when the page takes the summary again.
    Source: architect 6 (S-18), ruling item 5 (S-23) and ruling item 12 (the added bullet). They are merged into one item because all three touch this line.
    Old:
~~~text
- The panel's new states settle `NameTaken` (S-6) and `SummaryChanged` (S-8) as refusals. The user clears them by clicking Export again; the panel never re-calls by itself.
~~~
    New:
~~~text
- The panel's new states settle `NameTaken` (S-6), `SummaryChanged` (S-8), `ExportRunning` (S-18) and `NameRefused` (S-23) as refusals. The user clears them by clicking Export again; the panel never re-calls by itself.
- **When the page takes the summary again** (ADV-2026-12-07-11 item 12).
  - While the Export section is open, the page calls `publishSummary` when the section opens, and again whenever one of the summary's four inputs changes: the dataset handle, the style, the row-scope choice (and, under Current view, the view box the page holds) or the filter flag.
  - It stages the scope (`stageScope`) with each summary it asks for.
  - The page keys each summary by the inputs it was asked for. The Export section shows a summary, and enables the Export button, only while that key equals the key of the current inputs. So from an input change until the summary for the current inputs arrives, the earlier summary is withdrawn and the button is disabled. An answer for inputs that are no longer current is never shown and never enables the button.
  - At the click, `checkStagedScope` runs against the scope staged with the shown summary, before `publishExport` is called; a refusal there shows S-22. `publishExport` is sent the inputs the shown summary was asked for, with its digest.
  - One predicate of the panel (its name the worker's choice) holds the key comparison; P7 pins it.
~~~

15. §2, Platform (R3 Portability).
    Source: architect 14.
    Old:
~~~text
macOS and Linux get no claim; their picker and replace-prompt behaviour is gap D-1.
~~~
    New:
~~~text
Owning boundary: native integration and packaging, `frontends/shell/src-tauri` (the picker) and `frontends/shell/src` (the page). Grades: Windows 10 22H2 with WebView2 supported, by §4's tests and the operator's row G12; macOS and Linux unavailable, because the shell is not built there (`KNOWN-LIMITATIONS.md` item 1), so no test runs and no claim is made there. Their picker is gap D-4; the replace prompt, on any platform, is gap D-1. The deferral is recorded in D-4 and in KNOWN-LIMITATIONS item 1, which this piece does not change.
~~~

16. §2, the eleven items table, row 10.
    Source: ruling item 10.
    Old:
~~~text
words from ADV-2026-12-06-41 item 1 with the one replacement of ADV-2026-12-06-43 item 3, copied by the custodian's script
~~~
    New:
~~~text
words from ADV-2026-12-06-41 item 1 with the one replacement of ADV-2026-12-06-43 item 3 and the one sentence of ADV-2026-12-07-11 item 10, copied by the custodian's script
~~~

17. §4, row K3, mutation.
    Source: reviewer L.
    Old:
~~~text
add `if req.destination.exists() { return Err(DestinationExists) }` in `preflight_pinless_parts`
~~~
    New:
~~~text
add `if req.destination.exists() { return Err(PublishError::DestinationExists { path: req.destination.display().to_string() }); }` in `preflight_pinless_parts`
~~~

18. §4, row R1, mutation.
    Source: reviewer I.
    Old:
~~~text
| call `grants.add` in the summary |
~~~
    New:
~~~text
| the summary creates its host-made destination (`std::fs::create_dir_all`); the grant clause is structural: the summary's inner function takes no `GrantSet` |
~~~

19. §4, row R6.
    Source: architect 10.
    Old:
~~~text
(the boundary is given a destination other than the picked one, and refuses with `ApprovalRefused`)
~~~
    New:
~~~text
(the picked destination's final component is `parcels`; the boundary is given a destination in another folder whose final component is `other`, with a grant minted `DestinationScope::exact` for it, and refuses with `ApprovalRefused`)
~~~

20. §4, row R7.
    Source: reviewer G; ruling item 9 (the shared inner function takes the picker's answer, and the command only passes it on).
    Old:
~~~text
| R7 | same · `a_dismissed_picker_after_a_success_exports_nothing` | does not compile | the picker-cancel arm falls back to the last destination |
~~~
    New:
~~~text
| R7 | same · `a_dismissed_picker_exports_nothing` (the shared inner function takes the picker's answer as `Option<PathBuf>`; `None` returns `PickerCancelled` with no grant, no audit line and no file) | does not compile | the `None` arm continues with `PathBuf::from(&default_name)` |
~~~

21. §4, row P5, mutation.
    Source: reviewer J.
    Old:
~~~text
| re-render `<PublishDialog>` in the panel |
~~~
    New:
~~~text
| render an `<input className="publish-dialog-phrase">` in `PublishControls` |
~~~

22. §4, a new row P7, after P6.
    Source: ruling item 12.
    Old:
~~~text
| P6 | same · the success view's Details carry the style hash, the grantor, the source hash and the audit path | fails | omit the audit path |
~~~
    New:
~~~text
| P6 | same · the success view's Details carry the style hash, the grantor, the source hash and the audit path | fails | omit the audit path |
| P7 | same · a summary of an earlier state never enables Export: with the shown summary's inputs key unequal to the current inputs key, `PublishControls` renders no summary and the Export button disabled; with the keys equal, the summary and an enabled button | fails: no such predicate | the predicate returns true without comparing the keys |
~~~

23. §4, row E-APPROVED′, mutation.
    Source: architect 9.
    Old:
~~~text
the seam builds the old `ShellApproval`
~~~
    New:
~~~text
`ShellPickerApproval::route` returns `ApprovalRoute::ShellDialog`
~~~

24. §4, row E-CHANGED′.
    Source: reviewer H.
    Old:
~~~text
| E-CHANGED′ (new; the summary is taken, then the filter is changed, then the export is called with the old digest) | same | the step is absent | skip the digest comparison (the destination appears) |
~~~
    New:
~~~text
| E-CHANGED′ (new; the summary is taken and its digest kept, then the style is changed — a change `checkStagedScope` does not watch — then `publishExportWithDestination` is called with the kept digest) | same | the step is absent | skip the digest comparison (the destination appears) |
~~~

25. §4, Removed tests.
    Source: architect 7.
    Old:
~~~text
- the `publish.rs` tests of `PendingAttempts`, the TTL and `execute(typed_phrase)`.
~~~
    New:
~~~text
- the `publish.rs` tests whose property goes with the piece: `PendingAttempts`'s single use and prune, `PENDING_ATTEMPT_TTL`, a phrase that does not match, and `ExecuteOutcome::UnknownAttempt`, each named in the PR body. Every other `publish.rs` test that calls `prepare`, `prepare_with_progress`, `execute` or `execute_with_progress` is re-pointed to the shared inner function and keeps its assertion, among them `seventy_sequential_prepare_execute_cycles_never_hit_the_grant_ceiling`, `a_concurrent_prepare_is_not_held_behind_a_running_publishs_grant_lock`, `a_grant_added_while_a_publish_runs_survives_that_publishs_consumption`, `execute_with_progress_emits_every_phase_reached_stamped_with_the_right_attempt_id` (stamped with step 4's key), `an_execute_time_publish_refusal_carries_its_typed_code_and_a_permission_refusal_does_not`, `a_publish_whose_styled_column_holds_a_path_is_refused_by_the_redaction_scan_and_nothing_reaches_the_destination` and `exit_requested_cancels_a_running_publish_and_its_staging_directory_is_removed`. `a_successful_publish_is_audited_with_the_shell_dialog_route_and_a_fresh_log_per_attempt` becomes R5. `a_second_execute_under_a_running_attempt_id_is_unknown_and_leaves_the_running_token_registered` becomes R11.
~~~

26. §4, what holds the old behaviour: two kernel doc comments.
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

27. §4, KNOWN-LIMITATIONS.
    Source: reviewer M.
    Old:
~~~text
items 5, 8, 42, 58 and 66 name the approval dialog
~~~
    New:
~~~text
items 5, 8, 42, 59 and 66 name the approval dialog
~~~

28. §4, documents: the docs-lane lead.
    Source: reviewer O.
    Old:
~~~text
  - `docs/02_Architecture.md` and `docs/adr/ADR-026-…`: a lead for the docs lane after the piece merges (ADV-2026-12-06-41 item 10). An ADR is only ever appended to.
~~~
    New:
~~~text
  - `docs/02_Architecture.md`, `docs/adr/ADR-026-…`, ADR-020's Consequences bullet on `commands::binding_publish_prepare_e2e_destination`, and `docs/README.md`'s ADR-024 index line: a lead for the docs lane after the piece merges (ADV-2026-12-06-41 item 10). An ADR is only ever appended to.
~~~

29. §5, invalidator 3 (added).
    Source: reviewer S.
    It is observed at walkthrough rows G1 to G6 and G12 at the sitting; if it is observed after the merge, the piece stays in no release and the human is told.

30. §5, declared gaps: D-6.
    Source: ruling item 5.
    Old:
~~~text
reads the heading of ADV-2026-12-06-41 item 6 as the refusal on the digest (paraphrase).
~~~
    New:
~~~text
reads the heading of ADV-2026-12-06-41 item 6 as the refusal on the digest (paraphrase).
- **D-6. A picked name that begins or ends with whitespace** (ADV-2026-12-07-11 item 5).
  - `approval::check` trims the answer and not `prompt.confirmation_phrase`, so the picker approval of such a folder never holds.
  - The export is refused after the pick, through the boundary, with the refused pair (`refused`, `ApprovalRefused`, `"shell-picker"`). Nothing is written to the destination. The page shows S-23, and the CLI reader shows S-17. No check is added before the approval (H-b step 6).
  - The fault stands today on the typed path. This piece does not change the kernel's check. Its fix is a proposed node with no slot, in the kernel lane: a lead, not this piece.
  - Whether the Windows Save picker returns such a name is not stated: no test this repository can run reaches the picker (D-2).
~~~

31. §7, Budget: product lines removed (a declaration before code, ADV-2026-12-07-11 item 6).
    Source: reviewer F; ruling item 6.
    Old:
~~~text
  - product lines removed: 350 to 700;
~~~
    New:
~~~text
  - product lines removed: 950 to 1600 (from 947, the whole items §2 removes, counted by script at a1d6124e);
~~~

32. §7, Budget: files touched (a declaration before code, ADV-2026-12-07-11 item 6; the two kernel doc files of this amendment's item 26 join §4's list).
    Source: ruling item 6.
    Old:
~~~text
  - files touched: at most 40.
~~~
    New:
~~~text
  - files touched: at most 44.
~~~

33. §8, item 14, and a new item 15.
    Source: architect 4 and ruling item 10. They are merged into one item because both touch item 14.
    Old:
~~~text
14. The ADR-024 note differing from the fence of ADV-2026-12-06-41 item 1 with the one replacement of ADV-2026-12-06-43 item 3, or any change above its heading.
~~~
    New:
~~~text
14. The ADR-024 note differing from the fence of ADV-2026-12-06-41 item 1 with the one replacement of ADV-2026-12-06-43 item 3 and the one sentence ADV-2026-12-07-11 item 10 adds, or any change above its heading.
15. An export grant minted with any scope other than `DestinationScope::exact` of the destination step 2 resolved.
~~~

34. §9, the note's clause check.
    Source: ruling item 10.
    Old:
~~~text
  - Each gate checks each clause of the ADR-024 note against the code that lands and against the human's eleven items, and says so (ADV-2026-12-06-41 item 1).
~~~
    New:
~~~text
  - Each gate checks each clause of the ADR-024 note against the code that lands and against the human's eleven items, and says so (ADV-2026-12-06-41 item 1).
  - Each gate checks the sentence ADV-2026-12-07-11 item 10 adds to the note, clause by clause, against the code that lands and against how the dialog was drawn (`PublishDialog.tsx`, which drew the `PublishPromptData` the host composed), and says so (ADV-2026-12-07-11 item 10).
~~~

35. §9, posture point 2.
    Source: architect 3; ruling item 8.
    Old:
~~~text
2. The approval's check proves that the destination executed is the destination picked.
~~~
    New:
~~~text
2. The boundary's checks show that the destination executed is the destination picked: the grant is scoped exactly to the picked destination, and the approval's answer is that destination's final component.
~~~

36. Strings, S-9.
    Source: reviewer R.
    Old:
~~~text
- **S-9** (executing phase and its cancel, moved to export wording): Exporting… · Cancel export · Cancelling
~~~
    New:
~~~text
- **S-9** (executing phase and its cancel, moved to export wording): Exporting… · Cancel export · Cancelling (the last kept unchanged; verbatim, `frontends/shell/src/publish/PublishPanel.tsx`, `PublishControls`: `Cancelling`)
~~~

37. Strings: S-17 replaced; S-18 to S-23 added.
    Source: ruling item 5 (S-17, S-23), ruling item 7 (S-18 to S-23, numbered once), reviewer P as ruling item 7 changes it (S-19 to S-22), and architect 6 (S-18). They are merged into one item because all of them touch this place in the list. The S-17 words are byte-copied from the fence of ADV-2026-12-07-11 item 5. S-18 to S-23 are placeholders until the advisor rules their words.
    Old:
~~~text
- **S-17** (the CLI reader's refused reason for a `"shell-picker"` record with `ApprovalRefused`; the fence of ADV-2026-12-06-43 item 1, by item 4; its second half covers test R6's case, a destination other than the picked one): the approval from the app's Save picker did not hold for this export (it no longer matched what was shown, or its destination was not the one picked)
~~~
    New:
~~~text
- **S-17** (the CLI reader's refused reason for a `"shell-picker"` record with `ApprovalRefused`; the fence of ADV-2026-12-07-11 item 5, which replaces the fence of ADV-2026-12-06-43 item 1; its second clause covers test R6's case, a destination other than the picked one, and its third gap D-6): the approval from the app's Save picker did not hold for this export (it no longer matched what was shown, its destination was not the one picked, or the folder's name began or ended with a space)
- **S-18** (the page's refusal of a second export of the same dataset while one runs; shown in the Export section when the host answers `ExportRunning`): <S-18: placeholder, for the advisor's words>
- **S-19** (the Console's `effect` text for the class B row `binding_publish_summary`; shown in each Console entry that command records): <S-19: placeholder, for the advisor's words>
- **S-20** (the Console's `effect` text for the class B row `binding_publish_export`; shown in each Console entry that command records): <S-20: placeholder, for the advisor's words>
- **S-21** (the Console's `effect` text for the class B row `binding_publish_export_e2e_destination`; shown in each Console entry that command records, in debug builds only, where the command exists): <S-21: placeholder, for the advisor's words>
- **S-22** (the page's refusal when the scope changed, `scopeChangedOutcome` in `PublishPanel.tsx`, in place of today's words, which name a Prepare step that will not exist; `SCOPE_CHANGE_WORDS` are kept; shown in the Export section when `checkStagedScope` refuses at the Export click): <S-22: placeholder, for the advisor's words>
- **S-23** (the page's refusal of gap D-6, a picked folder whose name begins or ends with a space; shown in the Export section when the host answers `NameRefused`): <S-23: placeholder, for the advisor's words>
~~~
`````

## Source map

| Item | Source | Where the text comes from |
|---|---|---|
| 1 | reviewer N | the reviewer's words as written |
| 2 | ruling item 7 | mine, to the ruling's range |
| 3 | ruling item 10 | my bullet, plus the ruling's fence byte for byte. The anchor sentence is byte-copied from the ruling item 10 text. |
| 4 | architect 12 | as written |
| 5 | architect 11 | as written, given whole (Old plus the added line) |
| 6 | architect 5 | as written |
| 7 | architect 6; ruling item 4 | as written |
| 8 | architect 1 | as written |
| 9 | reviewer E, changed by ruling item 5 | Rewritten by me. Changes from E: the outcome `NameRefused`, S-23, no pre-approval check, the pair of records, and "ASCII whitespace" corrected to `str::trim`'s whitespace (see note 9). |
| 10 | architect 2 | as written |
| 11 | architect 13 | as written |
| 12 | architect 16 | as written |
| 13 | reviewer Q | as written |
| 14 | architect 6 + ruling item 5 + ruling item 12 | merged. The first bullet is extended by me. The second bullet is mine, for ruling item 12. |
| 15 | architect 14 | as written |
| 16 | ruling item 10 | mine |
| 17 | reviewer L | as written |
| 18 | reviewer I | as written |
| 19 | architect 10 | as written |
| 20 | reviewer G; ruling item 9 | as written |
| 21 | reviewer J | as written. The reviewer's `\"` escapes, its quoting convention, are written as `"`. |
| 22 | ruling item 12 | my row, with one anchored mutation |
| 23 | architect 9 | as written |
| 24 | reviewer H | as written |
| 25 | architect 7 | as written |
| 26 | architect 15 | as written, given whole |
| 27 | reviewer M | as written |
| 28 | reviewer O | as written |
| 29 | reviewer S | as written |
| 30 | ruling item 5 | mine |
| 31 | reviewer F; ruling item 6 | the New is as written; the declaration is in the item's lead line |
| 32 | ruling item 6 | mine |
| 33 | architect 4 + ruling item 10 | merged |
| 34 | ruling item 10 | mine |
| 35 | architect 3; ruling item 8 | as written |
| 36 | reviewer R | as written |
| 37 | ruling items 5 and 7; reviewer P; architect 6 | merged. The S-17 words are the ruling's fence. The placeholders are in the brief's form. |

None of the ruling's choices conflicts with an item's words, so no pair of alternative texts was needed.

## Grep counts

Each Old was counted in the form at D:/wt/read-1207c by the Grep tool in count mode, with the regex escaped and anchored with ^ and $ where the Old is a whole line. Each count is 1.

| Item | Old | Count |
|---|---|---|
| 2 | `marked P6 placeholder (S-1 to S-17)` | 1 |
| 3 | `with the one replacement ADV-2026-12-06-43 item 3 rules. Nothing else of the fence changes.` | 1 |
| 4 | `A second reader arm gives a refused approval …` | 1 |
| 5 | the H-a Inputs line | 1 |
| 6 | the H-b Inputs line | 1 |
| 7 | step 4 | 1 |
| 8 | step 5's first sentence | 1 |
| 9 | `     - Any other boundary result is mapped as today.` | 1 |
| 10 | `- *What the check now proves:* …` | 1 |
| 11 | `That accessor gains a product caller, …` | 1 |
| 12 | the `display_path()` sentence | 1 |
| 13 | `- In `client.ts`: `publishExecute`.` | 1 |
| 14 | the panel-states line | 1 |
| 15 | the Platform sentence | 1 |
| 16 | the table-row span | 1 |
| 17 | K3's mutation span | 1 |
| 18 | R1's mutation cell | 1 |
| 19 | R6's parenthetical | 1 |
| 20 | the R7 row | 1 |
| 21 | P5's mutation cell | 1 |
| 22 | the P6 row | 1 |
| 23 | E-APPROVED′'s mutation span | 1 |
| 24 | the E-CHANGED′ row | 1 |
| 25 | the removed-tests line | 1 |
| 26 | the recorder.ts line | 1 |
| 27 | the KNOWN-LIMITATIONS span | 1 |
| 28 | the docs-lead line | 1 |
| 30 | the end of D-5 | 1 |
| 31 | `  - product lines removed: 350 to 700;` | 1 |
| 32 | `  - files touched: at most 40.` | 1 |
| 33 | §8 item 14 | 1 |
| 34 | the §9 clause-check line | 1 |
| 35 | posture point 2's first sentence | 1 |
| 36 | the S-9 line | 1 |
| 37 | the S-17 line | 1 |

Items 1 and 29 are additions with no Old.

I also counted the ruling item 10 anchor sentence, "An export that differs from what was shown is refused.", in the ADV-2026-12-06-41 directive: 1.

## Step 9 lists

**Items not taken, by source:**
- Architect 8 (R7): reviewer G is taken in its place (ruling item 3).
- Architect 17 (the range "S-1 to S-18"): ruling item 7's range, item 2 here, takes its place.
- Reviewer A, B, C and D: architect 3, 1, 2 and 10 are taken in their place (ruling item 2).
- Reviewer K: architect 9 is taken in its place (ruling item 2).
- Reviewer P's numbering (S-18 to S-21): renumbered by ruling item 7.

**Things I could not place, or that are outside the ruling (for the advisor):**
1. **No test pins the D-6 outcome.** `NameRefused` and S-23 have no row. §1 claims only outcomes the named tests prove. Proposed rows, if the advisor takes them; they are not in the amendment:
   - `| R12 | same · `a_picked_name_with_a_leading_space_is_refused_with_the_picker_pair` (the picked final component is ` parcels`; equal digests; outcome `NameRefused`; exactly two audit lines added, `refused`, `ApprovalRefused`, `shell-picker`; the destination does not exist) | does not compile | map the refusal to `SummaryChanged` whatever step 3 found |`
   - `| P8 | `PublishPanel.test.ts` · after `NameRefused`, `publishExport` was called exactly once and S-23 is shown, not S-8 | fails | settle `NameRefused` as `SummaryChanged` |`
2. **Ruling item 9 appears only in R7's row (item 20).** H-b step 1 and H-c do not say that the shared inner function takes the picker's answer.
3. **Ruling item 11's merge condition is not on the form.** The merge waits on ADV-2026-12-07-12, docs/09's sentence; the code does not wait.
4. **A user-visible sentence becomes untrue.** `PublishScope::row_scope_sentence` (the shell's `publish.rs`) shows, for Current view, "the map's extent when Export interactive map… was clicked". Under item 14 the summary is shown before the click. That string is in no S number, and ruling item 7 numbered the new strings once.
5. **The cancel row's effect text becomes inexact.** `binding_publish_cancel`'s registry `effect` text (`surfaceRegistry.ts`) says "for the given attempt id". After this piece every export runs under the dataset key. H-d keeps the command unchanged; its effect text is in no S number.
6. **§7 "test lines added: 300 to 600" is not restated.** R11 (item 7) and P7 (item 22) add test lines. Ruling item 6 restated only two ceilings.
7. **A number mismatch after item 10.** The form's next sentence, "It no longer proves that a person typed anything.", now follows "*What the checks now prove:*". This is a documentation nit in the taken words.
8. **How I read ruling item 4's "the page passes no key".** I read it as: the export command takes no key. Architect 6, which the ruling adopts, keeps the page's Cancel calling `binding_publish_cancel` with `prepareCancelKey`, as H-d keeps it. If the advisor meant that the page passes no key at all, item 7's clause "which the page computes for its Cancel" falls.
9. **Reviewer E said "ASCII whitespace"; I corrected it.** `approval::check` uses `str::trim` (`kernel/src/permission/approval.rs`, `check`), which removes Unicode whitespace. Windows names cannot hold ASCII control whitespace, so in ordinary use the case is a space. Other Unicode whitespace that `str::trim` also removes (a no-break space, for example) needs a typed special character. It is named here for the advisor; it is not a block.
10. **Item 14 adds a behaviour and a cost.** It sends `publishExport` the inputs the shown summary was asked for. Under Current view it asks for a new summary on each change of the view box. No measurement is claimed (§6).

**User-visible words in the amendment that are mine:** none. S-18 to S-23 are placeholders. The S-17 words and the ADR-024 sentence are the advisor's fences. The outcome names `ExportRunning` (the architect gate's) and `NameRefused` (mine) are type names: the page settles them into S-18 and S-23. I did not read whether the Console prints a command's result, so I cannot say they never show there.

## Files read (all under D:/wt/read-1207c)

- `governance/forms/frontends/G3-EXPORT-OF-A-NEW-LOCAL-FOLDER-PREREGISTRATION.md`: whole, and the Grep counts.
- `state/consults/gates/2026-12-07-g3-export-of-a-new-local-folder-form-gate-architect.md`: whole.
- `state/consults/gates/2026-12-07-g3-export-of-a-new-local-folder-form-gate-reviewer.md`: whole.
- `frontends/shell/src/publish/PublishPanel.tsx`: `SCOPE_CHANGE_WORDS`, `scopeChangedOutcome`, `resolvePublishScope` and `PublishPanelState`; `PublishPanelProps` through `PublishControls`' cancelled block; Grep hits.
- `frontends/shell/src/workspace/scope.ts`: Grep of its exports (`ScopeChange`).
- `frontends/shell/src/console/ConsolePanel.tsx`: Grep on `effect`.
- `frontends/shell/src/console/surfaceRegistry.ts`: Grep on `binding_publish`.
- `frontends/shell/src-tauri/src/publish.rs`: `row_scope_sentence`, `prepare_cancel_key`, the `RunningPublishes` doc, `run_exclusive` and `with_registered_cancel` (Grep with context).
- `kernel/src/permission/approval.rs`: `check` (Grep with context).
- `kernel/src/permission/boundary.rs`: `confirmation_phrase` (Grep with context).
- `state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-41-g3-the-fourteen-open-points-of-the-export-flows-form-draft-and-adr-024s-appended-note.md`: a Grep count of the anchor sentence only.

REPORT PATH: state/drafts/2026-12-07-g3-export-of-a-new-local-folder-amendment-1-merged-from-both-form-gates-architect.md

No call was refused.
