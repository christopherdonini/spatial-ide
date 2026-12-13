*The reviewer's narrow read of the main-in of PR 363, the relink after a refusal, at 4e422392. Its dispatch is noted at 2026-12-05T19:46:35Z (date -u, the hold note). Filed by the custodian from the agent final message, received before 2026-12-05T19:59:24Z (date -u, the hold note), with the harness's two-space indent removed (27529 bytes, sha256 b01bef72a14575cdd8db4202f0f2db25e31056d8e228c82e90ffa2dfd7e0f9e0); the agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-05T19:46:29.860Z to 2026-12-05T19:57:25.961Z, the model claude-opus-5-5 only (124 records); tool_use items Bash 126, Read 6 as the script counts them over the records (the completion notice figure was not recorded in the hold note, so the counts stand as the script gives them); 63 Bash calls had the main checkout as their starting folder, the shell default; the facts script does not show their commands. No call refused. It is a read for the advisor, not a gate verdict.*

---

NARROW READ: HOLDS — cut/relink-after-refusal @ 4e422392454b1c1129dddf8401797b3597d759d8 (merge of main 4c949646 into ae751e7e): both resolutions keep each side's insertion as written, the piece's change is ae751e7e's in all ten files, all five bullets of ADV-2026-11-30-07 item 2 are true, CI is green, and nothing must be fixed before the merge.

Everything below that is not marked verbatim is my paraphrase. Verbatim spans are byte-copied from `git show 4e422392:<path>` output.

Preflight: HEAD was 4e422392454b1c1129dddf8401797b3597d759d8 and the porcelain was empty, both at the start and at the end. The four ref/ copies match ref/SIZES.txt in byte size and sha256: 2833/675c8cff…, 5438/72537c44…, 1755/959b4271…, 1486/ca85aea3….

## Check 1 — The resolution

- `git merge-tree --write-tree --name-only ae751e7e… 4c949646…` exits 1, as a merge with conflicts does. Its first line is 479bade8cc090eab186b8767af41d4d82944e923. It reports conflicts in `frontends/shell/e2e/README.md` and `frontends/shell/e2e/reopen.mjs`, and `KNOWN-LIMITATIONS.md` auto-merged.
- `git diff --name-only 479bade8 HEAD` lists only those two files.
- My script `rn-16-regions6.mjs` (output in `rn-17-regions6.txt`) works on git's objects alone. Outside the conflict hunks, the head equals git's merge line for line. For each hunk, it located the base span, took each side's change against the base, and checked that each change is a pure insertion and that the head equals the base with both insertions and no other character. Result: RESOLUTION-OK, with all 6 hunks passing.

**reopen.mjs, hunk 1: the RECORDED MUTATIONS block of the header comment.**
- Base: nothing between the `// RECORDED MUTATIONS: …` line and the blank line before the imports.
- Piece: inserts the single `// - M-E1 …` line.
- Main: inserts five lines, `//` and then the M1 entry.
- Head: the piece's line first, then main's five lines, each unchanged. Both sides insert at the same place, so the order is the worker's choice; nothing is lost.
- Head (verbatim):
```
// - M-E1 (RELINK-AFTER-REFUSAL-AT-THE-RECORDED-PLACE-PREREGISTRATION.md section 4): the refused block's `admission-reopen-relink` button not rendered in `src/admission/AdmissionPanel.tsx`; R10 fails at its button check ("the refused block shows no .admission-reopen-relink button"), observed by the tester's E-REOPEN run at 06a2825a.
//
// M1: `FilterPanel` renders the Applied line whenever `appliedFilter` is not null, ignoring the new prop: in `src/filter/FilterPanel.tsx`, `notAppliedToMap ? (` becomes `false ? (`.
//   Expected, by the form's row: E-REFUSED fails on `.filter-active` present. The step checks the not-applied line first, and under M1 that line is absent, so the step fails there.
//   Observed (run M1 at e36c127f8fd5e7fd3b668bffa10c2db2871f88ae, exit 1):
//   [E-REFUSED] FAIL (10915ms): E-REFUSED: the not-applied line reads null, expected "Saved with the project, not applied to the map: \"zone_gone\" = 'residential'"
```

**reopen.mjs, hunk 2: `dropFolders`.**
- Base (verbatim): `  for (const path of [FOLDER_P, FOLDER_Q, FOLDER_P2, FOLDER_C, FOLDER_SPARE, DATA_DIR, SCRATCH]) {`
- Piece: adds `FOLDER_P3, ` after `FOLDER_P2, `.
- Main: adds `FOLDER_R, ` after `FOLDER_SPARE, `.
- Head (verbatim): `  for (const path of [FOLDER_P, FOLDER_Q, FOLDER_P2, FOLDER_P3, FOLDER_C, FOLDER_SPARE, FOLDER_R, DATA_DIR, SCRATCH]) {`
- Both insertions are kept, and no other character changes.

**reopen.mjs, hunk 3: `main()`'s startup log.**
- Same two insertions into the folder array of the `console.log` line.
- Head (verbatim):
```
  console.log(`reopen: the store for this run is ${SCRATCH}; the folders are ${[FOLDER_P, FOLDER_Q, FOLDER_P2, FOLDER_P3, FOLDER_C, FOLDER_SPARE, FOLDER_R, DATA_DIR].join(", ")}`);
```
- Both insertions are kept, and no other character changes.

**reopen.mjs, hunk 4: `main()`'s step chain.**
- Base: one line, the `E-CHANGED` step ending `;`.
- Piece: inserts the `R10` line before it.
- Main: changes the `E-CHANGED` line's ending to `&&` and adds the `E-REFUSED` line. At the character level this is a pure insertion.
- Head (verbatim):
```
      (await runStep("R10", 400_000, () => stepR10(page, consoleHandle))) &&
      (await runStep("E-CHANGED", 300_000, () => stepChanged(page, consoleHandle))) &&
      (await runStep("E-REFUSED", 300_000, () => stepRefused(page, consoleHandle)));
```
- Both insertions are kept, and no other character changes.

**README.md, hunk 1: the Reopen spec's `*Draft for the human's sight …*` line.**
- Base: the head line with both spans below removed.
- Piece: inserts its 166-character span before the closing `*` (verbatim):
```
 R10 follows `governance/forms/frontends/RELINK-AFTER-REFUSAL-AT-THE-RECORDED-PLACE-PREREGISTRATION.md` section 4, and its sentence is not the human's wording either.
```
- Main: inserts its 141-character span after `(E-REOPEN R1 to R9 and E-CHANGED), ` (verbatim):
```
its E-REFUSED step follows `governance/forms/frontends/SHELL-FILTER-PANEL-SAYS-APPLIED-AFTER-A-REFUSED-REOPEN-PREREGISTRATION.md` §3 and §4, 
```
- Head (verbatim):
```
*Draft for the human's sight (the form's section 9 and item 2e): the entry follows `governance/forms/kernel/B2-1C-SAVE-AND-REOPEN-PREREGISTRATION.md` Amendment 54 item 9 (E-REOPEN R1 to R9 and E-CHANGED), its E-REFUSED step follows `governance/forms/frontends/SHELL-FILTER-PANEL-SAYS-APPLIED-AFTER-A-REFUSED-REOPEN-PREREGISTRATION.md` §3 and §4, and its sentences are not the human's wording. R10 follows `governance/forms/frontends/RELINK-AFTER-REFUSAL-AT-THE-RECORDED-PLACE-PREREGISTRATION.md` section 4, and its sentence is not the human's wording either.*
```
- Both insertions are kept, and no other character changes.

**README.md, hunk 2: the Reopen spec's `Asserted, each as a named step:` line.**
- Base: the head line with both spans below removed.
- Piece: inserts its 214-character span after R9's parenthesis (verbatim):
```
, `R10` (data saved inside its project folder is renamed there: the reopen is refused as `skp.project_target_unresolvable`, the refused block shows the re-link choice, and the re-link slot's file opens the project)
```
- Main: inserts its 293-character span after E-CHANGED's parenthesis (verbatim):
```
 and `E-REFUSED` (the saved clause is edited by bytes to name a column the data lacks, in its own folder; the reopen is admitted, the first look is refused as `skp.filter_unknown_column`, the panel shows the not-applied line and no Applied line, and Clear then shows neither and the map draws)
```
- The head line is the base with both spans inserted. The worker's mi-03-hunks-readme.txt holds both sides and the base whole. The double "and" before `E-CHANGED` and before `E-REFUSED` is how main itself words the line; the merge did not introduce it.
- Both insertions are kept, and no other character changes.

**KNOWN-LIMITATIONS.md (no conflict).**
- Main, since the base, added item 85 in the v0.1.0 list, before the "On main since v0.1.0" heading: its column-0 comment, title, paragraph, the "Found" line, two provenance comments and the "On main" paragraph.
- The piece changed items 69 and 73. Item 69's paragraph gains the last sentence "A data file that you choose after a refusal for a missing file (item 73) …" and a longer comment. Item 73 gets a new title, paragraph and comment.
- The head keeps both. The -U0 change lines of base→main equal those of piece→head byte for byte, and base→piece equals main→head byte for byte (`rn-03-KNOWN-LIMITATIONS.md-*`).

## Check 2 — The ten files

The piece's files are `git diff --name-only 26fe5604 ae751e7e`. Main changed exactly three of them since the base: KNOWN-LIMITATIONS.md, e2e/README.md and e2e/reopen.mjs. That is as expected.

- **KNOWN-LIMITATIONS.md** — The piece's change at the head is ae751e7e's. The change lines of base→piece equal main→head (hash 544a9cb5… on both sides). The head differs from ae751e7e only by main's item 85.
- **frontends/shell/MANUAL-WALKTHROUGH.md** — Yes, the piece's change is ae751e7e's. The blob is identical (04f44f90626b).
- **frontends/shell/e2e/README.md** — Yes, the piece's change is ae751e7e's, composed.
  - Main changed the "Running it" lines, a Publish spec line, the Reopen spec's Draft, Asserted and "What it proves not" lines, and added the "The store of a launched app" section.
  - On the two lines both sides changed, the piece's span stands in the head unchanged. Every other line of the piece is identical.
  - The diffs differ only by main's spans in the Draft and Asserted lines.
- **frontends/shell/e2e/reopen.mjs** — Yes, the piece's change is ae751e7e's, composed. Every line of the piece is in the head, except the two lines both sides changed (`dropFolders` and the startup log), where the head holds the piece's `FOLDER_P3, ` beside main's `FOLDER_R, `. The diffs differ only on those two lines (`rn-03-reopen.mjs-*`).
- **frontends/shell/src/admission/AdmissionPanel.test.ts** — Yes; the blob is identical (37a7812ea3ec).
- **frontends/shell/src/admission/AdmissionPanel.tsx** — Yes; the blob is identical (d1580773e217).
- **frontends/shell/src/project/reopenNotices.ts** — Yes; the blob is identical (73f887bf3deb).
- **kernel/tests/project_relink_inside_folder_skp.rs** — Yes; the blob is identical (aa616a35307a).
- **protocol/skp/SKP-V0.md** — Yes; the blob is identical (048cea15fb7a).
- **protocol/skp/src/v0/commands.rs** — Yes; the blob is identical (46513400eb97). The piece's change there is the `OpenProjectRequest` doc comment only.

`git diff --name-only 4c949646 4e422392` lists exactly these ten files, so the merge adds nothing else to main.

## Check 3 — Standing list A: the `read_parquet` statements

`git grep -n read_parquet HEAD -- engine/src`, by file and function.

**Product statements.** Each goes through `read_parquet_file_only`, which is the one spelling, `read_parquet({arg}, hive_partitioning = 0)`:
- engine/src/dataset.rs `read_parquet_file_only` (the definition itself).
- engine/src/dataset.rs `probe_schema`: two statements, `read_parquet_file_only("?")`.
- engine/src/dataset.rs `covering_sample`.
- engine/src/dataset.rs `admit_identity`.
- engine/src/index.rs `build_observed`.
- engine/src/layout.rs `rewrite`.
- engine/src/layout.rs `curve_keys`.
- engine/src/stream.rs `build_sql`.

**Test code inside engine/src.**
- dataset.rs `files_read` (mod tests): `read_parquet(?, filename=true)`.
- pool.rs `a_configuration_failure_is_a_typed_error_and_leaks_no_capacity` (tests): `read_parquet('https://127.0.0.1:9/none.parquet')`.
- stream.rs mod `filter_composition`: expected-SQL literals in `the_where_composition_matrix_matches_the_declared_rule_exactly`, `the_predicate_text_rides_verbatim_never_rewritten_or_case_folded` and `the_projected_select_prefix_places_declared_columns_after_geometry_and_leaves_where_verbatim`, each with `hive_partitioning = 0`.

The other hits are comments or doc text: attributes.rs; dataset.rs `probe_schema`'s doc and the tests' docs; identity.rs; layout.rs inside `rewrite`; pool.rs; predicate.rs; stream.rs `produce` and others; trace.rs.

The piece touches no engine file. The scan test `engine/tests/read_parquet_file_only_scan.rs` is main's.

**CI at this head.** Both Product CI — Rust workspace runs are complete with success. In the "Run the ordinary suite" step of each, `test the_engine_source_reads_a_users_file_through_one_spelling ... ok` with 1 passed:
- run 47559229027: ubuntu-24.04, macos-latest and windows-latest;
- run 47559207766: the same three platforms.

K-F1, `a_relink_after_a_refused_locator_opens_the_chosen_file_and_the_next_save_records_its_place`, is ok on all three platforms in both runs.

## Check 4 — Standing list B: the regions

**frontends/shell/src/App.tsx.** Main (PR 382) changed:
- `ApplyFilterDeps.getActiveFilter`'s doc and `applyFilter`'s doc;
- in `App()`: the comment above `activeFilterRef`, the new `notAppliedMark` state and ref, `writeMark` and `endMarkIssued`;
- `commitFilterChange`, `handleAdmitted` and `handleReopened`: `writeMark` calls and their dependency lists;
- the candidate-arm effect's local `reissue` wrapper, used by `issueQueryRef` and the first look;
- the baseline `issueViewportQuery`'s `.then`, which calls `endMarkIssued`;
- the `notAppliedToMap` prop passed to `FilterPanel`.

The piece changed nothing in this file.

**frontends/shell/src/filter/FilterPanel.tsx.** Main changed the `FilterPanelProps` docs, added the `notAppliedToMap` prop and its destructuring, and changed the Applied-line render to choose `.filter-not-applied` or `.filter-active`. The piece changed nothing.

**frontends/shell/src/styles.css.** Main changed the `.filter-active` rule's selector to `.filter-active, .filter-not-applied`. The piece changed nothing.

**frontends/shell/e2e/reopen.mjs.**
- Main: the RECORDED MUTATIONS block (M1), `FOLDER_R`, `CLAUSE_GONE`, `dropFolders`, the new `notAppliedLine` and `stepRefused` (after `stepChanged`), the startup log and the step chain.
- Piece: the header comment's first sentence (R1 to R10), the RECORDED MUTATIONS block (M-E1), `FOLDER_P3`, `dropFolders`, the new `stepR10` (after `stepR9`), the startup log and the step chain.
- Changed by both: the RECORDED MUTATIONS block, `dropFolders`, the startup log and the step chain. All four are composed as in check 1.
- Neither side changed a helper the other uses (`openAndSave`, `openFile`, `waitClosed`, `closedTexts`, `readConsole`, `hookOpen`, `hookRelink`, `hookSave`, `readFile`, `expectAnswer`, `expectCards`, `readCards`), and each new step uses its own folder.

**The e2e README.**
- Main: the "Running it" section's attach and launch lines, a Publish spec line, three lines of the Reopen spec (Draft, Asserted, "What it proves not") and the new section "The store of a launched app (scratch store)".
- Piece: three lines of the Reopen spec (Draft, the hooks line, Asserted).
- Changed by both: the Draft and Asserted lines, composed as in check 1.

**KNOWN-LIMITATIONS.md.** Main added item 85. The piece changed items 69 and 73. Neither touches the other's items.

**Reads or alters what the other depends on.** None does.
- The piece's product code (`relinkOffer` and the refused block's button in `AdmissionPanel.tsx`) feeds the same `onReopened` → `handleReopened` path that main changed, but alters neither `Reopened`'s shape nor `handleReopened`.
- Main's mark reads only `reopened.workspace` and the issue seams.
- R10 saves a project with no filter, so it never raises the mark and reads no `.filter-*` element.
- E-REFUSED uses no re-link.

## Check 5 — One paragraph, from the code

When the user picks the file by hand after a refusal, the refused block's button (shown while `relinkOffer` returns an offer) calls `handleRelink`. `handleRelink` takes the file from `pickFile` (through `takeSlot`) and calls `reopenPath(folder, {answer, relink: file})`. That runs `runAdmitPath` with `admitProject` as its admit. On an `opened` reply, `admitProject` returns `reopened` with `relinked: true`, and `runAdmitPath` calls `onReopened`, which is App's `handleReopened`. This is the same call any reopen makes; App has no re-link branch.

`handleReopened` first calls `handleAdmitted`, whose `writeMark(null)` clears any older mark, including one standing for the dataset that was open before the refusal. It then sets `activeFilterRef` from the saved cards (card branch) or the saved filter (filter-only branch). If that is not null, it calls `writeMark({dataset, filter})`. App passes `notAppliedToMap` as true while the mark's dataset is the admitted one, and `FilterPanel` then shows `.filter-not-applied` ("Saved with the project, not applied to the map: {predicate}") instead of `.filter-active`.

The line ends in three ways:
- an issued outcome of a request carrying the marked filter for that dataset, through `endMarkIssued`, which is called in baseline's `issueViewportQuery` `.then` and in the candidate arm's `reissue` wrapper (the first look, and `issueQueryRef`);
- `commitFilterChange`, after an Apply, a Clear or a card change;
- `handleAdmitted`, on another open.

So if the chosen file has the saved filter's columns, the first look issues and the line gives way to "Applied:". If the chosen file lacks a column the saved filter names, the first look is refused as `skp.filter_unknown_column` and the line stays until Clear. Beside it, `reopenApply` shows S12 (`relinkedFileNotice`, `RELINKED_FILE`) when the check differs, because `reopened.relinked` is true. The re-link flag changes only which notice is shown.

If the re-link call itself is refused, there is no admission and no mark changes. Neither suite drives a re-link with a saved filter. PR 382's form §3 names the re-link slot as a second route, not used.

## Check 6 — The five bullets

Bullet 1 — TRUE.
- `check_inside` (kernel/src/project/resolver.rs) refuses a link, which on Windows includes a junction via `is_symlink`, and it does so inside `data_at` (kernel/src/project/mod.rs), before `Projects::open_project` opens the data.
- `git diff 26fe5604 ae751e7e -- kernel/src` and `git diff 4c949646 4e422392 -- kernel/src` are both empty, so the piece changes no kernel code. `kernel/src/project` is unchanged base→head.
- Item 69 and ADR-036 §5 (Containment) say so.

Bullet 2 — TRUE.
- `data_at` returns the `check_inside` refusal and has no fallback for a project-relative locator.
- In `Projects::open_project`, the data step uses the `relink` path, which is the user's chosen file. Without a relink it goes through `data_at`, which refuses again.
- No code opens the refused locator's path.

Bullet 3 — TRUE.
- `relinkOffer` (AdmissionPanel.tsx) offers the choice for a reopen's refused state that is not in flight and whose owner is `REOPEN_LOCATOR_REFUSAL_NOTICE`. `reopenRefusalPlace` (openProject.ts) gives that owner only to `skp.project_target_unresolvable` with a `locator`.
- In the kernel, that code with a locator comes from `CheckRefused::Unresolvable` (a missing name, or one whose metadata cannot be read). `NotCanonical` also gives it, but cannot be reached here: `DatasetRef` parsing (kernel/src/dataset_ref.rs) runs `in_canonical_form` on every project-relative `at`.
- At the base, the button rendered only in the `not_found` state.

Bullet 4 — TRUE.
- `Projects::open_project` uses `relink` before `data_at`, and `check_inside` is called only from `data_at`.
- Item 69's paragraph at the head ends (verbatim): "A data file that you choose after a refusal for a missing file (item 73) is opened as you chose it, with no check of the names on its path."

Bullet 5 — TRUE.
- A link is refused as `project_target_through_link`, and a wrong kind as `project_target_wrong_kind` (protocol/skp/src/v0/error.rs). `reopenRefusalPlace` gives both `REOPEN_REFUSAL_NOTICE`, so `relinkOffer` returns null. S-1 (iii) asserts this.
- In the installed app, `takeSlot` reads the DEV slot only under `isInstrumentedBuild()`, and the `e2eRelinkFile` hook registers only there. `pickFile` invokes `binding_pick_file` (src-tauri `commands.rs`), which is the Tauri dialog's `pick_file`. `admitProject` has one caller, `reopenPath`.
- The `open_project` command still takes any `relink` that the page sends. That is the page-call posture, unchanged (check 9c), and it is not the app's own flow.

## Check 7 — The step order

None of R10, E-CHANGED and E-REFUSED depends on the state another leaves.

**R10 (`stepR10`).**
- Starts from: the app with R9's re-linked P2 open.
- First action: `openAndSave` copies the fixture into `FOLDER_P3` (empty since startup), opens it with `openFile` (closing what was open) and saves through the hook.
- Leaves: P3 open, re-linked to `found-again.parquet`. P3's lock is held. P3's `locations.json` in the scratch store names the new file, and `FOLDER_P3/project.spatial` still records the old project-relative place. There is no filter, no clause and no mark, and the inspector tab is as R2 left it.

**E-CHANGED (`stepChanged`).**
- Starts from: anything with the app up. Its first action is `openAndSave` into `FOLDER_C`, which closes P3's handle and starts a new identity.
- Its close wait reads `known` after that open and matches by request text.
- Its notice read is keyed by dataset: `shownReopenNotices` shows only the admitted dataset's notices, so R10's S12 notice cannot satisfy it.
- Leaves: C reopened on the mtime-moved F4, with no filter.

**E-REFUSED (`stepRefused`).**
- Starts from: anything with the app up. It clicks `#inspector-tab-layer` itself, so the tab R2 left does not matter. It works in `FOLDER_R`, opens a fresh copy, applies `CLAUSE_A` and saves.
- Leaves: R reopened with the edited clause cleared, and the map drawn.

**Shared.** The only things shared are the read-only `FIXTURE`, the scratch store root (each step's records sit under its own new identity) and the Console ring, which is read by request text.

**Pairs already run green.**
- R10 → E-CHANGED, at ae751e7e (filed tester report; R10 at 11686 ms, E-CHANGED at 11997 ms).
- E-CHANGED → E-REFUSED, on PR 382's series at e36c127f (E-REFUSED at 11109 ms).
- These are far inside the whole-suite watchdog, `SPATIAL_E2E_DEADLINE_MS`, whose default is 1,200,000 ms.

**One comment, not a finding.** `main()`'s comment, "Each step needs the one before it, so the first failure ends the run", is the base's own text and is unchanged by either side. It holds for R1 to R9, which share `ctx`, but overstates the coupling of these three.

## Check 8 — The push's CI

`gh run list --commit 4e422392…` gives twelve runs, all completed with success:

| Workflow | Run ids |
|---|---|
| Product CI — shell | 47559229172, 47559207870 |
| Ported notices | 47559229116, 47559207654 |
| Governance CI — plan, queue, site | 47559229042, 47559207552 |
| Rust fmt | 47559229031, 47559207750 |
| Product CI — Rust workspace | 47559229027, 47559207766 |
| Exposure scan | 47559207810 |
| DCO sign-off | 47559207594 |

In shell run 47559229172, `src/admission/AdmissionPanel.test.ts` (36 tests) and `src/App.reopenNotApplied.test.tsx` (6 tests) both pass, with 128 test files passed.

## Check 9 — The posture

(a) I read docs/09 whole: the posture, capability grants, the threats, local listening sockets, predicate admission, and telemetry. The merge changes nothing it covers. The piece's ten files add no network access, grant, socket, predicate admission or logging. Whether item 69's check counts under docs/09 is the reading the human left open (ADV-2026-11-30-07 item 4), and the merge adds nothing to it.

(b) The merge changes nothing in how the data plane admits a consumer. ADR-019 is Proposed and binds nothing. Under ADR-020 it is the token plus an exact `Origin`. The merge adds no `protocol/data-plane/`, `kernel/src`, `engine` or `src-tauri` file.

(c) The merge changes nothing in what the page may call. `frontends/shell/src-tauri/capabilities/default.json` (core, opener and dialog defaults) and the src-tauri commands are not in the merge's diff. The one SKP change is `OpenProjectRequest`'s doc comment, with no field, serde attribute or literal changed.

## Findings

None of class Correctness, Evidence, Architecture or Documentation; nothing must be fixed before the merge.

Observations, none of which must be fixed:
1. The worker's scratch folder holds a FAIL output, `mi-05-check.txt.new` (20:21:31). It is superseded by `mi-05-check.txt` (20:21:50, ALL-OK), which came from `mi-05-check3.mjs` plus `mi-05-c.mjs`, not from `mi-05-check.mjs`, whose name it carries. Both predate the commit (20:21:57). My own check (rn-16/rn-17) confirms the resolution independently. If the worker's report cites mi-05-check.txt as mi-05-check.mjs's output, that is not so.
2. Check 7's `main()` comment, as noted there. It is base text and not this merge's.

## Files read

- ref/: ADV-2026-12-05-30.md, ADV-2026-12-05-38.md, ADV-2026-11-30-07-draft.md, human-approval-2026-12-05.md, SIZES.txt.
- D:/wt-data/relink-mainin-1205: mi-01, mi-02, both mi-03 files, mi-04-resolve.mjs, mi-05-check.mjs, mi-05-check3.mjs, mi-05-check.txt, mi-05-check.txt.new, mi-06-msg.txt, mi-07-a.txt, and mi-07-b/c (headers, and compared by cmp).
- At the head, the two forms: the piece's whole, and PR 382's §0 to §3.
- docs/09 whole; ADR-019 and ADR-020 headings and status; ADR-036 §5.
- Code: capabilities/default.json; KNOWN-LIMITATIONS items 69 and 73; parts of App.tsx, FilterPanel.tsx, AdmissionPanel.tsx, openProject.ts, reopenNotices.ts, client.ts, dialog.ts, src-tauri commands.rs `binding_pick_file`, kernel project/mod.rs, resolver.rs, dataset_ref.rs, protocol error.rs, reopen.mjs, the README, and the engine grep files.
- Beyond the brief's list, for step timings only: `state/consults/2026-11-30-relink-after-refusal-e-reopen-at-ae751e7e-tester-report.md` and `state/consults/2026-12-04-shell-filter-panel-says-applied-after-a-refused-reopen-series-at-e36c127f-tester-report.md`.

## Commands run, with exit codes

All are in D:/wt/relink or D:/wt-data/relink-nr-1205. Every node command set TMP, TEMP and NO_COLOR as ordered.

- rev-parse, status --porcelain, ls, cat SIZES — 0.
- stat and sha256sum of the refs, cat — 0.
- merge-tree — 1 (conflicts, expected); diff --name-only 479bade8 HEAD — 0; log; merge-base — 0.
- cat mi-* — 0.
- git diff main→head and piece→head of reopen.mjs > rn-01, rn-02 — 0.
- git diff -U0 for 3 files × 4 pairs > rn-03-*; cmp — 1 where they differ (expected), 0 for KNOWN-LIMITATIONS.
- git show of the header region on 4 revisions — 0. diff of the README rn-03 pairs — 1 (they differ).
- node rn-04-threeway.mjs > rn-05 — 0. Superseded: inadequate logic.
- node rn-06-regions.mjs > rn-07 — 1. TypeError: the merge-tree blob has no base section.
- grep of markers in the 479bade8 blob — 0; git config merge.conflictStyle — 1 (unset).
- node rn-08-regions2.mjs > rn-09 — 0, NOT-OK from a wrong base locator; superseded.
- node rn-10-regions3.mjs > rn-11 — 1 (TypeError).
- show of README context — 0.
- sed → rn-12-regions4.mjs; node > rn-13 — 1 (TypeError).
- sed → rn-14-regions5.mjs; node > rn-15 — 0, NOT-OK from a wrong candidate; superseded.
- sed → rn-16-regions6.mjs; node > rn-17 — 0, RESOLUTION-OK. This is the result used.
- show of the resolved lines — 0.
- diff --name-only base piece > rn-18, and the per-file comparison — 0.
- rev-parse of blobs; KNOWN-LIMITATIONS diffs and items — 0.
- The piece's code diff; kernel, protocol and shell greps and shows (about 15 commands) — 0.
- Read tool: the piece's form (two calls); PR 382's form (one call).
- read_parquet grep — 0; diff --quiet engine — 1 twice (main changed engine).
- Engine file copies to tmp/ (named by file, not rn-; disclosed here); node rn-19-fnof.mjs > rn-20 — 0.
- gh run list > rn-21 — 0.
- gh run view --log 47559229027 and 47559207766 > rn-22-* — 0, 0; grep and awk — 0.
- gh run view 47559229172 > rn-23, run from the data folder — 1 ("not a git repository"). Re-run from the checkout > rn-24 — 0.
- docs/09, capabilities, ADR headings, ADR-036 — 0; diff --quiet of the unchanged paths — 0.
- README hunk listings and word diffs — 0; timing greps — 0.
- stat of mi-*, log, cat mi-05-check3.mjs — 0; cmp of mi-07-b/c — 0.
- node --check reopen.mjs — 0; final status and rev-parse — 0.

REPORT PATH: state/consults/gates/2026-12-05-relink-after-refusal-main-in-narrow-read-at-4e422392-reviewer.md

No call was refused.
