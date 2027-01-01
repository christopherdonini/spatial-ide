// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! Opening a GeoParquet dataset: read the file's own facts, admit or refuse, hold the CRS as type.
//!
//! `docs/05` puts DuckDB in the role of "querying GeoParquet", and that is the only role it has
//! here — the file's metadata is read *through* DuckDB (`parquet_kv_metadata`) rather than through a
//! second parquet implementation, so there is one reader in the shipped path.

use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicU64, Ordering};
use std::sync::Arc;

use arrow::datatypes::{DataType, Field, FieldRef, Schema, SchemaRef};
use duckdb::Connection;

use crate::addressability::{not_addressable, not_addressable_for_field, render_visible_escape};
use crate::cancel::CancelToken;
use crate::crs::{self, CrsAssertion, DatasetCrs};
use crate::envelope::{BatchEnvelope, ID_COLUMN};
use crate::error::{EngineError, Result};
use crate::geoparquet::{CoveringBbox, GeoMeta, OtherGeoKeys};
use crate::identity::{self, DatasetIdentity, IdSource, IdUniqueness, IdentityDeclaration};
use crate::index;
use crate::pool::{ConnectionPool, Lease, LeaseClass, PoolConfig};
use crate::rowgroup;

/// Process-wide, in-memory index cache. Not persisted — persisting is the trigger
/// `kernel/README.md` names for `docs/11`'s ResourceRef model and ADR-005's grades, and that needs
/// its own decision rather than arriving as a side effect of a latency fix.
static INDEX_CACHE: std::sync::LazyLock<index::IndexCache> =
    std::sync::LazyLock::new(index::IndexCache::default);

/// How many times the index seam has been consulted in this process.
///
/// **An instrument fact, unconditional, and deliberately not behind `cfg(test)` or a feature.** The
/// property under test is "the *shipped* planner never reaches the index", and a counter compiled
/// only into a test build would prove that about a build nobody runs — the same objection
/// `kernel/PROBE-PREREGISTRATION.md` invalidator 1 makes of a figure from a debug build. It costs
/// one relaxed-contended atomic on a path the product no longer takes at all, and it makes the
/// claim checkable rather than asserted (`docs/01` principle 8). `StreamStats` and the binding's
/// own stream registry are the same pattern.
static INDEX_CONSULTATIONS: AtomicU64 = AtomicU64::new(0);

/// Times any `Dataset` in this process has asked whether an index may serve a query.
///
/// Never an SKP field and never on the wire: it exists so a test can prove a negative
/// deterministically instead of inferring it from a timing.
pub fn index_consultations() -> u64 {
    INDEX_CONSULTATIONS.load(Ordering::SeqCst)
}

/// How many times `admit_identity`'s uniqueness scan has run in this process — G-A1's instrument.
/// Same discipline as `INDEX_CONSULTATIONS` two items above: unconditional, process-wide, never
/// `cfg(test)`-gated (see `identity_verification_scans` below for the property it exists to prove).
static IDENTITY_VERIFICATION_SCANS: AtomicU64 = AtomicU64::new(0);

/// How many times `admit_identity`'s **uniqueness scan** — the SQL pass that reads a whole
/// candidate-identity column to answer "are these values distinct" — has run in this process.
///
/// **G-A1's instrument, in the shape `INDEX_CONSULTATIONS` above already uses.** Unconditional and
/// process-wide, never behind `cfg(test)` or a feature, for the same reason: the property under
/// test is "a *session-ordinal* open never scans a column", and a counter compiled only into a
/// test build would prove that about a build nobody ships (`docs/01` principle 8).
///
/// **What this counts and what it does not.** It is incremented exactly once per call to
/// `run_identity_scan`, which is the *only* whole-column read `admit_identity` can ever issue: the
/// session-ordinal arm (R-I3, no native or mapped column found) returns before reaching it, and so
/// does the `skip_uniqueness_check` arm (a caller-declared, explicitly-unverified mapping) — see
/// their own comments a few lines above the increment. There is no separate content-hash call
/// anywhere on the open path to count beside it: identity admission's only content hash is
/// `index::content_hash` inside `build_index`, which `Dataset::open*` never calls (`admitted_index`
/// is the only other reader of `INDEX_CONSULTATIONS`, and open never calls it either). So "zero
/// whole-file reads, no hash call" for a session-ordinal open is a structural fact about
/// `open_inner`'s call graph, provable by inspection, and this counter is what makes the other half
/// — "the verification scan runs" for native and mapped identity — checkable the same way.
///
/// **One session-ordinal open does scan: the set-aside open** (ADR-016 Amendment 3). It runs the
/// native path first, so the file's own `id` column is checked as a plain open checks it, and an
/// integer `id` refused for its values is scanned again before the dataset opens on the session
/// tier. A set-aside open of a file with no `id` column, or beside a declaration, is refused before
/// any scan.
///
/// **Its only callers are the test suite, named so the caller-grep can verify this exemption instead
/// of trusting the words "test-only"** (the human's ruling of 2026-09-16, round 5 item 4, the same
/// discipline `liveTicketSet.ts`'s `size` getter states for itself):
/// `admission_instruments.rs`'s
/// `session_ordinal_reads_nothing_native_and_mapped_run_exactly_the_verification_scan`;
/// `b1_nul_native_id_scan_once.rs`'s
/// `the_native_id_is_the_column_duckdb_binds_when_a_nul_named_id_precedes_it` (N-10); and
/// `b1_nul_declared_identity_no_scan.rs`'s
/// `a_declared_identity_naming_a_nul_named_column_is_refused_before_any_scan` (N-11);
/// `text_id_set_aside_scan_counts.rs`'s `the_set_aside_scan_counts_are_exact` (N-S), the one test
/// of its file, which proves that a set-aside open of a refused integer `id` scans again exactly
/// once and that the two refusals by name scan nothing;
/// `identity_null_refusal_scan_count.rs`'s `a_null_refusal_issues_exactly_one_verification_scan`
/// (T7), the one test of its file, which proves that a null refusal issues exactly one guarded scan.
pub fn identity_verification_scans() -> u64 {
    IDENTITY_VERIFICATION_SCANS.load(Ordering::SeqCst)
}

/// Process-wide, in-memory **row-group** index cache (lever B2). Not persisted, for the reason
/// `INDEX_CACHE` is not: the first thing this tree writes to disk owes `docs/11`'s ResourceRef model
/// and ADR-005's grades, and that is a decision rather than a side effect of a latency fix.
static ROW_GROUP_CACHE: std::sync::LazyLock<rowgroup::RowGroupCache> =
    std::sync::LazyLock::new(rowgroup::RowGroupCache::default);

/// How many times the row-group seam has been consulted in this process.
///
/// The same instrument, unconditional and not `cfg(test)`-gated, for the same reason
/// `INDEX_CONSULTATIONS` is: the property under test is that the **shipped** planner never reaches
/// this seam, and a counter compiled only into a test build would prove that about a build nobody
/// runs.
static ROW_GROUP_CONSULTATIONS: AtomicU64 = AtomicU64::new(0);

/// Times any `Dataset` in this process has asked whether a row-group index may serve a query.
///
/// Never an SKP field and never on the wire.
pub fn row_group_consultations() -> u64 {
    ROW_GROUP_CONSULTATIONS.load(Ordering::SeqCst)
}

/// What one `build_row_group_index` call cost and produced.
///
/// Build cost and query benefit stay separate, and **admissibility is a first-class field rather
/// than something inferred from a later plan**: "this file's statistics cannot support an injection"
/// is a fact about the file, decided once, and a caller that learned it only from a query's
/// `FilterPlan` would be learning it once per query.
#[derive(Clone, Debug)]
pub struct RowGroupReport {
    /// `None` when a cached index was reused; otherwise why it could not be.
    pub miss: Option<index::IndexMiss>,
    pub content_hash_millis: f64,
    pub build_millis: f64,
    pub row_groups: usize,
    pub admissible: std::result::Result<(), rowgroup::RowGroupRefusal>,
    pub declared_memory_bytes: usize,
    /// Footer rows `parquet_metadata` returned — one per (row group × column), so it is the
    /// metadata query's own size and not the file's row count.
    pub scanned_metadata_rows: u64,
}

/// What one `build_index` call cost and produced. Build cost and query benefit stay separate.
#[derive(Clone, Debug)]
pub struct IndexReport {
    /// `None` when a cached index was reused; otherwise why it could not be.
    pub miss: Option<index::IndexMiss>,
    pub content_hash_millis: f64,
    pub build_millis: f64,
    pub indexed_features: usize,
    pub declared_memory_bytes: usize,
    pub scanned_rows: u64,
}

/// Everything the engine established about a file at open time.
pub struct Dataset {
    path: PathBuf,
    envelope: BatchEnvelope,
    covering: Option<CoveringBbox>,
    /// Why the file's own declared covering, if any, is not usable — it is not addressable
    /// (§10 Amendment 12, 12.1(d)), it names a column the file's schema does not resolve, or it
    /// names a column the file declares as a decimal of precision above 38 (the wide-decimal
    /// form, §2.4). `None` when the file declares no covering, or its declared covering is usable.
    /// `covering` above is already `None` whenever this is `Some`: [`Self::covering`] "returns a
    /// usable covering only", so this field exists only to give [`Self::no_covering_bbox_detail`]
    /// the fact to name, never as a second place either is decided.
    covering_unusable_reason: Option<String>,
    geo: GeoMeta,
    /// What the open recorded of the file's other `geo` keys: `None` where there is nothing to tell
    /// (one key, or the others say the same in every fact the engine reads). Only
    /// [`Self::other_geo_keys`] reads it.
    other_geo_keys: Option<OtherGeoKeys>,
    file_schema: SchemaRef,
    /// For each top-level column of `file_schema`, at the same position, the name the file's own
    /// footer gives it where that name is not the shown one, else `None` (`names_in_file`). Read once
    /// at open, from the same footer read as the checks above; never a key, a value or a name a
    /// request takes: a typed name is compared with it for a refusal only, and is never taken in place
    /// of a shown name. Only [`Self::name_in_file`] reads it.
    names_in_file: Vec<Option<String>>,
    /// This dataset's own bounded DuckDB connections.
    ///
    /// **Owned here and nowhere else.** A process-wide, path-keyed connection cache would outlive
    /// the `Dataset` holding the admitted CRS (ADR-015) and identity (ADR-016) facts, and a later
    /// caller could then run against a connection admitted under a different dataset's policy.
    /// Dropping this `Dataset` closes its idle connections; a lease still in flight keeps the pool
    /// alive until the query it is running is over.
    pool: Arc<ConnectionPool>,
    /// The source's content pin, if a caller took one. `None` until [`Dataset::pin_content`] is
    /// called — never computed on demand, because a hash taken at the moment of comparison compares
    /// the file with itself.
    pin: std::sync::Mutex<Option<crate::pin::ContentPin>>,
    /// Whether each float column a stream's filter has named holds NaN in this open file, learned by
    /// that stream's producer and kept here (`stream.rs`'s `check_nan`). Empty at open; a column is
    /// absent until a check has completed. Behind an `Arc` because the producer thread outlives the
    /// call and holds no reference to the `Dataset`; the lock is held only to read or insert.
    nan_facts: Arc<std::sync::Mutex<std::collections::HashMap<String, bool>>>,
    /// License and attribution as the **file** declares them, read once at open and carried
    /// verbatim.
    source_license: SourceLicense,
    /// The source's structural facts as they were **at this open** — R-D1 (§2e).
    ///
    /// Read once here and compared against a fresh read before every query issue (R-D2) and after
    /// every stream terminal (§13 C). It is a change detector: its only outcome is
    /// [`EngineError::SourceChanged`], which ends the dataset-session generation the kernel minted
    /// for this open. It is not a snapshot claim and it is not what makes session ordinals distinct
    /// (R-D3) — see [`crate::descriptor`].
    descriptor: crate::descriptor::SourceDescriptor,
}

/// License and attribution as a source file declares them — **verbatim, uninterpreted**.
///
/// `docs/14` requires published bundles to surface license metadata "when known". Knowing means the
/// file said so: nothing here parses SPDX, reads license text, or infers terms from a URL. A source
/// that declares nothing produces `SourceLicense::default()`, and the publisher records that as
/// `not-declared` rather than inventing attribution to fill a field.
#[derive(Clone, Debug, Default, PartialEq, Eq)]
pub struct SourceLicense {
    pub license: Option<String>,
    pub attribution: Option<String>,
    /// The source's own redistribution term, verbatim. The publisher's carryability test reads
    /// exactly this one field and refuses a bundle whose source says `forbidden` — a static bundle
    /// *is* a redistributed copy.
    pub redistribution: Option<String>,
}

impl SourceLicense {
    fn from_kv(kv: &[(String, Vec<u8>)]) -> Self {
        let get = |key: &str| -> Option<String> {
            kv.iter()
                .find(|(k, _)| k == key)
                .and_then(|(_, v)| String::from_utf8(v.clone()).ok())
                .map(|s| s.trim().to_string())
                .filter(|s| !s.is_empty())
        };
        Self {
            license: get(LICENSE_KEY),
            attribution: get(ATTRIBUTION_KEY),
            redistribution: get(REDISTRIBUTION_KEY),
        }
    }

    pub fn declares_anything(&self) -> bool {
        self.license.is_some() || self.attribution.is_some() || self.redistribution.is_some()
    }
}

impl Dataset {
    /// Open a GeoParquet file whose CRS the file itself declares.
    pub fn open(path: impl AsRef<Path>) -> Result<Self> {
        Self::open_inner(
            path.as_ref(),
            None,
            None,
            false,
            &CancelToken::new(),
            PoolConfig::default(),
        )
    }

    /// Open a GeoParquet file, supplying a CRS for the case where the file declares none.
    ///
    /// The assertion is consulted **only** if the file declares nothing. If the file declares a
    /// CRS, this refuses rather than overriding — see `crs::admit`.
    pub fn open_with_asserted_crs(path: impl AsRef<Path>, assertion: CrsAssertion) -> Result<Self> {
        Self::open_inner(
            path.as_ref(),
            Some(assertion),
            None,
            false,
            &CancelToken::new(),
            PoolConfig::default(),
        )
    }

    /// Open a file whose feature identity lives in a column this engine does not name `id`
    /// (**ADR-016 §3**).
    ///
    /// The declaration is explicit, per dataset, and never inferred. The uniqueness scan runs over
    /// the **mapped** values and reads a whole column, so it is an *operation* rather than a lookup
    /// — `cancel` is honoured throughout (`docs/01` principle 7), and at `docs/07`'s 5 GB it lands
    /// on the same `docs/08` cold-open budget `kernel/RESULTS.md` records as unmeasured.
    pub fn open_with_declared_identity(
        path: impl AsRef<Path>,
        identity: IdentityDeclaration,
        cancel: &CancelToken,
    ) -> Result<Self> {
        Self::open_inner(
            path.as_ref(),
            None,
            Some(identity),
            false,
            cancel,
            PoolConfig::default(),
        )
    }

    /// Open with an explicit connection configuration.
    ///
    /// **The product default is `PoolConfig::reuse()` and every other constructor uses it.** This
    /// entry point exists so a *measurement* can run the same code with `max_idle = 0` — the
    /// control for the reuse contrast recorded in `kernel/RESULTS.md`. It is a capacity, not a
    /// second code path: the acquire, attach, detach, verify and refusal paths are identical in
    /// both configurations, so the contrast measures reuse rather than two implementations.
    pub fn open_with_connections(
        path: impl AsRef<Path>,
        assertion: Option<CrsAssertion>,
        connections: PoolConfig,
    ) -> Result<Self> {
        Self::open_inner(
            path.as_ref(),
            assertion,
            None,
            false,
            &CancelToken::new(),
            connections,
        )
    }

    /// Open with every admission parameter exposed, and a caller-held cancel token.
    ///
    /// **This is the constructor a control-plane host uses.** The four constructors above all pass
    /// a throwaway `CancelToken::new()` internally — nobody outside `open_inner` could ever reach
    /// it, so `open_dataset` was uncancellable even though `admit_identity`'s uniqueness scan (a
    /// multi-second, uninterruptible whole-column read at `docs/07`'s 5 GB) already threads a token
    /// through every path. This constructor changes nothing about *what* runs; it only lets a
    /// caller hold the token that was always there (SKP-V0.md §2, correction C3).
    pub fn open_cancellable(
        path: impl AsRef<Path>,
        assertion: Option<CrsAssertion>,
        declared_identity: Option<IdentityDeclaration>,
        cancel: &CancelToken,
        connections: PoolConfig,
    ) -> Result<Self> {
        Self::open_inner(
            path.as_ref(),
            assertion,
            declared_identity,
            false,
            cancel,
            connections,
        )
    }

    /// As [`Self::open_cancellable`], with the caller's **choice to set aside the file's own `id`
    /// column** (ADR-016 Amendment 3): a single file whose own `id` column cannot serve as identity
    /// opens on the session tier, identified by row position for this session only.
    ///
    /// **The choice is the caller's alone and is never inferred.** It is admitted only when the
    /// file carries a column named `id` and the checks [`Self::open_cancellable`] runs on that
    /// column refuse it; a column that serves, a declared identity beside the choice, and a file
    /// with no `id` column are each refused by name ([`EngineError::IdentitySetAsideRefused`]) and
    /// nothing opens. Its one product caller is `Catalog::open_cancellable_setting_aside_file_id`
    /// in the kernel.
    pub fn open_cancellable_setting_aside_file_id(
        path: impl AsRef<Path>,
        assertion: Option<CrsAssertion>,
        declared_identity: Option<IdentityDeclaration>,
        cancel: &CancelToken,
        connections: PoolConfig,
    ) -> Result<Self> {
        Self::open_inner(
            path.as_ref(),
            assertion,
            declared_identity,
            true,
            cancel,
            connections,
        )
    }

    fn open_inner(
        path: &Path,
        assertion: Option<CrsAssertion>,
        declared_identity: Option<IdentityDeclaration>,
        set_aside_file_id: bool,
        cancel: &CancelToken,
        connections: PoolConfig,
    ) -> Result<Self> {
        // **R-I4, before anything is read** (§2d; boundary 7; A5). A partitioned source is refused
        // by name rather than by the generic "not a readable file" below, because the two are
        // different facts and a caller cannot act on the second one: a directory of parquet parts
        // is a real dataset this engine will not admit *for a stated reason*, while a mistyped path
        // is not a dataset at all. Detected structurally and narrowly —
        // [`partitioned_source_detail`] — never by opening anything: it asks the filesystem only
        // whether the path is a directory and, for a path holding `[`, `]`, `{` or `}`, whether it
        // is a file; a path holding one of those four that is an existing file is not refused here.
        if let Some(detail) = partitioned_source_detail(path) {
            return Err(EngineError::IdentityOrdinalPartitionedUnsupported { detail });
        }
        if !path.is_file() {
            return Err(EngineError::Source(format!(
                "{} is not a readable file",
                path.display()
            )));
        }
        let path_str = path
            .to_str()
            .ok_or_else(|| EngineError::Source("path is not valid UTF-8".into()))?
            .to_string();

        // **Open runs on a lease, and that is what prepares the pool at no extra cost.**
        //
        // `kernel/RESULTS.md` records a ~20–25 ms uninterruptible prelude before `cancel.attach`,
        // and this cut must not silently double `Dataset::open`. Opening already needed one
        // configured connection — for `parquet_kv_metadata`, the schema probe and ADR-016's
        // identity scan — so instead of dropping it at the end of open, it is *returned* to the
        // pool. Nothing new is created and no new statement runs in the prelude; the first stream
        // then finds a configured connection already there. If open fails, the lease is dropped and
        // the connection discarded, because a `Dataset` that does not exist owns nothing. The
        // connection also serves the file's name tree (`read_file_names`).
        let pool = ConnectionPool::new(connections);
        let lease = pool.acquire(LeaseClass::Maintenance)?;
        let conn = lease.connection();

        // One footer read serves both the `geo` key and the declared license keys. A second read
        // would be a second chance for the two to disagree about the same file.
        let kv = read_kv_metadata(conn, &path_str)?;
        let geo_json = geo_from_kv(&kv, &path_str)?;
        let geo = GeoMeta::parse(&geo_json)?;
        let other_geo_keys = other_geo_keys_of(&kv, &geo);
        let source_license = SourceLicense::from_kv(&kv);

        if !geo.encoding.eq_ignore_ascii_case("WKB") {
            return Err(EngineError::GeoMetadata(format!(
                "geometry encoding is `{}`; this slice reads WKB-encoded GeoParquet only",
                geo.encoding
            )));
        }
        // **The encoding is a fact of this open** (ADR-034 Decisions 1, 2 and 7), chosen from the
        // declared `geometry_types` here and nowhere else; the envelope below, `describe` and every
        // batch of every stream carry the one value. A member outside the readable set is refused
        // at open, by name.
        let encoding = crate::geoarrow::encoding_for_declared_types(geo.geometry_types.as_deref())?;

        // SF3/SF4 (reviewer gate, admission-remediation cut): the assertion's own shape — a
        // non-blank identifier, a definition within `MAX_CRS_DEFINITION_BYTES` — is checked before
        // anything about it is parsed, including the `serde_json::from_str` immediately below.
        if let Some(a) = assertion.as_ref() {
            crs::validate_assertion_shape(a)?;
        }

        // The asserted axis order comes from the caller's own definition when it supplied one.
        // This engine never supplies an axis order it did not read somewhere.
        let asserted_axis = match assertion
            .as_ref()
            .and_then(|a| a.definition_json.as_deref())
        {
            Some(def) => {
                let v: serde_json::Value = serde_json::from_str(def)
                    .map_err(|e| EngineError::GeoMetadata(format!("asserted definition: {e}")))?;
                Some(crate::geoparquet::axis_order_from_projjson(&v)?)
            }
            None => None,
        };

        // **The reader establishes the format's own semantics; this line consumes them.**
        // `format_semantics` runs R-C1…R-C5 (`engine/ADMISSION-PREREGISTRATION.md` §2b) and hands
        // back the tuple `crs::admit` takes as "what the file declares" — whose axis order is the
        // **data's** order, established in `geoparquet.rs` and nowhere else. The admission policy
        // itself (`crs::admit`, `crs.rs`) is untouched by this cut.
        let semantics = crate::geoparquet::format_semantics(&geo);
        if assertion.is_none() {
            if let Some(detail) = semantics.undeclared_detail.clone() {
                // R-C1: the version is not pinned, so no format rule was read. The refusal is the
                // one that has always been raised here; only its `detail` is new, and it names the
                // version rather than leaving the caller to guess why the default did not apply.
                return Err(tell_of_other_geo_keys(
                    EngineError::CrsUndeclared { detail },
                    &kv,
                    other_geo_keys.as_ref(),
                ));
            }
        }
        // **R-C6, unchanged in every respect.** A caller's assertion over a file that declares
        // nothing is admissible exactly as it was before this cut: the format's default is a rule
        // this engine applies when nobody says otherwise, not a declaration by the file, so it does
        // not turn an assertion into `CrsAssertionConflict`. An assertion over a file that *does*
        // declare is refused, as it always was — that path is untouched.
        let admissible = match (assertion.is_some(), semantics.crs_provenance) {
            (true, Some(crate::geoparquet::CrsProvenance::FormatDefault)) => None,
            _ => semantics.admissible_crs.clone(),
        };
        let crs = crs::admit(admissible, assertion.as_ref(), asserted_axis)
            .map_err(|e| tell_of_other_geo_keys(e, &kv, other_geo_keys.as_ref()))?;
        // **Narrowed by R-C4, not relaxed.** The order checked here is the data's. A file whose
        // definition is (northing, easting) or (latitude, longitude) now reaches this line carrying
        // the order the format's WKB rule establishes, so it is admitted and its declared order
        // travels beside it. What still refuses: a caller-asserted non-x-first CRS (R-C6, unchanged
        // — no format rule governs an assertion), and a declared non-x-first CRS in a file whose
        // spec version is not pinned in this tree (R-C1).
        if !crs.axis_order().is_x_first() {
            return Err(EngineError::AxisOrderUnsupported {
                established: crs.axis_order().as_str().to_string(),
            });
        }

        let file_schema = probe_schema(conn, &path_str)?;
        // The file's own names (the covering-case form, §2.1): a second input to the two checks
        // below, never a replacement for a resident field.
        let file_names = read_file_names(conn, &path_str, cancel)?;
        check_names_align(&file_names, &file_schema)?;
        // Which shown names are not the file's own, by position (`check_names_align` has matched
        // the counts), before `record_declared_decimals` rebuilds the fields.
        let names_in_file = names_in_file(&file_names, &file_schema);
        // A decimal the file declares above precision 38 is recorded by its declaration (the
        // wide-decimal form, §2.3), before any check or admission reads the resident type.
        let file_schema = record_declared_decimals(&file_schema, &file_names);
        check_geometry_column(&file_schema, &file_names, &geo.primary_column)?;

        // **The one place a declared covering is judged usable** (the covering-names-missing-column
        // form, §2a). It runs once, here, ahead of both of `sanity_check`'s early returns, so a
        // file that declares its own CRS is judged too; `sanity_check` takes the result as a
        // parameter and decides nothing of its own. No SQL: the declared paths, the resident
        // schema and the file's name tree are all it reads.
        let covering_finding = judge_covering(geo.covering.as_ref(), &file_schema, &file_names)?;

        // The provenance of what was just admitted. A caller's assertion is its own class and is
        // decided here, because `format_semantics` is not told about assertions: the format governs
        // the file, never the caller's claim about it.
        let (crs_provenance, axis_provenance, declared_axis_order, format_rule_reference) =
            match crs.source() {
                crs::CrsSource::CallerAsserted => (
                    crate::geoparquet::CrsProvenance::Asserted,
                    crate::geoparquet::AxisProvenance::Declared,
                    Some(crs.axis_order()),
                    None,
                ),
                // **Not reachable today, and deliberately matched rather than wildcarded.**
                // `CrsSource::FormatRule` is stamped *below* this block, from the very
                // `crs_provenance` this block computes, so no `DatasetCrs` carries it yet at this
                // line. A wildcard arm would let a future re-stamp move above this point and
                // silently take the file branch; this arm keeps that visible instead.
                //
                // **It refuses typed rather than panicking.** A `panic!` in admission would take a
                // host serving other datasets down over a contradiction in this tree's own
                // bookkeeping. This cut already owns the variant for exactly that condition, and
                // using it keeps one inconsistency one dataset's problem (P3 attempt-2 should-fix).
                crs::CrsSource::FormatRule => {
                    debug_assert!(
                        false,
                        "`FormatRule` is stamped below this match, not above it"
                    );
                    return Err(EngineError::InternalInconsistency {
                        detail: format!(
                            "{} reached the provenance match already recorded as `crs_source = \
                             format-rule`, which this reader stamps only after that match has run. \
                             A provenance class is a recorded fact and is never substituted for a \
                             missing one",
                            crs.identifier()
                        ),
                    });
                }
                // **A provenance class is read or the open stops; it is never substituted.**
                // `crs::admit` reaches its file arm only because `format_semantics` handed it a
                // CRS, and every branch that does so sets both provenances — so the `None` arm is
                // unreachable today. Filling it in with `Declared` would record a class this
                // reader never established, which is exactly what `docs/01` principle 8 forbids
                // and what the whole of P1 exists to keep apart from a fact.
                crs::CrsSource::File => match (semantics.crs_provenance, semantics.axis_provenance)
                {
                    (Some(crs_class), Some(axis_class)) => (
                        crs_class,
                        axis_class,
                        semantics.declared_axis_order,
                        semantics.format_rule_reference.clone(),
                    ),
                    (crs_class, axis_class) => {
                        debug_assert!(
                            false,
                            "a file CRS was admitted with crs_provenance {crs_class:?} and \
                             axis_provenance {axis_class:?}"
                        );
                        // Retyped at Brief A P3, on its own merits and not on a cited authority: this was
                        // `EngineError::Source`, which is "the file could not be opened or read at
                        // all" and sent a caller to look at its file for a defect in this code.
                        return Err(EngineError::InternalInconsistency {
                            detail: format!(
                                "{} was admitted as the file's own CRS, but the reader recorded \
                                 crs_provenance {crs_class:?} and axis_provenance {axis_class:?}. \
                                 A provenance class is a recorded fact and is never substituted \
                                 for a missing one",
                                crs.identifier()
                            ),
                        });
                    }
                },
            };

        // **The human's ruling of 2026-09-16** (`DECISIONS-PENDING.md` RULED 2026-09-16 — question
        // round 3, item 3), applied at the one site that knows the class the reader established: an
        // admission the *format rule* supplied records `crs_source = "format-rule"`, not `"file"`.
        // Recording it as `file` was a false record about the file — nothing in such a file says
        // `OGC:CRS84` — and it reached published manifests (the P1 reviewer's Finding 1). The
        // specific rule stays readable beside it in `describe.crs.provenance` (`crs:format-default`).
        let crs = if crs_provenance == crate::geoparquet::CrsProvenance::FormatDefault {
            crs.recorded_as_format_rule()
        } else {
            crs
        };

        // The sanity check (R-S1…R-S3), before the identity scan: a file the format's own default
        // is contradicted by is refused on that ground, which is the first outcome it reaches.
        let (sanity_level, sanity_reason) = sanity_check(
            conn,
            &path_str,
            &geo,
            covering_finding.as_ref(),
            crs_provenance,
            &semantics,
            cancel,
        )
        .map_err(|e| tell_of_other_geo_keys(e, &kv, other_geo_keys.as_ref()))?;

        // **The coordinate unit comes from one of the two sources this admission has, or from
        // neither.** `crs.definition_json()` is the PROJJSON that was admitted — the file's, or the
        // caller's assertion — so the definition branch reads the definition this dataset is
        // actually carrying rather than one looked up by name. The absent-key format default
        // carries no definition and takes its unit from the pinned rule itself, recorded
        // `unit:format-rule` (`ADMISSION-PREREGISTRATION.md` §14 items I and V; the human's ruling
        // of 2026-09-11, DECISIONS-PENDING entry 81 = "(b)"). Which branch is taken is decided by
        // `crs_provenance`, the class established above — never by the CRS identifier.
        let (coordinate_unit, coordinate_unit_source) =
            crate::geoparquet::coordinate_unit_for_admission(crs_provenance, crs.definition_json());

        let admission = crate::geoparquet::AdmissionRecord {
            crs_provenance,
            axis_provenance,
            declared_axis_order,
            format_rule_reference,
            coordinate_unit,
            coordinate_unit_source,
            sanity_level,
            sanity_reason,
        };

        // Identity admission (ADR-016). Native `id` unless the caller declared a mapping; the
        // uniqueness scan runs either way, so a native column is no longer trusted without it.
        let identity = admit_identity(
            conn,
            &path_str,
            &file_schema,
            &file_names,
            declared_identity,
            set_aside_file_id,
            cancel,
        )?;

        // **R-D1, at open, after admission and before the dataset exists.** A file that never
        // admitted has no descriptor and can never produce `SourceChanged` — the M-2 truncated
        // fixture's registered outcome (§4): the refusal precedes any descriptor. Reads at most the
        // declared footer ceiling and never the whole file, so it does not turn a session-ordinal
        // open into the whole-file read boundary 6 forbids.
        let descriptor = crate::descriptor::SourceDescriptor::of(path)?;

        // Verified, then kept. `probe_schema` abandons a result iterator mid-flight and
        // `read_geo_metadata`'s own comment records what that used to cost two calls later; while
        // the connection died at the end of every open, the latent state died with it. It no longer
        // does, so `release_healthy` runs a trivial drained statement first, uniformly, rather than
        // this code reasoning about which of open's paths happen to have proven health. A
        // connection that fails it is discarded and open still succeeds — with an empty pool.
        lease.release_healthy();

        // **12.1(d)'s covering row, the covering-names-a-missing-column rule, and the wide-decimal
        // form's §2.4.** A declared covering whose path is not addressable (a struct name or a
        // child segment carrying U+0000), that names a column the file's schema does not resolve,
        // or that names a column the file declares as a decimal of precision above 38, is recorded
        // but never handed out by [`Self::covering`], which "returns a usable covering only". The
        // open itself still succeeds; only a bbox query is refused, by
        // [`Self::no_covering_bbox_detail`], synchronously and before any lease. The finding was
        // made once, above, by [`judge_covering`].
        let covering_unusable_reason = covering_finding.as_ref().map(CoveringFinding::detail);
        let covering = if covering_finding.is_some() {
            None
        } else {
            geo.covering.clone()
        };

        Ok(Self {
            path: path.to_path_buf(),
            envelope: BatchEnvelope::admitted(
                crs,
                geo.primary_column.clone(),
                identity,
                admission,
                encoding,
            ),
            covering,
            covering_unusable_reason,
            geo,
            other_geo_keys,
            file_schema,
            names_in_file,
            pool,
            pin: std::sync::Mutex::new(None),
            nan_facts: Arc::default(),
            source_license,
            descriptor,
        })
    }

    /// This open's structural descriptor — R-D1 (§2e). Read once at open; never recomputed here.
    pub fn descriptor(&self) -> &crate::descriptor::SourceDescriptor {
        &self.descriptor
    }

    /// **R-D2's pre-check: run before every query issue.**
    ///
    /// Re-reads the source's four structural components and compares them with the ones this
    /// dataset opened against. A difference in any of them is
    /// [`EngineError::SourceChanged`], whose `detail` names every component that differed.
    ///
    /// What it does **not** establish is the point of saying so here: it is not snapshot
    /// consistency, it cannot see every in-place modification, and a change it does not report is
    /// not a check that passed (boundary 4; A1). `stream_inner` calls it before it prepares,
    /// leases or spawns anything, so a refusal costs no connection.
    /// **A source that cannot be re-read refuses as `SourceChanged` too**, not as
    /// `EngineError::Source`. This used to propagate the read failure with `?`, which typed a
    /// deleted-mid-session file as "the file could not be opened at all" — true of the file, wrong
    /// about the session, and invisible to the host that ends the generation on `SourceChanged`
    /// (P3 gate attempt 1, blocking finding 4). The post-check has always mapped it this way; this
    /// is the two checks agreeing again.
    pub fn check_source_unchanged(&self) -> Result<()> {
        self.descriptor.refuse_if_changed_or_unreadable(&self.path)
    }

    /// License and attribution as the source file declares them. Verbatim, uninterpreted.
    pub fn source_license(&self) -> &SourceLicense {
        &self.source_license
    }

    /// The DuckDB library version actually linked into this process.
    ///
    /// **Asked at runtime rather than hardcoded.** DuckDB produced the result set and its ordering,
    /// so a bundle that records a reproducibility grade has to name which DuckDB — and a constant
    /// would record the version someone typed rather than the version that ran.
    ///
    /// Runs on a maintenance lease, so it neither creates a connection nor takes one a stream needs.
    pub fn duckdb_version(&self) -> Result<String> {
        let lease = self.pool.acquire(LeaseClass::Maintenance)?;
        let version: std::result::Result<String, _> =
            lease
                .connection()
                .query_row("SELECT version()", [], |r| r.get(0));
        match version {
            Ok(v) => {
                lease.release_healthy();
                Ok(v)
            }
            Err(e) => {
                drop(lease);
                Err(EngineError::Query(format!("duckdb version: {e}")))
            }
        }
    }

    /// Pin this source's bytes — an **explicit** whole-file SHA-256, cancellable throughout.
    ///
    /// Deliberately not part of `open`. `kernel/RESULTS.md` measures the hash at ~603–610 ms on the
    /// 100 000-feature fixture, and `docs/07`'s hero slice opens a 5 GB file whose cold-open cost
    /// that same file records as **unmeasured** — so an unconditional hash at open would spend that
    /// on every viewport query's dataset to serve a check only publishing needs. The caller that
    /// needs the pin pays for it, visibly, at a call site that can be grepped.
    ///
    /// Idempotent: a second call re-reads and replaces the pin rather than returning a stale one,
    /// because "the pin I took a while ago" is precisely the thing this exists to stop trusting.
    /// Returns the pin and the milliseconds the hash took, as separate quantities.
    pub fn pin_content(&self, cancel: &CancelToken) -> Result<(crate::pin::ContentPin, f64)> {
        self.pin_content_observed(cancel, None)
    }

    /// As [`Self::pin_content`], reporting bytes hashed / total through `on_progress` as the hash
    /// proceeds — RELEASE-0.1 item 10 (DECISIONS-PENDING entry 7's ruled pre-fix), so a caller
    /// driving a "Preparing…" UI can show the pin phase's own progress rather than a silent wait.
    pub fn pin_content_observed(
        &self,
        cancel: &CancelToken,
        on_progress: Option<&mut dyn FnMut(u64, u64)>,
    ) -> Result<(crate::pin::ContentPin, f64)> {
        let (pin, millis) =
            crate::pin::ContentPin::take_with_progress(self.path(), cancel, on_progress)?;
        *self.pin.lock().unwrap_or_else(|e| e.into_inner()) = Some(pin.clone());
        Ok((pin, millis))
    }

    /// The pin taken by [`Self::pin_content`], if one was. `None` is the honest answer for a
    /// dataset nobody pinned — never a pin computed on demand, which would defeat the check by
    /// hashing the file at exactly the moment the comparison happens.
    pub fn content_pin(&self) -> Option<crate::pin::ContentPin> {
        self.pin.lock().unwrap_or_else(|e| e.into_inner()).clone()
    }

    /// This dataset's connections — capacity, counters and current occupancy.
    ///
    /// Instrument surface only: these are Rust-API facts for tests and measurement, never SKP
    /// fields and never on the wire.
    pub fn connections(&self) -> &Arc<ConnectionPool> {
        &self.pool
    }

    /// The NaN facts of this open file (the `nan_facts` field); read and written by `stream.rs`.
    pub(crate) fn nan_facts(
        &self,
    ) -> &Arc<std::sync::Mutex<std::collections::HashMap<String, bool>>> {
        &self.nan_facts
    }

    pub fn identity(&self) -> &DatasetIdentity {
        self.envelope.identity()
    }

    /// Build (or reuse) this dataset's spatial index — `docs/07`'s open gate.
    ///
    /// **Build cost and query benefit are different quantities and are returned separately.** The
    /// report carries the content-hash cost, the index build cost and the row count as their own
    /// numbers; nothing here nets them into "pays for itself after N queries", which would be a
    /// claim neither figure supports on its own.
    ///
    /// The index is per-process and in-memory (`index::IndexCache`). A cached index is *found* by
    /// path and *admitted* by content hash, builder version, answered predicate, build parameters
    /// and a fail-closed validity heuristic — so a stale index cannot serve a newer revision; it is
    /// found, rejected, and the reason is in the report.
    pub fn build_index(&self, cancel: &CancelToken) -> Result<IndexReport> {
        self.build_index_observed(cancel, None)
    }

    /// As `build_index`, reporting each phase it enters to an observer.
    ///
    /// **A test and measurement seam, not a new engine protocol.** The previous cancellation pass
    /// fired all twelve of its delays inside the SHA-256 content hash and obtained *zero* samples
    /// of the DuckDB scan phase, because a delay ladder cannot aim at a phase it cannot see. The
    /// observer sees phase transitions and nothing else — never per-feature data, which would be a
    /// second bulk path — and the public `build_index` passes none, so this costs nothing when
    /// unused.
    pub fn build_index_observed(
        &self,
        cancel: &CancelToken,
        observer: Option<&dyn index::IndexPhaseObserver>,
    ) -> Result<IndexReport> {
        let covering = self.covering().ok_or_else(|| EngineError::NoCoveringBbox {
            detail: self.no_covering_bbox_detail(", so there is nothing to index in this slice"),
        })?;

        index::observe(observer, index::IndexPhase::ContentHash);
        let (content_hash, hash_millis) = index::content_hash(self.path(), cancel)?;
        let key = index::IndexKey::new(content_hash, self.identity().source().source_column());
        let validity = index::ValidityHeuristic::of(self.path());

        match INDEX_CACHE.get(self.path(), &key, validity.as_ref()) {
            Ok(existing) => {
                index::observe(observer, index::IndexPhase::Complete);
                Ok(IndexReport {
                    miss: None,
                    content_hash_millis: hash_millis,
                    build_millis: 0.0,
                    indexed_features: existing.feature_count(),
                    declared_memory_bytes: existing.declared_memory_bound(),
                    scanned_rows: existing.scanned_rows(),
                })
            }
            Err(miss) => {
                let path_str = self
                    .path()
                    .to_str()
                    .ok_or_else(|| EngineError::Source("path is not valid UTF-8".into()))?;
                // An index build is a whole-file pass, so it takes a **maintenance** lease rather
                // than a stream one: four admitted streams must not make a build impossible, and a
                // build must not consume the capacity a stream needs.
                let lease = self.pool.acquire(LeaseClass::Maintenance)?;
                let built = index::SpatialIndex::build_observed(
                    lease.connection(),
                    path_str,
                    covering,
                    self.identity().source().source_column(),
                    key,
                    validity,
                    cancel,
                    observer,
                );
                // **The lease's fate is decided from the build's own outcome, before the `?`.** A
                // cancelled build interrupted DuckDB on this connection, so it is discarded and
                // replaced rather than handed on; and the capacity slot is freed either way, or the
                // single maintenance slot would leak and every later `build_index` in the process
                // would refuse.
                let built = match built {
                    Ok(b) => {
                        lease.release_healthy();
                        b
                    }
                    Err(e) => {
                        drop(lease);
                        return Err(e);
                    }
                };
                let report = IndexReport {
                    miss: Some(miss),
                    content_hash_millis: hash_millis,
                    build_millis: built.build_millis(),
                    indexed_features: built.feature_count(),
                    declared_memory_bytes: built.declared_memory_bound(),
                    scanned_rows: built.scanned_rows(),
                };
                // Reached only on a completed build: a cancelled one returned above, so no partial
                // index is ever inserted.
                INDEX_CACHE.insert(self.path().to_path_buf(), std::sync::Arc::new(built));
                index::observe(observer, index::IndexPhase::Complete);
                Ok(report)
            }
        }
    }

    /// The index that may serve this dataset right now, if any.
    ///
    /// Re-checks admission on every call rather than caching the answer: the file can change under
    /// a long-lived process, and an index that was admissible a minute ago is not thereby
    /// admissible now.
    ///
    /// **The ordinary planner does not call this.** See `stream.rs`'s planner comment: the only
    /// caller is the explicitly-named experimental stream entry point.
    pub(crate) fn admitted_index(&self) -> Option<std::sync::Arc<index::SpatialIndex>> {
        INDEX_CONSULTATIONS.fetch_add(1, Ordering::SeqCst);
        let hash = INDEX_CACHE.hash_for(self.path())?;
        let key = index::IndexKey::new(hash, self.identity().source().source_column());
        INDEX_CACHE
            .get(
                self.path(),
                &key,
                index::ValidityHeuristic::of(self.path()).as_ref(),
            )
            .ok()
    }

    /// Build (or reuse) this dataset's **row-group** index — lever B2 of the first-batch cut.
    ///
    /// Same discipline as [`Self::build_index`] and, deliberately, the same shape of report:
    /// content-hash cost and build cost are **separate numbers and are never netted** into "pays for
    /// itself after N queries". Two additional facts ride along, because without them a cell cannot
    /// be attributed: how many row groups the file has, and whether the file's own statistics admit
    /// an id-range injection at all.
    ///
    /// **The metadata query is one `parquet_metadata()` call on a maintenance lease**, for the same
    /// reason `build_index` takes one: it is a whole-file operation in kind, and four admitted
    /// streams must not make a build impossible.
    pub fn build_row_group_index(&self, cancel: &CancelToken) -> Result<RowGroupReport> {
        self.build_row_group_index_observed(cancel, None)
    }

    /// As [`Self::build_row_group_index`], reporting each phase to an observer.
    pub fn build_row_group_index_observed(
        &self,
        cancel: &CancelToken,
        observer: Option<&dyn index::IndexPhaseObserver>,
    ) -> Result<RowGroupReport> {
        let covering = self.covering().ok_or_else(|| EngineError::NoCoveringBbox {
            detail: self
                .no_covering_bbox_detail(", so a row group has no envelope to reason about"),
        })?;

        index::observe(observer, index::IndexPhase::ContentHash);
        let (content_hash, hash_millis) = index::content_hash(self.path(), cancel)?;
        let key =
            rowgroup::RowGroupKey::new(content_hash, self.identity().source().source_column());
        let validity = index::ValidityHeuristic::of(self.path());

        match ROW_GROUP_CACHE.get(self.path(), &key, validity.as_ref()) {
            Ok(existing) => {
                index::observe(observer, index::IndexPhase::Complete);
                Ok(RowGroupReport {
                    miss: None,
                    content_hash_millis: hash_millis,
                    build_millis: 0.0,
                    row_groups: existing.total_groups(),
                    admissible: existing.admissible(),
                    declared_memory_bytes: existing.declared_memory_bound(),
                    scanned_metadata_rows: existing.scanned_metadata_rows(),
                })
            }
            Err(miss) => {
                let path_str = self
                    .path()
                    .to_str()
                    .ok_or_else(|| EngineError::Source("path is not valid UTF-8".into()))?;
                let lease = self.pool.acquire(LeaseClass::Maintenance)?;
                let built = rowgroup::RowGroupIndex::build(
                    lease.connection(),
                    path_str,
                    covering,
                    self.identity().source().source_column(),
                    key,
                    validity,
                    cancel,
                    observer,
                );
                // The lease's fate is decided from the build's own outcome, before the `?` — a
                // cancelled build interrupted DuckDB on this connection, and the capacity slot must
                // be freed either way or the single maintenance slot leaks.
                let built = match built {
                    Ok(b) => {
                        lease.release_healthy();
                        b
                    }
                    Err(e) => {
                        drop(lease);
                        return Err(e);
                    }
                };
                let report = RowGroupReport {
                    miss: Some(miss),
                    content_hash_millis: hash_millis,
                    build_millis: built.build_millis(),
                    row_groups: built.total_groups(),
                    admissible: built.admissible(),
                    declared_memory_bytes: built.declared_memory_bound(),
                    scanned_metadata_rows: built.scanned_metadata_rows(),
                };
                // Reached only on a completed build: a cancelled one returned above, so no partial
                // index is ever inserted.
                ROW_GROUP_CACHE.insert(self.path().to_path_buf(), std::sync::Arc::new(built));
                index::observe(observer, index::IndexPhase::Complete);
                Ok(report)
            }
        }
    }

    /// The row-group index that may serve this dataset right now, if any.
    ///
    /// Re-checks admission on every call, exactly as [`Self::admitted_index`] does and for the same
    /// reason: the file can change under a long-lived process.
    ///
    /// **The ordinary planner does not call this.** The only caller is the explicitly-named
    /// experimental stream entry point, and `engine/tests/row_group_seam.rs` is what keeps that true
    /// — its own file, its own process, because this counter is process-wide.
    pub(crate) fn admitted_row_groups(&self) -> Option<std::sync::Arc<rowgroup::RowGroupIndex>> {
        ROW_GROUP_CONSULTATIONS.fetch_add(1, Ordering::SeqCst);
        let hash = ROW_GROUP_CACHE.hash_for(self.path())?;
        let key = rowgroup::RowGroupKey::new(hash, self.identity().source().source_column());
        ROW_GROUP_CACHE
            .get(
                self.path(),
                &key,
                index::ValidityHeuristic::of(self.path()).as_ref(),
            )
            .ok()
    }

    pub fn path(&self) -> &Path {
        &self.path
    }

    pub fn crs(&self) -> &DatasetCrs {
        self.envelope.crs()
    }

    pub fn envelope(&self) -> &BatchEnvelope {
        &self.envelope
    }

    pub fn geometry_column(&self) -> &str {
        &self.geo.primary_column
    }

    /// The GeoArrow encoding this open fixed from the file's declared `geometry_types` (ADR-034
    /// Decision 2): the value the envelope, every batch and `describe` carry. **The engine's fact,
    /// never the file's** — see [`Self::declared_geometry_types`].
    ///
    /// Its product callers are `kernel::skp::describe_dataset` and the publish preflight
    /// (`kernel::publish::preflight_pinless_parts`).
    pub fn geometry_encoding(&self) -> crate::geoarrow::GeometryEncoding {
        self.envelope.geometry_encoding()
    }

    /// The file's `geometry_types` as declared, in declared order and case as written: the source
    /// fact beside [`Self::geometry_encoding`]. An empty list is kept empty, and `None` means the
    /// key is absent (ADR-034 Decision 3). Never presented as the engine's encoding.
    ///
    /// Its product caller is `kernel::skp::describe_dataset`.
    pub fn declared_geometry_types(&self) -> Option<&[String]> {
        self.geo.geometry_types.as_deref()
    }

    /// The file's declared covering — **a usable one only** (§10 Amendment 12, 12.1(d)): `None`
    /// both where the file declares no covering and where it declares one this engine cannot use:
    /// one it cannot address (a struct or child segment carrying U+0000), one naming a column
    /// the file's schema does not resolve, or one naming a column the file declares as a decimal
    /// of precision above 38. [`Self::no_covering_bbox_detail`] is what a `NoCoveringBbox`
    /// refusal names in each case.
    pub fn covering(&self) -> Option<&CoveringBbox> {
        self.covering.as_ref()
    }

    /// The detail text for a `NoCoveringBbox` refusal — **one function**, so `build_sql`,
    /// [`Self::build_index_observed`] and [`Self::build_row_group_index_observed`] state the same
    /// fact whether the file declares no covering at all or declares one this engine cannot use
    /// (12.1(d); a path the schema does not resolve; a column the file declares as a decimal of
    /// precision above 38). `why` is call-site prose appended to the
    /// shared fact, e.g. `", so there is nothing to index in this slice"` — empty where a call
    /// site adds nothing of its own.
    /// Byte-identical to today's text in the ordinary (no covering declared) case, so this changes
    /// nothing declared unchanged (§10 Amendment 12, 12.3).
    /// Its product caller outside the engine is `kernel::publish::preflight_pinless`.
    pub fn no_covering_bbox_detail(&self, why: &str) -> String {
        match &self.covering_unusable_reason {
            Some(reason) => format!("{reason}{why}"),
            None => format!("the file's `geo` metadata declares no covering.bbox{why}"),
        }
    }

    /// What the open recorded of the file's other `geo` keys beside the first, which is the one
    /// read: `None` where there is nothing to tell. Its one product caller is the kernel's
    /// `describe_dataset`.
    pub fn other_geo_keys(&self) -> Option<&OtherGeoKeys> {
        self.other_geo_keys.as_ref()
    }

    pub fn geoparquet_version(&self) -> &str {
        &self.geo.version
    }

    /// What admission recorded about how this dataset's CRS and data axis order were established,
    /// and at what level the range check ran. Always present for a dataset that opened.
    pub fn admission(&self) -> Option<&crate::geoparquet::AdmissionRecord> {
        self.envelope.admission()
    }

    /// Whether this dataset is a **geographic-degrees instance** — ADR-013 Amendment 1 (Accepted).
    ///
    /// **Answered from the recorded unit and from nothing else.** True exactly when admission
    /// established `degree` on both coordinate axes, from either of the two sources §14 (items I
    /// and V) admits: the admitted definition's own axes, or the pinned absent-key format rule,
    /// whose default names OGC:CRS84 — longitude and latitude in degrees (the human's ruling of
    /// 2026-09-11, DECISIONS-PENDING entry 81 = "(b), unit:format-rule beside unit:definition"). On
    /// the definition branch "on both axes" is literal: [`crate::geoparquet::CoordinateUnit`] is
    /// established only where the axes agree, so a file declaring one degree axis and one metre
    /// axis records `unestablished` and is not an instance.
    ///
    /// Which source supplied the unit stays readable beside it
    /// ([`crate::geoparquet::CoordinateUnitSource`]), so this answer never hides a rule-defaulted
    /// file among declared-degrees ones.
    ///
    /// It is **not** answered from the CRS identifier. ADR-013 Amendment 1, item 2 forbids
    /// inferring a unit from an identifier string, and `docs/05` forbids deciding CRS identity by
    /// name comparison at all — so changing a definition's `id` and nothing else cannot change this
    /// answer, and a test asserts exactly that.
    ///
    /// An instance is a **runtime fact carried with the value** (ADR-013 §1: "CRS identifiers are
    /// not baked into the type system"), so this is an accessor and not a type: nothing in this
    /// engine gains a compile-time coordinate class from it.
    pub fn is_geographic_degrees_instance(&self) -> bool {
        self.admission()
            .is_some_and(|a| a.coordinate_unit == crate::geoparquet::CoordinateUnit::Degree)
    }

    pub fn file_schema(&self) -> &SchemaRef {
        &self.file_schema
    }

    /// The name the file's own footer gives top-level column `column` (its position in
    /// [`Self::file_schema`]), where that is not the name the schema shows it under; `None` where
    /// the two are the same byte for byte, or where `column` is out of range. `Some("")` is a column
    /// whose name in the file is empty. Paired by position at the open, never by name, so a shown
    /// name that the file holds for another column still says its own. Top-level columns only.
    /// Its product callers are the kernel's `describe_dataset` and the refusal of a condition that
    /// names a column by the file's own name (`namespace_admit` in `predicate.rs`).
    pub fn name_in_file(&self, column: usize) -> Option<&str> {
        self.names_in_file.get(column).and_then(|n| n.as_deref())
    }
}

/// Keys the engine reads from a source's parquet key/value metadata besides `geo`.
///
/// **A closed, declared list.** Carrying every key a file happens to hold into a published artifact
/// would publish unreviewed metadata (`docs/09`), and guessing which key means "license" is exactly
/// the inference ADR-016 §3 refuses for identity and `docs/05` assigns to the data doctor's
/// propose-with-preview path. Values are carried **verbatim** and never parsed: no SPDX
/// interpretation, no reading of license text.
pub const LICENSE_KEY: &str = "license";
pub const ATTRIBUTION_KEY: &str = "attribution";
pub const REDISTRIBUTION_KEY: &str = "redistribution";

/// The `geo` key out of an already-read footer.
fn geo_from_kv(kv: &[(String, Vec<u8>)], path: &str) -> Result<String> {
    for (k, v) in kv {
        if k == "geo" {
            return String::from_utf8(v.clone())
                .map_err(|e| EngineError::GeoMetadata(format!("`geo` is not UTF-8: {e}")));
        }
    }
    Err(EngineError::GeoMetadata(format!(
        "{path} carries no `geo` key: it is a parquet file, but not a GeoParquet file"
    )))
}

/// The record of the keys named `geo` after the first, which `first` was parsed from. A key with no
/// value reaches here as an empty value, which is no JSON.
fn other_geo_keys_of(kv: &[(String, Vec<u8>)], first: &GeoMeta) -> Option<OtherGeoKeys> {
    let mut values = kv
        .iter()
        .filter(|(k, _)| k == "geo")
        .map(|(_, v)| v.as_slice());
    let first_bytes = values.next()?;
    let others: Vec<&[u8]> = values.collect();
    OtherGeoKeys::of(first_bytes, first, &others)
}

/// Adds to a refusal "the file declares no CRS" (`CrsUndeclared`, `FormatDefaultContradicted`) that
/// the file has other `geo` keys. Where `other` holds the record and another key gives a CRS as an
/// object for the geometry column it names, or cannot be used, `detail` gains the count and the
/// fact. Every other error, every case without a record, and every record with neither fact is
/// returned as it came. Called at the three exits of `open_inner` that can return those errors; the
/// other keys are read again only when one of the two is returned.
fn tell_of_other_geo_keys(
    error: EngineError,
    kv: &[(String, Vec<u8>)],
    other: Option<&OtherGeoKeys>,
) -> EngineError {
    let Some(other) = other else { return error };
    let (undeclared, mut detail) = match error {
        EngineError::CrsUndeclared { detail } => (true, detail),
        EngineError::FormatDefaultContradicted { detail } => (false, detail),
        error => return error,
    };
    let later: Vec<&[u8]> = kv
        .iter()
        .filter(|(k, _)| k == "geo")
        .skip(1)
        .map(|(_, v)| v.as_slice())
        .collect();
    let gives = crate::geoparquet::any_other_gives_crs(&later);
    if gives || other.some_unusable {
        detail.push_str(&format!(
            "; the file has {} `geo` keys and only the first is used",
            other.keys
        ));
        if gives {
            detail.push_str(
                "; at least one other gives a CRS, for the geometry column named in that key, \
                 which can be another column",
            );
        }
        if other.some_unusable {
            detail.push_str(
                "; at least one other cannot be used, and it is not known whether it gives a CRS",
            );
        }
    }
    if undeclared {
        EngineError::CrsUndeclared { detail }
    } else {
        EngineError::FormatDefaultContradicted { detail }
    }
}

/// Every key/value pair in the parquet footer, read once.
fn read_kv_metadata(conn: &Connection, path: &str) -> Result<Vec<(String, Vec<u8>)>> {
    let mut stmt = conn
        .prepare("SELECT key, value FROM parquet_kv_metadata(?)")
        .map_err(|e| EngineError::Source(format!("prepare kv metadata: {e}")))?;

    // Drained in full before anything else runs on this connection. Abandoning a result
    // mid-iteration and then preparing the next statement left DuckDB reporting
    // "ActiveTransaction called without active transaction" — an internal error surfacing as an
    // unrelated failure two calls later, which is exactly the kind of thing that is cheap to avoid
    // and expensive to diagnose.
    let pairs: Vec<(Vec<u8>, Vec<u8>)> = stmt
        .query_map([duckdb_literal_path(path)], |row| {
            let k: Vec<u8> = row.get(0)?;
            let v: Vec<u8> = row.get(1)?;
            Ok((k, v))
        })
        .map_err(|e| EngineError::Source(format!("read kv metadata: {e}")))?
        .collect::<std::result::Result<Vec<_>, _>>()
        .map_err(|e| EngineError::Source(format!("kv metadata row: {e}")))?;

    Ok(pairs
        .into_iter()
        .map(|(k, v)| (String::from_utf8_lossy(&k).to_string(), v))
        .collect())
}

/// Two drained reads of the same `SELECT * FROM read_parquet(?, hive_partitioning = 0) LIMIT 0` (§10 Amendment 12,
/// 12.1(a)) — the Arrow export (the types, and DuckDB's Arrow-truncated names) and DESCRIBE's
/// `column_name` values (the names DuckDB actually binds by). Position *i* round-trips iff the two
/// names are byte-equal; where they differ, **the resident field is named by DESCRIBE's name** (the
/// one DuckDB binds), carrying the Arrow-export name as `spatial.exported_name` metadata (12.1(b)).
/// This positional comparison is the discriminator a bind check or `parquet_schema` cannot supply
/// (12.4 item 29).
fn probe_schema(conn: &Connection, path: &str) -> Result<SchemaRef> {
    let mut stmt = conn
        .prepare(&format!(
            "SELECT * FROM {} LIMIT 0",
            read_parquet_file_only("?")
        ))
        .map_err(|e| EngineError::Source(format!("prepare schema probe: {e}")))?;
    let arrow = stmt
        .query_arrow([duckdb_literal_path(path)])
        .map_err(|e| EngineError::Source(format!("schema probe: {e}")))?;
    let exported = arrow.get_schema();
    // **§10 Amendment 12, 12.1(a); the architect gate's B7.** Drained in full before the next
    // prepare runs on this connection — the same hazard `read_kv_metadata`'s own comment documents
    // ("ActiveTransaction called without active transaction" from an abandoned mid-flight result,
    // surfacing two calls later). `LIMIT 0` means this yields no batches, so draining costs nothing.
    arrow.for_each(drop);

    let mut describe_stmt = conn
        .prepare(&format!(
            "DESCRIBE SELECT * FROM {} LIMIT 0",
            read_parquet_file_only("?")
        ))
        .map_err(|e| EngineError::Source(format!("prepare schema describe: {e}")))?;
    let bound_names: Vec<String> = describe_stmt
        .query_map([duckdb_literal_path(path)], |row| row.get::<_, String>(0))
        .map_err(|e| EngineError::Source(format!("schema describe: {e}")))?
        .collect::<std::result::Result<Vec<_>, _>>()
        .map_err(|e| EngineError::Source(format!("schema describe row: {e}")))?;

    if bound_names.len() != exported.fields().len() {
        return Err(EngineError::InternalInconsistency {
            detail: format!(
                "the schema probe's Arrow export reported {} column(s) but DESCRIBE reported {}; \
                 which names round-trip could not be decided",
                exported.fields().len(),
                bound_names.len()
            ),
        });
    }

    let fields: Vec<Field> = exported
        .fields()
        .iter()
        .zip(bound_names.iter())
        .map(|(f, bound_name)| {
            if bound_name == f.name() {
                f.as_ref().clone()
            } else {
                let mut metadata = f.metadata().clone();
                metadata.insert(
                    crate::addressability::EXPORTED_NAME_KEY.to_string(),
                    f.name().clone(),
                );
                Field::new(bound_name, f.data_type().clone(), f.is_nullable())
                    .with_metadata(metadata)
            }
        })
        .collect();
    Ok(Arc::new(Schema::new_with_metadata(
        fields,
        exported.metadata().clone(),
    )))
}

/// The range check — **R-S1…R-S3** (`engine/ADMISSION-PREREGISTRATION.md` §2c), and **a sanity
/// check rather than a truth test** (Brief A settled boundary 2).
///
/// It exists for one situation: a format rule supplied a CRS the file never stated, and the file's
/// own coordinates can show that rule to be contradicted. So it **convicts or is silent**. Nothing
/// it does establishes that a file is correct, conformant or checked-and-sound, and no string it
/// records may say so.
///
/// Its stated limit, which travels with it into KNOWN-LIMITATIONS (boundary 2, verbatim): *"A
/// projected file inside ±180/±90 is NOT detected by it"*.
///
/// **What it reads, in order, and never two of them (R-S1).**
///
/// 1. `metadata` — footer-resident facts only: the geometry column's own `bbox` member, else
///    Parquet statistics on the covering bbox columns.
/// 2. `sample` — **the first row group** of the covering bbox columns only, capped at
///    [`crate::geoparquet::SANITY_SAMPLE_MAX_ROWS`] (R-S1; §13 B), never the WKB.
/// 3. `none` — neither was available, or the covering names a column the schema does not contain
///    (R-S3: the open still succeeds, and the reason is recorded).
///
/// **It never reads all coordinates at open**, and the level it ran at is always recorded, on the
/// envelope and in the record `describe` will carry.
///
/// **Every query it issues is bound to the caller's cancellation token**, the way the identity scan
/// beside it already is (`docs/01` principle 7). Nothing about what runs changes when nobody
/// cancels; what changes is that a cancel arriving during an open reaches DuckDB rather than
/// waiting for the read to finish.
fn sanity_check(
    conn: &Connection,
    path: &str,
    geo: &GeoMeta,
    covering_finding: Option<&CoveringFinding>,
    crs_provenance: crate::geoparquet::CrsProvenance,
    semantics: &crate::geoparquet::FormatSemantics,
    cancel: &CancelToken,
) -> Result<(crate::geoparquet::SanityLevel, String)> {
    use crate::geoparquet::{CrsProvenance, SanityLevel};

    // A caller's assertion is not a format rule, and a file that declares its own CRS and needed no
    // rule has nothing assumed about it to convict.
    let rule = match crs_provenance {
        CrsProvenance::Asserted => None,
        _ => semantics.format_rule_reference.as_deref(),
    };
    let Some(rule) = rule else {
        return Ok((
            SanityLevel::NotChecked,
            "no format rule was applied, so nothing about the coordinates was assumed and there \
             is nothing to convict"
                .to_string(),
        ));
    };

    // Only the absent-key default *assumes* a CRS the file never stated (R-S2). Where the rule
    // established the data's axis order over a CRS the file did declare, the level below records
    // what evidence was available; no range verdict is taken from it, because the CRS is the
    // file's own.
    let convicts = crs_provenance == CrsProvenance::FormatDefault;

    // 1. The geometry column's own `bbox` member — in the footer, alongside the `geo` key already
    //    read, so consulting it is not a read of the data.
    if let Some(bbox) = geo.bbox {
        let reason = format!(
            "read from the `geo` metadata's own `bbox` member [{}, {}, {}, {}] under the format \
             rule {rule}",
            bbox[0], bbox[1], bbox[2], bbox[3]
        );
        return convict_or_record(SanityLevel::Metadata, reason, bbox, convicts);
    }

    let Some(covering) = geo.covering.as_ref() else {
        return Ok((
            SanityLevel::NotChecked,
            format!(
                "the file's `geo` metadata carries neither a `bbox` member nor a covering bbox \
                 column, so nothing footer-resident or column-local was available to decide a \
                 level from under the format rule {rule}. Not checked"
            ),
        ));
    };

    // **The covering's usability was decided once, at open, by [`judge_covering`]**, and arrives
    // here as `covering_finding`; this function decides nothing about it. The first two reasons
    // below are the ones it recorded before that decision moved, at the position in this order
    // they held. 12.1(d)'s covering row first: a path segment that contains U+0000 is a distinct
    // fact from "the schema does not contain it" (test N-14). The third, a column the file
    // declares as a decimal of precision above 38, is the wide-decimal form's (§2.4).
    match covering_finding {
        Some(CoveringFinding::NotAddressable { reason }) => {
            return Ok((SanityLevel::NotChecked, format!("{reason}. Not checked")));
        }
        // R-S3: a covering may name a column that is not in the file. The open still succeeds and
        // the level is recorded as `none` with the reason; the covering is dropped from use at
        // open, so a bbox query refuses `NoCoveringBbox` before any lease.
        Some(CoveringFinding::Absent { path: missing }) => {
            return Ok((
                SanityLevel::NotChecked,
                format!(
                    "the covering names `{missing}`, which the file's schema does not contain, so \
                     no level could be decided from it. Not checked"
                ),
            ));
        }
        // The advisor's text (the wide-decimal form, §2.4): returned before the statistics are read.
        Some(CoveringFinding::DeclaredWideDecimal { path, precision: p }) => {
            return Ok((
                SanityLevel::NotChecked,
                format!("the covering names `{path}`, which the file declares as a decimal of precision {p}, and the engine reads no decimal above precision 38, so no level could be decided from it. Not checked"),
            ));
        }
        None => {}
    }

    // 2. Parquet statistics on those columns — footer-resident as well.
    if let Some(bbox) = covering_statistics(conn, path, covering, cancel)? {
        let reason = format!(
            "read from the covering bbox columns' parquet statistics [{}, {}, {}, {}] under the \
             format rule {rule}",
            bbox[0], bbox[1], bbox[2], bbox[3]
        );
        return convict_or_record(SanityLevel::Metadata, reason, bbox, convicts);
    }

    // 3. The sample: the covering bbox columns of **the first row group**, capped at the declared
    //    ceiling, and nothing else. The row group is the unit R-S1 and §13 B name; a fixed row
    //    count spans several row groups on a file whose groups are small, which is a different read
    //    from the one the rule states.
    let first_row_group = first_row_group_rows(conn, path, cancel)?;
    let cap = crate::geoparquet::SANITY_SAMPLE_MAX_ROWS;
    let limit = first_row_group.map_or(cap, |rows| rows.min(cap));
    let (rows_read, qualifier) = match first_row_group {
        // **Reworded at Brief A P3.** The statement below is
        // `LIMIT n` over the file, not a read scoped to a row group, so a reason reading "the first
        // row group (N rows)" claimed a read that did not happen. What runs is the first N rows;
        // where N came from is a separate fact and is recorded as one.
        Some(rows) if rows > cap => (
            format!("the first {limit} row(s), N capped at the declared ceiling"),
            format!(", the first row group carrying {rows} rows and the ceiling being {cap} rows"),
        ),
        Some(rows) => (
            format!("the first {limit} row(s), N = the first row group's row count ({rows})"),
            String::new(),
        ),
        // The footer gave no row count for the first row group, so the declared ceiling is the only
        // bound left. Recorded as what it is rather than described as a row group that was read.
        None => (
            format!("the first {limit} row(s)"),
            ", the footer carrying no row count for the first row group".to_string(),
        ),
    };
    match covering_sample(conn, path, covering, limit, cancel)? {
        Some(bbox) => {
            let reason = format!(
                "read from {rows_read} of the covering bbox columns only{qualifier}, [{}, {}, {}, \
                 {}], under the format rule {rule}",
                bbox[0], bbox[1], bbox[2], bbox[3]
            );
            convict_or_record(SanityLevel::Sample, reason, bbox, convicts)
        }
        None => Ok((
            SanityLevel::NotChecked,
            format!(
                "the covering bbox columns carry no value in {rows_read}{qualifier}, so nothing \
                 was read. Not checked"
            ),
        )),
    }
}

/// Apply R-S2 where a format rule supplied the CRS, and record the level either way.
///
/// A `false` from the domain test says the coordinates cannot be longitude/latitude on WGS84. A
/// `true` says nothing: the level and what it was read from are recorded, and no outcome is
/// described as a check that passed.
fn convict_or_record(
    level: crate::geoparquet::SanityLevel,
    reason: String,
    bbox: [f64; 4],
    convicts: bool,
) -> Result<(crate::geoparquet::SanityLevel, String)> {
    if convicts && !crate::geoparquet::inside_crs84_domain(bbox) {
        return Err(EngineError::FormatDefaultContradicted {
            detail: format!(
                "at level `{}`, {reason}: [{}, {}, {}, {}] leaves ±{}/±{}",
                level.as_str(),
                bbox[0],
                bbox[1],
                bbox[2],
                bbox[3],
                crate::geoparquet::CRS84_MAX_ABS_X,
                crate::geoparquet::CRS84_MAX_ABS_Y
            ),
        });
    }
    if convicts {
        Ok((level, reason))
    } else {
        Ok((
            level,
            format!(
                "{reason}; no range check applies, because the CRS is the file's own declaration \
                 and only the data's axis order came from the format"
            ),
        ))
    }
}

/// `Some(reason)` when any segment of `covering`'s four declared paths contains U+0000 — 12.1(c)'s
/// second bullet, "the rule for a name that no comparison covers, such as a covering's
/// struct-child segment": each segment is passed to [`crate::addressability::not_addressable`]
/// directly (`exported: None`), because a struct child has no independent DESCRIBE name to
/// reconcile it against the way a top-level column does (`probe_schema`). `None` when every
/// segment is free of U+0000 — including where a segment simply does not exist in the file (R-S3,
/// k3's own case, decided separately by `judge_covering`).
fn covering_not_addressable_reason(covering: &CoveringBbox) -> Option<String> {
    let paths = [
        &covering.xmin,
        &covering.ymin,
        &covering.xmax,
        &covering.ymax,
    ];
    let hit = paths.iter().find_map(|p| {
        p.0.iter()
            .any(|seg| not_addressable(seg, None).is_some())
            .then(|| p.0.join("."))
    })?;
    Some(format!(
        "the covering names `{}`, which contains U+0000 and so cannot be addressed in any SQL \
         statement",
        render_visible_escape(&hit)
    ))
}

/// What [`judge_covering`] found wrong with a declared covering. Not a `pub` type: it exists to
/// carry one decision from `open_inner` to the two places that record it.
enum CoveringFinding {
    /// A segment of a declared path contains U+0000 (12.1(d)). `reason` is the text recorded.
    NotAddressable { reason: String },
    /// The first of xmin, ymin, xmax, ymax, in that order, whose path the file's schema does not
    /// resolve. `path` is the declared segments joined by `.`, as declared.
    Absent { path: String },
    /// The first of xmin, ymin, xmax, ymax whose leaf the file declares as a decimal above
    /// precision 38, with no path absent (the wide-decimal form, §2.4).
    DeclaredWideDecimal { path: String, precision: i64 },
}

impl CoveringFinding {
    /// The fact a `NoCoveringBbox` refusal names — stored in `covering_unusable_reason`. States
    /// what the engine knows about the covering and nothing about what a caller should do.
    fn detail(&self) -> String {
        match self {
            Self::NotAddressable { reason } => reason.clone(),
            Self::Absent { path } => format!(
                "the covering names `{}`, which the file's schema does not contain",
                render_visible_escape(path)
            ),
            Self::DeclaredWideDecimal { path, precision: p } => {
                let path = render_visible_escape(path);
                format!("the covering names `{path}`, which the file declares as a decimal of precision {p}, and the engine reads no decimal above precision 38")
            }
        }
    }
}

/// One node of the file's own schema tree, as `parquet_schema` lists it: the name the file writes,
/// never the one DuckDB binds (the covering-case form, §2.1). Private to the open path.
struct NameNode {
    name: String,
    children: Vec<NameNode>,
    /// `(precision, scale)` where the file declares this node a decimal above precision 38.
    declared_decimal: Option<(i64, i64)>,
}

/// The condition of the wide-decimal form's §2.2: the converted type is `DECIMAL` with a precision
/// above 38, or the logical type reads `DecimalType(scale=<s>, precision=<p>)` with p above 38. Where
/// both hold, the logical type's values are taken. Width, physical type and DuckDB's own type do not
/// enter.
fn declared_wide_decimal(
    converted_type: Option<&str>,
    precision: Option<i64>,
    scale: Option<i64>,
    logical_type: Option<&str>,
) -> Option<(i64, i64)> {
    let logical = logical_type.and_then(|text| {
        let inner = text.strip_prefix("DecimalType(scale=")?.strip_suffix(')')?;
        let (s, p) = inner.split_once(", precision=")?;
        Some((p.trim().parse::<i64>().ok()?, s.trim().parse::<i64>().ok()?))
    });
    let converted = if converted_type == Some("DECIMAL") {
        precision.map(|p| (p, scale.unwrap_or(0)))
    } else {
        None
    };
    let wide = |d: Option<(i64, i64)>| d.filter(|(p, _)| *p > 38);
    wide(logical).or(wide(converted))
}

/// The resident schema with each top-level field the file declares a wide decimal recorded as
/// that declaration: `Decimal256(p, s)`, or `Null` where p is above 255 or s outside -128 to 127.
/// Fields pair with the file's top-level nodes by position; the name, nullability and metadata are
/// kept, every other field is kept, and no nested field is touched. Nothing is read of values.
fn record_declared_decimals(schema: &SchemaRef, names: &NameNode) -> SchemaRef {
    let record = |field: &FieldRef, node: &NameNode| match node.declared_decimal {
        None => field.clone(),
        Some((p, s)) => {
            let ty = match (u8::try_from(p), i8::try_from(s)) {
                (Ok(p), Ok(s)) => DataType::Decimal256(p, s),
                _ => DataType::Null,
            };
            Arc::new(field.as_ref().clone().with_data_type(ty))
        }
    };
    let fields: Vec<FieldRef> = schema
        .fields()
        .iter()
        .zip(&names.children)
        .map(|(f, n)| record(f, n))
        .collect();
    Arc::new(Schema::new_with_metadata(fields, schema.metadata().clone()))
}

/// The file's own names: one statement, `parquet_schema`, drained in full inside [`cancellable`]
/// (unlike `read_kv_metadata` and `probe_schema`, it is bound to the open's cancel token) and
/// rebuilt in pre-order by `num_children`. The first row is the writer's root, which is not a
/// column. Rows that do not form exactly one tree are refused.
fn read_file_names(conn: &Connection, path: &str, cancel: &CancelToken) -> Result<NameNode> {
    type SchemaRow = (
        String,
        Option<i64>,
        Option<String>,
        Option<i64>,
        Option<i64>,
        Option<String>,
    );
    let rows: Vec<SchemaRow> = cancellable(conn, cancel, |conn| {
        let mut stmt = conn
            .prepare("SELECT name, num_children, converted_type, precision, scale, logical_type FROM parquet_schema(?)")
            .map_err(|e| EngineError::Source(format!("prepare parquet schema: {e}")))?;
        let rows: Vec<SchemaRow> = stmt
            .query_map([duckdb_literal_path(path)], |row| {
                Ok((
                    row.get(0)?,
                    row.get(1)?,
                    row.get(2)?,
                    row.get(3)?,
                    row.get(4)?,
                    row.get(5)?,
                ))
            })
            .map_err(|e| EngineError::Source(format!("read parquet schema: {e}")))?
            .collect::<std::result::Result<Vec<_>, _>>()
            .map_err(|e| EngineError::Source(format!("parquet schema row: {e}")))?;
        Ok(rows)
    })?;
    let not_a_tree = || EngineError::InternalInconsistency {
        detail: "the rows of parquet_schema do not form one schema tree; which column each name \
                 reads could not be decided"
            .into(),
    };
    let mut open: Vec<(NameNode, i64)> = Vec::new();
    let mut root = None;
    for (name, count, converted, precision, scale, logical) in rows {
        let declared_decimal =
            declared_wide_decimal(converted.as_deref(), precision, scale, logical.as_deref());
        let left = count.unwrap_or(0);
        if root.is_some() || left < 0 {
            return Err(not_a_tree());
        }
        open.push((
            NameNode {
                name,
                children: Vec::new(),
                declared_decimal,
            },
            left,
        ));
        while open.last().is_some_and(|(_, left)| *left == 0) {
            let (node, _) = open.pop().ok_or_else(not_a_tree)?;
            match open.last_mut() {
                Some((parent, left)) => {
                    parent.children.push(node);
                    *left -= 1;
                }
                None => root = Some(node),
            }
        }
    }
    if open.is_empty() {
        root.ok_or_else(not_a_tree)
    } else {
        Err(not_a_tree())
    }
}

/// For each top-level column, by position, the file's own name where it differs byte for byte
/// from the name the resident schema shows it under, else `None`; an empty name is `Some("")`.
/// Run after [`check_names_align`], which has matched the counts, so every column is paired.
/// Never a lookup by name: a shown name may be another column's name in the file.
fn names_in_file(file: &NameNode, schema: &SchemaRef) -> Vec<Option<String>> {
    file.children
        .iter()
        .zip(schema.fields().iter())
        .map(|(own, shown)| (own.name != *shown.name()).then(|| own.name.clone()))
        .collect()
}

/// The file's n columns are the n resident fields, no more and no fewer. The engine reads only a
/// file's own columns, so a count that differs has no cause the engine knows of; the open is
/// refused: more resident fields would show a column the file does not hold, and fewer would leave
/// undecided which column each name reads.
fn check_names_align(file: &NameNode, schema: &SchemaRef) -> Result<()> {
    let (n, m) = (file.children.len(), schema.fields().len());
    if m != n {
        return Err(EngineError::InternalInconsistency {
            detail: format!(
                "the file's footer lists {n} top-level column(s) but the schema probe reported \
                 {m}; which column each name reads could not be decided"
            ),
        });
    }
    Ok(())
}

/// The nodes whose name matches `name` ignoring ASCII case: a byte-equal name is one of them, and
/// two byte-equal nodes are two. The one counting site of clause (a).
fn case_matches(nodes: &[NameNode], name: &str) -> Vec<usize> {
    nodes
        .iter()
        .enumerate()
        .filter(|(_, n)| n.name.eq_ignore_ascii_case(name))
        .map(|(i, _)| i)
        .collect()
}

/// Rendered names, each in backticks.
fn ticked(names: &[String]) -> String {
    names
        .iter()
        .map(|n| format!("`{n}`"))
        .collect::<Vec<_>>()
        .join(", ")
}

/// The file's own spelling of its first top-level column named `file_row_number` in any ASCII letter
/// case, or `None`. Judged on the file's own names before any renaming, at the top level only: a
/// name inside a struct is not a column DuckDB binds for a read of that name.
fn own_row_number_column(file: &NameNode) -> Option<&str> {
    case_matches(&file.children, identity::FILE_ROW_NUMBER_COLUMN)
        .first()
        .map(|&i| file.children[i].name.as_str())
}

/// The one builder of the refusal of a file whose own column takes the place of the row number:
/// `own` is the file's own spelling, `candidates` the list the open reports.
fn row_position_not_readable(own: &str, candidates: Vec<String>) -> EngineError {
    EngineError::IdentityUnusable {
        column: own.to_string(),
        detail: format!("the file holds a column of its own named `{own}`, and a read of `file_row_number` returns that column in place of the row position, so the file cannot be identified by row position"),
        candidate_columns: candidates,
        identity_source: IdSource::SessionOrdinal.as_envelope_value(),
    }
}

/// The names the resident schema reads the file's top-level columns named exactly `name` under,
/// at the same positions (`check_names_align` has matched the counts), rendered visibly.
fn read_under(file: &NameNode, schema: &SchemaRef, name: &str) -> Vec<String> {
    file.children
        .iter()
        .enumerate()
        .filter(|(_, n)| n.name == name)
        .filter_map(|(j, _)| schema.fields().get(j))
        .map(|f| render_visible_escape(f.name()))
        .collect()
}

/// What a name the file holds, read under other names, is being used for.
enum HeldFor {
    Declared,
    SetAside,
}

/// A name the file holds that no column is read under: what it is read under instead.
fn held_but_read_under(held: &str, read: &[String], used: HeldFor) -> String {
    let declared = render_visible_escape(held);
    match (used, read) {
        (HeldFor::Declared, [read]) => format!("the file holds `{declared}`, but that column is read under the name `{read}`, so the declared name does not read it"),
        (HeldFor::Declared, _) => {
            let read = ticked(read);
            format!("the file holds `{declared}`, but those columns are read under the names {read}, so the declared name does not read them")
        }
        (HeldFor::SetAside, [read]) => format!("the file holds `id`, but that column is read under the name `{read}`, so there is no column read as `id` to set aside"),
        (HeldFor::SetAside, _) => {
            let read = ticked(read);
            format!("the file holds `id`, but those columns are read under the names {read}, so there is no column read as `id` to set aside")
        }
    }
}

/// A name path for a message.
fn joined(segments: &[&str]) -> String {
    render_visible_escape(&segments.join("."))
}

/// What [`field_path_exists`] found along one declared covering path. Paths are rendered.
enum PathWalk {
    /// The path resolves; `declared_decimal` is the leaf node's, where the file declares it a wide decimal.
    Resolves {
        declared_decimal: Option<(i64, i64)>,
    },
    /// A segment matches none of the file's names at its level.
    Absent,
    /// A segment matches more than one of the file's names (clause (a)).
    Ambiguous { matches: Vec<String> },
    /// A segment matches one file name, but the resident field at that position is read under a
    /// name that does not match it (clause (b)).
    Misbound {
        file_path: String,
        resident_path: String,
    },
    /// A struct's field count differs between the file and the resident schema.
    Inconsistent {
        file_path: String,
        file_count: usize,
        resident_count: usize,
    },
}

/// The one decision on whether a declared covering is usable (the covering-names-missing-column
/// form, §2a; the covering-case form, §2.4), taken once at open, from the declared paths, the
/// resident schema and the file's name tree alone. **It takes no `Connection` and issues no
/// statement.**
///
/// A U+0000 path is checked first, unchanged. Then the first ambiguous, misbound or inconsistent
/// walk, in path order, refuses the open even if another path is absent; else the first absent
/// path; else, only where no path is absent, the first of xmin, ymin, xmax and ymax whose leaf the
/// file declares as a decimal of precision above 38 (the wide-decimal form, §2.4).
fn judge_covering(
    covering: Option<&CoveringBbox>,
    schema: &SchemaRef,
    file: &NameNode,
) -> Result<Option<CoveringFinding>> {
    let Some(covering) = covering else {
        return Ok(None);
    };
    if let Some(reason) = covering_not_addressable_reason(covering) {
        return Ok(Some(CoveringFinding::NotAddressable { reason }));
    }
    let mut absent = None;
    let mut wide = None;
    for p in [
        &covering.xmin,
        &covering.ymin,
        &covering.xmax,
        &covering.ymax,
    ] {
        let declared = render_visible_escape(&p.0.join("."));
        match field_path_exists(file, schema, p) {
            PathWalk::Resolves { declared_decimal } => {
                if let (None, Some((precision, _))) = (&wide, declared_decimal) {
                    wide = Some(CoveringFinding::DeclaredWideDecimal {
                        path: p.0.join("."),
                        precision,
                    });
                }
            }
            PathWalk::Absent => {
                absent.get_or_insert_with(|| p.0.join("."));
            }
            PathWalk::Ambiguous { matches } => {
                return Err(EngineError::GeoMetadata(format!(
                    "the covering names `{declared}`, which matches more than one name in the \
                     file's schema when ASCII letter case is ignored: {}",
                    ticked(&matches)
                )));
            }
            PathWalk::Misbound {
                file_path,
                resident_path,
            } => {
                return Err(EngineError::GeoMetadata(format!(
                    "the covering names `{declared}`, which the file's schema holds as \
                     `{file_path}`, but that column is read under the name `{resident_path}`, so \
                     the declared name does not read it"
                )));
            }
            PathWalk::Inconsistent {
                file_path,
                file_count,
                resident_count,
            } => {
                return Err(EngineError::InternalInconsistency {
                    detail: format!(
                        "the file's footer lists {file_count} field(s) inside `{file_path}` but \
                         the schema probe reported {resident_count}; which field each name reads \
                         could not be decided"
                    ),
                });
            }
        }
    }
    Ok(absent.map(|path| CoveringFinding::Absent { path }).or(wide))
}

/// Walks one covering path through the file's names, aligned by position with the resident
/// fields.
///
/// Each segment is compared with **ASCII case-insensitive equality**, at the top level and at
/// every child: that is the rule the P0 showed the pinned DuckDB binder applying (the
/// covering-names-missing-column form, Amendment 1, item 4). The P0 showed a top-level name
/// differing by a non-ASCII letter's case not binding; a non-ASCII child name is outside what
/// this piece claims. It is DuckDB's rule, never a filesystem's or an OS's.
///
/// At each level: no file name matches (absent); more than one does (clause (a)); one does, but
/// the resident field there is read under a name that does not match (clause (b)); then, if a
/// segment follows, the resident field must be a struct with the file's field count.
fn field_path_exists(
    file: &NameNode,
    schema: &SchemaRef,
    path: &crate::geoparquet::FieldPath,
) -> PathWalk {
    let mut file_level: &[NameNode] = &file.children;
    let mut resident_level: &[FieldRef] = schema.fields();
    let mut leaf = None;
    let (mut file_path, mut resident_path): (Vec<&str>, Vec<&str>) = (Vec::new(), Vec::new());
    for (depth, segment) in path.0.iter().enumerate() {
        let j = match case_matches(file_level, segment).as_slice() {
            [] => return PathWalk::Absent,
            [j] => *j,
            many => {
                let matches = many
                    .iter()
                    .map(|&i| {
                        let mut at = file_path.clone();
                        at.push(&file_level[i].name);
                        joined(&at)
                    })
                    .collect();
                return PathWalk::Ambiguous { matches };
            }
        };
        let (node, field) = (&file_level[j], &resident_level[j]);
        file_path.push(&node.name);
        resident_path.push(field.name());
        if !field.name().eq_ignore_ascii_case(segment) {
            return PathWalk::Misbound {
                file_path: joined(&file_path),
                resident_path: joined(&resident_path),
            };
        }
        if depth + 1 == path.0.len() {
            leaf = node.declared_decimal;
            break;
        }
        let DataType::Struct(children) = field.data_type() else {
            return PathWalk::Absent;
        };
        if children.len() != node.children.len() {
            return PathWalk::Inconsistent {
                file_path: joined(&file_path),
                file_count: node.children.len(),
                resident_count: children.len(),
            };
        }
        file_level = &node.children;
        resident_level = children;
    }
    PathWalk::Resolves {
        declared_decimal: leaf,
    }
}

/// Run one open-path query bound to the caller's cancellation token.
///
/// **The same shape `admit_identity` already uses**, applied to the reads the sanity check issues
/// (`docs/01` principle 7): attach the connection's interrupt handle before the statement runs,
/// detach after it, and report a token that was cancelled as `Cancelled` rather than returning a
/// value read from an interrupted query. Nothing about what runs changes when nothing cancels.
///
/// `run` goes through `CancelToken::execute_guarded`, so a cancel that landed between the attach and
/// DuckDB's own clear of its interrupt either refuses the read before it starts or is re-raised
/// while it runs.
fn cancellable<T>(
    conn: &Connection,
    cancel: &CancelToken,
    run: impl FnOnce(&Connection) -> Result<T>,
) -> Result<T> {
    cancel.attach(Arc::clone(&conn.interrupt_handle()))?;
    let outcome = cancel.execute_guarded(|| run(conn)).into_result();
    cancel.detach();
    if cancel.is_cancelled() {
        return Err(EngineError::Cancelled);
    }
    outcome
}

/// The first row group's row count, out of the footer this open has already read — the unit R-S1
/// and §13 B give the `sample` level.
///
/// `None` where the footer carries no row count for row group 0 (an empty file, or a rendering this
/// query cannot read one from); the caller then bounds the read by the declared ceiling alone and
/// records that it did.
fn first_row_group_rows(
    conn: &Connection,
    path: &str,
    cancel: &CancelToken,
) -> Result<Option<usize>> {
    cancellable(conn, cancel, |conn| {
        let mut stmt = conn
            .prepare(
                "SELECT row_group_num_rows FROM parquet_metadata(?) WHERE row_group_id = 0 LIMIT 1",
            )
            .map_err(|e| EngineError::Source(format!("prepare row group metadata: {e}")))?;
        let mut rows = stmt
            .query([duckdb_literal_path(path)])
            .map_err(|e| EngineError::Source(format!("read row group metadata: {e}")))?;
        let Some(row) = rows
            .next()
            .map_err(|e| EngineError::Source(format!("row group metadata row: {e}")))?
        else {
            return Ok(None);
        };
        let count: Option<i64> = row
            .get(0)
            .map_err(|e| EngineError::Source(format!("row group row count: {e}")))?;
        Ok(count.and_then(|n| usize::try_from(n).ok()))
    })
}

/// The covering bbox columns' Parquet statistics, out of the footer — `None` when the file carries
/// none for them, which is what sends R-S1 on to its next level.
fn covering_statistics(
    conn: &Connection,
    path: &str,
    covering: &CoveringBbox,
    cancel: &CancelToken,
) -> Result<Option<[f64; 4]>> {
    let rows: Vec<(String, Option<String>, Option<String>)> = cancellable(conn, cancel, |conn| {
        let mut stmt = conn
            .prepare(
                "SELECT path_in_schema, stats_min_value, stats_max_value FROM parquet_metadata(?)",
            )
            .map_err(|e| EngineError::Source(format!("prepare parquet metadata: {e}")))?;
        stmt.query_map([duckdb_literal_path(path)], |row| {
            Ok((
                row.get::<_, String>(0)?,
                row.get::<_, Option<String>>(1)?,
                row.get::<_, Option<String>>(2)?,
            ))
        })
        .map_err(|e| EngineError::Source(format!("read parquet metadata: {e}")))?
        .collect::<std::result::Result<Vec<_>, _>>()
        .map_err(|e| EngineError::Source(format!("parquet metadata row: {e}")))
    })?;

    // **How a nested path is spelled is DuckDB's own rendering, not a contract.** This build joins
    // a struct child's path with `", "`; another may join it with `.`. Both are normalized to the
    // same segment spelling before comparison, and a path this cannot match simply does not supply
    // a `metadata` level — R-S1 then falls to `sample`, which is a level recorded honestly rather
    // than a claim made from a path nothing read.
    let normalize = |s: &str| s.replace(',', ".").replace(' ', "");
    let extreme = |wanted: &crate::geoparquet::FieldPath, take_max: bool| -> Option<f64> {
        let key = wanted.0.join(".");
        let mut out: Option<f64> = None;
        for (name, lo, hi) in &rows {
            if normalize(name) != key {
                continue;
            }
            let text = if take_max { hi.as_ref() } else { lo.as_ref() };
            let v: f64 = text?.parse().ok()?;
            out = Some(match (out, take_max) {
                (Some(prev), true) => prev.max(v),
                (Some(prev), false) => prev.min(v),
                (None, _) => v,
            });
        }
        out
    };

    match (
        extreme(&covering.xmin, false),
        extreme(&covering.ymin, false),
        extreme(&covering.xmax, true),
        extreme(&covering.ymax, true),
    ) {
        (Some(xmin), Some(ymin), Some(xmax), Some(ymax)) => Ok(Some([xmin, ymin, xmax, ymax])),
        _ => Ok(None),
    }
}

/// The `sample` level's read: the covering bbox columns, bounded to `limit` rows, and no other
/// column named anywhere in the statement. Never the WKB.
///
/// `limit` is the caller's — the first row group's row count, capped at
/// [`crate::geoparquet::SANITY_SAMPLE_MAX_ROWS`] (R-S1; §13 B). This function does not choose it,
/// so the bound the record names and the bound the statement carries are one value.
fn covering_sample(
    conn: &Connection,
    path: &str,
    covering: &CoveringBbox,
    limit: usize,
    cancel: &CancelToken,
) -> Result<Option<[f64; 4]>> {
    let sql = format!(
        "SELECT min(x0), min(y0), max(x1), max(y1) FROM (SELECT {xmin} AS x0, {ymin} AS y0, \
         {xmax} AS x1, {ymax} AS y1 FROM {src} LIMIT {n})",
        xmin = covering.xmin.to_sql(),
        ymin = covering.ymin.to_sql(),
        xmax = covering.xmax.to_sql(),
        ymax = covering.ymax.to_sql(),
        src = read_parquet_file_only(&format!(
            "'{}'",
            duckdb_literal_path(path).replace('\'', "''")
        )),
        n = limit,
    );
    cancellable(conn, cancel, |conn| {
        let mut stmt = conn
            .prepare(&sql)
            .map_err(|e| EngineError::Query(format!("prepare covering sample: {e}")))?;
        let mut rows = stmt
            .query([])
            .map_err(|e| EngineError::Query(format!("covering sample: {e}")))?;
        let Some(row) = rows
            .next()
            .map_err(|e| EngineError::Query(format!("covering sample: {e}")))?
        else {
            return Ok(None);
        };
        let value = |i: usize| -> Result<Option<f64>> {
            row.get::<_, Option<f64>>(i)
                .map_err(|e| EngineError::Query(format!("covering sample value: {e}")))
        };
        match (value(0)?, value(1)?, value(2)?, value(3)?) {
            (Some(xmin), Some(ymin), Some(xmax), Some(ymax)) => Ok(Some([xmin, ymin, xmax, ymax])),
            _ => Ok(None),
        }
    })
}

/// Whether this source is **partitioned** — more than one file — and why, or `None`.
///
/// **Structural and narrow, and it reads no file.** It asks the filesystem nothing but stats:
/// whether the path is a directory and, when the text holds `[`, `]`, `{` or `}` and neither `*`
/// nor `?`, whether it is a file. In this order:
///
/// 1. A directory is refused.
/// 2. A path text holding `*` or `?` (after the Windows extended-length prefix is set aside) is
///    refused, whatever is on disk.
/// 3. A path text holding `[`, `]`, `{` or `}` is refused if no file is at that path.
/// 4. A path text holding one of those four characters, with an existing file at that path, is
///    `None`: it is one file and the open goes on.
/// 5. Any other path is `None`. A missing path, or a path that is not parquet, keeps the refusal it
///    already had (`EngineError::Source`), because calling a typo a partition set would be this
///    engine inventing a diagnosis (`docs/01` principle 8).
///
/// The refusals of steps 1 to 3 are one variant, and the detail of each is the text it had before
/// step 4 existed.
///
/// **What step 0 observed, and the route each class takes** (the form's Amendment 1,
/// `governance/forms/engine/SINGLE-FILE-BRACKET-NAME-REFUSED-AS-PARTITIONED-PREREGISTRATION.md`;
/// DuckDB 1.5.5 in `duckdb` 1.10505.0, on Windows, with the build of record's compiler). Given a
/// file name holding a well-formed `[`…`]` pair, with a file beside it whose name the pair matches
/// (as in every pair case step 0 ran), DuckDB's `glob`, `read_parquet` and its footer-metadata
/// functions read that other file and never the file itself; given a lone `[` or a lone `]` they
/// read the file. Given `{` and `}`, `{a,b}` among them, they read the file and none of its decoys;
/// with `zones{a,b}.parquet` absent, the one brace case step 0 ran that way, they read no file at
/// all.
/// - `[` and `]` therefore take the **escaped** route: [`duckdb_literal_path`] rewrites them at
///   every DuckDB file-reading call outside the fixture-only `layout.rs`, and step 0 observed the
///   rewritten form read the file when it was present and no file when it was absent.
/// - `{` and `}` take the **raw** route: the path reaches DuckDB as it is written.
///
/// **Not claimed.** What is read if the file is removed between this stat and the DuckDB call, for
/// either route; it needs timing inside one request and step 0 observed the file absent from the
/// start, not removed in between. And, not observed: on Linux, a bracket in the first component of
/// an absolute path; on Windows, a path whose letter case differs from the directory listing's in a
/// component that holds a bracket. Only Windows was run in step 0.
///
/// **It is not a file-list or packing contract** (A5). It decides one thing: whether R-I4's named
/// refusal is the honest answer instead of "not a readable file". Nothing here enumerates parts,
/// orders them, or attaches meaning to their names.
fn partitioned_source_detail(path: &Path) -> Option<String> {
    if path.is_dir() {
        return Some(format!("{} is a directory", path.display()));
    }
    let text = path.to_str()?;
    // **Windows' extended-length prefix is not a glob.** `\\?\C:\...` and `\\?\UNC\...` are the
    // canonical forms `std::fs::canonicalize` returns on this platform, and they carry a literal
    // `?` — scanning the raw string made every canonicalized path look like a pattern. Stripped
    // first, so the scan below sees the path and not its prefix.
    let scanned = text
        .strip_prefix(r"\\?\UNC\")
        .or_else(|| text.strip_prefix(r"\\?\"))
        .unwrap_or(text);
    // **`*` and `?` are decided by the text alone** (step 2): they are refused whatever is on disk,
    // so a file whose own name holds one is still refused. `[`, `]`, `{` and `}` are the four the
    // text cannot settle, because a name holding them can be one file; for those, one stat decides
    // (steps 3 and 4), and an existing file goes on to the open. The list is scanned in this order,
    // so a text holding `*` or `?` along with a bracket or a brace is reported for the `*` or `?`.
    //
    // The same text is refused or admitted according to what is at the path, so a file appearing
    // later changes the answer; with no file at the path the refusal and its detail are the ones
    // this function gave for these four characters before the stat existed.
    const GLOB_METACHARACTERS: [char; 6] = ['*', '?', '[', ']', '{', '}'];
    if let Some(found) = GLOB_METACHARACTERS.iter().find(|c| scanned.contains(**c)) {
        if !matches!(found, '*' | '?') && path.is_file() {
            return None;
        }
        return Some(format!(
            "{text} carries the glob metacharacter `{found}`, so it names a pattern rather than one \
             file"
        ));
    }
    None
}

/// The path text as DuckDB's file-reading functions are handed it, so that a `[` or a `]` in a file
/// name is read as that character and not as part of a character class.
///
/// In one pass over the original text, `[` becomes `[[]` and `]` becomes `[]]`; every other
/// character, `{` and `}` included, is copied as it is (step 0 observed `{` and `}` read the file
/// raw; see [`partitioned_source_detail`]). The result is for DuckDB only: [`Dataset::path`] and
/// every consumer that is not DuckDB keep the raw path.
///
/// Applied, before any quote doubling, at the DuckDB calls in this file, in `stream.rs`
/// (`stream`), `index.rs` (`build_observed`) and `rowgroup.rs` (`read_metadata`). The calls in
/// `layout.rs` take their path text as they did and are not rewritten here.
pub(crate) fn duckdb_literal_path(path: &str) -> String {
    let mut out = String::with_capacity(path.len());
    for c in path.chars() {
        match c {
            '[' => out.push_str("[[]"),
            ']' => out.push_str("[]]"),
            other => out.push(other),
        }
    }
    out
}

/// The engine's one spelling of a read of a user's file: the file's own columns alone. A
/// `<name>=<value>` folder on the path adds no column and replaces no value
/// (`hive_partitioning = 0`, the integer: DuckDB v1.5.5 parses the literal `false` as a cast, which the admission property campaign's walk of the whole statement reports). `arg` is the path argument as the statement gives it: `?` when
/// the path is bound, or a quoted literal (from `duckdb_literal_path` in dataset.rs and index.rs; from layout.rs's own `sql_string` in layout.rs).
pub(crate) fn read_parquet_file_only(arg: &str) -> String {
    format!("read_parquet({arg}, hive_partitioning = 0)")
}

/// Admit the dataset's feature identity — **ADR-016 §3–§6**.
///
/// Refusal is the default: absent a declaration, the engine looks for its own `id` column and
/// refuses if it is not there. A declaration redirects identity to a named source column, and
/// **changes nothing else** — in particular it does not weaken any check.
///
/// The uniqueness scan is what turns "a column exists" into "an id identifies one feature", and it
/// runs for a **native** column too: ADR-016's Context records that the native column was
/// previously trusted without it, which is the gap this closes.
///
/// A declared column name is the one caller-supplied string that legitimately reaches SQL text
/// (as a doubled-quote-escaped identifier). What bounds it is **schema membership, not escaping
/// alone**: the name must first match a field in the file's own Arrow schema, refused typed
/// otherwise, before any SQL is composed — SKP-V0 §7.4's "never string-concatenated" discipline,
/// made explicit for the one site that interpolates an identifier at all (docs/09).
///
/// **Since Brief A P3 it has a third outcome**: where neither a native `id` column nor a
/// declaration yields an admissible identity on a single file, it admits on the **session tier**
/// (R-I3) instead of refusing — see that arm's own comment.
///
/// **`set_aside_file_id`** is the caller's choice (ADR-016 Amendment 3) to have a file whose own
/// `id` column cannot serve opened on the session tier. When it is set, and only then, this
/// function first refuses by name what the choice cannot be combined with (a declaration, then a
/// file with no `id` column), then runs the native path below unchanged, and admits on the session
/// tier only a refusal of the `id` column itself ([`set_aside_outcome`]).
///
/// **The session tier is refused where the file holds a column of its own named like the row
/// position.** A read of `file_row_number` returns that column and not the row position, so
/// where the file's own top level holds a column of that name in any ASCII letter case
/// ([`own_row_number_column`], judged on `file`, the file's own names before any renaming), the
/// no-field arm and a set-aside open refuse with [`row_position_not_readable`] instead of
/// admitting. The check compares names already in memory: it issues no statement and reads no
/// value. A declared column never reaches it, nor does a column read as `id`, usable or not, on
/// an open without the choice.
///
/// A declared name that the file holds but that no column is read under, and a set-aside of an
/// `id` the file holds but that no column is read under, are refused with the name or names the
/// file's column is read under, from the same two trees.
fn admit_identity(
    conn: &Connection,
    path: &str,
    schema: &SchemaRef,
    file: &NameNode,
    declared: Option<IdentityDeclaration>,
    set_aside_file_id: bool,
    cancel: &CancelToken,
) -> Result<DatasetIdentity> {
    if set_aside_file_id {
        // (a) Before any lookup or scan: a declared column beside the choice is two answers to
        // one question, and the engine picks neither.
        if declared.is_some() {
            return Err(EngineError::IdentitySetAsideRefused {
                detail: "setting aside the file's `id` column cannot be combined with a declared \
                         identity column"
                    .to_string(),
            });
        }
        // (b) The set-aside answers a refusal of the file's own `id`; a file with none has no
        // such refusal, and it opens on the session tier already when the choice is not made.
        if !schema.fields().iter().any(|f| f.name() == ID_COLUMN) {
            let read = read_under(file, schema, ID_COLUMN);
            let detail = if read.is_empty() {
                "the file has no column named `id` to set aside".to_string()
            } else {
                held_but_read_under(ID_COLUMN, &read, HeldFor::SetAside)
            };
            return Err(EngineError::IdentitySetAsideRefused { detail });
        }
        // (c) The native path, unchanged: the type check, then for an admitted type the
        // whole-column scan, cancellable.
        let native = admit_identity(conn, path, schema, file, None, false, cancel);
        return set_aside_outcome(schema, file, native);
    }
    let (source, column, skip) = match declared {
        Some(d) => {
            let col = d.column.clone();
            (
                IdSource::Mapped {
                    column: col.clone(),
                    by: d.by,
                    at: d.at,
                },
                col,
                d.skip_uniqueness_check,
            )
        }
        None => (IdSource::File, ID_COLUMN.to_string(), false),
    };

    let Some(field) = schema.fields().iter().find(|f| f.name() == &column) else {
        // **R-I3 — the session tier** (§2d; ADR-016 Amendment 1, item 1). This is
        // where `identity_unusable` used to be raised for a single-file keyless source. It is not
        // raised here any more: the dataset opens with identity = (dataset-session generation,
        // `file_row_number`).
        //
        // **Nothing is read to reach it.** No whole-file read, no content hash, no uniqueness scan
        // (boundary 6) — this arm returns without issuing a statement, which is the structural form
        // of the claim G-A1 (P5) asserts on read accounting.
        //
        // A *declared* mapping naming a column the file does not carry still refuses: the caller
        // named something specific and got it wrong, and silently demoting that to the session tier
        // would answer a different question than the one asked (ADR-016 §3, declared never
        // inferred).
        if matches!(source, IdSource::Mapped { .. }) {
            // A name the file holds but that no column is read under (`Key` declared where the
            // file's own `key` and `Key` are read as `key` and `Key_1`): the file does hold it.
            let read = read_under(file, schema, &column);
            let detail = if read.is_empty() {
                "the file has no such column".to_string()
            } else {
                held_but_read_under(&column, &read, HeldFor::Declared)
            };
            return Err(EngineError::IdentityUnusable {
                column: column.clone(),
                detail,
                candidate_columns: identity::candidate_identity_columns(schema),
                identity_source: source.as_envelope_value(),
            });
        }
        // **A file's own column named like the row position.** The session tier would identify a
        // feature by a read of `file_row_number`, and a read of that name returns the file's
        // column. Names only, no statement, no value (U1).
        if let Some(own) = own_row_number_column(file) {
            return Err(row_position_not_readable(
                own,
                identity::candidate_identity_columns(schema),
            ));
        }
        // The ADR-016 candidate list is still *reported* — on the envelope's record rather than in
        // a refusal — so an operator can still declare a mapping (R-I3's own sentence). It is
        // unranked and unpreselected, exactly as it is in the refusal.
        return Ok(DatasetIdentity::new_session_ordinal(
            identity::candidate_identity_columns(schema),
        ));
    };

    // **12.1(d)'s declared-identity row.** A resolved field whose bound name does not round-trip
    // (only possible here when the caller's own declared name is the full, not-addressable name
    // itself — a native lookup on the reserved `id` can never match one, since `id` carries no
    // U+0000) is refused before any SQL is composed, the same [`EngineError::IdentityUnusable`]
    // shape the "no such column" arm above already uses. Tests N-11 (declared) — N-9's native
    // session-tier arm above never reaches a not-addressable match, by construction.
    if let Some(fact) = not_addressable_for_field(field) {
        return Err(EngineError::IdentityUnusable {
            column: column.clone(),
            detail: fact.render(),
            candidate_columns: identity::candidate_identity_columns(schema),
            identity_source: source.as_envelope_value(),
        });
    }

    // §4's value-preserving test. A type needing a transform to reach u64 is refused outright.
    identity::admit_column_type(&column, field.data_type(), schema, &source)?;

    if skip {
        // Recorded, not hidden. A caller may take responsibility for uniqueness; it may not make
        // that invisible to the consumer downstream of it.
        return Ok(DatasetIdentity::new(
            source,
            IdUniqueness::DeclaredNotVerified,
            None,
            None,
        ));
    }

    // **One pass, four questions.** Row count, distinct count, the extreme values and the count of
    // non-null values come from a single scan because each extra pass over a 5 GB column is another
    // cold-open cost. `MIN` is here because a signed source column widens into u64 exactly only if
    // it holds no negative value — §4 admits the *type* and this refuses the *values*. `count(c)`
    // is here because `count(*)` counts every row while `count(DISTINCT c)`, `MIN` and `MAX` skip
    // nulls: `count(*)` and `count(c)` differ by the nulls, which are refused by name below.
    let sql = format!(
        "SELECT count(*), count(DISTINCT \"{c}\"), min(\"{c}\"), max(\"{c}\"), count(\"{c}\") \
         FROM {src}",
        c = column.replace('"', "\"\""),
        src = read_parquet_file_only(&format!(
            "'{}'",
            duckdb_literal_path(path).replace('\'', "''")
        ))
    );

    // **G-A1's structural claim, made assertable.** This is the one place `admit_identity` can
    // issue a whole-column read: the session-ordinal arm above (no native or mapped column) and the
    // `skip` arm above (a declared, explicitly-unverified mapping) both return before the guarded
    // scan below, so neither ever bumps the counter. Counting the call rather than its outcome is
    // deliberate — a scan that goes on to refuse (a duplicate, negative or null value) still read
    // the column, and the property under test is "a read happened", not "identity was admitted".
    // The increment is inside the guarded closure below, so a scan the guard refuses before it
    // starts is not counted.

    // Bound to the caller's token before the scan starts, so a cancel arriving mid-scan reaches
    // DuckDB's interrupt rather than waiting for a whole column to be read (principle 7).
    cancel.attach(std::sync::Arc::clone(&conn.interrupt_handle()))?;
    let scan = cancel
        .execute_guarded(|| {
            IDENTITY_VERIFICATION_SCANS.fetch_add(1, Ordering::SeqCst);
            run_identity_scan(conn, &sql)
        })
        .into_result();
    cancel.detach();
    if cancel.is_cancelled() {
        return Err(EngineError::Cancelled);
    }
    let (rows, distinct, min, max, present) = scan?;

    if let Some(m) = min {
        if m < 0 {
            return Err(EngineError::IdentityUnusable {
                column: column.clone(),
                detail: format!(
                    "holds a negative value ({m}); identity is carried as u64 and a negative \
                     source value cannot widen into it without changing the value"
                ),
                candidate_columns: identity::candidate_identity_columns(schema),
                identity_source: source.as_envelope_value(),
            });
        }
    }
    // **A null, refused by name** (after the negative check, before the repeat check). Without it a
    // null in an otherwise unique column would be refused below as a repeat, with a detail that is
    // false. The detail adds the repeat when the non-null values repeat too. With no null, `present`
    // equals `rows` and the repeat check below is reached unchanged.
    let nulls = rows - present;
    if nulls > 0 {
        let w1 = format!("the column is null in {nulls} of {rows} rows, so not every feature carries an identity");
        let detail = if distinct == present {
            w1
        } else {
            format!("{w1}; the other {present} rows carry only {distinct} distinct values, so at least two of those features share an identity")
        };
        return Err(EngineError::IdentityUnusable {
            column: column.clone(),
            detail,
            candidate_columns: identity::candidate_identity_columns(schema),
            identity_source: source.as_envelope_value(),
        });
    }
    if distinct != rows {
        return Err(EngineError::IdentityUnusable {
            column: column.clone(),
            detail: format!(
                "{rows} rows carry only {distinct} distinct values, so at least two features share \
                 an identity. ADR-010 rule 2 resolves a pick through this id, and a shared id \
                 returns a wrong-but-plausible feature with nothing raised"
            ),
            candidate_columns: identity::candidate_identity_columns(schema),
            identity_source: source.as_envelope_value(),
        });
    }

    Ok(DatasetIdentity::new(
        source,
        IdUniqueness::VerifiedAtOpenFullFile,
        Some(rows),
        max.and_then(|m| u64::try_from(m).ok()),
    ))
}

/// What a set-aside open does with the native path's answer — arms (d) and (e) of
/// [`admit_identity`]'s `set_aside_file_id` branch, and **its one product caller**.
///
/// - **(d)** A refusal of the `id` column itself ([`EngineError::IdentityUnusable`]) is the
///   case the choice exists for: the dataset opens on the session tier. Its candidate list is the
///   one a file with no `id` column carries, so the column just set aside is not among them: an
///   integer `id` refused for its values would otherwise be offered back (`candidate_identity_columns`
///   keeps every integer column). **Unless** the file holds a column of its own named like the
///   row position ([`own_row_number_column`]): the open is then refused by
///   [`row_position_not_readable`], with the same candidate list, last of the refusals.
/// - **(e)** A native identity means the column serves. The choice is refused by name and nothing
///   opens.
/// - Any other error passes through unchanged: `Cancelled` and `Query` say nothing about the column.
fn set_aside_outcome(
    schema: &SchemaRef,
    file: &NameNode,
    native: Result<DatasetIdentity>,
) -> Result<DatasetIdentity> {
    match native {
        Err(EngineError::IdentityUnusable { .. }) => {
            let candidates: Vec<String> = identity::candidate_identity_columns(schema)
                .into_iter()
                .filter(|c| c != ID_COLUMN)
                .collect();
            // The same refusal a file with no `id` meets on the session tier: where the file holds
            // a column of its own named like the row position, the choice does not open it.
            if let Some(own) = own_row_number_column(file) {
                return Err(row_position_not_readable(own, candidates));
            }
            Ok(DatasetIdentity::new_session_ordinal_set_aside(candidates))
        }
        Ok(_) => Err(EngineError::IdentitySetAsideRefused {
            detail: "the file's own `id` column serves as its identity, so it cannot be set aside"
                .to_string(),
        }),
        Err(other) => Err(other),
    }
}

fn run_identity_scan(
    conn: &Connection,
    sql: &str,
) -> Result<(u64, u64, Option<i128>, Option<i128>, u64)> {
    let mut stmt = conn
        .prepare(sql)
        .map_err(|e| EngineError::Query(format!("identity scan prepare: {e}")))?;
    #[cfg(test)]
    crate::cancel::test_support::run_scan_hook();
    let mut rows = stmt
        .query([])
        .map_err(|e| EngineError::Query(format!("identity scan: {e}")))?;
    let row = rows
        .next()
        .map_err(|e| EngineError::Query(format!("identity scan: {e}")))?
        .ok_or_else(|| EngineError::Query("identity scan returned no row".into()))?;
    let count: i64 = row
        .get(0)
        .map_err(|e| EngineError::Query(format!("count: {e}")))?;
    let distinct: i64 = row
        .get(1)
        .map_err(|e| EngineError::Query(format!("distinct: {e}")))?;
    let present: i64 = row
        .get(4)
        .map_err(|e| EngineError::Query(format!("present: {e}")))?;
    // **NULL and "did not convert" are different answers and must not share a branch.**
    //
    // `Option<i64>` distinguishes them: MIN/MAX are NULL for an empty file, which is zero features
    // and not an error. Swallowing the error with `.ok()` instead meant that a UBIGINT column whose
    // max exceeds `i64::MAX` — precisely the values ADR-016 §7's width contract exists to flag —
    // read as `None`, so `id_js_exact` was omitted from an envelope that still claimed
    // `verified-at-open-full-file`. The consumer was told "verified, width unknown" about a file
    // provably not JS-exact. Unsigned is tried first for that reason.
    let (min, max) = match (row.get::<_, Option<u64>>(2), row.get::<_, Option<u64>>(3)) {
        (Ok(lo), Ok(hi)) => (lo.map(|v| v as i128), hi.map(|v| v as i128)),
        _ => {
            let lo: Option<i64> = row
                .get(2)
                .map_err(|e| EngineError::Query(format!("identity min: {e}")))?;
            let hi: Option<i64> = row
                .get(3)
                .map_err(|e| EngineError::Query(format!("identity max: {e}")))?;
            (lo.map(i128::from), hi.map(i128::from))
        }
    };
    Ok((count as u64, distinct as u64, min, max, present as u64))
}

/// The geometry column, checked at open so a stream cannot fail halfway for a reason that was
/// knowable up front, **judged against the file's own names** (the covering-case form, §2.3).
///
/// In this order: (1) a `geo.primary_column` that matches more than one of the file's top-level
/// names ignoring ASCII case, a byte-equal one included, is refused as
/// [`EngineError::GeoMetadata`] (clause (a)); (2) one that matches no name byte for byte keeps the
/// existing [`EngineError::Source`] refusal, so a name spelled like a name DuckDB generated is
/// refused too; (3) one whose resident field, at the file column's position, is read under another
/// name is refused as `GeoMetadata`; (4) the U+0000 and type checks run on that resident field.
///
/// **12.1(d)'s geometry row.** `schema` already carries DESCRIBE's own bound name at this position
/// (`probe_schema`), so a declared name that does not round-trip is found here exactly as it is
/// declared — and is refused as [`EngineError::GeoMetadata`], naming the U+0000 fact, never as
/// "the file does not contain" (which is false: the file does contain it, under a name nothing can
/// address). Test N-8.
fn check_geometry_column(schema: &SchemaRef, file: &NameNode, geometry_column: &str) -> Result<()> {
    let declared = render_visible_escape(geometry_column);
    let matches = case_matches(&file.children, geometry_column);
    if matches.len() > 1 {
        let names: Vec<String> = matches
            .iter()
            .map(|&i| render_visible_escape(&file.children[i].name))
            .collect();
        return Err(EngineError::GeoMetadata(format!(
            "`geo.primary_column` names `{declared}`, which matches more than one name in the \
             file's schema when ASCII letter case is ignored: {}",
            ticked(&names)
        )));
    }
    let j = file
        .children
        .iter()
        .position(|n| n.name == geometry_column)
        .ok_or_else(|| {
            EngineError::Source(format!(
                "`geo.primary_column` names `{}`, which the file does not contain",
                render_visible_escape(geometry_column)
            ))
        })?;
    let geom = &schema.fields()[j];
    if geom.name() != geometry_column {
        return Err(EngineError::GeoMetadata(format!(
            "`geo.primary_column` names `{declared}`, which the file contains, but that column is \
             read under the name `{}`, so the declared name does not read it",
            render_visible_escape(geom.name())
        )));
    }
    if let Some(fact) = not_addressable_for_field(geom) {
        return Err(EngineError::GeoMetadata(format!(
            "`geo.primary_column` names the geometry column, but {}",
            fact.render()
        )));
    }
    if !matches!(
        geom.data_type(),
        DataType::Binary | DataType::LargeBinary | DataType::BinaryView
    ) {
        return Err(EngineError::Source(format!(
            "geometry column `{geometry_column}` is {}; WKB must be a binary column",
            geom.data_type()
        )));
    }
    Ok(())
}

/// A leased DuckDB connection for one stream, with its interrupt handle already bound to `cancel`.
///
/// **The lease is taken here — on the caller's thread — rather than inside the producer thread**,
/// so the handle is bound before `stream_with_cancel` returns and before the producer starts. A
/// cancel that completed before the bind cannot interrupt this stream's connection, which is not
/// yet bound: `attach` sees its flag and interrupts the idle connection, which DuckDB does not
/// latch (`cancel.rs`), and what stops the stream is the producer's flag check before prepare
/// (`produce`), which ends it `Cancelled` before any statement runs. A cancel whose call overlaps
/// the bind is either seen by `attach` in the same way or reaches the bound handle, as a cancel
/// arriving after the bind does. The configuration statement no longer runs here at all: it ran
/// once when this physical connection was created, which is the whole of what this cut removes from
/// the query's critical path.
///
/// If the attach fails the lease is dropped rather than returned: a connection whose cancellation
/// binding did not take is one this engine has established nothing about.
pub(crate) fn lease_for_stream(
    dataset: &Dataset,
    cancel: &crate::cancel::CancelToken,
) -> Result<Lease> {
    let lease = dataset.pool.acquire(LeaseClass::Stream)?;
    cancel.attach(Arc::clone(&lease.connection().interrupt_handle()))?;
    Ok(lease)
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::sync::atomic::AtomicBool;

    /// RECORDED MUTATION (observed at `2ccac3d1a8b3def9fa16c861d71623ab2ad1e200`): `cancellable`
    /// calls `run(conn)` outside the guard. Observed outcome: this test fails by name at its
    /// `matches!(inside, Ok(true))` assertion, with `Ok(false)`.
    #[test]
    fn a_cancellable_open_read_runs_inside_the_execute_window() {
        let conn = Connection::open_in_memory().unwrap();
        let cancel = CancelToken::new();
        let inside = cancellable(&conn, &cancel, |_| Ok(cancel.is_executing()));
        assert!(
            matches!(inside, Ok(true)),
            "the open read must run inside the execute window: {inside:?}"
        );
    }

    /// RECORDED MUTATION M-1 (observed at `fe486c64b5ab2daa5e2226ad11374ce57f1b6031`, three runs):
    /// `run_identity_scan` called outside the guard in `admit_identity`. Observed outcome: this
    /// test fails at its first assertion (`saw_window`) each time, with "the identity scan never
    /// ran inside the execute window: Err(Cancelled)", because the scan never ran inside the
    /// execute window.
    #[test]
    fn a_cancel_inside_the_identity_scans_execute_window_ends_the_admission_cancelled() {
        let file = std::env::temp_dir().join(format!(
            "spatial-engine-ecbs-identity-{}.parquet",
            std::process::id()
        ));
        let path = file.to_str().unwrap();
        let conn = Connection::open_in_memory().unwrap();
        conn.execute_batch(&format!(
            "COPY (SELECT i::UBIGINT AS id FROM range(0, 4000000) t(i)) TO '{}' (FORMAT PARQUET)",
            path.replace('\'', "''")
        ))
        .unwrap();
        let schema: SchemaRef =
            Arc::new(Schema::new(vec![Field::new("id", DataType::UInt64, false)]));

        let cancel = CancelToken::new();
        // The hook runs on this thread, inside the scan, between its prepare and its query: it reads
        // the window and cancels there, so nothing depends on a second thread looking in time.
        let saw_window = Arc::new(AtomicBool::new(false));
        crate::cancel::test_support::install_scan_hook({
            let (token, saw_window) = (cancel.clone(), Arc::clone(&saw_window));
            move || {
                saw_window.store(token.is_executing(), Ordering::SeqCst);
                token.cancel();
            }
        });
        let names = NameNode {
            name: "schema".to_string(),
            children: vec![NameNode {
                name: "id".to_string(),
                children: Vec::new(),
                declared_decimal: None,
            }],
            declared_decimal: None,
        };
        let admitted = admit_identity(&conn, path, &schema, &names, None, false, &cancel);
        let saw_window = saw_window.load(Ordering::SeqCst);
        let _ = std::fs::remove_file(&file);

        assert!(
            saw_window,
            "the identity scan never ran inside the execute window: {admitted:?}"
        );
        assert!(
            matches!(admitted, Err(EngineError::Cancelled)),
            "a cancel inside the scan must end the admission Cancelled: {admitted:?}"
        );
    }

    /// The last path component of every file DuckDB's `glob` lists for `pattern`, sorted.
    fn names_listed_by_glob(conn: &Connection, pattern: &str) -> Vec<String> {
        let mut stmt = conn
            .prepare("SELECT file FROM glob(?)")
            .expect("prepare glob");
        let mut names: Vec<String> = stmt
            .query_map([pattern], |row| row.get::<_, String>(0))
            .expect("glob")
            .map(|listed| {
                let listed = listed.expect("a glob row");
                listed
                    .rsplit(['/', '\\'])
                    .next()
                    .expect("a listed path has a last component")
                    .to_string()
            })
            .collect();
        names.sort();
        names
    }

    /// The last path component and row count of every file `read_parquet` reads for `pattern`, or
    /// the error's text when the statement fails (step 0 observed `read_parquet` fail when it reads
    /// no file).
    fn files_read(
        conn: &Connection,
        pattern: &str,
    ) -> std::result::Result<Vec<(String, i64)>, String> {
        let mut stmt = conn
            .prepare(
                "SELECT filename, count(*) FROM read_parquet(?, filename=true) \
                 GROUP BY filename ORDER BY filename",
            )
            .map_err(|e| e.to_string())?;
        let rows = stmt
            .query_map([pattern], |row| {
                Ok((row.get::<_, String>(0)?, row.get::<_, i64>(1)?))
            })
            .map_err(|e| e.to_string())?
            .collect::<std::result::Result<Vec<_>, _>>()
            .map_err(|e| e.to_string())?;
        Ok(rows
            .into_iter()
            .map(|(file, n)| {
                let name = file.rsplit(['/', '\\']).next().unwrap_or(&file).to_string();
                (name, n)
            })
            .collect())
    }

    /// [`duckdb_literal_path`]'s output, handed to DuckDB's `glob` and `read_parquet` on a
    /// configured connection, matches the literal file when it is present and no file when it is
    /// not. A decoy, `zones1.parquet`, sits beside every row. The rows, in order: a bracket pair
    /// with the literal absent and the decoy present, the same pair with the literal present, a
    /// lone `[` and a lone `]`, each present. For the absent
    /// row, `read_parquet`'s error is compared with the one DuckDB gives for a plain absent path in
    /// the same directory, observed in the test and not written here, with the path text replaced.
    ///
    /// RECORDED MUTATION (observed at `4f0d50cee15f0e48abd582053677b55f62af077d`):
    /// `duckdb_literal_path` returning its input unchanged. Observed outcome: this test fails by
    /// name at the absent-pair row, where `glob` lists the decoy. A second, it leaving `[`
    /// unescaped and rewriting only `]`: this test fails by name at the present-pair row, where
    /// `glob` lists nothing. Dropping `]` instead was not run: the form's Amendment 1 (b) records
    /// it as an equivalent mutant on this DuckDB, a reading of DuckDB's source and not an
    /// observation.
    #[test]
    fn the_reader_path_matches_only_the_literal_file_and_nothing_once_it_is_gone() {
        use crate::fixture::{configured_connection, write_geoparquet, FixtureSpec};

        const LITERAL_ROWS: usize = 20;
        const DECOY_ROWS: usize = 7;
        // (row, literal name, whether the literal is written). The decoy `zones1.parquet` is
        // written beside every row.
        let rows = [
            ("a bracket pair, literal absent", "zones[1].parquet", false),
            ("a bracket pair, literal present", "zones[1].parquet", true),
            (
                "a lone opening bracket, literal present",
                "zones[.parquet",
                true,
            ),
            (
                "a lone closing bracket, literal present",
                "zones].parquet",
                true,
            ),
        ];
        let root = Path::new(env!("CARGO_MANIFEST_DIR"))
            .parent()
            .expect("the engine crate sits in the workspace")
            .join("target/fixtures/reader-path-literal");
        let conn = configured_connection().expect("configured connection");

        for (i, (row, literal_name, literal_present)) in rows.iter().enumerate() {
            let dir = root.join(format!("row-{i}"));
            let _ = std::fs::remove_dir_all(&dir);
            std::fs::create_dir_all(&dir).expect("fixture directory");
            let spec = |features| FixtureSpec {
                features,
                avg_vertices: 12,
                ..Default::default()
            };
            write_geoparquet(dir.join("zones1.parquet"), &spec(DECOY_ROWS)).expect("decoy");
            if *literal_present {
                write_geoparquet(dir.join(literal_name), &spec(LITERAL_ROWS)).expect("literal");
            }

            let literal_text = dir.join(literal_name).to_str().unwrap().to_string();
            let escaped = duckdb_literal_path(&literal_text);
            let listed = names_listed_by_glob(&conn, &escaped);
            let read = files_read(&conn, &escaped);

            if *literal_present {
                assert_eq!(
                    listed,
                    vec![literal_name.to_string()],
                    "{row}: glob lists only the literal file"
                );
                assert_eq!(
                    read,
                    Ok(vec![(literal_name.to_string(), LITERAL_ROWS as i64)]),
                    "{row}: read_parquet reads only the literal file"
                );
            } else {
                assert!(
                    listed.is_empty(),
                    "{row}: glob lists no file once the literal is gone, got {listed:?}"
                );
                // DuckDB's own error for a path that matches nothing, observed from DuckDB on a
                // plain absent path in the same directory, with the path text swapped out.
                let absent = dir.join("absent.parquet").to_str().unwrap().to_string();
                let expected = files_read(&conn, &absent)
                    .expect_err("a plain absent path is an error")
                    .replace(&absent, "<path>");
                let got = read
                    .expect_err(&format!("{row}: read_parquet reads no file"))
                    .replace(&escaped, "<path>");
                assert_eq!(got, expected, "{row}: the error is DuckDB's no-match error");
            }
        }
    }

    /// **U1.** The refusal of a file's own row-number column reads names alone: `admit_identity` is
    /// given the file's name tree and a path that does not exist, and ends `IdentityUnusable`; a
    /// statement would have ended `Query`.
    ///
    /// Mutation M15: `run_identity_scan` called before the check in the no-field arm, its statement
    /// five times `count(*)` from the open's path. Expected failure: this test fails with `Query`.
    ///
    /// RECORDED MUTATIONS, each applied alone to `968a198b85414e9aaf5acd50b6bdd0935f3ece9a`, this test run, the change reverted:
    /// M1 (the check deleted): fails with `Ok`, the session tier. M15: fails with `Query`, "No files found that match the pattern".
    #[test]
    fn the_row_number_refusal_issues_no_statement() {
        let conn = Connection::open_in_memory().unwrap();
        let schema: SchemaRef = Arc::new(Schema::new(vec![Field::new(
            "File_Row_Number",
            DataType::UInt64,
            false,
        )]));
        let file = NameNode {
            name: "schema".to_string(),
            children: vec![NameNode {
                name: "File_Row_Number".to_string(),
                children: Vec::new(),
                declared_decimal: None,
            }],
            declared_decimal: None,
        };
        let cancel = CancelToken::new();
        let missing = "D:/a-path-that-does-not-exist/none.parquet";
        let admitted = admit_identity(&conn, missing, &schema, &file, None, false, &cancel);
        assert!(
            matches!(
                &admitted,
                Err(EngineError::IdentityUnusable { column, .. }) if column == "File_Row_Number"
            ),
            "the refusal reads names alone: {admitted:?}"
        );
    }

    /// **A guard**: `set_aside_outcome`'s arm (d) admits a refusal of the `id` column and nothing
    /// else. `Cancelled` and `Query` say nothing about the column, so a cancelled re-scan ends
    /// `Cancelled` and an engine failure stays a failure; neither opens a dataset. It is green
    /// before the arm's guard exists as much as after, and its proof is its mutation: an arm (d)
    /// that admits on any `Err` turns it red. This is N-9 of the form's §4; its recorded mutation is M-9.
    #[test]
    fn a_set_aside_passes_cancelled_and_query_through_unchanged() {
        let schema: SchemaRef =
            std::sync::Arc::new(Schema::new(vec![Field::new("id", DataType::Utf8, false)]));

        let file = NameNode {
            name: "schema".to_string(),
            children: Vec::new(),
            declared_decimal: None,
        };
        let cancelled = set_aside_outcome(&schema, &file, Err(EngineError::Cancelled));
        assert!(
            matches!(cancelled, Err(EngineError::Cancelled)),
            "a cancel is not a refusal of the column: {cancelled:?}"
        );

        let failed = set_aside_outcome(
            &schema,
            &file,
            Err(EngineError::Query("scan failed".into())),
        );
        assert!(
            matches!(&failed, Err(EngineError::Query(m)) if m == "scan failed"),
            "an engine failure is not a refusal of the column: {failed:?}"
        );
    }

    /// T-ALIGN (open-path-hive-key-and-footer-column-alignment): the footer's column count and the
    /// schema probe's agree, or the open is refused, in both directions. Mutation M7 (`m != n`
    /// back to `m < n`): the `m = n + 1` row returns `Ok`.
    #[test]
    fn the_footer_and_the_schema_probe_must_agree_on_the_column_count() {
        fn node(n: usize) -> NameNode {
            let leaf = |i: usize| NameNode {
                name: format!("c{i}"),
                children: Vec::new(),
                declared_decimal: None,
            };
            NameNode {
                name: String::new(),
                children: (0..n).map(leaf).collect(),
                declared_decimal: None,
            }
        }
        fn schema(m: usize) -> SchemaRef {
            let fields: Vec<Field> = (0..m)
                .map(|i| Field::new(format!("c{i}"), DataType::Utf8, true))
                .collect();
            Arc::new(Schema::new(fields))
        }
        let n = 3;
        assert!(check_names_align(&node(n), &schema(n)).is_ok());
        for m in [n + 1, n - 1] {
            match check_names_align(&node(n), &schema(m)) {
                Err(EngineError::InternalInconsistency { detail }) => assert_eq!(
                    detail,
                    format!(
                        "the file's footer lists {n} top-level column(s) but the schema probe \
                         reported {m}; which column each name reads could not be decided"
                    )
                ),
                other => panic!("m = {m}: expected InternalInconsistency, got {other:?}"),
            }
        }
    }

    /// WU-1 (the wide-decimal form's section 4): the condition takes either declaration, and the logical one's values where both stand.
    #[test]
    fn the_condition_takes_either_declaration() {
        let logical = |s: i64, p: i64| format!("DecimalType(scale={s}, precision={p})");
        let converted = Some("DECIMAL");
        assert_eq!(
            declared_wide_decimal(converted, Some(39), Some(0), None),
            Some((39, 0))
        );
        assert_eq!(
            declared_wide_decimal(None, None, None, Some(&logical(5, 40))),
            Some((40, 5))
        );
        let both = Some(logical(5, 40));
        assert_eq!(
            declared_wide_decimal(converted, Some(40), Some(5), both.as_deref()),
            Some((40, 5))
        );
        let other = Some(logical(2, 41));
        assert_eq!(
            declared_wide_decimal(converted, Some(39), Some(0), other.as_deref()),
            Some((41, 2))
        );
        assert_eq!(
            declared_wide_decimal(converted, Some(38), Some(0), None),
            None
        );
        assert_eq!(
            declared_wide_decimal(None, None, None, Some(&logical(0, 38))),
            None
        );
        assert_eq!(
            declared_wide_decimal(Some("UTF8"), None, None, Some("StringType()")),
            None
        );
        assert_eq!(declared_wide_decimal(None, None, None, None), None);
    }

    fn named(name: &str, declared_decimal: Option<(i64, i64)>) -> NameNode {
        NameNode {
            name: name.to_string(),
            children: Vec::new(),
            declared_decimal,
        }
    }

    fn root(children: Vec<NameNode>) -> NameNode {
        NameNode {
            name: String::new(),
            children,
            declared_decimal: None,
        }
    }

    /// WU-2: the record follows the declaration, whatever DuckDB's type, and pairs by position.
    #[test]
    fn the_record_follows_the_declaration_whatever_duckdbs_type() {
        let wide = DataType::Decimal256(39, 0);
        let schema = Arc::new(Schema::new(vec![
            Field::new("a", DataType::Binary, true),
            Field::new("b", DataType::Float64, false),
        ]));
        let nodes = root(vec![named("a", Some((39, 0))), named("b", Some((39, 0)))]);
        let recorded = record_declared_decimals(&schema, &nodes);
        assert_eq!(recorded.field(0).data_type(), &wide);
        assert_eq!(recorded.field(1).data_type(), &wide);
        assert!(recorded.field(0).is_nullable() && !recorded.field(1).is_nullable());
        let schema = Arc::new(Schema::new(vec![
            Field::new("x_1", DataType::Float64, true),
            Field::new("x", DataType::Int64, true),
        ]));
        let nodes = root(vec![named("x", Some((39, 0))), named("y", None)]);
        let recorded = record_declared_decimals(&schema, &nodes);
        assert_eq!(recorded.field(0).name(), "x_1");
        assert_eq!(recorded.field(0).data_type(), &wide);
        assert_eq!(recorded.field(1).data_type(), &DataType::Int64);
    }

    /// WU-3: a declaration beyond what Arrow's fields can hold is recorded as `Null`, and 255 is the widest recorded.
    #[test]
    fn a_declaration_beyond_arrows_fields_is_recorded_as_null() {
        let record = |declared| {
            let schema = Arc::new(Schema::new(vec![Field::new("d", DataType::Float64, true)]));
            record_declared_decimals(&schema, &root(vec![named("d", Some(declared))]))
                .field(0)
                .data_type()
                .clone()
        };
        assert_eq!(record((300, 0)), DataType::Null);
        assert_eq!(record((200, 150)), DataType::Null);
        assert_eq!(record((255, 0)), DataType::Decimal256(255, 0));
    }

    /// U1 of `TWO-GEO-KEYS-THAT-DIFFER-THE-APP-SAYS-SO-FULL-PREREGISTRATION.md` §4: a `geo` value that
    /// is not UTF-8, beside a sound first key and a sound third that says the same, is an unusable
    /// key and nothing else; a writer cannot make such a file, so the pairs are given.
    #[test]
    fn a_geo_value_that_is_not_utf8_beside_a_sound_first_is_unusable() {
        let sound = br#"{"version":"1.1.0","primary_column":"g","columns":{"g":{"encoding":"WKB","geometry_types":["Polygon"],"crs":null}}}"#.to_vec();
        let first = GeoMeta::parse(std::str::from_utf8(&sound).unwrap()).unwrap();
        let kv = |bad: Vec<u8>| {
            vec![
                ("geo".to_string(), sound.clone()),
                ("other".to_string(), vec![0xff]),
                ("geo".to_string(), bad),
                ("geo".to_string(), sound.clone()),
            ]
        };
        let record = other_geo_keys_of(&kv(vec![0xff, 0xfe, 0x7b]), &first).expect("a record");
        assert_eq!(record.keys, 3);
        assert!(record.differs_in.is_empty());
        assert!(record.some_unusable);
        assert_eq!(other_geo_keys_of(&kv(sound.clone()), &first), None);
    }
}

// Recorded mutation, observed at head d026bdbe9: M7b (an unusable key not counted) and M11 (a value that is not UTF-8
// skipped) each fail a_geo_value_that_is_not_utf8_beside_a_sound_first_is_unusable.
