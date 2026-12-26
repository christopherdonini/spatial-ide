// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! K1 to K5 of `NAN-IN-A-STORED-BOX-LEFT-OUT-OF-AN-AREA-FULL-PREREGISTRATION.md` (section 4): the rows
//! an area delivers through `SkpHost::viewport_query` and the data plane's source, and the rows an
//! export carries through `publish_unguarded`, over a file whose stored boxes hold NaN. K1 to K3 use
//! an area beside both NaN rows (K3 the whole dataset, with no area); K4 and K5 repeat K1 and K2
//! with an area that every stored value that is a number meets its side of.
//!
//! The file is the fixture writer's own `GeometryMode::RowsWithBounds`, sixteen one-metre Polygon rows
//! (ids 0 to 15) in four row groups of four, each with the covering bounds given row by row:
//!
//! - ids 0 to 2, 4 to 7, 8 to 11 and 12 to 14 sit at x offsets 10 to 30, 110 to 140, 210 to 240 and
//!   310 to 330, every one at y offset 10, with their own bounds;
//! - id 3 (in the first group) sits at x offset 500 and id 15 (in the last) at x offset 600, each with
//!   NaN as its stored smallest x.
//!
//! The largest stored smallest x that is a number is 330, so an area whose right edge lies at 400
//! lies past every stored smallest x in the file, and neither id 3 nor id 15 meets it.

mod watch_support;

use std::io::Cursor;
use std::path::{Path, PathBuf};
use std::sync::Arc;

use arrow::array::UInt64Array;
use spatial_data_plane::transport::{OpenRequest, SourceFactory};
use spatial_engine::fixture::{
    write_geoparquet, AttributeMode, FixtureSpec, GeometryMode, E_LO, N_LO,
};
use spatial_engine::wkb::encode_polygon;
use spatial_engine::{Bbox as EngineBbox, CancelToken, Dataset, ViewportQuery};
use spatial_kernel::bundle;
use spatial_kernel::publish::{
    publish_unguarded, CorrespondingSource, CorrespondingSourceKind, PublishRequest, ViewerAsset,
    ViewerAssets, ViewerLicenseInput,
};
use spatial_kernel::skp::{session_end_channel, SkpHost, StreamRegistry};
use spatial_kernel::{Catalog, EngineSourceFactory, OPERATION};
use spatial_skp::v0::{Bbox, DatasetHandle, HexF64, ViewportQueryRequest, SKP_VERSION};

const NAN: f64 = f64::NAN;

/// The ids of the two rows whose stored smallest x is NaN, and the ids the area of K1 to K3 meets.
const NAN_IDS: [u64; 2] = [3, 15];
const MET_BY_THE_AREA: [u64; 3] = [12, 13, 14];

/// The area beside both NaN rows: x offsets 300 to 400, y offsets 0 to 20, from the fixture's origin.
fn area() -> [f64; 4] {
    [E_LO + 300.0, N_LO, E_LO + 400.0, N_LO + 20.0]
}

fn workspace(name: &str) -> PathBuf {
    let d = std::env::temp_dir()
        .join("spatial-kernel-nan-box-area-rows")
        .join(name);
    let _ = std::fs::remove_dir_all(&d);
    std::fs::create_dir_all(&d).unwrap();
    d
}

/// Writes the file described above to `dir/boxes.parquet`.
fn write_fixture(dir: &Path) -> PathBuf {
    let square = |x_offset: f64| {
        let (x, y) = (E_LO + x_offset, N_LO + 10.0);
        let ring = vec![
            [x, y],
            [x + 1.0, y],
            [x + 1.0, y + 1.0],
            [x, y + 1.0],
            [x, y],
        ];
        (encode_polygon(&[ring]), [x, y, x + 1.0, y + 1.0])
    };
    let offsets = [
        10.0, 20.0, 30.0, 500.0, 110.0, 120.0, 130.0, 140.0, 210.0, 220.0, 230.0, 240.0, 310.0,
        320.0, 330.0, 600.0,
    ];
    let rows: Vec<(Vec<u8>, [f64; 4])> = offsets
        .iter()
        .enumerate()
        .map(|(i, off)| {
            let (wkb, mut bounds) = square(*off);
            if NAN_IDS.contains(&(i as u64)) {
                bounds[0] = NAN;
            }
            (wkb, bounds)
        })
        .collect();
    let path = dir.join("boxes.parquet");
    write_geoparquet(
        &path,
        &FixtureSpec {
            geometry: GeometryMode::RowsWithBounds(rows),
            with_covering_bbox: true,
            attributes: AttributeMode::CategoricalZone,
            row_group_rows: 4,
            ..Default::default()
        },
    )
    .expect("write the fixture");
    path
}

// ---------------------------------------------------------------------------------------------
// K1: the map's tile, through `SkpHost::viewport_query`.
// ---------------------------------------------------------------------------------------------

/// Opens `path` in a catalog, mints a ticket for `viewport_query` with `area` in the dataset's CRS
/// and no filter, redeems it into the data plane's source, drains it and returns every id delivered,
/// sorted.
fn delivered_ids(path: &Path, area: [f64; 4]) -> Vec<u64> {
    let handle = DatasetHandle::mint();
    let catalog = Arc::new(Catalog::new());
    catalog
        .open(handle.as_str(), path, None)
        .expect("open dataset");
    let tickets = StreamRegistry::new();
    let host = SkpHost::new(
        catalog.clone(),
        tickets.clone(),
        watch_support::no_watch_arm(),
        session_end_channel().0,
    );
    host.generations()
        .mint_for_open(handle.as_str(), spatial_skp::v0::SessionRef::mint());
    let ticket = host
        .viewport_query(ViewportQueryRequest {
            skp: SKP_VERSION.to_string(),
            dataset: handle,
            bbox: Some(Bbox {
                xmin: HexF64(area[0]),
                ymin: HexF64(area[1]),
                xmax: HexF64(area[2]),
                ymax: HexF64(area[3]),
            }),
            bbox_crs: Some("EPSG:2056".to_string()),
            limit: None,
            filter: None,
            columns: None,
            unplaced_rows: false,
        })
        .expect("viewport_query mints a ticket for an area");

    let factory = EngineSourceFactory::ticket_only(catalog, tickets, host.generations());
    let (mut source, _cancel) = factory
        .create(&OpenRequest {
            operation: OPERATION.to_string(),
            params: ticket.stream.as_str().as_bytes().to_vec(),
        })
        .expect("the ticket redeems into a source");

    let mut ids: Vec<u64> = Vec::new();
    let mut buf = Vec::new();
    while let Some(item) = source.next_into(&mut buf) {
        if let Err(detail) = item {
            panic!("the data plane received a terminal error: {detail}");
        }
        let reader = arrow::ipc::reader::StreamReader::try_new(Cursor::new(&buf), None)
            .expect("each buffer is an Arrow IPC stream");
        for batch in reader {
            let batch = batch.expect("decode batch");
            let col = batch
                .column_by_name("id")
                .expect("batch has id")
                .as_any()
                .downcast_ref::<UInt64Array>()
                .expect("id arrives as UInt64");
            ids.extend(col.values().iter().copied());
        }
        buf.clear();
    }
    ids.sort();
    ids
}

/// K1: an area beside both NaN rows, whose right edge lies past every stored smallest x that is a
/// number, delivers the sound rows that meet it (ids 12 to 14) and neither id 3 nor id 15.
#[test]
fn a_row_whose_stored_smallest_x_is_nan_is_left_out_through_viewport_query() {
    let d = workspace("k1");
    let path = write_fixture(&d);
    let ids = delivered_ids(&path, area());
    assert_eq!(
        ids,
        MET_BY_THE_AREA.to_vec(),
        "an area beside the rows with a NaN stored smallest x must deliver the rows that meet it \
         and neither of ids {NAN_IDS:?}; delivered {ids:?}"
    );
}

// ---------------------------------------------------------------------------------------------
// K2, K3: an export, through `publish_unguarded`.
// ---------------------------------------------------------------------------------------------

const STYLE: &str = r##"{
  "style_version": 1,
  "layer": {
    "geometry": "polygon",
    "fill_color": {"match": {
      "column": "zone",
      "cases": [{"when": "residential", "then": "#aa3333"},
                {"when": "industrial",  "then": "#333388"}],
      "on_null": "#888888",
      "on_unmatched": "#cccccc"}},
    "fill_opacity": {"literal": 0.8},
    "outline_color": {"literal": "#202020"},
    "outline_width": {"literal": 1.0}
  }
}"##;

fn viewer() -> ViewerAssets {
    ViewerAssets::new(vec![
        ViewerAsset {
            path: "index.html".into(),
            bytes: b"<!doctype html><title>t</title>".to_vec(),
        },
        ViewerAsset {
            path: "app.js".into(),
            bytes: b"export const ok = 1;\n".to_vec(),
        },
        ViewerAsset {
            path: "NOTICE.txt".into(),
            bytes: b"stub notice\n".to_vec(),
        },
    ])
    .unwrap()
}

fn fixed_finish() -> String {
    "2026-08-06T09:00:01Z".to_string()
}
static FIXED_FINISH: fn() -> String = fixed_finish;

/// Publishes `query` over `path` into `dir/bundle` and returns the rows written, the bundle's
/// manifest and the ids its partitions carry, sorted.
fn export(path: &Path, dir: &Path, query: ViewportQuery) -> (usize, serde_json::Value, Vec<u64>) {
    let ds = Dataset::open(path).expect("the fixture opens");
    ds.pin_content(&CancelToken::new()).expect("pin");
    let v = viewer();
    let dest = dir.join("bundle");
    let out = publish_unguarded(
        &PublishRequest {
            dataset: &ds,
            dataset_name: "boxes",
            query,
            attributes: vec!["zone".into()],
            style_source: STYLE,
            viewer: &v,
            viewer_license: ViewerLicenseInput {
                program: "Spatial IDE bundle viewer".into(),
                copyright: "Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors"
                    .into(),
                license: "AGPL-3.0-or-later".into(),
                notice_path: "NOTICE.txt".into(),
                corresponding_source: CorrespondingSource {
                    kind: CorrespondingSourceKind::Url,
                    at: "https://example.invalid/spatial-ide".into(),
                },
            },
            license: None,
            destination: dest.clone(),
            started_at: "2026-08-06T09:00:00Z".into(),
            finished_at: &FIXED_FINISH,
        },
        &CancelToken::new(),
        None,
    )
    .expect("the export publishes");
    let manifest: serde_json::Value = serde_json::from_slice(
        &std::fs::read(dest.join(bundle::MANIFEST_PATH)).expect("read the manifest"),
    )
    .expect("the manifest is JSON");
    let mut ids = Vec::new();
    for i in 0..out.partitions {
        let bytes = std::fs::read(dest.join(bundle::partition_path(i))).expect("read a partition");
        for batch in arrow::ipc::reader::StreamReader::try_new(Cursor::new(&bytes), None)
            .expect("a partition is an Arrow IPC stream")
        {
            let batch = batch.expect("decode partition batch");
            let col = batch
                .column(0)
                .as_any()
                .downcast_ref::<UInt64Array>()
                .expect("id is UInt64");
            ids.extend(col.values().iter().copied());
        }
    }
    ids.sort();
    (out.rows as usize, manifest, ids)
}

/// K2: the query `PublishScope::to_query` gives a Current view (an extent, no bbox CRS, no limit, no
/// filter) over the same file and the same area as K1. The bundle carries ids 12 to 14 and neither
/// NaN row, and its manifest names the operation `covering-bbox-intersects` with that extent.
#[test]
fn a_current_view_export_does_not_carry_a_row_whose_stored_smallest_x_is_nan() {
    let d = workspace("k2");
    let path = write_fixture(&d);
    let a = area();
    let query = ViewportQuery {
        bbox: Some(EngineBbox {
            xmin: a[0],
            ymin: a[1],
            xmax: a[2],
            ymax: a[3],
        }),
        bbox_crs: None,
        limit: None,
        filter: None,
    };
    let (rows, manifest, ids) = export(&path, &d, query);
    let filter = &manifest["operation"]["filter"];
    assert_eq!(
        filter["kind"].as_str(),
        Some("covering-bbox-intersects"),
        "the manifest's operation must be the same one"
    );
    for (key, want) in ["xmin", "ymin", "xmax", "ymax"].iter().zip(a) {
        assert_eq!(
            filter[*key].as_f64(),
            Some(want),
            "the manifest must record the extent: {key}"
        );
    }
    assert_eq!(
        ids,
        MET_BY_THE_AREA.to_vec(),
        "a Current view must carry the rows that meet the extent and neither of ids {NAN_IDS:?}; \
         carried {ids:?} ({rows} rows)"
    );
    assert_eq!(
        rows,
        MET_BY_THE_AREA.len(),
        "the Rows count is what the bundle carries"
    );
}

/// K3: the same file through `publish_unguarded` with `ViewportQuery::all()`, the Whole dataset. The
/// statement carries no area comparison, so the bundle carries every row, both NaN rows included.
#[test]
fn a_whole_dataset_export_still_carries_a_row_whose_stored_smallest_x_is_nan() {
    let d = workspace("k3");
    let path = write_fixture(&d);
    let (rows, manifest, ids) = export(&path, &d, ViewportQuery::all());
    assert_eq!(
        manifest["operation"]["filter"]["kind"].as_str(),
        Some("whole-file")
    );
    assert_eq!(
        ids,
        (0..16u64).collect::<Vec<u64>>(),
        "a Whole dataset export must carry every row, ids {NAN_IDS:?} included"
    );
    assert_eq!(rows, 16);
}

// ---------------------------------------------------------------------------------------------
// K4, K5: an area that every stored value in the file that is a number meets its side of.
// ---------------------------------------------------------------------------------------------

/// The ids the area of K4 and K5 meets: every row but the two whose stored smallest x is NaN.
const MET_BY_THE_WIDE_AREA: [u64; 14] = [0, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];

/// The area of K4 and K5: x offsets 0 to 400 and y offsets 0 to 20 from the fixture's origin. Every
/// stored smallest x that is a number is at most 330, every stored largest x is at least 11, and every
/// stored y lies at offsets 10 to 11, so every stored value that is a number meets its side of it.
fn wide_area() -> [f64; 4] {
    [E_LO, N_LO, E_LO + 400.0, N_LO + 20.0]
}

/// K4: K1 with the wide area. Expected: ids 0 to 2 and 4 to 14, and neither id 3 nor id 15.
#[test]
fn a_nan_smallest_x_row_is_left_out_through_viewport_query_of_an_area_that_every_other_stored_box_meets(
) {
    let d = workspace("k4");
    let path = write_fixture(&d);
    let ids = delivered_ids(&path, wide_area());
    assert_eq!(
        ids,
        MET_BY_THE_WIDE_AREA.to_vec(),
        "an area every other stored box meets must deliver the rows that meet it and neither of \
         ids {NAN_IDS:?}; delivered {ids:?}"
    );
}

/// K5: K2 with the wide area as its extent: the query `PublishScope::to_query` gives a Current view
/// (an extent, no bbox CRS, no limit, no filter). Expected: the bundle carries 14 features, ids 3 and
/// 15 absent, and its manifest names the operation `covering-bbox-intersects` with the extent.
#[test]
fn a_current_view_export_of_an_extent_that_every_other_stored_box_meets_does_not_carry_a_nan_smallest_x_row(
) {
    let d = workspace("k5");
    let path = write_fixture(&d);
    let a = wide_area();
    let query = ViewportQuery {
        bbox: Some(EngineBbox {
            xmin: a[0],
            ymin: a[1],
            xmax: a[2],
            ymax: a[3],
        }),
        bbox_crs: None,
        limit: None,
        filter: None,
    };
    let (rows, manifest, ids) = export(&path, &d, query);
    let filter = &manifest["operation"]["filter"];
    assert_eq!(
        filter["kind"].as_str(),
        Some("covering-bbox-intersects"),
        "the manifest's operation must be the same one"
    );
    for (key, want) in ["xmin", "ymin", "xmax", "ymax"].iter().zip(a) {
        assert_eq!(
            filter[*key].as_f64(),
            Some(want),
            "the manifest must record the extent: {key}"
        );
    }
    assert_eq!(
        ids,
        MET_BY_THE_WIDE_AREA.to_vec(),
        "a Current view must carry the rows that meet the extent and neither of ids {NAN_IDS:?}; \
         carried {ids:?} ({rows} rows)"
    );
    assert_eq!(
        rows, 14,
        "the Rows count is what the bundle carries: 14 features"
    );
}
