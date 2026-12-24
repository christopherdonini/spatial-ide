VERDICT: PASS WITH NOTES — the line reads the view shown, form gate, reviewer: blocking 3; corrections 13; facts holding 11 of 12; false complete at rest in the model 0; orders of the second cost 5, left by a small pan yes; tests as predicted 24 of 25; mutation rows right 18 of 19; existing tests gone red 0; note clauses untrue 3; limitation clauses untrue 4; item 39's sentence true (only directly after the sentence that begins "One exception"); posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: form-v1.md (sha256 c7df6c6bc90eceb909435de864c77211decb1ebae4688d90cc7c7702568d4560, 32949 bytes, equal to the brief), the code at a7fdebe7b (`cut/the-first-look-judges-place @ a7fdebe7bbf67813456c35dfa24d33c9ce927970`), documents at main 2245ef6b.

REPORT PATH: state/consults/gates/2026-12-23-a-larger-window-the-line-reads-the-view-shown-form-gate-reviewer.md

**Every test and mutation outcome below is a PREDICTION. I ran no test.** Sentences without quotation marks are paraphrases.

# What blocks
All three are closed by a pair. No redesign is needed.
1. **Evidence, R9.** §3 says 404 by 303 stays inside the cover. For the rig's own open it does not, so V5 as written would show the not-loaded sentence at the head.
2. **Correctness (a limit), R6.** Four clauses of the proposed limitation are untrue.
3. **Correctness (a limit), R5.** Three clauses of the proposed ADR-028 note are untrue, one of them only by timing.

The words of R5 and R6 are the architect's draft for the advisor's fence. They are not the human's wording.

# 2. Rulings, item by item
**ADV-2026-12-23-33**

| Item | Form |
|---|---|
| 1, 2 | met: repair A, no request |
| 3 | string byte for byte; the word check stands in §2.7. One row is untrue in the second cost (R4) |
| 4 | exemption in one place, plus a limitation |
| 5 | every way has a test; display scale is one observation |
| 6 | the area is kept only if sound. The form shows it is not, so no code. I follow the counter-order in §2.6 |
| 7 | the question on the guard's second half is answered in §2.11 |
| 8 | base as ruled |

**ADV-2026-12-23-38**

| Item | Form |
|---|---|
| 1 | fourth clause, V7 and M7: met. The form still says the ruling does not name it (R3) |
| 2 | sixth way, A4 and M5: met |
| 3 | the orders are not named and "not yet accepted" is not said (R4, R7) |
| 4 | item 39 keeps its bytes: met |
| 5 | V18, M19 and the observation: met |
| 6 | V6 and M12: met |
| 7 | met |

- **Lacking authority:** §0 does not name ADV-2026-12-23-38 (R1).
- **From -24 and -25:** the part A order and the guard are taken as they stand.
- **More than ruled:** nothing.

# 3. The twelve facts
- 1 to 8 and 10 to 12 hold at a7fdebe7b, each read by symbol.
- **9 does not hold as written.** `relinquishFill` cancels the look only when `manager.gridFrame` is not null. Before a frame the look runs on and stays current. This does no harm: such a look can truthfully set `lookDeliveredAll`. (R2)
- **With the first-look piece** no fact, symbol or line of §2 changes. `cutOnlyOutsideView` only withholds the over-budget flag. The trimmed look entry is still marked partial, so the exemption is refused there, also when nothing of the batch was admitted.

# 4. The change, symbol by symbol
- Every named symbol exists in the shape said. `coverContains`, `viewShown`, `shownViewIsPlanned` and the three variables are new and have product callers.
- **Writers and readers searched:** `lastCoveringTileKeys`, `hasPlanned`, `lastQueriedRef`, `untiledRowsSeen`, `untiledStreamHandle`.
- **Callers of `emitResidencyStatus`:** `onTileSuperseded`, `onTerminal`, `onTileDropped`, `ingestAndMaybeEstablishFrame`, the look's terminal, `handleViewportChange`.
- **No missing setter.** `plannedBox` is not cleared at a reissue or a Cancel. That is safe, since `hasPlanned` is false until the next plan writes it.

# 5. Orders in time, by my model
**Scripts:** `D:/wt-data/lwin-fgate-1223/r/w/model.mjs`, `model2.mjs`, `orders2.mjs`, `orders3.mjs`.

**Events:** open, open with a saved view, Apply, refused Apply (a look with an area), Colour-by refill, Cancel, small pan, zoom in and out, four sizes with zero among them, eviction of the look, the look's two batches, its end or failure, the wait's end, tiles one by one. A Clear is an Apply.

| Run | Depth finished | States at rest | False complete |
|---|---|---|---|
| base, look cut at its limit | 7 | 11,816 | 17 |
| head, look cut at its limit | 7 | 13,596 | **0** |
| head, look brought all | 7 | 11,273 | **0** |
| head, nine seeded starts (settled open, then Apply, Cancel, failed look, refill or refused Apply; and an early move) | 5 more | about 28,000 | **0** |

- The base's shortest order is the fault itself: open, look, end, large. So the model can see the defect.
- **At rest the complete sentence cannot stand falsely**, in the model or by my reading.
- What stays is the declared gap: a drag and the wait of `VIEWPORT_QUERY_MIN_INTERVAL_MS` after it.
- **Left out:** the render budget, a failed tile, the time inside a mint, the second axis, real cell sizes, level and truncation.

# 6. The second cost
**What makes it:** a wide view is planned and filled before the automatic fit, in a session that already has a tile frame. The fit then plans a narrower view, and the map grows inside the wide one. On a first open it cannot happen, since no frame exists to plan the wide view.

| # | Steps a user takes | Features that pass | In the form |
|---|---|---|---|
| a | Apply, Clear or card change; a move to a view wider than the matches before the first row; the fit; a larger map | 10,000 or more | yes, in general terms |
| b | the same, with a Cancel before the first row; a tile's batch then fits | any number | not named |
| c | the same, with a first look that failed before a row | any number | not named |
| d | the same as a, with a Colour-by refill before the first row | 10,000 or more | not named |
| e | a refused Apply after an earlier pan, then a move, the fit, a larger map | any number, since that look asked for an area | not named |

- **How common:** all are rare. Each needs a move between the filter's send and its first row. They are still ordinary use: the ADR-028 note of 2026-12-23 was triggered by such a move in the app. a is the likeliest, where a filter keeps a small part of the old view.
- **How a user leaves it:** any pan or zoom, however small, plans the shown view. All its tiles are held, so **no request is sent**, and the complete sentence is back after the wait. In the model this held for every such order (0 new cells). The earlier size also brings it back.
- **Does it ever stay?** Yes, for as long as the user neither moves nor shrinks the map. It never survives a move.
- a, d and e showed in the model. b and c rest on reading and on `geo.mjs`; the model's cells are too coarse for them.

# 7. Tests and mutations
**Rigs.** All scenes can be built. `WorkingCanvas.wiring.test.tsx` and the session rigs already mount the real canvas under a replaced `Deck` with `clientWidth` and `clientHeight` set. No App test does so today, so A1 to A4 join two known mock sets.

**Red and green on the base:** §4.4's lists are right as sets.

| Test | Finding |
|---|---|
| **V5** | not at the sizes named. After an open on rows 1 and 2 the fitted box is 13.75 wide in cells of 1.375, exactly cells 3 to 12. At 401 by 300 it already needs cells 2 to 13. With an Apply on rows 1 and 4 it works at 404 by 303 (`geo.mjs`). R9 |
| V8 | right only if the look's row lies outside the planned cells. Else `evictTile` gives the holding tile a lost row, and M1 stays green. §3's margin assertion forces this; R10 says it |
| V7 | the rig's client mock takes a look with an area for a tile. R8 |
| V11, V18 | one mock of `canvas/limits.ts` serves the whole file; a getter is needed. R8 |
| V17 | a plan at 800 by 600 of the open's fitted view needs 320 tiles, past the stop of 160. A small last view is needed. R9 |
| the rest | decidable as written |

**Recomputed M table:**

| Row | Mine |
|---|---|
| M1 to M16, M19 | as the form. M2 leaves V6 and V13 green, since the plan or the tile's end still sends the status. M8 and M14 rest on the no-row clause |
| **M17** | **red only with a NaN coordinate.** With an infinite one the turned-round form still answers false. R11 |
| M18 | the four named, and V15 too if its run holds two sizes outside. Allowed by §4.5 |

**Behaviour with no test, none blocking:**
- a map with no size at the moment of the fit;
- a Cancel before a frame, with the look running on.

# 8. Existing tests
**None goes red.**
- The App tests that call `onViewShown` or `onViewportWithinLastQuery` (command, layout, scale, selection) run the baseline arm, where `candidateSessionRef.current` is null.
- The App tests with a stand-in session lacking `viewShown` (lateResult, recover, reopenNotApplied) never call those two handlers. Their factories are not typed as `CandidateArmSession`, so I see no type error.
- The session rigs give both handlers a bare mock, so `shownBox` stays null and nothing changes. That holds for the cancelled second pan in `candidateArmSession.test.ts`.

# 9. Runs
- **The added step** can be made: `tryOnce` in `drive.mjs` calls `setWindow` per step. The driver also holds fixed folders and an exe path that must change (R12).
- **The table's figures** are those of the base run (54; 31428; 38370; 38374 of 72593).
- The base report gives no sha256 of the file. `FIXTURE_SHA256` in `e2e/open-fills-fit-view.mjs` does (R12).
- **The four suites** exist by those names. `open-fills-fit-view` needs `--measure-build`. None needs an environment input; `SPATIAL_E2E_DEADLINE_MS` is optional. All need the fixtures in the main checkout's target folder.
- **`layout` is not the one suite that changes the map's size.** `console`, `export-view`, `selection` and `pan-anchor` do too (R13). `export-view`'s step E-CV-RESIZE shrinks the map after a refit, through a handler this piece edits.
- **Display scale:** decidable. The way back is safe if the old value is written down first. The form's condition on the machine is right.
- Every stop is reachable and decidable. The 160-tile stop would have been met by V17 as drafted.

# 10. Sizes and block on sight
- The sums are right: 72, 990, 1076, 9 files.
- 72 product lines are credible; I count about 45 to 60. `App.tsx` at 12 is the tightest.
- 990 for tests is tight: the first-look piece's test file went over its own row. Only 74 lines stand between the ceiling and the stop at 1150.
- The ten sights fit the change.

# 11. The words
**(a) §2.7.** Row 1 true. Row 2 true in its loose sense. **Row 3 true wherever a shown cell was never asked for, and untrue in the five orders of topic 6.** Row 4 true: every move is reported and its plan covers the whole view, budget and cover bound apart.

**(b) §2.8, the note**

| Clause | |
|---|---|
| Trigger; the piece is the answer | true |
| the complete sentence also needs every cell in the last cover; the exemption | true |
| where not met, the "not loaded" sentence stands | **untrue** when a failure is recorded |
| it comes back when inside and whole | true |
| "No request is added."; latch, protection, cover, fit, order unchanged | true |
| not asked for until the next move | **untrue**: the next first look plans the shown view too |
| past the edge of the data, or over tiles still held | true |
| during a move and its wait the sentence stays | **untrue by timing only**: §2.4 names the resize that takes it away |
| Consequences; Reopen | true |

**(c) §2.9, the limitation**

| Clause | |
|---|---|
| title | true |
| item 39 names "the cases" | **untrue**: the Colour-by refill is missing there |
| "The line then says" | **untrue** as a rule: only past the planned cells, with no exemption, budget or failure |
| "The app has not asked for the added ground" | **untrue** in the second cost |
| "It does not show when the first load" of up to 10,000 brought all | **untrue** at exactly 10,000, where `markTilePartial` runs |
| small pan or zoom; smaller again | true |

R6's words against the code:
- goes by the area last set out to load: `plannedBox`;
- edge of the data, wider view: topic 6;
- a first load that asked for the whole file, under 10,000, still loaded: the clauses of `shownViewIsPlanned`;
- the way back: `coverContains` true again.

**(d) Item 39's sentence**
- "The same is so": `resetFitForNewGeneration` with `keepCamera` clears `lastQueriedRef`, so a change of size asks for nothing until the next report. True.
- "a new Colour by column": the effect on `colourColumn` runs for a column other than the one before, also after One colour. True.
- "makes the map load its features again": only while the attributes are not held. The words limit it rightly; where nothing is loaded again, item 39 stands as it is.
- **Its place matters.** Put after item 39's last word it follows "The number is kept so that references to it still resolve.", and "the same" points at the wrong sentence. It is true, no more and no less, only directly after the sentence that begins "One exception".
- **Whose words:** the item's source comment says the wording was approved by the human on 2026-10-09, that the third and fourth sentences are the human's own of 2026-10-11, and that the third was later extended for card changes, drafted and approved by the human. So the human's word is needed.

# 12. The human's three rules
All three quotes are equal to the record in the directive of 2026-12-17. All three are kept: no operation, control or camera write changes.

# 13. Posture
- (a) docs/09: changes nothing; no kernel, engine, protocol or capability file.
- (b) admission to the data plane (ADR-019, ADR-020): changes nothing.
- (c) what the page may call: changes nothing; same commands, same arguments.

# 14. What a builder must know first
1. After an open whose first batch spans the look's whole extent, the fitted view ends exactly on a cell's edge on its tighter axis. **One pixel of growth then already passes the cover.** So in large files the new sentence will show at almost any enlargement. It is true there.
2. `coveringIndexRanges` is private, so `coverContains` must live in `tileGrid.ts`.
3. The rig points in R8, R9, R10 and R11.
4. The App handler's guard must use `admitted` of the same render, as `showBox` does.
5. RB18's name in `App.selection.test.tsx` ("writes the box and nothing else") stays green on the baseline arm. On the shipped arm its words are no longer the whole truth.

# The pairs
Checked by `pairs2.mjs`: "pairs 13, good 13". Each OLD stands once as a whole line, none overlap, each differs. No pair changes a string of the app.

**R1** — §0, Authority. NOT BLOCKING
OLD
```
**Authority.** ADV-2026-12-23-33 (`state/directives/`), and what it names: ADV-2026-12-23-24 part A; ADV-2026-12-23-25 items 1 and 3; docs/01 principles 7 and 8; ADR-010 rule 5; ADR-028 Amendment 2 (c) and its reopen condition (2); ADR-006 class 1.
```
NEW
```
**Authority.** ADV-2026-12-23-33 and ADV-2026-12-23-38 (`state/directives/`), and what they name: ADV-2026-12-23-24 part A; ADV-2026-12-23-25 items 1 and 3; docs/01 principles 7 and 8; ADR-010 rule 5; ADR-028 Amendment 2 (c) and its reopen condition (2); ADR-006 class 1.
```

**R2** — §0, fact 9. NOT BLOCKING
OLD
```
9. A Cancel clears the session's hold on the look, so that look's terminal is not `wasCurrent`. The Cancel also sets `hasPlanned` false.
```
NEW
```
9. Once a tile frame exists, a Cancel clears the session's hold on the look, so that look's terminal is not `wasCurrent`. Before one exists the look runs on and stays current. Either way the Cancel sets `hasPlanned` false.
```

**R3** — §2.2, the last row of the clause table. NOT BLOCKING
OLD
```
| **it asked for no area** | `bbox === null`. The ruling does not name this clause. Without it the look of fact 8 would claim the whole file while it had asked for one area |
```
NEW
```
| **it asked for no area** | `bbox === null`. Taken by ADV-2026-12-23-38 item 1. Without it the look of fact 8 would claim the whole file while it had asked for one area |
```

**R4** — §2.7, the third row. NOT BLOCKING
OLD
```
| "some areas were not loaded" | at least one cell of the shown view was not in the last plan. It says areas, not features. Rows of the first look may be drawn there. Weakest where an earlier, wider plan of the same generation still holds those tiles (§2.9) |
```
NEW
```
| "some areas were not loaded" | at least one cell of the shown view was not in the last plan. It says areas, not features. Rows of the first look may be drawn there. **Not true** where an earlier, wider plan of the same generation still holds all those tiles (§2.9); ADV-2026-12-23-38 item 3 has not yet accepted that |
```

**R5** — §2.8, the proposed note. BLOCKING
OLD
```
> **Trigger.** Amendment 2's reopen condition (2) is met: in two runs of the app (`state/consults/2026-12-23-a-larger-window-after-an-automatic-fit-the-run-on-the-base-tester-report.md` and `state/consults/2026-12-23-a-larger-window-after-an-automatic-fit-the-run-on-the-release-branch-tester-report.md`), a window was enlarged after an automatic fit, and the complete sentence stood over ground that was never asked for. The piece `after-an-automatic-fit-a-larger-window-shows-area-never-asked-for-under-the-complete-sentence` is the answer. **What changes.** At rest and within the render budget, the complete sentence also needs every cell of the view shown to be in the cover of the last plan. It does not need this where the first look asked for no area, ended clean below its row limit, and its rows are whole. Where the need is not met, the "not loaded" sentence stands, and the complete sentence comes back when the view shown lies inside that cover again and is whole. **What does not.** No request is added. The latch, the protection, the cover and the fit are unchanged, and so is the order of the sentences. **What is left.** The added ground is still not asked for until the next move. The app does not know whether that ground holds features, so the "not loaded" sentence can stand past the edge of the data, or over tiles an earlier, wider plan still holds. During a move and the wait after it, the sentence that stood before stays, as before. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **Reopen.** The complete sentence at rest over a view that needs a cell outside the last plan's cover, when no first look of that generation delivered every row that passes, reopens this as a defect.
```
NEW
```
> **Trigger.** Amendment 2's reopen condition (2) is met: in two runs of the app (`state/consults/2026-12-23-a-larger-window-after-an-automatic-fit-the-run-on-the-base-tester-report.md` and `state/consults/2026-12-23-a-larger-window-after-an-automatic-fit-the-run-on-the-release-branch-tester-report.md`), a window was enlarged after an automatic fit, and the complete sentence stood over ground that was never asked for. The piece `after-an-automatic-fit-a-larger-window-shows-area-never-asked-for-under-the-complete-sentence` is the answer. **What changes.** At rest and within the render budget, the complete sentence also needs every cell of the view shown to be in the cover of the last plan. It does not need this where the first look asked for no area, ended clean below its row limit, and its rows are whole. Where the need is not met and no failure is recorded, the "not loaded" sentence stands, and the complete sentence comes back when the view shown lies inside that cover again and is whole. **What does not.** No request is added. The latch, the protection, the cover and the fit are unchanged, and so is the order of the sentences. **What is left.** The added ground is still not asked for until the next move or the next first look. The app does not know whether that ground holds features, so the "not loaded" sentence can stand past the edge of the data, or over tiles an earlier, wider plan still holds. During a move and the wait after it, the sentence that stood before stays, as before; a change of size in that time can take it away until the plan. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **Reopen.** The complete sentence at rest over a view that needs a cell outside the last plan's cover, when no first look of that generation delivered every row that passes, reopens this as a defect.
```

**R6** — §2.9, the proposed item's paragraph. BLOCKING
OLD
```
>     Item 39 names the cases in which a larger map asks for nothing new until the next pan or zoom. The line then says *"Filling has finished for this view — some areas were not loaded; pan or zoom to load them."* The app has not asked for the added ground, so it does not know whether features lie there. The sentence therefore also shows when the map was enlarged past the edge of the data. It does not show when the first load, which takes up to 10,000 features that pass the filter, brought them all. A small pan or zoom loads the added ground, and the line then speaks of the whole view. Making the map smaller again brings the earlier sentence back.
```
NEW
```
>     Item 39 names cases in which a larger map asks for nothing new until the next pan or zoom. The line can then say *"Filling has finished for this view — some areas were not loaded; pan or zoom to load them."* It goes by the area the app last set out to load, and the app does not know whether features lie on the added ground. The sentence can therefore also show when the map was enlarged past the edge of the data, or over ground that is still loaded from a wider view the map had just before it fitted itself. It does not show for this reason while every feature that passes the filter is loaded from a first load that asked for the whole file, which needs fewer than 10,000 of them. A small pan or zoom loads what is missing of the added ground, and the line then speaks of the whole view. Making the map smaller again, back to the size it had, brings the earlier sentence back.
```

**R7** — §2.9, the source comment. NOT BLOCKING
OLD
```
Its source comment names this form, the ruling, and the second cost: after an automatic fit that replaced a wider planned view, a small growth can bring the sentence over tiles that are still held. Items 39 and 64 need no pointer, and no word of the human's in them changes.
```
NEW
```
Its source comment names this form, the ruling, and the second cost: after an automatic fit that replaced a wider planned view, a small growth can bring the sentence over tiles that are still held. The orders: an Apply, a Clear, a card change or a refused Apply, then a pan or zoom to a view wider than the matches before the first row has come, then the fit, then a larger map; the same with a Cancel, a failed first look or a Colour-by refill between the filter and the move. After a Cancel, a failed look or a look that asked for an area any number of features will do; else at least 10,000 pass. Items 39 and 64 need no pointer, and no word of the human's in them changes.
```

**R8** — §3, limits. NOT BLOCKING
OLD
```
**Limits lowered:** `UNTILED_FIRST_LOOK_ROW_LIMIT` to 2 in every test of the two new files; `MAX_RESIDENT_VERTICES` in V11 and V18 alone. The real engine, the shipped limits and a real layout are met only in the app.
```
NEW
```
**Limits lowered:** `UNTILED_FIRST_LOOK_ROW_LIMIT` to 2 in every test of the two new files; `MAX_RESIDENT_VERTICES` in V11 and V18 alone, through a getter in the file's one mock of `canvas/limits.ts`, since a mock holds for the whole file. The rig tells a look by its row limit, not by a missing area, so that V7's look is not taken for a tile. The real engine, the shipped limits and a real layout are met only in the app.
```

**R9** — §3, setup assertions. BLOCKING
OLD
```
**Setup assertions** where a test enlarges past the cover: before it, the complete sentence stands; the larger view needs a cell outside the last plan's cover; a passing row lies in that margin and is not resident; a plan asks for at most 160 tiles. The canvas is 400 by 300. By arithmetic 404 by 303 stays inside the cover and 800 by 600 passes it.
```
NEW
```
**Setup assertions** where a test enlarges past the cover: before it, the complete sentence stands; the larger view needs a cell outside the last plan's cover; a passing row lies in that margin and is not resident; a plan asks for at most 160 tiles. The canvas is 400 by 300. By arithmetic 800 by 600 passes the cover. 404 by 303 does not stay inside it after an open: a fit on the look's whole extent ends on a cell's edge, so one pixel more passes. V5 therefore uses a fit on a smaller box than the frame was made from: with the rig's rows, after an open on rows 1 and 2 and an Apply whose look sends rows 1 and 4, 404 by 303 stays inside. At 800 by 600 a plan of the open's fitted view needs 320 tiles, so V17 moves to a small view.
```

**R10** — §4.2, V8. NOT BLOCKING
OLD
```
- **V8** `view shown, V8: a look whose rows were let go gives no exemption`. `clearTile` of the look's key stands for an eviction.
```
NEW
```
- **V8** `view shown, V8: a look whose rows were let go gives no exemption`. `clearTile` of the look's key stands for an eviction. The look's row lies outside the planned cells (a saved view beside it) and inside the larger map: a row inside them would leave its tile with a lost row, and M1 would then stay green here.
```

**R11** — §4.3, U2. NOT BLOCKING
OLD
```
- **U2** `coverContains answers false for a shown box that is not finite`
```
NEW
```
- **U2** `coverContains answers false for a shown box that is not finite`. One case has a coordinate that is NaN: with an infinite one alone M17 stays green.
```

**R12** — §5, R6. NOT BLOCKING
OLD
```
- **R6, the app.** `100k-happy-path.parquet`, no filter, the driver of the base run (`drive.mjs`, sha256 c0d53f3257f4e6b3eef9bdd576ca5a7cb638fc497170c927008d6b72f3e11482) with one step added. One try on the base, since the reports are of an earlier main; three at the head. The file's sha256 is compared with the report's before and after.
```
NEW
```
- **R6, the app.** `100k-happy-path.parquet`, no filter, the driver of the base run (`drive.mjs`, sha256 c0d53f3257f4e6b3eef9bdd576ca5a7cb638fc497170c927008d6b72f3e11482) with one step added and its folders and exe path set for this run; the edited file's sha256 is recorded. One try on the base, since the reports are of an earlier main; three at the head. The file's sha256 is compared, before and after, with `FIXTURE_SHA256` in `e2e/open-fills-fit-view.mjs`; the base report gives none.
```

**R13** — §5, R7, the layout suite. NOT BLOCKING
OLD
```
  - `npm run e2e:layout`: the one suite that changes the map's size in the app, with exact request counts;
```
NEW
```
  - `npm run e2e:layout`: it changes the map's size in the app and counts the requests;
```

# For the advisor
1. The second cost: accept it, or not, on topic 6.
2. The fences of §2.8 and §2.9, with R5 and R6.
3. Item 39's sentence needs its place named: directly after the sentence that begins "One exception".
4. Whether R7 also runs `e2e:export-view`. I would add it.
5. Point 1 of topic 14: in large files almost any enlargement after an open shows the not-loaded sentence.

# Files read
- **Inputs:** the form, draft, rulings -33 and -38, the paper and both run reports, whole or nearly so; parts of -24, -25 and the two build-gate reports.
- **Code:** `candidateArmSession.ts` (from its state on), `WorkingCanvas.tsx` (parts), `viewportBbox.ts`, `extent.ts`, `tileGrid.ts`, `tileGridConstants.ts`, `tileResidentSet.ts` and `tileIngest.ts` (parts), `residencyStatus.ts`, `adapterWs.ts`, `App.tsx` (`applyFilter`, the Colour-by effect, the canvas element).
- **Tests:** the fitAfterMove, firstLookPlace and App.colourRefill rigs; searches over all shell tests.
- **e2e:** the heads of the four suites, `layout.mjs` in part, the README by search, the driver in part.
- **Documents:** KNOWN-LIMITATIONS items 39 and 64; parts of ADR-028.

# Not read
- docs/09, ADR-019 and ADR-020 beyond a search. Topic 13 rests on the form's file list.
- The engine, the kernel, the fixture's bytes.
- The covering form and the form on several features, beyond a search for the shared symbols.

# Departures from the brief
- Three model runs took 45 seconds each, one process, without the machine's turn. That is more than a few seconds. I then capped each later run at 7 seconds.
- One command began with a `cd` into my own script folder.
- One long print was saved by the tool. I did not open the copy and reran in smaller cuts.
- I read main at c404ae812 by read-only git, to confirm that the two run reports and ADV-2026-12-23-38 are on main. The two run reports are not in the document checkout at 2245ef6b.
- No script gave a FAIL. A first set of orders stopped at a step that could not happen; I ran a copy with a drain step. The pair script was run again after I refined four wordings.

No call was refused.

---

*Filed by the custodian: the reviewer's form gate, whole, as it arrived (29227 bytes, sha256 f8bf5dc45d4b6f7e009953ffa7ced313993cbb848f050506d1f872cead4cebb5). Each OLD of its thirteen pairs stands once in the draft, by the custodian's script. Its report says that three of its model runs were longer than the few seconds a run may take outside the machine's turn.*
