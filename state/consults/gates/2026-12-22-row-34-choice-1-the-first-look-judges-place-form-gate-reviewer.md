VERDICT: PASS WITH NOTES — row 34 choice 1, the first look judges place, form gate, reviewer: blocking 3; corrections 24; facts that hold after both repairs 8 of 8; tests as predicted 12 of 12; mutation rows right 9 of 9 (two lists incomplete); a false complete in the model 1; a false over-budget left in the model 0 (two kinds by reading); posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: form-c1.md (21508 bytes, sha256 9695fdcd224caba2a52835e6471d4ed166fe8498a3cd9e1ffe679dd0ef59000c, equal to the brief) at main 21cc26f3 (main @ 21cc26f333f6ccca7d1f914f10d5b2bcd2bcf941; the form is not committed yet).

**Every test and mutation outcome below is a PREDICTION. No product code or test was run.** The model and the arithmetic are my own scripts, written from a reading of the code.

PASS WITH NOTES means: commit with the pairs, no redesign. The pairs add one condition to the canvas guard, one test (S9) and one mutation (M10).

## What blocks

**Correctness 1. The piece uncovers a false complete sentence that main hides.** The order:
1. The user presses Apply. A grid frame already exists.
2. The user pans before the new look's first batch arrives. After 120 ms that view, V, is planned (`hasPlanned` true).
3. The first batch arrives. `pushTileBatch` runs its one-shot auto-fit, unreported, to another view, F. No plan follows.
4. A later look batch cuts rows outside F. The form judges "outside", so the flag stays down.
5. V's tiles are whole and the look ends. With `hasPlanned` true, the terminal only calls `emitResidencyStatus()`. It says complete for V while the map shows F.

Rows of F can be missing, either because V's tiles let the look's rows go or because they lie past the look's 10,000-row limit. On main the look's flag keeps the over-budget sentence up here, and it is true.

- This is ordinary use: a pan after Apply while the first batch is slow. By paraphrase, ADV-2026-12-22-07 item 2 held choice 1 back for the same kind of reason.
- It also fires one of the form's own stops in §5: "A string is shown at a moment when it is untrue and was not shown there before."
- R4, R5, R6 and R8 close it, with S9 and M10 (R15, R16, R19, R20, R22, R23, R24).
- The same order **with no cut** gives a false complete on main today. That is a new lead, by reading only.

**Correctness 2. Four statements say more than the code will do.**
- C1 is contradicted by C4 and S6: a cut row outside the old view, before the auto-fit, still raises the flag (R2).
- §2.5, second bullet, is untrue when the look's cut lies in the view (R7).
- §2.7 says "a cut that matters to the view is still told". On a first open, after a move onto cut rows in the middle of the look, no line tells of them until the look ends. Main shows the over-budget sentence there, and it is true after the move (R8, R10).
- No test covers that move, and the form does not say so (R8).

**Evidence 3. The first step is missing, and two scenes can trip the form's own stop.**
- ADV-2026-12-22-30 item 4 orders the two cap tests set up on the base before any product line. §5 does not carry it (R21).
- S6 and S7 say only "a settled open". If that open's look sends [1] alone, a tile is 0.125 wide. A small move then asks for up to 165 tiles, over the 160 stop, in 80 of the 256 shifts I tried. In S6, letting the look end asks for 9240. An open with [1], then [1, 2] gives tiles 1.375 wide and at most 6 per plan (R13, R14).

**Documentation, must-fix before the merge:** R1, R3, R9, R11, R12, R17, R18.

No sentence in any pair is the human's wording; all are the form's own text.

## 2. The ruling, item by item

| ADV-2026-12-22-30 | In the form |
|---|---|
| 1, claim and exclusions | Present in general words. The kinds are not named, nor the time limit "until the covering fix is on main" (R3) |
| 2, point 2 (third ending's second half) | Kept out. The standing node is not mentioned (R9) |
| 2, point 3 (all honest endings) | Yes, C2. Its authority line is missing (R1) |
| 2, points 4 and 5 (order) | After both repairs, yes. "Before the covering fix's shell half" is missing (R1) |
| 2, points 6 and 7 | Named in §2.5 and §2.6 |
| 2, point 8 (ADR-028) | "no note", correct. Nowhere is a note called the human's to type |
| 3, reread of §0.4 | Yes, §0.3 |
| 4, first step | **Missing** (R21) |
| 5, posture | Yes, §2.9 |

One ruled point is still called open: §0.1's third bullet (R1). Nothing goes beyond the ruling.

## 3. Facts F1 to F8

All eight hold at 21cc26f3. After both repairs all eight still hold, two in other words.

- **F3:** the latch reads `isTileCutShort` instead of `isTilePartial`.
- **F8:** `isFillComplete` asks `isTileWhole`.
- No function that §2 edits is edited by B and C or by A, so the "Lead A changed a symbol" stop should not fire.
- B and C, and lead A, both change `emitResidencyStatus` and the plan and terminal paths. This piece only depends on them. S4 and S8 must be written against the final sentences after ADV-2026-12-22-33, which clears a standing failed-load sentence when a fill starts.

## 4. The change, member by member

- **Shape.** Every named function, field and caller exists as described. Every producer and reader of the new field and parameter is in the file table.
- **`bboxesIntersect`.** The move makes no import cycle. `handleViewportChange` uses it inside the session, so the session needs an import and an export. A bare `export … from` would not bind it locally. The form's words allow the right version.
- **"At most once, and only when a trim cut a row".** Possible after the trim and before `addBatch`. Whenever `overBudget` is true, at least one row not held is cut.

| Moment | Auto-fit guard |
|---|---|
| First open | Null before the first fit, so raised. Right |
| Apply, Clear | Null until the refit. Right, **except when the user moved before the first batch** (R5) |
| Reissue that keeps the camera | The camera stands and the shown box is used. Right |
| Saved view | `applyView` sets `hasAutoFitRef`, so the shown box is used. Right; the form does not name it |
| Second dataset | The canvas is keyed by dataset, so its refs are fresh. Right |

## 5. The model

`D:/wt-data/c1-fgate-1222/r/w/model2.mjs`. Tiles answer at once, so it does not see a tile that arrives late. Endings are for the form without my pairs. "True?" is about the sentence at rest.

| Case | Judged | Main, true? | Form, true? |
|---|---|---|---|
| Open; cut outside | outside | complete, yes (over budget during the look, no) | complete, yes |
| Open; cut in view | meets | over, yes | over, yes |
| Open; cut touches the edge | meets | over, yes | over, yes |
| Open; no geometry, held, or not finite | outside | complete, yes | complete, yes |
| Open; first batch cut before the fit | unknown | not loaded, yes | not loaded, yes |
| Open; outside then inside, and the reverse | both | over, yes | over, yes |
| Open; move onto the cut mid-look; clean / fails / Cancel | outside | complete / failed / stopped, yes | same, **untold until the look ends** |
| Open; cut in view, then move away | meets | complete, yes | complete, yes |
| S2 / S3 / S4 | outside | complete / over / not loaded, yes | same |
| Apply; first batch cut before the fit (S6) | unknown | over, yes | over, yes |
| Keep camera; plan; cut outside; clean (S7) | outside | **over, no** | complete, yes |
| The same; fails (S8) | outside | **over, no** | failed, yes |
| Keep camera; move onto the cut mid-look | outside | complete, yes | complete, yes |
| Apply; pan planned; fit elsewhere; no cut | none | **complete, no** | **complete, no** |
| The same; later batch cut outside the fit | outside | over, yes | **complete, NO (new)** |

Every order of up to four middle steps, 31,860 runs for each start:

| Start | False complete, main / form / form with R5 | False over budget, main / form / form with R5 |
|---|---|---|
| Open | 0 / 0 / 0 | 0 / 0 / 0 |
| Apply | 32 / 33 / 32 | 76 / 0 / 16 |
| Keep camera | 0 / 0 / 0 | 248 / 0 / 0 |

- **A batch judged "outside", then a move onto its rows before any plan:** yes, the flag stays down, on a first open. No false sentence shows. The rows are untold until the look ends.
- **Complete with a returned row missing:** one order only, the one in Correctness 1.
- **False over budget left, by reading:** (i) an in-view look cut on a reissue whose tile brings the row later, named in §2.6; (ii) the unknown-view raise after a plan, added by R8. R5's cost is the 16 runs above, fewer than main's 76.

## 6. The tests

Cap 7, 4 vertices a row, from `arith.mjs`. The first view is x -0.333 to 1.333, y -0.125 to 1.125. It meets row 1 and not row 2.

| Test | Scene and count | On the base |
|---|---|---|
| U1 to U4 | 4 kept, the next 4 cut; U4's held row costs 0 | red, field absent |
| S1 | 4, then 8 > 7; row 2 cut; 4 tiles, none meets row 2 | red at no-over-budget only |
| S2 | the look lets go 4, row 2 takes 4; 4 tiles | red, the same |
| S3 | rows 2 and 3 are 8 > 7; for example row 3 at x 11.2 to 12.2 | **passes** |
| S4 | as S1; all tiles refused | red at no-over-budget |
| S5 | row 2 stays (4), row 3 cut (8). Buildable: tile x 10.25 to 10.375, view inside it, row 3 from x 10.359 | **passes** |
| S6 | 8 > 7 with no camera fit | **passes** |
| S7, S8 | row 1 held costs 0, row 2 cut | red, also at the final sentence |

All are decided by an observable event. S3, S5 and S6 can pass on the base. U2 is stronger when the in-view row is the last one cut; otherwise judging only the first cut row passes it (R11).

**Mutations.** All nine turn their named tests red, by that change.
- M2 also reddens S3, S5 and S6. M3 also reddens U4, S2, S4, S7 and S8 (R17).
- M5 would redden S3 and S5 too if a call without `viewBox` were also read as outside (R18).
- M8 will probably redden existing session tests as well; the form records those and does not stop.

**Sums:** 112, 510 and 622 are right. With S9: 112, 545 and 657, under the 700 stop.

## 7. Shown strings

- No string changes. The new moments are those where complete, failed or not-loaded now stands in place of the look's over-budget line. All are true except the order in Correctness 1.
- Whose words, by `residencyStatus.ts`'s own comments:
  - The complete sentence and the over-budget sentence without a total are the advisor's.
  - The over-budget suffix is the human's wording.
  - The failed sentence is approved with the human's phrase.
  - The some-areas sentence was ruled as shipped.

## 8. Predictions, stops, sizes, limitations

- The stops are reachable. One was reached by reading (Correctness 1), and the 160-tile stop could be reached by chance (Evidence 3).
- KNOWN-LIMITATIONS items 7, 9 and 90 stay true. Item 90 covers all four kinds in R3.
- Walkthrough rows AK1 and AL1 stay true; the M7, L5 and L6 rows are not touched by a look's cut.
- "Block on sight" is complete with respect to §2.
- Owed and not said: the form's node also names choice 2 in its title. Marking it done would leave choice 2 without a node.

## 9. The three rules

Compared by script: each of the three quotes equals a whole line of the record. All three are kept: no operation or button, no scrolling control, and the camera is only read.

## 10. Posture

- (a) docs/09: this piece changes nothing.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): this piece changes nothing.
- (c) What the page may call, its commands or `capabilities/`: this piece changes nothing. Only the number of tile queries can differ.

## The pairs

Check by `ckpairs.mjs`: each OLD found once as whole lines, overlap 0 for every pair. Its last line: `pairs 24, faults 0: PASS`.

**R1** — §0.1 — NOT BLOCKING
OLD
```
- The advisor's word on the narrowed claim (§1, C2), to be entered here by its identifier before this form is committed.
```
NEW
```
- ADV-2026-12-22-30: the claim, with the rows §1, C2 leaves out by name; every honest ending allowed, which changes ADV-2026-12-22-07 item 5 in that point; this piece before the covering fix's shell half; no note for ADR-028 from this piece; the silent first open (§2.5) and the strokes (§2.6) accepted; the worker's first step (§5).
```
**R2** — §1, C1 — BLOCKING
OLD
```
1. **C1, the false sentence.** When every row the look cut and the map does not hold lies outside the shown view, the look raises no over-budget status. *Falsified by* S1 or S7 receiving a `candidate-over-budget` event.
```
NEW
```
1. **C1, the false sentence.** With the view known in C4's sense, when every row the look cut and the map does not hold lies outside the shown view, the look raises no over-budget status. *Falsified by* S1 or S7 receiving a `candidate-over-budget` event.
```
**R3** — §1, C2, the exclusion — NOT BLOCKING
OLD
```
   - **Excluded by name:** a row whose stored box does not find it. The area query does not return it, so the complete sentence can stand without it. That is KNOWN-LIMITATIONS item 90, on main before this piece and unchanged by it.
```
NEW
```
   - **Excluded by name (ADV-2026-12-22-30 item 1):** a row whose stored box does not find it, because the box is missing, not finite, inverted, or does not enclose its geometry. The area query does not return it, so the complete sentence can stand without it. That is KNOWN-LIMITATIONS item 90, on main before this piece and unchanged by it. The covering fix is to close the first three kinds; until it is on main they are excluded too.
```
**R4** — §1, C4 — BLOCKING
OLD
```
4. **C4, an unknown view.** While the canvas has no camera, no size, or an auto-fit still to come, the look raises the flag as before. *Falsified by* U3 or S6.
```
NEW
```
4. **C4, an unknown view.** While the canvas has no camera, no size, or an auto-fit still to come, or after the auto-fit replaced a view the user had moved to and until the next reported view, the look raises the flag as before. *Falsified by* U3, S6 or S9.
```
**R5** — §2.3, the guard — BLOCKING
OLD
```
- `pushTileBatch` passes `viewBox` for `INITIAL_TILE_KEY` only. The function answers the shown box when `hasAutoFitRef.current` is true, and null otherwise.
```
NEW
```
- `pushTileBatch` passes `viewBox` for `INITIAL_TILE_KEY` only. The function answers the shown box when `hasAutoFitRef.current` is true and the auto-fit did not replace a reported view, and null otherwise.
- Whether it did is one new ref: set at the auto-fit from `lastQueriedRef.current !== null`, read before `fitToExtent` clears it; cleared by `reportViewport`, `applyView` and `resetFitForNewGeneration`.
```
**R6** — §2.3, why — BLOCKING
OLD
```
**Why the auto-fit guard.** After an Apply or a Clear the camera still shows the old view while the new look's first batch is judged. The auto-fit then moves the camera onto that batch's whole extent, cut rows included. Judged against the old view, the flag would stay down with cut rows in the new one.
```
NEW
```
**Why the auto-fit guard.** After an Apply or a Clear the camera still shows the old view while the new look's first batch is judged. The auto-fit then moves the camera onto that batch's whole extent, cut rows included. Judged against the old view, the flag would stay down with cut rows in the new one.

**Why the second half of the guard.** After an Apply the user can pan before the new look's first batch arrives. That view is planned; the auto-fit then moves the camera elsewhere without a plan. The tiles' answer is then about a view no longer shown. Without the guard the complete sentence could show there with rows missing, where main shows the over-budget sentence.
```
**R7** — §2.5 — BLOCKING
OLD
```
- During a first open the over-budget sentence no longer shows for rows cut outside the view. Nothing shows in its place until the look ends, as when nothing was cut.
- On a reissue with a plan during the look, the line at the look's end is the tiles' own answer.
```
NEW
```
- During a first open, while the view is known in C4's sense, the over-budget sentence no longer shows for rows cut outside the view. Nothing shows in its place until the look ends, as when nothing was cut.
- On a reissue with a plan during the look, when the view is known in C4's sense and every cut row lies outside it, the line at the look's end is the tiles' own answer.
```
**R8** — §2.6, the look — BLOCKING
OLD
```
- A look's cut **inside** the view on a reissue after a plan: the flag stands until the next camera change, as today.
```
NEW
```
- A look's cut **inside** the view on a reissue after a plan: the flag stands until the next camera change, as today.
- A cut judged while the view is unknown in C4's sense: on a reissue after a plan the flag stands until the next camera change, as today, even when the cut rows lie outside the view.
- **A move during a first open.** No frame exists, so a move onto rows already judged outside plans nothing. No line tells of them until the look ends and the shown view is planned. No test covers it.
- **An auto-fit after a plan, with no cut.** After an Apply and a pan before the first batch, main can show the complete sentence over a view that was never planned. This piece neither repairs it nor adds to it.
```
**R9** — §2.6, the third ending — NOT BLOCKING
OLD
```
- KNOWN-LIMITATIONS item 90, and the second half of the third ending for a file with no usable covering column.
```
NEW
```
- KNOWN-LIMITATIONS item 90; and the second half of the third ending for a file with no usable covering column, which keeps its own node (ADV-2026-12-22-30 item 2).
```
**R10** — §2.7, ADR-010 — BLOCKING
OLD
```
- ADR-010 rule 5: a cut that matters to the view is still told. Rule 6: no new constant.
```
NEW
```
- ADR-010 rule 5: a cut in the view as it stands when the batch arrives is told at once; one the view moves onto later is told by that view's own plan, on a first open at the look's end. Rule 6: no new constant.
```
**R11** — §4.1, U2 — NOT BLOCKING
OLD
```
- **U2**, `row 34, U2: a trim that cuts one row in the view does not say so`. Two rows cut, one of them in view. Expected: false.
```
NEW
```
- **U2**, `row 34, U2: a trim that cuts one row in the view does not say so`. Two rows cut, the first outside the view and the last in it. Expected: false.
```
**R12** — §4.2, S4 — NOT BLOCKING
OLD
```
- **S4**, `row 34, S4: in a file with no usable covering column, a move onto the cut row ends on the some-areas-not-loaded sentence`. Every tile query is refused with the kernel's code `no_covering_bbox`. Expected: at rest after the move, exactly `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT`; row 2 not resident; no over-budget event.
```
NEW
```
- **S4**, `row 34, S4: in a file with no usable covering column, a move onto the cut row ends on the some-areas-not-loaded sentence`. Every tile query is refused with an `SkpCallError` of code `engine.no_covering_bbox`. Expected: at rest after the move, exactly `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT`; row 2 not resident; no over-budget event.
```
**R13** — §4.2, S6 — BLOCKING
OLD
```
- **S6**, `row 34, S6: after an Apply, a first batch cut before the auto-fit raises the over-budget status`. A settled open on row 1, then a reissue without `keepCamera`, whose first batch is [1, 2]. Expected: the last event after that batch is over budget.
```
NEW
```
- **S6**, `row 34, S6: after an Apply, a first batch cut before the auto-fit raises the over-budget status`. A settled open whose look sends [1], then [1, 2], so that a tile is 1.375 wide; then a reissue without `keepCamera`, whose first batch is [1, 2]. Expected: the last event after that batch is over budget.
```
**R14** — §4.2, S7 — BLOCKING
OLD
```
- **S7**, `row 34, S7: a refill whose look cuts rows outside the view after a pan ends on the tiles' own answer`. A settled open, then a reissue; its look sends [1]; a small camera change plans and the tiles end; the look sends [1, 2] and ends. Expected: complete; no over-budget event.
```
NEW
```
- **S7**, `row 34, S7: a refill whose look cuts rows outside the view after a pan ends on the tiles' own answer`. A settled open as in S6, then a reissue; events are counted from the reissue; its look sends [1]; a small camera change plans and the tiles end; the look sends [1, 2] and ends. Expected: complete; no over-budget event.
```
**R15** — §4.2, S8 and a new S9 — BLOCKING
OLD
```
- **S8**, `row 34, S8: a refill whose look cuts rows outside the view and then fails ends on the failure sentence`. As S7, with the look ending in `ProducerFailed`. Expected: exactly `SETTLED_PARTIAL_FAILURE_TEXT`; no over-budget event.
```
NEW
```
- **S8**, `row 34, S8: a refill whose look cuts rows outside the view and then fails ends on the failure sentence`. As S7, with the look ending in `ProducerFailed`. Expected: exactly `SETTLED_PARTIAL_FAILURE_TEXT`; no over-budget event.
- **S9**, `row 34, S9: after an Apply, a fit that replaced the user's own move raises the over-budget status for a later cut`. A settled open as in S6, then a reissue without `keepCamera`; a small camera change plans and the tiles end; the look sends [1], then [1, 2]. Expected: the last event after that batch is over budget.
```
**R16** — §4.3 — BLOCKING
OLD
```
**4.3 On the base.** U1 to U4 fail (the field does not exist). S1, S2, S4, S7 and S8 fail, each at its no-over-budget assertion, and S7 and S8 also at the final sentence. **S3, S5 and S6 pass:** they hold what must not change.
```
NEW
```
**4.3 On the base.** U1 to U4 fail (the field does not exist). S1, S2, S4, S7 and S8 fail, each at its no-over-budget assertion, and S7 and S8 also at the final sentence. **S3, S5, S6 and S9 pass:** they hold what must not change.
```
**R17** — §4.5, M2 and M3 — NOT BLOCKING
OLD
```
| M2 | the ingest answers true whenever a trim cut a row | U2, U3 |
| M3 | the ingest judges the whole batch's extent and not the cut rows' | U1, S1 |
```
NEW
```
| M2 | the ingest answers true whenever a trim cut a row | U2, U3, S3, S5, S6, S9 |
| M3 | the ingest judges the whole batch's extent and not the cut rows' | U1, U4, S1, S2, S4, S7, S8 |
```
**R18** — §4.5, M5 — NOT BLOCKING
OLD
```
| M5 | an unknown view counts as "outside" | U3, S6 |
```
NEW
```
| M5 | an unknown view counts as "outside"; a call without `viewBox` keeps its answer | U3 (its null half), S6, S9 |
```
**R19** — §4.5, M8 to M10 — BLOCKING
OLD
```
| M8 | the session never raises the flag at an ingest | S3, S5, S6 |
| M9 | `isFillComplete` skips its check of each covering tile | S4 |
```
NEW
```
| M8 | the session never raises the flag at an ingest | S3, S5, S6, S9 |
| M9 | `isFillComplete` skips its check of each covering tile | S4 |
| M10 | the canvas ignores that the auto-fit replaced a reported view | S9 |
```
**R20** — §4.5, the comments — BLOCKING
OLD
```
Directly above each new `it(`, within 500 characters of its name: `// RECORDED MUTATION (M<n>, row 34 choice 1's form, section 4.5): <the mutation in words>.` Later: `// OBSERVED AT <commit> (mutation M<n>): <the assertion as printed> Reverted after observing.` The comment names M3 for U1; M2 for U2; M5 for U3; M4 for U4; M1 for S1, S2, S7 and S8; M8 for S3; M9 for S4; M6 for S5; M7 for S6. `scripts/plan/verify-mutation.mjs` checks the names only; a run of it is not an observation of a mutation.
```
NEW
```
Directly above each new `it(`, within 500 characters of its name: `// RECORDED MUTATION (M<n>, row 34 choice 1's form, section 4.5): <the mutation in words>.` Later: `// OBSERVED AT <commit> (mutation M<n>): <the assertion as printed> Reverted after observing.` The comment names M3 for U1; M2 for U2; M5 for U3; M4 for U4; M1 for S1, S2, S7 and S8; M8 for S3; M9 for S4; M6 for S5; M7 for S6; M10 for S9. `scripts/plan/verify-mutation.mjs` checks the names only; a run of it is not an observation of a mutation.
```
**R21** — §5, the first step — BLOCKING
OLD
```
- **R1, red on the base.** All test changes, the four product files at `<base>`. Predicted to fail exactly as §4.3 says.
```
NEW
```
- **The first step (ADV-2026-12-22-30 item 4).** Before any product line changes, S5, S6 and S9 are set up on the base and must pass there. If one does not, stop.
- **R1, red on the base.** All test changes, the four product files at `<base>`. Predicted to fail exactly as §4.3 says.
```
**R22** — §5, R3 — BLOCKING
OLD
```
- **R3, M1 to M9** as §4.5 predicts. After each, the product files match the head again.
```
NEW
```
- **R3, M1 to M10** as §4.5 predicts. After each, the product files match the head again.
```
**R23** — §5, the gate — BLOCKING
OLD
```
**The gate repeats** R1, R2, M1, M5, M6 and M7.
```
NEW
```
**The gate repeats** R1, R2, M1, M5, M6, M7 and M10.
```
**R24** — §7 — BLOCKING
OLD
```
| `frontends/shell/src/residency/candidateArmSession.firstLookPlace.test.tsx` | 420 |
| **In all, 6 files: product 112, tests 510** | **622** |
```
NEW
```
| `frontends/shell/src/residency/candidateArmSession.firstLookPlace.test.tsx` | 455 |
| **In all, 6 files: product 112, tests 545** | **657** |
```

## To the advisor, in one place

1. **Correctness 1: the guard, or wait?** My pairs keep main's behaviour in that order, at the cost of a sometimes false over-budget line there, as today. The other way is to repair the lead first (item 2) and drop R4 to R6, S9 and M10. I recommend the guard.
2. **A new lead on main, by reading only:** after Apply and a pan before the first batch, the auto-fit moves the view with no plan, and complete can show with rows missing. It needs a probe, a grade and a node; I found none in the plan by search.
3. **Choice 2 needs its own node,** or this piece's node must stay open after the merge.
4. **S9 adds 35 test lines** to the size table.

To the human: nothing.

## Files read

- **Whole:** form-c1.md, draft-c1.md, adv-30.md, adv-33.md, form-bc.md, form-a.md; `tileIngest.ts`, `extent.ts`, `candidateArmSession.realIngest.test.tsx`.
- **In part:** `candidateArmSession.ts`, `WorkingCanvas.tsx`, `tileResidentSet.ts`, `tileGrid.ts`, `tileGridConstants.ts`, `viewportBbox.ts`, `tileViewportStreamManager.ts`, `residencyStatus.ts`, `App.tsx`, `tileIngest.test.ts`, `candidateArmSession.test.ts`, `kernel/src/skp.rs`, KNOWN-LIMITATIONS items 7, 9 and 90, walkthrough rows AK1 and AL1, `governance/PLAN.yaml`, ADR-010 rules 5 and 6, ADV-2026-12-22-04 and -07, the human's message of 2026-12-17.

**Not read:** ADR-006 and ADR-028 in full; docs/09, ADR-019 and ADR-020 (the posture lines rest on the file list); the bodies of the e2e suites; `release/v0.2`; the architect's gate of this form.

**Departures from the brief:**
- A few prints passed 200 lines.
- I read `governance/PLAN.yaml` in the main checkout for node names newer than 21cc26f3.
- My first model had two faults of its own: it forgot the B and C repair's lost-row rule, and it allowed a debounce with no move. I corrected them in a new file and left the first one unedited.
- My scripts and two output files are in `D:/wt-data/c1-fgate-1222/r/w`. Nothing else was written, and no repository was changed.

REPORT PATH: state/consults/gates/2026-12-22-row-34-choice-1-the-first-look-judges-place-form-gate-reviewer.md

No call was refused.

---

*Custodian's filing note (2026-12-22): the reviewer's form gate for row 34 choice 1, ordered by ADV-2026-12-22-30, as it arrived, its lines without the two-space indent the message frame adds (27159 bytes, sha256 efccb6ec66a9c83cb145d3133e6e2713f32b29b6bc3b8825b62168580ac9e77d). The text it judges is the form inside the architect's filed draft (21508 bytes, sha256 9695fdcd224caba2a52835e6471d4ed166fe8498a3cd9e1ffe679dd0ef59000c). The custodian checked by script that each of the twenty-four old blocks stands once in it and that no two pairs name one line, and compared the totals of the reviewer's last model run with the report.*
