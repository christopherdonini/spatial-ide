A LARGER WINDOW AFTER A FIT: the complete sentence stood over area not drawn no, in 0 of 3 tries with features in the margin; after a first open no, after an Apply no, with the Inspector closed no, in the control no; a minimised window at the fit: the map has no size no, the complete sentence over area not drawn after it no; features not drawn then none (0 of 25600 late cells); after one small drag drawn; app exit 0 (the driver's exit; I stopped the app by its pid), correction rounds 1; processes stopped yes; floors held yes

Model: I observe myself as Sonnet 5.5 (claude-sonnet-5-5). No override. One context compaction happened mid-task, and the driver and hold state carried over intact. No usage figures at hand.

Four failure classes for this harness:
- Interface: the harness drives the real built app (the debug shell exe) over CDP. Window size comes from Browser.setWindowBounds, the filter and Apply from the page's own input and button, and the requests from the app's own render-trace lines.
- Result claims: every claim below points to t-02-full.log, which exists.
- Operator-facing lines: the log's lines describe this run at this commit.
- Assertions: the driver asserts nothing, and each measurement reaches its print.

Caveat: "features in the margin" is only the 4000 late-grid cells of case 1. In cases 2, 4, 5 and 6 no feature of the filtered set lies in the margin, so those tries cannot show a "yes".

## The order, as the code and the run show it
App HEAD (shell worktree D:/wt/leads-ab-1222): 5fb5612fe0f093d82725e4cde5b64c31dc4f302b, with three untracked probe files that I did not touch.

- **Unreported fit (code).** `fitToExtent` in canvas/WorkingCanvas.tsx called with `notifyViewport` false sets `lastQueriedRef.current = null` and calls only `onViewShown`.
- **No query on resize (code).** The canvas's `onResize` then calls `viewportAfterResize` (canvas/viewportBbox.ts). With `lastQueried` null it answers `none`, so only `onViewShown` is called and nothing is queried.
- **Same in the run.** After the Apply's fit, the window grew and the map showed a margin. Requests since the change: 0, in 3 of 3 tries, with 0 requests naming an area. The same held with the Inspector closed (0 of 2) and after the minimise and restore (0 of 2).
- **The control.** After one 6 px drag a view had been reported. The growth then produced 308 requests, all naming an area, in 2 of 2 tries.
- **After a small drag.** In the unreported cases, one small drag after the growth asked for the larger view: 324 requests in case 2 try 1, 96 in case 5 try 1.

## Tries
All tries ran a 900x700 window growing to 1500x950 except cases 5 and 6. At 900x700 the canvas was 408x612, and 888x862 at 1500x950. The late grid is 25600 cells, and I count the cells by the grid's constants.

| Case, tries | Line at rest, before and after | Fitted view before, then after | Late cells in margin, drawn px in margin | In view, drawn, not drawn after | Requests after change | Sentence stood over undrawn area |
|---|---|---|---|---|---|---|
| 1 first open, 3 | "Showing 400000 features — parts of this view are not drawn, to stay within the render budget..." before and after (verbatim start) | [2601284,1197910,2614716,1218058] then [2593383,1193795,2622617,1222173] | 4000; left 11, right 1-2, top and bottom 0 | 25600, 1, 25599 | 0 | no, because the complete sentence is not the one shown |
| 2 Apply k = 1, 3 | "Showing all features in view. 25600 features loaded, including any outside the view." before and after | [2597981,1192997,2617919,1222903] then [2586253,1186889,2629647,1229011] | 0; 0 px | 25600, 25600, 0 | 0 (0 with an area) | no |
| 4 control, 2 | same sentence before and after | [2597786,1192997,2617723,1222903] then [2586058,1186889,2629451,1229011] | 0; 0 px | 25600, 25600, 0 | 308 (all with an area) | no |
| 5 Inspector closed, 2 | same sentence before and after | [2597981,1192997,2617919,1222903] then [2592459,1192997,2623441,1222903] (canvas 634x612) | 0; 0 px | 25600, 25600, 0 | 0 | no |
| 6 minimised, 2 | same sentence after the restore | [2597981,1192997,2617919,1222903] (restored, no enlargement) | n/a | 25600, 25600, 0 | 0 | no |

Further notes on the table:
- **Case 1.** In the first open the late grid is not loaded at all: 1 cell drawn of the 25600 centres in view. The fit is narrower than the grid, so 4000 late-grid cells lie in the margin and are not drawn. The line is the "parts of this view are not drawn" sentence, so the complete sentence is not the one standing there. After the small drag the drawn count was unchanged and the line was the same.
- **Case 2.** The grid lies wholly inside the fit, so the margin holds no late-grid cell. The complete sentence stands, but over empty margin, and it proves nothing. A drag after the growth then asked for the larger area.
- **The area asked for in case 2.** Before the growth it was the bounding box [2597926,1191866,2618074,1224102]. After the small drag it was [2585838,1185822,2630162,1230146], the larger view.
- **Case 6.** Minimise took effect 40 ms after the click, with the Apply's request seen 6 to 12 ms before the command returned. The state read back as `minimized`. While minimised, the canvas client size was 408x612, the drawing buffer 408x612, visibility "visible", and inner size 900x700. So the map did not lose its size; the answer to "does the map then have no size" is no. The fit happened while minimised (view-state event +953 ms in try 1, +638 ms in try 2). Whether the Apply's first batch arrived before the minimise is not shown: the batch count (73 of 140) spans the whole page since the reload.
- **Case 6 restore.** The first restore after minimising returned inner size 1280x800 instead of 900x700. A second set gave 900x700. That is correction round 1.

## What an ordinary person would do to meet it
They open a file, filter it and let the map fit itself, then maximise the window or close the Inspector. In the cases where the fit is unreported (an Apply), the margin is never requested until a drag; the sentence still reads "all features in view" over the margin, though in this file that margin holds no features of the filtered set.

## What the line would have to say to be true
After a larger window over an unreported fit, it would have to say that the margin has not been asked for, or the growth would have to ask for it.

## What surprised me
- Minimising does not shrink the canvas.
- Restore from minimised ignores the requested size once.
- The first-open fit is narrower than the late grid, since it fits what the first look loaded.

## What the run does not show
- **Case 3 left out.** Verbatim line: "FITWINDOW|case3|left out|the filter for a part of the file: ...". The copied driver knows the grid and the column `k` only. It knows no column that keeps part of the file by place, so I wrote no filter. A `k = 0 OR k = 1` filter would give the "parts not drawn" sentence, as in case 1.
- **No margin features in the "all features" tries.** No try had matching features in a margin under the complete sentence, so the run cannot show the false-sentence case. It shows only the missing request.
- **Early rows' places unknown.** I do not know where the early rows lie. The few drawn pixels in the case 1 margin (left 11, right 1 to 2) may be early rows.
- **Row-limit reading is my inference.** Each request without an area ended at 10000 rows. I read that as cut by the row limit, against 25600 rows for `k = 1`. This is my inference, not a stated app fact.
- **No speed claimed.** Every first batch is within the driver's own timings, which are not speeds.

## Pictures
36 files, all in D:/wt-data/fitwindow-1223/logs, canvas-clipped. All 36 are named `<case>-t<n>-<step>.png`, with `rest-small`, `rest-large`, `drag-after`, `drag-small` (case 4), `rest-inspector-closed` (case 5) or `rest-restored` (case 6) as the step name:
- case1-t1 to t3: rest-small, rest-large, drag-after
- case2-t1 to t3: rest-small, rest-large, drag-after
- case4-t1 to t2: rest-small, drag-small, rest-large, drag-after
- case5-t1 to t2: rest-small, rest-inspector-closed, drag-after
- case6-t1 to t2: rest-restored, drag-after

The trial's earlier pictures with the same names were overwritten by the full run.

## Driver
- **Path and size.** D:/wt-data/fitwindow-1223/logs/drive.mjs, 32635 bytes, sha256 ef684d7c7df112cddd3ab2b60c92be6d4d11ab2713b936d6ddc6c2df79c46508.
- **Diff against the copied one.** The diff against D:/wt-data/applypan-1222/logs/drive.mjs is 433 lines. The copy is kept as drive.orig.mjs, sha256 d4f395dec24779e2f94a58f3eddf9c8da4896f92add655dcf7534ceeafecde7c, matching the brief. It keeps the head, the helpers and the stop and log-folder code, and replaces the cases and main.
- **Round 0 and the trial.** The trial's driver is saved as drive.round0.mjs. The trial itself (t-01-trial.log, 92885 bytes, one try of each case) was driver testing. It is not the reported run, and it is where the restore fault showed.
- **Correction round 1.** The edit was at the restore after the minimise. The line `const back = await setWindow(page, ...WIN_SMALL);` became `let back = ...`, followed by a second `setWindow` when the inner size was not 900x700 and an emit line naming the round.
- **My scratch files.** I created `head.part` and `tail.part` in my own logs folder and deleted them after concatenating. Nothing else was removed.

## Holds, exit codes and checks
- **Holds.** Both holds were shared. m-01-hold.txt covered the trial and m-02-hold.txt the full run.
- **Exit codes.** Both runs exited 0. Opening and closing floor checks printed "above floor" for both drives. appfree.sh printed "app free after 0 s".
- **Time.** The full run had 12 tries, within the 2400 s guard.
- **Floor check before the work.** The one-command floor check also printed "above floor" for both drives.

## Log folder, by name only
- **Before.** count=2357, last three names: session-1798035281.log, session-1798035576.log, session-1798035769.log.
- **After.** count=2358, one new name: session-1798036284.log.
- I opened nothing in the folder. No output line named a file under the profile.

## Processes stopped
- **App.** pid 57828, with descendants 56716, 61804, 76600, 57108, 76892 and 64672, all msedgewebview2.exe.
- **Dev server.** pid 84580, with descendants node.exe 20680 and 74888, cmd.exe 77232 and esbuild.exe 82204.
- **After the stop.** `STOP|after|shellProcs=0|listen5180=0|listen9223=0`; a later check of 5180 and 9223 listeners also gave 0.

## Choices where the brief left one
- **Case 3.** I left it out, for the reason above.
- **Inspector.** I used its top-bar toggle button (`aria-controls="region-inspector"`), which was open at the start of every try.
- **Margin.** I took it as the new view's area outside the box printed just before the change, counted by grid constants, plus pixels in the strips outside that box.
- **Pixel counts.** These are pixels, not features.
- **Case 4 drag.** I used 6 px by the copied `dragBy`.
- **Batch times.** Event times come from the page's own clock.

## Log
- **Name and size.** D:/wt-data/fitwindow-1223/logs/t-02-full.log, 207173 bytes, sha256 d6545ba048ba898c477127403597627690f00e2290630792c3744ffd6b1b968d.
- **Other files.** The folder also holds the app log, the dev-server log and the hold files.

REPORT PATH: state/consults/2026-12-23-a-larger-window-after-an-automatic-fit-one-run-of-the-app-tester-report.md

No call was refused.

---

The custodian's note, not the tester's words: the report of the one run of the app that ADV-2026-12-23-13 item 8 and ADV-2026-12-23-16 item 7 order, whole, as it arrived (11445 bytes, sha256 3a0f8fbb0d9d3e987ea8769221e1d4a9171cb0a1cffa32cead52df3e6ca9762b). In no try did a feature that passes the filter lie in the margin, so the run shows the missing request and does not show the sentence being false. By ADV-2026-12-23-24 there is no second run: the architect writes a short paper from the code, and the advisor grades after it.
