*DRAFT, not a ruling and not the human's words. Lead-data's draft of the revised KNOWN-LIMITATIONS item 85 for the node open-path-hive-key-and-footer-column-alignment, under the fix's full form §11 (`governance/forms/engine/OPEN-PATH-HIVE-KEY-AND-FOOTER-COLUMN-ALIGNMENT-FULL-PREREGISTRATION.md`) and ADV-2026-12-03-18 item 16 (`state/directives/2026-12-03-advisor-ruling-adv-2026-12-03-18-the-open-paths-full-form-twelve-questions-answered-four-changes-one-e2e-run.md`), read at the fix's branch head a0bbab206ca288fd29d1f419e07797295cf479d9 and at the v0.1.0 tag in detached read checkouts. Filed by the custodian from lead-data's hand-back message, its text byte for byte with the harness's two-space indent removed (31701 bytes, sha256 5b60abb1dfa50e5013c14e709a4cb728a2375ec64a8e009f2995a6d1b36cc14e); lead-data wrote no file. Received before 2026-12-03T20:26:57Z (date -u, the hold note). The path is the one the brief's REPORT PATH line gave. The words are the advisor's: they go to the advisor before any commit to KNOWN-LIMITATIONS.md, and nothing here is ruled. None of the form's tests had run at the head when it was drafted.*

---

KL85 REVISION DRAFT: 20 sentences changed or new; CHECK A: all hold (S2 and S6 hold by the code, each with a limit it states); OPEN POINTS: (1) the comment placeholder's shape; (2) S2's "wherever on the path"; (3) S17 goes further than §5's bullet; (4) S19 is optional; (5) S20 and the test pins, given that R2 to R6 have not run; (6) the check_names_align refusal is left out

No blocking question. I wrote no file.

REPORT PATH: state/drafts/2026-12-03-open-path-hive-key-and-footer-column-alignment-known-limitations-item-85-revision-lead-data-draft.md
SHA256: none. I wrote no file, so the hash is yours to take when you file it.

Read in D:/wt/read-1203f (a0bbab20) and, for the v0.1.0 paragraph only, in D:/wt/read-v010 (b391e436). Nothing in C:/dev/spatial-ide or any other D:/wt/ folder was read. None of the §4 tests has been run at this head; where I cite a test, I read it and did not run it.

## Check A: what each sentence rests on

**The v0.1.0 paragraph: all 12 sentences stay byte for byte. Hold at the tag.**
- The heading, all 11 sentences of the paragraph and the provenance line stay.
- At the tag, `open_inner` (engine/src/dataset.rs) checks only `path.is_file()`. `probe_schema` prepares `SELECT * FROM read_parquet(?) LIMIT 0`.
- `admit_identity`'s scan reads `FROM read_parquet('{p}')`. Its detail format and the format in `check_geometry_column` are as the item quotes.
- `build_sql` (engine/src/stream.rs) has `FROM read_parquet(?)` and puts the filter into WHERE; the tag's own SQL-text test shows `WHERE ({odd})`.
- No `hive_partitioning` appears anywhere under engine/src at the tag. `CONFIGURE_SQL` (engine/src/pool.rs) is `SET enable_geoparquet_conversion=false`.
- Cargo.lock at the tag has `duckdb` and `libduckdb-sys` at 1.10505.0.
- Not re-read by me: `style_attributes` and item 4's ground for "This version shows and publishes…". PR 378's gate checked that sentence. It holds by that gate, and I did not re-check it.

**The "On main" paragraph, all at a0bbab20:**

| # | Sentence (short) | Ground | Verdict |
|---|---|---|---|
| S1 | The folder adds no column and replaces no value | `read_parquet_file_only` (dataset.rs) gives `read_parquet({arg}, hive_partitioning = 0)`. Its callers are `probe_schema` (both statements), `covering_sample`, the `admit_identity` scan, `Dataset::build_sql`, plus index.rs and layout.rs. Pinned by T1, T2, T-DEEP, T-DECL and CC-6 (read, not run) | holds |
| S2 | Any letter case, anywhere on the path; what the probe tried | The option is a per-statement constant. Probe part 4, item 3 table, rows T1, T2 and DEEP, verbatim: "equal to the file's own". The tests reach only the file's folder and the one above it (T-DEEP). "Further up" rests on the option and H3 | holds by the code; deeper levels not tried |
| S3 | The id=7 and geometry=a files open with their own ids and geometry | The `admit_identity` scan and `probe_schema` both carry the option. T3 asserts `VerifiedAtOpenFullFile` and the file's ids. T4 asserts the file's WKB | holds (tests read, not run) |
| S4 | The covering is kept | `judge_covering` over `probe_schema`'s Struct. T5 and T5s (read, not run) | holds |
| S5 | A filter on such a column applies to the file's values; not tried | `build_sql`: the filter goes into WHERE over `read_parquet_file_only("?")`. No test filters a key-folder fixture | holds by the code, untested |
| S6 | Loss: a key that names no column adds none; no `year` column | `check_names_align` now refuses on `m != n`. CC-6 asserts `["id", "geometry", "bbox"]`. describe's `schema` (kernel/src/skp.rs) maps `ds.file_schema()` | holds as far as describe. I did not trace the shell's column lists beyond Colour by's `reopenApply` |
| S7 | A declared identity on such a key is refused, *"the file has no such column"* | `admit_identity`'s declared arm, `detail: "the file has no such column"`. `error_of` gives `identity_unusable`. T-D (read, not run) | holds |
| S8 | A project saved before the fix reopens as follows | Lead-in to the §5 rows | holds |
| S9 | Opens with no notice about the column; the panel shows "Applied:"; refused `skp.filter_unknown_column`; the strip's message | `DatasetRef::check` (kernel/src/dataset_ref.rs) compares only the observation and the admission claims. FilterPanel.tsx: `Applied: {appliedFilter.predicate}`. predicate.rs `UnknownColumn`'s Display. `filter_error_of` gives `"filter_unknown_column"` | holds by the code; reopen not run; no test pins it (§5) |
| S10 | The map draws nothing; the strip shows once; after Dismiss the map stays empty | Default arm. `DEFAULT_RESIDENCY_ARM` is `"candidate"`. `onCameraChange` returns `{ kind: "no-frame" }` while no frame is set | holds by reading (default arm) |
| S11 | The way out: clear, apply a filter that does not name it, or change the cards; the map fills | §5 row, Amendment 2 change 29 ("Both arms. The way out") | holds by reading, per §5 (I spot-checked only) |
| S12 | Doing so does not remove the strip; Dismiss does | Same change 29 ("The strip after the way out") | holds by reading |
| S13 | A disabled saved card is refused when enabled | Same row | holds by reading |
| S14 | Colour by is not restored; a notice; the rest of the style applies | `reopenApply` and `readStyleDocument` (openProject.ts). `colourByNotRestoredNotice` (reopenNotices.ts) | holds |
| S15 | A saved identity keeps the project from opening; R-ENG text | `open_project` calls `open_under`. `host_minted_identity_declaration` (skip false). `admit_identity`. openProject.ts maps `engine.` to `ENGINE_REFUSAL_NOTICE`, whose text starts with the quoted words | holds (T-D read, not run) |
| S16 | Only a file of one row or none could be saved that way | §5 as amended by Amendment 2 change 28. The `admit_identity` uniqueness check | holds by the code; the zero-row open was read, not run (C-1) |
| S17 | A file whose own column is named by the folder reopens with no notice, with the file's own values | `open_project` goes through `open_under` to `Dataset::open_cancellable`. `DatasetRef::check` does not compare values. `build_sql` | holds by the code; goes further than §5's bullet (open point 3) |
| S18 | A bundle exported before the fix is unchanged | §5 bullet: "Published bundles are static and unaffected." | holds |
| S19 | A column the file lost or renamed since the save is outside this fix | ADV-2026-12-03-24 item 3 | holds (scope only) |
| S20 | The basis of these facts; the app not run; the reopen traced by reading | Probes parts 3 and 4. The §5 row is read, not run | holds now (open point 5) |

## Check B: sentences of today's item 85 that the fix makes untrue on main

All are in the "On main" paragraph. The v0.1.0 paragraph stays true of v0.1.0.

1. Verbatim: "The same files are read the same way, and the two refusals above are the same." `read_parquet_file_only` in `probe_schema`, `admit_identity` and `build_sql` makes this untrue (T3 and T4 now open).
2. Verbatim: "A file whose folder names another of its columns opens with no refusal, and the app reads the folder's value in every row of that column: on the map, in the Feature tab, the Table and Colour by, and in an exported bundle that carries the column (item 59)." The second half is untrue because of `build_sql` (T1).
3. Verbatim: "An identity column declared at the open does not change that." With nothing left to change, it now misleads (T-DECL).
4. Verbatim: "A `covering.bbox` whose column is named by such a folder is dropped when the file opens." Untrue: `probe_schema` with the option means `judge_covering` sees the Struct (T5, T5s).
5. Verbatim: "By the code the file is then treated as item 9 treats a file whose `covering.bbox` names a column it does not contain, and the column named as missing is one the file holds." Untrue for the same reason.
6. Verbatim: "A folder named `<name>=<value>` whose name is none of the file's columns adds one: the file opens with one more column, called `<name>`, which the file does not hold." Untrue: `probe_schema` with the option, and `check_names_align` `m != n` (CC-6).
7. Verbatim: "A fix is in work (PLAN node `open-path-hive-key-and-footer-column-alignment`)." The fix is built.
8. Verbatim: "These facts come from a probe of the engine's reads and from the code; the app was not run on such a file." The facts it vouches for are gone.

Its comment is untrue too:
- It points to `judge_covering` and `field_path_exists` for the dropped covering, and to `no_covering_bbox_detail`.
- Verbatim: "which by the architect's read pins the opened names of a file under year=2024 as ending with year". CC-6 at a0bbab20 asserts `["id", "geometry", "bbox"]`.
- The first comment's wording line, verbatim: "the fix's piece (PLAN node open-path-hive-key-and-footer-column-alignment) changes or removes this item". That is left for the advisor.

## Check C: the saved-project rows the item carries

All are from the fix's form, §5, as completed by Amendment 2 changes 28 to 30 and Amendment 3. Each row's governing words, verbatim:

- **Filter row (change 29), default arm.** Verbatim: "**Default arm. The strip shows once:** the refused first look delivered no batch, so the tile grid has no frame; each pan or zoom goes to the tile planner, which plans nothing without a frame, so it issues no query and the strip does not come back. Dismiss hides the strip, and the map then stays empty while the panel says \"Applied: <the saved predicate>\"." This grounds S10.
- **Filter row, both arms.** Verbatim: "**Both arms. The first look is refused before any ticket:** `skp.filter_unknown_column`, with the column." (S9). Verbatim: "**Both arms. The way out:** Clear or Apply in the filter panel, or a clause-card change that leaves no enabled clause naming the column." (S11). Verbatim: "In neither arm does Apply, Clear or a card change clear it." (S12). Verbatim: "**Both arms. A disabled saved clause:** one naming the column is refused at its card when it is enabled." (S13).
- **Filter row, baseline arm.** Verbatim: "**Baseline arm. Dismiss hides the strip only:** each settled pan or zoom issues under the same filter, is refused again, and shows the strip again." Only the dev-gated `setResidencyArm` reaches this arm, so the item's text speaks of the default arm alone and the comment names the baseline arm.
- **Colour by row.** Verbatim: "Not restored. Notice O-18 (`colourByNotRestoredNotice`, frontends/shell/src/project/reopenNotices.ts); the rest of the style applies." This grounds S14 (no arm).
- **Declared-identity row.** Verbatim: "**The project is not opened.**". Change 28's New, verbatim: "On main, such a save was possible only for a file of one row or of no row, since the uniqueness check needs as many distinct values as rows, and a file with no row has 0 of each." These ground S15 and S16.
- **Bullets under the table.** Verbatim: "A saved identity that names a key colliding with one of the file's own columns (T3's shape) now reopens with the file's own values." (S17, widened). Verbatim: "Published bundles are static and unaffected." (S18).
- **The wider case.** Change 29, verbatim: "**Outside this piece:** the same state reached through a saved filter naming a column that the file lost or renamed since the save (ADV-2026-12-03-24 item 3)." S19 says only that it lies outside this fix.

## Check D

Every clause §11 asks for can be made true by the code at a0bbab20:
- the v0.1.0 fault, by the tag;
- "adds no column and replaces no value", by `read_parquet_file_only` and its callers;
- what is lost, by `check_names_align`, CC-6 and describe;
- the §5 rows, by the code those rows name.

**The heading stays.** It is true of v0.1.0, and the section it sits under describes v0.1.0. Items 2 and 3 set the precedent: their headings keep the v0.1.0 fact, and their "On main" paragraphs say it no longer happens.

## The draft

The v0.1.0 part, from the column-0 comment through the provenance line, is byte for byte today's.

````markdown
<!-- A line at column 0, so that item 85 starts its own list and renders as 85 (as for item 42, PR #215 gate 1, D-2). -->
85. **A file in a folder named `<name>=<value>`, where `<name>` is one of the file's column names, is read as if every row held `<value>` in that column.**
    When a folder on the path of the file you open is named `<name>=<value>` and the file holds a column called `<name>`, every row of that column is read as `<value>`, not as what the file holds there. Where the file still opens, nothing says so. A folder named `ZONE=folder` does this to a column named `zone`, as one named `zone=folder` does; other differences in the case of the letters have not been tried. It happens when that folder is the one the file is in, and when it is the folder that one is in; a folder further up has not been tried. A file in a folder named `id=7` whose `id` column holds a different number in each row is refused when it is opened, as `engine.identity_unusable`, saying that its rows *"carry only 1 distinct values, so at least two features share an identity"*. A file in a folder named `geometry=a` whose geometry column is `geometry` is refused when it is opened, as `engine.source`, with the text *"geometry column `geometry` is Utf8; WKB must be a binary column"*, though the file holds its WKB in a binary column. This version shows and publishes the values of no column other than `id` and the geometry (item 4). A filter that names such a column is, by the code, applied to the folder's value and not to the file's; this has not been tried. What this version does with a `covering.bbox` whose column is named by such a folder has not been tried. To open such a file, copy or move it into a folder whose name has no `=` and which is inside no folder whose name has one, and open it from there.
    *Found 2026-12-03 by a probe of the engine on `main`; true of v0.1.0 by reading its code, and not reproduced in the v0.1.0 installer.*
    <!-- THE ADVISOR'S WORDING LINE -->
    <!-- Evidence: the probe's two reports, state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-probe-tester-report.md (fixtures T1 to T5 and their plain controls) and state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-probe-part-2-tester-report.md ((b), the key folder above the file's own folder; (c), a declared identity), both run through Dataset::open_cancellable and the engine's canvas and publish streams on main at 9770826330b7ed72539641bb4b0f69a70e7996c5 with DuckDB v1.5.5; the architect's read, state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-architect-read.md; the probe's third part, state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-probe-part-3-tester-report.md. At the v0.1.0 tag (b391e43622056324c56d35cc33065305140a8415), by symbol: open_inner in engine/src/dataset.rs checks only that the path is a file, then probe_schema reads SELECT * FROM read_parquet(?) LIMIT 0, check_geometry_column refuses a non-binary geometry column with the detail quoted above, and admit_identity's uniqueness scan reads FROM read_parquet and refuses with the detail quoted above; build_sql in engine/src/stream.rs reads FROM read_parquet(?) and puts a filter's text into that statement's WHERE clause; none of them sets hive_partitioning, and CONFIGURE_SQL in engine/src/pool.rs sets only enable_geoparquet_conversion; Cargo.lock pins duckdb and libduckdb-sys 1.10505.0 at the tag as on main; EngineError's Display for Source and for IdentityUnusable in engine/src/error.rs; error_of in kernel/src/skp.rs gives the codes engine.source and engine.identity_unusable with that Display as the message, and formatRefusal in frontends/shell/src/admission/formatRefusal.ts shows the message as it came; style_attributes in frontends/shell/src-tauri/src/publish.rs publishes a column only for a style's match, which v0.1.0's style never has (item 4). Not covered: the kernel's open_under, the SKP wire and the app were not run, on main or at the tag, and nothing was run at the tag; a key folder further up than the folder the file's folder is in; a folder value that changes the column's type; a one-row file in a folder named id=<n>; an id folder whose value is not a whole number; a filter that names such a column was not run, and the sentence on it rests on build_sql alone; what v0.1.0 does with a covering under such a name. -->

    **On `main` (not the v0.1.0 artifact above).** Since the fix (PLAN node `open-path-hive-key-and-footer-column-alignment`), a folder named `<name>=<value>` on the path of the file you open adds no column and replaces no value: every column reads what the file holds. By the code this holds whatever the case of the folder's letters and wherever on the path the folder is; a probe of the engine's read tried `zone=folder` and `ZONE=folder` as the file's own folder, and `zone=folder` as the folder that one is in. The two files the paragraph above names as refused open: the one in `id=7` with its own `id` values as the features' identities, and the one in `geometry=a` with its own geometry. A `covering.bbox` whose column is named by such a folder is kept. A filter that names such a column is, by the code, applied to the file's values; this has not been tried. What you lose: a folder whose name is none of the file's columns no longer adds one, so a file in a folder named `year=2024` that holds no `year` column opens with its own columns alone, and the app offers no `year` column for it. An identity declared at the open on such a name is refused, as `engine.identity_unusable`, saying *"the file has no such column"*. A project saved on `main` before the fix whose workspace names a column that came only from such a folder reopens as follows. If a saved filter, or an enabled filter card, names that column, the project opens with no notice about the column and the filter panel shows the saved filter as *"Applied:"*, but the first request for data is refused, as `skp.filter_unknown_column`, and the map's refusal strip says *"refused: `<column>` is not a column this dataset carries"*. The map draws nothing and the strip shows once: a pan or a zoom asks for no data, so after Dismiss the map stays empty while the panel still says *"Applied:"*. To get out, clear the filter or apply one that does not name the column in the filter panel, or change the cards so that no enabled card names it; the map then fills. Doing so does not remove the strip; Dismiss does. A saved card that names the column and is not enabled is refused at the card when you enable it. A saved Colour by on the column is not restored; a notice says so, and the rest of the saved style is applied. A saved identity declared on the column keeps the project from opening: the open is refused, as `engine.identity_unusable`, and the app says *"The project was not opened in this window."* Such a project could be saved only from a file of one row or of none. A project saved from a file whose own column is named by such a folder reopens with no notice, and that column then reads the file's own values. A bundle exported before the fix is not changed by it. A saved filter that names a column the file itself lost or renamed since the save is outside this fix. These facts come from the code and from a probe of the engine's read; the app was not run on such a file, and the reopen of a saved project was traced by reading the code, not run.
    <!-- THE ADVISOR'S WORDING LINE -->
    <!-- Where the code does this at a0bbab206ca288fd29d1f419e07797295cf479d9, by symbol: read_parquet_file_only in engine/src/dataset.rs spells every read_parquet statement of the engine with hive_partitioning = 0; its product callers are probe_schema (the Arrow export and the DESCRIBE), covering_sample, admit_identity's identity scan, and Dataset::build_sql in engine/src/stream.rs, which builds the statement of stream_with_cancel and stream_projected_with_cancel (open_engine_stream in kernel/src/lib.rs) and of stream_for_publish (run_inner in kernel/src/publish/mod.rs) and puts a filter's text into its WHERE clause; check_names_align in engine/src/dataset.rs refuses an open whose schema probe and footer list different numbers of columns, in either direction; the describe payload's schema in kernel/src/skp.rs is Dataset::file_schema's fields; admit_identity's declared arm refuses a column the file lacks with the detail quoted above, and error_of in kernel/src/skp.rs gives it the code engine.identity_unusable. The reopen, as the saved-project rows of §5 of governance/forms/engine/OPEN-PATH-HIVE-KEY-AND-FOOTER-COLUMN-ALIGNMENT-FULL-PREREGISTRATION.md give it, as its Amendment 2 completes them, in the default residency arm (DEFAULT_RESIDENCY_ARM in frontends/shell/src/residency/residencyArm.ts), the one a plain build ships: Projects::open_project in kernel/src/project/mod.rs reopens through SkpHost::open_under with the saved admission; DatasetRef::check in kernel/src/dataset_ref.rs compares only the file's observation and the admission claims; reopenApply in frontends/shell/src/project/openProject.ts applies the saved filter and cards as saved, and gives Colour by's notice (colourByNotRestoredNotice in frontends/shell/src/project/reopenNotices.ts) through readStyleDocument; FilterPanel in frontends/shell/src/filter/FilterPanel.tsx shows the applied filter; FilterError::UnknownColumn's Display in engine/src/predicate.rs and filter_error_of in kernel/src/skp.rs give the strip's message and code; onCameraChange's no-frame arm in frontends/shell/src/streaming/tileViewportStreamManager.ts, and handleViewportChange and reissueUnrestricted in frontends/shell/src/residency/candidateArmSession.ts, give the one showing and the way out; host_minted_identity_declaration in kernel/src/skp.rs passes a saved identity with its uniqueness checked, and ENGINE_REFUSAL_NOTICE in frontends/shell/src/project/reopenNotices.ts is shown beside an engine refusal at a reopen. The baseline arm, reached only by the dev-gated setResidencyArm, shows the strip again at each settled pan or zoom (the same rows). Pinned by, at a0bbab20: in engine/tests/b1_projection_hostile_names.rs, a_column_named_like_a_folders_key_reads_the_files_own_values, a_column_named_like_a_folders_key_in_another_case_reads_the_files_own_values, a_key_folder_above_the_files_parent_replaces_no_value and a_declared_identity_beside_a_column_named_like_a_folders_key_reads_the_files_own_values; in engine/tests/covering_case_collision.rs, an_id_column_named_like_a_folders_key_is_verified_over_the_files_own_ids, a_geometry_column_named_like_a_folders_key_reads_the_files_own_wkb, a_bbox_column_named_like_a_folders_key_keeps_the_covering_and_reads_the_files_own_rows and a_file_under_a_key_value_folder_opens_with_its_covering_kept; in engine/tests/admission_format_semantics.rs, a_key_folder_named_like_the_covering_leaves_the_sample_level_reading_the_files_own_bbox; in engine/tests/lod_tier_builder.rs, a_declared_identity_named_like_a_folders_key_is_refused_at_open_as_a_column_the_file_lacks; in engine/src/dataset.rs's test module, the_footer_and_the_schema_probe_must_agree_on_the_column_count. The probe of the engine's read: state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-probe-part-3-tester-report.md (hive_partitioning = false) and state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-probe-part-4-tester-report.md (hive_partitioning = 0, the spelling the code takes), each over T1 to T5, CC-6's fixture and the deeper folder, on a connection configured as the engine's. The reopen's trace: the form's Amendment 2, change 29, and state/consults/2026-12-03-shell-filter-panel-says-applied-after-a-refused-reopen-read-worker.md. Not covered: a key folder further up than the folder the file's folder is in was not tried, and rests on the code; a filter naming such a column was not run; the app was not run on such a file; the reopen of a saved project was not run, and no test pins its refused first look; a saved filter naming a column the file lost or renamed since the save is the shell's node's (ADV-2026-12-03-24 item 3). -->
````

## What changed in the "On main" paragraph

The lead "**On `main` (not the v0.1.0 artifact above).**" is kept. Every sentence after it is changed or new.

| # | Sentence (opening words) | Ground (Check A) | Status |
|---|---|---|---|
| S1 | Since the fix … adds no column and replaces no value | `read_parquet_file_only` and its callers; T1, T2, T-DEEP, T-DECL, CC-6 | changed (replaces "The same files are read the same way…") |
| S2 | By the code this holds whatever the case … | The option; probe part 4, item 3 | changed (replaces the v0.1.0 case and depth limits, as on main) |
| S3 | The two files … open | `admit_identity` scan, `probe_schema`; T3, T4 | changed |
| S4 | A `covering.bbox` … is kept | `judge_covering` over `probe_schema`; T5, T5s | changed |
| S5 | A filter … applied to the file's values; not tried | `build_sql` | new |
| S6 | What you lose … `year=2024` | `check_names_align`, describe schema, CC-6 | changed (replaces "adds one") |
| S7 | An identity declared … refused | `admit_identity` declared arm, `error_of`; T-D | new |
| S8 | A project saved on `main` before the fix … | §5 lead | new |
| S9 | If a saved filter … refused … strip says | §5 filter row (both arms); `DatasetRef::check`, FilterPanel, predicate.rs, `filter_error_of` | new |
| S10 | The map draws nothing and the strip shows once … | §5 filter row (default arm); `onCameraChange` no-frame | new |
| S11 | To get out … the map then fills | §5 filter row, the way out | new |
| S12 | Doing so does not remove the strip; Dismiss does | §5 filter row, the strip after the way out | new |
| S13 | A saved card … not enabled … | §5 filter row, a disabled clause | new |
| S14 | A saved Colour by … not restored | §5 Colour-by row; `reopenApply`, `colourByNotRestoredNotice` | new |
| S15 | A saved identity … keeps the project from opening | §5 identity row; `host_minted_identity_declaration`, `ENGINE_REFUSAL_NOTICE` | new |
| S16 | Such a project could be saved only from a file of one row or of none | §5 identity row, Amendment 2 change 28 | new |
| S17 | A project saved from a file whose own column is named … | §5 bullet (T3's shape), widened by the code | new |
| S18 | A bundle exported before the fix is not changed by it | §5 bullet | new |
| S19 | … lost or renamed since the save is outside this fix | ADV-2026-12-03-24 item 3; change 29 "Outside this piece" | new |
| S20 | These facts come from the code and from a probe … | Probes parts 3 and 4; §5 read, not run | changed (replaces "These facts come from a probe…") |

Removed with no replacement: "An identity column declared at the open does not change that." and "A fix is in work (PLAN node …)."

## Open points, each for the advisor's word

1. **The placeholder's shape.** The brief gives `<!-- THE ADVISOR'S WORDING LINE -->` as a whole comment. I put it on its own line, just above the rest of each comment. In today's item the wording line and the pointers are one comment under each paragraph, so when your line replaces the placeholder they join into one comment again.
2. **S2's "wherever on the path".** This rests on the option, which is set on every statement, and on H3, which is a reading. The tests and probes reach only the file's own folder and the one above it. A narrower wording would follow those runs only.
3. **S17 goes further than §5.** §5's bullet speaks of a saved identity on T3's shape only. S17 covers any column of the file named by such a folder, by `open_project`, `DatasetRef::check` and `build_sql`. It could be narrowed back to the bullet.
4. **S19 is optional.** ADV-2026-12-03-24 item 3 allows the item to say the wider case lies outside the fix, and no more. It can be dropped.
5. **S20 and the test pins, given that R2 to R6 have not run.** S20 claims no test result. The comment lists the tests under "Pinned by" and says nothing of passes. Once R3 and R6 are in, you may want S20 to name the engine's tests. Whether R6's `regression` suite opens such a file: cannot say, because I did not read the suite.
6. **The check_names_align refusal is left out.** §5 lists it as a declared change: an open with unequal counts is refused InternalInconsistency, which no known file reaches. The item does not mention it, since no known file reaches it.

## Files read

**In D:/wt/read-1203f (a0bbab20):**
- engine/README.md and kernel/README.md: the Owner's index sections.
- KNOWN-LIMITATIONS.md: item 85 whole, plus the preceding lines from item 44's text and the opening of other items' "On main" paragraphs, by search.
- Whole:
  - governance/forms/root/KNOWN-LIMITATIONS-ITEM-85-OPEN-PATH-HIVE-KEY-PREREGISTRATION.md, with Amendments 1 and 2;
  - state/drafts/2026-12-03-open-path-hive-key-known-limitations-item-lead-data-draft.md;
  - the directives ADV-2026-12-03-15, -14, -18, -19 and -24;
  - governance/forms/engine/OPEN-PATH-HIVE-KEY-AND-FOOTER-COLUMN-ALIGNMENT-FULL-PREREGISTRATION.md, with Amendments 1 to 3.
- The PR 378 gate report: its N1 and N2 lines, by search.
- The probe part 4 report: the item 3 table, the part around it, and the parse lines before it.
- engine/src/dataset.rs:
  - `open_cancellable` and `open_inner` (to the covering assignment);
  - `probe_schema` (to the count check);
  - `check_names_align`;
  - `covering_sample`, `partitioned_source_detail`, `duckdb_literal_path`, `read_parquet_file_only`;
  - `admit_identity` (to the scan);
  - the T-ALIGN test;
  - every `read_parquet` line, by search.
- engine/src/stream.rs: `stream_with_cancel`, `stream_for_publish`, `resolve_projection`, `admit_projection`, `stream_projected_with_cancel` and the head of `build_sql`, plus `read_parquet` lines by search.
- engine/src/lod.rs: `write_tier` (head) and `identity_file_index`.
- engine/src/error.rs: `IdentityUnusable` and its Display, by search.
- engine/src/predicate.rs: `UnknownColumn`'s Display line, by search.
- kernel/src/lib.rs: `Catalog::open_cancellable` and `open_engine_stream`.
- kernel/src/skp.rs:
  - `host_minted_identity_declaration`;
  - the `UnknownColumn` arm of `filter_error_of`;
  - describe's `schema` construction;
  - the `identity_unusable` mapping, by search.
- kernel/src/project/mod.rs: `open_project`.
- kernel/src/dataset_ref.rs: `check` and `mapped_column`.
- kernel/src/publish/mod.rs: `run_inner` and `stream_for_publish`, by search.
- Shell:
  - frontends/shell/src/project/openProject.ts: `reopenApply`, plus the imports by search;
  - frontends/shell/src/project/reopenNotices.ts: `ENGINE_REFUSAL_NOTICE` to `STYLE_NOT_APPLIED_NOTICE`;
  - frontends/shell/src/filter/FilterPanel.tsx and frontends/shell/src/streaming/tileViewportStreamManager.ts, by search;
  - `DEFAULT_RESIDENCY_ARM` sites under frontends/shell/src, by search.
- Tests:
  - engine/tests/b1_projection_hostile_names.rs: T1, T2, T-DEEP, T-DECL and their helpers;
  - engine/tests/covering_case_collision.rs: its helpers, CC-6, T3, T4 and T5;
  - engine/tests/admission_format_semantics.rs: T5s, its head;
  - engine/tests/lod_tier_builder.rs: file C's test, T-D and T-REWRITE.
- Checked to exist, by glob: the probe part 3 and part 4 reports and the shell worker's read.

**In D:/wt/read-v010 (the tag):**
- engine/src: every `read_parquet(`, `hive_partitioning`, `open_inner` and `is_file()` line, and the two detail format lines, by search.
- engine/src/pool.rs: `CONFIGURE_SQL`, by search.
- Cargo.lock: the `duckdb` and `libduckdb-sys` entries.

REPORT PATH: state/drafts/2026-12-03-open-path-hive-key-and-footer-column-alignment-known-limitations-item-85-revision-lead-data-draft.md
