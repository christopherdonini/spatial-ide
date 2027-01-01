// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! **The shell's publish seam** — binding-local, never SKP (`NEXT-CUT.md`'s Design section;
//! `protocol/skp/SKP-V0.md` §4 items 1/3/11/13; `kernel/PERMISSION-BOUNDARY.md` point 5; the
//! `binding_pick_file` precedent). Two Tauri commands drive one gated operation, reusing
//! `spatial_kernel::permission::boundary` in-process — the exact machinery `publish-bundle` drives,
//! never a second policy.
//!
//! ## The split, and why it is the anti-theater property (ADR-024's appended note)
//!
//! - `binding_publish_summary` is read-only: it composes what an export would hold and a digest of it.
//!   It mints no grant, stashes no attempt, opens no picker, pins nothing, opens no audit log and
//!   writes no file.
//! - `binding_publish_export` opens the **native** Save picker (the destination never crosses from JS)
//!   and passes its answer to [`export_with_progress`], where every later step lives. The picker's
//!   accept is the approval ([`ShellPickerApproval`]); the host holds the export to the summary it
//!   composed, by the digest the page passes back. Nothing is remembered between the two calls.
//!
//! `spatial_kernel::publish::publish_unguarded` is never referenced from this crate;
//! `tests/sole_caller_scan.rs` asserts that with a source scan, mirroring
//! `kernel/tests/permission_boundary.rs`'s own structural property one crate up.
//!
//! A `PublishError` refusal crosses to JS as `refusal_detail()` (`publish.<code>: <Display>`); a
//! permission, audit or other refusal crosses as plain `Display` text (`{ status: "refused", message }`).
//!
//! ## The scope parameter is not the query parameter, and the distinction is load-bearing
//!
//! [`PublishScope`] carries only what the grant's own facts do not: whether this publish streams the
//! whole file or the current viewport, and — for the bbox case — the extent. That extent is a
//! **query** parameter (which rows to stream); it never becomes part of [`SourceScope`] or
//! [`DestinationScope`], which come from the dataset's own `ContentPin` and the native picker's
//! answer respectively, never from JS.

use std::collections::HashMap;
use std::path::PathBuf;
use std::sync::atomic::{AtomicBool, Ordering};
use std::sync::{Arc, Mutex};
use std::time::{Duration, Instant};

use spatial_engine::{Bbox, CancelToken, Dataset, EngineError, ViewportQuery};
use spatial_kernel::permission::audit::{rfc3339_utc_now, ApprovalRoute};
use spatial_kernel::permission::{
    self, boundary, compose_published_columns, Approval, ApprovalPrompt, ApprovalSource, AuditLog,
    BoundaryError, DestinationScope, GrantSet, OperationKind, PermissionError, Principal,
    PublishAttempt, PublishGrant, SourceScope,
};
use spatial_kernel::publish::{
    self, CorrespondingSource, CorrespondingSourceKind, PublishRequest, ViewerAssets,
    ViewerLicenseInput, OPERATION_CLASS, REVERSIBILITY_CLASS,
};
use tokio::sync::watch;

/// The filter-scope sentence: the human's own words, block (ii) N1 of the sitting of 2026-12-05
/// without the word "current" (ADV-2026-12-06-14 item 2, approved by the human), with no P6 mark
/// (OPEN-5 (a)). It reaches the summary only under [`PublishScope::filter_scope_sentence`]'s
/// condition: a filter active and the current view. `src/publish/types.ts` holds the panel's copy;
/// the pin test in `PublishPanel.test.ts` keeps the two equal.
pub const FILTER_SCOPE_SENTENCE: &str =
    "This export uses the map extent, not your filter. It can include features your filter hides.";

/// S-26, a marked placeholder until the human's sitting (the `[P6 placeholder] ` prefix is the
/// mark): carried in `filter_scope` for the whole file with a filter active, by
/// [`PublishScope::filter_scope_sentence`].
pub const WHOLE_FILE_FILTER_SENTENCE: &str =
    "[P6 placeholder] your filter is not applied to this export: the rows it hides on the map are exported too";

// -------------------------------------------------------------------------------------------
// The scope parameter — the two §8 shapes, and nothing else
// -------------------------------------------------------------------------------------------

/// What rows this publish streams. **Exactly the two ADR-017 §8 shapes** — the conditional block's
/// point 2. The bbox here is a **query** parameter; see the module docs for why it never reaches
/// [`SourceScope`] or [`DestinationScope`].
#[derive(serde::Deserialize, Clone, Debug)]
#[serde(tag = "kind", rename_all = "kebab-case")]
pub enum PublishScope {
    WholeFile,
    ViewportBbox { bbox: JsBbox },
}

/// A viewport extent as JS sends it — plain `f64`, not SKP's `HexF64` wire encoding. This is a
/// binding-local command, not SKP (module docs), so ADR-004's determinism discipline for the
/// data-plane hot path does not apply here.
#[derive(serde::Deserialize, Clone, Copy, Debug)]
pub struct JsBbox {
    pub xmin: f64,
    pub ymin: f64,
    pub xmax: f64,
    pub ymax: f64,
}

impl PublishScope {
    fn to_query(&self) -> ViewportQuery {
        match self {
            Self::WholeFile => ViewportQuery::all(),
            Self::ViewportBbox { bbox } => ViewportQuery {
                bbox: Some(Bbox {
                    xmin: bbox.xmin,
                    ymin: bbox.ymin,
                    xmax: bbox.xmax,
                    ymax: bbox.ymax,
                }),
                // No CRS assertion crosses from JS in this cut, on the same ground
                // `publish-bundle --bbox` declares: the shell performs no reprojection, so an
                // omitted `bbox_crs` states the coordinates are the dataset's own (ADR-015 §7.3).
                bbox_crs: None,
                limit: None,
                // **Never** the shell's active SQL filter. P0 (`publish::preflight`) refuses a
                // predicate-carrying query outright; this scope has no shape that could carry one.
                filter: None,
            },
        }
    }

    /// The summary's `filter_scope`: [`FILTER_SCOPE_SENTENCE`] for the current view with a filter
    /// active, [`WHOLE_FILE_FILTER_SENTENCE`] for the whole file with a filter active, and `None`
    /// without a filter. Decided here, beside [`Self::row_scope_sentence`], so one summary's
    /// two scope sentences come from one `PublishScope`. It changes what is shown, not what is
    /// published: [`Self::to_query`] sends no filter under either scope.
    fn filter_scope_sentence(&self, filter_active: bool) -> Option<String> {
        match self {
            Self::ViewportBbox { .. } if filter_active => Some(FILTER_SCOPE_SENTENCE.to_string()),
            Self::WholeFile if filter_active => Some(WHOLE_FILE_FILTER_SENTENCE.to_string()),
            _ => None,
        }
    }

    /// The whole-file words are today's; the current-view words are S-24, a marked P6 placeholder
    /// (the advisor's words, ADV-2026-12-07-13 items 1 and 5, not the human's).
    fn row_scope_sentence(&self) -> String {
        match self {
            Self::WholeFile => {
                "row scope: the whole file — every row the dataset contains".to_string()
            }
            Self::ViewportBbox { bbox } => format!(
                "[P6 placeholder] row scope: the map's extent when this export's summary was taken \
                 (xmin {}, ymin {}, xmax {}, ymax {}) — not the whole file",
                bbox.xmin, bbox.ymin, bbox.xmax, bbox.ymax
            ),
        }
    }
}

// -------------------------------------------------------------------------------------------
// The approval — the Save picker's accept (ADR-024's appended note)
// -------------------------------------------------------------------------------------------

/// The declared lifetime of the grant an export mints in its run (ADR-010 rule 6): the span from the
/// mint to `boundary::execute`'s second grant check, with no user wait in between. At or below the
/// kernel's `MAX_GRANT_LIFETIME` (20 minutes); it replaces the 600 s pending attempt.
pub const EXPORT_GRANT_LIFETIME: Duration = Duration::from_secs(60);

/// S-7, a P6 placeholder (ADV-2026-12-06-43 item 4, not the human's words): the Save picker's title.
pub const EXPORT_PICKER_TITLE: &str = "Name the new folder for the export";

/// **The approval is the picker's accept.** Its answer is the picked destination's final component,
/// captured when the picker answered, and **never derived from the prompt**; it is withheld (an empty
/// string, which `approval::check` refuses) when the export no longer matches the summary whose digest
/// the page returned. `confirmation_phrase` is never empty, so the kernel's own check does the refusing.
pub struct ShellPickerApproval {
    picked_phrase: String,
    summary_unchanged: bool,
}

impl ApprovalSource for ShellPickerApproval {
    fn respond(&self, _prompt: &ApprovalPrompt) -> Result<Approval, PermissionError> {
        let answer = if self.summary_unchanged {
            self.picked_phrase.clone()
        } else {
            String::new()
        };
        Ok(Approval::new(answer))
    }

    fn route(&self) -> ApprovalRoute {
        ApprovalRoute::ShellPicker
    }
}

// -------------------------------------------------------------------------------------------
// The summary — read-only, and the digest the export is held to
// -------------------------------------------------------------------------------------------

/// S-1, a P6 placeholder (ADV-2026-12-06-43 item 4, not the human's words): the plain class words.
/// The visible `[P6 placeholder] ` prefix is the mark (ADV-2026-12-10-10 item 5); every byte after it
/// is unchanged.
const PLAIN_CLASS_WORDS: &str =
    "[P6 placeholder] This writes a new folder. The app cannot undo that. You can delete \
     the folder yourself, but that does not take back copies made of it. Nothing that exists is \
     replaced, and nothing is sent anywhere.";

/// S-11, a P6 placeholder (ADV-2026-12-06-43 item 4, not the human's words): today's outcome sentence
/// without its clause on the destination, which is not known before the picker answers. **Never a row
/// or partition count**: `publish::preflight_pinless` reads no data, so none is known yet. The visible
/// `[P6 placeholder] ` prefix is the mark (ADV-2026-12-10-10 item 5); every byte after it is unchanged.
const OUTCOME_SUMMARY: &str =
    "[P6 placeholder] This will create a folder named in the Save picker, containing the \
     selected rows as one or more data partitions, the interactive viewer page, and a manifest.";

/// What an export would hold, composed by the host from facts it holds; the page renders it and
/// passes `summary_digest` back.
#[derive(serde::Serialize, Clone, Debug)]
pub struct PublishSummary {
    pub source_name: String,
    /// `None` while the dataset is unpinned: the summary never pins.
    pub source_content_hash: Option<String>,
    pub style_hash: String,
    pub grantor: String,
    pub row_scope: String,
    /// [`FILTER_SCOPE_SENTENCE`] under the current view and [`WHOLE_FILE_FILTER_SENTENCE`] under the
    /// whole file, each with a filter active; `None` without a filter.
    pub filter_scope: Option<String>,
    pub outcome_summary: String,
    pub published_columns: String,
    pub class_words: String,
    pub class_line: String,
    pub summary_digest: String,
}

#[derive(serde::Serialize, Debug)]
#[serde(tag = "status", rename_all = "kebab-case")]
pub enum SummaryOutcome {
    Summary {
        summary: PublishSummary,
    },
    /// A pin-free preflight refusal, with its typed code (`refusal_detail`).
    Refused {
        message: String,
    },
}

/// The inputs every call of the flow carries, the summary and the export alike.
pub struct ExportInputs {
    pub dataset: Arc<Dataset>,
    pub dataset_name: String,
    pub style_source: String,
    pub scope: PublishScope,
    pub filter_active: bool,
    /// From `scope`, and **never** the shell's SQL filter (see [`PublishScope::to_query`]).
    pub query: ViewportQuery,
    pub viewer: ViewerAssets,
    pub viewer_license: ViewerLicenseInput,
    pub started_at: String,
}

impl ExportInputs {
    pub fn new(
        dataset: Arc<Dataset>,
        style_source: String,
        scope: PublishScope,
        filter_active: bool,
        viewer: ViewerAssets,
        viewer_license: ViewerLicenseInput,
    ) -> Self {
        Self {
            dataset_name: dataset_name_for(&dataset),
            query: scope.to_query(),
            dataset,
            style_source,
            scope,
            filter_active,
            viewer,
            viewer_license,
            started_at: rfc3339_utc_now(),
        }
    }

    fn request(&self, destination: PathBuf) -> PublishRequest<'_> {
        PublishRequest {
            dataset: &self.dataset,
            dataset_name: &self.dataset_name,
            query: self.query.clone(),
            attributes: style_attributes(&self.style_source),
            style_source: &self.style_source,
            viewer: &self.viewer,
            viewer_license: self.viewer_license.clone(),
            license: None,
            destination,
            started_at: self.started_at.clone(),
            finished_at: &rfc3339_utc_now,
        }
    }
}

/// The destination the summary's `PublishRequest` carries: made by the host, never from the page, and
/// never read (`preflight_pinless` does not look at the destination) or created.
fn summary_destination(dataset_name: &str) -> PathBuf {
    std::env::temp_dir().join(format!("spatial-ide-export-summary-{dataset_name}"))
}

/// The digest of what the page was shown: a sha256 over the source's name, the row scope, the filter
/// flag, the columns and the style hash, each length-prefixed. **Not the source hash**: it can become
/// known between the two calls with nothing shown having changed.
fn digest_summary(
    name: &str,
    row_scope: &str,
    filter_active: bool,
    columns: &str,
    style: &str,
) -> String {
    let mut bytes = Vec::new();
    for field in [
        name,
        row_scope,
        if filter_active { "1" } else { "0" },
        columns,
        style,
    ] {
        bytes.extend_from_slice(&(field.len() as u64).to_le_bytes());
        bytes.extend_from_slice(field.as_bytes());
    }
    spatial_renderer::canonical::sha256_hex(&bytes)
}

/// Compose the summary from the inputs alone. A refusal is the pin-free preflight's own.
fn compose_summary(inputs: &ExportInputs) -> Result<PublishSummary, String> {
    let request = inputs.request(summary_destination(&inputs.dataset_name));
    let facts = publish::preflight_pinless(&request).map_err(|e| e.refusal_detail())?;
    let row_scope = inputs.scope.row_scope_sentence();
    let published_columns = compose_published_columns(&request.attributes);
    let digest = digest_summary(
        &inputs.dataset_name,
        &row_scope,
        inputs.filter_active,
        &published_columns,
        &facts.style_hash,
    );
    let principal = Principal::from_environment();
    Ok(PublishSummary {
        source_name: inputs.dataset_name.clone(),
        source_content_hash: inputs
            .dataset
            .content_pin()
            .map(|p| format!("sha256:{}", p.hash())),
        style_hash: facts.style_hash,
        grantor: format!("{} {}", principal.kind.as_str(), principal.id),
        filter_scope: inputs.scope.filter_scope_sentence(inputs.filter_active),
        row_scope,
        outcome_summary: OUTCOME_SUMMARY.to_string(),
        published_columns,
        class_words: PLAIN_CLASS_WORDS.to_string(),
        class_line: format!(
            "{} — class {} — {}",
            publish::OPERATION,
            OPERATION_CLASS,
            REVERSIBILITY_CLASS
        ),
        summary_digest: digest,
    })
}

/// **Read-only (H-a):** takes no `GrantSet`, no pin, no audit log and writes no file.
pub fn summary(inputs: &ExportInputs) -> SummaryOutcome {
    match compose_summary(inputs) {
        Ok(summary) => SummaryOutcome::Summary { summary },
        Err(message) => SummaryOutcome::Refused { message },
    }
}

// -------------------------------------------------------------------------------------------
// The export
// -------------------------------------------------------------------------------------------

#[derive(serde::Serialize, Debug)]
#[serde(tag = "status", rename_all = "kebab-case")]
pub enum ExportOutcome {
    Success {
        bundle_path: String,
        audit_path: String,
        rows: u64,
        partitions: usize,
        total_bytes: u64,
        manifest_bytes: usize,
        style_hash: String,
        operation_digest: String,
        build_millis: f64,
        grantor: String,
        source_content_hash: String,
    },
    /// The publish **succeeded** and a bundle exists, but its outcome record could not be written
    /// (`BoundaryError::OutcomeNotAudited`): an unaudited class-3 side effect is not a success.
    SucceededUnaudited { bundle_path: String, detail: String },
    /// A typed refusal's text; a publish refusal keeps its code (`refusal_detail`).
    Refused { message: String },
    /// The picker was dismissed. **Not an error**: nothing was attempted.
    PickerCancelled,
    /// Cancelled during the pin phase. **Not an error**: nothing was written (ADR-006).
    Cancelled,
    /// The picked name exists: refused before any grant or audit record (S-6).
    NameTaken,
    /// Another export of this dataset is running (S-18).
    ExportRunning,
    /// The export no longer matches the summary whose digest the page returned (S-8).
    SummaryChanged,
    /// Equal digests, refused all the same: the picked name begins or ends with white space, which
    /// `approval::check`'s trim never matches (gap D-6, S-23).
    NameRefused,
}

/// `\\?\C:\x` as `C:\x`, `\\?\UNC\srv\share` as `\\srv\share`, any other path unchanged. For every path
/// the page is shown; the resolved path the grant, the check and the audit record use is not changed.
fn display_path(path: &std::path::Path) -> String {
    let shown = path.display().to_string();
    match shown.strip_prefix(r"\\?\") {
        Some(unc) if unc.starts_with(r"UNC\") => format!(r"\\{}", &unc[4..]),
        Some(disk) if disk.as_bytes().get(1) == Some(&b':') => disk.to_string(),
        _ => shown,
    }
}

/// **The one inner function both `binding_publish_export` and its debug seam call (§8 item 4):**
/// `picked` is the Save picker's answer, and everything after it is here.
///
/// 1. `None` is `PickerCancelled`: no grant, no audit line, no file.
/// 2. The destination is resolved; a taken name is `NameTaken`, before any grant or audit record. The
///    name is looked for at the resolved path and at the picked one, each by a call that does not
///    follow a link (a link whose target is gone holds its name): the resolved path has the
///    verbatim prefix on Windows, which does not read a name such as `parcels.` as `parcels`, and the
///    kernel's own check looks at the resolved path in its ordinary spelling.
/// 3. The summary is recomposed from this call's inputs and its digest compared with `summary_digest`;
///    a mismatch refuses nothing here, the approval below withholds its answer.
/// 4. The pin (cancellable, reporting through `on_pin_progress`), then `preflight`.
/// 5. The grant, minted from facts the host holds and scoped `DestinationScope::exact` to the
///    destination step 2 resolved, for [`EXPORT_GRANT_LIFETIME`]. If that path leads to another
///    folder by now, no grant is minted.
/// 6. A fresh audit log (F-9), then one critical section that finds this export's grant, copies it
///    into a call-local set and removes it from the shared one. `boundary::execute` runs with a
///    [`ShellPickerApproval`] and reads that call-local set only: with no grant found it is empty,
///    and the boundary refuses at its grant step with its intent and outcome records. The shared set
///    is never handed to the boundary. A refused approval is `SummaryChanged`, or `NameRefused` when the
///    digests were equal; the boundary's other refusals, an empty set's among them, are `Refused`.
///
/// `publish_unguarded` is never referenced (`tests/sole_caller_scan.rs` asserts it crate-wide).
pub fn export_with_progress(
    grants: &Mutex<GrantSet>,
    inputs: &ExportInputs,
    summary_digest: &str,
    picked: Option<PathBuf>,
    cancel: &CancelToken,
    on_pin_progress: Option<&mut dyn FnMut(u64, u64)>,
    progress: Option<&dyn publish::PublishProgress>,
) -> ExportOutcome {
    let Some(picked) = picked else {
        return ExportOutcome::PickerCancelled;
    };
    let refused = |message: String| ExportOutcome::Refused { message };
    let resolved = match permission::grant::resolve_destination(&picked) {
        Ok(d) => d,
        Err(e) => return refused(e.to_string()),
    };
    if resolved.symlink_metadata().is_ok() || picked.symlink_metadata().is_ok() {
        return ExportOutcome::NameTaken;
    }
    let unchanged = match compose_summary(inputs) {
        Ok(summary) => summary.summary_digest == summary_digest,
        Err(message) => return refused(message),
    };
    match ensure_pinned_with_progress(&inputs.dataset, cancel, on_pin_progress) {
        EnsurePinnedOutcome::Ok => {}
        EnsurePinnedOutcome::Cancelled => return ExportOutcome::Cancelled,
        EnsurePinnedOutcome::Failed(message) => return refused(message),
    }
    let request = inputs.request(picked);
    let pre = match publish::preflight(&request) {
        Ok(p) => p,
        Err(e) => return refused(e.refusal_detail()),
    };

    // The grant's facts are the dataset's own `ContentPin` (read off `pre`) and the destination step 2
    // resolved, never the request's (F-5); `dataset_name` is the one member taken from the request.
    let principal = Principal::from_environment();
    let facts = permission::grant::OperationFacts {
        operation: OperationKind::Publish,
        dataset_name: inputs.dataset_name.clone(),
        content_hash: pre.source_content_hash(),
        destination: resolved.clone(),
    };
    let source = SourceScope {
        dataset_name: facts.dataset_name.clone(),
        content_hash: facts.content_hash.clone(),
    };
    let minted = DestinationScope::exact(&resolved).and_then(|destination| {
        // Where the path leads now: a grant is built only if that is the destination step 2 resolved.
        if destination != DestinationScope::Exact(resolved.clone()) {
            return Ok(None);
        }
        PublishGrant::new(
            OperationKind::Publish,
            source,
            destination,
            principal.clone(),
            EXPORT_GRANT_LIFETIME,
        )
        .map(Some)
    });
    let grant = match minted {
        Ok(g) => g,
        Err(e) => return refused(e.to_string()),
    };
    {
        let mut held = grants.lock().unwrap_or_else(|e| e.into_inner());
        // The set lives for the whole app session: without pruning, every export only grows it.
        held.prune_expired(Instant::now());
        // No grant is built for another folder, so no call puts one in the shared set or leaves one behind.
        if let Some(grant) = grant {
            if let Err(e) = held.add(grant) {
                return refused(e.to_string());
            }
        }
    }
    let consume_grant = || {
        grants
            .lock()
            .unwrap_or_else(|e| e.into_inner())
            .remove_matching(&facts);
    };

    let audit = match AuditLog::open_for(&resolved) {
        Ok(a) => a,
        Err(e) => {
            consume_grant();
            return refused(e.to_string());
        }
    };
    let approval = ShellPickerApproval {
        picked_phrase: boundary::confirmation_phrase(&resolved),
        summary_unchanged: unchanged,
    };

    // **The shared mutex is not held while `publish_prepared` runs** (invariant I2). One critical
    // section finds this export's grant, copies it into a call-local set and removes it from the
    // shared one; `boundary::execute` reads that call-local set only and never the shared one. If no
    // grant is found the call-local set is empty, and the boundary refuses at its step 4 with its
    // intent and outcome records. That happens when the path led to another folder at the mint than at
    // the picker, so that no grant was minted, when the grant has expired by now, or when another
    // export with the same facts has removed it. In each case the export lands nowhere.
    let mut local = GrantSet::new();
    {
        let mut shared = grants.lock().unwrap_or_else(|e| e.into_inner());
        if let Some(found) = shared.find(&facts, Instant::now()).ok().cloned() {
            let _ = local.add(found);
        }
        shared.remove_matching(&facts);
    }
    let attempt = PublishAttempt {
        request: &request,
        grants: &local,
        approval: &approval,
        principal: &principal,
        audit: &audit,
        clock: &rfc3339_utc_now,
    };
    let result = boundary::execute(&attempt, cancel, progress);

    let audit_path = display_path(audit.path());
    match result {
        Ok(outcome) => ExportOutcome::Success {
            bundle_path: display_path(&outcome.bundle_path),
            audit_path,
            rows: outcome.rows,
            partitions: outcome.partitions,
            total_bytes: outcome.total_bytes,
            manifest_bytes: outcome.manifest_bytes,
            style_hash: outcome.style_hash,
            operation_digest: outcome.operation_digest,
            build_millis: outcome.build_millis,
            grantor: format!("{} {}", principal.kind.as_str(), principal.id),
            source_content_hash: facts.content_hash.clone(),
        },
        Err(BoundaryError::OutcomeNotAudited {
            outcome, detail, ..
        }) => ExportOutcome::SucceededUnaudited {
            bundle_path: display_path(&outcome.bundle_path),
            detail: format!("{audit_path}: {detail}"),
        },
        // The host never shows the kernel's text for this refusal: it speaks of a typed phrase.
        Err(BoundaryError::Permission(PermissionError::ApprovalRefused { .. })) => {
            if unchanged {
                ExportOutcome::NameRefused
            } else {
                ExportOutcome::SummaryChanged
            }
        }
        Err(BoundaryError::Publish(e)) => refused(e.refusal_detail()),
        Err(e) => refused(e.to_string()),
    }
}

/// The one session-log line of an export that did not run because its page ended (fixed words: no
/// path, name, handle, key or number).
const PAGE_ENDED_BEFORE_PICKER_LINE: &str =
    "an export did not run: its page ended before its Save picker answered";

/// What both export commands do once the picker has answered: register one [`CancelToken`] under the
/// host-made `key` (only if absent), run [`export_with_progress`] on `spawn_blocking` and return its
/// outcome. A second export under a running key runs nothing, replaces nothing and answers
/// [`ExportOutcome::ExportRunning`]. Every progress event, pin phase and publish phases alike, carries
/// `key`.
///
/// `page_current` answers whether the page that began the export is still the current page. It is
/// called first inside the registered body, before `export_with_progress`: when it answers `false`,
/// `log` writes the one fixed line at level `info` and the export answers [`ExportOutcome::Cancelled`]
/// with no name check, pin, grant, audit record, write or destination. A page end that lands before
/// the call is seen by it; one that lands after finds the token registered and cancels it.
#[allow(clippy::too_many_arguments)]
pub async fn run_export<E, C, L>(
    running: Arc<RunningPublishes>,
    grants: Arc<Mutex<GrantSet>>,
    key: String,
    inputs: ExportInputs,
    summary_digest: String,
    picked: Option<PathBuf>,
    page_current: C,
    log: L,
    emit: E,
) -> Result<ExportOutcome, String>
where
    E: Fn(PublishProgressEvent) + Send + Sync + 'static,
    C: FnOnce() -> bool + Send + 'static,
    L: FnOnce(&'static str, &'static str) + Send + 'static,
{
    let emit = Arc::new(emit);
    let (pin_emit, pin_key, mut last_emitted) = (emit.clone(), key.clone(), 0u64);
    let mut on_pin_progress = move |bytes_done: u64, bytes_total: u64| {
        if !pin_progress_should_emit(bytes_done, bytes_total, last_emitted) {
            return;
        }
        last_emitted = bytes_done;
        (*pin_emit)(PublishProgressEvent {
            attempt_id: pin_key.clone(),
            phase: PIN_PHASE_LABEL,
            bytes_done: Some(bytes_done),
            bytes_total: Some(bytes_total),
        });
    };
    let progress = EventProgress::new(key.clone(), move |event| (*emit)(event));
    let result = run_exclusive(&running, &key, |cancel| async move {
        // The first thing the body does, after the registration and before any work: an export runs
        // only for the page that asked for it (G3 Amendment 13; ADV-2026-12-12-02).
        if !page_current() {
            log("info", PAGE_ENDED_BEFORE_PICKER_LINE);
            return Ok(ExportOutcome::Cancelled);
        }
        tokio::task::spawn_blocking(move || {
            export_with_progress(
                &grants,
                &inputs,
                &summary_digest,
                picked,
                &cancel,
                Some(&mut on_pin_progress),
                Some(&progress),
            )
        })
        .await
    })
    .await;
    match result {
        None => Ok(ExportOutcome::ExportRunning),
        Some(joined) => joined.map_err(|e| format!("the export panicked: {e}")),
    }
}

// -------------------------------------------------------------------------------------------
// Progress + cancel (P2, `NEXT-CUT.md` item 3) — a Tauri event during `export_with_progress`,
// and a registry the JS Cancel-publish control can reach mid-run.
// -------------------------------------------------------------------------------------------

/// The Tauri event `export_with_progress` emits, once per phase transition
/// (`spatial_kernel::publish::PublishPhase::as_str()` verbatim — never a percentage or ETA,
/// `NEXT-CUT.md` P2 item 3: "phases only, no percentages beyond what PublishProgress carries").
/// JS listens via `@tauri-apps/api/event`'s `listen(PUBLISH_PROGRESS_EVENT, ...)`
/// (`src/publish/client.ts`).
pub const PUBLISH_PROGRESS_EVENT: &str = "publish://progress";

#[derive(serde::Serialize, Clone, Debug)]
pub struct PublishProgressEvent {
    /// The host-made [`prepare_cancel_key`] for every event of an export, pin phase and publish phases
    /// alike: the SAME lookup string `binding_publish_cancel` is called with to reach the run's
    /// `CancelToken`. The field keeps its old name, `attempt_id`, because no attempt is minted any more.
    pub attempt_id: String,
    pub phase: &'static str,
    /// Bytes hashed so far / the source's total length — present ONLY for the pin phase
    /// ([`PIN_PHASE_LABEL`]); every kernel [`publish::PublishPhase`] event still crosses phase-only,
    /// `None` on both fields, exactly as before this piece. **A fraction of bytes read, never a
    /// rate or an ETA** — ADR-018: no timing claim is derived from these two numbers anywhere in
    /// this tree, here or in the frontend that renders them.
    pub bytes_done: Option<u64>,
    pub bytes_total: Option<u64>,
}

/// A [`publish::PublishProgress`] that emits [`PUBLISH_PROGRESS_EVENT`] through a caller-supplied
/// sink — generic over a plain closure, not `tauri::AppHandle` directly, so this stays testable
/// without a live Tauri app (this module's own "testable without a webview" discipline, top doc
/// comment). Every default method (`partition_written` aside, which has none) is left at its
/// no-op default: phases only, nothing else crosses.
pub struct EventProgress<F: Fn(PublishProgressEvent) + Send + Sync> {
    attempt_id: String,
    emit: F,
}

impl<F: Fn(PublishProgressEvent) + Send + Sync> EventProgress<F> {
    pub fn new(attempt_id: String, emit: F) -> Self {
        Self { attempt_id, emit }
    }
}

impl<F: Fn(PublishProgressEvent) + Send + Sync> publish::PublishProgress for EventProgress<F> {
    fn phase(&self, phase: publish::PublishPhase) {
        (self.emit)(PublishProgressEvent {
            attempt_id: self.attempt_id.clone(),
            phase: phase.as_str(),
            bytes_done: None,
            bytes_total: None,
        });
    }
    fn partition_written(&self, _index: usize, _rows: usize, _bytes: u64) {}
}

/// The pin phase's own phase label, crossing through the SAME [`PUBLISH_PROGRESS_EVENT`] channel
/// every kernel [`publish::PublishPhase`] does (RELEASE-0.1 item 10).
///
/// **A shell-local string constant, deliberately NOT a new kernel `PublishPhase` variant.** That
/// enum types phases INSIDE `kernel::publish::run_inner`'s own streaming operation, reachable only
/// from `export_with_progress`/`boundary::execute` — the pin phase runs entirely in THIS crate,
/// before `boundary::execute` is ever called, so a kernel enum variant would
/// misrepresent where the phase actually happens. Spelled in the same kebab-case style
/// `PublishPhase::as_str()` uses, so the wire carries one consistent phase vocabulary even though
/// the two halves are typed in different crates.
pub const PIN_PHASE_LABEL: &str = "pinning-source";

/// How much of the source must be read between two pin-phase events that actually cross to the
/// webview — [`pin_progress_should_emit`]'s own step.
///
/// 64 MiB against `spatial_engine::index::content_hash_observed`'s own 1 MiB read buffer: one event
/// per 64 buffers instead of one per buffer.
pub const PIN_PROGRESS_EMIT_INTERVAL_BYTES: u64 = 64 << 20;

/// Whether a `(bytes_done, bytes_total)` observation from the pin's own hash loop may be emitted to
/// the webview — **MF2, this batch's reviewer gate**.
///
/// `content_hash_observed` calls its `on_progress` sink once per 1 MiB buffer, so
/// the pin's emitter previously put one Tauri event on the webview per MiB read —
/// thousands of them, each a `setState` and a re-render, for a source at `docs/07`'s own hero-slice
/// scale (the exact count for that fixture is arithmetic, not a measurement, and the test below
/// carries it). This is the host-side gate that bounds it: **at most one event per
/// [`PIN_PROGRESS_EMIT_INTERVAL_BYTES`] read, plus the first observation and the final one,
/// always.**
///
/// It is a BOUND on how many events cross, not a claim about anything — nothing in this tree has
/// measured what those events cost, and this function's existence asserts nothing about it. The
/// shape is `frontends/shell/src/canvas/coalesceOncePerFrame.ts`'s (the style-panel cut's own S5
/// fix, recorded there), moved to the producing side: the events are never generated rather than
/// generated and then thrown away in JS.
///
/// `last_emitted` is the `bytes_done` of the most recently emitted observation, `0` before any —
/// unambiguously "none yet", since `content_hash_observed` adds the chunk length to its running
/// total BEFORE calling the sink and breaks out on a zero-length read (`engine/src/index.rs`), so
/// no observation ever carries `bytes_done == 0`.
///
/// **Two observations always cross, on top of the step rule** (the reviewer's re-review of this
/// batch, both one-line cases):
///
/// 1. **The first**, whatever the step arithmetic says (`last_emitted == 0`). The panel's Cancel
///    control is rendered only once a pin-phase event has arrived — `PublishPanel.tsx`'s
///    `cancelControlVisible`, whose criterion is `state.phase !== null` — so without this case the
///    operator has no Cancel at all until 64 MiB have been read, on a source that may be far larger.
///    The first chunk puts the control up; every later one is governed by the step.
/// 2. **The final one** — the observation that makes the readout end at `total / total` rather than
///    stopping short at whatever multiple of the interval came last; a UI that never shows a
///    completed count is a worse lie than a coarse one. Guarded by `last_emitted < bytes_total`, so
///    a source that GREW past the total read at open time (`content_hash_observed` measures the
///    length once, via `File::metadata`, and never re-measures) crosses this branch exactly once
///    rather than on every chunk that follows — after the first crossing the step rule alone
///    governs the tail, and the bound holds for a growing source too.
///
/// A `bytes_total` of `0` (metadata unreadable — `content_hash_observed` falls back to `0` there)
/// has no meaningful "final" observation to recognize, so case 2 never fires for it; case 1 and the
/// step rule govern, and the bound still holds.
pub fn pin_progress_should_emit(bytes_done: u64, bytes_total: u64, last_emitted: u64) -> bool {
    if last_emitted == 0 {
        return true;
    }
    if bytes_total > 0 && bytes_done >= bytes_total && last_emitted < bytes_total {
        return true;
    }
    bytes_done.saturating_sub(last_emitted) >= PIN_PROGRESS_EMIT_INTERVAL_BYTES
}

/// The prefix [`prepare_cancel_key`] builds its output from — pulled out as its own constant so
/// `PublishPanel.test.ts` can pin the frontend's own copy equal to this one by reading this file's
/// source text, the same discipline `FILTER_SCOPE_SENTENCE` already established for the filter-scope
/// sentence.
pub const PREPARE_CANCEL_KEY_PREFIX: &str = "prepare:";

/// The [`RunningPublishes`] lookup key of an export's `CancelToken`, made by the host from
/// `dataset_handle`, a fact the page already holds. The page's Cancel computes the SAME key, so the
/// export command takes no key and mints no id; `binding_publish_cancel` takes any lookup string and
/// reaches whatever [`RunningPublishes`] holds under it. Every key this function produces carries the
/// `PREPARE_CANCEL_KEY_PREFIX` prefix. Never a bearer credential.
pub fn prepare_cancel_key(dataset_handle: &str) -> String {
    format!("{PREPARE_CANCEL_KEY_PREFIX}{dataset_handle}")
}

/// The registry `binding_publish_cancel` reaches into — a running export's own [`CancelToken`], keyed
/// by [`prepare_cancel_key`], held WHILE it runs.
///
/// An export key is registered by [`run_exclusive`] only if it is absent and removed only by the call
/// that inserted it, so a second export of the same dataset can neither replace nor remove the
/// running token. The entry count is also published on a `watch` channel, updated under the same
/// mutex as every change, so [`Self::wait_idle`] loses no wakeup in any order.
pub struct RunningPublishes {
    inner: Mutex<HashMap<String, CancelToken>>,
    count: watch::Sender<usize>,
    drain_begun: AtomicBool,
}

impl Default for RunningPublishes {
    fn default() -> Self {
        Self {
            inner: Mutex::new(HashMap::new()),
            count: watch::channel(0).0,
            drain_begun: AtomicBool::new(false),
        }
    }
}

/// The declared ceiling on the wall time between `prevent_exit` and `app.exit` when the last window
/// closes with a publish registered (the 2026-10-03 exit-drain ruling: 30 s; ADR-010 rule 6). A
/// declared ceiling, not a measured bound: it does not bound the publish's own quiescence
/// (ADR-018 §2), only how long the process waits for it.
pub const EXIT_DRAIN_CEILING: Duration = Duration::from_secs(30);

/// What [`RunningPublishes::on_exit_requested`] tells the event callback to do.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum ExitAction {
    Proceed,
    /// Every registered token was cancelled; the caller prevents the exit, waits on
    /// [`RunningPublishes::wait_idle`] and then exits.
    PreventAndDrain,
}

/// How [`RunningPublishes::wait_idle`] ended. Only tests read it: the product caller in `lib.rs`
/// discards the value and exits either way.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum DrainOutcome {
    Drained,
    TimedOut,
}

impl RunningPublishes {
    pub fn new() -> Self {
        Self::default()
    }

    /// Registers `token` only if the key is absent; `false` leaves the registered token untouched.
    /// The check and the insert are one critical section.
    pub fn try_insert(&self, attempt_id: String, token: CancelToken) -> bool {
        let mut g = self.inner.lock().unwrap_or_else(|e| e.into_inner());
        if g.contains_key(&attempt_id) {
            return false;
        }
        g.insert(attempt_id, token);
        self.count.send_replace(g.len());
        true
    }

    pub fn remove(&self, attempt_id: &str) {
        let mut g = self.inner.lock().unwrap_or_else(|e| e.into_inner());
        g.remove(attempt_id);
        self.count.send_replace(g.len());
    }

    /// `true` iff a running publish was found and cancelled. A miss (already finished, or an
    /// `attempt_id` this registry never held) is not an error — "nothing to act on".
    pub fn cancel(&self, attempt_id: &str) -> bool {
        let g = self.inner.lock().unwrap_or_else(|e| e.into_inner());
        match g.get(attempt_id) {
            Some(token) => {
                token.cancel();
                true
            }
            None => false,
        }
    }

    /// Cancels every registered token; returns how many were registered.
    pub fn cancel_all(&self) -> usize {
        let g = self.inner.lock().unwrap_or_else(|e| e.into_inner());
        g.values().for_each(CancelToken::cancel);
        g.len()
    }

    /// Resolves once the registry is empty, or at `ceiling`. Reads the count through the `watch`
    /// channel, so it returns at once on an already-empty registry and wakes on the last removal.
    pub async fn wait_idle(&self, ceiling: Duration) -> DrainOutcome {
        let mut rx = self.count.subscribe();
        let idle = tokio::time::timeout(ceiling, rx.wait_for(|n| *n == 0)).await;
        if idle.is_ok_and(|r| r.is_ok()) {
            DrainOutcome::Drained
        } else {
            DrainOutcome::TimedOut
        }
    }

    /// The last window closed. `Proceed` when nothing is registered or a drain has already begun;
    /// otherwise cancels every registered token, records that a drain has begun and answers
    /// `PreventAndDrain` — once per process. While a drain is in progress the drain's own exit is
    /// the only permitted caller of an exit: a second exit request answers `Proceed` and goes
    /// through.
    pub fn on_exit_requested(&self) -> ExitAction {
        let nothing_running = self
            .inner
            .lock()
            .unwrap_or_else(|e| e.into_inner())
            .is_empty();
        if nothing_running || self.drain_begun.swap(true, Ordering::SeqCst) {
            return ExitAction::Proceed;
        }
        self.cancel_all();
        ExitAction::PreventAndDrain
    }

    #[cfg(test)]
    fn len(&self) -> usize {
        self.inner.lock().unwrap_or_else(|e| e.into_inner()).len()
    }
}

/// Register a fresh [`CancelToken`] under `key` only if the key is absent, run `body` with it and
/// remove the key this call inserted. `None` — the key is registered by a running call — runs
/// nothing and removes nothing: the running token stays the one `binding_publish_cancel` reaches.
///
/// A second export of the same dataset under a running key answers `ExportRunning`; refusing here
/// leaves the page's Cancel, addressed by the same key, pointing at the run that exists. The check and
/// the insert are one critical section ([`RunningPublishes::try_insert`]).
pub async fn run_exclusive<T, Fut>(
    running: &RunningPublishes,
    key: &str,
    body: impl FnOnce(CancelToken) -> Fut,
) -> Option<T>
where
    Fut: std::future::Future<Output = T>,
{
    let cancel = CancelToken::new();
    if !running.try_insert(key.to_string(), cancel.clone()) {
        return None;
    }
    let out = body(cancel).await;
    running.remove(key);
    Some(out)
}

// -------------------------------------------------------------------------------------------
// The viewer, the dataset name and the style's own attributes — small host-side helpers
// -------------------------------------------------------------------------------------------

/// The columns this publish must include so the style it carries can bind to something.
///
/// **Not attribute-projection UI** (`NEXT-CUT.md`'s non-goal): nothing here is chosen by an
/// operator, and there is no selection surface — it is a derivation from the style document
/// already in hand, done so the operation can succeed rather than so a user can pick columns.
/// Its absence would be worse than absent: `preflight` publishes `attributes: Vec::new()`
/// unconditionally otherwise, so *every* style using a `match` (not merely some) would refuse with
/// `StyleError::MatchColumnNotPublished` — a silent, universal breakage of the feature this seam
/// exists to expose, not a missing convenience.
///
/// A style that fails to parse here returns no attributes rather than surfacing an error: this is
/// a best-effort deriver, not a second style parser, and `publish::preflight` re-parses and
/// re-validates the same document immediately afterward — its refusal is the real one.
fn style_attributes(style_source: &str) -> Vec<String> {
    match spatial_renderer::style::parse(style_source) {
        Ok(doc) => doc
            .match_column()
            .map(|c| vec![c.to_string()])
            .unwrap_or_default(),
        Err(_) => Vec::new(),
    }
}

/// **A real gap this piece found by writing `frontends/shell/e2e/publish.mjs`, not by inspection —
/// every publish attempt through this shell's own UI refused `SourceNotPinned` before this fix,
/// because nothing on this crate's own admission or publish path ever called
/// [`Dataset::pin_content`].** `publish::preflight`'s `SourceNotPinned` refusal exists *because*
/// pinning is a caller responsibility by design (`kernel/src/bin/publish-bundle.rs::main` pins
/// explicitly, itself, before building its own `PublishRequest` — the CLI's own established
/// pattern, not something `preflight` does on a caller's behalf) — P1/P2/P3's own unit tests never
/// caught this because their shared `fixture()` helper pins the dataset itself before the export
/// runs, which the real export command never did.
///
/// Pins **once, idempotently**: a dataset [`Dataset::content_pin`] already holds is left alone —
/// hashing is real, uncached-per-call IO/CPU work (`ContentPin::take` reads the whole file), so a
/// caller across several publish attempts on the same admitted dataset pays this cost once, not
/// once per attempt.
///
/// **The gap this doc comment used to name as owed is CLOSED, RELEASE-0.1 item 10 (DECISIONS-PENDING
/// entry 7's ruled pre-fix).** This function is now a thin wrapper over
/// [`ensure_pinned_with_progress`] with `on_progress: None`, kept for callers (and this module's own
/// older tests) that do not need the pin-progress sink; the export command's [`export_with_progress`]
/// calls [`ensure_pinned_with_progress`] with a real cancel token — registered in [`RunningPublishes`]
/// under [`prepare_cancel_key`] BEFORE the blocking call starts — and a real progress sink that emits
/// [`PUBLISH_PROGRESS_EVENT`] with [`PIN_PHASE_LABEL`] and the bytes-hashed fraction. A Cancel during
/// "Preparing…" reaches this phase and aborts it with a typed [`ExportOutcome::Cancelled`] rather than
/// running to completion unreachably. `docs/01` principle
/// 7's progress/cancel clause is met for the pin phase now, including at `docs/07`'s hero-slice
/// scale (5 GB); see this crate's `frontends/shell/MANUAL-WALKTHROUGH.md` Part M, row M10, for the
/// operator-facing record of what changed.
///
/// **The record elsewhere still says otherwise, and that is the human's to correct, not this
/// crate's**: ADR-024's Consequences list still records this gap as open as of its acceptance —
/// quoting the sentence this doc comment used to carry — and an accepted ADR is append-only, so an
/// appended dated note is queued rather than written here (DECISIONS-PENDING entry 63).
///
/// No production call site remains in this crate ([`export_with_progress`] calls
/// [`ensure_pinned_with_progress`] itself) — this function's only remaining caller is this module's
/// own test suite (`#[allow(dead_code)]` below is that, disclosed).
#[allow(dead_code)]
pub fn ensure_pinned(dataset: &Dataset, cancel: &CancelToken) -> Result<(), String> {
    match ensure_pinned_with_progress(dataset, cancel, None) {
        EnsurePinnedOutcome::Ok => Ok(()),
        EnsurePinnedOutcome::Cancelled => Err(EngineError::Cancelled.to_string()),
        EnsurePinnedOutcome::Failed(message) => Err(message),
    }
}

/// The pin phase's own typed outcome — distinguishes "the operator cancelled" from "hashing
/// failed" so [`export_with_progress`] can report the former as [`ExportOutcome::Cancelled`]
/// rather than folding it into a plain refusal message (RELEASE-0.1 item 10).
pub enum EnsurePinnedOutcome {
    /// Already pinned, or pinned successfully just now.
    Ok,
    /// The operator cancelled during "Preparing…". **ADR-006: the pin is not a side effect** —
    /// hashing reads the source, it writes nothing, so a cancelled pin leaves nothing behind to
    /// undo or clean up; the dataset's own [`Dataset::content_pin`] stays exactly what it was
    /// before this call (`None`, for the case this piece's own tests exercise).
    Cancelled,
    Failed(String),
}

/// As [`ensure_pinned`], reporting bytes hashed / total through `on_progress` as the hash proceeds
/// and returning a typed [`EnsurePinnedOutcome`] instead of folding cancellation into a plain
/// string error.
pub fn ensure_pinned_with_progress(
    dataset: &Dataset,
    cancel: &CancelToken,
    on_progress: Option<&mut dyn FnMut(u64, u64)>,
) -> EnsurePinnedOutcome {
    if dataset.content_pin().is_some() {
        return EnsurePinnedOutcome::Ok;
    }
    match dataset.pin_content_observed(cancel, on_progress) {
        Ok(_) => EnsurePinnedOutcome::Ok,
        Err(EngineError::Cancelled) => EnsurePinnedOutcome::Cancelled,
        // The typed code travels with the prose (SKP-V0's typed-refusal bullet): `publish.engine`.
        Err(e) => EnsurePinnedOutcome::Failed(publish::PublishError::from(e).refusal_detail()),
    }
}

/// Derive a manifest-safe dataset name from the dataset's own source file. The shell's
/// `DatasetHandle` is an opaque `ds_<hex>` token (`protocol/skp/src/v0/handles.rs`), not a name a
/// human would recognize in a published manifest.
///
/// Non `[A-Za-z0-9._-]` characters become `-`; `dataset_logical_uri`
/// (`kernel/src/publish/mod.rs`) stays the real authority — this is a courtesy, not a second
/// validator, and a case it does not anticipate surfaces as the legitimate typed refusal
/// `PublishError::DatasetNameRejected`.
pub fn dataset_name_for(ds: &Dataset) -> String {
    let stem = ds
        .path()
        .file_stem()
        .and_then(|s| s.to_str())
        .unwrap_or("dataset");
    let sanitized: String = stem
        .chars()
        .map(|c| {
            if c.is_ascii_alphanumeric() || c == '-' || c == '_' || c == '.' {
                c
            } else {
                '-'
            }
        })
        .collect();
    if sanitized.is_empty() {
        "dataset".to_string()
    } else {
        sanitized
    }
}

/// The reference bundle viewer this repository ships (`renderer/bundle-viewer/dist`) and the
/// distributed-code declaration ADR-009 item 7 requires for it.
///
/// **Resolved from the packaged resource directory FIRST, the dev-tree checkout path as a
/// fallback — RELEASE-0.1 item 3 closes the packaged-build gap this doc comment used to record as
/// owed, dated 2026-09-07.** `tauri.conf.json`'s `bundle.resources` now maps
/// `renderer/bundle-viewer/dist` onto a `bundle-viewer/` resource directory the packaged app
/// carries beside its executable, so a `tauri build` artifact can serve it. The order keys only on
/// what the caller passes, not on how the app was built: `bundle-viewer/` under the resource
/// directory the caller passes is tried first, and the dev-tree path when that is not a directory
/// or no resource directory is passed. Every candidate tried is named in the refusal when none
/// holds.
///
/// **The `dist/*` resource glob is FLAT, not recursive** (release-cut fix batch nit): it copies
/// `dist/`'s immediate files (`index.html`, `app.js`, `NOTICE.txt` today) into `bundle-viewer/`,
/// never a `dist/**` glob. Correct while the viewer's own build emits no subdirectory; if that ever
/// changes (a future asset folder, say), the resource mapping and this resolution both need
/// revisiting together, not assumed to still work.
///
/// **Takes an already-resolved resource directory, not a `tauri::AppHandle`**, on this module's own
/// established discipline (`EventProgress`'s doc comment, above: "generic over a plain closure, not
/// `tauri::AppHandle` directly, so this stays testable without a live Tauri app") — the caller
/// (`commands.rs`) already holds an `AppHandle` and reads `app.path().resource_dir()` once, before
/// calling in; [`resolve_viewer_dir`] is the pure function the fallback ORDER is unit-tested
/// against, with no `AppHandle` and no filesystem I/O in the test at all.
pub fn bundled_viewer(
    resource_dir: Option<&std::path::Path>,
) -> Result<(ViewerAssets, ViewerLicenseInput), String> {
    let (_label, dir) = resolve_viewer_dir(resource_dir, |p| p.is_dir())?;
    let viewer = ViewerAssets::from_dir(&dir).map_err(|e| {
        format!(
            "the reference bundle viewer directory {} exists but could not be read ({e}) — run \
             `npm run build` in renderer/bundle-viewer again",
            dir.display()
        )
    })?;
    let record = read_build_record(&dir, resource_dir.is_some())?;
    Ok((viewer.with_build_record(record), bundled_viewer_license()))
}

/// The file `scripts/scan-dist.mjs` writes and `tauri.conf.json` ships beside the viewer directory.
const VIEWER_BUILD_RECORD: &str = "viewer-asset-hashes.json";

/// The viewer build's record, in the viewer directory's parent: the resource directory when one
/// resolved (a packaged build, or on Windows a `tauri dev` run's cargo output directory),
/// `renderer/bundle-viewer` when the dev-tree path was taken. A file that is missing, unreadable,
/// not JSON, of a `version` other than 1 or with a member beyond `version` and `assets` stops the
/// publish.
fn read_build_record(
    dir: &std::path::Path,
    packaged: bool,
) -> Result<std::collections::BTreeMap<String, String>, String> {
    #[derive(serde::Deserialize)]
    #[serde(deny_unknown_fields)]
    struct Record {
        version: u32,
        assets: std::collections::BTreeMap<String, String>,
    }
    let path = dir.parent().unwrap_or(dir).join(VIEWER_BUILD_RECORD);
    std::fs::read_to_string(&path)
        .map_err(|e| e.to_string())
        .and_then(|text| serde_json::from_str::<Record>(&text).map_err(|e| e.to_string()))
        .and_then(|r| match r.version {
            1 => Ok(r.assets),
            v => Err(format!("version {v} is not 1")),
        })
        .map_err(|detail| {
            let remedy = if packaged {
                "the viewer resources are missing from the installed application — reinstall Spatial IDE, \
                 or the install is incomplete"
            } else {
                "run `npm run build` in renderer/bundle-viewer first"
            };
            format!(
                "[P6 placeholder] the reference bundle viewer's build record could not be read at {} \
                 ({detail}) — {remedy}",
                path.display()
            )
        })
}

/// The dev-tree checkout path: `CARGO_MANIFEST_DIR` points at `frontends/shell/src-tauri` at
/// compile time; three `..` reaches the workspace root. This holds for `cargo tauri dev` and for a
/// manual walkthrough run from a checkout, whether or not anything is packaged.
fn dev_tree_viewer_dir() -> std::path::PathBuf {
    std::path::Path::new(env!("CARGO_MANIFEST_DIR")).join("../../../renderer/bundle-viewer/dist")
}

/// The fallback order [`bundled_viewer`] resolves against, as a pure function of an injectable
/// "does this directory exist" predicate — no `AppHandle`, no real filesystem I/O, so
/// `resolver_tests` below can prove the ORDER (packaged resource directory tried before the
/// dev-tree path) without building the real viewer or faking a Tauri runtime.
fn resolve_viewer_dir(
    resource_dir: Option<&std::path::Path>,
    exists: impl Fn(&std::path::Path) -> bool,
) -> Result<(&'static str, std::path::PathBuf), String> {
    let mut candidates: Vec<(&'static str, std::path::PathBuf)> = Vec::new();
    if let Some(dir) = resource_dir {
        candidates.push(("the packaged resource directory", dir.join("bundle-viewer")));
    }
    candidates.push(("the dev-tree checkout path", dev_tree_viewer_dir()));

    for (label, dir) in &candidates {
        if exists(dir) {
            return Ok((*label, dir.clone()));
        }
    }

    // **The dev-tree path VALUE is suppressed from the refusal string when a resource dir was
    // supplied** (release-cut fix batch, MUST-FIX/SHOULD-FIX combined): `dev_tree_viewer_dir()`
    // bakes the BUILD MACHINE's own `CARGO_MANIFEST_DIR` (a compile-time constant) into whatever
    // string this function returns — fine for a `tauri dev` refusal read on that same machine, but
    // a real path-disclosure once it ships inside a packaged binary's error text, naming a
    // directory that means nothing on the operator's own machine while leaking one from whoever
    // built the installer. The CANDIDATE is still named (both labels stay in the string, in
    // candidate order — `resolver_tests::the_packaged_labels_index_precedes_the_dev_tree_labels_
    // index_in_the_refusal_string` pins this), only its specific path value is replaced.
    // The suppression keys on `resource_dir` being `Some`, which `commands.rs` passes whenever
    // `app.path().resource_dir()` returns `Ok` (its `.ok()`), however the app was built.
    let tried = candidates
        .iter()
        .map(|(label, dir)| {
            if resource_dir.is_some() && *label == "the dev-tree checkout path" {
                format!("{label} (not applicable to a packaged installation)")
            } else {
                format!("{label} ({})", dir.display())
            }
        })
        .collect::<Vec<_>>()
        .join(", or ");
    // **The remedy is packaged-context when a resource dir was supplied, developer-context only
    // when it was not (release-cut fix batch, reviewer nit).** `run \`npm run build\`` tells an
    // end user to run a build step nothing about their installed app can act on. The choice keys on
    // `resource_dir` alone, the same `Some` the suppression above keys on; `commands.rs` passes
    // `None` only when its `app.path().resource_dir()` call returned an error.
    let remedy = if resource_dir.is_some() {
        "the viewer resources are missing from the installed application — reinstall Spatial IDE, \
         or the install is incomplete"
    } else {
        "run `npm run build` in renderer/bundle-viewer first"
    };
    Err(format!(
        "the reference bundle viewer is not built at {tried} — {remedy}"
    ))
}

#[cfg(test)]
mod resolver_tests {
    use super::*;

    #[test]
    fn the_packaged_resource_directory_is_tried_before_the_dev_tree_path() {
        let resource = std::path::Path::new("Z:/pretend/resources");
        let (label, dir) =
            resolve_viewer_dir(Some(resource), |p| p == resource.join("bundle-viewer")).unwrap();
        assert_eq!(label, "the packaged resource directory");
        assert_eq!(dir, resource.join("bundle-viewer"));
    }

    #[test]
    fn the_dev_tree_path_is_the_fallback_when_the_resource_directory_does_not_hold_the_viewer() {
        let resource = std::path::Path::new("Z:/pretend/resources");
        let dev_tree = dev_tree_viewer_dir();
        let (label, dir) = resolve_viewer_dir(Some(resource), |p| p == dev_tree).unwrap();
        assert_eq!(label, "the dev-tree checkout path");
        assert_eq!(dir, dev_tree);
    }

    #[test]
    fn no_resource_directory_at_all_tries_only_the_dev_tree_path() {
        // `None`, as `commands.rs` passes when `app.path().resource_dir()` returns an error: the
        // dev-tree path is the only candidate.
        let dev_tree = dev_tree_viewer_dir();
        let (label, dir) = resolve_viewer_dir(None, |p| p == dev_tree).unwrap();
        assert_eq!(label, "the dev-tree checkout path");
        assert_eq!(dir, dev_tree);
    }

    #[test]
    fn neither_path_existing_names_both_labels_in_the_refusal_but_suppresses_the_dev_tree_value() {
        let resource = std::path::Path::new("Z:/pretend/resources");
        let err = resolve_viewer_dir(Some(resource), |_| false).unwrap_err();
        assert!(err.contains("the packaged resource directory"), "{err}");
        assert!(err.contains("the dev-tree checkout path"), "{err}");
        assert!(
            err.contains(&resource.join("bundle-viewer").display().to_string()),
            "{err}"
        );
        // SHOULD-FIX (release-cut fix batch): the dev-tree path's own VALUE — the build machine's
        // `CARGO_MANIFEST_DIR` — must NOT appear in a refusal a packaged binary can emit.
        assert!(
            !err.contains(&dev_tree_viewer_dir().display().to_string()),
            "the build machine's own dev-tree path leaked into a packaged-context refusal: {err}"
        );
        assert!(
            err.contains("not applicable to a packaged installation"),
            "{err}"
        );
        // Reviewer nit, release-cut fix batch: a packaged context (resource_dir Some) gets a
        // packaged-context remedy, never the developer instruction to run an npm build.
        assert!(err.contains("reinstall Spatial IDE"), "{err}");
        assert!(!err.contains("npm run build"), "{err}");
    }

    #[test]
    fn no_resource_directory_at_all_and_no_dev_tree_path_gets_the_developer_remedy() {
        // The mirror of the test above: `resource_dir` is `None` (as `commands.rs` passes when
        // `app.path().resource_dir()` returns an error) and the dev-tree path does not hold the
        // viewer either — the remedy is the developer one, the `else` arm.
        let err = resolve_viewer_dir(None, |_| false).unwrap_err();
        assert!(err.contains("the dev-tree checkout path"), "{err}");
        assert!(!err.contains("the packaged resource directory"), "{err}");
        assert!(
            err.contains("run `npm run build` in renderer/bundle-viewer first"),
            "{err}"
        );
        assert!(!err.contains("reinstall Spatial IDE"), "{err}");
    }

    /// **MUST-FIX 7 (release-cut fix batch): pins that the packaged resource directory is tried
    /// FIRST, not merely that it is admissible when the dev-tree path is excluded from the
    /// predicate.** Swapping the two `candidates.push` calls in `resolve_viewer_dir` would leave
    /// every OTHER test in this module green (each `exists` closure there matches only one
    /// specific path), because none of them puts both candidates in a state where either could
    /// win. This one does: with `exists` unconditionally `true`, both the packaged and the
    /// dev-tree directories "exist" — the WINNER is entirely a function of push order, and a
    /// swap would flip this assertion.
    #[test]
    fn when_both_paths_exist_the_packaged_resource_directory_wins_not_the_dev_tree_path() {
        let resource = std::path::Path::new("Z:/pretend/resources");
        let (label, dir) = resolve_viewer_dir(Some(resource), |_| true).unwrap();
        assert_eq!(label, "the packaged resource directory");
        assert_eq!(dir, resource.join("bundle-viewer"));
    }

    /// **MUST-FIX 7's other half: an index comparison, not a `contains` (which is order-blind).**
    /// Proves the packaged label is textually FIRST in the refusal string too — `contains` alone
    /// would pass under either order; this fails if the two candidates were ever emitted swapped.
    #[test]
    fn the_packaged_labels_index_precedes_the_dev_tree_labels_index_in_the_refusal_string() {
        let resource = std::path::Path::new("Z:/pretend/resources");
        let err = resolve_viewer_dir(Some(resource), |_| false).unwrap_err();
        let packaged_at = err
            .find("the packaged resource directory")
            .expect("packaged label present");
        let dev_tree_at = err
            .find("the dev-tree checkout path")
            .expect("dev-tree label present");
        assert!(
            packaged_at < dev_tree_at,
            "packaged label must precede the dev-tree label in the refusal string: {err}"
        );
    }
}

/// The reference bundle viewer's license declaration, split out from [`bundled_viewer`] so it can be
/// asserted on directly without a built `renderer/bundle-viewer/dist` (F-3, entry 49's own test —
/// `bundled_viewer` alone cannot be exercised without Node).
pub fn bundled_viewer_license() -> ViewerLicenseInput {
    ViewerLicenseInput {
        program: "Spatial IDE bundle viewer".into(),
        copyright: "Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors".into(),
        license: "AGPL-3.0-or-later".into(),
        notice_path: "NOTICE.txt".into(),
        // Url, not WrittenOffer: the repository has been public since 2026-08-03 (CLAUDE.md's
        // "before any public code" did not hold in fact — ADR-009's corrigendum records the flip on
        // 2026-08-03), and ADR-017 Corrigendum 3's durable route now has somewhere real to point.
        // DECISIONS-PENDING entry 49 (2026-09-07) ruled this route for F-3; ADR-017's own corrigendum
        // records the same ruling.
        // `admit_viewer_license`'s `Url` arm (`kernel/src/publish/mod.rs:972-975`) requires `at` to
        // start with `http://` or `https://`, refusing with `PublishError::CorrespondingSourceNotDurable`
        // (`kernel/src/publish/error.rs:91`) otherwise — an `https://` URL satisfies it.
        corresponding_source: CorrespondingSource {
            kind: CorrespondingSourceKind::Url,
            at: "https://github.com/christopherdonini/spatial-ide".into(),
        },
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::page::{EndParts, Pages};
    use spatial_engine::fixture::{
        write_geoparquet, write_hostile_names, AttributeMode, CrsMode, FixtureSpec, HostileColumn,
        IdentityMode,
    };
    use spatial_engine::PlatformWatch;
    use spatial_kernel::publish::ViewerAsset;
    use spatial_kernel::skp::{session_end_channel, SkpHost, StreamRegistry};
    use spatial_kernel::Catalog;
    use std::path::Path;
    use std::sync::{Mutex as StdMutex, MutexGuard as StdMutexGuard, OnceLock};

    const STYLE: &str = r##"{
      "style_version": 1,
      "layer": {
        "geometry": "polygon",
        "fill_color": {"match": {
          "column": "zone",
          "cases": [{"when": "residential", "then": "#aa3333"}],
          "on_null": "#888888",
          "on_unmatched": "#cccccc"}},
        "fill_opacity": {"literal": 0.8},
        "outline_color": {"literal": "#202020"},
        "outline_width": {"literal": 1.0}
      }
    }"##;

    /// The row-scope sentence of a `ViewportBbox` scope is S-24: the advisor's words (ADV-2026-12-07-13
    /// items 1 and 5, not the human's) as a marked P6 placeholder, with the four numbers in the order
    /// the sentence names them (xmin, ymin, xmax, ymax). Today's words, which name the click, are gone.
    #[test]
    fn the_viewport_bbox_row_scope_sentence_is_the_advisors_words_with_the_four_numbers() {
        let scope = PublishScope::ViewportBbox {
            bbox: JsBbox {
                xmin: 2683000.5,
                ymin: 1248000.25,
                xmax: 2684000.5,
                ymax: 1249000.25,
            },
        };
        assert_eq!(
            scope.row_scope_sentence(),
            "[P6 placeholder] row scope: the map's extent when this export's summary was taken (xmin 2683000.5, ymin 1248000.25, xmax 2684000.5, ymax 1249000.25) — not the whole file"
        );
    }

    /// Serializes the `SPATIAL_IDE_AUDIT_LOG` set-var/run/read window, the same discipline
    /// `kernel/tests/permission_boundary.rs` documents for the identical hazard.
    fn env_lock() -> StdMutexGuard<'static, ()> {
        static LOCK: OnceLock<StdMutex<()>> = OnceLock::new();
        LOCK.get_or_init(|| StdMutex::new(()))
            .lock()
            .unwrap_or_else(|e| e.into_inner())
    }

    fn workspace(name: &str) -> PathBuf {
        let d = std::env::temp_dir()
            .join("spatial-ide-shell-publish-tests")
            .join(std::process::id().to_string())
            .join(name);
        let _ = std::fs::remove_dir_all(&d);
        std::fs::create_dir_all(&d).unwrap();
        std::fs::canonicalize(&d).unwrap()
    }

    #[test]
    fn a_publish_workspace_is_the_test_runs_own() {
        let dir = workspace("own");
        let temp = std::fs::canonicalize(std::env::temp_dir()).unwrap();
        assert!(dir.starts_with(&temp), "{dir:?} is not under {temp:?}");
        let own = Path::new("spatial-ide-shell-publish-tests")
            .join(std::process::id().to_string())
            .join("own");
        assert!(dir.ends_with(&own), "{dir:?} does not end with {own:?}");
    }

    fn fixture(dir: &Path, features: usize) -> Arc<Dataset> {
        let path = dir.join("parcels.parquet");
        write_geoparquet(
            &path,
            &FixtureSpec {
                features,
                attributes: AttributeMode::CategoricalZone,
                crs_mode: CrsMode::DeclaredLv95,
                identity: IdentityMode::NativeUnique,
                ..Default::default()
            },
        )
        .unwrap();
        let ds = Dataset::open(&path).unwrap();
        ds.pin_content(&CancelToken::new()).unwrap();
        Arc::new(ds)
    }

    fn viewer() -> ViewerAssets {
        // Synthetic, deliberately (`kernel/tests/publish.rs`'s own convention): a Rust test must not
        // need Node or a built `renderer/bundle-viewer/dist` to run.
        ViewerAssets::new(vec![
            ViewerAsset {
                path: "index.html".into(),
                bytes: b"<!doctype html><title>t</title>".to_vec(),
            },
            ViewerAsset {
                path: "NOTICE.txt".into(),
                bytes: b"stub notice\n".to_vec(),
            },
        ])
        .unwrap()
    }

    fn viewer_license() -> ViewerLicenseInput {
        ViewerLicenseInput {
            program: "test viewer".into(),
            copyright: "Copyright (C) 2026 the Spatial IDE contributors".into(),
            license: "AGPL-3.0-or-later".into(),
            notice_path: "NOTICE.txt".into(),
            // The `corresponding_source` half is taken from `bundled_viewer_license()` itself (not a
            // hand-copied duplicate), so this fixture cannot drift from the production writer.
            corresponding_source: bundled_viewer_license().corresponding_source,
        }
    }

    /// F-3 (DECISIONS-PENDING entry 49): the shell's bundle license notice names the public
    /// repository. Asserts against `bundled_viewer_license()` directly — the production writer, not
    /// a copy of it — so a revert of the writer to `WrittenOffer` fails this test without needing a
    /// built `renderer/bundle-viewer/dist`.
    ///
    /// **Guard proven by observation**: reverting `bundled_viewer_license()`'s `corresponding_source`
    /// to `CorrespondingSourceKind::WrittenOffer` / "Corresponding source is available from
    /// Christopher Donini on written request; this repository is not yet public." and re-running this
    /// test produced, verbatim, on the `kind` `assert_eq!` below (this function's first assertion):
    /// `assertion `left == right` failed` / `  left: WrittenOffer` / ` right: Url` — the revert was
    /// then restored.
    #[test]
    fn the_bundle_license_notice_names_the_public_repository_not_a_written_offer() {
        let license = bundled_viewer_license();
        assert_eq!(
            license.corresponding_source.kind,
            CorrespondingSourceKind::Url
        );
        assert_eq!(
            license.corresponding_source.at,
            "https://github.com/christopherdonini/spatial-ide"
        );
        // Reviewer nit: the substring negative checks ("not yet public", "written request") the
        // exact `assert_eq!` above already makes redundant were dropped — an exact match to the real
        // repository URL cannot also contain either phrase.
    }

    /// The inputs of an export of `ds` as the page sends them: `STYLE`, the whole file, no filter.
    fn inputs_for(ds: Arc<Dataset>) -> ExportInputs {
        let scope = PublishScope::WholeFile;
        ExportInputs::new(ds, STYLE.into(), scope, false, viewer(), viewer_license())
    }

    /// The digest the host's summary gives `inputs`, as the page passes it back.
    fn digest_of(inputs: &ExportInputs) -> String {
        match summary(inputs) {
            SummaryOutcome::Summary { summary } => summary.summary_digest,
            SummaryOutcome::Refused { message } => panic!("the summary was refused: {message}"),
        }
    }

    /// One export of `inputs` into `dest` with the digest of the same inputs: no cancel, no progress.
    fn export(grants: &Mutex<GrantSet>, inputs: &ExportInputs, dest: &Path) -> ExportOutcome {
        let (digest, cancel) = (digest_of(inputs), CancelToken::new());
        export_with_progress(
            grants,
            inputs,
            &digest,
            Some(dest.into()),
            &cancel,
            None,
            None,
        )
    }

    /// The records of the audit log at `log`, none when it was never opened.
    fn audit_records(log: &Path) -> Vec<serde_json::Value> {
        let raw = std::fs::read_to_string(log).unwrap_or_default();
        raw.lines()
            .map(|l| serde_json::from_str(l).unwrap())
            .collect()
    }

    // RECORDED MUTATION: M-U1, compose_published_columns returns the no-attributes line unconditionally (`if attributes.is_empty()` set to `if true`), applied alone at 08ac45cca949b2b321fcb5136b890549282539f7: this test failed by name (publish::tests::the_published_columns_line_names_the_request_attributes_the_bundle_publishes) at its first assert_eq!, left "Columns published: id and the geometry only.", right "Columns published: id, the geometry, and zone."; reverted.
    #[test]
    fn the_published_columns_line_names_the_request_attributes_the_bundle_publishes() {
        let _guard = env_lock();
        let d = workspace("published-columns-zone");
        std::env::set_var(
            spatial_kernel::permission::AUDIT_LOG_ENV,
            d.join("audit.jsonl"),
        );
        let inputs = inputs_for(fixture(&d, 50));
        let SummaryOutcome::Summary { summary: shown } = summary(&inputs) else {
            panic!("no summary")
        };
        assert_eq!(
            shown.published_columns,
            "Columns published: id, the geometry, and zone."
        );

        let outcome = export(&Mutex::new(GrantSet::new()), &inputs, &d.join("out-zone"));
        let ExportOutcome::Success { bundle_path, .. } = outcome else {
            panic!("got {outcome:?}")
        };
        let raw = std::fs::read_to_string(Path::new(&bundle_path).join("manifest.json")).unwrap();
        let manifest: serde_json::Value = serde_json::from_str(&raw).unwrap();
        // The bundle's schema is `id`, the geometry, then the declared projection (ADR-017).
        let names: Vec<String> = manifest["schema"]
            .as_array()
            .unwrap()
            .iter()
            .skip(2)
            .map(|c| c["name"].as_str().unwrap().to_string())
            .collect();
        assert_eq!(names, vec!["zone".to_string()]);
        assert_eq!(shown.published_columns, compose_published_columns(&names));
    }

    // RECORDED MUTATION: M-U2, the empty arm of compose_published_columns removed (`if attributes.is_empty()` set to `if false`), applied alone at 08ac45cca949b2b321fcb5136b890549282539f7: this test failed by name (publish::tests::the_published_columns_line_is_the_no_attributes_form_for_a_literal_style) at its assert_eq!, left "Columns published: id, the geometry, and .", right "Columns published: id and the geometry only."; reverted.
    #[test]
    fn the_published_columns_line_is_the_no_attributes_form_for_a_literal_style() {
        let _guard = env_lock();
        let d = workspace("published-columns-literal");
        std::env::set_var(
            spatial_kernel::permission::AUDIT_LOG_ENV,
            d.join("audit.jsonl"),
        );
        let literal_style = r##"{
          "style_version": 1,
          "layer": {
            "geometry": "polygon",
            "fill_color": {"literal": "#aa3333"},
            "fill_opacity": {"literal": 0.8},
            "outline_color": {"literal": "#202020"},
            "outline_width": {"literal": 1.0}
          }
        }"##;
        let inputs = ExportInputs::new(
            fixture(&d, 50),
            literal_style.into(),
            PublishScope::WholeFile,
            false,
            viewer(),
            viewer_license(),
        );
        let SummaryOutcome::Summary { summary: shown } = summary(&inputs) else {
            panic!("no summary")
        };
        assert_eq!(
            shown.published_columns,
            "Columns published: id and the geometry only."
        );
    }

    // RECORDED MUTATION: M-U3, the names sorted before the join in compose_published_columns, applied alone at 08ac45cca949b2b321fcb5136b890549282539f7: this test failed by name (publish::tests::the_published_columns_line_keeps_the_declared_order_and_the_separator) at its assert_eq!, left "Columns published: id, the geometry, and a, b, c.", right "Columns published: id, the geometry, and b, a, c."; reverted.
    #[test]
    fn the_published_columns_line_keeps_the_declared_order_and_the_separator() {
        let names: Vec<String> = ["b", "a", "c"].iter().map(|s| s.to_string()).collect();
        assert_eq!(
            compose_published_columns(&names),
            "Columns published: id, the geometry, and b, a, c."
        );
    }

    // RECORDED MUTATION: MS1, `compose_summary` joins the names itself, applied alone at 69bf5837904dd9e4b18f0b65f6448508c0574e8b: this test failed by name at its assert_eq!, left "Columns published: id, the geometry, and zo\u{1b}ne.", right "Columns published: id, the geometry, and zo\u{fffd}ne."; reverted.
    #[test]
    fn the_summary_shows_a_hidden_character_in_the_match_columns_name_as_the_replacement_character()
    {
        let _guard = env_lock();
        let d = workspace("published-columns-hidden-character");
        let path = d.join("parcels.parquet");
        // The match column's name holds ESC, in the file and, escaped, in the style.
        let column = HostileColumn {
            name: "zo\u{1b}ne",
            int: false,
        };
        write_hostile_names(&path, "id", &[column]);
        let style = STYLE.replace(r#""column": "zone""#, r#""column": "zo\u001bne""#);
        assert_ne!(style, STYLE, "the style does not name the hostile column");
        let inputs = ExportInputs::new(
            Arc::new(Dataset::open(&path).unwrap()),
            style,
            PublishScope::WholeFile,
            false,
            viewer(),
            viewer_license(),
        );
        let SummaryOutcome::Summary { summary: shown } = summary(&inputs) else {
            panic!("no summary")
        };
        assert_eq!(
            shown.published_columns,
            "Columns published: id, the geometry, and zo\u{fffd}ne."
        );
    }

    /// The env lock, a fresh workspace and its audit log, which `AUDIT_LOG_ENV` now names.
    fn logged_workspace(name: &str) -> (StdMutexGuard<'static, ()>, PathBuf, PathBuf) {
        let guard = env_lock();
        let d = workspace(name);
        let log = d.join("audit.jsonl");
        std::env::set_var(spatial_kernel::permission::AUDIT_LOG_ENV, &log);
        (guard, d, log)
    }

    /// Every entry under `dir`, relative and sorted: what "nothing was written" is read against.
    fn listing(dir: &Path) -> Vec<String> {
        fn walk(dir: &Path, root: &Path, out: &mut Vec<String>) {
            for entry in std::fs::read_dir(dir).unwrap() {
                let path = entry.unwrap().path();
                out.push(path.strip_prefix(root).unwrap().display().to_string());
                if path.is_dir() {
                    walk(&path, root, out);
                }
            }
        }
        let mut out = Vec::new();
        walk(dir, dir, &mut out);
        out.sort();
        out
    }

    /// A grant like the one an export mints for `inputs` and `dest`, for the tests that mint one by hand.
    fn grant_for(inputs: &ExportInputs, dest: &Path) -> PublishGrant {
        let resolved = permission::grant::resolve_destination(dest).unwrap();
        let pin = inputs.dataset.content_pin().expect("a pinned dataset");
        let source = SourceScope {
            dataset_name: inputs.dataset_name.clone(),
            content_hash: format!("sha256:{}", pin.hash()),
        };
        let exact = DestinationScope::exact(&resolved).unwrap();
        let principal = Principal::from_environment();
        let lifetime = EXPORT_GRANT_LIFETIME;
        PublishGrant::new(OperationKind::Publish, source, exact, principal, lifetime).unwrap()
    }

    /// The same file as `ds`, with the page's inputs moved on to the current view: a summary of the
    /// first inputs no longer describes this export.
    fn moved_inputs(ds: Arc<Dataset>) -> ExportInputs {
        let bbox = JsBbox {
            xmin: 2_000_000.0,
            ymin: 1_000_000.0,
            xmax: 3_000_000.0,
            ymax: 1_500_000.0,
        };
        let scope = PublishScope::ViewportBbox { bbox };
        ExportInputs::new(ds, STYLE.into(), scope, false, viewer(), viewer_license())
    }

    /// The audit pair a refused approval leaves: an intent, then a `refused` outcome that names the
    /// kernel's `ApprovalRefused` and the picker route.
    fn assert_refused_picker_pair(records: &[serde_json::Value]) {
        assert_eq!(records.len(), 2, "{records:?}");
        assert_eq!(records[0]["phase"], "intent", "{records:?}");
        assert_eq!(records[1]["phase"], "outcome", "{records:?}");
        assert_eq!(records[1]["outcome"], "refused", "{records:?}");
        assert_eq!(records[1]["error_kind"], "ApprovalRefused", "{records:?}");
        assert_eq!(records[1]["approval_route"], "shell-picker", "{records:?}");
    }

    // MUTATION: R1.
    // Observed over e2ca779ac28146c19933b8a346b48019e5e4c7e0 on the uncommitted tree of the host commit, applied alone, this one test run by exact name: In `compose_summary`, `std::fs::create_dir_all(&request.destination)` after the request is built, so the summary creates its own host-made destination. It failed by name with the message "the summary created its host-made destination". The mutated run left a folder named spatial-ide-export-summary-summary-writes-nothing-<process id> under the test's TMP (23200 in the observed run); it was removed by hand afterwards. Reverted.
    #[test]
    fn summary_mints_no_grant_and_writes_nothing() {
        let (_guard, d, log) = logged_workspace("summary-writes-nothing");
        let mut inputs = inputs_for(fixture(&d, 20));
        // A name of this test's own: the host-made destination lies in the temp folder, not in `d`.
        inputs.dataset_name = format!("summary-writes-nothing-{}", std::process::id());
        let before = listing(&d);

        // The grant clause is structural: `summary` takes no `GrantSet`.
        let (first, second) = (digest_of(&inputs), digest_of(&inputs));

        assert_eq!(first, second);
        assert!(!log.exists(), "the summary opened the audit log");
        assert_eq!(listing(&d), before, "the summary wrote into the workspace");
        let made = summary_destination(&inputs.dataset_name);
        assert!(
            !made.exists(),
            "the summary created its host-made destination"
        );
    }

    // MUTATION: R2.
    // Observed over e2ca779ac28146c19933b8a346b48019e5e4c7e0 on the uncommitted tree of the host commit, applied alone, this one test run by exact name: In `compose_summary`, a first line calling `ensure_pinned_with_progress` on the dataset. It failed by name with the message "the summary pinned the source". Reverted.
    #[test]
    fn summary_never_pins_an_unpinned_source() {
        let d = workspace("summary-never-pins");
        let ds = Arc::new(unpinned_fixture(&d));
        let inputs = inputs_for(ds.clone());

        let SummaryOutcome::Summary { summary: unpinned } = summary(&inputs) else {
            panic!("no summary")
        };
        assert!(ds.content_pin().is_none(), "the summary pinned the source");
        assert_eq!(unpinned.source_content_hash, None);

        ds.pin_content(&CancelToken::new()).unwrap();
        let SummaryOutcome::Summary { summary: pinned } = summary(&inputs) else {
            panic!("no summary")
        };
        assert!(pinned.source_content_hash.is_some());
        assert_eq!(
            pinned.summary_digest, unpinned.summary_digest,
            "the source hash is not a field of the digest"
        );
    }

    // RECORDED MUTATION: M4, the check removed from `preflight_pinless`, applied alone at 983a9cdb124191603b99c4beaa81673410b7181a: this test failed by name with "the current view got a summary"; reverted.
    #[test]
    fn the_current_view_of_a_file_with_no_covering_is_refused_in_the_summary_before_any_pin() {
        let (_guard, d, log) = logged_workspace("current-view-no-covering");
        let path = d.join("parcels.parquet");
        let facts = write_geoparquet(
            &path,
            &FixtureSpec {
                features: 200,
                attributes: AttributeMode::CategoricalZone,
                crs_mode: CrsMode::DeclaredLv95,
                identity: IdentityMode::NativeUnique,
                with_covering_bbox: false,
                ..Default::default()
            },
        )
        .unwrap();
        let ds = Arc::new(Dataset::open(&path).unwrap()); // deliberately NOT pinned
        let [xmin, ymin, xmax, ymax] = facts.extent;
        let scope = PublishScope::ViewportBbox {
            bbox: JsBbox {
                xmin,
                ymin,
                xmax,
                ymax,
            },
        };
        let inputs = ExportInputs::new(
            ds.clone(),
            STYLE.into(),
            scope,
            false,
            viewer(),
            viewer_license(),
        );
        let Err(of_engine) = ds.stream(&inputs.query) else {
            panic!("the engine streamed a box over this file");
        };
        let expected = format!("publish.engine: {of_engine}");

        match summary(&inputs) {
            SummaryOutcome::Refused { message } => assert_eq!(message, expected),
            SummaryOutcome::Summary { summary } => {
                panic!("the current view got a summary: {}", summary.row_scope)
            }
        }
        let whole = summary(&inputs_for(ds.clone()));
        assert!(
            matches!(whole, SummaryOutcome::Summary { .. }),
            "the whole dataset got no summary"
        );

        let grants = Mutex::new(GrantSet::new());
        let cancel = CancelToken::new();
        let dest = Some(d.join("out"));
        let outcome = export_with_progress(&grants, &inputs, "sha256:x", dest, &cancel, None, None);
        match outcome {
            ExportOutcome::Refused { message } => assert_eq!(message, expected),
            other => panic!("expected the summary's refusal, got {other:?}"),
        }
        assert!(ds.content_pin().is_none(), "the source was pinned");
        assert_eq!(grants.lock().unwrap().len(), 0, "a grant was minted");
        assert!(!d.join("out").exists(), "a destination was made");
        assert!(!log.exists(), "an audit log file was made");
    }

    // MUTATION: R3.
    // Observed over e2ca779ac28146c19933b8a346b48019e5e4c7e0 on the uncommitted tree of the host commit, applied alone, this one test run by exact name: The `if resolved.exists() { return ExportOutcome::NameTaken; }` early return deleted from `export_with_progress`. It failed by name: the export went on to the kernel and the outcome was `Refused` carrying the kernel's destination_exists text instead of `NameTaken`. Reverted.
    #[test]
    fn a_taken_name_is_refused_before_any_grant_or_audit_record() {
        let (_guard, d, log) = logged_workspace("taken-name");
        let inputs = inputs_for(fixture(&d, 20));
        let taken = d.join("taken");
        std::fs::create_dir(&taken).unwrap();
        std::fs::write(taken.join("keep.txt"), b"mine").unwrap();
        let grants = Mutex::new(GrantSet::new());

        let outcome = export(&grants, &inputs, &taken);

        assert!(
            matches!(outcome, ExportOutcome::NameTaken),
            "got {outcome:?}"
        );
        assert!(!log.exists(), "a taken name must not open the audit log");
        assert_eq!(grants.lock().unwrap().len(), 0);
        assert_eq!(std::fs::read(taken.join("keep.txt")).unwrap(), b"mine");
        assert_eq!(listing(&taken), vec!["keep.txt".to_string()]);
    }

    /// A folder `parcels` exists and the picked name is `parcels.`, as a plain path (the form the
    /// picker answers with, which Windows reads as `parcels`). The resolved path has the verbatim
    /// prefix, which keeps the dot, so it names a folder that does not exist; the picked path names the
    /// folder that does. The check looks at both, so the refusal is the host's `NameTaken` before any
    /// grant or audit record, and not the kernel's destination-exists refusal after them.
    // MUTATION: R14.
    // Observed over 71b7c7e301e54b9c33ebf92e1ae8614b10c63c31 on the uncommitted tree of the commit before phase 2, applied alone, this one test run by exact name: `resolved.exists() || picked.exists()` set back to `resolved.exists()` in `export_with_progress`. It failed by name at its first assertion, the outcome: `Refused` with the kernel's `publish.destination_exists` text for the picked path, where `NameTaken` was expected. Reverted.
    // Observed over 2ecf25d571375a426eecf2ce9b7932ddf43972e5 on the uncommitted tree of the host commit, applied alone, this one test run by exact name: the picked path's half deleted from the check, `resolved.symlink_metadata().is_ok()` alone. It failed by name at its first assertion, the outcome: `Refused` with the kernel's `publish.destination_exists` text for the picked path (`parcels.`), where `NameTaken` was expected. Reverted.
    #[cfg(windows)]
    #[test]
    fn a_taken_name_picked_with_a_trailing_dot_is_refused_before_any_grant_or_audit_record() {
        let (_guard, d, log) = logged_workspace("taken-name-trailing-dot");
        let inputs = inputs_for(fixture(&d, 20));
        let taken = d.join("parcels");
        std::fs::create_dir(&taken).unwrap();
        std::fs::write(taken.join("keep.txt"), b"mine").unwrap();
        // `workspace` hands back a verbatim path, which Windows does not normalize: the plain form is
        // what the picker answers with.
        let picked = PathBuf::from(display_path(&d)).join("parcels.");
        let grants = Mutex::new(GrantSet::new());

        let outcome = export(&grants, &inputs, &picked);

        assert!(
            matches!(outcome, ExportOutcome::NameTaken),
            "got {outcome:?}"
        );
        // The case is what it claims: the resolved path does not see the folder, the picked one does.
        let resolved = permission::grant::resolve_destination(&picked).unwrap();
        assert!(!resolved.exists(), "{resolved:?} must not name the folder");
        assert!(picked.exists(), "{picked:?} must name the folder");
        assert!(!log.exists(), "a taken name must not open the audit log");
        assert_eq!(grants.lock().unwrap().len(), 0);
        assert_eq!(std::fs::read(taken.join("keep.txt")).unwrap(), b"mine");
        assert_eq!(listing(&taken), vec!["keep.txt".to_string()]);
    }

    // MUTATION: R4.
    // Observed over e2ca779ac28146c19933b8a346b48019e5e4c7e0 on the uncommitted tree of the host commit, applied alone, this one test run by exact name: The digest comparison `Ok(summary) => summary.summary_digest == summary_digest` replaced by `Ok(_) => true`. It failed by name: the export with a stale digest returned `Success` and wrote the bundle (out-changed) instead of `SummaryChanged`. Reverted.
    #[test]
    fn an_export_whose_summary_changed_is_refused_and_writes_nothing() {
        let (_guard, d, _log) = logged_workspace("summary-changed");
        let ds = fixture(&d, 20);
        let digest = digest_of(&inputs_for(ds.clone()));
        let dest = d.join("out-changed");

        let grants = Mutex::new(GrantSet::new());
        let (moved, cancel) = (moved_inputs(ds), CancelToken::new());
        let outcome = export_with_progress(
            &grants,
            &moved,
            &digest,
            Some(dest.clone()),
            &cancel,
            None,
            None,
        );

        assert!(
            matches!(outcome, ExportOutcome::SummaryChanged),
            "got {outcome:?}"
        );
        assert!(!dest.exists(), "nothing may reach the destination");
        assert_eq!(staging_entries(&d, "out-changed"), 0);
    }

    // MUTATION: R6.
    // Observed over e2ca779ac28146c19933b8a346b48019e5e4c7e0 on the uncommitted tree of the host commit, applied alone, this one test run by exact name: `ShellPickerApproval::respond` answers with `prompt.confirmation_phrase` (the boundary's own phrase) instead of the picked phrase. It failed by name with the message "the answer must be the picked name, not the boundary's own: None". Reverted.
    #[test]
    fn the_picker_approval_holds_the_picked_destination() {
        let (_guard, d, _log) = logged_workspace("picker-holds-destination");
        let inputs = inputs_for(fixture(&d, 20));
        // The picker answered `parcels`; the boundary is handed `other`, in another folder, with a
        // grant minted `DestinationScope::exact` for it.
        let picked = d.join("picked").join("parcels");
        let other = d.join("elsewhere").join("other");
        std::fs::create_dir_all(other.parent().unwrap()).unwrap();
        let resolved = permission::grant::resolve_destination(&other).unwrap();
        let mut set = GrantSet::new();
        set.add(grant_for(&inputs, &other)).unwrap();
        let audit = AuditLog::open_for(&resolved).unwrap();
        let approval = ShellPickerApproval {
            picked_phrase: boundary::confirmation_phrase(&picked),
            summary_unchanged: true,
        };
        let (request, principal) = (inputs.request(other), Principal::from_environment());
        let attempt = PublishAttempt {
            request: &request,
            grants: &set,
            approval: &approval,
            principal: &principal,
            audit: &audit,
            clock: &rfc3339_utc_now,
        };

        let refusal = boundary::execute(&attempt, &CancelToken::new(), None).err();

        assert!(
            matches!(
                refusal,
                Some(BoundaryError::Permission(
                    PermissionError::ApprovalRefused { .. }
                ))
            ),
            "the answer must be the picked name, not the boundary's own: {refusal:?}"
        );
        assert!(!resolved.exists());
    }

    // MUTATION: R7.
    // Observed over e2ca779ac28146c19933b8a346b48019e5e4c7e0 on the uncommitted tree of the host commit, applied alone, this one test run by exact name: The `let Some(picked) = picked else { return ExportOutcome::PickerCancelled; }` early return replaced by `picked.unwrap_or_else(|| PathBuf::from(&inputs.dataset_name))`. The mutated run gave the outcome `SummaryChanged` (the export carried on with the dataset's name as the destination and the picked-phrase approval failed), not `PickerCancelled`; it failed by name with "got SummaryChanged". Reverted.
    #[test]
    fn a_dismissed_picker_exports_nothing() {
        let (_guard, d, log) = logged_workspace("dismissed-picker");
        let inputs = inputs_for(fixture(&d, 20));
        let before = listing(&d);
        let grants = Mutex::new(GrantSet::new());

        // A digest that matches nothing: were a default name ever acted on, the export is refused.
        let (digest, cancel) = ("sha256:not-a-digest", CancelToken::new());
        let outcome = export_with_progress(&grants, &inputs, digest, None, &cancel, None, None);

        assert!(
            matches!(outcome, ExportOutcome::PickerCancelled),
            "got {outcome:?}"
        );
        assert!(
            !log.exists(),
            "a dismissed picker must not open the audit log"
        );
        assert_eq!(grants.lock().unwrap().len(), 0);
        assert_eq!(listing(&d), before);
    }

    // MUTATION: R8.
    // Observed over e2ca779ac28146c19933b8a346b48019e5e4c7e0 on the uncommitted tree of the host commit, applied alone, this one test run by exact name: `display_path` returns `path.display().to_string()` with no prefix handling. It failed by name: left was the verbatim form with its leading backslash-backslash-question-mark-backslash, right was the plain form "C:\\out\\parcels". Reverted.
    #[test]
    fn shown_paths_drop_the_verbatim_prefix() {
        assert_eq!(
            display_path(Path::new(r"\\?\C:\out\parcels")),
            r"C:\out\parcels"
        );
        assert_eq!(
            display_path(Path::new(r"\\?\UNC\srv\share\parcels")),
            r"\\srv\share\parcels"
        );
        assert_eq!(
            display_path(Path::new(r"C:\out\parcels")),
            r"C:\out\parcels"
        );
        // A verbatim path that is neither a disk nor a UNC path is shown as it is.
        assert_eq!(
            display_path(Path::new(r"\\?\Volume{1234}\x")),
            r"\\?\Volume{1234}\x"
        );
    }

    // MUTATION: R9.
    // Observed over e2ca779ac28146c19933b8a346b48019e5e4c7e0 on the uncommitted tree of the host commit, applied alone, this one test run by exact name: The grant minted with `Duration::from_secs(600)` in place of `EXPORT_GRANT_LIFETIME`. It failed by name: the outcome record's grant_lifetime_s was 600 where 60 was expected. Reverted.
    #[test]
    fn the_grant_lifetime_is_the_declared_constant() {
        let (_guard, d, log) = logged_workspace("grant-lifetime");
        let inputs = inputs_for(fixture(&d, 20));

        let outcome = export(
            &Mutex::new(GrantSet::new()),
            &inputs,
            &d.join("out-lifetime"),
        );

        assert!(
            matches!(outcome, ExportOutcome::Success { .. }),
            "got {outcome:?}"
        );
        let records = audit_records(&log);
        let last = records.iter().find(|r| r["phase"] == "outcome").unwrap();
        assert_eq!(last["grant_lifetime_s"], 60, "{last}");
        assert_eq!(EXPORT_GRANT_LIFETIME, Duration::from_secs(60));
    }

    // MUTATION: R10.
    // Observed over e2ca779ac28146c19933b8a346b48019e5e4c7e0 on the uncommitted tree of the host commit, applied alone, this one test run by exact name: An early `if !unchanged { return ExportOutcome::SummaryChanged; }` ahead of the pin and the boundary call. It failed by name: the audit log held 0 records where the refused pair of 2 was expected. Reverted.
    #[test]
    fn a_changed_summary_leaves_the_refused_pair_with_the_picker_route() {
        let (_guard, d, log) = logged_workspace("changed-pair");
        let ds = fixture(&d, 20);
        let digest = digest_of(&inputs_for(ds.clone()));
        let dest = d.join("out-pair");
        let (grants, moved, cancel) = (
            Mutex::new(GrantSet::new()),
            moved_inputs(ds),
            CancelToken::new(),
        );

        let outcome = export_with_progress(
            &grants,
            &moved,
            &digest,
            Some(dest.clone()),
            &cancel,
            None,
            None,
        );

        assert!(
            matches!(outcome, ExportOutcome::SummaryChanged),
            "got {outcome:?}"
        );
        assert_refused_picker_pair(&audit_records(&log));
        assert_eq!(grants.lock().unwrap().len(), 0, "the grant is consumed");
        assert!(!dest.exists());
    }

    /// A link at `link` to the folder `target`: a junction on Windows, which needs no privilege, and a
    /// symlink elsewhere. Equal in what it does to `make_link` in `kernel/tests/project_resolver.rs`.
    fn make_link(link: &Path, target: &Path) {
        #[cfg(windows)]
        {
            // `cmd` reads a `/` in a path as a switch, so both paths are given with `\`.
            let back = |p: &Path| p.display().to_string().replace('/', "\\");
            let made = std::process::Command::new("cmd")
                .args(["/C", "mklink", "/J"])
                .arg(back(link))
                .arg(back(target))
                .output()
                .expect("cmd");
            assert!(made.status.success(), "mklink /J: {made:?}");
        }
        #[cfg(not(windows))]
        std::os::unix::fs::symlink(target, link).expect("symlink");
    }

    /// Removes what is at its path when dropped: a junction with `remove_dir`, a symlink with
    /// `remove_file`; neither follows the link, and an empty folder left where no link was made is
    /// removed too. An error is ignored, so it can run while a test unwinds.
    struct LinkGuard(PathBuf);

    impl Drop for LinkGuard {
        fn drop(&mut self) {
            let _ = std::fs::remove_dir(&self.0).or_else(|_| std::fs::remove_file(&self.0));
        }
    }

    /// F1, R13: the folder the picker named is replaced by a link to another folder while the pin
    /// runs. The source is unpinned, so the pin calls back; the callback, at its first call and only
    /// then, renames the picked folder's parent and puts a link to the other folder at the same path.
    /// The dataset and the audit log lie outside both folders. After the pin, where the path leads is
    /// compared with the destination step 2 resolved: it is another folder, so no grant is built. The
    /// shared set stays empty, the call-local set is empty and the boundary refuses at its grant step.
    // MUTATION: R13.
    // Observed over 71b7c7e301e54b9c33ebf92e1ae8614b10c63c31 on the uncommitted tree of the commit before phase 2, applied alone, this one test run by exact name: the fallback put back in `export_with_progress`: with the call-local set empty, the boundary is handed the shared set under its lock, and that set is consumed after the boundary. It failed by name at the outcome assertion, the first after the three assertions that the swap happened: the export returned `Success` and wrote its bundle into the other folder. Reverted.
    // Observed over 2ecf25d571375a426eecf2ce9b7932ddf43972e5 on the uncommitted tree of the host commit, applied alone, this one test run by exact name: the condition of finding 1 removed (`if kept {` around `held.add(grant)` set to `if true {`), so that the grant is always added. It failed by name at its last assertion on the call, that the shared set is empty: "a grant for another folder was kept" (left: 1, right: 0), after every assertion before it had passed. Reverted.
    // Observed over d6f3ba6c0bf42aebe23a9ff215b40cb86fbb35c5 on the uncommitted tree of the commit of Amendment 6, on 2026-12-10, applied alone as a saved patch, this one test run by exact name: the comparison in `export_with_progress` removed (`if destination != DestinationScope::Exact(resolved.clone()) { return Ok(None); }`), so that the grant is always built and added. It failed by name at its last assertion on the call, that the shared set is empty: "a grant for another folder was kept" (left: 1, right: 0), after every assertion before it had passed. Reverted.
    #[test]
    fn a_destination_whose_folder_is_replaced_during_the_pin_is_refused() {
        let (_guard, d, log) = logged_workspace("folder-replaced-during-pin");
        let ds = Arc::new(unpinned_fixture(&d));
        let inputs = inputs_for(ds);
        let digest = digest_of(&inputs);
        let (parent, moved) = (d.join("picked-in"), d.join("picked-in-moved"));
        let elsewhere = d.join("elsewhere");
        std::fs::create_dir(&parent).unwrap();
        std::fs::create_dir(&elsewhere).unwrap();
        let picked = parent.join("out");
        let link = LinkGuard(parent.clone());
        let grants = Mutex::new(GrantSet::new());
        let mut calls = 0u32;
        let mut swap = |_done: u64, _total: u64| {
            calls += 1;
            if calls == 1 {
                std::fs::rename(&parent, &moved).unwrap();
                make_link(&parent, &elsewhere);
            }
        };

        let outcome = export_with_progress(
            &grants,
            &inputs,
            &digest,
            Some(picked),
            &CancelToken::new(),
            Some(&mut swap),
            None,
        );

        // The swap happened, with or without the code under test.
        assert!(
            calls >= 1,
            "the pin never called back, so nothing was swapped"
        );
        assert!(moved.is_dir(), "the picked folder was not moved aside");
        assert_eq!(
            std::fs::canonicalize(&parent).unwrap(),
            std::fs::canonicalize(&elsewhere).unwrap(),
            "the picked path does not lead to the other folder"
        );
        // What the export did.
        assert!(
            matches!(outcome, ExportOutcome::Refused { .. }),
            "got {outcome:?}"
        );
        assert_eq!(
            listing(&moved),
            Vec::<String>::new(),
            "nothing may be written in the folder that was picked"
        );
        assert_eq!(
            listing(&elsewhere),
            Vec::<String>::new(),
            "nothing may be written in the folder the path leads to now"
        );
        let records = audit_records(&log);
        assert_eq!(records.len(), 2, "{records:?}");
        assert_eq!(records[0]["phase"], "intent", "{records:?}");
        assert_eq!(records[1]["phase"], "outcome", "{records:?}");
        assert_eq!(records[1]["outcome"], "refused", "{records:?}");
        assert_eq!(records[1]["error_kind"], "NoGrant", "{records:?}");
        // No grant is built for the other folder, so the shared set never holds one.
        assert_eq!(
            grants.lock().unwrap().len(),
            0,
            "a grant for another folder was kept"
        );
        // The link goes without being followed: the folder it led to is still there.
        drop(link);
        assert!(!parent.exists(), "the link was not removed");
        assert!(moved.is_dir() && elsewhere.is_dir());
    }

    /// F1, R16: R13's case, with one grant for the other folder already in the shared set. It covers
    /// this export's own dataset name and content hash at `elsewhere/out`, where the picked path leads
    /// after the swap. It is made by hand from a second, pinned open of the same file, because the
    /// export's own dataset is not pinned until the export pins it. No grant is built for another
    /// folder, so the call-local set is empty and the boundary is never handed this one: the export is
    /// refused, nothing is written in either folder and the grant put in is still there.
    // MUTATION: R16.
    // Observed over d6f3ba6c0bf42aebe23a9ff215b40cb86fbb35c5 on the uncommitted tree of the commit of Amendment 6, on 2026-12-10, applied alone as a saved patch, this one test run by exact name: the fallback put back in `export_with_progress` (with the call-local set empty, the boundary is handed the shared set under its lock, which holds the grant for the other folder). It failed by name at its outcome assertion, the first after the three swap assertions, with the message "got Success { bundle_path: …" and the rest of the outcome's fields (the bundle path it names ends in picked-in\out, the path that leads to the other folder). Reverted.
    #[test]
    fn a_grant_for_the_folder_the_path_leads_to_now_is_never_handed_to_the_boundary() {
        let (_guard, d, log) = logged_workspace("grant-for-the-other-folder");
        let inputs = inputs_for(Arc::new(unpinned_fixture(&d)));
        let digest = digest_of(&inputs);
        let (parent, moved) = (d.join("picked-in"), d.join("picked-in-moved"));
        let elsewhere = d.join("elsewhere");
        std::fs::create_dir(&parent).unwrap();
        std::fs::create_dir(&elsewhere).unwrap();
        let picked = parent.join("out");
        let _link = LinkGuard(parent.clone());
        let pinned = Dataset::open(&d.join("parcels.parquet")).unwrap();
        pinned.pin_content(&CancelToken::new()).unwrap();
        let other = grant_for(&inputs_for(Arc::new(pinned)), &elsewhere.join("out"));
        let grants = Mutex::new(GrantSet::new());
        grants.lock().unwrap().add(other).unwrap();
        let mut calls = 0u32;
        let mut swap = |_done: u64, _total: u64| {
            calls += 1;
            if calls == 1 {
                std::fs::rename(&parent, &moved).unwrap();
                make_link(&parent, &elsewhere);
            }
        };

        let outcome = export_with_progress(
            &grants,
            &inputs,
            &digest,
            Some(picked),
            &CancelToken::new(),
            Some(&mut swap),
            None,
        );

        // The swap happened, with or without the code under test.
        assert!(
            calls >= 1,
            "the pin never called back, so nothing was swapped"
        );
        assert!(moved.is_dir(), "the picked folder was not moved aside");
        assert_eq!(
            std::fs::canonicalize(&parent).unwrap(),
            std::fs::canonicalize(&elsewhere).unwrap(),
            "the picked path does not lead to the other folder"
        );
        // What the export did.
        assert!(
            matches!(outcome, ExportOutcome::Refused { .. }),
            "got {outcome:?}"
        );
        assert_eq!(
            listing(&moved),
            Vec::<String>::new(),
            "nothing may be written in the folder that was picked"
        );
        assert_eq!(
            listing(&elsewhere),
            Vec::<String>::new(),
            "nothing may be written in the folder the path leads to now"
        );
        let records = audit_records(&log);
        assert_eq!(records.len(), 2, "{records:?}");
        assert_eq!(records[0]["phase"], "intent", "{records:?}");
        assert_eq!(records[1]["phase"], "outcome", "{records:?}");
        assert_eq!(records[1]["outcome"], "refused", "{records:?}");
        assert_eq!(records[1]["error_kind"], "NoGrant", "{records:?}");
        // The grant put in is not this export's: it stays, and it is the only one.
        assert_eq!(
            grants.lock().unwrap().len(),
            1,
            "the grant put in was consumed or another was added"
        );
    }

    /// F4, R15: a link whose target is gone holds its name. `exists()` follows a link and says the name
    /// is free, so the pick went on to a grant, an audit record and the write, and was refused at the
    /// end. The check does not follow a link: the pick is refused before any grant or audit record, and
    /// the link stays.
    // MUTATION: R15.
    // Observed over 2ecf25d571375a426eecf2ce9b7932ddf43972e5 on the uncommitted tree of the host commit, applied alone, this one test run by exact name: the check put back as it was at 66b0a9fb22efe948a275b4c81d51d8f8438c7b2c, `resolved.exists() || picked.exists()`. It failed by name at its outcome assertion, the first after the two on the case: `Refused` with `publish.destination_not_writable` ("Access is denied", os error 5) for the picked path, where `NameTaken` was expected. Reverted.
    #[test]
    fn a_name_held_by_a_link_whose_target_is_gone_is_refused_before_any_grant_or_audit_record() {
        let (_guard, d, log) = logged_workspace("name-held-by-a-dead-link");
        let inputs = inputs_for(fixture(&d, 20));
        let (gone, picked) = (d.join("gone"), d.join("held"));
        std::fs::create_dir(&gone).unwrap();
        make_link(&picked, &gone);
        let link = LinkGuard(picked.clone());
        std::fs::remove_dir(&gone).unwrap();
        let grants = Mutex::new(GrantSet::new());
        // The case is what it claims: the link is there, and followed it names nothing.
        assert!(picked.symlink_metadata().is_ok(), "{picked:?} is no link");
        assert!(!picked.exists(), "{picked:?} leads somewhere");

        let outcome = export(&grants, &inputs, &picked);

        assert!(
            matches!(outcome, ExportOutcome::NameTaken),
            "got {outcome:?}"
        );
        assert!(!log.exists(), "a taken name must not open the audit log");
        assert_eq!(grants.lock().unwrap().len(), 0);
        assert!(picked.symlink_metadata().is_ok(), "the link was removed");
        drop(link);
        assert!(picked.symlink_metadata().is_err(), "the link stayed");
    }

    // MUTATION: R12.
    // Observed over e2ca779ac28146c19933b8a346b48019e5e4c7e0 on the uncommitted tree of the host commit, applied alone, this one test run by exact name: The `if unchanged { NameRefused } else { SummaryChanged }` choice collapsed to `SummaryChanged`. It failed by name with the message "got SummaryChanged" where `NameRefused` was expected. Reverted.
    #[test]
    fn a_picked_name_with_a_leading_space_is_refused_with_the_picker_pair() {
        let (_guard, d, log) = logged_workspace("leading-space");
        let inputs = inputs_for(fixture(&d, 20));
        // The picked final component is ` parcels`: the digests are equal, and `approval::check`
        // trims the answer but not the phrase, so no answer ever matches (gap D-6).
        let dest = d.join(" parcels");

        let outcome = export(&Mutex::new(GrantSet::new()), &inputs, &dest);

        assert!(
            matches!(outcome, ExportOutcome::NameRefused),
            "got {outcome:?}"
        );
        assert_refused_picker_pair(&audit_records(&log));
        assert!(!dest.exists(), "nothing may reach the destination");
    }

    // MUTATION: R5.
    // Observed over e2ca779ac28146c19933b8a346b48019e5e4c7e0 on the uncommitted tree of the host commit, applied alone, this one test run by exact name: `ShellPickerApproval::route` returns `ApprovalRoute::ShellDialog`. It failed by name: the outcome record's approval_route was "shell-dialog" where "shell-picker" was expected. Reverted.
    #[test]
    fn an_export_records_the_picker_route() {
        let _guard = env_lock();
        let d = workspace("per-export-log");
        let inputs = inputs_for(fixture(&d, 20));
        let grants = Mutex::new(GrantSet::new());

        // Export A, its own log.
        let log_a = d.join("audit-a.jsonl");
        std::env::set_var(spatial_kernel::permission::AUDIT_LOG_ENV, &log_a);
        let out_a = export(&grants, &inputs, &d.join("out-a"));
        assert!(
            matches!(out_a, ExportOutcome::Success { .. }),
            "got {out_a:?}"
        );

        // Export B, pointed at a **different** log path before it runs: each export re-resolves and
        // re-opens `AuditLog::open_for` rather than holding whatever the one before opened (F-9).
        let log_b = d.join("audit-b.jsonl");
        std::env::set_var(spatial_kernel::permission::AUDIT_LOG_ENV, &log_b);
        let out_b = export(&grants, &inputs, &d.join("out-b"));
        assert!(
            matches!(out_b, ExportOutcome::Success { .. }),
            "got {out_b:?}"
        );

        let (raw_a, raw_b) = (
            std::fs::read_to_string(&log_a).unwrap(),
            std::fs::read_to_string(&log_b).unwrap(),
        );
        assert_eq!(raw_a.lines().count(), 2, "export a's own pair: {raw_a}");
        assert_eq!(raw_b.lines().count(), 2, "export b's own pair: {raw_b}");
        assert!(
            !raw_a.contains("out-b"),
            "export b leaked into export a's log"
        );
        assert!(
            !raw_b.contains("out-a"),
            "export a leaked into export b's log"
        );

        let outcomes: Vec<serde_json::Value> = raw_a
            .lines()
            .chain(raw_b.lines())
            .map(|l| serde_json::from_str(l).unwrap())
            .filter(|v: &serde_json::Value| v["phase"] == "outcome")
            .collect();
        assert_eq!(outcomes.len(), 2);
        for v in outcomes {
            assert_eq!(v["approval_route"], "shell-picker", "{v}");
        }
    }

    #[test]
    fn a_row_predicate_refuses_through_the_export_with_the_p0_message_and_stashes_nothing() {
        let (_guard, d, log) = logged_workspace("p0-through-export");
        let ds = fixture(&d, 30);
        let predicate = spatial_engine::AdmittedPredicate::admit("zone = 'residential'", &ds)
            .expect("a real predicate over a real fixture column admits");
        let mut inputs = inputs_for(ds);
        inputs.query = ViewportQuery::all().with_filter(predicate);

        let grants = Mutex::new(GrantSet::new());
        let cancel = CancelToken::new();
        let dest = Some(d.join("out"));
        let outcome = export_with_progress(&grants, &inputs, "sha256:x", dest, &cancel, None, None);
        match outcome {
            ExportOutcome::Refused { message } => {
                assert!(message.contains("ADR-017"), "{message}");
                assert!(message.contains("bundle_version"), "{message}");
            }
            other => panic!("expected a refusal, got {other:?}"),
        }
        assert_eq!(
            grants.lock().unwrap().len(),
            0,
            "a refused export mints no grant"
        );
        assert!(!log.exists(), "a refused export opens no audit log");
    }

    /// The summary's `filter_scope` for `ds` under the given scope and filter flag.
    fn filter_scope_of(
        ds: &Arc<Dataset>,
        scope: PublishScope,
        filter_active: bool,
    ) -> Option<String> {
        let inputs = ExportInputs::new(
            ds.clone(),
            STYLE.into(),
            scope,
            filter_active,
            viewer(),
            viewer_license(),
        );
        match summary(&inputs) {
            SummaryOutcome::Summary { summary } => summary.filter_scope,
            SummaryOutcome::Refused { message } => panic!("expected a summary: {message}"),
        }
    }

    /// RECORDED MUTATION M-WF: the whole-file arm gives nothing. Predicted: this test fails by name at its filter-on assertion.
    #[test]
    fn the_whole_dataset_scope_carries_the_whole_file_filter_sentence_only_with_a_filter_active() {
        let d = workspace("filter-scope-whole-dataset");
        let ds = fixture(&d, 20);

        assert_eq!(
            filter_scope_of(&ds, PublishScope::WholeFile, false),
            None,
            "no active filter must mean no sentence"
        );
        assert_eq!(
            filter_scope_of(&ds, PublishScope::WholeFile, true).as_deref(),
            Some(WHOLE_FILE_FILTER_SENTENCE),
            "under Whole dataset an active filter carries the whole-file sentence"
        );
    }

    /// RECORDED MUTATION: `filter_scope_sentence`'s scope arm matching `WholeFile` instead of `ViewportBbox`.
    /// Observed at ec847095ccbebcfc7ebdec78b23a572e00b219de: this test FAILED by name at its filter-on `assert_eq!` (left: None, right: Some("[P6 placeholder] this bundle format ...")). Reverted.
    #[test]
    fn the_current_view_scope_carries_the_filter_scope_sentence_only_with_a_filter_active() {
        let d = workspace("filter-scope-current-view");
        let ds = fixture(&d, 20);
        let current_view = || PublishScope::ViewportBbox {
            bbox: JsBbox {
                xmin: 2_000_000.0,
                ymin: 1_000_000.0,
                xmax: 3_000_000.0,
                ymax: 1_500_000.0,
            },
        };

        assert_eq!(
            filter_scope_of(&ds, current_view(), false),
            None,
            "no active filter must mean no sentence"
        );
        assert_eq!(
            filter_scope_of(&ds, current_view(), true).as_deref(),
            Some(FILTER_SCOPE_SENTENCE),
            "under Current view an active filter carries the sentence"
        );
    }

    // ---------------------------------------------------------------------------------------
    // ADR-017's Exposure review, 2026-08-17, condition 1 -- the plain-outcome sentence
    // ---------------------------------------------------------------------------------------

    /// **The outcome sentence, ADR-017's Exposure review of 2026-08-17, condition 1**, as S-11 now
    /// has it: it names every noun the piece's own template names (folder, data partitions, the viewer
    /// page, a manifest) but **no destination**, which is not known until the picker answers, and
    /// never a row or partition NUMBER, because the summary has read no data and inventing one would be
    /// exactly the unmeasured claim ADR-018/docs/08 forbid.
    #[test]
    fn the_outcome_summary_names_no_destination_and_never_invents_a_row_or_partition_count() {
        let d = workspace("outcome-summary");
        let SummaryOutcome::Summary { summary: shown } = summary(&inputs_for(fixture(&d, 20)))
        else {
            panic!("no summary")
        };

        assert_eq!(shown.outcome_summary, OUTCOME_SUMMARY);
        for word in ["folder", "data partition", "viewer", "manifest"] {
            assert!(
                shown.outcome_summary.to_lowercase().contains(word),
                "outcome_summary missing {word:?}: {}",
                shown.outcome_summary
            );
        }
        assert!(
            !shown.outcome_summary.contains(['/', '\\']),
            "no destination is known yet: {}",
            shown.outcome_summary
        );
        // **Never an invented row/partition COUNT** -- not "no digit anywhere", but no
        // "<N> rows"/"<N> partition(s)" figure, because none is known when the summary is taken.
        let lower = shown.outcome_summary.to_lowercase();
        assert!(
            !has_counted_word(&lower, "row") && !has_counted_word(&lower, "partition"),
            "outcome_summary must carry no row/partition COUNT: {}",
            shown.outcome_summary
        );
    }

    /// Whether `text` contains a digit immediately (whitespace aside) preceding `word` (or its
    /// plural, since `word` -- "row"/"partition" -- is itself a prefix of the plural spelling) --
    /// i.e. a claimed COUNT, not merely the word itself (`the_outcome_summary_...`'s own test,
    /// above, wants "the selected rows" to pass and "10 rows" to fail).
    fn has_counted_word(text: &str, word: &str) -> bool {
        text.match_indices(word).any(|(i, _)| {
            text[..i]
                .trim_end()
                .chars()
                .next_back()
                .is_some_and(|c| c.is_ascii_digit())
        })
    }

    #[test]
    fn dataset_name_for_sanitizes_a_filename_stem() {
        let d = workspace("dataset-name");
        let path = d.join("my data (2026).parquet");
        write_geoparquet(
            &path,
            &FixtureSpec {
                features: 5,
                attributes: AttributeMode::CategoricalZone,
                crs_mode: CrsMode::DeclaredLv95,
                identity: IdentityMode::NativeUnique,
                ..Default::default()
            },
        )
        .unwrap();
        let ds = Dataset::open(&path).unwrap();
        let name = dataset_name_for(&ds);
        assert!(
            name.chars()
                .all(|c| c.is_ascii_alphanumeric() || c == '-' || c == '_' || c == '.'),
            "{name}"
        );
        assert!(!name.contains(' '), "{name}");
    }

    // ---------------------------------------------------------------------------------------
    // P2: progress + cancel
    // ---------------------------------------------------------------------------------------

    #[test]
    fn execute_with_progress_emits_every_phase_reached_stamped_with_the_right_attempt_id() {
        let (_guard, d, _log) = logged_workspace("progress-events");
        let inputs = inputs_for(fixture(&d, 50));
        // Stamped with the host-made key (step 4), the one the page's Cancel computes.
        let key = prepare_cancel_key("ds_progress");
        let phases: StdMutex<Vec<(String, &'static str)>> = StdMutex::new(Vec::new());
        let progress = EventProgress::new(key.clone(), |event: PublishProgressEvent| {
            phases
                .lock()
                .unwrap_or_else(|e| e.into_inner())
                .push((event.attempt_id, event.phase));
        });

        let digest = digest_of(&inputs);
        let dest = Some(d.join("out-progress"));
        let cancel = CancelToken::new();
        let grants = Mutex::new(GrantSet::new());
        let outcome = export_with_progress(
            &grants,
            &inputs,
            &digest,
            dest,
            &cancel,
            None,
            Some(&progress),
        );
        assert!(
            matches!(outcome, ExportOutcome::Success { .. }),
            "got {outcome:?}"
        );

        let recorded = phases.into_inner().unwrap_or_else(|e| e.into_inner());
        assert!(
            !recorded.is_empty(),
            "expected at least one phase event on a real successful publish"
        );
        assert!(
            recorded.iter().all(|(id, _)| id == &key),
            "every event must be stamped with THIS export's own key, never another's: {recorded:?}"
        );
        // Not the full fixed phase sequence (a future kernel-side phase addition/reordering is not
        // this shell test's contract to pin) — only that a real, late phase this run must reach on
        // a success actually crossed, proving the observer is wired into the real call, not a stub
        // that would pass on zero events too.
        let phase_names: Vec<&str> = recorded.iter().map(|(_, p)| *p).collect();
        assert!(phase_names.contains(&"writing-manifest"), "{phase_names:?}");
    }

    /// F8 (read-2 finding 8), the pin events of `run_export`: they are made in `run_export`, not in
    /// `export_with_progress`, so the test above (which reaches `export_with_progress` alone) never
    /// sees them. An export of an unpinned dataset through `run_export` emits the pin phase carrying
    /// the host-made key and the bytes hashed, then the publish phases carrying the same key and no
    /// bytes: every event under one key, the one the page's Cancel computes.
    // MUTATION: M-T1.
    // Observed over 5857fa847db85ea15b1142a02f8e6d835aa5e09f, observed by the worker of part A, applied alone, this one test run by exact name: in `run_export`, `attempt_id: pin_key.clone()` replaced by `attempt_id: String::new()`. It failed by name at its assertion "every event, pin and publish phases alike, carries the export's key": the pin event showed `attempt_id: ""`. Reverted.
    #[test]
    fn the_pin_events_of_an_export_carry_the_export_key_and_the_bytes() {
        let (_guard, d, _log) = logged_workspace("pin-events-key");
        let ds = Arc::new(unpinned_fixture(&d));
        assert!(ds.content_pin().is_none());
        let inputs = inputs_for(ds);
        let digest = digest_of(&inputs);
        let key = prepare_cancel_key("ds_pin_events");
        let events: Arc<StdMutex<Vec<PublishProgressEvent>>> = Arc::new(StdMutex::new(Vec::new()));
        let sink = events.clone();
        let rt = tokio::runtime::Builder::new_current_thread()
            .enable_time()
            .build()
            .unwrap();
        let outcome = rt
            .block_on(run_export(
                Arc::new(RunningPublishes::new()),
                Arc::new(Mutex::new(GrantSet::new())),
                key.clone(),
                inputs,
                digest,
                Some(d.join("out-pin-events")),
                || true,
                recording_log().0,
                move |event| sink.lock().unwrap_or_else(|e| e.into_inner()).push(event),
            ))
            .expect("the export ran");
        assert!(
            matches!(outcome, ExportOutcome::Success { .. }),
            "got {outcome:?}"
        );

        let events = events.lock().unwrap_or_else(|e| e.into_inner()).clone();
        let pin: Vec<&PublishProgressEvent> = events
            .iter()
            .filter(|e| e.phase == PIN_PHASE_LABEL)
            .collect();
        assert!(!pin.is_empty(), "no pin event reached the sink: {events:?}");
        assert!(
            events.iter().all(|e| e.attempt_id == key),
            "every event, pin and publish phases alike, carries the export's key: {events:?}"
        );
        assert!(
            pin.iter()
                .all(|e| e.bytes_done.is_some() && e.bytes_total.is_some()),
            "a pin event carries the bytes: {pin:?}"
        );
        let last = pin.last().unwrap();
        assert_eq!(
            last.bytes_done, last.bytes_total,
            "the last pin event reaches the total"
        );
        assert!(
            events
                .iter()
                .filter(|e| e.phase != PIN_PHASE_LABEL)
                .all(|e| e.bytes_done.is_none() && e.bytes_total.is_none()),
            "a publish-phase event carries no bytes: {events:?}"
        );
    }

    /// F8, the shown form of the two paths in `Success`: the destination and the audit log are resolved
    /// with the verbatim prefix on Windows (`\\?\C:\...`), which the page must never show
    /// (`display_path`). Both paths are the shown form and both name something that exists.
    // MUTATION: M-T2a.
    // Observed over 5857fa847db85ea15b1142a02f8e6d835aa5e09f, observed by the worker of part A, applied alone, this one test run by exact name: in the `Ok(outcome)` arm of `export_with_progress`, `bundle_path: display_path(&outcome.bundle_path)` replaced by `bundle_path: outcome.bundle_path.display().to_string()`. It failed by name at its check that a shown path has no verbatim prefix, with the message "bundle_path is shown with the verbatim prefix" and the path, which began with the prefix. Reverted.
    // MUTATION: M-T2b.
    // Observed over 5857fa847db85ea15b1142a02f8e6d835aa5e09f, observed by the worker of part A, applied alone, this one test run by exact name: `let audit_path = display_path(audit.path());` replaced by `let audit_path = audit.path().display().to_string();`. It failed by name at the same check, with the message "audit_path is shown with the verbatim prefix" and the path, which began with the prefix: the audit log's path is verbatim as the kernel gives it. Reverted.
    #[test]
    fn the_success_paths_are_in_the_shown_form() {
        let (_guard, d, _log) = logged_workspace("shown-form");
        let inputs = inputs_for(fixture(&d, 20));
        let outcome = export(&Mutex::new(GrantSet::new()), &inputs, &d.join("out-shown"));
        let ExportOutcome::Success {
            bundle_path,
            audit_path,
            ..
        } = outcome
        else {
            panic!("got {outcome:?}");
        };
        for (name, shown) in [("bundle_path", &bundle_path), ("audit_path", &audit_path)] {
            assert!(
                !shown.starts_with(r"\\?\"),
                "{name} is shown with the verbatim prefix: {shown}"
            );
            assert!(Path::new(shown).exists(), "{name} names nothing: {shown}");
        }
        assert!(bundle_path.ends_with("out-shown"), "{bundle_path}");
        assert!(audit_path.ends_with("audit.jsonl"), "{audit_path}");
    }

    /// F8, the values of `class_words`, `class_line` and `grantor`: the summary carries S-1 byte for
    /// byte, the class line as the kernel's three words (`OPERATION`, `OPERATION_CLASS`,
    /// `REVERSIBILITY_CLASS`), and the grantor as the principal the grant is minted for (kind, then
    /// id: here the operating-system user, set for this test), and the success repeats the grantor.
    // MUTATION: M-T3a.
    // Observed over 5857fa847db85ea15b1142a02f8e6d835aa5e09f, observed by the worker of part A, applied alone, this one test run by exact name: `PLAIN_CLASS_WORDS` loses the word "yourself" (`the folder yourself, but` becomes `the folder, but`). It failed by name at its `class_words` equality: left "...delete the folder, but...", right "...delete the folder yourself, but...". Reverted.
    // MUTATION: M-T3b.
    // Observed over 5857fa847db85ea15b1142a02f8e6d835aa5e09f, observed by the worker of part A, applied alone, this one test run by exact name: in `compose_summary`, the last two format arguments of the class line, `OPERATION_CLASS` and `REVERSIBILITY_CLASS`, swapped. It failed by name at its `class_line` equality: left "publish-static-bundle — class irreversible — 3", right "publish-static-bundle — class 3 — irreversible". Reverted.
    // MUTATION: M-T3c.
    // Observed over 5857fa847db85ea15b1142a02f8e6d835aa5e09f, observed by the worker of part A, applied alone, this one test run by exact name: in `compose_summary`, `grantor: format!("{} {}", principal.kind.as_str(), principal.id)` replaced by `grantor: principal.id.clone()`. It failed by name at the summary's `grantor` equality: left "tester-g3", right "os-user tester-g3". Reverted.
    // MUTATION: M-T3d.
    // Observed over 5857fa847db85ea15b1142a02f8e6d835aa5e09f, observed by the worker of part A, applied alone, this one test run by exact name: in the `Success` arm of `export_with_progress`, the same replacement, `grantor: principal.id.clone()`. It failed by name at the success's `grantor` equality, "the success names the same grantor": left "tester-g3", right "os-user tester-g3". Reverted.
    #[test]
    fn the_summary_and_the_success_carry_the_class_words_the_class_line_and_the_grantor() {
        let (_guard, d, _log) = logged_workspace("summary-values");
        let before = std::env::var("USERNAME").ok();
        std::env::set_var("USERNAME", "tester-g3");
        let inputs = inputs_for(fixture(&d, 20));
        let composed = summary(&inputs);
        let outcome = export(&Mutex::new(GrantSet::new()), &inputs, &d.join("out-values"));
        match before {
            Some(v) => std::env::set_var("USERNAME", v),
            None => std::env::remove_var("USERNAME"),
        }

        let SummaryOutcome::Summary { summary } = composed else {
            panic!("the summary was refused: {composed:?}");
        };
        assert_eq!(
            summary.class_words,
            "[P6 placeholder] This writes a new folder. The app cannot undo that. You can delete \
             the folder yourself, but that does not take back copies made of it. Nothing that exists is \
             replaced, and nothing is sent anywhere."
        );
        assert_eq!(
            summary.class_line,
            "publish-static-bundle — class 3 — irreversible"
        );
        assert_eq!(summary.grantor, "os-user tester-g3");
        let ExportOutcome::Success { grantor, .. } = outcome else {
            panic!("got {outcome:?}");
        };
        assert_eq!(
            grantor, "os-user tester-g3",
            "the success names the same grantor"
        );
    }

    #[test]
    fn running_publishes_cancel_is_a_lookup_not_an_error_on_a_miss() {
        let running = RunningPublishes::new();
        assert!(
            !running.cancel("nope"),
            "cancelling an id never inserted must not be an error, just false"
        );

        let token = CancelToken::new();
        assert!(running.try_insert("a".into(), token.clone()));
        assert_eq!(running.len(), 1);
        assert!(!token.is_cancelled());

        assert!(
            running.cancel("a"),
            "a known id must be found and cancelled"
        );
        assert!(
            token.is_cancelled(),
            "cancel() on the registry's own clone must flip the SAME token's flag"
        );

        running.remove("a");
        assert_eq!(running.len(), 0);
        assert!(
            !running.cancel("a"),
            "after remove, the same id is a miss again"
        );
    }

    // ---------------------------------------------------------------------------------------
    // P4: the real gap `e2e/publish.mjs` found -- nothing pinned before this fix
    // ---------------------------------------------------------------------------------------

    /// **Deliberately does NOT use the shared `fixture()` helper above**, because that helper
    /// pins the dataset itself (`fixture()`'s own body) -- which is exactly what hid this bug from
    /// every P1/P2/P3 unit test. This dataset starts genuinely unpinned, the way `open_dataset`
    /// actually leaves one.
    fn unpinned_fixture(dir: &Path) -> Dataset {
        let path = dir.join("parcels.parquet");
        write_geoparquet(
            &path,
            &FixtureSpec {
                features: 10,
                attributes: AttributeMode::CategoricalZone,
                crs_mode: CrsMode::DeclaredLv95,
                identity: IdentityMode::NativeUnique,
                ..Default::default()
            },
        )
        .unwrap();
        Dataset::open(&path).unwrap()
    }

    #[test]
    fn ensure_pinned_pins_an_unpinned_dataset_and_is_idempotent_on_an_already_pinned_one() {
        let d = workspace("ensure-pinned");
        let ds = unpinned_fixture(&d);
        assert!(
            ds.content_pin().is_none(),
            "a freshly opened dataset starts unpinned"
        );

        ensure_pinned(&ds, &CancelToken::new()).expect("pins successfully");
        let first_hash = ds
            .content_pin()
            .expect("a pin now exists")
            .hash()
            .to_string();
        assert!(!first_hash.is_empty());

        // A second call on an already-pinned dataset must not replace the pin (real IO/CPU cost;
        // `ensure_pinned`'s own doc comment: "once, idempotently").
        ensure_pinned(&ds, &CancelToken::new()).expect("a second call is a no-op, not an error");
        assert_eq!(
            ds.content_pin().unwrap().hash().to_string(),
            first_hash,
            "the existing pin must be left alone, never recomputed"
        );
    }

    /// The regression itself, proven through the module's own real code path, on a dataset nothing
    /// pinned -- this is what `SourceNotPinned` looked like to every real operator before that fix,
    /// and what the export command must never do again.
    ///
    /// **Re-pointed by G3, not weakened.** The pin-free half is `publish::preflight` itself, which
    /// refuses an unpinned request; the export is the shipped path the command takes -- it pins, then
    /// exports. Both halves are asserted here, so the pair cannot silently drift apart.
    #[test]
    fn an_unpinned_dataset_still_refuses_through_the_pin_free_path_but_the_export_now_pins_it() {
        let (_guard, d, _log) = logged_workspace("unpinned-refuses");
        let ds = Arc::new(unpinned_fixture(&d));
        let inputs = inputs_for(ds.clone());

        // The pin-free tail, unchanged: no pin, `SourceNotPinned`.
        let refused = publish::preflight(&inputs.request(d.join("out-pinless")))
            .err()
            .expect("preflight must refuse an unpinned source");
        assert!(
            refused.refusal_detail().contains("pin"),
            "{}",
            refused.refusal_detail()
        );
        assert!(
            ds.content_pin().is_none(),
            "the refusing path must not have pinned anything"
        );

        // The export, the same shipped path the command takes -- it pins, then exports.
        let outcome = export(&Mutex::new(GrantSet::new()), &inputs, &d.join("out"));
        assert!(
            matches!(outcome, ExportOutcome::Success { .. }),
            "the export must pin an unpinned dataset itself, got {outcome:?}"
        );
        assert!(
            ds.content_pin().is_some(),
            "...and the pin it took must actually be held"
        );
    }

    // ---------------------------------------------------------------------------------------
    // MF2 (this batch's reviewer gate): the pin-progress emission gate.
    // ---------------------------------------------------------------------------------------

    /// The bound itself, at the shape `content_hash_observed` actually produces: one observation per
    /// 1 MiB read, over a total that is NOT a multiple of the emit interval (the 5 GB hero fixture's
    /// own byte count, `kernel/RESULTS.md` fifth section's fixture table: 5,004,376,705 B).
    ///
    /// Three properties, all load-bearing: at most one event per `PIN_PROGRESS_EMIT_INTERVAL_BYTES`
    /// read (so the count is bounded by the file's own size divided by the interval, plus the two
    /// always-crossing observations), the FIRST observation crosses, so the panel's Cancel control
    /// is up after one chunk rather than after 64 MiB, and the FINAL one crosses, so the readout
    /// ends at `total / total` rather than at whatever multiple of the interval came last. Delete
    /// the `bytes_done >= bytes_total` branch in `pin_progress_should_emit` and the final-observation
    /// assertion below fails; delete the `last_emitted == 0` branch and the first-observation
    /// assertion below fails.
    #[test]
    fn the_pin_progress_gate_bounds_the_event_count_and_always_emits_the_final_observation() {
        const TOTAL: u64 = 5_004_376_705; // the docs/07 hero fixture's own length
        const CHUNK: u64 = 1 << 20; // `index::content_hash_observed`'s own read buffer

        let mut emitted: Vec<u64> = Vec::new();
        let mut last_emitted = 0u64;
        let mut done = 0u64;
        while done < TOTAL {
            done = (done + CHUNK).min(TOTAL);
            if pin_progress_should_emit(done, TOTAL, last_emitted) {
                last_emitted = done;
                emitted.push(done);
            }
        }

        // The ungated shape, stated as arithmetic rather than asserted from memory:
        // 5,004,376,705 B / 1,048,576 B = 4,772 full buffers + a 572,033 B tail = 4,773 callbacks,
        // each of which used to become a Tauri event, a `setState` and a render.
        let observations = TOTAL.div_ceil(CHUNK);
        assert_eq!(observations, 4_773);
        // `+ 2`, not `+ 1`: the two observations that cross outside the step rule are the first one
        // and the final one (`pin_progress_should_emit`'s own doc comment, cases 1 and 2).
        let bound = TOTAL / PIN_PROGRESS_EMIT_INTERVAL_BYTES + 2;
        assert!(
            (emitted.len() as u64) <= bound,
            "at most one event per {PIN_PROGRESS_EMIT_INTERVAL_BYTES} B read, plus the first and the final one: got {} for a bound of {bound}",
            emitted.len()
        );
        assert_eq!(
            *emitted.first().unwrap(),
            CHUNK,
            "the first observation must always cross -- it is what puts the panel's Cancel control up"
        );
        assert_eq!(
            *emitted.last().unwrap(),
            TOTAL,
            "the final observation must always cross, whatever the step arithmetic says"
        );
        assert!(emitted
            .windows(2)
            .all(|w| w[1] - w[0] >= PIN_PROGRESS_EMIT_INTERVAL_BYTES || w[1] == TOTAL));
    }

    #[test]
    fn the_pin_progress_gate_holds_back_everything_inside_one_interval() {
        // Every case here is AFTER something has already been emitted (`last_emitted != 0`); the
        // first observation's own always-crosses rule is the test below this one.
        assert!(
            !pin_progress_should_emit(2 << 20, 5_000_000_000, 1 << 20),
            "1 MiB past the first event"
        );
        assert!(
            !pin_progress_should_emit(64 << 20, 5_000_000_000, 1 << 20),
            "one MiB short of the interval"
        );
        assert!(
            pin_progress_should_emit(65 << 20, 5_000_000_000, 1 << 20),
            "exactly the interval"
        );
        // A short final read lands nowhere near an interval boundary and must still cross.
        assert!(
            pin_progress_should_emit(100, 100, 50),
            "the tail of a file smaller than one read buffer"
        );
        assert!(
            pin_progress_should_emit(5_004_376_705, 5_004_376_705, 5_003_804_672),
            "the last MiB of the hero fixture, well inside the interval since the previous event"
        );
        // A `bytes_total` of 0 (unreadable metadata) has no final observation to recognize; the step
        // rule alone governs, and the bound still holds.
        assert!(!pin_progress_should_emit(2 << 20, 0, 1 << 20));
        assert!(pin_progress_should_emit(65 << 20, 0, 1 << 20));
    }

    /// **The first observation always crosses** — the reviewer's re-review, one-line case 1.
    ///
    /// `PublishPanel.tsx`'s `cancelControlVisible` renders the Cancel control only once a pin-phase
    /// event has arrived (its criterion is `state.phase !== null`), so what this rule buys is
    /// operator-visible: Cancel is up after the FIRST chunk the hash loop reads, not after the first
    /// 64 MiB. A statement about which observations cross, not about when anything happens in time —
    /// nothing here is measured (ADR-018: no rate, no ETA, and this is neither).
    ///
    /// Mutation: delete the `last_emitted == 0` branch from `pin_progress_should_emit` and every
    /// assertion in this test fails.
    #[test]
    fn the_first_observation_always_crosses_so_cancel_is_up_after_the_first_chunk() {
        const CHUNK: u64 = 1 << 20; // `index::content_hash_observed`'s own read buffer

        assert!(
            pin_progress_should_emit(CHUNK, 5_004_376_705, 0),
            "one 1 MiB chunk into the 5 GB hero fixture, nothing emitted yet"
        );
        // The same, for a source whose length could not be read at all.
        assert!(
            pin_progress_should_emit(CHUNK, 0, 0),
            "unreadable metadata does not suppress the first event"
        );
        // And it is the FIRST one only: the chunk after it is back under the step rule.
        assert!(!pin_progress_should_emit(2 * CHUNK, 5_004_376_705, CHUNK));
    }

    /// **A source that grows past its open-time total emits once** — the reviewer's re-review,
    /// one-line case 2's guard.
    ///
    /// `content_hash_observed` reads the length once at open time via `File::metadata` and never
    /// re-measures (that function's own doc comment), so a file appended to while it is being hashed
    /// keeps producing observations after `bytes_done` has passed `bytes_total`. Without
    /// `last_emitted < bytes_total` on the final-observation branch, EVERY one of those crosses —
    /// the per-chunk flood MF2 exists to prevent, on exactly the tail where the bound is supposed to
    /// hold.
    ///
    /// Mutation: delete `&& last_emitted < bytes_total` and the over-total count below is 11, not 1.
    #[test]
    fn a_source_that_grows_past_its_open_time_total_emits_the_final_observation_once() {
        const CHUNK: u64 = 1 << 20;
        const TOTAL: u64 = 100 << 20; // the length at open time
        const GREW_TO: u64 = 110 << 20; // what the hash loop actually reads

        let mut over_total: Vec<u64> = Vec::new();
        let mut last_emitted = 0u64;
        let mut done = 0u64;
        while done < GREW_TO {
            done += CHUNK;
            if pin_progress_should_emit(done, TOTAL, last_emitted) {
                last_emitted = done;
                if done >= TOTAL {
                    over_total.push(done);
                }
            }
        }

        assert_eq!(
            over_total,
            vec![TOTAL],
            "exactly one observation crosses at or past the open-time total, and it is the crossing one"
        );
    }

    // ---------------------------------------------------------------------------------------
    // M4 (this batch's reviewer gate): the registry entry a finished export must not leave behind.
    // ---------------------------------------------------------------------------------------

    /// The export key is reachable WHILE the body runs and absent after it returns -- **whatever
    /// the outcome**, which is why this runs the same assertion over a refusal, a cancellation and a
    /// taken name. Delete `running.remove(key)` from `run_exclusive` and the first case fails.
    // RECORDED MUTATION: a_registered_cancel_key_is_gone_from_running_publishes_after_any_outcome.
    // Observed over 71b7c7e301e54b9c33ebf92e1ae8614b10c63c31 on the uncommitted tree of the commit before phase 2, applied alone, this one test run by exact name: `running.remove(key)` deleted from `run_exclusive`. It failed by name at its assertion that a finished export leaves no entry behind, "a finished export must leave no entry behind" (left: 1, right: 0), in its first case. Reverted.
    #[tokio::test]
    async fn a_registered_cancel_key_is_gone_from_running_publishes_after_any_outcome() {
        for outcome in [
            ExportOutcome::Refused {
                message: "refused".into(),
            },
            ExportOutcome::Cancelled,
            ExportOutcome::NameTaken,
        ] {
            let running = RunningPublishes::new();
            let key = prepare_cancel_key("ds_abc123");
            let (registry, lookup) = (&running, key.as_str());
            let returned = run_exclusive(&running, &key, move |cancel| async move {
                assert!(
                    registry.cancel(lookup),
                    "the token must be reachable under its own key while the body runs"
                );
                assert!(
                    cancel.is_cancelled(),
                    "...and that lookup must reach THIS token, not a copy"
                );
                outcome
            })
            .await;
            assert!(
                matches!(
                    returned,
                    Some(
                        ExportOutcome::Refused { .. }
                            | ExportOutcome::Cancelled
                            | ExportOutcome::NameTaken
                    )
                ),
                "the body's own value is returned unchanged"
            );
            assert_eq!(
                running.len(),
                0,
                "a finished export must leave no entry behind -- a later cancel under the same key \
                 would otherwise 'cancel' something already over"
            );
            assert!(
                !running.cancel(&key),
                "and the key must no longer resolve to anything"
            );
        }
    }

    // ---------------------------------------------------------------------------------------
    // Reviewer gate (S1): the 64-grant ceiling never applies to a real session
    // ---------------------------------------------------------------------------------------

    /// **S1, this cut's own reviewer gate**: before `export_with_progress` evicted a consumed
    /// grant (`GrantSet::remove_matching`), the SAME shared `GrantSet` this shell keeps for its
    /// whole session (unlike `publish-bundle`'s one-grant-one-process shape) only ever grew, and
    /// the 65th export in a session refused `GrantCeilingExceeded` forever. Seventy real exports,
    /// all against ONE shared `grants` (mirroring the shell's own managed state, which is exactly
    /// one `Mutex<GrantSet>` for the whole app), all succeeding, is the regression test:
    /// `MAX_GRANTS` is 64, so a 65th-or-later success here is only possible because consumed
    /// grants stopped accumulating.
    #[test]
    fn seventy_sequential_prepare_execute_cycles_never_hit_the_grant_ceiling() {
        let (_guard, d, _log) = logged_workspace("seventy-cycles");
        let grants = Mutex::new(GrantSet::new());
        let inputs = inputs_for(fixture(&d, 10));

        const CYCLES: usize = 70; // > MAX_GRANTS (64, spatial_kernel::permission::MAX_GRANTS)
        for i in 0..CYCLES {
            let outcome = export(&grants, &inputs, &d.join(format!("out-{i}")));
            assert!(
                matches!(outcome, ExportOutcome::Success { .. }),
                "export #{i} did not succeed (a GrantSet-ceiling regression?): {outcome:?}"
            );
        }
    }

    // ---------------------------------------------------------------------------------------
    // RELEASE-0.1 item 10 (DECISIONS-PENDING entry 7's ruled pre-fix): the cancellable,
    // progress-reported pin phase, and the ADR-025 checks reordered ahead of it.
    // ---------------------------------------------------------------------------------------

    /// **Typed outcome, no side effect (ADR-006: the pin is not a side effect).** A pre-cancelled
    /// token — deterministic, no timing race, the same style `engine/src/pin.rs`'s own
    /// `a_cancelled_pin_is_a_typed_cancellation_and_not_a_partial_hash` uses — so the fixture size
    /// does not matter: `content_hash_observed`'s own cancellation check runs before the first
    /// read either way.
    ///
    /// **No audit record, and that absence is asserted**: the pin phase runs before the grant is
    /// minted and before `AuditLog::open_for`, so a cancelled pin leaves no grant and no audit file
    /// (`boundary::execute`'s own "what is not audited" enumeration is scoped to refusals the
    /// boundary itself can reach, and this cancellation happens before the boundary is called).
    #[test]
    fn cancel_during_the_pin_phase_produces_a_typed_cancelled_outcome_with_no_side_effect() {
        let (_guard, d, log) = logged_workspace("cancel-during-pin");
        let ds = Arc::new(unpinned_fixture(&d));
        let inputs = inputs_for(ds.clone());
        let digest = digest_of(&inputs);
        let grants = Mutex::new(GrantSet::new());
        let dest = d.join("out");

        let cancel = CancelToken::new();
        cancel.cancel();
        let outcome = export_with_progress(
            &grants,
            &inputs,
            &digest,
            Some(dest.clone()),
            &cancel,
            None,
            None,
        );
        assert!(
            matches!(outcome, ExportOutcome::Cancelled),
            "got {outcome:?}"
        );
        assert!(
            ds.content_pin().is_none(),
            "a cancelled pin must leave content_pin() None -- nothing was written or hashed to completion"
        );
        assert_eq!(
            grants.lock().unwrap().len(),
            0,
            "no grant may be minted for a cancelled pin"
        );
        assert!(!log.exists() && !dest.exists());
    }

    /// The pin phase's own progress report, wired end to end through `export_with_progress` (the
    /// fixture-level version of `engine/src/index.rs`'s own
    /// `a_progress_observed_hash_reports_monotone_bytes_ending_at_the_total`, one layer up, through
    /// the function the export command actually calls) — and proof that a successful pin still
    /// reaches a finished export, unaffected by the pin-free check running first.
    #[test]
    fn export_with_progress_reports_the_pin_phase_and_still_reaches_a_finished_export() {
        let (_guard, d, _log) = logged_workspace("prepare-with-progress");
        let ds = Arc::new(unpinned_fixture(&d));
        assert!(ds.content_pin().is_none());
        let inputs = inputs_for(ds.clone());
        let digest = digest_of(&inputs);
        let grants = Mutex::new(GrantSet::new());

        let mut seen: Vec<(u64, u64)> = Vec::new();
        let outcome = export_with_progress(
            &grants,
            &inputs,
            &digest,
            Some(d.join("out")),
            &CancelToken::new(),
            Some(&mut |done, total| seen.push((done, total))),
            None,
        );
        assert!(
            matches!(outcome, ExportOutcome::Success { .. }),
            "got {outcome:?}"
        );
        assert!(
            !seen.is_empty(),
            "the pin phase must report at least one progress callback"
        );
        assert_eq!(
            seen.last().unwrap().0,
            seen.last().unwrap().1,
            "the last report must end exactly at the total: {seen:?}"
        );
        assert!(
            seen.windows(2).all(|w| w[0].0 <= w[1].0),
            "bytes_done must be monotone non-decreasing: {seen:?}"
        );
        assert!(ds.content_pin().is_some(), "the pin must actually have run");
    }

    /// **The reordering itself, on this suite's own 20-feature fixture.** A source that
    /// forbids redistribution is a pin-free refusal (`publish::preflight_pinless`'s own license
    /// check, which runs before the ceiling check and needs no pin either) — `export_with_progress`
    /// must reach it WITHOUT ever pinning the dataset. `kernel/tests/publish.rs`'s own
    /// `a_dataset_whose_verified_row_count_exceeds_max_features_refuses_before_any_hash_is_taken`
    /// (`#[ignore]`d, release-mode only) proves the same property for the ADR-025 feature ceiling
    /// specifically, on the multi-million-row fixture that ceiling needs and this crate's own suite
    /// does not build; this one proves the general mechanism — the pin-free path — on a fixture that
    /// is built in every `cargo test`.
    #[test]
    fn a_license_refusal_reaches_export_with_progress_before_any_pin_is_taken() {
        let (_guard, d, log) = logged_workspace("license-refusal-before-pin");
        let path = d.join("forbidden.parquet");
        write_geoparquet(
            &path,
            &FixtureSpec {
                features: 20,
                attributes: AttributeMode::CategoricalZone,
                crs_mode: CrsMode::DeclaredLv95,
                identity: IdentityMode::NativeUnique,
                license: spatial_engine::fixture::LicenseMode::ForbidsRedistribution,
                ..Default::default()
            },
        )
        .unwrap();
        let ds = Arc::new(Dataset::open(&path).unwrap()); // deliberately NOT pinned
        assert!(ds.content_pin().is_none());

        let grants = Mutex::new(GrantSet::new());
        let inputs = inputs_for(ds.clone());
        let cancel = CancelToken::new();
        let dest = Some(d.join("out"));
        let outcome = export_with_progress(&grants, &inputs, "sha256:x", dest, &cancel, None, None);
        match outcome {
            ExportOutcome::Refused { message } => {
                assert!(message.contains("forbid"), "{message}");
            }
            other => panic!("expected a license refusal, got {other:?}"),
        }
        assert!(
            ds.content_pin().is_none(),
            "the whole point: a pin-free refusal must never take a pin as a side effect"
        );
        assert_eq!(
            grants.lock().unwrap().len(),
            0,
            "no grant for a refused export"
        );
        assert!(!log.exists() && !d.join("out").exists());
    }

    /// **K-5 (`engine/MULTIPOLYGON-MP1-PREREGISTRATION.md` section 4; ADR-034 Decision 10).** F-1,
    /// the engine's own multipolygon fixture, through the shell's real export path: a dataset whose
    /// encoding is `geoarrow.multipolygon` is a pin-free refusal that carries its typed code
    /// (`publish.geometry_encoding_not_publishable`, the same `refusal_detail` form the shell parses
    /// for every other publish refusal), never takes a pin as a side effect and leaves no destination. The refusal is the kernel's own preflight, reached through
    /// this crate's `export_with_progress`, so the shell proves the code arrives at the shell
    /// boundary and not only inside the kernel (`kernel/tests/publish.rs`, K-2).
    ///
    /// RECORDED MUTATION: in `kernel/src/publish/mod.rs`, move the encoding check out of
    /// `preflight_pinless_parts` and into the pinned `preflight`, after the content pin is required.
    /// `export_with_progress` then takes the pin before refusing, and this test fails by name at
    /// the no-pin assertion.
    ///
    /// Observed over `ac538440` on the uncommitted tree of the shell commit:
    /// `a_multipolygon_encoded_dataset_reaches_prepare_refused_with_its_typed_code_before_any_pin_is_taken`
    /// FAILED by name at the no-pin assertion with the mutation applied, then reverted.
    #[test]
    fn a_multipolygon_encoded_dataset_reaches_prepare_refused_with_its_typed_code_before_any_pin_is_taken(
    ) {
        use spatial_engine::fixture::{
            multipolygon_f1_rows, DeclaredTypes, GeometryMode, E_LO, N_LO,
        };

        let d = workspace("multipolygon-refusal-before-pin");
        let path = d.join("f1.parquet");
        write_geoparquet(
            &path,
            &FixtureSpec {
                geometry: GeometryMode::Rows(multipolygon_f1_rows([E_LO, N_LO], 10.0)),
                with_covering_bbox: false,
                declared_types: DeclaredTypes::Json(r#"["MultiPolygon"]"#.to_string()),
                attributes: AttributeMode::CategoricalZone,
                crs_mode: CrsMode::DeclaredLv95,
                identity: IdentityMode::NativeUnique,
                ..Default::default()
            },
        )
        .unwrap();
        let ds = Arc::new(Dataset::open(&path).unwrap()); // deliberately NOT pinned
        assert!(ds.content_pin().is_none());

        let grants = Mutex::new(GrantSet::new());
        let inputs = inputs_for(ds.clone());
        let cancel = CancelToken::new();
        let dest = Some(d.join("out"));
        let outcome = export_with_progress(&grants, &inputs, "sha256:x", dest, &cancel, None, None);
        match outcome {
            ExportOutcome::Refused { message } => {
                assert!(
                    message.starts_with("publish.geometry_encoding_not_publishable: "),
                    "{message}"
                );
            }
            other => panic!("expected the geometry-encoding refusal, got {other:?}"),
        }
        assert!(
            ds.content_pin().is_none(),
            "a pin-free refusal must never take a pin as a side effect"
        );
        assert_eq!(
            grants.lock().unwrap().len(),
            0,
            "no grant may be minted for a refused export"
        );
        assert!(
            !d.join("out").exists(),
            "a refused export leaves no destination"
        );
    }

    /// **S-U1 (`governance/forms/kernel/PUBLISH-SESSION-TIER-IDENTITY-PREREGISTRATION.md` section
    /// 4, row R3).** FX-S, the form's 200-feature file with a foreign-key column and no `id`
    /// column, opened with no CRS assertion and no declared identity, so the open admits the
    /// session tier (`kernel/tests/publish_identity_tier.rs`, K-U1, opens the same file the same
    /// way through `Catalog::open_cancellable`). Through this crate's `export_with_progress`, in
    /// both scopes, a dataset on the session tier is a pin-free refusal that carries its typed code
    /// (`publish.session_identity_not_publishable`, the `refusal_detail` form the shell parses for
    /// every other publish refusal), never takes a pin as a side effect,
    /// and leaves no destination. The refusal is the kernel's own preflight, reached through the
    /// shell's real export path with an unpinned dataset and no grant or approval of the test's
    /// making, so the shell proves the code arrives at the shell boundary and not only inside the
    /// kernel.
    ///
    /// RECORDED MUTATION: in `kernel/src/publish/mod.rs`, move the session-tier check out of
    /// `preflight_pinless_parts` and into the pinned `preflight`, after the content pin is
    /// required. `export_with_progress` then takes the pin before refusing, and this test fails by
    /// name at the no-pin assertion.
    ///
    /// OBSERVED at e5a96db74b634ec51777c9e359213720bd6ca88c, with the mutation applied alone:
    /// `a_session_tier_dataset_reaches_prepare_refused_with_its_typed_code_before_any_pin_is_taken_in_both_scopes`
    /// FAILED by name at the no-pin assertion, with the message
    /// `whole-file: a pin-free refusal must never take a pin as a side effect`, then reverted.
    #[test]
    fn a_session_tier_dataset_reaches_prepare_refused_with_its_typed_code_before_any_pin_is_taken_in_both_scopes(
    ) {
        use spatial_engine::fixture::{E_LO, N_LO};

        let scopes = [
            ("whole-file", PublishScope::WholeFile),
            (
                "current-view",
                PublishScope::ViewportBbox {
                    bbox: JsBbox {
                        xmin: E_LO,
                        ymin: N_LO,
                        xmax: E_LO + 160.0,
                        ymax: N_LO + 160.0,
                    },
                },
            ),
        ];
        for (label, scope) in scopes {
            let d = workspace(&format!("session-tier-refusal-before-pin-{label}"));
            let path = d.join("fx-s.parquet");
            write_geoparquet(
                &path,
                &FixtureSpec {
                    features: 200,
                    attributes: AttributeMode::CategoricalZone,
                    crs_mode: CrsMode::DeclaredLv95,
                    identity: IdentityMode::ForeignKeyColumn,
                    ..Default::default()
                },
            )
            .unwrap();
            let ds = Arc::new(Dataset::open(&path).unwrap()); // deliberately NOT pinned
            assert!(
                ds.identity().source().is_session_ordinal(),
                "{label}: FX-S must be on the session tier for this test to prove anything"
            );
            assert!(ds.content_pin().is_none());

            let grants = Mutex::new(GrantSet::new());
            let inputs = ExportInputs::new(
                ds.clone(),
                STYLE.into(),
                scope,
                false,
                viewer(),
                viewer_license(),
            );
            let cancel = CancelToken::new();
            let dest = Some(d.join("out"));
            let outcome =
                export_with_progress(&grants, &inputs, "sha256:x", dest, &cancel, None, None);
            match outcome {
                ExportOutcome::Refused { message } => {
                    assert!(
                        message.starts_with("publish.session_identity_not_publishable: "),
                        "{label}: {message}"
                    );
                }
                other => panic!("{label}: expected the session-tier refusal, got {other:?}"),
            }
            assert!(
                ds.content_pin().is_none(),
                "{label}: a pin-free refusal must never take a pin as a side effect"
            );
            assert_eq!(
                grants.lock().unwrap().len(),
                0,
                "{label}: no grant may be minted for a refused export"
            );
            assert!(
                !d.join("out").exists(),
                "{label}: a refused export leaves no destination"
            );
        }
    }

    #[test]
    fn an_execute_time_publish_refusal_carries_its_typed_code_and_a_permission_refusal_does_not() {
        let (_guard, d, _log) = logged_workspace("execute-typed-code");
        let inputs = inputs_for(fixture(&d, 20));
        let digest = digest_of(&inputs);
        let grants = Mutex::new(GrantSet::new());

        let cancel = CancelToken::new();
        cancel.cancel();
        let dest = Some(d.join("out-cancelled"));
        let outcome = export_with_progress(&grants, &inputs, &digest, dest, &cancel, None, None);
        let ExportOutcome::Refused { message } = outcome else {
            panic!("got {outcome:?}")
        };
        assert_eq!(
            message,
            format!(
                "publish.cancelled: {}",
                spatial_kernel::publish::PublishError::Cancelled
            )
        );
        assert!(
            !d.join("out-cancelled").exists(),
            "a cancelled publish leaves no destination"
        );

        // A permission refusal (the typed-phrase one went with the phrase): a picked destination
        // whose parent cannot be resolved.
        let lost = Some(d.join("no-such-parent").join("out"));
        let outcome = export_with_progress(
            &grants,
            &inputs,
            &digest,
            lost,
            &CancelToken::new(),
            None,
            None,
        );
        let ExportOutcome::Refused { message } = outcome else {
            panic!("got {outcome:?}")
        };
        assert!(
            !message.starts_with("publish."),
            "a permission refusal stays untyped: {message}"
        );
    }

    #[test]
    fn a_pin_phase_engine_failure_refuses_as_publish_engine() {
        let d = workspace("pin-phase-engine");
        let ds = Arc::new(unpinned_fixture(&d));
        std::fs::remove_file(d.join("parcels.parquet")).unwrap();
        let expected = ds
            .pin_content_observed(&CancelToken::new(), None)
            .expect_err("the source is gone, so hashing must fail")
            .to_string();
        let grants = Mutex::new(GrantSet::new());
        let inputs = inputs_for(ds.clone());
        let cancel = CancelToken::new();
        let dest = Some(d.join("out"));
        let outcome = export_with_progress(&grants, &inputs, "sha256:x", dest, &cancel, None, None);
        let ExportOutcome::Refused { message } = outcome else {
            panic!("got {outcome:?}")
        };
        let rest = message
            .strip_prefix("publish.engine: ")
            .unwrap_or_else(|| panic!("no publish.engine prefix: {message}"));
        assert_eq!(rest, expected);
        assert!(!rest.starts_with("publish."));
        assert!(ds.content_pin().is_none());
        assert_eq!(grants.lock().unwrap().len(), 0);
    }

    // ---------------------------------------------------------------------------------------
    // publish-attempt-lifecycle-src-tauri: the grants lock, the registry, the exit drain
    // ---------------------------------------------------------------------------------------

    use std::sync::atomic::Ordering::SeqCst;

    /// Holds one execute inside `publish_prepared` -- at its first `verifying-source` event, after
    /// staging exists and before the first cancel check -- on a two-party barrier. No sleep, no
    /// timing: the controlling side calls [`Park::wait_parked`], looks, then [`Park::release`].
    struct Park {
        barrier: std::sync::Barrier,
        parked: std::sync::atomic::AtomicBool,
    }

    /// Dropped by the executing thread: if the execute ended (or panicked) without ever parking,
    /// it takes both rendezvous itself, so the controlling side can never hang.
    struct Settle<'a>(&'a Park);

    impl Park {
        fn new() -> Self {
            Self {
                barrier: std::sync::Barrier::new(2),
                parked: std::sync::atomic::AtomicBool::new(false),
            }
        }
        fn progress(&self, attempt_id: &str) -> impl publish::PublishProgress + '_ {
            EventProgress::new(attempt_id.to_string(), move |e: PublishProgressEvent| {
                if e.phase == "verifying-source" && !self.parked.swap(true, SeqCst) {
                    self.barrier.wait();
                    self.barrier.wait();
                }
            })
        }
        fn settle(&self) -> Settle<'_> {
            Settle(self)
        }
        fn wait_parked(&self) {
            self.barrier.wait();
        }
        fn release(&self) {
            self.barrier.wait();
        }
        fn reached(&self) -> bool {
            self.parked.load(SeqCst)
        }
    }

    impl Drop for Settle<'_> {
        fn drop(&mut self) {
            if !self.0.parked.swap(true, SeqCst) {
                self.0.barrier.wait();
                self.0.barrier.wait();
            }
        }
    }

    /// F1 + F2: while export A is parked inside `publish_prepared`, the shared grants mutex is
    /// free, and a concurrent export of an unrelated dataset (F2, a second fixture in a
    /// sub-directory) completes. The barrier is released before any assertion, and the second export
    /// starts only after `try_lock` has proved the mutex free, so no mutation can hang this test.
    // RECORDED MUTATION: a_concurrent_prepare_is_not_held_behind_a_running_publishs_grant_lock, M2, observed at c92b17b: in execute_with_progress [now `export_with_progress`], the guard held across boundary::execute (the base shape).
    // It failed at its try_lock assertion, "try_lock found the shared grants mutex held while publish_prepared ran". Reverted.
    // P0: at the base, ff57832, it failed at the same assertion (commit 6035fe7).
    #[test]
    fn a_concurrent_prepare_is_not_held_behind_a_running_publishs_grant_lock() {
        let (_guard, d, _log) = logged_workspace("park-grants-lock");
        let inputs = inputs_for(fixture(&d, 50));
        let digest = digest_of(&inputs);
        let key = prepare_cancel_key("ds_park");
        let grants = Mutex::new(GrantSet::new());
        let second_dir = d.join("second");
        std::fs::create_dir_all(&second_dir).unwrap();
        let second_inputs = inputs_for(fixture(&second_dir, 50));

        let park = Park::new();
        let progress = park.progress(&key);
        let (lock_free, second, first) = std::thread::scope(|s| {
            let a = s.spawn(|| {
                let _settle = park.settle();
                let dest = Some(d.join("out-park"));
                let cancel = CancelToken::new();
                let (g, i, dg, p) = (&grants, &inputs, &digest, &progress);
                export_with_progress(g, i, dg, dest, &cancel, None, Some(p))
            });
            park.wait_parked();
            let lock_free = grants.try_lock().is_ok();
            let second =
                lock_free.then(|| export(&grants, &second_inputs, &second_dir.join("out-second")));
            park.release();
            (lock_free, second, a.join().unwrap())
        });

        assert!(park.reached(), "the export never reached its parking point");
        assert!(
            lock_free,
            "try_lock found the shared grants mutex held while publish_prepared ran"
        );
        assert!(
            matches!(second, Some(ExportOutcome::Success { .. })),
            "got {second:?}"
        );
        assert!(
            matches!(first, ExportOutcome::Success { .. }),
            "got {first:?}"
        );
    }

    /// F4, R11: while a call holds an export key, a second export of the same dataset answers
    /// `ExportRunning`, runs nothing, creates nothing and removes nothing; the registered token is
    /// still the first call's.
    // MUTATION: R11.
    // Observed over 71b7c7e301e54b9c33ebf92e1ae8614b10c63c31 on the uncommitted tree of the commit before phase 2, applied alone, this one test run by exact name: in `run_exclusive`, the three lines that return `None` when `try_insert` fails replaced by `running.remove(key); let _ = running.try_insert(key.to_string(), cancel.clone());` (a registration that replaces). It failed by name at its first assertion, "the second call must be refused": the second export ran in full and returned `Ok(Success { .. })`. Reverted. This replaces the earlier recorded mutation, which named a function that is gone.
    #[test]
    fn a_second_export_of_a_running_dataset_runs_nothing_and_leaves_the_running_token() {
        let (_guard, d, _log) = logged_workspace("second-export");
        let inputs = inputs_for(fixture(&d, 20));
        let digest = digest_of(&inputs);
        let dest = d.join("out-second");
        let running = Arc::new(RunningPublishes::new());
        let grants = Arc::new(Mutex::new(GrantSet::new()));
        let key = prepare_cancel_key("ds_second");
        let rt = tokio::runtime::Builder::new_current_thread()
            .enable_time()
            .build()
            .unwrap();

        let (registry, shared) = (running.clone(), (grants.clone(), key.clone(), dest.clone()));
        let first = rt.block_on(run_exclusive(&running, &key, |first_token| async move {
            let (grants, key, dest) = shared;
            let emit = |_event: PublishProgressEvent| {};
            let second = run_export(
                registry.clone(),
                grants,
                key.clone(),
                inputs,
                digest,
                Some(dest),
                || true,
                recording_log().0,
                emit,
            )
            .await;
            let registered = registry.len();
            let reachable = registry.cancel(&key);
            (second, registered, reachable, first_token.is_cancelled())
        }));

        let (second, registered, reachable, first_token_cancelled) =
            first.expect("the first call registers");
        assert!(
            matches!(second, Ok(ExportOutcome::ExportRunning)),
            "the second call must be refused: {second:?}"
        );
        assert!(!dest.exists(), "a refused call must run nothing");
        assert_eq!(registered, 1, "the running token must still be registered");
        assert!(
            reachable,
            "the running token must still be reachable by key"
        );
        assert!(
            first_token_cancelled,
            "the key must still reach the FIRST call's token, not a replacement"
        );
        assert_eq!(running.len(), 0, "the first call removes its own key");
        assert_eq!(grants.lock().unwrap().len(), 0);
    }

    /// The lines a page-line log was given, as `level message`.
    type Lines = Arc<StdMutex<Vec<String>>>;

    /// A log for `run_export` that records what it is given, and the lines it recorded.
    fn recording_log() -> (
        impl FnOnce(&'static str, &'static str) + Send + 'static,
        Lines,
    ) {
        let lines = Lines::default();
        let sink = lines.clone();
        let log = move |level: &'static str, message: &'static str| {
            let line = format!("{level} {message}");
            sink.lock().unwrap_or_else(|e| e.into_inner()).push(line);
        };
        (log, lines)
    }

    /// The end of the current page of `pages`, as the shell runs it, its thread joined: no project,
    /// nothing to close, and `publishes` cancelled as `run_end` does.
    fn end_page(pages: &Arc<Pages>, publishes: &Arc<RunningPublishes>) {
        let host = Arc::new(SkpHost::new(
            Arc::new(Catalog::new()),
            StreamRegistry::new(),
            Arc::new(PlatformWatch::new()),
            session_end_channel().0,
        ));
        let parts = EndParts {
            host,
            projects: None,
            publishes: publishes.clone(),
            stop_poll: Box::new(|_| {}),
            log: Box::new(|_, _| {}),
        };
        let ended = pages.page_started(parts).expect("the end's thread started");
        ended.join().expect("the end ran");
    }

    /// `run_export` of `inputs` into `dest`, as the command for the page whose number was `taken` runs
    /// it: the check reads `pages`. The outcome, and the lines the export logged.
    fn run_for_page(
        pages: &Arc<Pages>,
        taken: u64,
        running: &Arc<RunningPublishes>,
        grants: &Arc<Mutex<GrantSet>>,
        inputs: ExportInputs,
        dest: &Path,
    ) -> (ExportOutcome, Lines) {
        let digest = digest_of(&inputs);
        let (log, lines) = recording_log();
        let current = pages.clone();
        let rt = tokio::runtime::Builder::new_current_thread()
            .enable_time()
            .build()
            .unwrap();
        let outcome = rt.block_on(run_export(
            running.clone(),
            grants.clone(),
            prepare_cancel_key("ds_page"),
            inputs,
            digest,
            Some(dest.into()),
            move || current.current_page() == taken,
            log,
            |_| {},
        ));
        (outcome.expect("the export ran"), lines)
    }

    /// G3 Amendment 13 (ADV-2026-12-12-02): the page ended while its Save picker was open, and the
    /// picker was then accepted. The export runs nothing: no destination, no audit log, no grant, no
    /// pin; it answers `Cancelled` and writes the one fixed session-log line.
    #[test]
    fn an_export_whose_page_ended_before_its_picker_answered_runs_nothing() {
        let (_guard, d, log) = logged_workspace("page-ended-before-picker");
        let ds = Arc::new(unpinned_fixture(&d));
        let (pages, running) = (Arc::new(Pages::new()), Arc::new(RunningPublishes::new()));
        let grants = Arc::new(Mutex::new(GrantSet::new()));
        let dest = d.join("out-page-ended");
        let taken = pages.current_page();
        end_page(&pages, &running);
        assert_ne!(pages.current_page(), taken, "the page did not end");

        let inputs = inputs_for(ds.clone());
        let (outcome, lines) = run_for_page(&pages, taken, &running, &grants, inputs, &dest);
        assert!(
            !dest.exists(),
            "an export wrote its destination for a page that had ended"
        );
        assert!(
            matches!(outcome, ExportOutcome::Cancelled),
            "got {outcome:?}"
        );
        assert!(!log.exists(), "an audit log was opened");
        assert_eq!(grants.lock().unwrap().len(), 0, "a grant is held");
        assert!(ds.content_pin().is_none(), "the source was pinned");
        assert_eq!(
            *lines.lock().unwrap(),
            ["info an export did not run: its page ended before its Save picker answered"]
        );
        assert_eq!(running.len(), 0, "the key is left registered");
    }

    /// The same export for a page that has not ended runs as it always did, and writes no page line.
    #[test]
    fn an_export_of_the_current_page_runs_and_writes_no_page_line() {
        let (_guard, d, _log) = logged_workspace("page-current");
        let (pages, running) = (Arc::new(Pages::new()), Arc::new(RunningPublishes::new()));
        let grants = Arc::new(Mutex::new(GrantSet::new()));
        let taken = pages.current_page();

        let inputs = inputs_for(fixture(&d, 20));
        let dest = d.join("out-page-current");
        let (outcome, lines) = run_for_page(&pages, taken, &running, &grants, inputs, &dest);
        assert!(
            matches!(outcome, ExportOutcome::Success { .. }),
            "got {outcome:?}"
        );
        let written = lines.lock().unwrap().clone();
        assert!(written.is_empty(), "a page line was written: {written:?}");
    }

    /// F1 + F3: export A is parked inside `publish_prepared`, and a second grant for the same facts
    /// (C) is added to the shared set meanwhile. A's export consumed A's grant in the critical section
    /// that found it, so C's grant survives A's finish. Same discipline as T2: the barrier is released
    /// before any assertion, and C is added only after `try_lock` has proved the mutex free.
    // RECORDED MUTATION: a_grant_added_while_a_publish_runs_survives_that_publishs_consumption, M3.
    // Observed over 71b7c7e301e54b9c33ebf92e1ae8614b10c63c31 on the uncommitted tree of the commit before phase 2, applied alone, this one test run by exact name: the removal from the shared set, `remove_matching`, moved from the critical section that finds the grant to after `boundary::execute`. It failed by name at its last assertion, "C's grant must have survived A's consumption" (left: 0, right: 1). Reverted.
    #[test]
    fn a_grant_added_while_a_publish_runs_survives_that_publishs_consumption() {
        let (_guard, d, _log) = logged_workspace("park-grant-survives");
        let inputs = inputs_for(fixture(&d, 50));
        let digest = digest_of(&inputs);
        let dest = d.join("out-shared");
        let key = prepare_cancel_key("ds_survives");
        let grants = Mutex::new(GrantSet::new());

        let park = Park::new();
        let progress = park.progress(&key);
        let (lock_free, first) = std::thread::scope(|s| {
            let a = s.spawn(|| {
                let _settle = park.settle();
                let cancel = CancelToken::new();
                let (g, i, dg, p) = (&grants, &inputs, &digest, &progress);
                export_with_progress(g, i, dg, Some(dest.clone()), &cancel, None, Some(p))
            });
            park.wait_parked();
            let lock_free = grants.try_lock().is_ok();
            if lock_free {
                grants
                    .lock()
                    .unwrap()
                    .add(grant_for(&inputs, &dest))
                    .unwrap();
            }
            park.release();
            (lock_free, a.join().unwrap())
        });

        assert!(park.reached(), "the export never reached its parking point");
        assert!(
            lock_free,
            "try_lock found the shared grants mutex held while publish_prepared ran"
        );
        assert!(
            matches!(first, ExportOutcome::Success { .. }),
            "got {first:?}"
        );
        assert_eq!(
            grants.lock().unwrap().len(),
            1,
            "C's grant must have survived A's consumption"
        );
    }

    /// The redaction form's T1, from the real shape: `export_with_progress`, `boundary::execute`,
    /// `publish_prepared`. A path in the styled column reaches the data partition, the gate refuses,
    /// and the shell's `Refused` carries the typed code, the file and the class.
    #[test]
    fn a_publish_whose_styled_column_holds_a_path_is_refused_by_the_redaction_scan_and_nothing_reaches_the_destination(
    ) {
        let (_guard, d, log) = logged_workspace("redaction-path-in-data");
        let source = d.join("parcels.parquet");
        let mut zones = vec!["residential"; 10];
        zones[3] = r"C:\Users\someone\AppData\Local\Temp\leak.parquet";
        spatial_engine::fixture::write_zone_texts(&source, &zones);
        let ds = Dataset::open(&source).unwrap();
        ds.pin_content(&CancelToken::new()).unwrap();

        let inputs = inputs_for(Arc::new(ds));
        let outcome = export(&Mutex::new(GrantSet::new()), &inputs, &d.join("out-path"));
        let ExportOutcome::Refused { message } = outcome else {
            panic!("got {outcome:?}")
        };
        assert!(
            message.starts_with("publish.redaction_finding: "),
            "{message}"
        );
        assert!(message.contains("data/part-00000.arrows"), "{message}");
        assert!(message.contains("local-filesystem-path"), "{message}");
        assert!(!d.join("out-path").exists(), "no bundle at the destination");
        assert_eq!(staging_entries(&d, "out-path"), 0);
        let raw = std::fs::read_to_string(&log).unwrap();
        assert_eq!(raw.lines().count(), 2, "{raw}");
        let outcome_line: serde_json::Value =
            serde_json::from_str(raw.lines().last().unwrap()).unwrap();
        assert_eq!(outcome_line["outcome"], "refused");
        assert_eq!(outcome_line["error_kind"], "RedactionFinding");
    }

    /// The redaction form's T8: `bundled_viewer` reads the build record beside the viewer directory
    /// and hands it to the kernel, so a viewer file matching it is published; without the record the
    /// viewer is not handed over at all.
    #[test]
    fn bundled_viewer_reads_the_build_record_beside_the_viewer_directory_and_refuses_without_it() {
        let (_guard, d, _log) = logged_workspace("build-record");
        let resources = d.join("resources");
        let viewer_dir = resources.join("bundle-viewer");
        std::fs::create_dir_all(&viewer_dir).unwrap();
        let notice = b"notice text: the word password appears here\n";
        std::fs::write(
            viewer_dir.join("index.html"),
            b"<!doctype html><title>t</title>",
        )
        .unwrap();
        std::fs::write(viewer_dir.join("NOTICE.txt"), notice).unwrap();
        let record = resources.join(VIEWER_BUILD_RECORD);
        let hash = spatial_renderer::canonical::sha256_hex(notice);
        let hash = hash.strip_prefix("sha256:").unwrap();
        // The serialization `scan-dist.mjs` writes: `JSON.stringify({version, assets})` and `\n`.
        std::fs::write(
            &record,
            format!("{{\"version\":1,\"assets\":{{\"NOTICE.txt\":\"{hash}\"}}}}\n"),
        )
        .unwrap();

        let (viewer, license) = bundled_viewer(Some(&resources)).unwrap();
        let scope = PublishScope::WholeFile;
        let inputs =
            ExportInputs::new(fixture(&d, 50), STYLE.into(), scope, false, viewer, license);
        let outcome = export(&Mutex::new(GrantSet::new()), &inputs, &d.join("out-record"));
        assert!(
            matches!(outcome, ExportOutcome::Success { .. }),
            "got {outcome:?}"
        );
        assert!(d
            .join("out-record")
            .join("viewer")
            .join("NOTICE.txt")
            .exists());

        std::fs::remove_file(&record).unwrap();
        let message = bundled_viewer(Some(&resources)).unwrap_err();
        assert!(message.starts_with("[P6 placeholder] "), "{message}");
        // The remedy is the one the viewer directory's own refusal gives.
        let missing = resolve_viewer_dir(Some(&resources), |_| false).unwrap_err();
        let remedy = missing.split_once(" — ").unwrap().1;
        assert!(message.ends_with(remedy), "{message} / {remedy}");
    }

    /// The redaction form's T9: the packaged resources carry the record at the name `bundled_viewer`
    /// joins onto the resource directory.
    #[test]
    fn the_packaged_resources_carry_the_build_record_at_the_path_bundled_viewer_reads() {
        let conf: serde_json::Value =
            serde_json::from_str(include_str!("../tauri.conf.json")).unwrap();
        let key = "../../../renderer/bundle-viewer/viewer-asset-hashes.json";
        assert_eq!(conf["bundle"]["resources"][key], VIEWER_BUILD_RECORD);
    }

    /// The `.<name>.staging-<hex>` entries the kernel has created beside `dest_name` in `parent`.
    fn staging_entries(parent: &Path, dest_name: &str) -> usize {
        let prefix = format!(".{dest_name}.staging-");
        std::fs::read_dir(parent)
            .unwrap()
            .filter(|e| {
                e.as_ref()
                    .unwrap()
                    .file_name()
                    .to_string_lossy()
                    .starts_with(&prefix)
            })
            .count()
    }

    /// F1, registered through `run_exclusive`: while export A is parked inside `publish_prepared`
    /// (its staging directory exists, the positive control), `on_exit_requested` cancels it. After
    /// the release A takes the kernel's own cancelled `Err` arm: no staging entry, no destination,
    /// and the audit holds exactly the kernel's intent and a cancelled outcome. S2: cancel into
    /// staging and the audit outcome. The barrier is released before any assertion.
    // RECORDED MUTATION: exit_requested_cancels_a_running_publish_and_its_staging_directory_is_removed, M4, observed at c92b17b and observed again at d0184eb, against the T4 that joins first: an empty cancel_all.
    // At d0184eb it failed at its Refused assertion. The panic message begins with got Some(Success and goes on to print the publish's summary struct, so the publish ran to completion. Reverted.
    #[test]
    fn exit_requested_cancels_a_running_publish_and_its_staging_directory_is_removed() {
        let (_guard, d, log) = logged_workspace("exit-drain");
        let inputs = inputs_for(fixture(&d, 50));
        let digest = digest_of(&inputs);
        let (grants, key, dest) = (
            Mutex::new(GrantSet::new()),
            prepare_cancel_key("ds_exit"),
            d.join("out-exit"),
        );
        let running = RunningPublishes::new();
        let park = Park::new();
        let progress = park.progress(&key);
        let drain_rt = tokio::runtime::Builder::new_current_thread()
            .enable_time()
            .build()
            .unwrap();

        let (while_parked, registered, action, outcome, drained) = std::thread::scope(|s| {
            let a = s.spawn(|| {
                let _settle = park.settle();
                let (g, i, dg, k, pr) = (&grants, &inputs, &digest, &key, &progress);
                let dest = Some(dest.clone());
                tokio::runtime::Builder::new_current_thread()
                    .build()
                    .unwrap()
                    .block_on(run_exclusive(&running, k, |cancel| async move {
                        export_with_progress(g, i, dg, dest, &cancel, None, Some(pr))
                    }))
            });
            park.wait_parked();
            let while_parked = staging_entries(&d, "out-exit");
            let registered = running.len();
            let action = running.on_exit_requested();
            park.release();
            // Join first: `run_exclusive` removes its key before it returns, so the registry is
            // empty here and the zero-length wait asserts no value that depends on a wall clock.
            let outcome = a.join().unwrap();
            let drained = drain_rt.block_on(running.wait_idle(Duration::ZERO));
            (while_parked, registered, action, outcome, drained)
        });

        assert!(
            park.reached(),
            "the execute never reached its parking point"
        );
        assert_eq!(
            while_parked, 1,
            "positive control: staging exists while parked"
        );
        assert_eq!(
            registered, 1,
            "the running publish is registered while parked"
        );
        assert_eq!(action, ExitAction::PreventAndDrain);
        let Some(ExportOutcome::Refused { message }) = outcome else {
            panic!("got {outcome:?}")
        };
        assert!(message.starts_with("publish.cancelled: "), "{message}");
        assert_eq!(drained, DrainOutcome::Drained);
        assert_eq!(
            staging_entries(&d, "out-exit"),
            0,
            "staging was left behind"
        );
        assert!(
            !d.join("out-exit").exists(),
            "a cancelled publish leaves no destination"
        );
        let records = audit_records(&log);
        assert_eq!(
            records.len(),
            2,
            "only the kernel's intent and outcome: {records:?}"
        );
        assert_eq!(records[1]["phase"], "outcome", "{records:?}");
        assert_eq!(records[1]["outcome"], "cancelled", "{records:?}");
    }

    /// F4: the drain returns when the registry empties, whichever of the last removal and the wait
    /// comes first, and at its ceiling otherwise.
    // RECORDED MUTATION: the_exit_drain_returns_when_the_registry_empties_and_at_its_ceiling_otherwise, M5, observed at c92b17b: wait_idle returns Drained without reading the count.
    // It failed at its first assertion, "one entry left at a zero ceiling" (left: Drained, right: TimedOut). Reverted.
    #[tokio::test]
    async fn the_exit_drain_returns_when_the_registry_empties_and_at_its_ceiling_otherwise() {
        let running = RunningPublishes::new();
        assert!(running.try_insert("a".into(), CancelToken::new()));
        let at_ceiling = running.wait_idle(Duration::ZERO).await;
        running.remove("a");
        let remove_first = running.wait_idle(Duration::from_secs(60)).await;
        assert!(running.try_insert("b".into(), CancelToken::new()));
        let (wait_first, ()) = tokio::join!(running.wait_idle(Duration::from_secs(60)), async {
            tokio::task::yield_now().await;
            running.remove("b");
        });

        assert_eq!(
            at_ceiling,
            DrainOutcome::TimedOut,
            "one entry left at a zero ceiling"
        );
        assert_eq!(remove_first, DrainOutcome::Drained);
        assert_eq!(wait_first, DrainOutcome::Drained);
    }

    /// F4: exit is prevented once, and only while something is registered.
    // RECORDED MUTATION: exit_requested_prevents_exit_once_and_only_while_something_is_registered, M6, observed at c92b17b: the once-flag dropped from on_exit_requested.
    // It failed at its last assertion, "a drain has already begun" (left: PreventAndDrain, right: Proceed). Reverted.
    #[test]
    fn exit_requested_prevents_exit_once_and_only_while_something_is_registered() {
        let running = RunningPublishes::new();
        let empty = running.on_exit_requested();
        let token = CancelToken::new();
        assert!(running.try_insert("a".into(), token.clone()));
        let first = running.on_exit_requested();
        let cancelled = token.is_cancelled();
        let second = running.on_exit_requested();

        assert_eq!(empty, ExitAction::Proceed, "nothing registered");
        assert_eq!(first, ExitAction::PreventAndDrain);
        assert!(cancelled, "the registered token must be cancelled");
        assert_eq!(second, ExitAction::Proceed, "a drain has already begun");
    }

    /// The link in the picked path is pointed at a second folder while the source is read again.
    // RECORDED MUTATION: the kernel's `Staging::create` is given `&req.destination`; expected failure: the assert that the second folder is empty.
    #[test]
    fn a_link_changed_while_the_source_is_read_again_never_moves_the_export() {
        let (_guard, d, log) = logged_workspace("link-changed-at-verify");
        let inputs = inputs_for(fixture(&d, 50));
        let digest = digest_of(&inputs);
        let (link, first, second) = (d.join("link"), d.join("first"), d.join("second"));
        std::fs::create_dir(&first).unwrap();
        std::fs::create_dir(&second).unwrap();
        make_link(&link, &first);
        let _link = LinkGuard(link.clone());
        let progress = EventProgress::new("link".into(), |event: PublishProgressEvent| {
            if event.phase == publish::PublishPhase::VerifyingSource.as_str() {
                drop(LinkGuard(link.clone()));
                make_link(&link, &second);
            }
        });

        let outcome = export_with_progress(
            &Mutex::new(GrantSet::new()),
            &inputs,
            &digest,
            Some(link.join("out")),
            &CancelToken::new(),
            None,
            Some(&progress),
        );

        let landed = listing(&second);
        assert_eq!(landed, Vec::<String>::new(), "got {outcome:?}");
        assert!(
            matches!(outcome, ExportOutcome::Success { .. }),
            "got {outcome:?}"
        );
        assert!(first.join("out").join("manifest.json").is_file());
        let records = audit_records(&log);
        let recorded = records[0]["destination"].as_str().unwrap();
        assert!(recorded.ends_with("/first/out"), "{recorded}");
    }
}
