# The times between two drawings: the correction after the gate's FAIL, for the advisor's ruling

By the custodian, 2026-12-30. A draft: nothing here is ruled or built. It rests on the reviewer's report, `state/consults/gates/2026-12-30-the-times-between-two-drawings-are-split-gate-reviewer.md`. Pull request 524 stays a draft, and no run of the form's section 4 starts before this is settled.

## What is wrong

The script does what the form's table says, and the table is wrong. 120 ms after the last movement the app plans anew, and that plan writes lines of its own. A drawing of a moving map that takes longer than that has the plan's lines in its gap, so the table calls it `other`. The kind `move` can then hold only the gaps under about 120 ms. Section 4 asks whether the move gaps on P are long: with this table the answer would be no in every case, and the drawing would be cleared wrongly.

The error is mine: I wrote the table and did not ask when a plan runs. The worker built it as written. The two short runs showed it, by counts alone: on P, 51 of 100 moving gaps were counted as `other`, and 50 of them were over 120 ms.

## What I propose

The reviewer's correction, whole, as an amendment to the form, then one more read by the same gate, since its finding is one of correctness.

**The amendment's text,** to be appended to the form:

```
## Amendment 1, 2026-12-30: the kind `move` lets a plan's lines through

Made after the result of the two short runs and after the gate's FAIL (state/consults/gates/2026-12-30-the-times-between-two-drawings-are-split-gate-reviewer.md). No timed run of section 4 had been made.

1. **The table of section 2, row `move`,** reads: at least one line `view-state`, and no line `layers`; a plan's lines may lie in it. A plan runs 120 ms after the last view line, so the row as first written took every slow drawing of a moving map out of `move`.
2. **A fifth test:** a gap with `view-state` and a plan's lines is a move, and one with `view-state` and `layers` is other. Its two mutations: the condition as first written, and `other` given as `move`.
3. **One more printed line:** how many of the move gaps also hold a plan's line.
4. **The covered part** of section 2 is the time spent in the canvas's own `render()`; deck builds the attributes afterwards, outside it.
5. **The equality of the counts** cannot fail as the script is written. It is no proof that the split is right, and nobody cites it as one.
6. **The kept file** also holds the lines `[stall-obs] metrics`, which carry deck's own time for the attributes.
7. **Section 4, before any run:** beside the figures over all gaps, the run's report gives the median of the move gaps of the drags without the first three gaps of each drag, from the kept file. The card's work for one drawing can show in a later gap, so the first gaps of a drag come out short. Where the two medians fall under different answers of section 4, neither is said, and the advisor reads the split.
```

**In the script,** the reviewer's words at three places: the largest layer count says "warm-up included"; the covered lines say "(share of the whole time)"; the head comment says that Q4 also writes `q4-gaps.json` into the folder of `--out`.

**The size.** 122 of 150 lines today; by my estimate under 145 after it. Over 150 the single gate closes and it comes back to you.

**What is run again.** The five tests with their mutations. The two kept files of the short runs are split again with the corrected part, which needs no app. One short run on P, since the script's own printing changes.

## Three questions

1. **The amendment:** as it stands, or with other words?
2. **Item 6,** the metrics lines: I propose to keep them. The architect's third possible cause is the time for attributes, and without the lines a question on it needs a new timed run.
3. **Item 7,** the second median: it is written before any timed run. May it stand, or do you want section 4's answers left as they are?
