DATES FILTERED, P3: DONE; statements 36; a constant of type DATE 36 of 36; a cast on the column none; pushed into the scan 32 of 36 (the other 4, the `IN` list, reach the scan as an optional filter only and are decided by a FILTER node above it); rows the same as the loop's 36 of 36; extensions loaded by preparing none; the control sees a cast yes

REPORT PATH: state/consults/2026-12-26-dates-filtered-step-2-probe-run-p3-tester-report.md

No row differs. One side finding: control K2 (a timestamp beside `d`, not an admitted filter) ends in a conversion error on file (a), whose days include the 32-bit extremes. No admitted spelling did.

**Model and handoff.** The harness note names claude-sonnet-5-6. I know of no override. There was no context handoff.

**Terms.** "36" is 9 filters, each with and without an area, over 2 files. The 8 control runs are not counted in it.

## Settings, extensions, connection

- **Connection:** the pool's own, `ds.connections().acquire(LeaseClass::Stream)`, after `Dataset::open`. The duckdb version printed was `v1.5.5`.
- **Three settings, both files:** `autoinstall_known_extensions`, `autoload_known_extensions` and `enable_geoparquet_conversion` all read `false`.
- **Optimiser setting, as the product's `prepare_float_filter` leaves it:** `disabled_optimizers` is empty without an area (`FilterPlan` `WholeFile`) and `statistics_propagation` with one (`ScanOnly`).
- **Loaded extensions:** `["core_functions", "json", "parquet"]` before. The same after each prepare, execute and explain, and at the end (SAME).
- **What preparing shows:** the path is a bound parameter, so the prepare alone does not bind the file. That is why the list was also read after execute and explain.

## Table

Each line is one composed text, run on both files. "Plan" is the date part of the physical plan's filter, byte for byte the same for A and B (compared by hash). With an area, the scan's filter list also holds `bbox.xmin<=2615500.0 AND bbox.xmax>=2602000.0 AND bbox.ymin<=1215500.0 AND bbox.ymax>=1202000.0`. "Rows" is the statement's ids, and SAME is against the loop.

| # | Filter | Area | Plan | Const DATE | Cast on `d` | In scan | Rows A | Rows B |
|---|---|---|---|---|---|---|---|---|
| F1 | `d >= DATE '2024-03-15'` | no | `d>='2024-03-15'::DATE` | yes | no | yes | SAME 9-15 | SAME 9-16 |
| F1 | same | yes | same | yes | no | yes | SAME 9-15 | SAME 9-15 |
| F2 | `d >= CAST('2024-03-15' AS DATE)` | no | `d>='2024-03-15'::DATE` | yes | no | yes | SAME 9-15 | SAME 9-16 |
| F2 | same | yes | same | yes | no | yes | SAME 9-15 | SAME 9-15 |
| F3 | `d >= '2024-03-15'::DATE` | no | `d>='2024-03-15'::DATE` | yes | no | yes | SAME 9-15 | SAME 9-16 |
| F3 | same | yes | same | yes | no | yes | SAME 9-15 | SAME 9-15 |
| F4 | `d BETWEEN DATE '2024-01-01' AND DATE '2024-12-31'` | no | `d>='2024-01-01'::DATE AND d<='2024-12-31'::DATE` | yes | no | yes | SAME 15 | SAME 5,6,7,9-12 |
| F4 | same | yes | same | yes | no | yes | SAME 15 | SAME 5,6,7,9-12 |
| F5 | `d IN (DATE '2024-03-15', DATE '2024-03-16')` | no | scan `optional: d IN ('2024-03-15'::DATE, '2024-03-16'::DATE)`; FILTER `((d = '2024-03-15'::DATE) OR (d = '2024-03-16'::DATE))` | yes | no | optional only | SAME 15 | SAME 9,10,11 |
| F5 | same | yes | same | yes | no | optional only | SAME 15 | SAME 9,10,11 |
| F6 | `d = DATE '2024-03-15' AND zone = 'a'` | no | `d='2024-03-15'::DATE`, `zone='a'` | yes | no | yes | SAME 15 | SAME 9 |
| F6 | same | yes | same | yes | no | yes | SAME 15 | SAME 9 |
| F7 | `d IS NOT DISTINCT FROM DATE '2024-03-15'` | no | `(d IS NOT DISTINCT FROM '2024-03-15'::DATE)` | yes | no | yes | SAME 15 | SAME 9,10 |
| F7 | same | yes | same | yes | no | yes | SAME 15 | SAME 9,10 |
| F8 | `d >= date('2024-03-15')` | no | `d>='2024-03-15'::DATE` | yes | no | yes | SAME 9-15 | SAME 9-16 |
| F8 | same | yes | same | yes | no | yes | SAME 9-15 | SAME 9-15 |
| F9 | `d >= TREAT('2024-03-15' AS DATE)` | no | `d>='2024-03-15'::DATE` | yes | no | yes | SAME 9-15 | SAME 9-16 |
| F9 | same | yes | same | yes | no | yes | SAME 9-15 | SAME 9-15 |
| K1 | `CAST(d AS VARCHAR) >= '2024-03-15'` | no | `(CAST(d AS VARCHAR) >= '2024-03-15')` | no | **yes** | expression filter | 1,3,9,10,12-15 | 9-16 |
| K1 | same | yes | same | no | **yes** | expression filter | 3,9,10,12-15 | 9-15 |
| K2 | `d >= CAST('2024-03-15 00:00:00' AS TIMESTAMP)` | no | `(CAST(d AS TIMESTAMP) >= '2024-03-15 00:00:00'::TIMESTAMP)` | no (TIMESTAMP) | **yes** | expression filter | error | 9-16 |
| K2 | same | yes | same | no (TIMESTAMP) | **yes** | expression filter | error | 9-15 |

For all nine product filters the plan compares the bare column `d` with a constant of type DATE, whichever spelling was used; the `IN` list alone is decided above the scan. It does not show how many row groups or bytes the scan skipped, what another library version plans, or anything about a filter that went through admission, which does not admit a date yet.

**The K2 error on file (a), verbatim:** `Conversion Error: Type INT32 with value 5877642-06-23 (BC) can't be cast to the destination type INT64 when casting from source column d` (with an area the value is `5877642-06-25 (BC)`).

**The constant's type** is named in the plan text (`::DATE`). It was also read from `json_serialize_plan(<statement>, optimize := true)`: every one of the 36 carries constants of type `DATE` in the scan's `table_filters` (with `VARCHAR` for `zone` and `DOUBLE` for the area) and no `BOUND_CAST`. K1 and K2 show a cast on a column there. That second view takes a text, so there the path and area numbers were written in. The unoptimised logical plan writes `(d >= CAST('2024-03-15' AS DATE))`, a cast of the constant that the optimiser folds.

**Stop 5 of the form: not met.** No admitted spelling shows a cast on the column, and no extension was loaded.

## Composed texts

Each is the line below with the filter of the table in the parentheses. Every one is printed whole in the run logs on a line starting `SQL`.

```
SELECT "id" AS "id", "geometry" FROM read_parquet(?, hive_partitioning = 0) WHERE (<filter>)
SELECT "id" AS "id", "geometry" FROM read_parquet(?, hive_partitioning = 0) WHERE (<filter>) AND "bbox"."xmin" <= ? AND "bbox"."xmax" >= ? AND "bbox"."ymin" <= ? AND "bbox"."ymax" >= ?
```

## Two plans whole (file (b), F1, optimised logical and physical)

Without an area:

```
WHOLEPLAN B F1 NOAREA [logical_opt]
┌───────────────────────────┐
│         PROJECTION        │
│    ────────────────────   │
│        Expressions:       │
│             id            │
│          geometry         │
│                           │
│          ~3 rows          │
└─────────────┬─────────────┘
┌─────────────┴─────────────┐
│        READ_PARQUET       │
│    ────────────────────   │
│          Filters:         │
│   d>='2024-03-15'::DATE   │
│                           │
│          ~3 rows          │
└───────────────────────────┘

WHOLEPLAN B F1 NOAREA [physical_plan]
┌───────────────────────────┐
│        READ_PARQUET       │
│    ────────────────────   │
│         Function:         │
│        READ_PARQUET       │
│                           │
│        Projections:       │
│             id            │
│          geometry         │
│                           │
│          Filters:         │
│   d>='2024-03-15'::DATE   │
│                           │
│          ~3 rows          │
└───────────────────────────┘
```

With an area:

```
WHOLEPLAN B F1 AREA [logical_opt]
┌───────────────────────────┐
│         PROJECTION        │
│    ────────────────────   │
│        Expressions:       │
│             id            │
│          geometry         │
│                           │
│          ~3 rows          │
└─────────────┬─────────────┘
┌─────────────┴─────────────┐
│        READ_PARQUET       │
│    ────────────────────   │
│          Filters:         │
│   d>='2024-03-15'::DATE   │
│  bbox.xmin<=2615500.0 AND │
│  bbox.xmax>=2602000.0 AND │
│  bbox.ymin<=1215500.0 AND │
│    bbox.ymax>=1202000.0   │
│                           │
│          ~3 rows          │
└───────────────────────────┘

WHOLEPLAN B F1 AREA [physical_plan]
┌───────────────────────────┐
│        READ_PARQUET       │
│    ────────────────────   │
│         Function:         │
│        READ_PARQUET       │
│                           │
│        Projections:       │
│             id            │
│          geometry         │
│                           │
│          Filters:         │
│   d>='2024-03-15'::DATE   │
│  bbox.xmin<=2615500.0 AND │
│  bbox.xmax>=2602000.0 AND │
│  bbox.ymin<=1215500.0 AND │
│    bbox.ymax>=1202000.0   │
│                           │
│          ~3 rows          │
└───────────────────────────┘
```

## Files read

- **How I looked:** a second connection, `fixture::configured_connection`, ran every statement with the same optimiser setting and `CALL enable_logging('FileSystem')`, and `duckdb_logs_parsed('FileSystem')` was then read.
- **What it showed, per file:** one distinct path, the opened file (`CLOSE,OPEN,READ`). `path` in the statement and in the plan's `function_data.files` is that one file too.
- **After asking for the extension list:** two more paths appear, both `.duckdb_extension.info` files under <profile>. They come from `duckdb_extensions()`, which the instrument calls, not from the statements.
- **What it cannot show:** reads that do not pass through the library's file layer, anything at operating-system level, and what the pool connection itself opens (the log is on the second connection, over prepare and execute, not over explain).

## The two data files (`D:/wt-data/dates2-p3-1224/files`)

| File | Made by | Row groups | Size | sha256 |
|---|---|---|---|---|
| `date-a-one-group.parquet` | `spatial_engine::fixture::write_date_column` (the writer of step 1's tests), 16 rows, one missing `d` | 1 | 6911 | `8cfdbf456e1b8dcf5bf1bdf9a3d157a9c3240c6106cfad1b5a648da95c543b0e` |
| `date-b-four-groups.parquet` | the module's `write_b` (`ArrowWriter`, the same columns, a flush per 4 rows), 16 rows, one missing `d` | 4: 2023-01-01..2023-12-31, 2024-01-01..2024-03-14, 2024-03-15..2024-06-26, 2025-01-01..2026-01-01 | 11867 | `11b2536df3839fbec2a31ce50a91da99ae20551478eae86246dbe1a917fecd9e` |

Both were accepted by `Dataset::open`. The area was x 2602000 to 2615500, y 1202000 to 1215500, which holds ids 2 to 15.

## Commands, exit codes, logs (`D:/wt-data/dates2-p3-1224/w`)

The test command, each run inside a shared hold with `cd D:/wt/dates2-p3-1224` first:

```
TMP=D:/wt-data/dates2-p3-1224/tmp TEMP=D:/wt-data/dates2-p3-1224/tmp CARGO_TARGET_DIR=D:/wt-targets/dates2-p3-1224 CARGO_BUILD_JOBS=16 RUST_TEST_THREADS=16 timeout 5400 cargo test --locked -p spatial-engine --lib date_plan_probe -- --nocapture --test-threads=1
```

No feature flag was needed; the crate's self dev-dependency turns `fixture` on.

| Run | Log | rc | Note |
|---|---|---|---|
| 1 | `w-02-run1.log` | 0 | first instrument |
| 2 | `w-05-run2.log` | 0 | corrected; `1 passed; 0 failed` |
| 3 | `w-06-run3.log` | 0 | the same instrument again |

- **Run 2 against run 3:** 937 and 937 lines of probe output, 0 differing.
- **Run 1 against run 2:** 0 differing lines outside the file-log section.
- **Sizes and hashes of the logs:** 258659, 253490 and 253424 bytes; sha256 of run 2 is `69bf0371b43bacaeaec5f565f6eda42b44c527f8140e7461fa935c87368a8c80`.
- **Do not file `w-02-run1.log` as it is:** it holds two paths under <profile>.
- **Other scripts:** `w-03-edit.cjs` made the correction; `w-07-read.cjs` compared the runs and read the serialised plans.

## Hold lines and floor checks

`m-01-hold.txt` (run 1) holds repeated waiting lines; the two distinct ones, then the hold and release, verbatim:

```
MACHINE_WAITING shared: turn of SpatialIDE held by pid 69248 since 2026-12-25T23:30:56.644Z; earlier request of SpatialIDE waiting, pid 81404
MACHINE_WAITING shared: turn of SpatialIDE held by pid 60472 since 2026-12-25T23:40:53.815Z
MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:79688 also=bash.exe:51348 (commands started from now on inherit it; release when done)
MACHINE_RELEASED project=SpatialIDE shell=bash.exe:79688 affinity=FFFF (cores 0-15)
```

`m-02-hold.txt` (runs 2 and 3, one hold):

```
MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:79612 also=bash.exe:11636 (commands started from now on inherit it; release when done)
MACHINE_RELEASED project=SpatialIDE shell=bash.exe:79612 affinity=FFFF (cores 0-15)
```

Every floor check read `/c above floor` and `/d above floor`: before the work, before and after each hold, and at the end.

## Worktree after

HEAD is `c3dbb85745d0bdf5a643faa918809b25a365b1a6`; the status was empty at the start. It now shows ` M engine/src/stream.rs` alone, numstat `491 0` (additions only). Nothing is staged, committed or removed; everything is left in place.

## The four failure classes, for this harness

1. **Interface:** crate-internal symbols (`build_sql`, `float_filter`, `prepare_float_filter`, the pool lease, `Dataset::open`), not SKP and not `Dataset::stream`. The filter is built with `unchecked_for_composition_test`.
2. **Claims point to something that exists:** the logs and files named above.
3. **Operator-facing lines in a results file:** none written by me.
4. **Tests reach their assertion:** the one test ran to its end in all three runs. Its assertions are only on the instrument (row-group count, groups not overlapping); the library's answers are printed, not asserted.

## Departures and limits

1. **One correction (of five allowed):** run 1 asked for the extension list on the logging connection before reading its file log, so the log showed the instrument's own reads. The module now reads the log first, and once more afterwards.
2. To apply it I truncated `engine/src/stream.rs` to its 251200 bytes (sha256 `74fb63f90d323efe4adfb9530ba5d2290f6dee14b6d866c37b6ee0ed23008a5a`, status empty) and appended the corrected module. Only my own addition was touched.
3. Runs 2 and 3 shared one hold. The data files were written once, by run 1, and reused.
4. File (b) is written by the module, because `write_date_column` makes one row group.
5. I read the brief's "area column" as the covering box `bbox`. There is no numeric `area` column.
6. Rows were read with `stmt.query`, not the product's `stream_arrow`.
7. The unchecked filter names no referenced columns. An admitted one would name `d` and `zone`, neither a float, so by `float_filter` the settings would be the same.
8. The view options are those of `Dataset::stream_with_cancel`: `IndexUse::Off`, `Unordered`, no projection.
9. On the leased connection I set `explain_output = 'all'`, and used `EXPLAIN (FORMAT JSON)` beside plain `EXPLAIN`.
10. After starting run 1 I made one call that read the hold file and looked for the log before the completion notice had come. That is against the one way to wait. It changed nothing.

## The module

`D:/wt-data/dates2-p3-1224/w/w-04-module.rs`, 20796 bytes, sha256 `52897e33214f8a073a94e581734f29fbd728f44b53b06cac73906b466616559b`:

```rust

// ---- Probe run P3 (dates filtered, step 2): uncommitted, never staged -----------------------------
#[cfg(test)]
mod date_plan_probe {
    use super::*;
    use crate::pool::LeaseClass;
    use arrow::array::{
        ArrayRef, BinaryArray, Date32Array, Float64Array, StringArray, StructArray, UInt64Array,
    };
    use arrow::datatypes::{Field, Fields, Schema};
    use arrow::record_batch::RecordBatch;
    use parquet::arrow::ArrowWriter;
    use parquet::file::metadata::KeyValue;
    use parquet::file::properties::WriterProperties;
    use serde_json::{json, Value};
    use std::path::Path;

    const DIR: &str = "D:/wt-data/dates2-p3-1224/files";
    const D: i32 = 19_797; // 2024-03-15
    const Y0: i32 = 19_723; // 2024-01-01
    const Y1: i32 = 20_088; // 2024-12-31

    /// The days of file (b), four to a row group; no group's days overlap another's.
    const B_DAYS: [Option<i32>; 16] = [
        Some(19_358),
        Some(19_400),
        Some(19_500),
        Some(19_722),
        Some(19_723),
        Some(19_750),
        Some(19_796),
        None,
        Some(19_797),
        Some(19_797),
        Some(19_798),
        Some(19_900),
        Some(20_089),
        Some(20_200),
        Some(20_300),
        Some(20_454),
    ];

    fn zone_of(i: usize) -> &'static str {
        if i % 2 == 0 {
            "a"
        } else {
            "b"
        }
    }

    fn box_of(id: usize) -> [f64; 4] {
        let x = 2.6e6 + 1e3 * id as f64;
        let y = 1.2e6 + 1e3 * id as f64;
        [x, y, x + 500.0, y + 500.0]
    }

    /// File (b): the columns of `fixture::write_date_column`, one `ArrowWriter` flush per four rows.
    fn write_b(path: &Path) {
        let boxes: Vec<[f64; 4]> = (1..=B_DAYS.len()).map(box_of).collect();
        let polygons = BinaryArray::from_iter_values(boxes.iter().map(|b| {
            crate::wkb::encode_polygon(&[vec![
                [b[0], b[1]],
                [b[2], b[1]],
                [b[2], b[3]],
                [b[0], b[3]],
                [b[0], b[1]],
            ]])
        }));
        let names = ["xmin", "ymin", "xmax", "ymax"];
        let leaves = Fields::from(
            names
                .map(|n| Field::new(n, DataType::Float64, false))
                .to_vec(),
        );
        let leaf = |c: usize| -> ArrayRef {
            Arc::new(Float64Array::from_iter_values(boxes.iter().map(|b| b[c])))
        };
        let bbox = StructArray::new(leaves, (0..4).map(leaf).collect(), None);
        let zones: Vec<&str> = (0..B_DAYS.len()).map(zone_of).collect();
        let cols: Vec<(&str, ArrayRef, bool)> = vec![
            (
                "id",
                Arc::new(UInt64Array::from_iter_values(1..=B_DAYS.len() as u64)),
                false,
            ),
            ("geometry", Arc::new(polygons), false),
            ("d", Arc::new(Date32Array::from(B_DAYS.to_vec())), true),
            ("zone", Arc::new(StringArray::from(zones)), true),
            ("bbox", Arc::new(bbox), false),
        ];
        let schema = Arc::new(Schema::new(
            cols.iter()
                .map(|(n, a, nullable)| Field::new(*n, a.data_type().clone(), *nullable))
                .collect::<Vec<_>>(),
        ));
        let batch = RecordBatch::try_new(
            schema.clone(),
            cols.into_iter().map(|(_, a, _)| a).collect(),
        )
        .unwrap();
        let p = |n: &str| json!(["bbox", n]);
        let covering =
            json!({"xmin": p("xmin"), "ymin": p("ymin"), "xmax": p("xmax"), "ymax": p("ymax")});
        let crs: Value = serde_json::from_str(crate::fixture::LV95_PROJJSON).unwrap();
        let geo = json!({"version": "1.1.0", "primary_column": "geometry", "columns": {"geometry": {
            "encoding": "WKB", "geometry_types": ["Polygon"], "crs": crs,
            "covering": {"bbox": covering}}}})
        .to_string();
        let props = WriterProperties::builder()
            .set_key_value_metadata(Some(vec![KeyValue::new("geo".to_string(), geo)]))
            .build();
        let mut w =
            ArrowWriter::try_new(std::fs::File::create(path).unwrap(), schema, Some(props))
                .unwrap();
        for g in 0..4 {
            w.write(&batch.slice(g * 4, 4)).unwrap();
            w.flush().unwrap();
        }
        w.close().unwrap();
    }

    fn one_text(conn: &duckdb::Connection, sql: &str) -> String {
        conn.query_row(sql, [], |r| r.get::<_, String>(0))
            .unwrap_or_else(|e| format!("ERROR: {e}"))
    }

    fn loaded(conn: &duckdb::Connection) -> Vec<String> {
        let mut stmt = conn
            .prepare("SELECT extension_name FROM duckdb_extensions() WHERE loaded ORDER BY 1")
            .unwrap();
        let rows = stmt.query_map([], |r| r.get::<_, String>(0)).unwrap();
        rows.map(|r| r.unwrap()).collect()
    }

    fn settings(conn: &duckdb::Connection, label: &str) {
        for name in [
            "autoinstall_known_extensions",
            "autoload_known_extensions",
            "enable_geoparquet_conversion",
        ] {
            println!(
                "SETTING [{label}] {name} = {}",
                one_text(conn, &format!("SELECT current_setting('{name}')::VARCHAR"))
            );
        }
    }

    fn explain(
        conn: &duckdb::Connection,
        prefix: &str,
        sql: &str,
        params: &[&dyn ToSql],
    ) -> Vec<(String, String)> {
        let mut stmt = conn.prepare(&format!("{prefix} {sql}")).unwrap();
        let mut rows = stmt.query(params).unwrap();
        let mut out = Vec::new();
        while let Some(r) = rows.next().unwrap() {
            out.push((r.get::<_, String>(0).unwrap(), r.get::<_, String>(1).unwrap()));
        }
        out
    }

    fn walk(node: &Value, out: &mut Vec<String>) {
        if let Value::Array(a) = node {
            for n in a {
                walk(n, out);
            }
            return;
        }
        let name = node["name"].as_str().unwrap_or("?").trim();
        let mut line = name.to_string();
        if let Some(info) = node["extra_info"].as_object() {
            for key in ["Function", "Filters", "Expression", "Expressions", "Conditions"] {
                if let Some(v) = info.get(key) {
                    line.push_str(&format!(" | {key}={v}"));
                }
            }
        }
        out.push(line);
        if let Some(c) = node.get("children") {
            walk(c, out);
        }
    }

    struct Case {
        name: &'static str,
        filter: &'static str,
        control: bool,
        keep: fn(Option<i32>, &str) -> Option<bool>,
    }

    fn cases() -> Vec<Case> {
        fn c(
            name: &'static str,
            filter: &'static str,
            keep: fn(Option<i32>, &str) -> Option<bool>,
        ) -> Case {
            Case {
                name,
                filter,
                control: false,
                keep,
            }
        }
        let mut v = vec![
            c("F1", "d >= DATE '2024-03-15'", |d, _| d.map(|d| d >= D)),
            c("F2", "d >= CAST('2024-03-15' AS DATE)", |d, _| {
                d.map(|d| d >= D)
            }),
            c("F3", "d >= '2024-03-15'::DATE", |d, _| d.map(|d| d >= D)),
            c(
                "F4",
                "d BETWEEN DATE '2024-01-01' AND DATE '2024-12-31'",
                |d, _| d.map(|d| d >= Y0 && d <= Y1),
            ),
            c(
                "F5",
                "d IN (DATE '2024-03-15', DATE '2024-03-16')",
                |d, _| d.map(|d| d == D || d == D + 1),
            ),
            c("F6", "d = DATE '2024-03-15' AND zone = 'a'", |d, z| {
                d.map(|d| d == D && z == "a")
            }),
            c("F7", "d IS NOT DISTINCT FROM DATE '2024-03-15'", |d, _| {
                Some(d == Some(D))
            }),
            c("F8", "d >= date('2024-03-15')", |d, _| d.map(|d| d >= D)),
            c("F9", "d >= TREAT('2024-03-15' AS DATE)", |d, _| {
                d.map(|d| d >= D)
            }),
        ];
        for (name, filter) in [
            ("K1", "CAST(d AS VARCHAR) >= '2024-03-15'"),
            ("K2", "d >= CAST('2024-03-15 00:00:00' AS TIMESTAMP)"),
        ] {
            v.push(Case {
                name,
                filter,
                control: true,
                keep: |_, _| None,
            });
        }
        v
    }

    #[test]
    fn the_plan_of_the_engines_own_statement_over_a_date_column() {
        std::fs::create_dir_all(DIR).unwrap();
        let a = format!("{DIR}/date-a-one-group.parquet");
        let b = format!("{DIR}/date-b-four-groups.parquet");
        if !Path::new(&a).exists() {
            crate::fixture::write_date_column(Path::new(&a));
        }
        if !Path::new(&b).exists() {
            write_b(Path::new(&b));
        }
        // (b)'s groups must not overlap, by the days the module wrote.
        for g in 1..4 {
            let before = B_DAYS[(g - 1) * 4..g * 4].iter().flatten().max().unwrap();
            let after = B_DAYS[g * 4..(g + 1) * 4].iter().flatten().min().unwrap();
            assert!(before < after, "the groups of file (b) overlap at {g}");
        }
        // Ids 2 to 15 lie in the area, ids 1 and 16 outside it.
        let area = Bbox {
            xmin: 2_602_000.0,
            ymin: 1_202_000.0,
            xmax: 2_615_500.0,
            ymax: 1_215_500.0,
        };
        let mut groups_seen = Vec::new();
        for (file, path, days) in [
            ("A", &a, crate::fixture::DATE_COLUMN_DAYS),
            ("B", &b, B_DAYS),
        ] {
            println!("==== FILE {file} {path}");
            let meta = crate::fixture::configured_connection().unwrap();
            let lit = path.replace('\'', "''");
            let mut groups = 0usize;
            {
                let mut stmt = meta
                    .prepare(&format!(
                        "SELECT row_group_id, row_group_num_rows, coalesce(stats_min_value, '-'), \
                         coalesce(stats_max_value, '-'), type FROM parquet_metadata('{lit}') \
                         WHERE path_in_schema = 'd' ORDER BY 1"
                    ))
                    .unwrap();
                let mut rows = stmt.query([]).unwrap();
                while let Some(r) = rows.next().unwrap() {
                    groups += 1;
                    println!(
                        "ROWGROUP {file} {} rows={} d_min={} d_max={} physical={}",
                        r.get::<_, i64>(0).unwrap(),
                        r.get::<_, i64>(1).unwrap(),
                        r.get::<_, String>(2).unwrap(),
                        r.get::<_, String>(3).unwrap(),
                        r.get::<_, String>(4).unwrap()
                    );
                }
            }
            groups_seen.push(groups);
            println!("DAYS {file} {days:?}");

            let ds = Dataset::open(Path::new(path)).expect("the opening accepts the file");
            println!("OPENED {file}; duckdb {}", ds.duckdb_version().unwrap());
            let duck_path =
                crate::dataset::duckdb_literal_path(ds.path().to_str().expect("utf-8"));
            let lease = ds.connections().acquire(LeaseClass::Stream).expect("lease");
            let conn = lease.connection();
            settings(conn, file);
            println!(
                "SETTING [{file}] disabled_optimizers = '{}'",
                one_text(conn, "SELECT current_setting('disabled_optimizers')")
            );
            let before = loaded(conn);
            println!("LOADED {file} before: {before:?}");
            conn.execute_batch("SET explain_output = 'all'").unwrap();

            // A second connection, configured the same way, that logs the files the library opens.
            let logging = crate::fixture::configured_connection().unwrap();
            match logging.execute_batch("CALL enable_logging('FileSystem')") {
                Ok(()) => println!("LOG {file} FileSystem logging on"),
                Err(e) => println!("LOG {file} FileSystem logging NOT available: {e}"),
            }

            for case in cases() {
                for with_area in [false, true] {
                    let tag = format!(
                        "{file} {} {}",
                        case.name,
                        if with_area { "AREA" } else { "NOAREA" }
                    );
                    println!("---- CASE {tag}");
                    let mut q = ViewportQuery::all().with_filter(
                        AdmittedPredicate::unchecked_for_composition_test(case.filter.to_string()),
                    );
                    if with_area {
                        q.bbox = Some(area);
                    }
                    // The options of `Dataset::stream_with_cancel`, the product's view entry.
                    let (sql, plan) = ds
                        .build_sql(&q, IndexUse::Off, &[], RowOrdering::Unordered)
                        .expect("build_sql");
                    println!("FILTER {tag}: {}", case.filter);
                    println!("SQL {tag}: {sql}");
                    println!("FILTERPLAN {tag}: {plan:?}");
                    let float = ds.float_filter(&q);
                    prepare_float_filter(conn, &duck_path, &CancelToken::new(), &float)
                        .expect("prepare_float_filter");
                    println!(
                        "DISABLED {tag}: '{}'",
                        one_text(conn, "SELECT current_setting('disabled_optimizers')")
                    );

                    let mut params: Vec<&dyn ToSql> = vec![&duck_path];
                    if with_area {
                        params.push(&area.xmax);
                        params.push(&area.xmin);
                        params.push(&area.ymax);
                        params.push(&area.ymin);
                    }

                    match conn.prepare(&sql) {
                        Err(e) => println!("PREPARE {tag}: ERROR {e}"),
                        Ok(mut stmt) => {
                            println!("LOADED {tag} after prepare: {:?}", loaded(conn));
                            let mut ids: Vec<u64> = Vec::new();
                            let run = (|| -> std::result::Result<(), duckdb::Error> {
                                let mut rows = stmt.query(params.as_slice())?;
                                while let Some(r) = rows.next()? {
                                    ids.push(r.get::<_, u64>(0)?);
                                }
                                Ok(())
                            })();
                            ids.sort_unstable();
                            if let Err(e) = run {
                                println!("ROWS {tag}: ERROR {e}");
                            }
                            println!("LOADED {tag} after execute: {:?}", loaded(conn));
                            if case.control {
                                println!("ROWS {tag}: control, ids={ids:?}");
                            } else {
                                let by_loop: Vec<u64> = (0..days.len())
                                    .filter(|&i| {
                                        let bx = box_of(i + 1);
                                        let inside = !with_area
                                            || (bx[0] <= area.xmax
                                                && bx[2] >= area.xmin
                                                && bx[1] <= area.ymax
                                                && bx[3] >= area.ymin);
                                        inside && (case.keep)(days[i], zone_of(i)) == Some(true)
                                    })
                                    .map(|i| i as u64 + 1)
                                    .collect();
                                println!(
                                    "ROWS {tag}: {} statement={ids:?} loop={by_loop:?}",
                                    if ids == by_loop { "SAME" } else { "DIFFERENT" }
                                );
                            }
                        }
                    }

                    for (key, value) in explain(conn, "EXPLAIN (FORMAT JSON)", &sql, &params) {
                        let v: Value = serde_json::from_str(&value).unwrap_or(Value::Null);
                        let mut lines = Vec::new();
                        walk(&v, &mut lines);
                        for l in lines {
                            println!("PLAN {tag} [{key}] {l}");
                        }
                    }
                    println!("LOADED {tag} after explain: {:?}", loaded(conn));
                    if (case.name == "F1") && file == "B" {
                        for (key, value) in explain(conn, "EXPLAIN", &sql, &params) {
                            println!("WHOLEPLAN {tag} [{key}]\n{value}");
                        }
                    }

                    // A second view of the constant's type: the library's serialised optimised
                    // plan. It takes a text, so here (and here only) the bound values are written in.
                    let mut written = sql.replacen('?', &format!("'{}'", duck_path), 1);
                    if with_area {
                        for v in [area.xmax, area.xmin, area.ymax, area.ymin] {
                            written = written.replacen('?', &format!("{v:?}"), 1);
                        }
                    }
                    let serialise = format!(
                        "SELECT json_serialize_plan('{}', optimize := true)::VARCHAR",
                        written.replace('\'', "''")
                    );
                    println!("SERIAL {tag}: {}", one_text(conn, &serialise));

                    // The same statement on the logging connection, for the files it opens.
                    let float_log = ds.float_filter(&q);
                    prepare_float_filter(&logging, &duck_path, &CancelToken::new(), &float_log)
                        .expect("prepare_float_filter on the logging connection");
                    let run = (|| -> std::result::Result<usize, duckdb::Error> {
                        let mut stmt = logging.prepare(&sql)?;
                        let mut rows = stmt.query(params.as_slice())?;
                        let mut n = 0;
                        while rows.next()?.is_some() {
                            n += 1;
                        }
                        Ok(n)
                    })();
                    println!("LOGRUN {tag}: {run:?}");
                    if float_log.setting_live.get() {
                        logging.execute_batch(FLOAT_FILTER_RESET).unwrap();
                    }
                    if float.setting_live.get() {
                        conn.execute_batch(FLOAT_FILTER_RESET).unwrap();
                    }
                }
            }
            let at_end = loaded(conn);
            println!(
                "LOADED {file} at end: {at_end:?} -> {}",
                if at_end == before { "SAME" } else { "CHANGED" }
            );
            let read_log = || -> std::result::Result<Vec<(String, String)>, duckdb::Error> {
                let mut stmt = logging.prepare(
                    "SELECT path, string_agg(DISTINCT op, ',' ORDER BY op) \
                     FROM duckdb_logs_parsed('FileSystem') GROUP BY path ORDER BY path",
                )?;
                let rows = stmt.query_map([], |r| {
                    Ok((r.get::<_, String>(0)?, r.get::<_, String>(1)?))
                })?;
                rows.collect()
            };
            let report = |when: &str| match read_log() {
                Err(e) => println!("LOG {file} {when} cannot be read: {e}"),
                Ok(rows) => {
                    for (p, ops) in &rows {
                        if p == path {
                            println!("LOG {file} {when}: the opened file, ops={ops}");
                        } else {
                            println!(
                                "LOG {file} {when}: another path, an extension info file: {}, ops={ops}",
                                p.ends_with(".duckdb_extension.info")
                            );
                        }
                    }
                    println!("LOG {file} {when}: distinct paths {}", rows.len());
                }
            };
            report("before the list of extensions is asked for");
            println!("LOADED {file} on the logging connection at end: {:?}", loaded(&logging));
            report("after the list of extensions is asked for");
        }
        assert_eq!(groups_seen[0], 1, "file (a) is to be one row group");
        assert!(groups_seen[1] >= 4, "file (b) is to be four row groups or more");
    }
}
```

REPORT PATH: state/consults/2026-12-26-dates-filtered-step-2-probe-run-p3-tester-report.md

No call was refused.

---

The custodian's note, not the tester's words: filed as the tester gave it, unchanged. The text of the module in its last section is taken from the file the report names, whose size and sha256 are the ones it gives.
