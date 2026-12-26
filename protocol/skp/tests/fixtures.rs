// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! One canonical request and one canonical response per command, read by this crate's own test and
//! by the shell's TypeScript test (`frontends/shell/src/skp/__tests__/fixtures.test.ts`), so a
//! writer and a reader with separate tables cannot silently disagree about the wire shape — the
//! pattern `renderer/tests/data/manifest-key-sets.json` already establishes for ADR-017.
//!
//! Each fixture is checked two ways: it deserializes into the declared type, and re-serializing
//! that value reproduces the same JSON *value* (compared structurally, not byte-for-byte, since key
//! order is not semantically significant on this boundary — `deny_unknown_fields` is what makes the
//! key *set* significant).

use spatial_skp::v0::*;

fn fixture(name: &str) -> serde_json::Value {
    let path = format!("{}/tests/data/{name}.json", env!("CARGO_MANIFEST_DIR"));
    let raw = std::fs::read_to_string(&path).unwrap_or_else(|e| panic!("{path}: {e}"));
    serde_json::from_str(&raw).unwrap_or_else(|e| panic!("{path}: not valid JSON: {e}"))
}

/// Deserialize `name` as `T`, re-serialize, and assert the result matches the file structurally.
fn round_trip<T>(name: &str)
where
    T: serde::Serialize + serde::de::DeserializeOwned,
{
    let original = fixture(name);
    let parsed: T = serde_json::from_value(original.clone()).unwrap_or_else(|e| {
        panic!("{name}: fixture does not deserialize as the declared type: {e}")
    });
    let reserialized = serde_json::to_value(&parsed).unwrap();
    assert_eq!(
        reserialized, original,
        "{name}: round trip changed the JSON shape"
    );
}

#[test]
fn open_dataset_fixtures_round_trip() {
    round_trip::<OpenDatasetRequest>("v0-open_dataset-request");
    round_trip::<OpenDatasetResponse>("v0-open_dataset-response");
}

/// `skp/0.2`: `crs_assertion`/`identity` are present (never omitted) on every `open_dataset`
/// request, including the unremediated one above (both `null`) and this variant, which carries
/// both — exactly `filter`'s own `viewport_query_request_with_a_filter_round_trips` precedent.
#[test]
fn open_dataset_request_with_crs_assertion_and_identity_round_trips() {
    let v = fixture("v0-open_dataset-request-with-crs_assertion-and-identity");
    let parsed: OpenDatasetRequest = serde_json::from_value(v.clone())
        .unwrap_or_else(|e| panic!("fixture does not deserialize as OpenDatasetRequest: {e}"));
    let crs = parsed
        .crs_assertion
        .as_ref()
        .expect("this fixture's point is a present crs_assertion");
    assert_eq!(crs.identifier, "EPSG:2056");
    let identity = parsed
        .identity
        .as_ref()
        .expect("this fixture's point is a present identity");
    assert_eq!(identity.column, "parcel_key");
    assert_eq!(
        serde_json::to_value(&parsed).unwrap(),
        v,
        "round trip changed the JSON shape"
    );
}

/// **W-1** (`skp/0.16`, `text-id-opens-for-the-session-by-row-position`): the set-aside fixtures
/// round-trip, and an `open_dataset` request without `set_aside_file_id` is refused at deserialize,
/// because the member is required and carries no `#[serde(default)]`.
///
/// **A guard**, declared as such: the members and both fixtures land with the skeleton, so this
/// test is green there, and its proof is its mutation.
/// Mutation M-17: `#[serde(default)]` on `OpenDatasetRequest::set_aside_file_id`. Expected failure:
/// this test fails by name, at the request that lacks the member.
#[test]
fn an_open_dataset_request_without_set_aside_file_id_is_refused_and_the_set_aside_fixtures_round_trip(
) {
    round_trip::<OpenDatasetRequest>("v0-open_dataset-request-set-aside");
    round_trip::<DescribeResponse>("v0-describe-response-session-ordinal-set-aside");
    let request: OpenDatasetRequest =
        serde_json::from_value(fixture("v0-open_dataset-request-set-aside")).unwrap();
    assert!(
        request.set_aside_file_id,
        "this fixture's point is the choice, made"
    );
    let described: DescribeResponse =
        serde_json::from_value(fixture("v0-describe-response-session-ordinal-set-aside")).unwrap();
    assert_eq!(described.identity.set_aside_column.as_deref(), Some("id"));

    let mut without = fixture("v0-open_dataset-request-set-aside");
    without.as_object_mut().unwrap().remove("set_aside_file_id");
    assert!(
        serde_json::from_value::<OpenDatasetRequest>(without).is_err(),
        "a request that lacks `set_aside_file_id` must be refused at deserialize"
    );
}

/// **Known gap, not introduced by this piece.** `SKP-V0.md` §7.2 describes `bbox_crs`/`filter`'s
/// discipline as "the field carries no `#[serde(default)]`, so a request that omits the key
/// entirely is a deserialize failure" — but plain `Option<T>` struct fields are deserialized by
/// serde as `None` when their key is absent **regardless of `#[serde(default)]`'s presence or
/// absence**; there is no existing mechanism in this crate that makes an `Option<T>` field
/// wire-required (`Filter`'s own custom `Deserialize` validates *dialect*, not key presence, and
/// no field-presence check exists anywhere else in `v0::commands`). Confirmed against
/// `ViewportQueryRequest.filter` before writing this test, and reproduced here for the new
/// `crs_assertion`/`identity` fields, faithfully replicating (not inventing a fix for) the
/// existing mechanism per this piece's brief ("replicate the exact mechanism, do not invent a new
/// one"). Flagged for the custodian; a working "omitted key is refused" property, if wanted, is a
/// new mechanism applied uniformly to every optional field on the wire, not a P0 change.
#[test]
fn omitting_crs_assertion_or_identity_key_is_currently_tolerated_not_refused() {
    let v = serde_json::json!({
        "skp": SKP_VERSION,
        "path": "C:/data/parcels.parquet",
        "cancel_key": "open-1",
        "identity": null,
        "set_aside_file_id": false,
        // crs_assertion key omitted entirely
    });
    let parsed: OpenDatasetRequest = serde_json::from_value(v).expect(
        "documents current behavior: an omitted Option<T> key deserializes as None, not a failure",
    );
    assert!(parsed.crs_assertion.is_none());
}

#[test]
fn describe_fixtures_round_trip() {
    round_trip::<DescribeRequest>("v0-describe-request");
    round_trip::<DescribeResponse>("v0-describe-response");
}

/// SF10 (reviewer gate, admission-remediation cut): P0's own precedent
/// (`v0-error-identity_unusable-with-candidates`, a populated fixture beside a null one) applied
/// to `describe`'s `CrsInfo` — until this fixture, every describe fixture on both the Rust and
/// TypeScript sides carried `definition_provenance: null` and no test ever exercised a *populated*
/// caller-asserted shape (`source`, `asserted_by`, `asserted_at`, `definition_provenance` all
/// non-null together).
#[test]
fn describe_response_with_a_caller_asserted_crs_round_trips() {
    let v = fixture("v0-describe-response-caller-asserted");
    let parsed: DescribeResponse = serde_json::from_value(v.clone())
        .unwrap_or_else(|e| panic!("fixture does not deserialize as DescribeResponse: {e}"));
    assert_eq!(parsed.crs.source, "caller_asserted");
    assert_eq!(parsed.crs.asserted_by.as_deref(), Some("os-user chris"));
    assert_eq!(
        parsed.crs.asserted_at.as_deref(),
        Some("2026-08-18T00:00:00Z")
    );
    assert_eq!(
        parsed.crs.definition_provenance.as_deref(),
        Some("catalog:epsg-2056@sha256:254016888ff4")
    );
    assert_eq!(
        serde_json::to_value(&parsed).unwrap(),
        v,
        "round trip changed the JSON shape"
    );
}

/// **`skp/0.3`, Brief A P3** — boundary 9's four `describe` additions, exercised in their populated
/// shape on a session-tier dataset, the same precedent the caller-asserted fixture above set.
///
/// **And the A2 assertion in its wire form**: this response is the most generation-adjacent shape
/// the protocol has, and it carries no generation value anywhere. The session statement names the
/// tier without naming a number, because the number is kernel and client state.
/// Mutation: add a `dataset_session_generation` member to `IdentityInfo` and populate the
/// fixture. Expected failure:
/// `describe_response_for_a_session_ordinal_dataset_round_trips_and_carries_no_generation` fails
/// on its A2 sweep — which is the whole point of sweeping the serialized document.
#[test]
fn describe_response_for_a_session_ordinal_dataset_round_trips_and_carries_no_generation() {
    let v = fixture("v0-describe-response-session-ordinal");
    let parsed: DescribeResponse = serde_json::from_value(v.clone())
        .unwrap_or_else(|e| panic!("fixture does not deserialize as DescribeResponse: {e}"));
    assert_eq!(parsed.identity.class, "session-ordinal");
    assert_eq!(parsed.identity.source, "session-ordinal:file_row_number");
    assert_eq!(
        parsed.identity.uniqueness,
        "by-construction-within-generation"
    );
    // Never counted, so never claimed — `None` is the honest answer and not a gap.
    assert_eq!(parsed.identity.verified_rows, None);
    assert_eq!(parsed.identity.js_exact, None);
    assert!(parsed.identity.session_statement.is_some());
    assert_eq!(parsed.crs.provenance, "crs:format-default");
    assert_eq!(parsed.crs.axis_provenance, "axis:declared");
    assert!(parsed.crs.display_convention.is_some());
    assert_eq!(parsed.sanity.level, "metadata");

    // **A2, asserted on the wire rather than only in the kernel.** The whole serialized document is
    // searched, so a future field cannot slip a generation onto `describe` without failing here.
    //
    // The word itself is not banned and cannot be: ADR-016's §6 record value is literally
    // `by-construction-within-generation`, and it is a *label for a basis*, not a value. What A2
    // forbids is a generation **value** — so the assertion is that `dataset_session_generation`
    // appears nowhere and that every occurrence of the word is that one label.
    let text = serde_json::to_string(&parsed).unwrap();
    assert!(
        !text.contains("dataset_session_generation"),
        "no generation value or field may appear on the wire (Brief A boundary 9, A2): {text}"
    );
    assert_eq!(
        text.matches("generation").count(),
        text.matches("by-construction-within-generation").count(),
        "the only occurrence of the word on the wire is the what-was-checked record value, \
         which names a \
         basis and is not a value (A2): {text}"
    );
    // **A1**, in the same sweep: no snapshot claim in any string this response carries.
    assert!(
        !text.to_lowercase().contains("snapshot"),
        "no snapshot-consistency claim may appear in any wire string (A1): {text}"
    );
    assert_eq!(
        serde_json::to_value(&parsed).unwrap(),
        v,
        "round trip changed the JSON shape"
    );
}

/// **`skp/0.3`** — the two typed refusals boundary 9 names, plus the retyped internal-inconsistency
/// arm, each in its wire shape with its `detail` field populated.
/// Mutation: drop the `detail` field from `error_of`'s `SourceChanged` arm. Expected failure:
/// `the_new_typed_refusal_fixtures_round_trip_with_their_detail_fields` fails — a client that
/// must act on which component changed would have only prose.
#[test]
fn the_new_typed_refusal_fixtures_round_trip_with_their_detail_fields() {
    let changed = fixture("v0-error-source_changed");
    let parsed: SkpError = serde_json::from_value(changed.clone())
        .unwrap_or_else(|e| panic!("source_changed fixture does not deserialize: {e}"));
    assert_eq!(parsed.code, "engine.source_changed");
    // §4's adopted rule: the detail names every component that differed, not the first.
    assert_eq!(
        parsed.fields.get("detail").map(String::as_str),
        Some("{size, mtime, footer-length, footer-hash}")
    );
    // A1 again, on the refusal that is most tempting to phrase as a snapshot statement. The
    // previous form of this line was a tautology — it could not fail — and is replaced by the two
    // assertions that actually bite: the word appears only inside boundary 4's own denial, and the
    // affirmative phrasing appears nowhere.
    assert!(
        !parsed.message.contains("reads one snapshot"),
        "{}",
        parsed.message
    );
    assert!(parsed
        .message
        .contains("does not establish snapshot consistency"));
    assert_eq!(serde_json::to_value(&parsed).unwrap(), changed);

    for name in [
        "v0-error-identity_ordinal_partitioned_unsupported",
        "v0-error-internal_inconsistency",
    ] {
        let v = fixture(name);
        let parsed: SkpError = serde_json::from_value(v.clone())
            .unwrap_or_else(|e| panic!("{name} does not deserialize as SkpError: {e}"));
        assert!(
            parsed.code.starts_with("engine."),
            "{name}: {}",
            parsed.code
        );
        assert!(
            parsed.fields.contains_key("detail"),
            "{name} must carry a detail field"
        );
        assert_eq!(
            serde_json::to_value(&parsed).unwrap(),
            v,
            "{name} round trip changed the shape"
        );
    }
}

#[test]
fn viewport_query_fixtures_round_trip() {
    round_trip::<ViewportQueryRequest>("v0-viewport_query-request");
    round_trip::<ViewportQueryResponse>("v0-viewport_query-response");
}

/// `skp/0.1`: `filter` is present (never omitted) on every `viewport_query` request, including the
/// unfiltered one above (`"filter": null`) and this variant, which carries one.
#[test]
fn viewport_query_request_with_a_filter_round_trips() {
    let v = fixture("v0-viewport_query-request-with-filter");
    let parsed: ViewportQueryRequest = serde_json::from_value(v.clone())
        .unwrap_or_else(|e| panic!("fixture does not deserialize as ViewportQueryRequest: {e}"));
    let filter = parsed
        .filter
        .as_ref()
        .expect("this fixture's whole point is a present filter");
    assert_eq!(filter.predicate, "zone = 3 AND area > 100");
    assert_eq!(filter.dialect, "duckdb-expr/0");
    assert_eq!(
        serde_json::to_value(&parsed).unwrap(),
        v,
        "round trip changed the JSON shape"
    );
}

/// **P-2.** `columns`'s declared order survives the round trip byte for byte — this fixture's own
/// declared order (`["area", "zone"]`, X8: Amendment 5 row 5.6) differs from the file order any
/// fixture writes them in (`zone` then `area` — `engine/src/fixture.rs`'s own declared file order),
/// so a test that silently sorted or re-derived the list from the schema would not catch a
/// regression here. Mutation: `#[serde(rename = "projection")]` on the field. Expected failure: this
/// test fails to deserialize the fixture (the key `columns` disappears).
#[test]
fn viewport_query_request_with_columns_fixture_reads_in_declared_order() {
    let v = fixture("v0-viewport_query-request-with-columns");
    let parsed: ViewportQueryRequest = serde_json::from_value(v.clone())
        .unwrap_or_else(|e| panic!("fixture does not deserialize as ViewportQueryRequest: {e}"));
    assert_eq!(
        parsed.columns.as_deref(),
        Some(&["area".to_string(), "zone".to_string()][..])
    );
    assert_eq!(
        serde_json::to_value(&parsed).unwrap(),
        v,
        "round trip changed the JSON shape"
    );
}

/// **P1.** Every schema row of all five `describe` response fixtures carries `name_in_file`, as a
/// present key (`null` where the file's own name is the shown one), and each reply round-trips.
/// Mutation M4: `skip_serializing_if` on a `None` `name_in_file`. Expected failure: this test fails by
/// name; the rows' key would silently disappear.
///
/// RECORDED MUTATIONS, each applied alone to `03fff03f48519aad9e61b5af2eb1109f554d2a24`, this test run, the change reverted:
/// - M4 (`skip_serializing_if = "Option::is_none"` on `FieldInfo.name_in_file`): this test failed, `v0-describe-response: round trip changed the JSON shape`; so did six other round-trip tests of the describe fixtures.
#[test]
fn describe_fixtures_carry_name_in_file_on_every_schema_row() {
    for name in [
        "v0-describe-response",
        "v0-describe-response-caller-asserted",
        "v0-describe-response-session-ordinal",
        "v0-describe-response-session-ordinal-set-aside",
        "v0-describe-response-renamed-columns",
    ] {
        let v = fixture(name);
        let rows = v["schema"].as_array().unwrap();
        assert!(
            !rows.is_empty(),
            "{name}: fixture carries no schema rows to check"
        );
        for row in rows {
            assert!(
                row.as_object().unwrap().contains_key("name_in_file"),
                "{name}: schema row {row} is missing `name_in_file`"
            );
        }
        round_trip::<DescribeResponse>(name);
    }
}

/// **P-3.** Every schema row of every `describe` response fixture carries `projectable`.
/// Mutation: `skip_serializing_if` on a `false` `projectable`. Expected failure: this test fails by
/// name — a refused column's row would silently lose the key.
#[test]
fn describe_fixtures_carry_projectable_on_every_schema_row() {
    for name in [
        "v0-describe-response",
        "v0-describe-response-caller-asserted",
        "v0-describe-response-session-ordinal",
    ] {
        let v = fixture(name);
        let parsed: DescribeResponse = serde_json::from_value(v.clone())
            .unwrap_or_else(|e| panic!("{name} does not deserialize as DescribeResponse: {e}"));
        assert!(
            !parsed.schema.is_empty(),
            "{name}: fixture carries no schema rows to check"
        );
        for row in &parsed.schema {
            assert!(
                v["schema"]
                    .as_array()
                    .unwrap()
                    .iter()
                    .any(|r| r["name"] == row.name
                        && r.as_object().unwrap().contains_key("projectable")),
                "{name}: schema row `{}` is missing `projectable`",
                row.name
            );
        }
        assert_eq!(
            serde_json::to_value(&parsed).unwrap(),
            v,
            "{name}: round trip changed the JSON shape"
        );
    }
}

/// One error fixture per new `skp.projection_*` code (eight in all, §2.1; the eighth added by §10
/// Amendment 12, wave-2 A2-1's `skp.projection_column_name_not_addressable`, N-17) — each
/// deserializes as `SkpError` and round-trips byte-identically.
// RECORDED MUTATION: in `protocol/skp/src/v0/error.rs::SkpError`, add
// `#[serde(rename = "error_code")]` to `code`. Observed: this test fails by name --
// "v0-error-projection_empty_list does not deserialize as SkpError: unknown field `code`,
// expected one of `error_code`, `message`, `fields`" at `protocol/skp/tests/fixtures.rs:275`.
// Reverted.
#[test]
fn every_new_projection_error_fixture_round_trips() {
    for name in [
        "v0-error-projection_empty_list",
        "v0-error-projection_column_unknown",
        "v0-error-projection_type_not_admitted",
        "v0-error-projection_column_is_geometry",
        "v0-error-projection_column_is_identity",
        "v0-error-projection_column_duplicated",
        "v0-error-projection_too_many_columns",
        "v0-error-projection_column_name_not_addressable",
    ] {
        let v = fixture(name);
        let parsed: SkpError = serde_json::from_value(v.clone())
            .unwrap_or_else(|e| panic!("{name} does not deserialize as SkpError: {e}"));
        assert!(
            parsed.code.starts_with("skp.projection"),
            "{name}: {}",
            parsed.code
        );
        assert_eq!(
            serde_json::to_value(&parsed).unwrap(),
            v,
            "{name}: round trip changed the JSON shape"
        );
    }
}

#[test]
fn cancel_fixtures_round_trip() {
    round_trip::<CancelRequest>("v0-cancel-request");
    round_trip::<CancelResponse>("v0-cancel-response");
    round_trip::<CancelResponse>("v0-cancel-response-unknown");
    round_trip::<CancelResponse>("v0-cancel-response-already_terminal");
}

#[test]
fn close_dataset_fixtures_round_trip() {
    round_trip::<CloseDatasetRequest>("v0-close_dataset-request");
    round_trip::<CloseDatasetResponse>("v0-close_dataset-response");
}

#[test]
fn error_fixture_round_trips() {
    round_trip::<SkpError>("v0-error-example");
}

/// **P4** (`kernel/B2-1B-RECORDING-PREREGISTRATION.md` §4), `skp/0.12`: `record_step`'s two
/// request fixtures and its response fixture round trip in the shape of the file, and each of the
/// five new `skp.*` error fixtures is what the matching `SkpError` constructor produces, so a
/// message the shell shows and the file a client reads cannot drift apart.
///
/// Mutation: `#[serde(rename = "dataset_handle")]` on `RecordStepRequest::dataset`. Expected
/// failure: this test fails by name, at the first request fixture.
#[test]
fn record_step_fixtures_round_trip() {
    for name in [
        "v0-record_step-request-filter-apply",
        "v0-record_step-request-style-set",
    ] {
        round_trip::<RecordStepRequest>(name);
        assert_eq!(
            fixture(name).get("skp").and_then(|s| s.as_str()),
            Some(SKP_VERSION),
            "{name}: `skp` field does not match the crate's own SKP_VERSION"
        );
    }
    round_trip::<RecordStepResponse>("v0-record_step-response");

    for (name, built) in [
        (
            "v0-error-session_history_unwritable",
            SkpError::session_history_unwritable("the disk is full"),
        ),
        (
            "v0-error-session_history_full",
            SkpError::session_history_full(33_554_432),
        ),
        (
            "v0-error-session_history_stopped",
            SkpError::session_history_stopped(),
        ),
        (
            "v0-error-step_line_over_ceiling",
            SkpError::step_line_over_ceiling(262_145, 262_144),
        ),
        (
            "v0-error-style_value_not_admitted",
            SkpError::style_value_not_admitted("fillColor", "a colour is `#rrggbb` in lowercase"),
        ),
    ] {
        round_trip::<SkpError>(name);
        assert_eq!(
            serde_json::to_value(&built).unwrap(),
            fixture(name),
            "{name}: the constructor and the fixture differ"
        );
    }
}

/// **W-F1** (`kernel/B2-1C-SAVE-AND-REOPEN-PREREGISTRATION.md` Amendment 7, item 2 (b)), `skp/0.13`:
/// the `record_step` request that sets `fillColor` to a categorical match is read from the file's
/// own bytes and written back as the same bytes, the serializer's pretty form and one LF. The
/// match's cases keep their order.
///
/// Mutation: `on_unmatched` serialized under another name (`rename(serialize = "unmatched")` on
/// `ColourMatchSpec::on_unmatched`). Expected failure: this test fails at the byte comparison.
#[test]
fn the_record_step_fill_match_fixture_decodes_and_re_encodes_byte_for_byte() {
    let name = "v0-record_step-request-style-set-fill-match";
    let path = format!("{}/tests/data/{name}.json", env!("CARGO_MANIFEST_DIR"));
    let raw = std::fs::read_to_string(&path).unwrap_or_else(|e| panic!("{path}: {e}"));
    let req: RecordStepRequest =
        serde_json::from_str(&raw).unwrap_or_else(|e| panic!("{name}: does not decode: {e}"));
    assert_eq!(req.skp, SKP_VERSION, "{name}: the crate's own version");
    let StepIntent::StyleSet(StyleSetParams::FillColorMatch { value }) = &req.intent else {
        panic!("{name}: a match on fillColor decodes as the match variant");
    };
    let whens: Vec<&str> = value.spec.cases.iter().map(|c| c.when.as_str()).collect();
    assert_eq!(
        whens,
        ["civic", "park"],
        "{name}: the cases keep their order"
    );
    let again = serde_json::to_string_pretty(&req).unwrap() + "\n";
    assert_eq!(again, raw, "{name}: re-encoding changed the bytes");
}

/// `skp/0.13`, `save_project`: the two requests below and the response fixture round trip, a
/// request without `folder` or without the workspace's `filter` is refused (`null` is "none",
/// never an absent key), and each of the five new `skp.*` error fixtures is what the matching
/// `SkpError` constructor produces, so the text a client reads and the file cannot drift apart.
///
/// The requests are held here and not under `tests/data/`: the shell's `renderTruth.test.ts` reads
/// every `v0-<command>-request*.json` there and has no entry for this command yet.
///
/// Mutation: `#[serde(rename = "dataset_handle")]` on `SaveProjectRequest::dataset`. Expected
/// failure: this test fails by name, at the first request.
#[test]
fn save_project_requests_and_response_round_trip_and_its_codes_are_what_the_constructors_build() {
    let style = serde_json::json!({
        "style_version": 1,
        "layer": {
            "geometry": "polygon", "fill_color": {"literal": "#4285f4"},
            "fill_opacity": {"literal": 0.35}, "outline_color": {"literal": "#000000"},
            "outline_width": {"literal": 1.5}
        }
    });
    let view = serde_json::json!({
        "centre": ["4143d62040000000", "41324f8040000000"], "zoom": "c012000000000000"
    });
    let request =
        |folder: serde_json::Value, filter: serde_json::Value, clauses: serde_json::Value| {
            serde_json::json!({
                "skp": "skp/0.23", "dataset": "ds_00112233445566778899aabbccddeeff",
                "folder": folder,
                "workspace": {"filter": filter, "clauses": clauses, "style": style, "view": view}
            })
        };
    let filter = serde_json::json!({"predicate": "zone = 'civic'", "dialect": "duckdb-expr/0"});
    let clauses = serde_json::json!([{"text": "zone = 'civic'", "enabled": true}]);
    let first = request(serde_json::json!("C:/Projects/parcels"), filter, clauses);
    let later = request(
        serde_json::Value::Null,
        serde_json::Value::Null,
        serde_json::json!([]),
    );
    for (what, wire) in [("a first save", &first), ("a save with no folder", &later)] {
        let parsed: SaveProjectRequest = serde_json::from_value(wire.clone())
            .unwrap_or_else(|e| panic!("{what}: does not deserialize: {e}"));
        assert_eq!(&serde_json::to_value(&parsed).unwrap(), wire, "{what}");
        assert_eq!(parsed.skp, SKP_VERSION, "{what}");
    }
    round_trip::<SaveProjectResponse>("v0-save_project-response");

    let mut no_folder = first.clone();
    no_folder.as_object_mut().unwrap().remove("folder");
    assert!(serde_json::from_value::<SaveProjectRequest>(no_folder).is_err());
    let mut no_filter = first.clone();
    no_filter["workspace"]
        .as_object_mut()
        .unwrap()
        .remove("filter");
    assert!(serde_json::from_value::<SaveProjectRequest>(no_filter).is_err());

    for (name, built) in [
        (
            "v0-error-project_folder_not_given",
            SkpError::project_folder_not_given(),
        ),
        (
            "v0-error-project_folder_holds_project",
            SkpError::project_folder_holds_project("C:/Projects/parcels"),
        ),
        (
            "v0-error-project_file_unwritable",
            SkpError::project_file_unwritable(
                "the rename over project.spatial failed 5 times; the last error was: Access is denied.",
            ),
        ),
        (
            "v0-error-project_file_refused",
            SkpError::project_file_refused(
                "$.workspace.filter",
                "the filter is not what the enabled clauses combine to",
            ),
        ),
        (
            "v0-error-project_lineage_not_kept_by_this_version",
            SkpError::project_lineage_not_kept_by_this_version(),
        ),
    ] {
        round_trip::<SkpError>(name);
        assert_eq!(
            serde_json::to_value(&built).unwrap(),
            fixture(name),
            "{name}: the constructor and the fixture differ"
        );
    }
}

/// `skp/0.14`, `open_project`: the three requests below and the five reply fixtures round trip,
/// each spelling a lineage fact can take is the one SKP-V0.md section 12 gives, and each new
/// `skp.*` error fixture is what the matching `SkpError` constructor produces, so the text a client
/// reads and the file cannot drift apart. The constructors with no fixture of their own are checked
/// for their code and their fields.
///
/// The requests are held here and not under `tests/data/`, as `save_project`'s are: the shell's
/// `renderTruth.test.ts` reads every `v0-<command>-request*.json` there and has no entry for this
/// command yet.
///
/// Mutation: `#[serde(rename = "not-found")]` on `OpenProjectResponse::NotFound`. Expected failure:
/// this test fails by name, at `v0-open_project-response-not_found`.
#[test]
fn open_project_requests_and_replies_round_trip_and_its_codes_are_what_the_constructors_build() {
    use serde_json::{json, Value};
    let request = |answer: Value, relink: Value| {
        json!({"skp": "skp/0.23", "folder": "C:/Projects/parcels", "cancel_key": "reopen-1",
               "answer": answer, "relink": relink, "set_aside_file_id": false})
    };
    for (what, wire) in [
        ("a first call", request(Value::Null, Value::Null)),
        ("an answer", request(json!("copy"), Value::Null)),
        (
            "an answer and a re-link",
            request(json!("same"), json!("C:/data/parcels.parquet")),
        ),
    ] {
        let parsed: OpenProjectRequest = serde_json::from_value(wire.clone())
            .unwrap_or_else(|e| panic!("{what}: does not deserialize: {e}"));
        assert_eq!(&serde_json::to_value(&parsed).unwrap(), &wire, "{what}");
        assert_eq!(parsed.skp, SKP_VERSION, "{what}");
    }

    for name in [
        "v0-open_project-response-opened",
        "v0-open_project-opened-lineage",
        "v0-open_project-response-question",
        "v0-open_project-response-not_found",
        "v0-open_project-response-not_found-unrecorded",
    ] {
        round_trip::<OpenProjectResponse>(name);
    }
    let reply = |name: &str| serde_json::from_value::<OpenProjectResponse>(fixture(name)).unwrap();
    assert!(matches!(
        reply("v0-open_project-response-opened"),
        OpenProjectResponse::Opened(_)
    ));
    assert!(matches!(
        reply("v0-open_project-response-question"),
        OpenProjectResponse::Question(_)
    ));
    match reply("v0-open_project-response-not_found") {
        OpenProjectResponse::NotFound(n) => {
            assert_eq!(n.file_name.as_deref(), Some("parcels.parquet"))
        }
        other => panic!("not_found decoded as {other:?}"),
    }
    match reply("v0-open_project-response-not_found-unrecorded") {
        OpenProjectResponse::NotFound(n) => assert_eq!(n.file_name, None),
        other => panic!("not_found decoded as {other:?}"),
    }

    // Every spelling the two lineage facts take, in a reply built from the first fixture.
    let lineage = |folder_file: Value, previous_file: Value| {
        let mut v = fixture("v0-open_project-response-opened");
        v["opened"]["lineage"] =
            json!({"folder_file": folder_file, "previous_file": previous_file});
        v
    };
    let refusals = [
        json!({"reason": "over-bound", "line": 7, "limit": 4096}),
        json!({"reason": "over-bound", "line": null, "limit": 33554432}),
        json!({"reason": "damaged", "line": 3}),
        json!({"reason": "unreadable"}),
        json!({"reason": "through-link"}),
    ];
    let mut wires = Vec::new();
    for fact in [
        "absent",
        "not-read",
        "recorded",
        "recorded-with-lines-after",
        "not-the-recorded-one",
    ] {
        wires.push(lineage(json!(fact), Value::Null));
    }
    for fact in ["absent", "used", "not-the-recorded-one"] {
        wires.push(lineage(json!("absent"), json!(fact)));
    }
    for why in refusals {
        wires.push(lineage(
            json!({"refused": why.clone()}),
            json!({"refused": why}),
        ));
    }
    for wire in wires {
        let parsed: OpenProjectResponse = serde_json::from_value(wire.clone())
            .unwrap_or_else(|e| panic!("{wire}: does not deserialize: {e}"));
        assert_eq!(serde_json::to_value(&parsed).unwrap(), wire);
    }

    let project = "spatial://project/0123456789abcdef0123456789abcdef";
    let locator = "$.datasets[0].resource.locators[0].at";
    for (name, built) in [
        (
            "v0-error-project_file_unreadable",
            SkpError::project_file_unreadable(
                "The system cannot find the file specified. (os error 2)",
            ),
        ),
        (
            "v0-error-project_file_refused",
            SkpError::project_file_refused(
                "$.workspace.filter",
                "the filter is not what the enabled clauses combine to",
            ),
        ),
        (
            "v0-error-project_machine_record_refused",
            SkpError::project_machine_record_refused(
                "folders.json",
                "$ (line 1): a duplicate key `first`",
            ),
        ),
        (
            "v0-error-project_known_folders_full",
            SkpError::project_known_folders_full(project, 256),
        ),
        (
            "v0-error-project_open_elsewhere",
            SkpError::project_open_elsewhere(project),
        ),
        (
            "v0-error-project_machine_store_failed",
            SkpError::project_machine_store_failed("open.lock: Access is denied. (os error 5)"),
        ),
        (
            "v0-error-project_target_unresolvable",
            SkpError::project_target_segment_unresolvable(locator, "data"),
        ),
        (
            "v0-error-project_target_through_link",
            SkpError::project_target_through_link(locator, "data"),
        ),
        (
            "v0-error-project_target_wrong_kind",
            SkpError::project_target_not_a_regular_file(locator, "parcels.parquet"),
        ),
        (
            "v0-error-project_file_names_another_project",
            SkpError::project_file_names_another_project(
                project,
                "spatial://project/fedcba9876543210fedcba9876543210",
            ),
        ),
    ] {
        round_trip::<SkpError>(name);
        assert_eq!(
            serde_json::to_value(&built).unwrap(),
            fixture(name),
            "{name}: the constructor and the fixture differ"
        );
    }

    // The constructors with no fixture of their own: their code, and the names of their fields.
    for (built, code, fields) in [
        (
            SkpError::project_target_folder_unresolvable("C:/Projects/parcels"),
            "skp.project_target_unresolvable",
            vec!["folder"],
        ),
        (
            SkpError::project_target_not_canonical(locator),
            "skp.project_target_unresolvable",
            vec!["locator"],
        ),
        (
            SkpError::project_target_locator_folder_unresolvable(locator),
            "skp.project_target_unresolvable",
            vec!["locator"],
        ),
        (
            SkpError::project_target_path_not_unicode(),
            "skp.project_target_unresolvable",
            vec![],
        ),
        (
            SkpError::project_target_not_a_folder(locator, "data"),
            "skp.project_target_wrong_kind",
            vec!["expected", "locator", "segment"],
        ),
        (
            SkpError::cancel_key_in_use("reopen-1"),
            "skp.cancel_key_in_use",
            vec!["cancel_key"],
        ),
    ] {
        assert_eq!(built.code, code);
        assert_eq!(
            built.fields.keys().map(String::as_str).collect::<Vec<_>>(),
            fields
        );
    }
    assert_eq!(
        SkpError::project_target_not_a_folder(locator, "data").fields["expected"],
        "folder"
    );
    let in_use = SkpError::cancel_key_in_use("reopen-1").message;
    assert!(
        in_use.contains("`open_dataset`") && in_use.contains("`open_project`"),
        "the cancel key refusal names both calls: {in_use}"
    );
}

/// `skp/0.14`, `open_project`: the request's `answer` and the reply's lineage facts, `observed`
/// and `admission` words, `view` state and members are closed. An unknown `answer`, lineage fact,
/// `observed` word or `admission` word, and an absent `answer` or `relink` key, are each refused at
/// deserialize, with the other closed sets (SKP-V0.md section 4 item 13) beside them.
///
/// Mutation: `#[serde(other)]` on the folder-lineage enum. Expected failure: this test fails by
/// name, at the unknown folder-lineage fact.
#[test]
fn the_open_project_closed_sets_refuse_any_other_value() {
    use serde_json::{json, Value};
    let call = |answer: Value, relink: Value| {
        json!({"skp": "skp/0.23", "folder": "C:/Projects/parcels", "cancel_key": "reopen-1",
               "answer": answer, "relink": relink, "set_aside_file_id": false})
    };
    let bad_request = |wire: Value, what: &str| {
        assert!(
            serde_json::from_value::<OpenProjectRequest>(wire).is_err(),
            "{what}: must be refused at deserialize"
        );
    };
    for answer in [json!("ask"), json!("Copy"), json!(""), json!(1)] {
        bad_request(
            call(answer.clone(), Value::Null),
            &format!("answer {answer}"),
        );
    }
    bad_request(call(Value::Null, json!(1)), "a relink that is not text");
    for key in [
        "answer",
        "relink",
        "folder",
        "cancel_key",
        "set_aside_file_id",
    ] {
        let mut wire = call(Value::Null, Value::Null);
        wire.as_object_mut().unwrap().remove(key);
        bad_request(wire, &format!("a request without `{key}`"));
    }
    let mut extra = call(Value::Null, Value::Null);
    extra["extra"] = json!(true);
    bad_request(extra, "a request with an extra key");

    let base = fixture("v0-open_project-response-opened");
    let refused = |wire: Value, what: &str| {
        assert!(
            serde_json::from_value::<OpenProjectResponse>(wire).is_err(),
            "{what}: must be refused at deserialize"
        );
    };
    let set = |pointer: &str, value: Value| {
        let mut v = base.clone();
        *v.pointer_mut(pointer).unwrap() = value;
        v
    };
    let without = |parent: &str, key: &str| {
        let mut v = base.clone();
        v.pointer_mut(parent)
            .unwrap()
            .as_object_mut()
            .unwrap()
            .remove(key);
        v
    };
    let folder = "/opened/lineage/folder_file";
    let previous = "/opened/lineage/previous_file";
    for wire in ["mystery", "Absent", "recorded_with_lines_after", "used"] {
        refused(
            set(folder, json!(wire)),
            &format!("folder-lineage fact {wire}"),
        );
    }
    for wire in ["mystery", "not-read", "recorded"] {
        refused(
            set(previous, json!(wire)),
            &format!("previous-lineage fact {wire}"),
        );
    }
    refused(
        without("/opened/lineage", "previous_file"),
        "no previous_file key",
    );
    for why in [
        json!({"reason": "mystery"}),
        json!({"reason": "unreadable", "line": 1}),
        json!({"reason": "over-bound", "limit": 1}),
        json!({"reason": "damaged"}),
    ] {
        refused(
            set(folder, json!({"refused": why.clone()})),
            &format!("refusal {why}"),
        );
    }
    refused(
        set("/opened/check/observed", json!(["ctime"])),
        "an observed word",
    );
    refused(
        set("/opened/check/observed", json!(["Size"])),
        "an observed word in another case",
    );
    refused(
        set("/opened/check/admission", json!(["geometry"])),
        "an admission word",
    );
    refused(
        set("/opened/check/admission", json!(["size"])),
        "an observed word as an admission word",
    );
    refused(without("/opened", "view"), "no view");
    refused(
        set("/opened/view", json!({"state": "mystery"})),
        "a view state",
    );
    refused(
        set("/opened/view", json!({"state": "applies", "basis": "x"})),
        "a basis on an applying view",
    );
    refused(
        set("/opened/view", json!({"state": "saved-in-another-space"})),
        "no basis",
    );
    let mut extra = base.clone();
    extra["opened"]["path"] = json!("C:/data/parcels.parquet");
    refused(extra, "an extra member of opened");
    refused(json!({"question": {"kind": "ask"}}), "a question kind");
    refused(json!({"not_found": {}}), "not_found without file_name");
    refused(json!({"closed": {}}), "a member the reply does not have");
    refused(
        json!({"question": {"kind": "copy-or-same"}, "not_found": {"file_name": null}}),
        "two members",
    );
}

/// `skp/0.2`: `engine.identity_unusable` gains a `candidate_columns` field (NEXT-CUT.md P0) — the
/// file's 64-bit integer columns, schema order, comma-joined (`SkpError::fields` has no list shape
/// on the wire — `kernel/src/skp.rs::error_of`). `message` stays whatever `EngineError::Display`
/// already produced; the candidate list rides only in `fields`. From `skp/0.15` the list holds
/// every integer width admission takes (ADR-016, Note 2026-11-26); this fixture's list names one
/// column and is unchanged.
#[test]
fn identity_unusable_error_fixture_carries_candidate_columns() {
    let v = fixture("v0-error-identity_unusable-with-candidates");
    let parsed: SkpError = serde_json::from_value(v.clone())
        .unwrap_or_else(|e| panic!("fixture does not deserialize as SkpError: {e}"));
    assert_eq!(parsed.code, "engine.identity_unusable");
    assert_eq!(
        parsed.fields.get("candidate_columns").map(String::as_str),
        Some("parcel_key,tax_lot_number")
    );
    assert_eq!(
        serde_json::to_value(&parsed).unwrap(),
        v,
        "round trip changed the JSON shape"
    );
}

/// The refusal of a file with a column of its own named `file_row_number`
/// (`kernel/tests/own_row_number_column_skp.rs` holds this fixture to what the host answers): it
/// reads as a `SkpError`, round-trips, has exactly the four fields, and its `identity_source` is
/// the session value.
///
/// Mutation M19: the fixture's `identity_source` set to `file:id`. Expected failure: this test
/// fails at the `identity_source` assertion.
///
/// RECORDED MUTATIONS, each applied alone to `968a198b85414e9aaf5acd50b6bdd0935f3ece9a`, this test run, the change reverted:
/// M19: fails at the `identity_source` assertion, `file:id` for the session value.
#[test]
fn the_row_number_refusal_fixture_carries_the_session_value() {
    let v = fixture("v0-error-identity_unusable-own-row-number-column");
    let parsed: SkpError = serde_json::from_value(v.clone())
        .unwrap_or_else(|e| panic!("fixture does not deserialize as SkpError: {e}"));
    assert_eq!(parsed.code, "engine.identity_unusable");
    assert_eq!(
        parsed.fields.keys().map(String::as_str).collect::<Vec<_>>(),
        ["candidate_columns", "column", "detail", "identity_source"]
    );
    assert_eq!(
        parsed.fields.get("identity_source").map(String::as_str),
        Some("session-ordinal:file_row_number")
    );
    assert_eq!(
        serde_json::to_value(&parsed).unwrap(),
        v,
        "round trip changed the JSON shape"
    );
}

/// Every request fixture actually carries the version string a real host would check.
#[test]
fn every_request_fixture_carries_the_current_skp_version() {
    for name in [
        "v0-open_dataset-request",
        "v0-open_dataset-request-with-crs_assertion-and-identity",
        "v0-describe-request",
        "v0-viewport_query-request",
        "v0-viewport_query-request-with-filter",
        "v0-viewport_query-request-with-columns",
        "v0-cancel-request",
        "v0-close_dataset-request",
    ] {
        let v = fixture(name);
        assert_eq!(
            v.get("skp").and_then(|s| s.as_str()),
            Some(SKP_VERSION),
            "{name}: `skp` field does not match the crate's own SKP_VERSION"
        );
    }
}

/// `skp/0.4`, crs-unit-fact-and-bounds. `CrsUnit` is a closed, exhaustive four-value wire enum:
/// round trip every declared value, and refuse every string that is not one of the four
/// (`"Degree"` wrong case, `"degrees"` a plural, `"meter"` the US spelling, `""` empty).
///
/// Mutation: `#[serde(alias = "meter")]` on `Metre`. Expected failure: this test fails by name.
#[test]
fn crs_unit_serializes_to_its_four_declared_strings_and_refuses_any_other() {
    for (value, wire) in [
        (CrsUnit::Degree, "degree"),
        (CrsUnit::Metre, "metre"),
        (CrsUnit::Other, "other"),
        (CrsUnit::Unestablished, "unestablished"),
    ] {
        let serialized = serde_json::to_value(value).unwrap();
        assert_eq!(
            serialized,
            serde_json::json!(wire),
            "{wire}: serialized form"
        );
        let parsed: CrsUnit = serde_json::from_value(serde_json::json!(wire))
            .unwrap_or_else(|e| panic!("{wire}: does not deserialize: {e}"));
        assert_eq!(parsed, value, "{wire}: round trip");
    }
    for bad in ["Degree", "degrees", "meter", ""] {
        let result: Result<CrsUnit, _> = serde_json::from_value(serde_json::json!(bad));
        assert!(
            result.is_err(),
            "{bad:?} deserialized as a CrsUnit, but it is not one of the four declared strings"
        );
    }
}

/// `skp/0.23` (the unplaced rows, ADR-038; this test was `skp_version_is_skp_0_22` before it, for a date column,
/// `skp_version_is_skp_0_21` before that piece, for the other `geo` keys of a file,
/// `source.other_geo_keys`, and `skp_version_is_skp_0_20` before that piece,
/// for a column's own name in the file, `skp_version_is_skp_0_19` before that piece,
/// for a file's own `file_row_number` column, and `skp_version_is_skp_0_18` before that piece,
/// for the recovery offer, B2 piece 1c step 3: `list_recoverable`, `recover_session` and
/// `discard_recoverable`, and `skp_version_is_skp_0_17` before that piece,
/// `skp_version_is_skp_0_16` before `text-id-reopen-with-a-recorded-declaration` (ADR-016
/// Amendment 3, Decision 1), `skp_version_is_skp_0_15` before
/// `text-id-opens-for-the-session-by-row-position`, `skp_version_is_skp_0_14` before
/// `identity-declaration-route-for-session-tier`, `skp_version_is_skp_0_13` before `open_project`
/// (B2 piece 1c), `skp_version_is_skp_0_12` before piece 1c, `skp_version_is_skp_0_11` before
/// piece 1b and `skp_version_is_skp_0_10` before the lines cut, PL-5).
/// Mutation: the literal back to `"skp/0.22"`. Expected failure: this test fails by name.
#[test]
fn skp_version_is_skp_0_23() {
    assert_eq!(SKP_VERSION, "skp/0.23");
}

/// **W-R1** (`skp/0.17`, `text-id-reopen-with-a-recorded-declaration`; its literals move with each
/// version): both `engine.identity_unusable`
/// fixtures deserialize and carry `identity_source` (`file:id` for the file's own `id`, `mapped:id` for a
/// declared one, both naming the column `id`), the request fixtures are at `skp/0.23`, and the
/// conformance fixture for a future version names `skp/0.24`, which this host refuses with `skp/0.23`
/// as the version it speaks.
///
/// Mutation M-RD6: `mod.rs`'s literal stays `"skp/0.17"`. Expected failure: this test fails at the
/// first request fixture, where its `skp` of `skp/0.23` is compared with the literal.
#[test]
fn identity_unusable_fixtures_carry_identity_source_at_skp_0_17() {
    for (name, source) in [
        ("v0-error-identity_unusable-with-candidates", "file:id"),
        ("v0-error-identity_unusable-declared", "mapped:id"),
    ] {
        let v = fixture(name);
        let parsed: SkpError = serde_json::from_value(v.clone())
            .unwrap_or_else(|e| panic!("{name}: does not deserialize as SkpError: {e}"));
        assert_eq!(parsed.code, "engine.identity_unusable", "{name}");
        assert_eq!(parsed.fields.get("column").map(String::as_str), Some("id"));
        assert_eq!(
            parsed.fields.get("identity_source").map(String::as_str),
            Some(source),
            "{name}"
        );
        assert_eq!(
            serde_json::to_value(&parsed).unwrap(),
            v,
            "{name}: round trip changed the JSON shape"
        );
    }

    for name in [
        "v0-open_dataset-request",
        "v0-describe-request",
        "v0-viewport_query-request",
        "v0-cancel-request",
        "v0-close_dataset-request",
    ] {
        assert_eq!(fixture(name)["skp"], "skp/0.23", "{name} is at skp/0.23");
        assert_eq!(
            fixture(name)["skp"],
            SKP_VERSION,
            "{name} is at the literal"
        );
    }

    let path = format!(
        "{}/tests/conformance/fixtures/refusals-any-layer.json",
        env!("CARGO_MANIFEST_DIR")
    );
    let raw = std::fs::read_to_string(&path).unwrap_or_else(|e| panic!("{path}: {e}"));
    let rows: serde_json::Value = serde_json::from_str(&raw).expect("valid JSON");
    let row = rows
        .as_array()
        .expect("an array of rows")
        .iter()
        .find(|r| r["id"] == "any-version-skp_0_24")
        .expect("the future-version row is named for skp/0.24");
    assert_eq!(row["document"]["skp"], "skp/0.24");
    assert_eq!(row["expected_refusal_code"], "skp.version_unsupported");
    let refused = SkpError::version_unsupported("skp/0.24");
    assert_eq!(refused.code, "skp.version_unsupported");
    assert_eq!(
        refused.fields.get("supported").map(String::as_str),
        Some("skp/0.23")
    );
}

/// **MP-1, `skp/0.9`, ADR-034 Decision 3 (`engine/MULTIPOLYGON-MP1-PREREGISTRATION.md` §4, row
/// P-2).** `geometry.declared_types` is the file's declaration and nothing else: a populated list
/// keeps its order and case, an empty list `[]` round-trips as `[]`, and an absent key (`None`)
/// round-trips as `null`. The key is never omitted, so the two states stay distinct on the wire.
/// The committed fixtures carry the populated lists; the empty and null states are built from the
/// first fixture in place, since the key set is what `deny_unknown_fields` makes significant.
///
/// RECORDED MUTATION: on `GeometryInfo::declared_types`, `skip_serializing_if` a predicate that is
/// true for an empty list. The `[]` case then loses its key and this test fails by name.
///
/// Observed over `5c3a9e09` on the uncommitted tree of the wire commit:
/// `declared_types_keeps_a_populated_list_and_round_trips_empty_as_empty_and_absent_as_null`
/// FAILED with the mutation applied, then reverted.
#[test]
fn declared_types_keeps_a_populated_list_and_round_trips_empty_as_empty_and_absent_as_null() {
    let caller_asserted = fixture("v0-describe-response-caller-asserted");
    let parsed: DescribeResponse = serde_json::from_value(caller_asserted)
        .expect("the caller-asserted fixture deserializes as DescribeResponse");
    assert_eq!(
        parsed.geometry.declared_types,
        Some(vec!["polygon".to_string()]),
        "case as written is preserved"
    );

    let base = fixture("v0-describe-response");
    for (state, wire) in [
        ("an empty list", serde_json::json!([])),
        ("an absent key", serde_json::json!(null)),
    ] {
        let mut v = base.clone();
        v["geometry"]["declared_types"] = wire.clone();
        let parsed: DescribeResponse = serde_json::from_value(v)
            .unwrap_or_else(|e| panic!("{state}: does not deserialize as DescribeResponse: {e}"));
        assert_eq!(
            parsed.geometry.declared_types.is_none(),
            wire.is_null(),
            "{state}: the Rust value"
        );
        let out = serde_json::to_value(&parsed).unwrap();
        assert_eq!(
            out["geometry"].get("declared_types"),
            Some(&wire),
            "{state}: the key is present on the wire with its own value"
        );
    }
}

/// B-T8 (`FILTER-BIND-COERCIONS-PREREGISTRATION.md` §4). Mutation: FX-4's `reason` key renamed. It
/// fails by name.
#[test]
fn the_filter_type_not_admitted_error_fixture_round_trips() {
    let name = "v0-error-filter_type_not_admitted";
    let v = fixture(name);
    let parsed: SkpError = serde_json::from_value(v.clone())
        .unwrap_or_else(|e| panic!("{name} does not deserialize as SkpError: {e}"));
    assert_eq!(parsed.code, "skp.filter_type_not_admitted");
    let mut keys: Vec<&String> = parsed.fields.keys().collect();
    keys.sort();
    assert_eq!(
        keys,
        vec!["construct", "operand_types", "reason"],
        "{name}: exact key set"
    );
    assert_eq!(
        serde_json::to_value(&parsed).unwrap(),
        v,
        "{name}: round trip changed the JSON shape"
    );
}

/// `skp/0.5`, the advisory source-change watcher. `OpenDatasetResponse` gains `session`.
/// Mutation: omit `session` from `error_of`/`open_dataset`'s response construction. Expected
/// failure: this test fails to deserialize the fixture (`session` is a required member, not
/// `Option`).
#[test]
fn open_dataset_response_carries_a_session_reference() {
    let v = fixture("v0-open_dataset-response");
    let parsed: OpenDatasetResponse = serde_json::from_value(v.clone())
        .unwrap_or_else(|e| panic!("fixture does not deserialize as OpenDatasetResponse: {e}"));
    assert!(parsed.session.as_str().starts_with("sr_"));
    assert_eq!(parsed.session.as_str().len(), 3 + 32);
    assert_eq!(
        serde_json::to_value(&parsed).unwrap(),
        v,
        "round trip changed the JSON shape"
    );
}

/// `skp/0.5`. `coverage`, `checks` and `session_end` are three independent facts: none rewrites
/// another (addition 1). The session-ordinal fixture is populated with `coverage.state =
/// "watching"`, `checks.state = "degraded"` and a set `session_end` all at once, which is only
/// possible if the three are independent.
/// Mutation: merge `coverage` and `checks` into one field. Expected failure: this test fails to
/// deserialize the fixture, or its three independent assertions below fail.
#[test]
fn describe_carries_coverage_checks_and_session_end_as_independent_members() {
    let v = fixture("v0-describe-response-session-ordinal");
    let parsed: DescribeResponse = serde_json::from_value(v.clone())
        .unwrap_or_else(|e| panic!("fixture does not deserialize as DescribeResponse: {e}"));
    assert_eq!(parsed.coverage.state, CoverageState::Watching);
    assert_eq!(parsed.coverage.reason, None);
    assert_eq!(parsed.checks.state, ChecksState::Degraded);
    assert_eq!(parsed.checks.components, vec![CheckComponent::Mtime]);
    assert_eq!(parsed.session_end, Some(EndReason::ObservedChange));

    // The unpopulated shape, on the plain fixture: watching, full, no end.
    let plain = fixture("v0-describe-response");
    let parsed_plain: DescribeResponse = serde_json::from_value(plain.clone())
        .unwrap_or_else(|e| panic!("fixture does not deserialize as DescribeResponse: {e}"));
    assert_eq!(parsed_plain.coverage.state, CoverageState::Watching);
    assert!(parsed_plain.checks.components.is_empty());
    assert_eq!(parsed_plain.session_end, None);
    assert_eq!(
        serde_json::to_value(&parsed).unwrap(),
        v,
        "round trip changed the JSON shape"
    );
}

/// `skp/0.5`. `DatasetSessionEnded` is `deny_unknown_fields` with exactly two members.
/// Mutation: add a third member (e.g. `dataset`) to the type. Expected failure: this test fails to
/// deserialize the fixture — an added member is refused, never tolerated.
#[test]
fn the_session_ended_event_fixture_decodes_with_exactly_two_members() {
    let v = fixture("v0-dataset_session_ended-event");
    assert_eq!(
        v.get("event").and_then(|e| e.as_str()),
        Some(DATASET_SESSION_ENDED_EVENT)
    );
    let payload = v
        .get("payload")
        .cloned()
        .expect("fixture carries a payload member");
    let parsed: DatasetSessionEnded = serde_json::from_value(payload.clone())
        .unwrap_or_else(|e| panic!("payload does not deserialize as DatasetSessionEnded: {e}"));
    assert!(parsed.session.as_str().starts_with("sr_"));
    assert_eq!(parsed.reason, EndReason::ObservedChange);
    assert_eq!(
        serde_json::to_value(&parsed).unwrap(),
        payload,
        "round trip changed the JSON shape"
    );

    // A third member is refused, never tolerated (deny_unknown_fields).
    let mut mutated = payload;
    mutated
        .as_object_mut()
        .unwrap()
        .insert("dataset".into(), serde_json::json!("ds_x"));
    assert!(
        serde_json::from_value::<DatasetSessionEnded>(mutated).is_err(),
        "a third member on the event payload must be refused, not tolerated"
    );
}

/// **P-1** (`skp/0.18`, B2 piece 1c step 3, the recovery offer: SKP-V0 §13 to §15). The three
/// commands' requests and replies round-trip with every null member present, `cannot-be-offered`
/// carries its three reasons, a missing or an unknown member is refused at deserialize on each
/// type, and the four new codes are what their constructors build.
///
/// Mutation: `deny_unknown_fields` dropped on `RecoverSessionRequest`. Expected failure: this test
/// fails by name, at `recover_session request with an unknown member`.
#[test]
fn recovery_commands_round_trip_and_refuse_unknown_or_missing_members() {
    use serde_json::{json, Value};
    fn trips<T: serde::Serialize + serde::de::DeserializeOwned>(what: &str, wire: Value) {
        let parsed: T = serde_json::from_value(wire.clone())
            .unwrap_or_else(|e| panic!("{what}: does not deserialize: {e}"));
        assert_eq!(serde_json::to_value(&parsed).unwrap(), wire, "{what}");
    }
    fn refused<T: serde::de::DeserializeOwned>(what: &str, wire: Value) {
        let parsed = serde_json::from_value::<T>(wire);
        assert!(parsed.is_err(), "{what}: was accepted");
    }
    let (ds, sr) = (
        "ds_00112233445566778899aabbccddeeff",
        "sr_00112233445566778899aabbccddeeff",
    );
    let record = "unsaved-00112233445566778899aabbccddeeff";
    let skp = SKP_VERSION;

    for dataset in [Value::Null, json!(ds)] {
        let wire = json!({"skp": skp, "dataset": dataset});
        trips::<ListRecoverableRequest>("list_recoverable request", wire);
        let wire = json!({"skp": skp, "record": record, "cancel_key": "k", "dataset": dataset});
        trips::<RecoverSessionRequest>("recover_session request", wire);
    }
    trips::<DiscardRecoverableRequest>(
        "discard_recoverable request",
        json!({"skp": skp, "record": record}),
    );
    trips::<DiscardRecoverableResponse>("discard_recoverable reply", json!({}));

    let entry = |data: Value| {
        json!({"record": record, "file_name": "parcels.parquet",
               "last_step_at": "2026-11-28T10:00:00Z", "steps": 3, "data": data})
    };
    let cannot = |reason: &str| json!({"state": "cannot-be-offered", "reason": reason});
    let mut refused_entry = entry(cannot("locations-refused"));
    refused_entry["file_name"] = Value::Null;
    refused_entry["last_step_at"] = Value::Null;
    refused_entry["steps"] = json!(0);
    let listed = json!({"records": [
        entry(json!({"state": "found"})),
        entry(json!({"state": "not-found"})),
        entry(cannot("no-step")),
        entry(cannot("later-version")),
        refused_entry,
    ], "more": true});
    trips::<ListRecoverableResponse>("list_recoverable reply", listed);
    trips::<ListRecoverableResponse>("an empty list", json!({"records": [], "more": false}));
    let check = json!({"observed": ["size", "footer-hash"], "admission": ["crs"]});
    let steps = json!([
        {"action": "filter.apply", "params": {"filter": null}},
        {"action": "style.set", "params": {"property": "fillOpacity", "value": 0.5}}
    ]);
    trips::<RecoverSessionResponse>(
        "recover_session reply, opened",
        json!({"dataset": ds, "opened": {"session": sr, "check": check}, "steps": steps}),
    );
    trips::<RecoverSessionResponse>(
        "recover_session reply, not opened",
        json!({"dataset": ds, "opened": null, "steps": []}),
    );

    let bad = |wire: Value, key: &str, value: Value| {
        let mut wire = wire;
        wire[key] = value;
        wire
    };
    let list = json!({"skp": skp, "dataset": null});
    let recover = json!({"skp": skp, "record": record, "cancel_key": "k", "dataset": null});
    let discard = json!({"skp": skp, "record": record});
    refused::<ListRecoverableRequest>(
        "list_recoverable request with an unknown member",
        bad(list.clone(), "x", json!(1)),
    );
    refused::<ListRecoverableRequest>(
        "list_recoverable request without dataset",
        json!({"skp": skp}),
    );
    refused::<RecoverSessionRequest>(
        "recover_session request with an unknown member",
        bad(recover.clone(), "x", json!(1)),
    );
    refused::<RecoverSessionRequest>(
        "recover_session request without dataset",
        json!({"skp": skp, "record": record, "cancel_key": "k"}),
    );
    refused::<RecoverSessionRequest>(
        "recover_session request without cancel_key",
        json!({"skp": skp, "record": record, "dataset": null}),
    );
    refused::<DiscardRecoverableRequest>(
        "discard_recoverable request with an unknown member",
        bad(discard, "x", json!(1)),
    );
    refused::<DiscardRecoverableResponse>(
        "discard_recoverable reply with a member",
        json!({"x": 1}),
    );
    let reply = |data: Value| json!({"records": [entry(data)], "more": false});
    refused::<ListRecoverableResponse>("an unknown data state", reply(json!({"state": "changed"})));
    refused::<ListRecoverableResponse>(
        "cannot-be-offered without a reason",
        reply(json!({"state": "cannot-be-offered"})),
    );
    refused::<ListRecoverableResponse>("an unknown reason", reply(cannot("damaged")));
    refused::<ListRecoverableResponse>(
        "found with a member",
        reply(json!({"state": "found", "reason": "x"})),
    );
    refused::<ListRecoverableResponse>("a list without more", json!({"records": []}));
    let mut no_time = entry(json!({"state": "found"}));
    no_time.as_object_mut().unwrap().remove("last_step_at");
    refused::<ListRecoverableResponse>(
        "an entry without last_step_at",
        json!({"records": [no_time], "more": false}),
    );
    let opened = json!({"dataset": ds, "opened": {"session": sr, "check": check}, "steps": []});
    refused::<RecoverSessionResponse>(
        "a reply with an unknown member",
        bad(opened.clone(), "x", json!(1)),
    );
    refused::<RecoverSessionResponse>(
        "a reply without opened",
        json!({"dataset": ds, "steps": []}),
    );
    let mut inner = opened.clone();
    inner["opened"]["x"] = json!(1);
    refused::<RecoverSessionResponse>("opened with an unknown member", inner);

    let (locked, unknown) = (
        SkpError::recoverable_record_locked(record),
        SkpError::recoverable_record_unknown(record),
    );
    let refused_by = SkpError::recoverable_record_refused(record, "locations.json", "a rule");
    let elsewhere = SkpError::recoverable_record_not_for_this_open(record);
    for (built, code, fields) in [
        (locked, "skp.recoverable_record_locked", vec!["record"]),
        (unknown, "skp.recoverable_record_unknown", vec!["record"]),
        (
            refused_by,
            "skp.recoverable_record_refused",
            vec!["file", "record", "rule"],
        ),
        (
            elsewhere,
            "skp.recoverable_record_not_for_this_open",
            vec!["record"],
        ),
    ] {
        assert_eq!(built.code, code);
        let named: Vec<&str> = built.fields.keys().map(String::as_str).collect();
        assert_eq!(named, fields, "{code}");
        assert_eq!(built.fields["record"], record, "{code}");
        let wire = serde_json::to_value(&built).unwrap();
        let again: SkpError = serde_json::from_value(wire.clone()).unwrap();
        assert_eq!(serde_json::to_value(&again).unwrap(), wire, "{code}");
    }
}

/// **P1** of `TWO-GEO-KEYS-THAT-DIFFER-THE-APP-SAYS-SO-FULL-PREREGISTRATION.md` §4 (`skp/0.21`): every
/// `describe` response fixture holds `source.other_geo_keys` as a present key, the new fixture
/// `v0-describe-response-geo-keys-differ` carries the record with all seven names in their order and
/// round-trips, and a name outside the seven is refused at deserialize.
/// Mutation M14: `GeoKeyName` typed as `String` in `OtherGeoKeysInfo.differs_in`. Expected failure: this
/// test fails at the refusal of the unknown name.
#[test]
fn describe_fixtures_carry_other_geo_keys_and_an_unknown_name_is_refused() {
    for name in [
        "v0-describe-response",
        "v0-describe-response-caller-asserted",
        "v0-describe-response-session-ordinal",
        "v0-describe-response-session-ordinal-set-aside",
        "v0-describe-response-renamed-columns",
        "v0-describe-response-geo-keys-differ",
    ] {
        let v = fixture(name);
        assert!(
            v["source"]
                .as_object()
                .unwrap()
                .contains_key("other_geo_keys"),
            "{name}: `source` is missing `other_geo_keys`"
        );
        round_trip::<DescribeResponse>(name);
    }
    let v = fixture("v0-describe-response-geo-keys-differ");
    assert_eq!(
        v["source"]["other_geo_keys"]["differs_in"],
        serde_json::json!([
            "version",
            "primary_column",
            "encoding",
            "geometry_types",
            "crs",
            "covering",
            "bbox"
        ])
    );
    let mut unknown = v.clone();
    unknown["source"]["other_geo_keys"]["differs_in"] = serde_json::json!(["edges"]);
    assert!(
        serde_json::from_value::<DescribeResponse>(unknown).is_err(),
        "a name outside the seven deserialized"
    );
}

// Recorded mutations, observed at head d026bdbe9: mutation M14 (an unknown name accepted by GeoKeyName) and mutation M24
// (the member renamed in one fixture) fail describe_fixtures_carry_other_geo_keys_and_an_unknown_name_is_refused.
