# e2e-launched-app-webview-data-folder: the deciding run of debug-session at 211ca157, the tester (A attached, B attached, C not)

*The tester's report on the deciding run that ADV-2026-12-04-09 item 3 asked for (`state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-09-the-webview-series-stop-stands-a-finding-one-deciding-run-of-debug-session-the-filing-and-the-filter-panel-build-go-ahead.md`; the form `governance/forms/frontends/E2E-LAUNCHED-APP-WEBVIEW-DATA-FOLDER-PREREGISTRATION.md`; the series before it, `state/consults/2026-12-04-e2e-launched-app-webview-data-folder-port-series-at-211ca157-tester-report.md`), the standard tester on claude-sonnet-5-5 by the facts script, filed by the custodian from its hand-back message: the custodian's copy, saved by Write from the message with the harness's two-space indent removed (16554 bytes, sha256 f70a8730b710b89f1813f626f884ac14a1f80657fb73553112c1408f08bae918); the tester wrote no record. Masked by the custodian at filing, and nothing else changed: the temp folder in the three store paths written <temp> (3 replacements), and the OS user's short name in its masking note written <user> (1). It was dispatched as logged at 2026-12-04T03:46:14Z, and its message was received before 2026-12-04T03:57:56Z (date -u, the hold note). By the facts script, its records run from 2026-12-04T03:46:09.223Z to 2026-12-04T03:56:50.161Z, 28 on claude-sonnet-5-5; its calls: Bash 22, TaskStop 2, Read 2, SubagentHandback 1; 11 Bash calls had the main checkout as their working folder, the harness's default for an agent, 2 named it in their input, each the shared fixtures folder that its brief allows it to list and hash, and its hand-back names a fixture there. The outcome went to the advisor by the custodian's message logged at 2026-12-04T03:58:11Z, before this filing, and ADV-2026-12-04-10 (`state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-10-the-webview-node-ends-unmerged-the-outcome-by-one-run-a-a-finding-of-its-own-the-closing-records-the-investigation-node-open-at-s4.md`) rules on it. A grep the tester started stayed alive after its run; the custodian stopped it by its process id, as logged at 2026-12-04T04:01:33Z. Facts only; nothing in it is a ruling.*

---

DECIDE: A attached (by the brief's definition; the suite then ended in a harness failure, exit 1), B attached (exit 0), C no page (exit 1; the suite's last line is "never came up", see below, not the series' "no page" line)
FOLDERS: e2e/out holds webview (192 files, 13060761 B; this is the original folder as the measure app and the stopped run left it, plus launch C's additions), webview-dev-1204 (399 files, 40085866 B; the folder B left), plus app.log (0 B), debug-session-1796356213645.json (156084 B), measure-app.log, open-fills-fit-view-efl-1796354603889.png, tauri.e2e.conf.json, tauri.measure.conf.json. webview-void-1204 no longer exists (moved back to webview). Nothing removed.

I name no cause and no outcome of ADV-2026-12-04-09 item 4.

Model: Sonnet 5.5 (claude-sonnet-5-5), no override, no context handoff. Usage figures: none at hand.

Four failure classes for this harness:
- Interface: the launches are the product's own `npm run e2e:debug` suite, run unmodified.
- Claims point to files: every result below is in the p-NN files under D:/wt-data/webview/port (listed per launch).
- Lines describe this commit: head 211ca157 throughout (before and after).
- Reaches its assertion: the assertion is the suite's own attach and its last line, recorded per launch. Launch A attached but then failed at a later step (harness failure), so A is not a clean run of the suite.

## Before (p-09-before.txt, outside the hold)
- HEAD 211ca1576c2dfc4733a8f65294b0beea34f07c82, branch cut/e2e-launched-app-webview-data-folder, porcelain empty.
- df -m: C: 47475 MB available (floor 40960), D: 51008 MB available (floor 30720).
- LISTEN 5180=0 9223=0; HOLDERS count=0; APP none; PAUSE absent.
- Fixtures: 27 files, listed with sizes and sha256 in p-09-fixtures-before.txt. Examples: 100k-happy-path.parquet 29933646 B, sha256 fd0c74ab…ddfb49; slow-filter-scan.parquet 766186557 B.
- e2e/out: app.log 0 B; measure-app.log 277 B; open-fills-fit-view-efl-1796354603889.png 107990 B; tauri.e2e.conf.json 305 B; tauri.measure.conf.json 275 B; webview files=191 bytes=11749119.
- Newest 3 session logs: session-1796354737.log, session-1796354604.log, session-1796339011.log.
- Temp `spatial-` folders: 91 listed in p-09-before.txt (names and times). The two newest were spatial-store-T4jKRU (2026-12-04 04:23:55 +0100) and spatial-store-UWhCG8 (04:23:23), both from the series.

## The driver
Path D:/wt-data/webview/port/p-10-driver.sh, 3011 B, sha256 7aff089c6d1e7c804fbf4965b0da8b5067b37462b3e35e4fb166b99799057d50. It sources p-08-lib.sh (helpers: listen, holders via p-08-holders.ps1, app, dirstat, checks, clean_ok). p-08-stop.ps1 is a copy of the series' p-00-stop.ps1 that logs name and pid only. I read the driver back whole before running it. Text verbatim:
```
#!/bin/bash
# deciding run driver: ADV-2026-12-04-09 item 3. Launches of debug-session A, B, C; removes nothing.
source D:/wt-data/webview/port/p-08-lib.sh
BEFORE=$P/p-09-before.txt
SH=D:/wt/webview/frontends/shell
LOOP=
trap '[ -n "$LOOP" ] && kill $LOOP 2>/dev/null' EXIT
echo "driver start $(date -u +%FT%TZ)"
echo "env SPATIAL_E2E_/WEBVIEW2_/LOCALAPPDATA overrides in this shell: $(env | grep -c -E '^(SPATIAL_E2E_|WEBVIEW2_)')"
stop_app() { powershell.exe -NoProfile -ExecutionPolicy Bypass -File $P/p-08-stop.ps1 | tr -d '\r'; }
mvl() { echo "-- mv $1 -> $2"; echo "before:"; outlist | grep -E '^webview'; mv "$E/$1" "$E/$2" || { echo "MV FAILED"; exit 3; }; echo "after:"; outlist | grep -E '^webview'; }
gate() { echo "== checks before launch $1 ($(date -u +%T))"; if ! clean_ok; then echo "NOT CLEAN: no further launch, nothing more moved"; echo "driver end $(date -u +%FT%TZ)"; exit 2; fi; }
launch() { # $1 = A|B|C  $2 = NN
  local N=$2 LOG=$P/p-$2-$1.log LST=$P/p-$2-listen.txt AFT=$P/p-$2-after.txt S EN RC
  : > $LST
  S=$(date -u +%FT%TZ); echo "== launch $1 start $S"
  ( while true; do echo "$(date -u +%T) $(listen)" >> $LST; sleep 30; done ) & LOOP=$!
  cd $SH && CARGO_TARGET_DIR=D:/wt-targets/webview-target timeout 1200 npm run e2e:debug > $LOG 2>&1; RC=$?
  EN=$(date -u +%FT%TZ); kill $LOOP 2>/dev/null; LOOP=
  echo "launch $1 end $EN exit $RC"
  local SESS; SESS=$(find "$L/logs" -maxdepth 1 -name 'session-*.log' -newer $BEFORE -printf '%T@ %f\n' 2>/dev/null | sort -n | tail -1 | cut -d' ' -f2)
  {
    echo "launch $1 exit=$RC start=$S end=$EN"
    echo "== store lines"; grep "^e2e: the launched app's store is" $LOG | sed "s#$USERNAME#<user>#g"
    echo "== last line"; tail -n 1 $LOG | sed "s#$USERNAME#<user>#g"
    echo "== app.log bytes"; [ -f $E/app.log ] && stat -c %s $E/app.log || echo absent
    echo "== folder in use"; dirstat $E/webview
    echo "== LISTEN/HOLDERS/APP"; listen; holders; app
    echo "== newest new session log"; if [ -n "$SESS" ]; then echo "$SESS lines=$(wc -l < "$L/logs/$SESS")"; else echo none; fi
  } > $AFT 2>&1
  [ -f $E/app.log ] && cp -n $E/app.log $P/p-$N-app.log
  [ -n "$SESS" ] && cp -n "$L/logs/$SESS" $P/p-$N-session-$SESS
  ATT=yes
  grep -q '^debug-session: could not attach to or launch the app' $LOG && ATT=no
  [ $RC -eq 124 ] && ATT=bound
  echo "launch $1 attached=$ATT exit=$RC"
}
finish() { echo "== stop after launch $1"; stop_app; echo "-- wait 10 s"; sleep 10; }

gate A
mvl webview webview-void-1204
launch A 11; AA=$ATT
finish A
if [ $AA != yes ]; then echo "A did not attach ($AA): B and C not run"; echo "== final checks"; checks; echo "driver end $(date -u +%FT%TZ)"; exit 0; fi
gate B
launch B 12; AB=$ATT
finish B
if [ $AB != yes ]; then echo "B did not attach ($AB): C not run"; echo "== final checks"; checks; echo "driver end $(date -u +%FT%TZ)"; exit 0; fi
gate C
mvl webview webview-dev-1204
mvl webview-void-1204 webview
launch C 13
finish C
echo "== final checks"; checks
echo "driver end $(date -u +%FT%TZ)"
```
Note: the driver's own env check printed 0 SPATIAL_E2E_ or WEBVIEW2_ variables set in its shell. The suite itself sets the webview folder, and its store line records it.

## The hold
Start 2026-12-04T03:49:21Z, end 2026-12-04T03:55:44Z (my date -u lines, which wrap the whole call, so the hold's wait is inside them). The hold did not queue; the driver started at 03:49:22Z. Driver start and end: 03:49:22Z to 03:55:42Z. Exit code of the call 0 (the driver ran to its end, exit 0). Full driver output: p-10-driver.out.

## Launch A (p-11-*)
- Before-launch checks (03:49:22): LISTEN 5180=0 9223=0, HOLDERS count=0, APP none, PAUSE absent.
- Move: webview -> webview-void-1204. Before: webview files=191 bytes=11749119. After: webview-void-1204 files=191 bytes=11749119; no webview folder.
- Start 03:49:24Z, end 03:49:42Z (18 s), exit 1. By the driver's definition: attached.
- Log p-11-A.log, verbatim, masked, whole:
```
> spatial-ide-shell@0.1.0 e2e:debug
> node e2e/debug-session.mjs

e2e: the launched app's store is <temp>\spatial-store-Hw76Qi (fresh), its webview folder is D:\wt\webview\frontends\shell\e2e\out\webview
(node:17568) [DEP0190] DeprecationWarning: Passing args to a child process with shell option true can lead to security vulnerabilities, as the arguments are not escaped, only concatenated.
(Use `node --trace-deprecation ...` to show where the warning was created)
debug-session: harness failure: Error: window.__SPATIAL_E2E__.openPath never appeared. Either this is not a dev build (the E2E hooks are gated on import.meta.env.DEV and compiled out of production -- run via `npm run tauri dev`/`vite dev`, not a built bundle), or AdmissionPanel never mounted.
    at main (file:///D:/wt/webview/frontends/shell/e2e/debug-session.mjs:101:13)
    at async file:///D:/wt/webview/frontends/shell/e2e/debug-session.mjs:219:1
This run launched the app; it stays RUNNING on CDP port 9223 for further interactive use.
```
- Listen file p-11-listen.txt whole (one sample, the launch was shorter than 30 s): `03:49:24 LISTEN 5180=0 9223=0`
- After file p-11-after.txt whole: launch A exit=1; store line as in the log above (spatial-store-Hw76Qi, fresh); last line "This run launched the app; it stays RUNNING on CDP port 9223 for further interactive use."; app.log 0 B; folder in use webview files=169 bytes=6005859; LISTEN 5180=0 9223=1; HOLDERS count=6 pids=32424,80824,33276,56584,34072,38044; APP running; newest new session log session-1796356171.log lines=2.
- Copies: p-11-app.log (0 B), p-11-session-session-1796356171.log (2 lines).
- Stopped after A: spatial-ide-shell.exe 61052; msedgewebview2.exe 32424, 80824, 33276, 56584, 34072, 38044 (7 in all).

## Launch B (p-12-*)
- Before-launch checks after a 10 s wait (03:49:54): LISTEN 5180=0 9223=0, HOLDERS count=0, APP none, PAUSE absent. No move.
- Start 03:49:55Z, end 03:50:13Z (18 s), exit 0. Attached.
- Log p-12-B.log, verbatim, masked, whole:
```
> spatial-ide-shell@0.1.0 e2e:debug
> node e2e/debug-session.mjs

e2e: the launched app's store is <temp>\spatial-store-uwAUVw (fresh), its webview folder is D:\wt\webview\frontends\shell\e2e\out\webview
(node:8964) [DEP0190] DeprecationWarning: Passing args to a child process with shell option true can lead to security vulnerabilities, as the arguments are not escaped, only concatenated.
(Use `node --trace-deprecation ...` to show where the warning was created)
Admitting fixture: C:\dev\spatial-ide\target\fixtures\manual-walkthrough\100k-happy-path.parquet
Admission outcome: {"kind":"admitted"}
Render-trace settle: settled at 326 entries

== render-trace subtag counts ==
  describe.extent: 1
  viewport_query: 43
  batch: 64
  layers: 41
  view-state: 1
  pre-offset: 0
  post-offset: 0

Last layers line:     [render-trace] layers {layerCount: 49, totalPositions: 573544}
Last view-state line: [render-trace] view-state {targetX: 0, targetY: 0, zoom: -3.692532927362801, originX: 2603460.114163697, originY: 1200019.902370003}

Pixel non-background fraction (overall): 26.83%
Pixel non-background fraction (3x3 grid, row-major top-to-bottom):
  [0.0%, 0.0%, 0.0%]
  [21.2%, 30.0%, 30.1%]
  [41.8%, 59.0%, 59.3%]

Errors observed: 2
  [console] Failed to load resource: the server responded with a status of 404 (Not Found)
  [console] WebSocket connection to 'ws://localhost:5180/' failed: Error in connection establishment: net::ERR_CONNECTION_REFUSED

Full report: D:\wt\webview\frontends\shell\e2e\out\debug-session-1796356213645.json
This run launched the app; it stays RUNNING on CDP port 9223 for further interactive use.
```
- Listen file p-12-listen.txt whole: `03:49:55 LISTEN 5180=0 9223=0`
- After file p-12-after.txt whole: launch B exit=0; store line (spatial-store-uwAUVw, fresh); last line "This run launched the app; it stays RUNNING on CDP port 9223 for further interactive use."; app.log 0 B; folder in use webview files=400 bytes=40059678; LISTEN 5180=0 9223=1; HOLDERS count=6 pids=30512,52692,63448,54092,63252,10000; APP running; newest new session log session-1796356203.log lines=56.
- Copies: p-12-app.log (0 B), p-12-session-session-1796356203.log (56 lines). The report JSON is e2e/out/debug-session-1796356213645.json.
- Stopped after B: spatial-ide-shell.exe 15820; msedgewebview2.exe 30512, 52692, 63448, 54092, 63252, 10000 (7 in all).

## Launch C (p-13-*)
- Before-launch checks after a 10 s wait (03:50:26): LISTEN 5180=0 9223=0, HOLDERS count=0, APP none, PAUSE absent.
- Moves: (1) webview -> webview-dev-1204. Before: webview files=399 bytes=40085866, webview-void-1204 files=191 bytes=11749119. After: webview-dev-1204 files=399 bytes=40085866, webview-void-1204 files=191 bytes=11749119; no webview. (2) webview-void-1204 -> webview. Before: as the previous "after". After: webview files=191 bytes=11749119, webview-dev-1204 files=399 bytes=40085866.
- Start 03:50:28Z, end 03:55:29Z (5 min 1 s), exit 1. Not at the 20-minute bound. By the driver's definition: attached=no (the log holds the "could not attach to or launch the app" line).
- Log p-13-C.log, verbatim, masked, whole:
```
> spatial-ide-shell@0.1.0 e2e:debug
> node e2e/debug-session.mjs

e2e: the launched app's store is <temp>\spatial-store-A0tL97 (fresh), its webview folder is D:\wt\webview\frontends\shell\e2e\out\webview
(node:56936) [DEP0190] DeprecationWarning: Passing args to a child process with shell option true can lead to security vulnerabilities, as the arguments are not escaped, only concatenated.
(Use `node --trace-deprecation ...` to show where the warning was created)
debug-session: could not attach to or launch the app: attachOrLaunch: http://127.0.0.1:9223/json/version never came up within 300000ms -- see e2e/out/app.log
```
- Listen file p-13-listen.txt whole: eleven samples, every one `LISTEN 5180=0 9223=0` (03:50:28, 03:50:58, 03:51:28, 03:51:58, 03:52:29, 03:52:59, 03:53:29, 03:53:59, 03:54:29, 03:54:59; that is ten rows, no 11th).
- After file p-13-after.txt whole: launch C exit=1 start=2026-12-04T03:50:28Z end=2026-12-04T03:55:29Z; store line (spatial-store-A0tL97, fresh); last line as the log's last line above; app.log 0 B; folder in use webview files=192 bytes=13060761; LISTEN 5180=0 9223=0; HOLDERS count=0 pids=; APP none; newest new session log session-1796356235.log lines=0.
- Copies: p-13-app.log (0 B), p-13-session-session-1796356235.log (0 lines).
- Stopped after C: nothing (STOPPED total=0). After the 10 s wait: LISTEN 0/0, HOLDERS 0, APP none, PAUSE absent.

Two points the advisor may want that are plain facts, not causes:
- C's last line differs from the series' suite line. C's is "attachOrLaunch: http://127.0.0.1:9223/json/version never came up within 300000ms -- see e2e/out/app.log". The series' was "findAppPage: no page with URL starting with "http://localhost:5180" appeared within 60s. Pages seen: (none)". In C, 9223 never listened in any sample and no app or holder was running afterwards. app.log was 0 B in every launch.
- In A the app launched, CDP came up (9223 listening after) and the suite failed at its own step "window.__SPATIAL_E2E__.openPath never appeared" at the 5180-less state (5180=0 after A and B). B, on the folder A left, ran the whole suite and exit 0 (it logged a refused WebSocket to ws://localhost:5180 and a 404 as observed errors).

## After (p-14-after.txt, outside the hold)
- LISTEN 5180=0 9223=0; HOLDERS count=0; APP none; PAUSE absent.
- e2e/out: app.log 0 B; debug-session-1796356213645.json 156084 B; measure-app.log 277 B; open-fills-fit-view-efl-1796354603889.png 107990 B; tauri.e2e.conf.json 305 B; tauri.measure.conf.json 275 B; webview files=192 bytes=13060761; webview-dev-1204 files=399 bytes=40085866.
- Fixtures: same 27 names, sizes and sha256 before and after; `diff` of the two sorted lists is empty (p-09-fixtures-before.txt, p-14-fixtures-after.txt).
- HEAD 211ca1576c2dfc4733a8f65294b0beea34f07c82, porcelain empty. df -m: C: 47472 MB available, D: 50726 MB available.
- Temp `spatial-` folders: 91 now (p-14-temp-after.txt). New `spatial-store-` folders from this run: Hw76Qi, uwAUVw, A0tL97 (plus the series' T4jKRU and UWhCG8). None removed.

## Departures and stops
- The hold call carried extra bookkeeping after the command (writing hold start and end times, and the exit code into p-10-hold-start.txt, p-10-hold-end.txt, p-10-rc.txt). The command, cd, and release were as the shape requires. The first line of the call ran `date -u` before the hold line.
- My first helper command had a typo (`grep -n webview-target $SH` with an unset variable), which read stdin and hung; the harness moved it to the background and I killed any stray grep. It touched no file and started no app.
- The stray echo `waiting-note` call was a no-op.
- The driver's "attached" definition is the brief's, so A counts as attached although it ended in a suite harness failure (exit 1). Both facts are recorded above.
- No stop condition fired. No PAUSE, no listener, no holder or app before any launch. No Guardian refusal. No hold exit 96 to 99. No bound reached.
- The report file is not written by me.

Masking checked by grep on my own p-14-after.txt for the OS user name: no hit. The store paths above use the 8.3 form (<user>) printed by the suite, which is not the profile name as such; the `<user>` mask was applied by sed on the files that print the profile path.

Files: D:/wt-data/webview/port/p-09-before.txt, p-10-driver.sh, p-10-driver.out, p-10-hold-start.txt, p-10-hold-end.txt, p-10-rc.txt, p-11-* (A), p-12-* (B), p-13-* (C), p-14-after.txt, p-14-fixtures-after.txt, p-14-temp-after.txt.

REPORT PATH: state/consults/2026-12-04-e2e-launched-app-webview-data-folder-deciding-run-at-211ca157-tester-report.md
