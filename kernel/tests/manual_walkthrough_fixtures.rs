// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! **Generates the real GeoParquet files `frontends/shell/MANUAL-WALKTHROUGH.md` names.**
//!
//! `frontends/shell` cut 1 has no desktop UI automation (tauri-driver/WebDriver): the file picker
//! is a native OS dialog living outside the WebView2 DOM, which WebDriver cannot click into, and
//! standing up that infrastructure before this cut has a real user is deferred (see the
//! walkthrough doc's own header). The two acceptance-list items that need an actual click-through
//! — the happy path and a refusing file's typed refusal — are verified by a human operator running
//! the numbered steps in that doc instead. These tests exist so the exact files that doc points at
//! are reproducible from the generator, not hand-crafted and forgotten (the same "generator
//! committed, file not" discipline every other fixture in this repository already follows).
//!
//! Run explicitly, not part of the default suite: `cargo test -p spatial-kernel --test
//! manual_walkthrough_fixtures -- --ignored --nocapture`.

use std::path::PathBuf;

use arrow::array::Array;
use spatial_engine::fixture::{
    write_geoparquet, AttributeMode, CrsMode, FixtureSpec, IdentityMode,
};
use spatial_engine::fixture::{E_LO, N_LO};

fn dir() -> PathBuf {
    let d = PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("../target/fixtures/manual-walkthrough");
    std::fs::create_dir_all(&d).expect("fixture dir");
    d
}

/// The happy-path fixture: `docs/07`'s own "100k" figure, an ordinary admitted file in every
/// respect (declared LV95 CRS, a unique native `id` column, a covering bbox for the viewport
/// filter) — nothing about it should ever surface a refusal.
///
/// `avg_vertices: 18`, not the `24` this spec originally carried. The 2026-08-13 instrumented
/// session (entry 0, `DECISIONS-PENDING.md`) diagnosed the `24` spec's real ring-vertex total as
/// over the shell's declared `MAX_RESIDENT_VERTICES = 2_000_000` ceiling, by construction — so the
/// happy path tripped a designed ceiling refusal on every first load instead of demonstrating one.
/// `18` is the option-(a) fix: the closest integer `avg_vertices` (`19` measures over) that keeps
/// this fixture's true total under the hard-asserted bound below, at the same `features: 100_000`
/// `docs/07` and the walkthrough/E2E both name — the row count is load-bearing and is not tuned.
#[test]
#[ignore = "generates a real file for the manual walkthrough; not part of the default suite"]
fn generate_the_100k_happy_path_fixture() {
    let path = dir().join("100k-happy-path.parquet");
    let facts = write_geoparquet(
        &path,
        &FixtureSpec {
            features: 100_000,
            avg_vertices: 18,
            hole_every: 7,
            ..Default::default()
        },
    )
    .expect("write the 100k happy-path fixture");
    println!(
        "wrote {} ({} features, {} vertices, {} bytes)",
        path.display(),
        facts.features,
        facts.vertices,
        facts.bytes
    );
    // Hard-asserted, not merely commented: the shell's declared MAX_RESIDENT_VERTICES ceiling is
    // 2_000_000 (frontends/shell/src/canvas/limits.ts). 1_950_000 leaves a 50k safety margin below
    // it, so a future generator edit that drifts this fixture's true total back toward — or over —
    // the ceiling fails *this* test with a clear cause, instead of silently re-breaking the
    // walkthrough's happy path the way the 2026-08-13 diagnosis found it broken (entry 0,
    // `DECISIONS-PENDING.md`: the `24`-spec fixture's TRUE total is 2,508,699 vertices, 25.4% over
    // the ceiling -- the same spec `generate_the_over_ceiling_refusing_fixture` below now measures
    // directly, the one and only metric that number ever named. A separate, smaller figure --
    // 2,012,436 -- circulated in early diagnosis (and an earlier version of this comment) as if it
    // were a second measurement of this fixture's total; the run ledger
    // (`e2e/out/regression-render-trace-1786582131720.json`) resolved it as a TRUNCATED PARTIAL SUM
    // captured at the shell's own refusal moment on a since-cancelled stream (1,961,249 already
    // resident + 51,187 attempted in the batch that tripped the ceiling), never a file total. This
    // 50k margin is real, but the true headroom below the ceiling this `18`-spec fixture actually
    // carries is 114,870 vertices (5.7%, measured at 1,885,130) -- thin enough that raising
    // `avg_vertices` again without re-running this assert re-ships the exact defect entry 0 found.
    assert!(
        facts.vertices <= 1_950_000,
        "happy-path fixture must stay under the shell's 2_000_000 MAX_RESIDENT_VERTICES ceiling \
         with a 50k safety margin (got {} vertices) — see the 2026-08-13 entry-0 diagnosis in \
         DECISIONS-PENDING.md",
        facts.vertices
    );
}

/// The deliberate over-ceiling acceptance fixture, per the human's 2026-08-13 entry-0 decision
/// (option (a), `DECISIONS-PENDING.md`): the declared-ceiling refusal is designed behavior
/// (`limits.ts`: refuse, never silently evict), not a bug, and it deserves its own acceptance step
/// rather than photobombing the happy path above.
///
/// **Exactly the old happy-path spec** (`features: 100_000, avg_vertices: 24, hole_every: 7`) —
/// its true total is deliberately kept rather than tuned further over: it is a realistic shape of
/// the failure, most features admitted and rendering before the refusal fires part-way through the
/// stream, the same "batches render, pixels look right until the refusal" symptom the 2026-08-13
/// diagnosis found. This spec's true total is 2,508,699 vertices — 25.4% over the 2_000_000
/// ceiling, the one and only metric that number ever named (client-decoded vertex count and this
/// generator's own `facts.vertices` agree bit-identically — `decodeBatch` sums ring points with no
/// closure dedup, so there is no separate "writer" vs. "client" figure to reconcile here). An
/// earlier diagnosis conflated this true total with 2,012,436 — a *different* number, a truncated
/// partial sum this exact spec's own stream carried at the moment the shell's ceiling refused and
/// cancelled it (1,961,249 already resident + 51,187 attempted in the refusing batch), read back
/// from the run ledger (`e2e/out/regression-render-trace-1786582131720.json`) and confirmed against
/// this test's own printed facts line — not a second measurement of the file's total, and not
/// generator drift. At this fixture's true total, the shell's own D2 acceptance step refuses at
/// 78,191 of 100,000 features delivered (78.19%) before the ceiling trips. The hard assert below is
/// what this fixture's acceptance role actually depends on.
/// Rider 1 of that decision requires the refusal be unmissable — a persistent rendered/total
/// status, not just a dismissible banner — which this fixture is what the walkthrough/E2E
/// acceptance step for that requirement opens.
#[test]
#[ignore = "generates a real file for the manual walkthrough; not part of the default suite"]
fn generate_the_over_ceiling_refusing_fixture() {
    let path = dir().join("over-ceiling-refused.parquet");
    let facts = write_geoparquet(
        &path,
        &FixtureSpec {
            features: 100_000,
            avg_vertices: 24,
            hole_every: 7,
            ..Default::default()
        },
    )
    .expect("write the over-ceiling refusing fixture");
    println!(
        "wrote {} ({} features, {} vertices, {} bytes)",
        path.display(),
        facts.features,
        facts.vertices,
        facts.bytes
    );
    // Hard-asserted: this fixture only does its job — exercising the declared-ceiling refusal —
    // if its true total is actually over the shell's 2_000_000 MAX_RESIDENT_VERTICES ceiling.
    assert!(
        facts.vertices > 2_000_000,
        "over-ceiling fixture must exceed the shell's 2_000_000 MAX_RESIDENT_VERTICES ceiling to \
         exercise the refusal it exists for (got {} vertices)",
        facts.vertices
    );
}

/// The "no CRS" refusing file the walkthrough's refusal step opens: GeoParquet's `crs` key is
/// explicitly `null` (`CrsMode::ExplicitNull`) — the spec's own "no CRS" declaration, refused
/// (`EngineError::CrsUndeclared`, SKP code `engine.crs_undeclared`) unless the caller asserts
/// (`engine/ADMISSION-PREREGISTRATION.md` §4 row F-3; §2b R-C3, "unchanged from today").
///
/// **Re-aimed, not merely fixed.** This generator used to write `CrsMode::AbsentKey`. Since Brief
/// A's P1/P2 (merged in PR #44) an *absent* `crs` key is GeoParquet's own OGC:CRS84 format default
/// (§2b R-C2; `engine/src/fixture.rs`'s own `CrsMode::AbsentKey` doc comment), which this file's
/// metre-domain coordinates would now *contradict* rather than declare nothing —
/// `EngineError::FormatDefaultContradicted`, SKP code `engine.format_default_contradicted` (§4 row
/// F-2), a different refusal than the one this walkthrough step and `regression.mjs`'s `B2'/B3'`
/// exist to exercise. Moving to `CrsMode::ExplicitNull` (same filename, so the walkthrough's copy
/// line and the B2/B3 steps keep pointing at this file) keeps it producing the refusal they were
/// written to show. The absent-key shape now has its own fixture,
/// `generate_the_absent_crs_contradicted_fixture` below (`absent-crs-contradicted.parquet`).
#[test]
#[ignore = "generates a real file for the manual walkthrough; not part of the default suite"]
fn generate_the_no_crs_refusing_fixture() {
    let path = dir().join("no-crs-refused.parquet");
    let facts = write_geoparquet(
        &path,
        &FixtureSpec {
            features: 100,
            avg_vertices: 12,
            crs_mode: CrsMode::ExplicitNull,
            ..Default::default()
        },
    )
    .expect("write the no-CRS refusing fixture");
    println!("wrote {} ({} features)", path.display(), facts.features);
}

/// The "absent CRS key, contradicted" file (`engine/ADMISSION-PREREGISTRATION.md` §4 row F-2):
/// GeoParquet's `crs` key is missing entirely (`CrsMode::AbsentKey`), in the metre-domain
/// coordinates every other fixture in this file uses (outside ±180/±90). An absent key admits under
/// the format's own OGC:CRS84 default since Brief A's P1/P2 (§2b R-C2) — but this file's own bbox
/// lies outside the domain that default assumes, so the sanity check convicts it (§2c R-S2):
/// `EngineError::FormatDefaultContradicted`, SKP code `engine.format_default_contradicted`.
/// `with_geo_bbox: true` puts the conviction at sanity level `metadata`, read straight from the
/// `geo` key's own `bbox` member (no data read), the same construction
/// `engine/tests/admission_format_semantics.rs`'s own F-2 test uses.
///
/// Like `no-crs-refused.parquet` (F-3, explicit `"crs": null`), this refusal offers the CRS
/// assertion form in the shell: `AdmissionPanel.tsx`'s `formFamilyForCode` starts the CRS family
/// for `engine.format_default_contradicted` as well as `engine.crs_undeclared`. `ABSENTCRS'` in
/// `frontends/shell/e2e/regression.mjs` submits an assertion through that form.
#[test]
#[ignore = "generates a real file for the manual walkthrough; not part of the default suite"]
fn generate_the_absent_crs_contradicted_fixture() {
    let path = dir().join("absent-crs-contradicted.parquet");
    let facts = write_geoparquet(
        &path,
        &FixtureSpec {
            features: 100,
            avg_vertices: 12,
            crs_mode: CrsMode::AbsentKey,
            with_geo_bbox: true,
            ..Default::default()
        },
    )
    .expect("write the absent-key format-default-contradicted fixture");
    println!("wrote {} ({} features)", path.display(), facts.features);
}

/// The multipolygon file for the shell E2E's MP' step (`engine/MULTIPOLYGON-MP1-PREREGISTRATION.md`
/// section 3, fixture F-1; ADR-034): LV95, declared `["MultiPolygon"]`, three MultiPolygon rows of
/// three, one and two parts (the second part of row 0 with a hole), no covering. It is what
/// `spatial_engine::fixture::multipolygon_f1_rows` writes, so the shell E2E opens the same shape the
/// engine's own tests and the committed batches (BF-1) carry. Admitted as `geoarrow.multipolygon`;
/// publishing it is refused by name (ADR-034 Decision 10).
#[test]
#[ignore = "generates a real file for the manual walkthrough; not part of the default suite"]
fn generate_the_multipolygon_f1_fixture() {
    use spatial_engine::fixture::{multipolygon_f1_rows, DeclaredTypes, GeometryMode, E_LO, N_LO};
    let path = dir().join("multipolygon-f1.parquet");
    let facts = write_geoparquet(
        &path,
        &FixtureSpec {
            geometry: GeometryMode::Rows(multipolygon_f1_rows([E_LO, N_LO], 10.0)),
            with_covering_bbox: false,
            declared_types: DeclaredTypes::Json(r#"["MultiPolygon"]"#.to_string()),
            ..Default::default()
        },
    )
    .expect("write the multipolygon F-1 fixture");
    println!("wrote {} ({} features)", path.display(), facts.features);
}

/// The points file for the shell E2E's PT' step and Part P (`engine/GEOMETRY-POINTS-PREREGISTRATION.md`
/// section 3, fixture P-1 with its covering; ADR-034): LV95, declared `["Point"]`, six Point rows
/// from `spatial_engine::fixture::point_p1_rows`, **with a covering**, so a viewport query reaches
/// the canvas (a file with no covering meets `engine.no_covering_bbox` there). Admitted as
/// `geoarrow.point`; publishing it is refused by name (ADR-034 Decision 10).
#[test]
#[ignore = "generates a real file for the manual walkthrough; not part of the default suite"]
fn generate_the_point_p1_fixture() {
    use spatial_engine::fixture::{
        point_p1_rows_with_bounds, DeclaredTypes, GeometryMode, E_LO, N_LO,
    };
    let path = dir().join("point-p1.parquet");
    let facts = write_geoparquet(
        &path,
        &FixtureSpec {
            geometry: GeometryMode::RowsWithBounds(point_p1_rows_with_bounds([E_LO, N_LO], 10.0)),
            with_covering_bbox: true,
            declared_types: DeclaredTypes::Json(r#"["Point"]"#.to_string()),
            ..Default::default()
        },
    )
    .expect("write the point P-1 fixture");
    println!("wrote {} ({} features)", path.display(), facts.features);
}

/// The pile-of-points file for Part P's row P2 (`engine/GEOMETRY-POINTS-PREREGISTRATION.md`
/// Amendment 3, item 7): LV95, declared `["Point"]`, with a covering. It holds P-1's six points and a
/// pile of five more, each `d` x 1 cm east and north of P-1's second point (`d` = 1 to 5), so the
/// pile's own spread is at most about 7 cm and the extent is P-1's own. With eleven points over that
/// extent (about 20.6 m x 9.9 m), `averagePointSpacing` is about 4.30 m, so the 9 px refusal starts
/// below about 2.09 px per metre (zoom 1.06), and above it the pile's five 4 px symbols overlap (a
/// spread of about 0.07 m x 2^zoom px, under 8 px up to zoom 6.8) while the average spacing stays at or
/// above 9 px. No far-apart point is needed.
#[test]
#[ignore = "generates a real file for the manual walkthrough; not part of the default suite"]
fn generate_the_point_pile_fixture() {
    use spatial_engine::fixture::{
        encode_point, point_p1, DeclaredTypes, GeometryMode, E_LO, N_LO,
    };
    let mut points = point_p1([E_LO, N_LO], 10.0);
    let base = points[1];
    for d in 1..=5u32 {
        let step = f64::from(d) * 0.01;
        points.push([base[0] + step, base[1] + step]);
    }
    let rows = points
        .iter()
        .map(|p| (encode_point(p[0], p[1]), [p[0], p[1], p[0], p[1]]))
        .collect();
    let path = dir().join("point-pile.parquet");
    let facts = write_geoparquet(
        &path,
        &FixtureSpec {
            geometry: GeometryMode::RowsWithBounds(rows),
            with_covering_bbox: true,
            declared_types: DeclaredTypes::Json(r#"["Point"]"#.to_string()),
            ..Default::default()
        },
    )
    .expect("write the point pile fixture");
    println!("wrote {} ({} features)", path.display(), facts.features);
}

/// The same-place file for the several-features piece (`governance/forms/frontends/SEVERAL-FEATURES-UNDER-THE-POINTER-PREREGISTRATION.md`
/// section 3): LV95, declared `["Point"]`, with a covering. Rows 0 to 5 are P-1's six spread points. Rows 11 and 12 (ids 11 and 12, the
/// id being the row index) lie at one identical place, and 25 rows lie at another identical place: rows 6 to 10 and 13 to 32. Each place is
/// encoded from one constant, and the test asserts that the written coordinates are bit-equal. The form fixes the ids of the pair and
/// the counts, not what rows 6 to 10 are; they are the first five of the 25.
// RECORDED MUTATION for "generate_the_points_same_place_fixture": the second row of the pair is encoded from `PAIR[0] + 1e-6`. OBSERVED at commit 7523db8ae: the test failed at the assertion "the pair is bit-equal", and the edit was reverted.
#[test]
#[ignore = "generates a real file for the manual walkthrough; not part of the default suite"]
fn generate_the_points_same_place_fixture() {
    use spatial_engine::fixture::{
        encode_point, point_p1, DeclaredTypes, GeometryMode, E_LO, N_LO,
    };
    const PAIR: [f64; 2] = [E_LO + 5.123_456_789, N_LO + 5.987_654_321];
    const PILE: [f64; 2] = [E_LO + 15.234_567_891, N_LO + 4.345_678_912];
    let mut positions = point_p1([E_LO, N_LO], 10.0);
    positions.extend([PILE; 5]);
    positions.extend([PAIR; 2]);
    positions.extend([PILE; 20]);
    assert_eq!(positions.len(), 33);
    let rows: Vec<(Vec<u8>, [f64; 4])> = positions
        .iter()
        .map(|p| (encode_point(p[0], p[1]), [p[0], p[1], p[0], p[1]]))
        .collect();
    let at = |row: usize| (rows[row].0.clone(), rows[row].1.map(f64::to_bits));
    for row in [12] {
        assert_eq!(at(row), at(11), "the pair is bit-equal");
    }
    for row in (6..=10).chain(13..=32) {
        assert_eq!(at(row), at(6), "the pile is bit-equal");
    }
    assert_eq!(
        rows[11].0[5..],
        [PAIR[0].to_le_bytes(), PAIR[1].to_le_bytes()].concat()[..]
    );
    let path = dir().join("points-same-place.parquet");
    let facts = write_geoparquet(
        &path,
        &FixtureSpec {
            geometry: GeometryMode::RowsWithBounds(rows),
            with_covering_bbox: true,
            declared_types: DeclaredTypes::Json(r#"["Point"]"#.to_string()),
            ..Default::default()
        },
    )
    .expect("write the same-place fixture");
    assert_eq!(facts.features, 33);
    println!("wrote {} ({} features)", path.display(), facts.features);
}

/// The LineString-declared file of L-9, for Part T's T6 (`engine/GEOMETRY-LINES-PREREGISTRATION.md`
/// section 3): LV95, `geometry_types` declares `["LineString"]`. Since the lines cut the open is
/// admitted, as `geoarrow.linestring`, and the stream stops at row 0 with `engine.wkb`, because the
/// rows are P-1's points (WKB type 1) and a linestring open reads WKB type 2 only. (Before the lines
/// cut the open was refused with the sighted `engine.geo_metadata` template.)
#[test]
#[ignore = "generates a real file for the manual walkthrough; not part of the default suite"]
fn generate_the_declared_linestring_fixture() {
    use spatial_engine::fixture::{point_p1_rows, DeclaredTypes, GeometryMode, E_LO, N_LO};
    let path = dir().join("declared-linestring.parquet");
    let facts = write_geoparquet(
        &path,
        &FixtureSpec {
            geometry: GeometryMode::Rows(point_p1_rows([E_LO, N_LO], 10.0)),
            with_covering_bbox: false,
            declared_types: DeclaredTypes::Json(r#"["LineString"]"#.to_string()),
            ..Default::default()
        },
    )
    .expect("write the declared-LineString fixture");
    println!("wrote {} ({} features)", path.display(), facts.features);
}

/// The Polygon-and-Point file for Part P's wording step (P7): LV95, `geometry_types` declares
/// `["Polygon", "Point"]`, and the open is refused as `engine.geo_metadata` with the mixed-kinds
/// detail in the human's words (block (vi), P7(b); strings group G-VI). The rows are P-1's points: the
/// refusal is at the declaration and never reaches a row.
#[test]
#[ignore = "generates a real file for the manual walkthrough; not part of the default suite"]
fn generate_the_declared_polygon_and_point_fixture() {
    use spatial_engine::fixture::{point_p1_rows, DeclaredTypes, GeometryMode, E_LO, N_LO};
    let path = dir().join("declared-polygon-and-point.parquet");
    let facts = write_geoparquet(
        &path,
        &FixtureSpec {
            geometry: GeometryMode::Rows(point_p1_rows([E_LO, N_LO], 10.0)),
            with_covering_bbox: false,
            declared_types: DeclaredTypes::Json(r#"["Polygon","Point"]"#.to_string()),
            ..Default::default()
        },
    )
    .expect("write the declared-Polygon-and-Point fixture");
    println!("wrote {} ({} features)", path.display(), facts.features);
}

/// The lines file for the shell E2E's LN' step and Part T's T1, T2, T4 and T5
/// (`engine/GEOMETRY-LINES-PREREGISTRATION.md` section 3, fixture L-1 with its covering; ADR-034):
/// LV95, declared `["LineString"]`, five LineString rows from `spatial_engine::fixture::line_l1_rows_with_bounds`,
/// rows 1 and 3 crossing, **with a covering**, so a viewport query reaches the canvas (a file with
/// no covering meets `engine.no_covering_bbox` there). Admitted as `geoarrow.linestring`;
/// publishing it is refused by name (ADR-034 Decision 10).
#[test]
#[ignore = "generates a real file for the manual walkthrough; not part of the default suite"]
fn generate_the_line_l1_fixture() {
    use spatial_engine::fixture::{
        line_l1_rows_with_bounds, DeclaredTypes, GeometryMode, E_LO, N_LO,
    };
    let path = dir().join("line-l1.parquet");
    let facts = write_geoparquet(
        &path,
        &FixtureSpec {
            geometry: GeometryMode::RowsWithBounds(line_l1_rows_with_bounds([E_LO, N_LO], 10.0)),
            with_covering_bbox: true,
            declared_types: DeclaredTypes::Json(r#"["LineString"]"#.to_string()),
            ..Default::default()
        },
    )
    .expect("write the line L-1 fixture");
    println!("wrote {} ({} features)", path.display(), facts.features);
}

/// The multilinestring file for Part T's T3
/// (`engine/GEOMETRY-LINES-PREREGISTRATION.md` section 3, fixture ML-1 with its covering): LV95,
/// declared `["MultiLineString"]`, three rows of 2, 1 and 3 parts from
/// `spatial_engine::fixture::multilinestring_ml1_rows_with_bounds`, **with a covering**. Admitted as
/// `geoarrow.multilinestring`; publishing it is refused by name.
#[test]
#[ignore = "generates a real file for the manual walkthrough; not part of the default suite"]
fn generate_the_multilinestring_ml1_fixture() {
    use spatial_engine::fixture::{
        multilinestring_ml1_rows_with_bounds, DeclaredTypes, GeometryMode, E_LO, N_LO,
    };
    let path = dir().join("multilinestring-ml1.parquet");
    let facts = write_geoparquet(
        &path,
        &FixtureSpec {
            geometry: GeometryMode::RowsWithBounds(multilinestring_ml1_rows_with_bounds(
                [E_LO, N_LO],
                10.0,
            )),
            with_covering_bbox: true,
            declared_types: DeclaredTypes::Json(r#"["MultiLineString"]"#.to_string()),
            ..Default::default()
        },
    )
    .expect("write the multilinestring ML-1 fixture");
    println!("wrote {} ({} features)", path.display(), facts.features);
}

/// The GeometryCollection-declared file for Part T's T6 (`engine/GEOMETRY-LINES-PREREGISTRATION.md`
/// section 3, L-6): LV95, `geometry_types` declares `["GeometryCollection"]`, and the open is
/// refused as `engine.geo_metadata` with the sighted template, whose readable-set clause renders
/// five types. The rows are P-1's points: the refusal is at the declaration and never reaches a row.
#[test]
#[ignore = "generates a real file for the manual walkthrough; not part of the default suite"]
fn generate_the_declared_geometrycollection_fixture() {
    use spatial_engine::fixture::{point_p1_rows, DeclaredTypes, GeometryMode, E_LO, N_LO};
    let path = dir().join("declared-geometrycollection.parquet");
    let facts = write_geoparquet(
        &path,
        &FixtureSpec {
            geometry: GeometryMode::Rows(point_p1_rows([E_LO, N_LO], 10.0)),
            with_covering_bbox: false,
            declared_types: DeclaredTypes::Json(r#"["GeometryCollection"]"#.to_string()),
            ..Default::default()
        },
    )
    .expect("write the declared-GeometryCollection fixture");
    println!("wrote {} ({} features)", path.display(), facts.features);
}

/// The Polygon-and-LineString file for Part T's T6 (`engine/GEOMETRY-LINES-PREREGISTRATION.md`
/// section 3, L-3): LV95, `geometry_types` declares `["Polygon", "LineString"]`, and the open is
/// refused as `engine.geo_metadata` with the mixed-kinds detail in the human's words (block (vi),
/// T6(b); strings group G-VI), naming the kinds present (polygons and lines). The rows are L-1's lines: the
/// refusal is at the declaration and never reaches a row.
#[test]
#[ignore = "generates a real file for the manual walkthrough; not part of the default suite"]
fn generate_the_declared_polygon_and_linestring_fixture() {
    use spatial_engine::fixture::{line_l1_rows, DeclaredTypes, GeometryMode, E_LO, N_LO};
    let path = dir().join("declared-polygon-and-linestring.parquet");
    let facts = write_geoparquet(
        &path,
        &FixtureSpec {
            geometry: GeometryMode::Rows(line_l1_rows([E_LO, N_LO], 10.0)),
            with_covering_bbox: false,
            declared_types: DeclaredTypes::Json(r#"["Polygon","LineString"]"#.to_string()),
            ..Default::default()
        },
    )
    .expect("write the declared-Polygon-and-LineString fixture");
    println!("wrote {} ({} features)", path.display(), facts.features);
}

/// **[C-1]** F-1 with a covering, for Part S's S2 note: the same three
/// MultiPolygon rows as `generate_the_multipolygon_f1_fixture` (LV95, declared `["MultiPolygon"]`),
/// each with the covering bounds of its own parts, so a viewport query reaches the canvas. F-1's own
/// generator writes no covering and meets `engine.no_covering_bbox` there (Amendment 1, item 6 of
/// the points form). Admitted as `geoarrow.multipolygon`; publishing it is refused by name.
#[test]
#[ignore = "generates a real file for the manual walkthrough; not part of the default suite"]
fn generate_the_multipolygon_f1_with_covering_fixture() {
    use spatial_engine::fixture::{
        encode_multipolygon, multipolygon_f1, DeclaredTypes, GeometryMode, E_LO, N_LO,
    };
    let rows = multipolygon_f1([E_LO, N_LO], 10.0)
        .iter()
        .map(|parts| {
            let (mut xmin, mut ymin) = (f64::INFINITY, f64::INFINITY);
            let (mut xmax, mut ymax) = (f64::NEG_INFINITY, f64::NEG_INFINITY);
            for p in parts.iter().flatten().flatten() {
                xmin = xmin.min(p[0]);
                ymin = ymin.min(p[1]);
                xmax = xmax.max(p[0]);
                ymax = ymax.max(p[1]);
            }
            (encode_multipolygon(parts), [xmin, ymin, xmax, ymax])
        })
        .collect();
    let path = dir().join("multipolygon-f1-with-covering.parquet");
    let facts = write_geoparquet(
        &path,
        &FixtureSpec {
            geometry: GeometryMode::RowsWithBounds(rows),
            with_covering_bbox: true,
            declared_types: DeclaredTypes::Json(r#"["MultiPolygon"]"#.to_string()),
            ..Default::default()
        },
    )
    .expect("write the multipolygon F-1 with-covering fixture");
    println!("wrote {} ({} features)", path.display(), facts.features);
}

/// The "no id column" file: the shape most real GeoParquet has per ADR-016's own Context — a unique
/// key under a different name (`parcel_key`) and **no `id` column at all**
/// (`IdentityMode::ForeignKeyColumn`). A single file of this shape opens on the session tier
/// (R-I3, ADR-016 Amendment 1). Renamed from `missing-identity-refused.parquet`; bytes unchanged.
#[test]
#[ignore = "generates a real file for the manual walkthrough; not part of the default suite"]
fn generate_the_no_id_column_fixture() {
    let path = dir().join("no-id-column.parquet");
    let facts = write_geoparquet(
        &path,
        &FixtureSpec {
            features: 100,
            avg_vertices: 12,
            identity: IdentityMode::ForeignKeyColumn,
            ..Default::default()
        },
    )
    .expect("write the no-id-column fixture");
    println!("wrote {} ({} features)", path.display(), facts.features);
}

/// The "string id" refusing file: a text `id` (`key-{n}`) beside a unique `parcel_key`
/// (`IdentityMode::StringIdsBesideParcelKey`). A plain open still refuses as
/// `engine.identity_unusable` (the `id` type cannot serve) and offers `parcel_key` to declare.
#[test]
#[ignore = "generates a real file for the manual walkthrough; not part of the default suite"]
fn generate_the_string_id_refusing_fixture() {
    let path = dir().join("string-id-refused.parquet");
    let facts = write_geoparquet(
        &path,
        &FixtureSpec {
            features: 100,
            avg_vertices: 12,
            identity: IdentityMode::StringIdsBesideParcelKey,
            ..Default::default()
        },
    )
    .expect("write the string-id refusing fixture");
    println!("wrote {} ({} features)", path.display(), facts.features);
}

/// The "text id, no integer column" refusing file (`text-id-opens-for-the-session-by-row-position`,
/// E-1): a text `id` (`key-{n}`) and **no other integer column** (`IdentityMode::StringIds`), so a
/// plain open refuses as `engine.identity_unusable` and the refusal offers nothing to declare. The
/// choice to open it by row position is the one way forward. Generated; no file of anyone's disk.
#[test]
#[ignore = "generates a real file for the manual walkthrough; not part of the default suite"]
fn generate_the_text_id_no_integer_refusing_fixture() {
    let path = dir().join("text-id-no-integer-refused.parquet");
    let facts = write_geoparquet(
        &path,
        &FixtureSpec {
            features: 100,
            avg_vertices: 12,
            identity: IdentityMode::StringIds,
            ..Default::default()
        },
    )
    .expect("write the text-id no-integer refusing fixture");
    println!("wrote {} ({} features)", path.display(), facts.features);
}

/// The "duplicate id" refusing file (`NEXT-CUT.md` admission-remediation cut, P5's `DUPKEY'` E2E
/// step and Part I's I6): a native `id` column that repeats a constant value
/// (`IdentityMode::DuplicateIds` — an existing engine fixture mode, reused rather than added;
/// `kernel/tests/skp_admission_remediation.rs`'s own P1 test already proved this combination
/// refuses). A **plain** open already refuses here — `engine::dataset::admit_identity` runs the
/// uniqueness scan for the native `id` column too (`engine/src/identity.rs`'s own module doc: "the
/// uniqueness scan ... runs for a native column too"), so this file needs no identity declaration to
/// trip the refusal it exists for; declaring the SAME `id` column again (the E2E step's own "declare
/// the duplicate-id column") re-runs the identical uniqueness scan and re-refuses identically — a
/// genuine, typed uniqueness refusal, not a missing-column one, with the remediation form still
/// reachable afterward.
#[test]
#[ignore = "generates a real file for the manual walkthrough; not part of the default suite"]
fn generate_the_dupkey_refusing_fixture() {
    let path = dir().join("dupkey-refused.parquet");
    let facts = write_geoparquet(
        &path,
        &FixtureSpec {
            features: 100,
            avg_vertices: 12,
            identity: IdentityMode::DuplicateIds,
            ..Default::default()
        },
    )
    .expect("write the duplicate-id refusing fixture");
    println!("wrote {} ({} features)", path.display(), facts.features);
}

/// The "no CRS, no id" file (`NEXT-CUT.md` admission-remediation cut, P5's `BOTHNEEDED'` E2E step
/// (a)): an explicit `"crs": null` (`CrsMode::ExplicitNull`) **and** no `id` column, only
/// `parcel_key` (`IdentityMode::ForeignKeyColumn`, the mode `no-id-column.parquet` uses). A plain
/// open refuses CRS first (`engine::dataset::open_inner` admits CRS before identity); with the CRS
/// asserted it admits on the session tier (R-I3, ADR-016 Amendment 1). Renamed from
/// `bothneeded-refused.parquet`, which stopped needing both; the both-needed loop (CRS, then
/// identity, then the combined request) is `no-crs-string-id-refused.parquet`'s.
///
/// **Re-aimed, same ruling and same class as `no-crs-refused.parquet`
/// (`engine/ADMISSION-PREREGISTRATION.md` §4 F-2/F-3).** This generator used to write
/// `CrsMode::AbsentKey` in the metre domain — since Brief A's P1/P2 an absent key admits under
/// GeoParquet's own OGC:CRS84 format default and this file's metre-domain coordinates would
/// contradict it (`engine.format_default_contradicted`, F-2). `CrsMode::ExplicitNull` (F-3,
/// unchanged refusal) keeps the reason this file exists: a plain open of it meets
/// `engine.crs_undeclared`, the code half (a) of `frontends/shell/e2e/admission-remediation.mjs`'s
/// `stepBothNeeded` expects.
#[test]
#[ignore = "generates a real file for the manual walkthrough; not part of the default suite"]
fn generate_the_no_crs_no_id_refusing_fixture() {
    let path = dir().join("no-crs-no-id-refused.parquet");
    let facts = write_geoparquet(
        &path,
        &FixtureSpec {
            features: 100,
            avg_vertices: 12,
            crs_mode: CrsMode::ExplicitNull,
            identity: IdentityMode::ForeignKeyColumn,
            ..Default::default()
        },
    )
    .expect("write the no-crs-no-id refusing fixture");
    println!("wrote {} ({} features)", path.display(), facts.features);
}

/// The "both remediations needed" file: an explicit `"crs": null` and a text `id` beside a unique
/// `parcel_key` (`IdentityMode::StringIdsBesideParcelKey`). A plain open refuses CRS; the CRS alone
/// then refuses identity (the type); only a request carrying BOTH admits (MF2's loop case).
#[test]
#[ignore = "generates a real file for the manual walkthrough; not part of the default suite"]
fn generate_the_no_crs_string_id_refusing_fixture() {
    let path = dir().join("no-crs-string-id-refused.parquet");
    let facts = write_geoparquet(
        &path,
        &FixtureSpec {
            features: 100,
            avg_vertices: 12,
            crs_mode: CrsMode::ExplicitNull,
            identity: IdentityMode::StringIdsBesideParcelKey,
            ..Default::default()
        },
    )
    .expect("write the no-crs-string-id refusing fixture");
    println!("wrote {} ({} features)", path.display(), facts.features);
}

/// The filter fixture (`NEXT-CUT.md` sql-filter P5): a dataset where a predicate meaningfully
/// partitions rows, opened through the same real admission path
/// (`window.__SPATIAL_E2E__.openPath`) `frontends/shell/e2e/filter.mjs`'s FILTER'/REFUSED' steps
/// use to exercise the shell's filter client wrapper end to end -- P0-P4 already cover admission and
/// composition themselves with unit/integration tests; this file exists only to give the E2E spec a
/// real GeoParquet file to open.
///
/// `AttributeMode::CategoricalZone` writes a nullable `zone` text column, four declared values
/// (`engine::fixture::ZONE_VALUES`, `zone = 'residential'` is the E2E spec's predicate) plus NULL --
/// derived from `zone_for(seed, id)`, a pure hash of the feature id, so the admitted subset is
/// scattered across the whole grid (`parcel()`'s own placement is one feature per grid cell, `id %
/// cols` / `id / cols`) rather than clustered in one screen region -- a working filter should show
/// roughly a fifth of the unfiltered pixel coverage, not just "fewer pixels somewhere".
#[test]
#[ignore = "generates a real file for the E2E filter spec; not part of the default suite"]
fn generate_the_filter_fixture() {
    let path = dir().join("filter-zoned.parquet");
    let facts = write_geoparquet(
        &path,
        &FixtureSpec {
            features: 2_000,
            avg_vertices: 12,
            hole_every: 0,
            attributes: AttributeMode::CategoricalZone,
            ..Default::default()
        },
    )
    .expect("write the filter fixture");
    println!(
        "wrote {} ({} features, {} vertices, zone_counts={:?}, zone_nulls={})",
        path.display(),
        facts.features,
        facts.vertices,
        facts.zone_counts,
        facts.zone_nulls
    );
    // Counted while writing, never predicted (`FixtureFacts::zone_counts`'s own doc comment) --
    // guards against a vacuous partition: every declared value present, at least one NULL, and the
    // spec's own predicate (`zone = 'residential'`, `ZONE_VALUES[0]`) excluding real rows.
    assert!(
        facts.zone_counts.iter().all(|&c| c > 0),
        "every ZONE_VALUES entry must appear at least once (got {:?})",
        facts.zone_counts
    );
    assert!(
        facts.zone_nulls > 0,
        "at least one NULL zone must appear (got 0)"
    );
    assert!(
        facts.zone_counts[0] > 0 && facts.zone_counts[0] < facts.features,
        "the 'residential' predicate must admit some rows but exclude others (admits {} of {})",
        facts.zone_counts[0],
        facts.features
    );
}

/// The slow-filter fixture (`NEXT-CUT.md` filter-panel cut P5 -- the ADR-021 acceptance condition's
/// own evidence): a dataset large enough that a **late-matching** filtered scan
/// (`e2e/filter-panel.mjs`'s `SLOW'`/`CANCEL'` step issues `id > <FEATURES - 100>` -- the same
/// "ids ascend in physical row order" trick `skp_filter_cancellation.rs`'s
/// `cancel_reaches_the_producer_during_a_late_matching_filtered_scan` already relies on; this
/// generator's default `IdentityMode::NativeUnique` writes `id = written + i`, ascending with
/// physical row order, unchanged here) takes long enough, wall-clock, for the shell's scan-liveness
/// indicator and Cancel affordance to be observed with **genuinely zero batches delivered yet** --
/// the literal acceptance condition this cut exists to prove, never a hand-simulated delay.
///
/// **Declared precondition, asserted openly by the E2E step, not hidden:** at `FEATURES` features,
/// `avg_vertices: 12`, this fixture's true vertex total is far over the shell's declared
/// `MAX_RESIDENT_VERTICES = 2_000_000` ceiling (`frontends/shell/src/canvas/limits.ts`) -- hard
/// -asserted below -- so the *unfiltered* first look (every dataset's own first, unfiltered query,
/// `App.tsx`'s own effect comment: "The first look is unfiltered") refuses part-way through with the
/// same OVERCEIL' pattern `over-ceiling-refused.parquet` already exercises
/// (`.canvas-refusal`/`.residency-status`, `regression.mjs`'s `stepOverCeiling`). `SLOW'` asserts this
/// pattern FIRST, openly, before ever applying a filter -- it is expected and asserted, not a defect
/// this fixture happens to also carry.
///
/// **Sizing, measured, not guessed.** `row_group_rows` is set to `FEATURES` -- one single Parquet row
/// group spanning every id -- so DuckDB's own row-group-level statistics pruning (which this
/// fixture's ascending, sorted `id` column would otherwise make maximally effective, collapsing a
/// late-matching scan to a near-instant tail-only read, since a plain multi-row-group file only ever
/// needs to open the ONE row group whose own `[min, max]` id range straddles the threshold) has
/// nothing to prune: the file's one row group has `min_id = 0`, `max_id = FEATURES - 1`, so
/// `id > FEATURES - 100` cannot skip it, and DuckDB must genuinely scan through it. Measured with a
/// throwaway probe (`engine/examples/pilot_p5_slow_scan_timing.rs` -- P0's own disposal convention,
/// `pilot_json_serialize_sql.rs`/P3's `pilot_p3_*.rs`: built, timed, deleted before this piece's
/// commit; console kept at `target/slice-evidence/filter-panel/logs/p5-probe-scan-timing.log`),
/// isolating just the engine's own `ds.stream(&query)` call to first-batch, with no SKP ticket, no
/// WebSocket, no JS decode on top (all of which can only ADD latency, never remove it, so this is a
/// conservative lower bound on what the running shell will show): at 1,500,000 features (single row
/// group) the same construction measured 345.6 ms; **at `FEATURES = 4_000_000` (this fixture) it
/// measured 962.5 ms** -- comfortably over the shell's `SCAN_LIVENESS_DELAY_MS = 200` anti-flicker
/// gate (`frontends/shell/src/App.tsx`) with real margin left over for the real pipeline's own added
/// latency and the E2E harness's own polling round trips, rather than the ~360 ms the 1,500,000-
/// feature construction left (too tight a margin to commit to, disclosed rather than risked). Write
/// time for `FEATURES = 4_000_000` at `avg_vertices: 12` measured 65.84 s (`generate_the_slow_filter_fixture`'s
/// own `--ignored --nocapture` run, `target/slice-evidence/filter-panel/logs/p5-generate-slow-fixture.log`:
/// "finished in 65.84s") -- a one-time, explicit `--ignored` generation, not part of
/// any default suite or CI path, in the same "minutes for the big ones" tolerance this crate's own
/// `fixture.rs` module doc already states for the docs/07 5 GB fixture; declined to go larger (a
/// 6,000,000-feature single-row-group construction was estimated, not measured, at roughly 1.4 s
/// scan / ~100 s write by linear extrapolation from the two measured points above) because the
/// measured 4,000,000-feature margin already clears the liveness gate by a comfortable factor with a
/// bounded, declared write cost, and NEXT-CUT.md's own sizing guidance names "something like 1-2M
/// rows" as the target range -- `4_000_000` is already a disclosed step beyond that range, taken
/// because the row-group-forcing construction described above is what actually defeats DuckDB's own
/// pruning (a plain 1-2M-row file at the writer's *default* row-group size would let pruning collapse
/// the scan to whichever one ~1M-row group straddles the threshold regardless of the file's total
/// size, which is the near-instant-tail-read failure mode this fixture exists to avoid) -- going
/// further into the docs/07 "5 GB, minutes" write-time class for a bigger safety margin than the
/// already-comfortable 962.5 ms provides was judged not worth the added one-time generation cost.
#[test]
#[ignore = "generates a real file for the E2E filter-panel liveness/cancel spec; not part of the default suite"]
fn generate_the_slow_filter_fixture() {
    const FEATURES: usize = 4_000_000;
    let path = dir().join("slow-filter-scan.parquet");
    let facts = write_geoparquet(
        &path,
        &FixtureSpec {
            features: FEATURES,
            avg_vertices: 12,
            hole_every: 0,
            // See this function's own doc comment: a single row group spanning every id is what
            // makes `id > FEATURES - 100` genuinely unprunable, rather than collapsing to a
            // near-instant tail-only read the way the writer's *default* ~1,048,576-row grouping
            // would let DuckDB's own row-group statistics pruning produce.
            row_group_rows: FEATURES,
            ..Default::default()
        },
    )
    .expect("write the slow-filter fixture");
    println!(
        "wrote {} ({} features, {} vertices, {} bytes)",
        path.display(),
        facts.features,
        facts.vertices,
        facts.bytes
    );
    // Hard-asserted, not merely commented: this fixture only does its declared-precondition job --
    // the unfiltered first look overflowing the shell's ceiling, so `SLOW'` can assert the OVERCEIL'
    // pattern openly before ever applying a filter -- if its true vertex total actually exceeds the
    // shell's 2_000_000 MAX_RESIDENT_VERTICES ceiling.
    assert!(
        facts.vertices > 2_000_000,
        "slow-filter fixture must exceed the shell's 2_000_000 MAX_RESIDENT_VERTICES ceiling on its \
         unfiltered first look, per this fixture's own declared precondition (got {} vertices)",
        facts.vertices
    );
}

/// Milestone 4 PR A (`frontends/shell/SHELL-MIGRATION-MILESTONE-4-PREREGISTRATION.md` section 3): `attributes-multitype.parquet`, 500 polygons with
/// `AttributeMode::MultiType` (`zone`, `area`, `f32`, `i64`, `flag`, `d32`, `text`), and `attributes-multitype.oracle.json`, the values of five ids as an
/// independent DuckDB read of the file gives them: every value cast to text by DuckDB, a NULL as `null`. The five sit at the middle of the 23 x 22 grid
/// (`parcel()` places `id` at column `id % 23` and row `id / 23`), so a camera fitted to the layer has them near its centre. `e2e/attributes.mjs` clicks one
/// of them, takes its id from `hoverIdAfterBarrier`, and compares what the Feature tab shows with this file; the oracle names `d32` nowhere because the
/// shell does not project it.
#[test]
#[ignore = "generates a real file for the E2E attributes spec; not part of the default suite"]
fn generate_the_attributes_multitype_fixture() {
    const ORACLE_IDS: [u64; 5] = [240, 241, 242, 263, 264];
    const COLUMNS: [&str; 7] = ["id", "zone", "area", "f32", "i64", "flag", "text"];
    let path = dir().join("attributes-multitype.parquet");
    let facts = write_geoparquet(
        &path,
        &FixtureSpec {
            features: 500,
            avg_vertices: 12,
            hole_every: 0,
            attributes: AttributeMode::MultiType,
            ..Default::default()
        },
    )
    .expect("write the attributes fixture");
    assert_eq!(facts.features, 500);

    let casts: Vec<String> = COLUMNS
        .iter()
        .map(|c| format!("CAST({c} AS VARCHAR)"))
        .collect();
    let ids: Vec<String> = ORACLE_IDS.iter().map(u64::to_string).collect();
    let sql = format!(
        "SELECT {} FROM read_parquet(?) WHERE id IN ({}) ORDER BY id",
        casts.join(", "),
        ids.join(", ")
    );
    let conn = spatial_engine::fixture::configured_connection().expect("connection");
    let path_str = path.to_string_lossy().to_string();
    let mut stmt = conn.prepare(&sql).expect("prepare");
    let mut rows = Vec::new();
    for batch in stmt.query_arrow([path_str.as_str()]).expect("query") {
        for r in 0..batch.num_rows() {
            let mut row = serde_json::Map::new();
            for (i, name) in COLUMNS.iter().enumerate() {
                let col = batch
                    .column(i)
                    .as_any()
                    .downcast_ref::<arrow::array::StringArray>()
                    .expect("DuckDB gives a cast to VARCHAR as Utf8");
                let value = if col.is_null(r) {
                    serde_json::Value::Null
                } else {
                    serde_json::Value::String(col.value(r).to_string())
                };
                row.insert((*name).to_string(), value);
            }
            rows.push(serde_json::Value::Object(row));
        }
    }
    // Guards against a vacuous oracle: all five ids read back, a NULL `zone` and a text one both present, and a 64-bit value past 2^53 (the case a
    // `Number` narrowing gets wrong).
    assert_eq!(rows.len(), ORACLE_IDS.len());
    assert!(rows.iter().any(|r| r["zone"].is_null()));
    assert!(rows.iter().any(|r| r["zone"].is_string()));
    assert!(rows.iter().any(|r| r["i64"]
        .as_str()
        .and_then(|t| t.parse::<i64>().ok())
        .is_some_and(|v| v.unsigned_abs() > (1u64 << 53))));
    let oracle = dir().join("attributes-multitype.oracle.json");
    std::fs::write(
        &oracle,
        serde_json::to_string_pretty(&serde_json::Value::Array(rows)).expect("json"),
    )
    .expect("write the oracle");
    println!(
        "wrote {} ({} features) and {}",
        path.display(),
        facts.features,
        oracle.display()
    );
}

/// colour-by-refill-keeps-the-view (`governance/forms/frontends/COLOUR-BY-REFILL-KEEPS-THE-VIEW-PREREGISTRATION.md` §3 and Amendment 2 item 4 D6): `colour-refill-300k.parquet`, the file
/// `frontends/shell/e2e/colour-refill.mjs` opens. Its attribute bytes held, once the view shows most of it, pass the shell's `RESIDENT_ATTRIBUTE_MAX_BYTES` (268,435,456,
/// `frontends/shell/src/canvas/limits.ts`), so the status bar says that attributes were not held. Colour by is applied to its `zone` column, the one a refill keeps. `AttributeMode::MultiType`'s `text` is about 1 KiB of hash hex per row (`text_for`),
/// so 300,000 rows hold about 307,200,000 text bytes alone, over the ceiling, while the vertices stay under the shell's `MAX_RESIDENT_VERTICES` (2,000,000): `avg_vertices: 4` gives
/// 4 to 6 per ring (`parcel()`'s floor is 4), and no hole. The file is not small (snappy does not shrink hash hex): the run that makes it states its bytes.
// RECORDED MUTATION for "generate_the_colour_refill_fixture" (M-F1): set `FEATURES` to 200_000. Expected failure: the assertion "the text column alone must pass the attribute ceiling".
// Not observed in this commit: the run writes the fixture file over the one E-RK1 opens.
#[test]
#[ignore = "generates a real file for the E2E colour-refill spec; not part of the default suite"]
fn generate_the_colour_refill_fixture() {
    const FEATURES: usize = 300_000;
    const ATTRIBUTE_CEILING_BYTES: u64 = 268_435_456;
    const MAX_RESIDENT_VERTICES: u64 = 2_000_000;
    let path = dir().join("colour-refill-300k.parquet");
    let facts = write_geoparquet(
        &path,
        &FixtureSpec {
            features: FEATURES,
            avg_vertices: 4,
            hole_every: 0,
            attributes: AttributeMode::MultiType,
            ..Default::default()
        },
    )
    .expect("write the colour-refill fixture");
    println!(
        "wrote {} ({} features, {} vertices, {} bytes)",
        path.display(),
        facts.features,
        facts.vertices,
        facts.bytes
    );
    assert_eq!(facts.features, FEATURES);
    // Guards against a file that cannot reach the not-held fact: the `text` column alone (about 1 KiB a row) passes the attribute ceiling, and the vertices stay under
    // the vertex ceiling, so that the first refusal is the attribute one and not the ceiling refusal.
    assert!(
        (facts.features as u64) * 1024 > ATTRIBUTE_CEILING_BYTES,
        "the text column alone must pass the attribute ceiling"
    );
    assert!(
        (facts.vertices as u64) < MAX_RESIDENT_VERTICES,
        "the whole file's vertices must stay under the vertex ceiling (got {})",
        facts.vertices
    );
}

/// C-3's walkthrough row, Part AL (C-3's form §9, as its Amendment 1 item 13 amends it): ten
/// polygons in two rows of five, each one ring of 190,000 positions, the closing repeat included,
/// so 1,900,000 vertices in all -- over half the shell's render budget (`MAX_RESIDENT_VERTICES`,
/// 2,000,000, `frontends/shell/src/canvas/limits.ts`) and under the whole by 100,000. `decodeBatch`
/// counts every position of a ring, the closing one too, so the shell counts the same total.
/// Ten rows are under the first look's `UNTILED_FIRST_LOOK_ROW_LIMIT` (10,000), so the first look
/// holds every row and is not marked partial, and every view tile then carries rows already held.
/// One row (190,000) is more than the 100,000 left: the budget check before C-3's fix counted a
/// batch's held rows again and put each such tile over the budget; the check at C-3's fix counts
/// only rows not held. The rows are built here and written through the generator's existing
/// `GeometryMode::RowsWithBounds` path, as the point-pile entry's are, so the total takes no
/// seed. One row's batch estimate (`engine/src/stream.rs`'s `estimate_bytes`) is 3,800,012 bytes
/// before its attributes, under `MAX_BATCH_BYTES` (4,194,304), so no row is refused as too large.
#[test]
#[ignore = "generates a real file for the manual walkthrough; not part of the default suite"]
fn generate_the_ten_large_rings_fixture() {
    use spatial_engine::fixture::{GeometryMode, E_LO, N_LO};
    use spatial_engine::wkb::encode_polygon;
    const ROWS: usize = 10;
    const RING_POSITIONS: usize = 190_000;
    const RADIUS: f64 = 16.0;
    const MAX_RESIDENT_VERTICES: u64 = 2_000_000;
    let step = std::f64::consts::TAU / (RING_POSITIONS - 1) as f64;
    let rings: Vec<Vec<[f64; 2]>> = (0..ROWS)
        .map(|i| {
            let cx = E_LO + 20.0 + 40.0 * (i % 5) as f64;
            let cy = N_LO + 20.0 + 40.0 * (i / 5) as f64;
            let mut ring: Vec<[f64; 2]> = (0..RING_POSITIONS - 1)
                .map(|k| {
                    let a = step * k as f64;
                    [cx + RADIUS * a.cos(), cy + RADIUS * a.sin()]
                })
                .collect();
            ring.push(ring[0]);
            ring
        })
        .collect();
    let vertices: u64 = rings.iter().map(|r| r.len() as u64).sum();
    let largest: u64 = rings.iter().map(|r| r.len() as u64).max().unwrap_or(0);
    assert!(
        vertices > MAX_RESIDENT_VERTICES / 2 && vertices < MAX_RESIDENT_VERTICES,
        "C-3's row needs over half the shell's 2_000_000 MAX_RESIDENT_VERTICES and under the \
         whole (got {vertices} vertices)"
    );
    assert!(
        largest > MAX_RESIDENT_VERTICES - vertices,
        "one row must exceed the room left under the budget, or the row cannot tell C-3's fix \
         from the check before it (largest row {largest}, room {})",
        MAX_RESIDENT_VERTICES - vertices
    );
    let rows = rings
        .iter()
        .map(|ring| {
            let (mut xmin, mut ymin) = (f64::INFINITY, f64::INFINITY);
            let (mut xmax, mut ymax) = (f64::NEG_INFINITY, f64::NEG_INFINITY);
            for p in ring {
                xmin = xmin.min(p[0]);
                ymin = ymin.min(p[1]);
                xmax = xmax.max(p[0]);
                ymax = ymax.max(p[1]);
            }
            (
                encode_polygon(std::slice::from_ref(ring)),
                [xmin, ymin, xmax, ymax],
            )
        })
        .collect();
    let path = dir().join("ten-large-rings.parquet");
    let facts = write_geoparquet(
        &path,
        &FixtureSpec {
            geometry: GeometryMode::RowsWithBounds(rows),
            with_covering_bbox: true,
            ..Default::default()
        },
    )
    .expect("write the ten large rings fixture");
    println!(
        "wrote {} ({} features, {vertices} vertices, {} bytes)",
        path.display(),
        facts.features,
        facts.bytes
    );
}

/// The wide-decimal fixture (W): five polygons, declared LV95, `k` an integer, `zone` text and `d` a
/// decimal(39, 0) the app sets aside by name (the form
/// `governance/forms/engine/WIDE-DECIMAL-ABOVE-PRECISION-38-SET-ASIDE-BY-NAME-FULL-PREREGISTRATION.md`
/// §4, fixture W).
#[test]
#[ignore = "generates a real file for the manual walkthrough; not part of the default suite"]
fn generate_the_wide_decimal_fixture() {
    use spatial_engine::fixture::{write_wide_decimal, WideDecimalShape};
    let path = dir().join("wide-decimal.parquet");
    write_wide_decimal(&path, WideDecimalShape::WithZone, 39, 0);
    println!(
        "wrote {} ({} bytes)",
        path.display(),
        std::fs::metadata(&path).expect("the written file").len()
    );
}

/// A covering box `[xmin, ymin, xmax, ymax]` over every position given (the engine's own `bounds_of` is private).
fn cover<'a>(positions: impl Iterator<Item = &'a [f64; 2]>) -> [f64; 4] {
    positions.fold(
        [
            f64::INFINITY,
            f64::INFINITY,
            f64::NEG_INFINITY,
            f64::NEG_INFINITY,
        ],
        |b, p| {
            [
                b[0].min(p[0]),
                b[1].min(p[1]),
                b[2].max(p[0]),
                b[3].max(p[1]),
            ]
        },
    )
}

/// Writes `rows` as a LV95 file with a covering and the given declared geometry type; returns its byte size.
fn write_rows(name: &str, rows: Vec<(Vec<u8>, [f64; 4])>, declared: &str) -> u64 {
    use spatial_engine::fixture::{DeclaredTypes, GeometryMode};
    let path = dir().join(name);
    let spec = FixtureSpec {
        geometry: GeometryMode::RowsWithBounds(rows),
        with_covering_bbox: true,
        declared_types: DeclaredTypes::Json(format!(r#"["{declared}"]"#)),
        ..Default::default()
    };
    write_geoparquet(&path, &spec).expect("write the fixture");
    let bytes = std::fs::metadata(&path).expect("the written file").len();
    println!("wrote {} ({bytes} bytes)", path.display());
    bytes
}

/// The all-same-place file for the several-features piece (`governance/forms/frontends/SEVERAL-FEATURES-UNDER-THE-POINTER-PREREGISTRATION.md` section 3): three points at one identical place,
/// so the average spacing is 0 at every zoom. The place is one constant, and the test asserts that the three written rows are bit-equal.
// RECORDED MUTATION for "generate_the_points_all_same_place_fixture": the third row's x is encoded from `PLACE[0] + 1e-6`. OBSERVED at commit 7523db8ae: the test failed at the assertion "the three points are bit-equal", and the edit was reverted.
#[test]
#[ignore = "generates a real file for the manual walkthrough; not part of the default suite"]
fn generate_the_points_all_same_place_fixture() {
    use spatial_engine::fixture::encode_point;
    const PLACE: [f64; 2] = [E_LO + 7.654_321_987, N_LO + 3.210_987_654];
    let rows: Vec<_> = (0..3)
        .map(|_| {
            (
                encode_point(PLACE[0], PLACE[1]),
                [PLACE[0], PLACE[1], PLACE[0], PLACE[1]],
            )
        })
        .collect();
    let bits = |r: &(Vec<u8>, [f64; 4])| (r.0.clone(), r.1.map(f64::to_bits));
    assert!(
        rows.iter().all(|r| bits(r) == bits(&rows[0])),
        "the three points are bit-equal"
    );
    assert_eq!(
        rows[0].0[5..],
        [PLACE[0].to_le_bytes(), PLACE[1].to_le_bytes()].concat()[..]
    );
    write_rows("points-all-same-place.parquet", rows, "Point");
}

/// The overlapping-polygons file for the several-features piece (form section 3): four MultiPolygon rows of 10 m squares, rows 0 and 1 overlapping, row 2 apart, and row 3 one feature of two
/// overlapping parts. Corners are metres from the origin; the overlap of rows 0 and 1 is x 6 to 10, y 0 to 10, and that of row 3's parts is x 6 to 10, y 30 to 40.
// RECORDED MUTATION for "generate_the_polygons_overlap_fixture": the second part of row 3 is moved to x 20, so the parts no longer overlap. OBSERVED at commit 7523db8ae: the test failed at the assertion "the squares overlap as declared", and the edit was reverted.
#[test]
#[ignore = "generates a real file for the manual walkthrough; not part of the default suite"]
fn generate_the_polygons_overlap_fixture() {
    use spatial_engine::fixture::encode_multipolygon;
    let square = |x: f64, y: f64| {
        vec![vec![
            [E_LO + x, N_LO + y],
            [E_LO + x + 10.0, N_LO + y],
            [E_LO + x + 10.0, N_LO + y + 10.0],
            [E_LO + x, N_LO + y + 10.0],
            [E_LO + x, N_LO + y],
        ]]
    };
    let features: [&[(f64, f64)]; 4] = [
        &[(0.0, 0.0)],
        &[(6.0, 0.0)],
        &[(30.0, 0.0)],
        &[(0.0, 30.0), (6.0, 30.0)],
    ];
    let overlap =
        |a: (f64, f64), b: (f64, f64)| (a.0 - b.0).abs() < 10.0 && (a.1 - b.1).abs() < 10.0;
    assert!(
        overlap(features[0][0], features[1][0])
            && !overlap(features[0][0], features[2][0])
            && overlap(features[3][0], features[3][1]),
        "the squares overlap as declared"
    );
    let rows: Vec<_> = features
        .iter()
        .map(|parts| {
            let parts: Vec<_> = parts.iter().map(|&(x, y)| square(x, y)).collect();
            (
                encode_multipolygon(&parts),
                cover(parts.iter().flatten().flatten()),
            )
        })
        .collect();
    write_rows("polygons-overlap.parquet", rows, "MultiPolygon");
}

/// Where the cost files' places lie, in one strip 600 m south of the grid and 1,000 m apart (the browser suite's `--cost` option reads the same numbers): sites 0 to 4 hold the piles of
/// `COST_PILES`, site 5 the feature of two overlapping parts and site 6 the feature of 25 parts (lines and polygons only), and site 7 is left empty.
const COST_PILES: [usize; 5] = [1, 2, 5, 20, 25];
fn cost_site(k: usize) -> [f64; 2] {
    [E_LO + 500.0 + 1000.0 * k as f64, N_LO - 600.0]
}

/// One feature at `at`: `kind` 0 a point, 1 a MultiLineString and 2 a MultiPolygon, with one part for each of `shifts` (the part's north shift in metres). A line part is a zigzag of 10
/// vertices; a polygon part is a ring of 10 positions, the closing one included.
fn cost_feature(kind: u8, at: [f64; 2], shifts: &[f64]) -> (Vec<u8>, [f64; 4]) {
    use spatial_engine::fixture::{encode_multilinestring, encode_multipolygon, encode_point};
    let line = |s: f64| {
        (0..10)
            .map(|i| {
                [
                    at[0] + 0.8 * i as f64,
                    at[1] + s + if i % 2 == 0 { 0.0 } else { 2.0 },
                ]
            })
            .collect::<Vec<_>>()
    };
    let ring = |s: f64| {
        let mut r: Vec<[f64; 2]> = (0..9)
            .map(|i| {
                [
                    at[0] + 3.0 * (std::f64::consts::TAU * i as f64 / 9.0).cos(),
                    at[1] + s + 3.0 * (std::f64::consts::TAU * i as f64 / 9.0).sin(),
                ]
            })
            .collect();
        r.push(r[0]);
        r
    };
    match kind {
        0 => (encode_point(at[0], at[1]), [at[0], at[1], at[0], at[1]]),
        1 => {
            let parts: Vec<_> = shifts.iter().map(|&s| line(s)).collect();
            (
                encode_multilinestring(&parts),
                cover(parts.iter().flatten()),
            )
        }
        _ => {
            let parts: Vec<_> = shifts.iter().map(|&s| vec![ring(s)]).collect();
            (
                encode_multipolygon(&parts),
                cover(parts.iter().flatten().flatten()),
            )
        }
    }
}

/// A cost file of `total` rows (form section 3): a square grid over about 9 km, then the piles of `COST_PILES` and, for lines and polygons, the two features of several parts, each bit-equal
/// within its pile. Row ids are row numbers.
fn cost_rows(kind: u8, total: usize) -> Vec<(Vec<u8>, [f64; 4])> {
    let sites = COST_PILES.iter().sum::<usize>() + if kind == 0 { 0 } else { 2 };
    let side = ((total - sites) as f64).sqrt().ceil() as usize;
    let cell = 9000.0 / side as f64;
    let mut rows: Vec<_> = (0..total - sites)
        .map(|i| {
            cost_feature(
                kind,
                [
                    E_LO + (i % side) as f64 * cell,
                    N_LO + (i / side) as f64 * cell,
                ],
                &[0.0],
            )
        })
        .collect();
    for (k, &n) in COST_PILES.iter().enumerate() {
        let first = rows.len();
        rows.extend((0..n).map(|_| cost_feature(kind, cost_site(k), &[0.0])));
        let bits = |r: &(Vec<u8>, [f64; 4])| (r.0.clone(), r.1.map(f64::to_bits));
        assert!(
            rows[first..].iter().all(|r| bits(r) == bits(&rows[first])),
            "the pile of {n} is bit-equal"
        );
    }
    if kind != 0 {
        rows.push(cost_feature(kind, cost_site(5), &[0.0, 1.0]));
        rows.push(cost_feature(kind, cost_site(6), &[0.0; 25]));
    }
    assert_eq!(rows.len(), total);
    rows
}

fn write_cost_file(name: &str, kind: u8, total: usize, declared: &str) {
    write_rows(name, cost_rows(kind, total), declared);
}

/// The three cost files for the hover's cost run (form sections 3 and 6): measured only, no outcome declared.
// RECORDED MUTATION for "generate_the_cost_points_fixture": the pile loop of `cost_rows` takes `cost_site(k)[0] + (j % 2) as f64 * 1e-6` for the row `j` of a pile, so a pile of 2 or more is no longer bit-equal. OBSERVED at commit 7523db8ae: the test failed at the assertion "the pile of 2 is bit-equal", and the edit was reverted.
#[test]
#[ignore = "generates a real file for the cost run; not part of the default suite"]
fn generate_the_cost_points_fixture() {
    write_cost_file("points-cost-1m.parquet", 0, 1_000_000, "Point");
}

// RECORDED MUTATION for "generate_the_cost_lines_fixture": the same mutation as the points file's, which `cost_rows` shares with the line file. OBSERVED at commit 7523db8ae: the line file's test failed at the assertion "the pile of 2 is bit-equal", and the edit was reverted.
#[test]
#[ignore = "generates a real file for the cost run; not part of the default suite"]
fn generate_the_cost_lines_fixture() {
    write_cost_file("lines-cost-100k.parquet", 1, 100_000, "MultiLineString");
}

// RECORDED MUTATION for "generate_the_cost_polygons_fixture": the same mutation as the points file's, which `cost_rows` shares with the polygon file. OBSERVED at commit 7523db8ae: the polygon file's test failed at the assertion "the pile of 2 is bit-equal", and the edit was reverted.
#[test]
#[ignore = "generates a real file for the cost run; not part of the default suite"]
fn generate_the_cost_polygons_fixture() {
    write_cost_file("polygons-cost-100k.parquet", 2, 100_000, "MultiPolygon");
}

// The seeds of Amendment 4 of the several-features form (section B item 2): each order and each place comes from one splitmix generator started at one of these.
const SHUFFLED_LINES_SEED: u64 = 0x2056_5346_4C49_0001;
const SHUFFLED_POINTS_SEED: u64 = 0x2056_5346_5054_0001;
const LONG_LINES_SEED: u64 = 0x2056_5346_4C4F_0001;

/// The splitmix64 step of `SplitMix64` in `engine/src/fixture.rs` (private there), and the unit draw built on it.
struct SplitMix64(u64);
impl SplitMix64 {
    fn next(&mut self) -> u64 {
        self.0 = self.0.wrapping_add(0x9E37_79B9_7F4A_7C15);
        let mut z = self.0;
        z = (z ^ (z >> 30)).wrapping_mul(0xBF58_476D_1CE4_E5B9);
        z = (z ^ (z >> 27)).wrapping_mul(0x94D0_49BB_1331_11EB);
        z ^ (z >> 31)
    }
    fn unit(&mut self) -> f64 {
        (self.next() >> 11) as f64 * (1.0 / (1u64 << 53) as f64)
    }
}

/// The rows of a cost file, all of them and no other, in one random order fixed by `seed` (one Fisher-Yates shuffle). Row ids are row numbers, so they follow the new order.
fn write_shuffled_cost_file(name: &str, kind: u8, total: usize, declared: &str, seed: u64) {
    let ordered = cost_rows(kind, total);
    let mut shuffled = ordered.clone();
    let mut rng = SplitMix64(seed);
    for i in (1..shuffled.len()).rev() {
        shuffled.swap(i, (rng.next() % (i as u64 + 1)) as usize);
    }
    let key = |r: &(Vec<u8>, [f64; 4])| (r.0.clone(), r.1.map(f64::to_bits));
    let (mut a, mut b): (Vec<_>, Vec<_>) = (
        ordered.iter().map(key).collect(),
        shuffled.iter().map(key).collect(),
    );
    assert!(
        shuffled.len() == total && a.iter().zip(&b).any(|(x, y)| x != y),
        "the order is not the ordered one"
    );
    a.sort();
    b.sort();
    assert!(
        a == b,
        "the shuffled rows are the ordered rows, none missing and none twice"
    );
    write_rows(name, shuffled, declared);
}

/// The shuffled line cost file (Amendment 4 of the form, section B item 2): the rows of `lines-cost-100k.parquet` in one random order.
// RECORDED MUTATION for "generate_the_shuffled_cost_lines_fixture": `shuffled[0] = shuffled[1].clone();` follows the shuffle in `write_shuffled_cost_file`, so one row is written twice in place of another. OBSERVED on 2fe546498 with this change applied: the test failed at the assertion "the shuffled rows are the ordered rows, none missing and none twice", and the edit was reverted.
#[test]
#[ignore = "generates a real file for the cost run; not part of the default suite"]
fn generate_the_shuffled_cost_lines_fixture() {
    write_shuffled_cost_file(
        "lines-cost-shuffled-100k.parquet",
        1,
        100_000,
        "MultiLineString",
        SHUFFLED_LINES_SEED,
    );
}

/// The shuffled point cost file (Amendment 4 of the form, section B item 2): the rows of `points-cost-1m.parquet` in one random order.
// RECORDED MUTATION for "generate_the_shuffled_cost_points_fixture": the same edit as the line file's, which `write_shuffled_cost_file` shares with it. OBSERVED on 2fe546498 with this change applied: the test failed at the assertion "the shuffled rows are the ordered rows, none missing and none twice", and the edit was reverted.
#[test]
#[ignore = "generates a real file for the cost run; not part of the default suite"]
fn generate_the_shuffled_cost_points_fixture() {
    write_shuffled_cost_file(
        "points-cost-shuffled-1m.parquet",
        0,
        1_000_000,
        "Point",
        SHUFFLED_POINTS_SEED,
    );
}

/// The long-lines file (Amendment 4 of the form, section B item 2): 20,000 straight lines of 50 vertices at equal steps, 900 m from the first vertex to the last, each one MultiLineString part, in a square of 9,000 m from (`E_LO`, `N_LO`).
/// A line's middle is drawn in the square shrunk by 450 m on every side and its course is drawn from the full circle; each end lies 450 m from the middle, so at most 450 m along each axis, and every vertex lies between the ends, so the whole line lies in the square.
/// The rows stand in the order in which they are made.
// RECORDED MUTATION for "generate_the_long_lines_fixture": `lines[0][3][0] = E_LO + 9_100.0;` is set before the checks, so one vertex lies outside the square. OBSERVED on 2fe546498 with this change applied: the test failed at the assertion "every line lies in the square", and the edit was reverted.
#[test]
#[ignore = "generates a real file for the cost run; not part of the default suite"]
fn generate_the_long_lines_fixture() {
    use spatial_engine::fixture::encode_multilinestring;
    let mut rng = SplitMix64(LONG_LINES_SEED);
    let lines: Vec<Vec<[f64; 2]>> = (0..20_000)
        .map(|_| {
            let (cx, cy) = (
                E_LO + 450.0 + 8_100.0 * rng.unit(),
                N_LO + 450.0 + 8_100.0 * rng.unit(),
            );
            let course = std::f64::consts::TAU * rng.unit();
            let (dx, dy) = (450.0 * course.cos(), 450.0 * course.sin());
            (0..50)
                .map(|i| {
                    let t = i as f64 / 49.0;
                    [cx - dx + 2.0 * dx * t, cy - dy + 2.0 * dy * t]
                })
                .collect()
        })
        .collect();
    for line in &lines {
        let length: f64 = line
            .windows(2)
            .map(|w| (w[1][0] - w[0][0]).hypot(w[1][1] - w[0][1]))
            .sum();
        assert!(line.len() == 50, "every line has 50 vertices");
        assert!(
            line.iter().all(|p| (E_LO..=E_LO + 9_000.0).contains(&p[0])
                && (N_LO..=N_LO + 9_000.0).contains(&p[1])),
            "every line lies in the square"
        );
        assert!((length - 900.0).abs() < 1e-6, "every line is 900 m long");
    }
    let rows: Vec<_> = lines
        .iter()
        .map(|line| (encode_multilinestring(&[line.clone()]), cover(line.iter())))
        .collect();
    write_rows("lines-long-20k.parquet", rows, "MultiLineString");
}

// The seed of the nested file of Amendment 5 of the several-features form (part H): the waviness phase and the order of the rows come from one splitmix generator started at it.
const NESTED_LINES_SEED: u64 = 0x2056_5346_4E45_0001;

/// The nested long-lines file (Amendment 5 of the form, part H): 2,000 closed lines, each one MultiLineString part of 500 vertices, the last equal to the first, so 1,000,000 vertices, round the centre of the square of 9,000 m from (`E_LO`, `N_LO`).
/// The other 499 stand at the same equal angles in every line. The radii rise in equal steps from 300 m to 4,350 m, and one waviness, the radius times 1 + 0.03 sin(8 x angle + phase) with its phase from the seed, is the same for all, so that no two lines meet.
/// The rows stand in one random order from the seed.
// RECORDED MUTATION for "generate_the_nested_lines_fixture": the radius of line 7 is taken as the radius of line 6 (`let line = if line == 7 { 6 } else { line };` first in the `radius` closure), so that two lines lie on each other. OBSERVED at a484029dbf00d54b7d7d52f82f40ec031638aec3 on the uncommitted tree: FAILED -- the assertion "each line lies outside the one before at every angle" panicked. Reverted after observing.
#[test]
#[ignore = "generates a real file for the cost run; not part of the default suite"]
fn generate_the_nested_lines_fixture() {
    use spatial_engine::fixture::encode_multilinestring;
    const LINES: usize = 2_000;
    const DISTINCT: usize = 499;
    let centre = [E_LO + 4_500.0, N_LO + 4_500.0];
    let mut rng = SplitMix64(NESTED_LINES_SEED);
    let phase = std::f64::consts::TAU * rng.unit();
    let angle = |i: usize| std::f64::consts::TAU * i as f64 / DISTINCT as f64;
    let radius = |line: usize, i: usize| {
        let base = 300.0 + (4_350.0 - 300.0) * line as f64 / (LINES - 1) as f64;
        base * (1.0 + 0.03 * (8.0 * angle(i) + phase).sin())
    };
    let ordered: Vec<Vec<[f64; 2]>> = (0..LINES)
        .map(|line| {
            let mut ring: Vec<[f64; 2]> = (0..DISTINCT)
                .map(|i| {
                    let r = radius(line, i);
                    [centre[0] + r * angle(i).cos(), centre[1] + r * angle(i).sin()]
                })
                .collect();
            ring.push(ring[0]);
            ring
        })
        .collect();
    let from_centre = |p: &[f64; 2]| (p[0] - centre[0]).hypot(p[1] - centre[1]);
    assert_eq!(ordered.len(), LINES, "2,000 lines");
    assert!(
        ordered.iter().all(|l| l.len() == DISTINCT + 1),
        "every line has 500 vertices"
    );
    assert_eq!(
        ordered.iter().map(Vec::len).sum::<usize>(),
        1_000_000,
        "1,000,000 vertices"
    );
    assert!(
        ordered.iter().all(|l| l[0].map(f64::to_bits) == l[DISTINCT].map(f64::to_bits)),
        "every line is closed"
    );
    assert!(
        ordered.iter().flatten().all(|p| (E_LO..=E_LO + 9_000.0).contains(&p[0])
            && (N_LO..=N_LO + 9_000.0).contains(&p[1])),
        "every line lies in the square"
    );
    assert!(
        ordered
            .windows(2)
            .all(|w| (0..DISTINCT).all(|i| from_centre(&w[1][i]) > from_centre(&w[0][i]))),
        "each line lies outside the one before at every angle"
    );
    let rows: Vec<_> = ordered
        .iter()
        .map(|line| (encode_multilinestring(&[line.clone()]), cover(line.iter())))
        .collect();
    let mut shuffled = rows.clone();
    for i in (1..shuffled.len()).rev() {
        shuffled.swap(i, (rng.next() % (i as u64 + 1)) as usize);
    }
    let key = |r: &(Vec<u8>, [f64; 4])| (r.0.clone(), r.1.map(f64::to_bits));
    let (mut a, mut b): (Vec<_>, Vec<_>) = (rows.iter().map(key).collect(), shuffled.iter().map(key).collect());
    assert!(a.iter().zip(&b).any(|(x, y)| x != y), "the order is not the ordered one");
    a.sort();
    b.sort();
    assert!(a == b, "every row is written once");
    write_rows("lines-nested-2k.parquet", shuffled, "MultiLineString");
}
