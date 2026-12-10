*The reviewer's confirming read 2 of ADV-2026-12-06-09 item 4 (`state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-09-the-humans-six-platform-reports-of-2026-12-06-five-read-and-placed-the-sixth-read-later.md`), reading only, on the leads KE-1, KE-2 and KD-2 and the two notes (App keys, First document) of the independent review filed as `state/drafts/2026-12-06-platform-independent-review-reload-and-reload-keys.md`, at the keys piece head bed1709a720b611903a833a60728b52905778d05 in its own checkout. Its report goes to the advisor, who rules what becomes a correction; it proposes no fix. Its dispatch is noted at 2026-12-06T02:08:15Z (date -u, the hold note). Filed by the custodian from the agent final message, received before 2026-12-06T02:16:42Z (date -u, the hold note), with the harness's two-space indent removed (19144 bytes, sha256 8ae1873923b2a6ba8f08ecf705d55e36d6a50f125273fcd671a54b54c0571670); the agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-06T02:08:07.110Z to 2026-12-06T02:15:33.652Z, the model claude-opus-5-5 only (81 records); tool_use items Bash 74, Read 24 as the script counts them over the records (the completion notice gave 49 tool uses; the counts here are twice that, the report lists 37 commands); 37 Bash calls had the main checkout as their starting folder, the shell default; the facts script does not show their commands, and the report names its reads: its own checkout, main by git objects through that checkout, and the pinned crate sources. No call refused. It is a read for the advisor, not a gate verdict.*

---

CONFIRMING READ bed1709a: TRUE KE-1, KE-2, KD-2 (its last clause false), App keys, First document; FALSE none; NOT ESTABLISHED none. Read on cut/reload-asking-first-or-off-in-the-installed-build @ bed1709a720b611903a833a60728b52905778d05

All five leads hold at bed1709a. KD-2 holds in substance, but one clause is false. The App keys note asks a runtime question that nothing in the tree answers, and the note says so itself.

Preconditions: HEAD was bed1709a720b611903a833a60728b52905778d05 and the porcelain was empty. All five ref/ files matched SIZES.txt in size and sha256.

## Check 1: the three leads

### KE-1

Lead (paraphrase): no automated test fails if the installed build keeps both settings on. The U tests never run `reach` or `lib.rs`, and E-1 expects WebView2's own default.

**KE-1: TRUE at bed1709a.**

- **The test module** in `frontends/shell/src-tauri/src/webview_chrome.rs` (`mod tests`, the U tests through U-7 and U-8) calls only these: `chrome_for`, `apply`, `readback_line` and `log_entry`, with the `Fake`, plus `Live` built from the test's own closures. No test calls `reach`, and none touches `lib.rs`.
- **The decision call.** `run`'s setup closure in `frontends/shell/src-tauri/src/lib.rs` makes the decision with this line, verbatim:
  ```
  let chrome = webview_chrome::chrome_for(cfg!(debug_assertions));
  ```
  E-1 runs a dev build, where `cfg!(debug_assertions)` is already true. Mutating the argument to `true` therefore changes nothing that any test observes.
- **The setter calls.** In `reach`, the menu setter call is inside `set_menus` and the key setter call is inside `set_keys`. If either is removed or the two are swapped, the dev build still reads both back as on:
  - wry sets the menu setting from its own attribute, which defaults to on, inside `init_webview`.
  - The key setting defaults to TRUE, by the filed reading of Microsoft's pages.
- **E-1's expected line** in `frontends/shell/e2e/source-watch-idle.mjs`, verbatim:
  ```
  const WEBVIEW_CHROME_EXPECTED = "webview-chrome context_menus=on accelerator_keys=on";
  ```
- **What E-1 does show:** the settings were reached, the cast succeeded (a failed cast would read `unread`), and the getters answered. It does not show that anything was set.
- **The measure read.** ADV-2026-11-29-16 item 6 orders one read of the off line from a measure build. It is not on the branch, and no amendment carries item 6 by name. Amendment 21 item 3 points to the ruling's order only by reference. ADV-2026-12-05-34 item 7 places the architect's class 9 draft for that read after the words commit and its push runs, so its absence at bed1709a follows the ruled order and is not a lapse.

Declared in:
- The form's §4 seam paragraph, verbatim: "The off arm in the installed build has no automated test. Its proof is the human's press and the candidate's session-log line (§0 item 2; OPEN-8)."
- ADR-037 Amendment 1 item 5, fourth bullet, at the head.
- The e2e README entry's "What it proves not" paragraph, at the head.
- Amendment 13 item 4, which says E-1's series is the only evidence that the inline settings call runs without a panic.

### KE-2

Lead (paraphrase): E-1's "since launch" is not established. The step takes the newest `session-*.log` by mtime and checks only `launched`.

**KE-2: TRUE at bed1709a.**

- **How the file is chosen.** `newestSessionLog` in `source-watch-idle.mjs` reads `process.env.LOCALAPPDATA` and sorts the folder's `session-*.log` files by mtime, verbatim:
  ```
  .sort((a, b) => b.mtimeMs - a.mtimeMs);
  ```
  It has no time bound. `webviewChromeLines` reads the file that helper picks and adds no filter. Its own doc says, verbatim (a sub-line span): "That helper has no launch filter".
- **The only guard** is in the E1 step of `main`, verbatim:
  ```
  if (!launched) throw new Error("E1: launched:false -- the newest session log cannot be tied to this run's launch");
  ```
  Nothing compares the file's stamp or mtime with the launch.
- **The suite does not isolate the folder.** `source-watch-idle.mjs` sets no `LOCALAPPDATA` of its own. `attachOrLaunch` in `frontends/shell/e2e/lib.mjs` spawns `tauri dev` with `env: process.env`. By contrast, the README entry for `project.mjs` says that suite sets `LOCALAPPDATA` to a fresh scratch folder.
- **The folder is shared.** The app's folder comes from `app_log_dir()` in `run`'s setup closure, and `SessionLog::open` in `frontends/shell/src-tauri/src/state.rs` names each file `session-{stamp}.log` in seconds. The reload form at the head (`governance/forms/frontends/RELOAD-ENDS-THE-OLD-PAGES-OPENS-PREREGISTRATION.md` §0 item 4) says this folder does not follow a suite's `LOCALAPPDATA`. It also says the runs' logs and the human's sitting logs share one folder and are told apart only by their stamps.
- **How the step can misjudge:**
  - Another session log in that folder is written after this launch's last write.
  - Or this launch's log is not in that folder. One path to that is the `unwrap_or_else(|_| std::env::temp_dir().join("spatial-ide-shell-logs"))` fallback in setup.
  - Either way, the step judges another run's line.
  - The run rules restrict this, not the step: the reload form's §6 requires the human's app closed, and the tester tells its run's log apart by its stamp and lists the folder before and after. Those procedures can establish it at a run. The step's PASS alone does not.

Not declared, and in places claimed the other way:
- The form's §3, verbatim:
  ```
  E-1 uses the suite's own launch and resolves the newest session log since that launch, as `source-watch-idle.mjs` already does
  ```
- The form's §4 E-1 row: "exactly one `webview-chrome` line since launch".
- The step's own error text says "since launch".
- The README entry is accurate. It says only that the step reads the newest `session-*.log` in the folder `newestSessionLog` resolves.

### KD-2

Lead (paraphrase): the form on main ends at Amendment 21, which still says no commit changes the two lines. The approval of ADV-2026-11-29-15 is filed, and bed1709a is named only in `state/CUT-STATE.md`.

**KD-2: TRUE in substance; its last clause is FALSE.**

- **The form ends at Amendment 21.** `ref/keys-form-at-main.md` has 648 lines; its last heading is Amendment 21 (2026-11-29), and it contains no `bed1709a`.
- **Amendment 21 item 2 is conditional, not untrue.** Verbatim: "Until the human approves it, ADV-2026-11-29-14 item 2 stands: no commit changes the two lines, E-1's series does not run, the words commit is not made, and the piece stays in draft." Item 3 hands on to ADV-2026-11-29-16's order. The gap is a missing record, not a false one: no amendment records the approval, bed1709a, the narrow read, or ADV-2026-12-05-34.
- **The approval is filed.** The subject of main commit 710cfbc4 says ADV-2026-11-29-15 was approved, and ADV-2026-12-05-34's read list names it as filed at 710cfbc4. 710cfbc4 is an ancestor of 4c949646 (`merge-base --is-ancestor`, rc 0).
- **The clause "named only in `state/CUT-STATE.md`" is false at 4c949646**, the main the review read. `git grep -l bed1709a 4c949646` lists two files:
  - `state/CUT-STATE.md`;
  - `state/consults/gates/2026-12-05-reload-asking-first-or-off-in-the-installed-build-windows-only-table-narrow-read-at-bed1709a-reviewer.md`, filed at a79c9ab2, an ancestor of 4c949646.
- **The planned place for the record:** ADV-2026-12-05-34 item 9 orders the form's closing amendment to name EV-1 and the move at bed1709a. No earlier form amendment is ordered by ADV-2026-11-29-16 item 4 or ADV-2026-12-05-34.

## Check 2: the two notes

### App keys

**App keys: TRUE at bed1709a.** Each of the note's factual clauses holds. The behaviour it asks about is not established by any source in the tree or the records, which is what the note says.

- **The chords.** `ACTIONS` in `frontends/shell/src/layout/actionRegistry.ts` binds the chords b, i, j and k (Ctrl on Windows) and the bare keys n and s. `matchCommandOpener` matches a bare `/`. All of them reach the one `keydown` listener in `StudioLayout.tsx`.
- **No file under `frontends/shell/src` changes** in `5ce0525a...bed1709a`: the diffstat lists 9 files, none under that path.
- **The only presses of the app's chords** in the e2e suites are in `command-bar.mjs` and `layout.mjs`. Both use their own `press` helper, verbatim:
  ```
  await page.keyboard.press(chord);
  ```
  That is Playwright connected over CDP (`chromium.connectOverCDP` in `lib.mjs`), and both suites launch through `attachOrLaunch`, which is the dev build. So no test presses an app chord in a build without `debug_assertions`.
- **The records:**
  - ADR-037 Amendment 1 at the head says nothing of the app's chords. Its item 6 says "This piece changes no key".
  - KNOWN-LIMITATIONS item 84 at the head does not mention them either.
  - The human's row, as ADR-037 Amendment 1 item 5's fourth bullet describes it: a right-click, then the keys. It has no app chord. ADV-2026-12-05-34 item 11 says the advisor writes the row when a candidate is named.
  - The open question is declared only in text that is ruled but not yet committed: ADV-2026-12-05-34's Amendment 2 item 6, fourth bullet (not established whether the page's own chords, Ctrl+K among them, still reach its `keydown` listener), and item 84's ruled last sentence, which names Ctrl+K.
- **Microsoft's list does not settle it.** The filed reading of Microsoft's pages (at main 4c949646) quotes the key setter's list as "including but not limited to:". That list is open, and it names none of the app's chords. Nothing read says whether a key the setting turns off still reaches the page's `keydown`.

What the measure-build run of ADV-2026-12-06-09 item 4 would add: one observation that one app chord reached the page in a build whose settings read back off. Its limits, by these reads:
- (a) If the chord is pressed through the harness's CDP, as `page.keyboard.press` is, no source read shows that a CDP-injected key goes through the same WebView2 browser-key handling as a key pressed on the keyboard.
- (b) If the press lands on the first document, the First-document question means the key setting may not apply there yet. A press after a navigation, such as the harness's CDP reload, is the one taken under keys off.
- (c) It covers only the chord pressed.
- (d) It says nothing of the installed build itself (ADV-2026-11-29-16 item 6, second bullet).

### First document

**First document: TRUE at bed1709a.** The settings are set after the window has been asked to make its first navigation.

The code that orders them:
1. **tauri-2.11.5 `src/app.rs`, fn `setup`.** It builds each config window with `create` set, verbatim:
   ```
   WebviewWindowBuilder::from_config(app.handle(), window_config)?.build()?;
   ```
   It then calls the app's closure with `(setup)(app)`. `App::run` calls this on `RuntimeRunEvent::Ready`, and tauri-runtime-wry 2.11.4 raises Ready inside its event loop on `Event::NewEvents(StartCause::Init)`.
2. **wry-0.55.1 `src/webview2/mod.rs`, `init_webview`, during that build.** It calls `Self::set_webview_settings` (wry's own settings, the menu among them), attaches its handlers, and then issues `webview.Navigate(&url)`. The first navigation is therefore requested inside the build, before the app's closure starts.
3. **`run`'s setup closure in `lib.rs`.** The `webview_chrome` block comes after the `measure-build` block and before `Box::leak`. In a measure build, that block's own `.build()?` creates the main window, and so issues the navigation, immediately above. `with_webview` runs its closure inline on the main thread: tauri-runtime-wry's `send_user_message` calls `handle_user_message` directly when on the main thread. So `reach`'s setter calls follow the `Navigate` call within the same Init callback.

Whether `NavigationStarting` has already happened by then is not shown by these sources. That matches ADR-037 Amendment 1 item 5, second bullet, verbatim: "The sources do not show where the shell's call falls against that event for the first document."

The note's other clauses:
- "Normally the only one" is a reading, consistent with ADR-037's account of what replaces the page. No line of code states it.
- "If they do not, the first Ctrl+R still reloads" is conditional, and matches ADV-2026-12-05-34's ruled Amendment 2 item 6, first bullet.

Declared in:
- The form's §0 F-8, third sub-bullet.
- The form's §1, third "may not claim".
- ADR-037 Amendment 1 item 5, second bullet, which covers the menu only at the head.
- The extension to the keys is ruled but owed in the words commit (ADV-2026-12-05-34's Amendment 2 item 6 and the new item 84).

## Check 3: checked, no finding

No lead found true makes me doubt any statement in section 2's Changed tests or its Block-on-sight paragraph.

- `git diff 5ce0525a...bed1709a` (log kc-04) shows only additions in `source-watch-idle.mjs` and `lib.rs`: the `mod` line and the setup block. In `cfg-boundary.test.mjs` it shows only the count changes.
- The five non-test cfg forms stand at `use tauri::webview::PlatformWebview`, `struct Live`, `impl ChromeSettings for Live`, `reach` (windows) and `reach` (not windows).
- The diffstat lists 9 files.
- bed1709a's committer time (2026-12-05T19:16:20+01:00) is after 710cfbc4's (19:14:46+01:00).
- KE-1 is consistent with "KE-1 is what they pass on". KE-2 bears on E-1's assertion, not on the claim that the existing steps are unchanged, which holds.

## Findings beyond the leads

- **FB-1 (Documentation; ADR amendment text, so the advisor decides whether the red-line rule moves it).** ADR-037 Amendment 1 item 5 at the head says the shell's call comes "before the event loop runs". The ruled item-84 comment fence in ADV-2026-12-05-34 says the same. By tauri-2.11.5 (`App::run`, `RuntimeRunEvent::Ready` → `setup`) and tauri-runtime-wry 2.11.4 (verbatim `Event::NewEvents(StartCause::Init) => {` followed by `callback(RunEvent::Ready);`), the closure runs inside the event loop's first Init callback, before the loop dispatches further messages. The phrase is imprecise against the source. I did not establish whether anything pumps messages between the build's `Navigate` and the shell's call, so the first-document conclusion is unchanged by this.

## Files read (part)

- `D:/wt-data/keys-confirm-1206/ref/ADV-2026-12-06-09.md`: whole.
- `ref/platform-review-reload-and-reload-keys-as-filed.md`: whole (head, section 2, and section 1 for context only).
- `ref/adv-2026-11-29-16-as-filed.md`: whole.
- `ref/adv-2026-12-05-34-as-filed.md`: whole.
- `ref/keys-form-at-main.md`: §0 (items 1 to 5), §1 to §10a, OPEN 1 to 9, Amendments 12 to 21. Amendments 1 to 11 were seen only through grep hits on `unread`, `since launch` and `Ctrl+K`.
- `ref/SIZES.txt`: whole.
- At D:/wt/keys at bed1709a:
  - `frontends/shell/src-tauri/src/webview_chrome.rs`: whole.
  - `frontends/shell/src-tauri/src/lib.rs`: `run`'s setup closure, from its start to the log-folder block, and from the managed state to the handler list.
  - `frontends/shell/src-tauri/src/state.rs`: `SessionLog`.
  - `frontends/shell/e2e/source-watch-idle.mjs`: the imports through `webviewChromeLines`, and `main` through the E1 step.
  - `frontends/shell/e2e/lib.mjs`: grep hits on the launch and env.
  - `frontends/shell/e2e/README.md`: the "Webview chrome line" entry.
  - `frontends/shell/e2e/command-bar.mjs` and `layout.mjs`: `press` and the chord presses (grep).
  - `frontends/shell/src/layout/actionRegistry.ts`: `ACTIONS`, `matchToolKey` and `matchCommandOpener`.
  - `docs/adr/ADR-037-main-window-page-lifecycle-and-kernel-held-opens.md`: Amendment 1.
  - `KNOWN-LIMITATIONS.md`: item 84 and its comment.
  - `governance/forms/frontends/RELOAD-ENDS-THE-OLD-PAGES-OPENS-PREREGISTRATION.md`: §0 item 4 and §6.
- Beyond the ref copies, disclosed:
  - By git objects at main 4c949646 through `-C D:/wt/keys`: `state/consults/gates/2026-11-28-reload-asking-first-or-off-in-the-installed-build-webview2-settings-pages-reading.md` (saved to kc-03, 9978 bytes; the key-setting section and its NavigationStarting lines), and a `git grep -l` listing.
  - The pinned crate sources under `<profile>/.cargo/registry/src/index.crates.io-1949cf8c6b5b557f/`:
    - tauri-2.11.5 `src/app.rs`: fn `setup` and the `RuntimeRunEvent::Ready` call sites.
    - wry-0.55.1 `src/webview2/mod.rs`: `init_webview` and `add_script_to_execute_on_document_created`.
    - tauri-runtime-wry-2.11.4 `src/lib.rs`: `send_user_message` and the `RunEvent::Ready` raise.

## Commands run (each rc 0 unless stated)

1. `git rev-parse HEAD`, `git status --porcelain`, `ls` of the log folder.
2. `stat` and `sha256sum` over the ref files.
3. `grep` of the form's headings.
4. `wc`, `tail` and `grep` on the form.
5. `git log --oneline -8`, `git diff --stat 5ce0525a...bed1709a`, `git diff --stat f5b29d89 bed1709a` → kc-01-log.txt (rc 0 each).
6. `grep` of `lib.rs`.
7. `grep` of `source-watch-idle.mjs`.
8. `grep` of `lib.mjs` and the src-tauri listing.
9. `grep` for `SessionLog`.
10. `grep` of the form and the README for the since-launch wording.
11. `git diff` of the README.
12. `awk` and `grep` of the reload form.
13. `sed` of the reload form's §6.
14. `ls`/`grep` for the keys form path; `git cat-file -t` of three commits (last rc 0; an inner grep printed "No such file").
15. `git ls-tree` and `merge-base --is-ancestor` (rc 0 each); `git log -1` for four commits.
16. `git grep -l bed1709a 4c949646` → kc-02-grep-bed1709a-at-4c949646.txt (rc 0).
17. `grep` of the ref form for bed1709a and the approval (the inner `grep -c` printed 0; pipeline rc 0).
18. `grep` for `keydown`, the chords and `/`.
19. `sed` of `actionRegistry.ts` and `grep` of `StudioLayout.tsx`.
20. `grep` of the e2e suites for key presses.
21. `grep` for Control presses and exe launches.
22. `grep` for the `press` helper.
23. `grep` of the form for Ctrl+K, and of the ADR's amendments.
24. `sed` of ADR-037 Amendment 1.
25. `grep`/`sed` of KNOWN-LIMITATIONS item 84.
26. `ls`/`grep` of the pages reading at the head: rc 2, the file is absent from the branch.
27. `git ls-tree` at 4c949646 for the pages reading.
28. `git show` of the pages reading at 4c949646 → kc-03-ms-pages-reading-at-4c949646.md (rc 0).
29. `sed` of kc-03.
30. `ls` of the registry crate folders.
31. `grep` of tauri's `app.rs`.
32. `sed` of tauri's `app.rs` and `grep` for its Ready call sites.
33. `grep` of wry's `mod.rs`.
34. `sed` of wry's `init_webview`.
35. `grep`/`sed` of tauri-runtime-wry for Ready and `send_user_message`.
36. `git diff 5ce0525a...bed1709a` of the suite, `lib.rs` and the cfg test → kc-04-diff-suite-lib-cfg.txt (rc 0).
37. `grep` of `lib.mjs` for `connectOverCDP` and of `lib.rs` for navigate.

Nothing was built or run. No node command was used. No git write was made.

Logs are in D:/wt-data/keys-confirm-1206: kc-01-log.txt, kc-02-grep-bed1709a-at-4c949646.txt, kc-03-ms-pages-reading-at-4c949646.md, kc-04-diff-suite-lib-cfg.txt.

REPORT PATH: state/consults/gates/2026-12-06-reload-asking-first-or-off-in-the-installed-build-confirming-read-of-the-platform-review-at-bed1709a-reviewer.md

No call was refused.
