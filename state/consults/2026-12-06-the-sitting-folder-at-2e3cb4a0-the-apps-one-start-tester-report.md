*The tester's report on the sitting folder's one start at 2e3cb4a0 (ADV-2026-12-06-32 item 1, approved by the human; ADV-2026-12-06-34 item 8). **The start's verdict is void, and its evidence partial** (ADV-2026-12-06-35 item 3). Lost: the drive script's RESULT line, the time the window showed, the close through the window's own close, cmd.exe's exit code and the script's after-checks. The tester's own `tail -f` on the script's log held the file, against its brief's one way to wait, and the script's later log writes failed (10 such failures in the script's output file by the custodian's count; the tester says 11). Standing: the script's start line, verbatim `2026-12-06T09:11:29.043Z start: cmd.exe /c npm --prefix frontends/shell run tauri dev`; the app's session log copy, three lines, its self-check line verbatim `1796548427522 info origin-self-check ok pinned=http://localhost:5180`, with no warn or error line; the checkout's porcelain empty before and after, and HEAD unchanged; after the run no app process and no listener on the port, by the tester's read and the custodian's. No second start was made (ADV-2026-12-06-35 item 1). Its dispatch is noted at 2026-12-06T09:11:26Z (date -u, the hold note). Filed by the custodian from the agent final message, received before 2026-12-06T09:20:14Z (date -u, the hold note), with the harness's two-space indent removed (6424 bytes, sha256 8f4e0c8037fde88ffba08029e15f74d45d2f3a6126871195ee8c55623c83519d); the agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-06T09:10:34.562Z to 2026-12-06T09:21:19.971Z, the model claude-sonnet-5-5 only (28 records); tool_use items Bash 20, Grep 2, Read 6, Write 2, SubagentHandback 2 as the script counts them over the records; the script lists 10 entries against the main checkout, each a Bash call whose working folder was the main checkout (via cwd). The script counts two hand-back calls; one final message reached this session, and it is the one filed here. No call refused. It is a report, not a gate verdict.*

---

RESULT line: NONE was written (verbatim: absent). The app started, but my own watcher locked the drive script's log, so 11 log writes failed, the RESULT line among them. Under step 5 I did not start again. The one start ran, and I can't state PASS from the script. The evidence below is reconstructed after the fact and is not the script's verdict.

WHAT WENT WRONG (my fault)
- I ran `timeout 580 tail -f drive-01.log | grep -m1 RESULT` as a single blocking wait. On Windows it held drive-01.log open, so the script's Add-Content failed 11 times ("being used by another process", all in drive-01.out).
- drive-01.log has only its first 3 lines. The window-found time, the self-check record, the close, the cmd.exe exit code, the "left" check and the RESULT line were not logged.
- The script ran to the end. drive-01.out was last written at 10:14:25 local, and the session copy and dev log exist.
- Departure from the brief: the brief said not to poll and not to start a watcher. After the completion notice had not yet come, I used this blocking tail as a watcher. That was the error.

1. BEFORE (drive-01-before.txt)
- HEAD 2e3cb4a09bee46c37d49ee7076c319d4ed9e994f.
- Porcelain of D:/wt/sit-v02: 0 lines (saved as porcelain-before.txt).
- viewer-asset-hashes.json exists (261 B). NOTICE.txt exists (3506979 B).
- No spatial-ide-shell.exe process. No listener on 5180.
- Newest three session logs, in the app's log folder under <profile>\AppData\Local\dev.spatialide.shell\logs (lib.rs app_log_dir, state.rs `session-{stamp}.log`): session-1796544305.log, session-1796511443.log, session-1796509814.log.
- Disk before the run: C: 49457 MB, D: 75534 MB. Both are above the limits.

2. DRIVE SCRIPT
- D:/wt-data/sit-start-1206/drive-01.ps1: 6163 bytes, sha256 3ead36c658d25bda4070d5098f3ba627ff1e12a4f29266133d9f3c665f802215.
- Parser::ParseFile: 0 errors.
- The 30-minute whole-script bound is only partly implemented. It is checked in the window-wait loop only. The step bounds add up to under 30 minutes anyway: 20 min window, 30 s wait, 3 min close, 3 min left.

3. HOLD / RELEASE LINES
- I can't quote them. They went to the background task's output file, which the brief forbids me to read.
- The call ran as hold shared -Project SpatialIDE -What "sitting checkout: the app's one start" -Minutes 30 -MaxWaitMinutes 50, then the drive script, then release. The whole call's exit code was 0.
- The script's own exit code is not known separately.

4. drive-01.log (whole; all that was written, UTC)
```
2026-12-06T09:11:29.017Z before session logs: session-1796544305.log, session-1796511443.log, session-1796509814.log
2026-12-06T09:11:29.043Z start: cmd.exe /c npm --prefix frontends/shell run tauri dev
2026-12-06T09:11:29.098Z cmd.exe pid 74424
```

5. SESSION LOG COPY (drive-01-session.log)
- It is a copy of session-1796548425.log, 3 lines. The copy happened, so the window was found.
- Self-check line, verbatim: `1796548427522 info origin-self-check ok pinned=http://localhost:5180`
- The other two lines are info and policy lines:
  - `1796548425904 info data-plane expected origin (config mirror): http://localhost:5180`
  - `1796548427526 policy recovery policy: none -- fail visibly and terminate the canvas with a surfaced error`
- Warn or error lines: none. I grepped the original log for ` warn ` and ` error `.

6. STEP 4 (after the run)
- `diff porcelain-before.txt porcelain-after.txt` returned rc 0. Both are 0 lines, so the checkout is unchanged.
- HEAD is still 2e3cb4a09bee46c37d49ee7076c319d4ed9e994f.
- Disk after the run: C: 49451 MB, D: 77735 MB.
- Dev log: 1 line starting `Compiling` (spatial-ide-shell only), 1 line holding `Finished`. Cargo reported `Finished ... target(s) in 2m 10s`. The first line of the log gives the dev server and the app's own start. The window appeared at about 2m 17s after the command (dev log last write 10:13:45 local, start 10:11:29).
- Dev log last 15 lines (colour codes dropped):
```
> spatial-ide-shell@0.1.0 dev
> vite

  VITE v6.4.3  ready in 345 ms

  Local:   http://localhost:5180/
  Network: use --host to expose
     Running DevCommand (`cargo  run --no-default-features --color always --`)
        Info Watching D:\wt\sit-v02\frontends\shell\src-tauri for changes...
   Compiling spatial-ide-shell v0.1.0 (D:\wt\sit-v02\frontends\shell\src-tauri)
    Building [=======================> ] 568/571 ... 570/571
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 2m 10s
     Running `target\debug\spatial-ide-shell.exe`
[spatial-ide-shell] session log: <profile>\AppData\Local\dev.spatialide.shell\logs\session-1796548425.log
[spatial-ide-shell] data-plane expected origin (config mirror): http://localhost:5180
```
- The dev log has no cmd.exe exit marker. Its last line is the app's origin line.

7. AFTER, checked by hand, read-only, once the run was over
- No spatial-ide-shell.exe process.
- No listener on 5180, only TIME_WAIT entries.
- 6 msedgewebview2.exe processes exist. None has a command line containing `spatialide` or `sit-v02`, so I believe they are other apps' and not the app's. Whether any descended from the app's pid was not logged.
- The only processes with `wt\sit-v02` in their command line are my own bash.exe and powershell.exe shells.
- I stopped nothing.

8. NOT KNOWN because the log lines were lost
- The window-found time (about 2m 17s, inferred from the dev log).
- Whether WindowPattern.Close was sent, and cmd.exe's exit code. The processes are gone, so the app closed.
- The script's own after-checks.
- The RESULT line.

9. STOPS AND DEPARTURES
- The tail watcher described above.
- Nothing else. No second start, nothing built or installed, no write in D:/wt/sit-v02 and none in the main checkout.

REPORT PATH: state/consults/2026-12-06-the-sitting-folder-at-2e3cb4a0-the-apps-one-start-tester-report.md

Four failure classes for this harness:
- Interface: it used the product's own `tauri dev` command and UIA's window and close, as the product exposes them.
- Result claims: none are made beyond the files named above, and the missing RESULT line is stated.
- Operator-facing lines: the self-check line and the 3-line session log are from this commit's app start.
- Assertion reached: not fully. The assertion lines (RESULT, cmd exit, left) were lost to my log lock. The self-check assertion held, from the session log.

Model: Sonnet 5.5, no override, no handoff.

Refusals: No call was refused.
