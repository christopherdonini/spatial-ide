// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! **W-R1** (`governance/forms/kernel/OPEN-TRIED-ONCE-MORE-AFTER-A-NOTIFICATION-BEFORE-ADMISSION-PREREGISTRATION.md`
//! §4, Amendment 1 item 11): the engine-to-kernel seam from the real shape. The product's
//! `PlatformWatch` is armed through a real `SkpHost::open_dataset`; a file rewritten in place with its
//! own bytes, once the first attempt's watch is armed, makes that watch report a `Change` before
//! admission, and the open is admitted on its second attempt. No probe, no sleep or poll, and no
//! folder a cloud client syncs: each fixture is in a folder of its own under the tests' temporary
//! folder.
//!
//! Non-Windows is a declared non-goal of the watcher itself (`SOURCE-WATCHER-PREREGISTRATION.md`
//! §4's tier note): this whole file is `#[cfg(windows)]`.

#![cfg(windows)]

use std::io::Write;
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicUsize, Ordering};
use std::sync::{mpsc, Arc, Mutex};
use std::time::Duration;

use spatial_engine::fixture::{write_geoparquet, FixtureSpec};
use spatial_engine::{ArmOutcome, PlatformWatch, SourceWatchArm, WatchSignal, WatchSink};
use spatial_kernel::skp::{session_end_channel, SkpHost, StreamRegistry};
use spatial_kernel::Catalog;
use spatial_renderer::canonical::sha256_hex;
use spatial_skp::v0::{CoverageState, DescribeRequest, OpenDatasetRequest, SKP_VERSION};

/// A harness ceiling, never a claim about delivery latency (ADR-018): the wait, inside the first
/// `arm()`, for the first attempt's sink to receive the rewrite's notification.
const REWRITE_SIGNAL_WAIT: Duration = Duration::from_secs(10);
/// A harness ceiling, never a claim, as in `watcher_first_read_windows.rs`.
const BOUNDED_WAIT: Duration = Duration::from_secs(5);
/// The sequence runs this many times, each on a fresh file in its own folder.
const REPEATS: usize = 5;

fn dir(name: &str) -> PathBuf {
    let d = std::env::temp_dir()
        .join("spatial-kernel-pre-admission-retry-tests")
        .join(name);
    let _ = std::fs::remove_dir_all(&d);
    std::fs::create_dir_all(&d).expect("scratch dir");
    d
}

/// Writes `path`'s own bytes back in place, syncs and closes the handle.
fn rewrite_in_place(path: &Path) {
    let bytes = std::fs::read(path).expect("the file's own bytes");
    let mut file = std::fs::OpenOptions::new()
        .write(true)
        .open(path)
        .expect("the file, for writing");
    file.write_all(&bytes)
        .expect("the same bytes, written back");
    file.sync_all().expect("sync");
    drop(file);
}

/// Delegates to `PlatformWatch`. On its first `arm()` only it wraps the sink so that each signal is
/// forwarded and also reported on a channel; once `PlatformWatch::arm` has returned it rewrites the
/// file in place and waits on the channel, so the `Change` is in the first attempt's latch before
/// `arm()` returns.
struct RewritesAfterItsFirstArm {
    inner: PlatformWatch,
    calls: AtomicUsize,
    first_signal: Mutex<Option<WatchSignal>>,
}

impl SourceWatchArm for RewritesAfterItsFirstArm {
    fn arm(&self, path: &Path, sink: WatchSink) -> ArmOutcome {
        if self.calls.fetch_add(1, Ordering::SeqCst) != 0 {
            return self.inner.arm(path, sink);
        }
        let (report, reported) = mpsc::channel();
        let report = Mutex::new(report);
        let wrapped: WatchSink = Arc::new(move |signal: WatchSignal| {
            sink(signal.clone());
            let _ = report.lock().unwrap().send(signal);
        });
        let armed = self.inner.arm(path, wrapped);
        rewrite_in_place(path);
        let signal = reported
            .recv_timeout(REWRITE_SIGNAL_WAIT)
            .expect("the first attempt's sink received nothing within REWRITE_SIGNAL_WAIT");
        *self.first_signal.lock().unwrap() = Some(signal);
        armed
    }
}

/// C1 and C2 through `PlatformWatch`: the first attempt's watch reports the rewrite as a `Change`
/// before admission (H-W), the open is made once more, and the second attempt is admitted with one
/// catalog entry, a watching coverage, no event and the file's bytes unchanged.
///
/// RECORDED MUTATION: `open_under` returns the first attempt's refusal; expected failure: the
/// `expect("admitted on the second attempt")`, with `engine.source_changed`.
// RECORDED MUTATION: a_file_rewritten_between_arming_and_admission_is_opened_on_the_second_attempt: `open_under` returns the first attempt's refusal; expected failure: the `expect("admitted on the second attempt")`, with `engine.source_changed`.
#[test]
fn a_file_rewritten_between_arming_and_admission_is_opened_on_the_second_attempt() {
    for round in 0..REPEATS {
        let d = dir(&format!("wr1-{round}"));
        let path = d.join("source.parquet");
        let spec = FixtureSpec {
            features: 30,
            avg_vertices: 6,
            hole_every: 0,
            ..Default::default()
        };
        write_geoparquet(&path, &spec).expect("write fixture");
        let before = sha256_hex(&std::fs::read(&path).expect("the fixture"));

        let arm = Arc::new(RewritesAfterItsFirstArm {
            inner: PlatformWatch::new(),
            calls: AtomicUsize::new(0),
            first_signal: Mutex::new(None),
        });
        let (tx, rx) = session_end_channel();
        let host = SkpHost::new(
            Arc::new(Catalog::new()),
            StreamRegistry::new(),
            arm.clone(),
            tx,
        );
        let req = OpenDatasetRequest {
            skp: SKP_VERSION.to_string(),
            path: path.display().to_string(),
            cancel_key: format!("wr1-{round}"),
            crs_assertion: None,
            identity: None,
            set_aside_file_id: false,
        };
        let open = host
            .open_dataset(req)
            .expect("admitted on the second attempt");

        let first = arm.first_signal.lock().unwrap().clone();
        assert!(
            matches!(first, Some(WatchSignal::Change { .. })),
            "round {round}: the first attempt's sink received a Change: {first:?}"
        );
        assert_eq!(
            arm.calls.load(Ordering::SeqCst),
            2,
            "round {round}: two arms"
        );
        assert_eq!(
            host.catalog().names(),
            vec![open.dataset.as_str().to_string()],
            "round {round}: one catalog entry"
        );
        let described = host
            .describe(DescribeRequest {
                skp: SKP_VERSION.to_string(),
                dataset: open.dataset,
            })
            .expect("describe");
        assert_eq!(
            described.coverage.state,
            CoverageState::Watching,
            "round {round}"
        );
        let event = rx.recv_timeout(BOUNDED_WAIT);
        assert!(event.is_err(), "round {round}: no event: {event:?}");
        let after = sha256_hex(&std::fs::read(&path).expect("the file after"));
        assert_eq!(
            before, after,
            "round {round}: the file's bytes are unchanged"
        );
    }
}
