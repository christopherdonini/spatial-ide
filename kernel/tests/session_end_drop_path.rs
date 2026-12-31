// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! E4 of `governance/forms/engine/SOURCE-WATCHER-PREREGISTRATION.md` §4, in a target of its own: it reads a mark of
//! `spatial_engine::trace`, which is one per process and takes the marks of every producer in it.

mod watch_support;

use std::sync::Arc;
use std::time::{Duration, Instant, SystemTime};

use spatial_data_plane::transport::{OpenRequest, SourceFactory};
use spatial_engine::fixture::{write_geoparquet, FixtureSpec};
use spatial_engine::trace::{self, TraceKey, PRODUCER_FINISHED};
use spatial_engine::MAX_QUEUED_BATCHES;
use spatial_kernel::skp::{session_end_channel, SkpHost, StreamRegistry};
use spatial_kernel::{Catalog, EngineSourceFactory, OPERATION};
use spatial_skp::v0::{EndReason, OpenDatasetRequest, ViewportQueryRequest, SKP_VERSION};

/// **An end on the drop path, once the producer has finished.** `Drop for EngineSource` looks once
/// at what the producer has recorded, so the test orders the producer before that look:
///
/// - The file gives one batch more than the queue holds (`MAX_QUEUED_BATCHES`), so the producer
///   cannot finish its last send, nor begin its post-check, before the test first takes a batch
///   of this stream, which it does after it has changed the file.
/// - The test takes all batches but one, which leaves room for the terminal, and drops the source
///   only after the producer's last mark, `producer_finished`, which follows its record of the
///   change. It never takes the terminal, so only `Drop` can end the session.
///
/// It claims nothing of a drop that comes before the producer has finished: `Drop` stays a best
/// effort there (`end_session_if_source_changed`, `kernel/src/lib.rs`). A half second of head
/// start, used before, did not order the post-check after the change.
///
/// RECORDED MUTATION, each observed three times over `a49f1bd7a`, on the uncommitted tree of the
/// commit that adds this paragraph, then reverted. `Drop for EngineSource` without its call of
/// `end_session_if_source_changed`: FAILED at "one event, via the drop path" (timeout). The change
/// of the file moved after the wait for `producer_finished`: FAILED at the same place.
/// `features: 300`: FAILED at the assertion on the batches of the file (1, not 3).
#[test]
fn an_end_on_the_drop_path_emits_once() {
    let path = std::path::Path::new(env!("CARGO_MANIFEST_DIR"))
        .join("../target/fixtures/session-end-event/e4.parquet");
    let spec = FixtureSpec {
        features: 5_000,
        avg_vertices: 10,
        hole_every: 0,
        ..Default::default()
    };
    write_geoparquet(&path, &spec).expect("write fixture");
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
    let dataset = open.expect("open").dataset;
    let factory =
        EngineSourceFactory::ticket_only(host.catalog(), host.tickets(), host.generations());
    let redeem = || {
        let ticket = host.viewport_query(ViewportQueryRequest {
            skp: SKP_VERSION.to_string(),
            dataset: dataset.clone(),
            bbox: None,
            bbox_crs: None,
            limit: None,
            filter: None,
            columns: None,
            unplaced_rows: false,
        });
        let request = OpenRequest {
            operation: OPERATION.to_string(),
            params: ticket.expect("mint").stream.as_str().as_bytes().to_vec(),
        };
        factory.create(&request).expect("redeem").0
    };

    // The batches the file gives, counted on a stream of its own before the file is changed.
    let mut counted = redeem();
    let batches = std::iter::from_fn(|| counted.next_into(&mut Vec::new()))
        .map(|batch| batch.expect("an unchanged file gives batches"))
        .count();
    assert_eq!(batches, MAX_QUEUED_BATCHES + 1, "batches of the file");

    let guard = trace::start(TraceKey::default()).expect("no other trace");
    let mut source = redeem();
    std::fs::File::options()
        .write(true)
        .open(&path)
        .expect("reopen to touch mtime")
        .set_modified(SystemTime::now() + Duration::from_secs(120))
        .expect("touch mtime");
    for _ in 1..batches {
        let taken = source.next_into(&mut Vec::new()).expect("a batch");
        taken.expect("not yet the terminal");
    }
    let limit = Instant::now() + Duration::from_secs(60);
    while guard.trace().first(PRODUCER_FINISHED).is_none() {
        assert!(Instant::now() < limit, "no producer_finished in 60 s");
        std::thread::sleep(Duration::from_millis(5));
    }
    drop(source);

    let event = rx
        .recv_timeout(Duration::from_secs(10))
        .expect("one event, via the drop path");
    assert_eq!(event.reason, EndReason::ObservedChange);
    assert!(
        rx.recv_timeout(Duration::from_millis(200)).is_err(),
        "exactly one event"
    );
}
