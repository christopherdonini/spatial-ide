// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! `governance/forms/engine/V0-2-TWIN-A-FILES-OWN-ROW-NUMBER-COLUMN-IS-REFUSED-PREREGISTRATION.md`
//! §4, K1: the refusal of a file with a column of its own named `file_row_number` reaches the wire
//! as `engine.identity_unusable` with its three fields, through `SkpHost::open_dataset`, under the
//! literal this branch already has. The shared fixture is read from `protocol/skp/tests/data/`, so
//! the shell's test of the same fixture runs on what this host really answers.

use std::path::PathBuf;
use std::sync::Arc;

mod watch_support;

use spatial_engine::fixture::{write_hostile_names, HostileColumn};
use spatial_kernel::skp::{session_end_channel, SkpHost, StreamRegistry};
use spatial_kernel::Catalog;
use spatial_skp::v0::{
    DescribeRequest, IdentityDeclaration, OpenDatasetRequest, SkpError, SKP_VERSION,
};

fn dir() -> PathBuf {
    let d =
        PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("../target/fixtures/own-row-number-column");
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

fn open_req(
    path: &std::path::Path,
    cancel_key: &str,
    identity: Option<IdentityDeclaration>,
) -> OpenDatasetRequest {
    OpenDatasetRequest {
        skp: SKP_VERSION.to_string(),
        path: path.display().to_string(),
        cancel_key: cancel_key.to_string(),
        crs_assertion: None,
        identity,
    }
}

fn fixture_error(name: &str) -> SkpError {
    let path = PathBuf::from(env!("CARGO_MANIFEST_DIR"))
        .join("../protocol/skp/tests/data")
        .join(format!("{name}.json"));
    serde_json::from_str(&std::fs::read_to_string(&path).expect("read fixture"))
        .expect("the fixture reads as a SkpError")
}

/// **K1.** `file_row_number` and `parcel_key`, no `id`, through `SkpHost::open_dataset`: the
/// `SkpError` equals the shared fixture, member for member, and `parcel_key` declared opens as
/// `mapped:parcel_key`.
///
/// Mutation M11: the new arm of `Display` deleted. Expected failure: this test fails at the
/// equality, at `message`. Mutation M19: the fixture's `column` set to `id`. Expected failure: this
/// test fails at the same equality. Mutation M1: the check deleted. Expected failure: the open
/// succeeds and this test fails at its first expectation. Mutation M4: the check at the head, for
/// every open. Expected failure: this test fails at the declared open.
/// OBSERVED at 64f99626afe7d49ef1f9563d7383308d0d49f169, each applied alone, the tests run, the change reverted:
/// M1: fails at the first expectation, the open having succeeded. M4: fails at the declared open,
/// "the declared column passes its checks". M11 and M19: fail at the equality with the fixture.
#[test]
fn the_row_number_refusal_reaches_the_wire_as_the_fixture_and_a_declared_column_opens() {
    let path = dir().join("k1.parquet");
    write_hostile_names(
        &path,
        "file_row_number",
        &[HostileColumn {
            name: "parcel_key",
            int: true,
        }],
    );
    let host = host();
    let err = host
        .open_dataset(open_req(&path, "k1-plain", None))
        .expect_err("a file with its own `file_row_number` column is refused on the session tier");
    assert_eq!(
        err,
        fixture_error("v0-error-identity_unusable-own-row-number-column")
    );

    let opened = host
        .open_dataset(open_req(
            &path,
            "k1-declared",
            Some(IdentityDeclaration {
                column: "parcel_key".to_string(),
            }),
        ))
        .expect("the declared column passes its checks");
    let described = host
        .describe(DescribeRequest {
            skp: SKP_VERSION.to_string(),
            dataset: opened.dataset,
        })
        .expect("describe");
    assert_eq!(described.identity.source, "mapped:parcel_key");
}
