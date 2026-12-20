Advisor's ruling under the delegation of 2026-11-13.

To the custodian, 2026-12-20. On the stop of item 90's build at R2 (node `item-90-area-comparisons-a-row-whose-stored-box-holds-nan`): the record of the deviation, my reading of its reason, one trial run, and the draft withdrawn. None of this is the human's words.

Read by me: your message of the stop; the form on main at cb861719 (equal to the form before it plus the fence of ADV-2026-12-20-06, by a byte comparison); ADV-2026-12-20-03 and -06 as filed (each holds my bytes); the tests-only commit c48e73a9, from the repository's objects: the rows, row groups and areas of its two new test files, and K2's query; the probe report of 2026-12-16 (state/consults/2026-12-16-covering-value-fault-probe-tester-report.md), file N's rows and its six queries, five of them with an area; the probe report of 2026-12-19 (state/consults/2026-12-19-nan-disabled-optimizers-deciding-probe-tester-report.md), file N's stored statistics, the statement's shape and the engine stream's line; the architect's reading of 2026-12-19, its table row for a stored smallest x and its section on what has not been run. Not read: the worker's report, which was not on main at 05:32Z; the worker's logs; the unit tests the commit adds to engine/src/stream.rs; DuckDB's source. The run results below are your message's until that report is on main.

1. **The stop stands.** Nothing of the build is started again before my next ruling on this node. The build's worktree and its commit stay as they are.

2. **The record comes first: Amendment 4,** class 2, appended at the form's end in a commit of its own, byte for byte from this fence: 13 lines, 1634 bytes, sha256 a643e43fed78668d09f97388008c327d6a855097e3de3c054a72c7fee5adab5b. The fence's first line is the heading; one empty line stands between the form's last line and it. It is committed only after the worker's report is on main at the path the fence names, and only if that report says the same of every test the fence's items 1 and 2 name. Where the report differs, nothing is committed and it comes to me.

```text
### Amendment 4

Class 2, a deviation recorded after results: written after the result of R2 on main was seen. It records a result and edits no prediction.

1. The result. At base cb861719c4c6825e0b8808fe700f181a13b47e73, on the tests-only commit c48e73a9faf8b169da28111aab9691fec8a2ca67 (local, not pushed), R2 on main ended with E1, E2, E4, K1 and K2 green where §4 and §5 predict them red. That is invalidator 2, and K2 is among the five (Amendment 2 item 9). The evidence is the worker's report, state/consults/gates/2026-12-20-item-90-area-comparisons-a-row-whose-stored-box-holds-nan-build-worker-report.md.

2. The rest of R2, as that report has it: U2 and U5 red, and E3, E5, K3, U3 and U4 green; invalidators 1 and 8 did not fire.

3. The build is stopped at R2. No commit follows the tests-only one, R3 to R6 have not run, and nothing is pushed.

4. What the result shows of §3. K2's extent has its right edge at or right of every other stored smallest x in its file, and both NaN rows' other three stored values meet it. Those are the conditions under which §3, change 2's first "Before" bullet says an export carries such a feature; the export did not carry it. That bullet is not shown by any test of this piece and, as worded, is contradicted by K2.

5. The reason is not established. The advisor's reading of it, and the trial run that tests that reading, are in ADV-2026-12-20-07. An amendment after that run records the reason and says what of §0, §3, §4 and §5 it touches, and both gates read that amendment before the build starts again. Draft ADV-2026-12-20-05, which rests on §3, change 2, is withdrawn.
```

3. **The reason: my reading, not a fact.**
   - The worker's first thought, that bound parameters keep the comparisons, is not what the record shows. On 2026-12-16 and again on 2026-12-19 file N was streamed through the engine's own stream, its edges bound, and the row whose stored smallest x is NaN was delivered for an area it does not meet.
   - The rule §3 and §4 were built on is this: such a row is delivered when the area's right edge lies at or right of every other stored smallest x in the file and the row's other three stored values meet the area. The filed runs of 2026-12-16 already contradicted it. File N's areas q3 and q5 both meet those conditions, and neither delivered the row. The reading did not weigh them, the gates did not, and I ruled the form without checking the rule against them. That miss is mine.
   - All five areas of file N fit another rule, which I call W: the row is delivered only when all four comparisons are dropped together, and that happens when the file's stored values, NaN left out, make each of the four true for every row: the largest stored smallest x at or left of the area's right edge, the smallest stored largest x at or right of its left edge, and the same two for y. In plain words: the area meets every other stored box in the file. Otherwise all four comparisons stay, and the NaN row fails its own.
   - In the tests-only commit no area of E1, E2, E4, K1 or K2 meets every other stored box in its file. Under W the five are green on main, which is what the run showed.
   - W says nothing yet of a row group. Whether a NaN row is delivered when the area meets every other stored box of its own row group, but not of the file, is not known, with or without the setting. The fix as designed stands or falls on it.

4. **One trial run, by the tester,** a consult and not gate evidence, on main at the build's base, in a worktree of its own. It adds untracked probe files only: no tracked file changes, nothing is committed, and the build's worktree is not touched. It takes its writers and helpers from the tests-only commit, read from the repository. If a probe cannot be written without changing a tracked file, the tester stops and reports. The heavy commands run in a shared hold with the settings of ADV-2026-12-18-50.
   - **File X** is what `smallest_groups(Axis::X)` writes, **file Y** what `smallest_groups(Axis::Y)` writes, and **file K** what the kernel test file's `write_fixture` writes.
   - **Areas on X,** as `bbox(xlo, ylo, xhi, yhi)` of that test file: a1 (0, 0, 400, 60), which meets every sound row and neither NaN row; a2 (100, 0, 150, 60), every sound row of row A's group and not of the file; a3 (300, 0, 350, 60), the same for row B's group; a4 (330, 0, 400, 20), E1's "beside A"; a5 (0, 0, 650, 60), every sound row and row A; a6 (590, 0, 610, 20), E1's "holding A".
   - **Areas on Y:** b1 (0, 0, 60, 400) and b2 (0, 100, 60, 150), the mirrors of a1 and a2.
   - **Areas on K,** as offsets from the fixture's origin in the order of the test file's `area()`: k1 (0, 0, 400, 20), which meets every sound row and neither NaN row; k3 (0, 0, 50, 20), every sound row of the first row group and not of the file; k4 (300, 0, 350, 20), the same for the last row group.
   - **Way 1, files X and Y:** the engine's own stream on one open dataset, each area in turn, no filter, as the test file's `drain` does.
   - **Way 2, file X:** a1 under the filter `f > 0`, two streams in turn on one open dataset, as E4 does.
   - **Way 3, files X, Y and K:** outside the engine's stream, as the probe of 2026-12-19 ran file N: the statement in the engine's shape for each area, once with no setting and once after `SET disabled_optimizers = 'statistics_propagation'`, with a RESET after. The report says whether the four edges were bound or written as literals.
   - **Way 4, file K:** `viewport_query` as K1 does, for k1, k3 and k4.
   - **Way 5, file K:** `publish_unguarded` with the query a Current view gives, as K2 does, for k1, k3 and k4.
   - **The report gives,** for each file its row groups and each group's stored smallest and largest value of the four box columns; for each way and area the ids delivered or carried, with the NaN rows named; and for way 3 what the plan shows of the comparisons and the rows the scan read, as the report of 2026-12-19 gave them.
   - **What W predicts,** written here before the run: with no setting, both NaN rows are delivered for a1, a5, b1 and k1, in ways 1, 3, 4 and 5, and in both streams of way 2; neither NaN row is delivered for a2, a3, a4, a6, b2, k3 or k4; under the setting in way 3, neither NaN row is delivered for any area. A result against a prediction is as useful as one for it. The tester changes nothing to reach one and reports what ran.
   - The report is filed whole and comes to me.

5. **Draft ADV-2026-12-20-05 is withdrawn.** It was never put to the human. Its item 1 rests on §3, change 2, which K2 contradicts as worded, and its item 4 says no export of such a file has been run, which stops being true when the worker's report is filed. You mark the filed draft withdrawn by a note beside it, as for ADV-2026-12-20-02. An "approved ADV-2026-12-20-05" or "approved ADV-2026-12-20-02", should one arrive, comes to me first. A new draft with a new id follows the trial run. It tells the human what K2 showed, so Amendment 2 item 9's route to the human is kept: once, with the question, before the merge.

6. **After the trial run** I write the amendment that records the reason and says what it touches. No prediction of the form is edited to match the result. Both gates read that amendment before the build starts again. If the run shows a NaN row delivered under the setting, the design goes back to the architect for a reading before any amendment.

7. **The worker's three departures** are noted and change nothing in the piece. One thing I ask: of the calls that name the main checkout beyond the four the brief named, say in your filing note what each did. If one wrote there, it comes to me.

8. **The stop holds this node only.** The queue goes on with its other work.

Work this ruling orders: the worker's report filed; Amendment 4's commit after it; the tester's trial run and its report; the withdrawal note beside draft ADV-2026-12-20-05.
