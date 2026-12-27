// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! T1–T11 of `engine/LOD-PREREGISTRATION.md` §4 (T11 added by that file's Amendment 2), each with
//! the mutation §4 declares recorded above it as `RECORDED MUTATION`.
//!
//! **The fixture is `polygons-100k`, read by absolute path** from the shared target directory this
//! tree's measurement fixtures live in (`target/fixtures/slice-budgets/`, the path
//! `kernel/tests/slice_budgets.rs:472` writes and `LOD-PREREGISTRATION.md` §3 names). It is
//! regenerated from the same seeded spec if it is not there, so this file never silently measures a
//! different dataset — and never rewrites one that is.
//!
//! **`parcels-5gb` is not run here.** §3's 5 GB rows are `#[ignore]`d and fixture-gated, in the
//! shape this crate already uses for its 5 GB work (`engine/tests/import_layout_5gb_fixtures.rs`),
//! and they are the tester's to run.
//!
//! **No number in this file is a performance claim.** T6 asserts one declared ceiling
//! (`LOD_CANCEL_OBSERVED_CEILING_MS`, `docs/08`'s existing budget restated) on a single sample; a
//! single sample is not a p50/p95 and nothing here reports one. Wall time is never asserted.

use std::path::{Path, PathBuf};
use std::sync::{Mutex, OnceLock};

use arrow::array::{
    Array, ArrayRef, BinaryArray, BinaryBuilder, StructArray, UInt64Array, UInt64Builder,
};
use arrow::datatypes::{DataType, Field, Fields, Schema};
use arrow::record_batch::RecordBatch;
use geo::{Simplify, SimplifyVwPreserve, Validation};
use geo_traits::to_geo::ToGeoGeometry;
use parquet::arrow::arrow_reader::ParquetRecordBatchReaderBuilder;
use parquet::arrow::ArrowWriter;
use parquet::basic::Compression;
use parquet::file::metadata::KeyValue;
use parquet::file::properties::WriterProperties;

use spatial_engine::cancel::CancelToken;
use spatial_engine::dataset::Dataset;
use spatial_engine::error::EngineError;
use spatial_engine::fixture::{write_geoparquet, CoordinateDomain, CrsMode, FixtureSpec};
use spatial_engine::identity::IdentityDeclaration;
use spatial_engine::lod::{
    LodTierKey, TierBatch, TierBuildProgress, TierMiss, TierSet, LOD_BUILD_WORKERS,
    LOD_BUILD_WORKERS_ARM_S, LOD_CRS_NOT_LINEAR, LOD_CRS_UNIT_UNDECLARED,
    LOD_MIN_TRIANGLE_AREA_LADDER, LOD_TIER_COUNT, LOD_TIER_LARGER_THAN_SOURCE, LOD_TIER_ROOT,
    LOD_TIER_STALE,
};
use spatial_engine::PoolConfig;

// ---------------------------------------------------------------------------------------------
// The fixture, and the ladder every shared test reads.
//
// `polygons_100k()` itself is shared across this suite and `lod_tier_cancellation.rs` and
// `lod_tier_measurements.rs` — `engine/tests/common/mod.rs`, which cargo's `tests/*.rs`
// auto-discovery does not compile as its own test binary because it lives in a subdirectory. Its
// regeneration is serialized and published atomically; see its doc comment for why, and
// `two_concurrent_callers_of_an_absent_fixture_both_get_the_complete_file` below for the proof.
// ---------------------------------------------------------------------------------------------

mod common;
use common::{build_tiers, polygons_100k, tier_run_root};

/// §3's `parcels-5gb`, for the `#[ignore]`d rows only.
const PARCELS_5GB: &str =
    r"C:\dev\spatial-ide\target\slice-evidence\scale-pass\parcels-5gb.parquet";

struct Ladder {
    set: TierSet,
    source_ids: Vec<u64>,
}

/// The one ladder every shared test reads — built once per test binary, with arm P's declared worker
/// count, over a tier directory this run removed first so the build is a build and not a reuse.
fn ladder() -> &'static Ladder {
    static LADDER: OnceLock<Ladder> = OnceLock::new();
    LADDER.get_or_init(|| {
        let path = polygons_100k();
        let source = Dataset::open(&path).expect("open polygons-100k");
        let cancel = CancelToken::new();
        // A previous run's tiers would be *admitted* (that is the point of the key), and then this
        // suite would assert over files it did not write.
        clear_tier_directory(&source, &cancel);
        let set = build_tiers(&source, LOD_BUILD_WORKERS, &cancel, None)
            .expect("build the polygons-100k ladder");
        let source_ids = read_ids(&path, "id");
        Ladder { set, source_ids }
    })
}

/// Remove whatever is in this source's tier directory, so a build is not silently a reuse.
fn clear_tier_directory(source: &Dataset, cancel: &CancelToken) {
    let (hash, _ms) = spatial_engine::index::content_hash(source.path(), cancel).expect("hash");
    let dir = tier_run_root().join(LOD_TIER_ROOT).join(hash);
    if dir.exists() {
        std::fs::remove_dir_all(&dir).expect("clear the tier directory");
    }
}

// ---------------------------------------------------------------------------------------------
// The fixture's own regeneration race, proved directly against `common::polygons_100k` — not a
// numbered T (`LOD-PREREGISTRATION.md` §4): this is about the test fixture's own concurrency
// safety, not about a tier the builder produces.
//
// **`#[ignore]`d, deliberately, unlike every T above.** `POLYGONS_100K` is one absolute path shared
// by every test in this binary (and by `lod_tier_cancellation.rs` and `lod_tier_measurements.rs` —
// it is not resolved under `CARGO_TARGET_DIR` or `CARGO_MANIFEST_DIR`, so it is the *same* file
// regardless of worktree). `ladder()`'s callers and `the_rejected_simplifier_...` and
// `wkb_writer_round_trips_the_first_tier_written` each call `polygons_100k()` and then, moments
// later, open that same path directly; `polygons_100k()`'s lock guarantees the file is complete the
// instant any of those calls *returns*, but guarantees nothing about what a *different* thread does
// to the path afterward. A first version of this test deleted the fixture unconditionally at its own
// start, which is exactly such a thing — run un-ignored alongside the rest of this suite, it raced
// two sibling tests' own reads and failed them both (`engine_opens_its_own_tier`,
// `the_rejected_simplifier_is_the_one_that_emits_invalid_polygons`, both "No files found" /
// `NotFound`, observed on this machine in that configuration). `#[ignore]` is what keeps this test's
// own deletion from ever running at the same time as a sibling's read of the same shared path; run it
// by itself, as the message below says. It empties the path for the same reason today — moving the
// fixture aside rather than deleting it outright, and restoring it (`FixtureAside`, below) — so the
// `#[ignore]` reasoning is unchanged: nothing under `POLYGONS_100K` may be read by a sibling while
// this test runs (`LOD-PREREGISTRATION.md` §10 Amendment 11).
//
// The suite-wide version of the same proof — regeneration racing for real, under the suite's own
// parallel tests, with nothing deleting the fixture *while the suite is running* — is the "green
// twice" evidence run: delete `polygons-100k.parquet` once, *before* `cargo test` starts, then run
// the un-ignored suite. Every caller that reaches `polygons_100k()` from an absent fixture is then
// racing the *lock*, not a sibling's mid-flight read.
// ---------------------------------------------------------------------------------------------

/// A whole-file SHA-256, read streaming rather than loaded whole (the fixture is 151 MB).
fn sha256_of_file(path: &Path) -> String {
    use sha2::{Digest, Sha256};
    let mut file = std::fs::File::open(path).expect("open for hashing");
    let mut hasher = Sha256::new();
    std::io::copy(&mut file, &mut hasher).expect("hash");
    format!("{:x}", hasher.finalize())
}

/// Moves the fixture at `original` aside for the lifetime of this guard and restores it on every
/// exit path the process itself unwinds through — including a panic mid-test, since `Drop` still
/// runs during unwind — so the proof test below never leaves the tester's own hash-recorded
/// fixture deleted or replaced by whatever this run regenerated under the same name. An abort or a
/// kill is not such a path: `Drop` does not run, and the fixture stays at `<original>.aside.<pid>`
/// (`LOD-PREREGISTRATION.md` §10 Amendment 12(c)).
///
/// Constructing this asserts the fixture is present: the proof test moves the *tester's* copy aside
/// and back, it does not create one from nothing, and a missing fixture here is a misconfigured
/// run, not something this guard should silently paper over by proceeding anyway.
struct FixtureAside {
    original: PathBuf,
    aside: PathBuf,
}

impl FixtureAside {
    fn take(original: &Path) -> Self {
        assert!(
            original.is_file(),
            "the fixture must already be present at {} for this test to move it aside and back; \
             run `common::polygons_100k()` once (any other test in this binary does) before this \
             one, or check the tester's evidence for why it is absent",
            original.display()
        );
        let aside = PathBuf::from(format!(
            "{}.aside.{}",
            original.display(),
            std::process::id()
        ));
        std::fs::rename(original, &aside).expect("move the fixture aside");
        Self {
            original: original.to_path_buf(),
            aside,
        }
    }
}

impl Drop for FixtureAside {
    fn drop(&mut self) {
        // Whatever this run published under the original name is discarded; the tester's fixture,
        // moved aside at construction, is what this test leaves behind.
        let _ = std::fs::remove_file(&self.original);
        if let Err(e) = std::fs::rename(&self.aside, &self.original) {
            // A panicking Drop during an unwind aborts the process (a double panic) — report instead,
            // and say exactly where the tester's fixture actually ended up so it is not lost silently.
            eprintln!(
                "FixtureAside::drop: failed to restore {} from {}: {e} — the tester's fixture is \
                 still at {}",
                self.original.display(),
                self.aside.display(),
                self.aside.display()
            );
        }
    }
}

// RECORDED MUTATION: in `engine/tests/common/mod.rs`, remove the lock-acquisition line —
// `engine/tests/common/mod.rs:68` @ a3f5f2e28d39
// sha256:7ab72429b281ae83ac58e4a5b2aaa25bb45a697c076196a775f62fb33848923f — from `polygons_100k`
// (the temporary-path write, the generation counter and the rename are all left exactly as they
// are) → two_concurrent_callers_of_an_absent_fixture_both_get_the_complete_file fails on its last
// assertion. **Observed at commit 43a3039**, fixture deleted first. At that commit the line was
// `engine/tests/common/mod.rs:55` @ 43a3039a3a4d
// sha256:75855d7b077133b4f9369f609cedc7785fd3fe6238f00c6e7ab5b30ad683abbb — the assertion sat at
// `engine/tests/lod_tier_builder.rs:187:5` (this file's line numbers at that commit):
//   thread 'two_concurrent_callers_of_an_absent_fixture_both_get_the_complete_file' panicked at
//   engine\tests\lod_tier_builder.rs:187:5:
//   assertion `left == right` failed: two concurrent callers of an absent fixture triggered 2
//   generation(s); the lock exists so every caller but the first waits for the one already in
//   flight instead of starting its own
//     left: 2
//    right: 1
// The size and sha256 assertions above it still passed in that run — on this machine's NTFS two
// threads writing the *same deterministic* bytes to one temporary name did not corrupt it. That
// is why this test does not rely on corruption: it is `generations_performed()`'s count, not the
// file's content, that only the lock keeps at one. Not re-run at this commit; unit-only.
#[test]
#[ignore = "moves the one polygons-100k.parquet every test in this binary (and the other two LOD \
            suites) shares aside and restores it on exit paths the process unwinds through; no \
            other cargo test anywhere on this machine may read \
            C:\\dev\\spatial-ide\\target\\fixtures\\slice-budgets\\polygons-100k.parquet, whatever \
            its CARGO_TARGET_DIR (the path is absolute and shared by the three LOD binaries and \
            kernel/tests/slice_budgets.rs): cargo test -p spatial-engine --test lod_tier_builder \
            -- --ignored --exact \
            two_concurrent_callers_of_an_absent_fixture_both_get_the_complete_file --nocapture"]
fn two_concurrent_callers_of_an_absent_fixture_both_get_the_complete_file() {
    let path = PathBuf::from(common::POLYGONS_100K);
    let _aside = FixtureAside::take(&path);
    assert!(
        !path.is_file(),
        "the fixture must be absent for this test to exercise regeneration"
    );
    let before = common::generations_performed();

    // Each thread reads back its *own* view of the file the instant its own call to
    // `polygons_100k()` returns, rather than the test reading the path once after both threads have
    // joined — that is what "both threads get a complete file" checks: not that the path is correct
    // eventually, but that every return of `polygons_100k()` is already backed by a complete file.
    let (a, b) = std::thread::scope(|scope| {
        let read_back = || {
            let p = polygons_100k();
            let bytes = std::fs::metadata(&p)
                .expect("stat the published fixture")
                .len();
            let sha = sha256_of_file(&p);
            (p, bytes, sha)
        };
        let ta = scope.spawn(read_back);
        let tb = scope.spawn(read_back);
        (ta.join().expect("thread a"), tb.join().expect("thread b"))
    });

    // `LOD-PREREGISTRATION.md:146`'s declared table row for `polygons-100k`, and the tester's own
    // recorded hash for the same bytes (`LOD-PREREGISTRATION.md` §10 Amendment 10(e)).
    const DECLARED_BYTES: u64 = 151_812_642;
    const DECLARED_SHA256: &str =
        "9ecd79242ac7d99e09f1989c8c124fd53dcd697689546ec6013949f806ca6043";
    assert_eq!(a.0, path, "thread a's path is the fixture's own path");
    assert_eq!(b.0, path, "thread b's path is the fixture's own path");
    assert_eq!(
        a.1, DECLARED_BYTES,
        "thread a's file is the declared, complete size"
    );
    assert_eq!(
        b.1, DECLARED_BYTES,
        "thread b's file is the declared, complete size"
    );
    assert_eq!(
        a.2, b.2,
        "both threads read back the same bytes from the one file this function ever publishes"
    );
    assert_eq!(
        a.2, DECLARED_SHA256,
        "the regenerated bytes are the same bytes the tester recorded, not merely the same as \
         each other"
    );

    let generated = common::generations_performed() - before;
    assert_eq!(
        generated, 1,
        "two concurrent callers of an absent fixture triggered {generated} generation(s); the lock \
         exists so every caller but the first waits for the one already in flight instead of \
         starting its own"
    );
}

// ---------------------------------------------------------------------------------------------
// Small helpers: read back what was written, without going through the code under test.
// ---------------------------------------------------------------------------------------------

fn read_ids(path: &Path, id_column: &str) -> Vec<u64> {
    let file = std::fs::File::open(path).expect("open for ids");
    let reader = ParquetRecordBatchReaderBuilder::try_new(file)
        .expect("reader")
        .with_batch_size(8192)
        .build()
        .expect("build reader");
    let mut out = Vec::new();
    for batch in reader {
        let batch = batch.expect("batch");
        let idx = batch.schema().index_of(id_column).expect("id column");
        let a = batch
            .column(idx)
            .as_any()
            .downcast_ref::<UInt64Array>()
            .expect("id column is UInt64");
        out.extend((0..a.len()).map(|i| a.value(i)));
    }
    out
}

fn read_polygons(path: &Path) -> Vec<geo::Polygon<f64>> {
    let file = std::fs::File::open(path).expect("open for geometry");
    let reader = ParquetRecordBatchReaderBuilder::try_new(file)
        .expect("reader")
        .with_batch_size(8192)
        .build()
        .expect("build reader");
    let mut out = Vec::new();
    for batch in reader {
        let batch = batch.expect("batch");
        let idx = batch
            .schema()
            .index_of("geometry")
            .expect("geometry column");
        let a = batch
            .column(idx)
            .as_any()
            .downcast_ref::<BinaryArray>()
            .expect("geometry is a binary column");
        for i in 0..a.len() {
            let parsed = wkb::reader::read_wkb(a.value(i)).expect("parse WKB");
            match parsed.try_to_geometry().expect("non-empty geometry") {
                geo::Geometry::Polygon(p) => out.push(p),
                other => panic!("tier row {i} is not a Polygon: {other:?}"),
            }
        }
    }
    out
}

fn ring_vertex_counts(p: &geo::Polygon<f64>) -> Vec<usize> {
    let mut v = vec![p.exterior().0.len()];
    for i in p.interiors() {
        v.push(i.0.len());
    }
    v
}

/// A closed ring of `n` vertices on a circle — dense enough that the ladder's coarser rungs actually
/// remove vertices, which is what keeps each tier of a small fixture under the per-tier ceiling
/// `LOD_TIER_MAX_RELATIVE_BYTES`. (A source with nothing to simplify is T10's case, not T4's or
/// T5's: its tier gains a covering bbox while its geometry stays the size it was, and the per-tier
/// ceiling refuses it.)
fn dense_circle(cx: f64, cy: f64, r: f64, n: usize) -> Vec<Vec<[f64; 2]>> {
    let mut ring: Vec<[f64; 2]> = (0..n)
        .map(|i| {
            let a = (i as f64) * std::f64::consts::TAU / (n as f64);
            [cx + r * a.cos(), cy + r * a.sin()]
        })
        .collect();
    ring.push(ring[0]);
    vec![ring]
}

/// A minimal GeoParquet written by this test, so a source with an arbitrary `geo` key can exist
/// without teaching the shipped fixture generator a CRS shape only one test needs.
fn write_source(path: &Path, geo_key: &str, rings: &[(u64, Vec<Vec<[f64; 2]>>)]) {
    write_source_with_ids(path, geo_key, rings, &[("id", 0)]);
}

/// `write_source` with the identity-shaped columns named: each `(name, offset)` is a UInt64 column
/// holding the row's id plus the offset, written ahead of `bbox` and `geometry` in the order given.
fn write_source_with_ids(
    path: &Path,
    geo_key: &str,
    rings: &[(u64, Vec<Vec<[f64; 2]>>)],
    id_columns: &[(&str, u64)],
) {
    std::fs::create_dir_all(path.parent().expect("dir")).expect("dir");
    let mut fields: Vec<std::sync::Arc<Field>> = id_columns
        .iter()
        .map(|(name, _)| std::sync::Arc::new(Field::new(*name, DataType::UInt64, false)))
        .collect();
    fields.push(std::sync::Arc::new(Field::new(
        "bbox",
        DataType::Struct(test_bbox_fields()),
        false,
    )));
    fields.push(std::sync::Arc::new(Field::new(
        "geometry",
        DataType::Binary,
        false,
    )));
    let schema = std::sync::Arc::new(Schema::new(fields));
    let props = WriterProperties::builder()
        .set_compression(Compression::SNAPPY)
        .set_key_value_metadata(Some(vec![KeyValue::new(
            "geo".to_string(),
            geo_key.to_string(),
        )]))
        .build();
    let file = std::fs::File::create(path).expect("create source");
    let mut writer = ArrowWriter::try_new(file, schema.clone(), Some(props)).expect("writer");

    let mut geoms = BinaryBuilder::new();
    let (mut xmin, mut ymin, mut xmax, mut ymax) = (
        arrow::array::Float64Builder::new(),
        arrow::array::Float64Builder::new(),
        arrow::array::Float64Builder::new(),
        arrow::array::Float64Builder::new(),
    );
    for (_, polygon) in rings {
        geoms.append_value(spatial_engine::wkb::encode_polygon(polygon));
        let mut b = [
            f64::INFINITY,
            f64::INFINITY,
            f64::NEG_INFINITY,
            f64::NEG_INFINITY,
        ];
        for ring in polygon {
            for p in ring {
                b[0] = b[0].min(p[0]);
                b[1] = b[1].min(p[1]);
                b[2] = b[2].max(p[0]);
                b[3] = b[3].max(p[1]);
            }
        }
        xmin.append_value(b[0]);
        ymin.append_value(b[1]);
        xmax.append_value(b[2]);
        ymax.append_value(b[3]);
    }
    let bbox: ArrayRef = std::sync::Arc::new(StructArray::new(
        test_bbox_fields(),
        vec![
            std::sync::Arc::new(xmin.finish()) as ArrayRef,
            std::sync::Arc::new(ymin.finish()) as ArrayRef,
            std::sync::Arc::new(xmax.finish()) as ArrayRef,
            std::sync::Arc::new(ymax.finish()) as ArrayRef,
        ],
        None,
    ));
    let mut columns: Vec<ArrayRef> = id_columns
        .iter()
        .map(|(_, offset)| {
            let mut ids = UInt64Builder::with_capacity(rings.len());
            rings
                .iter()
                .for_each(|(id, _)| ids.append_value(*id + *offset));
            std::sync::Arc::new(ids.finish()) as ArrayRef
        })
        .collect();
    columns.push(bbox);
    columns.push(std::sync::Arc::new(geoms.finish()) as ArrayRef);
    let batch = RecordBatch::try_new(schema, columns).expect("batch");
    writer.write(&batch).expect("write");
    writer.close().expect("close");
}

fn test_bbox_fields() -> Fields {
    Fields::from(vec![
        Field::new("xmin", DataType::Float64, false),
        Field::new("ymin", DataType::Float64, false),
        Field::new("xmax", DataType::Float64, false),
        Field::new("ymax", DataType::Float64, false),
    ])
}

fn geo_key(crs_json: &str) -> String {
    format!(
        "{{\"version\":\"1.1.0\",\"primary_column\":\"geometry\",\"columns\":{{\"geometry\":{{\
          \"encoding\":\"WKB\",\"geometry_types\":[\"Polygon\"],\"crs\":{crs_json},\
          \"covering\":{{\"bbox\":{{\"xmin\":[\"bbox\",\"xmin\"],\"ymin\":[\"bbox\",\"ymin\"],\
          \"xmax\":[\"bbox\",\"xmax\"],\"ymax\":[\"bbox\",\"ymax\"]}}}}}}}}}}"
    )
}

/// EPSG:2056 exactly as the pinned ADR-026 catalog carries it.
fn lv95_definition() -> String {
    spatial_engine::crs_catalog::entries()
        .iter()
        .find(|e| e.code == 2056)
        .expect("the pinned catalog carries EPSG:2056")
        .definition
        .clone()
}

fn scratch_dir(name: &str) -> PathBuf {
    let d = PathBuf::from(env!("CARGO_MANIFEST_DIR"))
        .parent()
        .expect("workspace root")
        .join("target/fixtures/lod-tier-builder")
        .join(name);
    let _ = std::fs::remove_dir_all(&d);
    std::fs::create_dir_all(&d).expect("scratch dir");
    d
}

/// Remove the tier directory a small-fixture test created, so this run's tier folder holds only the
/// sets still in use.
fn drop_tiers(set: &TierSet) {
    let _ = std::fs::remove_dir_all(set.directory());
}

// ---------------------------------------------------------------------------------------------
// T1 — O1's hard gate.
// ---------------------------------------------------------------------------------------------

// RECORDED MUTATION: replace `SimplifyVwPreserve` with `geo::Simplify` (RDP) in
// `engine/src/lod.rs::simplify_slice` → tier_build_emits_zero_invalid_polygons fails: at the
// ladder's 5.0 m2 minimum triangle area the builder refuses with `engine.lod_invalid_output` naming feature
// 37926 and `interior ring at index 0 has a self-intersection`, so the ladder never completes and
// the test fails on `build the polygons-100k ladder`. Verified mechanically at unit scale by
// `the_rejected_simplifier_is_the_one_that_emits_invalid_polygons` below, which runs both
// simplifiers over the same five features and asserts the divergence directly.
#[test]
#[cfg_attr(
    not(windows),
    ignore = "boundary: application directories and free space (engine/src/app_dirs.rs, engine/src/lod.rs); deferred by engine/LOD-PREREGISTRATION.md Amendment 8(a)"
)]
fn tier_build_emits_zero_invalid_polygons() {
    let l = ladder();
    assert_eq!(
        l.set.tiers().len(),
        LOD_TIER_COUNT,
        "the ladder is the declared three tiers"
    );
    for outcome in l.set.tiers() {
        let record = outcome.record();
        let mut invalid: Vec<String> = Vec::new();
        for (i, p) in read_polygons(record.path()).iter().enumerate() {
            if !p.is_valid() {
                let errors: Vec<String> = p
                    .validation_errors()
                    .iter()
                    .map(|e| e.to_string())
                    .collect();
                invalid.push(format!("row {i}: {}", errors.join("; ")));
            }
        }
        assert!(
            invalid.is_empty(),
            "tier {} (minimum triangle area {} m2) wrote {} invalid polygon(s): {}",
            record.tier(),
            record.key().min_triangle_area_square_metres,
            invalid.len(),
            invalid.join(" | ")
        );
    }
}

/// The evidence behind T1's mutation, at a scale a test can afford: the five `polygons-100k`
/// features the spike's divergence section names, run through both simplifiers at 5.0 m.
///
/// This is not a second T1 — it is the mutation's own record, mechanically checked rather than
/// asserted in a comment. It reads the fixture read-only and writes nothing.
#[test]
fn the_rejected_simplifier_is_the_one_that_emits_invalid_polygons() {
    let path = polygons_100k();
    let ids = read_ids(&path, "id");
    let polygons = read_polygons(&path);
    let wanted = [37926u64, 40320, 61222, 70483, 74445];
    let mut rdp_invalid = 0usize;
    let mut vw_invalid = 0usize;
    let mut seen = 0usize;
    for (id, p) in ids.iter().zip(polygons.iter()) {
        if !wanted.contains(id) {
            continue;
        }
        seen += 1;
        if !p.simplify(5.0).is_valid() {
            rdp_invalid += 1;
        }
        if !p.simplify_vw_preserve(5.0).is_valid() {
            vw_invalid += 1;
        }
    }
    assert_eq!(
        seen,
        wanted.len(),
        "all five named features are in the fixture"
    );
    assert_eq!(
        vw_invalid, 0,
        "the pre-committed simplifier emits no invalid polygon on these five"
    );
    assert!(
        rdp_invalid > 0,
        "the rejected alternative is what emits invalid polygons here — if it no longer does, T1's \
         declared mutation no longer makes T1 fail and §4 needs a new one"
    );
}

// ---------------------------------------------------------------------------------------------
// T2 — O2's hard gate.
// ---------------------------------------------------------------------------------------------

// RECORDED MUTATION: drop the final row of each written batch in `engine/src/lod.rs::write_tier`
// (`writer.write(&emitted_batch(.., &rows[..rows.len()-1], ..))`) →
// tier_preserves_identity_for_every_row fails: the emitted id set is missing the last id of every
// row group and the assertion names the first missing id ("tier 1 is missing 13 source id(s), first
// 8191").
#[test]
#[cfg_attr(
    not(windows),
    ignore = "boundary: application directories and free space (engine/src/app_dirs.rs, engine/src/lod.rs); deferred by engine/LOD-PREREGISTRATION.md Amendment 8(a)"
)]
fn tier_preserves_identity_for_every_row() {
    let l = ladder();
    let source: std::collections::BTreeSet<u64> = l.source_ids.iter().copied().collect();
    assert_eq!(
        source.len(),
        l.source_ids.len(),
        "the source's own ids are unique"
    );

    for outcome in l.set.tiers() {
        let emitted = read_ids(outcome.record().path(), "id");
        let unique: std::collections::BTreeSet<u64> = emitted.iter().copied().collect();
        assert_eq!(
            unique.len(),
            emitted.len(),
            "tier {} emitted {} duplicate id(s)",
            outcome.record().tier(),
            emitted.len() - unique.len()
        );
        let missing: Vec<u64> = source.difference(&unique).copied().collect();
        assert!(
            missing.is_empty(),
            "tier {} is missing {} source id(s), first {}",
            outcome.record().tier(),
            missing.len(),
            missing[0]
        );
        let extra: Vec<u64> = unique.difference(&source).copied().collect();
        assert!(
            extra.is_empty(),
            "tier {} emitted {} id(s) the source has not",
            outcome.record().tier(),
            extra.len()
        );
        assert_eq!(
            emitted.len() as u64,
            outcome.record().features(),
            "the record counts what was written"
        );
    }
}

// ---------------------------------------------------------------------------------------------
// T3 — O3's hard gate. The cross-module seam: the engine's own open path, from the real shape.
// ---------------------------------------------------------------------------------------------

// RECORDED MUTATION: omit the `geo` key from the written tier's footer metadata
// (`engine/src/lod.rs::tier_footer_metadata` returning only the licence keys) →
// engine_opens_its_own_tier fails: `Dataset::open` returns `EngineError::GeoMetadata` at R-P2
// (`dataset.rs:684-686`) and the test fails by name on "open the tier this engine wrote".
#[test]
#[cfg_attr(
    not(windows),
    ignore = "boundary: application directories and free space (engine/src/app_dirs.rs, engine/src/lod.rs); deferred by engine/LOD-PREREGISTRATION.md Amendment 8(a)"
)]
fn engine_opens_its_own_tier() {
    let l = ladder();
    let source = Dataset::open(polygons_100k()).expect("open the source");
    for outcome in l.set.tiers() {
        let tier = Dataset::open(outcome.record().path()).expect("open the tier this engine wrote");
        assert_eq!(
            tier.crs().identifier(),
            source.crs().identifier(),
            "the tier is in the source's CRS"
        );
        assert_eq!(tier.geometry_column(), source.geometry_column());
        assert_eq!(tier.geoparquet_version(), source.geoparquet_version());
        assert!(
            tier.covering().is_some(),
            "the tier declares its own covering bbox columns"
        );
        assert_eq!(
            tier.identity().source().source_column(),
            source.identity().source().source_column(),
            "the tier carries the source's identity column, by name"
        );
    }
}

// ---------------------------------------------------------------------------------------------
// T4 — never served when the source's content hash changes.
// ---------------------------------------------------------------------------------------------

// RECORDED MUTATION: remove `source_content_hash` from `LodTierKey`'s `PartialEq` (a hand-written
// impl comparing the other four members) → tier_is_not_served_when_source_content_hash_changes
// fails: `record.admit(&key_from_other_bytes, ..)` returns `Ok`, the assertion "a tier built from
// other bytes must not be admitted" fails by name, and a tier built from the old bytes would be
// served for the new ones.
// RECORDED MUTATION (reviewer/architect attempt-1 SHOULD-FIX, §10 Amendment 8 item (i)3): drop the
// re-`stat` on the reuse path in `engine/src/lod.rs::build_tiers` — take `Ok(_admitted) =>
// (Some(found.clone()), None)` again → a_tier_altered_on_disk_is_not_reused_and_the_disclosure_is_the_on_disk_size
// fails by name on "a tier whose bytes changed on disk is not the artifact its record names": the
// altered tier is admitted, `was_rebuilt()` is false, and the disclosed set size is the record's
// stale byte count rather than the bytes on disk.
#[test]
#[cfg_attr(
    not(windows),
    ignore = "boundary: application directories and free space (engine/src/app_dirs.rs, engine/src/lod.rs); deferred by engine/LOD-PREREGISTRATION.md Amendment 8(a)"
)]
fn a_tier_altered_on_disk_is_not_reused_and_the_disclosure_is_the_on_disk_size() {
    let dir = scratch_dir("reuse-restat");
    let path = dir.join("source.parquet");
    let rings: Vec<(u64, Vec<Vec<[f64; 2]>>)> = (0..32u64)
        .map(|i| {
            (
                i,
                dense_circle(2_600_000.0 + i as f64 * 60.0, 1_200_000.0, 20.0, 256),
            )
        })
        .collect();
    write_source(&path, &geo_key(&lv95_definition()), &rings);

    let source = Dataset::open(&path).expect("open");
    let cancel = CancelToken::new();
    let first = build_tiers(&source, LOD_BUILD_WORKERS_ARM_S, &cancel, None).expect("build");
    let tier_one = first.tiers()[0].record().path().to_path_buf();
    let recorded_bytes = first.tiers()[0].record().bytes();

    // The source is untouched, so its key still admits — and every tier is reused.
    let reused = build_tiers(&source, LOD_BUILD_WORKERS_ARM_S, &cancel, None).expect("reuse");
    assert!(
        reused.tiers().iter().all(|t| !t.was_rebuilt()),
        "an unchanged ladder is reused whole"
    );

    // Now the artifact changes under the record: same path, same key, different bytes.
    {
        use std::io::Write;
        let mut f = std::fs::OpenOptions::new()
            .append(true)
            .open(&tier_one)
            .expect("open the tier");
        f.write_all(&[0u8; 4_096]).expect("alter the tier on disk");
    }
    let altered_bytes = std::fs::metadata(&tier_one).expect("stat").len();
    assert_ne!(
        altered_bytes, recorded_bytes,
        "the alteration really changed the file's size"
    );

    let after = build_tiers(&source, LOD_BUILD_WORKERS_ARM_S, &cancel, None).expect("rebuild");
    assert!(
        after.tiers()[0].was_rebuilt(),
        "a tier whose bytes changed on disk is not the artifact its record names"
    );
    assert_eq!(after.tiers()[0].miss(), Some(TierMiss::Absent));
    assert!(
        after.tiers()[1..].iter().all(|t| !t.was_rebuilt()),
        "and the tiers that did not change are still reused"
    );

    // The disclosure is the size on disk, not the size a record remembers.
    let on_disk: u64 = after
        .tiers()
        .iter()
        .map(|t| {
            std::fs::metadata(t.record().path())
                .expect("stat a tier")
                .len()
        })
        .sum();
    assert_eq!(after.total_bytes(), on_disk);
    assert_eq!(after.disk_cost().total_bytes, on_disk);
    for outcome in after.tiers() {
        assert_eq!(
            outcome.record().bytes(),
            std::fs::metadata(outcome.record().path())
                .expect("stat")
                .len(),
            "every disclosed per-tier size is the file's own"
        );
    }
    drop_tiers(&after);
}

// RECORDED MUTATION (§6's instrument, §10 Amendment 8 item (i)9): return `Duration::ZERO` from
// `simplify_slice`'s `max_simplify` instead of the measured maximum →
// a_build_measures_the_largest_single_feature_simplify fails by name on "a build that simplified
// features measures the residual": `max_single_feature_simplify()` is `None`, because the builder
// reports a maximum only when one was actually taken.
#[test]
#[cfg_attr(
    not(windows),
    ignore = "boundary: application directories and free space (engine/src/app_dirs.rs, engine/src/lod.rs); deferred by engine/LOD-PREREGISTRATION.md Amendment 8(a)"
)]
fn a_build_measures_the_largest_single_feature_simplify() {
    let dir = scratch_dir("residual-instrument");
    let path = dir.join("source.parquet");
    // **Deliberately not byte-identical to any other test's source.** The tier directory is keyed by
    // the source's content hash, so two tests whose sources have the same bytes would build, alter
    // and delete tiers in the *same* directory — and this suite runs its tests in parallel threads.
    let rings: Vec<(u64, Vec<Vec<[f64; 2]>>)> = (0..24u64)
        .map(|i| {
            (
                i,
                dense_circle(2_600_000.0 + i as f64 * 70.0, 1_200_000.0, 21.0, 192),
            )
        })
        .collect();
    write_source(&path, &geo_key(&lv95_definition()), &rings);
    let source = Dataset::open(&path).expect("open");
    let cancel = CancelToken::new();

    let built = build_tiers(&source, LOD_BUILD_WORKERS_ARM_S, &cancel, None).expect("build");
    assert!(
        built.tiers().iter().all(|t| t.was_rebuilt()),
        "this ladder was built, not reused"
    );
    let measured = built
        .max_single_feature_simplify()
        .expect("a build that simplified features measures the residual");
    assert!(
        measured > std::time::Duration::ZERO,
        "the instrument reports the call it timed, not a placeholder"
    );

    // §6's instrument is about the *residual* `LOD_CANCEL_OBSERVED_CEILING_MS` declares: one
    // feature's simplify call has no interruption point inside it. The value is reported, never
    // asserted against a budget here — the figure is the tester's (§6, §9), and nothing in this
    // test or in the builder writes it into a file, a comment or a document.
    let reused = build_tiers(&source, LOD_BUILD_WORKERS_ARM_S, &cancel, None).expect("reuse");
    assert!(reused.tiers().iter().all(|t| !t.was_rebuilt()));
    assert!(
        reused.max_single_feature_simplify().is_none(),
        "a run that simplified nothing reports no maximum, rather than a stale or zero one"
    );
    drop_tiers(&built);
}

#[test]
#[cfg_attr(
    not(windows),
    ignore = "boundary: application directories and free space (engine/src/app_dirs.rs, engine/src/lod.rs); deferred by engine/LOD-PREREGISTRATION.md Amendment 8(a)"
)]
fn tier_is_not_served_when_source_content_hash_changes() {
    let dir = scratch_dir("t4");
    let path = dir.join("source.parquet");
    let rings: Vec<(u64, Vec<Vec<[f64; 2]>>)> = (0..64u64)
        .map(|i| {
            (
                i,
                dense_circle(2_600_000.0 + i as f64 * 60.0, 1_200_000.0, 20.0, 256),
            )
        })
        .collect();
    write_source(&path, &geo_key(&lv95_definition()), &rings);

    let source = Dataset::open(&path).expect("open");
    let cancel = CancelToken::new();
    let set = build_tiers(&source, LOD_BUILD_WORKERS_ARM_S, &cancel, None).expect("build");

    // (a) The key is what decides. Same file, same heuristic, one different content hash.
    let record = set.tiers()[0].record();
    let other = LodTierKey::new(
        "0000000000000000000000000000000000000000000000000000000000000000",
        record.key().min_triangle_area_square_metres,
        record.key().id_column.clone(),
    );
    let validity = spatial_engine::index::ValidityHeuristic::of(&path);
    let refused = record.admit(&other, validity.as_ref());
    match refused {
        Ok(_) => panic!("a tier built from other bytes must not be admitted"),
        Err(stale) => assert_eq!(stale.miss(), TierMiss::KeyMismatch),
    }
    // The same record admits for its own key — otherwise the assertion above would be vacuous.
    assert!(
        record.admit(record.key(), validity.as_ref()).is_ok(),
        "its own key still admits"
    );

    // (b) End to end: an unchanged source reuses; a rewritten one is a miss and is rebuilt.
    let again = build_tiers(&source, LOD_BUILD_WORKERS_ARM_S, &cancel, None).expect("reuse");
    assert!(
        again.tiers().iter().all(|t| !t.was_rebuilt()),
        "an unchanged source admits its own tiers rather than rebuilding them"
    );

    let mut changed = rings.clone();
    changed.push((999, dense_circle(2_600_000.0, 1_200_400.0, 20.0, 256)));
    write_source(&path, &geo_key(&lv95_definition()), &changed);
    let source2 = Dataset::open(&path).expect("reopen");
    let rebuilt = build_tiers(&source2, LOD_BUILD_WORKERS_ARM_S, &cancel, None).expect("rebuild");
    assert_ne!(
        rebuilt.source_content_hash(),
        set.source_content_hash(),
        "the source changed"
    );
    assert!(
        rebuilt
            .tiers()
            .iter()
            .all(|t| t.miss() == Some(TierMiss::Absent)),
        "a tier built from the old bytes is not served for the new ones"
    );
    drop_tiers(&set);
    drop_tiers(&rebuilt);
}

// ---------------------------------------------------------------------------------------------
// T5 — structural: a stale-tier batch cannot exist without the label.
// ---------------------------------------------------------------------------------------------

// RECORDED MUTATION: add a second constructor for a stale-tier batch that does not set the label
// (e.g. `pub fn from_stale_unlabelled(tier: u8, rows: u64) -> Self { Self { tier, rows, label:
// TierLabel::Resident(tier) } }` in `engine/src/lod.rs`'s `impl TierBatch`) →
// a_stale_tier_batch_cannot_exist_without_the_stale_label fails: the structural half counts three
// constructors where the type's contract allows two and reports "a constructor of TierBatch that
// does not derive its label from a witness".
#[test]
#[cfg_attr(
    not(windows),
    ignore = "boundary: application directories and free space (engine/src/app_dirs.rs, engine/src/lod.rs); deferred by engine/LOD-PREREGISTRATION.md Amendment 8(a)"
)]
fn a_stale_tier_batch_cannot_exist_without_the_stale_label() {
    let dir = scratch_dir("t5");
    let path = dir.join("source.parquet");
    let rings: Vec<(u64, Vec<Vec<[f64; 2]>>)> = (0..16u64)
        .map(|i| {
            (
                i,
                dense_circle(2_600_000.0 + i as f64 * 60.0, 1_200_000.0, 20.0, 256),
            )
        })
        .collect();
    write_source(&path, &geo_key(&lv95_definition()), &rings);
    let source = Dataset::open(&path).expect("open");
    let cancel = CancelToken::new();
    let set = build_tiers(&source, LOD_BUILD_WORKERS_ARM_S, &cancel, None).expect("build");
    let record = set.tiers()[0].record();

    // Behavioural half: the only way to a stale-tier batch is through the witness the rejection
    // produced, and that path always labels it.
    let stale = record
        .admit(
            &LodTierKey::new(
                "deadbeef",
                record.key().min_triangle_area_square_metres,
                record.key().id_column.clone(),
            ),
            spatial_engine::index::ValidityHeuristic::of(&path).as_ref(),
        )
        .expect_err("a mismatched key is a miss");
    let batch = TierBatch::from_stale(&stale, 42);
    assert!(batch.is_stale());
    assert_eq!(batch.label().as_str(), LOD_TIER_STALE);
    assert_eq!(batch.rows(), 42);

    let admitted = record
        .admit(
            record.key(),
            spatial_engine::index::ValidityHeuristic::of(&path).as_ref(),
        )
        .expect("its own key admits");
    let resident = TierBatch::from_admitted(&admitted, 42);
    assert!(!resident.is_stale());
    assert_eq!(
        resident.label().as_str(),
        format!("lod.tier_resident{{{}}}", record.tier())
    );

    // Structural half: there is no third way in. Every constructor in `impl TierBatch` takes a
    // witness and sets the label from it; none takes a `TierLabel`. A new constructor that skipped
    // the witness would be the block-on-sight of §8 item 5, and this is what notices it.
    let source_text =
        std::fs::read_to_string(PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("src/lod.rs"))
            .expect("read lod.rs");
    let block = source_text
        .split("impl TierBatch {")
        .nth(1)
        .expect("lod.rs declares `impl TierBatch`")
        .split("\n}\n")
        .next()
        .expect("the impl block ends");
    let constructors: Vec<&str> = block
        .lines()
        .filter(|l| l.contains("pub fn ") && l.contains("-> Self"))
        .collect();
    assert_eq!(
        constructors.len(),
        2,
        "a constructor of TierBatch that does not derive its label from a witness: {constructors:?}"
    );
    assert!(
        constructors
            .iter()
            .all(|c| c.contains("&AdmittedTier") || c.contains("&StaleTier")),
        "every TierBatch constructor takes an admission witness: {constructors:?}"
    );
    assert!(
        !block.contains("label: TierLabel)") && !block.contains("label: &TierLabel"),
        "no TierBatch constructor takes a label as a parameter"
    );
    drop_tiers(&set);
}

// T6 — `cancel_observed_within_the_declared_ceiling` — lives in its own test binary,
// `engine/tests/lod_tier_cancellation.rs`. It cancels a build of the *same* fixture. Each binary
// builds below its own process's tier folder (`common::tier_run_root`), so the two do not assert
// over each other's files, in either order or at once.

// ---------------------------------------------------------------------------------------------
// T7 — O4, the row order §2d rules on.
// ---------------------------------------------------------------------------------------------

// RECORDED MUTATION: reverse each emitted batch before writing it in
// `engine/src/lod.rs::write_tier` (`rows.reverse();` before `emitted_batch`) →
// tier_writer_does_not_reorder_rows fails naming the first differing row ("tier 1 row 0: source id
// 0, tier id 8191").
#[test]
#[cfg_attr(
    not(windows),
    ignore = "boundary: application directories and free space (engine/src/app_dirs.rs, engine/src/lod.rs); deferred by engine/LOD-PREREGISTRATION.md Amendment 8(a)"
)]
fn tier_writer_does_not_reorder_rows() {
    let l = ladder();
    for outcome in l.set.tiers() {
        let emitted = read_ids(outcome.record().path(), "id");
        assert_eq!(
            emitted.len(),
            l.source_ids.len(),
            "tier {} row count",
            outcome.record().tier()
        );
        if let Some(i) = (0..emitted.len()).find(|&i| emitted[i] != l.source_ids[i]) {
            panic!(
                "tier {} row {i}: source id {}, tier id {} — the tier must be written in the \
                 source's own identity order (§2d)",
                outcome.record().tier(),
                l.source_ids[i],
                emitted[i]
            );
        }
    }
}

// ---------------------------------------------------------------------------------------------
// T8, T9 — the two CRS refusals of §2c.
// ---------------------------------------------------------------------------------------------

// RECORDED MUTATION: delete the angular-unit check in `engine/src/lod.rs::linear_unit_of` (the
// `crs_type == "GeographicCRS" || unit == Degree` arm) → geographic_crs_source_is_refused_for_tier_building
// fails: the build is accepted and an area in square degrees passes into the simplifier, so the
// call returns `Ok` and the assertion "a geographic CRS must be refused" fails by name.
#[test]
fn geographic_crs_source_is_refused_for_tier_building() {
    let dir = scratch_dir("t8");
    let path = dir.join("wgs84.parquet");
    write_geoparquet(
        &path,
        &FixtureSpec {
            features: 32,
            avg_vertices: 8,
            crs_mode: CrsMode::DeclaredCrs84Degrees,
            domain: CoordinateDomain::Wgs84Degrees,
            ..Default::default()
        },
    )
    .expect("write a geographic source");

    let source = Dataset::open(&path).expect("open the geographic source");
    let outcome = build_tiers(&source, LOD_BUILD_WORKERS_ARM_S, &CancelToken::new(), None);
    match outcome {
        Err(EngineError::LodRefused { refusal, .. }) => {
            assert_eq!(
                refusal, LOD_CRS_NOT_LINEAR,
                "a geographic CRS must be refused"
            );
        }
        other => panic!("a geographic CRS must be refused with {LOD_CRS_NOT_LINEAR}: {other:?}"),
    }
}

// RECORDED MUTATION: default the missing conversion factor to 1.0 in
// `engine/src/lod.rs::linear_unit_of` (return `Ok(LinearUnit { metres_per_unit: 1.0, .. })` for the
// `Unestablished` arm) → crs_without_a_declared_linear_unit_is_refused fails: the refusal
// `engine.lod_crs_unit_undeclared` does not fire and the build returns `Ok`.
#[test]
fn crs_without_a_declared_linear_unit_is_refused() {
    let dir = scratch_dir("t9");
    let path = dir.join("no-unit.parquet");

    // EPSG:2056 with the `unit` member removed from its own two coordinate-system axes, and nothing
    // else touched — its axis *directions* still establish the axis order, so the file opens and
    // the refusal is about the unit and about nothing else.
    let mut definition: serde_json::Value =
        serde_json::from_str(&lv95_definition()).expect("lv95 projjson");
    for axis in definition["coordinate_system"]["axis"]
        .as_array_mut()
        .expect("lv95 declares its axes")
    {
        axis.as_object_mut().expect("axis object").remove("unit");
    }
    let rings: Vec<(u64, Vec<Vec<[f64; 2]>>)> = (0..16u64)
        .map(|i| {
            (
                i,
                dense_circle(2_600_000.0 + i as f64 * 60.0, 1_200_000.0, 20.0, 256),
            )
        })
        .collect();
    write_source(&path, &geo_key(&definition.to_string()), &rings);

    let source = Dataset::open(&path).expect("open the unit-less source");
    let outcome = build_tiers(&source, LOD_BUILD_WORKERS_ARM_S, &CancelToken::new(), None);
    match outcome {
        Err(EngineError::LodRefused { refusal, .. }) => {
            assert_eq!(
                refusal, LOD_CRS_UNIT_UNDECLARED,
                "no default factor is assumed"
            );
        }
        other => panic!(
            "an undeclared linear unit must be refused with {LOD_CRS_UNIT_UNDECLARED}: {other:?}"
        ),
    }
}

// ---------------------------------------------------------------------------------------------
// T10 — O8's per-tier ceiling.
// ---------------------------------------------------------------------------------------------

// RECORDED MUTATION: remove the size comparison in `engine/src/lod.rs::build_one_tier` (the
// `bytes > limit` arm) → tier_larger_than_its_source_is_refused fails: a tier exceeding its
// source's byte size is written and returned `Ok` instead of `engine.lod_tier_larger_than_source`,
// and the assertion fails by name.
#[test]
#[cfg_attr(
    not(windows),
    ignore = "boundary: application directories and free space (engine/src/app_dirs.rs, engine/src/lod.rs); deferred by engine/LOD-PREREGISTRATION.md Amendment 8(a)"
)]
fn tier_larger_than_its_source_is_refused() {
    let dir = scratch_dir("t10");
    let path = dir.join("nothing-to-simplify.parquet");
    // A source with no covering bbox column and geometry the ladder's smallest minimum triangle
    // area cannot reduce: the tier
    // gains its own covering bbox (a property of the tier, §2d) while its geometry stays the size
    // it was, so the output is larger than the input — which is a defect, not a tier.
    write_geoparquet(
        &path,
        &FixtureSpec {
            features: 4_000,
            avg_vertices: 4,
            hole_every: 0,
            with_covering_bbox: false,
            ..Default::default()
        },
    )
    .expect("write a source with nothing to simplify");

    let source = Dataset::open(&path).expect("open");
    let outcome = build_tiers(&source, LOD_BUILD_WORKERS_ARM_S, &CancelToken::new(), None);
    match outcome {
        Err(EngineError::CeilingExceeded {
            ceiling,
            limit,
            saw,
        }) => {
            assert_eq!(ceiling, LOD_TIER_LARGER_THAN_SOURCE);
            assert!(
                saw > limit,
                "the refusal reports what convicted it: {saw} > {limit}"
            );
        }
        other => panic!("a tier larger than its source must be refused: {other:?}"),
    }
    // Nothing over the ceiling is kept on disk.
    let (hash, _ms) =
        spatial_engine::index::content_hash(&path, &CancelToken::new()).expect("hash");
    let tier_dir = tier_run_root().join(LOD_TIER_ROOT).join(hash);
    let kept: Vec<PathBuf> = std::fs::read_dir(&tier_dir)
        .map(|rd| {
            rd.filter_map(|e| e.ok())
                .map(|e| e.path())
                .filter(|p| p.extension().is_some_and(|x| x == "parquet"))
                .collect()
        })
        .unwrap_or_default();
    assert!(
        kept.is_empty(),
        "the over-ceiling tier was kept on disk: {kept:?}"
    );
    let _ = std::fs::remove_dir_all(&tier_dir);
}

// ---------------------------------------------------------------------------------------------
// T11 — Amendment 2: the `wkb` writer, never exercised by the spike.
// ---------------------------------------------------------------------------------------------

// RECORDED MUTATION: flip the byte-order flag passed to `wkb::writer` for one geometry in
// `engine/src/lod.rs::simplify_slice` (`endianness: if id == 7 { BigEndian } else { LittleEndian }`)
// → wkb_writer_round_trips_the_first_tier_written fails by name on the first coordinate mismatch
// for that feature ("tier 1 row 7: coordinate 0 read back as a different bit pattern"). The rest of
// the file still decodes, which is the point: a byte-order defect is silent until something
// compares coordinates.
#[test]
#[cfg_attr(
    not(windows),
    ignore = "boundary: application directories and free space (engine/src/app_dirs.rs, engine/src/lod.rs); deferred by engine/LOD-PREREGISTRATION.md Amendment 8(a)"
)]
fn wkb_writer_round_trips_the_first_tier_written() {
    let l = ladder();
    let first = l
        .set
        .tiers()
        .first()
        .expect("the ladder has a first tier")
        .record();
    assert_eq!(first.tier(), 1);
    assert_eq!(
        first.key().min_triangle_area_square_metres,
        LOD_MIN_TRIANGLE_AREA_LADDER[0]
    );

    // The expected geometry is computed here, independently of the builder: the source's own WKB,
    // decoded and simplified at the tier's own minimum triangle area, in the source's squared unit.
    let source_polygons = read_polygons(&polygons_100k());
    let tier_polygons = read_polygons(first.path());
    assert_eq!(
        tier_polygons.len(),
        source_polygons.len(),
        "the tier has the source's row count"
    );

    let epsilon = first.min_triangle_area_source_units();
    let mut vertices_after = 0u64;
    for (row, (src, got)) in source_polygons.iter().zip(tier_polygons.iter()).enumerate() {
        let expected = src.simplify_vw_preserve(epsilon);
        let (ea, ga) = (ring_vertex_counts(&expected), ring_vertex_counts(got));
        assert_eq!(ea.len(), ga.len(), "tier 1 row {row}: ring count");
        assert_eq!(ea, ga, "tier 1 row {row}: per-ring vertex counts");
        vertices_after += ga.iter().map(|n| *n as u64).sum::<u64>();

        let coords_of = |p: &geo::Polygon<f64>| -> Vec<(u64, u64)> {
            let mut v: Vec<(u64, u64)> = p
                .exterior()
                .0
                .iter()
                .map(|c| (c.x.to_bits(), c.y.to_bits()))
                .collect();
            for i in p.interiors() {
                v.extend(i.0.iter().map(|c| (c.x.to_bits(), c.y.to_bits())));
            }
            v
        };
        let (ec, gc) = (coords_of(&expected), coords_of(got));
        if let Some(i) = (0..ec.len()).find(|&i| ec[i] != gc[i]) {
            panic!(
                "tier 1 row {row}: coordinate {i} read back as a different bit pattern \
                 (expected {:?}, read {:?})",
                ec[i], gc[i]
            );
        }
    }
    assert_eq!(
        vertices_after,
        first.vertices_after(),
        "the record's vertex count is the count of what is on disk"
    );
}

// ---------------------------------------------------------------------------------------------
// T13 — §10 Amendment 6: the built set's actual size is disclosed with the tiers.
// ---------------------------------------------------------------------------------------------

// RECORDED MUTATION: drop the size from the manifest — delete the `"set"` block from
// `engine/src/lod.rs::write_manifest` → the_built_sets_size_is_disclosed_with_the_tiers fails by
// name on "tiers.json discloses the set's own size": `manifest["set"]` is `null`, so the assertion
// that `set.bytes` equals the sum of the tier files' bytes cannot be made at all.
#[test]
#[cfg_attr(
    not(windows),
    ignore = "boundary: application directories and free space (engine/src/app_dirs.rs, engine/src/lod.rs); deferred by engine/LOD-PREREGISTRATION.md Amendment 8(a)"
)]
fn the_built_sets_size_is_disclosed_with_the_tiers() {
    let l = ladder();
    let manifest: serde_json::Value = serde_json::from_str(
        &std::fs::read_to_string(l.set.manifest_path()).expect("read tiers.json"),
    )
    .expect("tiers.json parses");

    let set = manifest
        .get("set")
        .expect("tiers.json discloses the set's own size");
    let disclosed = set
        .get("bytes")
        .and_then(serde_json::Value::as_u64)
        .expect("set.bytes");
    let on_disk: u64 = l
        .set
        .tiers()
        .iter()
        .map(|t| {
            std::fs::metadata(t.record().path())
                .expect("stat a tier")
                .len()
        })
        .sum();
    assert_eq!(
        disclosed, on_disk,
        "the disclosed size is the size of the files on disk"
    );
    assert_eq!(
        disclosed,
        l.set.total_bytes(),
        "and the same the result type reports"
    );

    // The bound it is read against, and the source it is relative to.
    let bound = set
        .get("hard_bound_bytes")
        .and_then(serde_json::Value::as_u64)
        .expect("hard bound");
    assert_eq!(bound, l.set.hard_bound_bytes());
    assert_eq!(
        bound,
        l.set.source_bytes() * 3,
        "tier count x the per-tier ceiling, by construction"
    );
    assert!(
        disclosed <= bound,
        "the set is within its by-construction bound"
    );

    // Per tier, in ladder order — the disclosure is not one number a reader has to trust.
    let per_tier = set
        .get("per_tier_bytes")
        .and_then(serde_json::Value::as_array)
        .expect("per tier");
    assert_eq!(per_tier.len(), LOD_TIER_COUNT);
    for (i, entry) in per_tier.iter().enumerate() {
        assert_eq!(
            entry.get("tier").and_then(serde_json::Value::as_u64),
            Some(i as u64 + 1)
        );
        assert_eq!(
            entry.get("bytes").and_then(serde_json::Value::as_u64),
            Some(l.set.tiers()[i].record().bytes())
        );
    }

    // The prepare report's disk half carries the same facts as the manifest.
    let cost = l.set.disk_cost();
    assert_eq!(cost.total_bytes, disclosed);
    assert_eq!(cost.hard_bound_bytes, bound);
    assert!(
        cost.free_bytes_before_build.is_some(),
        "the preflight ran and its reading is disclosed"
    );

    // The ruling's first rider, on the tier's own description: areas in squared units, never a
    // "tolerance in metres".
    let first = &manifest
        .get("tiers")
        .and_then(serde_json::Value::as_array)
        .expect("tiers")[0];
    assert_eq!(
        first.get("quantity").and_then(serde_json::Value::as_str),
        Some("minimum triangle area")
    );
    assert!(first.get("min_triangle_area_square_metres").is_some());
    assert!(first
        .get("area_unit")
        .and_then(serde_json::Value::as_str)
        .unwrap()
        .starts_with("square "));
    let text = std::fs::read_to_string(l.set.manifest_path()).expect("read tiers.json");
    assert!(
        !text.contains("tolerance"),
        "no tier is described as a tolerance (§10 Amendment 7)"
    );
}

// ---------------------------------------------------------------------------------------------
// §3's 5 GB rows — `#[ignore]`d and fixture-gated, the tester's to run. Disk discipline in the code
// (`LOD-PREREGISTRATION.md` §3): never two 5 GB-scale outputs on disk at once; each tier is built,
// its facts recorded, then deleted before the next; free space reported before and after.
// ---------------------------------------------------------------------------------------------

/// The same 40 GiB floor this crate's other 5 GB phases declare
/// (`engine/tests/import_layout_5gb_fixtures.rs:132`).
const MIN_FREE_BYTES: u64 = 40 * 1024 * 1024 * 1024;

/// Free bytes on the volume this run's tier folder is on, which is where the 5 GB ladder is built
/// and the volume I6's floor is about. `None` when that volume's letter cannot be read.
fn free_bytes_on_run_volume() -> Option<u64> {
    let drive = tier_run_root().to_str()?.chars().next()?;
    let out = std::process::Command::new("powershell")
        .args([
            "-NoProfile",
            "-Command",
            &format!("(Get-PSDrive {drive}).Free"),
        ])
        .output()
        .ok()?;
    String::from_utf8_lossy(&out.stdout).trim().parse().ok()
}

/// Deletes tier N−1 the moment tier N starts writing, so the 5 GB ladder is never two completed
/// GB-scale outputs on disk at once (§3's disk discipline, in the ignored test's own code).
///
/// **The observer seam is what makes this possible from outside the builder.** Nothing inside
/// [`build_tiers`] re-reads a finished tier — its bytes and sha256 are recorded the moment it
/// closes, and the ladder's total is checked arithmetically from those records (§3) — so removing
/// the file afterwards removes a copy, never a fact.
struct DiskDiscipline {
    directory: PathBuf,
    deleted: Mutex<Vec<u8>>,
}

impl TierBuildProgress for DiskDiscipline {
    fn tier_progress(&self, tier: u8, _features_done: u64, _features_total: u64) {
        if tier < 2 {
            return;
        }
        let mut deleted = self.deleted.lock().expect("lock");
        let previous = tier - 1;
        if deleted.contains(&previous) {
            return;
        }
        let path = self.directory.join(format!("tier-{previous}.parquet"));
        match std::fs::remove_file(&path) {
            Ok(()) => println!(
                "disk discipline: removed tier {previous} at {} before tier {tier} grew; free {} B",
                path.display(),
                free_bytes_on_run_volume().unwrap_or(0)
            ),
            Err(e) => println!("disk discipline: tier {previous} not removed ({e})"),
        }
        deleted.push(previous);
    }

    fn cancel_observed(&self, _tier: u8, _features_done: u64) {}
}

/// Build the 5 GB ladder with the previous tier deleted as the next one starts, and report each
/// tier's facts. Nothing here asserts a wall time: the numbers are the tester's (§6, §9).
#[test]
#[ignore = "reads the 5 GB fixture and writes GB-scale tiers; run explicitly with --release: \
            cargo test --release -p spatial-engine --test lod_tier_builder -- --ignored --exact \
            the_5gb_ladder_under_disk_discipline --nocapture"]
fn the_5gb_ladder_under_disk_discipline() {
    let path = PathBuf::from(PARCELS_5GB);
    assert!(
        path.is_file(),
        "the 5 GB fixture is absent at {} — this phase refuses to run rather than measure \
         something else, and never regenerates a fixture other cuts' records depend on",
        path.display()
    );
    let free_before = free_bytes_on_run_volume().unwrap_or(0);
    println!("free disk before: {free_before} B (floor {MIN_FREE_BYTES} B)");
    assert!(
        free_before >= MIN_FREE_BYTES,
        "refusing to start below the declared floor: {free_before} B free (§5, I6)"
    );

    let source = Dataset::open(&path).expect("open parcels-5gb");
    let cancel = CancelToken::new();
    let (hash, _ms) = spatial_engine::index::content_hash(&path, &cancel).expect("hash the source");
    let directory = tier_run_root().join(LOD_TIER_ROOT).join(&hash);
    let _ = std::fs::remove_dir_all(&directory);
    let discipline = DiskDiscipline {
        directory: directory.clone(),
        deleted: Mutex::new(Vec::new()),
    };

    let set = build_tiers(&source, LOD_BUILD_WORKERS, &cancel, Some(&discipline))
        .expect("build the 5 GB ladder");
    for outcome in set.tiers() {
        let record = outcome.record();
        println!(
            "tier {} minimum triangle area {} m2 ({} source square units) features {} vertices {} -> {} bytes {} sha256 {}",
            record.tier(),
            record.key().min_triangle_area_square_metres,
            record.min_triangle_area_source_units(),
            record.features(),
            record.vertices_before(),
            record.vertices_after(),
            record.bytes(),
            record.sha256()
        );
    }
    println!(
        "ladder total (arithmetic, §3): {} B over a source of {} B",
        set.total_bytes(),
        set.source_bytes()
    );

    // Delete after the measurement, and say what is left.
    for outcome in set.tiers() {
        let _ = std::fs::remove_file(outcome.record().path());
    }
    let left: Vec<PathBuf> = std::fs::read_dir(&directory)
        .map(|rd| {
            rd.filter_map(|e| e.ok())
                .map(|e| e.path())
                .filter(|p| p.extension().is_some_and(|x| x == "parquet"))
                .collect()
        })
        .unwrap_or_default();
    assert!(
        left.is_empty(),
        "the tier directory still holds a parquet file after deletion: {left:?}"
    );
    println!(
        "free disk after: {} B",
        free_bytes_on_run_volume().unwrap_or(0)
    );
}

// ---------------------------------------------------------------------------------------------
// L-1 (`engine/MULTIPOLYGON-MP1-PREREGISTRATION.md` §4): the tier builder's by-name refusal of a
// MultiPolygon feature stands (ADR-034 Decision 7; `engine/src/lod.rs` is not edited by MP-1).
// ---------------------------------------------------------------------------------------------

// RECORDED MUTATION: in `engine/src/lod.rs`'s per-feature read, accept a MultiPolygon by taking its
// first part as the Polygon (`geo::Geometry::MultiPolygon(mp) => mp.0.into_iter().next()`...). The
// mutated build is refused by the tier-size ceiling (`engine.lod_tier_larger_than_source`), not by
// the `Wkb` arm, and this test fails by name at its `Err(other)` arm. The observation of record is
// the PR #182 gate-1 reviewer report's Mutations table, row L-1, at `c4c251d46e55`. Re-observed
// over `d3fe6055` on the uncommitted tree of the engine commit: the test FAILED at its `Err(other)`
// arm with `expected engine.wkb, got declared ceiling engine.lod_tier_larger_than_source exceeded:
// limit 3518, saw 4300`, then reverted.
// Observed over `d8276158` on the uncommitted tree of the engine commit:
// `build_tiers_refuses_a_multipolygon_feature_by_name_and_writes_no_tier` FAILED with the mutation
// applied, then reverted.
#[test]
#[cfg_attr(
    not(windows),
    ignore = "boundary: application directories and free space (engine/src/app_dirs.rs, engine/src/lod.rs); deferred by engine/LOD-PREREGISTRATION.md Amendment 8(a)"
)]
fn build_tiers_refuses_a_multipolygon_feature_by_name_and_writes_no_tier() {
    use spatial_engine::fixture::{multipolygon_f1_rows, DeclaredTypes, GeometryMode, E_LO, N_LO};

    let dir = scratch_dir("mp1-l1");
    let path = dir.join("f1.parquet");
    write_geoparquet(
        &path,
        &FixtureSpec {
            geometry: GeometryMode::Rows(multipolygon_f1_rows([E_LO, N_LO], 10.0)),
            with_covering_bbox: false,
            declared_types: DeclaredTypes::Json(r#"["MultiPolygon"]"#.to_string()),
            ..Default::default()
        },
    )
    .expect("write F-1");
    let source = Dataset::open(&path).expect("open F-1");
    let cancel = CancelToken::new();
    clear_tier_directory(&source, &cancel);

    let outcome = build_tiers(&source, LOD_BUILD_WORKERS, &cancel, None);
    let detail = match outcome {
        Err(EngineError::Wkb(d)) => d,
        Err(other) => panic!("expected engine.wkb, got {other}"),
        Ok(_) => panic!("expected a refusal: a MultiPolygon feature was tiered"),
    };
    assert!(
        detail.contains("expected a Polygon, found MultiPolygon"),
        "the refusal names the type met: {detail}"
    );

    // No tier was written: the source's tier directory holds no parquet file.
    let (hash, _) = spatial_engine::index::content_hash(source.path(), &cancel).expect("hash");
    let tiers = tier_run_root().join(LOD_TIER_ROOT).join(hash);
    let written: Vec<PathBuf> = std::fs::read_dir(&tiers)
        .map(|rd| {
            rd.filter_map(|e| e.ok())
                .map(|e| e.path())
                .filter(|p| p.extension().is_some_and(|x| x == "parquet"))
                .collect()
        })
        .unwrap_or_default();
    assert!(written.is_empty(), "a tier was written: {written:?}");
    let _ = std::fs::remove_dir_all(&tiers);
}

// ---------------------------------------------------------------------------------------------
// L-P (`engine/GEOMETRY-POINTS-PREREGISTRATION.md` §4): the tier builder's by-name refusal of a
// Point feature stands (ADR-034 Consequences, LOD; `engine/src/lod.rs` is not edited by the points
// cut).
// ---------------------------------------------------------------------------------------------

// RECORDED MUTATION: in `engine/src/lod.rs`, make the `Point` arm of `geometry_type_name` return
// `"Polygon"`. The refusal then names the wrong type and this test fails by name at the assertion
// that the refusal names Point.
//
// Observed over `d3fe6055` on the uncommitted tree of the engine commit:
// `build_tiers_refuses_a_point_feature_by_name_and_writes_no_tier` FAILED with the mutation
// applied, at `the refusal names the type met: feature 0: expected a Polygon, found Polygon`, then
// reverted.
#[test]
#[cfg_attr(
    not(windows),
    ignore = "boundary: application directories and free space (engine/src/app_dirs.rs, engine/src/lod.rs); deferred by engine/LOD-PREREGISTRATION.md Amendment 8(a)"
)]
fn build_tiers_refuses_a_point_feature_by_name_and_writes_no_tier() {
    use spatial_engine::fixture::{point_p1_rows, DeclaredTypes, GeometryMode, E_LO, N_LO};

    let dir = scratch_dir("points-lp");
    let path = dir.join("p1.parquet");
    write_geoparquet(
        &path,
        &FixtureSpec {
            geometry: GeometryMode::Rows(point_p1_rows([E_LO, N_LO], 10.0)),
            with_covering_bbox: false,
            declared_types: DeclaredTypes::Json(r#"["Point"]"#.to_string()),
            ..Default::default()
        },
    )
    .expect("write P-1");
    let source = Dataset::open(&path).expect("open P-1");
    let cancel = CancelToken::new();
    clear_tier_directory(&source, &cancel);

    let detail = match build_tiers(&source, LOD_BUILD_WORKERS, &cancel, None) {
        Err(EngineError::Wkb(d)) => d,
        Err(other) => panic!("expected engine.wkb, got {other}"),
        Ok(_) => panic!("expected a refusal: a Point feature was tiered"),
    };
    assert!(
        detail.contains("expected a Polygon, found Point"),
        "the refusal names the type met: {detail}"
    );

    // No tier was written: the source's tier directory holds no parquet file.
    let (hash, _) = spatial_engine::index::content_hash(source.path(), &cancel).expect("hash");
    let tiers = tier_run_root().join(LOD_TIER_ROOT).join(hash);
    let written: Vec<PathBuf> = std::fs::read_dir(&tiers)
        .map(|rd| {
            rd.filter_map(|e| e.ok())
                .map(|e| e.path())
                .filter(|p| p.extension().is_some_and(|x| x == "parquet"))
                .collect()
        })
        .unwrap_or_default();
    assert!(written.is_empty(), "a tier was written: {written:?}");
    let _ = std::fs::remove_dir_all(&tiers);
}

// ---------------------------------------------------------------------------------------------
// L-L (`engine/GEOMETRY-LINES-PREREGISTRATION.md` §4): the tier builder's by-name refusal of a
// LineString feature stands (ADR-034 Consequences, LOD; `engine/src/lod.rs` is not edited by the
// lines cut, and already names LineString and MultiLineString in its refusal).
// ---------------------------------------------------------------------------------------------

// RECORDED MUTATION: in `engine/src/lod.rs`, make the `LineString` arm of `geometry_type_name`
// return `"Polygon"`. The refusal then names the wrong type and this test fails by name at the
// assertion that the refusal names LineString.
//
// Observed over `6f4cc949` on the uncommitted tree of the engine commit:
// `build_tiers_refuses_a_linestring_feature_by_name_and_writes_no_tier` FAILED with the mutation
// applied, at `the refusal names the type met: feature 0: expected a Polygon, found Polygon`, then
// reverted.
#[test]
#[cfg_attr(
    not(windows),
    ignore = "boundary: application directories and free space (engine/src/app_dirs.rs, engine/src/lod.rs); deferred by engine/LOD-PREREGISTRATION.md Amendment 8(a)"
)]
fn build_tiers_refuses_a_linestring_feature_by_name_and_writes_no_tier() {
    use spatial_engine::fixture::{line_l1_rows, DeclaredTypes, GeometryMode, E_LO, N_LO};

    let dir = scratch_dir("lines-ll");
    let path = dir.join("l1.parquet");
    write_geoparquet(
        &path,
        &FixtureSpec {
            geometry: GeometryMode::Rows(line_l1_rows([E_LO, N_LO], 10.0)),
            with_covering_bbox: false,
            declared_types: DeclaredTypes::Json(r#"["LineString"]"#.to_string()),
            ..Default::default()
        },
    )
    .expect("write L-1");
    let source = Dataset::open(&path).expect("open L-1");
    let cancel = CancelToken::new();
    clear_tier_directory(&source, &cancel);

    let detail = match build_tiers(&source, LOD_BUILD_WORKERS, &cancel, None) {
        Err(EngineError::Wkb(d)) => d,
        Err(other) => panic!("expected engine.wkb, got {other}"),
        Ok(_) => panic!("expected a refusal: a LineString feature was tiered"),
    };
    assert!(
        detail.contains("expected a Polygon, found LineString"),
        "the refusal names the type met: {detail}"
    );

    // No tier was written: the source's tier directory holds no parquet file.
    let (hash, _) = spatial_engine::index::content_hash(source.path(), &cancel).expect("hash");
    let tiers = tier_run_root().join(LOD_TIER_ROOT).join(hash);
    let written: Vec<PathBuf> = std::fs::read_dir(&tiers)
        .map(|rd| {
            rd.filter_map(|e| e.ok())
                .map(|e| e.path())
                .filter(|p| p.extension().is_some_and(|x| x == "parquet"))
                .collect()
        })
        .unwrap_or_default();
    assert!(written.is_empty(), "a tier was written: {written:?}");
    let _ = std::fs::remove_dir_all(&tiers);
}

// ---------------------------------------------------------------------------------------------
// Each test run builds its tiers in its own folder
// (`LOD-TIER-TESTS-OWN-TIER-FOLDER-PREREGISTRATION.md`): `common::tier_run_root` is that folder,
// and the tiers of two runs of this binary never share a directory. Both tests use a source whose
// bytes no other test's has, so the tier directory keyed by its content hash is theirs alone within
// a run.
// ---------------------------------------------------------------------------------------------

fn own_bytes_source(name: &str, circles: u64, spacing: f64) -> PathBuf {
    let path = scratch_dir(name).join("source.parquet");
    let rings: Vec<(u64, Vec<Vec<[f64; 2]>>)> = (0..circles)
        .map(|i| {
            (
                i,
                dense_circle(2_600_000.0 + i as f64 * spacing, 1_200_000.0, 22.0, 144),
            )
        })
        .collect();
    write_source(&path, &geo_key(&lv95_definition()), &rings);
    path
}

// RECORDED MUTATION: in `engine/tests/common/mod.rs`, delete the line in `tier_run` that sets
// `LOCALAPPDATA` to this process's own folder (the folder, its lock and the sweep are left as they
// are, so the tiers go to the machine-wide root) → this test fails at its assertion (1) and
// a_second_run_clearing_and_removing_its_own_tiers_leaves_this_runs_tiers_in_place fails at its
// assertion (2). **Observed at commit 36c12ff285280f0549b792f0f98420a5bdae9aa6**, then reverted.
/// A build through the real entry point puts its tiers below this process's own folder, and not
/// below the machine-wide tier root this process inherited (`inherited_local_app_data`).
#[test]
#[cfg_attr(
    not(windows),
    ignore = "boundary: application directories and free space (engine/src/app_dirs.rs, engine/src/lod.rs); deferred by engine/LOD-PREREGISTRATION.md Amendment 8(a)"
)]
fn a_test_runs_tiers_are_built_in_its_own_folder_and_never_under_the_machine_wide_tier_root() {
    let path = own_bytes_source("own-folder", 18, 55.0);
    let source = Dataset::open(&path).expect("open");
    let set =
        build_tiers(&source, LOD_BUILD_WORKERS_ARM_S, &CancelToken::new(), None).expect("build");
    let directory = set.directory().to_path_buf();
    let hash = set.source_content_hash().to_string();
    drop_tiers(&set);

    let inherited = common::inherited_local_app_data().expect("LOCALAPPDATA was set at start");
    assert!(
        !directory.starts_with(Path::new(inherited).join(LOD_TIER_ROOT)),
        "(1) the tiers were built under the machine-wide tier root: {directory:?}"
    );
    assert_eq!(
        directory,
        tier_run_root().join(LOD_TIER_ROOT).join(hash),
        "(2) the tiers were not built in this run's own folder"
    );
}

/// Names the source the second run tiers; set on the second process only.
const SECOND_RUN_SOURCE: &str = "LOD_TIER_SECOND_RUN_SOURCE";
const SECOND_RUN_DIRECTORY: &str = "second run tier directory: ";

// RECORDED MUTATION: in `engine/tests/common/mod.rs`, make `take_folder_and_sweep` remove a
// sibling's folder whether or not the sibling's lock could be taken (the `let Ok(finished) = …
// else { continue; }` becomes a plain `let finished = …`) → this test fails at its assertion (2),
// the first process's tier files gone. **Observed at commit 36c12ff285280f0549b792f0f98420a5bdae9aa6**
// (run on its own), then reverted.
/// Another run of this binary clears its tier directory for the same source, builds over it and
/// removes its set; this run's tiers stay on disk, and a second build here still reuses all three.
/// The second run is a real second process, started and waited for here, so the order is the
/// order of the calls and nothing is timed.
#[test]
#[cfg_attr(
    not(windows),
    ignore = "boundary: application directories and free space (engine/src/app_dirs.rs, engine/src/lod.rs); deferred by engine/LOD-PREREGISTRATION.md Amendment 8(a)"
)]
fn a_second_run_clearing_and_removing_its_own_tiers_leaves_this_runs_tiers_in_place() {
    let path = own_bytes_source("second-run", 20, 65.0);
    let source = Dataset::open(&path).expect("open");
    let cancel = CancelToken::new();
    let first = build_tiers(&source, LOD_BUILD_WORKERS_ARM_S, &cancel, None).expect("build");
    let tier_files: Vec<PathBuf> = first
        .tiers()
        .iter()
        .map(|t| t.record().path().to_path_buf())
        .collect();
    assert_eq!(tier_files.len(), LOD_TIER_COUNT);

    let second = std::process::Command::new(std::env::current_exe().expect("this test binary"))
        .args([
            "--exact",
            "the_second_run_half_of_the_two_runs_test",
            "--ignored",
            "--nocapture",
        ])
        .env(SECOND_RUN_SOURCE, &path)
        .output()
        .expect("run the second process");
    let stdout = String::from_utf8_lossy(&second.stdout);
    assert!(
        second.status.success(),
        "(1) the second run did not exit 0: {}\n{stdout}",
        String::from_utf8_lossy(&second.stderr)
    );
    let second_directory = PathBuf::from(
        stdout
            .lines()
            .find_map(|l| l.strip_prefix(SECOND_RUN_DIRECTORY))
            .expect("the second run printed its tier directory"),
    );

    let gone: Vec<&PathBuf> = tier_files.iter().filter(|f| !f.is_file()).collect();
    assert!(
        gone.is_empty(),
        "(2) the second run took this run's tiers away: {gone:?}"
    );
    let again = build_tiers(&source, LOD_BUILD_WORKERS_ARM_S, &cancel, None).expect("reuse");
    assert!(
        again.tiers().iter().all(|t| !t.was_rebuilt()),
        "(3) this run's tiers were not all reused"
    );
    assert_ne!(
        second_directory,
        first.directory(),
        "(4) the second run built in this run's tier directory"
    );
    drop_tiers(&first);
}

/// The second process of the test above. It returns at once without `SECOND_RUN_SOURCE`, so a
/// plain `--ignored` run does nothing.
#[test]
#[ignore = "the second process of a_second_run_clearing_and_removing_its_own_tiers_leaves_this_runs_tiers_in_place; returns at once unless LOD_TIER_SECOND_RUN_SOURCE names a source"]
fn the_second_run_half_of_the_two_runs_test() {
    let Some(path) = std::env::var_os(SECOND_RUN_SOURCE) else {
        return;
    };
    let source = Dataset::open(Path::new(&path)).expect("open the first run's source");
    let cancel = CancelToken::new();
    clear_tier_directory(&source, &cancel);
    let set = build_tiers(&source, LOD_BUILD_WORKERS_ARM_S, &cancel, None).expect("build");
    println!("{SECOND_RUN_DIRECTORY}{}", set.directory().display());
    drop_tiers(&set);
}

// ---------------------------------------------------------------------------------------------
// lod-tier-identity-binds-file-name: the tier builder reads the column DuckDB bound for the identity,
// at its position among the file's own columns, or refuses; it never picks one by name.
// ---------------------------------------------------------------------------------------------

/// A source of 23 dense circles (a count and spacing no other test here uses) whose identity-shaped
/// columns are `columns`, written to `dir/source.parquet`.
fn identity_source(dir: PathBuf, columns: &[(&str, u64)]) -> PathBuf {
    let path = dir.join("source.parquet");
    let rings: Vec<(u64, Vec<Vec<[f64; 2]>>)> = (0..23)
        .map(|i| {
            (
                i,
                dense_circle(2_600_000.0 + i as f64 * 47.0, 1_200_000.0, 22.0, 144),
            )
        })
        .collect();
    write_source_with_ids(&path, &geo_key(&lv95_definition()), &rings, columns);
    path
}

// RECORDED MUTATION: in `engine/src/lod.rs::write_tier`, look the bound name up by byte equality
// among the footer's names, as before → a_declared_identity_read_under_a_changed_name_is_tiered_from_the_column_duckdb_bound
// fails at file A's ids assertion, the tier holding id+2000 (the file's own `ID_1`) where DuckDB's
// `ID_1` is the file's `ID`, id+1000.
#[test]
#[cfg_attr(
    not(windows),
    ignore = "boundary: application directories and free space (engine/src/app_dirs.rs, engine/src/lod.rs); deferred by engine/LOD-PREREGISTRATION.md Amendment 8(a)"
)]
fn a_declared_identity_read_under_a_changed_name_is_tiered_from_the_column_duckdb_bound() {
    let cancel = CancelToken::new();
    let declared = || IdentityDeclaration::new("ID_1", "test", "2026-12-03T00:00:00Z");
    let a: &[(&str, u64)] = &[("id", 0), ("ID", 1000), ("ID_1", 2000)];
    let b: &[(&str, u64)] = &[("id", 0), ("ID", 1000)];
    for (file, columns, names) in [
        ("A", a, &["id", "ID_1", "ID_1_1"][..]),
        ("B", b, &["id", "ID_1"][..]),
    ] {
        let path = identity_source(scratch_dir(&format!("lod-id-{file}")), columns);
        let source =
            Dataset::open_with_declared_identity(&path, declared(), &cancel).expect("open");
        let resident: Vec<&str> = source
            .file_schema()
            .fields()
            .iter()
            .take(names.len())
            .map(|f| f.name().as_str())
            .collect();
        assert_eq!(resident, names, "file {file}: the resident names");
        let set = build_tiers(&source, LOD_BUILD_WORKERS_ARM_S, &cancel, None)
            .unwrap_or_else(|e| panic!("file {file}: the build failed: {e}"));
        for tier in set.tiers() {
            assert_eq!(
                read_ids(tier.record().path(), "ID_1"),
                (0..23).map(|i| i + 1000).collect::<Vec<u64>>(),
                "file {file}: tier {} holds another column's ids",
                tier.record().tier()
            );
        }
        drop_tiers(&set);
    }
}

// RECORDED MUTATION: in `engine/src/lod.rs::identity_file_index`, delete the refusal of a
// session-ordinal identity → an_identity_with_no_column_of_its_own_in_the_file_is_refused_and_no_tier_is_written
// fails at file C. The build is then refused by the last arm of `identity_file_index`, also as
// `Source`, so the kind alone would not turn the test red: the words of the `Source` arm do. RECORDED
// MUTATION M18, applied alone to `968a198b85414e9aaf5acd50b6bdd0935f3ece9a`, the change reverted: fails at "file C: the refusal does not say the identity is the session ordinal: identity column `file_row_number` is not among the file's 3 own column(s)".
// File C holds `parcel_key`, not `file_row_number`, which a file of its own named so no longer opens.
#[test]
#[cfg_attr(
    not(windows),
    ignore = "boundary: application directories and free space (engine/src/app_dirs.rs, engine/src/lod.rs); deferred by engine/LOD-PREREGISTRATION.md Amendment 8(a)"
)]
fn an_identity_with_no_column_of_its_own_in_the_file_is_refused_and_no_tier_is_written() {
    let cancel = CancelToken::new();
    let c = identity_source(scratch_dir("lod-id-C"), &[("parcel_key", 5000)]);
    let c = Dataset::open(&c).expect("open C");
    assert!(
        c.identity().source().is_session_ordinal(),
        "file C: the identity"
    );
    for (file, source) in [("C", &c)] {
        match build_tiers(source, LOD_BUILD_WORKERS_ARM_S, &cancel, None) {
            Err(EngineError::Source(text)) => assert!(
                text.contains("the dataset's identity is the session ordinal"),
                "file {file}: the refusal does not say the identity is the session ordinal: {text}"
            ),
            Err(other) => panic!("file {file}: expected engine.source, got {other}"),
            Ok(_) => {
                panic!("file {file}: a tier was built from an identity with no column of its own")
            }
        }
        let (hash, _) = spatial_engine::index::content_hash(source.path(), &cancel).expect("hash");
        let tiers = tier_run_root().join(LOD_TIER_ROOT).join(hash);
        let written: Vec<PathBuf> = std::fs::read_dir(&tiers)
            .map(|rd| {
                rd.filter_map(|e| e.ok())
                    .map(|e| e.path())
                    .filter(|p| p.extension().is_some_and(|x| x == "parquet"))
                    .collect()
            })
            .unwrap_or_default();
        assert!(
            written.is_empty(),
            "file {file}: a tier was written: {written:?}"
        );
        let _ = std::fs::remove_dir_all(&tiers);
    }
}

// T-D (open-path-hive-key-and-footer-column-alignment): the file D this test used to carry, now its
// own test and another property. A `year=2024` folder adds no `year` column, so a declared identity
// `year` names a column the file lacks and is refused at the open. RECORDED MUTATION: the option
// removed from the one function in `engine/src/dataset.rs` → the schema probe lists a `year` column
// the footer lacks, so `check_names_align` refuses the open `InternalInconsistency` and this test
// fails at its `Err(other)` arm.
#[test]
#[cfg_attr(
    not(windows),
    ignore = "boundary: application directories and free space (engine/src/app_dirs.rs, engine/src/lod.rs); deferred by engine/LOD-PREREGISTRATION.md Amendment 8(a)"
)]
fn a_declared_identity_named_like_a_folders_key_is_refused_at_open_as_a_column_the_file_lacks() {
    let d = identity_source(scratch_dir("lod-id-D").join("year=2024"), &[("id", 0)]);
    let skip = IdentityDeclaration {
        skip_uniqueness_check: true,
        ..IdentityDeclaration::new("year", "test", "2026-12-03T00:00:00Z")
    };
    let cancel = CancelToken::new();
    match Dataset::open_cancellable(&d, None, Some(skip), &cancel, PoolConfig::default()) {
        Err(EngineError::IdentityUnusable { detail, .. }) => {
            assert!(detail.contains("no such column"), "{detail}")
        }
        Err(other) => panic!("expected engine.identity_unusable, got {other}"),
        Ok(_) => panic!("a declared identity named after a folder's key opened"),
    }
}

// T-REWRITE (open-path-hive-key-and-footer-column-alignment): PR 377's refusal again. A source
// written at the same path with the column `a` alone after its open leaves the identity `fid`'s
// position (3) past the footer's three columns, so the build is refused `Source`, naming `fid`,
// and writes no tier. RECORDED MUTATION: in `engine/src/lod.rs::identity_file_index`, the not-found
// arm returns `Ok(0)` → the build returns `Ok` from the rewrite's column `a` and this test fails at
// its `Ok` arm; the arm's error made `InternalInconsistency` fails it at its `Err(other)` arm.
#[test]
#[cfg_attr(
    not(windows),
    ignore = "boundary: application directories and free space (engine/src/app_dirs.rs, engine/src/lod.rs); deferred by engine/LOD-PREREGISTRATION.md Amendment 8(a)"
)]
fn a_source_rewritten_without_the_identitys_column_is_refused_and_no_tier_is_written() {
    let cancel = CancelToken::new();
    let dir = scratch_dir("lod-id-R");
    let four: &[(&str, u64)] = &[("a", 0), ("b", 1000), ("c", 2000), ("fid", 3000)];
    let path = identity_source(dir.clone(), four);
    let declared = IdentityDeclaration::new("fid", "test", "2026-12-03T00:00:00Z");
    let source =
        Dataset::open_cancellable(&path, None, Some(declared), &cancel, PoolConfig::default())
            .expect("open");
    let resident: Vec<&str> = (source.file_schema().fields().iter())
        .map(|f| f.name().as_str())
        .collect();
    assert_eq!(resident, ["a", "b", "c", "fid", "bbox", "geometry"]);
    identity_source(dir, &[("a", 0)]);
    match build_tiers(&source, LOD_BUILD_WORKERS_ARM_S, &cancel, None) {
        Err(EngineError::Source(detail)) => {
            assert!(detail.contains("`fid` is not among the file's"), "{detail}")
        }
        Err(other) => panic!("expected engine.source, got {other}"),
        Ok(_) => panic!("a tier was built from a rewrite whose footer lacks the identity"),
    }
    let (hash, _) = spatial_engine::index::content_hash(source.path(), &cancel).expect("hash");
    let tiers = tier_run_root().join(LOD_TIER_ROOT).join(hash);
    let written = std::fs::read_dir(&tiers).map_or(0, |rd| {
        let parquet = |e: &std::fs::DirEntry| e.path().extension().is_some_and(|x| x == "parquet");
        rd.filter_map(|e| e.ok()).filter(parquet).count()
    });
    assert_eq!(written, 0, "a tier was written");
    let _ = std::fs::remove_dir_all(&tiers);
}
