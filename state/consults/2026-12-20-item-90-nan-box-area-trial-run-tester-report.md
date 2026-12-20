ITEM 90 TRIAL RUN at cb861719: ran 5 of 5 ways; W's predictions held 38 of 38; NaN row delivered under the setting in way 3 no; row-group areas a2 not, a3 not, b2 not, k3 not, k4 not; way 3 edges literal; K sha equal yes

Notes on the first line (my choices where item 4 and the brief left a point open):
- "38 of 38" counts the comparisons of the five ways as ordered: way 1 has 8 (X a1 to a6, Y b1 and b2), way 2 has 2, way 3 with edges as literals has 22 (11 areas, no setting and with the setting), way 4 has 3 and way 5 has 3.
- I also ran a bound-parameter copy of way 3's statement (ids and EXPLAIN), which the ruling did not order. Counting those 22 extra comparisons the figure is 60 of 60. The probes printed 54 of 54 (engine) and 6 of 6 (kernel).
- "way 3 edges literal" means the main way 3 statement wrote the four edges as literals, as the probe of 2026-12-19 did for file N. The bound copy gave the same ids in every case.
- "delivered" in the row-group clause means a NaN row was delivered or carried in any way that ran the area, with no setting. None was, for a2, a3, b2, k3 or k4.

Model and harness (tester definition's report additions): my definition names `sonnet`, and the harness note says claude-sonnet-5-5. No model override and no context handoff. No usage figures.
- The harness uses the product's interface: ways 1 and 2 use `Dataset::stream_with_cancel`, way 4 uses `SkpHost::viewport_query` with the data plane's source, and way 5 uses `publish_unguarded`. Way 3 composes the statement by hand outside the stream, as the brief ordered, and its ids are compared with way 1's.
- Every result claim below points to a log that exists in D:/wt-data/i90trial-1220: p-05-engine-run.log for ways 1 to 3 and p-07-kernel-run.log for ways 4 and 5.
- No operator-facing results file was written.
- Both tests assert nothing, as ordered. Every file, area and way ran and printed; no panic was caught.

## 1. Step 1 (p-01-before.txt, whole, verbatim)
```
$ git -C D:/wt/i90trial-1220 rev-parse HEAD
cb861719c4c6825e0b8808fe700f181a13b47e73
rc=0
$ git -C D:/wt/i90trial-1220 status --porcelain
rc=0
$ git show ruling
rc=0
$ git show engine src
rc=0
$ git show kernel src
rc=0
$ floor check
/c above floor
/d above floor
rc=0
```
The folder check and mkdir ran first, as a separate call: "absent", then rc=0. The ruling was read whole from ruling.md, 10038 bytes. The two sources are src-engine.rs (21460 bytes) and src-kernel.rs (13074 bytes). Floor checks at the later boundaries are in p-02-probes.txt and p-09-after.txt. I also ran one before the second build, one before each run and one before the kernel run; all gave "/c above floor" and "/d above floor".

## 2. The probe files
Both are untracked in WT. Final size and sha256 (unchanged since the first write, built once and run once each):
- engine/tests/nan_box_area_trial_probe.rs: size=34852 sha256=402794b6d77b85184a81f89483f0502bb327b17b8ca07ae621e1762f0c82e621
- kernel/tests/nan_box_area_trial_probe_skp.rs: size=14402 sha256=1bb3e4b1a470a245bc1ac4db2810c92c89cc3ae7df708b1acc8d64076967292f

Copied from the tests-only commit c48e73a9, with changes:
- Engine file, from nan_box_area_rows.rs: the `NAN`, `X0` and `Y0` constants, `Feat`, `at`, `nan_at`, `bbox`, `Axis` (without `area`), `geo_json`, `write_file`, `run_of`, `smallest_groups`, DuckDB's ordering helpers `ord`, `le`, `ge` and `meets`, `until_idle` and `drain`.
  - Changes: `with_f`, `group_count` and `gt` are dropped; the other copied pieces are unchanged.
  - New: the areas of the ruling, the readers of a file (rows, row groups, stored values), `report`, way 1, way 2 and way 3.
  - The plan readers `has_token`, `scan_box`, `scan_rows`, `run_text` and `run_ids` are from the 2026-12-19 report's probe text, which I read in the report for method. `run_text` and `run_ids` take a parameter slice for the bound copy.
- Engine file, from the kernel test file: `write_fixture`. It became `write_k(path)` and takes the file's own path instead of a folder; the rows, offsets and spec are unchanged.
- Kernel file, from nan_box_area_rows_skp.rs: `delivered_ids` unchanged, and K2's `STYLE`, `viewer`, `fixed_finish` and `export` unchanged.
  - Changes: `area()` became `area_of` over a list of three areas, and the model of K's rows (`k_rows`) is written out from the same offsets, because the kernel has no parquet reader.

### Engine probe, whole
```rust
// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 <user> and the Spatial IDE contributors

//! THROWAWAY PROBE (untracked; observe-and-record only; asserts nothing about what comes back).
//!
//! Item 90's trial run (ADV-2026-12-20-07 item 4), engine side: ways 1, 2 and 3 over files X, Y and K.
//! The files come from the folder named by the environment variable I90TRIAL_FILES; when that folder
//! holds no `.parquet` file the three are written there first, otherwise they are read as they are.
//!
//! - way 1: the engine's own stream on one open dataset, each area in turn, no filter (files X, Y);
//! - way 2: file X, area a1 under `f > 0`, two streams in turn on one open dataset;
//! - way 3: outside the engine's stream, one DuckDB connection a file, the statement in the engine's
//!   shape for each area, with no setting and then after `SET disabled_optimizers =
//!   'statistics_propagation'`, with a RESET after. The four edges are written as literals (the
//!   statement the probe of 2026-12-19 ran for file N); a bound-parameter copy of the statement
//!   (ids and EXPLAIN only) runs beside it, labelled.

use std::cmp::Ordering;
use std::collections::HashMap;
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicUsize, Ordering as AtomicOrdering};
use std::sync::Arc;
use std::time::{Duration, Instant};

use arrow::array::{
    Array, ArrayRef, BinaryBuilder, Float64Array, Int64Array, StructArray, UInt64Array,
};
use arrow::datatypes::{DataType, Field, Fields, Schema};
use arrow::record_batch::RecordBatch;
use duckdb::{params, Connection, ToSql};
use parquet::arrow::arrow_reader::ParquetRecordBatchReaderBuilder;
use parquet::arrow::ArrowWriter;
use parquet::file::metadata::KeyValue;
use parquet::file::properties::WriterProperties;
use parquet::file::reader::{FileReader, SerializedFileReader};
use parquet::file::statistics::Statistics;
use sha2::{Digest, Sha256};

use spatial_engine::cancel::CancelToken;
use spatial_engine::fixture::{
    configured_connection, encode_point, write_geoparquet, AttributeMode, FixtureSpec,
    GeometryMode, E_LO, LV95_PROJJSON, N_LO,
};
use spatial_engine::wkb::encode_polygon;
use spatial_engine::{AdmittedPredicate, Bbox, Dataset, ViewportQuery, ID_COLUMN};

const NAN: f64 = f64::NAN;
const X0: f64 = 2_600_000.0;
const Y0: f64 = 1_200_000.0;

static TOTAL: AtomicUsize = AtomicUsize::new(0);
static MATCHED: AtomicUsize = AtomicUsize::new(0);

fn files_dir() -> PathBuf {
    PathBuf::from(std::env::var("I90TRIAL_FILES").expect("I90TRIAL_FILES must name the folder"))
}

fn sql_path(p: &Path) -> String {
    p.to_string_lossy().replace('\\', "/").replace('\'', "''")
}

fn sha256_file(path: &Path) -> String {
    let bytes = std::fs::read(path).expect("read for hashing");
    Sha256::digest(&bytes)
        .iter()
        .map(|b| format!("{b:02x}"))
        .collect()
}

fn guarded<F: FnOnce()>(label: &str, f: F) {
    if let Err(p) = std::panic::catch_unwind(std::panic::AssertUnwindSafe(f)) {
        let m = p
            .downcast_ref::<String>()
            .cloned()
            .or_else(|| p.downcast_ref::<&str>().map(|s| s.to_string()))
            .unwrap_or_default();
        println!("PANIC in {label}: {m}");
    }
}

// ---------------------------------------------------------------------------------------------
// Writers: copied from the tests-only commit c48e73a9's engine/tests/nan_box_area_rows.rs
// (Feat, at, nan_at, bbox, Axis, geo_json, write_file, run_of, smallest_groups), without
// `with_f` and `group_count`; and the kernel test file's `write_fixture`, which here takes the
// file's own path rather than a folder.
// ---------------------------------------------------------------------------------------------

#[derive(Clone, Copy)]
struct Feat {
    x: f64,
    y: f64,
    b: [f64; 4],
    f: f64,
}

fn at(dx: f64, dy: f64) -> Feat {
    let (x, y) = (X0 + dx, Y0 + dy);
    Feat {
        x,
        y,
        b: [x, y, x, y],
        f: 1.0,
    }
}

impl Feat {
    fn nan_at(mut self, i: usize) -> Self {
        self.b[i] = NAN;
        self
    }
}

fn bbox(xlo: f64, ylo: f64, xhi: f64, yhi: f64) -> Bbox {
    Bbox {
        xmin: X0 + xlo,
        ymin: Y0 + ylo,
        xmax: X0 + xhi,
        ymax: Y0 + yhi,
    }
}

#[derive(Clone, Copy, Debug)]
enum Axis {
    X,
    Y,
}

impl Axis {
    fn feat(self, major: f64, minor: f64) -> Feat {
        match self {
            Axis::X => at(major, minor),
            Axis::Y => at(minor, major),
        }
    }
    fn smallest(self) -> usize {
        match self {
            Axis::X => 0,
            Axis::Y => 1,
        }
    }
}

fn geo_json() -> String {
    let covering = "{\"bbox\":{\"xmin\":[\"bbox\",\"xmin\"],\"ymin\":[\"bbox\",\"ymin\"],\
                    \"xmax\":[\"bbox\",\"xmax\"],\"ymax\":[\"bbox\",\"ymax\"]}}";
    format!(
        "{{\"version\":\"1.1.0\",\"primary_column\":\"geometry\",\"columns\":{{\"geometry\":{{\
         \"encoding\":\"WKB\",\"geometry_types\":[\"Point\"],\"covering\":{covering},\"crs\":{}}}}}}}",
        LV95_PROJJSON
    )
}

fn write_file(path: &Path, groups: &[Vec<Feat>]) {
    let child = |name: &str| Field::new(name, DataType::Float64, false);
    let box_fields = Fields::from(vec![
        child("xmin"),
        child("ymin"),
        child("xmax"),
        child("ymax"),
    ]);
    let schema = Arc::new(Schema::new(vec![
        Field::new("id", DataType::Int64, false),
        Field::new("geometry", DataType::Binary, false),
        Field::new("bbox", DataType::Struct(box_fields.clone()), false),
        Field::new("f", DataType::Float64, true),
    ]));
    let props = WriterProperties::builder()
        .set_max_row_group_row_count(Some(1_000_000))
        .set_key_value_metadata(Some(vec![KeyValue::new("geo".to_string(), geo_json())]))
        .build();
    let file = std::fs::File::create(path).unwrap();
    let mut w = ArrowWriter::try_new(file, schema.clone(), Some(props)).unwrap();
    let mut next_id = 1i64;
    for g in groups {
        let ids: Vec<i64> = (next_id..next_id + g.len() as i64).collect();
        next_id += g.len() as i64;
        let mut geoms = BinaryBuilder::new();
        for r in g {
            geoms.append_value(encode_point(r.x, r.y));
        }
        let col = |i: usize| -> ArrayRef {
            Arc::new(Float64Array::from(
                g.iter().map(|r| r.b[i]).collect::<Vec<f64>>(),
            ))
        };
        let st = StructArray::new(
            box_fields.clone(),
            vec![col(0), col(1), col(2), col(3)],
            None,
        );
        let f: ArrayRef = Arc::new(Float64Array::from(
            g.iter().map(|r| r.f).collect::<Vec<f64>>(),
        ));
        let cols: Vec<ArrayRef> = vec![
            Arc::new(Int64Array::from(ids)),
            Arc::new(geoms.finish()),
            Arc::new(st),
            f,
        ];
        w.write(&RecordBatch::try_new(schema.clone(), cols).unwrap())
            .unwrap();
        w.flush().unwrap();
    }
    w.close().unwrap();
}

fn run_of(axis: Axis, first: f64) -> Vec<Feat> {
    (0..4)
        .map(|i| {
            axis.feat(
                first + 10.0 * i as f64,
                if i % 2 == 0 { 10.0 } else { 50.0 },
            )
        })
        .collect()
}

fn smallest_groups(axis: Axis) -> Vec<Vec<Feat>> {
    let s = axis.smallest();
    let mut g1 = run_of(axis, 110.0);
    g1.push(axis.feat(600.0, 10.0).nan_at(s));
    let mut g3 = run_of(axis, 310.0);
    g3.push(axis.feat(700.0, 10.0).nan_at(s));
    vec![run_of(axis, 10.0), g1, run_of(axis, 210.0), g3]
}

const K_NAN_IDS: [u64; 2] = [3, 15];

fn write_k(path: &Path) {
    let square = |x_offset: f64| {
        let (x, y) = (E_LO + x_offset, N_LO + 10.0);
        let ring = vec![
            [x, y],
            [x + 1.0, y],
            [x + 1.0, y + 1.0],
            [x, y + 1.0],
            [x, y],
        ];
        (encode_polygon(&[ring]), [x, y, x + 1.0, y + 1.0])
    };
    let offsets = [
        10.0, 20.0, 30.0, 500.0, 110.0, 120.0, 130.0, 140.0, 210.0, 220.0, 230.0, 240.0, 310.0,
        320.0, 330.0, 600.0,
    ];
    let rows: Vec<(Vec<u8>, [f64; 4])> = offsets
        .iter()
        .enumerate()
        .map(|(i, off)| {
            let (wkb, mut bounds) = square(*off);
            if K_NAN_IDS.contains(&(i as u64)) {
                bounds[0] = NAN;
            }
            (wkb, bounds)
        })
        .collect();
    write_geoparquet(
        path,
        &FixtureSpec {
            geometry: GeometryMode::RowsWithBounds(rows),
            with_covering_bbox: true,
            attributes: AttributeMode::CategoricalZone,
            row_group_rows: 4,
            ..Default::default()
        },
    )
    .expect("write the fixture");
}

// ---------------------------------------------------------------------------------------------
// Areas.
// ---------------------------------------------------------------------------------------------

#[derive(Clone, Copy)]
struct Area {
    name: &'static str,
    b: Bbox,
    /// The ruling's prediction (W), with no setting: both NaN rows are delivered.
    w_nan: bool,
}

fn areas_x() -> Vec<Area> {
    vec![
        Area { name: "a1", b: bbox(0.0, 0.0, 400.0, 60.0), w_nan: true },
        Area { name: "a2", b: bbox(100.0, 0.0, 150.0, 60.0), w_nan: false },
        Area { name: "a3", b: bbox(300.0, 0.0, 350.0, 60.0), w_nan: false },
        Area { name: "a4", b: bbox(330.0, 0.0, 400.0, 20.0), w_nan: false },
        Area { name: "a5", b: bbox(0.0, 0.0, 650.0, 60.0), w_nan: true },
        Area { name: "a6", b: bbox(590.0, 0.0, 610.0, 20.0), w_nan: false },
    ]
}

fn areas_y() -> Vec<Area> {
    vec![
        Area { name: "b1", b: bbox(0.0, 0.0, 60.0, 400.0), w_nan: true },
        Area { name: "b2", b: bbox(0.0, 100.0, 60.0, 150.0), w_nan: false },
    ]
}

fn k_area(xlo: f64, ylo: f64, xhi: f64, yhi: f64) -> Bbox {
    Bbox {
        xmin: E_LO + xlo,
        ymin: N_LO + ylo,
        xmax: E_LO + xhi,
        ymax: N_LO + yhi,
    }
}

fn areas_k() -> Vec<Area> {
    vec![
        Area { name: "k1", b: k_area(0.0, 0.0, 400.0, 20.0), w_nan: true },
        Area { name: "k3", b: k_area(0.0, 0.0, 50.0, 20.0), w_nan: false },
        Area { name: "k4", b: k_area(300.0, 0.0, 350.0, 20.0), w_nan: false },
    ]
}

// ---------------------------------------------------------------------------------------------
// DuckDB's ordering as the model of what the four comparisons deliver (copied from the tests-only
// commit's file).
// ---------------------------------------------------------------------------------------------

fn ord(x: f64, y: f64) -> Ordering {
    match (x.is_nan(), y.is_nan()) {
        (true, true) => Ordering::Equal,
        (true, false) => Ordering::Greater,
        (false, true) => Ordering::Less,
        _ => x.partial_cmp(&y).unwrap(),
    }
}
fn le(x: f64, y: f64) -> bool {
    ord(x, y) != Ordering::Greater
}
fn ge(x: f64, y: f64) -> bool {
    ord(x, y) != Ordering::Less
}
fn meets(b: &[f64; 4], a: &Bbox) -> bool {
    le(b[0], a.xmax) && ge(b[2], a.xmin) && le(b[1], a.ymax) && ge(b[3], a.ymin)
}

// ---------------------------------------------------------------------------------------------
// Reading a file back; describing it.
// ---------------------------------------------------------------------------------------------

struct Row {
    id: i64,
    group: usize,
    b: [f64; 4],
}

fn is_nan_row(r: &Row) -> bool {
    r.b.iter().any(|v| v.is_nan())
}

fn resolve(b: &RecordBatch, path: &[String]) -> ArrayRef {
    let mut cur: ArrayRef = b.column_by_name(&path[0]).expect("column").clone();
    for seg in &path[1..] {
        let sa = cur.as_any().downcast_ref::<StructArray>().expect("struct");
        cur = sa.column_by_name(seg).expect("child").clone();
    }
    cur
}

fn as_f64(a: &ArrayRef) -> Vec<f64> {
    let c = arrow::compute::cast(a, &DataType::Float64).unwrap();
    let f = c.as_any().downcast_ref::<Float64Array>().unwrap();
    (0..f.len()).map(|i| f.value(i)).collect()
}

fn as_i64(a: &ArrayRef) -> Vec<i64> {
    let c = arrow::compute::cast(a, &DataType::Int64).unwrap();
    let f = c.as_any().downcast_ref::<Int64Array>().unwrap();
    (0..f.len()).map(|i| f.value(i)).collect()
}

fn read_rows(path: &Path, ds: &Dataset) -> Vec<Row> {
    let cov = ds.covering().expect("a covering").clone();
    let source_column = ds.identity().source().source_column().to_string();
    let file = std::fs::File::open(path).unwrap();
    let reader = ParquetRecordBatchReaderBuilder::try_new(file)
        .unwrap()
        .build()
        .unwrap();
    let mut flat: Vec<(i64, [f64; 4])> = vec![];
    for b in reader {
        let b = b.unwrap();
        let ids = as_i64(&resolve(&b, std::slice::from_ref(&source_column)));
        let xmin = as_f64(&resolve(&b, &cov.xmin.0));
        let ymin = as_f64(&resolve(&b, &cov.ymin.0));
        let xmax = as_f64(&resolve(&b, &cov.xmax.0));
        let ymax = as_f64(&resolve(&b, &cov.ymax.0));
        for i in 0..ids.len() {
            flat.push((ids[i], [xmin[i], ymin[i], xmax[i], ymax[i]]));
        }
    }
    let sreader = SerializedFileReader::new(std::fs::File::open(path).unwrap()).unwrap();
    let sizes: Vec<usize> = sreader
        .metadata()
        .row_groups()
        .iter()
        .map(|g| g.num_rows() as usize)
        .collect();
    let mut out = vec![];
    let mut k = 0usize;
    for (gi, n) in sizes.iter().enumerate() {
        for _ in 0..*n {
            out.push(Row {
                id: flat[k].0,
                group: gi,
                b: flat[k].1,
            });
            k += 1;
        }
    }
    out
}

fn stat_text(s: Option<&Statistics>) -> String {
    let f = |x: Option<&f64>| match x {
        Some(x) => format!("{x:?}"),
        None => "none".to_string(),
    };
    match s {
        Some(Statistics::Double(v)) => format!(
            "smallest={} largest={} null_count={:?}",
            f(v.min_opt()),
            f(v.max_opt()),
            v.null_count_opt()
        ),
        Some(other) => format!("unexpected statistics variant: {other:?}"),
        None => "statistics ABSENT".to_string(),
    }
}

fn describe(tag: &str, path: &Path, ds: &Dataset, rows: &[Row]) {
    let size = std::fs::metadata(path).unwrap().len();
    println!(
        "FILE {tag} path={} size={size} sha256={}",
        path.display(),
        sha256_file(path)
    );
    let reader = SerializedFileReader::new(std::fs::File::open(path).unwrap()).unwrap();
    let md = reader.metadata();
    let total: i64 = md.row_groups().iter().map(|g| g.num_rows()).sum();
    println!(
        "FILE {tag} row_groups={} total_rows={total}",
        md.num_row_groups()
    );
    let cov = ds.covering().expect("a covering").clone();
    println!(
        "FILE {tag} covering columns: xmin={} ymin={} xmax={} ymax={}",
        cov.xmin.to_sql(),
        cov.ymin.to_sql(),
        cov.xmax.to_sql(),
        cov.ymax.to_sql()
    );
    let cols = [
        ("xmin", &cov.xmin),
        ("ymin", &cov.ymin),
        ("xmax", &cov.xmax),
        ("ymax", &cov.ymax),
    ];
    for (gi, rg) in md.row_groups().iter().enumerate() {
        println!("FILE {tag} group {gi} rows={}", rg.num_rows());
        for (nm, p) in cols.iter() {
            let want = p.0.join(".");
            for c in rg.columns() {
                if c.column_path().string() == want {
                    println!(
                        "FILE {tag} group {gi} column {nm} ({want}): {}",
                        stat_text(c.statistics())
                    );
                }
            }
        }
    }
    for r in rows {
        println!(
            "FILE {tag} ROW id={} group={} xmin={:?} ymin={:?} xmax={:?} ymax={:?}{}",
            r.id,
            r.group,
            r.b[0],
            r.b[1],
            r.b[2],
            r.b[3],
            if is_nan_row(r) { "  <- holds NaN" } else { "" }
        );
    }
}

/// W's rule, computed from the file: the area meets every other stored box when the largest stored
/// smallest x (NaN left out) is at or left of its right edge, the smallest stored largest x at or
/// right of its left edge, and the same two for y.
fn w_rule(rows: &[Row], a: &Bbox) -> bool {
    let nn = |i: usize| rows.iter().map(move |r| r.b[i]).filter(|v| !v.is_nan());
    nn(0).fold(f64::NEG_INFINITY, f64::max) <= a.xmax
        && nn(2).fold(f64::INFINITY, f64::min) >= a.xmin
        && nn(1).fold(f64::NEG_INFINITY, f64::max) <= a.ymax
        && nn(3).fold(f64::INFINITY, f64::min) >= a.ymin
}

fn print_areas(tag: &str, rows: &[Row], areas: &[Area]) {
    for a in areas {
        println!(
            "AREA file={tag} {} = [{:?}, {:?}, {:?}, {:?}]  ruling's W predicts NaN rows delivered with no setting: {}  W's rule read from the file's stored values: {}",
            a.name,
            a.b.xmin,
            a.b.ymin,
            a.b.xmax,
            a.b.ymax,
            if a.w_nan { "yes" } else { "no" },
            if w_rule(rows, &a.b) { "yes" } else { "no" }
        );
    }
}

// ---------------------------------------------------------------------------------------------
// One result line, with the comparison to the ruling's prediction printed from the comparison.
// ---------------------------------------------------------------------------------------------

fn report(
    way: &str,
    file: &str,
    a: &Area,
    setting: &str,
    variant: &str,
    got: &Result<Vec<i64>, String>,
    rows: &[Row],
) {
    let nan_ids: Vec<i64> = rows.iter().filter(|r| is_nan_row(r)).map(|r| r.id).collect();
    match got {
        Err(e) => println!(
            "RESULT way={way} file={file} area={} setting={setting} variant={variant} RUN FAILED: {e}",
            a.name
        ),
        Ok(ids) => {
            let nan_del: Vec<i64> = nan_ids.iter().copied().filter(|i| ids.contains(i)).collect();
            let sound_exp: Vec<i64> = rows
                .iter()
                .filter(|r| !is_nan_row(r) && meets(&r.b, &a.b))
                .map(|r| r.id)
                .collect();
            let sound_del: Vec<i64> = ids.iter().copied().filter(|i| !nan_ids.contains(i)).collect();
            let predicted: Vec<i64> = if a.w_nan && setting == "none" {
                nan_ids.clone()
            } else {
                vec![]
            };
            let m = nan_del == predicted;
            TOTAL.fetch_add(1, AtomicOrdering::SeqCst);
            if m {
                MATCHED.fetch_add(1, AtomicOrdering::SeqCst);
            }
            println!(
                "RESULT way={way} file={file} area={} setting={setting} variant={variant} delivered={ids:?} nan_rows={nan_ids:?} nan_delivered={nan_del:?} sound_expected={sound_exp:?} sound_equal={} w_predicts_nan_delivered={predicted:?} match={}",
                a.name,
                if sound_del == sound_exp { "yes" } else { "no" },
                if m { "yes" } else { "no" }
            );
        }
    }
}

// ---------------------------------------------------------------------------------------------
// The engine's own stream (copied from the tests-only commit's file).
// ---------------------------------------------------------------------------------------------

fn until_idle(ds: &Dataset) {
    let deadline = Instant::now() + Duration::from_secs(60);
    while ds.connections().active_leases() != 0 {
        assert!(
            Instant::now() < deadline,
            "timed out waiting for the producer's lease"
        );
        std::thread::sleep(Duration::from_millis(2));
    }
}

fn drain(ds: &Dataset, q: &ViewportQuery) -> Result<Vec<i64>, String> {
    let mut stream = ds
        .stream_with_cancel(q, CancelToken::new())
        .map_err(|e| format!("stream refused: {e}"))?;
    let mut ids = Vec::new();
    let mut buf = Vec::new();
    let mut result = Ok(());
    while let Some(info) = stream.next_into(&mut buf) {
        if let Err(e) = info {
            result = Err(format!("terminal error: {e}"));
            break;
        }
        let reader =
            arrow::ipc::reader::StreamReader::try_new(std::io::Cursor::new(&buf), None).unwrap();
        for batch in reader {
            let batch = batch.unwrap();
            let col = batch
                .column_by_name(ID_COLUMN)
                .unwrap()
                .as_any()
                .downcast_ref::<UInt64Array>()
                .unwrap();
            ids.extend((0..batch.num_rows()).map(|r| col.value(r) as i64));
        }
        buf.clear();
    }
    drop(stream);
    until_idle(ds);
    result?;
    ids.sort();
    Ok(ids)
}

// ---------------------------------------------------------------------------------------------
// Way 1 and way 2.
// ---------------------------------------------------------------------------------------------

fn way1(
    file: &str,
    ds: &Dataset,
    rows: &[Row],
    areas: &[Area],
    seen: &mut HashMap<(String, String), Result<Vec<i64>, String>>,
) {
    for a in areas {
        let q = ViewportQuery::viewport(a.b, ds.crs().identifier().to_string());
        let got = drain(ds, &q);
        report("1", file, a, "none", "engine stream", &got, rows);
        seen.insert((file.to_string(), a.name.to_string()), got);
    }
}

fn way2(path: &Path, rows: &[Row], a1: &Area) {
    let ds = Dataset::open(path).expect("the file opens");
    for stream in ["stream 1 (pays the check)", "stream 2 (finds the fact)"] {
        let mut q = ViewportQuery::viewport(a1.b, ds.crs().identifier().to_string());
        q = q.with_filter(AdmittedPredicate::admit("f > 0", &ds).expect("admitted"));
        let got = drain(&ds, &q);
        report("2", "X", a1, "none", &format!("engine stream, f > 0, {stream}"), &got, rows);
    }
}

// ---------------------------------------------------------------------------------------------
// Way 3: the statement outside the engine's stream. Plan readers copied from the probe of
// 2026-12-19 (as its report gives them).
// ---------------------------------------------------------------------------------------------

fn has_token(text: &str, tok: &str) -> bool {
    text.split(|c: char| !(c.is_alphanumeric() || c == '_'))
        .any(|t| t == tok)
}

const SCAN_KEYS: [&str; 4] = ["READ_PARQUET", "PARQUET_SCAN", "TABLE_SCAN", "SEQ_SCAN"];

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

fn run_text(conn: &Connection, sql: &str, ps: &[&dyn ToSql]) -> Result<String, String> {
    let mut stmt = conn.prepare(sql).map_err(|e| e.to_string())?;
    let rows = stmt
        .query_map(ps, |r| {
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

fn run_ids(conn: &Connection, sql: &str, ps: &[&dyn ToSql]) -> Result<Vec<i64>, String> {
    let mut stmt = conn.prepare(sql).map_err(|e| e.to_string())?;
    let rows = stmt
        .query_map(ps, |r| {
            r.get::<_, i64>(0)
                .or_else(|_| r.get::<_, u64>(0).map(|x| x as i64))
        })
        .map_err(|e| e.to_string())?;
    let mut v = vec![];
    for r in rows {
        v.push(r.map_err(|e| e.to_string())?);
    }
    v.sort();
    Ok(v)
}

fn print_setting(conn: &Connection, label: &str) {
    match conn.query_row(
        "SELECT current_setting('disabled_optimizers')",
        params![],
        |r| r.get::<_, String>(0),
    ) {
        Ok(v) => println!("CURRENT_SETTING {label}: {v:?}"),
        Err(e) => println!("CURRENT_SETTING {label}: query FAILED: {e}"),
    }
}

fn yn(b: bool) -> &'static str {
    if b {
        "yes"
    } else {
        "no"
    }
}

fn way3(
    file: &str,
    path: &Path,
    ds: &Dataset,
    rows: &[Row],
    areas: &[Area],
    seen: &HashMap<(String, String), Result<Vec<i64>, String>>,
) {
    let conn = configured_connection().expect("a connection");
    print_setting(&conn, &format!("file={file} at connection start"));
    let cov = ds.covering().expect("a covering").clone();
    let source_column = ds.identity().source().source_column().to_string();
    let geom = ds.geometry_column().to_string();
    let cov_firsts: Vec<String> = [&cov.xmin, &cov.ymin, &cov.xmax, &cov.ymax]
        .iter()
        .map(|p| p.0[0].clone())
        .collect();
    let attrs: Vec<String> = ds
        .file_schema()
        .fields()
        .iter()
        .map(|f| f.name().clone())
        .filter(|n| *n != source_column && *n != geom && !cov_firsts.contains(n))
        .collect();
    println!("WAY3 file={file} attributes in the projection: {attrs:?}");
    let mut proj = format!("\"{source_column}\" AS \"id\", \"{geom}\"");
    for a in &attrs {
        proj.push_str(&format!(", \"{a}\""));
    }
    let p = sql_path(path);
    let d = |v: f64| format!("{v:?}::DOUBLE");
    for a in areas {
        let literal = format!(
            "SELECT {proj} FROM read_parquet('{p}', hive_partitioning = 0) WHERE {} <= {} AND {} >= {} AND {} <= {} AND {} >= {}",
            cov.xmin.to_sql(),
            d(a.b.xmax),
            cov.xmax.to_sql(),
            d(a.b.xmin),
            cov.ymin.to_sql(),
            d(a.b.ymax),
            cov.ymax.to_sql(),
            d(a.b.ymin)
        );
        let bound = format!(
            "SELECT {proj} FROM read_parquet(?, hive_partitioning = 0) WHERE {} <= ? AND {} >= ? AND {} <= ? AND {} >= ?",
            cov.xmin.to_sql(),
            cov.xmax.to_sql(),
            cov.ymin.to_sql(),
            cov.ymax.to_sql()
        );
        // Parameter order as `produce` pushes them: path, view.xmax, view.xmin, view.ymax, view.ymin.
        let (xmax, xmin, ymax, ymin) = (a.b.xmax, a.b.xmin, a.b.ymax, a.b.ymin);
        let bound_params: Vec<&dyn ToSql> = vec![&p, &xmax, &xmin, &ymax, &ymin];
        for setting in [None, Some("statistics_propagation")] {
            let sname = setting.unwrap_or("none");
            println!("CASE way=3 file={file} area={} setting={sname}", a.name);
            println!("CASE SQL-LITERAL (edges as literals): {literal}");
            println!(
                "CASE SQL-BOUND (edges and path bound, in this order: path, {:?}, {:?}, {:?}, {:?}): {bound}",
                xmax, xmin, ymax, ymin
            );
            if let Some(s) = setting {
                match conn.execute_batch(&format!("SET disabled_optimizers = '{s}'")) {
                    Ok(_) => println!("SET disabled_optimizers = '{s}' -> ok"),
                    Err(e) => println!("SET disabled_optimizers = '{s}' -> FAILED: {e}"),
                }
                print_setting(&conn, &format!("file={file} area={} after SET", a.name));
            }
            let explain = run_text(&conn, &format!("EXPLAIN {literal}"), &[]);
            let analyze = run_text(&conn, &format!("EXPLAIN ANALYZE {literal}"), &[]);
            let (mut fop, mut sfil, mut empty) = (false, false, false);
            match &explain {
                Ok(t) => {
                    println!(
                        "PLAN-EXPLAIN-BEGIN file={file} area={} setting={sname}\n{t}PLAN-EXPLAIN-END",
                        a.name
                    );
                    fop = has_token(t, "FILTER");
                    empty = has_token(t, "EMPTY_RESULT");
                    let sb = scan_box(t);
                    sfil = sb
                        .as_ref()
                        .map(|l| l.iter().any(|x| x.contains("Filters")))
                        .unwrap_or(false);
                    println!("SCANBOX-EXPLAIN {:?}", sb);
                }
                Err(e) => println!("EXPLAIN FAILED: {e}"),
            }
            let mut srows = "not run".to_string();
            match &analyze {
                Ok(t) => {
                    println!(
                        "PLAN-ANALYZE-BEGIN file={file} area={} setting={sname}\n{t}PLAN-ANALYZE-END",
                        a.name
                    );
                    srows = scan_rows(t);
                    println!("SCANBOX-ANALYZE {:?}", scan_box(t));
                }
                Err(e) => println!("EXPLAIN ANALYZE FAILED: {e}"),
            }
            println!(
                "PLAN file={file} area={} setting={sname} | FILTER operator={} | filter in scan={} | empty result={} | scan rows={srows} of {} file rows",
                a.name,
                yn(fop),
                yn(sfil),
                yn(empty),
                rows.len()
            );
            let got = run_ids(&conn, &literal, &[]);
            report("3", file, a, sname, "statement, edges as literals", &got, rows);
            if sname == "none" {
                match seen.get(&(file.to_string(), a.name.to_string())) {
                    Some(w1) => println!(
                        "COMPARE file={file} area={} way-3 literal ids equal way-1 stream ids: {}",
                        a.name,
                        if *w1 == got { "yes" } else { "no" }
                    ),
                    None => println!(
                        "COMPARE file={file} area={} no way-1 stream result for this file",
                        a.name
                    ),
                }
            }
            // The bound copy: ids, and EXPLAIN, labelled.
            match run_text(&conn, &format!("EXPLAIN {bound}"), bound_params.as_slice()) {
                Ok(t) => println!(
                    "PLAN-EXPLAIN-BOUND-BEGIN file={file} area={} setting={sname}\n{t}PLAN-EXPLAIN-BOUND-END",
                    a.name
                ),
                Err(e) => println!("EXPLAIN BOUND FAILED: {e}"),
            }
            let got_b = run_ids(&conn, &bound, bound_params.as_slice());
            report("3", file, a, sname, "statement, edges bound", &got_b, rows);
            if setting.is_some() {
                match conn.execute_batch("RESET disabled_optimizers") {
                    Ok(_) => println!("RESET disabled_optimizers -> ok"),
                    Err(e) => println!("RESET disabled_optimizers -> FAILED: {e}"),
                }
                print_setting(&conn, &format!("file={file} area={} after RESET", a.name));
            }
        }
    }
}

// ---------------------------------------------------------------------------------------------
// The test.
// ---------------------------------------------------------------------------------------------

#[test]
fn nan_box_area_trial_probe_engine() {
    let dir = files_dir();
    std::fs::create_dir_all(&dir).unwrap();
    let (px, py, pk) = (
        dir.join("file-x.parquet"),
        dir.join("file-y.parquet"),
        dir.join("file-k.parquet"),
    );
    let has_parquet = std::fs::read_dir(&dir)
        .unwrap()
        .filter_map(|e| e.ok())
        .any(|e| e.path().extension().map(|x| x == "parquet").unwrap_or(false));
    if has_parquet {
        println!("FILES: the folder holds .parquet files; they are read as they are");
    } else {
        println!("FILES: the folder holds no .parquet file; writing X, Y and K");
        write_file(&px, &smallest_groups(Axis::X));
        write_file(&py, &smallest_groups(Axis::Y));
        write_k(&pk);
    }

    let mut seen: HashMap<(String, String), Result<Vec<i64>, String>> = HashMap::new();
    let mut opened: Vec<(&str, PathBuf, Dataset, Vec<Row>, Vec<Area>)> = vec![];
    for (tag, path, areas) in [
        ("X", px.clone(), areas_x()),
        ("Y", py.clone(), areas_y()),
        ("K", pk.clone(), areas_k()),
    ] {
        println!("==== FILE {tag}");
        let ds = Dataset::open(&path).expect("the file opens");
        let rows = read_rows(&path, &ds);
        describe(tag, &path, &ds, &rows);
        print_areas(tag, &rows, &areas);
        opened.push((tag, path, ds, rows, areas));
    }

    for (tag, _path, ds, rows, areas) in opened.iter() {
        if *tag == "X" || *tag == "Y" {
            println!("==== WAY 1 file {tag}");
            guarded(&format!("way 1 file {tag}"), || {
                way1(tag, ds, rows, areas, &mut seen)
            });
        }
    }
    {
        let (_, path, _, rows, areas) = &opened[0];
        println!("==== WAY 2 file X");
        guarded("way 2", || way2(path, rows, &areas[0]));
    }
    for (tag, path, ds, rows, areas) in opened.iter() {
        println!("==== WAY 3 file {tag}");
        guarded(&format!("way 3 file {tag}"), || {
            way3(tag, path, ds, rows, areas, &seen)
        });
    }
    println!(
        "SUMMARY comparisons against the ruling's prediction (NaN rows delivered): {} matched of {}",
        MATCHED.load(AtomicOrdering::SeqCst),
        TOTAL.load(AtomicOrdering::SeqCst)
    );
}
```

### Kernel probe, whole
```rust
// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 <user> and the Spatial IDE contributors

//! THROWAWAY PROBE (untracked; observe-and-record only; asserts nothing about what comes back).
//!
//! Item 90's trial run (ADV-2026-12-20-07 item 4), kernel side: ways 4 and 5 over file K, which the
//! engine probe wrote into the folder named by the environment variable I90TRIAL_FILES (this probe
//! only reads it; it writes nothing there).
//!
//! - way 4: `SkpHost::viewport_query` and the data plane's source, as K1 does, for k1, k3 and k4;
//! - way 5: `publish_unguarded` with the query a Current view gives, as K2 does, for k1, k3 and k4.

mod watch_support;

use std::io::Cursor;
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicUsize, Ordering as AtomicOrdering};
use std::sync::Arc;

use arrow::array::UInt64Array;
use spatial_data_plane::transport::{OpenRequest, SourceFactory};
use spatial_engine::fixture::{E_LO, N_LO};
use spatial_engine::{Bbox as EngineBbox, CancelToken, Dataset, ViewportQuery};
use spatial_kernel::bundle;
use spatial_kernel::publish::{
    publish_unguarded, CorrespondingSource, CorrespondingSourceKind, PublishRequest, ViewerAsset,
    ViewerAssets, ViewerLicenseInput,
};
use spatial_kernel::skp::{session_end_channel, SkpHost, StreamRegistry};
use spatial_kernel::{Catalog, EngineSourceFactory, OPERATION};
use spatial_skp::v0::{Bbox, DatasetHandle, HexF64, ViewportQueryRequest, SKP_VERSION};

const NAN: f64 = f64::NAN;
const NAN_IDS: [u64; 2] = [3, 15];

static TOTAL: AtomicUsize = AtomicUsize::new(0);
static MATCHED: AtomicUsize = AtomicUsize::new(0);

struct Area {
    name: &'static str,
    /// Offsets from the fixture's origin: xlo, ylo, xhi, yhi.
    off: [f64; 4],
    /// The ruling's W prediction: both NaN rows delivered or carried.
    w_nan: bool,
}

fn areas() -> Vec<Area> {
    vec![
        Area { name: "k1", off: [0.0, 0.0, 400.0, 20.0], w_nan: true },
        Area { name: "k3", off: [0.0, 0.0, 50.0, 20.0], w_nan: false },
        Area { name: "k4", off: [300.0, 0.0, 350.0, 20.0], w_nan: false },
    ]
}

/// The area in the dataset's CRS, in the order of the tests-only commit's `area()`.
fn area_of(a: &Area) -> [f64; 4] {
    [E_LO + a.off[0], N_LO + a.off[1], E_LO + a.off[2], N_LO + a.off[3]]
}

/// File K's rows as the fixture writer stores them: the offsets the kernel test file lists, one
/// metre square at y offset 10, stored bounds equal to the square, NaN as the stored smallest x of
/// ids 3 and 15.
fn k_rows() -> Vec<(i64, [f64; 4])> {
    let offsets = [
        10.0, 20.0, 30.0, 500.0, 110.0, 120.0, 130.0, 140.0, 210.0, 220.0, 230.0, 240.0, 310.0,
        320.0, 330.0, 600.0,
    ];
    offsets
        .iter()
        .enumerate()
        .map(|(i, off)| {
            let (x, y) = (E_LO + off, N_LO + 10.0);
            let mut b = [x, y, x + 1.0, y + 1.0];
            if NAN_IDS.contains(&(i as u64)) {
                b[0] = NAN;
            }
            (i as i64, b)
        })
        .collect()
}

/// DuckDB's ordering (NaN above every number, equal to NaN), as the tests-only commit's model has it.
fn le(x: f64, y: f64) -> bool {
    match (x.is_nan(), y.is_nan()) {
        (true, true) => true,
        (true, false) => false,
        (false, true) => true,
        _ => x <= y,
    }
}
fn ge(x: f64, y: f64) -> bool {
    match (x.is_nan(), y.is_nan()) {
        (true, true) => true,
        (true, false) => true,
        (false, true) => false,
        _ => x >= y,
    }
}
fn meets(b: &[f64; 4], a: &[f64; 4]) -> bool {
    le(b[0], a[2]) && ge(b[2], a[0]) && le(b[1], a[3]) && ge(b[3], a[1])
}

fn report(way: &str, a: &Area, variant: &str, got: &Result<Vec<i64>, String>) {
    let rows = k_rows();
    let area = area_of(a);
    let nan_ids: Vec<i64> = NAN_IDS.iter().map(|i| *i as i64).collect();
    match got {
        Err(e) => println!(
            "RESULT way={way} file=K area={} setting=none variant={variant} RUN FAILED: {e}",
            a.name
        ),
        Ok(ids) => {
            let nan_del: Vec<i64> = nan_ids.iter().copied().filter(|i| ids.contains(i)).collect();
            let sound_exp: Vec<i64> = rows
                .iter()
                .filter(|(id, b)| !nan_ids.contains(id) && meets(b, &area))
                .map(|(id, _)| *id)
                .collect();
            let sound_del: Vec<i64> = ids.iter().copied().filter(|i| !nan_ids.contains(i)).collect();
            let predicted: Vec<i64> = if a.w_nan { nan_ids.clone() } else { vec![] };
            let m = nan_del == predicted;
            TOTAL.fetch_add(1, AtomicOrdering::SeqCst);
            if m {
                MATCHED.fetch_add(1, AtomicOrdering::SeqCst);
            }
            println!(
                "RESULT way={way} file=K area={} setting=none variant={variant} delivered={ids:?} nan_rows={nan_ids:?} nan_delivered={nan_del:?} sound_expected={sound_exp:?} sound_equal={} w_predicts_nan_delivered={predicted:?} match={}",
                a.name,
                if sound_del == sound_exp { "yes" } else { "no" },
                if m { "yes" } else { "no" }
            );
        }
    }
}

fn guarded<T, F: FnOnce() -> T>(label: &str, f: F) -> Result<T, String> {
    match std::panic::catch_unwind(std::panic::AssertUnwindSafe(f)) {
        Ok(v) => Ok(v),
        Err(p) => {
            let m = p
                .downcast_ref::<String>()
                .cloned()
                .or_else(|| p.downcast_ref::<&str>().map(|s| s.to_string()))
                .unwrap_or_default();
            println!("PANIC in {label}: {m}");
            Err(format!("panic: {m}"))
        }
    }
}

fn workspace(name: &str) -> PathBuf {
    let d = std::env::temp_dir()
        .join("spatial-kernel-nan-box-area-trial")
        .join(name);
    let _ = std::fs::remove_dir_all(&d);
    std::fs::create_dir_all(&d).unwrap();
    d
}

// ---------------------------------------------------------------------------------------------
// Way 4: copied from the tests-only commit's `delivered_ids` (kernel/tests/nan_box_area_rows_skp.rs).
// ---------------------------------------------------------------------------------------------

fn delivered_ids(path: &Path, area: [f64; 4]) -> Vec<u64> {
    let handle = DatasetHandle::mint();
    let catalog = Arc::new(Catalog::new());
    catalog
        .open(handle.as_str(), path, None)
        .expect("open dataset");
    let tickets = StreamRegistry::new();
    let host = SkpHost::new(
        catalog.clone(),
        tickets.clone(),
        watch_support::no_watch_arm(),
        session_end_channel().0,
    );
    host.generations()
        .mint_for_open(handle.as_str(), spatial_skp::v0::SessionRef::mint());
    let ticket = host
        .viewport_query(ViewportQueryRequest {
            skp: SKP_VERSION.to_string(),
            dataset: handle,
            bbox: Some(Bbox {
                xmin: HexF64(area[0]),
                ymin: HexF64(area[1]),
                xmax: HexF64(area[2]),
                ymax: HexF64(area[3]),
            }),
            bbox_crs: Some("EPSG:2056".to_string()),
            limit: None,
            filter: None,
            columns: None,
        })
        .expect("viewport_query mints a ticket for an area");

    let factory = EngineSourceFactory::ticket_only(catalog, tickets, host.generations());
    let (mut source, _cancel) = factory
        .create(&OpenRequest {
            operation: OPERATION.to_string(),
            params: ticket.stream.as_str().as_bytes().to_vec(),
        })
        .expect("the ticket redeems into a source");

    let mut ids: Vec<u64> = Vec::new();
    let mut buf = Vec::new();
    while let Some(item) = source.next_into(&mut buf) {
        if let Err(detail) = item {
            panic!("the data plane received a terminal error: {detail}");
        }
        let reader = arrow::ipc::reader::StreamReader::try_new(Cursor::new(&buf), None)
            .expect("each buffer is an Arrow IPC stream");
        for batch in reader {
            let batch = batch.expect("decode batch");
            let col = batch
                .column_by_name("id")
                .expect("batch has id")
                .as_any()
                .downcast_ref::<UInt64Array>()
                .expect("id arrives as UInt64");
            ids.extend(col.values().iter().copied());
        }
        buf.clear();
    }
    ids.sort();
    ids
}

// ---------------------------------------------------------------------------------------------
// Way 5: copied from the tests-only commit's K2 export code.
// ---------------------------------------------------------------------------------------------

const STYLE: &str = r##"{
  "style_version": 1,
  "layer": {
    "geometry": "polygon",
    "fill_color": {"match": {
      "column": "zone",
      "cases": [{"when": "residential", "then": "#aa3333"},
                {"when": "industrial",  "then": "#333388"}],
      "on_null": "#888888",
      "on_unmatched": "#cccccc"}},
    "fill_opacity": {"literal": 0.8},
    "outline_color": {"literal": "#202020"},
    "outline_width": {"literal": 1.0}
  }
}"##;

fn viewer() -> ViewerAssets {
    ViewerAssets::new(vec![
        ViewerAsset {
            path: "index.html".into(),
            bytes: b"<!doctype html><title>t</title>".to_vec(),
        },
        ViewerAsset {
            path: "app.js".into(),
            bytes: b"export const ok = 1;\n".to_vec(),
        },
        ViewerAsset {
            path: "NOTICE.txt".into(),
            bytes: b"stub notice\n".to_vec(),
        },
    ])
    .unwrap()
}

fn fixed_finish() -> String {
    "2026-08-06T09:00:01Z".to_string()
}
static FIXED_FINISH: fn() -> String = fixed_finish;

fn export(path: &Path, dir: &Path, query: ViewportQuery) -> (usize, serde_json::Value, Vec<u64>) {
    let ds = Dataset::open(path).expect("the fixture opens");
    ds.pin_content(&CancelToken::new()).expect("pin");
    let v = viewer();
    let dest = dir.join("bundle");
    let out = publish_unguarded(
        &PublishRequest {
            dataset: &ds,
            dataset_name: "boxes",
            query,
            attributes: vec!["zone".into()],
            style_source: STYLE,
            viewer: &v,
            viewer_license: ViewerLicenseInput {
                program: "Spatial IDE bundle viewer".into(),
                copyright: "Copyright (C) 2026 <user> and the Spatial IDE contributors"
                    .into(),
                license: "AGPL-3.0-or-later".into(),
                notice_path: "NOTICE.txt".into(),
                corresponding_source: CorrespondingSource {
                    kind: CorrespondingSourceKind::Url,
                    at: "https://example.invalid/spatial-ide".into(),
                },
            },
            license: None,
            destination: dest.clone(),
            started_at: "2026-08-06T09:00:00Z".into(),
            finished_at: &FIXED_FINISH,
        },
        &CancelToken::new(),
        None,
    )
    .expect("the export publishes");
    let manifest: serde_json::Value = serde_json::from_slice(
        &std::fs::read(dest.join(bundle::MANIFEST_PATH)).expect("read the manifest"),
    )
    .expect("the manifest is JSON");
    let mut ids = Vec::new();
    for i in 0..out.partitions {
        let bytes = std::fs::read(dest.join(bundle::partition_path(i))).expect("read a partition");
        for batch in arrow::ipc::reader::StreamReader::try_new(Cursor::new(&bytes), None)
            .expect("a partition is an Arrow IPC stream")
        {
            let batch = batch.expect("decode partition batch");
            let col = batch
                .column(0)
                .as_any()
                .downcast_ref::<UInt64Array>()
                .expect("id is UInt64");
            ids.extend(col.values().iter().copied());
        }
    }
    ids.sort();
    (out.rows as usize, manifest, ids)
}

#[test]
fn nan_box_area_trial_probe_kernel() {
    let dir = PathBuf::from(
        std::env::var("I90TRIAL_FILES").expect("I90TRIAL_FILES must name the folder"),
    );
    let path = dir.join("file-k.parquet");
    let size = std::fs::metadata(&path).expect("file K is there").len();
    println!("FILE K path={} size={size}", path.display());
    for a in areas() {
        println!(
            "AREA file=K {} = {:?} (offsets {:?}); ruling's W predicts NaN rows delivered: {}",
            a.name,
            area_of(&a),
            a.off,
            if a.w_nan { "yes" } else { "no" }
        );
    }

    println!("==== WAY 4 file K (viewport_query, as K1)");
    for a in areas() {
        let got = guarded(&format!("way 4 {}", a.name), || {
            delivered_ids(&path, area_of(&a))
                .into_iter()
                .map(|i| i as i64)
                .collect::<Vec<i64>>()
        });
        report("4", &a, "viewport_query and the data plane's source", &got);
    }

    println!("==== WAY 5 file K (publish_unguarded, a Current view, as K2)");
    for a in areas() {
        let d = workspace(&format!("w5-{}", a.name));
        let ar = area_of(&a);
        let res = guarded(&format!("way 5 {}", a.name), || {
            let query = ViewportQuery {
                bbox: Some(EngineBbox {
                    xmin: ar[0],
                    ymin: ar[1],
                    xmax: ar[2],
                    ymax: ar[3],
                }),
                bbox_crs: None,
                limit: None,
                filter: None,
            };
            export(&path, &d, query)
        });
        match res {
            Ok((rows, manifest, ids)) => {
                println!(
                    "EXPORT area={} rows={rows} operation filter kind={:?}",
                    a.name,
                    manifest["operation"]["filter"]["kind"].as_str()
                );
                report(
                    "5",
                    &a,
                    "publish_unguarded, Current view",
                    &Ok(ids.into_iter().map(|i| i as i64).collect()),
                );
            }
            Err(e) => report("5", &a, "publish_unguarded, Current view", &Err(e)),
        }
    }
    println!(
        "SUMMARY comparisons against the ruling's prediction (NaN rows delivered or carried): {} matched of {}",
        MATCHED.load(AtomicOrdering::SeqCst),
        TOTAL.load(AtomicOrdering::SeqCst)
    );
}
```

## 3. Files X, Y and K
Folder: D:/wt-data/i90trial-1220/files. The engine probe wrote all three (the log's first line reads "FILES: the folder holds no .parquet file; writing X, Y and K"). The kernel probe only read K.
- X: path D:/wt-data/i90trial-1220/files/file-x.parquet, size 9808, sha256 d0a6640db210f086a93dd1cb056c0687065a82fd5149d0442d559fb2d6b3a59c, 4 row groups, 18 rows.
- Y: path D:/wt-data/i90trial-1220/files/file-y.parquet, size 9808, sha256 560dec1e97f4df5323314584e9d09004aa696134e8670eab7987bd611dd3bc2c, 4 row groups, 18 rows.
- K: path D:/wt-data/i90trial-1220/files/file-k.parquet, size 10414, sha256 da8d7cb6de9fcea4fe2787c2c814fbf1fae72283fba8a29b53c5ef9416a89f85, 4 row groups, 16 rows.

K's sha256 in both runs:
- The engine run printed it in the line "FILE K path=... size=10414 sha256=da8d7cb6de...".
- The kernel probe has no hash crate, so I hashed K by sha256sum before and after the kernel run (p-06-k-sha-before.txt, p-08-k-sha-after.txt). Both gave da8d7cb6de9fcea4fe2787c2c814fbf1fae72283fba8a29b53c5ef9416a89f85. All three are equal.

Row groups with the stored smallest and largest value of the four box columns, verbatim from p-05-engine-run.log. The writer leaves NaN out of the statistics.
```
FILE X group 0 rows=4
FILE X group 0 column xmin (bbox.xmin): smallest=2600010.0 largest=2600040.0 null_count=Some(0)
FILE X group 0 column ymin (bbox.ymin): smallest=1200010.0 largest=1200050.0 null_count=Some(0)
FILE X group 0 column xmax (bbox.xmax): smallest=2600010.0 largest=2600040.0 null_count=Some(0)
FILE X group 0 column ymax (bbox.ymax): smallest=1200010.0 largest=1200050.0 null_count=Some(0)
FILE X group 1 rows=5
FILE X group 1 column xmin (bbox.xmin): smallest=2600110.0 largest=2600140.0 null_count=Some(0)
FILE X group 1 column ymin (bbox.ymin): smallest=1200010.0 largest=1200050.0 null_count=Some(0)
FILE X group 1 column xmax (bbox.xmax): smallest=2600110.0 largest=2600600.0 null_count=Some(0)
FILE X group 1 column ymax (bbox.ymax): smallest=1200010.0 largest=1200050.0 null_count=Some(0)
FILE X group 2 rows=4
FILE X group 2 column xmin (bbox.xmin): smallest=2600210.0 largest=2600240.0 null_count=Some(0)
FILE X group 2 column ymin (bbox.ymin): smallest=1200010.0 largest=1200050.0 null_count=Some(0)
FILE X group 2 column xmax (bbox.xmax): smallest=2600210.0 largest=2600240.0 null_count=Some(0)
FILE X group 2 column ymax (bbox.ymax): smallest=1200010.0 largest=1200050.0 null_count=Some(0)
FILE X group 3 rows=5
FILE X group 3 column xmin (bbox.xmin): smallest=2600310.0 largest=2600340.0 null_count=Some(0)
FILE X group 3 column ymin (bbox.ymin): smallest=1200010.0 largest=1200050.0 null_count=Some(0)
FILE X group 3 column xmax (bbox.xmax): smallest=2600310.0 largest=2600700.0 null_count=Some(0)
FILE X group 3 column ymax (bbox.ymax): smallest=1200010.0 largest=1200050.0 null_count=Some(0)
FILE Y group 0 rows=4
FILE Y group 0 column xmin (bbox.xmin): smallest=2600010.0 largest=2600050.0 null_count=Some(0)
FILE Y group 0 column ymin (bbox.ymin): smallest=1200010.0 largest=1200040.0 null_count=Some(0)
FILE Y group 0 column xmax (bbox.xmax): smallest=2600010.0 largest=2600050.0 null_count=Some(0)
FILE Y group 0 column ymax (bbox.ymax): smallest=1200010.0 largest=1200040.0 null_count=Some(0)
FILE Y group 1 rows=5
FILE Y group 1 column xmin (bbox.xmin): smallest=2600010.0 largest=2600050.0 null_count=Some(0)
FILE Y group 1 column ymin (bbox.ymin): smallest=1200110.0 largest=1200140.0 null_count=Some(0)
FILE Y group 1 column xmax (bbox.xmax): smallest=2600010.0 largest=2600050.0 null_count=Some(0)
FILE Y group 1 column ymax (bbox.ymax): smallest=1200110.0 largest=1200600.0 null_count=Some(0)
FILE Y group 2 rows=4
FILE Y group 2 column xmin (bbox.xmin): smallest=2600010.0 largest=2600050.0 null_count=Some(0)
FILE Y group 2 column ymin (bbox.ymin): smallest=1200210.0 largest=1200240.0 null_count=Some(0)
FILE Y group 2 column xmax (bbox.xmax): smallest=2600010.0 largest=2600050.0 null_count=Some(0)
FILE Y group 2 column ymax (bbox.ymax): smallest=1200210.0 largest=1200240.0 null_count=Some(0)
FILE Y group 3 rows=5
FILE Y group 3 column xmin (bbox.xmin): smallest=2600010.0 largest=2600050.0 null_count=Some(0)
FILE Y group 3 column ymin (bbox.ymin): smallest=1200310.0 largest=1200340.0 null_count=Some(0)
FILE Y group 3 column xmax (bbox.xmax): smallest=2600010.0 largest=2600050.0 null_count=Some(0)
FILE Y group 3 column ymax (bbox.ymax): smallest=1200310.0 largest=1200700.0 null_count=Some(0)
FILE K group 0 rows=4
FILE K group 0 column xmin (bbox.xmin): smallest=2600010.0 largest=2600030.0 null_count=Some(0)
FILE K group 0 column ymin (bbox.ymin): smallest=1200010.0 largest=1200010.0 null_count=Some(0)
FILE K group 0 column xmax (bbox.xmax): smallest=2600011.0 largest=2600501.0 null_count=Some(0)
FILE K group 0 column ymax (bbox.ymax): smallest=1200011.0 largest=1200011.0 null_count=Some(0)
FILE K group 1 rows=4
FILE K group 1 column xmin (bbox.xmin): smallest=2600110.0 largest=2600140.0 null_count=Some(0)
FILE K group 1 column ymin (bbox.ymin): smallest=1200010.0 largest=1200010.0 null_count=Some(0)
FILE K group 1 column xmax (bbox.xmax): smallest=2600111.0 largest=2600141.0 null_count=Some(0)
FILE K group 1 column ymax (bbox.ymax): smallest=1200011.0 largest=1200011.0 null_count=Some(0)
FILE K group 2 rows=4
FILE K group 2 column xmin (bbox.xmin): smallest=2600210.0 largest=2600240.0 null_count=Some(0)
FILE K group 2 column ymin (bbox.ymin): smallest=1200010.0 largest=1200010.0 null_count=Some(0)
FILE K group 2 column xmax (bbox.xmax): smallest=2600211.0 largest=2600241.0 null_count=Some(0)
FILE K group 2 column ymax (bbox.ymax): smallest=1200011.0 largest=1200011.0 null_count=Some(0)
FILE K group 3 rows=4
FILE K group 3 column xmin (bbox.xmin): smallest=2600310.0 largest=2600330.0 null_count=Some(0)
FILE K group 3 column ymin (bbox.ymin): smallest=1200010.0 largest=1200010.0 null_count=Some(0)
FILE K group 3 column xmax (bbox.xmax): smallest=2600311.0 largest=2600601.0 null_count=Some(0)
FILE K group 3 column ymax (bbox.ymax): smallest=1200011.0 largest=1200011.0 null_count=Some(0)
```
The rows holding NaN, read back from the files, verbatim:
```
FILE X ROW id=9 group=1 xmin=NaN ymin=1200010.0 xmax=2600600.0 ymax=1200010.0  <- holds NaN
FILE X ROW id=18 group=3 xmin=NaN ymin=1200010.0 xmax=2600700.0 ymax=1200010.0  <- holds NaN
FILE Y ROW id=9 group=1 xmin=2600010.0 ymin=NaN xmax=2600010.0 ymax=1200600.0  <- holds NaN
FILE Y ROW id=18 group=3 xmin=2600010.0 ymin=NaN xmax=2600010.0 ymax=1200700.0  <- holds NaN
FILE K ROW id=3 group=0 xmin=NaN ymin=1200010.0 xmax=2600501.0 ymax=1200011.0  <- holds NaN
FILE K ROW id=15 group=3 xmin=NaN ymin=1200010.0 xmax=2600601.0 ymax=1200011.0  <- holds NaN
```
The file's other rows are in the log. The files hold 18, 18 and 16 rows, not the 20 my reading of the ruling suggested; the group sizes are 4, 5, 4, 5 for X and Y.

The areas, with the ruling's W prediction and W's rule computed from each file's stored values (NaN left out), as printed. For every area the two agree: yes for a1, a5, b1 and k1, and no for the rest.
```
AREA file=X a1 = [2600000.0, 1200000.0, 2600400.0, 1200060.0]  ruling's W predicts NaN rows delivered with no setting: yes  W's rule read from the file's stored values: yes
AREA file=X a2 = [2600100.0, 1200000.0, 2600150.0, 1200060.0]  ruling's W predicts NaN rows delivered with no setting: no  W's rule read from the file's stored values: no
AREA file=X a3 = [2600300.0, 1200000.0, 2600350.0, 1200060.0]  ruling's W predicts NaN rows delivered with no setting: no  W's rule read from the file's stored values: no
AREA file=X a4 = [2600330.0, 1200000.0, 2600400.0, 1200020.0]  ruling's W predicts NaN rows delivered with no setting: no  W's rule read from the file's stored values: no
AREA file=X a5 = [2600000.0, 1200000.0, 2600650.0, 1200060.0]  ruling's W predicts NaN rows delivered with no setting: yes  W's rule read from the file's stored values: yes
AREA file=X a6 = [2600590.0, 1200000.0, 2600610.0, 1200020.0]  ruling's W predicts NaN rows delivered with no setting: no  W's rule read from the file's stored values: no
AREA file=Y b1 = [2600000.0, 1200000.0, 2600060.0, 1200400.0]  ruling's W predicts NaN rows delivered with no setting: yes  W's rule read from the file's stored values: yes
AREA file=Y b2 = [2600000.0, 1200100.0, 2600060.0, 1200150.0]  ruling's W predicts NaN rows delivered with no setting: no  W's rule read from the file's stored values: no
AREA file=K k1 = [2600000.0, 1200000.0, 2600400.0, 1200020.0]  ruling's W predicts NaN rows delivered with no setting: yes  W's rule read from the file's stored values: yes
AREA file=K k3 = [2600000.0, 1200000.0, 2600050.0, 1200020.0]  ruling's W predicts NaN rows delivered with no setting: no  W's rule read from the file's stored values: no
AREA file=K k4 = [2600300.0, 1200000.0, 2600350.0, 1200020.0]  ruling's W predicts NaN rows delivered with no setting: no  W's rule read from the file's stored values: no
```

## 4. Tables by way
Tables are condensed from the RESULT lines; the full lines are in the two run logs. "Sound rows" means the rows without NaN. In every row of every table the sound rows delivered equal the model's sound rows ("sound_equal=yes"). "ALL" means ids 1 to 18 for X and Y, and ids 0 to 15 for K. "W" is the ruling's prediction for NaN rows, as printed in `w_predicts_nan_delivered`. "match" is `nan_delivered == w_predicts_nan_delivered` as the probe printed it.

### Way 1 (X and Y, engine stream, one open dataset, no filter, setting none)
| file | area | ids delivered | NaN rows (all) | NaN rows delivered | W predicts | match |
|---|---|---|---|---|---|---|
| X | a1 | ALL (1-18) | 9, 18 | 9, 18 | 9, 18 | yes |
| X | a2 | 5, 6, 7, 8 | 9, 18 | none | none | yes |
| X | a3 | 14, 15, 16, 17 | 9, 18 | none | none | yes |
| X | a4 | 16 | 9, 18 | none | none | yes |
| X | a5 | ALL (1-18) | 9, 18 | 9, 18 | 9, 18 | yes |
| X | a6 | (empty) | 9, 18 | none | none | yes |
| Y | b1 | ALL (1-18) | 9, 18 | 9, 18 | 9, 18 | yes |
| Y | b2 | 5, 6, 7, 8 | 9, 18 | none | none | yes |

### Way 2 (X, a1 under `f > 0`, two streams in turn, a fresh open dataset)
| stream | ids delivered | NaN rows delivered | W predicts | match |
|---|---|---|---|---|
| 1 (pays the check) | ALL (1-18) | 9, 18 | 9, 18 | yes |
| 2 (finds the fact) | ALL (1-18) | 9, 18 | 9, 18 | yes |

### Way 3, statement outside the stream, one connection a file
Each cell gives the ids delivered, the NaN rows among them and the match against W. Under the setting W predicts no NaN row for any area. The bound copy (edges and path bound) gave the same ids as the literal statement in every cell; those 22 comparisons all matched too and sit outside the 38.

No setting:
| file | area | literal: ids | NaN delivered | W predicts | match | bound copy ids equal literal |
|---|---|---|---|---|---|---|
| X | a1 | ALL (1-18) | 9, 18 | 9, 18 | yes | yes |
| X | a2 | 5, 6, 7, 8 | none | none | yes | yes |
| X | a3 | 14, 15, 16, 17 | none | none | yes | yes |
| X | a4 | 16 | none | none | yes | yes |
| X | a5 | ALL (1-18) | 9, 18 | 9, 18 | yes | yes |
| X | a6 | (empty) | none | none | yes | yes |
| Y | b1 | ALL (1-18) | 9, 18 | 9, 18 | yes | yes |
| Y | b2 | 5, 6, 7, 8 | none | none | yes | yes |
| K | k1 | ALL (0-15) | 3, 15 | 3, 15 | yes | yes |
| K | k3 | 0, 1, 2 | none | none | yes | yes |
| K | k4 | 12, 13, 14 | none | none | yes | yes |

Under `SET disabled_optimizers = 'statistics_propagation'`:
| file | area | literal: ids | NaN delivered | W predicts | match | bound copy ids equal literal |
|---|---|---|---|---|---|---|
| X | a1 | 1-8, 10-17 | none | none | yes | yes |
| X | a2 | 5, 6, 7, 8 | none | none | yes | yes |
| X | a3 | 14, 15, 16, 17 | none | none | yes | yes |
| X | a4 | 16 | none | none | yes | yes |
| X | a5 | 1-8, 10-17 | none | none | yes | yes |
| X | a6 | (empty) | none | none | yes | yes |
| Y | b1 | 1-8, 10-17 | none | none | yes | yes |
| Y | b2 | 5, 6, 7, 8 | none | none | yes | yes |
| K | k1 | 0, 1, 2, 4-14 | none | none | yes | yes |
| K | k3 | 0, 1, 2 | none | none | yes | yes |
| K | k4 | 12, 13, 14 | none | none | yes | yes |

Way 3 with no setting, literal ids against way 1's stream ids, from the COMPARE lines: "yes" for X a1 to a6 and Y b1 and b2. File K has no way-1 stream, so there is no comparison there.

### Way 4 (K, `viewport_query` and the data plane's source, as K1)
| area | ids delivered | NaN rows delivered | W predicts | match |
|---|---|---|---|---|
| k1 | ALL (0-15) | 3, 15 | 3, 15 | yes |
| k3 | 0, 1, 2 | none | none | yes |
| k4 | 12, 13, 14 | none | none | yes |

### Way 5 (K, `publish_unguarded`, a Current view's query, as K2)
| area | ids carried | rows | operation filter kind | NaN rows carried | W predicts | match |
|---|---|---|---|---|---|---|
| k1 | ALL (0-15) | 16 | covering-bbox-intersects | 3, 15 | 3, 15 | yes |
| k3 | 0, 1, 2 | 3 | covering-bbox-intersects | none | none | yes |
| k4 | 12, 13, 14 | 3 | covering-bbox-intersects | none | none | yes |

## 5. Way 3: the statements, the plans and the setting
**Edges.** In the main way 3 statement the four edges were written as literals: `<number>::DOUBLE`. The file path was a quoted literal, as in the probe of 2026-12-19. A bound copy also ran beside it, with the path and the four edges bound in the engine's order (path, xmax, xmin, ymax, ymin). That copy has no `::DOUBLE` cast, as in the engine's `build_sql`. Its ids were equal to the literal's in every case. The setting was the same on both.

**Statements, verbatim, once per shape** (the first X case, and the first K case for the K shape). The attribute list is `f` for X and Y and `zone` for K.
```
CASE SQL-LITERAL (edges as literals): SELECT "id" AS "id", "geometry", "f" FROM read_parquet('D:/wt-data/i90trial-1220/files/file-x.parquet', hive_partitioning = 0) WHERE "bbox"."xmin" <= 2600400.0::DOUBLE AND "bbox"."xmax" >= 2600000.0::DOUBLE AND "bbox"."ymin" <= 1200060.0::DOUBLE AND "bbox"."ymax" >= 1200000.0::DOUBLE
CASE SQL-BOUND (edges and path bound, in this order: path, 2600400.0, 2600000.0, 1200060.0, 1200000.0): SELECT "id" AS "id", "geometry", "f" FROM read_parquet(?, hive_partitioning = 0) WHERE "bbox"."xmin" <= ? AND "bbox"."xmax" >= ? AND "bbox"."ymin" <= ? AND "bbox"."ymax" >= ?
CASE SQL-LITERAL (edges as literals): SELECT "id" AS "id", "geometry", "zone" FROM read_parquet('D:/wt-data/i90trial-1220/files/file-k.parquet', hive_partitioning = 0) WHERE "bbox"."xmin" <= 2600400.0::DOUBLE AND "bbox"."xmax" >= 2600000.0::DOUBLE AND "bbox"."ymin" <= 1200020.0::DOUBLE AND "bbox"."ymax" >= 1200000.0::DOUBLE
```

**What the plan shows for each area and setting** (the log's PLAN lines, verbatim; the scan rows come from EXPLAIN ANALYZE as in the 2026-12-19 report). No FILTER operator appeared in any plan and none was empty-result.
```
PLAN file=X area=a1 setting=none | FILTER operator=no | filter in scan=no | empty result=no | scan rows=18 of 18 file rows
PLAN file=X area=a1 setting=statistics_propagation | FILTER operator=no | filter in scan=yes | empty result=no | scan rows=16 of 18 file rows
PLAN file=X area=a2 setting=none | FILTER operator=no | filter in scan=yes | empty result=no | scan rows=4 of 18 file rows
PLAN file=X area=a2 setting=statistics_propagation | FILTER operator=no | filter in scan=yes | empty result=no | scan rows=4 of 18 file rows
PLAN file=X area=a3 setting=none | FILTER operator=no | filter in scan=yes | empty result=no | scan rows=4 of 18 file rows
PLAN file=X area=a3 setting=statistics_propagation | FILTER operator=no | filter in scan=yes | empty result=no | scan rows=4 of 18 file rows
PLAN file=X area=a4 setting=none | FILTER operator=no | filter in scan=yes | empty result=no | scan rows=1 of 18 file rows
PLAN file=X area=a4 setting=statistics_propagation | FILTER operator=no | filter in scan=yes | empty result=no | scan rows=1 of 18 file rows
PLAN file=X area=a5 setting=none | FILTER operator=no | filter in scan=no | empty result=no | scan rows=18 of 18 file rows
PLAN file=X area=a5 setting=statistics_propagation | FILTER operator=no | filter in scan=yes | empty result=no | scan rows=16 of 18 file rows
PLAN file=X area=a6 setting=none | FILTER operator=no | filter in scan=yes | empty result=no | scan rows=0 of 18 file rows
PLAN file=X area=a6 setting=statistics_propagation | FILTER operator=no | filter in scan=yes | empty result=no | scan rows=0 of 18 file rows
PLAN file=Y area=b1 setting=none | FILTER operator=no | filter in scan=no | empty result=no | scan rows=18 of 18 file rows
PLAN file=Y area=b1 setting=statistics_propagation | FILTER operator=no | filter in scan=yes | empty result=no | scan rows=16 of 18 file rows
PLAN file=Y area=b2 setting=none | FILTER operator=no | filter in scan=yes | empty result=no | scan rows=4 of 18 file rows
PLAN file=Y area=b2 setting=statistics_propagation | FILTER operator=no | filter in scan=yes | empty result=no | scan rows=4 of 18 file rows
PLAN file=K area=k1 setting=none | FILTER operator=no | filter in scan=no | empty result=no | scan rows=16 of 16 file rows
PLAN file=K area=k1 setting=statistics_propagation | FILTER operator=no | filter in scan=yes | empty result=no | scan rows=14 of 16 file rows
PLAN file=K area=k3 setting=none | FILTER operator=no | filter in scan=yes | empty result=no | scan rows=3 of 16 file rows
PLAN file=K area=k3 setting=statistics_propagation | FILTER operator=no | filter in scan=yes | empty result=no | scan rows=3 of 16 file rows
PLAN file=K area=k4 setting=none | FILTER operator=no | filter in scan=yes | empty result=no | scan rows=3 of 16 file rows
PLAN file=K area=k4 setting=statistics_propagation | FILTER operator=no | filter in scan=yes | empty result=no | scan rows=3 of 16 file rows
```

EXPLAIN text of a1, a2 and k3, in both settings, verbatim:
```
PLAN-EXPLAIN-BEGIN file=X area=a1 setting=none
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
│             f             │
│                           │
│          ~3 rows          │
└───────────────────────────┘

PLAN-EXPLAIN-END
PLAN-EXPLAIN-BEGIN file=X area=a1 setting=statistics_propagation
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
│             f             │
│                           │
│          Filters:         │
│  bbox.xmin<=2600400.0 AND │
│  bbox.xmax>=2600000.0 AND │
│  bbox.ymin<=1200060.0 AND │
│    bbox.ymax>=1200000.0   │
│                           │
│          ~3 rows          │
└───────────────────────────┘

PLAN-EXPLAIN-END
PLAN-EXPLAIN-BEGIN file=X area=a2 setting=none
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
│             f             │
│                           │
│          Filters:         │
│  bbox.xmin<=2600150.0 AND │
│  bbox.xmax>=2600100.0 AND │
│  bbox.ymin<=1200060.0 AND │
│    bbox.ymax>=1200000.0   │
│                           │
│          ~3 rows          │
└───────────────────────────┘

PLAN-EXPLAIN-END
PLAN-EXPLAIN-BEGIN file=X area=a2 setting=statistics_propagation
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
│             f             │
│                           │
│          Filters:         │
│  bbox.xmin<=2600150.0 AND │
│  bbox.xmax>=2600100.0 AND │
│  bbox.ymin<=1200060.0 AND │
│    bbox.ymax>=1200000.0   │
│                           │
│          ~3 rows          │
└───────────────────────────┘

PLAN-EXPLAIN-END
PLAN-EXPLAIN-BEGIN file=K area=k3 setting=none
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
│            zone           │
│                           │
│          Filters:         │
│  bbox.xmin<=2600050.0 AND │
│  bbox.xmax>=2600000.0 AND │
│  bbox.ymin<=1200020.0 AND │
│    bbox.ymax>=1200000.0   │
│                           │
│          ~3 rows          │
└───────────────────────────┘

PLAN-EXPLAIN-END
PLAN-EXPLAIN-BEGIN file=K area=k3 setting=statistics_propagation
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
│            zone           │
│                           │
│          Filters:         │
│  bbox.xmin<=2600050.0 AND │
│  bbox.xmax>=2600000.0 AND │
│  bbox.ymin<=1200020.0 AND │
│    bbox.ymax>=1200000.0   │
│                           │
│          ~3 rows          │
└───────────────────────────┘

PLAN-EXPLAIN-END
```
For X a1 with no setting, the bound copy's EXPLAIN (printed in the log) also showed no Filters box.

**The setting's value read back** by `SELECT current_setting('disabled_optimizers')`:
- It read `""` at the start of each of the three connections (X, Y, K).
- It read `"statistics_propagation"` after each SET.
- It read `""` after each of the 11 RESETs, one per area: X a1 to a6, Y b1 and b2, K k1, k3 and k4. The log has all 28 CURRENT_SETTING lines.

## 6. My reading of the tables (labelled reading)
1. Every NaN-row result was as W predicted. There were no results against a prediction (38 of 38, and 60 of 60 with the bound copies).
   - With no setting, both NaN rows were delivered or carried for a1, a5, b1 and k1 in every way that ran them: ways 1, 3 (both statements), 4 and 5, and both streams of way 2. They were left out of a2, a3, a4, a6, b2, k3 and k4 in every way.
   - Under the setting in way 3, neither NaN row was delivered for any area, in both statement forms.
2. The row-group question W left open: a2, a3, b2, k3 and k4 each meet every sound box of their own row group and not of the file. With no setting, no NaN row was delivered for any of them in any way, including through `viewport_query` and an export for k3 and k4. The NaN row's own group is not what decides; the file-wide condition is.
3. What the plans show:
   - With no setting, for the four areas W says deliver (a1, a5, b1, k1) the scan shows no Filters box: all four comparisons are gone and the scan outputs every row (18 of 18, or 16 of 16).
   - Under the setting the four comparisons come back for those areas (the Filters box lists all four), the scan outputs 16 of 18 or 14 of 16 rows, and the NaN rows are the two missing.
   - For every other area the Filters box lists all four comparisons with and without the setting, and the scan row counts are the same in both.
4. The delivered ids of the stream (way 1), the literal statement and the bound copy were equal in every X and Y case, so for this trial the binding of the edges made no difference. K1 and K2's own area was not run; k1's export (way 5) carried 16 rows, both NaN rows included, as W says.
5. The reading is limited to these three small files, this DuckDB build and the Windows machine. W's rule read from the stored values agreed with the ruling's prediction on all 11 areas, so I found nothing in these runs that W does not explain.

## 7. Builds and runs
Commands. Each ran as a background Bash call of the ordered shape, with the PREFIX (`CARGO_TARGET_DIR=D:/wt-targets/i90trial-1220 TMP=D:/wt-data/i90trial-1220/tmp TEMP=D:/wt-data/i90trial-1220/tmp CARGO_BUILD_JOBS=16 RUST_TEST_THREADS=16`) plus `I90TRIAL_FILES=D:/wt-data/i90trial-1220/files` written out in full ahead of `timeout`, after `cd D:/wt/i90trial-1220 && ...machine.ps1 hold shared -Project SpatialIDE -What "item 90 trial run: <what>" -Minutes <60 or 15> -MaxWaitMinutes 60 >> <m file> 2>&1 &&`.

| log | command after the hold | rc | start (UTC) | end (UTC) |
|---|---|---|---|---|
| p-03-engine-norun.log | `timeout 3600 cargo test --locked -p spatial-engine --test nan_box_area_trial_probe --no-run` | 0 | after 06:17:16Z (p-02 time; I took no stamp when I launched it) | 06:24:49Z |
| p-04-kernel-norun.log | `timeout 3600 cargo test --locked -p spatial-kernel --test nan_box_area_trial_probe_skp --no-run` | 0 | 06:25:02Z | 06:32:25Z |
| p-05-engine-run.log | `timeout 900 cargo test --locked -p spatial-engine --test nan_box_area_trial_probe -- --nocapture --test-threads=1` | 0 | 06:32:34Z | 06:32:40Z |
| p-07-kernel-run.log | `timeout 900 cargo test --locked -p spatial-kernel --test nan_box_area_trial_probe_skp -- --nocapture --test-threads=1` | 0 | after 06:32:46Z | 06:32:55Z |

The end times are the logs' last write, converted from +0100 to UTC. No build and no run ended nonzero, so there is no log tail to quote. The log tails show "test result: ok. 1 passed; 0 failed" for both runs. The two probes compiled on the first try, so each was built once and run once. The log sizes in bytes are 5830, 3057, 170965 and 2817, all under the 20 MB limit.

## 8. Hold lines (m- files, verbatim)
No file holds a waiting or granted line; each holds the two lines below, and the times come from the logs above.
```
m-01-hold.txt
MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:26316 also=bash.exe:39228 (commands started from now on inherit it; release when done)
MACHINE_RELEASED project=SpatialIDE shell=bash.exe:26316 affinity=FFFF (cores 0-15)
m-02-hold.txt
MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:32900 also=bash.exe:62924 (commands started from now on inherit it; release when done)
MACHINE_RELEASED project=SpatialIDE shell=bash.exe:32900 affinity=FFFF (cores 0-15)
m-03-hold.txt
MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:55324 also=bash.exe:62972 (commands started from now on inherit it; release when done)
MACHINE_RELEASED project=SpatialIDE shell=bash.exe:55324 affinity=FFFF (cores 0-15)
m-04-hold.txt
MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:80688 also=bash.exe:15520 (commands started from now on inherit it; release when done)
MACHINE_RELEASED project=SpatialIDE shell=bash.exe:80688 affinity=FFFF (cores 0-15)
```
No exit code from 96 to 99 appeared and no wait ran out. The lines name no other project, so there was nothing to mask with <m>.

## 9. Step 5 (p-09-after.txt, verbatim)
```
STEP 5 after
$ git rev-parse HEAD
cb861719c4c6825e0b8808fe700f181a13b47e73
$ git status --porcelain
?? engine/tests/nan_box_area_trial_probe.rs
?? kernel/tests/nan_box_area_trial_probe_skp.rs
$ floor
/c above floor
/d above floor
rc=0
```
- Processes: a search of the process list for command lines holding `i90trial` or `nan_box_area_trial_probe` found only my own PowerShell query (pid 59852), which exited with the call. I stopped no process, so there are none to name. I left the probes, the files and the target in place.
- WT's HEAD is unchanged and its porcelain shows exactly the two untracked probe files.

## 10. Files I wrote
In WT (untracked):
- engine/tests/nan_box_area_trial_probe.rs
- kernel/tests/nan_box_area_trial_probe_skp.rs

In D:/wt-data/i90trial-1220:
- ruling.md, src-engine.rs, src-kernel.rs (from git show)
- p-01-before.txt, p-02-probes.txt, p-06-k-sha-before.txt, p-08-k-sha-after.txt, p-09-after.txt
- p-03-engine-norun.log, p-04-kernel-norun.log, p-05-engine-run.log, p-07-kernel-run.log
- m-01-hold.txt to m-04-hold.txt
- files/file-x.parquet, files/file-y.parquet, files/file-k.parquet
- the target D:/wt-targets/i90trial-1220
- the kernel probe's export folders under D:/wt-data/i90trial-1220/tmp/spatial-kernel-nan-box-area-trial (w5-k1, w5-k3, w5-k4)

I wrote no report file, committed nothing, and ran no git write. I touched no file under C:/dev/spatial-ide.

## 11. Departures and choices, one line each
1. I read the agent definitions as my instructions required, but from the WT copies (.claude/agents/tester-high.md and tester.md) rather than the main checkout. The brief says to open no file to confirm the model; I read them for the role's rules and did not use them to confirm the model, though tester-high.md names `model: sonnet`.
2. I made the folder with the ordered command before the WT checks, because p-01-before.txt had to live in it; the checks then ran as one block with an rc echo after each.
3. Way 3's statement. Item 4 says "the statement in the engine's shape" and "as the probe of 2026-12-19 ran file N". I read that as edges written as literals with `::DOUBLE`, a quoted literal path, and no ORDER BY, as that probe did. The engine binds its edges without the cast. I added a bound copy (ids and EXPLAIN, with the engine's own parameter order) beside it. That copy is an addition the ruling did not order. It is labelled and kept out of the 38.
4. I computed the projection's attribute list from the file's schema: all columns except the identity, the geometry and the covering struct. This gave `f` for X and Y and `zone` for K. The engine's own list was not read for this.
5. Way 2 opens a fresh dataset on file X, so that stream 1 pays the float check as E4's does, instead of reusing way 1's dataset.
6. Each file is opened once as a dataset for describing and for way 1, and ways 2 and 3 use further opens or a separate connection. All three datasets are open at once.
7. The kernel probe has no model of the file other than my copy of the offsets (k_rows), and no hash. I hashed K by `sha256sum` before and after its run.
8. The plan helpers (`has_token`, `scan_box`, `scan_rows`, `run_text`, `run_ids`) and the `print_setting` check are from the test text inside the 2026-12-19 report. I read that report's tester text in full, a few hundred lines past what I strictly needed for "how way 3 was recorded"; it is the file the brief named.
9. The first engine build began after 06:17:16Z (p-02's stamp), not a recorded time, and the kernel run began after 06:32:46Z. The hold files carry no waiting or granted lines, so the hold times are the logs' own.
10. The report's way counts. I count the bound copy's comparisons apart from the 38; the probes' own SUMMARY lines count them (54 and 6).
11. I added three extra prints not ordered: the W rule read from each file's values, the per-way sound-row check (`sound_equal`) and the way-3-against-way-1 COMPARE line.
12. Point read one way that could be read another: "row groups ... each group's stored smallest and largest value of the four box columns" was read as the statistics of the four covering columns per group, as the writer stores them, with NaN left out.
13. The scan-rows figure is the scan operator's output row count from EXPLAIN ANALYZE, read by the 2026-12-19 report's method; it is not a count of rows read from disk. I read that as the report's meaning of "the rows the scan read".
14. Item 4 and the brief did not differ on any point I found.

No call was refused.

---

*Custodian's filing note (2026-12-20): the tester's report above, whole. It arrived as a hand-back too long to be shown, which the harness saved to a file (86600 bytes, its lines unindented, no final newline); the custodian filed that text with a final newline added (86601 bytes, sha256 d46f722bffa6ab9195a88ed55c5c696dc1f6ef42390ef5efc0fb77a5d36306ae), and the name in its probe files' three copyright lines is masked here as <user>; nothing else is changed. The tester afa625d446976c3a9, claude-sonnet-5-5 alone by the facts script, its calls from 2026-12-20T06:12:39Z to 2026-12-20T06:36:59Z; the main checkout appears only as the shell's starting folder and once in the text of its own report. The custodian's check of its folder D:/wt-data/i90trial-1220 and its worktree D:/wt/i90trial-1220: the four build and run logs end rc=0; the engine run log holds its summary line, 54 matched of 54, and the kernel run log its own, 6 matched of 6; neither log holds a line marked match=no; file K's sha256 is the same before and after the kernel run; the worktree is at cb861719c4c6825e0b8808fe700f181a13b47e73 with only the two probe files untracked. This is a consult, not gate evidence (ADV-2026-12-20-07 item 4). Its departures are its own section 11; its bound copy of way 3 is an addition the ruling did not order, kept apart from the 38. The report goes to the advisor whole, who writes the amendment that records the reason (item 6).*
