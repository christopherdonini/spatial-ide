// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! `governance/forms/engine/TWO-GEO-KEYS-THAT-DIFFER-THE-APP-SAYS-SO-FULL-PREREGISTRATION.md` §4, K1
//! and K2: `describe` carries `source.other_geo_keys` through `SkpHost::open_dataset` and
//! `SkpHost::describe`. The shared fixture is read from `protocol/skp/tests/data/`, so the shell's
//! tests of the same fixture run on what this host really answers. The files are written by
//! `spatial_engine::fixture::write_with_geo_keys`.

use std::path::PathBuf;
use std::sync::Arc;

mod watch_support;

use spatial_engine::fixture::{write_geoparquet, write_with_geo_keys, FixtureSpec, LV95_PROJJSON};
use spatial_kernel::skp::{session_end_channel, SkpHost, StreamRegistry};
use spatial_kernel::Catalog;
use spatial_skp::v0::{DescribeRequest, DescribeResponse, OpenDatasetRequest, SKP_VERSION};

const M3857: &str = include_str!("../../engine/tests/data/epsg3857.projjson");

fn dir() -> PathBuf {
    let d = PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("../target/fixtures/two-geo-keys");
    std::fs::create_dir_all(&d).expect("fixture dir");
    d
}

fn compact(raw: &str) -> String {
    serde_json::from_str::<serde_json::Value>(raw)
        .unwrap()
        .to_string()
}

fn key(
    version: &str,
    column: &str,
    encoding: &str,
    types: &str,
    crs: &str,
    cov: &str,
    bbox: &str,
) -> String {
    let b = |n: &str| format!(r#"["{cov}","{n}"]"#);
    format!(
        r#"{{"version":"{version}","primary_column":"{column}","columns":{{"{column}":{{"encoding":"{encoding}","geometry_types":{types},"crs":{},"covering":{{"bbox":{{"xmin":{},"ymin":{},"xmax":{},"ymax":{}}}}},"bbox":{bbox}}}}}}}"#,
        compact(crs),
        b("xmin"),
        b("ymin"),
        b("xmax"),
        b("ymax")
    )
}

fn open_and_describe(path: &std::path::Path, cancel_key: &str) -> DescribeResponse {
    let host = SkpHost::new(
        Arc::new(Catalog::new()),
        StreamRegistry::new(),
        watch_support::no_watch_arm(),
        session_end_channel().0,
    );
    let opened = host
        .open_dataset(OpenDatasetRequest {
            skp: SKP_VERSION.to_string(),
            path: path.display().to_string(),
            cancel_key: cancel_key.to_string(),
            crs_assertion: None,
            identity: None,
            set_aside_file_id: false,
        })
        .unwrap_or_else(|e| panic!("{cancel_key}: the open succeeds: {e:?}"));
    host.describe(DescribeRequest {
        skp: SKP_VERSION.to_string(),
        dataset: opened.dataset,
    })
    .expect("describe")
}

/// **K1.** A file whose second key differs from the first in all seven facts, opened and described
/// through the host: the member `source.other_geo_keys` serialized equals the member of
/// `v0-describe-response-geo-keys-differ.json`, and neither the second key's CRS code nor its version
/// is in the reply. Its column `geom_far` is, in the schema, as a column of the file.
///
/// Mutation M12: `describe_dataset` always gives `None`. Expected failure: this test fails at the
/// equality with the fixture's member.
#[test]
fn describe_of_two_keys_carries_the_fixtures_member_and_no_text_of_the_second() {
    let first = key(
        "1.1.0",
        "geometry",
        "WKB",
        r#"["Polygon"]"#,
        LV95_PROJJSON,
        "bbox",
        "[2600000,1200000,2600010,1200010]",
    );
    let second = key(
        "1.0.0",
        "geom_far",
        "wkb",
        r#"["Point"]"#,
        M3857,
        "bbox_far",
        "[1,2,3,4]",
    );
    let path = dir().join("k1-differ.parquet");
    write_with_geo_keys(&path, &[Some(&first), Some(&second)], 2);
    let described = open_and_describe(&path, "k1-differ");
    let json = serde_json::to_value(&described).expect("the reply serializes");
    let fixture_path = PathBuf::from(env!("CARGO_MANIFEST_DIR"))
        .join("../protocol/skp/tests/data/v0-describe-response-geo-keys-differ.json");
    let fixture: serde_json::Value =
        serde_json::from_str(&std::fs::read_to_string(&fixture_path).expect("read the fixture"))
            .expect("the fixture is JSON");
    assert_eq!(
        json["source"]["other_geo_keys"], fixture["source"]["other_geo_keys"],
        "the host's member is the fixture's"
    );
    let text = json.to_string();
    for second_only in ["3857", "1.0.0"] {
        assert!(!text.contains(second_only), "the reply holds {second_only}");
    }
    assert_eq!(json["geometry"]["column"], "geometry");
}

/// **K2.** An ordinary file (one `geo` key) and a file whose second key is the first's bytes: the
/// member is present in the serialized JSON and `null`.
///
/// Mutation M13: `skip_serializing_if = "Option::is_none"` on the member. Expected failure: this test
/// fails at the presence of the key.
#[test]
fn describe_of_an_ordinary_file_carries_a_present_null() {
    let ordinary = dir().join("k2-ordinary.parquet");
    write_geoparquet(
        &ordinary,
        &FixtureSpec {
            features: 20,
            avg_vertices: 6,
            hole_every: 0,
            ..Default::default()
        },
    )
    .expect("write the fixture");
    let same = key(
        "1.1.0",
        "geometry",
        "WKB",
        r#"["Polygon"]"#,
        LV95_PROJJSON,
        "bbox",
        "[2600000,1200000,2600010,1200010]",
    );
    let twice = dir().join("k2-same-twice.parquet");
    write_with_geo_keys(&twice, &[Some(&same), Some(&same)], 0);
    for (path, cancel_key) in [(&ordinary, "k2-ordinary"), (&twice, "k2-same-twice")] {
        let json = serde_json::to_value(open_and_describe(path, cancel_key))
            .expect("the reply serializes");
        let source = json["source"].as_object().expect("source is an object");
        assert!(
            source.contains_key("other_geo_keys"),
            "{cancel_key}: the key is present"
        );
        assert!(source["other_geo_keys"].is_null(), "{cancel_key}: and null");
    }
}

/// **K1 (the form of the refusal that tells of another `geo` key, §4).** Where the first key says no
/// CRS and the second gives one, E1's file (`crs: null`) and E3's file (no `crs`, a `bbox` in metres)
/// are opened through the host: the codes stay `engine.crs_undeclared` and
/// `engine.format_default_contradicted`, `fields` holds `detail` alone, the messages are the first and
/// the third whole strings of §2.5, and the second key's CRS identifier is nowhere in the error.
#[test]
fn the_refusal_that_tells_of_another_key_reaches_the_wire_with_no_new_field() {
    const FIRST: &str = "refused: the file declares no CRS and none was asserted by the caller (no `geo` metadata CRS on the primary geometry column; the file has 2 `geo` keys and only the first is used; at least one other gives a CRS, for the geometry column named in that key, which can be another column). GeoParquet's OGC:CRS84 default is applied only when the crs key is absent in a file of version 1.0.0 or 1.1.0; otherwise assert a CRS to open the file (docs/05, no silent conversion)";
    const THIRD: &str = "refused: the file declares no CRS, so GeoParquet's absent-key rule supplied OGC:CRS84 — and the file's own coordinates contradict it (at level `metadata`, read from the `geo` metadata's own `bbox` member [2600000, 1200000, 2600010, 1200010] under the format rule geoparquet:1.1.0#crs-absent-default: [2600000, 1200000, 2600010, 1200010] leaves ±180/±90; the file has 2 `geo` keys and only the first is used; at least one other gives a CRS, for the geometry column named in that key, which can be another column). A coordinate outside ±180/±90 is not longitude/latitude on WGS84. Assert the CRS this file is actually in to open it";
    let gives = key(
        "1.1.0",
        "geometry",
        "WKB",
        r#"["Polygon"]"#,
        LV95_PROJJSON,
        "bbox",
        "[2600000,1200000,2600010,1200010]",
    );
    let lv95 = compact(LV95_PROJJSON);
    let null_first = gives.replacen(&lv95, "null", 1);
    let absent_first = gives.replacen(&format!(r#","crs":{lv95}"#, lv95 = lv95), "", 1);
    assert_ne!(null_first, gives);
    assert_ne!(absent_first, gives);
    for (tag, code, first, message) in [
        ("k1-null", "engine.crs_undeclared", &null_first, FIRST),
        (
            "k1-absent",
            "engine.format_default_contradicted",
            &absent_first,
            THIRD,
        ),
    ] {
        let path = dir().join(format!("{tag}.parquet"));
        write_with_geo_keys(&path, &[Some(first), Some(&gives)], 0);
        let host = SkpHost::new(
            Arc::new(Catalog::new()),
            StreamRegistry::new(),
            watch_support::no_watch_arm(),
            session_end_channel().0,
        );
        let refused = host
            .open_dataset(OpenDatasetRequest {
                skp: SKP_VERSION.to_string(),
                path: path.display().to_string(),
                cancel_key: tag.to_string(),
                crs_assertion: None,
                identity: None,
                set_aside_file_id: false,
            })
            .err()
            .unwrap_or_else(|| panic!("{tag}: the open is refused"));
        assert_eq!(refused.code, code, "{tag}");
        assert_eq!(refused.message, message, "{tag}");
        let names: Vec<&str> = refused.fields.keys().map(String::as_str).collect();
        assert_eq!(names, ["detail"], "{tag}: no new field");
        assert!(message.contains(&refused.fields["detail"]), "{tag}");
        for (what, text) in [
            ("message", &refused.message),
            ("detail", &refused.fields["detail"]),
        ] {
            assert!(
                !text.contains("2056"),
                "{tag}: the {what} holds the second key's CRS"
            );
        }
    }
}

// Recorded mutations, observed at head d026bdbe9: mutation M12 (None in describe_dataset) fails
// describe_of_two_keys_carries_the_fixtures_member_and_no_text_of_the_second; mutation M13 (skip_serializing_if on the
// member) fails describe_of_an_ordinary_file_carries_a_present_null.
// Recorded mutations of the refusal that tells of another key (head e600b01de): M1 (no addition at the exit of `crs::admit`),
// M3 (none at the exit of `sanity_check`), M8 (an identifier put after S-2) and M11 (the first key that gives a CRS read) fail
// the_refusal_that_tells_of_another_key_reaches_the_wire_with_no_new_field.
