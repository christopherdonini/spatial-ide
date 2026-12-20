// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! Item 90's R6: what the area's setting costs, timed on the reference file S, release build.
//!
//! `#[ignore]`d: it needs S (`target/slice-evidence/first-batch/parcels-145mb.parquet`, the path
//! `FileId::S` names in `first_batch_factorial.rs`) and a quiet machine. It uses only items main
//! already has, so the same file compiles at the build branch's merge base (before) and at its
//! head (after). It claims nothing: it prints each trial's timings and the series' figures.
//!
//! One process is one series: an untimed open and pin, one warm-up of each measure, then 31
//! trials. Per trial: (i) the engine's own stream with the area and no filter, the time to the
//! first batch with rows and to the end of the drain; then (ii) `publish_unguarded` with the query
//! `PublishScope::to_query` gives for the area (the extent, no bbox CRS, no limit, no filter), its
//! whole time and the outcome's `build_millis`. Each export writes under the temp folder and the
//! harness removes the bundle it made, and nothing else.
//!
//! Run: `cargo test --release -p spatial-kernel --test nan_box_area_cost -- --ignored --exact
//! cost_series --nocapture --test-threads=1`.

use std::path::{Path, PathBuf};
use std::time::Instant;

use spatial_engine::{Bbox, CancelToken, Dataset, ViewportQuery};
use spatial_kernel::publish::{
    publish_unguarded, CorrespondingSource, CorrespondingSourceKind, PublishRequest, ViewerAsset,
    ViewerAssets, ViewerLicenseInput,
};

const TRIALS: usize = 31;
// The grid of `first_batch_factorial.rs`: FEATURES, CELL_M, E_LO, N_LO, restated (private there).
const FEATURES: usize = 100_000;
const CELL_M: f64 = 40.0;
const E_LO: f64 = 2_600_000.0;
const N_LO: f64 = 1_200_000.0;
const S_BYTES: u64 = 151_629_665;
const S_SHA256: &str = "fe61e704fcc01d40b0e453d81a4987fc23862dcc38d62bd1f9635d124433ac7a";

const STYLE: &str = r##"{
  "style_version": 1,
  "layer": {
    "geometry": "polygon",
    "fill_color": {"literal": "#aa3333"},
    "fill_opacity": {"literal": 0.8},
    "outline_color": {"literal": "#202020"},
    "outline_width": {"literal": 1.0}
  }
}"##;

fn s_path() -> PathBuf {
    PathBuf::from(env!("CARGO_MANIFEST_DIR"))
        .parent()
        .unwrap()
        .join("target/slice-evidence/first-batch/parcels-145mb.parquet")
}

/// `ViewId::FarQuarter.bbox(cols)` and `edge(cols, 2)` of `first_batch_factorial.rs`, restated.
fn far_quarter() -> Bbox {
    let cols = (FEATURES as f64).sqrt().ceil();
    let edge = ((cols as usize / 2) as f64) * CELL_M + CELL_M / 2.0;
    let top = N_LO + (cols - 1.0) * CELL_M + CELL_M / 2.0;
    Bbox {
        xmin: E_LO,
        ymin: top - edge,
        xmax: E_LO + edge,
        ymax: top,
    }
}

/// `PublishScope::to_query`'s shape for a viewport (D-7): the extent, no CRS, no limit, no filter.
fn export_query(b: &Bbox) -> ViewportQuery {
    ViewportQuery {
        bbox: Some(Bbox {
            xmin: b.xmin,
            ymin: b.ymin,
            xmax: b.xmax,
            ymax: b.ymax,
        }),
        bbox_crs: None,
        limit: None,
        filter: None,
    }
}

fn viewer() -> ViewerAssets {
    let a = |p: &str, b: &[u8]| ViewerAsset {
        path: p.into(),
        bytes: b.to_vec(),
    };
    ViewerAssets::new(vec![
        a("index.html", b"<!doctype html><title>t</title>"),
        a("app.js", b"export const ok = 1;\n"),
        a("NOTICE.txt", b"stub notice\n"),
    ])
    .unwrap()
}

fn viewer_license() -> ViewerLicenseInput {
    ViewerLicenseInput {
        program: "Spatial IDE bundle viewer".into(),
        copyright: "Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors".into(),
        license: "AGPL-3.0-or-later".into(),
        notice_path: "NOTICE.txt".into(),
        corresponding_source: CorrespondingSource {
            kind: CorrespondingSourceKind::Url,
            at: "https://example.invalid/spatial-ide".into(),
        },
    }
}

fn finish() -> String {
    "2026-12-20T09:00:01Z".to_string()
}
static FINISH: fn() -> String = finish;

/// (i): rows, ms to the first batch with rows, ms to the end of the drain.
fn timed_stream(ds: &Dataset, q: &ViewportQuery) -> (u64, f64, f64) {
    let t = Instant::now();
    let mut s = ds
        .stream_with_cancel(q, CancelToken::new())
        .expect("stream_with_cancel");
    let mut buf: Vec<u8> = Vec::new();
    let mut first = f64::NAN;
    let mut rows = 0u64;
    while let Some(r) = s.next_into(&mut buf) {
        let info = r.expect("a batch");
        if info.rows > 0 && first.is_nan() {
            first = t.elapsed().as_secs_f64() * 1000.0;
        }
        rows += info.rows as u64;
        buf.clear();
    }
    let drain = t.elapsed().as_secs_f64() * 1000.0;
    assert!(!first.is_nan(), "no batch with rows");
    (rows, first, drain)
}

/// (ii): features carried, whole ms from the call to its return, the outcome's `build_millis`.
fn timed_export(ds: &Dataset, v: &ViewerAssets, area: &Bbox, dest: &Path) -> (u64, f64, f64) {
    let req = PublishRequest {
        dataset: ds,
        dataset_name: "parcels",
        query: export_query(area),
        attributes: Vec::new(),
        style_source: STYLE,
        viewer: v,
        viewer_license: viewer_license(),
        license: None,
        destination: dest.to_path_buf(),
        started_at: "2026-12-20T09:00:00Z".into(),
        finished_at: &FINISH,
    };
    let t = Instant::now();
    let out = publish_unguarded(&req, &CancelToken::new(), None).expect("publish_unguarded");
    let whole = t.elapsed().as_secs_f64() * 1000.0;
    (out.rows, whole, out.build_millis)
}

/// Nearest rank over the sorted values: the `ceil(p * n / 100)`-th, 1-based.
fn rank(sorted: &[f64], p: usize) -> f64 {
    let k = (p * sorted.len()).div_ceil(100).max(1);
    sorted[k - 1]
}

fn figures(name: &str, vals: &[f64]) {
    let mut s = vals.to_vec();
    s.sort_by(|a, b| a.partial_cmp(b).unwrap());
    println!(
        "FIG {name} n={} median={:.3} p95={:.3} min={:.3} max={:.3}",
        s.len(),
        rank(&s, 50),
        rank(&s, 95),
        s[0],
        s[s.len() - 1]
    );
}

#[test]
#[ignore = "R6 of item 90: needs the reference file S and a machine alone; run by hand"]
fn cost_series() {
    let path = s_path();
    let meta = std::fs::metadata(&path).expect("S must exist at the FileId::S path");
    assert_eq!(meta.len(), S_BYTES, "S's size");
    let sha = spatial_renderer::sha256_hex(&std::fs::read(&path).unwrap());
    let sha = sha.strip_prefix("sha256:").unwrap_or(&sha).to_string();
    println!(
        "S path={} bytes={} sha256={sha}",
        path.display(),
        meta.len()
    );
    assert_eq!(sha, S_SHA256, "S's sha256");

    let area = far_quarter();
    println!(
        "AREA xmin={} ymin={} xmax={} ymax={}",
        area.xmin, area.ymin, area.xmax, area.ymax
    );

    // Untimed: the open and the content pin the export requires.
    let ds = Dataset::open(&path).expect("open S");
    ds.pin_content(&CancelToken::new()).expect("pin S");
    let v = viewer();
    let q = ViewportQuery {
        bbox: Some(Bbox {
            xmin: area.xmin,
            ymin: area.ymin,
            xmax: area.xmax,
            ymax: area.ymax,
        }),
        bbox_crs: None,
        limit: None,
        filter: None,
    };
    let base = std::env::temp_dir().join(format!("nan-box-cost-{}", std::process::id()));
    std::fs::create_dir_all(&base).unwrap();
    let dest_of = |i: usize| base.join(format!("bundle-{i}"));

    let (mut f_first, mut f_drain, mut f_whole, mut f_build) = (vec![], vec![], vec![], vec![]);
    let mut counts: Option<(u64, u64)> = None;

    // Trial 0 is the warm-up and is not counted; 1..=TRIALS are.
    for i in 0..=TRIALS {
        let (rows_i, first, drain) = timed_stream(&ds, &q);
        let dest = dest_of(i);
        let (rows_ii, whole, build) = timed_export(&ds, &v, &area, &dest);
        std::fs::remove_dir_all(&dest).expect("remove the bundle this trial made");
        let tag = if i == 0 { "WARMUP" } else { "TRIAL" };
        println!(
            "{tag} {i} stream_rows={rows_i} first_batch_ms={first:.3} drain_ms={drain:.3} \
             export_features={rows_ii} export_whole_ms={whole:.3} build_millis={build:.3}"
        );
        match counts {
            None => counts = Some((rows_i, rows_ii)),
            Some(c) => assert_eq!(c, (rows_i, rows_ii), "a count changed within the series"),
        }
        if i > 0 {
            f_first.push(first);
            f_drain.push(drain);
            f_whole.push(whole);
            f_build.push(build);
        }
    }
    let _ = std::fs::remove_dir(&base);

    figures("stream_first_batch_ms", &f_first);
    figures("stream_drain_ms", &f_drain);
    figures("export_whole_ms", &f_whole);
    figures("export_build_millis", &f_build);
    let (a, b) = counts.unwrap();
    println!("SERIES-ROWS stream_rows={a} export_features={b}");
}
