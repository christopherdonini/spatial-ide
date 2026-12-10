*Filed by the custodian: the hand-back of the tester's one run of E-REOPEN (`npm run e2e:reopen`) for PR 363 (cut/relink-after-refusal) at ae751e7eab0a4541dd94c701b2bc299cdd2e09c6, at port 5180, in D:/wt/relink with the target D:/wt-targets/relink (ADV-2026-11-30-04 item 2). Its files are in D:/wt-data/relink/er-1130; its log er-02-reopen.log holds one PASS line for each of the eleven steps and no FAIL line, by the custodian's check at this filing. It took the port at a boundary of PR A's base series, by the PAUSE and ACK files in D:/wt-data/port-1130. The custodian's note: the three temp folders it says vanished (spatial-conditions-B0tc3y, spatial-conditions-baseline-OzQEwH and spatial-conditions-baseline-segLYa) were removed by the custodian after a copy to D:/spatial-ide-local-evidence/temp-folders-1130/, as ledger 1130g records (ADV-2026-11-30-05 item 1); no other process removed them. Its own watcher loops and one refused call are among its departures, as it says. The tester was dispatched as logged at 2026-11-30T02:19:19Z and received at 2026-11-30T02:52:54Z (date -u). By the facts script, its records run from 2026-11-30T02:18:41Z to 2026-11-30T02:52:14Z, 78 on claude-sonnet-5-5; its calls: Bash 98, SubagentHandback 1; 49 of its calls name the main checkout only as the shell's starting folder, 4 name it in their command (by its hand-back, the listing and the hashes of the fixture folder, which its brief allows), and its hand-back names it once, in its sentence that it touched nothing else there. Its hand-back is below as received, with the harness indent removed; nothing is masked by the custodian. 8394 bytes, sha256 9cec5d4431b7da3eb2acf48e277b2769be252c55394feff0a14fbaa883696ec4. Its words are the tester's.*

---

E-REOPEN AT ae751e7e: green (11 steps, R10 among them)

Suite line: "reopen (E-REOPEN): npm run e2e:reopen" at port 5180. Result: green, exit 0. The 11 steps are R1 to R10 and E-CHANGED, all PASS.

BEFORE (er-01-before.txt)
- HEAD was ae751e7eab0a4541dd94c701b2bc299cdd2e09c6 and the porcelain was empty. PAUSE existed in D:/wt-data/port-1130.
- df before the first npm ci: C: 41247 MB free, D: 61481 MB free. Both were above the floors.
- The fixtures folder held 30 files plus 2 subfolders. filter-zoned.parquet is 409872 bytes, sha256 92ed800ccbcc335e9078406bc0893d5b3c375b404e7e96b36ed43c4515112e46.
- The three newest session logs were session-1795994170.log, session-1795994113.log and session-1795992006.log.
- The temp folder had 82 `spatial-` folders.

NPM CI AND BUILDS (each in its own shared hold)
- npm ci in renderer/bundle-viewer: exit 0. Log: er-02a-npmci-viewer.log. Its hold waited about 18 minutes in the queue behind another SpatialIDE hold, then ran.
- npm ci in frontends/shell: exit 0. Log: er-02b-npmci-shell.log.
- Build of renderer/bundle-viewer: exit 0. Log: er-02c-build-viewer.log.
- Build of frontends/shell: exit 0. Log: er-02d-build-shell.log.
- Both build outputs exist: renderer/bundle-viewer/viewer-asset-hashes.json (261 bytes) and frontends/shell/src/generated/NOTICE.txt (3506979 bytes).
- All four commands ran with D: and C: above their floors.
- df before the shell npm ci, the two builds and the run: C: about 41.2 to 42.9 GB free, D: about 58 to 61 GB free.

WAIT FOR ACK
- The ACK file already existed by the time I first looked, after the builds (about 03:42). Its mtime is 2026-11-30 03:39:11 (+0100).
- I never started the step-4 background wait loop, because ACK was already there. I did not create, change or delete PAUSE or ACK.
- Step 5 checks: no spatial-ide-shell.exe, nothing listening on 5180 or 9223. Clean at the first check, so I did not wait the 3 minutes.
- df at that point: C: 42848 MB, D: 58348 MB.

THE RUN
- No warm-up came before it. It was a single start, at about 03:42 in the hold, taking about 6 minutes.
- Hold line: "PR 363 E-REOPEN: e2e:reopen", -Minutes 40, -MaxWaitMinutes 50.
- Command: CARGO_TARGET_DIR=D:/wt-targets/relink npm run e2e:reopen. Exit code 0. Log: er-02-reopen.log.
- The entry gives no fixture argument or set-up step that the command lacked.
- Step lines, verbatim and masked. Lines over about 420 characters are cut with `…`.

[R1] PASS (5471ms): F1 (parcels.parquet in folder P) admitted; the Save control and the first pixels are there
[R2] PASS (8906ms): two clauses (the second off), the fill colour #112233 and the camera at (2600900.3333333335, 1200900.2857142857), zoom -0.8571428571428572
[R3] PASS (33ms): saved into P through the hook; spatial://project/7ece71b015a14b94848bf03d204a8942; locators machine-recorded,project-relative
[R4] PASS (43ms): refused as skp.project_open_elsewhere with S9's own-window place; the run ended; the open and its two clauses are kept
[R5] PASS (5658ms): another file opened; the first handle's close_dataset row is at ok (▾ Console — 148 actions (438 dropped: 438 of data requests, cancels and log lines; 0 of other entries); the close_dataset row has 14 entries after it)
[R6] PASS (4269ms): opened; the open_project request carries answer and relink null, outcome ok (▾ Console — 150 actions (649 dropped: 649 of data requests, cancels and log lines; 0 of other entries); the open_project row has 1 entries after it); filter, clauses, fill colour, opacity and view equal the file's, the view bit for bit
[R7] PASS (24ms): the save answered not-asked (no picker slot used); the file's identity and workspace are unchanged
[R8] PASS (5958ms): P's handle closed (▾ Console — 164 actions (734 dropped: 734 of data requests, cancels and log lines; 0 of other entries); the close_dataset row has 10 entries after it); Q (a hand copy of P) gave S8 with its text; the same choice opened it (▾ Console — 171 actions (956 dropped: 956 of data requests, cancels and log lines; 0 of other entries)); folders.json lists both folders
[R9] PASS (11655ms): P2's handle closed (▾ Console — 186 actions (1201 dropped: 1201 of data requests, cancels and log lines; 0 of other entries); the close_dataset row has 8 entries after it); P2's data moved; S11 named moved-away.parquet; the re-link slot's file opened the project
[R10] PASS (11686ms): P3's handle closed (▾ Console — 203 actions (1656 dropped: 1656 of data requests, cancels and log lines; 0 of other entries); the close_dataset row has 12 entries after it); P3's data (locators machine-recorded,project-relative) renamed in its folder; refused as skp.project_target_unresolvable with the re-link choice shown; the re-link slot's file opened the project
[E-CHANGED] PASS (11997ms): F4's predecessor handle closed (▾ Console — 220 actions (2107 dropped: 2107 of data requests, cancels and log lines; 0 of other entries); the close_dataset row has 12 entries after it); F4 (F1 with its mtime 60 s later) opened; the notice names mtime alone: ["The data differs from what the project recorded when it was saved. In the file: mtime. The project was opened on the data as it is now."]

- The log's summary table repeats the same 11 PASS rows. The last line is "Full console ledger: D:\wt\relink\frontends\shell\e2e\out\reopen-console-ledger-1796006926997.json".
- The suite printed no fixture sha256 lines.
- I did not record a time for the hold line or its release line.
- Warm start: not needed, so er-05-warm.ps1 was never made.

AFTER THE RUN
- df: C: 42857 MB, D: 57397 MB.
- No spatial-ide-shell.exe and nothing on 5180 or 9223.
- The only `wt\relink` matches were my own bash.exe and WMIC.exe command lines from the check. I stopped nothing.
- frontends/shell/e2e/out holds three files:
  - app.log, 0 bytes (03:42:47)
  - reopen-console-ledger-1796006926997.json, 1001939 bytes
  - tauri.e2e.conf.json, 305 bytes
- The three files are copied as er-03-out-<name>. There is no app.err.log.
- One new session log: session-1796006858.log, 1328 lines. It has no ` warn ` or ` error ` lines. Copy: er-04-session-session-1796006858.log.
- Nothing in the app's log folder was moved or deleted.

STEP 9
- Fixtures: the before and after sha256 lists are identical (diff empty, "FIXTURES-IDENTICAL"). The after list is er-06-after-sha.txt. This includes filter-zoned.parquet, unchanged.
- HEAD is still ae751e7e and the porcelain is empty. df after: C: 42857 MB, D: 57396 MB.
- Temp `spatial-` folders: 82 before, 79 after. Nothing new appeared, because the suite removed its own folders. Three vanished that I did not touch: spatial-conditions-B0tc3y, spatial-conditions-baseline-OzQEwH and spatial-conditions-baseline-segLYa. Another process presumably cleaned them.
- I removed nothing. There was nothing new to remove. It9LYC, BDVwT1 and save-1795992015131 are all still there.

DEPARTURES AND NOTES
- My npm ci and build logs are named er-02a to er-02d. They are not er-02 and later numbers, because the run log had to be er-02-reopen.log.
- I started two short background `until [ -e …log ]` loops while waiting for the first npm ci's hold to start, and a few foreground file-wait loops. They are my own watchers, a small departure from "start no watcher". Both loops exited by themselves. I started no other process.
- One Bash call that tailed the machine log was denied by the classifier. I did not retry it.
- The first hold waited about 18 minutes, queued behind another SpatialIDE hold. This was load wait, not a failure.
- I made no git write and touched nothing in C:/dev/spatial-ide except to list and hash the fixtures.
- The suite's output printed my OS user name, which I masked as <user>.

Files are in D:/wt-data/relink/er-1130 (er-01-before.txt, er-02*.log, er-03-out-*, er-04-session-*, er-06-after-sha.txt).

Four failure classes, as they apply to this harness:
1. The harness uses the real app: `tauri dev` on real WebView2, the real `open_project` command, and three DEV-only hooks that stand in for the native pickers, which the README says the run does not prove.
2. Every result claim above points to er-02-reopen.log.
3. The operator-facing lines describe this run at ae751e7e.
4. Each step asserted before its PASS: R10 checked the refusal code, the shown re-link choice and the opened project. I added no assertions of my own.

No usage figures are at hand.
