*The worker's report on part two, filed by the custodian as it came. No figure of a short trial is a result.*

P-B TIMING SCRIPT, PART TWO: done; trials ended 5 of 5; at their limit 2; first connection failed 0; refusals 0; panic lines 0, others 0; commit 5448f47b039726bc2f545e1bff4ae296d1d19b54; published yes; floors held yes; window lost no

**Dry check.** Changed as ordered; 86 of 86. The failed run's log is kept as `w/dry-second.log`.

**Sentences at rest, in full**
- A: "Showing all features in view. 1847254 features loaded, including any outside the view."
- B: "Showing all features in view. 1886533 features loaded, including any outside the view."
- C: "Showing 2000000 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling is paused until the next pan or zoom."

Every run exited 0 and copied its own session log to `out-<run>\`. "Place" below means "centre 2640940 / 1288254, zoom -4.4697, 0.0px from it".

| Run | Trials printed | Counted | Made again and why | Place | Sentences |
|---|---|---|---|---|---|
| Q2b base | warm-up + 2 | 2 | 0 | every trial | warm-up A; trials 1, 2 B |
| Q2b head | warm-up + 2 | 2 | 0 | every trial | all B |
| Q3 head, statement running | warm-up + 3 | 0 | 3, each "gave way: null"; ended at limit | every trial | not printed |
| Q3 head, no statement | warm-up + 2 | 2 | 0 | every trial | not printed |
| Q5 head | warm-up + 3 | 0 | 3, each "gave-way line before: false; tile queries before: 3; tiles ended before: 0"; ended at limit | every trial | not printed |
| Q2 head | warm-up + 2 | 2 | 0 | no place | all C |

In Q2b, "statement asked after the time started" printed false at the base and true at the head.

**What the trials showed that the dry checks could not**
- The drag and three wheels reach the place by real input in every trial.
- The statement gave way in none of the changes: no session log copy holds a gave-way line. This is not a rate. `move` also makes two more round trips before the wheel than probe 3 did (reading the canvas box, clearing the input time). I did not measure whether that matters.
- Q5: each Apply dropped three tiles while their tickets were minted (`tile-stream-mint-abandoned`, 12 lines in 4 trials), which is Z21's case. The next open still came to rest each time.
- Q5: the view planned after the Apply has the same box as at the open, not the view after the change (8 identical `candidate-first-look-view-planned` lines, 4 opens and 4 Applies). The log holds one statement end per trial, none after the Apply. I have not read the cause in the code.
- Q3 and Q5 print no sentence, so I could not watch for the budget sentence at the place there. Q2b's sentences at the place were all complete ones.

No fault of the script came up; nothing was corrected and no cell was run twice.

**Commit.** 5448f47b0 on `cut/covering-unplaced-rows`, one file. Besides the trailer you named it carries the `Claude-Session` line, as this session's attribution rule asks and the branch's earlier commits do; `-s` added the sign-off.

**Commands**
- Keeping the log, state reads: 0
- `node w/outdated.mjs`: 0; `node w/dry.mjs`: 0
- `bash -n w/trials.sh`: 0
- In the order: `machinehash.sh` 0; hold 0 (22:18:26Z); `floor.sh` 0; `appfree.sh` 0 before each run; the five runs 0 each; `trials.sh` 0; release 0 (22:33:38Z)
- After the release, `floor.sh` 0 and `appfree.sh` 0
- `git fetch`: 0; main at 01bcc3944, its form's sha256 equals `in/form.md`
- `node --check`: 0; `verify-cites`: 0, PASS
- `git add` and `git commit`: 0
- `git push`, a call of its own: 0

Run logs, `order.log` and the log copies are in D:\wt-data\pb-timing-1227\runs; the runner is D:\wt-data\pb-timing-1227\w\trials.sh. Nothing of mine runs.

No call was refused.
