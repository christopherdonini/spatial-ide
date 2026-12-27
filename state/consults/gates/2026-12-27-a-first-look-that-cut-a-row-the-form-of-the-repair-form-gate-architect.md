VERDICT: FAIL — the form of the repair of a first look that cut a row, form gate, architect: term right yes; orders left open 0; exemptions lost 0; tests buildable 3 of 3; mutations red as named 2 of 3; blocking findings 1; posture (a) changes nothing (b) changes nothing (c) changes nothing.

Read: the draft form (sha256 a17c3035, as named in the brief) against the code at c851b042. By reading only; nothing was run. **The one block is on words** (F1). No code decision is in question. The words are not the human's, so the custodian applies the fences below with no re-gate.

## 1. The term: right and enough

**Sets, clears, reads**
- `lookRowsLetGo` is set in two places in `ingestAndMaybeEstablishFrame` and cleared only in `reissueUnrestricted`.
- It is read once, in the look's `onTerminal`, for `lookDeliveredAll`. That is read once, in `shownViewIsPlanned`.
- An earlier look's late batch is dropped by its generation, so it cannot set the mark for a newer look.

**Orders in which a row was lost and the exemption still stands: none found**
- Cut: the new term sets the mark before the look's end can be read.
- Entry gone between two batches, or by the look's own batch: the two conditions of today.
- Entry gone after the end: absent with a count above zero, so refused.
- A duplicate lost with its owner: the entry goes too, or reads incomplete by `lostIds`.
- A batch that cannot be read: by the earlier page, the look does not end `Completed`.

**Orders in which nothing was lost and the exemption goes: none found.** Over budget means that a row not held was cut:
- **With a grid:** the verdict is taken again after eviction, on rows with no owner. Such a row does not fit, so the trim stops at one.
- **With no grid:** the same, because the total never passes the constant cap. Something new must then have pushed it over.
- **An entry's own rows:** they have an owner and cost nothing.
- **One precision:** "not already held" is judged after this batch's evictions. A row whose owner was let go for this batch and is then cut counts as cut, and it is truly lost.

## 2. Section 0's one line: true, but not the only thing

- **The filter** covers `ingestTileBatch` alone.
- **`applyTileViewportContext` has no such filter.** Byte-copied from `canvas/WorkingCanvas.tsx`, in that method: `residentTileKeys: tileSet.residentTileKeys(),`. Only the budget keeps the entry there: it evicts when the total is above the cap, and no admission leaves it there.
- **The mark** stays because `clearTile` and `markTileComplete` get grid keys only.
- **"Without a sign" is too strong.** Taking the whole filter out already turns a standing test red (section 3). See F2.

## 3. The tests

- **T3: buildable.**
  - A cap of 300; the look's one row of 400 vertices is cut whole.
  - Tile 5:5 then comes with 100, and a tile's row of 400 after it.
  - 5:5 goes, the batch is still over budget, and so the loop over reserved keys is reached.
  - The membership given must not name the look's key, or the plan skips it for another reason. Add that as a set-up line.
- **M1:** red for T1 and T2 as named. It is main's state, already recorded.
- **M2:** red for T3 as named, and not for T3 alone. "C-3 fix, note 2: a tile is counted at what its eviction frees net of the batch's rows it owns" goes red too. Tile 9:9 nets zero, lies farthest and would be let go first. See F3.
- **M3: by reading, no standing test goes red.**
  - Only V2 and V9 hold the exemption at a larger map, and neither cuts a tile's batch.
  - The other session files give the canvas a stub for `onViewShown`, so the exemption is never asked there.
  - It is worth its place, as the only guard of section 8 item 2. Plan the extra test now.
  - The tile's cut must come **while the look still runs**, after a reissue. The mark is read only at the look's end, so a later cut proves nothing. See F4.

## 4. Claims, stops, ceilings

- **C1 is wider than the code (F1).** A look can cut a row, and the window then grows inside the planned cells. The complete sentence rightly stays: `coverContains` answers before the exemption is asked. Ordinary use of a heavy file can reach this, and T1 and T2 test only past the cover.
- **C2** holds by reading. V2 and V9 show it.
- **C3** is already true of the whole filter (F3).
- **Stops missing:** a mutation M1 or M2 that is not red as named; T3 red at the base; a way found by which the app reaches the order (ADV-2026-12-27-12 item 2).
- **Three files:** enough.
- **125 lines: too tight.** T1 and T2 use 48 of the 75. Their mutation notes and M3's test (about 25) pass it. I advise 95 for that file, 14 for the session (F5), 40 as it is: 149 in all.

## 5. Pull request 505

It does not alter V21's order or any set-up line, by reading.
- Its product change is the latch's second condition in `applyTileViewportContext`. That matters only with a cut grid tile in view.
- In T1 and T2 no planned cell meets row 1, so no tile delivers a row. The look's key never counts as a cut tile.
- In the inside order the flag is raised at the cut and falls at the look's plan, before 505 and after it.
- The mark, the exemption and the filter are the same in both trees. The three comment lines that the branch changes stand unchanged.

## 6. Comments

- **`lookRowsLetGo`:** incomplete with the change. The form names it.
- **`lookDeliveredAll`:** stays true, but should name the cut. The form names it.
- **The line at the condition:** named.
- **Missing from the form: `untiledRowsSeen`.** Its doc says that the count holds every row sent, before any trim. It does not: cut rows are left out. It calls that harmless because the entry is partial by another route, which is the assumption T1 and T2 break. After the change the mark makes it harmless (F5).
- **`tileIngest.ts`, `tileResidentSet.ts`, `tileIngest.test.ts`:** none becomes untrue.
- **`candidateArmSession.viewShown.test.tsx`:** three header lines, all changed by the branch. The form says two (F6).

## 7. The constitution

- **ADR-028: no note needed.** The note of 2026-12-24 on the view shown already asks that the look's rows are whole. The change brings the code to that text.
- **No other ADR is touched.** ADR-006 class 1, no wire change, no docs/08 claim, one seam already in use, no new `pub` item.
- (a) docs/09: the piece changes nothing.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): the piece changes nothing.
- (c) What the page may call, its commands and capabilities/: the piece changes nothing.

## Findings

**F1, Correctness, blocking (words): C1, and the same slip in section 2.**

OLD
```
- C1. A first look of which a batch lost a row for want of room never lets a larger map keep the complete sentence, whatever becomes of its entry afterwards.
```
NEW
```
- C1. After a first look of which a batch lost a row for want of room, and until a new first look is asked for, the complete sentence does not stand at rest over a shown view that needs a cell outside the cover of the last plan, whatever becomes of the look's entry.
```
Clauses:
- "until a new first look": cleared in `reissueUnrestricted` alone.
- "at rest": the drag and its 120 ms are declared.
- "needs a cell outside the cover": `coverContains` false.
- "whatever becomes": the mark does not read the entry.

OLD
```
a look that lost a row leaves its entry partial, and the larger map already reads that some areas were not loaded.
```
NEW
```
a look that lost a row leaves its entry partial or gone, and a map that needs a cell outside the planned cells already loses the complete sentence. Inside those cells the sentence is judged by the tiles, before and after.
```
Clauses: "partial or gone" is link (b) of the earlier page; "loses" is `isFillComplete` false; "judged by the tiles" is its loop over the cover.

**F2, Documentation, before the commit: section 0.**

OLD
```
so the first look's entry, emptied by a cut, stays and stays marked partial. That filter was written for another purpose, the count of rows already held. A later change to it would open the fault without a sign.
```
NEW
```
so the first look's entry, emptied by a cut, stays and stays marked partial. Two more rules help: `applyTileViewportContext` has no such filter, but lets an entry go only when the map holds more than its budget, which no batch leaves behind; and the calls that clear one tile or its mark are given grid tiles only. The filter was written for another purpose, the count of rows already held. A later change to any of the three could open the fault; T3 holds the filter alone.
```

**F3, Documentation, before the commit: C3 and M2's row.**

OLD
```
- C3. The filter named in section 0 has a test that fails when it goes.
```
NEW
```
- C3. A test fails when an entry of the first look that a cut emptied is offered for eviction. (The filter as a whole already has one, "C-3 fix, note 2", which does not speak of that entry.)
```
OLD
```
| T3, at the list of what was let go |
```
NEW
```
| T3, at the list of what was let go; and "C-3 fix, note 2", at its own list |
```

**F4, Evidence, not blocking, since the form already provides for it: M3.** State the prediction, nothing red. Order the extra test from the start, with the tile's batch cut while the look runs. Raise the ceilings as in section 4.

**F5, Documentation:** add the doc of `untiledRowsSeen` to "Comments".

**F6, Documentation:** "two comment lines" becomes "three comment lines" in section 5.

**F7, Documentation:** add the three stops of section 4, and T3's set-up line of section 3.

## Files read

- The draft form.
- At c851b042: `candidateArmSession.ts` (from its state variables to its end), `tileIngest.ts`, `tileResidentSet.ts`, `tileIngest.test.ts`; the tile methods of `WorkingCanvas.tsx`; by search, `limits.ts`, `decodeBatch.ts` and the other test files.
- The V21 test file in v21-main-1227.
- At f58c99af: ADV-2026-12-27-07, -12 and -14; the architect's page; the worker's report; the view-shown form (sections 1, 2.1 to 2.3, 6 to 10); ADR-028's later notes; by search, three source files and the plan's node.

Not read: `TileViewportStreamManager`; the full diff of 505 (compared by symbol).

REPORT PATH: state/consults/gates/2026-12-27-a-first-look-that-cut-a-row-the-form-of-the-repair-form-gate-architect.md

No call was refused.

---

**Filed by the custodian as the architect gave it, unchanged. It read the first draft of the form.**
