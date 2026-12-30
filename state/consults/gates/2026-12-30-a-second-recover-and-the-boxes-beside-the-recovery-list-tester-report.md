THE RECOVERY LIST BEFORE ITS MERGE at 88688eb45: the second Recover, two records: the second record's data, filter and fill stand on the map, asked nothing, the first one's changes after a normal end gone; three records: the third record's data, filter and fill stand on the map, asked nothing, the first one's changes after a normal end gone; the question above the list: after "Do not open" at 260 px a Recover (the second entry's, alpha), at 200 px no control; after "A copy" and "The same project" no control at both widths; the two lists: no control, for either Discard at either width; states not reached none; app output not captured; windows lost none; floors held yes

**PART 1, THE SECOND RECOVER** (Layers 260 px)
Records: alpha = `zone = 'residential'`, #112233; bravo = `zone <> 'residential'`, #aa3300; charlie = `zone IS NULL`, #117733. Each has its own copy, `<name>-parcels.parquet`. "Map" is the file name shown on the page outside the list and Console, the applied filter and the applied fill. The Filter section read "Applied: <that filter>" each time, with its input box empty. Each entry reads "[P6 placeholder] <file>, last change <time>"; an answered one adds "[P6 placeholder] These changes were recovered." and has no buttons.

Two records:

| moment | map | list, top first | rows since start (added) | record folders |
|---|---|---|---|---|
| at start | nothing open | alpha, bravo; both Recover and Discard | none | alpha, bravo |
| Recover 1 | alpha | alpha answered; bravo with buttons | recover_session ok (alpha) | alpha, bravo |
| Recover 2 | bravo | list gone | recover_session ok (bravo); close_dataset ok (one dataset) | alpha, bravo |
| normal end | | | | none |
| second start | | no list; list_recoverable ok | | none |

Three records:

| moment | map | list, top first | rows since start (added) | record folders |
|---|---|---|---|---|
| at start | nothing open | alpha, bravo, charlie; all with both buttons | none | all three |
| Recover 1 | alpha | alpha answered; bravo, charlie with buttons | recover_session ok (alpha) | all three |
| Recover 2 | bravo | alpha, bravo answered; charlie with buttons | recover_session ok (bravo); close_dataset ok | all three |
| Recover 3 | charlie | list gone | recover_session ok (charlie); close_dataset ok | all three |
| normal end | | | | none |
| second start | | no list; list_recoverable ok | | none |

- **Asked:** nothing. No native dialog, no dialog or alert element, no reopen notice. The one matching element that appeared was the standing clause line, "[P6 placeholder] Cards that are on are combined with AND. The filter keeps only features that meet every card that is on."
- **No discard_recoverable, open_dataset or open_project row** in either run.
- **Normal end:** `CloseMainWindow` returned True and the app exited 0, both times. All record folders were gone afterwards, the one then on the map included. The second start offered nothing.
- **Order:** in every store here the list's order matched the record folders' name order, not the order of making.

**PART 2, THE BOXES** (1366 x 768; one press each; boxes read 3 s after the state ended)
Numbers are button tops in px, written Recover/Discard. All list buttons start at x 20. They are 21 high and about 165 wide at 260 px, and 36 high, 145 wide (160 once no scroll bar) at 200 px. "Miss" is the distance from the point to the nearest list button.

(a) Question above the start's list. List order: bravo first, alpha second. Nothing was left open after "Do not open"; after the other two, Save project stood above the list.

| press, width | point | tops before: bravo ; alpha | tops after: bravo ; alpha | point meets after | nearest, miss |
|---|---|---|---|---|---|
| Do not open, 260 | 60, 445.5 | 630/659 ; 759/788 | 296/325 ; 425/454 | **alpha's Recover** | on it, 0 |
| A copy, 260 | 44, 416.5 | same | 333/362 ; 462/491 | no control (bravo entry's words) | bravo Discard, 33.5 above the point |
| Same project, 260 | 139.5, 416.5 | same | 333/362 ; 462/491 | no control (bravo entry's words) | bravo Discard, 33.5 above |
| Do not open, 200 | 60, 558.5 | 827/871 ; 1028/1072 | 338/382 ; 518/562 | no control (an entry's own area) | alpha Discard, 3.5 below |
| A copy, 200 | 44, 500.5 | same | 375/419 ; 555/599 | no control (bravo entry's words) | bravo Discard, 45.5 above |
| Same project, 200 | 75.5, 529.5 | same | 375/419 ; 555/599 | no control (bravo entry's words) | alpha Recover, 25.5 below |

Question buttons' tops: at 260, A copy and The same project 406, Do not open 435; at 200, 490, 519, 548. With the question up, Layers had a scroll bar (top 0); it was gone afterwards.

(b) Start's list (alpha, one unsaved record) above the project's list (one record of the project's own)

| press, width | point | tops before: start ; project | tops after | point meets after | nearest, miss |
|---|---|---|---|---|---|
| start Discard, 260 | 100.6, 372.5 | 333/362 ; 520/549 | start gone; project 304/333 | no control (div.layers-row) | project Discard, 18.5 above |
| project Discard, 260 | 100.6, 559.5 | 333/362 ; 520/549 | start 333/362; project gone | no control (Layers panel) | start Discard, 176.5 above |
| start Discard, 200 | 92.5, 479 | 417/461 ; 697/741 | start gone; project 346/390 | no control (div.layers-row) | project Discard, 53 above |
| project Discard, 200 | 92.5, 702 | scrolled by 57: 360/404 ; 640/684 (unscrolled 417/461 ; 697/741) | start 375/419; project gone | no control (Layers panel) | start Discard, 247 above |

After each of these the list not pressed kept both buttons, and the store held that list's record folder alone.
At 200 px the project's Discard is not reachable without scrolling Layers: unscrolled, its middle (y 759) falls on the status bar.

**LAUNCHES** (UTC, 17:mm:ss, begin to end; each window stayed to its end)
- Part 1: 45:06-47:10, 47:11-47:28, 47:29-47:59, 47:59-48:20, 48:21-48:36, 48:37-48:52, 48:54-49:10, 49:11-49:48, 49:48-50:14
- Part 2a: 50:31-50:50, 50:51-51:09, 51:10-51:33, 51:33-51:54, 51:56-52:18, 52:19-52:41, 52:42-53:04, 53:06-53:27, 53:29-53:51
- Part 2b: 53:53-54:14, 54:15-54:37, 54:39-55:03, 55:04-55:27, 55:28-55:53, 55:54-57:13
- Rerun: 57:46-58:16

Every launch's LOCALAPPDATA was a `spatial-` folder under D:/wt-data/dsc-build-1230/final/store/, printed from the launching environment and by lib.mjs ("kept"). app.log was 0 bytes after each, so no statement on panics or interrupts.

**SCRIPT AND BUILD**
- D:/wt-data/dsc-build-1230/final/probe.mjs as it ran parts 1, 2a, 2b (copy at logs/probe-as-run.mjs): 22944 bytes, sha256 47c739172dabd06ec742ae547e1242987e6d6df6ba63bc332c1072a20aa4ce30
- probe.mjs as it ran the rerun: 23776 bytes, sha256 7c10911e152e8b7906016336af82d6a8bb6f11310c3ccefbc088cf20987241be
- hold.sh: 1921 bytes, sha256 bcf6079c869e59dfbb32e9d5b13ffeab487bf615c149086e02ea7be16e4a1db8
- Logs stand in D:/wt-data/dsc-build-1230/final/logs/.
- Both builds were made again. The cargo log has one "Compiling" line and no DuckDB compile.
- HEAD was 88688eb454b4a4f03d4cba2a318cda44c2148736 with empty porcelain at start and end.

**HOLDS** (UTC)
1. Build, then a part 1 attempt that ended at 17:44:43 before any app start. Its begin and end lines went to the background task's output, which I did not open. Its floor check at start passed, since the steps ran; its end reading I did not read.
2. 17:45:03 to 17:50:17, part 1. Floors above at both ends.
3. 17:50:29 to 17:57:18, part 2. Floors above at both ends.
4. 17:57:42 to 17:58:20, rerun. Floors above at both ends.

**DEPARTURES**
- Hold 1's app step failed by my script (PowerShell exits 1 when it finds no process). Repaired; the hold script then kept its own log.
- The first "project Discard, 200" press missed the button (point on the status bar) and changed nothing. That was my script's fault: repaired to scroll the button into view, and that cell alone run again in a new launch from the same template.
- I made one Bash call that only echoed that I was waiting, against the one way to wait.
- Part 2 launches each used a copy of a store made once per part; each question launch had a fresh hand copy of the project folder.
- Dev hooks stood in for the pickers (openPath, e2eSaveProjectToFolder, e2eOpenProjectFolder); the window size was set on the viewport, as the suite does.
- Part 1's Recover presses were element clicks, not coordinate presses.

**HARNESS, FOUR CLASSES**
The interface is the running dev app's page, with the hooks above. Each claim rests on a log in the folder above, which is not tracked. I wrote no results file, so there are no operator-facing lines. Every cell reached its reading, one after the rerun.

Model: Sonnet 5.6 (claude-sonnet-5-6); no override known to me; no context handoff.

REPORT PATH: state/consults/gates/2026-12-30-a-second-recover-and-the-boxes-beside-the-recovery-list-tester-report.md

No call was refused.

---

*Filed by the custodian as the tester gave it, unchanged.*
