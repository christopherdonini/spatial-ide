VERDICT: FAIL — main @ 0455abfe79e4b8c43a4f5e01ab6649383fbb81d2, form committed at 03808afb (C-3's fix). The design meets ADR-028 and C4 is structural. Three form sentences block: two Evidence, one Correctness. All three are words only, the exact words are below under §31, and there is no code finding; facts true 10 of 10; posture (a) changes nothing (b) changes nothing (c) changes nothing

Read only, at 0455abfe (the form's §10 is still empty there). Nothing was run, and every outcome below is by reading. Under proportional gates the verdict rests on E-1, E-2 and C-1. Each is a sentence of the form or of the comment the form prescribes, and none is the human's wording. Under §31 the worker applies my words with no re-gate, and the PR body lists them. The brief asks for amendment words to go to the advisor before any commit.

## Check 1: facts F1 to F10 (by symbol, at 0455abfe)
- **F1: true.** `ingestTileBatch` (`frontends/shell/src/canvas/tileIngest.ts`) computes `projected` from `batch.totalVertices`, passes `incomingVertices: batch.totalVertices` to the plan, and trims with `remaining = max(0, max − total)`.
- **F2: true, with one nuance.**
  - In `TileResidentSet` (`tileResidentSet.ts`), `knownIds` and `idOwner` are private.
  - `addBatch` drops held ids and records a suppressor unless the tile owns the id.
  - `addBatch` always calls `markTileResidentEmpty(tileKey, partial)`, which only ever sets `partial` true.
  - Nuance: when nothing is dropped, `addBatch` adds the batch's `totalVertices` field rather than recomputing the ring lengths. See D-5.
- **F3: true** (`planTileEviction`).
- **F4: true** (`evictTile`: protected keys return []; the cascade runs over owned ids' suppressors; a protected suppressor gets `markTilePartial`).
- **F5: true.** `trimBatchToVertexBudget` is a prefix loop. Its only callers are `tileIngest.ts` and `tileIngest.test.ts`.
- **F6: true by its symbols** (`candidateArmSession.ts`: `ingestAndMaybeEstablishFrame`, `emitResidencyStatus`, `handleViewportChange` with `fits`; `tileViewportStreamManager.ts`: the skip line in `onCameraChange`, `drainQueueIfRoom`; `markTileComplete` through the session's `onTerminal` callback). Its words "this draft's facts" point at a draft, not this form (D-4).
- **F7: true.** The untiled terminal calls `handleViewportChange(box)` when `!hasPlanned`. `extraProtectedKeys` is `FIRST_LOOK_PROTECTED_KEYS`. `anyPartialInView` (`WorkingCanvas.tsx`) never names `INITIAL_TILE_KEY`.
- **F8: true** (`WorkingCanvas.wiring.test.tsx`: deck's `Deck` faked; `./limits` mocked through `importOriginal`). Nuance: U-FL4 uses `loadBatchFixture` and RK-C uses `attributeBatchIpc`.
- **F9: true.** The seam test carries `{ fails: true }` (`tileIngest.test.ts`).
- **F10: true.** Its pieces: `tileGenerationUntrimmed`; the manager's `onTerminal` leading to `markTileComplete`; `hasHeadroom` (0.9 × `MAX_RESIDENT_VERTICES`); and the "sticky-partial exit" test in `candidateArmSession.test.ts` with `pushTileBatch` stubbed.

## Check 2: the constitution
- **ADR-028 Decision items 2 and 3, clarification 2 (durable partiality): met.**
  - `markTileResidentEmpty` never clears `partial`, and the piece edits no mark method (§8 item 3).
  - Under §2.2 and §2.3, a cut row not yet held makes the verdict true (verdict ⇔ the new rows exceed `remaining`).
  - When the verdict is true, the prefix must break at a row not yet held, so `trimmed` is true and `addBatch` marks the tile partial.
  - No tile stays unmarked while a row not yet held was cut. Held rows cut after the break are still drawn by their owner, and the tile is partial anyway.
- **Clarification 3 (the dedupe-owner cascade): met.**
  - From one state, the fix's evictions are a subset of today's: incoming is no larger, and each offered tile's net is no larger than its count, so the cumulative stop point is reached no later. Its cascade marks are therefore a subset too, and the cascade is kept as is.
  - Test 2c observes the case that leaves.
- **C4, the ceiling: structural, met.**
  - First check: at or under the cap, the batch goes whole, and `addBatch` admits only rows with no owner, which add at most `max − total`.
  - Otherwise the post-eviction recount and the trim's `isHeld` read owners after eviction. Cascade-evicted owners' rows count as new.
  - The trim admits at most `remaining`, and the grid-null path is the same trim.
  - The only other `addBatch` caller is the baseline arm (`WorkingCanvas.tsx`), which is unchanged. There is no admission path outside §2.3's arithmetic.
- **The net `tileVertices`, the filter and the recount, against `planTileEviction` and `evictTile`: met.**
  - `planTileEviction` is unchanged, and the net and filter are inputs.
  - A net-0 owner is never offered, so evicting it can no longer free nothing while making its rows new.
  - The recount covers any gap between the plan's model and the cascade.
- **ADR-010: met.** No coordinate crosses a boundary (rule 1). The rule 6 ceiling is kept. Partiality is still signalled (rule 5).
- **docs/01: met.** Each batch gains per-row map lookups and nothing blocks (derived rule 1). §2.5 states the trace's meaning (principle 8).
- **docs/08 against §6: met.** §6 makes no performance claim and none is needed.

## Check 3: the rulings, clause by clause
- **ADV-2026-12-16-43**
  - Item 1: met (§4.4's M1 drops the owner test from the count and from the verdict; §6 no longer says "once").
  - Item 2: met (C6 with two halves; test R does not call `markTileComplete`; "no one test drives both").
  - Item 3: the two corrections are read here. "Committed from the pass's fence": cannot say, because I did not compare the form with the pass-2 draft.
- **ADV-2026-12-16-39**
  - Item 2: the three conditions are met (§2.6, §8 item 5, §9, §5's stop on strings). The list of strings is incomplete (D-2, to the advisor).
  - Item 3, point 1: met (§2.4, the lead node named).
  - Item 3, point 2: met (§4.3's default; the alternative only with the failure quoted whole; a recorded departure; the reviewer judges it).
  - Item 3, point 3: met (§5's base commands).
  - Item 3, point 4: met (test R, as -43 item 2 bounds it).
  - Item 3, point 5: met (§2.2's filter, C3).
  - Item 3, point 6: met (§2.5's note-4 line on `overBudget` in the trace).
  - Item 4: met (7ccfab00 written in; `<E-1 merge>` by an appended line; no worker before it; facts read again).
  - Item 5: met (§2.7's order; §7's 405 with the stop at 450).
- **ADV-2026-12-16-35**
  - Item 2: met (§0.1).
  - Item 4: the header's eight places each hold their thing.
    - (1) §2.1 to §2.3: met.
    - (2) §2.4: met.
    - (3) §4.3: met.
    - (4) §2.5: met, but the comment holds one untrue clause (C-1).
    - (5) §4.2: met, the eleven named, none removed.
    - (6) §2.6: met, but incomplete (D-2).
    - (7) §2.7: met, with one mislabel (D-3).
    - (8) §2.8: met.
  - Item 5: met (§8 item 5 keeps `KNOWN-LIMITATIONS.md` out).
  - Item 6: met (§2.7).
- **ADV-2026-12-16-16:** item 2 met; item 4 met (§2.4); item 5 met (§2.5); item 7 met (§2.8).
- **ADV-2026-12-16-24**
  - Item 2 point 1: met (§4.3).
  - Item 2 point 5: met. The unit tests take 900 through `maxResidentVertices`. The session test's mocked cap of 7 is -39 item 3.2's default, and §4.3 says the shipped cap is not driven.
  - Item 5: met (§2.8).
- **ADV-2026-12-16-23:** item 4 met (§2.7); item 6 met (§2.6, no word changes).

## Check 4: §2.6, the strings
- **The three conditions of ADV-2026-12-16-39 item 2 hold.** The product files are `tileIngest.ts` and `tileResidentSet.ts` only. §8 items 3 and 5 enforce this.
- **No string can be shown at a moment where it is untrue and was not shown before.** Every moment the fix removes is one where only held rows were counted or cut. Every moment it adds (complete; within-budget) is reached only when no row not yet held was cut.
- **The list is not complete.** Two more strings of `residencyStatus.ts` change their moment of showing, both by reading through `emitResidencyStatus`.
  - `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT`:
    - It shows less often: today 2c's cascade-partial, with no flag at the ingest, settles to it, and after the fix that case does not arise.
    - It can also show where the over-budget sentence with `SETTLED_PARTIAL_SUFFIX` showed, when a covering tile is partial for another cause.
  - `SETTLED_PARTIAL_FAILURE_TEXT`: it can show where the over-budget sentence with its suffix showed, when a covering failure is recorded and the flag is no longer raised.
  - Each still shows only when what it says is so.
- **To the advisor**, in these words, with no string words proposed: "§2.6 lists four strings, as ADV-2026-12-16-39 item 2 counted. By reading, `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT` and `SETTLED_PARTIAL_FAILURE_TEXT` also change their moment of showing, each only to moments where it is true. Does the list take them, and does item 2's 'no question to the human' cover them?"

## Check 5: §2.4, §2.7 and §2.8
- **§2.4 (row 34): right.**
  - `ingestAndMaybeEstablishFrame` raises the flag whatever the cut rows' place, and the count does not change that.
  - "The first look's own rows are all distinct" holds within the first look. The share of rows that tiles already hold is carried by the third bullet.
  - The overhang case stays a prefix in feature order.
  - The account is fit for the advisor to grade `c3-row-34-the-partial-flag-does-not-know-place`.
- **§2.7: right on files, order and reason.**
  - The file sets are disjoint.
  - E-1's §5 base check covers `tileResidentSet.ts` and `WorkingCanvas.tsx`, so E-1 goes first.
  - One mislabel on the first-look route: the flag is cleared at the terminal by `handleViewportChange`'s `manager.setOverBudget(!fits, …)`, as E-1's form says in Amendment 1, item 6. E-1's re-plan only issues the tiles (D-3).
- **§2.8: bounded as a reading, and it asks nothing of the branch** (§8 item 6). The reading at 25ab5a28 cannot be checked from this checkout.

## Check 6: §4 to §8
- **The tests test the claims.**
  - C1 is tested by the seam test, 2c and R.
  - C2 by 2b and the M1 and M2 pair.
  - C3 by N2 and M3.
  - C4 by the "at or under the cap" assertion in each.
  - C5 by §4.3.
  - C6 by R together with the F10 test.
- **C6's split follows ADV-2026-12-16-43 item 2.**
- **Predictions, recomputed by hand.** Each matches §4.4 and §5:
  - M1 fails the seam test at `overBudget`, 2c at [`9:9`], N2 at `overBudget`, R at `overBudget`, and the session test; 2b passes.
  - M2 fails 2b at 0 rows.
  - M3 fails N2 at [`9:9`].
  - R2: N2 receives [`9:9`, `5:5`] (`9:9` is farther from (0,0)).
  - The base's session test: 8 > 7 with INITIAL protected leads to the event.
  - The eleven stay green.
- **§5 is complete except for E-1 and E-2.** Nothing is met after an outcome is seen.
- **R2's falsification:** right, but it needs the run order stated (E-3, folded into E-1).
- **The re-reading of F6 and F7 after E-1's merge:** present, in §5.
- **§7's ceiling:** 405 over four files is plausible. E-2's comment lines may push `tileIngest.test.ts` past 120, which would be class 8. That is for the advisor (point 2 below).
- **§8:** each item is enforceable by diff or reading.

## Check 7: posture
Posture (a) docs/09: changes nothing. No socket, grant or log surface is touched.
Posture (b) the data-plane consumer admission (ADR-019, ADR-020): changes nothing. The change is page-side arithmetic after decode.
Posture (c) the page's calls (the app's commands and the files under `capabilities/`): changes nothing. There is no new command or capability, and no `src-tauri` file is touched.

## Findings
Every Old below is byte-copied from the form, verbatim, and occurs once in it.

- **E-1 (Evidence; fix before code; words only).**
  - §4.4's restore check can never exit 0. The fix changes `tileIngest.ts` from `<base>`, so a correct restore still differs from it.
  - Neither §4.4 nor §5 orders the runs, yet the Falsification needs R2 before any commit.
- **E-2 (Evidence; fix before code; words only).**
  - §5 predicts that `verify-mutation` exits 0. The form places no mutation mention beside 2b, 2c, N2, R or the session test. By the reviewer's report on the seam build (`state/consults/gates/2026-12-16-c3-budget-check-on-a-batch-before-its-duplicates-are-dropped-build-reviewer.md`, §5), `verify-mutation.mjs` needs one near each new test's name.
  - §4.2 also writes M1 over the seam piece's RECORDED MUTATION. That leaves the old mutation's OBSERVED line standing under M1's text.
- **C-1 (Correctness, an untrue claim; fix before code; words only; not the human's wording).**
  - §2.5's prescribed comment says the trim "cuts only rows that would be admitted". The trim is a prefix, so held rows after the break are cut too.
  - This does no harm to the code, because the tile is marked partial and the cut held rows are drawn by their owner. The claim is still untrue.
- **D-2 (Documentation):** the §2.6 list (Check 4), to the advisor.
- **D-3 (Documentation; must fix before the merge):** §2.7's mislabel.
- **D-4 (Documentation; must fix before the merge):** F6's self-reference to a draft.
- **D-5 (Documentation; must fix before code):** §2.3 leaves the trimmed batch's `totalVertices` unstated.
  - Today it is the prefix sum.
  - Under the fix, the cost sum would differ from the ring sum whenever held rows are kept.
  - It is harmless only because `addBatch` recomputes when it drops them.
- **E-4 (Evidence; must fix before the operator row is committed, not before code; words only).**
  - §9's row reads "over half the render budget" with no upper bound.
  - A file of 10,000 rows or fewer with more than 2,000,000 vertices trims its own first look, and the over-budget sentence is then true. The row would fail for a cause that is not C-3.

**Amendment text, given whole, for §10.** The custodian gives the number at the append. The words go to the advisor first.

> **Amendment <n> (the architect's form gate, attempt 1).** Each item gives words that stand in place of the words it quotes from the section it names. No line above §10 changes.
> 1. §4.4's head, in place of "the restore checked by `git diff --exit-code <base> -- frontends/shell/src/canvas/tileIngest.ts`", reads: "applied after R1 and R2 have run and the fix and its tests are committed; each mutation is run on both test files of §7, and each restore is checked by `git diff --exit-code HEAD -- frontends/shell/src/canvas/tileIngest.ts` at that commit; the gate checks the same at the head it reads".
> 2. §5, in place of "- **Falsification.** If R2's seam test passes, the account in §2.1 is wrong. The work stops before any commit.", reads: "- **Falsification.** R1 and R2 run before any commit of the piece. If R2's seam test passes, the account in §2.1 is wrong. The work stops before any commit."
> 3. §4.2, in place of "its RECORDED MUTATION line is replaced by M1 below;", reads: "its RECORDED MUTATION and OBSERVED AT lines for the seam piece's mutation stay as history, and M1's lines are added as item 4 of this amendment says;". §4.4 gains, after its last line: "- **Recorded mutations.** The seam test, 2b, 2c, N2 and R (`tileIngest.test.ts`) and the session test (`candidateArmSession.realIngest.test.tsx`) each carry a comment ending on the line directly above the test's `it(`. It holds a RECORDED MUTATION line naming each mutation predicted to fail the test (the seam test, 2c, R and the session test: M1; 2b: M2; N2: M1 and M3). For each mutation it holds one OBSERVED AT line giving the 40-hex id of the commit the mutation was applied to and the first failing assertion's message as vitest printed it, then "Reverted after observing." The word MUTATION stands within 500 characters of the test's name, as `scripts/plan/verify-mutation.mjs` at `<base>` reads it."
> 4. §2.5's comment, in place of "The trim gives a held row no cost, so a trim cuts only rows that would be admitted, and `overBudget` is true only when such a row is cut.", reads: "The trim gives a held row no cost, so the prefix breaks only at a row this set does not hold that does not fit; the rows after it, held or not, are cut, and `overBudget` is true only when a row this set does not hold is cut."
> 5. §2.7, in place of "E-1's re-plan clears it at the terminal and issues the covering tiles.", reads: "At the terminal, `handleViewportChange`'s `manager.setOverBudget(!fits, …)` clears it, and E-1's re-plan then issues the covering tiles."
> 6. §0.4 F6, in place of "As listed in this draft's facts:", reads: "By symbol:".
> 7. §2.3, in place of "- The admitted vertices are at most `remainingVertices`, so the ceiling holds structurally (C4).", reads: "- The admitted vertices are at most `remainingVertices`, so the ceiling holds structurally (C4). The trimmed batch's `totalVertices` stays the sum of its kept rows' ring lengths, held rows included, not the prefix's cost."
> 8. §9, in place of "open a file of 10,000 rows or fewer whose vertices are over half the render budget.", reads: "open a file of 10,000 rows or fewer whose vertices are over half the render budget and at most the whole budget (`MAX_RESIDENT_VERTICES`, 2,000,000)."

**§31 clause check for item 4, against the code as the form specifies it:**
- "A held row no cost": §2.3's `isHeld` makes the row cost 0.
- "Breaks only at a row this set does not hold that does not fit": `trimBatchToVertexBudget` breaks when `vertices + featureVertices > remainingVertices`. A held row adds 0, and `vertices ≤ remainingVertices` holds throughout, so it never breaks at a held row.
- "The rows after it, held or not, are cut": the prefix loop.
- "`overBudget` true only when a row this set does not hold is cut": §2.2's verdict is true ⇔ the rows not held exceed `remaining` ⇔ the prefix breaks at such a row. The grid-null path is the same.
- What an operator can observe: nothing in the status line changes.

**To the advisor:**
1. D-2, in Check 4's words.
2. Whether §7's 120 for `tileIngest.test.ts` stands now that item 3 adds comment lines. As it stands an overrun is class 8; I do not choose.

## Files read (all under D:/wt/read-c3gate-1217)
- **Whole:**
  - `governance/forms/frontends/C-3-FIX-THE-BUDGET-CHECK-COUNTS-WHAT-A-BATCH-WOULD-ADD-PREREGISTRATION.md`
  - `frontends/shell/src/canvas/tileIngest.ts`, `tileResidentSet.ts`, `tileIngest.test.ts`
  - the rulings ADV-2026-12-16-43, -39, -35, -24, -23 and -16 under `state/directives/`
- **In part:**
  - `frontends/shell/src/residency/candidateArmSession.ts` (the session body)
  - `frontends/shell/src/streaming/tileViewportStreamManager.ts` (`onCameraChange`, `drainQueueIfRoom`, sink)
  - `frontends/shell/src/canvas/WorkingCanvas.tsx` (`protectionSetFor`, `anyPartialInView`, `pushTileBatch`, `applyTileViewportContext`, `withinAttributes`, the baseline `addBatch`)
  - `residencyStatus.ts` (the strings, `residencyStatusText`); `canvas/limits.ts`; `tileGrid.ts`; `tileGridConstants.ts`
  - `WorkingCanvas.wiring.test.tsx` (head and mocks); `candidateArmSession.refillKeepsView.test.ts` (mocks); `candidateArmSession.test.ts` (the F10 test); `limits.test.ts`
  - `scripts/plan/verify-mutation.mjs` (header)
  - `state/drafts/2026-12-16-c3-fix-the-budget-check-counts-what-a-batch-would-add-full-form-architect-draft.md`
  - E-1's fix form (§2.1 to §2.8, §5 to §9, Amendment 1)
  - `docs/adr/ADR-028` (Decision and clarifications)
  - `docs/adr/ADR-010-render-frames-origins-boundaries.md` (Context and Rules)
  - `docs/01_Principles.md` (principles and derived rules)
  - `docs/08_Testing.md` (budgets)
  - `docs/09_Security_and_Privacy.md` (Posture to Local listening sockets)
  - ADR-019 and ADR-020 (Status and Context heads)
  - `state/consults/2026-12-16-c3-budget-check-on-a-batch-before-its-duplicates-are-dropped-architect-reading.md` (§2 to §6)
  - `state/consults/gates/2026-12-16-c3-budget-check-on-a-batch-before-its-duplicates-are-dropped-build-reviewer.md` (§4 to §6)
- **Named but not read, and why:**
  - `governance/AUTONOMY.md` §21a to §21c and `docs/PREREGISTRATION-TEMPLATE.md`: the form's class was ruled by ADV-2026-12-16-35 item 4.
  - The seam form, the seam build worker's report and E-1's form gate reports: the reviewer's report and the code carried what I needed.
  - The pass-2 draft's P-1 and P-2: ADV-2026-12-16-43 states their outcome, and the form shows it.
  - ADR-028 past its clarifications: they are what the brief asks.
  - `release/v0.2` at 25ab5a28: it is not in this checkout.

REPORT PATH: state/consults/gates/2026-12-17-c3-fix-the-budget-check-counts-what-a-batch-would-add-form-gate-architect.md
No call was refused.
