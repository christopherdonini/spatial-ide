// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! `NAN-IN-A-STORED-BOX-LEFT-OUT-OF-AN-AREA-FULL-PREREGISTRATION.md`, section 4: E1 to E9, the rows a
//! stream with an area delivers over files whose stored boxes hold NaN. E1 and E2 hold NaN as a
//! stored smallest x and y, E3 as a stored largest value, E4 and E5 put a filter on a float column
//! without and with NaN under an area, E6 to E8 use areas that every stored value that is a number
//! meets its side of (E8 under E4's filter), and E9 uses areas that lie over one row group.
//!
//! The files are written here by the arrow-rs writer, which leaves NaN out of a row group's stored
//! smallest and largest values, one row group per group given, with the covering box of each row
//! given row by row. Each stream goes through `Dataset::stream_with_cancel`, the engine's own
//! producer, on one open dataset per file written (`open_file`), so a later stream on that file
//! runs on a reused connection.
//!
//! The expected rows come from DuckDB's own ordering (NaN above every number and equal to NaN)
//! applied to `build_sql`'s four comparisons, row by row. Where a file's NaN is a stored largest
//! value, E3 also applies the scan's skip of a row group whose stored values (NaN left out) do not
//! reach the area (the form's D-12). Each test gathers every disagreement and asserts the list is
//! empty at the end, so one failing run names every area and stream that differs.

use std::cmp::Ordering;
use std::path::{Path, PathBuf};
use std::sync::Arc;
use std::time::{Duration, Instant};

use arrow::array::{ArrayRef, BinaryBuilder, Float64Array, Int64Array, StructArray, UInt64Array};
use arrow::datatypes::{DataType, Field, Fields, Schema};
use arrow::record_batch::RecordBatch;
use parquet::arrow::ArrowWriter;
use parquet::file::metadata::KeyValue;
use parquet::file::properties::WriterProperties;
use parquet::file::reader::{FileReader, SerializedFileReader};

use spatial_engine::cancel::CancelToken;
use spatial_engine::fixture::{encode_point, LV95_PROJJSON};
use spatial_engine::{AdmittedPredicate, Bbox, Dataset, ViewportQuery, ID_COLUMN};

const NAN: f64 = f64::NAN;
const X0: f64 = 2_600_000.0;
const Y0: f64 = 1_200_000.0;

fn dir_for(test: &str) -> PathBuf {
    let dir = std::env::temp_dir()
        .join("spatial-engine-nan-box-area-rows")
        .join(test);
    std::fs::create_dir_all(&dir).expect("test folder");
    dir
}

// ---------------------------------------------------------------------------------------------
// The features, their stored boxes and the writer.
// ---------------------------------------------------------------------------------------------

/// One row: the point it sits at, the box stored for it (`xmin, ymin, xmax, ymax`, NaN allowed) and
/// the value of the float column `f`.
#[derive(Clone, Copy)]
struct Feat {
    x: f64,
    y: f64,
    b: [f64; 4],
    f: f64,
}

/// A sound row at `(X0 + dx, Y0 + dy)`: its stored box is its own point; `f` is 1.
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
    /// The stored value at index `i` of the box (0 smallest x, 1 smallest y, 2 largest x, 3 largest
    /// y) made NaN.
    fn nan_at(mut self, i: usize) -> Self {
        self.b[i] = NAN;
        self
    }
    fn with_f(mut self, f: f64) -> Self {
        self.f = f;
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

/// The axis a test's NaN lies on, so that E1 and E2 are one scenario and its mirror.
#[derive(Clone, Copy, Debug)]
enum Axis {
    X,
    Y,
}

impl Axis {
    /// A row at `major` along this axis and `minor` along the other.
    fn feat(self, major: f64, minor: f64) -> Feat {
        match self {
            Axis::X => at(major, minor),
            Axis::Y => at(minor, major),
        }
    }
    /// An area spanning `major_lo..major_hi` along this axis and `minor_lo..minor_hi` along the other.
    fn area(self, major_lo: f64, major_hi: f64, minor_lo: f64, minor_hi: f64) -> Bbox {
        match self {
            Axis::X => bbox(major_lo, minor_lo, major_hi, minor_hi),
            Axis::Y => bbox(minor_lo, major_lo, minor_hi, major_hi),
        }
    }
    /// The index of the stored smallest value of this axis in `Feat::b`.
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

/// Writes one row group per group given (one `write` and one `flush` each), row ids from 1.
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

fn group_count(path: &Path) -> usize {
    let reader = SerializedFileReader::new(std::fs::File::open(path).unwrap()).unwrap();
    reader.metadata().num_row_groups()
}

/// Writes `groups` to `<test>/file.parquet`, checks the row groups are the ones given, and opens it.
fn open_file(test: &str, groups: &[Vec<Feat>]) -> Dataset {
    let path = dir_for(test).join("file.parquet");
    write_file(&path, groups);
    assert_eq!(group_count(&path), groups.len(), "one row group per group");
    Dataset::open(&path).expect("the file opens")
}

/// A row with its id (from 1) and the index of its row group.
struct Placed {
    id: i64,
    group: usize,
    feat: Feat,
}

fn place(groups: &[Vec<Feat>]) -> Vec<Placed> {
    let mut out = vec![];
    for (group, g) in groups.iter().enumerate() {
        for feat in g {
            out.push(Placed {
                id: out.len() as i64 + 1,
                group,
                feat: *feat,
            });
        }
    }
    out
}

// ---------------------------------------------------------------------------------------------
// DuckDB's ordering, as the model of what the four comparisons deliver.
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

fn gt(x: f64, y: f64) -> bool {
    ord(x, y) == Ordering::Greater
}

/// `build_sql`'s four comparisons, decided row by row: a stored smallest value that is NaN fails its
/// comparison, a stored largest value that is NaN passes its own.
fn meets(b: &[f64; 4], a: &Bbox) -> bool {
    le(b[0], a.xmax) && ge(b[2], a.xmin) && le(b[1], a.ymax) && ge(b[3], a.ymin)
}

/// Whether the scan reads a row group for the area, from the group's stored smallest and largest
/// values, which the arrow-rs writer gives with NaN left out (the form's D-12).
fn group_reached(group: &[Feat], a: &Bbox) -> bool {
    let stat = |i: usize, min: bool| {
        group
            .iter()
            .map(|f| f.b[i])
            .filter(|v| !v.is_nan())
            .reduce(|p, q| if min { p.min(q) } else { p.max(q) })
    };
    stat(0, true).is_none_or(|v| v <= a.xmax)
        && stat(2, false).is_none_or(|v| v >= a.xmin)
        && stat(1, true).is_none_or(|v| v <= a.ymax)
        && stat(3, false).is_none_or(|v| v >= a.ymin)
}

// ---------------------------------------------------------------------------------------------
// The engine's own stream, and the comparison of its rows with the model's.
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

/// Every id the stream delivers, sorted; the producer's lease is back (or discarded) on return, so
/// the next stream finds the connection this one used.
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

fn nan_box_ids(rows: &[Placed]) -> Vec<i64> {
    rows.iter()
        .filter(|r| r.feat.b.iter().any(|v| v.is_nan()))
        .map(|r| r.id)
        .collect()
}

/// Streams each area in turn on `ds`, under `filter` when given, and records every disagreement
/// with `want`. `tag` names the stream (or series of streams) in each message.
fn run_areas(
    tag: &str,
    ds: &Dataset,
    rows: &[Placed],
    areas: &[(&str, Bbox)],
    filter: Option<&str>,
    want: &dyn Fn(&Placed, &Bbox) -> bool,
    mismatches: &mut Vec<String>,
) {
    for (name, a) in areas {
        let mut q = ViewportQuery::viewport(*a, ds.crs().identifier().to_string());
        if let Some(text) = filter {
            q = q.with_filter(AdmittedPredicate::admit(text, ds).expect("admitted"));
        }
        let expected: Vec<i64> = rows.iter().filter(|r| want(r, a)).map(|r| r.id).collect();
        match drain(ds, &q) {
            Ok(got) if got == expected => {}
            Ok(got) => mismatches.push(format!(
                "{tag}, area `{name}`: expected {expected:?}, delivered {got:?} (the rows whose stored box holds NaN are {:?})",
                nan_box_ids(rows)
            )),
            Err(e) => mismatches.push(format!("{tag}, area `{name}`: {e}")),
        }
    }
}

fn assert_no_mismatch(mismatches: Vec<String>) {
    assert!(
        mismatches.is_empty(),
        "{} disagreements with the model:\n{}",
        mismatches.len(),
        mismatches.join("\n")
    );
}

// ---------------------------------------------------------------------------------------------
// E1, E2, E4: a NaN as a stored smallest value.
// ---------------------------------------------------------------------------------------------

/// Four sound rows along `major` from `first`, alternating `minor` 10 and 50.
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

/// Four row groups of sound rows at majors 10 to 40, 110 to 140, 210 to 240 and 310 to 340, so every
/// stored smallest value in the file that is a number is at most 340. Row A (major 600) joins the
/// second group, whose other stored smallest values are at most 140, and row B (major 700) the
/// fourth, whose stored smallest values run from 310 to 340. Both rows store NaN as their smallest
/// value on `axis`, and each sits past every area that is beside it.
fn smallest_groups(axis: Axis) -> Vec<Vec<Feat>> {
    let s = axis.smallest();
    let mut g1 = run_of(axis, 110.0);
    g1.push(axis.feat(600.0, 10.0).nan_at(s));
    let mut g3 = run_of(axis, 310.0);
    g3.push(axis.feat(700.0, 10.0).nan_at(s));
    vec![run_of(axis, 10.0), g1, run_of(axis, 210.0), g3]
}

/// The areas of E1 and E2: one holding each NaN row, areas beside them whose far edge lies past every
/// stored smallest value in the file (340) and areas whose far edge lies inside a group's range.
fn smallest_areas(axis: Axis) -> Vec<(&'static str, Bbox)> {
    vec![
        ("holding A", axis.area(590.0, 610.0, 0.0, 20.0)),
        ("beside A", axis.area(330.0, 400.0, 0.0, 20.0)),
        ("holding B", axis.area(690.0, 710.0, 0.0, 20.0)),
        ("beside B, holding A", axis.area(330.0, 650.0, 0.0, 20.0)),
        (
            "inside B's group's range",
            axis.area(300.0, 325.0, 0.0, 20.0),
        ),
        ("over A's group", axis.area(100.0, 150.0, 0.0, 20.0)),
    ]
}

fn smallest_value_is_nan(axis: Axis, test: &str) {
    let groups = smallest_groups(axis);
    let rows = place(&groups);
    assert_eq!(nan_box_ids(&rows).len(), 2, "rows A and B hold the NaN");
    let ds = open_file(test, &groups);
    let mut mismatches = vec![];
    run_areas(
        "one dataset, each area in turn",
        &ds,
        &rows,
        &smallest_areas(axis),
        None,
        &|r, a| meets(&r.feat.b, a),
        &mut mismatches,
    );
    assert_no_mismatch(mismatches);
}

/// E1: NaN as the stored smallest x of one row in a group whose other stored smallest x all lie at or
/// left of the right edge of the areas beside it, and of another in a group whose stored smallest x
/// run to 340. Six areas, streamed in turn on one open dataset: one holding each row, and ones beside
/// them, whose right edge lies at or right of every other stored smallest x in the file (400, 650),
/// or inside a group's range (325, 150). Expected: the sound rows whose stored boxes meet the area,
/// and neither NaN row in any area.
#[test]
fn a_row_whose_stored_smallest_x_is_nan_is_left_out_of_every_area() {
    smallest_value_is_nan(Axis::X, "e1");
}

/// E2: E1 for y.
#[test]
fn a_row_whose_stored_smallest_y_is_nan_is_left_out_of_every_area() {
    smallest_value_is_nan(Axis::Y, "e2");
}

// ---------------------------------------------------------------------------------------------
// E3: a NaN as a stored largest value.
// ---------------------------------------------------------------------------------------------

/// E3: NaN as the stored largest x of row C and the stored largest y of row C2. C's group holds sound
/// rows whose stored largest x are 100, 110 and 120; C2's holds sound rows whose stored largest y are
/// 100, 110 and 120. The model is the form's D-12: the comparison on the NaN passes wherever it is
/// decided, and the scan skips a group whose stored values, NaN left out, do not reach the area. So
/// C is delivered for an area a sound row of its group reaches (115 to 125) and left out for one the
/// group's other stored largest values do not reach (130 to 140); likewise C2 for y.
#[test]
fn a_row_whose_stored_largest_value_is_nan_is_read_as_today() {
    let groups = vec![
        vec![
            at(100.0, 10.0),
            at(110.0, 10.0),
            at(120.0, 10.0),
            at(105.0, 10.0).nan_at(2),
        ],
        vec![
            at(300.0, 100.0),
            at(300.0, 110.0),
            at(300.0, 120.0),
            at(300.0, 105.0).nan_at(3),
        ],
        vec![at(500.0, 500.0), at(510.0, 510.0)],
        vec![at(700.0, 700.0), at(710.0, 710.0)],
    ];
    let rows = place(&groups);
    assert_eq!(nan_box_ids(&rows), vec![4, 8], "rows C and C2 hold the NaN");
    let ds = open_file("e3", &groups);
    let areas = [
        (
            "beyond C, reached by a sound row",
            bbox(115.0, 5.0, 125.0, 15.0),
        ),
        ("beyond C, not reached", bbox(130.0, 5.0, 140.0, 15.0)),
        (
            "beyond C2, reached by a sound row",
            bbox(295.0, 115.0, 305.0, 125.0),
        ),
        ("beyond C2, not reached", bbox(295.0, 130.0, 305.0, 140.0)),
    ];
    let mut mismatches = vec![];
    run_areas(
        "one dataset, each area in turn",
        &ds,
        &rows,
        &areas,
        None,
        &|r, a| meets(&r.feat.b, a) && group_reached(&groups[r.group], a),
        &mut mismatches,
    );
    assert_no_mismatch(mismatches);
}

// ---------------------------------------------------------------------------------------------
// E4: a filter on a float column that holds no NaN.
// ---------------------------------------------------------------------------------------------

/// E4: E1's file, whose float column `f` is 1 in every row, under `f > 0`, which keeps every row. The
/// area beside A, which neither NaN row meets, is streamed twice in turn on one open dataset: the
/// first stream pays the containment's check of `f`, the second finds its fact. Expected: the sound
/// rows that meet the area, and neither NaN row, in both streams.
#[test]
fn an_area_with_a_filter_on_a_nan_free_float_column_leaves_out_a_nan_box_row() {
    let groups = smallest_groups(Axis::X);
    let rows = place(&groups);
    let ds = open_file("e4", &groups);
    let beside_a = [("beside A", bbox(330.0, 0.0, 400.0, 20.0))];
    let mut mismatches = vec![];
    for stream in ["stream 1 (pays the check)", "stream 2 (finds the fact)"] {
        run_areas(
            stream,
            &ds,
            &rows,
            &beside_a,
            Some("f > 0"),
            &|r, a| meets(&r.feat.b, a),
            &mut mismatches,
        );
    }
    assert_no_mismatch(mismatches);
}

// ---------------------------------------------------------------------------------------------
// E5: a filter on a float column that holds NaN.
// ---------------------------------------------------------------------------------------------

/// E5: E1's row A (stored smallest x NaN, major 600) and E3's row C (stored largest x NaN, at 205 in
/// a group whose other stored largest x run to 240), in a file whose float column holds NaN in two
/// rows, under `f > 0`, which keeps every row (NaN is above 0). The containment runs such a stream
/// under both names, so no row group is skipped and every comparison is decided row by row: A is in
/// no area, and C is delivered for the area beyond it that its group's other stored values do not
/// reach (250 to 260), as well as for every area its own comparisons meet.
#[test]
fn an_area_with_a_filter_on_a_float_column_holding_nan_keeps_both_names() {
    let x = Axis::X;
    let mut g0 = run_of(x, 10.0);
    g0[0] = g0[0].with_f(NAN);
    let mut g1 = run_of(x, 110.0);
    g1.push(at(600.0, 10.0).nan_at(0).with_f(NAN));
    let mut g2 = run_of(x, 210.0);
    g2.push(at(205.0, 10.0).nan_at(2));
    let groups = vec![g0, g1, g2, run_of(x, 310.0)];
    let rows = place(&groups);
    assert_eq!(nan_box_ids(&rows), vec![9, 14], "rows A and C hold the NaN");
    let ds = open_file("e5", &groups);
    let areas = [
        ("holding A", bbox(590.0, 0.0, 610.0, 20.0)),
        ("beside A", bbox(330.0, 0.0, 400.0, 20.0)),
        (
            "beyond C, not reached by its group",
            bbox(250.0, 0.0, 260.0, 20.0),
        ),
        ("every row", bbox(0.0, 0.0, 1000.0, 100.0)),
    ];
    let mut mismatches = vec![];
    run_areas(
        "one dataset, each area in turn",
        &ds,
        &rows,
        &areas,
        Some("f > 0"),
        &|r, a| meets(&r.feat.b, a) && gt(r.feat.f, 0.0),
        &mut mismatches,
    );
    assert_no_mismatch(mismatches);
}

// ---------------------------------------------------------------------------------------------
// E6 to E9: the further tests (Amendment 5, item 4; Amendment 6, item 1).
// ---------------------------------------------------------------------------------------------

/// The ids of the rows whose stored box holds no NaN.
fn sound_ids(rows: &[Placed]) -> Vec<i64> {
    rows.iter()
        .filter(|r| !r.feat.b.iter().any(|v| v.is_nan()))
        .map(|r| r.id)
        .collect()
}

/// The ids the model delivers for `a`: the rows whose stored box meets it, decided row by row.
fn model_ids(rows: &[Placed], a: &Bbox) -> Vec<i64> {
    rows.iter()
        .filter(|r| meets(&r.feat.b, a))
        .map(|r| r.id)
        .collect()
}

/// E6: E1's file, whose every stored value that is a number meets its side of an area whose right edge
/// lies at 400 (every stored smallest x is at most 340): `bbox(0, 0, 400, 60)`, which every sound row
/// meets and neither NaN row lies in, and `bbox(0, 0, 650, 60)`, which also holds row A's point.
/// Streamed in turn on one open dataset. Expected: every sound row and neither NaN row, in both.
#[test]
fn a_nan_smallest_x_row_is_left_out_of_an_area_that_every_other_stored_box_meets() {
    let groups = smallest_groups(Axis::X);
    let rows = place(&groups);
    assert_eq!(nan_box_ids(&rows).len(), 2, "rows A and B hold the NaN");
    let areas = [
        (
            "right edge 400, no NaN row inside",
            bbox(0.0, 0.0, 400.0, 60.0),
        ),
        (
            "right edge 650, row A's point inside",
            bbox(0.0, 0.0, 650.0, 60.0),
        ),
    ];
    for (name, a) in &areas {
        assert_eq!(
            model_ids(&rows, a),
            sound_ids(&rows),
            "the model must give every sound row for `{name}`"
        );
    }
    let ds = open_file("e6", &groups);
    let mut mismatches = vec![];
    run_areas(
        "one dataset, each area in turn",
        &ds,
        &rows,
        &areas,
        None,
        &|r, a| meets(&r.feat.b, a),
        &mut mismatches,
    );
    assert_no_mismatch(mismatches);
}

/// E7: E2's file (NaN as the stored smallest y of rows A and B), the area `bbox(0, 0, 60, 400)`, which
/// every sound row meets and neither NaN row lies in. Expected: every sound row and neither NaN row.
#[test]
fn a_nan_smallest_y_row_is_left_out_of_an_area_that_every_other_stored_box_meets() {
    let groups = smallest_groups(Axis::Y);
    let rows = place(&groups);
    assert_eq!(nan_box_ids(&rows).len(), 2, "rows A and B hold the NaN");
    let areas = [(
        "top edge 400, no NaN row inside",
        Axis::Y.area(0.0, 400.0, 0.0, 60.0),
    )];
    assert_eq!(
        model_ids(&rows, &areas[0].1),
        sound_ids(&rows),
        "the model must give every sound row"
    );
    let ds = open_file("e7", &groups);
    let mut mismatches = vec![];
    run_areas(
        "one dataset, the area",
        &ds,
        &rows,
        &areas,
        None,
        &|r, a| meets(&r.feat.b, a),
        &mut mismatches,
    );
    assert_no_mismatch(mismatches);
}

/// E8: E4 with `bbox(0, 0, 400, 60)` in place of its area: E1's file, whose float column `f` is 1 in
/// every row, under `f > 0`, which keeps every row. The area is streamed twice in turn on one open
/// dataset: the first stream pays the containment's check of `f`, the second finds its fact.
/// Expected: every sound row and neither NaN row, in both streams.
#[test]
fn such_an_area_under_a_filter_on_a_nan_free_float_column_leaves_out_a_nan_box_row() {
    let groups = smallest_groups(Axis::X);
    let rows = place(&groups);
    let ds = open_file("e8", &groups);
    let every_sound_row = [(
        "right edge 400, no NaN row inside",
        bbox(0.0, 0.0, 400.0, 60.0),
    )];
    assert_eq!(
        model_ids(&rows, &every_sound_row[0].1),
        sound_ids(&rows),
        "the model must give every sound row"
    );
    let mut mismatches = vec![];
    for stream in ["stream 1 (pays the check)", "stream 2 (finds the fact)"] {
        run_areas(
            stream,
            &ds,
            &rows,
            &every_sound_row,
            Some("f > 0"),
            &|r, a| meets(&r.feat.b, a),
            &mut mismatches,
        );
    }
    assert_no_mismatch(mismatches);
}

/// The areas of E9 for the file whose NaN rows lie on `axis`, each with the ids of the four sound
/// rows of the row group it lies over (ids run from 1: the second group holds ids 5 to 8 and row A,
/// the fourth ids 14 to 17 and row B).
fn row_group_areas(axis: Axis) -> Vec<(&'static str, Bbox, Vec<i64>)> {
    let over_a = (
        "over A's group (second)",
        axis.area(100.0, 150.0, 0.0, 60.0),
        vec![5, 6, 7, 8],
    );
    match axis {
        Axis::X => vec![
            over_a,
            (
                "over B's group (fourth)",
                axis.area(300.0, 350.0, 0.0, 60.0),
                vec![14, 15, 16, 17],
            ),
        ],
        Axis::Y => vec![over_a],
    }
}

/// E9: a guard of the row-group case. E1's file under `bbox(100, 0, 150, 60)`, which lies over row
/// A's group (the second) and its four sound rows, and `bbox(300, 0, 350, 60)`, which lies over row
/// B's group (the fourth) and its four; E2's file under `bbox(0, 100, 60, 150)`, the same for y. Each
/// file is streamed in turn on its own open dataset. Expected for each: the four sound rows of that
/// group and no NaN row.
#[test]
fn a_nan_smallest_row_is_left_out_of_an_area_that_its_row_groups_other_stored_boxes_meet() {
    let mut mismatches = vec![];
    for (file, axis, test) in [
        ("E1's file", Axis::X, "e9_x"),
        ("E2's file", Axis::Y, "e9_y"),
    ] {
        let groups = smallest_groups(axis);
        let rows = place(&groups);
        assert_eq!(nan_box_ids(&rows).len(), 2, "{file}: rows A and B hold NaN");
        let cases = row_group_areas(axis);
        for (name, a, group_rows) in &cases {
            assert_eq!(
                &model_ids(&rows, a),
                group_rows,
                "{file}, `{name}`: the model must give the four sound rows of the group"
            );
        }
        let areas: Vec<(&str, Bbox)> = cases.iter().map(|(n, a, _)| (*n, *a)).collect();
        let ds = open_file(test, &groups);
        run_areas(
            file,
            &ds,
            &rows,
            &areas,
            None,
            &|r, a| meets(&r.feat.b, a),
            &mut mismatches,
        );
    }
    assert_no_mismatch(mismatches);
}
