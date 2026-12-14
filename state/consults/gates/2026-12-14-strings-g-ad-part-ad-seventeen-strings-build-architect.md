# G-AD, the Part AD strings: the architect's build gate at 525fa076

*Filed by the custodian. The report of the architect's build gate of G-AD, attempt 2 (its form gate was attempt 1), at the build head 525fa076, draft PR 412 (node:strings-g-ad-part-ad-seventeen-strings@build-gate-architect). By the facts script its first call was at 2026-12-14T15:02:10.162Z and its last at 2026-12-14T15:08:22.901Z, on claude-opus-5-5 alone, its calls Read 38, Grep 54, SubagentHandback 1; none into the main checkout. Received before 2026-12-14T15:09:01Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (11742 bytes, sha256 2e46bd42f5c36d5fea48dc791f958c582e5c86d20973eadabaded465c408d1fc). Nothing is changed.*

*Gate-log row 1118 (state/gate-log.json).*

---

G-AD BUILD AT 525fa076fbcc25e18b0c53b1c45a5ac485150a9a, ARCHITECT: PASS WITH NOTES; clauses untrue: 0; posture: docs/09 changes nothing, ADR-019/020 changes nothing, page calls changes nothing; findings: 1, of which before the merge: 1

Reviewed: cut/strings-g-ad-part-ad-seventeen-strings @ 525fa076fbcc25e18b0c53b1c45a5ac485150a9a (base 3d57414bca60c8604c54478fc82e53f7a8e423c7). In the §22 mapping, Correctness and Evidence are closed. The one Documentation finding (F1) must be fixed before the merge.

**1. Each New, clause by clause, at H.** I checked each against the code that lands, case by case as §2.1 sets them out. I found no untrue clause, so invalidator 1 is not met.
- **1, S9-own.**
  - "already open in this window": true. `reopenRefusalPlace` gives it only when the refusal's `project` equals `heldProject`. App's `heldProject` returns the identity only when `heldProjectRef.dataset` is the open now admitted.
  - "It was left unchanged": true. In `Projects::open_project` every write (folders, copy, locations) comes after `ProjectLock::try_lock`. A refusal of `Held` returns `OpenElsewhere` before any of them.
- **2, S10.**
  - "The project opened with the current data": true. S10 is pushed only from `reopenApply`, on an admitted reopen without a re-link, which opened the path `data_at` gave.
  - "The data differs … when it was saved": true. The notice is shown only when `DatasetRef::check` gives `Differs`. An admission-only difference comes from the data as now admitted, because `linked` records `mapped_column` and the CRS claim, and the reopen passes them back.
- **4, the file's part.** "File differences: {observed}": true. `partsOf` fills it with `components_differing_from`.
- **5, the admission's part.** "Differences in how the data was opened: {admission}": true. It holds `crs` and/or `identity`, compared with the admitted dataset.
- **6, S11.**
  - "not found at its recorded location on this machine: {file_name}": true. `data_at` gives `NotFound(Some(name))` only through the machine store's `locations.json` entry, when no project-relative locator exists.
  - "Choose the data file to reconnect it to the project": true. `RELINK_CHOICE` is offered on `not_found` (`relinkOffer`). The re-link writes `locations.json`, and `data_at` reads that at the next open, since this route has no project-relative locator.
- **7, S11-none.**
  - "no recorded location for the project’s data": true. `NotFound(None)` comes when there is no document or no entry.
  - The re-link clause: true, as for 6.
- **9, S16.**
  - "found in the project folder or on this machine": true. `lineagePlaces` shows it on `not-the-recorded-one` of `folder_file` or `previous_file`, which `read_lineage` gives only for a `Kept` member.
  - "does not match the history recorded in the project file": true, by the hash or count mismatch.
  - "so it was not read as this project’s history": true. Such a file is never returned as `lineage`.
- **10, S17.**
  - "cannot preserve the history recorded in the project file": true. `Projects::save` writes `Lineage::NotKept`.
  - "You cannot save this project in this version": true. S17 shows exactly when the member is `Kept`, because `previous_file` is non-null only then. A later save of a reopened open refuses `f.lineage != NotKept` (`SaveFailure::LineageNotKept`).
- **12, S19.**
  - "not restored because it uses a different coordinate space from the current data": true. `view_state` gives `SavedInAnotherSpace` exactly when `space_of` differs (identifier, provenance, definition hash). `ReopenView` has only these two states.
  - "The view was fitted to the data instead": true. `reopenApply` gives `view: null`, and App sets `reopenViewRef` to null.
- **15, R-ENG.**
  - "The project was not opened in this window": true. It is the refused outcome of `admitProject`.
  - "Any statements about the data came from the project file": true. `open_project` passes `admission.crs_assertion` and `admission.identity` from the file.
  - "None were entered in this window": true. `OpenProjectRequest` has no claim member. R-ENG shows only when `options.setAsideFileId !== true`.
- **S-8.**
  - Sentences 1 and 2: true, as for 15. The protocol keeps `set_aside_file_id` apart from the claims; `rowPositionOptions` strips `identity`.
  - "You chose in this window to open the file by row position": true. `admitProject` gives S-8 only when the place is R-ENG and `setAsideFileId === true`, and the click of the choice is that flag's only product setter.
- **18, S-PANIC.**
  - "An application error prevented the project from opening in this window": true. A `JoinError` from `spawn_blocking` in the `open_project` command maps to `open_project_panicked`.
  - "may still be holding the project open until you close it": true as hedged, read as the application (D-2).
- **20, O-18.** All three clauses true.
  - `readStyleDocument` sets `colourByNotRestored` when the match column is not among the columns `projectionFor` offers.
  - The rest is applied (`rest`).
  - A save sends `toStyleDocument` of the state shown. App.reopen.test.tsx saves the state after a reopen.
- **21, W-STYLE.** All three clauses true.
  - The reader answers null for a document outside the shell's shape.
  - `DEFAULT_STYLE_STATE` is applied.
  - A save now sends it.
- **23, O-9.** Both clauses true.
  - `resolver::judge` gives `ThroughLink` only after the data is canonically inside the folder.
  - The reference is then `machine-recorded` only.
- **25, S7.** True. A first save refuses when `symlink_metadata(project.spatial)` succeeds (D-4 holds the not-a-project case). `timed` and the branch are unchanged.
- **Placeholders:** each held once; none dropped.

**2. The comments and the spans, at H.**
- **reopenNotices.ts header.** Every clause is true.
  - The list matches the fourteen constants, W-TEXT out, with Amendment 1's two spans applied. "S19" is `VIEW_NOT_APPLIED`.
  - ADV-2026-12-06-14 item 4 approves "as I typed it" and keeps the joining space. I read the draft, item 4.
  - R-ENG's source matches the human's string-15 message, and S-8's matches the ADV-2026-12-11-01 draft, item 3.
  - "S12's words are named in its own doc comment": true.
  - The R-CODE locator clause is true.
  - "the rest from ADV-2026-11-20-05 item 2": carried from main's header, not a new claim.
- **R-ENG doc comment:** true. Its routing matches `reopenRefusalPlace` and `admitProject`.
- **S-8 doc comment:** true. Its one product caller is `admitProject`: by grep, the constant is in openProject.ts only, plus the test and the walkthrough.
- **saveProject.ts bullet:** true as Amendment 3 words it. The other strings' clause is carried from main.
- **AH7 step span:** true. AH6's first refusal carries no choice, so R-ENG shows. S-8 is not reached by AH6 (admitted after the click) or by AH8 (no click). "other than a cancel" holds: `engine.cancelled` gives null.
- **AH7 expected span:** true. R-ENG is the human's typed words and S-8 the human approved.
- **AH8 span:** true. No choice is made, so R-ENG shows.
- **Fourth span** (Part AH lead, second sentence):
  - The New is true: R-ENG appears in AH7 and AH8, and S-8 in AH7.
  - The sentence before it is unchanged: it is a context line in round.diff, the same text in the removed and the added line.
  - It still reads true beside the new sentence. Its subject is the Part's own sentences, which are drafts. The strings they quote are carved out by the next sentence's "except".
- The result log's AH7 label stays as ADV-2026-12-14-05 item 1 rules. It is not a finding of this gate.

**3. Strings 3 and 19 out.** At H, these are the same as at B (context lines only in round.diff, none removed or added):
- `RELINKED_FILE`'s line and its S12 doc comment;
- the `WORKSPACE_TEXT` literal;
- W-TEXT's doc comment above `workspaceTextNotice`.

**4. The places that stay.**
- The doc comment above `THROUGH_LINK_NOTICE` reads as a description of when the line shows: lower case, no quotation marks, the wire tag `project_relative: "through-link"`, joined by a semicolon. It is true of `judge`, and invalidator 3 is not met.
- No other place in §2.5 is changed or made untrue:
  - The C-A8 comment is unchanged; it is the known hit.
  - The condition doc comments are unchanged and true. S-PANIC's "promises no free lock" still holds.
- Greps for every Old's fragment found none:
  - in the tree outside state/, governance/, spikes/ and docs/ (a control grep for a New was found);
  - in any KNOWN-LIMITATIONS*.md.

**5. The e2e README.** It is out of the piece. No sentence is made untrue: R4, R9 and E-CHANGED in the reopen.mjs entry still hold, and "The words of R-ENG (the step compares the line with a copy of it)" under What it proves not still holds. Invalidator 4 is not met.

**6. Declared unchanged (§5) and §8 item 3:** none changed. round.diff changes literals, comments, one test literal, two suite literals and four walkthrough spans only.

**7. Block-on-sight (§8):** none seen. The visible News match §0.1 (U+2019 in 7 and 9), the joining spaces are single, the result log is untouched, and the ancestry meets item 1. The bytes are the reviewer's.

**8. Posture.**
- (a) docs/09 (Security and Privacy): changes nothing. No new slot, path or data is shown.
- (b) ADR-019/ADR-020 data-plane admission: changes nothing.
- (c) Page calls (the app's commands and the files under `capabilities/`): changes nothing.

**9. Findings.**
- **F1.**
  - Place: worker-report.md, first line, "+45/-26".
  - What is wrong: numstat.txt and the report's own NUMSTAT line sum to 39 added and 32 removed. The total of 71 is right, and the ceiling is unaffected.
  - Class: Documentation.
  - Before the merge: yes. The PR body and any closing amendment carry numstat's 39/32, not the summary line.
  - Words only: yes.

Not findings, but owed by §9 Checks before the merge request: the two-suite e2e series (§4.5) and CI's shell run at the head. The worker ran neither and claims neither.

**Files read.**
- The form, whole, Amendments 1 to 4 included.
- From the reference folder: round.diff, numstat.txt and worker-report.md, each whole.
- frontends/shell/src/project/reopenNotices.ts, whole.
- frontends/shell/src/project/saveProject.ts, whole.
- frontends/shell/src/project/openProject.ts, `admitProject` to `reopenApply`.
- frontends/shell/src/style/document.ts, `readStyleDocument`.
- frontends/shell/src/App.tsx, `heldProjectRef`, `heldProject` and the reopen apply; App.reopen.test.tsx by grep.
- frontends/shell/src/skp/types.ts, `ReopenView`.
- AdmissionPanel.tsx and client.ts by grep.
- frontends/shell/src-tauri/src/commands.rs, the `open_project` panic mapping.
- In kernel/src/project/mod.rs: `save` (through its lock), `open_project`, `data_at`, `view_state` and `space_of`.
- kernel/src/project/resolver.rs, `judge`.
- kernel/src/session_history.rs, `read_lineage`.
- kernel/src/dataset_ref.rs: `check`, `linked` and `mapped_column`.
- protocol/skp/src/v0/commands.rs, `OpenProjectRequest`.
- frontends/shell/e2e/README.md, entry lines 878 to 887 and grep hits at 973 and 977.
- frontends/shell/e2e/reopen.mjs by grep.
- The ADV-2026-12-06-14 draft, items 1 to 4.
- The string-15 message and the ADV-2026-12-11-01 draft, by grep.
- The docs/09 title.

**Paths needed and not given:** none.

**Departures:**
- I ran Grep across the whole of D:/wt/gad, with globs that left out state/, governance/, spikes/ and docs/, and with `**/KNOWN-LIMITATIONS*.md`. These were content searches for Old fragments, not listings. I disclose them in case the brief's "no listing" is read to cover them.
- No Glob was run.

REPORT PATH: state/consults/gates/2026-12-14-strings-g-ad-part-ad-seventeen-strings-build-architect.md

No call was refused.
