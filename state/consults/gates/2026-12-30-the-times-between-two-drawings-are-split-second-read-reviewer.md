VERDICT: PASS WITH NOTES — the times between two drawings at 93fcbb83e, the reviewer's second read: findings closed 7 of 7; not closed none; mixes that differ 0; mutations red as named 6 of 6; kept files P move 94 other 30; untrue sentences 3; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: cut/the-times-between-two-drawings-are-split @ 93fcbb83eb731c673fcfcfa5c3ba939ec2ae760b.

**In short:** the code is right and the blocking finding is closed. Nothing blocks. Three sentences outside the code need other words: two in the amendment, before it is appended, and one in the pull request's text, before the merge. No line of the script has to change.

All counts are from short runs. They are counts, not results, and I claim no cause.

## Answers

**1. Bounds.** Numstat is 45/0, 36/0 and 43/8, so 132 of 150 lines and 3 of 3 files. Since my first read only those three files changed, in two commits: 7f8b24a5d (the red test) and 93fcbb83e.

**2. The amendment, clause by clause.**

| Item | True of the code at this head? |
|---|---|
| Head | Yes. The folder D:/wt-data/ft-build-1230 holds short runs only |
| 1, the row `move` | The row: yes. The second sentence says too much ("every slow drawing"): note 1 |
| 2, the fifth test | Yes, with both mutations |
| 3, the printed line | Yes. The four names are not only a plan's: answer 4 |
| 4, the covered part | Yes. The span lies inside `render()`; deck builds the attributes in `updateLayers`, later |
| 5, the equality | Yes. It cannot fail |
| 6, the metrics lines | Yes. `updateAttributesTime` is in each line |
| 7, the median without the first three gaps | The order is sound. One sentence states a cause as a fact: note 2 |

**Does the number three follow from the counts?** Yes, as the smallest number that fits.
- In the first short run on P, 9 of 10 drags begin with at least three gaps at or under 120 ms. In the second it is again 9 of 10.
- In 6 of 10 drags of the first run, and 5 of 10 of the second, the fourth gap is short too. So taking out three does not take out all the short first gaps.
- One drag in each run does not fit the pattern.

**3. `kindOf` against the amended table.** 6144 mixes, the same as in my first read, and 0 differ.

Besides orders B and C, a slow drawing of a moving map still leaves `move` when the gap holds both `view-state` and `layers`. By the code that happens in two more ways:
- the recentring at the end of a drag (`maybeRecenter`, then `render()`);
- a plan that lets tiles go (`anyEvicted`, then `render()`).

Both count as `other`, and rightly so, because new layers are built. In the three kept files no `other` gap holds a view line.

**4. The new count.** The four names cover every completed plan, because each one ends in `emitResidencyStatus`. A plan can write a fifth line, `covering-truncated`, but never without that status line before it.

They are not only a plan's:
- `tile-view-budget` is written by a plan alone.
- `candidate-residency-status` is also written when the last tracked tile ends.
- `viewport_query` is also written when a queued tile starts.
- `stream-issued` is written when a ticket's reply comes back, which can be in a later gap than the plan's.

So the count can be too high. In the kept files it is not: all 51 of P's first run and all 51 of its second hold `tile-view-budget`. On BA that need not be so. The run's report should say it; no change of the script is needed.

**5. The kept metrics lines.** The second P file holds 73, all whole in the shape that `emitMetricsLine` writes, in 22 of 22 steps.
- By their own time, none lies after the next step's first drawing and none before the last step's last drawing.
- The file has no backslash, drive letter, "parquet" or "sample".
- One caution for a reader: deck writes the line every 60 animation frames, for the frames before it. A step's first metrics line can therefore include frames of the step before.

**6. The tests.** One plain run of mine: 5 pass, 0 fail. I made all six mutations myself:

| Mutation of `gapKinds.mjs` | Red |
|---|---|
| 1. `events.includes("view-state") && ` removed | "view line alone"; also "later end" |
| 2. the `arrival` line moved below the `move` line | "batch line is an arrival" |
| 3. `l.at <= end` to `l.at < end` | "later end" |
| 4. total over `gaps.filter((g) => g.kind !== "silent")` | "shares add up" |
| 5. the condition as first written | the fifth |
| 6. `"other" : "silent"` to `"move" : "silent"` | the fifth |

The fifth test was red before the change, by the log `test-red.txt`, which I reuse.

Three more mutations of mine turned no test red (5 pass each):
- the `fit` line deleted;
- `"tile-ingest"` taken out of `ARRIVAL`;
- `plan` turned round to `!events.some`.

So no test holds the boundary of `fit`, `tile-ingest` alone, or the new count. My mixes and my own split show the first two right at this head, and my own count agrees for the third.

**7. The kept files split again,** by a walk of my own that does not use the module's assignment. The module gives the same counts.

| | fit | arrival | move | other | silent | move with a plan's line |
|---|---|---|---|---|---|---|
| S | 52 | 46 | 100 | 13 | 0 | 0 |
| P, first | 0 | 77 | 94 | 30 | 0 | 51 |
| P, second | 0 | 80 | 93 | 24 | 0 | 51 |

**8. The words.**
- The three places in the script stand in my words: the covered title, the layer count's line, and the head comment on `q4-gaps.json`.
- The pull request's text says what was wrong with the table and that no timed run was made with it. Both are there, in one sentence.
- One other sentence of that text is not supported: note 3. "That read is not in yet" is true until this report is filed.

**9. My findings.**
1. The kind `move`: closed. P's slow moving gaps are now in it (43 to 94).
2. No test for `other`: closed by the fifth test. What is still untested stands in answer 6.
3. The equality is no proof: closed by the amendment's item 5.
4. The covered part: closed by the amendment's item 4, once it is appended.
5. The layer count's line: closed.
6. The covered share: closed.
7. The head comment: closed.

**10. The run of section 4.** These words are for the run's report:

"The split can now tell a gap in which the map was moved from a gap that ended with arriving data, on P and on BA. If the move gaps are long, the wait was not for data. The split cannot tell these things:
- whether a long move gap is slow drawing or an input event that came late;
- how much of an arrival gap is waiting and how much is drawing;
- which gap the graphics card's work for a drawing falls into, so single gaps say less than the median over a drag;
- what the rebuild at a fit costs on a file where that step has one drawing, because a first drawing has no gap;
- whether long drawing comes from the size of the points or from their number.

Some gaps counted as other are the drawing of a batch that arrived in the gap before. The count of move gaps with a plan's line can include a line from a tile's end or from a ticket's reply."

Two practical points for that run:
- BA has not been run with this script in short form. The form asked only for S and P.
- P and BA need two `--out` folders, because the kept file always has the same name.

**11. Posture.**
- Posture (a): changes nothing. The app exposes nothing new.
- Posture (b): changes nothing. No consumer is admitted differently.
- Posture (c): changes nothing. The page may call what it could call before.

## Notes, all Documentation, none blocking

**1. Amendment, item 1, before it is appended.**
- From: "so the row as first written took every slow drawing of a moving map out of `move`."
- To: "so the row as first written took out of `move` every gap in which a plan ran; in the first short run on P no gap over 120 ms was left in it."
- Check: every completed plan writes a line that the old condition refused, and the first file had 0 `move` gaps over 120 ms. "Every slow drawing" is too wide, because a slow drawing in a gap without a plan stayed in `move`.

**2. Amendment, item 7, before it is appended.**
- From: "The card's work for one drawing can show in a later gap, so the first gaps of a drag come out short."
- To: "In 9 of the 10 drags of the first short run on P the first three gaps were at or under 120 ms. The card's work for one drawing may show in a later gap; that would explain it and is not shown."
- Check: the count is in answer 2. The explanation is my own inference from the first report, and nothing has measured it.

**3. The pull request's text, before the merge.**
- From: "On a very large file of points the map draws slowly while it moves."
- To: "On a very large file of points the times from one drawing of the map to the next were long in an earlier measurement, in which the map was moved and then left to fill; how much of that is drawing is not known."
- Check: ADV-2026-12-28-12, items 1 and 2, say this. The sentence as it stands answers the question that this script is made to ask.

None of the three is the human's wording. Notes 1 and 2 change an amendment that the advisor ruled, so they go to the advisor.

## To the advisor, in one place
- Notes 1 and 2, the amendment's words, before it is appended.
- Whether the run's report takes answer 10 from here in place of my first report's. This one fits the corrected script.
- For knowledge: the tests do not hold `fit`, `tile-ingest` alone, or the new count.

## Files read
- **Whole:** `read-order.md` (size and hash as named), `ruling.md`, `amendment-1.md`, `worker-report-2.md`, `pr-body.md`, the diff since 68bc50e94.
- **In part:** the logs in `c2/logs`; `candidateArmSession.ts`, `tileViewportStreamManager.ts` and `WorkingCanvas.tsx`.
- **By script only:** the three `q4-gaps.json`.
- **Not opened:** the session logs, and `c2/logs/short-P.txt` beyond a skim of its folder.
- **My scripts:** `read2.mjs` and `mut.sh` in D:/wt-data/ft-build-1230/c2/read.

**Final status of the checkout:** head 93fcbb83e, `git status --porcelain` empty at 2026-12-30 17:08:17Z. Nothing of mine is running.

REPORT PATH: state/consults/gates/2026-12-30-the-times-between-two-drawings-are-split-second-read-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
