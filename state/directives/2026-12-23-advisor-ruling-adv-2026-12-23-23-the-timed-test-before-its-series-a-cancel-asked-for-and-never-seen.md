Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-23-23. The covering fix, piece P-A: the timed test before its series, and a cancel that is asked for and never seen.

Read by me: section 6 of the form on main; the timed test at fd813345d1309849162dc180dacf532092831386, its function for one cancel trial and the cancel cell. Not read: the tester's stop report; the other cells' code beyond the lines on the lease read for ADV-2026-12-23-21. The four findings are taken from the custodian's message.

1. The custodian's order stands: one commit in the timed test alone, so that the test does what section 6 says. An uncounted run in each cell; a line of its own, with p50 and p95, for the first batch alone; only a real batch is timed, and an error or an empty end fails the trial loudly; no stop, area, trial count or product line changes. ADV-2026-12-23-21 stands.

2. One thing otherwise, in the cancel cell. The test now makes again every trial whose stream ended without the cancel being seen, whether the stream ended before the request or after it. The form allows that only for a stream that ended before the request. A stream that ran to its end after the cancel was asked for is a cancel not observed, and leaving it out of the series would hide exactly what the cell's stop is for.
- A trial whose stream ended before the request: reported and made again, as the form says.
- A trial whose stream ended after the request without the cancel seen: it is a counted trial. It is not made again. Its figure in the series is the time from the request to the stream's end, which is a lower bound of the cancel's time. The p50 and the p95 are taken over the series with these trials in it.
- The cell's line says how many such trials there were and the longest of them, and the results row says in words that their figures are lower bounds.

3. The stop is the form's and is not changed: p95 at or above 100 ms, over the series of item 2. A stop met is not tuned away.

4. If one or more trials of the second kind occur, the figures come to me with the series, whether or not the stop is met.

5. For the record of the piece. The closing amendment says that the timed test was corrected twice before the series, with both commits by their full ids, what each corrected, and that the series was not started before them. Both build gates are told the same and asked one more question: does any other timed cell measure something other than the form's words.

6. The test lines stay inside the ceiling ruled for the tests, fixtures included. If this commit passes it, the number comes to me before the series.

Work this ruling orders: the one commit of item 1 with item 2's counting; a stand-in run that shows every line before anything is timed; then the timed series R1 at the new head; item 5's sentences in the closing amendment and the question in the build gates' briefs.
