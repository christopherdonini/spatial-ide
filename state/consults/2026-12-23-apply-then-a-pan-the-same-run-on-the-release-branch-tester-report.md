APPLY THEN A PAN, THE RELEASE BRANCH: the complete sentence stood with cells of the shown view not drawn yes, in 5 of 5 attempts whose order held (8 attempts in all; the run stopped after attempt 8 of 22, see below); cells of the view not drawn then 11,601 to 12,595 of 25,600 late cells in view (rows 0-159, columns 0-159, scattered over the whole grid); after one small drag the sentence stayed the same ("Showing all features in view. 25600 features loaded...") and cells not drawn 0; with a zoom not run; with Clear not run; build exit 0 (plus one rebuild, exit 0), app exit 0 (driver exit 0 with 14 of 22 attempts not run), correction rounds 1; processes stopped yes; floors held yes

**Model and handoff.** I observe myself as Sonnet 5.5 (claude-sonnet-5-5). There was no override and no context handoff. No usage figures are at hand.

**Four failure classes for this harness**
1. **Interface:** The driver is main's driver with its paths changed. The filter is typed into input.filter-predicate and applied with button.filter-apply. The map is dragged with the real mouse over CDP. The view and the drawn cells are read through the app's own dev hooks. The requests come from the app's own render-trace lines. Main's report notes the Navigate button was not found by label, so the default tool did the drags. It was not found here either (one NOTE line).
2. **Claims point to files:** Every claim below points to t-04-full.log, which exists.
3. **Operator-facing lines:** They describe this commit's run only.
4. **Assertions:** The run asserts nothing. Each attempt that ran reached its printed lines. Attempts g09 to c2 did not run, as the next section shows.

**The run stopped early.** After g08 and its small drag, the app's page was gone.
- g09's `openPath` threw "page.evaluate: Target page, context or browser has been closed". g10 to c2 threw the same.
- The app log holds only its two start lines. I opened nothing else, so I do not know why the window went.
- The driver ended normally (rc=0) and stopped both process trees.
- By your rule that this one full run is the last, I report it as it stands. The wheel (4 attempts) and Clear (2 attempts) parts did not run. There is no attempt that did not show the lead, so there are no "no lead" pictures.

## The order as the release branch's code and the run show it

Paraphrase, by symbol, in `D:/wt/leads-v02-1222/frontends/shell/src`. I could not read main's code. "Differs from main" below means differs from what main-report.md says.

- **Apply:** `reissueUnrestricted` in residency/candidateArmSession.ts does the following.
  - It calls `manager.clearAll()`, `canvas.clearAllTiles()` and `canvas.resetFitForNewGeneration()`.
  - It sets `hasPlanned = false` and `untiledRowsSeen = 0`, then calls `issueUntiledQuery` with no area.
  - The first look's limit is `UNTILED_FIRST_LOOK_ROW_LIMIT`. This is the same as main-report.md.
- **The pan:** `debounced` calls `handleViewportChange`, which calls `manager.onCameraChange`. On "planned" it sets `hasPlanned = true`. The run shows the area requests (12 or 16) at +438 to +560 ms after Apply, and the first batch at +483 to +625 ms. This is the same as main.
- **The fit:** `pushTileBatch` in canvas/WorkingCanvas.tsx does the one-shot auto-fit. If `hasAutoFitRef` is false and `residentExtentRef` is set, it calls `fitToExtent(residentExtentRef.current, false)`. That is unreported, so no plan follows for the fitted view F. The code is the same as main-report.md describes.
- **The terminal of the first look** (in `issueUntiledQuery`'s sink) has two blocks.
  - The first calls `emitResidencyStatus()` when `hasPlanned` is true. This tells the status by V's tiles.
  - The second block is labelled "open-first-look-fills-fit-view". It plans the shown box through `handleViewportChange` only when `!hasPlanned`.
- **What the run shows:** V's plan had already set `hasPlanned`, so the second block did nothing. The status line said the sentence, and F was not planned. This matches main-report.md's step 4 and its point (c).
- **Where it differs from main, as far as I can tell:** none that the run shows. The release code's own comment on that second block says the fit view "is asked for at the next camera change". It admits the status "can read settled for the pre-fit view's cells", but only for the case where an earlier look's terminal planned the pre-fit view. It does not name the pan-before-first-batch case.

## Beside main's run

Cells not drawn, with the sentence at rest.

| Case | Main | Release |
|---|---|---|
| Control, no pan | "Showing all features in view. 25600 features loaded..."; 0 not drawn | same sentence; 0 not drawn (25,600 of 25,600) |
| Drags (main 16 attempts, release 8 attempts) | sentence stood in all; 11,601 to 12,595 not drawn | sentence stood in all 8; 11,601 to 12,595 not drawn |
| After one 6 px drag | same sentence; 0 not drawn | same sentence; 0 not drawn |
| Wheel notches | stood, 4 of 4; 6,686 to 14,571 not drawn | not run |
| Clear | not the lead (over-budget sentence) | not run |

The per-attempt not-drawn counts for g01 to g08 equal main's for g01 to g08 in every case (11,603, 11,601, 12,595, 11,602, 11,601, 11,601, 12,590, 11,602).

## The attempts

All 8 are drags, with 25,600 late cells in view and 2 zoom notches before Apply. The moment is the planned delay after the Apply click. The request counts are those with an area. After the small drag, all 8 showed the same sentence with all 25,600 cells in view drawn and 0 not drawn.

| # | Gesture and moment | Order held | Line at rest | Drawn | Not drawn | Requests with an area |
|---|---|---|---|---|---|---|
| g01 | right @60 ms | yes | all shown, 13997 loaded | 13,997 | 11,603 | 16 |
| g02 | right-down @93 ms | yes | all shown, 13999 loaded | 13,999 | 11,601 | 16 |
| g03 | down @127 ms | no (area request +533, first batch +497) | all shown, 13005 loaded | 13,005 | 12,595 | 12 |
| g04 | left-down @160 ms | yes | all shown, 13998 loaded | 13,998 | 11,602 | 16 |
| g05 | left @87 ms | yes | all shown, 13999 loaded | 13,999 | 11,601 | 16 |
| g06 | left-up @120 ms | no (area +521, first batch +483) | all shown, 13999 loaded | 13,999 | 11,601 | 16 |
| g07 | up @153 ms | no (area +527, first batch +485) | all shown, 13010 loaded | 13,010 | 12,590 | 12 |
| g08 | right-up @80 ms | yes | all shown, 13998 loaded | 13,998 | 11,602 | 16 |

After one small drag, each attempt read "Showing all features in view. 25600 features loaded, including any outside the view." with 25,600 drawn.

## What an ordinary person would do to meet it

They apply a filter and nudge or zoom the map while it is still scanning, then see the map re-fit to the new matches. They see about 45 percent of the features missing under a line that says all features in view are shown, and one more small pan fills them in.

**Surprises**
- The release branch behaves the same as main in every attempt that ran.
- The first build had no remote-debugging port, because the plain `cargo build --locked` carries no port flag. This is the correction round below.
- The app window disappeared after g08 for a reason I do not know.

**What the run does not show**
- It says nothing about the wheel or Clear on the release branch, since neither ran.
- It does not say why the app went away at g09.
- It shows only one machine, one debug build of 514f9e11f, one file shape and one filter.
- Whether the same would happen on a second run is unknown.
- No speed is claimed; the control's first batch at +442 ms is a driver placement figure only.
- The order-held grade is mine, as in main's run.

## Files, driver, rounds, holds, checks

**Pictures**
- In `D:/wt-data/applypan-v02-1223/logs`: g01-1-rest.png, g01-2-small-drag.png, g02-..., g03-..., g04-... (the first four that show the lead, at rest and after the small drag).
- There are no no-lead pictures, because no attempt lacked the lead.
- ctl-settled.png is the control.

**Driver:** `D:/wt-data/applypan-v02-1223/logs/drive.mjs`, 26910 bytes, sha256 36d8ec6cbb9f3a2df59f725d07d4ce8459b84a1e6d04782b3397ea6ceae5f3e4. The original is 26887 bytes, sha256 d4f395de... Its diff against the original is paths only.
- SHELL changed from `D:/wt/leads-ab-1222/frontends/shell` to `D:/wt/leads-v02-1222/frontends/shell`.
- RUN changed from `D:/wt-data/applypan-1222` to `D:/wt-data/applypan-v02-1223`.
- EXE changed from `D:/wt-targets/n1-build/debug/spatial-ide-shell.exe` to `D:/wt-targets/applypan-v02-1223/debug/spatial-ide-shell.exe`.
- The app's spawn `cwd` changed from `D:/wt-targets/n1-build/debug` to `D:/wt-targets/applypan-v02-1223/debug`.
- The file path FILE is unchanged and read only.

**Correction round 1 (a fault of my build step, not the app)**
- The first run (t-02-failed-cdp.log, kept) failed with `CDP 9223 did not come within 60 s`. The plain build had no remote-debugging flag.
- I rebuilt the same tree with the e2e harness's own flag passed in the TAURI_CONFIG environment variable. The shell crate recompiled in 2m 18s. It is the same window config as `writeConfigOverlay` in e2e/lib.mjs, plus the port flag. No file in the worktree was written, and the driver was not changed.
- This made a second build, which the brief did not name. I took it as the correction round.

**Hold lines**
- **m-01, build:** hold waited behind another SpatialIDE hold; build "Finished `dev` profile ... in 12m 25s", rc=0.
- **m-02, first app run:** appfree reported "app free after 5 s". The driver then failed at the CDP wait. The log is kept as t-02-failed-cdp.log.
- **m-03, rebuild:** rc=0.
- **m-04, the reported run:** it waited, then appfree reported "app free after 0 s", and the driver ran with rc=0.
- All holds were granted and released. There was no exit 94 to 99.
- Each hold ran the floor check first and last, and all showed above floor. The hold times are in each file's MACHINE lines.

**Opening and closing checks**
- HEAD was 514f9e11f640ec9a53b3dcfa6528020263ee4bed at the start and the end.
- Porcelain showed only the two untracked probe tests, at the start and the end.
- The file's size (1025956625) and sha256 (d87b65d8...) matched. The original driver's size and sha256 matched.
- At the end: no spatial-ide-shell.exe, and nothing listening on 5180 or 9223. The driver's final STOP line shows the same.
- Floors held at the start, after the build and at the end.

**App log folder (by name, from the driver and a count)**
- Before the first app run: 2,340 entries.
- Before the reported run: 2,343, the count in the driver's line.
- After the reported run: 2,344, with one new name, session-1798024976.log. The failed first run added session-1798021549.log.
- Nothing in it or in the store was opened.

**Processes stopped (by pid and descendants, by the driver)**
- In the reported run: app pid 47628 with two msedgewebview2.exe and a grep.exe descendant; dev server pid 80500 with node.exe, cmd.exe, node.exe and esbuild.exe descendants.
- In the failed first run: app pid 42916 and dev server pid 40372, with their descendants, same way.
- The STOP lines after each show 0 shell processes and both ports free.

**The run's log:** `D:/wt-data/applypan-v02-1223/logs/t-04-full.log`, 234922 bytes, sha256 791869d94ed74f93e129cf428da03f53f3d2f709fdf828e43443c9375cdfaa77. The build log is t-01-build.log, 12939 bytes, sha256 b54cee48...

**Choices where the brief left one**
- I passed the port flag through TAURI_CONFIG rather than writing an overlay file into the worktree.
- I renamed the failed first run's logs with a "failed" suffix and did not delete them.
- I left the driver's other behaviour as main's, including the default tool for drags.

REPORT PATH: state/consults/2026-12-23-apply-then-a-pan-the-same-run-on-the-release-branch-tester-report.md

No call was refused.

---

The custodian's note, not the tester's words: the run of ADV-2026-12-23-13 on release/v0.2 at 514f9e11f, as it arrived (11766 bytes, sha256 e2a91317704e03876bca50717eabcd57eebf5ab538c92a2b72d0b33771630827). The log's bytes and hash were checked, and the lines at rest of all eight attempts were read in it by the custodian: the sentence and the cells not drawn are as the report gives them. The run ended after eight of 22 attempts, because the app's window was gone when the ninth opened its file. The cause is not known: the app printed no error and the system's application log holds no crash entry for that time; whether someone closed the window by hand was not asked. Nothing is prepared for the release branch.
