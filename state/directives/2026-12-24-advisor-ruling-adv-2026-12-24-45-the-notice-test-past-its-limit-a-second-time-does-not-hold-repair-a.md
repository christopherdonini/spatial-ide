Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-24-45. The notice determinism test ran past its own time limit a second time, in the reviewer's build gate of repair A of the failed first load. The stop does not hold repair A. The node on that test is no longer left for after the tag: its first step runs now.

Read by me: the range of repair A from its base 2b025fd5f8099ee463084bbc71ff5d0cdb8eaa27 to 35a09b3110089b863a1b62aa9050584bac3eec9f, by its list of files and its one line in the shell's package file; the imports of the test; which test files of the shell call the same two scripts. Not read: the reviewer's build gate and its log, not yet on main. I rule from the custodian's account of them; the form sends this stop to the advisor.

1. It is a second finding by the human's rule of 2026-11-22 and goes into the ledger under the node that stands, with the test, the revision, what failed (its own limit of 30 seconds, with no assertion failed), the run and what else ran on the machine in that window. No cause is named until a run shows one.

2. The stop does not hold repair A, on the grounds of ADV-2026-12-24-36 item 2, which I checked for this range: its fifteen files hold neither the test, nor the two scripts it calls, nor the notice builder, nor a Cargo file, and the one line in the package file names a new suite; no assertion failed; the worker's run of the same suite at the same head, made before the gate's, ended 0. The terms of item 3 of that ruling hold here too: the limit is not raised, nobody runs the suite again to have a green run to show, and the shell workflow's own run is green at the head that merges.

3. Repair A changes Rust test files, so its pull request also waits for the result of its macOS job, as item 3 of the human's approval of ADV-2026-12-22-16 has it.

4. The node. Twice in one day in a gate's run, and four times in October by the node's own record, is more than a note. Its first step is a measurement and runs as soon as an agent and a turn are free, without taking a place from a piece a user can see: the reviewer times the test alone, and then the shell's four test files under the notices folder together as the whole suite runs them, each inside a hold, and reports the times and the lines in which cargo waits for a lock. One lead, read by me and not shown by any run: four test files of that folder call the same two scripts, and the suite runs test files side by side. The report comes to me, and I rule the repair then. It is not a higher limit unless the measurement shows that the test alone, with nothing beside it, needs more than its limit.

5. Until the repair is on main, each further case comes to me in the same message as the gate it happened in, with the piece's list of files, and I rule on that piece's stop each time. The work on the piece that does not depend on the stop, its words and my fences, goes on meanwhile.

Work this ruling orders: the ledger's entry; the measurement of item 4 and its report; both build gates of repair A on main with the list of places.
