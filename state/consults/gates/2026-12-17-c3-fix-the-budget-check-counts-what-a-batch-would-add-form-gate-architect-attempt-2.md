VERDICT: PASS WITH NOTES — main @ 0b1d7ee75bf80fec8041bffb2a9282926870c24c (detached). Amendment 1 (appended at 0b1d7ee7) meets every attempt-1 finding of both gates, and its 23 entries hold against the code by symbol. One Documentation finding: the Order line does not say where the second commit falls; must fix before the merge; words only. No Correctness or Evidence finding; attempt-1 findings met 8 of 8; tests without a mutation none; posture (a) changes nothing (b) changes nothing (c) changes nothing

I read everything at the checkout D:/wt/read-c3gate2-1217 and ran nothing. Every outcome below comes from reading the code. Nothing in this report is the human's words.

## Check 1: the attempt-1 findings

**My attempt 1 (8 findings): 8 met.**
- **E-1, the restore check and the order of the runs:** met by items 4, 5 and 6.
- **E-2, the mutation mentions, and the seam test's OBSERVED line left under M1:** met by items 8 and 9. Items 18 and 19 carry the size.
- **C-1, the untrue clause on what the trim cuts:** met by item 10, which is my item 4 word for word.
- **D-2, the list of strings:** met by item 14.
- **D-3, the label on §2.7:** met by item 15.
- **D-4, F6 pointing at a draft:** met by item 16.
- **D-5, the trimmed batch's `totalVertices`:** met by item 17.
- **E-4, the operator row's upper bound:** met by item 13.
- **My point 2 to the advisor (the §7 figure):** answered by items 18 and 19, with Text A under ADV-2026-12-17-08 item 2.

**The reviewer's attempt 1, as far as the architecture and the constitution go: all met.**
- E1 (the session test hits its own stop, the routing is undefined, the order of the assertions): items 1, 2 and 3.
- E2: item 4.
- E3: items 20 and 21.
- E4: items 5, 6 and 7.
- E5: item 13.
- C1's three pairs: items 10, 11 and 12. Item 10 takes my words for the trim sentence, as ADV-2026-12-17-03 item 5 orders.
- D1: item 8.
- D2: covered by item 9's paragraph, which names the tool at `<base>`.
- D3: item 23.
- D4: item 22, with its second point replaced by the architect's words under ADV-2026-12-17-08 item 3.

## Check 2: the entries

**Olds.** I searched the form at 0b1d7ee7 for each of the 23 Olds. Each occurs exactly once in the body above §10. Items 10 and 11 share one line of §2.5, and each still matches once.
- The checkout is at 0b1d7ee7, not 03808afb. I ran no git command, so I did not prove the body unchanged since 03808afb. The append-only rule and the custodian's line say it is.

**Each New against the code, by symbol: all hold.**
- **Item 1:** `tilesCoveringBbox(frame, level, bbox)` is in `tileGrid.ts` and returns `TileKey[]`. `TileViewportStreamManager` has the getters `gridFrame` (`TileGridFrame | null`) and `activeLevel`. The session handle carries `manager`. As prose it holds; in code it needs a non-null assertion on `gridFrame` and a key-to-string step.
- **Items 2 and 3:**
  - `DEFAULT_TILE_GRID_LEVEL` is "medium" and `TILE_GRID_DIMENSIONS.medium` is 16.
  - `deriveTileGridFrame`: `MIN_ANCHOR_SPAN.metre` is 1 and `PAD_FACTOR` is 2, which gives span 2 at origin (−0.5, −0.5) and a cell of 0.125.
  - `fitViewStateForBbox` at 400 × 300 with margin 0.1 gives 240 px/m, so the shown view is x −1/3 to 4/3 and y −0.125 to 1.125.
  - `coveringIndexRange` (half-open) gives columns 1 to 14 and rows 3 to 12, so 140 tiles. The row's box gives 4 to 11 on each axis, so 64 tiles.
  - The y edges fall exactly on cell boundaries, so a float result of 139 or 141 is possible. Item 3 already makes that a recorded deviation, with the stop past 160.
  - The wiring test's size is `{ w: 400, h: 300 }`.
- **Item 4:** after a correct restore, `git diff --exit-code HEAD -- frontends/shell/src/canvas/tileIngest.ts` at the first commit exits 0. M1 to M3 all live in `tileIngest.ts`.
- **Items 5 and 6:** they agree with each other and with the §5 R1 and R2 states.
- **Item 9:** `MUTATION_WINDOW` is 500 and `hasMutationMention` works as the paragraph says. The paragraph names the tool at `<base>`, which meets round 15(c).
- **Item 10:** `trimBatchToVertexBudget` breaks on `vertices + featureVertices > remainingVertices` and returns `ids.slice(0, count)`. A held row costs 0, so the prefix never breaks at one. §2.2's verdict is true exactly when the new rows exceed what remains, which is exactly when the prefix breaks at a new row.
- **Item 11:** this is §2.2's verdict taken after eviction, with `ownerOf` read after eviction (§2.3).
- **Item 12:** `addBatch` records a suppressor only inside its `knownIds.has(id)` branch, and only when `idOwner.get(id) !== tileKey`. When a held row is cut, `trimmed` is true, and `addBatch(tileKey, toAdmit, true)` leads to `markTileResidentEmpty(tileKey, true)`.
- **Item 13:** `MAX_RESIDENT_VERTICES` is 2,000,000.
- **Item 14:** `emitResidencyStatus`, `isFillComplete` and `currentSettledState` route settled-partial and settled-partial-failure to the over-budget sentence with its suffix only while `manager.overBudget` is true. Otherwise they go to the within-budget texts.
- **Item 15:** `handleViewportChange` calls `manager.setOverBudget(!fits, …)`.
- **Item 17:** `addBatch` adds `trimmed.totalVertices` as it is only when `duplicatesDropped === 0`. When a held row is kept, it recomputes the ring sum.
- **Items 20 and 21:** `batch(…)` defaults to 1 vertex per feature.
- **Item 22:** `WorkingCanvasHandle` declares `getResidentCounts`, `isTileResidentInCandidateSet`, `isTileCompleteInCandidateSet`, the three mark methods and `applyTileViewportContext`, and no `isTilePartial`. The handle's `applyTileViewportContext` passes `(k) => tileSet.isTilePartial(k)` to `anyPartialInView`. The read methods read `tileResidentRef.current`.
- **Item 23:** the product files are only `tileIngest.ts` and `tileResidentSet.ts`, with canvas-local imports. Nothing on the wire changes.

**Changes beyond the finding or ruling each entry answers: none.**
- Some entries do change a bound or the change itself: the stop from 64 to 160 (item 3), the ceilings to 129 and 414 (items 18 and 19), the operator row's upper bound (item 13), and the trim's `totalVertices` rule (item 17). Each is the finding's own fix under its ruling.
- ADR-028 (durable partiality; the cascade exception): met. No mark method is touched. Item 12 states the cut-held-row case as it is today, and the tile is partial.
- ADR-010 (rule 6, the ceiling): met. Under item 17, C4 stays structural.
- docs/01: met. Nothing blocks, and nothing is claimed beyond §1.

## Check 3: the rulings as entered

**ADV-2026-12-17-03.** Each item reads as the ruling gives it.
- Item 2 is entered as items 1, 2 and 3. Item 3's two spans are the reviewer's Option B New and the ruling's sentence on a count other than 140, joined as the item says.
- Item 3 is entered as items 4 to 7. The Order runs: the tree, R2, R1, the commit, then R3, M1 to M3, the whole shell and the repository's checks. The commits bullet follows the ruling.
- Item 4 is entered as items 8 and 9, without my first sentence.
- Item 5 is entered as items 10, 11 and 12.
- Item 6 is entered as item 13.
- Item 7 is entered as items 14 to 19.
- Item 8 is entered as items 20 to 23. Item 23's sentence covers the ruling's three parts.
- Item 9 is the amendment's first line: class 1, with class 4 for items 4, 5, 8 and 9.
- I compared each New marked verbatim with its source (my attempt-1 text, the reviewer's report, the draft's fence). Each is the same text with its quote marks removed.

**ADV-2026-12-17-08 item 2.**
- The arithmetic holds: 120 − 2 + 11 = 129, and 405 − 2 + 11 = 414. The four files sum to 70 + 15 + 129 + 200 = 414.
- The 11 lines are 5 RECORDED MUTATION lines and 6 OBSERVED AT lines (M1 ×4, M2, M3). These match item 9's paragraph and §4.4's predictions. The session file's 2 record lines sit inside its 200, and §2's places agree.
- The "−2" (that §7's 120 counted the replaced line as 2) cannot be checked from the form, which gives no breakdown. It is consistent with the pass-2 draft's estimate of about 5 seam lines. The ceiling stands either way.
- Text A follows item 18's last bullet and says what the ruling takes: ADV-2026-12-16-39 item 5's 405 is 414 by ADV-2026-12-17-08 item 2.
- The §7 line is re-declared before any code, under this ruling. That is not the Round 25 class-8 case, which is an overrun at the build.

**ADV-2026-12-17-08 item 3.**
- The second sub-bullet is true of `WorkingCanvasHandle` and `TileResidentSet`, by symbol (Check 2, item 22).
- It is the same text as the draft's point 2.
- The lead line says the words are the architect's, under that item, and why: the handle has no `isTilePartial`.

**ADV-2026-12-17-14 item 2.**
- The heading, the line of entry and the sources read as the ruling's three News.
- The path of ADV-2026-12-17-08 matches its filed name.
- I did not recompute the custodian's byte counts and sha256 values (17068 and 17889; affb5728…, ef44d801…). I can run no command, so the custodian or the reviewer should check them by script.

## Check 4: the form as amended

- **Sentences made untrue:** none.
  - §0.1's "405" bullet and the header's "item 5 in §2.7 and §7" remain an account of ADV-2026-12-16-39, and Text A reconciles them, as ADV-2026-12-17-08 item 2 rules.
  - §4.2's "stay as history, under a line saying the mark was removed" fits with item 8.
- **§5 predictions and invalidators:** none is made unmeetable, and none can be met after an outcome is seen. A count other than 140 is a recorded deviation, never an edit. The three new invalidators are stops.
  - One gap, a Documentation finding: the Order line does not place the second commit (the OBSERVED AT lines) relative to the repository's checks. Their exit-0 predictions therefore do not name the head that merges.
- **§8:** every item can still be enforced. Item 2's "comment lines" covers the M1 lines items 8 and 9 add.
- **F1 to F10, where an entry rests on them:**
  - F2 (item 12), F6 (items 15 and 16), F7 (items 1 and 2) and F8 (items 2 and 22) hold at 0b1d7ee7.
  - F6 and F7 are to be re-read after E-1's merge, as §5 already orders.
- **Mutations (ADV-2026-12-17-13 item 7):** every added or changed test has one, recomputed by hand.
  - Seam test, M1: fails at "not over budget".
  - 2b, M2: fails at `rowsAdmitted` (0 received).
  - 2c, M1: fails at `evictedTileKeys` ([`9:9`] received).
  - N2, M1: fails at `overBudget`. N2, M3: fails at `evictedTileKeys` ([`9:9`] received).
  - R, M1: fails at `overBudget`.
  - Session test, M1: no row is trimmed, but the ingest returns overBudget true, and the session's `if (outcome.overBudget)` sends `candidate-over-budget`. It fails at the third assertion.
  - The eleven existing tests are unchanged.
  - Tests without a mutation: none.

## Check 5: posture

Posture (a): changes nothing. docs/09's ground (sockets, grants, logging) is untouched; the diff is page-side arithmetic in two shell files.

Posture (b): changes nothing. No admission ticket and no origin code; ADR-019 (Proposed) and ADR-020 are not reached.

Posture (c): changes nothing. No app command, no `src-tauri` file and no file under `capabilities/` is declared.

## Findings

**D-A (Documentation; must fix before the merge; words only; not the human's wording; whether before code is the advisor's choice).**
- Evidence: Amendment 1, item 5, the Order line and the commits bullet, against §5's "From the repository root" predictions.
- The Order ends "then R3, M1 to M3, the whole shell and the repository's checks." The commits bullet adds the OBSERVED AT lines in a second commit, but nothing says whether the checks run before or after it. `verify-cites` and `verify-test-claims` read tracked text that the second commit changes.
- The form is append-only, so the fix is a further amendment. Its text, whole, follows; the custodian gives the date and the commit. The Old was found once in the form (in Amendment 1's item 5 New).

```text
### Amendment 2 (the architect's form gate, attempt 2)

Post-result amendment (class 1), written after the form gates' attempt 2, whose findings are that round's results. None of these words is the human's.

1. **Amendment 1, item 5, the Order line: the place of the second commit.** Old, verbatim, once:
```
```text
then R3, M1 to M3, the whole shell and the repository's checks.
```
```text
New, the architect's own:
```
```text
then R3, M1 to M3 and the whole shell; then the second commit (the next bullet); then the repository's checks, at the second commit.
```

Clause check, against `scripts/plan/verify-mutation.mjs` at 0b1d7ee7:
- The RECORDED MUTATION lines are in the first commit, inside `hasMutationMention`'s 500-character window, so `verify-mutation` passes at either commit.
- The OBSERVED AT lines are comments, so R3, M1 to M3 and the whole shell do not depend on them.
- Running the text checks at the second commit covers the text that merges.

No point needs a ruling beyond D-A's timing.

## Files read (all under D:/wt/read-c3gate2-1217)

- **Whole:**
  - `governance/forms/frontends/C-3-FIX-THE-BUDGET-CHECK-COUNTS-WHAT-A-BATCH-WOULD-ADD-PREREGISTRATION.md`
  - both attempt-1 reports under `state/consults/gates/`
  - ADV-2026-12-17-03, -08, -13 and -14 under `state/directives/`
  - `state/drafts/2026-12-17-c3-fix-the-budget-check-counts-what-a-batch-would-add-amendment-1-architect.md`
  - `state/consults/2026-12-17-c3-amendment-1-two-texts-and-known-limitations-item-90-reading-architect.md`
  - `frontends/shell/src/canvas/tileIngest.ts` and `tileResidentSet.ts`
- **In part:**
  - the E-1 Amendment 3 draft (item 4)
  - `tileIngest.test.ts` (the seam describe block)
  - `tileGrid.ts` (`deriveTileGridFrame`, `cellSizeForLevel`, `coveringIndexRange`, `tilesCoveringBbox`, `tileCoverForBbox`)
  - `tileGridConstants.ts` and `viewportBbox.ts` (`AuthoritativeBbox`)
  - `extent.ts` (`fitViewStateForBbox`)
  - `WorkingCanvas.tsx` (the handle interface, the handle's read methods, `anyPartialInView`'s call)
  - `WorkingCanvas.wiring.test.tsx` (mocks, size)
  - `tileViewportStreamManager.ts` (getters)
  - `candidateArmSession.ts` (`isFillComplete`, `currentSettledState`, `emitResidencyStatus`, `ingestAndMaybeEstablishFrame`'s tail, `setOverBudget(!fits`, `tileGridLevel`, `manager`)
  - `scripts/plan/verify-mutation.mjs` (`MUTATION_WINDOW`, `hasMutationMention`)
  - the E-1 fix form (OBSERVED AT lines, by search)
  - the pass-1 and pass-2 drafts of C-3's form (the "120" lines, by search)
  - `docs/PREREGISTRATION-TEMPLATE.md` (classes 1 to 5)
  - ADR-028 (headings, Amendment 4)
  - ADR-019 and ADR-020 (Status and Context heads)
- **Named but not read, and why:**
  - docs/01, ADR-010 past what ADR-028 restates, docs/08 and docs/09: no entry touches a principle, a frame, a measurement or a security surface. Attempt 1 read them for the unchanged design.
  - `governance/AUTONOMY.md` §21a to §21c: the amendment leaves the form's class as it is.
  - `release/v0.2`: not in this checkout, and nothing in the amendment bears on it.

REPORT PATH: state/consults/gates/2026-12-17-c3-fix-the-budget-check-counts-what-a-batch-would-add-form-gate-architect-attempt-2.md
No call was refused.
