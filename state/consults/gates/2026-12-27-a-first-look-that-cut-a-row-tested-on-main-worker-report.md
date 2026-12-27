V21 ON MAIN at cf51c31f3 on 677b4485c: RED; set-up lines met 22 of 22; view with the row outside red, inside red; mutation not run; suite not run; tsc not run.

REPORT PATH: state/consults/gates/2026-12-27-a-first-look-that-cut-a-row-tested-on-main-worker-report.md

Both orders fail at the last expectation: after the map is made larger, main still says that every feature in view is shown. This is a result from the test rig, not from the app.

**The two tests** ("view shown, V21 outside" and "view shown, V21 inside", sharing one helper, `cutLetGoAndEnlarge`)
- In both: a settled open, a reissue, the look cuts row 1 whole (vertex cap 3), its empty entry is let go, row 2 is taken in, the look ends clean, the map goes to 800 by 600.
- Outside order: the view is beside row 1 when row 1 is cut.
- Inside order: the view is around row 1 when it is cut. It then goes beside row 1 before the look ends, so that row 1 lies outside the planned cells. Both views are set with the canvas's `applyView`, as in the branch's V21, not by a drag.

**Set-up lines, 11 in each test, all met**
1. Where row 1 lies when cut: outside the shown view in one order, inside it in the other.
2. The push's outcome: `overBudget` true, `rowsAdmitted` 0, `cutOnlyOutsideView` true (outside) or false (inside).
3. The over-budget status: not raised (outside), raised (inside).
4. No row is held.
5. The look's entry is there after the cut.
6. The entry is gone once let go.
7. At the first size the complete sentence stands.
8. The look's entry reads whole.
9. The resident ids are row 2 alone.
10. The larger view meets row 1.
11. No planned cell meets row 1.

The helpers' own set-up checks (the settled open, the drains) also held.

**The last expectation's output**, the same for both tests:

```
AssertionError: the larger map reads not loaded: expected 'Showing all features in view. 1 featu…' to be 'Filling has finished for this view — …' // Object.is equality

Expected: "Filling has finished for this view — some areas were not loaded; pan or zoom to load them."
Received: "Showing all features in view. 1 features loaded, including any outside the view."
```

The file run alone: `Tests  2 failed | 22 passed (24)`. It was run once.

**What decides it, by symbol** (read from the code and consistent with the set-up lines; no mutation was run to isolate it)
- `ingestAndMaybeEstablishFrame`: a row cut whole adds nothing to `untiledRowsSeen`. So when row 2 arrives, the condition `untiledRowsSeen > 0` with no resident entry is false. The batch evicts no look entry either, so `lookRowsLetGo` stays false.
- The look's `onTerminal`: `lookDeliveredAll` has no term for a cut row, so it becomes true.
- `shownViewIsPlanned`: with `lookDeliveredAll` true and the look's entry complete, it returns true for the larger view, and the complete sentence stands.
- `cutOnlyOutsideView` decides only whether the over-budget status is raised at the cut. It does not reach `lookDeliveredAll`. In the inside order that status is raised and has gone by the time the view settles.

**Numstat** (677b4485c to cf51c31f3): 45 added, 3 removed, `frontends/shell/src/residency/candidateArmSession.viewShown.test.tsx` only; 48 of the 60 lines budgeted. The 3 changed lines are the file's header comments, which now name V21 beside the raised row limit and the lowered cap. No product line changed. The worktree D:/wt/v21-main-1227 is clean. The commit is signed off with `-s`, its trailer names Claude Sonnet 5.6, and the branch is not published.

**Not done**
- No mutation, no whole suite, no separate `tsc` run, as the form has it for a red result.
- The shell build made before the test run did include `tsc --noEmit` over `src`, with the new tests already in the file. It went on to complete the vite build.
- No second run of the red tests.
- A drag instead of `applyView` was not tried.

**The machine.** Logs are in D:/wt-data/v21-1227. For the test run, the hold, floor check and release each ended 0 (`file-alone.steps.log`). For the install and build call I printed the codes only to the background task's output, which I did not open. My install and build logs show that the work ran, and a later hold status showed no SpatialIDE entry.

No call was refused.

---

**Filed by the custodian as the worker gave it, unchanged. The custodian compared it with the commit and with the log of the run: the one file, the counts, both failures and their words agree.**
