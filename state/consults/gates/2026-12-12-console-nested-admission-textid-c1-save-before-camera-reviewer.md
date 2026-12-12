# The fix of console-nested-admission-textid-c1-save-before-camera at d44ae680, the reviewer's gate, PASS WITH NOTES

*Filed by the custodian. The report of the reviewer (Opus), the fix at d44ae680, its one gate under the five-line form; by the facts script its first call was at 2026-12-12T14:09:17.229Z and its last at 2026-12-12T14:14:10.156Z, on claude-opus-5-5 alone, its calls Bash 60, Read 12, SubagentHandback 1; the 30 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it; its 30 calls whose command names the main checkout are git reads by object at the base and the head, and the one fetch, which its brief gave it; it opened no file there; its final message names the main checkout, saying what it read. Received before 2026-12-12T14:14:59Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (13907 bytes, sha256 54c66b2f435f8b03c44adffdb25764f1e86eb7ca10a3d0ca287d51eb66fa3039). Nothing is changed. Gate-log row 1099. This is the piece's one gate (ADV-2026-12-12-19 item 3). Its note 3 is the two runs that ruling's item 4 places after PR 370's series; its note 4, CI, is read again at the merge request; the finding stays open until the fix merges.*

---

TEXTID-C1 FIX GATE (reviewer) at d44ae680: PASS WITH NOTES; scope ok; wait is TEXTID''s yes; camera after the wait yes; part (3) can be met; strip yes; conditions same gap no; posture changes nothing

Reviewed: cut/console-nested-admission-textid-c1-save-before-camera @ d44ae680fc6b10774b085ad5a179e5bf42cf8736 (draft PR 407). Base B = 70db3d01c55f64e3f0d2d981c1a2217b8cb9bbab.

Preconditions: the fetch exited 0. ls-remote printed H for the branch (r-01). `rev-parse H^` printed B (r-02). Everything was read through git objects into D:/wt-data/textid-c1-1212/rv.

Sorted by AUTONOMY §22. Correctness: no finding. Evidence: no blocking finding; notes 1 to 4 below. Documentation: no finding.

## 1. Scope
- `git diff --numstat B H` (r-03), verbatim: `10	3	frontends/shell/e2e/admission-remediation.mjs`. That is one file, within the 14/4 budget.
- `git diff -U5 B H` (r-04) has four hunks, each a place the form's Change names:
  - The signature: `stepTextidC1(page)` becomes `stepTextidC1(page, consoleHandle)` (line 764 at B and at H).
  - The wait in `choose`: a comment and three lines after the summary wait (lines 798 to 801 at H).
  - The block at part (1)'s save: line 810 at B becomes lines 814 to 817 at H.
  - The one call in `main` passes `consoleHandle` (line 1269 at H). `consoleHandle` is in scope there; TEXTID' uses it on line 1267 at H.
- No other byte changed. There is no new sleep, no second try of the save or of any assertion, and no timeout change (`runStep("TEXTID-C1", 600_000, …)` is unchanged). The only sleep on the path is `waitForSettle`'s own 200 ms poll in lib.mjs, the same call TEXTID' makes.
- The file at H is LF only, 0 CR, and ends with LF (r-55).

## 2. The wait is TEXTID''s
- My script r-19-cmp.js reads the file at H (r-08). It compares lines 691 to 693 at H, with `TEXTID'` renamed to `TEXTID-C1`, against lines 799 to 801. Output (r-20), verbatim:
  ```
  pair 1 H line 691 vs 799 EQUAL after rename
  pair 2 H line 692 vs 800 EQUAL after rename
  pair 3 H line 693 vs 801 EQUAL after rename
  TEXTID-prime occurrences in A: 1
  raw equal pairs 1,2: true true
  ALL EQUAL
  ```
- `waitForSettle` is lib.mjs at H, lines 500 to 526.
  - It polls `traceFn().length` every 200 ms.
  - It returns `{settled: true}` once the count has not changed for `quietMs`, or `{settled: false}` once `timeoutMs` has passed. It never throws (its doc comment, lines 501 to 503).
  - Line 799, like line 691, does not read the return value. A trace that never goes quiet therefore ends the wait at the 45 s deadline and the check still runs.
- So the wait has a deadline (45 000 ms), and the step's real gate is the drawn check that follows it (line 801). That check reads a real signal: the WebGL framebuffer read back by `capturePixels`. It throws when the fraction is 2% or less, so `choose` returns only when the canvas has drawn.
- The trace is the console's `[render-trace]` lines, collected per page (`attachConsole`, lib.mjs lines 476 to 498 at H).

## 3. The camera (ADV-2026-12-12-19 item 3): yes
Once the wait has returned at part (1), the new open's canvas holds a camera. All lines below are at H.

- **Where the saver reads the view.**
  - `handleSaveProject` (App.tsx lines 2270 to 2292) passes `view: canvasRef.current?.currentView?.() ?? null` (line 2279).
  - `createProjectSaver().save` (saveProject.ts line 101) returns `[NO_VIEW_NOTICE]` before `pickFolder` when the view is null, and only then does the hook answer "not-asked" (App.tsx lines 1508 to 1516).
  - `currentView` (WorkingCanvas.tsx lines 1647 to 1651) returns null only while `cameraRef.current === null`.
- **When the camera is first written.**
  - `cameraRef` starts as null (WorkingCanvas.tsx line 1110). It is written at only three sites: `fitToExtent` (line 1448), the interactive view-state handler (line 2176) and the DEV view-state seam (line 2414). None of them writes null (r-25).
  - The first batch that carries geometry makes `residentExtentRef` non-null, and the one-shot auto-fit calls `fitToExtent` before `render()`. This happens in the same synchronous call: `pushBatch` lines 1584 to 1598, then `render()` on line 1612; `pushTileBatch` lines 1821 to 1826.
  - A reopen's saved view goes through `applyView`, which calls `fitToExtent` (lines 1653 to 1657).
- **What `capturePixels` measures** (WorkingCanvas.tsx lines 2275 to 2372).
  - The hook is registered by each canvas instance in its own mount effect and deleted in its cleanup.
  - It reads that instance's own `canvasElRef` WebGL2 framebuffer after a forced `deck.redraw`.
  - `summarizePixels` (lines 631 to 651) counts a pixel as non-background when any RGBA channel is non-zero.
  - Deck starts with `layers: []` (line 2099). `render()` sets only `buildLayers` and highlight layers, both built from `activeBatches()` (lines 1378 to 1384). `buildLayers` (buildLayers.ts lines 440 to 447) makes layers only per resident batch.
  - So a fraction above 2% needs a resident batch with geometry. By the auto-fit order above, that batch was preceded by a camera write in the same call.
- **Whether an earlier drawing could give the fraction.** No.
  - A refused open does not call `handleAdmitted` (App.tsx lines 1216 to 1247). The workspace therefore keeps the previous view, and TEXTID' (c)'s canvas stays mounted and drawn after the refusal until the choice's open is admitted.
  - Admission dispatches `resource.admitted` (line 1247). The canvas is keyed by `admitted.dataset` (App.tsx lines 2458 to 2469, `key={admitted.dataset}` with `ref={canvasRef}`). `DescribeSummary`, which carries the S-3 line, renders from the same `admitted` of `drawnViews[0]` (lines 862 to 864 and 2336).
  - So S-3 appears in the same commit that unmounts the old canvas and mounts the new one: a new canvas element and context, with `cameraRef` null. On unmount, the old instance's `capturePixels` is deleted (`unregisterE2eHook`, e2e-test-surface.ts lines 383 to 388), and the new instance registers its own.
  - The wait starts only after S-3 has been seen and lasts at least `quietMs` = 3000 ms, so the capture reads the new canvas.
  - TEXTID' (c)'s summary was checked to carry no S-3 (admission-remediation.mjs line 745), so S-3 cannot come from the earlier open.
  - A lost WebGL context, or a missing hook, makes the read zero or throw. Either is a red, never a false pass.
- `canvasRef` is the ref on that same keyed canvas, so `handleSaveProject` reads the new instance's `currentView`. Nothing between `choose` returning and the save opens or unmounts anything.

## 4. Part (3): can be met
- `choose("(3)")` (line 837 at H) follows the refused reopen of `first` (line 831 at H). Its project file holds `"identity": null` and, after this fix, a non-null view: the saver never writes a project without one (saveProject.ts line 101).
- The choice's open applies the saved view through `applyView` (WorkingCanvas.tsx lines 1653 to 1657). That is the auto-fit camera of the same fixture at the same canvas size from part (1). The drawing should therefore cover the same fraction as at (1).
- This is the same shape as TEXTID' (d) (lines 722 to 728 at H): a saved folder of the same fixture, its reopen refused, the choice clicked, and the same three-line check, which passed whenever TEXTID' passed.
- The argument rests on code and on that analogue. It has not been observed at (3) itself; the tester's two runs at H will show it (note 3).

## 5. The strip (Change b): yes
- `handleSaveProject` dispatches the saver's texts as `replaceBatch` with route `"save-notice"` (App.tsx lines 2282 to 2290). `ConditionView` gives that route the class ` save-notice` (ConditionView.tsx lines 48 to 52 and 61).
- App.save.test.tsx lines 208 to 214 at H assert that a no-view save renders `.save-notice` with `NO_VIEW_NOTICE`.
- The save-notice route ends only by `replaced-by-owner` and `next-open` (conditions.ts line 51), so no "Dismiss" text is added.
- The block (lines 814 to 817 at H) throws in every case where the old line threw (`answer !== "asked"`). If its own `page.evaluate` fails, it still throws, with that error. A not-asked answer cannot pass.

## 6. The other callers (ADV-2026-12-12-20 item 8)
- **conditions.mjs: not the same gap (no).**
  - Its open awaits `kind: "admitted"` (line 123 to 124). It then calls `settle` (lines 73 to 75): `waitForSettle` with quiet 2000 ms and timeout 120 000 ms, and it throws `Void` when not settled. Only then does it save (lines 128 to 131).
  - TEXTID-C1 had nothing between the DOM line and the save (a window of about 200 ms). conditions.mjs needs 2 s of render-trace silence.
  - A residual remains (note 2). It is not the same gap, and at worst it ends as a Void, never a pass.
- **The form's caller list is complete.** `git grep e2eSaveProjectToFolder B -- frontends/shell/e2e` (r-14) finds callers in admission-remediation.mjs (lines 714 and 809), colour.mjs (line 201), conditions.mjs (line 130), project.mjs (the helper at line 293), reopen.mjs (the helper at line 193) and second-open.mjs (line 156). The other hits are README prose and checkDistClean.mjs line 127, which is a list of hook names, not a call. No caller is missing.
- I did not check the form's per-row claims for colour, project, reopen and second-open.

## 7. Syntax
`node --check` on r-08-admission-remediation.mjs (the file at H). Verbatim (r-42): `node --check exit=0`.

## 8. The posture: changes nothing
The diff touches one e2e driver script. Node runs it against a dev build over CDP, and it calls DEV-only hooks that already exist. No file under frontends/shell/src, the kernel or the bundle changes, so nothing shipped changes.

## 9. CI at H (`gh pr checks 407`, r-45; gh exit 8 because checks are pending; head shas from r-47, all H)
- pull_request event:
  - "typecheck · build · vitest · cargo test": pending (running)
  - "tauri build (NSIS, build-only, no signing)": pending (running)
  - "every commit is signed off": pass
  - "ported-notices": pass
  - "no profile path in the range": pass
- push event:
  - "ported-notices": pass
  - "tauri build (NSIS, build-only, no signing)": pass
  - "typecheck · build · vitest · cargo test": pass

## Notes
1. **The strip read's timing.**
   - The block reads `.save-notice` in a second `page.evaluate`, after the hook has returned. The notice is a React state update, so in principle that read could precede its commit by up to one CDP round trip. It would then print `[]`.
   - Under the wording-blocks rule, this needs timing inside one round trip, so it does not block. It cannot let a not-asked answer pass.
   - The selector is document-wide, so it also matches `.save-notice` rows in the Problems tab when that tab is rendered. The error's word "strip" is the form's own label for this selector.
   - Settled by: nothing required. If wanted, a later piece can read the strip inside the hook's evaluate.
2. **The conditions.mjs residual.** Its save would still find no camera if the first batch with geometry arrived more than 2000 ms after the last render-trace line following admission. I did not check whether the canvas emits trace lines while it waits for the stream. Settled by reading that suite's render traces for the admission-to-first-batch gap.
3. **Part (3) is argued, not observed.** It rests on code and on TEXTID' (d)'s identical check. Settled by the tester's runs at H: the admission suite once alone, and console once.
4. **CI.** The pull_request run of Product CI (typecheck/vitest/cargo and the tauri build) was still running at this read. The push run at the same H passed both. Settled by reading run 48983583175 when it finishes.
5. **The worker's claims.**
   - +10/-3, one file: confirmed (r-03).
   - The three wait lines copied with the rename: confirmed (r-20).
   - `node --check` exit 0: confirmed by my own run (r-42). The worker's folder holds no node --check log; its w-04 and w-06 hold only the numstat and line checks.
   - The commit is one past B and carries a sign-off (r-44).
6. Not a finding: the docstrings of `stepTextidC1` (lines 750 to 763 at H) and of its `choose` (line 788) do not mention the new wait, but what they say remains true.

## Files read (all in D:/wt-data/textid-c1-1212/rv unless named)
- r-01 to r-07:
  - ls-remote, rev-parse, numstat and diff
  - the form CONSOLE-NESTED-ADMISSION-TEXTID-C1-SAVE-BEFORE-CAMERA-PREREGISTRATION.md at B, whole
  - the ruling ADV-2026-12-12-19 at B, whole
  - the diagnosis read at B, whole
- At H:
  - r-08: admission-remediation.mjs (lines 255 to 300, 642 to 880 and 1255 to 1272, plus greps)
  - r-09: lib.mjs (lines 470 to 530)
  - r-10: App.tsx (lines 855 to 935, 1195 to 1260, 1500 to 1535, 2255 to 2310 and 2440 to 2520, plus greps)
  - r-11: WorkingCanvas.tsx (lines 615 to 665, 1105 to 1112, 1360 to 1460, 1570 to 1660, 1810 to 1830, 2090 to 2105, 2140 to 2180 and 2260 to 2375)
  - r-12: saveProject.ts, whole
  - r-13: conditions.mjs (lines 73 to 75 and 90 to 135)
  - r-30: e2e-test-surface.ts (lines 365 to 388)
  - r-35: ConditionView.tsx (lines 35 to 70)
  - r-38: App.save.test.tsx (lines 195 to 215)
  - r-49: buildLayers.ts (lines 410 to 480)
  - git grep outputs r-23, r-34 and r-48
- r-45 to r-47: PR checks and run heads.
- The worker's D:/wt-data/textid-c1-1212/w: w-01.mjs, w-02.mjs, w-04-checks-wt.txt, w-05-msg.txt, w-06-checks-head.txt (read only).

## Departures from the brief
- I used the Read tool on files in my own folder; no file in C:/dev/spatial-ide was opened by Read.
- I listed the worker's folder once, by its full path.
- I ran `gh pr view 407` and `gh run view` (6 runs) to tie each check to H.
- I wrote two small node scripts into my folder (r-19-cmp.js, r-54-eol.js) by redirect.
- I did not read the comparison run's report or ADV-2026-12-12-20 (both optional).

REPORT PATH: state/consults/gates/2026-12-12-console-nested-admission-textid-c1-save-before-camera-reviewer.md

No call was refused.
