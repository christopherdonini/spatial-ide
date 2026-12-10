# b2-piece-1c-step-3-recovery-offer: the tester's report of the series at 2b18cdad, a stop at suite 1

*Filed by the custodian from the tester's final message, below the rule, with the two-space indent the harness adds removed. Nothing is changed. The tester (claude-sonnet-5-5) was dispatched as logged at 2026-12-01T06:20:46Z, and its message was received before 2026-12-01T07:12:29Z (date -u, the hold note). By the facts script, its records run from 2026-12-01T06:20:21Z to 2026-12-01T07:08:43Z, 93 on claude-sonnet-5-5; its calls: Bash 94, Grep 4, Read 6, SubagentHandback 1; 47 of its calls name the main checkout only as the shell's starting folder, and 4 name it only by the shared fixtures folder, as its brief allows. 9587 bytes, sha256 2c7aa36cc39c329ae2ce628da74cc7bde13e15fd8698bd59d4554df22fff9f7f. This report is no gate verdict and takes no gate-log row. Its words are the tester's.*

---

STOP: step 4, suite 1 (admission-remediation). It ended at the attach wait twice: once as the warm-up, and again after step 6. By the brief that second end is a VOID of that suite, so I ran nothing further. The other 26 suites did not run. This needs the advisor before a second start.

Model: I observe myself running as Sonnet 5.5, with no override and no context handoff. Usage figures: none at hand.

**Why it stopped, and a premise that did not hold**
- The brief's step 6 says the build the first launch began goes on after the suite exits. On this checkout it did not.
- The `tauri dev` build ran only while the suite was alive (cargo.exe and rustc.exe were running at 07:05:14Z, and gone by 07:07:46Z). The suite's own exit took the build with it; I stopped nothing myself.
- No `D:/wt-targets/recov/debug/*.exe` exists. Each attempt got 300 s of compile, and the debug build is nowhere near done. Cargo's incremental state persists, so a third attempt may get further, but I cannot say how far.
- A debug build from scratch will likely need more than one 300 s window. The decision is the advisor's, for example whether a longer attach wait is allowed or whether the debug build may be made first.

**Series line**
STOP: step 4 suite 1 (admission-remediation) VOID: it ended twice at the attach wait, once as warm-up and once after step 6. Verbatim last line of its log: `admission-remediation: could not attach to or launch the app: attachOrLaunch: http://127.0.0.1:9223/json/version never came up within 300000ms -- see e2e/out/app.log`. Instruments: debug-session not run, residency-harness not run. Not in the series: conditions, conditions-baseline, colour-refill.

**The 27 suites**
1. admission-remediation (`npm run e2e:admission`): VOID. No step line in either log. Exit 1 both times.
2. attributes: not run (stop)
3. colour: not run (stop)
4. command-bar: not run (stop)
5. console: not run (stop)
6. debug-session (instrument): not run (stop)
7. export-view: not run (stop)
8. filter: not run (stop)
9. filter-panel: not run (stop)
10. layout: not run (stop)
11. open-fills-fit-view: not run (stop)
12. pan-anchor: not run (stop)
13. project: not run (stop)
14. publish: not run (stop)
15. recentre-crossing: not run (stop)
16. recording: not run (stop)
17. refusal-contract-baseline: not run (stop)
18. regression: not run (stop)
19. reopen: not run (stop)
20. residency-harness (instrument): not run (stop)
21. second-open: not run (stop)
22. selection: not run (stop)
23. source-changed: not run (stop)
24. source-watch-idle: not run (stop)
25. style: not run (stop)
26. table: not run (stop). Its oracle check was not reached, so I took no pre-`table` sha256.
27. recover (E-RECOVER): not run (stop). Its oracle check was not reached.

**Not in the series**
- `conditions` and `conditions-baseline`: this tree holds milestone 5's PR A only through d6c2daf6. They run on this branch once it holds f1a32558 or a later head of PR A (ADV-2026-11-30-25 item 5).
- `colour-refill`: this tree holds the older copy of `colour-refill.mjs` (ADV-2026-11-29-18 item 6, by ADV-2026-11-30-25 item 5).

**Step 1, before** (file: D:/wt-data/recov/rs-1201/rs-01-before.txt)
- HEAD was 2b18cdad1a41a6836a17be44982c51cfdb17447f and the porcelain was empty.
- df: C: 41107 MB free, D: 50064 MB free.
- No spatial-ide-shell.exe ran. The LISTENING count on 5180 and 9223 was 0.
- 29 fixture files listed, with names, sizes and sha256 in the file. 100k-happy-path.parquet (fd0c74ab…ddfb49) and filter-zoned.parquet (92ed800c…112e46) are among them.
- The newest three session logs were session-1796104592.log, session-1796104507.log and session-1796104414.log.
- D:/wt-targets/recov and e2e/out did not exist.
- The temp folder had 29 `spatial-` folders. Names and times are in the file. The newest was spatial-conditions-save-1795969851314 (2026-11-29 17:30).

**npm ci and builds** (all in own holds, all exit 0)
- npm ci in renderer/bundle-viewer: exit 0.
- npm ci in frontends/shell: exit 0.
- `npm --prefix renderer/bundle-viewer run build`: exit 0.
- `npm --prefix frontends/shell run build`: exit 0.
- `CARGO_TARGET_DIR=D:/wt-targets/recov npm --prefix frontends/shell run build:measure`: exit 0, 20m 18s. `Finished release profile [optimized] target(s) in 20m 18s`.
- viewer-asset-hashes.json, src/generated/NOTICE.txt and D:/wt-targets/recov/release/spatial-ide-shell.exe all exist.
- The exe is 73,263,616 bytes, dated 2026-12-01 07:43:34 +0100, which is 06:43:34Z.
- Logs: rs-02 to rs-06 files.

**Oracle for `table` and `recover`**
- I never reached either suite, so I did not read the two oracle lines.
- I took no pre-`table` or pre-`recover` sha256.
- The shared filter-zoned.parquet was 92ed800c…112e46 at step 1 and at step 9.

**Pause (step 8)**
- PAUSE was present when I first checked before suite 1. Its mtime was 06:42:43Z.
- I wrote ACK `admission-remediation 2026-12-01T06:44:03Z`.
- I ran the wait call. PAUSE was still there at 06:49:56Z and gone by 06:55:23Z.
- The wait call ended without a STILL, so I took it as FREE. I did not read its output file, because the brief bars reading task output files.
- I deleted ACK and made the process checks (no app, 0 LISTENING rows).
- PAUSE was absent at the later boundaries.

**Suite 1 attempts** (rs-08 = warm-up, rs-10 = second end)

Attempt 1 (warm-up):
- Started about 06:56Z, `CARGO_TARGET_DIR=D:/wt-targets/recov npm run e2e:admission`.
- df before: C: 41085, D: 47064. After: C: 41087, D: 44683.
- Exit 1.
- Log lines, verbatim with the profile masked:
  - `e2e: the launched app's store is <profile>\AppData\Local\Temp\spatial-textid-store-bWsnxi (kept)`
  - the DEP0190 DeprecationWarning lines
  - `admission-remediation: could not attach to or launch the app: attachOrLaunch: http://127.0.0.1:9223/json/version never came up within 300000ms -- see e2e/out/app.log`
- The store is made by the suite's own code (admission-remediation.mjs line 55, `mkdtempSync(... "spatial-textid-store-")`), not by me. No `SPATIAL_E2E_` or `LOCALAPPDATA` variable was set by my commands. My shell has LOCALAPPDATA at the user's own folder and no `SPATIAL_` variable.
- Step lines: none. No new session log. app.log 0 B, app.err.log absent.
- Hold line: `MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF shell=bash.exe:41884 also=bash.exe:84828 (commands started from now on inherit it; release when done)`, then `MACHINE_RELEASED project=SpatialIDE shell=bash.exe:41884 affinity=FF (cores 0-7)`.
- Step 7 stopped nothing: no cargo, rustc, app, cmd or node of mine was left.

Step 6 build wait:
- Script D:/wt-data/recov/rs-1201/rs-09-buildwait.ps1, 787 bytes, sha256 17f2dbb3932a670d0a2dbc5dc5b1705e380759df62643fb1b4061538a94b6512, parse check 0 errors.
- Run in one hold. Its whole log: `2026-12-01T07:02:23Z BUILD DONE`. It was DONE at once because the suite's exit had already taken the build with it.

Attempt 2 (rs-10), started about 07:02:30Z:
- df before: C: 41043 free at the check (post-run C: 41043, D: 44114).
- Exit 1.
- The log is identical in shape to attempt 1: store line `spatial-textid-store-2pCl5A (kept)`, the DEP0190 lines, and the same final `could not attach to or launch the app: attachOrLaunch: http://127.0.0.1:9223/json/version never came up within 300000ms -- see e2e/out/app.log`.
- At 07:05:14Z, cargo.exe (pids 63864, 35608) and rustc.exe (pid 20196) were running. By 07:07:46Z none were.
- No step line. No new session log.
- app.log 0 B and app.err.log absent, so there are no last-40 lines to give.
- After the run: no app, 0 LISTENING rows on 5180 and 9223, nothing for step 7 to stop.
- `D:/wt-targets/recov/debug/*.exe` does not exist.

**Processes stopped**: none.

**New session logs**: none in either attempt (session-name lists before and after are the same).

**Step 9**
- Fixtures: diff of the before and after name, size and sha256 lists shows no difference. The only diff lines were extra non-fixture lines of step 1's file that my sed range captured.
- HEAD 2b18cdad1a41a6836a17be44982c51cfdb17447f, porcelain empty.
- df: C: 41043 free, D: 44114 free.
- Temp folder `spatial-` listing: identical before and after, with no new folders. I removed nothing, because not every suite was green, and nothing was new.
- The suite's `spatial-textid-store-*` folders are not in the temp folder now.

**Four failure classes for this harness**
- Interface used: the suites' own `npm run` commands and the held machine script, as the product exposes them.
- Result claims: each points to a file in D:/wt-data/recov/rs-1201.
- Lines at this commit: describe this run's state only.
- Reaching the assertion: no suite got as far as a step, so no assertion was reached and there is nothing to claim.

**Departures from the brief**
- I numbered my files from rs-02 on a per-step basis, and the suite files are rs-08 and rs-10. rs-07-pre.sh, rs-07-post.sh and rs-07-wait.sh are my helper scripts. Step 7's copy of e2e/out files and session logs is done by rs-07-post.sh, which logs process stops. Its masks are applied in this report.
- I waited for holds with a bounded foreground check loop on the exit file, as the notices only come between calls. I started no watcher or Monitor.
- Two rs-07 helpers: rs-07-pre.sh checks PAUSE and df and records the session list, and rs-07-post.sh does step 7's checks, stops processes and copies files.

**Files** (D:/wt-data/recov/rs-1201)
- rs-01-before.txt and rs-11-after.txt (the step 9 state)
- rs-02 to rs-06 (npm ci and builds)
- rs-08-* (attempt 1)
- rs-09-buildwait.ps1, rs-09-buildwait.log (build wait)
- rs-10-* (attempt 2)
