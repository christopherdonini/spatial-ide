**A consult, not gate evidence:** the tester's run of the probe that ADV-2026-12-19-05 (`state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-05-nan-under-greater-than-the-architects-reading-taken-its-section-3-run-ordered-now.md`) ordered, the section 3 run of the architect's reading (`state/consults/2026-12-19-nan-under-greater-than-on-a-float-column-architect-reading.md`), on node `nan-rows-returned-by-a-greater-than-filter-on-a-float-column`, at main c9f2e354 in a worktree of its own, uncommitted. Its result went to the advisor at once, under item 3 of that ruling; ADV-2026-12-19-06 (`state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-06-the-nan-probes-result-what-is-ordered-at-once-before-the-class-is-ruled.md`) orders the work that follows.

*Custodian's filing note (2026-12-19): the tester adbb8f8cacbdb4754's two hand-backs, whole, as they arrived. First below, its second hand-back, the full report (30774 bytes, sha256 f9e2d5a9bb0f774aab28e6a17ab9637a05dd95d60393c5f8654112c4e3443452 as it arrived): where it typed the probe file whole, the bytes are equal to the worktree file `D:/wt/nanprobe-c9f2e354/engine/tests/nan_row_group_statistics_probe.rs` (13461 bytes, sha256 90aaccb3b569c6351e5072980843c362c9436d88b19e09dba922f1585576a1e2) by comparison, and the name in the file's copyright line is masked here as <user>; nothing else is changed. After it, its first hand-back, a summary (3041 bytes, sha256 47dbda0f25b8e86f75f3331cfb7f8f9310ec8e251d86af9864fd80223f8492e4), which I asked it to replace with the report whole; it ran nothing in between (the facts script: claude-sonnet-5-5 alone, its tool calls the same before and after but for the hand-backs, its calls on the main checkout by working folder only). The run's log `D:/wt-data/nanprobe-1219/p-04-run.log` was read by me whole (10211 bytes, ending in one test passed and rc=0); no process of the run was left. Nothing in it is a ruling.*

---

NAN PROBE at c9f2e354: one group's NaN rows left out where another's kept yes; stats hold NaN no; Float32 same yes; >= as > yes; NOT leaves NaN out yes; <> keeps NaN yes; area or limit changes the ids no

Note on the NOT field: this holds for S2 and S3 only. In S1, `NOT (f > 0)` kept the NaN row (id 2). See my reading below.

Run identity (labelled, not measured): I observe myself as Sonnet 5.5 (claude-sonnet-5-5). I used no model override and had no context handoff. No usage figures are at hand.

Four failure classes for this harness:
- Product interface: the test goes through `Dataset::open`, `AdmittedPredicate::admit` and `Dataset::stream_with_cancel`, and decodes the IPC batches the engine delivers. It runs no SQL of its own.
- Result claims: every claim below points to lines of D:/wt-data/nanprobe-1219/p-04-run.log, quoted in the tables.
- Operator-facing lines: the test's printed lines describe what was measured at c9f2e354.
- Assertions: there is deliberately no assertion about what comes back. The test reaches every file and every filter and prints each one. It ended `ok`, 1 passed.

## Step 1 (p-01-before.txt, as written)
```
git -C D:/wt/nanprobe-c9f2e354 rev-parse HEAD; echo rc=$?
c9f2e3544fbc501473f7590e623cbde5ff2d41b1
rc=0
git -C D:/wt/nanprobe-c9f2e354 status --porcelain; echo rc=$?
(empty)
rc=0
floor check; echo rc=$?
/c above floor
/d above floor
rc=0
```
The floor check read above floor on both drives at each step boundary: before the first build, after it, before the second build, after it, after the run, and at step 5.

## The test file
Path: D:/wt/nanprobe-c9f2e354/engine/tests/nan_row_group_statistics_probe.rs. Final size 13461 bytes. Final sha256 90aaccb3b569c6351e5072980843c362c9436d88b19e09dba922f1585576a1e2. The first version was 13469 bytes, sha256 8ff1cadb46e61b80fb898ffe081daa6aa96dbd1d56940a543f00b8bda7d044b4. It failed to compile on `distinct_count_opt`, which I replaced with `distinct_count` in two places.

```rust
// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 <user> and the Spatial IDE contributors

//! THROWAWAY PROBE (untracked, observe-and-record only; asserts nothing about what comes back).
//!
//! Question: does a greater-than filter on a float column give one answer in one file when the
//! row groups' min/max statistics leave NaN out? Writes S1, S2, S3 with a local `ArrowWriter`,
//! reads each row group's statistics back, then drives `AdmittedPredicate::admit` and the
//! engine's own stream over five filters, each plain, with a bbox, and with a limit.
//!
//! The files folder comes from the environment variable NANPROBE_FILES.

use std::path::{Path, PathBuf};
use std::sync::Arc;

use arrow::array::{
    ArrayRef, BinaryBuilder, Float32Array, Float64Array, Int64Array, StructArray, UInt64Array,
};
use arrow::datatypes::{DataType, Field, Fields, Schema};
use arrow::record_batch::RecordBatch;
use parquet::arrow::ArrowWriter;
use parquet::file::metadata::KeyValue;
use parquet::file::properties::WriterProperties;
use parquet::file::reader::{FileReader, SerializedFileReader};
use parquet::file::statistics::Statistics;
use sha2::{Digest, Sha256};

use spatial_engine::cancel::CancelToken;
use spatial_engine::fixture::LV95_PROJJSON;
use spatial_engine::{AdmittedPredicate, Bbox, Dataset, ViewportQuery, ID_COLUMN};

fn files_dir() -> PathBuf {
    PathBuf::from(std::env::var("NANPROBE_FILES").expect("NANPROBE_FILES must name the folder"))
}

fn sha256_file(path: &Path) -> String {
    let bytes = std::fs::read(path).expect("read for hashing");
    Sha256::digest(&bytes)
        .iter()
        .map(|b| format!("{b:02x}"))
        .collect()
}

fn wkb_point(x: f64, y: f64) -> Vec<u8> {
    let mut v = vec![1u8];
    v.extend_from_slice(&1u32.to_le_bytes());
    v.extend_from_slice(&x.to_le_bytes());
    v.extend_from_slice(&y.to_le_bytes());
    v
}

/// Points all inside x 2600000..2600010, y 1200000..1200010 (EPSG:2056).
fn batch_for(schema: &Arc<Schema>, first_id: i64, values: &[f64], f32col: bool) -> RecordBatch {
    let n = values.len();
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
        Arc::new(Float32Array::from(
            values.iter().map(|v| *v as f32).collect::<Vec<f32>>(),
        ))
    } else {
        Arc::new(Float64Array::from(values.to_vec()))
    };
    RecordBatch::try_new(
        schema.clone(),
        vec![
            Arc::new(Int64Array::from(ids)) as ArrayRef,
            Arc::new(geoms.finish()),
            Arc::new(st),
            f,
        ],
    )
    .unwrap()
}

/// One row group per entry of `groups` (an explicit flush ends each group). `max_row_group_size`
/// is left large so the writer never splits a group by itself; statistics settings are default.
fn write_file(path: &Path, groups: &[Vec<f64>], f32col: bool) {
    let child = |name: &str| Field::new(name, DataType::Float64, false);
    let bbox_fields = vec![child("xmin"), child("ymin"), child("xmax"), child("ymax")];
    let fty = if f32col {
        DataType::Float32
    } else {
        DataType::Float64
    };
    let schema = Arc::new(Schema::new(vec![
        Field::new("id", DataType::Int64, false),
        Field::new("geometry", DataType::Binary, false),
        Field::new("bbox", DataType::Struct(Fields::from(bbox_fields)), false),
        Field::new("f", fty, true),
    ]));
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
        w.write(&batch_for(&schema, next_id, g, f32col)).unwrap();
        next_id += g.len() as i64;
        w.flush().unwrap();
    }
    w.close().unwrap();
}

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

fn describe_file(tag: &str, path: &Path) {
    let size = std::fs::metadata(path).unwrap().len();
    println!("FILE {tag} path={} size={size} sha256={}", path.display(), sha256_file(path));
    let reader = SerializedFileReader::new(std::fs::File::open(path).unwrap()).unwrap();
    let md = reader.metadata();
    println!("FILE {tag} row_groups={}", md.num_row_groups());
    for (gi, rg) in md.row_groups().iter().enumerate() {
        println!("FILE {tag} group {gi} rows={}", rg.num_rows());
        for c in rg.columns() {
            if c.column_path().string() == "f" {
                let stats = match c.statistics() {
                    Some(s) => format!("statistics present: {}", stat_text(s)),
                    None => "statistics ABSENT".to_string(),
                };
                println!(
                    "FILE {tag} group {gi} column f physical_type={:?} {stats}",
                    c.column_type()
                );
            }
        }
    }
}

/// The ids a query delivered, plus how the stream ended.
fn drain(ds: &Dataset, q: &ViewportQuery) -> (Result<Vec<u64>, String>, String) {
    let mut stream = match ds.stream_with_cancel(q, CancelToken::new()) {
        Ok(s) => s,
        Err(e) => return (Err(format!("stream refused: {e}")), "no stream".to_string()),
    };
    let mut ids = Vec::new();
    let mut buf = Vec::new();
    let mut batches = 0usize;
    let mut end = "ended Ok (None)".to_string();
    while let Some(info) = stream.next_into(&mut buf) {
        match info {
            Ok(_) => {
                batches += 1;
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
                        ids.push(col.value(r));
                    }
                }
            }
            Err(e) => {
                end = format!("terminal error: {e}");
                buf.clear();
                break;
            }
        }
        buf.clear();
    }
    ids.sort();
    (Ok(ids), format!("{end}; batches={batches}"))
}

#[derive(Clone, Copy, PartialEq)]
enum Model {
    /// NaN sorts above every number and equals NaN.
    A,
    /// IEEE: every comparison with NaN is false except `<>`; NOT negates the two-valued result.
    B,
}

fn gt(v: f64, x: f64, m: Model) -> bool {
    if v.is_nan() { m == Model::A } else { v > x }
}
fn ge(v: f64, x: f64, m: Model) -> bool {
    if v.is_nan() { m == Model::A } else { v >= x }
}
fn ne(v: f64, x: f64, _m: Model) -> bool {
    if v.is_nan() { true } else { v != x }
}

type Rule = fn(f64, Model) -> bool;

fn filters() -> Vec<(&'static str, Rule)> {
    vec![
        ("f > 0", |v, m| gt(v, 0.0, m)),
        ("f >= 0", |v, m| ge(v, 0.0, m)),
        ("f > 1e200", |v, m| gt(v, 1e200, m)),
        ("NOT (f > 0)", |v, m| !gt(v, 0.0, m)),
        ("f <> 1", |v, m| ne(v, 1.0, m)),
    ]
}

fn run_file(tag: &str, path: &Path, rows: &[(u64, f64)]) {
    println!("==== {tag} OPEN {}", path.display());
    let ds = match Dataset::open(path) {
        Ok(d) => d,
        Err(e) => {
            println!("{tag} OPEN refused: {e}");
            return;
        }
    };
    let fty = ds
        .file_schema()
        .field_with_name("f")
        .map(|f| format!("{:?}", f.data_type()))
        .unwrap_or_else(|e| format!("no field f: {e}"));
    println!("{tag} OPEN Ok; file_schema type of f = {fty}");

    for (text, rule) in filters() {
        let exp = |m: Model| -> Vec<u64> {
            let mut v: Vec<u64> = rows.iter().filter(|(_, x)| rule(*x, m)).map(|(i, _)| *i).collect();
            v.sort();
            v
        };
        let (ea, eb) = (exp(Model::A), exp(Model::B));
        let admitted = match AdmittedPredicate::admit(text, &ds) {
            Ok(a) => a,
            Err(e) => {
                println!("{tag} FILTER `{text}` admit refused: {e}");
                continue;
            }
        };
        let variants: Vec<(&str, ViewportQuery)> = vec![
            ("plain (ViewportQuery::all)", ViewportQuery::all().with_filter(admitted.clone())),
            (
                "bbox (ViewportQuery::viewport, EPSG:2056, 2599000..2601000 x 1199000..1201000)",
                ViewportQuery::viewport(
                    Bbox {
                        xmin: 2_599_000.0,
                        ymin: 1_199_000.0,
                        xmax: 2_601_000.0,
                        ymax: 1_201_000.0,
                    },
                    "EPSG:2056",
                )
                .with_filter(admitted.clone()),
            ),
            (
                "limit 10 (ViewportQuery::with_limit)",
                ViewportQuery::all().with_limit(10).with_filter(admitted.clone()),
            ),
        ];
        for (vname, q) in variants {
            let (res, end) = drain(&ds, &q);
            match res {
                Ok(ids) => {
                    let m = match (ids == ea, ids == eb) {
                        (true, true) => "matches A and B",
                        (true, false) => "matches A (NaN above all, equals NaN)",
                        (false, true) => "matches B (IEEE)",
                        (false, false) => "matches NEITHER",
                    };
                    println!(
                        "{tag} FILTER `{text}` [{vname}] delivered={ids:?} expectedA={ea:?} expectedB={eb:?} => {m}; {end}"
                    );
                }
                Err(e) => println!("{tag} FILTER `{text}` [{vname}] {e}; {end}"),
            }
        }
    }
}

#[test]
fn nan_row_group_statistics_probe() {
    let dir = files_dir();
    std::fs::create_dir_all(&dir).unwrap();
    let has_parquet = std::fs::read_dir(&dir)
        .unwrap()
        .any(|e| e.unwrap().path().extension().map(|x| x == "parquet").unwrap_or(false));
    let nan = f64::NAN;
    let s1 = dir.join("s1.parquet");
    let s2 = dir.join("s2.parquet");
    let s3 = dir.join("s3.parquet");
    if !has_parquet {
        println!("writing S1, S2, S3 into {}", dir.display());
        write_file(&s1, &[vec![-2.0, nan, -1.0]], false);
        write_file(&s2, &[vec![-2.0, nan], vec![1.0, nan, 3.0]], false);
        write_file(&s3, &[vec![-2.0, nan], vec![1.0, nan, 3.0]], true);
    } else {
        println!("reading existing files in {}", dir.display());
    }
    println!("EXPECTED SETS: A = NaN sorts above every number and equals NaN; B = IEEE two-valued (comparisons with NaN false, <> true, NOT negates)");
    let s1_rows: Vec<(u64, f64)> = vec![(1, -2.0), (2, nan), (3, -1.0)];
    let s2_rows: Vec<(u64, f64)> = vec![(1, -2.0), (2, nan), (3, 1.0), (4, nan), (5, 3.0)];
    for (tag, p, rows) in [("S1", &s1, &s1_rows), ("S2", &s2, &s2_rows), ("S3", &s3, &s2_rows)] {
        describe_file(tag, p);
        run_file(tag, p, rows);
    }
}
```

## The files, verbatim from p-04-run.log
All three hold points in EPSG:2056 with x 2600001 to 2600005 and y 1200001 to 1200005, inside one box. Each has a covering bbox struct, an Int64 `id` and a nullable `f`. Statistics settings are the writer's defaults. In every group, min and max are finite and not NaN.

S1:
```
FILE S1 path=D:/wt-data/nanprobe-1219/files\s1.parquet size=4858 sha256=c5d8f52e58a5a8c19ddd22ce8cc9f8f8c4957b15456353a2913832f1324518c7
FILE S1 row_groups=1
FILE S1 group 0 rows=3
FILE S1 group 0 column f physical_type=DOUBLE statistics present: min=-2.0 (bits 0xc000000000000000, is_nan=false) max=-1.0 (bits 0xbff0000000000000, is_nan=false) null_count=Some(0) distinct=None
```
S2:
```
FILE S2 path=D:/wt-data/nanprobe-1219/files\s2.parquet size=6363 sha256=a0b0f01ab7e9f53de1aba1a68145a2e44f64996cf7d68aea3af8352c6f512c24
FILE S2 row_groups=2
FILE S2 group 0 rows=2
FILE S2 group 0 column f physical_type=DOUBLE statistics present: min=-2.0 (bits 0xc000000000000000, is_nan=false) max=-2.0 (bits 0xc000000000000000, is_nan=false) null_count=Some(0) distinct=None
FILE S2 group 1 rows=3
FILE S2 group 1 column f physical_type=DOUBLE statistics present: min=1.0 (bits 0x3ff0000000000000, is_nan=false) max=3.0 (bits 0x4008000000000000, is_nan=false) null_count=Some(0) distinct=None
```
S3:
```
FILE S3 path=D:/wt-data/nanprobe-1219/files\s3.parquet size=6293 sha256=ef6b2fe291edcdc92af3f44160c372359e1df7f011658cce1e21f9e8bc7660a0
FILE S3 row_groups=2
FILE S3 group 0 rows=2
FILE S3 group 0 column f physical_type=FLOAT statistics present: min=-2.0 (bits 0xc0000000, is_nan=false) max=-2.0 (bits 0xc0000000, is_nan=false) null_count=Some(0) distinct=None
FILE S3 group 1 rows=3
FILE S3 group 1 column f physical_type=FLOAT statistics present: min=1.0 (bits 0x3f800000, is_nan=false) max=3.0 (bits 0x40400000, is_nan=false) null_count=Some(0) distinct=None
```

## Opens and filters
- **plain:** `ViewportQuery::all()` with the admitted filter.
- **bbox:** `ViewportQuery::viewport(Bbox{xmin 2599000, ymin 1199000, xmax 2601000, ymax 1201000}, "EPSG:2056")` with the filter. It holds every point.
- **limit:** `ViewportQuery::all().with_limit(10)` with the filter. 10 is more than the file holds.
- **Model A:** NaN sorts above every number and equals NaN.
- **Model B:** IEEE two-valued. Comparisons with NaN are false, `<>` is true, and NOT negates.

Every filter was admitted, with no refusal. Every stream ended "ended Ok (None)". The batches count was 0 for an empty result and 1 otherwise. The "Matches" column is the log's own words.

### S1
Open: `S1 OPEN Ok; file_schema type of f = Float64`.

| Filter | Delivered plain | Delivered bbox | Delivered limit | Expected A | Expected B | Matches (all three) | End |
|---|---|---|---|---|---|---|---|
| `f > 0` | [] | [] | [] | [2] | [] | matches B (IEEE) | Ok, batches=0 |
| `f >= 0` | [] | [] | [] | [2] | [] | matches B (IEEE) | Ok, batches=0 |
| `f > 1e200` | [] | [] | [] | [2] | [] | matches B (IEEE) | Ok, batches=0 |
| `NOT (f > 0)` | [1, 2, 3] | [1, 2, 3] | [1, 2, 3] | [1, 3] | [1, 2, 3] | matches B (IEEE) | Ok, batches=1 |
| `f <> 1` | [1, 2, 3] | [1, 2, 3] | [1, 2, 3] | [1, 2, 3] | [1, 2, 3] | matches A and B | Ok, batches=1 |

### S2
Open: `S2 OPEN Ok; file_schema type of f = Float64`.

| Filter | Delivered plain | Delivered bbox | Delivered limit | Expected A | Expected B | Matches (all three) | End |
|---|---|---|---|---|---|---|---|
| `f > 0` | [3, 4, 5] | [3, 4, 5] | [3, 4, 5] | [2, 3, 4, 5] | [3, 5] | matches NEITHER | Ok, batches=1 |
| `f >= 0` | [3, 4, 5] | [3, 4, 5] | [3, 4, 5] | [2, 3, 4, 5] | [3, 5] | matches NEITHER | Ok, batches=1 |
| `f > 1e200` | [] | [] | [] | [2, 4] | [] | matches B (IEEE) | Ok, batches=0 |
| `NOT (f > 0)` | [1] | [1] | [1] | [1] | [1, 2, 4] | matches A (NaN above all, equals NaN) | Ok, batches=1 |
| `f <> 1` | [1, 2, 4, 5] | [1, 2, 4, 5] | [1, 2, 4, 5] | [1, 2, 4, 5] | [1, 2, 4, 5] | matches A and B | Ok, batches=1 |

### S3
Open: `S3 OPEN Ok; file_schema type of f = Float32`. Every row equals S2's.

| Filter | Delivered plain | Delivered bbox | Delivered limit | Expected A | Expected B | Matches (all three) | End |
|---|---|---|---|---|---|---|---|
| `f > 0` | [3, 4, 5] | [3, 4, 5] | [3, 4, 5] | [2, 3, 4, 5] | [3, 5] | matches NEITHER | Ok, batches=1 |
| `f >= 0` | [3, 4, 5] | [3, 4, 5] | [3, 4, 5] | [2, 3, 4, 5] | [3, 5] | matches NEITHER | Ok, batches=1 |
| `f > 1e200` | [] | [] | [] | [2, 4] | [] | matches B (IEEE) | Ok, batches=0 |
| `NOT (f > 0)` | [1] | [1] | [1] | [1] | [1, 2, 4] | matches A (NaN above all, equals NaN) | Ok, batches=1 |
| `f <> 1` | [1, 2, 4, 5] | [1, 2, 4, 5] | [1, 2, 4, 5] | [1, 2, 4, 5] | [1, 2, 4, 5] | matches A and B | Ok, batches=1 |

One log line verbatim as a sample of the form:
```
S2 FILTER `f > 0` [plain (ViewportQuery::all)] delivered=[3, 4, 5] expectedA=[2, 3, 4, 5] expectedB=[3, 5] => matches NEITHER; ended Ok (None); batches=1
```

**One line, by itself:** Yes. In S2 and S3, `f > 0` and `f >= 0` leave out the NaN row of group 0 (id 2) and keep the NaN row of group 1 (id 4). Float32 does the same.

## My reading (labelled as reading, not measurement)
- **The statistics leave NaN out.** In every group, min and max are finite and `is_nan` is false. The writer is arrow-rs ArrowWriter at default settings. A file from a different writer may differ.
- **S1.** The one group has max -1.0. `f > 0` and `f >= 0` return nothing, so the NaN row (id 2) is dropped. `NOT (f > 0)` returns all three rows, NaN included.
- **S2 and S3.** Group 0 has max -2.0, and its NaN row (id 2) is missing under `f > 0` and `f >= 0`. Group 1 has max 3.0, and its NaN row (id 4) is kept. Neither of my two models matches this.
  - It looks like per-group statistics skipping. The run does not show the mechanism, so I do not claim it.
- **`f > 1e200` returned nothing in every file.** Group 1's NaN row (id 4) was not kept here, although `f > 0` kept it in the same group. A literal above the group's max would let statistics skip the group, which fits, but I did not isolate the cause.
- **`NOT (f > 0)` differs between files.** S1 kept the NaN row. S2 and S3 returned only [1], leaving out the NaN rows of both groups (ids 2 and 4). So the NOT result for a NaN row is not the same across files either.
- **`f <> 1` kept every NaN row**, in all three files.
- **Float32 (S3) equals Float64 (S2)** in every row.
- **Bbox and limit changed no ids.** The bbox holds every point, so this does not test a bbox that cuts the data.
- **Stated limits.** The files are tiny and each filter ran once. Not run: `<`, `<=`, `=`, BETWEEN, IN, column against column, arithmetic, infinities, other writers.

## Builds and runs
Hold files carry no times. The times are UTC from my own `date -u` calls, with bounds where a call came after the fact.

**Build 1** (p-02-norun.log, m-01-hold.txt). Exit code 101, a compile error in my own test file. Start was after 02:38:50, end by 02:47:25.
```
cd D:/wt/nanprobe-c9f2e354 && powershell.exe -NoProfile -ExecutionPolicy Bypass -File ~/Development/Claude/machine/machine.ps1 hold shared -Project SpatialIDE -What "nan probe: build" -Minutes 60 -MaxWaitMinutes 30 >> D:/wt-data/nanprobe-1219/m-01-hold.txt 2>&1 && CARGO_TARGET_DIR=D:/wt-targets/nanprobe-1219 TMP=D:/wt-data/nanprobe-1219/tmp TEMP=D:/wt-data/nanprobe-1219/tmp CARGO_BUILD_JOBS=16 RUST_TEST_THREADS=16 NANPROBE_FILES=D:/wt-data/nanprobe-1219/files timeout 3600 cargo test --locked -p spatial-engine --test nan_row_group_statistics_probe --no-run > D:/wt-data/nanprobe-1219/p-02-norun.log 2>&1 ; rc=$? ; powershell.exe -NoProfile -ExecutionPolicy Bypass -File ~/Development/Claude/machine/machine.ps1 release -Project SpatialIDE >> D:/wt-data/nanprobe-1219/m-01-hold.txt 2>&1 ; echo "rc=$rc" >> D:/wt-data/nanprobe-1219/p-02-norun.log
```
The last 30 lines of p-02-norun.log (the log is shorter than 30 lines, so this is the whole tail):
```
   Compiling arrow v58.4.0
   Compiling duckdb v1.10505.0
   Compiling spatial-engine v0.0.0 (D:\wt\nanprobe-c9f2e354\engine)
error[E0599]: no method named `distinct_count_opt` found for reference `&ValueStatistics<f64>` in the current scope
   --> engine\tests\nan_row_group_statistics_probe.rs:146:19
    |
146 |                 v.distinct_count_opt()
    |                   ^^^^^^^^^^^^^^^^^^
    |
help: there is a method `distinct_count` with a similar name
    |
146 -                 v.distinct_count_opt()
146 +                 v.distinct_count()
    |

error[E0599]: no method named `distinct_count_opt` found for reference `&ValueStatistics<f32>` in the current scope
   --> engine\tests\nan_row_group_statistics_probe.rs:159:19
    |
159 |                 v.distinct_count_opt()
    |                   ^^^^^^^^^^^^^^^^^^
    |
help: there is a method `distinct_count` with a similar name
    |
159 -                 v.distinct_count_opt()
159 +                 v.distinct_count()
    |

For more information about this error, try `rustc --explain E0599`.
error: could not compile `spatial-engine` (test "nan_row_group_statistics_probe") due to 2 previous errors
rc=101
```
The tail shows lines 2 to 28 of that log; its first line (the "Compiling" of earlier crates) was not in my tail output, which began at "Compiling arrow".

**Build 2** (p-03-norun.log, m-02-hold.txt). Exit code 0. Start 02:47:36 (from my date call before it), end by 02:47:55. Cargo reported `Finished test profile ... in 7.22s`.
```
cd D:/wt/nanprobe-c9f2e354 && powershell.exe -NoProfile -ExecutionPolicy Bypass -File ~/Development/Claude/machine/machine.ps1 hold shared -Project SpatialIDE -What "nan probe: build" -Minutes 60 -MaxWaitMinutes 30 >> D:/wt-data/nanprobe-1219/m-02-hold.txt 2>&1 && CARGO_TARGET_DIR=D:/wt-targets/nanprobe-1219 TMP=D:/wt-data/nanprobe-1219/tmp TEMP=D:/wt-data/nanprobe-1219/tmp CARGO_BUILD_JOBS=16 RUST_TEST_THREADS=16 NANPROBE_FILES=D:/wt-data/nanprobe-1219/files timeout 3600 cargo test --locked -p spatial-engine --test nan_row_group_statistics_probe --no-run > D:/wt-data/nanprobe-1219/p-03-norun.log 2>&1 ; rc=$? ; powershell.exe -NoProfile -ExecutionPolicy Bypass -File ~/Development/Claude/machine/machine.ps1 release -Project SpatialIDE >> D:/wt-data/nanprobe-1219/m-02-hold.txt 2>&1 ; echo "rc=$rc" >> D:/wt-data/nanprobe-1219/p-03-norun.log
```

**Run** (p-04-run.log, m-03-hold.txt). Exit code 0, `test result: ok. 1 passed; 0 failed`, finished in 0.52s. It started after 02:47:55 and ended by 02:48:08.
```
cd D:/wt/nanprobe-c9f2e354 && powershell.exe -NoProfile -ExecutionPolicy Bypass -File ~/Development/Claude/machine/machine.ps1 hold shared -Project SpatialIDE -What "nan probe: run" -Minutes 15 -MaxWaitMinutes 30 >> D:/wt-data/nanprobe-1219/m-03-hold.txt 2>&1 && CARGO_TARGET_DIR=D:/wt-targets/nanprobe-1219 TMP=D:/wt-data/nanprobe-1219/tmp TEMP=D:/wt-data/nanprobe-1219/tmp CARGO_BUILD_JOBS=16 RUST_TEST_THREADS=16 NANPROBE_FILES=D:/wt-data/nanprobe-1219/files timeout 900 cargo test --locked -p spatial-engine --test nan_row_group_statistics_probe -- --nocapture --test-threads=1 > D:/wt-data/nanprobe-1219/p-04-run.log 2>&1 ; rc=$? ; powershell.exe -NoProfile -ExecutionPolicy Bypass -File ~/Development/Claude/machine/machine.ps1 release -Project SpatialIDE >> D:/wt-data/nanprobe-1219/m-03-hold.txt 2>&1 ; echo "rc=$rc" >> D:/wt-data/nanprobe-1219/p-04-run.log
```
The run was not retried. The files were written by the test on this first run, because the files folder held no .parquet file.

## Hold lines (masked; no other project appeared in any line)
m-01-hold.txt:
```
MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:81224 also=bash.exe:30808 (commands started from now on inherit it; release when done)
MACHINE_RELEASED project=SpatialIDE shell=bash.exe:81224 affinity=FFFF (cores 0-15)
```
m-02-hold.txt:
```
MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:47500 also=bash.exe:49764 (commands started from now on inherit it; release when done)
MACHINE_RELEASED project=SpatialIDE shell=bash.exe:47500 affinity=FFFF (cores 0-15)
```
m-03-hold.txt:
```
MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:55652 also=bash.exe:20656 (commands started from now on inherit it; release when done)
MACHINE_RELEASED project=SpatialIDE shell=bash.exe:55652 affinity=FFFF (cores 0-15)
```
There was no waiting line in any file. Every hold was granted at once, so none ran out.

## Step 5
- WT's HEAD is c9f2e3544fbc501473f7590e623cbde5ff2d41b1.
- Porcelain is exactly one line: `?? engine/tests/nan_row_group_statistics_probe.rs`.
- Floor check output was `/c above floor` and `/d above floor`.
- **Processes.** A process query for command lines holding "nanprobe" returned bash.exe pids 36908, 11416 and 13460, and the powershell.exe query pid 62040. The bash ones are the Bash tool's own shells carrying my command text. The powershell one is the query itself. I stopped none of them. No cargo or test process of mine was running.
- The test file, the three parquet files and the target were left in place.

## Every file I wrote
- D:/wt/nanprobe-c9f2e354/engine/tests/nan_row_group_statistics_probe.rs
- D:/wt-data/nanprobe-1219/p-01-before.txt
- D:/wt-data/nanprobe-1219/p-02-norun.log
- D:/wt-data/nanprobe-1219/p-03-norun.log
- D:/wt-data/nanprobe-1219/p-04-run.log
- D:/wt-data/nanprobe-1219/m-01-hold.txt
- D:/wt-data/nanprobe-1219/m-02-hold.txt
- D:/wt-data/nanprobe-1219/m-03-hold.txt
- D:/wt-data/nanprobe-1219/files/s1.parquet
- D:/wt-data/nanprobe-1219/files/s2.parquet
- D:/wt-data/nanprobe-1219/files/s3.parquet
- The folders D:/wt-data/nanprobe-1219 and D:/wt-data/nanprobe-1219/tmp (empty), and the build output under D:/wt-targets/nanprobe-1219.

## Every departure from this brief
1. My first hand-back was a summary, not the full report. This message is the full report, sent at the coordinator's request.
2. Row groups for S2 and S3 were made by an explicit `ArrowWriter::flush()` after each batch, not by a row-group size. One size setting cannot give a 2-row group followed by a 3-row group. The size is set to 1,000,000 so the writer never splits a group itself. Statistics settings are the defaults.
3. Build 1 failed to compile on an error in my own test file and I rebuilt. That is two builds of the three allowed.
4. Model B ("no comparison with NaN holds") is implemented as IEEE two-valued. `<>` is true for NaN and NOT negates the result. This is why `NOT (f > 0)` in S1 and `f <> 1` match B.
5. The type "the open reports for f" is the schema type from `Dataset::file_schema()`, not DuckDB's own type name.
6. The hold files carry no times, so the times above are bounds from my `date -u` calls. The first build's start time is only "after 02:38:50".
7. Delivered ids are sorted before they are compared with the expected sets. Delivery order is not recorded.
8. The pids matching "nanprobe" in step 5 were the tool's own shells, so I stopped none. The brief says to stop each such process.
9. I read the whole reading file, which includes sections other than 1 and 3, though I used only the method.
10. The first hold wrapper's start time for build 1 is not separately recorded. The `-What` text for both builds is identical ("nan probe: build").

REPORT PATH: state/consults/2026-12-19-nan-row-group-statistics-probe-tester-report.md

No call was refused.

---

## The tester's first hand-back, a summary, whole

NAN PROBE at c9f2e354: one group's NaN rows left out where another's kept yes; stats hold NaN no; Float32 same yes; >= as > yes; NOT leaves NaN out yes; <> keeps NaN yes; area or limit changes the ids no

(NOT field: yes holds for S2 and S3 only; in S1 `NOT (f > 0)` kept the NaN row id 2.)

Full report, test file whole (13461 bytes, sha256 90aaccb3b569c6351e5072980843c362c9436d88b19e09dba922f1585576a1e2), per-file tables and logs are at the paths below; the complete log is D:/wt-data/nanprobe-1219/p-04-run.log (the test's run, rc=0, 1 passed). The report text itself was composed in my previous message and is repeated in summary here.

Summary of measured results (from p-04-run.log):
- Files: S1 s1.parquet size 4858 sha256 c5d8f52e58a5a8c19ddd22ce8cc9f8f8c4957b15456353a2913832f1324518c7 (1 group, 3 rows, f min -2.0 max -1.0, DOUBLE). S2 s2.parquet size 6363 sha256 a0b0f01ab7e9f53de1aba1a68145a2e44f64996cf7d68aea3af8352c6f512c24 (group0 2 rows min=max=-2.0; group1 3 rows min 1.0 max 3.0; DOUBLE). S3 s3.parquet size 6293 sha256 ef6b2fe291edcdc92af3f44160c372359e1df7f011658cce1e21f9e8bc7660a0 (same as S2, FLOAT). All stats present, null_count 0, no NaN in min or max.
- Expected sets A = NaN above all and equals NaN; B = IEEE two-valued. Delivered ids identical across plain, bbox and limit 10.
- S1: f>0, f>=0, f>1e200 -> []; NOT(f>0) -> [1,2,3]; f<>1 -> [1,2,3].
- S2 and S3 (identical): f>0 and f>=0 -> [3,4,5] (A=[2,3,4,5], B=[3,5]: NEITHER); f>1e200 -> []; NOT(f>0) -> [1] (matches A); f<>1 -> [1,2,4,5].
- Group 0's NaN (id 2) left out and group 1's NaN (id 4) kept under f>0 in the same file: YES (S2, S3).
- Opens all Ok (Float64 / Float32); no admission refusals; every stream ended Ok.

Builds: build 1 rc 101 (my own compile error distinct_count_opt, fixed), build 2 rc 0, run rc 0. Holds granted at once, no waiting lines. WT HEAD c9f2e3544fbc501473f7590e623cbde5ff2d41b1, porcelain exactly one untracked line (the test file). Floor checks above floor throughout. No processes of mine left; bash.exe pids matching "nanprobe" (36908, 11416, 13460) were the tool's own shells, not stopped.

Departures: row groups made by explicit flush (one size setting cannot give 2 then 3); model B is IEEE two-valued; type reported is file_schema type; hold files carry no times so times are bounds from date calls (build 2 02:47:36 to ~02:47:55, run ending by 02:48:08).

Files written: D:/wt/nanprobe-c9f2e354/engine/tests/nan_row_group_statistics_probe.rs; D:/wt-data/nanprobe-1219/p-01-before.txt, p-02-norun.log, p-03-norun.log, p-04-run.log, m-01-hold.txt, m-02-hold.txt, m-03-hold.txt, files/s1.parquet, s2.parquet, s3.parquet. I wrote no report file, per the brief.

Reading (labelled): statistics exclude NaN; DuckDB appears to skip group 0 by statistics under f>0 / f>=0 (and f>1e200 drops group 1's NaN too), while keeping group 1's NaN under f>0, so one filter gives two answers in one file; NOT(f>0) also differs between S1 (keeps NaN) and S2/S3 (drops both NaN rows). Mechanism not isolated.

No call was refused.
