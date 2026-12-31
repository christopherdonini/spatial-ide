THE QUESTION AT AN OPEN, TURN 1, ITS SUITE AGAIN at 93cf8e6e6: the cut text's cause seen yes, scrollbar 15 px, cured yes; E1 14 of 26 cells passed, E2 not run; with their mutations E1 not run, E2 not run; lines 769 of 797, files 18 of 18.

REPORT PATH: state/consults/gates/2026-12-31-the-question-at-an-open-turn-1-its-suite-again-worker-report.md

**First: E1 stopped red at its 15th cell, and the suite now says why: the export had been refused before the press, so no question was owed.**
`FAIL (E1 E2): page.waitForSelector: Timeout 10000ms exceeded.`
`- waiting for locator('.open-during-export-ask')`
`debug port answers: true`
At E1 entries=3, 200 px, 1280x800, Open. Before the click: ended true, status `refused`, words `[P6 placeholder] The export was not run, because the view changed after the summary was shown. Nothing was written. Check the summary, then choose Export interactive map… again.`; under the point the button `Open GeoParquet…`; file `100k-happy-path.parquet` (name only here). After the wait: the same export and button, file `filter-zoned.parquet`; another file open: true.
My reading, not observed: the suite starts a launch's first export right after the file opens, while the map still moves to it. The open without a question then is what an open with no export running does. The earlier press without a question (run at 3c7525f71, 3 entries, 260 px, 1280x800, Open) printed nothing of its export, so I do not say it was the same. It keeps its own entry. I changed nothing for this.

**What was wrong in my first build, and how each was found**
1. **Text cut with room to spare.** A launch's first question, and a later one after a small window, lost 36 px of text at 200 px (18 at 260) behind a scrollbar. Found by the sizes the suite run at 3c7525f71 printed; no check asked it. Cause seen by the look: the box was sized without the bar it was laid out with. Check seen red at 422c3aab0: `the question's text is cut (270 px in 234) while the block, 325 px high, is lower than its greatest height 611px`. Cured by `scrollbar-gutter: stable`, 37ddc3f21. `cure.patch` and its unit test are not in.
2. **The block stood 10 px over the pressed control** when held to its greatest height: content-box put 18 px of padding and edge on top of "room less 8". Found by the look's heights against max. Check seen red at 37ddc3f21: `E1 entries=1, 200 px, 1366x420, Open: the block comes nearer than 8 px to the pressed control (one pixel allowed for rounding): block 91 to 372, control 80 to 101`. Cured by `box-sizing: border-box`, 93cf8e6e6. It also made my cut-text check 18 px lenient; with border-box it is exact.

jsdom lays nothing out: the suite's two checks are the tests of both cures. The price of 1: a text 15 px narrower, the block 361 px against 325 at 200 px, 256 against 238 at 260.

**The same readings before (422c3aab0) and after (93cf8e6e6)**, Layers 200 px, one entry. Each cell: text scroll/client, block height, max. Bar 15 in all.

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

Gap is the distance to the pressed button's box, not printed before. After: 9 readings, no cut below the max, no block above it, none nearer than 8.

**E1, the 26 cells** at 93cf8e6e6. B or T: the block at the panel's bottom or top end; then text scroll/client. Bar 15 in every cell run.

| entries, panel, window | Open | Recover 1 | Recover 2 | Recover 3 |
|---|---|---|---|---|
| 1, 200, 1366x420 | pass B 270/172 | pass T 270/93 | none | none |
| 1, 200, 1366x768 | pass B 270/270 | pass T 270/252 | none | none |
| 1, 200, 1280x800 | pass B 270/270 | pass T 270/252 | none | none |
| 1, 260, 1366x768 | pass B 180/180 | pass B 180/180 | none | none |
| 1, 260, 1280x800 | pass B 180/180 | pass B 180/180 | none | none |
| 3, 200, 1366x768 | pass B 270/270 | pass T 270/270 | pass T 270/270 | pass T 270/270 |
| 3, 200, 1280x800 | **failed** | not run | not run | not run |
| 3, 260, 1366x768 | not run | not run | not run | not run |
| 3, 260, 1280x800 | not run | not run | not run | not run |

Where a box is shorter than its text, the block is at its max. Least lines shown: 5 (420, Recover). Every passed cell: buttons in the window, nothing moved, block inside the panel, off the map, 8 px or more from the control.

**E2:** not run. **Mutations:** not run; none was applied.

**Exports in E1, 14 passed presses:** `cancelled` 12; `success` 1 (no Cancel button, waited for); `refused` 1, `publish.cancelled: cancelled: no bundle exists under the destination name and the staging directory has been removed`. The failed press: refused before it, words above. In the look all 5 ended `refused` with those `publish.cancelled` words.

**App log:** 0 bytes at all 14 launches of this hold. **Window:** `window stayed: true` in the look and in the 6 E1 launches that finished; the 7th failed before its line and its debug port answered. The first-red run failed before the line too. Fixtures' sha256 unchanged.

**Commits:** 34a658500 (suite: the 1366x420 launch first, the 8 px check), 37ddc3f21, 93cf8e6e6. I amended 37ddc3f21's message once, unpublished, to correct its figures. By `git diff --numstat origin/main...HEAD`: the suite 239 added, 0 removed (13 past its own line, as before); look.css 47 added, 3 removed. Type check and `node --check` passed at 34a658500; the two later commits are CSS only. Unit tests not run at these heads.

**Holds, 2026-12-31, both released:** order 5's, 04:44:15Z to 04:46:04Z. This order's, asked 170 minutes, 04:52:05Z to 04:59:48Z: red run 04:52:06Z to 04:52:40Z, exit 1 as expected; look 04:53:01Z to 04:53:43Z, exit 0; E1 and E2 04:54:03Z to 04:59:24Z, exit 1. Floor above at both ends. After each run no app process of this worktree stood.

**Not done:** 11 cells of E1, E2, both mutated runs, the recover suite's hold, any run after the red. Tree clean at 93cf8e6e6; branch not published; nothing of mine runs. I run as claude-sonnet-5-6, no override; my context was compacted earlier.

No call was refused.

THE RECOVER SUITE AGAIN: not run, so there is no second report; its hold was not asked for, the work having stopped at E1's red.

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
