// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! `frontends/shell/src-tauri` — the walking skeleton's process (docs/07 Prototype-completion cut
//! 1, architect review 2026-08-09, `protocol/skp/SKP-V0.md`).
//!
//! **One process, no sidecar** (ADR-019 design note D2.1): this crate owns the `Arc<Catalog>`, the
//! ticket registry, and `spatial_data_plane::serve()` — exactly what `kernel/src/main.rs`'s
//! `slice-host` binary already does, replacing that binary's `main`, not adding a tier. The Tauri
//! command layer and the WebSocket data plane share the identical `Arc<Catalog>` /
//! `Arc<StreamRegistry>` via `SkpHost::catalog()`/`SkpHost::tickets()`.
//!
//! **Contains no logic of its own.** `commands.rs` is decode → call `SkpHost` → serialize;
//! everything semantic lives in `kernel::skp` and below it. The one exception is lifecycle
//! bookkeeping (ADR-037, `page.rs`): the page-load hook below ends a replaced page's opens through
//! calls the kernel already has, and the open commands wait at the page gate, so that a reload does
//! not leave the old page's opens, and their project locks, held. It maps a fact only the host sees
//! and decides nothing about data. See `docs/02`'s "frontends: clients only, no logic" and this
//! crate's exclusion from the Cargo workspace (root `Cargo.toml`), which is the structural
//! enforcement of that rule.

mod commands;
mod origin;
mod page;
mod publish;
// Entry-40 empirical producer pass instrument (`pool_poll.rs`'s own module doc has the full
// account): compiled in under EITHER a plain dev/test build OR the measure-build feature -- the
// union of both, not an existing single-condition precedent (`pool_poll.rs`'s module doc explains
// why) -- never in a plain release build. Every reference to this module elsewhere in the crate
// (`lib.rs`'s `setup`, `commands.rs`'s `open_dataset`/`close_dataset`) is gated identically.
#[cfg(any(debug_assertions, feature = "measure-build"))]
mod pool_poll;
mod state;
mod webview_chrome;

use std::sync::{Arc, Mutex};

use spatial_data_plane::{serve, DataPlaneConfig};
use spatial_kernel::permission::GrantSet;
use spatial_kernel::project::store::projects_root;
use spatial_kernel::project::Projects;
use spatial_kernel::session_history::{default_root, StepRecorder};
use spatial_kernel::skp::SkpHost;
use spatial_kernel::{Catalog, EngineSourceFactory};
use tauri::{Emitter, Manager};
use tauri_plugin_dialog::{DialogExt, MessageDialogKind};

use state::{DataPlaneHandle, SessionLog};

/// ADR-020 Amendment 1 condition 4 (fail closed) + the reviewer-gate remediation on that
/// amendment: refusing to start must be **logged** and **visible**, not silent. Silent was never
/// acceptable as `setup()`'s existing `panic!`/`.expect(...)` idiom (elsewhere in this closure)
/// would have been for THIS failure class specifically, because a plain release build has no
/// console at all (`main.rs`'s `windows_subsystem = "windows"`), so a panic's message reaches
/// nowhere a person would ever see it.
///
/// Order: **log** to the session log (so the failure survives after the dialog is dismissed and
/// the process exits) → **eprintln** (still useful under `tauri dev`, where a console exists) →
/// a **blocking** native error dialog through the already-registered `tauri_plugin_dialog` plugin,
/// naming the condition → `std::process::exit(1)`. Fail-closed stays (the process never starts);
/// silence goes.
///
/// This is a direct, host-side call on the setup thread — **not** a `#[tauri::command]` — so
/// ADR-027 decision 4's unclassified-command build-time scan (every registered command must be
/// display-classified, or the build fails) does not apply to it: there is no new command here for
/// that scan to see.
///
/// **This relies on `blocking_show()` on the setup thread, which is also the main thread — a
/// reliance stated here, not hidden (architect B2 = reviewer S3).** `tauri-plugin-dialog`
/// **2.7.2**'s own doc comment on `blocking_show()` (`src/lib.rs:355-356`), quoted verbatim:
///
/// > This is a blocking operation,
/// > and should *NOT* be used when running on the main thread context.
///
/// `setup()` (this function's only caller) runs on the main thread: `App::run` — the method
/// `.run(tauri::generate_context!())` at the bottom of this file resolves to — records
/// `main_thread_id` as the thread that calls it (`tauri-2.11.5/src/app.rs:1367`) and then invokes
/// `setup()` from inside `RuntimeRunEvent::Ready`'s handler on that same thread
/// (`tauri-2.11.5/src/app.rs:1422-1426`). The reviewer's own traced call chain from there, each
/// link verified against the pinned crate version: `blocking_show()` calls `AppHandle::
/// run_on_main_thread`, which reaches `tauri-runtime-wry` **2.11.4**'s `send_user_message`
/// (`src/lib.rs:239-248`) — when called FROM the main thread (as here), it runs the queued closure
/// **inline**, synchronously, rather than posting it to the event loop for a later pump. That
/// closure (`tauri-plugin-dialog-2.7.2/src/desktop.rs:222-225`) then itself calls
/// `std::thread::spawn` (`:225`) so the actual dialog display happens off the main thread; `rfd`
/// **0.16.0**'s own Windows backend does the same one level deeper
/// (`src/backend/win_cid/thread_future.rs:26`, `std::thread::spawn` again) to show the native message
/// box. `blocking_show()`'s own blocking `rx.recv()` (the `blocking_fn!` macro, `src/lib.rs:71-80`)
/// therefore waits on a channel fed from a thread two levels removed from the main thread, not on
/// anything requiring the main thread's own event loop to be pumping — which is why this has not
/// been observed to hang under `tauri dev` (§(f) below). **The residual, stated honestly:**
/// condition (4)'s refusal path has never been exercised on a PACKAGED (`tauri build`) artifact,
/// where a hang here would be silent — `main.rs`'s `windows_subsystem = "windows"` applies under
/// `not(debug_assertions)`, so there is no console for even the `eprintln!` above to reach. The
/// log-first ordering (this function logs before it dialogs) is what survives a silent hang: the
/// session log still carries the refusal even if the dialog itself never becomes visible. A
/// deliberate exercise of this path on a packaged artifact is a Part M candidate, at the human's
/// discretion — not undertaken by this piece.
fn refuse_to_start<R: tauri::Runtime>(app: &tauri::App<R>, log: &SessionLog, message: &str) -> ! {
    log.append("error", message);
    eprintln!("[spatial-ide-shell] REFUSING TO START: {message}");
    app.dialog()
        .message(message)
        .title("Spatial IDE could not start")
        .kind(MessageDialogKind::Error)
        .blocking_show();
    std::process::exit(1);
}

/// The one failure that can happen BEFORE a [`SessionLog`] exists to log to (reviewer S2):
/// `SessionLog::open` failing was previously a bare `panic!`, invisible in a release build for the
/// same reason [`refuse_to_start`]'s own doc comment gives (no console: `main.rs`'s
/// `windows_subsystem = "windows"`). Same shape as [`refuse_to_start`] minus the log line — there
/// is nothing to log this particular failure into, so the comment says so rather than pretending
/// otherwise. Kept as a separate function (rather than `refuse_to_start` taking an
/// `Option<&SessionLog>`) so every OTHER call site, which always has a real, already-opened log,
/// cannot accidentally take the "nothing to log to" path.
fn refuse_to_start_before_log<R: tauri::Runtime>(app: &tauri::App<R>, message: &str) -> ! {
    eprintln!("[spatial-ide-shell] REFUSING TO START (no session log exists yet to log this to): {message}");
    app.dialog()
        .message(message)
        .title("Spatial IDE could not start")
        .kind(MessageDialogKind::Error)
        .blocking_show();
    std::process::exit(1);
}

/// ADR-020 Amendment 1 (rewritten 2026-09-08): the origin pinned by the config mirror
/// (`origin::expected_origin_from_config`) at `setup()` time, exactly as passed into
/// `DataPlaneConfig::expected_origin` — managed so the post-load self-check
/// (`on_page_load` below) can compare the webview's *actual* URL against it. Read-only after
/// `setup()` manages it: nothing here, and nothing in the self-check that reads it, ever writes a
/// new value back into it or into `DataPlaneConfig` — an ASSERTION, never a second selection (the
/// human's ruling on `DECISIONS-PENDING.md` entry 55; `AI_DEVELOPMENT.md`'s "Never block or pump
/// inside Tauri's `setup()`" mechanic, `AI_DEVELOPMENT.md`).
struct PinnedOrigin {
    origin: String,
    /// The window label the self-check scopes itself to (`tauri.conf.json`'s
    /// `app.windows[0].label`, the same one the config mirror's own `use_https` input is read
    /// from) — a page-load event for any other webview is not this process's main window and is
    /// silently skipped. This crate creates exactly one window in every build mode today
    /// (including `measure-build`'s own block below, which builds the SAME configured window
    /// rather than a second one), so this scoping is defensive rather than load-bearing in
    /// practice.
    window_label: String,
}

/// The event name `on_page_load`'s self-check emits on a mismatch — the single source both this
/// file's `app.emit` call and the frontend's `listen(...)` call (`diagnostics/originSelfCheck.ts`)
/// must agree on.
const ORIGIN_SELF_CHECK_MISMATCH_EVENT: &str = "origin-self-check-mismatch";

/// Payload for [`ORIGIN_SELF_CHECK_MISMATCH_EVENT`] — mirrors
/// `diagnostics/originSelfCheck.ts`'s discriminated `OriginSelfCheckPayload` union field-for-field,
/// tagged on `kind`.
///
/// **Reviewer S5: a `Webview::url()`/normalisation FAILURE is typed distinctly from a genuine
/// MISMATCH.** An unreadable actual origin does not mean the pinned origin is wrong — only that
/// this one check could not confirm it either way; the data plane's own admission still runs
/// against the pinned origin exactly as pinned, unaffected by this check's own inability to read
/// the webview back. Collapsing the two into one "mismatch" state (the pre-fix shape) overclaimed:
/// it told the frontend "the data plane will refuse this session" in a case where it might not.
///
/// **Reviewer S6's alternative — reading `payload.url()` instead of `Webview::url()` — was
/// considered and is deferred, not adopted.** `RELEASE-0.1.md` Amendment 6's "Preregistration —
/// item 1 (b)" names `Webview::url()` specifically ("read `Webview::url()`, normalise, compare to
/// the pinned origin"), and this ADR sits behind the human's security red line: preregistration
/// fidelity is not something this piece may trade away on its own initiative. **The difference
/// between the two reads is a real TOCTOU window, and a benign one (architect advisory, correcting
/// an earlier draft of this paragraph which claimed the two "observe the SAME completed
/// navigation").** `payload.url()` is the URL of the load that fired this event; `Webview::url()`
/// re-reads the webview's live state at call time, and with `csp: null`
/// (`frontends/shell/src-tauri/tauri.conf.json:22`) page script may navigate between the two
/// instants, so they CAN disagree. What that window can do is bounded: this check is an ASSERTION
/// over an origin `setup()` already pinned and nothing ever rewrites, so a navigation landing
/// inside the window can only make the check MORE conservative — report a mismatch or an
/// unverifiable read for a session the data plane still admits exactly as pinned — and can never
/// change what the data plane admits, because no path from here writes back into that decision.
/// Which read the preregistration names therefore remains the only thing that selects between them.
#[derive(serde::Serialize, Clone)]
#[serde(tag = "kind", rename_all = "camelCase")]
enum OriginSelfCheckOutcome {
    /// The webview's actual origin was read and normalised successfully, and differs from the
    /// pinned one — the data plane WILL refuse every stream this session opens.
    Mismatch { pinned: String, actual: String },
    /// `Webview::url()` or `origin::expected_origin_from_url` itself failed. The pinned origin may
    /// still be exactly right; this check simply could not confirm it, and admission is unaffected.
    Unverifiable { pinned: String, error: String },
}

/// The `Started` arm's work (ADR-037; `page.rs`), for the main window's `Started`: it gathers the
/// parts `Pages::page_started` takes and calls it, which starts the old page's end on a thread of
/// its own and returns. It does no wait and no kernel call, and has no panic path: no `unwrap`,
/// `expect`, indexing, `eprintln!` or unchecked arithmetic. The two closures are called on the end's
/// thread, with a clone of the `AppHandle`: the pool stop (under its `cfg`; a no-op otherwise) and
/// the session log's `SessionLog::append`. The handle `page_started` returns is read only by the
/// tests of `page.rs`. When one of the four managed values it reads is missing, it returns without
/// starting an end, and the old page's opens stay held with nothing logged. No path reaches that
/// return: `setup()` manages all four with no condition, `Projects` and `SkpHost` before
/// `PinnedOrigin` and `RunningPublishes` and `Pages` after it, with no call between them that can
/// run this hook, and the arm calls this function only once `PinnedOrigin` is managed.
fn start_page_end(webview: &tauri::Webview) {
    let (Some(pages), Some(host), Some(projects), Some(publishes)) = (
        webview.try_state::<Arc<page::Pages>>(),
        webview.try_state::<Arc<SkpHost>>(),
        webview.try_state::<Option<Arc<Projects>>>(),
        webview.try_state::<Arc<publish::RunningPublishes>>(),
    ) else {
        return;
    };
    let for_poll = webview.app_handle().clone();
    let for_log = for_poll.clone();
    let parts = page::EndParts {
        host: host.inner().clone(),
        projects: projects.inner().clone(),
        publishes: publishes.inner().clone(),
        stop_poll: Box::new(move |name| {
            #[cfg(any(debug_assertions, feature = "measure-build"))]
            if let Some(tasks) = for_poll.try_state::<pool_poll::PoolPollTasks>() {
                tasks.stop(name);
            }
            #[cfg(not(any(debug_assertions, feature = "measure-build")))]
            let _ = (&for_poll, name);
        }),
        log: Box::new(move |level, message| {
            if let Some(session_log) = for_log.try_state::<SessionLog>() {
                session_log.append(level, message);
            }
        }),
    };
    let _ = pages.inner().page_started(parts);
}

/// Appends the open-retry trace line to the session log when there is one, and does nothing otherwise
/// (`governance/forms/kernel/OPEN-TRIED-ONCE-MORE-AFTER-A-NOTIFICATION-BEFORE-ADMISSION-PREREGISTRATION.md`
/// Amendment 2 item 1). The line is `SkpHost::open_under`'s: fixed words and the engine's fixed
/// action label, with no path, handle, session reference or duration. It calls `SessionLog::append`
/// itself, and does not go through `write_host_line`, which takes a literal alone.
fn append_open_retry_trace(log: Option<&SessionLog>, line: &str) {
    if let Some(log) = log {
        log.append("info", line);
    }
}

/// Writes one line to the session log, as the page-end line is written (`start_page_end`). Both texts are `&'static str` on purpose: a text a page holds (a record name, a
/// path, a message) is a `String` and cannot be passed without being leaked, and the one caller, the `discard_recoverable` handler's closure, passes `"info"` and a
/// `discarded_line` literal from `discard_and_log`. The type does not stop a leaked `String` or another crate's literal; a caller with a text that is not a literal of this
/// crate is a stop, not a change of these types (the recovery offer's form, I12 and section 8 item 18).
pub(crate) fn write_host_line(app: &tauri::AppHandle, level: &'static str, message: &'static str) {
    if let Some(session_log) = app.try_state::<SessionLog>() {
        session_log.append(level, message);
    }
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_dialog::init())
        // ADR-020 Amendment 1 (rewritten): the post-load self-check. Registered on the `Builder`
        // (not inside `setup()`) because `Webview<R>` implements `Manager<R>`/`Emitter<R>`, so this
        // closure needs nothing `setup()` alone provides -- it reads managed state
        // (`PinnedOrigin`/`SessionLog`) the SAME way any command does. Tauri calls this once per
        // page-load event, per webview (`tauri::Builder::on_page_load`,
        // `tauri-2.11.5/src/app.rs:1781-1789`: `Fn(&Webview<R>, &PageLoadPayload<'_>)`), for every
        // webview this process ever creates -- filtered below to `PageLoadEvent::Finished` and this
        // process's one main window, after one arm for `PageLoadEvent::Started` that returns first.
        //
        // **The `Started` arm (ADR-037, `page.rs`).** At a `Started` of the main window the page has
        // been replaced, and the arm hands the old page's end to `Pages::page_started`, which starts
        // it on a thread of its own and returns: no wait, no kernel call and no panic path on this
        // thread. The arm reads `PinnedOrigin.window_label` and nothing else from it, writes neither
        // `PinnedOrigin` nor `DataPlaneConfig`, selects no origin and calls nothing in `origin.rs`.
        // The self-check below is unchanged and still runs on `Finished` only.
        //
        // **This can only ever fire after `setup()` has returned.** Page-load events are dispatched
        // by the app's own event loop, which does not begin pumping until `setup()`'s synchronous
        // closure completes (`tauri-2.11.5/src/app.rs:1422-1426`'s `RuntimeRunEvent::Ready`
        // dispatch) -- the exact same reasoning `AI_DEVELOPMENT.md`'s new mechanic states for why a
        // pumped command inside `setup()` was the disproved pump design's own hazard. So every
        // `app.manage(...)` call `setup()` makes (including `PinnedOrigin` and `SessionLog` below)
        // has already run by the time this closure can possibly observe a `Finished` event -- the
        // `try_state` calls below are a defensive `None`-skip, not a real race.
        //
        // **Assertion, never selection**: this closure reads `pinned.origin` but never writes it,
        // never touches `DataPlaneConfig`, and never re-derives an origin to pin -- it only compares
        // the webview's actual URL (normalised with the SAME `origin::expected_origin_from_url` the
        // mirror itself uses) against the value `setup()` already pinned, logs the verdict, and, on
        // a mismatch, emits one typed event so the frontend can render a named state (ADR-027
        // decision 4 untouched: no new Tauri command exists here for its unclassified-command scan
        // to see).
        .on_page_load(|webview, payload| {
            if payload.event() == tauri::webview::PageLoadEvent::Started {
                if let Some(pinned) = webview.try_state::<PinnedOrigin>() {
                    if webview.label() == pinned.window_label {
                        start_page_end(webview);
                    }
                }
                return;
            }
            if payload.event() != tauri::webview::PageLoadEvent::Finished {
                return;
            }
            let Some(pinned) = webview.try_state::<PinnedOrigin>() else {
                return;
            };
            if webview.label() != pinned.window_label {
                return;
            }
            let Some(session_log) = webview.try_state::<SessionLog>() else {
                return;
            };

            let actual = webview
                .url()
                .map_err(|e| e.to_string())
                .and_then(|url| origin::expected_origin_from_url(&url).map_err(|e| e.to_string()));

            match actual {
                Ok(actual) if actual == pinned.origin => {
                    session_log.append(
                        "info",
                        &format!("origin-self-check ok pinned={}", pinned.origin),
                    );
                }
                Ok(actual) => {
                    let line = format!(
                        "origin-self-check MISMATCH pinned={} actual={}",
                        pinned.origin, actual
                    );
                    session_log.append("error", &line);
                    eprintln!("[spatial-ide-shell] {line}");
                    let _ = webview.app_handle().emit(
                        ORIGIN_SELF_CHECK_MISMATCH_EVENT,
                        OriginSelfCheckOutcome::Mismatch {
                            pinned: pinned.origin.clone(),
                            actual,
                        },
                    );
                }
                Err(e) => {
                    // Reviewer S5: distinct from a genuine mismatch (`OriginSelfCheckOutcome`'s own
                    // doc comment) -- the process is already running and the page has already
                    // loaded, so there is nothing left to refuse to START, and an unreadable actual
                    // origin does NOT mean the pinned one is wrong: this check simply could not
                    // confirm it either way, and the data plane's admission still runs against the
                    // pinned origin exactly as pinned, unaffected.
                    let line = format!(
                        "origin-self-check UNVERIFIABLE pinned={} error={e}",
                        pinned.origin
                    );
                    session_log.append("error", &line);
                    eprintln!("[spatial-ide-shell] {line}");
                    let _ = webview.app_handle().emit(
                        ORIGIN_SELF_CHECK_MISMATCH_EVENT,
                        OriginSelfCheckOutcome::Unverifiable {
                            pinned: pinned.origin.clone(),
                            error: e,
                        },
                    );
                }
            }
        })
        .setup(|app| {
            // The composition SKP v0 needs (ADR-019): one catalog, one ticket registry, shared
            // between the command layer and the data-plane server below.
            let catalog = Arc::new(Catalog::new());
            let tickets = spatial_kernel::skp::StreamRegistry::new();
            // `engine/SOURCE-WATCHER-PREREGISTRATION.md` §2a/§2b: `PlatformWatch` is the product
            // `SourceWatchArm`, constructed exactly here, where `SkpHost` is built — its only
            // product caller. `session_end_channel` is the bounded queue
            // `SessionInvalidator::end_generation` (the single emission point) sends on.
            let watch_arm: Arc<dyn spatial_engine::SourceWatchArm> =
                Arc::new(spatial_engine::PlatformWatch::new());
            let (session_end_tx, session_end_rx) = spatial_kernel::skp::session_end_channel();
            // The open-retry trace (Amendment 1 item 1): the line `SkpHost::open_under` writes when it
            // makes a second attempt also reaches the managed session log, the only place a release
            // build with no console keeps it. The closure holds a clone of the app's handle inside a
            // host that the app manages, so the host is not dropped before the process ends.
            let handle = app.handle().clone();
            let host = Arc::new(
                SkpHost::new(catalog.clone(), tickets.clone(), watch_arm, session_end_tx)
                    .with_open_retry_trace(Arc::new(move |line: &str| {
                        append_open_retry_trace(handle.try_state::<SessionLog>().as_deref(), line)
                    })),
            );

            // §2b: one emitter thread, draining the bounded receiver and calling the Tauri emit for
            // each ended dataset-session generation. **Never logs a payload** (rider (b)) — the
            // reference and the reason cross into the webview and nowhere else in this process.
            // Outlives `setup()`: the thread's own `recv()` loop ends only when every
            // `SessionEndSender` clone (the one `host` holds) is dropped, which happens when the
            // process is tearing down.
            {
                let app_handle = app.handle().clone();
                std::thread::spawn(move || {
                    while let Ok(event) = session_end_rx.recv() {
                        // Advisory 5a (architect gate-1): logged on failure, never silently
                        // dropped — the error only, never `event` itself (rider (b) still holds).
                        if let Err(e) =
                            app_handle.emit(spatial_skp::v0::DATASET_SESSION_ENDED_EVENT, &event)
                        {
                            eprintln!("[spatial-ide-shell] dataset-session-ended emit failed: {e}");
                        }
                    }
                });
            }

            // Opened first, before the origin mirror below, so a fail-closed refusal
            // (`OriginError::DevUrlNotConfigured`, condition 4) has somewhere to log to before the
            // process exits -- `refuse_to_start` needs only `app.path()`, available this early.
            // Reviewer S2: this open itself failing used to be a bare `panic!`, invisible in a
            // release build with no console -- now visible the same way `refuse_to_start` is
            // (`refuse_to_start_before_log`: eprintln, a blocking dialog, `exit(1)` -- there being
            // nothing to log this one failure into is exactly why that function exists separately).
            let log_dir = app
                .path()
                .app_log_dir()
                .unwrap_or_else(|_| std::env::temp_dir().join("spatial-ide-shell-logs"));
            let session_log = SessionLog::open(&log_dir).unwrap_or_else(|e| {
                refuse_to_start_before_log(
                    app,
                    &format!("could not open a session log at {}: {e}", log_dir.display()),
                )
            });
            eprintln!(
                "[spatial-ide-shell] session log: {}",
                session_log.path.display()
            );

            // ADR-020 Amendment 1 (rewritten 2026-09-08, entry 55 = "(b)"): the config mirror.
            // `expected_origin` is no longer read off a live webview at all -- there is no `unsafe`,
            // no retry, no Win32 message pump, and nothing here can block `setup()` waiting for a
            // value that is not yet observable (`AI_DEVELOPMENT.md`'s "Never block or pump inside
            // Tauri's setup()" mechanic, `AI_DEVELOPMENT.md`, named for exactly this history).
            // `origin::expected_origin_from_config` is a pure function over plain inputs gathered
            // from `app.config()` below; see `origin.rs`'s own module doc for the full API +
            // version citation (condition 5) and why this mirror cannot disagree with Tauri's own
            // internal `WebviewUrl::App` resolution.
            let is_dev = tauri::is_dev();
            let dev_url = app.config().build.dev_url.clone();
            let frontend_dist = app.config().build.frontend_dist.clone();
            // Gathered once (rather than a separate `.first()` per field) so the fail-closed guard
            // just below and `window_label`/`use_https_scheme` all read the SAME configured window.
            let main_window_config =
                app.config()
                    .app
                    .windows
                    .first()
                    .cloned()
                    .unwrap_or_else(|| {
                        refuse_to_start(
                    app,
                    &session_log,
                    "ADR-020 Amendment 1: tauri.conf.json declares no app.windows[0] -- there \
                     is no configured window for the origin mirror's useHttpsScheme/label/url \
                     guard, or for the post-load self-check to scope itself to",
                )
                    });
            // Architect review A2: this mirror reproduces `AppManager::get_app_url`'s resolution of
            // a `WebviewUrl::App` window only (`origin.rs`'s own module doc has the verified line
            // citations and the `WebviewUrl::External`/`CustomProtocol` divergence this guards
            // against). A main window configured any other way would have the webview navigate
            // somewhere this mirror does not compute -- refuse rather than pin a value the webview
            // might never actually land on.
            if !origin::main_window_url_is_app(&main_window_config.url) {
                refuse_to_start(
                    app,
                    &session_log,
                    &format!(
                        "ADR-020 Amendment 1: the main window's configured url ({:?}) is not \
                         WebviewUrl::App -- this mirror reproduces AppManager::get_app_url's \
                         App-window resolution only (tauri-2.11.5/src/manager/webview.rs:443-461); \
                         refusing to start rather than pin an origin the webview might not \
                         actually navigate to",
                        main_window_config.url
                    ),
                );
            }
            let use_https_scheme = main_window_config.use_https_scheme;
            let window_label = main_window_config.label.clone();

            let frontend_dist_origin = match &frontend_dist {
                Some(tauri::utils::config::FrontendDist::Url(u)) => {
                    origin::FrontendDistOrigin::Url(u)
                }
                _ => origin::FrontendDistOrigin::Other,
            };

            let webview_origin = origin::expected_origin_from_config(
                is_dev,
                dev_url.as_ref(),
                frontend_dist_origin,
                use_https_scheme,
                origin::Platform::current(),
            )
            .unwrap_or_else(|e| {
                refuse_to_start(
                    app,
                    &session_log,
                    &format!(
                        "ADR-020 Amendment 1: the config mirror could not derive a data-plane \
                         expected origin ({e}) -- refusing to start rather than guess it"
                    ),
                )
            });
            let origin_line =
                format!("data-plane expected origin (config mirror): {webview_origin}");
            session_log.append("info", &origin_line);
            eprintln!("[spatial-ide-shell] {origin_line}");

            // Blocking on the setup thread is the standard Tauri pattern for "this must exist
            // before the app finishes starting" async work — `setup` itself is synchronous, and no
            // command can run before it returns.
            let running = tauri::async_runtime::block_on(serve(DataPlaneConfig {
                // P3b §2c: the SAME generation registry `host` mints into, so a redemption arriving
                // after this host ended a dataset's session is refused by name rather than
                // answered as an expired ticket. `host` is the `SkpHost` from `setup()`'s
                // `SkpHost::new`; `SkpHost::generations()` is the only way to obtain that `Arc` (the
                // host builds it privately).
                factory: Arc::new(EngineSourceFactory::ticket_only(
                    catalog,
                    tickets,
                    host.generations(),
                )),
                // No static assets: the shell's own webview loads the frontend directly, unlike
                // `slice-host`'s browser consumer. This endpoint serves the data plane only.
                static_dir: None,
                expected_origin: Some(webview_origin.clone()),
            }))
            .expect(
                "the data plane binds an OS-assigned loopback port and startup failure here is \
                 not a recoverable admission refusal — it means the shell itself cannot run",
            );
            let data_plane_handle = DataPlaneHandle {
                port: running.addr.port(),
                session: running.session.clone(),
            };

            // B2 piece 1b: the session history's recorder, built where `SkpHost` is, over the same
            // `Arc`. `None` when no per-user data directory resolves; `record_step` then refuses by
            // name. `end_session` runs on the normal exit event (`run`, below).
            let recorder =
                default_root().map(|root| Arc::new(StepRecorder::new(root, host.clone())));
            // B2 piece 1c: the kernel's `Projects`, over that same recorder and the machine store's
            // `projects` folder. `None` when either is absent; `save_project` then refuses by name.
            app.manage(
                recorder
                    .clone()
                    .zip(projects_root())
                    .map(|(recorder, root)| Arc::new(Projects::new(root, recorder))),
            );
            app.manage(recorder);
            app.manage(host);
            app.manage(data_plane_handle);
            app.manage(session_log);
            // ADR-020 Amendment 1 (rewritten): managed so `on_page_load` above can assert the
            // webview's actual origin against exactly what was pinned into `DataPlaneConfig` a few
            // lines above -- never read back into anything that could change that pinned value.
            app.manage(PinnedOrigin {
                origin: webview_origin,
                window_label,
            });
            // Entry-40 pass: one abort handle per currently-open dataset's pool-poll task
            // (`pool_poll.rs`'s own doc comment) -- managed here so `commands::open_dataset`/
            // `close_dataset` can start/stop it via `AppHandle::try_state`.
            #[cfg(any(debug_assertions, feature = "measure-build"))]
            app.manage(pool_poll::PoolPollTasks::new());
            // The publish seam's own state: a shared, in-process grant set, `Arc`-wrapped so a
            // `spawn_blocking` closure in `commands.rs` can hold an owned clone across the `'static`
            // boundary that requires; it dies with the process (`kernel/src/permission/grant.rs`'s own
            // non-persistence rule) -- nothing here is written to disk, and nothing is read back.
            // No pending attempt is kept between the summary and the export (ADR-024's appended note).
            app.manage(Arc::new(Mutex::new(GrantSet::new())));
            // The Cancel-publish seam: a running export's own `CancelToken`, keyed by the host-made
            // `publish::prepare_cancel_key`, live only for the duration of one `binding_publish_export`
            // call (`publish::RunningPublishes`'s own doc comment). Dies with the process.
            app.manage(Arc::new(publish::RunningPublishes::new()));
            // ADR-037: the main window's page bookkeeping. Managed here, with the state the
            // `on_page_load` hook's `Started` arm and the commands read, before either can run.
            app.manage(Arc::new(page::Pages::new()));

            // Viewport-residency cut P3r (RESIDENCY-PREREGISTRATION.md §12 Amendment 16, the "measure
            // build") -- the debug-gated CDP port, compiled in via this NAMED cargo feature, never a
            // shipped default. There is no `#[cfg(debug_assertions)]`-gated Rust site that already
            // opens a CDP port to widen (verified while writing this: `additionalBrowserArgs` is set
            // ONLY by `e2e/lib.mjs`'s `writeConfigOverlay` for `tauri dev --config <path>`, a Node-side
            // JSON overlay with no Rust equivalent; `tauri.conf.json` itself carries no
            // `additionalBrowserArgs` key at all) -- this block is that site, built new, following the
            // same idiom (`e2e/lib.mjs`'s own `WRY_DEFAULT_BROWSER_ARGS` comment: `additionalBrowserArgs`
            // REPLACES wry's own defaults rather than appending to them, so they must be repeated here).
            //
            // **Restored to this position (ADR-020 Amendment 1's rewrite, 2026-09-08):** the
            // pre-rewrite pump design hoisted this whole block to the TOP of `setup()`, so a window
            // existed before that design's own runtime read of it. This rewrite reads no webview at
            // all, so nothing here still depends on this block running before anything else in this
            // closure -- restored to its pre-pump position (the end, immediately before
            // `Box::leak`), matching `main`'s own ordering for this block. Precisely: the block's
            // CODE is byte-identical to `main`'s and sits in `main`'s own position; THIS comment
            // paragraph is the one thing this branch adds to it.
            //
            // **Always paired, at build time, with a config overlay that sets this window's own
            // `create: false`** (`npm run build:measure`'s generated `e2e/out/tauri.measure.conf.json`,
            // `e2e/writeMeasureConfigOverlay.mjs`) -- Tauri's own internal `setup()` creates every
            // `app.config().app.windows` entry whose `create` is `true` BEFORE this closure ever runs
            // (verified against `tauri-2.11.5/src/app.rs`'s own `setup()` function, not assumed), so
            // without that overlay this block would race the declarative auto-created window for the
            // same `"main"` label and `.build()?` below would return `Err` -- a loud `setup` failure
            // (`.expect(...)` below), never a silent second window or a silently-missing CDP port.
            //
            // Reads the CDP port from `SPATIAL_E2E_CDP_PORT` (the SAME env var `e2e/lib.mjs`'s own
            // `CDP_PORT` reads, so one flag governs both the harness's own attach target and this
            // process's own open port), defaulting to `9223` -- `CDP_PORT`'s own default.
            #[cfg(feature = "measure-build")]
            {
                let window_config = app.config().app.windows.first().cloned().expect(
                    "measure-build: tauri.conf.json (as merged with the measure build's own \
                         config overlay) has no app.windows[0] to build the measure window from",
                );
                let cdp_port =
                    std::env::var("SPATIAL_E2E_CDP_PORT").unwrap_or_else(|_| "9223".to_string());
                let browser_args = format!(
                    "--disable-features=msWebOOUI,msPdfOOUI,msSmartScreenProtection \
                     --autoplay-policy=no-user-gesture-required --remote-debugging-port={cdp_port}"
                );
                tauri::WebviewWindowBuilder::from_config(app.handle(), &window_config)?
                    .additional_browser_args(&browser_args)
                    .build()?;
                eprintln!(
                    "[spatial-ide-shell] measure-build: CDP remote-debugging port {cdp_port} opened"
                );
            }

            // The reload keys, Parts A and B (`webview_chrome.rs`): once, here, the main window's WebView2
            // context-menu setting and browser accelerator keys setting are set for this build and read
            // back, and one session-log line says what was read, or that the settings were not reached.
            // The window exists already (tauri creates each window the config declares before `setup()`
            // runs; the measure-build block above builds its own).
            {
                let chrome = webview_chrome::chrome_for(cfg!(debug_assertions));
                let handle = app.handle().clone();
                let note = move |outcome: &webview_chrome::Outcome| {
                    if let Some(log) = handle.try_state::<SessionLog>() {
                        let (level, line) = webview_chrome::log_entry(outcome);
                        log.append(level, &line);
                    }
                };
                match app.get_webview_window(&main_window_config.label) {
                    None => note(&webview_chrome::Outcome::NotReached),
                    Some(window) => {
                        let in_closure = note.clone();
                        // Called here, on the main thread, `with_webview` runs the closure inside
                        // the call and returns `Ok` (tauri-runtime-wry 2.11.4, `src/lib.rs:239-248`,
                        // as the form's architect gate read it). So the `Err` arm below cannot run
                        // from `setup()` with tauri 2.11.5; it stays because the call returns a
                        // `Result` and `setup()` must not fail on it. No test is claimed for it; the
                        // line it writes is U-5's. If the runtime holds no such webview, the message
                        // is dropped with no error and the closure does not run (`src/lib.rs`,
                        // the `if let` at `:3751`): no line is written. Ordinary use does not reach
                        // that case; the build's architect gate re-read it at 2.11.4: it holds.
                        let ran = window.with_webview(move |webview| {
                            in_closure(&webview_chrome::reach(&webview, chrome));
                        });
                        if ran.is_err() {
                            note(&webview_chrome::Outcome::NotReached);
                        }
                    }
                }
            }

            // `running` is intentionally leaked into a `Box` rather than dropped: dropping it would
            // shut the data plane down while the app is still starting. It lives for the process's
            // whole lifetime, exactly as `slice-host`'s own `running` does until its Ctrl-C.
            Box::leak(Box::new(running));

            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            commands::open_dataset,
            commands::describe,
            commands::viewport_query,
            commands::cancel,
            commands::close_dataset,
            commands::record_step,
            commands::save_project,
            commands::open_project,
            commands::list_recoverable,
            commands::recover_session,
            commands::discard_recoverable,
            commands::binding_data_plane_attach,
            commands::binding_log_session_event,
            commands::binding_pick_file,
            commands::binding_pick_project_folder,
            commands::binding_crs_catalog,
            commands::binding_publish_summary,
            commands::binding_publish_export,
            commands::binding_publish_cancel,
            // E2E TEST SEAM (`NEXT-CUT.md` P4) — `#[cfg(debug_assertions)]` on both this entry and
            // the command's own definition (`commands.rs`) removes the match arm from a release
            // build entirely (`tauri-macros`' `Handler` codegen applies each item's attributes to
            // its generated arm), not merely a runtime-disabled command that still ships.
            #[cfg(debug_assertions)]
            commands::binding_publish_export_e2e_destination,
        ])
        .build(tauri::generate_context!())
        .expect("error while running tauri application")
        .run(|app, event| {
            // The last window closed while a publish may be running (tauri 2.11.5's `ExitRequested`,
            // sent for an exit the user caused with `code: None`). `on_exit_requested` cancels every
            // registered publish, once per process; each then goes through the kernel's own `Err`
            // arm, which removes its staging directory and writes a cancelled outcome. The exit is
            // prevented here, synchronously (the runtime reads the answer straight after this
            // callback returns), and nothing waits on the event-loop thread: the drain runs on the
            // async runtime and ends in `app.exit(0)`, which re-enters this callback with a drain
            // already begun, so it proceeds. `RunEvent::Exit` is handled for one thing only: the
            // session history's normal-end clearing (ADR-036 §9); the process ends straight after
            // it. A crash or an end forced from outside never reaches it, which is what leaves the
            // history. No audit record is written here.
            if matches!(event, tauri::RunEvent::Exit) {
                if let Some(Some(recorder)) = app
                    .try_state::<Option<Arc<StepRecorder>>>()
                    .map(|state| state.inner().clone())
                {
                    recorder.end_session();
                }
            }
            if let tauri::RunEvent::ExitRequested { api, .. } = event {
                if let Some(running) = app.try_state::<Arc<publish::RunningPublishes>>() {
                    if running.on_exit_requested() == publish::ExitAction::PreventAndDrain {
                        api.prevent_exit();
                        let running = running.inner().clone();
                        let app = app.clone();
                        tauri::async_runtime::spawn(async move {
                            running.wait_idle(publish::EXIT_DRAIN_CEILING).await;
                            app.exit(0);
                        });
                    }
                }
            }
        });
}

/// One session-log line through the managed [`SessionLog`], for the export commands: `commands.rs`
/// writes no `.append(` of its own. Both arguments are `&'static str`, so no text the page supplies
/// can reach it. With no log managed it writes nothing, as the page end's closure does.
fn log_fixed_line(app: &tauri::AppHandle, level: &'static str, message: &'static str) {
    if let Some(session_log) = app.try_state::<SessionLog>() {
        session_log.append(level, message);
    }
}

// -------------------------------------------------------------------------------------------
// Tests: the open-retry trace reaches the session log, and `setup` passes it
// (`governance/forms/kernel/OPEN-TRIED-ONCE-MORE-AFTER-A-NOTIFICATION-BEFORE-ADMISSION-PREREGISTRATION.md`,
// Amendment 1 items 4 and 5, Amendment 2 items 1 to 4, Amendment 3 items 1 and 5)
// -------------------------------------------------------------------------------------------

#[cfg(test)]
mod tests {
    use std::path::Path;
    use std::sync::atomic::{AtomicUsize, Ordering};
    use std::sync::Arc;

    use spatial_engine::fixture::{write_geoparquet, FixtureSpec};
    use spatial_engine::{ArmOutcome, ArmedWatch, SourceWatchArm, WatchSignal, WatchSink};
    use spatial_kernel::skp::{session_end_channel, SkpHost, StreamRegistry};
    use spatial_kernel::Catalog;
    use spatial_renderer::canonical::sha256_hex;
    use spatial_skp::v0::{OpenDatasetRequest, SKP_VERSION};

    use super::append_open_retry_trace;
    use crate::state::SessionLog;

    /// A watch that has delivered a signal exactly when `0` is true.
    struct Delivered(bool);

    impl ArmedWatch for Delivered {
        fn resolves_unchanged(&self) -> bool {
            !self.0
        }
    }

    /// Delivers one `Change { action: "added" }` to the sink inside its first `arm()`, and none after.
    struct ChangesInItsFirstArm {
        calls: AtomicUsize,
    }

    impl SourceWatchArm for ChangesInItsFirstArm {
        fn arm(&self, _path: &Path, sink: WatchSink) -> ArmOutcome {
            let first = self.calls.fetch_add(1, Ordering::SeqCst) == 0;
            if first {
                sink(WatchSignal::Change { action: "added" });
            }
            ArmOutcome::Watching(Box::new(Delivered(first)))
        }
    }

    /// C6 at the place: a real `SkpHost`, built with the builder over a closure that appends to a real
    /// `SessionLog` through `append_open_retry_trace`, as `setup`'s closure does, makes one open that
    /// is tried a second time. The log holds exactly one line, with the words and the action, and
    /// nothing of the fixture's path or the returned handle.
    // RECORDED MUTATION: a_second_attempt_appends_one_trace_line_to_the_session_log: the builder's call in `SkpHost::open_under` (`kernel/src/skp.rs`) removed; expected failure: the count of lines in the log (0).
    #[test]
    fn a_second_attempt_appends_one_trace_line_to_the_session_log() {
        let dir = std::env::temp_dir()
            .join("spatial-ide-shell-open-retry-trace-tests")
            .join(std::process::id().to_string());
        let _ = std::fs::remove_dir_all(&dir);
        std::fs::create_dir_all(&dir).expect("scratch folder");
        let fixture = dir.join("f.parquet");
        let spec = FixtureSpec {
            features: 40,
            avg_vertices: 6,
            hole_every: 0,
            ..Default::default()
        };
        write_geoparquet(&fixture, &spec).expect("fixture");
        let before = sha256_hex(&std::fs::read(&fixture).expect("the fixture"));

        let log = Arc::new(SessionLog::open(&dir.join("log")).expect("a session log"));
        let for_trace = log.clone();
        let arm = Arc::new(ChangesInItsFirstArm {
            calls: AtomicUsize::new(0),
        });
        let host = SkpHost::new(
            Arc::new(Catalog::new()),
            StreamRegistry::new(),
            arm,
            session_end_channel().0,
        )
        .with_open_retry_trace(Arc::new(move |line: &str| {
            append_open_retry_trace(Some(&for_trace), line)
        }));
        let req = OpenDatasetRequest {
            skp: SKP_VERSION.to_string(),
            path: fixture.display().to_string(),
            cancel_key: "trace".to_string(),
            crs_assertion: None,
            identity: None,
            set_aside_file_id: false,
        };
        let open = host
            .open_dataset(req)
            .expect("admitted on the second attempt");

        let text = std::fs::read_to_string(&log.path).expect("the log");
        let lines: Vec<&str> = text.lines().collect();
        assert_eq!(lines.len(), 1, "one line in the session log: {text:?}");
        let words = "info an open was tried once more: a change notification (added) arrived for \
                     its source before admission";
        assert!(lines[0].ends_with(words), "the line's words: {}", lines[0]);
        assert!(
            !text.contains(&fixture.display().to_string()),
            "the fixture's path"
        );
        assert!(!text.contains(open.dataset.as_str()), "the returned handle");
        let after = sha256_hex(&std::fs::read(&fixture).expect("the fixture after"));
        assert_eq!(before, after, "the fixture's bytes are unchanged");
    }

    /// The wiring's pin (Amendment 2 item 2), a line-oriented text scan of `src/lib.rs`, as
    /// `tests/sole_caller_scan.rs::the_shell_crates_own_publish_seam_calls_the_permission_boundary`
    /// reads `src/publish.rs`: it looks only at the lines above this module's `#[cfg(test)]` and
    /// `mod tests {` pair, and among them only at the lines that do not start with `//` after leading
    /// spaces. It pins the text of `setup`, not a run of it: none of the piece's tests runs `setup`,
    /// and the crate does not enable tauri's `test` feature. A call split across lines or written
    /// unusually defeats it, and a call inside a `/* */` block or a string literal is a false pass.
    // RECORDED MUTATION: setup_passes_the_open_retry_trace_over_the_managed_session_log: the `.with_open_retry_trace(..)` call removed from `setup`; expected failure: the first count (0).
    #[test]
    fn setup_passes_the_open_retry_trace_over_the_managed_session_log() {
        let path = Path::new(env!("CARGO_MANIFEST_DIR")).join("src/lib.rs");
        let text = std::fs::read_to_string(&path).expect("lib.rs");
        let lines: Vec<&str> = text.lines().collect();
        let tests_at = lines
            .windows(2)
            .position(|w| w[0].trim() == "#[cfg(test)]" && w[1].trim() == "mod tests {")
            .expect("lib.rs has no `#[cfg(test)]` and `mod tests {` pair");
        let code: Vec<&str> = lines[..tests_at]
            .iter()
            .copied()
            .filter(|l| !l.trim_start().starts_with("//"))
            .collect();

        let passes = code
            .iter()
            .filter(|l| l.contains(".with_open_retry_trace("))
            .count();
        assert_eq!(passes, 1, "setup builds the host with the builder once");
        let looks_up = code
            .iter()
            .filter(|l| {
                l.contains("append_open_retry_trace(") && l.contains("try_state::<SessionLog>()")
            })
            .count();
        assert_eq!(
            looks_up, 1,
            "the closure looks up the managed log and appends through the function"
        );
    }
}
