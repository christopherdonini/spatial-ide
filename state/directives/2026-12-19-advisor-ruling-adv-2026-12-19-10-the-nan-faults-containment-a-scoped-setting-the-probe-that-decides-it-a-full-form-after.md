Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-19-10. The NaN fault: the architect's second reading taken; the containment's shape and class; the probe that decides it.

Read by me, on main at 4f0a6c61: the architect's second reading whole. The report of the probe's run on `release/v0.2`: its opening, its tables, its comparison, its reading and its departures. The report of the run at the v0.1.0 tag: its first line and its three refusal lines. In ADR-021: decisions 3 and 4 and the sentence of its Consequences on replay. Not read: DuckDB's source or documentation; the engine's stream and pool sources for this ruling.

1. **The reading is taken.** Its shape is the one to try: where an admitted filter names a 32-bit or 64-bit floating-point column, the engine has DuckDB decide that statement row by row, by a setting made on the stream's own connection for that statement only and undone before the connection goes back to the pool. The filter's text, the composed WHERE string, the wire, the dialect value, the project format and the session history do not change. It stands only if the probe of item 2 shows that the setting exists in the bundled DuckDB and gives, in every case run, the rows DuckDB's own ordering gives. If the probe shows otherwise, it comes to me and no form is drafted.

2. **The deciding probe, now.** One tester's probe on main, uncommitted, as the reading's section 2 (i) and section 7 describe it, on a connection configured as the engine configures one:
   - files S1, S2 and S3 again, and the cases of section 7 item 3: `f <> c` on a group whose values all equal c; `<`, `<=`, `=`, a range and a list on one-group and two-group files; a comparison of two columns; arithmetic; a group that is all NaN; infinite values; negative zero against zero;
   - each statement as the engine composes it, without the setting, with each optimizer name alone and with both; for each, where the plan puts the filter, whether a group is skipped or the result is emptied at plan time, and the ids delivered, against both orderings;
   - one file written by DuckDB's own `COPY … TO` with the bundled crate, its statistics for the NaN column printed, and the same filters on it;
   - one area query over a file built as file N of the covering-value probe of 2026-12-16, with the plan printed, to show whether item 90's unexplained case is this mechanism.
   The report gives one line first: whether the setting is accepted, under which names, and whether every case equals DuckDB's ordering with it. No new dependency and no tool that is not installed. Files from pyarrow, GDAL or parquet-mr are not ordered: what is installed on the machine is the human's.

3. **Then the cost.** Only if item 2's first line is yes: the tester's timed run on the reference file of 13 row groups, an area query with a float filter, with and without the setting, the time to the first batch as a median and a 95th percentile, with the machine alone as the machine paragraph has it. The figures go in the report and nowhere else until the form.

4. **Class and scope.** A full form, both gates. The architect drafts it after items 2 and 3, on their reports. Its scope is the reading's (b): only a stream statement whose admitted filter names a floating-point column. The engine's own area comparisons on the covering's columns are not in it; what item 2's last run shows of item 90 comes to me as a matter of its own. The form names a test that fails when the bundled DuckDB no longer accepts the setting's names, and a mutation that removes the setting.

5. **ADR-021 decision 3.** I rule that this is not a second dialect. `duckdb-expr/0` is DuckDB's own expression, and how it orders NaN is DuckDB's; the piece makes the rows follow that ordering whatever the file's stored smallest and largest values, which is what the Consequences' "fully replayable from its own predicate text" already claims. A Note is appended to ADR-021 with the piece; its words are mine, ruled when the form is drafted. Each gate says whether it reads decision 3 so; if one does not, it comes to me.

6. **Saved filters.** A saved filter on such a column can return other rows after the piece than before, from the same text. The form declares it among its changes in so many words, and item 105 is rewritten at the piece's merge, in my words.

7. **The plan.** The node carries this ruling's shape. One ledger line beside the upgrade line of ADV-2026-12-19-05: the piece ties the engine to two optimizer names of the bundled DuckDB, and an upgrade reads them again.

8. **`release/v0.2`** holds the same fault by the filed report. Nothing changes there. The question to the human is mine, once, before the tag; nobody else brings it.

Work this ruling orders: the probe of item 2 and its report; the cost run of item 3 if the probe says yes; the architect's full-form draft after them; the plan lines of item 7.
