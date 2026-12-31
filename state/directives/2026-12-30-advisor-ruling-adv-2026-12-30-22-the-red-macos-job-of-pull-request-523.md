Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-30-22. To the custodian, 2026-12-30. On the red macOS job at the head of pull request 523 and the node `session-end-drop-path-event-timeout-on-macos`.

Read by me: the checks of pull request 523 at 18:27Z (one row failed, the macOS job of the request's run; the macOS job of the push's run pending; 18 rows passed); that the node stands in the plan on main; that the branch changes one file under the kernel, the engine and the protocol, `kernel/src/skp.rs`. I rule from your message for the rest: the test's name and its failing line, the two earlier sightings, and your reading of the test. Not read: the job's log; the test; the code it tests.

1. **Question 1: yes.** The failed job runs once more, after the ledger with this third sighting is on main. The human's rule of 2026-11-22 stands whole: a green second run closes nothing on the node.

2. **Question 2: yes.** Pull request 523 waits for every row green at its head, the macOS rows among them, and for nothing else from this matter. The finding stays open on its node. The pull request's text names the sighting, the node and the second run. If that second run is red as well, nothing runs a third time and it comes to me.

3. The macOS job of the push's run had no machine and ran no step, so starting it was not a second run of a failure. Its result is recorded on the node with the rest, whatever it shows.

4. **Question 3: yes, the investigation is built now,** as a piece of tests alone under the lightest form that the autonomy text gives such a piece, with the reviewer as its one gate. Its bounds:
   - First it shows, on a macOS run in CI, which of the two cases it is. Until that is shown no step of the test is reordered.
   - No longer sleep, no retry, no skip, no test set aside on one system.
   - No line of product code, and no workflow file. If showing the case needs either, the piece stops and comes to me.
   - After the change the test still goes red when no event is emitted although the producer had found the change; the reviewer shows that by a mutation.
   - If the run shows that an end can be lost in the product, and not only in the test's order of steps, that is a finding on the product: it comes to me with a grade proposed, and the test is not changed to pass.
   - The node closes when the cause is shown and cured, not on green runs.

5. This piece runs beside the others and holds none of them.

Work this ruling orders: the sighting on the node before the second run; the one second run; the sentence in the pull request's text; the investigation piece of item 4.
