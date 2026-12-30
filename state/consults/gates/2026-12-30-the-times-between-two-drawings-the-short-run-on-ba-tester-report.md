Q4 ON BA, THE SHORT RUN at 18c3125f0: ended 0; counts only; fit 0, arrival 7, move 93, other 0, silent 0, together 100 of 100 frames; move gaps with a plan's line 0; layer count reached 255 no; something the table does not fit no; window stayed yes.

REPORT PATH: state/consults/gates/2026-12-30-the-times-between-two-drawings-the-short-run-on-ba-tester-report.md

STEP 4 (2 counted trials, 22 steps; the warm-up is not kept)
- The sum of the kinds equals the frames; per Amendment 1 item 5 that proves nothing about the split.
- Largest layer count, warm-up included: 42.
- Steps at the ceiling for stamps: 0 of 22.
- Drags: 10. With more than three move gaps: 9, giving 63 move gaps after each drag's first three. The tenth (trial 1, pan-northeast) has 3 move gaps, then 7 arrival gaps.
- Lines kept: tile-ingest 902, batch 902, viewport_query 526, stream-issued 526, view-state 122, candidate-residency-status 59, layers 4. Also [stall-obs] spans 4 and metrics lines 125. No tile-view-budget, and no unnamed kind.
- Move gaps hold view-state only (93). Arrival gaps hold tile-ingest 22, batch 22, candidate-residency-status 7, view-state 7, viewport_query 1, stream-issued 1.

SEEN, TO READ BEFORE THE TIMED RUN (no cause named; I count none as a gap outside the table)
- The row fit is empty: each fit, zoom-to-layer and zoom step has one drawing, so no gap. All 100 gaps come from the five drags (11 drawings each).
- Most arrival lines lie in no gap: after a step's last drawing are batch 880 of 902, tile-ingest 880, viewport_query 525 of 526, stream-issued 525, candidate-residency-status 52. Before a step's first drawing: view-state 22, layers 4.
- No gap is touched by a [stall-obs] span, so the "covered" lines have nothing in them.

APP
- All three trials ran to the end; no call answered page or browser closed. I did not look at the window.
- This launch's app output (3 lines) and the copied session log: panic lines 0, the "Interrupted!" line 0.
- After the run: no app process, ports free. Worktree clean, HEAD at BASE.

BUILD
- npm ci not run (lockfile check: 0 differences). npm run build and build:measure ended 0.
- The log compiles spatial-ide-shell and not DuckDB, so the CXX check does not apply.
- Exe: D:/wt-targets/canvasfree-base-1226/release/spatial-ide-shell.exe
- Its time is 2026-12-30T19:00:57Z, inside this build (18:57:03Z to 19:01:02Z).
- sha256 2492e6f35c7ec39f118ac68e0f448ac585af7b52db814551fd73c5a2e41f54c9 (the one there before began 65613882).
- BA's sha256 was equal before and after the run.

HOLDS (both released; the floor held)
- Build: asked 18:56:59Z, held 18:57:01Z to 19:01:05Z.
- Run: asked 19:01:22Z, waited its turn, held 19:14:26Z to 19:21:58Z (run 19:14:31Z to 19:21:48Z).

DEPARTURES
- At the start I read C:/dev/spatial-ide/.claude/agents/tester.md, as my agent definition orders, though that tree is off limits to this task. One read, nothing changed.
- I listed D:/wt-data/tools and BA's folder (outside my two places) and read the three tool scripts.
- TMP and TEMP were set to my tmp folder in both holds.
- I put time limits on build:measure and on the run; neither was reached.
- I copied this launch's part of the worktree's e2e/out/measure-app.log (ignored by git) into short-BA/. It holds a profile path, so do not file it as it stands.
- appfree.sh was also run once after the release, read-only.

NOT DONE
Part B, and anything for it. No tracked file changed, no results file written, no figure quoted.

ROLE LINES
- Model observed: claude-sonnet-5-6, in the high-effort variant of tester. No context handoff.
- Harness: the script reads the page's own boundary under real input; the counts above come from its output and q4-gaps.json; the script reached its end and its count line.

FILES, under D:/wt-data/ft-run-1230/
- short-BA/q4-gaps.json, the session log copy and measure-app.log
- logs/build.log, logs/run-hold.log, logs/short-BA.log (the last holds times; none is a result)
- counts.mjs and counts2.mjs (read-only counting on the committed gapKinds.mjs), build-hold.sh, run-hold.sh, lockcheck.mjs

No call was refused.

---

*Filed by the custodian as the tester gave it, unchanged.*
