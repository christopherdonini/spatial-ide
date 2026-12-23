// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! `governance/forms/engine/WHAT-THE-GEO-METADATA-DECLARES-A-REPEATED-MEMBER-IS-REFUSED-FULL-PREREGISTRATION.md`
//! §4, K1: the refusal of a file whose `geo` metadata repeats a member with unequal values reaches
//! the wire as `engine.geo_metadata` with no fields, through `SkpHost::open_dataset`, the call the
//! shell's `open_dataset` command makes. The file is written by
//! `spatial_engine::fixture::write_geoparquet`, with `geometry_types` given twice. The string
//! asserted here is the advisor's S-3 of ADV-2026-12-23-04, written into `s3` below by a script.

use std::path::PathBuf;
use std::sync::Arc;

mod watch_support;

use spatial_engine::fixture::{write_geoparquet, DeclaredTypes, FixtureSpec};
use spatial_kernel::skp::{session_end_channel, SkpHost, StreamRegistry};
use spatial_kernel::Catalog;
use spatial_skp::v0::{OpenDatasetRequest, SKP_VERSION};

/// S-3 of ADV-2026-12-23-04, `path` being the member's path from the root of the `geo` value.
fn s3(path: &str) -> String {
    format!("the file's `geo` metadata, which describes its geometry, gives `{path}` more than once, with values that differ. The engine does not choose between them, and it cannot tell which one is right. To end the refusal for this entry, write the file again with it given once. The file can still be refused for another entry")
}

fn dir() -> PathBuf {
    let d = PathBuf::from(env!("CARGO_MANIFEST_DIR"))
        .join("../target/fixtures/geo-metadata-declared-twice");
    std::fs::create_dir_all(&d).expect("fixture dir");
    d
}

fn host() -> SkpHost {
    SkpHost::new(
        Arc::new(Catalog::new()),
        StreamRegistry::new(),
        watch_support::no_watch_arm(),
        session_end_channel().0,
    )
}

/// **K1.** A file whose `geometry_types` is given twice, `["Polygon"]` and `["Point"]`, through
/// `SkpHost::open_dataset`: the `SkpError` has the code `engine.geo_metadata`, the whole message
/// (`geo metadata: ` and S-3 for `columns.geometry.geometry_types`) and no fields.
///
/// Mutation M8: the scanner's call in `GeoMeta::parse` deleted. Expected failure: the open
/// succeeds and this test fails at its first expectation. Mutation M20: in `error_of`, the arm for
/// `GeoMetadata` given another code. Expected failure: this test fails at the code.
/// Recorded at 7e042390b: M8 and M20 each applied, this test failed.
#[test]
fn a_repeated_geo_member_is_refused_on_the_wire_as_geo_metadata() {
    let path = dir().join("k1.parquet");
    write_geoparquet(
        &path,
        &FixtureSpec {
            features: 64,
            avg_vertices: 8,
            hole_every: 0,
            declared_types: DeclaredTypes::Json(
                r#"["Polygon"],"geometry_types":["Point"]"#.to_string(),
            ),
            ..Default::default()
        },
    )
    .expect("write the fixture");
    let err = match host().open_dataset(OpenDatasetRequest {
        skp: SKP_VERSION.to_string(),
        path: path.display().to_string(),
        cancel_key: "geo-metadata-declared-twice-k1".to_string(),
        crs_assertion: None,
        identity: None,
        set_aside_file_id: false,
    }) {
        Err(e) => e,
        Ok(_) => panic!("expected a refusal at open, the file was admitted"),
    };
    assert_eq!(err.code, "engine.geo_metadata");
    assert_eq!(
        err.message,
        format!("geo metadata: {}", s3("columns.geometry.geometry_types"))
    );
    assert!(err.fields.is_empty(), "{:?}", err.fields);
}
