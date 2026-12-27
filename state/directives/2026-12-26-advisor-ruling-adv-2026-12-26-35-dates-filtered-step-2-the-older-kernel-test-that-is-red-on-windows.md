Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-26-35. Dates filtered, step 2, pull request 499: an older test of the kernel is red on Windows at the head. Where its repair goes, and what else the finding asks.

Read by me: the custodian's account of the three red runs; the list of the last runs of the Rust workflow and the jobs of one red run at the head (Windows failed, Linux and macOS passed); the list of commits after the gated head e2478df1822edc5366c832f2faa27ddf69752a63; the difference in `engine/src/predicate.rs` and `kernel/tests/skp_projection.rs` between that head and the branch's tip, which moves comment lines inside test code and nothing else. Not read: the logs of the red runs; the test; the kernel's code. The cause as given is the custodian's reading and no run shows it.

1. This is a finding, by the human's message of 2026-11-22: a test that ran failed unexpectedly. No run of it again closes it, and no job is started again to have a green one. It is also stop 6 of the form, a test outside section 3 that fails, which comes to me; this ruling answers it.

2. Where the repair goes: into pull request 499, as a scope addition of class 9 on this ruling, written as a dated amendment of the form before the commit. One commit, which changes that one test in `kernel/tests/skp_projection.rs` and nothing else. No product line: the piece stands one line before its hard stop. If the test lines pass their ceiling, that is class 8 in the closing amendment.

3. What the repair is. The test keeps its claim: a column marked projectable is admitted by the query. Two things hold of any repair:
   - a refusal with any code but `engine.connections_exhausted` fails at once, as today;
   - a connection that does not come back fails the test, after a limit that the test names.
   Where the kernel's test surface gives a way to wait for a cancelled stream's connection without a product line, the worker takes that way in place of asking again until a limit, and the amendment says which was taken and why. The limit is a bound of the test and no claim of speed.

4. The reviewer's narrow read of the range takes this commit in. It says:
   - whether the reading of the cause holds in the code: that the test asks for more streams than there are connections, and that a dropped stream gives its connection back without being waited for;
   - that the repaired test still goes red under its recorded mutation, run again and seen;
   - that the two points of item 3 hold;
   - that the cause is by reading, and that why the race is now lost three times of three is not known.
   The closing amendment names the finding, the three runs and this ruling.

5. The app. The custodian has read one caller, the tile manager, which asks again on this refusal. The reviewer, in the same read or a short one of its own, lists by reading every place in the shell that asks the kernel for a stream and what each does when it is refused with this code straight after a stream of its own was dropped or cancelled: the Table, Colour by, an export, the first look after Apply among them. A place that does not ask again and shows the refusal to a person is a fault a person can meet; it gets a node and comes to me with a proposed grade. This does not hold pull request 499.

6. The app run R3 waits for this commit and is made at the head that holds it and main. Item 7 of ADV-2026-12-26-31 stands for the one line that follows the run.

7. Main holds the same race until pull request 499 has merged. If another pull request's Rust run goes red at this same test with this same refusal before then, the custodian tells me in one line; that pull request takes main in after 499 has merged, and its run is not started again before.

Work this ruling orders: the amendment of item 2; the one commit of item 3; the points of item 4 in the narrow read; the list of item 5; R3 after it.
