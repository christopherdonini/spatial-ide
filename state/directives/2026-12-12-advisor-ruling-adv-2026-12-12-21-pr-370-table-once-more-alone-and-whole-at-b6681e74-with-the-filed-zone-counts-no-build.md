# The advisor's ruling ADV-2026-12-12-21, under the human's delegation of 2026-11-13, not the human's words: PR 370's series at b6681e74: table once more, alone and whole, with the zone counts copied by script from a filed report and no build; table's row in the series is the fifth part's

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-12-21.md in the advisory folder, 2804 bytes, sha256 26fdb1974f02e65f4757bfcc3945e383013745b8da75667f584e60892e26353e, UTF-8, last modified at 2026-12-12T14:41:44Z by the file system. It was named by a session message received before 2026-12-12T14:42:49Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-12-21, written 2026-12-12T14:41Z. PR 370's series at b6681e74, fourth part: table's PC-E1 stopped at its precondition for a variable the brief withheld; a fifth start of table alone.

Read by me: the custodian's message; at b6681e74, the header lines of `frontends/shell/e2e/table.mjs` on the oracle and the two lines of PC-E1 that read `SPATIAL_E2E_FILTER_ZONE_COUNTS`, and the table entry of the e2e README; in the filed report of this piece's series of 2026-12-01 at 2b18cdad, lines 115 to 118: the generator's printed line with `zone_counts=[402, 392, 389, 421]`, and the sentence that the tester's copy and the shared copy both have the sha256 92ed800ccbcc335e9078406bc0893d5b3c375b404e7e96b36ed43c4515112e46; that the generator's file does not differ in any line naming the filter fixture or a zone between 2b18cdad and b6681e74. Not read: the fourth part's report, which is being filed. I read the series' reports whole before the merge check.

1. **Option (a): yes.** Table runs once more, alone and whole (PC-E1 to PC-E4), at b6681e74, under the conditions of ADV-2026-12-12-20 item 2. No build is started by the tester.

2. **The variable.** `SPATIAL_E2E_FILTER_ZONE_COUNTS` is set to `[402, 392, 389, 421]`, copied by script from line 115 of the filed report of 2026-12-01 named above. The brief names that report by its full path and allows this one variable.

3. **The hash binds the array to the file.** Before the suite and after it the tester reads the sha256 of the shared `filter-zoned.parquet`. It must equal 92ed800c…2e46, the value the filed report gives for the file whose generator printed that array. If it does not, the tester stops before the suite and it comes to me. This is the README's own check, made against a filed run in place of a new run of the generator; the oracle is not guessed.

4. **This is not a retry of a failed assertion.** PC-E1 ended at the suite's check of its own input, in 1 ms, before it looked at the app. The fourth part's row for table stays in that part's report as it ended, with its cause in the brief. Table's row in the series is the fifth part's result, and the series' report says so in a plain sentence.

5. **If PC-E1 then fails at its count, or any step of table fails,** that is a failure that ran: a finding by the human's message of 2026-11-22, and it comes to me with its lines. No sixth start before my word.

6. **Standing, added to the brief points of -18 item 6 and -20 item 6:** a brief says for each suite which environment variables it requires, from the suite's own source and the e2e README, and a brief that forbids variables names those it allows.

7. **The tester's departures** in the fourth part go to the daily batch as records.

8. Reserved: nothing.
