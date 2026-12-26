WHAT BRINGS THE VIEW BACK after a Cancel and a move, at a0dc4da81: zoom in yes, zoom out no, a move of 60 in 100 no, Apply again yes, the file opened again in part, a second Cancel and a move no; valid starts 2 of 2 (3 made) for zoom in, 2 of 2 for zoom out, 2 of 2 (3 made) for the move, 2 of 2 for Apply again, 2 of 2 (4 made) for the file opened again, 2 of 2 for the second Cancel; the state lasts by itself yes; warm-ups 0; processes stopped no (none was left to stop); floors held yes at every hold start, with one stop: after hold 1 D: read under its floor and hold 2 waited until the custodian made room; B7 (late Cancel): 2 valid of 2 made, both presses found 1 in flight and queue 0 BEFORE any tile had brought rows (see B7)

**Identity and instrument.** I observe myself running as Sonnet 5.5 (claude-sonnet-5-5), with no override and no handoff. The code is D:/wt/cancel-runs-1224 at a0dc4da81b03185f491033ae9c77a37fa8ba62ac, a commit of main. Main has moved since: in the shell only the summary of an opened file and the protocol literal changed, in the renderer nothing. This is said once. The figures are page clocks in ms on a busy shared laptop. They show an order, not a speed. No usage figures are at hand.

Failure classes for this harness:
- The driver uses the real interface: real clicks on Apply and Cancel, real mouse drags, real wheel notches. The exceptions are the file opens (B5 and every start), which use the e2e `openPath` hook, and the Enter key (not needed, since Apply could be clicked).
- Every result claim points to t-03-hold1.log, t-07-hold2.log or t-10-hold3.log, and all three exist.
- Every line below describes this commit.
- Every valid start reached its printed result, not only its setup. The "VERDICT" words are mine, read from the lines.

**Table of starts** (the first column is the label in the log)

| start | outcome | note |
|---|---|---|
| control-s01 | valid | state reached |
| B1-s01 | valid | |
| B1-s02 | VOID | the Cancel press found in flight 1, queued 118. The state did not hold: 20 s later the line read "Showing all features in view. 25600 features loaded, including any outside the view.", with queued 0 and 110 of 160 drawn. Not a render-budget void. |
| B1-s03 | valid | |
| B2-s01, s02 | valid | |
| B3-s01 | valid | |
| B3-s02 | VOID | the press found in flight 0, queued 117. The line then read as in B1-s02 (25600 features, queued 0). Not a render-budget void. |
| B3-s03 | valid | |
| B4-s01, s02 | valid | |
| B5-s01 | valid | |
| B5-s02 | VOID | the press found in flight 0, queued 117. The line read "Showing all features in view. 25600 ..." with queued 0, 110 drawn. |
| B5-s03 | VOID | the press found in flight 0, queued 118. Same outcome as B5-s02. |
| B5-s04 | valid | |
| B6-s01, s02 | valid | |
| B7-s01, s02 | valid | |

No void was the render-budget kind (queue 0, nothing in flight, budget line), so none is printed whole.

Reached state in every valid start of B1 to B6: in flight 0 for the last 10 s, queued 121 or 122, 109 of 160 cells drawn, and Cancel and the Jobs row standing. The line was "Showing N features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail.", with N = 10490 or 10235.

**Control (1 of 1).** I waited 90 s with no act. The line, the queue (122), the drawn count (109) and the Cancel button did not change, and no area request was made. The state lasts by itself. The user sees a half-empty view with Cancel still showing, and nothing happens.

**B1 zoom in, one notch (deltaY -300): yes, 2 of 2** (s01 and s03; values for s01/s03).
- Area requests: 48 and 48, from +182/+172 ms to +10.1/+12.4 s. Rows 8936 in both. In flight peaked at 3 and 2.
- Queued fell from 45 at the first sample to 0.
- Drawn went 109 → 130 of 160. The count went 10235 → 19171.
- Cancel and the Jobs row were gone. The wait ended after 15.8 s and 18.2 s.
- Texts after the act: at about +190 ms the line element was empty (null). Then, at +10.7 s and +13.2 s, verbatim: "Showing all features in view. 19171 features loaded, including any outside the view."
- Text before: "Showing 10235 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail."
- The user sees the view fill in about 10 s and the budget sentence go away.
- Reverse (zoom out again): the unfilled state returned. Three area requests were made. Queued was 71 and in flight 0. The line read "Showing 19171 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail." at +0.2 s, then "Showing 19426 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail." at about +0.6 to +0.9 s. 109 of 160 were drawn, and Cancel and the Jobs row were back.

**B2 zoom out, one notch (+300): no, 2 of 2.**
- Three area requests came at about +170 ms and no rows arrived.
- Queued went 121 → 496. Drawn went 109 → 36 of 160. The line did not change: "Showing 10490 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail."
- Cancel and the Jobs row stood.
- Reverse (zoom in again): the earlier picture came back (109 drawn, queued 121), with no area request and no new line.
- The user sees less of the map than before and nothing fills.

**B3 move of 60 in 100 of the canvas width: no, 2 of 2.**
- Three area requests came at about +360 to +375 ms and no rows arrived.
- Queued went to 125. Drawn went 109 → 30 of 160, a strip on the right. The line did not change.
- Reverse drag: 3 area requests and 739 rows. The line changed to "Showing 10748 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail." and then "Showing 11229 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail." (s01), or 10493 and then 10974 (s03). This is "in part" for the reverse move only.

**B4 Apply pressed again, the filter text untouched: yes, 2 of 2.**
- The Apply button was present and enabled (rect 956,696,49,21, text "Apply", filter text "k = 1"). A real click worked, so Enter was not needed.
- Area requests after the click: 140 (s01 and s02), starting at +989/+625 ms and ending at +16.8/+15.3 s. Rows 25600 in both. In flight peaked at 3, queued at 137.
- Texts: at +42/+58 ms the line element was empty (null). Then at +16.8 s (s01) and +15.3 s (s02): "Showing all features in view. 25600 features loaded, including any outside the view."
- Drawn went 109 → 100 of 160, because the fill is of the whole file. The count went 10490 → 25600.
- Cancel and the Jobs row were gone. The wait ended at 22.1 s (s01) and 20.7 s (s02).
- The user sees the view start again and fill to the full count in about 16 s.

**B5 the same file opened again with no reload: in part, 2 of 2** (4 starts made, 2 void).
- `openPath` answered {"kind":"admitted"}.
- The act began at the call. The first area request came at about +11 s (s01) and +14 s (s04), because the open itself took that long.
- Area requests: 19 (s01, s04). Rows 400000 in both. In flight peaked at 3, queued at 137.
- Texts: null, then at +21.8 s (s01) and +25.7 s (s04), verbatim: "Showing 400000 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling is paused until the next pan or zoom."
- That is not the "all shown" state: queued stayed 121, in flight 0, 28 of 160 drawn (before: 109), and Cancel and the Jobs row stood.
- The fill stops with "Filling is paused until the next pan or zoom."
- The user sees the view reload and show 400000 features with a small part drawn, with the Cancel button still there. It is not a view that is filled.

**B6 a second Cancel, then the first small drag again: no, 2 of 2.**
- The second click on Cancel was real (the page counted 2 clicks). The text at +80 ms was "Filling stopped — showing 10235 features already loaded; the rest of this view was not loaded." (s01) and the same with 10490 (s02). After the drag, at about +3.57 s, the line returned to "Showing 10235 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail." (s01) and the 10490 text (s02).
- After the second move (the drag, at about +3.1 s): 3 area requests came at +3558 to +3559 ms (s01) and +3562 to +3564 ms (s02), counted from the Cancel click. No rows arrived: 0 tile-ingest lines in both starts.
- In flight peaked at 3 and queued stayed 121 (s01) and 120 (s02).
- Drawn went 109 → 90 of 160. The count stayed 10235 (s01) and 10490 (s02).
- Cancel and the Jobs row stood. The wait ended after 5.4 s and 5.5 s.
- The split into "after the second move" is by time from the click (the drag came about 3.1 s after the click). Because the first Cancel's effect and the second one's lie before it, all three requests are after the drag.
- The user sees the line change back from "stopped" to the budget sentence and the view stay half empty.

**B7 late Cancel, then two small drags: both valid, but see the moment.**
- Both presses found in flight 1, queued 0 per the rule: B7-s01 [1, 0], B7-s02 [1, 0]. The snapshots show tileIngestLines 0 and streamIssuedSinceAct 1 at the press. The moment caught was the first load (in flight 1), before any tile had brought rows, not the end of a fill. So the driver caught "queue empty, 1 in flight" at the start of the fill.
- 3 s after the press, the line was "Filling stopped — showing 0 features already loaded; the rest of this view was not loaded." with 0 of 160 drawn, queued 0 and in flight 0. Cancel and the Jobs row were gone.
- First drag (111 css px), s01:
  - Area requests 16, from +376 ms to +4011 ms. Rows 2020 (5 tile-ingest lines). In flight peaked at 3, queued at 77.
  - Texts, verbatim: "Filling stopped — showing 0 features already loaded; the rest of this view was not loaded." (before), then null at +387 ms, then at +4888 ms "Filling has finished for this view, but part of this view failed to load; pan or zoom to retry."
  - Drawn went 0 → 130 of 160. In flight 0, queued 0. Cancel and the Jobs row were gone. The wait ended after 9.9 s.
- Second drag (same size), s01:
  - One area request at +428 ms, 0 rows. Texts: null at +435 ms, then at +554 ms "Showing all features in view. 2020 features loaded, including any outside the view."
  - Drawn went 130 → 110. The wait ended after 5.5 s.
- First drag, s02:
  - Area requests 13, from +364 ms to +1556 ms. Rows 1600 (4 tile-ingest lines). In flight peaked at 3, queued at 77.
  - Texts: "Filling stopped — showing 0 features already loaded; the rest of this view was not loaded." (before), null at +374 ms, then at +1775 ms "Showing all features in view. 1600 features loaded, including any outside the view."
  - Drawn went 0 → 130 of 160. The wait ended after 6.7 s.
- Second drag, s02:
  - 0 area requests, no change of line ("Showing all features in view. 1600 features loaded, including any outside the view."). Drawn went 130 → 110.
- In both starts the view filled by itself after the first move. The user sees an empty view after the late Cancel, which fills by a small move. In s01 one of the loads failed, shown as the "failed to load; pan or zoom to retry" line, and the next move cleared it.
- I make no cause claim.

**What the run does not show**
- Why the late press, at the first load, left 0 features. The driver did not catch a press later in a fill, because the queue is empty before any tile has brought rows. A press later (1 to 3 loads in flight after rows have arrived) was not caught in 2 starts. I did not try more because both starts were valid by the rule.
- One notch only for B1 and B2, and the centre only. One control only.
- Whether B4 (Apply again) restores the fill the same way each time: 2 of 2 only.
- The 400000-feature reload of B5 was seen in both valid starts. It is a different view from the one before.
- The two voids per act that began at B1-s02, B3-s02, B5-s02 and B5-s03 show starts where the Cancel press did not leave the state. They are not explained.
- Page-trace area requests, not kernel ones.

**Driver and its changed parts.** The driver is a modified copy of drive-cancel4.mjs (sha256 17af702f…2ffd28bd, read only).
- drive-back.mjs (holds 1 and 2): 24100 bytes, sha256 f8fd6e0c14af060c7ab253e289ca221305aa0e4f1ae174de919955a09f8d8f4f. It was used unchanged in hold 2, with only the act list changed on the command line.
- drive-back7.mjs (B7): 28404 bytes, sha256 5449322c09c7553b2039ab8bfc3f443a49a6cb3ddb3a3b17c3de4fd37df0a38c. The added lines are 63, a new function `oneStart7` and one line at the head of `oneStart` (`if (act === "B7") return oneStart7(page, label);`), as `diff drive-back.mjs drive-back7.mjs` shows. The new function waits for queue 0 with 1 to 3 in flight and Cancel standing, clicks it, records what the press found, then makes the first drag (111 css px), waits, prints, and makes a second drag of the same size.
- Instrument faults mended: 0.

**Pictures.** All are in t. The prefix is pic-h1- (hold 1), pic-h2- (hold 2) or pic-h3- (hold 3), then start label and `-reached`, `-after-<act>` or `-after-drag1`, with `-window` for whole-window versions. Examples: pic-h1-B1-s01-reached.png, pic-h1-B1-s01-after-B1.png, pic-h2-B4-s01-after-B4.png, pic-h3-B7-s01-after-drag1.png, pic-h3-B7-s01-after-drag2.png.

**Commands and exit codes.** All in the brief's hold form, one Bash call each.
- t-01-before.txt: check.sh rc 0.
- Hold 1: run-02-hold1.sh, 110 min, log t-03-hold1.log (55135 bytes), rc 0, holds' notes in m-02-hold.txt. After it, floor.sh read "/d UNDER floor" (rc 95), including in t-05-after.txt. That was the floor stop; hold 2 was held back until the custodian made room.
- Hold 2: run-04-hold2.sh, 90 min, log t-07-hold2.log (43072 bytes), rc 0, notes in m-06-hold.txt. Floor above before and after, `app free after 0 s`.
- Hold 3 (B7): run-08-hold3.sh, 70 min, log t-10-hold3.log (15711 bytes), rc 0, notes in m-09-hold.txt. Floor above before and after, `app free after 0 s`.
- Closing check t-11-after.txt: HEAD a0dc4da81b03185f491033ae9c77a37fa8ba62ac, status empty, file hash d87b65d8…41, floors above (rc 0), no spatial-ide-shell.exe, no listener on 5180 or 9223.
- The hold lines show that in hold 1 the machine was waited for behind another holder, in hold 2 and hold 3 the hold was granted at once.

**Processes stopped.** None. The driver stopped its own app after each run. A command-line search for processes holding cancel-runs-1224 or cancel-back-1225 found none after each run. I killed nothing and touched no other pid.

**Files copied.** appout-h1-app.log, appout-h2-app.log and appout-h3-app.log, all empty (0 bytes), copied from the worktree's e2e/out by the driver. No report files existed. None of the launches rebuilt the database.

**Choices I made where the brief left one**
- Reached state is matched by the regex on the earlier run's sentence, with in flight 0 over the last 10 s and queued above 0.
- The control was one start.
- -300 is zoom in and +300 zoom out (the view's zoom value went from -5.30 to -4.37 for -300).
- B3 drags right by 60 in 100 of the canvas width and its reverse left.
- B6's second Cancel is followed after 3 s by the first drag.
- For B6's "after the second move" I split by time from the click (see B6).
- For B7 the press waits for queue 0 with 1 to 3 in flight, polling by animation frame, with no condition on rows having arrived. That is why the press came at the first load. A stricter reading ("after rows arrived") was not tried.
- Hold lengths 110, 90 and 70 min.
- I wrote drive-back7.mjs as a copy so hold 2 ran the unchanged file.

**Departures from the brief:**
- The run needed three holds and not two, because of B7. Hold 2 was started after the floor stop.
- For B6 the second-move figures are split by time from the click, not by a separate print.
- The B7 presses were valid by the rule but came at the first load, before rows had arrived.
- I otherwise followed the brief. The time limit was not reached.

REPORT PATH: state/consults/2026-12-25-after-a-cancel-and-a-move-what-brings-the-view-back-tester-report.md

No call was refused.

---

The custodian's note, not the tester's words: filed whole as it arrived, (16227 bytes, sha256 db5fa08366c50714cb388ce9120c01e11729938bab27563f2357b9c4b08386b9). This is the run of ADV-2026-12-25-01 item 4 and ADV-2026-12-25-06 item 5. By the driver's own printed records of the press, in the starts that reached the state a tile was in flight at the press; in three of the four that did not, nothing was. The start in which the line said that a part of the view had failed to load (B7-s01) is a lead of its own: its cause was not printed.
