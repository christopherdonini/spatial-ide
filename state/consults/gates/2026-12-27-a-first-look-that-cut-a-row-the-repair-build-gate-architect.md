VERDICT: PASS WITH NOTES — a first look that cut a row, the repair at 3ed6a2e67, architect: the change is section 2 and only that yes; C1 may C2 may C3 may; exemption lost without a cut none known; stops met none; sights clear; ADR-028 note needed no; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing.

Reviewed @ 3ed6a2e67a2af4eb4c62ca54bdbed7e574ccc557 against a6c16fa342cea5792e50434b0e20355450183542. The brief names no branch, so none is given here. This is by reading alone; every statement about a run is the worker's. Text outside fences is paraphrase unless in code marks.

## Answers

**1. The change: section 2 and only that.** The diff holds three files, one of them product: `residency/candidateArmSession.ts`, 7 lines added and 7 removed.
- **One code line:** in `ingestAndMaybeEstablishFrame`, the condition after `pushTileBatch` gains the term `outcome.overBudget`. It stands inside the test on `INITIAL_TILE_KEY`, so it applies to a batch of the first look alone. That line's end comment changes with it.
- **Six comment lines:** four in the doc of `untiledRowsSeen`, one each for `lookRowsLetGo` and `lookDeliveredAll`.
- `tileIngest.ts` and `tileResidentSet.ts` are not touched.

**2. The term means what the form says: yes.** `pushTileBatch` passes on the `overBudget` of `ingestTileBatch` unchanged.
- **With a grid:** the verdict is taken after the evictions, on rows with no owner. When it is true, those rows exceed the room left. Held rows cost nothing in the trim, so it can only stop at a row that is not held.
- **With no grid:** the total never passes the cap, so only rows not held can push it over. The same follows.
- **One precision, known from the form gate:** "not already held" is judged after this batch's own evictions. A row whose owner was let go for this batch, and which is then cut, counts as cut. It is truly lost.

**3. The life of the mark**
- **Set:** in two places in `ingestAndMaybeEstablishFrame`, both for the look's key.
- **Read:** once, in the look's `onTerminal`, for `lookDeliveredAll`.
- **Cleared:** in `reissueUnrestricted` alone.

| Case | What happens |
|---|---|
| Two looks in a row | The generation is raised first, and the mark is cleared in the same turn, before any await. A late batch of the earlier look is dropped by handle or generation, so it cannot set the mark for the new look. |
| Cancel with a tile frame | The look's handle is cleared, so later batches are dropped and its end is not current. `lookDeliveredAll` stays false. The mark may stay up, but nothing reads it before the next look clears it. |
| Cancel with no frame | The look runs on and keeps its mark to its end. |
| Filter change | This is a reissue, as above. After the session has ended, the reissue returns first and nothing is asked. |
| Another file | `App.tsx` starts a new session, with its own mark. |

The mark never acts on another look. It never falls while a cut row of the running look is missing.

**4. The claims**
- **C1 may be said.** After a cut, `lookDeliveredAll` cannot become true in that generation. A shown view outside the cover then fails `shownViewIsPlanned`. T1 and T2 show one course of the entry; the other two rest on reading, as the form says.
- **C2 may be said.** T4 shows it for a tile's cut batch.
- **C3 may be said.** T3 shows it.
- **An exemption lost with no row cut: none known.** I also tried a cut row that a tile brings back later. Today that look is refused as well, because its entry stays partial, or is gone with a count above zero.

**5. The four things of section 0 stand as described**
- **The filter** `netVertices(k) > 0` in `ingestTileBatch`: an emptied entry owns nothing, so its net is zero.
- **The cascade in `evictTile`:** it reaches the look's entry only through a row given up as a duplicate, and that row was counted. The cascade can also start from `clearTile` on a superseded grid tile; the count covers that too.
- **`applyTileViewportContext`** has no filter, and evicts only above the cap.
- **`clearTile` and `markTileComplete`** get grid keys only from the product.

No product comment names these four, and none needs to: after the repair the exemption no longer rests on them. The record at T3 names the filter truly.

**6. The comments**

| Comment | True of the code |
|---|---|
| `untiledRowsSeen` | Yes. Cut rows are left out of the sum, held rows after the cut among them. |
| `lookRowsLetGo` | Yes. |
| `lookDeliveredAll` | Yes. No batch is taken in after the look's end, so the mark cannot rise later. |
| The line at the condition | Yes, both halves. |
| Three header lines of the viewShown file | Yes, checked against every place that sets the limit or the cap. |

None says or suggests that a user met the fault. One older comment outside the diff does not fit the corrected doc (D1).

**7. Can T3 or T4 pass for another reason?**
- **T3: no.**
  - The set-up excludes protection of the look's key, and shows that the plan ran out of ordinary tiles.
  - M2 turns it red at the list itself.
- **T4: no.**
  - The larger view needs a cell outside the cover, so the cover cannot answer for it.
  - A standing sentence that was simply never judged again would also pass. M3 rules that out: it turned T4 red at that same line, so the exemption is asked there.
  - The look's batch admits its row and lets nothing go.

**8. Stops and sights**

**No stop is met, and M2's third red test meets none.**
- The stop is for a mutation that is not red as named. T3 and "C-3 fix, note 2" were both red, each at the line named.
- "row 34, U4" is red for the same cause. In its set-up tile 0:0 owns the held row of the batch, so its net is zero. Without the filter it is let go and row 2 then fits. That gives the reported "expected 1 to be +0".
- The form's table was incomplete, and my form gate missed it.
- No claim changes. C3's bracket says that the filter already has one test; it has two. That understates and misleads nobody.
- The other stops, by the worker's report: T1 and T2 were red at the base at their last line only; the whole suite was green after the change; one product file; T3 and T4 were green at the base. I found no way by which the app reaches the order.

**The sights are clear**
1. By reading, the mark acts on `shownViewIsPlanned` alone. By the report, no base test changed.
2. The term sits behind the look's key, and M3 guards it.
3. Every set-up line that section 4 lists is there. I did not have the first commit of these tests, so I did not compare them byte for byte.
4. No comment says that a user met the fault.

**Ceilings:** 14 of 18, 89 of 95 and 26 of 40 lines; 129 of 153.

**9. ADR-028: I agree, no note.**
- Its note of 2026-12-24 on the view shown gives the exemption only where the look's rows are whole. The change makes the code hold that by itself.
- Its reopen condition describes the state that T1 and T2 show at the base. Only the test's own call reaches that state, so the condition is not met.
- No sentence of the ADR becomes untrue. ADR-006 class 1 stays. There is no wire change and no docs/08 claim.

**10. The three shell rules: not touched.** No operation, no control and no map move changes. No text of the app changes; I agree.

**11. Posture**
- (a) docs/09: changes nothing.
- (b) The data plane's admission of a consumer (ADR-019, ADR-020): changes nothing.
- (c) What the page may call: changes nothing.

**12. For the author of the covering branch:** keep the term behind the look's key; keep `overBudget` meaning that a row not held was cut for the render budget; and never give the first look a share, because a cut at a share sets only `overTileLimit` and this mark would not see it.

## Findings

**Architecture, Correctness, Evidence: none.** The one seam, session to canvas, reads a field that the real canvas returns. T1, T2 and T4 drive the real session and the real canvas.

**D1, Documentation, does not block.** In the look's `onTerminal`, `candidateArmSession.ts`, the comment on the row limit says that fewer rows than the limit means a genuine end. The count leaves cut rows out, so a look that sent 10,000 rows and lost some can count fewer. This comment is older than the piece, and what the code decides is right. It is a worker's comment, not the human's wording, so the words can go in with no re-gate. They take the file to 16 of 18 lines.

OLD
```
        // reimplemented). Fewer rows than the limit means the stream ran to its own genuine end --
```
NEW
```
        // reimplemented). Fewer counted rows, a clean end and no row cut together mean the stream ran to its own genuine end --
```
Clause check:
- "Fewer counted rows": `untiledRowsSeen` below the limit.
- "a clean end": `terminal.kind === "Completed"`.
- "no row cut": then every row sent was admitted or dropped as a duplicate, so the count is the whole stream.

**D2, Documentation, does not block.** The closing amendment records that M2 also turned "row 34, U4" red at its set-up line, that section 4 did not name it, and that no claim changes. Its first line says that the outcome was seen.

## For the advisor

- M2's third red test: I read it as an incomplete prediction and not as a stop. The worker went on without asking, and I agree with that.
- D1 is a comment that section 2 of the form does not list. I advise taking it in this pull request. If the list is held closed, it goes to the covering branch, which changes the same file.

## Files read

- **Whole:** the diff; the worker's report; the form with its Amendment 1; my earlier page; both form gates; ADV-2026-12-27-12 and -14; `tileIngest.ts`; `tileResidentSet.ts`; the viewShown test file; the human's message of 2026-12-17.
- **In parts:** `candidateArmSession.ts` (its state variables to its end, but for a short stretch in the middle); `WorkingCanvas.tsx` (the tile methods); `tileIngest.test.ts`; `App.tsx` (the session's start); ADR-028 (its notes from 2026-12-22 on); the covering form (sections 2.2 to 2.6 and its later blocks on the share); by search, `limits.ts`, `tileViewportStreamManager.ts`, the view-shown form and the plan's node.

REPORT PATH: state/consults/gates/2026-12-27-a-first-look-that-cut-a-row-the-repair-build-gate-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
