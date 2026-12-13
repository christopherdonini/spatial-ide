# The reload keys, the off read and its four mutations at cec23ae5 (Amendment 22): the tester's report

*Filed by the custodian. The tester (Sonnet, by its agent definition) made the off read of Amendment 22 item 1 once at the head, then M-STAMP, M-CHORD, M-KE2 and M-OFF once each, M-OFF last with its second measure build (`governance/forms/frontends/RELOAD-ASKING-FIRST-OR-OFF-IN-THE-INSTALLED-BUILD-PREREGISTRATION.md`, Amendment 22; ADV-2026-12-13-15 item 1, `state/directives/2026-12-13-advisor-ruling-adv-2026-12-13-15-the-reload-keys-amendment-22-with-four-additions-fb-1-corrected-in-the-pending-amendment-3-the-numbers-list-confirmed.md`; ADV-2026-12-13-22 item 4). By the facts script its first call was at 2026-12-13T19:23:49.301Z and its last at 2026-12-13T19:29:06.699Z, on claude-sonnet-5-5 alone, its calls Read 2, Bash 36, SubagentHandback 1; the 18 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-13T19:30:05Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (8768 bytes, sha256 efcda57c5dfab02abef3361e29b144474dbddc020ba6e62e4410308088fa19fd). The custodian checked by script that its five run logs open with the head and end `rc=0` for the read at the head and `rc=1` for each mutation, that the second build's log ends `rc=0`, and that no exe is left at the release path. Nothing is changed.*

---

KEYS OFF READ AND MUTATIONS AT cec23ae5: R-0 green (O-1 p, O-2 p, O-3 p); M-STAMP as predicted; M-CHORD as predicted; M-KE2 as predicted; M-OFF as predicted; log folder as named yes; mutated exe removed yes

Model: I run as Sonnet 5.5, as my environment states. I opened no file to confirm it. There was no model override and no context handoff. No usage figures are at hand.

The four failure classes, as they apply to this harness:
1. The harness uses the product's own interface. The read launches the measure exe and attaches over CDP port 9223. It presses the chord with page.keyboard.press and reads the app's own session log. The measure exe carries the CDP port and the instrumented page. It is built --no-bundle and is not the installed build.
2. Every result claim points to a file in D:/wt-data/keys-offread-1213/t, listed below. There is no results table to fill for this piece.
3. Every line below describes what was measured at this commit, X = cec23ae57b273419b2700da8782b880a4a651f6e.
4. Every run reached its assertions. R-0 and M-OFF printed all three O-steps. M-STAMP's and M-CHORD's logs show the predicted failing step. In M-KE2 the assertion E1 failed and the rest of E-1's suite then ran.

AM22.md was read whole before the runs (9491 B, sha256 matches). It and the brief did not differ in any way I found.

REPORT PATH: state/consults/gates/2026-12-13-reload-asking-first-or-off-in-the-installed-build-off-read-and-mutations-at-cec23ae5-tester-report.md
I wrote no report file, per the standing rule. This message is the report.

STEP 1 (t-01-before.txt), all matched
- HEAD was X. The porcelain was empty. ls-remote showed X for the cut branch.
- df -m before: C: 43704 MB free, D: 223832 MB free.
- Measure exe: sha256 7cc98843218b1a903a3e45b630d128418959ff536db46c018644a81c697ea6a4, size 73256448 B, time 2026-12-13 19:00:51 (+0100).
- All four patches and AM22.md matched their stated sizes and sha256.
- Fixture sha256 fd0c74ab2d5df1e1df084802134d2a6678278e764ba180ea2ea5812f53ddfb49.
- D:/wt-data/port-1130/PAUSE did not exist before any launch, so no ACK was written and no wait was run.
- Before each launch no spatial-ide-shell process ran and nothing listened on 5180 or 9223 (t-NN-pre.txt, t-NN-post.txt).

THE LOG FOLDER
- The folder is <profile>/AppData/Local/dev.spatialide.shell/logs, listed by name. It held 2241 session logs at the start. Its newest before R-0 was session-1797188650.log.
- Each launch added exactly one new log. Each run's own log was the newest in the folder, so the folder was the one the app writes to.
- Newest names at each listing:
  - R-0: new session-1797189858.log
  - M-STAMP: new session-1797189878.log
  - M-CHORD: new session-1797189896.log
  - M-KE2: new session-1797189922.log
  - M-OFF: new session-1797190111.log
- I opened no file in the folder, copied none and removed none.

R-0 (t-03-r0.log)
- Command: `node e2e/webview-chrome-off.mjs --measure-build D:/wt-targets/keys/release/spatial-ide-shell.exe`, run in the shared hold from D:/wt/keys/frontends/shell with PREFIX and timeout 900.
- Start about 19:24 UTC. The post-listing is stamped 19:24:25 UTC. Exit 0.
- Step lines, verbatim:
  - `PASS  O-1-log-at-or-after-launch  ::  session-1797189858.log, stamp 1797189858 >= launch second 1797189857`
  - `PASS  O-2-webview-chrome-line  ::  one line at info: webview-chrome context_menus=off accelerator_keys=off`
  - `PASS  O-3-app-chord  ::  after Control+KeyK the focus is on {"tag":"INPUT","id":"","cls":"command-input","isInput":true}`

M-STAMP (t-04-mstamp.log)
- The patch applied and reverted cleanly. HEAD was X and the porcelain was empty after the revert.
- Same command as R-0. The post-listing is stamped 19:24:48 UTC. Exit 1, as predicted.
- Step lines, verbatim:
  - `FAIL  O-1-log-at-or-after-launch  ::  the newest log session-1797189878.log is stamped 1797189878, before the launch second 1797189878; it is not opened`
  - `PASS  O-3-app-chord  ::  after Control+KeyK the focus is on {"tag":"INPUT","id":"","cls":"command-input","isInput":true}`
  - `FAILED: O-1-log-at-or-after-launch`
- No O-2 line was printed after O-1 failed. The failure is on the run's own log, as AM22.md predicts.

M-CHORD (t-05-mchord.log)
- The patch applied and reverted cleanly. HEAD was X and the porcelain was empty after the revert.
- Same command. The post-listing is stamped 19:25:04 UTC. Exit 1, as predicted.
- Step lines, verbatim:
  - `PASS  O-1-log-at-or-after-launch  ::  session-1797189896.log, stamp 1797189896 >= launch second 1797189896`
  - `PASS  O-2-webview-chrome-line  ::  one line at info: webview-chrome context_menus=off accelerator_keys=off`
  - `FAIL  O-3-app-chord  ::  after Control+KeyK the focus is on {"tag":"MAIN","id":"region-map","cls":"region-map","isInput":false}; expected .command-input`
  - `FAILED: O-3-app-chord`
- The focus stayed on `#region-map`, as predicted. The failing line still names Control+KeyK although the patched script sent Control+KeyQ; that is the script's fixed message text.

M-KE2 (t-06-mke2.log, a development launch on 5180)
- Command: `node e2e/source-watch-idle.mjs`, with PREFIX and timeout 2400.
- Start about 19:25:05 UTC. The post-listing is stamped 19:25:43 UTC. Exit 1, as predicted.
- The failing step line, verbatim and whole:
  - `[E1-webview-chrome-line] FAIL: E1: the newest log session-1797189922.log is stamped 1797189922, before the suite's launch second 1797189914; it is not opened`
- Every other step passed: W1, W2, W3, W4, F0, F1, F2, F3 and fixture-integrity. The fixture sha256 was unchanged across the run, at fd0c74ab2d5df1e1df084802134d2a6678278e764ba180ea2ea5812f53ddfb49.
- The suite's own text says it launched the app and tore it down, with nothing left running.
- The patch applied and reverted cleanly. HEAD was X and the porcelain was empty after the revert.
- The suite's report was copied as t-06-out-source-watch-idle-1797189936996.json.

M-OFF (t-07-build-moff.log, t-08-moff.log)
- df -m /d before the build showed 223826 MB free, well over the 30,720 MB floor.
- The second measure build ran `npm run build:measure` in a 60-minute hold. It started 19:25:58 UTC and finished 19:28:16 UTC, about 2 min 18 s. The cargo line was `Finished release profile [optimized] target(s) in 1m 53s`. Exit 0.
- Mutated exe: size 73256448 B, sha256 0a2ffeb53d7d1db3f129560bc6ee5dff54bb139ae149df036aa3e96be3536f38, time 20:28:14 (+0100).
- The read ran with the same command. The post-listing is stamped 19:28:39 UTC. Exit 1, as predicted.
- Step lines, verbatim:
  - `PASS  O-1-log-at-or-after-launch  ::  session-1797190111.log, stamp 1797190111 >= launch second 1797190111`
  - `FAIL  O-2-webview-chrome-line  ::  the line reads "webview-chrome context_menus=on accelerator_keys=on", expected "webview-chrome context_menus=off accelerator_keys=off"`
  - `PASS  O-3-app-chord  ::  after Control+KeyK the focus is on {"tag":"INPUT","id":"","cls":"command-input","isInput":true}`
  - `FAILED: O-2-webview-chrome-line`
- O-3 passes with both settings on, so O-3 cannot tell the settings apart.
- The patch was reverted. I then ran `rm -f` on the release exe, which returned rc=0. A listing afterwards confirms the file no longer exists. No mutated build is kept.

STEP 9 (after all)
- HEAD is X and the porcelain is empty.
- df -m after: C: 43698 MB free, D: 223825 MB free.
- The fixture sha256 is fd0c74ab2d5df1e1df084802134d2a6678278e764ba180ea2ea5812f53ddfb49, unchanged.
- The release exe does not exist. The measure exe from the series (7cc98843...) was removed along with the mutated one, because both sat at the same path. The brief's rm step names that path, so the series' exe is gone as well.

PROCESSES STOPPED
- None. The post-listing in every t-NN-post.txt showed no spatial-ide-shell process and nothing on 5180 or 9223. No taskkill was run.

FILES READ
- AM22.md.
- My own t files.
- The app's e2e/out/measure-app.log, from which I read the first 20 lines. It is a launch-written file in e2e/out, not in the session-log folder. I copied it as t-03-out-measure-app.log. It lists session logs by path only, from all five launches plus two earlier ones from the series.
- The suite report JSON, copied but not read.

DEPARTURES
- The fixture sha256 prints with a leading backslash because of how I quoted its path in the shell. The hash itself is identical to the one in step 1.
- The e2e/out copies are fewer than the brief's "files that the launch wrote". The read script wrote no out file of its own. M-KE2 wrote the report JSON and refreshed the scratch parquet and tauri.e2e.conf.json, and I copied only the JSON.
- The M-KE2 launch regenerated e2e/out/tauri.e2e.conf.json and the scratch parquet. The porcelain stayed empty, so I take them to be untracked or ignored.

No call was refused.
