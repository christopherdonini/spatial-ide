# A first look that cut a row never counts as holding every row: preregistration

*Full form with both gates, by ADV-2026-12-27-14 item 3. Committed by the custodian before any code of the repair; append-only once committed. An amendment made after any outcome has been seen says so in its first line. Drafted by the custodian at the head of pull request 505, `c851b042ed2ba9574b839cb3f2925556ff37bee0`. Names of tests that this piece adds stand without a code mark until they exist. Everything below is paraphrase unless marked.*

Node: `a-first-look-that-cut-a-row-may-still-count-as-holding-every-row`. Rulings: ADV-2026-12-27-07 item 1, ADV-2026-12-27-12, ADV-2026-12-27-14 (the grade is S3; full class; behind the product work).

## 0. Disclosure

- **An outcome is known.** Two tests in the order of the release branch's V21 are red on main at their last expectation (`state/consults/gates/2026-12-27-a-first-look-that-cut-a-row-tested-on-main-worker-report.md`). They are commit `cf51c31f3bc6dfc6a22c5d0e642929df9b9aa6b4` on the branch `cut/a-first-look-that-cut-a-row-tested`, with no product line changed.
- **The app does not reach that order in ordinary use,** by the architect's reading (`state/consults/2026-12-27-can-the-app-reach-a-first-look-that-cut-a-row-and-still-counts-as-holding-every-row-architect-page.md`). Nobody ran the app for it. So this is a second guard, and not the repair of a fault that a user is known to meet.
- **What keeps the order out of reach today:** in `ingestTileBatch` (`frontends/shell/src/canvas/tileIngest.ts`) only entries whose eviction frees vertices are offered for eviction, so the first look's entry, emptied by a cut, is not let go that way and stays marked partial. The cascade in `evictTile` can still take it, when it gave up a row that another tile held and that tile goes. That row was counted in `untiledRowsSeen`: the look's next batch then sets `lookRowsLetGo`, and with no next batch the entry is missing with a count above zero, so the exemption is refused either way. Two more rules help: `applyTileViewportContext` has no such filter, but lets an entry go only when the map holds more than its budget, which no batch leaves behind; and the calls that clear one tile or its mark are given grid tiles only. The filter was written for another purpose, the count of rows already held. A later change to any of the four could open the fault; T3 holds the filter alone.
- **The release branch has the term** of section 2 already. It has no such filter.
- **The form gates.** The architect's ended FAIL on the words of C1 and passed the design; the reviewer's, on the text with those words, ended PASS WITH NOTES. The words of both are in this text, with their advice on the tests, the stops and the ceilings.

## 1. Claims

- C1. After a first look of which a batch lost a row for want of room, and until a new first look is asked for, the complete sentence does not stand at rest over a shown view that needs a cell outside the cover of the last plan, whatever becomes of the look's entry.
- C2. A first look that lost no row keeps the exemption exactly as today, also when a tile's batch is cut while the look runs.
- C3. A test fails when an entry of the first look that a cut emptied is offered for eviction. (The filter as a whole already has one, "C-3 fix, note 2", which does not speak of that entry.)

T1 and T2 show C1 for one course of the entry: let go, then begun again by a further batch. For an entry that stays, and for one let go and not begun again, C1 rests on reading.

**Not claimed:** that a user has met the fault; that the app cannot reach it, beyond the architect's reading; anything about a drag and the 120 ms after it, where a standing sentence stays up over new ground (declared at `residencyStatusText`); a duration, or a figure against docs/08.

## 2. The change

In `frontends/shell/src/residency/candidateArmSession.ts`, where a batch of the first look has been handed to the canvas, the mark `lookRowsLetGo` is set when the outcome says that the batch was over budget, as it is today when the batch made the map let the look's entry go. One condition gains one term. Nothing else changes in what the code decides.

Why this term is right: on main an outcome is over budget only when a row that the map did not already hold was cut. The mark is cleared by a new first look alone, as today.

**Comments.** The doc of `lookRowsLetGo` and that of `lookDeliveredAll` name the cut. The line beside the condition says both cases. The doc of `untiledRowsSeen` says today that the count holds every row sent, and that a cut is harmless because the entry is partial by another route; it now says that cut rows are left out, and that the mark makes that harmless.

**What the user sees.** No text changes. In the orders that the app is known to reach, no sentence changes either: a look that lost a row leaves its entry partial or gone, and a map that needs a cell outside the planned cells already loses the complete sentence. Inside those cells the sentence is judged by the tiles, before and after.

## 3. Fixtures

None. The tests build their rows in the file.

## 4. Tests, and the mutation of each

| Test | File, under `frontends/shell/src/` | Before the change | After | Its mutation |
|---|---|---|---|---|
| T1, V21 with the cut row outside the shown view | `residency/candidateArmSession.viewShown.test.tsx` | red at the last expectation, as recorded | green | M1 |
| T2, V21 with the cut row inside the shown view | the same | red at the last expectation, as recorded | green | M1 |
| T3, an entry of the first look that a cut emptied is not offered for eviction | `canvas/tileIngest.test.ts` | green | green | M2 |
| T4, a tile's batch that is cut while the look runs takes nothing from a look that lost no row | `residency/candidateArmSession.viewShown.test.tsx` | green | green | M3 |

- **T1 and T2** come from the branch, unchanged but for their comments. Each set-up line stays: that the row was cut whole, that no row of it is held, that the entry was let go, that the complete sentence stands at the first size, and that the larger view meets the cut row outside the planned cells.
- **T3:** the first look's batch is cut whole, so its entry is there, partial and without vertices. A tile's batch follows that does not fit although every other entry may go. The outcome's list of what was let go does not name the look's entry, and the entry is still there and still partial. The set-up shows that the plan reached the reserved keys: another entry was let go, the batch is still over budget, and the membership of protected keys does not name the look's key.
- **T4:** after a new first look is asked for, and while it runs, a grid tile's batch is cut for want of room. The look itself loses no row and ends clean below its limit. The map is made larger past the planned cells, over ground where no row lies unseen, and the complete sentence stays. The cut comes while the look runs, because the mark is read at the look's end alone, and before the look's rows are taken in: an entry with rows that no plan has protected would be let go by that same batch, and the exemption with it, today as after. The cap is then raised and a new plan runs, so that the over-budget flag falls and the cut tile is asked for again.

| Mutation | Red |
|---|---|
| M1: the new term is taken out of the condition | T1 and T2, each at the larger map's sentence |
| M2: the filter of entries without vertices is taken out of `ingestTileBatch` | T3, at the list of what was let go; and "C-3 fix, note 2", at its own list |
| M3: the mark is set for a cut batch of any tile | T4, at the larger map's sentence; by reading, no test that stands today |

## 5. Predictions, declared unchanged, stops

**Predicted.** Every test of the shell that is green at the base stays green, V2, V9, V11 and V18 among them. No existing test is edited but for the three comment lines that the branch already changes.

**Declared unchanged.** `shownViewIsPlanned`; `untiledRowsSeen`; the over-budget flag and when a cut outside the view raises it; `tileIngest.ts` and `tileResidentSet.ts`; every string; what is asked for, and when.

**Stops.** Each ends the work and goes to the advisor:
- T1 or T2, at the base with the repair of an area cut at the render budget in it, is green, or is red at any line but its last expectation. The order then changed under the test, and the test is read again first.
- A test green at the base is red after the change.
- A line of a third product file, or a second condition, is needed.
- M1, M2 or M3 is not red as named, or T3 or T4 is red at the base.
- A way is found by which the app reaches the order in ordinary use (ADV-2026-12-27-12 item 2).

## 6. Instruments

Assertions only. No measurement, no app start, no timed run.

## 7. Ceilings, added plus removed by numstat

| File | Lines |
|---|---|
| `frontends/shell/src/residency/candidateArmSession.ts` | 18 |
| `frontends/shell/src/residency/candidateArmSession.viewShown.test.tsx` | 95 |
| `frontends/shell/src/canvas/tileIngest.test.ts` | 40 |

Three files and no fourth, 153 lines in all. ADR-028 gets no note: its reopen condition on the view shown is not met by an order that the app does not reach.

## 8. Block on sight

1. A sentence of the app, or the moment of one, changes in an order that a test of the base pins.
2. The new term is set for anything but a batch of the first look.
3. A set-up line of T1 or T2 is weakened.
4. A comment says that a user met the fault.

## 9. Gates and order

1. The form gate, architect and reviewer. Then this form is committed with its node's gate line.
2. The base is main after the repair of an area cut at the render budget has merged, named in an amendment. The branch starts there; the tests come over first, and their red run at that base is recorded.
3. The change, the mutations, the whole suite of the shell once with `tsc`.
4. Both build gates. They sign C1 to C3, say whether any order known to them loses the exemption that it has today, and give the three posture sentences: docs/09, how the data plane admits a consumer, what the page may call.
5. The merge is the advisor's, after the closing amendment and green checks.

**Shell rules of the human (2026-12-17):** no control, no map move and no operation changes, so none of the three is touched.

## 10. Amendments

Opens empty; append-only.

### Amendment 1, 2026-12-27 (before any code: the base is named)

- **Base:** `a6c16fa342cea5792e50434b0e20355450183542`, main after pull requests 505 and 508. It holds the repair of an area cut at the render budget, as section 9 item 2 asks.
- **Compared with the head of pull request 505,** `c851b042ed2ba9574b839cb3f2925556ff37bee0`: no file under `frontends/shell/src` or `renderer` differs.
- No claim, test, mutation, ceiling or stop changes.

### Amendment 2, 2026-12-27 (closing; made after the outcomes were seen)

- **Merging head:** `f80c81ec9d68c5fa2887aac5f342fc8ede8e57de`, pull request 511, on base `a6c16fa342cea5792e50434b0e20355450183542`. The gates read `3ed6a2e67a2af4eb4c62ca54bdbed7e574ccc557`. One commit follows it and changes one comment line.
- **The build:** `state/consults/gates/2026-12-27-a-first-look-that-cut-a-row-the-repair-build-worker-report.md`.
- **The build gates:** the reviewer's, PASS WITH NOTES, `state/consults/gates/2026-12-27-a-first-look-that-cut-a-row-the-repair-build-gate-reviewer.md`; the architect's, PASS WITH NOTES, `state/consults/gates/2026-12-27-a-first-look-that-cut-a-row-the-repair-build-gate-architect.md`. Neither has a blocking finding. Both sign C1, C2 and C3, know no order that loses the exemption without a cut, and find no stop met and every sight clear.
- **Mutation M2** also turns the test "row 34, U4" of `tileIngest.test.ts` red, at its set-up line on the rows admitted. The table of section 4 does not name it. No claim changes: like "C-3 fix, note 2", that test holds the filter for a tile whose rows the batch carries, and not for an entry of the first look. Both gates read this as an incomplete prediction and not as a stop.
- **The architect's finding D1, applied after the gates, words only:** in the look's `onTerminal` of `candidateArmSession.ts` an older comment said that fewer rows than the limit mean a genuine end. It now asks for a clean end and no row cut as well. Section 2 does not list that comment. No code line changes, so no gate is repeated.
- **Size:** 16, 89 and 26 lines added plus removed for the session, its test file and the test file of the tiles, against ceilings of 18, 95 and 40.
- **Checks at the merging head,** each green: every commit is signed off 161026394309, tauri build (NSIS, build-only, no signing) / tauri build (NSIS, build-only, no signing) 161026382348 and 161026393674, no profile path in the range 161026393591, typecheck · build · vitest · cargo test 161026382017 and 161026393305, ported-notices 161026381911 and 161026393214.
- **Posture,** by both gates: docs/09, the data plane's admission of a consumer (ADR-019, ADR-020) and what the page may call: the piece changes nothing.
