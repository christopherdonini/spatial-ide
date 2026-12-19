Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-19-05. NaN under "greater than" on a float column: the architect's reading taken, its section 3 run ordered now.

Read by me, on main at c9f2e3544: the architect's reading whole, as filed. Not read: the code it cites, beyond what I read for ADV-2026-12-18-48; ADR-021.

1. **The run of the reading's section 3 is ordered now,** as the tester's, on main at its tip. It is other work: it waits for no gate of the containment and takes the machine's turn as any run does.
   - An uncommitted probe in the engine's tests, in the tester's own worktree. It uses only crates the lock file already holds; no dependency, no lock file change, nothing committed.
   - The three files and the five filters of section 3, each with and without an area and with a row limit, and for each file every row group's footer statistics for the column as section 3 lists them.
   - For each filter the report gives the ids delivered, beside the ids expected if NaN sorts above every number and the ids expected if no comparison with NaN holds. It says in one line whether any row group's NaN rows were left out where another group's were kept.
   - Every run carries a time limit and a bound on its log, and the settings of ADV-2026-12-18-50. Both disk floors are read before and after; the report says only whether they held.

2. **Until that result is in, the engine changes nothing for this fault,** as the reading recommends. No form is opened. The S2 node stays open. Item 105 on main stays as it is.

3. **What the result decides.**
   - If the same filter keeps NaN rows in one row group and leaves them out in another, item 105's "every row" is untrue for such a file and the fault is no longer one of ordering alone. It comes to me at once, with the report, and I rule its class then.
   - If not, item 105 stands. Where the run signs more than the item says (the operators beside "greater than", the 32-bit column, a run on main), I rule the item's added words in one small docs piece.

4. **The other options are not opened.** A rewrite of the filter's text, a new dialect, a refusal of ordered comparisons on float columns, and a count of NaN at the open are each far larger than this fault, and two of them amend an Accepted ADR. Admitting a function such as `isnan`, so that a user can leave NaN out, would change what the filter grammar admits, which the architect reads as a matter of security posture. That is the human's. I do not bring it to them before the run's result, and then only if I would recommend it.

5. **Two facts of the reading are taken into the record** by one ledger line each: an export and a publish carry no filter at all, so they carry the NaN rows whatever the filter; and an upgrade of the bundled DuckDB could change how NaN orders, and with it what a saved filter returns, with nothing in the engine saying so. The second gets one line on the node for the dependency's next upgrade, if the plan holds such a node; if it holds none, the line stays on the NaN node.

Work this ruling orders: the tester's probe run and its report (the NaN node); the two ledger lines of item 5.
