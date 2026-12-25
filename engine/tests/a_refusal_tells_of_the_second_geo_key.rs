// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! `governance/forms/engine/A-REFUSAL-THAT-SAYS-NO-CRS-TELLS-OF-THE-SECOND-GEO-KEY-PREREGISTRATION.md`
//! §4, E1 to E9: where an open ends in `CrsUndeclared` or `FormatDefaultContradicted` and another
//! `geo` key gives a CRS or cannot be used, the `detail` says so, in the strings S-1 to S-3 of §2.5.
//! Nothing else of any open changes.
//!
//! Every file is written in-test by `fixture::write_with_geo_keys`, through the public openers only.
//! "Today's `detail`" is the `detail` of the refusal of the same first key alone.

use std::path::PathBuf;

use spatial_engine::crs::CrsAssertion;
use spatial_engine::fixture::{write_with_geo_keys, LV95_PROJJSON};
use spatial_engine::{CrsSource, Dataset, EngineError};

/// S-2 of §2.5.
const S2: &str = "; at least one other gives a CRS, for the geometry column named in that key, which can be another column";
/// S-3 of §2.5.
const S3: &str = "; at least one other cannot be used, and it is not known whether it gives a CRS";

/// S-1 of §2.5, with the count of `geo` keys put in.
fn s1(n: u32) -> String {
    format!("; the file has {n} `geo` keys and only the first is used")
}

/// The first whole string of §2.5: R3 with K1, two keys.
const MESSAGE_R3_K1: &str = "refused: the file declares no CRS and none was asserted by the caller (no `geo` metadata CRS on the primary geometry column; the file has 2 `geo` keys and only the first is used; at least one other gives a CRS, for the geometry column named in that key, which can be another column). GeoParquet's OGC:CRS84 default is applied only when the crs key is absent in a file of version 1.0.0 or 1.1.0; otherwise assert a CRS to open the file (docs/05, no silent conversion)";

/// The second whole string of §2.5: R3 with K3 or K4, two keys.
const MESSAGE_R3_K3: &str = "refused: the file declares no CRS and none was asserted by the caller (no `geo` metadata CRS on the primary geometry column; the file has 2 `geo` keys and only the first is used; at least one other cannot be used, and it is not known whether it gives a CRS). GeoParquet's OGC:CRS84 default is applied only when the crs key is absent in a file of version 1.0.0 or 1.1.0; otherwise assert a CRS to open the file (docs/05, no silent conversion)";

fn compact(raw: &str) -> String {
    serde_json::from_str::<serde_json::Value>(raw)
        .unwrap()
        .to_string()
}

fn lv() -> String {
    compact(LV95_PROJJSON)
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

/// `text` with its one occurrence of `from` put as `to`.
fn swap(text: &str, from: &str, to: &str) -> String {
    assert_eq!(text.matches(from).count(), 1, "the anchor {from}");
    text.replacen(from, to, 1)
}

/// A key that gives EPSG:2056 as an object, for the column `geometry`, version 1.1.0.
fn gives() -> String {
    key("1.1.0", "geometry", &lv(), "bbox")
}

/// R1's first key (and the base of N1): version 1.1.0, no `crs`, its own `bbox` in metres.
fn first_r1() -> String {
    swap(&gives(), &format!(r#","crs":{}"#, lv()), "")
}

/// R2's first key: no `crs`, a version that is not pinned.
fn first_r2() -> String {
    swap(&first_r1(), r#""version":"1.1.0""#, r#""version":"2.0.0""#)
}

/// R3's first key: `crs: null`.
fn first_r3() -> String {
    swap(&gives(), &lv(), "null")
}

/// R4's first key: `crs` as the text EPSG:2056.
fn first_r4() -> String {
    swap(&gives(), &lv(), r#""EPSG:2056""#)
}

/// K2's: gives a CRS, for another geometry column.
fn gives_for_geom_far() -> String {
    key("1.1.0", "geom_far", &lv(), "bbox_far")
}

/// K3's: a `crs` object without a coordinate system, so its axis order cannot be read.
fn no_axis_order() -> String {
    swap(&gives(), &lv(), r#"{"type":"ProjectedCRS"}"#)
}

/// K4's: no JSON.
const NO_JSON: &str = "this is no json";

fn write(tag: &str, geos: &[Option<&str>]) -> PathBuf {
    let dir = std::env::temp_dir().join("spatial-engine-a-refusal-tells");
    std::fs::create_dir_all(&dir).expect("fixture dir");
    let path = dir.join(format!("{tag}.parquet"));
    write_with_geo_keys(&path, geos, 0);
    path
}

fn refusal(tag: &str, geos: &[&str]) -> EngineError {
    let some: Vec<Option<&str>> = geos.iter().map(|g| Some(*g)).collect();
    match Dataset::open(write(tag, &some)) {
        Err(e) => e,
        Ok(_) => panic!("{tag}: the file opened"),
    }
}

/// The `detail` of one of the two refusals, with which variant it is.
fn detail_of(e: &EngineError) -> (&'static str, &str) {
    match e {
        EngineError::CrsUndeclared { detail } => ("CrsUndeclared", detail),
        EngineError::FormatDefaultContradicted { detail } => ("FormatDefaultContradicted", detail),
        other => panic!("another refusal: {other}"),
    }
}

/// Today's `detail` and variant: the refusal of the first key alone.
fn today(tag: &str, first: &str) -> (&'static str, String) {
    let e = refusal(&format!("{tag}-alone"), &[first]);
    let (variant, detail) = detail_of(&e);
    (variant, detail.to_string())
}

fn assert_detail(e: &EngineError, variant: &str, detail: &str, what: &str) {
    let (v, d) = detail_of(e);
    assert_eq!(v, variant, "{what}: the variant");
    assert_eq!(d, detail, "{what}: the detail");
}

/// **E1.** R3 K1: `CrsUndeclared`; the message is the first whole string of §2.5.
#[test]
fn a_null_crs_beside_a_key_that_gives_one_says_so_in_the_refusal() {
    let e = refusal("e1", &[&first_r3(), &gives()]);
    assert!(matches!(e, EngineError::CrsUndeclared { .. }), "{e}");
    assert_eq!(e.to_string(), MESSAGE_R3_K1);
}

/// **E2.** R2 K1: today's `detail`, then S-1 and S-2.
#[test]
fn an_unpinned_version_beside_a_key_that_gives_a_crs_says_so() {
    let first = first_r2();
    let (variant, was) = today("e2", &first);
    assert_eq!(variant, "CrsUndeclared");
    assert!(
        was.contains("2.0.0"),
        "the unpinned version is named: {was}"
    );
    let e = refusal("e2", &[&first, &gives()]);
    assert_detail(&e, "CrsUndeclared", &format!("{was}{}{S2}", s1(2)), "R2 K1");
}

/// **E3.** R1 K1: `FormatDefaultContradicted`; today's `detail`, then S-1 and S-2. (H2 of §0: the
/// first key's own `bbox` in metres is judged at level `metadata`.)
#[test]
fn a_contradicted_default_beside_a_key_that_gives_a_crs_says_so() {
    let first = first_r1();
    let (variant, was) = today("e3", &first);
    assert_eq!(variant, "FormatDefaultContradicted");
    assert!(was.starts_with("at level `metadata`"), "H2: {was}");
    let e = refusal("e3", &[&first, &gives()]);
    assert_detail(
        &e,
        "FormatDefaultContradicted",
        &format!("{was}{}{S2}", s1(2)),
        "R1 K1",
    );
}

/// **E4.** R4 K1: as E1.
#[test]
fn a_crs_given_as_a_text_beside_a_key_that_gives_one_says_so() {
    let first = first_r4();
    let (variant, _) = today("e4", &first);
    assert_eq!(variant, "CrsUndeclared");
    let e = refusal("e4", &[&first, &gives()]);
    assert!(matches!(e, EngineError::CrsUndeclared { .. }), "{e}");
    assert_eq!(e.to_string(), MESSAGE_R3_K1);
}

/// **E5.** R3 beside a key that gives no CRS: today's `detail`, unchanged. An equal key, one without
/// `crs`, one that differs in `bbox` only, and one with `crs` as a text.
#[test]
fn nothing_is_added_where_no_other_key_gives_a_crs() {
    let first = first_r3();
    let (variant, was) = today("e5", &first);
    assert_eq!(variant, "CrsUndeclared");
    let others = [
        ("equal", first.clone()),
        ("no crs", first_r1()),
        (
            "bbox only",
            swap(
                &first,
                "[2600000,1200000,2600010,1200010]",
                "[2600000,1200000,2600011,1200010]",
            ),
        ),
        ("crs as a text", first_r4()),
    ];
    for (name, other) in &others {
        let e = refusal(&format!("e5-{}", name.replace(' ', "-")), &[&first, other]);
        assert_detail(&e, "CrsUndeclared", &was, name);
    }
}

/// **E6.** R3 beside a key that cannot be used (K3, K4): the second whole string of §2.5, and no S-2.
#[test]
fn another_key_that_cannot_be_used_is_told_of() {
    let first = first_r3();
    for (name, other) in [("k3", no_axis_order()), ("k4", NO_JSON.to_string())] {
        let e = refusal(&format!("e6-{name}"), &[&first, &other]);
        assert!(
            matches!(e, EngineError::CrsUndeclared { .. }),
            "{name}: {e}"
        );
        assert_eq!(e.to_string(), MESSAGE_R3_K3, "{name}");
        assert!(!e.to_string().contains(S2), "{name}: no S-2");
    }
}

/// **E7.** R3 with three keys: any other key counts, not the second. The count is 3.
#[test]
fn with_three_keys_any_other_key_counts() {
    let first = first_r3();
    let (_, was) = today("e7", &first);
    let none = first_r1();
    let (gives, unusable) = (gives(), NO_JSON.to_string());
    let cases: [(&str, [&String; 2], String); 4] = [
        ("none-gives", [&none, &gives], format!("{}{S2}", s1(3))),
        ("gives-none", [&gives, &none], format!("{}{S2}", s1(3))),
        (
            "unusable-none",
            [&unusable, &none],
            format!("{}{S3}", s1(3)),
        ),
        (
            "gives-unusable",
            [&gives, &unusable],
            format!("{}{S2}{S3}", s1(3)),
        ),
    ];
    for (name, others, added) in &cases {
        let e = refusal(&format!("e7-{name}"), &[&first, others[0], others[1]]);
        assert_detail(&e, "CrsUndeclared", &format!("{was}{added}"), name);
    }
}

/// **E8.** R3 K2, a key that gives a CRS for another geometry column: today's `detail`, then S-1 and
/// S-2; neither the column's name nor the CRS identifier is in the message.
#[test]
fn a_key_for_another_geometry_column_is_told_of_without_its_name() {
    let first = first_r3();
    let (_, was) = today("e8", &first);
    let e = refusal("e8", &[&first, &gives_for_geom_far()]);
    assert_detail(&e, "CrsUndeclared", &format!("{was}{}{S2}", s1(2)), "K2");
    let message = e.to_string();
    assert!(!message.contains("geom_far"), "{message}");
    assert!(!message.contains("EPSG:2056"), "{message}");
}

fn assertion(definition: Option<String>) -> CrsAssertion {
    CrsAssertion {
        identifier: "EPSG:2056".to_string(),
        definition_json: definition,
        by: "test".to_string(),
        at: "2026-12-25T00:00:00Z".to_string(),
        definition_provenance: "pasted".to_string(),
    }
}

/// **E9.** No file changes sides.
#[test]
fn no_file_changes_sides() {
    let (first, second) = (first_r3(), gives());

    // R3 K1 with an assertion opens as caller-asserted.
    let f = write("e9-asserted", &[Some(&first), Some(&second)]);
    let ds =
        Dataset::open_with_asserted_crs(&f, assertion(Some(lv()))).expect("opens on an assertion");
    assert_eq!(ds.crs().source(), CrsSource::CallerAsserted);

    // R3 K1 with an assertion that has no definition: the refusal the first key alone gets.
    let alone = write("e9-no-def-alone", &[Some(&first)]);
    let both = write("e9-no-def", &[Some(&first), Some(&second)]);
    let detail = |f: &PathBuf| match Dataset::open_with_asserted_crs(f, assertion(None)) {
        Err(EngineError::AxisOrderUnestablished { detail }) => detail,
        Err(other) => panic!("another refusal: {other}"),
        Ok(_) => panic!("the file opened"),
    };
    assert_eq!(detail(&both), detail(&alone));

    // N1 beside a key that gives a CRS opens as OGC:CRS84.
    let n1 = swap(
        &first_r1(),
        "[2600000,1200000,2600010,1200010]",
        "[7,46,8,47]",
    );
    let f = write("e9-n1", &[Some(&n1), Some(&second)]);
    let ds = Dataset::open(&f).expect("N1 opens");
    assert_eq!(ds.crs().identifier(), "OGC:CRS84");

    // N4: the first key's geometry column missing in `columns`: today's message.
    let n4 = r#"{"version":"1.1.0","primary_column":"geometry","columns":{}}"#;
    let message = |geos: &[&str]| refusal("e9-n4", geos).to_string();
    let alone = message(&[n4]);
    assert!(alone.starts_with("geo metadata:"), "{alone}");
    assert_eq!(message(&[n4, &second]), alone);

    // A first key with a CRS beside one without opens.
    let f = write("e9-both", &[Some(&second), Some(&first_r1())]);
    let ds = Dataset::open(&f).expect("a first key with a CRS opens");
    assert_eq!(ds.crs().identifier(), "EPSG:2056");
}

// Recorded mutations, each observed by applying the edit alone, running the tests, recording the failure
// by name and reverting (head e600b01de). One line per mutation:
// mutation M1 (no addition at the exit of `crs::admit`) fails a_null_crs_beside_a_key_that_gives_one_says_so_in_the_refusal, a_crs_given_as_a_text_beside_a_key_that_gives_one_says_so,
// another_key_that_cannot_be_used_is_told_of, with_three_keys_any_other_key_counts and a_key_for_another_geometry_column_is_told_of_without_its_name.
// mutation M2 (none at the return on `undeclared_detail`) fails an_unpinned_version_beside_a_key_that_gives_a_crs_says_so.
// mutation M3 (none at the exit of `sanity_check`) fails a_contradicted_default_beside_a_key_that_gives_a_crs_says_so.
// mutation M4 (the fact read from the last other key only) fails with_three_keys_any_other_key_counts.
// mutation M5 (the fact is "`differs_in` holds `Crs`") fails nothing_is_added_where_no_other_key_gives_a_crs and with_three_keys_any_other_key_counts.
// mutation M6 (`some_unusable` ignored) fails another_key_that_cannot_be_used_is_told_of and with_three_keys_any_other_key_counts.
// mutation M7 (S-1 whenever a record stands) fails nothing_is_added_where_no_other_key_gives_a_crs.
// mutation M8 (an identifier put after S-2) fails a_null_crs_beside_a_key_that_gives_one_says_so_in_the_refusal, an_unpinned_version_beside_a_key_that_gives_a_crs_says_so,
// a_contradicted_default_beside_a_key_that_gives_a_crs_says_so, a_crs_given_as_a_text_beside_a_key_that_gives_one_says_so,
// with_three_keys_any_other_key_counts and a_key_for_another_geometry_column_is_told_of_without_its_name.
// mutation M10 (`{n}` always 2) fails with_three_keys_any_other_key_counts.
// mutation M11 (the first key that can be used and gives a CRS is read in place of the first; the build gate's run at 72d72afc0) fails no_file_changes_sides, a_null_crs_beside_a_key_that_gives_one_says_so_in_the_refusal,
// an_unpinned_version_beside_a_key_that_gives_a_crs_says_so, a_contradicted_default_beside_a_key_that_gives_a_crs_says_so, a_crs_given_as_a_text_beside_a_key_that_gives_one_says_so,
// with_three_keys_any_other_key_counts and a_key_for_another_geometry_column_is_told_of_without_its_name, and two tests of two_geo_keys_that_differ.rs.
// mutation M12 (the addition for another error with a `detail`) fails no_file_changes_sides.
