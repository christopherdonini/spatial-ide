**A lead, not gate evidence:** by the human's message of 2026-12-18 (`state/directives/2026-12-18-the-humans-message-four-platform-runs-of-2026-12-18-are-leads-check-run-4-against-known-limitations-and-the-plan.md`) and the advisor's ruling ADV-2026-12-18-31, item 2 (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-31-four-platform-runs-are-leads-items-102-and-103-drafted-by-the-architect-the-gate-waits-for-them.md`), the four reports of that day are filed as consults, and no merge, gate or build waits for them; each is a lead.
*Custodian's filing note (2026-12-18): a Claude Platform session's report, filed under that message and that ruling; a reading and not Authority. By ADV-2026-12-18-31 item 4 it is one lead on the ledger, graded S3, with no node (ledger 1218zx); what it touches is the human's, and the advisor brings it to the human as one draft after the tag. It was read for a personal matter before filing (ADV-2026-11-26-07) by a script's screen for the kinds that ruling names and for names, accounts, addresses, paths and figures of the laptop, with every line the screen flagged read; none was a personal matter. Provenance: the human's advisory folder for this project, `PLATFORM-RUNS-2026-12-18/AUDIT-OUTBOUND-CONNECTIONS-2026-12-18.md` (22146 bytes, sha256 653c10e0bd1478c9bf8d6338474985ab0714682c3cae8ea6985770ef9dba2a0d; modified 2026-12-18T15:39:02Z), named in that folder's INDEX.md (as it stood at filing: 3894 bytes, sha256 c639ea7739460c72838980df2799a054a864100050b18002d0d86854495c653d; modified 2026-12-18T16:34:57Z; it also lists a second batch of the same day, runs 5 to 8, not filed here) as run 3: session sesn_01KHiocWjndZtKMHF6BpSpto, agent spatial-ide-drift-sweeper (claude-fable-5-2, effort high), US$ 7.49 of a US$ 11.00 limit, 1164 s active, ended on end_turn.*

---

# Audit: outbound connections of the application as built, 2026-12-18 (Cowork chat)

Provenance. An independent agent on the Claude Platform (claude-fable-5-2, effort high; agent `spatial-ide-drift-sweeper` version 2, system prompt replaced for the session (SYSTEM-OVERRIDE-READ in REQUESTS.md)) cloned the public repository in a fresh cloud sandbox and worked at the commits its first lines name (main was 45c65d22 when the run started). It changed nothing outside its sandbox, pushed nothing, opened nothing. The Cowork chat started the session (sesn_01KHiocWjndZtKMHF6BpSpto) through the platform API at 2026-12-18T15:12Z at the human's request and fetched the agent's final message verbatim; nothing below the rule is edited. The session ended on `end_turn`: cost US$7.49 of a US$11.00 limit, 1164 active seconds, 1 agent message(s) of which the last is filed. The request is in `REQUESTS.md` (run 3). The report below the rule: 21064 bytes, sha256 c7697863bafd3cb66eaee683e1ab1838d340978250a2321f2971ff6b3900f919. It is a reading and a lead, not a gate and not a ruling.

---

**Commit checked out: `efa079a6a9a5566a1b7321b197acbb871fe9bf23` (head of main).** The task's quick search was at 45c65d22; head is one commit later and that commit touches only governance/, site/ and state/. `origin/release/v0.2` is `7f366ca6`.

# Outbound network audit: what is true today

## Short answer

By the code I read, the application's own code opens no outbound connection in the default installed build. Three of the five quick-search claims hold; two are wrong as worded. There are five ways the application can still cause a connection, and none of them is pinned by a test:

1. The installer downloads Microsoft's WebView2 bootstrapper when the runtime is missing.
2. The page is granted a plugin command that opens any http or https address in the system browser. No product code calls it.
3. The page's graphics library loads a script from a public CDN if a debug flag is set in session storage.
4. A UNC path or a cloud-synced file reaches the network through the operating system.
5. The statically linked DuckDB can download extensions; this is closed for implicit loads by a setting, and for explicit ones only because no statement path exists.

Nothing was built or run. "Confirmed" means confirmed by reading; "suspected" means I could not support it from the sources I had.

**How I read third-party code.** `cargo tree` could not run (no registry access), so per-target feature resolution is not computed. I read the locked versions of seven upstream projects from their public repositories at the matching tags, read-only:

| Upstream | Tag | Commit |
|---|---|---|
| tauri | tauri-v2.11.5 | 7cd71369 |
| plugins-workspace | opener-v2.5.4 | 5c7668b6 |
| duckdb-rs | v1.10505.0 | 88f673c5 |
| luma.gl | v9.3.6 | 725fed5e |
| loaders.gl | v4.4.4 | 44e7a4e9 |
| deck.gl | v9.3.9 | f8a9c475 |
| probe.gl | v4.1.1 | bd33a0cf |

## The five quick-search claims

| Claim | Verdict |
|---|---|
| The Rust dependencies hold no HTTP client | **Wrong as worded** (confirmed). `ureq` 3.3.0 is in `Cargo.lock:2297 @ efa079a6`; `reqwest` 0.13.4 is in `frontends/shell/src-tauri/Cargo.lock:3585 @ efa079a6`. Neither is in the Windows run-time graph by the upstream manifests (section 1). |
| DuckDB autoload and autoinstall are off and tested | **Holds** (confirmed), for implicit loads on product connections only (section 2). |
| The only listener binds 127.0.0.1 | **Holds for the default build** (confirmed): `protocol/data-plane/src/server.rs:287-292 @ efa079a6`. A second listener, a WebView2 remote-debugging port, exists only under the `measure-build` feature: `frontends/shell/src-tauri/src/lib.rs:614-631 @ efa079a6`. |
| No outside address appears in the shell's source | **Wrong in a narrow sense** (confirmed). `frontends/shell/src-tauri/src/publish.rs:1385 @ efa079a6` holds the repository's GitHub address, written into every exported bundle. The page's bundled libraries carry three CDN addresses (section 3). |
| The Tauri configuration has no updater | **Holds** (confirmed): `frontends/shell/src-tauri/tauri.conf.json:1-46 @ efa079a6` has no `plugins` key, and neither lock holds an updater crate. |

## 1. Rust crates that can open a socket or resolve a name

No DNS resolver, telemetry or crash-reporter crate is in either lock, and no TLS crate outside the build-time chain below (confirmed, by listing all 279 and 603 package names). No product source calls a client API; my search of `engine/src`, `kernel/src`, both protocol crates, `renderer/src` and the shell's Rust source found one socket call, the loopback listener.

| Crate | Pulled in by | Features, as far as the manifests show | Our use |
|---|---|---|---|
| tokio 1.53.1 (with mio, socket2) | kernel, data-plane; shell | `net` among others: `Cargo.toml:47 @ efa079a6`. Shell: `sync, rt-multi-thread, time`: `frontends/shell/src-tauri/Cargo.toml:63 @ efa079a6` | Loopback listener only: `protocol/data-plane/src/server.rs:287 @ efa079a6` (confirmed) |
| axum 0.8.9, hyper 1.11.0, hyper-util, tokio-tungstenite 0.29.0, tungstenite | data-plane | `ws`: `protocol/data-plane/Cargo.toml:11 @ efa079a6` | Server on loopback. Tests connect as a client to 127.0.0.1 through dev-dependencies (`kernel/Cargo.toml:39 @ efa079a6`; `kernel/tests/end_to_end.rs:85 @ efa079a6`). Whether tungstenite's client code is compiled into the release binary is suspected; I did not read axum's manifest. |
| libduckdb-sys 1.10505.0 (DuckDB's C++) | engine | `bundled, parquet, json`: `engine/Cargo.toml:48 @ efa079a6` | DuckDB can itself download extensions. The repository records it happening before the fix: `engine/src/pool.rs:899-905 @ efa079a6`. I did not read the C++. |
| reqwest 0.13.4 (with tower-http, tokio-util, ipnet) | tauri 2.11.5, shell lock only | Declared for Android and iOS targets only: upstream tauri `crates/tauri/Cargo.toml:145-150 @ 7cd71369` | Not in a desktop build; never called by our code (confirmed from the manifest) |
| tauri-plugin-opener 2.5.4, with `open` 5.4.1 (and zbus on Linux) | shell: `frontends/shell/src-tauri/Cargo.toml:59 @ efa079a6` | default | Registered at `frontends/shell/src-tauri/src/lib.rs:258 @ efa079a6`; no call from our Rust or page code (section 3) |
| tauri 2.11.5, wry 0.55.1, webview2-com 0.38.2 | shell | tauri `features = []`: `frontends/shell/src-tauri/Cargo.toml:58 @ efa079a6` | They drive WebView2; any traffic is the webview's |

**Build time only (a separate list).**
- `ureq` with rustls, rustls-webpki, webpki-roots and ring is a build-dependency of libduckdb-sys: upstream duckdb-rs `crates/libduckdb-sys/Cargo.toml:52 @ 88f673c5`. Its download code sits in a module compiled only without `bundled`, and runs only when `DUCKDB_DOWNLOAD_LIB` is set: upstream `crates/libduckdb-sys/build.rs:27-30, 140-141, 293-297 @ 88f673c5`. With `bundled`, the build unpacks a vendored archive: upstream `crates/libduckdb-sys/build_bundled_cc.rs:45-56 @ 88f673c5` (confirmed).
- The Tauri bundler downloads NSIS and a helper DLL from GitHub when it builds the installer: upstream tauri `crates/tauri-bundler/src/bundle/windows/nsis/mod.rs:39-43, 122-145 @ 7cd71369` (confirmed).
- `npm ci` and cargo fetch from their registries in CI: `.github/workflows/tauri-build.yml @ efa079a6`.

## 2. DuckDB

| Route | What stops it here | Test that pins it |
|---|---|---|
| Autoload and autoinstall on first reference | Two settings on every product connection: `engine/src/pool.rs:185-187, 431-442 @ efa079a6`. The fixture-only rewriter uses the same function: `engine/src/layout.rs:272 @ efa079a6` (confirmed) | `engine/src/pool.rs:872, 907, 967, 989 @ efa079a6` |
| httpfs | Not compiled in; only core_functions, parquet and json are: upstream `build_bundled_cc.rs:37-43 @ 88f673c5`. It cannot be autoloaded (confirmed) | `engine/src/pool.rs:907 @ efa079a6` asserts the refusal text, not installed, not loaded, no file written |
| Remote paths (http, https, s3, az, gs, hf) | Two gates. `path.is_file()` runs before any DuckDB call: `engine/src/dataset.rs:374-378 @ efa079a6`; the first DuckDB call is at `:401`. Then the settings above. | Only `https://` through `read_parquet` is pinned (`engine/src/pool.rs:791-792 @ efa079a6`). The other prefixes are suspected to fail the same way. No test opens a URL through `Dataset::open`. |
| Explicit INSTALL, LOAD, ATTACH, SET; community extensions | **No setting.** The engine issues none, and a filter predicate cannot carry them: allowlist admission at `engine/src/predicate.rs:9-27 @ efa079a6`. The form already says the settings cover implicit loads only: `governance/forms/engine/EXTENSION-AUTOLOAD-PREREGISTRATION.md:240 @ efa079a6` (confirmed) | `engine/tests/predicate_admission.rs:80 @ efa079a6`; `engine/tests/admission_property_campaign.rs:1061 @ efa079a6`, with hostile rows at `:407-410` |

**What happens when a user opens:**

- **A URL.** The only user route is the OS file picker (`frontends/shell/src/admission/AdmissionPanel.tsx:506-510 @ efa079a6`). A URL string sent to `open_dataset` is refused with "is not a readable file", or as a glob pattern if it holds `?` or `*` (`engine/src/dataset.rs:1966-1977 @ efa079a6`). No DuckDB call is made (confirmed by reading; not pinned by a test). Suspected edge on Linux and macOS: a local folder tree literally named like the URL would pass the first gate and reach the second.
- **A UNC path.** Nothing refuses it; the extended `\\?\UNC\` form is accommodated at `engine/src/dataset.rs:1951-1958 @ efa079a6`. The watcher, the stat and DuckDB's reads go through the operating system, which speaks SMB. **This reaches a network through the OS, not through this code** (confirmed).
- **A file in a cloud-synced folder.** No special handling; the OS downloads it on first read. **Also through the OS.** Recorded at `KNOWN-LIMITATIONS.md:569-570 @ efa079a6`.
- **A project file from elsewhere.** It cannot carry a UNC path or URL. A project-relative locator refuses `\`, `:` and `..` (`kernel/src/dataset_ref.rs:595-617 @ efa079a6`), and the other locator kind carries no path (`kernel/src/dataset_ref.rs:124-134 @ efa079a6`) (confirmed).

## 3. The shell

**Configuration, whole** (confirmed): `frontends/shell/src-tauri/tauri.conf.json:1-46 @ efa079a6`.
- `csp` is `null` (`:22`), as `docs/09_Security_and_Privacy.md:40 @ efa079a6` records.
- `withGlobalTauri` is false (`:13`); there is one window.
- The only bundle target is `nsis` (`:27`).
- There is no updater, no `plugins` key and no `webviewInstallMode` key.

**Capabilities, whole** (confirmed): `frontends/shell/src-tauri/capabilities/default.json:6-10 @ efa079a6` grants `core:default`, `opener:default` and `dialog:default` to the main window. There is no `remote` block.

**Allowed commands** (confirmed): 19 application commands, plus one in debug builds: `frontends/shell/src-tauri/src/lib.rs:678-704 @ efa079a6`.

**Plugins that can fetch, open a URL or start a process:**
- **opener** (confirmed). `opener:default` allows `open_url` for `http://*`, `https://*`, `mailto:*` and `tel:*`, and reveal-in-folder: upstream plugins-workspace `plugins/opener/permissions/default.toml:3-10` and `plugins/opener/permissions/allow-default-urls.toml @ 5c7668b6`.
  - The plugin installs a click listener that sends any `<a target="_blank">` to the system browser: upstream `plugins/opener/src/lib.rs:185-189, 235-236 @ 5c7668b6`.
  - The product page imports no opener API and has no anchor, so nothing triggers it today (confirmed by search of non-test `frontends/shell/src`).
  - With `csp: null`, any script that reaches the page can call it.
- **dialog** (confirmed): message, save and open dialogs only. It is used from Rust at `frontends/shell/src-tauri/src/commands.rs:531-544 @ efa079a6`.

**The page's own code** (confirmed).
- One network call: a WebSocket at `frontends/shell/src/streaming/adapterWs.ts:39 @ efa079a6`, to the address the Rust side returns, fixed to `ws://127.0.0.1:{port}/stream` at `frontends/shell/src-tauri/src/commands.rs:457 @ efa079a6`.
- No `fetch`, EventSource, beacon, web font, image, map tile or style address.
- Fonts are system stacks: `frontends/shell/src/styles.css:6 @ efa079a6`.
- Layers receive in-memory data: `frontends/shell/src/canvas/buildLayers.ts:466-572 @ efa079a6`.

**Runtime npm dependencies**: 40 packages, all resolved from the npm registry (`frontends/shell/package.json:59-68 @ efa079a6`; lock). No telemetry package. Library defaults that name a host:
- **luma.gl 9.3.6** loads `https://unpkg.com/webgl-debug@2.0.1/index.js` when `debug` or `debugWebGL` is set, and Spector from jsdelivr when `debugSpectorJS` is set.
  - Addresses: upstream luma.gl `modules/webgl/src/context/debug/webgl-developer-tools.ts:11` and `spector.ts:37 @ 725fed5e`.
  - Trigger: `modules/webgl/src/adapter/webgl-adapter.ts:83-89` and `modules/core/src/adapter/device.ts:466-473, 1031-1058 @ 725fed5e`.
  - The flags default to false in a webview, but are read from session storage under the key `__probe-luma.gl__`: upstream probe.gl `modules/log/src/loggers/probe-log.ts:58-61` and `modules/log/src/utils/local-storage.ts:23-27 @ bd33a0cf`.
  - Confirmed in the sources. That the strings survive into the shipped `dist` is suspected (not built). Setting the flag needs script in the page.
- **loaders.gl 4.4.4** falls back to `https://unpkg.com/@loaders.gl/…` for worker scripts: upstream loaders.gl `modules/worker-utils/src/lib/worker-api/get-worker-url.ts:59-70 @ 44e7a4e9`. deck.gl registers only its JSON and image loaders (upstream deck.gl `modules/core/src/lib/init.ts:43-47 @ f8a9c475`), and the image module has no worker (my search of it at 44e7a4e9), so the path is not reached today (confirmed).

**Links that open the system browser**: none in the shell page (confirmed). There is no navigation guard in the shell's Rust source; the main window must be an app URL at start (`frontends/shell/src-tauri/src/lib.rs:466-480 @ efa079a6`).

**Not measured**: the WebView2 runtime's own traffic (its updates and reputation checks). The default build passes it no extra arguments; only `measure-build` does: `frontends/shell/src-tauri/src/lib.rs:621-627 @ efa079a6`.

## 4. The installer and the first start

- With no `webviewInstallMode` set, Tauri's default is the download bootstrapper: upstream tauri `crates/tauri-utils/src/config.rs:998-1002 @ 7cd71369`.
- The installer skips WebView2 if the registry shows it installed. Otherwise it downloads `https://go.microsoft.com/fwlink/p/?LinkId=2124703` and runs it: upstream `crates/tauri-bundler/src/bundle/windows/nsis/installer.nsi:546-605 @ 7cd71369` (confirmed).
- `README.md:50-52 @ efa079a6` already says this.
- Nothing else downloads at install or first run by the configuration: bundled resources are local files (`frontends/shell/src-tauri/tauri.conf.json:40-44 @ efa079a6`), and CRS definitions are compiled in (`README.md:62-64 @ efa079a6`).

## 5. The exported bundle's viewer

When opened, the page requests only files of its own bundle (confirmed):
- `app.js`: `renderer/bundle-viewer/index.html:146 @ efa079a6`.
- `manifest.json`: `renderer/bundle-viewer/src/main.ts:471 @ efa079a6`.
- The style and partitions, resolved against the bundle root: `renderer/bundle-viewer/src/main.ts:218-236 @ efa079a6`.

A manifest path with any URI scheme is refused before it is fetched: `renderer/bundle-viewer/src/manifest.ts:315-345 @ efa079a6`.

Pinned by:
- `renderer/bundle-viewer/scripts/boundaries.test.mjs:33-55 @ efa079a6`, which scans the built files for any absolute URL;
- `renderer/bundle-viewer/scripts/manifest.test.mjs:791 @ efa079a6`;
- both run in `.github/workflows/product-ci-viewer.yml @ efa079a6`.

The page shows one link to the source repository, which the reader may click; it is not requested on load: `renderer/bundle-viewer/src/main.ts:346-352 @ efa079a6`.

## 6. Each path out

| Path | Closed today? | By what | Pinned by |
|---|---|---|---|
| Rust client call from kernel, engine, protocol, shell | Yes | No such call in source | Partly: a word scan of `engine/src` only (`engine/tests/slice.rs:1076-1141 @ efa079a6`); nothing for the kernel or shell |
| DuckDB implicit extension download | Yes | Two settings | `engine/src/pool.rs:872, 907 @ efa079a6` |
| DuckDB explicit INSTALL, LOAD, ATTACH | Yes, by absence | No statement path; predicate allowlist | `engine/tests/admission_property_campaign.rs:1061 @ efa079a6` |
| Opening a URL as a dataset | Yes | `is_file()` then the settings | Not pinned |
| Page `fetch` or WebSocket to a host | Yes | No such call; the one socket is loopback | Not pinned; no scan of the shell's `dist` |
| Opener: any http(s) address to the system browser | **Open to any script in the page** | Nothing calls it | Not pinned |
| luma.gl debug scripts from a CDN | Closed by default; **opens on a session-storage flag** | Library default | Not pinned |
| loaders.gl worker from a CDN | Yes | No worker loader registered | Not pinned |
| Exported viewer requesting off-bundle | Yes | Relative fetches; scheme refusal | `renderer/bundle-viewer/scripts/boundaries.test.mjs:33 @ efa079a6` |
| Installer: WebView2 bootstrapper | **Open when the runtime is missing** | Tauri default | Documented, not pinned |
| Updater, telemetry, crash reports | Yes | Not present | Not pinned |
| UNC path, cloud-synced folder | **Open, through the OS** | — | — |
| WebView2 runtime's own traffic | Not measured | — | — |

**Gaps**
1. Nothing pins the page: no content-security policy, and no scan of the shell's built files like the viewer's.
2. `opener:default` is granted and unused.
3. No setting stops an explicit DuckDB INSTALL or LOAD; test connections keep autoload on (`engine/src/pool.rs:160 @ efa079a6`).
4. The loopback bind is a run-time assertion, not a test.
5. The refusal of a URL path is not tested.
6. Both lock files hold HTTP clients that never ship, so a lock-file rule needs to tell build from run and mobile from desktop.

**Where `origin/release/v0.2` differs.**
- The same on every point above:
  - `engine/src/pool.rs:185-186 @ 7f366ca6`;
  - `protocol/data-plane/src/server.rs:287 @ 7f366ca6`;
  - `frontends/shell/src-tauri/src/lib.rs:188-189 @ 7f366ca6`;
  - `engine/src/dataset.rs:327-330 @ 7f366ca6`;
  - `tauri.conf.json` and the capabilities file are identical;
  - the socket-capable crates are the same;
  - deck.gl, luma.gl and loaders.gl are at the same versions.
- One difference matters to the cloud-folder case. v0.2 records that the first open of an online-only file can be refused: `KNOWN-LIMITATIONS.md:572-573 @ 7f366ca6`. Main tries the open once more: `kernel/src/skp.rs:1177-1180 @ efa079a6`.
- v0.2 has no `webview_chrome.rs`, so the installed build keeps WebView2's default menus and keys. Whether that opens a path out is suspected not, and unread.

## 7. Options for keeping it so (not ranked, none chosen)

**A. A check over the lock files in CI.**
- Files: a new script beside `scripts/audit-dependency-licenses.mjs`; an allowlist file holding today's entries; a step in `.github/workflows/product-ci-rust.yml` and `product-ci-shell.yml`.
- Cost: every new crate needs a look. The lock alone cannot tell build from run or mobile from desktop, so the check either runs `cargo tree --target` or carries a hand-kept allowlist (ureq, reqwest, the rustls chain, axum, hyper).
- Would not catch: sockets through tokio or std, which are already present; DuckDB's C++; the webview; a page `fetch` (not a dependency); a library's CDN default; OS paths.

**B. A content-security policy for the page** (the maintainer's own decision; stated, not recommended).
- What it would be: a policy in `frontends/shell/src-tauri/tauri.conf.json:22` that allows scripts, styles, images and fonts from the app itself, and connections only to the app, Tauri's IPC and `ws://127.0.0.1:*`. A separate, looser development policy would be needed for Vite.
- Files: `tauri.conf.json`; `docs/09_Security_and_Privacy.md:40-43` and ADR-020's consequence text; the e2e harness under `frontends/shell/e2e/`.
- Cost: a walkthrough to prove deck.gl, Arrow decoding and React's inline styles still work under it. Whether Arrow needs `unsafe-eval` is suspected and untested.
- Would not catch: Rust-side connections; the opener command (it is IPC, not a fetch); top-level navigation; WebView2's own traffic; OS paths.

**C. The kernel's suite with the network denied.**
- Files: a job or step in `.github/workflows/product-ci-rust.yml`; no source change.
- Cost: cheap on Linux, harder on Windows, the reference platform. Loopback must stay up because the tests connect to 127.0.0.1. Dependencies must be fetched before the cut.
- Would not catch: anything the tests do not exercise; a refused connection the code swallows; the page, the installer, the opener; OS paths.

**D. One module through which any outbound call must pass.**
- Files:
  - a new module in the kernel or protocol tree;
  - `docs/02` and `docs/09_Security_and_Privacy.md:15` (the "network only to domain Y" grant);
  - an ADR;
  - a source scan widened from `engine/tests/slice.rs:1076-1141` to `kernel/src` and `renderer/src`;
  - on the page side, one wrapper around the single site `frontends/shell/src/streaming/adapterWs.ts:39`, plus a scan of the shell's `dist` modelled on the viewer's.
- Cost: the door would be empty today. Word scans are noisy, since the kernel names URLs legitimately (`kernel/src/publish/mod.rs:1254 @ efa079a6`), and they are easy to evade.
- Would not catch: dependencies that connect on their own (DuckDB, WebView2, library CDN defaults); the opener, unless it is declared part of the door; OS paths.

## What this audit did not cover

- Per-target feature resolution, and the manifests of axum, hyper and tokio-tungstenite.
- DuckDB's C++ source.
- Any built artifact or measured traffic.
- `spikes/`, `protocol/transport-bakeoff`, `frontends/canvas-probe` and `site/`, which are not in the installed product.
- The `slice-host` and `publish-bundle` binaries, beyond the source search.
- The running cost: I could not read it from inside the sandbox, so I stopped once the seven questions were answered.