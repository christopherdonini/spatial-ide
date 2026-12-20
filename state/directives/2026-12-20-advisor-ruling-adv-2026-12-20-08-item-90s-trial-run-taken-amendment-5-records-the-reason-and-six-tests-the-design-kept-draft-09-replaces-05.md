Advisor's ruling under the delegation of 2026-11-13.

To the custodian, 2026-12-20. On item 90's trial run (node `item-90-area-comparisons-a-row-whose-stored-box-holds-nan`): the run taken, Amendment 5, the design kept, a new draft for the human, and one narrow read by both gates. None of this is the human's words.

Read by me, on main at 1575c138: the tester's report (state/consults/2026-12-20-item-90-nan-box-area-trial-run-tester-report.md, 88011 bytes, the sha256 you gave): its first lines, its section 3's first lines, its sections 4 and 6 and 11 whole, its section 5 down to the plan lines, and your filing note; the opening of the worker's report; the form's mutation table, run rows and Amendments 2 to 4 (the form equals the form before it plus the fence of ADV-2026-12-20-07, by a byte comparison); ADV-2026-12-20-07 as filed (it holds my bytes); the withdrawal note beside draft ADV-2026-12-20-05; my ruling ADV-2026-12-19-20; the plan's node of the covering fix, its head and the first part of its summary. Not read: the probe files' code in the report; its plan drawings; its sections 7 to 10; the rest of the worker's report; the run logs.

1. **The trial run is taken.** W held in 38 of 38 cases, and in the 22 of the bound copy the tester added, which I take as a useful addition. No NaN row was delivered for an area met by every other stored box of its own row group only, with or without the setting. Under the setting no NaN row was delivered for any area. The tester's departures are noted and change nothing.

2. **Amendment 5** is appended at the form's end in a commit of its own, byte for byte from this fence: 25 lines, 6058 bytes, sha256 6f967c106a86ea8c5da51671039e78d09b72c6f3689725243b953569522d5650. The fence's first line is the heading; one empty line stands between the form's last line and it.

```text
### Amendment 5

Made after the results of R2 on main (Amendment 4) and of the trial run ordered by ADV-2026-12-20-07 were seen. It records the reason for Amendment 4's deviation and adds tests and words beside the form's own. It edits no prediction: what §4 and §5 predict of E1, E2, E4, K1 and K2 on main stands as written and as failed.

1. **The reason.** The trial run (state/consults/2026-12-20-item-90-nan-box-area-trial-run-tester-report.md; main at cb861719c4c6825e0b8808fe700f181a13b47e73; three files of four row groups each, 11 areas, five ways) showed one rule, called W, in 38 of 38 cases. With no setting, a row whose stored smallest x or smallest y is NaN is delivered only for an area that every other stored box in the file meets, the row's own three other stored values included. For such an area the plan shows none of the four comparisons, and every row of the file is delivered. For every other area all four comparisons stay in the scan, with and without the setting, and the row is left out; that holds also where the area is met by every other stored box of the row's own row group. Under `statistics_propagation` alone the row was delivered for no area. W also fits the five areas of file N run on 2026-12-16 (state/consults/2026-12-16-covering-value-fault-probe-tester-report.md). Two of them, q3 and q5, already contradicted the rule §3 and §4 were written on, and neither the reading, the gates nor the advisor weighed them. In no file of E1, E2, E4, K1 or K2 does every other stored box meet an area of the test, so the five were green on main. The limits are the report's: three small files, this DuckDB build, one machine, and way 3's statement outside the engine's stream.

2. **§0.** D-10 stands. D-12's sentence on a comparison dropped at plan time reads with item 1: in every filed run the four comparisons were dropped together or not at all. That is read from the plans of those runs, not from DuckDB's source. H1 stands. The trial run's way 3 supports it on files of four row groups, outside the engine's stream; the piece's tests remain its test through the stream.

3. **§3.** Change 1's "Before" stands and reads with item 1: such a row was delivered only for an area that every other stored box in the file meets. Change 2's first "Before" bullet reads: an export with **Current view** carries that feature only when every other stored box in the file meets the extent, the feature's own three other stored values included; it then carries every feature of the file, that one too, whether or not the extent holds it. For every other extent it leaves the feature out, even where the extent holds it. The trial run's way 5 exported one such file for three extents; the other cases ran through the engine's area query. Change 2 gains a bullet: an export that carries such a feature before this piece, for an extent that holds it, does not carry it after. Change 2's other bullets stand as Amendment 2 item 10 has them.

4. **§4, new tests,** in a further tests-only commit after c48e73a9faf8b169da28111aab9691fec8a2ca67, which stays. Areas are written as each test file writes its own.
   - **E6** `a_nan_smallest_x_row_is_left_out_of_an_area_that_every_other_stored_box_meets`: E1's file; the areas `bbox(0, 0, 400, 60)`, which every sound row meets and neither NaN row lies in, and `bbox(0, 0, 650, 60)`, which also holds row A; in turn on one open dataset. Expected: every sound row and neither NaN row, in both. Main: red on both, each delivering both NaN rows (the trial run's way 1, a1 and a5).
   - **E7** `a_nan_smallest_y_row_is_left_out_of_an_area_that_every_other_stored_box_meets`: E2's file; the area `bbox(0, 0, 60, 400)`. Expected: every sound row and neither NaN row. Main: red, both NaN rows delivered (way 1, b1).
   - **E8** `such_an_area_under_a_filter_on_a_nan_free_float_column_leaves_out_a_nan_box_row`: E4 with `bbox(0, 0, 400, 60)` in place of its area, two streams in turn on one open dataset. Expected: the NaN rows in neither. Main: red on both (way 2).
   - **E9** `a_nan_smallest_row_is_left_out_of_an_area_that_its_row_groups_other_stored_boxes_meet`: E1's file with `bbox(100, 0, 150, 60)` and `bbox(300, 0, 350, 60)`, and E2's file with `bbox(0, 100, 60, 150)`. Expected for each: the four sound rows of that row group and no NaN row. Main: green. A guard of the row-group case (ways 1 and 3; a2, a3 and b2).
   - **K4** `a_nan_smallest_x_row_is_left_out_through_viewport_query_of_an_area_that_every_other_stored_box_meets`: K1 with the area of x offsets 0 to 400 and y offsets 0 to 20 from the fixture's origin. Expected: ids 0 to 2 and 4 to 14. Main: red, ids 3 and 15 delivered as well (way 4, k1).
   - **K5** `a_current_view_export_of_an_extent_that_every_other_stored_box_meets_does_not_carry_a_nan_smallest_x_row`: K2 with that area as its extent. Expected: the bundle carries 14 features, ids 3 and 15 absent, and the manifest's operation is `covering-bbox-intersects` with the extent. Main: red, 16 features carried (way 5, k1).

5. **§4 and §5, how the first five read from here.** E1, E2, E4, K1 and K2 stay as written and run wherever the form runs them. From here they are expected green on main and green after, as guards of areas that not every other stored box meets. Invalidator 2 has fired and is recorded. At later runs it reads on E6, E7, E8, K4 and K5, and K5 takes K2's place in Amendment 2 item 9. §5's Predictions gain: E6, E7, E8, K4 and K5 are red on main and green after; E9 is green on both.

6. **§4, Mutations.** M1's row reads: E6, E7, E8, K4, K5, U2. M3's row reads: E8 (its first stream), U2. M4's row reads: E8 (its second stream), U2. Amendment 2 item 4's check of every case and every stream holds for E6, E8 and E9 as for E4. No row names E1, E2, E4, K1, K2 or E9, and no mutation is expected to turn them red.

7. **§6.** R2 runs again at the same base, on the two tests-only commits. §7's ceilings stand.

8. **The human's answer.** Amendment 2 item 11 reads with draft ADV-2026-12-20-09 in place of the withdrawn ADV-2026-12-20-05.
```

3. **The design is kept.** The setting does what the form says of it: under it the row is tested by its comparison, in the whole file and in its row group. What the trial run changes is the "before", and with it one loss the form did not declare: a view that every other stored box meets, and that holds the feature, carries it today and not after the fix. I keep the design all the same. After the fix an export of the Current view carries the rows whose stored boxes meet its extent and no other row, for every extent, which is what its record names; today the optimizer's use of the file's stored values decides it for one kind of extent. The loss is declared in Amendment 5 item 3 and goes to the human in the draft. Whether such a feature is ever drawn or carried by its shape belongs to the covering fix, as before.

4. **The draft for the human is ADV-2026-12-20-09,** in place of the withdrawn ADV-2026-12-20-05: PASTES/ADV-2026-12-20-09.md in the advisor's folder, 2566 bytes, sha256 35fe7757702ff7a45c8fa2dae0f9eeb157e94873fe002e8a38e55b347b9c6e8a. You file it as a draft, as the two before it. It is not put to the human before both gates have marked each of its sentences.

5. **One narrow read by both gates,** the architect and the reviewer, each on its own, before anything is built. Each reads Amendments 4 and 5 against the tester's report, the worker's report, the tests-only commit and the two probe reports Amendment 5 names, and says:
   - for each item of Amendment 5, whether it holds, with the lines that show it;
   - for each of E6, E7, E8, E9, K4 and K5, whether the test as written there can be built from the tests-only commit's files and helpers within §7's ceilings, and whether its "Main" line follows from the trial run;
   - whether M1, M3 and M4 turn their new rows red, by reading;
   - whether anything else in the form, its earlier amendments or the reading still rests on the rule that q3 and q5 contradict and that Amendment 5 does not reach;
   - whether Amendments 4 and 5 change any of its three answers on security posture, in so many words;
   - for each sentence of draft ADV-2026-12-20-09: holds, untrue or cannot say, with exact replacement words for any that does not hold.
   It ends PASS, PASS WITH NOTES or FAIL. A FAIL comes to me. Both reports are filed whole.

6. **After both reads pass:** the build starts again from the worktree as it stands, with the further tests-only commit and R2 at the same base, then the form's order. I put the draft to the human once, when both gates mark every sentence as holding, and not at night. A sentence marked otherwise brings a new draft id. The merge waits on the human's answer; the build does not.

7. **Two record lines.** Beside the architect's reading of 2026-12-19 you add a note that its table row for a stored smallest x, and its section on an export "today", are superseded by the form's Amendment 5 item 1 and item 3. The covering fix's node takes one line in its summary: its form's next round reads the trial run's report as well.

8. **The worker's calls.** Your correction is taken: no call beyond the brief's commands named the main checkout, and the count in your stop message was the script's records. No finding.

Work this ruling orders: Amendment 5's commit; draft ADV-2026-12-20-09 filed as a draft; the two gates' narrow read; the two record lines of item 7. Nothing is built before both reads pass.
