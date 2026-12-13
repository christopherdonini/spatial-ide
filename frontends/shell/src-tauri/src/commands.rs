// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! Every Tauri command in this crate. Two families, kept visually distinct so a reviewer can tell
//! them apart at a glance:
//!
//! - **SKP v0** (`open_dataset`, `describe`, `viewport_query`, `cancel`, `close_dataset` and, from
//!   `skp/0.12`, `record_step` and, from `skp/0.13`, `save_project`, and, from `skp/0.14`,
//!   `open_project`, and, from `skp/0.18`, `list_recoverable`, `recover_session` and
//!   `discard_recoverable`) — each takes the exact request struct `protocol/skp` defines and returns the
//!   exact response or `SkpError`. No renaming, no remapping: the same type is the fixture-verified
//!   wire shape and the Tauri command's own argument/return type, so there is nothing here to
//!   drift.
//! - **Binding-local** (`binding_*`) — named so they cannot be mistaken for SKP, excluded from the
//!   command catalog and from any future conformance suite (SKP-V0.md §4 item 1).
//!
//! **This file contains no logic** beyond decode → call one `SkpHost`/state method → serialize
//! (`close_dataset` also starts [`Projects::release_ended`], after the host's close; `open_dataset`
//! and `open_project` also pass the page gate and note the open on its page, and `cancel` and
//! `close_dataset` respectively end an open that waits at the gate and drop a closed name from the
//! page's opens, all in `page.rs`: ADR-037; `recover_session` with a null `dataset` is an open command of its page too, and
//! `discard_recoverable` also writes the `recovery-discarded` line through `write_host_line`, in `lib.rs`) — docs/02's
//! "frontends: clients only, no logic" applied to the Rust half of a client. `lib.rs` lists every
//! command below in its `tauri::generate_handler!` call; adding one here without adding it there is
//! a command JS can never reach, which is the reason there is exactly one list.

use std::sync::{Arc, Mutex};

use spatial_kernel::permission::GrantSet;
use spatial_kernel::project::Projects;
use spatial_kernel::session_history::StepRecorder;
use spatial_kernel::skp::SkpHost;
use spatial_skp::v0::{
    CancelRequest, CancelResponse, CloseDatasetRequest, CloseDatasetResponse, DescribeRequest,
    DescribeResponse, DiscardRecoverableRequest, DiscardRecoverableResponse,
    ListRecoverableRequest, ListRecoverableResponse, OpenDatasetRequest, OpenDatasetResponse,
    OpenProjectRequest, OpenProjectResponse, RecordStepRequest, RecordStepResponse,
    RecoverSessionRequest, RecoverSessionResponse, SaveProjectRequest, SaveProjectResponse,
    SkpError, ViewportQueryRequest, ViewportQueryResponse,
};
use tauri::{Emitter, Manager, State};
// Entry-40 pass: `AppHandle::try_state` (used by `open_dataset`/`close_dataset` below) is a
// `Manager` trait method, and used to be reached only under `#[cfg(any(debug_assertions, feature
// = "measure-build"))]` (this import was gated the same way, so a plain release build — which
// never called it — did not warn on an unused import). RELEASE-0.1 item 3: `Manager::path()` (used
// by `export_inputs`'s own resource-directory resolution, below) is now called
// UNCONDITIONALLY, in every profile, so the import is unconditional too — removing the gate does
// not reintroduce an unused-import warning anywhere, because `Manager` is always used now.
use tauri_plugin_dialog::DialogExt;

use crate::page::{Pages, Settled, Ticket};
use crate::publish::{
    self, ExportInputs, ExportOutcome, PublishScope, RunningPublishes, SummaryOutcome,
};
use crate::state::{DataPlaneHandle, SessionLog};

/// The managed [`Projects`], if there is one (`setup` manages `None` when the per-user data
/// directory did not resolve): what a late close hands [`Projects::release_ended`] to.
fn projects_of(app: &tauri::AppHandle) -> Option<Arc<Projects>> {
    app.try_state::<Option<Arc<Projects>>>()
        .and_then(|projects| projects.inner().clone())
}

/// **Runs on `spawn_blocking`.** Opens a DuckDB connection and runs ADR-016's whole-column
/// uniqueness scan — real IO, and exactly the work `docs/01` principle 7 requires stay
/// interruptible without stalling every other command on the same async runtime.
///
/// **Entry-40 pass:** on success, starts the dev/measure-build-gated pool-lease poll
/// (`pool_poll.rs`) for the newly-opened dataset. `app` is unused (and would warn as such) in a
/// plain release build, where `pool_poll` is not compiled in at all — see the `cfg_attr` below.
///
/// **The page gate (ADR-037 section 5).** The open first awaits `Pages::admit`, on the async
/// runtime, before the kernel's `begin_open`; a `cancel` of its key ends that wait with the
/// kernel's cancelled refusal. After the host's open, `Pages::settle` notes the returned name on the
/// page the open began under: a name returned after its page ended is closed by a late close, and
/// the pool poll starts only for a name noted on the current page. If that page's end has already
/// run when the poll starts, the poll ends at its first tick, which finds no such dataset.
#[cfg_attr(
    not(any(debug_assertions, feature = "measure-build")),
    allow(unused_variables)
)]
#[tauri::command]
pub async fn open_dataset(
    app: tauri::AppHandle,
    state: State<'_, Arc<SkpHost>>,
    pages: State<'_, Arc<Pages>>,
    request: OpenDatasetRequest,
) -> Result<OpenDatasetResponse, SkpError> {
    let host = state.inner().clone();
    let pages = pages.inner().clone();
    let ticket = pages.admit(&request.cancel_key).await?;
    let opening = host.clone();
    let result = tokio::task::spawn_blocking(move || opening.open_dataset(request))
        .await
        .unwrap_or_else(|e| Err(SkpError::protocol("open_dataset_panicked", e.to_string())));
    let name = result.as_ref().ok().map(|r| r.dataset.as_str().to_string());
    let settled = pages.settle(ticket, name.as_deref(), &host, projects_of(&app));
    #[cfg(any(debug_assertions, feature = "measure-build"))]
    if let (Ok(response), crate::page::Settled::Current) = (&result, &settled) {
        if let Some(tasks) = app.try_state::<crate::pool_poll::PoolPollTasks>() {
            tasks.start(app.clone(), response.dataset.as_str().to_string());
        }
    }
    result
}

/// Pure, in-memory, no IO (SKP-V0.md §1) — runs directly on the calling task.
#[tauri::command]
pub fn describe(
    state: State<'_, Arc<SkpHost>>,
    request: DescribeRequest,
) -> Result<DescribeResponse, SkpError> {
    state.describe(request)
}

/// **Runs on `spawn_blocking`.** Builds and validates a real DuckDB statement synchronously before
/// minting a ticket (SKP-V0.md §1) — the same reasoning as `open_dataset`.
#[tauri::command]
pub async fn viewport_query(
    state: State<'_, Arc<SkpHost>>,
    request: ViewportQueryRequest,
) -> Result<ViewportQueryResponse, SkpError> {
    let host = state.inner().clone();
    tokio::task::spawn_blocking(move || host.viewport_query(request))
        .await
        .unwrap_or_else(|e| Err(SkpError::protocol("viewport_query_panicked", e.to_string())))
}

/// The kernel's answer, as `SkpHost::cancel` gives it, except for one case (`Pages::cancel`, ADR-037
/// section 5): a key an `open_dataset`, an `open_project` or a null-`dataset` `recover_session` of this binding still holds waiting at the
/// page gate, which the kernel answers `unknown`, is cancelled there and answered `requested`.
#[tauri::command]
pub fn cancel(
    state: State<'_, Arc<SkpHost>>,
    pages: State<'_, Arc<Pages>>,
    request: CancelRequest,
) -> Result<CancelResponse, SkpError> {
    pages.cancel(state.inner(), request)
}

/// **Entry-40 pass:** stops the dataset's pool-lease poll (if one is running) — `app` is unused
/// (and would warn as such) in a plain release build; see `open_dataset`'s own `cfg_attr`.
///
/// **Reviewer nit (vi):** `stop()` runs AFTER `state.close_dataset(request)`, not before, and
/// unconditionally (regardless of whether the close itself succeeded), so the poll's last tick(s)
/// can still observe the dataset's own teardown (e.g. leases dropping as its tickets are cancelled)
/// rather than being cut off the moment `close_dataset` is called.
///
/// After the host's close, whatever its result, and when there is a [`Projects`] (see
/// `save_project` below), this command hands [`Projects::release_ended`] to a thread of its own and
/// does not wait for it. That call frees the project lock of each open that the catalog no longer
/// holds or whose session has ended. It may first wait for a save in flight, or for anything else
/// that holds the same mutex in [`Projects`]. So when this command replies, the lock can still be
/// held, until that thread has run the call. If the thread cannot be started, the error is written
/// to standard error alone, not to the session log, and a release build on Windows has no console
/// to show it; nothing is freed then: the lock is freed by a later close or reopen in this process.
/// A reopen in this process is not affected, since `open_project` runs `release_ended` itself
/// before it takes a lock; a reopen from another process in that time is refused as already open.
#[cfg_attr(
    not(any(debug_assertions, feature = "measure-build")),
    allow(unused_variables)
)]
#[tauri::command]
pub fn close_dataset(
    app: tauri::AppHandle,
    state: State<'_, Arc<SkpHost>>,
    projects: State<'_, Option<Arc<Projects>>>,
    pages: State<'_, Arc<Pages>>,
    request: CloseDatasetRequest,
) -> Result<CloseDatasetResponse, SkpError> {
    let closed_name = request.dataset.as_str().to_string();
    #[cfg(any(debug_assertions, feature = "measure-build"))]
    let dataset_for_stop = request.dataset.as_str().to_string();
    let result = state.close_dataset(request);
    // The page closed this name itself: it leaves the page's opens, so no end closes it again.
    pages.forget(&closed_name);
    if let Some(projects) = projects.inner().clone() {
        if let Err(e) = std::thread::Builder::new().spawn(move || projects.release_ended()) {
            eprintln!("[spatial-ide-shell] the project lock's release thread did not start: {e}");
        }
    }
    #[cfg(any(debug_assertions, feature = "measure-build"))]
    if let Some(tasks) = app.try_state::<crate::pool_poll::PoolPollTasks>() {
        tasks.stop(&dataset_for_stop);
    }
    result
}

/// **Runs on `spawn_blocking`.** One write and one flush of the session history
/// (`kernel/src/session_history.rs`), which no task on the async runtime or the UI thread may wait
/// on. The recorder is `None` when the per-user data directory could not be resolved at startup; the
/// step is then refused by name, never dropped.
#[tauri::command]
pub async fn record_step(
    state: State<'_, Option<Arc<StepRecorder>>>,
    request: RecordStepRequest,
) -> Result<RecordStepResponse, SkpError> {
    let Some(recorder) = state.inner().clone() else {
        return Err(SkpError::session_history_unwritable(
            "no per-user data directory is available",
        ));
    };
    tokio::task::spawn_blocking(move || recorder.record_step(request))
        .await
        .unwrap_or_else(|e| Err(SkpError::protocol("record_step_panicked", e.to_string())))
}

/// **Runs on `spawn_blocking`.** One save: the whole project file is written, the machine store's
/// files are written, and the session history takes its moves (`kernel/src/project/mod.rs`) — real
/// IO that no task on the async runtime or the UI thread may wait on. `Projects` is `None` when
/// the per-user data directory could not be resolved at startup; the save is then refused by name,
/// never dropped. `close_dataset` frees the open's project lock: after the host has closed the
/// dataset, it hands [`Projects::release_ended`] to another thread and does not wait for it;
/// `close_dataset`'s own doc has the cases.
#[tauri::command]
pub async fn save_project(
    state: State<'_, Option<Arc<Projects>>>,
    request: SaveProjectRequest,
) -> Result<SaveProjectResponse, SkpError> {
    let Some(projects) = state.inner().clone() else {
        return Err(SkpError::project_file_unwritable(
            "no per-user data directory is available",
        ));
    };
    tokio::task::spawn_blocking(move || projects.save_project(request))
        .await
        .unwrap_or_else(|e| Err(SkpError::protocol("save_project_panicked", e.to_string())))
}

/// **Runs on `spawn_blocking`**, as `save_project` does: the reopen reads and writes files, opens
/// the data, and can wait on the mutex in [`Projects`] that a save or a release holds. On `opened`
/// it starts the pool-lease poll as `open_dataset` does, under the same `cfg`, when `Pages::settle`
/// has noted the name on the current page. If that page's end has already run when the poll starts,
/// the poll ends at its first tick, which finds no such dataset. The command passes the page gate
/// after the `Projects` check and before the reopen, and notes the open on its page, as
/// `open_dataset` does (ADR-037).
#[cfg_attr(
    not(any(debug_assertions, feature = "measure-build")),
    allow(unused_variables)
)]
#[tauri::command]
pub async fn open_project(
    app: tauri::AppHandle,
    host: State<'_, Arc<SkpHost>>,
    state: State<'_, Option<Arc<Projects>>>,
    pages: State<'_, Arc<Pages>>,
    request: OpenProjectRequest,
) -> Result<OpenProjectResponse, SkpError> {
    let Some(projects) = state.inner().clone() else {
        return Err(SkpError::project_machine_store_failed(
            "no per-user data directory is available",
        ));
    };
    let pages = pages.inner().clone();
    let ticket = pages.admit(&request.cancel_key).await?;
    let reopening = projects.clone();
    let result = tokio::task::spawn_blocking(move || reopening.open_project_command(request))
        .await
        .unwrap_or_else(|e| Err(SkpError::protocol("open_project_panicked", e.to_string())));
    let name = match &result {
        Ok(OpenProjectResponse::Opened(opened)) => Some(opened.dataset.as_str().to_string()),
        _ => None,
    };
    let settled = pages.settle(ticket, name.as_deref(), host.inner(), Some(projects));
    #[cfg(any(debug_assertions, feature = "measure-build"))]
    if let (Ok(OpenProjectResponse::Opened(opened)), crate::page::Settled::Current) =
        (&result, &settled)
    {
        if let Some(tasks) = app.try_state::<crate::pool_poll::PoolPollTasks>() {
            tasks.start(app.clone(), opened.dataset.as_str().to_string());
        }
    }
    result
}

/// The refusal of a command that needs the session store when no per-user data directory resolves:
/// `skp.session_history_unwritable`'s code and `detail`, and a message of its own, as the cut's is
/// (ADV-2026-11-28-15 item 2). No step is written there, so `record_step`'s message would be untrue.
fn session_store_unusable(detail: &str) -> SkpError {
    SkpError::protocol_with_fields(
        "session_history_unwritable",
        format!("[P6 placeholder] the session store cannot be used: {detail}"),
        [("detail", detail.to_string())],
    )
}

/// A blocking task's result, with a panic as the named refusal.
fn joined<T>(
    run: Result<Result<T, SkpError>, tokio::task::JoinError>,
    name: &str,
) -> Result<T, SkpError> {
    run.unwrap_or_else(|e| Err(SkpError::protocol(name, e.to_string())))
}

/// **Runs on `spawn_blocking`.** Reads each record's history under a lock probe and the data file's
/// place by its metadata. It starts no open, so it is no part of the page gate (ADR-037, Amendment 1).
/// With no recorder (no per-user data directory) it is refused by name.
#[tauri::command]
pub async fn list_recoverable(
    state: State<'_, Option<Arc<StepRecorder>>>,
    request: ListRecoverableRequest,
) -> Result<ListRecoverableResponse, SkpError> {
    let Some(recorder) = state.inner().clone() else {
        return Err(session_store_unusable(
            "no per-user data directory is available",
        ));
    };
    joined(
        tokio::task::spawn_blocking(move || recorder.list_recoverable(request)).await,
        "list_recoverable_panicked",
    )
}

/// **Runs on `spawn_blocking`**, through [`recover_on_page`]. With a null `dataset` it is an open
/// command of its page (ADR-037, Amendment 1), and the pool poll starts only for a name noted on the current
/// page. If that page's end has already run when the poll starts, the poll ends at its first tick,
/// which finds no such dataset. With a handle it opens nothing and takes no part in the gate.
#[cfg_attr(
    not(any(debug_assertions, feature = "measure-build")),
    allow(unused_variables)
)]
#[tauri::command]
pub async fn recover_session(
    app: tauri::AppHandle,
    host: State<'_, Arc<SkpHost>>,
    recorder: State<'_, Option<Arc<StepRecorder>>>,
    projects: State<'_, Option<Arc<Projects>>>,
    pages: State<'_, Arc<Pages>>,
    request: RecoverSessionRequest,
) -> Result<RecoverSessionResponse, SkpError> {
    let Some(recorder) = recorder.inner().clone() else {
        return Err(session_store_unusable(
            "no per-user data directory is available",
        ));
    };
    let (result, settled) = recover_on_page(
        pages.inner(),
        recorder,
        host.inner(),
        projects.inner().clone(),
        request,
    )
    .await;
    #[cfg(any(debug_assertions, feature = "measure-build"))]
    if let (Ok(response), Some(crate::page::Settled::Current)) = (&result, &settled) {
        if let Some(tasks) = app.try_state::<crate::pool_poll::PoolPollTasks>() {
            tasks.start(app.clone(), response.dataset.as_str().to_string());
        }
    }
    result
}

/// `recover_session` on its page: with a handle nothing is gated or settled; with a null `dataset`
/// the open passes the gate under the request's cancel key, and a refusal of the gate is the reply.
pub(crate) async fn recover_on_page(
    pages: &Arc<Pages>,
    recorder: Arc<StepRecorder>,
    host: &Arc<SkpHost>,
    projects: Option<Arc<Projects>>,
    request: RecoverSessionRequest,
) -> (Result<RecoverSessionResponse, SkpError>, Option<Settled>) {
    if request.dataset.is_some() {
        let run = tokio::task::spawn_blocking(move || recorder.recover_session(request));
        return (joined(run.await, "recover_session_panicked"), None);
    }
    let ticket = match pages.admit(&request.cancel_key).await {
        Ok(ticket) => ticket,
        Err(refusal) => return (Err(refusal), None),
    };
    let (result, settled) =
        recover_admitted(pages, ticket, recorder, host, projects, request).await;
    (result, Some(settled))
}

/// The null-`dataset` recover after the gate: the kernel's recover, then `Pages::settle` with the
/// name its open returned, so that a name returned after its page ended is closed by a late close.
pub(crate) async fn recover_admitted(
    pages: &Arc<Pages>,
    ticket: Ticket,
    recorder: Arc<StepRecorder>,
    host: &Arc<SkpHost>,
    projects: Option<Arc<Projects>>,
    request: RecoverSessionRequest,
) -> (Result<RecoverSessionResponse, SkpError>, Settled) {
    let run = tokio::task::spawn_blocking(move || recorder.recover_session(request));
    let result = joined(run.await, "recover_session_panicked");
    let name = result
        .as_ref()
        .ok()
        .filter(|reply| reply.opened.is_some())
        .map(|reply| reply.dataset.as_str().to_string());
    let settled = pages.settle(ticket, name.as_deref(), host, projects);
    (result, settled)
}

/// **Runs on `spawn_blocking`.** Removes one record, and on the kernel's `Ok` writes the binding's
/// own line through `write_host_line` (`lib.rs`). It makes no `Pages` call.
#[tauri::command]
pub async fn discard_recoverable(
    app: tauri::AppHandle,
    state: State<'_, Option<Arc<StepRecorder>>>,
    request: DiscardRecoverableRequest,
) -> Result<DiscardRecoverableResponse, SkpError> {
    let Some(recorder) = state.inner().clone() else {
        return Err(session_store_unusable(
            "no per-user data directory is available",
        ));
    };
    let log = move |level, message| crate::write_host_line(&app, level, message);
    let run = tokio::task::spawn_blocking(move || discard_and_log(&recorder, request, &log));
    joined(run.await, "discard_recoverable_panicked")
}

/// The recorder's discard, and one line when it removed a record. The line is one of two literals
/// of [`discarded_line`], so no text of the page reaches the log through it.
pub(crate) fn discard_and_log(
    recorder: &StepRecorder,
    request: DiscardRecoverableRequest,
    log: &dyn Fn(&'static str, &'static str),
) -> Result<DiscardRecoverableResponse, SkpError> {
    let line = discarded_line(&request.record);
    let reply = recorder.discard_recoverable(request);
    if reply.is_ok() {
        log("info", line);
    }
    reply
}

/// The line a discard writes: it names the record's kind and nothing else of it.
pub(crate) fn discarded_line(record: &str) -> &'static str {
    if record.starts_with("unsaved-") {
        "recovery-discarded kind=unsaved"
    } else {
        "recovery-discarded kind=project"
    }
}

// -------------------------------------------------------------------------------------------
// Binding-local commands — not SKP (SKP-V0.md §4 item 1; ADR-012 H6; ADR-019)
// -------------------------------------------------------------------------------------------

#[derive(serde::Serialize)]
pub struct DataPlaneAttach {
    pub url: String,
    /// Offered in this order to `new WebSocket(url, subprotocols)`: the data-plane's fixed
    /// subprotocol name, then the session credential (`tok.<hex>`), exactly as
    /// `protocol/data-plane/src/session.rs` expects.
    pub subprotocols: [String; 2],
}

/// The one command that ever hands the shell's WebSocket client an endpoint and a credential.
/// **Not SKP** — ADR-012 H6 forbids a transport detail on the semantic API, so this is named,
/// documented and excluded from the command catalog rather than dressed up as an SKP command.
#[tauri::command]
pub fn binding_data_plane_attach(state: State<'_, DataPlaneHandle>) -> DataPlaneAttach {
    DataPlaneAttach {
        url: format!("ws://127.0.0.1:{}/stream", state.port),
        subprotocols: [
            spatial_data_plane::session::SUBPROTOCOL.to_string(),
            format!("tok.{}", state.session.token_for_delivery()),
        ],
    }
}

/// ADR-010 rule 7: a global `error`/`unhandledrejection` handler's output is visible **and**
/// persisted to a log that outlives the session. This is the persistence half; the visible half is
/// a JS-side banner. `level` is free text (`"error"`, `"unhandledrejection"`, `"watchdog"`, …), not
/// a closed enum — instrument surface owes no protocol.
///
/// Both `level` and `message` are the page's text, and each passes through the data plane's
/// `Session::redact` before `SessionLog::append`: every occurrence of the session token's exact
/// text becomes `<redacted>`, so a page line carrying the credential `binding_data_plane_attach`
/// hands out (`tok.<hex>`) is written as `tok.<redacted>`. The token in any other form is not
/// caught (`SessionLog`'s doc).
#[tauri::command]
pub fn binding_log_session_event(
    log: State<'_, SessionLog>,
    handle: State<'_, DataPlaneHandle>,
    level: String,
    message: String,
) {
    log.append_redacted(&handle.session, &level, &message);
}

/// One entry of the pinned, in-tree CRS definition catalog (ADR-026 decision 1(a)), as handed to
/// the shell for display. Mirrors the operator-facing fields of
/// `spatial_engine::crs_catalog::CatalogEntry`; `attribution` (entry 51) is deliberately not
/// surfaced here yet — a follow-up piece, not this one.
#[derive(serde::Serialize)]
pub struct CrsCatalogEntry {
    pub id: String,
    pub authority: String,
    pub code: u32,
    pub name: String,
    /// The full PROJJSON definition text, exactly as stored — displayed in full, never
    /// summarized, before an operator may choose it (ADR-026 decision 1(a): "displayed in full
    /// before assertion, never selected silently").
    pub definition: String,
    /// The definition's own sha256, lowercase hex — what a returned `catalog:<id>@sha256:…`
    /// provenance string's suffix is drawn from (`spatial_engine::crs_catalog`).
    pub hash: String,
}

/// The pinned CRS definition catalog, read-only, for the shell's remediation UI (`NEXT-CUT.md` P3)
/// to display in full before an operator asserts a CRS. **Not SKP** — ADR-026's catalog is host UI
/// furniture (a fixed, compiled-in list an operator picks from), not semantic API surface; giving
/// it its own SKP command would need its own version discussion the same way any other
/// request/response shape change on that protocol would (SKP-V0.md §4 item 1). No caching here:
/// the catalog is static, compiled-in data (`spatial_engine::crs_catalog`'s own `OnceLock`, parsed
/// once per process already) — a second cache on top of that would be cleverness this data does
/// not need.
#[tauri::command]
pub fn binding_crs_catalog() -> Vec<CrsCatalogEntry> {
    spatial_engine::crs_catalog::entries()
        .iter()
        .map(|e| CrsCatalogEntry {
            id: e.id.clone(),
            authority: e.authority.clone(),
            code: e.code,
            name: e.name.clone(),
            definition: e.definition.clone(),
            hash: e.hash.clone(),
        })
        .collect()
}

/// The OS file picker (docs/03; this cut's admission flow starts here). **Not SKP**: SKP's
/// `open_dataset` takes a path already chosen — it has no opinion about how the caller got one, and
/// a picker is squarely UI, which docs/02 keeps out of the protocol.
#[tauri::command]
pub async fn binding_pick_file(app: tauri::AppHandle) -> Result<Option<String>, String> {
    let (tx, rx) = tokio::sync::oneshot::channel();
    app.dialog()
        .file()
        .add_filter("GeoParquet", &["parquet"])
        .pick_file(move |picked| {
            let _ = tx.send(picked);
        });
    let picked = rx
        .await
        .map_err(|e| format!("file picker channel closed: {e}"))?;
    Ok(picked.map(|p| p.to_string()))
}

/// The title of the native project-folder picker: S2, the advisor's wording under the human's delegation of 2026-11-13 (ADV-2026-11-21-14 item 2).
const PROJECT_FOLDER_PICKER_TITLE: &str = "Choose the project folder";

/// The OS folder picker for a project folder: the folder of an open's first save (`save_project`),
/// and the folder a reopen opens (`open_project`). **Not SKP**, for the same reason as
/// [`binding_pick_file`]: both commands take a folder already chosen, and how the caller got one is
/// UI. The folder this returns never comes from the page: the dialog is native, and `None` means
/// the operator cancelled.
#[tauri::command]
pub async fn binding_pick_project_folder(app: tauri::AppHandle) -> Result<Option<String>, String> {
    let (tx, rx) = tokio::sync::oneshot::channel();
    app.dialog()
        .file()
        .set_title(PROJECT_FOLDER_PICKER_TITLE)
        .pick_folder(move |picked| {
            let _ = tx.send(picked);
        });
    let picked = rx
        .await
        .map_err(|e| format!("folder picker channel closed: {e}"))?;
    Ok(picked.map(|p| p.to_string()))
}

// -------------------------------------------------------------------------------------------
// The publish seam — binding-local, never SKP; see `crate::publish`'s module docs for the design.
// -------------------------------------------------------------------------------------------

/// The inputs the three export-flow commands share. The outer `Err` is an unknown dataset, a command
/// error; the inner `Err` is the viewer's own refusal, which the caller returns as its outcome's
/// `Refused` (RELEASE-0.1 item 3: the packaged resource directory first, the dev tree as a fallback).
fn export_inputs(
    app: &tauri::AppHandle,
    host: &SkpHost,
    dataset_handle: &str,
    style_doc: String,
    scope: PublishScope,
    filter_active: bool,
) -> Result<Result<ExportInputs, String>, String> {
    let dataset = host
        .catalog()
        .get(dataset_handle)
        .ok_or_else(|| format!("unknown dataset `{dataset_handle}`"))?;
    let viewer = publish::bundled_viewer(app.path().resource_dir().ok().as_deref());
    Ok(viewer.map(|(v, l)| ExportInputs::new(dataset, style_doc, scope, filter_active, v, l)))
}

/// **Read-only.** Composes what an export would hold and a digest of it; the page passes the digest back
/// to `binding_publish_export`. Runs on `spawn_blocking`. It mints no grant, stashes no attempt, opens
/// no picker, pins nothing, opens no audit log and writes no file (H-a; ADR-024's appended note).
#[tauri::command]
pub async fn binding_publish_summary(
    app: tauri::AppHandle,
    host: State<'_, Arc<SkpHost>>,
    dataset_handle: String,
    style_doc: String,
    scope: PublishScope,
    filter_active: bool,
) -> Result<SummaryOutcome, String> {
    let inputs = match export_inputs(
        &app,
        &host,
        &dataset_handle,
        style_doc,
        scope,
        filter_active,
    )? {
        Ok(inputs) => inputs,
        Err(message) => return Ok(SummaryOutcome::Refused { message }),
    };
    tokio::task::spawn_blocking(move || publish::summary(&inputs))
        .await
        .map_err(|e| format!("binding_publish_summary panicked: {e}"))
}

/// Opens the **native** Save picker on the host, given the calling window as its parent (no destination or path crosses from JS; if a handle of the window cannot be had, as when the window has closed during this call, the plugin's `set_parent` keeps no parent and says nothing, and the picker opens unowned) and passes its
/// answer, and only that, to `publish::run_export`, where every later step lives: the taken-name
/// pre-check, the digest comparison, the pin, the grant minted for exactly the picked destination, and
/// the boundary with the picker's approval. The accept of the picker is the approval; nothing is
/// remembered between the summary and this call. Every progress event carries the host-made
/// `publish::prepare_cancel_key`, which the page's Cancel passes to `binding_publish_cancel`.
///
/// `filter_active` is carried as the summary command carries it: the filter-scope sentence and the
/// digest depend on it, and the shell's own SQL filter is tracked in JS only.
///
/// The current page's number is taken first, before the inputs and the picker, and `run_export` gets a
/// check of it and the one fixed session-log line it may write (G3 Amendment 13; ADV-2026-12-12-02).
#[tauri::command]
#[allow(clippy::too_many_arguments)]
pub async fn binding_publish_export(
    app: tauri::AppHandle,
    window: tauri::Window,
    host: State<'_, Arc<SkpHost>>,
    grants: State<'_, Arc<Mutex<GrantSet>>>,
    running: State<'_, Arc<RunningPublishes>>,
    pages: State<'_, Arc<Pages>>,
    dataset_handle: String,
    style_doc: String,
    scope: PublishScope,
    filter_active: bool,
    summary_digest: String,
) -> Result<ExportOutcome, String> {
    let page = pages.current_page();
    let inputs = match export_inputs(
        &app,
        &host,
        &dataset_handle,
        style_doc,
        scope,
        filter_active,
    )? {
        Ok(inputs) => inputs,
        Err(message) => return Ok(ExportOutcome::Refused { message }),
    };
    let (tx, rx) = tokio::sync::oneshot::channel();
    app.dialog()
        .file()
        .set_file_name(&inputs.dataset_name)
        .set_title(publish::EXPORT_PICKER_TITLE)
        .set_parent(&window)
        .save_file(move |picked| {
            let _ = tx.send(picked);
        });
    let picked = rx
        .await
        .map_err(|e| format!("destination picker channel closed: {e}"))?
        .and_then(|p| p.into_path().ok());
    let key = publish::prepare_cancel_key(&dataset_handle);
    let (grants, running) = (grants.inner().clone(), running.inner().clone());
    let (pages, log_app) = (pages.inner().clone(), app.clone());
    publish::run_export(
        running,
        grants,
        key,
        inputs,
        summary_digest,
        picked,
        move || pages.current_page() == page,
        move |level, message| crate::log_fixed_line(&log_app, level, message),
        move |event| {
            // Best-effort: an instrument stream, never a side effect the export's own outcome depends on.
            let _ = app.emit(publish::PUBLISH_PROGRESS_EVENT, event);
        },
    )
    .await
}

/// The Cancel-publish control's own seam (`NEXT-CUT.md` P2 item 3: "wires to the CancelToken seam
/// if present; if absent host-side, add the minimal token" — P1 left none; this piece adds it,
/// [`RunningPublishes`]). `true` iff a running publish for this `attempt_id` (the key the page computes for a dataset, `prepare_cancel_key`: no attempt is minted) was found and
/// cancelled; `false` is not an error (already finished, or a key this registry never held —
/// `RunningPublishes::cancel`'s own doc comment).
#[tauri::command]
pub fn binding_publish_cancel(
    running: State<'_, Arc<RunningPublishes>>,
    attempt_id: String,
) -> bool {
    running.cancel(&attempt_id)
}

// -------------------------------------------------------------------------------------------
// E2E TEST SEAM (`frontends/shell/e2e/publish.mjs`) — dev builds only, compiled out of a release build
// entirely, not merely runtime-gated.
// -------------------------------------------------------------------------------------------

/// **Stands in for both the native Save picker and the approving click, and nothing else.** WebView2's
/// own save-dialog chrome has no CDP-reachable automation path (`e2e/README.md`'s "Evidence class"
/// paragraph), so this takes `destination` as the picker's answer and passes it, as
/// `Some(PathBuf)`, to the **identical** `publish::run_export` the real command calls: every later step
/// runs there, so the seam cannot skip the taken-name pre-check, the digest comparison or the withheld
/// answer (§8 item 4), and the grant is still minted host-side from that destination (F-5). **An E2E
/// run through this seam does not exercise the native picker** — only the operator's walkthrough does.
///
/// **Compiled out of a release build, not merely runtime-gated**: `#[cfg(debug_assertions)]` here
/// AND on this command's own entry in `lib.rs`'s `generate_handler!` list means `tauri build`'s
/// default (release) profile never emits this match arm at all — `tauri-macros`' own `Handler`
/// codegen applies each list item's attributes to its generated match arm
/// (`#(#attrs)* #command_name_macros => …wrapper!(…)`), so a `cfg` attribute here genuinely removes
/// the arm rather than merely disabling it at runtime — the same guarantee `npm run build` gives
/// the JS-side `openPath` hook (verified against `tauri-macros-2.6.3/src/command/handler.rs`
/// directly while writing this, not assumed).
///
/// **Known limitation, the same shape ADR-020 named for `cfg!(debug_assertions)`/
/// `#[cfg(debug_assertions)]` idioms in this crate**: this attribute is true for `tauri build
/// --debug` as well as `cargo tauri dev` — a *packaged* debug build would still carry this seam,
/// letting any page script on that build supply an arbitrary destination with no native picker in
/// the way. Not exercised or closed by this piece; named so it cannot be missed.
///
/// *[dated correction, 2026-09-07: this comment used to cross-reference "`lib.rs`'s
/// `webview_origin` selector" as the same idiom's other instance — that selector no longer exists;
/// ADR-020 Amendment 1 replaced it with a webview-URL-derived origin, so it is no longer an example
/// of a `cfg!(debug_assertions)`-under-`--debug` mismatch. This command's own
/// `#[cfg(debug_assertions)]` gate is unaffected by that amendment and remains exactly the
/// limitation described above.]*
///
/// *[dated correction, 2026-09-08: the 2026-09-07 correction above described the origin as
/// "webview-URL-derived" — superseded again the same cut, on the human's ruling on
/// `DECISIONS-PENDING.md` entry 55 = "(b)": ADR-020 Amendment 1 was rewritten to a pure CONFIG
/// mirror (`origin::expected_origin_from_config`, called from `lib.rs`'s `setup()`), which never
/// reads the webview at all before `serve()` starts — a post-load self-check (`lib.rs`'s
/// `on_page_load` hook) asserts against the webview afterward, but does not select from it. This
/// command's own `#[cfg(debug_assertions)]` gate is unaffected by that rewrite either, and remains
/// exactly the limitation described above.]*
#[cfg(debug_assertions)]
#[tauri::command]
#[allow(clippy::too_many_arguments)]
pub async fn binding_publish_export_e2e_destination(
    app: tauri::AppHandle,
    host: State<'_, Arc<SkpHost>>,
    grants: State<'_, Arc<Mutex<GrantSet>>>,
    running: State<'_, Arc<RunningPublishes>>,
    pages: State<'_, Arc<Pages>>,
    dataset_handle: String,
    style_doc: String,
    scope: PublishScope,
    filter_active: bool,
    summary_digest: String,
    destination: String,
) -> Result<ExportOutcome, String> {
    let page = pages.current_page();
    let inputs = match export_inputs(
        &app,
        &host,
        &dataset_handle,
        style_doc,
        scope,
        filter_active,
    )? {
        Ok(inputs) => inputs,
        Err(message) => return Ok(ExportOutcome::Refused { message }),
    };
    let key = publish::prepare_cancel_key(&dataset_handle);
    let (grants, running) = (grants.inner().clone(), running.inner().clone());
    let picked = Some(std::path::PathBuf::from(destination));
    let (pages, log_app) = (pages.inner().clone(), app.clone());
    publish::run_export(
        running,
        grants,
        key,
        inputs,
        summary_digest,
        picked,
        move || pages.current_page() == page,
        move |level, message| crate::log_fixed_line(&log_app, level, message),
        move |event| {
            let _ = app.emit(publish::PUBLISH_PROGRESS_EVENT, event);
        },
    )
    .await
}

// -------------------------------------------------------------------------------------------
// Tests: what the session log's binding writes, through the `SessionLog` method its body calls,
// and a scan of this file for that call
// -------------------------------------------------------------------------------------------

#[cfg(test)]
mod tests {
    use std::path::Path;

    use spatial_data_plane::session::REDACTED;
    use spatial_data_plane::Session;

    use crate::state::SessionLog;

    /// A real `Session` of its own and a real `SessionLog` in a fresh folder of its own, made as
    /// `publish.rs`'s `workspace` makes one: the log's file name has one-second resolution
    /// (`SessionLog::open`).
    fn session_log(name: &str) -> (Session, SessionLog) {
        let dir = std::env::temp_dir()
            .join("spatial-ide-shell-session-log-tests")
            .join(std::process::id().to_string())
            .join(name);
        let _ = std::fs::remove_dir_all(&dir);
        let log = SessionLog::open(&dir).unwrap();
        let session = Session::with_origin("http://tauri.localhost".to_string()).unwrap();
        (session, log)
    }

    #[test]
    fn a_session_log_folder_is_the_test_runs_own() {
        let (_session, log) = session_log("own");
        let want = std::env::temp_dir()
            .join("spatial-ide-shell-session-log-tests")
            .join(std::process::id().to_string())
            .join("own");
        assert_eq!(log.path.parent(), Some(want.as_path()), "not the run's own");
    }

    /// A line after its `<unix-ms>` stamp and the space, its LF kept.
    fn after_stamp(line: &str) -> &str {
        let (ms, rest) = line.split_once(' ').unwrap();
        assert!(!ms.is_empty() && ms.bytes().all(|b| b.is_ascii_digit()));
        rest
    }

    /// What no line may hold but its final LF: a Unicode Cc, a Bidi_Control character, U+2028 or
    /// U+2029.
    fn hidden(c: char) -> bool {
        c.is_control()
            || matches!(
                c,
                '\u{061C}' | '\u{200E}' | '\u{200F}' | '\u{202A}'..='\u{202E}'
            )
            || matches!(c, '\u{2066}'..='\u{2069}' | '\u{2028}' | '\u{2029}')
    }

    // Each test checks `leaks_into` with `assert!` before any `assert_eq!` on a line, so that a
    // failure prints no token.

    #[test]
    fn a_token_in_the_pages_message_never_reaches_the_session_log() {
        let (session, log) = session_log("k1");
        let credential = format!("tok.{}", session.token_for_delivery());
        let message = format!("offered {credential}, then {credential}.");
        log.append_redacted(&session, "error", &message);
        let text = std::fs::read_to_string(&log.path).unwrap();
        assert!(!session.leaks_into(&text));
        let lines: Vec<&str> = text.split_inclusive('\n').collect();
        assert_eq!(lines.len(), 1);
        let expected = format!("error offered tok.{REDACTED}, then tok.{REDACTED}.\n");
        assert_eq!(after_stamp(lines[0]), expected);
    }

    #[test]
    fn a_token_in_the_pages_level_never_reaches_the_session_log() {
        let (session, log) = session_log("k2");
        let credential = format!("tok.{}", session.token_for_delivery());
        let level = format!("watchdog:{credential}:end");
        log.append_redacted(&session, &level, "the page's message");
        let text = std::fs::read_to_string(&log.path).unwrap();
        assert!(!session.leaks_into(&text));
        let lines: Vec<&str> = text.split_inclusive('\n').collect();
        assert_eq!(lines.len(), 1);
        let expected = format!("watchdog:tok.{REDACTED}:end the page's message\n");
        assert_eq!(after_stamp(lines[0]), expected);
    }

    #[test]
    fn a_control_character_in_the_pages_text_never_breaks_the_session_log_line() {
        let (session, log) = session_log("k3");
        let credential = format!("tok.{}", session.token_for_delivery());
        let level = "lv\r\u{7}\u{202E}\u{2028}\nend";
        let message = format!("msg\r\u{7}\u{202E}\u{2028}\n{credential}");
        log.append_redacted(&session, level, &message);
        log.append_redacted(&session, "info", "a plain line, as before");
        let text = std::fs::read_to_string(&log.path).unwrap();
        // The line count first: two lines, each ending in its one LF.
        assert_eq!(text.matches('\n').count(), 2);
        assert!(text.ends_with('\n'));
        assert!(!session.leaks_into(&text));
        let lines: Vec<&str> = text.split_inclusive('\n').collect();
        for line in &lines {
            assert!(!line[..line.len() - 1].chars().any(hidden));
        }
        let r = '\u{FFFD}';
        let expected = format!("lv{r}{r}{r}{r}\\nend msg{r}{r}{r}{r}\\ntok.{REDACTED}\n");
        assert_eq!(after_stamp(lines[0]), expected);
        assert_eq!(after_stamp(lines[1]), "info a plain line, as before\n");
    }

    /// A line-oriented text scan of this file's lines above its test module, as K-4 below: from the line that opens `binding_publish_export` to the next line that starts with `pub `, at least one line that does not start with `//` holds `.set_parent(`. It shows that the call is written. It does not show that the argument is the calling window, nor that the dialog gets an owner. The call's text inside a `/* */` block, in a string literal, or in a comment that follows code on its line still meets it.
    /// RECORDED MUTATION M-PARENT: the set_parent call removed. Predicted: this test fails by name.
    /// RECORDED MUTATION M-PARENT-C: the set_parent call commented out with `//`. Predicted: this test fails by name.
    #[test]
    fn the_publish_export_save_picker_is_given_the_calling_window_as_its_parent() {
        let text = include_str!("commands.rs");
        let lines: Vec<&str> = text.lines().collect();
        let tests_at = lines
            .windows(2)
            .position(|w| w[0].trim() == "#[cfg(test)]" && w[1].trim() == "mod tests {")
            .expect("commands.rs has no `#[cfg(test)]` and `mod tests {` pair");
        let product = &lines[..tests_at];
        let start = product
            .iter()
            .position(|l| l.starts_with("pub async fn binding_publish_export("))
            .expect("commands.rs no longer defines binding_publish_export");
        let end = start
            + 1
            + product[start + 1..]
                .iter()
                .position(|l| l.starts_with("pub "))
                .unwrap_or(product.len() - start - 1);
        assert!(
            product[start..end]
                .iter()
                .any(|l| !l.trim_start().starts_with("//") && l.contains(".set_parent(")),
            "binding_publish_export's body no longer calls .set_parent( on the Save picker"
        );
    }

    /// K-4: a presence scan of this file, after `tests/sole_caller_scan.rs`. It reads
    /// `src/commands.rs` from the crate's manifest folder at the test's run, as that file reads
    /// `src/publish.rs`, and looks only at the lines above this module's `#[cfg(test)]` and
    /// `mod tests {` pair. It shows that `binding_log_session_event`'s lines, from its `fn` line to
    /// the first line that is `}` alone, hold the call of `SessionLog::append_redacted` with the
    /// handle's session and the page's two texts, and that no other line calls `.append(`.
    ///
    /// The precedent's two limits, restated rather than assumed: this is a **line-oriented text
    /// scan** (an aliased import, a call split across lines or unusual spacing would defeat it),
    /// and it says nothing about callers **outside** this file (`lib.rs` and `pool_poll.rs` call
    /// `append` with the host's own lines, and are out of its reach by design). As in the
    /// precedent, only a line that starts with `//` is skipped as a comment, so a call inside a
    /// `/* */` block, or any other type's `.append(`, is a false offender, noise rather than a
    /// silent pass. A call written in path form, `SessionLog::append(&log, ..)`, holds no
    /// `.append(` and is not seen. The presence check fails the other way: the call's text inside
    /// a `/* */` block or a string literal, on a line of the binding's, meets it. That is a silent
    /// pass, and K-1 to K-3 do not catch it, since they call the method and not the binding. It
    /// shows the call is written, not what it writes: K-1 to K-3 show that.
    #[test]
    fn the_session_log_binding_calls_append_redacted_and_no_other_line_here_calls_append() {
        let path = Path::new(env!("CARGO_MANIFEST_DIR")).join("src/commands.rs");
        let text = std::fs::read_to_string(&path).unwrap();
        let lines: Vec<&str> = text.lines().collect();
        let tests_at = lines
            .windows(2)
            .position(|w| w[0].trim() == "#[cfg(test)]" && w[1].trim() == "mod tests {")
            .expect("commands.rs has no `#[cfg(test)]` and `mod tests {` pair");
        let product = &lines[..tests_at];
        let code = |line: &str| !line.trim_start().starts_with("//");

        let start = product
            .iter()
            .position(|l| l.contains("pub fn binding_log_session_event("))
            .expect("commands.rs no longer defines binding_log_session_event");
        let end = start
            + product[start..]
                .iter()
                .position(|l| *l == "}")
                .expect("binding_log_session_event has no closing `}` line");
        let call = "log.append_redacted(&handle.session, &level, &message)";
        assert!(
            product[start..end]
                .iter()
                .any(|l| code(l) && l.contains(call)),
            "binding_log_session_event's body no longer calls {call}"
        );

        let offenders: Vec<String> = product
            .iter()
            .enumerate()
            .filter(|(_, l)| code(l) && l.contains(".append("))
            .map(|(n, l)| format!("commands.rs:{}: {}", n + 1, l.trim()))
            .collect();
        assert!(
            offenders.is_empty(),
            "a line of commands.rs outside its tests calls append:\n{}",
            offenders.join("\n")
        );
    }

    // RECORDED MUTATION for T-7: in `discarded_line`, Old `if record.starts_with("unsaved-") {`, New `if !record.starts_with("unsaved-") {`. Expected failure: T-7, at its first assertion; T-6.
    #[test]
    fn the_discarded_kind_is_unsaved_for_an_unsaved_name_and_project_for_any_other() {
        let unsaved = format!("unsaved-{}", "0".repeat(32));
        assert_eq!(
            super::discarded_line(&unsaved),
            "recovery-discarded kind=unsaved"
        );
        assert_eq!(
            super::discarded_line(&"0".repeat(32)),
            "recovery-discarded kind=project"
        );
    }

    /// RECORDED MUTATION for T-1: `discard_recoverable` removed from `generate_handler!`. Expected failure: T-1.
    /// T-1: a text scan, as K-4's. `lib.rs`'s handler list names the three commands, each is an async
    /// command, and the blocking work is in a `spawn_blocking` closure of the function that does it.
    #[test]
    fn the_three_recovery_commands_are_registered_and_run_off_the_main_thread() {
        let read = |name: &str| {
            std::fs::read_to_string(Path::new(env!("CARGO_MANIFEST_DIR")).join("src").join(name))
                .unwrap()
        };
        let (lib, commands) = (read("lib.rs"), read("commands.rs"));
        for name in ["list_recoverable", "recover_session", "discard_recoverable"] {
            let entry = format!("commands::{name},");
            assert!(
                lib.lines().any(|l| l.trim() == entry),
                "{name} is not in generate_handler!"
            );
            assert!(
                commands.contains(&format!("pub async fn {name}(")),
                "{name} is not an async command"
            );
        }
        for name in [
            "list_recoverable",
            "recover_admitted",
            "recover_on_page",
            "discard_recoverable",
        ] {
            let start = commands
                .find(&format!("fn {name}("))
                .unwrap_or_else(|| panic!("no fn {name}"));
            let body = &commands[start..];
            let body = &body[..body.find("\n}\n").expect("a closing brace line")];
            assert!(
                body.contains("spawn_blocking("),
                "{name} does not use spawn_blocking"
            );
        }
    }
}
