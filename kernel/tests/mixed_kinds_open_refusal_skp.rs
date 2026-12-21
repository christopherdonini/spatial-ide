// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! **Strings group G-VI: a mixed-kind open is refused on the wire in the human's words.**
//!
//! The two files are the manual walkthrough's: `["Polygon","Point"]` with P-1's point rows (P7(b))
//! and `["Polygon","LineString"]` with L-1's line rows (T6(b)), written by
//! `spatial_engine::fixture::write_geoparquet` and opened through `SkpHost::open_dataset`, the call
//! the shell's `open_dataset` command makes. The `SkpError` the wire carries is asserted whole: its
//! code, its message (the variant's `geo metadata: ` prefix, then the human's sentences) and its
//! (empty) fields.

use std::path::PathBuf;
use std::sync::Arc;

mod watch_support;

use spatial_engine::fixture::{
    line_l1_rows, point_p1_rows, write_geoparquet, DeclaredTypes, FixtureSpec, GeometryMode, E_LO,
    N_LO,
};
use spatial_kernel::skp::{session_end_channel, SkpHost, StreamRegistry};
use spatial_kernel::Catalog;
use spatial_skp::v0::{OpenDatasetRequest, SKP_VERSION};

fn dir() -> PathBuf {
    let d =
        PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("../target/fixtures/mixed-kinds-refusal");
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

/// Write the file the walkthrough step names and open it through the host.
fn open_refused(name: &str, declared: &str, rows: Vec<Vec<u8>>) -> spatial_skp::v0::SkpError {
    let path = dir().join(format!("{name}.parquet"));
    write_geoparquet(
        &path,
        &FixtureSpec {
            geometry: GeometryMode::Rows(rows),
            with_covering_bbox: false,
            declared_types: DeclaredTypes::Json(declared.to_string()),
            ..Default::default()
        },
    )
    .expect("write the fixture");
    match host().open_dataset(OpenDatasetRequest {
        skp: SKP_VERSION.to_string(),
        path: path.display().to_string(),
        cancel_key: format!("open-{name}"),
        crs_assertion: None,
        identity: None,
        set_aside_file_id: false,
    }) {
        Err(e) => e,
        Ok(_) => panic!("expected a refusal at open, the file was admitted"),
    }
}

/// RECORDED MUTATION (observed in the first round at 3e4356bd54b4713a9acda086ab0b7babf2a8c9a5, under the form's §4.3):
/// each of M-1 (`mixed_kinds_detail` back to its Old; log w-24-m1.log) and M-2 (the kind nouns back
/// to polygonal, point and line; w-25-m2.log) failed
/// `a_mixed_kind_open_is_refused_on_the_wire_in_the_humans_words` by name, at its message assertion,
/// then was reverted.
#[test]
fn a_mixed_kind_open_is_refused_on_the_wire_in_the_humans_words() {
    const S1: &str = "This geometry column declares both Polygon and Point. This version cannot read polygons and points from the same column.";
    const S2: &str = "This geometry column declares both Polygon and LineString. This version cannot read polygons and lines from the same column.";

    let e = open_refused(
        "polygon-and-point",
        r#"["Polygon","Point"]"#,
        point_p1_rows([E_LO, N_LO], 10.0),
    );
    assert_eq!(e.code, "engine.geo_metadata");
    assert_eq!(e.message, format!("geo metadata: {S1}"));
    assert!(e.fields.is_empty(), "{:?}", e.fields);

    let e = open_refused(
        "polygon-and-linestring",
        r#"["Polygon","LineString"]"#,
        line_l1_rows([E_LO, N_LO], 10.0),
    );
    assert_eq!(e.code, "engine.geo_metadata");
    assert_eq!(e.message, format!("geo metadata: {S2}"));
    assert!(e.fields.is_empty(), "{:?}", e.fields);
}
