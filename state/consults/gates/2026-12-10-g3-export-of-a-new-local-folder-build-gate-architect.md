# G3: the architect's build gate at 917d158e: BLOCK on the ADR-024 note alone; the code holds

*Filed by the custodian. The report of the architect (Opus) on G3's build gate at 917d158e; by the facts script its first call was at 2026-12-10T20:28:42.194Z and its last at 2026-12-10T20:37:55.623Z, on claude-opus-5-5 alone, its calls Glob 12, Read 71, Grep 100, SubagentHandback 1. Received before 2026-12-10T20:38:06Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (20579 bytes, sha256 5395b1ca58c7ad37c102694bab18afcb2cb5efc5a72c43d16919cc885cf636f8). Nothing is changed. The facts script counts most calls twice (ledger 1210k).*

*Gate-log row 1058, BLOCK. Findings 1 and 2 (the note) and finding 3 (row G13) are applied at 58c60087 by script, from the rulings' own fences and the architect's pair. Under ADV-2026-12-10-35 (`state/directives/2026-12-10-advisor-ruling-adv-2026-12-10-35-g3-the-architects-narrow-re-read-lifts-its-block-the-reviewers-gate-at-58c60087-now.md`) the architect's narrow re-read at that head lifts the BLOCK, and findings 4, 5 and 6 go to the human in one draft of the advisor's, once both gates have spoken.*

---

G3 BUILD GATE, ARCHITECT, AT 917d158e00620d6bff6895718ae87e574569e18c: BLOCK; findings: 6, of which blocking: 2; for the human: 4, 5, 7
cut/g3-export-of-a-new-local-folder @ 917d158e00620d6bff6895718ae87e574569e18c (base 5cf18082e38dbfcf8f3bd1fae72b7f3ef4b73f65). Every cite below is read at that commit, from the tree under D:/wt-data/g3-gate-1210/ref.

**Verdict: BLOCK, on Correctness only.** The code holds. The two blocking findings are the ADR-024 note, which is red-line text and does not carry the advisor's ruled words. The fix is two text edits whose words the advisor has already ruled. No new wording from me is needed, and the code is not touched.

## 1. §2 against the code at H

- **Summary command: HOLDS.** `binding_publish_summary` calls `publish::summary` on spawn_blocking, which calls `compose_summary`. It uses `preflight_pinless`, so nothing is pinned. It takes no `GrantSet` and no `AuditLog`. `summary_destination` is a temporary path that is never written.
- **One export command: HOLDS.** `binding_publish_export` opens the host's own Save picker (`EXPORT_PICKER_TITLE`, with the dataset's name prefilled) and then calls `run_export`. A dismissed picker gives `PickerCancelled`, and the page goes back to idle without a word (`nextStateFromExportOutcome`).
- **The picker's approval: HOLDS.** `ShellPickerApproval::respond` ignores `_prompt`. When the digests agree it answers the picked phrase, which is the final component (`confirmation_phrase`); when they differ it answers empty. `route()` gives `ApprovalRoute::ShellPicker`.
- **Taken-name check: HOLDS.** It runs in `export_with_progress` before any grant is minted or any audit record is written, and gives `NameTaken`.
- **Digest comparison and the changed-summary refusal: HOLDS.**
  - `digest_summary` takes sha256 over length-prefixed fields: the name, the row-scope sentence, the filter flag, the columns and the style hash. The source hash is not in it, which is consistent with human item 5 ("when it is already known", paraphrase).
  - On a mismatch the answer is empty. The boundary's step 5, after `grants.find`, then refuses with `ApprovalRefused`, and the refused pair is written with the route "shell-picker". The host maps `ApprovalRefused` to `SummaryChanged` (S-8) or `NameRefused` (S-23), using `summary_unchanged`.
- **60 s grant: HOLDS.** `EXPORT_GRANT_LIFETIME` is 60 s, below `MAX_GRANT_LIFETIME` (20 min), which `PublishGrant::new` enforces. The scope is `DestinationScope::exact` of the resolved destination. The grant is minted after the pin (see effect 4 under item 4).
- **Audit route "shell-picker": HOLDS.** The route is `ApprovalRoute::ShellPicker`, and test K1 keeps the 16 keys.
- **Debug seam: HOLDS.** `binding_publish_export_e2e_destination` is `#[cfg(debug_assertions)]` both on the command and on its `generate_handler!` entry (lib.rs). It calls the same `run_export` with `Some(destination)`.
- **What is removed: HOLDS.**
  - A grep of frontends/shell (Markdown excluded) for `PendingAttempt`, `PublishDialog`, `binding_publish_prepare` and `binding_publish_execute` finds nothing.
  - PublishDialog.tsx and its test are deleted in the patch.

## 2. §8, item by item

- **1: cannot say from ref.** It needs the commit log against the form-gate dates. The reviewer's log read covers it.
- **2: HOLDS.** No release-build command takes a path. `_summary` and `_export` take inputs and a digest, and `_cancel` takes a handle.
- **3: HOLDS.** The summary command mints, pins, opens and writes nothing (see item 1 above).
- **4: HOLDS.** The seam and the button share `run_export` and then `export_with_progress`.
- **5: HOLDS.** `respond` never reads `_prompt`.
- **6: HOLDS.** The route is `ShellPicker`. Mutation row 2 was killed by both APPROVED′ and CHANGED′ (Amendment 9 item 2).
- **7: HOLDS.** boundary.rs, approval.rs and the `DestinationExists` checks are absent from the diff. In grant.rs, ceilings.rs, error.rs and log.rs only doc words change. record.rs adds one variant. reader.rs adds two arms. publish/mod.rs changes `preflight_pinless`, which now returns `PinlessFacts`.
- **8: HOLDS.** `PinlessFacts` is used by summary and by export. `AuditLog::path` is used by `audit_path` in the success Details. I saw no other new `pub` item.
- **9: HOLDS.** See item 10 below.
- **10: HOLDS.** surfaceRegistry has class B rows for all four publish commands.
- **11: HOLDS.** S-1 says the export cannot be undone, and `DetailsFields` renders the class line.
- **12: cannot say from ref.** It is a branch-state question. The ADR note and KNOWN-LIMITATIONS keep it out of any release.
- **13: HOLDS.** The refusal is decided at boundary step 5, after the grant step, and is recorded as `ApprovalRefused` with the route "shell-picker". Mutation row 4 was killed (CHANGED′ returned success).
- **14: FAILS** (findings 1 and 2). Nothing above the heading is changed: the hunk at ADR-024's end only adds lines.
- **15: HOLDS, by name.**
  - The H-b sentence (no grant remembered across calls) and the Amendment 6 code are both met.
  - `export_with_progress` mints only when `DestinationScope::exact(&resolved)` equals `Exact(resolved)`, and otherwise mints nothing.
  - After `held.prune_expired` and `held.add`, every return path removes the grant: on an `AuditLog::open_for` error by `consume_grant`/`remove_matching`, and otherwise by moving it from the shared set into a local `GrantSet` (`find`, `cloned`, `local.add`, `shared.remove_matching`) before `boundary::execute` reads only the local set.
  - A call can therefore leave no grant of its own in the shared set and cannot mint one for another folder. The boundary's own scope check is a second line of defence.
  - R16 is the test that fails if the old fallback returns.

## 3. The ADR-024 note against the code and the eleven items

- Paragraph 1: true. "Minted at the act" is true if "the act" means the export's run; the grant comes after the pin, not at the click. This is a note for the advisor with effect 4, not a finding.
- Paragraph 2: the debug-seam sentence is true (`run_export` takes `Some(destination)` with no picker). The other sentence carries the unreplaced words: finding 1.
- Paragraph 3:
  - The four conditions hold by the code, apart from the human's first condition under Whole dataset with a filter on (item 5 below).
  - The taken-name sentence is true.
  - The sentence ADV-2026-12-07-11 item 10 adds is missing: finding 2.
- Paragraph 4: true; the human's item 4 term is carried.
- Paragraph 5: true. It carries human items 8 and 9; `publish-bundle` is untouched.
- **The one replacement (ADV-2026-12-06-43 item 3): not applied.**
- **The added sentence (ADV-2026-12-07-11 item 10): not applied.**
- Nothing above the heading is changed.

## 4. The five effects (part 6 of reads/phase-1-read.md)

1. **The audit path, home folder included, reaches the page.** Covered by human item 5: where the audit record is, as an ordinary Windows path (paraphrase).
2. **The grantor and the pinned source hash are readable by page script with no human act.** Covered by items 5 and 6: shown before the click, through one read-only command. Under ADR-020's `"csp": null` any script in the page can call that command; this is the standing docs/09 consequence, which no item names.
3. **The cancel key is computable from the handle** (`prepare_cancel_key`, now for the whole export; in the base it was the pin phase only). **None** of the items covers it. It goes to the human. Its only power is to cancel.
4. **The click comes before the pin, the pin has no time bound, and the 60 s grant starts after the pin.** Partly covered: item 5 allows the source hash to be unknown at the click, and item 7 asks for a stated lifetime for the grant. Whether an approval may stand unbounded before its grant is minted: **cannot say.** It goes to the human; walkthrough row G15 shows it at the sitting.
5. **A second export of the same dataset is refused while one runs** (`run_exclusive`, `ExportRunning`). **None** of the items covers it. It narrows what the app does and writes nothing. It goes to the human.

## 5. The first condition with a filter on (Amendment 7 item 3)

- **Current view: met, in so many words.** `FILTER_SCOPE_SENTENCE` (publish.rs) ends, verbatim: "publishing publishes the viewport extent, not your filter".
- **Whole dataset: I cannot say it is met.**
  - `filter_scope_sentence` gives no sentence under whole-file. `row_scope_sentence` says only "every row the dataset contains" (verbatim), so the filter's exclusion is implied, never stated.
  - This is not a regression, and the export is true to the summary.
  - It goes to the human under item 11: finding 4.

### 5a. Row G16's route (ADV-2026-12-10-34 item 3)

**True by symbol.**
- `summaryInputsKey` is `[datasetHandle, styleDoc, scope, filterActive]`. An Apply of a different predicate leaves `filterActive` true, so the shown answer stays current.
- `checkScope` (workspace/scope.ts) compares `filterAsApplied` by value. `handleExportClick`'s `scopeRefusal(staged)` therefore shows S-22 before any command is sent.

The summary across a change of predicate tells truly what a click exports:
- **Whole dataset:** yes. The export never carries the filter, and the row scope says every row. The words gap of item 5 stands.
- **Current view:** yes. The filter sentence says the filter is not published. A refit after the Apply changes the view box, which withdraws or refuses the old answer (`answerIsCurrent`, staged view checked).

Nothing goes to the advisor.

### 5b. Item 42's clause (ADV-2026-12-10-34 item 4)

**True at H by symbol.**
- At the click the box sent is the staged box of the current answer. `checkStagedScope` refuses it (S-22) if the view differs.
- The clause "as long as the map has a width and a height" covers the size-0 case.
- A pan inside one render round trip is a case named and not blocking (§31).

No New is given.

## 6. The debug seam after Amendment 8 item 10

- It is the same run (`run_export`) and the same staged-scope check: `runExportWithDestination` applies `scopeRefusal(answerRef.current?.staged)` and then calls the same `runExport`.
- It sends the current inputs, not `answer.inputs`. That is why only the seam can reach S-8 (G16 says so).
- The hooks are registered only under `import.meta.env.DEV`.
- In a release build the only read of `answerRef` is `askSummary`'s `setAnswer(answerRef.current)`, made right after the same function writes it. No release-build decision reads `answerRef`.

## 7. Security posture

**The eight points of §9:** each holds by the code.
1. The picker's accept is the approval.
2. The boundary's checks hold: step 2 resolves the destination, the grant's scope is exact, and the phrase is the picked component.
3. The taken-name check runs before approval and leaves no record.
4. A changed export is refused through the boundary as `ApprovalRefused` with the route "shell-picker", and the page shows S-8.
5. One new route value, nothing else.
6. The command set: summary, export and cancel; no typed value.
7. The debug seam stands in for both the picker and the click.
8. A 60 s grant replaces the 600 s pending attempt.

The change is **not shown to be in those points alone**: effects 3, 4 and 5 (item 4 above). By the human's item 11, the merge therefore comes to the human.

**docs/09 and the word "export": no, by the code.**
- The section "Capability grants" says export and publish are distinct capabilities.
- The code has one `OperationKind`, `Publish`. The app's "export" runs under that capability, and nothing implies it from "write". So the sentence is not made untrue.
- The human's item 8 decided the vocabulary (paraphrase: the app says export, and the kernel keeps its name).
- It goes to the human as §9 (a) requires.

**Does the audit path, the grantor or the source hash leave the page?** No, not through the page.
- They are only rendered in `PublishPanel.tsx`.
- `client.ts` records only command names (`recordNamed("binding-command", …)`).
- No `logSessionEvent` call carries them.
- The audit file itself carries the grantor and the source hash by design.

What docs/09 says on this:
- "Posture" requires every action to be attributable and logged.
- "Credential leakage" requires redaction of secrets only, and none of these three is a credential.
- Audit-log retention is under "To be specified".
- The CSP paragraph of "Local listening sockets" is the one that bites: under `"csp": null` any page script can read them through the summary command.

**Three sentences:**
- (a) docs/09: **changes nothing.**
- (b) ADR-019 and ADR-020 data-plane admission: **changes nothing.** There is no SKP command, no listener, and no CSP or origin change; tauri.conf.json is not in the diff.
- (c) What the page may call: **changes.** Commands are removed and added as §9 (c) says, and the seam is renamed. capabilities/default.json is not in the diff, and no page file imports `plugin-dialog`.

## 8. Seams and guarantees

- **docs/01:** never block the canvas. The summary runs on spawn_blocking, and the export is cancellable and reports progress.
- **docs/02:** the picker and the export stay host-side, and the kernel boundary is unchanged.
- **ADR-006:** class 3, approval-gated, and called "cannot undo" (S-1).
- **ADR-024 as amended:** the code meets it. The note text does not (findings 1 and 2).
- **ADR-017:** irreversible is kept in the record and in Details.

No accepted ADR is contradicted by the code.

## 9. The documents

- **KNOWN-LIMITATIONS:**
  - Item 5: true.
  - Item 8: true. Its Whole-dataset clause matches `filter_scope_sentence` and `row_scope_sentence`.
  - Item 42: true. The v0.1.0 paragraph is history, and the on-main paragraph holds (5b).
  - Item 59: true and untouched. Its comment pins are historical, at 0d13561d.
  - Item 66: true (`compose_published_columns`).
- **Walkthrough:**
  - G1–G9 and G12–G19 are true by the code, clause by clause, apart from finding 3.
  - G14's Grantor rule matches `Principal::from_environment`.
  - G15's order matches `export_with_progress`: the pin comes before any grant or audit record.
- **The exposure rows show all three:** where the audit record is (G13), the grantor before the click (G14), and a long preparation after the click (G15).

## 10. Marks (Amendment 4 item 8)

- **Visible prefix: present** on S-1 and S-11 (host side), and on S-2's and S-12's new labels (`DETAILS_LABEL`, `FOLDER_LABEL`, `AUDIT_RECORD_LABEL`).
- Also visible on S-6, S-8, S-9 and S-18. For S-9 that is `EXPORTING_LABEL` and `CANCEL_EXPORT_LABEL`; "Cancelling" is kept unchanged under Amendment 1 item 44.
- Also visible on S-22 (`scopeChangedMessage`), S-23 (`NAME_REFUSED_NOTICE`) and S-24 (the `ViewportBbox` row-scope sentence).
- **A code comment alone** on S-7 (`EXPORT_PICKER_TITLE`), S-13 (`plain_route`) and S-17 (reader.rs refused arm). S-17's text matches the form's Amendment string, the one with three clauses.
- Note for the sitting, not a finding: `FILTER_SCOPE_SENTENCE` says "publishing" where the human's item 8 says the app says "export". It is a P6 string, read at G16.

## 11. The two "prepare" test names (Amendment 7 item 4)

I do not ask for the rename. The names stay true of the code: `prepare_cancel_key` and the "Preparing…" phase remain.

## 12. Could I read the piece whole?

**No.**
- I read all of the following: the product side (publish.rs, commands.rs, lib.rs entries, PublishPanel.tsx, client.ts, the App.tsx hooks, the kernel hunks), the ADR hunk, the KNOWN-LIMITATIONS hunks and the walkthrough rows.
- The test side is about 4,000 changed lines in the e2e suites, App.selection, PublishPanel.test, client.test and the deleted PublishDialog.test. I read those only where a claim rested on them, and I relied on the testers' runs for the rest.
- I did not verify by diff that 1b9f03c9..917d158e touches only the walkthrough and test words; the reviewer's mutations at H cover it.

## 13. Findings

1. **BLOCKING, Correctness (red-line text; §8 item 14).** In the ADR-024 note, paragraph 2, the replacement of ADV-2026-12-06-43 item 3 is not applied.
   - Old, byte-copied: `the host's check shows that`
   - New, byte-copied from the ruling: `the boundary's check shows that`
   - How I checked that Old stands once: a grep of docs/adr/ADR-024-class-3-permission-boundary-and-first-exposure.md at H, with only-matching on, gives one hit in the whole file.
   - These are the advisor's ruled words: apply them as ruled. The advisor compares the note at the merge check.
2. **BLOCKING, Correctness (red-line text; an untrue limit).** The sentence of ADV-2026-12-07-11 item 10 is missing. Without it, the note says more than the host can show, which is the ruling's own reason for the sentence.
   - Old, byte-copied: `An export that differs from what was shown is refused. A name that is already taken`
   - New, byte-copied (the ruled sentence inserted): `An export that differs from what was shown is refused. The host holds an export to the summary that it composed itself and whose digest the page passes back; it cannot show what the page drew, as it could not for the dialog. A name that is already taken`
   - How I checked that Old stands once: the same grep, one hit in the file.
   - These are the advisor's words, not the human's.
3. **Documentation, must-fix before the merge, not blocking.** Walkthrough row G13 leaves out the raw class line. After a success, `DetailsFields` renders `classLine` (from `state.summary?.class_line`) first.
   - Old, byte-copied: `Details, open after a success, lists the style hash, the grantor and the source content hash, then`
   - New: `Details, open after a success, lists the raw class line, the style hash, the grantor and the source content hash, then`
   - How I checked that Old stands once: a count over the ref tree, one hit, in MANUAL-WALKTHROUGH.md.
   - Clause check against the code: the class line comes first (`DetailsFields`); the style hash, grantor and source hash follow in that order; Folder and Audit record are its children.
   - This is not the human's wording: the worker applies it, and the PR body lists it.
4. **For the human (item 11), not blocking.** The first condition under Whole dataset with a filter on is not stated in so many words (item 5). Closing it would change what the code shows, so the wording-blocks rule does not cover it.
5. **For the human (item 11), not blocking.** Effects 3 and 5 are covered by none of the items, and effect 4 is "cannot say" (item 4). So I cannot say the posture changes in §9's points alone, and the merge comes to the human.
6. **For the human (§9 (a)), not blocking.** The answer on docs/09 and the word "export" is "no, by the code" (item 7).

## Files read

All under D:/wt-data/g3-gate-1210/ref:
- form.md: Amendment 9 whole; Amendments 1–8 in part (Amendment 1 items 3, 40 and 44; Amendments 4, 6, 7 and 8 where cited); §2; §8 whole; §9 whole; the strings list.
- human-items.md, whole.
- note.md, whole.
- adv-2026-12-06-43.md, item 3. adv-2026-12-07-11.md, item 10. adv-2026-12-10-34.md, items 3 and 4. adv-2026-12-06-41.md, the item 1 fence.
- piece.patch: the file list, the ADR, KNOWN-LIMITATIONS, kernel and surfaceRegistry/e2e-test-surface hunks, and greps.
- reads/phase-1-read.md, part 6 only.
- reads/phase-2-rows-3-4-7-9-and-the-closing-run-tester-report.md, its header and row lines.
- reads/phase-2-part-c-walkthrough-correction-worker-report.md, by grep.
- tree/frontends/shell/src-tauri/src: publish.rs and commands.rs whole; lib.rs, the publish entries.
- tree/kernel/src/permission: boundary.rs and grant.rs; audit/reader.rs, by grep.
- tree/frontends/shell/src/publish: PublishPanel.tsx and client.ts, whole.
- tree/frontends/shell/src/App.tsx, the export hooks. tree/frontends/shell/src/feature/OpenDuringExportAsk.tsx, by grep. tree/frontends/shell/src/workspace/scope.ts, `checkScope`.
- tree/docs/09_Security_and_Privacy.md, whole.
- tree/KNOWN-LIMITATIONS.md, items 5, 8, 42, 59 and 66.
- tree/frontends/shell/MANUAL-WALKTHROUGH.md, Part G (G1–G19).

## Not read

- phase2.patch as a separate file.
- The e2e suites and page tests, line by line.
- The other files in reads/, including the other tester report (phase-2-e2e-suites-and-mutations-at-1b9f03c9-tester-report.md); I used it only through Amendment 9 item 1.
- governance/forms/frontends/PUBLISH-FILTER-SENTENCE-UNDER-WHOLE-DATASET-PREREGISTRATION.md.
- The commit log.

REPORT PATH: state/consults/gates/2026-12-10-g3-export-of-a-new-local-folder-build-gate-architect.md

No call was refused.
