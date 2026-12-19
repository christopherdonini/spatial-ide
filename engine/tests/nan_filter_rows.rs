// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! `NAN-ROWS-UNDER-A-FLOAT-FILTER-DECIDED-ROW-BY-ROW-FULL-PREREGISTRATION.md`, section 4: the rows a
//! stream delivers under a float filter, over files that hold NaN, written here by the arrow-rs
//! writer (which leaves NaN out of a row group's min and max statistics) and, for T7, by DuckDB's own
//! `COPY`.
//!
//! The expected set is always computed in Rust from the values written, under DuckDB's own ordering:
//! NaN sorts above every number (infinity included), NaN equals NaN, and -0.0 equals 0.0. Every
//! stream goes through `Dataset::stream_with_cancel`, the engine's own producer.
//!
//! Each test gathers every disagreement and asserts the list is empty at the end, so one failing run
//! names every filter and case that lost or gained a row.

use std::cmp::Ordering;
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

use spatial_engine::cancel::CancelToken;
use spatial_engine::fixture::{configured_connection, LV95_PROJJSON};
use spatial_engine::{AdmittedPredicate, Bbox, Dataset, ViewportQuery, ID_COLUMN};

const NAN: f64 = f64::NAN;

fn dir_for(test: &str) -> PathBuf {
    let dir = std::env::temp_dir()
        .join("spatial-engine-nan-filter-rows")
        .join(test);
    std::fs::create_dir_all(&dir).expect("test folder");
    dir
}

fn wkb_point(x: f64, y: f64) -> Vec<u8> {
    let mut v = vec![1u8];
    v.extend_from_slice(&1u32.to_le_bytes());
    v.extend_from_slice(&x.to_le_bytes());
    v.extend_from_slice(&y.to_le_bytes());
    v
}

fn x_of(id: i64) -> f64 {
    2_600_000.0 + id as f64
}

fn y_of(id: i64) -> f64 {
    1_200_000.0 + id as f64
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

// ---------------------------------------------------------------------------------------------
// The writer: one `write` and one `flush` per group, so the groups are exactly the ones given.
// Row ids start at 1; row `id` sits at (2_600_000 + id, 1_200_000 + id).
// ---------------------------------------------------------------------------------------------

type Group = Vec<(f64, f64)>;

fn batch_for(
    schema: &Arc<Schema>,
    first_id: i64,
    vals: &[(f64, f64)],
    f32col: bool,
    with_g: bool,
) -> RecordBatch {
    let ids: Vec<i64> = (0..vals.len() as i64).map(|i| first_id + i).collect();
    let mut geoms = BinaryBuilder::new();
    let (mut xs, mut ys) = (vec![], vec![]);
    for id in &ids {
        geoms.append_value(wkb_point(x_of(*id), y_of(*id)));
        xs.push(x_of(*id));
        ys.push(y_of(*id));
    }
    let child = |name: &str| Field::new(name, DataType::Float64, false);
    let st = StructArray::new(
        Fields::from(vec![
            child("xmin"),
            child("ymin"),
            child("xmax"),
            child("ymax"),
        ]),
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
            vals.iter().map(|v| v.0 as f32).collect::<Vec<f32>>(),
        ))
    } else {
        Arc::new(Float64Array::from(
            vals.iter().map(|v| v.0).collect::<Vec<f64>>(),
        ))
    };
    let mut cols: Vec<ArrayRef> = vec![
        Arc::new(Int64Array::from(ids)),
        Arc::new(geoms.finish()),
        Arc::new(st),
        f,
    ];
    if with_g {
        cols.push(Arc::new(Float64Array::from(
            vals.iter().map(|v| v.1).collect::<Vec<f64>>(),
        )));
    }
    RecordBatch::try_new(schema.clone(), cols).unwrap()
}

fn write_file(path: &Path, groups: &[Group], f32col: bool, with_g: bool) {
    let child = |name: &str| Field::new(name, DataType::Float64, false);
    let bbox = Fields::from(vec![
        child("xmin"),
        child("ymin"),
        child("xmax"),
        child("ymax"),
    ]);
    let mut fields = vec![
        Field::new("id", DataType::Int64, false),
        Field::new("geometry", DataType::Binary, false),
        Field::new("bbox", DataType::Struct(bbox), false),
        Field::new(
            "f",
            if f32col {
                DataType::Float32
            } else {
                DataType::Float64
            },
            true,
        ),
    ];
    if with_g {
        fields.push(Field::new("g", DataType::Float64, true));
    }
    let schema = Arc::new(Schema::new(fields));
    let props = WriterProperties::builder()
        .set_max_row_group_row_count(Some(1_000_000))
        .set_key_value_metadata(Some(vec![KeyValue::new("geo".to_string(), geo_json())]))
        .build();
    let file = std::fs::File::create(path).unwrap();
    let mut w = ArrowWriter::try_new(file, schema.clone(), Some(props)).unwrap();
    let mut next_id = 1i64;
    for g in groups {
        w.write(&batch_for(&schema, next_id, g, f32col, with_g))
            .unwrap();
        next_id += g.len() as i64;
        w.flush().unwrap();
    }
    w.close().unwrap();
}

fn group_count(path: &Path) -> usize {
    let reader = SerializedFileReader::new(std::fs::File::open(path).unwrap()).unwrap();
    reader.metadata().num_row_groups()
}

fn fs(v: &[f64]) -> Group {
    v.iter().map(|f| (*f, 0.0)).collect()
}

// ---------------------------------------------------------------------------------------------
// DuckDB's ordering, as the model of what a filter must return.
// ---------------------------------------------------------------------------------------------

fn ord(x: f64, y: f64) -> Ordering {
    match (x.is_nan(), y.is_nan()) {
        (true, true) => Ordering::Equal,
        (true, false) => Ordering::Greater,
        (false, true) => Ordering::Less,
        _ => x.partial_cmp(&y).unwrap(),
    }
}
fn gt(x: f64, y: f64) -> bool {
    ord(x, y) == Ordering::Greater
}
fn ge(x: f64, y: f64) -> bool {
    ord(x, y) != Ordering::Less
}
fn lt(x: f64, y: f64) -> bool {
    ord(x, y) == Ordering::Less
}
fn le(x: f64, y: f64) -> bool {
    ord(x, y) != Ordering::Greater
}
fn eq(x: f64, y: f64) -> bool {
    ord(x, y) == Ordering::Equal
}
fn ne(x: f64, y: f64) -> bool {
    !eq(x, y)
}

#[derive(Clone, Copy)]
struct Row {
    id: i64,
    f: f64,
    g: f64,
}

type Rule = fn(&Row) -> bool;
type Filter = (&'static str, Rule);

fn rows_of(groups: &[Group], f32col: bool) -> Vec<Row> {
    let mut out = vec![];
    let mut id = 1i64;
    for g in groups {
        for (f, gg) in g {
            // The value actually stored: a Float32 column narrows `f`.
            let stored = if f32col { (*f as f32) as f64 } else { *f };
            out.push(Row {
                id,
                f: stored,
                g: *gg,
            });
            id += 1;
        }
    }
    out
}

fn std_filters() -> Vec<Filter> {
    vec![
        ("f > 0", |r| gt(r.f, 0.0)),
        ("f >= 0", |r| ge(r.f, 0.0)),
        ("f > 1e200", |r| gt(r.f, 1e200)),
        ("NOT (f > 0)", |r| !gt(r.f, 0.0)),
        ("f <> 1", |r| ne(r.f, 1.0)),
        ("f < 0", |r| lt(r.f, 0.0)),
        ("f <= 0", |r| le(r.f, 0.0)),
        ("f = -1", |r| eq(r.f, -1.0)),
        ("f BETWEEN 0 AND 2", |r| ge(r.f, 0.0) && le(r.f, 2.0)),
        ("f IN (1, 3)", |r| eq(r.f, 1.0) || eq(r.f, 3.0)),
    ]
}
fn s4_filters() -> Vec<Filter> {
    vec![
        ("f <> 1", |r| ne(r.f, 1.0)),
        ("f = 1", |r| eq(r.f, 1.0)),
        ("NOT (f = 1)", |r| !eq(r.f, 1.0)),
    ]
}
fn s5_filters() -> Vec<Filter> {
    vec![
        ("f > 0", |r| gt(r.f, 0.0)),
        ("f < 0", |r| lt(r.f, 0.0)),
        ("f <> 1", |r| ne(r.f, 1.0)),
        ("f = 1", |r| eq(r.f, 1.0)),
    ]
}
fn s6_filters() -> Vec<Filter> {
    vec![
        ("f > 0", |r| gt(r.f, 0.0)),
        ("f >= 0", |r| ge(r.f, 0.0)),
        ("f < 0", |r| lt(r.f, 0.0)),
        ("f = 0", |r| eq(r.f, 0.0)),
        ("f > 1e308", |r| gt(r.f, 1e308)),
        ("f < -1e308", |r| lt(r.f, -1e308)),
    ]
}
fn s7_filters() -> Vec<Filter> {
    vec![
        ("f > g", |r| gt(r.f, r.g)),
        ("f + 1 > 0", |r| gt(r.f + 1.0, 0.0)),
        ("f * 2 > g", |r| gt(r.f * 2.0, r.g)),
    ]
}

// ---------------------------------------------------------------------------------------------
// The engine's own stream, and the cases a filter is run under.
// ---------------------------------------------------------------------------------------------

fn drain(ds: &Dataset, q: &ViewportQuery) -> Result<Vec<i64>, String> {
    let mut stream = ds
        .stream_with_cancel(q, CancelToken::new())
        .map_err(|e| format!("stream refused: {e}"))?;
    let mut ids = Vec::new();
    let mut buf = Vec::new();
    while let Some(info) = stream.next_into(&mut buf) {
        if let Err(e) = info {
            return Err(format!("terminal error: {e}"));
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
            for r in 0..batch.num_rows() {
                ids.push(col.value(r) as i64);
            }
        }
        buf.clear();
    }
    ids.sort();
    Ok(ids)
}

#[derive(Clone, Copy, Debug)]
enum Case {
    /// `ViewportQuery::all`.
    All,
    /// A viewport holding the rows with ids `lo..=hi`.
    Area(i64, i64),
    /// `ViewportQuery::all` with a row limit.
    Limit(u64),
}

fn area(ds: &Dataset, lo: i64, hi: i64) -> ViewportQuery {
    ViewportQuery::viewport(
        Bbox {
            xmin: x_of(lo) - 0.5,
            ymin: y_of(lo) - 0.5,
            xmax: x_of(hi) + 0.5,
            ymax: y_of(hi) + 0.5,
        },
        ds.crs().identifier().to_string(),
    )
}

/// Streams every filter under every case and records each disagreement with DuckDB's ordering.
fn check(
    tag: &str,
    ds: &Dataset,
    rows: &[Row],
    filters: &[Filter],
    cases: &[Case],
    mismatches: &mut Vec<String>,
) {
    for (text, rule) in filters {
        let admitted = match AdmittedPredicate::admit(*text, ds) {
            Ok(a) => a,
            Err(e) => {
                mismatches.push(format!("{tag} `{text}`: admission refused: {e}"));
                continue;
            }
        };
        for case in cases {
            let (q, within): (ViewportQuery, Box<dyn Fn(i64) -> bool>) = match *case {
                Case::All => (ViewportQuery::all(), Box::new(|_| true)),
                Case::Area(lo, hi) => (area(ds, lo, hi), Box::new(move |id| id >= lo && id <= hi)),
                Case::Limit(n) => (ViewportQuery::all().with_limit(n), Box::new(|_| true)),
            };
            let expected: Vec<i64> = rows
                .iter()
                .filter(|r| within(r.id) && rule(r))
                .map(|r| r.id)
                .collect();
            let got = match drain(ds, &q.with_filter(admitted.clone())) {
                Ok(g) => g,
                Err(e) => {
                    mismatches.push(format!("{tag} `{text}` {case:?}: {e}"));
                    continue;
                }
            };
            let ok = match *case {
                // A limit has no order, so the delivered ids must be some of the right set and
                // number the lesser of the limit and the set's size.
                Case::Limit(n) => {
                    got.iter().all(|id| expected.contains(id))
                        && got.len() == (n as usize).min(expected.len())
                }
                _ => got == expected,
            };
            if !ok {
                mismatches.push(format!(
                    "{tag} `{text}` {case:?}: DuckDB's ordering gives {expected:?}, the stream gave {got:?}"
                ));
            }
        }
    }
}

fn open(path: &Path) -> Dataset {
    Dataset::open(path).expect("the file opens")
}

fn all_cases(rows: usize) -> Vec<Case> {
    vec![
        Case::All,
        Case::Area(1, rows as i64),
        Case::Area(2, 4),
        Case::Limit(2),
    ]
}

fn assert_no_mismatch(mismatches: Vec<String>) {
    assert!(
        mismatches.is_empty(),
        "{} disagreements with DuckDB's ordering:\n{}",
        mismatches.len(),
        mismatches.join("\n")
    );
}

// ---------------------------------------------------------------------------------------------
// T2
// ---------------------------------------------------------------------------------------------

/// T2: the probe's seven shapes, S1 to S7, each under every filter the probe named for it, and each
/// under `ViewportQuery::all`, a viewport holding every row, a viewport holding ids 2 to 4, and a row
/// limit of two. On main the rows a statistics-based drop loses make the first three cases fail for
/// the 14 filters of S1 to S4 the probe's unchanged way read as not equal.
#[test]
fn s1_to_s7_rows_follow_duckdbs_ordering_under_every_probed_filter() {
    let dir = dir_for("t2");
    #[allow(clippy::type_complexity)]
    let specs: Vec<(&str, Vec<Group>, bool, bool, Vec<Filter>)> = vec![
        (
            "S1",
            vec![fs(&[-2.0, NAN, -1.0])],
            false,
            false,
            std_filters(),
        ),
        (
            "S2",
            vec![fs(&[-2.0, NAN]), fs(&[1.0, NAN, 3.0])],
            false,
            false,
            std_filters(),
        ),
        (
            "S3",
            vec![fs(&[-2.0, NAN]), fs(&[1.0, NAN, 3.0])],
            true,
            false,
            std_filters(),
        ),
        (
            "S4",
            vec![fs(&[1.0, 1.0, NAN]), fs(&[2.0, NAN])],
            false,
            false,
            s4_filters(),
        ),
        (
            "S5",
            vec![fs(&[NAN, NAN]), fs(&[1.0, 2.0])],
            false,
            false,
            s5_filters(),
        ),
        (
            "S6",
            vec![
                fs(&[f64::NEG_INFINITY, -0.0, NAN]),
                fs(&[0.0, f64::INFINITY, NAN]),
            ],
            false,
            false,
            s6_filters(),
        ),
        (
            "S7",
            vec![
                vec![(1.0, 2.0), (NAN, 1.0), (3.0, NAN)],
                vec![(NAN, NAN), (-1.0, -2.0)],
            ],
            false,
            true,
            s7_filters(),
        ),
    ];
    let mut mismatches = vec![];
    for (tag, groups, f32col, with_g, filters) in specs {
        let path = dir.join(format!("{}.parquet", tag.to_lowercase()));
        write_file(&path, &groups, f32col, with_g);
        assert_eq!(group_count(&path), groups.len(), "{tag}: one group each");
        let rows = rows_of(&groups, f32col);
        check(
            tag,
            &open(&path),
            &rows,
            &filters,
            &all_cases(rows.len()),
            &mut mismatches,
        );
    }
    assert_no_mismatch(mismatches);
}

// ---------------------------------------------------------------------------------------------
// T3
// ---------------------------------------------------------------------------------------------

/// T3: six row groups, NaN in groups whose other values lie below and above the compared number, a
/// group that is all NaN, and two groups with no NaN; every case includes a viewport holding part of
/// the rows (ids 4 to 12, which cuts groups 2 and 6).
#[test]
fn a_file_of_six_row_groups_keeps_nan_rows_by_duckdbs_ordering() {
    let path = dir_for("t3").join("six-groups.parquet");
    let groups = vec![
        fs(&[-2.0, NAN]),
        fs(&[3.0, NAN, 5.0]),
        fs(&[NAN, NAN]),
        fs(&[-1.0, -3.0]),
        fs(&[2.0, 4.0]),
        fs(&[-5.0, NAN, 7.0]),
    ];
    write_file(&path, &groups, false, false);
    assert_eq!(group_count(&path), 6, "the file must hold six row groups");
    let rows = rows_of(&groups, false);
    let mut mismatches = vec![];
    let mut cases = all_cases(rows.len());
    cases.push(Case::Area(4, 12));
    check(
        "six groups",
        &open(&path),
        &rows,
        &std_filters(),
        &cases,
        &mut mismatches,
    );
    assert_no_mismatch(mismatches);
}

// ---------------------------------------------------------------------------------------------
// T4
// ---------------------------------------------------------------------------------------------

/// T4: the S3 shape, a Float32 column. The engine's filter text names the column, never a width, so
/// a Float32 column is contained exactly as a Float64 one is.
#[test]
fn a_float32_column_is_contained_as_a_float64_one() {
    let path = dir_for("t4").join("float32.parquet");
    let groups = vec![fs(&[-2.0, NAN]), fs(&[1.0, NAN, 3.0])];
    write_file(&path, &groups, true, false);
    assert_eq!(group_count(&path), 2);
    let rows = rows_of(&groups, true);
    let mut mismatches = vec![];
    check(
        "Float32",
        &open(&path),
        &rows,
        &std_filters(),
        &all_cases(rows.len()),
        &mut mismatches,
    );
    assert_no_mismatch(mismatches);
}

// ---------------------------------------------------------------------------------------------
// T5
// ---------------------------------------------------------------------------------------------

/// T5: a float column with no NaN, infinities and both zeros each in a group of their own. Whatever a
/// stream does for a column that holds NaN, it must change no row here.
#[test]
fn a_nan_free_float_column_keeps_its_rows() {
    let path = dir_for("t5").join("nan-free.parquet");
    let groups = vec![
        fs(&[f64::INFINITY, 1.0]),
        fs(&[f64::NEG_INFINITY, -2.0]),
        fs(&[-0.0, 3.0]),
        fs(&[0.0, -1.0]),
    ];
    write_file(&path, &groups, false, false);
    assert_eq!(group_count(&path), 4);
    let rows = rows_of(&groups, false);
    let mut filters = std_filters();
    filters.extend(s6_filters());
    let mut mismatches = vec![];
    check(
        "NaN-free",
        &open(&path),
        &rows,
        &filters,
        &all_cases(rows.len()),
        &mut mismatches,
    );
    assert_no_mismatch(mismatches);
}

// ---------------------------------------------------------------------------------------------
// T7
// ---------------------------------------------------------------------------------------------

/// T7: the probe's file C, written by DuckDB's own `COPY` (4096 rows, 2048 to a row group, NaN at ids
/// 2 and 2050), with the `geo` footer key and a `bbox` covering column carried so the engine opens
/// it. DuckDB's `COPY` wrote no smallest or largest value for the float column of the deciding
/// probe's file C (its statistics lines); this test was green on main in R2 and must stay green.
#[test]
fn a_duckdb_copy_written_file_gives_the_same_rows() {
    let path = dir_for("t7").join("duckdb-copy.parquet");
    let hex: String = wkb_point(x_of(0), y_of(0))
        .iter()
        .map(|b| format!("\\x{b:02X}"))
        .collect();
    let sql_path = path
        .to_string_lossy()
        .replace('\\', "/")
        .replace('\'', "''");
    let geo = geo_json().replace('\'', "''");
    let copy = format!(
        "COPY (SELECT i::BIGINT AS id, '{hex}'::BLOB AS geometry, \
         struct_pack(xmin := {x}::DOUBLE, ymin := {y}::DOUBLE, xmax := {x}::DOUBLE, ymax := {y}::DOUBLE) AS bbox, \
         (CASE WHEN i IN (2, 2050) THEN 'NaN'::DOUBLE WHEN i <= 2048 THEN -2.0::DOUBLE \
         WHEN i % 2 = 1 THEN 1.0::DOUBLE ELSE 3.0::DOUBLE END)::DOUBLE AS f \
         FROM range(1, 4097) t(i) ORDER BY i) TO '{sql_path}' \
         (FORMAT parquet, ROW_GROUP_SIZE 2048, KV_METADATA {{\"geo\": '{geo}'}})",
        x = x_of(0),
        y = y_of(0)
    );
    configured_connection()
        .expect("a configured connection")
        .execute_batch(&copy)
        .expect("DuckDB writes the file");
    assert_eq!(group_count(&path), 2, "the file must hold two row groups");
    let rows: Vec<Row> = (1..=4096i64)
        .map(|i| Row {
            id: i,
            f: if i == 2 || i == 2050 {
                NAN
            } else if i <= 2048 {
                -2.0
            } else if i % 2 == 1 {
                1.0
            } else {
                3.0
            },
            g: 0.0,
        })
        .collect();
    let mut mismatches = vec![];
    check(
        "DuckDB COPY",
        &open(&path),
        &rows,
        &std_filters(),
        &[Case::All, Case::Limit(5)],
        &mut mismatches,
    );
    assert_no_mismatch(mismatches);
}

// ---------------------------------------------------------------------------------------------
// T8
// ---------------------------------------------------------------------------------------------

/// T8: a filter that names no float column, over a file whose float column holds NaN. Its rows are
/// the ones the integer comparison gives.
#[test]
fn a_filter_naming_no_float_column_is_unchanged() {
    let path = dir_for("t8").join("integer-filter.parquet");
    let groups = vec![fs(&[-2.0, NAN]), fs(&[1.0, NAN, 3.0])];
    write_file(&path, &groups, false, false);
    let rows = rows_of(&groups, false);
    let filters: Vec<Filter> = vec![
        ("id > 2", |r| r.id > 2),
        ("id <= 3", |r| r.id <= 3),
        ("id = 4", |r| r.id == 4),
        ("id <> 2", |r| r.id != 2),
    ];
    let mut mismatches = vec![];
    check(
        "integer filter",
        &open(&path),
        &rows,
        &filters,
        &all_cases(rows.len()),
        &mut mismatches,
    );
    assert_no_mismatch(mismatches);
}
