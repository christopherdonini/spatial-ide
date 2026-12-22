VERDICT: PASS WITH NOTES — the redraft of the form for leads B and C, narrow read, reviewer: bytes equal yes, changed places 19; an order to a false complete none found; the not-loaded sentence at rest with every row on the map, from a lost row none found; the same during a later fill new cause too; walks 60000 per cap at caps 1000, 41, 33 and 25, in two sets; tests decidable 12 of 12; mutations as the table says 3 of 7 (all 7 are caught; 4 rows are short); F-1 closed yes; corrections proposed 13; a bound needed no; note clauses untrue 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: main @ fe42488c98f6ee9a0a6384fd64d20121fe93189b (checkout D:/wt/read-main-fe42488c), and form-bc-redraft.md, sha256 613abeb7357446c1a500322abaada0c59a78ae855d6b0c8835e55c6c6d1aa9c0, not committed.

**In short.** The redraft closes F-1. In the model no order ends in a false complete, and none ends at rest with an untrue "not loaded". One thing is left for the advisor: the "not loaded" sentence standing while a later fill runs (N-1). No finding blocks the commit. The 13 pairs below are words only and go in before the commit; none needs another read by me.

**What this rests on.** Reading the code, and a model I wrote by hand from that reading. Every count is a count of a model's walks: no test run, and no measure of how often anything happens in use. Every outcome of a test or mutation is a prediction.

---

## Findings

**N-1. Correctness, disclosed by the form. The advisor's choice; does not block.** After the piece, the "not loaded" sentence stands through a later fill for a new reason: a tile that only lost a row. An ordinary pan reaches it. In that fill "Filling has finished for this view" is untrue. Once the row arrives, "some areas were not loaded" is untrue too. §2.5 and §5's stop declare it, so the form does not hide it. See step 4.

**N-2. Documentation. §2.5's bullet on that sentence is right about the limit and wrong about its history and reason** (pair N1).
- "so today for every cause": no. When a tile marked partial stays in view, the next plan replaces the sentence with the over-budget one (n-08, L3).
- "a lost row is one more cause": a lost row reaches it today too, when the tile is let go whole while streaming (n-08, L2).
- "sends no status while tiles are tracked": it does send the over-budget status (n-09).

**N-3. Documentation. §2.5's last bullet is incomplete** (pair N2). It names only a losing stream that ends after the last plan. A tile that had already finished can also lose a row to another tile's batch at the cap, and it waits for the next camera change too (n-08, L3).

**N-4. Documentation. Four mutation rows are still short: M1, M2, M3, M5** (pairs K4a to K4d). The architect left them for the ruling.

**N-5. Documentation. F8 is left over from the old rule** (pair N3). Nothing in the redraft reads `streamHandle`.

**Still open from my first gate, all Documentation:** K3, K5, K6, K7, K8, K9.

**Outside the changed places, one line:** by reading, the "part of this view failed to load" sentence also stands through a later fill, since its branch leaves the same flag false. That belongs to the node `over-budget-sentence-stays-up-through-a-fill`.

---

## The steps

**1. Bytes** (n-01-bytes.out.txt)
- Both sizes and hashes are equal to the brief's.
- form-bc.md with the 19 pairs applied equals form-bc-redraft.md byte for byte. No new line lies outside a NEW block.
- `lostUnder`, the `stream` field and "a later stream clears it" are gone. Only F8 is left (N-5). U1's name says "latest stream", which describes the scene and not the rule.

**2. The rule against the code** (by reading; n-10-owners.out.txt)

| Place | What happens to a delivered, untrimmed row |
|---|---|
| `addBatch`, new row | owned |
| `addBatch`, held by another tile | recorded as given up, in both maps |
| `addBatch`, held by this tile | stays owned |
| Trim in `ingestTileBatch` | `addBatch` sees only the admitted rows; a lost id behind the cut stays lost |
| `markTileResidentEmpty` | nothing moves; an existing entry keeps its lost ids |
| `markTilePartial`, `markTileComplete` | nothing moves |
| `evictTile`, protected suppressor | from given up to lost |
| `evictTile`, unprotected suppressor | the tile goes, with its entry |
| `clear` | everything goes |
| The untiled look as owner | the same as any owner |

- The claim is true after every method, counted from the moment the tile's present entry was made.
- There is no rollback in the file. `addBatch` has one throw, for a block that already holds a row map. It comes after the give-up records and before ownership; its comment says nothing makes such a block.
- The model checked the claim after every event of the redraft's walks: broken 0 times.

**3. The model** (n-03-model.mjs)

*Its own check* (n-04-old-figures.out.txt): 12 of 12 lines equal r-05-explore.out.txt. They cover main today, the first draft and the kept ids at four caps.

*The hand-made cases* (n-05-cases.out.txt): S1 to S9 and U1 to U3 all give the form's expected values. S9 holds 16 vertices, then 8, then 16.

*The 34 orders:* false completes 0; "not loaded" at rest with every row there 0; at most one small camera change to recover. In 4 orders the sentence stands during a later fill with every row there.

*The seeded walks, the redraft, 60000 per cap* (n-06-walks-set1.out.txt, n-06-walks-set2.out.txt). Set 1 uses the first gate's rows and seeds. Set 2 draws rows across one to three tiles, lets the look own some of them, lets the look be let go or still stream, and lets tiles be dropped while being minted.

| Set, cap | False complete | At rest, every row there | During a later fill (every row there) | Main today: false complete | Main today: during a later fill |
|---|---|---|---|---|---|
| 1, 1000 | 0 | 0 | 2408 (2392) | 1779 | 1931 |
| 1, 41 | 0 | 0 | 6907 (6891) | 2437 | 2015 |
| 1, 33 | 0 | 0 | 12273 (10662) | 5712 | 2251 |
| 1, 25 | 0 | 0 | 4633 (3594) | 4109 | 594 |
| 2, 1000 | 0 | 0 | 1144 (1127) | 695 | 902 |
| 2, 41 | 0 | 0 | 1881 (1841) | 887 | 938 |
| 2, 33 | 0 | 0 | 3749 (3454) | 1775 | 1115 |
| 2, 25 | 0 | 0 | 4209 (3407) | 2721 | 1023 |

- Asked again once complete: 0 everywhere.
- "Never complete in six changes" occurs only at caps 41 and below, in like number on main today.
- Not modelled: failed streams (lead A), a stopped fill, filters, a cover cut at a bound, the debounce.

**4. The sentence while a later fill runs**
- *The code:* within the budget, while tiles are tracked, `emitResidencyStatus` clears only a standing complete sentence. Its partial branch sets that flag to false, so nothing clears the partial one.
- *Causes today:* a covering tile that is not resident (left out by a bound, dropped without a stream, or let go whole while its stream ran), and a partial tile that the next view leaves.
- *Causes after the piece:* the first two of those remain. In the walks every case came from a lost row alone. That cause is new. It takes the place of the tile let go whole, and it occurs more often than that did, most of all near the cap.
- *A test that pins today's silence:* I found none. I read the assertions in the session's tests that count or forbid status events. In each, no "not loaded" sentence stands beforehand. In `regression.mjs`, K7 waits for the sentence at the end of a fill.

*Which way I would take:* clear a standing "not loaded" sentence too, in this piece.
1. ADV-2026-12-22-17 item 1 says a repair that ends in an untrue "not loaded" sentence is not the repair ruled.
2. It is one code line. In the model it brings the count to 0 at every cap in both sets, and S1 to S9 and the 34 orders stay green.
3. ADR-028 Amendment 2(c) says a claim does not outlive its premise (paraphrase).
4. It changes §2.3, §2.5, §5's stop, §8 item 1 and §9's comment line, and needs one assertion in S6 and one mutation.
5. Declaring it is also sound with pair N1, if the advisor wants the status path left alone here.

**5. Tests and mutations** (n-05-cases.out.txt). All 12 tests are decidable and reach their assertions. Red on the base: U1, U2, U3, S1, S2, S3, S5, S6, S7, S8, S9; S4 passes. That is R1's set.

| # | Red in the model, and where | The row |
|---|---|---|
| M1 | U1, U2, U3, S1, S2, S3, S5, S6, S7, S8, S9 | short of S5, S6, S7 |
| M2 | S3, S5, S6, S7, S8, S9 | short of S6 |
| M3 | S3, S5, S6, S9 at the status words; S7 at no over-budget | short of S3, S5; S6's place wrong |
| M4 | U3 at "`T` complete"; S9 at the status words | whole |
| M5 | S4 at A not resident; S5 at the status words; S7 at two queries for T; S9 at two queries for A | short of S5, S7 |
| M6 | U2 at cut short false | whole |
| M7 | U3 after `B` is first let go | whole |

- U1's second half is a control: true. None of the seven turns it red.
- No test can fail when the removal line is deleted: true. With it deleted all twelve stay green, and by reading no answer of the three readers changes.

**6. The architect's table on my first gate:** right in all 15 rows.
- K1a, K1b, K2a and K2b need nothing more. K2c is already in the redraft as R14.
- The final words for K3 to K9 are in the pairs below. K3 now says "As U1's first half", because U1's second half would end the loss.
- On the architect gate's K10, which adds S3 and S6 to M5: in the model both stay green. A is kept at the move, then let go when T's [4] passes the cap, which gives the results S3 expects.

**7. Memory and bound** (by reading; arithmetic in n-14-pairs-check.out.txt)
- The count is right: per tile and per let-go, at most the rows the owner held. The three products are right. The 64 bytes are his stated assumption, which I did not check.
- The comparison is right: at the moment of loss both old records go and one id is kept, so a tile holds at most one record per row it gave up. One precision: today nothing is kept after the loss, so the set lasts longer than today's record, not larger.
- No bound is needed. I agree, for his reason: past a bound the tile would read incomplete with every row there, which is F-1 again.
- No performance claim is made.

**8. The note, his two paragraphs**

| Clause | Result |
|---|---|
| Incomplete while the lost row is not in the set | true only after the piece |
| It keeps the ids of the rows it lost | true only after the piece |
| Back whichever tile delivers it, lost again if that tile goes | true only after the piece |
| The clean end does not by itself make it complete | true only after the piece; today it does |
| Asked for again as any incomplete tile is | true today and after |
| Reopen: the three conditions | consistent with the redraft; main today meets the first and the third |

Untrue: 0. The words "at rest" in Reopen fit the declared way. If the advisor has the sentence cleared, they can go. I did not have the note's other paragraphs and did not read them.

**9. The declared limits.** True and complete with pairs N1 and N2. The bullet on a row its tile never sends again holds by reading: an Apply clears every tile, and a changed source ends the session. Two places still said more than the redraft does: §2.4 on the doc comment (K8) and F9 (K6). C1 to C7 promise no more than the redraft gives. The ceilings sum to 686.

**10. Posture**
(a) Anything docs/09 covers: the redraft changes nothing.
(b) How the data plane admits a consumer, ADR-019 and ADR-020: the redraft changes nothing.
(c) What the page may call, its commands and `capabilities/`: the redraft changes nothing. The same commands are called; more tile queries can be sent.

---

## Corrections, exact pairs

The same bytes are in D:/wt-data/bc-narrow-1222/r/n-13-pairs.txt (4956 bytes, sha256 19e4bb49674d84b9565989fd339134a556c2c68796706360adc71f73b094e29a). Each OLD is a whole line found once (n-14-pairs-check.out.txt, 13 of 13). None is the human's wording. If the advisor has the sentence cleared, N1 falls away with its bullet.

**N1**
OLD
```
- **The "not loaded" sentence stands through the next fill.** Once shown, it stays until that fill comes to rest, because the session sends no status while tiles are tracked. That is so today for every cause of the sentence; with this piece a lost row is one more cause. During such a fill "Filling has finished for this view" is not true, and once the lost row has arrived neither is "some areas were not loaded".
```
NEW
```
- **The "not loaded" sentence stands through the next fill.** Once shown, it stays until that fill comes to rest or another status replaces it (over the budget, stopped, a new query), because within the budget, while tiles are tracked, `emitResidencyStatus` clears only a standing complete sentence. That is so today when a covering tile was not resident (left out by a bound, dropped without a stream, or let go whole while its stream ran), and when the next view leaves a tile that was marked partial. With this piece a tile that only lost a row is a cause too, also when it stays in view, where a tile marked partial raises the over-budget sentence instead. During such a fill "Filling has finished for this view" is not true, and once the lost row has arrived neither is "some areas were not loaded".
```

**N2**
OLD
```
- The missing row waits for the next camera change when the losing stream ends after the last plan.
```
NEW
```
- A row lost after the last plan stays missing until the next camera change, unless another tile brings it back first. The tile that lost it may still be streaming or may have finished.
```

**K3**
OLD
```
  - As U1, with `T`'s first batch marked trimmed.
```
NEW
```
  - As U1's first half, with `T`'s first batch marked trimmed. Expected before `markTileComplete`: `isTileCutShort` true.
```

**K4a**
OLD
```
| M1 | `evictTile` calls `markTilePartial` on the protected suppressor and records no loss | U1, U2, U3, S1, S2, S3, S8, S9 |
```
NEW
```
| M1 | `evictTile` calls `markTilePartial` on the protected suppressor and records no loss | U1, U2, U3, S1, S2, S3, S5, S6, S7, S8, S9 |
```

**K4b**
OLD
```
| M2 | `clearTile` calls `evictTile(tileKey)` with no protection | S3, S5, S7, S8, S9 |
```
NEW
```
| M2 | `clearTile` calls `evictTile(tileKey)` with no protection | S3, S5, S6, S7, S8, S9 |
```

**K4c**
OLD
```
| M3 | the latch reads `isTilePartial` in place of `isTileCutShort` | S6, S7, each at its no-over-budget assertion; S9, at the status words |
```
NEW
```
| M3 | the latch reads `isTilePartial` in place of `isTileCutShort` | S3, S5, S6 and S9, each at its first assertion of the status words; S7, at its no-over-budget assertion |
```

**K4d**
OLD
```
| M5 | `clearTile` does not except the named tile from the protection | S4, at "A is not resident"; S9, at "two queries for A" |
```
NEW
```
| M5 | `clearTile` does not except the named tile from the protection | S4, at "A is not resident"; S5, at the status words; S7, at "two queries for T"; S9, at "two queries for A" |
```

**K5** (the advisor rules the note's words)
OLD
```
  - **Context:** the latch read every partial tile. A row lost with its owner marked a tile partial and told the user it was the render budget.
```
NEW
```
  - **Context:** the latch read every partial tile. A row lost with its owner marked a tile partial and told the user it was the render budget. The probe of 2026-12-22 shows a completeness claim over a view with rows missing: it fires Amendment 2's reopen condition 2, and this piece is the answer to it.
```

**K6**
OLD
```
- **F9.** `onCameraChange` asks for a covering tile that is not tracked and for which `isTileCompleteInCandidateSet` is false.
```
NEW
```
- **F9.** `onCameraChange` asks for a covering tile that is not tracked and for which `isTileCompleteInCandidateSet` is false, unless the over-budget flag stands without headroom or the plan has no room left in its queue.
```

**K7**
OLD
```
- No signature changes. `anyPartialInView` and `protectionSetFor` are not edited.
```
NEW
```
- No signature changes. No code line of `anyPartialInView` or `protectionSetFor` is edited; the doc comment of `anyPartialInView` names `isTileCutShort` as what the latch counts.
```

**K8**
OLD
```
- `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT` shows there instead. Its doc comment already names "a covering tile that never completed" as a cause, and that covers a loss.
```
NEW
```
- `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT` shows there instead. Its doc comment names "a covering tile that never completed" as a cause. It does not name a tile that completed and then lost a row; its file is not in the diff, so that comment stays as it is.
```

**K9**
OLD
```
- **Reviewer, form and build:** the full diff and each test; the repeats of §5; the four posture lines; the three rules.
```
NEW
```
- **Reviewer, form and build:** the full diff and each test; the repeats of §5; the four posture lines; the three rules; at the build, the "not loaded" sentence signed clause by clause for a row that was loaded and then let go.
```

**N3**
OLD
```
- **F8.** `ResidentBatch` carries `streamHandle`.
```
NEW
```
- **F8.** `ResidentBatch` carries `streamHandle`. The change of §2.1 does not read it.
```

---

## Files

**Mine, in D:/wt-data/bc-narrow-1222/r:** n-01-bytes, n-03-model, n-04-old-figures, n-05-cases, n-06-walks (two outputs), n-07-rows, n-08-fill, n-09-over, n-10-owners, n-13-make, n-13-pairs.txt, n-14-pairs-check. The numbers n-11 and n-12 are an earlier wording of pair N1 and its check, superseded by n-13 and n-14. L5 of n-08 asked nothing of V, so n-09 makes that case again. The r-* files are unchanged.

**Read whole:** form-bc-redraft.md, redraft.md, adv-11.md, adv-17.md, gate-reviewer.md, the four r-*.mjs and three outputs.

**Read in part, in the checkout:** `tileResidentSet.ts` (all but its head and the end of `planTileEviction`), `tileIngest.ts` (code without comments), `candidateArmSession.ts` (status functions, manager callbacks, ingest, viewport change, reissue, the stop lever), `tileViewportStreamManager.ts` (`onCameraChange`, cancel and stop), `WorkingCanvas.tsx` (tile methods, the two pure functions, interface comments), `residencyStatus.ts`, `candidateArmSession.test.ts`, `candidateArmSession.refusal.test.ts`, `candidateArmSession.mintWindow.test.ts`, `tileResidentSet.test.ts`, `e2e/regression.mjs`, ADR-028, one node of `governance/PLAN.yaml`.

**Not read:** `candidateArmSession.realIngest.test.tsx`, the tester's probe report, the architect's first gate, row 34's draft, the engine, `release/v0.2`, docs/01, docs/08, docs/09. form-bc.md was compared by script only.

**Departures:** several reads printed to the tool only. One early print of `tileResidentSet.ts` was longer than the tool shows; I did not open the saved copy and read the file again in part. My last clock reading was 16:28Z, about 11 minutes after my folder's files were made.

REPORT PATH: state/consults/gates/2026-12-22-leads-b-and-c-redraft-narrow-read-reviewer.md

No call was refused.

---

*Custodian's filing note (2026-12-22): the reviewer's narrow read of the redraft for leads B and C, ordered by ADV-2026-12-22-17, as it arrived, its lines without the two-space indent the message frame adds (18909 bytes, sha256 41fa493487c1cfd9dea6682b341117fecad2a608aeeeb0d67731b8d7a5a0afd5). Its thirteen pairs are set in here from the file it names, whose hash is the one it gives; the custodian checked by script that each place they name is found once in the redrafted form text, which is filed as a draft in ledger 1222g. Its counts are counts of a model's walks, as it says. The corrections and the choice in N-1 are the advisor's to rule, with the architect's read.*
