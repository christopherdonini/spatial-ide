E-1 FIX AMENDMENT 4: entered; read at 0bff3226 and fc3368be; M5 fails test 2 ("test 2: the array passed to applyTileViewportContext CONTAINS a covering tile that is durably partial and untracked") at `expect(coveringPassed).toContain(tileA);`; other tests predicted to fail under M5 5; test 6's Old found once yes

````
### Amendment 4 (2026-12-17, the architect's, under ADV-2026-12-17-16)

Entered under ADV-2026-12-17-16 item 3. The records and this form were read at main 0bff32261fa55f03721b6b82cb8cd92a15e9267f. The code was read in the worker's tree at its head fc3368beb388f2c33d2ffc8f4fad854f60a03642 (base 9c918fcaeb76930d555980e45f62a2d43e191f26). Nothing was run, and every outcome below is a prediction. None of these words is the human's.

1. **Test 6's body comment (class 3, a correction of test text).**
- **The superseded span:** lines 2460-2467 of `frontends/shell/src/residency/candidateArmSession.test.ts` at `fc3368beb388f2c33d2ffc8f4fad854f60a03642`. This is the paragraph inside test 6's body that begins "WITHOUT F1". It is named in words, with no hash, because the commit is not on main (the template's Round 25 additions, round 25 item 2 (d)). The PR body names this row and asks for a merge that keeps the commit reachable from main, not a squash. After the merge, the hash pin follows on main as an appended class-3 row.
- **Old, verbatim.** Byte-copied from a Read of that file in the worker's tree at fc3368be. It occurs once in the file (a multiline search for the whole span gave 1 match, and "WITHOUT F1" gave 1 match):
```text
      // WITHOUT F1 (the pre-fix pseudo-covering derivation, `[...issued, ...queued,
      // ...alreadyResident]`): "A" falls out of ALL THREE arrays this round (dropped, never tracked),
      // so `lastCoveringTileKeys` would have been EMPTY -- `isFillComplete()`'s own per-tile loop
      // iterates zero times and trivially returns `true`, `settledState` reads `"settled-complete"`,
      // and `emitResidencyStatus` would have dispatched `settled: "complete"` over a tile that was
      // never even requested this round (entry 44's own second finding, ADR-028 Amendment 2 reopen
      // condition (2)). WITH F1, `outcome.covering` still names "A", so `isFillComplete()` correctly
      // reads `false` and this can never happen.
```
- **New** (the architect's words). It replaces the Old in place, between the `await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);` and the first `expect`:
```text
      // Round 2 runs under the over-budget flag: `applyTileViewportContext` is stubbed `false` once, so
      // `handleViewportChange`'s `manager.setOverBudget(!fits, ...)` keeps `manager.overBudget` true and
      // E-1's re-plan (`plannedUnderFlag && fits`) does not run; "A" is dropped in `onCameraChange`'s
      // candidate loop for lack of headroom, and nothing is tracked. `isFillComplete()` returns `false`
      // at its `manager.overBudget` check, before its loop over `lastCoveringTileKeys`, so `settledState`
      // reads `"settled-partial"` and `emitResidencyStatus`'s over-budget branch sends `settled: "partial"`.
      // The test asserts that no event carries `settled: "complete"` and that `candidate-over-budget`
      // arrives with `settled: "partial"`. Its recorded mutation is M4, in the comment above this test.
      // It does not pin F1 (`outcome.covering`): <pin> does, and M5 is recorded there.
```
- `<pin>` is a placeholder. The worker fills it from M5's run (ADV-2026-12-17-16 item 4) with the name, in double quotes, of the test M5 failed at its covering assertion. At this reading that is predicted to be test 2. The reason is that ADV-2026-12-17-16 item 3 has these words name the test that pins F1 only as item 4's run shows it. If the run does not go as item 2 below predicts, the work stops before the words are written.

2. **M5, the revert of F1 (class 4).**
- **The change.** In `frontends/shell/src/residency/candidateArmSession.ts`, in `handleViewportChange`, the statement `const covering = outcome.covering;` becomes `const covering = [...outcome.issued, ...outcome.queued, ...outcome.alreadyResident];`. That is the earlier derivation, as F1's own comment above it names it.
- **What stays:**
  - F1's comment;
  - `lastCoveringTileKeys = new Set(covering);` and `lastCoveringTruncated`;
  - `extraProtectedKeys` and `viewportMembership`;
  - the `applyTileViewportContext(covering, ...)` call and `fits`;
  - `manager.setOverBudget(!fits, ...)`;
  - E-1's block (`plannedUnderFlag && fits`);
  - `isFillComplete`;
  - `emitResidencyStatus`;
  - `TileViewportStreamManager.onCameraChange` and its `covering` field.
- M5 is applied over the worker's head as it stands, after M4 and M4's restore (ADV-2026-12-17-16 item 4).
- **The predicted failure: test 2,** at `expect(coveringPassed).toContain(tileA);`, with `[]` received.
  - Round 2 runs under the flag with no headroom, so "A" is dropped by the skip line.
  - It is in none of `issued`, `queued` and `alreadyResident`.
- **Five more tests predicted to fail with it,** all in `candidateArmSession.test.ts` (names as at fc3368be):
  - "plan1 issues A+B; A completes untrimmed; plan2 (same covering set) reads A alreadyResident and skips B as already-tracked; relinquish cancels B (trackedTileCount -> 0) -- isFillComplete stays false until a fresh plan runs, then completeness can be earned again". It fails at `expect(covering2).toEqual(expect.arrayContaining([tileA, tileB]));`, with `[tileA]` received. B is skipped as tracked.
  - "plan1 issues A+B; B completes untrimmed; plan2 (same covering set) reads B alreadyResident and skips A as already-tracked; A then terminates ProducerFailed (trackedTileCount -> 0) -- NO candidate-within-budget emission, no settled field anywhere, isFillComplete() false; a fresh plan re-admits A, it completes -- settled-complete re-earned". It fails at the same assertion, with `[tileB]` received.
  - "test 5: within budget, settled, incomplete (truncated covering set), no failure -- EXACTLY ONE candidate-within-budget event, settled: \"partial\", never \"complete\", never silence". It fails at "the cover passes the plan's capacity", with 515 received against a bound of more than 515. The capacity cut leaves `MAX_IN_FLIGHT_TILE_STREAMS` issued plus `MAX_QUEUED_TILES` queued.
  - "E-1: after a paused over-budget view, a pan whose new view fits issues that view's own tiles with no further camera change". It fails at "every tile of the new view is tracked", with 4 received against 0. The pan's first plan drops all four tiles, so `covering2` is `[]`, and E-1's re-plan then tracks four.
  - "E-1, F7: a pan that cancels an in-flight tile holding no vertices issues the new view's own tiles with no further camera change". It fails at the same assertion, with the same values.
- Every other test of the two files passes, test 6 among them, and every test of `candidateArmSession.refusal.test.ts`.
- **What is a stop.** The work stops (ADV-2026-12-17-16 item 4) if test 2 does not fail at its `toContain(tileA)`, or if test 6 fails. Test 6 failing would make item 1's words untrue.
- **What is not a stop.** Any other difference from the five is recorded by name in the worker's report: a further failure, or one of the five passing. The reason is that the five are F1's existing pins or readers of the covering argument. How they fare bears on neither the fix nor test 6.
- **The restore,** as Amendment 1 item 8 has it for the others: after M5, `git diff --exit-code HEAD -- frontends/shell/src/residency/candidateArmSession.ts` exits 0. This is checked before the commit of ADV-2026-12-17-16 item 4. The gate checks the same at the head it reads. The run is §5's run of the two files (Amendment 1 item 17).
- **The record.** It goes in test 2's comment in `candidateArmSession.test.ts`. That comment keeps its line `// Pre-committed unit test 2 -- THE ENTRY-44 PIN.` first and gains two lines after it, ending directly above test 2's `it(`:
```text
  // Pre-committed unit test 2 -- THE ENTRY-44 PIN.
  // RECORDED MUTATION M5: in `handleViewportChange`, revert F1: `const covering = outcome.covering;` becomes `const covering = [...outcome.issued, ...outcome.queued, ...outcome.alreadyResident];`.
  // OBSERVED AT <head>: <message>. Reverted after observing.
```
  - `<head>` is the 40-hex id of the head M5 is applied over. At this reading it is fc3368beb388f2c33d2ffc8f4fad854f60a03642, the same head as M4's. It is not the fix's commit that Amendment 2 item 3 names for the other OBSERVED AT lines.
  - `<message>` is the first line of test 2's failure as vitest printed it. The run's other failures go to the worker's report by name, not into this line, as Amendment 3 item 3 has it for M4's line.

3. **§8 item 3**, as Amendment 1 item 15 has it, reads these comment lines as within §4.2 and not as a change beyond it: test 6's two lines above its `it(` (Amendment 3 item 3), test 6's new body words (item 1 above), and test 2's two M5 lines (item 2 above).

4. **The gate repeats M4 and M5,** each with its restore check, beside R2, R3, M1, the F-1 control and M3. Those five are what §5's "The gate repeats" line and §9's Reviewer item list.
````

**1. Clause checks (path, symbol, checkout)**
- **The Old span.** Read at `D:/wt/e1fix/frontends/shell/src/residency/candidateArmSession.test.ts`, test 6's body:
  - A multiline Grep of the whole eight-line span gave 1 match.
  - "WITHOUT F1" gave 1 match.
  - A search for a carriage return gave 0, so the file is LF.
  - Limit: I read the worktree, not a `git show` of fc3368be. The brief gives the head as fc3368be, and I could not check that the tree is clean.
- **New, clause by clause, against fc3368be:**
  - "stubbed `false` once": test 6 calls `mockReturnValueOnce(false)` before `onViewportChanged`.
  - "`setOverBudget(!fits, ...)` keeps the flag": `handleViewportChange` has `const fits = canvas?.applyTileViewportContext(covering, ...)` and then `setOverBudget(!fits, ...)`.
  - "re-plan does not run": E-1's block is `if (plannedUnderFlag && fits)`.
  - "dropped in `onCameraChange`'s candidate loop for lack of headroom": `TileViewportStreamManager.onCameraChange` has `if (this.overBudgetFlag && !headroomDespiteOverBudget) continue;`. `makeCanvasNearCeiling` sits at 0.95 of `MAX_RESIDENT_VERTICES`.
  - "nothing is tracked": test 2 asserts `trackedTileCount` is 0 on the same setup.
  - "returns `false` at its `manager.overBudget` check, before its loop": `isFillComplete` checks `hasPlanned`, then `manager.overBudget`, then `trackedTileCount`, then `lastCoveringTruncated`, then the loop.
  - "`settledState` reads `"settled-partial"`": in `settledState` (`residencyStatus.ts`), the settled condition holds and `fillComplete` is false. Amendment 3 item 2 reads no covering failure here.
  - "over-budget branch sends `settled: "partial"`": the field M4 edits.
  - "The test asserts ...": the two `expect`s of test 6.
  - "M4 ... above this test": Amendment 3 item 3, committed in the same commit (ADV-2026-12-17-16 item 4).
- **M5's statement.** It is `const covering = outcome.covering;` in `handleViewportChange`, found once by Grep. F1's comment above it names `[...outcome.issued, ...outcome.queued, ...outcome.alreadyResident]` as the earlier derivation.
- **The superseded span is named by line numbers** only in round 25 (d)'s words form ("lines a-b of `path` at `commit`"), which carries no `path:line` token. Everything else is cited by symbol.

**2. Reasoning, test by test (under M5)**
- **Test 2.** Round 2 runs under the flag with no headroom, and "A" is not resident (`isTileCompleteInCandidateSet` is false by default). The skip line drops "A", so all three arrays are empty and the covering argument is `[]`. The earlier assertions pass (`viewportQueryMock` is not called, and tracked is 0), then `toContain(tileA)` fails.
- **Test 6.** The flag stands (stubbed false), so `isFillComplete` is false at the `overBudget` check whatever `lastCoveringTileKeys` holds. The over-budget branch sends "partial". Test 6 passes, so it does not pin F1, which is ADV-2026-12-17-16 item 2's finding.
- **The M2 test** ("plan1 issues A+B; A completes ..."). In plan 2, A is in `alreadyResident` and B is tracked and skipped, so covering is `[A]`. The `arrayContaining([tileA, tileB])` assertion fails.
- **The B1 test** ("... B completes ..."): the mirror case. Covering is `[B]`, and the same assertion fails.
- **Test 5.** The `fine` cover exceeds capacity, and `onCameraChange` keeps 3 issued plus 512 queued, with nothing already resident. M5's covering is therefore 515, and `toBeGreaterThan(MAX_IN_FLIGHT_TILE_STREAMS + MAX_QUEUED_TILES)` fails (`tileGridConstants.ts`: 3 and 512). This is the first failing assertion.
- **The seam test and the F7 test.**
  - The pan's first plan runs under the flag with no headroom, so all four of PANNED_VIEW's tiles are dropped and covering is `[]`. `evictingContext` returns true, the flag clears, and E-1's re-plan issues 3 and queues 1.
  - Because the re-plan makes no second `applyTileViewportContext` call, `coveringOfLastPlan()` is `[]`.
  - The assertions before "every tile of the new view is tracked" pass: no shared key with `[]`; `evictedAtPlan` is 0, since `viewportMembership` is defined and the covering is used only as a fallback; the flag is false; 3 queries are made. The F7 test also passes `clearTile` called once.
  - That assertion then fails, at 4 against 0.
- **Other readers of the covering argument,** each predicted to pass:
  - the reopening case: plan 1 issues 3 and queues 1, and checkpoint 3 is read under the flag;
  - "relinquished is never settled";
  - T-A, T-B and T-C, which read `call[2]` and `not.toContain(INITIAL_TILE_KEY)`;
  - "pan -> covering set now incomplete", where tracked is above 0;
  - "candidate-within-budget fires once ...", the sticky-partial exit and U-FL3, where the covering sets are equal under both derivations.
- **`candidateArmSession.refusal.test.ts`:** no test reads the covering argument, and all pass.
- **Outside the two files.** Tests in other files (`candidateArmSession.mintWindow.test.ts`, `candidateArmSession.refillKeepsView.test.ts`, the manager's tests) are not in M5's run, which is Amendment 1 item 17's two files. They are not predicted here.
- **M4's predictions still hold.** M4 runs first over the same unchanged head, and Amendment 4 changes no code and no assertion. Its predicted test 6 failure and its five others (Amendment 3 item 2) are untouched. The comment lines land only in the later commit.

**3. Other form sentences made untrue**
These are outside ADV-2026-12-17-16 item 3's list, so they are not in the fence. They are for the custodian to take to the advisor.
- **(a) Test 6's "pin" wording.** Test 6's name ends "(the second finding's pin)", and its head comment line reads "the second finding's own pin." §4.2's row for test 6 gives the reason "the name's claim is unchanged". By the reasoning above, test 6 no longer discriminates F1. Whether "the second finding's pin" stays true depends on whether "second finding" means the symptom (which test 6 still asserts against, through the flag) or F1's fix. §8 item 3 forbids changing the name, so this needs a ruling, not an edit.
- **(b) ADV-2026-12-17-16 item 4's stop condition.** Item 4's "does not go as predicted" is read here, as Amendment 3 read it for M4, as the named test failing at its assertion; for M5, also test 6 passing. Any other difference is a record, not a stop. If the advisor reads item 4 more strictly, part 2's choice changes.
- **Handled inside the fence, otherwise none:**
  - Amendment 2 item 3's claim about OBSERVED AT is handled in place for M5's line;
  - §5's and §9's repeat lists are completed by part 4;
  - Amendment 3 item 2's "Test 2 still pins F1 through its covering assertion" is the prediction M5 tests.

**4. Files read**
- D:/wt/read-e1am4-1217/governance/forms/frontends/E-1-FIX-A-PAN-AFTER-A-PAUSED-VIEW-ISSUES-THE-NEW-VIEWS-TILES-PREREGISTRATION.md
- D:/wt/read-e1am4-1217/state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-16-e-1s-two-points-amendment-4-by-the-architect-m5-the-revert-of-f1-a-third-start-once-pull-request-432-ready.md
- D:/wt/read-e1am4-1217/state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-13-e-1s-second-stop-the-forms-test-6-gets-a-mutation-observed-amendment-3-by-the-architect-then-a-third-start-once.md
- D:/wt/read-e1am4-1217/state/drafts/2026-12-17-e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles-amendment-3-architect.md
- D:/wt/read-e1am4-1217/docs/PREREGISTRATION-TEMPLATE.md (classes and the Round 25 additions)
- D:/wt/e1fix/frontends/shell/src/residency/candidateArmSession.ts
- D:/wt/e1fix/frontends/shell/src/residency/candidateArmSession.test.ts
- D:/wt/e1fix/frontends/shell/src/residency/candidateArmSession.refusal.test.ts
- D:/wt/e1fix/frontends/shell/src/streaming/tileViewportStreamManager.ts
- D:/wt/e1fix/frontends/shell/src/residency/residencyStatus.ts (`settledState`, by Grep)
- D:/wt/e1fix/frontends/shell/src/canvas/tileGridConstants.ts (the two constants, by Grep)

REPORT PATH: state/drafts/2026-12-17-e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles-amendment-4-architect.md

No call was refused.
