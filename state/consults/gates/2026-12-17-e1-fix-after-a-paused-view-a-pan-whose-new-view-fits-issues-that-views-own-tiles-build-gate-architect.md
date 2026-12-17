E-1 ARCHITECT BUILD GATE AT bc795b70: PASS WITH NOTES; findings 2; three statements hold; posture changes nothing — cut/e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles @ bc795b70afef4eae089a8b88272694ee0434bf0b

**Verdict:** PASS WITH NOTES. Under §22 I found no Correctness finding and no Evidence finding. I found two Documentation findings. Neither blocks, and both must be fixed before the merge. No decision is missing, so there is no ADR skeleton.

## 1. §9's architect items, at K

- **ADR-010.**
  - Rule 1 holds. The re-plan takes the same `AuthoritativeBbox`. Tile keys stay inside the shell, and no coordinate crosses a boundary.
  - Rule 5 holds. Verbatim: "Staleness is signalled, never silently served." The clearing event removes a sentence the fix has made untrue. Case C stays as a declared, pre-existing gap.
  - Rule 6 holds. Heading, verbatim: "Capacity ceilings are declared, not discovered". No new constant is added. The second plan is bounded by `MAX_COVERING_TILES`, `MAX_IN_FLIGHT_TILE_STREAMS` and `MAX_QUEUED_TILES`.
  - Rule 7 holds. No async entry point is added. The re-plan's try/finally resets `suppressNestedSupersededEmit`, as the first plan's does.
- **ADR-018 §1** (the three instants) holds.
  - The re-plan's tiles go through the manager's existing mint, so the existing `cancel` reaches them through `relinquishFill`/`relinquishOutstanding`, and the next camera change's prune reaches them too.
  - The piece publishes no cancellation figure.
- **ADR-028** holds.
  - The fix restores Amendment 3's Consequence 1. Verbatim: "The exits are a real pan or zoom". It answers that amendment's Reopen 1. Verbatim: "Evidence of a stuck-partial state that a real pan or zoom cannot exit reopens this as a defect."
  - The fix serves Amendment 2(c). Verbatim: "silence and staleness never represent state", and "A stale completeness claim is cleared on the invalidating gesture."
  - Geometric protection is unchanged. `covering` is still `outcome.covering` from the first plan, and `viewportMembership` is unchanged.
  - The re-plan runs in the same call, so it reads within the same generation G (Amendment 4).
  - `isFillComplete` and `lastCoveringTruncated` are read off the first plan. Its cover equals the re-plan's: same bbox, frame and level. Its capacity also equals the re-plan's, because the drain moves tiles from the queue to slots one for one.
  - Case C is a stale over-budget sentence while the view is back within budget. It existed before this piece. It is declared in the product comment and in §2.2's line, and the open node carries it. This diff does not introduce it.
- **docs/01, principle 7 and the derived rule** hold. Verbatim: "All operations are cancellable, streaming, and progress-reporting." and "Never block the canvas." The re-plan is synchronous and bounded. It runs only on the call where the flag clears (`plannedUnderFlag && fits`), at most once.
  - Perf note, not a finding: on that call the cover is enumerated twice. The second pass is bounded by `MAX_COVERING_TILES`. The piece makes no docs/08 claim and owes none.
- **§8, item by item.** All ten hold.
  1. `evictingContext` runs the real `planTileEviction` on the call's own inputs and lowers the total by `share * evict.length`. The worker observed the F-1 control red.
  2. The mark is removed, and no `fails`, `skip` or `todo` is added.
  3. The four untouched tests of the six are not in the diff. Test 2, test 5, test 6 and SR-A3 change exactly as §4.2, §4.2b, Amendment 1 item 15 and Amendments 3 and 4 allow. Only test 5's name changes.
  4. Only `candidateArmSession.ts` and `residencyStatus.ts` change among product files. The skip line is untouched.
  5. No string's words change.
  6. No code that builds a shown line changes.
  7. In `residencyStatus.ts`, only the second "Declared gap" line changes.
  8. The re-plan runs once, inside the guard, only when `plannedUnderFlag && fits`, which means after `setOverBudget(false)`. The event is sent once, inside the block, and only when `manager.trackedTileCount > 0`. No event kind is added.
  9. Nothing of C-3 or of the S3 nodes is in the diff beyond §2.2's line and the §2.1 (d) comment that §2.1 orders. Nothing goes into `release/v0.2`.
  10. No claim goes beyond §1. All three reports call `verify-mutation` a name check, not an observation of a mutation.

## 2. The three statements of "Both build gates", against diff.txt

1. **No word of a status string changed.** Holds. No constant, and no line outside the block comment, is in the diff of `residencyStatus.ts`.
2. **No code that builds a shown line changed.** Holds. `residencyStatusText`, the string constants and `App.tsx` are not in the diff. `candidateArmSession.ts` changes only when an existing event is sent.
3. **Every changed line of `residencyStatus.ts` is a comment line, and the only one is the second "Declared gap" line of `residencyStatusText`'s block comment.** Holds.
   - The diff has one removed line and one added line, both ` * ` lines.
   - At K the changed line is line 358, inside the block that opens at line 346 and closes at line 411.
   - By reading, both lines match §2.2's two fences. The reviewer recomputes the hashes.

- **§5's stop of item 6** does not apply. I found no string shown at a moment where it is untrue and was not shown there before. After the fix, the case-A moment shows nothing, and every later settle sentence is gated as before.
- **The code and §2.2's line agree.**
  - The block sends `candidate-fill-progress` only when tiles are tracked. The relinquish clear and the first-look-failure clear send it for any planned outcome.
  - In case C (`trackedTileCount === 0` and `untiledStreamHandle !== null`), `currentSettledState` reads not-settled. `emitResidencyStatus` is then silent within budget. `standingWithinBudgetComplete` is false there, because the over-budget branch reset it.
  - So S-C2's old account holds only for case C, as §9 says.

## 3. §2 at the code

- **F1 is not in the diff.** `const covering = outcome.covering;` is unchanged context, as Amendment 4 item 2's list of what stays requires.
- **Declared and present:**
  - §2.1 (a): `plannedUnderFlag`, read immediately before the guarded plan.
  - §2.1 (b): the block, after `setOverBudget` and before `emitResidencyStatus()`.
  - §2.1 (c): nothing else repeats.
  - §2.1 (d): the comment, with every element it orders.
  - §2.1 (e): the event.
  - §2.2: the comment line.
  - §4.1 to §4.3b: the test changes.
  - §4.2b: SR-A3's line, the same words as the form's.
  - The two comment lines that Amendment 1 item 15 allows.
  - The M1 to M5 records, the F-1 control record, and Amendment 4's paragraph.
- **Nothing undeclared.**
  - `evictingContext` sits at file scope. This is a test helper with no export. The first-look test sits in the describe §4.3b names, so the helper cannot live inside the E-1 block.
  - Test 5's describe has its own `beforeEach`. Its own describe requires one.
- **Size at K:** 2 + 308 + 23 + 2 = 335 lines over 4 files, within 362 and under 400.
  - `candidateArmSession.test.ts` is 308 against its limit of 300. That is a class 8 overrun, and §7 is not edited.
  - The class 8 record carries 303, not K's figure (finding D1).

## 4. The recorded mutations

- **Seam test:** M1, the F-1 control and M3. **F7 test:** M1 and the F-1 control. **First-look test:** M1 and the F-1 control. **Test 5:** M2.
  - Each word of each record matches §4.5 and Amendment 1 items 1 and 2.
  - Each OBSERVED AT line names 9102b7f36439416f2eea5cc0977f126042195bfc, the fix's commit under Amendment 2 item 3.
  - Each message is the predicted one.
  - M2's line also names the six SR-A failures. §4.5 records those by name, and it is not a stop.
- **M4 (test 6) and M5 (test 2).** Each is worded byte for byte as Amendment 3 item 3 and Amendment 4 item 2 give it, as far as I can check by reading.
  - Each OBSERVED AT line names fc3368beb388f2c33d2ffc8f4fad854f60a03642.
  - Each gives the named test's first failure line as the third report records it. M4: `AssertionError: expected "vi.fn()" to be called with arguments: [ { …(4) } ]`. M5: `AssertionError: expected [] to include '0:0'`.
  - This satisfies ADV-2026-12-17-19 item 2.
- **Test 6's new paragraph** is Amendment 4 item 1's nine lines unchanged. The one difference is that `<pin>` is filled with test 2's full name in double quotes. Test 2 is the test M5 failed at its `toContain(tileA)`, and test 6 passed. Nothing else changes, as ADV-2026-12-17-19 item 4 requires.
- **The paragraph's claims hold at the code.** `isFillComplete` returns early on `manager.overBudget`. The over-budget branch sends `settled: "partial"` for `"settled-partial"`.
- **R rows:** R1 and R2 failed exactly the predicted sets (5 and 4). R2 keeps the base in its own record (Amendment 1 item 21).

## 5. Other differences

None that the reports record bears on the piece. Under M2, six SR-A tests also failed; they are existing pins of the branch M2 deletes. R1 printed three unhandled rejections; R1 is not the head run, and they came from the old test text meeting the fix's new issuance. The whole shell had two expected-fail tests; none is added by this diff. M4 and M5 had none.

## 6. The worker's departures

All are within the form, its amendments and the rulings, except one misstatement (D2).
- `evictingContext` at file scope: within §4.1's rule.
- The first commit carried `@@` placeholders in the mutation comments. The brief ordered this, and it is comment-only: no run is affected. Amendment 2 item 3's words exclude those comments from the fix's commit; this is a note.
- R2's log carries `date`'s rc line. The failure count shows the exit was non-zero, and the gate repeats R2.
- The trailer order is Co-Authored-By, then Signed-off-by. Within.
- F1 to F14 were confirmed only in broad terms. R1, R2 and M1 to M5 went exactly as predicted. I read F1's order at K, and F2's prune and candidate loop at K, and both match. A note.
- The first report's figure for the head was wrong. The custodian corrected it beside the report.
- The third report says it inserted "3" comment lines each in test 2 and test 6. It inserted 2 each (D2).
- R3 and the whole-shell run were made at fc3368be. Only tsc and the step-13 checks ran at K. K differs from fc3368be by comment lines in one test file. The head evidence is the reviewer's R3 at K and the shell CI job; the PR body cites those.

## 7. Operator

§9, read with Amendment 1 item 18, places the walkthrough row outside this build's diff. It is the custodian's commit, outside the four files. The row's result log is filled after the build, at the next sitting. The words set no order between the row's commit and the merge. Its absence from diff.txt is as declared.

## 8. Posture

- **(a) docs/09, read whole:** changes nothing. The diff adds no network access, grant, socket, credential or telemetry. The predicate path is unchanged: the re-plan passes the same `currentFilter`.
- **(b) Data-plane admission (ADR-019, ADR-020):** changes nothing. The diff does not touch attach, token or origin. The re-plan's streams open through the existing attach.
- **(c) What the page may call:** changes nothing. No new command is called. The existing `viewport_query` is called more often on the flag-clear call, within the declared bounds. Nothing under `capabilities/` or `src-tauri` changes.
- **(d) Integration binary:** changes nothing. All four files are page code under `frontends/shell/src/residency`.

## Findings

**D1.** Documentation, does not block, must fix before the merge.
- **Where:** the class 8 record of §7's size for `frontends/shell/src/residency/candidateArmSession.test.ts`.
- **What goes wrong:** the record carries 303 (fc3368be). K's figure is 233 + 75 = 308, and the four files total 335. ADV-2026-12-17-13 item 6 orders the record to give the final figure after the comment lines.
- **Old:** none at K.
- **New**, a row appended by the custodian and carried in the PR body: "Class 8 (budget overrun, §7 not edited): at bc795b70afef4eae089a8b88272694ee0434bf0b, by `git diff --numstat 9c918fcaeb76930d555980e45f62a2d43e191f26 bc795b70afef4eae089a8b88272694ee0434bf0b`, `frontends/shell/src/residency/candidateArmSession.test.ts` is 233 added and 75 removed, 308 against §7's 300; the four files are 335, within 362 and under 400."

**D2.** Documentation, does not block, must fix before the merge.
- **Where:** the third start's report, step 4.
- **What goes wrong:** it says the commit inserted three comment lines in each test. The report's own hunk headers (+6,8 at each test) and diff.txt show two inserted lines above each `it(`.
- **Old**, verbatim: "with 3 inserted comment lines in test 2, 3 in test 6"
- **New**, an appended custodian line: "Step 4's count does not hold: bc795b70afef4eae089a8b88272694ee0434bf0b inserts 2 comment lines above test 2's `it(` and 2 above test 6's (this report's own hunk headers)."

Neither finding is the human's wording, so no wording-block step applies.

## Files read

- **From the given folder:** form.md, diff.txt, numstat.txt, commits.txt, ruling-16-23.md, ruling-17-13.md, ruling-17-16.md, ruling-17-19.md, worker-report.md, worker-report-second-start.md, worker-report-third-start.md.
- **In the checkout at K:**
  - `candidateArmSession.ts`: `isFillComplete`, `currentSettledState`, `emitResidencyStatus`, `handleViewportChange` whole, and the end of `relinquishFill`.
  - `residencyStatus.ts`: the event type, `nextResidencyStatus`, and the block comment's head, gap lines and close.
  - `tileViewportStreamManager.ts`: `onCameraChange`, from its start through the capacity cut.
  - ADR-010 rules 1 to 7, ADR-018's Decision, and ADR-028's Decision, Amendments 1 to 4 and its notes.
  - The headings of ADR-019 and ADR-020.
  - docs/09 whole, and a search of docs/01.
- **Not read:** ruling-16-30, -16-31, -16-33, -16-38, -16-42, -17-02 and -17-11. I relied on their entries as the form carries them.
- **Paths needed and not given:** none.

## Departures from this brief

- The first line also names the branch and commit, as round 25 item 2 requires.
- I used Glob and Grep inside the checkout only.

state/consults/gates/2026-12-17-e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles-build-gate-architect.md

No call was refused.
