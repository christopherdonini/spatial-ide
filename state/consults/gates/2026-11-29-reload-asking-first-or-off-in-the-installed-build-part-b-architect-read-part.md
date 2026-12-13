# The reload keys' Part B at 24c8d76b: the architect's build gate, the read part (no verdict)

*Filed by the custodian: the architect's hand-back for the read part of its build gate at 24c8d76b0640dd366788da990e0ad5413de995c5, made by reading in D:/wt/read-keys at that commit and in D:/wt/read-1129h at 465dcd23, under ADV-2026-11-29-14 (`state/directives/2026-11-29-advisor-ruling-adv-2026-11-29-14-the-reload-keys-ev-1-goes-to-the-human-the-architects-read-part-now-one-measurement-first.md`). It gives no verdict and no gate-log row. Its drafts are the architect's words for the advisor's ruling, not the human's or the advisor's, and the sentences it marks open wait for the human's word on EV-1. The reviewer's read part is at `state/consults/gates/2026-11-29-reload-asking-first-or-off-in-the-installed-build-part-b-reviewer-read-part.md` and the measurement at `state/consults/gates/2026-11-29-reload-asking-first-or-off-in-the-installed-build-part-b-windows-only-lines-measurement-worker-report.md`. By the facts script, the architect (claude-opus-5-5)'s records run from 2026-11-29T17:29:36.689Z to 2026-11-29T17:42:10.282Z (120 on claude-opus-5-5); its tool calls were 54 Grep, 86 Read, 12 Glob, 1 SubagentHandback; its calls that name the main checkout, by how the script finds them: 1 by input.message (input.message: its hand-back, which names the main checkout to say that nothing there was read). Its hand-back is below as received, with the harness indent removed: 33608 bytes, sha256 a5d3edafbb5b270bddaa3c04b83b346cf571e3d9dbef92e915940344f8639c21.*

---

READ PART: cut/reload-asking-first-or-off-in-the-installed-build @ 24c8d76b0640dd366788da990e0ad5413de995c5, main read @ 465dcd23b65d7cd625a79d9435275dbaeb997b54. No verdict word and no gate-log row.

Where things were read:
- Code cites are read at 24c8d76b in D:/wt/read-keys. That includes every test-text line, which is on an unmerged branch and is named at that commit.
- The form, rulings and reports are read at 465dcd23 in D:/wt/read-1129h.
- Crate cites are under `<profile>/.cargo/registry/src/index.crates.io-1949cf8c6b5b557f/`, named by crate and version. Grep reported its hits under D:/caches/cargo-registry/…, so that folder resolves there. I read only through the given path. Beyond the brief's six crates I also read tauri-runtime-2.11.3 (the version the shell's lock names, `Cargo.lock:4671-4672`) and tauri-utils-2.9.3.
- `<scratch>` is the custodian's scratch folder.
- Nothing here is a quotation unless it is marked verbatim (byte-copied from a Read). Everything else is paraphrase. Nothing of the human's or the advisor's is quoted.

## 0. Locators and the scratch files

- I have no shell, so I recomputed no size or sha256 of the seven `<scratch>` files.
- The contents are consistent:
  - `keysb-diff.txt`'s +/− counts match `keysb-numstat.txt` file by file (README 3/3, suite 3/4, lock 2/0, toml 5/0, lib.rs 5/6, `webview_chrome.rs` 94/27; 112/40 in total, as Amendment 18 item 1 has it).
  - `keysab-numstat.txt` totals 545/2 over 9 files, the reviewer's 547.
  - The added lines read the same in the head files.
- I checked the measurement against its logs:
  - `D:/wt/keys-logs/km-03-rc.txt` gives rc=0 for all five `cargo tree` runs and for the lockfile's `git diff --quiet`.
  - `km-04-diff-linux.txt` is empty.
  - `km-04-norm-new-linux.txt` holds no `webview2-com v0.38.2` or `windows-core v0.61.2`.
- ADV-2026-11-29-14 was read from `<scratch>`, since it is not yet on main.

## 1. §10's architect list, Part B

- **§2 against ADR-037's first not-decided bullet:** met.
  - Option (iii) is reached by the cast route that §2 item 1 plans: `reach` casts at `webview_chrome.rs:167`, and the key closures are at `:177-191`.
  - The dependency part is the human's (§0 item 3), approved in the human's message of 2026-11-28.
  - The bullet's last sentence holds, because `page.rs` and the hook are not in the diff.
- **docs/01, never block the canvas:** kept. The one new call is a `QueryInterface` (`cast`) on an in-process object, plus two property calls. They run inline in `setup()` on the main thread before the event loop pumps, as Part A's read §1 showed (tauri-runtime-wry-2.11.4 `src/lib.rs:239-248`). Nothing in them waits.
- **ADR-006:** no class. Nothing is persisted, no step is recorded, and the only write is the session-log line.
- **docs/02:** kept. This is the client configuring its own webview. The two crates are used only in `reach` (`:159-160`; a Grep of `src/` for `webview2_com|windows_core|ICoreWebView2` finds code only there).
- **The caller rule:** met. I agree with the reviewer's check 4.
  - Part B adds no `pub` item.
  - `set_keys` and `get_keys` (`:177`, `:183`) are built in `reach` and reached from `setup()` (`lib.rs:637-638`) through `apply` (`:89`, `:92`).
  - U-7 and U-8 are test callers only of `Live`, which already had a product caller.
- **The docs/ search:**
  - On main, a case-insensitive `context menu|accelerator|devtools|reload` finds only ADR-035, as §10 says.
  - At the head it also finds ADR-037 and `docs/README.md`, both B's.

## 2. The named posture check, the piece whole (ADV-2026-11-26-18 item 3; ADV-2026-11-29-04 item 9; ADV-2026-11-29-06 item 2)

**(a) What docs/09 covers, read whole: cannot say.**
- The piece removes browser-provided routes in the installed build:
  - the runtime's default menu, whose items are not established (F-8; ADR-037 Amendment 1 item 5, first bullet);
  - by Microsoft's `ICoreWebView2Settings3` page (the reader's copy, `…webview2-settings-pages-reading.md` lines 59-65), Print (Ctrl+P), Find, Reload, zoom, the DevTools keys and the browser keys for Back, Forward and Search.
- docs/09's Posture covers network access only by explicit grant, and that every action is attributable and logged (paraphrase).
- The app logs none of those browser routes today. Whether any removed route was a network route, or an action route that docs/09's Posture reaches, is not established by any source I read.
- If one was, the piece is a tightening, and a tightening is a change (ADV-2026-11-29-06 item 2).
- The added `webview-chrome` line logs a setting, not an action.

**(b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.**
- `lib.rs`'s hunks over the piece are the `mod` line (`:34`) and the region `:610-645`.
- The region reads only `main_window_config.label` (`:624`).
- `DataPlaneConfig`, `PinnedOrigin` and the `on_page_load` closure are not in the diff.
- ADR-019 is Proposed and binds nothing.

**(c) What the page is allowed to call: changes nothing.**
- The handler list (`lib.rs:654-677`), `capabilities/` and `tauri.conf.json` are not in `keysab-numstat.txt`. No command is added.
- The closure runs native code that nothing exposes to the page.

**Consequence.** (a) is "cannot say", so by ADV-2026-11-29-06 item 4 the piece goes to the human through the advisor, with this check.
- This differs from the reviewer's check 11 (a), "changes nothing" for Part B's diff, and from Part A's read §2.
- Two gates give different words for one place, so both go to the advisor (ADV-2026-11-27-10 item 2).

## 3. §10's seams, Part B, from the real shape

- **`ICoreWebView2Settings3`:** reached through `webview2_com::Microsoft::…` (webview2-com-0.38.2 `src/lib.rs:2`, which re-exports `webview2_com_sys::Microsoft`). The interface is defined at webview2-com-sys-0.38.2 `src/bindings.rs:35655-35671`.
- **The key methods:** the getter takes `*mut windows_core::BOOL` and the setter takes `bool`. Both are `pub unsafe fn` and return `windows_core::Result<()>` (`:35673-35696`). They match `:179` and `:186`.
- **`Interface::cast`:** a safe `fn cast<T: Interface>(&self) -> Result<T>` (windows-core-0.61.2 `src/interface.rs:92`). Its `Result` is held without `?` (`:167`).
- **The `windows-core` version:** the lock names the shell's dependency as `windows-core 0.61.2`, the version webview2-com 0.38.2 takes (its `Cargo.toml:68-69`). So the trait is the one the settings value implements.
- **Unchanged seams:** `with_webview` (tauri-2.11.5 `webview_window.rs:2369-2376`) and `controller()` (`mod.rs:180-184`).
- **Nothing re-sets the settings:** wry sets both only at creation (`src/webview2/mod.rs:571`, `:582-586`, called once at `:463`), and it calls the key setter only when its attribute is false, which tauri never asks for.
- **End-to-end from the real shape:** E-1 is written and not run (source-watch-idle.mjs:159, the expected `on`/`on`). It is the first run of the cast and the key setter and getter on a real WebView2. The off value has no automated test, by the form.
- I agree with the reviewer's check 9.

## 4. §1's claims and §9's Block on sight, the piece whole, at the head

| Item | True or untrue | Where |
|---|---|---|
| §1: without `debug_assertions`, both settings are set false, once, from `setup()` | True | `:33-38`, `:88-89`, `:141-146`, `:169`, `:179`; `lib.rs:616`, `:637-639` |
| §1: with `debug_assertions`, both are set true | True | `:33-38` |
| §1: the line claim (ADV-2026-11-28-05 item 1's fence) | True. Its Part-A disjunct is conditional and no longer describes a build. A failed cast is a failed read (ADV-2026-11-29-04 item 4) | `:40`, `:96-102`, `:164-167`, `:181`, `:190`, `:116-121`; `lib.rs:625`, `:640-642` |
| §1: E-1 claim | Matches the step. It stands or falls with the run part | source-watch-idle.mjs:159 |
| §1: may not claim | No claim of a key's or a menu's effect | `:17-19` |
| §0 item 3 / F-7: "no crate added to the graph, no Cargo feature added" (form record) | Untrue for the Linux and macOS per-target graphs as committed (EV-1) | reviewer check 2 |
| §9 items 1 to 9 | Item 1 is engaged by §2 (a) above. Items 2 to 9: I agree with the reviewer's check 8, item by item. Item 5 with D5's bound is not met: the only calls in the closure are `controller()`, `CoreWebView2`, `Settings`, the four setters and getters and `cast`, and each `unsafe` block wraps one binding call (`:163`, `:169`, `:173`, `:179`, `:186`) | — |

KNOWN-LIMITATIONS item 84 at the head (`KNOWN-LIMITATIONS.md:561-563`) is untrue of the code. That is expected and is not a finding (ADV-2026-11-29-04 item 3).

## 5. ADV-2026-11-29-04 item 10: can a tester observe the off arm?

- **Starting such a build: yes, with what the harness has.**
  - `npm run build:measure` (`frontends/shell/package.json:54`) runs `tauri build` with the `measure-build` feature. That is the release profile, so `debug_assertions` is off and `chrome_for(cfg!(debug_assertions))` gives off/off (`lib.rs:616`; ADR-037 Amendment 1 item 3).
  - `attachOrLaunchExe` (`e2e/lib.mjs:254-303`) launches the exe and attaches over CDP at `SPATIAL_E2E_CDP_PORT`, default 9223 (`:33`), with origin `http://tauri.localhost` (`:233`).
- **The `webview-chrome` line: readable.**
  - `newestSessionLog` and `webviewChromeLines` read `%LOCALAPPDATA%/dev.spatialide.shell/logs` (source-watch-idle.mjs:131-136). The expected line is `webview-chrome context_menus=off accelerator_keys=off`.
  - That folder is also the installed app's. The run needs the human's app closed (§6 by reference), and it leaves a session log there.
  - This would be the first run of the off value through `reach` on a real WebView2.
- **Ctrl+R and F5 ending the page (B's `page-end` line): no.**
  - The harness injects keys by CDP (`page.keyboard.press`). The repository's own records say CDP key injection reaches the page's `keydown` listener and does not cross WebView2's accelerator-key layer (`e2e/README.md:746`, `:804`; `command-bar.mjs:10`).
  - So a CDP Ctrl+R that does not reload says nothing about the setting. The same press in the dev build, where the keys are on, would show whether the harness's key takes that path at all, and the records predict that it does not.
  - B's `page-end` line marks a reload by any route, `page.reload()` included, so it cannot tell a key's reload from another's.
  - The harness has no OS-level key injection: no `SendInput`, `keybd_event` or `SendKeys` under `e2e/`.
- **The app's own chords, Ctrl+K among them: no.** A CDP Ctrl+K reaches the listener whatever the setting is (README:804), so Q10 stays the human's row.
- **Cost on D:**
  - A release-profile build of the whole graph, DuckDB included, goes into a target beside the debug one. The debug one is `D:/wt/keys-target`, 10381 MB by the reviewer's `rb-25`.
  - No record I read gives the release build's size or time. The tester measures it with `du` before and after, under the 30 GB floor (the human's message of 2026-11-29, item 4). D: had 68064 MB free at the reviewer's end.
- **At the port:**
  - The page comes from the build's own `dist-measure` (`writeMeasureConfigOverlay.mjs`), so it needs no dev server at 5180.
  - It opens CDP 9223, the default of every e2e suite, so it cannot run beside one unless the variable differs. Its place in the port order is the custodian's and the advisor's.
- **What such a run could not show:**
  - any key's effect;
  - the right-click: whether a CDP right-click reaches WebView2's default menu is not established, and a native menu is in neither the DOM nor a CDP screenshot;
  - the first-document question: the measure build builds its window inside `setup()` (`lib.rs:590-608`, `create: false`), while the installed build's window is built by tauri before `setup()`, so the timing does not transfer;
  - the installed build itself: the measure build carries the CDP port, `pool_poll` and the in-page hooks, uses `--no-bundle`, and is not installed by NSIS.
- No scope addition is drafted. The human's press stays owed.

## 6. Drafts for the advisor's one ruling (base: the five texts of the 2026-11-29 draft; my words, not the human's or the advisor's)

**Open until the human's word on EV-1 (ADV-2026-11-29-14 items 1 to 3):** item 3's `[OPEN]` sentences, and item 5's third bullet, which falls away under Form B. I choose neither form.
- **Form A** is the lines as committed: `Cargo.toml:72-73` under `[dependencies]`. The evidence is the reviewer's checks 1 and 2.
- **Form B** is the lines under `[target.'cfg(windows)'.dependencies]`, measured and not committed. The evidence is the measurement report and km-01 to km-05.
- Under both forms the lockfile is the same: 24c8d76b's lockfile is accepted under `--locked`.

The heading's number follows ADV-2026-11-27-44 item 3 together with Amendment 1's.

````text
## Amendment 2 — <date> — the first not-decided bullet decided: the installed build also sets WebView2's browser accelerator keys to off, under the human's approval of two dependencies; nothing asks first (node `reload-asking-first-or-off-in-the-installed-build`)

*Appended under the advisor's rulings ADV-2026-11-27-44, item 3, and ADV-2026-11-29-04, item 1, under the human's delegation of 2026-11-13, and accepted in the text <ruling> gives. The words are the architect's, drafted at the build gate of the node. None of them is the human's. Nothing above this heading is edited, Amendment 1 included: Amendment 1 stays a true record of its date, and each item below names the passage of Amendment 1 it is read beside. Code is named by symbol, and for the code the tree is authoritative. Crate sources are named by crate and version. Microsoft's pages are named as they were read on 2026-11-28; the reading is filed at `state/consults/gates/2026-11-28-reload-asking-first-or-off-in-the-installed-build-webview2-settings-pages-reading.md`. Text not marked verbatim is paraphrase.*

1. **Read beside Amendment 1's heading, its words that the browser keys wait on the human.** They no longer wait. The first bullet of "What this ADR does not decide" is decided for options (iii) and (iv).
2. **Read beside Amendment 1 item 1.**
   - Option (iii), switching off WebView2's browser accelerator keys, is taken and built. This is the amendment that item 1 says records it.
   - It is built under the human's approval of the draft ADV-2026-11-27-45, in their message of 2026-11-28: two direct dependencies of the shell, `webview2-com` 0.38 and `windows-core` 0.61, and the change cargo writes to the shell's lockfile, on three conditions: no crate is added to the lockfile, no crate in it changes its version, and no Cargo feature is added.
   - Option (iv) stays taken and built. Options (i) and (ii) stay not taken, and (ii) is not a stand-in for (iii).
   - What either setting does in an installed build has not been observed (item 6).
3. **Read beside Amendment 1 item 2, its fifth to seventh sentences.** In `webview_chrome::reach`, once the settings are reached, the shell casts them to `ICoreWebView2Settings3` with `windows-core`'s `Interface::cast`. It sets the context-menu setting and the key setting and reads each back. A failure of one setting does not skip the other. `reach` is the only code that names a type of either dependency.
   - [OPEN, Form A] The shell's `Cargo.toml` lists the two dependencies for every target, with their default features. The shell's lockfile adds no crate and changes no crate's version; its one change is the shell package's own list of dependencies. For a Windows build, and for cargo's resolve over all targets, the resolved graph gains no crate and no Cargo feature. For a Linux or macOS build of the shell, which no job of this repository makes, it gains 14 crates and 21 feature nodes.
   - [OPEN, Form B] The shell's `Cargo.toml` lists the two dependencies for Windows targets only, with their default features. The shell's lockfile adds no crate and changes no crate's version; its one change is the shell package's own list of dependencies. For a Windows, a Linux and a macOS build, and for cargo's resolve over all targets, the resolved graph gains no crate and no Cargo feature.
   - No command, listener, port, scheme or capability is added, and `tauri.conf.json` is unchanged. Item 2's sentence that the shell makes no call for the key setting, and its list's "crate" and "Cargo feature", are read with this item.
4. **Read beside Amendment 1 item 3.** Each build decides both settings alike: a development build sets both to on, WebView2's default, and every other build, the measure build among them, sets both to off.
5. **Read beside Amendment 1 item 4.**
   - `unread` says that this run read no value for that setting: its read failed. Item 4's clause on a build that makes no WebView2 call that reads the key setting no longer describes a build.
   - A failed cast to `ICoreWebView2Settings3` is a failed set and a failed read of the key setting. The settings were reached: the line is the read-back line at `info`, with `accelerator_keys=unread`, and the context-menu setting is still set and read. It is never `webview-chrome not-applied`, and `reach` does not return early for it. That step needs a WebView2 and has no automated test; its shape in `Live` is the unit test U-7's.
   - [OPEN, Form A only] Whether a build of the shell for Linux or macOS links with the two dependencies is not established, so item 4's sentence on what the shell would write off Windows presumes such a build.
6. **Read beside Amendment 1 item 5, its second to fourth bullets.**
   - The first-document question covers both settings. Microsoft's `ICoreWebView2Settings` reference says that a change to a setting made after the `NavigationStarting` event, two named settings apart, does not apply until the next top-level navigation. Its `ICoreWebView2Settings3` reference has no such sentence; only its sample's messages say that the keys change after the next navigation. That the first page's sentence covers the key setting is this amendment's reading, not Microsoft's statement. So the line can read `accelerator_keys=off` while Ctrl+R or F5 still reloads the first document.
   - What Ctrl+R and F5 do in the installed build has not been observed. The installed build now sets the keys' setting to off.
   - Not established, by wry 0.55.1's doc comment on its own key setting: switching the keys off does nothing on a WebView2 runtime before 92.0.902.0.
   - Not established: whether, with the keys off, the page's own chords, Ctrl+K among them, still reach its `keydown` listener. No source read says either way.
   - The one automated proof from the real shape is the step of the e2e suite `source-watch-idle.mjs`, in a development build, whose expected line is `webview-chrome context_menus=on accelerator_keys=on`. The installed build's off arm, `context_menus=off accelerator_keys=off`, has no automated test. Its proof stays the human's press in an installed candidate, with the custodian's reading of the line in that sitting's log.
7. **Read beside Amendment 1 item 6.**
   - Its first bullet's "This piece changes no key" is read as said of the menu's setting alone.
   - Its second bullet's condition, that (iii) is built, is met. Two of its keys carry a note. The DevTools keys reach nothing in an installed build, which compiles no DevTools. For zoom, wry 0.55.1 also sets WebView2's zoom-control setting from tauri's `zoomHotkeysEnabled`, which the app's `tauri.conf.json` leaves at its default, off, in every build; whether Ctrl+Plus and Ctrl+Minus zoomed the installed build before this amendment is not established.
   - None of these keys was pressed in an installed build.
8. **Read beside Amendment 1 item 9, its first sentence.** The shell now names one WebView2 type, `ICoreWebView2Settings3`, and calls `windows-core`'s `cast`; its other WebView2 calls are on values whose types are inferred. The rest of item 9 stands, and its sentence on two versions in the lock now describes the shell's own direct dependency.
````

Clause checks for Amendment 2 (at 24c8d76b):
- **Item 1:** `webview_chrome.rs:33-38`, `:88-89`, `:141-146`, `:177-191`.
- **Item 2:**
  - Built: `:159-160`, `:167`, `:179`, `:186`, and `Cargo.toml:72-73`.
  - The approval: the human's message filed at `state/directives/2026-11-28-the-humans-message-…approved-the-old-window-closed.md`, and the approved draft's items 1 and 3.
  - (iv): `:169`.
  - Not observed: form §0 item 2 and Amendment 18 item 7.
- **Item 3:**
  - The cast: `:167`. The sets and reads: `:88-92`. A failure does not skip the other: the `let _ =` at `:88-89`. Only `reach` names the crates' types: the Grep in §1.
  - Form A: the reviewer's checks 1 and 2.
  - Form B: the measurement report, steps 3 and 4, and `km-03-rc.txt`.
  - No command, listener, port, scheme or capability: `keysab-numstat.txt` and the reviewer's check 1 grep.
- **Item 4:** `:33-38`; `lib.rs:616`. The measure build is a release `tauri build` (package.json:54).
- **Item 5:**
  - `unread`: `:40`, `:96-102`.
  - The failed cast: `:164-167`, `:181`, `:190`, `:198`, `:88-92`, `:119`; U-7 at `:358-382`.
  - Form A's open clause: webview2-com-sys-0.38.2 `build.rs:7` links `advapi32` for every target. Not built.
- **Item 6:**
  - The first document: the reading's lines 30, 78 and 80, and Part A's read §3 (a).
  - Keys off: `:36`, `:89`, `:179`.
  - Runtimes before 92.0.902.0: wry-0.55.1 `src/lib.rs:1716`.
  - The chords: no source says.
  - E-1: source-watch-idle.mjs:159; U-8 at `:392-419`.
- **Item 7:**
  - The menu setting: `:169`.
  - DevTools: form F-3, and tauri-runtime-wry-2.11.4 `src/lib.rs:1629`.
  - Zoom: wry-0.55.1 `src/webview2/mod.rs:572`; tauri-runtime-wry-2.11.4 `src/lib.rs:4823`; tauri-runtime-2.11.3 `src/webview.rs:452`, `:526`; tauri-utils-2.9.3 `src/config.rs:2142-2143`, `:2342`; `tauri.conf.json:14-20` has no such key.
- **Item 8:** `:159-160`, `:167`; the inferred values at `:163`, `:172` and `:185`.

**KNOWN-LIMITATIONS item 84, in place of `KNOWN-LIMITATIONS.md:561-562` at 24c8d76b:**

````text
84. **The installed build sets WebView2's right-click menu and its browser keys, Ctrl+R and F5 among them, to off for the app's window, and what a right-click or those keys then do has not been observed.**
    When the installed build starts, it sets two WebView2 settings to off for the app's window, once: the setting for default context menus and the setting for browser accelerator keys. A development build sets both to on, which is WebView2's default. Microsoft's reference for the first setting says that it is used to prevent the default context menus from being shown. What that menu offered is not known from the code or from that reference. If it offered Cut, Copy and Paste in a text field, a right-click no longer offers them. Microsoft's reference for the second setting says that off turns off the keys that reach a browser's own features, among them Ctrl+R and F5 for Reload, Ctrl+F and F3 for Find, Ctrl+P for Print, Ctrl+Plus and Ctrl+Minus for zoom, and the keys for a browser's Back, Forward and Search, and that it leaves the keys for moving and for editing text, among them Home, End, Page Up, Page Down, Ctrl+X, Ctrl+C, Ctrl+V, Ctrl+A and Ctrl+Z. The reference for the first setting also says that a change to a setting made after the event that starts a page's load does not apply until the next load of a page in the window; the reference for the second setting has no such sentence, and that the keys follow the same rule is this item's reading. The app makes both changes after it has asked the window to load its first page. So whether a right-click, Ctrl+R or F5 on the first screen after a start still does what it did before this change is not known. At each start the app writes one line to the session log that says what it read back for the two settings. From the installed build the line expected is `webview-chrome context_menus=off accelerator_keys=off`, which the code writes when both settings read back off. Where a value in that line is `unread`, the app read no value for that setting. If the app cannot reach the settings it changes nothing, and the line is `webview-chrome not-applied`. The line says what a setting reads, not what a right-click or a key does. When this was written, no right-click, Ctrl+R, F5 or Ctrl+K had been tried in an installed build with this change, and the line had not been read from one.
````

**Its comment, in place of `KNOWN-LIMITATIONS.md:563` at 24c8d76b:**

````text
    <!-- The advisor's wording under the human's delegation of 2026-11-13 (state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md, items 2 and 3), not the human's words, ruled in ADV-2026-11-28-16 (state/directives/2026-11-28-advisor-ruling-adv-2026-11-28-16-the-reload-keys-part-a-adr-037s-amendment-accepted-the-known-limitations-item-worded-s-1-taken-as-u-7.md; item 3) for a build that carries the node's Part A alone, and changed in place in <ruling> (<path>) for the node whole, as ADV-2026-11-29-04 (state/directives/2026-11-29-advisor-ruling-adv-2026-11-29-04-the-reload-keys-part-b-q1-to-q11-adr-037-amendment-2-appended-u-7-kept-u-8-added-one-commit.md), item 2, orders; the bold first sentence and the line break after it are this file's form for an item. The node is reload-asking-first-or-off-in-the-installed-build. Each effect, with its source. From the code, by symbol: `chrome_for` in frontends/shell/src-tauri/src/webview_chrome.rs gives both fields its argument, and `setup()` in frontends/shell/src-tauri/src/lib.rs calls it once with `cfg!(debug_assertions)`, before it looks up the main window; `reach` in webview_chrome.rs, called in the closure that `setup()` gives `with_webview`, reaches the WebView2 settings, casts them to `ICoreWebView2Settings3` with `windows-core`'s `Interface::cast`, and calls `apply`, which sets the context-menu setting (`SetAreDefaultContextMenusEnabled`) and the key setting (`SetAreBrowserAcceleratorKeysEnabled`) through `Live` and reads each back (`AreDefaultContextMenusEnabled`, `AreBrowserAcceleratorKeysEnabled`); if the cast fails, `Live`'s key setter and getter answer the module's error while the context-menu setting is still set and read; `seen` reads a getter's error as `unread`; `log_entry` gives the read-back line at `info` and `webview-chrome not-applied` at `error` when the settings were not reached, and `setup()` writes it through the managed `SessionLog`; the piece changes no file under frontends/shell/src, so the page's handling of keys is as it was. From Microsoft's documentation, read on 2026-11-28 and filed at state/consults/gates/2026-11-28-reload-asking-first-or-off-in-the-installed-build-webview2-settings-pages-reading.md: https://learn.microsoft.com/en-us/microsoft-edge/webview2/reference/win32/icorewebview2settings (the property's sentence, its default, and the sentence on changes made after the `NavigationStarting` event) and https://learn.microsoft.com/en-us/microsoft-edge/webview2/reference/win32/icorewebview2settings3 (the setter's two lists of keys, its default, and its sample's messages that the keys change after the next navigation; that page has no sentence on changes made after `NavigationStarting`, so for the keys the item's sentence on the next load is a reading of the first page's sentence); both pages carry a note that the reference is no longer maintained, and the page the note names holds no text for either property. From wry 0.55.1's doc comment on `WebViewBuilderExtWindows::with_browser_accelerator_keys` (src/lib.rs): off does nothing on a WebView2 runtime before 92.0.902.0. From wry 0.55.1 (`set_webview_settings` in src/webview2/mod.rs), tauri-runtime-wry 2.11.4, tauri-runtime 2.11.3 and tauri-utils 2.9.3: WebView2's zoom-control setting is set from tauri's `zoomHotkeysEnabled`, which frontends/shell/src-tauri/tauri.conf.json leaves at its default, off, in every build, so whether Ctrl+Plus and Ctrl+Minus zoomed the installed build before this change is not established. From the architect's read of tauri 2.11.5, tauri-runtime-wry 2.11.4 and wry 0.55.1 at the build gate (state/consults/gates/2026-11-28-reload-asking-first-or-off-in-the-installed-build-build-gate-architect-read-part.md, its section 3 (a)): the app's call comes after the window's build has asked the webview to navigate and before the event loop runs. From no observation: nothing in this item was seen in an installed build. Not observed when it was written: a right-click, Ctrl+R, F5 or Ctrl+K in an installed build with this change; the line from such a build; what the runtime's menu offers. The human's press on an installed candidate is owed (the node's form, section 0, item 2). -->
````

Clause checks for the item and its comment (at 24c8d76b):
- "Two settings off, once": `:33-38`, `:88-89`, `:169`, `:179`; `lib.rs:616`, `:637-639`.
- "Development build on": `:33-38`.
- Microsoft's two lists: the reading's lines 56-72, paraphrased. "Among them" stands for the page's "including but not limited to" and "such as". DevTools is left out on purpose (F-3).
- The next-load reading: the reading's lines 30, 78 and 80.
- "After it has asked … first page": Part A's read §3 (a).
- The expected line: `:33-38`, `:96-102`, `:106-112`. It is not observed.
- `unread` and `not-applied`: `:96-102`, `:116-121`, `:164-166`.
- Ctrl+K not tried: true.
- The comment's cast clause: `:167`, `:181`, `:190`.
- Q7: wry-0.55.1 `src/lib.rs:1716`. Zoom: the item 7 cites above.
- Two clauses are my additions for the advisor to rule: the zoom sentence (in the comment and in Amendment 2 item 7) and Ctrl+K in the last sentence.

## 7. Findings

- **P-1 (Architecture; changes no code; goes to the human through the advisor).** The posture check (a) is "cannot say" (§2 above). The piece goes to the human under ADV-2026-11-29-06 item 4. It differs from the reviewer's (a), so it also goes to the advisor under ADV-2026-11-27-10 item 2.
- **EV-1 (Evidence; the human's; changes the manifest).** I agree with the reviewer. Code reading supports both forms equally: every use of the two crates is under `#[cfg(windows)]` (`:157-160`), so `cfg(windows)` in Rust and the Cargo table guard the same code. The form's §0 item 3 and F-7 sentences on the graph are a record clause untrue for the per-target graphs under Form A. I propose no words; the closing amendment names it.
- **DOC-1 (Documentation, must-fix before the merge; words only; not the human's wording).** I agree with the reviewer's pair as written. Every clause is true: the six binding calls are in `unsafe` blocks at `:163`, `:169`, `:173`, `:179`, `:186`, and are `pub unsafe fn` at bindings.rs `:1022`, `:9175`, `:35003`, `:35015`, `:35673`, `:35685`; `controller()` is `pub fn` (tauri `mod.rs:180`); `cast` is a safe `fn` (`interface.rs:92`). I give no words of my own, so the two gates do not differ here.
- **DOC-2 (Documentation, must-fix before the merge if Form A stands; words only).** I agree with the reviewer's pair under Form A.
  - Under Form B it falls away.
  - Add under Form B: the measurement's move left the 3-line comment above `spatial-kernel` (`km-02-move.diff`). A Form-B commit carries the comment with the two lines, or the comment describes lines that are not under it.
- **D-A (Documentation, must-fix if Form A stands; words only; a worker's doc comment, not the human's wording).**
  - The stub's doc presumes an off-Windows build that links. webview2-com-sys-0.38.2 `build.rs:7` links `advapi32` for every target, and no job builds the shell off Windows.
  - File: `frontends/shell/src-tauri/src/webview_chrome.rs`.
  - Old, verbatim, occurs once (`:202`): ``/// `webview-chrome not-applied` at `error` at each start; the shell's CI builds it on Windows only.``
  - New, two lines:
    - ``/// `webview-chrome not-applied` at `error` at each start, if the shell builds there with its two WebView2``
    - ``/// dependencies, which is not established; the shell's CI builds it on Windows only.``
  - Clause check: `Cargo.toml:72-73` (untargeted); `build.rs:7`; `:203-206`, the stub returns `NotReached`; `:118`.
  - Under Form B it falls away.
- **Clauses in ruled texts (reported, no words proposed):**
  - ADR-037 Amendment 1 items 2 and 4 (ruled in ADV-2026-11-28-16): the key-call sentence and the off-Windows sentence. Amendment 2 is read beside them; it is not an edit.
  - The ADV-2026-11-28-16 comment fence: superseded by the draft above, under ADV-2026-11-29-04 item 2.
  - ADV-2026-11-27-44 item 12 (R-2) stands as Part A's read gave it.
- **Not a finding, for the run part:** I agree with the reviewer. The README and suite sentence that both values read back on in the dev build (source-watch-idle.mjs:157-158) rests on E-1's series.

No other Architecture, Correctness or Evidence finding in Part B's code.

Files: the form, ADV-2026-11-26-18, -27-44, -28-04, -28-05, -28-16, -29-04 whole, -29-06, the approved draft ADV-2026-11-27-45 and both of the human's approval messages, the Part A architect read part, the pages reading and the Part B texts draft, docs/09 whole, and ADR-019, -020 and -027 (headings and Decision), all at D:/wt/read-1129h. ADR-037, `webview_chrome.rs` whole, `lib.rs:560-669`, `Cargo.toml`, `tauri.conf.json`, the suite and `e2e/lib.mjs` (parts), and a Grep of `e2e/` and `docs/`, all at D:/wt/read-keys. The seven `<scratch>` files. km logs in D:/wt/keys-logs. The crates listed above. I ran nothing, wrote no file and sent no message. Nothing was read in or under C:/dev/spatial-ide, and no transcript was opened.
