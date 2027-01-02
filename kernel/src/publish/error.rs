// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! Typed refusals for publishing.
//!
//! `docs/05`: a refusal is "an **error**, not a warning". Every way this operation can decline is a
//! variant here, and each one says what was refused and why — an error that says "write failed"
//! hides the reason, which is the black box `docs/01` principle 8 forbids one layer down from where
//! it usually appears.

use spatial_engine::EngineError;
use spatial_renderer::canonical::CanonicalError;
use spatial_renderer::StyleError;

#[derive(Debug)]
pub enum PublishError {
    /// Something already exists at the destination.
    ///
    /// **A refusal, not a replace.** Publishing is a class-3 external side effect under ADR-006 and
    /// `docs/09` ("Export and publish are distinct capabilities"; "Publishing, exports, and remote
    /// writes declare their reversibility class (ADR-006) before approval."), and destroying an
    /// already-published bundle as a side effect of re-running a command is what that gate exists
    /// to prevent. A `--replace` capability
    /// is deliberately **not** in v0; adding one needs an approval gate and a declared reversibility
    /// class, not a convenience flag.
    DestinationExists {
        path: String,
    },

    /// The destination cannot be written to. Raised **before the query runs** where possible, so a
    /// long stream is not spent discovering it.
    DestinationNotWritable {
        path: String,
        raw_os_error: Option<i32>,
        detail: String,
    },

    /// The destination's folder is not where it was when the destination was read. Raised
    /// directly after the work folder is made, before anything is written into it.
    DestinationMoved {
        path: String,
    },

    /// The filesystem ran out of room, **detected at write time**.
    ///
    /// No pre-flight prediction is made and none is claimed: the final size is not known before the
    /// stream is read, and a prediction that could be wrong is worse than a detection that cannot.
    InsufficientSpace {
        path: String,
        raw_os_error: Option<i32>,
        detail: String,
    },

    /// An IO failure this operation could not classify. The raw OS code stays visible rather than
    /// being flattened into prose, because the code is what makes an unfamiliar failure diagnosable.
    Io {
        context: String,
        raw_os_error: Option<i32>,
        detail: String,
    },

    /// The dataset was never pinned, so "did the source change" has no answer.
    ///
    /// Publishing with an unpinned source would let the bundle claim ADR-005 **Snapshot** on a basis
    /// that was never established — a grade claimed and not honored, which `docs/01` principle 3
    /// forbids in as many words.
    SourceNotPinned,

    /// The source's redistribution term forbids what publishing does.
    LicenseNotCarryable {
        declared_by: &'static str,
        redistribution: String,
    },

    /// Both the source and the operator declare license terms.
    ///
    /// Refused rather than resolved, on ADR-015 §4's precedent exactly: an assertion is admissible
    /// only over a source that declares nothing, and deciding which of two declarations wins is a
    /// judgement this operation is not equipped to make.
    LicenseDeclaredTwice {
        source: String,
        operator: String,
    },

    /// An operator declared a license that is empty or only whitespace.
    ///
    /// ADR-017 §5 (Corrigendum 1) types `license` under `declared-by-operator` as a **non-empty
    /// string**, on the grounds that an operator states a license or makes no declaration at all.
    /// That is only true if the empty one is refused: a blank would sit in the state whose entire
    /// meaning is that somebody claimed something, and `""` is not a claim. Refused here rather than
    /// only at the command line, because the library is a surface too.
    OperatorLicenseEmpty,

    /// A viewer asset's path is not a safe bundle-relative path.
    ViewerAssetPathRejected {
        path: String,
        detail: String,
    },

    /// A required `viewer_license` member is empty or only whitespace.
    ///
    /// ADR-009 item 7 requires **every** bundle to carry the distributed code's notice and a
    /// corresponding-source route, and ADR-017 Corrigendum 3 types all four string members as
    /// non-empty. That is a property of the operation only if the blank one is refused — a bundle
    /// declaring a program with no name, or a route with no destination, would satisfy the schema's
    /// shape while carrying nothing a recipient can act on.
    ViewerLicenseIncomplete {
        member: &'static str,
    },

    /// `viewer_license.notice_path` names no viewer asset.
    ///
    /// The notice must be a file the bundle actually contains and the manifest actually hashes,
    /// or the declaration points at nothing. **Both namespaces are reported** because they are the
    /// trap: the caller supplies a viewer-relative path (`NOTICE.txt`) and the manifest carries the
    /// bundle-relative one (`viewer/NOTICE.txt`).
    ViewerLicenseNoticeMissing {
        notice_path: String,
        bundle_relative: String,
        available: Vec<String>,
    },

    /// A `url` corresponding-source route whose scheme is not `http` or `https`.
    ///
    /// A `file:///C:/…` route is a `docs/09` redaction leak *and* is not durable in ADR-009 item 7's
    /// sense — it names a location on the publisher's own machine, which no recipient can follow.
    CorrespondingSourceNotDurable {
        at: String,
    },

    /// The dataset name cannot become a logical URI.
    ///
    /// A name carrying a path separator, a drive letter or `..` would put a filesystem path in the
    /// manifest through the URI (`docs/09`), which is why this is checked rather than escaped.
    DatasetNameRejected {
        name: String,
        detail: String,
    },

    /// The query carries a row predicate (`query.filter`), and a `bundle_version` 1 manifest cannot
    /// record one.
    ///
    /// ADR-017 §8 types the operation digest's `filter` member as exactly two shapes —
    /// `whole-file` or `covering-bbox-intersects` — and Corrigendum 3 spent the v1 schema exception,
    /// so a third shape is not something this version can add. `build_operation` (~line 1046) never
    /// reads `req.query.filter`; without this refusal a predicate-carrying publish would stream a
    /// filtered subset while `stream_for_publish` composes it into the query, and the manifest would
    /// still claim `whole-file` (or `covering-bbox-intersects`, if a bbox happened to be set too) —
    /// a false manifest over a filtered subset (docs/01 principle 3; ADR-017 §8's digest would not
    /// match what actually streamed). Refused in `preflight`, before any staging directory exists,
    /// rather than emitted and left for a reader to discover.
    RowFilterNotRecordable,

    /// A **geographic-degrees** dataset cannot be published yet — refused at preflight, by name.
    ///
    /// **Brief A settled boundary 8**, held at P2 and closed here at P3 ("must be closed at P3, not
    /// carried silently" — the P2 reviewer). Reusing ADR-025's own pattern (`:3-4`): where the
    /// preflight can predict the artifact would be wrong, the publish surface refuses, typed,
    /// before any write, rather than emitting a dead artifact for a reader to discover.
    ///
    /// The bundled viewer has no degrees path: it renders in the authoritative project CRS, and the
    /// shell's own degrees display is an **equirectangular display convention** applied at view
    /// time, not a property of the data or of any bundle. Publishing a degrees dataset would hand a
    /// recipient coordinates whose only correct rendering is a convention the bundle does not carry.
    ///
    /// **Until Brief B's reader change** — it reopens then, on the same terms ADR-025's own reopen
    /// condition is written in. Nothing about this refusal claims a transform exists or is planned:
    /// `axis_normalization` stays `none-performed` everywhere and no coordinate value is
    /// transformed by anything in this tree.
    GeographicCrsNotPublishable {
        crs_identifier: String,
        unit_source: String,
    },

    /// The dataset's GeoArrow encoding is not the one a `bundle_version` 1 bundle carries
    /// (ADR-034 Decision 10; MP-1 preregistration §2, K2).
    ///
    /// **Owned by the format, not by the engine.** The engine's encoding is its own fact, and a
    /// MultiPolygon-encoded dataset is a valid open; what is refused is *publishing* it, because
    /// the format declares `carried` and has no partition schema for anything else. So this is
    /// never [`Self::Engine`], which classes as `failed`: it is the gate working, a refusal, and
    /// it moves with `format_declaration`, whose value it is compared against.
    ///
    /// Raised in `preflight_pinless_parts` right after the degrees check and before the pin or any
    /// write, so it takes the same no-audit-record shape (`permission::boundary`'s module doc).
    GeometryEncodingNotPublishable {
        /// The dataset's own encoding, as the engine names it.
        encoding: String,
        /// The one encoding a version-1 bundle carries.
        carried: String,
    },

    /// The dataset's identity is the session tier, whose ids are row positions that mean something
    /// only within the open that minted them (ADR-016 Amendment 1, item 1: the session tier is never
    /// published).
    ///
    /// Raised in `preflight_pinless_parts` right after the geometry-encoding check and before the
    /// dataset name, from the admitted identity record alone, for both scopes (the check never reads
    /// the query). Like the checks before it, it runs before the pin or any write, so it takes the
    /// same no-audit-record shape (`permission::boundary`'s module doc).
    SessionIdentityNotPublishable,

    /// The redaction scan (ADR-017 §13; `bundle::redaction`) found, in one staged file, a match that
    /// is not operator-declared. Raised after every staged file is written and before the rename, so
    /// no bundle exists under the destination name. The staging directory is then removed as on every
    /// other failure, or reported by `StagingNotRemoved`. Carries that file's bundle-relative path,
    /// the first match's class and byte offset, and the number of such matches in that file. Never
    /// the matched text: a credential match would carry the credential (`docs/09`).
    RedactionFinding {
        file: String,
        class: &'static str,
        byte_offset: usize,
        count: usize,
    },

    /// A declared ceiling was reached (ADR-010 rule 6).
    CeilingExceeded {
        ceiling: &'static str,
        limit: u64,
        saw: u64,
    },

    /// A **reader's** declared ceiling — not this operation's own — was predicted to be exceeded,
    /// at preflight, before any write.
    ///
    /// **ADR-025's Decision** (accepted 2026-09-07, the human's ruling): when the publish preflight
    /// can predict the artifact will exceed the bundled viewer's declared ceilings, the publish
    /// surface refuses, typed, at preflight, naming the current-viewport-bbox publish as the
    /// alternative. Distinct from [`Self::CeilingExceeded`], which is raised when a limit is reached,
    /// never from a prediction: among others, this operation's own `MAX_PUBLISH_PARTITIONS` at write
    /// time, and the reader's `MAX_FEATURES` at write time when preflight predicted no row count for the
    /// scope (a bbox scope, or a `DeclaredNotVerified` identity) and the rows written would cross it
    /// (`ceilings::check_streamed_features`). This variant is the reader's limit as predicted at
    /// preflight (`renderer/bundle-viewer/ceilings.json`, read via
    /// [`crate::publish::ceilings::reader_ceilings`]), checked in `preflight` wherever it is
    /// predictable there. **Reopens when a second reader
    /// exists** (ADR-025's own reopen condition) — until then the writer is deliberately welded to
    /// this one shipped reader's ceilings.
    ReaderCeilingExceeded {
        ceiling: &'static str,
        limit: u64,
        predicted: u64,
        /// The alternative this refusal names, per the human's ruling — a `&'static str` rather
        /// than composed prose, so the same sentence cannot drift between call sites.
        alternative: &'static str,
    },

    /// The operation was cancelled. No bundle exists under the final name, and the staging
    /// directory has been removed.
    Cancelled,

    /// The staging directory could not be removed after a failure.
    ///
    /// Carries the failure it was cleaning up after, because reporting only the cleanup failure
    /// would lose the thing that actually went wrong — and reporting only the original would leave
    /// a directory on disk that nobody was told about (ADR-010 rule 7: an operation may not
    /// terminate silently).
    StagingNotRemoved {
        after: Box<PublishError>,
        path: String,
        detail: String,
    },

    Engine(EngineError),
    Style(StyleError),
    Canonical(CanonicalError),
}

impl PublishError {
    /// This refusal's stable wire code — `publish.` + the variant name in snake case.
    ///
    /// **The same shape `skp::error_of` mints for engine errors** (`engine.` + variant name,
    /// SKP-V0.md `:266`), applied to the publish surface. It exists because a publish refusal
    /// reaches the shell as `ExportOutcome::Refused { message }` — a `Display` string — so a
    /// client that must render code-specific guidance had nothing structural to match on, and the
    /// wording is the human's at P6 (P3 gate attempt 1, blocking finding 5).
    ///
    /// **No wildcard arm.** A new `PublishError` variant fails this build until it is named here,
    /// the same discipline `error_kind` and `skp::error_of` already carry.
    pub fn code(&self) -> &'static str {
        match self {
            Self::DestinationExists { .. } => "publish.destination_exists",
            Self::DestinationNotWritable { .. } => "publish.destination_not_writable",
            Self::InsufficientSpace { .. } => "publish.insufficient_space",
            Self::Io { .. } => "publish.io",
            Self::SourceNotPinned => "publish.source_not_pinned",
            Self::LicenseNotCarryable { .. } => "publish.license_not_carryable",
            Self::LicenseDeclaredTwice { .. } => "publish.license_declared_twice",
            Self::OperatorLicenseEmpty => "publish.operator_license_empty",
            Self::ViewerAssetPathRejected { .. } => "publish.viewer_asset_path_rejected",
            Self::ViewerLicenseIncomplete { .. } => "publish.viewer_license_incomplete",
            Self::ViewerLicenseNoticeMissing { .. } => "publish.viewer_license_notice_missing",
            Self::CorrespondingSourceNotDurable { .. } => {
                "publish.corresponding_source_not_durable"
            }
            Self::DatasetNameRejected { .. } => "publish.dataset_name_rejected",
            Self::RowFilterNotRecordable => "publish.row_filter_not_recordable",
            // Brief A settled boundary 8, held at P2 and closed at P3.
            Self::GeographicCrsNotPublishable { .. } => GEOGRAPHIC_CRS_NOT_PUBLISHABLE_CODE,
            Self::GeometryEncodingNotPublishable { .. } => {
                "publish.geometry_encoding_not_publishable"
            }
            Self::SessionIdentityNotPublishable => "publish.session_identity_not_publishable",
            Self::RedactionFinding { .. } => "publish.redaction_finding",
            Self::CeilingExceeded { .. } => "publish.ceiling_exceeded",
            Self::ReaderCeilingExceeded { .. } => "publish.reader_ceiling_exceeded",
            Self::Cancelled => "publish.cancelled",
            Self::StagingNotRemoved { .. } => "publish.staging_not_removed",
            Self::DestinationMoved { .. } => "publish.destination_moved",
            Self::Engine(_) => "publish.engine",
            Self::Style(_) => "publish.style",
            Self::Canonical(_) => "publish.canonical",
        }
    }

    /// The string a refusal crosses the Tauri boundary as: `"<code>: <display>"`.
    ///
    /// `skp::terminal_detail_of`'s shape, for the publish surface — one convention, so a client
    /// parses one thing.
    pub fn refusal_detail(&self) -> String {
        format!("{}: {self}", self.code())
    }
}

/// Boundary 8's refusal code, named so the shell's own case and the kernel's minting site read the
/// same bytes rather than two spellings that happen to match today.
pub const GEOGRAPHIC_CRS_NOT_PUBLISHABLE_CODE: &str = "publish.geographic_crs_not_publishable";

impl std::fmt::Display for PublishError {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        match self {
            Self::DestinationExists { path } => write!(
                f,
                "refused: `{path}` already exists. Publishing is an irreversible external side \
                 effect (ADR-006 class 3; docs/09), so an existing bundle is never replaced as a \
                 side effect of re-running a command — remove it, or publish elsewhere"
            ),
            Self::DestinationNotWritable { path, raw_os_error, detail } => write!(
                f,
                "refused: `{path}` is not writable (os error {raw_os_error:?}: {detail})"
            ),
            Self::InsufficientSpace { path, raw_os_error, detail } => write!(
                f,
                "failed: the filesystem holding `{path}` is full (os error {raw_os_error:?}: \
                 {detail}). Detected at write time — this operation makes no pre-flight space \
                 prediction, because the bundle's size is not known before the stream is read"
            ),
            Self::Io { context, raw_os_error, detail } => {
                write!(f, "io failure while {context} (os error {raw_os_error:?}): {detail}")
            }
            Self::SourceNotPinned => write!(
                f,
                "refused: the source was never pinned, so a change underneath this publish could \
                 not be detected. Call `Dataset::pin_content` first — a bundle that claimed an \
                 ADR-005 grade on an unpinned source would be claiming a grade it cannot honor"
            ),
            Self::LicenseNotCarryable { declared_by, redistribution } => write!(
                f,
                "refused: the license declared by the {declared_by} says redistribution is \
                 `{redistribution}`, and a static bundle **is** a redistributed copy of the data. \
                 docs/09 gates irreversible external side effects; this is one it does not permit"
            ),
            Self::LicenseDeclaredTwice { source, operator } => write!(
                f,
                "refused: the source declares license `{source}` and the operator declared \
                 `{operator}`. An operator declaration is admissible only over a source that \
                 declares nothing — deciding which of two declarations governs is not this \
                 operation's judgement to make (the same rule ADR-015 §4 applies to CRS)"
            ),
            Self::OperatorLicenseEmpty => write!(
                f,
                "refused: the operator declared an empty license. `declared-by-operator` means \
                 somebody claimed something (ADR-017 §5, Corrigendum 1) — declare a license, or \
                 declare nothing and let the manifest record `not-declared`"
            ),
            // The trailing clause names the *asset* case, which is the one with a write primitive
            // behind it. `admit_viewer_license` reuses this variant for `notice_path`, which is
            // compared and prefixed rather than joined onto a staging root — so the sentence is
            // scoped rather than stated flatly, and both callers' messages stay true.
            Self::ViewerAssetPathRejected { path, detail } => write!(
                f,
                "refused: bundle path `{path}` {detail}. Bundle paths are relative, and for a \
                 viewer asset an unvalidated one joined onto a staging root writes wherever the \
                 caller likes"
            ),
            Self::ViewerLicenseIncomplete { member } => write!(
                f,
                "refused: `viewer_license.{member}` is empty. A published bundle distributes the \
                 viewer's code, so ADR-009 item 7 requires it to carry that code's copyright and \
                 license notice and a durable corresponding-source route — every member of the \
                 declaration is non-empty (ADR-017 Corrigendum 3), because a blank is not a notice"
            ),
            Self::ViewerLicenseNoticeMissing { notice_path, bundle_relative, available } => write!(
                f,
                "refused: `viewer_license.notice_path` is `{notice_path}` (which would be \
                 `{bundle_relative}` in the bundle), and no viewer asset has that path. The notice \
                 must be a file the bundle carries and the manifest hashes, or the declaration \
                 points at nothing. Viewer assets supplied: {available:?}"
            ),
            Self::CorrespondingSourceNotDurable { at } => write!(
                f,
                "refused: corresponding-source route `{at}` is declared as a URL but is not http or \
                 https. A route on the publisher's own machine is one no recipient can follow, and \
                 it walks a filesystem path into a redistributable artifact (docs/09, ADR-017 §13). \
                 Use an http(s) URL, or declare `written-offer` instead"
            ),
            Self::DatasetNameRejected { name, detail } => write!(
                f,
                "refused: dataset name `{name}` {detail}, so it cannot become a logical URI \
                 without putting a filesystem path in the manifest (docs/09)"
            ),
            Self::RowFilterNotRecordable => write!(
                f,
                "refused: this query carries a row predicate (`query.filter`), and a \
                 `bundle_version` 1 manifest cannot record one (ADR-017 §8: the operation digest's \
                 `filter` member is exactly `whole-file` or `covering-bbox-intersects`, and \
                 Corrigendum 3 spent the v1 schema exception). Publishing it would produce a \
                 manifest claiming a whole-file (or bbox) extent over a filtered subset — a false \
                 record (docs/01 principle 3). Clear the filter and publish the whole file, or \
                 publish the viewport bbox instead — a filtered-subset bundle format is \
                 bundle_version 2 and does not exist yet"
            ),
            // Names the CRS and where the degrees unit was established from, because a
            // rule-defaulted degrees dataset and a declared one are different facts and an operator
            // acting on this refusal needs to know which it has (the preregistration's §5
            // consequence: the two provenance routes must stay distinguishable at sight).
            Self::GeographicCrsNotPublishable { crs_identifier, unit_source } => write!(
                f,
                "refused: {crs_identifier} is a geographic CRS whose coordinates are in degrees \
                 ({unit_source}), and the bundled viewer has no degrees path — it renders in the \
                 dataset's own CRS, while this shell's degrees display is a view-time convention a \
                 bundle does not carry. Publishing it would hand a recipient a bundle nothing can \
                 render correctly. Reproject the source to a projected CRS and open that, or wait \
                 for the reader change that adds the degrees path"
            ),
            // A P6 placeholder: the wording is the human's. It states the format fact only — what a
            // version-1 bundle carries and what this dataset's encoding is — and no consequence.
            Self::GeometryEncodingNotPublishable { encoding, carried } => write!(
                f,
                "[P6 placeholder] refused: a version-1 bundle carries the {carried} encoding only, \
                 and this dataset's encoding is {encoding}"
            ),
            // A P6 placeholder: the wording is the human's.
            Self::SessionIdentityNotPublishable => write!(
                f,
                "[P6 placeholder] refused: this dataset's features are identified by their \
                 position in the file, for this open only, and a published bundle carries its \
                 feature ids beyond this open"
            ),
            // A P6 placeholder: the wording is the human's.
            Self::RedactionFinding { file, class, byte_offset, count } => write!(
                f,
                "[P6 placeholder] refused: the redaction scan (ADR-017 §13) found {count} \
                 match(es) in `{file}` that are not operator-declared, the first of class `{class}` \
                 at byte {byte_offset}; no bundle was created at the destination"
            ),
            Self::CeilingExceeded { ceiling, limit, saw } => write!(
                f,
                "refused: declared ceiling {ceiling} exceeded — limit {limit}, saw {saw}"
            ),
            Self::ReaderCeilingExceeded { ceiling, limit, predicted, alternative } => write!(
                f,
                "refused: this publish is predicted to exceed the bundled viewer's declared \
                 ceiling {ceiling} — limit {limit}, predicted {predicted} — before any bytes were \
                 written (ADR-025: refuse, typed, at preflight; reopens when a second reader \
                 exists). Instead, {alternative}"
            ),
            Self::Cancelled => write!(
                f,
                "cancelled: no bundle exists under the destination name and the staging directory \
                 has been removed"
            ),
            Self::DestinationMoved { path } => write!(
                f,
                "refused: the folder {path} was moved, renamed, removed or replaced after the \
                 destination was read. No bundle was published. Look at that folder, then publish \
                 again."
            ),
            Self::StagingNotRemoved { after, path, detail } => write!(
                f,
                "publish failed ({after}) and the staging directory `{path}` could not then be \
                 removed ({detail}). Both are reported: the first is what went wrong, the second \
                 is what may still be on disk"
            ),
            Self::Engine(e) => write!(f, "{e}"),
            Self::Style(e) => write!(f, "{e}"),
            Self::Canonical(e) => write!(f, "{e}"),
        }
    }
}

impl std::error::Error for PublishError {}

impl From<EngineError> for PublishError {
    fn from(e: EngineError) -> Self {
        // A cancelled engine stream is a cancelled publish, not an opaque engine failure: the
        // caller asked for this and deserves the answer in its own vocabulary.
        match e {
            EngineError::Cancelled => Self::Cancelled,
            other => Self::Engine(other),
        }
    }
}

impl From<StyleError> for PublishError {
    fn from(e: StyleError) -> Self {
        Self::Style(e)
    }
}

impl From<CanonicalError> for PublishError {
    fn from(e: CanonicalError) -> Self {
        Self::Canonical(e)
    }
}

/// Classify an IO error into the typed refusals the brief names.
///
/// **Platform-specific by construction.** `raw_os_error` is a Win32 code on Windows and an errno on
/// Unix, and the two overlap: 112 is `ERROR_DISK_FULL` on Windows and nothing standard on Unix. A
/// single shared table would mean one platform's disk-full silently matching another platform's
/// unrelated failure, so the sets are separate and each is named.
pub(crate) fn classify_io(path: &str, context: &str, e: std::io::Error) -> PublishError {
    let code = e.raw_os_error();
    let detail = e.to_string();

    #[cfg(windows)]
    const DISK_FULL: &[i32] = &[39, 112]; // ERROR_HANDLE_DISK_FULL, ERROR_DISK_FULL
    #[cfg(windows)]
    const NOT_WRITABLE: &[i32] = &[5, 19, 32, 33]; // ACCESS_DENIED, WRITE_PROTECT, SHARING_VIOLATION, LOCK_VIOLATION

    #[cfg(unix)]
    const DISK_FULL: &[i32] = &[28]; // ENOSPC
    #[cfg(unix)]
    const NOT_WRITABLE: &[i32] = &[13, 30]; // EACCES, EROFS

    #[cfg(not(any(windows, unix)))]
    const DISK_FULL: &[i32] = &[];
    #[cfg(not(any(windows, unix)))]
    const NOT_WRITABLE: &[i32] = &[];

    match code {
        Some(c) if DISK_FULL.contains(&c) => PublishError::InsufficientSpace {
            path: path.into(),
            raw_os_error: code,
            detail,
        },
        Some(c) if NOT_WRITABLE.contains(&c) => PublishError::DestinationNotWritable {
            path: path.into(),
            raw_os_error: code,
            detail,
        },
        // Kind-based fallbacks, so a platform whose code this build does not know still classifies
        // the two cases the brief names rather than flattening them into `Io`.
        _ if e.kind() == std::io::ErrorKind::PermissionDenied => {
            PublishError::DestinationNotWritable {
                path: path.into(),
                raw_os_error: code,
                detail,
            }
        }
        _ => PublishError::Io {
            context: context.into(),
            raw_os_error: code,
            detail,
        },
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn permission_denied_classifies_even_when_the_raw_code_is_unknown_here() {
        let e = std::io::Error::new(std::io::ErrorKind::PermissionDenied, "nope");
        assert!(matches!(
            classify_io("/x", "writing", e),
            PublishError::DestinationNotWritable { .. }
        ));
    }

    #[test]
    fn an_unclassified_io_error_keeps_its_raw_code_visible() {
        let e = std::io::Error::from_raw_os_error(4242);
        match classify_io("/x", "writing a partition", e) {
            PublishError::Io {
                raw_os_error,
                context,
                ..
            } => {
                assert_eq!(raw_os_error, Some(4242));
                assert!(context.contains("partition"));
            }
            other => panic!("flattened into {other:?}"),
        }
    }

    #[test]
    fn a_cancelled_engine_stream_reaches_the_caller_as_a_cancelled_publish() {
        let e: PublishError = EngineError::Cancelled.into();
        assert!(matches!(e, PublishError::Cancelled));
    }
}
