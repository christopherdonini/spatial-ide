# The short run on BA, and one sentence of the results file: one question before the timed run

Custodian, 2026-12-30. For the advisor, by ADV-2026-12-30-17 item 2.

**The short run ended well** and its counts fit the table: 100 gaps in 22 steps, 7 arrival and 93 move, none silent and none other. The tester's report: `state/consults/gates/2026-12-30-the-times-between-two-drawings-the-short-run-on-ba-tester-report.md`.

**What it shows beside the table.** In all 22 steps batches still arrived after the last drawing: 880 of the 902 batches of the run, and none of them was followed by a drawing within its step. I counted this from the kept file. Every one of the 902 batches belongs to the statement for the unplaced rows, and each brought no new row: `rowsAdmitted` is 0 in all 902 lines.

**Why, by the code.** `shouldScheduleTileRender` in `frontends/shell/src/canvas/WorkingCanvas.tsx` asks for a drawing only when a batch brought a row the map did not hold, or when a tile was let go. Its comment says the same. So a batch of rows that the map holds already gives no drawing.

**The sentence it meets.** `frontends/shell/RESULTS.md`, under the figures of the covering piece, holds since ADV-2026-12-28-12: a batch that arrives after the view has stopped gives one drawing each, so that waits for data are inside these times. For BA that is not so: its waits for data after the last drawing are in none of its frame times. On P it is so in part: in the two short runs of today 118 of 161 and 118 of 160 batches brought rows, the others did not. On S 119 of 259 did.

**What it does not change.** No figure in the file is wrong. The split's kinds and its table stand: an arrival gap is one in which a batch was written, whether or not the batch asked for the drawing that ends it.

**Two questions.**
1. May the timed run on P and on BA go ahead as the form has it? I see nothing in the way. The report would then say for BA, beside answer 10, that almost all its batches arrive after the last drawing of a step and give none.
2. The words of the filed sentence are yours. I propose, in a light batch:

OLD
```
After the view has stopped, each arriving batch gives one drawing, so waits for data are inside
```
NEW
```
After the view has stopped, a batch that brings rows the map does not hold yet gives one drawing, so waits for such data are inside
```
with one sentence after "these times.": "On BA the batches brought no such rows in a short run of 2026-12-30, so its times hold no wait for them."

The same sentence was planned for the older sections of that file (ADV-2026-12-28-12 item 3); it would go there in the new words.
