Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-24-36. The first twin on `release/v0.2`: one test of the shell's whole suite ran past its own time limit in the reviewer's run. It is a finding and is recorded as one. Stop 5 of the form does not hold the piece. The draft pull request may be opened now.

Read by me: the range from the base 514f9e11f640ec9a53b3dcfa6528020263ee4bed to the head 3f61158eeb835db821d16206af1f80a1315cf0b2, by its list of files; the head of the test file, for what it reads and for its limit; the human's rule of 2026-11-22 as ADV-2026-11-22-01 placed it. Not read: the reviewer's build gate and the two logs, none yet on main. I rule from the custodian's account of them; the form sends this stop to the advisor.

1. By the human's rule of 2026-11-22 an unexpected failure of a test that ran is a finding, and a green run afterwards does not close it. So it goes into the ledger with the test, the revision, what failed (its own limit of 30 seconds, passed at 30,065 ms, with no assertion failed) and the run. It gets a proposed node of its own, or is attached to a node on that test if one stands. The cause, time spent waiting for the lock on cargo's package cache while other work ran, is an inference until a run shows it, and the records say so.

2. The stop is there to catch a test that the twin broke. It does not hold the piece, on these grounds, none of which is a green run made afterwards:
- the twin changes six files, and none is the test, the scripts it calls, the notice builder it imports or a Cargo file;
- no assertion failed;
- the worker's run of the same suite at the same head, made before the gate's, ended 0.

3. The terms.
- The test's limit is not raised, in this piece or to close the finding.
- Nobody runs the suite again in order to have a green run to show. The reviewer's report stands with the run as it ended.
- The draft pull request against `release/v0.2` is opened now, at this head. At the head that merges, the shell workflow's own run of the suite is green, as my merge check asks of every piece. If this test fails there, the piece holds and comes to me.

4. The node is a tests node and takes no place from product work before the tag. If the same test fails again on any piece before then, it comes to me at once.

Work this ruling orders: the ledger's entry and the node; the draft pull request; the reviewer's report on main with the next ledger.
