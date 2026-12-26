// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! `COVERING-UNPLACED-ROWS-STATEMENT-AND-COUNT-FULL-PREREGISTRATION.md`, section 4: U1 to U15, the
//! rows of a file that a stored box cannot place, read by `Dataset::stream_unplaced_rows_with_cancel`
//! (ADR-038). U14 and U15 use only what main has; at the merge base each is run from a copy of this
//! file that holds it alone.
//!
//! The files are written here by the arrow-rs writer: one row group, a struct column `bbox` of four
//! members, two attributes (`name`, a string, and `n`, an integer) and a float column `f`. A row is
//! one of: a row the statement selects and delivers (`first`), a row it selects whose geometry the
//! decoder refuses (`refused`), a row it selects and leaves out by a guard, or a row with a placed
//! box that it does not select (`placed`). Every expected id is written beside its row in the test,
//! never computed by the code under test.

use std::path::{Path, PathBuf};
use std::sync::Arc;
use std::time::{Duration, Instant};

use arrow::array::{
    Array, ArrayRef, AsArray, BinaryBuilder, Decimal128Array, Float32Array, Float64Array,
    Int32Array, Int64Array, StringArray, StructArray,
};
use arrow::buffer::NullBuffer;
use arrow::datatypes::{DataType, Field, Fields, Float64Type, Schema};
use arrow::record_batch::RecordBatch;
use parquet::arrow::ArrowWriter;
use parquet::file::metadata::KeyValue;
use parquet::file::properties::WriterProperties;

use spatial_engine::cancel::CancelToken;
use spatial_engine::fixture::{
    encode_linestring, encode_multilinestring, encode_multipolygon, encode_point, LV95_PROJJSON,
};
use spatial_engine::wkb::encode_polygon;
use spatial_engine::{
    AdmittedPredicate, Bbox, Dataset, EngineError, IdentityDeclaration, UnplacedRowsOutcome,
    ViewportQuery, MAX_QUEUED_BATCHES, UNPLACED_ROWS_ROW_LIMIT,
};

const NAN: f64 = f64::NAN;
const INF: f64 = f64::INFINITY;
const X0: f64 = 2_600_000.0;
const Y0: f64 = 1_200_000.0;

// ---------------------------------------------------------------------------------------------
// The writer.
// ---------------------------------------------------------------------------------------------

#[derive(Clone, Copy, PartialEq, Debug)]
enum Enc {
    Point,
    Line,
    MultiLine,
    Polygon,
    MultiPolygon,
}

impl Enc {
    fn declared(self) -> &'static str {
        match self {
            Enc::Point => "Point",
            Enc::Line => "LineString",
            Enc::MultiLine => "MultiLineString",
            Enc::Polygon => "Polygon",
            Enc::MultiPolygon => "MultiPolygon",
        }
    }
}

/// The type of the four stored members.
#[derive(Clone, Copy)]
enum Member {
    F64,
    F32,
    I32,
    D128,
}

/// The stored covering of one row: the whole struct NULL, or its four members (xmin, ymin, xmax,
/// ymax), each of which may be NULL.
#[derive(Clone)]
enum Bx {
    NullStruct,
    Members([Option<f64>; 4]),
}

#[derive(Clone)]
struct Row {
    id: Option<i64>,
    geom: Option<Vec<u8>>,
    bx: Bx,
    name: Option<String>,
    n: i64,
    f: Option<f64>,
}

/// The geometry of row `id` that decodes, with its coordinates as the stream carries them.
fn good(enc: Enc, id: i64) -> (Vec<u8>, Vec<f64>) {
    let (x, y) = (X0 + id as f64 + 0.25, Y0 + id as f64 + 0.5);
    let flat = |ps: &[[f64; 2]]| -> Vec<f64> { ps.iter().flatten().copied().collect() };
    let ring = vec![
        [x, y],
        [x + 1.0, y],
        [x + 1.0, y + 1.0],
        [x, y + 1.0],
        [x, y],
    ];
    let ring2 = vec![[x + 5.0, y], [x + 6.0, y], [x + 6.0, y + 1.0], [x + 5.0, y]];
    match enc {
        Enc::Point => (encode_point(x, y), vec![x, y]),
        Enc::Line => {
            let l = [[x, y], [x + 1.0, y + 2.0]];
            (encode_linestring(&l), flat(&l))
        }
        Enc::MultiLine => {
            let (a, b) = (
                vec![[x, y], [x + 1.0, y]],
                vec![[x, y + 1.0], [x + 1.0, y + 2.0]],
            );
            let all: Vec<f64> = flat(&a).into_iter().chain(flat(&b)).collect();
            (encode_multilinestring(&[a, b]), all)
        }
        Enc::Polygon => (encode_polygon(std::slice::from_ref(&ring)), flat(&ring)),
        Enc::MultiPolygon => {
            let all: Vec<f64> = flat(&ring).into_iter().chain(flat(&ring2)).collect();
            (encode_multipolygon(&[vec![ring], vec![ring2]]), all)
        }
    }
}

/// A row the statement selects and delivers: its box is NULL, its geometry decodes.
fn first(enc: Enc, id: i64) -> Row {
    Row {
        id: Some(id),
        geom: Some(good(enc, id).0),
        bx: Bx::NullStruct,
        name: Some(format!("row-{id}")),
        n: id * 10,
        f: Some(1.0),
    }
}

/// A row with a placed box, which the statement does not select.
fn placed(enc: Enc, id: i64) -> Row {
    let (x, y) = (X0 + id as f64 + 0.25, Y0 + id as f64 + 0.5);
    Row {
        bx: Bx::Members([Some(x), Some(y), Some(x + 6.0), Some(y + 2.0)]),
        ..first(enc, id)
    }
}

impl Row {
    fn geom(mut self, g: Option<Vec<u8>>) -> Self {
        self.geom = g;
        self
    }
    fn bx(mut self, b: [Option<f64>; 4]) -> Self {
        self.bx = Bx::Members(b);
        self
    }
    fn name(mut self, s: Option<&str>) -> Self {
        self.name = s.map(str::to_string);
        self
    }
    fn f(mut self, f: Option<f64>) -> Self {
        self.f = f;
        self
    }
    fn id(mut self, id: Option<i64>) -> Self {
        self.id = id;
        self
    }
}

fn geo_json(enc: Enc, covering: bool) -> String {
    let cov = if covering {
        "\"covering\":{\"bbox\":{\"xmin\":[\"bbox\",\"xmin\"],\"ymin\":[\"bbox\",\"ymin\"],\
         \"xmax\":[\"bbox\",\"xmax\"],\"ymax\":[\"bbox\",\"ymax\"]}},"
    } else {
        ""
    };
    format!(
        "{{\"version\":\"1.1.0\",\"primary_column\":\"geometry\",\"columns\":{{\"geometry\":{{\
         \"encoding\":\"WKB\",\"geometry_types\":[\"{}\"],{cov}\"crs\":{}}}}}}}",
        enc.declared(),
        LV95_PROJJSON
    )
}

fn member_type(m: Member) -> DataType {
    match m {
        Member::F64 => DataType::Float64,
        Member::F32 => DataType::Float32,
        Member::I32 => DataType::Int32,
        Member::D128 => DataType::Decimal128(12, 2),
    }
}

fn member_array(m: Member, vals: &[Option<f64>]) -> ArrayRef {
    match m {
        Member::F64 => Arc::new(Float64Array::from(vals.to_vec())),
        Member::F32 => Arc::new(Float32Array::from(
            vals.iter().map(|v| v.map(|x| x as f32)).collect::<Vec<_>>(),
        )),
        Member::I32 => Arc::new(Int32Array::from(
            vals.iter().map(|v| v.map(|x| x as i32)).collect::<Vec<_>>(),
        )),
        Member::D128 => Arc::new(
            Decimal128Array::from(
                vals.iter()
                    .map(|v| v.map(|x| (x * 100.0) as i128))
                    .collect::<Vec<_>>(),
            )
            .with_precision_and_scale(12, 2)
            .unwrap(),
        ),
    }
}

fn write_file(path: &Path, enc: Enc, member: Member, covering: bool, rows: &[Row]) {
    let child = |name: &str| Field::new(name, member_type(member), true);
    let box_fields = Fields::from(vec![
        child("xmin"),
        child("ymin"),
        child("xmax"),
        child("ymax"),
    ]);
    let schema = Arc::new(Schema::new(vec![
        Field::new("id", DataType::Int64, true),
        Field::new("geometry", DataType::Binary, true),
        Field::new("bbox", DataType::Struct(box_fields.clone()), true),
        Field::new("name", DataType::Utf8, true),
        Field::new("n", DataType::Int64, false),
        Field::new("f", DataType::Float64, true),
    ]));
    let props = WriterProperties::builder()
        .set_max_row_group_row_count(Some(1_000_000))
        .set_key_value_metadata(Some(vec![KeyValue::new(
            "geo".to_string(),
            geo_json(enc, covering),
        )]))
        .build();
    let mut geoms = BinaryBuilder::new();
    for r in rows {
        match &r.geom {
            Some(g) => geoms.append_value(g),
            None => geoms.append_null(),
        }
    }
    let members = |i: usize| -> Vec<Option<f64>> {
        rows.iter()
            .map(|r| match &r.bx {
                Bx::NullStruct => None,
                Bx::Members(m) => m[i],
            })
            .collect()
    };
    let valid: Vec<bool> = rows
        .iter()
        .map(|r| matches!(r.bx, Bx::Members(_)))
        .collect();
    let st = StructArray::new(
        box_fields,
        (0..4).map(|i| member_array(member, &members(i))).collect(),
        Some(NullBuffer::from(valid)),
    );
    let cols: Vec<ArrayRef> = vec![
        Arc::new(Int64Array::from(
            rows.iter().map(|r| r.id).collect::<Vec<_>>(),
        )),
        Arc::new(geoms.finish()),
        Arc::new(st),
        Arc::new(StringArray::from(
            rows.iter().map(|r| r.name.clone()).collect::<Vec<_>>(),
        )),
        Arc::new(Int64Array::from(
            rows.iter().map(|r| r.n).collect::<Vec<_>>(),
        )),
        Arc::new(Float64Array::from(
            rows.iter().map(|r| r.f).collect::<Vec<_>>(),
        )),
    ];
    let mut w = ArrowWriter::try_new(
        std::fs::File::create(path).unwrap(),
        schema.clone(),
        Some(props),
    )
    .unwrap();
    w.write(&RecordBatch::try_new(schema, cols).unwrap())
        .unwrap();
    w.close().unwrap();
}

fn path_for(test: &str) -> PathBuf {
    let dir = std::env::temp_dir()
        .join("spatial-engine-unplaced-rows")
        .join(test);
    std::fs::create_dir_all(&dir).expect("test folder");
    dir.join("file.parquet")
}

fn open(test: &str, enc: Enc, member: Member, rows: &[Row]) -> Dataset {
    let path = path_for(test);
    write_file(&path, enc, member, true, rows);
    Dataset::open(&path).expect("the file opens")
}

fn open_f64(test: &str, enc: Enc, rows: &[Row]) -> Dataset {
    open(test, enc, Member::F64, rows)
}

// ---------------------------------------------------------------------------------------------
// The stream and what it delivered.
// ---------------------------------------------------------------------------------------------

#[derive(Default)]
struct Got {
    ids: Vec<u64>,
    names: Vec<Option<String>>,
    ns: Vec<i64>,
    flat: Vec<f64>,
    batches: usize,
    terminal: Option<EngineError>,
    outcome: Option<UnplacedRowsOutcome>,
    physical_id: u64,
    reused: bool,
}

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

fn flatten(arr: &ArrayRef, out: &mut Vec<f64>) {
    match arr.data_type() {
        DataType::Float64 => out.extend_from_slice(arr.as_primitive::<Float64Type>().values()),
        DataType::List(_) => flatten(arr.as_list::<i32>().values(), out),
        DataType::FixedSizeList(..) => flatten(arr.as_fixed_size_list().values(), out),
        other => panic!("unexpected geometry layer {other}"),
    }
}

/// Reads one batch's IPC bytes into `got`.
fn absorb(got: &mut Got, buf: &[u8]) {
    let reader =
        arrow::ipc::reader::StreamReader::try_new(std::io::Cursor::new(buf), None).unwrap();
    for batch in reader {
        let batch = batch.unwrap();
        let ids = batch
            .column_by_name("id")
            .unwrap()
            .as_primitive::<arrow::datatypes::UInt64Type>();
        got.ids.extend_from_slice(ids.values());
        flatten(batch.column_by_name("geometry").unwrap(), &mut got.flat);
        if let Some(c) = batch.column_by_name("name") {
            let c = arrow::compute::cast(c, &DataType::Utf8).unwrap();
            let c = c.as_string::<i32>();
            got.names
                .extend((0..c.len()).map(|i| (!c.is_null(i)).then(|| c.value(i).to_string())));
        }
        if let Some(c) = batch.column_by_name("n") {
            got.ns
                .extend_from_slice(c.as_primitive::<arrow::datatypes::Int64Type>().values());
        }
    }
}

fn drain(ds: &Dataset, mut stream: spatial_engine::BatchStream) -> Got {
    let mut got = Got::default();
    let facts = stream.connection_facts();
    got.physical_id = facts.physical_id;
    got.reused = facts.reused_an_existing_connection;
    let mut buf = Vec::new();
    while let Some(item) = stream.next_into(&mut buf) {
        match item {
            Ok(_) => {
                got.batches += 1;
                absorb(&mut got, &buf);
            }
            Err(e) => {
                got.terminal = Some(e);
                break;
            }
        }
        buf.clear();
    }
    got.outcome = stream.stats().unplaced_rows_outcome();
    drop(stream);
    until_idle(ds);
    got
}

fn try_run(
    ds: &Dataset,
    filter: Option<&str>,
    project: &[&str],
    limit: Option<u64>,
) -> Result<Got, EngineError> {
    let predicate =
        filter.map(|t| AdmittedPredicate::admit(t, ds).expect("the filter is admitted"));
    let names: Vec<String> = project.iter().map(|s| s.to_string()).collect();
    let projection = (!names.is_empty()).then(|| ds.admit_projection(&names).expect("admitted"));
    let stream = ds.stream_unplaced_rows_with_cancel(
        predicate,
        projection.as_ref(),
        limit,
        CancelToken::new(),
    )?;
    Ok(drain(ds, stream))
}

fn run(ds: &Dataset, filter: Option<&str>, project: &[&str], limit: Option<u64>) -> Got {
    try_run(ds, filter, project, limit).expect("the statement is issued")
}

fn sorted(mut v: Vec<u64>) -> Vec<u64> {
    v.sort();
    v
}

fn outcome(unread_rows: u64, row_limit_reached: bool) -> Option<UnplacedRowsOutcome> {
    Some(UnplacedRowsOutcome {
        unread_rows,
        row_limit_reached,
    })
}

/// The coordinates the stream must carry for the rows it delivered, in the order it delivered them.
fn expected_flat(enc: Enc, ids: &[u64]) -> Vec<f64> {
    ids.iter().flat_map(|&id| good(enc, id as i64).1).collect()
}

fn assert_clean(got: &Got) {
    assert!(
        got.terminal.is_none(),
        "the stream ended with {:?}",
        got.terminal
    );
}

// ---------------------------------------------------------------------------------------------
// U1 to U4: what the statement selects.
// ---------------------------------------------------------------------------------------------

/// A first-kind form of one member's stored box, as the row's four members.
fn form(kind: &str, i: usize, id: i64) -> [Option<f64>; 4] {
    let (x, y) = (X0 + id as f64, Y0 + id as f64);
    let mut b = [Some(x), Some(y), Some(x + 1.0), Some(y + 1.0)];
    match kind {
        "null" => b[i] = None,
        "nan" => b[i] = Some(NAN),
        "posinf" => b[i] = Some(INF),
        "neginf" => b[i] = Some(-INF),
        "inverted_x" => b = [Some(x + 5.0), Some(y), Some(x), Some(y + 1.0)],
        "inverted_y" => b = [Some(x), Some(y + 5.0), Some(x + 1.0), Some(y)],
        "degenerate" => b = [Some(x), Some(y), Some(x), Some(y)],
        _ => unreachable!(),
    }
    b
}

/// U1: the statement's text selects every first-kind row and no other, for every member type that
/// can hold the form. Rows 1, 17 and 18 are placed (18 with a real extent, 17 a point-sized box);
/// every other row is of the first kind, each in one of its forms, and every geometry decodes.
/// RECORDED MUTATION (M1, M2, M3) of `the_unplaced_rows_statement_returns_every_first_kind_row_and_no_other`, observed at commit 291101fb3; one edit, the named test(s) run by name, then reverted:
/// - M1: the xmax finite-test line removed from the statement. Red at "the double members' file": left
///   [2, 3, 4, 6, 7, 8, 10, 11, 12, 14, 15, 16], ids 5, 9 and 13 missing.
/// - M2: the term ` OR {ymin} > {ymax}` removed. Red at the same assertion: left [2, 3, ..., 15].
/// - M3: `IS DISTINCT FROM TRUE` made `= FALSE`, applied at all four members in the one statement
///   (the form says it once; the four lines are one change). Red at the same assertion: left
///   [7, 8, ..., 16], the rows with a NULL member missing.
#[test]
fn the_unplaced_rows_statement_returns_every_first_kind_row_and_no_other() {
    // (member, the rows' forms in id order from 1, the ids the statement must deliver)
    type Forms = Vec<(&'static str, usize)>;
    let all: Forms = vec![
        ("placed", 0),     // 1
        ("nullstruct", 0), // 2
        ("null", 0),       // 3 xmin NULL
        ("null", 1),       // 4 ymin NULL
        ("null", 2),       // 5 xmax NULL
        ("null", 3),       // 6 ymax NULL
        ("nan", 0),        // 7 xmin NaN
        ("nan", 1),        // 8 ymin NaN
        ("nan", 2),        // 9 xmax NaN
        ("nan", 3),        // 10 ymax NaN
        ("posinf", 0),     // 11 xmin +inf
        ("neginf", 1),     // 12 ymin -inf
        ("posinf", 2),     // 13 xmax +inf
        ("neginf", 3),     // 14 ymax -inf
        ("inverted_x", 0), // 15 xmin above xmax
        ("inverted_y", 0), // 16 ymin above ymax
        ("degenerate", 0), // 17 a box of one point: placed
        ("placed", 0),     // 18
    ];
    let ints: Forms = vec![
        ("placed", 0),     // 1
        ("nullstruct", 0), // 2
        ("null", 0),       // 3
        ("null", 1),       // 4
        ("null", 2),       // 5
        ("null", 3),       // 6
        ("inverted_x", 0), // 7
        ("inverted_y", 0), // 8
        ("degenerate", 0), // 9
    ];
    let cases: Vec<(&str, Member, Forms, Vec<u64>)> = vec![
        ("double", Member::F64, all.clone(), (2..=16).collect()),
        ("float", Member::F32, all, (2..=16).collect()),
        ("integer", Member::I32, ints.clone(), (2..=8).collect()),
        ("decimal", Member::D128, ints, (2..=8).collect()),
    ];
    for (name, member, forms, expected) in cases {
        let rows: Vec<Row> = forms
            .iter()
            .enumerate()
            .map(|(k, (kind, i))| {
                let id = k as i64 + 1;
                match *kind {
                    "placed" => placed(Enc::Point, id),
                    "nullstruct" => first(Enc::Point, id),
                    kind => first(Enc::Point, id).bx(form(kind, *i, id)),
                }
            })
            .collect();
        let ds = open(&format!("u1-{name}"), Enc::Point, member, &rows);
        let got = run(&ds, None, &[], None);
        assert_clean(&got);
        assert_eq!(
            sorted(got.ids.clone()),
            expected,
            "the {name} members' file"
        );
        assert_eq!(
            got.flat,
            expected_flat(Enc::Point, &got.ids),
            "the {name} members' file"
        );
        assert_eq!(got.outcome, outcome(0, false), "the {name} members' file");
    }
}

/// U2: an area over the whole file, and the unplaced rows, miss no row that decodes. Ids: 1 to 4
/// placed; 5 a NaN largest x (the area meets it); 6 a NaN smallest x; 7 a NULL struct; 8 an inverted
/// box the area meets; 9 a refused geometry and a NULL struct (counted); 10 a NULL geometry and a NaN
/// smallest x (left out by a guard); 11 a geometry of 5 bytes and a NULL largest y (left out).
#[test]
fn an_area_over_the_whole_file_and_the_unplaced_rows_together_miss_no_row_that_decodes() {
    let enc = Enc::Point;
    let mut trailing = encode_point(1.0, 2.0);
    trailing.push(0);
    let rows = vec![
        placed(enc, 1),
        placed(enc, 2),
        placed(enc, 3),
        placed(enc, 4),
        first(enc, 5).bx([Some(X0 + 5.0), Some(Y0 + 5.0), Some(NAN), Some(Y0 + 6.0)]),
        first(enc, 6).bx([Some(NAN), Some(Y0 + 6.0), Some(X0 + 7.0), Some(Y0 + 7.0)]),
        first(enc, 7),
        first(enc, 8).bx(form("inverted_x", 0, 8)),
        first(enc, 9).geom(Some(trailing)),
        first(enc, 10)
            .geom(None)
            .bx([Some(NAN), Some(Y0), Some(X0 + 1.0), Some(Y0 + 1.0)]),
        first(enc, 11).geom(Some(vec![1, 1, 0, 0, 0])).bx([
            Some(X0),
            Some(Y0),
            Some(X0 + 1.0),
            None,
        ]),
    ];
    let ds = open_f64("u2", enc, &rows);
    let whole = Bbox {
        xmin: X0 - 1.0e6,
        ymin: Y0 - 1.0e6,
        xmax: X0 + 1.0e6,
        ymax: Y0 + 1.0e6,
    };
    let area = drain(
        &ds,
        ds.stream_with_cancel(
            &ViewportQuery {
                bbox: Some(whole),
                bbox_crs: None,
                limit: None,
                filter: None,
            },
            CancelToken::new(),
        )
        .expect("the area's stream"),
    );
    assert_clean(&area);
    assert_eq!(
        sorted(area.ids.clone()),
        vec![1, 2, 3, 4, 5, 8],
        "what the area's query reads"
    );
    let un = run(&ds, None, &[], None);
    assert_clean(&un);
    assert_eq!(
        sorted(un.ids.clone()),
        vec![5, 6, 7, 8],
        "what the statement delivers"
    );
    assert_eq!(
        un.outcome,
        outcome(1, false),
        "row 9 is counted, rows 10 and 11 are left out"
    );
    // The ids a guard left out or the decoder refused, listed beforehand.
    let (counted, left_out) = (vec![9u64], vec![10u64, 11]);
    let covered: std::collections::BTreeSet<u64> =
        area.ids.iter().chain(un.ids.iter()).copied().collect();
    let neither: Vec<u64> = (1..=11u64).filter(|id| !covered.contains(id)).collect();
    assert_eq!(
        neither,
        [counted, left_out].concat(),
        "the ids in neither set are the listed ones"
    );
}

/// U3: the user's filter is applied, and a NULL answer leaves a row out. Rows 2 and 6 are the only
/// first-kind rows whose `name` is 'a'. Row 5's box is inverted: without the paren pair round the
/// statement's six terms its inverted-order term would keep it whatever the filter says.
/// RECORDED MUTATION (M4), observed at commit 291101fb3; one edit, the named test(s) run by name, then reverted:
/// - M4: the parentheses round the six terms removed (both characters, the opening and the closing
///   one, as one change). Red at `left == right`: left [2, 3, 4, 5, 6], the user's filter binding to
///   the first term only.
#[test]
fn the_users_filter_is_applied_to_the_unplaced_rows_and_a_null_answer_leaves_a_row_out() {
    let enc = Enc::Point;
    let rows = vec![
        placed(enc, 1).name(Some("a")),
        first(enc, 2).name(Some("a")),
        first(enc, 3).name(Some("b")),
        first(enc, 4).name(None),
        first(enc, 5).name(Some("b")).bx(form("inverted_x", 0, 5)),
        first(enc, 6).name(Some("a")).bx(form("nan", 3, 6)),
    ];
    let ds = open_f64("u3", enc, &rows);
    let got = run(&ds, Some("name = 'a'"), &[], None);
    assert_clean(&got);
    assert_eq!(sorted(got.ids), vec![2, 6]);
}

/// U4: a filter on a float column that holds NaN keeps the right unplaced rows. DuckDB orders NaN
/// above every number, so `f > 2` keeps the NaN row. Rows: 1 placed (f NaN, not selected); 2 NaN;
/// 3 is 5.0; 4 is -1.0; 5 is NULL; 6 is 100.0.
#[test]
fn a_filter_on_a_float_column_holding_nan_keeps_the_right_unplaced_rows() {
    let enc = Enc::Point;
    let rows = vec![
        placed(enc, 1).f(Some(NAN)),
        first(enc, 2).f(Some(NAN)),
        first(enc, 3).f(Some(5.0)),
        first(enc, 4).f(Some(-1.0)),
        first(enc, 5).f(None),
        first(enc, 6).f(Some(100.0)),
    ];
    let ds = open_f64("u4", enc, &rows);
    let gt = run(&ds, Some("f > 2"), &[], None);
    assert_clean(&gt);
    assert_eq!(sorted(gt.ids), vec![2, 3, 6], "f > 2");
    let lt = run(&ds, Some("f < 2"), &[], None);
    assert_clean(&lt);
    assert_eq!(sorted(lt.ids), vec![4], "f < 2");
}

// ---------------------------------------------------------------------------------------------
// U5 to U7: a refused row, an attribute run, a guard.
// ---------------------------------------------------------------------------------------------

fn hdr(kind: u32) -> Vec<u8> {
    let mut v = vec![1u8];
    v.extend_from_slice(&kind.to_le_bytes());
    v
}

fn u32le(v: u32) -> Vec<u8> {
    v.to_le_bytes().to_vec()
}

fn pos(x: f64, y: f64) -> Vec<u8> {
    [x.to_le_bytes(), y.to_le_bytes()].concat()
}

/// The bytes of a refusal that is raised before the rest is read, padded to the 21 bytes under which
/// a guard would leave the row out instead.
fn padded(mut v: Vec<u8>) -> Vec<u8> {
    while v.len() < 21 {
        v.push(0);
    }
    v
}

fn cat(parts: &[Vec<u8>]) -> Vec<u8> {
    parts.concat()
}

const FLAGS: u32 = 0x2000_0000;

/// The 31 refusals of the architect's table, by number, each as a row's bytes in an encoding that
/// meets it. A refusal that appends before it is raised (a second ring or part read, a polygon's
/// trailing bytes) is the kind a builder that keeps partial values would leak into the next row.
fn refusals() -> Vec<(u32, Enc, Vec<u8>)> {
    let sq = |x: f64| vec![[x, 0.0], [x + 1.0, 0.0], [x + 1.0, 1.0], [x, 0.0]];
    let ring_bytes = |ps: &[[f64; 2]]| -> Vec<u8> {
        cat(&[
            u32le(ps.len() as u32),
            ps.iter().flat_map(|p| pos(p[0], p[1])).collect(),
        ])
    };
    let a_polygon = encode_polygon(&[sq(0.0)]);
    let a_line = encode_linestring(&[[0.0, 0.0], [1.0, 1.0]]);
    let mut v = Vec::new();
    // 1, 3: the reader, in every encoding that can meet them (a point is never short of its 21 bytes).
    for enc in [
        Enc::Polygon,
        Enc::MultiPolygon,
        Enc::Point,
        Enc::Line,
        Enc::MultiLine,
    ] {
        v.push((1, enc, padded(vec![2])));
    }
    for (enc, kind) in [
        (Enc::Polygon, 3u32),
        (Enc::MultiPolygon, 6),
        (Enc::Line, 2),
        (Enc::MultiLine, 5),
    ] {
        // a count of 100 that the bytes do not hold
        v.push((3, enc, cat(&[hdr(kind), u32le(100), vec![0; 12]])));
    }
    // 2: a part's own byte-order byte.
    v.push((
        2,
        Enc::MultiPolygon,
        padded(cat(&[hdr(6), u32le(1), vec![2]])),
    ));
    v.push((2, Enc::MultiLine, padded(cat(&[hdr(5), u32le(1), vec![2]]))));
    // 4 to 9: a polygon.
    v.push((4, Enc::Polygon, padded(hdr(FLAGS | 3))));
    v.push((5, Enc::Polygon, padded(hdr(2))));
    v.push((6, Enc::Polygon, padded(cat(&[hdr(3), u32le(0)]))));
    v.push((
        7,
        Enc::Polygon,
        cat(&[hdr(3), u32le(1), ring_bytes(&sq(0.0)[..3])]),
    ));
    // a good first ring, then a ring that is not closed
    let open_ring = [[0.0, 0.0], [1.0, 0.0], [1.0, 1.0], [0.0, 1.0]];
    v.push((
        8,
        Enc::Polygon,
        cat(&[
            hdr(3),
            u32le(2),
            ring_bytes(&sq(0.0)),
            ring_bytes(&open_ring),
        ]),
    ));
    v.push((9, Enc::Polygon, cat(&[a_polygon.clone(), vec![0; 3]])));
    // 7, 8 again through the multipolygon's own part reader.
    v.push((
        7,
        Enc::MultiPolygon,
        cat(&[
            hdr(6),
            u32le(1),
            hdr(3),
            u32le(1),
            ring_bytes(&sq(0.0)[..3]),
        ]),
    ));
    v.push((
        8,
        Enc::MultiPolygon,
        cat(&[
            hdr(6),
            u32le(1),
            hdr(3),
            u32le(2),
            ring_bytes(&sq(0.0)),
            ring_bytes(&open_ring),
        ]),
    ));
    // 10 to 16: a multipolygon.
    v.push((10, Enc::MultiPolygon, padded(hdr(FLAGS | 6))));
    v.push((11, Enc::MultiPolygon, padded(hdr(2))));
    v.push((12, Enc::MultiPolygon, padded(cat(&[hdr(6), u32le(0)]))));
    v.push((
        13,
        Enc::MultiPolygon,
        padded(cat(&[hdr(6), u32le(1), hdr(FLAGS | 3)])),
    ));
    v.push((
        14,
        Enc::MultiPolygon,
        padded(cat(&[hdr(6), u32le(1), hdr(2)])),
    ));
    // a good first part, then a part with zero rings
    v.push((
        15,
        Enc::MultiPolygon,
        cat(&[hdr(6), u32le(2), a_polygon, hdr(3), u32le(0)]),
    ));
    v.push((
        16,
        Enc::MultiPolygon,
        cat(&[encode_multipolygon(&[vec![sq(0.0)]]), vec![0; 3]]),
    ));
    // 17 to 20: a point. 19's NaN differs in its bits from the empty Point a guard leaves out.
    v.push((17, Enc::Point, cat(&[hdr(FLAGS | 1), pos(1.0, 2.0)])));
    v.push((18, Enc::Point, cat(&[hdr(2), pos(1.0, 2.0)])));
    v.push((
        19,
        Enc::Point,
        cat(&[hdr(1), pos(f64::from_bits(0x7FF8_0000_0000_0001), 5.0)]),
    ));
    v.push((20, Enc::Point, cat(&[encode_point(1.0, 2.0), vec![0; 3]])));
    // 21 to 24: a linestring.
    v.push((21, Enc::Line, padded(hdr(FLAGS | 2))));
    v.push((22, Enc::Line, padded(hdr(3))));
    v.push((23, Enc::Line, cat(&[hdr(2), u32le(1), pos(1.0, 1.0)])));
    v.push((24, Enc::Line, cat(&[a_line.clone(), vec![0; 2]])));
    // 25 to 31: a multilinestring.
    v.push((25, Enc::MultiLine, padded(hdr(FLAGS | 5))));
    v.push((26, Enc::MultiLine, padded(hdr(3))));
    v.push((27, Enc::MultiLine, padded(cat(&[hdr(5), u32le(0)]))));
    v.push((
        28,
        Enc::MultiLine,
        padded(cat(&[hdr(5), u32le(1), hdr(FLAGS | 2)])),
    ));
    v.push((29, Enc::MultiLine, padded(cat(&[hdr(5), u32le(1), hdr(3)]))));
    // a good first part, then a part of one position
    v.push((
        30,
        Enc::MultiLine,
        cat(&[
            hdr(5),
            u32le(2),
            a_line.clone(),
            hdr(2),
            u32le(1),
            pos(1.0, 1.0),
        ]),
    ));
    v.push((
        31,
        Enc::MultiLine,
        cat(&[
            encode_multilinestring(&[vec![[0.0, 0.0], [1.0, 1.0]]]),
            vec![0; 2],
        ]),
    ));
    v
}

/// U5: every one of the 31 refusals is counted once, and the row after it arrives whole, with the
/// coordinates the decoder would have given it alone. One file per encoding: a delivered row, a
/// refused one, and so on, and a delivered row last.
/// RECORDED MUTATION (M5, M6), observed at commit 291101fb3; one edit, the named test(s) run by name, then reverted:
/// - M5: `PolygonBuilder::push_wkb`'s cut-back made `if false {`. Red: "the stream ended with
///   Some(Arrow(\"record batch: Invalid argument error: all columns in a record batch must have the
///   same length\"))".
/// - M6: `MultiPolygonBuilder::push_wkb`'s cut-back made `if false {`. Red at "MultiPolygon: no
///   coordinate of a refused row is carried".
#[test]
fn a_refused_row_is_counted_and_the_next_row_arrives_whole_for_every_refusal() {
    let all = refusals();
    let numbers: std::collections::BTreeSet<u32> = all.iter().map(|r| r.0).collect();
    assert_eq!(
        numbers,
        (1..=31).collect(),
        "every refusal of the table is a row of some file"
    );
    for enc in [
        Enc::Polygon,
        Enc::MultiPolygon,
        Enc::Point,
        Enc::Line,
        Enc::MultiLine,
    ] {
        let cases: Vec<&(u32, Enc, Vec<u8>)> = all.iter().filter(|r| r.1 == enc).collect();
        let mut rows = vec![];
        let mut delivered = vec![];
        for (k, (_, _, bytes)) in cases.iter().enumerate() {
            let id = 2 * k as i64 + 1;
            rows.push(first(enc, id));
            delivered.push(id as u64);
            rows.push(first(enc, id + 1).geom(Some(bytes.clone())));
        }
        let last = 2 * cases.len() as i64 + 1;
        rows.push(first(enc, last));
        delivered.push(last as u64);
        let ds = open_f64(&format!("u5-{enc:?}"), enc, &rows);
        let got = run(&ds, None, &["name", "n"], None);
        let numbers: Vec<u32> = cases.iter().map(|c| c.0).collect();
        assert_clean(&got);
        assert_eq!(
            sorted(got.ids.clone()),
            delivered,
            "{enc:?}: the delivered rows (refusals {numbers:?})"
        );
        assert_eq!(
            got.outcome,
            outcome(cases.len() as u64, false),
            "{enc:?}: one count for each of {numbers:?}"
        );
        assert_eq!(
            got.flat,
            expected_flat(enc, &got.ids),
            "{enc:?}: no coordinate of a refused row is carried"
        );
        let want_names: Vec<Option<String>> =
            got.ids.iter().map(|id| Some(format!("row-{id}"))).collect();
        assert_eq!(got.names, want_names, "{enc:?}");
    }
}

/// U6: a counted or left-out row moves no attribute to another row. Every row carries `row-<id>` and
/// `10 * id`; the rows between delivered ones are refused (counted) or left out by a guard, and a
/// delivered row's attributes are those of its own id.
/// RECORDED MUTATION (M7, M8), observed at commit 291101fb3; one edit, the named test(s) run by name, then reverted:
/// - M7: in the decoder-refusal arm, the two lines that cut the attribute run (`push_attr_run` and
///   `run_start = row + 1`) removed. Red: "the stream ended with Some(EncodingMismatch { claimed:
///   \"attribute `name` has 6 row(s)\", found: \"10 row(s)\" })".
/// - M8: the same two lines removed from the guard arm. Red with the same error, found 9 rows.
#[test]
fn a_counted_or_left_out_row_moves_no_attribute_to_another_row() {
    let enc = Enc::Point;
    let mut trailing = encode_point(1.0, 2.0);
    trailing.push(0);
    // 1 and 2 delivered; 3 refused; 4 NULL geometry; 5 delivered; 6 and 7 refused; 8 short; 9 delivered;
    // 10 an empty Point; 11 delivered; 12 refused; 13 delivered.
    let rows = vec![
        first(enc, 1),
        first(enc, 2),
        first(enc, 3).geom(Some(trailing.clone())),
        first(enc, 4).geom(None),
        first(enc, 5),
        first(enc, 6).geom(Some(trailing.clone())),
        first(enc, 7).geom(Some(trailing.clone())),
        first(enc, 8).geom(Some(vec![1, 1, 0])),
        first(enc, 9),
        first(enc, 10).geom(Some(cat(&[hdr(1), pos(NAN, NAN)]))),
        first(enc, 11),
        first(enc, 12).geom(Some(trailing)),
        first(enc, 13),
    ];
    let ds = open_f64("u6", enc, &rows);
    let got = run(&ds, None, &["name", "n"], None);
    assert_clean(&got);
    assert_eq!(got.ids, vec![1, 2, 5, 9, 11, 13]);
    let names: Vec<Option<String>> = got.ids.iter().map(|id| Some(format!("row-{id}"))).collect();
    assert_eq!(got.names, names);
    assert_eq!(
        got.ns,
        got.ids.iter().map(|&id| id as i64 * 10).collect::<Vec<_>>()
    );
    assert_eq!(got.outcome, outcome(4, false));
}

/// U7: a NULL geometry, one under 21 bytes and an empty Point in either byte order are left out and
/// not counted, in a point file and in a polygon file (the empty Point is not a refusal of the
/// polygon's own reading, because the guard comes first).
/// RECORDED MUTATION (M10), observed at commit 291101fb3; one edit, the named test(s) run by name, then reverted:
/// - M10: `unread_rows += 1;` added to the guard arm. Red at `left == right: Point`: left
///   Some(UnplacedRowsOutcome { unread_rows: 5, row_limit_reached: false }).
#[test]
fn a_null_a_short_and_an_empty_point_geometry_are_left_out_and_not_counted() {
    let empty_le = cat(&[hdr(1), pos(NAN, NAN)]);
    let empty_be = cat(&[
        vec![0u8, 0, 0, 0, 1],
        0x7FF8_0000_0000_0000u64.to_be_bytes().to_vec(),
        0x7FF8_0000_0000_0000u64.to_be_bytes().to_vec(),
    ]);
    assert_eq!((empty_le.len(), empty_be.len()), (21, 21));
    for enc in [Enc::Point, Enc::Polygon] {
        let rows = vec![
            first(enc, 1),
            first(enc, 2).geom(None),
            first(enc, 3).geom(Some(vec![0; 20])),
            first(enc, 4).geom(Some(vec![1, 3, 0, 0, 0, 0, 0, 0, 0])),
            first(enc, 5).geom(Some(empty_le.clone())),
            first(enc, 6).geom(Some(empty_be.clone())),
            first(enc, 7),
        ];
        let ds = open_f64(&format!("u7-{enc:?}"), enc, &rows);
        let got = run(&ds, None, &[], None);
        assert_clean(&got);
        assert_eq!(sorted(got.ids), vec![1, 7], "{enc:?}");
        assert_eq!(got.outcome, outcome(0, false), "{enc:?}");
    }
}

// ---------------------------------------------------------------------------------------------
// U8: what stops the stream.
// ---------------------------------------------------------------------------------------------

fn open_unchecked(test: &str, enc: Enc, rows: &[Row]) -> Dataset {
    let path = path_for(test);
    write_file(&path, enc, Member::F64, true, rows);
    let mut d = IdentityDeclaration::new("id", "test", "2026-12-23");
    d.skip_uniqueness_check = true;
    Dataset::open_with_declared_identity(&path, d, &CancelToken::new()).expect("the file opens")
}

/// U8: a failure that is not a decoder's refusal stops the stream by name, with no outcome. A NULL id
/// and a negative id are read a chunk at a time before the guards, so a NULL id on a row a guard
/// would leave out stops it too. A feature over the batch ceiling stops it, by its id.
#[test]
fn a_failure_that_is_not_a_decoders_refusal_stops_the_unplaced_rows_by_name() {
    let enc = Enc::Point;
    let query_error = |got: &Got, needle: &str, what: &str| {
        match &got.terminal {
            Some(EngineError::Query(m)) => assert!(m.contains(needle), "{what}: {m}"),
            other => panic!("{what}: expected a query error, got {other:?}"),
        }
        assert_eq!(got.outcome, None, "{what}");
    };
    let ds = open_unchecked(
        "u8-null",
        enc,
        &[first(enc, 1), first(enc, 2).id(None), first(enc, 3)],
    );
    query_error(&run(&ds, None, &[], None), "null value", "a NULL id");
    let ds = open_unchecked(
        "u8-negative",
        enc,
        &[first(enc, 1), first(enc, 2).id(Some(-7)), first(enc, 3)],
    );
    query_error(&run(&ds, None, &[], None), "negative", "a negative id");
    let ds = open_unchecked(
        "u8-null-guarded",
        enc,
        &[
            first(enc, 1),
            first(enc, 2).id(None).geom(None),
            first(enc, 3),
        ],
    );
    query_error(
        &run(&ds, None, &[], None),
        "null value",
        "a NULL id on a row a guard leaves out",
    );

    // One feature of 300,000 positions: over the 4 MiB ceiling on its own.
    let ring: Vec<[f64; 2]> = (0..299_999)
        .map(|i| [X0 + (i % 1000) as f64, Y0 + (i / 1000) as f64])
        .chain(std::iter::once([X0, Y0]))
        .collect();
    let huge = encode_polygon(&[ring]);
    let rows = vec![
        first(Enc::Polygon, 1),
        first(Enc::Polygon, 2).geom(Some(huge)),
        first(Enc::Polygon, 3),
    ];
    let ds = open_f64("u8-huge", Enc::Polygon, &rows);
    let got = run(&ds, None, &[], None);
    match &got.terminal {
        Some(EngineError::FeatureTooLarge { id, .. }) => assert_eq!(*id, 2),
        other => panic!("expected FeatureTooLarge for row 2, got {other:?}"),
    }
    assert_eq!(got.outcome, None);
}

// ---------------------------------------------------------------------------------------------
// U9, U10: the limit.
// ---------------------------------------------------------------------------------------------

/// The names `first` gives the rows `ids`, in that order.
fn own_names(ids: &[u64]) -> Vec<Option<String>> {
    ids.iter().map(|id| Some(format!("row-{id}"))).collect()
}

/// A file of `count` rows of the first kind, every geometry decoding.
fn many(test: &str, count: i64) -> Dataset {
    let rows: Vec<Row> = (1..=count)
        .map(|id| first(Enc::Point, id).name(None))
        .collect();
    open_f64(test, Enc::Point, &rows)
}

/// U9: the limit. The constant is 100,000. Rows: 1 a NULL geometry; 2, 3 delivered; 4 an empty Point;
/// 5 delivered; 6 refused; 7 and 8 delivered. Six rows reach the decoder; the guarded rows do not
/// count. A request limit of 6 or more ends complete; below it stops after that many rows, with the
/// refused row counted where it came before the stop.
/// RECORDED MUTATION (M11, M12, M21) of `the_row_limit_stops_the_unplaced_rows_and_says_so_and_a_file_of_exactly_the_limit_does_not`, observed at commit 291101fb3; one edit, the named test(s) run by name, then reverted:
/// - M11: the limit said at exactly n, applied as `row_limit_reached || rows_to_decoder >= limit` in
///   the outcome recorded at the clean end (not as an earlier stop). Red at `limit Some(6)`: left
///   Some(UnplacedRowsOutcome { unread_rows: 1, row_limit_reached: true }).
/// - M12: `rows_to_decoder += 1;` added to the guard arm. Red at `limit Some(3)`: left [2, 3].
/// - M21: the outcome's recording made `if false && ...`. Red at `limit Some(3)`: left None.
/// - M23, observed at commit a1d9ed8a5: in `produce`, in the arm where `rows_to_decoder >= limit`, the line
///   `pending.push_attr_run(&chunk_attrs, run_start, row);` removed. Red at the projected cases, the first of
///   them (the test panics at its first failure; the cases without columns do not fail on it): "the stream
///   ended with Some(EncodingMismatch { claimed: \"attribute `name` has 3 row(s)\", found: \"2 row(s)\" })".
#[test]
fn the_row_limit_stops_the_unplaced_rows_and_says_so_and_a_file_of_exactly_the_limit_does_not() {
    assert_eq!(UNPLACED_ROWS_ROW_LIMIT, 100_000);
    let enc = Enc::Point;
    let mut trailing = encode_point(1.0, 2.0);
    trailing.push(0);
    let rows = vec![
        first(enc, 1).geom(None),
        first(enc, 2),
        first(enc, 3),
        first(enc, 4).geom(Some(cat(&[hdr(1), pos(NAN, NAN)]))),
        first(enc, 5),
        first(enc, 6).geom(Some(trailing)),
        first(enc, 7),
        first(enc, 8),
    ];
    let ds = open_f64("u9-small", enc, &rows);
    // (request limit, delivered ids, unread, reached)
    let cases: [(Option<u64>, Vec<u64>, u64, bool); 7] = [
        (Some(3), vec![2, 3, 5], 0, true),
        (Some(4), vec![2, 3, 5], 1, true),
        (Some(5), vec![2, 3, 5, 7], 1, true),
        (Some(6), vec![2, 3, 5, 7, 8], 1, false),
        (Some(7), vec![2, 3, 5, 7, 8], 1, false),
        (Some(300_000), vec![2, 3, 5, 7, 8], 1, false),
        (None, vec![2, 3, 5, 7, 8], 1, false),
    ];
    // The same file with `name` and `n` projected: every row delivered carries its own columns.
    for i in [0, 1, 2, 6] {
        let (limit, ids, unread, reached) = cases[i].clone();
        let got = run(&ds, None, &["name", "n"], limit);
        assert_clean(&got);
        assert_eq!(sorted(got.ids.clone()), ids, "projected, limit {limit:?}");
        assert_eq!(
            got.outcome,
            outcome(unread, reached),
            "projected, limit {limit:?}"
        );
        assert_eq!(
            got.ns,
            got.ids.iter().map(|id| 10 * *id as i64).collect::<Vec<_>>()
        );
        assert_eq!(got.names, own_names(&got.ids), "projected, limit {limit:?}");
    }
    for (limit, ids, unread, reached) in cases {
        let got = run(&ds, None, &[], limit);
        assert_clean(&got);
        assert_eq!(sorted(got.ids), ids, "limit {limit:?}");
        assert_eq!(got.outcome, outcome(unread, reached), "limit {limit:?}");
    }

    // The declared limit itself: a file of exactly 100,000 rows ends complete, one of 100,001 stops.
    let exact = many("u9-exact", 100_000);
    let got = run(&exact, None, &[], None);
    assert_clean(&got);
    assert_eq!(
        (got.ids.len(), got.outcome),
        (100_000, outcome(0, false)),
        "exactly the limit"
    );
    let over = many("u9-over", 100_001);
    for limit in [None, Some(200_000), Some(100_000)] {
        let got = run(&over, None, &[], limit);
        assert_clean(&got);
        assert_eq!(
            (got.ids.len(), got.outcome),
            (100_000, outcome(0, true)),
            "limit {limit:?}"
        );
    }
    // Past the first chunks, with `name` projected: every name is its own row's.
    let named: Vec<Row> = (1..=100_001).map(|id| first(Enc::Point, id)).collect();
    let got = run(
        &open_f64("u9-over-named", Enc::Point, &named),
        None,
        &["name"],
        None,
    );
    assert_clean(&got);
    assert_eq!((got.ids.len(), got.outcome), (100_000, outcome(0, true)));
    assert_eq!(got.names, own_names(&got.ids));
    let got = run(&over, None, &[], Some(10));
    assert_eq!(
        (got.ids.len(), got.outcome),
        (10, outcome(0, true)),
        "below the limit"
    );
}

/// U10: a statement stopped at its limit gives up its connection, and the next query runs. A control
/// first: two statements that end complete use one physical connection.
/// RECORDED MUTATION (M13), observed at commit 291101fb3; one edit, the named test(s) run by name, then reverted:
/// - M13: the arm `Ok(()) if stopped_at_the_limit => drop(lease),` removed. Red: "the connection that
///   stopped at the limit was given up" (`left != right` failed, left 1, right 1).
#[test]
fn a_statement_stopped_at_its_limit_gives_up_its_connection_and_the_next_query_runs() {
    let ds = many("u10", 50);
    let a = run(&ds, None, &[], None);
    let b = run(&ds, None, &[], None);
    assert_eq!(outcome(0, false), a.outcome);
    assert_eq!(
        a.physical_id, b.physical_id,
        "a statement that ended complete returned its connection"
    );
    let stopped = run(&ds, None, &[], Some(10));
    assert_eq!(stopped.outcome, outcome(0, true));
    assert_eq!(
        stopped.physical_id, a.physical_id,
        "it ran on the connection that was idle"
    );
    let next = run(&ds, None, &[], None);
    assert_ne!(
        next.physical_id, stopped.physical_id,
        "the connection that stopped at the limit was given up"
    );
    assert!(!next.reused, "the next statement opened a new connection");
    assert_clean(&next);
    assert_eq!(sorted(next.ids), (1..=50).collect::<Vec<u64>>());
    assert_eq!(next.outcome, outcome(0, false));
}

// ---------------------------------------------------------------------------------------------
// U11, U12: cancel and a changed source. A file of 5,000 rows, each with a 4 KiB string, gives far
// more batches than the queue holds, so the producer is still reading when the consumer acts.
// ---------------------------------------------------------------------------------------------

fn heavy(test: &str) -> (Dataset, PathBuf) {
    let rows: Vec<Row> = (1..=5_000)
        .map(|id| first(Enc::Point, id).name(Some(&"x".repeat(4096))))
        .collect();
    let path = path_for(test);
    write_file(&path, Enc::Point, Member::F64, true, &rows);
    (Dataset::open(&path).expect("opens"), path)
}

fn heavy_stream(ds: &Dataset) -> spatial_engine::BatchStream {
    let projection = ds
        .admit_projection(&["name".to_string()])
        .expect("admitted");
    ds.stream_unplaced_rows_with_cancel(None, Some(&projection), None, CancelToken::new())
        .expect("issued")
}

/// U11: cancelling ends the statement cancelled, with no outcome: before it starts, and between its
/// rows.
#[test]
fn cancelling_the_unplaced_rows_ends_them_cancelled_with_no_outcome() {
    let (ds, _) = heavy("u11");
    // Before the producer starts.
    let token = CancelToken::new();
    token.cancel();
    let got = match ds.stream_unplaced_rows_with_cancel(None, None, None, token) {
        Ok(stream) => drain(&ds, stream),
        Err(e) => Got {
            terminal: Some(e),
            ..Default::default()
        },
    };
    assert!(
        matches!(got.terminal, Some(EngineError::Cancelled)),
        "{:?}",
        got.terminal
    );
    assert_eq!(got.outcome, None);

    // Between rows: one batch is read, and the producer has more rows than the queue holds.
    let mut stream = heavy_stream(&ds);
    let mut buf = Vec::new();
    assert!(matches!(stream.next_into(&mut buf), Some(Ok(_))));
    stream.cancel_token().cancel();
    let mut terminal = None;
    while let Some(item) = stream.next_into(&mut buf) {
        if let Err(e) = item {
            terminal = Some(e);
            break;
        }
        buf.clear();
    }
    assert!(
        matches!(terminal, Some(EngineError::Cancelled)),
        "{terminal:?}"
    );
    assert_eq!(stream.stats().unplaced_rows_outcome(), None);
    drop(stream);
    until_idle(&ds);
}

/// U12: a source changed under the statement ends it `source_changed`, as for every stream. The
/// modification time alone is moved, with the batches in flight (as `session_identity.rs`'s own test
/// does); the terminal is the typed refusal and carries no count.
/// RECORDED MUTATION (M14), observed at commit 291101fb3; one edit, the named test(s) run by name, then reverted:
/// - M14: the post-check's error not sent for this statement, applied as `if let (Err(e), true) =
///   (post, unplaced_rows_limit.is_none())`. Red: "expected the typed source-changed refusal, got None".
#[test]
fn a_source_changed_under_the_unplaced_rows_ends_them_source_changed() {
    let (ds, path) = heavy("u12");
    let mut stream = heavy_stream(&ds);
    let when = std::time::SystemTime::now() + Duration::from_secs(120);
    std::fs::File::options()
        .write(true)
        .open(&path)
        .unwrap()
        .set_modified(when)
        .unwrap();
    let (mut buf, mut batches, mut terminal) = (Vec::new(), 0usize, None);
    while let Some(item) = stream.next_into(&mut buf) {
        match item {
            Ok(_) => batches += 1,
            Err(e) => {
                terminal = Some(e);
                break;
            }
        }
        buf.clear();
    }
    assert!(
        batches > MAX_QUEUED_BATCHES,
        "the post-check comes after more batches than the queue holds: {batches}"
    );
    match terminal {
        Some(EngineError::SourceChanged { detail }) => {
            assert!(detail.contains("mtime"), "{detail}")
        }
        other => panic!("expected the typed source-changed refusal, got {other:?}"),
    }
    drop(stream);
    until_idle(&ds);
}

/// U13: a file with no usable covering refuses the statement by name, with an area query's own
/// detail, before any lease.
#[test]
fn a_file_with_no_usable_covering_refuses_the_unplaced_rows_by_name() {
    let path = path_for("u13");
    write_file(
        &path,
        Enc::Point,
        Member::F64,
        false,
        &[first(Enc::Point, 1), first(Enc::Point, 2)],
    );
    let ds = Dataset::open(&path).expect("opens");
    let area = Bbox {
        xmin: X0,
        ymin: Y0,
        xmax: X0 + 10.0,
        ymax: Y0 + 10.0,
    };
    let area_detail = match ds.stream_with_cancel(
        &ViewportQuery {
            bbox: Some(area),
            bbox_crs: None,
            limit: None,
            filter: None,
        },
        CancelToken::new(),
    ) {
        Err(EngineError::NoCoveringBbox { detail }) => detail,
        other => panic!(
            "the area's query should be refused by name: {:?}",
            other.err()
        ),
    };
    match try_run(&ds, None, &[], None) {
        Err(EngineError::NoCoveringBbox { detail }) => assert_eq!(detail, area_detail),
        other => panic!("expected NoCoveringBbox, got {:?}", other.err()),
    }
    assert_eq!(
        ds.connections().active_leases(),
        0,
        "no lease was taken for the refusal"
    );
}

// ---------------------------------------------------------------------------------------------
// U14, U15: every other stream is as it was. These use only what main has.
// ---------------------------------------------------------------------------------------------

fn first_error(ds: &Dataset, stream: spatial_engine::BatchStream) -> Option<EngineError> {
    drain(ds, stream).terminal
}

/// U14: a tile, the first look, the projected entry and the publish entry (`stream_for_publish`, its
/// projection from `resolve_projection`) still stop by name at a row they cannot read; and rows
/// before it are not made a complete answer. A placed row 2 has bytes the point decoder refuses.
/// RECORDED MUTATION (M9), observed at commit 291101fb3; one edit, the named test(s) run by name, then reverted:
/// - M9: counted mode on for every plan, applied as the refusal arm's guard `if
///   unplaced_rows_limit.is_some()` removed (so every plan counts and goes on). Red: "a tile: None".
/// - M24, observed at commit a1d9ed8a5: the refusal arm's guard `if unplaced_rows_limit.is_some()` made
///   `if unplaced_rows_limit.is_some() || report_bounds`. Red at "the publish entry: None", the first failing
///   case (the three before it end with the named error).
#[test]
fn every_other_stream_still_stops_at_a_row_it_cannot_read() {
    let enc = Enc::Point;
    let mut trailing = encode_point(1.0, 2.0);
    trailing.push(0);
    let rows = vec![
        placed(enc, 1),
        placed(enc, 2).geom(Some(trailing)),
        placed(enc, 3),
    ];
    let ds = open_f64("u14", enc, &rows);
    let whole = Bbox {
        xmin: X0 - 1.0e6,
        ymin: Y0 - 1.0e6,
        xmax: X0 + 1.0e6,
        ymax: Y0 + 1.0e6,
    };
    let projection = ds
        .admit_projection(&["name".to_string()])
        .expect("admitted");
    let tile = ViewportQuery {
        bbox: Some(whole),
        bbox_crs: None,
        limit: None,
        filter: None,
    };
    let for_publish = ds
        .resolve_projection(&["name".to_string()])
        .expect("admitted");
    let streams = [
        ("a tile", ds.stream_with_cancel(&tile, CancelToken::new())),
        (
            "the first look",
            ds.stream_with_cancel(&ViewportQuery::all(), CancelToken::new()),
        ),
        (
            "the projected entry",
            ds.stream_projected_with_cancel(&tile, &projection, CancelToken::new()),
        ),
        (
            "the publish entry",
            ds.stream_for_publish(&tile, &for_publish, CancelToken::new()),
        ),
    ];
    for (what, stream) in streams {
        let error = first_error(&ds, stream.expect("issued"));
        assert!(
            matches!(error, Some(EngineError::Wkb(_))),
            "{what}: {error:?}"
        );
    }
}

/// U15: the publish entry leaves out a row whose stored box is of the first kind, as today: with an
/// area over the whole file it delivers the placed rows 1 and 2 and neither row 3 (a NULL box) nor
/// row 4 (a NaN smallest x).
#[test]
fn the_publish_entry_leaves_out_a_first_kind_box_row_as_today() {
    let enc = Enc::Point;
    let rows = vec![
        placed(enc, 1),
        placed(enc, 2),
        first(enc, 3),
        first(enc, 4).bx(form("nan", 0, 4)),
    ];
    let ds = open_f64("u15", enc, &rows);
    let whole = Bbox {
        xmin: X0 - 1.0e6,
        ymin: Y0 - 1.0e6,
        xmax: X0 + 1.0e6,
        ymax: Y0 + 1.0e6,
    };
    let projection = ds
        .resolve_projection(&["name".to_string()])
        .expect("admitted");
    let q = ViewportQuery {
        bbox: Some(whole),
        bbox_crs: None,
        limit: None,
        filter: None,
    };
    let stream = ds
        .stream_for_publish(&q, &projection, CancelToken::new())
        .expect("issued");
    let got = drain(&ds, stream);
    assert_clean(&got);
    assert_eq!(sorted(got.ids), vec![1, 2]);
}
