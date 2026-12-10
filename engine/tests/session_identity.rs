// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! **The session identity tier** — R-I3, R-I4, R-D1 and R-D2
//! (`engine/ADMISSION-PREREGISTRATION.md` §2d, §2e), exercised against real GeoParquet files.
//!
//! Separate from `identity.rs` deliberately: that file is ADR-016's native and mapped policy and is
//! **unchanged by this cut** apart from the one assertion R-I3 replaces, and keeping the third tier
//! in its own module is what makes that visible in a diff.
//!
//! **What this module does not do.** It builds no gate test: G-A1 (fast admission asserted on read
//! accounting), G-A2 (detected-change invalidation end to end), G-A3 (late-generation rejection)
//! and G-A4 (no generation persisted) are **P5**'s and are not approximated here. It runs no corpus
//! file — that is **P4**. And nothing in it times anything: no test asserts a duration, a rate or
//! a performance figure, and no assertion's message carries a performance word (ADR-018;
//! block-on-sight A6). The path `std::time` stands in one place: `touch_modification_time` sets a
//! file's modification time 120 seconds past the present, so that the source reads as changed. No
//! test measures that span or waits for it. Outside that helper,
//! `a_change_the_descriptor_cannot_see_is_not_reported_and_is_not_a_check_that_passed` reads a
//! file's modification time and writes the same value back after its change; it reads no clock.

use std::path::PathBuf;

use spatial_engine::fixture::{configured_connection, write_geoparquet, FixtureSpec, IdentityMode};
use spatial_engine::identity::IdSource;
use spatial_engine::{
    Dataset, EngineError, SourceDescriptor, FOOTER_DESCRIPTOR_MAX_BYTES, MAX_QUEUED_BATCHES,
};

fn dir() -> PathBuf {
    let d = PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("../target/fixtures/session-identity");
    std::fs::create_dir_all(&d).expect("fixture dir");
    d
}

fn write(name: &str, spec: &FixtureSpec) -> PathBuf {
    let path = dir().join(format!("{name}.parquet"));
    write_geoparquet(&path, spec).expect("write fixture");
    path
}

/// Move a file's modification time forward without touching a byte of it.
///
/// **The change a mid-scan test can safely make.** Rewriting a file DuckDB is still reading makes
/// DuckDB fail first, on a truncated read, which is a fact about DuckDB and not about the
/// post-check. mtime is one of the descriptor's four components, so a test using it exercises the
/// same path with none of that interference.
fn touch_modification_time(path: &std::path::Path) {
    let now = std::time::SystemTime::now() + std::time::Duration::from_secs(120);
    std::fs::File::options()
        .write(true)
        .open(path)
        .expect("reopen to set mtime")
        .set_modified(now)
        .expect("set mtime");
}

/// A file with no `id` column at all — the R-I3 shape, and the class §3 predicts for six of the
/// seven corpus files that reach the identity rules.
fn keyless() -> FixtureSpec {
    FixtureSpec {
        features: 500,
        avg_vertices: 12,
        identity: IdentityMode::ForeignKeyColumn,
        ..Default::default()
    }
}

// ---- §13 F, the escalation gate, in its standing form ------------------------------------------

/// **The probe that gated this whole piece** (`ADMISSION-PREREGISTRATION.md` §13 F: "whether the
/// vendored `duckdb` crate exposes it on the `read_parquet` path is verified at the **start** of
/// P3, before any session-ordinal code").
///
/// Kept as a test rather than recorded as a note, because the answer is a property of the vendored
/// crate and a crate bump can change it. If this ever fails, the identity mechanism itself changes
/// and that question is the human's.
///
/// It asserts availability on the **bound-parameter** form as well as the interpolated one, because
/// the engine's own stream path binds the file path (`FROM read_parquet(?)`, `trace.rs`) and an
/// option that only worked with a literal would not reach it.
/// Mutation: drop `file_row_number=true` from the statement. Expected failure:
/// `the_vendored_duckdb_exposes_file_row_number_on_read_parquet` fails at `prepare` — which is
/// the §13 F escalation this test exists to detect if a crate bump ever causes it.
#[test]
fn the_vendored_duckdb_exposes_file_row_number_on_read_parquet() {
    let path = write("frn-probe", &keyless());
    let p = path.to_str().unwrap().replace('\\', "/");
    let conn = configured_connection().expect("configured connection");

    let mut stmt = conn
        .prepare(&format!(
            "SELECT count(*), min(file_row_number), max(file_row_number), \
             count(DISTINCT file_row_number) FROM read_parquet('{p}', file_row_number=true)"
        ))
        .expect("`file_row_number = true` is accepted on the read_parquet path");
    let (rows, min, max, distinct): (i64, i64, i64, i64) = stmt
        .query_row([], |r| Ok((r.get(0)?, r.get(1)?, r.get(2)?, r.get(3)?)))
        .expect("the pseudo-column is readable");
    assert_eq!(rows, 500);
    assert_eq!(min, 0, "ordinals are 0-based");
    assert_eq!(max, rows - 1, "ordinals are dense over the file");
    assert_eq!(
        distinct, rows,
        "distinct by construction within this read — which is the whole basis the session tier \
         rests on, and is why no scan is needed to establish it"
    );

    // The bound-parameter form the engine's own statements use.
    let mut bound = conn
        .prepare("SELECT file_row_number FROM read_parquet(?, file_row_number=true) LIMIT 3")
        .expect("the option survives a bound path parameter");
    let got: Vec<i64> = bound
        .query_map([p.as_str()], |r| r.get::<_, i64>(0))
        .expect("bound query")
        .map(|r| r.unwrap())
        .collect();
    assert_eq!(got, vec![0, 1, 2]);
}

/// **The narrow in-code form of the physical-vs-scan-ordered check** (ADR-016 Amendment 1
/// item 1, Accepted: that `file_row_number` is physical rather than scan-ordered is verified
/// against the corpus, never assumed. The draft at 433413a, in
/// `PROPOSED-amendment-to-ADR-016-identity-tier-model.md`, put its block-on-sight 5 as:
/// `file_row_number` must not be used "without the corpus check
/// that it is physical, not scan-ordered").
///
/// **This is evidence, not the check.** The corpus-wide verification is P4's, against real files
/// from independent pipelines; this asserts the property on one written fixture, over a reordered
/// and filtered scan, and claims nothing beyond that file. **The engine runs nothing of this kind
/// at open** — running it there would read rows on the path boundary 6 declares reads nothing —
/// and the `pub fn` it used to call was deleted under the caller rule (Amendment 4 (iii)).
///
/// RECORDED MUTATION: in the `pairs` closure below, return the row's *position in the result set*
/// instead of its `file_row_number` — i.e. `.enumerate()` over the rows and yield `(i as i64, key)`
/// — which is exactly the scan-ordered reading this test exists to rule out. Expected failure:
/// `the_ordinal_stays_attached_to_its_row_under_a_reordered_scan_on_this_fixture` fails on its
/// `natural.get(ordinal) == Some(key)` assertion, because under `ORDER BY parcel_key DESC` the
/// positions renumber while the ordinals do not.
#[test]
fn the_ordinal_stays_attached_to_its_row_under_a_reordered_scan_on_this_fixture() {
    let path = write("frn-physical", &keyless());
    let p = path.to_str().unwrap().replace('\\', "/");
    let conn = configured_connection().expect("configured connection");

    // **The check lives here, not in the shipped engine.** It was a `pub fn` in `dataset.rs` with
    // no product caller, and the instrument-accessor exemption does not cover it: it is not a
    // read-only accessor over state the build already maintains, it *runs two queries*. Under the
    // caller rule it does not land in P3a. The corpus-wide verification is **P4**'s, and P4 may
    // reintroduce it product-side when it has a product caller to justify it.
    let pairs = |sql: &str| -> Vec<(i64, i64)> {
        let mut stmt = conn.prepare(sql).expect("prepare ordinal check");
        stmt.query_map([], |r| Ok((r.get::<_, i64>(0)?, r.get::<_, i64>(1)?)))
            .expect("ordinal check")
            .map(|r| r.expect("ordinal check row"))
            .collect()
    };
    let natural: std::collections::HashMap<i64, i64> = pairs(&format!(
        "SELECT file_row_number, \"parcel_key\" FROM read_parquet('{p}', file_row_number=true)"
    ))
    .into_iter()
    .collect();
    let reordered = pairs(&format!(
        "SELECT file_row_number, \"parcel_key\" FROM read_parquet('{p}', file_row_number=true) \
         ORDER BY \"parcel_key\" DESC"
    ));

    assert!(
        !natural.is_empty() && !reordered.is_empty(),
        "both scans returned rows"
    );
    assert!(
        reordered.iter().all(|(ordinal, key)| natural.get(ordinal) == Some(key)),
        "on this file the ordinal did not renumber under ORDER BY — consistent with a physical \
         position. The general property is checked against the corpus at P4 and is not claimed here"
    );
}

// ---- R-I3: the session tier ---------------------------------------------------------------------

/// Mutation: restore the `IdentityUnusable` refusal on the no-`id`-column path in
/// `admit_identity`. Expected failure:
/// `a_single_file_keyless_source_admits_on_the_session_tier_and_records_its_basis` fails at
/// `Dataset::open`.
#[test]
fn a_single_file_keyless_source_admits_on_the_session_tier_and_records_its_basis() {
    let path = write("r-i3-keyless", &keyless());
    let ds = Dataset::open(&path).expect("R-I3 admits what used to refuse `identity_unusable`");

    assert_eq!(*ds.identity().source(), IdSource::SessionOrdinal);
    assert_eq!(
        ds.identity().source().as_envelope_value(),
        "session-ordinal:file_row_number"
    );
    assert_eq!(
        ds.identity().uniqueness().as_str(),
        "by-construction-within-generation",
        "the third what-was-checked value, naming the basis. ADR-016 Amendment 1 item 1 \
         (Accepted) adds it to the two §6 values settled at the ADR's acceptance"
    );
    // Nothing counted, so nothing is claimed. `js_exact` in particular must stay unknown rather
    // than default to true (ADR-016 §7).
    assert_eq!(ds.identity().verified_rows(), None);
    assert_eq!(ds.identity().max_value(), None);
    assert_eq!(ds.identity().js_exact(), None);
    // R-I3's own sentence: the candidate list is still reported.
    assert!(ds
        .identity()
        .candidate_columns()
        .contains(&"parcel_key".to_string()));
}

/// The bare word "unique" appears nowhere in the session tier's record (ADR-016 Amendment 1
/// item 1, Accepted), and neither does any snapshot claim (A1).
/// Mutation: spell `IdUniqueness::ByConstructionWithinGeneration` as `"unique-within-session"`.
/// Expected failure: `the_session_tier_record_says_neither_unique_nor_snapshot` fails on the
/// bare-word check.
#[test]
fn the_session_tier_record_says_neither_unique_nor_snapshot() {
    let path = write("r-i3-vocabulary", &keyless());
    let ds = Dataset::open(&path).expect("opens");
    let recorded = format!(
        "{} {} {}",
        ds.identity().source().as_envelope_value(),
        ds.identity().uniqueness().as_str(),
        spatial_engine::SESSION_IDENTITY_STATEMENT
    );
    let lower = recorded.to_lowercase();
    assert!(
        !lower.contains("unique"),
        "the bare word must not appear: {recorded}"
    );
    assert!(
        !lower.contains("snapshot"),
        "no snapshot claim anywhere: {recorded}"
    );
    // What it *does* say: this identity does not outlive the open.
    assert!(spatial_engine::SESSION_IDENTITY_STATEMENT.contains("does not survive this open"));
}

/// A **declared** mapping naming a column the file does not carry still refuses. R-I3 does not
/// swallow a caller's mistake: the caller named something specific and got it wrong (ADR-016 §3).
/// Mutation: drop the `matches!(source, IdSource::Mapped { .. })` guard so a bad declaration
/// falls through to the session tier. Expected failure:
/// `a_declared_mapping_to_a_missing_column_still_refuses_rather_than_falling_to_the_session_tier`
/// fails — the caller named a column and would be silently answered about a different identity.
#[test]
fn a_declared_mapping_to_a_missing_column_still_refuses_rather_than_falling_to_the_session_tier() {
    let path = write("r-i3-bad-declaration", &keyless());
    let declaration = spatial_engine::IdentityDeclaration::new(
        "no_such_column",
        "integration-test",
        "2026-09-15T00:00:00Z",
    );
    match Dataset::open_with_declared_identity(
        &path,
        declaration,
        &spatial_engine::CancelToken::new(),
    ) {
        Err(EngineError::IdentityUnusable { column, .. }) => assert_eq!(column, "no_such_column"),
        other => panic!("expected the mapped-path refusal, got {:?}", other.err()),
    }
}

// ---- R-I4: partitioned sources ------------------------------------------------------------------

/// Mutation: delete the `path.is_dir()` branch in `partitioned_source_detail`. Expected failure:
/// `a_directory_source_is_refused_by_name_rather_than_as_an_unreadable_file` fails — the source
/// refuses as a generic unreadable file instead of by R-I4's name.
#[test]
fn a_directory_source_is_refused_by_name_rather_than_as_an_unreadable_file() {
    let d = dir().join("r-i4-partition-set");
    std::fs::create_dir_all(&d).expect("partition dir");
    match Dataset::open(&d) {
        Err(EngineError::IdentityOrdinalPartitionedUnsupported { detail }) => {
            assert!(
                detail.contains("directory"),
                "the refusal names what it saw: {detail}"
            );
        }
        other => panic!("expected R-I4's named refusal, got {:?}", other.err()),
    }
}

/// Mutation: remove the `\\?\` prefix strip. Expected failure:
/// `a_glob_source_is_refused_by_name_and_a_plain_missing_path_is_not` fails on its canonical-path
/// case — every canonicalized Windows path reads as a glob.
#[test]
fn a_glob_source_is_refused_by_name_and_a_plain_missing_path_is_not() {
    let glob = dir().join("parts-*.parquet");
    assert!(matches!(
        Dataset::open(&glob),
        Err(EngineError::IdentityOrdinalPartitionedUnsupported { .. })
    ));
    // Narrowness, asserted: a mistyped single path is not a partition set, and calling it one would
    // be this engine inventing a diagnosis.
    assert!(matches!(
        Dataset::open(dir().join("no-such-file.parquet")),
        Err(EngineError::Source(_))
    ));

    // **A canonicalized Windows path is not a glob**, even though `\\?\C:\...` carries a literal
    // `?`. Caught by the kernel's own permission-boundary suite, which opens canonicalized paths;
    // asserted here so the narrowing cannot be undone silently.
    let real = write("r-i4-not-a-glob", &keyless());
    let canonical = std::fs::canonicalize(&real).expect("canonicalize");
    assert!(
        canonical.to_str().unwrap().contains('?') || cfg!(not(windows)),
        "this assertion is only meaningful if the canonical form really carries the prefix"
    );
    Dataset::open(&canonical).expect("a canonicalized single file opens like any other");
}

// ---- R-D1 / R-D2: the descriptor and the read-around checks -------------------------------------

/// Mutation: set `footer_bytes_read: 0` on the non-degraded construction. Expected failure:
/// `the_descriptor_is_read_at_open_and_reports_the_footer_bytes_it_read` fails — boundary 5's
/// reported-only accounting would report nothing.
#[test]
fn the_descriptor_is_read_at_open_and_reports_the_footer_bytes_it_read() {
    let path = write("r-d1-descriptor", &keyless());
    let ds = Dataset::open(&path).expect("opens");
    let d = ds.descriptor();
    // Reported-only, never gated (boundary 5): this is an accounted fact, and nothing compares it
    // to a budget anywhere in the tree. A non-zero count is what "the footer was read" looks like
    // from outside, and it is under the declared ceiling, so this descriptor is not degraded.
    assert!(d.footer_bytes_read() > 0);
    assert!(
        d.footer_bytes_read() <= FOOTER_DESCRIPTOR_MAX_BYTES,
        "this fixture's footer is far under the declared ceiling, so it is not degraded"
    );
    assert_eq!(d.degradation(), None);
    // An unchanged file is not a check that passed — it is a check that convicted nothing.
    assert!(ds.check_source_unchanged().is_ok());
}

#[test]
fn the_pre_check_refuses_by_name_when_the_source_is_replaced_under_an_open_dataset() {
    let path = write("r-d2-precheck", &keyless());
    let ds = Dataset::open(&path).expect("opens");

    // A real rewrite of the same path with a different file: two more features, so size, footer
    // length and footer hash all differ — the `-appended` mutation fixture's registered shape.
    let bigger = FixtureSpec {
        features: 700,
        ..keyless()
    };
    write_geoparquet(&path, &bigger).expect("rewrite the source under the open dataset");

    match ds.check_source_unchanged() {
        Err(EngineError::SourceChanged { detail }) => {
            assert!(
                detail.contains("size"),
                "every component that differed is named: {detail}"
            );
            assert!(detail.contains("footer-hash"), "{detail}");
        }
        other => panic!("expected engine.source_changed, got {other:?}"),
    }

    // And the pre-check is wired into the query path, not only available on it: a query issued
    // after the change refuses before anything is leased.
    match ds.stream(&spatial_engine::ViewportQuery::all()) {
        Err(EngineError::SourceChanged { .. }) => {}
        other => panic!(
            "a query issued after a detected change must refuse, got {:?}",
            other.err()
        ),
    }
}

/// The refusal's own text carries boundary 4's limitation and claims nothing more (A1).
/// Mutation: shorten `EngineError::SourceChanged`'s `Display` to drop boundary 4's limitation
/// sentence. Expected failure:
/// `the_source_changed_message_states_its_limit_and_makes_no_snapshot_claim` fails.
#[test]
fn the_source_changed_message_states_its_limit_and_makes_no_snapshot_claim() {
    let message = EngineError::SourceChanged {
        detail: "{size}".into(),
    }
    .to_string();
    assert!(message.contains("does not establish snapshot consistency"));
    assert!(message.contains("cannot detect every in-place modification"));
    assert!(message.contains("only after that query has finished reading"));
    // The one phrase that must never appear anywhere.
    assert!(!message.contains("reads one snapshot"));
}

/// **The honest not-detected case, in fixture form** — §4's M-1c, asserted as a *passing* test that
/// `engine.source_changed` does **not** fire.
///
/// A file whose bytes differ only inside a data page, with size, mtime and footer preserved, is
/// invisible to all four components by construction. This is boundary 4's declared limit made a
/// test, and nothing here describes it as a check that passed.
/// Mutation: hash the whole file instead of the footer in `SourceDescriptor::of`. Expected
/// failure: `a_change_the_descriptor_cannot_see_is_not_reported_and_is_not_a_check_that_passed`
/// fails — and the descriptor would be performing the whole-file read boundary 6 forbids.
#[test]
fn a_change_the_descriptor_cannot_see_is_not_reported_and_is_not_a_check_that_passed() {
    let path = write("m-1c-equivalent", &keyless());
    let ds = Dataset::open(&path).expect("opens");
    let before = std::fs::metadata(&path).expect("metadata");
    let modified = before.modified().expect("mtime");

    // Flip one byte well inside the file's data region — before the footer, so no descriptor
    // component that was read covers it — then restore size and mtime exactly.
    let mut bytes = std::fs::read(&path).expect("read");
    let offset = 1_000usize;
    assert!(
        offset < bytes.len() / 2,
        "the edit must land in data, not in the footer"
    );
    bytes[offset] ^= 0x01;
    std::fs::write(&path, &bytes).expect("write");
    assert_eq!(
        std::fs::metadata(&path).unwrap().len(),
        before.len(),
        "size restored by construction"
    );
    std::fs::File::options()
        .write(true)
        .open(&path)
        .expect("reopen to set mtime")
        .set_modified(modified)
        .expect("restore mtime");

    let now = SourceDescriptor::of(&path).expect("re-read");
    assert!(
        ds.descriptor().components_differing_from(&now).is_empty(),
        "NOT DETECTED — the bytes changed and the descriptor cannot see it. This is the limit \
         boundary 4 declares, recorded as a result and never as a check that passed"
    );
    assert!(ds.check_source_unchanged().is_ok());
}

// ---- the declared ceiling ------------------------------------------------------------------------

/// Mutation: change `FOOTER_DESCRIPTOR_MAX_BYTES`. Expected failure:
/// `the_footer_ceiling_is_declared_in_code_and_degrades_rather_than_refusing` fails against the
/// preregistered value.
#[test]
fn the_footer_ceiling_is_declared_in_code_and_degrades_rather_than_refusing() {
    // The number lives in the preregistration (§7) and in code, never in ADR text.
    assert_eq!(FOOTER_DESCRIPTOR_MAX_BYTES, 8 * 1024 * 1024);
    // The degradation behaviour itself is unit-tested in `engine/src/descriptor.rs`, over
    // constructed descriptors — writing a real file with an 8 MiB footer is a P4/P5 concern and is
    // not approximated here.
}

// ---- the post-check's terminal classes, and its ordering ---------------------------------------

/// **§13 C's three rules, on the three terminal classes** — and the ordering the host depends on.
///
/// The producer records what the post-check found **before it sends any terminal**, so a host that
/// reads the flag when a terminal arrives never races the producer still computing it. That
/// ordering was wrong at P3 gate attempt 1: `tx.send(Err(e))` fired first on the error path.
///
/// Mutation recorded in-source: moving the `tx.send` back above `post_check_source` in
/// `stream.rs`'s producer closure makes the cancelled case below flaky and then failing.
///
/// **Why the post-check cannot beat the touch.** The producer starts inside `Dataset::stream`,
/// before the touch. Its queue holds `MAX_QUEUED_BATCHES` batches and each batch is one blocking
/// send, whose only receive is the one inside `BatchStream::next_into`; the first call of that
/// follows `touch_modification_time`. With more than `MAX_QUEUED_BATCHES` `Ok` batches received,
/// the post-check, which runs after the last send, reads the file after the touch. 5,000 rows of
/// at least 92 bytes each (`estimate_bytes`: 20 per vertex plus 12, at least 4 vertices) exceed
/// the first two targets of `BatchSizePolicy::target_for`, 327,680 bytes: at least 3 batches. The
/// batch-count assertion below states the condition.
///
/// Mutation: change `5_000` to `500`. Observed over `7469a801`, with the mutation applied to a
/// clean tree of it: FAILED at the batch-count assertion (got 2), then reverted.
#[test]
fn a_clean_stream_whose_source_changed_terminates_as_source_changed() {
    let path = write(
        "post-check-clean",
        &FixtureSpec {
            features: 5_000,
            ..keyless()
        },
    );
    let ds = Dataset::open(&path).expect("opens");
    let mut stream = ds
        .stream(&spatial_engine::ViewportQuery::all())
        .expect("stream issues");

    // Change the source while the stream is open. **The modification time only, bytes untouched**:
    // rewriting the file under a scan that is still reading it makes DuckDB itself fail first, and
    // this test is about the post-check's terminal, not about DuckDB's behaviour on a truncated
    // read. mtime is one of the four components, so what is exercised is the same path.
    //
    // The batches already in flight are unaffected — nothing here claims they were a snapshot (A1);
    // what is asserted is the terminal.
    touch_modification_time(&path);

    let mut buf = Vec::new();
    let mut terminal = None;
    let mut batches = 0usize;
    while let Some(item) = stream.next_into(&mut buf) {
        match item {
            Ok(_) => batches += 1,
            Err(e) => {
                terminal = Some(e);
                break;
            }
        }
    }
    assert!(
        batches > MAX_QUEUED_BATCHES,
        "the ordering argument needs more batches than the queue holds ({MAX_QUEUED_BATCHES}); \
         got {batches}"
    );
    match terminal {
        Some(EngineError::SourceChanged { detail }) => {
            assert!(detail.contains("mtime"), "{detail}");
        }
        other => panic!(
            "rule (i): a clean run over a changed source terminates as the typed source-changed \
             refusal, got {other:?}"
        ),
    }
    // Rule (ii)'s record, written before that terminal was sent.
    assert!(stream.stats().source_changed_detail().is_some());
}

/// **Rule (ii): a cancelled stream keeps `cancelled`** — the check still runs and still records,
/// but a cancel is never *reported* as a source change (ADR-018 vocabulary).
///
/// Mutation recorded in-source: making the `Err` arm of the terminal match send the post-check's
/// error instead of the outcome's turns this stream's terminal into `SourceChanged` and fails here.
#[test]
fn a_cancelled_stream_keeps_its_cancelled_terminal_while_the_change_is_still_recorded() {
    let path = write(
        "post-check-cancelled",
        &FixtureSpec {
            features: 20_000,
            ..keyless()
        },
    );
    let ds = Dataset::open(&path).expect("opens");
    let cancel = spatial_engine::CancelToken::new();
    let mut stream = ds
        .stream_with_cancel(&spatial_engine::ViewportQuery::all(), cancel.clone())
        .expect("stream issues");
    touch_modification_time(&path);
    cancel.cancel();

    let mut buf = Vec::new();
    let mut terminal = None;
    while let Some(item) = stream.next_into(&mut buf) {
        if let Err(e) = item {
            terminal = Some(e);
            break;
        }
    }
    // **Rule (ii)'s actual claim, asserted so it can fail for the reason it names.** The previous
    // form of this was `matches!(terminal, Some(Cancelled) | None)`, which also passed when the
    // stream simply drained clean and the cancel was never exercised at all — it could not fail for
    // its own reason (P3 attempt-2 should-fix). Split in two:
    //
    // 1. Whatever terminal a consumer sees, it is **not** the source change. This is the claim.
    assert!(
        !matches!(terminal, Some(EngineError::SourceChanged { .. })),
        "a cancel is never reported as a source change, got {terminal:?}"
    );
    // 2. And when a terminal error did arrive, it is the cancel and nothing else. `None` stays in
    //    the code, but it is not expected, by this argument. The touch comes before
    //    `cancel.cancel()`, so any cancel the producer observes was requested after it. 20,000 rows
    //    of at least 92 bytes each exceed the first three targets of `BatchSizePolicy::target_for`
    //    (65,536, 262,144 and `TARGET_BATCH_BYTES`, 1,376,256 in all), so the stream has at least
    //    `MAX_QUEUED_BATCHES + 2` batches. The send of the batch at index `MAX_QUEUED_BATCHES`,
    //    which is not the last, cannot complete before the first `next_into`, which follows the
    //    touch and the cancel. After that send, every path to `produce`'s `Ok` return passes a
    //    cancel check (the loop top, each row, `flush`), so the terminal is `Cancelled` and the
    //    post-check runs after the touch. Mutation: move `cancel.cancel()` after the drain loop.
    //    Observed over `7469a801`, applied to a clean tree of it: FAILED at the first assertion,
    //    with `SourceChanged`, then reverted.
    if let Some(e) = &terminal {
        assert!(
            matches!(e, EngineError::Cancelled),
            "the only terminal error here is the cancel: {e:?}"
        );
    }
    // And the finding is still recorded, which is what ends the dataset-session generation — the
    // whole reason the side channel exists. It was written before the terminal above was sent.
    assert!(
        stream.stats().source_changed_detail().is_some(),
        "rule (ii): the check still runs on a cancelled stream and its finding is still recorded"
    );
}

/// **The post-check's cost is reported, not silent** — the human's ruling of 2026-09-16 (round 5,
/// item 3): "the post-check's cost is reported per cancellation (session log or the terminal's
/// timing fields, never silent, its <= 8 MiB bound named)".
///
/// Two carriers, asserted here on the one that travels with the stream. The other is the session
/// log: `POST_CHECK_BEGIN`/`POST_CHECK_END` bound the interval and `POST_CHECK_END` carries the
/// same byte count in its `bytes` field (`engine/src/trace.rs`).
///
/// **No duration is asserted or claimed.** What is asserted is that a byte count is reported at
/// all, and that it is inside the declared bound.
///
/// Mutation: drop the `record_post_check_bytes` call from the producer. Expected failure:
/// `the_post_check_reports_the_footer_bytes_it_read` fails on the non-zero assertion — the cost
/// would be silent again, which is the thing the ruling forbids.
#[test]
fn the_post_check_reports_the_footer_bytes_it_read() {
    let path = write("post-check-cost", &keyless());
    let ds = Dataset::open(&path).expect("opens");
    let mut stream = ds
        .stream(&spatial_engine::ViewportQuery::all())
        .expect("stream issues");
    let mut buf = Vec::new();
    while let Some(item) = stream.next_into(&mut buf) {
        item.expect("an unchanged source streams to a clean terminal");
    }

    let reported = stream.stats().post_check_bytes_read();
    assert!(
        reported > 0,
        "the post-check read a footer and must say how much of one"
    );
    assert!(
        reported <= FOOTER_DESCRIPTOR_MAX_BYTES,
        "the read is bounded by the declared ceiling: {reported} > {FOOTER_DESCRIPTOR_MAX_BYTES}"
    );
    // It is the footer it actually read, not a separate accounting that could drift from it.
    assert_eq!(reported, ds.descriptor().footer_bytes_read());
}

/// The post-check finds nothing on an unchanged source, and the flag stays empty — so a host
/// reading it does not end a session that nothing happened to.
/// Mutation: have `post_check_source` always record a finding. Expected failure:
/// `an_unchanged_source_records_no_post_check_finding` fails — and every ordinary query would
/// end its own dataset session.
#[test]
fn an_unchanged_source_records_no_post_check_finding() {
    let path = write("post-check-unchanged", &keyless());
    let ds = Dataset::open(&path).expect("opens");
    let mut stream = ds
        .stream(&spatial_engine::ViewportQuery::all())
        .expect("stream issues");
    let mut buf = Vec::new();
    while let Some(item) = stream.next_into(&mut buf) {
        item.expect("an unchanged source streams to a clean terminal");
    }
    assert_eq!(stream.stats().source_changed_detail(), None);
}

// ---- the pre-check and post-check agree on an unreadable source ---------------------------------

/// **P3 gate attempt 1, blocking finding 4.** The pre-check used to propagate a read failure as
/// `EngineError::Source`, while the post-check mapped the same failure to `SourceChanged` — so a
/// source deleted mid-session left the generation live, because the host matches on `SourceChanged`.
///
/// Mutation recorded in-source: restoring `SourceDescriptor::of(&self.path)?` in
/// `Dataset::check_source_unchanged` fails this test.
#[test]
fn a_source_deleted_mid_session_refuses_as_source_changed_not_as_an_unreadable_file() {
    let path = write("precheck-deleted", &keyless());
    let ds = Dataset::open(&path).expect("opens");
    std::fs::remove_file(&path).expect("delete the source under the open dataset");

    match ds.check_source_unchanged() {
        Err(EngineError::SourceChanged { detail }) => {
            assert!(
                detail.contains("could not be re-read"),
                "the refusal names the real condition: {detail}"
            );
        }
        other => panic!(
            "a deleted source must reach the same typed refusal the post-check uses, got {other:?}"
        ),
    }
    // And through the query path, which is what the host actually calls.
    assert!(matches!(
        ds.stream(&spatial_engine::ViewportQuery::all()),
        Err(EngineError::SourceChanged { .. })
    ));
}

// ---- R-I4's glob metacharacters -----------------------------------------------------------------

/// A path holding any of `*`, `?`, `[`, `]`, `{` or `}`, with no file written at it, is refused by
/// name. The four paths here are a `*`, a `?`, a bracket class and a brace alternation, none of
/// them present on disk; each is refused as the partitioned-source error, with a detail naming a
/// glob metacharacter.
///
/// What is decided for a path holding `[`, `]`, `{` or `}` at which a file does exist is in
/// `engine/tests/single_file_bracket_name.rs`; this test writes no file.
///
/// Mutation recorded in-source: narrowing `GLOB_METACHARACTERS` back to `['*', '?']` fails the
/// bracket and brace cases.
#[test]
fn a_path_holding_any_glob_metacharacter_where_no_file_exists_is_refused_by_name() {
    for name in [
        "parts-*.parquet",
        "parts-?.parquet",
        "parts-[0-9].parquet",
        "parts-{a,b}.parquet",
    ] {
        match Dataset::open(dir().join(name)) {
            Err(EngineError::IdentityOrdinalPartitionedUnsupported { detail }) => {
                assert!(detail.contains("glob metacharacter"), "{name}: {detail}");
            }
            other => panic!("`{name}` must be refused by name, got {:?}", other.err()),
        }
    }
}

// ---- the descriptor's mtime degradation ---------------------------------------------------------
//
// `a_filesystem_with_no_modification_time_degrades_rather_than_refusing_forever` lived here and is
// now `engine/src/descriptor.rs`'s own in-module test. It had to build a `(None, None)` descriptor,
// and from an integration test the only way to do that was
// `SourceDescriptor::without_modification_time_for_test` — a `pub` constructor with no product
// caller that ACTED, pushing a second copy of the shipped degradation literal, so the assertion
// proved the test's words rather than the build's. In-module the same descriptor is built by the
// shipped `of()` plus the private fn `of()` itself calls, and no `pub` item exists for it at all.
// The narration this test carried ("the operator is told which component is unavailable") went with
// it: nothing shows the degradation in P3a (Amendment 4 (ii)).
