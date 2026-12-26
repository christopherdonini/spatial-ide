// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! The eight SKP v0 commands: `open_dataset`, `describe`, `viewport_query`, `cancel`,
//! `close_dataset`, from `skp/0.12` `record_step`, from `skp/0.13` `save_project` and from `skp/0.14`
//! `open_project`. Nothing else — see `../../SKP-V0.md` §4's named-deferral list.
//!
//! Every struct here is `#[serde(deny_unknown_fields)]` in both directions: adding, removing or
//! retyping a field is a new `skp` version string, never a tolerant reader (SKP-V0.md §4 item 13).

use serde::{Deserialize, Serialize};

use crate::v0::{DatasetHandle, DecU64, HexF64, SessionRef, StreamHandle};

// ---------------------------------------------------------------------------------------------
// open_dataset
// ---------------------------------------------------------------------------------------------

#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct OpenDatasetRequest {
    pub skp: String,
    /// UTF-8, absolute; passed to the engine's open as received. Never a data-plane value — the path
    /// stays on the control plane for its whole life.
    pub path: String,
    /// Client-minted (SKP-V0.md §3): names this specific open so `cancel` can stop it before it
    /// returns a handle.
    pub cancel_key: String,
    /// `skp/0.2`: an explicit CRS assertion, admitted only over a file that declares none
    /// (ADR-015 §4). `null` declares "no assertion" — matches `bbox_crs`/`filter`'s own discipline
    /// (SKP-V0.md §7.2): the field carries no `#[serde(default)]`, always present on the wire, and
    /// a plain `Option<CrsAssertion>` with `None` still serializes to JSON `null`, never an absent
    /// key. The wire carries no attribution (`by`/`at`) — the host mints those (ADR-004
    /// Amendment 4; ADR-024 F-5).
    pub crs_assertion: Option<CrsAssertion>,
    /// `skp/0.2`: an explicit declaration of which column carries feature identity (ADR-016
    /// §3–§7). Same discipline as `crs_assertion` above: `null` means "no declaration", never an
    /// absent key.
    pub identity: Option<IdentityDeclaration>,
    /// **`skp/0.16`** (ADR-016, Amendment 3): the caller's choice to set aside a single file's own
    /// `id` column and open the file on the session tier, identified by row position for this
    /// session only. Always present, `false` for no choice: it carries no `#[serde(default)]`, so a
    /// request that omits the member is a deserialize failure. It is a member of its own and never
    /// travels inside [`IdentityDeclaration`], which is also what a project records, and nothing of
    /// it is recorded in a project file, a session history or a bundle. It is refused by name
    /// (`engine.identity_set_aside_refused`) beside a declared `identity`, over a file with no
    /// `id` column, and over a file whose own `id` column serves.
    /// Over a file with a top-level column of its own named `file_row_number`, in any ASCII letter
    /// case, the choice is refused as `engine.identity_unusable` once the file's own `id` has been
    /// refused, because a read of that name returns the column and not the row position.
    pub set_aside_file_id: bool,
}

/// `skp/0.2`: a caller-asserted CRS for `open_dataset` (ADR-015 §4). Admitted only over a file
/// that declares no CRS; refused, without comparing, over a file that already declares one
/// (`engine.crs_assertion_conflict`). No attribution field here — the wire never carries `by`/`at`
/// (ADR-004 Amendment 4); the host mints both when it records the assertion.
#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct CrsAssertion {
    pub identifier: String,
    pub definition_json: String,
}

/// `skp/0.2`: a caller declaration of which column carries stable feature identity (ADR-016
/// §3–§7), used to admit a file whose identity is not its own `id` column. No attribution field
/// here either, for the same reason as [`CrsAssertion`].
#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct IdentityDeclaration {
    pub column: String,
}

#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct OpenDatasetResponse {
    pub dataset: DatasetHandle,
    /// `skp/0.5`, the advisory source-change watcher (ADR-035 D4): minted once per successful open,
    /// after admission. Returned once, here; carried again only on the
    /// [`crate::v0::DatasetSessionEnded`] event that ends this open's generation.
    pub session: SessionRef,
}

// ---------------------------------------------------------------------------------------------
// describe
// ---------------------------------------------------------------------------------------------

#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct DescribeRequest {
    pub skp: String,
    pub dataset: DatasetHandle,
}

#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct SourceInfo {
    pub path_display: String,
    pub geoparquet_version: String,
    /// **`skp/0.21`.** What the open recorded of the file's other `geo` keys beside the first, which
    /// is the one read. Always present: `null` where there is nothing to tell, which is every file
    /// with one `geo` key. It carries no text from the file, no column name, no CRS and no parse fault
    /// of another key.
    pub other_geo_keys: Option<OtherGeoKeysInfo>,
}

/// **`skp/0.21`.** The record of the other `geo` keys: `differs_in` is not empty, or `some_unusable`
/// is true.
#[derive(Clone, Debug, PartialEq, Eq, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct OtherGeoKeysInfo {
    /// The number of `geo` keys in the file, the first included.
    pub keys: u32,
    /// Each fact in which another key that can be read differs, once, in [`GeoKeyName`]'s order.
    pub differs_in: Vec<GeoKeyName>,
    /// At least one other key cannot be used.
    pub some_unusable: bool,
}

/// **`skp/0.21`.** The seven facts a `geo` key is compared in, a closed set: an unknown name fails
/// to deserialize.
#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum GeoKeyName {
    Version,
    PrimaryColumn,
    Encoding,
    GeometryTypes,
    Crs,
    Covering,
    Bbox,
}

#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct CrsInfo {
    pub identifier: String,
    pub definition_json: Option<String>,
    /// `"file"`, `"caller_asserted"` or `"format-rule"`.
    ///
    /// **`"format-rule"` is `skp/0.3`'s value-domain widening of this existing key** — the human's
    /// ruling of 2026-09-16 (`DECISIONS-PENDING.md` RULED 2026-09-16 — question round 3, item 3).
    /// An admission GeoParquet's absent-`crs`-key rule supplied used to record `"file"`, which said
    /// the file declared a CRS it does not declare, and that false record reached published bundle
    /// manifests. The *specific* rule is carried beside it in [`Self::provenance`]
    /// (`"crs:format-default"`): this key says a rule supplied it, that one says which.
    pub source: String,
    pub asserted_by: Option<String>,
    pub asserted_at: Option<String>,
    /// **ADR-026 decision 2** (this cut's P2), `Some` only when `source == "caller_asserted"`:
    /// `catalog:<id>@sha256:<first-12-hex>` if the assertion's `definition_json` matched a pinned
    /// in-tree catalog entry's own content hash exactly, `pasted` otherwise. Host-derived at open
    /// (`kernel/src/skp.rs::host_minted_crs_assertion`) — never present on any request; a file's
    /// own declared CRS never went through either ADR-026 supply route, so this is `None` for
    /// `source == "file"`. **Entry 30 (2026-09-03):** an assertion carrying no definition at all
    /// (the CLI `--assert-crs` route, `definition_provenance(None)`) records `none-supplied` — it
    /// previously recorded `pasted`, asserting an action that never happened. A value-domain
    /// widening of this existing field (no new key), so it rides `skp/0.2` with no bump (RULED
    /// 2026-09-04, entry-6 shape + expiry clause); full record in `SKP-V0.md`'s entry-30 addendum.
    pub definition_provenance: Option<String>,
    pub axis_order: String,
    /// Always `"none-performed"` in this slice — no axis normalization is performed anywhere.
    pub axis_normalization: String,
    /// **`skp/0.3`, Brief A boundary 9's `crs.provenance`.** How this dataset's CRS was
    /// established, as a recorded fact and never a judgement: `"crs:declared"` (the file's own
    /// `crs` member), `"crs:asserted"` (a caller's assertion) or `"crs:format-default"`
    /// (GeoParquet's published rule for an absent `crs` key, applied only from text pinned in this
    /// tree).
    ///
    /// **It says nothing about whether the file's producer conformed.** An absent `crs` key is not
    /// evidence that the producer had no CRS — a real GDAL rewrite of a file declaring EPSG:4326
    /// wrote no key at all (`engine/ADMISSION-PREREGISTRATION.md` §1) — so this value names the
    /// route, not a claim about the file.
    pub provenance: String,
    /// **`skp/0.3`, Brief A boundary 9's `axis.provenance`.** How the **data's** axis order was
    /// established: `"axis:declared"` (read from the CRS definition) or `"axis:format-override"`
    /// (the format's WKB rule, where the definition's own order says otherwise). The definition's
    /// declared order is retained engine-side as a recorded fact and is never discarded.
    pub axis_provenance: String,
    /// **`skp/0.3`** — the P2-held display-convention carrier, closed at P3 rather than carried
    /// silently. `Some` exactly for a geographic-degrees dataset, carrying
    /// `spatial_engine::GEOGRAPHIC_DISPLAY_CONVENTION` **verbatim from the Rust constant**.
    ///
    /// It travels over the wire for one reason: so that no client retypes it. It is a **display
    /// statement only** — no coordinate value is transformed by anything in this engine,
    /// `axis_normalization` stays `"none-performed"`, and nothing here licenses a reprojection.
    /// It is never paraphrased, shortened or reworded.
    pub display_convention: Option<String>,
    /// **`skp/0.4`, crs-unit-fact-and-bounds.** The engine's recorded
    /// `AdmissionRecord::coordinate_unit` class, closed over exactly four values. `Other` means
    /// both axes named one unit that is neither degree nor metre; its name is not carried. The
    /// unit's source is not carried either — this field states only the class, never how it was
    /// established.
    pub unit: CrsUnit,
}

/// **`skp/0.4`, crs-unit-fact-and-bounds.** The four coordinate-unit classes a `describe` response
/// can carry, a closed projection of `spatial_engine::CoordinateUnit` (`engine/src/geoparquet.rs`).
/// Serialized lowercase; an unknown string fails to deserialize — there is no fifth value and no
/// tolerant fallback.
#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "lowercase")]
pub enum CrsUnit {
    Degree,
    Metre,
    Other,
    Unestablished,
}

#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct GeometryInfo {
    pub column: String,
    /// The engine's encoding for this open, `"geoarrow.polygon"`, `"geoarrow.multipolygon"`,
    /// `"geoarrow.point"`, `"geoarrow.linestring"` or `"geoarrow.multilinestring"` (ADR-034
    /// Decision 2; the third value is `skp/0.10`, the fourth and fifth `skp/0.11`): the value every
    /// batch's envelope carries, fixed at open and never varying per batch. It is the engine's
    /// fact, never the file's own type; see [`Self::declared_types`] for the file's declaration.
    pub encoding: String,
    /// **`skp/0.9`, ADR-034 Decision 3.** The file's `geometry_types` as declared, in declared
    /// order and with its case as written: the source fact beside [`Self::encoding`]. `None`
    /// (serialized as `null`, never omitted) means the key is absent; `Some` of an empty list
    /// (`[]`) means the file declares an empty list. The two are different facts and stay distinct
    /// on the wire (round 59, item 4's ruling (b1)).
    pub declared_types: Option<Vec<String>>,
    /// Always `"interleaved-xy"` in this slice.
    pub coordinate_layout: String,
    /// ADR-010 rule 1's envelope tag, surfaced. Always `"authoritative-project-crs"` here — this is
    /// the tag a bulk batch's own schema metadata already carries; `describe` states it once so the
    /// UI need not decode an Arrow schema just to show it.
    pub frame: String,
}

#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct IdentityInfo {
    /// `"file:id"`, `"mapped:<column>"` or `"session-ordinal:file_row_number"`.
    pub source: String,
    /// What was actually checked about uniqueness — **never the bare word "unique"** (ADR-016 §6).
    ///
    /// `"verified-at-open-full-file"` or `"declared-not-verified"` are ADR-016 §6's own two values.
    /// `skp/0.3` adds a third, `"by-construction-within-generation"`, for the session tier: no scan
    /// ran, and the value names the basis rather than claiming a scan's result. That third value
    /// comes from ADR-016 Amendment 1, which the ADR records as Accepted (2026-09-23); this cut
    /// implements that tier.
    pub uniqueness: String,
    pub verified_rows: Option<DecU64>,
    pub max_value: Option<DecU64>,
    pub js_exact: Option<bool>,
    /// **`skp/0.3`, Brief A boundary 9's `identity.class`.** Which identity tier admitted this
    /// dataset: `"native"` (the file's own `id` column), `"mapped"` (a caller-declared column) or
    /// `"session-ordinal"` (neither, on a single file — the session tier).
    pub class: String,
    /// **`skp/0.3`** — boundary 9's "session-tier statement", `Some` exactly when `class` is
    /// `"session-ordinal"`.
    ///
    /// Carries `spatial_engine::SESSION_IDENTITY_STATEMENT` verbatim, for the reason
    /// `CrsInfo::display_convention` carries its own constant: so that no client retypes it. **It
    /// makes no snapshot claim** — it says the identity does not outlive this open, never that the
    /// open read one snapshot (Brief A boundary 4, block-on-sight A1).
    ///
    /// **No generation value appears here or anywhere else on the wire** (boundary 9;
    /// `engine/ADMISSION-PREREGISTRATION.md` §13 D). The generation that namespaces the ordinals is
    /// kernel and client state, minted per open, never persisted and never published.
    pub session_statement: Option<String>,
    /// **`skp/0.15`** (ADR-016, Amendment 2 and the Note 2026-11-26): the candidate list a caller
    /// may declare an identity column from, `Some` exactly when `class` is `"session-ordinal"`.
    /// It may be empty. On a native or a mapped identity it is `None`, and the key is still
    /// present on the wire, as `null`: the refusal carries the list there.
    ///
    /// It is the engine's list, from the same function and in the same order as
    /// `engine.identity_unusable`'s `candidate_columns` field: schema order, unranked,
    /// unpreselected. On an open made by `set_aside_file_id` the file's own `id` column is left
    /// out of it. It names what may be declared and is never a declaration or a recommendation.
    pub candidate_columns: Option<Vec<String>>,
    /// **`skp/0.16`** (ADR-016, Amendment 3): the column the caller chose to set aside, `Some("id")`
    /// exactly on a session-tier open made by that choice (`open_dataset`'s `set_aside_file_id`) and
    /// `None` on every other open, a file with no `id` column included. The key is always present on
    /// the wire, as `null` when `None`. A client that shows the identity says beside the session
    /// statement that this member is set, so that the summary says the user chose row position.
    pub set_aside_column: Option<String>,
}

#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct FieldInfo {
    pub name: String,
    pub arrow_type: String,
    pub nullable: bool,
    /// **`skp/0.6`, attribute projection on `viewport_query`.** Whether this column could be named
    /// in a `viewport_query.columns` projection **today, live** — computed from
    /// `spatial_engine::attributes::admit_projection_column`, never a claim about publishing: a
    /// projectable `Float32`, dictionary-encoded or `Date32` column is still refused at publish
    /// preflight by the bundle-format restriction (`kernel/src/publish`), which this fact knows
    /// nothing about.
    pub projectable: bool,
    /// The file's own name for this column, where `name` is not it. `None` when the two are the same.
    /// `Some("")` is a column whose name in the file is empty. Top-level columns only.
    pub name_in_file: Option<String>,
}

/// **C2** (SKP-V0.md §2): never a bare integer. `basis` names what was actually established.
#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct RowCount {
    pub basis: String,
    pub value: Option<DecU64>,
}

/// **C1** (SKP-V0.md §2): no `Dataset::bounds()` accessor exists, so `describe` never claims one.
/// `basis` is always `"not-established-at-open"` and `value` is always `null` in v0 — the type
/// stays four-cornered so a future basis (e.g. a covering-bbox aggregate) is a value change, not a
/// shape change.
#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct Extent {
    pub basis: String,
    pub value: Option<[HexF64; 4]>,
}

#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct LicenseInfo {
    pub license: Option<String>,
    pub attribution: Option<String>,
    pub redistribution: Option<String>,
    pub declares_anything: bool,
}

#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct DescribeResponse {
    pub source: SourceInfo,
    pub crs: CrsInfo,
    pub geometry: GeometryInfo,
    pub identity: IdentityInfo,
    pub schema: Vec<FieldInfo>,
    pub covering_bbox: bool,
    pub row_count: RowCount,
    pub extent: Extent,
    pub license: LicenseInfo,
    /// **`skp/0.3`, Brief A boundary 9's sanity-check level.**
    pub sanity: SanityInfo,
    /// `skp/0.5`, the advisory source-change watcher. Fixed at admission and never rewritten by a
    /// later loss (rule 3) — a dataset with no armed watch reports `checks-only` with the reason
    /// naming why. Independent of [`Self::checks`] and [`Self::session_end`] (addition 1): neither
    /// field ever rewrites another.
    pub coverage: SourceCoverage,
    /// `skp/0.5`. What [`crate::v0::CheckComponent`]s this open's structural descriptor could not
    /// establish — `ADMISSION-PREREGISTRATION.md`'s degradation, carried on the wire for the first
    /// time (ADR-016 A1 item 2's owed display).
    pub checks: SourceChecks,
    /// `skp/0.5`. `Some` exactly once this dataset's generation has ended; the key is always present.
    pub session_end: Option<EndReason>,
}

/// `skp/0.5`. Whether this open's source is under active OS notification, or falls back to the
/// pre-check/post-check descriptor comparison alone. Closed, kebab-case, no fallback (the `skp/0.4`
/// `CrsUnit` precedent).
#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "kebab-case")]
pub enum CoverageState {
    Watching,
    ChecksOnly,
}

#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct SourceCoverage {
    pub state: CoverageState,
    /// `Some` exactly for `checks-only` — the key is always present (addition 1).
    pub reason: Option<String>,
}

/// `skp/0.5`. Whether every structural-descriptor component was established at open.
#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "kebab-case")]
pub enum ChecksState {
    Full,
    Degraded,
}

/// `skp/0.5`. A structural-descriptor component this open could not establish
/// (`engine::descriptor::SourceDescriptor::unestablished_components`'s vocabulary).
#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "kebab-case")]
pub enum CheckComponent {
    Mtime,
    FooterHash,
}

#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct SourceChecks {
    pub state: ChecksState,
    /// Non-empty exactly for `degraded` (addition 1).
    pub components: Vec<CheckComponent>,
}

/// `skp/0.5`. Why a dataset-session generation ended — carried on `describe.session_end` and on the
/// [`crate::v0::DatasetSessionEnded`] event. Closed, kebab-case, no fallback.
#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "kebab-case")]
pub enum EndReason {
    ObservedChange,
    CoverageLost,
}

/// What the range check was decided from at this open — **`skp/0.3`**.
///
/// **A sanity check convicts, never confirms** (Brief A settled boundary 2). No value here says a
/// file passed, is valid, or was verified: `level` names what was read and `reason` names where it
/// was read from. A file inside ±180/±90 is not thereby correct — a projected file sits inside that
/// domain too — and the level `"none"` means *not checked*, never *nothing wrong*.
#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct SanityInfo {
    /// `"metadata"` (footer-resident facts only), `"sample"` (a bounded read of the covering bbox
    /// columns, never the WKB) or `"none"`.
    pub level: String,
    /// What the level was decided from, in the engine's own recorded words.
    pub reason: String,
}

// ---------------------------------------------------------------------------------------------
// viewport_query
// ---------------------------------------------------------------------------------------------

#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct Bbox {
    pub xmin: HexF64,
    pub ymin: HexF64,
    pub xmax: HexF64,
    pub ymax: HexF64,
}

/// The single dialect `skp/0.1` admits for [`Filter::predicate`] (design note item 2: `skp/1` is
/// RESERVED and would be where a second dialect, if ever added, gets its own version string — not
/// this one). It is the only value [`Filter::new`] accepts for `dialect`. Any other value is
/// refused at construction and, through the same constructor, at deserialization, as a serde error
/// before any host code runs. No `skp.filter_*` code is produced for a wrong dialect (SKP-V0
/// §7.5's note of 2026-11-05).
pub const FILTER_DIALECT_DUCKDB_EXPR_0: &str = "duckdb-expr/0";

/// A row filter carried on `viewport_query` (design note item 1): a boolean expression in the
/// declared `dialect`, composed by the host into the query it already builds — never a whole SQL
/// statement, never a derived-dataset handle. `predicate` is opaque text here; this crate does not
/// parse or admit it (docs/09's allowlist walk is engine/kernel work, a later phase) — it only
/// enforces that `dialect` names the one dialect this host speaks, so an unsupported dialect fails
/// before the predicate text is ever looked at.
#[derive(Clone, Debug, Serialize)]
pub struct Filter {
    pub predicate: String,
    pub dialect: String,
}

impl Filter {
    /// Construct a `Filter`, refusing any `dialect` other than [`FILTER_DIALECT_DUCKDB_EXPR_0`].
    /// The same check backs the `Deserialize` impl below (via this constructor), so a `Filter`
    /// built directly in Rust cannot skip a check a wire value is subject to.
    pub fn new(predicate: impl Into<String>, dialect: impl Into<String>) -> Result<Self, String> {
        let dialect = dialect.into();
        if dialect != FILTER_DIALECT_DUCKDB_EXPR_0 {
            return Err(format!(
                "unsupported filter dialect `{dialect}`; this host speaks `{FILTER_DIALECT_DUCKDB_EXPR_0}`"
            ));
        }
        Ok(Self {
            predicate: predicate.into(),
            dialect,
        })
    }
}

impl<'de> Deserialize<'de> for Filter {
    fn deserialize<D>(d: D) -> Result<Self, D::Error>
    where
        D: serde::Deserializer<'de>,
    {
        #[derive(Deserialize)]
        #[serde(deny_unknown_fields)]
        struct Raw {
            predicate: String,
            dialect: String,
        }
        let raw = Raw::deserialize(d)?;
        Filter::new(raw.predicate, raw.dialect).map_err(serde::de::Error::custom)
    }
}

#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct ViewportQueryRequest {
    pub skp: String,
    pub dataset: DatasetHandle,
    pub bbox: Option<Bbox>,
    /// `null` declares "in the dataset's own CRS" (ADR-015 §7). Never inferred from silence — a
    /// present `bbox` with an absent `bbox_crs` is exactly that declaration, not a missing field.
    pub bbox_crs: Option<String>,
    pub limit: Option<DecU64>,
    /// `null` means no filter (matches `bbox_crs`'s discipline: always present on the wire, never
    /// omitted — deny_unknown_fields plus this struct's own derive requires the key, and a plain
    /// `Option<T>` field still serializes to JSON `null`, never an absent key, because nothing here
    /// opts into `skip_serializing_if`). `describe` is untouched by this field (design note item 1).
    pub filter: Option<Filter>,
    /// **`skp/0.6`, attribute projection on `viewport_query`.** An ordered, caller-declared list of
    /// attribute column names to stream alongside `id` and geometry. Same discipline as `bbox_crs`
    /// and `filter`: no `#[serde(default)]`, no `skip_serializing_if`, and `None` serializes to JSON
    /// `null` — always present, never omitted. `null` means the frame carries no attribute columns,
    /// unchanged from every version before this one; `Some(&[])` is refused (`skp.projection_empty_list`),
    /// never read as `null`.
    pub columns: Option<Vec<String>>,
    /// **`skp/0.23`, the unplaced rows (ADR-038).** `true` asks for the rows whose stored bounding
    /// box is missing, not finite or out of order, through one statement over the whole file, and
    /// the stream's clean end then carries a count (terminal code 6). It takes no area: `true`
    /// with a `bbox` that is not `null` is refused as `skp.unplaced_rows_with_bbox`. Same
    /// discipline as `columns`: always present on the wire, never defaulted, never omitted.
    pub unplaced_rows: bool,
}

#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct ViewportQueryResponse {
    /// A ticket, not a data channel (ADR-019). Redeemed exactly once by the data plane.
    pub stream: StreamHandle,
    pub expires_in_ms: u32,
}

// ---------------------------------------------------------------------------------------------
// cancel
// ---------------------------------------------------------------------------------------------

#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct CancelRequest {
    pub skp: String,
    /// Either a [`StreamHandle`] or a `CancelKey`, disambiguated by the host on its `_` prefix
    /// (`sh_...` vs a client-chosen key). Untyped here because a single request may legitimately
    /// name either kind and the wire does not know in advance which.
    pub handle: String,
}

/// `cancel`'s `state` (SKP-V0.md §1): the three values the spec gives, closed. Serialized
/// snake_case; any other string fails to deserialize — there is no fourth value and no tolerant
/// fallback (SKP-V0.md §4 item 13; the `skp/0.4` `CrsUnit` precedent).
#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum CancelState {
    Requested,
    Unknown,
    AlreadyTerminal,
}

#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct CancelResponse {
    /// One of [`CancelState`]'s three values. No timestamp, counter or duration here —
    /// ADR-004 Amendment 4 forbids instrument surface as an SKP field.
    pub state: CancelState,
}

// ---------------------------------------------------------------------------------------------
// close_dataset
// ---------------------------------------------------------------------------------------------

#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct CloseDatasetRequest {
    pub skp: String,
    pub dataset: DatasetHandle,
}

#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct CloseDatasetResponse {
    pub cancelled_streams: u32,
}

// ---------------------------------------------------------------------------------------------
// record_step
// ---------------------------------------------------------------------------------------------

/// **`skp/0.12`.** Records, in the kernel's session history (ADR-036 §12, Accepted 2026-10-22), one change a
/// client has already committed. The kernel mints the step's id and `at` and takes `actor` and
/// `effect` itself, so none of the four crosses the wire (ADR-004 Amendment 4), and neither does a
/// space or a coordinate. It applies nothing.
#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct RecordStepRequest {
    pub skp: String,
    pub dataset: DatasetHandle,
    pub intent: StepIntent,
}

/// `{action, params}`, ADR-036 §6's `intent` member and the shell's `ViewTransition` for the same
/// two actions. Closed: any other action, an unknown key or a mistyped parameter is refused at
/// deserialize.
#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(tag = "action", content = "params", deny_unknown_fields)]
pub enum StepIntent {
    #[serde(rename = "filter.apply")]
    FilterApply(FilterApplyParams),
    #[serde(rename = "style.set")]
    StyleSet(StyleSetParams),
}

/// `filter` is always present, `null` for no filter. An absent key is refused too, so `{}` is never
/// read as "clear the filter".
#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct FilterApplyParams {
    #[serde(deserialize_with = "key_present")]
    pub filter: Option<Filter>,
}

/// An `Option` member that the wire must carry: `null` is "none", and an absent key is refused.
fn key_present<'de, D, T>(d: D) -> Result<Option<T>, D::Error>
where
    D: serde::Deserializer<'de>,
    T: Deserialize<'de>,
{
    Option::<T>::deserialize(d)
}

/// One of the four properties the style panel commits, with the value type it has. A colour is
/// text here; the kernel checks its spelling.
///
/// On the wire the four properties are `{"property": …, "value": …}`, and `fillColor`'s value is
/// a colour or, from `skp/0.13`, a categorical match ([`ColourMatch`]). Here those two are two
/// variants, `FillColor` and `FillColorMatch`, and `StyleSetWire` is the one wire shape for all
/// five, closed in both directions: a match on any other property, an unknown key or a mistyped
/// value is refused at deserialize.
#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(from = "StyleSetWire", into = "StyleSetWire")]
pub enum StyleSetParams {
    FillColor { value: String },
    FillColorMatch { value: ColourMatch },
    FillOpacity { value: f64 },
    OutlineColor { value: String },
    OutlineWidth { value: OutlineWidthValue },
}

#[derive(Clone, Serialize, Deserialize)]
#[serde(tag = "property", deny_unknown_fields)]
enum StyleSetWire {
    #[serde(rename = "fillColor")]
    FillColor { value: FillColorWire },
    #[serde(rename = "fillOpacity")]
    FillOpacity { value: f64 },
    #[serde(rename = "outlineColor")]
    OutlineColor { value: String },
    #[serde(rename = "outlineWidth")]
    OutlineWidth { value: OutlineWidthValue },
}

#[derive(Clone, Serialize, Deserialize)]
#[serde(untagged)]
enum FillColorWire {
    Colour(String),
    Match(ColourMatch),
}

impl From<StyleSetWire> for StyleSetParams {
    fn from(wire: StyleSetWire) -> Self {
        match wire {
            StyleSetWire::FillColor {
                value: FillColorWire::Colour(value),
            } => Self::FillColor { value },
            StyleSetWire::FillColor {
                value: FillColorWire::Match(value),
            } => Self::FillColorMatch { value },
            StyleSetWire::FillOpacity { value } => Self::FillOpacity { value },
            StyleSetWire::OutlineColor { value } => Self::OutlineColor { value },
            StyleSetWire::OutlineWidth { value } => Self::OutlineWidth { value },
        }
    }
}

impl From<StyleSetParams> for StyleSetWire {
    fn from(params: StyleSetParams) -> Self {
        match params {
            StyleSetParams::FillColor { value } => Self::FillColor {
                value: FillColorWire::Colour(value),
            },
            StyleSetParams::FillColorMatch { value } => Self::FillColor {
                value: FillColorWire::Match(value),
            },
            StyleSetParams::FillOpacity { value } => Self::FillOpacity { value },
            StyleSetParams::OutlineColor { value } => Self::OutlineColor { value },
            StyleSetParams::OutlineWidth { value } => Self::OutlineWidth { value },
        }
    }
}

/// **`skp/0.13`.** ADR-017 §5a's categorical match, as `fillColor`'s value:
/// `{"match": {"column", "cases": [{"when", "then"}, …], "on_null", "on_unmatched"}}`. Every colour
/// is `#rrggbb` text and every member is required. This crate checks the shape only; the kernel
/// checks the rest, against the style model and the open's own columns.
#[derive(Clone, Debug, PartialEq, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct ColourMatch {
    #[serde(rename = "match")]
    pub spec: ColourMatchSpec,
}

#[derive(Clone, Debug, PartialEq, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct ColourMatchSpec {
    pub column: String,
    pub cases: Vec<ColourCase>,
    pub on_null: String,
    pub on_unmatched: String,
}

#[derive(Clone, Debug, PartialEq, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct ColourCase {
    pub when: String,
    pub then: String,
}

/// A quantity with a unit (ADR-036 §6); the only unit is pixels.
#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct OutlineWidthValue {
    pub value: f64,
    pub unit: PxUnit,
}

#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, Deserialize)]
pub enum PxUnit {
    #[serde(rename = "px")]
    Px,
}

/// An empty closed object: no step id is returned, because nothing reads one at this version.
#[derive(Clone, Debug, Default, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct RecordStepResponse {}

// ---------------------------------------------------------------------------------------------
// save_project
// ---------------------------------------------------------------------------------------------

/// **`skp/0.13`.** Saves the workspace as the project of an open dataset: the kernel writes
/// `project.spatial` in the project folder, whole or not at all (ADR-036 §1 and §4; ADR-006
/// class 2), and replies with the project's identity (SKP-V0.md §11).
///
/// `folder` is the project folder, an absolute UTF-8 path from the shell's folder picker. It is
/// present only at the first save of an open: a later save of the same open goes to the folder the
/// first one used and ignores it. `null` means no folder, and the key is always present.
#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct SaveProjectRequest {
    pub skp: String,
    pub dataset: DatasetHandle,
    #[serde(deserialize_with = "key_present")]
    pub folder: Option<String>,
    pub workspace: ProjectWorkspace,
}

/// The `workspace` member of ADR-036's project file (Amendment 1, item 1), as the shell holds it.
/// It has the file's four members in the file's order, except that `view` carries no `crs`: the
/// kernel writes the space the open was admitted in, and the shell holds no definition hash to
/// name it with. A selection made by clicking has no member.
#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct ProjectWorkspace {
    /// The filter applied at the save, or `null` where none is. Always present, as in
    /// [`FilterApplyParams`].
    #[serde(deserialize_with = "key_present")]
    pub filter: Option<Filter>,
    /// The filter clauses in their order. `filter` is what the enabled ones combine to; the
    /// kernel refuses a workspace for which it is not.
    pub clauses: Vec<FilterClause>,
    /// ADR-017 §5a's style document, as a JSON object. This crate does not depend on the
    /// renderer, so the kernel parses it with the renderer's own `parse`.
    pub style: serde_json::Value,
    pub view: ProjectView,
}

/// One filter clause: its text as typed, and whether it is enabled. It carries no id.
#[derive(Clone, Debug, PartialEq, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct FilterClause {
    pub text: String,
    pub enabled: bool,
}

/// The map view: the point at the middle of the canvas, x then y, in the dataset's own space, and
/// the base-2 logarithm of the CSS pixels that one unit of that space spans. Each number crosses
/// as [`HexF64`], the bit-critical scalar codec, so no save is refused for a value the JSON number
/// grammar cannot keep exactly.
#[derive(Clone, Debug, PartialEq, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct ProjectView {
    pub centre: [HexF64; 2],
    pub zoom: HexF64,
}

/// `project` is the project's identity, `spatial://project/` and 32 lowercase hex characters
/// (ADR-036 §4). `project_relative` is the resolver's judgment at this save
/// ([`ProjectRelativeLocator`]).
#[derive(Clone, Debug, PartialEq, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct SaveProjectResponse {
    pub project: String,
    pub history_mark: HistoryMarkState,
    pub project_relative: ProjectRelativeLocator,
}

/// Whether the session history took the `saved-here` mark. The project file was written in both
/// cases; `withheld` says that the history holds no recorded step for this open of the dataset,
/// that the recorded steps do not reach the saved workspace, or that the history could not take the
/// record move or the line.
#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, Deserialize)]
pub enum HistoryMarkState {
    #[serde(rename = "written")]
    Written,
    #[serde(rename = "withheld")]
    Withheld,
}

/// What the project file carries for the data beside its `machine-recorded` locator, as the kernel
/// judged it at this save (ADR-036 §5; SKP-V0.md §11.2). `carried`: a `project-relative` locator
/// too. `outside`: the data or the folder could not be resolved at the save, or the data is not
/// under the folder. `no-canonical-spelling`: the data is inside the folder, and its path has no
/// canonical spelling on this machine. `through-link`: the data is inside the folder, and the path
/// it was opened by does not reach it from the folder without a link. In each of the last three the
/// file carries the `machine-recorded` locator only. Closed, kebab-case, no fallback; no path
/// crosses.
#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "kebab-case")]
pub enum ProjectRelativeLocator {
    Carried,
    Outside,
    NoCanonicalSpelling,
    ThroughLink,
}

// ---------------------------------------------------------------------------------------------
// open_project
// ---------------------------------------------------------------------------------------------

/// **`skp/0.14`.** Reopens a saved project: the kernel reads `project.spatial` in `folder`, opens
/// the dataset the project names, and replies with the workspace it holds (SKP-V0.md §12).
///
/// `folder` is the project folder, an absolute UTF-8 path. `cancel_key` is client-minted, as
/// `open_dataset`'s is, and names this call for `cancel`. `answer` is `null` at the first call and
/// is the client's answer to a `question` reply at the second. `relink` is `null`, or the absolute
/// UTF-8 path of the data file the client chose after a `not_found` reply or after a refusal as
/// `skp.project_target_unresolvable` with a `locator`; it is used in place of the project file's
/// locators (SKP-V0.md §12.3). Both keys are always present, `null` for none.
#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct OpenProjectRequest {
    pub skp: String,
    pub folder: String,
    pub cancel_key: String,
    #[serde(deserialize_with = "key_present")]
    pub answer: Option<ReopenAnswer>,
    #[serde(deserialize_with = "key_present")]
    pub relink: Option<String>,
    /// **`skp/0.16`** (ADR-016, Amendment 3): the caller's choice to set aside the data file's own
    /// `id` column, as `open_dataset`'s member of the same name. Always present, `false` for no
    /// choice, and never recorded: a project saved after such an open records nothing of it, so
    /// opening the project again refuses the column and asks again.
    pub set_aside_file_id: bool,
}

/// The answer to a `question` reply (see [`ReopenQuestion`]): the client says whether this folder
/// is a `copy` of the project, which then gets a new identity, or the `same` project, in which case
/// this folder is recorded beside the first.
#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "kebab-case")]
pub enum ReopenAnswer {
    Copy,
    Same,
}

/// One of three replies, externally tagged: `{"opened": …}`, `{"question": …}` or
/// `{"not_found": …}`. No reply carries a path.
#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum OpenProjectResponse {
    Opened(Box<OpenedProject>),
    Question(ReopenQuestion),
    NotFound(ReopenNotFound),
}

/// A reopened project. `project` is its identity, a new one after the answer `copy`. `dataset` and
/// `session` are what `open_dataset` returns for the data. `workspace` is the project file's, as
/// `save_project` takes it. `check` and `lineage` are the kernel's facts and no more.
#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct OpenedProject {
    pub project: String,
    pub dataset: DatasetHandle,
    pub session: SessionRef,
    pub workspace: ProjectWorkspace,
    pub view: ReopenView,
    pub check: ReopenCheck,
    pub lineage: ReopenLineage,
}

/// Whether the saved view applies to the reopened data. `basis` names the space the view was saved
/// in and the space the data is admitted in, by identifiers, and holds no path. In each identifier,
/// every control character is replaced by U+FFFD, and one then over 256 bytes is cut on a
/// character boundary within them and marked with ` [cut]`, so that it is at most 262 bytes.
#[derive(Clone, Debug, PartialEq, Eq, Serialize, Deserialize)]
#[serde(tag = "state", rename_all = "kebab-case", deny_unknown_fields)]
pub enum ReopenView {
    Applies {},
    SavedInAnotherSpace { basis: String },
}

/// What differs between the project file's reference to the data and the data as opened. Both
/// lists are empty exactly when the kernel found no change. Only names cross, never a recorded or
/// a present value.
#[derive(Clone, Debug, PartialEq, Eq, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct ReopenCheck {
    pub observed: Vec<ObservedChange>,
    pub admission: Vec<AdmissionChange>,
}

/// A component of the file's observation that differs, in the engine's own words
/// (`engine/src/descriptor.rs`, `differing_components`).
#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "kebab-case")]
pub enum ObservedChange {
    Size,
    Mtime,
    FooterLength,
    FooterHash,
}

/// A claim of the admission that differs from the one the project file recorded.
#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum AdmissionChange {
    Crs,
    Identity,
}

/// Two facts about the lineage files of the reopen. No line of a lineage file and no rule text
/// crosses.
#[derive(Clone, Debug, PartialEq, Eq, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct ReopenLineage {
    pub folder_file: FolderLineageFact,
    #[serde(deserialize_with = "key_present")]
    pub previous_file: Option<PreviousLineageFact>,
}

/// The lineage file in the project folder, against the lineage the project file records.
#[derive(Clone, Debug, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "kebab-case")]
pub enum FolderLineageFact {
    Absent,
    /// The project file records no lineage, so the folder's file was not read.
    NotRead,
    Recorded,
    RecordedWithLinesAfter,
    NotTheRecordedOne,
    Refused(LineageRefusal),
}

/// The previous lineage file kept on this machine. `null` where there was none to look for.
#[derive(Clone, Debug, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "kebab-case")]
pub enum PreviousLineageFact {
    Absent,
    Used,
    NotTheRecordedOne,
    Refused(LineageRefusal),
}

/// Why a lineage file was refused whole. Line numbers cross, and rule text does not. Where two
/// lines break rules, the first in file order is named.
#[derive(Clone, Debug, PartialEq, Eq, Serialize, Deserialize)]
#[serde(tag = "reason", rename_all = "kebab-case", deny_unknown_fields)]
pub enum LineageRefusal {
    /// Over the file's bound when `line` is `null`, else over that line's ceiling.
    OverBound {
        #[serde(deserialize_with = "key_present")]
        line: Option<u64>,
        limit: u64,
    },
    Damaged {
        line: u64,
    },
    Unreadable {},
    ThroughLink {},
}

/// This folder is not one that this user's machine store records for the project, and the folder it
/// records first still holds a project file of this identity, or one the reader refuses, or cannot
/// be read, it or its project file. Nothing was written. The client asks and calls again with an
/// `answer`.
#[derive(Clone, Debug, PartialEq, Eq, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct ReopenQuestion {
    pub kind: ReopenQuestionKind,
}

#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, Deserialize)]
pub enum ReopenQuestionKind {
    #[serde(rename = "copy-or-same")]
    CopyOrSame,
}

/// No file was found for the dataset. `file_name` is the last name of the missing file, never a
/// path, and `null` when no location is recorded for the dataset. Every control character in it is
/// replaced by U+FFFD, and a name then over 256 bytes is cut on a character boundary within them
/// and marked with ` [cut]`, so that it is at most 262 bytes. The client may call again with a
/// `relink`.
#[derive(Clone, Debug, PartialEq, Eq, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct ReopenNotFound {
    #[serde(deserialize_with = "key_present")]
    pub file_name: Option<String>,
}

// ---------------------------------------------------------------------------------------------
// list_recoverable, recover_session, discard_recoverable
// ---------------------------------------------------------------------------------------------

/// **`skp/0.18`.** Lists the session histories that runs left behind (SKP-V0.md §13). With
/// `dataset` `null`, a start's list: the records of runs that ended without `end_session`. With a
/// handle, that open's project's record, when the open is a reopen. The key is always present.
#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct ListRecoverableRequest {
    pub skp: String,
    #[serde(deserialize_with = "key_present")]
    pub dataset: Option<DatasetHandle>,
}

/// One record a run left. `record` is its folder's name in the session store, which is a name and
/// not a path. `file_name` is the last name of the data file the record's `locations.json` holds
/// for the record's dataset, and `null` where none is read (a record that cannot be offered, or one
/// whose place is refused); every control character in it is replaced by U+FFFD, and a name then
/// over 256 bytes is cut on a character boundary within them and marked with ` [cut]`, as
/// [`ReopenNotFound::file_name`]'s is. `last_step_at` is the `at` of the last kept step and `steps`
/// the count of kept steps; a record that cannot be offered has `null` and `0`. No reply carries a
/// path.
#[derive(Clone, Debug, PartialEq, Eq, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct RecoverableRecord {
    pub record: String,
    #[serde(deserialize_with = "key_present")]
    pub file_name: Option<String>,
    #[serde(deserialize_with = "key_present")]
    pub last_step_at: Option<String>,
    pub steps: u64,
    pub data: RecoverableData,
}

/// Why the record cannot be recovered, or what the kernel knows of its data. At a start, that is
/// what the kernel found when it looked at the data file's place by `metadata` alone (no byte of
/// the file is read): `found` and `not-found` are facts at the moment of the list and not a
/// promise, and the open at `recover_session` is the check. At a project's open, a record that is
/// offered is `found`, with no look at the data file's place: the reopen that gave the handle
/// opened the project's data, and `recover_session` with that handle opens nothing and refuses a
/// record whose dataset is not the open's. `not-found` is not given there.
#[derive(Clone, Debug, PartialEq, Eq, Serialize, Deserialize)]
#[serde(tag = "state", rename_all = "kebab-case", deny_unknown_fields)]
pub enum RecoverableData {
    Found {},
    NotFound {},
    CannotBeOffered { reason: CannotBeOfferedReason },
}

/// Why a record is listed but cannot be recovered: it holds no step the reader keeps, it was
/// written by a later version (an `actions` over this kernel's, or a mark this kernel reads as
/// that), or its `locations.json` is refused or holds no entry for its dataset. Discard stays.
#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "kebab-case")]
pub enum CannotBeOfferedReason {
    NoStep,
    LaterVersion,
    LocationsRefused,
}

/// The records of the list, in the store's name order, and `more`: `true` when a record was left
/// out because the list is at its bound, or the kernel could not decide for it whether another
/// record is its twin.
#[derive(Clone, Debug, PartialEq, Eq, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct ListRecoverableResponse {
    pub records: Vec<RecoverableRecord>,
    pub more: bool,
}

/// **`skp/0.18`.** Takes a listed record into this run (SKP-V0.md §14). With `dataset` `null` the
/// kernel opens the record's data, under `cancel_key` as `open_dataset`'s is, with the claims the
/// record's header holds; with a handle, the record is a project's and the handle is the open that
/// `open_project` replied with. The key is always present.
#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct RecoverSessionRequest {
    pub skp: String,
    pub record: String,
    pub cancel_key: String,
    #[serde(deserialize_with = "key_present")]
    pub dataset: Option<DatasetHandle>,
}

/// What `recover_session` opened, when it opened: the `session` and the check of the file against
/// the reference the record held, in the words of [`ReopenCheck`].
#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct RecoveredOpen {
    pub session: SessionRef,
    pub check: ReopenCheck,
}

/// `dataset` is the open the record is now held by, the handle given or the one the kernel opened.
/// `opened` is `null` for a handle given. `steps` is the last step the record holds for each of the
/// five keys (the filter, `fillColor`, `outlineColor`, `fillOpacity`, `outlineWidth`), in that
/// order and only for the keys a step set, as the intents the client applies.
#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct RecoverSessionResponse {
    pub dataset: DatasetHandle,
    #[serde(deserialize_with = "key_present")]
    pub opened: Option<RecoveredOpen>,
    pub steps: Vec<StepIntent>,
}

/// **`skp/0.18`.** Removes a record that is not held (SKP-V0.md §15).
#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct DiscardRecoverableRequest {
    pub skp: String,
    pub record: String,
}

/// The reply carries no member.
#[derive(Clone, Debug, PartialEq, Eq, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct DiscardRecoverableResponse {}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::v0::SKP_VERSION;

    /// T2 (`CANCEL-STATE-CLOSED-SET-PREREGISTRATION.md` §4): the three states serialize as exactly
    /// the spec's strings and round-trip.
    ///
    /// RECORDED MUTATION (M2), observed at commit 5d4da4d: `rename_all = "kebab-case"` on
    /// `CancelState`. This test fails at `already_terminal` (left `already-terminal`).
    #[test]
    fn the_three_cancel_states_serialize_as_the_spec_strings_and_round_trip() {
        for (state, wire) in [
            (CancelState::Requested, "requested"),
            (CancelState::Unknown, "unknown"),
            (CancelState::AlreadyTerminal, "already_terminal"),
        ] {
            let json = serde_json::to_value(CancelResponse { state }).unwrap();
            assert_eq!(json, serde_json::json!({ "state": wire }));
            let back: CancelResponse = serde_json::from_value(json).unwrap();
            assert_eq!(back.state, state);
        }
    }

    /// T1 (`CANCEL-STATE-CLOSED-SET-PREREGISTRATION.md` §4): SKP-V0.md §1 gives `cancel`'s `state`
    /// exactly three values, and §4 item 13 refuses a tolerant reader, so every other string is
    /// refused at deserialize — F4 (`"cancelled"`, the conformance harness's own fixture) and F5
    /// (wrong case, a hyphenated spelling, empty).
    ///
    /// RECORDED MUTATION (M1), observed at commit 5d4da4d: a `#[serde(other)] Other` variant on
    /// `CancelState`. This test fails at F4 (`"cancelled" must be refused at deserialize`), and
    /// the conformance harness fails with it (diverged=1).
    #[test]
    fn a_cancel_response_state_outside_the_closed_set_is_refused_at_deserialize() {
        for bad in ["cancelled", "Requested", "already-terminal", ""] {
            let v = serde_json::json!({ "state": bad });
            assert!(
                serde_json::from_value::<CancelResponse>(v).is_err(),
                "{bad:?} must be refused at deserialize"
            );
        }
    }

    /// **P-U3.** `save_project`'s `project_relative` is one of four closed kebab-case strings: each
    /// serializes as its string and round-trips, a fifth string is refused, and a reply without the
    /// member is refused.
    ///
    /// Mutation: `rename_all = "snake_case"` on the enum. Expected failure: this test fails at
    /// `no-canonical-spelling` (left `no_canonical_spelling`).
    #[test]
    fn the_project_relative_member_is_one_of_four_closed_values_and_is_required() {
        for (state, wire) in [
            (ProjectRelativeLocator::Carried, "carried"),
            (ProjectRelativeLocator::Outside, "outside"),
            (
                ProjectRelativeLocator::NoCanonicalSpelling,
                "no-canonical-spelling",
            ),
            (ProjectRelativeLocator::ThroughLink, "through-link"),
        ] {
            let reply = SaveProjectResponse {
                project: "spatial://project/00000000000000000000000000000001".into(),
                history_mark: HistoryMarkState::Written,
                project_relative: state,
            };
            let json = serde_json::to_value(&reply).unwrap();
            assert_eq!(json["project_relative"], wire);
            let back: SaveProjectResponse = serde_json::from_value(json).unwrap();
            assert_eq!(back.project_relative, state);
        }

        let reply = |member: Option<&str>| {
            let mut v = serde_json::json!({
                "project": "spatial://project/00000000000000000000000000000001",
                "history_mark": "written",
            });
            if let Some(m) = member {
                v["project_relative"] = serde_json::json!(m);
            }
            serde_json::from_value::<SaveProjectResponse>(v)
        };
        assert!(reply(Some("carried")).is_ok());
        for bad in ["Carried", "no_canonical_spelling", "unknown", ""] {
            assert!(reply(Some(bad)).is_err(), "{bad:?} must be refused");
        }
        assert!(
            reply(None).is_err(),
            "a reply without the member must be refused"
        );
    }

    #[test]
    fn every_request_and_response_round_trips_and_refuses_unknown_fields() {
        let req = OpenDatasetRequest {
            skp: SKP_VERSION.into(),
            path: "C:/data/parcels.parquet".into(),
            cancel_key: "open-1".into(),
            crs_assertion: None,
            identity: None,
            set_aside_file_id: false,
        };
        let json = serde_json::to_string(&req).unwrap();
        let _back: OpenDatasetRequest = serde_json::from_str(&json).unwrap();

        let mut v: serde_json::Value = serde_json::from_str(&json).unwrap();
        v.as_object_mut()
            .unwrap()
            .insert("extra".into(), serde_json::Value::Bool(true));
        assert!(serde_json::from_value::<OpenDatasetRequest>(v).is_err());
    }

    /// `skp/0.2`: `crs_assertion`/`identity` follow the exact `bbox_crs`/`filter` discipline —
    /// `null` on the wire is a present, explicit "none declared", never an omitted key.
    #[test]
    fn open_dataset_request_carries_crs_assertion_and_identity_as_explicit_null_when_absent() {
        let req = OpenDatasetRequest {
            skp: SKP_VERSION.into(),
            path: "C:/data/parcels.parquet".into(),
            cancel_key: "open-1".into(),
            crs_assertion: None,
            identity: None,
            set_aside_file_id: false,
        };
        let v: serde_json::Value =
            serde_json::from_str(&serde_json::to_string(&req).unwrap()).unwrap();
        let obj = v.as_object().unwrap();
        assert!(
            obj.contains_key("crs_assertion"),
            "crs_assertion key must be present"
        );
        assert!(obj.contains_key("identity"), "identity key must be present");
        assert_eq!(v["crs_assertion"], serde_json::Value::Null);
        assert_eq!(v["identity"], serde_json::Value::Null);
    }

    #[test]
    fn open_dataset_request_with_crs_assertion_and_identity_round_trips() {
        let req = OpenDatasetRequest {
            skp: SKP_VERSION.into(),
            path: "C:/data/parcels.parquet".into(),
            cancel_key: "open-1".into(),
            crs_assertion: Some(CrsAssertion {
                identifier: "EPSG:2056".into(),
                definition_json: "{\"type\":\"GeographicCRS\"}".into(),
            }),
            identity: Some(IdentityDeclaration {
                column: "parcel_key".into(),
            }),
            set_aside_file_id: false,
        };
        let json = serde_json::to_string(&req).unwrap();
        let back: OpenDatasetRequest = serde_json::from_str(&json).unwrap();
        assert_eq!(back.crs_assertion.unwrap().identifier, "EPSG:2056");
        assert_eq!(back.identity.unwrap().column, "parcel_key");
    }

    #[test]
    fn extent_is_always_not_established_shaped_but_typed_for_a_future_basis() {
        let e = Extent {
            basis: "not-established-at-open".into(),
            value: None,
        };
        let json = serde_json::to_string(&e).unwrap();
        let back: Extent = serde_json::from_str(&json).unwrap();
        assert!(back.value.is_none());
    }

    #[test]
    fn bbox_edges_are_hex_strings_on_the_wire_not_json_numbers() {
        let b = Bbox {
            xmin: HexF64(0.0),
            ymin: HexF64(0.0),
            xmax: HexF64(1.0),
            ymax: HexF64(1.0),
        };
        let v: serde_json::Value =
            serde_json::from_str(&serde_json::to_string(&b).unwrap()).unwrap();
        assert_eq!(
            v["xmin"],
            serde_json::json!("0000000000000000"),
            "0.0's bit pattern, quoted"
        );
        assert!(
            v["xmin"].is_string(),
            "a bbox edge must never be a JSON number"
        );
    }

    #[test]
    fn filter_accepts_its_one_admitted_dialect_and_round_trips() {
        let f = Filter::new("zone = 3", FILTER_DIALECT_DUCKDB_EXPR_0).unwrap();
        let json = serde_json::to_string(&f).unwrap();
        let back: Filter = serde_json::from_str(&json).unwrap();
        assert_eq!(back.predicate, "zone = 3");
        assert_eq!(back.dialect, FILTER_DIALECT_DUCKDB_EXPR_0);
    }

    #[test]
    fn filter_refuses_any_other_dialect_at_construction_and_at_deserialization() {
        assert!(Filter::new("zone = 3", "sql/ansi").is_err());

        let v = serde_json::json!({"predicate": "zone = 3", "dialect": "sql/ansi"});
        assert!(serde_json::from_value::<Filter>(v).is_err());
    }

    #[test]
    fn filter_deserialization_refuses_unknown_fields_too() {
        let v = serde_json::json!({
            "predicate": "zone = 3",
            "dialect": FILTER_DIALECT_DUCKDB_EXPR_0,
            "extra": true,
        });
        assert!(serde_json::from_value::<Filter>(v).is_err());
    }

    #[test]
    fn viewport_query_request_carries_filter_as_explicit_null_when_absent() {
        let req = ViewportQueryRequest {
            skp: SKP_VERSION.into(),
            dataset: "ds_00112233445566778899aabbccddeeff".parse().unwrap(),
            bbox: None,
            bbox_crs: None,
            limit: None,
            filter: None,
            columns: None,
            unplaced_rows: false,
        };
        let v: serde_json::Value =
            serde_json::from_str(&serde_json::to_string(&req).unwrap()).unwrap();
        assert!(
            v.as_object().unwrap().contains_key("filter"),
            "filter key must be present"
        );
        assert_eq!(
            v["filter"],
            serde_json::Value::Null,
            "absent filter is `null`, never omitted"
        );
    }

    /// **P-1.** `columns` follows the exact `bbox_crs`/`filter` discipline: `null` on the wire is a
    /// present, explicit "no projection", never an omitted key. Mutation: `skip_serializing_if` on
    /// `columns`. Expected failure: this test fails by name — the key disappears from the JSON.
    #[test]
    fn viewport_query_request_carries_columns_as_explicit_null_when_absent() {
        let req = ViewportQueryRequest {
            skp: SKP_VERSION.into(),
            dataset: "ds_00112233445566778899aabbccddeeff".parse().unwrap(),
            bbox: None,
            bbox_crs: None,
            limit: None,
            filter: None,
            columns: None,
            unplaced_rows: false,
        };
        let v: serde_json::Value =
            serde_json::from_str(&serde_json::to_string(&req).unwrap()).unwrap();
        assert!(
            v.as_object().unwrap().contains_key("columns"),
            "columns key must be present"
        );
        assert_eq!(
            v["columns"],
            serde_json::Value::Null,
            "absent columns is `null`, never omitted"
        );
    }

    /// **S1 (`skp/0.23`, the unplaced rows).** `unplaced_rows` follows the `columns` discipline and
    /// is never defaulted: a request without it is refused at deserialization naming the member, and
    /// a present one, true or false, is written back as it was sent. Mutation: a serde default on the
    /// member. Expected failure: this test fails by name, the request without it being read.
    /// RECORDED MUTATION (M20), observed at commit 291101fb3; one edit, this test run by name, then reverted:
    /// `#[serde(default)]` on the member. Red: "a request with no unplaced_rows must be refused, not read
    /// as false: ViewportQueryRequest { ... }".
    #[test]
    fn a_viewport_query_without_unplaced_rows_is_refused() {
        let with = |member: Option<bool>| {
            let mut v = serde_json::json!({
                "skp": SKP_VERSION,
                "dataset": "ds_00112233445566778899aabbccddeeff",
                "bbox": null,
                "bbox_crs": null,
                "limit": null,
                "filter": null,
                "columns": null,
            });
            if let Some(b) = member {
                v["unplaced_rows"] = serde_json::Value::Bool(b);
            }
            v
        };
        let refused = serde_json::from_value::<ViewportQueryRequest>(with(None))
            .expect_err("a request with no unplaced_rows must be refused, not read as false");
        assert!(
            refused.to_string().contains("unplaced_rows"),
            "the refusal names the member: {refused}"
        );
        for b in [false, true] {
            let req = serde_json::from_value::<ViewportQueryRequest>(with(Some(b)))
                .expect("a request carrying the member decodes");
            assert_eq!(req.unplaced_rows, b);
            assert_eq!(serde_json::to_value(&req).unwrap()["unplaced_rows"], b);
        }
    }

    #[test]
    fn viewport_query_request_with_a_filter_round_trips() {
        let req = ViewportQueryRequest {
            skp: SKP_VERSION.into(),
            dataset: "ds_00112233445566778899aabbccddeeff".parse().unwrap(),
            bbox: None,
            bbox_crs: None,
            limit: None,
            filter: Some(
                Filter::new("zone = 3 AND area > 100", FILTER_DIALECT_DUCKDB_EXPR_0).unwrap(),
            ),
            columns: None,
            unplaced_rows: false,
        };
        let json = serde_json::to_string(&req).unwrap();
        let back: ViewportQueryRequest = serde_json::from_str(&json).unwrap();
        assert_eq!(back.filter.unwrap().predicate, "zone = 3 AND area > 100");
    }

    fn record_step_doc(intent: serde_json::Value) -> serde_json::Value {
        serde_json::json!({ "skp": SKP_VERSION, "dataset": "ds_00112233445566778899aabbccddeeff", "intent": intent })
    }

    fn refused(doc: serde_json::Value) -> bool {
        serde_json::from_value::<RecordStepRequest>(doc).is_err()
    }

    /// P1 (`kernel/B2-1B-RECORDING-PREREGISTRATION.md` §4): a request and the response round trip,
    /// and an unknown key is refused at every level.
    ///
    /// Mutation: `deny_unknown_fields` removed from `RecordStepRequest`. Expected failure: this
    /// test fails at the request-level extra key.
    #[test]
    fn a_record_step_request_and_response_round_trip_and_refuse_unknown_fields() {
        let intent = serde_json::json!({"action": "style.set", "params": {"property": "outlineWidth", "value": {"value": 2.5, "unit": "px"}}});
        let doc = record_step_doc(intent);
        let req: RecordStepRequest = serde_json::from_value(doc.clone()).unwrap();
        assert_eq!(serde_json::to_value(&req).unwrap(), doc);
        for at in ["", "/intent", "/intent/params", "/intent/params/value"] {
            let mut bad = doc.clone();
            bad.pointer_mut(at)
                .unwrap()
                .as_object_mut()
                .unwrap()
                .insert("extra".into(), 1.into());
            assert!(refused(bad), "an unknown key at `{at}` must be refused");
        }
        assert!(serde_json::from_str::<RecordStepResponse>("{}").is_ok());
        assert!(serde_json::from_str::<RecordStepResponse>(r#"{"extra":1}"#).is_err());
    }

    /// P2: the four properties are the whole set, each with its own value type, and the actions are
    /// the two. Mutation: a `#[serde(other)]` fallback variant on `StyleSetParams`. Expected
    /// failure: this test fails at the first property outside the four.
    #[test]
    fn a_style_set_intent_refuses_a_property_outside_the_four() {
        let style = |p: serde_json::Value| {
            record_step_doc(serde_json::json!({"action": "style.set", "params": p}))
        };
        let ok = serde_json::json!({"property": "fillOpacity", "value": 0.25});
        assert!(!refused(style(ok)));
        for bad in [
            serde_json::json!({"property": "outlineStyle", "value": "dashed"}),
            serde_json::json!({"property": "FillColor", "value": "#4285f4"}),
            serde_json::json!({"property": "fillColor", "value": 1}),
            serde_json::json!({"property": "fillOpacity", "value": "0.5"}),
            serde_json::json!({"property": "outlineWidth", "value": 2}),
            serde_json::json!({"property": "outlineWidth", "value": {"value": 2, "unit": "em"}}),
            serde_json::json!({"property": "fillColor"}),
        ] {
            assert!(refused(style(bad.clone())), "{bad} must be refused");
        }
        assert!(refused(record_step_doc(
            serde_json::json!({"action": "tool.set", "params": {}})
        )));
    }

    /// P3: `filter` is always on the wire, `null` for no filter, and a `params` without it is
    /// refused. Mutation: `skip_serializing_if` on `FilterApplyParams::filter`. Expected failure:
    /// this test fails at the key's presence.
    #[test]
    fn a_filter_apply_intent_carries_a_null_filter_as_a_present_key() {
        let intent = StepIntent::FilterApply(FilterApplyParams { filter: None });
        let v = serde_json::to_value(&intent).unwrap();
        assert_eq!(v["params"].get("filter"), Some(&serde_json::Value::Null));
        assert!(refused(record_step_doc(
            serde_json::json!({"action": "filter.apply", "params": {}})
        )));
        assert!(!refused(record_step_doc(v)));
    }

    /// W-P1 (`kernel/B2-1C-SAVE-AND-REOPEN-PREREGISTRATION.md` Amendment 7, item 2): `fillColor`'s
    /// value is a colour or a categorical match, and the match round trips; no other property
    /// admits one; the match is closed, with each of its members required.
    ///
    /// Mutation: the match admitted on all four properties. Expected failure: this test fails at
    /// the first of the three other properties.
    #[test]
    fn record_step_admits_a_match_on_fill_color_only() {
        let matched = serde_json::json!({"match": {
            "column": "zone",
            "cases": [{"when": "civic", "then": "#ff0000"}, {"when": "park", "then": "#00aa00"}],
            "on_null": "#cccccc",
            "on_unmatched": "#999999"
        }});
        let style = |property: &str, value: serde_json::Value| {
            let params = serde_json::json!({"property": property, "value": value});
            record_step_doc(serde_json::json!({"action": "style.set", "params": params}))
        };

        let doc = style("fillColor", matched.clone());
        let req: RecordStepRequest = serde_json::from_value(doc.clone()).expect("a match decodes");
        let StepIntent::StyleSet(StyleSetParams::FillColorMatch { value }) = &req.intent else {
            panic!("a match on fillColor decodes as the match variant");
        };
        assert_eq!(value.spec.column, "zone");
        assert_eq!(value.spec.cases.len(), 2);
        assert_eq!(serde_json::to_value(&req).unwrap(), doc);
        let literal: RecordStepRequest =
            serde_json::from_value(style("fillColor", "#4285f4".into())).unwrap();
        assert!(matches!(
            literal.intent,
            StepIntent::StyleSet(StyleSetParams::FillColor { .. })
        ));

        for property in ["fillOpacity", "outlineColor", "outlineWidth"] {
            let doc = style(property, matched.clone());
            assert!(refused(doc), "a match on `{property}` must be refused");
        }

        let one = serde_json::Value::from(1);
        let edits = [
            ("an unknown key beside `match`", "", "extra", Some(&one)),
            ("an unknown key in the match", "/match", "extra", Some(&one)),
            ("a missing `on_null`", "/match", "on_null", None),
            ("a missing `on_unmatched`", "/match", "on_unmatched", None),
            ("a missing `cases`", "/match", "cases", None),
            ("a missing `column`", "/match", "column", None),
        ];
        for (what, at, key, set) in edits {
            let mut doc = style("fillColor", matched.clone());
            let target = format!("/intent/params/value{at}");
            let object = doc.pointer_mut(&target).unwrap().as_object_mut().unwrap();
            match set {
                Some(v) => object.insert(key.into(), v.clone()),
                None => object.remove(key),
            };
            assert!(refused(doc), "{what} must be refused");
        }
        let mut case = style("fillColor", matched.clone());
        case["intent"]["params"]["value"]["match"]["cases"][0]
            .as_object_mut()
            .unwrap()
            .remove("then");
        assert!(refused(case), "a case without `then` must be refused");
    }

    /// A dialect other than `duckdb-expr/0` fails at decode, in `viewport_query` and in
    /// `record_step`, with `Filter::new`'s own message. The requests are built through
    /// `Filter::new` and serialized; only `filter.dialect` is then replaced in the JSON value.
    /// Rows: V0/R0 decode `Ok`; V1/R1 decode `Err` whose message holds `Filter::new`'s.
    ///
    /// RECORDED MUTATION: `Filter`'s Deserialize maps `Filter::new`'s Err to the fixed message
    /// "unsupported filter dialect", applied on top of 6444682c51783c02102fad3f33bf007483e592df;
    /// `cargo test -p spatial-skp --locked --no-fail-fast` failed this test alone, at V1's message
    /// assertion.
    ///
    /// RECORDED MUTATION: `Filter::new`'s Err message emptied (`String::new()`), applied on top of
    /// 6444682c51783c02102fad3f33bf007483e592df; the same command failed this test alone, at check
    /// (iii)'s first assertion.
    #[test]
    fn a_wrong_dialect_fails_at_decode_in_viewport_query_and_record_step_with_filter_news_message()
    {
        let predicate = "zone = 3";
        let wrong = "sql/ansi";
        let expected = Filter::new(predicate, wrong).unwrap_err();
        // (iii) the message names both the declared dialect and the one admitted.
        assert!(expected.contains(wrong), "{expected}");
        assert!(
            expected.contains(FILTER_DIALECT_DUCKDB_EXPR_0),
            "{expected}"
        );

        let viewport = ViewportQueryRequest {
            skp: SKP_VERSION.into(),
            dataset: "ds_00112233445566778899aabbccddeeff".parse().unwrap(),
            bbox: None,
            bbox_crs: None,
            limit: None,
            filter: Some(Filter::new(predicate, FILTER_DIALECT_DUCKDB_EXPR_0).unwrap()),
            columns: None,
            unplaced_rows: false,
        };
        let v0 = serde_json::to_value(&viewport).unwrap();
        serde_json::from_value::<ViewportQueryRequest>(v0.clone()).expect("V0 decodes");
        let mut v1 = v0;
        v1["filter"]["dialect"] = serde_json::Value::String(wrong.into());
        let e = serde_json::from_value::<ViewportQueryRequest>(v1).unwrap_err();
        assert!(e.to_string().contains(&expected), "V1: {e}");

        let step = RecordStepRequest {
            skp: SKP_VERSION.into(),
            dataset: "ds_00112233445566778899aabbccddeeff".parse().unwrap(),
            intent: StepIntent::FilterApply(FilterApplyParams {
                filter: Some(Filter::new(predicate, FILTER_DIALECT_DUCKDB_EXPR_0).unwrap()),
            }),
        };
        let r0 = serde_json::to_value(&step).unwrap();
        serde_json::from_value::<RecordStepRequest>(r0.clone()).expect("R0 decodes");
        let mut r1 = r0;
        r1["intent"]["params"]["filter"]["dialect"] = serde_json::Value::String(wrong.into());
        let e = serde_json::from_value::<RecordStepRequest>(r1).unwrap_err();
        assert!(e.to_string().contains(&expected), "R1: {e}");
    }
}
