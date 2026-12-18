**A consult, not gate evidence:** the architect's assessment that ADV-2026-12-18-37 item 4 orders (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-37-the-wide-decimal-decided-before-the-tag-a-run-at-release-v0-2-and-main-and-the-architects-assessment.md`), by reading alone, with its draft of item 104. The draft goes to the advisor before any commit; no word of it enters a file by this filing.
*Custodian's filing note (2026-12-18): the architect's hand-back, whole, as it arrived (19395 bytes, sha256 6a8398f4176bbde4ad84de16ec7617b8aab73ab74d84afcd863408717afabcfc); the architect a44b9c5f686ea1ab1, claude-opus-5-5 alone by the facts script, with no call on the main checkout. It was written before the second run (`state/consults/2026-12-18-wide-decimal-run-at-v0-1-0-with-polygon-files-tester-report.md`) was filed: its lines that v0.1.0 is not yet answered stand as written, and by ADV-2026-12-18-40 item 2 the architect gets that report and says in one line whether it changes anything. Its line numbers of a run log point into an untracked log of the first run (`state/consults/2026-12-18-wide-decimal-run-at-release-v0-2-and-main-tester-report.md`).*

---

ASSESSMENT WIDE-DEC: containment by one refusal yes; parquet_schema can carry the precision yes; new string needed no; wire or saved files change yes; class full; same change fits branch and main yes; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) reaches; item 104 drafted, clauses signed 21, not signed 7

Read at: release/v0.2 @ 7f366ca6c2423c1c96e935acf405cc5b39f17f74 (D:/wt/widedec-v02); main @ 665a7b5d5392c54f402e4fb83d1bb4505edbde52 (D:/wt/widedec-main); records at main @ 96c592371eca120f47837ef99630ea82dd46278c (D:/wt/read-main-96c59237). This is a reading. Nothing here was run.

## 1. The containment, path by path (same symbols at both tips; only line numbers differ)

All four paths take a column's type from one place: the resident schema that the open builds. `Dataset::open_inner` calls `probe_schema` (engine/src/dataset.rs). `probe_schema` reads DuckDB's Arrow export of `SELECT * … LIMIT 0`. The pinned DuckDB maps a converted-type DECIMAL with precision > 38 to DOUBLE (`ParquetReader::DeriveLogicalType`, extension/parquet/parquet_reader.cpp, in the libduckdb-sys 1.10505.0 source extracted in the build output; a dependency, not the branch's own code). So the resident field says `Float64`, and every gate below admits it, because `admit_attribute_type` (engine/src/attributes.rs) admits Float64. A decimal of precision 38 or less arrives as `Decimal128(p,s)`, and the final arm of that same function refuses it (run: D38 SET ASIDE).

- **Display.** Today, at precision 38 or less, the column is refused and named. Above 38 it is admitted as Float64.
  - `kernel/src/skp.rs` `describe_dataset`: `FieldInfo.projectable` comes from `attributes::admit_projection_column` → `type_check` → `admit_attribute_type`. `arrow_type` comes from the resident type.
  - Live stream: `Dataset::admit_projection` (engine/src/stream.rs) → `attributes::admit_projection`.
  - Shell: `projectionFor` and `projectionSummary` (frontends/shell/src/attributes/projection.ts) feed the Feature tab (`unprojectedLine`, FeatureTab.tsx) and the Table. `fieldOptions` (command/fieldCompletion.ts) shows `arrow_type` verbatim.
- **Filter.** Today Float64 is admitted with a DOUBLE surrogate. `engine/src/predicate.rs` `namespace_admit` → `filter_surrogate` → `filterable_column_type` → `admit_attribute_type`, then `duckdb_type_name`.
- **Style.** Today the column is refused for both kinds: text only.
  - Shell: `StylePanel` `candidates` keeps only projected columns that pass `admitsMatchKeyType` (renderer/style-ts/src/style.ts: Utf8, LargeUtf8, Utf8View).
  - Kernel: the `style.set` preparation in kernel/src/session_history.rs and publish preflight call `spatial_renderer::compile` → `admit_match_type` (renderer/src/compiled.rs, text only).
- **Export.**
  - The app exports only the style's match column (`style_attributes`, frontends/shell/src-tauri/src/publish.rs), so the app can never export such a column today.
  - The kernel's `publish-bundle` binary with `--attributes` goes through `preflight_pinless_parts` → `Dataset::resolve_projection` → `admit_projection` → `admit_attribute_type`, then `admit_bundle_format`, which passes Float64. That binary can publish the column today.

**Answer: one refusal at one place covers all four.** The place is the open, where the resident field's type is set. Have the open record such a column by the file's own decimal type, not Float64. Then the existing final arm of `admit_attribute_type` refuses it at describe's `projectable`, at live projection, in the filter namespace and at publish. Style already refuses it (text only), and the shell's chooser offers only projected columns.

The cut is by precision, not by width, so it covers F1 and F2 alike: no value of the column leaves the engine. A cut by width (widths that are not a multiple of 8) would cover F1 and leave F2 open.

The other columns stay usable. The run's `k` projection and the `k = 3` filter pass beside a refused `d` at D38. The change applies the rule of docs/01 principle 8 (no silent conversion) that the type gate already follows.

A second design keeps Float64 and marks the field, as `addressability::not_addressable_for_field` does. It needs two refusal sites, `check_geometry_and_identity`/`type_check` and `filterable_column_type`, and a new reason text, because every existing type text would then name an admitted type.

## 2. Can `parquet_schema` carry the file's precision?

**Yes, by reading the source; not run.**
- Today `read_file_names` (engine/src/dataset.rs) selects, verbatim: `SELECT name, num_children FROM parquet_schema(?)`. It rebuilds the pre-order tree inside `cancellable`.
- At the pinned version, the SCHEMA bind of `parquet_schema` also returns `type`, `type_length`, `converted_type`, `scale`, `precision`, `logical_type`, `duckdb_type` and `column_id` (`ParquetMetaDataOperator::BindSchema<SCHEMA>` and `ParquetSchemaProcessor::ReadRow`, extension/parquet/parquet_metadata.cpp). All of them come from the footer; no data is read.
- It would have to select at least `converted_type`, `precision` and `scale`. That is DuckDB's own DOUBLE condition: converted DECIMAL with precision > `DecimalType::MaxWidth()`. Add `logical_type` if a decimal declared by its logical type alone is to be caught, and `type`/`type_length` if the form wants the width.
- The values go on `NameNode`. They pair by position with the resident field, as `check_geometry_column` already pairs them, after `check_names_align` has checked the counts.
- **Nested column:** its rows are deeper in the same tree. The top-level struct or list is already refused by `admit_attribute_type` on all four paths, so only top-level leaves need the mark. Describe's type string for the struct still says Float64 inside.
- **A file of many columns:** one row per schema element, as today. Selecting more columns adds no rows. `ReadRow` computes every column whatever is selected, so the cost is unchanged.

## 3. What the user would then see

- **Today, at precision 38 or less:**
  - The Feature tab's line of fields not shown names it.
  - It is absent from the Table, the hover and Colour by.
  - The field list after @ in /filter shows `Decimal128(38, 0)`.
  - A filter naming it is refused: run log, `ColumnNotFilterable`.
- **Today, above 38:**
  - It is shown as a number in the Feature tab and the Table, and named `Float64` in the field list.
  - A filter on it is admitted, with the wrong rows.
  - Nothing is said.
- **After the change:** the same as for 38 or less. The type the open records takes the place of `Decimal128(38, 0)` in the field list and in the existing refusal texts.

No new string is needed if the open records the file's decimal type. Arrow has no decimal type above precision 76 (`DECIMAL256_MAX_PRECISION = 76`, arrow-schema 58.4.0, the lockfile's version at both tips). That case is open (item 9). The Float64-plus-mark design would need a new reason string.

## 4. The wire, and what is already saved

- **Wire.** No shape changes: `FieldInfo` (protocol/skp/src/v0/commands.rs) stays `name`, `arrow_type`, `nullable`, `projectable`. Values change for such a column:
  - `arrow_type` stops being `Float64` and `projectable` becomes `false`.
  - The shell's live batches stop carrying the column.
  - A client that names it gets the existing projection or filter refusal codes.
  - The bundle manifest's columns come from the projection (`columns`, `build_operation`, kernel/src/publish/mod.rs). It never lists the column, because publish refuses it.
- **Project files.** project.spatial records no column type (`DatasetRef::check` compares the observation and the admission only), so its bytes do not change.
  - A saved filter or clause naming the column is re-applied at reopen (`handleReopened`, App.tsx, `filter.apply`). After the change it is refused at admission.
  - The session history records a column's type only for a Colour by match (`dependencies_json`), which can never name this column.
- **Bundles.** No app-made bundle holds the column. A bundle made by `publish-bundle --attributes` naming it holds the float64 values as read, and its manifest says Float64. It stays as written, and the viewer reads it unchanged.

## 5. Size and class

- **Files:**
  - engine/src/dataset.rs: widen the `read_file_names` select and `NameNode`, plus one marking step after `check_names_align`; about 40 to 80 lines with docs.
  - An engine integration test writing files of precision 38, 39, 57 and 76 with the parquet crate, as the probe did: about 150 to 250 lines.
  - A kernel SKP test (describe `projectable`/`arrow_type`, the filter code, the publish refusal): about 80 to 150 lines.
  - One end-to-end test from the real shape across the engine → describe → shell seam, with its fixture: about 80 to 150 lines.
  - KNOWN-LIMITATIONS.
- **Rough total:** 350 to 650 lines, 4 to 6 files.
- **Class:** full form, both gates (ADV-2026-11-16-06 (a)). It changes wire values, what the user is told (a refusal), crosses a seam, and is over 260 lines.
- **Branch and main:** the same change fits both. The symbols, the DuckDB pin and the arrow-schema pin are the same; the tips differ in line numbers. Main's `admit_attribute_type` admits Utf8 alone among the text types, which this change does not touch.

## 6. Posture

- (a) **docs/09: changes nothing.** No capability, socket, extension or parser change. The predicate's structural stage and its static linkage are untouched; the namespace stage refuses one more class of column.
- (b) **Data-plane admission of a consumer (ADR-019, ADR-020): changes nothing.** No ticket or origin rule is touched; only which columns a batch carries changes.
- (c) **What the page may call (its commands, `capabilities/`): changes nothing.** No command or capability file is touched.
- (d) **Reaches.** The engine is compiled into the shell app, into the kernel's binaries (`publish-bundle` among them) and into the cargo integration-test binaries.

## 7. What a run is needed for

- `parquet_schema`'s actual `converted_type`, `precision` and `scale` values for these files at the pinned DuckDB.
- A decimal declared by its logical type alone (no converted type): how DuckDB reads it, and what `precision` holds for it.
- Precision above 76.
- Widths other than 17, 24 and 32 bytes (F1 at the other widths that are not multiples of 8), a nonzero scale, and BYTE_ARRAY decimals.
- v0.1.0: the run's point files were refused at its polygon gate.
- What the shell shows for such a column, today and after, and on reopen of a saved filter.
- `publish-bundle --attributes` on such a column.
- A wide decimal named as a covering column, or as an identity column.

## 8. Draft of item 104

````text
104. **A decimal column of precision above 38 can be read as a 64-bit floating-point number, with no refusal and no message: some of its values then read wrong, and two different values can read as one.**
    A column the app reads as a decimal is set aside by name, as other types it does not read are. A decimal column of precision 39, 57 or 76 was not: the app read it as a 64-bit floating-point number, which the field names offered after @ in /filter show as Float64, showed it in the Feature tab and the Table, and let a filter use it. In files written for this check, each with a scale of 0: at precision 39, stored in 17 bytes, every value other than an empty one read wrong, 1 as 72057594037927936 and -500 as -35956739424926040064, and a filter for equality with 9007199254740992, with 9007199254740993 or with -500 found no feature; at precision 57 and 76, stored in 24 and 32 bytes, 1 and -500 read right, but 9007199254740993 read as 9007199254740992, and a filter for equality with either of those two values found both features. Such a column cannot be chosen for Colour by, so a bundle exported from the app does not carry it (item 59).
````

Run lines are from the raw log D:/wt-data/widedec-1218/p-04-run-v02.log. It is untracked evidence; the consult's fence abbreviates it. The run went through the engine entry points the app uses, not through the app window.

| # | Clause | Signed by |
|---|---|---|
| 1 | precision above 38 can be read as a 64-bit float | log 113, 211, 309 (`open reports column d: type Float64`) |
| 2 | with no refusal and no message | log 114/122/172, 212/220/270, 310/318/368 (admitted, admitted, `admission: Ok`); `FieldInfo` carries no precision (commands.rs), so nothing downstream can tell |
| 3 | some values then read wrong | log 127–136, 228, 326 |
| 4 | two different values can read as one | log 127/130, 225/228, 323/326 (same bits) |
| 5 | a column read as a decimal is set aside by name | `admit_attribute_type` final arm; log 50 with the consult's line 689 (SET ASIDE); `projectionSummary` notProjected and `unprojectedLine` |
| 6 | precision 39, 57 or 76 was not | log 114, 212, 310 |
| 7 | the app read it as a 64-bit float | log 113, 211, 309 |
| 8 | the field names after @ in /filter show Float64 | `describe_dataset` `arrow_type`; `fieldOptions` |
| 9 | shown in the Feature tab and the Table | log 122, 220, 318; `describe_dataset` `projectable`; `projectionFor`; TableTab's projection set |
| 10 | let a filter use it | log 172, 270, 368 |
| 11 | files written for this check, scale 0 | log 101, 199, 297 (`scale=0`); the probe's `write_file` |
| 12 | precision 39 stored in 17 bytes | log 101 (`type_length=17`) |
| 13 | every value other than an empty one read wrong | log 127–136 DIFFERENT, 139 null EQUAL |
| 14 | 1 as 72057594037927936, -500 as -35956739424926040064 | log 133, 136 |
| 15 | equality with 992, 993 or -500 found no feature | log 173, 178, 183 (`{} (rows 0)`) |
| 16 | 57 and 76 stored in 24 and 32 bytes | log 199, 297 |
| 17 | 1 and -500 read right | log 231, 234, 329, 332 |
| 18 | 993 read as 992 | log 228, 326 |
| 19 | equality with either found both features | log 271, 276, 369, 374 (`{1, 2}`) |
| 20 | cannot be chosen for Colour by | `StylePanel` `candidates` with `admitsMatchKeyType`; `admit_match_type` |
| 21 | an app export does not carry it | `style_attributes` |

Not signed, so not written:
- Values are wrong at every width that is not a multiple of 8. Needs runs at other widths.
- Exactness is lost at every precision above 38. Needs more runs, or acceptance of DuckDB's `DeriveLogicalType` as a sign.
- v0.1.0 is the same. Needs polygon files at the tag.
- The same holds with a nonzero scale. Not run.
- The text the Feature tab and the Table show for such values. Needs an app run.
- `publish-bundle` bundles carry the values as read. Not run, and not the app.
- A decimal declared by its logical type alone behaves the same. Not run.

## 9. Open, for the advisor

1. What type the open records for such a column. The file's decimal type keeps the refusal at one site with no new string. Float64 plus a mark needs two sites and a string. Precision above 76 has no Arrow decimal type.
2. Whether the open's condition follows DuckDB's (converted DECIMAL, precision > 38) or also the logical type.
3. A nested wide decimal: refused today with its struct, but describe's type string names Float64 inside.
4. A wide decimal named as a covering column or as an identity column. Both are outside the four paths. The identity refusal text would name the new type.
5. A saved filter naming such a column is refused at reopen after the change. What the shell shows then is unrun.
6. `publish-bundle` bundles already made with such a column stay as written. Whether any exist is unknown.
7. Item 104's "the app" clauses rest on an engine-level run plus shell code, not on an app-window run.
8. Clause 5 of the table, and the precision-38-or-less behaviour, rest partly on DuckDB's own type mapping, a dependency's source.

## Files read

- D:/wt/read-main-96c59237/state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-37-the-wide-decimal-decided-before-the-tag-a-run-at-release-v0-2-and-main-and-the-architects-assessment.md (whole)
- D:/wt/read-main-96c59237/state/directives/2026-12-18-the-humans-second-message-on-the-platform-runs-the-wide-decimal-decided-before-the-tag-a-run-an-assessment-one-question.md (whole)
- D:/wt/read-main-96c59237/state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-35-the-second-batch-of-platform-runs-leads-g-vi-gets-a-node-the-wide-decimal-s1-v0-2s-items-104-and-105.md (whole)
- D:/wt/read-main-96c59237/state/consults/2026-12-18-wide-decimal-run-at-release-v0-2-and-main-tester-report.md (whole)
- D:/wt/read-main-96c59237/governance/PLAN.yaml (the node)
- D:/wt/read-main-96c59237/state/directives/2026-11-16-advisor-ruling-adv-2026-11-16-06-…md (the class list, by search)
- D:/wt/read-main-96c59237/governance/forms/root/KNOWN-LIMITATIONS-ITEM-90-ON-MAIN-COVERING-VALUE-FAULT-PREREGISTRATION.md (the posture line); governance/forms/protocol/G-AC10-WIRE-REFUSALS-13-TO-20-PREREGISTRATION.md (its "integration binary" lines, by search)
- D:/wt/widedec-v02:
  - engine/src/dataset.rs (`open_inner`, `probe_schema`, `read_file_names`, `check_names_align`, `judge_covering`, `check_geometry_column`, `run_identity_scan`)
  - engine/src/attributes.rs (lines 1–650)
  - engine/src/predicate.rs (`namespace_admit` to `duckdb_type_name`; COLUMN_REF, by search)
  - engine/src/stream.rs (`resolve_projection`, `admit_projection`)
  - engine/src/identity.rs (`candidate_identity_columns`)
  - kernel/src/skp.rs (`describe_dataset` schema)
  - kernel/src/publish/mod.rs (`admit_bundle_format`, preflight, `columns`, by search)
  - kernel/src/session_history.rs (style preparation, `dependencies_json`)
  - kernel/src/project/mod.rs (`open_project`)
  - kernel/src/project/file.rs (by search)
  - kernel/src/dataset_ref.rs (`check`)
  - kernel/src/bin/publish-bundle.rs (by search)
  - renderer/src/compiled.rs (`compile`, `admit_match_type`)
  - renderer/style-ts/src/style.ts (`admitsMatchKeyType`)
  - protocol/skp/src/v0/commands.rs (`FieldInfo`)
  - frontends/shell/src/attributes/projection.ts
  - frontends/shell/src/command/fieldCompletion.ts (lines 1–50)
  - frontends/shell/src/feature/FeatureTab.tsx (lines 55–84)
  - frontends/shell/src/App.tsx (lines 1205–1264)
  - frontends/shell/src/style/StylePanel.tsx, frontends/shell/src/table/TableTab.tsx (by search)
  - frontends/shell/src-tauri/src/publish.rs (`style_attributes`)
  - docs/09_Security_and_Privacy.md (headings, lines 45–55)
  - docs/adr (ADR-019 and ADR-020 file names)
  - KNOWN-LIMITATIONS.md (lines 1–14 and 500–539, numbering by search)
  - Cargo.lock (arrow-schema)
- D:/wt/widedec-main:
  - engine/src/dataset.rs (`probe_schema`, `open_inner` calls)
  - engine/src/attributes.rs (lines 76–125)
  - kernel/src/publish/mod.rs (lines 1300–1389)
  - Cargo.lock (arrow-schema)
  - symbols by search
- The bundled DuckDB source in the build output D:/wt-targets/widedec-v02/debug/build/libduckdb-sys-e687d2665fbd4cae/out/duckdb/extension/parquet/: parquet_metadata.cpp (SCHEMA bind and `ReadRow`), parquet_reader.cpp (`DeriveLogicalType`, lines 185–359)
- The arrow-schema 58.4.0 registry source, datatype.rs (`DECIMAL256_MAX_PRECISION`, by search)
- D:/wt-data/widedec-1218/p-04-run-v02.log (by search; untracked evidence)
- Not read: the platform's run, the reproduction, the probe files in the worktrees.

REPORT PATH: state/consults/2026-12-18-wide-decimal-above-precision-38-architect-assessment.md

No call was refused.
