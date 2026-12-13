*Filed by the custodian: the hand-back of the architect's draft of the reload keys' Part B texts (ADV-2026-11-28-16 item 10), the brief's REPORT PATH. The architect (claude-opus-5-5) was dispatched at 2026-11-29T12:49:13Z (date -u). By the facts script its records run from 2026-11-29T12:49:05.476Z to 2026-11-29T12:56:32.423Z, every one on claude-opus-5-5; it made 22 Grep, 42 Read, 8 Glob and its hand-back, and wrote no file; no call of it names the main checkout, and one record, its brief, names that path to bar it. Its hand-back is below as received, with the harness indent removed: 31401 bytes, sha256 e067f85ff02b65c066c2a97d60c2bd82d9850f473b32c7c6c2c64e6a3ee43292. Its words are the architect's. Its Old texts are its copies of the branch's files at f5b29d89. Its New texts are drafts: none is accepted, and none is committed to the branch. They go to the advisor before a word of them is committed.*

---

PART B TEXTS: 5 drafted

Read: `cut/reload-asking-first-or-off-in-the-installed-build` @ f5b29d895efaee76c9198d634ad574edc8b59f51 (D:/wt/keys), and the records at main @ a7f8a361d87f5b297660ee100883817e2f649947 (D:/wt/read-1129a). This is a draft for the advisor. It gives no verdict and no gate-log row. Every cite into the branch is in the words form ("line N of <file> at f5b29d89"), with no hash. Nothing here quotes the human or the advisor, except the Olds, which are copied byte for byte from the branch's files. The words in the New blocks are mine.

---

## Text 1. ADR-037, Amendment 1, item 1

Where: `docs/adr/ADR-037-main-window-page-lifecycle-and-kernel-held-opens.md`, heading "Amendment 1 — 2026-11-28 — …", item 1 (lines 199 to 202 at f5b29d89).

Old:
````text
1. **Decided, of the four options of the first bullet of "What this ADR does not decide".**
   - Option (iv), switching off the default context menu, is taken and built.
   - Option (iii), switching off WebView2's browser accelerator keys, is taken only with the human's approval of two direct dependencies of the shell, `webview2-com` 0.38 and `windows-core` 0.61, and of the lockfile change they make. That approval has not been given at this amendment's landing, and (iii) is not built. If it is built, an amendment after this one records it.
   - Option (i), a `beforeunload` prompt, and option (ii), cancelling the keys in the page's `keydown` listener, are not taken. (ii) is not a stand-in for (iii).
````

New:
````text
1. **Decided, of the four options of the first bullet of "What this ADR does not decide".**
   - Option (iv), switching off the default context menu, is taken and built.
   - Option (iii), switching off WebView2's browser accelerator keys, is taken and built. It is built under the human's approval of two direct dependencies of the shell, `webview2-com` 0.38 and `windows-core` 0.61, and of the lockfile change they make: the draft ADV-2026-11-27-45, approved by the human on 2026-11-28.
   - Option (i), a `beforeunload` prompt, and option (ii), cancelling the keys in the page's `keydown` listener, are not taken. (ii) is not a stand-in for (iii).
   - What either setting does in an installed build has not been observed (item 5).
````

What changed and why: the second bullet now says (iii) is built under the approval. I dropped "an amendment after this one records it", because ADV-2026-11-28-16 item 10 changes this amendment instead of adding another. I added a fourth bullet that says plainly nothing has been observed. The first and third bullets are unchanged. Sources: the form's §0 item 3, Amendment 1 item 3 and Amendment 14 item 8, and the human's approval filed on 2026-11-28 and again on 2026-11-29.

Check:
- "(iv) taken and built": true. `chrome_for(false)` gives `context_menus: false` (webview_chrome.rs lines 32 to 37 at f5b29d89), and `reach` calls the menu setter (line 163).
- "(iii) taken and built": true only once Part B's code is in the same tree. This New must not land in a commit before Part B's code.
- The approval and its terms: the human's message filed on 2026-11-28, and the form's §0 item 3 and Amendment 2 item 3.
- "Not observed": true. No candidate with this piece has been sat (§0 item 2; Amendment 15 item 7).

## Text 2. ADR-037, Amendment 1, item 2

Where: the same amendment, item 2 (line 203 at f5b29d89).

Old:
````text
2. **The route.** tauri 2.11.5, with tauri-runtime-wry 2.11.4 and tauri-utils 2.9.3, exposes neither a builder call nor a `tauri.conf.json` key for either setting. Once, in `setup()`, the shell calls `WebviewWindow::with_webview` on the main window. Called there, on the main thread, the closure runs inside the call. In it `webview_chrome::reach` takes the WebView2 controller, its `CoreWebView2` and its `Settings`, sets the context-menu setting and reads it back. It makes no call for the key setting. No crate, Cargo feature, command, listener, port, scheme or capability is added, and `tauri.conf.json` is unchanged.
````

New:
````text
2. **The route.** tauri 2.11.5, with tauri-runtime-wry 2.11.4 and tauri-utils 2.9.3, exposes neither a builder call nor a `tauri.conf.json` key for either setting. Once, in `setup()`, the shell calls `WebviewWindow::with_webview` on the main window. Called there, on the main thread, the closure runs inside the call. In it `webview_chrome::reach` takes the WebView2 controller, its `CoreWebView2` and its `Settings`. It sets the context-menu setting and reads it back, and it sets the key setting and reads it back through the settings' `ICoreWebView2Settings3` interface, which it reaches by `windows-core`'s `cast`. A failure of one setting does not skip the other. The shell's `Cargo.toml` gains two direct dependencies, `webview2-com` 0.38 and `windows-core` 0.61, with their default features. Both were already in the lockfile, which adds no crate and changes no crate's version; its one change is the shell package's own list of dependencies. No Cargo feature, command, listener, port, scheme or capability is added, and `tauri.conf.json` is unchanged.
````

What changed and why: "makes no call for the key setting" is replaced by the key's route through the cast. "No crate … is added" becomes the two direct dependencies, which add nothing to the lockfile. The first three sentences and the closing list are kept. Sources: form F-6, F-7, §0 item 3, §2 items 1 and 5, and Amendment 2 item 3.

Check:
- Route sentences 1 to 3: unchanged. The architect's build-gate read part, §1 and §4, holds them.
- The cast to `ICoreWebView2Settings3`: this is the plan in F-6 and in §2 item 1 ("Part B only"). It is not built yet, and the run part checks it against the code.
- "A failure of one setting does not skip the other": true. `apply` calls both setters with `let _ =` (lines 87 to 94).
- The dependency and lockfile clauses: §0 item 3 and Amendment 2 item 3. The build checks them with `git diff` over the lock.
- "No Cargo feature … is added": this rests on the form's read (§0 item 3) and on Amendment 2 item 3's condition that the default features are kept. **The lock diff cannot prove it, because Cargo.lock records no features** (Q5).
- The rest of the list: the architect's posture read, §2, which Part B does not touch.

## Text 3. ADR-037, Amendment 1, item 4

Where: the same amendment, item 4 (line 205 at f5b29d89).

Old:
````text
4. **The session-log line.** `setup()` writes one line at each start. When the settings are reached, it is `webview-chrome context_menus=<on|off|unread> accelerator_keys=<on|off|unread>` at `info`. `unread` says that this run read no value for that setting: a read failed, or the build makes no WebView2 call that reads it, which is the key setting's case in this build. When the settings are not reached, the line is `webview-chrome not-applied` at `error`, and nothing was set. The line states the values read, and not their effect. If the runtime drops the closure, no line is written; ordinary use does not reach that case. Off Windows the shell would write `not-applied` at each start. No job of this repository's CI compiles that arm, and macOS and Linux are not decided here.
````

New:
````text
4. **The session-log line.** `setup()` writes one line at each start. When the settings are reached, it is `webview-chrome context_menus=<on|off|unread> accelerator_keys=<on|off|unread>` at `info`. `unread` says that this run read no value for that setting: its read failed. A `cast` to `ICoreWebView2Settings3` that fails leaves the key setting unset and unread, and the context-menu setting is still set and read. When the settings are not reached, the line is `webview-chrome not-applied` at `error`, and nothing was set. The line states the values read, and not their effect. If the runtime drops the closure, no line is written; ordinary use does not reach that case. Off Windows the shell would write `not-applied` at each start. No job of this repository's CI compiles that arm, and macOS and Linux are not decided here.
````

What changed and why: the clause that only Part A makes true ("or the build makes no WebView2 call … in this build") is removed, as ADV-2026-11-28-05 item 1 framed it ("the key setting without Part B"). I added one sentence on a failed cast. Every other sentence is the ruled text, byte for byte.

Check:
- `unread` comes from `seen` turning an `Err` into `Unread` (lines 96 to 102).
- The not-reached cases are the window lookup and the `with_webview` `Err` arm (lib.rs lines 625 and 641 at f5b29d89), and the `CoreWebView2` or `Settings` failure (webview_chrome.rs lines 158 to 161).
- **The cast sentence is my reading, not code.** ADV-2026-11-28-04 item 1 and ADV-2026-11-28-05 item 1 list the not-reached cases, and the cast is not among them. §2 says a failure of one setting does not skip the other. So a failed cast must give the read-back line with the key `unread`. The advisor confirms or strikes this (Q3).
- The dropped-closure and off-Windows sentences are unchanged and still true (lib.rs lines 634 to 637; webview_chrome.rs lines 178 to 183).

## Text 4. ADR-037, Amendment 1, item 6

Where: the same amendment, item 6 (lines 211 to 213 at f5b29d89).

Old:
````text
6. **Costs, each with its source.**
   - With the menu off, its items are gone. If the runtime's menu offered cut, copy and paste in a text field, a right-click no longer offers them. These are the runtime's items, and none was observed. This piece changes no key.
   - If (iii) is built: by Microsoft's `ICoreWebView2Settings3` reference, the setting switches off the keys that reach a browser's own features, among them find, print, reload, zoom, the DevTools keys and the browser keys for back, forward and search. It leaves the keys for movement and text editing, among them cut, copy, paste, select all and undo.
````

New:
````text
6. **Costs, each with its source.**
   - With the menu off, its items are gone. If the runtime's menu offered cut, copy and paste in a text field, a right-click no longer offers them. These are the runtime's items, and none was observed. The menu's setting changes no key.
   - With the keys off: by Microsoft's `ICoreWebView2Settings3` reference, the setting switches off the keys that reach a browser's own features, among them find, print, reload, zoom, the DevTools keys and the browser keys for back, forward and search. It leaves the keys for movement and text editing, among them cut, copy, paste, select all and undo. None of these keys was pressed in an installed build.
````

What changed and why: "This piece changes no key" becomes untrue under Part B, so it now speaks of the menu's setting alone. "If (iii) is built:" becomes "With the keys off:". I added the not-observed sentence. Microsoft's paraphrase is kept unchanged.

Check:
- Menu bullet: `SetAreDefaultContextMenusEnabled` is a menu setting. The reading of Microsoft's pages, line 22, says nothing of keys.
- Keys bullet: the reading's lines 56 to 72, as the ruled paraphrase already gives them.
- "None … pressed": true (§0 item 2).
- DevTools keys: no DevTools is compiled into an installed build (F-3), so that cost is nil there. The wording is Microsoft's list, unchanged.

## Text 5. The KNOWN-LIMITATIONS item

Where: `KNOWN-LIMITATIONS.md`, item 84, its bold first line and its body (lines 561 to 562 at f5b29d89).

Old:
````text
84. **The installed build sets the right-click menu that WebView2 gives the app's window to off and makes no change to Ctrl+R and F5, and what a right-click then shows has not been observed.**
    When the installed build starts, it sets the WebView2 setting for default context menus to off for the app's window, once. A development build sets it to on, which is WebView2's default. Microsoft's reference says that this setting is used to prevent the default context menus from being shown. What that menu offered is not known from the code or from that reference. If it offered Cut, Copy and Paste in a text field, a right-click no longer offers them; the keys for them are not changed. By the same reference, a change to this setting that is made after the event that starts a page's load does not apply until the next load of a page in the window, and the app makes the change after it has asked the window to load its first page. So whether a right-click on the first screen after a start still shows the menu is not known. The installed build makes no call for WebView2's setting for browser keys, so Ctrl+R and F5 do there what they did before this change. At each start the app writes one line to the session log that says what it read back for the two settings. From the installed build the code gives `webview-chrome context_menus=off accelerator_keys=unread`, where `unread` says that the app read no value for that setting. If the app cannot reach the settings it changes nothing, and the line is `webview-chrome not-applied`. The line says what a setting reads, not what a right-click or a key does. When this was written, no right-click, Ctrl+R or F5 had been tried in an installed build with this change, and the line had not been read from one.
````

New:
````text
84. **The installed build sets WebView2's right-click menu and its browser keys, Ctrl+R and F5 among them, to off for the app's window, and what a right-click or those keys then do has not been observed.**
    When the installed build starts, it sets two WebView2 settings to off for the app's window, once: the setting for default context menus and the setting for browser accelerator keys. A development build sets both to on, which is WebView2's default. Microsoft's reference says that the first setting is used to prevent the default context menus from being shown. What that menu offered is not known from the code or from that reference. If it offered Cut, Copy and Paste in a text field, a right-click no longer offers them. By Microsoft's reference for the second setting, off turns off the keys that reach a browser's own features, among them Ctrl+R and F5 for Reload, Ctrl+F and F3 for Find, Ctrl+P for Print, Ctrl+Plus and Ctrl+Minus for zoom, and the keys for a browser's Back, Forward and Search; it leaves the keys for moving and for editing text, among them Home, End, Page Up, Page Down, Ctrl+X, Ctrl+C, Ctrl+V, Ctrl+A and Ctrl+Z. By the first reference, a change to a setting that is made after the event that starts a page's load does not apply until the next load of a page in the window, and the app makes the change after it has asked the window to load its first page. So whether a right-click, Ctrl+R or F5 on the first screen after a start still does what it did before this change is not known. At each start the app writes one line to the session log that says what it read back for the two settings. From the installed build the line expected is `webview-chrome context_menus=off accelerator_keys=off`, which the code writes when both settings read back as set. Where a value in that line is `unread`, the app read no value for that setting. If the app cannot reach the settings it changes nothing, and the line is `webview-chrome not-applied`. The line says what a setting reads, not what a right-click or a key does. When this was written, no right-click, Ctrl+R or F5 had been tried in an installed build with this change, and the line had not been read from one.
````

What changed and why: the title and body now cover the key setting. The sentence "makes no call … do there what they did" is replaced by Microsoft's two lists, in paraphrase. The first-load sentence now covers both settings. The expected line is now `off`/`off`, and it is called expected, because it is a value read from the runtime, not a value fixed by the code. "The keys for them are not changed" is dropped: under Part B the key setting is changed, and Microsoft's list 2 now carries what that clause said. Every other sentence is the ruled text, or that text with one word changed. ADV-2026-11-28-16 item 10 is why it changes. I left the DevTools keys out on purpose: no DevTools is compiled into an installed build (F-3), and naming the keys would imply that it is.

Check:
- "Two settings off, once": `chrome_for(false)` gives both false. `apply` calls both setters (lines 88 to 89). Under Part B, `Live`'s key setter makes the WebView2 call (§2 item 1). `setup()` runs once.
- "Development build both on": `chrome_for(true)`.
- Menu sentence: the reading, line 22.
- The two key lists: the reading, lines 56 to 72, in paraphrase. "Among them" stands for "including but not limited to" and "such as", as ADV-2026-11-28-16 item 2 accepted.
- "A change to a setting … next load", for the key setting: the reading's line 30 exempts only two named settings. The Settings3 interface is "a continuation of" ICoreWebView2Settings (line 51), and its sample says "after the next navigation" (line 78). This is the reader's inference from those lines. **It is not a sentence on the Settings3 page.**
- "Asked the window to load its first page": the architect's read part, §3 (a).
- The expected line: `chrome_for(false)` and `seen`. It is not observed.
- `unread` and `not-applied`: as in Text 3.
- The last sentence: true now.

---

## Other places on the branch that say or imply Part B is not built (Olds only)

**ADR-037, Amendment 1:**

- (a) The heading, line 195. "its browser keys wait on the human" turns untrue. "in part" also goes, because (iii) and (iv) are now both decided.
  ````text
  ## Amendment 1 — 2026-11-28 — the first not-decided bullet, in part: the installed build sets WebView2's default context menu to off; its browser keys wait on the human; nothing asks first (node `reload-asking-first-or-off-in-the-installed-build`)
  ````
- (b) The preamble, line 197, two sub-line spans. The second span turns untrue. The first will name the wrong ruling once a new one gives the text (Q2).
  ````text
  and accepted in the text the second of them gives
  ````
  ````text
  as the advisor changed them for a build that carries the context menu's part alone
  ````
- (c) Item 3, line 204. Not untrue, but it names only the menu setting; under Part B each build sets both settings.
  ````text
  3. **What each build decides** (`webview_chrome::chrome_for`). A development build is a build with `debug_assertions`, and nothing else. It sets the context-menu setting to on, WebView2's default. Every other build sets it to off. The measure build, as `build:measure` builds it, is one of them.
  ````
- (d) Item 5, bullets 2 to 4, lines 208 to 210:
  - Bullet 2 covers only the menu. The first-document question now covers the key setting too.
  - Bullet 3's last sentence turns untrue.
  - Bullet 4's dev line turns untrue (`accelerator_keys=on` under Part B, by DOC-A, Amendment 6 item 5).
  ````text
     - Whether the setting applies to the first document. The shell's call comes after the window's build has asked the webview to navigate to that document, and before the event loop runs. Microsoft's `ICoreWebView2Settings` reference says that a change to a setting made after the `NavigationStarting` event, two named settings apart, does not apply until the next top-level navigation. The sources do not show where the shell's call falls against that event for the first document. So the line can read `context_menus=off` while the first document still shows the menu.
     - What Ctrl+R and F5 do in the installed build has not been observed. Microsoft's `ICoreWebView2Settings3` reference names Ctrl-R and F5 among the browser accelerator keys, for Reload, and gives the keys' setting as on by default. This build does not change that setting.
     - The one automated proof from the real shape is a step of the e2e suite `source-watch-idle.mjs`, in a development build, where the line reads `webview-chrome context_menus=on accelerator_keys=unread`. The installed build's off arm has no automated test. Its proof is the human's press in an installed candidate, a right-click on the first screen before any key and then the keys, with the custodian's reading of the line in that sitting's log.
  ````
- (e) Item 9, line 220, a sub-line span. Under Part B the code names `ICoreWebView2Settings3` and calls `windows-core`'s `cast` (F-6), so "through inferred types" is only partly true. The rest of item 9 holds. "Could also leave two versions" is still true.
  ````text
  and this code calls methods on them through inferred types
  ````
- Items 7 and 8 hold under Part B. Nothing to change.

**KNOWN-LIMITATIONS.md, item 84's comment** (line 563). Its words are ruled (ADV-2026-11-28-16 item 4), so I give no New. Four sub-line spans turn untrue or incomplete. It also lacks Microsoft's Settings3 address as the source for the key lists (ADV-2026-11-27-44 item 8 asks for a source for each effect):
````text
and this item is for a build that carries its Part A alone
````
````text
which sets the context-menu setting through `Live` (`SetAreDefaultContextMenusEnabled`) and reads it back (`AreDefaultContextMenusEnabled`); `Live`'s key setter and getter make no WebView2 call, and `seen` reads the getter's error as `unread`
````
````text
https://learn.microsoft.com/en-us/microsoft-edge/webview2/reference/win32/icorewebview2settings (the property's sentence, its default, and the sentence on changes made after the `NavigationStarting` event)
````
````text
Not observed when it was written: a right-click, Ctrl+R or F5 in an installed build with this change; the line from such a build; what the runtime's menu offers.
````
The last of these stays true. I list it only because it names no key effect.

**`frontends/shell/src-tauri/src/webview_chrome.rs` at f5b29d89.** These are the worker's comments, not ruled words. The form gives no New for them, and ADV-2026-11-28-16 item 8 says Part B's worker changes them.

- Lines 4 to 6: incomplete. Only the menu setting is named.
  ````text
  //! The main webview's browser chrome (ADR-037, the first bullet of "What this ADR does not decide";
  //! the reload keys' form, Part A): in a build without `debug_assertions`, `setup()` switches WebView2's
  //! default context menus off; in a build with them, the context-menu setting is set to WebView2's own
  ````
- Lines 10 to 14: untrue under Part B.
  ````text
  //! **Part A alone.** The key setting (`AreBrowserAcceleratorKeysEnabled`) is Part B's, behind the
  //! human's approval of two direct dependencies, so this build neither sets nor reads it and its field
  //! reads `unread`. **No type of `webview2-com` or `windows-core` is named here**: the shell's
  //! `Cargo.toml` lists neither, so the WebView2 values are held only through inferred types (in
  //! `reach`) and the trait's error type is this module's own.
  ````
- Line 31: conditional. It stays true but no longer describes any build.
  ````text
  /// any other build decides off for both. Without Part B, `Live` neither sets nor reads the key setting.
  ````
- Line 40: conditional, the same.
  ````text
  /// the build makes no WebView2 call that reads it (the key setting without Part B).
  ````
- Lines 123 to 124 (`Live`) and line 71 (`ChromeError`): these stay true only if Part B keeps the WebView2 types inside `reach`.
  ````text
  /// The product impl over the main webview's WebView2 settings: its fields are closures built in
  /// `reach`, where the settings' type is inferred, so no WebView2 type is named here.
  ````
- Lines 139 to 148: the key stubs and their comment. Part B replaces them.
  ````text
      // Without Part B (the human's approval of two direct dependencies, not filed), this build makes
      // no WebView2 call for the key setting, neither a set nor a read: it leaves the setting as the
      // runtime has it, and the field reads `unread` (the advisor's ruling ADV-2026-11-28-05, item 1).
      // Part B replaces these two bodies with the calls; this build does not pretend to make them.
  ````
- Lines 153 to 154: "exactly" turns untrue, because the cast and the key setter and getter are added.
  ````text
  /// reached: nothing was set. The WebView2 calls are exactly `controller()`, `CoreWebView2`,
  /// `Settings`, and the context-menu setter and getter, each `unsafe` as the bindings declare it.
  ````
- Lines 329 to 351: U-7, `the_live_settings_of_part_a_alone_set_the_menu_off_and_read_the_keys_unread`, with its doc and its expected string. Under Part B it fails. Amendment 14 item 4 says "its tests replace U-7 under the form" (Q4).
  ````text
      /// U-7 (class 9, the form's Amendment 14 item 4): the product impl `Live`, built from two
      /// closures over a value of the test's own and with no WebView2, reads the menu off and the keys
      /// `unread` for the installed build under Part A alone.
  ````

**`frontends/shell/src-tauri/src/lib.rs` at f5b29d89, lines 610 to 612.** The worker's comment, with no New in the form.
````text
            // The reload keys, Part A (`webview_chrome.rs`): once, here, the main window's WebView2
            // context-menu setting is set for this build and read back (Part A makes no call for the key
            // setting), and one session-log line says what was
````

**`frontends/shell/e2e/source-watch-idle.mjs` at f5b29d89, lines 157 to 160.** The form gives the New for the constant only: `on`, in the commit that adds §0 item 3 (DOC-A, Amendment 6 item 5). The comment has no New.
````text
// E-1 (the reload keys' form, Part A): the one `webview-chrome` line `setup()` writes, as a fixed string.
// `unread` is the key setting's value in the commit that lands Part A alone; the commit that adds the
// approved Part B dependency lines changes this one string to `on`. The step never accepts both.
const WEBVIEW_CHROME_EXPECTED = "webview-chrome context_menus=on accelerator_keys=unread";
````

**`frontends/shell/e2e/README.md` at f5b29d89, lines 910, 912 and 914.** The form gives the expected value only (`on`, DOC-A).
````text
## Webview chrome line (the reload keys, Part A, E-1)
````
````text
its text is exactly `webview-chrome context_menus=on accelerator_keys=unread`. In the dev build the decision is on for both settings, the context-menu setting reads back on, and Part A alone makes no WebView2 call for the key setting, so it reads `unread`.
````
````text
the installed build's off arm (`context_menus=off`) has no automated test
````
The last span is incomplete: under Part B the off arm is `context_menus=off accelerator_keys=off`.

**The form, at main a7f8a361.** Nothing turns untrue:
- §1's claims are written under §0 item 3, or are conditional on it ("without §0 item 3", and the E-1 claim's "under Part B or `unread` without it").
- §2 item 1 ("Part B only"), §3's prediction and §4's M-U2 already plan Part B.
- These are true records of their time, and append-only: Amendment 6 item 6, Amendment 7 item 5, Amendment 8 item 8 ("Part B stays behind the human's typed approval of ADV-2026-11-27-45"), Amendment 14 item 1 ("It is worded for Part A alone; no approval of ADV-2026-11-27-45 is filed") and Amendment 15 item 7. The next amendment records the approval and supersedes them. They are not edited.

---

## Questions for the advisor (what the form leaves open for Part B)

- **Q1. Scope of the ruling.** ADV-2026-11-28-16 item 10 names item 1, items 2, 4 and 6, and the item. The amendment's heading, its preamble, item 3, item 5 bullets 2 to 4 and item 9's first clause also turn untrue or incomplete, and so does the item's comment. Do they come into the same ruling? I can draft their New on request.
- **Q2. `<date>` and the ruling's id.** Once this amendment's text is replaced in a later commit:
  - is `<date>` that commit's date?
  - does the preamble name the new ruling as the one whose text is accepted?
  - does the amendment stay Amendment 1, under ADV-2026-11-27-44 item 3? The recovery offer's amendment is not on main at a7f8a361: ADR-037 has no amendment there.
- **Q3. A failed cast.** Is a failed cast to `ICoreWebView2Settings3` a failed key set and read, giving `unread` with the menu still set, as Text 3's new sentence says? Or is it something else? It is not in the not-reached list of ADV-2026-11-28-04 item 1 or ADV-2026-11-28-05 item 1. Is a test owed for that arm? U-3 covers a failed setter only through the fake.
- **Q4. What replaces U-7.** Amendment 14 item 4 says "its tests replace U-7 under the form" and names none. My suggestion: a test that builds `Live` from four closures and asserts `webview-chrome context_menus=off accelerator_keys=off` and that both setters got `false`, with the mutation "the key setter closure returns `Ok(())` without storing". Is it class 9, recorded before its code, as U-7 was?
- **Q5. "No Cargo feature is added."** Cargo.lock records no features, so the lock diff cannot prove this clause. Should the build gate's evidence be `cargo tree -e features` for both crates, at the base and at the head? If that is not run, "Cargo feature" comes out of Text 2's list. This is Evidence for the build gate, and so for the claim in the ADR.
- **Q6. The human's row (OPEN-8, R-1).** Under Part B, a Ctrl+R on the first screen that reloads fits both "too late for the first document" and "not applied". Should the row add one more press of Ctrl+R after any such reload, read beside the `webview-chrome` line? The row is yours to write.
- **Q7. Runtimes before 92.0.902.0.** wry's doc comment says setting the keys to `false` does nothing before WebView2 Runtime 92.0.902.0 (F-8), and §1 may not claim behaviour there. Does item 84 or the ADR's item 5 name that? It needs wry 0.55.1 as a source in the comment.
- **Q8. E-1's series and DOC-A.** The run parts had not run at f5b29d89 (Amendment 15 item 7). Does E-1's series now run at the Part B head, with `accelerator_keys=on`? Do the Cargo lines, Part B's code and E-1's `on` land in one commit, as DOC-A requires ("the commit that adds §0 item 3")?
- **Q9. The posture check (OPEN-5) for Part B.** It rides on the build gate. My reading of the texts, which is not the gate's answer:
  - no network access, socket, command, scheme or capability is added, and data-plane admission is unchanged (ADR-020 Amendment 1, ADR-027 decision 4, docs/09);
  - the browser keys going off only removes routes;
  - the only changed subject is the dependency one, which the human approved.
- **Q10. The app's own chords.** Whether turning off the browser keys changes what reaches the page's `keydown` listener (B, I, J, K, and Ctrl+K in the walkthrough's row AB1) is not established by any source read. Does the candidate's row recheck Ctrl+K under Part B?
- **Q11. The count.** Part B's code, the U-7 replacement and these texts all add lines past §7's ceiling. Are they class 8 at the count, as Amendments 7, 9 and 14 item 6 have it, recorded before the code? §7 is not edited.

Files read: the form, ADV-2026-11-28-16, -27-44, -28-04, -05 and -09, both filed approvals of the human, the four 2026-11-28 reload-keys gate reports read for this, the pages reading, docs/09, ADR-020 (Amendment 1, the part on the navigation at `setup()`), ADR-027 (Decision), all at D:/wt/read-1129a @ a7f8a361; and ADR-037, KNOWN-LIMITATIONS.md (items 75 and 84), webview_chrome.rs, lib.rs (lines 600 to 649), source-watch-idle.mjs (lines 155 to 161 and 340 to 369) and e2e/README.md (lines 906 to 915), all at D:/wt/keys @ f5b29d89. Nothing was read under C:/dev/spatial-ide, no transcript was opened, and no file was written.
