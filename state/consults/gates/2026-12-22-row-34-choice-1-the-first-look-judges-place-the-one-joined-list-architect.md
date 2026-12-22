VERDICT: ONE LIST — row 34 choice 1: pairs 40, blocking 29; from the architect's 19: used 9, merged 10, left out 0; from the reviewer's 24: used 13, merged 11, left out 0; places where a fact gave way 5; the guard sound no (one hole as found; J12 closes it); tests 14; mutations 10; files 6; lines 664, stop 700; points for the advisor 2
Reviewed: form-c1.md (sha256 9695fdcd224caba2a52835e6471d4ed166fe8498a3cd9e1ffe679dd0ef59000c, as given, not recomputed) at main @ 21cc26f333f6ccca7d1f914f10d5b2bcd2bcf941. The form is not committed yet.

REPORT PATH: state/consults/gates/2026-12-22-row-34-choice-1-the-first-look-judges-place-the-one-joined-list-architect.md

**Everything is by reading. Every outcome of a test or a mutation is a PREDICTION.** Sentences about a ruling or a gate are paraphrases unless in quotation marks. "The look" is the untiled first look; "the flag" is the over-budget flag.

Every choice of ADV-2026-12-22-36 item 6 is carried out. In one, the guard's behaviour stands as ruled, but the way it is kept had to change (fact 1 below).

# 1. Places where a fact gave way

1. **The guard's ref (R5 gives way to the code).** R5 sets the ref from `lastQueriedRef` and clears it in `resetFitForNewGeneration` and `applyView`. After an issued Apply or Clear, `applyFilter` in `App.tsx` calls `resetFitForNewGeneration` a second time. That sets `lastQueriedRef` to null and does not cancel the waiting plan.
   - A pan reported between the reissue's start and that second call is forgotten, but its plan still runs. The fit then reads null and the view counts as known. The false complete sentence can show.
   - This needs a pan inside one request round trip. ADV-2026-12-22-36 item 3 says the piece may not uncover that sentence, and closing the hole adds no line of cost worth naming, so J12 closes it.
2. **When a late move is told (R10 gives way to A9).** R10 says "on a first open at the look's end". A later cut that lies in the new view tells sooner. J18 says both.
3. **S7's reissue (A13 gives way to R14 and the reviewer's model).** A13 writes S7 "without `keepCamera`". S7 is a refill, and the model's row for S7 and S8 keeps the camera. J27 uses `keepCamera`, which also gives that path its only test.
4. **S7's settled open (A13 gives way to R13 and R14).** A look that sends [1] only makes tiles so small that a small move can ask for up to 165 tiles, over the form's stop of 160. The open sends [1], then [1, 2].
5. **The product sum of 112 (both gates give way to a recount).** The guard adds lines to `WorkingCanvas.tsx`. Its ceiling goes from 35 to 42, and the product sum to 119.

A name only, no fact: both gates wrote an S9. The reviewer's keeps the name. The architect's (a cut row in the shown view) is **S10**.

# 2. The guard, case by case

"R5" is the guard as found. "J12" is one ref with the values "none", "reported" and "replaced".

| Moment | R5 | J12 |
|---|---|---|
| First open | Unknown before the fit, known after it | The same |
| Apply or Clear, no pan | Unknown until the refit, then known | The same: the ref stays "none" |
| Apply or Clear, pan reported after the request was issued, before the first batch | Unknown after the fit. Right | The same: "replaced" |
| **Apply or Clear, pan reported while the request is being issued** | **Known after the fit. Wrong** | Unknown. Right: the second reset does not touch the ref |
| A pan just before Apply, still in its 120 ms | Right: the reissue cancels the waiting plan | Right: `clearAllTiles` sets "none" after that cancel |
| Reissue keeping the camera | Known, and the shown box is used | The same |
| Saved view | Known | The same: `applyView` runs in the turn of the reissue, after `clearAllTiles` |
| Resize | A growth after a reported view reports; after an unreported fit it only shows | The same: the ref moves only on a report |
| Zoom to layer or to a selection | Reports, so known | The same: "reported" |
| Second dataset | The canvas is mounted anew | The same |

# 3. The forty-three

| From | Pair | How |
|---|---|---|
| A1 | J1 | merged with R1; its last bullet is now ADV-2026-12-22-36 |
| A2 | J2 | used |
| A3 | J4 | used |
| A4 | J5 | merged with R2 |
| A5 | J6 | merged with R3 |
| A6 | J7 | used; its S9 is S10 |
| A7 | J9 | used |
| A8 | J11 | used |
| A9 | J14 | merged with R7 and one bullet of R8 |
| A10 | J17 | used; last bullet reworded by ADV-2026-12-22-36 item 2 |
| A11 | J19 | used |
| A12 | J25 | used |
| A13 | J27 | merged; facts 3 and 4 |
| A14 | J28 | merged with R16 |
| A15 | J29 | merged with R17 |
| A16 | J32 | merged with R20 |
| A17 | J33 | merged with R21 |
| A18 | J35 | merged with R23 |
| A19 | J36 | used |
| R1 | J1 | merged with A1 |
| R2 | J5 | merged with A4 |
| R3 | J6 | merged with A5 |
| R4 | J8 | used; reworded as the one definition of "known" |
| R5 | J12 | used; fact 1 |
| R6 | J13 | used |
| R7 | J14 | merged with A9 |
| R8 | J15 | used; its bullet on a first open is in J14 (i) |
| R9 | J16 | used |
| R10 | J18 | used; fact 2 |
| R11 | J22 | used |
| R12 | J24 | used |
| R13 | J26 | used |
| R14 | J27 | merged with A13 |
| R15 | J27 | merged with A13; one step added for fact 1 |
| R16 | J28 | merged with A14 |
| R17 | J29 | merged with A15 |
| R18 | J30 | used |
| R19 | J31 | used; S10 added to M8 |
| R20 | J32 | merged with A16 |
| R21 | J33 | merged with A17 |
| R22 | J34 | used |
| R23 | J35 | merged with A18 |
| R24 | J39 | used; fact 5 |

From neither gate: J3, J10, J20, J21, J23, J37, J38, J40.

# 4. The pairs

No pair holds text that a user reads. No sentence in them is the human's wording.

**J1** — §0.1, second and third bullets; from architect 1, reviewer 1
BLOCKING
OLD
```
- ADV-2026-12-22-07 items 2, 5 and 6: the repairs of leads B and C and of lead A go first; the third ending; choice 2 waits.
- The advisor's word on the narrowed claim (§1, C2), to be entered here by its identifier before this form is committed.
```
NEW
```
- ADV-2026-12-22-07 items 2, 5 and 6: the repairs of leads B and C and of lead A go first; the third ending, widened by the next line; choice 2 waits.
- ADV-2026-12-22-30. Item 1 accepts the claim of §1 with two kinds of row excluded by name (C2). Item 2, point 3, allows every honest ending, which changes ADV-2026-12-22-07 item 5 in that point: over budget, not loaded, failed, and filling stopped after a Cancel. Point 5 puts this piece before the shell's half of the covering fix. Points 6 and 7 accept what §2.5 and §2.6 say of a first open and of a stroke. Point 8: no note for ADR-028. Item 4 orders the first step of §5.
- ADV-2026-12-22-33: what lead A's repair adds to the code this piece stands on.
- ADV-2026-12-22-36, on this form's two gates. Item 1 accepts the four moments §2.5 names. Item 3 orders the second half of the guard of §2.3. Item 4 gives the order on main with no cut (§2.6) a node of its own. Item 5 gives choice 2 its own node.
```

**J2** — §0.3, third bullet; from architect 2, reviewer none
NOT BLOCKING
OLD
```
- Their merge commits are entered here as two lines of record before the first commit of code. The architect re-reads §0.4 at the later of the two. A fact that no longer holds stops the piece.
```
NEW
```
- Their merge commits are entered here as two lines of record before the first commit of code. The architect re-reads §0.4 at the later of the two, and with it: the block of F2; the predicate the latch reads (F3); the look's terminal (F4); `isFillComplete` and the residency accessor (F8); where `emitResidencyStatus` clears the failed-load sentence; `relinquishFill`; and lead A's note on ADR-028 against §2.7. A fact that holds in other words is entered in those words. A fact that no longer holds stops the piece.
```

**J3** — §0.4, F8, and a new F9 after it; from architect none, reviewer none (the guard's hole)
BLOCKING
OLD
```
- **F8.** Complete is sent only when `isFillComplete()` holds, no change is pending and no look is running.
```
NEW
```
- **F8.** Complete is sent only when `isFillComplete()` holds, no change is pending and no look is running.
- **F9.** `reissueUnrestricted` cancels a waiting plan, then calls the canvas's `clearAllTiles` once, just before its `resetFitForNewGeneration`. After an issued Apply or Clear, `applyFilter` (`frontends/shell/src/App.tsx`) calls `resetFitForNewGeneration` a second time, and not `clearAllTiles`. So a view reported while the request was being issued is gone from `lastQueriedRef` before the first batch, and its plan still runs.
```

**J4** — §0.5; from architect 3, reviewer none
NOT BLOCKING
OLD
```
**0.5 Hypothesis, with its discriminator.** *That the false sentence outlasts the look only on a reissue where a plan ran during the look.* Discriminator: S7 fails on the base at its final sentence, and S1 fails there only at its no-over-budget assertion.
```
NEW
```
**0.5 Hypothesis, with its discriminator.** *That the false sentence outlasts the look on a reissue where a plan ran during the look, and not on a first open.* Discriminator: S7 fails on the base at its final sentence, and S1 fails there only at its no-over-budget assertion. That there is no third way rests on reading F3 and F4, not on a test.
```

**J5** — §1, C1; from architect 4, reviewer 2
BLOCKING
OLD
```
1. **C1, the false sentence.** When every row the look cut and the map does not hold lies outside the shown view, the look raises no over-budget status. *Falsified by* S1 or S7 receiving a `candidate-over-budget` event.
```
NEW
```
1. **C1, the false sentence.** While the shown view is known (C4 says when), a batch of the look whose cut rows, those the map does not hold, all lie outside that view raises no over-budget status. *Falsified by* S1 or S7 receiving a `candidate-over-budget` event.
```

**J6** — §1, C2, the exclusion; from architect 5, reviewer 3
BLOCKING
OLD
```
   - **Excluded by name:** a row whose stored box does not find it. The area query does not return it, so the complete sentence can stand without it. That is KNOWN-LIMITATIONS item 90, on main before this piece and unchanged by it.
```
NEW
```
   - **Excluded by name (ADV-2026-12-22-30 item 1), two kinds of row** that an area query can leave out, so that the complete sentence can stand without them:
     - a row whose stored box is finite and in order but does not enclose its geometry. That is KNOWN-LIMITATIONS item 90, and no planned repair closes it;
     - a row whose stored box is missing, not finite or inverted, until the covering fix, which is to close these, is on main. Item 90 names these too.
   - For both kinds the false sentence shows after a move on main today as often as with this piece.
```

**J7** — §1, C3; from architect 6, reviewer none
BLOCKING
OLD
```
3. **C3, a cut row in view.** When a cut row the map does not hold meets the shown view, the look raises the flag as before. *Falsified by* U2.
```
NEW
```
3. **C3, a cut row in view.** When a cut row the map does not hold meets the shown view, the look raises the flag as before. *Falsified by* U2 at the ingest, or S10 through the canvas and the session.
```

**J8** — §1, C4, the one definition of "known"; from architect none, reviewer 4
BLOCKING
OLD
```
4. **C4, an unknown view.** While the canvas has no camera, no size, or an auto-fit still to come, the look raises the flag as before. *Falsified by* U3 or S6.
```
NEW
```
4. **C4, an unknown view.** The shown view is **known** when the canvas has a camera and a size, no auto-fit is still to come, and the last auto-fit did not replace a view reported since the last clear of all tiles. If it did, the view is known again from the next reported view on. While the view is not known, the look raises the flag as before. §1 and §2 use the word in this sense only; §2.3 says how the canvas tells. *Falsified by* U3, S6 or S9.
```

**J9** — §1, C5; from architect 7, reviewer none
BLOCKING
OLD
```
5. **C5, tiles.** A covering tile's cut raises the flag, marks the tile partial and cancels it wherever its cut rows lie, as before. *Falsified by* S3 or S5.
```
NEW
```
5. **C5, tiles.** A covering tile's cut raises the flag, leaves the tile incomplete and cancels its stream wherever its cut rows lie, as before. *Falsified by* S5, which asserts all three, or S3 for the flag.
```

**J10** — §1, C6; from architect none, reviewer none (contradiction with C4)
BLOCKING
OLD
```
6. **C6, a failed look.** On a reissue after a plan, a look that cut rows only outside the view and then failed ends in `SETTLED_PARTIAL_FAILURE_TEXT`, not in the over-budget sentence. *Falsified by* S8.
```
NEW
```
6. **C6, a failed look.** On a reissue after a plan, a look that cut rows only outside the view, while that view was known (C4), and then failed ends in `SETTLED_PARTIAL_FAILURE_TEXT`, not in the over-budget sentence. *Falsified by* S8.
```

**J11** — §1, "May not be claimed"; from architect 8, reviewer none
BLOCKING
OLD
```
**May not be claimed:** anything at the shipped cap or on the real engine; how often the false sentence showed or for how long; any speed; anything about choice 2, lead A, B or C, item 90 or `release/v0.2`; that `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT` is right in its second half for a file with no usable covering column; that a test passed before its run is filed.
```
NEW
```
**May not be claimed:** anything at the shipped cap or on the real engine; how often the false sentence showed or for how long; any speed; anything about choice 2, lead A, B or C, item 90 or `release/v0.2`; that `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT` is right in its second half for a file with no usable covering column; that `SETTLED_PARTIAL_FAILURE_TEXT` is strictly true in C6, where the tiles may have brought every part of the view; that the status line is right during a move, before its plan runs; that a test passed before its run is filed.
```

**J12** — §2.3, first bullet, the guard; from architect none, reviewer 5
BLOCKING
OLD
```
- `pushTileBatch` passes `viewBox` for `INITIAL_TILE_KEY` only. The function answers the shown box when `hasAutoFitRef.current` is true, and null otherwise.
```
NEW
```
- `pushTileBatch` passes `viewBox` for `INITIAL_TILE_KEY` only. The function answers the shown box when the view is known (C4), and null otherwise. Beside the camera and the size, known means here: `hasAutoFitRef.current` is true, and the auto-fit did not replace a reported view.
- Whether it did is one new ref with three values. It starts as "none", and `clearAllTiles` sets it back to "none". `reportViewport` sets it to "reported". The auto-fit in `pushTileBatch` turns "reported" into "replaced" and leaves the other two as they are. Only "replaced" makes the view unknown.
- `resetFitForNewGeneration` does not touch this ref, because of its second call after an Apply (F9). `applyView` does not either: its product caller runs in the turn of the first look's reissue, after `clearAllTiles`.
```

**J13** — §2.3, why; from architect none, reviewer 6
BLOCKING
OLD
```
**Why the auto-fit guard.** After an Apply or a Clear the camera still shows the old view while the new look's first batch is judged. The auto-fit then moves the camera onto that batch's whole extent, cut rows included. Judged against the old view, the flag would stay down with cut rows in the new one.
```
NEW
```
**Why the auto-fit guard.** After an Apply or a Clear the camera still shows the old view while the new look's first batch is judged. The auto-fit then moves the camera onto that batch's whole extent, cut rows included. Judged against the old view, the flag would stay down with cut rows in the new one.

**Why the second half of the guard.** After an Apply the user can pan before the new look's first batch arrives. That view is planned; the auto-fit then moves the camera elsewhere without a plan. The tiles' answer is then about a view no longer shown. Without the guard the complete sentence could show there with rows missing, where main shows the over-budget sentence.
```

**J14** — §2.5, second and third bullets; from architect 9, reviewer 7 (and one bullet of 8)
BLOCKING
OLD
```
- During a first open the over-budget sentence no longer shows for rows cut outside the view. Nothing shows in its place until the look ends, as when nothing was cut.
- On a reissue with a plan during the look, the line at the look's end is the tiles' own answer.
```
NEW
```
- During a first open, while the view is known (C4), the over-budget sentence no longer shows for rows cut outside the view. Nothing shows in its place until the look ends, as when nothing was cut. At rest after an open the line is what it is on main: the look's end plans, and the plan sets the flag again.
- On a reissue with a plan during the look, when the view is known and every cut row lies outside it, the line at the look's end is the tiles' own answer.
- **Four moments where main shows the over-budget sentence and this piece does not, named and left (accepted by ADV-2026-12-22-36 item 1):**
  - **(i) A move during a first open** onto rows the look has already cut. No tile frame exists yet, so the move plans nothing. Nothing shows until a later cut in the new view raises the flag, or the look ends and the shown view is planned. The complete sentence cannot show, since the look is running (F8). No test covers this move.
  - **(ii) A move onto the cut rows after a reissue** whose look ended after a plan. The complete sentence was true when it came. It stands through the move and the 120 ms after its last camera change, until the plan runs, and is untrue meanwhile. On main this is so after any settled complete view; this piece adds one way to it.
  - **(iii) C6.** The failure sentence says that part of the view failed to load, also when the tiles brought every part. Main shows it in the same way when such a look fails with nothing cut.
  - **(iv) A file with no usable covering column,** on such a reissue. The "not loaded" sentence shows at the look's end, and its second half is untrue, as after any plan on main. It has its node (§2.6).
```

**J15** — §2.6, first and second bullets; from architect none, reviewer 8
BLOCKING
OLD
```
- **Choice 2:** a tile's trim that falls only outside the view.
- A look's cut **inside** the view on a reissue after a plan: the flag stands until the next camera change, as today.
```
NEW
```
- **Choice 2:** a tile's trim that falls only outside the view. It gets a node of its own when this piece merges (ADV-2026-12-22-36 item 5).
- A look's cut **inside** the view on a reissue after a plan: the flag stands until the next camera change, as today.
- A cut judged while the view is not known (C4): on a reissue after a plan the flag stands until the next camera change, as today, even when the cut rows lie outside the view.
- **An auto-fit after a plan.** After an Apply and a pan before the first batch, main can show the complete sentence over a view that was never planned: with no cut, or with a cut that came before the panned view's plan, since that plan sets the flag again. This piece neither repairs it nor adds to it. It has a node of its own (ADV-2026-12-22-36 item 4).
```

**J16** — §2.6, fourth bullet; from architect none, reviewer 9
NOT BLOCKING
OLD
```
- KNOWN-LIMITATIONS item 90, and the second half of the third ending for a file with no usable covering column.
```
NEW
```
- KNOWN-LIMITATIONS item 90; and the second half of the third ending for a file with no usable covering column, which keeps its own node (ADV-2026-12-22-30 item 2, point 2).
```

**J17** — §2.6, last bullet; from architect 10, reviewer none
BLOCKING
OLD
```
- The nodes `complete-sentence-does-not-outlive-an-accepted-camera-change` and `over-budget-sentence-stays-up-through-a-fill`.
```
NEW
```
- The node `complete-sentence-does-not-outlive-an-accepted-camera-change`: §2.5 (ii) is one more way to it, and is written on its record. §2.5 (i) and (iii) each get a line there (ADV-2026-12-22-36 item 2).
- The node `over-budget-sentence-stays-up-through-a-fill`.
```

**J18** — §2.7, the ADR-010 bullet; from architect none, reviewer 10
BLOCKING
OLD
```
- ADR-010 rule 5: a cut that matters to the view is still told. Rule 6: no new constant.
```
NEW
```
- ADR-010 rule 5: a cut in the view as it stands when the batch arrives is told at once, and so is every cut while the view is not known. One the view moves onto later is told by that view's own plan or by a later cut in it; on a first open, at the latest when the look ends (§2.5 (i)). Rule 6: no new constant.
```

**J19** — §2.7, the ADR-028 bullet; from architect 11, reviewer none
NOT BLOCKING
OLD
```
- **ADR-028:** no note. The look is not part of the cover. The latch, the protection of tiles in view, durable partiality and Amendment 2's reopen condition are not touched.
```
NEW
```
- **ADR-028:** no note (ADV-2026-12-22-30 item 2, point 8). The look is not part of the cover, so the notes on the latch do not speak of it. The latch, the protection of tiles in view, durable partiality and Amendment 2's reopen condition 2 are not touched.
```

**J20** — §3, row 3; from architect none, reviewer none (follows S10)
NOT BLOCKING
OLD
```
  - row 3 beside row 2, placed by each test.
```
NEW
```
  - row 3, placed by each test that uses it: beside row 2, or in S10 inside row 1's box.
```

**J21** — §3, setup assertions; from architect none, reviewer none (follows S6 to S10)
NOT BLOCKING
OLD
```
- **Setup assertions:** after the look's first batch the shown view meets row 1 and not row 2; after the move it meets row 2 and not row 1.
```
NEW
```
- **Setup assertions,** in S1 to S5: after the look's first batch the shown view meets row 1 and not row 2; after the move, where a test has one, it meets row 2 and not row 1. The other tests follow §4.2.
```

**J22** — §4.1, U2; from architect none, reviewer 11
NOT BLOCKING
OLD
```
- **U2**, `row 34, U2: a trim that cuts one row in the view does not say so`. Two rows cut, one of them in view. Expected: false.
```
NEW
```
- **U2**, `row 34, U2: a trim that cuts one row in the view does not say so`. Two rows cut, the first outside the view and the last in it. Expected: false.
```

**J23** — §4.2, the heading line; from architect none, reviewer none (follows R14)
NOT BLOCKING
OLD
```
**4.2 New file `frontends/shell/src/residency/candidateArmSession.firstLookPlace.test.tsx`**, describe "row 34, choice 1: the first look judges place". "No over-budget event" means none over the whole run.
```
NEW
```
**4.2 New file `frontends/shell/src/residency/candidateArmSession.firstLookPlace.test.tsx`**, describe "row 34, choice 1: the first look judges place". "No over-budget event" means none over the whole run; in S7 and S8, none from the reissue on.
```

**J24** — §4.2, S4; from architect none, reviewer 12
NOT BLOCKING
OLD
```
- **S4**, `row 34, S4: in a file with no usable covering column, a move onto the cut row ends on the some-areas-not-loaded sentence`. Every tile query is refused with the kernel's code `no_covering_bbox`. Expected: at rest after the move, exactly `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT`; row 2 not resident; no over-budget event.
```
NEW
```
- **S4**, `row 34, S4: in a file with no usable covering column, a move onto the cut row ends on the some-areas-not-loaded sentence`. Every tile query is refused with an `SkpCallError` of code `engine.no_covering_bbox`. Expected: at rest after the move, exactly `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT`; row 2 not resident; no over-budget event.
```

**J25** — §4.2, S5; from architect 12, reviewer none
BLOCKING
OLD
```
- **S5**, `row 34, S5: a covering tile that cuts a row outside the view still raises the over-budget status`. The look sends [1] only. The view moves inside one tile. That tile sends [2, 3], with row 3 in the tile and outside the view. Expected: an over-budget event.
```
NEW
```
- **S5**, `row 34, S5: a covering tile that cuts a row outside the view still raises the over-budget status`. The look sends [1] only, so the tiles are small. Row 3 is at (11..12, 0..1), so rows 2 and 3 meet at x = 11. The view moves inside the one tile whose right edge is x = 11, taken from the manager's own frame and level, and stays left of 11. That tile sends [2, 3]. Setup assertions: one tile is asked for after the move; its box meets row 3; the shown view does not. Expected: an over-budget event; the tile's stream cancelled; the tile not complete.
```

**J26** — §4.2, S6; from architect none, reviewer 13
BLOCKING
OLD
```
- **S6**, `row 34, S6: after an Apply, a first batch cut before the auto-fit raises the over-budget status`. A settled open on row 1, then a reissue without `keepCamera`, whose first batch is [1, 2]. Expected: the last event after that batch is over budget.
```
NEW
```
- **S6**, `row 34, S6: after an Apply, a first batch cut before the auto-fit raises the over-budget status`. A settled open whose look sends [1], then [1, 2], so that a tile is 1.375 wide; then a reissue without `keepCamera`, whose first batch is [1, 2]. Expected: the last event after that batch is over budget.
```

**J27** — §4.2, S7 and S8, with S9 and S10 after them; from architect 13, reviewer 14 and 15
BLOCKING
OLD
```
- **S7**, `row 34, S7: a refill whose look cuts rows outside the view after a pan ends on the tiles' own answer`. A settled open, then a reissue; its look sends [1]; a small camera change plans and the tiles end; the look sends [1, 2] and ends. Expected: complete; no over-budget event.
- **S8**, `row 34, S8: a refill whose look cuts rows outside the view and then fails ends on the failure sentence`. As S7, with the look ending in `ProducerFailed`. Expected: exactly `SETTLED_PARTIAL_FAILURE_TEXT`; no over-budget event.
```
NEW
```
- **S7**, `row 34, S7: a refill whose look cuts rows outside the view after a pan ends on the tiles' own answer`. A settled open as in S6, then a reissue with `keepCamera`, as a Colour-by refill makes; events are counted from the reissue; its look sends [1]; a small camera change plans and the tiles end; the look sends [1, 2] and ends. Expected: complete; no over-budget event.
- **S8**, `row 34, S8: a refill whose look cuts rows outside the view and then fails ends on the failure sentence`. As S7, with the look ending in `ProducerFailed`. Expected: exactly `SETTLED_PARTIAL_FAILURE_TEXT`; no over-budget event.
- **S9**, `row 34, S9: after an Apply, a fit that replaced the user's own move raises the over-budget status for a later cut`. A settled open as in S6, then a reissue without `keepCamera`; a small camera change is reported; the canvas's `resetFitForNewGeneration` is called once more, as `applyFilter` does after an issued request (F9); the plan runs and the tiles end, before the look's first batch; the look sends [1], then [1, 2]. Expected: the last event after that batch is over budget.
- **S10**, `row 34, S10: a first look that cuts a row in the shown view raises the over-budget status`. The look sends [1], and the auto-fit shows row 1. It then sends [1, 3], with row 3 at (0.2..0.8, 0.2..0.8). Setup assertion: the shown view is known and meets row 3. Expected: the last event after that batch is over budget; row 3 not resident.
```

**J28** — §4.3; from architect 14, reviewer 16
BLOCKING
OLD
```
**4.3 On the base.** U1 to U4 fail (the field does not exist). S1, S2, S4, S7 and S8 fail, each at its no-over-budget assertion, and S7 and S8 also at the final sentence. **S3, S5 and S6 pass:** they hold what must not change.
```
NEW
```
**4.3 On the base.** U1 to U4 fail (the field does not exist). S1, S2, S4, S7 and S8 fail, each at its no-over-budget assertion, and S7 and S8 also at the final sentence. In these five the no-over-budget assertion and the final sentence are both `expect.soft`, so that one run shows which of the two failed. **S3, S5, S6, S9 and S10 pass:** they hold what must not change.
```

**J29** — §4.5, rows M2 and M3; from architect 15, reviewer 17
BLOCKING
OLD
```
| M2 | the ingest answers true whenever a trim cut a row | U2, U3 |
| M3 | the ingest judges the whole batch's extent and not the cut rows' | U1, S1 |
```
NEW
```
| M2 | the ingest answers true whenever a trim cut a row | U2, U3, S3, S5, S6, S9, S10 |
| M3 | the ingest judges the whole batch's extent and not the cut rows' | U1, U4, S1, S2, S4, S7, S8 |
```

**J30** — §4.5, row M5; from architect none, reviewer 18
NOT BLOCKING
OLD
```
| M5 | an unknown view counts as "outside" | U3, S6 |
```
NEW
```
| M5 | an unknown view counts as "outside"; a call without `viewBox` keeps its answer | U3 (its null half), S6, S9 |
```

**J31** — §4.5, rows M8 and M9, and M10 after them; from architect none, reviewer 19
BLOCKING
OLD
```
| M8 | the session never raises the flag at an ingest | S3, S5, S6 |
| M9 | `isFillComplete` skips its check of each covering tile | S4 |
```
NEW
```
| M8 | the session never raises the flag at an ingest | S3, S5, S6, S9, S10 |
| M9 | `isFillComplete` skips its check of each covering tile | S4 |
| M10 | the canvas ignores that the auto-fit replaced a reported view | S9 |
```

**J32** — §4.5, the comments; from architect 16, reviewer 20
BLOCKING
OLD
```
Directly above each new `it(`, within 500 characters of its name: `// RECORDED MUTATION (M<n>, row 34 choice 1's form, section 4.5): <the mutation in words>.` Later: `// OBSERVED AT <commit> (mutation M<n>): <the assertion as printed> Reverted after observing.` The comment names M3 for U1; M2 for U2; M5 for U3; M4 for U4; M1 for S1, S2, S7 and S8; M8 for S3; M9 for S4; M6 for S5; M7 for S6. `scripts/plan/verify-mutation.mjs` checks the names only; a run of it is not an observation of a mutation.
```
NEW
```
Directly above each new `it(`, within 500 characters of its name: `// RECORDED MUTATION (M<n>, row 34 choice 1's form, section 4.5): <the mutation in words>.` Later: `// OBSERVED AT <commit> (mutation M<n>): <the assertion as printed> Reverted after observing.` The comment names M3 for U1; M2 for U2 and S10; M5 for U3; M4 for U4; M1 for S1, S2, S7 and S8; M8 for S3; M9 for S4; M6 for S5; M7 for S6; M10 for S9. `scripts/plan/verify-mutation.mjs` checks the names only; a run of it is not an observation of a mutation.
```

**J33** — §5, R1 and R2, with R0 before them; from architect 17, reviewer 21
BLOCKING
OLD
```
- **R1, red on the base.** All test changes, the four product files at `<base>`. Predicted to fail exactly as §4.3 says.
- **R2, the head.** Both test files pass in full, and so does the B and C repair's session test file.
```
NEW
```
- **R0, the first step (ADV-2026-12-22-30 item 4).** Before any product line changes, S5, S6, S9 and S10 are set up on the base and must pass there. If one cannot be set up as §4.2 says, or does not pass, stop.
- **R1, red on the base.** All test changes, the four product files at `<base>`. Predicted to fail exactly as §4.3 says.
- **R2, the head.** Both test files pass in full, and so do the session test files of the B and C repair and of lead A's repair.
```

**J34** — §5, R3; from architect none, reviewer 22
BLOCKING
OLD
```
- **R3, M1 to M9** as §4.5 predicts. After each, the product files match the head again.
```
NEW
```
- **R3, M1 to M10** as §4.5 predicts. After each, the product files match the head again.
```

**J35** — §5, the gate's repeats; from architect 18, reviewer 23
BLOCKING
OLD
```
**The gate repeats** R1, R2, M1, M5, M6 and M7.
```
NEW
```
**The gate repeats** R1, R2, M1, M2, M5, M6, M7 and M10.
```

**J36** — §5, stops; from architect 19, reviewer none
BLOCKING
OLD
```
- A string is shown at a moment when it is untrue and was not shown there before.
```
NEW
```
- R0 does not pass.
- A string is shown at a moment when it is untrue and was not shown there before, other than the three sentences that §2.5 names at (ii), (iii) and (iv).
```

**J37** — §5, the timed series; from architect none, reviewer none (contradiction with the guard)
BLOCKING
OLD
```
**A timed series is not owed.** The added work is one pass over the cut rows of a look's batch, only when a trim cut something. No work is added per frame, per tile batch or per row that is kept. On a reissue the tile queue is no longer held back by the look's flag, so more tile queries can run beside the look. That is a reading, not a measurement. What would show either: the time of `ingestTileBatch` for a trimmed look batch, and the tile queries counted during a look, both in the residency harness on the declared large dataset.
```
NEW
```
**A timed series is not owed.** The added work is one pass over the cut rows of a look's batch, only when a trim cut something. No such pass is added per tile batch or per row that is kept. The guard adds one assignment per reported view, so one per camera tick of a drag. On a reissue the tile queue is no longer held back by the look's flag, so more tile queries can run beside the look. That is a reading, not a measurement. What would show either: the time of `ingestTileBatch` for a trimmed look batch, and the tile queries counted during a look, both in the residency harness on the declared large dataset.
```

**J38** — §7, `WorkingCanvas.tsx`; from architect none, reviewer none (recount)
NOT BLOCKING
OLD
```
| `frontends/shell/src/canvas/WorkingCanvas.tsx` | 35 |
```
NEW
```
| `frontends/shell/src/canvas/WorkingCanvas.tsx` | 42 |
```

**J39** — §7, the last two rows; from architect none, reviewer 24
BLOCKING
OLD
```
| `frontends/shell/src/residency/candidateArmSession.firstLookPlace.test.tsx` | 420 |
| **In all, 6 files: product 112, tests 510** | **622** |
```
NEW
```
| `frontends/shell/src/residency/candidateArmSession.firstLookPlace.test.tsx` | 455 |
| **In all, 6 files: product 119, tests 545** | **664** |
```

**J40** — §8, item 4; from architect none, reviewer none (contradiction with C4)
BLOCKING
OLD
```
4. An unknown view, or an auto-fit still to come, is read as "outside".
```
NEW
```
4. A view that is not known in C4's sense is read as "outside".
```

# 5. The sums

| | Count |
|---|---|
| Pairs | 40: 29 blocking, 11 not (J2, J4, J16, J19, J20, J21, J22, J23, J24, J30, J38) |
| Tests | 14: U1 to U4, S1 to S10 |
| Mutations | 10: M1 to M10; each test has its own named in J32 |
| Files | 6: four product, two test |
| Product lines | 40 + 42 + 25 + 12 = 119 |
| Test lines | 90 + 455 = 545 |
| In all | 664, under the stop of 700, which stays |

S10 adds no lines to the ceiling: it uses the shared builder, and the architect's gate found it fits. The 35 test lines added are for S9.

# 6. Contradictions found, and what closes each

| Between | Closed by |
|---|---|
| C1 and C4 | J5, J8 |
| C6 and C4 | J10 |
| §8 item 4 and C4 | J40 |
| §5 "no work per frame" and a ref written at each camera tick | J37 |
| §3 "row 3 beside row 2" and S10 | J20 |
| §3's setup assertions and S6 to S10 | J21 |
| §4.2 "the whole run" and S7, S8, whose settled open cuts too | J23 |
| §7's sums and the guard, S9 | J38, J39 |
| §5's stop on a new untrue sentence and §2.5 | J36 |

I read the form once with all pairs in place and found none left. No two pairs name the same line.

# 7. The node's lines

For `complete-sentence-does-not-outlive-an-accepted-camera-change` (ADV-2026-12-22-36 item 2):
1. Row 34 choice 1's form, §2.5 (i), from its merge: a move during a first open onto rows the look has already cut shows no line until a later cut in the new view or the look's end, where main showed the over-budget sentence.
2. The same form, §2.5 (iii), from its merge: a look that fails after a plan while every covering tile is whole ends on the failed-load sentence, though every part of the view came; with nothing cut, main does the same.

# 8. What the reviewer should read narrowly

1. **J3, J8, J12, J13:** the guard with three values, and F9. Is there a path where the ref is "none" although a view reported in this generation was planned?
2. **J27, S9:** its added second call of `resetFitForNewGeneration`. With R5's own ref S9 should fail at the head; with J12's it should pass. On the base it should pass either way.
3. **J14, J15, J18:** the four moments and the limits, against the plan with no frame and the look's end.
4. **J27 to J32:** S7 with `keepCamera`, S9 and S10 in every list. My recount of M1, M4, M6, M7 and M9 leaves those rows unchanged.
5. **J10, J20, J21, J23, J37, J40:** words from neither gate.
6. **J38, J39:** is 42 enough for the ref, its writes and the shared local function?

# 9. Points for the advisor

1. **The guard's ref is kept by `clearAllTiles`, not by `resetFitForNewGeneration`,** because of the second reset in `App.tsx`. The behaviour is the one item 3 of ADV-2026-12-22-36 orders. *My default: accept, with the reviewer's narrow read.*
2. **The lead of item 4 is a little wider than its account.** On main the false complete can also come with a cut, when the cut came before the panned view's plan, since that plan sets the flag again. *My default: one line on the record of node `apply-then-a-pan-before-the-first-batch-the-complete-sentence-over-a-view-never-planned`; the one run stays as ordered.*

To the human: nothing.

# 10. Files read

In `D:/wt-data/c1-join-1222/a/`, whole: `form-c1.md`, `gate-architect.md`, `gate-reviewer.md`, `adv-36.md`, `adv-30.md`, `adv-33.md`, `form-bc.md`, `form-a.md`.

In `D:/wt/read-main-21cc26f3/frontends/shell/src/`:
- whole: `residency/candidateArmSession.ts`, `residency/candidateArmSession.realIngest.test.tsx`, `canvas/tileIngest.ts`, `canvas/extent.ts`
- in part: `canvas/WorkingCanvas.tsx`, `App.tsx`, `canvas/tileGrid.ts`, `canvas/tileResidentSet.ts` (`planTileEviction`), `streaming/tileViewportStreamManager.ts`, `residency/residencyStatus.ts`
- by search only: `canvas/tileGridConstants.ts`, `canvas/viewportBbox.ts`

By search only: `D:/wt/read-main-21cc26f3/KNOWN-LIMITATIONS.md` (item 90's heading); `C:/dev/spatial-ide/governance/PLAN.yaml` (three nodes; the main checkout, because one was filed after 21cc26f3).

# 11. Not read

- The bodies of the end-to-end suites, `release/v0.2`, the ADRs and `docs/`. What J18 and J19 say of ADR-010 and ADR-028 rests on the two gates.
- The reviewer's model and scripts: its numbers are taken from its report.
- The code after the two repairs, which is not on main. §0.3 orders that reading.

# 12. Departures from the brief

- The OLD lines were copied by hand from the read text. I have no shell, so that each stands exactly once, byte for byte, is not checked by script. Run the reviewer's pair check on this list before it is applied.
- S9 carries one step that neither gate wrote (the second reset). Without it no test would hold the repair of the guard's hole.
- J3, J10, J20, J21, J23, J37, J38 and J40 come from neither gate. Each closes a contradiction or records a fact the join needed.

No call was refused.

---

*Custodian's filing note (2026-12-22): the architect's joined list of both form gates' corrections for row 34 choice 1, ordered by ADV-2026-12-22-36 item 6, as it arrived, its lines without the two-space indent the message frame adds (38795 bytes, sha256 fb6131b5e4429092f766de5874965815b4b0d71d9ffdd30baf26c197cb01c57c). The custodian checked by script that each of the forty old blocks stands once in the form text both gates read and that no two pairs name one line. The reviewer's narrow read follows, then the form's one commit.*
