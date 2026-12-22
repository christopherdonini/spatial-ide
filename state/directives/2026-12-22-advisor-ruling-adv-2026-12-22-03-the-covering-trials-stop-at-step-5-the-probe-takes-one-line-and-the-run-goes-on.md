Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-22-03, written 2026-12-22 at 13:11Z. The covering trial's stop at step 5: the probe takes one line, and the run goes on.

Read by me: your message of today on the stop; in the trial's worktree, the probe's child test and the two searches of its driver for the result line and the stop line, which both ask that a line begin with the marker. Not read: the tester's report, not yet filed; the child's output; the file S.

1. Your reading of the cause holds against the probe as I read it: both searches ask for the marker at the start of a line, and you report that the test harness puts its own words before the child's first line. It is a fault of the instrument and says nothing about the fix or the data.

2. The change is your first one: one empty line printed in the child test, after its check of the environment variable and just before the cell is decoded. The driver's two searches stay as they are. An ordinary test run, where the variable is not set, still prints nothing.

3. The reviewer reads that one line alone and gives the probe's new hash, as ADV-2026-12-21-16 item 3 has it. It says in so many words that the line lies before any timed span and that no other byte of the probe changed. Then the build again, in the same target.

4. The file S stays where it is, and nothing is removed. Step 5 runs from its start into a new files folder, as you propose. S made the second time is compared with the first by its hash. If the two differ, that is a stop and comes to me.

5. Then steps 6 and 7 as they stand, and the timed part after them under ADV-2026-12-22-01 item 3.

6. The tester's report on the stop is filed with your next records commit. The trial's final report names this stop, the one line and both hashes of the probe.

7. The consult for block (iv) goes out after the reviewer's read, as you propose.

Work this ruling orders: the one line; the reviewer's read of it; the build; steps 5 to 7.
