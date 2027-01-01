// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

// E2E TEST SURFACE (e2e/README.md) -- Node-side half. Plain ESM, node builtins + playwright-core
// only (no browser download: this drives the app's own WebView2 over CDP, never a Playwright-
// managed browser).
//
// The CDP port is opt-in strictly by this module generating a gitignored Tauri config overlay
// (`writeConfigOverlay` below -- e2e/out/ is gitignored, docs/09) and passing it to `tauri dev
// --config <path>` only when *it* spawns the app: nothing here turns the port on by default, and a
// packaged `tauri build` never sees this file, since it never exists until a launch generates it.
// The app itself opens the port in one other build, by design:
// the measure build (`build:measure`, a release build with the `measure-build` feature), in which `src-tauri/src/lib.rs` opens the port with a checked-in default and `isInstrumentedBuild.ts` keeps the in-page hooks (`src/e2e-test-surface.ts`) in when `VITE_MEASURE_BUILD` is set, App.tsx's among them; the registrations gated on `import.meta.env.DEV` alone, in WorkingCanvas.tsx and PublishPanel.tsx, are out of it.
// (the paragraph under "Security posture" in e2e/README.md has the whole posture).
//
// `WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS` is deliberately NOT used -- it is documented-ineffective
// under wry: `~/.cargo/registry/src/*/wry-0.55.1/src/webview2/mod.rs` lines 285-330 show wry
// *always* calls `options.set_additional_browser_arguments(...)` itself (the app's own
// `additionalBrowserArgs` config if set, wry's own defaults otherwise), and WebView2 ignores the
// env var whenever a host sets that option programmatically like this -- confirmed live: the
// running `msedgewebview2.exe` carried wry's own default args but never the env var's. The Tauri-2
// window-config key `additionalBrowserArgs` is the seam that actually reaches the browser process
// (same finding recorded in `spikes/adr-003-crs-rendering/README.md`'s "Remote debugging"
// paragraph); see `writeConfigOverlay` for why the overlay must repeat wry's own default args
// alongside it.

import { chromium } from "playwright-core";
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, openSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, join, posix, win32 } from "node:path";
import { fileURLToPath } from "node:url";

export const CDP_PORT = Number(process.env.SPATIAL_E2E_CDP_PORT ?? 9223);

const SHELL_DIR = dirname(dirname(fileURLToPath(import.meta.url)));
const OUT_DIR = join(SHELL_DIR, "e2e", "out");
const APP_URL_PREFIX = "http://localhost:5180"; // vite.config.ts's fixed dev-server port

// wry's own defaults (`webview2/mod.rs`, see the file-top comment) -- `additionalBrowserArgs`
// *replaces* whatever wry would have passed, so any config that sets it must repeat these or
// silently lose them (re-enabling the Edge WebView2 "OOUI" overlays, re-requiring a user gesture
// for autoplay) as an unrelated side effect of turning on a debug port.
const WRY_DEFAULT_BROWSER_ARGS =
  "--disable-features=msWebOOUI,msPdfOOUI,msSmartScreenProtection --autoplay-policy=no-user-gesture-required";

// The app's store (e2e/README.md, "The store of a launched app"): a launch gets a fresh LOCALAPPDATA of its own unless the word names the own store.
export const OWN_STORE_WORD = "SPATIAL_E2E_OWN_STORE";
// The starting suite names to a suite it starts the store its own app was given; the word keeps its one meaning (the user's own store).
export const STARTER_STORE_WORD = "SPATIAL_E2E_STARTER_STORE";
export function startedSuiteEnv(env, store) {
  return store ? { ...env, [STARTER_STORE_WORD]: store } : env;
}
export function storeForLaunch(env, { tmp = tmpdir() } = {}) {
  if (env[OWN_STORE_WORD] === "1" && !env[STARTER_STORE_WORD]) return { dir: env.LOCALAPPDATA, kind: "own" };
  const set = env.LOCALAPPDATA;
  if (set && basename(set).startsWith("spatial-")) return { dir: set, kind: "kept" }; // a folder a suite or a tester set
  return { dir: mkdtempSync(join(tmp, "spatial-store-")), kind: "fresh" };
}
export function attachRefusal(env) {
  return env[OWN_STORE_WORD] === "1" || env[STARTER_STORE_WORD] ? null : `an app is already listening on CDP port ${CDP_PORT}, and its store cannot be known; stop it, or set ${OWN_STORE_WORD}=1 to attach to it on its own store`;
}
/** Whether `value` is an absolute path on `platform`. `win32`: a drive letter and colon followed by `\` or `/`, or two backslashes followed by a character that is not a separator (a UNC path, the long-path prefix included); not an empty value, not a root without a drive (`\x`, `/x`), not a drive without a root (`C:x`). Any other platform: a non-empty value that `path.posix.isAbsolute` takes. */
export function isAbsoluteFor(platform, value) {
  if (typeof value !== "string" || value === "") return false;
  if (platform === "win32") return /^[A-Za-z]:[\\/]/.test(value) || /^\\\\[^\\/]/.test(value);
  return posix.isAbsolute(value);
}
const AUDIT_EMPTY = "spatial-e2e-inherited-SPATIAL_IDE_AUDIT_LOG-empty"; // fixed relative values: the app refuses a publish on them, by name
const AUDIT_NOT_USABLE = "spatial-e2e-inherited-LOCALAPPDATA-not-usable";
let launchedStore = null;
let launched = null; // what the last launch gave the child: its store and its SPATIAL_IDE_AUDIT_LOG (undefined when absent)
/** The environment a launcher gives the app: `env` with LOCALAPPDATA the chosen folder (`env` itself is not changed, so the suites' reads of the session log, which Tauri puts under the user's own folder, stay where the app writes it). `opts.platform` (default `process.platform`) decides SPATIAL_IDE_AUDIT_LOG, on `win32` alone: an inherited override that is empty becomes `spatial-e2e-inherited-SPATIAL_IDE_AUDIT_LOG-empty`, on each kind of store; on a fresh store with none inherited, it is spatial-ide/audit/publish.jsonl under the inherited LOCALAPPDATA when `isAbsoluteFor` takes that as absolute (the file main's app would use, for each form of path scratchStore.test.mjs tests), else `spatial-e2e-inherited-LOCALAPPDATA-not-usable`; a non-empty inherited override is passed through. Both fixed values are relative, so the app refuses a publish on them. Off `win32` no override is set and the child carries the inherited one. Records the store and the override given, for `secondAppEnv`. */
export function launchEnv(env = process.env, opts = {}) {
  const { platform = process.platform, ...storeOpts } = opts;
  const { dir, kind } = storeForLaunch(env, storeOpts);
  launchedStore = dir ?? null;
  console.log(`e2e: the launched app's store is ${dir} (${kind})`);
  const child = { ...env };
  if (dir !== undefined) child.LOCALAPPDATA = dir; // never the string "undefined"
  if (platform === "win32") {
    const inherited = env.SPATIAL_IDE_AUDIT_LOG;
    const fresh = kind === "fresh" && inherited === undefined;
    if (inherited === "") child.SPATIAL_IDE_AUDIT_LOG = AUDIT_EMPTY;
    else if (fresh && isAbsoluteFor(platform, env.LOCALAPPDATA)) child.SPATIAL_IDE_AUDIT_LOG = win32.join(env.LOCALAPPDATA, "spatial-ide", "audit", "publish.jsonl");
    else if (fresh) child.SPATIAL_IDE_AUDIT_LOG = AUDIT_NOT_USABLE;
  }
  launched = { store: dir, audit: child.SPATIAL_IDE_AUDIT_LOG };
  return child;
}
/** Where the audit log of a run is. SPATIAL_IDE_AUDIT_LOG, when present: returned as it is if `isAbsoluteFor` takes it, else this throws naming the variable (an empty one included). Otherwise the data directory by the table of `engine/src/app_dirs.rs` (`win32`: LOCALAPPDATA; `darwin`: HOME with Library/Application Support; any other platform: XDG_DATA_HOME, else HOME with .local/share), a value counting only when `isAbsoluteFor` takes it, a variable the table does not name for the platform never read, joined with spatial-ide/audit/publish.jsonl as `kernel/src/permission/audit/log.rs` joins it, by `path.win32` for `win32` and `path.posix` otherwise, so every row is testable on Windows. When no row resolves it throws, naming the platform and the variables it read, and gives no fallback path. */
export function resolveAuditLogPath(platform = process.platform, env = process.env) {
  const override = env.SPATIAL_IDE_AUDIT_LOG;
  if (override !== undefined) {
    if (isAbsoluteFor(platform, override)) return override;
    throw new Error(`resolveAuditLogPath: SPATIAL_IDE_AUDIT_LOG is set to ${JSON.stringify(override)}, which is not an absolute path on ${platform}`);
  }
  const p = platform === "win32" ? win32 : posix;
  const usable = (name) => (isAbsoluteFor(platform, env[name]) ? env[name] : null);
  let dir = null;
  let read;
  if (platform === "win32") {
    read = ["LOCALAPPDATA"];
    dir = usable("LOCALAPPDATA");
  } else if (platform === "darwin") {
    read = ["HOME"];
    if (usable("HOME")) dir = p.join(usable("HOME"), "Library", "Application Support");
  } else {
    read = ["XDG_DATA_HOME", "HOME"];
    dir = usable("XDG_DATA_HOME") ?? (usable("HOME") ? p.join(usable("HOME"), ".local", "share") : null);
  }
  if (dir === null) throw new Error(`resolveAuditLogPath: no absolute value for ${read.join(", ")} on ${platform}, and SPATIAL_IDE_AUDIT_LOG is unset`);
  return p.join(dir, "spatial-ide", "audit", "publish.jsonl");
}
/** App B's environment: `env`; when `launched` (what `launchEnv` last gave app A: `{ store, audit }`) is not null, A's store as LOCALAPPDATA (when A had one) and A's SPATIAL_IDE_AUDIT_LOG exactly, removed when A had none; then WEBVIEW2_USER_DATA_FOLDER, and no WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS. With `launched` null (an attach, no launch) `env` is unchanged but for those two. `env` is not changed. */
export function secondAppEnv(env, dataFolder, launched) {
  const b = { ...env };
  if (launched !== null) {
    if (launched.store !== undefined) b.LOCALAPPDATA = launched.store;
    if (launched.audit === undefined) delete b.SPATIAL_IDE_AUDIT_LOG;
    else b.SPATIAL_IDE_AUDIT_LOG = launched.audit;
  }
  b.WEBVIEW2_USER_DATA_FOLDER = dataFolder;
  delete b.WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS;
  return b;
}
export function attachNote(env) {
  return env[STARTER_STORE_WORD] ? `e2e: attached to the starting suite's app on CDP port ${CDP_PORT}, its store is ${env[STARTER_STORE_WORD]}` : null;
}
async function refuseAttach(browser) {
  const why = attachRefusal(process.env);
  if (why === null) {
    const note = attachNote(process.env);
    if (note) console.log(note);
    return;
  }
  await browser.close().catch(() => {});
  throw new Error(why);
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const ASK_LIMIT_MS = 5000;

/** One ask of the port; its words do not say "took", which fetch cannot tell for an ask cut short. Exported for scratchStore.test.mjs. */
export async function askCdp(cdpUrl, limitMs = ASK_LIMIT_MS) {
  try {
    const res = await fetch(`${cdpUrl}/json/version`, { signal: AbortSignal.timeout(limitMs) });
    return { up: res.ok, met: `answered with status ${res.status}` };
  } catch (err) {
    const code = err.cause?.code ?? err.name; // not fatal: the app may not have opened the port yet
    if (code === "ECONNREFUSED") return { up: false, met: "refused it" };
    return { up: false, met: code === "TimeoutError" ? `did not refuse it and said nothing for ${limitMs} ms` : `failed with ${code}` };
  }
}

/** Exported for scratchStore.test.mjs. */
export async function waitForCdpUp(cdpUrl, timeoutMs) {
  const start = Date.now();
  let last = { up: false, met: "was never asked" };
  while (!last.up && Date.now() - start < timeoutMs) {
    const limit = Math.max(0, Math.min(ASK_LIMIT_MS, start + timeoutMs - Date.now()));
    const next = await askCdp(cdpUrl, limit);
    // An ask that the end of the wait cut short, and that met nothing, tells less than the answer before it; a port that turned silent only in the last 5.5 s is so told as it was before.
    const empty = limit < ASK_LIMIT_MS && next.met.startsWith("did not refuse");
    if (!empty || last.met === "was never asked") last = next;
    if (!last.up) await sleep(500);
  }
  return last;
}

/** Read before killTree, which changes the answer. Exported for scratchStore.test.mjs. */
export function gaveUpWords(met, { exitCode, signalCode }, what) {
  const ran = signalCode ? `had been ended by ${signalCode}` : exitCode === null ? "still ran" : `had ended with exit code ${exitCode}`;
  return `; the last ask: the port ${met}; ${what} ${ran}`;
}

/** The app's own page among whatever WebView2 exposes over CDP (devtools frames, workers, and any
 * other browser chrome besides). Polls rather than trusting the first page found -- immediately
 * after the port opens the app's own navigation to `urlPrefix` may not have landed yet.
 *
 * `urlPrefix` defaults to `APP_URL_PREFIX` (the `tauri dev` case, this file's own original scope) --
 * `attachOrLaunchExe` below passes `"http://tauri.localhost"` instead, the packaged custom-protocol
 * origin a `tauri build` frontend actually loads under (`lib.rs`'s own `webview_origin` selector,
 * `ADR-020`). */
async function findAppPage(browser, urlPrefix = APP_URL_PREFIX) {
  const start = Date.now();
  while (Date.now() - start < 60_000) {
    const pages = browser.contexts().flatMap((ctx) => ctx.pages());
    const match = pages.find((p) => p.url().startsWith(urlPrefix));
    if (match) return match;
    await sleep(300);
  }
  const urls = browser.contexts().flatMap((ctx) => ctx.pages().map((p) => p.url()));
  throw new Error(
    `findAppPage: no page with URL starting with "${urlPrefix}" appeared within 60s. ` +
      `Pages seen: ${urls.length ? urls.join(", ") : "(none)"}`
  );
}

/**
 * Writes the Tauri config overlay at e2e/out/tauri.e2e.conf.json (gitignored), the one file this harness writes the debug-port flag to.
 * The file stays until the next launch overwrites it, and Tauri compiles the merged config into the dev binary it builds, so that binary carries the flag as well (tauri-build's TAURI_CONFIG merge, as writeMeasureConfigOverlay.mjs:17-19 says); neither is shipped.
 * Copies `app.windows[0]` from the real config rather than inventing a window object, so
 * title/width/height stay whatever the base config says instead of drifting out of sync with it.
 */
function writeConfigOverlay() {
  const baseConfigPath = join(SHELL_DIR, "src-tauri", "tauri.conf.json");
  const baseConfig = JSON.parse(readFileSync(baseConfigPath, "utf8"));
  const baseWindow = baseConfig.app?.windows?.[0];
  if (!baseWindow) {
    throw new Error(`writeConfigOverlay: ${baseConfigPath} has no app.windows[0] to overlay onto`);
  }
  const overlayWindow = {
    ...baseWindow,
    additionalBrowserArgs: `${WRY_DEFAULT_BROWSER_ARGS} --remote-debugging-port=${CDP_PORT}`,
  };
  const overlay = { app: { windows: [overlayWindow] } };

  mkdirSync(OUT_DIR, { recursive: true });
  const overlayPath = join(OUT_DIR, "tauri.e2e.conf.json");
  writeFileSync(overlayPath, JSON.stringify(overlay, null, 2));
  return overlayPath;
}

function killTree(pid) {
  return new Promise((resolve) => {
    if (process.platform === "win32") {
      const k = spawn("taskkill", ["/T", "/F", "/PID", String(pid)], { stdio: "ignore" });
      // taskkill itself has no built-in bound; without one, a wedged taskkill would hang whatever
      // awaited this Promise (attachOrLaunch's failure path) indefinitely -- fail loudly instead.
      const settle = (outcome) => {
        clearTimeout(timer);
        if (outcome === "timeout") {
          console.error(`killTree: taskkill for pid ${pid} did not exit within 10s -- giving up (best-effort)`);
        }
        resolve();
      };
      const timer = setTimeout(() => settle("timeout"), 10_000);
      k.on("exit", () => settle("exit"));
      k.on("error", () => settle("error")); // best-effort: the process may already be gone
    } else {
      try {
        process.kill(pid, "SIGKILL");
      } catch {
        // already gone
      }
      resolve();
    }
  });
}

/**
 * Attaches to an app already listening on `CDP_PORT` (a previous run of this script, or an
 * operator-launched instance started the same way -- e.g. `tauri dev --config
 * e2e/out/tauri.e2e.conf.json`), or spawns one. Spawning is the only path that ever generates the
 * config overlay (`writeConfigOverlay`); the other build that opens the debug port is the measure
 * build, which does it from `src-tauri/src/lib.rs` (the posture is in e2e/README.md's "Security
 * posture").
 */
export async function attachOrLaunch({ timeoutMs = 300_000 } = {}) {
  const cdpUrl = `http://127.0.0.1:${CDP_PORT}`;

  let browser = null;
  // A short timeout here: this probe exists to make repeated interactive runs fast (reuse the
  // still-running app), not to wait out a slow launch -- that wait happens below, only once we
  // know we are the one doing the launching.
  try {
    browser = await chromium.connectOverCDP(cdpUrl, { timeout: 2000 });
  } catch {
    browser = null;
  }

  if (browser) {
    await refuseAttach(browser);
    const page = await findAppPage(browser);
    return { browser, page, launched: false, stop: () => stopSession(browser, false, null) };
  }

  const appEnv = launchEnv();
  const overlayPath = writeConfigOverlay();
  // `detached: true` + `child.unref()` exist for one reason: a 2026-08-12 run left node.exe hung
  // ~16h after printing its final line, because this spawn was neither detached nor unref'd -- the
  // parent's event loop held the child's process handle open forever (the launched app is *meant*
  // to keep running after this CLI exits, so that handle was never going to close on its own).
  //
  // stdio is a raw fd from `fs.openSync`, not a `.pipe()`'d WriteStream, for the same reason:
  // verified empirically that `.pipe()`d stdio keeps the parent's event loop pinned open
  // regardless of `child.unref()` (Node only unrefs the child's process handle, not the
  // separately-ref'd pipe handles) -- and, worse, that once the parent goes away anyway (natural
  // exit or `process.exit()`), the pipe's read end closes with it, so the very next write from the
  // child hits a broken pipe: an equivalent detached `shell: true` child observed under this exact
  // spawn shape died silently mid-script the instant its parent exited, before producing any
  // further output. A raw fd handed to `stdio` is duplicated into the child's own handle table by
  // the OS at spawn time -- independent of the parent process's lifetime or its event loop -- so
  // app.log keeps receiving output for as long as the app runs, and the parent can exit (natural
  // or forced) without any risk of severing the app's own stdout/stderr.
  //
  // `shell: process.platform === "win32"` is unchanged: switching to spawning `npx.cmd` directly
  // with `shell: false` was tried and rejected -- Node (>=18.20/20.11/21.6, CVE-2024-27980) throws
  // `EINVAL` spawning a `.cmd` file with `shell: false` at all, so that path never even reaches a
  // detach question. `windowsHide: true` is added regardless, since `detached: true` on Windows
  // documents that a detached child gets its own console window absent it.
  const logFd = openSync(join(OUT_DIR, "app.log"), "a");
  const child = spawn("npx", ["tauri", "dev", "--config", overlayPath], {
    cwd: SHELL_DIR,
    shell: process.platform === "win32",
    env: appEnv,
    detached: true,
    windowsHide: true,
    stdio: ["ignore", logFd, logFd],
  });
  // `spawn` itself can fail asynchronously (e.g. `npx` not on PATH) -- a `ChildProcess` is an
  // `EventEmitter`, and an `'error'` event with no listener throws out of whatever happened to be
  // running when Node gets around to emitting it, not out of this function. Racing this promise
  // against `waitForCdpUp` below is what turns that into the same named, waited-for failure the
  // timeout path already produces, instead of an unrelated crash or (worse) a silent 300s hang
  // waiting on a CDP port nothing is ever going to open.
  const spawnErrorPromise = new Promise((_resolve, reject) => {
    child.on("error", (err) => {
      reject(
        new Error(`attachOrLaunch: failed to spawn "npx tauri dev": ${err.message} -- see e2e/out/app.log`)
      );
    });
  });
  child.unref();

  const { up, met } = await Promise.race([waitForCdpUp(cdpUrl, timeoutMs), spawnErrorPromise]);
  if (!up) {
    const words = gaveUpWords(met, child, "the command that runs tauri dev, and not the app,");
    await killTree(child.pid);
    throw new Error(
      `attachOrLaunch: ${cdpUrl}/json/version never came up within ${timeoutMs}ms -- see e2e/out/app.log${words}`
    );
  }

  browser = await chromium.connectOverCDP(cdpUrl);
  const page = await findAppPage(browser);
  return { browser, page, launched: true, store: launchedStore, stop: () => stopSession(browser, true, child) };
}

// Tauri's packaged custom-protocol origin (`ADR-020`, `lib.rs`'s own `webview_origin` selector,
// verified there: a release build -- `cfg!(debug_assertions) == false`, which a measure build's own
// release profile always leaves unset regardless of the `measure-build` feature -- expects exactly
// this origin, not the dev-server one `APP_URL_PREFIX` above names).
const MEASURE_APP_URL_PREFIX = "http://tauri.localhost";

/**
 * Viewport-residency cut P3r (RESIDENCY-PREREGISTRATION.md §12 Amendment 16): the measure build's
 * own launch route -- spawns a PRE-BUILT exe directly (`npm run build:measure`'s own output,
 * documented in that script's own report as `src-tauri/target/release/spatial-ide-shell.exe`),
 * never `tauri dev`, never a config overlay. The CDP port is compiled in via the `measure-build`
 * cargo feature (`lib.rs`'s own `#[cfg(feature = "measure-build")]` block) and reads it from
 * `SPATIAL_E2E_CDP_PORT` at the child's own startup -- this function only needs to WAIT for the port
 * to come up, not open it, and passes the SAME env var through in the env it spawns with (`launchEnv()`'s copy of `process.env`, with `LOCALAPPDATA` set to the chosen store when there is one, and `SPATIAL_IDE_AUDIT_LOG` as `launchEnv` sets it) (this file's
 * own `CDP_PORT` already reads it too, so one flag governs both the harness's own attach target and
 * the spawned process's own open port).
 *
 * Same attach-first discipline as `attachOrLaunch` above (a still-listening process from a previous
 * run is reused rather than doubly launched) and the same detached+unref'd, raw-fd-logged spawn
 * shape (`attachOrLaunch`'s own doc comment states why each choice is load-bearing, unchanged here)
 * -- logged separately, to `measure-app.log`, so a measure-build run's own log never interleaves
 * with a `tauri dev` session's `app.log`. `shell: false` (unlike `attachOrLaunch`'s `npx tauri dev`
 * spawn): `exePath` is a plain `.exe`, not a `.cmd`, so none of `attachOrLaunch`'s own CVE-2024-27980
 * `.cmd`-under-`shell:false` concern applies here.
 */
export async function attachOrLaunchExe(exePath, { timeoutMs = 300_000 } = {}) {
  const cdpUrl = `http://127.0.0.1:${CDP_PORT}`;

  let browser = null;
  try {
    browser = await chromium.connectOverCDP(cdpUrl, { timeout: 2000 });
  } catch {
    browser = null;
  }

  if (browser) {
    await refuseAttach(browser);
    const page = await findAppPage(browser, MEASURE_APP_URL_PREFIX);
    return { browser, page, launched: false, stop: () => stopSession(browser, false, null) };
  }

  if (!existsSync(exePath)) {
    throw new Error(`attachOrLaunchExe: exe not found at ${exePath} -- run "npm run build:measure" first`);
  }

  const appEnv = launchEnv();
  mkdirSync(OUT_DIR, { recursive: true });
  const logFd = openSync(join(OUT_DIR, "measure-app.log"), "a");
  const child = spawn(exePath, [], {
    cwd: dirname(exePath),
    shell: false,
    env: appEnv,
    detached: true,
    windowsHide: true,
    stdio: ["ignore", logFd, logFd],
  });
  const spawnErrorPromise = new Promise((_resolve, reject) => {
    child.on("error", (err) => {
      reject(
        new Error(`attachOrLaunchExe: failed to spawn "${exePath}": ${err.message} -- see e2e/out/measure-app.log`)
      );
    });
  });
  child.unref();

  const { up, met } = await Promise.race([waitForCdpUp(cdpUrl, timeoutMs), spawnErrorPromise]);
  if (!up) {
    const words = gaveUpWords(met, child, "the app");
    await killTree(child.pid);
    throw new Error(
      `attachOrLaunchExe: ${cdpUrl}/json/version never came up within ${timeoutMs}ms -- see e2e/out/measure-app.log${words}`
    );
  }

  browser = await chromium.connectOverCDP(cdpUrl);
  const page = await findAppPage(browser, MEASURE_APP_URL_PREFIX);
  return { browser, page, launched: true, stop: () => stopSession(browser, true, child) };
}

async function cdpVersion(baseUrl) {
  try {
    const res = await fetch(`${baseUrl}/json/version`);
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}

/**
 * B2 piece 1c P4b (Amendment 54 item 8, Amendment 66): app B, a second process beside the app `attachOrLaunch` started (A). B is the debug exe that A's `tauri dev` built
 * (`$CARGO_TARGET_DIR/debug/spatial-ide-shell.exe`, or `exePath`), started while A is up, with a WebView2 data folder of its own (`dataFolder`), without `WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS`, and A's environment otherwise,
 * `LOCALAPPDATA` included, so both processes share one machine store. It starts no dev server: its page comes from A's, on localhost:5180. It has no CDP port of its own: the exe
 * carries the overlay's port, and a port set through the browser-arguments variable is ignored (the file-top comment). So A must hold `CDP_PORT` on 127.0.0.1 first, and B's browser
 * then answers on the IPv6 loopback at the same number (ADV-2026-11-20-18 item 1). Both are checked, and a failure is a launcher failure, never a skip: (a) A answers on 127.0.0.1 and
 * nothing answers on [::1] before B starts; (b) B answers on [::1] and its `webSocketDebuggerUrl` names a different browser than A's.
 */
export async function attachSecondApp(dataFolder, { exePath, timeoutMs = 120_000 } = {}) {
  const v4 = `http://127.0.0.1:${CDP_PORT}`;
  const v6 = `http://[::1]:${CDP_PORT}`;
  const exe = exePath ?? join(process.env.CARGO_TARGET_DIR ?? join(SHELL_DIR, "src-tauri", "target"), "debug", "spatial-ide-shell.exe");
  if (!existsSync(exe)) throw new Error(`attachSecondApp: launcher failure: exe not found at ${exe}`);
  const browserOf = (v) => String(v?.webSocketDebuggerUrl).split("/").pop();
  if ((await cdpVersion(v4)) === null) throw new Error(`attachSecondApp: launcher failure (a): app A does not answer on ${v4}`);
  if ((await cdpVersion(v6)) !== null) throw new Error(`attachSecondApp: launcher failure (a): something already answers on ${v6}`);

  mkdirSync(OUT_DIR, { recursive: true });
  const logFd = openSync(join(OUT_DIR, "second-app.log"), "a");
  const env = secondAppEnv(process.env, dataFolder, launched);
  const child = spawn(exe, [], { cwd: join(SHELL_DIR, "src-tauri"), shell: false, env, detached: true, windowsHide: true, stdio: ["ignore", logFd, logFd] });
  const spawnErrorPromise = new Promise((_resolve, reject) => {
    child.on("error", (err) => reject(new Error(`attachSecondApp: launcher failure: failed to spawn "${exe}": ${err.message} -- see e2e/out/second-app.log`)));
  });
  child.unref();

  const { up, met } = await Promise.race([waitForCdpUp(v6, timeoutMs), spawnErrorPromise]);
  if (!up) {
    const words = gaveUpWords(met, child, "the app");
    await killTree(child.pid);
    throw new Error(`attachSecondApp: launcher failure (b): app B never answered on ${v6} within ${timeoutMs}ms -- see e2e/out/second-app.log${words}`);
  }
  const [a, b] = [await cdpVersion(v4), await cdpVersion(v6)];
  if (a === null || b === null || browserOf(a) === browserOf(b)) {
    await killTree(child.pid);
    throw new Error(`attachSecondApp: launcher failure (b): the endpoints are not two browsers (A ${browserOf(a)}, B ${browserOf(b)})`);
  }
  const browser = await chromium.connectOverCDP(v6);
  const page = await findAppPage(browser);
  return {
    browser,
    page,
    pid: child.pid,
    stop: async () => {
      await browser.close().catch(() => {});
      await killTree(child.pid);
    },
  };
}

async function stopSession(browser, launched, child) {
  // `Browser.close()` on a CDP-attached browser disconnects rather than closing the real browser
  // process (Playwright's own documented behavior for `connectOverCDP`) -- safe to call
  // unconditionally. Only `launched` sessions get the process tree killed below; an
  // already-running app this call merely attached to is left up for further interactive use.
  await browser.close().catch(() => {});
  if (launched && child) {
    await killTree(child.pid);
  }
}

/** Subscribes to `page`'s console/pageerror streams for the lifetime of the session. Every entry
 * is kept (not just render-trace lines) so a report can show the full console alongside the
 * filtered view -- `debug-session.mjs`'s report does both. */
export function attachConsole(page) {
  const entries = [];

  const onConsole = (msg) => {
    entries.push({ kind: "console", type: msg.type(), text: msg.text(), at: Date.now() });
  };
  const onPageError = (err) => {
    entries.push({ kind: "pageerror", type: "pageerror", text: err?.message ?? String(err), at: Date.now() });
  };

  page.on("console", onConsole);
  page.on("pageerror", onPageError);

  return {
    entries,
    renderTrace: () => entries.filter((e) => e.text.includes("[render-trace]")),
    errors: () => entries.filter((e) => e.type === "error" || e.kind === "pageerror"),
    dispose: () => {
      page.off("console", onConsole);
      page.off("pageerror", onPageError);
    },
  };
}

/**
 * Resolves once `traceFn()`'s length has been unchanged for `quietMs` (`{settled: true, count}`),
 * or after `timeoutMs` regardless (`{settled: false, count}`). Never rejects: a canvas that never
 * settles is a finding for the caller to report, not a harness failure.
 */
export async function waitForSettle(traceFn, { quietMs = 3000, timeoutMs = 45_000 } = {}) {
  const POLL_MS = 200;
  const start = Date.now();
  let lastCount = traceFn().length;
  let lastChangeAt = start;

  while (true) {
    await sleep(POLL_MS);
    const count = traceFn().length;
    const now = Date.now();
    if (count !== lastCount) {
      lastCount = count;
      lastChangeAt = now;
    }
    if (now - lastChangeAt >= quietMs) {
      return { settled: true, count: lastCount };
    }
    if (now - start >= timeoutMs) {
      return { settled: false, count: lastCount };
    }
  }
}


// ------------------------------------------------------------------------------------------------
// The A9' interior-pixel mechanism, MOVED here verbatim from `regression.mjs` (2026-09-17, P3b T10).
//
// Why it moved rather than being copied: `e2e/source-changed.mjs` needs the same "find a
// read-back-verified non-background pixel and convert it to a CSS page point" mechanism, and
// `regression.mjs` runs `await main()` at module scope -- importing from it would run the whole
// regression suite. So the closure moved to this module, which is already the shared one, and
// `regression.mjs` imports it back. **Every function and constant below is byte-identical to what
// it was in `regression.mjs`; only the `export` keyword was added.** Their doc comments, including
// every finding and threshold justification, moved with them unchanged.
//
// **`export` was added UNIFORMLY, and nine of these exports have no importer outside this file** --
// `BISECTION_COARSE_COLS`, `BISECTION_COARSE_ROWS`, `BISECTION_SUBDIVIDE`,
// `BISECTION_FINAL_PATCH_MAX_PX`, `BISECTION_DENSE_FRACTION_TARGET`, `INTERIOR_PATCH_RADIUS`,
// `ALPHA_INTERIOR_THRESHOLD`, `neighborhoodRegions` and `parseAlpha` are read only by the functions
// beside them. Exporting them anyway is what keeps the bodies byte-identical to what `regression.mjs`
// had, which is the property the move claims and a reader can check; making the set minimal would
// have meant editing the moved text. Stated here so an unimported `export` reads as that choice
// rather than as a leftover. This is an e2e module, not a product surface -- the caller rule the
// gates run is about product code (`DECISIONS-PENDING.md:44`).
// ------------------------------------------------------------------------------------------------

export const BISECTION_COARSE_COLS = 8; // task's own "e.g. 8x5" coarse grid
export const BISECTION_COARSE_ROWS = 5;
export const BISECTION_SUBDIVIDE = 4; // 4x4, both bisection levels
export const BISECTION_FINAL_PATCH_MAX_PX = 12; // "repeat once more if the sub-region is still larger
// than ~12x12 px" -- task's own stopping bound.
export const BISECTION_DENSE_FRACTION_TARGET = 0.9; // task's own confidence bar for the final patch;
// not a loop-control value -- `findInteriorCandidate` always runs its full 2-3 levels and simply

export const INTERIOR_PATCH_RADIUS = 2; // 5x5 patch (task's own "or a 5x5 patch" option) -- one pixel
// wider than a bare 3x3/8-neighbourhood, for margin against a 2px-wide AA transition band.
export const ALPHA_INTERIOR_THRESHOLD = 150; // of 255 -- see this section's own doc comment for the data.

export function fractionOf(summary) {
  return summary.totalPixels > 0 ? summary.nonBackgroundCount / summary.totalPixels : 0;
}

export function bufferPointToCss(point, canvasRect, bufferWidth, bufferHeight, flipY) {
  const scaleX = canvasRect.width / bufferWidth;
  const scaleY = canvasRect.height / bufferHeight;
  const cssX = canvasRect.left + (point.x + 0.5) * scaleX;
  const cssY = flipY
    ? canvasRect.top + canvasRect.height - (point.y + 0.5) * scaleY
    : canvasRect.top + (point.y + 0.5) * scaleY;
  return {
    x: Math.min(canvasRect.left + canvasRect.width, Math.max(canvasRect.left, cssX)),
    y: Math.min(canvasRect.top + canvasRect.height, Math.max(canvasRect.top, cssY)),
  };
}

export function samePoint(a, b) {
  return !!a && !!b && a.x === b.x && a.y === b.y;
}

export function neighborhoodRegions(point, bufferWidth, bufferHeight, radius) {
  const regions = [];
  for (let dy = -radius; dy <= radius; dy++) {
    for (let dx = -radius; dx <= radius; dx++) {
      const x = point.x + dx;
      const y = point.y + dy;
      if (x < 0 || y < 0 || x >= bufferWidth || y >= bufferHeight) continue;
      regions.push({ x: x / bufferWidth, y: y / bufferHeight, w: 1 / bufferWidth, h: 1 / bufferHeight });
    }
  }
  return regions;
}

export function parseAlpha(rgba) {
  const parts = rgba.split(",").map(Number);
  return parts.length === 4 ? parts[3] : NaN;
}

export async function verifyInteriorCandidate(page, point, bufferWidth, bufferHeight) {
  const regions = neighborhoodRegions(point, bufferWidth, bufferHeight, INTERIOR_PATCH_RADIUS);
  if (regions.length === 0) {
    return { ok: false, reason: "no in-bounds neighbourhood pixels (candidate at the buffer's own corner)" };
  }
  const summary = await page.evaluate((r) => window.__SPATIAL_E2E__.capturePixels(r), regions);
  const allInterior = summary.regions.every((r) => r.totalPixels > 0 && r.nonBackgroundCount === r.totalPixels);
  if (!allInterior) {
    const missCount = summary.regions.filter((r) => r.nonBackgroundCount !== r.totalPixels).length;
    return { ok: false, reason: `${missCount}/${summary.regions.length} neighbourhood pixels touch background (edge-adjacent)` };
  }
  const highAlphaBin = (summary.topColors ?? []).find((c) => c.rgba !== "0,0,0,0" && parseAlpha(c.rgba) >= ALPHA_INTERIOR_THRESHOLD);
  if (!highAlphaBin) {
    return {
      ok: false,
      reason: `neighbourhood fully non-background but no captured colour has alpha >= ${ALPHA_INTERIOR_THRESHOLD} (topColors: ${(summary.topColors ?? []).map((c) => c.rgba).join(" | ")})`,
    };
  }
  return { ok: true, reason: `${regions.length}-pixel neighbourhood entirely non-background; alpha ${parseAlpha(highAlphaBin.rgba)} >= ${ALPHA_INTERIOR_THRESHOLD} (${highAlphaBin.rgba})` };
}

export function subdivideRegion(region, cols, rows) {
  const out = [];
  for (let gy = 0; gy < rows; gy++) {
    for (let gx = 0; gx < cols; gx++) {
      out.push({
        x: region.x + (gx / cols) * region.w,
        y: region.y + (gy / rows) * region.h,
        w: region.w / cols,
        h: region.h / rows,
      });
    }
  }
  return out;
}

export async function captureDensest(page, regions) {
  const summary = await page.evaluate((r) => window.__SPATIAL_E2E__.capturePixels(r), regions);
  let idx = 0;
  for (let i = 1; i < summary.regions.length; i++) {
    if (fractionOf(summary.regions[i]) > fractionOf(summary.regions[idx])) idx = i;
  }
  return { summary, region: regions[idx], fraction: fractionOf(summary.regions[idx]) };
}

export async function findInteriorCandidate(page) {
  const levels = [];
  const whole = { x: 0, y: 0, w: 1, h: 1 };

  // (a) coarse grid over the whole buffer.
  let picked = await captureDensest(page, subdivideRegion(whole, BISECTION_COARSE_COLS, BISECTION_COARSE_ROWS));
  levels.push({ label: `coarse ${BISECTION_COARSE_COLS}x${BISECTION_COARSE_ROWS}`, fraction: picked.fraction });
  let bufferWidth = picked.summary.width;
  let bufferHeight = picked.summary.height;
  let bestRegion = picked.region;
  let bestFraction = picked.fraction;

  if (picked.fraction > 0) {
    // (b) subdivide the densest coarse region.
    picked = await captureDensest(page, subdivideRegion(bestRegion, BISECTION_SUBDIVIDE, BISECTION_SUBDIVIDE));
    levels.push({ label: `subdivide ${BISECTION_SUBDIVIDE}x${BISECTION_SUBDIVIDE} (level 1)`, fraction: picked.fraction });
    bufferWidth = picked.summary.width;
    bufferHeight = picked.summary.height;
    bestRegion = picked.region;
    bestFraction = picked.fraction;

    // (c) repeat once more only if that sub-region is still bigger than ~12x12px.
    const patchPxW = bestRegion.w * bufferWidth;
    const patchPxH = bestRegion.h * bufferHeight;
    if (bestFraction > 0 && (patchPxW > BISECTION_FINAL_PATCH_MAX_PX || patchPxH > BISECTION_FINAL_PATCH_MAX_PX)) {
      picked = await captureDensest(page, subdivideRegion(bestRegion, BISECTION_SUBDIVIDE, BISECTION_SUBDIVIDE));
      levels.push({ label: `subdivide ${BISECTION_SUBDIVIDE}x${BISECTION_SUBDIVIDE} (level 2)`, fraction: picked.fraction });
      bufferWidth = picked.summary.width;
      bufferHeight = picked.summary.height;
      bestRegion = picked.region;
      bestFraction = picked.fraction;
    }
  }

  // (d) the final patch's CENTER pixel is the candidate.
  const centerXFrac = bestRegion.x + bestRegion.w / 2;
  const centerYFrac = bestRegion.y + bestRegion.h / 2;
  const candidate = {
    x: Math.min(bufferWidth - 1, Math.max(0, Math.round(centerXFrac * bufferWidth))),
    y: Math.min(bufferHeight - 1, Math.max(0, Math.round(centerYFrac * bufferHeight))),
  };

  return {
    candidate,
    bufferWidth,
    bufferHeight,
    finalFraction: bestFraction,
    denseEnough: bestFraction >= BISECTION_DENSE_FRACTION_TARGET,
    levels,
  };
}


// ------------------------------------------------------------------------------------------------
// The zoom-notch primitives A9' drives its interior search with, MOVED here verbatim from
// `regression.mjs` (2026-09-17, P3b T10 round 4, on the human's round-9 ruling).
//
// **The LOOP itself is not here, and that is stated rather than glossed:** in `regression.mjs` it is
// inline inside `stepA9`, not a function, and it leaves nine local bindings behind it that the rest
// of that step reads (`grid`, `fractions`, `denseIdx`, `emptyIdx`, `interiorVerified`,
// `orderedCandidates`, `rect`, `notchesUsed`, `successBisectionFraction`). Extracting it would be a
// refactor of that step, not a move, and `regression.mjs` is a suite this round cannot re-run. So
// every primitive the loop CALLS is shared byte-identical below, and
// `e2e/source-changed.mjs` runs the same control flow over them -- notch 0 first, then real wheel
// zoom-ins to the same `MAX_ZOOM_NOTCHES` budget, re-bisecting and re-verifying per notch, with the
// same early stop on two consecutive frame-wide non-background decreases -- with each condition
// named at its own line there.
// ------------------------------------------------------------------------------------------------

export const ZOOM_NOTCH_DELTA_Y = -300; // one "zoom in" wheel notch -- the same magnitude A5'/A6'/A8'
// already use for their own zoom gestures, just repeated here rather than reinvented.
export const MAX_ZOOM_NOTCHES = 15; // entry 21/P10's own bound, unchanged by this fix -- the search below
// tries notch 0 (no zoom) FIRST, then up to this many zoom-in notches, so up to 16 attempts total.

export function gridRegions() {
  const regions = [];
  for (let gy = 0; gy < 3; gy++) {
    for (let gx = 0; gx < 3; gx++) {
      regions.push({ x: gx / 3, y: gy / 3, w: 1 / 3, h: 1 / 3 });
    }
  }
  return regions;
}

export async function canvasRect(page) {
  return page.evaluate(() => {
    const el = document.querySelector(".working-canvas");
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { left: r.left, top: r.top, width: r.width, height: r.height };
  });
}

export async function doWheel(page, center, deltaY) {
  await page.mouse.move(center.x, center.y);
  await page.mouse.wheel(0, deltaY);
}

export function hasFreshRenderTraceMotion(entries, sinceCount) {
  return entries.length > sinceCount && entries.slice(sinceCount).some((e) => /view-state|viewport_query/.test(e.text));
}

export async function zoomInOneNotch(page, consoleHandle, center) {
  const before = consoleHandle.renderTrace().length;
  await doWheel(page, center, ZOOM_NOTCH_DELTA_Y);
  const settle = await waitForSettle(() => consoleHandle.renderTrace(), { quietMs: 1500, timeoutMs: 15_000 });
  return { motion: hasFreshRenderTraceMotion(consoleHandle.renderTrace(), before), settled: settle.settled };
}

// hoverIdAfterBarrier: a hover id is taken only after the hover pick for the new pointer has run (PLAN node
// e2e-hover-establishing-read-stale). Private copies of the readout contract follow; not exported.
const HOVER_BARRIER_CLEAR_TIMEOUT_MS = 5_000; // a harness bound (ADR-018), not a measurement
const HOVER_BARRIER_OFFSET_PX = 4; // CSS px outside the canvas edge at which the pointer leaves it
// waitForCondition, as in regression.mjs (code identical):
async function waitForCondition(getValue, predicate, timeoutMs, pollMs = 200) {
  const start = Date.now();
  let last;
  while (Date.now() - start < timeoutMs) {
    last = await getValue();
    if (predicate(last)) return { ok: true, last };
    await sleep(pollMs);
  }
  return { ok: false, last };
}
// readHoverReadoutState, as in regression.mjs (code identical):
async function readHoverReadoutState(page) {
  return page.evaluate(() => {
    const el = document.querySelector(".hover-readout");
    if (!el) return { state: "clear", text: null, id: null, marker: null };
    const text = el.textContent ?? null;
    const m = /^id (\d+)/.exec(text ?? "");
    const markerEl = el.querySelector(".hover-readout-confirming-marker");
    const marker = markerEl ? markerEl.textContent : null;
    if (el.classList.contains("hover-readout-below-resolution")) {
      return { state: "refusal", text, id: null, marker };
    }
    if (el.classList.contains("hover-readout-confirming")) {
      return { state: "confirming", text, id: m ? m[1] : null, marker };
    }
    return { state: "confirmed", text, id: m ? m[1] : null, marker };
  });
}
// hoverReadoutId, as in regression.mjs (code identical):
function hoverReadoutId(readout) {
  return readout !== null && readout.state === "confirmed" ? readout.id : null;
}
// RECORDED MUTATION M-B (e2e-hover-establishing-read-stale), OBSERVED AT f9e1f8dc793785f02a72346407261f825fac225b, applied once and reverted (clean before and after):
// the `page.mouse.move(leave.x, leave.y)` line deleted, the clear-wait kept. At window 1280 x 801 K6 failed with "K6/re-pick: hover barrier: .hover-readout did not
// reach the clear state within 5000ms of the pointer leaving .working-canvas".
/** Before the candidate move: read the standing readout, leave the canvas, wait for `clear` (the candidate move then replaces
 * deck's pending leave request, and no settle re-pick stands), then move to `target` (a CSS point) and poll for a CONFIRMED id. Returns { ok, last }. */
export async function hoverIdAfterBarrier(page, target, label) {
  const standing = await readHoverReadoutState(page);
  const leave = await page.evaluate((off) => {
    const c = document.querySelector(".working-canvas");
    if (!c) return null;
    const r = c.getBoundingClientRect();
    const outside = (p) => { const e = document.elementFromPoint(p.x, p.y); return !!e && e !== c && !c.contains(e); };
    return [{ x: r.left + r.width / 2, y: r.top - off }, { x: r.left - off, y: r.top + r.height / 2 }].find(outside) ?? null;
  }, HOVER_BARRIER_OFFSET_PX);
  if (!leave) throw new Error(`${label}: hover barrier: no point ${HOVER_BARRIER_OFFSET_PX} CSS px above the top edge or left of the left edge of .working-canvas lies outside it`);
  await page.mouse.move(leave.x, leave.y);
  const cleared = await waitForCondition(() => readHoverReadoutState(page), (s) => s.state === "clear", HOVER_BARRIER_CLEAR_TIMEOUT_MS);
  if (!cleared.ok) {
    throw new Error(`${label}: hover barrier: .hover-readout did not reach the clear state within ${HOVER_BARRIER_CLEAR_TIMEOUT_MS}ms of the pointer leaving .working-canvas (standing readout ${JSON.stringify(standing)}, last state seen ${JSON.stringify(cleared.last)})`);
  }
  await page.mouse.move(target.x, target.y);
  const result = await waitForCondition(() => readHoverReadoutState(page), (r) => hoverReadoutId(r) !== null, 5_000);
  console.log(`[hover-barrier] ${label}: standing before ${JSON.stringify(standing)}; ${standing.state === "clear" ? "found clear already" : "saw the change to clear"}; ` + (result.ok ? `confirmed id ${hoverReadoutId(result.last)}` : `no id, last state ${JSON.stringify(result.last)}`));
  return result;
}

/**
 * Opens `path` over a filter or a style that is not saved in a project (AN-OPEN-OVER-CHANGES-IN-NO-PROJECT-ASKS-FIRST-FULL-PREREGISTRATION.md, section 4):
 * starts the open, waits for the question, presses "Open anyway" with a real click, moves the real pointer out of the block and answers the open's outcome.
 * No hook answers for the app. It throws if no question comes; only the timing suite passes `mayNotCome`, with its reason beside the call.
 */
export async function openOverChanges(page, path, { opts, mayNotCome = false } = {}) {
  await page.evaluate(([p, o]) => {
    const open = (window.__overChanges = { done: false });
    open.promise = window.__SPATIAL_E2E__.openPath(p, o).finally(() => (open.done = true));
  }, [path, opts]);
  // The question stands before the open is sent, so an open that has ended without one met none.
  await page.waitForFunction(() => window.__overChanges.done || document.querySelector(".open-over-changes-ask") !== null, null, { timeout: 0 });
  if (await page.evaluate(() => document.querySelector(".open-over-changes-ask") !== null)) {
    await page.locator(".open-over-changes-go").click();
    await page.mouse.move(550, 350); // over the map: a question that follows at the same place has live buttons once the pointer is off the pressed spot
  } else if (!mayNotCome) {
    throw new Error(`openOverChanges: the open of ${path} ended with no question`);
  }
  return page.evaluate(() => window.__overChanges.promise);
}
