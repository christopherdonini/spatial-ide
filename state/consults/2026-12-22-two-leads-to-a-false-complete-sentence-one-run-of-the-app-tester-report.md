LEADS IN THE APP: files exit 0, app exit 0, correction rounds 0 and 3; C: attempts 30, drags that landed inside a fill 24 (by my crude definition, see below), complete sentence with cells of the view not drawn 0, still so after a small drag none seen; A: the line after the failure "Filling has finished for this view, but part of this view failed to load; pan or zoom to retry.", after a drag that keeps the tiles "Showing all features in view. 13758 features loaded, including any outside the view.", cells not drawn then 582 (of 3360 centres in view), asked for again no (by page request events; cannot say about the kernel side); processes stopped yes; floors held yes

Model: I observe myself running as Sonnet 5.5 (claude-sonnet-5-5). No model override. No context handoff. No usage figures at hand.

**Four failure classes, as they apply to this harness**
- Interface: the product's own app (debug shell exe, started in place), driven over CDP through its page, its own openPath hook, real mouse drags and wheel notches, its status bar read as text. The files are opened and streamed by the engine's own `Dataset` API. Read-only hooks used: e2eReadWorkspace (view), capturePixels (cell sampling), the in-flight and queued counts, getResidencyArm.
- Result claims: every number below is in D:/wt-data/leads-app-1222/logs/t-06-app.log (the reported run) or t-02-files.log (the files).
- Operator-facing lines: every status sentence is a byte copy from the status bar at this commit (app built 2026-12-21; the app's worktree is at 5fb5612fe).
- Reaches its assertion: nothing is asserted. Each step printed its own lines, and every attempt (30 of 30) and every B view printed.

**Step 1: the files** (maker run exit 0, build exit 0; 165 x 165 grid, pitch 100 m, round cells of 80 m, 64 corners each, 1,742,400 corners)
- G.parquet: bytes 29471822, sha256 33f147daa230568f493a67f313f2325a9d4a252fcbe1f38c71a3b0f3f40d7d39, rows 27225, row groups 6 (5000 x 5, 2225). Open Ok; identity source file:id, verified at open over the full file; covering usable (bbox xmin/ymin/xmax/ymax). Stream, all rows: 36 batches (49, 199, then 799 x 33, 610), 27225 rows, END clean.
- B.parquet: bytes 29471881, sha256 92e37a2d3223ef1c50d51f0036ec42df54d1cce5e57245307e86e0fda19cf4b9, rows 27226, row groups 6. One extra last row (id 27225, cell text "broken", WKB cut to 21 bytes, box that of cell r82c82). Open Ok; identity file:id; covering usable. Stream, all rows: 35 batches, 26615 rows, then END Err (paraphrase of the printed Display) "wkb: truncated: wanted 8 bytes at 21". A 10 km box around the middle: 14 batches, 9836 rows, then the same Err. A 90 m box on the middle cell: 0 batches, then the Err. A 5 km box at the lower left: 5 batches, 2601 rows, END clean. So the broken stream delivers batches then fails, the shape lead A needs.

**Step 2: lead C, 30 attempts** (G, fresh page reload and open each time, then Zoom to layer and 2 wheel notches to 9.42 px cell width; 3416 to 3420 cell centres in view; every drag by a third of the canvas, 668 x 712 css px; moment = ms after the last wheel; the control's fill, last change after the last wheel, was 929 ms, a driver-side figure only to place the drags, not a speed)
Every one of the 30 settled lines was "Showing all features in view. N features loaded, including any outside the view." with 0 cells not drawn. N by direction was constant: right 11168, left 11189, down 12680, up 10937. So the false sentence did not show in any attempt.
Cells in view / drawn: right 3416/3416, left 3416/3416, down 3420/3420, up 2451/2451 in every attempt.
Attempt: moment ms, direction, landed:
1: 25 R t; 2: 234 L t; 3: 462 D t; 4: 672 U f; 5: 887 R f; 6: 172 L t; 7: 386 D t; 8: 608 U f; 9: 824 R f; 10: 110 L t; 11: 330 D t; 12: 547 U t; 13: 768 R t; 14: 48 L t; 15: 264 D t; 16: 487 U t; 17: 698 R t; 18: 914 L t; 19: 204 D t; 20: 419 U t; 21: 634 R t; 22: 856 L t; 23: 140 D t; 24: 363 U t; 25: 584 R f; 26: 805 L t; 27: 78 D t; 28: 309 U t; 29: 516 R t; 30: 729 L f. (R/L/D/U = content dragged right/left/down/up; t/f = landed.)
- "Landed" is my own definition: at the drag's start the status bar was not one of the settled sentences, or the in-flight stream hook or the queued-tile hook was above 0. I did not verify that a drag landed while a tile that shares a feature with a leaving tile was still streaming, so 24 landings are not 24 tests of lead C's exact condition. The hooks were read without enabling the residency instrument, so they may read 0 by design.
- No attempt hit, so no pictures and no small-drag or zoom follow-ups were made for C (the driver code for them ran on no input).

**Step 3: lead A (B)** (placing drag dy=612 css px brought the broken box into view; then the control zoom; views are settled by 3 s of quiet in status text, request count and render trace)
| view | status line | cells in view | drawn | not drawn | requests so far |
| 1 settled after placing | "Filling has finished for this view, but part of this view failed to load; pan or zoom to retry." | 3420 | 2838 | 582 | 9606 |
| 2 drag 8 px right | "Showing all features in view. 13758 features loaded, including any outside the view." | 3360 | 2778 | 582 | 9606 |
| 3 drag 8 px down | same sentence | 3416 | 2834 | 582 | 9606 |
| 4 zoomed in 4 notches at r82c82 (undrawn) | same sentence | 20 | 6 | 14 | 9606 |
| 5 zoomed back out 4 notches | same sentence | 3416 | 2834 | 582 | 9606 |
- Not drawn in views 1 to 3 and 5: rows 73: columns 87-102; rows 74-81: columns 83-102; row 82: columns 66-102; rows 83-91: columns 62-102 (view 1 text; same ranges in the others). View 4: rows 80-81 columns 83-84; rows 82-83 columns 80-84. At view 4 the target cell r82c82 was in view and not drawn.
- Status transitions (poller every 80 ms, times from its start): failure sentence at 4724 ms, 1.45 s after the placing drag ended; the 8 px drag started at 9263 ms and ended at 9724 ms; the complete sentence appeared at 9878 ms, 154 ms after that drag ended. It never went back.
- Page request events: 9606 at every view, including after the drags, the zoom in and the zoom out (all 3 ipc.localhost-class, constant). That is why I say "asked for again: no"; it counts page requests only, not what the app's backend asked of the engine.
- A: the lead holds in the app as the probe graded it: failure sentence, then a drag of 8 px turns it to "Showing all features in view" with 582 cells of the view not drawn, and the cells stay undrawn through zoom in and zoom out.

**Step 4: other text about the failure.** By a scan for words like fail, couldn't, error, retry: only the status bar's own residency-status line (place: div#root > div.app > footer.status-bar > div.residency-status), the same sentence as above, visible. Hidden tab text "Problems" (button#activity-tab-problems) and the empty-state "No problems for the dataset on the map." (p.problems-empty, visible=false) were present and say nothing about the failure. After the drag the status bar line is the complete sentence and the Problems panel text is unchanged. Page console: 1 error, "Failed to load resource: the server responded with a status of 404 (Not Found)".

**What surprised me**
- The app opens a file onto only the first 10000 features' ground ("10000 features loaded", view centre 2602400, 1200000); "Zoom to layer" then centres on 2608200, 1203000, still the loaded ground, not the grid's middle. Both of my driver's first two rounds came from that.
- Fill durations vary run to run (control 1746, 279, 929 ms in successive runs).
- The failure sentence appeared after the placing drag with no other camera change, then the first small drag cleared it at once.
- The Navigate tool button was not found by its label; the default tool pans on a drag (drags moved the view as intended).

**What the run does not show.** C: 0 hits of 30 is not proof lead C does not hold. Landed attempts 24 of 30 by my own loose definition; I did not check tile edges or a shared feature at the moment of any drag, and the fill is short (hundreds of ms to under 2 s), so a drag may often have landed after most tiles settled. Only four directions, a third of the canvas, a 6 to 9.4 px view. The earlier non-final runs (t-03, t-04, t-05) are preliminary; t-04 and t-05 also had 0 hits (13 and 28 landed). A: one run of one file; the "asked for again" answer rests on page request events alone.

**Correction rounds** (driver, 3; files 0; no heavier-cells round was needed)
1. t-03 showed the open view was the first look's ground and the fill never started. Added zoomToLayer before the wheel notches in the control, attempts and B; the Navigate click timeout cut to 800 ms and said once.
2. t-04 showed B's broken box was not in the view. Added one placing drag in stepBroken from the view's centre to cell r82c82's place.
3. t-05 saw only settled views of B. Added the status poller, the marks, and the transitions lines in step 3.
t-06 is the last and the one reported. Earlier run logs are kept beside it.

**Files**
- D:/wt/covtrial-1221/engine/tests/leads_app_files.rs, 9009 bytes, sha256 abcd37af25bd6584b5bc6a6c343fa21b88442478ce342ab33913899cadda33c7
- D:/wt-data/leads-app-1222/logs/drive.mjs (final, round 3), 29549 bytes, sha256 ffa218d37a7afded507ca126d62ee468ca46f4b4c94a433132a5027f811bded0 (round 0 copy: drive-round0.mjs)
- Run log: D:/wt-data/leads-app-1222/logs/t-06-app.log, 157393 bytes, sha256 25f95c314b1af24a47bb9cb7098858091e7eca8a64ae1a66544eeee50f177bc4. Files log t-02-files.log, 4996 bytes. Build log t-01-build.log. Other logs t-03 to t-05 (preliminary).
- Pictures in D:/wt-data/leads-app-1222/logs: G-control.png, B-1-settled.png, B-2-drag1.png, B-3-drag2.png, B-4-zoomed-in.png, B-5-zoomed-out.png.

**Holds, exit codes.** Six shared holds (m-01 to m-06 files): build (exit 0), files run (exit 0), app runs 3 to 6 (exit 0 each; m-05's hold waited behind another project's turn for a while and then ran). Hold lines are in D:/wt-data/leads-app-1222/logs/m-0N-hold.txt. No exit 96 to 99.

**Checks.** Opening: both worktrees' HEADs 3e6e5ffc862afa50e9c2ad81409e646ba5bf553b (covtrial-1221) and 5fb5612fe0f093d82725e4cde5b64c31dc4f302b (leads-ab-1222); porcelain showed only the earlier untracked probe files; floors above. Closing: HEADs unchanged; porcelain adds only `engine/tests/leads_app_files.rs` (untracked) in covtrial-1221; the other untracked files unchanged; no spatial-ide-shell.exe; 5180 and 9223 not listening; both floors above. No product file changed, no git write.
- App log folder (names only): 2289 before, 2290 after; one new name, session-1797954813.log. Nothing opened, copied or removed.
- Processes stopped, by pid I started: app pid 54556 (descendants msedgewebview2 80420, 81268, 50940, 6612, 69536, 9096) and dev server pid 66200 (descendants node 35696, cmd 6148, node 36196, esbuild 72016). Tasklist shows none after, ports free.

**Choices where the brief left one.** G 165 x 165 cells, radius 40 m, pitch 100 m, row group size 5000, row-major order; B's broken row's box = cell r82c82's; extra stream looks in the maker (boxes) beyond "all"; "settled" = 3 s of unchanged status text, request count and render trace; drag directions cycle R, L, D, U and moments are the permutation (7i mod 30 + 0.5)/30 of the control's fill; the small drag 6 px (C) and 8 px (B); the zoom-in target for B is the undrawn cell nearest r82c82; page request count is all page request events, split by dev-server origin and others; the profile path is masked in the driver's page-console and error lines.

REPORT PATH: state/consults/2026-12-22-two-leads-to-a-false-complete-sentence-one-run-of-the-app-tester-report.md

No call was refused.

---

The custodian's note, not the tester's words: the one run of the app on leads A and C, whole as it arrived, its lines without the two-space indent the message frame adds (11663 bytes, sha256 304e5ed15e2ead405d64e3d04f2092cd3b9791531b1b7dbf343cbb02c29cccc1). The custodian compared by script: the hashes of the app's log, the driver and the file maker with the report's; the cell counts of the five views, the sentences shown and the tally of the thirty attempts with the log; both ports were free after the run. The run was on main's product code with two probe files added, and it is one run on one file each. Lead A shows in the app: after a drag of eight pixels the line says that all features are in view while 582 of the 3360 cells asked about are not drawn. Lead C did not show in thirty attempts; that settles nothing about it.
