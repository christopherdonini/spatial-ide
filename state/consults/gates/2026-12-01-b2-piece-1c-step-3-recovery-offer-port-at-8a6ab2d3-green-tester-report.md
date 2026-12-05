# b2-piece-1c-step-3-recovery-offer: the tester's report of the port's second attempt at 8a6ab2d3, green (ADV-2026-12-01-19 item 4; ADV-2026-12-01-20; Amendment 67)

*Filed by the custodian from the tester's final message, below the rule, with the two-space indent the harness adds removed. Nothing is changed. The tester (claude-sonnet-5-5) was dispatched as logged at 2026-12-01T15:52:59Z, and its message was received before 2026-12-01T16:08:53Z (date -u, the hold note). By the facts script, its records run from 2026-12-01T15:52:42Z to 2026-12-01T16:08:42Z, 78 on claude-sonnet-5-5; its calls: Bash 76, SubagentHandback 1; 46 of its calls name the main checkout: 38 only as the shell's starting folder, and 8 in a command by the shared fixtures' folder the brief allows (`target/fixtures/manual-walkthrough` under it), and by no other path there. 9912 bytes, sha256 a4e714bc2cf1f341afaa1d1440a5c8aec0b8b060ba2558db40aa75b13d3c2408. Its words are the tester's.*

*The custodian's check, on the run's own files in `D:/wt-data/recov/port2-1201`: the exit codes in the rc files are 0 for the build, 0 for `recover`, 1 for the mutation run and 0 for each of the four suites. `recover`'s log holds three step lines, RUN-1, RECOVER and DISCARD, each PASS. The mutation run's log holds RUN-1 PASS and RECOVER FAIL with the line that begins `the recovered workspace is not the filter and fill colour of the killed run`. The four suites' logs hold no FAIL step line, and 2, 13, 11 and 14 PASS step lines. The Discard run's session log holds one `recovery-` line, at its line 5, `info recovery-discarded kind=unsaved`, and the two earlier logs of that run hold none. `D:/wt/recov` is at 8a6ab2d355acccc4eec32f17adf024d7b7667918 with an empty porcelain. The temp folder's `spatial-recover-` folders are `spatial-recover-1btsO7` and `spatial-recover-b7wk48`, the mutation run's store.*

---

RECOVERY PORT: recover green (RUN-1, RECOVER, DISCARD); mutation red at RECOVER's read-back; second-open, project, reopen, admission-remediation green

Model: Sonnet 5.5 (claude-sonnet-5-5), no override, no handoff. No usage figures at hand.
Four failure classes for this harness:
- Interface: I used the suites' own e2e commands and the shell's own debug build. No `SPATIAL_E2E_` variable, no LOCALAPPDATA and no store line was set.
- Results claims: every claim below points to a pu-NN file in D:/wt-data/recov/port2-1201 (called "log folder" below).
- Operator-facing lines: the lines I quote are verbatim from this run's logs at 8a6ab2d3.
- Assertions: each result below is a suite exit code plus its step lines. For the mutation, the failing line is the RECOVER read-back, not a setup line.

Machine clock: the suites and `date -u` give 15:53 to 16:07Z. The "UTC" times below are from the `rc` files.

## The six runs
1. **recover** (pu-03-recover.log, rc 0): green on its first launch, so no warm-up. Step lines, verbatim:
   - `[RUN-1] PASS (177176ms): unsaved-2e047ead432c30463d33d58775a77366: two steps recorded (filter.apply, style.set), the process tree killed`
   - `[RECOVER] PASS (13031ms): offered "[P6 placeholder] filter-zoned.parquet, last change Dec 1, 2026, 4:59 PM"; the filter and fill colour came back; the next step's parent is the last kept id`
   - `[DISCARD] PASS (11587ms): unsaved-2e047ead432c30463d33d58775a77366 is removed from the store`
   - Summary table: RUN-1, RECOVER and DISCARD all PASS, with the same notes.
   - RUN-1's 177 s is the tauri dev start; cargo was still compiling `spatial_ide_shell_lib` (see compile listing).
2. **recover under the mutation** (pu-08-recover-mutation.log, rc 1): red, as expected.
   - `[RUN-1] PASS (13281ms): unsaved-5b7baf896021504ef574fabe38e921d2: two steps recorded (filter.apply, style.set), the process tree killed`
   - `[RECOVER] FAIL (71394ms): the recovered workspace is not the filter and fill colour of the killed run: {"filter":null,"clauses":[],"style":{"fillColor":"#4285f4","fillOpacity":0.7058823529411765,"outlineColor":"#000000","outlineWidth":0,"fillMatch":null},"view":{"centre":[2600899.961648538,1200119.5884385789],"zoom":-1.7454331102923848}}`
   - The expected line and the given line match. DISCARD did not run.
3. **second-open** (pu-09-second-open.log, rc 0): green.
   - `[E-SECOND] PASS: B's first try was refused as skp.project_open_elsewhere with S9's other-window place; after A opened another file B's reopen was admitted on try 1 (87ms; evidence, not a measurement)`
   - `[E-CRASH-UNLOCK] A reopened P on try 1 (80ms); killing A's process tree`
   - `[E-CRASH-UNLOCK] PASS: B's reopen of P was admitted on try 2 (419ms; evidence, not a measurement) after A's process tree was killed`
4. **project** (pu-10-project.log, rc 0): green, 13 steps PASS: OPEN, CLAUSES, STYLE, POSE, SAVE, READBACK-FILTER, READBACK-STYLE, READBACK-VIEW, SECOND-SAVE, INSIDE-OPEN, INSIDE-SAVE, NOTICE-S18, E-1. Its own fixture sha256 line read `92ed800c…2e46 (unchanged)`. The full step lines are in the log, pu-10-project.log.
5. **reopen** (pu-11-reopen.log, rc 0): green. R1 to R10 and E-CHANGED are PASS lines in the log. I did not read its Summary block; rc 0 is what I have for it.
6. **admission-remediation** (pu-12-admission.log, rc 0): green, 14 steps PASS in the Summary: ASSERT', PASTED', AXISTRAP', NODEF', MAP', DECLARE-SESSION', TEXTID', TEXTID-C1, DUPKEY', BOTHNEEDED', CONFLICT', CANCELOPEN', NOPERSIST', OVERBOUND'. The full lines are in pu-12-admission.log. The suite left its app running (as it prints), and I stopped it.

## Before state (pu-01-before.txt)
- HEAD was 8a6ab2d355acccc4eec32f17adf024d7b7667918 and the porcelain was empty.
- C: was 41453 MB and D: was 66838 MB.
- No spatial-ide-shell.exe ran, and no LISTENING row was on 5180 or 9223 (0 rows).
- The 28 fixture files were listed with sizes and sha256. filter-zoned.parquet (409872 bytes, 92ed800c…2e46) and 100k-happy-path.parquet (29933646 bytes, fd0c74ab…b49) were among them.
- Every file and folder the brief names was present:
  - the debug exe: 92506624 bytes, 08:58;
  - viewer-asset-hashes.json: 261 bytes;
  - NOTICE.txt: 3506979 bytes;
  - both node_modules folders.
- The newest three session logs were session-1796121097, 1796117575 and 1796117562.
- The e2e/out listing and the temp folders' `spatial-` listing are in the file.

## Step 1b, the debug build
- Exit code: 0.
- Start 15:53:09Z, end 15:56:09Z, about 3 minutes.
- Last lines, verbatim (the whole log is two lines):
  - `   Compiling spatial-ide-shell v0.1.0 (D:\wt\recov\frontends\shell\src-tauri)`
  - `    Finished `dev` profile [unoptimized + debuginfo] target(s) in 3m 00s`
- The debug exe afterwards: 92510720 bytes, 16:56:00 local.
- Compile listing: the 120 s listing for the `recover` launch failed on a PowerShell quoting error, so it is not a valid listing (pu-03-cargo-at-launch.txt holds the errors). A retake by script file at 15:58:30Z, during `recover` RUN-1, gave: `rustc.exe 52112 crate=spatial_ide_shell_lib` (pu-03-cargo-at-launch-retry.txt). Cargo was therefore still compiling the shell lib under `tauri dev` after the by-hand build. No launch ended at the attach wait.

## df -m (MB free; C: / D:)
| Point | C: | D: |
|---|---|---|
| Start | 41453 | 66838 |
| After the build | 41473 | 66832 |
| After recover | 41417 | 66824 |
| After the mutation | 41421 | 66824 |
| After second-open | 41420 | 66824 |
| After project | 41414 | 66823 |
| After reopen | 41413 | 66823 |
| After admission-remediation | 41413 | 66819 |
| End | 41413 | 66817 |

C: stayed above 40960 MB at every point.

## Fixture sha256
- Before `recover`: 92ed800ccbcc335e9078406bc0893d5b3c375b404e7e96b36ed43c4515112e46.
- Before the mutation run: the same value.

## The mutation
- Scripts, written to the log folder with size and sha256 printed before the edit:
  - pu-06-mutate.mjs: 834 bytes, 709f697ec02d93c1bace3bbf3dcb2c7cf64dc3deaa2576797d6336c44e88cc10.
  - pu-07-restore.mjs: 427 bytes, 9f02b66d287ffc8b4d6fc01dd40b1c152ff6c2b9734d0ce47c81716a4b2bdad3.
- App.tsx sha256:
  - Before the edit: 2dcad1ab64e9afdaa77aea3a058752afc96b20fbc19f90b04b6133681a7ba121.
  - After the edit: 2bd2e5982af4c7f73a4933e91fb246d0c70f8ed9c93daf058ce15eb0c28cc164.
  - After the restore: 2dcad1ab…a121.
  - The blob at 8a6ab2d3: 2dcad1ab…a121.
- Old occurred exactly once.
- Porcelain after the restore: empty.
- Kept store: `<profile>\AppData\Local\Temp\spatial-recover-b7wk48`. It is not removed.

## Per run
- No warm-up came before any run.
- Every hold and release line is in the log folder (pu-NN-hold.txt) and is shaped `MACHINE_HOLD shared project=SpatialIDE cores=0-7 …` then `MACHINE_RELEASED …`. No script exit code 96 to 99 came up.
- Exit codes and end times (UTC):
  - recover: 0 at 15:59:47.
  - mutation: 1 at 16:01:50.
  - second-open: 0 at 16:02:44.
  - project: 0 at 16:04:10.
  - reopen: 0 at 16:05:51.
  - admission: 0 at 16:07:19.
- Mutation run's app.log and app.err.log: app.log is 0 bytes (unchanged since 07:56) and app.err.log does not exist. The last 40 lines are therefore empty.
- Session logs, all with zero ` warn ` or ` error ` lines:

| Run | Session logs (lines) |
|---|---|
| recover | 1796140755 (68), 1796140770 (49), 1796140784 (5) |
| mutation | 1796140834 (67), 1796140847 (177) |
| second-open | 1796140954 (145), 1796140958 (93) |
| project | 1796141003 (560) |
| reopen | 1796141081 (1333) |
| admission | 1796141178 (1518) |

- `recovery-` lines for `recover`:
  - The only one is `5:1796140786639 info recovery-discarded kind=unsaved`, in session-1796140784.log.
  - That log is the Discard run's: it is the third start, it holds five lines, and the line comes after the Discard.
  - Sessions 1796140755 (RUN-1) and 1796140770 (RECOVER) hold no `recovery-` line. The only recovery line in them is `policy recovery policy: none -- fail visibly and terminate the canvas with a surfaced error`.
  - The mutation run's two logs hold no `recovery-` line.

## Processes and pauses
- PAUSE was absent before every run, so there were no pauses and no ACK.
- After `recover`, the mutation, second-open, project and reopen, the process checks showed no app and no listener on 5180 or 9223. Nothing needed stopping.
- After admission-remediation the app was left running, and I stopped these (pu-13-stop.ps1):
  - cmd.exe 64328 and node.exe 64868 (`npx tauri dev --config D:\wt\recov\frontends\shell\e2e\out\tauri.e2e.conf.json`)
  - cmd.exe 74404 and node.exe 72084 (`tauri dev …` with the same config)
  - node.exe 15244 (vite.js)
  - spatial-ide-shell.exe 30156 (`D:/wt-targets/recov\debug\spatial-ide-shell.exe`)
- Afterwards no app ran and no LISTENING row was on 5180 or 9223.

## Step 7
- Fixture diff before and after: empty (28 files, sha256 sorted).
- HEAD was 8a6ab2d355acccc4eec32f17adf024d7b7667918 and the porcelain was empty.
- Temp `spatial-` folders: the run made one new folder, spatial-recover-b7wk48, the mutation's store, which I kept. The green `recover` store and the other suites' stores were not in the after listing, so I did not touch them.
- Removal: every condition was met, so I removed the two first-attempt stores by literal path: `spatial-recover-yvwQIw` and `spatial-recover-CkApCB`. spatial-recover-1btsO7 and every other pre-existing folder stay.

## Departures
- The 120 s compile listing failed on a quoting error and was retaken late (above).
- I did not read the Summary block of the reopen log. I read the project, admission and recover Summaries and the step lines of the reopen log, so for reopen the exit code 0 is the evidence.
- A first version of my copy script copied e2e/out files without the pu- prefix. I renamed them (pu-03-out-recover-…).
- The tasklist and netstat checks ran the same way each time.

## Stops
None.

Files: all in D:/wt-data/recov/port2-1201 (pu-01 to pu-14).
