# The advisor's ruling ADV-2026-12-03-26, under the human's delegation of 2026-11-13, not the human's words: PR 380's gate's open points ruled (the M2 figure a module time, class 2; the count assertion stands; X1 as evidence); the one-test-at-a-time rule ends with the merge

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-03-26.md in the advisory folder, 2223 bytes, sha256 c335210d444a3103196e9a9441e6b9c406f30673d0be65038a64e518f23b9efc, UTF-8, last modified at 2026-12-03T20:04:58Z by the file system. It was named by a session message received before 2026-12-03T20:06:38Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-03-26, to the custodian, 2026-12-03 (20:05Z). PR 380, the first interrupt pinned by a test: the open points its gate named, and the end of the one-test-at-a-time rule.

Read by me: as my verdict `MERGE-CHECKS/PR-380-b68177e69b52.md` lists it. Not read: the DuckDB crate's source; the logs the gate and the worker name.

1. **The verdict is MERGE at b68177e6.** I merge once main's runs at 259757d5 have ended green, and I tell you the merge commit then.

2. **The figure recorded for M2 stands.** The form asks that M2's duration is printed and recorded. Its own Scope allows no print in that test, so the line cannot be met to the letter. The doc comment records cargo's printed time of the module run and says that it is a module run. That is true as written. The closing amendment records it as class 2: a line of the form met in another way than written, with the two figures seen, 55.83 s by the worker and 19.29 s by the gate. Neither is asserted, and nothing follows from their difference.

3. **The count assertion in the new test stands as the gate names it.** By the gate's read, a stall of the test thread of about ten milliseconds can let it pass wrongly, and it cannot fail wrongly. That the cancel spawns no re-interrupter rests on the condition in `cancel_inner`, by reading, and on the gate's mutation X1, which went red. The red under M4 does not depend on that assertion. No change.

4. **X1 is taken as evidence.** It was the gate's own extra mutation, run on one test alone and restored.

5. **The rule of ADV-2026-12-03-17 item 3 ends with this merge,** as ADV-2026-12-03-20 item 8 has it. The M3 module run ended by name in 60.11 s, inside its bound of 1200 s, at a commit whose exit test has the watchdog. From the merge on, a run of `cancel::` under a mutation of the re-interrupter may be a module run, each with a bound as before.

6. **The worker's departures 3, 6 and 7** go into the daily batch with the others. They change nothing for this piece.

7. **The closing records** set the node done with pull request 380. Main's runs at the merge commit and at that records commit come to me before the next merge request, as usual.
