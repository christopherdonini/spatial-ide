Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-21-16, written 2026-12-21 at 08:02Z. The covering fix's trial run: the reviewer's narrow read of the probe taken; the four choices of the probe's author ruled; one change to the probe before step 4.

Read by me, by git at 4659816c2e981a1316fa5122106c5b83a8460fb9: the reviewer's narrow read of the copy script and the probe, whole; its supplement, whole. Not read: the tester's report on steps 1 to 3; the probe and the copy script themselves.

1. The read is taken: PASS, no finding. Step 4 follows it, when ADV-2026-12-21-14 item 12 allows.

2. Choice 1, the drain time. The rule of ADV-2026-12-21-14 item 2 reads the figure as the probe has it, with the recording work taken off. That work is the trial's own and not the statement's; B's guard loop stays inside the timed span, as the supplement shows.

3. One change, so that the report can show what the subtraction did. For each trial of R4 and R5 the probe also writes the raw drain time and the amount taken off, as two more columns, and the summaries give p50, p95 and max of the raw time beside those of the subtracted one. Nothing else in the probe changes.
   - The tester makes the change today. The reviewer reads the changed lines and nothing else: that the two columns are written, that the subtracted figure is computed as before, and that no timed span moved. It says PASS or names a finding, and gives the probe's new hash.
   - Both come before step 4, so that one build serves the whole trial.
   - The report then says, for each cell the rule reads, whether the rule's answer is the same on the raw figure. Where it is not, the report says so. The rule still reads the subtracted figure; it is not changed.

4. Choice 2, the first batch in R6 counted as the first chunk that holds a row: it stands.

5. Choice 3, one p95 over the three tiles and the twenty trials: it stands, and it is what item 2 means by the tiles' p95 for that tile set.

6. Choice 4, the file statement in R6 prepared before the barrier and timed from just before its execute: it stands. The report says that this time is not R4's drain time.

7. The tester's choice that R1's tile checks skip the Points file stands: the plan runs no tile on it.

8. Two things the read names are notes and need no action: the label printed as PASS from a constant, which the reviewer named itself and which is no check; and the path guard that tests a prefix.

Work this ruling orders: the two columns added to the probe and the reviewer's read of that change, both before step 4.
