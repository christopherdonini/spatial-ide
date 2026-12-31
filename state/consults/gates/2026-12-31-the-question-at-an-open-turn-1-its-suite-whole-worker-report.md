THE QUESTION AT AN OPEN, TURN 1, ITS SUITE AGAIN at dd3e3922e: the cut text's cause seen yes, scrollbar 15 px, cured yes; E1 26 of 26 cells passed, E2 not passed; with their mutations E1 not run, E2 not run; lines 774 of 797, files 18 of 18.

REPORT PATH: state/consults/gates/2026-12-31-the-question-at-an-open-turn-1-its-suite-whole-worker-report.md

**First: E2 is red by a fault of my suite, not of the app as far as the run shows.** Its lines:
`E2: spot [74,337.5]; after Keep {"block":true,"working":false,"question":false}, 0 answers, 0 recoveries; after the second click {"block":true,"working":false,"question":false}, 0 answers, 0 recoveries`
`FAIL (E1 E2): E2: the second click met a button`
`debug port answers: true`
The suite's `rows` helper counts only class A headers and class B lines that name the command. `dataset.openDuringExport` is a class C row (console/surfaceRegistry.ts), and ConsolePanel.tsx draws such a row as its statement alone. So the count of answers is 0 whatever happens, and the wanted `1 answers` can never be met. E2 had never been reached: every earlier run of the suite stopped in E1. The message is wrong for this reading: after the second click the block stood over the spot, no question, no working button, both counts unchanged. The answer's row was not seen, so E2 did not pass.
**Proposed, not applied** (a check that failed is not mine to edit): count the `.console-entry-class-c` lines that hold the statement's words, `answering the question asked when a dataset is opened while an export runs`.

**What was wrong in my first build, and how each was found and cured**
1. **Text cut with room to spare.** A launch's first question, and a later one after a small window, lost 36 px of text at 200 px (18 at 260) behind a scrollbar. Found by the sizes the suite run at 3c7525f71 printed. A look showed the box sized without the bar it was laid out with. Check seen red at 422c3aab0: `the question's text is cut (270 px in 234) while the block, 325 px high, is lower than its greatest height 611px`. Cured by `scrollbar-gutter: stable`, 37ddc3f21.
2. **The block stood 10 px over the pressed control** when held to its greatest height: content-box put 18 px of padding and edge on top of "room less 8". Found by the look's heights against max. Check seen red at 37ddc3f21: `the block comes nearer than 8 px to the pressed control (one pixel allowed for rounding): block 91 to 372, control 80 to 101`. Cured by `box-sizing: border-box`, 93cf8e6e6.

jsdom lays nothing out: the suite's two checks are the tests of both cures. The price of 1: a text 15 px narrower, the block 361 px against 325 at 200 px, 256 against 238 at 260.

**The run at 93cf8e6e6 was red at its 15th cell:** the suite's own export was refused before the press (`the view changed after the summary was shown`), so no export ran and no question was owed. Changed for it, dd3e3922e: each launch waits once, after the large file is open, until the render trace is quiet 2000 ms (bound 45 s); it fails if it is not, or held no line; and a press whose export has ended fails as INCONCLUSIVE before the click. This run: at rest in all 10 launches that export (162 to 331 lines), no INCONCLUSIVE, no refusal before a press. That the map moved in the red run stays likely, not observed: the wait is no proof of it.

**Before (422c3aab0) and after both cures**, Layers 200 px, one entry: text scroll/client, block height, max. Bar 15 in all. The after column was read at 93cf8e6e6, whose product code this head has.

| reading, window height | before | after | gap after |
|---|---|---|---|
| L1 first question, Open, 768 | 270/234, 325, 611 | 270/270, 361, 611 | 258 |
| L2 same, made small, 528 | 270/234, 325, 371 | 270/270, 361, 371 | 18 |
| L2 same, back, 768 | 270/234, 325, 611 | 270/270, 361, 611 | 258 |
| L2s same, made small, 420 | 270/190, 281, 263 | 270/172, 263, 263 | 8 |
| L2s same, back, 768 | 270/234, 325, 611 | 270/270, 361, 611 | 258 |
| L3 press before, Recover, 528 | 270/219, 310, 292 | 270/201, 292, 292 | 8 |
| L3 later, Open, 768 | 270/234, 325, 611 | 270/270, 361, 611 | 258 |
| L3s press before, Recover, 420 | 270/111, 202, 184 | 270/93, 184, 184 | 8 |
| L3s later, Open, 768 | 270/234, 325, 611 | 270/270, 361, 611 | 258 |

**E1, all 26 cells passed.** B or T: the block at the panel's bottom or top end; then text scroll/client. Bar 15 in every cell.

| entries, panel, window | Open | Recover 1 | Recover 2 | Recover 3 |
|---|---|---|---|---|
| 1, 200, 1366x420 | B 270/172 | T 270/93 | none | none |
| 1, 200, 1366x768 | B 270/270 | T 270/252 | none | none |
| 1, 200, 1280x800 | B 270/270 | T 270/252 | none | none |
| 1, 260, 1366x768 | B 180/180 | B 180/180 | none | none |
| 1, 260, 1280x800 | B 180/180 | B 180/180 | none | none |
| 3, 200, 1366x768 | B 270/270 | T 270/270 | T 270/270 | T 270/270 |
| 3, 200, 1280x800 | B 270/270 | T 270/270 | T 270/270 | T 270/270 |
| 3, 260, 1366x768 | B 180/180 | B 180/180 | T 180/180 | T 180/180 |
| 3, 260, 1280x800 | B 180/180 | B 180/180 | T 180/180 | T 180/180 |

Where a box is shorter than its text, the block is at its max. In every cell: both buttons in the window, nothing moved, block inside the panel, off the map, 8 px or more from the pressed control, 5 lines of text or more.

**E2:** not passed, as above. **Mutations:** neither run; none was applied.

**Exports of E1's 26 presses:** `cancelled` 20; `success` 4 (no Cancel button, waited for); `refused` 2, both `publish.cancelled: cancelled: no bundle exists under the destination name and the staging directory has been removed`. E2's export had no end printed.

**App log:** 0 bytes at all 13 launches. **Window:** `window stayed: true` in all 9 E1 launches; E2's launch failed before the line, its debug port answering. Fixtures' sha256 unchanged.

**Commits since 3c7525f71:** 422c3aab0, 34a658500, 37ddc3f21, 93cf8e6e6, dd3e3922e; no amend since the one reported. Type check and `node --check` passed at dd3e3922e. By `git diff --numstat origin/main...HEAD`: the suite 244 added, 0 removed (past its own line); look.css 47 added, 3 removed.

**Holds, 2026-12-31, all released:** 04:44:15Z to 04:46:04Z; 04:52:05Z to 04:59:48Z; this order's, asked 170 minutes, 05:05:38Z to 05:18:17Z, E1 and E2 05:05:39Z to 05:17:54Z, exit 1. Floor above at both ends. After each run no app process of this worktree stood.

**Not done:** E2 to a pass, both mutated runs, the unit tests at the new head, the recover suite's hold; the red ends the work. Tree clean at dd3e3922e; branch not published; nothing of mine runs. The two earlier presses without a question keep their own entry. I run as claude-sonnet-5-6, no override; my context was compacted earlier.

No call was refused.

THE RECOVER SUITE AGAIN: not run, so there is no second report; its hold was not asked for.

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
