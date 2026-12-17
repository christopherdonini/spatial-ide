E-1 FIX AMENDMENT 3: entered; read at c9fe213e29b8c05d09d50f40f2aadd34d9729035 and fc3368be; M4 fails test 6 at its positive toHaveBeenCalledWith (the over-budget event received with no settled value); other tests predicted to fail 5; C-3 tests without a mutation none

````
### Amendment 3 (2026-12-17, the architect's, under ADV-2026-12-17-13)

Entered under ADV-2026-12-17-13 items 3 and 5. The records and this form were read at main c9fe213e29b8c05d09d50f40f2aadd34d9729035. The code was read at the worker's head fc3368beb388f2c33d2ffc8f4fad854f60a03642, which is two local commits over the base 9c918fcaeb76930d555980e45f62a2d43e191f26. Nothing was run, and every outcome below is a prediction. None of these words is the human's.

1. **A record (class 2): §5's prediction that `node scripts/plan/verify-mutation.mjs --base <base> --head HEAD` exits 0 did not hold at its first run (ADV-2026-12-17-13 item 3).** The worker made the run at its head fc3368beb388f2c33d2ffc8f4fad854f60a03642, with the tool as it stands at that head. The tool exited 1 with one MISS, test 6. The line for test 6, verbatim, byte-copied from the worker's second report (`state/consults/gates/2026-12-17-e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles-build-worker-report-second-start.md`, at main c9fe213e29b8c05d09d50f40f2aadd34d9729035). It is the whole line that begins `- MISS:`:
```text
- MISS: `frontends/shell/src/residency/candidateArmSession.test.ts` line 2447, js test "test 6: a headroom-dropped in-viewport partial never yields settled: \"complete\" (the second finding's pin)". Its last line is "verify:mutation FAIL — 1 of 5 new test(s) have no recorded mutation naming them." and rc=1.
```
- The span in double quotes after "Its last line is" is the report's copy of the tool's last line.
- The rest of the line is the worker's account of the tool's MISS line, not a byte copy of it. The tool prints that line with the path and the line number joined by a colon, then the kind and the name as JSON (`main` in `scripts/plan/verify-mutation.mjs`, read at main c9fe213e29b8c05d09d50f40f2aadd34d9729035).
- The cause is the form's: §4.2 changes test 6's positive assertion, and §4.5 gave test 6 no mutation (ADV-2026-12-17-13 item 1).
- §5's prediction is not edited.
- The run is a pre-gate self-check of names, not an observation of a mutation (§4.5).

2. **M4, for test 6 (class 4).**
- **The change.** In `frontends/shell/src/residency/candidateArmSession.ts`, in `emitResidencyStatus`'s `if (overBudget)` branch, find the `settled` field of the `candidate-over-budget` event. Delete its first disjunct, `settled === "settled-partial" ||`, so that the field reads `settled === "settled-partial-failure" ? "partial" : undefined`. A `"settled-partial"` reading under the flag then sends that event with no `settled` value.
- **What stays:**
  - the field's `"settled-partial-failure"` arm;
  - the event's `kind`, `residentFeatureCount`, `viewportTotal` and `stalled`;
  - `standingWithinBudgetComplete = false` and the `return`;
  - the within-budget path;
  - `isFillComplete` and `currentSettledState`;
  - `handleViewportChange`, with E-1's block.

  M4 is applied over the worker's head as it stands, with the fix and both test files as changed (ADV-2026-12-17-13 item 5).
- **Why M4 is not the second finding's own change.**
  - Under the flag, `isFillComplete` returns false at its `manager.overBudget` check, before its loop over `lastCoveringTileKeys`.
  - The over-budget branch never sends `settled: "complete"`.
  - So, by reading, reverting F1 (`covering` rebuilt from `outcome.issued`, `outcome.queued` and `outcome.alreadyResident`) leaves test 6, as changed, green. Test 2 still pins F1 through its covering assertion.
  - M4 breaks test 6's positive assertion instead (ADV-2026-12-17-13 item 3).
- **Test 6, predicted.**
  - Its round-2 plan runs under the flag, because the stub reads `false`.
  - "A" is skipped, `trackedTileCount` is 0, and the plan has cleared `failedCoveringTerminals`, so `currentSettledState()` reads `"settled-partial"`.
  - The one event after `mockClear()` is `candidate-over-budget` with `residentFeatureCount: 7` and `viewportTotal: null`, and with `stalled` and `settled` undefined.
  - `not.toHaveBeenCalledWith(expect.objectContaining({ settled: "complete" }))` passes.
  - Test 6 fails at its positive `toHaveBeenCalledWith({ kind: "candidate-over-budget", residentFeatureCount: 7, viewportTotal: null, settled: "partial" })`. The one call received carries no `settled` value.
- **Five more tests predicted to fail with it** (names as at fc3368beb388f2c33d2ffc8f4fad854f60a03642):
  - In `candidateArmSession.test.ts`, each with `settled` undefined received:
    - "a pan/zoom (handleViewportChange, via onViewportChanged) re-emits the status even with no new batch arriving -- persists/refreshes across pans while over budget", at its `toHaveBeenCalledWith` carrying `settled: "partial"`;
    - "the reopening case: not settled while over-budget with a partial covering tile + queued work; still not settled through the headroom-gated reopen; settled and classified settled-partial only once everything terminates", at CHECKPOINT 3's `toHaveBeenCalledWith`;
    - "M1: over-budget + no-headroom skip reaches trackedTileCount 0 while the untiled stream still delivers -- not settled, the suffix absent; settles honestly once the untiled stream reaches its own terminal", at its `toHaveBeenLastCalledWith` after `completeUntiledLook()`.
  - In `candidateArmSession.refusal.test.ts`, each with the over-budget sentence alone received:
    - "SR-C: control: 0:2 refused twice before the budget fills; the view settles over budget, and the bar does not name the refusal", at ``expect(p.text()).toBe(`${OVER_BUDGET}${SETTLED_SUFFIX}`)``;
    - "SR-C2: the over-budget batch before 0:2's refusal: the tile is dropped, not queued, and the view settles", at the same assertion.
  - Every other test of the two files passes, among them test 2, test 5, the seam test, the F7 test, the first-look test and SR-A3.
- **Any other result is recorded by name and is not a stop,** as §4.5 has it for M2. That covers a further failure, or one of the five passing.
  - The reason: M4 changes the one mapping that every over-budget settled-partial reading passes through, and the five are that mapping's existing pins. How they fare bears on neither the fix nor test 6.
  - If test 6 does not fail as predicted, the work stops (ADV-2026-12-17-13 item 5).
- **The restore,** as Amendment 1 item 8 has it for the others: after M4, `git diff --exit-code HEAD -- frontends/shell/src/residency/candidateArmSession.ts` exits 0. This is checked before test 6's comment is added. The gate checks the same at the head it reads. The run is §5's run of the two files (Amendment 1 item 17).
- The reviewer's gate repeats M4 (ADV-2026-12-17-13 item 4).

3. **Test 6's comment** (ADV-2026-12-17-13 items 3 and 5). In `candidateArmSession.test.ts`, the comment above test 6's `it(` keeps its line `// Pre-committed unit test 6 -- the second finding's own pin.` first. It gains two lines after that line, so that it ends on the line directly above the `it(`, as the comments of the seam test, the F7 test, the first-look test and test 5 do:
```text
  // Pre-committed unit test 6 -- the second finding's own pin.
  // RECORDED MUTATION M4: in `emitResidencyStatus`'s over-budget branch, delete `settled === "settled-partial" ||` from the `settled` field.
  // OBSERVED AT <head>: <message>. Reverted after observing.
```
- `<head>` is the 40-hex id of the head that M4 is applied over. At this reading it is fc3368beb388f2c33d2ffc8f4fad854f60a03642 (ADV-2026-12-17-13 item 5). It is not the fix's commit that Amendment 2 item 3 names for the other OBSERVED AT lines.
- `<message>` is the first line of test 6's failure as vitest printed it, as the other comments carry theirs. The run's other failures go to the worker's report by name, not into this line. That keeps the word MUTATION within the 500 characters on either side of the test's name that `hasMutationMention` reads (`scripts/plan/verify-mutation.mjs`, read at main c9fe213e29b8c05d09d50f40f2aadd34d9729035).
- The observed line is the comment's last line. The comment is committed as a commit of its own, after the restore check (ADV-2026-12-17-13 item 5).
````

**1. Clause checks** (D:/wt/e1fix is the worker's head fc3368be; D:/wt/read-e1am3-1217 is main c9fe213e)

**The tool, read at c9fe213e.**
- `scripts/plan/verify-mutation.mjs`:
  - `main` prints a MISS line as two spaces, the mark, the path and line joined by a colon, a dash, the kind, "test" and the name as JSON.
  - The FAIL line's format string, filled with 1 and 5, gives exactly the report's quoted last line.
  - `hasMutationMention` tests `/mutation/i` in a slice from 500 characters before the name to 500 after it (`MUTATION_WINDOW`).
  - `runVerifyMutation` searches the test file at the head, plus any PREREGISTRATION file changed in base...head.

**The product code, read at fc3368be.**
- `candidateArmSession.ts`, `emitResidencyStatus`: the `settled` field text is as M4 states. That text occurs once, and it is also present at main.
- `candidateArmSession.ts`, M4's "what stays": the branch also holds `stalled`, `standingWithinBudgetComplete = false` and the `return`.
- `candidateArmSession.ts`, `isFillComplete`: `if (manager.overBudget) return false;` comes before the `for (const tileKey of lastCoveringTileKeys)` loop.
- `candidateArmSession.ts`, `handleViewportChange`:
  - it holds `const covering = outcome.covering;` and `lastCoveringTileKeys = new Set(covering);`;
  - F1's comment names the pre-F1 `[...outcome.issued, ...outcome.queued, ...outcome.alreadyResident]`;
  - `covering` is the first argument to `applyTileViewportContext`;
  - `failedCoveringTerminals.clear()` runs on each planned outcome;
  - E-1's block needs `plannedUnderFlag && fits`;
  - `emitResidencyStatus()` follows.
- `candidateArmSession.ts`, the manager callbacks:
  - `onTerminal` sets `failedCoveringTerminals` only on a non-`Completed` terminal;
  - `onTileDropped` records no failure.
- `residencyStatus.ts`:
  - `settledState` returns not-settled unless all four of these hold: `hasPlanned`, `!pendingViewportChange`, `trackedTileCount === 0` and `!untiledStreamRunning`;
  - when settled, it returns complete if `fillComplete` holds, else partial-failure or partial by `hasCoveringFailure`;
  - `fillActivity` returns stalled only with `queuedCount > 0`.

**The tests, read at fc3368be.**
- `candidateArmSession.test.ts`:
  - `fakeCanvas` defaults `isTileCompleteInCandidateSet` to false.
  - `makeCanvasNearCeiling` sets the resident total to 0.95 × `MAX_RESIDENT_VERTICES`.
  - `bootstrapAndArmOverBudget` asserts the flag is set and `trackedTileCount` is 0.
  - Test 6 calls `mockReturnValueOnce(false)` before round 2, and its two assertions are as quoted in the fence.
- `candidateArmSession.test.ts`, the four existing comments: each ends on the line directly above the `it(`, with a RECORDED MUTATION line, then OBSERVED AT and the 40-hex id, then the message, then "Reverted after observing.".
- The five named tests' assertions are as cited, in both files.
- `candidateArmSession.refusal.test.ts`, SR-A3: the first look's over-budget event before any plan renders `OVER_BUDGET` alone. That supports "the over-budget sentence alone received" for SR-C and SR-C2.

**The form, read at c9fe213e.**
- Amendment 1 item 8 gives the restore command, and Amendment 1 item 17 gives the run.
- Amendment 2 item 3 makes OBSERVED AT name the fix's commit.

**Main against the base.** I did not compare whole files. By reading:
- main's `candidateArmSession.ts` holds the three texts M4 and the F1 reasoning rest on, and no `plannedUnderFlag`;
- main's test 6 is the base form, with the within-budget assertion and no stub override.

**2. Reasoning for M4's predictions** (by reading only; candidates found by grep of `settled:`, `candidate-over-budget`, `SETTLED_SUFFIX` and `residencyStatusText(` in both files)
- **Test 6.** It is traced in the fence. Before M4, it was flagged only because no "mutation" lies within 500 characters of its name.
- **"a pan/zoom … re-emits …".**
  - The fit check is stubbed `false`, and the 2,000,000-vertex resident total leaves no headroom, so every candidate is skipped and `trackedTileCount` is 0.
  - The untiled look has completed, and the plan cleared failures, so the reading is settled-partial.
  - Under M4, `settled` is undefined, and the test fails at its only status assertion.
- **"the reopening case …".**
  - At CHECKPOINT 3, D's trim self-cancels it (no terminal, so no failure recorded). `trackedTileCount` is 0, the flag stands, and the third plan cleared failures, so the reading is settled-partial and the test fails there.
  - Its earlier checks assert `settled` undefined, which M4 keeps.
- **"M1: over-budget + no-headroom skip …".**
  - The plan while `sh_2` runs reads not-settled, and M4 does not change that, so `toHaveBeenCalledTimes(1)`, `settled` undefined, the text check and `toHaveBeenCalledTimes(2)` all hold.
  - `completeUntiledLook()` brings a `Completed` untiled terminal and no failure, so the reading is settled-partial, and the test fails at `toHaveBeenLastCalledWith`.
- **SR-C.**
  - 0:2 is dropped through `onTileDropped` with no failure. 0:0 self-cancels over budget, and 0:1 completes.
  - At 0:1's terminal, `trackedTileCount` is 0 under the flag, so the reading is settled-partial.
  - Under M4 the event has no `settled` value, so the text has no suffix and the test fails at the text assertion.
- **SR-C2.**
  - The case is the same, with no retry under the flag.
  - Its earlier assertions (the three queries, tracked 0, queued 0, scan idle) do not read the status, so it fails only at the text assertion.
- **Tests predicted to pass:**
  - test 2, which has no status assertion;
  - test 5, which runs within budget, so the flag is never set;
  - the seam test: its paused status is `stalled` with tracked > 0, so not settled; after the pan, only `candidate-fill-progress` is sent, and within budget with tiles tracked the status is silent;
  - the F7 test and the first-look test, which have no status assertion;
  - SR-A3: its over-budget event comes before any plan, so `hasPlanned` is false; then null, then PARTIAL within budget;
  - the stalled tests and "an over-budget batch emits …": no plan, or tracked > 0;
  - all within-budget tests, since M4 touches only the over-budget branch.

**3. Other sentences of the form that the amendment would make untrue**
- **Amendment 2 item 3's New**, "that commit is the fix's commit that each OBSERVED AT names". This is not so for test 6's line under ADV-2026-12-17-13 item 5. Fence item 3 says so in place, so read with the fence, the form is consistent.
- **§8 item 3, as Amendment 1 item 15 replaced it**, "Any of the six tests is removed or changed beyond §4.2". Test 6's two comment lines go beyond §4.2's row as written. The fence orders them, but §8 item 3 is not amended, because that lies outside ruling item 3's list. This is for the advisor: whether §8 item 3 reads them as within §4.2 under this amendment.
- **§5's "The gate repeats R2, R3, M1, the F-1 control and M3." and §9 Reviewer's "It repeats R2, R3, M1, the F-1 control and M3."** Once the fence records ruling item 4, these are incomplete rather than untrue.
- **Outside the form, for the advisor (a Documentation finding, not entered, because ruling item 5 allows no other line):**
  - Test 6's in-test comment at fc3368be no longer holds for the test as changed. It says that without F1 `settledState` would read settled-complete, and that with F1 `isFillComplete()` reads false.
  - Under the stubbed `false`, the flag stands, and `isFillComplete` returns false at its `manager.overBudget` check, whatever F1 does.
  - So test 6 no longer pins F1; test 2 does. The name's claim still holds, structurally, under the flag.
  - This follows from §4.2's change, not from this amendment. Item 3's last sentence of the ruling does not apply, because M4 exists.

**4. C-3, one line for the advisor (ruling item 7).** Every test that C-3's form adds or changes, its Amendment 1 draft included, has a mutation predicted to fail it:
- the seam test, 2c, R and the session test: M1;
- 2b: M2;
- N2: M1 and M3.

These are given in §4.4, §5 R2 and the draft's item 9. The draft's items 2 and 3 keep the session test's M1 failure at its no-over-budget assertion. Tests without one: none.

**5. Files read**
- **D:/wt/read-e1am3-1217 (main c9fe213e):**
  - the ruling `state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-13-e-1s-second-stop-the-forms-test-6-gets-a-mutation-observed-amendment-3-by-the-architect-then-a-third-start-once.md` (whole);
  - `state/consults/gates/2026-12-17-e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles-build-worker-report-second-start.md` (whole);
  - `governance/forms/frontends/E-1-FIX-A-PAN-AFTER-A-PAUSED-VIEW-ISSUES-THE-NEW-VIEWS-TILES-PREREGISTRATION.md` (whole);
  - `governance/forms/frontends/C-3-FIX-THE-BUDGET-CHECK-COUNTS-WHAT-A-BATCH-WOULD-ADD-PREREGISTRATION.md` (whole);
  - `state/drafts/2026-12-17-c3-fix-the-budget-check-counts-what-a-batch-would-add-amendment-1-architect.md` (whole);
  - `frontends/shell/src/residency/candidateArmSession.ts` (grep);
  - `frontends/shell/src/residency/candidateArmSession.test.ts` (test 6, by grep with context);
  - `scripts/plan/verify-mutation.mjs` (grep; `hasMutationMention`, `runVerifyMutation`, `parseArgs`, `main`).
- **D:/wt/e1fix (fc3368be):**
  - `frontends/shell/src/residency/candidateArmSession.ts` (`isFillComplete`, `currentSettledState`, `emitResidencyStatus`, `hasHeadroom`, the manager's residency wiring, `onTerminal` and `onTileDropped`, and `handleViewportChange` whole; greps);
  - `frontends/shell/src/residency/candidateArmSession.test.ts`:
    - the P4 describe's over-budget tests;
    - the stalled describe;
    - the reopening test's checkpoints;
    - the M1 untiled and cancelPendingViewportChange tests;
    - the F1 close-out describe and the moved test 5 whole;
    - the relinquished describe's first two tests;
    - the first-look E-1 test, `evictingContext` and the E-1 describe whole;
    - greps (test names, describes, `settled`, `fakeCanvas`);
  - `frontends/shell/src/residency/candidateArmSession.refusal.test.ts` (whole);
  - `frontends/shell/src/residency/residencyStatus.ts` (`fillActivity` and `settledState`, by grep with context).
- **Not opened:**
  - the canvas and manager files, and `limits.ts`;
  - the tool's log;
  - anything else.
- **No hash was computed.** The custodian may check the quoted line by script against the report at c9fe213e before the append.

REPORT PATH: state/drafts/2026-12-17-e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles-amendment-3-architect.md

No call was refused.
