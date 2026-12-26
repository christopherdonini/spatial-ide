# An area cut at the render budget: both form gates of its repair, joined for the advisor

*Written by the custodian, 2026-12-26, for the word that step 3 of the form's section 9 asks for. Both gates: PASS WITH NOTES (`state/consults/gates/2026-12-26-an-area-cut-at-the-render-budget-is-asked-for-again-form-gate-architect.md`, `state/consults/gates/2026-12-26-an-area-cut-at-the-render-budget-is-asked-for-again-form-gate-reviewer.md`). They read draft 2 of the form, sha256 a1fd6c337174f39a86869f3dc166590b6394050eca6185a9df1dd4caf97efe7a. What blocks, blocks by words alone; both say that the design stands.*

**The whole form with everything below in it** is draft 3: `state/drafts/2026-12-26-an-area-cut-at-the-render-budget-is-asked-for-again-the-form-draft-3.md`. The form in it, below the note of its first line, has 40931 bytes, sha256 a421d2fd4c09619d04c05c7b8d23437a60ebfde4b054f0963abed8d65b70a780. Its two blanks, the base and the line on gates and ruling, stay open for the commit.

## 1. What both gates found

One gap. While the cut tile loads again, the map lets outside tiles go to make room. A row on a boundary can go with one of them. The line at rest then says that some areas were not loaded. That is true, and the next move asks again; but the form promised the complete sentence, and its table of sentences did not name the case. The architect adds two more cases of that sentence, and one place where the stopped sentence is newly shown.

Both say: the right repair; way 3 of ADV-2026-12-26-33 and nothing more; no order falsely complete, none that asks without end or at rest; no sentence untrue where it is newly shown; a dated note at ADR-028 is enough; gate line G is right; the posture's three lines change nothing.

## 2. Where one gate alone names words: in draft 3 as given

A4, A5, A6, A11, A14, A15; R5, R6, R11, R12, R13, R15.
- **R13 is a new test, T11,** for the lost row. The reviewer puts it at about 45 lines, inside the test file's ceiling. The table of section 7 is not changed.
- **A5 differs from the reviewer's own table.** The architect says that one ending of the budget line can stand in the other's place when a tile is cut again; the reviewer's table has "nowhere" for both endings. I took A5: whether tiles wait decides the ending, and that can change with the new load. This is my reading and no run.

## 3. Where both name different words for one place: one text for your word (ADV-2026-11-27-10 item 2)

**1. Section 1, C5.** A1, R1, both blocking. Taken: R1's text, with A1's third case put in: ground shown past the plan's cover.

```text
- **C5.** After C1, where every tile of the view ends clean, none is cut again, and none loses a row because the map let go the tile that held it, the complete sentence stands with no further move, unless a plan raised the flag in between, a tile of the view was left out by the bounds on tiles, or the map shows ground past the plan's cover. Where a row was lost that way, the line says that some areas were not loaded, and the next plan that covers that tile asks for it again, within the bounds of C1. *False if* the budget line stands in either case with no such plan, or the complete sentence stands while a delivered row of the view is not held.
```

**2. Section 2.4, order 3.** A7; R2 covers it by order 25. Taken: A7's text, pointing to order 25.

```text
| 3 | b1 to b6: the first notch below | the waiting tiles of the view and the cut tile, once each | complete; "... some areas were not loaded ..." where a row was lost with a tile let go (order 25) | yes |
```

**3. Section 2.4, order 24 and two orders after it.** A8, R2 (R2 blocking). Taken: A8's row 24, then R2's rows 25 and 26.

```text
| 24 | The same view planned again at the cut | nothing, but for order 20 | budget line | yes |
| 25 | As any order that ends complete, but the map lets go a tile that held a row shared with a tile of the view, after that tile's new load sent the row | as there | "... some areas were not loaded ...", not complete | yes; the next plan that covers the tile asks for it again |
| 26 | Two cut tiles in one view, then a plan below | both, once each | one cut again: budget line. Both end clean: complete | yes |
```

**4. Section 2.5, the sentence on areas not loaded.** A2, R3, both blocking. Taken: both lists of places in one cell, the lost row by its order.

```text
| "Filling has finished for this view - some areas were not loaded; pan or zoom to load them." | approved by the human | nowhere | orders 23 and 25; and after a plan below the fraction, where the bounds on tiles leave a tile of the view out, or the map shows ground past the plan's cover (order 22 after 3). True in each |
```

**5. Section 2.5, the stopped sentence.** A3 (blocking), R8. Taken: A3's text. It also says that the words "not loaded" are the human's; the comment above that sentence in `residencyStatus.ts` bears that out.

```text
| "Filling stopped - showing N features already loaded; the rest of this view was not loaded." | approved by the human, the words "not loaded" the human's | nowhere | where Cancel is pressed during a fill that did not run before (order 10 after 3). True there |
```

**6. Section 2.6, point 5.** A9, R9. Taken: A9's text, with the order named as R9 does.

```text
5. **A feature on a boundary** whose owning tile is let go can leave the view until the next move. It exists today and may happen somewhat more often. The line then says that some areas were not loaded (order 25), which is true, and the next move asks for the tile again.
```

**7. Section 5, step b, the head.** A12, R4 (R4 blocking). Taken: R4's text, with A12's clause on a tile that is cut again.

```text
| b | nothing asked at any notch; budget line; white at the last notch in at least one try | at the first notch with a sum below 1,800,000, probably b1, the chosen tile is asked for once and the waiting ones start; if it is cut again, once more at a later notch; the chosen tile is whole; not white at b6; complete, or, where `evictedTileKeys` names a tile let go, the sentence that some areas were not loaded (order 25): it is right when the next notch asks again for the tile that lost the row, once |
```

**8. Section 2.2, comments: one row beside `protectionSetFor`, three at the end.** A10, R7. Taken: R7's row for the doc of `currentViewportTileKeysRef` in place of A10's first; A10's other three rows.

```text
| Canvas, doc of `currentViewportTileKeysRef` | it says that this set reaches protection "WITHOUT also reaching the" check, and that the latch reads the membership, "not this ref". New: the question whether a tile is cut still never reads it; the sum does |
| Canvas, doc of `coveringTileKeysRef` | one clause: the sum reads the protection set, not this one |
| Session, doc of `isTileWhole` | a partial mark reads as the render budget only where the view fills it |
| Session, comment at `extraProtectedKeys` in `handleViewportChange` | "channel 1, eviction protection ONLY": the look's vertices now also count in the sum |
```

**9. Section 2.8, the note for ADR-028 (a proposal; you fence it after the build gates).** A13, R10. Taken: R10's text with five of A13's six changes in it. For the sixth, the lost row under "Left", R10's words stand.

```text
> **Note (date): what the over-budget latch counts.** *Context:* a run on main showed a cut tile that a zoom in, a small pan and a zoom out and in did not bring back. Amendment 3's first reopen condition is met. *Decision:* a tile cut at the budget, in view, raises the latch at a plan only while the tiles that plan protects (the view's own tiles, and the first look while its extent meets the view) hold at least the declared fraction of the ceiling (`HEADROOM_REFETCH_FRACTION`). A cut at an ingest raises it as before. Protection, the cover, the headroom rule and the drain rule are unchanged; what a plan asks for changes with the latch. *Read with this note, and narrowed by it, each named by its title:* "the 2026-09-09 exception is closed on both paths", "a row lost with its owner keeps a tile incomplete, and is not counted as the render budget" and "a tile whose stream failed stays incomplete until one ends clean, and stopping its new stream is not counted as the render budget", in what each says the latch counts; and "a tile stopped by a Cancel is asked for again by a plan that covers it, and is not counted as the render budget", in that the latch still counts a cut tile through a Cancel, and in what it leaves: that such a tile makes each plan whose view holds it set the latch, also for a view that needs less. That note also says that the latch does not count the first look's rows: the look still never counts as a cut tile, but its vertices count in the sum. *What the note on a tile stopped by a Cancel left out:* its clause "without headroom nothing new is asked for" holds only where the latch is up when the plan begins and stays up. A plan that begins with the latch down can ask for up to three tiles without headroom and set the latch at its end, and a plan that lowers the latch then asks without that test. *Consequences:* the exits Amendment 3 names in consequence 1 hold again, within what is left. By its consequence 5 a later comparison of arms declares this change. ADR-006 class 1; no wire change; no performance claim. Left: the first look's protection, a feature larger than the room, a row lost because the tile that held it was let go during the new load (the note on a row lost with its owner says what the line and the next plan then do), and a plan that asks for the tile and raises the latch in the same run. *Reopen if* a plan whose protected tiles hold less than the fraction leaves a cut tile of its view neither loading, waiting, asked for nor refused, though the bounds on tiles did not leave it out, or raises the latch for it; or if a run meets a budget sentence at rest over a view that is whole.
```

**10. Section 5, stop 3, and claim C3.** R14; the architect's answer 8 says one ask a move. Taken: R14 for the stop, and the same word in C3, so that claim and stop do not differ. This makes the claim a little narrower: by plan, not by move. No gate gives a pair for C3.

```text
- **C3.** At rest nothing is asked. A tile is asked for at most once a plan (a drag can hold several plans), but for the one retry that main already makes of a request refused as retryable. *False if* a request comes with no move, new look or load still running, or, that retry apart, twice for one tile in one plan.
3. The head asks at rest, or twice for one tile in one plan (a drag can hold several plans), the retry of C3 apart.
```

**11. Section 9, the row of pull request 502.** both gates read it at cf2a042b1; no pair. Taken: the row says so.

```text
| a move after a Cancel in the first load (pull request 502) | `handleViewportChange`, ADR-028's end | read at eb4491574, and by both form gates at cf2a042b1, where it holds. Its block stands in the branch that leaves when no tile frame exists, before the canvas is asked whether the view fits. The rest of the plan is as §0 says. Order 12 holds: the look's clean end plans the view shown. Its note says that the latch is unchanged; ours goes after it |
```

## 4. Questions

1. **T8 and T10 on the base.** The reviewer says that their red there is only T1's red again, and that the records should say so. Offered for section 4.1, below the line on T3's set-up, and not in draft 3: *On the base T8 and T10 are red for T1's reason alone: T is not asked for at S. Their own claims are shown at the head, by their mutations.*
2. **Two nodes on main,** as the architect asks: one for the band of section 2.6 point 1, one for the first look's whole protection (point 2). I would open both behind the product work, without a grade.
3. **Gate line G does not bind the covering form until that form carries it.** The architect gives six points for its amendment. I would have it drafted with the amendment that names the base of the covering piece's second part, before either piece merges.
4. **The table of section 2.5 for the human's list** is the one of draft 3.

## 5. Not checked by me

The gates' readings of the code. I checked by a script that each of the thirty pairs stands once in draft 2, and built draft 3 by a script from the pairs and the texts of part 3.
