// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! # `kernel` — the composition root, and nothing more
//!
//! `docs/02` scopes the kernel to "orchestration, dataset registry, lineage DAG, permissions,
//! undo". This slice implements **orchestration** — of a streamed query, of the SKP v0 control
//! plane in front of it, and of publishing a bundle — and of the rest only a name → dataset map and
//! a subset of `docs/09`'s permission model, both described below. It is the only crate that turns
//! an engine stream into a data-plane source: `EngineSourceFactory` is the one `SourceFactory` over
//! engine streams. Keeping that knowledge here is what lets each of those two crates stay ignorant
//! of the other (ADR-004's control/data-plane split is structural, per `docs/02`'s warning about
//! collapsing `protocol/` into `kernel/`).
//!
//! ## What is deliberately absent
//!
//! - **No lineage DAG and no undo. One command log exists, for workspace mutations: the session
//!   history** (`session_history`, ADR-036 §9, Accepted 2026-10-22). It records each filter and style
//!   step a client commits through `record_step`; it holds in memory what the steps last set and a
//!   reopen's saved filter, applies nothing and replays nothing. The reason the other two are absent
//!   differs per operation, which the single sentence that used to sit here hid. Besides recording
//!   steps, a workspace mutation (ADR-006 class 2) that this crate never applies, it orchestrates
//!   **two** operations with **different ADR-006 classes**:
//!   - **Streaming a query** is a **pure transformation**: an input snapshot plus parameters produce a
//!     derived output; the stream writes no workspace state and no file of its own, so no
//!     transaction boundary and no undo machinery is owed (DuckDB's spill is named below, by
//!     section).
//!   - **Publishing a bundle** is a **class-3 external side effect**: it writes files outside any
//!     transaction, in a location it does not own. It is **not undoable and is never described as
//!     undoable** — ADR-006 requires a declared reversibility class instead, and publish declares
//!     `irreversible` on its own API. Undo machinery is not "not owed" here; it is **impossible**, and
//!     those are different reasons for the same absence.
//!
//!   Calling both a pure transformation would put the wrong ADR-006 class on the one operation in this
//!   crate that actually has external effects.
//! - **Persistence arrived, and it is exactly the trigger this file named in advance.** The text
//!   here used to read: "Nothing is written. The moment this caches a result to disk, names datasets
//!   by URI, or emits a bundle, `docs/11`'s ResourceRef model and ADR-005's reproducibility grades
//!   are owed and this file is no longer honest." [`publish`] emits a bundle, so all three are now
//!   owed and all three are paid: the manifest carries **three** `docs/11` ResourceRefs (bundle,
//!   source, style) with every member named, datasets are addressed by a validated
//!   `spatial://dataset/<name>` logical URI, and each bundle claims an ADR-005 grade —
//!   **Snapshot**, with its basis stated and the reason Exact is not claimed written down beside it.
//!   Besides the bundle, the permission boundary's audit log (`permission::audit`) writes: it
//!   creates its directory, appends to its file, and rotates it (`rotate_if_needed`). The session history
//!   (`session_history`) appends under the same data directory. The kernel's
//!   own stream code opens no file for writing; DuckDB's default spill of intermediates is not
//!   configured off by the engine (`kernel/CANCELLATION-AND-TRACING.md` §7; `kernel/RESULTS.md`,
//!   the subsection on §5d being partially measurable).
//! - **The approval gate exists now, and it is [`permission::boundary`].** ADR-006's class-3 row
//!   asks for three things and two were owed; [`permission`] supplies both — a scoped, expiring
//!   grant checked against execution-time facts, an explicit approval that names the destination,
//!   and a two-phase append-only redacted audit record. An unauditable class-3 operation does not
//!   run. **No SKP message reaches it.** Two callers reach publish, both through
//!   [`permission::boundary`]: the shell's binding-local `binding_publish_*` commands, the UI
//!   surface for which ADR-017's acceptance condition was discharged on 2026-08-17, and this
//!   crate's `publish-bundle` binary, which ADR-017 keeps as developer/test tooling.
//! - **It is still not `docs/09`'s permission model.** One operation kind, one principal kind, no
//!   authentication, no client, no extension surface, and grants that die with the process. What is
//!   built is a subset with the same shape; what is missing is named in
//!   `kernel/PERMISSION-BOUNDARY.md` rather than left for a reader to discover.
//! - **No dataset registry beyond a name → open dataset map**, whose names are opened at startup or
//!   at runtime through `open_dataset`. Once open, a dataset is addressed by name, never by path: a
//!   client-supplied path on a listening socket is an arbitrary-file-read primitive.

use std::collections::HashMap;
use std::path::Path;
use std::sync::{Arc, RwLock};

use spatial_data_plane::transport::{
    BatchMeta, BatchSource, Completion, OpenRequest, SourceCancel, SourceFactory,
};
use spatial_engine::{
    BatchStream, CancelToken, CrsAssertion, Dataset, IdentityDeclaration, PoolConfig, ViewportQuery,
};

pub mod bundle;
pub mod dataset_ref;
pub mod params;
pub mod permission;
pub mod project;
pub mod publish;
pub mod recovery;
pub mod session_history;
pub mod shown;
pub mod skp;

pub use params::{StreamParams, OPERATION};

/// What one finished stream ran on — an instrument record, emitted **after** the stream is over.
///
/// **The kernel is where this can be read at all**, because it is the only module that knows both
/// the engine and the binding. It is deliberately not part of `BatchMeta` or of any type in the
/// data-plane crate: that crate knows nothing about what a batch contains, and a storage-engine
/// detail crossing it would be the leakage its own boundary test gates. Nothing here reaches SKP or
/// the wire.
#[derive(Clone, Debug)]
pub struct StreamConnectionRecord {
    pub dataset: String,
    /// Whether this dataset was opened keeping connections between queries.
    pub dataset_reuses_connections: bool,
    pub physical_id: u64,
    pub lease_generation: u64,
    /// Whether this query received a connection that already existed and was already configured.
    pub reused_an_existing_connection: bool,
    /// Footer bytes the **R-D2 post-check** read for this stream, bounded by
    /// `spatial_engine::FOOTER_DESCRIPTOR_MAX_BYTES`. `0` when the post-check had not run by the
    /// time this record was built, and `0` when the source could not be re-read at all.
    ///
    /// **A byte count with a named bound, never a duration** (ADR-018; no `ms`, no p50/p95, no
    /// latency word anywhere on this path). The bound is `FOOTER_DESCRIPTOR_MAX_BYTES` and the
    /// consumer prints it beside the figure, so a reader sees what the number is bounded by rather
    /// than being told it is small.
    ///
    /// **Why it rides this record.** `Drop for EngineSource` sends one of these on EVERY stream end
    /// — cancelled, failed or completed — so a per-cancellation report needs no second channel and
    /// no new SKP field (the wire is closed: boundary 9 / ADR-004 Amendment 4).
    pub post_check_bytes_read: u64,
}

/// Datasets opened at startup, addressable by name — and, since `frontends/shell`, also opened and
/// closed **at runtime** through SKP's `open_dataset`/`close_dataset`.
///
/// **Interior mutability, deliberately.** `slice-host` and the test suite open every dataset once
/// before the data plane starts and never touch the catalog again, so `&mut self` cost them
/// nothing. The shell cannot do that: `EngineSourceFactory` holds an `Arc<Catalog>` clone that is
/// already streaming from datasets opened earlier in the same process, while the Tauri command
/// layer needs to add and remove entries in the *same* map as `open_dataset`/`close_dataset` calls
/// arrive. An `RwLock` is what lets both hold the identical `Arc<Catalog>` (architect review,
/// `frontends/shell` cut 1, D2.2).
pub struct Catalog {
    datasets: RwLock<HashMap<String, Arc<Dataset>>>,
    connections: PoolConfig,
}

impl Default for Catalog {
    fn default() -> Self {
        Self {
            datasets: RwLock::new(HashMap::new()),
            connections: PoolConfig::default(),
        }
    }
}

impl Catalog {
    pub fn new() -> Self {
        Self::default()
    }

    /// A catalog whose datasets are opened with an explicit connection configuration.
    ///
    /// **The product default keeps connections; the alternative exists as a measurement control.**
    /// It is a capacity on the same code path, not a second implementation — see
    /// `spatial_engine::PoolConfig`.
    pub fn with_connections(connections: PoolConfig) -> Self {
        Self {
            datasets: RwLock::new(HashMap::new()),
            connections,
        }
    }

    pub fn connections(&self) -> PoolConfig {
        self.connections
    }

    fn lock_write(&self) -> std::sync::RwLockWriteGuard<'_, HashMap<String, Arc<Dataset>>> {
        self.datasets.write().unwrap_or_else(|e| e.into_inner())
    }
    fn lock_read(&self) -> std::sync::RwLockReadGuard<'_, HashMap<String, Arc<Dataset>>> {
        self.datasets.read().unwrap_or_else(|e| e.into_inner())
    }

    /// Open a dataset and register it under `name`.
    ///
    /// Opening here means the CRS admission decision (ADR-015) happens **at open**, in front of
    /// whoever is watching, rather than on a consumer's first request. It is also where the
    /// dataset's first configured DuckDB connection is prepared, so the first query does not create
    /// one inside **S2** — the `query start → OPEN` segment `kernel/RESULTS.md` measured at p50
    /// 92.6 ms. **How much of S2 that creation accounts for is not known**: S2 also carries socket
    /// acquisition, the handshake, SQL construction and the configuration statement, and no
    /// measurement has yet divided it. Producing that division is what the reused-connection pass
    /// is for; nothing here claims its answer in advance.
    ///
    /// **Not cancellable.** Every product path that calls this today (`slice-host`, the test suite)
    /// opens its dataset before anything else can observe a cancel key. `open_cancellable` is the
    /// entry point SKP's `open_dataset` uses.
    ///
    /// **Replacing a name.** An `open` that returns `Ok` under a name already registered replaces
    /// the entry, and the replaced `Arc<Dataset>` is dropped before the write guard is released.
    /// When it is the last reference to that dataset and no lease is in flight, the pool's idle
    /// DuckDB connections close there, in an external section this code does not bound (ADR-018
    /// item 4, class (b)), and every other catalog caller waits on the guard. Otherwise a `get`
    /// holder drops the dataset (and, when no lease is in flight, its pool) later, on its own
    /// thread; a lease in flight releases the pool later, on its producer thread, while the
    /// dataset itself is dropped under the guard when the catalog's `Arc` was its last reference.
    /// Today `slice-host` opens once, and SKP opens under a fresh handle of random
    /// bits, so a collision is not excluded but no product path replaces a name on purpose. If
    /// replacement becomes reachable, the fix is the shape `SkpHost::close_dataset` uses for its
    /// removed watch: bind the replaced value and drop it after the guard.
    pub fn open(
        &self,
        name: impl Into<String>,
        path: impl AsRef<Path>,
        assertion: Option<CrsAssertion>,
    ) -> spatial_engine::Result<()> {
        let ds = Dataset::open_with_connections(path, assertion, self.connections)?;
        self.lock_write().insert(name.into(), Arc::new(ds));
        Ok(())
    }

    /// As [`Self::open`], with a caller-held [`CancelToken`] bound throughout admission (SKP-V0.md
    /// §2, correction C3) — ADR-016's whole-column uniqueness scan is a multi-second, otherwise
    /// uninterruptible operation at `docs/07`'s 5 GB, and `docs/01` principle 7 is unqualified.
    ///
    /// `declared_identity` is P1's own admission-remediation parameter (`NEXT-CUT.md`): a caller
    /// declaration of which column carries feature identity, admitted through the identical
    /// `Dataset::open_cancellable` path `assertion` already used — CRS admission still runs first,
    /// identity second, exactly as `Dataset::open_inner` orders them (I11).
    ///
    /// Replacing a name behaves as [`Self::open`]'s note describes.
    pub fn open_cancellable(
        &self,
        name: impl Into<String>,
        path: impl AsRef<Path>,
        assertion: Option<CrsAssertion>,
        declared_identity: Option<IdentityDeclaration>,
        cancel: &CancelToken,
    ) -> spatial_engine::Result<()> {
        let ds = Dataset::open_cancellable(
            path,
            assertion,
            declared_identity,
            cancel,
            self.connections,
        )?;
        self.lock_write().insert(name.into(), Arc::new(ds));
        Ok(())
    }

    /// As [`Self::open_cancellable`], with the caller's choice to set aside the file's own `id`
    /// column (ADR-016 Amendment 3), through [`Dataset::open_cancellable_setting_aside_file_id`].
    /// Its one product caller is `SkpHost::open_under`, when the request carries
    /// `set_aside_file_id: true`.
    pub fn open_cancellable_setting_aside_file_id(
        &self,
        name: impl Into<String>,
        path: impl AsRef<Path>,
        assertion: Option<CrsAssertion>,
        declared_identity: Option<IdentityDeclaration>,
        cancel: &CancelToken,
    ) -> spatial_engine::Result<()> {
        let ds = Dataset::open_cancellable_setting_aside_file_id(
            path,
            assertion,
            declared_identity,
            cancel,
            self.connections,
        )?;
        self.lock_write().insert(name.into(), Arc::new(ds));
        Ok(())
    }

    pub fn get(&self, name: &str) -> Option<Arc<Dataset>> {
        self.lock_read().get(name).cloned()
    }

    /// Remove a dataset from the catalog. A live stream holds no `Arc<Dataset>`: its producer
    /// thread holds a lease on the dataset's connection pool, and the lease keeps that pool, and the
    /// connection the stream reads, alive until it is released, whatever the removal order
    /// (`engine/tests/connection_reuse.rs`'s
    /// `a_lease_in_flight_keeps_the_pool_alive_after_the_dataset_is_dropped`) — nothing here waits
    /// for or depends on streams being stopped first (`skp::SkpHost::close_dataset` cancels them
    /// separately, for a different reason: so they stop promptly, not so this is safe).
    pub fn remove(&self, name: &str) -> Option<Arc<Dataset>> {
        self.lock_write().remove(name)
    }

    pub fn names(&self) -> Vec<String> {
        self.lock_read().keys().cloned().collect()
    }
}

/// Build an engine stream for one viewport query, with its own fresh [`CancelToken`] — the shared
/// core both admission paths use.
///
/// Kept separate from wrapping into the data-plane's erased `(Box<dyn BatchSource>, Arc<dyn
/// SourceCancel>)` shape (see [`wrap_for_data_plane`]) because SKP's `viewport_query` needs the
/// *typed* `EngineError` to map through `skp::error_of` — the raw-params path below stringifies
/// immediately because `SourceFactory::create` has no other option, but a typed refusal degrading
/// to a string one call frame earlier than it has to is exactly what `skp::error_of`'s exhaustive
/// match exists to never let happen at the SKP boundary.
///
/// **`projection`, optional (Brief B stage B1).** `Some` calls the engine's live projected entry
/// point (`Dataset::stream_projected_with_cancel`); `None` calls `stream_with_cancel`, unchanged.
/// The raw `StreamParams` path (`create_from_raw_params`, below) always passes `None` — B1 gives it
/// no projection (F5; the caller rule).
pub(crate) fn open_engine_stream(
    ds: &Dataset,
    query: &ViewportQuery,
    projection: Option<&spatial_engine::AdmittedProjection>,
) -> spatial_engine::Result<(BatchStream, CancelToken)> {
    let cancel = CancelToken::new();
    let stream = match projection {
        Some(p) => ds.stream_projected_with_cancel(query, p, cancel.clone())?,
        None => ds.stream_with_cancel(query, cancel.clone())?,
    };
    Ok((stream, cancel))
}

/// Open the **unplaced-rows** statement (ADR-038): the rows of a file whose stored box is missing, not
/// finite or out of order, through `Dataset::stream_unplaced_rows_with_cancel`. Beside
/// [`open_engine_stream`], and its only caller is `SkpHost::viewport_query` for a request whose
/// `unplaced_rows` is true. `query` carries the request's filter and limit; it never carries an
/// area (the control plane refuses one before it gets here).
pub(crate) fn open_unplaced_rows_stream(
    ds: &Dataset,
    query: &ViewportQuery,
    projection: Option<&spatial_engine::AdmittedProjection>,
) -> spatial_engine::Result<(BatchStream, CancelToken)> {
    let cancel = CancelToken::new();
    let stream = ds.stream_unplaced_rows_with_cancel(
        query.filter.clone(),
        projection,
        query.limit,
        cancel.clone(),
    )?;
    Ok((stream, cancel))
}

/// Erase an engine stream into the data-plane's transport-neutral shape.
pub(crate) fn wrap_for_data_plane(
    stream: BatchStream,
    cancel: CancelToken,
    dataset: String,
    dataset_reuses_connections: bool,
    reports: Option<std::sync::mpsc::Sender<StreamConnectionRecord>>,
    invalidator: Option<Arc<skp::SessionInvalidator>>,
) -> (Box<dyn BatchSource>, Arc<dyn SourceCancel>) {
    wrap_with(
        stream,
        cancel,
        dataset,
        dataset_reuses_connections,
        reports,
        invalidator,
        false,
    )
}

/// [`wrap_for_data_plane`] for a stream opened by [`open_unplaced_rows_stream`]: its source ends
/// with a completion (code 6), and a clean end without one is a failure by name.
pub(crate) fn wrap_unplaced_rows_for_data_plane(
    stream: BatchStream,
    cancel: CancelToken,
    dataset: String,
    dataset_reuses_connections: bool,
    reports: Option<std::sync::mpsc::Sender<StreamConnectionRecord>>,
    invalidator: Option<Arc<skp::SessionInvalidator>>,
) -> (Box<dyn BatchSource>, Arc<dyn SourceCancel>) {
    wrap_with(
        stream,
        cancel,
        dataset,
        dataset_reuses_connections,
        reports,
        invalidator,
        true,
    )
}

fn wrap_with(
    stream: BatchStream,
    cancel: CancelToken,
    dataset: String,
    dataset_reuses_connections: bool,
    reports: Option<std::sync::mpsc::Sender<StreamConnectionRecord>>,
    invalidator: Option<Arc<skp::SessionInvalidator>>,
    counted: bool,
) -> (Box<dyn BatchSource>, Arc<dyn SourceCancel>) {
    let stats = stream.stats();
    let source = EngineSource {
        stream,
        dataset,
        dataset_reuses_connections,
        reports,
        stats,
        invalidator,
        session_ended: false,
        counted,
    };
    (Box::new(source), Arc::new(EngineCancel::new(cancel)))
}

/// Which of two admission paths `EngineSourceFactory::create` takes.
///
/// **One process never runs both.** `Raw` is the path every product binary and test in this
/// workspace used before `frontends/shell` existed: the data-plane START frame carries the
/// operation's own parameters, decoded by [`StreamParams`]. `frontends/shell` installs
/// [`AdmissionMode::TicketOnly`] instead — ADR-019 retires the raw path's own declared "temporary
/// structural deviation" now that a control plane exists to mint tickets — and asserts by test that
/// a raw-`StreamParams` START is refused rather than silently accepted (`kernel/tests/skp_admission.rs`).
enum AdmissionMode {
    Raw,
    /// **Both registries, because redemption asks both questions.** `tickets` answers "is this
    /// handle redeemable"; `generations` answers "did the session this handle belongs to end
    /// because the source was observed to have changed" (P3b §2c). Holding only the first is what
    /// made P3 attempt 2's guard dead in every build that shipped — nothing ever constructed a
    /// factory with the second (`engine/ADMISSION-PREREGISTRATION.md:739-741`).
    TicketOnly {
        tickets: Arc<skp::StreamRegistry>,
        generations: Arc<skp::GenerationRegistry>,
    },
}

/// Turns an operation request into an engine stream. This is the whole composition.
pub struct EngineSourceFactory {
    catalog: Arc<Catalog>,
    /// Where finished streams report what they ran on, when anyone is listening.
    ///
    /// **Unbounded, deliberately.** A bounded channel would let a stalled reporter block a producer
    /// thread, which is an instrument changing the thing it measures.
    connection_reports: Option<std::sync::mpsc::Sender<StreamConnectionRecord>>,
    mode: AdmissionMode,
}

impl EngineSourceFactory {
    pub fn new(catalog: Arc<Catalog>) -> Self {
        Self {
            catalog,
            connection_reports: None,
            mode: AdmissionMode::Raw,
        }
    }

    /// As `new`, reporting each finished stream's connection facts.
    ///
    /// **The report is emitted when the stream is dropped — after it is over — and never on the
    /// accept path.** `create` runs before the OPEN frame, so anything done there lands inside the
    /// `t_query_start → t_open` segment a measurement is trying to read. The same facts are
    /// available at stream end, where they cost the measurement nothing.
    pub fn with_connection_reports(
        catalog: Arc<Catalog>,
        reports: std::sync::mpsc::Sender<StreamConnectionRecord>,
    ) -> Self {
        Self {
            catalog,
            connection_reports: Some(reports),
            mode: AdmissionMode::Raw,
        }
    }

    /// `frontends/shell`'s constructor (ADR-019). A START frame's `params` is redeemed as a
    /// [`spatial_skp::v0::StreamHandle`] ticket already built and validated by
    /// `SkpHost::viewport_query`, never decoded as [`StreamParams`].
    ///
    /// **`generations` is the same `Arc` the minting host holds** — `SkpHost::generations()`. It is
    /// a parameter rather than an `Option` because a factory that cannot answer
    /// [`skp::GenerationRegistry::ticket_liveness`] cannot make the refusal
    /// [`Self::create_from_ticket`] below owes, and P3 attempt 2 proved that an optional second
    /// registry is a guard nothing constructs (the human's ruling of 2026-09-16, round 4).
    pub fn ticket_only(
        catalog: Arc<Catalog>,
        tickets: Arc<skp::StreamRegistry>,
        generations: Arc<skp::GenerationRegistry>,
    ) -> Self {
        Self {
            catalog,
            connection_reports: None,
            mode: AdmissionMode::TicketOnly {
                tickets,
                generations,
            },
        }
    }
}

impl SourceFactory for EngineSourceFactory {
    fn create(
        &self,
        request: &OpenRequest,
    ) -> Result<(Box<dyn BatchSource>, Arc<dyn SourceCancel>), String> {
        if request.operation != OPERATION {
            return Err(format!(
                "unknown operation `{}`; this slice has exactly one: `{OPERATION}`",
                request.operation
            ));
        }
        match &self.mode {
            AdmissionMode::Raw => self.create_from_raw_params(request),
            AdmissionMode::TicketOnly {
                tickets,
                generations,
            } => Self::create_from_ticket(tickets, generations, request),
        }
    }
}

impl EngineSourceFactory {
    fn create_from_raw_params(
        &self,
        request: &OpenRequest,
    ) -> Result<(Box<dyn BatchSource>, Arc<dyn SourceCancel>), String> {
        let p = StreamParams::decode(&request.params)?;
        let ds = self
            .catalog
            .get(&p.dataset)
            .ok_or_else(|| format!("unknown dataset `{}`", p.dataset))?;

        let query = match (p.bbox, p.bbox_crs.as_deref()) {
            (Some(b), Some(crs)) => ViewportQuery::viewport(
                spatial_engine::Bbox {
                    xmin: b[0],
                    ymin: b[1],
                    xmax: b[2],
                    ymax: b[3],
                },
                crs,
            ),
            _ => ViewportQuery::all(),
        };
        let query = match p.limit {
            Some(n) => query.with_limit(n),
            None => query,
        };

        // Every refusal the engine can make — an unadmitted CRS, a viewport in the wrong CRS, a
        // missing covering column — arrives here as a typed error and leaves as a terminal frame
        // carrying its own words. Nothing is flattened into "failed".
        //
        // `None`: the raw `StreamParams` path predates `viewport_query.columns` and gets no
        // projection (F5; the caller rule) — `StreamParams` itself has no such field.
        //
        // The create-time refusal takes the same `"<code>: <display>"` shape the mid-stream arm
        // of `EngineSource::next_into` gives it: `skp::terminal_detail_of` is the one place that
        // prefix is minted.
        let (stream, cancel) =
            open_engine_stream(&ds, &query, None).map_err(|e| skp::terminal_detail_of(&e))?;
        Ok(wrap_for_data_plane(
            stream,
            cancel,
            p.dataset,
            ds.connections().config().reuses_connections(),
            self.connection_reports.clone(),
            // The raw-params path has no `SkpHost`, so there is no dataset-session generation for a
            // post-check finding to end. The post-check still runs and the terminal still carries
            // its typed code; only the invalidation has nobody to reach.
            None,
        ))
    }

    /// **ADR-019.** The params blob is a [`spatial_skp::v0::StreamHandle`]'s ASCII bytes, nothing
    /// else — a query built from a client-supplied bbox/limit never reaches this call. Redeeming a
    /// ticket costs a mutex lock and a map removal: the engine work already ran, synchronously,
    /// inside `SkpHost::viewport_query`.
    ///
    /// **A raw `StreamParams` payload is refused here, not specially detected.** `StreamParams`'s
    /// wire form always opens with a one-byte flag field (`0x00`–`0x03`), which can never be the
    /// `sh_` a valid ticket handle starts with, so `StreamHandle::from_str` fails deterministically
    /// on it — asserted by `kernel/tests/skp_admission.rs` rather than left to be assumed. One
    /// process never installs both admission paths (ADR-019's own consequence).
    ///
    /// **Three steps, composed in order and by nothing else:** parse, then [`Self::liveness_refusal`],
    /// then [`Self::redeem_or_liveness_refusal`]. The second reads the dead-ticket record once
    /// before `redeem`; the third reads it again only when `redeem` refuses.
    ///
    /// **Why the second read is sound.** `SessionInvalidator::end_generation` records an end
    /// (`GenerationRegistry::invalidate` writes the dead-ticket record) *before* it cancels that
    /// end's tickets (`StreamRegistry::cancel`). A `redeem` refusal that such a cancel caused
    /// therefore finds the record already written, and answers the record's code rather than
    /// `redeem`'s cancelled wording. A refusal with no record (a close, a client cancel, an unknown
    /// handle) keeps `redeem`'s own words. **`Live` and `Unknown` never become a diagnosis**:
    /// neither is a by-name refusal at either read (`docs/01` principle 8).
    fn create_from_ticket(
        tickets: &Arc<skp::StreamRegistry>,
        generations: &Arc<skp::GenerationRegistry>,
        request: &OpenRequest,
    ) -> Result<(Box<dyn BatchSource>, Arc<dyn SourceCancel>), String> {
        let handle_str = std::str::from_utf8(&request.params)
            .map_err(|_| "ticket handle is not valid UTF-8".to_string())?;
        let handle: spatial_skp::v0::StreamHandle = handle_str
            .parse()
            .map_err(|e: String| format!("not a ticket this producer minted: {e}"))?;
        if let Some(refusal) = Self::liveness_refusal(generations, handle.as_str()) {
            return Err(refusal);
        }
        Self::redeem_or_liveness_refusal(tickets, generations, handle.as_str())
    }

    /// Step 2 of `create_from_ticket`: the dead-ticket refusal, when this registry holds one.
    ///
    /// **The kernel-authoritative dead-ticket refusal (P3b §2c), and the reason exactly one of
    /// the three arms refuses by name.** P3 attempt 2 wrote a two-valued guard, on a factory
    /// nothing ever constructed, that told a caller its source "was observed to have changed"
    /// for any handle the map did not know — expired, already redeemed, never minted. That is a
    /// diagnosis this kernel had not made (`docs/01` principle 8), and the human's ruling of
    /// 2026-09-16 (round 4) removed it rather than carrying it.
    ///
    /// `Live` and `Unknown` therefore return `None` and say nothing: the caller goes on to
    /// `redeem`, which says whatever it says, a statement about a ticket and never about a file.
    fn liveness_refusal(
        generations: &Arc<skp::GenerationRegistry>,
        handle: &str,
    ) -> Option<String> {
        match generations.ticket_liveness(handle) {
            skp::TicketLiveness::EndedBySourceChange => {
                // The `"<code>: <display>"` shape `skp::terminal_detail_of` mints, which the data
                // plane's START arm (`factory.create` in `protocol/data-plane/src/server.rs`) sends
                // as `TERM_PRODUCER_FAILED` and the shell's **existing** `isSessionEndedTerminal`
                // (`frontends/shell/src/streaming/liveTicketSet.ts`) already matches. No new
                // client code path, no new field, no new frame.
                //
                // `detail` is the pre-check's own sentence, byte-identical
                // (`kernel/src/skp.rs`'s `viewport_query`), and deliberately not a component list:
                // this registry holds no descriptor and never read the file, so naming
                // `{size, mtime, footer-length, footer-hash}` here would be a second fabrication of
                // the same class. What R-D2 declares `detail` to be on the paths that DO read the
                // file is a named open item (P3b's §10 amendment).
                Some(skp::terminal_detail_of(
                    &spatial_engine::EngineError::SourceChanged {
                        detail:
                            "{this dataset's session ended when its source was observed to have \
                             changed}"
                                .to_string(),
                    },
                ))
            }
            // `SOURCE-WATCHER-PREREGISTRATION.md` §2b: a coverage loss takes its own code, never
            // `engine.source_changed` (block-on-sight 3). Same discipline as the arm above: this
            // registry holds no descriptor and never read the file, so `detail` names the fact
            // this registry itself knows, not a fabricated component list.
            skp::TicketLiveness::EndedByCoverageLoss => Some(skp::terminal_detail_of(
                &spatial_engine::EngineError::SourceCoverageLost {
                    detail: "[P6 placeholder] this dataset's session ended when the advisory \
                             watch on its source lost coverage"
                        .to_string(),
                },
            )),
            skp::TicketLiveness::Live | skp::TicketLiveness::Unknown => None,
        }
    }

    /// Step 3 of `create_from_ticket`: redeem the ticket; on a refusal, read the dead-ticket record
    /// once more and answer its code when it holds one, `redeem`'s own words when it does not.
    /// Neither call is made under a lock this function holds. The reasoning is in
    /// `create_from_ticket`'s doc.
    ///
    /// The return type is `SourceFactory::create`'s, so the lint's alias would name a type nothing
    /// else here shares.
    #[allow(clippy::type_complexity)]
    fn redeem_or_liveness_refusal(
        tickets: &Arc<skp::StreamRegistry>,
        generations: &Arc<skp::GenerationRegistry>,
        handle: &str,
    ) -> Result<(Box<dyn BatchSource>, Arc<dyn SourceCancel>), String> {
        tickets
            .redeem(handle)
            .map_err(|refusal| Self::liveness_refusal(generations, handle).unwrap_or(refusal))
    }
}

struct EngineSource {
    stream: BatchStream,
    dataset: String,
    dataset_reuses_connections: bool,
    reports: Option<std::sync::mpsc::Sender<StreamConnectionRecord>>,
    /// This stream's own stats, where its producer records what the **post-check** found
    /// (`spatial_engine::StreamStats::source_changed_detail`). Held as the `Arc` the producer
    /// writes through, so this side reads the same cell rather than a copy.
    stats: Arc<spatial_engine::StreamStats>,
    /// Where a post-check finding ends the dataset-session generation. `None` for the raw-params
    /// admission path, which has no `SkpHost` and therefore no generation to end.
    invalidator: Option<Arc<skp::SessionInvalidator>>,
    /// Whether this source already ended its session. The operation is idempotent anyway; this
    /// keeps a drained-then-dropped stream from taking the registry's lock twice for nothing.
    session_ended: bool,
    /// Whether this source was opened for the unplaced-rows statement, whose clean end is always a
    /// completion with its two facts (ADR-038).
    counted: bool,
}

/// The detail of the failure that ends a counted stream which ended clean with no outcome, which is
/// what a producer that died before it set one leaves. No placeholder mark: the advisor's text.
const COUNT_MISSING_DETAIL: &str = "the read ended without its count of unread rows";

impl EngineSource {
    /// **Read the post-check's finding and end the generation if it found a change** — §13 C's
    /// rule (ii), given the reader it lacked at P3 gate attempt 1.
    ///
    /// Called on **every terminal class**: the clean end (`next_into` returns `None`), a terminal
    /// error, a cancellation (which arrives as a terminal error and keeps its own `cancelled`
    /// terminal — a cancel is never reported as a source change), and on `Drop`.
    ///
    /// **`Drop` is a best-effort attempt and not a guarantee, and the residual is named rather than
    /// implied.** `BatchStream::drop` (`engine/src/stream.rs`) cancels the token and returns; it
    /// does **not** join the producer thread. A consumer that walks away without draining can
    /// therefore reach this line before the producer has finished its post-check, in which case the
    /// flag is still empty and nothing is ended here. The change is not lost — the **pre-check**
    /// refuses the next query issue on that dataset and ends the generation there — but the
    /// invalidation is deferred to that point instead of happening at drop.
    ///
    /// The producer records the flag **before it sends any terminal**
    /// (`engine/src/stream.rs`), so by the time any of those arrive here the cell is already
    /// written — there is no race between the terminal and the finding it belongs to.
    fn end_session_if_source_changed(&mut self) {
        if self.session_ended {
            return;
        }
        let Some(detail) = self.stats.source_changed_detail() else {
            return;
        };
        self.session_ended = true;
        let Some(invalidator) = self.invalidator.as_ref() else {
            return;
        };
        // The engine's own post-check descriptor comparison — never the watcher — so this always
        // passes `ObservedChange`, as `SOURCE-WATCHER-PREREGISTRATION.md` §2b's single emission
        // point assigns to the post-check.
        let cancelled =
            invalidator.end_generation(&self.dataset, skp::SessionEndReason::ObservedChange);
        // **What this line is: a record of which stream noticed, how many siblings went with it,
        // and what the post-check cost.** The generation is already over by the time it runs —
        // `end_generation` above did that — so the line reports; it does not decide anything.
        //
        // It is the always-on carrier of the post-check's cost on this path (the human's ruling of
        // 2026-09-16, round 5 item 3: "reported per cancellation … never silent, its <= 8 MiB bound
        // named"). `engine::trace`'s `POST_CHECK_BEGIN`/`POST_CHECK_END` marks are NOT that carrier
        // in a shipped run: `trace::ENABLED` is `false` by default and `trace::start` has no product
        // caller, so those marks record nothing unless a test turns them on. A byte count with its
        // bound named, and **no duration** (ADR-018).
        eprintln!(
            "session ended for dataset `{}`: the source changed during use ({detail}); \
             {cancelled} in-flight stream(s) cancelled; post_check_bytes={} \
             (bound FOOTER_DESCRIPTOR_MAX_BYTES={})",
            self.dataset,
            self.stats.post_check_bytes_read(),
            spatial_engine::FOOTER_DESCRIPTOR_MAX_BYTES
        );
    }
}

impl Drop for EngineSource {
    /// Report what this stream ran on, once it is over.
    ///
    /// **Here rather than in `create`** — see `with_connection_reports`. The binding drops the
    /// source when the stream terminates, however it terminated, so a cancelled or failed stream
    /// reports the same facts a completed one does and a measurement cannot silently describe only
    /// its successes.
    fn drop(&mut self) {
        // Best-effort on the abandoned-stream path: `BatchStream::drop` cancels without joining the
        // producer, so the post-check may not have run yet and this may find nothing. When it does,
        // the next query issue's pre-check is what ends the generation instead — deferred, not lost.
        // See `end_session_if_source_changed`'s own note.
        self.end_session_if_source_changed();
        let Some(reports) = self.reports.as_ref() else {
            return;
        };
        let facts = self.stream.connection_facts();
        // A closed receiver means nobody is recording, which is not an error.
        let _ = reports.send(StreamConnectionRecord {
            dataset: self.dataset.clone(),
            dataset_reuses_connections: self.dataset_reuses_connections,
            physical_id: facts.physical_id,
            lease_generation: facts.lease_generation,
            reused_an_existing_connection: facts.reused_an_existing_connection,
            // The post-check's cost, on the channel that already carries one record per stream end
            // — cancelled, failed or completed alike. Read from the same `Arc<StreamStats>` the
            // producer wrote it through; see the field's own doc for why no second channel and no
            // new SKP field.
            post_check_bytes_read: self.stats.post_check_bytes_read(),
        });
    }
}

impl BatchSource for EngineSource {
    fn next_into(&mut self, out: &mut Vec<u8>) -> Option<Result<BatchMeta, String>> {
        match self.stream.next_into(out) {
            // The clean terminal: the producer is done and `tx` was dropped. Its post-check has
            // already run and already recorded anything it found.
            None => {
                self.end_session_if_source_changed();
                // This statement's clean end is always a completion with its count. With none to
                // give, the end is a failure by name, never a plain end and never code 0.
                if self.counted && self.stats.unplaced_rows_outcome().is_none() {
                    let e = spatial_engine::EngineError::InternalInconsistency {
                        detail: COUNT_MISSING_DETAIL.to_string(),
                    };
                    return Some(Err(skp::terminal_detail_of(&e)));
                }
                None
            }
            Some(Ok(info)) => Some(Ok(BatchMeta {
                rows: info.rows as u64,
            })),
            // Every terminal error, cancellation included.
            //
            // **The detail carries the typed code, `"<code>: <display>"`** — P3 gate attempt 1,
            // architect-ruled. `BatchSource` is typed `Result<_, String>`, so this is where the
            // typed `EngineError` stops being typed; without the prefix a client that must clear
            // residency and refuse picks on `engine.source_changed` (**P3b** — no client does
            // either in P3a) would have to match on prose whose wording is the human's at P6. The code comes from `skp::error_of`'s own table,
            // so there is one place a code is minted. The data plane is untouched: the prefix rides
            // the `String` the terminal frame already carries (A3).
            Some(Err(e)) => {
                let detail = skp::terminal_detail_of(&e);
                self.end_session_if_source_changed();
                Some(Err(detail))
            }
        }
    }

    /// **Not knowable without running the query twice.** A streaming filter does not know its own
    /// result size, and reporting a fabricated denominator would be worse than reporting none: the
    /// binding sends its `UNKNOWN_TOTAL` sentinel and the consumer shows indeterminate progress.
    fn total_batches(&self) -> Option<u64> {
        None
    }

    /// The count of the unplaced-rows statement and whether its limit stopped it, asked once after
    /// `next_into` gave `None`. `None` for every other stream.
    fn completion(&self) -> Option<Completion> {
        if !self.counted {
            return None;
        }
        self.stats.unplaced_rows_outcome().map(|o| Completion {
            unread_rows: o.unread_rows,
            row_limit_reached: o.row_limit_reached,
        })
    }
}

/// The engine's cancel, plus the one notice the data plane's writer registers (`on_cancel`).
///
/// **One mutex guards the notice slot and the cancelled mark together.** With two, `on_cancel`
/// could read the mark unset, `cancel` could then set it and find the slot empty, and `on_cancel`
/// could store a notice nothing ever runs. The notice runs after the guard drops, and may run under
/// the ticket registry's lock, so it only raises a flag and drops nothing that re-enters the kernel.
struct EngineCancel {
    token: CancelToken,
    notice: std::sync::Mutex<CancelNotice>,
}

#[derive(Default)]
struct CancelNotice {
    cancelled: bool,
    notify: Option<Box<dyn FnOnce() + Send>>,
}

impl EngineCancel {
    fn new(token: CancelToken) -> Self {
        Self {
            token,
            notice: std::sync::Mutex::new(CancelNotice::default()),
        }
    }
}

impl SourceCancel for EngineCancel {
    fn cancel(&self) {
        self.token.cancel();
        let notify = {
            let mut n = self.notice.lock().unwrap_or_else(|e| e.into_inner());
            n.cancelled = true;
            n.notify.take()
        };
        if let Some(notify) = notify {
            notify();
        }
    }

    fn on_cancel(&self, notify: Box<dyn FnOnce() + Send>) {
        let run_now = {
            let mut n = self.notice.lock().unwrap_or_else(|e| e.into_inner());
            if n.cancelled {
                Some(notify)
            } else {
                n.notify = Some(notify);
                None
            }
        };
        if let Some(notify) = run_now {
            notify();
        }
    }
}

#[cfg(test)]
mod cancel_notice_tests {
    use super::*;
    use std::sync::atomic::{AtomicUsize, Ordering};

    /// T6 (`protocol/data-plane/TERMINAL-WITHOUT-CREDIT-PREREGISTRATION.md`, Amendment 2, row B): the
    /// registered notice runs exactly once, whichever of `on_cancel` and `cancel` comes first.
    /// RECORDED MUTATION (M6): `on_cancel` always stores. It fails at order (ii)'s first count.
    #[test]
    fn engine_cancel_runs_the_registered_notice_once_in_either_order() {
        let runs = Arc::new(AtomicUsize::new(0));
        let counter = || {
            let runs = runs.clone();
            Box::new(move || {
                runs.fetch_add(1, Ordering::SeqCst);
            }) as Box<dyn FnOnce() + Send>
        };

        let registered_first = EngineCancel::new(CancelToken::new());
        registered_first.on_cancel(counter());
        assert_eq!(runs.load(Ordering::SeqCst), 0, "not run at registration");
        registered_first.cancel();
        assert_eq!(runs.load(Ordering::SeqCst), 1, "run by the first cancel");
        registered_first.cancel();
        assert_eq!(runs.load(Ordering::SeqCst), 1, "not run by a second cancel");

        runs.store(0, Ordering::SeqCst);
        let cancelled_first = EngineCancel::new(CancelToken::new());
        cancelled_first.cancel();
        cancelled_first.on_cancel(counter());
        assert_eq!(runs.load(Ordering::SeqCst), 1, "run at registration");
        cancelled_first.cancel();
        assert_eq!(
            runs.load(Ordering::SeqCst),
            1,
            "not run again by a later cancel"
        );
    }
}

#[cfg(test)]
mod counted_source_tests {
    use super::*;

    /// The branch no ordinary input reaches (ADR-038, the form's 2.5): a source opened for the
    /// unplaced-rows statement whose stream ends clean and holds no outcome, which is what a producer
    /// that died before it set one leaves. Here the stream is an ordinary one, whose producer never
    /// sets an outcome, behind the counted wrap. The end is a failure by name and never a plain end,
    /// no completion is given, and the detail is the advisor's text. Mutation: the branch removed
    /// from `next_into`. Expected failure: this test fails by name, the stream ending plain.
    /// RECORDED MUTATION (an extra, not one of the form's 22), observed at commit 291101fb3; one edit, the named test(s) run by name, then reverted:
    /// - The branch made `if false && self.counted && ...`. Red: "a counted stream with no count ended plain,
    ///   which reads as code 0".
    #[test]
    fn a_counted_stream_that_ends_without_its_count_ends_as_a_failure_never_a_plain_end() {
        let dir = std::path::PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("../target/fixtures");
        std::fs::create_dir_all(&dir).expect("fixture dir");
        let path = dir.join("counted-source-no-outcome.parquet");
        spatial_engine::fixture::write_geoparquet(
            &path,
            &spatial_engine::fixture::FixtureSpec {
                features: 20,
                ..Default::default()
            },
        )
        .expect("write fixture");
        let catalog = Catalog::new();
        catalog.open("counted", &path, None).expect("open");
        let ds = catalog.get("counted").expect("open dataset");
        let (stream, cancel) =
            open_engine_stream(&ds, &ViewportQuery::all(), None).expect("stream");
        let (mut source, _) =
            wrap_unplaced_rows_for_data_plane(stream, cancel, "counted".into(), false, None, None);
        let mut buf = Vec::new();
        let end = loop {
            buf.clear();
            match source.next_into(&mut buf) {
                Some(Ok(_)) => {}
                other => break other,
            }
        };
        let detail = match end {
            Some(Err(detail)) => detail,
            None => panic!("a counted stream with no count ended plain, which reads as code 0"),
            Some(Ok(_)) => unreachable!(),
        };
        let code = skp::error_of(&spatial_engine::EngineError::InternalInconsistency {
            detail: COUNT_MISSING_DETAIL.to_string(),
        })
        .code;
        assert_eq!(code, "engine.internal_inconsistency");
        assert_eq!(
            detail,
            format!("{code}: internal inconsistency: {COUNT_MISSING_DETAIL}")
        );
        assert!(source.completion().is_none(), "no count to give");
    }
}
