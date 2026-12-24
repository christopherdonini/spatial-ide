SEVERAL FEATURES, THE PARTS AT THE POINTER, A PROBE AT a484029db: cells 17 of 17; control over 200 ms at p95 at 3 of 3; parts: click p95 at most 100 ms at 7 of 7, worst 33.5 ms at lines-long-20k.parquet / centre of the extent; look at rest p95 at most 50 ms at 6 of 7, worst 50.1 ms at lines-long-20k.parquet / centre of the extent; answers equal 14 of 14; falsified H3, H7; ends at decision line 6; floors held yes

No stop, no window lost, no cell unmeasured. One start of the timed run. The checkout `D:/wt/sf-costmain-1223` stays changed (four files), HEAD a484029dbf00d54b7d7d52f82f40ec031638aec3, nothing staged, committed or published. I recommend nothing.

All my files are under `D:/wt-data/sf-probe-1224/t`. Figures below come from `t-14-tables.md`, the output of my script `t-09-analyze.mjs` run on `t-12-timed.log`.

## 1. Which decision line was met (the script's own output)

```
6. H2 false but no click above 200 ms at p95 in arm B, or H3 or H5 false: REACHED; H2 true, clicks above 200 ms in arm B at 0 places, H3 false, H5 true
The run ends at decision line 6 (the first line reached, reading in the paper's order); lines reached: 6.
```

Lines 1 to 5, 7 and 8 were "not reached". The script's lines for each:
```
1. A row not held, or a declared answer missed: not reached; cells printed 14 of 14; not-measured lines 0; declared answers missed 0; singles cells 3 of 3
2. The control does not show a click's p95 above 200 ms at all three places: not reached; control above 200 ms at 3 of 3: lines-cost-shuffled-100k.parquet / pile of 25 249.9; lines-cost-shuffled-100k.parquet / centre of the grid 383.2; lines-long-20k.parquet / centre of the extent 849.9
3. H6 false anywhere: not reached; H6 holds
4. H1 false: not reached; H1 holds
5. H2, H3 and H5 hold (H4 failing alone also builds): not reached; H2 true, H3 false, H5 true, H4 true
7. A click above 200 ms at p95 in arm B: not reached; none above
8. Fallbacks in more than 5 of 100 trials at a place (rests or clicks counted apart): not reached; no cell above 5
```

## 2. Hypotheses (script output)

- H1 holds. Arm A, deck call at depth 21 over the click gap p50: pile of 25 213.4/200.0 = 1.067; centre of the grid 307.9/299.9 = 1.027; long-lines centre 707.0/699.8 = 1.010 (falsified when under 0.7).
- H2 holds. Arm B click p95 at most 100 ms at 7 of 7; worst 33.5 ms at lines-long-20k.parquet / centre of the extent.
- H3 FALSIFIED. Look at rest p95 at most 50 ms at 6 of 7. The one above: lines-long-20k.parquet / centre of the extent, 50.10 ms (the script prints 50.10; the limit is 50). Worst 50.1 ms there.
- H4 holds. Prepare p95, trial picks that used the parts, pooled by place: pile of 25 lines 1.90 ms; empty place lines 1.80; centre of grid lines 1.60; pile of 25 points 2.10; empty place points 2.00; centre of grid points 3.70; long-lines 2.10.
- H5 holds. Map redraws counted up to two frames after each trial pick: B 0 against A 0 at all seven places, picks not yet counted 0.
- H6 holds. Every answer of arm B equals the answer with every layer drawn, at all seven places.
- H7 FALSIFIED (diagnostic). 21 single calls over one depth-21 call at p50: 1.015, 1.006, 0.977.

## 3. Table 1: the 14 cells (p50 / p95 / max in ms)

```
| File | Camera | Place | Arm | Answer | Equal to every layer drawn | Moving pointer | Look at rest (first look; second look if any) | Click |
|---|---|---|---|---|---|---|---|---|
| lines-cost-shuffled-100k.parquet | whole file | pile of 25 | batches | hover several, click too-many; as declared | equal | 16.7 / 16.8 / 16.9 | 16.8 / 16.9 / 17.2 | 200.0 / 249.9 / 316.6 |
| lines-cost-shuffled-100k.parquet | whole file | pile of 25 | parts | hover several, click too-many; as declared | equal | 16.7 / 16.8 / 17.8 | 16.8 / 16.9 / 17.7 | 16.9 / 33.3 / 49.9 |
| lines-cost-shuffled-100k.parquet | whole file | empty place | parts | hover nothing, click nothing; as declared | equal | 16.7 / 16.8 / 100.0 | 16.8 / 17.0 / 17.5 | 16.9 / 18.2 / 18.5 |
| lines-cost-shuffled-100k.parquet | whole file | empty place | batches | hover nothing, click nothing; as declared | equal | 16.7 / 16.8 / 17.3 | 16.8 / 17.0 / 17.3 | 16.9 / 17.9 / 22.3 |
| lines-cost-shuffled-100k.parquet | whole file | centre of the grid | batches | hover several, click too-many; as declared (click recorded, not declared) | equal | 16.7 / 16.8 / 33.4 | 16.8 / 33.4 / 133.3 | 299.9 / 383.2 / 500.0 |
| lines-cost-shuffled-100k.parquet | whole file | centre of the grid | parts | hover several, click too-many; as declared (click recorded, not declared) | equal | 16.7 / 16.8 / 17.6 | 16.8 / 17.0 / 18.0 | 16.9 / 33.3 / 33.4 |
| points-cost-shuffled-1m.parquet | whole file | pile of 25 | parts | hover several, click too-many; as declared | equal | 16.7 / 16.8 / 17.2 | 16.8 / 17.0 / 17.2 | 16.9 / 33.3 / 33.5 |
| points-cost-shuffled-1m.parquet | whole file | pile of 25 | batches | hover several, click too-many; as declared | equal | 16.7 / 16.8 / 17.8 | 16.8 / 17.3 / 18.0 | 33.3 / 33.4 / 66.6 |
| points-cost-shuffled-1m.parquet | whole file | empty place | batches | hover nothing, click nothing; as declared | equal | 16.7 / 16.8 / 17.4 | 16.8 / 17.1 / 17.7 | 16.9 / 18.0 / 19.2 |
| points-cost-shuffled-1m.parquet | whole file | empty place | parts | hover nothing, click nothing; as declared | equal | 16.7 / 16.8 / 100.1 | 16.8 / 17.2 / 17.5 | 16.9 / 17.7 / 18.3 |
| points-cost-shuffled-1m.parquet | whole file | centre of the grid | parts | hover several, click too-many; as declared | equal | 16.7 / 16.8 / 18.6 | 16.8 / 17.3 / 18.2 | 17.1 / 33.4 / 50.1 |
| points-cost-shuffled-1m.parquet | whole file | centre of the grid | batches | hover several, click too-many; as declared | equal | 16.7 / 16.8 / 16.9 | 16.8 / 17.2 / 17.8 | 66.7 / 83.4 / 166.6 |
| lines-long-20k.parquet | whole file | centre of the extent | batches | hover several, click list 20 more ("There are more features here than this list shows."); as declared (hover recorded, not declared) (click recorded, not declared) | equal | 33.3 / 49.9 / 66.8 | 83.3 / 99.9 / 166.7 | 699.8 / 849.9 / 933.1 |
| lines-long-20k.parquet | whole file | centre of the extent | parts | hover several, click list 20 more ("There are more features here than this list shows."); as declared (hover recorded, not declared) (click recorded, not declared) | equal | 33.3 / 49.9 / 66.7 | 50.0 / 50.1 / 50.9 | 33.3 / 33.5 / 50.1 |
```
Cells printed: 14 of 14. Cells reported not measured: 0.

## 4. Table 2: the pick records, trials only

Timed rests and clicks pooled by depth; p50 / p95 / max; layers, parts and vertices per pass; map redraws are counted up to two frames after a pick.

```
| Place | Arm | Depth | Picks | Passes | Layers drawn | Parts | Vertices | Prepare ms | Deck call ms | Clear-flag ms | Map redraws (sum; mean per pick; picks not yet counted) | Fell back |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| lines-cost-shuffled-100k.parquet / pile of 25 | batches | 2 | 200 | 2.00 / 2.00 / 2.00 | 3.00 / 3.00 / 3.00 | 8478.0 / 8478.0 / 8478.0 | 84780.0 / 84780.0 / 84780.0 | 0.00 / 0.00 / 0.10 | 20.40 / 25.80 / 213.2 | 0.00 / 0.00 / 0.10 | 0; 0.000; 0 | 0 |
| lines-cost-shuffled-100k.parquet / pile of 25 | batches | 21 | 100 | 21.00 / 21.00 / 21.00 | 3.00 / 3.00 / 3.00 | 8478.0 / 8478.0 / 8478.0 | 84780.0 / 84780.0 / 84780.0 | 0.00 / 0.00 / 0.00 | 213.4 / 258.8 / 334.0 | 0.00 / 0.00 / 0.00 | 0; 0.000; 0 | 0 |
| lines-cost-shuffled-100k.parquet / pile of 25 | parts | 2 | 200 | 2.00 / 2.00 / 2.00 | 1.00 / 1.00 / 1.00 | 25.00 / 25.00 / 25.00 | 250.0 / 250.0 / 250.0 | 1.10 / 1.90 / 4.30 | 3.70 / 4.80 / 8.50 | 0.00 / 0.10 / 0.20 | 0; 0.000; 0 | 0 |
| lines-cost-shuffled-100k.parquet / pile of 25 | parts | 21 | 100 | 21.00 / 21.00 / 21.00 | 1.00 / 1.00 / 1.00 | 25.00 / 25.00 / 25.00 | 250.0 / 250.0 / 250.0 | 0.90 / 1.40 / 3.10 | 32.40 / 36.90 / 52.20 | 0.00 / 0.10 / 0.10 | 0; 0.000; 0 | 0 |
| lines-cost-shuffled-100k.parquet / empty place | parts | 2 | 200 | 1.00 / 1.00 / 1.00 | 1.00 / 1.00 / 1.00 | 0.00 / 0.00 / 0.00 | 0.00 / 0.00 / 0.00 | 0.90 / 1.90 / 3.20 | 1.80 / 2.40 / 3.40 | 0.00 / 0.10 / 0.20 | 0; 0.000; 0 | 0 |
| lines-cost-shuffled-100k.parquet / empty place | parts | 21 | 100 | 1.00 / 1.00 / 1.00 | 1.00 / 1.00 / 1.00 | 0.00 / 0.00 / 0.00 | 0.00 / 0.00 / 0.00 | 0.80 / 1.70 / 3.10 | 1.80 / 2.60 / 4.60 | 0.00 / 0.10 / 0.20 | 0; 0.000; 0 | 0 |
| lines-cost-shuffled-100k.parquet / empty place | batches | 2 | 200 | 1.00 / 1.00 / 1.00 | 2.00 / 2.00 / 2.00 | 8455.0 / 8455.0 / 8455.0 | 84550.0 / 84550.0 / 84550.0 | 0.00 / 0.00 / 0.10 | 9.90 / 11.10 / 14.50 | 0.00 / 0.00 / 0.10 | 0; 0.000; 0 | 0 |
| lines-cost-shuffled-100k.parquet / empty place | batches | 21 | 100 | 1.00 / 1.00 / 1.00 | 2.00 / 2.00 / 2.00 | 8455.0 / 8455.0 / 8455.0 | 84550.0 / 84550.0 / 84550.0 | 0.00 / 0.00 / 0.10 | 9.90 / 11.50 / 15.70 | 0.00 / 0.00 / 0.10 | 0; 0.000; 0 | 0 |
| lines-cost-shuffled-100k.parquet / centre of the grid | batches | 2 | 200 | 2.00 / 2.00 / 2.00 | 10.00 / 10.00 / 10.00 | 13174.0 / 13174.0 / 13174.0 | 131740.0 / 131740.0 / 131740.0 | 0.00 / 0.00 / 0.10 | 29.90 / 34.10 / 225.0 | 0.00 / 0.00 / 0.10 | 0; 0.000; 0 | 0 |
| lines-cost-shuffled-100k.parquet / centre of the grid | batches | 21 | 100 | 21.00 / 21.00 / 21.00 | 10.00 / 10.00 / 10.00 | 13174.0 / 13174.0 / 13174.0 | 131740.0 / 131740.0 / 131740.0 | 0.00 / 0.00 / 0.10 | 307.9 / 394.3 / 516.5 | 0.00 / 0.00 / 0.10 | 0; 0.000; 0 | 0 |
| lines-cost-shuffled-100k.parquet / centre of the grid | parts | 2 | 200 | 2.00 / 2.00 / 2.00 | 1.00 / 1.00 / 1.00 | 49.00 / 49.00 / 49.00 | 490.0 / 490.0 / 490.0 | 1.00 / 1.60 / 2.80 | 3.50 / 4.50 / 6.10 | 0.00 / 0.10 / 0.10 | 0; 0.000; 0 | 0 |
| lines-cost-shuffled-100k.parquet / centre of the grid | parts | 21 | 100 | 21.00 / 21.00 / 21.00 | 1.00 / 1.00 / 1.00 | 49.00 / 49.00 / 49.00 | 490.0 / 490.0 / 490.0 | 0.90 / 1.30 / 2.10 | 31.60 / 36.80 / 44.50 | 0.00 / 0.10 / 0.10 | 0; 0.000; 0 | 0 |
| points-cost-shuffled-1m.parquet / pile of 25 | parts | 2 | 200 | 2.00 / 2.00 / 2.00 | 1.00 / 1.00 / 1.00 | 25.00 / 25.00 / 25.00 | 25.00 / 25.00 / 25.00 | 1.60 / 2.10 / 3.10 | 3.40 / 4.20 / 6.30 | 0.00 / 0.10 / 0.10 | 0; 0.000; 0 | 0 |
| points-cost-shuffled-1m.parquet / pile of 25 | parts | 21 | 100 | 21.00 / 21.00 / 21.00 | 1.00 / 1.00 / 1.00 | 25.00 / 25.00 / 25.00 | 25.00 / 25.00 / 25.00 | 1.50 / 2.00 / 3.30 | 31.00 / 33.70 / 37.80 | 0.00 / 0.10 / 0.10 | 0; 0.000; 0 | 0 |
| points-cost-shuffled-1m.parquet / pile of 25 | batches | 2 | 200 | 2.00 / 2.00 / 2.00 | 2.00 / 2.00 / 2.00 | 7977.0 / 7977.0 / 7977.0 | 7977.0 / 7977.0 / 7977.0 | 0.00 / 0.00 / 0.10 | 4.90 / 5.70 / 7.80 | 0.00 / 0.00 / 0.10 | 0; 0.000; 0 | 0 |
| points-cost-shuffled-1m.parquet / pile of 25 | batches | 21 | 100 | 21.00 / 21.00 / 21.00 | 2.00 / 2.00 / 2.00 | 7977.0 / 7977.0 / 7977.0 | 7977.0 / 7977.0 / 7977.0 | 0.00 / 0.00 / 0.00 | 44.70 / 49.40 / 53.70 | 0.00 / 0.00 / 0.00 | 0; 0.000; 0 | 0 |
| points-cost-shuffled-1m.parquet / empty place | batches | 2 | 200 | 1.00 / 1.00 / 1.00 | 1.00 / 1.00 / 1.00 | 7952.0 / 7952.0 / 7952.0 | 7952.0 / 7952.0 / 7952.0 | 0.00 / 0.00 / 0.10 | 2.60 / 3.10 / 5.80 | 0.00 / 0.00 / 0.10 | 0; 0.000; 0 | 0 |
| points-cost-shuffled-1m.parquet / empty place | batches | 21 | 100 | 1.00 / 1.00 / 1.00 | 1.00 / 1.00 / 1.00 | 7952.0 / 7952.0 / 7952.0 | 7952.0 / 7952.0 / 7952.0 | 0.00 / 0.00 / 0.00 | 2.40 / 2.80 / 4.20 | 0.00 / 0.00 / 0.00 | 0; 0.000; 0 | 0 |
| points-cost-shuffled-1m.parquet / empty place | parts | 2 | 200 | 1.00 / 1.00 / 1.00 | 1.00 / 1.00 / 1.00 | 0.00 / 0.00 / 0.00 | 0.00 / 0.00 / 0.00 | 1.50 / 2.00 / 4.00 | 1.80 / 2.20 / 2.50 | 0.00 / 0.10 / 0.10 | 0; 0.000; 0 | 0 |
| points-cost-shuffled-1m.parquet / empty place | parts | 21 | 100 | 1.00 / 1.00 / 1.00 | 1.00 / 1.00 / 1.00 | 0.00 / 0.00 / 0.00 | 0.00 / 0.00 / 0.00 | 1.40 / 1.90 / 4.20 | 1.80 / 2.00 / 2.20 | 0.00 / 0.10 / 0.20 | 0; 0.000; 0 | 0 |
| points-cost-shuffled-1m.parquet / centre of the grid | parts | 2 | 200 | 2.00 / 2.00 / 2.00 | 1.00 / 1.00 / 1.00 | 400.0 / 400.0 / 400.0 | 400.0 / 400.0 / 400.0 | 2.90 / 3.70 / 5.90 | 3.50 / 4.00 / 5.40 | 0.00 / 0.10 / 0.10 | 0; 0.000; 0 | 0 |
| points-cost-shuffled-1m.parquet / centre of the grid | parts | 21 | 100 | 21.00 / 21.00 / 21.00 | 1.00 / 1.00 / 1.00 | 400.0 / 400.0 / 400.0 | 400.0 / 400.0 / 400.0 | 2.90 / 3.70 / 8.20 | 31.70 / 38.60 / 48.80 | 0.00 / 0.10 / 0.10 | 0; 0.000; 0 | 0 |
| points-cost-shuffled-1m.parquet / centre of the grid | batches | 2 | 200 | 2.00 / 2.00 / 2.00 | 8.00 / 8.00 / 8.00 | 44985.0 / 44985.0 / 44985.0 | 44985.0 / 44985.0 / 44985.0 | 0.00 / 0.00 / 0.00 | 8.90 / 10.20 / 13.10 | 0.00 / 0.00 / 0.00 | 0; 0.000; 0 | 0 |
| points-cost-shuffled-1m.parquet / centre of the grid | batches | 21 | 100 | 21.00 / 21.00 / 21.00 | 8.00 / 8.00 / 8.00 | 44985.0 / 44985.0 / 44985.0 | 44985.0 / 44985.0 / 44985.0 | 0.00 / 0.00 / 0.10 | 85.20 / 92.00 / 195.8 | 0.00 / 0.00 / 0.10 | 0; 0.000; 0 | 0 |
| lines-long-20k.parquet / centre of the extent | batches | 2 | 200 | 2.00 / 2.00 / 2.00 | 16.00 / 16.00 / 16.00 | 10776.0 / 10776.0 / 10776.0 | 538800.0 / 538800.0 / 538800.0 | 0.00 / 0.00 / 0.10 | 88.90 / 105.9 / 206.0 | 0.00 / 0.00 / 0.10 | 0; 0.000; 0 | 0 |
| lines-long-20k.parquet / centre of the extent | batches | 21 | 100 | 21.00 / 21.00 / 21.00 | 16.00 / 16.00 / 16.00 | 10776.0 / 10776.0 / 10776.0 | 538800.0 / 538800.0 / 538800.0 | 0.00 / 0.00 / 0.00 | 707.0 / 856.7 / 935.1 | 0.00 / 0.00 / 0.00 | 0; 0.000; 0 | 0 |
| lines-long-20k.parquet / centre of the extent | parts | 2 | 200 | 2.00 / 2.00 / 2.00 | 1.00 / 1.00 / 1.00 | 154.0 / 154.0 / 154.0 | 7700.0 / 7700.0 / 7700.0 | 1.50 / 2.20 / 2.40 | 4.90 / 5.60 / 7.30 | 0.00 / 0.10 / 0.10 | 0; 0.000; 0 | 0 |
| lines-long-20k.parquet / centre of the extent | parts | 21 | 100 | 21.00 / 21.00 / 21.00 | 1.00 / 1.00 / 1.00 | 154.0 / 154.0 / 154.0 | 7700.0 / 7700.0 / 7700.0 | 1.40 / 1.70 / 2.10 | 44.80 / 48.40 / 52.20 | 0.00 / 0.10 / 0.10 | 0; 0.000; 0 | 0 |
```

First use of each place (the untimed answer, before the clock; records with every layer drawn left out; p50 / p95 / max in ms; decides nothing):
```
| Place | Arm | Depth | Picks | Prepare ms | Deck call ms | Fell back |
|---|---|---|---|---|---|---|
| lines-cost-shuffled-100k.parquet / pile of 25 | batches | 2 | 2 | 0.00 / 0.00 / 0.00 | 20.50 / 21.30 / 21.30 | 0 |
| lines-cost-shuffled-100k.parquet / pile of 25 | batches | 21 | 1 | 0.00 / 0.00 / 0.00 | 215.2 / 215.2 / 215.2 | 0 |
| lines-cost-shuffled-100k.parquet / pile of 25 | parts | 2 | 2 | 1.50 / 13.20 / 13.20 | 4.40 / 8.00 / 8.00 | 0 |
| lines-cost-shuffled-100k.parquet / pile of 25 | parts | 21 | 1 | 1.40 / 1.40 / 1.40 | 32.20 / 32.20 / 32.20 | 0 |
| lines-cost-shuffled-100k.parquet / empty place | parts | 2 | 2 | 0.80 / 1.30 / 1.30 | 1.80 / 1.90 / 1.90 | 0 |
| lines-cost-shuffled-100k.parquet / empty place | parts | 21 | 1 | 0.80 / 0.80 / 0.80 | 2.00 / 2.00 / 2.00 | 0 |
| lines-cost-shuffled-100k.parquet / empty place | batches | 2 | 2 | 0.00 / 0.00 / 0.00 | 9.70 / 11.20 / 11.20 | 0 |
| lines-cost-shuffled-100k.parquet / empty place | batches | 21 | 1 | 0.00 / 0.00 / 0.00 | 9.70 / 9.70 / 9.70 | 0 |
| lines-cost-shuffled-100k.parquet / centre of the grid | batches | 2 | 2 | 0.00 / 0.00 / 0.00 | 30.10 / 30.30 / 30.30 | 0 |
| lines-cost-shuffled-100k.parquet / centre of the grid | batches | 21 | 1 | 0.00 / 0.00 / 0.00 | 308.6 / 308.6 / 308.6 | 0 |
| lines-cost-shuffled-100k.parquet / centre of the grid | parts | 2 | 2 | 1.00 / 3.30 / 3.30 | 3.70 / 4.20 / 4.20 | 0 |
| lines-cost-shuffled-100k.parquet / centre of the grid | parts | 21 | 1 | 0.80 / 0.80 / 0.80 | 31.70 / 31.70 / 31.70 | 0 |
| points-cost-shuffled-1m.parquet / pile of 25 | parts | 2 | 2 | 2.30 / 3.20 / 3.20 | 3.50 / 4.80 / 4.80 | 0 |
| points-cost-shuffled-1m.parquet / pile of 25 | parts | 21 | 1 | 1.90 / 1.90 / 1.90 | 30.90 / 30.90 / 30.90 | 0 |
| points-cost-shuffled-1m.parquet / pile of 25 | batches | 2 | 2 | 0.00 / 0.00 / 0.00 | 4.80 / 5.40 / 5.40 | 0 |
| points-cost-shuffled-1m.parquet / pile of 25 | batches | 21 | 1 | 0.00 / 0.00 / 0.00 | 45.00 / 45.00 / 45.00 | 0 |
| points-cost-shuffled-1m.parquet / empty place | batches | 2 | 2 | 0.00 / 0.00 / 0.00 | 2.30 / 3.80 / 3.80 | 0 |
| points-cost-shuffled-1m.parquet / empty place | batches | 21 | 1 | 0.00 / 0.00 / 0.00 | 2.10 / 2.10 / 2.10 | 0 |
| points-cost-shuffled-1m.parquet / empty place | parts | 2 | 2 | 1.70 / 2.40 / 2.40 | 1.80 / 2.00 / 2.00 | 0 |
| points-cost-shuffled-1m.parquet / empty place | parts | 21 | 1 | 1.30 / 1.30 / 1.30 | 1.60 / 1.60 / 1.60 | 0 |
| points-cost-shuffled-1m.parquet / centre of the grid | parts | 2 | 2 | 2.70 / 3.00 / 3.00 | 3.40 / 3.80 / 3.80 | 0 |
| points-cost-shuffled-1m.parquet / centre of the grid | parts | 21 | 1 | 2.70 / 2.70 / 2.70 | 30.70 / 30.70 / 30.70 | 0 |
| points-cost-shuffled-1m.parquet / centre of the grid | batches | 2 | 2 | 0.00 / 0.00 / 0.00 | 8.70 / 8.80 / 8.80 | 0 |
| points-cost-shuffled-1m.parquet / centre of the grid | batches | 21 | 1 | 0.00 / 0.00 / 0.00 | 84.50 / 84.50 / 84.50 | 0 |
| lines-long-20k.parquet / centre of the extent | batches | 2 | 2 | 0.00 / 0.00 / 0.00 | 103.2 / 233.4 / 233.4 | 0 |
| lines-long-20k.parquet / centre of the extent | batches | 21 | 1 | 0.00 / 0.00 / 0.00 | 786.5 / 786.5 / 786.5 | 0 |
| lines-long-20k.parquet / centre of the extent | parts | 2 | 2 | 1.30 / 12.00 / 12.00 | 4.10 / 5.60 / 5.60 | 0 |
| lines-long-20k.parquet / centre of the extent | parts | 21 | 1 | 1.40 / 1.40 / 1.40 | 35.90 / 35.90 / 35.90 | 0 |
```

Fallbacks of the timed trials (a trial is one rest or one click; it counts when any of its picks fell back): 0 of 100 rests and 0 of 100 clicks in each of the seven `parts` cells.

## 5. The cells of `singles` (arm batches; 5 warm-up, 30 trials; p50 / p95 / max in ms)

```
| Place | Trials | 21 single calls | One call at depth 21 | p50 of singles over p50 of depth 21 |
|---|---|---|---|---|
| lines-cost-shuffled-100k.parquet / whole / pile of 25 | 30 | 200.4 / 232.9 / 232.9 | 197.4 / 220.2 / 224.9 | 1.015 |
| lines-cost-shuffled-100k.parquet / whole / centre of the grid | 30 | 306.7 / 323.1 / 349.6 | 304.8 / 322.9 / 335.0 | 1.006 |
| lines-long-20k.parquet / whole / centre of the extent | 30 | 628.7 / 744.3 / 767.5 | 643.5 / 734.1 / 740.7 | 0.977 |
```

Separate check on the records (`t-15-mapdraws.mjs`): of 4242 pick records, none has a `mapDraws` that is null and none is nonzero.

## 6. Runs

All from `D:/wt/sf-costmain-1223/frontends/shell`, in a shared hold of the form in the brief, with PREFIX = `TMP=D:/wt-data/sf-probe-1224/t/tmp TEMP=D:/wt-data/sf-probe-1224/t/tmp CARGO_TARGET_DIR=D:/wt-targets/sf-costmain-1223 CARGO_BUILD_JOBS=16 RUST_TEST_THREADS=16 SPATIAL_IDE_AUDIT_LOG=D:/wt-data/sf-probe-1224/t/audit/publish.jsonl`. Times of the earlier steps are the logs' last-write times by `date -u -r`, since I did not note the start of each.

| Step | Command | rc | End (UTC) | Log | Bytes | sha256 |
|---|---|---|---|---|---|---|
| Typecheck (hold m-01) | `npx tsc --noEmit` | 0 | 2026-12-24T04:41:42Z | `t-02-tsc.log` | 5 | 93ff7811a209e2a8479230bbb9b6bc19f7f311d3af383ec350c1db2a7e7d5494 |
| Tests (hold m-02) | `npx vitest run src/canvas src/feature` (29 files, 455 tests) | 0 | 04:42:17Z | `t-03-vitest.log` | 516 | 02985469b1841047f539c8856f9e61adf96fdfc94cd69a9339a125018ebd5c08 |
| npm build (hold m-03) | `npm run build` | 0 | 04:43:20Z | `t-05-npm-build.log` | 2911 | 4172071538666f776a639e338924033cd67284fcfa54bab084ca603f796fe5f7 |
| Cargo build (hold m-04) | `cargo build --locked` (3m52s) | 0 | 04:47:25Z | `t-06-cargo-build.log` | 167 | f1358134c78d241abb09d1a9eb4ad788f8dba20e11b625b3d6801194459a3746 |
| Warm-up (hold m-05) | `warm.sh` | 0 | start 2026-12-24T04:47:54Z, end 04:58:08Z | `t-07-warm.log` | 37089 | d1c9d8a6abf072d9a747294df6f44353ec27ce3a53568bac7492a13a30ed9427 |
| Timed run (hold m-06, 120 minutes, `-What "several features: a probe of the pick, machine alone"`) | `check-then-timed.sh`, which runs `timeout 6900 node e2e/several-features.mjs --cost --dense --arms --warmup 10 --trials 100 --sw 5 --st 30` | 0 | start 2026-12-24T05:45:20Z, end 06:47:08Z | `t-12-timed.log` | 399083 (under 20 MB) | 28cd9ee6d54bf1faacc1593b7b6c9e06d27a80422be8c8ac05249ad668ed0775 |
| Tables | `node t-09-analyze.mjs t-12-timed.log` | 0 | 06:48:35Z | `t-14-tables.md` | 20702 | 0a484d3eb4c1582cc3c5954adb4f9d618224df4fe10c1b01877baabd54ecd98c |

Wrapper log of the timed run, `t-12-timed-wrap.log` (404 bytes, sha256 296e3f76179ae671df1d059d93bb4609b303bf9dc1f183760b49010a1ef55ec9):
```
analyze d48233498ca1d011c28dfc351d413a86bc0514878005359280314c676468a0a9
timed.sh e0b246e09c43649634af2507ba49961661340f6d7417c9f25e8d8e319129861c
diff ed5b27398f0b0e60a6e1368451020ae8fc9f2dae5a2708662f2561d2da4240d5 bytes 31093
hash check ok
/c above floor
/d above floor
app free after 0 s
pre: floor rc=0 appfree rc=0
pre rc=0
timed start 2026-12-24T05:45:20Z
timed end 2026-12-24T06:47:08Z rc=0
rc=0
```

Hold lines of m-06 (`m-06-hold.txt`):
```
MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:37092 also=bash.exe:69072 (commands started from now on inherit it; release when done)
/c above floor
/d above floor
/c above floor
/d above floor
MACHINE_RELEASED project=SpatialIDE shell=bash.exe:37092 affinity=FFFF (cores 0-15)
```
Holds m-01 to m-05 each printed one MACHINE_HOLD (shared, cores 0-15, affinity FFFF) and one MACHINE_RELEASED. No hold exit code 96 to 99, no floor exit 95, no appfree exit 94.

Console line in the timed log (and the warm-up): `[console] 1 error entries; the first: Failed to load resource: the server responded with a status of 404 (Not Found)`. No stop followed.

## 7. Machine status

Before (taken about 05:44 UTC, `t-13-status-before.txt`, 191 bytes, sha256 493c3b5b621abebead489080c56b90e967dfdce8afec5e6f95e2d5a099466c04):
```
holds none
bookings none
reading quiet=False average=17.6% peaks-over-25=7 samples=60 others=none since-last-end=586s because: average 17.6% not under 10%; 7 samples above 25% (at most 5)
```
After (taken 06:47:18Z, `t-13-status-after.txt`, 611 bytes, sha256 55758b805e4252317cacd653137c47b34dd897a401b615dcf19d86c1d60cdc4a), with the other agents' hold texts masked as <m>:
```
hold project=SpatialIDE mode=shared kind=hold pid=23596 started=2026-12-24T06:47:12.877Z what="<m>" expectedMinutes=10 cores=0-15
queued project=SpatialIDE mode=shared kind=hold pid=71548 started=2026-12-24T06:10:11.024Z what="<m>" minutes=60
bookings none
reading quiet=False average=69.6% peaks-over-25=45 samples=60 others=SpatialIDE:shared since-last-end=56s because: average 69.6% not under 10%; 45 samples above 25% (at most 5); other heavy runs: SpatialIDE:shared; last heavy run ended 56 s ago (at least 120 s)
```
My hold had been released before the first line was started (06:47:12Z). One queued hold of another agent dates from 06:10:11Z, during my run. I do not know whether it ran anything meanwhile, and I saw no sign of it in my logs. The status before reads "holds none" but is not quiet by the machine's own rule (average 17.6%), and I was not told to wait for a quiet reading.

## 8. Checks before and after

- Before (step 1, `t-01-before.txt`): HEAD a484029dbf00d54b7d7d52f82f40ec031638aec3; porcelain empty; floors above on /c and /d; no `spatial-ide-shell.exe`; 0 rows listening on 5180 and 9223; clang-cl at `/c/Program Files/LLVM/bin/clang-cl`. Fixture hashes of `lines-cost-shuffled-100k`, `points-cost-shuffled-1m` and `lines-long-20k` (all `.parquet`):
  - 29507e463a2d4d9d2641fa9b57caf230705444e55b7f413745556a9e1cae5524
  - b9dfd5307bbd067e0e93cf1e210e3900632b75e326d5e09c27df087d5a481a0d
  - 5c643c4a391663b10da0d0aacbe1819320bda242c46b98459d0771448f4cbf67
- Inside the timed hold, after `floor.sh`: the analysis script, `timed.sh` and the diff matched the given hashes, and the diff was 31093 bytes (lines above, "hash check ok").
- After (step 7):
  - Fixture hashes: the same three, in the same order.
  - `git diff` alone: e4c2fc9c2825f4ed953e289040e5840074ea7b43dd08b77ca187a5f380efa5d3, equal to the saved one. The rebuilt diff in `t-11-diff-before-timed.txt` was 31093 bytes with sha256 ed5b27398f0b0e60a6e1368451020ae8fc9f2dae5a2708662f2561d2da4240d5, equal to `t-04-diff.txt`.
  - The four files' hashes equal `t-04-filehashes.txt` ("files-same"): `pickParts.ts` c910e3a0f3e32ee13a34f6e7e6c8986d2e017427afe47a49c20c30f879669fc7, `buildLayers.ts` 1e2479027b2d2bd37e451ce6348c03cfe515f32432038e0b9fe37d5bb6f1fdfc, `WorkingCanvas.tsx` 2cb708c78f28c92047b48b1a6a3e25c3a691909ff16f3e49f6c3ab872da0808c, `e2e/several-features.mjs` 4d0b3dfa21bff6fbba934455ab5c2e80392b8ad10af8c44c2b7d075debe02844.
  - Porcelain: three files modified (`frontends/shell/e2e/several-features.mjs`, `frontends/shell/src/canvas/WorkingCanvas.tsx`, `frontends/shell/src/canvas/buildLayers.ts`) and one new (`frontends/shell/src/canvas/pickParts.ts`).
  - `floor.sh` rc 0, `/c above floor`, `/d above floor`; floors held across the whole work (every hold line above).
  - `tasklist` for `spatial-ide-shell.exe`: none. LISTENING rows: 0 on 5180, 0 on 9223.
  - `procs.ps1` run after the kill: listed no process holding `sf-costmain-1223`, so it stopped nothing.

## 9. Processes I stopped

The one stop was `killapp.sh`, run by `timed.sh` at the end of the timed run (`t-12-kill.txt`). Roots, each by `taskkill //T //F //PID`: 61476 (cmd.exe running `npx tauri dev --config D:\wt\sf-costmain-1223\...`), 29660 (node, vite) and 49388 (`spatial-ide-shell.exe` from `D:/wt-targets/sf-costmain-1223\debug`). 19 processes were reported terminated: 80484, 20152, 52628, 69412, 67156, 55212, 29660, 80876, 69904, 49388, 45232, 74724, 58644, 64848, 68720, 80412, 53540, 57876, 61476. The roots 29660 and 49388 gave "not found", because the first root's tree already held them. After the warm-up the same script did the same, and its "not found" lines for 62312 and 19004 were the same kind (`t-07-kill.txt`). I stopped no process whose command line lacks `sf-costmain-1223`.

Audit-log line: none printed (no output names the audit log, and its folder `D:/wt-data/sf-probe-1224/t/audit` holds no file).

## 10. Files I wrote

- In `D:/wt-data/sf-probe-1224/t`: `before.sh`, `pre.sh`, `procs.ps1`, `killapp.sh`, `warm.sh` (599 bytes, 43e32984d60422d626e1fff7ce49eedd39d301a00ee63459ab74cdfc02283998), `timed.sh` (583 bytes, e0b246e09c43649634af2507ba49961661340f6d7417c9f25e8d8e319129861c), `check-then-timed.sh` (2ac617fa63e2875d504cbcbf9a74e7776b684d47a8f9fdf27b438a421f698957), `t-08-warmcheck.mjs`, `t-09-analyze.mjs`, `t-15-mapdraws.mjs` (562 bytes, 8aa57977e6dbd74bc5b6bef8171d0ac112c0e9636cae302d9f2f4ae339b59e65), the logs and statuses named above, `t-01-before.txt`, `t-04-diff.txt`, `t-04-diff.err`, `t-04-filehashes.txt`, `t-11-diff-before-timed.txt`, `t-12-kill.txt`, `t-07-kill.txt`, `t-07-warm-wrap.log`, `m-01` to `m-06-hold.txt`, and the empty folders `tmp` and `audit`.
- The analysis script: `D:/wt-data/sf-probe-1224/t/t-09-analyze.mjs`, 16142 bytes, sha256 d48233498ca1d011c28dfc351d413a86bc0514878005359280314c676468a0a9. It was written before any timed figure, and not edited after.
- In the checkout `D:/wt/sf-costmain-1223/frontends/shell`: the four files above. They stay changed. The custodian removes the build output when the report is filed. No report file was written.

## 11. Departures from the brief and where the lines are not the paper's words (one line each)

1. Types and casts: `import type { Position }` in `WorkingCanvas.tsx`, `deck as any` for `layerManager` (with the lint comment), `as never` on the `layers` array and the data, and `as unknown as Position[][]` on the point geometry.
2. The pick-only layer uses the constant colour `draw.fillColor` for lines and points (the paper's per-datum colour accessors are not copied), with the same width and radius constants and the outline props for points.
3. The redraw-flag read (`pending`) and the flag clear are timed apart, as `postMs`; H4's prepare figure excludes `postMs`.
4. The fallback to whole batches fires on `lm.needsUpdate()` truthy, camera or canvas missing, or `pick-parts` absent after `updateLayers`; the flag is cleared afterwards only when none was pending before. The `pkind !== "polygonal"` test is also a fall-through.
5. `layerFilter` counts map redraws (first layer asked outside picking) and tests `pick-parts` before the every-layer case.
6. `layerFilter` does per-pick accounting of passes, asked, drawn, parts and vertices, with `liveBatchIndex().get(...)` lookups in arm A as well (a cost in arm A's deck call that the piece does not have).
7. Hook commands "batches", "parts", "picks", "picks-clear" and "singles" are added to `severalFeaturesCost`; `"on"` also clears the picks.
8. `mapDraws` is filled by a double `requestAnimationFrame` after each pick, so a pick at the end of a trial may be "not yet counted" (0 here).
9. Harness (`e2e/several-features.mjs`): `--arms`, `--sw`, `--st`; the per-place loop over arms with the A/B turn by `placeTurn` parity; `picks-clear` and answer-phase picks; `[cost-records]` line per cell; `runSingles`, run after the 14 cells in the same invocation.
10. One `tsc --noEmit` (28 s, rc 0) outside a hold while checking the lines, besides the recorded one in hold m-01; and one read of the typecheck log before its completion notice.
11. The scripts `pre.sh`, `procs.ps1` (retargeted to `sf-costmain-1223`) and others were copied from the model, not written fresh.
12. `mapFirst` is reset at the arm commands and `picks-clear` (found in the warm-up setup, before the warm-up and before any timed figure).
13. `check-then-timed.sh` first used exit code 97 for a hash mismatch, which clashes with the hold script's codes; changed to 91 before the timed start. It never fired.
14. The readings fixed in `t-09-analyze.mjs` before the timed figures: H1 uses arm A's depth-21 deck-call p50 from click trials over the click p50; H3 uses the first look's p95 and, where there is one, the second look's, each at most 50 ms; H4 pools by place over trial picks that used the parts; H5 sums trial-pick map redraws by place; line 8 counts rests and clicks apart; "ends at" is the first line reached in the paper's order.
15. The "falsified" field of the first line lists H3 and H7 as printed by the script (H7 is the paper's diagnostic one).
16. The timed run was started once, in one hold, as the custodian's message said; the machine was not quiet by its own rule at the start (see section 7).
17. The custodian filed none of my READY message; sections 6, 9, 11 and 12 hold its parts whole, and the warm-up result is in section 12.

## 12. The READY parts, whole

- Step 1 checks: section 8, before.
- Step 2: `tsc --noEmit` rc 0; `npx vitest run src/canvas src/feature` rc 0, 29 files, 455 tests; the diff was saved before any launch.
- Step 3: `npm run build` rc 0; `cargo build --locked` rc 0 in 3m52s.
- Step 4, warm-up: rc 0, 04:47:54Z to 04:58:08Z. All 14 cells held every row, gave the declared answer and equalled every layer drawn. Every arm-B pick used the parts (`usedParts` 1, `fell` 0), no `mapDraws` was uncounted, the turn of the arms was right, and the `singles` cells ran. Its processes were stopped by `killapp.sh`, all gone; floors were above; no audit-log line. Its figures are not used.
- The eleven departures: section 11, items 1 to 11.

## 13. The diff, whole (`D:/wt-data/sf-probe-1224/t/t-04-diff.txt`, 31093 bytes, sha256 ed5b27398f0b0e60a6e1368451020ae8fc9f2dae5a2708662f2561d2da4240d5)

```diff
diff --git a/frontends/shell/e2e/several-features.mjs b/frontends/shell/e2e/several-features.mjs
index 4bd85ac68..1c0e5c8fd 100644
--- a/frontends/shell/e2e/several-features.mjs
+++ b/frontends/shell/e2e/several-features.mjs
@@ -809,7 +809,56 @@ const matches = (want, got) => want === null || (Array.isArray(want) ? want.incl
 // The cost run's red marks, reported at its end.
 const costProblems = [];
 
-async function runCost(page, ch, warmup, trials, main, dense, answers) {
+// TEMPORARY PROBE LINES (ADV-2026-12-24-04): `--arms` runs both arms (`batches`, the piece as it is, and `parts`, only the parts at the pointer) at each place, the answer first and then `measurePlace`, in the order A, B at the first place, B, A at the next, and so on;
+// `--sw` and `--st` set the warm-up and the trials of the three cells of `singles`. Each cell prints one `[cost-records]` line, after its trials, with every pick record of its answer, rests and clicks.
+const SINGLE_CELLS = [
+  { file: "lines-cost-shuffled-100k.parquet", place: "pile of 25" },
+  { file: "lines-cost-shuffled-100k.parquet", place: "centre of the grid" },
+  { file: "lines-long-20k.parquet", place: "centre of the extent" },
+];
+async function runSingles(page, ch, sw, st) {
+  const hook = (command) => page.evaluate((c) => window.__SPATIAL_E2E__.severalFeaturesCost(c), command);
+  console.log(`[cost] singles: three cells, ${sw} to warm up and ${st} trials each; 21 calls at depth 1, then one call at depth 21, at the pointer's pixel, in the arm batches`);
+  for (const file of DENSE_FILES.filter((f) => SINGLE_CELLS.some((c) => c.file === f.name))) {
+    const held = await openFile(page, ch, file.name, `singles ${file.name}`, null, 180_000);
+    console.log(`[cost] singles ${file.name}: open held ${held?.totalResidentFeatures} of ${file.rows} rows`);
+    const grid = gridOf(file);
+    const view = await setWholeView(page, ch, file, null);
+    await idleCheck(page, `singles ${file.name} / whole`);
+    const rows = await waitRowsHeld(page, file.rows);
+    if (!rows.ok) {
+      console.log(`[cost] singles ${file.name}: NOT MEASURED, ${rows.last?.totalResidentFeatures} of ${file.rows} rows held`);
+      costProblems.push(`singles ${file.name}: rows not held`);
+      continue;
+    }
+    await hook("filtered");
+    await hook("off");
+    await hook("batches");
+    for (const cell of SINGLE_CELLS.filter((c) => c.file === file.name)) {
+      const place = costPlaces(file, "whole").find((p) => p.name === cell.place);
+      const pt = view.project(place.at);
+      const label = `${file.name} / whole / ${place.name}`;
+      await page.mouse.move(view.rect.left + 3, view.rect.top + 3);
+      await sleep(400);
+      await page.mouse.move(pt.x, pt.y);
+      await sleep(1500);
+      const singles = [];
+      const whole = [];
+      for (let i = 0; i < sw + st; i += 1) {
+        const got = await hook("singles");
+        if (i >= sw) {
+          singles.push(got.singles.singlesMs);
+          whole.push(got.singles.depth21Ms);
+        }
+        await sleep(200);
+      }
+      console.log(`[cost] singles ${label}: 21 single calls ${figures(singles)}; one call at depth 21 ${figures(whole)}`);
+      console.log(`[singles] ${JSON.stringify({ label, singles, depth21: whole })}`);
+    }
+  }
+}
+
+async function runCost(page, ch, warmup, trials, main, dense, answers, arms = false, sw = 5, st = 30) {
   DENSE = dense;
   const declaredSeries = warmup === 10 && trials === 100;
   console.log(`[cost] development build (tauri dev), window ${SIZES[0].width} x ${SIZES[0].height}; ${main ? "MAIN: answers recorded and not checked, passes, layers and the answer with every layer drawn not reported" : "the piece"}; options --warmup ${warmup} --trials ${trials}${declaredSeries ? " (the declared series)" : " (a short run: the declared series is --warmup 10 --trials 100; no limit is judged)"}`);
@@ -818,6 +867,7 @@ async function runCost(page, ch, warmup, trials, main, dense, answers) {
   await setSize(page, SIZES[0]);
   await installFrameRecorder(page);
   const hook = main ? null : (command) => page.evaluate((c) => window.__SPATIAL_E2E__.severalFeaturesCost(c), command);
+  let placeTurn = 0;
   for (const file of dense ? DENSE_FILES : COST_FILES) {
     const held = await openFile(page, ch, file.name, `cost ${file.name}`, null, 180_000);
     console.log(`[cost] ${file.name}: open held ${held?.totalResidentFeatures} of ${file.rows} rows`);
@@ -834,7 +884,9 @@ async function runCost(page, ch, warmup, trials, main, dense, answers) {
         if (!answers) await idleCheck(page, `${file.name} / whole`);
       }
       for (const place of places) {
-        const label = `${file.name} / ${camera} / ${place.name}`;
+       placeTurn += 1;
+       for (const armName of arms ? (placeTurn % 2 === 1 ? ["batches", "parts"] : ["parts", "batches"]) : [null]) {
+        const label = `${file.name} / ${camera} / ${place.name}${armName === null ? "" : ` / arm ${armName}`}`;
         let pt;
         let rect;
         if (camera === "whole") {
@@ -856,9 +908,12 @@ async function runCost(page, ch, warmup, trials, main, dense, answers) {
         const batches = hook === null ? null : (await hook("filtered"), (await hook("read")).batches);
         // The answer first, with the filter and again with every layer drawn, then the clock.
         if (hook !== null) await hook("off");
+        if (arms) await hook(armName);
         await resetClick(page, rect);
+        if (arms) await hook("picks-clear");
         const clickWait = place.click === "nothing" ? 1_500 : WAIT_ONE_MS;
         const answer = await answerAt(page, pt, label, clickWait);
+        const answerPicks = arms ? (await hook("picks")).picks : [];
         let every = "not reported (main)";
         if (hook !== null) {
           if (batches > 255) every = `not made (${batches} batches held, over the 255 that deck tells apart in one pass)`;
@@ -882,10 +937,12 @@ async function runCost(page, ch, warmup, trials, main, dense, answers) {
           console.log(`[cost] ${label}: NOT MEASURED, the answer differs with every layer drawn (a stop)`);
           continue;
         }
-        if (!answers) await measurePlace(page, hook, label, pt, rect, place, warmup, trials, declaredSeries);
+        if (!answers) await measurePlace(page, hook, label, pt, rect, place, warmup, trials, declaredSeries, arms ? { arm: armName, answerPicks } : null);
+       }
       }
     }
   }
+  if (arms && !answers) await runSingles(page, ch, sw, st);
   if (costProblems.length > 0) {
     console.log(`[cost] THE RUN ENDS RED: ${costProblems.length} problems`);
     for (const p of costProblems) console.log(`[cost]   ${p}`);
@@ -894,7 +951,7 @@ async function runCost(page, ch, warmup, trials, main, dense, answers) {
 }
 
 /** The three figures at one place, each the longest gap between two frames of the page: along a path of 200 moves across the place; at rest, from the pointer's arrival to the end of its look; at a click, from the end of the look its release arms for one second. */
-async function measurePlace(page, hook, label, pt, rect, place, warmup, trials, declaredSeries) {
+async function measurePlace(page, hook, label, pt, rect, place, warmup, trials, declaredSeries, probe = null) {
   const leave = rect.top >= 4 ? { x: pt.x, y: rect.top - 4 } : { x: rect.left - 4, y: pt.y };
   const closeList = async () => {
     if ((await readList(page)) !== null) await page.keyboard.press("Escape");
@@ -932,7 +989,8 @@ async function measurePlace(page, hook, label, pt, rect, place, warmup, trials,
     await oneFrame(page);
     await oneFrame(page);
     const gaps = await frameGaps(page, t0, t1);
-    return { max: gaps.length === 0 ? WAIT_ONE_MS : Math.max(...gaps), slow: hook !== null && look === null, look };
+    const picks = probe === null ? [] : (await hook("read")).picks;
+    return { max: gaps.length === 0 ? WAIT_ONE_MS : Math.max(...gaps), slow: hook !== null && look === null, look, picks };
   };
   const rests = [];
   for (let i = 0; i < warmup; i += 1) await rest();
@@ -955,13 +1013,19 @@ async function measurePlace(page, hook, label, pt, rect, place, warmup, trials,
     const t1 = t0 + CLICK_WINDOW_MS;
     while ((await pageNow(page)) < t1 + 50) await sleep(25);
     const gaps = await frameGaps(page, t0, t1);
+    const picks = probe === null ? [] : (await hook("read")).picks;
     await closeList();
-    return gaps.length === 0 ? WAIT_ONE_MS : Math.max(...gaps);
+    return { max: gaps.length === 0 ? WAIT_ONE_MS : Math.max(...gaps), picks };
   };
-  const clicks = [];
+  const clickTrials = [];
   for (let i = 0; i < warmup; i += 1) await click();
-  for (let i = 0; i < trials; i += 1) clicks.push(await click());
+  for (let i = 0; i < trials; i += 1) clickTrials.push(await click());
+  const clicks = clickTrials.map((c) => c.max);
   if (hook !== null) await hook("off");
+  if (probe !== null) {
+    const slim = (p) => [p.t, p.depth, p.got, p.passes, p.asked, p.drawn, p.parts, p.vertices, p.prepareMs, p.deckMs, p.postMs, p.mapDraws, p.fell ? 1 : 0, p.usedParts ? 1 : 0, p.every ? 1 : 0, p.x, p.y];
+    console.log(`[cost-records] ${JSON.stringify({ label, arm: probe.arm, fields: "t depth got passes asked drawn parts vertices prepareMs deckMs postMs mapDraws fell usedParts every x y", answer: probe.answerPicks.map(slim), rests: rests.map((r) => r.picks.map(slim)), clicks: clickTrials.map((c) => c.picks.map(slim)) })}`);
+  }
   const first = rests.filter((r) => r.look === null || r.look.passes <= 2).map((r) => r.max);
   const second = rests.filter((r) => r.look !== null && r.look.passes > 2).map((r) => r.max);
   const passes = {};
@@ -990,7 +1054,7 @@ async function main() {
   try {
     for (let i = 0; i < 300 && !(await page.evaluate(() => typeof window.__SPATIAL_E2E__?.openPath === "function").catch(() => false)); i += 1) await sleep(300);
     if (argv.includes("--cost")) {
-      await runCost(page, consoleHandle, Number(arg("--warmup", 10)), Number(arg("--trials", 100)), argv.includes("--main"), argv.includes("--dense"), argv.includes("--answers"));
+      await runCost(page, consoleHandle, Number(arg("--warmup", 10)), Number(arg("--trials", 100)), argv.includes("--main"), argv.includes("--dense"), argv.includes("--answers"), argv.includes("--arms"), Number(arg("--sw", 5)), Number(arg("--st", 30)));
       console.log("[several-features] the cost run ended");
     } else {
       expect(only === null || STEPS.some(([id]) => id === only), `--only names no step: ${only}`);
diff --git a/frontends/shell/src/canvas/WorkingCanvas.tsx b/frontends/shell/src/canvas/WorkingCanvas.tsx
index e4aa6dc5a..f939e09a1 100644
--- a/frontends/shell/src/canvas/WorkingCanvas.tsx
+++ b/frontends/shell/src/canvas/WorkingCanvas.tsx
@@ -2,6 +2,7 @@
 // <the file's head line, left out by the custodian>
 
 import { Deck, OrthographicView, PickingInfo } from "@deck.gl/core";
+import type { Position } from "@deck.gl/core";
 import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
 
 import { registerE2eHook, unregisterE2eHook } from "../e2e-test-surface";
@@ -30,7 +31,8 @@ import { emitMetricsLine } from "../diagnostics/stallTrace";
 import { isInstrumentedBuild } from "../isInstrumentedBuild";
 import type { StyleState } from "../style/document";
 import { parseStyleState } from "../style/document";
-import { batchForLayerId, buildLayers, layerId, LINE_WIDTH_PX, POINT_RADIUS_PX, toResolvedDrawParams } from "./buildLayers";
+import { batchForLayerId, buildLayers, layerId, LINE_WIDTH_PX, PICK_PARTS_ID, pathsForBatch, pickPartsLayer, POINT_RADIUS_PX, pointsForBatch, toResolvedDrawParams } from "./buildLayers";
+import { partsAt } from "./pickParts";
 import type { ResolvedDrawParams } from "./buildLayers";
 import { createTapHandler, tapPixel } from "./clickPick";
 import type { ClickFeature, ClickPick } from "./clickPick";
@@ -41,6 +43,7 @@ import { bboxForFit, chooseFitTarget, extentOfBatch, fitViewStateForBbox, unionB
 import type { FitViewState } from "./extent";
 import {
   ceilingKindOf,
+  checkPickCeiling,
   DECKGL_PICK_INDEX_CEILING,
   MAX_RESIDENT_VERTICES,
   residentAttributeBytes,
@@ -534,17 +537,45 @@ export interface SeveralFeaturesLook {
   drawn: number;
 }
 
+/** TEMPORARY PROBE LINES (ADV-2026-12-24-04): the record of one `pickPassAt`: its depth, the objects deck returned, the passes, the layers asked and drawn, the parts and vertices drawn (summed over the passes), the time to prepare the pick-only layer,
+ * the time in deck's call, the time to clear the redraw flag afterwards, the map redraws up to two frames later (null until then), and whether the arm `parts` fell back to whole batches. Times by `performance.now()`, in milliseconds. */
+export interface SeveralFeaturesPick {
+  t: number;
+  x: number;
+  y: number;
+  depth: number;
+  got: number;
+  passes: number;
+  asked: number;
+  drawn: number;
+  parts: number;
+  vertices: number;
+  prepareMs: number;
+  deckMs: number;
+  postMs: number;
+  mapDraws: number | null;
+  arm: "batches" | "parts";
+  every: boolean;
+  fell: boolean;
+  usedParts: boolean;
+}
 /** What the development hook reports (`e2e/several-features.mjs --cost`): every look the settle made since `"on"`, the resident batch count now, and whether the layer filter lets every layer through. */
 export interface SeveralFeaturesCost {
   looks: SeveralFeaturesLook[];
   batches: number;
   everyLayer: boolean;
+  /** TEMPORARY PROBE LINES: the arm now set, the pick records (only for `"read"` and `"picks"`), the map redraws counted so far, and for `"singles"` the two times. */
+  arm: "batches" | "parts";
+  picks: SeveralFeaturesPick[];
+  mapDraws: number;
+  singles?: { singlesMs: number; depth21Ms: number };
 }
 declare module "../e2e-test-surface" {
   interface E2eTestSurface {
     /** **DEV-ONLY E2E MEASURING HOOK** (form section 6, Amendment 3 part A item 8). `"on"` clears the record and starts recording, `"off"` stops, `"read"` returns what was recorded; `"every-layer"` lets every layer through the picking
-     * pass's layer filter and `"filtered"` puts the filter back. Its only caller is `e2e/several-features.mjs`. */
-    severalFeaturesCost?: (command: "on" | "off" | "read" | "every-layer" | "filtered") => Promise<SeveralFeaturesCost>;
+     * pass's layer filter and `"filtered"` puts the filter back. Its only caller is `e2e/several-features.mjs`. TEMPORARY PROBE LINES: `"batches"` and `"parts"` set the arm, `"picks"` returns the pick records, `"picks-clear"` clears them, `"singles"` makes 21
+     * calls at depth 1 and one at depth 21 at the pointer's pixel, in the arm `batches`, and returns both times. */
+    severalFeaturesCost?: (command: "on" | "off" | "read" | "every-layer" | "filtered" | "batches" | "parts" | "picks" | "picks-clear" | "singles") => Promise<SeveralFeaturesCost>;
   }
 }
 
@@ -1153,7 +1184,16 @@ const WorkingCanvas = forwardRef<WorkingCanvasHandle, WorkingCanvasProps>(functi
     everyLayer: false,
     looks: [] as SeveralFeaturesLook[],
     current: null as null | { passes: number; asked: number; drawn: number; firstId: string | null },
+    // TEMPORARY PROBE LINES (ADV-2026-12-24-04): the arm, the records, the pick being made, the map redraws counted by the layer filter.
+    arm: "batches" as "batches" | "parts",
+    record: true,
+    picks: [] as SeveralFeaturesPick[],
+    pk: null as null | { firstId: string | null; passes: number; asked: number; drawn: number; parts: number; vertices: number },
+    mapDraws: 0,
+    mapFirst: null as string | null,
   });
+  // TEMPORARY PROBE LINES: the parts the pick-only layer of the arm `parts` holds, datum by datum, for the pick being made; `null` outside such a pick.
+  const partsTableRef = useRef<PickCandidate[] | null>(null);
   // The pick list a click on several features opens (`PickList.tsx`, form section 2.5): `pickListRef` is what is true now, `pickList` what is drawn. `closeList` is the one way it closes.
   const [pickList, setPickList] = useState<PickListData | null>(null);
   const pickListRef = useRef<PickListData | null>(null);
@@ -1392,20 +1432,98 @@ const WorkingCanvas = forwardRef<WorkingCanvasHandle, WorkingCanvasProps>(functi
     if (!deck) return { candidates: [], atLimit: false, leftOut: false };
     const radius = pickingRadiusFor(geometryKindRef.current);
     let infos: PickingInfo[];
+    // TEMPORARY PROBE LINES (ADV-2026-12-24-04): the arm `parts` draws only the parts at the pixel, in one pick-only layer, and falls back to the whole batches when deck has a layer update pending or does not hold the layer after the update.
+    const cost = costRef.current;
+    const pkind = geometryKindRef.current;
+    const tStart = performance.now();
+    partsTableRef.current = null;
+    let pending = false;
+    let tried = false;
+    let partsData: Position[][] = [];
+    if (cost.arm === "parts" && !cost.everyLayer && pkind !== "polygonal") {
+      tried = true;
+      // eslint-disable-next-line @typescript-eslint/no-explicit-any
+      const lm = (deck as any).layerManager;
+      pending = Boolean(deck.needsRedraw({ clearRedrawFlags: false }));
+      const camera = cameraRef.current;
+      const canvas = canvasElRef.current;
+      if (camera !== null && canvas !== null && !lm.needsUpdate()) {
+        const reach = drawnReachPx(pkind, { pointRadiusPx: POINT_RADIUS_PX, pointOutlineWidthPx: drawParamsRef.current.outlineWidth, lineWidthPx: LINE_WIDTH_PX, pickRadiusPx: pickingRadiusFor(pkind) });
+        const scale = pixelsPerWorldUnitAtZoom(camera.zoom);
+        const at = placeAtPixel(camera, scale, canvas.clientWidth, canvas.clientHeight, x, y);
+        const frame = frameRef.current;
+        const table: PickCandidate[] = [];
+        const data: Position[][] = [];
+        for (const layer of lm.getLayers() as { id: string }[]) {
+          const batch = liveBatchIndex().get(layer.id);
+          if (batch === undefined || !layerMayDrawAt(layer.id, { x, y })) continue;
+          const geometry: Position[][] = pkind === "line" ? pathsForBatch(batch, frame).paths : (pointsForBatch(batch, frame).points as unknown as Position[][]);
+          for (const k of partsAt(batch, pkind, reach, scale, at.x, at.y)) {
+            table.push({ batch, gpuOrdinal: k });
+            data.push(geometry[k]);
+          }
+        }
+        checkPickCeiling(table.length);
+        deck.setProps({ layers: [...(deck.props.layers as { id?: string }[]).filter((l) => l.id !== PICK_PARTS_ID), pickPartsLayer(pkind, data as never, drawParamsRef.current)] as never });
+        lm.updateLayers();
+        if ((lm.getLayers() as { id: string }[]).some((l) => l.id === PICK_PARTS_ID)) {
+          partsTableRef.current = table;
+          partsData = data;
+        }
+      }
+    }
+    const table = partsTableRef.current;
+    const tPrepared = performance.now();
+    const probePick = { firstId: null as string | null, passes: 0, asked: 0, drawn: 0, parts: 0, vertices: 0 };
+    cost.pk = probePick;
     ourPickAtRef.current = { x, y };
     try {
       infos = deck.pickMultipleObjects(radius === undefined ? { x, y, depth } : { x, y, radius, depth });
     } finally {
       ourPickAtRef.current = null;
+      cost.pk = null;
     }
+    const tPicked = performance.now();
+    if (table !== null && !pending) deck.needsRedraw({ clearRedrawFlags: true });
+    const tPost = performance.now();
+    const partsVertices = table === null ? 0 : pkind === "line" ? partsData.reduce((n, p) => n + p.length, 0) : partsData.length;
     const candidates: PickCandidate[] = [];
     let leftOut = false;
     for (const info of infos) {
       if (info.index === undefined || info.index < 0 || !info.layer) continue;
+      if (table !== null && info.layer.id === PICK_PARTS_ID) {
+        candidates.push(table[info.index]);
+        continue;
+      }
       const batch = batchForLayerId(activeBatches(), info.layer.id);
       if (batch === undefined) leftOut = true;
       else candidates.push({ batch, gpuOrdinal: info.index });
     }
+    if (cost.record) {
+      const rec: SeveralFeaturesPick = {
+        t: tStart,
+        x,
+        y,
+        depth,
+        got: infos.length,
+        passes: probePick.passes,
+        asked: probePick.asked,
+        drawn: probePick.drawn,
+        parts: probePick.parts + (table !== null ? table.length * probePick.passes : 0),
+        vertices: probePick.vertices + (table !== null ? partsVertices * probePick.passes : 0),
+        prepareMs: tPrepared - tStart,
+        deckMs: tPicked - tPrepared,
+        postMs: tPost - tPicked,
+        mapDraws: null,
+        arm: cost.arm,
+        every: cost.everyLayer,
+        fell: tried && table === null,
+        usedParts: table !== null,
+      };
+      cost.picks.push(rec);
+      const m0 = cost.mapDraws;
+      requestAnimationFrame(() => requestAnimationFrame(() => (rec.mapDraws = cost.mapDraws - m0)));
+    }
     return { candidates, atLimit: infos.length >= depth, leftOut };
   }
 
@@ -1454,15 +1572,38 @@ const WorkingCanvas = forwardRef<WorkingCanvasHandle, WorkingCanvasProps>(functi
    * the pick is for -- in a pick of ours the pixel `pickPassAt` was asked for, in deck's own pick (its hover) the pointer's last pixel (`lastMovePxRef`) -- so that a look draws only the batches that lie at the pointer. While a button is down a pick
    * that `pickPassAt` did not ask for draws no layer: deck's pick on a press is not read (`onClick` picks afresh). Never a pick that gives a wrong answer: a layer left out here is one no object of which is drawn at the place. */
   function layerFilter({ layer, isPicking }: { layer: { id: string }; isPicking: boolean }): boolean {
-    if (!isPicking) return true;
+    const cost = costRef.current;
+    if (!isPicking) {
+      // TEMPORARY PROBE LINES (ADV-2026-12-24-04): the map never draws the pick-only layer; one map redraw is counted each time the first layer is asked.
+      if (layer.id === PICK_PARTS_ID) return false;
+      if (cost.mapFirst === null) cost.mapFirst = layer.id;
+      if (layer.id === cost.mapFirst) cost.mapDraws += 1;
+      return true;
+    }
     const ours = ourPickAtRef.current;
     let draws: boolean;
-    if (import.meta.env.DEV && costRef.current.everyLayer) draws = true;
+    if (layer.id === PICK_PARTS_ID) draws = ours !== null && partsTableRef.current !== null;
+    else if (import.meta.env.DEV && cost.everyLayer) draws = true;
     else if (ours === null && pointerButtonDownRef.current) draws = false;
+    else if (ours !== null && partsTableRef.current !== null) draws = liveBatchIndex().get(layer.id) === undefined;
     else {
       const place = ours ?? lastMovePxRef.current;
       draws = place === null || layerMayDrawAt(layer.id, place);
     }
+    const pk = cost.pk;
+    if (pk !== null) {
+      if (pk.firstId === null) pk.firstId = layer.id;
+      if (layer.id === pk.firstId) pk.passes += 1;
+      pk.asked += 1;
+      if (draws) {
+        pk.drawn += 1;
+        const batch = liveBatchIndex().get(layer.id);
+        if (batch !== undefined) {
+          pk.parts += batch.partCount;
+          pk.vertices += batch.totalVertices;
+        }
+      }
+    }
     const look = import.meta.env.DEV && costRef.current.on ? costRef.current.current : null;
     if (look !== null) {
       if (look.firstId === null) look.firstId = layer.id;
@@ -2671,9 +2812,40 @@ const WorkingCanvas = forwardRef<WorkingCanvasHandle, WorkingCanvasProps>(functi
     registerE2eHook("severalFeaturesCost", async (command) => {
       const cost = costRef.current;
       if (command === "on" || command === "off") cost.on = command === "on";
-      if (command === "on") Object.assign(cost, { looks: [], current: null });
+      if (command === "on") Object.assign(cost, { looks: [], current: null, picks: [] });
       if (command === "every-layer" || command === "filtered") cost.everyLayer = command === "every-layer";
-      return { looks: cost.looks, batches: activeBatches().length, everyLayer: cost.everyLayer };
+      // TEMPORARY PROBE LINES (ADV-2026-12-24-04).
+      if (command === "batches" || command === "parts") cost.arm = command;
+      if (command === "picks-clear") cost.picks = [];
+      if (command === "batches" || command === "parts" || command === "picks-clear") cost.mapFirst = null; // the first layer of the map is learned again for the file now open
+      let singles: { singlesMs: number; depth21Ms: number } | undefined;
+      if (command === "singles") {
+        const px = lastMovePxRef.current;
+        if (px === null) throw new Error("singles: the pointer has not moved over the canvas");
+        const armWas = cost.arm;
+        cost.arm = "batches";
+        cost.record = false;
+        try {
+          const t0 = performance.now();
+          for (let i = 0; i < 21; i += 1) pickPassAt(px.x, px.y, 1);
+          const t1 = performance.now();
+          pickPassAt(px.x, px.y, 21);
+          const t2 = performance.now();
+          singles = { singlesMs: t1 - t0, depth21Ms: t2 - t1 };
+        } finally {
+          cost.arm = armWas;
+          cost.record = true;
+        }
+      }
+      return {
+        looks: cost.looks,
+        batches: activeBatches().length,
+        everyLayer: cost.everyLayer,
+        arm: cost.arm,
+        picks: command === "read" || command === "picks" ? cost.picks : [],
+        mapDraws: cost.mapDraws,
+        ...(singles === undefined ? {} : { singles }),
+      };
     });
     registerE2eHook("e2eSetViewState", applyDeterministicE2eViewState);
     registerE2eHook("e2eSetViewStateCallCount", async () => e2eSetViewStateCallCount);
diff --git a/frontends/shell/src/canvas/buildLayers.ts b/frontends/shell/src/canvas/buildLayers.ts
index d94856677..51924bee4 100644
--- a/frontends/shell/src/canvas/buildLayers.ts
+++ b/frontends/shell/src/canvas/buildLayers.ts
@@ -251,7 +251,7 @@ interface CachedPointGeometry {
 
 const pointGeometryCache = new WeakMap<ResidentBatch, CachedPointGeometry>();
 
-function pointsForBatch(batch: ResidentBatch, frame: OffsetFrame): CachedPointGeometry {
+export function pointsForBatch(batch: ResidentBatch, frame: OffsetFrame): CachedPointGeometry {
   const cached = pointGeometryCache.get(batch);
   if (cached && cached.originX === frame.originX && cached.originY === frame.originY) {
     return cached;
@@ -292,7 +292,7 @@ interface CachedLineGeometry {
 
 const lineGeometryCache = new WeakMap<ResidentBatch, CachedLineGeometry>();
 
-function pathsForBatch(batch: ResidentBatch, frame: OffsetFrame): CachedLineGeometry {
+export function pathsForBatch(batch: ResidentBatch, frame: OffsetFrame): CachedLineGeometry {
   const cached = lineGeometryCache.get(batch);
   if (cached && cached.originX === frame.originX && cached.originY === frame.originY) {
     return cached;
@@ -582,3 +582,38 @@ export function buildLayers(
   }
   return layers;
 }
+
+/** TEMPORARY PROBE LINES (several features, a probe of the pick; ADV-2026-12-24-04): the one pick-only layer of the arm `parts`, id `pick-parts`, holding only the parts that lie at the pointer, with the props of the pickable `PathLayer` or
+ * `ScatterplotLayer` of `buildLayers` above and one constant colour (`draw.fillColor`). Never drawn in the map. */
+export const PICK_PARTS_ID = "pick-parts";
+export function pickPartsLayer(kind: "point" | "line", data: Position[] | Position[][], draw: ResolvedDrawParams): PathLayer<Position[]> | ScatterplotLayer<Position> {
+  if (kind === "line") {
+    return new PathLayer<Position[]>({
+      id: PICK_PARTS_ID,
+      data: data as Position[][],
+      getPath: (d) => d,
+      coordinateSystem: COORDINATE_SYSTEM.CARTESIAN,
+      pickable: true,
+      widthUnits: "pixels",
+      getColor: draw.fillColor,
+      getWidth: LINE_WIDTH_PX,
+      jointRounded: true,
+      capRounded: true,
+    });
+  }
+  return new ScatterplotLayer<Position>({
+    id: PICK_PARTS_ID,
+    data: data as Position[],
+    getPosition: (d) => d,
+    coordinateSystem: COORDINATE_SYSTEM.CARTESIAN,
+    pickable: true,
+    filled: true,
+    radiusUnits: "pixels",
+    getRadius: POINT_RADIUS_PX,
+    getFillColor: draw.fillColor,
+    stroked: draw.outlineWidth > 0,
+    lineWidthUnits: "pixels",
+    getLineColor: draw.outlineColor,
+    getLineWidth: draw.outlineWidth,
+  });
+}

=== NEW FILE frontends/shell/src/canvas/pickParts.ts ===
// TEMPORARY PROBE LINES (several features, a probe of the pick; ADV-2026-12-24-04). Never committed, never pushed.
import type { GeometryKind, ResidentBatch } from "./decodeBatch";
import { mayLieAt } from "./pickReach";
import type { AuthoritativeBbox } from "./viewportBbox";

/** One box for each part of a line batch, in f64 (the dataset's own frame), four numbers a part: xmin, ymin, xmax, ymax, in the batch's datum order (feature, then part). Kept per batch. */
const lineBoxes = new WeakMap<ResidentBatch, Float64Array>();

function boxesOfLines(batch: ResidentBatch): Float64Array {
  let boxes = lineBoxes.get(batch);
  if (boxes !== undefined) return boxes;
  boxes = new Float64Array(batch.partCount * 4);
  let k = 0;
  for (const featureParts of batch.parts) {
    for (const rings of featureParts) {
      let xmin = Infinity;
      let ymin = Infinity;
      let xmax = -Infinity;
      let ymax = -Infinity;
      for (const [x, y] of rings[0]) {
        if (x < xmin) xmin = x;
        if (x > xmax) xmax = x;
        if (y < ymin) ymin = y;
        if (y > ymax) ymax = y;
      }
      boxes[k * 4] = xmin;
      boxes[k * 4 + 1] = ymin;
      boxes[k * 4 + 2] = xmax;
      boxes[k * 4 + 3] = ymax;
      k += 1;
    }
  }
  lineBoxes.set(batch, boxes);
  return boxes;
}

/**
 * The datum indexes of `batch` whose own box, widened by `reachPx` at `pixelsPerWorldUnit`, holds the place (`x`, `y`) of the dataset's frame: for points each coordinate, for lines each part's box. In datum order. A superset of what a pick can find.
 */
export function partsAt(batch: ResidentBatch, kind: Exclude<GeometryKind, "polygonal">, reachPx: number, pixelsPerWorldUnit: number, x: number, y: number): number[] {
  const out: number[] = [];
  const box: AuthoritativeBbox = { xmin: 0, ymin: 0, xmax: 0, ymax: 0 };
  if (kind === "point") {
    let k = 0;
    for (const featureParts of batch.parts) {
      for (const rings of featureParts) {
        const px = rings[0][0][0];
        const py = rings[0][0][1];
        box.xmin = px;
        box.xmax = px;
        box.ymin = py;
        box.ymax = py;
        if (mayLieAt(box, reachPx, pixelsPerWorldUnit, x, y)) out.push(k);
        k += 1;
      }
    }
    return out;
  }
  const boxes = boxesOfLines(batch);
  for (let k = 0; k < batch.partCount; k += 1) {
    box.xmin = boxes[k * 4];
    box.ymin = boxes[k * 4 + 1];
    box.xmax = boxes[k * 4 + 2];
    box.ymax = boxes[k * 4 + 3];
    if (mayLieAt(box, reachPx, pixelsPerWorldUnit, x, y)) out.push(k);
  }
  return out;
}
```

REPORT PATH: state/consults/2026-12-24-several-features-the-parts-at-the-pointer-a-probe-tester-report.md

No call was refused.

---

The custodian's note, not the tester's words: filed whole, as it arrived (62619 bytes, sha256 2af3d60f46fe0e961c12e527d7ae26b1a45ef175d4c9a1144fa88b26b9145b74). Its text gives figures to one or two decimals as the script printed them; its limit for a look at rest is 50 ms and the one value over it is 50.10 ms. While the timed run had the machine, other agents of this project read files and prepared scripts, and none built, tested or started an app; the machine was not quiet by its own reading before the start, as the report says in section 7. One context line of the diff, the head line of a source file, is left out here, so the diff as filed does not have the sha256 the report names.
