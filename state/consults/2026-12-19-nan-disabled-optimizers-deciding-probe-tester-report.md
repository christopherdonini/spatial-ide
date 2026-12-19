**A consult, not gate evidence:** The tester's deciding probe ordered by ADV-2026-12-19-10 item 2 (`state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-10-the-nan-faults-containment-a-scoped-setting-the-probe-that-decides-it-a-full-form-after.md`) on node `nan-rows-returned-by-a-greater-than-filter-on-a-float-column`: the setting disabled_optimizers with the names filter_pushdown and statistics_propagation, each alone and both, against no setting, on statements composed as the engine's build_sql composes them, over files S1 to S7, a file written by DuckDB's own COPY and file N of the covering-value probe of 2026-12-16 (`state/consults/2026-12-16-covering-value-fault-probe-tester-report.md`); in the worktree D:/wt/nanprobe-c9f2e354 at c9f2e3544fbc501473f7590e623cbde5ff2d41b1, whose engine, kernel, protocol and Cargo files show no diff to main's tip, uncommitted.

*Custodian's filing note (2026-12-19): the tester's hand-back, whole, as it arrived (106667 bytes, sha256 d1060c58ec71d41fee51c679b2526950babd468af6603173be12d2822b852103); too large for the message, it was kept by the harness as a file and is copied here, and the name in its test file's copyright line is masked here as <user>; nothing else is changed. claude-sonnet-5-5 alone by the facts script; on the main checkout one Read of .claude/agents/tester.md, which its departure 14 discloses against the brief, the rest by working folder only. I read its run log `D:/wt-data/nansetting-1219/p-03-run.log` for its end (1642100 bytes, one test passed, rc=0). Its first line is yes, so the cost run of the ruling's item 3 follows; what it shows of item 90 went to the advisor as the ruling's item 4 orders. Nothing in it is a ruling.*

---

NAN SETTING PROBE at c9f2e354: setting accepted yes; names filter_pushdown, statistics_propagation, both listed yes; with both, every case equals A yes; filter_pushdown alone no; statistics_propagation alone no; without, every case equals A no; statement equals the engine's yes; N's q4 NaN row with both left out

Model and harness (tester definition's report additions): my definition names `sonnet`; the harness note says Sonnet 5.5. No model override and no context handoff. No usage figures. Four failure classes for this harness:
- The harness uses the product's interface only in part. The probe composes each statement by hand, following `build_sql` and `read_parquet_file_only`. The engine's own stream, `Dataset::stream_with_cancel`, is used only as the check on the ids.
- Every result claim below points to the log p-03-run.log or to a table taken from it.
- No operator-facing results file was written.
- The test asserts nothing, as the brief ordered. Every file, statement and way ran and printed.

Pieces of the record are in D:/wt-data/nansetting-1219. TMP and the folder tmp are empty of my own files.

## 1. Step 1 (p-01-before.txt, whole)

```
STEP 1 BEFORE (commands run as foreground Bash calls; output copied from the tool results)

$ ls -d D:/wt-data/nansetting-1219 2>&1; echo rc=$?
ls: cannot access 'D:/wt-data/nansetting-1219': No such file or directory
rc=2
$ mkdir -p D:/wt-data/nansetting-1219/tmp; echo rc=$?
rc=0
$ git -C D:/wt/nanprobe-c9f2e354 rev-parse HEAD; echo rc=$?
c9f2e3544fbc501473f7590e623cbde5ff2d41b1
rc=0
$ git -C D:/wt/nanprobe-c9f2e354 status --porcelain; echo rc=$?
?? engine/tests/nan_row_group_statistics_probe.rs
rc=0
$ git -C D:/wt/nanprobe-c9f2e354 diff --stat c9f2e3544fbc501473f7590e623cbde5ff2d41b1 origin/main -- engine kernel protocol Cargo.toml Cargo.lock; echo rc=$?
(no output)
rc=0
$ git -C D:/wt/nanprobe-c9f2e354 rev-parse origin/main; echo rc=$?
437e811d265053f8cc718ffdd114a2bff98aa886
rc=0
$ mkdir -p D:/wt-data/nansetting-1219/files; echo rc=$?
rc=0
$ cp D:/wt-data/covprobe-1216/files/file-n-nan-member.parquet D:/wt-data/nansetting-1219/files/file-n-nan-member.parquet; echo rc=$?
rc=0
$ sha256sum D:/wt-data/nansetting-1219/files/file-n-nan-member.parquet; echo rc=$?
cb898e73623bba7c0b2ef90346aed64b8536c5a13b40f2b3771635ebbacc66cd *D:/wt-data/nansetting-1219/files/file-n-nan-member.parquet
rc=0   (expected cb898e73623bba7c0b2ef90346aed64b8536c5a13b40f2b3771635ebbacc66cd: equal)
$ git -C D:/wt/nanprobe-c9f2e354 show 4f0a6c6160c778b67d2e421573ba9e46ab1401c6:state/consults/2026-12-19-nan-row-group-statistics-architect-reading.md > D:/wt-data/nansetting-1219/reading.md; echo rc=$?
rc=0
$ df -BM /c /d | awk (the floor check, exactly as given); echo rc=$?
/c above floor
/d above floor
rc=0
```

- HEAD is c9f2e3544fbc501473f7590e623cbde5ff2d41b1. The porcelain was the one expected line.
- The engine diff against origin/main is empty, so this is main's engine. origin/main's hash is 437e811d265053f8cc718ffdd114a2bff98aa886.
- The floor check was run again before the build, before the run and after. All three gave "/c above floor" and "/d above floor".

Optimizer list, whole. The command was `SELECT name FROM duckdb_optimizers() ORDER BY name`, 33 names:
```
build_side_probe_side column_lifetime common_aggregate common_subexpressions common_subplan
compressed_materialization cte_filter_pusher cte_inlining deliminator duplicate_groups
empty_result_pullup expression_rewriter extension filter_pullup filter_pushdown in_clause
join_elimination join_filter_pushdown join_order late_materialization limit_pushdown
materialized_cte regex_range reorder_filter row_group_pruner sampling_pushdown
statistics_propagation sum_rewriter top_n top_n_window_elimination unnest_rewriter
unused_columns window_self_join
```
- This is one name per line in the log, printed as "OPTIMIZER <name>".
- `filter_pushdown` is listed under that spelling.
- `statistics_propagation` is listed under that spelling.
- Neither needed another spelling.
- Observation: `row_group_pruner` and `empty_result_pullup` are also in the list. The brief did not ask for them, so I did not try them.

## 2. The test file, whole

Final size is 46745 bytes. sha256 is 794d375f2889340f4f2801265b99c1e27c97940f9498f735821ac8e8202ebb90. The path is D:/wt/nanprobe-c9f2e354/engine/tests/nan_disabled_optimizers_probe.rs. It is untracked and was built once and run once. It was not changed after the first write.

```rust
// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 <user> and the Spatial IDE contributors

//! THROWAWAY PROBE (untracked, observe-and-record only; asserts nothing about what comes back).
//!
//! Question: does the DuckDB setting `disabled_optimizers`, set on a statement's own connection
//! with `filter_pushdown`, `statistics_propagation` or both, make a filter composed as the engine
//! composes it return the rows of DuckDB's own ordering (Model A) whatever the row groups' min/max
//! statistics say? Each statement runs four ways (no setting, name 1, name 2, both) with EXPLAIN,
//! EXPLAIN ANALYZE and the ids delivered; the setting is reset after each way.
//!
//! The files folder comes from the environment variable NANSETTING_FILES.

use std::cmp::Ordering;
use std::path::{Path, PathBuf};
use std::sync::Arc;

use arrow::array::{
    Array, ArrayRef, BinaryBuilder, Float32Array, Float64Array, Int64Array, StructArray,
    UInt64Array,
};
use arrow::datatypes::{DataType, Field, Fields, Schema};
use arrow::record_batch::RecordBatch;
use duckdb::{params, Connection};
use parquet::arrow::arrow_reader::ParquetRecordBatchReaderBuilder;
use parquet::arrow::ArrowWriter;
use parquet::file::metadata::KeyValue;
use parquet::file::properties::WriterProperties;
use parquet::file::reader::{FileReader, SerializedFileReader};
use parquet::file::statistics::Statistics;
use sha2::{Digest, Sha256};

use spatial_engine::cancel::CancelToken;
use spatial_engine::fixture::{configured_connection, LV95_PROJJSON};
use spatial_engine::{AdmittedPredicate, Bbox, Dataset, ViewportQuery, ID_COLUMN};

const NAN: f64 = f64::NAN;

fn files_dir() -> PathBuf {
    PathBuf::from(std::env::var("NANSETTING_FILES").expect("NANSETTING_FILES must name the folder"))
}

fn sql_path(p: &Path) -> String {
    p.to_string_lossy().replace('\\', "/").replace('\'', "''")
}

fn sha256_file(path: &Path) -> String {
    let bytes = std::fs::read(path).expect("read for hashing");
    Sha256::digest(&bytes).iter().map(|b| format!("{b:02x}")).collect()
}

fn wkb_point(x: f64, y: f64) -> Vec<u8> {
    let mut v = vec![1u8];
    v.extend_from_slice(&1u32.to_le_bytes());
    v.extend_from_slice(&x.to_le_bytes());
    v.extend_from_slice(&y.to_le_bytes());
    v
}

// ---------------------------------------------------------------------------------------------
// Writer (the first probe's, with an optional second float column `g`).
// ---------------------------------------------------------------------------------------------

fn batch_for(
    schema: &Arc<Schema>,
    first_id: i64,
    vals: &[(f64, f64)],
    f32col: bool,
    with_g: bool,
) -> RecordBatch {
    let n = vals.len();
    let ids: Vec<i64> = (0..n as i64).map(|i| first_id + i).collect();
    let mut geoms = BinaryBuilder::new();
    let (mut xs, mut ys) = (vec![], vec![]);
    for id in &ids {
        let x = 2_600_000.0 + *id as f64;
        let y = 1_200_000.0 + *id as f64;
        geoms.append_value(wkb_point(x, y));
        xs.push(x);
        ys.push(y);
    }
    let child = |name: &str| Field::new(name, DataType::Float64, false);
    let children = vec![child("xmin"), child("ymin"), child("xmax"), child("ymax")];
    let st = StructArray::new(
        Fields::from(children),
        vec![
            Arc::new(Float64Array::from(xs.clone())) as ArrayRef,
            Arc::new(Float64Array::from(ys.clone())),
            Arc::new(Float64Array::from(xs)),
            Arc::new(Float64Array::from(ys)),
        ],
        None,
    );
    let f: ArrayRef = if f32col {
        Arc::new(Float32Array::from(vals.iter().map(|v| v.0 as f32).collect::<Vec<f32>>()))
    } else {
        Arc::new(Float64Array::from(vals.iter().map(|v| v.0).collect::<Vec<f64>>()))
    };
    let mut cols: Vec<ArrayRef> =
        vec![Arc::new(Int64Array::from(ids)), Arc::new(geoms.finish()), Arc::new(st), f];
    if with_g {
        cols.push(Arc::new(Float64Array::from(vals.iter().map(|v| v.1).collect::<Vec<f64>>())));
    }
    RecordBatch::try_new(schema.clone(), cols).unwrap()
}

fn write_file(path: &Path, groups: &[Vec<(f64, f64)>], f32col: bool, with_g: bool) {
    let child = |name: &str| Field::new(name, DataType::Float64, false);
    let bbox_fields = vec![child("xmin"), child("ymin"), child("xmax"), child("ymax")];
    let fty = if f32col { DataType::Float32 } else { DataType::Float64 };
    let mut fields = vec![
        Field::new("id", DataType::Int64, false),
        Field::new("geometry", DataType::Binary, false),
        Field::new("bbox", DataType::Struct(Fields::from(bbox_fields)), false),
        Field::new("f", fty, true),
    ];
    if with_g {
        fields.push(Field::new("g", DataType::Float64, true));
    }
    let schema = Arc::new(Schema::new(fields));
    let covering = "{\"bbox\":{\"xmin\":[\"bbox\",\"xmin\"],\"ymin\":[\"bbox\",\"ymin\"],\
                    \"xmax\":[\"bbox\",\"xmax\"],\"ymax\":[\"bbox\",\"ymax\"]}}";
    let geo = format!(
        "{{\"version\":\"1.1.0\",\"primary_column\":\"geometry\",\"columns\":{{\"geometry\":{{\
          \"encoding\":\"WKB\",\"geometry_types\":[\"Point\"],\"covering\":{covering},\"crs\":{}}}}}}}",
        LV95_PROJJSON
    );
    let props = WriterProperties::builder()
        .set_max_row_group_row_count(Some(1_000_000))
        .set_key_value_metadata(Some(vec![KeyValue::new("geo".to_string(), geo)]))
        .build();
    let file = std::fs::File::create(path).unwrap();
    let mut w = ArrowWriter::try_new(file, schema.clone(), Some(props)).unwrap();
    let mut next_id = 1i64;
    for g in groups {
        w.write(&batch_for(&schema, next_id, g, f32col, with_g)).unwrap();
        next_id += g.len() as i64;
        w.flush().unwrap();
    }
    w.close().unwrap();
}

// ---------------------------------------------------------------------------------------------
// Reading a file back.
// ---------------------------------------------------------------------------------------------

fn stat_text(s: &Statistics) -> String {
    match s {
        Statistics::Double(v) => {
            let f = |x: Option<&f64>| match x {
                Some(x) => format!("{x:?} (bits 0x{:016x}, is_nan={})", x.to_bits(), x.is_nan()),
                None => "none".to_string(),
            };
            format!(
                "min={} max={} null_count={:?} distinct={:?}",
                f(v.min_opt()),
                f(v.max_opt()),
                v.null_count_opt(),
                v.distinct_count()
            )
        }
        Statistics::Float(v) => {
            let f = |x: Option<&f32>| match x {
                Some(x) => format!("{x:?} (bits 0x{:08x}, is_nan={})", x.to_bits(), x.is_nan()),
                None => "none".to_string(),
            };
            format!(
                "min={} max={} null_count={:?} distinct={:?}",
                f(v.min_opt()),
                f(v.max_opt()),
                v.null_count_opt(),
                v.distinct_count()
            )
        }
        other => format!("unexpected statistics variant: {other:?}"),
    }
}

/// Prints path, size, sha256, row groups and the statistics of each float column (all of them
/// when `only` is None, else those named). Returns the file's total rows.
fn describe_file(tag: &str, path: &Path, only: Option<&[&str]>) -> u64 {
    let size = std::fs::metadata(path).unwrap().len();
    println!("FILE {tag} path={} size={size} sha256={}", path.display(), sha256_file(path));
    let reader = SerializedFileReader::new(std::fs::File::open(path).unwrap()).unwrap();
    let md = reader.metadata();
    let total: i64 = md.row_groups().iter().map(|g| g.num_rows()).sum();
    println!("FILE {tag} row_groups={} total_rows={total}", md.num_row_groups());
    let cols: Vec<String> = md
        .file_metadata()
        .schema_descr()
        .columns()
        .iter()
        .map(|c| format!("{}:{:?}", c.path().string(), c.physical_type()))
        .collect();
    println!("FILE {tag} leaf columns = {}", cols.join(", "));
    if let Some(kvs) = md.file_metadata().key_value_metadata() {
        for kv in kvs {
            if kv.key == "geo" {
                if let Some(v) = &kv.value {
                    match serde_json::from_str::<serde_json::Value>(v) {
                        Ok(j) => {
                            let prim = j["primary_column"].as_str().unwrap_or("geometry");
                            println!(
                                "FILE {tag} geo primary_column={prim} covering={}",
                                j["columns"][prim]["covering"]
                            );
                        }
                        Err(e) => println!("FILE {tag} geo metadata not JSON: {e}"),
                    }
                }
            }
        }
    } else {
        println!("FILE {tag} no key-value metadata");
    }
    for (gi, rg) in md.row_groups().iter().enumerate() {
        println!("FILE {tag} group {gi} rows={}", rg.num_rows());
        for c in rg.columns() {
            let name = c.column_path().string();
            let is_float = matches!(
                c.statistics(),
                Some(Statistics::Double(_)) | Some(Statistics::Float(_))
            ) || format!("{:?}", c.column_type()) == "DOUBLE"
                || format!("{:?}", c.column_type()) == "FLOAT";
            let wanted = match only {
                Some(names) => names.contains(&name.as_str()),
                None => is_float,
            };
            if wanted {
                let stats = match c.statistics() {
                    Some(s) => format!("statistics present: {}", stat_text(s)),
                    None => "statistics ABSENT".to_string(),
                };
                println!(
                    "FILE {tag} group {gi} column {name} physical_type={:?} {stats}",
                    c.column_type()
                );
            }
        }
    }
    total as u64
}

fn group_count(path: &Path) -> usize {
    let reader = SerializedFileReader::new(std::fs::File::open(path).unwrap()).unwrap();
    reader.metadata().num_row_groups()
}

// ---------------------------------------------------------------------------------------------
// The engine's own stream (the check that the statement is the engine's).
// ---------------------------------------------------------------------------------------------

fn drain(ds: &Dataset, q: &ViewportQuery) -> Result<Vec<i64>, String> {
    let mut stream = match ds.stream_with_cancel(q, CancelToken::new()) {
        Ok(s) => s,
        Err(e) => return Err(format!("stream refused: {e}")),
    };
    let mut ids = Vec::new();
    let mut buf = Vec::new();
    let mut err: Option<String> = None;
    while let Some(info) = stream.next_into(&mut buf) {
        match info {
            Ok(_) => {
                let reader =
                    arrow::ipc::reader::StreamReader::try_new(std::io::Cursor::new(&buf), None)
                        .unwrap();
                for batch in reader {
                    let batch = batch.unwrap();
                    let col = batch
                        .column_by_name(ID_COLUMN)
                        .unwrap()
                        .as_any()
                        .downcast_ref::<UInt64Array>()
                        .unwrap();
                    for r in 0..batch.num_rows() {
                        ids.push(col.value(r) as i64);
                    }
                }
            }
            Err(e) => {
                err = Some(format!("terminal error: {e}"));
                buf.clear();
                break;
            }
        }
        buf.clear();
    }
    ids.sort();
    match err {
        Some(e) => Err(e),
        None => Ok(ids),
    }
}

// ---------------------------------------------------------------------------------------------
// The two expected-set models, computed from the values written.
// ---------------------------------------------------------------------------------------------

#[derive(Clone, Copy, PartialEq)]
enum M {
    /// DuckDB's ordering: NaN above every number (+inf included) and equal to NaN; -0.0 == 0.0.
    A,
    /// IEEE: no comparison with NaN holds except `<>`.
    I,
}

fn ord_a(x: f64, y: f64) -> Ordering {
    match (x.is_nan(), y.is_nan()) {
        (true, true) => Ordering::Equal,
        (true, false) => Ordering::Greater,
        (false, true) => Ordering::Less,
        _ => x.partial_cmp(&y).unwrap(),
    }
}
fn gt(m: M, x: f64, y: f64) -> bool {
    match m {
        M::A => ord_a(x, y) == Ordering::Greater,
        M::I => x > y,
    }
}
fn ge(m: M, x: f64, y: f64) -> bool {
    match m {
        M::A => ord_a(x, y) != Ordering::Less,
        M::I => x >= y,
    }
}
fn lt(m: M, x: f64, y: f64) -> bool {
    match m {
        M::A => ord_a(x, y) == Ordering::Less,
        M::I => x < y,
    }
}
fn le(m: M, x: f64, y: f64) -> bool {
    match m {
        M::A => ord_a(x, y) != Ordering::Greater,
        M::I => x <= y,
    }
}
fn eq(m: M, x: f64, y: f64) -> bool {
    match m {
        M::A => ord_a(x, y) == Ordering::Equal,
        M::I => x == y,
    }
}
fn ne(m: M, x: f64, y: f64) -> bool {
    !eq(m, x, y)
}

/// A rule over one row's (f, g).
type Rule = fn(M, f64, f64) -> bool;
type Filter = (&'static str, Rule);

fn std_filters() -> Vec<Filter> {
    vec![
        ("f > 0", |m, f, _| gt(m, f, 0.0)),
        ("f >= 0", |m, f, _| ge(m, f, 0.0)),
        ("f > 1e200", |m, f, _| gt(m, f, 1e200)),
        ("NOT (f > 0)", |m, f, _| !gt(m, f, 0.0)),
        ("f <> 1", |m, f, _| ne(m, f, 1.0)),
        ("f < 0", |m, f, _| lt(m, f, 0.0)),
        ("f <= 0", |m, f, _| le(m, f, 0.0)),
        ("f = -1", |m, f, _| eq(m, f, -1.0)),
        ("f BETWEEN 0 AND 2", |m, f, _| ge(m, f, 0.0) && le(m, f, 2.0)),
        ("f IN (1, 3)", |m, f, _| eq(m, f, 1.0) || eq(m, f, 3.0)),
    ]
}

fn s4_filters() -> Vec<Filter> {
    vec![
        ("f <> 1", |m, f, _| ne(m, f, 1.0)),
        ("f = 1", |m, f, _| eq(m, f, 1.0)),
        ("NOT (f = 1)", |m, f, _| !eq(m, f, 1.0)),
    ]
}
fn s5_filters() -> Vec<Filter> {
    vec![
        ("f > 0", |m, f, _| gt(m, f, 0.0)),
        ("f < 0", |m, f, _| lt(m, f, 0.0)),
        ("f <> 1", |m, f, _| ne(m, f, 1.0)),
        ("f = 1", |m, f, _| eq(m, f, 1.0)),
    ]
}
fn s6_filters() -> Vec<Filter> {
    vec![
        ("f > 0", |m, f, _| gt(m, f, 0.0)),
        ("f >= 0", |m, f, _| ge(m, f, 0.0)),
        ("f < 0", |m, f, _| lt(m, f, 0.0)),
        ("f = 0", |m, f, _| eq(m, f, 0.0)),
        ("f > 1e308", |m, f, _| gt(m, f, 1e308)),
        ("f < -1e308", |m, f, _| lt(m, f, -1e308)),
    ]
}
fn s7_filters() -> Vec<Filter> {
    vec![
        ("f > g", |m, f, g| gt(m, f, g)),
        ("f + 1 > 0", |m, f, _| gt(m, f + 1.0, 0.0)),
        ("f * 2 > g", |m, f, g| gt(m, f * 2.0, g)),
    ]
}

#[derive(Clone, Copy)]
struct Row {
    id: i64,
    f: f64,
    g: f64,
}

fn rows_of(groups: &[Vec<(f64, f64)>], f32col: bool) -> Vec<Row> {
    let mut out = vec![];
    let mut id = 1i64;
    for g in groups {
        for (f, gg) in g {
            // The value actually stored: Float32 narrows f.
            let stored = if f32col { (*f as f32) as f64 } else { *f };
            out.push(Row { id, f: stored, g: *gg });
            id += 1;
        }
    }
    out
}

fn expected(rows: &[Row], rule: Rule, m: M) -> Vec<i64> {
    let mut v: Vec<i64> = rows.iter().filter(|r| rule(m, r.f, r.g)).map(|r| r.id).collect();
    v.sort();
    v
}

fn fmt_ids(v: &[i64]) -> String {
    if v.is_empty() {
        return "[] (n=0)".to_string();
    }
    let rng = |s: i64, p: i64| if s == p { format!("{s}") } else { format!("{s}-{p}") };
    let mut parts = vec![];
    let (mut s, mut p) = (v[0], v[0]);
    for &x in &v[1..] {
        if x == p + 1 {
            p = x;
        } else {
            parts.push(rng(s, p));
            s = x;
            p = x;
        }
    }
    parts.push(rng(s, p));
    format!("[{}] (n={})", parts.join(","), v.len())
}

// ---------------------------------------------------------------------------------------------
// Plan text readers.
// ---------------------------------------------------------------------------------------------

fn has_token(text: &str, tok: &str) -> bool {
    text.split(|c: char| !(c.is_alphanumeric() || c == '_')).any(|t| t == tok)
}

const SCAN_KEYS: [&str; 4] = ["READ_PARQUET", "PARQUET_SCAN", "TABLE_SCAN", "SEQ_SCAN"];

/// The lines of the box whose header names a scan, trimmed of border characters.
fn scan_box(text: &str) -> Option<Vec<String>> {
    let lines: Vec<Vec<char>> = text.lines().map(|l| l.chars().collect()).collect();
    for (i, l) in lines.iter().enumerate() {
        let s: String = l.iter().collect();
        for key in SCAN_KEYS {
            if let Some(b) = s.find(key) {
                let ci = s[..b].chars().count();
                let klen = key.chars().count();
                let mut lo = 0usize;
                for k in (0..ci.min(l.len())).rev() {
                    if l[k] == '│' {
                        lo = k;
                        break;
                    }
                }
                let mut hi = l.len();
                for k in (ci + klen)..l.len() {
                    if l[k] == '│' {
                        hi = k;
                        break;
                    }
                }
                let mut out = vec![];
                for (j, row) in lines.iter().enumerate().skip(i) {
                    let a = lo.min(row.len());
                    let z = (hi + 1).min(row.len());
                    let seg: String = row[a..z].iter().collect();
                    if j > i && seg.contains('└') {
                        break;
                    }
                    out.push(seg.trim_matches(|c: char| c == '│' || c == ' ').to_string());
                }
                return Some(out);
            }
        }
    }
    None
}

fn scan_rows(analyze: &str) -> String {
    match scan_box(analyze) {
        None => "no scan operator".to_string(),
        Some(lines) => {
            for line in &lines {
                let toks: Vec<&str> = line.split_whitespace().collect();
                for k in 0..toks.len().saturating_sub(1) {
                    let n = toks[k].trim_end_matches(',').replace(',', "");
                    if toks[k + 1].to_lowercase().starts_with("row") {
                        if let Ok(v) = n.parse::<u64>() {
                            return v.to_string();
                        }
                    }
                }
            }
            "unparsed".to_string()
        }
    }
}

// ---------------------------------------------------------------------------------------------
// The statement and its four ways.
// ---------------------------------------------------------------------------------------------

struct Stmt {
    label: String,
    sql: String,
    exp_a: Vec<i64>,
    exp_i: Vec<i64>,
    engine: Option<Result<Vec<i64>, String>>,
    file_rows: u64,
    /// ids whose row holds a NaN in a column the statement reads (N only; else empty).
    nan_ids: Vec<i64>,
}

struct Out {
    tag: String,
    label: String,
    way: usize,
    ran: bool,
    eq_a: bool,
    eq_i: bool,
    engine_eq: Option<bool>,
}

fn run_text(conn: &Connection, sql: &str) -> Result<String, String> {
    let mut stmt = conn.prepare(sql).map_err(|e| e.to_string())?;
    let rows = stmt
        .query_map(params![], |r| {
            let k: String = r.get(0)?;
            let v: String = r.get(1)?;
            Ok((k, v))
        })
        .map_err(|e| e.to_string())?;
    let mut out = String::new();
    for r in rows {
        let (k, v) = r.map_err(|e| e.to_string())?;
        out.push_str(&format!("[{k}]\n{v}\n"));
    }
    Ok(out)
}

fn run_ids(conn: &Connection, sql: &str) -> Result<Vec<i64>, String> {
    let mut stmt = conn.prepare(sql).map_err(|e| e.to_string())?;
    let rows = stmt
        .query_map(params![], |r| {
            r.get::<_, i64>(0).or_else(|_| r.get::<_, u64>(0).map(|x| x as i64))
        })
        .map_err(|e| e.to_string())?;
    let mut v = vec![];
    for r in rows {
        v.push(r.map_err(|e| e.to_string())?);
    }
    v.sort();
    Ok(v)
}

fn yn(b: bool) -> &'static str {
    if b {
        "yes"
    } else {
        "no"
    }
}

fn run_ways(
    conn: &Connection,
    tag: &str,
    st: &Stmt,
    ways: &[(String, Option<String>)],
    outs: &mut Vec<Out>,
    table: &mut Vec<String>,
) {
    for (wi, (wname, setting)) in ways.iter().enumerate() {
        println!("CASE {tag} | {} | way={wname} | setting={:?}", st.label, setting);
        println!("CASE SQL: {}", st.sql);
        let mut set_ok = true;
        if let Some(s) = setting {
            match conn.execute_batch(&format!("SET disabled_optimizers = '{s}'")) {
                Ok(_) => println!("SET disabled_optimizers = '{s}' -> ok"),
                Err(e) => {
                    println!("SET disabled_optimizers = '{s}' -> FAILED: {e}");
                    set_ok = false;
                }
            }
        }
        let mut row_cells = String::new();
        let mut out = Out {
            tag: tag.to_string(),
            label: st.label.clone(),
            way: wi,
            ran: false,
            eq_a: false,
            eq_i: false,
            engine_eq: None,
        };
        if set_ok {
            let explain = run_text(conn, &format!("EXPLAIN {}", st.sql));
            let analyze = run_text(conn, &format!("EXPLAIN ANALYZE {}", st.sql));
            let ids = run_ids(conn, &st.sql);
            let (fop, sfil, empty, srows);
            match &explain {
                Ok(t) => {
                    println!("PLAN-EXPLAIN-BEGIN {tag} | {} | {wname}\n{t}PLAN-EXPLAIN-END", st.label);
                    fop = has_token(t, "FILTER");
                    empty = has_token(t, "EMPTY_RESULT");
                    let sb = scan_box(t);
                    sfil = sb.as_ref().map(|l| l.iter().any(|x| x.contains("Filters"))).unwrap_or(false);
                    println!("SCANBOX-EXPLAIN {:?}", sb);
                }
                Err(e) => {
                    println!("EXPLAIN FAILED: {e}");
                    fop = false;
                    empty = false;
                    sfil = false;
                }
            }
            match &analyze {
                Ok(t) => {
                    println!("PLAN-ANALYZE-BEGIN {tag} | {} | {wname}\n{t}PLAN-ANALYZE-END", st.label);
                    srows = scan_rows(t);
                    println!("SCANBOX-ANALYZE {:?}", scan_box(t));
                }
                Err(e) => {
                    println!("EXPLAIN ANALYZE FAILED: {e}");
                    srows = "failed".to_string();
                }
            }
            match &ids {
                Ok(v) => {
                    let ea = *v == st.exp_a;
                    let ei = *v == st.exp_i;
                    let m = match (ea, ei) {
                        (true, true) => "A and IEEE",
                        (true, false) => "A",
                        (false, true) => "IEEE",
                        (false, false) => "neither",
                    };
                    let eng = if wi == 0 {
                        match &st.engine {
                            Some(Ok(e)) => Some(*e == *v),
                            _ => None,
                        }
                    } else {
                        None
                    };
                    println!(
                        "RESULT {tag} | {} | {wname} | ids={} | A={} | IEEE={} | matches={m} | engine_equal={}",
                        st.label,
                        fmt_ids(v),
                        fmt_ids(&st.exp_a),
                        fmt_ids(&st.exp_i),
                        match eng {
                            Some(b) => yn(b),
                            None => "n/a",
                        }
                    );
                    if !st.nan_ids.is_empty() {
                        let kept: Vec<i64> =
                            st.nan_ids.iter().copied().filter(|i| v.binary_search(i).is_ok()).collect();
                        println!(
                            "NANIDS {tag} | {wname} | rows holding NaN in a read column={} | delivered among them={}",
                            fmt_ids(&st.nan_ids),
                            fmt_ids(&kept)
                        );
                    }
                    out.ran = true;
                    out.eq_a = ea;
                    out.eq_i = ei;
                    out.engine_eq = eng;
                    row_cells = format!(
                        "| {} | {} | {} | {} | {} | {} of {} | {} | {} | {} | {} | {} |",
                        st.label,
                        wname,
                        yn(fop),
                        yn(sfil),
                        yn(empty),
                        srows,
                        st.file_rows,
                        fmt_ids(v),
                        fmt_ids(&st.exp_a),
                        fmt_ids(&st.exp_i),
                        m,
                        match eng {
                            Some(b) => yn(b),
                            None => "n/a",
                        }
                    );
                }
                Err(e) => {
                    println!("RESULT {tag} | {} | {wname} | RUN FAILED: {e}", st.label);
                    row_cells = format!(
                        "| {} | {} | {} | {} | {} | {} of {} | RUN FAILED: {} | | | | |",
                        st.label,
                        wname,
                        yn(fop),
                        yn(sfil),
                        yn(empty),
                        srows,
                        st.file_rows,
                        e
                    );
                }
            }
        } else {
            row_cells = format!("| {} | {} | SET FAILED | | | | | | | | |", st.label, wname);
        }
        if setting.is_some() {
            match conn.execute_batch("RESET disabled_optimizers") {
                Ok(_) => println!("RESET disabled_optimizers -> ok"),
                Err(e) => println!("RESET disabled_optimizers -> FAILED: {e}"),
            }
        }
        table.push(row_cells);
        outs.push(out);
    }
}

fn print_table(tag: &str, table: &[String]) {
    println!("TABLE {tag}");
    println!("| filter | way | FILTER operator | filter in scan | empty result | scan rows of file rows | ids | A | IEEE | matches | = engine (no setting) |");
    println!("|---|---|---|---|---|---|---|---|---|---|---|");
    for r in table {
        println!("{r}");
    }
    println!("TABLE-END {tag}");
}

fn print_current_setting(conn: &Connection, tag: &str) {
    match conn.query_row(
        "SELECT current_setting('disabled_optimizers')",
        params![],
        |r| r.get::<_, String>(0),
    ) {
        Ok(v) => println!("CURRENT_SETTING after reset {tag}: {v:?}"),
        Err(e) => println!("CURRENT_SETTING after reset {tag}: query FAILED: {e}"),
    }
}

// ---------------------------------------------------------------------------------------------
// One S file (or C).
// ---------------------------------------------------------------------------------------------

struct Spec {
    tag: &'static str,
    file: &'static str,
    groups: Vec<Vec<(f64, f64)>>,
    f32col: bool,
    with_g: bool,
    filters: Vec<Filter>,
}

fn specs() -> Vec<Spec> {
    let z = 0.0;
    vec![
        Spec {
            tag: "S1",
            file: "s1.parquet",
            groups: vec![vec![(-2.0, z), (NAN, z), (-1.0, z)]],
            f32col: false,
            with_g: false,
            filters: std_filters(),
        },
        Spec {
            tag: "S2",
            file: "s2.parquet",
            groups: vec![vec![(-2.0, z), (NAN, z)], vec![(1.0, z), (NAN, z), (3.0, z)]],
            f32col: false,
            with_g: false,
            filters: std_filters(),
        },
        Spec {
            tag: "S3",
            file: "s3.parquet",
            groups: vec![vec![(-2.0, z), (NAN, z)], vec![(1.0, z), (NAN, z), (3.0, z)]],
            f32col: true,
            with_g: false,
            filters: std_filters(),
        },
        Spec {
            tag: "S4",
            file: "s4.parquet",
            groups: vec![vec![(1.0, z), (1.0, z), (NAN, z)], vec![(2.0, z), (NAN, z)]],
            f32col: false,
            with_g: false,
            filters: s4_filters(),
        },
        Spec {
            tag: "S5",
            file: "s5.parquet",
            groups: vec![vec![(NAN, z), (NAN, z)], vec![(1.0, z), (2.0, z)]],
            f32col: false,
            with_g: false,
            filters: s5_filters(),
        },
        Spec {
            tag: "S6",
            file: "s6.parquet",
            groups: vec![
                vec![(f64::NEG_INFINITY, z), (-0.0, z), (NAN, z)],
                vec![(0.0, z), (f64::INFINITY, z), (NAN, z)],
            ],
            f32col: false,
            with_g: false,
            filters: s6_filters(),
        },
        Spec {
            tag: "S7",
            file: "s7.parquet",
            groups: vec![
                vec![(1.0, 2.0), (NAN, 1.0), (3.0, NAN)],
                vec![(NAN, NAN), (-1.0, -2.0)],
            ],
            f32col: false,
            with_g: true,
            filters: s7_filters(),
        },
    ]
}

fn select_list(attrs: &[&str]) -> String {
    let mut s = "\"id\" AS \"id\", \"geometry\"".to_string();
    for a in attrs {
        s.push_str(&format!(", \"{a}\""));
    }
    s
}

#[allow(clippy::too_many_arguments)]
fn run_filters(
    tag: &str,
    path: &Path,
    rows: &[Row],
    filters: &[Filter],
    attrs: &[&str],
    admit_ds: &Dataset,
    engine_ds: Option<&Dataset>,
    conn: &Connection,
    ways: &[(String, Option<String>)],
    file_rows: u64,
    outs: &mut Vec<Out>,
) {
    println!("==== {tag} RUN {}", path.display());
    let mut table = vec![];
    for (text, rule) in filters {
        let admitted = match AdmittedPredicate::admit(*text, admit_ds) {
            Ok(a) => a,
            Err(e) => {
                println!("{tag} FILTER `{text}` admit refused (verbatim): {e}");
                table.push(format!("| {text} | (refused: {e}) | | | | | | | | | |"));
                continue;
            }
        };
        let engine = engine_ds.map(|ds| {
            drain(ds, &ViewportQuery::all().with_filter(admitted.clone()))
        });
        if let Some(e) = &engine {
            println!(
                "{tag} FILTER `{text}` ENGINE STREAM ids={}",
                match e {
                    Ok(v) => fmt_ids(v),
                    Err(m) => format!("ERR {m}"),
                }
            );
        }
        let sql = format!(
            "SELECT {} FROM read_parquet('{}', hive_partitioning = 0) WHERE ({})",
            select_list(attrs),
            sql_path(path),
            admitted.sql_text()
        );
        let st = Stmt {
            label: format!("`{text}`"),
            sql,
            exp_a: expected(rows, *rule, M::A),
            exp_i: expected(rows, *rule, M::I),
            engine,
            file_rows,
            nan_ids: vec![],
        };
        run_ways(conn, tag, &st, ways, outs, &mut table);
    }
    print_current_setting(conn, tag);
    print_table(tag, &table);
}

// ---------------------------------------------------------------------------------------------
// C: written by DuckDB itself.
// ---------------------------------------------------------------------------------------------

fn blob_literal() -> String {
    let w = wkb_point(2_600_001.0, 1_200_001.0);
    let mut s = String::from("'");
    for b in w {
        s.push_str(&format!("\\x{b:02X}"));
    }
    s.push_str("'::BLOB");
    s
}

fn c_small_rows() -> Vec<Row> {
    let vals = [-2.0, NAN, 1.0, NAN, 3.0];
    vals.iter().enumerate().map(|(i, v)| Row { id: i as i64 + 1, f: *v, g: 0.0 }).collect()
}

fn c_big_rows() -> Vec<Row> {
    (1..=4096i64)
        .map(|i| {
            let f = if i == 2 || i == 2050 {
                NAN
            } else if i <= 2048 {
                -2.0
            } else if i % 2 == 1 {
                1.0
            } else {
                3.0
            };
            Row { id: i, f, g: 0.0 }
        })
        .collect()
}

fn write_c_small(path: &Path) {
    let conn = configured_connection().unwrap();
    let sql = format!(
        "COPY (SELECT id, {} AS geometry, f FROM (VALUES (1::BIGINT, -2.0::DOUBLE), \
         (2::BIGINT, 'NaN'::DOUBLE), (3::BIGINT, 1.0::DOUBLE), (4::BIGINT, 'NaN'::DOUBLE), \
         (5::BIGINT, 3.0::DOUBLE)) t(id, f) ORDER BY id) TO '{}' (FORMAT parquet, ROW_GROUP_SIZE 2)",
        blob_literal(),
        sql_path(path)
    );
    println!("C-WRITE-SQL (small): {sql}");
    match conn.execute_batch(&sql) {
        Ok(_) => println!("C small written"),
        Err(e) => println!("C small write FAILED: {e}"),
    }
}

fn write_c_big(path: &Path) {
    let conn = configured_connection().unwrap();
    let sql = format!(
        "COPY (SELECT i::BIGINT AS id, {} AS geometry, \
         (CASE WHEN i IN (2, 2050) THEN 'NaN'::DOUBLE WHEN i <= 2048 THEN -2.0::DOUBLE \
         WHEN i % 2 = 1 THEN 1.0::DOUBLE ELSE 3.0::DOUBLE END)::DOUBLE AS f \
         FROM range(1, 4097) t(i) ORDER BY i) TO '{}' (FORMAT parquet, ROW_GROUP_SIZE 2048)",
        blob_literal(),
        sql_path(path)
    );
    println!("C-WRITE-SQL (2048 rows a group): {sql}");
    match conn.execute_batch(&sql) {
        Ok(_) => println!("C 2048 written"),
        Err(e) => println!("C 2048 write FAILED: {e}"),
    }
}

// ---------------------------------------------------------------------------------------------
// N: the covering-value probe's file, with the area query.
// ---------------------------------------------------------------------------------------------

fn resolve(b: &RecordBatch, path: &[String]) -> ArrayRef {
    let mut cur: ArrayRef = b.column_by_name(&path[0]).expect("column").clone();
    for seg in &path[1..] {
        let sa = cur.as_any().downcast_ref::<StructArray>().expect("struct");
        cur = sa.column_by_name(seg).expect("child").clone();
    }
    cur
}

fn as_f64(a: &ArrayRef) -> Vec<Option<f64>> {
    let c = arrow::compute::cast(a, &DataType::Float64).unwrap();
    let f = c.as_any().downcast_ref::<Float64Array>().unwrap();
    (0..f.len()).map(|i| if f.is_null(i) { None } else { Some(f.value(i)) }).collect()
}

fn as_i64(a: &ArrayRef) -> Vec<Option<i64>> {
    let c = arrow::compute::cast(a, &DataType::Int64).unwrap();
    let f = c.as_any().downcast_ref::<Int64Array>().unwrap();
    (0..f.len()).map(|i| if f.is_null(i) { None } else { Some(f.value(i)) }).collect()
}

fn run_n(path: &Path, ways: &[(String, Option<String>)], outs: &mut Vec<Out>) {
    println!("==== N OPEN {}", path.display());
    let file_rows = describe_file("N", path, None);
    let ds = match Dataset::open(path) {
        Ok(d) => d,
        Err(e) => {
            println!("N OPEN refused: {e}");
            return;
        }
    };
    let schema = ds.file_schema();
    let fields: Vec<String> =
        schema.fields().iter().map(|f| format!("{}:{:?}", f.name(), f.data_type())).collect();
    println!("N file_schema = {}", fields.join(", "));
    let cov = ds.covering().expect("N has a covering").clone();
    let (px, py, qx, qy) = (&cov.xmin, &cov.ymin, &cov.xmax, &cov.ymax);
    println!(
        "N covering columns: xmin={} ymin={} xmax={} ymax={}",
        px.to_sql(),
        py.to_sql(),
        qx.to_sql(),
        qy.to_sql()
    );
    let source_column = ds.identity().source().source_column().to_string();
    let geom = ds.geometry_column().to_string();
    println!("N identity source column={source_column} geometry column={geom}");
    let cov_firsts: Vec<String> =
        [px, py, qx, qy].iter().map(|p| p.0[0].clone()).collect();
    let attrs_owned: Vec<String> = schema
        .fields()
        .iter()
        .filter(|f| matches!(f.data_type(), DataType::Float32 | DataType::Float64))
        .filter(|f| !cov_firsts.contains(f.name()))
        .map(|f| f.name().clone())
        .collect();
    println!("N float attributes used in the projection: {attrs_owned:?}");

    // Values written, read back.
    let file = std::fs::File::open(path).unwrap();
    let reader = ParquetRecordBatchReaderBuilder::try_new(file).unwrap().build().unwrap();
    let mut data: Vec<(i64, [Option<f64>; 4])> = vec![];
    for b in reader {
        let b = b.unwrap();
        let ids = as_i64(&resolve(&b, std::slice::from_ref(&source_column)));
        let xmin = as_f64(&resolve(&b, &px.0));
        let ymin = as_f64(&resolve(&b, &py.0));
        let xmax = as_f64(&resolve(&b, &qx.0));
        let ymax = as_f64(&resolve(&b, &qy.0));
        for i in 0..ids.len() {
            data.push((ids[i].unwrap_or(-1), [xmin[i], ymin[i], xmax[i], ymax[i]]));
        }
    }
    println!("N rows read back: {}", data.len());
    for (id, v) in &data {
        println!("N ROW id={id} xmin={:?} ymin={:?} xmax={:?} ymax={:?}", v[0], v[1], v[2], v[3]);
    }
    // Area: [xmin, ymin, xmax, ymax] = [2599950, 1199950, 2600350, 1200350].
    let (vx0, vy0, vx1, vy1) = (2_599_950.0f64, 1_199_950.0f64, 2_600_350.0f64, 1_200_350.0f64);
    let exp = |m: M| -> Vec<i64> {
        let mut v: Vec<i64> = data
            .iter()
            .filter(|(_, c)| match (c[0], c[1], c[2], c[3]) {
                (Some(a), Some(b), Some(cc), Some(d)) => {
                    le(m, a, vx1) && ge(m, cc, vx0) && le(m, b, vy1) && ge(m, d, vy0)
                }
                _ => false,
            })
            .map(|(id, _)| *id)
            .collect();
        v.sort();
        v
    };
    let nan_ids: Vec<i64> = {
        let mut v: Vec<i64> = data
            .iter()
            .filter(|(_, c)| c.iter().any(|x| matches!(x, Some(y) if y.is_nan())))
            .map(|(id, _)| *id)
            .collect();
        v.sort();
        v
    };
    let engine = drain(
        &ds,
        &ViewportQuery::viewport(
            Bbox { xmin: vx0, ymin: vy0, xmax: vx1, ymax: vy1 },
            ds.crs().identifier().to_string(),
        ),
    );
    println!(
        "N ENGINE STREAM (area) ids={}",
        match &engine {
            Ok(v) => fmt_ids(v),
            Err(m) => format!("ERR {m}"),
        }
    );
    let mut proj = format!("\"{source_column}\" AS \"id\", \"{geom}\"");
    for a in &attrs_owned {
        proj.push_str(&format!(", \"{a}\""));
    }
    let d = |v: f64| format!("{v:?}::DOUBLE");
    let sql = format!(
        "SELECT {proj} FROM read_parquet('{}', hive_partitioning = 0) WHERE {} <= {} AND {} >= {} AND {} <= {} AND {} >= {}",
        sql_path(path),
        px.to_sql(),
        d(vx1),
        qx.to_sql(),
        d(vx0),
        py.to_sql(),
        d(vy1),
        qy.to_sql(),
        d(vy0)
    );
    let st = Stmt {
        label: "area [2599950, 1199950, 2600350, 1200350], no filter".to_string(),
        sql,
        exp_a: exp(M::A),
        exp_i: exp(M::I),
        engine: Some(engine),
        file_rows,
        nan_ids,
    };
    let conn = configured_connection().unwrap();
    let mut table = vec![];
    run_ways(&conn, "N", &st, ways, outs, &mut table);
    print_current_setting(&conn, "N");
    print_table("N", &table);
}

// ---------------------------------------------------------------------------------------------
// The test.
// ---------------------------------------------------------------------------------------------

#[test]
fn nan_disabled_optimizers_probe() {
    let dir = files_dir();
    std::fs::create_dir_all(&dir).unwrap();

    // The names the bundled DuckDB knows.
    let lister = configured_connection().unwrap();
    let mut names: Vec<String> = vec![];
    match lister.prepare("SELECT name FROM duckdb_optimizers() ORDER BY name") {
        Ok(mut stmt) => match stmt.query_map(params![], |r| r.get::<_, String>(0)) {
            Ok(rows) => {
                for r in rows {
                    match r {
                        Ok(n) => names.push(n),
                        Err(e) => println!("OPTIMIZER LIST row error: {e}"),
                    }
                }
            }
            Err(e) => println!("OPTIMIZER LIST query FAILED: {e}"),
        },
        Err(e) => println!("OPTIMIZER LIST prepare FAILED: {e}"),
    }
    println!("OPTIMIZER LIST (SELECT name FROM duckdb_optimizers() ORDER BY name), {} names:", names.len());
    for n in &names {
        println!("OPTIMIZER {n}");
    }
    let pick = |want: &str, hints: &[&str]| -> String {
        if names.iter().any(|n| n == want) {
            println!("NAME {want}: listed under that spelling");
            return want.to_string();
        }
        if let Some(n) = names.iter().find(|n| hints.iter().all(|h| n.contains(h))) {
            println!("NAME {want}: NOT listed; using the listed spelling {n}");
            return n.clone();
        }
        println!("NAME {want}: NOT listed and no like spelling; keeping {want}");
        want.to_string()
    };
    let n1 = pick("filter_pushdown", &["filter", "push"]);
    let n2 = pick("statistics_propagation", &["statistics"]);
    let ways: Vec<(String, Option<String>)> = vec![
        ("none".to_string(), None),
        (format!("only {n1}"), Some(n1.clone())),
        (format!("only {n2}"), Some(n2.clone())),
        ("both".to_string(), Some(format!("{n1},{n2}"))),
    ];
    println!("WAYS: {:?}", ways);
    println!("SHAPE (S1..S7, C; no area, index use off, unordered; the path is put in as a quoted literal for the parameter; <ATTRS> are the float columns, one or two):");
    println!("  SELECT \"id\" AS \"id\", \"geometry\", <ATTRS> FROM read_parquet('<PATH>', hive_partitioning = 0) WHERE (<FILTER>)");
    println!("SHAPE (N; the area; the path a quoted literal, the four area values as <number>::DOUBLE for the four bound parameters):");
    println!("  SELECT \"<identity source column>\" AS \"id\", \"<geometry>\"<, float attributes> FROM read_parquet('<PATH>', hive_partitioning = 0) WHERE <xmin> <= <view.xmax> AND <xmax> >= <view.xmin> AND <ymin> <= <view.ymax> AND <ymax> >= <view.ymin>");

    let mut outs: Vec<Out> = vec![];

    // S1..S7.
    let mut s2_ds: Option<Dataset> = None;
    let mut spec_paths: Vec<(PathBuf, usize)> = vec![];
    let all = specs();
    for (i, sp) in all.iter().enumerate() {
        let p = dir.join(sp.file);
        if !p.exists() {
            println!("writing {} into {}", sp.tag, dir.display());
            write_file(&p, &sp.groups, sp.f32col, sp.with_g);
        } else {
            println!("reading existing {}", p.display());
        }
        spec_paths.push((p, i));
    }
    for (p, i) in &spec_paths {
        let sp = &all[*i];
        let only: Vec<&str> = if sp.with_g { vec!["f", "g"] } else { vec!["f"] };
        let file_rows = describe_file(sp.tag, p, Some(&only));
        let rows = rows_of(&sp.groups, sp.f32col);
        let ds = match Dataset::open(p) {
            Ok(d) => d,
            Err(e) => {
                println!("{} OPEN refused: {e}", sp.tag);
                continue;
            }
        };
        println!("{} OPEN ok", sp.tag);
        let conn = configured_connection().unwrap();
        let attrs: Vec<&str> = if sp.with_g { vec!["f", "g"] } else { vec!["f"] };
        run_filters(
            sp.tag,
            p,
            &rows,
            &sp.filters,
            &attrs,
            &ds,
            Some(&ds),
            &conn,
            &ways,
            file_rows,
            &mut outs,
        );
        if sp.tag == "S2" {
            s2_ds = Some(ds);
        }
    }

    // C.
    let c_small = dir.join("c-small.parquet");
    let c_big = dir.join("c-2048.parquet");
    if !c_small.exists() {
        write_c_small(&c_small);
    }
    let small_groups = if c_small.exists() { group_count(&c_small) } else { 0 };
    println!("C attempt 1 (5 rows, ROW_GROUP_SIZE 2): row groups = {small_groups}");
    let (c_path, c_rows, c_which) = if small_groups == 2 {
        (c_small.clone(), c_small_rows(), "5 rows with ROW_GROUP_SIZE 2")
    } else {
        if !c_big.exists() {
            write_c_big(&c_big);
        }
        (c_big.clone(), c_big_rows(), "4096 rows with ROW_GROUP_SIZE 2048")
    };
    println!("C USED: {} ({c_which})", c_path.display());
    if small_groups != 2 && c_small.exists() {
        describe_file("C-attempt-1 (not used)", &c_small, Some(&["f"]));
    }
    let c_file_rows = describe_file("C", &c_path, Some(&["f"]));
    match &s2_ds {
        Some(admit_ds) => {
            let conn = configured_connection().unwrap();
            println!("C: filters admitted against S2's Dataset (C has no GeoParquet metadata, so no open)");
            run_filters(
                "C",
                &c_path,
                &c_rows,
                &std_filters(),
                &["f"],
                admit_ds,
                None,
                &conn,
                &ways,
                c_file_rows,
                &mut outs,
            );
        }
        None => println!("C not run: S2's Dataset did not open, so no filter could be admitted"),
    }

    // N.
    let n_path = dir.join("file-n-nan-member.parquet");
    if n_path.exists() {
        run_n(&n_path, &ways, &mut outs);
    } else {
        println!("N not run: {} is absent", n_path.display());
    }

    // Aggregates.
    println!("==== AGGREGATE");
    for (wi, (wname, _)) in ways.iter().enumerate() {
        let sel: Vec<&Out> = outs.iter().filter(|o| o.way == wi).collect();
        let ran = sel.iter().filter(|o| o.ran).count();
        let not_ran = sel.len() - ran;
        let ea = sel.iter().filter(|o| o.ran && o.eq_a).count();
        let ei = sel.iter().filter(|o| o.ran && o.eq_i).count();
        println!(
            "AGG way={wname}: cases={} ran={ran} not_run={not_ran} equal_A={ea} equal_IEEE={ei}",
            sel.len()
        );
        for o in &sel {
            if !(o.ran && o.eq_a) {
                println!(
                    "AGG way={wname}: NOT equal A (ran={}): {} {} (equal_IEEE={})",
                    o.ran, o.tag, o.label, o.eq_i
                );
            }
        }
    }
    let eng: Vec<&Out> = outs.iter().filter(|o| o.way == 0 && o.engine_eq.is_some()).collect();
    let eng_yes = eng.iter().filter(|o| o.engine_eq == Some(true)).count();
    println!("AGG engine check (no setting): compared={} equal={eng_yes}", eng.len());
    for o in &eng {
        if o.engine_eq != Some(true) {
            println!("AGG engine check differs: {} {}", o.tag, o.label);
        }
    }
    println!("DONE");
}
```

## 3. Statement shapes (verbatim from the log, lines for SHAPE; then one concrete statement per kind)

The shape lines as the test printed them:
```
SHAPE (S1..S7, C; no area, index use off, unordered; the path is put in as a quoted literal for the parameter; <ATTRS> are the float columns, one or two):
  SELECT "id" AS "id", "geometry", <ATTRS> FROM read_parquet('<PATH>', hive_partitioning = 0) WHERE (<FILTER>)
SHAPE (N; the area; the path a quoted literal, the four area values as <number>::DOUBLE for the four bound parameters):
  SELECT "<identity source column>" AS "id", "<geometry>"<, float attributes> FROM read_parquet('<PATH>', hive_partitioning = 0) WHERE <xmin> <= <view.xmax> AND <xmax> >= <view.xmin> AND <ymin> <= <view.ymax> AND <ymax> >= <view.ymin>
```

Concrete statements, from "CASE SQL" lines of the log:
```
SELECT "id" AS "id", "geometry", "f" FROM read_parquet('D:/wt-data/nansetting-1219/files/s2.parquet', hive_partitioning = 0) WHERE (f > 0)
SELECT "id" AS "id", "geometry" FROM read_parquet('D:/wt-data/nansetting-1219/files/file-n-nan-member.parquet', hive_partitioning = 0) WHERE "bbox"."xmin" <= 2600350.0::DOUBLE AND "bbox"."xmax" >= 2599950.0::DOUBLE AND "bbox"."ymin" <= 1200350.0::DOUBLE AND "bbox"."ymax" >= 1199950.0::DOUBLE
```
- S7 has `"f", "g"` in the attribute list.
- N's attribute list is empty. N has no float column outside its covering, so the log line reads "N float attributes used in the projection: []".

## 4. The files (verbatim from p-03-run.log; "FILE" lines)

S1 to S7 were written by the test. C was written by DuckDB. N was copied.

```
FILE S1 path=D:/wt-data/nansetting-1219/files\s1.parquet size=4858 sha256=c5d8f52e58a5a8c19ddd22ce8cc9f8f8c4957b15456353a2913832f1324518c7
FILE S1 row_groups=1 total_rows=3
FILE S1 group 0 rows=3
FILE S1 group 0 column f physical_type=DOUBLE statistics present: min=-2.0 (bits 0xc000000000000000, is_nan=false) max=-1.0 (bits 0xbff0000000000000, is_nan=false) null_count=Some(0) distinct=None

FILE S2 path=D:/wt-data/nansetting-1219/files\s2.parquet size=6363 sha256=a0b0f01ab7e9f53de1aba1a68145a2e44f64996cf7d68aea3af8352c6f512c24
FILE S2 row_groups=2 total_rows=5
FILE S2 group 0 rows=2
FILE S2 group 0 column f physical_type=DOUBLE statistics present: min=-2.0 (bits 0xc000000000000000, is_nan=false) max=-2.0 (bits 0xc000000000000000, is_nan=false) null_count=Some(0) distinct=None
FILE S2 group 1 rows=3
FILE S2 group 1 column f physical_type=DOUBLE statistics present: min=1.0 (bits 0x3ff0000000000000, is_nan=false) max=3.0 (bits 0x4008000000000000, is_nan=false) null_count=Some(0) distinct=None

FILE S3 path=D:/wt-data/nansetting-1219/files\s3.parquet size=6293 sha256=ef6b2fe291edcdc92af3f44160c372359e1df7f011658cce1e21f9e8bc7660a0
FILE S3 row_groups=2 total_rows=5
FILE S3 group 0 rows=2
FILE S3 group 0 column f physical_type=FLOAT statistics present: min=-2.0 (bits 0xc0000000, is_nan=false) max=-2.0 (bits 0xc0000000, is_nan=false) null_count=Some(0) distinct=None
FILE S3 group 1 rows=3
FILE S3 group 1 column f physical_type=FLOAT statistics present: min=1.0 (bits 0x3f800000, is_nan=false) max=3.0 (bits 0x40400000, is_nan=false) null_count=Some(0) distinct=None

FILE S4 path=D:/wt-data/nansetting-1219/files\s4.parquet size=6352 sha256=5be21b10e5d538acd74ec44f509f4f24e05fdec6b54f7019f601f965bc977eba
FILE S4 row_groups=2 total_rows=5
FILE S4 group 0 rows=3
FILE S4 group 0 column f physical_type=DOUBLE statistics present: min=1.0 (bits 0x3ff0000000000000, is_nan=false) max=1.0 (bits 0x3ff0000000000000, is_nan=false) null_count=Some(0) distinct=None
FILE S4 group 1 rows=2
FILE S4 group 1 column f physical_type=DOUBLE statistics present: min=2.0 (bits 0x4000000000000000, is_nan=false) max=2.0 (bits 0x4000000000000000, is_nan=false) null_count=Some(0) distinct=None

FILE S5 path=D:/wt-data/nansetting-1219/files\s5.parquet size=6190 sha256=d5380f4da476b9e0e22de9ecbf15064159ed2f568a2728ad45600d038a0ebc1c
FILE S5 row_groups=2 total_rows=4
FILE S5 group 0 rows=2
FILE S5 group 0 column f physical_type=DOUBLE statistics present: min=none max=none null_count=Some(0) distinct=None
FILE S5 group 1 rows=2
FILE S5 group 1 column f physical_type=DOUBLE statistics present: min=1.0 (bits 0x3ff0000000000000, is_nan=false) max=2.0 (bits 0x4000000000000000, is_nan=false) null_count=Some(0) distinct=None

FILE S6 path=D:/wt-data/nansetting-1219/files\s6.parquet size=6447 sha256=b6c740612eb18141b7270f13630ad8c0d1a55852d296b2ef7724778555d06954
FILE S6 row_groups=2 total_rows=6
FILE S6 group 0 rows=3
FILE S6 group 0 column f physical_type=DOUBLE statistics present: min=-inf (bits 0xfff0000000000000, is_nan=false) max=0.0 (bits 0x0000000000000000, is_nan=false) null_count=Some(0) distinct=None
FILE S6 group 1 rows=3
FILE S6 group 1 column f physical_type=DOUBLE statistics present: min=-0.0 (bits 0x8000000000000000, is_nan=false) max=inf (bits 0x7ff0000000000000, is_nan=false) null_count=Some(0) distinct=None

FILE S7 path=D:/wt-data/nansetting-1219/files\s7.parquet size=6865 sha256=69f935bfccb7bd20e7e1add149e5cf8428a502c64c2b1ecf2aa7b2cc8089595c
FILE S7 row_groups=2 total_rows=5
FILE S7 group 0 rows=3
FILE S7 group 0 column f physical_type=DOUBLE statistics present: min=1.0 (bits 0x3ff0000000000000, is_nan=false) max=3.0 (bits 0x4008000000000000, is_nan=false) null_count=Some(0) distinct=None
FILE S7 group 0 column g physical_type=DOUBLE statistics present: min=1.0 (bits 0x3ff0000000000000, is_nan=false) max=2.0 (bits 0x4000000000000000, is_nan=false) null_count=Some(0) distinct=None
FILE S7 group 1 rows=2
FILE S7 group 1 column f physical_type=DOUBLE statistics present: min=-1.0 (bits 0xbff0000000000000, is_nan=false) max=-1.0 (bits 0xbff0000000000000, is_nan=false) null_count=Some(0) distinct=None
FILE S7 group 1 column g physical_type=DOUBLE statistics present: min=-2.0 (bits 0xc000000000000000, is_nan=false) max=-2.0 (bits 0xc000000000000000, is_nan=false) null_count=Some(0) distinct=None
```
- Every S file has the leaf columns id:INT64, geometry:BYTE_ARRAY, the four bbox.* DOUBLE columns and f (DOUBLE; FLOAT for S3). S7 also has g:DOUBLE.
- No min or max of any S column is NaN. In S5 group 0 (all NaN) the writer wrote no min and no max.

C: DuckDB's COPY, written by the bundled crate. Attempt 1 was 5 rows with ROW_GROUP_SIZE 2, and it gave ONE row group, not two. So the 2048-row fallback was used. C is c-2048.parquet: 4096 rows, ROW_GROUP_SIZE 2048.
- Group 0 holds ids 1 to 2048 with f = -2.0 except id 2 = NaN.
- Group 1 holds ids 2049 to 4096 with f = 1.0 on odd ids and 3.0 on even ids, except id 2050 = NaN.
```
C attempt 1 (5 rows, ROW_GROUP_SIZE 2): row groups = 1
C USED: D:/wt-data/nansetting-1219/files\c-2048.parquet (4096 rows with ROW_GROUP_SIZE 2048)
FILE C-attempt-1 (not used) path=D:/wt-data/nansetting-1219/files\c-small.parquet size=605 sha256=0f402f573cd057251312ef9b7a9d76ca00325e14fb3bf71948a4f2698763eaff
FILE C-attempt-1 (not used) row_groups=1 total_rows=5
FILE C-attempt-1 (not used) leaf columns = id:INT64, geometry:BYTE_ARRAY, f:DOUBLE
FILE C-attempt-1 (not used) no key-value metadata
FILE C-attempt-1 (not used) group 0 rows=5
FILE C-attempt-1 (not used) group 0 column f physical_type=DOUBLE statistics present: min=none max=none null_count=Some(0) distinct=None
FILE C path=D:/wt-data/nansetting-1219/files\c-2048.parquet size=18415 sha256=05090836bc3a0b7d10f6b2aa3036b801ae5809f89c1f6c90de25b597fc3a2430
FILE C row_groups=2 total_rows=4096
FILE C leaf columns = id:INT64, geometry:BYTE_ARRAY, f:DOUBLE
FILE C no key-value metadata
FILE C group 0 rows=2048
FILE C group 0 column f physical_type=DOUBLE statistics present: min=none max=none null_count=Some(0) distinct=Some(2)
FILE C group 1 rows=2048
FILE C group 1 column f physical_type=DOUBLE statistics present: min=none max=none null_count=Some(0) distinct=Some(3)
```
The C write statements as printed:
```
C-WRITE-SQL (small): COPY (SELECT id, '\x01\x01\x00\x00\x00\x00\x00\x00\x80\x20\xD6\x43\x41\x00\x00\x00\x00\x81\x4F\x32\x41'::BLOB AS geometry, f FROM (VALUES (1::BIGINT, -2.0::DOUBLE), (2::BIGINT, 'NaN'::DOUBLE), (3::BIGINT, 1.0::DOUBLE), (4::BIGINT, 'NaN'::DOUBLE), (5::BIGINT, 3.0::DOUBLE)) t(id, f) ORDER BY id) TO 'D:/wt-data/nansetting-1219/files/c-small.parquet' (FORMAT parquet, ROW_GROUP_SIZE 2)
C-WRITE-SQL (2048 rows a group): COPY (SELECT i::BIGINT AS id, '\x01\x01\x00\x00\x00\x00\x00\x00\x80\x20\xD6\x43\x41\x00\x00\x00\x00\x81\x4F\x32\x41'::BLOB AS geometry, (CASE WHEN i IN (2, 2050) THEN 'NaN'::DOUBLE WHEN i <= 2048 THEN -2.0::DOUBLE WHEN i % 2 = 1 THEN 1.0::DOUBLE ELSE 3.0::DOUBLE END)::DOUBLE AS f FROM range(1, 4097) t(i) ORDER BY i) TO 'D:/wt-data/nansetting-1219/files/c-2048.parquet' (FORMAT parquet, ROW_GROUP_SIZE 2048)
```

N is the copy of file N. All four covering columns are float.
```
FILE N path=D:/wt-data/nansetting-1219/files\file-n-nan-member.parquet size=4666 sha256=cb898e73623bba7c0b2ef90346aed64b8536c5a13b40f2b3771635ebbacc66cd
FILE N row_groups=1 total_rows=2
FILE N leaf columns = id:INT64, bbox.xmin:DOUBLE, bbox.ymin:DOUBLE, bbox.xmax:DOUBLE, bbox.ymax:DOUBLE, geometry:BYTE_ARRAY
FILE N geo primary_column=geometry covering={"bbox":{"xmax":["bbox","xmax"],"xmin":["bbox","xmin"],"ymax":["bbox","ymax"],"ymin":["bbox","ymin"]}}
FILE N group 0 rows=2
FILE N group 0 column bbox.xmin physical_type=DOUBLE statistics present: min=2600000.0 (bits 0x4143d62000000000, is_nan=false) max=2600000.0 (bits 0x4143d62000000000, is_nan=false) null_count=Some(0) distinct=None
FILE N group 0 column bbox.ymin physical_type=DOUBLE statistics present: min=1200000.0 (bits 0x41324f8000000000, is_nan=false) max=1200000.0 (bits 0x41324f8000000000, is_nan=false) null_count=Some(0) distinct=None
FILE N group 0 column bbox.xmax physical_type=DOUBLE statistics present: min=2600300.0 (bits 0x4143d6b600000000, is_nan=false) max=2601300.0 (bits 0x4143d8aa00000000, is_nan=false) null_count=Some(0) distinct=None
FILE N group 0 column bbox.ymax physical_type=DOUBLE statistics present: min=1200300.0 (bits 0x413250ac00000000, is_nan=false) max=1200300.0 (bits 0x413250ac00000000, is_nan=false) null_count=Some(0) distinct=None
N ROW id=0 xmin=Some(2600000.0) ymin=Some(1200000.0) xmax=Some(2600300.0) ymax=Some(1200300.0)
N ROW id=1 xmin=Some(NaN) ymin=Some(1200000.0) xmax=Some(2601300.0) ymax=Some(1200300.0)
N ENGINE STREAM (area) ids=[0-1] (n=2)
```
- N's NaN is in row id 1's xmin, which the footer's min and max leave out.

## 5. The tables

Compaction applied to the log's tables, and nothing else:
- Way names are shortened: `none`; `fp` = only filter_pushdown; `sp` = only statistics_propagation; `both`.
- The "(n=k)" counts are dropped from id sets. They are in the log.
- "none of N" = no scan operator in the plan (an empty result).
- "A+I" = matches both A and IEEE.
- "A" is DuckDB's ordering. "IEEE" is the IEEE model. Both were computed in the test from the values written.
- Columns: filter | way | FILTER operator | filter listed in the scan | empty result | scan rows of file rows | ids delivered | A | IEEE | matches | equal to the engine's ids (no setting; n/a otherwise).
- The ids come from running the statement itself. The scan rows come from EXPLAIN ANALYZE as the test parsed them, and the full text is in the log.

S1 (1 group, rows 3)
```
| `f > 0` | none | no | no | yes | none of 3 | [] | [2] | [] | IEEE | yes |
| `f > 0` | fp | no | no | yes | none of 3 | [] | [2] | [] | IEEE | n/a |
| `f > 0` | sp | no | yes | no | 0 of 3 | [] | [2] | [] | IEEE | n/a |
| `f > 0` | both | yes | no | no | 3 of 3 | [2] | [2] | [] | A | n/a |
| `f >= 0` | none | no | no | yes | none of 3 | [] | [2] | [] | IEEE | yes |
| `f >= 0` | fp | no | no | yes | none of 3 | [] | [2] | [] | IEEE | n/a |
| `f >= 0` | sp | no | yes | no | 0 of 3 | [] | [2] | [] | IEEE | n/a |
| `f >= 0` | both | yes | no | no | 3 of 3 | [2] | [2] | [] | A | n/a |
| `f > 1e200` | none | no | no | yes | none of 3 | [] | [2] | [] | IEEE | yes |
| `f > 1e200` | fp | no | no | yes | none of 3 | [] | [2] | [] | IEEE | n/a |
| `f > 1e200` | sp | no | yes | no | 0 of 3 | [] | [2] | [] | IEEE | n/a |
| `f > 1e200` | both | yes | no | no | 3 of 3 | [2] | [2] | [] | A | n/a |
| `NOT (f > 0)` | none | no | no | no | 3 of 3 | [1-3] | [1,3] | [1-3] | IEEE | yes |
| `NOT (f > 0)` | fp | no | no | no | 3 of 3 | [1-3] | [1,3] | [1-3] | IEEE | n/a |
| `NOT (f > 0)` | sp | no | yes | no | 2 of 3 | [1,3] | [1,3] | [1-3] | A | n/a |
| `NOT (f > 0)` | both | yes | no | no | 3 of 3 | [1,3] | [1,3] | [1-3] | A | n/a |
| `f <> 1` | none | no | no | no | 3 of 3 | [1-3] | [1-3] | [1-3] | A+I | yes |
| `f <> 1` | fp | yes | no | no | 3 of 3 | [1-3] | [1-3] | [1-3] | A+I | n/a |
| `f <> 1` | sp | no | yes | no | 3 of 3 | [1-3] | [1-3] | [1-3] | A+I | n/a |
| `f <> 1` | both | yes | no | no | 3 of 3 | [1-3] | [1-3] | [1-3] | A+I | n/a |
| `f < 0` | none | no | no | no | 3 of 3 | [1-3] | [1,3] | [1,3] | neither | yes |
| `f < 0` | fp | no | no | no | 3 of 3 | [1-3] | [1,3] | [1,3] | neither | n/a |
| `f < 0` | sp | no | yes | no | 2 of 3 | [1,3] | [1,3] | [1,3] | A+I | n/a |
| `f < 0` | both | yes | no | no | 3 of 3 | [1,3] | [1,3] | [1,3] | A+I | n/a |
| `f <= 0` | none | no | no | no | 3 of 3 | [1-3] | [1,3] | [1,3] | neither | yes |
| `f <= 0` | fp | no | no | no | 3 of 3 | [1-3] | [1,3] | [1,3] | neither | n/a |
| `f <= 0` | sp | no | yes | no | 2 of 3 | [1,3] | [1,3] | [1,3] | A+I | n/a |
| `f <= 0` | both | yes | no | no | 3 of 3 | [1,3] | [1,3] | [1,3] | A+I | n/a |
| `f = -1` | none | no | yes | no | 1 of 3 | [3] | [3] | [3] | A+I | yes |
| `f = -1` | fp | yes | no | no | 3 of 3 | [3] | [3] | [3] | A+I | n/a |
| `f = -1` | sp | no | yes | no | 1 of 3 | [3] | [3] | [3] | A+I | n/a |
| `f = -1` | both | yes | no | no | 3 of 3 | [3] | [3] | [3] | A+I | n/a |
| `f BETWEEN 0 AND 2` | none | no | no | yes | none of 3 | [] | [] | [] | A+I | yes |
| `f BETWEEN 0 AND 2` | fp | no | no | yes | none of 3 | [] | [] | [] | A+I | n/a |
| `f BETWEEN 0 AND 2` | sp | no | yes | no | 0 of 3 | [] | [] | [] | A+I | n/a |
| `f BETWEEN 0 AND 2` | both | yes | no | no | 3 of 3 | [] | [] | [] | A+I | n/a |
| `f IN (1, 3)` | none | no | no | yes | none of 3 | [] | [] | [] | A+I | yes |
| `f IN (1, 3)` | fp | no | no | yes | none of 3 | [] | [] | [] | A+I | n/a |
| `f IN (1, 3)` | sp | yes | yes | no | 0 of 3 | [] | [] | [] | A+I | n/a |
| `f IN (1, 3)` | both | yes | no | no | 3 of 3 | [] | [] | [] | A+I | n/a |
```

S2 (2 groups, rows 5)
```
| `f > 0` | none | no | yes | no | 3 of 5 | [3-5] | [2-5] | [3,5] | neither | yes |
| `f > 0` | fp | yes | no | no | 5 of 5 | [2-5] | [2-5] | [3,5] | A | n/a |
| `f > 0` | sp | no | yes | no | 3 of 5 | [3-5] | [2-5] | [3,5] | neither | n/a |
| `f > 0` | both | yes | no | no | 5 of 5 | [2-5] | [2-5] | [3,5] | A | n/a |
| `f >= 0` | none | no | yes | no | 3 of 5 | [3-5] | [2-5] | [3,5] | neither | yes |
| `f >= 0` | fp | yes | no | no | 5 of 5 | [2-5] | [2-5] | [3,5] | A | n/a |
| `f >= 0` | sp | no | yes | no | 3 of 5 | [3-5] | [2-5] | [3,5] | neither | n/a |
| `f >= 0` | both | yes | no | no | 5 of 5 | [2-5] | [2-5] | [3,5] | A | n/a |
| `f > 1e200` | none | no | no | yes | none of 5 | [] | [2,4] | [] | IEEE | yes |
| `f > 1e200` | fp | no | no | yes | none of 5 | [] | [2,4] | [] | IEEE | n/a |
| `f > 1e200` | sp | no | yes | no | 0 of 5 | [] | [2,4] | [] | IEEE | n/a |
| `f > 1e200` | both | yes | no | no | 5 of 5 | [2,4] | [2,4] | [] | A | n/a |
| `NOT (f > 0)` | none | no | yes | no | 1 of 5 | [1] | [1] | [1-2,4] | A | yes |
| `NOT (f > 0)` | fp | yes | no | no | 5 of 5 | [1] | [1] | [1-2,4] | A | n/a |
| `NOT (f > 0)` | sp | no | yes | no | 1 of 5 | [1] | [1] | [1-2,4] | A | n/a |
| `NOT (f > 0)` | both | yes | no | no | 5 of 5 | [1] | [1] | [1-2,4] | A | n/a |
| `f <> 1` | none | no | yes | no | 4 of 5 | [1-2,4-5] | [1-2,4-5] | [1-2,4-5] | A+I | yes |
| `f <> 1` | fp | yes | no | no | 5 of 5 | [1-2,4-5] | [1-2,4-5] | [1-2,4-5] | A+I | n/a |
| `f <> 1` | sp | no | yes | no | 4 of 5 | [1-2,4-5] | [1-2,4-5] | [1-2,4-5] | A+I | n/a |
| `f <> 1` | both | yes | no | no | 5 of 5 | [1-2,4-5] | [1-2,4-5] | [1-2,4-5] | A+I | n/a |
| `f < 0` | none | no | yes | no | 1 of 5 | [1] | [1] | [1] | A+I | yes |
| `f < 0` | fp | yes | no | no | 5 of 5 | [1] | [1] | [1] | A+I | n/a |
| `f < 0` | sp | no | yes | no | 1 of 5 | [1] | [1] | [1] | A+I | n/a |
| `f < 0` | both | yes | no | no | 5 of 5 | [1] | [1] | [1] | A+I | n/a |
| `f <= 0` | none | no | yes | no | 1 of 5 | [1] | [1] | [1] | A+I | yes |
| `f <= 0` | fp | yes | no | no | 5 of 5 | [1] | [1] | [1] | A+I | n/a |
| `f <= 0` | sp | no | yes | no | 1 of 5 | [1] | [1] | [1] | A+I | n/a |
| `f <= 0` | both | yes | no | no | 5 of 5 | [1] | [1] | [1] | A+I | n/a |
| `f = -1` | none | no | yes | no | 0 of 5 | [] | [] | [] | A+I | yes |
| `f = -1` | fp | yes | no | no | 5 of 5 | [] | [] | [] | A+I | n/a |
| `f = -1` | sp | no | yes | no | 0 of 5 | [] | [] | [] | A+I | n/a |
| `f = -1` | both | yes | no | no | 5 of 5 | [] | [] | [] | A+I | n/a |
| `f BETWEEN 0 AND 2` | none | no | yes | no | 1 of 5 | [3] | [3] | [3] | A+I | yes |
| `f BETWEEN 0 AND 2` | fp | yes | no | no | 5 of 5 | [3] | [3] | [3] | A+I | n/a |
| `f BETWEEN 0 AND 2` | sp | no | yes | no | 1 of 5 | [3] | [3] | [3] | A+I | n/a |
| `f BETWEEN 0 AND 2` | both | yes | no | no | 5 of 5 | [3] | [3] | [3] | A+I | n/a |
| `f IN (1, 3)` | none | yes | yes | no | 3 of 5 | [3,5] | [3,5] | [3,5] | A+I | yes |
| `f IN (1, 3)` | fp | yes | no | no | 5 of 5 | [3,5] | [3,5] | [3,5] | A+I | n/a |
| `f IN (1, 3)` | sp | yes | yes | no | 3 of 5 | [3,5] | [3,5] | [3,5] | A+I | n/a |
| `f IN (1, 3)` | both | yes | no | no | 5 of 5 | [3,5] | [3,5] | [3,5] | A+I | n/a |
```

S3 (Float32; same rows and groups as S2). It differs from S2 in exactly one place: `f > 1e200` with sp alone.
```
| `f > 0` | none | no | yes | no | 3 of 5 | [3-5] | [2-5] | [3,5] | neither | yes |
| `f > 0` | fp | yes | no | no | 5 of 5 | [2-5] | [2-5] | [3,5] | A | n/a |
| `f > 0` | sp | no | yes | no | 3 of 5 | [3-5] | [2-5] | [3,5] | neither | n/a |
| `f > 0` | both | yes | no | no | 5 of 5 | [2-5] | [2-5] | [3,5] | A | n/a |
| `f >= 0` | none | no | yes | no | 3 of 5 | [3-5] | [2-5] | [3,5] | neither | yes |
| `f >= 0` | fp | yes | no | no | 5 of 5 | [2-5] | [2-5] | [3,5] | A | n/a |
| `f >= 0` | sp | no | yes | no | 3 of 5 | [3-5] | [2-5] | [3,5] | neither | n/a |
| `f >= 0` | both | yes | no | no | 5 of 5 | [2-5] | [2-5] | [3,5] | A | n/a |
| `f > 1e200` | none | no | no | yes | none of 5 | [] | [2,4] | [] | IEEE | yes |
| `f > 1e200` | fp | no | no | yes | none of 5 | [] | [2,4] | [] | IEEE | n/a |
| `f > 1e200` | sp | no | yes | no | 2 of 5 | [2,4] | [2,4] | [] | A | n/a |
| `f > 1e200` | both | yes | no | no | 5 of 5 | [2,4] | [2,4] | [] | A | n/a |
| `NOT (f > 0)` | none | no | yes | no | 1 of 5 | [1] | [1] | [1-2,4] | A | yes |
| `NOT (f > 0)` | fp | yes | no | no | 5 of 5 | [1] | [1] | [1-2,4] | A | n/a |
| `NOT (f > 0)` | sp | no | yes | no | 1 of 5 | [1] | [1] | [1-2,4] | A | n/a |
| `NOT (f > 0)` | both | yes | no | no | 5 of 5 | [1] | [1] | [1-2,4] | A | n/a |
| `f <> 1` | none | no | yes | no | 4 of 5 | [1-2,4-5] | [1-2,4-5] | [1-2,4-5] | A+I | yes |
| `f <> 1` | fp | yes | no | no | 5 of 5 | [1-2,4-5] | [1-2,4-5] | [1-2,4-5] | A+I | n/a |
| `f <> 1` | sp | no | yes | no | 4 of 5 | [1-2,4-5] | [1-2,4-5] | [1-2,4-5] | A+I | n/a |
| `f <> 1` | both | yes | no | no | 5 of 5 | [1-2,4-5] | [1-2,4-5] | [1-2,4-5] | A+I | n/a |
| `f < 0` | none | no | yes | no | 1 of 5 | [1] | [1] | [1] | A+I | yes |
| `f < 0` | fp | yes | no | no | 5 of 5 | [1] | [1] | [1] | A+I | n/a |
| `f < 0` | sp | no | yes | no | 1 of 5 | [1] | [1] | [1] | A+I | n/a |
| `f < 0` | both | yes | no | no | 5 of 5 | [1] | [1] | [1] | A+I | n/a |
| `f <= 0` | none | no | yes | no | 1 of 5 | [1] | [1] | [1] | A+I | yes |
| `f <= 0` | fp | yes | no | no | 5 of 5 | [1] | [1] | [1] | A+I | n/a |
| `f <= 0` | sp | no | yes | no | 1 of 5 | [1] | [1] | [1] | A+I | n/a |
| `f <= 0` | both | yes | no | no | 5 of 5 | [1] | [1] | [1] | A+I | n/a |
| `f = -1` | none | no | yes | no | 0 of 5 | [] | [] | [] | A+I | yes |
| `f = -1` | fp | yes | no | no | 5 of 5 | [] | [] | [] | A+I | n/a |
| `f = -1` | sp | no | yes | no | 0 of 5 | [] | [] | [] | A+I | n/a |
| `f = -1` | both | yes | no | no | 5 of 5 | [] | [] | [] | A+I | n/a |
| `f BETWEEN 0 AND 2` | none | no | yes | no | 1 of 5 | [3] | [3] | [3] | A+I | yes |
| `f BETWEEN 0 AND 2` | fp | yes | no | no | 5 of 5 | [3] | [3] | [3] | A+I | n/a |
| `f BETWEEN 0 AND 2` | sp | no | yes | no | 1 of 5 | [3] | [3] | [3] | A+I | n/a |
| `f BETWEEN 0 AND 2` | both | yes | no | no | 5 of 5 | [3] | [3] | [3] | A+I | n/a |
| `f IN (1, 3)` | none | yes | yes | no | 3 of 5 | [3,5] | [3,5] | [3,5] | A+I | yes |
| `f IN (1, 3)` | fp | yes | no | no | 5 of 5 | [3,5] | [3,5] | [3,5] | A+I | n/a |
| `f IN (1, 3)` | sp | yes | yes | no | 3 of 5 | [3,5] | [3,5] | [3,5] | A+I | n/a |
| `f IN (1, 3)` | both | yes | no | no | 5 of 5 | [3,5] | [3,5] | [3,5] | A+I | n/a |
```

S4 (rows 5)
```
| `f <> 1` | none | no | yes | no | 2 of 5 | [4-5] | [3-5] | [3-5] | neither | yes |
| `f <> 1` | fp | yes | no | no | 5 of 5 | [3-5] | [3-5] | [3-5] | A+I | n/a |
| `f <> 1` | sp | no | yes | no | 2 of 5 | [4-5] | [3-5] | [3-5] | neither | n/a |
| `f <> 1` | both | yes | no | no | 5 of 5 | [3-5] | [3-5] | [3-5] | A+I | n/a |
| `f = 1` | none | no | yes | no | 2 of 5 | [1-2] | [1-2] | [1-2] | A+I | yes |
| `f = 1` | fp | yes | no | no | 5 of 5 | [1-2] | [1-2] | [1-2] | A+I | n/a |
| `f = 1` | sp | no | yes | no | 2 of 5 | [1-2] | [1-2] | [1-2] | A+I | n/a |
| `f = 1` | both | yes | no | no | 5 of 5 | [1-2] | [1-2] | [1-2] | A+I | n/a |
| `NOT (f = 1)` | none | no | yes | no | 2 of 5 | [4-5] | [3-5] | [3-5] | neither | yes |
| `NOT (f = 1)` | fp | yes | no | no | 5 of 5 | [3-5] | [3-5] | [3-5] | A+I | n/a |
| `NOT (f = 1)` | sp | no | yes | no | 2 of 5 | [4-5] | [3-5] | [3-5] | neither | n/a |
| `NOT (f = 1)` | both | yes | no | no | 5 of 5 | [3-5] | [3-5] | [3-5] | A+I | n/a |
```

S5 (rows 4)
```
| `f > 0` | none | no | yes | no | 4 of 4 | [1-4] | [1-4] | [3-4] | A | yes |
| `f > 0` | fp | yes | no | no | 4 of 4 | [1-4] | [1-4] | [3-4] | A | n/a |
| `f > 0` | sp | no | yes | no | 4 of 4 | [1-4] | [1-4] | [3-4] | A | n/a |
| `f > 0` | both | yes | no | no | 4 of 4 | [1-4] | [1-4] | [3-4] | A | n/a |
| `f < 0` | none | no | yes | no | 0 of 4 | [] | [] | [] | A+I | yes |
| `f < 0` | fp | yes | no | no | 4 of 4 | [] | [] | [] | A+I | n/a |
| `f < 0` | sp | no | yes | no | 0 of 4 | [] | [] | [] | A+I | n/a |
| `f < 0` | both | yes | no | no | 4 of 4 | [] | [] | [] | A+I | n/a |
| `f <> 1` | none | no | yes | no | 3 of 4 | [1-2,4] | [1-2,4] | [1-2,4] | A+I | yes |
| `f <> 1` | fp | yes | no | no | 4 of 4 | [1-2,4] | [1-2,4] | [1-2,4] | A+I | n/a |
| `f <> 1` | sp | no | yes | no | 3 of 4 | [1-2,4] | [1-2,4] | [1-2,4] | A+I | n/a |
| `f <> 1` | both | yes | no | no | 4 of 4 | [1-2,4] | [1-2,4] | [1-2,4] | A+I | n/a |
| `f = 1` | none | no | yes | no | 1 of 4 | [3] | [3] | [3] | A+I | yes |
| `f = 1` | fp | yes | no | no | 4 of 4 | [3] | [3] | [3] | A+I | n/a |
| `f = 1` | sp | no | yes | no | 1 of 4 | [3] | [3] | [3] | A+I | n/a |
| `f = 1` | both | yes | no | no | 4 of 4 | [3] | [3] | [3] | A+I | n/a |
```

S6 (rows 6)
```
| `f > 0` | none | no | yes | no | 3 of 6 | [3,5-6] | [3,5-6] | [5] | A | yes |
| `f > 0` | fp | yes | no | no | 6 of 6 | [3,5-6] | [3,5-6] | [5] | A | n/a |
| `f > 0` | sp | no | yes | no | 3 of 6 | [3,5-6] | [3,5-6] | [5] | A | n/a |
| `f > 0` | both | yes | no | no | 6 of 6 | [3,5-6] | [3,5-6] | [5] | A | n/a |
| `f >= 0` | none | no | yes | no | 5 of 6 | [2-6] | [2-6] | [2,4-5] | A | yes |
| `f >= 0` | fp | yes | no | no | 6 of 6 | [2-6] | [2-6] | [2,4-5] | A | n/a |
| `f >= 0` | sp | no | yes | no | 5 of 6 | [2-6] | [2-6] | [2,4-5] | A | n/a |
| `f >= 0` | both | yes | no | no | 6 of 6 | [2-6] | [2-6] | [2,4-5] | A | n/a |
| `f < 0` | none | no | yes | no | 1 of 6 | [1] | [1] | [1] | A+I | yes |
| `f < 0` | fp | yes | no | no | 6 of 6 | [1] | [1] | [1] | A+I | n/a |
| `f < 0` | sp | no | yes | no | 1 of 6 | [1] | [1] | [1] | A+I | n/a |
| `f < 0` | both | yes | no | no | 6 of 6 | [1] | [1] | [1] | A+I | n/a |
| `f = 0` | none | no | yes | no | 2 of 6 | [2,4] | [2,4] | [2,4] | A+I | yes |
| `f = 0` | fp | yes | no | no | 6 of 6 | [2,4] | [2,4] | [2,4] | A+I | n/a |
| `f = 0` | sp | no | yes | no | 2 of 6 | [2,4] | [2,4] | [2,4] | A+I | n/a |
| `f = 0` | both | yes | no | no | 6 of 6 | [2,4] | [2,4] | [2,4] | A+I | n/a |
| `f > 1e308` | none | no | yes | no | 3 of 6 | [3,5-6] | [3,5-6] | [5] | A | yes |
| `f > 1e308` | fp | yes | no | no | 6 of 6 | [3,5-6] | [3,5-6] | [5] | A | n/a |
| `f > 1e308` | sp | no | yes | no | 3 of 6 | [3,5-6] | [3,5-6] | [5] | A | n/a |
| `f > 1e308` | both | yes | no | no | 6 of 6 | [3,5-6] | [3,5-6] | [5] | A | n/a |
| `f < -1e308` | none | no | yes | no | 1 of 6 | [1] | [1] | [1] | A+I | yes |
| `f < -1e308` | fp | yes | no | no | 6 of 6 | [1] | [1] | [1] | A+I | n/a |
| `f < -1e308` | sp | no | yes | no | 1 of 6 | [1] | [1] | [1] | A+I | n/a |
| `f < -1e308` | both | yes | no | no | 6 of 6 | [1] | [1] | [1] | A+I | n/a |
```

S7 (rows 5; f and g)
```
| `f > g` | none | yes | no | no | 5 of 5 | [2,5] | [2,5] | [5] | A | yes |
| `f > g` | fp | yes | no | no | 5 of 5 | [2,5] | [2,5] | [5] | A | n/a |
| `f > g` | sp | yes | no | no | 5 of 5 | [2,5] | [2,5] | [5] | A | n/a |
| `f > g` | both | yes | no | no | 5 of 5 | [2,5] | [2,5] | [5] | A | n/a |
| `f + 1 > 0` | none | no | yes | no | 4 of 5 | [1-4] | [1-4] | [1,3] | A | yes |
| `f + 1 > 0` | fp | yes | no | no | 5 of 5 | [1-4] | [1-4] | [1,3] | A | n/a |
| `f + 1 > 0` | sp | no | yes | no | 4 of 5 | [1-4] | [1-4] | [1,3] | A | n/a |
| `f + 1 > 0` | both | yes | no | no | 5 of 5 | [1-4] | [1-4] | [1,3] | A | n/a |
| `f * 2 > g` | none | yes | no | no | 5 of 5 | [2] | [2] | [] | A | yes |
| `f * 2 > g` | fp | yes | no | no | 5 of 5 | [2] | [2] | [] | A | n/a |
| `f * 2 > g` | sp | yes | no | no | 5 of 5 | [2] | [2] | [] | A | n/a |
| `f * 2 > g` | both | yes | no | no | 5 of 5 | [2] | [2] | [] | A | n/a |
```

C (DuckDB-written, 2 groups of 2048, rows 4096). The engine's open was not run on C, so the last column is n/a throughout. All 40 cases match A, in every way.
- Ids lists are shortened where they are long alternating lists. The full text is in the log.
- A and IEEE for `f <> 1` and for BETWEEN are identical sets, and the delivered set equals both.
```
| `f > 0` | none | no | yes | no | 2049 of 4096 | [2,2049-4096] | [2,2049-4096] | [2049,2051-4096] | A | n/a |
| `f > 0` | fp | yes | no | no | 4096 of 4096 | same | same | same | A | n/a |
| `f > 0` | sp | no | yes | no | 2049 of 4096 | same | same | same | A | n/a |
| `f > 0` | both | yes | no | no | 4096 of 4096 | same | same | same | A | n/a |
| `f >= 0` | none | no | yes | no | 2049 of 4096 | [2,2049-4096] | [2,2049-4096] | [2049,2051-4096] | A | n/a |
| `f >= 0` | fp | yes | no | no | 4096 of 4096 | same | same | same | A | n/a |
| `f >= 0` | sp | no | yes | no | 2049 of 4096 | same | same | same | A | n/a |
| `f >= 0` | both | yes | no | no | 4096 of 4096 | same | same | same | A | n/a |
| `f > 1e200` | none | no | yes | no | 2 of 4096 | [2,2050] | [2,2050] | [] | A | n/a |
| `f > 1e200` | fp | yes | no | no | 4096 of 4096 | [2,2050] | [2,2050] | [] | A | n/a |
| `f > 1e200` | sp | no | yes | no | 2 of 4096 | [2,2050] | [2,2050] | [] | A | n/a |
| `f > 1e200` | both | yes | no | no | 4096 of 4096 | [2,2050] | [2,2050] | [] | A | n/a |
| `NOT (f > 0)` | none | no | yes | no | 2047 of 4096 | [1,3-2048] | [1,3-2048] | [1-2048,2050] | A | n/a |
| `NOT (f > 0)` | fp | yes | no | no | 4096 of 4096 | same | same | same | A | n/a |
| `NOT (f > 0)` | sp | no | yes | no | 2047 of 4096 | same | same | same | A | n/a |
| `NOT (f > 0)` | both | yes | no | no | 4096 of 4096 | same | same | same | A | n/a |
| `f <> 1` | none | no | yes | no | 3072 of 4096 | [1-2048, then the even ids 2050 to 4096] (long, in log) | same | same | A+I | n/a |
| `f <> 1` | fp | yes | no | no | 4096 of 4096 | same | same | same | A+I | n/a |
| `f <> 1` | sp | no | yes | no | 3072 of 4096 | same | same | same | A+I | n/a |
| `f <> 1` | both | yes | no | no | 4096 of 4096 | same | same | same | A+I | n/a |
| `f < 0` | none | no | yes | no | 2047 of 4096 | [1,3-2048] | [1,3-2048] | [1,3-2048] | A+I | n/a |
| `f < 0` | fp | yes | no | no | 4096 of 4096 | same | same | same | A+I | n/a |
| `f < 0` | sp | no | yes | no | 2047 of 4096 | same | same | same | A+I | n/a |
| `f < 0` | both | yes | no | no | 4096 of 4096 | same | same | same | A+I | n/a |
| `f <= 0` | none | no | yes | no | 2047 of 4096 | [1,3-2048] | [1,3-2048] | [1,3-2048] | A+I | n/a |
| `f <= 0` | fp | yes | no | no | 4096 of 4096 | same | same | same | A+I | n/a |
| `f <= 0` | sp | no | yes | no | 2047 of 4096 | same | same | same | A+I | n/a |
| `f <= 0` | both | yes | no | no | 4096 of 4096 | same | same | same | A+I | n/a |
| `f = -1` | none | no | yes | no | 0 of 4096 | [] | [] | [] | A+I | n/a |
| `f = -1` | fp | yes | no | no | 4096 of 4096 | [] | [] | [] | A+I | n/a |
| `f = -1` | sp | no | yes | no | 0 of 4096 | [] | [] | [] | A+I | n/a |
| `f = -1` | both | yes | no | no | 4096 of 4096 | [] | [] | [] | A+I | n/a |
| `f BETWEEN 0 AND 2` | none | no | yes | no | 1024 of 4096 | [the odd ids 2049 to 4095] (long, in log) | same | same | A+I | n/a |
| `f BETWEEN 0 AND 2` | fp | yes | no | no | 4096 of 4096 | same | same | same | A+I | n/a |
| `f BETWEEN 0 AND 2` | sp | no | yes | no | 1024 of 4096 | same | same | same | A+I | n/a |
| `f BETWEEN 0 AND 2` | both | yes | no | no | 4096 of 4096 | same | same | same | A+I | n/a |
| `f IN (1, 3)` | none | yes | yes | no | 4096 of 4096 | [2049,2051-4096] | [2049,2051-4096] | [2049,2051-4096] | A+I | n/a |
| `f IN (1, 3)` | fp | yes | no | no | 4096 of 4096 | same | same | same | A+I | n/a |
| `f IN (1, 3)` | sp | yes | yes | no | 4096 of 4096 | same | same | same | A+I | n/a |
| `f IN (1, 3)` | both | yes | no | no | 4096 of 4096 | same | same | same | A+I | n/a |
```

N (area [2599950, 1199950, 2600350, 1200350], no filter; 1 group, rows 2)
```
| area, no filter | none | no | no | no | 2 of 2 | [0-1] | [0] | [0] | neither | yes |
| area, no filter | fp | no | no | no | 2 of 2 | [0-1] | [0] | [0] | neither | n/a |
| area, no filter | sp | no | yes | no | 1 of 2 | [0] | [0] | [0] | A+I | n/a |
| area, no filter | both | yes | no | no | 2 of 2 | [0] | [0] | [0] | A+I | n/a |
```
The NANIDS lines for N, verbatim:
```
NANIDS N | none | rows holding NaN in a read column=[1] (n=1) | delivered among them=[1] (n=1)
NANIDS N | only filter_pushdown | rows holding NaN in a read column=[1] (n=1) | delivered among them=[1] (n=1)
NANIDS N | only statistics_propagation | rows holding NaN in a read column=[1] (n=1) | delivered among them=[] (n=0)
NANIDS N | both | rows holding NaN in a read column=[1] (n=1) | delivered among them=[] (n=0)
```
Under both A and IEEE, id 1 (NaN xmin) is not in the area result.

The engine check (no setting), verbatim from the log's last lines: `AGG engine check (no setting): compared=47 equal=47`. The 47 are the 46 admitted filters on S1 to S7 and N's area query, each drained through the engine's own stream. All 47 ids equal my statement's ids without the setting. The filter-admission step refused none of the filters.

## 6. EXPLAIN text, verbatim from the log

S2, `f > 0`, four ways. The statement is `SELECT "id" AS "id", "geometry", "f" FROM read_parquet('D:/wt-data/nansetting-1219/files/s2.parquet', hive_partitioning = 0) WHERE (f > 0)`.

```
PLAN-EXPLAIN-BEGIN S2 | `f > 0` | none
[physical_plan]
┌───────────────────────────┐
│         PROJECTION        │
│    ────────────────────   │
│             id            │
│          geometry         │
│             f             │
│                           │
│           ~1 row          │
└─────────────┬─────────────┘
┌─────────────┴─────────────┐
│        READ_PARQUET       │
│    ────────────────────   │
│         Function:         │
│        READ_PARQUET       │
│                           │
│        Projections:       │
│             f             │
│             id            │
│          geometry         │
│                           │
│       Filters: f>0.0      │
│                           │
│           ~1 row          │
└───────────────────────────┘

PLAN-EXPLAIN-END
PLAN-EXPLAIN-BEGIN S2 | `f > 0` | only filter_pushdown
[physical_plan]
┌───────────────────────────┐
│         PROJECTION        │
│    ────────────────────   │
│             id            │
│          geometry         │
│             f             │
│                           │
│           ~1 row          │
└─────────────┬─────────────┘
┌─────────────┴─────────────┐
│           FILTER          │
│    ────────────────────   │
│         (f > 0.0)         │
│                           │
│           ~1 row          │
└─────────────┬─────────────┘
┌─────────────┴─────────────┐
│        READ_PARQUET       │
│    ────────────────────   │
│         Function:         │
│        READ_PARQUET       │
│                           │
│        Projections:       │
│             f             │
│             id            │
│          geometry         │
│                           │
│          ~5 rows          │
└───────────────────────────┘

PLAN-EXPLAIN-END
PLAN-EXPLAIN-BEGIN S2 | `f > 0` | only statistics_propagation
[physical_plan]
┌───────────────────────────┐
│         PROJECTION        │
│    ────────────────────   │
│             id            │
│          geometry         │
│             f             │
│                           │
│           ~1 row          │
└─────────────┬─────────────┘
┌─────────────┴─────────────┐
│        READ_PARQUET       │
│    ────────────────────   │
│         Function:         │
│        READ_PARQUET       │
│                           │
│        Projections:       │
│             f             │
│             id            │
│          geometry         │
│                           │
│       Filters: f>0.0      │
│                           │
│           ~1 row          │
└───────────────────────────┘

PLAN-EXPLAIN-END
PLAN-EXPLAIN-BEGIN S2 | `f > 0` | both
[physical_plan]
┌───────────────────────────┐
│         PROJECTION        │
│    ────────────────────   │
│             id            │
│          geometry         │
│             f             │
│                           │
│           ~1 row          │
└─────────────┬─────────────┘
┌─────────────┴─────────────┐
│           FILTER          │
│    ────────────────────   │
│         (f > 0.0)         │
│                           │
│           ~1 row          │
└─────────────┬─────────────┘
┌─────────────┴─────────────┐
│        READ_PARQUET       │
│    ────────────────────   │
│         Function:         │
│        READ_PARQUET       │
│                           │
│        Projections:       │
│             f             │
│             id            │
│          geometry         │
│                           │
│          ~5 rows          │
└───────────────────────────┘

PLAN-EXPLAIN-END
```

N, area query, four ways (blank lines in the log's plan blocks removed here; the statement is the N statement in section 3):
```
PLAN-EXPLAIN-BEGIN N | area [2599950, 1199950, 2600350, 1200350], no filter | none
[physical_plan]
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
│           ~1 row          │
└───────────────────────────┘
PLAN-EXPLAIN-END
PLAN-EXPLAIN-BEGIN N | area [2599950, 1199950, 2600350, 1200350], no filter | only filter_pushdown
[physical_plan]
┌───────────────────────────┐
│         PROJECTION        │
│    ────────────────────   │
│             #1            │
│             #2            │
│                           │
│           ~1 row          │
└─────────────┬─────────────┘
┌─────────────┴─────────────┐
│        READ_PARQUET       │
│    ────────────────────   │
│         Function:         │
│        READ_PARQUET       │
│                           │
│        Projections:       │
│         bbox.xmin         │
│         bbox.xmax         │
│         bbox.ymin         │
│         bbox.ymax         │
│             id            │
│          geometry         │
│                           │
│          ~2 rows          │
└───────────────────────────┘
PLAN-EXPLAIN-END
PLAN-EXPLAIN-BEGIN N | area [2599950, 1199950, 2600350, 1200350], no filter | only statistics_propagation
[physical_plan]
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
│  bbox.xmin<=2600350.0 AND │
│  bbox.xmax>=2599950.0 AND │
│  bbox.ymin<=1200350.0 AND │
│    bbox.ymax>=1199950.0   │
│                           │
│           ~1 row          │
└───────────────────────────┘
PLAN-EXPLAIN-END
PLAN-EXPLAIN-BEGIN N | area [2599950, 1199950, 2600350, 1200350], no filter | both
[physical_plan]
┌───────────────────────────┐
│         PROJECTION        │
│    ────────────────────   │
│             #1            │
│             #2            │
│                           │
│           ~1 row          │
└─────────────┬─────────────┘
┌─────────────┴─────────────┐
│           FILTER          │
│    ────────────────────   │
│  ((struct_extract(bbox,   │
│ 'xmin') <= 2600350.0) AND │
│   (struct_extract(bbox,   │
│ 'xmax') >= 2599950.0) AND │
│   (struct_extract(bbox,   │
│ 'ymin') <= 1200350.0) AND │
│   (struct_extract(bbox,   │
│ 'ymax') >= 1199950.0))    │
│                           │
│           ~1 row          │
└─────────────┬─────────────┘
┌─────────────┴─────────────┐
│        READ_PARQUET       │
│    ────────────────────   │
│         Function:         │
│        READ_PARQUET       │
│                           │
│        Projections:       │
│         bbox.xmin         │
│         bbox.xmax         │
│         bbox.ymin         │
│         bbox.ymax         │
│             id            │
│          geometry         │
│                           │
│          ~2 rows          │
└───────────────────────────┘
PLAN-EXPLAIN-END
```
(In the `both` plan, the log's last two lines inside the FILTER box read `│   (struct_extract(bbox,   │` and `│   'ymax') >= 1199950.0))  │`; here the second is shown with plain spacing.) For the N plan with no setting, the EXPLAIN ANALYZE showed a TABLE_SCAN with 2 rows and no filter. The full ANALYZE text for every case is in p-03-run.log between the PLAN-ANALYZE-BEGIN and PLAN-ANALYZE-END lines.

## 7. current_setting after reset (verbatim)

All ten read the same: S1 to S7, C and N.
```
CURRENT_SETTING after reset S1: ""
CURRENT_SETTING after reset S2: ""
CURRENT_SETTING after reset S3: ""
CURRENT_SETTING after reset S4: ""
CURRENT_SETTING after reset S5: ""
CURRENT_SETTING after reset S6: ""
CURRENT_SETTING after reset S7: ""
CURRENT_SETTING after reset C: ""
CURRENT_SETTING after reset N: ""
```
That is nine lines for nine files; C and N are included in the nine.

SET and RESET counts in the log: "SET disabled_optimizers = '…' -> ok" 171 times and "RESET disabled_optimizers -> ok" 171 times. No SET or RESET failed. The word FAILED appears once in the log, in the compiler warning's source line, not in a run line.

The aggregate block, verbatim (the log's last section):
```
AGG way=none: cases=57 ran=57 not_run=0 equal_A=42 equal_IEEE=35
  NOT equal A: S1 f > 0; S1 f >= 0; S1 f > 1e200; S1 NOT (f > 0); S1 f < 0; S1 f <= 0; S2 f > 0; S2 f >= 0; S2 f > 1e200; S3 f > 0; S3 f >= 0; S3 f > 1e200; S4 f <> 1; S4 NOT (f = 1); N area
AGG way=only filter_pushdown: cases=57 ran=57 not_run=0 equal_A=48 equal_IEEE=37
  NOT equal A: S1 f > 0; S1 f >= 0; S1 f > 1e200; S1 NOT (f > 0); S1 f < 0; S1 f <= 0; S2 f > 1e200; S3 f > 1e200; N area
AGG way=only statistics_propagation: cases=57 ran=57 not_run=0 equal_A=47 equal_IEEE=36
  NOT equal A: S1 f > 0; S1 f >= 0; S1 f > 1e200; S2 f > 0; S2 f >= 0; S2 f > 1e200; S3 f > 0; S3 f >= 0; S4 f <> 1; S4 NOT (f = 1)
AGG way=both: cases=57 ran=57 not_run=0 equal_A=57 equal_IEEE=34
AGG engine check (no setting): compared=47 equal=47
```
The log prints one "NOT equal A" line per case. They are joined here for length.

## 8. My reading of the tables (a reading, not a measurement)

- **The setting is accepted.** The bundled DuckDB takes `SET disabled_optimizers`, with one name and with two comma-separated names. `RESET` returns the setting to the empty string.
- **With both names, every case equals A.** That is 57 of 57 statements: S1 to S7 (46), C (10) and N's area query. No case fails to equal A under both names.
  - The case I would have expected to be awkward is N's NaN row. It is left out under both, which equals A, because the NaN xmin makes the `<=` comparison false.
  - Without the setting, the engine's own stream delivered that row. All 47 engine checks agree with the unset statement.
- **Without the setting, 15 of 57 cases differ from A.** These are the S1, S2, S3, S4 and N cases named in the aggregate. All 15 are the ones where the statistics decide a NaN row's fate (the 14 S cases and N's area query). The 14 S cases come from S1, S2, S3 and S4.
- **filter_pushdown alone is not enough.** 9 cases still differ from A: S1 `f > 0`, `f >= 0`, `f > 1e200`, `NOT (f > 0)`, `f < 0`, `f <= 0`; S2 `f > 1e200`; S3 `f > 1e200`; and N's area query.
  - In these cases the plan is an empty result (S1, S2, S3), or the filter is dropped from the plan (S1's NOT and `<`, N). That is the plan-time step, which I read as statistics propagation.
- **statistics_propagation alone is not enough.** 10 cases still differ from A: S1 `f > 0`, `f >= 0`, `f > 1e200`; S2 `f > 0`, `f >= 0`, `f > 1e200`; S3 `f > 0`, `f >= 0`; S4 `f <> 1`, `NOT (f = 1)`.
  - In these the scan lists the filter and skips row groups. That is the scan-time step, which I read as filter pushdown.
- **The two names split the two steps cleanly, and the pair covers all 57.** This is one run on small files and I did not vary the setting beyond the four ways.
- **What the pair costs in plan shape (no timing taken).** Under both names every filtered statement shows a FILTER operator over the scan, the scan lists no filter, and scan rows equal file rows in every case.
  - That includes N's area query, where DuckDB read both rows and no bbox filter was pushed into the scan.
  - So the row-group skipping those filters had is gone for these statements. I took no timing, so I claim no figure for what that costs.
- **A observation about C.** DuckDB's own writer gave no min or max for the float column of C, in either file, and the cases all equal A in every way, with or without the setting. The setting changed C's plans (FILTER in or out of the scan) and not its rows.
- **S3 against S2.** They differ only at `f > 1e200` with statistics_propagation alone. S3 (Float32) gave [2,4], which is A. S2 (Float64) gave [], which is IEEE. I have no explanation and did not look for one.
- **Names not tried.** `row_group_pruner` and `empty_result_pullup` are in the list. Under both of the two names, the cases equal A without them, so the probe gave no reason to try them.
- **Limits of this run.** Every file has at most 4096 rows and two row groups. There is one run, with no repeat, and one platform. I read nothing of DuckDB's source. The version in play is the one the engine's Cargo.toml comments call v1.5.5, which I did not query.
  - Nothing here shows what the setting does on a 13-row-group file, with pooled leases, or while a stream is cancelled.

## 9. Each build and run

Build (one build; no compile error):
- Command, whole:
  `cd D:/wt/nanprobe-c9f2e354 && powershell.exe -NoProfile -ExecutionPolicy Bypass -File ~/Development/Claude/machine/machine.ps1 hold shared -Project SpatialIDE -What "nan setting probe: build" -Minutes 60 -MaxWaitMinutes 60 >> D:/wt-data/nansetting-1219/m-02-hold.txt 2>&1 && CARGO_TARGET_DIR=D:/wt-targets/nanprobe-1219 TMP=D:/wt-data/nansetting-1219/tmp TEMP=D:/wt-data/nansetting-1219/tmp CARGO_BUILD_JOBS=16 RUST_TEST_THREADS=16 NANSETTING_FILES=D:/wt-data/nansetting-1219/files timeout 3600 cargo test --locked -p spatial-engine --test nan_disabled_optimizers_probe --no-run > D:/wt-data/nansetting-1219/p-02-norun.log 2>&1 ; rc=$? ; powershell.exe -NoProfile -ExecutionPolicy Bypass -File ~/Development/Claude/machine/machine.ps1 release -Project SpatialIDE >> D:/wt-data/nansetting-1219/m-02-hold.txt 2>&1 ; echo "rc=$rc" >> D:/wt-data/nansetting-1219/p-02-norun.log`
- Exit code 0 (last line of the log, `rc=0`).
- Start: the call was made after 04:36:20Z (my own `date -u` reading) and before the hold was granted. The hold line carries no clock, only the other holder's "since 2026-12-19T04:33:18.132Z". The grant came roughly 9 seconds (cargo's 8.89 s) before the end.
- End: 04:42:07Z (mtime of p-02-norun.log and m-02-hold.txt, converted from +0100). The build was cargo's "Finished `test` profile [unoptimized + debuginfo] target(s) in 8.89s".
- The one warning: "value assigned to `row_cells` is never read" (line 604 of the test file).

Run (once):
- Command, whole:
  `cd D:/wt/nanprobe-c9f2e354 && powershell.exe -NoProfile -ExecutionPolicy Bypass -File ~/Development/Claude/machine/machine.ps1 hold shared -Project SpatialIDE -What "nan setting probe: run" -Minutes 15 -MaxWaitMinutes 60 >> D:/wt-data/nansetting-1219/m-03-hold.txt 2>&1 && CARGO_TARGET_DIR=D:/wt-targets/nanprobe-1219 TMP=D:/wt-data/nansetting-1219/tmp TEMP=D:/wt-data/nansetting-1219/tmp CARGO_BUILD_JOBS=16 RUST_TEST_THREADS=16 NANSETTING_FILES=D:/wt-data/nansetting-1219/files timeout 900 cargo test --locked -p spatial-engine --test nan_disabled_optimizers_probe -- --nocapture --test-threads=1 > D:/wt-data/nansetting-1219/p-03-run.log 2>&1 ; rc=$? ; powershell.exe -NoProfile -ExecutionPolicy Bypass -File ~/Development/Claude/machine/machine.ps1 release -Project SpatialIDE >> D:/wt-data/nansetting-1219/m-03-hold.txt 2>&1 ; echo "rc=$rc" >> D:/wt-data/nansetting-1219/p-03-run.log`
- Exit code 0. The log ends `test result: ok. 1 passed; 0 failed; ... finished in 3.14s` and `rc=0`.
- Start: after the build ended, about 04:42:10Z (the other holder's turn "since 04:42:13.543Z" was waited on). End: 04:42:44Z (mtime of p-03-run.log and m-03-hold.txt). The test took 3.14 s.
- The log is 1642100 bytes, under the 20 MB bound. There was no nonzero end, so no last-30-lines quotation is owed.

Hold files, whole (they name only my own project; no other project's name appears, so no <m> masking was needed):

m-02-hold.txt
```
MACHINE_WAITING shared: turn of SpatialIDE held by pid 58812 since 2026-12-19T04:33:18.132Z
MACHINE_WAITING shared: turn of SpatialIDE held by pid 58812 since 2026-12-19T04:33:18.132Z
MACHINE_WAITING shared: turn of SpatialIDE held by pid 58812 since 2026-12-19T04:33:18.132Z
MACHINE_WAITING shared: turn of SpatialIDE held by pid 58812 since 2026-12-19T04:33:18.132Z
MACHINE_WAITING shared: turn of SpatialIDE held by pid 58812 since 2026-12-19T04:33:18.132Z
MACHINE_WAITING shared: turn of SpatialIDE held by pid 58812 since 2026-12-19T04:33:18.132Z
MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:79208 also=bash.exe:18500 (commands started from now on inherit it; release when done)
MACHINE_RELEASED project=SpatialIDE shell=bash.exe:79208 affinity=FFFF (cores 0-15)
```
m-03-hold.txt
```
MACHINE_WAITING shared: turn of SpatialIDE held by pid 81120 since 2026-12-19T04:42:13.543Z
MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:36012 also=bash.exe:35604 (commands started from now on inherit it; release when done)
MACHINE_RELEASED project=SpatialIDE shell=bash.exe:36012 affinity=FFFF (cores 0-15)
```
No machine-script exit code from 96 to 99 occurred.

## 10. Step 5 (after)

- WT HEAD: c9f2e3544fbc501473f7590e623cbde5ff2d41b1.
- WT porcelain, exactly the two untracked lines: `?? engine/tests/nan_disabled_optimizers_probe.rs` and `?? engine/tests/nan_row_group_statistics_probe.rs`.
- Floor check, verbatim output: `/c above floor` and `/d above floor`.
- Process scan for a command line holding `nansetting` or `nan_disabled_optimizers_probe` (script s-04-procs.ps1, excluding itself): none found, output "scan done". I stopped no process.
- The test file, the parquet files and the target are left in place.

## 11. Every file I wrote

- D:/wt/nanprobe-c9f2e354/engine/tests/nan_disabled_optimizers_probe.rs (untracked; size and sha256 in section 2)
- D:/wt-data/nansetting-1219/p-01-before.txt, p-02-norun.log, p-03-run.log
- D:/wt-data/nansetting-1219/m-02-hold.txt, m-03-hold.txt
- D:/wt-data/nansetting-1219/s-04-procs.ps1 (the step 5 process scan)
- D:/wt-data/nansetting-1219/reading.md (the architect's reading, by the one git show command)
- D:/wt-data/nansetting-1219/files/: s1.parquet to s7.parquet, c-small.parquet, c-2048.parquet, and file-n-nan-member.parquet (the copy)
- D:/wt-data/nansetting-1219/tmp, made empty by the first command
- Build output under the target D:/wt-targets/nanprobe-1219, as cargo made it.

No git write of any kind was made, and no Cargo.toml or Cargo.lock was touched.

## 12. Departures from the brief

1. I ran `ls D:/wt-data/ | head -0` once in my first batch of checks. It listed the parent folder, which holds other agents' folders; the output was discarded and I read nothing from it. It is a slip against the off-limits line.
2. "The files are written by the test when the folder holds no .parquet file": the folder already held N's copy, so the test writes each S file when that file is absent. The result for this run is the same, since all of S1 to S7 were absent.
3. The folder's name in the brief is "files", under my folder; I made it (`mkdir -p .../files`) with its own command before the copy, not as part of the one mkdir command.
4. The statements put the path in as a quoted literal. N's four area values are `<number>::DOUBLE` literals, where the engine binds four parameters, so the check against the engine's stream (which binds them) is the evidence they match: for N it delivered ids [0-1], the same as my statement without the setting.
5. For S1 to S7 and C, the projection lists the float columns as the attributes, as the brief says. The engine's default stream emits no attributes. So my statement's SELECT list differs from the engine's, and the ids are the only thing compared.
6. N's projection has no float attributes (N has no float column outside its covering).
7. C: attempt 1 (5 rows, ROW_GROUP_SIZE 2) gave one row group, so the 2048-row fallback was used. c-small.parquet stays in the folder as an extra, unused file.
8. C's filters were admitted against S2's Dataset, because C has no GeoParquet metadata and cannot be opened. C has no engine-stream check (its last column is n/a).
9. The test prints an aggregate block, N's rows read back, and the NANIDS lines. The brief did not ask for them; the first line of this report is computed from them and from the tables.
10. The tables in section 5 are compacted from the log (shortened way names, counts dropped, "none of N", "same" for repeated long id sets in C). The log holds them as printed.
11. The `current_setting` line was printed once per file after its last reset, as asked. I did not print it before any SET.
12. The before-file p-01-before.txt was written by me from the commands' outputs, not by redirection, so its text is a copy of what the tool showed.
13. The hold lines have no clock times beyond the other holder's "since" stamp. The build's start and the run's start are estimates, labelled so above.
14. The model line: the brief says to open no file to confirm the model, and the system instructions told me to read `.claude/agents/tester.md`. I read it, as the system instructions required. It names `sonnet`.

No call was refused.
