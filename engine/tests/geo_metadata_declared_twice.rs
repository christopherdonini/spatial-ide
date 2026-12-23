// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! `governance/forms/engine/WHAT-THE-GEO-METADATA-DECLARES-A-REPEATED-MEMBER-IS-REFUSED-FULL-PREREGISTRATION.md`
//! §4, R1 to R7: a member the engine reads, repeated inside the one `geo` value the open takes with
//! unequal values, is refused at the open, and the refusal names the member by its path. An equal
//! repeat, and a repeat of a member the engine does not read, open as before. The string asserted
//! here is the advisor's S-3 of ADV-2026-12-23-04, written into `s3` below by a script.
//!
//! Every file is written in-test: ten rows, `id`, `geometry`, `geom_far`, `bbox` and `bbox_far`,
//! and one `geo` key whose value is the text the case gives.

use std::path::{Path, PathBuf};
use std::sync::Arc;

use arrow::array::{ArrayRef, BinaryBuilder, Float64Array, StructArray, UInt64Array};
use arrow::datatypes::{DataType, Field, Fields, Schema};
use arrow::record_batch::RecordBatch;
use parquet::arrow::ArrowWriter;
use parquet::file::metadata::KeyValue;
use parquet::file::properties::WriterProperties;

use spatial_engine::crs::CrsAssertion;
use spatial_engine::fixture::LV95_PROJJSON;
use spatial_engine::identity::IdentityDeclaration;
use spatial_engine::{CancelToken, Dataset, EngineError, PoolConfig};

const N: u64 = 10;
const M3857: &str = include_str!("data/epsg3857.projjson");

/// S-3 of ADV-2026-12-23-04, `path` being the member's path from the root of the `geo` value.
fn s3(path: &str) -> String {
    format!("the file's `geo` metadata, which describes its geometry, gives `{path}` more than once, with values that differ. The engine does not choose between them, and it cannot tell which one is right. To end the refusal for this entry, write the file again with it given once. The file can still be refused for another entry")
}

/// What the open answers for a repeat: `geo metadata: ` and S-3.
fn refusal_text(path: &str) -> String {
    format!("geo metadata: {}", s3(path))
}

fn write(tag: &str, geo: &str) -> PathBuf {
    let dir = std::env::temp_dir().join("spatial-engine-geo-metadata-declared-twice");
    std::fs::create_dir_all(&dir).expect("fixture dir");
    let path = dir.join(format!("{tag}.parquet"));
    let polys = |dx: f64| -> ArrayRef {
        let mut b = BinaryBuilder::new();
        for i in 0..N {
            let (e, n) = (2_600_000.0 + i as f64 + dx, 1_200_000.0 + i as f64);
            let ring = vec![[e, n], [e + 1.0, n], [e + 1.0, n + 1.0], [e, n]];
            b.append_value(spatial_engine::wkb::encode_polygon(&[ring]));
        }
        Arc::new(b.finish())
    };
    let boxes = |dx: f64| -> ArrayRef {
        let col = |base: f64, d: f64| -> ArrayRef {
            Arc::new(Float64Array::from_iter_values(
                (0..N).map(|i| base + i as f64 + d),
            ))
        };
        let fields: Fields = ["xmin", "ymin", "xmax", "ymax"]
            .iter()
            .map(|n| Field::new(*n, DataType::Float64, false))
            .collect();
        let arrays = vec![
            col(2_600_000.0, dx),
            col(1_200_000.0, 0.0),
            col(2_600_001.0, dx),
            col(1_200_001.0, 0.0),
        ];
        Arc::new(StructArray::new(fields, arrays, None))
    };
    let cols: Vec<(&str, ArrayRef)> = vec![
        ("id", Arc::new(UInt64Array::from_iter_values(0..N))),
        ("geometry", polys(0.0)),
        ("geom_far", polys(10_000.0)),
        ("bbox", boxes(0.0)),
        ("bbox_far", boxes(1_000_000.0)),
    ];
    let fields: Vec<Field> = cols
        .iter()
        .map(|(n, a)| Field::new(*n, a.data_type().clone(), false))
        .collect();
    let schema = Arc::new(Schema::new(fields));
    let arrays = cols.into_iter().map(|(_, a)| a).collect();
    let batch = RecordBatch::try_new(schema.clone(), arrays).unwrap();
    let kv = vec![KeyValue::new("geo".to_string(), geo.to_string())];
    let props = WriterProperties::builder()
        .set_key_value_metadata(Some(kv))
        .build();
    let file = std::fs::File::create(&path).unwrap();
    let mut w = ArrowWriter::try_new(file, schema, Some(props)).expect("writer");
    w.write(&batch).expect("write");
    w.close().expect("close");
    path
}

fn compact(raw: &str) -> String {
    serde_json::from_str::<serde_json::Value>(raw)
        .unwrap()
        .to_string()
}

fn lv() -> String {
    compact(LV95_PROJJSON)
}

fn m3() -> String {
    compact(M3857)
}

fn covbb(b: &str) -> String {
    format!(
        r#"{{"xmin":["{b}","xmin"],"ymin":["{b}","ymin"],"xmax":["{b}","xmax"],"ymax":["{b}","ymax"]}}"#
    )
}

/// The geometry column's object, every member given once, with `crs` as given.
fn col_with(crs: &str) -> String {
    format!(
        r#"{{"encoding":"WKB","geometry_types":["Polygon"],"crs":{crs},"covering":{{"bbox":{}}},"bbox":[2600000,1200000,2600010,1200010]}}"#,
        covbb("bbox")
    )
}

/// The same with an `edges` member, which the engine does not read.
fn col_edges(edges: &str) -> String {
    col_with(&lv()).replacen(
        r#""encoding":"WKB""#,
        &format!(r#""encoding":"WKB","edges":"{edges}""#),
        1,
    )
}

fn root(columns: &str) -> String {
    format!(r#"{{"version":"1.1.0","primary_column":"geometry",{columns}}}"#)
}

/// The file that gives every member once.
fn single() -> String {
    root(&format!(r#""columns":{{"geometry":{}}}"#, col_with(&lv())))
}

/// `text` with `before` and `after` put around the one occurrence of `anchor`.
fn splice(text: &str, anchor: &str, before: &str, after: &str) -> String {
    assert_eq!(text.matches(anchor).count(), 1, "the anchor {anchor}");
    text.replacen(anchor, &format!("{before}{anchor}{after}"), 1)
}

/// `after` put behind the last occurrence of `anchor`.
fn splice_last(text: &str, anchor: &str, after: &str) -> String {
    let end = text.rfind(anchor).expect("the anchor") + anchor.len();
    format!("{}{after}{}", &text[..end], &text[end..])
}

/// One file for each member of the form's cases 11 to 22, as (path, text): the member given twice,
/// the second value unequal (`equal` false) or the same as the first (`equal` true).
fn cases(equal: bool) -> Vec<(String, String)> {
    let s = single();
    let after = |anchor: &str, other: &str| {
        let second = if equal { anchor } else { other };
        splice(&s, anchor, "", &format!(",{second}"))
    };
    let before = |anchor: &str, other: &str| {
        let first = if equal { anchor } else { other };
        splice(&s, anchor, &format!("{first},"), "")
    };
    let g = |member: &str| format!("columns.geometry.{member}");
    let covering = |b: &str| format!(r#""covering":{{"bbox":{}}}"#, covbb(b));
    let bbox = |b: &str| format!(r#""bbox":{}"#, covbb(b));
    let edge = |n: &str, b: &str| format!(r#""{n}":["{b}","{n}"]"#);
    let two_columns = |a: String, b: String| {
        let both = format!(r#""columns":{{"geometry":{a}}},"columns":{{"geometry":{b}}}"#);
        root(&both)
    };
    let two_names =
        |a: String, b: String| root(&format!(r#""columns":{{"geometry":{a},"geometry":{b}}}"#));
    let (first, second) = (
        col_edges("planar"),
        col_edges(if equal { "planar" } else { "spherical" }),
    );
    let (wkb, poly) = (r#""encoding":"WKB""#, r#""encoding":"geoarrow.polygon""#);
    let (id2056, id3857) = (
        r#""id":{"authority":"EPSG","code":2056}"#,
        r#""id":{"authority":"EPSG","code":3857}"#,
    );
    let unit = r#""unit":"metre""#;
    let foot = if equal { unit } else { r#""unit":"foot""# };
    let prim = r#""primary_column":"geometry""#;
    let t = |s: &str| s.to_string();
    let (v1, v0) = (r#""version":"1.1.0""#, r#""version":"1.0.0""#);
    let (pf, pn) = (
        r#""primary_column":"geom_far""#,
        r#""geometry_types":["Polygon"]"#,
    );
    let (pt, bb) = (
        r#""geometry_types":["Point"]"#,
        r#""bbox":[2600000,1200000,2600010,1200010]"#,
    );
    let bb_far = r#""bbox":[3600000,1200000,3600010,1200010]"#;
    let mut v = vec![
        (t("version"), after(v1, v0)),
        (t("primary_column"), before(prim, pf)),
        (t("columns"), two_columns(first.clone(), second.clone())),
        (t("columns.geometry"), two_names(first, second)),
        (g("encoding"), before(wkb, poly)),
        (g("encoding"), after(wkb, poly)),
        (g("geometry_types"), after(pn, pt)),
        (
            g("crs"),
            after(&format!(r#""crs":{}"#, lv()), &format!(r#""crs":{}"#, m3())),
        ),
        (g("crs.id"), after(id2056, id3857)),
        (g("crs.id.code"), after(r#""code":2056"#, r#""code":3857"#)),
        (
            g("crs.coordinate_system.axis[1].unit"),
            splice_last(&s, unit, &format!(",{foot}")),
        ),
        (g("bbox"), after(bb, bb_far)),
        (
            g("covering"),
            after(&covering("bbox"), &covering("bbox_far")),
        ),
        (g("covering.bbox"), after(&bbox("bbox"), &bbox("bbox_far"))),
    ];
    for n in ["xmin", "ymin", "xmax", "ymax"] {
        v.push((
            g(&format!("covering.bbox.{n}")),
            after(&edge(n, "bbox"), &edge(n, "bbox_far")),
        ));
    }
    v
}

fn refusal(r: Result<Dataset, EngineError>, what: &str) -> String {
    match r {
        Ok(_) => panic!("{what}: the file opened"),
        Err(e) => e.to_string(),
    }
}

/// `single` with one more member after its `crs`, given whole as `"name":value`.
fn crs_then(member: &str) -> String {
    splice(
        &single(),
        &format!(r#""crs":{}"#, lv()),
        "",
        &format!(",{member}"),
    )
}

/// What a file's open settled, as text: the column, the CRS, the types, the covering, the encoding
/// and the version.
fn facts(ds: &Dataset) -> String {
    let (column, crs) = (ds.geometry_column(), ds.crs());
    let (types, covering) = (ds.declared_geometry_types(), ds.covering());
    let rest = (ds.geometry_encoding(), ds.geoparquet_version());
    format!("{column}|{crs:?}|{types:?}|{covering:?}|{rest:?}")
}

fn open_with(
    path: &Path,
    assertion: Option<CrsAssertion>,
    identity: Option<IdentityDeclaration>,
    set_aside: bool,
    cancel: &CancelToken,
) -> Result<Dataset, EngineError> {
    let pool = PoolConfig::default();
    if set_aside {
        Dataset::open_cancellable_setting_aside_file_id(path, assertion, identity, cancel, pool)
    } else {
        Dataset::open_cancellable(path, assertion, identity, cancel, pool)
    }
}

/// **R1.** Eighteen files, cases 11 to 22 with `encoding` in both orders, `crs`, `crs.id`,
/// `crs.id.code` and the `unit` of an axis inside `crs`, and all four edges. In the file for
/// `columns` the two values differ only in `edges`, which the engine does not read. Each is
/// refused with the whole message, S-3 with its path.
///
/// Mutation M8: the scanner's call in `GeoMeta::parse` deleted. Expected failure: this test fails,
/// every file having opened or been refused in other words. Mutation M14: the walk of `crs` stops
/// at its own members. Expected failure: the files for `crs.id.code` and the axis. Mutation M15:
/// lists inside `crs` not entered. Expected failure: the axis. Mutation M16: the edges cut to
/// `xmin`. Expected failure: the file for `ymin`.
/// Recorded at 7e042390b: M8, M13, M14, M15 and M16 each applied, this test failed.
#[test]
fn each_member_the_engine_reads_repeated_with_other_values_is_refused_by_its_path() {
    let all = cases(false);
    assert_eq!(all.len(), 18);
    let mut failed = Vec::new();
    for (i, (member, text)) in all.iter().enumerate() {
        let got = match Dataset::open(write(&format!("r1-{i}"), text)) {
            Ok(_) => "the file opened".to_string(),
            Err(e) => e.to_string(),
        };
        if got != refusal_text(member) {
            failed.push(format!("{member}: {got}"));
        }
    }
    assert!(failed.is_empty(), "{failed:#?}");
}

/// **R2.** The same members, equal; and one `crs` repeated with other spacing and member order.
/// Each opens with the column, CRS, covering, types and version of the file that gives every
/// member once.
///
/// Mutation M9: any repeat refused, equal or not. Expected failure: this test fails at the first
/// equal file. Mutation M10: a repeat compared by its bytes only. Expected failure: the file with
/// the other spacing.
/// Recorded at 7e042390b: M9 and M10 each applied, this test failed.
#[test]
fn a_member_repeated_with_equal_values_opens() {
    let want = facts(&Dataset::open(write("r2-single", &single())).expect("the single file"));
    let mut files = cases(true);
    // The first value of `crs` with spaces and the members the other way round; the second is the
    // one `single` holds.
    let v: serde_json::Value = serde_json::from_str(LV95_PROJJSON).unwrap();
    let reversed = v.as_object().unwrap().iter().rev();
    let members: Vec<String> = reversed.map(|(k, x)| format!("\"{k}\" : {x}")).collect();
    let spaced = format!("{{ {} }}", members.join(" ,\n  "));
    assert_ne!(spaced, lv());
    let crs = format!(r#""crs":{}"#, lv());
    let text = splice(&single(), &crs, &format!(r#""crs":{spaced},"#), "");
    files.push(("other spacing".to_string(), text));
    let mut failed = Vec::new();
    for (i, (name, text)) in files.iter().enumerate() {
        match Dataset::open(write(&format!("r2-{i}"), text)) {
            Ok(ds) if facts(&ds) == want => {}
            Ok(ds) => failed.push(format!("{name}: opened with {}", facts(&ds))),
            Err(e) => failed.push(format!("{name}: {e}")),
        }
    }
    assert!(failed.is_empty(), "{failed:#?}");
}

/// **R3.** `edges`, `orientation`, `epoch`, `creator`, a second covering kind, and for the column
/// that is not primary its `encoding` and its name, each repeated with other values: each opens.
///
/// Mutation M11: every member counts, read or not. Expected failure: this test fails at the first
/// of them.
/// Recorded at 7e042390b: M11 applied, this test failed.
#[test]
fn a_repeated_member_the_engine_does_not_read_opens() {
    let s = single();
    let in_col = |extra: &str| splice(&s, r#""encoding":"WKB""#, "", &format!(",{extra}"));
    let covering = format!(r#""covering":{{"bbox":{}}}"#, covbb("bbox"));
    let kind = format!(
        r#""covering":{{"bbox":{},"polygon":["p"],"polygon":["q"]}}"#,
        covbb("bbox")
    );
    let other = |members: &str| {
        root(&format!(
            r#""columns":{{"geometry":{},{members}}}"#,
            col_with(&lv())
        ))
    };
    let creators = r#","creator":{"name":"a"},"creator":{"name":"b"}"#;
    let files = vec![
        ("edges", in_col(r#""edges":"planar","edges":"spherical""#)),
        (
            "orientation",
            in_col(r#""orientation":"ccw","orientation":"cw""#),
        ),
        ("epoch", in_col(r#""epoch":2020.5,"epoch":2000.0"#)),
        ("creator", splice(&s, r#""version":"1.1.0""#, "", creators)),
        ("covering-kind", s.replacen(&covering, &kind, 1)),
        (
            "other-encoding",
            other(r#""geom_far":{"encoding":"WKB","encoding":"geoarrow.point"}"#),
        ),
        (
            "other-name",
            other(r#""geom_far":{"encoding":"WKB"},"geom_far":{"encoding":"WKT"}"#),
        ),
    ];
    let mut failed = Vec::new();
    for (name, text) in &files {
        match Dataset::open(write(&format!("r3-{name}"), text)) {
            Ok(ds) if ds.geometry_column() == "geometry" => {}
            Ok(ds) => failed.push(format!("{name}: opened on {}", ds.geometry_column())),
            Err(e) => failed.push(format!("{name}: {e}")),
        }
    }
    assert!(failed.is_empty(), "{failed:#?}");
}

/// **R4.** `crs` and `\u0063rs`, and the column's name in two spellings, with other values: both
/// refused, the two spellings being one name in JSON.
///
/// Mutation M12: a name with a backslash not decoded. Expected failure: this test fails, both
/// files having opened.
/// Recorded at 7e042390b: M8, M12 and M13 each applied, this test failed.
#[test]
fn two_spellings_of_one_name_are_one_member() {
    let crs_two = crs_then(&format!(r#""\u0063rs":{}"#, m3()));
    let name_two = root(&format!(
        r#""columns":{{"geometry":{},"\u0067eometry":{}}}"#,
        col_edges("planar"),
        col_edges("spherical")
    ));
    for (name, text, path) in [
        ("crs", crs_two, "columns.geometry.crs"),
        ("name", name_two, "columns.geometry"),
    ] {
        let got = refusal(Dataset::open(write(&format!("r4-{name}"), &text)), name);
        assert_eq!(got, refusal_text(path), "{name}");
    }
}

/// **R5.** `covering` twice, equal as parsed, the first with `bbox` twice and unequal: refused, by
/// the inner path.
///
/// Mutation M13: only the last occurrence of a container walked. Expected failure: this test
/// fails, the file having opened.
/// Recorded at 7e042390b: M8 and M13 each applied, this test failed.
#[test]
fn a_repeat_inside_an_earlier_equal_value_is_refused() {
    let anchor = format!(r#""covering":{{"bbox":{}}}"#, covbb("bbox"));
    let (near, far) = (covbb("bbox"), covbb("bbox_far"));
    let twice = format!(r#""covering":{{"bbox":{near},"bbox":{far}}},"covering":{{"bbox":{far}}}"#);
    let text = single().replacen(&anchor, &twice, 1);
    let got = refusal(Dataset::open(write("r5", &text)), "r5");
    assert_eq!(got, refusal_text("columns.geometry.covering.bbox"));
}

/// **R6.** A repeated `crs` is refused with S-3 whatever else the open was asked: plain, with its
/// two values the other way round, with `primary_column` written after `columns`, with an
/// assertion, with a declared identity, with `id` set aside. Then a repeated `crs` whose last
/// value has no coordinate system.
///
/// Mutation M17: the scanner called at the end of `GeoMeta::parse`. Expected failure: this test
/// fails at the last file, which is refused for its missing coordinate system first.
/// Recorded at 7e042390b: M8, M13 and M17 each applied, this test failed.
#[test]
fn the_refusal_does_not_depend_on_an_assertion_an_identity_or_another_fault() {
    let want = refusal_text("columns.geometry.crs");
    let crs = format!(r#""crs":{}"#, lv());
    let second = format!(r#""crs":{}"#, m3());
    let reversed = splice(&single(), &crs, &format!("{second},"), "");
    let columns_first = format!(
        r#"{{"version":"1.1.0","columns":{{"geometry":{}}},"primary_column":"geometry"}}"#,
        col_with(&lv()).replacen(&crs, &format!("{crs},{second}"), 1)
    );
    let no_cs = crs_then(r#""crs":{"type":"ProjectedCRS","name":"no coordinate system"}"#);
    let assertion = CrsAssertion {
        identifier: "EPSG:3857".to_string(),
        definition_json: None,
        by: "geo-metadata-declared-twice".to_string(),
        at: "2026-12-23T00:00:00Z".to_string(),
        definition_provenance: "pasted".to_string(),
    };
    let declared = IdentityDeclaration::new("id", "geo-metadata-declared-twice", "2026-12-23");
    let live = CancelToken::new();
    let files = [
        ("plain", write("r6-plain", &crs_then(&second))),
        ("reversed", write("r6-reversed", &reversed)),
        ("columns-first", write("r6-columns-first", &columns_first)),
        ("no-cs", write("r6-no-cs", &no_cs)),
    ];
    for (name, path) in &files {
        let got = refusal(open_with(path, None, None, false, &live), name);
        assert_eq!(got, want, "{name}");
    }
    let path = &files[0].1;
    let got = refusal(
        open_with(path, Some(assertion), None, false, &live),
        "assertion",
    );
    assert_eq!(got, want, "with an assertion");
    let got = refusal(
        open_with(path, None, Some(declared), false, &live),
        "identity",
    );
    assert_eq!(got, want, "with a declared identity");
    let got = refusal(open_with(path, None, None, true, &live), "set aside");
    assert_eq!(got, want, "with `id` set aside");
}

/// **R7.** A token cancelled before the open. A repeated `crs`: S-3, as the refusal of `geo`
/// stands before the first step a cancel reaches. A sound file: `Cancelled`.
///
/// Mutation M8: the scanner's call deleted. Expected failure: this test fails at the repeated
/// file, which then ends as `Cancelled`.
/// Recorded at 7e042390b: M8 and M13 each applied, this test failed.
#[test]
fn a_cancelled_open_of_such_a_file_is_refused_and_of_a_sound_file_is_cancelled() {
    let cancelled = CancelToken::new();
    cancelled.cancel();
    let repeated = write("r7-repeated", &crs_then(&format!(r#""crs":{}"#, m3())));
    let got = refusal(
        open_with(&repeated, None, None, false, &cancelled),
        "repeated",
    );
    assert_eq!(got, refusal_text("columns.geometry.crs"));
    match open_with(&write("r7-sound", &single()), None, None, false, &cancelled) {
        Err(EngineError::Cancelled) => {}
        Err(e) => panic!("the sound file was refused as `{e}`, not as cancelled"),
        Ok(_) => panic!("the sound file opened on a cancelled token"),
    }
}
