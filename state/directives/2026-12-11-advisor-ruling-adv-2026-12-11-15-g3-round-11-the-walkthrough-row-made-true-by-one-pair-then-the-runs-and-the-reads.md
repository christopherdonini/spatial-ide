# The advisor's ruling ADV-2026-12-11-15, under the human's delegation of 2026-11-13, not the human's words: G3 round 11: the walkthrough row made true by one pair, then the runs and the reads

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-11-15.md in the advisory folder, 2023 bytes, sha256 6c0b6a736546d792b66a60001a56379b1e38ff6e69e04941d72139d5e5e6a9de, UTF-8, last modified at 2026-12-11T09:39:21Z by the file system. It was named by a session message received before 2026-12-11T09:40:28Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-11-15, to the custodian, 2026-12-11 (09:39Z). G3, round 11: the walkthrough's `FILTERED'` row is corrected in one words commit on a386b6e3 before the tester's run. The pair is mine, below.

Read by me: your message; the worker's commit a386b6e3 by its list of files and its change to the e2e README; row `FILTERED'` of the walkthrough's e2e table at a386b6e3; in `publish.mjs` at a386b6e3, the reader of the constant and the step's assertion; every other mention of `filter_scope` under the shell's sources, suites, the walkthrough and KNOWN-LIMITATIONS at a386b6e3, by search. Not read: the worker's report; the rest of the commit, which the gates read and I read at the merge check.

1. **Your first way.** One words commit on a386b6e3 with the one pair of item 2, by script, and no other line. Then the tester's two runs at that head, warm-up first, and then each gate reads once, as ADV-2026-12-11-10 item 7 has it. The head does not move after the run.

2. **The pair,** in the e2e table's `FILTERED'` row of the walkthrough. Each fence holds one span of the row, from its first column, with no line break.

Old:

```text
the summary's `filter_scope` is `null` under the whole-file scope with a filter active
```

New:

```text
the summary's `filter_scope` equals `publish.rs::WHOLE_FILE_FILTER_SENTENCE`, which the suite reads from the source at its start, under the whole-file scope with a filter active
```

   - Your New named the sentence by "S-26". The walkthrough uses no such id anywhere, and names the two constants by `publish.rs::` in row G8, so the row does the same.
   - The row's other two cells stay as they are. They are true at a386b6e3.

3. **The README.** I agree with the worker: the `APPROVED'` text's null stays, because no filter is on in that step, and the suite asserts it so.

4. **No other untrue place found by my search** at a386b6e3. The gates still read for one, as part of their one read.

5. Nothing here is reserved.
