TWO GEO KEYS BY DUCKDB v1.5.5: D1 keys 2, order the user's first, differs in version, covering, crs, bbox; D2 keys 2, differs in nothing; D3 differs in primary_column; D4 differs in version; D5 keys 1; opened today 2 of 6, on the first key 1 (D1; D5 has a single key); cases that did not finish 0

Model: I observe myself as Sonnet 5.5 (claude-sonnet-5-5). No model override, no context handoff. No usage figures at hand.

Four failure classes as they apply to this harness:
- Interface the product exposes: opening goes through Dataset::open_cancellable and ds.stream_with_cancel (helper run_stream). Footers are read by the parquet crate and by parquet_kv_metadata over fixture::configured_connection. The writer is a plain duckdb::Connection::open_in_memory().
- Result claims point to real files: every claim below points to D:/wt-data/twokeys-1222/logs/t-03-run.log or the probe file.
- Operator-facing lines describe this commit: worktree detached at main 3e6e5ffc.
- Reaches the assertion: the run asserts nothing, as asked. Every case reached its TWO|<case>|END line.

## What the run did
- Writer: duckdb::Connection::open_in_memory(), not configured_connection. First statements: SET autoinstall_known_extensions=false and SET autoload_known_extensions=false. The log prints enable_geoparquet_conversion=true and version()=v1.5.5.
- Geometry column: made by CAST('POLYGON((...))' AS GEOMETRY) over text. GEOMETRY is a core type in the bundled source; no extension was needed. Table: id BIGINT, geometry GEOMETRY, [geom_far GEOMETRY], bbox STRUCT(xmin, ymin, xmax, ymax DOUBLE), cell VARCHAR, ten rows.
- Key order: D1's text is serialized by serde_json with members in alphabetical order (no preserve_order), so it is not in the order the brief listed.
- Build log shows "Compiling spatial-engine v0.0.0 (D:\wt\covtrial-1221\engine)".

## Table
"Open" means the product's open.

| Case | Asked | Keys in footer (parquet crate; parquet_kv_metadata gave the same keys, values and order) | Members in which key 0 and key 1 differ | What the open took | Streams |
|---|---|---|---|---|---|
| D0 | no KV_METADATA | 1: DuckDB's, version 1.0.0 | single key | refused FormatDefaultContradicted: no crs, so the CRS84 default applies, and bbox [2600000, 1200000, ...] leaves ±180/±90 | none |
| D1 | the user's right 1.1.0 key | 2: the user's first (len 1972), DuckDB's second (len 167) | JSON paths: version 1.1.0 vs 1.0.0; columns.geometry.covering vs missing; columns.geometry.crs vs missing; columns.geometry.bbox missing vs [2600000, 1200000, 2600010, 1200010]. All four are among the eight kept fields. Parsed: version, declared_crs, covering, crs_key and bbox differ; primary_column, encoding and geometry_types equal. | Ok on key 0: geometry, WKB, EPSG:2056 from File, types ["Polygon"], covering bbox, version 1.1.0 | Q0: 10 rows, ids 0..9, END clean |
| D2 | D0's key byte for byte | 2: identical (both len 167, same sha256) | 0 JSON paths; all eight parsed fields equal | refused, same FormatDefaultContradicted as D0 (version 1.0.0) | none |
| D3 | primary_column changed to geom_far, nothing else (the edit step printed a 1-path diff) | 2: the changed key first (len 275), DuckDB's second (len 275) | JSON path primary_column "geom_far" vs "geometry". Parsed: primary_column and bbox differ (bbox is read from the primary's column); the other six equal. | refused FormatDefaultContradicted, with geom_far's bbox [2700000, ...] | none: open refused, so the area stream was not made |
| D4 | D0's key with only the version 1.1.0 | 2: the changed key first, DuckDB's second | JSON path version 1.1.0 vs 1.0.0. Parsed: version differs; other seven equal. | refused FormatDefaultContradicted, under format rule geoparquet:1.1.0 | none |
| D5 | D1's key with GEOPARQUET_VERSION 'NONE' | 1: the user's key only | single key | Ok on that key: same facts as D1 | Q0: 10 rows, ids 0..9, END clean |

The eight fields GeoMeta keeps (printed in the log under D0 FIELDS; GeoMeta::parse in engine/src/geoparquet.rs):
- version: read from root `version`.
- primary_column: read from root `primary_column`.
- encoding: read from columns.<primary>.encoding.
- geometry_types: read from columns.<primary>.geometry_types (absent, empty list or names).
- declared_crs: read from columns.<primary>.crs when it is an object (identifier, definition text, axis order).
- covering: read from columns.<primary>.covering.bbox.
- crs_key: state of columns.<primary>.crs (Declared, ExplicitNull or Absent).
- bbox: read from columns.<primary>.bbox as 4 (or 6) numbers.

The parsed compare was my own, in the test, over the Debug text of each field of GeoMeta::parse (it could be called from a test). Both keys parsed Ok in every two-key case.

Geometry column in the file:
- D0, D1, D2, D3, D4: `geometry` is BYTE_ARRAY with no logical type in parquet_schema, and BLOB in DESCRIBE over an engine connection.
- D5: `geometry` is BYTE_ARRAY with logical type GeometryType(crs=<null>) in parquet_schema, and GEOMETRY in DESCRIBE.

Which key the open took is judged by matching primary_column, covering presence and version against the opened facts. D1 matches key 0 only; D5 matches its only key. For the refused cases there are no opened facts to match.

## Keys whole, byte-copied from the log
D0's key; also D1's second key, the second key of D2 and D4, and both keys of D2 (len 167, sha256 5e510e8d63057cb4c007349f8aaace4e823647a40f6e7fbc02eb6db9008df920):
```
{"version":"1.0.0","primary_column":"geometry","columns":{"geometry":{"encoding":"WKB","geometry_types":["Polygon"],"bbox":[2600000.0,1200000.0,2600010.0,1200010.0]}}}
```
D1's first key (len 1972, sha256 2d3e8eb6e092f25f498bb9e47a6d26b838df68960b9b2900f9173aa7b6bf314e), with the long crs once; D5's key is the same text, and in D5's log line the crs is replaced by "<crs len=1733 sha256=56cb44261ea2f11df573787d51642481763cf70996a3e2ed8b8def1a6188a6e2>":
```
{"columns":{"geometry":{"covering":{"bbox":{"xmax":["bbox","xmax"],"xmin":["bbox","xmin"],"ymax":["bbox","ymax"],"ymin":["bbox","ymin"]}},"crs":{"$schema":"https://proj.org/schemas/v0.5/projjson.schema.json","base_crs":{"coordinate_system":{"axis":[{"abbreviation":"Lat","direction":"north","name":"Geodetic latitude","unit":"degree"},{"abbreviation":"Lon","direction":"east","name":"Geodetic longitude","unit":"degree"}],"subtype":"ellipsoidal"},"datum":{"ellipsoid":{"inverse_flattening":299.1528128,"name":"Bessel 1841","semi_major_axis":6377397.155},"name":"CH1903+","type":"GeodeticReferenceFrame"},"id":{"authority":"EPSG","code":4150},"name":"CH1903+"},"conversion":{"method":{"id":{"authority":"EPSG","code":9815},"name":"Hotine Oblique Mercator (variant B)"},"name":"Swiss Oblique Mercator 1995","parameters":[{"id":{"authority":"EPSG","code":8811},"name":"Latitude of projection centre","unit":"degree","value":46.9524055555556},{"id":{"authority":"EPSG","code":8812},"name":"Longitude of projection centre","unit":"degree","value":7.43958333333333},{"id":{"authority":"EPSG","code":8813},"name":"Azimuth of initial line","unit":"degree","value":90},{"id":{"authority":"EPSG","code":8814},"name":"Angle from Rectified to Skew Grid","unit":"degree","value":90},{"id":{"authority":"EPSG","code":8815},"name":"Scale factor on initial line","unit":"unity","value":1},{"id":{"authority":"EPSG","code":8816},"name":"Easting at projection centre","unit":"metre","value":2600000},{"id":{"authority":"EPSG","code":8817},"name":"Northing at projection centre","unit":"metre","value":1200000}]},"coordinate_system":{"axis":[{"abbreviation":"E","direction":"east","name":"Easting","unit":"metre"},{"abbreviation":"N","direction":"north","name":"Northing","unit":"metre"}],"subtype":"Cartesian"},"id":{"authority":"EPSG","code":2056},"name":"CH1903+ / LV95","type":"ProjectedCRS"},"encoding":"WKB","geometry_types":["Polygon"]}},"primary_column":"geometry","version":"1.1.0"}
```
D3 key 0 (len 275, sha256 488452b74ec61931015c2df58f565687cf4ff89f95121bbb4ea0eeef70a415a4):
```
{"version":"1.0.0","primary_column":"geom_far","columns":{"geometry":{"encoding":"WKB","geometry_types":["Polygon"],"bbox":[2600000.0,1200000.0,2600010.0,1200010.0]},"geom_far":{"encoding":"WKB","geometry_types":["Polygon"],"bbox":[2700000.0,1200000.0,2700010.0,1200010.0]}}}
```
D3 key 1, DuckDB's own (len 275, sha256 b079e20b2980237c6af41bab10cf9b72dd7c89fa5ac44e77eae3d0dc438ebc59):
```
{"version":"1.0.0","primary_column":"geometry","columns":{"geometry":{"encoding":"WKB","geometry_types":["Polygon"],"bbox":[2600000.0,1200000.0,2600010.0,1200010.0]},"geom_far":{"encoding":"WKB","geometry_types":["Polygon"],"bbox":[2700000.0,1200000.0,2700010.0,1200010.0]}}}
```
D4 key 0 (len 167, sha256 f689cdf0c33e6833262c561b015ced8aef9705326ea399c9d744a6b2457897d9):
```
{"version":"1.1.0","primary_column":"geometry","columns":{"geometry":{"encoding":"WKB","geometry_types":["Polygon"],"bbox":[2600000.0,1200000.0,2600010.0,1200010.0]}}}
```
D4 key 1 is the D0 text above.

## What differs from the two gates' reading
- Confirmed: DuckDB 1.5.5 leaves two geo keys when the user passes KV_METADATA {geo: ...} with a GEOMETRY column; the user's key first, DuckDB's own appended, no check (D1, D2, D3, D4). parquet_kv_metadata and the parquet crate give the same order.
- Confirmed: GEOPARQUET_VERSION 'NONE' leaves one key (D5).
- Not in the gates' reading: with NONE the geometry column is written as the Parquet GEOMETRY logical type, and DESCRIBE over an engine connection shows GEOMETRY. D0 to D4 show BLOB.
- Beyond the gates' reading: a D2-style file (key 0 byte for byte equal to key 1) differs in nothing, so a refuse-if-keys-differ rule would pass it. The engine refuses it today anyway, for the absent crs on metre coordinates, not for the two keys.
- Bears on the rule's cost: four of the six files are refused today for no declared CRS, one key or two. D1 opens on the user's key; in D1 five of the eight GeoMeta fields differ between the keys (version, declared_crs, covering, crs_key, bbox).
- The first key is the user's in D1 to D4 (D2 shows nothing, the keys being identical).

## What the run does not show
- Any DuckDB version other than 1.5.5; any writer other than DuckDB.
- Whether DuckDB's own key would carry a crs when the column's type carries one: the cast made no CRS, so its key had none in these files.
- D3's area stream: the open was refused, so it was not made.
- Whether D0, D2, D3 or D4 would open with a CRS asserted (the refusal message offers it).
- Timing: none measured or claimed.

## Correction rounds
- Round 1: the first build failed with E0425 "cannot find function nm" in engine/tests/two_keys_probe.rs. I appended the nm helper from names23-as-run.rs.txt; the rebuild passed. No other correction.
- One run: rc=0, 1 test passed.
- Slips against the one-way-to-wait rule: I issued one no-op `echo waiting` call while a background call of mine ran, and I handed back an interim line before the run finished. The build and the one run were not affected.

## Hashes and sizes
- Test file D:/wt/covtrial-1221/engine/tests/two_keys_probe.rs (934 lines): sha256 abb2bf3d676d500d58b18a3215e042b6d5663ce7995f84b180b37e01f208b4d6.
- Log D:/wt-data/twokeys-1222/logs/t-03-run.log: 33804 bytes, sha256 aa69502c63011c050803e849542f5fc80c3e80ef9e5363b083aeee484139e75a.
- Other logs in D:/wt-data/twokeys-1222/logs: t-01-build.log, t-02-build.log, m-01-hold.txt, m-02-hold.txt, m-03-hold.txt.
- HEAD before and after: 3e6e5ffc862afa50e9c2ad81409e646ba5bf553b. Porcelain before: the four untracked probe files. After: the same four plus engine/tests/two_keys_probe.rs. Floor check before and after: /c above floor, /d above floor.

## Commands as run
Each heavy command ran in one background call in a shared hold (cd D:/wt/covtrial-1221 first). Environment: TMP and TEMP D:/wt-data/twokeys-1222/tmp, CARGO_TARGET_DIR=D:/wt-targets/i90-build-1220, CARGO_BUILD_JOBS=16, RUST_TEST_THREADS=16, TWOKEYS_FILES=D:/wt-data/twokeys-1222/files.
1. `timeout 3600 cargo test --release --locked -p spatial-engine --test two_keys_probe --no-run` (hold 60 min): failed at nm, log t-01-build.log.
2. The same command after the fix: rc=0, log t-02-build.log.
3. `timeout 900 cargo test --release --locked -p spatial-engine --test two_keys_probe -- --test-threads=1 --nocapture` (hold 15 min): rc=0, 1 test passed, log t-03-run.log.
Others: file reads, sed to assemble the test file, sha256sum, git rev-parse, git status --porcelain, and the floor check command.

Departures from the brief: the one-way-to-wait slips named under Correction rounds. Otherwise none.

REPORT PATH: state/consults/2026-12-22-a-file-duckdb-writes-with-the-users-own-geo-key-one-engine-run-tester-report.md

No call was refused.

---

The custodian's note, not the tester's words: the report as it was handed back, its lines without the two-space indent the message frame adds (12700 bytes, sha256 c75ff27a3a184a4a5c977e0a6d9ca3479dd28c09e696418b09fe551efc7b543e). An interim line came before it, and the custodian asked for the whole report once more; no run was added. The custodian compared the five key texts with the run's log, byte for byte, and the sizes and hashes of the log and of the test file: all as said. The run lines and the test file as run stand beside this report.
