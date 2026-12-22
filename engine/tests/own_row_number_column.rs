// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! `governance/forms/engine/THE-IDENTITY-AT-THE-OPEN-A-FILES-OWN-ROW-NUMBER-COLUMN-FULL-PREREGISTRATION.md`
//! §4, O1 to O11: a file with a top-level column of its own named `file_row_number`, in any ASCII
//! letter case, is not identified by row position, because a read of that name returns the file's
//! column and not the position. The open is refused, whatever the column holds, unless the file's
//! own `id` or a declared column serves. The strings asserted here are the advisor's, S-1 to S-3
//! of ADV-2026-12-22-38, written into the helpers below by a script.
//!
//! Every fixture is written in-test: the column `geometry` as WKB polygons in EPSG:2056, ten rows,
//! and the columns the test names, in the order it names them.

use std::path::PathBuf;
use std::sync::Arc;

use arrow::array::{
    ArrayRef, BinaryBuilder, Float64Array, Int64Array, StringArray, StructArray, UInt64Array,
};
use arrow::datatypes::{DataType, Field, Fields, Schema};
use arrow::record_batch::RecordBatch;
use parquet::arrow::ArrowWriter;
use parquet::file::metadata::KeyValue;
use parquet::file::properties::WriterProperties;

use spatial_engine::identity::IdentityDeclaration;
use spatial_engine::{CancelToken, Dataset, EngineError, PoolConfig, ViewportQuery};

const N: u64 = 10;
const SESSION: &str = "session-ordinal:file_row_number";

/// S-1 of ADV-2026-12-22-38, `own` being the file's own spelling of the column.
fn s1(own: &str) -> String {
    format!("the file holds a column of its own named `{own}`, and a read of `file_row_number` returns that column in place of the row position, so the file cannot be identified by row position")
}

/// S-2, one column: `declared` is the name the file holds, `read` the name its column is read under.
fn s2_one(declared: &str, read: &str) -> String {
    format!("the file holds `{declared}`, but that column is read under the name `{read}`, so the declared name does not read it")
}

/// S-3, one column: `read` is the name the file's `id` column is read under.
fn s3_one(read: &str) -> String {
    format!("the file holds `id`, but that column is read under the name `{read}`, so there is no column read as `id` to set aside")
}

fn dir() -> PathBuf {
    let d = std::env::temp_dir().join("spatial-engine-own-row-number-column");
    std::fs::create_dir_all(&d).expect("fixture dir");
    d
}

/// Ten unsigned values from `from`.
fn counting(from: u64) -> ArrayRef {
    Arc::new(UInt64Array::from_iter_values(from..from + N))
}

/// Ten unsigned values, 9 down to 0.
fn counting_down() -> ArrayRef {
    Arc::new(UInt64Array::from_iter_values((0..N).rev()))
}

/// Ten sevens.
fn sevens() -> ArrayRef {
    Arc::new(UInt64Array::from(vec![7u64; N as usize]))
}

fn text() -> ArrayRef {
    Arc::new(StringArray::from_iter_values(
        (0..N).map(|i| format!("t{i}")),
    ))
}

/// Every write: `geometry` first, then the named columns, in the order given.
fn write_grouped(tag: &str, cols: Vec<(&str, ArrayRef)>, rows_per_group: usize) -> PathBuf {
    let mut geoms = BinaryBuilder::new();
    for i in 0..N {
        let (e, n) = (2_600_000.0 + i as f64, 1_200_000.0 + i as f64);
        geoms.append_value(spatial_engine::wkb::encode_polygon(&[vec![
            [e, n],
            [e + 1.0, n],
            [e + 1.0, n + 1.0],
            [e, n],
        ]]));
    }
    let mut fields = vec![Field::new("geometry", DataType::Binary, false)];
    let mut arrays: Vec<ArrayRef> = vec![Arc::new(geoms.finish())];
    for (name, array) in cols {
        fields.push(Field::new(name, array.data_type().clone(), true));
        arrays.push(array);
    }
    let schema = Arc::new(Schema::new(fields));
    let batch = RecordBatch::try_new(schema.clone(), arrays).expect("batch");
    let geo = format!(
        "{{\"version\":\"1.1.0\",\"primary_column\":\"geometry\",\"columns\":{{\"geometry\":{{\
          \"encoding\":\"WKB\",\"geometry_types\":[\"Polygon\"],\"crs\":{}}}}}}}",
        spatial_engine::fixture::LV95_PROJJSON
    );
    let props = WriterProperties::builder()
        .set_key_value_metadata(Some(vec![KeyValue::new("geo".to_string(), geo)]))
        .set_max_row_group_row_count(Some(rows_per_group))
        .build();
    let path = dir().join(format!("{tag}.parquet"));
    let mut w = ArrowWriter::try_new(std::fs::File::create(&path).unwrap(), schema, Some(props))
        .expect("writer");
    w.write(&batch).expect("write");
    w.close().expect("close");
    path
}

fn write(tag: &str, cols: Vec<(&str, ArrayRef)>) -> PathBuf {
    write_grouped(tag, cols, 1024)
}

fn refused(result: Result<Dataset, EngineError>) -> EngineError {
    match result {
        Err(e) => e,
        Ok(_) => panic!("the open is refused"),
    }
}

/// The parts of an `IdentityUnusable`, or a panic naming what came instead.
fn unusable(e: EngineError) -> (String, String, Vec<String>, String) {
    match e {
        EngineError::IdentityUnusable {
            column,
            detail,
            candidate_columns,
            identity_source,
        } => (column, detail, candidate_columns, identity_source),
        other => panic!("expected IdentityUnusable, got {other:?}"),
    }
}

fn names(list: &[&str]) -> Vec<String> {
    list.iter().map(|s| s.to_string()).collect()
}

fn declare(column: &str) -> IdentityDeclaration {
    IdentityDeclaration::new(column, "own-row-number-column-test", "2026-12-22T00:00:00Z")
}

fn open_declared(path: &std::path::Path, column: &str) -> Result<Dataset, EngineError> {
    Dataset::open_cancellable(
        path,
        None,
        Some(declare(column)),
        &CancelToken::new(),
        PoolConfig::default(),
    )
}

fn open_set_aside(path: &std::path::Path) -> Result<Dataset, EngineError> {
    Dataset::open_cancellable_setting_aside_file_id(
        path,
        None,
        None,
        &CancelToken::new(),
        PoolConfig::default(),
    )
}

/// The ids a whole stream of the dataset carries, sorted.
fn streamed_ids(ds: &Dataset) -> Vec<u64> {
    let mut stream = ds.stream(&ViewportQuery::all()).expect("the stream opens");
    let (mut buf, mut ids) = (Vec::new(), Vec::new());
    while let Some(info) = stream.next_into(&mut buf) {
        info.expect("no item error");
        let mut rdr =
            arrow::ipc::reader::StreamReader::try_new(std::io::Cursor::new(&buf), None).unwrap();
        let batch = rdr.next().unwrap().unwrap();
        let col = batch
            .column(0)
            .as_any()
            .downcast_ref::<UInt64Array>()
            .expect("the id column is unsigned 64-bit");
        ids.extend(col.values().iter().copied());
        buf.clear();
    }
    ids.sort_unstable();
    ids
}

fn range(from: u64) -> Vec<u64> {
    (from..from + N).collect()
}

/// **O1.** Ten sevens in a column of its own named `file_row_number`, no `id`, no declaration: the
/// open is refused on the session tier. The whole variant, and the exact message.
///
/// Mutation M1: the check in the no-field arm of `admit_identity` deleted. Expected failure: this
/// test fails at its first assertion, "the open is refused", the file having opened.
///
/// RECORDED MUTATIONS, each applied alone to `968a198b85414e9aaf5acd50b6bdd0935f3ece9a`, this test run, the change reverted:
/// M1 (the check deleted): fails at "the open is refused". M9 (`identity_source` from `IdSource::File`): fails at "the message", the
/// `Display` form keying on the source, before the member is reached. M11 (the second form of `Display` deleted): fails at "the message".
#[test]
fn a_file_with_its_own_row_number_column_and_no_id_is_refused_on_the_session_tier() {
    let path = write("o1", vec![("file_row_number", sevens())]);
    let err = refused(Dataset::open(&path));
    assert_eq!(
        err.to_string(),
        format!("refused: {}", s1("file_row_number")),
        "the message"
    );
    let (column, detail, candidates, source) = unusable(err);
    assert_eq!(column, "file_row_number");
    assert_eq!(detail, s1("file_row_number"));
    assert_eq!(candidates, names(&["file_row_number"]));
    assert_eq!(source, SESSION);
}

/// **O2.** The compare ignores ASCII letter case, and the refusal gives the file's own spelling.
/// On the first file, `file_row_number` declared meets "the file has no such column", as the file
/// holds only `FILE_ROW_NUMBER` and names match byte for byte there.
///
/// Mutation M2: `case_matches` in `own_row_number_column` replaced by a byte-equal search. Expected
/// failure: this test fails at its first file, "the open is refused". Mutation M13: S-2's
/// byte-equal test made to ignore case. Expected failure: this test fails at its declared open.
///
/// RECORDED MUTATIONS, each applied alone to `968a198b85414e9aaf5acd50b6bdd0935f3ece9a`, this test run, the change reverted:
/// M1 and M2: fail at "the open is refused", the first file having opened. M4 and M21: fail at the declared open, on `column`.
/// M5 and M13: fail at the declared open, on `detail`. M9: fails at `identity_source`.
#[test]
fn the_compare_ignores_letter_case_and_the_refusal_gives_the_files_own_spelling() {
    let upper = write("o2-upper", vec![("FILE_ROW_NUMBER", sevens())]);
    let (column, detail, candidates, source) = unusable(refused(Dataset::open(&upper)));
    assert_eq!(column, "FILE_ROW_NUMBER");
    assert_eq!(detail, s1("FILE_ROW_NUMBER"));
    assert_eq!(candidates, names(&["FILE_ROW_NUMBER"]));
    assert_eq!(source, SESSION);

    let mixed = write("o2-mixed", vec![("File_Row_Number", sevens())]);
    let (column, detail, _, source) = unusable(refused(Dataset::open(&mixed)));
    assert_eq!(column, "File_Row_Number");
    assert_eq!(detail, s1("File_Row_Number"));
    assert_eq!(source, SESSION);

    let (column, detail, _, source) = unusable(refused(open_declared(&upper, "file_row_number")));
    assert_eq!(column, "file_row_number");
    assert_eq!(detail, "the file has no such column");
    assert_eq!(source, "mapped:file_row_number");
}

/// **O3.** Every type and value in that column is refused alike: text, one negative, one null,
/// doubles, 9 down to 0, 0 to 9, and 9 down to 0 in two row groups. The detail is the same in all;
/// the candidates are empty for text and doubles, where the column is not an integer.
///
/// Mutation M17: the check made only when the matched field is an integer. Expected failure: this
/// test fails at the text file, "the open is refused".
///
/// RECORDED MUTATIONS, each applied alone to `968a198b85414e9aaf5acd50b6bdd0935f3ece9a`, this test run, the change reverted:
/// M1 and M17: fail at "the open is refused" on the first file, the text one. M9: fails at `identity_source` of the text file.
#[test]
fn every_type_and_value_in_that_column_is_refused_alike() {
    let mut negative = vec![0i64, 1, 2, 3, 4, 5, 6, 7, 8, 9];
    negative[3] = -1;
    let mut nulled: Vec<Option<i64>> = (0..N as i64).map(Some).collect();
    nulled[4] = None;
    let files: Vec<(&str, PathBuf, Vec<&str>)> = vec![
        (
            "text",
            write("o3-text", vec![("file_row_number", text())]),
            vec![],
        ),
        (
            "one negative",
            write(
                "o3-negative",
                vec![(
                    "file_row_number",
                    Arc::new(Int64Array::from(negative)) as ArrayRef,
                )],
            ),
            vec!["file_row_number"],
        ),
        (
            "one null",
            write(
                "o3-null",
                vec![(
                    "file_row_number",
                    Arc::new(Int64Array::from(nulled)) as ArrayRef,
                )],
            ),
            vec!["file_row_number"],
        ),
        (
            "doubles",
            write(
                "o3-doubles",
                vec![(
                    "file_row_number",
                    Arc::new(Float64Array::from_iter_values((0..N).map(|i| i as f64))) as ArrayRef,
                )],
            ),
            vec![],
        ),
        (
            "9 down to 0",
            write("o3-down", vec![("file_row_number", counting_down())]),
            vec!["file_row_number"],
        ),
        (
            "0 to 9",
            write("o3-up", vec![("file_row_number", counting(0))]),
            vec!["file_row_number"],
        ),
        (
            "9 down to 0 in two row groups",
            write_grouped("o3-groups", vec![("file_row_number", counting_down())], 5),
            vec!["file_row_number"],
        ),
    ];
    for (what, path, candidates) in files {
        let (column, detail, listed, source) = unusable(refused(Dataset::open(&path)));
        assert_eq!(column, "file_row_number", "{what}");
        assert_eq!(detail, s1("file_row_number"), "{what}");
        assert_eq!(listed, names(&candidates), "{what}: the candidates");
        assert_eq!(source, SESSION, "{what}");
    }
}

/// **O4.** Two columns that differ only in case: `file_row_number` (100 on) and `FILE_ROW_NUMBER`
/// (200 on). The open is refused naming the first, the file's own spelling; the candidates are the
/// names the columns are read under; declaring the second by the name it is read under opens it
/// and streams its values as ids.
///
/// Mutation M16: `first` replaced by `last` in `own_row_number_column`. Expected failure: this test
/// fails at `column`, which names the second spelling. Mutation M1 as for O1.
///
/// RECORDED MUTATIONS, each applied alone to `968a198b85414e9aaf5acd50b6bdd0935f3ece9a`, this test run, the change reverted:
/// M1: fails at "the open is refused". M4: fails at the declared open, "the second column, declared". M9: fails at `identity_source`.
/// M16: fails at `column`, "FILE_ROW_NUMBER" for "file_row_number".
#[test]
fn two_columns_differing_only_in_case_are_refused_and_each_is_declared_by_the_name_it_is_read_under(
) {
    let path = write(
        "o4",
        vec![
            ("file_row_number", counting(100)),
            ("FILE_ROW_NUMBER", counting(200)),
        ],
    );
    let (column, detail, candidates, source) = unusable(refused(Dataset::open(&path)));
    assert_eq!(column, "file_row_number");
    assert_eq!(detail, s1("file_row_number"));
    assert_eq!(candidates, names(&["file_row_number", "FILE_ROW_NUMBER_1"]));
    assert_eq!(source, SESSION);

    let ds = open_declared(&path, "FILE_ROW_NUMBER_1").expect("the second column, declared");
    assert_eq!(
        ds.identity().source().as_envelope_value(),
        "mapped:FILE_ROW_NUMBER_1"
    );
    assert_eq!(streamed_ids(&ds), range(200));
}

/// **O5.** A usable `id` beside the column, or another declared column, opens as before.
///
/// Mutation M4: the check moved to the head of `admit_identity`, for every open. Expected failure:
/// this test fails at its plain open.
///
/// RECORDED MUTATIONS, each applied alone to `968a198b85414e9aaf5acd50b6bdd0935f3ece9a`, this test run, the change reverted:
/// M4: fails at the plain open, "a usable `id` opens", with the new refusal.
#[test]
fn a_usable_id_or_another_declared_column_beside_it_opens_as_before() {
    let path = write(
        "o5",
        vec![
            ("id", counting(1000)),
            ("file_row_number", sevens()),
            ("parcel_key", counting(5000)),
        ],
    );
    let ds = Dataset::open(&path).expect("a usable `id` opens");
    assert_eq!(ds.identity().source().as_envelope_value(), "file:id");
    assert_eq!(streamed_ids(&ds), range(1000));
    drop(ds);

    let ds = open_declared(&path, "parcel_key").expect("a declared column that passes opens");
    assert_eq!(
        ds.identity().source().as_envelope_value(),
        "mapped:parcel_key"
    );
    assert_eq!(streamed_ids(&ds), range(5000));
}

/// **O6.** The column itself can be declared, and its own values are the ids. With repeated
/// values the declaration is refused by today's check.
///
/// Mutation M5: at the head, a refusal when the file has the column and the declared name equals
/// `file_row_number` ignoring ASCII case. Expected failure: this test fails at its first open.
///
/// RECORDED MUTATIONS, each applied alone to `968a198b85414e9aaf5acd50b6bdd0935f3ece9a`, this test run, the change reverted:
/// M4 and M5: fail at the first open, "the column, declared, opens", with the new refusal.
#[test]
fn the_column_itself_can_be_declared_and_its_own_values_are_the_ids() {
    let path = write("o6-unique", vec![("file_row_number", counting(500))]);
    let ds = open_declared(&path, "file_row_number").expect("the column, declared, opens");
    assert_eq!(
        ds.identity().source().as_envelope_value(),
        "mapped:file_row_number"
    );
    assert_eq!(streamed_ids(&ds), range(500));
    drop(ds);

    let path = write("o6-sevens", vec![("file_row_number", sevens())]);
    let (column, detail, _, source) = unusable(refused(open_declared(&path, "file_row_number")));
    assert_eq!(column, "file_row_number");
    assert!(
        detail.starts_with("10 rows carry only 1 distinct values"),
        "refused as repeated: {detail}"
    );
    assert_eq!(source, "mapped:file_row_number");
}

/// **O7.** A longer name, or a name inside a struct, is not the column: both open on the session
/// tier and stream ids 0 to 9.
///
/// Mutation M6: the compare made "contains". Expected failure: this test fails at (a). Mutation M7:
/// the compare also walks `children`. Expected failure: this test fails at (b).
///
/// RECORDED MUTATIONS, each applied alone to `968a198b85414e9aaf5acd50b6bdd0935f3ece9a`, this test run, the change reverted:
/// M6: fails at "(a) opens", refused naming `file_row_number_1`. M7: fails at "(b) opens", refused naming `file_row_number`.
#[test]
fn a_longer_name_or_a_name_inside_a_struct_is_not_the_column() {
    let path = write(
        "o7-longer",
        vec![
            ("file_row_number_1", counting(40)),
            ("my_file_row_number", counting(80)),
        ],
    );
    let ds = Dataset::open(&path).expect("(a) opens");
    assert_eq!(ds.identity().source().as_envelope_value(), SESSION);
    assert_eq!(streamed_ids(&ds), range(0));
    drop(ds);

    let child: Fields = vec![Field::new("file_row_number", DataType::UInt64, true)].into();
    let props: ArrayRef = Arc::new(StructArray::new(child, vec![counting(60)], None));
    let path = write("o7-struct", vec![("props", props)]);
    let ds = Dataset::open(&path).expect("(b) opens");
    assert_eq!(ds.identity().source().as_envelope_value(), SESSION);
    assert_eq!(streamed_ids(&ds), range(0));
}

/// **O8.** Setting aside the `id` of such a file is refused too. An integer `id` that repeats,
/// sevens, `parcel_key`: a plain open is refused on `file:id`; the choice is refused as S-1 on the
/// session tier, the candidates the file's integer columns without `id`.
///
/// Mutation M3: the check in `set_aside_outcome` deleted. Expected failure: this test fails at the
/// set-aside open, the file having opened. Mutation M10: the set-aside candidates given without the
/// filter on `id`. Expected failure: this test fails at the candidates.
///
/// RECORDED MUTATIONS, each applied alone to `968a198b85414e9aaf5acd50b6bdd0935f3ece9a`, this test run, the change reverted:
/// M3: fails at "the open is refused", the set-aside open having opened. M4: fails at the plain open, on `column`. M8 and M10: fail at
/// the candidates, `["id", "file_row_number", "parcel_key"]`. M9: fails at `identity_source`.
#[test]
fn setting_aside_the_id_of_such_a_file_is_refused_too() {
    let repeated: ArrayRef = Arc::new(UInt64Array::from_iter_values((0..N).map(|i| i / 2)));
    let path = write(
        "o8",
        vec![
            ("id", repeated),
            ("file_row_number", sevens()),
            ("parcel_key", counting(5000)),
        ],
    );
    let (column, _, _, source) = unusable(refused(Dataset::open(&path)));
    assert_eq!(column, "id");
    assert_eq!(source, "file:id");

    let (column, detail, candidates, source) = unusable(refused(open_set_aside(&path)));
    assert_eq!(column, "file_row_number");
    assert_eq!(detail, s1("file_row_number"));
    assert_eq!(source, SESSION);
    assert_eq!(candidates, names(&["file_row_number", "parcel_key"]));
}

/// **O9.** Setting aside an `id` that serves is still refused as serving, whatever else the file
/// holds.
///
/// Mutation M8: in the set-aside branch, the check moved before the native call. Expected failure:
/// this test fails at the variant, `IdentityUnusable` coming in place of `IdentitySetAsideRefused`.
///
/// RECORDED MUTATIONS, each applied alone to `968a198b85414e9aaf5acd50b6bdd0935f3ece9a`, this test run, the change reverted:
/// M4 and M8: fail with "expected IdentitySetAsideRefused, got IdentityUnusable".
#[test]
fn setting_aside_an_id_that_serves_is_still_refused_as_serving() {
    let path = write(
        "o9",
        vec![("id", counting(1000)), ("file_row_number", sevens())],
    );
    match refused(open_set_aside(&path)) {
        EngineError::IdentitySetAsideRefused { detail } => assert_eq!(
            detail,
            "the file's own `id` column serves as its identity, so it cannot be set aside"
        ),
        other => panic!("expected IdentitySetAsideRefused, got {other:?}"),
    }
}

/// **O10.** A declared name the file holds, and that no column is read under, is refused with the
/// name its column is read under. `key` then `Key` are read as `key` and `Key_1`: declaring `Key`
/// meets S-2 with `Key_1`; `KEY` and `absent` are names the file does not hold.
///
/// Mutation M12: the S-2 branch deleted. Expected failure: this test fails at `Key`, with "the
/// file has no such column". Mutation M13 as for O2, at `KEY`.
///
/// RECORDED MUTATIONS, each applied alone to `968a198b85414e9aaf5acd50b6bdd0935f3ece9a`, this test run, the change reverted:
/// M12: fails at `Key`, `detail` "the file has no such column". M13: fails at `Key`, the detail naming both `key` and `Key_1`.
#[test]
fn a_declared_name_read_under_another_name_is_refused_with_that_name() {
    let path = write("o10", vec![("key", counting(0)), ("Key", counting(100))]);
    let (column, detail, _, source) = unusable(refused(open_declared(&path, "Key")));
    assert_eq!(column, "Key");
    assert_eq!(detail, s2_one("Key", "Key_1"));
    assert_eq!(source, "mapped:Key");
    for absent in ["KEY", "absent"] {
        let (column, detail, _, source) = unusable(refused(open_declared(&path, absent)));
        assert_eq!(column, absent);
        assert_eq!(detail, "the file has no such column");
        assert_eq!(source, format!("mapped:{absent}"));
    }
}

/// **O11.** Setting aside an `id` the file holds but that no column is read under is refused with
/// the name its column is read under. `ID` then `id` are read as `ID` and `id_1`: S-3 with `id_1`.
/// A file with neither meets today's words.
///
/// Mutation M14: the S-3 branch deleted. Expected failure: this test fails at its first file, with
/// "the file has no column named `id` to set aside".
///
/// RECORDED MUTATIONS, each applied alone to `968a198b85414e9aaf5acd50b6bdd0935f3ece9a`, this test run, the change reverted:
/// M13: fails at the first file, the detail naming `ID` and `id_1`. M14: fails at the first file, "the file has no column named `id` to set aside".
#[test]
fn setting_aside_an_id_read_under_another_name_is_refused_with_that_name() {
    let path = write("o11", vec![("ID", counting(0)), ("id", counting(100))]);
    match refused(open_set_aside(&path)) {
        EngineError::IdentitySetAsideRefused { detail } => assert_eq!(detail, s3_one("id_1")),
        other => panic!("expected IdentitySetAsideRefused, got {other:?}"),
    }
    let neither = write("o11-neither", vec![("parcel_key", counting(0))]);
    match refused(open_set_aside(&neither)) {
        EngineError::IdentitySetAsideRefused { detail } => {
            assert_eq!(detail, "the file has no column named `id` to set aside")
        }
        other => panic!("expected IdentitySetAsideRefused, got {other:?}"),
    }
}
