Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-19-34. To the custodian, 2026-12-19. The NaN containment's build after its stop: K1's failed prediction, Amendment 5, the worker's departures, and the build goes on.

Read by me, on main at 8088a045eaf25ce83310d4eddc048b153afc054b: the build worker's report, whole, with the filing note at its end; the form with its four amendments, unchanged since I last read it (476 lines, 53533 bytes, sha256 831217e10ecd7d6fa98838c6912ef45371032331fe764bebb4188f36bd5dbc13), its K1, its mutation table, its predictions line and its invalidators; the template's amendment classes 1 to 5; the seven values of the filter witness's 64-bit column in the fixture source. Not read: the worker's logs, its test files, the probe's files.

1. **The prediction failed, and it is recorded as failed.** The form says K1 is red on main. In the worker's run on main K1 passed. The template has this case as its class 2: the deviation is a recorded result and the prediction is never edited to match it. So K1 is not rewritten and is not dropped. It stays as registered, as a guard that is green before and after.

2. **A second kernel test, K2, is added in the open, after the result.** It is K1 with the filter `f64 > 1e20`. Its red on main was seen in the worker's throwaway run before this ruling, and the amendment says so in its first line and in its item 2: it is not offered as a prediction. By the fixture's values, the ids it expects are right: of ids 0 to 13, those whose `id % 7` is 2, 3 or 5 hold the largest finite number, infinity and NaN, each above 1e20 in DuckDB's ordering.

3. **Amendment 5 is the fence at the end of this ruling,** appended to the form's end byte for byte, beginning with its empty line: 16 lines, 2908 bytes, sha256 2e24d7bfdc3541de81ae6e4c8bef888d9f8706016f6df2ecc98897d76e1663cd. It is the template's classes 1 and 2 and says which item is which.

4. **No new attempt of the form gates.** The amendment changes no product design, no claim and no ceiling; it records one failed prediction and adds one test whose red on main a run has shown. Both build gates read the form with its five amendments. The build reviewer is asked three things by name: K2's outcome on main in the formal R2, with the ids returned; what K1 and K2 each do under M1 and under M6 in R4; and whether any other sentence of the form rests on the premise that failed. By my own search the form speaks of a group bounded by -inf in two places only, K1 and T5, and T5's prediction held.

5. **The worker's departures.**
   - The trial runs before the first commit: recorded as a finding. They are no gate's evidence. The formal R1 and R2 are run on the first commit in the brief's order, and this ruling's K2 is confirmed there or the build stops again, as the amendment's item 2 says.
   - The worker's read of its own agent definition file against the brief: recorded as a finding. Nothing more follows from it.
   - T7's file: the worker's reading stands, as the amendment's item 5 has it. The build reviewer compares the column's values and the row groups with the probe's report.
   - T3 and T4 red on a third filter: recorded in the amendment's item 4.

6. **The build goes on** from the worktree as it stands, once the amendment's commit is on main and D: is above its floor, which by the custodian's log it is. The same worker resumed or a new one is the custodian's choice; the brief gives the form with five amendments and this ruling, in plain form. R6's first-stream figures come to me before the build gates, as ADV-2026-12-19-29 item 5 has it.

7. **One thing for later, not for this piece.** That a group whose stored bound is infinite kept its NaN row on main is a fact about the fault that KNOWN-LIMITATIONS item 105 does not say. Item 105 says nothing against it and is rewritten when this piece merges, so nothing changes now.

Work this ruling orders: Amendment 5 appended to the form; the two findings of item 5 in the record; the build resumed; the three named questions in the build reviewer's brief.

````

### Amendment 5

Post-result amendment, with a deviation recorded after results (the template's classes 1 and 2): made AFTER an outcome was seen. The outcome is the build worker's trial runs of the red-first tests on main at 136d199c90c625a4572134a7d1ca33c7f0ff0c8b, on the uncommitted tree and before any commit of the build (state/consults/gates/2026-12-19-nan-rows-returned-by-a-greater-than-filter-on-a-float-column-build-worker-report.md). No product line had been written. It invalidates K1 as a red-first witness and K1's place in M1's and M6's rows, and nothing else of the form.

1. (class 2) §4's and §5's prediction that K1 is red on main did not hold. In that run K1, in §4's shape, passed: of ids 0 to 13 it returned those whose `id % 7` is 0, 1, 2, 3, 5 or 6, the NaN ids 5 and 12 among them. The prediction stays in §4 and §5 as registered and is recorded here as failed. The reason, as far as it is known: §4's premise, that under `f64 > 0` the NaN row is left out of a group whose stored largest value is -inf, did not hold in that run. The worker's reading, that this DuckDB does not skip a group whose stored bound is infinite, is an inference; no run of this piece tests it and nothing here rests on it. K1 stays as §4 writes it, as a guard: green on main by that run, and predicted green after the change.

2. (class 1) A test K2 is added to kernel/tests/nan_filter_rows_skp.rs: `a_float_filter_above_a_groups_stored_values_keeps_its_nan_row_through_viewport_query`, K1's file and K1's call with the filter `f64 > 1e20`. The ids expected are those of ids 0 to 13 whose `id % 7` is 2, 3 or 5: 2, 3, 5, 9, 10 and 12. Its outcome on main was seen before this amendment and is not a prediction: in the same report a throwaway copy of K1 with that filter and those expected ids failed, the stream returning 2, 3, 5, 9 and 10 and leaving out id 12, whose group of two rows holds NaN and 1e20. Predicted: green after the change. R2 records K2's outcome on main by name with the ids returned; an outcome on main other than id 12 alone missing stops the build and goes to the advisor.

3. (class 1) K2 joins M1's row and M6's row of §4's table. Predicted before either is run: each turns K2 red and leaves K1 green. K1 as those two rows name it is item 1's deviation carried over; R4 records what K1 does under each by name.

4. (class 2) In the same run T3 and T4 were red on `f > 1e200` as well as on the two filters §4 names for them on main. Recorded; it invalidates nothing.

5. (class 1) §4's words for T7, "the probe's file C", are read as the worker built it: the values of the column and the row groups of the probe's file C, written by DuckDB's COPY, with the `geo` footer metadata and the box column the engine needs to open a file, which the probe's file C did not carry. T7 was green on main in that run, as predicted.

6. No ceiling of §7 changes, and no file joins it.
````
