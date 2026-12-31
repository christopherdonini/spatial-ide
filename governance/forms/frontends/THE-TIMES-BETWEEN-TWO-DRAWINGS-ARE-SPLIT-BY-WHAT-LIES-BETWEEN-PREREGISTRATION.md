# The times between two drawings of the map are split by what lies between them

A short form, by the custodian, drafted on 2026-12-28 and committed before any code on 2026-12-30, after the covering piece had merged into main at f338ddbca. The advisor lets it go to its one gate, the reviewer alone, with one addition to section 4 (ADV-2026-12-28-19 B), which is in. Node: `the-map-draws-slowly-while-it-moves-over-a-very-large-file-of-points`. It rests on ADV-2026-12-28-12 item 5 and on the architect's reading, `state/consults/2026-12-28-the-map-draws-slowly-over-a-very-large-file-of-points-architect-reading.md`, sections 0, 2 and 5.

```
Authority: ADV-2026-12-28-12 items 5 and 6.
Scope: frontends/shell/e2e/unplaced-rows-timing.mjs, and two new files beside it, gapKinds.mjs and gapKinds.test.mjs; at most 150 lines, added plus removed.
Change: question Q4 of the timing script also says, for each kind of gap between two drawings, how many there were, their share of the time and their p50, p95 and longest, and keeps the raw stamps; its opening line gets the reviewer's words.
Tests+mutation: four tests of the pure part, each with one mutation, in section 3.
Out-of-scope: ADR, security, wire, guarantee: none touched. No file of the app changes, and no figure already recorded is changed or taken again.
```

## 1. Why

A time of Q4 is the time from one drawing to the next, and a step ends only at rest. So a slow drawing and a wait for data give the same kind of number today. The script stamps what is needed to tell them apart and throws it away at the end of a step.

## 2. What changes

**The kinds.** A gap runs from one drawing to the next. A trace line belongs to the gap in which it was written, its later end included, so no line counts twice. The first kind that fits is taken:

| Kind | What the gap holds |
|---|---|
| fit | it lies in a step `fit` or `zoom-to-layer`, where every held point is rebuilt |
| arrival | at least one line `batch` or `tile-ingest` |
| move | at least one line `view-state`, and no other line |
| other | any other line |
| silent | no line at all |

**What is printed,** after the figures of today, which stay as they are:
- one line for each kind: count, share of the summed time, p50, p95, longest;
- the same for the part of each gap that a `[stall-obs]` span covers, which is the time spent building the layers;
- the largest layer count of the run, from the line `layers`, and whether it reached 255 (item 6 of the ruling);
- how many steps hit the instrument's ceiling for stamps, if any did.

**What is kept.** The recorder also takes the lines that begin `[stall-obs]`. With `--out`, one JSON file holds for each step its drawings, its lines with their times, and the spans, so that another split needs no new run. It holds no path and no row of the file.

**The opening line of Q4** becomes, in the reviewer's words as they stand in `frontends/shell/RESULTS.md`: Q4's frame times were not taken at rest: the view moves and is filled while they are taken, and on BA the statement is also asked again after each plan. They stand as a worst case.

**Where the split lives.** `gapKinds.mjs` is pure: stamps and lines in, kinds and figures out. It starts no app and reads no clock.

## 3. Tests, each with the mutation that turns it red

| Test in gapKinds.test.mjs | Mutation |
|---|---|
| a gap that holds a view line alone is a move | the kind `move` is given to a gap with no line |
| a gap with a batch line is an arrival, also beside view lines | `move` is asked before `arrival` |
| a line at the later end of a gap counts in that gap and not in the next | the comparison at the end is made strict |
| the shares of all kinds add up to the whole time | the silent gaps are left out of the sum |

They run by hand with node, as the other test files of that folder do, and need no app. The script itself is checked by `--short` on the file S and on P, once each, on a measure build of main after the covering merge: the cell ends, and the counts of the kinds add up to the count of frames printed today. No figure of a short run is a result.

## 4. The run that follows, by its own order

One timed run on P and one on BA with the measure build of that main, 20 counted trials each, at a quiet reading taken outside the hold, with nothing else timed and no session of the added agent beside it. Its report gives the figures and names no cause. It says beside the figures how many gaps of each kind the two files gave, so that a kind with very few gaps is not read as a figure (ADV-2026-12-28-19 B). The repeat with a wide outline comes only on the advisor's word.

**What the answers would mean,** written before the run, from the architect's section 5:
- move gaps at about a quarter of a second on P: the drawing itself is slow;
- move gaps at about one display interval on P: the drawing is not the cause, and the time lies in arrivals and waits;
- in between: neither is said, and the advisor reads the split.

## 5. Stops

- The script needs a change in a file of the app: stop, to the advisor.
- The counts of the kinds do not add up to the count of frames: stop, no run.
- More than 150 lines: the single gate closes, by `governance/AUTONOMY.md` section 21c.

**Postures:** nothing changes in what the app exposes, in how the data plane admits a consumer, or in what the page may call.

## Amendment 1, 2026-12-30: the kind `move` lets a plan's lines through

Made after the result of the two short runs and after the gate's FAIL (state/consults/gates/2026-12-30-the-times-between-two-drawings-are-split-gate-reviewer.md). No timed run of section 4 had been made. Ruled by ADV-2026-12-30-13 and ADV-2026-12-30-17.

1. **The table of section 2, row `move`,** reads: at least one line `view-state`, and no line `layers`; a plan's lines may lie in it. A plan runs 120 ms after the last view line, so the row as first written took out of `move` every gap in which a plan ran; in the first short run on P no gap over 120 ms was left in it.
2. **A fifth test:** a gap with `view-state` and a plan's lines is a move, and one with `view-state` and `layers` is other. Its two mutations: the condition as first written, and `other` given as `move`.
3. **One more printed line:** how many of the move gaps also hold a plan's line.
4. **The covered part** of section 2 is the time spent in the canvas's own `render()`; deck builds the attributes afterwards, outside it.
5. **The equality of the counts** cannot fail as the script is written. It is no proof that the split is right, and nobody cites it as one.
6. **The kept file** also holds the lines `[stall-obs] metrics`, which carry deck's own time for the attributes.
7. **Section 4, before any run:** beside the figures over all gaps, the run's report gives the median of the move gaps of the drags without the first three gaps of each drag, from the kept file; the number three comes from the counts of the short runs. In 9 of the 10 drags of the first short run on P the first three gaps were at or under 120 ms. The card's work for one drawing may show in a later gap; that would explain it and is not shown. Where the two medians fall under different answers of section 4, neither is said, and the advisor reads the split. The run's report also names what this split cannot tell, in the words of answer 10 of the reviewer's second read (state/consults/gates/2026-12-30-the-times-between-two-drawings-are-split-second-read-reviewer.md).
