RESULT: the release build does not show it - a reopened project's zoom, 7 reopens

REPORT PATH: state/consults/gates/2026-12-31-a-reopened-projects-zoom-on-a-release-build-tester-report.md

In all 7 reopens the first picture, taken before any camera move, was drawn at the saved zoom. None was drawn at 1 px/m (80 px squares). The 3 reopens in set 2 carry the most weight, because there the saved zoom differs from both the fitted zoom and 0. 8 launches were made; 1 failed to attach and reached no reopen.

**A fault in my script, and what was run how often**
- **Set 1** (`run.mjs`: R1-1, R2-1, R1-2, R2-2, each once). The script changed the zoom only if the fitted zoom was near 0. It was 0.3296, so the saved zoom was the fitted one and the grid view was never set. Set 1 rules out drawing at 1 px/m. It cannot tell a restored view from a fresh fit.
- **Set 2** (`run2.mjs`: R1-3, R2-3, R1-4). The release build has no hook to set the view, so one mouse-wheel step set zoom 0.5895 before saving. R1-4 failed at launch and was not run again. The script then stopped, so R2-4 never started.
- **R2-4** (`run3.mjs`, once). It had never been started. It ran in a fresh store on the project R1-3 saved.

**Figures**
Method: the three top-left squares are measured in a page screenshot (connected fill pixels). Drawn px/m is their mean side divided by 80 m. Held px/m is 2^(held zoom). Scale item px/m is the bar width divided by its label, 50 m. Viewport 1366x768. Dataset: `E1.parquet`, 20 squares, EPSG:2056.

| picture (in `shots/`) | three sides, px | drawn | held | scale item |
|---|---|---|---|---|
| R1-1-saved.png | 100x99, 100x99, 100x99 | 1.244 | 1.257 | 1.257 |
| R1-1-first.png | same | 1.244 | 1.257 | 1.257 |
| R1-1-moved.png | same | 1.244 | 1.257 | 1.257 |
| R2-1-first.png | same | 1.244 | 1.257 | 1.257 |
| R2-1-moved.png | same | 1.244 | 1.257 | 1.257 |
| R1-2-saved.png | same | 1.244 | 1.257 | 1.257 |
| R1-2-first.png | same | 1.244 | 1.257 | 1.257 |
| R1-2-moved.png | same | 1.244 | 1.257 | 1.257 |
| R2-2-first.png | same | 1.244 | 1.257 | 1.257 |
| R2-2-moved.png | same | 1.244 | 1.257 | 1.257 |
| R1-3-saved.png | 120x120, 119x120, 120x120 | 1.498 | 1.505 | 1.505 |
| R1-3-first.png | same as R1-3-saved | 1.498 | 1.505 | 1.505 |
| R1-3-moved.png | same | 1.498 | 1.505 | 1.505 |
| R2-3-first.png | same | 1.498 | 1.505 | 1.505 |
| R2-3-moved.png | same | 1.498 | 1.505 | 1.505 |
| R2-4-first.png | same | 1.498 | 1.505 | 1.505 |
| R2-4-moved.png | same | 1.498 | 1.505 | 1.505 |

Picture hashes (identical pictures share one):
- R1-1-saved, R1-2-saved: 262f8f4ec348375c97d076a48c8a959d1ef4d623427bc444fbb9f8a06d27ec27
- R1-1-first, R2-1-first, R1-2-first, R2-2-first: b5561a0a838f08d6270497d692db00d5dd39a2e57a3e9be719e256ab67f1221a
- R1-1-moved, R2-1-moved, R1-2-moved, R2-2-moved: 7857f19bd78df74acfaf148b171dcf1af4c3fd33f39ba0361767ec4bd346b332
- R1-3-saved: fc0561a17f9e69a8c84c129e7fdb727111958a2f43f60a1fad1408f3291ffdaf
- R1-3-first, R2-3-first, R2-4-first: 68bed5725b538b74d6877b7d7b86954ab6ef06b78c961c6da50a6ab18563f549
- R1-3-moved, R2-3-moved, R2-4-moved: 284564a92920d6580eff43a7cac758fd08efad6c5f1268b17d449ce52500c257

**Do the three readings agree?**
- **R1, reopen in the same window.** Yes, in R1-1, R1-2 and R1-3, both before and after the camera move. Drawn is within 1.1% of held in set 1 and 0.5% in R1-3, which is whole-pixel rounding. Held and scale item match.
- **R2, reopen in a new start.** Yes, in R2-1, R2-2, R2-3 and R2-4, before and after the move, with the same margins.
- **The camera move** changed the held centre and left the drawn size and zoom unchanged. No correction appeared.
- **Saved zoom** was 0.3296 in set 1 and 0.5895 in set 2, neither near 0. At 1 px/m the squares would be 80 px, against about 100 and 120 seen.

**Control, before any launch: passed.** The same measure function read my earlier development-build pictures in `D:/wt-data/ed-1231/shots`. `M1a-r2-after.png` and `M1b-r1-after.png` read 80x80. Their `-after-gridview` pictures read 111x111. So the measure can see the fault.

**Launches and how each ended**

| launch | window stayed | end |
|---|---|---|
| R1-1, R2-1, R1-2, R2-2, R1-3, R2-3, R2-4 | yes | stopped by the harness (tree kill of its own child) |
| R1-4 | not observed, no page attached | debug port did not answer in 300 s; the harness killed its child |

- Each of the 8 printed outputs (`logs/launch-<run>.log`) holds 277 bytes of start lines. Among them: 0 panic lines and 0 interrupted-fetch lines.
- R1-4's output says the debug port 9223 was opened, yet it never answered. I did not establish why. No process of that program name was running when I looked afterwards, and the port did not answer.

**Hashes and state**
- Program before the first launch: 2492e6f35c7ec39f118ac68e0f448ac585af7b52db814551fd73c5a2e41f54c9
- Program after the last launch: 2492e6f35c7ec39f118ac68e0f448ac585af7b52db814551fd73c5a2e41f54c9
- Checkout `D:/wt/canvasfree-base-1226` is at 18c3125f02f7122e758ae846122cb407b9ed567e, with 0 lines of `git status --porcelain`. The launches appended to the git-ignored `e2e/out/measure-app.log`.
- Nothing was built. The logs total 18,191 bytes. The floor check held before and after each hold.

**Departures from the order**
- There were three machine holds, not one: one per set and one for R2-4. Each was released.
- The grid view was not set. Set 1 used the fitted view and set 2 one wheel step.
- In R1 another file (a copy of the same data) was opened between the save and the reopen. A direct reopen had been refused as already open in my earlier work; I did not try it on this build.
- The camera move was a mouse drag (a pan, +40,+20 px).

**What I did not establish**
- Why the development build shows the fault. React strict mode was not tested; this shows only that these release runs do not show it.
- Restoring a saved centre that differs from the fitted one. The wheel step was at the canvas centre, so the centre stayed the fitted one.
- A saved zoom set any other way, including the grid view's 0.5, or a zoom below the fit.
- Anything about R1-4's reopen, so R1 at a distinct saved zoom stands once, not twice. R2 at a distinct zoom stands twice.
- Other files, window sizes or platforms. This is Windows/WebView2 only.

**Harness limits, the four classes**
- **Interface:** open, save, reopen and the view read went through the measure build's instrumented hooks, not the buttons or dialogs. The wheel and drag were real input.
- **Claims:** each figure above is in `D:/wt-data/zoom-1231/facts/<run>.json` or is computed from it.
- **Results file:** I wrote none.
- **Assertions:** the 7 reopens reached their pictures and R1-4 did not. The scripts assert no agreement; I compared the figures myself.

Scripts are in `D:/wt-data/zoom-1231/tmp` (`measure.mjs`, `run.mjs`, `run2.mjs`, `run3.mjs`, `work*.sh`, `hold.sh`).

Model observed: claude-sonnet-5-6. No override. One context compaction occurred in my run; there was no other handoff.

No call was refused.

---

*Filed by the custodian as the tester gave it, unchanged.*
