VERDICT: PASS WITH NOTES — v0.2 twin 1 at 3f61158ee, architect: beyond the approved piece nothing; C4's second event the form's miscount alone; rows of 2.2 right 5 of 5; untrue clauses: the note 0, item 98 1, row L5 0; other items made untrue 0; sights clear; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing
`cut/v0-2-a-tile-that-loses-rows-reads-incomplete @ 3f61158eeb835db821d16206af1f80a1315cf0b2`, range from 514f9e11f640ec9a53b3dcfa6528020263ee4bed (6 files, 734 added, 23 removed)

By reading only. I ran no test, script or hash. The runs named below are the workers', used as leads. Code names are in `frontends/shell/src` unless another folder is given.

## 1. What the human approved

ADV-2026-12-23-37 names five repairs. The first is the repair of the first two ways to the false sentence, and its item 4 lets nothing else of main in (paraphrase).

- **Beyond the first piece: nothing.** The range has three commits: the change with its tests, the recorded mutations, and ADR-028's note.
- **Every product line is the piece's.** I compared the hunks of `canvas/tileResidentSet.ts`, `canvas/WorkingCanvas.tsx` and `residency/candidateArmSession.ts` with pull request 467's diff by eye. The added and removed lines are the same; only their positions differ. `candidateArmSession.ts` has one changed code line, in the `settled-partial` branch of `emitResidencyStatus`.
- **ADR-028's note is the piece's own.** Both diffs name the same blob before it (eb6d02a93) and after it (1604d8fa5). ADV-2026-12-24-27 item 2 rules that the branch takes it.
- **Row L5's clause and item 98's sentences are not in the range.** They come later as one words-only commit (form §9 item 5).

## 2. Case C4's second over-budget event

**The sentence asked for:** the second camera change sends the event again because `handleViewportChange` ends every plan with an unconditional `emitResidencyStatus()`, whose over-budget branch sends `candidate-over-budget` each time without comparing it with the last one, and T is still marked cut short at that moment, so the latch still answers "over budget"; this is the form's miscount and nothing else.

The chain in the code:
1. **T is really trimmed.** At the probe's cap of 15, `ingestTileBatch` counts T's first batch whole (8 on 8) and `trimBatchToVertexBudget` keeps only a prefix. `ingestAndMaybeEstablishFrame` then sets the over-budget flag, cancels T's stream, and T gets the partial mark (`markTilePartial`).
2. **First camera change.** A is cancelled and cleared. With the twin, `clearTile` passes the last plan's protection, so T stays on the map with its mark. T is no longer tracked, so the same plan asks for it again: its second query. `applyTileViewportContext` reads the mark through `isTileCutShort`, answers "does not fit", and `emitResidencyStatus` sends event one.
3. **Between the two changes nothing clears the mark.** The probe sends T's next batch and its end on T's first handle, which is already cancelled. The manager's sink ignores a batch on a handle that is no longer the tile's (`mintAndStart`, `onBatch`). The second stream is never answered, so `markTileComplete` never runs.
4. **Second camera change.** T is still tracked, so the candidate loop skips it (`tileState.has`). That is why its queries stay at 2 and no stream starts. The mark stands, the latch gives the same answer, and event two goes out with the same count.

**Why the probe on the branch without the twin printed neither.** There `clearTile` protected nothing, so letting A go took T away too. No marked tile was left, the latch cleared, and the within-budget part of `emitResidencyStatus` sent nothing. The older over-budget words stayed on the line.

**Why it is a miscount.** The event is one per camera change while a cut-short tile is in view. C1 and C3 have one camera change; C4 has two. The form counted one for each case. A user sees no difference, because the second event carries the same words and the same count. I found no other cause.

## 3. The repair on this branch, §2.2 row by row

| Row | Right? | Why |
|---|---|---|
| D1, whole batch counted | Yes | The loss is recorded in `evictTile`, whichever check let the owner go. The count changes only how a second fetch is judged. |
| D2, one plan per camera change | Yes | The repair needs one plan. In item 97's case the tile waits one more pan, and `isFillComplete` stays false meanwhile. |
| D3, the mint window | Yes | `addBatch` and `evictTile` act on delivered rows only. `reissueUnrestricted` clears the set and its loss records. |
| D4, issue numbers | Yes | `onCameraChange` prunes, then drains the queue, then takes candidates. So `clearTile` sees the last plan's view, and a tile that lost a row is a candidate in the same plan. |
| D5, the header | Yes | The new test file imports nothing from the absent file. |

It stands without main's other pieces. Harm it could do here and not on main:

- **A tile asked for again without end: no.** A tile is asked for at most once per camera change, and nothing in the repair starts a request by itself. Near the budget a tile can be asked for at each pan and cut short each time. The user's pans drive that, not a loop.
- **A fill never at rest: no.** An incomplete tile is not a tracked one. When the streams end, `settledState` answers settled, with the partial sentence.
- **A sentence that flips: no.** Repeated over-budget events carry the same words. The "not loaded" sentence is cleared once when a fill starts, and is said again only at rest.
- **The over-budget words standing longer: yes, near the budget only.** The twin keeps T drawn, and this branch then counts T's second fetch on top of the rows T still holds. That fetch can be cut short although every row is on the map, and `isTileCutShort` then holds the words until a later fetch is taken whole or the tile leaves the view. Before the twin, letting the neighbour go could blank T, so its second fetch was counted on less. On main, rows already held are not counted, so this does not arise there. It is item 98's fault showing in one more place, it is disclosed in claim C6, and it errs on the cautious side. It does not block.

## 4. ADR-028's note, clause by clause

| Clause | On this branch | Symbol |
|---|---|---|
| Evidence, node and trigger | True, as pointers to main's record | none in code |
| Completeness: a tile that lost a delivered row reads partial until the row is back | True | `isTilePartial`, `isTileComplete`, `addBatch`, `evictTile` |
| Completeness: such a tile is asked for again by a later plan | True | candidate loop of `onCameraChange`, through `isTileCompleteInCandidateSet` |
| Protection: letting a tile go keeps the other tiles of the last plan's view | True | `clearTile`, `evictTile` |
| Latch: it reads the cut-short mark alone, not a lost row | True | `isTileCutShort` in `applyTileViewportContext` |
| The mark still comes from a trim, a budget cancel and the user's Cancel | True | `tileIngest.ts`, `onTileSuperseded`, `relinquishFill` |
| What is left: a stream that failed is not answered | True | `onTerminal`; `failedCoveringTerminals`, cleared at each plan |
| Consequences for the status | True | `emitResidencyStatus`, `settled-partial` branch |
| Reopen: the over-budget sentence raised by a lost row alone | True as a condition, and not met here. The sentence after a cut-short second fetch comes from item 98's count | `ingestTileBatch` |

"What is left" carries the two limits already recorded in the piece's form, Amendment 3.

- **Is a dated note right here with its evidence on main?** Yes. Accepted ADRs are only appended to, and the note describes code that this branch now has. The reader needs main to follow the pointer; ADV-2026-12-24-27 item 2 accepted that.
- **Contradiction: none.** It agrees with the Decision and with Amendment 3's rule that a tile in the view is protected. It replaces one sentence of an older dated note on the latch, and says so.

## 5. The clause tables

### Item 98, the three proposed sentences (form §2.4)

| Clause | Answer | Symbol |
|---|---|---|
| 1. A feature goes and no tile in the view brings it back: the line does not say all are shown | True | `isTilePartial` through `isFillComplete` |
| 2a. A later pan or zoom that still shows the tile's area asks for it again | **Untrue as said, in two cases (below)** | `onCameraChange` |
| 2b. Not while the map has stopped asking (item 97) | True | `overBudgetFlag` without headroom |
| 3a. Near the budget the tile can be taken only in part | True. "Again" reads as if it had been taken in part before, which need not be so | `ingestTileBatch` |
| 3b. The line then says parts of the view are not drawn | True | `setOverBudget`, `isTileCutShort` |

**The second sentence in the two named cases:**
- **A tile that is still loading: untrue.** The candidate loop skips every tile it still tracks. A pan made while the tile loads does not ask again; the first pan or zoom after its load has ended does.
- **A view that needs more tiles than can be asked for at once: untrue.** `onCameraChange` drops the farthest candidates past its free slots and queue room, and past the enumeration bound it lists only a window around the centre. The tile may then not be asked for. The status line still does not say that all are shown (`lastCoveringTruncated`).

Ordinary use reaches both, so the sentence needs other words. It is the advisor's wording, not the human's. It is a proposal and not in the range, so it does not block. My words are in the fenced block W1:

| Clause of W1 | Check |
|---|---|
| "Once the tile that lost it is no longer loading" | `tileState` no longer holds it |
| "the next pan or zoom that still shows that tile's area asks for it again" | It is incomplete and in the cover, so it is a candidate |
| "unless the map has stopped asking for tiles (item 97)" | As 2b |
| "it asks for those nearest the centre … may have to wait" | Candidates are sorted by distance; the farthest are dropped |
| "can be taken only in part …" | As 3a and 3b |

For the source comment, not the item (AUTONOMY §31): the old sentence can stand for the short debounce after a pan. A tile whose stream failed before it sent the row records no loss; that is twin 2's subject.

### Row L5's clause

"while the complete status or the partial one (string 6) it sent last is still standing" (verbatim, form §2.4): **true.** Both the complete branch and the `settled-partial` branch now set `standingWithinBudgetComplete`. The failure branch (string 5) and the over-budget branch set it to false, so naming string 6 alone is right. Without the clause, the twin leaves the row incomplete.

### The branch's other items and rows

| Place | Still true with the twin? |
|---|---|
| Item 7 | Yes. Its "not loaded" sentence now also covers a lost row |
| The paragraphs after item 15 | Yes |
| Item 51 | Yes. A second fetch of a kept tile is one more way to its case "when no feature has lost its attribute values", which it already describes |
| Item 56 | Yes. The request, refusal and retry paths are untouched |
| Item 64 | Yes; its last clause on the status line is better kept than before |
| Item 67 | Yes. A tile fetched again is one more request and one more entry |
| Item 68 | Yes; not repaired here |
| Item 77 | Yes. It says only that it was not tried whether such a feature stays drawn |
| Item 97 | Yes. It speaks of tiles the map does not hold; a tile that lost a row waits in the same way |
| Item 98, existing text | Yes, all of it |
| Items 101 and 102 | Yes |
| K2, K3, K5, K6 | Yes |
| K7 | Yes. "Tiles already drawn stay drawn" is better kept than before; "over-budget / settled-partial" still covers both readings |
| L1 to L4 | Yes. L1 points to L5 for the account of the silence |
| L6 | Yes. Its words on string 5 are twin 2's |
| M7, M14, M15, M16 | Yes |

**Items or rows made untrue, L5 aside: none.**

## 6. Amendment 1, its three rows

- **Row 1 (the leadC hash):** right and whole. The hash decides, and the recipe that gives it is stated.
- **Row 2 (C4's two events):** right and whole. Section 2 above is the reading it asks for, and the condition that would send it to the advisor is not met.
- **Row 3 (the OBSERVED lines):** right and whole. In the diff that file differs from the piece's in its three OBSERVED lines alone, and they name bbb3f4d62.

No edit was made above the amendment line that I could see. I did not compare the form with its first commit.

## 7. Section 8, sight by sight

1. Clear. Nothing of the budget check, the second plan, the mint window, the issue numbers or the five later commits.
2. Clear by the three commits and the given base. No merge commit.
3. Clear. No protocol file.
4. Clear. No shown string, nor code that builds one, is changed.
5. Clear. No dependency, lockfile, workflow or version.
6. Clear. One code line in `candidateArmSession.ts`; every product line is the piece's.
7. Clear, for the items of the piece's form it names.
8. Clear. Test names and assertions are main's, and the differing lines are those of §4.2. Two header clauses are inexact (finding D2); that is wording inside a permitted place.
9. Clear. The OBSERVED lines name the commit at which the worker says the mutation was seen. The reviewer's runs prove it.
10. Clear. No probe file among the six.
11. Clear. The note is ruled; no limitation or walkthrough words are in the range.
12. Clear in the diff. A tag message or release notes on the hosting side I cannot see.
13. Clear. I found no such words in the diff.

Size: 757 of the ceiling of 820.

## 8. What is left, and the pull request's body

Form §9 item 6 is true. It is not complete or plain enough for a reader who does not have the form: "R6", "case A2" and "C6" mean nothing there. It also omits that the feature stays missing until a later pan or zoom, and that the over-budget words can stand with every feature on the map. Words are in block W3. No pull request was open by the worker's report, so there was no body to read.

## 9. What twin 2 will meet

Nothing here makes it wrong. Five things for its form:
1. **The latch reads the cut-short mark.** If twin 2 records a failed tile through `markTilePartial`, the over-budget words would show for a failure. It needs its own fact, read by `isTilePartial` and not by `isTileCutShort`.
2. **The whole-batch count applies to its second fetch too.** A failed tile keeps the rows it sent, so near the budget its second fetch can be cut short and bring the over-budget words. Its claims and its ADR note's Reopen clause must allow for that.
3. **The comments on `standingWithinBudgetComplete`** speak of two places. If its failure branch sets the flag too, they need rewriting, as §9 item 7 says.
4. **Row L5's new clause names string 6 alone.** If twin 2 makes string 5 set the flag, L5 must change again, beside row L6.
5. **The test file's `cap` holder.** 19 forces the owner out and 24 lets a second fetch fit. Its cases must say which they need.

## 10. The human's three rules of 2026-12-17

- "An operation says which records it will use, and how many when that is known, beside its button." (verbatim) **Kept.** No operation and no button is touched.
- "Scrolling never changes a control that is not open." (verbatim) **Kept.** No control is touched.
- "Opening a tool never moves the map." (verbatim) **Kept.** No camera write is added or changed.

## 11. Posture

Posture (a): changes nothing. No permission, no approval and no stored or sent data is touched (docs/09).
Posture (b): changes nothing. Tickets, origins and the data plane's admission of a consumer are untouched (ADR-019, ADR-020). A tile asked for again goes through the same `viewportQuery` and `dataPlaneAttach`.
Posture (c): changes nothing. The page calls the same commands, and `capabilities/` is not in the range. The number of tile requests can rise, at most one for a tile per camera change.

No shown string changed. ADR-006 class 1 stands: display state only. No cross-module seam is crossed. `isTileCutShort` has a product caller, the latch. No callback or option is added. No performance claim is made, so docs/08 asks for nothing.

## Findings

- **Correctness: none in the range.**
- **Evidence: none by reading.** The runs are the reviewer's and the tester's.
- **Architecture: none.** A1, a note only: on this branch the kept tile's second fetch is counted on top of its own rows (section 3). Disclosed, does not block.
- **D1, Documentation, does not block the range, must be settled before the words commit:** item 98's proposed second sentence is untrue in the two cases of section 5. The advisor's wording. Words: W1.
- **D2, Documentation, does not block, must-fix before the merge:** the header of `residency/candidateArmSession.lostRows.test.tsx` says "T's second fetch of 8 counts 12 on 12" (verbatim). In S6 the second fetch is rows 2, 3 and 4, so 12 vertices, on 12 resident. The header also gives a second fetch as the only reason for 24. In `runC1`, T's first batch of 8 is already counted on 12, which makes 20 and would pass 19. The worker's comment, not the human's. Words: W2. Comment only: no assertion or cap value changes, so no re-gate.
- **D3, Documentation, does not block, before the merge:** the body's words need plain terms and two additions. Words: W3.

## Corrected words

**W1**, item 98, all three sentences, in the place the form gives:

```
When a feature goes from the view in this way and no tile in the view brings it back, the status line does not say that all features in view are shown. Once the tile that lost it is no longer loading, the next pan or zoom that still shows that tile's area asks for it again, unless the map has stopped asking for tiles (item 97). When the view needs more tiles than the map can ask for at once, it asks for those nearest the centre of the view, and that tile may have to wait for a later pan or zoom. Near the budget that tile can be taken only in part, and the status line then says that parts of the view are not drawn.
```

**W2**, the test file's header, in place of the sentence that begins "It is 24 where a second fetch of T must fit":

```
It is 24 where T's batches must fit without letting a tile go: on this branch the budget check counts a whole batch on top of what is resident, rows it already holds included (limitation item 98). So T's first batch of 8 on 12 counts 20, and T's second fetch of 12 (rows 2, 3 and 4) on 12 counts 24; both fit at 24 and neither fits at 19.
```

**W3**, the pull request's body, near its top:

```
What is left. A tile whose stream fails after it has sent rows can still end under "Showing all features in view." with a feature missing; the next piece for this branch (twin 2) answers it. A feature that a tile lost comes back only when a later pan or zoom asks for that tile again; until then the status line does not say that all features are shown. Near the render budget that second fetch can be cut short, because this branch counts rows the map already holds (limitation item 98). The status line then says that parts of the view are not drawn, and it can say so while every feature in the view is on the map.
```

## What goes to the advisor

1. **C4:** the form's miscount alone, for the merge check (section 2).
2. **Item 98:** the second sentence is untrue in two ordinary cases. W1 is proposed. If the reviewer proposes other words for the same place, both go to the advisor before the commit.
3. **Row L5:** the clause is true as proposed.
4. **D2:** W2 is a comment in a test file outside §4.2's list of differing lines as worded. The advisor may want it recorded in the closing amendment.
5. **Twin 2's form:** points 1, 2 and 4 of section 9.

## Files read

- **Whole:** the range's diff; the piece's diff (467); on main, both forms, both form gates, both worker reports, ADR-028, ADV-2026-12-24-21, -27 and -30, the human's approval and the draft it approves; `canvas/tileIngest.ts` on the branch.
- **In part, D:/wt/read-v02-514f9e11:** `canvas/tileResidentSet.ts`, `canvas/WorkingCanvas.tsx`, `residency/candidateArmSession.ts`.
- **In part, D:/wt/twin1-1224:** `streaming/tileViewportStreamManager.ts`, `canvas/limits.ts` and `canvas/tileGridConstants.ts` (searched), the new test file, `KNOWN-LIMITATIONS.md` and `MANUAL-WALKTHROUGH.md` (the items and rows named above, found by search).
- **In part, main:** the two probe reports of 2026-12-22.

## What I did not read

- docs/09, ADR-019 and ADR-020 themselves. The posture lines rest on the range's file list and the request path.
- The rest of the limitation items and walkthrough rows, beyond what the search for the status words found.
- The logs of the runs, the reviewer's build gate, and any pull request page.
- Twin 2's form.

## Departures from the brief

- I read three files under main's `state/consults` that the brief does not name: the draft that the human's approval of ADV-2026-12-23-37 covers, and the two probe reports, for case C4's steps.
- One search named a docs/09 file by a wrong name and found no such path. Nothing was read by it.
- Some reads of `KNOWN-LIMITATIONS.md` printed far more than their line count suggests, because its lines are very long.

REPORT PATH: state/consults/gates/2026-12-24-v0-2-twin-1-a-tile-that-loses-rows-reads-incomplete-build-gate-architect.md

No call was refused.

---

*Filed by the custodian as it arrived, (21364 bytes, sha256 e9c142ddc81f880b7d546c0cac0ad840e7275554d151ec2dfd11882efbffe1af). No word of the twin changes by this record: the words for item 98, for row L5, for the test file's header and for the pull request's body wait for the reviewer's gate and then for the advisor.*
