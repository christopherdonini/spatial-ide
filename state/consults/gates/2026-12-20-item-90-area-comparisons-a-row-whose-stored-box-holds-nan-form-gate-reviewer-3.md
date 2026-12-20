VERDICT: PASS WITH NOTES — item 90's Amendments 4 and 5 at 7bd2a70f, the reviewer's narrow read: bytes equal; amendment 5 items hold 8 of 8; amendment 4 holds; new tests buildable 6 of 6, main lines follow 6 of 6, ceilings fit; M1 M3 M4 red 3 of 3; old rule still rests 4 places; posture (a) changes nothing (b) changes nothing (c) changes nothing; cites clean; draft -09 sentences holds 21 of 24; amendments proposed 1

Reviewed: detached read checkout D:/wt/read-main-7bd2a70f @ 7bd2a70f940ce303fca2fcef3d10cf9dafb75576 (main). Tests-only commit read from objects: c48e73a9faf8b169da28111aab9691fec8a2ca67.

Sorted by AUTONOMY §22's verdicts:
- **Correctness:** no finding.
- **Evidence:** one finding, F6. It is on draft -09, not on the form. Under ADV-2026-12-20-08 item 6 it stops the draft from going to the human and brings a new draft id. It does not fail this read and does not stop the build.
- **Documentation:** F1 to F5, each must-fix before the merge. None blocks.

---

## Step 1. The bytes

Script: D:/wt-data/i90form-gate-1220/r3/r3-01-bytes.mjs. Output: r3-02-bytes-out.txt. Exit 0.
- The script takes each ruling's single fence: the lines strictly between its two ``` markers, plus a final LF.
- It compares the form at the checkout with the form at ddeabdb4, plus one LF, plus fence 08.
- It compares the form at ddeabdb4 with the form at cb861719, plus one LF, plus fence 07.

Output, verbatim:
```
fence08 lines=25 bytes=6058 sha256=6f967c106a86ea8c5da51671039e78d09b72c6f3689725243b953569522d5650
PASS fence08 lines bytes sha equal the ruling's figures
fence07 lines=13 bytes=1634 sha256=a643e43fed78668d09f97388008c327d6a855097e3de3c054a72c7fee5adab5b
PASS working file equals committed blob at 7bd2a70f
form@7bd2a70f bytes=60976; form@ddeabdb4 + LF + fence08 bytes=60976
PASS form@7bd2a70f equals form@ddeabdb4 + one empty line + fence08
form@ddeabdb4 bytes=54917; form@cb861719 + LF + fence07 bytes=54917
PASS form@ddeabdb4 equals form@cb861719 + one empty line + fence07
form@ddeabdb4 ends with LF: true; form@cb861719 ends with LF: true
ddeabdb4 files: governance/CUSTODIAN-QUEUE.json, governance/CUSTODIAN-QUEUE.md, governance/PLAN.yaml, governance/forms/engine/NAN-IN-A-STORED-BOX-LEFT-OUT-OF-AN-AREA-FULL-PREREGISTRATION.md, site/data/plan.json, site/index.html, state/CUT-STATE.md
NOTE ddeabdb4 changes 7 files
7bd2a70f files: governance/CUSTODIAN-QUEUE.json, governance/CUSTODIAN-QUEUE.md, governance/PLAN.yaml, governance/forms/engine/NAN-IN-A-STORED-BOX-LEFT-OUT-OF-AN-AREA-FULL-PREREGISTRATION.md, site/data/plan.json, site/index.html, state/CUT-STATE.md
RESULT PASS
```
- Bytes are equal both times. Fence 07's figures equal those ADV-2026-12-20-07 item 2 gives.
- Note, not a finding: each amendment commit also changes six record files (queue, plan, site, cut-state). In each, the form changes only by its amendment. "A commit of its own" holds on that reading, which is the custodian's practice. The advisor decides if more is meant.

## Step 2. Amendment 5's eight items, then Amendment 4

Script: r3-11-w-model.mjs. Output: r3-12-w-model-out.txt. Exit 0.
- It rebuilds files X, Y and K from the tests-only commit's writers (`smallest_groups`, `write_fixture`), and file N from the 2026-12-16 report's stored values.
- It types the trial run's §4 tables in: 27 cases with no setting, plus 11 under the setting.
- It checks four rules against them:
  - W in ADV-07's statistics form;
  - W as Amendment 5 words it, read with values that are not a number left out;
  - W as worded, read strictly;
  - the old rule.

Summary lines, verbatim:
```
W (stats form) matches observed NaN delivery: 38 of 38
W as worded, NaN values left out, matches: 38 of 38
W as worded, read strictly (a box holding NaN does not meet): 27 of 38
old rule matches (no-setting cases): 18 of 27
all-ids model (W then row by row) equals observed ids: 27 of 27
PASS W(stats) 38 of 38, compared with the trial tables
PASS W as worded with NaN left out 38 of 38
NOTE W as worded, read strictly, matches 27 of 38: every trial file holds two NaN rows
file N q3: observed []; W model ids [] equal; NaN row delivered: observed false, W false, W strict false, old rule true  <- old rule contradicted
file N q5: observed []; W model ids [] equal; NaN row delivered: observed false, W false, W strict false, old rule true  <- old rule contradicted
PASS W fits file N q2 to q6, 5 of 5
PASS no area of E1, E2, E4, K1 or K2 meets W
```

**Item 1: holds,** on the reading that leaves out values that are not a number (see F1).
- 38 of 38 and the five of file N hold. q3 and q5 contradict the old rule. No area of the five old tests meets W.
- The plan claims are the trial report's PLAN lines. Verbatim, two of them:
```
PLAN file=X area=a1 setting=none | FILTER operator=no | filter in scan=no | empty result=no | scan rows=18 of 18 file rows
PLAN file=X area=a2 setting=none | FILTER operator=no | filter in scan=yes | empty result=no | scan rows=4 of 18 file rows
```
- The row-group clause holds: a2, a3, b2, k3 and k4 each delivered no NaN row in any way.
- "Neither the reading, the gates nor the advisor weighed them" holds as a weighing against the rule. Output r3-22-q3q5-grep.txt shows the attempt-1 reviewer gate cited q3 and q5, but only for the "left out though held" direction.

**Item 2: holds.**
- The trial's 22 plans show the four comparisons dropped together or not at all.
- The deciding probe's N plan with no setting has no filter. Its line 2034, by grep, says "a TABLE_SCAN with 2 rows and no filter".
- The cost run's plans list all four (r3-07-plan-lines-other-runs.txt).
- H1 is supported by way 3 under the setting: 11 of 11 with no NaN row.

**Item 3: holds.**
- The new "Before" bullet fits way 5: k1 carried 16; k3 and k4 carried no NaN row.
- The added bullet follows from it and from "After".
- Its "every other stored box" is loose in the same way as item 1 (F1).
- "Change 2's other bullets stand" keeps one stale bullet (F2).

**Item 4: holds.** See step 3.

**Item 5: holds.**
- R2 showed the five green on main (the worker's report).
- After the fix, the row-by-row model keeps them green.

**Item 6: holds.** See step 4.
- The claim that no mutation turns E1, E2, E4, K1, K2 or E9 red also holds, by reading:
  - M1, M3 and M4 give main's behaviour, which is green for these.
  - M2 and M7 decide rows one by one, which equals the tests' `meets` model.
  - M5, M6, M8 and M9 touch no path these tests take in a way that changes their rows.

**Item 7: holds.**
- Product code is unchanged since the base. The output r3-23-code-diff-since-base.txt (a diff of engine, kernel, frontends, protocol, renderer and Cargo files from cb861719 to 7bd2a70f) is empty.
- The ceilings fit (step 3).

**Item 8: holds.** Draft -09 is filed at the path it names.

**Amendment 4: holds against the worker's report.**
- Item 1: base cb861719, c48e73a9 local and unpushed, and E1, E2, E4, K1 and K2 "ok" against a red prediction, each marked MISMATCH in the report's table.
- Item 2: U2 and U5 FAILED; E3, E5, K3, U3 and U4 ok; invalidators 1 and 8 did not fire.
- Item 3: "commit 2 not made", "R3, R5, R4 ... Not done", "nothing pushed".
- Item 4: K2's `area()` is x offsets 300 to 400 and y offsets 0 to 20. The largest numeric stored smallest x is 330. Ids 3 and 15 store xmax at offsets 501 and 601, ymin 10 and ymax 11, so they meet it. That is the old bullet's condition, and K2 was green.
- Item 5: "is withdrawn" matches the custodian's note on draft -05.

## Step 3. E6, E7, E8, E9, K4, K5

**Names.** Script r3-13-names.sh, output r3-14-names-out.txt, exit 0. Result line, verbatim:
```
PASS no new name exists outside the form and its ruling, at HEAD and at c48e73a9
```
The longest names are 100 and 104 characters. The tree already has names of 100 or more (for example in engine/tests/covering_case_collision.rs), so this is no finding.

**Buildable, 6 of 6, from the tests-only commit's helpers:**
- **E6:** in engine/tests/nan_box_area_rows.rs it uses `smallest_groups(Axis::X)`, `place`, `open_file`, `bbox`, `run_areas`, `meets` and `assert_no_mismatch`.
- **E7:** the same with `Axis::Y`.
- **E8:** the same with `Some("f > 0")` over two streams, as E4 does. Every `f` is 1.0, and `open_file` gives a fresh dataset, so stream 1 pays the check.
- **E9:** two `open_file` calls, one for X and one for Y.
- **K4:** in kernel/tests/nan_box_area_rows_skp.rs, `workspace`, `write_fixture`, `delivered_ids` and `NAN_IDS`, with the area `[E_LO, N_LO, E_LO + 400.0, N_LO + 20.0]`.
- **K5:** `export` with a `ViewportQuery` built as K2 builds it (`EngineBbox`, `bbox_crs: None`), plus the manifest checks.

**Ceilings: fit.**
- Script r3-17-ceilings.mjs, output r3-18-ceilings-out.txt, exit 0. It counts sketches of all six tests, written in rustfmt style in r3-15 and r3-16, against c48's numstat (r3-06).
- Output, verbatim:
```
engine/src/stream.rs: c48 numstat 298; ceiling 450; room 152; sketch adds 0; total 298 <= 450 PASS
engine/tests/nan_box_area_rows.rs: c48 numstat 574; ceiling 800; room 226; sketch adds 101; total 675 <= 800 PASS
kernel/tests/nan_box_area_rows_skp.rs: c48 numstat 354; ceiling 600; room 246; sketch adds 72; total 426 <= 600 PASS
```
- Written without a shared helper, the four E tests run about 140 lines, still under 226.
- stream.rs keeps 152 lines for the product change and Amendment 2 item 8's comments. Amendment 5 adds nothing there.

**Main lines follow from the trial tables, 6 of 6** (r3-12):
```
new E6 bbox(0,0,400,60): expected (row by row) [1,2,3,4,5,6,7,8,10,11,12,13,14,15,16,17] n=16; trial delivered [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18] n=18; on main => red; Amendment 5 says red MATCH
new E6 bbox(0,0,650,60): expected (row by row) [1,2,3,4,5,6,7,8,10,11,12,13,14,15,16,17] n=16; trial delivered [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18] n=18; on main => red; Amendment 5 says red MATCH
new E7 bbox(0,0,60,400): expected (row by row) [1,2,3,4,5,6,7,8,10,11,12,13,14,15,16,17] n=16; trial delivered [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18] n=18; on main => red; Amendment 5 says red MATCH
new E8 s1/s2 bbox(0,0,400,60): expected (row by row) [1,2,3,4,5,6,7,8,10,11,12,13,14,15,16,17] n=16; trial delivered [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18] n=18; on main => red; Amendment 5 says red MATCH
new E9 bbox(100,0,150,60): expected (row by row) [5,6,7,8] n=4; trial delivered [5,6,7,8] n=4; on main => green; Amendment 5 says green MATCH
new E9 bbox(300,0,350,60): expected (row by row) [14,15,16,17] n=4; trial delivered [14,15,16,17] n=4; on main => green; Amendment 5 says green MATCH
new E9 bbox(0,100,60,150): expected (row by row) [5,6,7,8] n=4; trial delivered [5,6,7,8] n=4; on main => green; Amendment 5 says green MATCH
new K4/K5 offsets (0,0,400,20): expected (row by row) [0,1,2,4,5,6,7,8,9,10,11,12,13,14] n=14; trial delivered [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15] n=16; on main => red; Amendment 5 says red MATCH
```
The ways and areas behind each test:

| Test | Way and area |
|---|---|
| E6 | way 1, a1 and a5 |
| E7 | way 1, b1 |
| E8 | way 2, both streams |
| E9 | ways 1 and 3, a2, a3 and b2 |
| K4 | way 4, k1 |
| K5 | way 5, k1 (16 rows) |

## Step 4. M1, M3, M4 (read, not run)

`prepare_float_filter` and `FLOAT_FILTER_SET` are read in engine/src/stream.rs at main. The new rows are red under all three.
- **M1** (`AREA_SETTING_SET` never run) gives main's path.
  - E6, E7, K4 and K5 are case (c) with no filter. Main delivers the NaN rows (W), so they are red.
  - E8 stream 1 is case (d): check, then the RESET, then main's plan, so red. Stream 2 is case (c) with a known fact; nothing runs, so red.
  - U2 is red as R2 showed.
- **M3** (RESET at step 4 of case (d)).
  - E8 stream 1 is on a fresh dataset, with `f` not yet known, so it is case (d). The RESET gives main's plan for an area W holds for, so the NaN rows are delivered and it is red.
  - Stream 2 is case (c) and green. The row names stream 1 only, which is right.
- **M4** (case (c) does nothing when every named float column is known to hold no NaN).
  - E8 stream 2 has the fact learned, so the statement runs with no setting, and it is red.
  - Stream 1 is case (d) at step 4, so green. The row names stream 2, which is right.

## Step 5. Places that still rest on the old rule: 4

1. **Form §3, change 2.** The bullet "The "before" conditions rest on the second NaN reading's section 1, a reading; no export of such a file has been run. K2 and K3 run one." stands under Amendment 5 item 3 ("Change 2's other bullets stand"). It is now untrue: exports were run (R2's K2 and K3, and way 5). F2.
2. **Form §5, declared gaps.** The "app is not run" bullet and the "`publish-bundle` and `slice-host`" bullet name K1 and K2 as the seam crossings. Those two are now green on main and do not show the change; K4 and K5 cross the same seams and do. F3.
3. **Amendment 1, item 3.** The advisor's item-105 decision is to be made "on what E4 and the build show". Under W, E4 is green on main and shows nothing; E8 shows the case. F4.
4. **The reading, section 4,** the paragraph "What has not been run". The custodian's note supersedes only "the paragraph headed Today" and the xmin row of section 2's table. This paragraph's "No export of such a file has been run" and its basis are also stale. The ymin row ("As for xmin") inherits the superseded row by reference. F5.

## Step 6. Posture

- (a) docs/09: changes nothing.
- (b) data-plane admission (ADR-019, ADR-020): changes nothing.
- (c) the page's calls, commands and `capabilities/`: changes nothing.

Amendments 4 and 5 add tests and words. K5 calls `publish_unguarded`, not a page command, and no ticket, frame, field, statement text or configuration changes.

## Step 7. The cites

- Paths named: r3-19-paths-out.txt shows all three TRACKED (the trial report, the 2026-12-16 probe report and the worker's report).
- `timeout 600 node D:/wt/read-main-7bd2a70f/scripts/plan/verify-cites.mjs`
  - Output r3-20, exit 0, last line verbatim:
```
verify:cites PASS — every rooted (in-tree) path:line reference across 6088 file(s) resolves. (310 loose reference(s) advised above.)
```
  - The form is named in 0 lines of the output.
- `timeout 600 node D:/wt/read-main-7bd2a70f/scripts/plan/verify-quotes.mjs`
  - It moved to the background at 180 s. I waited for its notice, which reported exit 0. Output r3-21; last line verbatim:
```
verify:quotes PASS — 461 checked, 429 verified, 30 baselined, 2 advisory, 0 baseline entry errors, 0 hash-reference errors (2 hash-baselined), 0 hash-baseline entry errors, 988 ruling cites resolved, 0 ruling-cite errors.
```
  - The form is named in 0 lines.
- Both scripts root themselves at their own location (`REPO_ROOT` from `import.meta.url`), so full paths with no cd checked the checkout.

## Step 8. Draft ADV-2026-12-20-09: 21 of 24 hold

The draft is the advisor's, not the human's wording.

**Item 1**
- Lead sentence: holds.
- Bullet 1: holds.
- Bullet 2, s1 ("only when the view meets the stored box of every other feature in the file"): **cannot say.**
  - Every file run held two such features, and both were carried for k1.
  - The sentence does not say whether a view "meets" a stored box that holds a value that is not a number.
  - Read strictly, W fits 27 of 38 cases (r3-12); with such values left out it fits 38 of 38.
- Bullet 2, s2 ("It then carries every feature of the file, that one too..."): **untrue as it stands.**
  - s1 leaves out the condition on the feature's own three other stored values, which Amendment 5 item 3 keeps.
  - Take a feature whose own stored largest x lies left of the view while every other box meets the view. The file's smallest stored largest x is then left of the view, so that comparison stays in the plan, and the feature fails it.
  - r3-12's last line, a constructed case that was not run: "W(stats)=false => by W feature 3 left out".
- Bullet 2, s3: holds.
- Bullet 3, s1: holds.
- Bullet 3, s2: holds.
- Bullet 4, s1: holds.
- Bullet 4, s2: holds.
- Bullet 5, s1: holds.
- Bullet 5, s2: holds.
- Bullet 6: holds.
- Bullet 7, s1: holds. publish-bundle builds bbox Some with `bbox_crs: None` and `filter: None`, the Current view's shape apart from `limit`.
- Bullet 7, s2: holds. `build_sql` appends the comparisons, then `ORDER BY` the source column, then `LIMIT n`.

**Item 2**
- s1: holds.
- s2: holds (§11; Amendment 1 item 3).

**Item 3:** holds (D-7; K2 and K5 assert `covering-bbox-intersects` with the extent).

**Item 4**
- s1: holds. The trial ran at cb861719 on 2026-12-20, and product code is unchanged since (r3-23).
- s2: holds (way 5: file K, k1, k3, k4).
- s3: holds. Ways 1, 2 and 4 ran the engine stream; way 3 ran the engine's statement shape outside it.
- s4: holds.
- s5 ("The piece's first test had expected an export of a view beside such a feature to carry it, and the export did not"): **untrue as worded.**
  - K2 asserted that the feature is not carried.
  - What expected carriage was the form's prediction for today's code (§4 K2 "Main: red"; Amendment 4 item 4).
- s6: holds (Amendment 5 item 7, and R3).
- s7: holds (invalidator 2 on K5 and invalidator 8, by Amendment 5 item 5 and Amendment 2 item 9).

**Replacement words**, each checked clause by clause:

- **Item 1, bullet 2, s1:** "Today an export of the Current view carries such a feature only when the view meets every stored box in the file, that feature's own included, with each stored value that is not a number left out."
  - "only when": W is a necessary condition (Amendment 5 item 1; 38 of 38 and N 5 of 5 in r3-12).
  - "every stored box in the file, that feature's own included": Amendment 5 item 3's "the feature's own three other stored values included".
  - "with each stored value that is not a number left out": ADV-07 item 3's statistics form; 38 of 38 on that reading.
- **Item 1, bullet 2, s2:** the same words, "It then carries every feature of the file, that one too, whether or not the view holds it."
  - With the new s1 it holds: every W case delivered every row (a1, a5, b1, k1; way 5 k1 16 of 16).
- **Item 4, s5:** "The piece's form had predicted that an export, on today's code, of a view beside such a feature carries it; the piece's first export test, run on today's code, showed that it does not, and the words above are corrected from that."
  - "had predicted": §4 K2 "Main: red".
  - "view beside such a feature": K2's area, x offsets 300 to 400, with the features at 500 and 600.
  - "first export test ... showed that it does not": R2 K2 ok (the worker's report; Amendment 4 item 1).
  - "words above are corrected": Amendment 5 item 3.

## Findings

- **F1. Documentation, must-fix, does not block.** Amendment 5 items 1 and 3 word W as "every other stored box in the file meets" the area.
  - Every trial file holds two NaN rows.
  - Read strictly, the wording fits 27 of 38 (r3-12: "W as worded, read strictly ... 27 of 38"). ADV-07's statistics form fits 38 of 38.
  - The meaning the evidence supports is the statistics form. This is wording, not an unsupported claim, so it is not raised as Evidence. Proposed: Amendment 6 item 1.
- **F2. Documentation, must-fix.** §3, change 2's evidence bullet (step 5, place 1) is stale and now conflicts with Amendment 5 item 3. Proposed: Amendment 6 item 2.
- **F3. Documentation, must-fix.** §5's declared gaps name K1 and K2, which no longer show the change, as the seam crossings (step 5, place 2). Proposed: Amendment 6 item 3.
- **F4. Documentation, must-fix.** Amendment 1 item 3 points at E4 (step 5, place 3). Proposed: Amendment 6 item 4.
- **F5. Documentation, must-fix, a consult record and not the form.** The custodian's note beside the architect's reading should also name section 4's "What has not been run" paragraph and section 2's ymin row as superseded (step 5, place 4). That is the custodian's text, so no form amendment is proposed.
- **F6. Evidence, on draft -09 only.** Item 1 bullet 2 s1 (cannot say), item 1 bullet 2 s2 (untrue) and item 4 s5 (untrue), with replacement words in step 8.
  - Per ADV-08 item 6, this brings a new draft id before anything goes to the human.
  - It does not fail this read or stop the build.
- **Observations, not findings:**
  - Amendment 5 names no class number. Its first line has class 1's shape (post-result), and no class 8 or class 9 case arises: no §7 overrun, and no standing rule adds the scope.
  - E9 and the five old tests, now predicted green on main, are not invalidators. All were already run green at the same base, through the engine stream (R2 and trial way 1), so nothing is proposed.

## Amendment proposed (exact text, to be appended after Amendment 5; it goes to the advisor before any commit)

```text
### Amendment 6

Made after the results of R2 on main and of the trial run were seen, and after the reviewer's narrow read of Amendments 4 and 5; a post-result amendment (class 1). It corrects words only and edits no prediction.

1. W's words. In Amendment 5 items 1 and 3, "every other stored box in the file meets" the area (or the extent) reads with each stored value that is not a number left out, the row's own included: every stored value in the file that is a number meets its own comparison with the area, as ADV-2026-12-20-07 item 3 states W. Each file of the trial run holds two such rows; on this reading W fits 38 of 38 of its cases.
2. §3, change 2, its bullet beginning "The "before" conditions rest on" reads: the "before" conditions rest on the trial run (Amendment 5 item 1), whose way 5 exported one such file for three extents; the build's R2 on main exported K2's and K3's; K5 and K3 run the export again before and after this piece.
3. §5, declared gaps. In the bullet on the app not run, "K1 crosses the kernel seam from `SkpHost`'s `viewport_query`, and K2 the publish seam from `PublishScope::to_query`'s shape" reads: K1 and K4 cross the kernel seam from `SkpHost`'s `viewport_query`, and K2 and K5 the publish seam from `PublishScope::to_query`'s shape; of these, K4 and K5 are the ones red on main. In the bullet on `publish-bundle` and `slice-host`, "which K2 and K1 cross" reads: which K2 and K5, and K1 and K4, cross.
4. Amendment 1 item 3's "on what E4 and the build show" reads: on what E8 and the build show. E4 is green on main (Amendment 4), so it does not show the case.
```

## What I ran

Every script, output and log is under D:/wt-data/i90form-gate-1220/r3, numbered r3-01 to r3-23, and every exit code was 0.
- r3-01 / r3-02: the byte comparison.
- r3-03 to r3-06: git show and numstat of c48e73a9.
- r3-07: grep of plan lines in the 2026-12-19 deciding probe and cost run reports.
- r3-08: stream.rs symbols.
- r3-09: publish-bundle and LIMIT grep.
- r3-10: draft -05's body.
- r3-11 / r3-12: the W model.
- r3-13 / r3-14: the name check.
- r3-15 / r3-16: the test sketches.
- r3-17 / r3-18: the ceilings.
- r3-19: the cited paths.
- r3-20 / r3-21: verify-cites and verify-quotes.
- r3-22: q3/q5 grep of the earlier gates and the reading.
- r3-23: the code diff since the base.

## Files read (in the checkout unless named)

- The form, whole.
- The rulings ADV-2026-12-20-08 and -07, whole.
- The trial run report: lines 1 to 48 and sections 3 to 11.
- The 2026-12-16 probe report, whole.
- The worker's report, whole.
- The 2026-12-19 architect reading, whole.
- Draft -09, whole, and draft -05's body.
- engine/src/stream.rs, by symbol: the Ok/Err arm of `stream_inner`'s closure, `float_filter`, `build_sql` (its opening and the ScanOnly arm's tail), and the constants, `FloatFilter` and `prepare_float_filter`.
- kernel/src/bin/publish-bundle.rs, by grep.
- The three files of c48e73a9: the two test files whole, and stream.rs by numstat only.
- docs/PREREGISTRATION-TEMPLATE.md §10 classes 1 to 9.
- governance/AUTONOMY.md §21a, with §21b to §21d by heading.
- By grep only: the deciding probe and cost run reports of 2026-12-19, and the form gate reports of attempts 1 and 2.
- The r2 folder: its file names only.

## Departures from the brief

1. Beyond READ, I grepped the 2026-12-19 deciding probe and cost run reports for plan lines (for Amendment 5 item 2's "every filed run"), and the earlier gate reports for q3/q5 and draft marks. None is on the do-not-read list.
2. While waiting for verify-quotes, I made one call that listed my own folder. It was not made to draw the notice, but it ran during the wait. Disclosed here.
3. verify-quotes was moved to the background by the tool after 180 s. I waited for the notice and then read only my own log.
4. stream.rs in c48e73a9 was not opened: its U-tests are outside the six new tests, and its line count comes from numstat.

REPORT PATH: state/consults/gates/2026-12-20-item-90-area-comparisons-a-row-whose-stored-box-holds-nan-form-gate-reviewer-3.md

No call was refused.

---

*Custodian's filing note (2026-12-20): the reviewer's narrow read of Amendments 4 and 5 (ADV-2026-12-20-08 item 5), whole as it arrived, its lines without the two-space indent the message frame adds (24793 bytes, sha256 49cf8871043b594a6a57f75ff5f40e6b176beb074ea9b24396564addb519819e). The reviewer a0f99b37e871244a3, claude-opus-5-5 alone by the facts script, its calls from 2026-12-20T07:33:36Z to 2026-12-20T07:54:22Z; the main checkout appears only as the shell's working folder (24 calls). The custodian's check of its outputs against its folder D:/wt-data/i90form-gate-1220/r3 (its 11 output files) and the trial run's report: 41 non-empty lines in 8 plain fences: 41 appear byte for byte as whole lines of those files, none in none of them. It marks three sentences of the advisor's draft ADV-2026-12-20-09 otherwise than holds; with the architect's FAIL, both reads go to the advisor, who rules once on both. Its own departures are in its report.*
