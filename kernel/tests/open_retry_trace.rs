// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! **K-T1** (`governance/forms/kernel/OPEN-TRIED-ONCE-MORE-AFTER-A-NOTIFICATION-BEFORE-ADMISSION-PREREGISTRATION.md`
//! §4, Amendment 1 item 10, Amendment 2 item 10): a second attempt writes one trace line to standard
//! error, carrying the first attempt's action label and nothing else. The test runs a child copy of
//! its own binary, as `session_history_crash.rs`'s does, which makes four opens and prints each
//! outcome; the parent reads the child's standard error and counts. Nothing here times anything.

mod injected_watch;

use std::io::{BufRead, BufReader, Read};
use std::path::Path;
use std::process::{Command, Stdio};
use std::sync::mpsc;
use std::time::Duration;

use spatial_engine::fixture::{write_geoparquet, FixtureSpec};
use spatial_engine::WatchSignal;
use spatial_kernel::skp::{session_end_channel, SkpHost, StreamRegistry};
use spatial_kernel::Catalog;
use spatial_skp::v0::{OpenDatasetRequest, SKP_VERSION};

const TEST: &str = "a_second_attempt_writes_one_trace_line_carrying_the_first_attempts_action";
const CHILD_ENV: &str = "SPATIAL_IDE_KT1_CHILD_FIXTURE";
/// A harness ceiling, never a claim: one wait on a channel, with no poll.
const CHILD_WAIT: Duration = Duration::from_secs(60);

/// The line the second attempt writes, for the first attempt's `action`.
fn trace(action: &str) -> String {
    format!(
        "an open was tried once more: a change notification ({action}) arrived for its source \
         before admission"
    )
}

/// The child: four opens of one fixture, each outcome printed on standard output as `kt1 <what>
/// opened <handle>` or `kt1 <what> refused <code>`. It asserts nothing about them.
fn child(fixture: &Path) {
    let arm = injected_watch::InjectedArm::new();
    let host = SkpHost::new(
        std::sync::Arc::new(Catalog::new()),
        StreamRegistry::new(),
        arm.clone(),
        session_end_channel().0,
    );
    let open = |what: &str| {
        let req = OpenDatasetRequest {
            skp: SKP_VERSION.to_string(),
            path: fixture.display().to_string(),
            cancel_key: format!("kt1-{what}"),
            crs_assertion: None,
            identity: None,
            set_aside_file_id: false,
        };
        match host.open_dataset(req) {
            Ok(opened) => println!("kt1 {what} opened {}", opened.dataset.as_str()),
            Err(refused) => println!("kt1 {what} refused {}", refused.code),
        }
    };
    open("clean");
    arm.fire_on_next_arm(fixture, WatchSignal::Change { action: "added" });
    open("added");
    arm.fire_on_next_arms(fixture, WatchSignal::Change { action: "removed" }, 2);
    open("removed");
    let cause = "overflow".to_string();
    arm.fire_on_next_arm(fixture, WatchSignal::CoverageLost { cause });
    open("lost");
}

/// Every line `from` yields, on a thread of its own.
fn drain<R: Read + Send + 'static>(from: R) -> std::thread::JoinHandle<Vec<String>> {
    std::thread::spawn(move || BufReader::new(from).lines().map_while(Result::ok).collect())
}

/// C6: the child's four opens write exactly two trace lines, in order, `added` then `removed`: the
/// admitted second attempt and the refused one each wrote one, the clean open and the coverage loss
/// none. No line holds the fixture's path or a handle the child returned.
///
/// RECORDED MUTATIONS: (a) the line is deleted; expected failure: the count (0). (b) The line is
/// written at every open; expected failure: the count. (c) A fixed action label; expected failure:
/// the action assertion.
// RECORDED MUTATION: a_second_attempt_writes_one_trace_line_carrying_the_first_attempts_action: (a) the line is deleted; expected failure: the count (0). (b) the line is written at every open; expected failure: the count. (c) a fixed action label; expected failure: the action assertion.
#[test]
fn a_second_attempt_writes_one_trace_line_carrying_the_first_attempts_action() {
    if let Ok(fixture) = std::env::var(CHILD_ENV) {
        child(Path::new(&fixture));
        return;
    }
    let dir = std::env::temp_dir()
        .join("spatial-ide-open-retry-trace-tests")
        .join("kt1");
    let _ = std::fs::remove_dir_all(&dir);
    std::fs::create_dir_all(&dir).expect("scratch folder");
    let fixture = dir.join("f.parquet");
    let spec = FixtureSpec {
        features: 40,
        avg_vertices: 6,
        hole_every: 0,
        ..Default::default()
    };
    write_geoparquet(&fixture, &spec).expect("fixture");

    let exe = std::env::current_exe().expect("the test binary");
    let mut child = Command::new(exe)
        .args(["--exact", TEST, "--nocapture", "--test-threads=1"])
        .env(CHILD_ENV, &fixture)
        .stdout(Stdio::piped())
        .stderr(Stdio::piped())
        .spawn()
        .expect("the child");
    let out = drain(child.stdout.take().expect("piped"));
    let err = drain(child.stderr.take().expect("piped"));
    let (done, ended) = mpsc::channel();
    std::thread::spawn(move || {
        let both = (out.join(), err.join());
        let _ = done.send(both);
    });
    let (out, err) = match ended.recv_timeout(CHILD_WAIT) {
        Ok(both) => both,
        Err(_) => {
            child.kill().expect("kill the child this test started");
            panic!("the child did not end within 60 s");
        }
    };
    let (out, err) = (out.expect("stdout reader"), err.expect("stderr reader"));

    let lines: Vec<&String> = err
        .iter()
        .filter(|l| l.contains("an open was tried once more"))
        .collect();
    assert_eq!(
        lines.len(),
        2,
        "two trace lines in the child's standard error: {err:?}"
    );
    assert_eq!(
        *lines[0],
        trace("added"),
        "the first carries the first attempt's action"
    );
    assert_eq!(
        *lines[1],
        trace("removed"),
        "the second carries its own first attempt's action"
    );

    let handles: Vec<&str> = out
        .iter()
        .filter_map(|l| l.split(" opened ").nth(1))
        .collect();
    assert_eq!(
        handles.len(),
        2,
        "the clean open and the retried one were admitted: {out:?}"
    );
    let path = fixture.display().to_string();
    for line in &err {
        assert!(
            !line.contains(&path),
            "a line of standard error holds the fixture's path: {line}"
        );
        for handle in &handles {
            assert!(
                !line.contains(handle),
                "a line of standard error holds a handle: {line}"
            );
        }
    }
    let status = child.wait().expect("the child's status");
    assert!(status.success(), "the child ended cleanly: {status:?}");
}
