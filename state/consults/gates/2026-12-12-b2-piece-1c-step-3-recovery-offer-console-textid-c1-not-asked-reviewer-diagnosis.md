# PR 370 (b2-piece-1c-step-3-recovery-offer): console's red step TEXTID-C1 at b6681e74, the reviewer's diagnosis read

*Filed by the custodian. The report of the reviewer (Opus), the diagnosis read of the advisor's ruling ADV-2026-12-12-18 item 3 (`state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-18-pr-370s-series-the-void-at-suite-14-the-briefs-a-third-start-consoles-red-a-finding.md`), made without a run, of console's red step at PR 370's head b6681e74; by the facts script its first call was at 2026-12-12T12:20:52.448Z and its last at 2026-12-12T12:26:03.470Z, on claude-opus-5-5 alone, its calls Bash 46, Grep 8, Read 24, SubagentHandback 1; the 23 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-12T12:28:15Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (10461 bytes, sha256 b9587d2a2d4bf950d4982127d52b3aabc8f3ce827c3bea6a594517b78ad510e3). Nothing is changed.*

*The red step is in the second part's report (`state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-e2e-series-at-b6681e74-second-part-tester-report.md`). The read names the saver's no-view answer, the save made before the new open's canvas has a camera, and places the cause in the suite's step, not in the piece. By the ruling's item 3 a cause outside the piece goes to the advisor with the read, and the advisor rules console's row in this series. The comparison run of item 3 is `state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-console-comparison-run-at-6046716c-tester-report.md`. The report is filed as it came.*

---

TEXTID-C1 NOT-ASKED AT b6681e74, DIAGNOSIS: the saver's no-view path (the save ran after the S-3 line appeared but before the new open's canvas had a camera, so `currentView` was null and the picker was never called); cause in the suite or harness

Reviewed: PR 370 head W = b6681e744ce399ac940a127c3373c61be1d95024 (the worktree D:/wt/recov, HEAD = W). `git -C D:/wt/recov merge-base origin/main W` gives f21567224223d8616399c9b3a2d0548c1e33b6f6, which is F. Nothing was run. The only git write was the one fetch.

## How the hook answers "not-asked"

The hook is registered only in frontends/shell/src/App.tsx, lines 1565 to 1572. It puts the folder in `e2eSaveFolderRef`, awaits `handleSaveProject()`, and answers "not-asked" when the slot is still full afterwards (line 1569). The only thing that empties the slot is the saver's `pickFolder` (App.tsx lines 930 to 934). So "not-asked" means `pickFolder` was not called. That can happen in four ways:

**(A) `handleSaveProject` returns before the saver** (App.tsx lines 2332 to 2334: no drawn view, or nothing admitted for it). **Ruled out.**
- The step had just passed `choose("(1)")`. That wait (admission-remediation.mjs lines 796 to 797) needs `.describe-summary` to carry SET_ASIDE_CHOICE_LINE.
- `DescribeSummary` is rendered from `admitted` (App.tsx line 2399). `admitted` is `selectAdmitted(workspace, view.id)` on `drawnViews[0]` (App.tsx lines 874 to 875).
- `workspaceRef.current = workspace` is written during render (App.tsx line 975). So when the line is in the DOM, `handleSaveProject` sees a drawn view and an admitted dataset.
- The S-3 line belongs to the new open, ds_942ce4f8. The open on the map before it, ds_8db5ad10 from TEXTID' (c), was checked to carry no S-3 line (admission-remediation.mjs line 745).

**(B) The saver drops the call because a save is in flight** (saveProject.ts line 98). **Ruled out.**
- The only earlier save was TEXTID' (d) (admission-remediation.mjs line 714). Its hook call awaited the whole save, and the saver's `finally` clears `inFlight` (saveProject.ts lines 126 to 127).
- No suite step clicks the Save control or the bar.

**(D) The saver has already saved or adopted this dataset**, so it sends `folder: null` (saveProject.ts line 104). **Ruled out.**
- `saved` only gains entries from a confirmed save (line 114) or from `adopt` (line 131). `adopt` is called only from `handleReopened` (App.tsx line 1301), which runs only for a reopen (AdmissionPanel.tsx line 409).
- TEXTID-C1 (1) is a plain open, refused, then opened by the row-position choice.
- Its dataset id, ds_942ce4f8c746ae4176eb0afbc7e5ebde, appears for the first time at 1797077249793 (render trace, `describe.extent`) and 1797077249995 (session log). It was never saved or adopted before.

**(C) The canvas has no camera, so `view` is null and the saver returns `[NO_VIEW_NOTICE]` before `pickFolder`** (saveProject.ts line 101). **This is what happened: the other three are ruled out, and the timing fits.**
- `handleSaveProject` reads `view: canvasRef.current?.currentView?.() ?? null` (App.tsx line 2340).
- `currentView()` returns null while `cameraRef.current === null` (WorkingCanvas.tsx lines 1648 to 1649).
- WorkingCanvas is keyed by dataset (App.tsx line 2531), so every open mounts a new canvas with no camera.
- The first camera is written by `fitToExtent` when the first batch arrives (WorkingCanvas.tsx lines 1589 to 1598). It is traced just before the write (lines 1447 to 1448).
- Evidence (t-08-out-admission-remediation-render-trace-1797077264749.json; "at" is node's receive time, lib.mjs line 480):
  - 1797077249793: `describe.extent` for ds_942ce4f8.
  - 1797077249822: last `canvas-lifecycle {event: mount, dataset: ds_942ce4f8...}`.
  - 1797077249997: first `view-state` for it, together with batch 0.
  - So the S-3 line was on the page for about 175 ms with no camera.
- Timing bounds:
  - TEXTID-C1 began after TEXTID' (c)'s open of ds_8db5 (canvas mount at 1797077249508) and before its own refusal (session log line 11120, 1797077249658).
  - The step failed after 464 ms (console log line 36; the timer is set in admission-remediation.mjs lines 1225 to 1234).
  - So the hook answered somewhere between about 1797077249972 and 1797077250122. That range overlaps the end of the no-camera window, which closes at 249997.
- What the timing does and does not show:
  - The timing alone cannot order the save against the camera write to the millisecond. It is consistent with (C).
  - (C) is the only way left once (A), (B) and (D) are ruled out.
  - The renderer did not unmount or remount ds_942ce4f8 between 249997 and the next step's refusal at 250096. So once the camera existed, it did not go away again.
- Why it fired here and not elsewhere:
  - The suite's poll is every 200 ms (admission-remediation.mjs line 151).
  - In this nested run, the gap from canvas mount to first camera was 172 and 175 ms for the two back-to-back opens ds_8db5ad10 and ds_942ce4f8. Every other open in this trace took 68 to 127 ms.
  - In the first part's lone admission run at W (D:/wt/recov/frontends/shell/e2e/out/admission-remediation-render-trace-1797073783635.json) the gap was 41 to 133 ms.
  - A gap close to the 200 ms poll makes it likely that the poll which first sees S-3 lands before the camera exists.
  - G3's nested pass fits a race that did not fire there. That run's trace is not in the evidence.
- Where the defect is: in the step. TEXTID-C1's `choose` (admission-remediation.mjs lines 789 to 798) waits only for the summary line, then saves (line 809).
  - TEXTID' waits for the drawing before its save. Its `choose` runs `waitForSettle(...)` and checks the canvas's non-background fraction (lines 691 to 693). TEXTID-C1's `choose` has neither.
  - The saver's no-view answer is documented on main: "with none, nothing is sent (`NO_VIEW_NOTICE`)" (verbatim, saveProject.ts line 13). It is not a defect.

**The admission panel's own "not-asked"** (AdmissionPanel.tsx line 582) belongs to the `e2eRelinkFile` hook (line 580), not `e2eSaveProjectToFolder`. It cannot produce this answer.

**The kernel side:** none of (A) to (D) reaches the kernel before the answer is decided. The picker comes before `save_project` (saveProject.ts lines 104 to 113). A kernel refusal after the picker would still answer "asked".

## What the piece changes here

`git -C D:/wt/recov diff --stat F...W` shows no change to:
- e2e/admission-remediation.mjs, console.mjs, regression.mjs or lib.mjs;
- src/canvas;
- src/e2e-test-surface.ts;
- src/project/saveProject.ts (only its test changes, at one `skp` version line);
- src/admission/AdmissionPanel.tsx or DescribeSummary.tsx.

The piece's App.tsx diff touches none of `handleSaveProject`, the hook, or the saver's dependencies. It adds:
- `projectOffer`, `handleRecovered` and the `writeMark` origin;
- `onTileRequestIssued`, which is for tile requests; the first look is the untiled `initial-untiled-look`;
- two `RecoveryOffer` mounts. The unkeyed one lists once (RecoveryOffer.tsx lines 146 to 164). The keyed one renders only for a reopened dataset (App.tsx line 2389), and TEXTID-C1 (1) has not reopened anything yet.

The evidence does not show the piece lengthening the window. The same build at W, run alone, had normal gaps. The two slow opens here coincide with "WARNING: Too many active WebGL contexts. Oldest context will be lost." (verbatim, render trace at 1797077249532 and 1797077249851). But the same warning also came before two opens that took the normal 89 to 92 ms (ds_80e1fc6a and ds_f2feca15). So I cannot name why those two opens were slow.

## The one observation that would confirm it

Right after the hook answers in TEXTID-C1 (1), read the save-notice strip (`.save-notice`). (C) predicts the text "The project was not saved." (NO_VIEW_NOTICE, saveProject.ts line 40). Equivalently, the Console would show no `binding_pick_project_folder` row and no `save_project` row for this save.

The fix belongs in the suite: TEXTID-C1 (1) should wait for the open's canvas to draw, as TEXTID' does at lines 691 to 693, before it calls `e2eSaveProjectToFolder`. That is a paraphrase of the remedy, not an instruction.

## Verdict sorting (AUTONOMY §22)

- **Correctness:** no product defect found. The not-asked answer is main's documented no-view behaviour.
- **Evidence:** REGRESS' at W is red because of a race in the suite (TEXTID-C1 (1) saves before the canvas has a camera), not because of anything the piece does. Re-running it as it stands could pass or fail depending on timing.
- **Documentation:** none.

## Files read

- D:/wt-data/recov-e88-1212/t/t-08-console.log
- D:/wt-data/recov-e88-1212/t/t-08-session-session-1797076896.log (head, tail, and every line from 1797077195000 on, minus tile and poll lines)
- D:/wt-data/recov-e88-1212/t/t-08-out-admission-remediation-render-trace-1797077264749.json (by awk and grep)
- D:/wt-data/recov-e88-1212/t/t-08-out-console-render-trace-1797077264894.json and t-08-out-regression-render-trace-1797077200225.json (grep only)
- D:/wt-data/recov-e87-1212/t/t-06-admission.log
- D:/wt-data/g3-e2e4-1212/t/t-10-console.log
- D:/wt/recov/frontends/shell/e2e/out/admission-remediation-render-trace-1797073783635.json (the first part's lone admission run at W; awk only)
- D:/wt/recov/frontends/shell/src/App.tsx (lines 905 to 954, 974 to 975, 1540 to 1584, 2320 to 2369, 2374 to 2395, plus greps)
- D:/wt/recov/frontends/shell/src/project/saveProject.ts (whole file)
- D:/wt/recov/frontends/shell/src/project/RecoveryOffer.tsx (lines 137 to 249, plus grep)
- D:/wt/recov/frontends/shell/src/admission/AdmissionPanel.tsx (lines 540 to 619, plus grep)
- D:/wt/recov/frontends/shell/src/canvas/WorkingCanvas.tsx (lines 1575 to 1604, 1640 to 1664, 2395 to 2420, plus greps)
- D:/wt/recov/frontends/shell/src/residency/candidateArmSession.ts (lines 1510 to 1554)
- D:/wt/recov/frontends/shell/e2e/admission-remediation.mjs (lines 145 to 170, 680 to 859, 1218 to 1264)
- D:/wt/recov/frontends/shell/e2e/lib.mjs (grep: lines 480 to 491, 761)
- Grep over D:/wt/recov/frontends/shell for `e2eSaveProjectToFolder` and `not-asked`, which includes the e2e README's lines 832 to 971
- `git -C D:/wt/recov diff F...W`: the stat, the App.tsx patch, the saveProject patch, and an empty stat for the files listed above

REPORT PATH: state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-console-textid-c1-not-asked-reviewer-diagnosis.md

No call was refused.
