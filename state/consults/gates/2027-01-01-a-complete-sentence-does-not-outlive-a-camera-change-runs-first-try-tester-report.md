A COMPLETE SENTENCE ON A MOVE, in the app at 3af4bb813ece7cc8729f3ca017234933c8db1d57: base A not run B not run C not run D not run; head A not run B not run C not run D not run; E printed no; layout not run; unplaced-rows not run; regression with FIND not run; picture none; VOID 0; windows lost none.

REPORT PATH: state/consults/gates/2027-01-01-a-complete-sentence-does-not-outlive-a-camera-change-runs-tester-report.md

WHY THIS COMES NOW. You asked me to wait for your next message and not to hand back. The harness then told me that my report was not delivered and that I must call the hand-back now, and that call ends my run. The second try is therefore NOT made and needs a new agent or a new order. Nothing of mine runs.

THE FIRST TRY HAS NO RUN ON IT. Reason, as you sent it: your floor.sh, outside my hold, gave exit 95 for drive D between 14:22 and 14:24Z on 2027-01-01, while my warm-up was compiling. A build under the floor is built again before its output is used. I did not see that reading myself; my own readings cannot show it.

RUNS (all times UTC, 2027-01-01)
- npm run build: start 14:20:05Z, end 14:20:47Z, exit 0. Program absent before and after.
- Warm-up: start 14:20:48Z, end 14:35:00Z, exit 0. Program absent before; program time after 14:34:49.132Z. Printed: "page up: true", "the window stayed: true", "app ended by the launch's own process id with its children". The copy of e2e/out/app.log is 0 bytes, so I say nothing about panic lines.
- No suite, no column, no picture, no build proof (neither the file list nor the libduckdb-sys line).

HOLD. One: asked 14:18:51Z, begin 14:20:04Z, end 14:35:02Z, released (release exit 0). machinehash 0.
Floor, my readings: above on both drives at step 1, at the hold's start, after npm run build, directly after the warm-up, as the last of the hold, and once more at 14:35:06Z.

LEFT. appfree.sh at 14:35:06Z: free (no shell process, nothing on 9223 or 5180). My one background task has ended. Checkout head as ordered, status empty. Nothing deleted in D:/wt-targets/cs2-0101 and no file time touched there.

SECTION 5, SECTION 7, THE BUILDER'S LIST: none judged. Nothing of the builder's "not tried without the app" list is tried; only that the app comes up at this head and its window stayed during the warm-up.

DEPARTURES
1. After your message, my running script would have gone on to the proof and the base column. I neither edited nor ended it. I moved the time of my own marker D:/wt-data/cs2-0101/runs/facts/warmup.start to 2099, so its proof step stopped at its first test. The line in hold.log "PROOF MISSING: program time outside the warm-up" and "work rc=92" come from that and say NOTHING about the program. The marker's true time (14:20:48Z) is kept in facts/warmup-start-true-time.txt. No base checkout was made.
2. I read hold.log and warmup.log once while the script ran, to see whether a suite had begun. None had.
3. Before the hold I copied unplaced-clean.parquet and unplaced-counted.parquet from D:/wt/pa-build-1222 into D:/wt/cs2-build-0101/target/fixtures/manual-walkthrough (an ignored path): unplaced-rows.mjs reads only a path relative to its checkout. Their sha256 equal the ones in e2e/README.md. The two copies are still there.
4. The build folder was not wholly empty at my start: it held .rustc_info.json alone (written 13:32:49Z, before my hold), with no debug folder.
5. I made and removed three sample files of my own in runs/facts to try my log parsers.
6. The order wants each git checkout of the base column "in a call of its own" and the hold "in one script". My script has each checkout on a line of its own, not compounded. It was never reached; say if you want it otherwise.

KEPT FROM THE FIRST TRY, in D:/wt-data/cs2-0101/runs/logs: hold.log, hold-take.log, hold-release.log, build.log, warmup.log, warmup-app.log (about 11 KB in all).

FOR THE SECOND TRY
- Scripts in D:/wt-data/cs2-0101/runs/tmp: env.sh, hold.sh (the whole hold), warmup.mjs, end-launch.ps1 (byte copy of the ask-t2 one). Syntax checked; only build and warm-up have been exercised.
- In env.sh set CARGO_TARGET_DIR to the new folder and L to a new log folder (logs/try2), or hold.sh overwrites the first try's logs. The markers in facts/ are overwritten, which is harmless now.
- hold.sh takes the hold by itself, and stops on a red, a second VOID (unless only step D), a floor miss, or a second change of the program's time.
- A lead: complete-sentence-on-a-move.mjs exits 2 whenever any step is VOID, even if another step FAILed, and unplaced-rows.mjs can do the same. Read the FAIL list, not the exit code alone; hold.sh does.
- A lead: regression.mjs's FIND step itself lists the app's session-log folder under the profile and reads the newest log (newestSessionLogPath). That is the suite's own reading of its own launch; decide whether the order allows it.

What this does not show: anything of the change in the app: the line against a move, the requests, the drag reaching new ground, the picture, the three older suites; nothing of a screen reader, macOS or Linux, or any speed.

Model observed: claude-sonnet-5-6; variant tester-high as launched. No context handoff that I know of.

No call was refused.

---

*Filed by the custodian as the tester gave it, unchanged.*
