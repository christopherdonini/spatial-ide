VERDICT: FAIL: P-B AMENDMENT 7, FORM GATE, REVIEWER; blocks 5 of 5 once, resulting bytes equal; clauses of the rulings missing 3, beyond them 3; facts that say too much 3; other sentences of the form now untrue 4; cells the script can run as written 3 of 5; ways to count an empty trial left open 3; points 9, blocking 4

Amendment 68bc4ffd…, code f646f76c. All four blocks are Evidence and words alone, none the human's wording. With the words below applied no re-gate is needed; the byte count, the sha256 and form-after.md must be made anew.

**1. Blocks.** D:/wt-data/pb-am7-1227/r/blocks.mjs printed: Z18 to Z22 each 1 in form-before and 1 in the running text; result 61411, 5a7d01295b7ec5ce500265959c7448c06be853105d27d37a9bc8830591e0caac; equal to the named true; equal to form-after.md true; exit 0.

**2. Rulings.**
Missing:
- -67 item 4: a trial that did not count says nothing of Q5's own case (P2).
- -67 item 5: three things reach the advisor at once, counted or not. Z21 sends only a third failed connection (P3).
- -58 item 6: the gates must have passed it; the amendment says read (P5).

Beyond:
- **The tolerance: sound.** All five visits of probe 3 stood on the same centre. A lost drag step is about 440 px at the place, one pixel of drag about 7. Compare the zoom to four decimals.
- **Made again within the same limit: sound,** but Q2b's end at that limit is said nowhere (P2).
- **The suites are not run again:** none of the four rulings carries it. Sound: only package.json and the script itself name the script.

**3. Evidence.** The rest agrees with the reports. Too much:
- "P has ten million rows": in none of the papers (P7).
- "the trial never came to rest": it was the short mode's 90 seconds (P7).
- "the tiles of the open cover it": probe 2 says it did not read which tiles were resident. It follows from `isFillComplete`, so it is a reading, not a finding. No change needed.

Too little: "For S it is still to be read". Probe 2 read the complete sentence on S at the head in each short trial (P6).

**4. Rest of the form.** Now untrue, or saying something else:
- §5 P2, for P: declared and left, rightly.
- §6 "20 trials a cell", and §5's gap "The cell of twenty trials in Q5": either may be fewer. Z22 covers both.
- §9 "with no stop met": a cell ended at its limit would satisfy it empty (P2).

"More than 20 made again" stands in no second place of the form. The script's `cell` still prints the old end ("this goes to the advisor").

**5. The script.** By cell, as the blocks are written:
- **Q2 at the open on P: yes.** `rest` needs the stalled branch. It must also refuse a null sentence.
- **Q2b: no (P1).** `--q` takes numbers only. New: the drag, the wheels, the place check, the start at the last wheel.
- **Q3, both kinds: yes.** `input` must be cleared before the outward wheel, since the way to the place already sets it. `until` polls every 100 ms; the probe polled every 10 ms and still saw one giving way in three, so poll at 10.
- **Q5 on P: no (P4).** `page.fill` must also move before the drag, or the statement ends during it.

For all of them:
- **A failed first look** is readable from the `candidate-untiled-terminal` call (`TransportFailed`, "connection error"). `rest` must watch for it, or a head trial waits out the bound and ends the cell. A warm-up occurrence counts too.
- **The log copy** needs the real LOCALAPPDATA saved before the script replaces it. The header's "Nothing under the profile is read" then changes. There is one log per launch, none per trial.
- **Centre and zoom** are readable from the last `view-state` line (target plus origin).

**Cannot be read:** a tile being minted, or one taken from the queue before its first batch. `countTileStreamIssuedOnce` counts such a tile only at its first batch or its end, so 0 in flight and 0 queued can stand while tiles run.

**Stalled against not started:** "Filling is paused" is sent only where `fillActivity` reads stalled. A fill not yet started has no sentence. The sentence is stale only for the 120 ms wait after a camera change, which the quiet time covers.

**Q2b at the base** compares the tiles alone; the head adds the statement. The input is the same and the difference is what the user waits, so it is fair. One bias: probe 3 had two refused tiles at the base and none at the head. Refusals lengthen the base and hide the statement's cost, so they must be printed (in P1).

**6. What could pass wrongly.**
- **Rest too early: open** at the base in Q2b (P1).
- **Place not reached:** stopped by Z21's last sentence.
- **Failed first connection:** stopped by Z21's third bullet. Without it a base trial would rest at once on the failure sentence and count.
- **Statement ended before the change:** stopped by the log-line clauses of Q3 and Q5.
- **A cell ended at its limit read as "stop not met": open** (P2, P3).
- **A later connection that fails (a tile's, or the statement's) in Q2 on S: open.** The failure sentence is also a sentence at rest. The script prints it, so a reader can see it (P9).

**7. Stops.** Q2b's can be met. Those of Q3 and Q5 can be met in a full cell; in a cell ended at its limit nothing says so until P2 and P3 are in.

**8. Class.** Class 9 is right, in the form Amendment 6 used: the words `scope addition` and the ruling stand in the heading, the path in the next sentence. Class 9 also asks for tests, mutations and what stays unchanged (P8).

## Points

**P1, blocking.** Z18, row Q2b. The place asks for four or more tiles and three run at once. The fourth is uncounted until its first batch. In the head's log copy the last tile at the place ended well over the script's 3000 ms after the one before it. By reading, a base trial can therefore rest with no sentence, and its last status change is the clearing just after the plan: a tiny value, counted. The complete sentence needs `trackedTileCount` 0 and, at the head, the statement answered.
OLD
```
| Q2b stable view at a place that fits | P | from the camera change to the place named below, to the complete sentence at rest; head against base |
```
NEW
```
| Q2b stable view at a place that fits | P | from the camera change to the place named below, to the complete sentence at rest; head against base. The script waits for that sentence: a quiet time with no sentence is not rest here. A trial counts only where that sentence stands at the rest and, at the head, the statement's counted end was logged after the trial left the opening view; one that does not is printed with its sentence and made again within the limit of Q3. Every refusal of a tile for want of a connection is printed, at both sides |
```

**P2, blocking.** Z22, last two sentences. A cell with few or no counted trials would meet §9's "with no stop met". Ground: -67 item 4.
OLD
```
and no claim on a time is made for it. This holds for Q5 on P too.
```
NEW
```
no claim on a time is made for it, and neither the results file nor §9 says of it that its stop was not met. A trial that did not count says nothing of the case its cell asks about. This holds for Q2b and for Q5 on P too.
```

**P3, blocking.** Z21, third bullet. Ground: -67 item 5; "the run's own copy" is -65 item 5.
OLD
```
with what its own copy of the session log shows, and one new trial takes its place. A third occurrence in one cell stops that cell, and it goes to the advisor.
```
NEW
```
with what the run's own copy of the session log shows, and one new trial takes its place. Each occurrence goes to the advisor at once, and a third in one cell stops that cell. Two more things go there at once, also from a cell that ended at its limit: a first look refused for want of a connection, in a trial that counts or not, and a counted reading over its cell's stop.
```

**P4, blocking.** Z21, "Rest". The script's own comment in `applyAfterPlan` says the in-flight reading was seen to stay at 3 after an Apply. `clearAll` drops tiles being minted without a report, and `disableResidencyInstrument` does nothing in a measure build, so the reading cannot be reset. Q5 on P now needs a rest at each open, so its second trial would never reach "nothing in flight".
OLD
```
but not where the queue is stalled: it is not asked there (§5's gaps).
```
NEW
```
but not where the queue is stalled: it is not asked there (§5's gaps). In Q5 an Apply can leave the reading of streams in flight above zero for as long as the app runs. There the rest after the Apply is read without it, and at the next open "nothing in flight" means that it is back at the value it had at the end of the trial before.
```

**P5, before filing.** Last-but-two bullet, -58 item 6. In Z21, "one drag northwards" can be read as the pointer going north, which moves the view south; no filed paper gives the input.
OLD
```
and none runs before the form's gates have read it.
```
NEW
```
and none runs before it has passed the form's gates.
```
OLD
```
one drag northwards and three wheel events inwards.
```
NEW
```
one drag of the pointer from (600, 76) to (600, 716) in ten steps, which moves the view northwards, then three wheel events of 300 inwards at (600, 396), with no wait between them.
```

**P6, before filing.** Second bullet.
OLD
```
For S it is still to be read.
```
NEW
```
For S the short trials at the head showed the complete sentence; whether it comes later than before is still to be read.
```

**P7, before filing.** First bullet, and the bullet on the first connection.
OLD
```
P has ten million rows and the render budget is two million vertices, so at the view the app opens P in the budget is full and ten tiles stay queued
```
NEW
```
The render budget is two million vertices. At the view the app opens P in it is full, and ten tiles stay queued
```
OLD
```
and the trial never came to rest.
```
NEW
```
and the trial did not come to rest in the 90 seconds of the short mode.
```

**P8, before filing.** Last bullet; class 9 and §7. Amendment 4 already records the tests' ceiling as passed, class 8.
OLD
```
- **No string** is added or changed.
```
NEW
```
- **No string** is added or changed. §2, §4, §7, §8 and §9 stand. The timing script has no test and no mutation of its own; its added lines go to §7's count of tests, whose overrun the closing amendment records as class 8.
```

**P9, does not block; for the advisor,** since -58 keeps Q2 as registered. Z21 could gain this sentence: "A trial of Q2 at whose rest another sentence stands than the complete one on S, or the budget one on P, is printed with it and does not count."

**Read.** Whole: all papers in D:/wt-data/pb-am7-1227 (form-before.md by script), unplaced-rows-timing.mjs, residencyStatus.ts, place3.mjs, rests-base.log, rests-head.log, running-head.log. In part: candidateArmSession.ts, tileViewportStreamManager.ts, residencyInstrument.ts, renderTrace.ts, App.tsx, lib.mjs, docs/PREREGISTRATION-TEMPLATE.md, the two rests session log copies, and the committed form's amendment headings and size lines. One command's output was too long; I cut and reran it and did not open the saved copy. Nothing was built, run or changed outside `r`.

REPORT PATH: state/consults/gates/2026-12-27-covering-piece-p-b-amendment-7-form-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged. It read the first draft of the amendment.*
