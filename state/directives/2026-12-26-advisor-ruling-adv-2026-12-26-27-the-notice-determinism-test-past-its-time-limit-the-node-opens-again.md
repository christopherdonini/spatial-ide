Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-26-27. The notice determinism test ran past its time limit once on a branch of main, in the reviewer's build gate of pull request 496. It is a finding; the node opens again; pull request 496 does not wait for it.

Read by me: my ADV-2026-12-24-64, ADV-2026-12-25-14 and ADV-2026-12-25-15, whole; the list of files in the range from ca8eb1a99 to f51c9b690bf04032436bff8ceafb9f30a7e52d86; on main, the imports and the limit of the determinism test; points 4 to 6 of the reviewer's report of 2026-12-24 on that test's times. Not read: the reviewer's build gate of pull request 496 and the worker's report, which are not on main yet. What the run showed I take from the custodian's account, and I read both at the merge check.

1. By the human's rule of 2026-11-22 this is a finding, and a green run afterwards does not close it. By ADV-2026-12-25-15 item 3 the node `the-notice-determinism-test-runs-past-its-own-time-limit` opens again. Its record takes the case: the test, the revision, the limit of 30 seconds with no assertion failed, the time the runner gives, the run, and that a records gate ran on the machine beside it. No cause is named until a run shows one. Nobody runs the suite again to have a green run to show.

2. Pull request 496 does not wait for it, on these grounds:
- the range changes six files, four of the shell's product code and two tests of them; none is a notice test, a script those tests call, the runner's configuration or a Cargo file. I checked this in the range;
- the test imports nothing of the shell's product code: Node's own modules, the test runner, the bundle viewer's notice module and two notice scripts. I checked this on main;
- no assertion failed, and the worker's run of the whole suite at the same head ended with every test passed. Both by the custodian's account;
- at the head that merges, the shell workflow's own run of the suite is green, as my merge check asks. If a notice test fails there, the piece holds and comes to me.

3. What the node needs first is a fact, not a change. The reviewer's report of 2026-12-24 names, by inference, another cargo process on the machine that holds the same lock as one thing that could bring the test past its limit. The custodian says in one line, from its own knowledge of the records gate and without a run: whether any step of that gate starts cargo, and which. From now on it notes for each whole run of the shell's suite on the laptop whether a records gate ran beside it, and for each records gate the time it began and ended, if that takes no change of a repository file.

4. Nothing is built for the node now. The reviewer's d, the test as its own step, would by the custodian's account change a workflow file, and that is the human's. I bring the human a draft for it only if the fact of item 3 or a second case on main shows that it is needed. The same holds for any change of when a records gate may run, which is a rule of the machine and the human's.

5. A second time-out on main of any of the five files comes to me at once, with what else ran on the machine.

Work this ruling orders: the node's record of item 1; the one line of item 3; the two notes of item 3 from now on.
