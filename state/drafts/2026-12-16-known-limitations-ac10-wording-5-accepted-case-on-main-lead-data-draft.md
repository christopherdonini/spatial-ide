KL AC10 WORDING 5 ON MAIN: CASE bears out; PLACE item 51; OPEN POINTS: 5

I read everything in the detached checkout D:/wt/read-w5-1216 at b343da0174d994a2234f3f2c0234c0ed94843c4a. I changed nothing and wrote no file.

## 1. The case against the code

Wording 5, byte-copied from item 1 of the approved draft (verbatim):
```
Since this dataset was opened, the app reached its memory limit for attributes and could not keep attribute values for some features.
```
On main, `ATTRIBUTES_NOT_HELD_TEXT` in `frontends/shell/src/App.tsx` still holds today's marked line. Wording 5 is not in the code yet. Each step below is read with wording 5 in its place.

**The arm.** The shipped arm is the candidate arm: `DEFAULT_RESIDENCY_ARM` is `"candidate"` in `frontends/shell/src/residency/residencyArm.ts`. Only the dev-gated `setResidencyArm` changes it. Bears out.

**Step 1, the order.** `pushTileBatch` in `frontends/shell/src/canvas/WorkingCanvas.tsx` calls `withinAttributes(decodeBatch(...), tileResidentRef.current.getBatches())` before it calls `ingestTileBatch`. The untiled first look goes through the same call: `candidateArmSession.ts` calls `canvas.pushTileBatch` for every batch, and its doc comments tag first-look batches with `INITIAL_TILE_KEY`. Bears out.

**Step 2, what is counted.** `withinAttributeCeiling` in `frontends/shell/src/canvas/limits.ts` returns the batch unchanged unless `heldBytes + block.bytes` is over `RESIDENT_ATTRIBUTE_MAX_BYTES` (268,435,456).
- `block.bytes` is the whole decoded block, every row included. Per the `BatchAttributes` doc in `decodeBatch.ts`, it is `data.byteLength`.
- `heldBytes` is `residentAttributeBytes` over the batches already held.
- So a batch's copies of features the map already holds are counted too. Bears out.

**Step 3, the line is set.** A changed batch (marked `"not-held"`, or keeping only the match column) makes `withinAttributes` call `onAttributesNotHeldRef.current?.()`. In `App.tsx`, the `onAttributesNotHeld` prop then calls `setAttributesNotHeld(admitted.dataset)`, and the status bar shows `ATTRIBUTES_NOT_HELD_TEXT` while `attributesNotHeld === admitted.dataset`. Bears out.
- Nothing ever sets it back to null; it is only compared with the admitted handle.
- Every open attempt mints a fresh random handle (`DatasetHandle::mint` in `SkpHost::open_attempt`, `kernel/src/skp.rs`; `mint_hex_id` in `protocol/skp/src/v0/handles.rs`).
- So "since this dataset was opened" holds, and the line goes away at the next open, a reopen of the same file included.

**Step 4, what the map takes.** `ingestTileBatch` in `frontends/shell/src/canvas/tileIngest.ts` hands the batch to `TileResidentSet.addBatch` in `frontends/shell/src/canvas/tileResidentSet.ts`.
- That drops every row whose id is already in `knownIds`, whichever tile owns it, the same tile's earlier delivery included (the P6d self-duplicate comment).
- When every row is dropped it returns `accepted: null` and pushes nothing.
- `TileBatchIngestResult.rowsAdmitted` then reads 0. Bears out.

**Step 5, no feature has lost its values.** For the first batch that passes the limit, every earlier batch came back unchanged from `withinAttributeCeiling`.
- `keepMatchColumn` (`frontends/shell/src/attributes/values.ts`) is called only from `withinAttributeCeiling`.
- A block is `null` only when the open projects no column (the `ResidentBatch.attributes` doc in `decodeBatch.ts`).
- So every copy the map holds still has its values. That batch's own copies are dropped in step 4. Bears out.

**Step 6, "the old line did the same".** Today's line is set by the same path, and its comment already records it. Bears out.

**The stop report's own case** ("already resident from other tiles") bears out step by step. The code is wider than "other tiles": a refetched tile's own earlier rows and the first look's `INITIAL_TILE_KEY` batches are dropped the same way. My words say "from an earlier batch", which covers all three.

**The two weaker cases**, both reached on the shipped arm by reading; neither was observed:
- **A batch the vertex budget trims to nothing.** In `ingestTileBatch`, when evicting cannot make room, `trimBatchToVertexBudget` keeps the longest prefix that fits. If the first feature does not fit, it returns an empty batch. Then `addBatch` keeps nothing, but `withinAttributes` has already set the line. This needs attribute bytes near the limit while the tiles that may not be evicted fill `MAX_RESIDENT_VERTICES`. **My words do not cover it.** It stays in item 51's comment as "Not covered" (open point 1).
- **A batch judged against the bytes held before that call's evictions.** `withinAttributes` runs before the `evictTile` calls inside `ingestTileBatch`. The batch's new features really are kept without values, so wording 5 stays true there. They are simply dropped sooner than the bytes held after the evictions would require. **My words do not cover it**, and it stays in the comment's "Not covered".

**Noticed, not relied on.** A duplicate drop keeps the block whole with a row map (`addBatch`: `{ ...held, rows }`, `bytes` unchanged). A trim carries the same block object (`trimBatchToVertexBudget`). So the bytes the map counts include values of rows it does not hold as features. Those bytes really are in memory, so no sentence becomes untrue. They can bring the limit sooner (open point 4).

**What I could not settle.**
- How often real data reaches any of these cases: nothing observed, all read from the code.
- Whether the item 20 clause is true of wording 5: I did not read ADV-2026-12-06-14 or the block iii answers (open point 3).

## 2. Where the words go

**I recommend adding two sentences to item 51, not a new item.** Reasons:
- Item 51 is the item that states the status bar's line ("From the first such batch until the next dataset is opened, the status bar says ..."). The approved draft's item 3 puts the case "beside the line".
- Item 51's source comment already records this case under "Not covered". The new sentences move it into the text, and the comment's clause changes to match.
- A separate item would leave item 51 telling the line as though it always follows a loss.
- Item 51's text has been changed in place by earlier rulings (ADV-2026-11-18-03; ADV-2026-11-24-10 item 1), so changing it now follows them.
- No number moves, so nothing clashes with the N2 draft's proposed 88.

If the advisor prefers a new item instead: main's "On main since v0.1.0" list ends at 87, so it would be 88. That is the number the N2 draft (`state/drafts/2026-12-16-known-limitations-n2-rare-case-on-main-lead-data-draft.md`, section 2) also proposes. Whichever is ruled first takes 88 and the other 89 (open point 5).

## 3. The draft words

Item 51's bold first line (the line beginning "51. **Attributes are not held") does not change. Its second line changes.

Old, byte-copied from `KNOWN-LIMITATIONS.md` line 478 (verbatim):
```
    The Feature tab shows the attribute values read at the click for the feature you inspect with the Navigate tool. The map holds at most 268,435,456 bytes (256 MiB) of attribute data in all, over every batch of features it keeps. A batch that would take it past that keeps its shapes without its attribute values, except that, while the map is coloured by a column (item 65), the batch keeps that one column's values so that it can be drawn by them; this limit drops nothing from the map and refuses nothing. The column a batch keeps this way is counted in the 268,435,456 bytes, and it has no limit of its own, so the attribute data the map holds can pass that figure. Inspecting a feature of such a batch shows that its attributes are not held, and the column it kept is not shown there. From the first such batch until the next dataset is opened, the status bar says that some features' attributes were not held. A feature in a batch the map keeps without the column the map is coloured by draws as Other until that batch is replaced. If you apply Colour by on a column the map is not already coloured by while the status bar says that attributes were not held, the map is cleared and, once its first data load completes, filled again for the view it shows; the view does not move, unless the map was still waiting to move the view to the first features after an open, an Apply, a Clear or any other change of the filter, and then it moves to the first features that arrive, as it would have. The status bar still says that attributes were not held. A batch the map loads again after letting it go is read again under the same limit.
```

New, whole. The only change is the two sentences after "...were not held.":
```
    The Feature tab shows the attribute values read at the click for the feature you inspect with the Navigate tool. The map holds at most 268,435,456 bytes (256 MiB) of attribute data in all, over every batch of features it keeps. A batch that would take it past that keeps its shapes without its attribute values, except that, while the map is coloured by a column (item 65), the batch keeps that one column's values so that it can be drawn by them; this limit drops nothing from the map and refuses nothing. The column a batch keeps this way is counted in the 268,435,456 bytes, and it has no limit of its own, so the attribute data the map holds can pass that figure. Inspecting a feature of such a batch shows that its attributes are not held, and the column it kept is not shown there. From the first such batch until the next dataset is opened, the status bar says that some features' attributes were not held. The status bar can say this when no feature has lost its attribute values. A batch is measured against the limit with every feature it carries, including features the map already has from an earlier batch, and the map does not take those again; so when the first batch to go past the limit holds only features the map already has, the status bar says this all the same, and every feature on the map still has its values. A feature in a batch the map keeps without the column the map is coloured by draws as Other until that batch is replaced. If you apply Colour by on a column the map is not already coloured by while the status bar says that attributes were not held, the map is cleared and, once its first data load completes, filled again for the view it shows; the view does not move, unless the map was still waiting to move the view to the first features after an open, an Apply, a Clear or any other change of the filter, and then it moves to the first features that arrive, as it would have. The status bar still says that attributes were not held. A batch the map loads again after letting it go is read again under the same limit.
```

Proposed source comment: item 51's existing comment (line 479) changes only at its end.

Old, byte-copied from the end of line 479 (verbatim):
```
Not covered (Amendment 4 rows 4 and 13): the dev-only baseline arm reports a batch before the resident set's ceiling checks, and the candidate arm reports it before it evicts, trims or deduplicates, judged against the bytes held before that push's evictions; so a batch that is then refused, trimmed to nothing or found with every feature already resident from another tile can still set the status item (App.tsx, the comment on ATTRIBUTES_NOT_HELD_TEXT). -->
```

New:
```
Not covered (Amendment 4 rows 4 and 13): the dev-only baseline arm reports a batch before the resident set's ceiling checks, and the candidate arm reports it before it evicts, trims or deduplicates, judged against the bytes held before that push's evictions; so a batch that is then refused or trimmed to nothing can still set the status item (App.tsx, the comment on ATTRIBUTES_NOT_HELD_TEXT). The two sentences that begin "The status bar can say this when no feature has lost" are the advisor's wording under the human's delegation of 2026-11-13 (state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md, items 2 and 3), not the human's words, ruled in <the advisor's ruling> on lead-data's draft (state/drafts/2026-12-16-known-limitations-ac10-wording-5-accepted-case-on-main-lead-data-draft.md), for the case the human accepted in approving ADV-2026-12-15-11 (state/consults/2026-12-15-advisor-draft-adv-2026-12-15-11-for-the-humans-approval-ac10-wording-5-goes-in-as-typed-the-one-case-into-known-limitations.md, item 2; the approval, state/directives/2026-12-16-the-humans-message-adv-2026-12-15-11-approved.md), placed by ADV-2026-12-16-02 item 1 beside the status line's words as the human typed them. Where the code does each clause, in the candidate arm (DEFAULT_RESIDENCY_ARM in frontends/shell/src/residency/residencyArm.ts), by symbol: pushTileBatch in frontends/shell/src/canvas/WorkingCanvas.tsx calls withinAttributes on the decoded batch before ingestTileBatch, for every tile batch, the untiled first look's under INITIAL_TILE_KEY included (the pushTileBatch call in frontends/shell/src/residency/candidateArmSession.ts); withinAttributes judges it by withinAttributeCeiling in frontends/shell/src/canvas/limits.ts, which adds the decoded block's bytes, every row's, to residentAttributeBytes of the batches the tile set holds and compares the sum with RESIDENT_ATTRIBUTE_MAX_BYTES; a changed batch calls onAttributesNotHeld, which sets attributesNotHeld in frontends/shell/src/App.tsx, and the status bar shows ATTRIBUTES_NOT_HELD_TEXT; ingestTileBatch in frontends/shell/src/canvas/tileIngest.ts hands the batch to TileResidentSet.addBatch in frontends/shell/src/canvas/tileResidentSet.ts, which drops every row whose id is in knownIds, the same tile's earlier delivery included, and answers accepted null when every row is dropped; before the first batch that passes, withinAttributeCeiling has returned every batch unchanged and keepMatchColumn in frontends/shell/src/attributes/values.ts, its only caller, has made no match block, so every feature the map holds has its block. The case is read from the code; it has not been observed. -->
```

## 4. Every other place the words touch

**Wording 5** (one sentence, three clauses):
- "Since this dataset was opened": stays true. It is set only for the admitted handle, and every open attempt mints a fresh handle (`open_attempt`).
- "the app reached its memory limit for attributes": stays true as the app counts (`heldBytes + block.bytes` over the ceiling). In the accepted case the bytes held never pass the limit; the new second sentence says how a batch is measured.
- "and could not keep attribute values for some features": untrue in the accepted case, which is what the new sentences record. Arguable in the trim-to-nothing case (open point 1). True on every other route, the match-column case and the evictions case included.

**Item 51's text:**
- Bold line ("would take the map past"): stays true; the new sentence says how "would take" is measured.
- "The Feature tab shows the attribute values read at the click...": unaffected.
- "The map holds at most 268,435,456 bytes...": unaffected.
- "A batch that would take it past that keeps its shapes without its attribute values, except...": stays true of the features a batch adds. In the accepted case it adds none, and the new sentence says so. The evictions gap stays in the comment.
- "The column a batch keeps this way is counted...": unaffected.
- "Inspecting a feature of such a batch shows that its attributes are not held...": stays true. In the accepted case no feature on the map belongs to such a batch.
- "From the first such batch ... the status bar says that some features' attributes were not held.": stays true as a paraphrase of wording 5 ("could not keep attribute values for some features"). The new sentences qualify it.
- "A feature in a batch the map keeps without the column...draws as Other...": unaffected.
- "If you apply Colour by ... while the status bar says that attributes were not held ...": stays true, the accepted case included. The refill follows `attributesNotHeld`, not a loss.
- "The status bar still says that attributes were not held.": stays true as a paraphrase.
- "A batch the map loads again after letting it go is read again under the same limit.": unaffected.

**Item 51's comment:**
- Every clause before "Not covered" stays as it is. That includes "the status bar, attributesNotHeld and ATTRIBUTES_NOT_HELD_TEXT ... which stay set across the refill" (true) and the pins at their commits.
- The "Not covered" clause would no longer be right unchanged, because its all-duplicate part moves into the text. It changes as in section 3.

**The comment on `ATTRIBUTES_NOT_HELD_TEXT` in `App.tsx`:**
- "The status item for batches kept without attributes (a P6 placeholder; ...)": would not hold with wording 5 in place without its mark. The wording-5 piece replaces it with the item 20 clause.
- "it states the canvas's fact only": arguably would not hold. Wording 5 claims a loss that the canvas's report does not carry in the accepted case. That is for the wording-5 piece.
- "Not covered ...: the baseline arm, which only the dev-gated `setResidencyArm` switch selects, reports before its vertex-ceiling check.": stays true.
- "`WorkingCanvas`'s `pushBatch` runs `withinAttributes`... and only then `residentRef.current.addBatch`, which can refuse the batch (`ResidentVertexCeilingExceeded`).": stays true. `pushBatch` calls `withinAttributes` first; I did not re-read the refusal.
- "So a batch that check then refuses can still set this item.": stays true.
- "The candidate arm's `pushTileBatch` has no vertex-ceiling refusal, but the same order holds there: ... and a batch is judged against the bytes held before that call's evictions.": stays true. Its all-duplicate part is now also stated in KNOWN-LIMITATIONS item 51.
- The clause the piece adds, in the text of ADV-2026-12-15-07 item 20 (it names "approved with ADV-2026-12-06-14 item 4"): not settled by me (open point 3).
- Also checked: the status-bar comment in `App.tsx` ("...the canvas's onAttributesNotHeld report sets it, and it stays until the next dataset is opened") stays true.

## 5. Open points

1. **The trim-to-nothing case.** On the shipped arm, a batch that `trimBatchToVertexBudget` empties can show the line while none of its features reaches the map. The human accepted one case; my words cover that case only. This one stays under "Not covered" in the comment. Whether the user words should also carry it is the advisor's, or the human's.
2. ADV-2026-12-16-02 item 1 speaks of "the sentence" for the case. My draft is two sentences: the first states the possibility, the second the mechanism. One sentence can be made by joining them with a colon if the advisor wants it.
3. The comment clause of ADV-2026-12-15-07 item 20 names approval "with ADV-2026-12-06-14 item 4". Wording 5 went in only after it was held out (ADV-2026-12-15-10) and the human approved ADV-2026-12-15-11. I did not read ADV-2026-12-06-14 or the block iii answers, so I cannot say whether that clause alone is true of wording 5.
4. **Noticed, not relied on.** A duplicate drop or a trim keeps the batch's attribute block whole (`addBatch`, `trimBatchToVertexBudget`), so the counted bytes include values of rows the map does not hold as features. That can bring the limit sooner. Whether it is a KNOWN-LIMITATIONS matter of its own is the advisor's.
5. If the advisor places the words as a new item instead of in item 51, its number on main is 88, the same number the N2 draft proposes; whichever is ruled first takes 88.

## Files read (all in D:/wt/read-w5-1216 at b343da0174d994a2234f3f2c0234c0ed94843c4a)

- `engine/README.md` and `kernel/README.md`: the Owner's index sections.
- `state/consults/2026-12-15-advisor-draft-adv-2026-12-15-11-for-the-humans-approval-ac10-wording-5-goes-in-as-typed-the-one-case-into-known-limitations.md` (whole).
- `state/directives/2026-12-16-the-humans-message-adv-2026-12-15-11-approved.md` (whole).
- `state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-02-wording-5-a-piece-of-its-own-after-pr-422-the-covering-value-fault-opens-now-its-probe-first.md` (whole).
- `state/drafts/2026-12-15-g-ac10-shell-form-architect-stop-wording-5-untrue-11-and-12-true.md` (whole).
- `state/directives/2026-12-15-advisor-ruling-adv-2026-12-15-07-g-ac10-two-pieces-shell-and-wire-wording-6-held-out-for-the-human-full-forms.md`: items 19 to 21, by Grep.
- `state/drafts/2026-12-16-known-limitations-n2-rare-case-on-main-lead-data-draft.md`: section 2.
- `frontends/shell/src/App.tsx`: the comment and constant `ATTRIBUTES_NOT_HELD_TEXT`, the start of `handleAdmitted`, the `onAttributesNotHeld` prop, the status bar's `status.residency` slot, and a Grep for `attributesNotHeld`.
- `frontends/shell/src/canvas/WorkingCanvas.tsx`: `withinAttributes`, `pushTileBatch`.
- `frontends/shell/src/canvas/limits.ts`: `RESIDENT_ATTRIBUTE_MAX_BYTES` through `withinAttributeCeiling`.
- `frontends/shell/src/canvas/tileIngest.ts`: `TileBatchIngestResult`, `ingestTileBatch`, `trimBatchToVertexBudget`.
- `frontends/shell/src/canvas/tileResidentSet.ts`: the class doc, `isTileResident` through `addBatch`.
- `frontends/shell/src/canvas/decodeBatch.ts`: the `BatchAttributes` doc and `ResidentBatch.attributes`.
- `frontends/shell/src/attributes/values.ts`, `frontends/shell/src/residency/residencyArm.ts` and `frontends/shell/src/residency/candidateArmSession.ts`: by Grep only (`keepMatchColumn`; `DEFAULT_RESIDENCY_ARM`; `INITIAL_TILE_KEY` and the `pushTileBatch` call).
- `kernel/src/skp.rs`: `open_attempt` (its start) and a Grep for `DatasetHandle::mint`.
- `protocol/skp/src/v0/handles.rs`: by Grep (`mint_hex_id`, `DatasetHandle`).
- `frontends/shell/src/admission/`: a Grep for `dataset:`.
- `KNOWN-LIMITATIONS.md`: the item headings list, the "On main since v0.1.0" header, items 51 to 53 with their comments, and items 81 to 87 with their comments.

REPORT PATH: state/drafts/2026-12-16-known-limitations-ac10-wording-5-accepted-case-on-main-lead-data-draft.md

No call was refused.
