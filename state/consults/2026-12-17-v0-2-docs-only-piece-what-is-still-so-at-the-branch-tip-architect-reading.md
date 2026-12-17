V0.2 DOCS-ONLY READING AT fb6e881f: audit findings 23 (still so 21, no longer so 2, cannot say 0); part 4 sentences 24 (still so 22, no longer so 0, cannot say 2); item 2 faults read 4 (held 4, not held 0, cannot say 0), cited 2; item 68 cannot say (r10 item 3 carries no sentence of item 68); Set B count cannot say; item 85 sentences 22 (untrue of the branch 3)

Reviewed: `release/v0.2 @ fb6e881fc569f60b1c003ea44154e457545531e6`, the detached worktree D:/wt/read-docs-v02-1217. I took the commit from the brief. I could not check it: I have no shell, and the worktree's git metadata lives outside the folders I may open. This is a reading. Nothing was built or run, and it proposes no words.

How to read the answers. "Still so" means the ref's finding or classification still holds at the tip. Doc lines are "line n of <file> at fb6e881f". Code is cited by path and symbol.

## Q1. The audit (r01) and part 4 (r04, r05)

### Q1a. r01's findings on KNOWN-LIMITATIONS, README.md and QUICKSTART.md (23)

The 23 are Part 1's KNOWN-LIMITATIONS column (rows 1 to 6), Part 2 (items 1 to 7) and Part 3 (items 1 to 10).

| Finding (r01) | Doc and line at tip | Answer | Symbol |
|---|---|---|---|
| P1 row 1: #381 not said, no item 85 | KNOWN-LIMITATIONS lines 234-240 (item 85) | no longer so | item 85 is present. Every product read goes through `read_parquet_file_only` in engine/src/dataset.rs (`hive_partitioning = 0`); callers include `probe_schema`, `covering_sample`, `admit_identity`, `Dataset::build_sql` (engine/src/stream.rs) and engine/src/index.rs and layout.rs |
| P1 row 2: #358, item 68 says it | KNOWN-LIMITATIONS lines 540-541 | still so | the untiled sink's `onTerminal` in `issueUntiledQuery`, frontends/shell/src/residency/candidateArmSession.ts: `wasCurrent` compares the handle alone. `untiledLookGeneration` is absent from the branch |
| P1 row 3: #390, items 12 and 30 do not say it | KNOWN-LIMITATIONS lines 148-153 and 387-403 | still so | `audit_show_lines` in kernel/src/bin/publish-bundle.rs reads the log with `std::fs::read_to_string` |
| P1 row 4: #382 not said for a reopen | KNOWN-LIMITATIONS lines 80, 230 and 239 | still so for the audit's route (a data file replaced by one lacking the column). Line 239 now says "Applied:" for one other route only: a project saved before the fix that names a folder-only column | `FilterPanel` (frontends/shell/src/filter/FilterPanel.tsx) has only the line `Applied: {appliedFilter.predicate}`. `handleReopened` (frontends/shell/src/App.tsx) dispatches `filter.apply` before any request |
| P1 row 5: #362 not said | none in KNOWN-LIMITATIONS | still so | `sendCondition` and `onKeyDown` in frontends/shell/src/command/CommandBar.tsx act on the render-time `draft` and `filterPending`, with no ref guard |
| P1 row 6: #359, item 67 says it | KNOWN-LIMITATIONS lines 536-537 | still so | `MAX_CONSOLE_ENTRIES = 256`, frontends/shell/src/console/recorder.ts |
| P2 item 1: folder-key fault missing; items 9, 20 and 53 read as file-only | KNOWN-LIMITATIONS lines 234-240; 120, 291, 484 | no longer so (read again below) | `read_parquet_file_only`; `check_names_align`, engine/src/dataset.rs |
| P2 item 2: item 4's On-main paragraph, "applies the filter and its cards as saved" | KNOWN-LIMITATIONS line 80 | still so | `handleReopened`; `FilterPanel` |
| P2 item 3: the unnumbered paragraph says nothing on screen reports a failed first request | KNOWN-LIMITATIONS line 230, with no On-main note under it | still so. The strings the audit quoted are now the W1 and W2 words | `residencyStatusText`, case `candidate-first-look-failed` → `FIRST_LOOK_FAILED_TEXT` / `FIRST_LOOK_FAILED_NO_FRAME_TEXT`; `SETTLED_PARTIAL_FAILURE_TEXT`, frontends/shell/src/residency/residencyStatus.ts |
| P2 item 4: the file is not cut for a release | KNOWN-LIMITATIONS lines 1, 3-4 and 242-245 | still so | title "v0.1.0"; the "not in any release yet" heading |
| P2 item 5: items 12 and 30 do not say one bad byte refuses the log | KNOWN-LIMITATIONS lines 148-153 and 399 | still so | `audit_show_lines` (`read_to_string`) |
| P2 item 6: item 9, "Polygons only" | KNOWN-LIMITATIONS lines 120-122 (corrected only in item 31, line 406) | still so | `GeometryEncoding` (five variants), engine/src/geoarrow.rs |
| P2 item 7: caution; items 67 and 68 are true of the branch, and main rewrites both | KNOWN-LIMITATIONS lines 536 and 540 | still so | main's items 67 and 68 (r18) differ; the branch lacks `untiledLookGeneration` and keeps `MAX_CONSOLE_ENTRIES = 256` |
| P3 item 1: publishing with a filter is refused | QUICKSTART lines 108-112 | still so | `PublishScope::to_query` (`filter: None`) and `FILTER_SCOPE_SENTENCE`, frontends/shell/src-tauri/src/publish.rs |
| P3 item 2: style held in memory, reopen starts from the default | QUICKSTART lines 91-92 | still so | kernel/src/project/file.rs `pub style: StyleDocument` and the workspace `"style"` member; `reopenApply`, frontends/shell/src/project/openProject.ts |
| P3 item 3: no colour by attribute | QUICKSTART lines 86-88; README lines 21-22 and 40 | still so | the Colour by chooser and `LINE_EXPORT_HELD`, frontends/shell/src/style/StylePanel.tsx |
| P3 item 4: EPSG:4326 refused | QUICKSTART lines 29-32; README lines 37-40 | still so | `format_semantics` R-C4 (`AxisProvenance::FormatOverride`), engine/src/geoparquet.rs |
| P3 item 5: no CRS → `engine.crs_undeclared` | QUICKSTART lines 32-35 | still so for pinned versions. An explicit null and unpinned versions are still refused | `format_semantics` R-C2 (`FORMAT_DEFAULT_CRS`), R-C3, R-C1 |
| P3 item 6: polygons only | QUICKSTART lines 36-37; README line 40 | still so | `GeometryEncoding` |
| P3 item 7: no usable `id` → refused | QUICKSTART lines 40-42 | still so | the `admit_identity` session-tier arm, `DatasetIdentity::new_session_ordinal`, engine/src/dataset.rs |
| P3 item 8: "Choose **Publish…**" | QUICKSTART line 96 | still so | the button text "Export interactive map…", frontends/shell/src/publish/PublishPanel.tsx |
| P3 item 9: entry 13b | QUICKSTART lines 69-71 | still so | no entry 13b in KNOWN-LIMITATIONS (the only "13b" matches are inside hashes) |
| P3 item 10: the pages describe v0.1.0 | README lines 14-15, 33-34 and 74; QUICKSTART lines 1 and 10 | still so | the version is `0.1.0` in tauri.conf.json, package.json and src-tauri/Cargo.toml |

### Q1b. Part 4's sentences (24)

| Sentence (place in ref) | Doc and line at tip | Answer | Symbol |
|---|---|---|---|
| r04 T1 row 1: "What works today … v0.1.0" | README lines 14-15 | still so (true today) | version fields 0.1.0 |
| r04 T1 row 2: "`main` is ahead …" | README lines 33-34 | still so | the same |
| r04 T1 row 3: Download 0.1.0 | README line 74 | still so on the tree; release asset not read | the same |
| r04 T2 row 1: style "the same for every feature" | README lines 21-22 | still so | StylePanel Colour by |
| r04 T2 row 2: refuses latitude-first, EPSG:4326 | README lines 37-40 | still so | `format_semantics` R-C4 |
| r04 T2 row 3: polygons only, literal only, Windows only | README lines 40-41 | still so (Windows only remains true) | `GeometryEncoding`; Colour by |
| r04 T2 row 4: last release v0.1.0 / main ahead | README lines 14-15 and 33-34 | still so | version fields |
| r04 T2 row 5: Download 0.1.0 | README line 74 | still so | version fields |
| r04 T2 row 6: "a declared CRS … and an identity column" | README lines 90-91 | still so | R-C2; `new_session_ordinal` |
| r05 Row 1 a: title / "Windows only in this release" | QUICKSTART lines 1 and 3 | still so | version fields |
| r05 Row 1 b: install sentence | QUICKSTART line 10 | still so | the same |
| r05 Row 1 c: EPSG:4326 refused | QUICKSTART lines 29-32 | still so | R-C4 |
| r05 Row 1 d: no CRS refused | QUICKSTART lines 32-33 | still so | R-C2 |
| r05 Row 1 e: WKB polygon only | QUICKSTART lines 36-37 | still so | `GeometryEncoding` |
| r05 Row 1 f: `engine.identity_unusable` if none usable | QUICKSTART lines 40-42 | still so (partly untrue) | `admit_identity` |
| r05 Row 1 g: no colour by attribute | QUICKSTART lines 86-88 | still so | StylePanel |
| r05 Row 1 h: style in memory only | QUICKSTART lines 91-92 | still so | project/file.rs `style` |
| r05 Row 1 i: "Choose **Publish…**" | QUICKSTART line 96 | still so | PublishPanel button text |
| r05 Row 1 j: filtered publish refused | QUICKSTART lines 108-112 | still so | `to_query` `filter: None` |
| r05 Row 1 k: entry 13b | QUICKSTART line 71 | still so | no 13b |
| r05 Row 2: Download 0.1.0 | README line 74 | still so | version fields |
| r05 Row 2: SHA-256 "the release page states" | README lines 74-75 | cannot say (the release page is outside the tree) | none |
| r05 Row 2: per user, `%LOCALAPPDATA%\Spatial IDE`, no admin | README lines 75-76 | cannot say. Only per-user is supported by the code: `"installMode": "currentUser"` in tauri.conf.json | tauri.conf.json nsis section |
| r05 Row 2: not code-signed | README line 80 | still so, as a statement about v0.1.0's file | none (a record fact) |

Not counted, because they are not sentences of the branch's three documents:
- r04 Table 3 (site) and Table 4 (the repository description);
- r05 Row 3 (site.mjs);
- r05 Row 4 (the audit's code cites set against main). Its branch-side symbols are read under Q1a instead.

### The folder-key finding, read again at the tip

It is no longer so, in both of its halves.
- **The fault.** Every product read of the user's file is spelled by `read_parquet_file_only` in engine/src/dataset.rs, as `read_parquet(<arg>, hive_partitioning = 0)`. Its callers are `probe_schema`, `covering_sample` and `admit_identity`'s scan in dataset.rs, `Dataset::build_sql` in engine/src/stream.rs, engine/src/index.rs, and engine/src/layout.rs (two sites). `check_names_align` refuses a footer/schema column-count mismatch. The scan test file engine/tests/read_parquet_file_only_scan.rs is present. The fix's tests are present by name: b1_projection_hostile_names.rs (3), covering_case_collision.rs (4) and lod_tier_builder.rs (1). The one other spelling, `read_parquet(?, filename=true)` in dataset.rs, is inside `mod tests` (it starts at `#[cfg(test)]`).
- **The file.** Item 85 is present at KNOWN-LIMITATIONS lines 234-240.
  - Its heading and first paragraph describe the v0.1.0 fault.
  - Its second paragraph is labelled "On `main` (not the v0.1.0 artifact above)". It describes the fixed behaviour, which is the branch's.
  - Its comment says that on `release/v0.2` the item stands by the piece of `v0-2-open-path-hive-key-and-footer-column-fix`.
  - With the fix in, items 9, 20 and 53 reading as "only the file's own columns" are now true of the branch.

## Q2. The faults in r06 item 2, third bullet

| Fault | Answer | Symbol |
|---|---|---|
| "Applied:" shown after a reopen whose saved filter is refused | held | `FilterPanel` shows only the `Applied:` line. `handleReopened` (App.tsx) dispatches `filter.apply` from `reopened.workspace.filter` before any request. No `notAppliedMark` exists in frontends/shell |
| Enter pressed again right after a `/filter` condition was applied | held. The guard is missing; what the user then sees is not run | `sendCondition` / `onKeyDown`, CommandBar.tsx: `draft` comes from `resolveDraft(pos.draft, …)` at render, `filterPending` is a prop, and there is no ref guard |
| One non-UTF-8 byte refuses `--audit-show` | held | `audit_show_lines`, kernel/src/bin/publish-bundle.rs, `std::fs::read_to_string` → `Err` |
| A published bundle's page is `viewer/index.html` | held | `VIEWER_DIR` / `MANIFEST_PATH` / `STYLE_PATH` / `BUILD_INFO_PATH` / `DATA_DIR`, kernel/src/bundle/mod.rs. renderer/bundle-viewer/build.mjs copies `index.html` into `dist/`. `BUNDLE_BASE = new URL('../', …)` in renderer/bundle-viewer/src/main.ts. In scripts/serve-bundle.mjs, `/` gets `index.html` appended and answers `writeHead(404).end('not found')`. Nothing in kernel/src writes a root `index.html` |
| The render budget counted on rows the map already holds | cited, not read again | r16 by its own words read "detached @ 2fb111e6…" in D:/wt/read-c3-1216 and names no branch; r03 records that reading as "at main 2fb111e6". It did not read release/v0.2, so I read no further |
| The new area that waits for a second pan after a paused view | cited, not read again | none of r02 to r05 cites a reading at the branch. r03 Part 3 E cites the PLAN summary's "release/v0.2 holds the same order" from an architect full-form draft, does not say that draft read the branch, and lists the form gate's answer on it as not read. I read no further |
| Narrator status-bar notice | not read (it waits for its node's own reading) | none |

## Q3. Item 68

r10 item 3, lines 16-18. Verbatim, copied from the read tool's output, not by script; no hash, because this agent has no shell:
```text
3. **Main is no longer frozen for the tag.** Where my messages of 2026-11-22 and 2026-11-23 say that a piece merges after the tag, they now say that it does not go into `release/v0.2`.
   - The held pieces merge into main oldest first, each after the advisor's merge check and each checked for intervening changes, never a piece before its bases.
   - PR 358 merges in its turn. My decision on it at the sitting is then only whether it also goes into v0.2. Until I say so, it does not, and limitation 68 gets the approved sentences in v0.2.
```
Item 68 on the branch, KNOWN-LIMITATIONS lines 540-541 at fb6e881f. Verbatim, same method:
```text
68. **A filter change made while the previous data load is finishing can leave the new view unfilled until you pan or zoom, and the status line can still say that all features in view are shown.**
    An Apply or a Clear starts a new first data load, and so does any other change of the filter that is applied; applying Colour by can start one too (item 56). If the previous first data load is still running then, the app goes on treating it as the current one for a short moment, until the new load's stream has been set up. When the previous load completes inside that moment, the map can ask for tiles of the view it shows at that instant, under the filter the new load carries, as it does when a first data load of a view completes (item 64). If it does, then when the new load itself completes the map asks for no tiles of the view it shows; it asks for them at your next pan or zoom. Until then the map can show only part of what that view holds, and the status line can say that it is showing all the features in view. This has been reached only in a test that puts the two events in that order by hand; it has not been seen in the running app.
```
**Answer: cannot say.** r10 item 3 refers to "the approved sentences" but holds none of them, and r11 approves the draft without carrying any either. Neither equal nor differs can be established from the ref folder.

There are two candidates, which the advisor must choose between:
- **The branch's item 68.** Its comment names it as the advisor's wording, ADV-2026-11-19-22, corrected in ADV-2026-11-19-25. It is true of the branch's code: `wasCurrent` compares the handle only, and `untiledLookGeneration` is absent.
- **Main's item 68 (r18 line 542).** It is headed "No longer a limitation", approved in ADV-2026-11-22-27 item 6, and its comment names `untiledLookGeneration` and the generation check in `wasCurrent`. Neither is on the branch, so main's words would be untrue of it.

## Q4. Set B's line and item 85

**Set B count: cannot say.**
- The code marks Set A and Set B strings alike with `[P6 placeholder]` and records no set membership.
- The split's table (rows 162-187) that says which strings are in Set B is not in the ref folder.
- For reference only, and not a Set B count: by the search tool's count mode, matching lines (comments included) number:
  - 136 in 25 non-test product files under frontends/shell/src and src-tauri;
  - 62 in non-test files under engine/src, kernel/src and protocol (engine/src 48, kernel/src 15, protocol/data-plane/src 1 = 64, minus none; tests excluded).
- Treat both figures as unvalidated if they are used at all.

**What of PR 382 the branch does not carry.**
- **Main side** (by symbol, from r18 item 85's comment; main's code was not opened):
  - `notAppliedMark` in frontends/shell/src/App.tsx, set by `handleReopened` and ended by an issued map request carrying the saved filter, by a committed filter change or by another open;
  - `FilterPanel`'s not-applied line, "Saved with the project, not applied to the map:";
  - T-R1 and T-R2 in frontends/shell/src/App.reopenNotApplied.test.tsx;
  - step E-REFUSED of frontends/shell/e2e/reopen.mjs;
  - item 85's changed sentences (ADV-2026-12-04-11).
- **Branch side:**
  - `FilterPanel` renders only `Applied:`;
  - no `notApplied` text anywhere in frontends/shell (Grep);
  - App.reopenNotApplied.test.tsx is absent (Glob);
  - reopen.mjs runs R1 to R9 and E-CHANGED, with no E-REFUSED (the selection.mjs E-REFUSED is a different step);
  - item 85's On-main paragraph (line 239) carries the pre-382 sentences.

**Item 85's paragraph on main** (r18 line 240). Verbatim, copied from the read tool's output, not by script, no hash:
```text
    **On `main` (not the v0.1.0 artifact above).** Since the fix (PLAN node `open-path-hive-key-and-footer-column-alignment`), a folder named `<name>=<value>` on the path of the file you open adds no column and replaces no value: the file's columns read what the file holds. The engine's tests show this for a folder named `zone=folder` and for one named `ZONE=folder` as the folder the file is in, and for `zone=folder` as the folder that one is in; for a folder further up, and for other differences in the case of the letters, it has not been tried and rests on the code. The two files the paragraph above names as refused open: the one in `id=7` with its own `id` values as the features' identities, and the one in `geometry=a` with its own geometry. A `covering.bbox` whose column is named by such a folder is kept. A filter that names such a column is, by the code, applied to the file's values; this has not been tried. What you lose: a folder whose name is none of the file's columns no longer adds one, so a file in a folder named `year=2024` that holds no `year` column opens with its own columns alone. An identity declared at the open on such a name is refused, as `engine.identity_unusable`, saying *"the file has no such column"*. A project saved on `main` before the fix whose workspace names a column that came only from such a folder reopens as follows. If a saved filter, or an enabled filter card, names that column, the project opens with no notice about the column, and the filter panel shows the saved filter as *"Saved with the project, not applied to the map:"* and not as *"Applied:"*. The first request for data is refused, as `skp.filter_unknown_column`, and the map's refusal strip says *"refused: `<column>` is not a column this dataset carries"*. The map draws nothing and the strip shows once: a pan or a zoom asks for no data, so after Dismiss the map stays empty, and the panel keeps that line until the filter is cleared or changed. To get out, clear the filter or apply one that does not name the column in the filter panel, or change the cards so that no enabled card names it; the map then fills. Doing so does not remove the strip; Dismiss does. A saved card that names the column and is not enabled is refused at the card when you enable it. A saved Colour by on the column is not restored; a notice says so, and the rest of the saved style is applied. A saved identity declared on the column keeps the project from opening: the open is refused, as `engine.identity_unusable`, with a notice that begins *"The project was not opened in this window."* Such a project could be saved only from a file of one row or of none. By the code, a project saved on `main` before the fix from a file whose own column is named by such a folder reopens with that column reading the file's own values, not the folder's value the app read when the project was saved, and the reopen does not say so; what a saved filter or a saved Colour by on that column then shows has not been traced. A bundle exported on `main` before the fix is not changed by it: where it carries the folder's value in such a column, it still does, and has to be exported again to carry the file's. These facts come from the engine's tests, from a probe of the engine's read and from the code; the app was not run on such a file. The reopen of a project saved before the fix was traced by reading the code, not run; the shell's tests run the reopen of a project file edited to name a column its data lacks, as far as the refusal, the panel's line and the way out by Clear.
```

| # | Sentence (start) | Of the branch | Symbol |
|---|---|---|---|
| 1 | "On `main` (not the v0.1.0 artifact above)." | cannot say: it is a label, not a claim about the code. The branch's item 85 has the same label (r15 item 5's lead) | none |
| 2 | "Since the fix … adds no column …" | true | `read_parquet_file_only`; `check_names_align` |
| 3 | "The engine's tests show this … `zone=folder` … `ZONE=folder` …" | true by test names (bodies not read) | `a_column_named_like_a_folders_key_reads_the_files_own_values`, `…_in_another_case_…`, `a_key_folder_above_the_files_parent_replaces_no_value` (engine/tests/b1_projection_hostile_names.rs) |
| 4 | "The two files … `id=7` … `geometry=a` …" | true by test names | `an_id_column_named_like_a_folders_key_is_verified_over_the_files_own_ids`, `a_geometry_column_named_like_a_folders_key_reads_the_files_own_wkb` |
| 5 | "A `covering.bbox` … is kept." | true by test name | `a_bbox_column_named_like_a_folders_key_keeps_the_covering_and_reads_the_files_own_rows` |
| 6 | "A filter that names such a column … file's values" | true | `Dataset::build_sql` via `read_parquet_file_only("?")` |
| 7 | "What you lose: … `year=2024` …" | true | `hive_partitioning = 0` |
| 8 | "An identity declared … *"the file has no such column"*." | true | `admit_identity`'s `IdSource::Mapped` arm, engine/src/dataset.rs |
| 9 | "A project saved on `main` before the fix … reopens as follows." | true as a frame | `handleReopened` / `reopenApply` |
| 10 | "If a saved filter … *"Saved with the project, not applied to the map:"* and not as *"Applied:"*." | **untrue** | `FilterPanel` (only `Applied:`); no `notAppliedMark` |
| 11 | "The first request for data is refused, as `skp.filter_unknown_column` …" | true | `FilterError::UnknownColumn` Display, engine/src/predicate.rs; `"filter_unknown_column"` in kernel/src/skp.rs |
| 12 | "The map draws nothing … and the panel keeps that line until …" | **untrue**: "that line" is the not-applied line, which the branch lacks. The first clauses were not re-read | `FilterPanel` |
| 13 | "To get out, clear the filter …" | cannot say (not re-read; the branch's item 85 carries the same sentence) | none |
| 14 | "Doing so does not remove the strip; Dismiss does." | cannot say (same) | none |
| 15 | "A saved card … refused at the card when you enable it." | cannot say (same) | none |
| 16 | "A saved Colour by on the column is not restored; a notice says so …" | true | `colourByNotRestoredNotice`, frontends/shell/src/project/reopenNotices.ts; `reopenApply` |
| 17 | "A saved identity declared on the column keeps the project from opening …" | true | `ENGINE_REFUSAL_NOTICE` (begins with the quoted words), reopenNotices.ts; `admit_identity` |
| 18 | "Such a project could be saved only from a file of one row or of none." | true by reading | `admit_identity`'s uniqueness scan (a folder-constant column has one distinct value) |
| 19 | "By the code, a project saved … reopens with that column reading the file's own values …" | cannot say (`DatasetRef::check` not re-read) | none |
| 20 | "A bundle exported on `main` before the fix is not changed by it …" | true | a bundle is static files (kernel/src/bundle/mod.rs layout constants); nothing on the branch rewrites one |
| 21 | "These facts come from the engine's tests, from a probe … and from the code; the app was not run …" | cannot say (a record fact, not code) | none |
| 22 | "The reopen … was traced by reading the code, not run; the shell's tests run the reopen of a project file edited to name a column its data lacks …" | **untrue** | App.reopenNotApplied.test.tsx is absent; reopen.mjs has no E-REFUSED; the branch's own item 85 comment says "no test pins its refused first look" |

Tally: true 13, untrue 3 (sentences 10, 12, 22), cannot say 6.

## Files read

- D:/wt-data/docs-v02-1217/ref/SIZES.txt
- r01 to r17 in D:/wt-data/docs-v02-1217/ref/, each whole
- D:/wt-data/docs-v02-1217/ref/r18-KNOWN-LIMITATIONS-on-main.md: lines 225-249 and 542-543, and Grep for items 67, 68, 84, 85 and 86
- D:/wt/read-docs-v02-1217/README.md (whole)
- D:/wt/read-docs-v02-1217/QUICKSTART.md (whole)
- D:/wt/read-docs-v02-1217/KNOWN-LIMITATIONS.md: lines 1-249, 386-407 and 532-543; Grep for item headings, "Enter", "audit-show", "13b" and "Set B"
- D:/wt/read-docs-v02-1217/engine/src/dataset.rs: lines 1480-1519, 1940-1964 and 1980-2039; Grep
- D:/wt/read-docs-v02-1217/engine/src/stream.rs: lines 1430-1454; Grep
- D:/wt/read-docs-v02-1217/engine/src/geoparquet.rs: lines 490-579; Grep
- Grep only:
  - D:/wt/read-docs-v02-1217/engine/src/geoarrow.rs
  - D:/wt/read-docs-v02-1217/engine/src/predicate.rs
  - D:/wt/read-docs-v02-1217/engine/src/attributes.rs
  - D:/wt/read-docs-v02-1217/engine/src/index.rs
  - D:/wt/read-docs-v02-1217/engine/src/layout.rs
  - D:/wt/read-docs-v02-1217/engine/src/pool.rs
  - D:/wt/read-docs-v02-1217/engine/src/trace.rs
  - D:/wt/read-docs-v02-1217/engine/tests/ (test names; read_parquet_file_only_scan.rs by Glob)
- D:/wt/read-docs-v02-1217/frontends/shell/src/filter/FilterPanel.tsx: lines 90-139
- D:/wt/read-docs-v02-1217/frontends/shell/src/App.tsx: lines 1210-1239; Grep
- D:/wt/read-docs-v02-1217/frontends/shell/src/command/CommandBar.tsx: lines 83-209
- D:/wt/read-docs-v02-1217/frontends/shell/src/residency/residencyStatus.ts: lines 440-508; Grep
- Grep only:
  - D:/wt/read-docs-v02-1217/frontends/shell/src/residency/candidateArmSession.ts
  - D:/wt/read-docs-v02-1217/frontends/shell/src/project/reopenNotices.ts
  - D:/wt/read-docs-v02-1217/frontends/shell/src/project/openProject.ts
  - D:/wt/read-docs-v02-1217/frontends/shell/src/console/recorder.ts
  - D:/wt/read-docs-v02-1217/frontends/shell/src/streaming/tileViewportStreamManager.ts
  - D:/wt/read-docs-v02-1217/frontends/shell/src/publish/PublishPanel.tsx
  - D:/wt/read-docs-v02-1217/frontends/shell/src/style/StylePanel.tsx
  - D:/wt/read-docs-v02-1217/frontends/shell/src-tauri/src/publish.rs
  - D:/wt/read-docs-v02-1217/frontends/shell/src-tauri/tauri.conf.json
  - D:/wt/read-docs-v02-1217/frontends/shell/package.json
  - D:/wt/read-docs-v02-1217/frontends/shell/src-tauri/Cargo.toml
  - D:/wt/read-docs-v02-1217/frontends/shell/e2e/reopen.mjs
  - D:/wt/read-docs-v02-1217/frontends/shell/e2e/README.md
  - D:/wt/read-docs-v02-1217/frontends/shell/e2e/selection.mjs (Grep result lines only)
- D:/wt/read-docs-v02-1217/kernel/src/bin/publish-bundle.rs: lines 186-210; Grep
- Grep only:
  - D:/wt/read-docs-v02-1217/kernel/src/permission/audit/reader.rs
  - D:/wt/read-docs-v02-1217/kernel/src/skp.rs
  - D:/wt/read-docs-v02-1217/kernel/src/project/file.rs
  - D:/wt/read-docs-v02-1217/kernel/src/bundle/mod.rs
  - D:/wt/read-docs-v02-1217/kernel/src/ (for `read_parquet` and `index.html`)
  - D:/wt/read-docs-v02-1217/renderer/bundle-viewer/build.mjs
  - D:/wt/read-docs-v02-1217/renderer/bundle-viewer/scripts/serve-bundle.mjs
  - D:/wt/read-docs-v02-1217/renderer/bundle-viewer/src/main.ts
- Count-mode Grep of `[P6 placeholder]` over D:/wt/read-docs-v02-1217/frontends/shell and over {kernel,engine,protocol,renderer}

REPORT PATH: state/consults/2026-12-17-v0-2-docs-only-piece-what-is-still-so-at-the-branch-tip-architect-reading.md

No call was refused.
