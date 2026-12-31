// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! **A decimal column above precision 38 is set aside by name, across the SKP seam**
//! (`governance/forms/engine/WIDE-DECIMAL-ABOVE-PRECISION-38-SET-ASIDE-BY-NAME-FULL-PREREGISTRATION.md`
//! §4: WK-1 to WK-6). The file is `engine::fixture::write_wide_decimal`'s `Plain` shape at
//! decimal(39, 0): `id` 1 to 5, a polygon, `k` equal to `id`, and `d`. Each test hashes its file
//! after the write and again at its end.

mod watch_support;

use std::path::{Path, PathBuf};
use std::process::Command;
use std::sync::Arc;

use serde_json::{json, Value};
use spatial_engine::fixture::{write_wide_decimal, WideDecimalShape};
use spatial_kernel::project::{Projects, PROJECT_FILE_NAME};
use spatial_kernel::session_history::StepRecorder;
use spatial_kernel::skp::{session_end_channel, SkpHost, StreamRegistry};
use spatial_kernel::Catalog;
use spatial_skp::v0::{
    DatasetHandle, DescribeRequest, Filter, HexF64, OpenDatasetRequest, OpenProjectRequest,
    RecordStepRequest, SaveProjectRequest, SkpError, ViewportQueryRequest,
    FILTER_DIALECT_DUCKDB_EXPR_0, SKP_VERSION,
};

const WIDE: &str = "Decimal256(39, 0)";

fn scratch(name: &str) -> PathBuf {
    let dir = std::env::temp_dir()
        .join("spatial-kernel-wide-decimal")
        .join(name);
    let _ = std::fs::remove_dir_all(&dir);
    std::fs::create_dir_all(&dir).expect("scratch folder");
    dir
}

fn sha256_file(path: &Path) -> String {
    spatial_renderer::canonical::sha256_hex(&std::fs::read(path).expect("read the fixture"))
}

/// The one fixture of this file, written at `path`.
fn write_fixture(path: &Path) -> String {
    std::fs::create_dir_all(path.parent().expect("a parent")).expect("the data folder");
    write_wide_decimal(path, WideDecimalShape::Plain, 39, 0);
    sha256_file(path)
}

fn new_host() -> Arc<SkpHost> {
    Arc::new(SkpHost::new(
        Arc::new(Catalog::new()),
        StreamRegistry::new(),
        watch_support::no_watch_arm(),
        session_end_channel().0,
    ))
}

fn open(host: &SkpHost, path: &Path) -> DatasetHandle {
    let req = OpenDatasetRequest {
        skp: SKP_VERSION.to_string(),
        path: path.display().to_string(),
        cancel_key: "k".to_string(),
        crs_assertion: None,
        identity: None,
        set_aside_file_id: false,
    };
    host.open_dataset(req).expect("the file opens").dataset
}

fn request(
    dataset: DatasetHandle,
    columns: Option<Vec<String>>,
    filter: Option<&str>,
) -> ViewportQueryRequest {
    ViewportQueryRequest {
        skp: SKP_VERSION.to_string(),
        dataset,
        bbox: None,
        bbox_crs: None,
        limit: None,
        filter: filter.map(|text| {
            Filter::new(text, FILTER_DIALECT_DUCKDB_EXPR_0).expect("the one admitted dialect")
        }),
        columns,
        unplaced_rows: false,
    }
}

/// The reply's error, which must be one.
fn refusal(host: &SkpHost, req: ViewportQueryRequest, what: &str) -> SkpError {
    match host.viewport_query(req) {
        Err(e) => e,
        Ok(_) => panic!("{what}: the query was admitted"),
    }
}

fn assert_filter_refusal(err: &SkpError, what: &str) {
    assert_eq!(
        err.code, "skp.filter_column_not_filterable",
        "{what}: {err:?}"
    );
    assert_eq!(
        err.fields.get("column").map(String::as_str),
        Some("d"),
        "{what}"
    );
    let reason = err.fields.get("reason").expect("a reason");
    assert!(
        reason.contains(&format!("type is {WIDE}")),
        "{what}: the reason reads {reason:?}"
    );
}

/// WK-1. Describe reports the declared type, and the column is not projectable.
#[test]
fn describe_across_the_skp_seam_reports_the_declared_type_and_not_projectable() {
    let dir = scratch("wk-1");
    let path = dir.join("wide.parquet");
    let sha = write_fixture(&path);
    let host = new_host();
    let handle = open(&host, &path);
    let described = host
        .describe(DescribeRequest {
            skp: SKP_VERSION.to_string(),
            dataset: handle,
        })
        .expect("describe");
    let field = |name: &str| {
        let found = described.schema.iter().find(|f| f.name == name);
        found.unwrap_or_else(|| panic!("no column {name} in {:?}", described.schema))
    };
    assert_eq!(field("d").arrow_type, WIDE, "d's arrow_type");
    assert!(!field("d").projectable, "d is not projectable");
    assert!(field("k").projectable, "k is projectable");
    assert_eq!(sha256_file(&path), sha, "the fixture was changed");
}

/// WK-2. A viewport query projecting it is refused before the mint, with the recorded type.
#[test]
fn a_viewport_query_projecting_it_is_refused_before_the_mint() {
    let dir = scratch("wk-2");
    let path = dir.join("wide.parquet");
    let sha = write_fixture(&path);
    let host = new_host();
    let handle = open(&host, &path);
    let err = refusal(
        &host,
        request(handle, Some(vec!["d".to_string()]), None),
        "columns [d]",
    );
    assert_eq!(err.code, "skp.projection_type_not_admitted", "{err:?}");
    assert_eq!(err.fields.get("column").map(String::as_str), Some("d"));
    assert_eq!(err.fields.get("arrow_type").map(String::as_str), Some(WIDE));
    assert_eq!(sha256_file(&path), sha, "the fixture was changed");
}

/// WK-3. A filter naming it is refused with its code, naming the column and the recorded type.
#[test]
fn a_filter_naming_it_is_refused_with_its_code() {
    let dir = scratch("wk-3");
    let path = dir.join("wide.parquet");
    let sha = write_fixture(&path);
    let host = new_host();
    let handle = open(&host, &path);
    for text in ["d = 1", "\"d\" = 1"] {
        let err = refusal(&host, request(handle.clone(), None, Some(text)), text);
        assert_filter_refusal(&err, text);
    }
    let applied = host.viewport_query(request(handle, None, Some("k = 3")));
    assert!(applied.is_ok(), "k = 3 is admitted: {:?}", applied.err());
    assert_eq!(sha256_file(&path), sha, "the fixture was changed");
}

/// WK-4. A project saved with the filter `"k" = 3`, whose file is edited by bytes to `"d" = 1`
/// (the E-REFUSED precedent in `frontends/shell/e2e/reopen.mjs`), is reopened; the saved filter,
/// issued as the shell issues it, is refused as WK-3's code.
#[test]
fn a_saved_filter_naming_it_is_refused_when_the_project_is_reopened() {
    let dir = scratch("wk-4");
    let folder = dir.join("project");
    let data = folder.join("data/wide.parquet");
    let sha = write_fixture(&data);
    let host = new_host();
    let recorder = Arc::new(StepRecorder::new(dir.join("sessions"), host.clone()));
    let projects = Projects::new(dir.join("machine"), recorder.clone());
    let handle = open(&host, &data);

    let hex = |x: f64| HexF64(x).to_hex();
    let saved = r#""k" = 3"#;
    let workspace = json!({
        "filter": {"predicate": saved, "dialect": FILTER_DIALECT_DUCKDB_EXPR_0},
        "clauses": [{"text": saved, "enabled": true}],
        "style": {"style_version": 1, "layer": {"geometry": "polygon",
            "fill_color": {"literal": "#4285f4"}, "fill_opacity": {"literal": 0.35},
            "outline_color": {"literal": "#000000"}, "outline_width": {"literal": 1.5}}},
        "view": {"centre": [hex(2_600_000.5), hex(1_200_000.25)], "zoom": hex(-4.5)}
    });
    let wire = json!({
        "skp": SKP_VERSION, "dataset": handle.as_str(),
        "folder": folder.display().to_string(), "workspace": workspace
    });
    let req: SaveProjectRequest = serde_json::from_value(wire).expect("the save's request");
    projects.save_project(req).expect("saved");
    host.close_dataset(spatial_skp::v0::CloseDatasetRequest {
        skp: SKP_VERSION.to_string(),
        dataset: handle,
    })
    .expect("closed");
    projects.release_ended();

    // The edit, by bytes: both places the file holds the saved text, found twice and replaced.
    let file = folder.join(PROJECT_FILE_NAME);
    let (from, to) = (r#"\"k\" = 3"#, r#"\"d\" = 1"#);
    let text = std::fs::read_to_string(&file).expect("the project file");
    assert_eq!(
        text.matches(from).count(),
        2,
        "the saved text, in the filter and in the clause"
    );
    std::fs::write(&file, text.replace(from, to)).expect("edited");

    let wire = json!({
        "skp": SKP_VERSION, "folder": folder.display().to_string(), "cancel_key": "k2",
        "answer": Value::Null, "relink": Value::Null, "set_aside_file_id": false
    });
    let req: OpenProjectRequest = serde_json::from_value(wire).expect("the request");
    let reply = projects
        .open_project_command(req)
        .expect("the reopen is admitted");
    let reply = serde_json::to_value(&reply).expect("the reply serializes");
    let opened = &reply["opened"];
    let predicate = opened["workspace"]["filter"]["predicate"]
        .as_str()
        .expect("a saved filter");
    assert_eq!(predicate, r#""d" = 1"#, "{reply}");
    let again: DatasetHandle = serde_json::from_value(opened["dataset"].clone()).expect("a handle");

    let err = refusal(
        &host,
        request(again, None, Some(predicate)),
        "the saved filter",
    );
    assert_filter_refusal(&err, "the saved filter");
    drop((projects, recorder));
    assert_eq!(sha256_file(&data), sha, "the fixture was changed");
}

const LITERAL_STYLE: &str = r##"{"style_version":1,"layer":{"geometry":"polygon","fill_color":{"literal":"#4285f4"},"fill_opacity":{"literal":0.35},"outline_color":{"literal":"#000000"},"outline_width":{"literal":1.5}}}"##;

/// A viewer directory, as `kernel/tests/publish_cli.rs` makes one.
fn viewer_dir(dir: &Path) -> PathBuf {
    let path = dir.join("viewer");
    std::fs::create_dir_all(&path).unwrap();
    std::fs::write(path.join("index.html"), b"<!doctype html><title>t</title>").unwrap();
    std::fs::write(path.join("app.js"), b"export const ok = 1;\n").unwrap();
    std::fs::write(path.join("NOTICE.txt"), b"stub notice\n").unwrap();
    path
}

/// The built `publish-bundle`, run as an operator runs it, over `data` with `--attributes column`.
fn publish(
    dir: &Path,
    data: &Path,
    column: &str,
    out_name: &str,
) -> (std::process::Output, PathBuf) {
    let style = dir.join("style.json");
    std::fs::write(&style, LITERAL_STYLE).unwrap();
    let out = dir.join(out_name);
    let output = Command::new(env!("CARGO_BIN_EXE_publish-bundle"))
        .env(
            spatial_kernel::permission::AUDIT_LOG_ENV,
            out.with_extension("audit.jsonl"),
        )
        .args([
            "--data",
            data.to_str().unwrap(),
            "--style",
            style.to_str().unwrap(),
        ])
        .args([
            "--viewer",
            viewer_dir(dir).to_str().unwrap(),
            "--out",
            out.to_str().unwrap(),
        ])
        .args(["--attributes", column])
        .args(["--viewer-program", "Spatial IDE bundle viewer"])
        .args([
            "--viewer-copyright",
            "Copyright (C) 2026 the Spatial IDE contributors",
        ])
        .args([
            "--viewer-license",
            "AGPL-3.0-or-later",
            "--viewer-notice",
            "NOTICE.txt",
        ])
        .args([
            "--corresponding-source-url",
            "https://example.invalid/spatial-ide",
        ])
        .args(["--approve", out_name])
        .output()
        .expect("run publish-bundle");
    (output, out)
}

/// WK-5. `publish-bundle --attributes d` is refused naming the recorded type and writes no bundle;
/// `--attributes k` publishes.
#[test]
fn publish_bundle_refuses_the_column_through_its_own_program() {
    let dir = scratch("wk-5");
    let data = dir.join("wide.parquet");
    let sha = write_fixture(&data);
    let (refused, bundle) = publish(&dir, &data, "d", "bundle-d");
    let words = format!(
        "{}{}",
        String::from_utf8_lossy(&refused.stdout),
        String::from_utf8_lossy(&refused.stderr)
    );
    assert!(
        !refused.status.success(),
        "the publish of d succeeded: {words}"
    );
    assert!(
        words.contains(WIDE),
        "the refusal does not name {WIDE}: {words}"
    );
    assert!(!bundle.exists(), "a bundle was written for d");
    let (published, bundle) = publish(&dir, &data, "k", "bundle-k");
    let words = format!(
        "{}{}",
        String::from_utf8_lossy(&published.stdout),
        String::from_utf8_lossy(&published.stderr)
    );
    assert!(
        published.status.success(),
        "the publish of k failed: {words}"
    );
    assert!(
        bundle.join(spatial_kernel::bundle::MANIFEST_PATH).exists(),
        "no manifest for k"
    );
    assert_eq!(sha256_file(&data), sha, "the fixture was changed");
}

/// WK-6. A `fillColor` match on `d` is refused by the style model, naming the recorded type.
#[test]
fn a_colour_by_match_on_it_is_refused() {
    let dir = scratch("wk-6");
    let path = dir.join("wide.parquet");
    let sha = write_fixture(&path);
    let host = new_host();
    let handle = open(&host, &path);
    let recorder = StepRecorder::new(dir.join("store"), host);
    let wire = json!({
        "skp": SKP_VERSION, "dataset": handle.as_str(),
        "intent": {"action": "style.set", "params": {"property": "fillColor", "value": {
            "match": {"column": "d", "cases": [{"when": "1", "then": "#ff0000"}],
                      "on_null": "#cccccc", "on_unmatched": "#999999"}}}}
    });
    let req: RecordStepRequest = serde_json::from_value(wire).expect("decodes as the request");
    let err = recorder
        .record_step(req)
        .expect_err("the match on d was recorded");
    assert_eq!(err.code, "skp.style_value_not_admitted", "{err:?}");
    assert_eq!(
        err.fields.get("property").map(String::as_str),
        Some("fillColor")
    );
    let detail = err.fields.get("detail").expect("a detail");
    assert!(
        detail.contains(WIDE),
        "the detail does not name {WIDE}: {detail:?}"
    );
    drop(recorder);
    assert_eq!(sha256_file(&path), sha, "the fixture was changed");
}
