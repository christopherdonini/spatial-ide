Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-23-21. The covering fix, piece P-A: the timed cell "lease held".

Read by me: section 6 of the form on main (the table of the timed series R1); the commit fd813345d1309849162dc180dacf532092831386 (one file, seven lines, the near quarter); the timed test at that commit, its comment on this cell and the loop that waits until no lease is active. Not read: the worker's table of the cells; the other five cells in the test. For those I rule on the custodian's account.

1. The cell stands as built. It is a departure from the form, recorded, class 2. The series may start.

2. Reason. The cell has no stop and is only reported. The span measured, the entry called to the lease given back, contains the form's span, lease acquired to producer finished. The figure can only be longer. Nothing is decided on it in this piece.

3. What the record says, in every place where the figure appears (the row in the kernel's results file, the tester's report, the closing amendment):
- the span by its own words: "the entry called, to the lease given back";
- that the form names "lease acquired, to producer finished", that the measured span contains it, and that the figure is therefore an upper bound;
- that the test waits for the lease's return by asking again in a loop, and the interval of that loop.
The words "lease held" alone are not used for the figure.

4. No later text takes the figure as the time a lease is held: not ADR-038, not docs/08, not a known limitation, not P-B's form. If a later piece needs that time, it is measured then from the engine's two marks.

5. One thing comes to me with the series' figures, not as a stop: for each of S, P and BA, the cell's p95 beside the drain's p95 of the same file. Both start at the call of the entry. If the cell is longer than the drain by more than one tenth, the lease stays out after the end, and I rule then whether the two marks are read before the build gates.

6. The two handles of S in "beside": accepted on the custodian's account that every lease opens its own database in memory. The closing amendment says that the pool's limit of leases is not exercised by this cell. Both build gates are asked whether the test holds that account.

7. Both build gates are told of this departure and of the correcting commit by its full id, and read the series against the form's table.

Work this ruling orders: the timed series R1 of P-A at its head, by a tester when a place is free; the three statements of item 3 in the results row, the tester's report and the closing amendment; the comparison of item 5 sent to the advisor with the figures; the two questions of items 6 and 7 added to the build gates' briefs.
