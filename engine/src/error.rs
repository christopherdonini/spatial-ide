// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! Typed, visible failures.
//!
//! `docs/05`: "Mixing CRS without a declared transform is an **error**, not a warning." Every
//! refusal in this module is a value in this enum — never a log line, never a default substituted
//! for a missing fact (`docs/01` principle 8).

use std::fmt;

#[derive(Debug)]
pub enum EngineError {
    /// The file could not be opened or read at all.
    Source(String),

    /// The file carries no readable CRS and the caller asserted none.
    ///
    /// **Which files still reach this, after Brief A P1.** An explicit `"crs": null` — the file
    /// states its CRS is undefined or unknown, and no rule may answer for it (R-C3, unchanged). And
    /// an **absent** key in a file whose `geo.version` is not one whose text is pinned in this tree
    /// (R-C1): the format's OGC:CRS84 rule is read from pinned bytes or not applied at all, and
    /// `detail` then names the version. An absent key under a pinned version is no longer refused
    /// here — it is admitted with provenance `crs:format-default`
    /// (`engine/src/geoparquet.rs::format_semantics`).
    ///
    /// `detail` can also end in the engine's own words that the file has other `geo` keys, that only
    /// the first is used, and that another gives a CRS or cannot be used
    /// (`engine/src/dataset.rs::tell_of_other_geo_keys`). It holds no text of another key.
    ///
    /// The `Display` text below is the human's wording, from item 5 of
    /// `state/directives/2026-10-10-docs-lane-slot-2-order-reaim-answers-strike-crs-wording.md`;
    /// rewording it is the human's decision. The string pass over the four new user-visible
    /// states is `ADMISSION-PREREGISTRATION.md` §12d's, at P6.
    CrsUndeclared { detail: String },

    /// The file declares a CRS **and** the caller asserted one.
    ///
    /// Refused rather than resolved. Deciding whether the two agree would require a definitional
    /// equivalence check (`docs/05`: never a name-string comparison), which this slice does not
    /// implement because it performs no transform. Reassignment with preview is a data-doctor
    /// operation (`docs/05` detect → propose → preview → apply), which is Alpha work (`docs/07`).
    CrsAssertionConflict { declared: String, asserted: String },

    /// A caller's assertion carries an empty-or-whitespace-only identifier.
    ///
    /// SF3 (reviewer gate, admission-remediation cut): unrefused, `identifier=""` admits as a
    /// nameless caller-asserted CRS and flows unaltered into `describe` and a published bundle's
    /// manifest (`kernel/src/publish/mod.rs`'s `crs_identifier` field). Checked in
    /// `crs::validate_assertion_shape`, **before** `dataset::open_inner` ever parses the
    /// assertion's `definition_json` for axis order — a blank name is refused on its own terms,
    /// never inferred to be "no identifier" the way a missing `crs` key is (`CrsUndeclared`).
    CrsAssertionIdentifierBlank,

    /// A caller's asserted CRS definition exceeds [`crate::crs::MAX_CRS_DEFINITION_BYTES`].
    ///
    /// SF4 (reviewer gate, admission-remediation cut): checked in `crs::validate_assertion_shape`
    /// before the text is ever parsed as JSON (the `MAX_PREDICATE_BYTES` precedent,
    /// `engine/src/predicate.rs`, applied to this control-plane text too) — otherwise an
    /// unbounded paste is retained whole in `DatasetCrs` and echoed in full on every `describe`.
    CrsAssertionDefinitionTooLarge { limit: u64, saw: u64 },

    /// A query's viewport names a CRS other than the dataset's.
    ///
    /// **Deliberately a separate variant from `CrsAssertionConflict`.** The two refusals are
    /// unrelated — one is about admitting a *source*, the other about admitting a *query* — and
    /// sharing a variant meant a caller who asserted nothing received a message about caller
    /// assertions. A typed terminal has to say which refusal happened for the consumer to act on
    /// it.
    ViewportCrsMismatch { dataset: String, viewport: String },

    /// A viewport named the dataset's CRS by an identifier that identifies nothing.
    ///
    /// A definition-only CRS (PROJJSON with no authority and code) has no name to match against.
    /// Accepting a caller's echo of the placeholder would be a name comparison over a string that
    /// is not a name — the weakest possible form of the check `docs/05` already forbids.
    ViewportCrsUnidentifiable,

    /// The CRS is present but its axis order could not be established from the file.
    ///
    /// ADR-010 rule 1's tag has to *mean* something: `docs/05` requires that the normalization
    /// performed is recorded, and a hardcoded `easting,northing` records nothing.
    AxisOrderUnestablished { detail: String },

    /// The established axis order is not the one this slice can emit without normalizing.
    ///
    /// This slice performs no normalization, so an (N, E) or (lat, lon) source is refused rather
    /// than silently reinterpreted — the EPSG:4326 trap `docs/05` names, in its GeoParquet form.
    AxisOrderUnsupported { established: String },

    /// A coordinate contradicts the CRS a **format rule** supplied for a file that declared none.
    ///
    /// R-S2 (`engine/ADMISSION-PREREGISTRATION.md` §2c). Raised only where the CRS came from
    /// GeoParquet's absent-key default: a coordinate outside ±180/±90 cannot be
    /// longitude/latitude on WGS84, so the assumption the rule licensed is contradicted by the
    /// file's own footer or first rows. `detail` names the level the check ran at and the value
    /// that convicted it.
    ///
    /// **The converse is not a finding.** A file inside the domain is not thereby correct, and no
    /// message here may say it was checked and found sound — the check convicts or is silent
    /// (Brief A settled boundary 2).
    ///
    /// `detail` can also end in the engine's own words that the file has other `geo` keys, that only
    /// the first is used, and that another gives a CRS or cannot be used, as for `CrsUndeclared`.
    FormatDefaultContradicted { detail: String },

    /// The `geo` metadata is present but not usable.
    /// One cause is a member the open reads, given more than once with values that differ.
    GeoMetadata(String),

    /// A viewport filter was requested but the file declares no covering bbox column.
    ///
    /// This slice has no spatial index and no geometry accessor — server-side spatial indexing is
    /// `docs/07`'s other open gate and is deliberately untouched here.
    NoCoveringBbox { detail: String },

    /// Geometry bytes did not decode.
    Wkb(String),

    /// The geometry column's actual shape contradicts the GeoArrow encoding this engine would
    /// claim for it. Asserted per stream rather than assumed (ADR-010 rule 1's tag-on-envelope
    /// clause is only worth something if the tag is checked against the data).
    EncodingMismatch { claimed: String, found: String },

    /// The query failed inside DuckDB.
    Query(String),

    /// Arrow assembly or IPC serialization failed.
    Arrow(String),

    /// The stream was cancelled. Producer-side, observed on the producer's own clock.
    Cancelled,

    /// A declared ceiling was reached (ADR-010 rule 6: declared, not discovered).
    CeilingExceeded {
        ceiling: &'static str,
        limit: u64,
        saw: u64,
    },

    /// An LOD tier build refused, naming **which** refusal fired.
    ///
    /// `engine/LOD-PREREGISTRATION.md` §7 declares the refusal identifiers as identifiers, not as
    /// user-facing prose (§1: "any string an operator reads goes to the human before it ships"), so
    /// the value a consumer branches on is `refusal` — one of `crate::lod`'s declared constants —
    /// and `detail` is the evidence that convicted this source. **One variant rather than one per
    /// refusal**, because from a caller's side they are one failure — this source cannot be tiered —
    /// and the identifier is what says which; the same argument `IdentityUnusable` below records for
    /// ADR-016's identity refusals.
    ///
    /// The two *size* ceilings are deliberately NOT here: they are `CeilingExceeded`, which already
    /// carries a declared ceiling's name with the limit and the observed value, and a second shape
    /// for the same fact would make a consumer learn two.
    LodRefused {
        refusal: &'static str,
        detail: String,
    },

    /// The declared or native identity column cannot serve as stable feature identity.
    ///
    /// ADR-016. Covers a missing column, a column whose name cannot be addressed, a type that
    /// cannot widen into `u64` without a transform, a negative value, a null in the column, a
    /// column that is not unique and, the seventh, a file whose own column is named like the row
    /// position, which the session tier would read in its place. All seven are the same failure
    /// from a consumer's side — the id it is handed does not identify one feature — so they share
    /// a variant and are distinguished by `detail`.
    ///
    /// `candidate_columns` (NEXT-CUT.md P0): the file's integer columns of every width admission
    /// takes (`Int8` to `Int64` and `UInt8` to `UInt64`, ADR-016's Note 2026-11-26), in schema
    /// order, unranked and unpreselected — no scoring, no "looks like an id"
    /// guess (that is Alpha data-doctor territory, `docs/05`). A remediation UI lists them; it does
    /// not recommend one. Carried only in this structured field — `Display` below does not mention
    /// it, so the refusal's verbatim text stays unchanged for every existing consumer of it.
    ///
    /// `identity_source` (ADR-016 Amendment 3, Decision 1) is `IdSource::as_envelope_value` of the
    /// source the engine checked when it refused: `file:id` for the file's own `id` column, checked
    /// with no declaration, `mapped:<column>` for a column a declaration named, and the session
    /// value `session-ordinal:file_row_number` for the seventh cause, where the file's own column
    /// takes the place of the row number (its `Display` is `refused: ` and the detail). It carries the
    /// engine's own fact, under the wire's name, and the kernel passes it through. Like
    /// `candidate_columns` it rides only in this structured field: `Display` below does not mention
    /// it.
    IdentityUnusable {
        column: String,
        detail: String,
        candidate_columns: Vec<String>,
        identity_source: String,
    },

    /// The caller's choice to set aside the file's own `id` column (ADR-016 Amendment 3) cannot be
    /// taken: it was sent beside a declared identity column, the file has no column named `id` (or
    /// holds one that no column is read under, which the detail says), or the file's own `id` column
    /// serves as its identity.
    ///
    /// **Refused by name, and nothing opens.** The choice answers a refusal of the file's own `id`
    /// column; the engine never makes it, infers it or falls back to it. Each case states a fact
    /// about this engine's own check and no consequence (the human's ruling of 2026-09-16, round 7:
    /// "Engine messages state engine facts; owners state consequences."). Through the shell, none
    /// of the three is reached unless something changes on disk between the refused attempt and
    /// the choice. The shell offers the choice only beside an `engine.identity_unusable` refusal
    /// whose `identity_source` is `file:id`, which a declared column never gives. So the first is
    /// reached only at a reopen whose project file gained a declaration in between, and the other
    /// two only when the file the choice opens is no longer the file that was refused. All three
    /// can be reached through another client.
    IdentitySetAsideRefused { detail: String },

    /// The source is not the file this dataset opened against — the **structural descriptor**
    /// differs (R-D1/R-D2, `engine/ADMISSION-PREREGISTRATION.md` §2e).
    ///
    /// `detail` names **every component that differed** — size, mtime, footer-length, footer-hash —
    /// because no fixture isolates a single component and an assertion has to be exact without one
    /// (§4's two recorded coverage gaps, the rule adopted there).
    ///
    /// **This is a change detector and it is not a snapshot claim.** It does not establish snapshot
    /// consistency, it cannot detect every in-place modification, and it may detect a change during
    /// a query only at the post-check (Brief A boundary 4, its own words). A change it does not see
    /// is not a check that passed.
    SourceChanged { detail: String },

    /// A path read as a **partitioned** source, a folder or a pattern — R-I4 (§2d; boundary 7).
    ///
    /// The session tier's identity is (dataset-session generation, physical file-row ordinal), and
    /// a file-row ordinal is a position **within one file**. Across a partition set there is no
    /// such position without a declared file order, and declaring one would be a packing contract
    /// this cut does not introduce (A5). Refused by name rather than admitted with an ordinal that
    /// would silently mean a different row per scan.
    ///
    /// The refusal comes on every open path, before any identity is read, with or without a
    /// declared identity column: a declaration does not change it, so the message offers none. The
    /// session tier's reasoning above is why the ordinal path cannot admit a partitioned source.
    IdentityOrdinalPartitionedUnsupported { detail: String },

    /// This engine's own record of an admission contradicts itself.
    ///
    /// **Not `Source`** — retyped at Brief A P3, on this reasoning and on no cited authority:
    /// `Source` is "the file could not be opened or read at all", and a caller shown that for an
    /// internal inconsistency would go looking at its own file for a defect that is in this code.
    /// One construction site is `dataset::open_inner`'s provenance arm, which a
    /// `debug_assert` already calls unreachable: a provenance class is a recorded fact and is never
    /// substituted for a missing one, so the alternative to this variant is filling one in.
    /// Another is `geoparquet::check_repeated_members`, at a byte it does not expect.
    ///
    /// It mints a **fifth** typed SKP code for this cut (`engine.internal_inconsistency`) beyond
    /// boundary 9's three and boundary 8's publish-class one — recorded so an A3/A5 reviewer reads
    /// the count as the retype it is, not as scope creep. No input reaches it that did not already
    /// reach `EngineError::Source`.
    InternalInconsistency { detail: String },

    /// One feature alone is larger than the largest batch this engine will emit.
    ///
    /// Separate from `CeilingExceeded` because the remedy differs and the diagnosis has to name a
    /// feature: this is not a batch that grew past a ceiling by accumulating rows, it is a single
    /// geometry that cannot be carried whole. Without the id there is no way to find it in a file
    /// with millions of rows.
    FeatureTooLarge { id: u64, limit: u64, saw: u64 },

    /// A DuckDB connection could not be created or configured.
    ///
    /// Separate from `Source` because the two name different things: `Source` is about the file,
    /// this is about the execution resource the query would have run on. A caller that cannot tell
    /// them apart cannot tell "this file is unreadable" from "this process is out of connections".
    ConnectionSetup { detail: String },

    /// A column cannot be carried in a published bundle's partitions.
    ///
    /// Covers a column that is not in the file, a type outside the admissible set, the geometry or
    /// identity column named as an attribute, and a column named twice. They share a variant
    /// because from a caller's side they are one failure — this projection cannot be published —
    /// and `detail` says which.
    AttributeUnpublishable { column: String, detail: String },

    /// The source's bytes are not the bytes that were pinned.
    ///
    /// `detected_by` names **which check found it**, because the two checks establish different
    /// things: a content-hash re-read is a statement about the bytes, and the length/modification
    /// heuristic is a fail-closed guard that is not a content hash and must never be read as one.
    SourceChangedUnderPublish {
        pinned: String,
        observed: String,
        detected_by: &'static str,
    },

    /// A dataset's bounded connection capacity is fully leased.
    ///
    /// **A refusal, never a queue.** Waiting for a connection would be an admission policy wearing
    /// a pool's clothes, and `protocol/data-plane/README.md` reserves the queue-versus-refuse
    /// question for **ADR-014**. This ceiling is provisional and reversible, exactly as that
    /// crate's own N+1 refusal is, and nothing here may be cited as evidence about ADR-014.
    ConnectionsExhausted {
        class: &'static str,
        capacity: usize,
    },

    /// The advisory source-change watcher lost coverage of this source — an overflowed or aborted
    /// OS notification stream, never a detected content change (`engine::watch`,
    /// `SOURCE-WATCHER-PREREGISTRATION.md` §2a).
    ///
    /// **Belongs to the session-ended family and is not retryable**, exactly as
    /// [`Self::SourceChanged`] is, but is a **distinct** code (block-on-sight 3: a coverage loss
    /// must never surface as `engine.source_changed`) — this is a statement that the watch stopped
    /// telling this session anything, not a statement that the file changed.
    ///
    /// **This engine never raises it.** Its product callers are the kernel's refusal sites
    /// (`kernel::skp`), which map a [`crate::watch::WatchSignal::CoverageLost`] onto it.
    SourceCoverageLost { detail: String },

    /// A stream asked for a declared row order **and** a time-budgeted first batch.
    ///
    /// **Refused by construction, and the refusal is the whole protection.** ADR-017 §12's
    /// determinism guarantee — two publishes of the same inputs producing byte-identical partitions
    /// — rests on partition boundaries being a pure function of the row sequence and the declared
    /// ceilings. A clock in the cut decision makes them a function of how fast the machine was, so
    /// the same inputs would publish differently on a loaded machine. Making the combination
    /// unrepresentable is what keeps that a property of the code rather than a convention nobody
    /// can see at a call site (the reason `BatchCutPolicy` has no `Default`).
    TimingDependentOrdering {
        ordering: &'static str,
        cut: &'static str,
    },
}

impl fmt::Display for EngineError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            Self::Source(d) => write!(f, "source: {d}"),
            Self::CrsUndeclared { detail } => write!(
                f,
                "refused: the file declares no CRS and none was asserted by the caller ({detail}). \
                 GeoParquet's OGC:CRS84 default is applied only when the crs key is absent in a file of \
                 version 1.0.0 or 1.1.0; otherwise assert a CRS to open the file (docs/05, no silent \
                 conversion)"
            ),
            Self::CrsAssertionConflict { declared, asserted } => write!(
                f,
                "refused: the file declares CRS {declared} and the caller asserted {asserted}. \
                 A caller assertion is admissible only for a file that declares nothing"
            ),
            Self::CrsAssertionIdentifierBlank => write!(
                f,
                "refused: the caller-asserted CRS identifier is empty or whitespace-only. A \
                 nameless assertion would still admit and flow into describe and a published \
                 bundle's manifest with nothing to identify it by"
            ),
            Self::CrsAssertionDefinitionTooLarge { limit, saw } => write!(
                f,
                "refused: the caller-asserted CRS definition is {saw} bytes, over the declared \
                 ceiling of {limit}. PROJJSON definitions are single-digit KB; paste the pinned \
                 catalog entry or a definition of comparable size"
            ),
            Self::ViewportCrsMismatch { dataset, viewport } => write!(
                f,
                "refused: the viewport is expressed in {viewport} and the dataset is in {dataset}. \
                 This slice performs no reprojection, so a viewport in another CRS cannot be \
                 honoured (docs/05: mixing CRS without a declared transform is an error)"
            ),
            Self::ViewportCrsUnidentifiable => write!(
                f,
                "refused: the dataset's CRS is definition-only and carries no authority and code, \
                 so a viewport cannot name it. Send the viewport without a CRS to declare it is \
                 expressed in the dataset's own CRS"
            ),
            Self::AxisOrderUnestablished { detail } => write!(
                f,
                "refused: axis order could not be established from the file's CRS definition ({detail})"
            ),
            // Corrected at Brief A P1 (ADR-032's Proposed record names it): the message claimed the
            // engine "emits (easting, northing) only" while `crs.rs:122-123` has always admitted
            // `LongitudeLatitude` as well. What is true is that both x-first orders are emitted and
            // nothing else is, because nothing is normalized to get there.
            Self::AxisOrderUnsupported { established } => write!(
                f,
                "refused: established axis order is {established}; this slice performs no axis \
                 normalization and emits x-first orders only — (easting, northing) or \
                 (longitude, latitude)"
            ),
            Self::FormatDefaultContradicted { detail } => write!(
                f,
                "refused: the file declares no CRS, so GeoParquet's absent-key rule supplied \
                 OGC:CRS84 — and the file's own coordinates contradict it ({detail}). A coordinate \
                 outside ±180/±90 is not longitude/latitude on WGS84. Assert the CRS this file is \
                 actually in to open it"
            ),
            Self::GeoMetadata(d) => write!(f, "geo metadata: {d}"),
            Self::NoCoveringBbox { detail } => write!(
                f,
                "refused: viewport filter needs a covering bbox column ({detail}); this slice has \
                 no spatial index (docs/07 open gate)"
            ),
            Self::Wkb(d) => write!(f, "wkb: {d}"),
            Self::EncodingMismatch { claimed, found } => {
                write!(f, "encoding mismatch: claimed {claimed}, found {found}")
            }
            Self::Query(d) => write!(f, "query: {d}"),
            Self::Arrow(d) => write!(f, "arrow: {d}"),
            Self::Cancelled => write!(f, "cancelled"),
            Self::CeilingExceeded { ceiling, limit, saw } => {
                write!(f, "declared ceiling {ceiling} exceeded: limit {limit}, saw {saw}")
            }
            Self::LodRefused { refusal, detail } => {
                write!(f, "refused ({refusal}): {detail}")
            }
            // The session value has its own form: the prefix below says the named column cannot
            // serve as identity, and a column of that name can serve once it is declared.
            Self::IdentityUnusable { detail, identity_source, .. }
                if *identity_source == crate::identity::IdSource::SessionOrdinal.as_envelope_value() =>
            {
                write!(f, "refused: {detail}")
            }
            Self::IdentityUnusable { column, detail, candidate_columns: _, identity_source: _ } => write!(
                f,
                "refused: `{}` cannot serve as stable feature identity — {detail}",
                crate::addressability::render_visible_escape(column)
            ),
            Self::IdentitySetAsideRefused { detail } => write!(f, "refused: {detail}"),
            // **Two sentences, and both are facts about this engine's own check**: what it found
            // differing, and what the check does not establish (boundary 4's limitation, in that
            // boundary's own words). No "snapshot" claim and no "was verified" anywhere (A1,
            // boundary 2).
            //
            // **What is deliberately absent: the consequence and the guidance.** The text carried
            // "Everything read for this session is discarded … reopen the file to continue" until
            // the human's ruling of 2026-09-16 (question round 7): *"the engine's SourceChanged
            // Display text states the engine's fact only — 'the source file changed while it was
            // open (<component>)' — and never a consequence: the engine cannot know what the shell
            // discarded, so the consequence sentence belongs to the owner that performs it, added
            // by P3b when it becomes true. Engine messages state engine facts; owners state
            // consequences."* The owner's sentence lives in
            // `frontends/shell/src/admission/formatRefusal.ts::refusalGuidance`, and P3b is what
            // makes a stronger one true.
            Self::SourceChanged { detail } => write!(
                f,
                "refused: the source file changed while it was open ({detail}). This check does not \
                 establish snapshot consistency, cannot detect every in-place modification, and may \
                 detect a change during a query only after that query has finished reading"
            ),
            Self::IdentityOrdinalPartitionedUnsupported { detail } => write!(
                f,
                "refused: this path is read as a folder or a pattern, not \
                 as one file ({detail}). This engine opens a single file only, and it \
                 refuses such a path before reading it, whether or not an identity column is \
                 declared"
            ),
            Self::InternalInconsistency { detail } => {
                write!(f, "internal inconsistency: {detail}")
            }
            Self::FeatureTooLarge { id, limit, saw } => write!(
                f,
                "feature {id} needs about {saw} B on its own, above the declared per-batch \
                 ceiling of {limit} B; it cannot be carried in one batch"
            ),
            Self::ConnectionSetup { detail } => {
                write!(f, "duckdb connection could not be prepared: {detail}")
            }
            Self::AttributeUnpublishable { column, detail } => write!(
                f,
                "refused: `{}` cannot be published as an attribute — {detail}. Nothing is \
                 cast, widened or stringified to make a column fit; a conversion the caller did \
                 not ask for is the silent conversion docs/01 principle 8 forbids",
                crate::addressability::render_visible_escape(column)
            ),
            Self::SourceChangedUnderPublish { pinned, observed, detected_by } => write!(
                f,
                "refused: the source is not what was pinned — pinned {pinned}, observed {observed} \
                 ({detected_by}). A bundle built across a changing source would carry a content \
                 hash describing bytes it does not contain"
            ),
            Self::ConnectionsExhausted { class, capacity } => write!(
                f,
                "refused: this dataset's {class} connection capacity ({capacity}) is fully leased. \
                 The engine refuses rather than queueing; queueing would decide an admission \
                 policy that is reserved elsewhere"
            ),
            // [P6 placeholder]: the human's wording is owed at P6 (§7's placeholder list); this
            // states the engine's own fact only — a lost OS notification stream, never a claim
            // about the file's bytes — and no consequence (the operator-visible-text rule).
            Self::SourceCoverageLost { detail } => write!(
                f,
                "[P6 placeholder] refused: the advisory watch on this source lost coverage ({detail}). \
                 This is not a statement that the file changed — the OS notification stream this \
                 session was relying on stopped reporting, and this check cannot see whether the \
                 file changed while it was not"
            ),
            Self::TimingDependentOrdering { ordering, cut } => write!(
                f,
                "refused: ordering `{ordering}` cannot be combined with batch-cut policy `{cut}`. \
                 A declared row order exists so partition boundaries are a pure function of the \
                 row sequence; a time budget in the cut decision would make them a function of \
                 machine load, and ADR-017 §12's byte-identical-republish guarantee rests on them"
            ),
        }
    }
}

impl std::error::Error for EngineError {}

pub type Result<T> = std::result::Result<T, EngineError>;

#[cfg(test)]
mod tests {
    /// The `CrsUndeclared` text is the human's wording, from item 5 of
    /// `state/directives/2026-10-10-docs-lane-slot-2-order-reaim-answers-strike-crs-wording.md`;
    /// rewording it must break this test, and rewording it is the human's decision.
    #[test]
    fn the_crs_undeclared_message_is_the_human_wording_byte_for_byte() {
        let e = crate::crs::admit(None, None, None).unwrap_err();
        assert_eq!(
            e.to_string(),
            "refused: the file declares no CRS and none was asserted by the caller (no `geo` \
            metadata CRS on the primary geometry column). GeoParquet's OGC:CRS84 default is \
            applied only when the crs key is absent in a file of version 1.0.0 or 1.1.0; \
            otherwise assert a CRS to open the file (docs/05, no silent conversion)"
        );
    }
}
