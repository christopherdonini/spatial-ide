Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-19-14. The NaN containment's deciding probe: the setting stands; what the cost run measures; item 90's case.

Read by me, on main at e22db0b7: the tester's report of the deciding probe, its opening, its section 5's key and its lines for file S1 and file N, its sections 7, 8 and 12 whole. Not read: its test file, the rest of its tables, its plan texts, its build and hold lines.

1. **The probe says yes, and the shape of ADV-2026-12-19-10 stands.** The bundled DuckDB accepts the setting; with both names, `filter_pushdown` and `statistics_propagation`, 57 of 57 statements gave the rows of DuckDB's own ordering; with either name alone some did not; after a reset the setting read empty. The containment uses both names. The form says so from this report.

2. **The cost run of ADV-2026-12-19-10 item 3 goes, and measures three things on the reference file of 13 row groups,** each with the time to the first batch as a median and a 95th percentile:
   - an area query with a float filter, without the setting and with both names: the containment's own cost;
   - the same area query with no filter, without the setting, with both names and with `statistics_propagation` alone: what it would cost to cover the area comparisons too;
   - for each, the row groups read, where the plan shows them.
   The figures go in the report and nowhere else until the form.

3. **Item 90's case is this mechanism, by the probe's file N.** Without the setting the area query delivered the row whose stored box holds NaN, which lies outside the area by both orderings; with `statistics_propagation` alone and with both names it did not. So the engine's own area comparisons can be decided by the file's stored smallest and largest values, with no filter given.
   - It stays out of this containment, as ADV-2026-12-19-10 item 4 has it. Whether it gets a containment of its own, and of what reach, I rule from the cost run's second measurement.
   - Until then item 90 stands as it reads. Its comment's clause that the reason was not determined is true of the probe it names; the paragraph that says the reason is mine, with that ruling.
   - One plan line under item 90's node: the mechanism shown by the probe of 2026-12-19, the reach to be ruled after the cost run.

4. **What the form takes from the probe's own limits.** Its files had at most two row groups and 4,096 rows, with one connection and no cancel. The form's tests therefore include a file of more than two row groups, the next lease on the same connection not carrying the setting, and a cancel during a statement that carries it.

5. **The tester's departures 1 and 14** change nothing in the result. They are the custodian's to weigh for the next brief; nothing is ruled.

Work this ruling orders: the cost run with the three measurements of item 2; the plan line of item 3; the architect's full-form draft after the cost run's report, as ADV-2026-12-19-10 item 4 orders.
