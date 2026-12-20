VERDICT: PASS — item 90's Amendment 6 at 31165bc5, the reviewer's short read: bytes equal; own findings closed 4 of 4; items not in own words hold 8 of 8; W fits 38 of 38 trial cases; invalidator 9's list matches; posture (a) changes nothing (b) changes nothing (c) changes nothing; draft -11 sentences holds 24 of 24; amendments proposed 0 (main @ 31165bc5837007509abf1ff2e4488b7529bbe2dc)

Reviewed: the detached read checkout D:/wt/read-main-31165bc5 at 31165bc5837007509abf1ff2e4488b7529bbe2dc (main). Every script and output is in D:/wt-data/i90form-gate-1220/r4, numbered r4-01 to r4-17. Every exit code was 0.

Sorted by AUTONOMY §22's verdicts:
- **Correctness:** no finding.
- **Evidence:** no finding.
- **Documentation:** no finding. There are three observations (O1 to O3, under Findings). None is a must-fix.

---

## Step 1. The bytes

Script: r4-01-bytes.mjs. Output: r4-02-bytes-out.txt. Exit 0.
- The script takes the ruling's one fence: the lines strictly between its two ``` markers, plus a final LF.
- It compares the form at HEAD with the form at 7bd2a70f, plus one LF, plus that fence.
- It also lists the commits that touched the form since 7bd2a70f, and the files HEAD changes.

Output (whole lines of r4-02):
```
fence10 lines=19 bytes=3627 sha256=79b1baf54ae6f9c2331b2b090086ed067115be7691488c118965a01fed1f86c5
PASS fence10 lines bytes sha equal the ruling figures
PASS working file equals committed blob at HEAD
form@7bd2a70f ends with LF: true
form@HEAD bytes=64604 sha256=7dcd3569a1cab95de5acf7d093867369bf66b54e4d4c4ccd948d405613c9deb1; form@7bd2a70f + LF + fence10 bytes=64604 sha256=7dcd3569a1cab95de5acf7d093867369bf66b54e4d4c4ccd948d405613c9deb1
PASS form@HEAD equals form@7bd2a70f + one empty line + fence10
form holds CRLF: false
commits touching the form since 7bd2a70f: 1 31165bc5837007509abf1ff2e4488b7529bbe2dc
PASS only HEAD touches the form since 7bd2a70f
HEAD files: governance/CUSTODIAN-QUEUE.json, governance/CUSTODIAN-QUEUE.md, governance/PLAN.yaml, governance/forms/engine/NAN-IN-A-STORED-BOX-LEFT-OUT-OF-AN-AREA-FULL-PREREGISTRATION.md, site/data/plan.json, site/index.html, state/CUT-STATE.md
RESULT PASS
```
- The bytes are equal, and the fence's figures equal ADV-2026-12-20-10 item 2's.
- In that commit the form changes only by its amendment. The six other files are the custodian's record files, which ADV-2026-12-20-10 item 8 allows.

## Step 2. My findings F1 to F4: closed 4 of 4

Script: r4-06-spans.mjs. Output: r4-07-spans-out.txt. Exit 0. It finds each span that Amendment 6 quotes in the form as it stood before Amendment 6, and names the heading and item above each hit.
```
A6.1: "every other stored box" occurrences=6 lines=3
   form line 416 under "### Amendment 5" item 1
   form line 420 under "### Amendment 5" item 3
   form line 430 under "### Amendment 5" item 5
A6.4: "The "before" conditions rest on" occurrences=1 lines=1
   form line 153 under "## §3. Changes declared, the export, the cost, the ADRs" item 2
A6.6: "on what E4 and the build show" occurrences=1 lines=1
   form line 352 under "### Amendment 1" item 3
A6.7a: "K1 crosses the kernel seam from `SkpHost`'s `viewport_query`, and K2 the publish seam from `PublishScope::to_query`'s shape" occurrences=1 lines=1
   form line 238 under "## §5. Predictions, invalidators, falsification, declared gaps" item 7
A6.7b: "which K2 and K1 cross" occurrences=1 lines=1
   form line 239 under "## §5. Predictions, invalidators, falsification, declared gaps" item 7
```
(The "item 7" printed for the two §5 spans is the last numbered line above them, invalidator 7. Both spans sit in the "Declared gaps" bullets, which come after it.)

**F1 (W's words): closed by Amendment 6 item 1.**
- The prose span occurs only in Amendment 5 items 1, 3 and 5, which are the items item 1 names. Item 4's test names carry the span with underscores, and item 1 keeps them.
- Its wording fits 38 of 38 cases (step 3).

Amendment 6, item 1:
```
1. Wherever Amendment 5 says that every other stored box in the file meets an area or an extent (items 1, 3 and 5, and the test names of item 4), it reads: every stored value in the file that is a number meets its side of the area, the NaN row's own three included: every stored smallest x at or left of the area's right edge, every stored largest x at or right of its left edge, every stored smallest y at or below its top edge and every stored largest y at or above its bottom edge. Each file of the trial run holds two NaN rows, so a reading that counts the other row's box as not meeting the area contradicts a1, a5, b1 and k1; these words are ADV-2026-12-20-07 item 3's third bullet and the trial run's `w_rule` (state/consults/2026-12-20-item-90-nan-box-area-trial-run-tester-report.md, section 2). On this reading W fits 38 of 38 of the trial run's cases. The test names of Amendment 5 item 4 stay as written.
```

**F2 (§3, change 2's stale evidence bullet): closed by Amendment 6 item 4.**
- The bullet it replaces occurs once, at §3 change 2.
- Item 4 says that the bullet was run (way 5, and R2's K2 and K3) and that K5 joins.

Amendment 6, item 4:
```
4. §3, change 2's bullet on what the "before" conditions rest on reads: the first "Before" bullet rests on the trial run (Amendment 5 item 1), whose way 5 exported one such file for three extents, and the build's R2 on main ran K2's and K3's exports; the second rests on the second NaN reading's section 1 and on E3, and no export of a file with NaN as a stored largest value has been run. K2, K3 and K5 run an export before and after this piece.
```

**F3 (§5 declared gaps name K1 and K2): closed by Amendment 6 item 7.**
- Both quoted spans occur once each, byte for byte, in the two "Declared gaps" bullets.

Amendment 6, item 7:
```
7. §5, declared gaps. In the bullet on the app not run, "K1 crosses the kernel seam from `SkpHost`'s `viewport_query`, and K2 the publish seam from `PublishScope::to_query`'s shape" reads: K1 and K4 cross the kernel seam from `SkpHost`'s `viewport_query`, and K2 and K5 the publish seam from `PublishScope::to_query`'s shape; of these, K4 and K5 are the ones red on main. In the bullet on `publish-bundle` and `slice-host`, "which K2 and K1 cross" reads: which K2 and K5, and K1 and K4, cross.
```

**F4 (Amendment 1 item 3 points at E4): closed by Amendment 6 item 6.**
- The span occurs once, in Amendment 1 item 3.

Amendment 6, item 6:
```
6. Amendment 1 item 3's "on what E4 and the build show" reads: on what E8 and the build show. E4 is green on main (Amendment 4), so it does not show the case.
```

F5 was the custodian's record line, outside F1 to F4. ADV-2026-12-20-10 item 7 orders it.

## Step 3. Items not in my own words: 8 of 8 hold

I counted eight places not in my own words:
- items 1 (the architect's part), 2, 3, 4 (the architect's bullet), 5 and 6 (both gates' words);
- the superseded index;
- the opening paragraph, which the advisor assembled. This is the "other" item I found.

**Item 1 (the architect's part): holds.**

Script: r4-04-w-a6.mjs. Output: r4-05-w-a6-out.txt. Exit 0.
- The script parses only the trial report's own text: section 3's row-group statistics (the writer leaves NaN out, so the groups' extremes are the file's numeric extremes), its "holds NaN" rows and its AREA lines; then section 4's tables by way.
- It applies W in Amendment 6 item 1's words: the largest numeric stored smallest x at or left of the right edge, the smallest numeric stored largest x at or right of the left edge, and the same for y.
- It compares W with the trial's own `w_rule` print for each area, and with the NaN rows delivered in each of the 38 cases. It also tests the strict reading, in which the other NaN row's box counts as not meeting the area.

Output (whole lines):
```
NaN rows per file (section 3): {"X":[9,18],"Y":[9,18],"K":[3,15]}
cases parsed: 38 (no setting 27, under the setting 11)
W as Amendment 6 words it, no-setting cases: 27 of 27
under the setting, no NaN row delivered: 11 of 11
total as the trial counts (W today, none under the setting): 38 of 38
strict reading (other NaN row's box counts as not meeting): 27 of 38; misfits 11: 1:Xa1 1:Xa5 1:Yb1 2s1:Xa1 2s2:Xa1 3:Xa1 3:Xa5 3:Yb1 3:Kk1 4:Kk1 5:Kk1
areas whose cases the strict reading contradicts: a1, a5, b1, k1
PASS W as Amendment 6 words it fits 38 of 38, compared with the trial tables
PASS the strict reading is contradicted on exactly a1, a5, b1 and k1, as item 1 says
RESULT PASS
```
- All 11 areas agree with the trial's own `w_rule` print (r4-05: "AGREE" on each of the 11 area lines).
- **W fits 38 of 38: 27 cases with no setting by W's words, and 11 under the setting, where the form predicts no NaN row.** My count sentence ("W fits 38 of 38") holds as the trial counts it.
- The architect's clause "contradicts a1, a5, b1 and k1" holds exactly.

The `w_rule` side of "these words are … the trial run's `w_rule`" holds: its four folds are item 1's four clauses. From the trial report, section 2:
```
fn w_rule(rows: &[Row], a: &Bbox) -> bool {
    let nn = |i: usize| rows.iter().map(move |r| r.b[i]).filter(|v| !v.is_nan());
    nn(0).fold(f64::NEG_INFINITY, f64::max) <= a.xmax
        && nn(2).fold(f64::INFINITY, f64::min) >= a.xmin
        && nn(1).fold(f64::NEG_INFINITY, f64::max) <= a.ymax
        && nn(3).fold(f64::INFINITY, f64::min) >= a.ymin
```
- I did not re-read the ADV-2026-12-20-07 side of that clause; the brief's READ list leaves it out (O3). The clause is an attribution, not text marked verbatim. Both attempt-3 reads, which read ADV-07, identify W in this form with ADV-07 item 3. The architect-3 line:
```
- W fits only on the reading that leaves NaN out: the probe's `w_rule` above, and ADV-2026-12-20-07 item 3, third bullet.
```

**Item 2: holds.**
- The trial's 22 PLAN lines show the scan filter either absent or present (r4-13), and its row counts show that all four comparisons stay when it is present.
- For a4, the scan filter stayed although a4's right edge lies past every numeric stored smallest x, and only row 16 was scanned. A dropped xmin comparison would have let rows 9 and 18 through.

From the trial report, section 5:
```
PLAN file=X area=a4 setting=none | FILTER operator=no | filter in scan=yes | empty result=no | scan rows=1 of 18 file rows
PLAN file=X area=a1 setting=none | FILTER operator=no | filter in scan=no | empty result=no | scan rows=18 of 18 file rows
```

The other runs that recorded plans, from my attempt-3 output r3-07: in the 2026-12-19 deciding probe, N's area plan with no setting had no filter at all; the cost run lists all four.
```
775:TABLE_SCAN | ──────────────────── | Function: | READ_PARQUET | Projections: | id | geometry | Filters: | area>4980.356077036669 | bbox.xmin<=2606340.0 AND | bbox.xmax>=2600000.0 AND | bbox.ymin<=1212660.0 AND | bbox.ymax>=1206320.0 | Total Files Read: 1 | Filename(s): | D:/wt-data/nancost-1219 | /files/parcels-s-prime | .parquet | 12,494 rows | 0.60s
```

"The probe of 2026-12-16 recorded ids only" rests on the architect-3 line below. I did not re-read that probe here; my attempt-3 read of it, whole, does not contradict it.
```
- "in every filed run" is wider than its proof: the 2026-12-16 probe recorded ids only, no plans. Its section is headed "QUERIES (area as xmin, ymin, xmax, ymax; streamed ids; ids the true polygons meet; end)".
```

**Item 3: holds.**
- Way 3 ran outside the engine.
- Only way 3 has a table under the setting. Ways 1 and 2 are "setting none", and ways 4 and 5 run main's product code, where the fix's setting does not exist.
- The statement has the engine's shape: the same four comparisons in the same order as `build_sql`'s area arm.

From the trial report:
```
- The harness uses the product's interface: ways 1 and 2 use `Dataset::stream_with_cancel`, way 4 uses `SkpHost::viewport_query` with the data plane's source, and way 5 uses `publish_unguarded`. Way 3 composes the statement by hand outside the stream, as the brief ordered, and its ids are compared with way 1's.
Under `SET disabled_optimizers = 'statistics_propagation'`:
CASE SQL-BOUND (edges and path bound, in this order: path, 2600400.0, 2600000.0, 1200060.0, 1200000.0): SELECT "id" AS "id", "geometry", "f" FROM read_parquet(?, hive_partitioning = 0) WHERE "bbox"."xmin" <= ? AND "bbox"."xmax" >= ? AND "bbox"."ymin" <= ? AND "bbox"."ymax" >= ?
```

engine/src/stream.rs, `build_sql`:
```
                "{xmin} <= ? AND {xmax} >= ? AND {ymin} <= ? AND {ymax} >= ?",
```

**Item 4 (the architect's bullet): holds.**
- "the second rests on … E3": E3 is the engine test of the second "Before" bullet's row-group condition.
- "no export of a file with NaN as a stored largest value has been run": K2 and K3 use a NaN smallest-x file, and so does way 5's file K (trial section 3: K ids 3 and 15, xmin NaN).
- "K2, K3 and K5 run an export before and after": these runs are R2 again (Amendment 5 item 7) and R3.

From the form:
```
   - Before, a feature whose NaN is its stored largest x (or y) is carried whenever its other three values meet the extent and its row group holds a feature whose stored largest x (or y) reaches the extent's left (or bottom) edge, so it can be carried for extents far from the feature; otherwise it is left out.
- **E3** `a_row_whose_stored_largest_value_is_nan_is_read_as_today`: NaN as one row's stored largest x and another's stored largest y; an area beyond each feature that a sound row of its group reaches, where the row is expected delivered, and an area its group's other stored largest values do not reach, where it is expected left out (D-12). Main: green, predicted by the reading; a guard of §1's "Not claimed" (the reading's section 6, item 3).
- **K3** `a_whole_dataset_export_still_carries_a_row_whose_stored_smallest_x_is_nan`: the same file through `publish_unguarded` with `ViewportQuery::all()`; the NaN row present. Main: green.
2. The rest of R2, as that report has it: U2 and U5 red, and E3, E5, K3, U3 and U4 green; invalidators 1 and 8 did not fire.
```

**Item 5 (invalidator 9): holds, and its list matches.**
- The tests the reads found green on main where red was predicted are E1, E2, E4, K1 and K2 (Amendment 4 item 1). Invalidator 9 names all five.
- It adds E9, which has not yet run and is predicted green on main (Amendment 5 item 4). The architect's F1 asked for E9's prediction to be covered.
- No invalidator 9 existed before (r4-07: "inv9-exists: "nvalidator 9" occurrences=0").
- The route to the human matches Amendment 2 item 9, as Amendment 5 item 5 moves K2's place to K5.

From the form:
```
1. The result. At base cb861719c4c6825e0b8808fe700f181a13b47e73, on the tests-only commit c48e73a9faf8b169da28111aab9691fec8a2ca67 (local, not pushed), R2 on main ended with E1, E2, E4, K1 and K2 green where §4 and §5 predict them red. That is invalidator 2, and K2 is among the five (Amendment 2 item 9). The evidence is the worker's report, state/consults/gates/2026-12-20-item-90-area-comparisons-a-row-whose-stored-box-holds-nan-build-worker-report.md.
9. §5 gains invalidator 8: K3 red, on main or after. Invalidator 2's K2 case and invalidator 8 each stop the build and go to the advisor, who brings them to the human before the merge, since §3, change 2's "before" is what the human is asked to take.
```

**Item 6 (both gates' words): holds.**
- E4 is green on main (Amendment 4 item 1, above), and E8 is predicted red on both streams (Amendment 5 item 4). E8 therefore shows the case.

**Superseded index: holds.**
- Each span it names occurs in the form (r4-07, above).
- One reading point is recorded as O1.

**Opening paragraph: holds.**
- "corrects words, adds one invalidator and edits no prediction" fits items 1 to 7: item 5 adds the invalidator, and no item touches a "Main" line or §5's Predictions.
- Both cited reports are tracked. From r4-08:
```
state/consults/gates/2026-12-20-item-90-area-comparisons-a-row-whose-stored-box-holds-nan-form-gate-architect-3.md
state/consults/gates/2026-12-20-item-90-area-comparisons-a-row-whose-stored-box-holds-nan-form-gate-reviewer-3.md
ls-files rc=0
```

## Step 4. Posture

Posture (a), what docs/09 covers: changes nothing.
Posture (b), how the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
Posture (c), what the page may call (the app's commands and the files under `capabilities/`): changes nothing.

Amendment 6 changes words and adds one invalidator. Its commit touches the form and record files only (r4-02, "HEAD files").

## Step 5. Draft ADV-2026-12-20-11: 24 of 24 hold

The draft is the advisor's, not the human's wording. Its filed text below the rule equals the filing note's figures (r4-16, output r4-17, exit 0):
```
from line 7: bytes=2962 sha256=d0137b19c3b6c9de2bc089c8618e1a89c0358a9ffb822f1b74a56026276b57cb EQUAL to the filing note
```

Product code since the trial base changes comment lines only. This bears on item 4, s1. The diff is r4-11 (exit 0) and the count is r4-12:
```
changed lines: 34
changed lines not starting with a comment marker: 0
```

**Item 1**
- s1 ("I take the change … as its Amendments 2, 5 and 6 correct it"): holds. Amendment 2 item 10, Amendment 5 item 3 and Amendment 6 items 1 and 4 each correct §3, change 2.
- Bullet 1 ("It concerns a file …"): holds.
- Bullet 2, s1 ("Today … only when the view meets the stored box of every feature in the file, that feature's own included, a value that is not a number counting as no limit on its side."): holds. This is W in Amendment 6's words, and it fits 38 of 38 (r4-05).
- Bullet 2, s2 ("It then carries every feature of the file, such features too …"): holds. Every one of the 11 cases where W holds delivered ALL, including way 5 k1 with 16 carried.
- Bullet 2, s3 ("For every other view it leaves the feature out, even when the view holds it."): holds. All 16 cases with no setting where W fails delivered no NaN row; a6 holds row 9 and delivered none.
- Bullet 3, s1 ("After the fix … whatever the view."): holds, as the declared "After" (form §3 change 2). Way 3 under the setting delivered no NaN row in 11 of 11.
- Bullet 3, s2 ("So an export that carries such a feature today, of a view that holds it, does not carry it after the fix."): holds. a5 holds row 9; it delivered row 9 with no setting and 1-8, 10-17 under the setting.
- Bullet 4, s1 ("Both rest on small files of at most four row groups, written the way the piece's tests write them, and on the DuckDB the app bundles now."): holds.
  - X, Y and K have four row groups each.
  - The probe copied the tests' writers. Trial section 2 says the "rows, offsets and spec are unchanged".
- Bullet 4, s2: holds (§5 declared gap, "files from other writers").
- Bullet 5, s1: holds (§3 change 2, "After": "carried and left out exactly as before").
- Bullet 5, s2: holds (§5 declared gap, "the covering fix's").
- Bullet 6 (the Whole dataset): holds. K3 was green at R2, and `build_sql` enters the area arm only with a bbox.
- Bullet 7, s1: holds. publish-bundle builds `bbox: Some(b), bbox_crs: None, limit, filter: None` (r3-09). That is the shape K2 takes from `PublishScope::to_query` ("an extent, no bbox CRS, no limit, no filter"), apart from `limit`.
- Bullet 7, s2: holds. `build_sql` pushes `order_clause` and then ` LIMIT {n}`, and the publish ordering is `ORDER BY {source_column} ASC`.

**Item 2**
- s1: holds (form §3 change 2, "nothing in the app says that a feature was added or left out").
- s2 ("KNOWN-LIMITATIONS item 90 takes new words at the merge, the advisor's, and they say what item 3 below says."): holds. Form §11 says "item 90's words at this piece's merge are the advisor's, and say the cross-version point of §3, change 3".

**Item 3**
- s1: holds. This is §3 change 3 and D-7: way 5 carried `covering-bbox-intersects` for every extent, and K2 and K5 assert it.

**Item 4**
- s1 ("… run on 2026-12-20, on today's code."): holds. The trial ran at cb861719, and since then product code changes comment lines only (r4-12).
- s2 ("One such file was exported through the kernel for three views."): holds (way 5: k1, k3, k4).
- s3 ("The other cases went through the engine's area query, which the export uses, or through a statement of the same shape run outside the engine; that statement is the only way the fix's setting was tried, since the fix is not yet built."): holds.
  - Ways 1, 2 and 4 ran the engine's stream.
  - Way 3's statement has `build_sql`'s four comparisons (step 3, item 3).
  - Amendment 4 item 3 records that no commit followed the tests-only one.
- s4 ("The app itself was not run."): holds.
- s5 ("The piece's form had predicted that today an export of a view beside such a feature carries it; the piece's test of that export found that it does not …"): holds.
  - §4 K2 says "Main: red, predicted by the reading".
  - K2's extent is x offsets 300 to 400, beside features at 500 and 600.
  - R2 found K2 green (Amendment 4 item 1).
- s6 ("The piece's tests run the export again, before and after the fix."): holds (K2, K3 and K5 at R2 again and at R3).
- s7 ("If they show otherwise, the build stops and it comes back to me before the piece merges."): holds.
  - On main: K2 red is invalidator 9, K3 red is invalidator 8, and K5 green is invalidator 2 (Amendment 5 item 5). Each goes to the human by Amendment 2 item 9 or by Amendment 6 item 5's last sentence.
  - After the fix: K2 and K3 are covered by "on main or after". K5 red after is covered by R3, which is "green" (§6), so the piece cannot merge in that state. See O2.

No sentence is marked untrue or cannot say, so no replacement words are given.

## Findings

- **No Correctness, Evidence or Documentation finding.** Nothing blocks, and nothing is must-fix.
- **O1 (observation, not a finding).**
  - The superseded index's "and their variants" could be read to reach Amendment 5 item 1's row-group clause, "met by every other stored box of the row's own row group". Item 1 does not re-word that clause, because it is not "in the file".
  - The clause is true as written: each trial row group holds at most one NaN row (trial section 3: X rows 9 and 18 are in groups 1 and 3).
  - So the index reads on the file-wide sentences only, and nothing is wrong whichever way it is read.
- **O2 (observation, on draft item 4, s7).**
  - No invalidator routes a K5 that stays red at R3 to the human. A K5 red at R3 means the fix does not do what was declared.
  - The piece cannot merge in that state, because R3 is "green" (§6). So no export that contradicts the approved words reaches a merge without the human hearing of it.
  - I mark the sentence holds and record the case here for the advisor.
- **O3 (observation).** Amendment 6 item 1's attribution to ADV-2026-12-20-07 item 3's third bullet was not re-read, since the brief's READ list leaves ADV-07 out. Its `w_rule` side was checked. Both attempt-3 gates make the same attribution.

## Amendments proposed

None.

## What I ran (each exit 0; outputs bounded by head -c 200000)

- r4-01 / r4-02: the byte comparison (node).
- r4-03: the trial report's headings and table rows (grep).
- r4-04 / r4-05: W in Amendment 6's words against the 38 cases, parsed from the trial report (node).
- r4-06 / r4-07: the spans Amendment 6 quotes, found in the form (node).
- r4-08: greps of the trial report (ADV-07 mentions, `w_rule`, the harness line, way 3's statement) and `git ls-files` of the cited reports.
- r4-09: `build_sql` comparison lines and the `w_rule` doc comment (grep).
- r4-10: greps of the form (falsification, KNOWN-LIMITATIONS, K2/K3 rows), `git diff --stat` of product code from cb861719 to HEAD, and the trial's "unchanged" lines.
- r4-11 / r4-12: the `-U0` product-code diff and its count of non-comment lines.
- r4-13 / r4-14: a summary of the trial's PLAN lines and its section 5 plan filter text.
- r4-15: the form's E1, E3 and K1 rows and D-12 (grep).
- r4-16 / r4-17: the draft's filed bytes against its filing note.

## Files read (in the checkout unless named)

- ADV-2026-12-20-10, whole.
- The form:
  - Amendment 6, whole;
  - §3 change 2;
  - §5 Predictions, Invalidators, Falsification and Declared gaps;
  - the §6 run table;
  - Amendments 1 to 5 (one block from Amendment 1 item 1 to Amendment 5 item 3);
  - rows E1, E3, K1, K2, K3 and §11's KNOWN-LIMITATIONS line by grep.
- My reviewer-3 report, whole.
- The architect-3 report, up to the end of its proposed amendment.
- Draft ADV-2026-12-20-11, whole.
- The trial report: sections 3 and 4, its section 5 PLAN lines, and the `w_rule` and harness lines by grep.
- engine/src/stream.rs: `build_sql`'s area arm and tail, and the comparison and `LIMIT` lines by grep.
- kernel/src/bin/publish-bundle.rs, through my attempt-3 grep r3-09.
- The r3 folder: r3-07, r3-09, r3-11 and r3-12.

## Departures from the brief

1. I read Amendments 2 to 4 in one block with Amendments 1 and 5, more than single items needed. Amendment 3 was not needed for any item.
2. For draft item 4 s1, I ran a `git diff` of product code (engine, kernel, frontends, protocol, renderer, Cargo files) from the trial base to HEAD. The brief names no such read; the sentence needs it.
3. I read §6's run table for draft item 4 s7.
4. I checked the draft's filed bytes against its filing note. The brief did not ask for this.
5. I did not re-read ADV-2026-12-20-07 or the 2026-12-16 probe report (see O3 and item 2).

REPORT PATH: state/consults/gates/2026-12-20-item-90-area-comparisons-a-row-whose-stored-box-holds-nan-form-gate-reviewer-4.md

No call was refused.

---

*Custodian's filing note (2026-12-20): the reviewer's short read of Amendment 6 (ADV-2026-12-20-10 item 5), whole as it arrived, its lines without the two-space indent the message frame adds (25557 bytes, sha256 0e476eb0675d1e10e71576d7d72028c5f6230939336dba9c3db74d794fec1b37). The reviewer aed13249bea9594dd, claude-opus-5-5 alone by the facts script, its calls from 2026-12-20T09:20:25Z to 2026-12-20T09:28:05Z; the main checkout appears only as the shell's working folder (16 calls). The custodian's check of its outputs against its folders D:/wt-data/i90form-gate-1220/r4 and r3 (their 13 and 17 output files), the form, the trial run's report, the architect's third report and engine/src/stream.rs: 64 non-empty lines in 19 plain fences: 64 appear byte for byte as whole lines of those files, none in none of them. Its verdict is PASS, every sentence of draft ADV-2026-12-20-11 holds, and it proposes no amendment; its departures are in its report.*
