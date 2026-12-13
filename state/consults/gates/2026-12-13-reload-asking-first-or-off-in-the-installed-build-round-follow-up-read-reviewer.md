# The reload keys, their round at 1726a584: the reviewer's follow-up read of three clauses

*Filed by the custodian. The report of the reviewer (Opus, by its agent definition), the follow-up read under ADV-2026-12-13-22 item 1 (`state/directives/2026-12-13-advisor-ruling-adv-2026-12-13-22-the-reload-keys-the-three-cannot-say-clauses-a-follow-up-read-then-one-words-commit-then-the-series.md`) of the three clauses the one narrow read at 1726a584 could not say; by the facts script its first call was at 2026-12-13T16:53:29.446Z and its last at 2026-12-13T16:56:42.216Z, on claude-opus-5-5 alone, its calls Bash 50, Read 12, SubagentHandback 1; the 25 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-13T16:57:51Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (10192 bytes, sha256 a8f245519230f2422d46333bac434cc1d83bc6c760bfcdead093f1407e07e1c4). Nothing is changed. Its row in `state/gate-log.json` is row 1108 (node `reload-asking-first-or-off-in-the-installed-build`, reviewer, attempt 4). All three clauses are true, so under item 2 nothing comes back to the advisor, and the words commit of item 3 follows.*

---

KEYS FOLLOW-UP AT 1726a584, REVIEWER: zoom sentence true (wry from zoomHotkeysEnabled yes; default off yes); pages bullet true; item 2 third bullet true — cut/reload-asking-first-or-off-in-the-installed-build @ 1726a5848e75558ebf62fa76d96bb3e5b538f33d

**Start checks**
- `git -C D:/wt/read-keys-1213 rev-parse HEAD` printed R (1726a5848e75558ebf62fa76d96bb3e5b538f33d).
- `status --porcelain` printed nothing.
- `ls-remote` for the branch printed R.
- SIZES.txt: nr1.md (22250 B, 9e335c3b…cccbe) and ruling-22.md (2816 B, 1031c0cc…d7e47) both MATCH. One node script named each file by its full path. Output in rv2/f-01-sizes-check.txt.
- Crate versions in frontends/shell/src-tauri/Cargo.lock at R: tauri 2.11.5, tauri-utils 2.9.3, tauri-runtime 2.11.3, tauri-runtime-wry 2.11.4, wry 0.55.1. Each equals the brief's version, and each folder is present in the registry (rv2/f-05-versions.txt).

My files are in D:/wt-data/keys-read-1213/rv2, f-01 to f-19.

**1. The zoom sentence.** Trace in rv2/f-13-zoom-trace.txt; grep in f-06.

Does wry set WebView2's zoom-control setting from tauri's `zoomHotkeysEnabled`? **Yes.** The chain:
- **tauri-utils 2.9.3, src/config.rs, `struct WindowConfig`:** the struct has `serde(rename_all = "camelCase", deny_unknown_fields)`. The field `zoom_hotkeys_enabled: bool` has `serde(default, alias = "zoom-hotkeys-enabled")`. So the JSON key is `zoomHotkeysEnabled`, with the alias `zoom-hotkeys-enabled`. The field's doc comment says that on Windows it controls WebView2's `IsZoomControlEnabled`.
- **tauri-runtime 2.11.3, src/webview.rs, `impl From<&WindowConfig> for WebviewAttributes`:** calls `.zoom_hotkeys_enabled(config.zoom_hotkeys_enabled)`. The builder method `WebviewAttributes::zoom_hotkeys_enabled` assigns the field.
- **tauri 2.11.5:**
  - src/app.rs `fn setup` runs `WebviewWindowBuilder::from_config(...).build()` for each `app.windows` entry with `create`.
  - src/webview/webview_window.rs `WebviewWindowBuilder::from_config` calls `WebviewBuilder::from_config`.
  - src/webview/mod.rs `WebviewBuilder::from_config` sets `webview_attributes: WebviewAttributes::from(&config)`.
  - The JS zoom polyfill in src/manager/webview.rs is `cfg(all(desktop, not(target_os = "windows")))`, so it is not on the Windows path.
- **tauri-runtime-wry 2.11.4, src/lib.rs, `fn create_webview`:** destructures `PendingWebview { webview_attributes, .. }`, then calls `.with_hotkeys_zoom(webview_attributes.zoom_hotkeys_enabled)` on wry's `WebViewBuilder`.
- **wry 0.55.1:**
  - src/lib.rs `WebViewBuilder::with_hotkeys_zoom` sets `attrs.zoom_hotkeys_enabled`.
  - src/webview2/mod.rs `InnerWebView::init_webview` calls `Self::set_webview_settings` without condition.
  - `set_webview_settings` calls `settings.SetIsZoomControlEnabled(attributes.zoom_hotkeys_enabled)`. It also calls `SetIsPinchZoomEnabled` from the same field through `ICoreWebView2Settings5`.

Is the key's default off? **Yes, from both sources.**
- The field-level `serde(default)` gives `bool::default()`, which is false. The struct has no container-level serde default.
- `impl Default for WindowConfig` (tauri-utils config.rs) sets `zoom_hotkeys_enabled: false`.
- `WebviewAttributes::new` (tauri-runtime) and wry's `WebViewAttributes` default are also false, but the `From` impl always passes the config's value.

Is it set at R in any build's config? **No.**
- tauri.conf.json's `app.windows[0]` holds title, width and height only (f-07).
- No other config file is under frontends/shell/src-tauri (f-08), and no zoom setter is in src-tauri (f-09).
- The measure build: lib.rs's `measure-build` block builds `WebviewWindowBuilder::from_config` from the merged `app.windows[0]`.
  - The overlay writer frontends/shell/e2e/writeMeasureConfigOverlay.mjs (`writeMeasureConfigOverlay`) copies the base window and adds only `create: false` (f-11).
  - package.json's only `--config` use is `build:measure` (f-12).
  - So the key is off in the development, measure and installed builds alike.

Clause by clause:
- **ADR-037 Amendment 3, item 7, second bullet, zoom sentence:** true.
  - "wry 0.55.1 also sets WebView2's zoom-control setting from tauri's `zoomHotkeysEnabled`": true (the chain above).
  - "which the app's `tauri.conf.json` leaves at its default, off, in every build": true.
  - "whether Ctrl+Plus and Ctrl+Minus zoomed the installed build before this amendment is not established": true. The sources show the setting's value, not its effect, and nothing was observed.
- **KNOWN-LIMITATIONS item 84's comment, zoom sentence:** true.
  - The named sources (wry 0.55.1 `set_webview_settings` in src/webview2/mod.rs, tauri-runtime-wry 2.11.4, tauri-runtime 2.11.3, tauri-utils 2.9.3) hold the links named above.
  - "frontends/shell/src-tauri/tauri.conf.json leaves at its default, off, in every build": true.
  - "not established": true.
  - Observation, not a finding: one link, `WebviewBuilder::from_config` calling `WebviewAttributes::from`, is in tauri 2.11.5. That crate is not in this sentence's source list, although the comment names it elsewhere for another effect. No clause is made untrue by this, so I ask for no change.

**2. The pages bullet** (Amendment 3, item 6, second bullet). **True of the filed reading** (rv2/f-14-pages-reading.md, read at R).
- "Microsoft's `ICoreWebView2Settings` reference says that a change to a setting made after the `NavigationStarting` event, two named settings apart, does not apply until the next top-level navigation": true.
  - Source: the reading's PAGE 1, section "Sentences about when setting changes take effect", item 1.
  - The two settings excepted are `IsGeneralAutofillEnabled` and `IsPasswordAutosaveEnabled`, which apply at once.
  - The bullet is a paraphrase and is not marked verbatim.
- "Its `ICoreWebView2Settings3` reference has no such sentence": true. Source: the reading's PAGE 2, section "AreBrowserAcceleratorKeysEnabled (VERBATIM)". Its last line says the page has no sentence about when settings changes take effect, apart from the sample message strings.
- "only its sample's messages say that the keys change after the next navigation": true. Same section: the sample's message strings say the browser-specific accelerator keys will be disabled, or enabled, after the next navigation.
- "That the first page's sentence covers the key setting is this amendment's reading, not Microsoft's statement" and "So the line can read `accelerator_keys=off` while Ctrl+R or F5 still reloads the first document": both are the amendment's own reading and inference. They say no more than the reading gives. True as stated.
- "The first-document question covers both settings": the amendment's own claim, not one about the pages. Nothing in the reading contradicts it.

**3. Item 2's third bullet.** **True of the filed draft (f-15) and the human's filed message (f-16).**
- "The two lines stand in the Windows-only table of the shell's `Cargo.toml`, `[target.'cfg(windows)'.dependencies]`": true. This rests on the draft's item 1. It is also true of the tree: Cargo.toml at R holds `webview2-com = "0.38"` and `windows-core = "0.61"` under that table (f-17).
- "by the human's approval of the draft ADV-2026-11-29-15, in their message of 2026-12-05": true. The filed message's body is four bare approval lines. Its line for this draft, byte-copied and marked verbatim (f-18: 27 bytes with its LF, sha256 ab097cb8e0ed57488e88cd1528cf13fff09c0e085cbacbca244e939f09dcd2c9), reads, verbatim: `approved ADV-2026-11-29-15`.
  - The approval carries no condition.
  - The conditions are in the draft itself: item 3's gate reading, and item 5's "this piece only".
  - The copy is from the filed file. Its header says the custodian filed it by script from the message as received, not byte-copied from a user record.
- "That draft reads the third condition for a build of the shell for Windows, Linux or macOS": true. This rests on the draft's item 3, where the condition of no Cargo feature added is read for a build of the shell for Windows, Linux or macOS.
- "its item 4 accepts the piece as it is in respect of the security posture": true. This rests on the draft's item 4, whose last bullet accepts the piece as it is in that respect.

**Findings:** none. No clause I was asked to read is untrue or unsayable, so I give no Old and New. Under ADV-2026-12-13-22 item 2, nothing of these three clauses goes back to the advisor.

**Files read**
- Given: D:/wt-data/keys-read-1213/ref-rv2/SIZES.txt, nr1.md and ruling-22.md.
- By git at R, copies in rv2:
  - docs/adr/ADR-037-main-window-page-lifecycle-and-kernel-held-opens.md (f-02)
  - KNOWN-LIMITATIONS.md (f-03)
  - frontends/shell/src-tauri/Cargo.lock (f-04)
  - tauri.conf.json (f-07)
  - the src-tauri file list (f-08)
  - lib.rs (f-10)
  - frontends/shell/e2e/writeMeasureConfigOverlay.mjs (f-11)
  - frontends/shell/package.json (f-12)
  - the pages reading (f-14)
  - the draft ADV-2026-11-29-15 (f-15)
  - the message of 2026-12-05 (f-16)
  - frontends/shell/src-tauri/Cargo.toml (f-17)
  - plus a `git grep` over src-tauri (f-09)
- Crates under <profile>/.cargo/registry/src/index.crates.io-1949cf8c6b5b557f:
  - tauri-utils-2.9.3 src/config.rs
  - tauri-runtime-2.11.3 src/webview.rs
  - tauri-2.11.5 src/app.rs, src/webview/mod.rs, src/webview/webview_window.rs, src/manager/webview.rs
  - tauri-runtime-wry-2.11.4 src/lib.rs
  - wry-0.55.1 src/lib.rs, src/webview2/mod.rs

**Paths needed and not given:** none.

**Departures**
- My first git command began with `cd /d/wt/read-keys-1213 2>/dev/null;` before `git -C ...`. The cd was not needed and was not the brief's `git -C` form alone. It changed nothing.
- I read three worktree files the brief's source list does not name, each by `git show` at R:
  - frontends/shell/e2e/writeMeasureConfigOverlay.mjs and frontends/shell/package.json. lib.rs's measure-build comment names the overlay. Without them, "in every build" could not be said for the measure build.
  - frontends/shell/src-tauri/Cargo.toml, to check the third bullet's table against the tree.
- Some of my files in rv2 (f-06, f-09) hold grep output that contains raw line numbers. They are working files, not cites.

No call was refused.
