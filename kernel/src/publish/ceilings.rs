// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! The bundled viewer's declared ceilings, read by the publish preflight (**RELEASE-0.1 item
//! 3e**; **ADR-025**'s Decision, quoted in full: *"the ceilings' figures live in the viewer's own
//! declared constants (`renderer/bundle-viewer/src/render.ts`), read at preflight — never a second
//! copy that can drift."*).
//!
//! **Reconciliation with the ADR's own path (release-cut fix batch, SHOULD-FIX), stated rather
//! than silently diverged from:** the ADR's parenthetical names `render.ts` as where the figures
//! live; this piece makes `renderer/bundle-viewer/ceilings.json` the single AUTHORED statement
//! instead, with `render.ts`'s five `MAX_*` constants becoming re-exports of it (see that file's
//! own doc comment) — satisfying the ADR's actual constraint ("never a second copy that can
//! drift") more completely than its own literal path does, since a JSON value has no second reader
//! that could disagree with it the way a TS module importable in more than one shape might. The
//! ADR's own path reference is therefore stale; an appended note correcting it is owed on the
//! human's word (ADR-025 is Accepted — its Decision text is not this piece's to edit unilaterally).
//!
//! **ONE source, two readers.** `renderer/bundle-viewer/ceilings.json` is the single file both
//! this module (`include_str!`, compiled in) and `renderer/bundle-viewer/src/render.ts` (a JSON
//! import, re-exported as its five `MAX_*` constants) read. Neither side owns a second copy of
//! the five numbers — the pattern is [`crate::bundle`]'s CRS-catalog one
//! (`engine/src/crs_catalog.rs`'s `CATALOG_JSON` + its pinned-hash test), applied here to a
//! five-field object instead of an array of definitions.
//!
//! **Growing or changing this set is a reviewed change**, same as the CRS catalog: the pinned-hash
//! unit test below exists so an edit to `ceilings.json` cannot pass review silently.

use std::sync::OnceLock;

use serde_json::Value;
use spatial_engine::ViewportQuery;

use super::error::PublishError;

/// The ceilings file's raw text, compiled in at build time from the ONE source both readers share.
const CEILINGS_JSON: &str = include_str!("../../../renderer/bundle-viewer/ceilings.json");

/// The bundled viewer's declared ceilings — mirrors `renderer/bundle-viewer/src/render.ts`'s five
/// `MAX_*` constants exactly, because both are re-exports/parses of the same JSON file.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct ReaderCeilings {
    pub max_features: u64,
    pub max_partitions: u64,
    pub max_resident_bytes: u64,
    pub max_attribute_columns: u64,
    pub max_attribute_display_chars: u64,
}

/// **This panic is reachable from a live `spawn_blocking` task** (release-cut fix batch nit,
/// stated rather than silently assumed harmless): `reader_ceilings()` is called from inside
/// `preflight_pinless()` and `preflight()`, which the shell's `binding_publish_summary` and
/// `binding_publish_export` commands run on `spawn_blocking` (`commands.rs`) — a panic there does
/// not crash the process (tokio's `JoinHandle` catches it, and those commands already map a
/// panicked join to a plain error string), but it is a real panic
/// on a real request thread, not merely a theoretical build-time path. **In practice it can only
/// fire from a compiled-in constant that is malformed AT COMPILE TIME** (`CEILINGS_JSON` is
/// `include_str!`-ed, fixed for the life of the binary), so a shipped, already-built binary can
/// never newly trigger it at runtime from any caller input — the first `cargo test` or `cargo
/// build` after an edit to `ceilings.json` would already have panicked in CI, before anything
/// shipped. The comment below is this function's own build-time-defect framing; this note is what
/// that framing means for the callers that reach it through an async command.
fn field_u64(root: &Value, field: &'static str) -> u64 {
    root.get(field).and_then(Value::as_u64).unwrap_or_else(|| {
        panic!(
            "renderer/bundle-viewer/ceilings.json has no integer `{field}` -- this is a \
                 compiled-in constant, not caller input, so a missing/malformed field here is a \
                 build-time defect"
        )
    })
}

fn parse_ceilings() -> ReaderCeilings {
    let root: Value = serde_json::from_str(CEILINGS_JSON).unwrap_or_else(|e| {
        panic!(
            "renderer/bundle-viewer/ceilings.json failed to parse -- this is a compiled-in \
             constant, not caller input, so a parse failure here is a build-time defect: {e}"
        )
    });
    ReaderCeilings {
        max_features: field_u64(&root, "MAX_FEATURES"),
        max_partitions: field_u64(&root, "MAX_PARTITIONS"),
        max_resident_bytes: field_u64(&root, "MAX_RESIDENT_BYTES"),
        max_attribute_columns: field_u64(&root, "MAX_ATTRIBUTE_COLUMNS"),
        max_attribute_display_chars: field_u64(&root, "MAX_ATTRIBUTE_DISPLAY_CHARS"),
    }
}

static CEILINGS: OnceLock<ReaderCeilings> = OnceLock::new();

/// The bundled viewer's declared ceilings. Parsed once, on first use.
pub fn reader_ceilings() -> ReaderCeilings {
    *CEILINGS.get_or_init(parse_ceilings)
}

/// The alternative every reader-ceiling refusal names (the human's ruling on ADR-025, entry 53/B3:
/// "reading = refuse-at-preflight, typed, naming the viewport-bbox alternative").
pub(crate) const VIEWPORT_BBOX_ALTERNATIVE: &str =
    "publish the current-viewport bbox instead of the whole file (the viewer's ceilings apply to \
     what a bundle carries, not to what the source dataset holds)";

/// What preflight can predict against the reader's ceilings, checked against real values rather
/// than against a fixture-sized proxy (kept free of `Dataset`/`AdmittedProjection` so it can be
/// unit-tested at realistic ceiling values without writing a multi-million-row fixture to disk —
/// `kernel/tests/publish.rs` still exercises the real, wired-up `preflight()` end to end at every
/// existing (small, within-ceiling) fixture, which is what proves this function is actually
/// reached from there).
///
/// **What this cannot and does not check** (named, not silently absorbed — `docs/01` principle 8):
/// `MAX_PARTITIONS` and `MAX_RESIDENT_BYTES` are properties of the *emitted bundle*
/// (partition count, on-disk/resident size), neither of which preflight can predict before a
/// single partition is streamed and written — the write-time `MAX_PUBLISH_PARTITIONS` check
/// (`run_inner`, this module's parent) stands for partitions. **`MAX_RESIDENT_BYTES` is checked at
/// NO stage, ever** (RELEASE-0.1 Amendment 5, item 2) — a bundle under `MAX_FEATURES` but over the
/// 512 MiB resident ceiling still publishes unwarned and the viewer refuses it at load, exactly
/// Part H8b's shape, undischarged for this ceiling.
///
/// **What it is given for `MAX_FEATURES`** is [`predicted_features`]'s answer, not the file's row
/// count: the verified row count for a scope with no bbox (capped by its limit), and `None` for a
/// bbox scope, whose own row count nothing before the stream knows. It is also `None` when the
/// dataset's identity was opened `DeclaredNotVerified` (`engine/src/identity.rs`, the
/// `skip_uniqueness_check` route), which verifies no row count. A `None` is not a pass: for both
/// of those the same ceiling is enforced at write time by [`check_streamed_features`], which
/// refuses a stream that would carry more than `MAX_FEATURES` rows with
/// `PublishError::CeilingExceeded`, so on those routes a publish above the ceiling is refused
/// later, at write time, and not at preflight.
///
/// **The `MAX_ATTRIBUTE_COLUMNS` branch below is correctly implemented but unreachable end to end
/// in the real `preflight()` flow** (RELEASE-0.1 Amendment 5, item 2, and this module's own
/// pinned-value unit tests below prove the branch itself is correct in isolation): `preflight`
/// calls `ds.resolve_projection(&req.attributes)` — which admits via
/// `engine::attributes::admit_projection` — BEFORE this function ever runs, and
/// `engine/src/attributes.rs:70`'s own `MAX_PROJECTED_ATTRIBUTES = 32` (the SAME number as
/// `MAX_ATTRIBUTE_COLUMNS`) refuses an over-count request there first, as
/// `PublishError::CeilingExceeded { ceiling: "MAX_PROJECTED_ATTRIBUTES", .. }` — a different typed
/// variant than [`crate::publish::PublishError::ReaderCeilingExceeded`], and one whose `Display`
/// does not name the viewport-bbox alternative the human's ADR-025 ruling requires. Reconciling the
/// two ceilings (same number, two refusals, one alternative-naming and one not) is left as a named
/// residual, not fixed here.
pub(crate) fn check_reader_ceilings(
    predicted_features: Option<u64>,
    projected_attribute_columns: u64,
    ceilings: &ReaderCeilings,
) -> Result<(), PublishError> {
    if let Some(features) = predicted_features {
        if features > ceilings.max_features {
            return Err(PublishError::ReaderCeilingExceeded {
                ceiling: "MAX_FEATURES",
                limit: ceilings.max_features,
                predicted: features,
                alternative: VIEWPORT_BBOX_ALTERNATIVE,
            });
        }
    }
    if projected_attribute_columns > ceilings.max_attribute_columns {
        return Err(PublishError::ReaderCeilingExceeded {
            ceiling: "MAX_ATTRIBUTE_COLUMNS",
            limit: ceilings.max_attribute_columns,
            predicted: projected_attribute_columns,
            alternative: VIEWPORT_BBOX_ALTERNATIVE,
        });
    }
    Ok(())
}

/// The `MAX_FEATURES` prediction for one scope: what [`check_reader_ceilings`] is given.
///
/// `Some(min(verified_rows, limit))` when the query has no bbox (with no limit, the verified row
/// count itself), and `None` when it has a bbox or `verified_rows` is `None`. A bbox scope is not
/// predicted from the whole file, because a bundle of that scope carries the rows inside the box,
/// not the file's. The row filter never reaches this point: it is refused earlier in preflight.
/// Pure: it reads no dataset and no ceilings.
pub(crate) fn predicted_features(verified_rows: Option<u64>, query: &ViewportQuery) -> Option<u64> {
    if query.bbox.is_some() {
        return None;
    }
    verified_rows.map(|rows| query.limit.map_or(rows, |limit| rows.min(limit)))
}

/// The write-time `MAX_FEATURES` guard: refuses a partition that would bring the rows written to
/// more than the ceiling.
///
/// `rows_written` is the rows already in written partitions and `batch_rows` the rows of the one
/// about to be written. The refusal is `PublishError::CeilingExceeded` (ceiling `MAX_FEATURES`,
/// limit the ceiling, `saw` the total including this batch). The comparison is `>`, as the viewer's
/// own is, so a bundle of exactly `MAX_FEATURES` rows is not refused. Pure: the partition loop in
/// `run_inner` supplies the numbers and acts on the result.
pub(crate) fn check_streamed_features(
    rows_written: u64,
    batch_rows: u64,
    ceilings: &ReaderCeilings,
) -> Result<(), PublishError> {
    let saw = rows_written.saturating_add(batch_rows);
    if saw > ceilings.max_features {
        return Err(PublishError::CeilingExceeded {
            ceiling: "MAX_FEATURES",
            limit: ceilings.max_features,
            saw,
        });
    }
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    /// **Pinned, like the CRS catalog's `EPSG_2056_HASH`.** A change to `ceilings.json` must be a
    /// reviewed, conscious edit to this literal, not a silent drift between the two readers.
    #[test]
    fn ceilings_json_is_pinned_to_the_five_values_both_readers_share() {
        let c = reader_ceilings();
        assert_eq!(c.max_features, 2_000_000);
        assert_eq!(c.max_partitions, 100_000);
        assert_eq!(c.max_resident_bytes, 512 * 1024 * 1024);
        assert_eq!(c.max_attribute_columns, 32);
        assert_eq!(c.max_attribute_display_chars, 512);
    }

    /// **The actual pinned HASH (release-cut fix batch, MUST-FIX 9)** — the value-assertion test
    /// above pins the five parsed numbers but not the file's own BYTES; a whitespace/formatting-only
    /// edit to `ceilings.json` (or a byte reordering that happened to leave the five values
    /// unchanged) would pass it silently. This pins the raw text's own content hash, `engine/src/
    /// crs_catalog.rs`'s own `sha256_hex` reused directly (already a kernel dependency via
    /// `spatial_engine` — no new crate), the same "pinned-hash" claim the CRS catalog itself makes.
    const CEILINGS_JSON_HASH: &str =
        "fd746c843f22ad4257365f65342d34f180b14fc8afa6d3f6bb610a2bb985b493";

    #[test]
    fn ceilings_json_bytes_are_pinned_by_content_hash() {
        let hash = spatial_engine::crs_catalog::sha256_hex(CEILINGS_JSON);
        assert_eq!(
            hash, CEILINGS_JSON_HASH,
            "renderer/bundle-viewer/ceilings.json's bytes changed -- update CEILINGS_JSON_HASH \
             consciously, as a reviewed edit, same as the CRS catalog's own EPSG_2056_HASH"
        );
    }

    #[test]
    fn a_feature_count_at_or_below_the_ceiling_is_not_refused() {
        let c = reader_ceilings();
        assert!(check_reader_ceilings(Some(c.max_features), 1, &c).is_ok());
        assert!(
            check_reader_ceilings(None, 1, &c).is_ok(),
            "unpredictable feature count must not refuse"
        );
    }

    #[test]
    fn a_feature_count_above_the_ceiling_refuses_typed_and_names_the_viewport_bbox_alternative() {
        let c = reader_ceilings();
        match check_reader_ceilings(Some(c.max_features + 1), 1, &c) {
            Err(PublishError::ReaderCeilingExceeded {
                ceiling,
                limit,
                predicted,
                alternative,
            }) => {
                assert_eq!(ceiling, "MAX_FEATURES");
                assert_eq!(limit, c.max_features);
                assert_eq!(predicted, c.max_features + 1);
                assert!(
                    alternative.contains("viewport"),
                    "must name the viewport-bbox alternative"
                );
            }
            other => panic!("expected ReaderCeilingExceeded, got {other:?}"),
        }
    }

    #[test]
    fn an_attribute_column_count_above_the_ceiling_refuses_typed() {
        let c = reader_ceilings();
        match check_reader_ceilings(Some(0), c.max_attribute_columns + 1, &c) {
            Err(PublishError::ReaderCeilingExceeded { ceiling, .. }) => {
                assert_eq!(ceiling, "MAX_ATTRIBUTE_COLUMNS");
            }
            other => panic!("expected ReaderCeilingExceeded, got {other:?}"),
        }
    }

    #[test]
    fn an_attribute_column_count_at_the_ceiling_is_not_refused() {
        let c = reader_ceilings();
        assert!(check_reader_ceilings(Some(0), c.max_attribute_columns, &c).is_ok());
    }

    // ---- U-PRED: the prediction is the scope's own row count, or nothing ---------------------------

    fn a_bbox() -> spatial_engine::Bbox {
        spatial_engine::Bbox {
            xmin: 0.0,
            ymin: 0.0,
            xmax: 1.0,
            ymax: 1.0,
        }
    }

    /// **U-PRED, whole file:** the prediction is the file's verified row count.
    #[test]
    fn a_whole_file_scope_predicts_the_verified_row_count() {
        assert_eq!(
            predicted_features(Some(300), &ViewportQuery::all()),
            Some(300)
        );
    }

    /// **U-PRED, with a limit:** a limit below the count caps the prediction, and one above it
    /// leaves it unchanged.
    #[test]
    fn a_limit_caps_the_prediction_and_never_raises_it() {
        assert_eq!(
            predicted_features(Some(300), &ViewportQuery::all().with_limit(100)),
            Some(100)
        );
        assert_eq!(
            predicted_features(Some(300), &ViewportQuery::all().with_limit(1_000)),
            Some(300)
        );
    }

    /// **U-PRED, with a bbox:** the file's row count says nothing about the rows a bbox encloses, so
    /// a bbox scope predicts nothing, whatever the count and whatever the limit.
    ///
    /// RECORDED MUTATION: delete the `query.bbox.is_some()` early return from `predicted_features`.
    /// OBSERVED at 435be20a3b54a4a9580def1960c6f1d13070c9c0: this test fails by name, `left: Some(3300000)`, `right: None`.
    #[test]
    fn a_bbox_scope_predicts_nothing_over_a_verified_file() {
        let viewport = ViewportQuery::viewport(a_bbox(), "EPSG:2056");
        assert_eq!(predicted_features(Some(3_300_000), &viewport), None);
        assert_eq!(
            predicted_features(Some(3_300_000), &viewport.with_limit(10)),
            None
        );
    }

    /// **U-PRED, with `None`:** an unverified row count predicts nothing in any scope.
    #[test]
    fn an_unverified_row_count_predicts_nothing_in_any_scope() {
        assert_eq!(predicted_features(None, &ViewportQuery::all()), None);
        assert_eq!(
            predicted_features(None, &ViewportQuery::all().with_limit(5)),
            None
        );
        assert_eq!(
            predicted_features(None, &ViewportQuery::viewport(a_bbox(), "EPSG:2056")),
            None
        );
    }

    // ---- U-GUARD: the write-time guard refuses the batch that crosses the ceiling -------------------

    /// **U-GUARD, at the ceiling:** a batch that brings the total exactly to `MAX_FEATURES` is not
    /// refused. The viewer refuses above its ceiling, not at it.
    ///
    /// RECORDED MUTATION: change `>` to `>=` in `check_streamed_features`. OBSERVED at 435be20a3b54a4a9580def1960c6f1d13070c9c0: this
    /// test fails by name, at `check_streamed_features(0, c.max_features, &c).is_ok()`.
    #[test]
    fn a_batch_that_brings_the_total_to_the_ceiling_is_not_refused() {
        let c = reader_ceilings();
        assert!(check_streamed_features(0, c.max_features, &c).is_ok());
        assert!(check_streamed_features(c.max_features - 10, 10, &c).is_ok());
    }

    /// **U-GUARD, above the ceiling:** a batch that would bring the total one row above it is
    /// refused with `CeilingExceeded`, carrying the limit and the total the batch would have made.
    #[test]
    fn a_batch_that_would_cross_the_ceiling_is_refused_with_the_total_it_would_make() {
        let c = reader_ceilings();
        for (written, batch) in [(c.max_features - 10, 11), (c.max_features, 1)] {
            match check_streamed_features(written, batch, &c) {
                Err(PublishError::CeilingExceeded {
                    ceiling,
                    limit,
                    saw,
                }) => {
                    assert_eq!(ceiling, "MAX_FEATURES");
                    assert_eq!(limit, c.max_features);
                    assert_eq!(saw, c.max_features + 1);
                }
                other => panic!("expected CeilingExceeded for ({written}, {batch}), got {other:?}"),
            }
        }
    }
}
