# G-AD's twin on release/v0.2: the architect's full build gate at e76f4d73

*Filed by the custodian. The report of the architect's full build gate of PLAN node strings-g-ad-twin-on-release-v0-2 (node:strings-g-ad-twin-on-release-v0-2@build-gate-architect), reading the branch cut/strings-g-ad-twin-on-release-v0-2 at e76f4d736703e1cd465ae4ad73d01d089776d057 against release/v0.2 at 4c7f9dd553866f8291b9780634bd23f614168ed1 (draft PR 414), under the form `governance/forms/frontends/G-AD-TWIN-ON-RELEASE-V0-2-PREREGISTRATION.md` as committed at 60b9464033c3a1870820be61d80759ab25aadf4d. By the facts script its first call was at 2026-12-14T20:06:34.740Z and its last at 2026-12-14T20:12:47.298Z; model claude-opus-5-5 only; calls: Read 56, Grep 44, SubagentHandback 1. No call named the main checkout. Received before 2026-12-14T20:22:35Z. The report as handed back, 17410 bytes, sha256 cb5c4347aba9ca017c4480191432454e086c5b4d56740a9b9beb0860578d16c2.*

*Gate-log row 1124 (state/gate-log.json).*

---

G-AD TWIN BUILD AT e76f4d736703e1cd465ae4ad73d01d089776d057, ARCHITECT: PASS WITH NOTES; clauses untrue: 0; carried clauses borne out: 13 of 15; D-7 closed; posture: docs/09 changes nothing, ADR-019/020 changes nothing, page calls changes nothing; findings: 0, of which before the merge: 0

cut/strings-g-ad-twin-on-release-v0-2 @ e76f4d736703e1cd465ae4ad73d01d089776d057 (base B = 4c7f9dd553866f8291b9780634bd23f614168ed1, as the brief gives it; I ran no git command).

**Verdict:** PASS WITH NOTES. Map onto AUTONOMY §22: Correctness closed, Evidence closed, Documentation has no must-fix finding. The notes are in items 2, 6 and 9. None of them fails the gate.

All clause texts quoted below are byte-copied from the files at H. All other text is paraphrase.

## 1. Each New at H, clause by clause

**String 1, `OPEN_ELSEWHERE_OWN_NOTICE`:**
- "This project is already open in this window": TRUE. `reopenRefusalPlace` (openProject.ts) gives it only for `skp.project_open_elsewhere` when the field `project` equals `heldProject`. `heldProject` (App.tsx) answers only while `heldProjectRef`'s dataset is the window's admitted dataset.
- "It was left unchanged": TRUE. In `Projects::open_project` (kernel/src/project/mod.rs), `ProjectLock::try_lock` refuses as `OpenFailure::OpenElsewhere` before any `write_machine_file` or `replace`. Everything before the lock only reads.

**String 2, `CHANGED_FILE`:**
- "The project opened with the current data": TRUE. The string is shown only on an `admitted` outcome (`admitProject`, `reopenApply`). The kernel opens the path that `data_at` finds now, through `open_under`.
- "The data differs from what the project recorded when it was saved.{parts}": TRUE. `reopenApply` shows it only for a non-empty check without a re-link. The check comes from `DatasetRef::check` (kernel/src/dataset_ref.rs).

**Strings 4 and 5, the two parts:**
- 4, "File differences: {observed}.": TRUE. `partsOf` fills it from `ReopenCheck.observed`, which `opened_of` builds from size, mtime, footer-length and footer-hash.
- 5, "Differences in how the data was opened: {admission}.": TRUE. `AdmissionChange` is crs or identity. `DatasetRef::check` compares the recorded claims with the reopened admission.
- The joining space: TRUE. Each literal keeps one leading space. T-6's split holds, and M-AD1 and M-AD2 came out as predicted (worker's report).

**String 6, `NOT_FOUND`:**
- "not found at its recorded location on this machine: {file_name}": TRUE. `data_at` gives `Data::NotFound(Some(name))` only in the machine-location arm, when the path in `locations.json` is missing. The name is the path's last segment, passed through `bounded` and then `shownText`.
- "Choose the data file to reconnect it to the project": TRUE. The chain is `RELINK_CHOICE`, then `handleRelink`, then `reopenPath` with `relink` (AdmissionPanel.tsx). The kernel then writes `locations.json` with the chosen path, in `open_project` step 6.

**String 7, `NOT_FOUND_NONE`:**
- "no recorded location for the project’s data": TRUE. `data_at` gives `Data::NotFound(None)` when there is no `locations.json` or no entry for the dataset uri.
- The second sentence is TRUE, as for string 6.

**String 9, S16:**
- "A history file was found in the project folder or on this machine": TRUE. `lineagePlaces` shows it on `not-the-recorded-one`. `read_lineage` (kernel/src/session_history.rs) gives that only after `lineage_file` has read an existing, valid file: the folder's `.spatial/lineage.jsonl`, or `previous-lineage.jsonl` in the machine folder.
- "It does not match the history recorded in the project file": TRUE. The sha256 or the step count differs from `Lineage::Kept`.
- "so it was not read as this project’s history": TRUE. `lineage` is `Some` only from a matching file.

**String 10, S17:**
- Both clauses TRUE.
- `lineagePlaces` shows it exactly when the member is `Lineage::Kept`:
  - with folder_file `recorded` or `recorded-with-lines-after`, previous_file is `None`;
  - otherwise previous_file is `Some`.
  - `NotKept` always gives previous_file `None` and folder_file `absent` or `not-read`.
- `Projects::save` writes only `Lineage::NotKept`. Every later save of the open reads the file and refuses with `SaveFailure::LineageNotKept` before any write.

**String 12, S19:**
- "not restored because it uses a different coordinate space from the current data": TRUE. `view_state` gives `SavedInAnotherSpace` when the saved `Space` differs from `space_of(ds)`. `reopenApply` shows S19 then.
- "fitted to the data instead": TRUE. `reopenApply` returns `view: null`.

**String 15, R-ENG:**
- "The project was not opened in this window": TRUE. It is the refused outcome. `reopenRefusalPlace` gives it for `engine.*` but `engine.cancelled`. `describe` raises no `engine.*` code (kernel/src/skp.rs, `describe`).
- "Any statements about the data came from the project file": TRUE. In `open_project`, `OpenDatasetRequest`'s `crs_assertion` and `identity` come from `file.dataset.admission()`.
- "None were entered in this window": TRUE. `OpenProjectRequest` has only skp, folder, cancel_key, answer and relink. `runAdmitPath` sets `formFamily` to null for a reopen. My reading is that a re-link chooses the file and is not a statement about the data.

**String 18, S-PANIC:**
- "An application error prevented the project from opening in this window": TRUE. In the shell's `open_project` command (commands.rs), a failed `spawn_blocking` join maps to `SkpError::protocol("open_project_panicked", …)`. That gives `skp.open_project_panicked` (protocol error.rs, `SkpError::protocol`), which takes S-PANIC.
- "may still be holding the project open until you close it": TRUE, hedged by "may", and read as the application, as G-AD's D-2 has it. No Cargo.toml sets `panic`, so a panic unwinds. A `SavedProject` entry pushed before the panic keeps its lock for a handle the client never received.

**String 20, O-18:** all three clauses TRUE.
- `readStyleDocument` (style/document.ts) sets `colourByNotRestored` when the match column is not among `columns` and applies the rest.
- `handleSaveProject` (App.tsx) sends `current.style`, and `workspaceOf` (saveProject.ts) turns it into `toStyleDocument(input.style)`.

**String 21, W-STYLE:** all three clauses TRUE.
- The reader answers null, `reopenApply` returns `DEFAULT_STYLE_STATE`, and a save at "now" sends it.

**String 23, `THROUGH_LINK_NOTICE`:** both clauses TRUE.
- The shell shows it on `project_relative: "through-link"` (`createProjectSaver`).
- The kernel gives `ProjectRelativeLocator::ThroughLink` only from `Why::ThroughLink` (`project_relative_of`). `judge` (resolver.rs) reaches that only after the data is under the folder and has a canonical spelling. The reference then carries only `machine-recorded`.

**String 25, `FOLDER_HOLDS_PROJECT_NOTICE`:** "This folder already contains a project." is TRUE, with G-AD's declared D-4 case.
- `Projects::save` refuses a first save when `symlink_metadata` of `project.spatial` succeeds. That becomes `skp.project_folder_holds_project` through `skp_error_of` and `SkpError::project_folder_holds_project`.
- The shown line is the New alone. There is no timed suffix on the branch.

**Placeholders:** each New keeps each of its Old's placeholders once (`{parts}`, `{observed}`, `{admission}`, `{file_name}`, `{column}`).

**The header's New in `reopenNotices.ts` (§2.2):**
- The lines at H equal the form's §2.2 fence.
- The list of the human's texts matches the twelve non-15 strings in the file. "item 4" and the joining space are ADV-2026-12-06-14 item 4 (adv-06-14-draft.md), which the human approved (human-approval-06-32-14-11.md).
- R-ENG is the message for string 15 (string-15-message.md).
- "copied by script from the filed source that the form … G-AD names": TRUE. G-AD's Header names source A and the message for string 15. Each New at H equals those sources (my comparison by eye; the worker's byte check is by script).
- Carried clause "the rest from ADV-2026-11-20-05 item 2": TRUE for its texts. S12, S9-other, S11's choice, S17's refused line, S20, S21, R-CODE, R-CODE for the locator and W-TEXT at H each equal ADV-2026-11-20-05 item 2's row without its mark.
- Its tail ("which ADV-2026-11-21-14 item 2 takes …") and the carried S8 clause ("by the human's approval of ADV-2026-11-21-12"): CANNOT SAY. Those sources were not given. Both are byte-carried from B's header. S8's texts at H equal ADV-2026-11-20-05's S8 rows.

**The `saveProject.ts` bullet:**
- It equals PR 412's four added lines.
- "O-9 and S7 are the human's words, strings 23 and 25 … approved with ADV-2026-12-06-14 item 4 and copied by script …": TRUE (source A entries 23 and 25; item 4).
- "Every other string here is the advisor's wording … the words the worker of step 1 wrote, taken … by ADV-2026-11-21-14 item 2": CANNOT SAY. The source was not given, and the clause is carried from B's bullet.

**The doc above string 23:**
- It is unchanged at H.
- It describes the condition (`project_relative: "through-link"`) in words true of `judge` and `reached_through_link`. I read it as a description, not a quotation of the old line, so G-AD's invalidator 3 does not arise.

## 2. Gap D-7

These are the clauses §2.1 marks "carried" or "KL n", each read at H with its code.

1. String 1, lock before any write: borne out. `Projects::open_project`, `ProjectLock::try_lock` then `write_machine_file`/`replace`; `SkpError::project_open_elsewhere` carries the field `project` (protocol/skp/src/v0/error.rs).
2. String 2, data opened as it is now: borne out. `data_at`, `open_under` in `open_project`.
3. String 6, KL 73, NotFound only in the machine-location arm: borne out. `data_at` returns the project-relative arm through `check_inside` or `TargetRefused`, never `NotFound`. `file_name` goes through `bounded` in `open_project_command`.
4. Strings 6 and 7, KL 62, an open after a re-link writes `locations.json`: borne out. `open_project` step 6, `locations` from `relinked`.
5. String 7, `data_at` with no location: borne out. `machine_document`/`read_locations` give `NotFound(None)`.
6. String 9, `read_lineage`: borne out (session_history.rs, `read_lineage`, `lineage_file`).
7. String 10, KL 71 and `Projects::save`: borne out. `SaveFailure::LineageNotKept`; `Lineage` in file.rs is only `NotKept` or `Kept`; `project_lineage_not_kept_by_this_version` in error.rs.
8. String 15, the hive-key item's comment and `open_project`: borne out. `OpenDatasetRequest` takes the file's admission; `OpenProjectRequest` (protocol/skp/src/v0/commands.rs) has no claim member.
9. String 18, the `skp.` prefix: borne out. `SkpError::protocol` formats `skp.{name}`.
10. String 18, D-2: borne out as hedged.
11. String 23, KL 69 and `judge`: borne out (resolver.rs `judge`, `reached_through_link`; mod.rs `project_relative_of`).
12. String 25, D-4 and the kernel's refusal: borne out (`Projects::save`, `skp_error_of`, `SkpError::project_folder_holds_project`).

The three §2.2 carried clauses are recorded in item 1: one is borne out, and two cannot be said. That gives 13 of 15.

**KNOWN-LIMITATIONS at H:**
- Item 62's re-link and copy writes match `open_project`.
- Item 69 matches `judge` and `check_inside`.
- Item 71's "a line says that a save of it will be refused" stays a true paraphrase of New 10.
- Item 73 matches `data_at` and the R-CODE locator line, which is unchanged.
- The hive-key item says a notice "begins" with R-ENG's first sentence, which is unchanged. It also says a Colour by is not restored, a notice says so and the rest of the style is applied, which stays true of New 20. Its comment's symbols (`host_minted_identity_declaration`, `open_under`) hold.

**D-7 is closed by this read.** Everything on the kernel and protocol side has been read. What D-7 leaves open is not kernel or protocol code: the two record-provenance clauses named in item 1, carried byte-identical from B.

## 3. Declared unchanged (§5)

None changed. round.diff touches only the four files. In them only the header comment, the 15 literal lines, the bullet, the test literal and `stepChanged`'s two literals change.

The following are untouched: every builder, `partsOf`, `reopenRefusalPlace`, `lineagePlaces`, `reopenApply`, `admitProject`, `hiddenTextMembers` (openProject.ts is not in the diff), `createProjectSaver`'s branches, `RELINKED_FILE`, `WORKSPACE_TEXT` and the W-TEXT doc, R-ENG's doc comment, commands, `capabilities/`, kernel, engine, protocol, the ADRs, the walkthrough, KNOWN-LIMITATIONS and the e2e README.

## 4. The places

- Every hunk lies in one of §7's four files, at a place §2 changes.
- §2.5's places are all unchanged: string 3 (`RELINKED_FILE`), string 19 (`WORKSPACE_TEXT` literal and the W-TEXT doc), R-ENG's doc comment, and the doc above string 23. They show as context lines in round.diff and as such at H.

## 5. The e2e README

Out. No sentence is made untrue. The Reopen spec still holds:
- R4: S9's own-window place, read by `noticeText` from the source.
- R9: S11 names the file; New 6 keeps `{file_name}`.
- E-CHANGED: the notice names `mtime` alone; the suite's new spans are New 4 and New 5.

## 6. The release merge

The piece's other lines are byte-identical to PR 412's added lines (pr412-net.diff), so their content should not differ at the merge:
- the 13 literals;
- the test line;
- `stepChanged`'s two lines;
- the `saveProject.ts` bullet.

**Note, not a finding.** Several of main's lines that are not the piece's sit right next to the piece's lines:
- `RELINKED_FILE`'s literal and main's doc comment, between `CHANGED_FILE` and `FILE_PART`;
- `SET_ASIDE_REFUSAL_NOTICE` and its doc, beside R-ENG's literal;
- `REOPEN_LOCATOR_REFUSAL_NOTICE`'s literal and doc;
- the time bullet that follows the "Whose words" bullet in `saveProject.ts`.

A textual merge may therefore group them into a hunk with the piece's lines. Where it does, the piece's own lines resolve to main's identical bytes. This is likely, not tested: I ran no merge.

Beyond the two declared lines (the header and R-ENG's doc), nothing else of the piece is likely to differ.

## 7. Block-on-sight

None seen.
- Items 1, 3, 4, 5, 7 and 10 to 12 (G-AD's), and 2, 6, 8, 9 and 13 to 16 (the twin's), were each checked against round.diff.
- The span check at 60b94640 found every Old in the four files and no open PR into release/v0.2 (span-check-output.md).
- The Header's quote of item 7 matches adv-06-14-draft.md item 7 by eye.

## 8. Posture

- (a) docs/09: changes nothing. Only display literals and comments change. No capability grant, socket, predicate admission, approval or audit path is touched.
- (b) ADR-019 and ADR-020: changes nothing. No data-plane code is in the diff.
- (c) Page calls: changes nothing. `commands.rs` and `capabilities/` are not in the diff.

## 9. Findings

None. The notes, which are not findings:
- N-a: the two record-provenance clauses I cannot say (item 1). They are carried byte-identical from B, and ADV-2026-12-14-11 item 1 records the advisor's own check of them.
- N-b: the merge adjacency in item 6.
- N-c: not seen by this gate, and owed by §9's checks elsewhere: CI on PR 414, and the `reopen.mjs` series run.

## Files read
- Ref folder, whole: SIZES.txt, twin-form.md, round.diff, numstat.txt, worker-report.md, pr412-net.diff, source-a.md, string-15-message.md, adv-06-14-draft.md, ruling-14-11.md, adv-11-20-05.md, span-check-output.md, human-approval-06-32-14-11.md.
- gad-form-at-b02f32e9.md: the Header, §1 to §2.2, §2.5 to §9, and the grep of its headings.
- At H, in D:/wt/twin-gad:
  - shell sources:
    - frontends/shell/src/project/reopenNotices.ts and saveProject.ts, whole;
    - openProject.ts, whole;
    - App.tsx, `handleReopened` and `heldProject`, plus greps for `projectSaver.save`;
    - AdmissionPanel.tsx, by grep;
    - style/document.ts: `readStyleDocument`, by grep with context;
    - src-tauri/src/commands.rs: `open_project`, by grep with context;
  - kernel and protocol:
    - kernel/src/project/mod.rs, the module doc through `differs`;
    - resolver.rs: the module doc, `judge`, `reached_through_link`;
    - file.rs: `Lineage`;
    - session_history.rs: the lineage reader;
    - dataset_ref.rs: `check`, by grep;
    - kernel/src/skp.rs: `describe`, by grep;
    - protocol/skp/src/v0/error.rs and commands.rs: `SkpError::protocol`, the project errors, `OpenProjectRequest`, by grep with context;
  - other files:
    - KNOWN-LIMITATIONS.md: items 62 and 69 to 74, and the hive-key paragraphs and comments;
    - frontends/shell/e2e/README.md: the Reopen spec;
    - frontends/shell/e2e/reopen.mjs: `noticeText` and the step greps;
    - docs/09: its headings;
    - Cargo.toml files: a grep for `panic`, with no hit;
    - a tree grep for Old fragments, with records excluded.

## Paths needed and not given
- The filed ADV-2026-11-21-12 approval and ADV-2026-11-21-14. Without them, the two record-provenance clauses of item 1 cannot be said.
- The CI runs and the series report for PR 414. Without them, whether those checks are green is unsaid here.

## Departures
None from the brief. I ran no git command and took B, H and the one-commit history from the brief. My byte comparison of the News with their sources was by eye; the script check is the worker's and the reviewer's.

REPORT PATH: state/consults/gates/2026-12-14-strings-g-ad-twin-on-release-v0-2-build-architect.md

No call was refused.
