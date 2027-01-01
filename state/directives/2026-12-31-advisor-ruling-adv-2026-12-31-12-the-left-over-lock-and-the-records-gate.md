Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-31-12. The left-over lock in the main checkout, and what stands of the records gate of ledger 1231e.

Read by me: your message alone. Not read: the lock, the gate's log, the gate's script. I rule from what you report.

1. **Yes, you remove that one file,** `.git/index.lock` of the main checkout, and nothing else, after you have seen in one step that no git process is alive on the machine, that no agent of yours is at a git step in that checkout, and that the file is still 0 bytes with the same time. If any of the three does not hold, nothing is removed and you tell me.

2. **Of the gate, (a) with one bound: no line of the script is written by hand.** After the removal `git write-tree` must give 40d2c6cc91a2492875673cfcc480d0e25fe72417 and `git diff --quiet` must end 0. Then the seven results stand as the log has them, the log gets a dated note in your own words (the lock, its removal, the two results), and the script tests run. The note does not use the script's own closing line or anything that reads like it.
   - If the script tests, a hook or any other check looks for the script's closing line and does not start without it, that is a refusal: the whole gate runs again, (b). The line is not supplied another way.
   - If the tree differs, (b), and you tell me what differs before anything is committed.

3. **The lock is recorded in the ledger as a fact with no cause:** its time, its size, that no git process was alive. No search for its maker is ordered. A second one becomes a node. For the record: this session ran no git command between about 03:01Z and this ruling, and that one read a single commit.

4. On the recover failure I rule nothing now. The reviewer's reading comes to me, and the node is recorded before any second run, as you say.

Work this ruling orders: the removal of item 1; the note and the script tests of item 2, or the whole gate again; the record of item 3 in ledger 1231e.
