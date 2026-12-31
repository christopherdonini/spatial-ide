THE QUESTION AT AN OPEN, TURN 1, at cdaef9060 on 088745ee7: unit tests green 6 of 6, mutations red as named 6 of 6; vitest whole 2023 of 2023; the new suite E1 8 of 24 cells passed, E2 not passed (not run); with their mutations E1 not run, E2 not run; selection passed, recover not, reopen passed; lines 750 of 797, files 18 of 18.

REPORT PATH: state/consults/gates/2026-12-31-the-question-at-an-open-turn-1-its-place-build-worker-report.md

**For the custodian first.** The piece is NOT ready for its gates. My fault: I put a 30-minute `timeout` on the new suite's run. It starts one whole-file export of the 100k file for each press and waits for each to end; the presses stood about three minutes apart (not a measurement), so 25 of them need well over an hour. The run was cut (exit 124) after 8 cells, all passed. No check of the suite failed. I did not make it again, nor the mutated runs that follow it. Please decide whether it is made again (limit well over 90 minutes), then both mutated runs.

The cut also left an app of mine outside a hold. The kill fell as the suite started its next launch, the end-the-app step found no app yet, and the app came up at 02:11:39Z, after the release at 02:11:35Z. I ended its tree by process id at 02:12:25Z.

Worktree D:/wt/cutarea-build-1227, clean, not published. Logs in D:/wt-data/ask-t1-1231/logs. Model: claude-sonnet-5-6, no override; context handed off by compaction at least twice.

Commits: 8afc7e550 test (first), fc214da0e fix, 1919f7489 test (observed mutations), 0fb429f88 docs, cdaef9060 test (one wait in the suite for the export hook).

**Tests first (8afc7e550):** 5 failed, 13 passed, and placeQuestion.test.ts failed to load (./placeQuestion missing, so P1's red is the missing file). P2, P3, P5, P6 red because no question was drawn; P4 red at its own "Layers is open".

**Mutations**, each alone on fc214da0e, taken back by checkout, diff --stat empty after each. Each also stands beside its test.
- P1, placeQuestion.ts: `above` and `below` both become `= whole;`. "pressed at 90, panel to 720: expected { side: 'bottom', maxHeight: 672 } to deeply equal { side: 'bottom', maxHeight: 597 }"
- P2, StudioLayout.tsx: the `<PanelQuestion .../>` line moved inside the aside, after `{slots["region.layers"]}`. "outside the scroller: expected <aside id="region-layers" …(2)>…(4)</aside> to be null"
- P3, PanelQuestion.tsx: `const spec = question;`. "the answered block stands: expected null not to be null" (P5 also red)
- P4, StudioLayout.tsx: removed `if (!state.layers.open) apply({ kind: "toggle", region: "layers" });`. "Layers is open: expected true to be false // Object.is equality"
- P5, PanelQuestion.tsx: `if (placedRef.current?.id !== id)` becomes `if (placedRef.current === null)`. "placed from the control pressed last: expected [ 'top', '528px' ] to deeply equal [ 'bottom', '597px' ]" (P6 also red)
- P6, PanelQuestion.tsx: both `lastPressRef.current = null;` removed. "after a key: expected [ 'top', '528px' ] to deeply equal [ 'bottom', '672px' ]"
- RB12c, re-observed at its new site, App.tsx: `asking === null ? null : { id: asking,` becomes `{ id: asking ?? 0,`. "no run, no ask: expected <div …" (RB12a, RB12f, P9 also red)

**Once, at 0fb429f88** (the later commit is one e2e line): typecheck, whole vitest (163 files), npm run build and the app's build passed; DuckDB not compiled. verify-test-claims PASS, verify-cites PASS, verify-quotes PASS for KNOWN-LIMITATIONS.md and e2e/README.md. The shell has no lint script.

**E1, the 8 cells run** (one entry only; no three-entry cell and no E2). Boxes are x,y wxh. Panel: x 0, y 40, as wide as Layers, 680 high at 768 and 712 at 800. In all 8: both buttons in the window; entry box the same before and after (20,299 160x172 at 200; 20,278 220x121 at 260); scrollTop 0 and 0; block inside Layers, not over the map or the pressed control.

| Layers, window, press | pressed | block | Keep; Cancel | lines | cut |
|---|---|---|---|---|---|
| 200, 1366x768, Open | 16,80 138x21 | 8,395 184x325 | 21,646 106x21; 21,675 158x36 | 14 | yes |
| 200, 1366x768, Recover 1 | 20,391 160x36 | 8,40 184x325 | 21,291; 21,320 | 14 | no |
| 200, 1280x800, Open | 16,80 138x21 | 8,427 184x325 | 21,678; 21,707 | 14 | yes |
| 200, 1280x800, Recover 1 | 20,391 160x36 | 8,40 184x325 | 21,291; 21,320 | 14 | no |
| 260, 1366x768, Open | 16,80 138x21 | 8,482 244x238 | 21,661 106x21; 21,690 183x21 | 9 | yes |
| 260, 1366x768, Recover 1 | 20,349 166x21 | 8,482 244x238 | 21,661; 21,690 | 9 | no |
| 260, 1280x800, Open | 16,80 138x21 | 8,514 244x238 | 21,693; 21,722 | 9 | yes |
| 260, 1280x800, Recover 1 | 20,349 166x21 | 8,514 244x238 | 21,693; 21,722 | 9 | no |

**"cut" is open.** It records only that the text's scrollHeight exceeds its clientHeight. It reads yes on each Open although the block is the same size as in the Recover cell and well under its maximum height. I take it for rounding, but did not measure by how much.

**Recover: failed, not made again.** RUN-1, RECOVER, DISCARD passed. A1: "expected exactly 1 record_step rows, all ok; saw []". That comes from the making of its first record (open, apply a filter, wait 30 s for the row), before any press of A1. A2: "CDP port 9223 still answers 60 s after the kill"; A1's app was still up, as that path skips its stop. RUN-1 passed through a like open and filter. No question shows in this suite. I have not established the cause, or whether the base shows it.

**Selection:** 18 pass, 0 fail. It left its app open by design; I ended its tree by process id (root cmd.exe 21264; taskkill exit 128 as some children were gone already; nothing left after). **Reopen:** 12 pass, 0 fail.

**What the app printed:** e2e/out/app.log was 0 bytes at each size reading (each launch of the new suite and of the base look; before and after each other suite), so I say nothing of panic lines. **Window:** the four work launches of the new suite printed that it stayed; no suite's output has a closed-page or closed-browser message.

**The look at the base:** failed before the press. Three records were made; in the fourth launch, with the 100k file open, an ArrowLeft on the Layers splitter timed out after 30 s with the width at 228. The debug port answered. So there is no wheel or Tab figure and nothing on whether a button came into the window. Not run again. The new suite therefore sets the sizes before it opens the large file.

**Words I wrote** (not the human's, not ruled):
- KNOWN-LIMITATIONS.md, new item 130: "**An export that had already finished when you asked to stop it is reported by a line that can be out of sight.** If you choose "Cancel the export and go on" and the export finished before the cancel could stop it, the line that says so, and names the bundle, stands below the lists in the Layers panel. Where the lists are long, you see it only after scrolling the panel. The question itself now stands beside the button you pressed." With a source comment saying it is a worker's wording.
- Walkthrough: new Part AR, one row AR1 (the form's section 9, turn 1), blank log. Not run.

**Departures, readings, and one conflict**
1. Items 76 (bullet 11) and 89 are unchanged: what the form replaces them with describes turn 2, and both stay true after turn 1. ADV-2026-12-30-42 item 7 says bullet 11 "stays until turn 1 merges"; if that orders a change in turn 1, it is not done. The bullet of ADV-2026-12-30-35 is not in this tree.
2. **A choice the form does not state:** with equal room above and below, the question goes to the bottom. P1 pins it.
3. The question's text has tabIndex -1 so that Tab from the block reaches the first button. So where the text is cut, Tab does not reach it to scroll it.
4. "The focus goes back" is read as after Escape only; an answer by a button from the keyboard does not return it.
5. If Layers is closed while the focus is on the question, the focus goes to the map.
6. The suite sets the window by setViewportSize (lib.mjs has no size call), and also asserts that the block is not over the pressed control.
7. Five commits, not three.

**numstat by file** (added/removed, form excluded). Under frontends/shell/src: App.selection.test 3/3, App 7/5, AdmissionPanel 7/1, surfaceRegistry 1/1, e2e-test-surface 3/0, OpenDuringExportAsk 7/6, PanelQuestion.test 152/0, PanelQuestion 153/0, StudioLayout.test 17/1, StudioLayout 23/3, placeQuestion.test 33/0, placeQuestion 32/0, look.css 45/3. Under frontends/shell: open-over-changes.mjs 222/0, package.json 1/0, e2e/README 8/0, MANUAL-WALKTHROUGH 10/0. Root: KNOWN-LIMITATIONS 3/0. Over its own line but within a third: PanelQuestion, OpenDuringExportAsk, the suite, the walkthrough.

**Holds** (2026-12-31, UTC)
- base build and look: 00:41:16 to 01:01:30
- whole vitest and build: 01:20:26 to 01:27:19
- app, new suite: 01:41:21 to 02:11:35
- selection, recover, reopen: 02:57:58 to 03:28:13
- Also one app request that never held: I had given its call a one-hour limit, too short for the wait ahead, so I stopped it by process id while it waited and asked again. Nothing had run.

**Not done:** E1 cells 9 to 24; E2; both mutated runs; the sha256 comparison of the fixtures for the new suite (not reached); the base's wheel and Tab look; publishing. The suite's scratch folder stays under D:/wt-data/ask-t1-1231/tmp. At hand-back nothing of mine runs.

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
