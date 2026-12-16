WRONG VALUES READING AT 2fb111e6: done; 1 opens with wrong values and no word; 2 opens with wrong values and no word; 3 opens right; 4 cannot say; 5 opens right; 6 opens with wrong values and no word; NOTES 5

Read only, in D:/wt/read-c3-1216 at 2fb111e6. Nothing was run. I quote only code I byte-copied, marked verbatim; everything else is paraphrase. Some points rest on how DuckDB, serde_json and arrow-rs behave. I did not read their source, because it sits under the cargo registry in <profile>, which the brief puts off limits. Each such point is marked "(dependency, not read)".

## 1. `wrong-values-file-two-geo-keys-that-disagree`

(a) **What the open path does.** `Dataset::open_inner` (engine/src/dataset.rs) reads the footer once, through `read_kv_metadata`. That function runs, verbatim, `SELECT key, value FROM parquet_kv_metadata(?)` with no ORDER BY, and keeps every row. `geo_from_kv` then returns the first row whose key is byte-equal to `geo` and does not look further. No code counts the `geo` keys or compares them. Everything the open goes on to decide comes from that one string through `GeoMeta::parse` (engine/src/geoparquet.rs): the CRS, `primary_column`, `geometry_types` (which picks the encoding), the covering and the `bbox` member. DuckDB does not read `geo` itself: `CONFIGURE_SQL` in engine/src/pool.rs sets `enable_geoparquet_conversion=false`. So the engine's own first-row choice is the only one. Whether `parquet_kv_metadata` returns both rows, and in the footer's order, is DuckDB's behaviour (dependency, not read).

(b) **What the app shows.** It opens with wrong values and no word, whenever the first key is not the one meant. Nothing refuses because of the second key. If the first key is valid on its own, the app shows its CRS on `crsSummaryLine` (frontends/shell/src/admission/describeSummaryText.ts) and draws the WKB under it. If the keys name different primary columns, the app draws that column. No word says a second `geo` key exists. A refusal happens only if the first key is invalid on its own terms, as `engine.geo_metadata` and the like, shown by `RefusalBlock`.

(c) **What the probe's file needs.** One file whose footer holds two `geo` entries, differing only in CRS (for example LV95, then another x-first projected CRS), and a twin with the two entries swapped. The test records `Dataset::crs()` and the open's outcome for both files. A third pair, differing in `primary_column` over two binary columns at distinct extents, shows which geometry is streamed.

## 2. `wrong-values-file-duplicate-keys-inside-the-geo-json`

(a) **What the open path does.** `GeoMeta::parse` parses the whole string as an untyped `serde_json::Value` and reads members with `.get`. It has no duplicate check at any level: not at the top (`version`, `primary_column`, `columns`), not inside `columns`, not in a column's object (`encoding`, `crs`, `geometry_types`, `covering`, `bbox`). When serde_json builds a `Value` from an object with a repeated key, the last value replaces the earlier ones without an error (dependency, not read). That is how the duplicate is decided.

(b) **What the app shows.** It opens with wrong values and no word, whenever the last duplicate is not the one meant. The app shows whatever the last duplicate declares, on the same lines as in node 1. No refusal comes from the duplication itself.

(c) **What the probe's file needs.** A `geo` string written as raw text with a member repeated inside the primary column's object: two `crs` members (LV95, then another projected CRS). A second variant repeats `primary_column` at the top level, naming two binary columns at distinct extents. The test records which CRS or column the open took, and that nothing refused.

## 3. `wrong-values-file-two-columns-both-named-name`

(a) **What the open path does.**
- `probe_schema` names each resident field by DESCRIBE's bound name. In-tree tests record DuckDB reading the second of two byte-identical names as `<name>_1`: the doc comments of `a_covering_whose_name_two_columns_hold_byte_for_byte_refuses_the_open_by_name` (`bbox_1`) and `a_primary_column_whose_name_two_columns_hold_byte_for_byte_refuses_the_open_by_name` (`geometry_1`) in engine/tests/covering_case_collision.rs.
- `check_names_align` counts the columns only, so two against two passes.
- The file's own names are compared, ignoring ASCII case, only for the declared geometry (`check_geometry_column`) and the declared covering (`judge_covering` / `field_path_exists`). The test `case_twins_the_geo_metadata_does_not_name_open_with_the_covering_kept` pins that twins the geo metadata does not name refuse nothing.
- So the file opens. `name` binds the first column and `name_1` binds the second. `admit_projection_column` marks both projectable, and kernel/src/skp.rs's describe builder sends the resident names as `FieldInfo.name`, with no flag that a name was renamed.

(b) **What the app shows.** It opens right, in the sense that every value shown is one the file holds. But the second column appears under the name `name_1`, which the file does not hold. `projectionFor` projects both, the Feature tab lists `name` and `name_1` with their own values, and no word says one of the names was made by DuckDB. If the file also held a real `name_1`, DuckDB would read it as `name_1_1` (by the rule pinned for case twins in node 6), and the app's `name_1` would show the second `name`'s values: wrong values, no word. If the duplicated name is the geometry column or a covering column, the open refuses as `engine.geo_metadata` (the two tests named above).

(c) **What the probe's file needs.** Columns `id`, `geometry`, `name` (values "a0…") and `name` (values "b0…"), written by the byte-duplicate writer pattern in engine/tests/covering_case_collision.rs (`write` / `Fixture`). A variant adds a real `name_1` ("c0…"). The test records the resident names and each projected name's values.

## 4. `wrong-values-file-a-data-page-with-a-wrong-checksum`

(a) **What the open path does.** No engine or kernel symbol decides this. Nothing under engine/src matches `crc` or `checksum`. The DuckDB read is `read_parquet_file_only`, which passes only `hive_partitioning = 0`, and `CONFIGURE_SQL` sets three settings, none about checksums. So DuckDB's default for the bundled build decides. engine/Cargo.toml's comment names that build as DuckDB 1.5.5, and I did not read how it handles page checksums (dependency, not read). The LOD tier builder reads with arrow-rs, `parquet` built with `default-features = false, features = ["arrow", "snap"]`. As far as I know, arrow-rs checks page CRCs only when built with its `crc` feature, which is not enabled here (dependency, not read). `ContentPin` (engine/src/pin.rs) and `SourceDescriptor` hash the file's own bytes against an earlier hash of themselves, never against a page CRC.

(b) **What the app shows.** Cannot say from the code. If the bundled DuckDB does not check, a page that still decodes reaches the app as values: in an attribute column, on the Feature tab, with no word. In the geometry column, a shape is drawn unless `engine/src/wkb.rs` refuses the bytes mid-stream; that terminal reaches the app as `terminal_detail_of` text with `engine.wkb`. A page that fails to decode ends as `engine.query`. I did not read the shell's stream-failure surface.

(c) **What the probe's file needs.** An uncompressed, PLAIN-encoded file with a page CRC in its data page headers (the writer's, or patched in if the in-tree writer writes none). After writing, change one value byte of an Int64 attribute page, plus a control file with only the CRC byte changed. The test streams the attribute and compares it with what was written.

## 5. `case-sibling-column-and-extreme-timestamps-read-as-infinity`

(a) **What the open path does.**

The case half (ADV-2026-12-06-05 item 5 asks for the identity column among them):
- `probe_schema` keeps DuckDB's renames: the first spelling keeps its name and the later one gets `_1`. This is pinned by `hostile_names_colliding_after_case_folding_bind_one_column_each` and by `case_twins_the_geo_metadata_does_not_name_open_with_the_covering_kept`, whose resident names are `zone`, `Zone_1`, `ID_1`.
- `admit_identity` looks the identity up by byte equality in the resident schema.
- With `id` before `ID`, the resident `id` is the file's own. The native identity is admitted after the uniqueness scan, and `ID` becomes the attribute `ID_1`.
- With `ID` before `id`, the resident names are `ID` and `id_1`. The byte lookup for `id` misses, and the arm with no field opens on the session tier (`DatasetIdentity::new_session_ordinal`). The file's `id` becomes an ordinary attribute `id_1`.

The timestamp half:
- No path the app reaches reads a timestamp value. `admit_attribute_type` (engine/src/attributes.rs) admits no `Timestamp`, so `type_check` refuses projection. This is pinned by `every_type_still_refused_is_refused_by_the_gate` (Timestamp in microseconds).
- `filterable_column_type` refuses it as a filter column (`FilterError::ColumnNotFilterable`).
- Identity admits only the eight integer widths (`the_candidate_list_and_the_type_check_admit_exactly_the_same_types`).
- `probe_schema` is `LIMIT 0`. The sanity sample reads only covering columns, and the identity scan reads only the identity column.

(b) **What the app shows.** It opens right, values only, with these caveats:
- A case twin appears under DuckDB's name (`Zone_1`, `ID_1`, `id_1`), with no word.
- With `ID` first, the identity is the row position. The app's word for that is the `SESSION_IDENTITY_STATEMENT` text, shown by `sessionStatementLine`, which does not say the file's `id` was renamed.
- A timestamp is never shown, so no infinity reaches the app. The column is named in the Feature tab's `unprojectedLine` ("Fields not shown in this view: …"). Its describe row carries its Arrow type and `projectable: false`.
- With a third column spelled like a generated name, this becomes node 6's wrong-values case.

(c) **What the probe's file needs.** File A: `id` (UInt64 0…), `ID` (Int64 1000…), `zone` / `Zone` (Utf8). File B: the same with `ID` before `id`. Both carry a Timestamp column (micro and nano) holding i64::MAX and i64::MIN+1. The test records the identity class, the resident names, the projectable facts, and that no batch carries the timestamp column.

## 6. `engine-column-name-case-siblings`

(a) **What the open path does, against the 2026-10-23 check.**

Still holds:
- Fact A: DuckDB binds ASCII case-insensitively even when quoted. It is now written into `field_path_exists`'s doc comment as DuckDB's rule.
- Fact B, the renames: still pinned, now without `GEOMETRY` in the test.
- Identity: `admit_identity` still matches by byte against the resident schema. A declared identity named by describe's names binds the column DuckDB bound, so `Key_1` reads the file's `Key`. The LOD test `a_declared_identity_read_under_a_changed_name_is_tiered_from_the_column_duckdb_bound` now pins this for the tiers too. A declared spelling that DuckDB renamed is still refused with the detail "the file has no such column".
- Projection: unchanged (`admit_projection`, byte match).
- Predicates: unchanged. `namespace_admit` and `identity_alias_ambiguity` both match by byte. The sub-case of a file `ID` beside the `"id"` alias is still not established: I found no test beyond `duckdb_resolves_order_by_and_where_in_opposite_directions`.
- Session tier: whether the stream binds a file's own `file_row_number` is still not established for the stream.

Changed:
- **Geometry.** `check_geometry_column` now judges the declared name against the file's own names (`read_file_names`, from `parquet_schema`). It refuses a name that matches two of them ignoring case, and a name whose column is read under another name. Both refusals are `EngineError::GeoMetadata`; a name the file does not hold keeps the `Source` refusal. The 10-23 example (`geom`, `GEOM`, `GEOM_1` declared) is now refused by `a_primary_column_whose_name_collides_with_a_generated_name_refuses_the_open`. The `geometry` / `GEOMETRY` case that used to be refused with an untrue text now gets the "more than one name" text. So the silent wrong-column read 10-23 found for geometry is closed.
- **Covering.** Judged the same way (`judge_covering`).
- **Column count.** `check_names_align` is new.
- **LOD tier builder.** `identity_file_index` now takes the identity at the DuckDB-bound column's position and refuses a session-ordinal identity (`an_identity_with_no_column_of_its_own_in_the_file_is_refused_and_no_tier_is_written`). The geometry is still looked up by name in the footer (`column_index`), but the open's check now guarantees that name is that column's.

(b) **What the app shows.** By the file's own names, it opens with wrong values and no word. A file holding `Zone`, `Zone_1` and a real `Zone_1` shows the file's `Zone` values under `Zone_1` on the Feature tab, and that mapping is pinned as intended. A declared identity `Key_1` carries the file's `Key`. By describe's names it opens right. The geometry cases now refuse, with a word. Which yardstick applies is still the human's question in the node's summary.

(c) **What the probe's file needs.** The 10-23 P0 files, less geometry (now pinned):
- `zone` / `Zone` / `Zone_1` with distinct values, projected;
- u64 `key` / `Key` / `Key_1`, declared `Key_1`;
- a session-tier file carrying its own `file_row_number` (a constant 7), streamed;
- a mapped identity beside a file `ID`, filtered `ID >= k`.

## 7. Anything else
1. The yardstick question of 2026-10-23 (the file's names or the app's) is still open, and it decides the words for nodes 3, 5 and 6.
2. Every open refusal reaches the user through `RefusalBlock`: the code from `error_of` (for example `engine.geo_metadata`, `engine.source`, `engine.internal_inconsistency`) and the engine's message verbatim.
3. Nodes 1, 2 and 4 rest on dependency behaviour I could not read. The probe is what settles them.
4. The wire's `FieldInfo` carries no rename flag, and `spatial.exported_name` is set only where the Arrow export and DESCRIBE differ. So the app has no field from which it could say that a name is DuckDB's.
5. The covering half of nodes 1 and 2 (a key or duplicate that changes `covering`) would leave rows out of bbox queries silently, as in the covering-value fault.

## Files read
- engine/README.md (Owner's index)
- kernel/README.md (Owner's index)
- governance/PLAN.yaml (the six nodes)
- state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-10-…-row-45-for-the-human.md (item 4)
- state/directives/2026-12-06-the-humans-message-adv-2026-12-06-32-…-for-the-advisor.md (Grep lines on lab 11 only)
- state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-05-…-as-you.md (Grep, item 5)
- state/consults/2026-10-23-engine-column-name-case-siblings-lead-data-check.md
- engine/src/dataset.rs (`open_inner`, `geo_from_kv`, `read_kv_metadata`, `probe_schema`, `read_file_names`, `check_names_align`, `case_matches`, `judge_covering`, `field_path_exists`, `read_parquet_file_only`, `admit_identity`, `set_aside_outcome`, `run_identity_scan`, `check_geometry_column`)
- engine/src/geoparquet.rs (`GeoMeta::parse` and the structs above it)
- engine/src/attributes.rs (`admit_attribute_type`, `is_admitted_scalar`, `check_geometry_and_identity`, `type_check`, `admit_projection_column`, `admit_projection`, tests)
- engine/src/predicate.rs (`identity_alias_ambiguity`, `namespace_admit`, `filterable_column_type`, `filter_surrogate`, `engine_type_of_surrogate`, `literal_typed`)
- engine/src/identity.rs (the candidate-list test)
- engine/src/lod.rs (`read_manifest`, `write_tier`, `identity_file_index`, `column_index`, `read_ids`, `read_wkb_column`)
- engine/Cargo.toml
- engine/tests/b1_projection_hostile_names.rs (part)
- engine/tests/lod_tier_builder.rs (part)
- engine/tests/covering_case_collision.rs (part)
- kernel/src/skp.rs (the describe builder, `error_of`)
- frontends/shell/src/attributes/projection.ts
- frontends/shell/src/feature/FeatureTab.tsx (part)
- frontends/shell/src/admission/RefusalBlock.tsx
- Grep hits only: engine/src/pool.rs, engine/src/stream.rs, engine/tests/publish_stream.rs, frontends/shell/src/admission/describeSummaryText.ts, frontends/shell/src (open_dataset, session_statement)

Departures from the brief: none. I did not read protocol/: the wire codes were read where they are built, in kernel/src/skp.rs `error_of`. Against my own definition: no sha256, because I wrote no file; the custodian hashes the filed bytes.

Refused calls: none

REPORT PATH: state/consults/2026-12-16-wrong-values-at-the-open-group-lead-data-reading.md
