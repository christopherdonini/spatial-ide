// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! `governance/forms/engine/TWO-GEO-KEYS-THAT-DIFFER-THE-APP-SAYS-SO-FULL-PREREGISTRATION.md` §4,
//! E1 to E9: of several `geo` keys in one file the engine takes the first in the file's order, and
//! where another key differs in a fact the engine reads, or cannot be used, the open records it
//! (`Dataset::other_geo_keys`). Nothing else of the open changes.
//!
//! Every file is written in-test by `fixture::write_with_geo_keys`: ten rows, `id`, `geometry`,
//! `geom_far`, `bbox` and `bbox_far`, in EPSG:2056, and the footer keys the case gives.

use std::path::PathBuf;

use spatial_engine::crs::CrsAssertion;
use spatial_engine::fixture::{write_with_geo_keys, LV95_PROJJSON};
use spatial_engine::{
    Bbox, CancelToken, CrsSource, Dataset, EngineError, GeoFact, OtherGeoKeys, ViewportQuery,
};

const M3857: &str = include_str!("data/epsg3857.projjson");

fn compact(raw: &str) -> String {
    serde_json::from_str::<serde_json::Value>(raw)
        .unwrap()
        .to_string()
}

fn covbb(b: &str) -> String {
    format!(
        r#"{{"xmin":["{b}","xmin"],"ymin":["{b}","ymin"],"xmax":["{b}","xmax"],"ymax":["{b}","ymax"]}}"#
    )
}

/// A sound `geo` text for `column`, whose covering is the struct `cov`.
fn key(version: &str, column: &str, crs: &str, cov: &str) -> String {
    format!(
        r#"{{"version":"{version}","primary_column":"{column}","columns":{{"{column}":{{"encoding":"WKB","geometry_types":["Polygon"],"crs":{crs},"covering":{{"bbox":{}}},"bbox":[2600000,1200000,2600010,1200010]}}}}}}"#,
        covbb(cov)
    )
}

/// The key the first cases read by: column `geometry`, version 1.1.0, LV95.
fn key_a() -> String {
    key("1.1.0", "geometry", &compact(LV95_PROJJSON), "bbox")
}

/// A sound key that differs from [`key_a`] in the column, the version and the CRS.
fn key_b() -> String {
    key("1.0.0", "geom_far", &compact(M3857), "bbox_far")
}

fn write(tag: &str, geos: &[Option<&str>], between: usize) -> PathBuf {
    let dir = std::env::temp_dir().join("spatial-engine-two-geo-keys");
    std::fs::create_dir_all(&dir).expect("fixture dir");
    let path = dir.join(format!("{tag}.parquet"));
    write_with_geo_keys(&path, geos, between);
    path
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

/// **E1.** Of two sound keys 3,000 other keys apart, in both orders, the open takes the first: its
/// column, its version and its CRS. 3,000 keys are more than one chunk of the footer's key list.
#[test]
fn the_first_geo_key_in_the_file_is_taken_across_more_than_one_chunk() {
    let (a, b) = (key_a(), key_b());
    let fa = write("e1-ab", &[Some(&a), Some(&b)], 3000);
    let fb = write("e1-ba", &[Some(&b), Some(&a)], 3000);

    let ds = Dataset::open(&fa).expect("F1a opens");
    assert_eq!(ds.geometry_column(), "geometry");
    assert_eq!(ds.geoparquet_version(), "1.1.0");
    assert_eq!(ds.crs().identifier(), "EPSG:2056");

    let ds = Dataset::open(&fb).expect("F1b opens");
    assert_eq!(ds.geometry_column(), "geom_far");
    assert_eq!(ds.geoparquet_version(), "1.0.0");
    assert_eq!(ds.crs().identifier(), "EPSG:3857");
}

/// **E6.** A first key that cannot be used is refused in today's words, whole, beside a sound
/// second; the second is never taken in its place.
#[test]
fn a_first_key_that_cannot_be_used_is_refused_beside_a_sound_second() {
    let a = key_a();
    let f = write("e6", &[Some("this is no json"), Some(&a)], 3);
    match Dataset::open(&f) {
        Err(e @ EngineError::GeoMetadata(_)) => assert_eq!(
            e.to_string(),
            "geo metadata: `geo` is not JSON: expected ident at line 1 column 2"
        ),
        Err(other) => panic!("another refusal: {other}"),
        Ok(_) => panic!("the file opened on its second key"),
    }
}

/// **E9.** F1a's keys and the first key alone give the same open: column, CRS, version, types,
/// covering, encoding, the admission record and the rows of one area query.
#[test]
fn the_other_key_changes_nothing_else_of_the_open() {
    let (a, b) = (key_a(), key_b());
    let two = write("e9-two", &[Some(&a), Some(&b)], 3000);
    let one = write("e9-one", &[Some(&a)], 0);
    let (x, y) = (
        Dataset::open(&two).expect("two keys open"),
        Dataset::open(&one).expect("one key opens"),
    );
    assert_eq!(x.geometry_column(), y.geometry_column());
    assert_eq!(x.crs().identifier(), y.crs().identifier());
    assert_eq!(x.geoparquet_version(), y.geoparquet_version());
    assert_eq!(x.declared_geometry_types(), y.declared_geometry_types());
    assert_eq!(x.geometry_encoding(), y.geometry_encoding());
    assert_eq!(format!("{:?}", x.covering()), format!("{:?}", y.covering()));
    assert!(x.covering().is_some(), "the covering is the first key's");
    assert_eq!(
        format!("{:?}", x.admission()),
        format!("{:?}", y.admission())
    );
    let q = ViewportQuery::viewport(
        Bbox {
            xmin: 2_600_002.5,
            ymin: 1_200_000.0,
            xmax: 2_600_005.5,
            ymax: 1_200_020.0,
        },
        "EPSG:2056",
    );
    let (rows_x, rows_y) = (ids_of(&x, &q), ids_of(&y, &q));
    assert_eq!(rows_x, rows_y);
    assert!(!rows_x.is_empty() && rows_x.len() < 10, "{rows_x:?}");
}

/// `text` with its one occurrence of `from` put as `to`.
fn swap(text: &str, from: &str, to: &str) -> String {
    assert_eq!(text.matches(from).count(), 1, "the anchor {from}");
    text.replacen(from, to, 1)
}

fn lv() -> String {
    compact(LV95_PROJJSON)
}

/// [`key_a`] with no `crs` member.
fn key_no_crs() -> String {
    swap(&key_a(), &format!(r#","crs":{}"#, lv()), "")
}

fn assertion() -> CrsAssertion {
    CrsAssertion {
        identifier: "EPSG:2056".to_string(),
        definition_json: Some(lv()),
        by: "test".to_string(),
        at: "2026-12-24T00:00:00Z".to_string(),
        definition_provenance: "pasted".to_string(),
    }
}

fn record(ds: &Dataset) -> Option<OtherGeoKeys> {
    ds.other_geo_keys().cloned()
}

fn told(keys: u32, names: &[GeoFact], some_unusable: bool) -> Option<OtherGeoKeys> {
    Some(OtherGeoKeys {
        keys,
        differs_in: names.to_vec(),
        some_unusable,
    })
}

/// **E2.** One file for each of the seven facts, the other key differing in that fact alone: the
/// record names it and nothing else, and the file is read by its first key.
#[test]
fn each_fact_that_differs_is_named_alone() {
    let a = key_a();
    let cases: Vec<(GeoFact, String)> = vec![
        (
            GeoFact::Version,
            swap(&a, r#""version":"1.1.0""#, r#""version":"1.0.0""#),
        ),
        (
            GeoFact::PrimaryColumn,
            key("1.1.0", "geom_far", &lv(), "bbox"),
        ),
        (
            GeoFact::Encoding,
            swap(&a, r#""encoding":"WKB""#, r#""encoding":"wkb""#),
        ),
        (
            GeoFact::GeometryTypes,
            swap(
                &a,
                r#""geometry_types":["Polygon"]"#,
                r#""geometry_types":["Point"]"#,
            ),
        ),
        (GeoFact::Crs, swap(&a, &lv(), &compact(M3857))),
        (
            GeoFact::Covering,
            swap(&a, &covbb("bbox"), &covbb("bbox_far")),
        ),
        (
            GeoFact::Bbox,
            swap(
                &a,
                "[2600000,1200000,2600010,1200010]",
                "[2600000,1200000,2600011,1200010]",
            ),
        ),
    ];
    assert_eq!(cases.len(), 7);
    for (fact, other) in &cases {
        let f = write(
            &format!("e2-{}", fact.as_str()),
            &[Some(&a), Some(other)],
            0,
        );
        let ds = Dataset::open(&f).unwrap_or_else(|e| panic!("{}: {e}", fact.as_str()));
        assert_eq!(ds.geometry_column(), "geometry", "{}", fact.as_str());
        assert_eq!(record(&ds), told(2, &[*fact], false), "{}", fact.as_str());
    }
}

/// **E3.** Keys that say the same give no record: the same bytes, the same facts in other text, and
/// every difference in what the engine does not read.
#[test]
fn keys_that_say_the_same_give_no_record() {
    let a = key_a();
    let pretty =
        serde_json::to_string_pretty(&serde_json::from_str::<serde_json::Value>(&a).unwrap())
            .unwrap();
    let reordered = format!(
        r#"{{"primary_column":"geometry","columns":{},"version":"1.1.0"}}"#,
        serde_json::from_str::<serde_json::Value>(&a).unwrap()["columns"]
    );
    let col = |extra: &str| {
        swap(
            &a,
            r#""encoding":"WKB""#,
            &format!(r#""encoding":"WKB",{extra}"#),
        )
    };
    let others = vec![
        ("same", a.clone()),
        ("pretty", pretty),
        ("reordered", reordered),
        ("edges", col(r#""edges":"spherical""#)),
        ("epoch", col(r#""epoch":2017.5"#)),
        ("orientation", col(r#""orientation":"counterclockwise""#)),
        (
            "z",
            swap(
                &a,
                "[2600000,1200000,2600010,1200010]",
                "[2600000,1200000,0,2600010,1200010,9]",
            ),
        ),
        (
            "other column",
            swap(
                &a,
                r#""columns":{"geometry":"#,
                r#""columns":{"geom_far":{"encoding":"wkb"},"geometry":"#,
            ),
        ),
        (
            "covering kind",
            swap(
                &a,
                r#""covering":{"bbox":"#,
                r#""covering":{"other":{"a":["b"]},"bbox":"#,
            ),
        ),
        (
            "bbox unreadable against bbox",
            swap(&a, "[2600000,1200000,2600010,1200010]", r#""x""#),
        ),
    ];
    for (name, other) in &others {
        let f = write(
            &format!("e3-{}", name.replace(' ', "-")),
            &[Some(&a), Some(other)],
            0,
        );
        let ds = Dataset::open(&f).unwrap_or_else(|e| panic!("{name}: {e}"));
        let rec = record(&ds);
        // "other column" adds an entry of another column: not a difference the engine reads.
        // "bbox unreadable" is a bbox it cannot read against one it can: that differs.
        if *name == "bbox unreadable against bbox" {
            assert_eq!(rec, told(2, &[GeoFact::Bbox], false), "{name}");
        } else {
            assert_eq!(rec, None, "{name}");
        }
    }
    // A bbox it cannot read against none, and two crs that are neither an object nor absent.
    let no_bbox = swap(&a, r#","bbox":[2600000,1200000,2600010,1200010]"#, "");
    let unreadable = swap(&a, "[2600000,1200000,2600010,1200010]", r#""x""#);
    let f = write("e3-bbox-none", &[Some(&no_bbox), Some(&unreadable)], 0);
    assert_eq!(record(&Dataset::open(&f).expect("opens")), None);
    let (five, text) = (swap(&a, &lv(), "5"), swap(&a, &lv(), r#""x""#));
    let f = write("e3-crs-neither", &[Some(&five), Some(&text)], 0);
    let ds = Dataset::open_with_asserted_crs(&f, assertion()).expect("opens on an assertion");
    assert_eq!(record(&ds), None);
}

/// **E4.** `crs: null` against no `crs` differ; so do the order and the case of the geometry types
/// and an empty list against none; and a CRS in the other key, where the user gave one, is named.
#[test]
fn an_absent_crs_and_a_null_crs_differ_and_so_do_order_and_case_of_types() {
    let (a, none) = (key_a(), key_no_crs());
    let null = swap(&a, &lv(), "null");
    let f = write("e4-null", &[Some(&none), Some(&null)], 0);
    let ds = Dataset::open_with_asserted_crs(&f, assertion()).expect("row 8 opens on an assertion");
    assert_eq!(record(&ds), told(2, &[GeoFact::Crs], false));

    let declared = a.clone();
    let f = write("e4-declared", &[Some(&none), Some(&declared)], 0);
    let ds =
        Dataset::open_with_asserted_crs(&f, assertion()).expect("row 20 opens on the user's CRS");
    assert_eq!(ds.crs().source(), CrsSource::CallerAsserted);
    assert_eq!(record(&ds), told(2, &[GeoFact::Crs], false));

    let types = |t: &str| {
        swap(
            &a,
            r#""geometry_types":["Polygon"]"#,
            &format!(r#""geometry_types":{t}"#),
        )
    };
    let first = types(r#"["Polygon","MultiPolygon"]"#);
    for (name, other) in [
        ("order", types(r#"["MultiPolygon","Polygon"]"#)),
        ("case", types(r#"["Polygon","multipolygon"]"#)),
        (
            "empty against none",
            swap(
                &first,
                r#","geometry_types":["Polygon","MultiPolygon"]"#,
                "",
            ),
        ),
    ] {
        let f = write(
            &format!("e4-{}", name.replace(' ', "-")),
            &[Some(&first), Some(&other)],
            0,
        );
        let ds = Dataset::open(&f).unwrap_or_else(|e| panic!("{name}: {e}"));
        assert_eq!(
            record(&ds),
            told(2, &[GeoFact::GeometryTypes], false),
            "{name}"
        );
    }
    let (empty, absent) = (
        types("[]"),
        swap(&a, r#","geometry_types":["Polygon"]"#, ""),
    );
    let f = write("e4-empty-none", &[Some(&empty), Some(&absent)], 0);
    let ds = Dataset::open(&f).expect("opens");
    assert_eq!(record(&ds), told(2, &[GeoFact::GeometryTypes], false));
}

/// **E5.** Another key that cannot be used is told, the file opens, and no text of it is carried.
#[test]
fn another_key_that_cannot_be_used_is_told_and_the_file_opens() {
    let a = key_a();
    let no_axis = swap(&a, &lv(), r#"{"type":"ProjectedCRS"}"#);
    let twice = swap(
        &a,
        r#""version":"1.1.0""#,
        r#""version":"1.1.0","version":"1.0.0""#,
    );
    let others: Vec<(&str, Option<String>)> = vec![
        ("no json", Some("this is no json".to_string())),
        ("empty", Some(String::new())),
        ("no value", None),
        ("no member", Some("{}".to_string())),
        (
            "empty columns",
            Some(r#"{"version":"1.1.0","primary_column":"geometry","columns":{}}"#.to_string()),
        ),
        ("axis order", Some(no_axis)),
        ("repeated member", Some(twice)),
    ];
    for (name, other) in &others {
        let f = write(
            &format!("e5-{}", name.replace(' ', "-")),
            &[Some(&a), other.as_deref()],
            0,
        );
        let ds = Dataset::open(&f).unwrap_or_else(|e| panic!("{name}: {e}"));
        assert_eq!(ds.geometry_column(), "geometry", "{name}");
        assert_eq!(record(&ds), told(2, &[], true), "{name}");
    }
}

/// **E7.** Three keys give one list, in the fixed order, over all the other keys, and `keys` is the
/// number of all of them.
#[test]
fn three_keys_give_one_list_in_the_fixed_order() {
    let a = key_a();
    let crs = swap(&a, &lv(), &compact(M3857));
    let version = swap(&a, r#""version":"1.1.0""#, r#""version":"1.0.0""#);
    let f = write("e7", &[Some(&a), Some(&crs), Some(&version)], 2);
    let ds = Dataset::open(&f).expect("opens");
    assert_eq!(
        record(&ds),
        told(3, &[GeoFact::Version, GeoFact::Crs], false)
    );
    let f = write("e7-unusable", &[Some(&a), Some("{"), Some(&crs)], 0);
    let ds = Dataset::open(&f).expect("opens");
    assert_eq!(record(&ds), told(3, &[GeoFact::Crs], true));
}

/// **E8.** Where the keys name other geometry columns, each key's own column is compared: the
/// record names `primary_column`, and the facts in which the two columns differ.
#[test]
fn with_different_primary_columns_each_keys_own_column_is_compared() {
    let a = key_a();
    let far = swap(
        &key("1.1.0", "geom_far", &lv(), "bbox_far"),
        "[2600000,1200000,2600010,1200010]",
        "[1,2,3,4]",
    );
    let f = write("e8", &[Some(&a), Some(&far)], 0);
    let ds = Dataset::open(&f).expect("opens");
    assert_eq!(
        record(&ds),
        told(
            2,
            &[GeoFact::PrimaryColumn, GeoFact::Covering, GeoFact::Bbox],
            false
        )
    );
    assert_eq!(ds.geometry_column(), "geometry");
}

// Mutations observed by applying each edit alone, running the tests, recording the failures by name and
// reverting (head d026bdbe9; the diffs are in the worker's report). Failing tests named, M1 to M11 in this file:
// M1 geo_from_kv returns the last key: all nine. M2 ORDER BY value in read_kv_metadata: six, among them
// each_fact_that_differs_is_named_alone and the_first_geo_key_in_the_file_is_taken_across_more_than_one_chunk.
// M3 bbox left out of the compare: each_fact_that_differs_is_named_alone, keys_that_say_the_same_give_no_record,
// with_different_primary_columns_each_keys_own_column_is_compared. M4 texts compared in place of facts: five, among
// them keys_that_say_the_same_give_no_record. M5 crs_key left out: an_absent_crs_and_a_null_crs_differ_and_so_do_order_and_case_of_types.
// M6 a parse fault of another key not held back: another_key_that_cannot_be_used_is_told_and_the_file_opens and
// three_keys_give_one_list_in_the_fixed_order. M7 an unusable key not counted: those two and dataset::tests::a_geo_value_that_is_not_utf8_beside_a_sound_first_is_unusable.
// M8 stop after the second key: three_keys_give_one_list_in_the_fixed_order. M9 return at once when primary_column differs:
// with_different_primary_columns_each_keys_own_column_is_compared. M10 covering taken from the last key: the_other_key_changes_nothing_else_of_the_open.
// M11 a value that is not UTF-8 skipped: dataset::tests::a_geo_value_that_is_not_utf8_beside_a_sound_first_is_unusable alone.
// M12 to M14, M17 and M24 are on the wire and the row: kernel/tests/two_geo_keys_skp.rs, protocol/skp/tests/fixtures.rs
// and frontends/shell/src/admission/DescribeSummary.test.tsx, observed in the same way.
