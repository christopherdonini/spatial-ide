BOTH BUILD GATES JOINED: places 7, the gates agree in 1, differ in 6; texts for the advisor to fence 6; clauses of the note 26, untrue 0; code lines changed 0; points for a grade 1; new nodes proposed 2.

`cut/an-area-cut-at-the-render-budget-is-asked-for-again @ 1966876bff4eadb3f5c9abea909d3c5218c93643`

How I counted: of the 6 that differ, 3 have other words from each gate (section 2.5, the note, K3), and 3 are comments that only one gate names. No finding of one gate contradicts the other on what the code does. "Untrue 0" is of the joined note; what each gate struck from the earlier draft is under answer 3. I read and ran nothing; every result of a run or probe below is taken from the two gate reports. "Reading" means I read it in the code at the head.

REPORT PATH: state/consults/2026-12-27-an-area-cut-at-the-render-budget-both-build-gates-joined-for-the-advisor.md

## 1 and 2. The amendment: sections 2.5 and 2.6, and the tenth file

```
### Amendment 1, <date> (after both build gates: the words of sections 2.5 and 2.6; one row of the walkthrough, class 9; no code)

By ADV-<id>. Sections 2.5 and 2.6 and their table are read with this. No word of a status sentence changes.

Section 2.5.

- **The paused ending.** It is shown newly in a fill that did not run before, wherever the flag goes up again while tiles wait and all held tiles together are at or above the fraction: a tile is cut again; another tile is cut for the first time; or a plan at or above the fraction raises the flag though no tile is cut again (order 9). It is true there of the tiles that wait: none of them starts without a further plan or a new look. Up to three tiles already asked for can still be loading under it. A move after which the protected tiles still hold the fraction or more loads nothing either. Both are as on the base.
- **The finished ending.** The same cases, where nothing loads or waits any more. It is true there in that nothing starts until the map is moved. One feature larger than the free room can leave part of the budget free under it, as on the base.
- **The budget line with no ending.** It can stand while tiles still load and none waits. It can also stand where tiles wait while all held tiles together are below the fraction, because one feature was larger than the free room (order 20); there it stands at rest too, until the next plan, a Cancel or a new look, and does not say that nothing loads. The line itself is true. The base shows it in a first fill.
- **No sentence, and the complete one.** No sentence is shown while a tile that such a fill let go loads again. The complete sentence is no longer shown at once at a move back to that ground, where the base still held the tile. It comes when the tile has ended clean; that load can also be cut, fail, be refused or be stopped, as any other.

Section 2.6.

- **Point 2.** The first look is protected whole while its extent meets the view. In the head run it held 1,047,351 vertices; the figure near 900,000 is older. A view whose protected tiles, the look among them, hold the fraction or more stays cut until a plan finds them below it. That can be while the look is still in view, as at step b2. At step b1 and the small pans of step e, 15 plans, the sum was 1,999,943 to 1,999,978; without the look it was 952,592 to 952,627. That is arithmetic on the trace; no run without the look was made.
- **Point 5.** The next plan that covers the tile asks for it again, within the bounds of claim C1.

Scope, class 9. A tenth file joins section 7: `frontends/shell/MANUAL-WALKTHROUGH.md`, row K3, one dated addition, no code. It replaces the default of section 2.8 and is declared before the edit.
```

| Clause | What shows it | Found by |
|---|---|---|
| Paused: cut again | `fillActivity`, `setOverBudget` at an ingest cut; T5 | the form |
| Paused: first cut of another tile | probe r-10, first-cut case | reviewer |
| Paused: order 9, no cut | `applyTileViewportContext`; r-10 and r-42, order 9 | reviewer |
| Waiting tiles start only by a plan or a look | `drainQueueIfRoom` returns while the flag is up | both |
| Up to three still loading | `fillActivity` tests "stalled" before it looks at loading tiles; r-42 (3 in flight, 74 wait) | this reading; neither gate names it |
| A move that loads nothing | `onCameraChange`, `hasHeadroom`; head run, 15 plans | both |
| Finished ending, nothing starts | `settledState`; T7 | both |
| Part of the budget free | `trimBatchToVertexBudget` stops at the first row that does not fit; T5 | both |
| No ending while tiles load | `fillActivity`; r-10 | reviewer |
| No ending at rest | `fillActivity` with headroom; order 20 | both |
| The base shows it too | r-43 | reviewer |
| No sentence at a re-load; complete not at once | `emitResidencyStatus`, `relinquishFill`; r-10, let-go case; T8 | reviewer |

No clause is left without a proof. **Taken:** the reviewer's list, because it covers more showings, with the architect's two limits (a move can load nothing; budget can be free).

**Section 2.6, where they differ.** The architect lets the text say only what the sums show; the reviewer calls the look the reason. I take the architect's: the sums do not show what a view without the look would have asked for.

**For the grade:**
1. Met at 15 of the 21 traced plans: b1 in 6 of 6, the small pans of e in 9 of 9.
2. The user sees the budget line with its paused ending, nothing loads, and the area stays empty.
3. One notch further in (b2) the area was asked for and came whole, 6 of 6.
4. None of the form's stops is met; the base does the same and does not fill at b2.
5. The node `the-first-load-is-kept-whole-while-its-extent-meets-the-view` holds it, ungraded. I advise S3.

## 3. The note at ADR-028

```
## Appended note, <date> (the advisor's ruling under the delegation of 2026-11-13): a tile cut at the render budget sets the latch at a plan only while the tiles that plan protects hold the declared part of the budget

**Trigger.** In a run of the app on main (`state/consults/2026-12-26-an-area-cut-at-the-render-budget-then-a-zoom-in-tester-report.md`) a zoom in, a small pan, and a zoom out and in did not bring back a tile that the budget had cut. That met Amendment 3's first reopen condition. The piece `an-area-cut-at-the-render-budget-is-not-asked-for-again-while-it-stays-in-view` is the answer. **Decision.** At a plan, a tile that the budget cut and that the view covers sets the over-budget latch only while the tiles that plan protects (the view's own tiles, and the first look while its extent meets the view) together hold at least the declared part of the ceiling (`HEADROOM_REFETCH_FRACTION`). Below that part it does not, and it is asked for again as any incomplete tile is. A cut at an ingest sets the latch as before. What is protected, the cover, the order in which tiles are let go, the headroom rule, the drain rule and the words of every status sentence are unchanged; what a plan asks for, and when some of the sentences are shown, changes with the latch. **What it narrows.** The notes "the 2026-09-09 exception is closed on both paths", "a row lost with its owner keeps a tile incomplete, and is not counted as the render budget", "a tile whose stream failed stays incomplete until one ends clean, and stopping its new stream is not counted as the render budget" and "a tile stopped by a Cancel is asked for again by a plan that covers it, and is not counted as the render budget", in what each says the latch counts: for a cut tile at a plan it now holds only at or above that part. Of what the last of them leaves: a cut tile no longer makes each plan whose view holds it set the latch. Its clause "without headroom nothing new is asked for" holds only where the latch is up when the plan begins and stays up. A plan that begins with the latch down can ask for up to three tiles without headroom, let the rest wait and set the latch at its end; a plan that lowers the latch then asks without that test. Its clause "with headroom at most three tiles are, and the rest waits" no longer holds, because headroom means that the sum is below that part, and the latch goes down. The first look still never counts as a cut tile; while it is protected, its vertices count in the sum. The note above this one whose heading says "on release/v0.2" speaks of that branch: for main, the notes above it hold, as this note narrows them. **Consequences.** Once a plan finds the protected tiles below that part, the exits that Amendment 3 names in its consequence 1 ask for a cut tile again, within the bounds on tiles. While they hold that part or more and the latch stands, a move asks for nothing, and the declared partial view of that consequence stands. ADR-006 class 1; no wire change; no performance claim. No eviction rule changes; a later comparison of arms across this change declares it all the same, as consequence 5 asks for Amendment 3's own change. **What is left.** A view whose protected tiles hold that part or more keeps its area cut, also where the status line says that filling is paused until the next pan or zoom. The first look is protected whole while its extent meets the view. One tile that holds that part by itself, or with the first look for as long as the view meets it, is not asked for again by a zoom in. A tile with a feature larger than the room is asked for and cut once at each plan below that part. A row can be lost because the tile that held it was let go during the new load; the note on a row lost with its owner says what follows. A tile can still be loading when a plan sets the latch, the plan that asked for it or a later one: if it then ends clean, the budget sentence can stand over a view that is whole until the next plan or a new first look. **Reopen if** a plan whose protected tiles hold less than that part leaves a cut tile of its view neither loading, waiting, asked for nor refused, though the bounds on tiles did not leave it out, or sets the latch for it; or if a run meets a budget sentence at rest over a view that is whole.
```

All clauses are true at the head. Symbols are in `WorkingCanvas.tsx`, `candidateArmSession.ts` and `tileViewportStreamManager.ts`.

| No. | Clause | Shown by |
|---|---|---|
| 1 | The run and its three acts | the report named |
| 2 | Reopen condition met | Amendment 3, read against that report |
| 3 | The latch rule | `fits`, `viewFillsBudget`; T1, T3 |
| 4 | What is protected | `protectionSetFor`, `protectedVertices`; T6 |
| 5 | Below: asked for again | `handleViewportChange`, second plan; T1, T2 |
| 6 | A cut at an ingest | `ingestTileBatch`, `setOverBudget`; T5 |
| 7 | What is unchanged | none of those lines is in the diff, by the gates |
| 8 | Four notes narrowed | their headings and latch paragraphs, read |
| 9 | Not each plan | T1 |
| 10 | "without headroom", narrowed | `onCameraChange`; T3 |
| 11 | Latch down: up to three, then set | `onCameraChange`, then `fits`; r-42 |
| 12 | A plan that lowers the latch | second plan runs with the flag down; T2 |
| 13 | "with headroom" no longer holds | reading: protected tiles are part of all held tiles |
| 14 | The look: never cut, but counted | `anyPartialInView`, `protectedVertices`; T6 |
| 15 | The branch's note | its heading and closing line |
| 16 | The exits, below | T1, T2; b2, 6 of 6 |
| 17 | At or above: nothing | `onCameraChange`; T3; b1 and e |
| 18 | Class, wire, performance | the diff, by the gates |
| 19 | No eviction change; comparison | `planTileEviction` untouched; consequence 5 |
| 20 | Kept cut, also when paused | b1 and e |
| 21 | The look whole | `protectionSetFor` |
| 22 | One tile | reading only; the grid level is fixed |
| 23 | A large feature | `trimBatchToVertexBudget`; T5 |
| 24 | A lost row | the note named; T11 |
| 25 | The budget line over a whole view | probe on order 9; T7 |
| 26 | Reopen | a condition, not a claim; each part can be observed |

**What the gates struck, and what I took.**
- *Exits:* both call the clause that they simply hold again too wide. Taken: clauses 16 and 17.
- *Which notes:* the architect names the first and last, the reviewer all four. Taken: four. The Cancel note replaced the two of 2026-12-22 only for a tile stopped before its end.
- *Clause 25:* the draft put it in one plan. The reviewer shows that one plan can ask and a later one raise the latch. Taken: the reviewer's.
- *Clause 19:* both call the old words untrue as put. Taken: the architect's.
- *"With headroom":* only the reviewer names it. Taken.
- *Clauses 20 and 22:* only the architect names them. Taken, with "for as long as the view meets it".

## 4. Comments in `WorkingCanvas.tsx`

Each OLD stands once in the file. Comment lines only.

(a) At the return, named by the architect:
```
OLD
        // And it counts them only while the protected tiles hold `HEADROOM_REFETCH_FRACTION` of the budget: below that, the view does not need it.
NEW
        // And it counts them only while the protected tiles hold `HEADROOM_REFETCH_FRACTION` of the budget: below that, a plan can ask for the cut tile again.
```
The architect's own words say there is room to ask. Room is not certain (order 20), so I say only that a plan can ask.

(b) In the interface comment, named by the reviewer:
```
OLD
   * `UNTILED_FIRST_LOOK_ROW_LIMIT`, would otherwise latch `fits` false at every view containing it,
NEW
   * `UNTILED_FIRST_LOOK_ROW_LIMIT`, would otherwise count as a cut tile at every view containing it, and latch `fits` false where the view fills the budget,
```

(c) Above `anyPartialInViewNow`, named by the reviewer:
```
OLD
        // `UNTILED_FIRST_LOOK_ROW_LIMIT`; if its key reached this loop, every fit view containing it
        // would latch `fits` false, stalling `drainQueueIfRoom` at plan time -- see
NEW
        // `UNTILED_FIRST_LOOK_ROW_LIMIT`; if its key reached this loop, it would count as a cut tile at every view containing it,
        // and latch `fits` false where the view fills the budget, stalling `drainQueueIfRoom` at plan time -- see
```
Four lines are replaced, at most 8 more changed lines: the file at most 85 of 100, the piece about 700 of 850.

## 5. Row K3

**Take it.** The step says to zoom until the text changes. In 6 of 6 b2 steps the text that came first was one the row does not name, so a hand would stop there and report a fault. The architect leaves it optional; the reviewer wants it. Added at the end of the expected cell:

```
 **[Dated <date>]** While tiles load the line shows nothing. The first sentence after that can be *"Filling has finished for this view — some areas were not loaded; pan or zoom to load them."* Zoom in further until the sentence above comes; that is not a finding.
```

The reviewer's words promise the sentence after one more notch; I do not, since the file and the window decide that. It does **not** fit the nine files: it is a tenth, declared in the amendment above.

## 6. The four untrue showings

Cases 1 to 3 are the same facts counted two ways: the reviewer counts only what is new and undeclared, the architect every sentence that does not hold where it is shown. Case 4 is a real addition by the architect. All four are on the base too, and all four stay with this piece.

| Case | Where it is held |
|---|---|
| 1. The budget line over a view that is whole | node `the-budget-sentence-can-stand-over-a-whole-area-until-the-next-move` |
| 2. Paused "until the next pan or zoom", and the move loads nothing | the human's list, ADV-2026-12-26-33 item 13 |
| 3. "the render budget is full" while one large feature leaves room | not found in the plan nodes beside this piece, nor in item 13 |
| 4. The advice to zoom in, where one tile holds the fraction | with the look: that node. One tile alone: not found |

I read those nodes and that item, not the advisor's own list. The words in cases 2 to 4 are the human's; none is reworded here. Two nodes proposed, both S3, both behind the product work:

- `the-line-says-the-budget-is-full-where-one-large-feature-left-room`: the finished ending can say that the budget is full while part of it is free. First step: the sentence and the case go on the human's list.
- `one-area-that-fills-the-budget-alone-is-not-refined-by-a-zoom-in`: the grid level is fixed, so a zoom in does not split the tile, and the advice to zoom in does not help. By reading only. First step: one run on a file that holds such a tile.

One small thing beside these: "Filling is paused" can stand while up to three tiles still load, on the base too. The amendment says so; I propose no node.

## 7. Gate line G against Amendment 4 of the covering form

1. The key, and whether it is protected: **yes**, Z2 adds it to the extra protected keys.
2. That the rows would then count in the sum: **yes**, in words. The figure of the look is not given and is not needed, because the rows are left out.
3. Which of the three ways: **yes**, the rows do not count; the other two are refused with reasons.
4. A test like T3 with that key: **yes**, S21, with mutation M40.

## 8. The reviewer's F6

**Leave it.** The code compares with `>=`; that is plain by reading. If it were `>`, one plan at the exact number would ask once more. A test is about 12 lines and fits the file's ceiling (507 of 560), but costs a declaration, a run, a mutation and a read. The closing amendment says that exact equality rests on reading.

## 9. The read, and the order

1. **Main in first.** The end of ADR-028 has moved on main since the head, and the note must stand after the branch's note and its closing line.
2. **One commit of words:** the amendment, then the three comments, K3 and the note, as fenced.
3. **One narrow read by the reviewer:** the note against its table; the amendment; K3; a script that shows only comment lines changed in `WorkingCanvas.tsx`; each path that main and the piece share.
4. **The closing amendment,** references only. It also says: no result shows the `hasHeadroom` half of CA7; exact equality is by reading; which tries and steps were not run at the head.
5. **The merge request.**

By AUTONOMY section 31 none of these words needs a new gate, as none is the human's. I advise the read because the joined words are neither gate's own.

## What the advisor is asked

1. Fence the amendment (1 and 2)? Yes, as it stands.
2. Grade the first look's protection, met at 15 of 21 plans? S3, under its node.
3. Fence the note (3)? Yes, at the end of ADR-028 after main is in.
4. Fence the three comments (4)? Yes.
5. Take K3 with a tenth file (5)? Yes.
6. Open the two nodes and put case 3 on the human's list (6)? Yes.
7. Is gate line G answered (7)? Yes, all four points.
8. Leave the test at exactly the fraction (8)? Yes.
9. One narrow read, in the order of 9? Yes.

## Files read

In `D:/wt/read-main-677b4485`:
- the architect's build gate and the piece's form, whole
- ADV-2026-12-26-33, -46, -62 and ADV-2026-12-27-07
- ADR-028 from Amendment 3 to its end
- the covering form's Amendment 4
- `governance/PLAN.yaml`, the nodes beside this piece
- `frontends/shell/MANUAL-WALKTHROUGH.md`, row K3
- `KNOWN-LIMITATIONS.md`, items 5 to 10 in part

In `D:/wt/read-cutarea-1966876b/frontends/shell/src`:
- whole: `residency/candidateArmSession.ts`, `residency/residencyStatus.ts`, `residency/candidateArmSession.cutArea.test.tsx`, `canvas/tileIngest.ts`
- in part: `canvas/WorkingCanvas.tsx`, `streaming/tileViewportStreamManager.ts`

And `D:/wt-data/cutarea-join-1227/build-gate-reviewer.md`, whole.

No call was refused.

---

**Filed by the custodian as the architect gave it, unchanged. Its texts are drafts until the advisor rules on them.**
