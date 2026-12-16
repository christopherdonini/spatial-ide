VERDICT: PASS — cut/known-limitations-n1-accepted-case-on-release-v0-2 @ 6a28b42aea231d2cd3979b08f6ef55401050edfe; the diff is the form's change byte for byte, and every clause of the line and of the comment sentence holds on release/v0.2's code; clauses signed 12 of 12; Publish label yes; posture (a) changes nothing (b) changes nothing (c) changes nothing

Gate range: 768930568a9418002d0bcd0ffae04ab1e39e4e1b...6a28b42aea231d2cd3979b08f6ef55401050edfe (BASE...HEAD). I read the code in D:/wt/v02klb9 (HEAD confirmed by `git rev-parse HEAD`, rc 0). I read the records in D:/wt/read-klb9-1215 at 7e89c22aaec4caad35449e1ed1b8f560a21df22f (rc 0).

## Check 1: the diff is the form's change

The final runs below use pipes only. Below, KL means `git -C D:/wt/v02klb9 show <rev>:KNOWN-LIMITATIONS.md` and RULING means the ADV-2026-12-15-17 file on MAIN. See Departures for the scratch-file runs these replace.

- `git diff --numstat BASE...HEAD`: rc 0, output `2	1	KNOWN-LIMITATIONS.md`. One file, 2 added and 1 removed.
- `git log BASE..HEAD`: rc 0. There is one commit, 6a28b42a, whose parent is BASE, and it carries a Signed-off-by trailer. `git merge-base BASE HEAD` gives BASE (rc 0).
- File sizes with `wc -l -c`: BASE has 573 lines and 265266 bytes; HEAD has 574 lines and 267616 bytes. The difference is 2350 bytes, which is 926 (the line) + 1 (the space) + 1423 (the sentence).
- P2, `cmp` of lines 1 to 114 at BASE and at HEAD: rc 0.
- P3, `cmp` of line 115 at BASE and at HEAD (item 8's first line): rc 0, so it is unchanged.
- P4, `cmp` of RULING's item 2 fence line (selected with `sed -n '/^   The \*\*Row scope\*\* options/p'`) against HEAD's line 116: rc 0. That line measures 926 bytes by `wc -c` and has sha256 cb98863da3c9c3516187de77c9ef3c562620e41fde521107e2298151cd032fab. Both match the custodian's figures.
- P5, `grep -c -F -f <fence line>`: 1 at HEAD and 0 at BASE (rc 1).
- P6, `cmp` of BASE line 116 against HEAD line 117 (the italic Corrected note): rc 0.
- P7, HEAD line 118 with ` Revised 2026-12-15 by known-limitations-n1-accepted-case-on-release-v0-2: … Not run in the app. -->` replaced by ` -->`, compared by `cmp` with BASE line 117: rc 0. So the only change to the comment line is one space and the sentence, placed right before ` -->`.
- P8, the sentence extracted from HEAD line 118 against RULING's item 3 fence with `<date>` set to 2026-12-15 and `<piece>` set to known-limitations-n1-accepted-case-on-release-v0-2: `cmp` rc 0.
- P9, `grep -c -F` of the filled sentence's head at HEAD: 1. The comment line at HEAD holds `(ADV-2026-12-14-10 item 1), not the human's. Revised 2026-12-15 by known-limitations` once (count 1), which confirms the single space.
- Sentence bytes without a newline, by printf piped to `wc -c` and `sha256sum`: the filled sentence is 1423 bytes, sha256 76ef2d9c0656f91915b67c3a8c7fdd0f1423f0b65aa1eae833e8830e5f927539. The unfilled fence is 1376 bytes, sha256 62c0b404237cf47fe95f869f6057055757d68e582de9ec39bb7af434c03f96a3. Both match the custodian's figures and the form's.
- P10, `cmp` of BASE lines 118 to the end against HEAD lines 119 to the end: rc 0.
- `git diff --word-diff=plain`: rc 0. It has 0 `[-` markers and 2 `{+` markers: the line, and the sentence inside the comment.

Result: check 1 holds byte for byte. The custodian's figures are recomputed, not taken from the brief.

## Check 2: each clause of the line against release/v0.2

The code at HEAD is the code at BASE, since the diff touches only KNOWN-LIMITATIONS.md.

**C1. The Row scope options can still be changed while the dialog is open. Signed.**
- In `PublishControls` (PublishPanel.tsx), the Whole dataset radio has no `disabled`.
- The Current view radio is disabled only by `currentDisabled = currentViewOptionDisabled(currentViewAvailable)`, which is `!viewAvailable`.
- Only the `.publish-open` button looks at `state.kind === "dialog"`.

**C2. A filter can still be applied or cleared while the dialog is open. Signed.**
- `LAYER_SECTIONS` (contributions.ts) puts Filter and Export as sibling sections. `StudioLayout` renders them as sibling `role="group"` divs in one Layer tabpanel.
- `FilterPanel`'s props in App.tsx are `appliedFilter`, `onApply`, `scanState` and `onCancel`. They carry no export or dialog state.
- `git grep` finds no `inert` attribute in frontends/shell/src, only comments.
- `.publish-dialog` in styles.css is an inline flex box with no overlay. `PublishDialog` is a `div` with role="dialog" and aria-modal="true".
- `exportHeld` holds a consumer only while a prepare or execute run is going (`handleExportRunning`). The dialog stage between them is not a run.

**C3. The Export section's sentence follows the options and the filter as they are. Signed.**
- `PublishControls` shows it on `filterActive && scope === "current"`. `scope` is live state; `filterActive` is App's live `activeFilter !== null`, where `activeFilter` is `view.filter`.

**C4. The dialog does not change. Signed.**
- `<PublishDialog prompt={state.prompt}>`. `state.prompt` is set once, by `nextStateFromPrepareOutcome`'s `prompt` arm. `PublishDialog` renders `prompt.row_scope` and `prompt.filter_scope` only.

**C5. The export follows the dialog. Signed.**
- `execute_with_progress` (publish.rs) builds its `PublishRequest` from `pending.query`. `prepare_with_progress` computed that query by `scope.to_query()` and stored it in `PendingAttempt`, through `prepare_with_query` and `store.insert`.

**C6. The dialog's row-scope line names the scope chosen when Export interactive map… was clicked. Signed.**
- `handlePublishClick` calls `runPrepare(scope)` with the radio value at the click.
- `prepare_with_progress` computes `row_scope_sentence()` from the same `PublishScope`.
- The Current view arm's own text says "the map's extent when Export interactive map… was clicked".

**C7. In B9, the Export section shows the sentence above the dialog. Signed.**
- B9: Whole dataset chosen with a filter applied, the click, then Current view chosen while the dialog is open.
- The `publish-filter-scope-sentence` `<p>` comes before the `PublishDialog` block in `PublishControls`' JSX.

**C8. That dialog exports the whole file, unfiltered. Signed.**
- `PublishScope::to_query`'s `WholeFile` arm is `ViewportQuery::all()`, and engine/src/stream.rs `ViewportQuery::all` has `filter: None`. The viewport arm also has `filter: None`.
- Changing the radio does not fail `checkStagedExportScope`, because `ResolvedScope` has no Row scope field.

**C9. A filter at Publish that differs from the filter at the click means nothing is exported. Signed.**
- `runPrepare` calls `stagedScopeRef.current = stageScope()` synchronously at the click. `stageExportScope` is `resolveScope(..., { selection: false })`, with `filterAsApplied: bound.filter`.
- At Publish, `executeInStagedScope` calls `checkStagedScope` (App's `checkStagedExportScope`, which calls `checkScope`).
- `checkScope` compares filters by value (`sameFilter`: same predicate and dialect) and pushes "filter" when they differ. `executeInStagedScope` then returns `scopeChangedOutcome(...)` without calling `publishExecute`.
- The host's pending attempt is never taken, so nothing is written.
- "Applied" matches the code's commit point. `commitActiveFilter` and `commitFilterChange` write `view.filter` only on an issued outcome, so an Apply still in flight at Publish has not yet changed the filter.

**C10. The dialog closes. Signed.**
- `PublishDialog.handleSubmit` calls `onSettled({kind:"executed", outcome})`. `nextStateFromDialogSettled` maps "refused" to the panel state `refused`, so `state.kind` is no longer "dialog" and the dialog unmounts.

**C11. The Export section says the export was not run. Signed, in substance.**
- `RefusalBlock` renders inside `PublishControls` with the message unchanged. `formatPublishRefusal` finds no `publish.` prefix, so the code shown is `publish-refused`.
- The template, verbatim from `scopeChangedOutcome`: `[P6 placeholder] The export was not run, because ${what} changed after it was prepared. Nothing was written. Prepare it again.` Here `${what}` is "the filter" (`SCOPE_CHANGE_WORDS`).
- The line quotes none of these words, in line with ADV-2026-12-15-17 item 6.

**C12. "This was found by reading the code; it has not been run in the app." Signed.**
- Lead-data's draft says, in substance: "nothing was run".
- In the G-N1 twin build reviewer's L1, the reviewer did not read App.tsx and recorded no run.
- ADV-2026-12-15-17 item 2 says the case is not run for this piece.
- No record I read reports a run.

Labels, each found in the branch's code by `grep -c -F` or `grep -x -c -F`:
- `<legend>Row scope</legend>`: 1.
- `          Whole dataset` and `          Current view` as whole lines: 1 each.
- `"Export interactive map…"` in the JSX: present. The ellipsis is the same byte sequence as in the line (count 1 in the line).
- `              Publish` as a whole line in PublishDialog.tsx: 1. This is the text of the `publish-dialog-submit` button. **Publish label: yes.**
- The "Export" heading is `LAYER_SECTIONS`' label and the panel's own "▸ Export" disclosure.

No word of the line rests on main's code or on lab results. Every symbol above was read at 6a28b42a in D:/wt/v02klb9.

Two reading notes. Neither makes a clause untrue, and neither is a finding:
- Current view can be chosen in B9 only once the map has reported a view box. Before that the option is disabled with its own visible reason, and that has nothing to do with the dialog.
- Pressing Enter in the phrase field submits through the same `handleSubmit` as the Publish button, with the same result.

## Check 3: the comment sentence, symbol by symbol

Every symbol is present and does what the sentence says:
- `PublishControls` (PublishPanel.tsx):
  - the radios are disabled only by `currentViewOptionDisabled`: yes;
  - the sentence shows on `filterActive` and `scope === "current"`: yes;
  - the dialog is rendered from `state.prompt`, which is fixed at prepare: yes.
- In publish.rs, `PublishScope::to_query`, `row_scope_sentence`, `filter_scope_sentence`, `prepare_with_progress` and `execute_with_progress`:
  - the query and both sentences are computed once in `prepare_with_progress` and stored in `PendingAttempt` and the prompt;
  - the execute streams from `pending.query`: yes.
- `executeInStagedScope` and `scopeChangedOutcome` (PublishPanel.tsx), `checkStagedExportScope` (App.tsx), and `checkScope` and `ResolvedScope` (scope.ts):
  - the filter is compared by value with `sameFilter`;
  - `ResolvedScope`'s fields are view, resource, generation, filterAsApplied and selection, with no Row scope choice: yes.
- `LAYER_SECTIONS` (contributions.ts) and `StudioLayout` (StudioLayout.tsx): the sections are siblings in one tabpanel and nothing is inert: yes.
- "at 768930568a94…": the code is unchanged between BASE and HEAD.

The two record claims:
- **Case B9 is ADV-2026-12-14-13 items 1 and 3, approved by the human.** True. Item 1 is the case and item 3 puts it into KNOWN-LIMITATIONS. The human's message reads, verbatim, `approved ADV-2026-12-14-02, ADV-2026-12-14-07, ADV-2026-12-14-13 and ADV-2026-12-15-09.`
- **L1 is the reviewer's lead at G-N1's twin's build gate.** True: state/consults/gates/2026-12-14-strings-g-n1-twin-on-release-v0-2-build-reviewer.md, Leads section, L1.

No Old/New is proposed.

## Check 4: the form's other lines

- **Scope and budget:** 1 file, 2 added and 1 removed by numstat, which is exactly the declared budget.
- **No records:** no path under state/ or governance/ is in the diff, so the pull request holds no record.
- **Facts at BASE:**
  - KNOWN-LIMITATIONS.md has 573 lines;
  - line 115 is item 8's first line and line 116 is the Corrected note;
  - line 117 holds `-->` once (`grep -o -F | wc -l` gives 1) and contains `Revised 2026-12-14 by strings-g-n1-twin-on-release-v0-2:` (count 1);
  - line 118 is empty (1 byte) and line 119 begins `9. **Polygons only`.
- **"No test, script or workflow reads item 8's words":** by `git grep KNOWN-LIMITATIONS` outside *.md files at HEAD, the hits are comments naming other items (1, 24 to 26, 36, 38, 56 and §7), plan scripts, and verify-cites.test.mjs's pinned K40/K41 cites. None reads item 8. I did not run verify-cites, because node is outside my limits. Its exit 0 is the custodian's claim, and the pull request's CI is the run.
- **May and may not claim:**
  - The line claims only what "may claim" allows, and it says itself that it was not run.
  - It quotes no refusal words. Its last sentence but one paraphrases "was not run", in line with item 6.
  - It says nothing of main and makes no claim of duration, rate or performance.
- **Class:** five-line form, the reviewer alone. This matches ADV-2026-12-15-17 item 5.
- **Out-of-scope:** it names no §21a category as touched, and the diff touches none.

## Check 5: posture

Posture (a): what docs/09 covers changes nothing. The diff is one Markdown file at the repository root and touches no grant, socket, admission or telemetry text or code.
Posture (b): how the data plane admits a consumer (ADR-019, ADR-020) changes nothing. There is no protocol/, kernel/, engine/ or src-tauri/ path in the diff.
Posture (c): what the page may call (the app's commands and the files under capabilities/) changes nothing. There is no command or capabilities/ path in the diff.

## Findings

- Correctness: none.
- Evidence: none.
- Architecture: none.
- Documentation: none.
- No clause goes to the advisor. No Old/New is proposed for the comment sentence.

Observation only, not a finding: the commit message's sign-off trailer carries an email address. The form asks for "one commit, signed off", so this is noted and nothing more.

**Departures from the brief:**
- **Scratch files.** My first check-1 pass wrote extracts of `git show` and `sed -n` output into the session scratchpad, which is under <profile>/AppData/Local/Temp, and read them back with `cmp`, `wc`, `sed`, `grep` and `sha256sum`. That breaks the brief's read-only command list and its temp-folder limit.
  - I then re-ran every check-1 comparison with pipes and process substitution and no file. Those are the runs given above, and they agree with the first pass.
  - Nothing was written in either checkout.
- **Commands outside the list:** printf piped to `wc` and `sha256sum` (to hash a span without its newline), `cut`, `head`, `ls`, `git rev-parse`, `git branch --show-current`, `git merge-base`, and grep with `-n`, `-o`, `-x` or `-A`. All are read-only.

## Files read

**BRANCH (D:/wt/v02klb9 at 6a28b42a):**
- KNOWN-LIMITATIONS.md at BASE and at HEAD, through git show, whole by comparison; lines 113 to 120 read.
- frontends/shell/src/publish/PublishPanel.tsx: lines 1 to 130 and 270 to 782, and `nextStateFromPrepareOutcome`.
- frontends/shell/src/publish/PublishDialog.tsx: lines 160 to 333, plus a grep.
- frontends/shell/src/publish/formatPublishRefusal.ts: whole.
- frontends/shell/src/admission/RefusalBlock.tsx: grep only.
- frontends/shell/src-tauri/src/publish.rs: lines 70 to 200, 440 to 480, 570 to 640 and 770 to 800, plus greps.
- frontends/shell/src/App.tsx: lines 300 to 400, 905 to 915, 1055 to 1150, 1255 to 1290, 1520 to 1528, 2095 to 2116, 2240 to 2275 and 2630 to 2680, plus greps.
- frontends/shell/src/workspace/scope.ts: whole.
- frontends/shell/src/layout/contributions.ts: lines 1 to 80.
- frontends/shell/src/layout/StudioLayout.tsx: lines 392 to 422, plus a grep.
- frontends/shell/src/styles.css: `.publish-dialog` and lines 420 to 456.
- engine/src/stream.rs: `ViewportQuery::all`.
- `git grep` for inert and for KNOWN-LIMITATIONS.

**MAIN (D:/wt/read-klb9-1215 at 7e89c22a):**
- The form governance/forms/root/KNOWN-LIMITATIONS-V0-2-ITEM-8-CASE-B9-AND-L1-PREREGISTRATION.md, whole.
- The ADV-2026-12-15-17 ruling, whole.
- The ADV-2026-12-14-10 ruling, lines 1 to 68 (item 1 whole, the other item heads).
- The human's message state/directives/2026-12-15-the-humans-message-adv-2026-12-14-02-14-07-14-13-and-15-09-approved.md, whole.
- The ADV-2026-12-14-13 draft, whole.
- The ADV-2026-11-26-21 draft: item heads, and items 1 and 4.
- Lead-data's draft state/drafts/2026-12-15-known-limitations-case-b9-on-release-v0-2-lead-data-draft.md, whole.
- The G-N1 twin build reviewer report: lines 40 to 56 and 150 to 183 (Leads, L1).
- docs/09_Security_and_Privacy.md, whole.
- ADR-019 and ADR-020: Status and Context.

REPORT PATH: state/consults/gates/2026-12-16-known-limitations-n1-accepted-case-on-release-v0-2-gate-reviewer.md

No call was refused.
