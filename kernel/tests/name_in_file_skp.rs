// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! `governance/forms/engine/THE-FILES-OWN-NAME-BESIDE-THE-SHOWN-ONE-FULL-PREREGISTRATION.md` §4, K1 and
//! K2: `describe` carries, on every row of `schema`, the member `name_in_file`, through
//! `SkpHost::open_dataset` and `SkpHost::describe`. The shared fixture is read from
//! `protocol/skp/tests/data/`, so the shell's tests of the same fixture run on what this host really
//! answers. The seam file is written by `spatial_engine::fixture::write_names_seam_file`.

use std::path::PathBuf;
use std::sync::Arc;

mod watch_support;

use spatial_engine::fixture::{write_geoparquet, write_names_seam_file, FixtureSpec};
use spatial_kernel::skp::{session_end_channel, SkpHost, StreamRegistry};
use spatial_kernel::Catalog;
use spatial_skp::v0::{
    DescribeRequest, DescribeResponse, Filter, OpenDatasetRequest, ViewportQueryRequest,
    FILTER_DIALECT_DUCKDB_EXPR_0, SKP_VERSION,
};

fn dir() -> PathBuf {
    let d = PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("../target/fixtures/name-in-file");
    std::fs::create_dir_all(&d).expect("fixture dir");
    d
}

fn open_and_describe(path: &std::path::Path, cancel_key: &str) -> DescribeResponse {
    let host = SkpHost::new(
        Arc::new(Catalog::new()),
        StreamRegistry::new(),
        watch_support::no_watch_arm(),
        session_end_channel().0,
    );
    let opened = host
        .open_dataset(OpenDatasetRequest {
            skp: SKP_VERSION.to_string(),
            path: path.display().to_string(),
            cancel_key: cancel_key.to_string(),
            crs_assertion: None,
            identity: None,
            set_aside_file_id: false,
        })
        .unwrap_or_else(|e| panic!("{cancel_key}: the open succeeds: {e:?}"));
    host.describe(DescribeRequest {
        skp: SKP_VERSION.to_string(),
        dataset: opened.dataset,
    })
    .expect("describe")
}

/// **K1.** The seam file (`id`, `geometry`, `name`, `name`, `name_1`, an empty name, `cell`, `CELL`,
/// `s`, `S`), opened and described through the host: the `schema` serialized equals the `schema` of
/// `v0-describe-response-renamed-columns.json`, row for row and member for member. This compares
/// `schema` alone; the fixture's other blocks are copied from `v0-describe-response.json`.
///
/// Mutation M5: `describe_dataset` always gives `None`. Expected failure: this test fails at the
/// equality with the fixture's schema.
///
/// RECORDED MUTATIONS, each applied alone to `03fff03f48519aad9e61b5af2eb1109f554d2a24`, this test run, the change reverted:
/// - M1 (every column carries its own name), M2, M3, M4 (`skip_serializing_if = "Option::is_none"` on `FieldInfo.name_in_file`) and M5 (`describe_dataset` sets `name_in_file: None`): this test failed under each, `the host's schema is the fixture's`.
#[test]
fn describe_of_the_seam_file_answers_the_wire_fixtures_schema() {
    let path = dir().join("seam.parquet");
    write_names_seam_file(&path);
    let described = open_and_describe(&path, "k1-seam");
    let answered = serde_json::to_value(&described.schema).expect("the schema serializes");
    let fixture_path = PathBuf::from(env!("CARGO_MANIFEST_DIR"))
        .join("../protocol/skp/tests/data/v0-describe-response-renamed-columns.json");
    let fixture: serde_json::Value =
        serde_json::from_str(&std::fs::read_to_string(&fixture_path).expect("read the fixture"))
            .expect("the fixture is JSON");
    assert_eq!(
        answered, fixture["schema"],
        "the host's schema is the fixture's"
    );
}

/// **K2.** An ordinary file: every row of `schema` has the key `name_in_file`, present in the
/// serialized JSON and `null`.
///
/// Mutation M4: the key is skipped when null (`skip_serializing_if`). Expected failure: this test
/// fails at the presence of the key.
///
/// RECORDED MUTATIONS, each applied alone to `03fff03f48519aad9e61b5af2eb1109f554d2a24`, this test run, the change reverted:
/// - M1 (every column carries its own name) and M4: this test failed under each; under M1 a row carried a member, under M4 the key was absent.
#[test]
fn describe_of_an_ordinary_file_has_the_key_as_null_on_every_row() {
    let path = dir().join("ordinary.parquet");
    write_geoparquet(
        &path,
        &FixtureSpec {
            features: 20,
            avg_vertices: 6,
            hole_every: 0,
            ..Default::default()
        },
    )
    .expect("write the fixture");
    let described = open_and_describe(&path, "k2-ordinary");
    let json = serde_json::to_value(&described).expect("the reply serializes");
    let rows = json["schema"].as_array().expect("schema is a list");
    assert!(!rows.is_empty(), "the file has columns");
    for row in rows {
        let object = row.as_object().expect("a row is an object");
        assert!(
            object.contains_key("name_in_file"),
            "{row}: the key is present"
        );
        assert!(object["name_in_file"].is_null(), "{row}: and null");
    }
}

/// **K1 of `governance/forms/engine/A-CONDITION-IN-THE-FILES-OWN-SPELLING-FULL-PREREGISTRATION.md`.** The
/// seam file, opened through the host, and a viewport query whose condition names `CELL`, the name the
/// file holds for the column read as `CELL_1`: the reply is the error with code
/// `skp.filter_unknown_column`, the ruled message for one column, and `column` as its only field.
///
/// Mutation M6: `read_under` sent as a second field. Also M1.
///
/// RECORDED MUTATIONS of `a_condition_in_the_files_own_spelling_is_refused_on_the_wire_with_the_shown_name`, each applied alone to `c7d5371bb099e84ed32252eaf8ad985544647437`, the named tests run, the change reverted:
/// - M1: this test failed at the message, left `refused: `CELL` is not a column this dataset carries`.
/// - M6 (`read_under` sent as a second field `read_under`): this test failed, `assertion `left == right` failed: `column` is the only field`, left `["column", "read_under"]`, right `["column"]`.
#[test]
fn a_condition_in_the_files_own_spelling_is_refused_on_the_wire_with_the_shown_name() {
    let path = dir().join("seam-own-spelling.parquet");
    write_names_seam_file(&path);
    let host = SkpHost::new(
        Arc::new(Catalog::new()),
        StreamRegistry::new(),
        watch_support::no_watch_arm(),
        session_end_channel().0,
    );
    let opened = host
        .open_dataset(OpenDatasetRequest {
            skp: SKP_VERSION.to_string(),
            path: path.display().to_string(),
            cancel_key: "k1-own-spelling".to_string(),
            crs_assertion: None,
            identity: None,
            set_aside_file_id: false,
        })
        .expect("the seam file opens");
    let err = host
        .viewport_query(ViewportQueryRequest {
            skp: SKP_VERSION.to_string(),
            dataset: opened.dataset,
            bbox: None,
            bbox_crs: None,
            limit: None,
            filter: Some(
                Filter::new("CELL = 1", FILTER_DIALECT_DUCKDB_EXPR_0).expect("the wire dialect"),
            ),
            columns: None,
            unplaced_rows: false,
        })
        .expect_err("a condition in the file's own spelling is refused");
    assert_eq!(err.code, "skp.filter_unknown_column");
    assert_eq!(err.message, "refused: the file holds `{typed}`, but that column is read under the name `{shown}`, so a condition that names `{typed}` does not read it".replace("{typed}", "CELL").replace("{shown}", "CELL_1"));
    assert_eq!(
        err.fields.keys().map(String::as_str).collect::<Vec<_>>(),
        vec!["column"],
        "`column` is the only field"
    );
    assert_eq!(err.fields["column"], "CELL");
}
