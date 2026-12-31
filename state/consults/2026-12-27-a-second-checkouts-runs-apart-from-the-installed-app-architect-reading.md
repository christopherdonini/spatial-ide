A SECOND CHECKOUT'S RUNS APART FROM THE INSTALLED APP at eed70f6ab: 7 stores read or written outside a checkout, 6 can be moved today, 1 cannot; safe rule without a change of code: yes for a start by hand, no for a start by the e2e launcher.

The one that cannot be moved into a clone is the **session log**. A start by hand can give it a folder of its own beside the installed app's, by the app identifier. That route is inferred, not observed (6a). The e2e launcher has no such route.

**Before the trial:** ADV-2026-12-18-43 item 9 would let the contributor write only its clone and the exchange folder. If that limit also binds the programs it starts, the shell will not start at all. `setup()` creates the session log under the user's profile, and `refuse_to_start_before_log` ends the process when it cannot. The human then allows one more folder, or the second change under answer 5 is made.

Marks: *suspected* means from my knowledge of Tauri, WebView2 or Windows, not from this tree.

## 1. What the app writes or reads outside its checkout

`<local>` is `<profile>/AppData/Local`.

| # | Thing | Default place | Decided by | Same place for both builds |
|---|---|---|---|---|
| 1 | Session histories (recovery) | `<local>\spatial-ide\sessions` | `default_root`, `user_data_dir` | yes |
| 2 | Project machine store, with each project's `open.lock` | `<local>\spatial-ide\projects` | `projects_root`, `ProjectLock::try_lock` | yes |
| 3 | Publish audit log | `<local>\spatial-ide\audit\publish.jsonl` | `resolve_log_path` | yes |
| 4 | Tier cache | `<local>\spatial-ide\tiers` | `tier_directory`, `tier_cache_dir` | yes, but no SKP command builds a tier today |
| 5 | Session log | `<local>\dev.spatialide.shell\logs\session-<seconds>.log` | `app_log_dir()` in `setup()`: the known folder plus `identifier` | yes |
| 6 | Web view's data | `<local>\dev.spatialide.shell\EBWebView` | Tauri's default from `identifier`; the app sets none | yes |
| 7 | Temporary folder | the system's | `std::env::temp_dir()` | yes, but used only as row 5's fallback; `summary_destination` is a name that is never created |

- **Recent files:** the app keeps no such list.
- **Page storage:** the page uses no web storage, so row 6 holds only the browser's own files.
- **Folders the user picks** (sources, projects, bundles) are wherever they were picked.
- **DuckDB's spill** is not configured off (engine README). *Suspected:* it goes under the process's working folder, so it is apart.
- **The Windows file picker's last folder** is *suspected* to be shared, by exe name.

## 2. What moves each today

| # | Moved by | Does the e2e launcher set it |
|---|---|---|
| 1, 2, 4 | `LOCALAPPDATA`, a non-empty absolute path | yes: a fresh `spatial-store-` folder, or the inherited one if its last name begins `spatial-` |
| 3 | `SPATIAL_IDE_AUDIT_LOG` (absolute), else `LOCALAPPDATA` | **yes, but to the user's own log** on a fresh store with none inherited (`launchEnv`); an inherited value passes through |
| 5 | No variable. By hand only: `npx tauri dev --config <file>` with another `identifier` (*suspected*; the harness's overlay reaches the binary the same way) | no: `writeConfigOverlay` writes `app.windows` alone |
| 6 | `WEBVIEW2_USER_DATA_FOLDER`; or the identifier, as row 5 | only for a second app (`secondAppEnv`); an inherited value passes through |
| 7 | `TEMP` and `TMP` | no |

- **Row 6 is observed** for the exe started directly (second-open's app B) and under `tauri dev` (the deciding run of 2026-12-04).
- That run also showed trouble. The first launch on an empty folder failed its suite, and the second ran whole. A dev launch on a folder a measure build had made never opened its port. No cause was named (node `webview-series-debug-session-no-page-at-211ca157`).

## 3. What cannot be moved, and what is then shared

**The session log, under the e2e launcher or in any build with the unchanged identifier.**
- Each start adds a new file to the installed app's log folder. Nothing in the app reads or removes old logs, so nothing is overwritten.
- **One exception:** the name holds whole seconds and the file is opened for append. Two starts in one second write into one file.
- Reading the folder harms no app, but those files record the human's own sessions. Eight suites open the newest log there: `broken-row`, `colour-refill`, `conditions-baseline`, `regression`, `residency-harness`, `source-changed`, `source-watch-idle`, `webview-chrome-off`. If the human's app started later, most would read the human's log.
- With `LOCALAPPDATA` set to a clone's folder, those suites look for the log where the app does not write it.

**What is shared if the variables are forgotten:**
- **Rows 1 and 2:** the contributor's window can list the human's crashed sessions, and Discard deletes them. A live run's record is locked and skipped.
- **Row 3:** the contributor's publishes enter the human's record of external side effects (ADR-006's third class). The log is not coordinated across processes, and at its ceiling it deletes its oldest generation.

**Fixtures:** many suites name the custodian's checkout as a fixed path. Only some take `--fixture`, or a path as `debug-session` does.

## 4. All three open at one time

- **No single-instance guard.** The shell's `Cargo.toml` has no such plugin, so all three start.
- **Data plane:** each asks for port 0 on 127.0.0.1, so there is no clash.
- **The installed app** uses neither 5180 nor 9223.
- **Port 5180, custodian and contributor:** Vite has `strictPort`, so the second server exits. The second window's address is still port 5180 on localhost. *Suspected:* it can briefly show the first checkout's page.
- **Port 9223:** without the word, a suite refuses an app already there. With `SPATIAL_E2E_OWN_STORE=1` it attaches to it, whoever's it is. A second browser given the same number answers on the IPv6 loopback instead (observed, second-open). A script that connects to 127.0.0.1 would then drive the **other** party's app.
- **Web view folder:** the installed app and an e2e run share row 6 with different browser arguments. *Suspected:* WebView2 refuses the second one and its window stays empty. This holds for the custodian's runs today too; `webview-chrome-off`'s header already says to run only while the human's app is closed.
- **One project folder in two stores:** neither window sees the other's lock, and the last save stands (KNOWN-LIMITATIONS item 72).

## 5. The rule for the contributor

`<clone>` is its own clone, not inside another checkout. `target/` and `e2e/out/` are ignored by git.

**Set, in the shell that starts the app and nowhere else:**
1. `LOCALAPPDATA` = `<clone>\target\trial\spatial-store`. Make the folder first and keep the `spatial-` name.
2. `SPATIAL_IDE_AUDIT_LOG` = `<clone>\target\trial\audit\publish.jsonl`. Never publish into a folder that contains it.
3. `WEBVIEW2_USER_DATA_FOLDER` = `<clone>\target\trial\webview-dev`. Use it for dev starts only and keep it between starts. The first start on it may be slow; take captures from the second.
4. `TEMP` and `TMP` = `<clone>\target\trial\tmp`. Make it first.
5. `CARGO_TARGET_DIR` = `<clone>\target\shell`.
6. Remove `SPATIAL_E2E_OWN_STORE` and `SPATIAL_E2E_STARTER_STORE` if set.

**Write once** `<clone>\frontends\shell\e2e\out\trial.conf.json`, never committed:

```
{"identifier":"dev.spatialide.shell.trial","app":{"windows":[{"title":"Spatial IDE","width":1280,"height":800,"additionalBrowserArgs":"--disable-features=msWebOOUI,msPdfOOUI,msSmartScreenProtection --autoplay-policy=no-user-gesture-required --remote-debugging-port=9333"}]}}
```

**Before a start:**
7. Take the machine's hold.
8. Check that nothing listens on 5180 or 9333, on IPv4 or IPv6. If something does, do not start and do not stop it.

**Start,** from `<clone>\frontends\shell`: `npx tauri dev --config e2e/out/trial.conf.json`

9. Read the line `[spatial-ide-shell] session log:`. Its folder must be `dev.spatialide.shell.trial\logs`. If it is `dev.spatialide.shell\logs`, stop your app and report it.
10. Take captures by your own script, through port 9333 on 127.0.0.1.

**After an end:**
11. Stop only the process tree you started, by its process id. Check that 5180 and 9333 are free, then give the hold back.

**Never:**
12. Start the app through an `e2e:` script or `e2e/lib.mjs`; those runs are the project's own.
13. Stop a process by name. *Suspected:* the installed exe has the same name.
14. Run an installer or uninstaller. The product name and identifier are the installed app's. Builds use `--no-bundle` and the same `--config`.
15. Start an exe built without that `--config`. The identifier is baked in at the build.
16. Open, list or delete anything under `<local>\dev.spatialide.shell` or `<local>\spatial-ide`.
17. Open or save a project folder of the human's, or use the custodian's fixtures. Generate your own with the ignored test `manual_walkthrough_fixtures`, which writes into its own clone.

**The smallest changes, if wanted (named, not designed):**
- **For the e2e launcher (test code only):** `writeConfigOverlay` also writes an `identifier` taken from a variable. The measure overlay and the eight suites that spell the log folder need the same name.
- **To put the log inside the clone (product code):** the `log_dir` choice in `setup()` takes an absolute path from a variable, as `resolve_log_path` does. It touches where a log is kept, so it needs its own form.

## 6. What I could not judge by reading

| | Not known | The light check |
|---|---|---|
| a | That `--config` with another identifier moves the log and the web view's data | One start by the rule; read the `session log:` line |
| b | Whether the contributor's write limit binds the programs it starts | The same start: a window, or "could not open a session log" |
| c | What WebView2 does when two apps share a folder with different arguments | Two builds of one clone on one scratch `WEBVIEW2_USER_DATA_FOLDER`, one with the port and one without; never the human's folder |
| d | Whether v0.2.0 as installed has this identifier and exe name (I read main, not the tag) | `git show` of `tauri.conf.json` at the tag; the exe's name, from the human |
| e | Where DuckDB spills | One query of its `temp_directory` setting in a test |
| f | Whether cargo's and npm's caches under `<profile>` are open to the contributor (*suspected* to be used by every build) | Its first build; if refused, `CARGO_HOME` and npm's cache setting into the clone |

Checks a and b are one start, and it should come before the first piece is given. Until a is seen, the rule's log part is an inference.

REPORT PATH: state/consults/2026-12-27-a-second-checkouts-runs-apart-from-the-installed-app-architect-reading.md

No call was refused.

---

*Filed by the custodian as the architect handed it back, whole (10751 bytes, sha256 fe0d7183cf0e62ebf8351065a043aa48a75348ea866b2dbc3ea3ca71a69b163c); in the one place that writes out the profile's folder the two backslashes are slashes, the form that the records' screen reads as masked. It is a reading ordered by ADV-2026-12-18-47 item 6 and ADV-2026-12-27-21 item 1, and no gate: what follows from it the advisor rules. The custodian has checked one point of its answer 6: at the release v0.2.0 (6e98e0326) the app's identifier is the same as on main.*
