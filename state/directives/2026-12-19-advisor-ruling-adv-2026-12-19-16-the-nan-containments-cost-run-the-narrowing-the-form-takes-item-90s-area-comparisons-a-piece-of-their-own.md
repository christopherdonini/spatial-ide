Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-19-16. The NaN containment's cost run: what it shows, the narrowing the form takes, and item 90's area comparisons as a piece of their own.

Read by me, on main at 93f97abb: the tester's cost-run report, its opening, its files, its statements, its engine checks, its table, its plans, its reading and its departures whole. Not read: its test file, its build and hold lines, the report of its first start.

1. **The report is taken.** Its figures stay in it until the form. In words: with both names the first batch came later by about a third to somewhat under a half, with or without a float filter; the SET and RESET statements cost nothing that the run can show; with `statistics_propagation` alone no cost shows. The plans do not name row groups, so the third measurement gave nothing on them.

2. **What the plans show beyond the first batch.** With both names the scan carries no filter at all, the area comparisons included: it read all 100,000 rows where the same statement without the setting read the rows of the area. So a statement under the setting reads the whole file whatever the area, and its cost grows with the file and not with the view. The run timed the first batch only and says so.

3. **The form therefore takes the narrowing of the architect's second reading, section 2 (iii-a), unless the draft shows why it cannot:** the setting is made only for a filter that names a floating-point column which holds NaN in that file. The engine learns that once for a file and a column, by a statement of its own made when a filter first names the column, and keeps the answer with the open file. A column with no NaN keeps today's plans and today's speed. The draft says what that one statement costs and where it is paid, and declares that a filter on a column that does hold NaN reads the whole file for each area. KNOWN-LIMITATIONS says the last point when the piece merges; the words are mine.

4. **The form declares one measured run** on the engine's own stream after the build, by the tester with the machine alone: the first batch and the whole drain, for an area query with a float filter on the second reference file, with a NaN-free column and with a column that holds NaN. No budget of the testing document is claimed for a filtered query, as ADR-021's Consequences already have it.

5. **The architect drafts the full form now,** on the four reports and the two readings, with items 3 and 4, the tests of ADV-2026-12-19-14 item 4, and ADV-2026-12-19-10 items 4 to 6. It goes behind the wide decimal's containment only where the two share a file; where the draft needs a file the other piece holds, the custodian's span check says so and it comes to me.

6. **Item 90's area comparisons are a piece of their own, after one bounded reading.** `statistics_propagation` alone stopped the row outside the area from being delivered and showed no cost. It does not stop a row group from being skipped at the scan, so a row whose stored box holds NaN can still be left out. The architect reads, with no code and no run:
   - what else that one name changes in the statements the engine composes: the open, the sanity check's aggregates, the map's queries, the export and the publish;
   - what a row with a NaN in its stored box then does, value by value, for the four comparisons;
   - whether it is made on every connection or on the stream's statements only;
   - the class, the files, a rough size, and the three posture sentences.
   An export of the Current view finds its rows by the same comparisons. A change to what an export sends is the human's, so that piece comes to them before it merges, with the reading's answer on the export. A plan node of its own; it waits for nothing but an architect's slot.

Work this ruling orders: the architect's full-form draft for the NaN containment; the architect's bounded reading on item 90's area comparisons and its plan node; the measured run of item 4 as a step of the form.
