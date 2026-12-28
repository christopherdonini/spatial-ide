PROBE 3 P-B, A PLACE NORTH OF THE FIRST VIEW: tiles at the place base 13, head 10; after the change base 5, head 5; the complete sentence at every rest base no, head no; the statement gave way in 1 of 3; windows lost none; floors held yes
REPORT PATH: state/consults/gates/2026-12-27-covering-piece-p-b-a-third-probe-a-place-north-of-the-first-view-tester-report.md

The "no" is only the rest after the open, which shows the render-budget sentence on both sides. At the place and after the change both sides show the complete sentence.

A false start came before this: my script read the canvas's box before any dataset was open, so the locator timed out and `rests-base` ended with rc=3. Its outputs are kept in `probe-3/false-start`, and the script as it ran is `place3-false-start.mjs`.

**Read this first: the place is short of the order's arithmetic**
- Centre at the place: northing about 1,288,254 (origin 1,200,000 + target 88,253.89), easting 2,640,940, zoom -4.4697. The order said about 1,298,000 at about -4.47.
- The drag moved the view north by 88,254 m, which is 576 px at the open's zoom, against "about 640". My inference, not measured: the drag's start takes one of the ten steps.
- I read this as "about where I say" (zoom as said, tiles asked there on both sides), so I ran part 2. That is my judgment. If 10 km south counts as elsewhere, part 2 (`running-head`) is a run the order did not allow, and the caller should decide whether to use it.
- The order's estimate of about 150,000 points in view was not checked. The status counts loaded features "including any outside the view".

**Changed lines** (`diff place3-false-start.mjs place3.mjs`; `node --check` passed)
```
128,130c128,132
<   const box = await page.locator(".working-canvas").boundingBox();
<   const win = await page.evaluate(() => ({ width: window.innerWidth, height: window.innerHeight, dpr: window.devicePixelRatio }));
<   console.log(`GEOMETRY ${JSON.stringify({ canvas: box, window: win })}`);
---
>   async function geometry() {
>     const box = await page.locator(".working-canvas").boundingBox();
>     const win = await page.evaluate(() => ({ width: window.innerWidth, height: window.innerHeight, dpr: window.devicePixelRatio }));
>     console.log(`GEOMETRY ${JSON.stringify({ canvas: box, window: win })}`);
>   }
133a136
>     await geometry();
142a146
>       if (n === 1) await geometry();
```
Geometry read after the first open: canvas x 266, y 40, 668 x 712; window 1280 x 800, dpr 1.

**Rests** (`rests-base.log`, `rests-head.log`). Every rest was reached. Origin is 2640940, 1200000 and target x is about 0 throughout.

| side, step | sentence | in flight / queued | vertices = features | tile / statement queries since last step | zoom | target y |
|---|---|---|---|---|---|---|
| base open | budget | 0 / 10 | 2000000 | 46 / 0 | -7.2594 | 0 |
| base place | complete | 0 / 0 | 1847254 | 13 / 0 | -4.4697 | 88253.89 |
| base after change | complete | 0 / 0 | 1781894 | 5 / 0 | -5.4696 | 88253.89 |
| head open | budget | 0 / 10 | 2000000 | 46 / 0 | -7.2594 | 0 |
| head place | complete | 0 / 0 | 1847254 | 10 / 1 | -4.4697 | 88253.89 |
| head after change | complete | 0 / 0 | 1803168 | 5 / 0 | -5.4696 | 88253.89 |

- Budget sentence, verbatim from both files: "Showing 2000000 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling is paused until the next pan or zoom."
- Complete sentence, verbatim form from the same files: "Showing all features in view. <n> features loaded, including any outside the view." `<n>` is the features column.
- Head at the place: the statement ended `CompletedCounted — unread 0, row limit reached false` (`rests-head.log`).
- Pictures: at the place and after the change the canvas is wholly filled with points on both sides.

**Running, head only, three opens in one app** (`running-head.log`)

| open | statement seen before the change | tile queries at the place before it | tile queries after the change / asked before its first tile ended | statement after the change | sentence at rest |
|---|---|---|---|---|---|
| 1 | yes | 7 | 5 / 3 | did not give way; not asked again | complete, 1729436 |
| 2 | yes | 7 | 5 / 3 | gave way; asked once more, ended counted | complete, 1886252 |
| 3 | yes | 10 | 5 / 3 | did not give way; not asked again | complete, 1803168 |

- Gave-way line, open 2, verbatim from `running-head.log`: "candidate-unplaced-rows-gave-way: sh_56053047df8bab49ecbadb1b6456c7d1: cancelled because a tile is asked for"
- Then, verbatim from the same file: "candidate-unplaced-rows-terminal: sh_e06efb9d5f6366c913930fd2b288b34e: CompletedCounted — unread 0, row limit reached false"
- Opens 1 and 3, the statement ended before the change reached it. In `running-head-session.log` its end (`CompletedCounted — unread 0, row limit reached false`) follows the last tile of the place and precedes every tile end of the change, with no gave-way line. My log line "after the change" means only that the page received the end after the wheel event. Neither open was made again.

**The four answers**

| | base | head |
|---|---|---|
| a. tiles asked at the place | yes, 13 | yes, 10 (running: 7, 7, 10 before the change) |
| b. at least three tiles after the change | yes, 5 | yes, 5 (running: 5, 5, 5) |
| c. complete sentence at the place and after the change | yes, yes | yes, yes (running: yes after the change in all three; no rest is taken at the place) |
| d. statement asked at the place, giving way in each of three opens | not applicable | asked: yes; gave way in each: **no, 1 of 3** |

**Seen at base, to report loudly** (neither is in the head runs' logs I read)
- Two connection refusals at base during the step to the place or the change (`rests-base.log`, printed before the place's rest line). Each reads, verbatim: `CONNECTION REFUSAL: {"code":"engine.connections_exhausted","fields":{"capacity":"4","class":"stream"},"message":"refused: this dataset's stream connection capacity (4) is fully leased. The engine refuses rather than queueing; queueing would decide an admission policy that is reserved elsewhere"}`
- `rests-base-session.log` has 2 `tile-stream-mint-refused` and 4 `tile-stream-mint-abandoned`. Base's 13 tile queries at the place may include re-asks from these; I did not separate them.
- The base app's output (`app-rests-base.log`) has a panic in thread `engine-geoparquet-stream`, message verbatim: "Failed to fetch Arrow record batch: INTERRUPT Error: Interrupted!"
- I did not treat either as a failed first look: the first look ended `Completed` and the run reached all three rests.

**What this does not show**
- No timing is a result here.
- One run of `rests` a side and three opens of `running`: 1 of 3 is not a rate.
- It does not show that the statement gives way reliably at this place. In two opens there was nothing left to cancel.
- The base against head differences in features after the change and in tile counts at the place are single readings, with refusals on the base side.
- It does not show picking, frame time or memory.

**Harness, the four classes**
- Interface: the measure builds, real mouse and wheel input over CDP. The file is opened by the `openPath` test hook, not the dialog.
- Claims: each points to a file named above in `D:/wt-data/pb-runs-1227/probe-3`.
- Results-file lines: I wrote no tracked file.
- Reaching the readings: all three runs ended with rc=0 and every rest in the tables was reached.

**Checks**
- `check-before.log` and `check-after.log` each have 9 ` equal ` lines (heads, worktree state, exe hashes, the three data files).
- Floors read "above floor" for C and D before and after both holds. Both holds were released (`hold-1.txt`, `hold-2.txt`).
- Afterwards: no own process left, nothing listening on 9223.
- The machine's status, read before each hold, showed no booking and no timed run's hold.
- Each run's session log was copied by the script alone; I read the copies only.

**Departures**
- I ran part 2 on my own reading of the place, as above.
- The status read before part 1 and the edit of `place3.mjs` came before hold 1; the machine hash is inside `hold-1.txt` and `hold-2.txt`.
- The launch helper again appended to the head worktree's gitignored `frontends/shell/e2e/out/measure-app.log`.

**Model and handoff:** claude-sonnet-5-6, no override. My context was compacted once, between the false start and this restart, and I continued from the summary.

No call was refused.

---

*Filed by the custodian as the tester gave it, unchanged. The false start that it names is the first start of this probe; ADV-2026-12-27-65 item 6 let it start again with the one correction. The raw lines that the report rests on stand in the file beside this one.*
