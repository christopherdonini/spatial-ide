// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! **K-R4** (`governance/forms/kernel/OPEN-TRIED-ONCE-MORE-AFTER-A-NOTIFICATION-BEFORE-ADMISSION-PREREGISTRATION.md`
//! §4, Amendment 1 item 8, Amendment 2 item 11): the data step of `open_project` is tried once more
//! after a `Change` recorded before admission, from the real shape: a real `SkpHost`, `StepRecorder`
//! and `Projects`, built as `project_reopen_skp.rs` builds them but over an
//! [`injected_watch::InjectedArm`], and the request decoded from its wire JSON. Nothing here times
//! anything.

mod injected_watch;

use std::sync::Arc;

use serde_json::{json, Value};
use spatial_engine::fixture::{write_geoparquet, AttributeMode, FixtureSpec};
use spatial_engine::WatchSignal;
use spatial_kernel::project::Projects;
use spatial_kernel::session_history::StepRecorder;
use spatial_kernel::skp::{session_end_channel, SkpHost, StreamRegistry};
use spatial_kernel::Catalog;
use spatial_skp::v0::{
    CloseDatasetRequest, HexF64, OpenDatasetRequest, OpenProjectRequest, OpenProjectResponse,
    SaveProjectRequest, SKP_VERSION,
};

const STYLE: &str = r##"{"style_version":1,"layer":{"geometry":"polygon","fill_color":{"literal":"#4285f4"},"fill_opacity":{"literal":0.35},"outline_color":{"literal":"#000000"},"outline_width":{"literal":1.5}}}"##;

/// The project's data is saved inside the project folder, so its locator is project-relative and the
/// reopen's data step opens the path `check_inside` builds: the folder canonicalized, with `data`
/// and then `parcels.parquet` pushed as two segments (on Windows it begins `\\?\`, as
/// `project_reopen.rs::on_windows_a_reopened_project_relative_open_is_watched` asserts of the
/// engine's path). `fire_on_next_arms` and `arm_count` are keyed on that exact path.
///
/// RECORDED MUTATION: `open_under` returns the first attempt's refusal; expected failure: the
/// `expect("reopened on the second attempt")`, with `engine.source_changed`.
// RECORDED MUTATION: an_open_project_whose_data_step_meets_one_change_before_admission_opens_on_the_second_attempt: `open_under` returns the first attempt's refusal; expected failure: the `expect("reopened on the second attempt")`, with `engine.source_changed`.
#[test]
fn an_open_project_whose_data_step_meets_one_change_before_admission_opens_on_the_second_attempt() {
    let dir = std::env::temp_dir()
        .join("spatial-ide-open-project-retry-tests")
        .join("k-r4");
    let _ = std::fs::remove_dir_all(&dir);
    let folder = dir.join("project");
    let data = folder.join("data/parcels.parquet");
    std::fs::create_dir_all(data.parent().expect("a parent")).expect("the data folder");
    let spec = FixtureSpec {
        features: 500,
        avg_vertices: 12,
        seed: 1,
        attributes: AttributeMode::CategoricalZone,
        ..Default::default()
    };
    write_geoparquet(&data, &spec).expect("fixture");

    let arm = injected_watch::InjectedArm::new();
    let (events, rx) = session_end_channel();
    let host = Arc::new(SkpHost::new(
        Arc::new(Catalog::new()),
        StreamRegistry::new(),
        arm.clone(),
        events,
    ));
    let recorder = Arc::new(StepRecorder::new(dir.join("sessions"), host.clone()));
    let projects = Projects::new(dir.join("machine"), recorder);

    // The save: F1 opened, saved into the folder with no filter, closed, and its lock released as the
    // shell's `close_dataset` releases it.
    let open = OpenDatasetRequest {
        skp: SKP_VERSION.to_string(),
        path: data.display().to_string(),
        cancel_key: "k".to_string(),
        crs_assertion: None,
        identity: None,
        set_aside_file_id: false,
    };
    let handle = host.open_dataset(open).expect("open").dataset;
    let hex = |x: f64| HexF64(x).to_hex();
    let workspace = json!({
        "filter": Value::Null,
        "clauses": [],
        "style": serde_json::from_str::<Value>(STYLE).expect("STYLE is JSON"),
        "view": {"centre": [hex(2_600_000.5), hex(1_200_000.25)], "zoom": hex(-4.5)}
    });
    let wire = json!({
        "skp": SKP_VERSION, "dataset": handle.as_str(),
        "folder": folder.display().to_string(), "workspace": workspace
    });
    let save: SaveProjectRequest = serde_json::from_value(wire).expect("the save's request");
    projects.save_project(save).expect("saved");
    let (skp, dataset) = (SKP_VERSION.to_string(), handle);
    host.close_dataset(CloseDatasetRequest { skp, dataset })
        .expect("closed");
    projects.release_ended();

    // The reopen, with one `Change` queued for the data file's arming.
    let key = std::fs::canonicalize(&folder)
        .expect("the project folder")
        .join("data")
        .join("parcels.parquet");
    let before = arm.arm_count(&key);
    arm.fire_on_next_arm(&key, WatchSignal::Change { action: "modified" });
    let wire = json!({
        "skp": SKP_VERSION, "folder": folder.display().to_string(), "cancel_key": "k",
        "answer": Value::Null, "relink": Value::Null, "set_aside_file_id": false
    });
    let req: OpenProjectRequest = serde_json::from_value(wire).expect("the request");
    let reply = projects
        .open_project_command(req)
        .expect("reopened on the second attempt");

    assert!(
        matches!(reply, OpenProjectResponse::Opened(_)),
        "the reply is the opened project: {reply:?}"
    );
    assert_eq!(
        arm.arm_count(&key) - before,
        2,
        "the data file was armed twice across the call"
    );
    assert!(
        rx.recv_timeout(std::time::Duration::from_millis(100))
            .is_err(),
        "no event for the refused first attempt, nor for the admitted second"
    );
}
