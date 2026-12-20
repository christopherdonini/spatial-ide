VERDICT: PASS WITH NOTES — item 90's Amendment 6 at 31165bc5, the architect's short read; own findings closed 4 of 4; items not in own words hold 9 of 9; W fits 38 of 38 trial cases; posture (a) changes nothing (b) changes nothing (c) changes nothing; draft -11 sentences holds 24 of 24; amendments proposed 0

Branch and commit reviewed: detached checkout D:/wt/read-main-31165bc5 @ 31165bc5837007509abf1ff2e4488b7529bbe2dc (main).

The verdict is PASS WITH NOTES. Amendment 6 closes both Evidence findings from my last read (F1 and F2) and both Documentation findings (F3 and F4). Every item of Amendment 6 that is in another gate's words holds. W, as Amendment 6 words it, fits all 38 cases of the trial run. Every sentence of draft -11 holds. The notes below are observations: none blocks, none is a must-fix finding, and I propose no amendment.

I compared Amendment 6 with the fence in ADV-2026-12-20-10 item 2 by reading them side by side, line by line, and found them the same. That was a reading, not a script: I did not compute a hash.

## Check 1: my findings F1 to F4

**F1: closed by item 5.** The guards and E9 are now under an invalidator, "on main or after", with K1 and K2 cases routed to the human.
```
5. §5 gains invalidator 9: E1, E2, E4, E9, K1 or K2 red, on main or after, stops the build and goes to the advisor, since W (Amendment 5 item 1) or the design under it is then contradicted. A K1 or K2 case goes on to the human before the merge, as Amendment 2 item 9 has it for K5.
```

**F2: closed by item 1.** The draft's bullet 2, sentences 1 and 2, now carry my replacement words.
- Item 1's wording is the trial probe's `w_rule`, side for side.
- `nn(0)` is the largest stored smallest x and must be at or below the area's right edge. `nn(2)` is the smallest stored largest x and must be at or above its left edge. `nn(1)` and `nn(3)` are the same for y.
- Values that are not a number are left out of every fold, the NaN rows' own three values included.
```
1. Wherever Amendment 5 says that every other stored box in the file meets an area or an extent (items 1, 3 and 5, and the test names of item 4), it reads: every stored value in the file that is a number meets its side of the area, the NaN row's own three included: every stored smallest x at or left of the area's right edge, every stored largest x at or right of its left edge, every stored smallest y at or below its top edge and every stored largest y at or above its bottom edge. Each file of the trial run holds two NaN rows, so a reading that counts the other row's box as not meeting the area contradicts a1, a5, b1 and k1; these words are ADV-2026-12-20-07 item 3's third bullet and the trial run's `w_rule` (state/consults/2026-12-20-item-90-nan-box-area-trial-run-tester-report.md, section 2). On this reading W fits 38 of 38 of the trial run's cases. The test names of Amendment 5 item 4 stay as written.
```

**F3: closed by items 2 and 3**, which are my words.
```
2. Amendment 5 item 2's "in every filed run" reads: in every filed run whose plans were recorded. The probe of 2026-12-16 recorded ids only.

3. Amendment 5 item 3's "the other cases ran through the engine's area query" reads: the other cases ran through the engine's area query or, in way 3, through a statement of its shape outside the engine, the only way run under the setting.
```

**F4: closed by items 4 and 6.** The superseded index names both old spans: the form's §3 change 2 bullet beginning "The "before" conditions rest on", and "E4" in Amendment 1 item 3.
```
4. §3, change 2's bullet on what the "before" conditions rest on reads: the first "Before" bullet rests on the trial run (Amendment 5 item 1), whose way 5 exported one such file for three extents, and the build's R2 on main ran K2's and K3's exports; the second rests on the second NaN reading's section 1 and on E3, and no export of a file with NaN as a stored largest value has been run. K2, K3 and K5 run an export before and after this piece.
6. Amendment 1 item 3's "on what E4 and the build show" reads: on what E8 and the build show. E4 is green on main (Amendment 4), so it does not show the case.
```

## Check 2: items not in my words (9 of 9 hold)

**1. Item 1, the reviewer's count ("W fits 38 of 38"): holds. W fits 38 of 38.** My arithmetic on the stored statistics in the trial report, section 3:
- **File X.** Largest numeric smallest x 2600340; smallest largest x 2600010; largest smallest y 1200050; smallest largest y 1200010.
  - a1 and a5 meet all four sides, so W says delivered. Observed: delivered.
  - a2 fails on the right edge (2600150 is less than 2600340).
  - a3, a4 and a6 fail on the left edge (each is past 2600010); a4 also fails on the top edge.
  - So W says not delivered for a2, a3, a4 and a6. Observed: none delivered.
- **File Y.** Largest smallest x 2600050; smallest largest x 2600010; largest smallest y 1200340; smallest largest y 1200010.
  - b1 meets all four sides; observed delivered.
  - b2 fails on the top edge (1200150 is less than 1200340); observed none.
- **File K.** Largest smallest x 2600330; smallest largest x 2600011; largest smallest y 1200010; smallest largest y 1200011.
  - k1 meets all four sides; observed delivered.
  - k3 fails on the right edge; k4 fails on the left edge; observed none for both.
- **Count by way.**
  - 27 cases with no setting, all decided by W's condition: way 1 8, way 2 2, way 3 11, way 4 3, way 5 3.
  - 11 cases under the setting (way 3). For these, Amendment 5 item 1's own sentence predicts no delivery ("Under `statistics_propagation` alone the row was delivered for no area"), and none was observed.
  - Total: 38 of 38. File N (2026-12-16) also fits, 5 of 5, from my previous read.
```
FILE X ROW id=9 group=1 xmin=NaN ymin=1200010.0 xmax=2600600.0 ymax=1200010.0  <- holds NaN
FILE K ROW id=15 group=3 xmin=NaN ymin=1200010.0 xmax=2600601.0 ymax=1200011.0  <- holds NaN
AREA file=X a3 = [2600300.0, 1200000.0, 2600350.0, 1200060.0]  ruling's W predicts NaN rows delivered with no setting: no  W's rule read from the file's stored values: no
AREA file=K k1 = [2600000.0, 1200000.0, 2600400.0, 1200020.0]  ruling's W predicts NaN rows delivered with no setting: yes  W's rule read from the file's stored values: yes
| K | k1 | 0, 1, 2, 4-14 | none | none | yes | yes |
| k1 | ALL (0-15) | 16 | covering-bbox-intersects | 3, 15 | 3, 15 | yes |
```
The reviewer's script line agrees (reviewer-3, step 2):
```
W as worded, NaN values left out, matches: 38 of 38
```

**2. Item 1, "The test names of Amendment 5 item 4 stay as written": holds.**
- After the fix each name's claim holds on any reading. The row is left out of every area, so it is also left out of the areas the names describe.
- The reviewer's names check stays valid.
- Observation only: the item's parenthetical lists the test names among the places where the new words apply, and its last sentence keeps the names as they are. Read together, the names keep their text and are read with item 1's meaning.

**3. Item 4, the reviewer's clause "and the build's R2 on main ran K2's and K3's exports": holds.** Amendment 4 items 1 and 2 show K2 and K3 green at R2:
```
1. The result. At base cb861719c4c6825e0b8808fe700f181a13b47e73, on the tests-only commit c48e73a9faf8b169da28111aab9691fec8a2ca67 (local, not pushed), R2 on main ended with E1, E2, E4, K1 and K2 green where §4 and §5 predict them red. That is invalidator 2, and K2 is among the five (Amendment 2 item 9). The evidence is the worker's report, state/consults/gates/2026-12-20-item-90-area-comparisons-a-row-whose-stored-box-holds-nan-build-worker-report.md.
2. The rest of R2, as that report has it: U2 and U5 red, and E3, E5, K3, U3 and U4 green; invalidators 1 and 8 did not fire.
```
Observation: K3 is an export of the Whole dataset and bears on change 2's Whole-dataset bullet, not on the first "Before" bullet. The clause is true as a fact; it is not offered as the first bullet's ground.

**4. Item 4, "before and after this piece", added to my last sentence: holds.** These words were not in my draft, and the ruling does not name them. K2, K3 and K5 run at R2 on main again (Amendment 5 item 7) and at R3 after the fix.

**5. Item 6, the reviewer's reason "E4 is green on main (Amendment 4), so it does not show the case": holds.**
- Amendment 4 item 1 shows E4 green on main.
- Under W, no area of E4 meets every side, so E4 is green both before and after the fix.
- E8 is the test that discriminates (Amendment 5 item 4).

**6. Item 7, whole: holds.**
- Both spans it quotes are, byte for byte, spans of form §5's declared gaps:
```
- the app is not run (the reading's section 6, item 7): the piece changes no shell code (§10), K1 crosses the kernel seam from `SkpHost`'s `viewport_query`, and K2 the publish seam from `PublishScope::to_query`'s shape;
- `publish-bundle` and `slice-host` are not run; they reach `run_inner` and `open_engine_stream`, which K2 and K1 cross;
```
- K4 is "K1 with the area…" and K5 is "K2 with that area as its extent" (Amendment 5 item 4). So K4 crosses the `viewport_query` seam and K5 the `PublishScope::to_query` seam, and the pairing "K2 and K5, and K1 and K4" keeps the original order (run_inner, then open_engine_stream).
- "K4 and K5 are the ones red on main" is §5's prediction as Amendment 5 item 5 sets it. The trial's way 4 k1 (ALL) and way 5 k1 (16 carried) support it at the same base.

**7. The superseded index's spans for item 7 ("§5's declared gaps, the two spans item 7 quotes"): holds.** The spans exist as shown under 6.

**8. The class sentence ("A post-result amendment (class 1). It corrects words, adds one invalidator and edits no prediction."): holds.**
- Items 1 to 4, 6 and 7 change words, and item 5 adds the one invalidator.
- No red/green prediction is edited. Item 7 restates Amendment 5 item 5's prediction; it does not change it.
- No §7 ceiling changes (so not class 8), and no scope is added on a standing rule (so not class 9).
- It matches the reviewer's reading of class 1's shape (reviewer-3, Observations) and round 15 (g)'s "post-result record".
- I did not read docs/PREREGISTRATION-TEMPLATE.md again: this brief's read list does not include it.

**9. The opening sentence, which names both gates' reports by path: holds.** Both files are in the checkout, and I read them.

## Check 3: posture

Posture (a): changes nothing. Amendment 6 changes words and adds one invalidator. No admission, allowlist, configuration statement or engine-written text changes.
Posture (b): changes nothing. No ticket, frame or field changes. K4 and K5 use `viewport_query` and `publish_unguarded` as they stand.
Posture (c): changes nothing. No command, shell file or file under `capabilities/` is touched.

## Check 4: draft ADV-2026-12-20-11 (24 sentences; none is the human's wording)

I read the draft against form §3 change 2, as Amendments 2 item 10, 5 item 3 and 6 items 1 and 4 correct it, against the trial run, and against the code: `build_sql` in engine/src/stream.rs (the area arm runs only when `q.bbox` is `Some`; the comparisons come first, then the order clause, then `LIMIT`), and the query that `--bbox` builds in kernel/src/bin/publish-bundle.rs.

- Item 1, lead sentence (I take the change … Amendments 2, 5 and 6 correct it): holds. All three amendments correct change 2.
- Item 1, bullet 1 (It concerns a file …): holds.
- Item 1, bullet 2, sentence 1 (Today … every feature in the file, that feature's own included, … no limit on its side): holds.
  - Every box meeting the view, with each NaN side counted as no limit, is the same condition as `w_rule`.
  - Fits 27 of 27 cases with no setting, and file N 5 of 5.
- Item 1, bullet 2, sentence 2 (It then carries every feature of the file …): holds. a1, a5, b1 and k1 all delivered ALL; way 5 k1 carried 16 of 16.
- Item 1, bullet 2, sentence 3 (For every other view it leaves the feature out …): holds (a6, k3, k4; q3, q5).
- Item 1, bullet 3, sentence 1 (After the fix … whatever the view): holds, as the declared change. Way 3 under the setting delivered no NaN row in 11 of 11 cases.
- Item 1, bullet 3, sentence 2 (So an export that carries such a feature today …): holds. It follows from the bullets before it.
- Item 1, bullet 4, sentence 1 (Both rest on small files of at most four row groups …): holds. Files X, Y and K have 4 row groups each and file N has 1.
- Item 1, bullet 4, sentence 2 (Files written by other programs are not tested.): holds.
- Item 1, bullet 5, sentence 1 (… largest x or largest y is carried and left out as today.): holds, as declared. E3 was green on main, and invalidator 1 guards the "after" side.
- Item 1, bullet 5, sentence 2 (That part belongs to a later piece.): holds.
- Item 1, bullet 6 (Whole dataset …): holds. `build_sql` enters the area arm only on `if let Some(view) = q.bbox.as_ref()`, and K3 was green on main.
- Item 1, bullet 7, sentence 1 (`publish-bundle` with `--bbox` …): holds. The query is `bbox: Some(b), bbox_crs: None, limit, filter: None`; with no `--bbox` it is `bbox: None`.
- Item 1, bullet 7, sentence 2 (Given `--limit` …): holds. In `build_sql`, `sql.push_str(&order_clause);` comes before ` LIMIT {n}` on every arm, and publish orders by the identity's source column, ascending.
- Item 2, sentence 1 (Nothing in the app says …): holds (form §3 change 2; no shell change).
- Item 2, sentence 2 (KNOWN-LIMITATIONS item 90 takes new words …): holds (form §3 change 3, "in the advisor's words at the merge (§11)").
- Item 3 (Two bundles …): holds (form §3 change 3, D-7).
- Item 4, sentence 1 (… run on 2026-12-20, on today's code): holds. The trial ran at cb861719, the base. Note: PR #462 merged after 7bd2a70f. I did not diff product code from 7bd2a70f to 31165bc5, because my tools are read-only. Before the draft goes to the human, the custodian can confirm that no file under engine/ or kernel/src changed in behaviour.
- Item 4, sentence 2 (One such file was exported … three views.): holds (way 5: k1, k3, k4).
- Item 4, sentence 3 (The other cases went through the engine's area query … or through a statement of the same shape run outside the engine …): holds. Ways 1, 2 and 4 went through the engine stream; way 3 ran outside it and is the only way run under the setting.
- Item 4, sentence 4 (The app itself was not run.): holds.
- Item 4, sentence 5 (The piece's form had predicted …): holds. §4 has K2 as "Main: red", and Amendment 4 items 1 and 4 record K2 green.
- Item 4, sentence 6 (The piece's tests run the export again …): holds (K2, K3 and K5 at R2 again and at R3).
- Item 4, sentence 7 (If they show otherwise, the build stops …): holds, now that Amendment 6 item 5 is committed. Each case routes to the human:
  - K2 red, on main or after: invalidator 9, then the human.
  - K5 green on main: invalidator 2, then the human (Amendment 2 item 9 as Amendment 5 item 5 reads it).
  - K3 red: invalidator 8, then the human.
  - Note: a K5 red after the fix falls under no invalidator. It is a target test the build must make green before the piece can merge, as the form has always treated "green after". So the sentence holds on the reading that "show" means the tests' outcome at the merge.

## Findings

- **Correctness:** none. Amendment 6 changes no product code, no part of the form's §2, §7 or §8, and no prediction.
- **Evidence:** none. F1 and F2 are closed (check 1).
- **Architecture:** none.
- **Documentation:** none that must be fixed. Four observations, none blocking:
  1. Item 1 lists the test names among the places its words apply, then keeps the names as written.
  2. Item 4's K3 clause is true as a fact but bears on the Whole-dataset bullet, not on the first "Before" bullet.
  3. Draft item 4, sentence 1: "today's code" was not diffed past 7bd2a70f.
  4. Draft item 4, sentence 7: a K5 red after the fix falls under no invalidator, so the sentence holds on the merge-outcome reading.
- **Amendments proposed:** none.

## Files read (at D:/wt/read-main-31165bc5)

- state/directives/2026-12-20-advisor-ruling-adv-2026-12-20-10-item-90s-two-narrow-reads-every-finding-taken-amendment-6-draft-11-replaces-09-one-short-read-by-each-gate.md, whole.
- governance/forms/engine/NAN-IN-A-STORED-BOX-LEFT-OUT-OF-AN-AREA-FULL-PREREGISTRATION.md:
  - §3 change 2 to the end of §5 (form lines 135 to 244);
  - the Amendments section to the end, Amendment 6 whole;
  - a grep for the four superseded spans.
- state/consults/gates/2026-12-20-item-90-area-comparisons-a-row-whose-stored-box-holds-nan-form-gate-architect-3.md, whole.
- state/consults/gates/2026-12-20-item-90-area-comparisons-a-row-whose-stored-box-holds-nan-form-gate-reviewer-3.md: its headings and findings by grep; steps 2, 5, 6, 7 and 8; its Findings; its proposed amendment.
- state/consults/2026-12-20-advisor-draft-adv-2026-12-20-11-for-the-humans-approval-item-90s-change-to-what-a-current-view-export-carries-not-the-humans-words.md, whole.
- state/consults/2026-12-20-item-90-nan-box-area-trial-run-tester-report.md: headings by grep; sections 3 and 4.
- engine/src/stream.rs: `build_sql` whole; a grep for `stream_inner`, `prepare_float_filter`, `LIMIT` and `ORDER BY`.
- kernel/src/bin/publish-bundle.rs: a grep for bbox, limit and ViewportQuery; the query's construction.

REPORT PATH: state/consults/gates/2026-12-20-item-90-area-comparisons-a-row-whose-stored-box-holds-nan-form-gate-architect-4.md

No call was refused.

---

*Custodian's filing note (2026-12-20): the architect's short read of Amendment 6 (ADV-2026-12-20-10 item 5), whole as it arrived, its lines without the two-space indent the message frame adds (17476 bytes, sha256 635193d0812b433a0d66bc1cfac6870a87594139a36848ccfbcb7be1caefb13c). The architect a78f11c193c5b9d24, claude-opus-5-5 alone by the facts script, Read and Grep only, its calls from 2026-12-20T09:19:49Z to 2026-12-20T09:24:06Z; no call names the main checkout. It read main at 31165bc5837007509abf1ff2e4488b7529bbe2dc in a read checkout. The custodian's check of its excerpts against the files it names (the form, the trial run's report, and both gates' third reports): 17 non-empty lines in 8 plain fences: 17 appear byte for byte as whole lines of those files, none in none of them. On its third observation, the custodian's diff of engine, kernel/src and frontends from the trial base cb861719c4c6825e0b8808fe700f181a13b47e73 to 31165bc5837007509abf1ff2e4488b7529bbe2dc: 32 changed lines, every one led by a comment marker (pull request 462's cites). Its fourth observation, a K5 red after the fix under no invalidator, is the reviewer's O2 in other words; both mark the sentence holds. Its verdict is PASS WITH NOTES, every sentence of draft ADV-2026-12-20-11 holds, and it proposes no amendment.*
