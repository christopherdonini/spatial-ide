# The covering piece P-B: lines of the logs of the timed cells

Copied by the custodian's script from `D:/wt-data/pb-runs-1227/cells`, 2026-12-28. They are the lines that the tester's report quotes, and each cell's own summary lines.

**The hold, `series.log`:**

```
MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:23664 also=bash.exe:4336 (commands started from now on inherit it; release when done)
MACHINE_RELEASED project=SpatialIDE shell=bash.exe:23664 affinity=FFFF (cores 0-15)
```

**The sentence at rest on the share file, the same in all its trials, `09-q2-share-head/cell.log`:**

```
"Filling has finished for this view. 33989 features loaded, including any outside the view. More rows with a missing or broken bounding box were found than the map loads. Some may not be drawn; a narrower filter may load them."
```

**The sentence at rest on S, the same in all trials of cells 05 and 06:**

```
"Showing all features in view. 10960 features loaded, including any outside the view."
```

**The cells' summary lines:**

```
01-q1-S-base: Q1 open to first rendered batch: p50 173.4ms, p95 237.8ms, longest 237.8ms, n 20; made again 0
02-q1-S-head: Q1 open to first rendered batch: p50 168.6ms, p95 199.4ms, longest 199.4ms, n 20; made again 0
03-q1-P-base: Q1 open to first rendered batch: p50 484.0ms, p95 527.2ms, longest 527.2ms, n 20; made again 0
04-q1-P-head: Q1 open to first rendered batch: p50 459.2ms, p95 501.1ms, longest 501.1ms, n 20; made again 0
05-q2-S-base: Q2 open to the sentence at rest: p50 3144.2ms, p95 3304.6ms, longest 3304.6ms, n 20; made again 0
06-q2-S-head: Q2 open to the sentence at rest: p50 3123.0ms, p95 3465.6ms, longest 3465.6ms, n 20; made again 0
07-q2-P-base: Q2 open to the sentence at rest: p50 14630.8ms, p95 16819.6ms, longest 16819.6ms, n 20; made again 0
08-q2-P-head: Q2 open to the sentence at rest: p50 15342.0ms, p95 16882.5ms, longest 16882.5ms, n 20; made again 0
09-q2-share-head: Q2 open to the sentence at rest: p50 4978.5ms, p95 5482.0ms, longest 5482.0ms, n 20; made again 0
10-q2b-P-base: Q2b camera change to the complete sentence at the place: p50 7416.3ms, p95 7888.4ms, longest 7888.4ms, n 20; made again 0
11-q2b-P-head: Q2b camera change to the complete sentence at the place: p50 7326.5ms, p95 8467.5ms, longest 8467.5ms, n 20; made again 0
12-q3-P-head: Q3 camera change to first tile batch, statement running: the cell ended at its limit, 21 trials made again; its 0 counted trials are readings []ms, and no claim on a time is made
12-q3-P-head: Q3 camera change to first tile batch, no statement: p50 294.3ms, p95 321.6ms, longest 321.6ms, n 20; made again 0
13-q4-P-head: Q4 trace p95 of frame time: p50 541.3ms, p95 723.0ms, longest 723.0ms, n 20; made again 0
14-q4-BA-head: Q4 trace p95 of frame time: p50 21.0ms, p95 35.9ms, longest 35.9ms, n 20; made again 0
15-q5-S-head: Q5 opens: p50 3140.8ms, p95 3415.6ms, longest 3415.6ms, n 20; made again 0
16-q5-P-head: Q5 gave-way line to the Apply's query: the cell ended at its limit, 21 trials made again; its 0 counted trials are readings []ms, and no claim on a time is made
```
