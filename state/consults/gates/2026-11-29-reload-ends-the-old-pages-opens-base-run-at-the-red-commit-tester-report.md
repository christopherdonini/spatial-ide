*Filed by the custodian: the hand-back of the tester of B's base run, `project.mjs` at the red commit f73dfed342bb504949c3d8172c3339bef1ae8b46 (the form's §6 and Amendment 4 item 4; ADV-2026-11-26-24 item 2), at port 5180. The tester (claude-sonnet-5-5) was dispatched at 2026-11-29T12:47:08Z (date -u). By the facts script its records run from 2026-11-29T12:47:01.061Z to 2026-11-29T12:57:19.069Z, every one on claude-sonnet-5-5; it made 40 Bash, 4 Read, 2 Grep, 2 Write and its hand-back. 20 of its records show the main checkout only as their working folder, and 6 name one file there, the suite's fixture, which the brief let it list and hash. Its hand-back is below as received, with the harness indent removed: 7526 bytes, sha256 2e9f0e0ad62b652980ecd1b7b7413268c7860db68b403c0380e17b2c0a2fbaf4. Its words and its verdict are the tester's; the custodian's check of its logs is in the form's Amendment 11.*

---

RED AS PREDICTED
E-1 line (verbatim, from D:/wt/reload-logs/br-08-project.log): `[E-1] FAIL (7397ms): E-1: the reopen of the fourth folder after the reload answered "skp.project_open_elsewhere", expected "admitted"`

Model: I ran as Sonnet 5.5. There was no model override and no context handoff.

Four failure classes for this harness:
- Interface: the harness is the product's own e2e suite, `project.mjs`. It launches the app with `npx tauri dev` and drives it over CDP on 9223.
- Result claims: each claim points to a log in D:/wt/reload-logs, listed under "Files" below.
- Operator-facing lines: the lines I quote are the suite's own, from this run at f73dfed3.
- Assertion reached: E-1 reached its assertion. The reload happened and the reopen answered, so this was not a setup failure.

**Before (br-01-before.txt)**
- HEAD was 5ce0525aa0c5a1bb5e3c240aadf4456764e9c645 and the porcelain was empty.
- df -m: C: 41723 MB free, D: 26983 MB free.
- No spatial-ide-shell.exe was running. Nothing was listening on 5180 or 9223.
- The fixture is 409872 bytes with sha256 92ed800ccbcc335e9078406bc0893d5b3c375b404e7e96b36ed43c4515112e46.
- e2e/out did not exist.
- The newest three session logs were session-1795862410.log, session-1795715245.log and session-1795714984.log.
- After the detach, HEAD was f73dfed342bb504949c3d8172c3339bef1ae8b46.

**Builds**
- `npm --prefix renderer/bundle-viewer run build`: exit 0 (br-02-build-viewer.log).
- `npm --prefix frontends/shell run build`: exit 0 (br-03-build-shell.log).
- Both viewer-asset-hashes.json and src/generated/NOTICE.txt exist. The porcelain was still empty.

**Suite run 1 (br-04-project.log): warm-up, not the base run**
- Exit code 1. It ended at the attach wait: `project: could not attach to or launch the app: attachOrLaunch: http://127.0.0.1:9223/json/version never came up within 300000ms -- see e2e/out/app.log`.
- It printed no step lines. It printed the fixture sha256 92ed800c…12e46.
- Two cargo.exe processes were running afterwards. I checked the command lines: nothing with `wt\reload` or `reload-target` belonged to the suite. Those cargo processes are not from this suite run, so I left them alone.
- I did not see the hold and release lines for the suite runs. They went to the background task's output file, which I was told not to read.
- br-05-out-app.log and br-05-out-tauri.e2e.conf.json are the copies of its output. app.log was 0 bytes and there was no app.err.log.

**Warm start (br-06-warm.ps1)**
- The script is 3914 bytes, sha256 4612a00863e4a1dfee7954cfca57b38b910d1053424dd06b43f81a3278260f34, and the parse check gave 0 errors.
- Its log (br-06-warm.log) in full:
```
2026-11-29T12:54:45.194Z start: LOCALAPPDATA=D:\wt\reload-logs\br-06-warm-localappdata CARGO_TARGET_DIR=D:/wt/reload-target
2026-11-29T12:54:45.261Z cmd.exe started pid=57636
2026-11-29T12:55:18.326Z window found after 33.0 s, pid=53760
2026-11-29T12:55:18.330Z waiting 10 s
2026-11-29T12:55:28.369Z WindowPattern.Close called
2026-11-29T12:55:30.275Z cmd.exe exited=True
2026-11-29T12:55:35.542Z spatial-ide-shell running: False
2026-11-29T12:55:35.573Z listeners on 5180/9223: 0
2026-11-29T12:55:35.580Z WARM PASS
```
- It ended WARM PASS; its rc file reads warm-rc=0. It left only TIME_WAIT sockets on 5180.
- Departure: I set the warm start's launch details myself. It runs `cmd.exe /c "npx tauri dev --config e2e/out/tauri.e2e.conf.json"` in D:\wt\reload\frontends\shell, with stdout and stderr redirected to br-06-warm-tauri.out.log and br-06-warm-tauri.err.log.
- The warm start wrote a new session log, session-1795956919.log (3 lines), copied to br-07. It has no warn or error lines. The e2e/out folder did not change.
- df after the warm start: C: 41778 MB free, D: 26294 MB free.

**Suite run 2 (br-08-project.log): the base run**
- Exit code 1. df after: C: 41769 MB free, D: 26294 MB free.
- Fixture sha256 printed before the run and after it (unchanged): 92ed800ccbcc335e9078406bc0893d5b3c375b404e7e96b36ed43c4515112e46. I also checked it from the main checkout afterwards and it matches.
- Every step line, masked and cut to the key text:
```
[OPEN] PASS (5592ms): admitted; the Save control and the first pixels are there
[CLAUSES] PASS (7565ms): three clauses, the second off; ... their 4 record_step rows reached ok
[STYLE] PASS (3560ms): opacity 0.37 and colour #112233 committed; their record_step rows reached ok
[POSE] PASS (3273ms): camera set to centre (2600900.3333333335, 1200900.2857142857), zoom -0.8571428571428572
[SAVE] PASS (37ms): answered "asked"; the folder holds project.spatial alone (2497 characters); spatial://project/d9079dcb349f29b234c102916413f7c0
[READBACK-FILTER] PASS (0ms): the file holds the three clauses in order, the second off, and the filter ("zone" = 'residential') AND ("zone" IS NOT NULL)
[READBACK-STYLE] PASS (0ms): the file's style holds the fill colour #112233 and the applied opacity 0.37
[READBACK-VIEW] PASS (0ms): the file's view holds the pose's patterns: centre 4143d7e22aaaaaab, 4132530449249249, zoom bfeb6db6db6db6dc
[SECOND-SAVE] PASS (50ms): answered "not-asked"; the second folder stays empty; the first folder's project.spatial still reads back
[INSIDE-OPEN] PASS (6254ms): the copy under "parcels.parquet" in the third folder was admitted
[INSIDE-SAVE] PASS (28ms): answered "asked"; the third folder holds project.spatial and the copy; spatial://project/a51acbd91cb339772ba2e7a72278097a
[NOTICE-S18] PASS (13ms): the save notices hold S18's text once; the dataset entry's locators read machine-recorded
[E-1] FAIL (7397ms): E-1: the reopen of the fourth folder after the reload answered "skp.project_open_elsewhere", expected "admitted"
```
- The hold and release lines for this run were not seen, for the same reason as above.
- Departure: I wrote a small rc file with `echo` after each suite's release line (br-04-rc.txt, br-08-rc.txt). It sits in the same Bash call as the hold and was not part of the brief's shape.

**app.log, app.err.log and session logs**
- app.log is 0 bytes, so there are no lines from the reload to the end. There is no app.err.log.
- The base run wrote session-1795956959.log, 559 lines, copied to br-09-session-session-1795956959.log. It has no ` warn ` or ` error ` lines.
- The reload evidence is in that session log. Its last lines are `…origin-self-check ok pinned=http://localhost:5180`, `…policy recovery policy: none -- fail visibly and terminate the canvas with a surfaced error`, a producer-pool-poll line, and then `1795956995542 reopen-refused skp.project_open_elsewhere: spatial://project/6118a37c399cadaf36428e271d2bcd22 is already open`.
- The console ledger copy is br-09-out-project-console-ledger-1795956995548.json.

**Step 8**
- No spatial-ide-shell.exe is running. Nothing is listening on 5180 or 9223; only TIME_WAIT sockets remain.
- Nothing with `wt\reload` in its command line was left (I excluded my own bash and powershell shells).
- I put the worktree back on cut/reload-ends-the-old-pages-opens. HEAD is 5ce0525aa0c5a1bb5e3c240aadf4456764e9c645 and the porcelain is empty.
- df after: C: 41768 MB free, D: 26318 MB free.

**Departures and stops**
- No stops. The only departures are the ones noted above.
- I ran the suite twice, as the brief's warm-up path says, so only run 2 is the base run. I started no other app launches.

**Files**
- Everything is in D:/wt/reload-logs, named br-01 to br-09.
- The base-run log is br-08-project.log. The before state is br-01-before.txt. The warm start is br-06-warm.ps1 and br-06-warm.log.
