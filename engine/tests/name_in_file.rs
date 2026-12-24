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

use spatial_engine::{AdmittedPredicate, CancelToken, Dataset, ViewportQuery};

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
