COVERING P-B, THE SUITES AND THE TIMED RUNS at 5448f47b0: suites green 12 of 12, none red; warm-ups 0; cells ended 16 of 16; at their limit Q3 (statement running), Q5 P; first connection failed 0; panic lines 9, others 0; stops met Q2 S; refusals for want of a connection Q3 0, Q5 S 0, Q5 P 0; trials made again Q3 running 21, Q5 P 21, all other cells 0; predictions held of P2 P3 P5 P6: P3 (P2 not held, P5 undecided, P6 not held); windows lost none; trees held yes; hashes held yes; floors held yes

**The first start.** It stopped before any cell at about 01:31Z on 2026-12-28. Two Write calls sent together, for `D:/wt-data/pb-runs-1227/cells/series.sh` and `.../cells/check.sh`, were each refused with, verbatim, "spatial-guardian: refused, because the path cannot be placed." Nothing was retried. This second start is allowed by ADV-2026-12-28-02.

**Read first**
- **Q2 on S meets its stop.** Head p95 3465.6 ms minus base p95 3304.6 ms is 161.0 ms; the stop is more than 150 ms. The head's p50 is lower than the base's (3123.0 against 3144.2). Nothing was repeated or changed.
- **The script's p95 of 20 trials is the longest trial** (`percentileNearestRank` takes index floor(0.95 n)). This holds for every p95 below. On the 19th value instead, Q2 S is still over (183.5 ms), and no other verdict changes.
- **Q4 frame time on P:** p50 241.0 ms, p95 537.5 ms, longest 2410.7 ms over 2021 frames. On BA: 16.6, 22.1 and 145.5 over 999. These are not taken at rest (worst case).
- **Q3 with a statement running and Q5 on P have no counted trial.** The statement gave way in none of their trials.
- **Q2b** is 579.1 ms against a stop of more than 600 ms.

## The cells (measure builds; ms; 20 counted trials)
Source: `cells/<nn>/cell.log`, `cells/reading.log`, `cells/series.log`. The last column is the reading that let the cell start: average load %, samples above 25 % of 60, and the number of the ask.

| nn | cell | p50 | p95 | longest | n | again | reading |
|---|---|---|---|---|---|---|---|
| 01 | Q1 S base | 173.4 | 237.8 | 237.8 | 20 | 0 | 7.8 / 0 / outside, quiet=True |
| 02 | Q1 S head | 168.6 | 199.4 | 199.4 | 20 | 0 | 7.1 / 0 / 1 |
| 03 | Q1 P base | 484.0 | 527.2 | 527.2 | 20 | 0 | 7.1 / 0 / 8 |
| 04 | Q1 P head | 459.2 | 501.1 | 501.1 | 20 | 0 | 7.2 / 0 / 1 |
| 05 | Q2 S base | 3144.2 | 3304.6 | 3304.6 | 20 | 0 | 7.0 / 0 / 1 |
| 06 | Q2 S head | 3123.0 | 3465.6 | 3465.6 | 20 | 0 | 7.1 / 0 / 1 |
| 07 | Q2 P base | 14630.8 | 16819.6 | 16819.6 | 20 | 0 | 7.1 / 0 / 1 |
| 08 | Q2 P head | 15342.0 | 16882.5 | 16882.5 | 20 | 0 | 7.7 / 0 / 1 |
| 09 | Q2 share head | 4978.5 | 5482.0 | 5482.0 | 20 | 0 | 6.9 / 0 / 2 |
| 10 | Q2b P base | 7416.3 | 7888.4 | 7888.4 | 20 | 0 | 7.2 / 0 / 1 |
| 11 | Q2b P head | 7326.5 | 8467.5 | 8467.5 | 20 | 0 | 7.1 / 0 / 1 |
| 12 | Q3 P head, running | none | none | none | 0 | 21 | 7.2 / 0 / 1 |
| 12 | Q3 P head, no statement | 294.3 | 321.6 | 321.6 | 20 | 0 | same run |
| 13 | Q4 P head, per-trial p95 | 541.3 | 723.0 | 723.0 | 20 | 0 | 7.2 / 0 / 1 |
| 14 | Q4 BA head, per-trial p95 | 21.0 | 35.9 | 35.9 | 20 | 0 | 7.3 / 0 / 1 |
| 15 | Q5 S head | 3140.8 | 3415.6 | 3415.6 | 20 | 0 | 8.1 / 0 / 2 |
| 16 | Q5 P head | none | none | none | 0 | 21 | 7.1 / 0 / 1 |

- For cells 02 to 16 all four conditions held at the passing ask: average under 10 %, at most 5 samples above 25 %, the only hold mine (pid 23664), no booking.
- Asks that did not pass: cell 03 had seven, on average alone (12.0 to 13.2 %). Cell 09 had one (29.4 %, 19 samples). Cell 15 had one (12.7 %).
- Every cell exited 0, with no `REFUSED` line, no `A FIRST CONNECTION FAILED` line and no closed-page line. Each copied one session log. No copy holds `refused` or `failed`.
- Panic lines: 9, all in cell 13, all the INTERRUPT line that is no stop. Every other cell had 0.

## Stops
| stop | numbers (ms) | met |
|---|---|---|
| Q1 S (over a tenth and over 50) | head 199.4, base 237.8, difference -38.4 | no |
| Q1 P (same) | head 501.1, base 527.2, -26.1 | no |
| Q2 S (over 150) | head 3465.6, base 3304.6, **161.0** | **yes** |
| Q2 P (over 600) | head 16882.5, base 16819.6, 62.9 | no |
| Q2b P (over 600) | head 8467.5, base 7888.4, 579.1 | no |
| Q3 | with a statement: no counted trial. Without: p95 321.6 | no verdict: cell at its limit |
| Q4 (BA above vsync and above P by a tenth) | BA 22.1, P 537.5, interval 16.9 (from 59 Hz, as `Win32_VideoController` reports it) | no |
| Q5 S (any refusal) | 0 | no |
| Q5 P (any first look refused) | 0 printed in 22 trials, none counted | no verdict: cell at its limit |

- Q4 resident counts: P 2,000,000 vertices and 2,000,000 features; BA 1,999,925 and 19,097. The vertex counts are within one tenth; the feature counts are not.
- **Q3 by kind** (all trials with warm-up). Running, 22 trials: longest of the first three tickets 7 to 17 ms, sentence at rest after 5881.0 to 7737.6 ms, `gave way: null` in all, so none is set apart as still minting. No statement, 21 trials: tickets 9 to 18 ms, rest after 5786.7 to 7978.5 ms.
- **Q5 on P:** every trial reads "gave-way line before: false; tile queries before: 3; tiles ended before: 0". There is no time from a gave-way line to the Apply's query.
- **Q2b:** every trial stood at the place, 0.0 px from it. The statement was asked after the time started at the head and not at the base. No tile was refused on either side.
- **Q2 share**, all 21 trials, verbatim (`09-q2-share-head/cell.log`): "Filling has finished for this view. 33989 features loaded, including any outside the view. More rows with a missing or broken bounding box were found than the map loads. Some may not be drawn; a narrower filter may load them."

## Predictions
- **P2 not held.** On P the head rests on the budget sentence (Amendment 7: not held at the base either). On S both sides show "Showing all features in view. 10960 features loaded, including any outside the view."; "later than before" shows in p95 (+161.0 ms) and not in p50 (-21.2 ms).
- **P3 held.** Share: 21 of 21 rests carry the sentence above, and its session copy has 21 cut lines. BA: cell 14's copy has cut lines; this series printed no BA rest sentence, so the over-budget sentence for BA rests on the earlier short trial.
- **P5 undecided** (Q3 running ended at its limit).
- **P6 not held, as registered:** touched at the base before this series. In Q3 here no tile was refused in the no-statement trials; for the running trials it is undecided.

## Draft for frontends/shell/RESULTS.md
```
### Unplaced rows held across views: timed runs, 2026-12-28
Head: exe built at f646f76c1, sha256 cd26dbe9eb01764a8b8acb9d163bff606b21228ab747a1e78537a4fd9e494138.
Base: exe built at 4667f654b, sha256 964b51434fd300e8a6f9150c50c325b95313d8353125d6ae0f28a1317dd99105.
Timing script at 5448f47b0 (the one file that differs from f646f76c1).
Files (sha256):
  S.parquet  fe61e704fcc01d40b0e453d81a4987fc23862dcc38d62bd1f9635d124433ac7a
  P.parquet  58a93667fe7c4d302ccb8140df11b3f5f4c5bb685e0b11679125083d91f84f60
  BA.parquet ecd374021e32b099a6360f7383ca5be6fd0f349c5e4f09041ff34cb10ed149c1
  unplaced-share.parquet 09bd05bcd5a5a8e671cf3ec30324c44902410905688f5fbfe947241a7e4b3269
Machine: 16 processors; display 59 Hz.
Command: node e2e/unplaced-rows-timing.mjs --q <n> --file <file> --as <name> --label <head|base> --exe <exe> --out <folder>
Method: one shared hold; one warm-up, then 20 counted trials a cell. The script's p95 of 20 is the longest trial.
Load condition before each cell, added by ruling before any timed cell and stricter than the form
(ADV-2026-12-27-69). Read before the cell, not during it. Given as average %/samples above 25 % of 60.
The first cell: quiet=True outside any hold. Later cells: average under 10, at most 5 above 25,
own hold only, no booking. All held where the cell started.

| Cell | load before | p50 ms | p95 ms | longest ms |
|---|---|---|---|---|
| Q1 S base / head | 7.8/0, 7.1/0 | 173.4 / 168.6 | 237.8 / 199.4 | 237.8 / 199.4 |
| Q1 P base / head | 7.1/0, 7.2/0 | 484.0 / 459.2 | 527.2 / 501.1 | 527.2 / 501.1 |
| Q2 S base / head | 7.0/0, 7.1/0 | 3144.2 / 3123.0 | 3304.6 / 3465.6 | 3304.6 / 3465.6 |
| Q2 P base / head | 7.1/0, 7.7/0 | 14630.8 / 15342.0 | 16819.6 / 16882.5 | 16819.6 / 16882.5 |
| Q2 share head | 6.9/0 | 4978.5 | 5482.0 | 5482.0 |
| Q2b P base / head | 7.2/0, 7.1/0 | 7416.3 / 7326.5 | 7888.4 / 8467.5 | 7888.4 / 8467.5 |
| Q3 P head, no statement | 7.2/0 | 294.3 | 321.6 | 321.6 |
| Q3 P head, statement running | same run | - | - | - |
| Q4 P head, all frames (n 2021) | 7.2/0 | 241.0 | 537.5 | 2410.7 |
| Q4 BA head, all frames (n 999) | 7.3/0 | 16.6 | 22.1 | 145.5 |
| Q5 S head | 8.1/0 | 3140.8 | 3415.6 | 3415.6 |
| Q5 P head | 7.1/0 | - | - | - |

Q2 on P: the first sentence at rest is the budget sentence at both sides, the statement is not asked there,
and the cell says nothing of its cost.
Q3 with a statement and Q5 on P ended at their limit (21 trials made again, 0 counted): no claim on a time.
Q4's frame times were not taken at rest, since the statement is asked again after each plan of the trace,
and stand as a worst case.

Stops (form section 6):
- Q1 S, Q1 P: not met.
- Q2 S: MET. Head p95 minus base p95 = 161.0 ms; the stop is more than 150 ms.
- Q2 P: not met (62.9 ms). Q2b P: not met (579.1 ms; the stop is more than 600 ms).
- Q4: not met (BA 22.1 ms, P 537.5 ms; vsync interval 16.9 ms). Vertex counts 1999925 and 2000000.
- Q5 S: not met (no refusal). Q3 and Q5 P: no verdict.
Against docs/08: first pixels "< 100 ms after query start"; the Q1 figures above run from the open, which
is another start, and are above 100 ms at both sides. Frame time "<= vsync interval": see Q4.

Not measured: Q3 with a statement running; Q5 on P; dropped frames; memory and VRAM; picking;
cancellation latency; macOS and Linux.
```

## Surprised me
- The P frame times are about 15 times BA's at p50, at nearly the same vertex count. P holds 2,000,000 features and BA 19,097; I did not test whether that is the cause. P has no base cell here, and I compared with no earlier record.
- The statement that the third probe saw give way once in three never gave way in 44 trials here.

## What the runs do not show
- Load during a cell: it was read only before. A cell ran up to about 32 minutes.
- Anything about the cause of the Q2 S difference. It is one series a side, and it sits in the upper trials, not the median.
- That the head exe was built at 5448f47b0: it was not, nothing was built in part two.
- The file is opened by the `openPath` test hook, not the dialog.

## Part one (suites at f646f76c1, each once, all rc=0)
Commands are those of the brief's step 4; logs are `t/t-NN-<name>.log`.

| log | command | summary |
|---|---|---|
| t-08 | e2e:open-fills-fit-view | "==== 4/4 PASS ====" |
| t-09 | e2e:layout | 13 rows PASS, no summary line |
| t-10 | e2e:regression | 17 rows PASS, no summary line |
| t-11 | e2e:jobs | "==== 11/11 PASS ====" |
| t-12 | e2e:selection | begins "[selection] 18 PASS, 0 FAIL:" |
| t-13 | e2e:table | "[table] 4 PASS, 0 FAIL: PC-E1=PASS PC-E2=PASS PC-E3=PASS PC-E4=PASS" |
| t-14 | e2e:console | 12 rows PASS, MEASURE SKIP |
| t-15 | colour-refill.mjs | "==== 3/3 PASS ====" |
| t-16 | source-changed.mjs | 8 rows PASS |
| t-17 | e2e:wide-decimal | 4 rows PASS |
| t-18 | e2e:broken-row | "==== 5/5 PASS ====" |
| t-19 | residency-harness wire identity, candidate | identity (proxy) PASS |

- Short trials at base (t-20 to t-22): Q1 S and Q2 S ended; Q2 P did not (rc=2). That was the stop that led to Amendment 7.
- Fixtures, bytes and sha256: colour-refill-300k 328242802, 2ce715fd1a9e797099bcbe252b462069a523f390fd7561a99de813818830af84; broken-last-row 667482, 90d39da717d09fa20285269fabb5a27ef35f324158d21b996d6b264027ca4ff8; wide-decimal 4442, 0b1c41cf3d367fa402de0374294eb407d4856f0980b27f8c99dc1af3c27da28a.
- Builds rc=0 (t-03 to t-07). Head measure exe 73351168 bytes, base 73349632, hashes as in the draft.
- The suites' fixtures hash the same before and after. Gap: the dev suites' `e2e/out/app.log` was 0 bytes.

## Holds, checks, processes
- Part two, one hold, verbatim (`cells/series.log`): "MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:23664 also=bash.exe:4336 (commands started from now on inherit it; release when done)". Released: "MACHINE_RELEASED project=SpatialIDE shell=bash.exe:23664 affinity=FFFF (cores 0-15)". Series rc=0. First cell 02:46:30Z, last ended 06:13:47Z.
- Part one: 21 holds taken and released (`t/m-01` to `m-21`).
- `check-before.log` and `check-after.log`: 11 ` equal ` lines each and no `UNEQUAL` (heads, status, the one changed file, both exes, the four files). Floors above, before every cell and at release.
- After part two: no own process left, nothing listening on 9223 or 5180. Nothing was stopped by me in part two. In part one I stopped suites' own left-open app trees with taskkill; the `t/*.closed.txt` files name them.

## Departures
- The hold was announced at 150 minutes and ran about 3 h 27 min. The status showed it OVERDUE from cell 14's check on. Nothing was stopped by it.
- I added `reading.mjs`, which also prints the 19th value.
- I read docs/08 in the head worktree and the display's refresh rate by `Get-CimInstance`.
- `floor.sh` ran before each cell, not only first in the hold.
- The launch helper appended to the gitignored `frontends/shell/e2e/out/measure-app.log`.

## Harness, the four classes
- Interface: the measure exes with real pointer and wheel input; the open is by test hook.
- Claims: each points to a file in `D:/wt-data/pb-runs-1227` (`cells/`, `t/`).
- Results lines: the draft names the exes' commits and the script's commit separately. I wrote no tracked file.
- Reaching the assertion: 16 cells ran to their end; Q3 running and Q5 P did not reach the case they ask about.

Model: claude-sonnet-5-6, no override. One handoff, a context compaction before the first start; the brief was read again whole from `cells/first-brief.md`, and both files' hashes matched.

REPORT PATH: state/consults/gates/2026-12-28-covering-piece-p-b-the-timed-cells-tester-report.md

No call was refused in this second start; the one refusal of the first start, from spatial-guardian, is quoted whole above.

---

*Filed by the custodian as the tester gave it, unchanged. The lines of the logs that it quotes stand in the page of raw lines beside it.*
