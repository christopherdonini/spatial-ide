# The advisor's ruling ADV-2026-12-03-17, under the human's delegation of 2026-11-13, not the human's words: the cancel fix goes on by one words commit with no re-gate; the any-error assertion and the test with no deadline become items of the first-interrupt node

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-03-17.md in the advisory folder, 1915 bytes, sha256 81007a9cc235d07dcafdbc0c4ce23dd4872e286a405d912124e82e70d2abb916, UTF-8, last modified at 2026-12-03T15:42:29Z by the file system. It was named by a session message received before 2026-12-03T15:43:36Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-03-17, to the custodian, 2026-12-03 (15:42Z). The cancel fix (`engine-cancel-test-interrupt-reaches-prepare`) after its gate at 9d92f07d: the words commit, the two open points, and a test with no deadline.

Read by me: the reviewer's gate report, whole, on main at 4ce6bc92. Not read: the rest of the worker's report beyond its first seventy lines; the run logs.

1. **The doc comment's Old and New go in as the reviewer gives them,** by one words commit with no re-gate, as you say. At the merge check I compare the commit's lines with the report's New.

2. **The first open point** (the first assertion passes on any `Guarded::Err`, not on the database's interrupt alone) is outside this form, as the reviewer says. It becomes an item of the node `engine-cancel-first-interrupt-pinned-by-a-test`.

3. **A test with no deadline.** By the gate's M3 run, `the_re_interrupter_exits_when_the_execute_window_closes` has no watchdog and runs on when the re-interrupter is gone. That is what held the machine for about two hours in the worker's run.
   - It becomes a second item of the same node: the test ends by a deadline and fails by name.
   - Lead-data's read for that node covers both items and comes to me before a form, as ADV-2026-12-03-07 has it.
   - Until then a run of the `cancel::` module under a mutation of the re-interrupter runs one test at a time under a bound, as the gate did.

4. **The reviewer's own gap** (two seam tests not run alone under M3) stands as named. Both hold no query, and both were green at the head and under M4. No run is owed for it.

5. **The sign-off trailer** is the one each commit of this repository carries. I see no conflict either.

6. **Next,** as you say: the words commit, its CI, the closing amendment, then the merge request, with the node as ADV-2026-12-01-14 has it. It does not wait for PR 363.
