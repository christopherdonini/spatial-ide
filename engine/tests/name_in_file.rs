// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! `governance/forms/engine/THE-FILES-OWN-NAME-BESIDE-THE-SHOWN-ONE-FULL-PREREGISTRATION.md` §4, E1
//! to E5: `Dataset::name_in_file` gives, for each top-level column, the name the file's own footer
//! holds where the app reads the column under another name (DuckDB renames the later of two
//! equal or case-equal names, `name` and `name` becoming `name` and `name_1`). The pairing is by
//! position at the open and never by name.
//!
//! Every fixture is written in the test with `ArrowWriter`: ten rows, `id` and `geometry` first
//! (positions 0 and 1) unless a test says otherwise, then the columns the test names, in order.
//! A text value is `col<k>-row<i>`, `k` being the column's place among the named columns, so a
//! value read from the wrong column is seen. Each file is hashed before and after its test.

use std::path::{Path, PathBuf};
use std::sync::Arc;

use arrow::array::{
    Array, ArrayRef, BinaryBuilder, Int64Builder, StringBuilder, StructArray, UInt64Builder,
};
use arrow::datatypes::{DataType, Field, Fields, Schema};
use arrow::record_batch::RecordBatch;
use parquet::arrow::ArrowWriter;
use parquet::file::metadata::KeyValue;
use parquet::file::properties::WriterProperties;

use spatial_engine::{
    AdmittedPredicate, CancelToken, Dataset, FilterError, PredicateAdmitError, ViewportQuery,
};

const FEATURES: u64 = 10;

/// What a named column holds.
#[derive(Clone, Copy)]
enum Kind {
    Text,
    Int,
    /// A struct of `Int64` children with these names, in order.
    Struct(&'static [&'static str]),
}

fn text(k: usize, i: u64) -> String {
    format!("col{k}-row{i}")
}

/// `lead` is the name of the unsigned first column (`id` unless a test says otherwise).
fn write(tag: &str, lead: &str, cols: &[(&str, Kind)]) -> PathBuf {
    let mut ids = UInt64Builder::new();
    let mut geoms = BinaryBuilder::new();
    for i in 0..FEATURES {
        ids.append_value(i);
        let (e, n) = (2_600_000.0 + i as f64, 1_200_000.0 + i as f64);
        geoms.append_value(spatial_engine::wkb::encode_polygon(&[vec![
            [e, n],
            [e + 1.0, n],
            [e + 1.0, n + 1.0],
            [e, n],
        ]]));
    }
    let mut fields = vec![
        Field::new(lead, DataType::UInt64, false),
        Field::new("geometry", DataType::Binary, false),
    ];
    let mut arrays: Vec<ArrayRef> = vec![Arc::new(ids.finish()), Arc::new(geoms.finish())];
    for (k, (name, kind)) in cols.iter().enumerate() {
        match kind {
            Kind::Text => {
                let mut b = StringBuilder::new();
                for i in 0..FEATURES {
                    b.append_value(text(k, i));
                }
                fields.push(Field::new(*name, DataType::Utf8, true));
                arrays.push(Arc::new(b.finish()));
            }
            Kind::Int => {
                let mut b = Int64Builder::new();
                for i in 0..FEATURES {
                    b.append_value(k as i64 * 100 + i as i64);
                }
                fields.push(Field::new(*name, DataType::Int64, true));
                arrays.push(Arc::new(b.finish()));
            }
            Kind::Struct(children) => {
                let child_fields: Fields = children
                    .iter()
                    .map(|c| Field::new(*c, DataType::Int64, false))
                    .collect();
                let child_arrays: Vec<ArrayRef> = children
                    .iter()
                    .enumerate()
                    .map(|(j, _)| {
                        let mut b = Int64Builder::new();
                        for i in 0..FEATURES {
                            b.append_value(j as i64 * 100 + i as i64);
                        }
                        Arc::new(b.finish()) as ArrayRef
                    })
                    .collect();
                let array = StructArray::new(child_fields.clone(), child_arrays, None);
                fields.push(Field::new(*name, DataType::Struct(child_fields), true));
                arrays.push(Arc::new(array));
            }
        }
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
        .build();
    let dir = std::env::temp_dir().join("spatial-engine-name-in-file");
    std::fs::create_dir_all(&dir).expect("fixture dir");
    let path = dir.join(format!("{tag}.parquet"));
    let mut w = ArrowWriter::try_new(std::fs::File::create(&path).unwrap(), schema, Some(props))
        .expect("writer");
    w.write(&batch).expect("write");
    w.close().expect("close");
    path
}

fn sha256_file(path: &Path) -> String {
    use sha2::{Digest, Sha256};
    let bytes = std::fs::read(path).expect("read fixture for hashing");
    Sha256::digest(&bytes)
        .iter()
        .map(|b| format!("{b:02x}"))
        .collect()
}

/// A written file and its hash; `done` re-hashes it.
struct Fixture {
    path: PathBuf,
    sha: String,
}

impl Fixture {
    fn new(path: PathBuf) -> Self {
        let sha = sha256_file(&path);
        Self { path, sha }
    }

    fn open(&self) -> Dataset {
        Dataset::open(&self.path).expect("the file opens")
    }

    fn done(&self) {
        assert_eq!(sha256_file(&self.path), self.sha, "the fixture changed");
    }
}

fn fixture(tag: &str, lead: &str, cols: &[(&str, Kind)]) -> Fixture {
    Fixture::new(write(tag, lead, cols))
}

/// The shown names, in order.
fn shown(ds: &Dataset) -> Vec<String> {
    ds.file_schema()
        .fields()
        .iter()
        .map(|f| f.name().clone())
        .collect()
}

/// The member at every position.
fn members(ds: &Dataset) -> Vec<Option<String>> {
    (0..ds.file_schema().fields().len())
        .map(|i| ds.name_in_file(i).map(str::to_string))
        .collect()
}

fn some(name: &str) -> Option<String> {
    Some(name.to_string())
}

/// At every position the member, or the shown name where it is `None`, equals the written name; the
/// member is `Some` only where the two differ. `written` is the file's own names in order,
/// `id` and `geometry` first.
fn the_member_says_the_written_name(ds: &Dataset, written: &[&str]) {
    let (shown, members) = (shown(ds), members(ds));
    assert_eq!(
        shown.len(),
        written.len(),
        "one shown name per written name"
    );
    for (i, own) in written.iter().enumerate() {
        let said = members[i].as_deref().unwrap_or(&shown[i]);
        assert_eq!(said, *own, "position {i}: the file's own name, as said");
        assert_eq!(
            members[i].is_some(),
            shown[i] != *own,
            "position {i}: a member only where the shown name {:?} is not the written {own:?}",
            shown[i]
        );
    }
}

fn ids_of(ds: &Dataset, q: &ViewportQuery) -> Vec<u64> {
    let mut stream = ds
        .stream_with_cancel(q, CancelToken::new())
        .expect("the stream opens");
    let (mut buf, mut ids) = (Vec::new(), Vec::new());
    while let Some(info) = stream.next_into(&mut buf) {
        info.expect("no item error");
        let reader =
            arrow::ipc::reader::StreamReader::try_new(std::io::Cursor::new(&buf), None).unwrap();
        for batch in reader {
            let batch = batch.unwrap();
            let col = batch
                .column_by_name("id")
                .expect("id is emitted")
                .as_any()
                .downcast_ref::<arrow::array::UInt64Array>()
                .expect("the id column is unsigned 64-bit");
            ids.extend(col.values().iter().copied());
        }
        buf.clear();
    }
    ids.sort_unstable();
    ids
}

/// **E1.** Rows 1 to 4, 6, 7, 11 to 14 of the form's 2.1: the member is the file's own name where the
/// shown name is not it. Exact lists for each row, and at every position the property of
/// `the_member_says_the_written_name`.
///
/// Mutation M1: the engine gives the file's name also where it is equal. Mutation M2: paired by a
/// lookup of the name. Mutation M3: an empty name is given as `None`.
///
/// RECORDED MUTATIONS of `each_column_not_shown_under_its_own_name_carries_the_files_name`, each applied alone to `03fff03f48519aad9e61b5af2eb1109f554d2a24`, this test run, the change reverted:
/// - M1 (`names_in_file` returns `Some(own.name.clone())` for every column): this test failed, `assertion `left == right` failed`, left `[Some("id"), Some("geometry"), Some("name"), Some("name")]`, right `[None, None, None, Some("name")]`.
/// - M2 (a member only where no file column is already called the shown name): this test failed, left `[None, None, None, None, Some("name_1")]`, right `[None, None, None, Some("name"), Some("name_1")]`.
/// - M3 (an empty own name gets no member): this test failed, left `[None, None, None]`, right `[None, None, Some("")]`.
#[test]
fn each_column_not_shown_under_its_own_name_carries_the_files_name() {
    let t = Kind::Text;
    let i = Kind::Int;
    let list = |v: &[&str]| v.iter().map(|s| s.to_string()).collect::<Vec<_>>();

    // Row 1: `name`, `name`.
    let f = fixture("e1-r1", "id", &[("name", t), ("name", t)]);
    let ds = f.open();
    assert_eq!(shown(&ds), list(&["id", "geometry", "name", "name_1"]));
    assert_eq!(members(&ds), vec![None, None, None, some("name")]);
    the_member_says_the_written_name(&ds, &["id", "geometry", "name", "name"]);
    f.done();

    // Row 2: three of a name.
    let f = fixture("e1-r2", "id", &[("name", t), ("name", t), ("name", t)]);
    let ds = f.open();
    assert_eq!(
        shown(&ds),
        list(&["id", "geometry", "name", "name_1", "name_2"])
    );
    assert_eq!(
        members(&ds),
        vec![None, None, None, some("name"), some("name")]
    );
    the_member_says_the_written_name(&ds, &["id", "geometry", "name", "name", "name"]);
    f.done();

    // Row 3: `name`, `name`, `name_1`: the shown `name_1` is the second column, the file's own `name_1` the third.
    let f = fixture("e1-r3", "id", &[("name", t), ("name", t), ("name_1", t)]);
    let ds = f.open();
    assert_eq!(
        shown(&ds),
        list(&["id", "geometry", "name", "name_1", "name_1_1"])
    );
    assert_eq!(
        members(&ds),
        vec![None, None, None, some("name"), some("name_1")]
    );
    the_member_says_the_written_name(&ds, &["id", "geometry", "name", "name", "name_1"]);
    f.done();

    // Row 4: names differing in the case of an ASCII letter, in both orders.
    let f = fixture("e1-r4a", "id", &[("cell", i), ("CELL", i)]);
    let ds = f.open();
    assert_eq!(shown(&ds), list(&["id", "geometry", "cell", "CELL_1"]));
    assert_eq!(members(&ds), vec![None, None, None, some("CELL")]);
    the_member_says_the_written_name(&ds, &["id", "geometry", "cell", "CELL"]);
    f.done();
    let f = fixture("e1-r4b", "id", &[("CELL", i), ("cell", i)]);
    let ds = f.open();
    assert_eq!(shown(&ds), list(&["id", "geometry", "CELL", "cell_1"]));
    assert_eq!(members(&ds), vec![None, None, None, some("cell")]);
    the_member_says_the_written_name(&ds, &["id", "geometry", "CELL", "cell"]);
    f.done();

    // Row 6: an empty name at position 2 is shown as `C2`.
    let f = fixture("e1-r6", "id", &[("", t)]);
    let ds = f.open();
    assert_eq!(shown(&ds), list(&["id", "geometry", "C2"]));
    assert_eq!(members(&ds), vec![None, None, some("")]);
    the_member_says_the_written_name(&ds, &["id", "geometry", ""]);
    f.done();

    // Row 7: an empty name beside the file's own `C2`. The form predicted no shown name; the first run
    // showed that the open is refused, DuckDB giving the second column the name `C2` that the first
    // already holds, so no column of that file is shown under a name that is not its own.
    let f = fixture("e1-r7", "id", &[("", t), ("C2", t)]);
    match Dataset::open(&f.path) {
        Err(e) => assert!(
            e.to_string().contains("duplicate column name \"C2\""),
            "row 7: refused for the duplicate name: {e}"
        ),
        Ok(_) => panic!("row 7: the open is refused"),
    }
    f.done();

    // Row 11: a name holding U+0000 that is not renamed says nothing.
    let f = fixture("e1-r11", "id", &[("zone\u{0}x", t)]);
    let ds = f.open();
    assert_eq!(shown(&ds), list(&["id", "geometry", "zone\u{0}x"]));
    assert_eq!(members(&ds), vec![None, None, None]);
    the_member_says_the_written_name(&ds, &["id", "geometry", "zone\u{0}x"]);
    f.done();

    // Row 12: an ordinary file.
    let f = fixture("e1-r12", "id", &[("zone", t), ("area", i)]);
    let ds = f.open();
    assert_eq!(shown(&ds), list(&["id", "geometry", "zone", "area"]));
    assert_eq!(members(&ds), vec![None, None, None, None]);
    the_member_says_the_written_name(&ds, &["id", "geometry", "zone", "area"]);
    f.done();

    // Row 13: a renamed name that holds U+0000 says its own name whole.
    let f = fixture("e1-r13", "id", &[("zone\u{0}x", t), ("ZONE\u{0}x", t)]);
    let ds = f.open();
    assert_eq!(
        shown(&ds),
        list(&["id", "geometry", "zone\u{0}x", "ZONE\u{0}x_1"])
    );
    assert_eq!(members(&ds), vec![None, None, None, some("ZONE\u{0}x")]);
    the_member_says_the_written_name(&ds, &["id", "geometry", "zone\u{0}x", "ZONE\u{0}x"]);
    f.done();

    // Row 14: two empty names, at positions 2 and 3. The form predicted `C3` for the second; the first run showed `_1`.
    let f = fixture("e1-r14", "id", &[("", t), ("", t)]);
    let ds = f.open();
    assert_eq!(shown(&ds), list(&["id", "geometry", "C2", "_1"]));
    assert_eq!(members(&ds), vec![None, None, some(""), some("")]);
    the_member_says_the_written_name(&ds, &["id", "geometry", "", ""]);
    f.done();

    // A position beyond the schema has no member.
    assert_eq!(ds.name_in_file(99), None);
}

/// **E2.** Row 5 and the first run: for three files, the shown names and the file's own are printed
/// and asserted equal, and no column carries a member. The pairs are `Ä` and `ä`; `straße` and
/// `STRASSE`; `É` as one code point and as `E` with U+0301.
///
/// Mutation M1: the engine gives the file's name also where it is equal.
///
/// RECORDED MUTATIONS, each applied alone to `03fff03f48519aad9e61b5af2eb1109f554d2a24`, this test run, the change reverted:
/// - M1 (every column carries its own name): this test failed, `e2-umlaut: no column carries a member`, left `[Some("id"), Some("geometry"), Some("Ä"), Some("ä")]`, right all `None`.
#[test]
fn the_files_own_names_for_letters_outside_a_to_z_are_the_shown_names() {
    let t = Kind::Text;
    let files: [(&str, [&str; 2]); 3] = [
        ("e2-umlaut", ["\u{00C4}", "\u{00E4}"]),
        ("e2-sharp-s", ["stra\u{00DF}e", "STRASSE"]),
        ("e2-accent", ["\u{00C9}", "E\u{0301}"]),
    ];
    for (tag, pair) in files {
        let f = fixture(tag, "id", &[(pair[0], t), (pair[1], t)]);
        let ds = f.open();
        let own: Vec<String> = ["id", "geometry", pair[0], pair[1]]
            .iter()
            .map(|s| s.to_string())
            .collect();
        println!("{tag}: file's own names {own:?}");
        println!("{tag}: shown names      {:?}", shown(&ds));
        println!("{tag}: members          {:?}", members(&ds));
        assert_eq!(shown(&ds), own, "{tag}: the shown names are the file's own");
        assert_eq!(
            members(&ds),
            vec![None, None, None, None],
            "{tag}: no column carries a member"
        );
        f.done();
    }
}

/// **E3.** Row 8: the file's own `ID`, then `id`. The second is shown as `id_1` and says `id`; the
/// identity is the session tier, and `id_1` is among the candidates the engine lists.
///
/// Mutation M2: paired by a lookup of the name. Expected: this test stays green (the shown names `ID`
/// and `id_1` are neither a name the file holds).
///
/// RECORDED MUTATIONS, each applied alone to `03fff03f48519aad9e61b5af2eb1109f554d2a24`, this test run, the change reverted:
/// - M1 (every column carries its own name): this test failed, `assertion `left == right` failed`, left `[Some("ID"), Some("geometry"), Some("id")]`, right `[None, None, Some("id")]`.
/// - M2 (see the first test): this test stayed green, which is its job: the column read as `id_1` still carries `id` where a file column called `id` exists.
#[test]
fn the_files_own_id_read_as_id_1_carries_the_name_id() {
    let f = fixture("e3", "ID", &[("id", Kind::Int)]);
    let ds = f.open();
    assert_eq!(shown(&ds), vec!["ID", "geometry", "id_1"]);
    assert_eq!(members(&ds), vec![None, None, some("id")]);
    the_member_says_the_written_name(&ds, &["ID", "geometry", "id"]);
    assert!(
        ds.identity().source().is_session_ordinal(),
        "the identity is the session tier"
    );
    assert!(
        ds.identity()
            .candidate_columns()
            .iter()
            .any(|c| c == "id_1"),
        "id_1 is among the candidates: {:?}",
        ds.identity().candidate_columns()
    );
    f.done();
}

/// **E4.** Row 9: a struct with fields `f`, `f` is one column named `s`, unchanged and with no
/// member; the renamed field shows only in its type text as `f_1`. A named limit.
///
/// Mutation M1: the engine gives the file's name also where it is equal.
///
/// RECORDED MUTATIONS, each applied alone to `03fff03f48519aad9e61b5af2eb1109f554d2a24`, this test run, the change reverted:
/// - M1 (every column carries its own name): this test failed, left `[Some("id"), Some("geometry"), Some("s")]`, right `[None, None, None]`.
#[test]
fn a_renamed_field_inside_a_struct_is_not_reported() {
    let f = fixture("e4", "id", &[("s", Kind::Struct(&["f", "f"]))]);
    let ds = f.open();
    assert_eq!(shown(&ds), vec!["id", "geometry", "s"]);
    assert_eq!(members(&ds), vec![None, None, None]);
    let type_text = ds.file_schema().field(2).data_type().to_string();
    assert!(
        type_text.contains("f_1"),
        "the type text holds the renamed field: {type_text}"
    );
    f.done();
}

/// **E5.** Row 3: both reads of the shown name `name_1`, a projection and a filter, give the second
/// column's values, never the third column's, which the file calls `name_1`.
///
/// A pin of the base's behaviour: it uses no new item.
///
/// Mutation M16: `Dataset::admit_projection` matches the file's own name first. Expected failure:
/// this test, and `hostile_names_colliding_after_case_folding_bind_one_column_each` in
/// `b1_projection_hostile_names.rs`.
///
/// RECORDED MUTATIONS, each applied alone to `03fff03f48519aad9e61b5af2eb1109f554d2a24`, this test run, the change reverted:
/// - M16 (a requested name that equals a column's `name_in_file` is rewritten to that column's shown name before the projection is admitted, in `Dataset::admit_projection` of `engine/src/stream.rs`): this test failed (a panic at its unwrap of the projection).
///
/// RECORDED MUTATIONS of `the_shown_name_1_reads_the_same_column_in_a_projection_and_in_a_filter`, each applied alone to `c7d5371bb099e84ed32252eaf8ad985544647437`, the named tests run, the change reverted:
/// - M5 (the same lookup placed before the find of the shown name) and M7: this test failed, `admitted: Filter(UnknownColumn { column: "name_1", read_under: ["name_1_1"] })`, as the form of this piece predicts (the whole of the engine's tests were run for both: M5 turned red this test and `a_name_several_columns_have_in_the_file_is_refused_with_their_shown_names`; M7 those two and `an_ambiguous_id_keeps_its_refusal_where_the_file_also_holds_a_renamed_id`).
#[test]
fn the_shown_name_1_reads_the_same_column_in_a_projection_and_in_a_filter() {
    let f = fixture(
        "e5",
        "id",
        &[
            ("name", Kind::Text),
            ("name", Kind::Text),
            ("name_1", Kind::Text),
        ],
    );
    let ds = f.open();
    assert_eq!(shown(&ds)[3], "name_1");

    // A projection: the values under `name_1` are the second column's (k = 1).
    let projection = ds
        .resolve_projection(&["name_1".to_string()])
        .expect("the shown name is admitted");
    let mut stream = ds
        .stream_projected_with_cancel(&ViewportQuery::all(), &projection, CancelToken::new())
        .expect("stream opened");
    let (mut buf, mut values) = (Vec::new(), Vec::new());
    while let Some(info) = stream.next_into(&mut buf) {
        info.expect("no item error");
        let reader =
            arrow::ipc::reader::StreamReader::try_new(std::io::Cursor::new(&buf), None).unwrap();
        for batch in reader {
            let batch = batch.unwrap();
            let col = batch
                .column_by_name("name_1")
                .expect("the projected column")
                .as_any()
                .downcast_ref::<arrow::array::StringArray>()
                .expect("Utf8");
            values.extend((0..col.len()).map(|r| col.value(r).to_string()));
        }
        buf.clear();
    }
    assert_eq!(
        values,
        (0..FEATURES).map(|i| text(1, i)).collect::<Vec<_>>(),
        "the projection of name_1 reads the second column"
    );

    // A filter: `name_1` equal to the second column's value of row 3 selects row 3 alone.
    let predicate =
        AdmittedPredicate::admit(format!("name_1 = '{}'", text(1, 3)), &ds).expect("admitted");
    assert_eq!(
        ids_of(&ds, &ViewportQuery::all().with_filter(predicate)),
        vec![3],
        "the filter on name_1 reads the second column"
    );
    let predicate =
        AdmittedPredicate::admit(format!("name_1 = '{}'", text(2, 3)), &ds).expect("admitted");
    assert_eq!(
        ids_of(&ds, &ViewportQuery::all().with_filter(predicate)),
        Vec::<u64>::new(),
        "and not the third, which the file calls name_1"
    );
    f.done();
}

/// The ruled refusal for a typed name the file holds for one column read under another name.
fn f1(typed: &str, shown: &str) -> String {
    format!("refused: the file holds `{typed}`, but that column is read under the name `{shown}`, so a condition that names `{typed}` does not read it")
}

/// The same for two or more columns; `read` is the shown names, each in backticks, as the message
/// gives them (and the rest, where there are more than three).
fn f2(typed: &str, read: &str) -> String {
    format!("refused: the file holds `{typed}`, but those columns are read under the names {read}, so a condition that names `{typed}` does not read them")
}

fn more(m: usize) -> String {
    format!(", and {m} more")
}

/// The refusal of `text` as a `FilterError`: its variant, or a panic naming what came instead.
fn refused(ds: &Dataset, text: &str) -> FilterError {
    match AdmittedPredicate::admit(text, ds) {
        Err(PredicateAdmitError::Filter(e)) => e,
        other => panic!(
            "{text}: a filter refusal was expected, got {:?}",
            other.err()
        ),
    }
}

/// The refusal of `text` as an unknown column: the variant's `column` and the whole message.
fn unknown(ds: &Dataset, text: &str) -> (String, String) {
    let e = refused(ds, text);
    match &e {
        FilterError::UnknownColumn { column, .. } => (column.clone(), e.to_string()),
        other => panic!("{text}: UnknownColumn was expected, got {other:?}"),
    }
}

fn is_admitted(ds: &Dataset, text: &str) -> bool {
    AdmittedPredicate::admit(text, ds).is_ok()
}

/// **T1.** Rows 1 to 3 of the form's section 3
/// (`governance/forms/engine/A-CONDITION-IN-THE-FILES-OWN-SPELLING-FULL-PREREGISTRATION.md`): where a
/// condition names a column by the file's own name, no column is shown under that name and the
/// condition has no other fault, the refusal says the name the column is read under. The shown
/// names are admitted as they are, and `A.B` without quotes is still refused as a qualified
/// reference.
///
/// Mutation M1: `read_under` is left empty.
///
/// RECORDED MUTATIONS of `a_condition_in_the_files_own_spelling_is_refused_with_the_shown_name`, each applied alone to `c7d5371bb099e84ed32252eaf8ad985544647437`, the named tests run, the change reverted:
/// - M1 (`read_under` left empty, by `.filter(|_| false)` in `namespace_admit`): this test failed, `assertion `left == right` failed: id = 1`, left `refused: `id` is not a column this dataset carries`, right the ruled message for one column, `id` and `id_1`.
#[test]
fn a_condition_in_the_files_own_spelling_is_refused_with_the_shown_name() {
    // Row 1: `ID` first, `id` last, read as `ID` and `id_1`.
    let f = fixture("o1-r1", "ID", &[("id", Kind::Int)]);
    let ds = f.open();
    assert_eq!(shown(&ds), vec!["ID", "geometry", "id_1"]);
    for text in ["id = 1", "\"id\" = 1"] {
        let (column, message) = unknown(&ds, text);
        assert_eq!(column, "id", "{text}");
        assert_eq!(message, f1("id", "id_1"), "{text}");
    }
    assert!(is_admitted(&ds, "ID = 1"), "the shown name ID is admitted");
    assert!(
        is_admitted(&ds, "id_1 = 1"),
        "the shown name id_1 is admitted"
    );
    f.done();

    // Row 2: `cell`, `CELL`, and then `CELL`, `cell`: the later column's own spelling.
    let f = fixture("o1-r2a", "id", &[("cell", Kind::Int), ("CELL", Kind::Int)]);
    let ds = f.open();
    assert_eq!(shown(&ds), vec!["id", "geometry", "cell", "CELL_1"]);
    let (column, message) = unknown(&ds, "CELL = 1");
    assert_eq!(column, "CELL");
    assert_eq!(message, f1("CELL", "CELL_1"));
    assert!(is_admitted(&ds, "cell = 1"));
    assert!(is_admitted(&ds, "CELL_1 = 1"));
    f.done();

    let f = fixture("o1-r2b", "id", &[("CELL", Kind::Int), ("cell", Kind::Int)]);
    let ds = f.open();
    assert_eq!(shown(&ds), vec!["id", "geometry", "CELL", "cell_1"]);
    let (column, message) = unknown(&ds, "\"cell\" = 1");
    assert_eq!(column, "cell");
    assert_eq!(message, f1("cell", "cell_1"));
    assert!(is_admitted(&ds, "CELL = 1"));
    f.done();

    // Row 3: `a.b`, `A.B`, read as `a.b` and `A.B_1`.
    let f = fixture("o1-r3", "id", &[("a.b", Kind::Int), ("A.B", Kind::Int)]);
    let ds = f.open();
    assert_eq!(shown(&ds), vec!["id", "geometry", "a.b", "A.B_1"]);
    let (column, message) = unknown(&ds, "\"A.B\" = 1");
    assert_eq!(column, "A.B");
    assert_eq!(message, f1("A.B", "A.B_1"));
    match refused(&ds, "A.B = 1") {
        FilterError::ConstructNotAdmitted { construct } => assert!(
            construct.contains("qualified column reference"),
            "refused as a qualified reference, as before: {construct}"
        ),
        other => panic!("A.B without quotes: a qualified reference was expected, got {other:?}"),
    }
    assert!(is_admitted(&ds, "\"a.b\" = 1"));
    assert!(is_admitted(&ds, "\"A.B_1\" = 1"));
    f.done();
}

/// **T2.** Rows 4 and 5: a name the file holds for several columns is refused with the shown names of
/// all of them, in file order, up to three, and then how many more.
///
/// Mutation M3: only the first position is taken. Mutation M4: the bound of three is removed. Also
/// M1.
///
/// RECORDED MUTATIONS of `a_name_several_columns_have_in_the_file_is_refused_with_their_shown_names`, each applied alone to `c7d5371bb099e84ed32252eaf8ad985544647437`, the named tests run, the change reverted:
/// - M1: this test failed, `assertion `left == right` failed: CELL = 1`, left `refused: `CELL` is not a column this dataset carries`.
/// - M3 (`.take(1)` after the filter): this test failed at the same assertion, left the message for one column, `CELL_1`, right the message for two columns.
/// - M4 (`MAX_READ_UNDER_SHOWN` set to `usize::MAX`): this test failed at the file with five of `CELL`, left the five names `CELL_1` to `CELL_5` with no count, right the first three and `, and 2 more`.
/// - M5 and M7 (a lookup of the file's own names placed before the shown names, or before the ambiguity rule): this test failed at `CELL = 1`, left the message for one column, since the mutation gave one name.
#[test]
fn a_name_several_columns_have_in_the_file_is_refused_with_their_shown_names() {
    let c = Kind::Int;
    let f = fixture("o2-r4", "id", &[("cell", c), ("CELL", c), ("CELL", c)]);
    let ds = f.open();
    assert_eq!(
        shown(&ds),
        vec!["id", "geometry", "cell", "CELL_1", "CELL_2"]
    );
    for text in ["CELL = 1", "\"CELL\" = 1"] {
        let (column, message) = unknown(&ds, text);
        assert_eq!(column, "CELL", "{text}");
        assert_eq!(message, f2("CELL", "`CELL_1`, `CELL_2`"), "{text}");
    }
    f.done();

    let f = fixture(
        "o2-r5",
        "id",
        &[
            ("cell", c),
            ("CELL", c),
            ("CELL", c),
            ("CELL", c),
            ("CELL", c),
            ("CELL", c),
        ],
    );
    let ds = f.open();
    assert_eq!(
        shown(&ds)[3..],
        ["CELL_1", "CELL_2", "CELL_3", "CELL_4", "CELL_5"]
    );
    let (column, message) = unknown(&ds, "CELL = 1");
    assert_eq!(column, "CELL");
    let read = format!("`CELL_1`, `CELL_2`, `CELL_3`{}", more(2));
    assert_eq!(message, f2("CELL", &read));
    f.done();
}

/// **T3.** A pin: a name that is neither a shown name nor the file's own name of a column is refused in
/// today's words, byte for byte. `Id` is not the file's `ID` (the compare is exact), `ZONE` is not the
/// file's `zone`, and `ä` is not the file's `Ä`.
///
/// Mutation M2: the file's name compared with the case ignored. Expected red at `Id`.
///
/// RECORDED MUTATIONS of `a_name_neither_shown_nor_the_files_is_refused_in_todays_words`, each applied alone to `c7d5371bb099e84ed32252eaf8ad985544647437`, the named tests run, the change reverted:
/// - M2 (the file's name compared with `eq_ignore_ascii_case`): this test failed at `Id = 1`, left the ruled message for one column with `Id` and `id_1`, right `refused: `Id` is not a column this dataset carries`.
#[test]
fn a_name_neither_shown_nor_the_files_is_refused_in_todays_words() {
    let todays = |name: &str| format!("refused: `{name}` is not a column this dataset carries");

    let f = fixture("o3-a", "ID", &[("id", Kind::Int)]);
    let ds = f.open();
    let (column, message) = unknown(&ds, "Id = 1");
    assert_eq!(column, "Id");
    assert_eq!(message, todays("Id"));
    f.done();

    let f = fixture("o3-b", "id", &[("zone", Kind::Text)]);
    let ds = f.open();
    for (text, name) in [
        ("ZONE = 'x'", "ZONE"),
        ("nosuch = 1", "nosuch"),
        ("\"ä\" = 1", "ä"),
    ] {
        let (column, message) = unknown(&ds, text);
        assert_eq!(column, name, "{text}");
        assert_eq!(message, todays(name), "{text}");
    }
    f.done();

    let f = fixture("o3-c", "id", &[("Ä", Kind::Text)]);
    let ds = f.open();
    assert_eq!(shown(&ds), vec!["id", "geometry", "Ä"]);
    let (column, message) = unknown(&ds, "\"ä\" = 'x'");
    assert_eq!(column, "ä");
    assert_eq!(message, todays("ä"));
    assert!(is_admitted(&ds, "\"Ä\" = 'x'"));
    f.done();
}

/// **T4.** A pin: a file with `id`, `id` and `fid`, opened with `fid` as the declared identity, reads
/// the second `id` as `id_1`; the condition `id = 1` is refused as ambiguous, as before, and not as a
/// condition in the file's own spelling.
///
/// Mutation M7: the file's own names are looked up before the ambiguity rule. Expected red here, and
/// in `the_shown_name_1_reads_the_same_column_in_a_projection_and_in_a_filter` for M5.
///
/// RECORDED MUTATIONS of `an_ambiguous_id_keeps_its_refusal_where_the_file_also_holds_a_renamed_id`, each applied alone to `c7d5371bb099e84ed32252eaf8ad985544647437`, the named tests run, the change reverted:
/// - M7 (the lookup of the file's own names at the top of the loop in `namespace_admit`, before the ambiguity rule, refusing with one name): this test failed, `the ambiguity refusal was expected, got UnknownColumn { column: "id", read_under: ["id_1"] }`.
#[test]
fn an_ambiguous_id_keeps_its_refusal_where_the_file_also_holds_a_renamed_id() {
    let f = fixture("o4", "id", &[("id", Kind::Int), ("fid", Kind::Int)]);
    let declaration = spatial_engine::identity::IdentityDeclaration::new(
        "fid",
        "own-spelling",
        "2026-12-24T00:00:00Z",
    );
    let ds = Dataset::open_with_declared_identity(&f.path, declaration, &CancelToken::new())
        .expect("the file opens with fid declared");
    assert_eq!(shown(&ds), vec!["id", "geometry", "id_1", "fid"]);
    let e = refused(&ds, "id = 1");
    assert!(
        matches!(
            &e,
            FilterError::IdentityAliasAmbiguous { column, source_column, by_row_position: false }
                if column == "id" && source_column == "fid"
        ),
        "the ambiguity refusal was expected, got {e:?}"
    );
    assert_eq!(
        e.to_string(),
        "refused: `id` is ambiguous — this dataset's identity is mapped from `fid`, and the file also \
         carries its own, unrelated column literally named `id`; a predicate cannot say which one it \
         means"
    );
    f.done();
}
