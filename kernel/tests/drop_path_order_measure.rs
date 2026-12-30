// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! A measurement of one commit, which does not stay: the order of the file's change, the producer's
//! post-check and the drop in `an_end_on_the_drop_path_emits_once`, on this machine. Form:
//! `governance/forms/kernel/THE-DROP-PATH-TEST-IS-ORDERED-BY-THE-PRODUCER-PREREGISTRATION.md`.

mod watch_support;

use std::io::Write;
use std::path::{Path, PathBuf};
use std::sync::Arc;
use std::time::{Duration, Instant, SystemTime};

use spatial_data_plane::transport::{OpenRequest, SourceFactory};
use spatial_engine::fixture::{write_geoparquet, FixtureSpec};
use spatial_engine::trace::{self, TraceKey, POST_CHECK_BEGIN, POST_CHECK_END};
use spatial_kernel::skp::{session_end_channel, SkpHost, StreamRegistry};
use spatial_kernel::{Catalog, EngineSourceFactory, OPERATION};
use spatial_skp::v0::{OpenDatasetRequest, ViewportQueryRequest, SKP_VERSION};

const CHANGED: &str = "test_file_changed";
const DROPPING: &str = "test_before_drop";
const CLASSES: [&str; 4] = ["before-change", "across-change", "between", "after-drop"];

fn write_fixture(path: &Path) {
    let spec = FixtureSpec {
        features: 300,
        avg_vertices: 10,
        hole_every: 0,
        ..Default::default()
    };
    write_geoparquet(path, &spec).expect("write fixture");
}

/// One run of the failing test's steps: (event came, [change, drop, check begin, check end] in ms).
fn repeat(path: &Path) -> (bool, [f64; 4]) {
    write_fixture(path);
    let (tx, rx) = session_end_channel();
    let arm = watch_support::no_watch_arm();
    let host = SkpHost::new(Arc::new(Catalog::new()), StreamRegistry::new(), arm, tx);
    let open = host.open_dataset(OpenDatasetRequest {
        skp: SKP_VERSION.to_string(),
        path: path.display().to_string(),
        cancel_key: "e4".to_string(),
        crs_assertion: None,
        identity: None,
        set_aside_file_id: false,
    });
    // Started before the mint, not only before `create`: the mint spawns the producer.
    let guard = trace::start(TraceKey::default()).expect("no other trace");
    let ticket = host.viewport_query(ViewportQueryRequest {
        skp: SKP_VERSION.to_string(),
        dataset: open.expect("open").dataset,
        bbox: None,
        bbox_crs: None,
        limit: None,
        filter: None,
        columns: None,
        unplaced_rows: false,
    });
    let factory =
        EngineSourceFactory::ticket_only(host.catalog(), host.tickets(), host.generations());
    let request = OpenRequest {
        operation: OPERATION.to_string(),
        params: ticket.expect("mint").stream.as_str().as_bytes().to_vec(),
    };
    let (source, _cancel) = factory.create(&request).expect("redeem");
    std::fs::File::options()
        .write(true)
        .open(path)
        .expect("reopen to touch mtime")
        .set_modified(SystemTime::now() + Duration::from_secs(120))
        .expect("touch mtime");
    trace::mark(CHANGED, 0, 0);
    std::thread::sleep(Duration::from_millis(500));
    trace::mark(DROPPING, 0, 0);
    drop(source);
    let event = rx.recv_timeout(Duration::from_secs(1)).is_ok();
    let (trace, limit) = (guard.trace(), Instant::now() + Duration::from_secs(60));
    while trace.first(POST_CHECK_END).is_none() {
        assert!(Instant::now() < limit, "no post_check_end: {path:?}");
        std::thread::sleep(Duration::from_millis(5));
    }
    let at = |name: &str| trace.first(name).expect("stamp").offset_nanos as f64 / 1e6;
    let stamps = [CHANGED, DROPPING, POST_CHECK_BEGIN, POST_CHECK_END];
    (event, stamps.map(at))
}

fn say(line: String) {
    writeln!(std::io::stderr(), "\n{line}").expect("stderr"); // the harness does not capture this
}

/// A hundred repeats; returns how many had the whole check between change and drop and no event.
fn series(name: &str, dir: &Path) -> usize {
    let os = std::env::consts::OS;
    let mut counts = [[0usize; 2]; 4];
    let (mut min, mut max, mut to_change) = (f64::INFINITY, f64::NEG_INFINITY, 0.0f64);
    for i in 0..100 {
        let path = dir.join(format!("{name}-{i}.parquet"));
        let (event, [change, dropped, begin, end]) = repeat(&path);
        let _ = std::fs::remove_file(&path);
        let class = match () {
            _ if end < change => 0,
            _ if end > dropped => 3,
            _ if begin < change => 1,
            _ => 2,
        };
        counts[class][usize::from(!event)] += 1;
        (min, max) = (min.min(end - change), max.max(end - change));
        to_change = to_change.max(change);
        if !event {
            say(format!(
                "DROP-PATH-MEASURE-MISS os={os} series={name} repeat={i} class={} \
                 change={change:.3} drop={dropped:.3} check-begin={begin:.3} check-end={end:.3}",
                CLASSES[class]
            ));
        }
    }
    let classes: String = std::iter::zip(CLASSES, counts)
        .map(|(class, [with, without])| format!(" {class}:event={with},none={without}"))
        .collect();
    say(format!(
        "DROP-PATH-MEASURE os={os} series={name} repeats=100{classes} \
         change-to-check-end-ms:min={min:.3},max={max:.3} start-to-change-ms:max={to_change:.3}"
    ));
    counts[2][1]
}

#[test]
fn the_order_of_the_drop_path_test_is_measured() {
    let dir = PathBuf::from(env!("CARGO_MANIFEST_DIR"))
        .join("../target/fixtures/session-end-event/drop-path-order-measure");
    let alone = series("alone", &dir);
    let busy = std::thread::scope(|scope| {
        // The threads end when `alive` is dropped, also by a panic; the scope then joins them.
        let alive = Arc::new(());
        for i in 0..std::thread::available_parallelism().expect("count").get() {
            let (alive, path) = (Arc::downgrade(&alive), dir.join(format!("busy-{i}")));
            scope.spawn(move || {
                while alive.strong_count() > 0 {
                    write_fixture(&path);
                    let _ = std::fs::remove_file(&path);
                }
            });
        }
        series("busy", &dir)
    });
    assert_eq!(alone + busy, 0, "a check between change and drop, no event");
}
