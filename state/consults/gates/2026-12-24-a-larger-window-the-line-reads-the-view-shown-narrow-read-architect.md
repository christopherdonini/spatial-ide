VERDICT: PASS WITH NOTES — the larger window at 0583e0a42, architect's narrow read: F1 closed yes; orders tried 14, open 0; V20 decidable yes; clauses of the ruled words untrue 0; anything else in the diff no; posture (a) changes nothing (b) changes nothing (c) changes nothing
cut/the-line-reads-the-view-shown @ 0583e0a42b18f7b5d6fe4695cee23233651511b8

Correctness: closed. Evidence: closed for the code; R6 and R7 are still to run. Documentation: one item to fix before the merge (N3), comments only. Everything here is by reading. I ran nothing and computed no hash.

# 1. F1

Closed in every order I could build from `candidateArmSession.ts`, `tileIngest.ts`, `tileResidentSet.ts` and `WorkingCanvas.tsx`.

"Check one" is the line before `pushTileBatch` in `ingestAndMaybeEstablishFrame`. "Check two" is the line after it. "By cover" means that `shownViewIsPlanned` has only `coverContains` left, so a larger map past the cover reads the not-loaded sentence, and inside the cover the sentence is as before.

| # | Order | What the terminal and the reader judge | The line at the larger size |
|---|---|---|---|
| 1 | Let go before the first batch | Nothing held yet, `untiledRowsSeen` is 0; an ordinary look | Complete only if every row is held |
| 2 | Between two batches, by a stopped tile's cascade (`clearTile`, `evictTile`) | Check one at the next look batch; `lookDeliveredAll` false | By cover: not loaded |
| 3 | Between two batches, by another tile's batch that needed the room | Check one at the next look batch | By cover: not loaded |
| 4 | By the look's own batch, its own entry evicted as last resort | The entry stands before and after; check two, through `evictedTileKeys` | By cover: not loaded |
| 5 | By the look's own batch, which evicts a tile and cascades onto the look | `actuallyEvicted` names the look; check two | By cover: not loaded |
| 6 | Let go, and no later look batch, then a clean end | `lookDeliveredAll` true, but no entry and rows seen above 0, so both halves of the exemption are false | By cover: not loaded |
| 7 | Let go after the look's end | As 6; nothing makes the entry again | By cover: not loaded |
| 8 | An earlier batch cut whole, so no row was counted | See below | By cover: not loaded |
| 9 | A batch cut in part, then the entry let go, then a later batch | The partial mark is lost with the entry; check one or two is set | By cover: not loaded |
| 10 | A batch whose rows are all held by tiles, then a cascade | Counted through `duplicatesDropped`; then as 2 or 6 | By cover: not loaded |
| 11 | A reissue in between | Count, flag and `lookDeliveredAll` are cleared before any await; the old look's batches and terminal are dropped by generation | Judged by the new look alone |
| 12 | A failed look | Kind is not `Completed`: false | The failed-load sentence, or by cover after a later plan |
| 13 | A Cancel | `wasCurrent` false: stays false from the reissue | The stopped sentence, or by cover |
| 14 | A row lost with its owner while the look is protected | `lostIds`: `isTileComplete` false until a tile brings the row back | By cover until then |

**Order 8, my own answer first.**
- `addBatch` with the trimmed mark makes an entry with no vertices and `partial` set.
- `ingestTileBatch` offers for eviction only keys with net vertices above 0. The entry suppressed no row, so no cascade names it. `clearTile` is called only with a tile's key. `applyTileViewportContext` finds nothing to evict while the total is within the ceiling.
- So the entry stays, resident and partial, until a reissue. Both halves of the exemption are then false.
- If a later batch brings rows, the mark stays and the two checks also start to apply.

The reviewer's check 2 reaches the same answer by the same steps. We do not differ.

**Can a look now never be called answered, so that the line stays without end at "Showing the map"?** No.
- `lookRowsLetGo` is read in one place, the `lookDeliveredAll` expression of the look's terminal. `lookDeliveredAll` is read in one place, `shownViewIsPlanned`.
- `settledState` takes `hasPlanned`, `pendingViewportChange`, `trackedTileCount`, the running look and the failures. The flag feeds none of these. The plan at the look's clean end and `syncScanLiveness` do not read it either.
- Such a look behaves as a look over 10,000 rows does. A move or a reissue ends the state. The most it costs is caution.

# 2. V20a and V20b

Both are decidable, and each proves its clause of Amendment 2.

- **V20a** isolates check one. The entry is gone before the second batch is pushed, so check two has nothing to report.
- **V20b** isolates check two. The entry stands before the second push. The push evicts it and admits the batch untrimmed, with no over-budget status.
- **Red without the repair, for that reason:** the setup lines hold, the entry reads complete, and the count is under the raised limit. The old code then gives the exemption and the complete sentence at the last assertion. The missing row lies in the larger view, so that sentence would really be untrue.
- The reviewer's own run at 16237d748 and its M20 and M21 show the same, each at the last sentence. I rely on that report for the runs.
- **Limit of V20a:** `clearTile` of the look's key stands in for a cascade. No test drives order 2 or 3 by a real tile. Check one reads only that the entry is absent, so the route does not matter to it. This is a note, not a gap that blocks.

# 3. The words

**The Reopen sentence of ADR-028's note,** clause by clause:
- "at rest over a view that needs a cell outside the last plan's cover": true (`settledState`, `coverContains`).
- "the rows of that generation's first look are not all held": true (`isTileComplete` at the call, `lookRowsLetGo` for losses while it ran, orders 6 and 7 for a missing entry).
- "asked for an area": true (`bbox === null`).
- "was stopped": true (`wasCurrent`).
- "failed": true (`terminal.kind`).
- "reached its row limit": true (`untiledRowsSeen` against the limit).

It holds beside the note's other sentences. It is the reverse of the note's exemption clause, and that clause ("its rows are whole") is now true through the repair. It does not contradict what the note says is left.

**The sentence in the limitation's comment:**
- "let go to make room": true, the budget eviction.
- "or with a tile that was stopped": true, the cascade of a superseded tile.
- "tiles have since brought every one of them back": true as a history.
- "the sentence can still show": true, since the flag stays until a reissue.

**The three comments of F4 and F5:** true.
- The section cites now read 2.2 in the session, 2.3 at `tellSession`, and 2.7 in `residencyStatus.ts`.
- `isFillComplete`'s long comment stands on its own function again.
- The third cause at `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT` is true.

None of these are the human's words; they are the advisor's or the worker's.

**One loose comment, optional.** The line above check one says "(a cascade)". A tile's batch that needed the room gets there too (order 3).
- Old: `its entry is gone (a cascade)`
- New: `its entry is gone (a cascade, or a tile's batch that needed the room)`

Clause check: orders 2 and 3.

# 4. Nothing else in the diff

Two commits, six files. Every changed line falls in one of these groups:
- `candidateArmSession.ts`:
  - the `lookRowsLetGo` declaration with its doc
  - the two checks and the comment above the first
  - the term in the terminal
  - the clear in `reissueUnrestricted`
  - `shownViewIsPlanned` moved with its doc line, code unchanged
  - the section cites
- `candidateArmSession.viewShown.test.tsx`: V20a, V20b, their helper, the row limit's getter and its reset, the records of M20 and M21, and the head comment's exceptions.
- `App.tsx` and `residencyStatus.ts`: one comment line each.
- `ADR-028` and `KNOWN-LIMITATIONS.md`: one line each, the ruled words. The item's own text is unchanged.

I matched the words to the rulings' fences by eye. The reviewer's bounds script did it by bytes.

# 5. F2, F3, F6, F7

- **F2:** closed.
- **F3:** for the closing amendment. The claim that the first-look guard is no longer needed for this sentence rests on reading. The reviewer's N1 confirms that no run supports it, because V18 fails at a setup line. The guard stays.
- **F6:** closed.
- **F7:** for the closing amendment, with the final figures against the base (reviewer's check 1: product 59, tests 1032, session test file 684, in all 1101; class 8). Also the strengthening of V6 and the one inexact commit sentence. If N3 below is taken, the figures must be counted again after it.

F4 and F5 are closed too.

# 6. The reviewer's N3 and N4

**N3: needed, before the merge. Documentation only.** The doc comment names three variables, and the third is now cut off from it.

I do not take the reviewer's replacement words. "None was let go while it ran" is untrue in order 6: the rows are let go while the look runs, no batch follows, and `lookDeliveredAll` is still true. My form moves no code line.

Old, the line above `let plannedBox`:
```
  /** The view last planned, the view the canvas last showed, and whether the first look delivered every row (view-shown form, section 2.2). */
```
New:
```
  /** The view last planned, and the view the canvas last showed (view-shown form, section 2.2). */
```
Old:
```
  let lookDeliveredAll = false;
```
New:
```
  /** Whether the first look delivered every row (view-shown form, section 2.2); never true in a generation where `lookRowsLetGo` is. */
  let lookDeliveredAll = false;
```
The second Old stands once at two spaces of indent. The line in `reissueUnrestricted` has six and is not touched.

Clause check:
- "delivered every row": no area, a clean end, below the limit.
- "never true in a generation where": the terminal's expression carries `!lookRowsLetGo`, no batch of the look is taken in after its terminal, and the reissue clears both.

It can go in the commit that takes main in and renumbers the limitation, after the app runs. It changes comments only, no behaviour, and needs no new gate. It adds one product line, which leaves both product ceilings unreached.

**N4: not needed. No text.** The reviewer's case is a look's row cut for want of room and later brought by a tile.
- `ingestTileBatch` counts only rows not yet held. A cut therefore means that the distinct rows of this generation pass the vertex ceiling.
- So the map cannot hold all of them at once. The item exempts only a load where "the map still holds them all", so its own text already leaves this case out correctly.
- The same holds for the comment's "let go to make room". The route in which the map can really hold every feature again is the stopped tile. The ruled sentence stays true, and I ask for no change to it.

# 7. The app runs

Section 5 is enough, at this head, for the three claims:
- **C1:** the not-loaded sentence at each enlarged step.
- **C2:** 0 requests at each change of size.
- **C4:** the complete sentence back at the first size with 0 requests, and after the small drag with more than 0.

The runs must show the whole sentence, not a part of it, and the request count beside it. R6's file passes 10,000 rows, so R6 does not exercise F1's route or C3. V20 and the C3 tests carry those.

**The optional C3 step:** worth taking as an observation, not a condition of the merge.
- Set it up so that the filter leaves fewer than 10,000 features, well under the vertex ceiling, with no pan after the fit. Then enlarge past the cover.
- Expected: the complete sentence stays, with 0 requests.
- If the not-loaded sentence shows instead, that is too much caution and not an untrue complete sentence. It goes to the advisor and does not fail R6.

# 8. The covering piece P-B

The repair does not change what my topic 11 said. P-B's counted sentence must still stand behind `shownViewIsPlanned`, through `isFillComplete`.

I also asked whether F1's hole can arise for P-B's own statement, which is also taken in batch by batch.
- **By its form, no.** Its section 2.3 protects its key at every plan, and the statement is asked for only after a plan. `evictTile` never removes a protected key, and a row lost with its owner goes to `lostIds`, which the form reads as lost.
- **This rests on that protection alone.** `lookRowsLetGo` covers only the look's key. Without the protection (its test Z2), P-B would need the same two checks for its own key.
- A first look let go by a batch of the statement falls under order 7, so the exemption is off. P-B's form already names this as a case without a test.

# 9. Posture

- Posture (a), docs/09: changes nothing.
- Posture (b), the data plane's admission of a consumer: changes nothing.
- Posture (c), what the page may call: changes nothing.

Ground: the file list. No kernel, engine, protocol or `capabilities/` file is touched, no command is added, and no request is added.

# What I did not read

- `App.viewShown.test.tsx` beyond the diff, docs/09, ADR-019 and ADR-020.
- `words-report.md`. Of `repair-report.md` I read only matching lines by search.
- P-B's form beyond section 2.3 to 2.5 and searched lines.
- Any log of a run. Red and green results are the reviewer's and the worker's, not mine.

# Departures

- Some reads printed more than about 200 lines: the diff, parts of the test file, and the reviewer's report.
- Folder listed by Glob: `state/directives` in `D:/wt/read-main-714fcac7`. One search ran over three files of `frontends/shell/src/canvas` in the piece's worktree.
- I read the reviewer's check 2 only after my own answer to order 8 was made. My answers on N4 and on P-B's own key were made after reading the reviewer's report.

REPORT PATH: state/consults/gates/2026-12-24-a-larger-window-the-line-reads-the-view-shown-narrow-read-architect.md

No call was refused.

---

*Filed by the custodian: the architect's narrow read of the larger window at the repaired head, with a verdict (ADV-2026-12-24-07 item 5), whole, as it arrived (13804 bytes, sha256 96cccd695fb546ef54647385e341e1f98ff8c14afc47f1d9c789f105d4bd4bff). It closes the FAIL of the same reader's build gate at 16237d748. The words of its N3 go in with the commit that takes main in.*
