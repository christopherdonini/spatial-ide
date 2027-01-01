A COMPLETE SENTENCE ON A MOVE, in the app at 4d371da6444924d8ecf8a5b8e31714ec52ac24b4: base A PASS B PASS C PASS D 2; head A PASS B PASS C PASS D 2; E printed yes; layout PASS; unplaced-rows 5 passed 0 failed; regression with FIND PASS; picture complete-sentence-on-a-move-head.png; VOID 0; windows lost none.
This is the SECOND try. The first ended before any suite ran, because drive D went under its floor while the app was compiled (your reading); its build folder is gone.

REPORT PATH: state/consults/gates/2027-01-01-a-complete-sentence-does-not-outlive-a-camera-change-runs-tester-report.md

ONE THING BEFORE THE PICTURE GOES TO THE HUMAN: it does not show the change. The base picture and the head picture are byte for byte the same. Neither shows the sentence. See PICTURE.

RUNS (UTC 2027-01-01; logs in D:/wt-data/cs2-0101/runs2/logs)
1. npm run build: 14:56:22Z to 14:57:16Z, exit 0.
2. Warm-up: 14:57:17Z to 15:10:28Z, exit 0. "page up: true", "the window stayed: true".
3. New suite, base: 15:10:32Z to 15:14:09Z, exit 0. "==== at base: PASS A,B,C; FAIL ; VOID ; recorded D,E,E ===="
4. New suite, head: 15:14:15Z to 15:15:56Z, exit 0. "==== at head: PASS A,B,C; FAIL ; VOID ; recorded D,E,E ===="
5. layout: 15:16:03Z to 15:17:15Z, exit 0. PASS: OPEN, E-KEYS, E-FIELD, E-LANDMARKS, E-FOCUS, E-FIT, E-FLOOR, RESIZEQ, E-REOPEN, FILL, E-SCALE, FIXTURES; BURST recorded, not asserted (printed PASS).
6. unplaced-rows (whole run): 15:17:22Z to 15:19:04Z, exit 0. E1 to E5 PASS; "5 passed, 0 failed, of 5 steps run"; both files unchanged.
7. regression: 15:19:08Z to 15:24:08Z, exit 0. PASS: A1', A3', A4', A5'/A6', A7', A8', A9', K6, K7, CURSOR', FIND', MP', PT', LN', B2'/B3', ABSENTCRS', C2'/C3'; NET' INFO. FIND' printed that .residency-status "settled to" "Showing all features in view. 99 features loaded, including any outside the view."
Window: no closed-page words in any log, and each run reached its end.

THE NEW SUITE'S STEPS (positions are entry numbers in the page console, restated from the printed lines)
A, drag onto new ground. Base: the line goes at 15, after the last view-state line (10). Head: at 3, before the last view-state line (11). Both: 18 tile requests, all after the drag's last view-state line; the complete sentence is back at 222 (54019 features).
B, wheel in: both, no change of the line, no tile request.
C, drag back: both, no change, no tile request.
D, ten wheel turns out: count of changes, base 2, head 2. Both: removed, then "Filling has finished for this view — some areas were not loaded; pan or zoom to load them." Base removal at 16, head at 2. 515 tile requests each.
E, double click: view changed true, focus on the map true; reports base 12, head 10. ArrowLeft: the same two; reports base 11, head 9. In E the line holds the not-loaded sentence from D, and in BOTH columns it goes only after the first tile request (head: double click removed at 15, first request 10; arrow 14, first 9). The report counts differ between the columns; I do not know why.

SECTION 5 OF THE FORM
- Base reds and six green guards, and all green at head with the whole suite: unit tests, not run by me, not judged.
- Same requests at base and head: met as far as the count of tile request lines goes (A 18/18, B 0/0, C 0/0, D and both E 515/515). Which tiles is not compared.
- Disproof cases seen in the app: none. A head has one removal in the drag. A sentence of 2.3 (not loaded, step E) stayed until the plan. W2 is not exercised.
SECTION 7 STOPS
- Head more changes than base in D: not met as a stop (2 and 2, neither VOID).
- A present test, fixture or checking script would have to change: not seen; all three older suites pass as they stand.
- The other stops are not something these runs show.
SECTION 9: the line goes during a drag onto new ground and is back at rest (A head); it stays while zooming in (B). The plain look is not read by the suite.

THE BUILDER'S LIST ("unproven" under THE SUITE)
1. Console text "bbox: Object": matches (18 requests in A, 515 in D).
2. The drag reaches new ground: yes, both columns.
3. A recentre adds no misleading view-state line: none seen (11 view-state lines in A for ten steps and the release, 10 in D for ten turns). Whether a recentre happened is not recorded.
4. Opening the same file twice: admitted; both columns reached the picture.
5. Focus on the map: true in all four E lines.
MAIN'S NEW QUESTION: MP' of regression and E5 of unplaced-rows open through openOverChanges, which throws if no question comes; both passed. The opens of the new suite and of layout were admitted with nothing answering, so none stood there.

PICTURE: D:/wt-data/cs2-0101/runs2/out/head/complete-sentence-on-a-move-head.png, about 0.2 MB. While the button is held: the parcels are pulled down with empty ground above; the status bar holds the source watch text and the scale bar, and NO residency sentence. No name of a person, an account or a profile folder stands in it (the Layers row shows a cut path under C:\dev). The base picture (out/base) is identical, so at the base the line had gone too when it was taken. My inference, not established: the suite captures 100 ms after the last step, and the capture itself comes after the 120 ms wait has ended, so the base's plan had already removed the line. The picture is not judged, so I ran nothing again. It cannot show before and after.

BUILD: new, empty folder D:/wt-targets/cs2-b-0101. Proofs: program time 15:10:14Z lies inside the warm-up; 29 files naming spatial-ide-shell in the list under debug; libduckdb-sys output shows CXX_x86_64-pc-windows-msvc = Some(clang-cl), no None.
Program time: absent before npm run build, after it, and before the warm-up; 15:10:14.691Z after the warm-up and before run 3; 15:12:32.431Z after run 3 (the one change the order allows, floor read directly after); the same before and after runs 4 to 7.
Base column: the two files have object ids c9618a6d and 84004bb6 at 17d7f2abe and at 58de8efac (git rev-parse), and hash-object printed those two in the base column. The staged diff named the two alone; put back, status empty; head ids 1c20c22d and c59fb75e in the head column.

HOLD: asked 14:56:19Z, begin 14:56:22Z, end 15:24:17Z, released (exit 0). machinehash 0.
FLOOR: held on both drives at every reading: the start, after npm run build, after the warm-up, after each of runs 3 to 7, last of the hold, and again at 15:24:56Z.
LEFT: nothing running (appfree free at 15:24:56Z). The new suite and unplaced-rows ended their own apps; layout's and regression's were ended by their launch ids with their trees (8916, 21284). Checkout at 4d371da64, status empty. No refusal, no second run. app.log was 0 bytes in every run, so I say nothing about panic lines.

DEPARTURES
1. For point 6 I added look.mjs (read-only look and picture when a suite ends non-zero and leaves its app open) and one line in env.sh that calls it. It never ran.
2. Each git checkout is a line of its own inside the hold's one script, not a separate call.
3. The two unplaced files I copied in the first try into the checkout's ignored target/fixtures/manual-walkthrough were used and are still there; e2e/out (ignored) holds the runs' files.
4. regression's FIND' step itself reads the app's session log under the profile (its own code). I opened nothing there.

NOT SHOWN: the order of painting; the plain look; the difference in a picture; W2, failed, over-budget and stopped sentences; a screen reader; macOS or Linux; any speed.
HARNESS (role file): real app and DOM, files opened through the product's test hook; each claim above is from a log or picture in runs2; no results file written; every step printed a verdict, so each reached its read. Model observed claude-sonnet-5-6, variant tester-high; no context handoff that I know of.

No call was refused.

---

*Filed by the custodian as the tester gave it, unchanged.*
