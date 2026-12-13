# The reload keys, their round at 1726a584: the reviewer's one narrow read

*Filed by the custodian. The report of the reviewer (Opus, by its agent definition), the one narrow read of the reload keys at their round's head 1726a584 (ADV-2026-12-13-13 item 6; ADV-2026-12-13-15; ADV-2026-12-13-19; ADV-2026-12-13-21 item 2); by the facts script its first call was at 2026-12-13T16:26:17.670Z and its last at 2026-12-13T16:42:29.018Z, on claude-opus-5-5 alone, its calls Bash 140, Read 20, SubagentHandback 1; the 70 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-13T16:43:37Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (22250 bytes, sha256 9e335c3b55ff69eaca899b675f7bcb790d54277cc8d3ef73d78e75fef30cccbe). Nothing is changed. Its row in `state/gate-log.json` is row 1107 (node `reload-asking-first-or-off-in-the-installed-build`, reviewer, attempt 3). Its three clauses not sayable go to a follow-up read under ADV-2026-12-13-22 (`state/directives/2026-12-13-advisor-ruling-adv-2026-12-13-22-the-reload-keys-the-three-cannot-say-clauses-a-follow-up-read-then-one-words-commit-then-the-series.md`).*

---

KEYS ROUND AT 1726a584, REVIEWER: PASS WITH NOTES; main-in as ruled yes; lockfile as approved yes; list as ruled yes; script as Amendment 22 yes; KE-2 as ruled yes; words equal the rulings yes; item 6 and comment true cannot say (two clauses; every other clause I checked is true); patches as ruled yes; posture (a) changes nothing (b) changes nothing (c) changes nothing — cut/reload-asking-first-or-off-in-the-installed-build @ 1726a5848e75558ebf62fa76d96bb3e5b538f33d

Start checks: HEAD printed R, porcelain was empty, ls-remote printed R. SIZES matched for both given files (rv/n-01-sizes.txt, exit 0). My files are under D:/wt-data/keys-read-1213/rv.

**1. Main-in H.** Yes on both bullets.
- My script n-07-mainin.mjs (output n-07-mainin.txt, exit 0, ending "ALL OK") checks the three files and every other path:
  - All three files at H equal the custodian's resolved files byte for byte: KNOWN-LIMITATIONS 321505 B, ADR-037 37441 B, e2e README 135409 B.
  - Every other path is git's merge of P and B. For paths changed on one side only, the blob equals that side's.
  - Cargo.lock, Cargo.toml and lib.rs changed on both sides. `git merge-file` merges each cleanly (rc 0) and gives exactly H's bytes.
  - B..H touches nine paths, the same nine P touched.
- Positions and contents (n-10-blocks.txt):
  - KNOWN-LIMITATIONS: P's 4-line item-84 block, unchanged, sits between item 83 and item 86.
  - README: P's 6-line entry, unchanged, is appended after main's last entry.
  - ADR-037: main's file is whole, followed by P's block with exactly two changes: the heading "Amendment 1 — 2026-11-28 —" becomes "Amendment 2 — 2026-11-28 —", and item 3's fence paragraph follows the italic paragraph. Nothing else changes, and numstat B..H shows 0 deletions in all three files.

**2. The two dependencies.** Yes. I read the lockfile's diff, from B to R (n-11-cargo-diff.txt).
- Cargo.toml: 7 lines added, 0 deleted, and nothing else. They are a blank line, the `[target.'cfg(windows)'.dependencies]` header, three comment lines, `webview2-com = "0.38"` and `windows-core = "0.61"`. No `features` key, so default features.
- Cargo.lock: 2 lines added, 0 deleted, both inside the shell package's own `dependencies` list: `"webview2-com"` and `"windows-core 0.61.2"`. No `[[package]]` is added and no version line changes. So no crate is added, no crate changes its version, and no Cargo feature is added.

**3. The list.** Yes.
- n-13-list.txt: the list at H equals B's. B's list with the two list-remove.json lines removed (each found exactly once) equals the list at Lc, and the list at R equals Lc's. Its sha256 is 716a3c44…bd3a9, 13479 bytes, and it parses as JSON. Lc's own commit numstat is 0 2 on that one path.
- I ran `node D:/wt/read-keys-1213/scripts/plan/verify-cites.mjs` myself at R (n-14-cites.txt). Exit code 0. Its last line, verbatim: `verify:cites PASS — every rooted (in-tree) path:line reference across 5256 file(s) resolves. (310 loose reference(s) advised above.)`

**4. The script, 5a68d2d3** (n-15-script.mjs; lib.mjs at R as n-16; recentre-crossing as n-17).
- Order, as in "What the script does":
  - The launch second (`Math.floor(Date.now()/1000)`) is taken before `attachOrLaunchExe`.
  - Without `--measure-build <path>` the script exits 2.
  - It waits for `.app-header`.
  - O-1 (`readNewestLog`): picks the newest `session-*.log` by mtime, parses the stamp from the name, and returns an error naming both seconds, without reading the file, unless stamp >= launch second. Only then does `readFileSync` run.
  - O-2: one line, matched against `^\d+ info (webview-chrome .*)$`, equal to the fixed string. This fits `SessionLog::append`'s format `<ms> <level> <message>` in state.rs. There is no wait or retry.
  - O-3: `page.focus("#region-map")`, then `page.keyboard.press("Control+KeyK")`, then `activeElement.matches(".command-input")`. Where the focus is gets recorded in the detail. `#region-map` has tabIndex 0 (StudioLayout.tsx), and CommandBar's `take` calls `input.focus()` synchronously.
  - Exit code 1 on any FAIL.
- Two deviations, both in the findings (F2, F3):
  - O-2 prints no line when O-1 fails.
  - "Always stopped" holds only once `attachOrLaunchExe` has returned. If that call throws after the spawn (lib.mjs `attachOrLaunchExe`: `connectOverCDP`, or `findAppPage`'s 60 s timeout), the child is not killed, and the script's try/finally has not started.
- The worker's VOID departure: yes, it is the refusal recentre-crossing's `setup()` makes.
  - Under the default environment, lib.mjs's `refuseAttach` (main's since B) closes the connection and throws before either script sees a session. The script then exits 2 through its `.catch` with a "fatal" line.
  - With `SPATIAL_E2E_OWN_STORE=1` or a starter-store word set, both scripts reach `!session.launched`: they call `stop()`, which only disconnects (`stopSession` with launched false), print VOID and exit 2.
  - Neither stops the other app.
- Header and README entry:
  - Both carry the four bullets of "What the read does not give" and "The human's press stays owed".
  - Both say where the log is written: the header's "WHERE THE SESSION LOG IS WRITTEN" paragraph, and the entry's "installed app's own session-log folder (the identifier `dev.spatialide.shell`)".
  - The entry follows E-1's entry directly (n-19-readme-script.diff).
- The worker's "what it proves" sentence is not true clause by clause. "That the measure build it was given wrote the off line" claims more than the script checks: it reads the newest log stamped at or after the launch and does not tie that log to the launched process (the residual KE-2 declares). Words are in F1.
- The header's "(it stops what it attached to and exits)" is untrue: see F3.

**5. KE-2, 3ae03526.** Yes (n-22-ke2.txt, n-23-ke2b.txt).
- `const launchSecond = Math.floor(Date.now()/1000)` comes before `session = await attachOrLaunch()`.
- `webviewChromeLines(launchSecond)` parses the chosen name's stamp and returns an error naming both seconds unless stamp >= launchSecond. Only then does `readFileSync` run.
- Comment: P line 348 equals item 2's Old. That Old occurs once at Lc and zero times at R. The two-line New occurs once at R.
- README: Old occurs once at the script commit and zero times at R. The README at 3ae03526 equals the script commit's with exactly Old replaced by New.
- The error line holding "since launch" is unchanged (P line 356 is present verbatim at R).
- `newestSessionLog` is byte-identical from Lc to R.
- It is NOT byte-identical to its twin in source-changed.mjs. One line differs (the `sourceWatchLines` filter against `sourceChangedLines`). The difference is already at B, so the comment "`source-changed.mjs`'s own helper, byte-identical." is main's and untrue. It is outside this diff (F6).
- `webviewChromeLines`' folder code is the same as `newestSessionLog`'s (LOCALAPPDATA, dev.spatialide.shell, logs; newest by mtime).
- The worker's added doc-comment sentence is true.
- No other step changes. The diff is the doc comment and function, the launchSecond line, the comment, and the call. source-watch-idle.mjs is unchanged from 3ae03526 to R.

**6. The words, R.** Yes.
- My script n-29-words.mjs (output n-29-words.txt, exit 0) rebuilds all three files from the filed texts at N. Each Old was counted once before it was replaced:
  - ADR: the fence of ADV-2026-12-05-34; the ten pairs of the numbers list; ADV-2026-12-13-15 item 3's italic Old and New, its new bullet before "   - The first-document question covers both settings.", and its last-bullet Old and New; `<date>` set to 2026-12-13; the result appended after a blank line.
  - KNOWN-LIMITATIONS: item 84's two lines replaced by fence 2. The comment replaced by fence 3, with `<path>` set to the filed path of ADV-2026-12-05-34 and then the architect report's "Item 84's comment" Old and New.
  - webview_chrome.rs: DOC-1's Old and New, padding spaces stripped.
- Result: ADR EQUAL a10a0ade…88a21c4, 45580 B. KL EQUAL 214d3f7f…0cdb8, 323942 B. WC EQUAL d50775b0…428af, 16110 B. Numstat 3ae03526..R: KL 3 3, ADR 31 0, WC 1 1. No other path changes. The date line is "## Amendment 3 — 2026-12-13 — …".
- All of this equals WORDS-EXPECTED.txt's 2026-12-13 row and its numstat.
- Amendment 3's item 2, read against the filed approval:
  - The second bullet is true of the draft ADV-2026-11-27-45 (two direct dependencies, webview2-com 0.38 and windows-core 0.61, the lockfile change, and the three conditions of its item 3, first bullet) and of the human's messages of 2026-11-28 and 2026-11-29. Not marked verbatim, so paraphrase.
  - The bullet new to the amendment, the third (ADV-2026-11-29-15, the message of 2026-12-05): cannot say. Neither that message nor that draft was given to me.

**7. True of the code and the crates.** All six crate versions match Cargo.lock at R.
- Item 6:
  - New first bullet, true. tao `EventLoop::run_return` (platform_impl/windows/event_loop.rs) calls `runner.poll()` before its `GetMessageW` loop. runner.rs `move_state_to` leads to `call_new_events(true)` and `StartCause::Init`. tauri-runtime-wry `handle_event_loop` turns `NewEvents(Init)` into `RunEvent::Ready`. tauri app.rs `make_run_event_loop_callback` calls `setup` on Ready. app.rs `setup` builds each `create` window, then runs the user closure. tauri-runtime-wry's main-thread `create_window` and `send_user_message` run synchronously on the main thread. wry webview2/mod.rs `init_webview` calls `Navigate` after `wait_with_pump` (webview2-com lib.rs `wait_with_pump`, a GetMessageA/DispatchMessageA loop) in environment and controller creation. The shell's `with_webview` comes after that, in lib.rs `run`'s setup closure.
  - "Not established" clause on what is pumped: not contradicted by what I read.
  - Bullet 2's first bullet (Microsoft's pages): cannot say, the reading file was not given.
  - wry 92.0.902.0: true (wry src/lib.rs, `WebViewBuilderExtWindows::with_browser_accelerator_keys` doc comment).
  - "The installed build now sets the keys' setting to off": true. `chrome_for(cfg!(debug_assertions))`, then `reach`, then `apply`, then `SetAreBrowserAcceleratorKeysEnabled`. build:measure is `tauri build` (no debug_assertions).
  - Last bullet: true of the tree. `WEBVIEW_CHROME_EXPECTED` is on/on, the script's `EXPECTED` is off/off, and O-3 is `page.keyboard.press`.
- Item 84's comment, true by symbol:
  - `chrome_for`; one call before `get_webview_window`;
  - `reach` with `cast::<ICoreWebView2Settings3>`, then `apply` through `Live`, with both read-backs;
  - on a cast failure, the key closures answer `Err(ChromeError)`;
  - `seen`, `log_entry` (info / `webview-chrome not-applied` at error);
  - `try_state::<SessionLog>().append`;
  - no file under frontends/shell/src changed from B to R.
- The zoom clauses (Amendment 3 item 7 and the comment):
  - Does wry set WebView2's zoom-control setting from tauri's `zoomHotkeysEnabled`? In part yes. wry 0.55.1 `set_webview_settings` calls `SetIsZoomControlEnabled(attributes.zoom_hotkeys_enabled)`. tauri-runtime-wry 2.11.4 `create_webview` passes `.with_hotkeys_zoom(webview_attributes.zoom_hotkeys_enabled)`. tauri 2.11.5 `WebviewBuilder::from_config` takes those attributes from `WebviewAttributes::from(&config)`. That `From` impl is in tauri-runtime 2.11.3, which was not given, so the link to the config key is "cannot say".
  - Is that key's default off? Cannot say. The default is in tauri-utils 2.9.3, not given. wry's own attribute default is false (wry lib.rs `WebViewAttributes::default`), but tauri sets it explicitly. Neither tauri.conf.json nor any file under frontends/ at R names `zoomHotkeysEnabled` (git grep).
  - By ADV-2026-12-05-34 item 5 this goes to the advisor (F5).

**8. The four patches.** Yes (n-39-apply.txt).
- Each has one hunk, one line out and one line in, in its own file:
  - M-OFF: lib.rs, `chrome_for(cfg!(debug_assertions))` becomes `chrome_for(true)`.
  - M-STAMP: the script, `!(stamp >= launchSecond)` becomes `stamp >= launchSecond`.
  - M-CHORD: the script, `Control+KeyK` becomes `Control+KeyQ`.
  - M-KE2: source-watch-idle.mjs, the same inversion.
- `git apply --check` exit codes at R: 0, 0, 0, 0. Porcelain stayed empty.

**9. §7.**
- §7's Counting is the earlier amendments' `git diff --numstat <base>...<head>`. The merge base of R and N is B.
- B..R (n-38-numstat-BR.txt): 754 insertions + 4 deletions = 758 lines over 11 files. That is past 330 lines, class 8 (Amendment 22 item 5), and §7 is not edited.
- The 11 files: KNOWN-LIMITATIONS.md, ADR-037, e2e/README.md, source-watch-idle.mjs, webview-chrome-off.mjs, Cargo.lock, Cargo.toml, lib.rs, webview_chrome.rs, cfg-boundary.test.mjs, verify-cites-shortened-target.json.
- The list is the eleventh path, class 8, recorded at the closing amendment per ADV-2026-12-13-19 item 3. This matches the worker's r-10-count.txt.

**10. The runs, read as text.**
- r-11-cites.txt: last line is the PASS line, 5256 files. The file holds no exit code; the worker's report gives rc=0, and my own run gives 0.
- r-12-verify.log: `rc=0` in the file. Vitest 141 files and 1758 tests passed. "== 76 passed, 0 failed ==" and "== 30 passed, 0 failed ==". node tests 7 pass / 0 fail and 23 pass / 0 fail (the worker's report omits the 7).
- r-13-cargo.log: `rc=0`. Results 129, 0, 2 and 0 passed, 0 failed, compiled from D:\wt\keys.
- None of the three logs names the commit it ran at (F7).

**11. Posture, the piece at R against B.**
- (a) changes nothing. No grant, socket, admission, threat or telemetry text of docs/09 is touched. The change sets two WebView2 settings and writes one log line holding no secret. The new script is operator-run and not shipped.
- (b) changes nothing. Nothing under protocol/ or kernel/ changes, and lib.rs's diff is the `webview_chrome` block alone, away from the data plane's bind and admission.
- (c) changes nothing. No capabilities file and no tauri.conf.json change, and `generate_handler!` is unchanged (the lib.rs diff from B to R is `mod webview_chrome;` plus the block).

FINDINGS
- **F1.** frontends/shell/e2e/README.md, the entry "Webview chrome line, the off arm", its "What it proves" sentence.
  - Class: Correctness, a claim of more than the check gives. Not blocking under §31: the case needs the instrumented measure build. Not the human's wording; the worker applies it with no re-gate, and the PR body lists it.
  - What goes wrong: the script ties the log to the launch by name stamp and mtime only (`readNewestLog`). A log another process opens there after the launch would be read as the run's own.
  - Old: `**What it proves.** That the measure build it was given wrote the off line once, at `info`, in a log opened at or after the launch second, and that the app's own chord moves the focus to the command bar in that build.`
  - New: `**What it proves.** That the newest `session-*.log` in that folder, stamped at or after the launch second, holds the off line exactly once, at `info`, and that Control+KeyK sent through the harness to the measure build it launched moves the focus from `#region-map` to `.command-input`. A log that another process opens in that folder after the launch is not told apart from the run's own; the run rules above cover that, the script does not.`
  - Clause check:
    - "newest … stamped at or after": `readNewestLog` (mtime sort, stamp test before `readFileSync`).
    - "exactly once, at info": the O-2 branch in `main`.
    - "sent through the harness … it launched": `page.keyboard.press` after the `!session.launched` VOID return.
    - "from #region-map to .command-input": `page.focus`, then `matches(".command-input")`.
    - "not told apart": no check ties the log to the child.
  - Record in the entry's source comment that the case needs the measure build.
- **F2.** webview-chrome-off.mjs header, the two lines beginning "Each step prints one PASS or FAIL line", and the README entry's "It stops the app it launched, prints one PASS or FAIL line per step, and exits non-zero on any FAIL."
  - Class: Correctness (the "always stopped" claim), not blocking under §31 (a failure path of the instrumented build). Plus Documentation (the per-step line), must-fix before merge. Not the human's wording.
  - What goes wrong:
    - O-2 prints nothing when O-1 fails.
    - A throw inside lib.mjs `attachOrLaunchExe` after the spawn, at `connectOverCDP` or `findAppPage`, leaves the measure app running. The tester "stops none", so the next launch would then be refused. If it happens in the series, it goes to the advisor.
  - Header Old (two lines): `// Each step prints one PASS or FAIL line with its id. Any FAIL exits non-zero. The app it launched is always` / `// stopped.`
  - Header New (three lines): `// Each step that runs prints one PASS or FAIL line with its id; O-2 runs only when O-1 passes. Any FAIL exits` / `// non-zero. The app it launched is stopped once the launch has returned; a launch that fails after the exe has` / `// started (connecting, or finding its page) leaves it running.`
  - README Old: `It stops the app it launched, prints one PASS or FAIL line per step, and exits non-zero on any FAIL.`
  - README New: `It stops the app it launched once the launch has returned (a launch that fails after the exe has started, while connecting or finding its page, leaves it running), prints one PASS or FAIL line for each step it runs (O-2 runs only when O-1 passes), and exits non-zero on any FAIL.`
  - Clause check:
    - try/finally opens after `attachOrLaunchExe` returns.
    - lib.mjs `attachOrLaunchExe` calls `killTree` only in its `!up` branch.
    - O-2 is recorded only in O-1's else branch.
    - `process.exitCode = 1` when any record failed.
- **F3.** webview-chrome-off.mjs header, line 11's parenthesis.
  - Class: Documentation, must-fix. Not the human's wording.
  - What goes wrong: `stop()` on an attached session only disconnects (`stopSession`, launched false). Under the default environment, lib.mjs's `refuseAttach` throws first.
  - Old: `// given, refuses an app already on the CDP port (it stops what it attached to and exits), and waits for`
  - New: `// given, refuses an app already on the CDP port (it leaves that app running, closes its own connection and exits 2), and waits for`
  - Clause check: `refuseAttach` calls `browser.close()` then throws, and `main().catch` exits 2. With the env words set, `stopSession(browser,false,null)` closes only, and `exitCode = 2`.
- **F4.** Amendment 22's own words ("It stops the app it launched"; "No environment variable moves it").
  - Class: Evidence. A record note only, not blocking, nothing edited.
  - The first is F2's path.
  - For the second: since B, lib.mjs `launchEnv` launches the app with LOCALAPPDATA set to a fresh store. Whether tauri's `app_log_dir` ignores that variable depends on the known-folder call in dirs-sys, which was not given, so I cannot say. ADV-2026-12-13-15 item 1's listing clause covers this at the run.
- **F5.** ADR-037 Amendment 3 item 7, second bullet, and item 84's comment, the zoom sentence.
  - Class: Evidence, "cannot say" in part (question 7). Not blocking by my verdict. It goes to the advisor under ADV-2026-12-05-34 item 5.
- **F6.** frontends/shell/e2e/source-watch-idle.mjs, the comment above `newestSessionLog`, "`source-changed.mjs`'s own helper, byte-identical."
  - Class: Documentation. Untrue already at B (one line differs) and outside this piece's diff. For the custodian to route; not this PR's line.
- **F7.** The round's run logs r-11, r-12 and r-13.
  - Class: Evidence. Not blocking.
  - No log names its commit, and r-11 holds no exit code. The heads rest on the worker's report. I re-ran only the cite check.

FILES READ
- Given: D:/wt-data/keys-read-1213/ref-rv (all three files); D:/wt-data/keys-mainin-1213/ref (the three resolved files, MERGE.txt, SIZES.txt, SIZES-19.txt, RULINGS-SIZES.txt, list-remove.json); D:/wt-data/keys-round-1213/w (the four .patch files, r-09-apply.txt, r-09b-check.txt, r-09-mut.mjs, r-10-count.txt, r-11-cites.txt, r-12-verify.log, r-13-cargo.log, the start of r-m1-hold.txt).
- At N: the form; ADV-2026-12-13-13, -15 and -19; ADV-2026-12-05-34; ADV-2026-12-12-26; the human's messages of 2026-11-28 and 2026-11-29; the draft ADV-2026-11-27-45; the numbers list; the architect's report (part 1 start, part 2's end, part 3); the part B read part's DOC-1 to DOC-2.
- By git at P, B, H, Lc, the round's commits and R: the paths named above, plus lib.mjs, recentre-crossing.mjs, source-changed.mjs, state.rs, lib.rs, webview_chrome.rs, tauri.conf.json, CommandBar.tsx, StudioLayout.tsx, actionRegistry.ts, package.json and docs/09.
- Crates, under <profile>/.cargo/registry/src/index.crates.io-1949cf8c6b5b557f: tauri-2.11.5 (app.rs, webview/mod.rs, webview/webview_window.rs), tauri-runtime-wry-2.11.4 (lib.rs), wry-0.55.1 (lib.rs, webview2/mod.rs), tao-0.35.3 (windows event_loop.rs, runner.rs), webview2-com-0.38.2 (lib.rs). I opened no windows-core-0.61.2 source; its version was confirmed only.
- I did not read ADV-2026-12-06-12 or the main-in worker's report; no question needed them.

PATHS NEEDED, NOT GIVEN
- tauri-runtime-2.11.3 (`WebviewAttributes::from` for `WindowConfig`) and tauri-utils-2.9.3 (WindowConfig's zoom default).
- dirs or dirs-sys sources (does `app_log_dir` ignore LOCALAPPDATA?).
- The human's message of 2026-12-05 approving ADV-2026-11-29-15, and that draft.
- state/consults/gates/2026-11-28-reload-asking-first-or-off-in-the-installed-build-webview2-settings-pages-reading.md (Microsoft's pages).

DEPARTURES
- My verify-cites call began with `cd D:/wt/read-keys-1213`, against "Do not cd".
- My main-in check (n-07) passed the tool's 2-minute limit and was moved to the background. I ended my turn with one line, then read only my own redirected file, never the task output file.
- n-07's script rewrote its own three temp files (n-07-o.tmp, n-07-p.tmp, n-07-b.tmp) for each of the three both-sides paths, against "never overwrite one".
- My words check ran twice. n-28 exited 1 on my own index error and wrote nothing to the tree; n-29 is the corrected run.
- The first line adds "branch @ commit" after the brief's fields, as Round 25 item 2 requires.

No call was refused.
