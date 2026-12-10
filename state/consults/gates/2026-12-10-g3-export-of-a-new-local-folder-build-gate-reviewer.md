# G3: the reviewer's build gate at 58c60087: PASS with notes; R13 and R16 as predicted; seven findings, none blocking

*Filed by the custodian. The report of the reviewer (Opus) on G3's build gate at 58c60087 under ADV-2026-12-10-35, without the architect's report among its reads; by the facts script its first call was at 2026-12-10T21:00:45.135Z and its last at 2026-12-10T22:44:44.561Z, on claude-opus-5-5 alone, its calls Bash 359, Read 83, Grep 2, SubagentHandback 1; the 171 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-10T22:45:54Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (20519 bytes, sha256 a6518b929a5c0cc56901510eca2df1ae19b29c16309c9d2e1759d7b95cc0164e). Nothing is changed. The facts script counts most calls twice (ledger 1210k).*

*Gate-log row 1061, PASS WITH NOTES: the report's first line says PASS, and its Documentation findings D1 to D3 are to be fixed before the merge. Its answer on the architect's findings, given after this verdict under ADV-2026-12-10-35, is filed beside it and corrects this report's items 10 and 6, for the record only.*

---

G3 BUILD GATE, REVIEWER, AT 58c60087b0267670ef679c479b11c0d0eb78ed15: PASS; R13 and R16 as predicted: 2 of 2; findings: 7, of which blocking: 0; for the human: 7, 10

Branch and commit reviewed: cut/g3-export-of-a-new-local-folder @ 58c60087b0267670ef679c479b11c0d0eb78ed15 (base B 5cf18082e38dbfcf8f3bd1fae72b7f3ef4b73f65; phase 1 ends at 66b0a9fb22efe948a275b4c81d51d8f8438c7b2c).

## 1. The runs (at H, each once, each in its own shared hold)
- v-01: `cargo test --locked -p spatial-kernel`, exit 0. Totals over 64 test binaries: 540 passed, 0 failed, 48 ignored (summed by awk from the `test result` lines).
- v-02: `cargo test --locked --manifest-path frontends/shell/src-tauri/Cargo.toml`, exit 0. lib: 96 passed (55 of them under `publish::tests::`); one other binary 2 passed; two binaries 0. No FAILED and no panicked line.
- v-03: `./node_modules/.bin/tsc --noEmit`, exit 0, empty output.
- v-04: `./node_modules/.bin/vitest run`, exit 0. Test Files 129 passed (129); Tests 1626 passed (1626).
- There was no red test.

## Mutations. Each is one anchored script that refuses unless its Old stands once. The porcelain was empty after every revert.
- **R13** (v-09 `r13`: the comparison `if destination != DestinationScope::Exact(resolved.clone()) { return Ok(None); }` and its comment removed). Run: `--lib publish::tests::a_destination_whose_folder_is_replaced_during_the_pin_is_refused -- --exact`, exit 101. Failing lines, verbatim: "assertion `left == right` failed: a grant for another folder was kept" / "  left: 1" / " right: 0", at publish.rs line 2076. **This is the predicted assertion** (Amendment 6 row R13: the shared set is empty, 1 against 0). Since the test panics at its first failure, every assertion before it passed. Reverted (v-13).
- **R16** (v-09 `r16`: the fallback put back, so that with the call-local set empty the boundary is handed the shared set). Run: `--lib publish::tests::a_grant_for_the_folder_the_path_leads_to_now_is_never_handed_to_the_boundary -- --exact`, exit 101. Failing line, verbatim (cut at the log's own width): "got Success { bundle_path: "D:\\wt-data\\g3-gate-1210r\\tmp\\spatial-ide-shell-publish-tests\\25724\\grant-for-the-other-folder\\picked-in\\out", audit_path: …". It failed at the `matches!(outcome, ExportOutcome::Refused { .. })` assertion. The three swap assertions before it passed, and `picked-in` is the link to `elsewhere`. **This is the predicted failure** (Success, with the bundle in the other folder). Reverted (v-16).
- **xa**, my choice (v-10 `xa`): `shared.remove_matching(&facts);` removed from the critical section. Reason: every return's claim that it leaves no grant (item 2) rests on this line. Run: `--lib publish::tests::`, 52 passed and 3 failed. The failures, verbatim:
  - R10: "assertion `left == right` failed: the grant is consumed" (left 1, right 0);
  - `a_grant_added_while_a_publish_runs_survives_that_publishs_consumption`: "C's grant must have survived A's consumption" (left 2, right 1);
  - `seventy_sequential_prepare_execute_cycles_never_hit_the_grant_ceiling`: "export #64 did not succeed (a GrantSet-ceiling regression?): Refused { message: "refused: declared ceiling MAX_GRANTS reached — at most 64 grants may be held at once (ADR-010 rule 6)" }".

  I predicted the seventy test at export #64. The other two failures are additional catches, not refutations. Reverted (v-19).
- **xb**, my choice (v-10 `xb`): the filter flag in `digest_summary` made constant (`if filter_active { "0" } else { "0" }`). Reason: §2 says the digest covers the filter flag. Predicted to survive at unit level, and it survived: 55 passed, 0 failed. Its only test is the e2e E-EXPORT, observed at 1b9f03c9. Reverted (v-22).
- **xc**, my choice (v-10 `xc`): `consume_grant();` removed from the arm where the audit log cannot be opened. Reason: item 2's return list. Predicted to survive, and it survived: 55 passed, 0 failed. No test reaches that arm. Reverted (v-25).
- v-10's entry `xd` was written and never applied, so I ran three mutations of my own, not four.

## 2. The grant
All returns of `export_with_progress` after the comparison, and whether the shared set holds a grant of that call at each:
- `minted` Err (`DestinationScope::exact` or `PublishGrant::new` fails), `Refused`: none, nothing was added.
- `held.add` Err, `Refused`: none, nothing was inserted.
- `AuditLog::open_for` Err, `Refused` after `consume_grant()`: none, removed. This holds by reading only; xc survived.
- `boundary::execute` gives `Success`, `SucceededUnaudited`, `NameRefused`/`SummaryChanged`, or `Refused` (Publish errors, and every other error including the empty-set NoGrant): none in every case. The critical section removes the grant before `execute` runs, and xa proves the removal is tested.
- When no grant was minted (another folder), nothing was ever added (R13).

Can any call build an export grant with a scope other than `DestinationScope::exact` of the destination step 2 resolved? **No.** The only `PublishGrant::new` in the product is inside `minted`, behind the comparison. There is no other mint and no other scope constructor on the export path.

Amendment 6 item 4, clause by clause:
- the step 5 doc: "scoped `DestinationScope::exact` to the destination step 2 resolved… If that path leads to another folder by now, no grant is minted": true;
- the critical-section comment's three causes of an empty set (another folder at the mint, an expired grant, removed by another export with the same facts): true;
- the `prune_expired` New ("calls this once in each export that reaches its grant step, directly before that export's grant, if it has one, is put in the set"): true; the prune sits after the mint and before the add.
- See D2 and D3 for the stale sentences next to these.

Concurrency: the grant sits in the shared set only between the add and the critical section. M3 proves that another export's grant survives this export's removal.

## 3. Design against code
- §2: HOLDS. The summary is read-only (spawn_blocking, `compose_summary`, `preflight_pinless`, no mint). The export resolves its inputs before the picker. The order is: picker, then the run key, then `run_exclusive` and `export_with_progress`. The boundary order (preflight → resolve → intent → grant → approval → grant → publish_prepared) is unchanged; approval.rs, boundary.rs and kernel/src/bin are unchanged (0 lines).
- §8 items:
  - 2–7, 10, 11, 13, 14 and 15: HOLD by reading.
  - 8: every new `pub` item has a product caller.
  - 9: the marks hold (item 12).
  - 1 and 12: process items, not verified by me.
- **Unplanned order (E2):** the Save picker is opened with no parent window. tauri-plugin-dialog 2.7.2 `FileDialogBuilder::new` sets `parent: None`, and the code calls no `set_parent`. In rfd 0.16.0, `IDialog::show` calls `Show(parent.unwrap_or(null))`. So the picker is unowned, and by reading the main window stays interactive while it stands. During that window the panel shows "Preparing…" with no Cancel control. An open in that window raises the ask, and its "Cancel the export and go on" reaches `publishCancel` before any token is registered, so it answers false. If the operator then accepts the picker, the export runs in full, and `lateCancelOutcome` then shows that it finished before the cancel could stop it. The same shape existed at B (prepare's picker was also unowned). This is by reading only; I did not run the app.

## 4. §4 rows and removed tests
- K1–K5, R1–R16 (with R7 as `a_dismissed_picker_exports_nothing` and R12), C1–C2 and P1–P9 exist under their names and passed in v-01, v-02 and v-04.
- Removed: PublishDialog.test.ts, REFUSED′, EXPIRED′, and the PendingAttempts/TTL/execute tests. PendingAttempts is gone from lib.rs. The removals are as §4 lists.

## 5. The testers' reports with Amendment 9
- 1b9f03c9..H (`4c3e4f73`, `40fe4412`, `3eca3854`, `917d158e`, `58c60087`) touches 8 files: KNOWN-LIMITATIONS.md, ADR-024, MANUAL-WALKTHROUGH.md and five e2e .mjs files, with comments and recorded lines only. No product file and no assertion changed, so the runs at 1b9f03c9 stand for H's code.
  - M-APPROVED's Expected line was widened to add CHANGED′.
  - E-REVEAL's Expected line was narrowed to drop E-SLASH.
  - Each of these edits sits beside its "Observed at 1b9f03c9" line.
- CLASSB′ **is a test of Amendment 8 item 3.** It calls the dev hook in the same page call, directly after `publishSummary` resolves, before any re-render. With the effect-set ref of 92647def, `answerRef.current` is null there, `scopeRefusal(null)` refuses, and the step gets `refused`, not `name-taken`. That is the red of the 92647def report. The fix commit changes only that ref.
- The eleven predictions:
  - Rows 2–9 name the steps their mutations reach. Row 2 now names APPROVED′ and CHANGED′.
  - **E1:** rows 1, 10 and 11 do not name every step their mutation must fail.
    - Row 1 (M-FLAG) and row 11 (M-CV-EV4) are the same edit (App.tsx `filterActive={false}`). Each must fail both publish FILTERED′ and export-view E-CV EV4.
    - Row 10 (`filterActive={true}`) must fail E-CV EV2 and also FILTERED′.
    - The reason: FILTERED′ waits for `publishSummary` to be replaced, and the hook's effect deps are `[datasetHandle, style, filterActive, scope]`, so a constant `filterActive` never replaces it after an Apply.
    - Each row was run against one suite only.

### 5a. G16
- The route is true by code: the click is refused with S-22, and the summary is asked again.
- The summary left on screen stays true of what a click would export under both scopes, because the filter is never exported.
- In the app, nothing holds the route. It is held only by RB7 (vitest, host mocked) and RB7-hook. E-SCOPE goes through the dev seam. G16's ADV-34 wording says exactly this.

### 5b. Item 42's clause
**True at H.** Export is enabled only while `answerIsCurrent` holds, and the key includes the box, so the box sent is the one the store holds at the click. P7's recorded mutation pins this.

Not covered: timing inside one render or round trip, and the store against the canvas mid-drag. Both are cases of timing inside one request round trip. The paragraph's "as long as the map has a width and a height" bounds the size-0 case. No New is given.

## 6. The debug seam and answerRef
- After item 3, `runExportWithDestination` goes through the same `runExport` and the same `scopeRefusal` check as the click, on `answerRef.current?.staged`. RB7-hook's recorded mutation pins this.
- `answerRef` is read only in that hook, which registers only under `import.meta.env.DEV`. The host seam is `#[cfg(debug_assertions)]` at its definition and in lib.rs. **Nothing in a release build reads the reference.**

## 7. The human's first condition (Whole dataset, filter on)
**Not met in so many words.**
- The summary shows "row scope: the whole file — every row the dataset contains" (byte-copied from `row_scope_sentence`) and no filter sentence, because `filter_scope_sentence` is Some only for ViewportBbox.
- The words imply that the filter is not applied, but they do not name it.
- The old dialog was the same.
- For the human under Amendment 7 item 3.

## 8. The ADR-024 note
- Checked by script (v-06): the appended note equals ADV-2026-12-06-41 item 1's fence with ADV-2026-12-06-43 item 3's one replacement ("the boundary's check shows that"), plus the sentence of ADV-2026-12-07-11 item 10. The diff is +14/-0, appended at the end.
- Clause by clause, every clause holds by code, except "whether the filter is included" under Whole dataset with a filter on. That case is item 7 and goes to the human.

## 9. The five effects (Amendment 4 item 10) mapped to human-items
1. The audit path on the page after the export: human item 5. It is shown without the verbatim prefix (R8).
2. The grantor and source hash readable by page script before any act: item 5, in Details before the click.
3. The cancel key computable from the handle: item 6, the existing posture.
4. The click before the pin, with no time bound on the pin: items 1 and 7. The grant's 60 s lifetime starts at the mint, after the pin.
5. A second export of the same dataset runs nothing while one runs: item 1, one click approves one export (R11).

## 10. Security posture
Points 1–8 hold, and the posture changes in those points and in no other:
1. The approval is the picker accept.
2. The grant is exact and the phrase is the basename (R13, R16, R6).
3. A taken name is refused before approval (R3).
4. The refused pair is written with the route (R10, R12).
5. One new route value.
6. The command set: summary and export, with no typed value.
7. The debug seam.
8. 60 s replaces 600 s (R9).

`capabilities/default.json` is unchanged (core, opener, dialog default). No page script imports `@tauri-apps/plugin-dialog`; it is only a package.json dependency.

Where the facts go: the audit path, grantor and source hash reach the page's Details and the audit file only. The Console records command names only (`recordNamed`). Nothing is written to the session log.

The three sentences:
- (a) docs/09: the export is granted under `OperationKind::Publish`, the only kind that exists, so nothing is implied by "write". Whether the app's word "export" makes "Export and publish are distinct capabilities" untrue, I cannot say: that is a question of naming, which ADV-2026-12-07-12 sends to the human.
- (b) ADR-019 and ADR-020 change nothing: no SKP command, ticket, listener, origin or CSP change.
- (c) Commands: three are removed and two added, and the debug seam is renamed. Capabilities are unchanged.

## 11. KNOWN-LIMITATIONS and the walkthrough
- Items 5, 8 and 66 are in the advisor's pairs (ADV-2026-12-10-25 item 7) with dated comments, and they hold by code.
- Item 42's paragraph on main holds (5b).
- Item 59 is unchanged. Its comment's "names that column in the approval dialog's line" is pinned @ 0d13561d, so it is a historical pin and true of that commit. I count no finding.
- Walkthrough G1–G19 read. G16 carries the ADV-34 wording. G3's "Preparing…" while the picker is open is true; see E2 for what else the operator can reach then.

## 12. The marks
- Shown with the prefix on screen: S-1 and S-11 (host), S-2 Details, S-12, S-6, S-8, S-9 ("Exporting…", "Cancel export"), S-18, S-22, S-23 and S-24.
- Marked in a comment only: S-7 (the `EXPORT_PICKER_TITLE` doc), S-13 and S-17 (reader.rs comments).
- "Cancelling" and "Preparing…" are unchanged from B, so no mark is needed (Amendment 4 item 8).

## 13. The count
Phase 2 (66b0a9fb..H), by count.mjs (v-07, v-08):
- product +560/-1013, against 700/1200;
- tests +1244/-1271, with `*.test.ts(x)` and e2e counted whole, against 1250/1400;
- documents +140/-88, against 220/170.

All are within their ceilings. Phase 2 touches 41 files; the piece (B..H) touches 48, against 53.

## 14. The two "prepare" names
No rename asked. Amendment 7 item 4 ties them to records. Three more old names are in the same position: `execute_with_progress_emits_every_phase_reached_stamped_with_the_right_attempt_id`, `seventy_sequential_prepare_execute_cycles_never_hit_the_grant_ceiling` and `a_concurrent_prepare_is_not_held_behind_a_running_publishs_grant_lock`.

## 15. Could I read the piece whole?
Yes for:
- the product code;
- the kernel diff;
- the e2e headers and steps named here;
- the walkthrough rows;
- the KNOWN-LIMITATIONS items.

Of the 55 Rust publish tests I read in full only the ones named here. The rest I read through their names and the mutations' results.

## 16. Verdict by class
**Correctness: none.**

**Evidence (none blocking):**
- E1. The predictions of rows 1, 10 and 11 omit FILTERED′ and E-CV EV2/EV4 (item 5). Observed steps failed as predicted; the cross-suite steps were never run under those mutations.
- E2. The unowned Save picker (item 3), by reading of tauri-plugin-dialog 2.7.2 and rfd 0.16.0, not run. The same shape existed at B. I suggest `set_parent` on the main window, or a walkthrough check of what the page allows while the picker stands; for the advisor.
- E3. No Rust test pins the filter flag in the digest: xb survived 55 tests. E-EXPORT is the only test.
- E4. The `consume_grant()` on the arm where the audit log cannot be opened is untested: xc survived. The claim holds by reading.

**Documentation (must-fix before the merge; none is the human's wording, so the worker applies the words with no re-gate and lists them in the PR body):**

D1. kernel/src/permission/grant.rs, the doc of the S1 end-to-end test (the piece edited the line above it).

Old:
```
    /// `remove_matching` call after a terminal outcome) -- the set never grows past what is
```
New:
```
    /// `remove_matching` call directly before `boundary::execute` runs) -- the set never grows past what is
```
Check: the critical section removes the grant before `execute`, and xa shows the ceiling is hit without that removal.

D2. kernel/src/permission/grant.rs, the `prune_expired` doc (the piece edited this doc).

Old:
```
    /// for the whole app session) has no such natural bound — without pruning, every `prepare` call
```
New:
```
    /// for the whole app session) has no such natural bound — without pruning or removal, every export
```
Check: no `prepare` command exists at H. xa shows export #64, the 65th, refused with MAX_GRANTS reached.

D3. frontends/shell/src-tauri/src/publish.rs, the `export_with_progress` doc, step 6. "Its" reads as the empty set's refusal, which is `Refused`.

Old:
```
///    is never handed to the boundary. Its refusal is `SummaryChanged`, or `NameRefused` when the
///    digests were equal.
```
New:
```
///    is never handed to the boundary. A refused approval is `SummaryChanged`, or `NameRefused` when the
///    digests were equal; the boundary's other refusals, an empty set's among them, are `Refused`.
```
Check:
- the `ApprovalRefused` arm maps to `NameRefused` if `unchanged`, else to `SummaryChanged`;
- `Publish(e)` and every other error, NoGrant among them, map to `refused(...)`;
- `OutcomeNotAudited` is not a refusal.

Each Old was checked to stand exactly once at H, by script.

## End state
- HEAD 58c60087b0267670ef679c479b11c0d0eb78ed15; porcelain empty.
- df: start, before run 1: the figures are not kept in my notes from that point. Before run 2: C 47246 MB, D 38526 MB. End: C 47025 MB, D 35996 MB. No reading was under a floor.
- Holds: m-01 to m-09. Run 1 waited from about 20:57Z to its turn.

## Read
- ref/: form.md (Header, §0, §1, §4, §8, §9 with edits 42 and 43, Amendments 4–9), human-items.md, the adv-*.md rulings (ADV-2026-12-10-34 whole), piece.patch, phase2.patch, note.md, count.mjs (run), PublishDialog-at-B.tsx, and the reads/ reports (the phase 1 read; the phase 2 host-commit narrow read; the 1b9f03c9 e2e tester report's rows; rows 3, 4, 7 and 9 and the closing run).
- At H:
  - publish.rs, export path and test names; tests read in full: R13, R16, the seventy test's loop;
  - commands.rs and lib.rs diffs;
  - grant.rs (the docs of `prune_expired` and `remove_matching`, the S1 test doc, `OperationKind`);
  - reader.rs, record.rs and mod.rs diffs;
  - PublishPanel.tsx (key, `answerIsCurrent`, `scopeRefusal`, the controls, the dev hook);
  - App.tsx (`answerOpenAsk`, `handleExportRunning`);
  - client.ts and surfaceRegistry.ts rows;
  - e2e headers and steps of publish, selection, export-view, console (CLASSB′), colour (PB-E2) and command-bar;
  - ADR-024's appended note;
  - KNOWN-LIMITATIONS items 5, 8, 42 and 59 (and 66);
  - MANUAL-WALKTHROUGH G1–G19;
  - docs/09 (capabilities and threats);
  - capabilities/default.json; package.json (the dialog dependency line);
  - QUICKSTART §6 and the README export text (scoped to v0.1.0, so not made untrue).
- Outside the repo: tauri-plugin-dialog 2.7.2 (desktop.rs, lib.rs `FileDialogBuilder::new` and `save_file`) and rfd 0.16.0 (win_cid dialog_ffi.rs).
- Not read: the architect's report, brief and gate-log row (by the brief); the testers' raw logs under g3-e2e2-1210 and g3-e2e3-1210 (I relied on their reports); words-since-917d158e.patch beyond the ADR note check; Rust publish tests other than those named.

## Departures
- Three chosen mutations, not four.
- The extra mutations ran the `publish::tests::` filter, not one test, because the point was to see which tests catch them.
- The df start figures are not reported.

REPORT PATH: state/consults/gates/2026-12-10-g3-export-of-a-new-local-folder-build-gate-reviewer.md

No call was refused.
