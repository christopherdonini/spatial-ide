NARROW READ: PASS WITH NOTES — a Cancel inside the wait cannot leave the complete sentence over a view not asked for
REPORT PATH: state/consults/gates/2026-12-23-the-fit-after-a-move-is-planned-narrow-read-reviewer.md
Reviewed: form-fit-joined.md (16918 bytes, sha256 8c32a4e18cf96f14eef734c7f9496bc80992c733bc5d346ba0eef37a8297cd9e), against main @ cf85993b26586b15e91ab1a8b8c4c597e649f537

Every test, mutation or run outcome here is a PREDICTION. I read code and ran two text scripts; I built nothing. No claim about speed.

**Before the commit:** N1 to N3 (BLOCKING). They are words only, in the ADR-028 note and its table; the advisor fences the note. N4 and N5 do not block. The design stands. None of these sentences is the human's wording.

## Topic 4. A Cancel inside the fitted view's wait

F is the fitted view, V the moved one.

| Step | Code | The line |
|---|---|---|
| The fit | the block marks the change pending and gives the wait F | no complete sentence: `settledState` needs no pending change; a standing one is cleared |
| The press | `relinquishFill` drops the tile work, sets `hasPlanned` and `standingWithinBudgetComplete` false and `relinquishClearPending` true. With a frame it also cancels the look the session holds. It leaves the wait alone | "Filling stopped …"; on a first open with no frame, the variant saying the first data load still runs |
| Press to plan | a late batch or look's end cannot replace it: `hasPlanned` is false, and `nextResidencyStatus` refuses both budget events over a stopped sentence | the stopped sentence stands |
| The wait ends, frame present | `handleViewportChange` plans F, sets `hasPlanned`, sends `candidate-fill-progress` | cleared, then silent while tiles are tracked |
| At rest | `isFillComplete` reads every tile of F's cover | complete only when all of F is whole |

**Cannot, by this ground:** after a Cancel, only a plan sets `hasPlanned` true again. The next plan is F's own box, a later move's box, or a new look's.

Other orders:
- **Second Cancel after the plan:** the same resets, and no wait is left. The stopped sentence stands.
- **Cancel before the fit, V waiting:** V is planned, its tile fits the map, the block then asks for F.
- **Cancel before the fit, V planned:** nothing more runs with a frame. The next move plans.
- **Cancel between a reissue and its mint:** the new look survives and may fit. If nothing is planned or pending, the block does not run, and guard (vii) stops the look's own plan. The stopped sentence stands.
- **Look's end before the press:** silent, the change being pending.
- **Look's end after the press:** with a frame, a cancelled look does nothing. With no frame, the stopped sentence is sent again and guards (iii) and (vii) stop its plan. If the wait ends after that, F is planned; if it ended before, F is not planned and the stopped sentence stands.
- **The over-budget state:** `isFillComplete` is false while the flag stands, and only a plan or a reissue clears it. Never complete.

**New, in neither gate's report.** If the Cancel stopped a tile whose rows are on the map inside F, `markTilePartial` marks it. F's plan then reads the latch (`isTileCutShort`) as over budget. The tiles it started (at most 3, `MAX_IN_FLIGHT_TILE_STREAMS`) go on, the queued ones are held until the next camera change, and the line names the render budget. It is not a false complete sentence, and it is so today after a Cancel and a move. After this piece it comes by itself. N4 names it.

**Orders with no part of the Cancel in them,** where the complete sentence can stand over area not asked for:
- a window enlarged after the fit (named in the form);
- a map with no size at the fit (named in the form);
- the drag and the 120 ms after it (a declared gap in `residencyStatus.ts`).

## Topic 1. Sizes and pairs

- form-fit.md and form-fit-joined.md have the sizes and hashes given.
- The 26 pairs, with the nine NEW blocks from section 3 of the list, give form-fit-joined.md byte for byte. Each OLD stands once and none overlap.
- All 18 R pairs and all 15 A pairs are taken or named.
- The note is 1606 bytes with the hash the list gives. It is A1 whole plus the Reopen paragraph.
- One reason in the list is inexact: at J7 it says R5 gives two of the same rows; R5 gives three. All three are in A2, so nothing is lost.

## Topic 2. The nine places

| Place | Keeps both gates? | True? |
|---|---|---|
| J2 | yes | yes; `isTileWhole` and `tilesEndedShort` are absent from the merge's first parent and present at the merge |
| J3 | yes; "a resize" became the narrower "a window enlarged" | yes; a smaller window lies inside F |
| J4 | yes; A5 names all of R3's comments and one more | yes |
| J6 | yes | two clauses and the Reopen are too wide (topic 3) |
| J9 | mostly | too wide for a first open with no frame. The reviewer's request to record the Cancel before a mint and the failed first look in the source comment fell away (N4, N5) |
| J17 | yes; the dropped sentence stands in A8's words | yes; `outcome.fitAnchor` exists |
| J22 | yes, M6 and M8 both | yes |
| J24 | yes, the larger figures | yes |
| J25 | yes | yes, 517 |

## Topic 3. The note, clause by clause

| Clause | True against the design? |
|---|---|
| condition (2) is met, by a run of the app | true (the tester's table) |
| moved before the first batch, then fitted; complete over tiles not all asked for | true |
| the piece is the answer | true as a statement of purpose |
| the fitted view takes the replaced view's place and is planned when the wait ends | true with a frame and a size; the exceptions must be said |
| a later move or a new look takes its place | true |
| with no frame, the look's clean end plans the shown view, as before | **not true after a Cancel**: guards (iii) and (vii) |
| no completeness claim while the fitted view waits | true |
| latch, protection, cover and fit unchanged | true, as rules |
| an enlarged window can show area not asked for until the next move | true: `lastQueriedRef` is null |
| a Cancel in the wait does not stop its plan | **not true on a first open with no frame when the wait ends** |
| class 1; no wire change; no performance claim | true |
| later comparisons declare it (Amendment 3, consequence 5) | true, as the two notes before it say |
| Reopen | holds against a larger window; **does not hold against a map with no size** |

**The Reopen paragraph.** With no size at the fit, `shownViewportBbox` answers null and the block does nothing. V's plan can then carry the complete sentence over a view the fit placed and no plan asked for. The note's own condition would be met by something it leaves and does not say. N1 says it and closes the condition.

N1's changed clauses, checked:
- "unless a Cancel came first": guards (iii) and (vii).
- "if a tile frame exists when the wait ends": `onCameraChange` answers `no-frame` otherwise, and `handleViewportChange` returns.
- "gives no view to ask for": `shownViewportBbox` at a zero size.
- "the area shown at the fit": the box the block reads in the same turn as the fit. If nothing was replaced, the look's end plans the shown box.

Both frame cases need a press inside one 120 ms wait. They would not block a document sentence; they block here because ADR text is red-line text.

## Topic 5. Leftovers

- **Ceilings:** 16 + 26 + 420 + 35 + 20 = 517, five files, stop at 540. They agree.
- **Mutations:** the table, R3, the recorded list and the gates' list agree on M1 to M8. M5 is run by the worker and not repeated by the gates, as in the draft.
- **M6 with P4, and M8 with P1 to P5:** predicted red.
- **The assertion on whole tiles** uses the same canvas predicate that the complete sentence reads, so it should hold on a right build.
- **Comments of section 2:** the four are the right ones in the edited files. `App.tsx`'s comment at the Cancel handler also says that tiling resumes on the next camera change. That is already inexact today after a move, and the file is not edited. To the advisor.
- **Section 8** agrees with the change.
- **Harmless:** two lines of section 2 still say what each form gate says. Both gates have answered.
- No test holds a Cancel inside the wait; it rests on reading.

## Topic 6. Posture

- docs/09: changes nothing.
- How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- What the page may call: changes nothing.

## The pairs

Against form-fit-joined.md; each OLD stands once. After all five: 18324 bytes, sha256 a58b60ce654808293a597d69a15ab11f504b0cdde8fa908fb83cd9c52bc04461. The new note line: 1793 bytes with its quotation mark, sha256 92c79e7b3bfddcc8aa2e5fd5ca8d1c6019fe982c17491126cde5f9f38e631a4a.

**N1** — the note — BLOCKING (a proposal for the advisor's fence)
OLD
~~~
> **Trigger.** Amendment 2's reopen condition (2) is met: in a run of the app (`state/consults/2026-12-22-apply-then-a-pan-before-the-first-batch-one-run-of-the-app-tester-report.md`), a map moved before a new filter's first batch was then fitted to that batch, and the complete sentence stood over a view whose tiles were not all asked for. The piece `apply-then-a-pan-before-the-first-batch-the-complete-sentence-over-a-view-never-planned` is the answer. **What changes.** When the automatic fit replaces a view that was planned or was waiting to be planned, the fitted view takes its place in the session's ordinary wait, and is planned when the wait ends, as a move of the map is. A later move or a new look takes its place in turn. Where no tile frame exists when the wait ends, the clean end of the first look plans the shown view, as before. While the fitted view waits, no completeness claim is made. **What does not.** The rules of the latch, the protection and the cover are unchanged, and so is the fit: it still replaces the move. **What is left.** A window enlarged after an automatic fit can show area that is not asked for until the next move. A Cancel pressed while the fitted view waits does not stop its plan, as a Cancel pressed just after a move does not. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **Reopen.** The complete sentence over a view that an automatic fit placed and that no plan asked for, at the size the map had at the fit, reopens this as a defect.
~~~
NEW
~~~
> **Trigger.** Amendment 2's reopen condition (2) is met: in a run of the app (`state/consults/2026-12-22-apply-then-a-pan-before-the-first-batch-one-run-of-the-app-tester-report.md`), a map moved before a new filter's first batch was then fitted to that batch, and the complete sentence stood over a view whose tiles were not all asked for. The piece `apply-then-a-pan-before-the-first-batch-the-complete-sentence-over-a-view-never-planned` is the answer. **What changes.** When the automatic fit replaces a view that was planned or was waiting to be planned, the fitted view takes its place in the session's ordinary wait, and is planned when the wait ends, as a move of the map is. A later move or a new look takes its place in turn. Where no tile frame exists when the wait ends, the clean end of the first look plans the shown view, as before, unless a Cancel came first. While the fitted view waits, no completeness claim is made. **What does not.** The rules of the latch, the protection and the cover are unchanged, and so is the fit: it still replaces the move. **What is left.** A window enlarged after an automatic fit can show area that is not asked for until the next move. A Cancel pressed while the fitted view waits does not stop its plan if a tile frame exists when the wait ends, as a Cancel pressed just after a move does not. A map that has no size when the fit comes gives no view to ask for, and the fitted view is then not planned. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **Reopen.** The complete sentence over a view that an automatic fit placed on a map with a size, when no plan asked for the area shown at the fit, reopens this as a defect.
~~~

**N2** — the clause table — BLOCKING, with N1
OLD
~~~
| with no tile frame when the wait ends, the look's clean end plans the shown view | the manager's `onCameraChange` answers `no-frame`; the look's terminal in `issueUntiledQuery` |
~~~
NEW
~~~
| with no tile frame when the wait ends, the look's clean end plans the shown view, unless a Cancel came first | the manager's `onCameraChange` answers `no-frame`; the look's terminal in `issueUntiledQuery`, whose guards (iii) and (vii) stop it after a Cancel |
~~~

**N3** — the clause table — BLOCKING, with N1
OLD
~~~
| a Cancel in the wait does not stop the plan | `relinquishFill` does not cancel the wait |
~~~
NEW
~~~
| a Cancel in the wait does not stop the plan if a tile frame exists when the wait ends | `relinquishFill` does not cancel the wait; `handleViewportChange` goes on unless the answer is `no-frame` |
| a map with no size at the fit: the fitted view is not planned | `shownViewportBbox` answers null at a zero size, and the block then does nothing |
| the Reopen paragraph is met by nothing the note leaves | a larger window shows more than the area shown at the fit, which was asked for; a map with no size is left out by its words |
~~~

**N4** — section 2, named and left — NOT BLOCKING
OLD
~~~
- Named and left: a Cancel pressed inside that wait does not stop the fitted view's plan, so the filling starts again by itself, and a second Cancel stops it. Today the same is so for a Cancel pressed just after a move. After a fit that replaced a view already planned it is new: on main such a Cancel holds until the next camera change. `relinquishFill` is not changed here, the comment at the block says so, and the advisor says whether this gets a node.
~~~
NEW
~~~
- Named and left: a Cancel pressed inside that wait does not stop the fitted view's plan if a tile frame exists when the wait ends, so the filling starts again by itself, and a second Cancel stops it. Today the same is so for a Cancel pressed just after a move. After a fit that replaced a view already planned it is new: on main such a Cancel holds until the next camera change. On a first open that has no frame by then, the Cancel does stop it: the look's end plans nothing after a Cancel, and the stopped sentence stands. If the Cancel stopped a tile whose rows are on the map in the fitted view, the plan can read the over-budget state: the tiles it started go on, the queued ones wait for the next camera change, and the line names the render budget. That too is so today after a Cancel and a move. `relinquishFill` is not changed here, the comment at the block says so, and the advisor says whether this gets a node.
~~~

**N5** — section 2, named and left — NOT BLOCKING
OLD
~~~
- Named and left: a move or an Apply inside that wait takes the fitted view's place, as it does for any waiting move. A canvas of no size gives no box, and the block then plans nothing; the source comment says so.
~~~
NEW
~~~
- Named and left: a move or an Apply inside that wait takes the fitted view's place, as it does for any waiting move. A canvas of no size gives no box, and the block then plans nothing. After a Cancel between a reissue and its mint, or a first look that fails, the fitted view may stay unplanned until the next move; the line then says that filling stopped or that loading failed, and never the complete sentence. The source comment says these.
~~~

## To the advisor

1. The fence of the note, with N1 to N3.
2. The node on a Cancel inside the wait: if you open it, it should also carry the over-budget reading after a Cancel (topic 4). That one exists on main today after a Cancel and a move.
3. `App.tsx`'s comment at the Cancel handler: leave it, or give it to that node.
4. Whether a minimised window gives the map no size: I cannot say from the code.

## To the human

Nothing.

## Files read

- D:/wt-data/fit-narrow-1223: the six inputs, whole.
- D:/wt/read-main-cf85993b, in part:
  - frontends/shell/src: residency/candidateArmSession.ts, residency/residencyStatus.ts, canvas/WorkingCanvas.tsx, canvas/tileResidentSet.ts, canvas/tileGridConstants.ts (two constants), streaming/tileViewportStreamManager.ts, streaming/debounce.ts, App.tsx
  - ADR-028: Amendments 2 and 3, the two notes of 2026-12-22, and the outline
  - the tester's run report

## Departures

- One command ended with a change of directory to the root, against "Do not cd". It had no effect on any file.
- One output was longer than the tool shows. I cut it and reran it, and did not open the saved copy.
- I wrote join.mjs, apply.mjs and pairs.md in D:/wt-data/fit-narrow-1223/w. The read checkout is clean at its commit.

No call was refused.

---

*Custodian's filing note (2026-12-23): the reviewer's narrow read of the joined form, a draft on no branch, as it arrived (16852 bytes, sha256 9d398840c823fab430afed790c28f7bc0031adfbf3b5bb5da93af3a7e46bf6ce). Its five pairs were applied to that draft by a script, each OLD found once; three are on the note for ADR-028 and wait for the advisor's fence.*
