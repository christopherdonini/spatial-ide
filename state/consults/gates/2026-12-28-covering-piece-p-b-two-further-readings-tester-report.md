COVERING P-B, TWO FURTHER READINGS: cells ended 7 of 7; Q2 S p95 of sixty: base 3815.4, head 3373.8, difference -441.6, more than 150 no; Q4 P p50: base 225.7, head tonight 241.0, head above by more than a tenth no; first connection failed 0; panic lines 7, others 0; windows lost none; floors held yes

These readings were ruled after the stop on Q2 S was met (ADV-2026-12-28-06). They decide nothing and replace nothing: that stop stands as met.

**For the custodian:** the base alone varies by more than the stop's 150 ms. p95 of one base cell of twenty, four series: 3304.6 (last night), 4088.3, 3416.7, 3497.8. Head: 3465.6, 3426.4, 3355.4, 3383.7.

**Method.** Same two measure exes and timing script, nothing built. Head worktree at 4a6ce6875d016bf1b88765f93d1a263205857628; no file under `frontends/shell/e2e`, `frontends/shell/src`, `kernel`, `engine` or `protocol` differs from 5448f47b0. One hold, each cell one warm-up and 20 counted trials. p95 is the script's own rule, index floor(0.95 n): on 20 that is the longest trial, on 60 the 58th value. All figures in ms. Files are in `D:/wt-data/pb-runs-1227/cells-2`.

## The six Q2 S cells (`reading.log`)
The load is average % / samples above 25 % of 60, at the ask that let the cell start.

| cell | p50 | p95 | longest | load | refusals | panic lines |
|---|---|---|---|---|---|---|
| 01 base | 3159.0 | 4088.3 | 4088.3 | 8.1 / 0, outside, quiet=True | 0 | 0 |
| 02 head | 3104.3 | 3426.4 | 3426.4 | 7.3 / 0 | 0 | 0 |
| 03 base | 3095.4 | 3416.7 | 3416.7 | 7.2 / 0 | 0 | 0 |
| 04 head | 3141.2 | 3355.4 | 3355.4 | 7.0 / 0 | 0 | 0 |
| 05 base | 3082.8 | 3497.8 | 3497.8 | 7.1 / 0 | 0 | 0 |
| 06 head | 3213.0 | 3383.7 | 3383.7 | 7.1 / 0 | 0 | 0 |
| **base, 60** | 3108.2 | 3815.4 | 4088.3 | | | |
| **head, 60** | 3128.8 | 3373.8 | 3426.4 | | | |

- Head p95 of sixty minus base p95 of sixty is -441.6 ms, not more than 150.
- All 126 trials, warm-ups included, rest on "Showing all features in view. 10960 features loaded, including any outside the view."
- All conditions held at the first ask before each of cells 02 to 07.

## The split (`split.mjs`, hash as ordered; whole answer in `split.log`)
Mean and longest over the 20 counted trials. Each longest is that column's own.

| cell | tiles mean / longest | statement mean / longest | remainder mean / longest |
|---|---|---|---|
| 01 base | 607.7 / 933.0 | 0 / 0 | 2679.5 / 3289.0 |
| 02 head | 568.3 / 792.0 | 58.6 / 69.0 | 2483.9 / 2783.4 |
| 03 base | 569.9 / 702.0 | 0 / 0 | 2547.4 / 2822.7 |
| 04 head | 563.5 / 634.0 | 60.1 / 68.0 | 2519.5 / 2685.4 |
| 05 base | 556.0 / 604.0 | 0 / 0 | 2567.5 / 2914.8 |
| 06 head | 573.5 / 709.0 | 52.0 / 80.0 | 2557.8 / 2758.8 |

Each open had 4 tiles in every cell.

## Q4 P at the base (cell 07), beside the head's figures of last night
| | base, now | head, last night |
|---|---|---|
| frame time p50 / p95 / longest | 225.7 / 499.5 / 2192.8 | 241.0 / 537.5 / 2410.7 |
| frames | 1984 | 2021 |
| resident vertices and features | 2,000,000 and 2,000,000 | 2,000,000 and 2,000,000 |
| per-trial p95: p50 / p95 / longest (n 20) | 505.1 / 612.2 / 612.2 | 541.3 / 723.0 / 723.0 |

- The head's p50 is not above the base's by more than one tenth (15.3 ms against 22.6).
- Load 7.3 / 0; refusals 0; panic lines 7, all the INTERRUPT line that is no stop.
- The two sides ran in different series, hours apart, and these frame times are not taken at rest.

## Addition to RESULTS.md, draft
```
### Two further readings, 2026-12-28
Ruled after the stop of Q2 on S was met (ADV-2026-12-28-06). They replace nothing; that stop stands.
Same exes, files, machine and load condition as the timed runs above. Script unchanged.

Q2 S, three cells of 20 a side, base and head in turn. ms.
| | p50 | p95 of 60 | longest | p95 of each cell of 20 |
|---|---|---|---|---|
| base | 3108.2 | 3815.4 | 4088.3 | 4088.3, 3416.7, 3497.8 |
| head | 3128.8 | 3373.8 | 3426.4 | 3426.4, 3355.4, 3383.7 |
Head p95 minus base p95: -441.6 ms. Load before the cells: 7.0 to 8.1 %, no sample above 25 %.

Q4 P, frame time over all frames. ms.
| | p50 | p95 | longest | frames | resident vertices |
|---|---|---|---|---|---|
| base (this series) | 225.7 | 499.5 | 2192.8 | 1984 | 2000000 |
| head (first series) | 241.0 | 537.5 | 2410.7 | 2021 | 2000000 |
Not taken at rest; a worst case. The two sides are from different series.
```

## What this does not show
- Why the base's first cell has a longer tail. Its longest trial has both a longer tiles part (933) and a longer remainder (3155.3) than that cell's means.
- What the remainder holds; the split does not break it down.
- Load during a cell; it was read only before.

## Run facts and checks
- First quiet reading at 07:30:53Z was quiet=True. Cell 01 began 07:31:58Z, cell 07 ended 08:20:09Z. Series rc=0, all cells rc=0.
- One hold, announced at 75 minutes and released after about 48.
- `check-before.log` and `check-after.log`: 9 ` equal ` lines each, no `UNEQUAL` (heads, status, the file difference, both exes, S and P).
- Floors above before every cell and at release. One session log copied per cell; none holds `refused` or `failed`.
- Afterwards: no own process left, nothing listening on 9223 or 5180. I stopped nothing.
- I did not open the app's log folder; the script copied its own log.

**Departures:** I added `reading.mjs`, and wrote a new `check.sh` for the moved head. The launch helper appended to the gitignored `frontends/shell/e2e/out/measure-app.log`.

**Harness, the four classes.** Interface: the measure exes, with the file opened by the `openPath` test hook rather than the dialog. Claims: each points to a file in `cells-2`, and the head's Q4 figures to `cells/13-q4-P-head/cell.log`. Results lines: the draft says which side is from which series; the exes were built at f646f76c1 (head) and 4667f654b (base), as in the first addition. Reaching the assertion: all seven cells ran to their end with every trial counted.

Model: claude-sonnet-5-6, no override, no new handoff since my last report.

REPORT PATH: state/consults/gates/2026-12-28-covering-piece-p-b-two-further-readings-tester-report.md

No call was refused.

---

*Filed by the custodian as the tester gave it, unchanged.*
