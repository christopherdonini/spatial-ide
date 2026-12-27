VERDICT: PASS WITH NOTES — the form of the repair of a first look that cut a row, form gate, reviewer: term right yes; orders left open 0; exemptions lost 0; tests buildable 4 of 4; mutations red as named 3 of 3; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Read: the draft with sha256 `da213893607b2e2b9abadada647051effd8fb64165999a999b13a925934dc9b3`, against the code of pull request 505 @ `c851b042ed2ba9574b839cb3f2925556ff37bee0`. All by reading; nothing was run. Text outside fences is paraphrase.

## 1. The term: right and enough

**The mark.** `lookRowsLetGo` is set in two places in `ingestAndMaybeEstablishFrame`, cleared only in `reissueUnrestricted`, and read only at the look's end. With the term, every cut batch of the look sets it, whatever happens to the entry later.

**No order is left open.** I tried these:
- **Cut whole, entry let go, further batch (V21):** the mark is set at the cut.
- **Cut whole, entry let go, no further batch:** on main the half of `shownViewIsPlanned` for a look with no row would give the exemption (count zero, no entry). The mark closes this too. No test shows it (N3).
- **Partly cut, then let go:** the count is above zero, and the mark is set as well.
- **A held row whose owner goes:** the look's entry is protected and gets a lost id, or it goes in the cascade with its row counted.
- **Let go after the look's end:** the entry is missing with a count above zero.
- **A late batch of an older look:** dropped by the generation check.

**No honest look loses the exemption (C2).** An outcome is over budget only when a row not already held was cut:
- **With a grid:** owners are read again after eviction. The rows with no owner then exceed the room left, so at least one of them is cut.
- **With no grid:** only rows not held are counted, so the same holds.
- **The entry's own rows:** they have an owner and cost nothing.
- No admission leaves the total above the cap, so a batch of held rows alone is never over budget.

## 2. Section 0's rules: each holds, but they are not all of it

- **The filter** holds for eviction by a batch.
- **`applyTileViewportContext`** lets go only above the cap, which no batch leaves behind.
- **`clearTile` and `markTileComplete`** get grid tile keys only.

A fourth rule is needed: the count of rows given up as duplicates. Take a look's batch with one row that tile A holds and one row that is cut. The entry has no vertices and is unprotected, because `firstLookRunningExtent` stays null. When A goes, the cascade in `evictTile` takes the entry too. So it does not always stay. The exemption is still refused, because the held row was counted. The architect's page has this; the form left it out (N1).

## 3. The tests

**T1 and T2: buildable.** They exist. M1 turns both red at the larger map's sentence. The cut sets `overBudget` in both orders, and no other place sets the mark: the count is zero when row 2 arrives, and row 2's batch lets no look entry go.

**T3: buildable as written.**
- Tile A fills the budget and is protected while the look's batch is cut whole.
- Tile B's batch is then larger than the whole budget, with only B protected.
- A goes, the plan is still over, and it reaches the reserved keys.
- Under M2 the look's key is planned and let go, so the list names it. In "C-3 fix, note 2", tile 9:9 is farthest and enters the list first, so that test is red at its own list.

**T4: buildable in the rig, in this order:**
1. A settled open with row W, then a reissue and a move whose plan starts tiles.
2. The cap is lowered, and a tile's batch with row W is cut whole.
3. The cap is raised. The plan of the automatic fit, or of a move, takes the flag down and asks for the tile again.
4. The look sends row W and ends; the tiles drain; the complete sentence stands.
5. `enlarge`, as V2 uses it.

- **What could take the exemption away:** the tile's cut coming after the look's rows, with no plan since. That batch then lets the look's entry go, today as after the change, and T4 would be red at the base (N2).
- **What could take the sentence away:** no new plan after the cut, since the flag stays up.
- **M3** turns T4 red at the larger size. The first size stays complete because the view is inside the cover. No standing test goes red: only the viewShown file passes the shown view to the real session, and none of its tests needs the exemption after a tile's cut.

## 4. Claims, stops, ceilings

- **Claims:** C2 and C3 are no wider than the tests and the reading. C1 is true by reading, but wider than T1 and T2 (N3).
- **Stops:** one is missing (N4).
- **Ceilings:** three files are enough. For the viewShown file, 48 of 95 lines are used by the branch. 40 lines are enough for T3. 14 lines for the session file leave no slack: 2 for the condition, 2 and 2 for two docs, 8 for the four lines of the third (N5).

## 5. Pull request 505

It alters neither the order nor the set-up lines. `tileIngest.ts`, `tileResidentSet.ts` and both test files are untouched by it. Its new latch asks for a cut tile in the cover. In T1 and T2 the only cut entry is the look's, which no cover names, so `fits` is as before. T4 does profit from it: the flag falls although the cut tile is in view.

## 6. Comments

The form names the right ones: the docs of `lookRowsLetGo`, `lookDeliveredAll` and `untiledRowsSeen`, and the line at the condition. I found no other product comment that becomes untrue. In the viewShown file, the header and the comment above the two getters list which tests raise the limit or lower the cap. T4 must be named there too; these are the same three lines that the branch already changes.

## 7. The constitution

**ADR-028 needs no note.** Its note of 2026-12-24 already gives the exemption only where the look's rows are whole; the change makes the code hold that by itself. No other ADR is touched: ADR-006 class 1 stays, and ADR-010 rule 5 is served.

- (a) docs/09: the piece changes nothing.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): the piece changes nothing.
- (c) What the page may call, its commands and `capabilities/`: the piece changes nothing.

## Findings

**Correctness: none. Evidence: none.**

**Documentation, to be fixed before the form is committed; no re-gate.** None of these sentences is the human's wording or a ruled text.

**N1, section 0.** The first sentence is untrue in the cascade case. It does not block: the exemption is refused there too, so nothing an operator sees differs.

OLD
```
only entries that hold vertices are offered for eviction, so the first look's entry, emptied by a cut, stays and stays marked partial. Two more rules help:
```
NEW
```
only entries whose eviction frees vertices are offered for eviction, so the first look's entry, emptied by a cut, is not let go that way and stays marked partial. The cascade in `evictTile` can still take it, when it gave up a row that another tile held and that tile goes. That row was counted in `untiledRowsSeen`: the look's next batch then sets `lookRowsLetGo`, and with no next batch the entry is missing with a count above zero, so the exemption is refused either way. Two more rules help:
```
OLD
```
A later change to any of the three could open the fault; T3 holds the filter alone.
```
NEW
```
A later change to any of the four could open the fault; T3 holds the filter alone.
```

Clause check: the filter is `netVertices(k) > 0`; the cascade is step (2) of `evictTile`; the count is the sum of `rowsAdmitted` and `duplicatesDropped`; the two refusals are the check before `pushTileBatch` and the last test of `shownViewIsPlanned`.

**N2, section 4, T4.**

OLD
```
The cut comes while the look runs, because the mark is read at the look's end alone.
```
NEW
```
The cut comes while the look runs, because the mark is read at the look's end alone, and before the look's rows are taken in: an entry with rows that no plan has protected would be let go by that same batch, and the exemption with it, today as after. The cap is then raised and a new plan runs, so that the over-budget flag falls and the cut tile is asked for again.
```

**N3, section 1.** Add after C3:
```
T1 and T2 show C1 for one course of the entry: let go, then begun again by a further batch. For an entry that stays, and for one let go and not begun again, C1 rests on reading.
```

**N4, section 5.** A base run red at a set-up line is no stop today.

OLD
```
- T1 or T2 is green at the base with the repair of an area cut at the render budget in it. The order then changed under the test, and the test is read again first.
```
NEW
```
- T1 or T2, at the base with the repair of an area cut at the render budget in it, is green, or is red at any line but its last expectation. The order then changed under the test, and the test is read again first.
```

**Suggestion, N5.** Raise the ceiling of the session file from 14 to 18, and the total from 149 to 153. One reflowed comment line would otherwise make a class 8 overrun.

**Not verified:** that the release branch has the term and no such filter. I did not read that branch; the statement rests on the architect's page and the custodian's own search.

## Files read

- **Whole:** the draft; `tileIngest.ts`; `tileResidentSet.ts`; the architect's page; the three rulings; the worker's report; the diff of commit `cf51c31f3bc6dfc6a22c5d0e642929df9b9aa6b4`.
- **In parts:** `candidateArmSession.ts`; `WorkingCanvas.tsx`; `limits.ts` (505's change); `tileViewportStreamManager.ts` (`cancelTile`); `residencyStatus.ts`; `tileIngest.test.ts`; the viewShown file on both trees; `candidateArmSession.cutArea.test.tsx`; the view-shown form (sections 0 to 2, Amendment 2); the ADR-028 notes; this node's entry in `governance/PLAN.yaml`.

The floor script ended 0 at the start and at the end.

REPORT PATH: state/consults/gates/2026-12-27-a-first-look-that-cut-a-row-the-form-of-the-repair-form-gate-reviewer.md

No call was refused.

---

**Filed by the custodian as the reviewer gave it, unchanged. It read the second draft of the form.**
