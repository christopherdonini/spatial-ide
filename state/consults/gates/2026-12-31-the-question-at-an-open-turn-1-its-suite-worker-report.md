THE QUESTION AT AN OPEN, TURN 1, ITS SUITE at 3c7525f71: E1 20 of 24 cells passed, E2 not run; with their mutations E1 not run, E2 not run; the look at the base not made, by ruling; lines 754 of 797, files 18 of 18.

REPORT PATH: state/consults/gates/2026-12-31-the-question-at-an-open-turn-1-its-suite-worker-report.md

**First: a fault of the piece. Lines of the question's text are cut while there is room for them.** It shows on all 7 Open cells that ran. The text is taller than its box by 36 px in a 200 px panel (270 against 234, two lines) and by 18 px in a 260 px panel (180 against 162, one line); the rest is reached only by scrolling. The block stands 325 and 238 px high, under a max height of 611 px (window 1366x768) or 643 px (1280x800). On the 13 Recover cells scroll and client height are equal (234, 162). The suite passes these cells: it asks for 3 lines or more. I changed nothing.

**What makes Open and Recover differ (my reading of the code, not observed).** The text is one constant string and the block has the same size. Open is always the first question of a launch. In PanelQuestion.tsx `place` starts at max height 0, and later questions start from the last question's value. So the first question is drawn once squeezed to nothing, where `overflow-y: auto` gives the text a scrollbar. I read it that WebView2 keeps that scrollbar when the height is then raised, so the text wraps narrower inside a box sized without it. The scrollbar's width was not printed. The jsdom tests have no layout and cannot see this.

**The failed check** (suite line 133, the first press, Open, of the last launch: 3 entries, 260 px, 1280x800):
`FAIL (E1 E2): page.waitForSelector: Timeout 10000ms exceeded.`
`- waiting for locator('.open-during-export-ask')`
`debug port answers: true`
Why no question came is **not known**: the export may have ended before the click, the click may have missed, or the app opened without asking, which would be a product fault. The suite cannot tell these apart, because its INCONCLUSIVE line comes after this wait. Seven earlier Open presses got their question. The run's audit log stands at D:/wt-data/ask-t1-1231/audit/audit.jsonl; I did not open it, since the brief rules out `*.jsonl`. No second run.

**The 24 cells.** B or T: the block at the panel's bottom or top end. "cut n": text taller than its box by n px.

| entries, panel, window | Open | Recover 1 | Recover 2 | Recover 3 |
|---|---|---|---|---|
| 1, 200, 1366x768 | pass B, cut 36 | pass T | none | none |
| 1, 200, 1280x800 | pass B, cut 36 | pass T | none | none |
| 1, 260, 1366x768 | pass B, cut 18 | pass B | none | none |
| 1, 260, 1280x800 | pass B, cut 18 | pass B | none | none |
| 3, 200, 1366x768 | pass B, cut 36 | pass T | pass T | pass T |
| 3, 200, 1280x800 | pass B, cut 36 | pass T | pass T | pass T |
| 3, 260, 1366x768 | pass B, cut 18 | pass B | pass T | pass T |
| 3, 260, 1280x800 | **failed** | not run | not run | not run |

In each passed cell both buttons were in the window and on top; the block was inside the Layers panel, off the map and off the pressed control; no entry and no panel scroll moved at the press. Lines showing: 14 at 200 px, 9 at 260 px. Block: 184x325 at 200 px, 244x238 at 260 px.

**E2:** not run, so it has no reading. Its question is also the first of its launch (a Recover), so it would bear on the reading above.

**Mutations:** not run, by order 4a. No mutation was applied in this hold.

**How the 20 presses' exports ended:** Cancel pressed and `cancelled`, 15; Cancel pressed and `refused`, 2 (200 px, 1366x768: Recover 1 with 1 entry, Recover 3 with 3); no Cancel button, waited for, `success`, 3. The `refused` ones I cannot explain; the suite prints the status only. The failed press's export has no ending printed.

**App log:** 0 bytes at each of 11 launches (8 of E1, 3 making records), so no panic line and no interrupted line.

**Window:** `window stayed: true` in all 7 launches that finished. The 8th failed before that line; its debug port answered, and the suite then stopped it. The fixtures' sha256 was unchanged.

**The commit of this order:** 3c7525f71, `test: shell: the open-over suite ends its own export`: Cancel by a page call, and the text sizes and max height in each cell's line. No check added or changed. Type check passed. The suite is 226 lines (its own 170, a third over allowed).

**Time limit on a run:** head/run-limited.mjs, in my folder, runs the suite as its child. At the limit it runs `taskkill /T /F` on that node while it still lives, so a launch just begun goes with it, detached children included. I tried it on a stand-in first. Then end-app.ps1 ends what is left, and two looks follow. The limit (5400 s) was not reached.

**The hold** (110 minutes asked): 2026-12-31 03:42:16Z to 04:02:04Z, released. Suite 03:42:18Z to 04:01:39Z, exit 1. After it the debug port was silent, and the looks at 04:02:00Z and 04:02:01Z found no process of this worktree's app. At 04:04Z only my own checking call was running. Tree clean at 3c7525f71. Branch not published.

**Not done:** 4 cells of E1, E2, both mutated runs, the look at the base (by ruling), any run or change of `recover.mjs`, any product change.

I observe myself running as claude-sonnet-5-6, no override. My context was compacted during the work.

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
