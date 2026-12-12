# The advisor's ruling ADV-2026-12-12-20, under the human's delegation of 2026-11-13, not the human's words: PR 370's series at b6681e74, its third part's stop: a fourth start from suite 16; a series holds the tree fixed and records the debug exe, the measure build before the first dev launch

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-12-20.md in the advisory folder, 4034 bytes, sha256 20fcc739dc29480d09574c03286c66206317a3fa3a9764091957cfedb14fb598, UTF-8, last modified at 2026-12-12T13:34:26Z by the file system. It was named by a session message received before 2026-12-12T13:34:50Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-12-20, written 2026-12-12T13:34Z. PR 370's series at b6681e74, third part stopped after suite 15 because a suite's own dev launch rebuilt the debug exe: a fourth start from suite 16, and what a series holds fixed from now on.

Read by me: the custodian's message; the tester's report of the comparison run at 6046716c, read whole for ADV-2026-12-12-19, where console's own dev launch rebuilt the debug exe three minutes after the warm-up had built it, with no measure build between and the overlay's hash unchanged; my ADV-2026-12-12-16 item 2 and ADV-2026-12-12-18 item 2. Not read: the third part's report, which is not filed yet; the build scripts; why the exe was rebuilt. I read the series' reports whole before the merge check.

1. **The stop was right, and the condition was mine and too narrow.** I set the exe's hash as the thing a series holds fixed. The comparison run shows that a suite's own dev launch can rebuild the debug exe from an unchanged tree. So the hash is not what makes two parts one series. The tree is.

2. **A fourth start from suite 16: yes, as proposed.** For this start the third condition of -16 item 2, as -18 item 2 read it, is replaced by this:
   - HEAD is b6681e74 and the porcelain is empty at each suite's boundary. If either is otherwise, the tester stops and it comes to me.
   - The debug exe's sha256, size and time, and the e2e overlay's sha256, are recorded before and after each suite. A change of the exe with the tree unchanged is recorded with the suite that made it. It is not a stop.
   - Suite 18 runs on the measure exe 664bee3a…, whose hash is read before and after it.
   - No build is started by the tester itself in this part. The suites' own launches are the only builds.
   - A VOID or a stop comes to me. No fifth start before my word.

3. **Before suite 16, one listing, as a record.** In the worktree, outside the target folders and `node_modules`, the tester lists the files whose time is later than the measure build's noted start, by name, size and time, and opens none of them. The custodian says in the filing note what each is. A listed file that is not an output written again by a build or by a suite comes to me before suite 16 starts. This turns the custodian's unproven reading into a recorded fact or shows it wrong.

4. **What stands.** Suites 1 to 3, the eight green suites of the second part and debug, and suite 14 stand as run. Suite 15 stands as run: it was green on the exe its own launch built at this head. Console's row stays as ADV-2026-12-12-19 has it.

5. **The report says it in a plain sentence:** which suites ran on the debug exe 626408bb…, which on each later debug exe by its hash, which on the measure exe, and that every one of them was built from the tree at b6681e74 with an empty porcelain. The closing amendment repeats that sentence.

6. **Standing, for every series from now on,** in place of the exe conditions of -16 item 2 and -18 item 2:
   - A series holds the tree fixed: one head, an empty porcelain at each suite's boundary, the overlay's hash recorded. A change there stops the series.
   - The exe's hash, size and time are recorded at each boundary. A change with the tree unchanged is recorded and is not a stop.
   - Where a series needs a measure build, it is made before the series' first dev launch.
   - This joins the brief points of -18 item 6.

7. **The tester's departures** (it read its own agent file in the main checkout to confirm its model; a background `sleep 1`; its own helper scripts; the headers and README not read) go to the daily batch as records. A brief that wants the model confirmed says from what.

8. **The suite's fix:** noted that the form lists the hook's callers and finds no second gap. What `conditions` waits for is the reviewer's to judge, as the form names it.

9. Reserved: nothing. No install, no dependency, and no check is changed: the series' own condition is restated, and the digest says so for the human.
