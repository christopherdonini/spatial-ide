VERDICT: FAIL — item 90's Amendments 4 and 5 at main @ 7bd2a70f940ce303fca2fcef3d10cf9dafb75576 (tests read at cut/item-90-area-comparisons-a-row-whose-stored-box-holds-nan @ c48e73a9faf8b169da28111aab9691fec8a2ca67), the architect's narrow read; amendment 5 items hold 8 of 8; amendment 4 holds; new tests buildable 6 of 6, main lines follow 6 of 6; M1 M3 M4 red 3 of 3; old rule still rests 4 places; posture (a) changes nothing (b) changes nothing (c) changes nothing; draft -09 sentences holds 17 of 24; amendments proposed 1

**What the FAIL means.** The design, the six new tests, their "Main" lines and the mutation rows all hold. The verdict fails on two Evidence findings, and both are fixed by words alone:
- **F1:** no invalidator covers the guards E1, E2, E4, K1, K2 and E9 at the next R2.
- **F2:** W's words in Amendment 5, read as written, do not fit the trial's own files. The same words reach draft -09.

None of these words is the human's. Under AUTONOMY §31 (wording blocks), proposed Amendment 6 below can be appended in these exact words with no re-read. It must be appended before R2 runs again.

## Check 1: Amendment 5's items, then Amendment 4

**Item 1 (the reason): holds, with a wording defect (F2).** W, as the trial probe computes it, fits all 38 cases and file N's q2 to q6.

trial report (sections 4 and 6):
```
| X | a1 | ALL (1-18) | 9, 18 | 9, 18 | 9, 18 | yes |
| X | a4 | 16 | 9, 18 | none | none | yes |
| X | a5 | ALL (1-18) | 9, 18 | 9, 18 | 9, 18 | yes |
| X | a6 | (empty) | 9, 18 | none | none | yes |
| X | a1 | 1-8, 10-17 | none | none | yes | yes |
| K | k1 | 0, 1, 2, 4-14 | none | none | yes | yes |
| k1 | ALL (0-15) | 16 | covering-bbox-intersects | 3, 15 | 3, 15 | yes |
2. The row-group question W left open: a2, a3, b2, k3 and k4 each meet every sound box of their own row group and not of the file. With no setting, no NaN row was delivered for any of them in any way, including through `viewport_query` and an export for k3 and k4. The NaN row's own group is not what decides; the file-wide condition is.
```

trial report, section 2 (the probe's rule):
```
fn w_rule(rows: &[Row], a: &Bbox) -> bool {
    let nn = |i: usize| rows.iter().map(move |r| r.b[i]).filter(|v| !v.is_nan());
    nn(0).fold(f64::NEG_INFINITY, f64::max) <= a.xmax
        && nn(2).fold(f64::INFINITY, f64::min) >= a.xmin
        && nn(1).fold(f64::NEG_INFINITY, f64::max) <= a.ymax
        && nn(3).fold(f64::INFINITY, f64::min) >= a.ymin
```

covering probe of 2026-12-16, file N:
```
PROBE|  stored id=0 struct_is_null=false xmin=2600000.0 ymin=1200000.0 xmax=2600300.0 ymax=1200300.0
PROBE|  stored id=1 struct_is_null=false xmin=nan ymin=1200000.0 xmax=2601300.0 ymax=1200300.0
- q2 [2599500, 1199500, 2601800, 1200800]: streamed [0,1], true [0,1]. The NaN row is not left out here.
- q3 id 1 (NaN) [2601100, 1200100, 2601200, 1200200]: streamed [], true [1].
- q5 id 1 contains-row [2600950, 1199950, 2601350, 1200350]: streamed [], true [1].
- q4 control only [2599950, 1199950, 2600350, 1200350]: streamed [0,1], true [0]. The NaN row is streamed although it does not meet the area.
```

How the five areas of file N come out (my arithmetic; the stored numbers are: largest smallest x 2600000, smallest largest x 2600300, largest smallest y 1200000, smallest largest y 1200300):
- **W fits all five:**
  - q2 and q4 pass all four comparisons, and the row was streamed.
  - q3 and q5 fail on the smallest largest x (2600300 is less than 2601100 and less than 2600950), and the row was not streamed.
  - q6 fails, and the row was not streamed.
- **The old rule mispredicts q3 and q5:** 2600000 lies left of each right edge, and row 1's other three values meet each area, so the old rule predicts the row delivered; it was not. Amendment 5's claim that q3 and q5 contradict the old rule holds.
- **No test area of E1, E2, E4, K1 or K2 is met by every stored number** (E1's areas in `smallest_areas`, K1's in `area()`), so all five being green on main follows from W.

**F2.** Each trial file holds two NaN rows (X ids 9 and 18, Y ids 9 and 18, K ids 3 and 15).
- Read literally, "every other stored box in the file meets" counts the other NaN row's box, and that box meets no area (NaN is not at or below any edge). On that reading W predicts no delivery for a1, a5, b1 and k1, which all four contradict.
- W fits only on the reading that leaves NaN out: the probe's `w_rule` above, and ADV-2026-12-20-07 item 3, third bullet.

**Item 2 (§0): holds, with a Documentation finding.**
- D-10 and H1 stand. Way 3 under the setting delivered no NaN row on files of four row groups.
- "in every filed run" is wider than its proof: the 2026-12-16 probe recorded ids only, no plans. Its section is headed "QUERIES (area as xmin, ymin, xmax, ymax; streamed ids; ids the true polygons meet; end)".
- The plans that do exist support "together or not at all":
```
PLAN file=X area=a4 setting=none | FILTER operator=no | filter in scan=yes | empty result=no | scan rows=1 of 18 file rows
PLAN file=X area=a1 setting=none | FILTER operator=no | filter in scan=no | empty result=no | scan rows=18 of 18 file rows
```
  - a4's right edge (400) lies past every stored smallest x (340), yet its filter stayed and the NaN rows were left out. One comparison was not dropped alone.

**Item 3 (§3): holds in substance, subject to F2's wording.** It has two Documentation defects:
- "the other cases ran through the engine's area query" does not fit way 3. The report's own line:
```
- The harness uses the product's interface: ways 1 and 2 use `Dataset::stream_with_cancel`, way 4 uses `SkpHost::viewport_query` with the data plane's source, and way 5 uses `publish_unguarded`. Way 3 composes the statement by hand outside the stream, as the brief ordered, and its ids are compared with way 1's.
```
- "Change 2's other bullets stand" leaves §3, change 2's last bullet standing, and it is now untrue (check 4).
- The new "loss" bullet holds by design: a5 holds row 9, and under the setting a5 delivered 1-8 and 10-17. E6's a5 tests it through the stream.

**Item 4 (the new tests): holds.** See check 2.

**Item 5 (how the first five read): holds as worded, with a gap (F1).**
- The guards' new expectation ("expected green on main and green after") is under no invalidator, and neither is E9's prediction. Form §5:
```
2. E1, E2, E4, K1 or K2 green on main: a prediction failed, recorded as a deviation (class 2) before anything else;
4. an existing test changes its outcome, read against main's CI run at the build branch's merge base;
```
  - Invalidator 4 reaches only existing tests.
  - Item 5 moves invalidator 2 onto E6, E7, E8, K4 and K5.
- So a guard red on main at the next R2 would contradict W and stop nothing. Draft -09 item 4's last sentence relies on such a stop.

**Item 6 (mutations): holds.** See check 3. No other row (M2, M5 to M9) names E1, E2, E4, K1, K2 or E9. Reading each mutation against those tests, none turns them red.

**Item 7 (R2 runs again): holds.** The ceilings stand. The worker's report:
```
- Numstat B...HEAD: engine/src/stream.rs 298 (ceiling 450, tests only so far), engine/tests/nan_box_area_rows.rs 574 (800), kernel/tests/nan_box_area_rows_skp.rs 354 (600). No other file.
```

**Item 8 (the human's answer): holds.** It is procedural and matches ADV-2026-12-20-08 item 4.

**Amendment 4: holds against the worker's report.** Items 1 to 3 match it line for line:
```
| E4 `an_area_with_a_filter_on_a_nan_free_float_column_leaves_out_a_nan_box_row` | same | ok on both streams | red on both; MISMATCH |
| K2 | same | ok | red; MISMATCH |
| U5 | w-12-r2-u5.log | FAILED | red; as predicted |
- Invalidator 8 (K3 red) did not fire. Invalidator 1 (E3 or E5 red) did not fire.
- Not done: step 5 (commit 2), R3, R5, R4 (M1 to M9), step 9, step 10 (publish), and the end floor check.
```
- Item 4 (K2's extent) holds: K2's area is x offsets 300 to 400. The largest stored smallest x that is a number is 330. Rows 3 and 15 have largest x 501 and 601, smallest y 10 and largest y 11, so both meet it on their other three values.
- Item 4's first line names class 2, as invalidator 2 requires.

## Check 2: E6, E7, E8, E9, K4 and K5

All six can be built from the tests-only commit's helpers. engine/tests/nan_box_area_rows.rs gives:
```
fn bbox(xlo: f64, ylo: f64, xhi: f64, yhi: f64) -> Bbox {
fn smallest_groups(axis: Axis) -> Vec<Vec<Feat>> {
fn run_areas(
```
kernel/tests/nan_box_area_rows_skp.rs gives:
```
fn delivered_ids(path: &Path, area: [f64; 4]) -> Vec<u64> {
fn export(path: &Path, dir: &Path, query: ViewportQuery) -> (usize, serde_json::Value, Vec<u64>) {
```
- **Expected rows:** `meets` gives them for E6 to E9, since a NaN smallest value fails `le`. That yields every sound row, and for E9 the four sound rows of the row group.
- **Ceilings (my estimate):** about 100 more lines in the engine file (574 + about 100, against 800) and about 50 in the kernel file (354 + about 50, against 600).

Each "Main" line follows from the trial:
- **E6:** way 1, a1 and a5, ALL delivered, so red. a5 holds row 9 (x 600, y 10).
- **E7:** way 1, b1, ALL delivered, so red.
- **E8:** way 2, a1 under `f > 0` on a fresh dataset, both streams ALL, so red on both. This is E4's file and filter. main's `prepare_float_filter` runs the check and then RESET, so both streams run with no setting.
- **E9:** way 1, a2, a3 and b2, which delivered 5-8, 14-17 and 5-8, so green.
- **K4:** way 4, k1, ALL delivered, so red. K4's area is the same as k1 (`k_area(0.0, 0.0, 400.0, 20.0)`). Its expected ids are 0 to 2 and 4 to 14, which are 14 ids.
- **K5:** way 5, k1, 16 carried, so red. K5 expects 14 carried.

The same files are confirmed: the probe copied `smallest_groups` and `write_fixture` unchanged (trial report section 2).

## Check 3: M1, M3 and M4 (by reading)

- **M1** (no `AREA_SETTING_SET` anywhere):
  - E6, E7, K4 and K5 have no filter (case (c)) and run as on main, so they are red by W.
  - E8 runs the main path in both streams, so it is red.
  - U2 is red as before.
- **M3** (the RESET at step 4 of case (d)):
  - E8's first stream pays the check of f. Step 4 then runs the RESET, the statement runs with no setting, and stream 1 is red.
  - Stream 2 finds the fact and takes case (c), so it stays green.
- **M4** (case (c) does nothing once a float column is known):
  - E8's second stream runs with no setting, so it is red.
  - Stream 1 takes case (d) and runs `AREA_SETTING_SET`, so it stays green.
- So 3 of 3 turn their new rows red. Amendment 2 item 4's names-every-stream check makes the stream that differs visible.

## Check 4: places still resting on the old rule (4)

1. **Form §3, change 2, its last bullet.** Amendment 5 item 3 leaves it standing, and it is now untrue: way 5 ran an export, and the first "Before" bullet rests on the trial run.
```
   - The "before" conditions rest on the second NaN reading's section 1, a reading; no export of such a file has been run. K2 and K3 run one.
```
2. **Amendment 1 item 3.** Item 105's words are decided "on what E4 and the build show". E4 was chosen as the discriminating test under the old rule. It is now green on both, and E8 discriminates.
3. **The 2026-12-19 reading, section 2's table.** The row for a stored smallest y reads "As for xmin". The custodian's note supersedes only the xmin row.
4. **The same reading, section 4's paragraph "What has not been run".** It says no export has been run and that the "today" conditions rest on the plan-time step. The note supersedes only the paragraph headed Today.

Everything else that rested on the old rule is reached by Amendment 5: §0 D-12, §3 change 1, the first "Before" bullet, §4's Main lines, §5's Predictions and invalidator 2, and Amendment 2 item 9. ADR-021's Notes do not rest on it.

## Check 5: Posture

Posture (a): changes nothing. Amendments 4 and 5 add tests and record words. No admission, allowlist, `CONFIGURE_SQL` or engine-written text changes.
Posture (b): changes nothing. No ticket, frame or field changes; K4 and K5 use `viewport_query` and `publish_unguarded` as they stand.
Posture (c): changes nothing. No command, shell file or `capabilities/` file is touched.

## Check 6: Draft ADV-2026-12-20-09 (24 sentences; none is the human's wording)

- Item 1, sentence 1 (I take the change…): holds.
- Item 1, sentence 2 (It concerns a file…): holds.
- Item 1, sentence 3 (Today … only when the view meets the stored box of every other feature in the file): **untrue.** It leaves out the feature's own three values, and the file's other NaN features' boxes make the condition false on k1, the only export evidence. Words: "Today an export of the Current view carries such a feature only when the view meets the stored box of every feature in the file, that feature's own included, a value that is not a number counting as no limit on its side."
  - Checked against: `w_rule`, which leaves NaN out of the folds over every row, the NaN rows included; 38 of 38; file N, 5 of 5.
- Item 1, sentence 4 (It then carries every feature…): **untrue as worded.** It follows sentence 3's incomplete condition, and does not hold when the feature's own values miss the view. Words: "It then carries every feature of the file, such features too, whether or not the view holds them."
  - Checked against: way 5 k1, 16 of 16; way 1 a1, a5 and b1, ALL.
- Item 1, sentence 5 (For every other view it leaves the feature out…): holds (a6, k3, k4, q3, q5).
- Item 1, sentence 6 (After the fix … whatever the view): holds, as the declared change.
- Item 1, sentence 7 (So an export that carries such a feature today…): holds.
- Item 1, sentence 8 (Both hold for files written the way…): **cannot say.** It is wider than the evidence, and wider than the form's own limit ("on the files §1 names", Amendment 2 item 10). Words: "Both rest on small files of at most four row groups, written the way the piece's tests write them, and on the DuckDB the app bundles now."
  - Checked against: the trial files X, Y and K (4 groups each); file N (one group); E1 to E5 (4 groups); libduckdb per ADR-021's Note of 2026-12-19.
- Item 1, sentence 9 (Files written by other programs are not tested.): holds.
- Item 1, sentence 10 (…largest x or largest y is carried and left out as today.): holds. Under W the dropped-comparison case delivers such a row both before and after; E3 is the guard.
- Item 1, sentence 11 (That part belongs to a later piece.): holds (the form's Out of scope).
- Item 1, sentence 12 (Whole dataset carries every such feature…): holds. K3 is green on main, and `build_sql` enters the area arm only when `q.bbox` is `Some`.
- Item 1, sentence 13 (`publish-bundle` with `--bbox`…): holds. In kernel/src/bin/publish-bundle.rs, `--bbox` gives `bbox: Some(b), bbox_crs: None`.
- Item 1, sentence 14 (Given `--limit`…): holds. `build_sql` appends the order clause and then `LIMIT`, and the publish plan orders by the identity's column.
- Item 2, sentence 1 (Nothing in the app says…): holds (§10: no shell change; §5: every message text unchanged).
- Item 2, sentence 2 (KNOWN-LIMITATIONS says it…): **cannot say.** It is unclear what "it" refers to, and the form commits item 90's words only to the cross-version point (§11). Words: "KNOWN-LIMITATIONS item 90 takes new words at the merge, the advisor's, and they say what item 3 below says."
  - Checked against: §11, the KNOWN-LIMITATIONS bullet.
- Item 3, sentence 1 (Two bundles…): holds (§3 change 3; K2 and K5 assert the same manifest operation).
- Item 4, sentence 1 (What an export does today was run on 2026-12-20…): holds (trial run at cb861719).
- Item 4, sentence 2 (One such file was exported through the kernel for three views.): holds (way 5: k1, k3, k4).
- Item 4, sentence 3 (The other cases went through the engine's area query…): **untrue.** Way 3's 22 cases, including every case under the setting, ran outside the engine. Words: "The other cases went through the engine's area query, which the export uses, or through a statement of the same shape run outside the engine; that statement is the only way the fix's setting was tried, since the fix is not yet built."
  - Checked against: trial report section 2's harness line; section 4's way 3 tables; Amendment 4 item 3.
- Item 4, sentence 4 (The app itself was not run.): holds.
- Item 4, sentence 5 (The piece's first test had expected … to carry it…): **untrue as worded.** K2 asserts the row absent; it was the form's prediction that expected the export to carry it. Words: "The piece's form had predicted that today an export of a view beside such a feature carries it; the piece's test of that export found that it does not, and the words above are corrected from that."
  - Checked against: §4 K2's "Main: red"; Amendment 4 item 1; the K2 doc comment ("beside both NaN rows").
- Item 4, sentence 6 (The piece's tests run the export again, before and after the fix.): holds (K2, K3 and K5 at R2 and R3).
- Item 4, sentence 7 (If they show otherwise, the build stops…): **cannot say** (F1). It holds as written once proposed Amendment 6 item 5 is appended. If that item is not taken, words: "If the export's tests show otherwise for a view that meets every feature's stored box, or for the Whole dataset, the build stops and it comes back to me before the piece merges."
  - Checked against: K5 under invalidator 2 (Amendment 5 item 5); K3 under invalidator 8; the route to the human in Amendment 2 item 9.

## Findings

- **F1. Evidence; blocks the restart of the build** (it must be in place before R2 runs again). The guards E1, E2, E4, K1 and K2, and E9's prediction, are under no invalidator (form §5, invalidators 2 and 4; Amendment 5 item 5). Fix: proposed Amendment 6 item 5.
- **F2. Evidence; blocks; fixed by words.** As written, W's "every other stored box in the file meets" is contradicted by a1, a5, b1 and k1, because each file has a second NaN row. It reaches §3 change 2's "Before", which the human is asked to take (Amendment 5 items 1, 3 and 5; draft -09 item 1, sentences 3 and 4). Fix: proposed Amendment 6 item 1, and the draft words above.
- **F3. Documentation, must-fix before the merge.** Amendment 5 item 2's "every filed run" (the 2026-12-16 probe recorded no plan), and item 3's "engine's area query" (way 3 ran outside the engine). Fix: proposed Amendment 6 items 2 and 3.
- **F4. Documentation, must-fix before the merge.** Two places in the form still rest on the old rule: §3 change 2's last bullet, and Amendment 1 item 3's E4 (check 4, places 1 and 2). Fix: proposed Amendment 6 items 4 and 6.
- **F5. Documentation, must-fix before the merge** (a record line for the custodian, under ADV-2026-12-20-08 item 7). The note beside the 2026-12-19 reading should also name, as superseded by Amendment 5 items 1 and 3, the section 2 table's row for a stored smallest y and the section 4 paragraph "What has not been run".
- **F6. Draft -09.** Seven sentences are marked untrue or cannot say. Under ADV-2026-12-20-08 item 6 this brings a new draft id. This is the designed outcome of this read, not a separate block.
- **Correctness:** no code finding. Nothing in Amendments 4 and 5 changes product code, §2, §8 or §7.

## Proposed amendment (exact text, appended after Amendment 5; the advisor's to commit)

```text
### Amendment 6

Made after the results of R2 on main and of the trial run were seen, and after the architect's narrow read of Amendments 4 and 5 (state/consults/gates/2026-12-20-item-90-area-comparisons-a-row-whose-stored-box-holds-nan-form-gate-architect-3.md). It edits no prediction. A correction round; its superseded index ends it.

1. Wherever Amendment 5 says that every other stored box in the file meets an area or an extent (items 1, 3 and 5, and the test names of item 4), it reads: every stored value in the file that is a number meets its side of the area, the NaN row's own three included: every stored smallest x at or left of the area's right edge, every stored largest x at or right of its left edge, every stored smallest y at or below its top edge and every stored largest y at or above its bottom edge. Each file of the trial run holds two NaN rows, so a reading that counts the other row's box as not meeting the area contradicts a1, a5, b1 and k1; these words are ADV-2026-12-20-07 item 3's third bullet and the trial run's `w_rule` (state/consults/2026-12-20-item-90-nan-box-area-trial-run-tester-report.md, section 2).

2. Amendment 5 item 2's "in every filed run" reads: in every filed run whose plans were recorded. The probe of 2026-12-16 recorded ids only.

3. Amendment 5 item 3's "the other cases ran through the engine's area query" reads: the other cases ran through the engine's area query or, in way 3, through a statement of its shape outside the engine, the only way run under the setting.

4. §3, change 2's bullet on what the "before" conditions rest on reads: the first "Before" bullet rests on the trial run (Amendment 5 item 1), whose way 5 exported one such file for three extents; the second rests on the second NaN reading's section 1 and on E3, and no export of a file with NaN as a stored largest value has been run. K2, K3 and K5 run an export.

5. §5 gains invalidator 9: E1, E2, E4, E9, K1 or K2 red, on main or after, stops the build and goes to the advisor, since W (Amendment 5 item 1) or the design under it is then contradicted. A K1 or K2 case goes on to the human before the merge, as Amendment 2 item 9 has it for K5.

6. Amendment 1 item 3's "on what E4 and the build show" reads: on what E8 and the build show.

Superseded index: Amendment 5's words "every other stored box in the file meets" and their variants (by item 1 here); Amendment 5 item 2's "in every filed run" (item 2); Amendment 5 item 3's "the other cases ran through the engine's area query" (item 3); §3, change 2's bullet beginning "The "before" conditions rest on" (item 4); Amendment 1 item 3's "E4" (item 6).
```

## Files read

At D:/wt/read-main-7bd2a70f:
- governance/forms/engine/NAN-IN-A-STORED-BOX-LEFT-OUT-OF-AN-AREA-FULL-PREREGISTRATION.md, whole.
- state/directives/2026-12-20-advisor-ruling-adv-2026-12-20-08-item-90s-trial-run-taken-amendment-5-records-the-reason-and-six-tests-the-design-kept-draft-09-replaces-05.md, whole.
- state/directives/2026-12-20-advisor-ruling-adv-2026-12-20-07-item-90s-stop-stands-amendment-4-records-the-deviation-one-trial-run-by-the-tester-draft-05-withdrawn.md, whole.
- state/consults/2026-12-20-item-90-nan-box-area-trial-run-tester-report.md:
  - its first lines and sections 1 and 2, the engine probe code included;
  - sections 3 to 11 whole;
  - the custodian's filing note.
- state/consults/2026-12-16-covering-value-fault-probe-tester-report.md: lines 1 to 115 (files, queries, reading, departures).
- state/consults/gates/2026-12-20-item-90-area-comparisons-a-row-whose-stored-box-holds-nan-build-worker-report.md, whole.
- state/consults/2026-12-19-item-90-area-comparisons-a-row-whose-stored-box-holds-nan-architect-reading.md: sections 2 to 7, the files list and the custodian's note; section 1 by grep only.
- state/consults/2026-12-20-advisor-draft-adv-2026-12-20-09-for-the-humans-approval-item-90s-change-to-what-a-current-view-export-carries-not-the-humans-words.md, whole.
- engine/src/stream.rs:
  - `build_sql`, its start through the area arm's head;
  - the float-filter constants, `FloatFilter` and `prepare_float_filter`;
  - the start of `check_nan`;
  - grep for the `LIMIT` and order clause.
- kernel/src/bin/publish-bundle.rs: grep for bbox, limit and ViewportQuery.
- docs/PREREGISTRATION-TEMPLATE.md: amendment classes 1 to 7, and the class 9 line by grep.
- docs/adr/ADR-021-row-filter-on-viewport-query.md: Note headings, and the Note of 2026-12-19, items 1 to 3.

At D:/wt/i90-build-1220 (c48e73a9):
- engine/tests/nan_box_area_rows.rs, whole.
- kernel/tests/nan_box_area_rows_skp.rs, whole.
- engine/src/stream.rs: grep of the test module's U-test names only.

REPORT PATH: state/consults/gates/2026-12-20-item-90-area-comparisons-a-row-whose-stored-box-holds-nan-form-gate-architect-3.md

No call was refused.

---

*Custodian's filing note (2026-12-20): the architect's narrow read of Amendments 4 and 5 (ADV-2026-12-20-08 item 5), whole as it arrived, its lines without the two-space indent the message frame adds (24141 bytes, sha256 31f99a7daa6415662f52a12f22d6ec962b4b14076c5a5d094dc3ce2a5cb4e9fa). The architect a112b1be9638d7a45, claude-opus-5-5 alone by the facts script, Read and Grep only, its calls from 2026-12-20T07:33:36Z to 2026-12-20T07:43:49Z; no call names the main checkout. It read main at 7bd2a70f940ce303fca2fcef3d10cf9dafb75576 in a read checkout and the tests-only commit c48e73a9faf8b169da28111aab9691fec8a2ca67 in its worktree. The custodian's check of its excerpts against the files it names (the form, the trial run's report, the probe report of 2026-12-16, the build worker's report, and the two test files at the tests-only commit): 37 non-empty lines in 11 plain fences: 37 appear byte for byte as whole lines of those files, none in none of them. Its verdict is FAIL and it marks seven sentences of the advisor's draft ADV-2026-12-20-09 otherwise than holds, so it went to the advisor at once (ADV-2026-12-20-01 item 5); the advisor rules once on both reads, with one Amendment 6 and a new draft id. Its words on AUTONOMY section 31 are its own, not a ruling.*
