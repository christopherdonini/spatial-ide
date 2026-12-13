# The reload keys (node `reload-asking-first-or-off-in-the-installed-build`): the class 9 draft (Amendment 22), FB-1 read again, and ADR-037 as merged, the architect's

*Filed by the custodian as received, under ADV-2026-12-13-13 item 6. The report of the architect (Opus): a draft and two narrow reads, no verdict and no row. It read the branch at bed1709a, main at 32e29e64, the three crates by version, and a trial ADR-037 that the custodian's script built from main's file whole and the branch's appended block with the two changes of that ruling's item 3 (37441 bytes, sha256 9bb756b6e082dd67be22705e9e057ff978c8f84fe60ad763b5272bdb9f6aec5c; outside the repository, rebuilt by the main-in). By the facts script its first call was at 2026-12-13T08:19:51.958Z and its last at 2026-12-13T08:29:14.547Z, on claude-opus-5-5 alone, its calls Read 86, Grep 70, Glob 10, SubagentHandback 1, none in the main checkout. Received before 2026-12-13T08:30:51Z (date -u, the hold note) and saved by the Write tool with the harness indent removed; filed below the rule byte for byte. By the custodian's script, each of the seven verbatim Olds and quoted sentences the report gives occurs exactly once in its named file at the line it names (the source comment at line 348 and the README at line 912 of the branch's e2e folder, ADR-037 at line 208 and KNOWN-LIMITATIONS.md at line 563 of the branch, and lines 59, 53 and 41 of ADV-2026-12-05-34's filed file), and once in the report, with a changed control absent from each file.*

---

No verdict and no gate-log row: this is a draft and a read only. Reviewed `cut/reload-asking-first-or-off-in-the-installed-build @ bed1709a720b611903a833a60728b52905778d05`, with main at 32e29e64 (D:/wt/read-1212ca) and the trial file D:/wt-data/keys-mainin-1213/trial/ADR-037.md. Part 1 is Amendment 22, one fence for the advisor. It covers the read of the off line in a new script of its own with three checks and three mutations; the read writes into the installed app's own log folder, so it runs only while the human's app is closed. It also carries KE-2 as a correction of E-1, KE-1 declared, and the numbers, by reference only. The read makes one ruled sentence untrue: item 6, fifth bullet, of the pending ADR amendment. That sentence goes to the advisor with FB-1. Part 2: the reviewer is right. The shell's settings call runs inside the event loop's first callback, before the loop's own message pump starts. "Before the event loop runs" is untrue, and New words are given for both places. Part 3: no untrue sentence in either direction. Besides the heading, the only number inside the keys' block is the new paragraph's "Amendment 1", which means the branch name it is meant to mean. I had no shell, so I computed no sha256. Every verbatim Old below is copied byte for byte from a Read of the named file, not by a script; the custodian's script should recompute each one and count it once before any commit.

REPORT PATH: state/consults/gates/2026-12-13-reload-asking-first-or-off-in-the-installed-build-class-9-draft-fb-1-read-and-adr-037-as-merged-architect.md

## Part 1: the class 9 draft (Amendment 22)

The words are the architect's, for the advisor to rule. None of them is the human's. Every line cite into code is at bed1709a, in words form with no hash: the base is unmerged (Amendment 3 item 5; round 25 item 2).

````text
## Amendment 22 — <date> — the custodian's: class 9, declared before its code: the one read of the off line from a measure build, with its app-chord step; KE-2, a correction of E-1; KE-1 declared; ADR-037's numbers on main

*Class 9 on §3, §4, §7 and §10, declared before any code of it (§7; §9 item 8). The words are the architect's draft as the advisor rules them; none is the human's. Rulings are cited by id and item; where this amendment summarises one, the ruling's bytes govern. Every line number below is at bed1709a720b611903a833a60728b52905778d05, an unmerged commit, named in words with no hash. Nothing above is edited.*

1. **The read of the off line** (ADV-2026-11-29-16 item 6; ADV-2026-12-06-09 item 4; ADV-2026-12-06-12 item 6).
   - **The scope it adds.** One new operator-run script, `frontends/shell/e2e/webview-chrome-off.mjs`, and its own entry in `frontends/shell/e2e/README.md` beside E-1's. Both are added to §7's Scope. The piece then touches 10 files, at the ceiling of Amendment 8 item 3. No product file changes.
   - **What the script does.** It takes its launch second, the current time in whole seconds, before it calls `attachOrLaunchExe` (`frontends/shell/e2e/lib.mjs`, lines 254 to 303 at bed1709a) on the exe it is given as `--measure-build <path>`. It refuses an app already on the CDP port, as `frontends/shell/e2e/recentre-crossing.mjs` lines 62 to 67 at bed1709a do. It waits for `.app-header` (`frontends/shell/src/layout/StudioLayout.tsx` line 348 at bed1709a). Then:
     - O-1: it takes the newest `session-*.log` in the session-log folder, and fails unless the stamp in its name is at or after the launch second (item 2's rule);
     - O-2: exactly one line there holds `webview-chrome`, it is written at `info`, and its text is the one fixed string `webview-chrome context_menus=off accelerator_keys=off`. There is no wait or retry, on the same basis as E-1's (`frontends/shell/e2e/source-watch-idle.mjs` line 346 at bed1709a);
     - O-3, the app chord: with the focus on `#region-map` (`StudioLayout.tsx` line 385 at bed1709a), it sends Control+KeyK by `page.keyboard.press`. It asserts that the command bar's input, `.command-input` (`frontends/shell/src/command/CommandBar.tsx` line 197 at bed1709a), then holds the focus.
     - It stops the app it launched.
   - **Mutations.** Each is a patch file outside the repository, applied alone, run, recorded by name with its commit, and reverted (§4). A `verify-mutation` run is recorded as a run, never as an observation.
     - M-OFF: `frontends/shell/src-tauri/src/lib.rs` line 616 at bed1709a, `webview_chrome::chrome_for(cfg!(debug_assertions))` becomes `webview_chrome::chrome_for(true)`. This needs a second measure build. Predicted: O-2 fails, with the line reading `webview-chrome context_menus=on accelerator_keys=on`; O-1 passes. O-3 is predicted to pass as at the head, and the report records that O-3 cannot tell the settings apart.
     - M-STAMP: the script's launch-second comparison is inverted. Predicted: O-1 fails on the run's own log.
     - M-CHORD: the script sends Control+KeyQ, which is no chord of the app (`frontends/shell/src/layout/actionRegistry.ts` lines 72 to 90 at bed1709a). Predicted: O-3 fails, with the focus still on `#region-map`.
   - **Where the session log is written.** `setup()` opens it in `app_log_dir()`, with the `temp_dir` fallback only if that call fails (`lib.rs` lines 390 to 399 at bed1709a). No environment variable moves it: `lib.rs` reads only `SPATIAL_E2E_CDP_PORT` (line 597 at bed1709a), and `SPATIAL_IDE_AUDIT_LOG` is the audit log's. The folder resolves through the known-folder call for the local application data folder and the identifier `dev.spatialide.shell`. The measure overlay does not change that identifier. So the run writes into the installed app's own log folder. It is made only while the human's app is closed, and never while they sit a part. The tester lists the folder before and after each launch and names each run's log by its stamp. There are four launches (the head, M-OFF, M-STAMP, M-CHORD), so four logs are left there.
   - **What the read does not give, and the script's header, its README entry and its report say so** (ADV-2026-11-29-16 item 6, second bullet; ADV-2026-12-06-12 item 6):
     - what any key or a right-click does;
     - the first-document question. O-3's press lands on the first document;
     - anything of the installed build itself. The measure build carries the CDP port and the instrumented page, is built `--no-bundle` and is not installed;
     - that a key sent through the harness passes the same handling as a key pressed by hand. The repository's own record is `frontends/shell/e2e/command-bar.mjs` lines 10 and 11 at bed1709a.
     The human's press stays owed (§0 item 2).
   - **Where it runs** (ADV-2026-11-29-16 item 6, last bullet). It runs with E-1's series, at the piece's final head, at the end of the port's order. It uses CDP port 9223 (`lib.mjs` line 33 at bed1709a) and no dev server, and no other suite runs beside it on that port. The measure build is made by `npm run build:measure` on the keys' own target, in a hold, with D: above its floor.
   - **Posture** (ADV-2026-12-05-34 item 8): each gate gives its three sentences for this code. A "changes" or a "cannot say" goes to the human.
   - **A ruled text this read makes untrue.** In ADV-2026-12-05-34's fence for ADR-037, item 6, fifth bullet, "The one automated proof from the real shape" stops being true once the read lands. It goes to the advisor before the words commit, with the ruling on FB-1 (ADV-2026-12-06-12 item 8).

2. **KE-2, a correction of E-1** (ADV-2026-12-06-12 item 5).
   - **Untrue until it lands:** the words "since launch" in §3 and in §4's E-1 row, and the step's own words (`frontends/shell/e2e/source-watch-idle.mjs` lines 348 and 356 at bed1709a). The step (lines 350 to 364 at bed1709a) takes the newest `session-*.log` by modification time (lines 131 to 155 at bed1709a), with no bound on its stamp. Its only guard is `launched` (line 351 at bed1709a).
   - **The correction.** The suite takes its launch second before `attachOrLaunch()` (line 302 at bed1709a). The step fails unless the stamp in the chosen log's name is at or after that second. The name is `session-<seconds>.log`, from `frontends/shell/src-tauri/src/state.rs` lines 43 to 47 at bed1709a. Once the correction lands, "since launch" in §3, §4 and the step is read as "in a log opened at or after the suite's launch". §3's "as `source-watch-idle.mjs` already does" stays untrue of `newestSessionLog`, which has no launch filter.
   - **Residual, declared.** A log that another process opens in the same folder after the launch is not told apart from this run's. The run rules cover it (the human's app closed, the folder listed before and after); the step does not.
   - **Words.** Old, verbatim, line 348 at bed1709a:
     `    // step fails with no line. The run must have launched the app, or "since launch" has no meaning.`
     New, two lines:
     `    // step fails with no line. The run must have launched the app, and the log must be stamped at or after the`
     `    // second the suite took before that launch, or "since launch" has no meaning.`
     Old, verbatim, a sub-line span of `frontends/shell/e2e/README.md` line 912 at bed1709a:
     `asserts `launched: true`, and reads the newest `session-*.log` in the folder `newestSessionLog` resolves.`
     New:
     `asserts `launched: true`, reads the newest `session-*.log` in the folder `newestSessionLog` resolves, and fails unless the stamp in that file's name is at or after the second the suite took before its launch; a log another process opens there after the launch is not told apart.`
     The text of line 356 is unchanged, because it is true once the correction lands.
   - **M-KE2:** the step's new comparison is inverted. Predicted: E-1 fails at the head on the run's own log. It is observed with E-1's series.

3. **KE-1, declared** (ADV-2026-12-06-12 item 6). Until the read of item 1 has run, no automated test fails if a build without `debug_assertions` keeps both settings on. KE-1 closes with that read and with M-OFF's observed failure. It does not close for CI: the read is operator-run, and no CI job runs it. The step with the app chord stays (O-3), and its report says that a key sent through the harness is not shown to pass the same handling as a key pressed by hand.

4. **The number** (ADV-2026-12-13-13 item 3, last bullet): on main, this piece's ADR-037 amendment is Amendment 2, and the pending one is Amendment 3 (the same item, its first and fourth bullets). This form, its gates' reports, PLAN and the earlier rulings keep the old numbers (the same item, its fifth bullet).

5. **Class 8 at the count.** Item 1's script and entry, and item 2's lines, take the piece further past §7's 330. The worker counts by §7's command at its head, and the closing amendment records the count. §7 is not edited.

Read the last amendment first.
````

For the custodian, outside the fence: before the commit, your script byte-copies each Old in item 2 from bed1709a, checks that it occurs exactly once, and runs a changed text as the control (the method of Amendment 4 item 2). Some clauses could not be checked from the sources:
- **Ctrl+K moves the focus to the input.** This is predicted from `command-bar.mjs` E-BARFOCUS at bed1709a (lines 247 to 250), not traced through `take()`.
- **The local data folder.** It is not resolved from the `LOCALAPPDATA` variable: this rests on dirs-sys 0.5.0 `src/lib.rs`, lines 153 and 180 to 181 (`SHGetKnownFolderPath`, `FOLDERID_LocalAppData`). The dirs 6.0.0 wrapper was not read.
- **The measure build's time and size** are not measured.

## Part 2: FB-1 (ADV-2026-12-06-12 item 8)

**Answer.** The reviewer's reading is true. On Windows, the shell's settings call runs inside the event loop's first callback. tao 0.35.3's `run_return` has already installed its handler and calls it with `NewEvents(StartCause::Init)` from `runner.poll()`, before its first `GetMessageW`. tauri-runtime-wry 2.11.4 turns that event into `RunEvent::Ready`, tauri 2.11.5 runs `setup` on it, and `with_webview` is handled inline on that thread. So "before the event loop runs" is untrue. What holds is "inside its first callback, before its own message pump starts".

**The call chain** (the shell at bed1709a; crate sources by crate, version and path):
1. Shell, `frontends/shell/src-tauri/src/lib.rs` line 680: `.run(|app, event| …)`.
2. tauri-2.11.5, `src/app.rs` lines 1366 to 1374: `App::run` calls `runtime.run(...)`.
3. tauri-runtime-wry-2.11.4, `src/lib.rs` lines 3238 to 3242: `self.event_loop.run(event_handler)`. The handler is built at lines 3260 to 3310 and calls `handle_event_loop` at line 3297.
4. tao-0.35.3, `src/event_loop.rs` lines 220 to 224, then `src/platform_impl/windows/event_loop.rs`:
   - lines 225 to 231: `run` calls `run_return`;
   - lines 239 to 247: the handler is installed;
   - line 254: `runner.poll()`;
   - line 256: the first `GetMessageW`, which comes after line 254.
5. tao-0.35.3, `src/platform_impl/windows/event_loop/runner.rs`:
   - line 74: the runner starts Uninitialized;
   - lines 204 to 206: `poll` moves it to HandlingMainEvents;
   - lines 310 to 312: from Uninitialized, that move calls `call_new_events(true)`;
   - line 377: the cause is `StartCause::Init`;
   - line 399: `call_event_handler(Event::NewEvents(...))`.
   - Lines 242 to 257, with `should_buffer` at 143 to 148 and `send_event` at 216 to 222: while the handler runs it is taken out of its cell, so any event dispatched meanwhile is buffered until the callback returns.
6. tauri-runtime-wry-2.11.4, `src/lib.rs` lines 4172 to 4174: `Event::NewEvents(StartCause::Init) => { callback(RunEvent::Ready); }`.
7. tauri-2.11.5, `src/app.rs`:
   - lines 1422 to 1426: `RuntimeRunEvent::Ready` calls `setup(&mut self)`;
   - lines 2521 to 2531: each config window with `create` set is built (2524 to 2525), then the app's closure runs (2531).
8. Inside that build, in wry-0.55.1 `src/webview2/mod.rs`:
   - lines 133 to 139: `new_in_hwnd` creates the environment and the controller and calls `init_webview`;
   - lines 363 and 414: `webview2_com::wait_with_pump`. This is a nested `GetMessageA` and `DispatchMessageA` loop, at webview2-com-0.38.2 `src/lib.rs` lines 60 to 76, outside the three crates;
   - line 463: wry's own settings;
   - line 531: `webview.Navigate(&url)`.
   - The measure build builds its window inside the shell's closure instead: `lib.rs` lines 602 to 604 at bed1709a.
9. Shell, `lib.rs` line 343 at bed1709a: `.setup(|app| {`. Lines 637 to 639: `window.with_webview(move |webview| { in_closure(&webview_chrome::reach(&webview, chrome)); })`.
10. tauri-2.11.5:
    - `src/webview/webview_window.rs` lines 2371 to 2376: `WebviewWindow::with_webview`;
    - `src/webview/mod.rs` lines 1668 to 1677: `Webview::with_webview`.
11. tauri-runtime-wry-2.11.4, `src/lib.rs`:
    - lines 1618 to 1627: the dispatcher's `with_webview`;
    - lines 235 to 248: `send_user_message` calls `handle_user_message` inline on the main thread, whose id is taken at line 2920;
    - line 3751: the `if let` that finds the webview;
    - line 3993: the `WithWebview` arm;
    - lines 4030 to 4036: on Windows, `f(Webview { controller, environment })`.
12. Shell, `webview_chrome::reach` (`webview_chrome.rs` lines 158 to 199 at bed1709a).

So the call is inside the first callback, after the window's build has requested its navigation, and before tao's own pump at event_loop.rs line 256. One correction to the earlier reads: messages are pumped inside that callback during the build, by webview2-com's `wait_with_pump`, before `Navigate`. The app's handler is shown none of the resulting events until the callback returns. Whether anything pumps between `Navigate` and the shell's call is still not established, so the first-document conclusion is unchanged.

**Proposed New, for the advisor's ruling.** None of these words is the human's. The route is the advisor's: ADV-2026-12-13-13 item 3 allows only two changes to the keys' block at the main-in, so a third change would need that item amended. The other route is a read-beside clause in the pending Amendment 3's item 6. Under that route, its preamble's "stays a true record of its date" would need the same qualification.

- **ADR-037, the keys' amendment.** Branch `docs/adr/ADR-037-main-window-page-lifecycle-and-kernel-held-opens.md` line 208 at bed1709a, which is trial line 256, item 5, second bullet. Old, verbatim (a sub-line span):
  `The shell's call comes after the window's build has asked the webview to navigate to that document, and before the event loop runs.`
  New:
  `The shell's call comes after the window's build has asked the webview to navigate to that document, inside the event loop's first callback, before the loop's own message pump starts.`
  Clause checks:
  - "After … navigate": tauri app.rs lines 2524 to 2531 with wry mod.rs line 531; for the measure build, `lib.rs` lines 602 to 604 before 615 to 645 at bed1709a.
  - "Inside … first callback": tao event_loop.rs line 254 with runner.rs lines 310 to 312 and 399; tauri-runtime-wry lines 4173 to 4174; tauri app.rs lines 1423 to 1424.
  - "Before … pump starts": tao event_loop.rs line 254 comes before line 256.
- **Item 84's comment.** The ruled fence in ADV-2026-12-05-34 at line 59 of its filed file, and the same clause in the current comment at `KNOWN-LIMITATIONS.md` line 563 at bed1709a, which the words commit replaces whole. Old, verbatim (a sub-line span of line 59):
  `From the architect's read of tauri 2.11.5, tauri-runtime-wry 2.11.4 and wry 0.55.1 at the build gate (state/consults/gates/2026-11-28-reload-asking-first-or-off-in-the-installed-build-build-gate-architect-read-part.md, its section 3 (a)): the app's call comes after the window's build has asked the webview to navigate and before the event loop runs.`
  New:
  `From the architect's read of tauri 2.11.5, tauri-runtime-wry 2.11.4 and wry 0.55.1 at the build gate (state/consults/gates/2026-11-28-reload-asking-first-or-off-in-the-installed-build-build-gate-architect-read-part.md, its section 3 (a)), and of those crates with tao 0.35.3 again (state/consults/gates/2026-12-13-reload-asking-first-or-off-in-the-installed-build-class-9-draft-fb-1-read-and-adr-037-as-merged-architect.md, part 2): the app's call comes after the window's build has asked the webview to navigate, inside the event loop's first callback, before the loop's own message pump starts.`
  The clause checks are the same as above. The cited report must be tracked before the words commit (round 14's standing rule).
- Item 84's body, "The app makes both changes after it has asked the window to load its first page." (ADV-2026-12-05-34, line 53), stays true. No change is needed.

## Part 3: ADR-037 as merged, on the trial file (ADV-2026-12-13-13 item 4)

The read is narrow: no verdict, no row.
- **The keys' amendment (trial lines 241 to 269) beside main's Note and Amendment 1: none untrue.**
  - Item 7, third bullet (line 265), first. The Note keeps "A publish, running" (Note item 3, line 208). An export that a page end stops is not shown on the new page (Note item 2, line 206). So "this piece adds no line to the new page" holds.
  - Item 7, first bullet (line 263), agrees with the Note's item 4 (line 210). That item is conditional, and the menu being off in the installed build does not falsify it.
  - Items 2 and 4 ("no … command … is added", lines 251 and 253) are said of this piece. Main's Amendment 1 adding commands does not contradict them.
  - FB-1's clause at line 256 is untrue on its own terms (Part 2), not because of the Note or Amendment 1.
- **Main's Note (lines 195 to 216) and Amendment 1 (lines 218 to 239) beside the keys' amendment: none untrue.**
- **"Amendment 1" or "Amendment 2" inside the keys' block:** there are two.
  - Line 241: the heading, now 2.
  - Line 245: the new paragraph. Its "numbered 2", "holds the number 1" and "named Amendment 1" each mean what the trial gives, the last of them the branch name it is meant to mean.
  - Line 249's "an amendment after this one" carries no number, and on main it is the pending Amendment 3, which comes after. True.
  - None other.
- **ADV-2026-12-05-34's fence read with the new numbers:** nothing in it is untrue beside the Note or Amendment 1. Every "Amendment 1" in it means the keys' amendment. Its items read beside that amendment's heading and items 1 to 6 and 9, which have no counterpart in main's two passages. Its "No command … is added" (item 3) is said of this piece. Its preamble's "Amendment 1 stays a true record of its date" (read as 2) is affected by FB-1 (Part 2), not by main's passages.

Files read: D:/wt-data/keys-mainin-1213/ref/ruling-13.md; on main at 32e29e64 (D:/wt/read-1212ca):
- the form whole;
- ADV-2026-12-06-12, ADV-2026-11-29-16, ADV-2026-12-05-34, ADV-2026-12-06-09 and ADV-2026-11-29-04, each whole;
- the reviewer's confirming read of 2026-12-06, whole;
- the architect's read part of 2026-11-28, lines 1 to 80, and of 2026-11-29, whole;
- ADR-037's headings.

At bed1709a (D:/wt/keys):
- `webview_chrome.rs` whole;
- `lib.rs` lines 330 to 419, 520 to 693, and Grep hits;
- `state.rs` lines 25 to 84;
- `source-watch-idle.mjs` lines 120 to 179 and 290 to 369;
- `lib.mjs` lines 140 to 339;
- `writeMeasureConfigOverlay.mjs` whole;
- `recentre-crossing.mjs` lines 1 to 80;
- `command-bar.mjs` lines 1 to 112 and 232 to 251;
- `StudioLayout.tsx` lines 250 to 305;
- `e2e/README.md` lines 905 to 915;
- ADR-037 lines 193 to 221;
- Grep of `package.json`, `actionRegistry.ts`, the `src/` tsx files, both `Cargo.toml` files, `Cargo.lock` and `tauri.conf.json`.

The trial file, whole. Crate sources:
- tauri-runtime-wry-2.11.4 `src/lib.rs` (lines 225 to 259, 1612 to 1631, 3236 to 3325, 3735 to 3759, 3985 to 4039 and 4150 to 4184);
- tao-0.35.3 `src/event_loop.rs` (lines 220 to 225), `src/platform_impl/windows/event_loop.rs` (lines 220 to 289) and `.../event_loop/runner.rs` (lines 74, 143 to 148 and 195 to 404);
- wry-0.55.1 `src/webview2/mod.rs` (lines 109 to 168, 340 to 539 and 1645 to 1669);
- tauri-2.11.5 `src/app.rs` (lines 1360 to 1434 and 2515 to 2539), `src/webview/webview_window.rs` (lines 2366 to 2377), `src/webview/mod.rs` (lines 1660 to 1679) and `src/path/desktop.rs` (lines 86 to 88 and 278 to 290);
- webview2-com-0.38.2 `src/lib.rs` (Grep: lines 57 to 76);
- dirs-sys-0.5.0 `src/lib.rs` (Grep: lines 153 and 180 to 181).

Nothing was written, run or built.

No call was refused.
