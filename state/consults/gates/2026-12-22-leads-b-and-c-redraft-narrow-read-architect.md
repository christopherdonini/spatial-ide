VERDICT: PASS WITH NOTES — the redraft of the form for leads B and C, narrow read, architect: ruling items entered 11 of 15; the rule holds over every method yes; places the pairs missed 4; the note ready to be ruled yes, clauses untrue 0; ADR-028 contradicted no; corrections in the final list 16; places where the two gates' words differ in substance 2; points where the recommendation changes 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: main @ fe42488c98f6ee9a0a6384fd64d20121fe93189b, and form-bc-redraft.md as given. I ran nothing. Every outcome of a test or mutation below is a prediction.

## Findings

None blocks, provided the final list goes in at the form's one commit.

| # | Class | Finding | Pair |
|---|---|---|---|
| 1 | Correctness | §2.5 says the session sends no status while tiles are tracked. It sends the over-budget sentence, a Cancel's status and clearing events. | P6 |
| 2 | Correctness | §7's bound of one ask per tile per camera change leaves out the manager's one retry of a refused mint. | P14 |
| 3 | Evidence | M1, M2, M3 and M5 name too few tests, and M3 misplaces S6. My first gate's K10 was wrong; the reviewer's K4d is right. | P12, P13 |
| 4 | Documentation | §2.6 says `clearTile` blanks no tile the last plan protected. The named tile was protected too, and it goes. | P8 |
| 5 | Documentation | F8 is about a stream handle the rule no longer uses. | P1 |
| 6 | Architecture | The note is true only after the piece, so it must land with the merge. | P16 |
| 7 | Architecture | The note narrows the latch the human ruled in entry 76. The day's entry should say so. | none |

## 1. The rulings

- **-11, entered:** items 2, 5, 7, 8, 9, 10, 11 (§2.1 and §2.2; §2.5; §2.5; S8 and §7; §1 and §8 item 9; §9; §2.10).
- **-11, not whole until the final list:** item 3 (the merge waits for the note, P16); item 4 (the reopen condition in the note, P9 and answer 4); item 6 (the reviewer signs the sentence, P15); item 12 (posture by each gate, P15). Item 1 is replaced by -17 item 5.
- **-17, entered:** item 1, at rest (C7, S9; for a later fill see point 1); item 2 (§2.1); item 3 (§2.1, the note, the memory cost in the redraft's report, no bound); item 5 (the form's opening lines).
- §0.1 names neither ruling. That is the custodian's script, once both are filed.

## 2. The rule against the code and the constitution

It holds for every row a resident tile's streams delivered and no trim cut.
- **`addBatch`:** the row is owned, or the tile is recorded as its suppressor. A tile that owns the row already is not recorded, rightly.
- **`ingestTileBatch`:** eviction runs before `addBatch`. A row the delivering tile loses there is taken off again by the same batch, or stays lost beside the partial mark if the trim cuts it.
- **`evictTile`:** a protected suppressor gets the id; an unprotected one goes whole, and its own rows are handled the same way in the recursion.
- **Back through another tile:** the first tile is then no recorded suppressor. The kept id alone makes the second loss visible.
- **`clearTile`:** the named tile's own suppressor records go first, so it cannot be kept by its own cascade. A tile in flight is always in the last plan's protection.
- **`markTileResidentEmpty`, `markTileComplete`, `clear`:** none hides a loss.
- **Outside it:** a failed stream (lead A).

**Doc rules.** docs/01 principles 7 and 8 are kept, and ADR-010 rule 5 with them (staleness is signalled), but for point 1. ADR-028's Decision, clarifications 2 and 3 and Amendments 2 to 4 are kept. ADR-011 binds nothing here. The rule rests on stable feature ids, as today's dedupe does (Decision item 3, which the form cites). I found no uncited rule broken.

## 3. What the pairs missed

Findings 1, 2, 4 and 5. Read top to bottom, the claims, §2.2, S1 to S9, the red set, the stops, the size table (686) and §8 agree with the new rule. §2.1's claim that no test can fail when the removal line is deleted is right: the id is then on the map, added again, or gone with the tile.

## 4. The note for ADR-028, whole

```
## Appended note, 2026-12-22 (the advisor's ruling under the delegation of 2026-11-13): a row lost with its owner keeps a tile incomplete, and is not counted as the render budget

*Appended under the advisor's ruling, by the delegation of 2026-11-13. ADR-028 is accepted and immutable; this is an appended note, and nothing above it is edited.*

**Trigger.** Amendment 2's reopen condition (2) is met. The probe of 2026-12-22 (`state/consults/2026-12-22-two-leads-beside-row-34-a-false-complete-sentence-probe-tester-report.md`, cases B1g and C1) showed the complete sentence over a view with a delivered row missing. It ran the real session and resident set in one process, with the kernel's boundary replaced and the vertex cap lowered; it is not a run of the app. There are two causes. The clean end of a tile's stream cleared the partial mark that the loss of a shared row had set. And a camera change that cancelled one tile let go whole a tile in view that had given up a row to it. The piece `a-streaming-tile-that-loses-rows-still-reads-complete` is the answer to both.

**Completeness.** A tile that gave up a row as a duplicate, and then lost it when the row's owner was let go, is incomplete while that row is not in the resident set. It keeps the ids of the rows it lost. A row counts as back whichever tile delivers it, and as lost again if that tile is let go in its turn. The clean end of the tile's own stream does not by itself make it complete. While incomplete it is asked for again as any incomplete tile is.

**Protection.** The kept exception (clarification 3; Amendment 3) now holds when a tile is superseded, as it does when one is evicted: a suppressor that the last plan protects is kept with its loss recorded, and is not let go. The superseded tile itself always goes.

**The latch.** The note of 2026-09-13 says that the over-budget latch counts partial tiles. From this note on it counts, among the resident tiles the round's membership covers, those trimmed at the budget or stopped before their end. A tile whose only shortfall is a lost row is partial for completeness and for asking again, and is not counted.

**What is left.** On a supersede the protection is the last plan's view. A tile in the new view and outside the last one, which shares a row with the superseded tile, is let go whole and is a candidate in the same plan. A tile whose stream failed after it delivered is not answered here. The "not loaded" sentence, once shown, can stand through the next fill until that fill comes to rest, as it does for its other causes.

**Consequences.** Such a view, at rest, reads as filled with some areas not loaded, and no longer as complete, nor as over budget for that reason alone. ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5.

**Reopen.** The complete sentence over a view in which a covering tile has lost a row that is not in the resident set, the "not loaded" sentence at rest over a view whose only shortfall was a lost row that is back in it, or the over-budget sentence raised by a lost row alone, reopens this as a defect.
```

- **True today:** Trigger's two causes (`markTileComplete`; `clearTile` with no protection); the first two and the last sentences of What is left; the first sentence of The latch. What the probe showed: I read its case C1 lines myself; B1g is from its result line.
- **True only after the piece:** Completeness, Protection, the rest of The latch, Consequences.
- **Rules:** Reopen, and the declaration for later comparisons.
- **Changed since the two reports:** "stopped before their end" without "by the session", since the user's Cancel does it too; "at rest" in Consequences; the last sentence of What is left, which goes if point 1 is ruled the other way.
- **Contradiction:** none. Amendment 3's "marked partial" is now a reading that lasts while the row is missing. The note of 2026-09-13 is narrowed, and this note says so.
- **Note or amendment:** a note is enough. No Decision clause, Status or rule changes, and the notes of 2026-09-09 and 2026-09-13 changed behaviour in the same form. Those two were on the human's word. This one goes under the delegation by ADV-2026-12-22-11 item 3, as notes in ADR-016, ADR-018 and ADR-021 already did.

## 5. Both gates' corrections

- **Mine.** Stand: K6, K11, K12, K13 (after the new C3 line), K15. In other words: K1 (P16); K2, K3, K4 (P9); K5 (P15); K7, K8, K9 (P12, with U3 and S9); K14 (P4). Falls: K10.
- **The reviewer's.** Stand: K3, K6, K8. K4d with S9 (P13). K4a to K4c as P12. In other words: K5 (P9), K7 (P4), K9 (P15). Fall: K1a, K1b, K2a (U3 carries it), K2b. K2c is already in the text.

Where the words differ:
- **K2 and K5:** same substance; K5 also says what the probe shows. P9 keeps both.
- **K5 and K9:** same substance. I recommend mine.
- **K9 and K4c:** same substance. I recommend K4c, which names the assertion, with S9.
- **K10 and K4d: substance.** K4d is right. Under M5, T's `[4]` in S3 and S6 takes the total to 20, past 19; the ingest lets A go, T loses row 2, and both tests pass.
- **K14 and K7: substance.** Mine also covers `markTileComplete`'s interface comment; the reviewer's says what the other comment must name. P4 keeps both.

## 6. The five points

1. **The sentence through the next fill: held, only on the advisor's express word.** ADR-028 Amendment 2(c) has hard clauses for the complete sentence and for the relinquished status, and none for this one. Its general rule, that staleness never represents state, does reach it. `AUTONOMY` §31 item c blocks what ordinary use reaches, and a pan reaches this. Two gaps of the same kind are declared in `residencyStatus.ts` under ADV-2026-12-12-13. So declaring is allowed if ruled, and not by the form alone. *Strongest ground against:* -17 item 1 refused to declare an untrue "not loaded". What differs is that this one ends with the fill and exists today for every other cause. The node named for it, by its title in `PLAN.yaml`, speaks of the over-budget sentence only, so it must be widened or a new one made.
2. **The removal line: held.** *Against:* it is a line no test holds. §8 item 5 bounds it.
3. **No bound: held.** *Against:* over a tile's life no constant limits the set. It replaces a larger record that has none either.
4. **A row never sent again: held.** *Against:* one ask per camera change for as long as it lasts. I found no way to it.
5. **The Reopen paragraph: held.** *Against:* it goes past the paragraph -17 names. The old words would call a true complete sentence a defect.

## 7. The next pieces

- **Lead A can be built on it.** Lost ids do not help, since the missing rows' ids were never seen.
- Its form must give a failed stream its own mark, cleared by a later clean end, and say that the mark stays out of `isTileCutShort`; otherwise a failure reads as the render budget.
- It must say that a failed later stream leaves `lostIds` as they are.
- **Row 34, choice 1:** I did not read its draft. What this text settles is the latch's input: tiles cut short, and never a lost row.
- Its form must say whether it changes who sets the partial mark; `relinquishFill` still does.

## 8. Posture

(a) docs/09: the redraft changes nothing. (b) How the data plane admits a consumer, ADR-019 and ADR-020: it changes nothing; the same query is sent, possibly more often, under the same limits. (c) What the page may call, its commands and `capabilities/`: it changes nothing.

## The final list

**P1** OLD
```
- **F8.** `ResidentBatch` carries `streamHandle`.
- **F9.** `onCameraChange` asks for a covering tile that is not tracked and for which `isTileCompleteInCandidateSet` is false.
```
NEW
```
- **F8.** `addBatch` drops a row whose id is in `knownIds`, and records the tile as its suppressor unless the tile owns the row. Beside a whole clear, an id leaves `knownIds` only when its owner is let go.
- **F9.** `onCameraChange` asks for a covering tile that is not tracked and for which `isTileCompleteInCandidateSet` is false, unless the over-budget flag stands without headroom or the plan has no room left in its queue.
```
**P2** OLD
```
   - *Not covered:* more than two sharing tiles in the walk; a stream that fails (lead A); the look streaming beside tiles; a filter; the drain's drop; the engine's real order; the shipped cap.
```
NEW
```
   - *Not covered:* more than two sharing tiles or more than one move in the walk; a stream that fails (lead A); the user's stop; a refused mint; the look streaming beside tiles; a filter; the drain's drop; a plan over budget without headroom; the engine's real order; the shipped cap.
```
**P3** OLD
```
3. **C3, recovery.** While the row is not on the map, such a tile is asked for again at the next camera change that covers it. If its rows fit, it reads complete with the rows resident. *Falsified by* S6.
```
NEW
```
3. **C3, recovery.** While the row is not on the map, such a tile is asked for again at the next camera change that covers it. If its rows fit, it reads complete with the rows resident. *Falsified by* S6. Outside the harness two things can put the ask off, as they do today for any incomplete tile: a view still over budget without headroom, and the queue's bound.
```
**P4** OLD
```
- No signature changes. `anyPartialInView` and `protectionSetFor` are not edited.
```
NEW
```
- The doc comment of `anyPartialInView` says that the latch passes it `isTileCutShort`; the interface comment of `markTileComplete` says that it clears the partial mark alone. Comments only.
- No signature changes. No code line of `anyPartialInView` or `protectionSetFor` is edited.
```
**P5** OLD
```
- `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT` shows there instead. Its doc comment already names "a covering tile that never completed" as a cause, and that covers a loss.
```
NEW
```
- `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT` shows there instead. Its doc comment names "a covering tile that never completed" as a cause. It does not name a tile that completed and then lost a row; its file is not in the diff, so that comment stays as it is.
```
**P6** (with point 1) OLD
```
- **The "not loaded" sentence stands through the next fill.** Once shown, it stays until that fill comes to rest, because the session sends no status while tiles are tracked. That is so today for every cause of the sentence; with this piece a lost row is one more cause. During such a fill "Filling has finished for this view" is not true, and once the lost row has arrived neither is "some areas were not loaded".
```
NEW
```
- **The "not loaded" sentence can stand through the next fill.** Once shown, it stays until that fill comes to rest: within budget the session sends nothing that replaces it while tiles are tracked. Going over budget, a Cancel or a new query does replace it. That is so today for every cause of the sentence; with this piece a lost row is one more cause, and an ordinary pan reaches it. During such a fill "Filling has finished for this view" is not true, and once the lost row has arrived it no longer makes "some areas were not loaded" true.
```
**P7** OLD
```
- The missing row waits for the next camera change when the losing stream ends after the last plan.
```
NEW
```
- The missing row waits for the next camera change when the row is lost, or the losing stream ends, after the last plan has asked for its tiles.
```
**P8** OLD
```
- Clarification 2 and Amendment 3 are kept, and better than today: `clearTile` no longer blanks a tile the last plan protected.
```
NEW
```
- Clarification 2 and Amendment 3 are kept, and better than today: beside the tile it names, `clearTile` no longer blanks a tile the last plan protected.
```
**P9** OLD
```
  - **Decision:** the latch counts a covering tile that was trimmed or stopped before its end. A tile that lost a row it had given up is partial for completeness and for re-asking while that row is not on the map, whichever tile brings it back, and does not count in the latch.
  - **Consequences:** the view reads as filled with some areas not loaded. Amendment 3's rule and its kept exception are unchanged. Any later comparison of arms across this commit declares the change, by Amendment 3's consequence 5.
```
NEW
```
  - **Trigger:** the probe shows a completeness claim over a view with a row missing. Amendment 2's reopen condition 2 is met, and this piece is the answer to it.
  - **Decision:** the latch counts a covering tile that was trimmed or stopped before its end. A tile that lost a row it had given up is partial for completeness and for re-asking while that row is not on the map, whichever tile brings it back, and does not count in the latch. A supersede keeps a suppressor that the last plan protects, with its loss recorded; the superseded tile always goes.
  - **Consequences:** the view reads as filled with some areas not loaded. Amendment 3's rule and its kept exception are unchanged, and now hold on a supersede for what the last plan protects. What is left there is §2.5's fourth bullet, and the note names it. Any later comparison of arms across this commit declares the change, by Amendment 3's consequence 5.
```
**P10** OLD
```
  - As U1, with `T`'s first batch marked trimmed.
```
NEW
```
  - As U1, with `T`'s first batch marked trimmed. Expected before `markTileComplete`: `isTileCutShort` true.
```
**P11** OLD
```
  - After every event: if the status line shows the complete sentence, every row of every covering tile is resident. Rows of A: 2, 5. Rows of T: 2, 3, 4.
```
NEW
```
  - After every event: if the status line shows the complete sentence, every row of every covering tile is resident. Rows of A: 1, 2, 5. Rows of T: 1, 2, 3, 4. Row 1, the look's, lies across both.
```
**P12** OLD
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
**P13** OLD
```
| M5 | `clearTile` does not except the named tile from the protection | S4, at "A is not resident"; S9, at "two queries for A" |
```
NEW
```
| M5 | `clearTile` does not except the named tile from the protection | S4, at "A is not resident"; S5, at the status words; S7, at "two queries for T"; S9, at "two queries for A" |
```
**P14** OLD
```
- **Declared bound:** at most one ask per tile per camera change.
```
NEW
```
- **Declared bound:** at most one ask per tile per camera change, beside the manager's existing single retry of a mint refused with `engine.connections_exhausted`.
```
**P15** OLD
```
- **Architect, form and build:** docs/01 principles 7 and 8, ADR-006, ADR-010 rule 5, ADR-028 with §2.6, and §8 item by item.
- **Reviewer, form and build:** the full diff and each test; the repeats of §5; the four posture lines; the three rules.
```
NEW
```
- **Architect, form and build:** docs/01 principles 7 and 8, ADR-006, ADR-010 rule 5, ADR-028 with §2.6, the posture lines of §2.9, and §8 item by item.
- **Reviewer, form and build:** the full diff and each test; the repeats of §5; the four posture lines; the three rules. The build gate also signs the "not loaded" sentence, clause by clause, for a row that was loaded and then let go.
```
**P16** OLD
```
- **ADR-028's appended note** (§2.6) waits for the advisor's ruling.
```
NEW
```
- **ADR-028's appended note** (§2.6) waits for the advisor's ruling on its words. The merge waits for that ruling, and the note lands with the merge, since it describes the code after this piece. The ADR's file is not one of §7's five files.
```

## Files

- **Whole:** the redrafted form, the redraft's report, both first gates, adv-11.md, adv-17.md; `tileResidentSet.ts`, `tileIngest.ts`, `candidateArmSession.ts`, `residencyStatus.ts`, `candidateArmSession.realIngest.test.tsx`, ADR-028, docs/01.
- **In part:** `WorkingCanvas.tsx`, `tileViewportStreamManager.ts`, ADR-010 rule 5, `AUTONOMY` §31, `PLAN.yaml`'s nodes for these leads and the sentence, the probe's report (C1).
- **Not read:** form-bc.md (its changed places are in the redraft's OLD fences); `tileResidentSet.test.ts` and `tileIngest.test.ts` beyond a search, so §4.3 rests on the redraft; row 34's draft; ADR-006, ADR-016, docs/02, docs/08, docs/09, for which I rest on my first gate; the reviewer's model; `release/v0.2`.

REPORT PATH: state/consults/gates/2026-12-22-leads-b-and-c-redraft-narrow-read-architect.md

No call was refused.

---

*Custodian's filing note (2026-12-22): the architect's narrow read of the redraft for leads B and C, ordered by ADV-2026-12-22-17, as it arrived, its lines without the two-space indent the message frame adds (21154 bytes, sha256 eb4a2b80200f39221f9f8b691e9fbaec3c7a131facb4415d0dcc9e1e2f93fa48). The custodian checked by script that each place its sixteen pairs name is found once in the redrafted form text, filed as a draft in ledger 1222g; of the places both gates correct, six have the same words in both reports. The corrections and the note for ADR-028 are the advisor's to rule.*
