VERDICT: PASS WITH NOTES - a click that finds nothing, form gate, architect: the cut between session and canvas right; a wrong "no feature there" left none beyond those named; the large file without boxes, a cure without the engine a first look with no row limit, only for a file that fits the render budget, as its own piece; a sentence of the human's that changes beyond the one named none; blocking findings 0, of them wording alone 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Read: form.md whole, the folder's named files, main at b3abb206. All by reading; I ran nothing.

**THE SEVENTEEN ANSWERS**

1. **Owner.** The right cut. Only the session knows look, tiles, streams and unplaced rows. Only the canvas knows the camera and what is not drawn yet. Neither could say it alone.

2. **Whole.** Sound for every state I walked: running, ended short, superseded (`onTileSuperseded` clears the tile or marks it partial), evicted, lost owner, Cancel, refused twice, no frame. Two looks cannot mix: `reissueUnrestricted` resets look, tiles, `tilesEndedShort` and unplaced rows in one turn. The frame survives, but holds no rows. A row with no geometry in the first look ends that stream as failed (`binary_value` in the engine), so the look does not falsely count as complete. `isBoxWhole` is rightly left aside. The risk of taking the wrong one is real: F9.

3. **`shownViewIsPlanned`.** No caller's answer changes. The part moves unchanged and its guards stay before it, the withdrawal on a move included.

4. **The place.** Right by ADR-010 rule 1. At a large zoom-out every tile under the pixel must be whole, and a truncated cover means not known. Two edges need words: F1, F2.

5. **The mark.** Enough, with the one-frame gap the form names, and the smallest. If `render()` returns early the mark stays, which errs to "not known". A batch leaving the map sets no mark; the residency answers there. The form gives the wrong reason: F3.

6. **Absent is not known.** Right: it fails to the safe side. The arm with no session loses only the clear, in an instrumented build.

7. **No recorder row.** Right. View state, no command (ADR-006). A row stands for something applied, and here nothing is.

8. **The kind.** One union that grows is the better shape now: the switches are exhaustive and a new kind does not compile until handled. A second member would pay only if "several" must also say that the place is not whole. Section 9 is whole for each order, but for F3.

9. **The large file.** The form's "none" is too wide.
   - For the line: with `hasUsableCovering` false, `issueUntiledQuery` could ask with no row limit. `build_sql` adds a limit only when one is given, and the unplaced request already asks so. `lookDeliveredAll` would need a matching condition. It helps only a file that fits the render budget, and it changes what is fetched, so it is its own piece. Above the budget I see none.
   - For the clear alone: a control of its own in the Feature tab, shell only, also its own piece.
   - When the old string comes there is right. The ways to clear are right but for one: F8.

10. **The human's string.** No other sentence of theirs becomes untrue or moves. But the line now claims knowledge, while rows that could not be read do not stop it. The status bar drops its complete sentence for such rows (`residencyStatusText`); the tab's line does not. Ruled, so no fault, but the human should be told: F5.

11. **Limitations.** 130's new words are untrue in two places: F4. 90, 126 and 127 stand. 94's text stands; its comment counts two marked "Last click" lines, and a third exists while the new line keeps its mark: F10. No ADR or document under docs speaks of a click that finds nothing. The e2e readme lies outside my places.

12. **Tests.** Predictions are told as such. Rows of 2.2 with no test of their own: tile let go for room; tile cut by the budget or robbed of an owner; first look cut or at its limit; filter refused twice; stream refused before it starts; no usable box column (only R2). Cover past the bound is said. F7.

13. **The window.** R1 and R2 show both answers and the wire. R2 works through the row limit and the missing column, not through a fill. If R3 finds no counting try, the case in the title is not shown in the window: F6.

14. **Not beside another piece.** Needed: the piece edits the session and `shownViewIsPlanned`. The form names no open piece on that path. On main the complete sentence on a move and the map after a twice refused filter are in. 469 and 477 do not touch the session, so section 9 does not contradict the rule. F11.

15. **Ceiling, stops, sight lines.** The ceiling can be met: 17 files expected of 18, and the parts add up to 640. One stop is missing, R2 failing: F6. Each sight line can be checked by reading.

16. **Posture.**
(a) docs/09: changes nothing. No new read, write, log line, file or permission.
(b) ADR-019, ADR-020: changes nothing. No new consumer, ticket, stream or origin.
(c) What the page may call: changes nothing. No command is added; one fewer local record is made.

17. **For the trial of sketches.** The sheet and the second run had shown none of my findings. They showed that each change turns its test red for the meant reason. All of F1 to F11 came only by reading: F3, F4 and F8 from code the sketch does not touch, F1 and F2 from geometry no test sets up, F5 and F6 from what the texts claim.

**FINDINGS** (none blocks)

**F1. Evidence, not blocking.** Section 5 would be disproved by correct behaviour. In a line or point file, a click within the reach of the map's edge gives a place that can enter a tile outside the plan's cover. `isPlaceWhole` then says false while "Showing all features in view." rightly stands. The new line is true there, since a symbol from outside may reach in.
OLD: `the new line stands at rest under "Showing all features in view.";`
NEW: `the new line stands at rest under "Showing all features in view." for a place that lies whole inside the view shown;`
Also: R1 takes its empty pixel away from the edge, and 2.4 gets a row for this case.

**F2. Evidence, not blocking.** R4 can pass over a gap. `computeAuthoritativePixelBbox` adds the pixel only to the right and below; R4 allows one pixel more on every side.
OLD: `Not larger than the reach of 2.5 plus one pixel`
NEW: `On each of the four sides, no click finds the feature when the feature lies outside the box of section 3`

**F3. Correctness, wording alone, not blocking.** Evidence: `pushTileBatch` sets the mark; `evictTile` in `tileResidentSet.ts` removes the entry or fills `lostIds`.
OLD: `the mark covers it for a click`
NEW: `the residency covers it here, since a batch that leaves takes its tile's entry with it or leaves a tile that lost rows, so the place is not known to be whole; the mark of 2.3 is not set for it`
In that gap the clause "no drawn feature was found there" can be untrue: `pickCandidateAt` gives null for a layer whose batch has left while it is still on the screen. It lasts only until the next drawing, so it goes into the source comment beside the gap of 2.3 and does not block.

**F4. Correctness, wording alone, not blocking (a proposal the advisor still rules).** Limitation 130, not the human's wording.
(a) In Select, a click on another feature does not replace the inspected one (`clickEffect`).
OLD: `A click on another feature still replaces the inspected one, unless it is pinned.`
NEW: `With the Navigate tool, a click on another feature still replaces the inspected one, unless it is pinned. Where the tab says *"Last click: no feature there."*, a feature whose stored box does not enclose it (item 90), or one that could not be read (item 127), can still lie there.`
(b) If the first look held every row, the place is whole while tiles or the unplaced request still run (part 1 of 2.2).
OLD: `This is so while the map fills, and where an area`
NEW: `Unless the first load brought every row that passes the filter and the map still holds them all, this is so while the map fills, and where an area`
OLD: `It is also so until the features`
NEW: `It is then also so until the features`

| Clause | Code |
|---|---|
| Navigate, unless pinned | `clickEffect`, its branches for the tool and the pin |
| Item 90's feature | tiles ask by the stored box; `isPlaceWhole` cannot see it |
| Could not be read | `unread` does not stop "whole" |
| Unless the first load brought every row | `lookDeliveredAll` and the look's entry, asked first |

**F5. Correctness, wording alone, not blocking.** The human is asked about "known to be whole" without its two exceptions.
OLD: `and it names the file with no usable box column as 2.4 has it.`
NEW: `and it names the file with no usable box column as 2.4 has it, and that the old sentence can still be wrong for a feature whose stored box does not enclose it and for a row that could not be read.`
Also in 2.2, since `left_out_by_a_guard` in the engine leaves rows out uncounted:
OLD: ``and the status bar counts them (`unread`).``
NEW: ``and the status bar counts them (`unread`), save a row with no geometry, one too short to read and an empty point, which are left out without a count (limitation 127).``

**F6. Evidence, not blocking.** R2 carries less than the form says, and its failure is no stop.
OLD: `Then R3 is "not shown", and R2 carries the proof.`
NEW: `Then R3 is "not shown": R2 proves in the window only that a place not known to be whole gives the new line and keeps the feature, and the case of a fill rests on T-2 to T-6. The report says so.`
OLD: `R1 fails; R4 finds a larger reach;`
NEW: `R1 or R2 fails, or is VOID twice; a counting try of R3 gives the old line or clears; R4 finds a larger reach;`

**F7. Evidence, not blocking.** Described change to 4.2: one more session test with named assertions that a place is not whole (i) over a tile with no entry, (ii) over a tile the canvas reads as partial, (iii) with unplaced rows `unavailable`, (iv) after a first look that reached its limit. Its changes: ask only `tilesEndedShort` and not the canvas; let `unavailable` pass as answered; drop the limit from `lookDeliveredAll`. It fits the 300 test lines if the rig of P-5 is used. If one cannot be built there, the form names it as held by no test.

**F8. Documentation, wording alone, not blocking.** Evidence: `handleRecovered` calls `handleAdmitted` when a start's Recover opens data.
OLD: `of another file, the same file or a project (`
NEW: `of another file, the same file or a project, or by a Recover that opens data (`
And for answer 9:
OLD: `For the line: none seen without a change in the engine`
NEW: `For the line: a first look with no row limit would need no change in the engine, but it serves only a file that fits the render budget and changes what is fetched, so it is a piece of its own; above the budget, none seen without the engine`

**F9. Architecture, not blocking.** Two functions of near names will stand side by side with opposite answers for ground only asked for. Described change to section 3: the comment of `isBoxWhole` says that it is true for planned ground and with no frame, and that a click must ask `isPlaceWhole`; the comment of `isPlaceWhole` names the other in turn. Comment lines only.

**F10. Documentation, not blocking.** Described change to section 8: if the new line merges with its mark, the comment of limitation 94 says three lines and not two; if the mark goes before the merge, it stays.

**F11. Documentation, not blocking.** Described change to the head: the custodian names the open pieces on the status path at dispatch, or writes that there is none.

**WHAT I DID NOT ESTABLISH**
- Which pieces on the status path are open: the plan, governance/PLAN.yaml, lies outside my places.
- Whether the e2e readme or the walkthrough has a sentence that becomes untrue, and how `make-fixture` takes its options: outside my places.
- deck's real pick reach, also at a fractional pixel ratio, and whether `pickObject` sees layers before deck's next frame: deck's source lies outside my places. R4 answers the first.
- Whether a fill at opacity 0 can be picked. If not, both lines can stand over a loaded feature. That is so today and is not about loading.
- The heads of 469 and 477 beyond the two diffs.

REPORT PATH: state/consults/gates/2027-01-01-a-click-that-finds-nothing-while-the-view-is-still-filling-form-gate-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
