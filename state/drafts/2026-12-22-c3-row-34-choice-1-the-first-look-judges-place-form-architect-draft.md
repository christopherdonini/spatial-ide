ROW 34 CHOICE 1 STOPPED AT c425292e, FORM NOT DRAFTED: item 3's claim holds by reading no: it fails where the new view's tiles are asked for and room is made by eviction, and where the cut row's tile gave a row up to an owner that is then let go (lead B); it also fails after a failed tile stream (lead A), and by a third way not named before, called lead C here; all of these are on main today; leads A or B made reachable by it yes: both, only on a reissue where the camera moved while the first look ran; files, lines, tests, mutations, gates, timed series, shared file, posture: not given, no form; open points 4

The brief says to stop at this point, so parts 3 and 5 of the form are not written. What follows is item 1, item 2, what the advisor needs in order to choose, and the three node questions, which the ruling's item 8 orders whatever happens to the form. Everything here is by reading. I ran nothing.

`S/` means `frontends/shell/src/`.

---

## 1. The ruling's item 3, way by way

**Why main and choice 1 give the same answer here.** The complete sentence needs `hasPlanned` (`isFillComplete`, `S/residency/candidateArmSession.ts`), so a plan must have run. Every plan sets the flag again from `fits`, whatever it was (`handleViewportChange`). Choice 1 only changes whether the first look's cut raises the flag. So once a plan has run after the look's last cut, the two behave the same. Each failure below is therefore on main today as well.

**The plain chain holds.**
- The camera change sets `pendingViewportChange`, so nothing reads as settled.
- The debounced `handleViewportChange` calls `manager.onCameraChange`. It asks for every covering tile that is not complete.
- Rows arrive through `ingestTileBatch`.
- Complete is sent only when nothing is tracked and every covering tile is complete.

| Way | Holds? | Why |
|---|---|---|
| Tiles asked for, with room | **No**, where the room is made by eviction while a tile streams (lead B), or where the move comes while tiles are still loading (lead C). Otherwise yes for the first move. | See the traces below. |
| Tiles asked for, budget full | Yes | The tile's trim raises the flag, marks the tile partial and cancels it. This path is untouched by choice 1. The over-budget sentence shows. |
| A covering tile that already completed | Yes, if its completion was honest. No, if it completed through A, B or C. | If its row's owner is let go later, the tile is marked partial. Its stream has ended, so nothing clears that mark. |
| The cut row's tile gave a row up to the first look | **No** (lead B, with the first look as the owner) | If the first look is evicted, the tile is marked partial. The tile's own `Completed` then clears the mark. |
| The untiled path | It never says complete, but it does not meet the claim's first half | With no plan, complete is never sent. In a file with no usable covering column, every tile query is refused at the mint (`NoCoveringBbox`; `build_sql` in `engine/src/stream.rs`, `viewport_query_mint` in `kernel/src/skp.rs`). `onTileDropped` then settles the view as partial. The user reads the "some areas were not loaded" sentence, which is neither the rows nor the over-budget sentence. It is honest. |
| A view restored or set before the look's terminal | Same answer as the first way | `applyView` gives a shown box before the first batch. A camera change before a frame exists returns `"no-frame"` and plans nothing. The terminal then plans the shown box, or the pending change does. |

### Lead B, traced on item 3's own subject: one move, on a first open
1. The first look cuts row c, which lies outside the fit view. A larger row earlier in the same batch did not fit, and `trimBatchToVertexBudget` cuts everything after the break.
2. The look ends and the fit view is planned. Tile A covers the fit view and reaches beyond it. A delivers c, which fits. A completes and owns c.
3. The view moves onto c. Tile T covers it and A does not. T's first batch carries c, and `addBatch` drops it as a duplicate and records T as a suppressor.
4. A later batch, from T or from another tile in view, does not fit. `ingestTileBatch` evicts A. c leaves the set. T is protected, so `evictTile` marks it partial and does not evict it. The batch now fits and is not trimmed.
5. T ends `Completed`, and `allUntrimmed` is still true. The manager's `onTerminal` in the session calls `markTileComplete`, which clears the mark with no check.
6. Nothing is tracked. **The complete sentence is sent, with c in view and not drawn.**

A tile stream of more than one batch is ordinary: the engine's first batch aims at 64 KiB (`FIRST_TARGET_BATCH_BYTES`) and later ones at 1 MiB (`TARGET_BATCH_BYTES`). If another tile's batch does the evicting, T needs only one batch.

### Lead A, traced on the same subject: two moves
1. T delivers one untrimmed batch without c, then fails. The user first reads the "part of this view failed to load" sentence, which is honest.
2. A second move inside T clears `failedCoveringTerminals`. T is resident and not partial, so it is not asked for again.
3. **Complete is sent, with c missing.**

### Lead C, new: a move while tiles load, with no budget involved
1. Tiles A and T are both in flight. Row r lies across their shared edge. A delivers r first, and T's first batch gives r up.
2. The view moves so that A is out of it and T is still in it. `onCameraChange` cancels A. The session's `onTileSuperseded` calls `canvas.clearTile(A)`.
3. `clearTile` calls `evictTile(tileKey)` with **no protected set**. The cascade therefore evicts T whole, with every row of its first batch, although T is in view.
4. The manager still tracks T as in flight, so T is not asked for again.
5. T's next batch creates a fresh entry that is not partial. `allUntrimmed` is still true, and T ends `Completed`.
6. **Complete is sent, with all the rows of T's first batch missing.**

If T sends no further batch, no entry exists and the view settles as partial, which is honest.

- Lead C needs only a pan during a fill and one feature across a tile edge. By reading it looks the easiest of the three to reach.
- I found no test that drives `clearTile` with a suppressor in view, and `governance/PLAN.yaml` has no match for the terms I searched (`markTileComplete`, "sticky-partial", "cascade evict", "straddl"). That is a search, not proof that no node covers it.
- It also goes against ADR-028 Amendment 3's rule that a tile in view is protected. The rule's kept exception, the owner cascade, is to mark the tile partial, not to blank it.

---

## 2. Leads A and B against choice 1: yes, both

**Where.** Only on a reissue (an Apply, a Clear, the Colour-by refill or Recover) where the camera moved while the new first look was still streaming. On a first open there is no grid frame before the look's terminal, so no tile exists yet.

**Correction to my first report.** It said that case 1's flag always clears at the first look's terminal. That is true only when no plan ran during the look. If one ran, the terminal only calls `emitResidencyStatus()`, and the flag stands until the next camera change.

**Lead B.**
1. During the look, one move loads A, and a second move leaves A and covers T. T gives r up to A.
2. A batch of the look does not fit. A is evicted and T is marked partial. The look's batch is still trimmed, and its cut rows all lie outside the view.
3. T ends `Completed` and the mark is cleared. Then the look ends.
4. **Today** the look's flag is up, so the over-budget sentence shows. **With choice 1** no flag is up, so the complete sentence shows at once with r missing.

**Lead A.**
1. During the look, T fails after one batch. A second move inside T clears the failure record, and T reads as complete.
2. A later batch of the look is cut wholly outside the view.
3. **Today** the flag goes up again and the over-budget sentence shows at the look's end. **With choice 1** the complete sentence shows.

Lead C is uncovered in the same way.

In all three, today's cover is an accident and lasts only until the next camera change, when `fits` clears the flag on main too. Choice 1 brings the false sentence forward. It does not create the missing rows.

---

## 3. What the advisor needs in order to choose

**Route 1, which I recommend: the leads' repair goes first, then choice 1 as ruled.**
- The leads are worse than row 34 by the ruling's own item 4, they are on main now, and lead C needs no full budget.
- After the repair, item 3's claim can be true and its test can pass. Before it, an honest test of item 3 is red for a reason choice 1 does not touch.
- B and C have one cause: a tile that is still streaming loses rows from the set, and its proof of completeness (`allUntrimmed`) is not voided.
- A's cause is separate: a stream that fails after delivering rows leaves its tile reading as complete.
- **One trap for A.** Simply marking the failed tile partial is not enough. `anyPartialInView` then makes `fits` false at the next plan, the flag goes up, and the user is told it is the render budget when it was a failure. By reading, a tile partly loaded when the user presses Cancel already does this at the next move.

**Route 2: choice 1 now, narrowed by one condition.**
- The first look's cut is judged by place only while `hasPlanned` is false. After a plan it raises the flag as today.
- By reading, this cannot bring the complete sentence out anywhere it is hidden today. Complete needs a plan, and that plan sets the flag again. At the first plan of a generation `fits` is true either way, because no tile exists yet to be partial.
- It ends case 1 on a first open, and on a reissue where the camera does not move during the look.
- It leaves the longer-standing false sentence: a camera move during a reissue's look.
- Item 3's claim would have to be restated as "choice 1 adds no way to the complete sentence with rows missing". The absolute claim stays false until the leads are repaired.

**Route 3, not advised: choice 1 as ruled, now.** Part 2 is the reason.

---

## 4. The three questions for the node

1. How often does either case of row 34 occur on real files?
2. In what batches and row order does the engine send a first look, and so how often do its later batches lie outside the view its first batch set?
3. How long does the false over-budget sentence of case 1 stay on screen at real speed?

---

## 5. Open points for the advisor

1. Route 1, 2 or 3.
2. **Lead C is not in the tester's probe**, which covers A and B. Should it be added? The six steps in part 1 are the sequence. It needs two tiles in flight, one row across their edge, a second batch for the tile that stays, and no vertex cap.
3. If route 1 is taken: are B and C one piece and A another, given their two causes? The ruling's item 6 allows one piece at a time on the status path.
4. Item 3's words need one more ending under any route. A file with no usable covering column shows neither the rows nor the over-budget sentence, but the honest "some areas were not loaded" sentence. I suggest that the claim read, in substance, "never the complete sentence with rows missing", with any honest incomplete sentence allowed.

---

## Files read again, in the reader at c425292e

**Whole**
- `D:/wt-data/r34-1222/ADV-2026-12-22-04.md` (outside the reader)
- `S/canvas/tileIngest.ts`
- `S/residency/residencyStatus.ts`
- `S/canvas/tileResidentSet.ts`

**In part**
- `S/residency/candidateArmSession.ts`: from the status fields to the end of the file, except the last lines of `ingestAndMaybeEstablishFrame`
- `S/streaming/tileViewportStreamManager.ts`: from the class fields to the end
- `S/canvas/WorkingCanvas.tsx`: from the end of `pushBatch` through `applyTileViewportContext`, and `protectionSetFor`, `anyPartialInView`
- `S/App.tsx`: the candidate session's construction
- `S/canvas/tileGrid.ts`: the cover functions
- `engine/src/stream.rs`: `build_sql` up to its covering check, and the batch-size constants
- `docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md`: Amendment 3 and the two appended notes

**By search only**
- `engine/src/dataset.rs`, `kernel/src/skp.rs`, `governance/PLAN.yaml`, `KNOWN-LIMITATIONS.md`, and the callers of `evictTile` and `clearTile`

**Not read for this report:** which bounding box the filter path hands to `reissueUnrestricted`. It does not change the answer, since complete still needs a plan.

**Files changed:** none. **Commands and tests run:** none.

REPORT PATH: state/drafts/2026-12-22-c3-row-34-choice-1-the-first-look-judges-place-form-architect-draft.md

No call was refused.

---

*Custodian's filing note (2026-12-22): the architect's report on row 34's choice 1, whole as it arrived, its lines without the two-space indent the message frame adds (12571 bytes, sha256 da95d29bdc6757990fe296367c33682f2975a865649150fb55771fe0cc3f3316). A stop, by ADV-2026-12-22-04 item 3, and not a form: nothing is built from it. All of it is by reading; the three leads it names are probed before anything is drafted (ADV-2026-12-22-07).*
