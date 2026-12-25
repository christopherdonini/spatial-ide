Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-25-12. The fourth twin's branch may be cut now from the tip of `release/v0.2`, before the macOS job at that tip has a result.

Read by me: the custodian's message of 08:26Z; by my own commands at 08:28Z, that the merge commit 319db2a22f071ae56935af4712faaacaab6e36de and the head of pull request 490, 97de090b1b510fc33ca0d4a2dfa8236a9cea407e, have the same tree, 680db8a9e09c06de0c4e5bcb4258a1dffa970bdf; that in the Rust run 51753081127 at the merge commit the Windows and Ubuntu jobs passed with 12 steps each and the macOS job, in its second attempt, is queued with no step run; and, at my merge check, that the macOS job at the head of pull request 490 passed with 12 steps in run 51747411769.

1. Yes: the branch is cut from 319db2a22f071ae56935af4712faaacaab6e36de and the worker starts now. That the runs at the merge be read first was my own request in my message on that merge, and I change it here for this reason: the merge commit holds the same files as a head at which the macOS job has passed, so a run at the merge tests nothing that was not tested.

2. The macOS job at the merge commit is not called green until it has run. The third twin's node stays open until it has a result.

3. A macOS job at the merge commit that runs and fails stops the fourth twin's worker and comes to me at once.

4. If that job has had no machine for a whole day, the custodian tells me, and I tell the human.

5. The fourth twin's own merge check is not changed by this. I read the branch's runs at its tip again then and say plainly what the macOS job at that tip shows.

Work this ruling orders: the fourth twin's branch cut and its worker started; the custodian's line to me when the macOS job at the merge commit has a result.
