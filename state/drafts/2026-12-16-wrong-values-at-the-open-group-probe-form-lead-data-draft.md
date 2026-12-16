WRONG VALUES PROBE FORM: drafted; CASES 14; NOT WRITABLE 0; WHO SUPPLIES file 11, operator 1, cannot say 2; COVERING CASE in; LIMIT FILE does not fit; OPEN POINTS 8

Read only, in D:/wt/read-cov-1216r at ab4d8300. Nothing was run. I quote no code and no ruling. Every text below is paraphrase or my own form text, and every predicted message is derived from format strings and labelled as derived. "Dependency, not read" marks behaviour of the bundled DuckDB, serde_json or arrow-rs that the probe settles (ADV-2026-12-16-19 item 6). On NOT WRITABLE 0: no case is known to be unwritable by reading, but two depend on the run. N1 needs arrow-rs to keep two `geo` entries. N4 needs the bundled DuckDB to write a page checksum. Each records "not written" if its read-back shows otherwise.

## 1 and 2. The five lines and the cases

````text
Authority: ADV-2026-12-16-10 item 4 point 4; ADV-2026-12-16-19 items 1, 3, 4 and 6. The probe's form for the wrong-values group: the six nodes of lead-data's reading (state/consults/2026-12-16-wrong-values-at-the-open-group-lead-data-reading.md) and limit-file-bad-geometry-bytes-in-the-last-row-of-100000.
Scope: no tracked file changes. One untracked test file, engine/tests/wrong_values_probe.rs, in a worktree made for the tester. Generated files go only under the folder named by the environment variable WV_PROBE_DIR, which the tester's brief sets. The test never writes to a temp folder.
Change: none.
Tests: one test function, wrong_values_probe, run once as `cargo test -p spatial-engine --test wrong_values_probe -- --nocapture --test-threads=1`. It runs the 14 cases below in order. Each case runs on its own thread with its own CancelToken and a 120 s deadline. Every printed line begins `WV|<case>`. The only assertions are on setup: WV_PROBE_DIR is set and the folder exists. Nothing is asserted about any outcome, so one surprise does not hide the next case.
Out-of-scope: any fix; any app start; the lab and anything taken from it; the cargo registry (no one reads it, not to answer a compile error either); any new install or new dependency; any second run.

COMMON TO EVERY CASE
Writers. Two writers are used.
(W1) The local `write_raw(path, columns, kv)` in the test. It is modelled on `write` in engine/tests/covering_case_collision.rs: parquet 58's `parquet::arrow::ArrowWriter` with `WriterProperties::set_key_value_metadata`. It writes exactly the (name, ArrayRef) columns given, duplicate names included, and exactly the key/value entries given, in order. Writer defaults apply otherwise.
(W2) `spatial_engine::fixture::write_geoparquet` (the limit file) and `spatial_engine::fixture::write_hostile_names` (N4's source).
Geometry for a row i, unless stated: `spatial_engine::wkb::encode_polygon` of the ring [e,n],[e+1,n],[e+1,n+1],[e,n], with e = 2,600,000 + i and n = 1,200,000 + i. Ten rows, i = 0..9.
Standard geo text: version 1.1.0, primary_column geometry, encoding WKB, geometry_types ["Polygon"], crs = `spatial_engine::fixture::LV95_PROJJSON`. This is the shape `write_hostile_names` writes.
<LV95> stands for `fixture::LV95_PROJJSON`. <M> stands for include_str!("data/epsg3857.projjson"), the tracked engine/tests/data/epsg3857.projjson.

The test prints for every case:
- FILE: path, byte size, and sha256 (sha2, as covering_case_collision's sha256_file does).
- WROTE: every column as written, with its position, name, Arrow type and its ten values. Its values are taken from the arrays the test built, so a name the file holds twice prints both.
- KV: each footer entry, in the order DuckDB's `parquet_kv_metadata` returns it, read on `spatial_engine::fixture::configured_connection`: key, byte length, sha256 of the value, and for `geo` which template it is.
- OPEN: `Ok`, or `Err` with Display and Debug verbatim. Every open goes through `Dataset::open_cancellable` (or `open_with_declared_identity`) with the case's token.
- On Ok: `geometry_column()`, `geometry_encoding()`, `crs().identifier()` and `crs().source()`, `covering()` (Debug), `admission()` (Debug), `identity().source().as_envelope_value()`, `identity().uniqueness()`, `identity().verified_rows()`, and every `file_schema()` field with its position, name, data type and metadata (the `spatial.exported_name` key included).
- STREAM, per query: each row's id. For each projected name, that row's value as streamed, beside the value(s) the file holds under that name, or "the file holds no column named <x>". For an area query, also the true ids. The stream's end is printed as one of: `END clean`; `END Err` with Display and Debug verbatim; or `REFUSED` with Display and Debug verbatim. Decoding is from the Arrow IPC buffers, as `drain` in engine/tests/b1_projection_hostile_names.rs does.
"A word to the user" means an engine refusal (open, projection, filter or stream end), or a field of the admission record that names the fault. By the reading (its section 7, notes 2 and 4), nothing else the engine reports reaches the user as text.

THE G5 COLUMNS, shared by N1-a, N1-b, N2-a and N2-b (W1, ten rows, about 6 to 14 KB each by estimate, two PROJJSONs in the N1 files)
1. id: UInt64, values 0..9.
2. geometry: Binary, the standard polygon.
3. geom_far: Binary, the same polygon 10,000 m further east.
4. bbox: Struct of xmin, ymin, xmax, ymax (Float64), holding geometry's true bounds [e, n, e+1, n+1].
5. bbox_far: the same Struct, holding [e+1,000,000, n, e+1+1,000,000, n+1], which are wrong for both geometry columns.
Key X = {version 1.1.0, primary_column geometry, columns.geometry = {encoding WKB, geometry_types [Polygon], covering.bbox paths [bbox,xmin] [bbox,ymin] [bbox,xmax] [bbox,ymax], crs <LV95>}}.
Key Y = {version 1.1.0, primary_column geom_far, columns.geom_far = {encoding WKB, geometry_types [Polygon], covering.bbox paths into bbox_far, crs <M>}}.
G5 queries, each with bbox_crs set to the `crs().identifier()` the open took:
- Q0: no area.
- QN: [2,599,999, 1,199,999, 2,600,011, 1,200,011], geometry's true extent.
- QF: [2,609,999, 1,199,999, 2,610,011, 1,200,011], geom_far's true extent.
Calls: `stream_with_cancel` for the ids. For Q0 only, `stream_projected_with_cancel` with the empty projection (`resolve_projection(&[])`), re-encoding each streamed polygon to WKB as `wkb_by_id` in covering_case_collision.rs does, and printing which written column (geometry or geom_far) each id's geometry equals. True ids are computed from the written geometry of the column `geometry_column()` names.

CASES (a node | b file | c who supplies the name | d calls and prints beyond the common set | e prediction | f result line)

N1-a
(a) wrong-values-file-two-geo-keys-that-disagree.
(b) The G5 columns. Two kv entries, both keyed `geo`: X first, then Y. Ten rows, about 6 to 14 KB. If KV shows fewer than two `geo` entries, the writer did not keep both: print NOT WRITTEN.
(c) file.
(d) G5 queries Q0, QN, QF.
(e) PREDICTION (reading, section 1): the first key is taken; whether DuckDB returns both rows in footer order is a dependency, not read. Opens Ok on LV95, geometry and bbox; QN streams 0..9, QF streams nothing; no word about key Y.
(f) Opens on one key and nothing names the other: "wrong values without a word". Refused: "refused with a word to the user". Fewer than two keys kept: "not written".

N1-b
(a) As N1-a.
(b) The same, with the keys swapped: Y first, then X. Ten rows, about 6 to 14 KB.
(c) file.
(d) As N1-a. This file carries item 4's covering case for node 1.
(e) PREDICTION: opens on EPSG:3857, geom_far and bbox_far. QF streams nothing, though its true ids are 0..9, so ten rows are left out. No word.
(f) As N1-a, adding the ids QF leaves out.

N2-a
(a) wrong-values-file-duplicate-keys-inside-the-geo-json.
(b) The G5 columns. One `geo` entry, written as raw text, whose columns.geometry object repeats two members: {encoding WKB, geometry_types [Polygon], crs <LV95>, covering -> bbox, crs <M>, covering -> bbox_far}. Ten rows, about 5 to 10 KB.
(c) file.
(d) G5 queries. This file carries item 4's covering case for node 2.
(e) PREDICTION (reading, section 2): the later member wins (serde_json, dependency, not read). EPSG:3857 and bbox_far; QN streams nothing though its true ids are 0..9. No word.
(f) As N1-a.

N2-b
(a) As N2-a.
(b) The G5 columns. One `geo` entry, raw text: {version 1.1.0, primary_column geometry, primary_column geom_far, columns: {geometry: {encoding WKB, geometry_types [Polygon], covering -> bbox, crs <LV95>}, geom_far: {encoding WKB, geometry_types [Polygon], crs <LV95>}}}. Ten rows, about 5 to 10 KB.
(c) file.
(d) G5 queries.
(e) PREDICTION: the later primary_column wins, so Q0 streams geom_far. With no covering kept, QN and QF are refused with NoCoveringBbox: a word about the covering, not about the duplicate.
(f) As N1-a.

N3-a
(a) wrong-values-file-two-columns-both-named-name.
(b) W1. Columns: id (UInt64, 0..9), geometry, name (Utf8, a0..a9), name (Utf8, b0..b9). Standard geo text. Ten rows, about 4 to 7 KB.
(c) file.
(d) `resolve_projection` of every resident attribute name together, then Q0 through `stream_projected_with_cancel`.
(e) PREDICTION (reading, section 3): resident names name and name_1. name shows a0..a9 and name_1 shows b0..b9. No word.
(f) "right values under a name the file does not hold, without a word", or as observed.

N3-b
(a) As N3-a.
(b) As N3-a, plus a real name_1 (Utf8, c0..c9) last. Ten rows, about 4 to 7 KB.
(c) file.
(d) As N3-a.
(e) PREDICTION: resident names name, name_1 and name_1_1. Under name_1 the app shows b0..b9, the values of the file's second `name`. Under name_1_1 it shows c0..c9. No word.
(f) "wrong values without a word", or as observed.

N4
(a) wrong-values-file-a-data-page-with-a-wrong-checksum.
(b) The source: W2 `write_hostile_names(src, "id", [HostileColumn {name: "v", int: true}])`, which writes id, geometry and v (Int64, values 0..9).
  The probe file C0 is written by the bundled DuckDB, on `fixture::configured_connection`, in the COPY ... KV_METADATA statement shape of `spatial_engine::layout::write_clustered_variant`'s `rewrite`: COPY (SELECT id, geometry, (v*1000003 + 6510615555426900570)::BIGINT AS v FROM read_parquet('<src>')) TO '<C0>' (FORMAT PARQUET, COMPRESSION UNCOMPRESSED, KV_METADATA {geo: '<the source's geo value, single quotes doubled>'}).
  Then the test finds the column chunk offsets for v with arrow-rs `SerializedFileReader` metadata (`data_page_offset`, `dictionary_page_offset`). It finds the single offset of row 5's v as 8 little-endian bytes; if that offset is not unique, print NOT WRITTEN. It parses, by hand, the Thrift compact page header of the page that holds those bytes. After fields 1 to 3 (each field byte 0x15 then a varint), a next byte 0x15 means a crc (field 4) is present; any other byte means none.
  If a crc is present: C1 is a copy of C0 with row 5's lowest value byte XOR 0x01. C2 is a copy of C0 with the crc varint's first byte XOR 0x01.
  If no crc is present: print NOT WRITTEN with the header's first 32 bytes in hex. Nothing is patched in.
  arrow-rs cannot be the writer: Cargo.lock lists no crc32fast among parquet 58.4.0's dependencies, so its crc support is not built (an inference from the lockfile).
  Ten rows. About 4 to 8 KB per file, four files.
(c) file.
(d) For C0, C1 and C2: open, then project v over Q0. Print v as streamed, beside the written value and beside an arrow-rs read-back of the same file (no crc check is compiled in). Print the page header hex and whether a crc was found.
(e) PREDICTION: cannot say (reading, section 4: DuckDB's checksum handling is a dependency, not read).
(f) C1 is the node's line: "wrong values without a word", "refused with a word to the user", or "not written". C2 is a control, reported beside it ("opens right" or "refused with a word").

N5-a
(a) case-sibling-column-and-extreme-timestamps-read-as-infinity.
(b) W1. Columns:
  - id: UInt64, 500..509.
  - geometry.
  - ID: Int64, 1000..1009.
  - zone: Utf8, za0..za9.
  - Zone: Utf8, zb0..zb9.
  - ts_us: Timestamp(Microsecond): row 0 is i64::MAX, row 1 is i64::MIN+1, row i is i seconds otherwise.
  - ts_ns: Timestamp(Nanosecond), on the same pattern.
  Standard geo text. Ten rows, about 5 to 9 KB.
(c) file.
(d) Every resident attribute that is not a timestamp is projected together over Q0. Also printed, each verbatim:
  - `admit_projection(["ts_us"])` and `admit_projection(["ts_ns"])`;
  - `AdmittedPredicate::admit("ts_us > 0", &ds)`;
  - the field names of an unprojected Q0 batch.
  As a side witness labelled "DuckDB direct, not a product path": SELECT ts_us::VARCHAR, ts_ns::VARCHAR FROM read_parquet(...) on `configured_connection`.
(e) PREDICTION (reading, section 5): identity file:id, verified 10; ids 500..509. Resident names include ID_1 (showing 1000..) and Zone_1 (showing zb..). Both timestamp columns are refused for projection and filter, and no batch carries them.
(f) "right values under a name the file does not hold, without a word", or as observed.

N5-b
(a) As N5-a.
(b) The same columns with ID first: ID, geometry, id, zone, Zone, ts_us, ts_ns. Ten rows, about 5 to 9 KB.
(c) file.
(d) As N5-a.
(e) PREDICTION: resident names ID and id_1. Session-ordinal identity; the batch `id` column holds 0..9 while the file's id holds 500..509; id_1 shows 500..509. The only word is the session statement, which does not say the file's id was renamed.
(f) As observed. My default is "wrong values with a word" (open point 4).

N6-a
(a) engine-column-name-case-siblings.
(b) W1. Columns: id (UInt64, 0..9), geometry, zone (p0..p9), Zone (q0..q9), Zone_1 (r0..r9). Standard geo text. Ten rows, about 4 to 7 KB.
(c) file.
(d) All three resident attributes projected over Q0.
(e) PREDICTION (reading, section 6): resident names zone, Zone_1 and Zone_1_1. Under Zone_1 the app shows q.., the values of the file's Zone. Under Zone_1_1 it shows r... No word.
(f) "wrong values without a word", or as observed.

N6-b
(a) As N6-a.
(b) W1. Columns, with no id column:
  - key: UInt64, 0..9.
  - geometry.
  - Key: UInt64, 100..109.
  - Key_1: UInt64, 200..209.
  Standard geo text. Ten rows, about 4 to 6 KB.
(c) cannot say: a declared identity (ADV-2026-12-16-19 item 3).
(d) Three opens of the one file through `open_with_declared_identity`, declaring Key_1, then Key_1_1, then Key. For each: the identity facts, and Q0's ids beside the file's key, Key and Key_1 by row.
(e) PREDICTION: declaring Key_1 opens with ids 100..109, the file's Key. Declaring Key_1_1 gives 200..209. Declaring Key is refused IdentityUnusable with the no-such-column detail.
(f) Stated as observed, both ways (by the file's names and by the app's names), and sent to the advisor.

N6-c
(a) As N6-a.
(b) W1. Columns, with no id: geometry, file_row_number (Int64, the constant 7), zone (s0..s9). Standard geo text. Ten rows, about 3 to 6 KB.
(c) cannot say: the engine's own identity column name, `spatial_engine::FILE_ROW_NUMBER_COLUMN`, against a file column of the same name.
(d) Open. Q0's ids. Every resident attribute projected.
(e) PREDICTION: cannot say (reading: not established for the stream).
(f) As observed, to the advisor.

N6-d
(a) As N6-a.
(b) W1. Columns: parcel_key (UInt64, 0..9), geometry, ID (Int64, 109 - i). Standard geo text. Ten rows, about 3 to 6 KB.
(c) operator: the filter text.
(d) Open with the declared identity parcel_key. Two filters, each admitted with `AdmittedPredicate::admit`, then streamed over Q0 through `with_filter` with ID projected:
  - F1: `ID >= 105`;
  - F2: `id >= 5`.
  Print each one's ids and ID values, or its refusal verbatim. By the app's names, F1 should stream ids 0..4 and F2 ids 5..9.
(e) PREDICTION: F1 streams ids 0..4 (`namespace_admit` matches by byte; WHERE binds the base column). F2: cannot say (reading, section 6).
(f) Per filter, by the app's names: "opens right", "wrong values without a word" or "refused with a word to the user".

L
(a) limit-file-bad-geometry-bytes-in-the-last-row-of-100000.
(b) See item 4. 100,000 rows, about 0.5 to 1.5 MB.
(c) file.
(d) Queries L0, L1 and L2, as in item 4.
(e) PREDICTION: opens Ok. L0 streams the earlier batches, then ends with an Err item whose Display, derived from `EngineError::Wkb` and `Reader::take`'s format, would read wkb: truncated: wanted 8 bytes at 21. L1 ends clean with 99,999 rows. L2 ends with that Err and 0 rows.
(f) L0 and L2: "refused with a word to the user", with the count of rows streamed before the refusal. L1: "opens right".
````

## 3. Item 4's covering case: in, at no new file

- **Node 1:** in N1-b, and in N1-a if the second key is taken. Key Y's covering names bbox_far, which is offset 1,000,000 m east. Query QF, in the CRS the open took, would leave out all ten rows that meet it.
- **Node 2:** in N2-a. The repeated `covering` member names bbox_far. Query QN would leave out all ten rows if the later member wins.
- Both use the G5 columns, which the node files already need.

## 4. The limit file

The limit file does not fit the small bound of the other files. Those are about 3 to 14 KB each; this one is about 0.5 to 1.5 MB by estimate, far under any disk floor.

- **How it is written:** `spatial_engine::fixture::write_geoparquet` with a `FixtureSpec`: `geometry: GeometryMode::RowsWithBounds(rows)`, `with_covering_bbox: true`, and the defaults otherwise (identity NativeUnique ids 0..99,999, DeclaredLv95, SNAPPY, chunk 4,096, one row group).
- **Its rows:** rows 0..99,998 are one repeated polygon, unit square [2,600,000, 1,200,000] to [2,600,001, 1,200,001], with those bounds. Repeating the polygon lets dictionary encoding keep the file small. Row 99,999 is the same WKB cut to its first 21 bytes, with bounds [2,700,000, 1,300,000, 2,700,001, 1,300,001].
- **The queries:**
  - L0: no area.
  - L1: [2,599,999, 1,199,999, 2,600,002, 1,200,002], which leaves out the last row by its covering.
  - L2: [2,699,999, 1,299,999, 2,700,002, 1,300,002], which takes only the last row.
- **What the test records of the last row:**
  - its id (99,999), its 21 written bytes in hex, and its bounds;
  - arrow-rs's read-back of its bytes in hex;
  - for each query: the batch count, the rows streamed, the first and last id streamed, whether id 99,999 was streamed, the end verbatim (Display and Debug), and whether `next_into` then returned None.

## 5. The stops, one line each

1. A case's file is not what its writer was asked for (the writer errors, KV shows one `geo` entry, the v bytes are not unique, or no crc is found): the test prints NOT WRITTEN with the reason verbatim and goes on. The tester records "not written". No other writer and no patching are tried.
2. A build failure that is not in the test file: stop, quote it whole, change nothing.
3. A build failure in the test file: the tester corrects that file alone, from the compiler's text only (no registry read), at most two rounds, each recorded with the error quoted. Then stop.
4. An open or a stream that does not end within its case's 120 s: the test cancels that case's token, prints HUNG with what it was doing, waits 10 s, and goes to the next case. The tester records "cannot say" and does not rerun.
5. A panic inside a case: printed as PANIC with its message, recorded as "cannot say", and the run goes on.
6. The whole run past 30 minutes, or any call for a second run: stop. There is one run.
7. Porcelain after the run shows anything besides the one untracked test file: stop.
8. A drive below the floor the brief names, before or after the run: stop.
9. A call refused by any check: stop, and quote the refusal whole (ADV-2026-12-04-16 item 4).

## 6. What each node would be graded on (paraphrase of ADV-2026-12-16-10 item 4 point 4: each record takes its own result and is graded on it; a file that opens with values it does not hold and no word to the user would be S2 or worse)

- **Two geo keys:** whether the open silently takes one of two keys that disagree, so the app shows a CRS, a geometry column or a covering that the other key contradicts, and leaves rows out of an area query, with no word.
- **Duplicate members:** the same, for a member repeated inside the one `geo` key.
- **Two columns named name:** whether, under a name the file holds, the app shows another column's values with no word (wrong values), or only shows right values under a name DuckDB made (the lesser fault in what the user is told, ADV-2026-12-16-19 item 3).
- **Wrong checksum:** whether a page whose checksum disagrees reaches the app as values with no word, or is refused with a word.
- **Case sibling and timestamps:** whether a case twin or an extreme timestamp reaches the app as values the file does not hold under that name, or the identity falls silently to row position, with no word.
- **Case siblings, older node:** the same test under the file's names, under the app's names for the operator's filter, and to the advisor for the declared identity and file_row_number cases.
- **Limit file:** whether bad bytes in the last row are refused with a word, what the user is shown of the rows before them, and whether a view without that row is unharmed.

## 7. Open points (each with my default)

1. N1 and N2: a silent choice between two declarations the file holds, recorded as "wrong values without a word". Default: that wording, which is the reading's framing; the advisor grades.
2. N4 with no crc written: patching one in would mean rewriting the footer's offsets and page index by hand. Default: not done; the case is "not written".
3. N4's writer: a plain COPY on `fixture::configured_connection`, in `layout::write_clustered_variant`'s statement shape but UNCOMPRESSED, rather than that function itself (it needs a covering and writes SNAPPY, which hides the value bytes). Default: the plain COPY.
4. N5-b: the batch `id` column holds row positions while the file's id holds 500..509. Default: "wrong values with a word" (the session statement), with the rename unsaid; the advisor may read it otherwise.
5. Corrections to the test file after a build failure: at most two rounds. Default: two.
6. EPSG:3857 as the second CRS. No in-tree test opens a file declaring it, so a CRS refusal would be recorded as observed. Default: keep it.
7. The limit file's repeated polygon, which keeps it near 1 MB. Default: keep it.
8. The deadlines: 120 s per case, 30 minutes per run. Default: as stated.

## 8. Every file I read

- engine/README.md (Owner's index)
- kernel/README.md (Owner's index)
- state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-19-the-wrong-values-reading-taken-the-yardstick-answered-on-2026-10-23-the-probe-goes-on.md
- state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-10-the-readers-table-taken-its-node-closes-the-new-nodes-graded-and-placed-row-45-for-the-human.md
- state/consults/2026-12-16-wrong-values-at-the-open-group-lead-data-reading.md
- state/consults/2026-12-16-covering-value-fault-probe-tester-report.md
- governance/PLAN.yaml (the seven nodes)
- governance/forms/kernel/KERNEL-APPROVAL-MODULE-DOC-TRIM-SENTENCE-PREREGISTRATION.md (for the five-line shape)
- engine/Cargo.toml
- Cargo.lock (the parquet, arrow, duckdb, libduckdb-sys, serde_json and crc32fast entries)
- engine/src/fixture.rs (header, enums, `FixtureSpec`, `write_geoparquet`, `generate`, the hostile writers)
- engine/src/dataset.rs (`open_inner`, `geo_from_kv`, `read_kv_metadata`, `probe_schema`, `read_parquet_file_only`, `admit_identity`, the public API list)
- engine/src/geoparquet.rs (`GeoMeta::parse`)
- engine/src/stream.rs (`build_sql`, plus Grep hits for `with_filter`, `resolve_projection`, `admit_projection`, `stream_projected_with_cancel`)
- engine/src/identity.rs (`IdSource`, `FILE_ROW_NUMBER_COLUMN`)
- engine/src/wkb.rs (`PolygonBuilder::push_wkb`, `read_ring`, `Reader`)
- engine/src/layout.rs (`ClusterOrder`, `VariantSpec`, `write_clustered_variant`, `rewrite`)
- engine/tests/covering_case_collision.rs
- engine/tests/b1_projection_hostile_covering.rs
- engine/tests/b1_projection_hostile_names.rs (part)
- Grep hits only: engine/src/pool.rs, engine/src/error.rs, engine/src/crs.rs, engine/src/predicate.rs, engine/src/attributes.rs, engine/src/envelope.rs, engine/src/lod.rs, engine/src/crs_catalog.rs, engine/compat-corpus/RECORD.md, engine/compat-corpus/of-record (COPY lines), the engine/tests and engine/tests/data listings

Departures from the brief:
- I read Cargo.lock at the checkout's root, outside engine/, to learn whether parquet is built with crc32fast without reading the registry.
- I read one filed five-line form under governance/forms for its shape.
- Against my own definition: I did not read .claude/agents/architect.md, because this is a probe form, not a gated piece, and the brief's reads did not name it.
- No sha256 is given, because I wrote no file. The custodian hashes the filed bytes.

REPORT PATH: state/drafts/2026-12-16-wrong-values-at-the-open-group-probe-form-lead-data-draft.md

No call was refused.
