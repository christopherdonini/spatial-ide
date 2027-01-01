// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! **Publish a static bundle** — the hero slice's last operation (`docs/07`, ADR-008).
//!
//! Cancellable, progress-reporting, streaming (`docs/01` principle 7). Stages into a sibling
//! directory and finalizes with a single rename, so a bundle under the destination name is either
//! complete and valid or absent — never partial.
//!
//! ## This is a class-3 external side effect, and this module is the **unguarded** half of it
//!
//! ADR-006 classes an operation that writes outside the workspace as an external side effect:
//! approval-gated, and **never called undoable**. `docs/09` is more specific: "Export and publish
//! are distinct capabilities", which a grant to write never implies, and "Class-3 side effects
//! (ADR-006) always require approval."
//!
//! The gate now exists, and it is **not here**. [`crate::permission::boundary::execute`] is what
//! checks a scoped grant, obtains an explicit approval and writes the two audit records; the
//! entry point in this module is named [`publish_unguarded`] because that is what it is. Every
//! non-test caller inside this crate goes through the boundary, and
//! `kernel/tests/permission_boundary.rs` asserts that with a scan over this crate's own source —
//! a line-oriented one, whose two limits that test states rather than glosses.
//!
//! **[`publish_unguarded`] stays `pub`, and the residual is stated rather than hidden.** The bundle
//! format's own suite (`kernel/tests/publish.rs`) drives this operation directly, some thirty times,
//! to assert things about manifests and partitions. Routing all of it through the authorization
//! model would mean a grant bug failing thirty *format* tests with no way to tell which property
//! broke. So an external caller can still reach an ungated publish, the name says so, and this
//! paragraph is the record of the trade. It is flagged for the human in
//! `kernel/PERMISSION-BOUNDARY.md`.
//!
//! The operation still declares its reversibility class on this API — [`REVERSIBILITY_CLASS`] and
//! [`OPERATION_CLASS`] — because ADR-006's declaration is addressed to the caller deciding whether
//! to invoke it, and that is true of a caller who has been through the boundary as well as one who
//! has not.
//!
//! **The class is not recorded in the manifest, and is not claimed to be.** ADR-006's declaration
//! is addressed to the *caller deciding whether to invoke the operation*, and by the time a bundle
//! exists that decision has been made. A field in the manifest would tell a bundle's reader
//! something about an act they did not perform and cannot undo. Adding one is a live option — it
//! would document how the artifact came to exist — but it is a different thing from the ADR-006
//! declaration and would not discharge it.
//!
//! ## The order of operations, and why it is that order
//!
//! 1. **Preflight, which creates nothing.** These refusals all come before the staging directory
//!    exists: the row-filter gate, the degrees and geometry-encoding refusals, the refusal of a
//!    session-tier identity, the dataset name, the licenses, the projection with the
//!    bundle-format restriction, the style compiled against it, and the reader ceilings. Then the
//!    source pin is read.
//! 2. **Check the destination, then create the staging directory** — before the
//!    query, before the hash. An unwritable destination is then refused in milliseconds rather than
//!    after a whole-file read.
//! 3. **Verify the source pin.** The pin was taken by an explicit earlier call; this re-hashes and
//!    compares. The brief says "between open and publish"; what is actually checked is **between
//!    pin and publish**, which is a faithful substitution and is recorded as what it is.
//! 4. **Stream, ordered, writing one partition per batch**, hashing and bounding as it goes: a
//!    partition that would bring the rows written above the reader's `MAX_FEATURES` is refused
//!    before it is written, by the same failure path as any other error here.
//! 5. **Write the style, the viewer and the manifest.**
//! 6. **Re-check the source with the fail-closed heuristic**, write the sidecar, **scan every
//!    staged file for the `docs/09` classes** (`bundle::redaction`; a match that is not
//!    operator-declared refuses; a viewer/ file whose bytes match the viewer build's record was
//!    scanned at that build and is not scanned again), then rename.
//!
//! ## Declared recovery policy (ADR-010 rule 7)
//!
//! **`none` — fail visibly, remove the staging directory, terminate with a typed error.** No retry,
//! no resume, no partial bundle kept for later. A staging directory that cannot be removed is
//! reported rather than swallowed, carrying the failure it was cleaning up after.

use std::io::Write as _;
use std::path::{Path, PathBuf};

use spatial_engine::{CancelToken, Dataset, IdUniqueness, ViewportQuery};
use spatial_renderer::canonical;
use spatial_renderer::CompiledStyle;

use crate::bundle::redaction::{self, MachineIdentifiers};
use crate::bundle::{
    self, Asset, BuildInfo, Column, Filter, FormatDeclaration, Known, License, LicenseTerms,
    Locator, Manifest, Operation, Redistribution, Reproducibility, ResourceRef, Software, Unknown,
    ViewerLicense,
};
use crate::permission::grant::resolve_destination;
use crate::permission::PermissionError;

pub mod ceilings;
pub mod error;
pub mod viewer_assets;

pub use error::PublishError;
pub use viewer_assets::{ViewerAsset, ViewerAssets, MAX_VIEWER_ASSETS, MAX_VIEWER_ASSET_BYTES};

// Re-exported so a caller building a `PublishRequest` does not have to reach into `bundle` for the
// two types one of its required fields is made of. This is also how they reach this module's own
// code — a second private `use` of the same names would shadow the re-export.
pub use crate::bundle::{CorrespondingSource, CorrespondingSourceKind};

/// ADR-006's reversibility class for this operation, declared on the API rather than implied.
///
/// A published bundle is files written outside any transaction, in a location the operation does not
/// own. Nothing here can undo that, and nothing here will claim it can.
pub const REVERSIBILITY_CLASS: &str = "irreversible";

/// ADR-006's operation class for this operation: **3, external side effect**.
///
/// A constant rather than a literal in a prompt string. The approval prompt must present "the
/// operation's declared class", and a `3` typed into a UI message would be a number backed by
/// nothing — it could drift from ADR-006's table with no compiler and no test noticing.
pub const OPERATION_CLASS: u8 = 3;

/// The operation identifier carried in the manifest's operation digest.
pub const OPERATION: &str = "publish-static-bundle";

/// **Bytes written between cancellation polls inside one partition (ADR-010 rule 6).**
///
/// ADR-017 §15 and `spatial_engine`'s partition ceilings together said "the uninterruptible window
/// is one partition's encode and write". `kernel/RESULTS.md`'s fifth section then measured that
/// window at a p95 of **418.321 ms** against `docs/08`'s 100 ms, so the sentence was true and the
/// bound it implied was not tight enough to be useful.
///
/// **What class of thing this is — the taxonomy applied, not assumed.** Three things are kept
/// apart here, because conflating them is how a budget gets met by wishful arithmetic:
///
/// 1. **Code-controlled poll cadence.** This constant, and *only* this: **256 KiB of payload passes
///    between consecutive cancellation checks.** That is a quantity this code fully controls, it is
///    exact, and it is the whole of what the constant declares.
/// 2. **Maximum uninterruptible operation.** The `write_all` of one chunk, the `File::create`, and
///    the `sync_all` are each a single blocking filesystem syscall. **`std` on Windows offers no
///    interruptible file write, so none of them has a bound this workspace can derive** — they are
///    unbounded external sections and are named as such.
/// 3. **Measured end-to-end latency.** The only thing that carries a verdict, and it is not here.
///
/// **The honest form of the narrowed window**, with every term's class attached:
///
/// > one `write_all` of ≤ 256 KiB (**unbounded**) + one `File::create` (**unbounded**) + one
/// > `sync_all` (**unbounded**)
///
/// **A previous revision of this comment derived "25.0 ms per chunk" from a declared 10 MB/s floor
/// write rate and called it a worst case. That was wrong and is withdrawn.** A floor rate for a
/// blocking filesystem is an assumption about an external system, not a derivation; a disk under
/// writeback pressure — which is exactly the state 5.7 GB of partitions produces — can stall a
/// single write arbitrarily. The fifth section's own inter-partition cadence **max of 999.924 ms**
/// against a p50 of 8.573 ms is that stall, measured. An estimate of the typical cost is still
/// useful and is offered as one below, but it may not be quoted as a ceiling and no verdict may
/// rest on it:
///
/// > *estimate only, not a bound* — at the 68.2 MB/s the fifth section's publish sustained
/// > in aggregate, 256 KiB is ≈ 3.7 ms.
///
/// So chunking narrows the window **in bytes, exactly**, and **in time, only typically**. It does
/// not on its own discharge the 100 ms budget, and the sixth section is where that is measured
/// rather than argued. Per `NEXT-CUT.md`'s pre-authorized outcome, "achieved typically (p50/p95),
/// not guaranteeable at maximum across a blocking filesystem" is an admissible result here.
pub const PUBLISH_WRITE_CHUNK_BYTES: usize = 256 * 1024;

// A chunk larger than a partition would make the loop a single iteration and the declared cadence a
// fiction. Checked at compile time, matching the discipline on the engine's own publish ceilings.
const _: () = assert!(PUBLISH_WRITE_CHUNK_BYTES > 0);
const _: () = assert!(PUBLISH_WRITE_CHUNK_BYTES <= spatial_engine::PUBLISH_PARTITION_TARGET_BYTES);

/// Span names this operation stamps, when tracing is on.
///
/// Constants rather than literals at the call sites: a producer and a summarizer that disagree
/// about a spelling produce a segment that is silently `None`, which is the shape of defect this
/// instrumentation exists to remove rather than add. See `spatial_engine::trace` for the
/// off-by-default contract and the rule against span sites on per-row paths.
pub mod trace_names {
    pub const VERIFY_START: &str = "publish_verify_start";
    pub const VERIFY_END: &str = "publish_verify_end";
    /// The consumer waited out a poll interval with no batch — publish's own view of the sort.
    /// Pairs with the engine's `execute_returned` and `first_source_row` to say which side of the
    /// engine boundary the wait was on.
    pub const QUERY_RUNNING_OBSERVED: &str = "publish_query_running";
    pub const PARTITION_CREATE_START: &str = "partition_create_start";
    pub const PARTITION_WRITE_START: &str = "partition_write_start";
    /// **The unbounded term.** Everything between this and [`PARTITION_SYNC_END`] is one
    /// `sync_all`, which no declared cadence bounds.
    pub const PARTITION_SYNC_START: &str = "partition_sync_start";
    pub const PARTITION_SYNC_END: &str = "partition_sync_end";
    /// The instant the operation noticed a cancellation, as opposed to the instant it returned.
    pub const CANCEL_OBSERVED: &str = "publish_cancel_observed";
    /// Staging removal finished — part of the *return* window and not of the acknowledgement.
    pub const STAGING_REMOVED: &str = "publish_staging_removed";
}

/// Phases a caller can watch. Reported so the operation's silence is detectable (ADR-010 rule 7).
///
/// `Querying` is the one worth naming: with an `ORDER BY`, DuckDB sorts before the first row
/// arrives, so a large source spends a long quiet period there. That window is DuckDB's own and is
/// outside every ceiling this workspace declares; reporting the phase is what stops it looking like
/// a hang.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum PublishPhase {
    VerifyingSource,
    Querying,
    /// **The sort, reported while it is happening rather than after it.**
    ///
    /// `Querying` is reported the moment `stream_for_publish` is asked for a stream, and that call
    /// returns as soon as the statement is *prepared* — so the label was live for microseconds and
    /// `WritingPartitions` was then reported before a single partition existed. Any UI driven by
    /// this observer showed "writing partitions" for the whole of a multi-second sort, and
    /// `kernel/RESULTS.md`'s fifth section had to fire on a wall clock to find that window, hitting
    /// it 1 time in 7.
    ///
    /// This is emitted the first time the consumer waits out a full [`PUBLISH_STREAM_POLL_INTERVAL`]
    /// with no batch, so it is reachable **only** when a batch has been demanded and none has
    /// arrived — inside the sort, by construction rather than by timing. ADR-010 rule 7: a
    /// long-running operation reports progress and its silence is detectable.
    ///
    /// [`PUBLISH_STREAM_POLL_INTERVAL`]: spatial_engine::PUBLISH_STREAM_POLL_INTERVAL
    QueryRunning,
    WritingPartitions,
    WritingStyle,
    WritingViewer,
    WritingManifest,
    Finalizing,
}

impl PublishPhase {
    pub fn as_str(self) -> &'static str {
        match self {
            Self::VerifyingSource => "verifying-source",
            Self::Querying => "querying",
            Self::QueryRunning => "query-running",
            Self::WritingPartitions => "writing-partitions",
            Self::WritingStyle => "writing-style",
            Self::WritingViewer => "writing-viewer",
            Self::WritingManifest => "writing-manifest",
            Self::Finalizing => "finalizing",
        }
    }
}

/// Progress, as an observer rather than a log line, so a caller can drive a UI or a test from it.
///
/// **The two methods with default bodies are additions, and the defaults are load-bearing**: five
/// implementations of this trait exist across `kernel/src`, `kernel/tests` and the CLI, and one of
/// them is a frozen measurement harness that must stay byte-identical to keep a pin's provenance.
pub trait PublishProgress: Send + Sync {
    fn phase(&self, phase: PublishPhase);
    fn partition_written(&self, index: usize, rows: usize, bytes: u64);

    /// Called as one partition's bytes go to disk, at a declared byte cadence
    /// ([`PUBLISH_WRITE_CHUNK_BYTES`]), and **always once more with
    /// `bytes_written == bytes_total`** immediately before the file is synced.
    ///
    /// That final call is not a formality: `sync_all` is the one act on this path with no declared
    /// ceiling, so the callback that precedes it is the only place an observer can be standing when
    /// the unbounded part begins.
    fn partition_write_progress(&self, _index: usize, _bytes_written: u64, _bytes_total: u64) {}

    /// The instant the operation **noticed** a cancellation, as distinct from the instant it
    /// finished unwinding.
    ///
    /// `docs/08` budgets the *acknowledgement*; `boundary::execute` returning is completion, and it
    /// additionally carries staging removal and the audit record's own fsync. The fifth section
    /// measured only the second and scored it against a budget written for the first. Reporting
    /// both is what lets the sixth section take an honest verdict on each — **it is not a licence to
    /// quote the smaller number alone.**
    fn cancellation_observed(&self, _at: std::time::Instant) {}
}

/// A no-op observer, so the operation never branches on `Option` internally.
struct Silent;
impl PublishProgress for Silent {
    fn phase(&self, _: PublishPhase) {}
    fn partition_written(&self, _: usize, _: usize, _: u64) {}
}

/// License terms an operator supplies for a source that declares none.
#[derive(Clone, Debug)]
pub struct OperatorLicense {
    pub license: String,
    pub attribution: Option<String>,
    pub redistribution: Redistribution,
    /// Who declared it and when — a claim carries its claimant, the same shape `CrsAssertion` and
    /// `IdentityDeclaration` already use.
    pub by: String,
    pub at: String,
}

/// The caller's `viewer_license` declaration, in the caller's own namespace.
///
/// Distinct from [`crate::bundle::ViewerLicense`] by one member: `notice_path` here is
/// **viewer-relative** (`NOTICE.txt`), matching the [`ViewerAsset`] paths the caller supplies, and
/// the manifest's is **bundle-relative** (`viewer/NOTICE.txt`). Two types rather than one comment,
/// because a single type would make the two namespaces one field that is right in one place and
/// wrong in the other — and nothing in a signature would say which.
#[derive(Clone, Debug)]
pub struct ViewerLicenseInput {
    pub program: String,
    pub copyright: String,
    pub license: String,
    /// Relative to the viewer asset directory, as [`ViewerAsset::path`] is.
    pub notice_path: String,
    pub corresponding_source: CorrespondingSource,
}

/// One publish.
pub struct PublishRequest<'a> {
    pub dataset: &'a Dataset,
    /// The catalog name. Becomes `spatial://dataset/<name>`; validated, never derived from a path.
    pub dataset_name: &'a str,
    pub query: ViewportQuery,
    /// The attribute columns to publish, in the caller's declared order.
    pub attributes: Vec<String>,
    /// The style document source. Compiled here against the dataset schema and this projection.
    pub style_source: &'a str,
    pub viewer: &'a ViewerAssets,
    /// The **distributed code's** notice and corresponding-source route — required, no default.
    ///
    /// ADR-009 item 7; ADR-017 Corrigendum 3. **Required rather than optional**, because "every
    /// bundle carries it" is only true of the operation if a bundle without it cannot be built.
    /// `notice_path` is **viewer-relative here** — the namespace the caller is already in, since
    /// they hand over `ViewerAssets` — and the publisher prefixes `viewer/` when it emits.
    ///
    /// **Not defaulted to the reference viewer's own values.** The publisher does not know what
    /// viewer it was handed: `ViewerAssets` is an explicit input precisely so the operation never
    /// goes and finds one. A default would be this module asserting a copyright over bytes it did
    /// not author.
    pub viewer_license: ViewerLicenseInput,
    /// Terms for a source that declares none. Supplying these for a source that *does* declare is
    /// refused.
    pub license: Option<OperatorLicense>,
    pub destination: PathBuf,
    /// When the caller considers the operation to have started, as an RFC-3339 UTC string.
    ///
    /// Supplied rather than read from a clock here, so the operation stays a function of its inputs
    /// and a determinism test can publish twice and compare bytes. It reaches only the sidecar,
    /// which is excluded from every hash.
    pub started_at: String,
    /// The clock for `finished_at`, **called once after the bundle is written**.
    ///
    /// A `String` here would be read before `publish` ran, so `finished_at − started_at` would
    /// measure whatever the caller did before calling rather than the build — a wall-clock fact
    /// that quietly described something else. A closure keeps the instant honest and still keeps
    /// the clock out of this module, so a test can supply a fixed one.
    pub finished_at: &'a dyn Fn() -> String,
}

/// What one publish produced. Facts, with **no budget attached and no comparison implied**.
#[derive(Clone, Debug)]
pub struct PublishOutcome {
    pub bundle_path: PathBuf,
    pub manifest_bytes: usize,
    pub total_bytes: u64,
    pub partitions: usize,
    pub rows: u64,
    pub build_millis: f64,
    pub content_hash_millis: f64,
    pub style_hash: String,
    pub operation_digest: String,
    pub bounds: Option<[f64; 4]>,
    pub reproducibility_grade: &'static str,
}

/// Everything a publish can decide **before it writes anything at all**.
///
/// This exists because the permission boundary needs two of these facts — the source's content hash
/// and the style hash — in order to check a grant, and it must have them *before* a staging
/// directory exists. Computing them twice would be two spellings of one rule, which is the
/// arrangement [`viewer_bundle_path`] exists one level down to prevent: each site individually
/// correct and the pair still able to disagree.
///
/// **It is pure with respect to the filesystem's contents**: it opens and reads, and it creates
/// nothing. `verify_by_rehash` — the expensive whole-file read — is deliberately **not** here; it
/// stays in the operation, where it still runs before a single partition is written.
pub struct PublishPreflight {
    pub logical_uri: String,
    pub pin: spatial_engine::ContentPin,
    pub style: CompiledStyle,
    projection: spatial_engine::attributes::AdmittedProjection,
    license: License,
    viewer_license: ViewerLicense,
}

impl PublishPreflight {
    /// `sha256:<hex>` of the source, as the manifest and the grant check both spell it.
    pub fn source_content_hash(&self) -> String {
        format!("sha256:{}", self.pin.hash())
    }

    pub fn style_hash(&self) -> &str {
        self.style.style_hash()
    }
}

/// Everything [`preflight`] can decide **without the source's pin** — the license, the projection,
/// the compiled style and, since RELEASE-0.1 item 10, the ADR-025 reader-ceiling check too. Kept
/// private: the pin-free split exists so [`preflight_pinless`] can refuse an over-ceiling (or
/// unlicensed, or row-filtered) request before a single byte is hashed, not to hand a second,
/// half-built preflight type to callers outside this module.
struct PreflightPinless {
    logical_uri: String,
    style: CompiledStyle,
    projection: spatial_engine::attributes::AdmittedProjection,
    license: License,
    viewer_license: ViewerLicense,
}

/// Every refusal [`preflight`] can produce **without reading the source's pin**, and one that
/// `preflight` does not make: a scope with a bbox over a file with no usable covering is refused
/// here, last, so that a request refused for another reason keeps that refusal. RELEASE-0.1 item
/// 10 (DECISIONS-PENDING entry 7's ruled pre-fix): before this piece, the ADR-025 ceiling check sat
/// textually after `ds.content_pin().ok_or(SourceNotPinned)?`, and every real caller (the shell,
/// the CLI) pinned before calling `preflight` at all — so the check that exists specifically to
/// refuse an over-ceiling source in milliseconds never actually ran before a whole-file SHA-256 had
/// already been paid for on exactly the sources it was meant to catch. The checks the two share are
/// reordered so that is no longer true: a caller may run this BEFORE taking the pin, and an
/// over-ceiling source is refused before any byte is read.
///
/// **The two cases this ordering cannot help, because the feature count is not predictable
/// without reading the source.**
/// - **`DeclaredNotVerified` identity.** `ds.identity().verified_rows()` is `None` for a dataset
///   admitted via the skip-uniqueness-check route — its feature count is not knowable without a
///   scan this function does not perform, so the ADR-025 check below passes it un-refused.
/// - **A scope with a bbox, over a file with a usable covering.** `ceilings::predicted_features`
///   gives it no prediction, because the rows inside the box are not the file's rows and nothing
///   here counts them.
///
/// In both, unless the scope has a bbox and the file has no usable covering, the source's pin still
/// runs (there is nothing here to stop it), and the `MAX_FEATURES`
/// ceiling is enforced later, at write time, by `ceilings::check_streamed_features` in
/// `run_inner`'s partition loop: a stream that would carry more than the ceiling is refused with
/// `CeilingExceeded` after the pin and the staging directory, and not at preflight. Named here
/// again because this is the function whose whole point is "refuse before the pin", and these are
/// the cases where it structurally cannot.
///
/// **What it returns** (G3, K-a): the facts that need no pin, as [`PinlessFacts`] — today the style
/// hash alone. The shell's summary command (it must never pin) and its export command are the
/// product callers. `preflight_pinless_parts` never reads `req.destination`, so the facts do not
/// depend on it (test K3, `kernel/tests/publish.rs`).
pub fn preflight_pinless(req: &PublishRequest<'_>) -> Result<PinlessFacts, PublishError> {
    let parts = preflight_pinless_parts(req)?;
    // Here and not in `preflight_pinless_parts`, which the permission boundary runs too, and last,
    // so a request refused above keeps its refusal. `Dataset::build_sql` (`engine/src/stream.rs`)
    // is the other place of the same condition, with the same error; it serves every other caller.
    if req.query.bbox.is_some() && req.dataset.covering().is_none() {
        return Err(PublishError::Engine(
            spatial_engine::EngineError::NoCoveringBbox {
                detail: req.dataset.no_covering_bbox_detail(""),
            },
        ));
    }
    Ok(PinlessFacts {
        style_hash: parts.style.style_hash().to_string(),
    })
}

/// What [`preflight_pinless`] can state without the source's pin (G3, K-a). The struct name and the
/// single field are a proposal of the preregistration; it carries at least the style hash.
#[derive(Clone, Debug, PartialEq, Eq)]
pub struct PinlessFacts {
    /// `style.style_hash()` of the compiled style, the same value [`PublishPreflight::style_hash`]
    /// returns for the same request once the pin exists (test K4).
    pub style_hash: String,
}

/// **The bundle format's own restriction — never the gate** (round 17 item 3; ADR-017 §4, byte
/// identical, unedited by this piece).
///
/// The live projection gate (`spatial_engine::attributes::admit_attribute_type`) now admits
/// `Float32`, a dictionary over an admitted value type and `Date32`; a `bundle_version` 1 partition
/// still cannot carry any of them. Refuses by the column's own **source** type — `ty` here is never
/// an emitted type — rendering `admit_attribute_type`'s **former** `Float32`/`Dictionary` refusal
/// text at c16f41d, byte for byte, until B3's `bundle_version`-2 ADR decides otherwise (O1, O2), and
/// for a date the text it has always had (`spatial_engine::attributes::not_publishable`).
/// Admits exactly the types of ADR-017 section 4's closed list, named in the first arm, and refuses
/// every other type: a dictionary and `Float32` with the texts above, a date and any type it does
/// not name with the text of `not_publishable`. Admission stays the one function:
/// `preflight_pinless_parts` calls this after `resolve_projection`, so an attribute column is
/// published only when both admit it. `LargeUtf8` and `Utf8View` are on the list, and
/// `resolve_projection` refuses them today. A type the list does not name stays refused here, also
/// when it is admitted for display. To carry one more takes a new bundle version first (ADR-017,
/// section 3), then this arm and the written lists in this module's tests.
fn admit_bundle_format(column: &str, ty: &arrow::datatypes::DataType) -> Result<(), PublishError> {
    use arrow::datatypes::DataType as D;
    match ty {
        // ADR-017 section 4's closed list, by name.
        D::Utf8
        | D::LargeUtf8
        | D::Utf8View
        | D::Boolean
        | D::Int8
        | D::Int16
        | D::Int32
        | D::Int64
        | D::UInt8
        | D::UInt16
        | D::UInt32
        | D::UInt64
        | D::Float64 => Ok(()),
        D::Dictionary(_, _) => Err(PublishError::Engine(
            spatial_engine::EngineError::AttributeUnpublishable {
                column: column.to_string(),
                detail: format!(
                "type is {ty}. A dictionary index is an ordinal, and decoding one to publish it \
                 would be a conversion the caller did not ask for. The bundle format carries no \
                 dictionary batches"
            ),
            },
        )),
        D::Float32 => Err(PublishError::Engine(
            spatial_engine::EngineError::AttributeUnpublishable {
                column: column.to_string(),
                detail:
                    "type is Float32. The bundle carries doubles; widening f32 to f64 is exact but \
                     it is still a conversion this engine was not asked to perform, and a consumer \
                     reading `float64` would be told the source held one"
                        .to_string(),
            },
        )),
        D::Date32 => Err(PublishError::Engine(
            spatial_engine::attributes::not_publishable(column, ty),
        )),
        _ => Err(PublishError::Engine(
            spatial_engine::attributes::not_publishable(column, ty),
        )),
    }
}

fn preflight_pinless_parts(req: &PublishRequest<'_>) -> Result<PreflightPinless, PublishError> {
    // ---- the honesty gate, before anything else is even looked at (NEXT-CUT.md's conditional
    // block, item 1) --------------------------------------------------------------------------
    //
    // Cheapest check in this function — a field read, no IO, no license admission — and it must
    // run first: every other refusal below at least describes a request that *could* be published
    // honestly once fixed. This one describes a request whose success would itself be dishonest, so
    // there is nothing to gain by admitting license or projection first.
    if req.query.filter.is_some() {
        return Err(PublishError::RowFilterNotRecordable);
    }

    let ds = req.dataset;
    // **Brief A settled boundary 8, closed here at P3** (held at P2). Second-cheapest check in this
    // function — one field read off the admission record already made at open, no IO — and it runs
    // before license admission for the same reason the filter gate runs before everything: a
    // degrees dataset's publish cannot be made honest by fixing anything else in the request.
    //
    // Answered from the **recorded unit** and from nothing else (`Dataset::is_geographic_degrees_instance`),
    // never from the CRS identifier string — `docs/05` forbids deciding CRS identity by name
    // comparison, so changing a definition's `id` and nothing else cannot change this answer.
    if ds.is_geographic_degrees_instance() {
        return Err(PublishError::GeographicCrsNotPublishable {
            crs_identifier: ds.crs().identifier().to_string(),
            unit_source: ds
                .admission()
                .and_then(|a| a.coordinate_unit_source)
                .map_or_else(
                    || "unit source not recorded".to_string(),
                    |s| s.as_str().to_string(),
                ),
        });
    }
    // **The format's own geometry encoding** (ADR-034 Decision 10; MP-1 preregistration §2, K2).
    // Third in this function, directly after the degrees check and before anything is resolved: a
    // field read off the dataset, no IO, and — like the check above — one whose refusal no change
    // to the rest of the request can fix. The dataset's encoding is compared with what
    // `format_declaration` declares a version-1 bundle carries, so the refusal is owned by the
    // format and moves with it; the declaration's value stays `geoarrow.polygon`. It is a format
    // fact and never an engine failure, so it is its own variant and never `PublishError::Engine`.
    let format = format_declaration();
    let encoding = ds.geometry_encoding().as_str();
    if encoding != format.geometry_encoding {
        return Err(PublishError::GeometryEncodingNotPublishable {
            encoding: encoding.to_string(),
            carried: format.geometry_encoding,
        });
    }
    // **The session tier is never published** (ADR-016 Amendment 1, item 1). Its ids are row
    // positions within one open of one file, so a bundle carrying them would present them as ids
    // beyond that open. Fourth in this function: one field read off the identity record admitted
    // at open, no IO, and — like the checks above — one whose refusal no change to the rest of the
    // request can fix. It never reads the query, so it refuses both scopes alike.
    if ds.identity().source().is_session_ordinal() {
        return Err(PublishError::SessionIdentityNotPublishable);
    }
    let logical_uri = dataset_logical_uri(req.dataset_name)?;

    // ---- license, before any work is spent on a bundle that may not be publishable -------------
    let license = admit_license(ds.source_license(), req.license.as_ref())?;
    // The distributed code's own terms (ADR-009 item 7). Admitted here, beside the data's license
    // and before the source hash, so a bundle that cannot legally be handed to anyone is refused in
    // milliseconds rather than after a whole-file read.
    let viewer_license = admit_viewer_license(&req.viewer_license, req.viewer)?;

    let projection = ds.resolve_projection(&req.attributes)?;
    // **The bundle-format restriction (round 17 item 3; ADR-017 §4).** The live gate
    // (`spatial_engine::attributes::admit_attribute_type`) now admits `Float32`, a dictionary over
    // an admitted value type and `Date32`; ADR-017 §4 still refuses all three in a *published*
    // bundle, unedited. Run after shared admission (O1), refusing by the column's own **source**
    // type, which admission carries beside each emitted field (`AdmittedProjection::source_types`;
    // C-b): no second lookup into the file schema, and so no refusal for a lookup that could miss.
    for (field, source_type) in projection.fields().iter().zip(projection.source_types()) {
        admit_bundle_format(field.name(), source_type)?;
    }
    let schema_for_style: Vec<(String, arrow::datatypes::DataType)> = ds
        .file_schema()
        .fields()
        .iter()
        .map(|f| (f.name().clone(), f.data_type().clone()))
        .collect();
    let published_names = projection.names();
    let style: CompiledStyle =
        spatial_renderer::compile(req.style_source, &schema_for_style, &published_names)?;

    // ---- ADR-025: refuse, typed, before any write, whatever preflight can predict about the
    // bundled viewer's own declared ceilings (RELEASE-0.1 item 3e) -----------------------------
    //
    // **Feature count** comes from `ds.identity()`, never from a fresh scan here: the uniqueness
    // check `Dataset::open` already ran (`engine/src/identity.rs`) counted every row exactly once,
    // under `VerifiedAtOpenFullFile`, and `verified_rows()` is that count — reading it costs
    // nothing further. Under `DeclaredNotVerified` (a caller took responsibility for uniqueness
    // and skipped the scan) it is `None`, and this preflight — like `describe`'s own C2 rule,
    // `kernel/src/skp.rs` — predicts nothing rather than inventing a number; such a dataset's
    // feature count stays unpredictable here, a named residual documented on
    // [`ceilings::check_reader_ceilings`], not a silent gap.
    //
    // **The prediction is the scope's, not the file's** (`ceilings::predicted_features`): the
    // verified count, capped by the query's limit, for a scope with no bbox, and none for a bbox
    // scope, which publishes the rows inside its box. For a scope given no prediction, the ceiling
    // is checked at write time by `ceilings::check_streamed_features`.
    //
    // **Attribute column count** is `published_names.len()`, already resolved above — exactly
    // what a reader will receive, not a proxy for it.
    //
    // **RELEASE-0.1 item 10: moved here, before the pin is even read** (it used to sit after
    // `ds.content_pin().ok_or(SourceNotPinned)?`, below `preflight`'s own pin line) — none of this
    // function's checks touch the pin at all, so there was never a real reason for the ceiling
    // check to wait on it; only textual position did.
    ceilings::check_reader_ceilings(
        ceilings::predicted_features(ds.identity().verified_rows(), &req.query),
        published_names.len() as u64,
        &ceilings::reader_ceilings(),
    )?;

    Ok(PreflightPinless {
        logical_uri,
        style,
        projection,
        license,
        viewer_license,
    })
}

/// Resolve, admit and compile everything that can be decided before any byte is written.
///
/// Every refusal here happens before a staging directory exists, which is what lets the permission
/// boundary refuse an unauthorized publish with **no side effect of any kind** — the property
/// required test 1 asserts.
///
/// **This changes the observable order of two refusals**, and that is intended: a request that is
/// both licensed wrongly *and* aimed at an occupied destination now reports the license first,
/// because `DestinationExists` is checked after this runs. The module's own stated order already
/// puts admission before expense; this makes it true of the destination check too.
///
/// **RELEASE-0.1 item 10**: what this function decides without the pin, [`preflight_pinless`]
/// decides too (see that function's own doc comment for the reordering and the two cases
/// it cannot help); this function's own remaining, pin-specific step is reading it. A caller
/// that wants to refuse an over-ceiling source before paying for a whole-file hash should call
/// [`preflight_pinless`] first — this function still requires the pin to already exist, unchanged.
///
/// **It does not make one refusal that [`preflight_pinless`] makes**: a scope with a bbox over a
/// file with no usable covering. A caller that goes straight to the boundary, as `publish-bundle`
/// does, gets it from the engine during the publish.
pub fn preflight(req: &PublishRequest<'_>) -> Result<PublishPreflight, PublishError> {
    let PreflightPinless {
        logical_uri,
        style,
        projection,
        license,
        viewer_license,
    } = preflight_pinless_parts(req)?;
    let pin = req
        .dataset
        .content_pin()
        .ok_or(PublishError::SourceNotPinned)?;
    Ok(PublishPreflight {
        logical_uri,
        pin,
        style,
        projection,
        license,
        viewer_license,
    })
}

/// Publish a static bundle, **with no grant, no approval and no audit record**.
///
/// The name is the warning. [`crate::permission::boundary::execute`] is the gated path and is the
/// only caller inside this crate; see this module's header for why this stays public and what the
/// residual is.
pub fn publish_unguarded(
    req: &PublishRequest<'_>,
    cancel: &CancelToken,
    progress: Option<&dyn PublishProgress>,
) -> Result<PublishOutcome, PublishError> {
    let pre = preflight(req)?;
    // Resolved once, here, as the boundary resolves it for its own call.
    let resolved = resolve_destination(&req.destination).map_err(|e| {
        let detail = e.to_string();
        PublishError::DestinationNotWritable {
            path: match e {
                PermissionError::DestinationUnresolvable { path, .. } => path,
                _ => String::new(),
            },
            raw_os_error: None,
            detail,
        }
    })?;
    publish_prepared(req, &resolved, pre, cancel, progress)
}

/// As [`publish_unguarded`], reusing a [`PublishPreflight`] the caller already computed.
///
/// `pub(crate)` on purpose: it exists so the boundary does not compile the style twice, and it is
/// not a second public entry point into an ungated publish.
pub(crate) fn publish_prepared(
    req: &PublishRequest<'_>,
    resolved: &Path,
    pre: PublishPreflight,
    cancel: &CancelToken,
    progress: Option<&dyn PublishProgress>,
) -> Result<PublishOutcome, PublishError> {
    let written = written_as(resolved);
    let started = std::time::Instant::now();
    let silent = Silent;
    let progress: &dyn PublishProgress = progress.unwrap_or(&silent);

    // Destination first, staging created before anything expensive runs.
    if written.exists() {
        return Err(PublishError::DestinationExists {
            path: written.display().to_string(),
        });
    }
    let staging = Staging::create(&written)?;

    // Before anything is written into it: the work folder lies in the folder that was resolved.
    match staging
        .lies_in(resolved)
        .and_then(|()| run(req, cancel, progress, &staging, &pre, started))
    {
        Ok(outcome) => Ok(outcome),
        Err(e) => {
            // **Cleanup is reported, never swallowed** (ADR-010 rule 7).
            if let Err(io) = staging.remove() {
                return Err(PublishError::StagingNotRemoved {
                    // The original error is carried whole, not flattened to a string: a caller
                    // matching on `Cancelled` must still be able to, or a cleanup failure would
                    // silently change what the operation reports going wrong.
                    after: Box::new(e),
                    path: staging.path().display().to_string(),
                    detail: io.to_string(),
                });
            }
            Err(e)
        }
    }
}

/// The spelling of `resolved` that the publish writes to and names: without the long prefix that
/// `canonicalize` gives on Windows, where both spellings lead to one folder. Behind that prefix
/// Windows keeps a name such as `parcels.` literally. Any other path is returned as it came.
fn written_as(resolved: &Path) -> PathBuf {
    let ordinary = resolved.to_str().and_then(|text| {
        if let Some(share) = text.strip_prefix(r"\\?\UNC\") {
            return Some(PathBuf::from(format!(r"\\{share}")));
        }
        let rest = text.strip_prefix(r"\\?\")?;
        matches!(rest.as_bytes(), [drive, b':', ..] if drive.is_ascii_alphabetic())
            .then(|| PathBuf::from(rest))
    });
    let looked = |path: &Path| path.parent().and_then(|p| std::fs::canonicalize(p).ok());
    match ordinary {
        Some(ordinary) if looked(&ordinary) == looked(resolved) => ordinary,
        _ => resolved.to_path_buf(),
    }
}

#[allow(clippy::too_many_arguments)]
/// Runs the operation and guarantees the acknowledgement instant is stamped **whenever the outcome
/// is a cancellation**, including the paths that never reach a `watch.check()`.
///
/// **Two such paths exist and both are real.** `pin.verify_by_rehash` polls the token itself and
/// returns `EngineError::Cancelled`, which `?` converts straight to `PublishError::Cancelled` — that
/// is the `VerifyingSource` cell, one of the cells this cut re-scores, and without this wrapper it
/// would have had no observed instant at all. The producer can also deliver `Err(Cancelled)` through
/// `BatchPoll::Ready` before the consumer's next check wins the race.
///
/// A missing instant would present as a **missing sample rather than an error**, which is the
/// quietest way a measurement can go wrong. Stamping here is later than a `check()` would have been,
/// by the cost of unwinding to this frame; that is stated rather than hidden, and `observe` is
/// idempotent so a path that did check keeps its earlier, tighter instant.
fn run(
    req: &PublishRequest<'_>,
    cancel: &CancelToken,
    progress: &dyn PublishProgress,
    staging: &Staging,
    pre: &PublishPreflight,
    started: std::time::Instant,
) -> Result<PublishOutcome, PublishError> {
    let watch = CancelWatch::new(cancel, progress);
    let outcome = run_inner(req, cancel, progress, staging, pre, started, &watch);
    if matches!(outcome, Err(PublishError::Cancelled)) {
        watch.observe();
    }
    outcome
}

fn run_inner(
    req: &PublishRequest<'_>,
    cancel: &CancelToken,
    progress: &dyn PublishProgress,
    staging: &Staging,
    pre: &PublishPreflight,
    started: std::time::Instant,
    watch: &CancelWatch<'_>,
) -> Result<PublishOutcome, PublishError> {
    let ds = req.dataset;

    // Admitted in `preflight`, before the staging directory existed.
    let PublishPreflight {
        logical_uri,
        pin,
        style,
        projection,
        license,
        viewer_license,
    } = pre;
    let logical_uri = logical_uri.as_str();
    let license = license.clone();
    let viewer_license = viewer_license.clone();

    // ---- source pin ---------------------------------------------------------------------------
    //
    // **The pin was taken before the boundary ran; this is where its continued truth is
    // established.** The grant was checked against `pin.hash()`, which is the hash read at pin
    // time — nothing in the boundary re-hashed anything, and nothing here claims it did. The
    // whole-file re-read below is what turns that into a checked fact, and it still happens before
    // a single partition is written.
    progress.phase(PublishPhase::VerifyingSource);
    watch.check()?;
    spatial_engine::trace::mark(trace_names::VERIFY_START, 0, 0);
    // **`verify_by_rehash` polls the token itself**, so a cancel during the 5 GB rehash is observed
    // *there* and comes back as an engine error, never passing through `CancelWatch::check`. Without
    // this the `VerifyingSource` cell could never produce a `cancel_observed` instant at all — and
    // the harness filters on that instant, so the miss would not look like a missing stamp, it would
    // look like a smaller sample with no explanation.
    let content_hash_millis = pin
        .verify_by_rehash(ds.path(), cancel)
        .inspect_err(|_| watch.observe_if_cancelled())?;
    spatial_engine::trace::mark(trace_names::VERIFY_END, 0, 0);

    // ---- partitions ---------------------------------------------------------------------------
    progress.phase(PublishPhase::Querying);
    let mut stream = ds.stream_for_publish(&req.query, projection, cancel.clone())?;

    staging.create_dir(bundle::DATA_DIR)?;

    let mut partitions: Vec<Asset> = Vec::new();
    let mut rows_total: u64 = 0;
    let mut bounds: Option<[f64; 4]> = None;
    let mut payload = Vec::new();

    // **The wait is bounded, and that is the whole of the sort-window fix.**
    //
    // `next_into` blocks on the producer with no timeout, so while DuckDB sorted, this thread was
    // parked and every check below was unreachable — the interrupt had already fired and nobody was
    // awake to say so. Waiting in `PUBLISH_STREAM_POLL_INTERVAL` slices makes the acknowledgement a
    // property of this loop rather than of DuckDB's willingness to return.
    // `WritingPartitions` is reported when the first batch is in hand, not before the stream has
    // produced anything — it used to be announced here, ahead of the sort, so an observer saw
    // "writing partitions" for seconds while nothing was being written.
    let mut reported_query_running = false;
    let mut reported_writing = false;
    let reader_ceilings = ceilings::reader_ceilings();
    loop {
        watch.check()?;
        let info = loop {
            match stream
                .next_into_timeout(&mut payload, spatial_engine::PUBLISH_STREAM_POLL_INTERVAL)
            {
                // **The producer can win the race.** A cancel raised while this thread is parked
                // reaches DuckDB's interrupt first, so the producer may fail the stream and send the
                // error before this thread wakes. That arrives here as `Ready(Err(Cancelled))` and
                // returns straight out of `run` — past every `watch.check()`. The outcome is
                // correctly `Cancelled` either way; what would be missing is the instant, and only
                // for the cell whose cancel is fired off-thread, which is a selection effect rather
                // than a measurement.
                spatial_engine::BatchPoll::Ready(info) => {
                    break Some(info.inspect_err(|_| watch.observe_if_cancelled())?)
                }
                spatial_engine::BatchPoll::Ended => break None,
                spatial_engine::BatchPoll::WouldBlock => {
                    // Reachable only with a batch demanded and none delivered: the sort. Reported
                    // once, because a phase that re-announces itself every 10 ms is a log, not a
                    // phase.
                    // **Gated on `!reported_writing`, and that gate is load-bearing.** Without
                    // it this phase means "the producer was quiet for one poll interval", which
                    // is also true of a stall *between* partitions — the fifth section measured
                    // an inter-partition cadence max of 999.924 ms against a p50 of 8.573 ms, so
                    // the gap is real and routine. An observer would then be told the query is
                    // running during partition writing: the exact defect this phase was added to
                    // fix, inverted.
                    if !reported_writing && !reported_query_running {
                        reported_query_running = true;
                        progress.phase(PublishPhase::QueryRunning);
                        spatial_engine::trace::mark(trace_names::QUERY_RUNNING_OBSERVED, 0, 0);
                    }
                    watch.check()?;
                }
            }
        };
        let Some(info) = info else { break };
        if !reported_writing {
            reported_writing = true;
            progress.phase(PublishPhase::WritingPartitions);
        }
        // Cancellation is observed on both sides of the encode-and-write, which is what makes the
        // uninterruptible window "one partition" rather than "however long the rest takes".
        watch.check()?;

        let index = partitions.len();
        if index >= spatial_engine::MAX_PUBLISH_PARTITIONS {
            return Err(PublishError::CeilingExceeded {
                ceiling: "MAX_PUBLISH_PARTITIONS",
                limit: spatial_engine::MAX_PUBLISH_PARTITIONS as u64,
                saw: index as u64 + 1,
            });
        }
        // The reader's `MAX_FEATURES`, checked on the rows actually being written: preflight
        // predicted nothing for a bbox scope or an unverified identity, and a prediction is not a
        // count. Before `write_partition`, so the refused partition is not written; the failure
        // path then removes the staging directory.
        ceilings::check_streamed_features(rows_total, info.rows as u64, &reader_ceilings)?;
        let rel = bundle::partition_path(index);
        let hash = staging.write_partition(&rel, &payload, index, &watch, progress)?;
        partitions.push(Asset {
            path: rel,
            bytes: payload.len() as u64,
            content_hash: hash,
            rows: Some(info.rows as u64),
        });
        rows_total += info.rows as u64;
        bounds = union(bounds, info.xy_bounds);
        progress.partition_written(index, info.rows, payload.len() as u64);
        payload.clear();
        watch.check()?;
    }
    // A source that matches nothing writes no partitions, and the phase would otherwise never be
    // reported at all. Announced here so the phase sequence a consumer sees is unchanged by the
    // move above — the only difference is that it is now truthful about when writing began.
    if !reported_writing {
        progress.phase(PublishPhase::WritingPartitions);
    }

    // ---- style ---------------------------------------------------------------------------------
    progress.phase(PublishPhase::WritingStyle);
    // `staging.write` hashes the bytes it wrote, and those bytes are `style.canonical_json()`, so
    // this equals `style.style_hash()` by construction. It is used rather than the compiled value so
    // the manifest lists a hash of **what is on disk** — which is the property a reader verifies.
    let style_hash = staging.write(bundle::STYLE_PATH, style.canonical_json().as_bytes())?;

    // ---- viewer --------------------------------------------------------------------------------
    progress.phase(PublishPhase::WritingViewer);
    staging.create_dir(bundle::VIEWER_DIR)?;
    let mut viewer_assets = Vec::with_capacity(req.viewer.len());
    for asset in req.viewer.iter() {
        watch.check()?;
        let rel = viewer_bundle_path(&asset.path);
        if let Some(parent) = Path::new(&rel).parent() {
            staging.create_dir(&parent.to_string_lossy().replace('\\', "/"))?;
        }
        let hash = staging.write(&rel, &asset.bytes)?;
        viewer_assets.push(Asset {
            path: rel,
            bytes: asset.bytes.len() as u64,
            content_hash: hash,
            rows: None,
        });
    }

    // **A backstop, and unreachable today — stated as what it is rather than as "the real check".**
    //
    // `admit_viewer_license` already refused a `notice_path` naming no supplied asset, and that
    // early refusal is the one that fires: the loop above maps 1:1 over the same `ViewerAssets`
    // through the same [`viewer_bundle_path`], with no filter and no dedup, so check one passing
    // implies check two passing. Since both sites now share one function, there is no longer a
    // second spelling for them to disagree about — which is what made this reachable in the first
    // draft and is why that draft called it authoritative.
    //
    // It is kept because it asserts the invariant a conforming reader actually enforces —
    // `notice_path` equals the `path` of some entry in the emitted `viewer[]` — against the emitted
    // list rather than against the input it was derived from. A future edit that filtered, renamed
    // or deduplicated assets between admission and emission would land here.
    //
    // **No test covers this branch**, because reaching it requires a code change that breaks the
    // 1:1 mapping. Saying so is better than implying a test exists.
    if !viewer_assets
        .iter()
        .any(|a| a.path == viewer_license.notice_path)
    {
        return Err(PublishError::ViewerLicenseNoticeMissing {
            notice_path: req.viewer_license.notice_path.clone(),
            bundle_relative: viewer_license.notice_path.clone(),
            available: viewer_assets.iter().map(|a| a.path.clone()).collect(),
        });
    }

    // ---- manifest ------------------------------------------------------------------------------
    progress.phase(PublishPhase::WritingManifest);
    let operation = build_operation(ds, req, logical_uri, pin, projection.fields(), style)?;
    let operation_digest = operation.digest()?;
    let manifest = build_manifest(
        ds,
        logical_uri,
        pin,
        style,
        &style_hash,
        operation,
        &operation_digest,
        projection.fields(),
        bounds,
        rows_total,
        partitions,
        viewer_assets,
        viewer_license,
        license,
    );
    let manifest_json = manifest.canonical()?;
    staging.write(bundle::MANIFEST_PATH, manifest_json.as_bytes())?;

    // ---- finalize ------------------------------------------------------------------------------
    progress.phase(PublishPhase::Finalizing);
    watch.check()?;

    // **The fail-closed re-check.** Cheap, and it is a heuristic rather than a content hash — which
    // is why the manifest records only "hashed at publish start" and does not shelve this beside it
    // as though a second hash had been taken.
    pin.verify_by_heuristic(ds.path())?;

    let build_millis = started.elapsed().as_secs_f64() * 1000.0;
    // Measured before the sidecar exists, and the sidecar records that this is what it means: two
    // numbers under one name in one operation would be worse than either.
    let bytes_before_sidecar = staging.total_bytes()?;
    let build_info = BuildInfo {
        started_at: req.started_at.clone(),
        // Sampled here, after every byte of the bundle is on disk.
        finished_at: (req.finished_at)(),
        build_millis,
        content_hash_millis,
        total_bytes: bytes_before_sidecar,
        partition_count: manifest.partitions.len() as u64,
        rows: rows_total,
    };
    staging.write(
        bundle::BUILD_INFO_PATH,
        canonical::to_canonical_string(&build_info.to_json())?.as_bytes(),
    )?;

    // **The redaction gate (ADR-017 §13): every staged file, as it is on disk, before the rename.**
    // It runs the same `redaction::scan` the format suite runs, with the same two declared strings:
    // the viewer's copyright and its corresponding-source route. A viewer/ file whose bytes hash to
    // the viewer build's record for that same path is not scanned again: the viewer's build ran
    // this scan over those bytes, for the path and credential classes, and allowed only its
    // reviewed findings. Every other file, the partitions, the manifest, the style and build-info
    // included, is always scanned. Cancellation is checked before each file, so the window between
    // checks is one file's read and scan: not bounded in time, and in bytes only by that file's own
    // size. A match that is not operator-declared refuses with `RedactionFinding`. A file or
    // directory that cannot be read ends the publish with `PublishError::Io`, never a pass.
    let machine = MachineIdentifiers {
        declared: vec![
            req.viewer_license.copyright.clone(),
            req.viewer_license.corresponding_source.at.clone(),
        ],
        ..MachineIdentifiers::from_environment()
    };
    if let Some((file, found)) = redaction::first_undeclared_findings(
        staging.path(),
        &machine,
        || watch.check(),
        |rel, bytes| req.viewer.is_built_asset(rel, bytes),
        |e| PublishError::Io {
            context: "scanning the staged bundle for the redaction classes".into(),
            raw_os_error: e.raw_os_error(),
            detail: e.to_string(),
        },
    )? {
        return Err(PublishError::RedactionFinding {
            file,
            class: found[0].class,
            byte_offset: found[0].byte_offset,
            count: found.len(),
        });
    }

    // The figure the caller is handed covers the whole bundle, sidecar included.
    let total_bytes = staging.total_bytes()?;
    staging.finalize()?;

    Ok(PublishOutcome {
        bundle_path: staging.destination.clone(),
        manifest_bytes: manifest_json.len(),
        total_bytes,
        partitions: manifest.partitions.len(),
        rows: rows_total,
        build_millis,
        content_hash_millis,
        style_hash: style.style_hash().to_string(),
        operation_digest,
        bounds,
        reproducibility_grade: manifest.reproducibility.grade,
    })
}

/// A cancellation check that also records **when the operation first noticed**.
///
/// The instant matters because `docs/08` budgets an *acknowledgement* and this operation's callers
/// were only ever able to time a *return*. Between the two sit staging removal and the audit
/// record's fsync, both of which are real work the boundary must do and neither of which the budget
/// is about. One observer call, once, on the first check that sees a cancelled token.
///
/// `Cell` rather than an atomic: every `check` runs on the publishing thread, and a type that says
/// "single-threaded" is a better record of that than a synchronised one that implies otherwise.
struct CancelWatch<'a> {
    cancel: &'a CancelToken,
    progress: &'a dyn PublishProgress,
    reported: std::cell::Cell<bool>,
}

impl<'a> CancelWatch<'a> {
    fn new(cancel: &'a CancelToken, progress: &'a dyn PublishProgress) -> Self {
        Self {
            cancel,
            progress,
            reported: std::cell::Cell::new(false),
        }
    }

    fn check(&self) -> Result<(), PublishError> {
        if self.cancel.is_cancelled() {
            self.observe();
            return Err(PublishError::Cancelled);
        }
        Ok(())
    }

    /// Stamp the observation for a cancellation that was noticed **somewhere other than
    /// [`check`](Self::check)** — the rehash loop, or the producer thread winning the race to the
    /// interrupt.
    ///
    /// Guarded on the token rather than on the error kind, so an unrelated I/O failure that happens
    /// to arrive during a cancelled operation cannot mint a false instant, and so a genuine
    /// cancellation is never missed because it was classified one layer down.
    fn observe_if_cancelled(&self) {
        if self.cancel.is_cancelled() {
            self.observe();
        }
    }

    /// Stamp the acknowledgement, at most once per operation.
    fn observe(&self) {
        if !self.reported.replace(true) {
            spatial_engine::trace::mark(trace_names::CANCEL_OBSERVED, 0, 0);
            self.progress
                .cancellation_observed(std::time::Instant::now());
        }
    }
}

fn union(a: Option<[f64; 4]>, b: Option<[f64; 4]>) -> Option<[f64; 4]> {
    match (a, b) {
        (None, x) | (x, None) => x,
        (Some(a), Some(b)) => Some([
            a[0].min(b[0]),
            a[1].min(b[1]),
            a[2].max(b[2]),
            a[3].max(b[3]),
        ]),
    }
}

/// `spatial://dataset/<name>`, with the name checked rather than escaped.
///
/// Escaping would let a path *through* in encoded form, which is the same leak wearing percent
/// signs. Refusing is what keeps `docs/09`'s "no local filesystem paths" true of the manifest.
fn dataset_logical_uri(name: &str) -> Result<String, PublishError> {
    let reject = |detail: &str| {
        Err(PublishError::DatasetNameRejected {
            name: name.to_string(),
            detail: detail.to_string(),
        })
    };
    if name.is_empty() {
        return reject("is empty");
    }
    if name.len() > 128 {
        return reject("is longer than 128 characters");
    }
    if !name
        .chars()
        .all(|c| c.is_ascii_alphanumeric() || c == '-' || c == '_' || c == '.')
        || name.contains("..")
    {
        return reject(
            "must be ASCII letters, digits, `-`, `_` or `.` with no `..` — anything else can carry \
             a path separator, a drive letter or a traversal",
        );
    }
    Ok(format!("spatial://dataset/{name}"))
}

/// Combine what the source declares with what the operator declared, and refuse the two cases that
/// are not this operation's judgement to make.
fn admit_license(
    source: &spatial_engine::dataset::SourceLicense,
    operator: Option<&OperatorLicense>,
) -> Result<License, PublishError> {
    let source_redistribution = |s: &str| match s.to_ascii_lowercase().as_str() {
        "permitted" | "allowed" | "yes" => Redistribution::Permitted,
        "forbidden" | "prohibited" | "no" => Redistribution::Forbidden,
        // Anything the vocabulary does not cover is **unknown**, never assumed permitted. The
        // publish still proceeds — `docs/14` says surface it when known, not refuse when unclear —
        // but the manifest says `unknown` rather than a guess.
        _ => Redistribution::Unknown,
    };

    match (source.declares_anything(), operator) {
        (true, Some(op)) => Err(PublishError::LicenseDeclaredTwice {
            source: source
                .license
                .clone()
                .unwrap_or_else(|| "(terms without a name)".into()),
            operator: op.license.clone(),
        }),
        (true, None) => {
            let redistribution = source
                .redistribution
                .as_deref()
                .map(source_redistribution)
                .unwrap_or(Redistribution::Unknown);
            if redistribution == Redistribution::Forbidden {
                return Err(PublishError::LicenseNotCarryable {
                    declared_by: "source",
                    redistribution: source.redistribution.clone().unwrap_or_default(),
                });
            }
            // **Carried through, with no fallback.** The three source keys are independent, so a
            // source declaring only `attribution` (or only `redistribution`) reaches here with no
            // license name — and `license` is then `null`, the absence itself. This arm used to
            // substitute `"(unnamed)"`, which put text no source wrote into the one member whose
            // whole contract is verbatim carriage, and put it there in a form plausible enough to
            // be read as a license name. ADR-017 Corrigendum 1 settles the shape.
            Ok(License::DeclaredBySource(LicenseTerms {
                license: source.license.clone(),
                attribution: source.attribution.clone(),
                redistribution,
            }))
        }
        (false, Some(op)) => {
            // **The empty declaration is refused, which is what makes §5's "non-empty string" a
            // property rather than an aspiration.** `declared-by-operator` exists to say somebody
            // claimed something; `""` is not a claim, and the CLI's own check does not cover a
            // caller using the library directly.
            if op.license.trim().is_empty() {
                return Err(PublishError::OperatorLicenseEmpty);
            }
            if op.redistribution == Redistribution::Forbidden {
                return Err(PublishError::LicenseNotCarryable {
                    declared_by: "operator",
                    redistribution: op.redistribution.as_str().to_string(),
                });
            }
            Ok(License::DeclaredByOperator {
                license: op.license.clone(),
                attribution: op.attribution.clone(),
                redistribution: op.redistribution,
                by: op.by.clone(),
                at: op.at.clone(),
            })
        }
        // The fixture's case, and the common one: nothing declared anywhere. Recorded honestly as
        // `not-declared`; no attribution is invented to fill the field.
        (false, None) => Ok(License::NotDeclared),
    }
}

/// A viewer-relative asset path (`NOTICE.txt`) as the manifest carries it (`viewer/NOTICE.txt`).
///
/// **One function rather than two `format!`s that must agree.** The prefixing happens in two places
/// — where the assets are written and where `viewer_license.notice_path` is translated — and a
/// reader cross-checks the two results against each other. Two spellings of the same rule is
/// exactly the arrangement `renderer/tests/data/manifest-key-sets.json` exists to prevent one level
/// up: each site can be individually correct and the pair still disagree.
fn viewer_bundle_path(viewer_relative: &str) -> String {
    format!("{}/{}", bundle::VIEWER_DIR, viewer_relative)
}

/// Admit the caller's `viewer_license` and translate it into the manifest's namespace.
///
/// ADR-009 item 7, via ADR-017 Corrigendum 3. Three refusals, all of them before any work is spent:
/// a blank member, a `notice_path` that names no supplied viewer asset, and a `url` route that is
/// not `http`/`https`.
///
/// **The path translation is the substance of this function.** The caller works in viewer-relative
/// paths because that is the namespace `ViewerAssets` is in; the manifest carries bundle-relative
/// paths because ADR-017 §14 requires every asset path to be one and because a reader can only
/// cross-check against what it was given. Doing the translation here, once, is what keeps the two
/// from being conflated at the call site — where the mistake would produce a manifest whose
/// `notice_path` matches nothing and which every conforming reader refuses.
///
/// **What this does not check**, stated because the refusals invite the stronger reading: nothing
/// here opens the notice file or looks at a byte of it. A `notice_path` naming `app.js` passes.
/// Accuracy is the publisher's claim, exactly as `license.state` is (ADR-017 Corrigendum 3).
fn admit_viewer_license(
    input: &ViewerLicenseInput,
    viewer: &ViewerAssets,
) -> Result<ViewerLicense, PublishError> {
    for (member, value) in [
        ("program", &input.program),
        ("copyright", &input.copyright),
        ("license", &input.license),
        ("notice_path", &input.notice_path),
        ("corresponding_source.at", &input.corresponding_source.at),
    ] {
        if value.trim().is_empty() {
            return Err(PublishError::ViewerLicenseIncomplete { member });
        }
    }

    let at = input.corresponding_source.at.trim();
    match input.corresponding_source.kind {
        // A `url` route must be followable by a recipient.
        CorrespondingSourceKind::Url => {
            if !(at.starts_with("http://") || at.starts_with("https://")) {
                return Err(PublishError::CorrespondingSourceNotDurable { at: at.to_string() });
            }
        }
        // **A written offer is prose, and is checked for being prose rather than for its scheme.**
        //
        // It is free text by design — a postal address, terms, a validity period — so there is no
        // scheme to validate. But an offer that *is* a bare URI is not prose: it is the same
        // `file:///C:/…` the `url` arm refuses, reaching the manifest through the other flag.
        // Identical bytes, identical leak, different argument, so it gets the same refusal.
        //
        // The check is anchored, so an offer that *mentions* a URL mid-sentence is untouched —
        // policing prose is not this operation's job, and an offer that names a repository is
        // ordinary.
        CorrespondingSourceKind::WrittenOffer => {
            if viewer_assets::scheme_prefixed(at) {
                return Err(PublishError::CorrespondingSourceNotDurable { at: at.to_string() });
            }
        }
    }

    // The caller's path is viewer-relative; validate it in that namespace first, so a traversal is
    // refused with the same message any other viewer path would get.
    viewer_assets::validate_relative_path(&input.notice_path)?;

    let bundle_relative = viewer_bundle_path(&input.notice_path);
    if !viewer.iter().any(|a| a.path == input.notice_path) {
        return Err(PublishError::ViewerLicenseNoticeMissing {
            notice_path: input.notice_path.clone(),
            bundle_relative,
            available: viewer.iter().map(|a| a.path.clone()).collect(),
        });
    }

    Ok(ViewerLicense {
        program: input.program.clone(),
        copyright: input.copyright.clone(),
        license: input.license.clone(),
        notice_path: bundle_relative,
        corresponding_source: input.corresponding_source.clone(),
    })
}

fn format_declaration() -> FormatDeclaration {
    FormatDeclaration {
        framing: "arrow-ipc-stream-per-partition",
        compression: "none",
        dictionaries: "none",
        geometry_encoding: "geoarrow.polygon".into(),
        coordinate_layout: "interleaved-xy".into(),
        partition_target_bytes: spatial_engine::PUBLISH_PARTITION_TARGET_BYTES as u64,
        partition_max_rows: spatial_engine::PUBLISH_PARTITION_ROWS as u64,
        partition_boundary_rule: "cut-before-append",
        max_partitions: spatial_engine::MAX_PUBLISH_PARTITIONS as u64,
    }
}

fn columns(fields: &[arrow::datatypes::Field]) -> Vec<Column> {
    let mut out = vec![
        Column {
            name: "id".into(),
            arrow_type: "UInt64".into(),
            nullable: false,
        },
        Column {
            name: "geometry".into(),
            arrow_type: "List<List<FixedSizeList<Float64>[2]>>".into(),
            nullable: false,
        },
    ];
    out.extend(fields.iter().map(|f| Column {
        name: f.name().clone(),
        arrow_type: f.data_type().to_string(),
        nullable: f.is_nullable(),
    }));
    out
}

fn build_operation(
    ds: &Dataset,
    req: &PublishRequest<'_>,
    logical_uri: &str,
    pin: &spatial_engine::ContentPin,
    fields: &[arrow::datatypes::Field],
    style: &CompiledStyle,
) -> Result<Operation, PublishError> {
    let identity = ds.identity();
    let crs = ds.crs();
    let filter = match req.query.bbox.as_ref() {
        None => Filter::WholeFile,
        Some(b) => Filter::CoveringBboxIntersects {
            xmin: b.xmin,
            ymin: b.ymin,
            xmax: b.xmax,
            ymax: b.ymax,
            bbox_crs: req.query.bbox_crs.clone(),
        },
    };
    Ok(Operation {
        operation: OPERATION,
        source_logical_uri: logical_uri.to_string(),
        source_content_hash: format!("sha256:{}", pin.hash()),
        id_source: identity.source().as_envelope_value(),
        id_uniqueness: identity.uniqueness().as_str().to_string(),
        id_verified_rows: identity.verified_rows(),
        crs_identifier: crs.identifier().to_string(),
        crs_source: crs.source().as_str().to_string(),
        axis_order: crs.axis_order().as_str().to_string(),
        axis_normalization: "none-performed".to_string(),
        crs_definition_hash: match crs.definition_json() {
            Some(def) => Known::Value(canonical::sha256_hex(def.as_bytes())),
            None => Known::Unknown(Unknown::new(
                "no-definition",
                "the source declares a CRS identifier with no definition body",
            )),
        },
        filter,
        limit: req.query.limit,
        projection: fields
            .iter()
            .map(|f| Column {
                name: f.name().clone(),
                arrow_type: f.data_type().to_string(),
                nullable: f.is_nullable(),
            })
            .collect(),
        ordering: "identity-ascending",
        format: format_declaration(),
        style_hash: style.style_hash().to_string(),
    })
}

#[allow(clippy::too_many_arguments)]
fn build_manifest(
    ds: &Dataset,
    logical_uri: &str,
    pin: &spatial_engine::ContentPin,
    style: &CompiledStyle,
    style_hash: &str,
    operation: Operation,
    operation_digest: &str,
    fields: &[arrow::datatypes::Field],
    bounds: Option<[f64; 4]>,
    rows: u64,
    partitions: Vec<Asset>,
    viewer: Vec<Asset>,
    viewer_license: ViewerLicense,
    license: License,
) -> Manifest {
    let identity = ds.identity();
    let crs = ds.crs();
    let source_hash = format!("sha256:{}", pin.hash());

    let bundle_ref = ResourceRef {
        logical_uri: format!("{logical_uri}/bundle"),
        content_hash: Known::Unknown(Unknown::new(
            "not-applicable",
            "a manifest cannot contain its own hash; this bundle's identity is the ordered \
             per-asset hash list under `data` and `viewer`, together with the style's",
        )),
        source_revision: Known::Unknown(Unknown::new(
            "none-pinned",
            "this bundle format carries no revision of itself; a republish is a new bundle",
        )),
        locators: vec![Locator {
            kind: "bundle-relative",
            at: ".".into(),
        }],
        cache_status: "materialized",
        portability_policy: "self-contained",
    };

    let source_ref = ResourceRef {
        logical_uri: logical_uri.to_string(),
        content_hash: Known::Value(source_hash.clone()),
        source_revision: Known::Unknown(Unknown::new(
            "none-pinned",
            "this engine pins no file revision. The source content hash above is the only thing \
             tying this bundle's identity space to a byte sequence",
        )),
        locators: vec![Locator {
            kind: "bundle-local",
            at: format!("{}/", bundle::DATA_DIR),
        }],
        cache_status: "materialized-in-bundle",
        portability_policy: "self-contained",
    };

    let style_ref = ResourceRef {
        logical_uri: format!("{logical_uri}/style"),
        content_hash: Known::Value(style_hash.to_string()),
        source_revision: Known::Unknown(Unknown::new(
            "none-pinned",
            "the style is immutable text carried verbatim; its content hash is its identity",
        )),
        locators: vec![Locator {
            kind: "bundle-local",
            at: bundle::STYLE_PATH.into(),
        }],
        cache_status: "materialized-in-bundle",
        portability_policy: "self-contained",
    };

    Manifest {
        bundle: bundle_ref,
        source: source_ref,
        style: style_ref,
        style_version: spatial_renderer::STYLE_VERSION,
        style_match_column: style.match_column().map(|s| s.to_string()),
        software: Software {
            engine: spatial_engine::CRATE_VERSION.to_string(),
            kernel: env!("CARGO_PKG_VERSION").to_string(),
            renderer: spatial_renderer::CRATE_VERSION.to_string(),
            arrow: spatial_engine::ARROW_CRATE_VERSION_REQUIREMENT.to_string(),
            duckdb: ds
                .duckdb_version()
                .unwrap_or_else(|_| "unavailable".to_string()),
            bundle_writer: bundle::BUNDLE_VERSION,
        },
        operation,
        crs_source_identifier: crs.identifier().to_string(),
        // Verbatim, as a JSON **string**: the file's own definition travels unaltered (ADR-015 §1),
        // and embedding it as a nested object would need canonicalization of arbitrary JSON that
        // this format does not define.
        crs_source_definition: crs.definition_json().map(|s| s.to_string()),
        crs_display_identifier: crs.identifier().to_string(),
        crs_transform: "none — rendered in source CRS",
        crs_source_kind: crs.source().as_str().to_string(),
        axis_order: crs.axis_order().as_str().to_string(),
        axis_normalization: "none-performed".to_string(),
        id_source: identity.source().as_envelope_value(),
        id_uniqueness: identity.uniqueness().as_str().to_string(),
        id_verified_rows: identity.verified_rows(),
        id_js_exact: identity.js_exact(),
        identity_caveat: identity_caveat(identity.uniqueness()),
        schema: columns(fields),
        bounds,
        bounds_basis: "computed-over-published-rows",
        rows,
        partitions,
        viewer,
        viewer_license,
        license,
        reproducibility: Reproducibility::snapshot(&source_hash, style_hash, operation_digest),
        source_verification: "content hash taken at publish start and compared with the pin; NOT \
                              re-hashed at finalize. A length and modification-time heuristic was \
                              re-checked at finalize as an operational fail-closed guard, and that \
                              heuristic is not a content hash"
            .to_string(),
    }
}

/// The manifest's `identity_caveat`: what the uniqueness check on this identity was, then what is
/// not established. The first sentence follows the tier and claims a verification only for
/// `VerifiedAtOpenFullFile`; for the other two it says the uniqueness was not verified over this
/// file. The rest is the same for every tier. The function is total: the session tier is refused at
/// preflight, so no publish reaches it, but it still returns a sentence true of that tier.
/// The bundled viewer shows this caveat (`renderer/bundle-viewer/src/main.ts`, its
/// `identity-caveat` text). Neither first sentence written for the unverified tiers is reached in
/// ordinary use: the wire carries no skip field and `IdentityDeclaration::new` sets
/// `skip_uniqueness_check` false, so no product route opens a dataset `DeclaredNotVerified`, and
/// the session tier is refused at preflight.
fn identity_caveat(uniqueness: IdUniqueness) -> String {
    let lead = match uniqueness {
        IdUniqueness::VerifiedAtOpenFullFile => "uniqueness was verified over this file at open.",
        IdUniqueness::DeclaredNotVerified => {
            "uniqueness was declared by the caller and was not verified over this file."
        }
        IdUniqueness::ByConstructionWithinGeneration => {
            "uniqueness was not verified over this file: the ids are row positions within one \
             open of it."
        }
    };
    format!(
        "{lead} Stability across reopen is NOT established: nothing here pins a source revision, \
         so two files could present identical identities. The source content hash above is the \
         only thing tying this identity space to a byte sequence"
    )
}

/// The staging directory, and the single rename that finalizes it.
struct Staging {
    path: PathBuf,
    /// The name the finished bundle takes. The work folder is made beside it.
    destination: PathBuf,
}

impl Staging {
    /// Create `<dest>.staging-<random hex>` beside the destination.
    ///
    /// **Beside**, so the rename is within one filesystem and is therefore atomic. **Random hex**
    /// rather than a pid: a crashed publish leaves the directory behind, and a pid in its name would
    /// be a machine identifier sitting on disk for free, when a random suffix costs nothing and
    /// removes the argument entirely.
    fn create(destination: &Path) -> Result<Self, PublishError> {
        let parent = destination.parent().unwrap_or_else(|| Path::new("."));
        if !parent.exists() {
            return Err(PublishError::DestinationNotWritable {
                path: parent.display().to_string(),
                raw_os_error: None,
                detail: "the destination's parent directory does not exist".into(),
            });
        }
        let name = destination
            .file_name()
            .map(|n| n.to_string_lossy().to_string())
            .unwrap_or_else(|| "bundle".into());
        let path = parent.join(format!(".{name}.staging-{}", random_suffix()));
        std::fs::create_dir(&path).map_err(|e| {
            error::classify_io(
                &path.display().to_string(),
                "creating the staging directory",
                e,
            )
        })?;
        Ok(Self {
            path,
            destination: destination.to_path_buf(),
        })
    }

    /// Refuses unless the work folder lies in the folder that was resolved. A folder in that path
    /// may have become a link, or been moved, since it was read: then nothing is written.
    fn lies_in(&self, resolved: &Path) -> Result<(), PublishError> {
        let moved = || {
            let parent = self.destination.parent().unwrap_or(&self.destination);
            let path = parent.display().to_string();
            PublishError::DestinationMoved { path }
        };
        match std::fs::canonicalize(&self.path) {
            Ok(real) if real.parent() == resolved.parent() => Ok(()),
            Ok(_) => Err(moved()),
            Err(e) if e.kind() == std::io::ErrorKind::NotFound => Err(moved()),
            Err(e) => Err(error::classify_io(
                &self.path.display().to_string(),
                "looking where the staging directory lies",
                e,
            )),
        }
    }

    fn path(&self) -> &Path {
        &self.path
    }

    /// Makes `rel` inside the work folder, one component at a time. The work folder itself is
    /// never made again: where it is gone, the first component has no parent and the publish fails.
    fn create_dir(&self, rel: &str) -> Result<(), PublishError> {
        let mut target = self.path.clone();
        for part in Path::new(rel).components() {
            target.push(part);
            match std::fs::create_dir(&target) {
                Err(e) if e.kind() != std::io::ErrorKind::AlreadyExists => {
                    return Err(error::classify_io(
                        &target.display().to_string(),
                        "creating a bundle directory",
                        e,
                    ));
                }
                _ => {}
            }
        }
        Ok(())
    }

    /// Write one file and return its `sha256:` hash.
    ///
    /// **The hash is over `bytes`, the in-memory buffer** — see [`write_inner`](Self::write_inner),
    /// which is what makes chunking the write free of format consequence. This doc previously said
    /// the opposite ("over the bytes written, not over a buffer that was intended to be written"),
    /// which was already untrue before this cut and became a visible contradiction inside one `impl`
    /// once `write_inner` stated it correctly. What the sync buys is that the bytes reach the disk
    /// before the file is listed in a manifest; it is not what the hash is taken from.
    fn write(&self, rel: &str, bytes: &[u8]) -> Result<String, PublishError> {
        self.write_inner(rel, bytes, None)
    }

    /// As [`write`](Self::write), but polls cancellation every [`PUBLISH_WRITE_CHUNK_BYTES`] and
    /// reports byte-cadence progress.
    ///
    /// Only partitions use this. Style, viewer assets and the manifest are single small files
    /// written once; giving them a chunk loop would add branches to bound a window nothing has
    /// measured as costly.
    fn write_partition(
        &self,
        rel: &str,
        bytes: &[u8],
        index: usize,
        watch: &CancelWatch<'_>,
        progress: &dyn PublishProgress,
    ) -> Result<String, PublishError> {
        self.write_inner(rel, bytes, Some((index, watch, progress)))
    }

    /// **Why the write is chunked, and what the chunking does *not* buy.**
    ///
    /// The fifth section measured `WritingPartitions` cancellation at a p95 of 418.321 ms against a
    /// 100 ms budget. Partition boundaries alone were never a bound: a partition is ≤ 1 MiB, but one
    /// `write_all` of it is a single opaque act, and the operation could not look at its token until
    /// the whole partition — *and its fsync* — had gone to disk.
    ///
    /// Chunking bounds the `write_all` term and **nothing else**. `f.sync_all()` below is one
    /// syscall (`FlushFileBuffers` on Windows) inside the cancellable region, it is the only call
    /// here capable of blocking for hundreds of milliseconds with a saturated writeback cache, and
    /// **no cadence can bound it**. That is stated rather than smoothed over: the narrowed
    /// uninterruptible window is *one chunk, plus one `File::create`, plus one `sync_all`*, and the
    /// last term has no declared ceiling. Whether it is in fact where the 418 ms went is a
    /// measurement this cut takes, not a claim it makes here.
    ///
    /// Splitting the write is free of format consequence: the returned hash is taken over `bytes`
    /// in memory, so no partition hash and no determinism property depends on how many `write` calls
    /// produced the file.
    fn write_inner(
        &self,
        rel: &str,
        bytes: &[u8],
        observed: Option<(usize, &CancelWatch<'_>, &dyn PublishProgress)>,
    ) -> Result<String, PublishError> {
        viewer_assets::validate_relative_path(rel)?;
        let target = self.path.join(rel);
        let display = target.display().to_string();
        // **The three spans that decompose the fifth section's 418 ms p95.** It reported one number
        // for "the partition write" and named three candidate mechanisms without separating them.
        // `create` / `write_all` / `sync_all` are those mechanisms, and the sixth section says which
        // one it was instead of suspecting.
        if observed.is_some() {
            spatial_engine::trace::mark(trace_names::PARTITION_CREATE_START, 0, bytes.len() as u64);
        }
        let mut f = std::fs::File::create(&target)
            .map_err(|e| error::classify_io(&display, "creating a bundle file", e))?;
        if observed.is_some() {
            spatial_engine::trace::mark(trace_names::PARTITION_WRITE_START, 0, bytes.len() as u64);
        }
        match observed {
            None => f
                .write_all(bytes)
                .map_err(|e| error::classify_io(&display, "writing a bundle file", e))?,
            Some((index, watch, progress)) => {
                let total = bytes.len() as u64;
                let mut done: u64 = 0;
                for chunk in bytes.chunks(PUBLISH_WRITE_CHUNK_BYTES) {
                    watch.check()?;
                    f.write_all(chunk)
                        .map_err(|e| error::classify_io(&display, "writing a bundle file", e))?;
                    done += chunk.len() as u64;
                    progress.partition_write_progress(index, done, total);
                }
                // An empty partition writes no chunk, so the final report is made unconditionally
                // rather than inside the loop. The contract is that the callback always fires once
                // with `bytes_written == bytes_total`, immediately before the unbounded sync.
                if done == 0 {
                    progress.partition_write_progress(index, 0, total);
                }
                watch.check()?;
            }
        }
        // Flushed and synced before it is hashed and listed: a manifest that lists a hash for bytes
        // still sitting in a buffer is describing something that may never reach the disk.
        f.flush()
            .map_err(|e| error::classify_io(&display, "flushing a bundle file", e))?;
        if observed.is_some() {
            spatial_engine::trace::mark(trace_names::PARTITION_SYNC_START, 0, bytes.len() as u64);
        }
        f.sync_all()
            .map_err(|e| error::classify_io(&display, "syncing a bundle file", e))?;
        if observed.is_some() {
            spatial_engine::trace::mark(trace_names::PARTITION_SYNC_END, 0, bytes.len() as u64);
        }
        Ok(canonical::sha256_hex(bytes))
    }

    fn total_bytes(&self) -> Result<u64, PublishError> {
        fn walk(dir: &Path, total: &mut u64) -> std::io::Result<()> {
            for entry in std::fs::read_dir(dir)? {
                let entry = entry?;
                let path = entry.path();
                if path.is_dir() {
                    walk(&path, total)?;
                } else {
                    *total += entry.metadata()?.len();
                }
            }
            Ok(())
        }
        let mut total = 0;
        walk(&self.path, &mut total).map_err(|e| PublishError::Io {
            context: "measuring the staged bundle".into(),
            raw_os_error: e.raw_os_error(),
            detail: e.to_string(),
        })?;
        Ok(total)
    }

    /// The single atomic step.
    ///
    /// **The pre-check in `publish` is not sufficient on its own and is not relied on alone.** It is
    /// a TOCTOU window, and on POSIX renaming a directory onto an existing *empty* directory
    /// succeeds — so the rename's own failure is the second line. The residual race is declared
    /// rather than closed: two concurrent publishes to one destination can still interleave, and
    /// nothing here serializes them.
    fn finalize(&self) -> Result<(), PublishError> {
        let destination = &self.destination;
        if destination.exists() {
            return Err(PublishError::DestinationExists {
                path: destination.display().to_string(),
            });
        }
        std::fs::rename(&self.path, destination).map_err(|e| {
            error::classify_io(
                &destination.display().to_string(),
                "finalizing the bundle",
                e,
            )
        })?;
        // The directory has moved. Nothing after this step fails, so no error path calls
        // `remove`, which would now report the directory as gone; `Drop` finds nothing and is quiet.
        Ok(())
    }

    fn remove(&self) -> std::io::Result<()> {
        let found = self.path.exists();
        if found {
            std::fs::remove_dir_all(&self.path)?;
        }
        // Stamped even when there was nothing to remove, so the span is a fixed point in every
        // cancelled operation's trace rather than one that appears only sometimes. This is the
        // largest known term between the acknowledgement and the return, and separating the two is
        // the whole reason the fifth section's numbers could not be scored against a budget written
        // for acknowledgement.
        spatial_engine::trace::mark(trace_names::STAGING_REMOVED, 0, 0);
        // A work folder that is not at its path was not removed: it may lie elsewhere.
        if !found {
            return Err(std::io::Error::new(
                std::io::ErrorKind::NotFound,
                "it is no longer at this path; it was moved or deleted",
            ));
        }
        Ok(())
    }
}

impl Drop for Staging {
    /// Best-effort cleanup for the one path the explicit handling cannot reach: a **panic** inside
    /// the operation.
    ///
    /// The declared recovery policy is "fail visibly, remove the staging directory, terminate with a
    /// typed error", and every `Err` return already does that and reports the outcome. A panic
    /// returns no error to report, so without this a partial staging directory would survive with
    /// nothing said — which is the silent termination ADR-010 rule 7 forbids.
    ///
    /// It is deliberately quiet on success and deliberately does **not** panic on failure: a
    /// `Drop` that panics during unwinding aborts the process, replacing a diagnosable failure with
    /// one that has no message at all.
    fn drop(&mut self) {
        if !self.path.exists() {
            return;
        }
        if let Err(e) = std::fs::remove_dir_all(&self.path) {
            eprintln!(
                "[publish] the staging directory {} could not be removed: {e}",
                self.path.display()
            );
        }
    }
}

/// A random suffix for the staging directory name, and the audit record's attempt id.
///
/// Not a pid, not a timestamp, not a counter — see [`Staging::create`]. Address-derived entropy is
/// deliberately mixed with the system clock so two publishes in the same millisecond in the same
/// process still differ.
///
/// **Reused rather than re-spelled** by the audit record, which needs to correlate an intent with
/// its outcome and has no uuid crate available. Its properties are declared honestly there: a
/// 64-bit mix, not a UUID, with no cross-process or cross-machine uniqueness claimed.
pub(crate) fn random_suffix() -> String {
    use std::hash::{BuildHasher, Hasher};
    let mut h = std::collections::hash_map::RandomState::new().build_hasher();
    h.write_usize(&h as *const _ as usize);
    h.write_u128(
        std::time::SystemTime::now()
            .duration_since(std::time::UNIX_EPOCH)
            .map(|d| d.as_nanos())
            .unwrap_or(0),
    );
    format!("{:016x}", h.finish())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn a_dataset_name_that_could_carry_a_path_is_refused_rather_than_escaped() {
        for bad in ["../etc", "a/b", "a\\b", "C:", "", "a..b", "sp ace", "naïve"] {
            assert!(
                dataset_logical_uri(bad).is_err(),
                "`{bad}` must not become a logical URI"
            );
        }
        assert_eq!(
            dataset_logical_uri("parcels").unwrap(),
            "spatial://dataset/parcels"
        );
        assert_eq!(
            dataset_logical_uri("parcels-2026_v1.2").unwrap(),
            "spatial://dataset/parcels-2026_v1.2"
        );
    }

    #[test]
    fn two_staging_names_in_one_process_differ() {
        let a = random_suffix();
        let b = random_suffix();
        assert_ne!(a, b);
        assert_eq!(a.len(), 16);
        // No pid, no timestamp anyone can read back off the disk.
        assert!(a.chars().all(|c| c.is_ascii_hexdigit()));
    }

    #[test]
    fn a_source_and_an_operator_declaring_license_together_is_refused() {
        let source = spatial_engine::dataset::SourceLicense {
            license: Some("ODbL-1.0".into()),
            attribution: None,
            redistribution: None,
        };
        let op = OperatorLicense {
            license: "CC-BY-4.0".into(),
            attribution: None,
            redistribution: Redistribution::Permitted,
            by: "operator".into(),
            at: "2026-08-06T00:00:00Z".into(),
        };
        assert!(matches!(
            admit_license(&source, Some(&op)),
            Err(PublishError::LicenseDeclaredTwice { .. })
        ));
    }

    /// K-9 (the Float32 sub-case): `admit_bundle_format` refuses a `Float32` source column at
    /// preflight with today's text — byte-copied from `admit_attribute_type`'s **former** Float32
    /// refusal at c16f41d (this function's own doc comment). Mutation: remove the restriction
    /// (`admit_bundle_format` admitting `Float32`).
    #[test]
    fn admit_bundle_format_refuses_a_float32_column_with_todays_text() {
        match admit_bundle_format("f32", &arrow::datatypes::DataType::Float32) {
            Err(PublishError::Engine(spatial_engine::EngineError::AttributeUnpublishable {
                column,
                detail,
            })) => {
                assert_eq!(column, "f32");
                assert_eq!(
                    detail,
                    "type is Float32. The bundle carries doubles; widening f32 to f64 is exact but \
                     it is still a conversion this engine was not asked to perform, and a consumer \
                     reading `float64` would be told the source held one"
                );
            }
            other => panic!("expected AttributeUnpublishable naming Float32, got {other:?}"),
        }
    }

    /// K-9 (the dictionary sub-case; O6): a real dictionary-encoded parquet column is unreachable
    /// through `read_parquet` in the pinned DuckDB (H2, confirmed by P0), so no real `Dataset` or
    /// `PublishRequest` can exercise `admit_bundle_format`'s dictionary arm end to end. Proven
    /// directly against a constructed `DataType`, on the accepted pattern E-12/E-19 already use.
    ///
    /// **X4 (Amendment 5, row 5.6): extended to `Dict(Int8, Date32)`** — a dictionary over dates,
    /// which the live gate refuses — so this test also proves `admit_bundle_format`
    /// refuses *every* dictionary at preflight, by its own source type alone, whatever its value
    /// type: the bundle-format restriction never asks whether the live gate would have admitted the
    /// dictionary.
    /// Mutation: remove the restriction (`admit_bundle_format` admitting every `Dictionary`).
    // RECORDED MUTATION: in `admit_bundle_format`, remove the `D::Dictionary(_, _)` refusal arm
    // (falls through to `_ => Ok(())`). Observed: this test fails by name -- "expected
    // AttributeUnpublishable naming the dictionary, got Ok(())" at
    // `kernel/src/publish/mod.rs:1694`. Reverted.
    // 2026-12-27: since `THE-BUNDLE-CHECK-NAMES-ITS-LIST-PREREGISTRATION.md` the last arm of
    // `admit_bundle_format` refuses as well. With the recorded mutation a dictionary is refused
    // with the text of `not_publishable`, so this test would fail at its comparison of the text and
    // no longer with Ok(()) (by reading, not run).
    #[test]
    fn admit_bundle_format_refuses_a_dictionary_column_with_todays_admit_attribute_type_text() {
        for ty in [
            arrow::datatypes::DataType::Dictionary(
                Box::new(arrow::datatypes::DataType::Int32),
                Box::new(arrow::datatypes::DataType::Utf8),
            ),
            // X4: a dictionary over dates, which the live gate would itself refuse — still
            // refused here by source type alone, never by asking the live gate first.
            arrow::datatypes::DataType::Dictionary(
                Box::new(arrow::datatypes::DataType::Int8),
                Box::new(arrow::datatypes::DataType::Date32),
            ),
        ] {
            match admit_bundle_format("cat", &ty) {
                Err(PublishError::Engine(
                    spatial_engine::EngineError::AttributeUnpublishable { column, detail },
                )) => {
                    assert_eq!(column, "cat");
                    assert_eq!(
                        detail,
                        format!(
                            "type is {ty}. A dictionary index is an ordinal, and decoding one to \
                             publish it would be a conversion the caller did not ask for. The bundle \
                             format carries no dictionary batches"
                        )
                    );
                }
                other => {
                    panic!("expected AttributeUnpublishable naming the dictionary, got {other:?}")
                }
            }
        }
    }

    /// T7 (`DATES-SHOWN-STEP-1-FULL-PREREGISTRATION.md` section 4): `admit_bundle_format` refuses a `Date32` column with the text a date has always had at publish, written out here and not built
    /// from `not_publishable`.
    // RECORDED MUTATION (M5, this form, section 4): remove the `Date32` arm from `admit_bundle_format`. Expected failure: "expected AttributeUnpublishable naming Date32, got Ok(())".
    // OBSERVED AT baf555170 (M5, applied alone, run, reverted): T7 red: "expected AttributeUnpublishable naming Date32, got Ok(())"; T6 red: "expected AttributeUnpublishable naming Date32 at preflight, got Err(Style(MissingKey ...))".
    // 2026-12-27: since `THE-BUNDLE-CHECK-NAMES-ITS-LIST-PREREGISTRATION.md` the last arm of `admit_bundle_format` refuses as well, so the recorded mutation above (removing the `Date32` arm) no longer turns this test red (by reading, not run); see M5 of that form.
    #[test]
    fn admit_bundle_format_refuses_a_date_column_with_todays_text() {
        match admit_bundle_format("d", &arrow::datatypes::DataType::Date32) {
            Err(PublishError::Engine(spatial_engine::EngineError::AttributeUnpublishable {
                column,
                detail,
            })) => {
                assert_eq!(column, "d");
                assert_eq!(
                    detail,
                    "type is Date32, which is not in the admissible set for a published attribute \
                     (utf8, boolean, the 8/16/32/64-bit integers, float64)"
                );
            }
            other => panic!("expected AttributeUnpublishable naming Date32, got {other:?}"),
        }
    }

    /// 55 sample values over the 41 variants of `DataType`: every time unit and interval unit, a
    /// timestamp with and without a zone. The match has no last arm, so a new variant stops the test
    /// build here; whoever gives it a number must add its sample. A decimal's precision and scale, a
    /// fixed width and a nested type's child have one sample each, so a later admission of only some
    /// of those needs its own sample.
    fn samples_of_every_type() -> Vec<arrow::datatypes::DataType> {
        use arrow::datatypes::DataType as D;
        use arrow::datatypes::{Field, Fields, IntervalUnit, TimeUnit, UnionFields, UnionMode};
        use std::sync::Arc;

        fn number_of(ty: &D) -> usize {
            match ty {
                D::Null => 0,
                D::Boolean => 1,
                D::Int8 => 2,
                D::Int16 => 3,
                D::Int32 => 4,
                D::Int64 => 5,
                D::UInt8 => 6,
                D::UInt16 => 7,
                D::UInt32 => 8,
                D::UInt64 => 9,
                D::Float16 => 10,
                D::Float32 => 11,
                D::Float64 => 12,
                D::Timestamp(..) => 13,
                D::Date32 => 14,
                D::Date64 => 15,
                D::Time32(_) => 16,
                D::Time64(_) => 17,
                D::Duration(_) => 18,
                D::Interval(_) => 19,
                D::Binary => 20,
                D::FixedSizeBinary(_) => 21,
                D::LargeBinary => 22,
                D::BinaryView => 23,
                D::Utf8 => 24,
                D::LargeUtf8 => 25,
                D::Utf8View => 26,
                D::List(_) => 27,
                D::ListView(_) => 28,
                D::FixedSizeList(..) => 29,
                D::LargeList(_) => 30,
                D::LargeListView(_) => 31,
                D::Struct(_) => 32,
                D::Union(..) => 33,
                D::Dictionary(..) => 34,
                D::Decimal32(..) => 35,
                D::Decimal64(..) => 36,
                D::Decimal128(..) => 37,
                D::Decimal256(..) => 38,
                D::Map(..) => 39,
                D::RunEndEncoded(..) => 40,
            }
        }

        let item = Arc::new(Field::new("item", D::Int32, true));
        let mut samples = vec![
            D::Null,
            D::Boolean,
            D::Int8,
            D::Int16,
            D::Int32,
            D::Int64,
            D::UInt8,
            D::UInt16,
            D::UInt32,
            D::UInt64,
            D::Float16,
            D::Float32,
            D::Float64,
            D::Date32,
            D::Date64,
            D::Time32(TimeUnit::Second),
            D::Time32(TimeUnit::Millisecond),
            D::Time64(TimeUnit::Microsecond),
            D::Time64(TimeUnit::Nanosecond),
            D::Binary,
            D::FixedSizeBinary(16),
            D::LargeBinary,
            D::BinaryView,
            D::Utf8,
            D::LargeUtf8,
            D::Utf8View,
            D::List(item.clone()),
            D::ListView(item.clone()),
            D::FixedSizeList(item.clone(), 2),
            D::LargeList(item.clone()),
            D::LargeListView(item.clone()),
            D::Struct(Fields::from(vec![item.clone()])),
            D::Union(UnionFields::empty(), UnionMode::Dense),
            D::Dictionary(Box::new(D::Int32), Box::new(D::Utf8)),
            D::Decimal32(9, 2),
            D::Decimal64(18, 2),
            D::Decimal128(38, 2),
            D::Decimal256(76, 2),
            D::Map(item.clone(), false),
            D::RunEndEncoded(item.clone(), item),
        ];
        for unit in [
            TimeUnit::Second,
            TimeUnit::Millisecond,
            TimeUnit::Microsecond,
            TimeUnit::Nanosecond,
        ] {
            samples.push(D::Timestamp(unit, None));
            samples.push(D::Timestamp(unit, Some("UTC".into())));
            samples.push(D::Duration(unit));
        }
        for unit in [
            IntervalUnit::YearMonth,
            IntervalUnit::DayTime,
            IntervalUnit::MonthDayNano,
        ] {
            samples.push(D::Interval(unit));
        }

        let seen: std::collections::BTreeSet<usize> = samples.iter().map(number_of).collect();
        assert_eq!(seen, (0..=40).collect(), "a sample for every variant");
        assert_eq!(samples.len(), 55);
        samples
    }

    /// N1: of every sample, the bundle check lets through ADR-017 section 4's 13 types and no other.
    /// The 25 types that the check does not name and the projection gate refuses, in 39 samples, are
    /// refused with the whole text, written out here and not built from `not_publishable`.
    // RECORDED MUTATION (M1, M2, M3 and M5 of `THE-BUNDLE-CHECK-NAMES-ITS-LIST-PREREGISTRATION.md` section 4), each applied alone: M1, the last arm of `admit_bundle_format` back to `_ => Ok(())`; M2, `D::Date64` added to the named arm; M3, `D::Boolean` removed from it; M5, `D::Date32` moved from its own arm to it.
    // OBSERVED AT d48fc5ea9 (each run, then reverted): `the_bundle_check_admits_adr_017_section_4s_closed_list_and_no_other_type` red under all four: "assertion `left == right` failed: the types the bundle check lets through".
    #[test]
    fn the_bundle_check_admits_adr_017_section_4s_closed_list_and_no_other_type() {
        use arrow::datatypes::DataType as D;
        let samples = samples_of_every_type();
        let passed: Vec<String> = samples
            .iter()
            .filter(|ty| admit_bundle_format("c", ty).is_ok())
            .map(|ty| ty.to_string())
            .collect();
        assert_eq!(
            passed,
            [
                "Boolean",
                "Int8",
                "Int16",
                "Int32",
                "Int64",
                "UInt8",
                "UInt16",
                "UInt32",
                "UInt64",
                "Float64",
                "Utf8",
                "LargeUtf8",
                "Utf8View"
            ],
            "the types the bundle check lets through"
        );

        let others: Vec<&D> = samples
            .iter()
            .filter(|ty| {
                matches!(
                    ty,
                    D::Null
                        | D::Float16
                        | D::Timestamp(..)
                        | D::Date64
                        | D::Time32(_)
                        | D::Time64(_)
                        | D::Duration(_)
                        | D::Interval(_)
                        | D::Binary
                        | D::FixedSizeBinary(_)
                        | D::LargeBinary
                        | D::BinaryView
                        | D::List(_)
                        | D::ListView(_)
                        | D::FixedSizeList(..)
                        | D::LargeList(_)
                        | D::LargeListView(_)
                        | D::Struct(_)
                        | D::Union(..)
                        | D::Decimal32(..)
                        | D::Decimal64(..)
                        | D::Decimal128(..)
                        | D::Decimal256(..)
                        | D::Map(..)
                        | D::RunEndEncoded(..)
                )
            })
            .collect();
        assert_eq!(others.len(), 39);
        for ty in others {
            match admit_bundle_format("c", ty) {
                Err(PublishError::Engine(
                    spatial_engine::EngineError::AttributeUnpublishable { column, detail },
                )) => {
                    assert_eq!(column, "c");
                    assert_eq!(
                        detail,
                        format!(
                            "type is {ty}, which is not in the admissible set for a published \
                             attribute (utf8, boolean, the 8/16/32/64-bit integers, float64)"
                        )
                    );
                }
                other => panic!("expected AttributeUnpublishable naming {ty:?}, got {other:?}"),
            }
        }
    }

    /// N2: every sample that the projection gate itself admits is either carried by the bundle check
    /// or refused by it, and both lists are written out here. A type admitted for display and not
    /// considered for the bundle is in neither.
    // RECORDED MUTATION (M3, M4 and M5 of `THE-BUNDLE-CHECK-NAMES-ITS-LIST-PREREGISTRATION.md` section 4), each applied alone: M3 and M5 as above the test before this one; M4, in the first arm of `admit_attribute_type` (engine), (a) `D::Date64` added, (b) `D::Timestamp(arrow::datatypes::TimeUnit::Microsecond, None)` added.
    // OBSERVED AT d48fc5ea9 (each run, then reverted): `every_type_admitted_for_display_is_carried_or_refused_by_name_in_a_bundle` red. M3 and M5: "assertion `left == right` failed: admitted for display and carried". M4 (a): "Date64 is admitted for display and is in neither list of this test". M4 (b): "Timestamp(Microsecond, None) is admitted for display and is in neither list of this test".
    #[test]
    fn every_type_admitted_for_display_is_carried_or_refused_by_name_in_a_bundle() {
        const CARRIED: [&str; 11] = [
            "Boolean", "Int8", "Int16", "Int32", "Int64", "UInt8", "UInt16", "UInt32", "UInt64",
            "Float64", "Utf8",
        ];
        const REFUSED: [&str; 3] = ["Float32", "Date32", "Dictionary(Int32, Utf8)"];
        let (mut carried, mut refused) = (Vec::new(), Vec::new());
        for ty in samples_of_every_type() {
            if spatial_engine::attributes::admit_attribute_type("c", &ty).is_err() {
                continue;
            }
            let name = ty.to_string();
            assert!(
                CARRIED.contains(&name.as_str()) || REFUSED.contains(&name.as_str()),
                "{ty:?} is admitted for display and is in neither list of this test"
            );
            if admit_bundle_format("c", &ty).is_ok() {
                carried.push(name);
            } else {
                refused.push(name);
            }
        }
        assert_eq!(carried, CARRIED, "admitted for display and carried");
        assert_eq!(refused, REFUSED, "admitted for display and refused");
    }

    #[test]
    fn a_forbidden_redistribution_term_refuses_the_publish_from_either_side() {
        let source = spatial_engine::dataset::SourceLicense {
            license: Some("internal-only".into()),
            attribution: None,
            redistribution: Some("forbidden".into()),
        };
        assert!(matches!(
            admit_license(&source, None),
            Err(PublishError::LicenseNotCarryable {
                declared_by: "source",
                ..
            })
        ));

        let op = OperatorLicense {
            license: "internal-only".into(),
            attribution: None,
            redistribution: Redistribution::Forbidden,
            by: "operator".into(),
            at: "2026-08-06T00:00:00Z".into(),
        };
        assert!(matches!(
            admit_license(&Default::default(), Some(&op)),
            Err(PublishError::LicenseNotCarryable {
                declared_by: "operator",
                ..
            })
        ));
    }

    #[test]
    fn a_source_declaring_nothing_publishes_as_not_declared_and_invents_nothing() {
        let l = admit_license(&Default::default(), None).unwrap();
        assert_eq!(l, License::NotDeclared);
    }

    #[test]
    fn an_unrecognised_redistribution_word_is_unknown_and_never_assumed_permitted() {
        let source = spatial_engine::dataset::SourceLicense {
            license: Some("Some-License".into()),
            attribution: None,
            redistribution: Some("ask us first".into()),
        };
        let l = admit_license(&source, None).unwrap();
        let License::DeclaredBySource(terms) = &l else {
            panic!("got {l:?}")
        };
        assert_eq!(terms.redistribution, Redistribution::Unknown);
    }

    /// An operator who declares a blank license is refused, so ADR-017 §5's "non-empty string"
    /// under `declared-by-operator` holds for every caller and not only for the CLI.
    #[test]
    fn an_operator_declaring_a_blank_license_is_refused_rather_than_recorded() {
        for blank in ["", "   ", "\t\n"] {
            let op = OperatorLicense {
                license: blank.into(),
                attribution: Some("© Example Cadastre".into()),
                redistribution: Redistribution::Permitted,
                by: "operator".into(),
                at: "2026-08-06T00:00:00Z".into(),
            };
            assert!(
                matches!(
                    admit_license(&Default::default(), Some(&op)),
                    Err(PublishError::OperatorLicenseEmpty)
                ),
                "a license of {blank:?} was admitted"
            );
        }
        // …and a real one still is, so the check is not simply refusing every operator.
        let ok = OperatorLicense {
            license: "CC-BY-4.0".into(),
            attribution: None,
            redistribution: Redistribution::Permitted,
            by: "operator".into(),
            at: "2026-08-06T00:00:00Z".into(),
        };
        assert!(admit_license(&Default::default(), Some(&ok)).is_ok());
    }

    /// **A source that declares attribution and names no license.**
    ///
    /// The three source metadata keys are independent, so this is an ordinary shape rather than a
    /// corner: `declares_anything()` is true, `license` is not. It used to become the invented
    /// string `"(unnamed)"` in a manifest member whose contract is verbatim carriage; ADR-017
    /// Corrigendum 1 makes it `null` — the absence, not a value.
    ///
    /// It is deliberately **not** a refusal. Refusing would make a source that bothered to declare
    /// attribution unpublishable while a source declaring nothing publishes fine, destroying the
    /// attribution `docs/14` requires published bundles to preserve, in the name of protecting it.
    #[test]
    fn a_source_that_names_no_license_but_declares_attribution_carries_a_null_not_a_placeholder() {
        let source = spatial_engine::dataset::SourceLicense {
            license: None,
            attribution: Some("© Example Cadastre".into()),
            redistribution: Some("permitted".into()),
        };
        let l = admit_license(&source, None).unwrap();
        let License::DeclaredBySource(terms) = &l else {
            panic!("a source that declares attribution is `declared-by-source`, got {l:?}")
        };
        assert_eq!(
            terms.license, None,
            "a placeholder was substituted for an absent license"
        );
        assert_eq!(terms.attribution.as_deref(), Some("© Example Cadastre"));
        assert_eq!(terms.redistribution, Redistribution::Permitted);
        // What this becomes in the manifest is asserted where the serializer lives
        // (`bundle::tests`) and against a real parquet footer in `kernel/tests/publish.rs`.

        // The same source declaring **only** redistribution — no license, no attribution — is the
        // other way into this arm, and behaves identically.
        let only_terms = spatial_engine::dataset::SourceLicense {
            license: None,
            attribution: None,
            redistribution: Some("permitted".into()),
        };
        let l = admit_license(&only_terms, None).unwrap();
        let License::DeclaredBySource(terms) = &l else {
            panic!("got {l:?}")
        };
        assert_eq!(terms.license, None);
        assert_eq!(terms.attribution, None);
    }
}
