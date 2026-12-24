VERDICT: set A recommended: the not-loaded sentence when a fill starts, architect: one line enough yes; sentences shown at another moment 1; existing tests that hold today's behaviour 0; the latch reached no; the failed-load sentence reached no; pairs in set A 29, in set B 2; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: main @ fe42488c98f6ee9a0a6384fd64d20121fe93189b, and form-bc-redraft.md. Nothing was run. Every outcome of code not yet written is a prediction.

I found no reason against the line. One thing to watch: the e2e step K7 can take longer (item 2, third answer).

By -24 item 3: this paper does change a test. S6 gains one assertion, and mutation M8 is new. The advisor may want the reviewer to look at those two.

# 1. The line

File `frontends/shell/src/residency/candidateArmSession.ts`, function `emitResidencyStatus`, branch `if (settled === "settled-partial")`, the line after the send.

As it stands (verbatim): `standingWithinBudgetComplete = false;`
As it would stand: `standingWithinBudgetComplete = true;`

**What it clears.** A plan that leaves tiles to fetch makes the view not settled. The function's own later branch then finds the flag true, sets it false and sends `candidate-fill-progress`, which `nextResidencyStatus` reduces to no status. Today that happens only for the complete sentence. With the line it happens for the "not loaded" sentence too.

**One code line is enough.** Two comments must change with it, or they become untrue:
- **The flag's doc comment** says that it is true exactly when the last thing sent was the complete status.
- **The comment above the clearing send** names the complete claim alone. Its S-4 paragraph says that `settled-complete` is the only way the flag becomes true.

**The S-4 rule still holds.** `settled-partial` also needs `hasPlanned`. `relinquishFill` and `reissueUnrestricted` both set the flag false. So the new send cannot clear a standing "Filling stopped" status.

**Keep the flag's name** and let the comment say what it covers. A rename would touch nine code places.

**It acts only at a plan.** At rest nothing streams, so nothing else calls the function while the view is not settled.

# 2. The four answers

**First: per cause, what shows from the start to the end of a fill**

| Cause of the sentence | Today | With the line |
|---|---|---|
| Cover cut at a bound (enumeration or queue) | stands from the plan until the fill rests | goes at the plan; nothing shown; at rest the sentence that is then true |
| Tile dropped without a stream (refused twice, or the attach failed) | the same | the same |
| Covering tile let go whole while it streamed | the same | the same |
| Tile marked partial that the next view leaves | the same | the same |
| Tile marked partial that stays in view | the latch sends the over-budget sentence at the plan | no change |
| New with this piece: a tile that only lost a row, in view or left | would stand | goes at the plan |

- If a plan leaves nothing to fetch, the sentence is sent again in the same tick, with no blank.
- If a batch goes over the budget during the fill, the over-budget sentence shows at once, as today.

**Second: moments, order, words, flicker**
- **At another moment: one sentence,** the "not loaded" one. It goes earlier, and it comes back at the same moment as today.
- **Order:** an empty place now comes between it and the next sentence. No words change and nothing new stands beside it.
- **What the user reads just after the clearing:** nothing in that place.
  - No other line says "loading". In this arm a tile fill reaches the scan state only as `issued`, for which `scanLivenessText` returns null.
  - Cancel in the filter panel is the visible sign, as after the complete sentence today.
- **Layout:** `.status-bar` has a fixed height, so the map does not move. Items to the right of the sentence move left while it is gone.
- **One ordinary pan:** the sentence stands through the drag and the 120 ms debounce, as today. It goes at most once, at the plan, never per frame. Within one fill it cannot return before rest.
- **A run of small moves without a pause:** one plan, so one clearing.
- **Small moves with pauses:** one blank and one return per pause, if tiles are asked for again and come to rest quickly. A far zoomed-out view cut at a bound is where a user would see it. The complete sentence already behaves this way.

**Third: existing tests that hold today's behaviour: none.** Read for it, or searched where marked:
- **`candidateArmSession.test.ts`:** the tests on residency status, settled states, sticky relinquish, truncation and stale clearing. The nearest ones:
  - "mid-fill, not over budget: emits NOTHING …" and "a pan that never reached settled-complete in the first place stays silent …": no "not loaded" sentence stands before the silence they assert.
  - "test 5: within budget, settled, incomplete (truncated covering set) …": it counts one event at rest, after its only plan.
  - "pan -> covering set now incomplete …": it holds the clearing for the complete sentence, the pattern the line extends.
- **`candidateArmSession.refusal.test.ts`** (SR-A, SR-B and SR-C) and **`App.streamFailure.test.tsx`** (APP-SR1, APP-SR2): the sentence is read at rest, with no later plan.
- **`candidateArmSession.realIngest.test.tsx`:** it asserts only that no over-budget event is sent.
- **By search only:** `candidateArmSession.mintWindow.test.ts`, `candidateArmSession.refillKeepsView.test.ts`, `residencyStatus.test.ts`, `App.jobs.test.tsx`, `App.lateResult.test.tsx`.
- **e2e, read:** `regression.mjs`, steps K7 and FIND'. **By search only:** `layout.mjs`, `open-fills-fit-view.mjs`, `jobs.mjs`, `selection.mjs`, `residency-harness.mjs`, `refusal-contract-baseline.mjs`.

**K7 can behave differently.** It wheels out 15 notches, then waits up to 60 s for the "not loaded" sentence.
- Today a sentence left from an earlier notch can satisfy it at once. With the line it waits for the last notch's own fill to rest.
- That is the better proof, but it could reach the bound. The form already runs `e2e:regression`, and a failure there is already a stop.

**The walkthrough and KNOWN-LIMITATIONS do not contradict the line.**
- A walkthrough row says, verbatim: "Expect no status text DURING this fill". The line makes that true in more cases.
- Item 7 of KNOWN-LIMITATIONS describes the sentence after filling has stopped, which stays true.

**Fourth: the latch and the failed-load sentence**
- **Over-budget latch: not reached.** Only `emitResidencyStatus` reads the flag, and the latch is computed before the send. The over-budget branch still sets the flag false.
- **Failed-load sentence: not reached.** Its branch still sets the flag false, so it still stands through a later fill, as today. The PLAN node `over-budget-sentence-stays-up-through-a-fill` names only the over-budget sentence. Its title should be widened, or a node added.

# 3. Set A, for clearing

**Which wording was taken**
- **P1 over N3:** a fact to confirm should be one the change rests on.
- **P4 over K7:** it covers both comments.
- **P6 and N1 both fall:** clearing replaces the bullet.
- **P7 and N2 joined:** N2 misses the case where the plan itself lets the owner go while the losing tile still streams. P7 misses the finished tile and the row that another tile brings back.
- **K3 over P10:** U1's second half would end the loss.
- **P15 over K9:** the same substance, and it carries the posture lines for the architect.
- **K5 is inside P9. P5 equals K8. P12 and P13 equal K4a to K4d.**

The custodian also adds to §0.1 the ruling that picks the set, by its own id.

**A1** (§0.4) OLD
```
- **F8.** `ResidentBatch` carries `streamHandle`.
- **F9.** `onCameraChange` asks for a covering tile that is not tracked and for which `isTileCompleteInCandidateSet` is false.
```
NEW
```
- **F8.** `addBatch` drops a row whose id is in `knownIds`, and records the tile as its suppressor unless the tile owns the row. Beside a whole clear, an id leaves `knownIds` only when its owner is let go.
- **F9.** `onCameraChange` asks for a covering tile that is not tracked and for which `isTileCompleteInCandidateSet` is false, unless the over-budget flag stands without headroom or the plan has no room left in its queue.
```

**A2** (C1) OLD
```
   - *Not covered:* more than two sharing tiles in the walk; a stream that fails (lead A); the look streaming beside tiles; a filter; the drain's drop; the engine's real order; the shipped cap.
```
NEW
```
   - *Not covered:* more than two sharing tiles or more than one move in the walk; a stream that fails (lead A); the user's stop; a refused mint; the look streaming beside tiles; a filter; the drain's drop; a plan over budget without headroom; the engine's real order; the shipped cap.
```

**A3** (C3) OLD
```
3. **C3, recovery.** While the row is not on the map, such a tile is asked for again at the next camera change that covers it. If its rows fit, it reads complete with the rows resident. *Falsified by* S6.
```
NEW
```
3. **C3, recovery.** While the row is not on the map, such a tile is asked for again at the next camera change that covers it. If its rows fit, it reads complete with the rows resident. *Falsified by* S6. Outside the harness two things can put the ask off, as they do today for any incomplete tile: a view still over budget without headroom, and the queue's bound.
```

**A4** (clearing; a new claim) OLD
```
7. **C7, no untrue "not loaded" at rest.** When the fill has come to rest and every row a tile lost is on the map again, by whichever tile, the loss does not hold the "not loaded" sentence. *Falsified by* S9.
```
NEW
```
7. **C7, no untrue "not loaded" at rest.** When the fill has come to rest and every row a tile lost is on the map again, by whichever tile, the loss does not hold the "not loaded" sentence. *Falsified by* S9.
8. **C8, no "not loaded" through a fill.** A standing "not loaded" sentence goes when a plan leaves tiles to fetch, whatever its cause. *Falsified by* S6, at the status line after its first small camera change. *Not covered by a test:* the other causes, which reach the same code line.
```

**A5** (§2.2) OLD
```
- No signature changes. `anyPartialInView` and `protectionSetFor` are not edited.
```
NEW
```
- The doc comment of `anyPartialInView` says that the latch passes it `isTileCutShort`; the interface comment of `markTileComplete` says that it clears the partial mark alone. Comments only.
- No signature changes. No code line of `anyPartialInView` or `protectionSetFor` is edited.
```

**A6** (clearing; §2.3) OLD
```
**2.3 `frontends/shell/src/residency/candidateArmSession.ts`, comments only.** The comment at the manager's `onTerminal` calls the untrimmed clean end exactly the proof needed. One line is added: that end clears the partial mark alone, and the tile still reads incomplete while a row it lost is not on the map. No code line changes.
```
NEW
```
**2.3 `frontends/shell/src/residency/candidateArmSession.ts`, one code line and comments.**
- **The code line.** In `emitResidencyStatus`, the `settled-partial` branch sets `standingWithinBudgetComplete` to true in place of false. The function's own existing send of `candidate-fill-progress` then clears a standing "not loaded" sentence when a plan leaves tiles to fetch, as it clears the complete one. No other code line changes, and the flag keeps its name.
- **Its comments.** The flag's doc comment says that it is true while the complete or the "not loaded" sentence stands. The comment above that send says that both are cleared there, and that both need a plan, so its rule about a standing relinquished status holds for both.
- **The comment at the manager's `onTerminal`** calls the untrimmed clean end exactly the proof needed. One line is added: that end clears the partial mark alone, and the tile still reads incomplete while a row it lost is not on the map.
- The doc comment of `candidate-fill-progress` in `residencyStatus.ts` does not name every send of it today, and will not name this one. That file is not in the diff.
```

**A7** (§2.4) OLD
```
- `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT` shows there instead. Its doc comment already names "a covering tile that never completed" as a cause, and that covers a loss.
```
NEW
```
- `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT` shows there instead. Its doc comment names "a covering tile that never completed" as a cause. It does not name a tile that completed and then lost a row; its file is not in the diff, so that comment stays as it is.
```

**A8** (clearing; §2.4) OLD
```
- The over-budget sentence no longer shows for a tile whose only shortfall is a lost row.
```
NEW
```
- The over-budget sentence no longer shows for a tile whose only shortfall is a lost row.
- The "not loaded" sentence goes when a fill starts, for every cause. Nothing takes its place until the fill comes to rest or another status is sent. This is the only sentence whose moment changes beside those above.
- The e2e step K7 waits for that sentence after its last notch. Today one left from an earlier notch can satisfy it; after this piece it waits for the last notch's own fill to rest.
```

**A9** (clearing; §2.5; replaces P6 and N1) OLD
```
- **The "not loaded" sentence stands through the next fill.** Once shown, it stays until that fill comes to rest, because the session sends no status while tiles are tracked. That is so today for every cause of the sentence; with this piece a lost row is one more cause. During such a fill "Filling has finished for this view" is not true, and once the lost row has arrived neither is "some areas were not loaded".
```
NEW
```
- **The "not loaded" sentence stands through a drag and the 120 ms after its last camera change,** until the plan runs, as today and as the complete sentence does. With this piece a lost row is one more cause of it.
- **The "part of this view failed to load" sentence still stands through a later fill,** as today. It belongs with the node for the sentence that stays up through a fill.
```

**A10** (§2.5) OLD
```
- The missing row waits for the next camera change when the losing stream ends after the last plan.
```
NEW
```
- A lost row stays missing until the next camera change, unless another tile brings it back first, in two cases: it was lost after the last plan had asked for its tiles, by a tile still streaming or already finished; or the last plan itself let its owner go while the tile that lost it was still streaming.
```

**A11** (§2.6) OLD
```
- Clarification 2 and Amendment 3 are kept, and better than today: `clearTile` no longer blanks a tile the last plan protected.
```
NEW
```
- Clarification 2 and Amendment 3 are kept, and better than today: beside the tile it names, `clearTile` no longer blanks a tile the last plan protected.
```

**A12** (§2.6; P9 with one clearing sentence) OLD
```
  - **Decision:** the latch counts a covering tile that was trimmed or stopped before its end. A tile that lost a row it had given up is partial for completeness and for re-asking while that row is not on the map, whichever tile brings it back, and does not count in the latch.
  - **Consequences:** the view reads as filled with some areas not loaded. Amendment 3's rule and its kept exception are unchanged. Any later comparison of arms across this commit declares the change, by Amendment 3's consequence 5.
```
NEW
```
  - **Trigger:** the probe shows a completeness claim over a view with a row missing. Amendment 2's reopen condition 2 is met, and this piece is the answer to it.
  - **Decision:** the latch counts a covering tile that was trimmed or stopped before its end. A tile that lost a row it had given up is partial for completeness and for re-asking while that row is not on the map, whichever tile brings it back, and does not count in the latch. A supersede keeps a suppressor that the last plan protects, with its loss recorded; the superseded tile always goes. The "not loaded" sentence goes when a fill starts.
  - **Consequences:** the view reads as filled with some areas not loaded. Amendment 3's rule and its kept exception are unchanged, and now hold on a supersede for what the last plan protects. What is left there is §2.5's fourth bullet, and the note names it. Any later comparison of arms across this commit declares the change, by Amendment 3's consequence 5.
```

**A13** (U2) OLD
```
  - As U1, with `T`'s first batch marked trimmed.
```
NEW
```
  - As U1's first half, with `T`'s first batch marked trimmed. Expected before `markTileComplete`: `isTileCutShort` true.
```

**A14** (clearing; S6) OLD
```
  - As S3, asserting one query for T after its end. One small camera change: two queries. T sends [2, 3, 4] and completes.
```
NEW
```
  - As S3, asserting one query for T after its end. One small camera change: two queries, and the status line shows nothing while T is fetched again. T sends [2, 3, 4] and completes.
```

**A15** (S8) OLD
```
  - After every event: if the status line shows the complete sentence, every row of every covering tile is resident. Rows of A: 2, 5. Rows of T: 2, 3, 4.
```
NEW
```
  - After every event: if the status line shows the complete sentence, every row of every covering tile is resident. Rows of A: 1, 2, 5. Rows of T: 1, 2, 3, 4. Row 1, the look's, lies across both.
```

**A16** (§4.4) OLD
```
| M1 | `evictTile` calls `markTilePartial` on the protected suppressor and records no loss | U1, U2, U3, S1, S2, S3, S8, S9 |
| M2 | `clearTile` calls `evictTile(tileKey)` with no protection | S3, S5, S7, S8, S9 |
| M3 | the latch reads `isTilePartial` in place of `isTileCutShort` | S6, S7, each at its no-over-budget assertion; S9, at the status words |
```
NEW
```
| M1 | `evictTile` calls `markTilePartial` on the protected suppressor and records no loss | U1, U2, U3, S1, S2, S3, S5, S6, S7, S8, S9 |
| M2 | `clearTile` calls `evictTile(tileKey)` with no protection | S3, S5, S6, S7, S8, S9 |
| M3 | the latch reads `isTilePartial` in place of `isTileCutShort` | S3, S5, S6 and S9, each at its first assertion of the status words; S7, at its no-over-budget assertion |
```

**A17** (§4.4) OLD
```
| M5 | `clearTile` does not except the named tile from the protection | S4, at "A is not resident"; S9, at "two queries for A" |
```
NEW
```
| M5 | `clearTile` does not except the named tile from the protection | S4, at "A is not resident"; S5, at the status words; S7, at "two queries for T"; S9, at "two queries for A" |
```

**A18** (clearing; M8) OLD
```
| M7 | `addBatch` takes a delivered id off the `lostIds` of every tile, not only of the tile it delivers for | U3, after `B` is first let go |
```
NEW
```
| M7 | `addBatch` takes a delivered id off the `lostIds` of every tile, not only of the tile it delivers for | U3, after `B` is first let go |
| M8 | the `settled-partial` branch of `emitResidencyStatus` sets the flag to false, as on the base | S6, at "the status line shows nothing while T is fetched again" |
```

**A19** (clearing; the comment line under §4.4's table) OLD
```
Directly above each new `it(`, within 500 characters of its name: `// RECORDED MUTATION (M<n>, the lost-rows form, section 4.4): <the mutation in words>.` Later: `// OBSERVED AT <commit> (mutation M<n>): <the assertion as printed> Reverted after observing.` The comment names M1 for U1, S1, S2, S3 and S8; M6 for U2; M7 for U3; M5 for S4; M2 for S5; M3 for S6 and S7; M4 for S9. `scripts/plan/verify-mutation.mjs` checks the names only; a run of it is not an observation of a mutation.
```
NEW
```
Directly above each new `it(`, within 500 characters of its name: `// RECORDED MUTATION (M<n>, the lost-rows form, section 4.4): <the mutation in words>.` Later: `// OBSERVED AT <commit> (mutation M<n>): <the assertion as printed> Reverted after observing.` The comment names M1 for U1, S1, S2, S3 and S8; M6 for U2; M7 for U3; M5 for S4; M2 for S5; M8 for S6; M3 for S7; M4 for S9. `scripts/plan/verify-mutation.mjs` checks the names only; a run of it is not an observation of a mutation.
```

**A20** (clearing; §5) OLD
```
- **R3, M1 to M7** as §4.4 predicts. After each, the product files match the head again.
```
NEW
```
- **R3, M1 to M8** as §4.4 predicts. After each, the product files match the head again.
```

**A21** (clearing; §5) OLD
```
**The gate repeats** R1, R2, M1, M2, M3, M4 and M7.
```
NEW
```
**The gate repeats** R1, R2, M1, M2, M3, M4, M7 and M8.
```

**A22** (clearing; §5's stop) OLD
```
- A string is shown at a moment when it is untrue and was not shown there before, other than the "not loaded" sentence standing through a later fill, which §2.5 names.
```
NEW
```
- A string is shown at a moment when it is untrue and was not shown there before, other than the "not loaded" sentence through a drag and its debounce, which §2.5 names.
```

**A23** (§7) OLD
```
- **Declared bound:** at most one ask per tile per camera change.
```
NEW
```
- **Declared bound:** at most one ask per tile per camera change, beside the manager's existing single retry of a mint refused with `engine.connections_exhausted`.
```

**A24** (clearing; sizes: 70 + 40 + 24 + 90 + 490 = 714) OLD
```
| `frontends/shell/src/residency/candidateArmSession.ts` (comments) | 6 |
| `frontends/shell/src/canvas/tileResidentSet.test.ts` | 90 |
| `frontends/shell/src/residency/candidateArmSession.lostRows.test.tsx` | 480 |
| **In all, 5 files** | **686** |
```
NEW
```
| `frontends/shell/src/residency/candidateArmSession.ts` (one code line; the rest comments) | 24 |
| `frontends/shell/src/canvas/tileResidentSet.test.ts` | 90 |
| `frontends/shell/src/residency/candidateArmSession.lostRows.test.tsx` | 490 |
| **In all, 5 files** | **714** |
```

**A25** (clearing; §7) OLD
```
- An overrun is recorded as class 8, with this section not edited. Past 720, stop.
```
NEW
```
- An overrun is recorded as class 8, with this section not edited. Past 750, stop.
```

**A26** (clearing; §8 item 1) OLD
```
1. A code line of `candidateArmSession.ts`, or any line of `residencyStatus.ts`, `tileIngest.ts`, `tileViewportStreamManager.ts`, `App.tsx` or `KNOWN-LIMITATIONS.md`, is in the diff.
```
NEW
```
1. A code line of `candidateArmSession.ts` other than the one §2.3 names, or any line of `residencyStatus.ts`, `tileIngest.ts`, `tileViewportStreamManager.ts`, `App.tsx` or `KNOWN-LIMITATIONS.md`, is in the diff.
```

**A27** (§9) OLD
```
- **Architect, form and build:** docs/01 principles 7 and 8, ADR-006, ADR-010 rule 5, ADR-028 with §2.6, and §8 item by item.
- **Reviewer, form and build:** the full diff and each test; the repeats of §5; the four posture lines; the three rules.
```
NEW
```
- **Architect, form and build:** docs/01 principles 7 and 8, ADR-006, ADR-010 rule 5, ADR-028 with §2.6, the posture lines of §2.9, and §8 item by item.
- **Reviewer, form and build:** the full diff and each test; the repeats of §5; the four posture lines; the three rules. The build gate also signs the "not loaded" sentence, clause by clause, for a row that was loaded and then let go.
```

**A28** (clearing; §9's comment line) OLD
```
- **Both build gates** say in so many words: no word of a string changed; no code that builds a shown line changed; every changed line of `candidateArmSession.ts` is a comment.
```
NEW
```
- **Both build gates** say in so many words: no word of a string changed; no code that builds a shown line changed; every changed line of `candidateArmSession.ts` is a comment, but for the one code line §2.3 names; and by that line only the "not loaded" sentence goes at another moment than before.
```

**A29** (§9) OLD
```
- **ADR-028's appended note** (§2.6) waits for the advisor's ruling.
```
NEW
```
- **ADR-028's appended note** (§2.6) waits for the advisor's ruling on its words. The merge waits for that ruling, and the note lands with the merge, since it describes the code after this piece. The ADR's file is not one of §7's five files.
```

**R1's red set does not change:** S6 is already in it. On the base it fails at its first status words, before the new assertion. S1 to S5, S7 to S9 and the 34 orders do not meet the changed line in a way that alters what they assert.

**The note for ADR-028.** Three paragraphs change and are given whole. The others stay as in my narrow read.
```
**What is left.** On a supersede the protection is the last plan's view. A tile in the new view and outside the last one, which shares a row with the superseded tile, is let go whole and is a candidate in the same plan. A tile whose stream failed after it delivered is not answered here. The sentence for a part of the view that failed to load, once shown, can still stand through the next fill until that fill comes to rest.

**Consequences.** Such a view, at rest, reads as filled with some areas not loaded, and no longer as complete, nor as over budget for that reason alone. The "not loaded" sentence, for every cause, is cleared when a plan leaves tiles to fetch, as the complete sentence is, so it does not outlive its premise (Amendment 2(c)); nothing takes its place until the fill comes to rest or another status is sent. ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5.

**Reopen.** The complete sentence over a view in which a covering tile has lost a row that is not in the resident set, the "not loaded" sentence over a view whose only shortfall was a lost row that is back in it, or the over-budget sentence raised by a lost row alone, reopens this as a defect.
```
- "At rest" goes from Reopen: a lost row comes back only in a fill, and the plan that starts the fill clears the sentence.
- "At rest" stays in Consequences, because there it is true.

# 4. Set B, for declaring

Two pairs differ from set A.

**B1**, with A9's OLD. NEW is the reviewer's N1; I found no clause of it untrue.
```
- **The "not loaded" sentence stands through the next fill.** Once shown, it stays until that fill comes to rest or another status replaces it (over the budget, stopped, a new query), because within the budget, while tiles are tracked, `emitResidencyStatus` clears only a standing complete sentence. That is so today when a covering tile was not resident (left out by a bound, dropped without a stream, or let go whole while its stream ran), and when the next view leaves a tile that was marked partial. With this piece a tile that only lost a row is a cause too, also when it stays in view, where a tile marked partial raises the over-budget sentence instead. During such a fill "Filling has finished for this view" is not true, and once the lost row has arrived neither is "some areas were not loaded".
```

**B2**, with A12's OLD. NEW is A12's NEW without the last sentence of its Decision:
```
  - **Trigger:** the probe shows a completeness claim over a view with a row missing. Amendment 2's reopen condition 2 is met, and this piece is the answer to it.
  - **Decision:** the latch counts a covering tile that was trimmed or stopped before its end. A tile that lost a row it had given up is partial for completeness and for re-asking while that row is not on the map, whichever tile brings it back, and does not count in the latch. A supersede keeps a suppressor that the last plan protects, with its loss recorded; the superseded tile always goes.
  - **Consequences:** the view reads as filled with some areas not loaded. Amendment 3's rule and its kept exception are unchanged, and now hold on a supersede for what the last plan protects. What is left there is §2.5's fourth bullet, and the note names it. Any later comparison of arms across this commit declares the change, by Amendment 3's consequence 5.
```

- **Thirteen pairs fall away,** and the form's own lines stay: A4, A6, A8, A14, A18, A19, A20, A21, A22, A24, A25, A26, A28.
- **The other fourteen are as in set A.**
- **The note stays whole** as in my narrow read.

# 5. My word

**Set A.**
- This piece adds a cause of the sentence that ordinary panning can reach. Declaring would ship a sentence known to be untrue during a fill.
- ADR-028 Amendment 2(c) and ADR-010 rule 5 both point to clearing. The mechanism exists and is already tested for the complete sentence.
- The cost is one code line, one assertion and one mutation.

**The strongest ground against it:** during such a fill the user reads an empty place where a sentence stands today, and no other line of the status bar says that tiles are loading. A view cut at a bound blinks once per pause. The failed-load sentence, of the same kind, still stands through a fill, so the two then behave differently.

**Why it does not win:** an empty place is what the app already shows in every fill after the complete sentence, and the walkthrough expects it. An untrue sentence is worse than none. The failed-load sentence is a separate repair with a node to carry it.

# 6. Posture for the line

- **(a) docs/09:** changes nothing.
- **(b) How the data plane admits a consumer (ADR-019, ADR-020):** changes nothing. The line sends no query.
- **(c) What the page may call:** changes nothing. No command, no capability.

**Not read:** `release/v0.2`; the e2e suites marked "by search only"; the last lines of `candidateArmSession.ts`.

REPORT PATH: state/drafts/2026-12-22-leads-b-and-c-the-not-loaded-sentence-cleared-when-a-fill-starts-architect-paper.md

No call was refused.

---

*Custodian's filing note (2026-12-22): the architect's paper that ADV-2026-12-22-24 item 2 orders, as it arrived, its lines without the two-space indent the message frame adds (29440 bytes, sha256 023a5d2e932706a632b93510933fb10097060ab98ad2ada1302e333611e0653e). A draft: nothing in it is ruled. The custodian checked by script that the old text of each of the twenty-nine pairs of set A stands once, at the start of a line, in the redrafted form text filed as a draft in ledger 1222g, and that each new text stands once after all are applied. It changes one test and adds one mutation, so by item 3 of that ruling a reviewer reads the changed test lines before the advisor rules.*
