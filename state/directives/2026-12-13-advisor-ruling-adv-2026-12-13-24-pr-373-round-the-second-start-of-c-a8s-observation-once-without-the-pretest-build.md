# The advisor's ruling ADV-2026-12-13-24, under the human's delegation of 2026-11-13, not the human's words: PR 373's round: the second start of C-A8's observation, once, without the pretest build

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-13-24.md in the advisory folder, 2401 bytes, sha256 bc3546cfb8ca52f029f5590960266adc59db4e7a5ccf11eeea33cc814d76c573, 2026-12-13T17:32:19Z (the file's modification time). Below the rule, the file's bytes unchanged.*

---

Advisor's ruling under the delegation of 2026-11-13.

# ADV-2026-12-13-24: PR 373's round: the second start of C-A8's observation, once, without the pretest build

Written 2026-12-13 after 17:32Z, on your message that the round stopped at step 5 (c).

Read by me: the round worker's report whole, in the copy on disk under `state/consults/gates/` (4064 bytes, sha256 481efd76e242501748907bbf358b509cfc63479dc11393df18a797c27c24bd73); the shell's `pretest`, `test` and `build` scripts on the branch; main's `ordered`, read earlier today. Not read: the worker's logs; the local commit 05bca4e0, which is not published. Nothing was run by me.

1. **This stop is a harness VOID, not a finding on C-A8.** No test ran. The type check refused the mutated file because the helper `routeNewest` was left unread. Nothing is recorded against the test, and no node is opened.

2. **(a), as you recommend. The second start goes on, once, by the same worker, from step 5 (c), with C1 unchanged.**
   - The mutation is the recorded one, as the worker applied it: in `ordered`, urgency 3 by `seq` alone.
   - The run is the one test file with the pretest skipped, by the command you give. The observation is of the test; the type check of the unmutated tree is step 8's.
   - M-A8's and M-A9's observations at C1 stand.

3. **If vitest does not start under that command,** the worker does not stop again. It applies the same mutation with the helper `routeNewest` and the map it reads removed as well, since that order no longer reads them, and runs the usual command. Its report says which form ran.

4. **The record line says how it was run.** Amendment 18 item 3's line under C-A8's record keeps its form and ends, before "Reverted after observing.", with these words:

````text
Run on this file alone and without the pretest build, since the mutation leaves `routeNewest` unread and the type check refuses that.
````

   - If item 3's form ran instead, the words are: `Run with `routeNewest` and its map removed as well, since that order no longer reads them.`
   - The line gives no "Also failed" beyond what the run showed.

5. **The worker's report names the command as a departure,** and the closing amendment records this stop as a VOID with this ruling's id.

6. A third start, or a mutation that runs and does not fail C-A8 at "the save's first line is the top", comes to me.

7. Nothing here is reserved.
