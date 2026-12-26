VERDICT: PASS WITH NOTES — after a Cancel a move fills the view at f51c9b690, architect: beyond the approved piece nothing; orders as the table 21 of 21; orders that end stuck, or complete with rows missing 0; Amendment 3 answered yes; sentences shown where untrue 0, changes section 2.4 does not list 0, words to change 0; untrue clauses of the note 1; sights clear; blocking findings 0; posture (a) nothing (b) nothing (c) nothing
cut/after-a-cancel-a-move-fills-the-view @ f51c9b690bf04032436bff8ceafb9f30a7e52d86

I read and ran nothing. Order outcomes are from reading the code, except where I name a log.

## 1. What the range changes beyond the approved piece

**Nothing in the product.** Six files. The one product statement is in `relinquishFill` (`candidateArmSession.ts`), in the loop over `summary.cancelledInFlight`:
- Before: `if (!tilesEndedShort.has(tileKey)) canvas?.markTilePartial(tileKey);`
- Now: `tilesEndedShort.add(tileKey);`

That is section 2.1. Every other product change is comment text in the six places of section 2.2. Two code lines change, each in its trailing comment only (`isTileResident: isTileWhole,` and `tilesEndedShort.clear()`). `WorkingCanvas.tsx`, `tileResidentSet.ts` and `tileViewportStreamManager.ts` change one comment line each. No string, command, field, permission or wire changes. The ceilings of section 7 hold.

In the tests, `armSessionWithOutstandingTileWork` gained an optional `view` parameter whose default is the old value. The renamed test needs it; section 4.2 does not name it (finding D4).

## 2. Section 2.3 against the built code

Common ground:
- `isTileWhole` is "complete on the canvas and not in `tilesEndedShort`". Planning and `isFillComplete` both read it.
- The latch is `manager.setOverBudget(!fits)`. `fits` reads the vertex plan and `isTileCutShort`, never the record.

| Order | As the table | Symbol |
|---|---|---|
| 1 | yes | nothing recorded; plan with the latch clear |
| 2, 3, 4 | yes | record, `isTileResident`; `fits` true, so `drainQueueIfRoom` runs |
| 5 | yes | no mark, so no latch at rest; `isFillComplete` |
| 6 | yes | the second press records again (`Set.add`) |
| 7 | yes | the failed tile is already in the record |
| 8 | yes | mark kept; `isTileCutShort` sets the latch |
| 9 | yes | `ingestTileBatch` trims, `addBatch` marks, the latch rises |
| 10 | yes | `failedCoveringTerminals` in `isFillComplete` and `settledState` |
| 11 | yes | `onTileDropped`; the record still holds the key; "some areas were not loaded" |
| 12, 13 | yes | `reissueUnrestricted` clears the record; a new open is a new session |
| 14 | yes | `cancelUntiledStream`; the look's key is never in `cancelledInFlight` |
| 15 | yes | `clearTile` lets the rows go, the record keeps the key |
| 16 | yes | the manager drops batches of a self-cancelled handle |
| 17 | yes | `lastCoveringTruncated` stops a complete reading |
| 18 | yes | the cut tile is outside the membership, so it is not counted |
| 19 | yes | the record is written whether or not the tile is on the map |
| 20 | yes | `shownViewIsPlanned()` false |
| 21 | yes | queue dropped; the record is untouched |

**My own orders:**
- **A press in the turn of a tile's last batch.** Batch first, end not yet: the tile is recorded and its late clean end is swallowed as a self-cancel. It is asked for once more; never falsely complete. End first: it is no longer in flight and stays whole.
- **A press, then a batch of the look that reached its row limit.** With a frame, the look is cancelled and the batch dropped. Its mark sits under `INITIAL_TILE_KEY`, which no membership names. Without a frame the look runs on, as before.
- **Stopped, evicted, brought back.** The record keeps the key. It is asked for again, and a clean end removes it.
- **A cut tile and a stopped tile in view.** The latch is set by the cut tile alone. This is section 2.5's case.
- **A file opened again.** New closures, empty record.

**The question in bold: none of the three exists.**
- *Complete with rows missing:* none. The record leaves only by a `Completed` end or a new load.
- *Waiting with nothing in flight and room, where the budget cut nothing:* none. Only a cut can now raise the latch.
- *A cut tile losing its mark through a press:* none. `relinquishFill` no longer writes to the canvas marks at all.

**The one start on the walkthrough's file, head (`w-34-R2.log`, start `L-s01`):**
1. *Order 9 as the form writes it?* **Yes, for what one start can show.** The line reads "Filling stopped — showing 10160 features already loaded; …", then nothing while it fills, then "Showing 19110 features — parts of this view are not drawn, to stay within the render budget. …" with the paused ending. In flight 0, queued 115. That later plans keep the latch by the mark is by the code, not this log.
2. *Each batch cut at the cap?* **Yes.** The `tile-ingest` lines for 18:11 (20 rows admitted), 18:12 (0) and 18:13 (0, with 20 duplicates) each carry `"overBudget":true`. In `ingestTileBatch` that is true only where rows not yet held would pass the cap. The log prints no vertex total.
3. *Is the sentence true where shown?* **Yes, both parts.** Parts of the view were cut, 115 tiles wait, and there is no headroom.
4. *Does Cancel stand as before the piece?* **Yes, not new.** The button follows tracked tiles through `syncScanLiveness`, which the range does not touch. The same log's control starts show it at rest before any press ("at rest before Apply": in flight 0, queued 88, `filterCancel` true). The tester's third-start report at a0dc4da81 shows the same paused sentence at rest, with 87 or 88 queued.

**The driver's change.** Read from the patch scripts.
- From `w-17-drive.mjs`: only the two places of Amendment 2. (a) The gate asks for a named tile. (b) The second press falls during the fill; §5's line is printed again; a start whose second press was not made is void.
- From the run of record's driver there is more: paths, the Part L start, and the one printed line. Each is ordered, by ADV-2026-12-25-09 item 4 (i) and by section 5.
- Hash before: c51d701e2ecc772025319ca85e497698381f56b07769cf1748d1191a4764cbcb (Amendment 2). After: ddd347a48f12cc1684f50e50db50eb3309fb62a17bcd38cc138226dfb893c92f, by the worker's report. I have no tool to compute either.

**R2 and R3.** R2: three valid in six starts (one in `w-34`, two in `w-38`); all end complete, nothing queued, Cancel gone. R3: zoom out two in six, move of 60 in 100 one in four, second press two in three; the valid ones end complete. Three things to keep in view:
- Four void zoom-out starts were read while still filling, so their ends were not seen.
- In both valid second-press starts the second press named no tile. The app therefore does not show a second stopped tile with rows; K5 does.
- `w-34` prints "VOID" for its valid R2 start, by the old gate. Amendment 2 explains it.

## 3. ADR-028

- **Amendment 3, first reopen condition:** answered. The run of record showed a move that did not end the state. At the head the same move ends it (R2).
- **Amendment 2 (a):** kept, and now true of the plans after a press. **(b):** both definitions are unchanged. **(c):** kept; `hasPlanned` still falls at the press, and the record holds the tile past the next plan.
- **Principle 7:** better kept. Filling resumes, and Cancel does not stand over a hold that a press alone made.
- **`relinquishFill`** is still the one place where the rule of a Cancel lives.
- **`tilesEndedShort`** still means one thing: the last stream of this tile that ended or was stopped brought no clean end. It has two writers and one meaning.
- **No new ADR.** A dated note is enough. ADR-006 class 1.

## 4. The human's sentences, from the built code

"P+M" is a press that stopped a tile with rows, then a plan whose view holds it.

| Sentence (short) | No longer shown | Newly or sooner | True there, by |
|---|---|---|---|
| budget line, plain | after P+M where the budget cut nothing | nowhere; in order 9 later than before | `isTileCutShort`, trimmed batch |
| with "Filling is paused …" | same, near the cap | order 9, tiles waiting | true: latch by a cut, `hasHeadroom` false, queue held |
| with "… the render budget is full …" | order 5; 10 and 11 with nothing queued | order 9, nothing waiting | true: latch by a cut, nothing tracked |
| "Showing all features in view. …" | nowhere | orders 2 to 6, and 18, 19, 21, which the table gives "as 2" or "as 6" | true: `isFillComplete` |
| "… some areas were not loaded …" | nowhere | orders 11, 17, 20 | true: a cover tile not whole, truncated or unplanned |
| "… part of this view failed to load …" | nowhere | order 10 | true: `failedCoveringTerminals` |
| "Filling stopped …" and the first-load one | only where an idle button stood through a press alone | nowhere | — |
| the empty line | nowhere | while the view fills | true: `candidate-fill-progress` |
| the old arm, the line with a total, the load-failed lines | no change | no change | — |

This is the form's table.
- **Sentences shown where untrue: 0.**
- **Changes section 2.4 does not list: 0.**
- **Words that need changing: 0.**

One precision, not a change: section 2.4 says that after the piece no idle button stands. Over a true cut (order 9) one still stands, as before. A press there shows the stopped sentence, which is true (D5).

## 5. The clause tables

**The note at ADR-028 (section 2.8 item 1)**

| Clause (paraphrase) | Verdict | By |
|---|---|---|
| Trigger: at most three asked for, the rest held; the budget named over a view within it | true | run of record |
| Met Amendment 3's first reopen condition | true | ADV-2026-12-25-06 |
| Kept in the record beside failed tiles, not marked on the canvas | true | `relinquishFill` |
| Asked for again as any incomplete tile is | true | `isTileWhole` |
| Not complete before a clean end | true | `onTerminal`, K3 |
| A Cancel alone does not set the latch; (a) holds of later plans | true | `anyPartialInView`, K1 |
| Supersedes the two latch paragraphs of 2026-12-22 | true, rightly named | both count a tile stopped before its end |
| The latch counts those cut at the budget, none for a user's stop alone | true; the two callers of the mark not named | `markTilePartial` callers |
| Supersedes the Cancel note's passage on a tile that had delivered rows | true, rightly named | its "What is left" |
| The latch still counts a budget cut, also through a Cancel | true | K4 |
| Stop, protection, cover, drain rule, words as before; when some show changes | true | the range |
| **What is left: the cut tile keeps the latch "while it is in view"** | **untrue as an absolute** | the mark goes at `markTileComplete`; the next plan then lowers the latch |
| Without headroom nothing, with it at most three | true | `onCameraChange`, `drainQueueIfRoom` |
| Class 1, no wire change, no performance claim; comparisons declare it | true | — |
| Reopen, both conditions | true, and testable | K1, K3 |

**Against the notes on main.** In the first of 2026-12-22, only the latch paragraph is superseded. In the second, its latch paragraph is widened from failed tiles to every tile a user stops; its last sentence, that a mark already carried stays and is counted, is still true. In the note of 2026-12-26, two sentences on later plans fall: the one that names the case, and the one that says such a plan is not said to fill its view. No other sentence of ADR-028 is left untrue.

**The note as I would write it** (two places differ: the latch clause and "What is left"):

> **Trigger.** After a Cancel had stopped a tile that had delivered rows, a move or a zoom that kept that tile in view asked for at most three tiles and held the rest, and the status named the render budget over a view within it. That met Amendment 3's first reopen condition. **What changes.** A tile stopped by a Cancel is kept in the session's record of tiles that ended short, beside those whose stream failed, and is no longer marked as cut short on the canvas. It is asked for again as any incomplete tile is, and the view does not read complete before a stream of it has ended clean. A Cancel alone therefore no longer sets the over-budget latch, and Amendment 2 (a)'s sentence that future planning is unaffected holds of the plans that follow a Cancel. **What it supersedes.** The latch paragraphs of the two notes of 2026-12-22: of the resident tiles the round's membership covers, the latch now counts those cut at the budget, by a trimmed batch or by the session's own stop for the budget, and no tile for a user's stop alone. The session marks one thing more, the first look when it ends at its row limit; that mark stands under the look's own key, which no membership covers, so the latch does not count it. And, in the note on a Cancel that drops a waiting view, what it says of a tile that had delivered rows when a Cancel stopped it. **What does not change.** The latch still counts a tile that the budget cut, also through a Cancel. What a Cancel stops, the protection, the cover, the drain rule and the words of every status sentence are as before; when some of them are shown changes. **What is left.** A tile that the budget cut keeps the latch set while it is in view, also in a later view that needs less, until a new stream of it has ended clean with nothing cut and the view is planned again: without headroom nothing is asked for, with headroom at most three tiles are, and the rest waits. The node `an-area-cut-at-the-render-budget-is-not-asked-for-again-while-it-stays-in-view` holds it. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **Reopen.** An over-budget status after a Cancel over a view in which the budget cut no tile, or a complete status over a tile that a Cancel stopped and no later stream finished, reopens this as a defect.

Clause check of my two changes:
- Trimmed batch: `addBatch(tileKey, toAdmit, trimmed)`.
- Own stop: `onTileSuperseded` with `budgetCancelledTileKeys`.
- First look: its `onTerminal` at `UNTILED_FIRST_LOOK_ROW_LIMIT`; `anyPartialInView` tests membership.
- Until clean and planned again: `markTileComplete` needs `allUntrimmed`; only a plan or a new load lowers the latch.

These are not the human's words. The note is the advisor's to fence.

**The walkthrough**
- **Row L3: true again, and it reads differently from the base.** Same file and arm, one start each. Base (`w-19`): 10160 features stay, 26 of 160 regions drawn. Head: 19110 features, 39 of 160. At the head the fill then meets the true budget line with the paused ending; the row does not deny that.
- L1, L2 and L4 to L9 read the same. No row is edited; no new Part.
- **`amendment-3-draft.md`:** each sentence on the eight starts is true against `w-47-W-base.log` and `w-50-W-head.log`: "no press" in all eight; `areaRows` 0 and 10000 first-look rows at the head; no such count at the base. Item 4's numbers match the R2 and R3 logs. It says plainly that the starts say nothing about a press on that file. The report it cites must be filed in the same commit (D6).

**`KNOWN-LIMITATIONS.md` at HEAD**

| Item | At HEAD |
|---|---|
| 7 | true after a press; as a rule still untrue in section 2.5's first case, which this piece neither makes nor mends |
| 56 | true; after such a press it was not, before |
| 64 | true, untouched |
| 68 | true; its source comment on the look's mark still holds |
| 107 | true after a press again |
| 113 | true; its Cancel clause is untouched |

**The comments, places 1 to 6**

| Place | Says what the code does |
|---|---|
| 1 doc of `relinquishFill` | yes |
| 2 the loop's comment | yes |
| 3 doc of `tilesEndedShort`, and beside `isTileResident` | yes |
| 4 docs of `isTileCutShort` and `applyTileViewportContext` | the second yes; the first leaves out one case (D1) |
| 5 `TileResidencyAccessor.isTileResident` | yes |
| 6 beside `tilesEndedShort.clear()` | yes |

**Anything else made untrue: nothing found.** Searches: "durably partial", "stopped before its/their end", "user-stopped", "render budget", `markTilePartial`, `tilesEndedShort`, `isTilePartial` in `frontends/shell/src`; the first four in `docs`; "Cancel", "render budget", "cut short", "stopped before" in `KNOWN-LIMITATIONS.md`; "Cancel", "Filling stopped" in the walkthrough and `e2e/README.md`.

## 6. What is left

**The first point of section 2.5 holds.** `addBatch` or `onTileSuperseded` sets the mark. `applyTileViewportContext` reads it through `isTileCutShort` for each resident tile in the membership, and `fits` falls. `setOverBudget(true)` follows; `drainQueueIfRoom` returns under the latch, and `onCameraChange` skips new candidates unless there is headroom.

**What the piece changes of that node: nothing.** Mark, latch and drain are as they were. It only removes the second way into the same state, a press alone.

**For the larger map's form:** with this piece, an enlargement after a press and a move meets no latch that a press alone set; only a tile the budget cut can set it.

## 7. Section 8 and section 1

**Sights 1 to 10:** all clear by reading. Sights 3 and 4: the one budget line, with tiles waiting, stands over a cut that its log proves. Sight 8 is clear once the note is fenced with answer 5's "What is left". Sight 10: section 2.4 lists every change.

- **C1:** may be said (K1, R2).
- **C2:** may be said (K1, K2, R2).
- **C3:** may be said (K3, `isFillComplete`).
- **C4:** may be said (K4; no canvas write is left in `relinquishFill`).
- **C5:** may be said on R2 and R3, on the one file, where the budget cut nothing.

## 8. The human's three rules

- **Opening a tool leaves the map where it is:** not touched. No line moves the camera.
- **Scrolling leaves closed controls alone:** not touched. No control changes.
- **An operation names its records beside its button:** not touched. Cancel takes no records.

## 9. Posture

Posture (a): changes nothing. No grant, socket, credential or outside effect of docs/09 is met.
Posture (b): changes nothing. The same requests go over the same admitted channel, at most three at once. ADR-019 is Proposed and ADR-020 Accepted; neither is touched.
Posture (c): changes nothing. The page makes the same calls; no command and no file of `capabilities/` is in the range.

## Findings

No Correctness, Evidence or Architecture finding blocks.

- **D1, Documentation, not blocking, before the merge.** `isTileCutShort` in `tileResidentSet.ts`: "True for the partial mark alone: a trimmed batch, or a stream the session stopped for the budget before its end." The first look at its row limit is marked too. Whole words: "True for the partial mark alone: a trimmed batch, a stream the session stopped for the budget before its end, or the first look at its row limit (kept under its own key, which no view's cover names, so the latch never counts it). A row lost with its owner does not count here. Its one product caller is the over-budget latch (`WorkingCanvas.tsx`)." Not the human's words; no re-gate.
- **D2, Documentation, not blocking, before the merge.** The note's "What is left" and its latch clause: words in answer 5. The text is not in the range yet.
- **D3, Evidence, not blocking.** Under mutation KB, K5 goes red on a line that begins "setup:" (its OBSERVED comment in `candidateArmSession.failedTile.test.tsx`). Section 4.3 does not count such a red. K1, K3 and the renamed test go red under KB on assertions, so the claim is covered. For the closing amendment: "K5's red under KB is at a set-up line and is not counted; K1, K3 and the renamed test carry KB."
- **D4, Documentation, not blocking.** For the closing amendment: "`armSessionWithOutstandingTileWork` takes an optional view, its default the old one; mutation KC also reddens F9, which section 4.3 did not predict."
- **D5, Documentation, not blocking.** For the closing amendment: "Section 2.4, the row of the stopped sentence: over a view the budget truly cut, the button still stands with nothing running, as before the piece."
- **D6, Documentation, not blocking.** File the report that Amendment 3 cites in the commit that adds Amendment 3.

## To the advisor

1. The note, answer 5, to fence: two places differ from section 2.8.
2. D1's words.
3. The three sentences for the closing amendment: D3, D4, D5.
4. The sentence for the larger map's form, answer 6.
5. Nothing on the human's sentences: all three counts are 0. The Cancel button in the start on the walkthrough's file is not new.

## Files read

**Whole:** the diff, numstat and log; the form with Amendments 1 and 2; `amendment-3-draft.md`; ADR-028; ADR-006; docs/09; ADV-2026-12-25-01, -06, -09 and ADV-2026-12-26-15; the architect's form gate; the third-start tester report; the two driver patches.
**In part:** `candidateArmSession.ts`, `WorkingCanvas.tsx`, `tileViewportStreamManager.ts`, `tileResidentSet.ts`, `tileIngest.ts`, `residencyStatus.ts`; the two changed test files; `KNOWN-LIMITATIONS.md` (the six items and searches); walkthrough Part L; docs/01 (principles 7 and 8); the headings and status lines of ADR-019 and ADR-020; the reviewer's form gate (verdict and headings); the logs `w-19`, `w-34`, `w-38` to `w-42`, `w-47`, `w-50`, by search; the worker's report, as a lead.
**Not read:** the mutation logs, so I take the reds from the OBSERVED comments and the worker's report; the pictures; the rest of the shell's tests; the other build gate.

REPORT PATH: state/consults/gates/2026-12-26-after-a-cancel-a-move-fills-the-view-build-gate-architect.md

No call was refused.

---

**Filed by the custodian as the architect gave it, unchanged. It answers the four questions of ADV-2026-12-26-15 item 1 on the one start on the walkthrough's file.**
