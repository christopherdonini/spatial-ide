// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! **A decimal column above precision 38 is recorded by its declared type and set aside by name**
//! (`governance/forms/engine/WIDE-DECIMAL-ABOVE-PRECISION-38-SET-ASIDE-BY-NAME-FULL-PREREGISTRATION.md`
//! §4: WD-1 to WD-13; WD-8 is a declared gap with no test). Every file is written by
//! `spatial_engine::fixture`, once, under the test's own temp folder, and its sha256 is taken after
//! the write and checked equal at the end of each test that reads it. WU-1 to WU-3 are the unit
//! tests in `engine/src/dataset.rs`.

use std::collections::{BTreeMap, BTreeSet};
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicUsize, Ordering};

use arrow::array::{Int64Array, UInt64Array};
use arrow::datatypes::DataType;
use arrow::record_batch::RecordBatch;
use sha2::{Digest, Sha256};

use spatial_engine::fixture::{
    configured_connection, write_wide_decimal, write_wide_decimal_low, WideDecimalShape,
};
use spatial_engine::geoparquet::SanityLevel;
use spatial_engine::{
    AdmittedPredicate, Bbox, CancelToken, Dataset, EngineError, FilterError, IdentityDeclaration,
    PredicateAdmitError, ProjectionError, ViewportQuery,
};

struct Fixture {
    path: PathBuf,
    sha: String,
}

impl Fixture {
    fn open(&self) -> Dataset {
        Dataset::open(&self.path).expect("the file opens")
    }

    /// The file's bytes are what they were when it was written.
    fn unchanged(&self) {
        assert_eq!(
            sha256(&self.path),
            self.sha,
            "{} was changed",
            self.path.display()
        );
    }
}

fn sha256(path: &Path) -> String {
    let digest = Sha256::digest(std::fs::read(path).expect("read the fixture"));
    digest.iter().map(|b| format!("{b:02x}")).collect()
}

/// A folder of the test's own under the system temporary folder, named from the test, the process id
/// and a counter; cleared first, removed when the test ends (a panic too).
struct Dir(PathBuf);

impl Dir {
    fn new(test: &str) -> Dir {
        static NEXT: AtomicUsize = AtomicUsize::new(0);
        let n = NEXT.fetch_add(1, Ordering::Relaxed);
        let name = format!(
            "spatial-engine-wide-decimal-{test}-{}-{n}",
            std::process::id()
        );
        let path = std::env::temp_dir().join(name);
        let _ = std::fs::remove_dir_all(&path);
        std::fs::create_dir_all(&path).expect("fixture folder");
        Dir(path)
    }
}

impl Drop for Dir {
    fn drop(&mut self) {
        let _ = std::fs::remove_dir_all(&self.0);
    }
}

/// The fixture of the form's §4 that the test asks for, written once into the test's own folder.
fn fixture(dir: &Dir, name: &str) -> Fixture {
    use WideDecimalShape as S;
    let mut found = None;
    {
        let mut add = |n: &str, write: &dyn Fn(&Path)| {
            if n == name {
                let path = dir.0.join(format!("{name}.parquet"));
                write(&path);
                found = Some(Fixture {
                    sha: sha256(&path),
                    path,
                });
            }
        };
        let arrow = |shape, p, s| move |path: &Path| write_wide_decimal(path, shape, p, s);
        add("D38", &arrow(S::Plain, 38, 0));
        add("D39", &arrow(S::Plain, 39, 0));
        add("D57", &arrow(S::Plain, 57, 0));
        add("D76", &arrow(S::Plain, 76, 0));
        add("DS", &arrow(S::Plain, 40, 5));
        add("DI", &arrow(S::Plain, 39, 0));
        add("DG", &arrow(S::GeometryNamedD, 39, 0));
        add("DC-N", &arrow(S::CoveringStruct, 39, 0));
        add("DC-T", &arrow(S::CoveringTopLevel, 39, 0));
        add("DC-A", &arrow(S::CoveringAbsentPath, 39, 0));
        add("DC-L", &arrow(S::CoveringStructLv95, 39, 0));
        add("DM", &arrow(S::AllTypes, 39, 0));
        let low = |fixed, p| move |path: &Path| write_wide_decimal_low(path, fixed, p);
        add("DB39", &low(None, 39));
        add("DB40", &low(None, 40));
        add("D80", &low(Some(34), 80));
        add("DB80", &low(None, 80));
    }
    found.unwrap_or_else(|| panic!("no fixture {name}"))
}

/// The ids and `k` values a stream delivers, and the field names its first frame carries.
fn read(
    ds: &Dataset,
    q: &ViewportQuery,
    projection: Option<&[&str]>,
) -> (Vec<String>, BTreeMap<u64, Option<i64>>) {
    let stream = match projection {
        Some(names) => {
            let names: Vec<String> = names.iter().map(|n| n.to_string()).collect();
            let admitted = ds
                .resolve_projection(&names)
                .expect("an admitted projection");
            ds.stream_projected_with_cancel(q, &admitted, CancelToken::new())
        }
        None => ds.stream_with_cancel(q, CancelToken::new()),
    };
    let mut stream = stream.expect("a stream");
    let (mut fields, mut rows, mut buf) = (None, BTreeMap::new(), Vec::new());
    while let Some(info) = stream.next_into(&mut buf) {
        info.expect("a batch");
        let reader = arrow::ipc::reader::StreamReader::try_new(std::io::Cursor::new(&buf), None)
            .expect("an IPC frame");
        fields.get_or_insert_with(|| {
            reader
                .schema()
                .fields()
                .iter()
                .map(|f| f.name().clone())
                .collect()
        });
        for batch in reader {
            let batch: RecordBatch = batch.expect("a record batch");
            let ids = batch
                .column_by_name("id")
                .unwrap()
                .as_any()
                .downcast_ref::<UInt64Array>()
                .unwrap()
                .clone();
            let k = batch
                .column_by_name("k")
                .map(|c| c.as_any().downcast_ref::<Int64Array>().unwrap().clone());
            for i in 0..batch.num_rows() {
                rows.insert(ids.value(i), k.as_ref().map(|k| k.value(i)));
            }
        }
        buf.clear();
    }
    (fields.expect("at least one frame"), rows)
}

/// Today's text for a column of a refused type, as `AttributeUnpublishable` renders it and the filter
/// namespace carries it as its `reason` (`engine/src/error.rs`, `engine/src/attributes.rs`).
fn refusal_reason(ty: &str) -> String {
    format!(
        "refused: `d` cannot be published as an attribute — type is {ty}, which is not in the \
         admissible set for a published attribute (utf8, boolean, the 8/16/32/64-bit integers, \
         float64). Nothing is cast, widened or stringified to make a column fit; a conversion the \
         caller did not ask for is the silent conversion docs/01 principle 8 forbids"
    )
}

fn assert_recorded(ds: &Dataset, ty: DataType, what: &str) {
    let field = ds.file_schema().field_with_name("d").expect("a column d");
    assert_eq!(field.data_type(), &ty, "{what}: the recorded type of d");
    assert!(field.is_nullable(), "{what}: d stays nullable");
}

/// `["d"]` and `["d", "k"]` are refused by name, as today's `TypeNotAdmitted`, carrying `ty`.
fn assert_projection_refused(ds: &Dataset, ty: &str, what: &str) {
    for names in [
        vec!["d".to_string()],
        vec!["d".to_string(), "k".to_string()],
    ] {
        match ds.admit_projection(&names) {
            Err(ProjectionError::TypeNotAdmitted {
                column,
                arrow_type,
                source_type,
                ..
            }) => {
                assert_eq!(column, "d", "{what} {names:?}");
                assert_eq!(arrow_type, ty, "{what} {names:?}: the refusal's arrow_type");
                assert_eq!(
                    source_type.to_string(),
                    ty,
                    "{what} {names:?}: the refusal's source type"
                );
            }
            Err(other) => {
                panic!("{what} {names:?}: refused as {other:?}, expected TypeNotAdmitted")
            }
            Ok(_) => panic!("{what} {names:?}: the projection was admitted"),
        }
    }
}

/// `d = 1`, `d = 9007199254740993` and `d > 0` are each refused `ColumnNotFilterable`, naming `ty`.
fn assert_filters_refused(ds: &Dataset, ty: &str, what: &str) {
    for text in ["d = 1", "d = 9007199254740993", "d > 0"] {
        match AdmittedPredicate::admit(text, ds) {
            Err(PredicateAdmitError::Filter(FilterError::ColumnNotFilterable {
                column,
                reason,
            })) => {
                assert_eq!(column, "d", "{what} `{text}`");
                assert_eq!(reason, refusal_reason(ty), "{what} `{text}`: the reason");
            }
            Err(other) => {
                panic!("{what} `{text}`: refused as {other:?}, expected ColumnNotFilterable")
            }
            Ok(_) => panic!("{what} `{text}`: the filter was admitted"),
        }
    }
}

/// WD-1. The precision-38 file keeps `Decimal128(38, 0)` and is set aside as it is today.
#[test]
fn a_decimal_of_precision_38_keeps_its_type_and_is_set_aside_as_today() {
    let dir = Dir::new("a_decimal_of_precision_38_keeps_its_type_and_is_set_aside_as_today");
    let f = fixture(&dir, "D38");
    let ds = f.open();
    assert_recorded(&ds, DataType::Decimal128(38, 0), "D38");
    assert_projection_refused(&ds, "Decimal128(38, 0)", "D38");
    assert_filters_refused(&ds, "Decimal128(38, 0)", "D38");
    f.unchanged();
}

/// WD-2. A column declared above precision 38 is recorded as `Decimal256(p, 0)`, nullable.
#[test]
fn a_decimal_above_precision_38_is_recorded_by_its_declared_type() {
    let dir = Dir::new("a_decimal_above_precision_38_is_recorded_by_its_declared_type");
    for (name, p) in [("D39", 39), ("D57", 57), ("D76", 76)] {
        let f = fixture(&dir, name);
        assert_recorded(&f.open(), DataType::Decimal256(p, 0), name);
        f.unchanged();
    }
}

/// WD-3. A projection naming it is refused for its recorded type.
#[test]
fn a_decimal_above_precision_38_is_refused_for_projection_by_name() {
    let dir = Dir::new("a_decimal_above_precision_38_is_refused_for_projection_by_name");
    for (name, p) in [("D39", 39), ("D57", 57), ("D76", 76)] {
        let f = fixture(&dir, name);
        assert_projection_refused(&f.open(), &format!("Decimal256({p}, 0)"), name);
        f.unchanged();
    }
}

/// WD-4. A filter naming it is refused `ColumnNotFilterable` for its recorded type; no filter exists to stream with.
#[test]
fn a_filter_naming_a_decimal_above_precision_38_is_refused_by_name() {
    let dir = Dir::new("a_filter_naming_a_decimal_above_precision_38_is_refused_by_name");
    for (name, p) in [("D39", 39), ("D57", 57), ("D76", 76)] {
        let f = fixture(&dir, name);
        assert_filters_refused(&f.open(), &format!("Decimal256({p}, 0)"), name);
        f.unchanged();
    }
}

/// WD-5. Beside it every other column stays usable: `k` exact, `k = 3` gives {3}, ids 1 to 5 unprojected,
/// and no batch carries `d`.
#[test]
fn the_other_columns_stay_usable_beside_it() {
    let dir = Dir::new("the_other_columns_stay_usable_beside_it");
    let every = [
        "D38", "D39", "D57", "D76", "DB39", "DB40", "DS", "D80", "DB80", "DM",
    ];
    for name in every {
        let f = fixture(&dir, name);
        let ds = f.open();
        let (fields, ids) = read(&ds, &ViewportQuery::all(), None);
        assert_eq!(fields, ["id", "geometry"], "{name}: the unprojected frame");
        assert_eq!(
            ids.keys().copied().collect::<Vec<_>>(),
            [1, 2, 3, 4, 5],
            "{name}: ids"
        );
        let (fields, rows) = read(&ds, &ViewportQuery::all(), Some(&["k"]));
        assert_eq!(
            fields,
            ["id", "geometry", "k"],
            "{name}: the projected frame"
        );
        assert!(
            rows.iter().all(|(id, k)| *k == Some(*id as i64)),
            "{name}: k is exact: {rows:?}"
        );
        let filter = AdmittedPredicate::admit("k = 3", &ds)
            .unwrap_or_else(|e| panic!("{name}: k = 3 refused: {e:?}"));
        let (_, selected) = read(&ds, &ViewportQuery::all().with_filter(filter), None);
        assert_eq!(
            selected.keys().copied().collect::<Vec<_>>(),
            [3],
            "{name}: k = 3"
        );
        f.unchanged();
    }
}

/// WD-6. The set-aside is by declared precision, whatever the width or physical type.
#[test]
fn the_set_aside_is_by_precision_whatever_the_width_or_physical_type() {
    let dir = Dir::new("the_set_aside_is_by_precision_whatever_the_width_or_physical_type");
    for (name, p) in [
        ("DB39", 39),
        ("DB40", 40),
        ("D39", 39),
        ("D57", 57),
        ("D76", 76),
    ] {
        let f = fixture(&dir, name);
        let ds = f.open();
        let ty = format!("Decimal256({p}, 0)");
        assert_recorded(&ds, DataType::Decimal256(p, 0), name);
        assert_projection_refused(&ds, &ty, name);
        f.unchanged();
    }
}

/// WD-7. A nonzero scale is recorded with its scale.
#[test]
fn a_nonzero_scale_is_recorded_with_its_scale() {
    let dir = Dir::new("a_nonzero_scale_is_recorded_with_its_scale");
    let f = fixture(&dir, "DS");
    assert_recorded(&f.open(), DataType::Decimal256(40, 5), "DS");
    f.unchanged();
}

// WD-8 is a declared gap (the form's D-10): the builder fills in the converted type, so a file with
// only the logical type cannot be written; WU-1 pins the logical arm.

/// WD-9. Above precision 76 the type is recorded and never built; the column is set aside as the others.
#[test]
fn a_decimal_above_precision_76_is_set_aside_by_name_as_the_others() {
    let dir = Dir::new("a_decimal_above_precision_76_is_set_aside_by_name_as_the_others");
    for name in ["D80", "DB80"] {
        let f = fixture(&dir, name);
        let ds = f.open();
        assert_recorded(&ds, DataType::Decimal256(80, 0), name);
        assert_projection_refused(&ds, "Decimal256(80, 0)", name);
        assert_filters_refused(&ds, "Decimal256(80, 0)", name);
        f.unchanged();
    }
}

/// WD-10. An identity declared on such a column is refused, naming the declared type.
#[test]
fn a_decimal_above_precision_38_named_as_the_identity_is_refused_naming_its_declared_type() {
    let dir = Dir::new(
        "a_decimal_above_precision_38_named_as_the_identity_is_refused_naming_its_declared_type",
    );
    let f = fixture(&dir, "DI");
    let declared = IdentityDeclaration::new("d", "test", "2026-12-19T00:00:00Z");
    match Dataset::open_with_declared_identity(&f.path, declared, &CancelToken::new()) {
        Err(EngineError::IdentityUnusable { column, detail, .. }) => {
            assert_eq!(column, "d");
            assert!(
                detail.starts_with("type is Decimal256(39, 0);"),
                "the detail reads {detail:?}"
            );
        }
        Err(other) => panic!("expected IdentityUnusable, got {other:?}"),
        Ok(_) => panic!("expected IdentityUnusable, got an open"),
    }
    f.unchanged();
}

fn covering_detail(path: &str) -> String {
    format!(
        "the covering names `{path}`, which the file declares as a decimal of precision 39, and \
         the engine reads no decimal above precision 38"
    )
}

/// The area query's refusal detail, or a panic naming what came instead.
fn area_refusal(ds: &Dataset, bbox: Bbox, crs: &str, what: &str) -> String {
    match ds.stream_with_cancel(&ViewportQuery::viewport(bbox, crs), CancelToken::new()) {
        Err(EngineError::NoCoveringBbox { detail }) => detail,
        Err(other) => panic!("{what}: the area query was refused as {other:?}"),
        Ok(_) => panic!("{what}: the area query was not refused"),
    }
}

fn sanity_of(ds: &Dataset) -> (SanityLevel, String) {
    let a = ds.admission().expect("an admission record");
    (a.sanity_level, a.sanity_reason.clone())
}

/// WD-11. A covering naming such a column is recorded unusable at the open; an absent path is found first.
#[test]
fn a_covering_naming_a_decimal_above_precision_38_is_recorded_unusable() {
    let dir = Dir::new("a_covering_naming_a_decimal_above_precision_38_is_recorded_unusable");
    let degrees = || Bbox {
        xmin: 6.0,
        ymin: 45.0,
        xmax: 12.0,
        ymax: 51.0,
    };
    let lv95 = || Bbox {
        xmin: 2_601_900.0,
        ymin: 1_201_900.0,
        xmax: 2_603_100.0,
        ymax: 1_203_100.0,
    };
    let not_checked = |path: &str| {
        format!(
            "{}, so no level could be decided from it. Not checked",
            covering_detail(path)
        )
    };
    // (i) a struct covering and (ii) top-level covering columns, with no `crs` key.
    for (name, path) in [("DC-N", "bbox.xmin"), ("DC-T", "xmin")] {
        let f = fixture(&dir, name);
        let ds = f.open();
        assert!(
            ds.covering().is_none(),
            "{name}: the covering is not handed out"
        );
        assert_eq!(
            area_refusal(&ds, degrees(), "OGC:CRS84", name),
            covering_detail(path),
            "{name}: detail"
        );
        assert_eq!(
            sanity_of(&ds),
            (SanityLevel::NotChecked, not_checked(path)),
            "{name}: sanity"
        );
        let (_, rows) = read(&ds, &ViewportQuery::all(), Some(&["k"]));
        assert_eq!(rows.len(), 5, "{name}: k is usable");
        f.unchanged();
    }
    // (iii) ymin's path is absent and xmin is declared decimal(39): the absent path is found first.
    let f = fixture(&dir, "DC-A");
    let ds = f.open();
    assert!(ds.covering().is_none());
    assert_eq!(
        area_refusal(&ds, degrees(), "OGC:CRS84", "DC-A"),
        "the covering names `ymin`, which the file's schema does not contain"
    );
    assert_eq!(
        sanity_of(&ds),
        (
            SanityLevel::NotChecked,
            "the covering names `ymin`, which the file's schema does not contain, so no level could be decided from it. Not checked"
                .to_string()
        )
    );
    f.unchanged();
    // (iv) a declared CRS: the covering is unusable, and the sanity reason is the one a declared CRS gets.
    let f = fixture(&dir, "DC-L");
    let ds = f.open();
    assert!(
        ds.covering().is_none(),
        "DC-L: the covering is not handed out"
    );
    assert_eq!(
        area_refusal(&ds, lv95(), "EPSG:2056", "DC-L"),
        covering_detail("bbox.xmin")
    );
    let (level, reason) = sanity_of(&ds);
    assert_eq!(level, SanityLevel::NotChecked);
    assert!(
        reason.starts_with("no format rule was applied"),
        "DC-L: the reason reads {reason:?}"
    );
    f.unchanged();
}

/// WD-12. No column but a declared wide decimal changes its recorded type: every field equals DuckDB's own export.
#[test]
fn no_column_but_a_declared_wide_decimal_changes_its_recorded_type() {
    let dir = Dir::new("no_column_but_a_declared_wide_decimal_changes_its_recorded_type");
    let f = fixture(&dir, "DM");
    let ds = f.open();
    let conn = configured_connection().expect("a configured connection");
    let literal = f
        .path
        .to_str()
        .unwrap()
        .replace('\\', "/")
        .replace('\'', "''");
    let mut stmt = conn
        .prepare(&format!("SELECT * FROM read_parquet('{literal}') LIMIT 0"))
        .expect("prepare");
    let rows = stmt.query_arrow(duckdb::params![]).expect("the export");
    let export = rows.get_schema();
    rows.for_each(drop);
    assert_eq!(ds.file_schema().fields().len(), export.fields().len());
    let mut seen = BTreeSet::new();
    for (resident, exported) in ds.file_schema().fields().iter().zip(export.fields()) {
        assert_eq!(resident.name(), exported.name());
        seen.insert(resident.name().clone());
        if resident.name() == "d" {
            assert_eq!(
                resident.data_type(),
                &DataType::Decimal256(39, 0),
                "d is recorded by its declaration"
            );
        } else {
            assert_eq!(
                resident.data_type(),
                exported.data_type(),
                "{}: the type DuckDB reports",
                resident.name()
            );
        }
    }
    assert!(
        seen.contains("s") && seen.contains("dec") && seen.contains("d"),
        "the fixture's shape: {seen:?}"
    );
    f.unchanged();
}

/// WD-13. A primary geometry column declared as such a column is refused, naming the declared type.
#[test]
fn a_decimal_above_precision_38_named_as_the_geometry_column_is_refused_naming_its_declared_type() {
    let dir = Dir::new("a_decimal_above_precision_38_named_as_the_geometry_column_is_refused_naming_its_declared_type");
    let f = fixture(&dir, "DG");
    match Dataset::open(&f.path) {
        Err(EngineError::Source(text)) => {
            assert_eq!(
                text,
                "geometry column `d` is Decimal256(39, 0); WKB must be a binary column"
            )
        }
        Err(other) => panic!("expected Source, got {other:?}"),
        Ok(_) => panic!("expected a refusal, got an open"),
    }
    f.unchanged();
}
