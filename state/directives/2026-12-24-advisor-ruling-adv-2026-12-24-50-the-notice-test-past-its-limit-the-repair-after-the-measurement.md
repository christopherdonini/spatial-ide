Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-24-50. The notice determinism test past its time limit: the repair, after the measurement that ADV-2026-12-24-45 item 4 ordered.

Read by me, on main at befb7a3662a14b32715eb9d63912bad3e937c798: the reviewer's report of the measurement, whole. Not read: its logs and scripts, which are not on main.

1. The measurement is taken. Alone the test needs about five seconds, so the term I set for a higher limit is not met, and the limit of 30 seconds stays. Run with the other files of its folder it takes about twice as long, and cargo then says each time that it waits for the lock on its package cache. The report does not show that this alone explains either failure, and I do not say it does.

2. My lead in ADV-2026-12-24-45 was inexact: five files start cargo through the first script, and three of them call both scripts.

3. The repair is the reviewer's a and c together, as one tests piece on main: the amalgamation test file collects once for its file, and the notice test files run one after another. Bounds: no assertion changes; the determinism test keeps its two real collections; no check is taken away; a plain run of the whole suite still covers the test; no dependency, lockfile or workflow file changes. If c cannot be done inside these bounds, the piece stops and comes to me.

4. The piece has the form and the gates that the standing rules give a tests-only piece. Its reviewer runs the shell's whole suite three times at the piece's head, each in a hold, and reports the determinism test's time in each run.

5. Placement. A worker takes it when one is free. It takes no place from a product piece or from a twin, by the human's order of 2026-11-23. Nothing of it goes to `release/v0.2`.

6. The node stays open after the piece merges. I rule on closing it from the three times of item 4. Until then, and on `release/v0.2` always, each further time-out of this test is a finding under the node and comes to me, as ADV-2026-12-24-45 has it. A later failure after this piece points at the reviewer's d, the test as its own step, which is not ordered now.

Work this ruling orders: one tests piece on main (a and c of the reviewer's report) under the open node of the notice determinism test; the three whole-suite runs of item 4 in its build gate.
