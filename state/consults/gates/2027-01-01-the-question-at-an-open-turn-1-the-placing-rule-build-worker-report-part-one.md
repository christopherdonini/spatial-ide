PART ONE DONE
REPORT PATH: state/consults/gates/2027-01-01-the-question-at-an-open-turn-1-the-placing-rule-build-worker-report.md

Order 12 and the two pages beside it were read whole. Size and hash matched. The start was 46ce22a26, clean. No hold was taken and no app started. Part two has not begun.

## The two commits
1. `adc4a21ada98727e89059060ef32a76acb6afa4a`, `test: the placing rule of the question, P7 to P10, written before its code`
2. `24b2c8621b031b8d65eab4f5cd0776c9abdcb59a`, `test: shell: the open-over suite lowers the window and presses the ground`

Both are signed off, carry the Claude Sonnet 5.6 trailer and are not published. The head is 24b2c8621, clean.

## P7 to P10 on the code as it is
Each of the two files was run alone, once.

| Test | Result | Reading | Foretold by item 4 |
|---|---|---|---|
| P7 | red | `placed from the button, not from the ground: expected [ 'bottom', '0' ] to deeply equal [ 'top', '528px' ]` | bottom, 0 |
| P8 | green | | green |
| P9 | red | `the window is lower: expected [ 'bottom', '66px' ] to deeply equal [ 'top', '285px' ]` | bottom, 66 px |
| P10 | red | `expected { side: 'top', maxHeight: 528 } to deeply equal { side: 'top', maxHeight: 384 }` | 528 px |

P1, P2, P3, P5 and P6 in the same two files are green, with names and assertions unchanged. Logs: `D:/wt-data/ask-t1-1231/m12/old-PanelQuestion.log` and `old-placeQuestion.log`.

## The suite
- `node --check` exits 0. E9a and E9b have not run.
- `node e2e/open-over-changes.mjs` now runs E9a, E9b, E1, E2. Each can be named alone. The entry in `e2e/README.md` names both.
- Every E9 reading is printed with side, greatest height, panel, map, block, both buttons and lines. A condition that fails is named in the red line.
- **E9a on the old code should read:** `E9a made lower, 1280x480: did not hold: both buttons inside the window and the block; the question at the top`.
- **E9b on the old code should read:** `the same greatest height (..., then 0px)`, with the buttons not shown.

These two lines come from reading the code, not from a run.

## Size
`git diff --numstat e8e583d06...HEAD` gives 930 lines in 18 files. The stop is 940.

| File | Added | Removed |
|---|---|---|
| `KNOWN-LIMITATIONS.md` | 5 | 2 |
| `MANUAL-WALKTHROUGH.md` | 10 | 0 |
| `e2e/README.md` | 8 | 0 |
| `e2e/open-over-changes.mjs` | 335 | 0 |
| `package.json` | 1 | 0 |
| `App.selection.test.tsx` | 3 | 3 |
| `App.tsx` | 7 | 5 |
| `AdmissionPanel.tsx` | 7 | 1 |
| `surfaceRegistry.ts` | 1 | 1 |
| `e2e-test-surface.ts` | 3 | 0 |
| `OpenDuringExportAsk.tsx` | 7 | 6 |
| `PanelQuestion.test.tsx` | 208 | 0 |
| `PanelQuestion.tsx` | 153 | 0 |
| `StudioLayout.test.tsx` | 17 | 1 |
| `StudioLayout.tsx` | 23 | 3 |
| `placeQuestion.test.ts` | 38 | 0 |
| `placeQuestion.ts` | 32 | 0 |
| `look.css` | 47 | 3 |

**Part two has about 10 lines left.** I estimate it needs about 5. About 3 are for the code and item 3's comment. About 2 are for the `(same item)` comment in `e2e-test-surface.ts`, because that line is still main's own.

## Where I left the order, or chose
- **Order of the steps:** E9a and E9b run before E1 and E2. Each wants one entry in the start's list, and E1 and E2 leave three.
- **"Shown" in E9:** it uses the suite's own "inside the window", which also asks that the button is the topmost element at its middle, and then "inside the block". That is a little stricter than item 5's words.
- **P9:** it is one test, with item 4's two cases one after the other.
- **Mutation comments:** P7 to P10 each have a `RECORDED MUTATION` line and no `OBSERVED` line.
- **Type check:** not run, since part one allows single vitest files only. It comes in step 6.

I saw no place where the order and the amendment differ.

**One question before part two.** Do you want `OBSERVED AT` lines for P7 to P10, as P1 to P6 have? Writing them after the mutations would move the head that the evidence must stand on. Unless you say otherwise, I give the readings in the report only.

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged: the first of two hand-backs. The path it names holds the second, which covers the whole build.*
