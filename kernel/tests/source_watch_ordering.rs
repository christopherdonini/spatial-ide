// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! **Tier 1 — injected-signal ordering and emission**, `engine/SOURCE-WATCHER-PREREGISTRATION.md`
//! §4: deterministic, through a test-implemented `SourceWatchArm`/`ArmedWatch`
//! (`injected_watch::InjectedArm`) rather than the real Windows adapter — proves the kernel's own
//! ordering rules (K1–K14), never OS timing.

mod injected_watch;
mod watch_support;

use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicUsize, Ordering};
use std::sync::{Arc, Mutex, OnceLock, Weak};

use spatial_data_plane::transport::SourceFactory;
use spatial_engine::fixture::{write_geoparquet, FixtureSpec};
use spatial_engine::{ArmOutcome, ArmedWatch, SourceWatchArm, WatchSignal, WatchSink};
use spatial_kernel::skp::{error_of, session_end_channel, SkpHost, StreamRegistry};
use spatial_kernel::Catalog;
use spatial_renderer::canonical::sha256_hex;
use spatial_skp::v0::{
    CancelRequest, ChecksState, CoverageState, DescribeRequest, EndReason, OpenDatasetRequest,
    ViewportQueryRequest, SKP_VERSION,
};

fn dir() -> PathBuf {
    let d =
        PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("../target/fixtures/source-watch-ordering");
    std::fs::create_dir_all(&d).expect("fixture dir");
    d
}

fn fixture(name: &str) -> PathBuf {
    let path = dir().join(format!("{name}.parquet"));
    write_geoparquet(
        &path,
        &FixtureSpec {
            features: 40,
            avg_vertices: 6,
            hole_every: 0,
            ..Default::default()
        },
    )
    .expect("write fixture");
    path
}

fn open_req(path: &std::path::Path, cancel_key: &str) -> OpenDatasetRequest {
    OpenDatasetRequest {
        skp: SKP_VERSION.to_string(),
        path: path.display().to_string(),
        cancel_key: cancel_key.to_string(),
        crs_assertion: None,
        identity: None,
        set_aside_file_id: false,
    }
}

fn describe_req(dataset: spatial_skp::v0::DatasetHandle) -> DescribeRequest {
    DescribeRequest {
        skp: SKP_VERSION.to_string(),
        dataset,
    }
}

fn viewport_req(dataset: spatial_skp::v0::DatasetHandle) -> ViewportQueryRequest {
    ViewportQueryRequest {
        skp: SKP_VERSION.to_string(),
        dataset,
        bbox: None,
        bbox_crs: None,
        limit: None,
        filter: None,
        columns: None,
        unplaced_rows: false,
    }
}

fn host_with(arm: Arc<injected_watch::InjectedArm>) -> SkpHost {
    SkpHost::new(
        Arc::new(Catalog::new()),
        StreamRegistry::new(),
        arm,
        session_end_channel().0,
    )
}

// -------------------------------------------------------------------------------------------
// K1 — a signal before a query ends the generation before its ticket is minted
// -------------------------------------------------------------------------------------------

/// RECORDED MUTATION: in `SkpHost::open_dataset`'s sink closure, replace the `Admitted` arm's
/// `invalidator.end_generation(..)` call with a bare log line (record but do not end). Expected
/// failure: `viewport_query` below no longer refuses — it mints a ticket over a source this test
/// already told the kernel had changed.
#[test]
fn a_signal_before_a_query_ends_the_generation_before_its_ticket_is_minted() {
    let arm = injected_watch::InjectedArm::new();
    let host = host_with(arm.clone());
    let path = fixture("k1");
    let open = host.open_dataset(open_req(&path, "k1")).expect("open");

    arm.signal(&path, WatchSignal::Change { action: "modified" });

    let refused = host
        .viewport_query(viewport_req(open.dataset))
        .expect_err("refused");
    assert_eq!(refused.code, "engine.source_changed", "{}", refused.message);
}

// -------------------------------------------------------------------------------------------
// K2 — a signal during a stream ends the generation before its terminal
// -------------------------------------------------------------------------------------------

/// RECORDED MUTATION: in the same sink closure, replace `invalidator.end_generation(..)` with
/// `self.tickets.cancel_all_for_dataset(&dataset_name)` alone (cancel without invalidating).
/// Expected failure: `ticket_liveness` below still reports `Live` — the ticket was cancelled but
/// its generation never ended, so a redemption arriving after this point would answer
/// `Unknown`/expired rather than the typed `EndedBySourceChange`.
#[test]
fn a_signal_during_a_stream_ends_the_generation_before_its_terminal() {
    let arm = injected_watch::InjectedArm::new();
    let host = host_with(arm.clone());
    let path = fixture("k2");
    let open = host.open_dataset(open_req(&path, "k2")).expect("open");
    let ticket = host
        .viewport_query(viewport_req(open.dataset.clone()))
        .expect("mints a ticket");

    arm.signal(&path, WatchSignal::Change { action: "modified" });

    // Before this stream ever reaches a terminal frame: the generation registry already answers.
    assert_eq!(
        host.generations().ticket_liveness(ticket.stream.as_str()),
        spatial_kernel::skp::TicketLiveness::EndedBySourceChange
    );
}

// -------------------------------------------------------------------------------------------
// K3 — a signal while idle ends the generation and emits once
// -------------------------------------------------------------------------------------------

/// RECORDED MUTATION: in `SessionInvalidator::end_generation`, move the `try_send` inside
/// `if !report.tickets.is_empty() { .. }` (enqueue only when tickets were cancelled). Expected
/// failure: this test's event-count assertion fails — an idle dataset has no tickets to cancel, so
/// the event this test waits for is never sent.
#[test]
fn a_signal_while_idle_ends_the_generation_and_emits_once() {
    let arm = injected_watch::InjectedArm::new();
    let (tx, rx) = session_end_channel();
    let host = SkpHost::new(
        Arc::new(Catalog::new()),
        StreamRegistry::new(),
        arm.clone(),
        tx,
    );
    let path = fixture("k3");
    let open = host.open_dataset(open_req(&path, "k3")).expect("open");

    arm.signal(&path, WatchSignal::Change { action: "modified" });

    let event = rx
        .recv_timeout(std::time::Duration::from_secs(5))
        .expect("exactly one event");
    assert_eq!(event.session, open.session);
    assert_eq!(event.reason, EndReason::ObservedChange);
    assert!(
        rx.recv_timeout(std::time::Duration::from_millis(100))
            .is_err(),
        "exactly one event, never a second"
    );

    let d = host
        .describe(describe_req(open.dataset.clone()))
        .expect("describe still answers");
    assert_eq!(d.session_end, Some(EndReason::ObservedChange));

    let refused = host
        .viewport_query(viewport_req(open.dataset))
        .expect_err("refused");
    assert_eq!(refused.code, "engine.source_changed");
}

// -------------------------------------------------------------------------------------------
// K4 — coverage loss refuses with its own code, never source_changed
// -------------------------------------------------------------------------------------------

/// RECORDED MUTATION: in `SkpHost::open_dataset`'s sink closure, map every `WatchSignal` to
/// `SessionEndReason::ObservedChange` regardless of kind (never call `reason_of_signal`). Expected
/// failure: both assertions below fail — `engine.source_changed` where `engine.source_coverage_lost`
/// is expected.
#[test]
fn coverage_loss_refuses_with_its_own_code_never_source_changed() {
    let arm = injected_watch::InjectedArm::new();
    let host = host_with(arm.clone());
    let path = fixture("k4");
    let open = host.open_dataset(open_req(&path, "k4")).expect("open");
    let ticket = host
        .viewport_query(viewport_req(open.dataset.clone()))
        .expect("mints a ticket");

    arm.signal(
        &path,
        WatchSignal::CoverageLost {
            cause: "overflow".to_string(),
        },
    );

    // The pre-check refusal.
    let refused = host
        .viewport_query(viewport_req(open.dataset))
        .expect_err("refused");
    assert_eq!(
        refused.code, "engine.source_coverage_lost",
        "{}",
        refused.message
    );

    // The dead-ticket terminal, through the real `create_from_ticket` seam.
    let generations = host.generations();
    let factory = spatial_kernel::EngineSourceFactory::ticket_only(
        host.catalog(),
        host.tickets(),
        generations,
    );
    let detail = factory
        .create(&spatial_data_plane::transport::OpenRequest {
            operation: spatial_kernel::OPERATION.to_string(),
            params: ticket.stream.as_str().as_bytes().to_vec(),
        })
        .err()
        .expect("a ticket whose generation ended does not redeem");
    assert!(
        detail.starts_with("engine.source_coverage_lost: "),
        "the dead-ticket terminal must carry the coverage-lost code, not source_changed: {detail}"
    );
}

// -------------------------------------------------------------------------------------------
// K5 — a signal-free rearm does not restore an ended generation
// -------------------------------------------------------------------------------------------

/// **Empirical correction, recorded rather than silent.** `SkpHost::open_dataset` mints a fresh,
/// OS-CSPRNG `DatasetHandle` on every call, and that handle is the `GenerationRegistry` key — so a
/// close-then-reopen sequence at this (`SkpHost`) level can *never* share a registry key with the
/// open it replaced, regardless of any mutation to `mint_for_open`'s own `st.invalidated.remove`
/// line: a fresh key was never in `invalidated` to begin with. That line's own discriminating proof
/// is `session_generation.rs`'s pre-existing
/// `a_fresh_open_clears_an_earlier_invalidation_because_that_is_what_reopening_is`, which calls
/// `mint_for_open` with the **same** literal string key twice (the only way to reach that branch at
/// all) and is not this piece's to re-verify (it predates this piece and is unmodified).
///
/// What THIS test adds, novel at the `SkpHost` level: "a reopen watches again" — a real `OpenRecord`
/// is inserted on a *second* `open_dataset` for the same file, not just the first.
///
/// RECORDED MUTATION: in `SkpHost::open_dataset`'s `Watching` success arm, delete the
/// `self.watches.lock()...insert(..)` call. Expected failure: this test's final `describe`
/// assertion fails — `coverage.state` reports `checks-only` (`describe`'s own `None` arm, "no watch
/// was armed") for a dataset that really is being watched.
///
/// **Phase-2 delta 11 (optional, taken):** injects `CoverageLost` rather than `Change`, matching
/// case (c)'s own trigger (`Cases → tests`: "(c) A6, K4, K5") — a small change, since nothing below
/// reads the refusal's specific code.
// Mutation: see the RECORDED MUTATION above (delete the `Watching`-arm `self.watches` insert).
#[test]
fn a_signal_free_rearm_does_not_restore_an_ended_generation() {
    let arm = injected_watch::InjectedArm::new();
    let host = host_with(arm.clone());
    let path = fixture("k5");
    let open = host
        .open_dataset(open_req(&path, "k5-first"))
        .expect("open");
    arm.signal(
        &path,
        WatchSignal::CoverageLost {
            cause: "overflow".to_string(),
        },
    );
    assert!(
        host.viewport_query(viewport_req(open.dataset.clone()))
            .is_err(),
        "ended, refuses"
    );

    host.close_dataset(spatial_skp::v0::CloseDatasetRequest {
        skp: SKP_VERSION.to_string(),
        dataset: open.dataset,
    })
    .expect("close");

    // A fresh open of the SAME file, no signal injected this time — "signal-free".
    let reopened = host
        .open_dataset(open_req(&path, "k5-second"))
        .expect("reopen");
    let vq = host.viewport_query(viewport_req(reopened.dataset.clone()));
    assert!(
        vq.is_ok(),
        "a reopen with no new signal must not stay refused"
    );

    // "and a reopen watches again": the new open's coverage is a real watch, not checks-only.
    let d = host
        .describe(describe_req(reopened.dataset))
        .expect("describe");
    assert_eq!(d.coverage.state, CoverageState::Watching);
}

// -------------------------------------------------------------------------------------------
// K6 — a signal between arming and admission refuses the open
// -------------------------------------------------------------------------------------------

/// **Corrected scope, discovered while writing this test.** The recorded-signal check and
/// `watch.resolves_unchanged()` are now one refusal path (Amendment 5 item 1), not two ordered
/// steps: `resolves_unchanged()` is a second check beside the latch's own record (its doc, on
/// `ArmedWatch`), and independently catches the same injected signal, because a real
/// event flips both the latch and the watch's own `fired` flag together — this test's
/// `InjectedArm::fire_on_next_arm` reproduces that coupling faithfully rather than decoupling it
/// for convenience. The discriminating mutation skips the refusal path entirely.
///
/// RECORDED MUTATION: in `SkpHost::open_dataset`, mint the `SessionRef` and call
/// `generations.mint_for_open` before ever reaching the refusal path, skipping it (both the
/// recorded signal and `resolves_unchanged()`) as a no-op. Expected/observed failure:
/// `open_dataset` below no longer refuses — it admits a source this test already told the kernel
/// had changed before admission ever ran.
///
/// SECOND RECORDED MUTATION: restore the two braces at the pre-admission `Change` detail in
/// `engine_error_of_pre_admission_signal` (`kernel/src/skp.rs`). Applied at `74fd4f1de5e4400f0d0472a0d5c522e2468a08c7`,
/// run and reverted: this test FAILED on its `fields.detail` equality (K6: the refusal's
/// `fields.detail` against the brace-free pre-admission literal), `left` being `right` with a
/// `{` prepended and a `}` appended, `right: Some("[P6 placeholder] a notification arrived for
/// this source before admission")` — 1 failed; the other three tests of
/// `governance/forms/kernel/PRE-ADMISSION-CHANGE-DETAIL-BRACES-PREREGISTRATION.md` passed.
///
/// **Corrected comment (phase 2 delta 7).** The earlier revision of this comment claimed a
/// signal-free retry "would not be true if the first attempt had left anything behind" — false: a
/// refused open returns no handle, and the retry runs under a fresh, OS-CSPRNG `DatasetHandle` key
/// (`k6-clean`'s own mint), so the retry succeeding proves nothing about what the first attempt did
/// or did not leave in the catalog or the generation registry (`state/consults/2026-09-25-source-
/// watcher-between-phases.md`, Amendment 3 item 4). §4's no-catalog-entry clause is now asserted directly,
/// against the same handle the refused call minted internally but never returned —
/// `Catalog::names()` (already `pub`, an existing accessor with its own product callers) is read
/// before the retry runs at all. §4's no-generation clause stays unproven here: an accessor for it would be
/// the test-only `pub` item §5 forbids, so that clause is not asserted (Amendment 3 item 4's own
/// reduction).
// Mutation: see the RECORDED MUTATION above (mint before the latch check, skipping the refusal path).
// RECORDED MUTATION: a_signal_between_arming_and_admission_refuses_the_open: (a) `open_under` retries while a `ChangeBeforeAdmission` comes back, in a loop or up to 3 attempts; expected failure: the `expect_err` below, because the third attempt admits. (b) a second refusal returned with another detail; expected failure: the detail assertion below. The two recorded mutations above stand.
#[test]
fn a_signal_between_arming_and_admission_refuses_the_open() {
    let arm = injected_watch::InjectedArm::new();
    let (tx, rx) = session_end_channel();
    let host = SkpHost::new(
        Arc::new(Catalog::new()),
        StreamRegistry::new(),
        arm.clone(),
        tx,
    );
    let path = fixture("k6");

    // Two arms: the open is tried once more after the first signal, and the second signal refuses it.
    arm.fire_on_next_arms(&path, WatchSignal::Change { action: "modified" }, 2);
    let refused = host
        .open_dataset(open_req(&path, "k6"))
        .expect_err("refused before admission");
    assert_eq!(refused.code, "engine.source_changed", "{}", refused.message);
    assert_eq!(
        refused.fields.get("detail").map(String::as_str),
        Some("[P6 placeholder] a notification arrived for this source before admission"),
        "K6: the refusal's fields.detail against the brace-free pre-admission literal"
    );
    // Asserted before any later open of the same fixture: one more attempt, and no third.
    assert_eq!(
        arm.arm_count(&path),
        2,
        "K6: the open was tried once more, and not a third time"
    );

    // No event for an open that never admitted (case (e)): no generation ever existed to end.
    assert!(
        rx.recv_timeout(std::time::Duration::from_millis(100))
            .is_err(),
        "an open refused before admission must never emit"
    );

    // No catalog entry: asserted directly, before the retry runs (phase 2 delta 7).
    assert!(
        host.catalog().names().is_empty(),
        "a refused-before-admission open must leave no catalog entry behind"
    );

    // A second, signal-free open of the SAME path succeeds cleanly under its own fresh handle.
    let open = host
        .open_dataset(open_req(&path, "k6-clean"))
        .expect("a clean retry succeeds");
    assert!(host.viewport_query(viewport_req(open.dataset)).is_ok());
}

// -------------------------------------------------------------------------------------------
// GS1, GS2 — a signal recorded before a `ChecksOnly` outcome refuses the open
// (`kernel/WATCH-GRANDPARENT-SPAWN-SIGNAL-PREREGISTRATION.md` §4)
// -------------------------------------------------------------------------------------------

/// The shared body of GS1 and GS2: `path` arms as `ChecksOnly` after `signal` was delivered to the
/// sink inside `arm()` (the product's ordering, §0 item 2). The open must refuse with `code`, leave
/// no catalog entry, emit no event; a second open (checks-only, nothing queued) admits as K8 does.
fn a_checks_only_open_refuses_a_recorded_signal(name: &str, signal: WatchSignal, code: &str) {
    let arm = injected_watch::InjectedArm::new();
    let (tx, rx) = session_end_channel();
    let host = SkpHost::new(
        Arc::new(Catalog::new()),
        StreamRegistry::new(),
        arm.clone(),
        tx,
    );
    let path = fixture(name);
    arm.mark_checks_only(&path, "test: the grandparent directory could not be opened");
    // A `Change` before admission is tried once more, so it is queued on two arms and both attempts
    // meet it; a `CoverageLost` is not tried again, so one arm.
    let change = matches!(signal, WatchSignal::Change { .. });
    arm.fire_on_next_arms(&path, signal, if change { 2 } else { 1 });

    let refused = host
        .open_dataset(open_req(&path, name))
        .expect_err("refused before admission, whichever arm outcome followed the signal");
    assert_eq!(refused.code, code, "{}", refused.message);
    if change {
        // Asserted before any later open of the same fixture.
        assert_eq!(
            arm.arm_count(&path),
            2,
            "a Change recorded before a checks-only outcome is tried once more, and not a third time"
        );
    }

    assert!(
        host.catalog().names().is_empty(),
        "a refused open must leave no catalog entry behind"
    );
    assert!(
        rx.recv_timeout(std::time::Duration::from_millis(100))
            .is_err(),
        "an open refused before admission must never emit"
    );

    let open = host
        .open_dataset(open_req(&path, &format!("{name}-clean")))
        .expect("a checks-only open with no recorded signal still admits");
    let d = host.describe(describe_req(open.dataset)).expect("describe");
    assert_eq!(d.coverage.state, CoverageState::ChecksOnly);
}

/// RECORDED MUTATION: in `SkpHost::open_dataset`'s `ChecksOnly` arm, skip the latch read and admit
/// unconditionally (the 38bb2d63 body). Expected failure: `open_dataset` returns `Ok`, so the
/// helper's `expect_err` panics.
// Mutation: see the RECORDED MUTATION above (the `ChecksOnly` arm admits without reading the latch).
// RECORDED MUTATION: a_signal_recorded_before_a_checks_only_outcome_refuses_the_open: the `ChecksOnly` arm skips the latch read and admits unconditionally, as recorded above, and stands; expected failure: the helper's `expect_err`, as recorded above.
#[test]
fn a_signal_recorded_before_a_checks_only_outcome_refuses_the_open() {
    a_checks_only_open_refuses_a_recorded_signal(
        "gs1",
        WatchSignal::Change { action: "modified" },
        "engine.source_changed",
    );
}

/// RECORDED MUTATION: in the `ChecksOnly` arm's refusal, map every recorded signal to
/// `EngineError::SourceChanged`. Expected failure: the code assertion fails
/// (`engine.source_changed` where `engine.source_coverage_lost` is expected); GS1 stays green.
// Mutation: see the RECORDED MUTATION above (the `ChecksOnly` refusal maps every signal to SourceChanged).
#[test]
fn a_coverage_loss_recorded_before_a_checks_only_outcome_refuses_with_its_own_code() {
    a_checks_only_open_refuses_a_recorded_signal(
        "gs2",
        WatchSignal::CoverageLost {
            cause: "overflow".to_string(),
        },
        "engine.source_coverage_lost",
    );
}

// -------------------------------------------------------------------------------------------
// K7 — the first reason wins and is the emitted reason
// -------------------------------------------------------------------------------------------

/// RECORDED MUTATION: in `GenerationRegistry::invalidate`, replace
/// `st.invalidated.entry(dataset.to_string()).or_insert(reason)` with an unconditional
/// `st.invalidated.insert(dataset.to_string(), reason)` (overwrite every time). Expected failure:
/// `describe.session_end` below reports `CoverageLost` (the second signal), not the first
/// `ObservedChange`.
#[test]
fn the_first_reason_wins_and_is_the_emitted_reason() {
    let arm = injected_watch::InjectedArm::new();
    let host = host_with(arm.clone());
    let path = fixture("k7");
    let open = host.open_dataset(open_req(&path, "k7")).expect("open");

    arm.signal(&path, WatchSignal::Change { action: "modified" });
    // A second signal on the same (already-ended) generation. The real adapter could never
    // deliver this (one signal per handle), but the kernel's own bookkeeping must be idempotent
    // and defensive regardless of what a future caller does.
    arm.signal(
        &path,
        WatchSignal::CoverageLost {
            cause: "overflow".to_string(),
        },
    );

    let d = host.describe(describe_req(open.dataset)).expect("describe");
    assert_eq!(
        d.session_end,
        Some(EndReason::ObservedChange),
        "the first mark stands"
    );
}

// -------------------------------------------------------------------------------------------
// K8 — an unwatchable source opens checks-only and describe says so
// -------------------------------------------------------------------------------------------

/// RECORDED MUTATION: in `SkpHost::describe`, hardcode `CoverageState::Watching` instead of
/// reading `self.watches`. Expected failure: this test's `assert_eq!` on `coverage.state` fails.
#[test]
fn an_unwatchable_source_opens_checks_only_and_describe_says_so() {
    let arm = injected_watch::InjectedArm::new();
    let host = host_with(arm.clone());
    let path = fixture("k8");
    arm.mark_checks_only(&path, "test: the parent directory could not be opened");

    let open = host
        .open_dataset(open_req(&path, "k8"))
        .expect("open still succeeds, checks-only");
    let d = host
        .describe(describe_req(open.dataset.clone()))
        .expect("describe");
    assert_eq!(d.coverage.state, CoverageState::ChecksOnly);
    assert_eq!(
        d.coverage.reason.as_deref(),
        Some("test: the parent directory could not be opened")
    );

    // Case (d): checks-only still admits queries — there is no watch to have detected anything.
    assert!(host.viewport_query(viewport_req(open.dataset)).is_ok());
}

// -------------------------------------------------------------------------------------------
// K9 — a loss after admission ends the generation and describe still says watching
// -------------------------------------------------------------------------------------------

/// RECORDED MUTATION: in `SkpHost::describe`, rewrite `coverage` to `ChecksOnly` whenever
/// `session_end.is_some()`. Expected failure: this test's post-signal `coverage.state` assertion
/// fails — rule 3 says coverage is fixed at admission and never downgraded by a later loss.
#[test]
fn a_loss_after_admission_ends_the_generation_and_describe_still_says_watching() {
    let arm = injected_watch::InjectedArm::new();
    let host = host_with(arm.clone());
    let path = fixture("k9");
    let open = host.open_dataset(open_req(&path, "k9")).expect("open");

    let before = host
        .describe(describe_req(open.dataset.clone()))
        .expect("describe before");
    assert_eq!(before.coverage.state, CoverageState::Watching);

    arm.signal(
        &path,
        WatchSignal::CoverageLost {
            cause: "overflow".to_string(),
        },
    );

    let after = host
        .describe(describe_req(open.dataset))
        .expect("describe after");
    assert_eq!(
        after.coverage.state,
        CoverageState::Watching,
        "rule 3: never downgraded"
    );
    assert_eq!(after.session_end, Some(EndReason::CoverageLost));
}

// -------------------------------------------------------------------------------------------
// K10 — no batch from an ended generation is admitted and nothing reloads
// -------------------------------------------------------------------------------------------

/// RECORDED MUTATION: in `GenerationRegistry::live_generation`, mint a fresh generation over an
/// invalidated one instead of returning `Err(NotLive::Ended(reason))` (insert it and answer `Ok`).
/// Expected failure: the retry `viewport_query` below succeeds — a "reload" that must never happen.
/// Applied at `12ccbeb`, run and reverted:
/// `no_batch_from_an_ended_generation_is_admitted_and_nothing_reloads` FAILED on
/// `no new ticket is ever minted against an ended generation`.
#[test]
fn no_batch_from_an_ended_generation_is_admitted_and_nothing_reloads() {
    let arm = injected_watch::InjectedArm::new();
    let host = host_with(arm.clone());
    let path = fixture("k10");
    let open = host.open_dataset(open_req(&path, "k10")).expect("open");
    let ticket = host
        .viewport_query(viewport_req(open.dataset.clone()))
        .expect("mints a ticket");

    arm.signal(&path, WatchSignal::Change { action: "modified" });

    assert_eq!(
        host.generations().ticket_liveness(ticket.stream.as_str()),
        spatial_kernel::skp::TicketLiveness::EndedBySourceChange
    );
    // Retrying does not "reload" a fresh batch from the ended generation.
    let retried = host.viewport_query(viewport_req(open.dataset));
    assert!(
        retried.is_err(),
        "no new ticket is ever minted against an ended generation"
    );
}

// -------------------------------------------------------------------------------------------
// K11 — describe reports checks full for an undegraded fixture
// -------------------------------------------------------------------------------------------

/// RECORDED MUTATION: in `SkpHost::describe`, report `ChecksState::Degraded` with an empty
/// `components` list unconditionally. Expected failure: this test's `assert_eq!` fails.
#[test]
fn describe_reports_checks_full_for_an_undegraded_fixture() {
    let arm = injected_watch::InjectedArm::new();
    let host = host_with(arm);
    let path = fixture("k11");
    let open = host.open_dataset(open_req(&path, "k11")).expect("open");
    let d = host.describe(describe_req(open.dataset)).expect("describe");
    assert_eq!(d.checks.state, ChecksState::Full);
    assert!(d.checks.components.is_empty());
}

// -------------------------------------------------------------------------------------------
// K12 — source_coverage_lost maps to its own code and detail
// -------------------------------------------------------------------------------------------

/// RECORDED MUTATION: in `error_of`, route `EngineError::SourceCoverageLost` through the
/// `SourceChanged` arm's code (`"source_changed"`) instead of its own. Expected failure: this
/// test's `assert_eq!` on `code` fails.
#[test]
fn source_coverage_lost_maps_to_its_own_code_and_detail() {
    let e = spatial_engine::EngineError::SourceCoverageLost {
        detail: "overflow".to_string(),
    };
    let mapped = error_of(&e);
    assert_eq!(mapped.code, "engine.source_coverage_lost");
    assert_eq!(
        mapped.fields.get("detail").map(String::as_str),
        Some("overflow")
    );
}

// -------------------------------------------------------------------------------------------
// K13 — describe after an end carries session_end, and describe/cancel/close still answer
// -------------------------------------------------------------------------------------------

/// RECORDED MUTATION: in `SkpHost::describe`, refuse (return `Err`) when
/// `generations.ended_reason(..)` is `Some`. Expected failure: this test's `describe` call panics
/// on `.expect(..)`.
#[test]
fn describe_after_an_end_carries_session_end_and_describe_cancel_close_still_answer() {
    let arm = injected_watch::InjectedArm::new();
    let host = host_with(arm.clone());
    let path = fixture("k13");
    let open = host.open_dataset(open_req(&path, "k13")).expect("open");

    arm.signal(&path, WatchSignal::Change { action: "modified" });

    let d = host
        .describe(describe_req(open.dataset.clone()))
        .expect("describe still answers");
    assert_eq!(d.session_end, Some(EndReason::ObservedChange));

    let cancelled = host
        .cancel(spatial_skp::v0::CancelRequest {
            skp: SKP_VERSION.to_string(),
            handle: "sh_00000000000000000000000000000000".to_string(),
        })
        .expect("cancel still answers");
    assert_eq!(cancelled.state, spatial_skp::v0::CancelState::Unknown);

    let closed = host
        .close_dataset(spatial_skp::v0::CloseDatasetRequest {
            skp: SKP_VERSION.to_string(),
            dataset: open.dataset,
        })
        .expect("close still answers");
    assert_eq!(closed.cancelled_streams, 0);
}

// -------------------------------------------------------------------------------------------
// K14 — two opens of one file return distinct session references
// -------------------------------------------------------------------------------------------

/// RECORDED MUTATION: in `SkpHost::open_dataset`, mint one `SessionRef` at host construction and
/// reuse it for every open instead of calling `SessionRef::mint()` per open. Expected failure:
/// this test's `assert_ne!` fails.
#[test]
fn two_opens_of_one_file_return_distinct_session_references() {
    let arm = injected_watch::InjectedArm::new();
    let host = host_with(arm);
    let path = fixture("k14");
    let open1 = host.open_dataset(open_req(&path, "k14-a")).expect("open 1");
    let open2 = host.open_dataset(open_req(&path, "k14-b")).expect("open 2");
    assert_ne!(open1.session, open2.session);
}

// -------------------------------------------------------------------------------------------
// K-R1 to K-R3 — a change before admission is tried once more
// (`governance/forms/kernel/OPEN-TRIED-ONCE-MORE-AFTER-A-NOTIFICATION-BEFORE-ADMISSION-PREREGISTRATION.md` §4)
// -------------------------------------------------------------------------------------------

/// A host whose session-end events go to the returned receiver.
fn host_and_events(
    arm: Arc<dyn SourceWatchArm>,
) -> (Arc<SkpHost>, spatial_kernel::skp::SessionEndReceiver) {
    let (tx, rx) = session_end_channel();
    let host = SkpHost::new(Arc::new(Catalog::new()), StreamRegistry::new(), arm, tx);
    (Arc::new(host), rx)
}

/// C1, C2, C7: one `Change` recorded before admission; the open is made once more from the start and
/// the second attempt is admitted, with nothing of the first left in the catalog or sent as an event.
// RECORDED MUTATION: one_change_before_admission_is_tried_once_more_and_the_second_attempt_is_admitted: (1) `open_under` returns the first attempt's refusal; expected failure: the `expect("admitted on the second attempt")`. (2) on a `ChangeBeforeAdmission` the first attempt's catalog entry is not removed; expected failure: the one-entry assertion.
#[test]
fn one_change_before_admission_is_tried_once_more_and_the_second_attempt_is_admitted() {
    let arm = injected_watch::InjectedArm::new();
    let (host, rx) = host_and_events(arm.clone());
    let path = fixture("kr1");

    arm.fire_on_next_arm(&path, WatchSignal::Change { action: "added" });
    let open = host
        .open_dataset(open_req(&path, "kr1"))
        .expect("admitted on the second attempt");

    assert_eq!(
        arm.arm_count(&path),
        2,
        "the open was tried once more, and once only"
    );
    assert_eq!(
        host.catalog().names(),
        vec![open.dataset.as_str().to_string()],
        "the catalog holds the admitted handle and nothing of the first attempt"
    );
    assert!(
        rx.recv_timeout(std::time::Duration::from_millis(100))
            .is_err(),
        "no event for the refused first attempt, and none for the admitted second"
    );
    let d = host
        .describe(describe_req(open.dataset.clone()))
        .expect("describe");
    assert_eq!(d.coverage.state, CoverageState::Watching);
    assert!(host.viewport_query(viewport_req(open.dataset)).is_ok());
}

/// C1 on the `ChecksOnly` path: the same, with a path that arms as `ChecksOnly`.
// RECORDED MUTATION: one_change_before_a_checks_only_outcome_is_tried_once_more_and_admitted_checks_only: the `ChecksOnly` arm's `Change` refusal is built as `Other`; expected failure: the `expect("admitted on the second attempt")`.
#[test]
fn one_change_before_a_checks_only_outcome_is_tried_once_more_and_admitted_checks_only() {
    let arm = injected_watch::InjectedArm::new();
    let (host, rx) = host_and_events(arm.clone());
    let path = fixture("kr1b");
    arm.mark_checks_only(&path, "test: the parent directory could not be opened");

    arm.fire_on_next_arm(&path, WatchSignal::Change { action: "added" });
    let open = host
        .open_dataset(open_req(&path, "kr1b"))
        .expect("admitted on the second attempt");

    assert_eq!(arm.arm_count(&path), 2, "tried once more, and once only");
    assert_eq!(
        host.catalog().names(),
        vec![open.dataset.as_str().to_string()],
        "one catalog entry, the admitted one"
    );
    assert!(
        rx.recv_timeout(std::time::Duration::from_millis(100))
            .is_err(),
        "no event"
    );
    let d = host.describe(describe_req(open.dataset)).expect("describe");
    assert_eq!(d.coverage.state, CoverageState::ChecksOnly);
}

/// Delegates to an [`injected_watch::InjectedArm`], and on its second `arm()` call, after the
/// delegation, rewrites `rewrite` with a smaller fixture and records the new file's hash.
struct RewritesInsideItsSecondArm {
    inner: Arc<injected_watch::InjectedArm>,
    rewrite: PathBuf,
    calls: AtomicUsize,
    after: Mutex<Option<String>>,
}

impl SourceWatchArm for RewritesInsideItsSecondArm {
    fn arm(&self, path: &Path, sink: WatchSink) -> ArmOutcome {
        let call = self.calls.fetch_add(1, Ordering::SeqCst);
        let outcome = self.inner.arm(path, sink);
        if call == 1 {
            write_geoparquet(
                &self.rewrite,
                &FixtureSpec {
                    features: 25,
                    avg_vertices: 6,
                    hole_every: 0,
                    ..Default::default()
                },
            )
            .expect("the second fixture, written inside the second arm");
            let bytes = std::fs::read(&self.rewrite).expect("read back");
            *self.after.lock().unwrap() = Some(sha256_hex(&bytes));
        }
        outcome
    }
}

/// C2: everything the admitted open holds was read after its own watch was armed. The file is
/// rewritten inside the second `arm()`, after the first attempt read the 40-feature file; the
/// admitted open must describe the 25-feature file.
// RECORDED MUTATION: the_admitted_open_holds_what_its_own_attempt_read_after_its_own_arming: the second attempt reuses the first attempt's `Dataset` instead of calling `open_cancellable`; expected failure: the `row_count` assertion (40 where 25 is expected), or the rewrite if the kept `Dataset` holds the file.
#[test]
fn the_admitted_open_holds_what_its_own_attempt_read_after_its_own_arming() {
    let inner = injected_watch::InjectedArm::new();
    let path = fixture("kr1c");
    let before = sha256_hex(&std::fs::read(&path).expect("the first fixture"));
    let arm = Arc::new(RewritesInsideItsSecondArm {
        inner: inner.clone(),
        rewrite: path.clone(),
        calls: AtomicUsize::new(0),
        after: Mutex::new(None),
    });
    let (host, _rx) = host_and_events(arm.clone());

    inner.fire_on_next_arm(&path, WatchSignal::Change { action: "added" });
    let open = host
        .open_dataset(open_req(&path, "kr1c"))
        .expect("admitted on the second attempt");

    assert_eq!(inner.arm_count(&path), 2);
    let after = arm.after.lock().unwrap().clone().expect("the rewrite ran");
    assert_ne!(before, after, "the second fixture is another file");
    assert_eq!(
        sha256_hex(&std::fs::read(&path).expect("the file after the open")),
        after,
        "the file after the open is the second fixture"
    );
    let d = host.describe(describe_req(open.dataset)).expect("describe");
    assert_eq!(
        d.row_count.value.as_ref().map(|v| v.0),
        Some(25),
        "the admitted open describes the file its own attempt read"
    );
    assert_eq!(d.row_count.basis, "identity-uniqueness-scan-full-file");
}

/// C4: a `CoverageLost` recorded before admission is not tried again.
// RECORDED MUTATION: a_coverage_loss_before_admission_is_not_tried_again: the second attempt is taken on any recorded signal; expected failure: the `expect_err`, because the second attempt admits.
#[test]
fn a_coverage_loss_before_admission_is_not_tried_again() {
    let arm = injected_watch::InjectedArm::new();
    let (host, rx) = host_and_events(arm.clone());
    let path = fixture("kr2");

    arm.fire_on_next_arm(
        &path,
        WatchSignal::CoverageLost {
            cause: "overflow".to_string(),
        },
    );
    let refused = host
        .open_dataset(open_req(&path, "kr2"))
        .expect_err("refused, and not tried again");
    assert_eq!(
        refused.code, "engine.source_coverage_lost",
        "{}",
        refused.message
    );
    assert_eq!(arm.arm_count(&path), 1, "no second attempt");
    assert!(host.catalog().names().is_empty(), "no catalog entry");
    assert!(
        rx.recv_timeout(std::time::Duration::from_millis(100))
            .is_err(),
        "no event"
    );
}

/// A watch that says it has delivered a signal, though the sink never receives one.
struct DeliversNothing;

impl ArmedWatch for DeliversNothing {
    fn resolves_unchanged(&self) -> bool {
        false
    }
}

/// An arm that returns [`DeliversNothing`] and counts its calls.
struct ArmsADeliversNothingWatch {
    calls: AtomicUsize,
}

impl SourceWatchArm for ArmsADeliversNothingWatch {
    fn arm(&self, _path: &Path, _sink: WatchSink) -> ArmOutcome {
        self.calls.fetch_add(1, Ordering::SeqCst);
        ArmOutcome::Watching(Box::new(DeliversNothing))
    }
}

/// C4: the coverage-lost fallback (Amendment 5 item 1 of the watcher form) is not tried again. The
/// double breaks `ArmedWatch`'s contract on purpose: `resolves_unchanged()` is false and no signal is
/// ever delivered, which is the case the fallback exists for. Its arm counts its own calls.
// RECORDED MUTATION: the_coverage_lost_fallback_is_not_tried_again: the fallback is built as `ChangeBeforeAdmission`; expected failure: the arm count (2 where 1 is expected).
#[test]
fn the_coverage_lost_fallback_is_not_tried_again() {
    let arm = Arc::new(ArmsADeliversNothingWatch {
        calls: AtomicUsize::new(0),
    });
    let (host, _rx) = host_and_events(arm.clone());
    let path = fixture("kr2b");

    let refused = host
        .open_dataset(open_req(&path, "kr2b"))
        .expect_err("refused by the fallback");
    assert_eq!(
        refused.code, "engine.source_coverage_lost",
        "{}",
        refused.message
    );
    assert_eq!(
        refused.fields.get("detail").map(String::as_str),
        Some(
            "[P6 placeholder] a notification arrived for this source before admission, but its \
             kind could not be recovered after disarming"
        )
    );
    assert_eq!(arm.calls.load(Ordering::SeqCst), 1, "no second attempt");
}

/// C4: an open the engine itself refuses is not tried again, even with a `Change` recorded first
/// (Amendment 2 item 17). The path is a directory, which `Dataset::open_inner` refuses by name.
// RECORDED MUTATION: an_open_the_engine_refuses_is_not_tried_again_even_with_a_change_recorded: any refusal is retried once a `Change` is recorded; expected failure: the arm count (2 where 1 is expected).
#[test]
fn an_open_the_engine_refuses_is_not_tried_again_even_with_a_change_recorded() {
    let arm = injected_watch::InjectedArm::new();
    let (host, _rx) = host_and_events(arm.clone());
    let path = dir().join("kr2c-dir");
    std::fs::create_dir_all(&path).expect("a directory");

    arm.fire_on_next_arm(&path, WatchSignal::Change { action: "added" });
    let refused = host
        .open_dataset(open_req(&path, "kr2c"))
        .expect_err("the engine refuses a directory");
    assert_eq!(
        refused.code, "engine.identity_ordinal_partitioned_unsupported",
        "{}",
        refused.message
    );
    assert!(
        refused
            .fields
            .get("detail")
            .is_some_and(|d| d.ends_with("is a directory")),
        "{:?}",
        refused.fields
    );
    assert_eq!(arm.arm_count(&path), 1, "no second attempt");
}

/// The watch of [`CancelsTheOpenWhenAsked`]: it asks the host to cancel the open that armed it, from
/// inside admission, and then says a signal was delivered.
struct CancelsTheOpenWhenAsked {
    host: Arc<OnceLock<Weak<SkpHost>>>,
    key: String,
}

impl ArmedWatch for CancelsTheOpenWhenAsked {
    fn resolves_unchanged(&self) -> bool {
        let host = self
            .host
            .get()
            .and_then(Weak::upgrade)
            .expect("the host is set after its construction and outlives the open");
        host.cancel(CancelRequest {
            skp: SKP_VERSION.to_string(),
            handle: self.key.clone(),
        })
        .expect("cancel by the open's key");
        false
    }
}

/// An arm that delivers a `Change` inside `arm()` and returns a watch that cancels the open.
struct ChangesThenCancels {
    host: Arc<OnceLock<Weak<SkpHost>>>,
    key: String,
    calls: AtomicUsize,
}

impl SourceWatchArm for ChangesThenCancels {
    fn arm(&self, _path: &Path, sink: WatchSink) -> ArmOutcome {
        self.calls.fetch_add(1, Ordering::SeqCst);
        sink(WatchSignal::Change { action: "modified" });
        ArmOutcome::Watching(Box::new(CancelsTheOpenWhenAsked {
            host: self.host.clone(),
            key: self.key.clone(),
        }))
    }
}

/// C4: a `Change` before admission, on an open the caller cancelled, is not tried again. The watch's
/// `resolves_unchanged()` cancels the open through `SkpHost::cancel` before it answers, so the token
/// is cancelled when the first attempt's refusal comes back.
// RECORDED MUTATION: a_change_before_admission_of_a_cancelled_open_is_not_tried_again: the `!cancel.is_cancelled()` condition is dropped; expected failure: the arm count (2 where 1 is expected, asserted first), the second attempt refusing with `engine.cancelled`.
#[test]
fn a_change_before_admission_of_a_cancelled_open_is_not_tried_again() {
    let cell: Arc<OnceLock<Weak<SkpHost>>> = Arc::new(OnceLock::new());
    let arm = Arc::new(ChangesThenCancels {
        host: cell.clone(),
        key: "kr3".to_string(),
        calls: AtomicUsize::new(0),
    });
    let (host, _rx) = host_and_events(arm.clone());
    cell.set(Arc::downgrade(&host))
        .expect("set once, after construction");
    let path = fixture("kr3");

    let refused = host
        .open_dataset(open_req(&path, "kr3"))
        .expect_err("refused");
    assert_eq!(
        arm.calls.load(Ordering::SeqCst),
        1,
        "a cancelled open is not tried again"
    );
    assert_eq!(refused.code, "engine.source_changed", "{}", refused.message);
}
