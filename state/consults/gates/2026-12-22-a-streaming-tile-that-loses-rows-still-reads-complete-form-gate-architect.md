VERDICT: PASS WITH NOTES — the form for leads B and C before its commit, architect: ruling items entered 7 of 10; facts hold 9 of 9; ADR-028 changed and said; docs/01 7 and 8 kept; the clearing rule sound; other ways to a false complete 0; the note's substance not (true, not complete); the sentence for a let-go row true; tests decidable 10 of 10; mutations fail their rows 6 of 6; red set holds; 34 orders right; three rules said; corrections proposed 15; posture (a) changes nothing (b) changes nothing (c) changes nothing

Read at main @ fe42488c98f6ee9a0a6384fd64d20121fe93189b (detached checkout). The form is not yet committed. I read the copy at D:/wt-data/bc-fgate-1222/a/form-bc.md; I ran nothing, so its sha256 is the brief's, not checked by me. Everything below is by reading. No test was run, and every test outcome is a prediction.

No finding blocks. The fifteen corrections should go in before the form's commit.

## 1. ADV-2026-12-22-11 entered (paraphrases)

- **Item 2, choice 4:** entered (§2.1, §2.2).
- **Item 3, the note:** entered in part. §2.6 and §9 say it waits for the advisor's ruling. The form never says that the merge waits for the note.
- **Item 4, reopen condition 2 in the note:** entered otherwise. §2.6's second bullet says it, but the note's own three parts do not. The ruling orders the note to say it.
- **Item 5, the leftover of point 4:** entered (§2.5, fourth bullet; choice 6 is absent).
- **Item 6, no new string:** entered in part. "No string's words change" is in §2.4. The ordered clause-by-clause signing by the reviewer's build gate is not in §9.
- **Item 7, choice 5 later:** entered as left undone (§2.5, last bullet). The proposed node is the custodian's.
- **Item 8, 34 orders and one piece:** entered (S8, §7).
- **Item 9, nothing of the release branch:** entered (§0.3, §1, §8 item 9).
- **Item 10, the operator's line:** entered (§9).
- **Item 11, no KNOWN-LIMITATIONS item:** entered (§2.10, §8 item 1).
- **Item 12, each gate says posture** (outside the ten asked for): §9 gives it to the reviewer only.

Beyond the three named places, I found by eye nothing in the form that the draft's item 3 did not say. A byte claim needs a script.

## 2. Facts of §0.4

- **F1:** holds.
- **F2:** holds. `evictTile` also returns `[]` for a key it does not track.
- **F3:** holds. A search of `frontends/shell/src` finds one call, in `onTileSuperseded`.
- **F4:** holds. A second `onCameraChange` runs after `applyTileViewportContext` when the first plan ran under the over-budget flag and now fits. It uses the same box, so it prunes nothing more.
- **F5:** holds.
- **F6:** holds. With no grid it returns `true` early.
- **F7:** holds. The latch is the only product caller; the other hits are comments.
- **F8:** holds (`decodeBatch.ts`; `addBatch` also copies the field when it trims).
- **F9:** holds, with two exceptions the fact does not state. A plan under the over-budget flag without headroom skips new tiles, and the queue's bound drops the farthest.

## 3. The design

**ADR-028**
- **Decision items 2 and 3:** kept.
- **Clarification 2 (partiality durable and re-requestable):** kept. Today's clean end broke it for a lost row.
- **Clarification 3 (the kept exception):** kept, and extended to a supersede; said in §2.6.
- **Amendment 2(c) (honest completeness):** restored for these cases.
- **Amendment 2, reopen condition 2:** fired and answered; said in §2.6, but not in the note.
- **Amendment 3 (geometric protection):** kept. On a supersede the protection is the last plan's view. §2.5 names what that leaves.
- **Amendment 3, consequence 5:** kept; the change is declared.
- **Note of 2026-09-09:** unchanged.
- **Note of 2026-09-13 (the latch counts partial tiles):** changed and said.
- **Amendment 4 (generation scope):** unchanged. A whole clear drops both new fields.

**docs/01, ADR-006, ADR-010**
- **docs/01 principle 7:** kept. No new wait, and at most one ask per tile per camera change.
- **docs/01 principle 8:** kept, and better served.
- **ADR-006:** class 1, derived state. **ADR-010 rule 5:** kept.

**"Partial for completeness and asking, not for the latch": sound at every reader**
- `isFillComplete`'s loop over the covering tiles reads completeness. A lost tile must read false here, and does.
- The manager's planning accessor reads completeness, so the tile is asked for.
- The latch in `applyTileViewportContext` reads `isTileCutShort`. Its result sets the manager's flag, which reaches `isFillComplete`, `emitResidencyStatus`, the drain gate and the plan's skip. A lost row alone no longer holds the queue. That is right, because its remedy is an ask and not a zoom.
- `isTileResidentInCandidateSet` reads presence only and is unaffected.
- After the change `isTilePartial`'s product caller is `isTileComplete`, in the same class. That satisfies the caller rule.

**`clearTile` keeping a protected suppressor**
- **(a) A tile no later step lets go: no.** The next plan replaces the protection. The tile is then an ordinary candidate for distance eviction, and it is asked for again when covered.
- **(b) Rows past the budget: no.** Nothing is added, and ingest still enforces the cap.
- **(c) The named tile left behind: no.** It is excepted, deleted first, and its own suppressor records go in the cascade's first step. When one prune cancels several tiles, each is named in turn.

**The clearing rule: no order found that clears a loss while the row is missing**
- **Loss after the later stream's first batch:** `lostUnder` equals `stream`, so it stays. This may cost one extra ask.
- **Loss before that first batch, or during its ingest:** eviction runs before `addBatch` sets `stream`, so the clean end clears it. The same stream re-sends the row, and it is kept because its owner is gone.
- **Two losses:** the later overwrites the earlier and stays.
- **Suppressor let go and loaded again:** the entry goes with both fields. The tile is absent, so not complete, until a stream delivers it whole.
- **A stream that ends with no batch:** goes to `markTileResidentEmpty`, which clears nothing. The tile stays incomplete.
- **A generation change:** clears the whole set.
- **A later stream that fails, is stopped, or is cancelled for the budget:** never reaches `markTileComplete`.

## 4. C1

It is the right general claim. I found no other way to a false complete with a delivered row missing, left or made by this piece. I worked through trims, refused mints, the user's stop, the look as owner, batches that are all duplicates, nested drains and late batches.

- The status line's known gap during a drag is recorded in `residencyStatus.ts` and is not of this kind.
- "Not covered" should also name the user's stop, a refused mint, more than one move, and a plan over budget without headroom. That last case cannot occur in the harness: at most 16 vertices are resident, and the headroom line is 0.9 of 19, which is 17.1.
- C3 is therefore true "in the harness of §3". Outside it, a view still over budget without headroom does not ask.

## 5. The note for ADR-028

§2.6's substance is true and no wider than the change, but not complete. It lacks four things:
- the fired reopen condition, with this piece as the answer (this belongs first, as the trigger);
- the protection now applied on a supersede;
- when a loss is cleared;
- the leftover.

Proposed words, for the advisor's ruling:

```
## Appended note, 2026-12-22 (the advisor's ruling under the delegation of 2026-11-13): a row lost with its owner keeps a tile incomplete, and is not counted as the render budget

*Appended under the advisor's ruling, by the delegation of 2026-11-13. ADR-028 is accepted and immutable; this is an appended note, and nothing above it is edited.*

**Trigger.** Amendment 2's reopen condition (2) is met. The probe of 2026-12-22 (`state/consults/2026-12-22-two-leads-beside-row-34-a-false-complete-sentence-probe-tester-report.md`, cases B1g and C1) showed the complete sentence over a view with a delivered row missing. It ran the real session and resident set in one process, with the kernel's boundary replaced and the vertex cap lowered; it is not a run of the app. There are two causes. The clean end of a tile's stream cleared the partial mark that the loss of a shared row had set. And a camera change that cancelled one tile let go whole a tile in view that had given up a row to it. The piece `a-streaming-tile-that-loses-rows-still-reads-complete` is the answer to both.

**Completeness.** A tile that gave up a row as a duplicate, and then lost it when the row's owner was let go, is incomplete until a later stream of that tile ends cleanly with no such loss since its own first batch. It is asked for again as any incomplete tile is.

**Protection.** The kept exception (clarification 3; Amendment 3) now holds when a tile is superseded, as it does when one is evicted: a suppressor that the last plan protects is kept with its loss recorded, and is not let go. The superseded tile itself always goes.

**The latch.** The note of 2026-09-13 says that the over-budget latch counts partial tiles. From this note on it counts, among the resident tiles the round's membership covers, those trimmed at the budget or stopped by the session before their end. A tile whose only shortfall is a lost row is partial for completeness and for asking again, and is not counted.

**What is left.** On a supersede the protection is the last plan's view. A tile in the new view and outside the last one, which shares a row with the superseded tile, is let go whole and is a candidate in the same plan. A tile whose stream failed after it delivered is not answered here.

**Consequences.** Such a view reads as filled with some areas not loaded, and no longer as complete, nor as over budget for that reason alone. ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5.

**Reopen.** The complete sentence over a view in which a covering tile has lost a row, or the over-budget sentence raised by a lost row alone, reopens this as a defect.
```

## 6. What the user is told

The sentence, from `residencyStatus.ts`: "Filling has finished for this view — some areas were not loaded; pan or zoom to load them." The words are the human's, and I propose no change. For a row that was loaded and then let go:

- **"Filling has finished for this view":** true. It is sent only when nothing is tracked, no plan is pending and no look runs.
- **"some areas were not loaded":** true at what an operator can observe. The feature is not on the map, and the tile in view never kept its own copy. The past tense is loose for a row once drawn from the neighbour's copy. The advisor has ruled yes, and it does not block.
- **"pan or zoom to load them":** true. The next plan asks for the tile. If the view is then over budget, the over-budget sentence stands in its place.

Where the shown sentence changes:
- **Complete becomes "not loaded"** (S1, S2, S3, S5): the new one is true.
- **Over budget becomes "not loaded", or no settled sentence while filling,** when a lost row was the only cause: the new one is true.
- **Over budget stays** where a covering tile was also trimmed or stopped: true.

## 7. Tests and mutations

- **Decidable:** all ten (U1, U2, S1 to S8). The vertex arithmetic at cap 19 holds in each.
- **R1's red set holds.** U1, U2, S1, S2, S3, S5, S6, S7 and S8 fail on the base; S4 passes.
- **34 is right.** With 0, 1 or 2 of A's events before the move, the orders are 4, 10 and 20.
- **S8's end holds.**
  - The look's row meets both views, so the look is protected throughout.
  - If a batch is trimmed while A and T are both in view, 16 vertices are resident, below 17.1, so the plan at the move still asks for T.
  - One more small camera change clears the flag. That is within the limit of two.
- **S8's per-event check does not see every row.** Row 1 lies across both tiles and is left out. The final assertion does see it.
- **Mutations:** each fails every test its row names. Some rows are short or misplace the failure:
  - **M1** also fails S5, S6 and S7.
  - **M2** also fails S6.
  - **M3** fails S6 at the shown sentence and not at the over-budget assertion, because the flag set at the plan stands until the next camera change. It also fails S3 and S5 there. Only S7 fails where the row says.
  - **M5** also fails S3, S5, S6 and S7, because A stays and T never loses the row.
  - **M4 and M6** are right as written.

## 8. The pieces after it

- **Lead A:** easier. A failed stream can use the same kind of kept fact, cleared by a later clean stream.
- **Row 34, choice 1:** nothing harder or wrong. The latch's input is narrower.
- **The covering fix's shell half:** nothing harder or wrong. No string and no count is touched.

## 9. The three rules of 2026-12-17

- **Records and count beside the button:** said, and kept.
- **Scrolling:** said, and kept.
- **Opening a tool never moves the map:** said, and kept.

By eye, all three quotes match the human's message of 2026-12-17, item 5.

## 10. Posture

(a) What docs/09 covers: changes nothing.
(b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
(c) What the page may call, its commands and the files under `capabilities/`: changes nothing.

## Findings (none blocks)

| # | Class | Finding | Corrections |
|---|---|---|---|
| 1 | Documentation | The merge's wait for the note is missing | K1 |
| 2 | Architecture | The note's substance is incomplete | K2, K3, K4 |
| 3 | Documentation | The reviewer's signing of the sentence is missing; the architect's posture lines are missing | K5, K6 |
| 4 | Evidence | M3's place of failure is wrong for S6; the rows for M1, M2, M3 and M5 are short. Not blocking: every named test does fail | K7, K8, K9, K10 |
| 5 | Evidence | S8's per-event check leaves out row 1. Not blocking: the final assertion covers it | K11 |
| 6 | Documentation | C1 and C3 do not name their limits outside the harness | K12, K13 |
| 7 | Documentation | Doc comments in `WorkingCanvas.tsx` go stale: `anyPartialInView`'s speaks of `isTilePartial`, and the interface comment of `markTileComplete` does not say it can decline | K14 |
| 8 | Documentation | §2.5's last bullet covers only a losing stream that ends after the plan. A tile already complete that loses a row to another tile's batch also waits | K15 |

§0.1 also does not list ADV-2026-12-22-11, though the form rests on it. I leave that to the custodian's script, since the form may cite the ruling only once it is filed.

No byte of the human's or the advisor's was found different.

## Corrections (whole lines; each OLD occurs once in the form)

**K1** OLD
```
- **ADR-028's appended note** (§2.6) waits for the advisor's ruling.
```
NEW
```
- **ADR-028's appended note** (§2.6) waits for the advisor's ruling on its words, and the merge waits for the note. The ADR's file is not one of §7's five files.
```

**K2** OLD
```
  - **Context:** the latch read every partial tile. A row lost with its owner marked a tile partial and told the user it was the render budget.
```
NEW
```
  - **Trigger:** Amendment 2's reopen condition 2 is met by the probe's evidence, and this piece is the answer to it.
  - **Context:** the latch read every partial tile. A row lost with its owner marked a tile partial and told the user it was the render budget.
```

**K3** OLD
```
  - **Decision:** the latch counts a covering tile that was trimmed or stopped before its end. A tile that lost a row it had given up is partial for completeness and for re-asking, and does not count in the latch.
```
NEW
```
  - **Decision:** the latch counts a covering tile that was trimmed or stopped before its end. A tile that lost a row it had given up is partial for completeness and for re-asking, and does not count in the latch. It stays so until a later stream of it ends cleanly with no such loss since its first batch. A supersede keeps a suppressor that the last plan protects, with its loss recorded; the superseded tile always goes.
```

**K4** OLD
```
  - **Consequences:** the view reads as filled with some areas not loaded. Amendment 3's rule and its kept exception are unchanged. Any later comparison of arms across this commit declares the change, by Amendment 3's consequence 5.
```
NEW
```
  - **Consequences:** the view reads as filled with some areas not loaded. Amendment 3's rule and its kept exception are unchanged, and now hold on a supersede for what the last plan protects. What is left there is §2.5's fourth bullet, and the note names it. Any later comparison of arms across this commit declares the change, by Amendment 3's consequence 5.
```

**K5** OLD
```
- **Reviewer, form and build:** the full diff and each test; the repeats of §5; the four posture lines; the three rules.
```
NEW
```
- **Reviewer, form and build:** the full diff and each test; the repeats of §5; the four posture lines; the three rules. The build gate also signs the "not loaded" sentence, clause by clause, for a row that was loaded and then let go.
```

**K6** OLD
```
- **Architect, form and build:** docs/01 principles 7 and 8, ADR-006, ADR-010 rule 5, ADR-028 with §2.6, and §8 item by item.
```
NEW
```
- **Architect, form and build:** docs/01 principles 7 and 8, ADR-006, ADR-010 rule 5, ADR-028 with §2.6, the posture lines of §2.9, and §8 item by item.
```

**K7** OLD
```
| M1 | `evictTile` calls `markTilePartial` on the protected suppressor and records no loss | U1, U2, S1, S2, S3, S8 |
```
NEW
```
| M1 | `evictTile` calls `markTilePartial` on the protected suppressor and records no loss | U1, U2, S1, S2, S3, S5, S6, S7, S8 |
```

**K8** OLD
```
| M2 | `clearTile` calls `evictTile(tileKey)` with no protection | S3, S5, S7, S8 |
```
NEW
```
| M2 | `clearTile` calls `evictTile(tileKey)` with no protection | S3, S5, S6, S7, S8 |
```

**K9** OLD
```
| M3 | the latch reads `isTilePartial` in place of `isTileCutShort` | S6, S7, each at its no-over-budget assertion |
```
NEW
```
| M3 | the latch reads `isTilePartial` in place of `isTileCutShort` | S7, at its no-over-budget assertion; S3, S5 and S6, each at the shown sentence |
```

**K10** OLD
```
| M5 | `clearTile` does not except the named tile from the protection | S4, at "A is not resident" |
```
NEW
```
| M5 | `clearTile` does not except the named tile from the protection | S4, at "A is not resident"; S3, S5, S6, S7 |
```

**K11** OLD
```
  - After every event: if the status line shows the complete sentence, every row of every covering tile is resident. Rows of A: 2, 5. Rows of T: 2, 3, 4.
```
NEW
```
  - After every event: if the status line shows the complete sentence, every row of every covering tile is resident. Rows of A: 1, 2, 5. Rows of T: 1, 2, 3, 4. Row 1, the look's, lies across both.
```

**K12** OLD
```
   - *Not covered:* more than two sharing tiles in the walk; a stream that fails (lead A); the look streaming beside tiles; a filter; the drain's drop; the engine's real order; the shipped cap.
```
NEW
```
   - *Not covered:* more than two sharing tiles or more than one move in the walk; a stream that fails (lead A); the user's stop; a refused mint; the look streaming beside tiles; a filter; the drain's drop; a plan over budget without headroom; the engine's real order; the shipped cap.
```

**K13** OLD
```
3. **C3, recovery.** Such a tile is asked for again at the next camera change that covers it. If its rows fit, it reads complete with the rows resident. *Falsified by* S6.
```
NEW
```
3. **C3, recovery.** Such a tile is asked for again at the next camera change that covers it. If its rows fit, it reads complete with the rows resident. *Falsified by* S6. Outside the harness two things can put the ask off to a later camera change, as they do today for any incomplete tile: a view still over budget without headroom, and the queue's bound.
```

**K14** OLD
```
- No signature changes. `anyPartialInView` and `protectionSetFor` are not edited.
```
NEW
```
- The doc comment of `anyPartialInView`, and the interface comment of `markTileComplete`, are brought in line with §2.1. Comments only.
- No signature changes. No code line of `anyPartialInView` or `protectionSetFor` is edited.
```

**K15** OLD
```
- The missing row waits for the next camera change when the losing stream ends after the last plan.
```
NEW
```
- The missing row waits for the next camera change when the row is lost, or the losing stream ends, after the last plan has asked for its tiles.
```

No ADR is missing: the note in answer 5 is the only decision text this piece needs.

## Files read

**Outside the checkout**
- D:/wt-data/bc-fgate-1222/a/form-bc.md and D:/wt-data/bc-fgate-1222/a/adv-11.md, whole

**In D:/wt/read-main-fe42488c, `state/`**
- the directives of ADV-2026-12-22-07 and -09, whole
- the filed form draft for leads B and C, whole
- the probe's report, in part; its closing pages were not read
- the human's message of 2026-12-17, item 5
- the grant of 2026-11-13

**In D:/wt/read-main-fe42488c, `docs/` and `governance/`**
- `docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md`, whole
- `docs/adr/ADR-006-lineage-undo-side-effects.md`
- `docs/adr/ADR-010-render-frames-origins-boundaries.md`, rules 5 to 7
- `docs/adr/ADR-018-what-cancellation-acknowledged-means.md`, its last note
- by search only: ADR-019, ADR-020, ADR-023's note heading, `docs/01_Principles.md`, `docs/09_Security_and_Privacy.md`
- `governance/AUTONOMY.md` §21a to §21c; `governance/PLAN.yaml`, the piece's node

**In D:/wt/read-main-fe42488c, `frontends/shell/`**
- whole: `src/canvas/tileResidentSet.ts`, `src/canvas/tileIngest.ts`, `src/canvas/tileGrid.ts`, `src/canvas/tileGridConstants.ts`, `src/residency/residencyStatus.ts`, `src/residency/candidateArmSession.realIngest.test.tsx`
- in part: `src/canvas/WorkingCanvas.tsx`, `src/residency/candidateArmSession.ts`, `src/streaming/tileViewportStreamManager.ts`
- by search only: `src/canvas/decodeBatch.ts`, `src/canvas/buildLayers.ts`, `src/canvas/tileResidentSet.test.ts`, `package.json`; the folder `src-tauri/capabilities`, by its listing

docs/02 was not opened. That the piece stays inside the shell is from the form's own file list.

REPORT PATH: state/consults/gates/2026-12-22-a-streaming-tile-that-loses-rows-still-reads-complete-form-gate-architect.md

No call was refused.

---

*Custodian's filing note (2026-12-22): the architect's form gate for leads B and C, whole as it arrived, its lines without the two-space indent the message frame adds (22414 bytes, sha256 e793d6f2b4ea84b7a609448a4ce647cba3fef92b422d22ccd444fda010400fa8). The form text it read is filed as a draft in ledger 1222g, byte for byte; by ADV-2026-12-22-17 item 5 the form is committed once, corrected. It read the checkout of main at fe42488c only, by its run facts: Read, Glob and Grep calls and its hand-back, no call on the main checkout. Its fifteen corrections and its words for the note of ADR-028 are proposals: the advisor rules them with the reviewer's.*
