THE CUT-AREA FORM, CORRECTED BEFORE ITS GATES: 23 pairs; facts of section 0 that moved: 0; for the advisor: 1

Each OLD is whole lines of the draft at 3f1dd0d9. One line of reason stands above each pair.

**P1.** Something has been run now: the probe.
OLD
```text
*Node: `an-area-cut-at-the-render-budget-is-not-asked-for-again-while-it-stays-in-view`. Drafted by the architect agent on the custodian's brief, by reading main at 34c44d542826a9f7f791a81b61afccf65443cf92. Nothing was run; every outcome is a prediction. Committed before any code; append-only. §10 opens empty. Branch: `cut/an-area-cut-at-the-render-budget-is-asked-for-again`.*
```
NEW
```text
*Node: `an-area-cut-at-the-render-budget-is-not-asked-for-again-while-it-stays-in-view`. Drafted by the architect agent on the custodian's brief, by reading main at 34c44d542826a9f7f791a81b61afccf65443cf92; corrected before its gates after the probe of §4.3. The drafter ran nothing; every outcome but the probe's is a prediction. Committed before any code; append-only. §10 opens empty. Branch: `cut/an-area-cut-at-the-render-budget-is-asked-for-again`.*
```

**P2.** Both pull requests merge first.
OLD
```text
**Base:** main after the piece on a move after a Cancel during the first load has merged. Its full commit id, filled by a line of record before the first commit of code: ____. The facts of §0 are read again there. A fact that no longer holds stops the piece.
```
NEW
```text
**Base:** main after pull requests 502 (a move after a Cancel during the first load) and 500 (the canvas gives its memory back) have merged. Its full commit id, filled by a line of record before the first commit of code: ____. The facts of §0 are read again there. A fact that no longer holds stops the piece.
```

**P3.** The mark also goes with the tile itself.
OLD
```text
2. Only `markTileComplete` clears the mark, after a stream that ended clean with no batch cut.
```
NEW
```text
2. Only `markTileComplete` clears the mark of a tile the map holds, after a stream that ended clean with no batch cut. A tile that is let go takes its mark with it.
```

**P4.** The slots for loading and the bounds on tiles were left out, so C1 could be false where the code is right.
OLD
```text
- **C1.** A plan that begins with a cut tile in view and a protected sum below the fraction asks for that tile, unless it is already loading or the request is refused. *False if* one does not.
```
NEW
```text
- **C1.** A plan with a cut tile in view and a protected sum below the fraction asks for that tile, or puts it in the queue where three tiles already load, unless it is already loading or waiting, the request is refused, or the bounds on tiles leave it out (`MAX_COVERING_TILES`, `MAX_QUEUED_TILES`). *False if* one does not.
```

**P5.** Main asks once more by itself after a refusal of the retryable kind (`requeuedTiles`).
OLD
```text
- **C3.** At rest nothing is asked. A tile is asked for at most once a move. *False if* a request comes with no move, new look or load still running, or twice for one tile in one move.
```
NEW
```text
- **C3.** At rest nothing is asked. A tile is asked for at most once a move, but for the one retry that main already makes of a request refused as retryable. *False if* a request comes with no move, new look or load still running, or, that retry apart, twice for one tile in one move.
```

**P6.** The comment does not move unchanged.
OLD
```text
**`canvas/limits.ts`:** `export const HEADROOM_REFETCH_FRACTION = 0.9;` with its doc comment, moved out of the session. Same value; it is the declared part of the budget (ADR-010 rule 6). No other constant is new.
```
NEW
```text
**`canvas/limits.ts`:** `export const HEADROOM_REFETCH_FRACTION = 0.9;`, moved out of the session to stand after `MAX_RESIDENT_VERTICES`, with the comment that §2.2 gives whole. Same value; it is the declared part of the budget (ADR-010 rule 6). No other constant is new.
```

**P7.** The two imports the probe needed.
OLD
```text
**The canvas,** beside `anyPartialInView`:
```
NEW
```text
**The canvas** gains two imports: `HEADROOM_REFETCH_FRACTION` from `./limits` and `traceViewBudget` from `../diagnostics/renderTrace`. `INITIAL_TILE_KEY` and `isInstrumentedBuild` are imported already. Beside `anyPartialInView`:
```

**P8.** The row named two of the four wrong places.
OLD
```text
| Session, doc of the constant | moves; "Named and declared here" and "its one call site" change |
```
NEW
```text
| Session, doc of the constant | leaves the session. `TileResidencyAccessor`, "below", "Named and declared here" and "its one call site" would be wrong in `canvas/limits.ts`; the text below replaces the whole comment |
```

**P9.** The whole comment, as asked.
OLD
```text
Read and still true: the docs of `isTileCutShort`, `tileGridConstants.ts` and the manager.
```
NEW
````text
Read and still true: the docs of `isTileCutShort`, `tileGridConstants.ts` and the manager.

The constant's comment in `canvas/limits.ts`, whole:
```ts
/**
 * The declared part of `MAX_RESIDENT_VERTICES` from which the candidate arm counts the render budget as used (ADR-010 rule 6:
 * "declared, not discovered"). Two functions compare with it, each its own sum:
 *  - `hasHeadroom` (`residency/candidateArmSession.ts`): the vertices of ALL resident tiles. While the over-budget flag is up, a
 *    plan asks for tiles only strictly BELOW this part.
 *  - `applyTileViewportContext` (`canvas/WorkingCanvas.tsx`): the vertices of the tiles the plan PROTECTS. A tile cut at the
 *    budget, in view, keeps the flag up only AT or ABOVE this part.
 * One value for both: all resident tiles never hold less than the protected ones, so a plan that keeps the flag up for a cut
 * tile has no headroom either. `0.9` is a DECLARED choice, not a derived or measured one: the margin against the
 * re-scan/trim/cancel thrash that the comment at `hasHeadroom` in the session's `residency` accessor describes.
 */
```
````

**P10.** The same retry.
OLD
```text
| 23 | The request is refused when it is made | nothing more until a move | "... some areas were not loaded ..." | yes |
```
NEW
```text
| 23 | The request is refused when it is made, and so is main's one retry where it makes one | nothing more until a move | "... some areas were not loaded ..." | yes |
```

**P11.** ADV-2026-12-26-46 item 4: titles, and the sentence on headroom. The reopen clause follows P4.
OLD
```text
> **Note (date): what the over-budget latch counts.** *Context:* a run on main showed a cut tile that a zoom in, a small pan and a zoom out and in did not bring back. Amendment 3's first reopen condition is met. *Decision:* a tile cut at the budget, in view, raises the latch at a plan only while the tiles that plan protects hold at least the declared fraction of the ceiling (`HEADROOM_REFETCH_FRACTION`). A cut at an ingest raises it as before. Protection, cover and planning are unchanged. *Read with this note, and narrowed by it:* what the notes of 2026-09-13 and 2026-12-22 (a lost row, and the second note of that day) say the latch counts; in the last note of 2026-12-26, that the latch still counts a cut tile through a Cancel, and that such a tile makes each plan whose view holds it set the latch, also for a view that needs less. *Consequences:* the exits Amendment 3 names in consequence 1 hold again, within what is left. By its consequence 5 a later comparison of arms declares this change. Left: the first look's protection, a feature larger than the room, and a plan that asks for the tile and raises the latch in the same run. *Reopen if* a plan whose protected tiles hold less than the fraction leaves a cut tile of its view neither loading, asked for nor refused, or raises the latch for it; or if a run meets a budget sentence over a view that is whole.
```
NEW
```text
> **Note (date): what the over-budget latch counts.** *Context:* a run on main showed a cut tile that a zoom in, a small pan and a zoom out and in did not bring back. Amendment 3's first reopen condition is met. *Decision:* a tile cut at the budget, in view, raises the latch at a plan only while the tiles that plan protects hold at least the declared fraction of the ceiling (`HEADROOM_REFETCH_FRACTION`). A cut at an ingest raises it as before. Protection, cover and planning are unchanged. *Read with this note, and narrowed by it, each named by its title:* "the 2026-09-09 exception is closed on both paths", "a row lost with its owner keeps a tile incomplete, and is not counted as the render budget" and "a tile whose stream failed stays incomplete until one ends clean, and stopping its new stream is not counted as the render budget", in what each says the latch counts; and "a tile stopped by a Cancel is asked for again by a plan that covers it, and is not counted as the render budget", in that the latch still counts a cut tile through a Cancel, and in what it leaves: that such a tile makes each plan whose view holds it set the latch, also for a view that needs less. *What that last note left out:* its clause "without headroom nothing new is asked for" holds only where the latch is up when the plan begins, since a plan that begins with the latch down can ask for up to three tiles without headroom and set the latch at its end. *Consequences:* the exits Amendment 3 names in consequence 1 hold again, within what is left. By its consequence 5 a later comparison of arms declares this change. ADR-006 class 1; no wire change; no performance claim. Left: the first look's protection, a feature larger than the room, and a plan that asks for the tile and raises the latch in the same run. *Reopen if* a plan whose protected tiles hold less than the fraction leaves a cut tile of its view neither loading, waiting, asked for nor refused, though the bounds on tiles did not leave it out, or raises the latch for it; or if a run meets a budget sentence over a view that is whole.
```

**P12.** K4 declared as F7 is, with its old assertion byte for byte.
OLD
```text
| `stopped tile, K4: a tile the budget had cut keeps its line through a Cancel` | the same: 8 against 17.1 | the over-budget line comes again at the move after the Cancel | no over-budget event after the press; T asked for once more; complete when it ends. Title: "... is asked for at the move after a Cancel where the view has room" |
```
NEW
```text
| `stopped tile, K4: a tile the budget had cut keeps its line through a Cancel` | the same: 8 against 17.1 | `expect(overBudgetEvents(rig.events.slice(atPress)).length, "an over-budget event after the move").toBeGreaterThan(0);` | T has exactly one request more after the small move, three in all. T then sends its three rows and ends clean: the complete sentence, and no over-budget event since the press. Title: "... is asked for at the move after a Cancel where the view has room" |
```

**P13.** O1 is ruled.
OLD
```text
F7 is item 6 of the ruling. **K4 is not named there** (open point O1). F7's recorded mutation moves to F14 and K4's to T10, so neither guard is lost. The new K4 is turned red by the old return put back. F7 is declared again as such in its source comment. Two older forms name the old titles; each gets one appended line that names the new one (O4).
```
NEW
```text
F7 is declared by ADV-2026-12-26-33 item 6, K4 by ADV-2026-12-26-46 item 1. Each keeps its other assertions. **Each guard's new home:** F7's recorded mutation (M8) moves to F14, K4's (KD) to T10, each with its comment lines, and each is seen again there. The new F7 and the new K4 are both turned red by the old return put back. Two older forms name the old titles; each gets one appended line that names the new one (O4). Once this form is committed, §2.5 goes to the human's list with these two changed assertions.
```

**P14.** The probe's result.
OLD
```text
**Result:** ____ (branch, commit, per case)
```
NEW
```text
**Result:** run once at bb7f2c6e788e2e3c5b845b43b6862849559c9333 with §2.1's change, not committed and not published. Without the change 61 of 61 cases were green. With it 59 were green, and F7 and K4 red, each at its last assertion. **No case differs from the table.** Report: `state/consults/2026-12-26-an-area-cut-at-the-render-budget-the-probe-of-five-test-files-worker-report.md`. It does not show the new assertions of §4.2, which had not been written, nor whether V11 or V18 asked once more. It measured no time.
```

**P15.** The cases the table did not name.
OLD
```text
| viewShown V11, V18, V20b | green; V11 and V18 less certain: a plan may ask once more, and the cut then raises the flag again |
```
NEW
```text
| viewShown V11, V18, V20b | green; V11 and V18 less certain: a plan may ask once more, and the cut then raises the flag again |
| viewShown V1 to V10, V12 to V17, V19, V20a, L7 | not named here before the run; the probe's brief said green, and they were |
```

**P16.** Follows P5.
OLD
```text
3. The head asks at rest, or twice for one tile in one move.
```
NEW
```text
3. The head asks at rest, or twice for one tile in one move, the retry of C3 apart.
```

**P17.** The estimate against the probe.
OLD
```text
An overrun is class 8; this table is not edited. **One stop:** more than 850 lines in all, or code in a product file not listed here. The driver is not in the repository.
```
NEW
```text
An overrun is class 8; this table is not edited. **One stop:** more than 850 lines in all, or code in a product file not listed here. The driver is not in the repository. The estimate holds against the probe. Its 53 lines, with the comments of §2.2 not yet written, are 25 in the canvas, 11 in `canvas/limits.ts`, 4 in the trace and 13 in the session. This table gives those four files 121; the rest is comments.
```

**P18.** Follows P3.
OLD
```text
6. A mark cleared by anything but a clean end with no batch cut.
```
NEW
```text
6. The mark of a tile the map holds cleared by anything but a clean end with no batch cut.
```

**P19.** Pull request 500 also goes first; the gates have their place by the ruling.
OLD
```text
**Must have merged first:** the piece on a move after a Cancel during the first load (pull request 502). Pull request 496 has. The pieces the tag waits for go first where two want the same agent or hold.
```
NEW
```text
**Must have merged first:** pull request 502 (a move after a Cancel during the first load) and pull request 500 (the canvas gives its memory back). Pull request 496 has. The form gates take a place behind every piece the tag waits for (ADV-2026-12-26-46 item 6).
```

**P20.** Read at eb4491574.
OLD
```text
| a move after a Cancel in the first load | `handleViewportChange`, ADR-028's end | the base; order 12 is read again there |
```
NEW
```text
| a move after a Cancel in the first load (pull request 502) | `handleViewportChange`, ADR-028's end | read at eb4491574. Its block stands in the branch that leaves when no tile frame exists, before the canvas is asked whether the view fits. The rest of the plan is as §0 says. Order 12 holds: the look's clean end plans the view shown. Its note says that the latch is unchanged; ours goes after it |
```

**P21.** Read at 44fc376b7.
OLD
```text
| the canvas gives its memory back (pull request 500) | canvas | not read; compared by path at the main-in |
```
NEW
```text
| the canvas gives its memory back (pull request 500) | canvas | read at 44fc376b7. It changes the effect that makes the Deck and takes it down. No place of §2.1 or §2.2 is in that effect |
```

**P22.** All points are ruled.
OLD
```text
**Open points,** each with the default this form takes:
- **O1.** K4 changes its meaning too, and the ruling names F7 alone. Default: declared here like F7; the advisor confirms before the gates.
```
NEW
```text
**Open points, all ruled by ADV-2026-12-26-46.** O2 to O5 stand by their defaults:
- **O1.** Ruled: K4 is declared as F7 is (§4.2).
```

**P23.** The same ruling, item 2.
OLD
```text
- **O6.** The larger map may be ready first. Default: the advisor sets the order.
```
NEW
```text
- **O6.** Ruled: this repair goes before the larger map, which takes main in after it and reads its line in the table above.
```

---

## Facts checked

**The sentence on headroom in P11, clause by clause** (pull request 502's tree, by reading)

| Clause | In the code |
|---|---|
| holds only where the latch is up when the plan begins | `onCameraChange` asks `hasHeadroom` only while `overBudgetFlag` is set. With the flag down the test is `true` without a look at the canvas |
| can ask for up to three tiles | `beginIssue` runs while `activeSlotCount()` is below `MAX_IN_FLIGHT_TILE_STREAMS`, which is 3. Tiles already loading take slots, hence "up to". The others go into the queue |
| and set the latch at its end | `handleViewportChange` calls `manager.setOverBudget(!fits, …)` after `onCameraChange` has returned. From then on `drainQueueIfRoom` starts nothing |
| after this repair | still true; it needs a protected sum at or above the fraction (orders 7 and 9) |

The clause quoted from main's note, and the four titles, were read in the ADR at eb4491574. The note titled "a Cancel also drops the view that waits to be planned" also speaks of the latch. The later note on a stopped tile already supersedes that passage, so P11 does not name it.

**Section 0, fact by fact**

| Fact | Could move by | Holds |
|---|---|---|
| 1, 2 | neither | yes; fact 2 made exact in P3, not moved |
| 3, 6 | 502, same function | yes. `plannedUnderFlag`, the call on the canvas, `setOverBudget` and the second plan stand as described |
| 3, 7, 10 | 500, same file | yes. The end of `applyTileViewportContext` reads as on main |
| 4, 5, 8 | 502, the session | yes. `hasHeadroom` and the drain rule read as described |
| 9 | 502, the session | yes by its code at the plan and at the ingest. I did not read the manager's `onTerminal` callback again in 502's tree |

**Section 5.** No prediction becomes untrue. No step presses Cancel, so 502's block does not run there. 500 acts when a canvas goes. Only stop 3 changes (P16).

**The older forms.** A search of `governance/` finds the two old titles in two forms, the two O4 names.

**For the custodian.** The draft's own tail, behind its line of three dashes, still says that O1 needs the advisor's word. It should not go into the committed form.

## For the advisor

1. **Gate line G stands in one form only.** ADV-2026-12-26-33 item 4 says that both forms hold it. A search of the covering piece's form for the line's own words finds nothing. I recommend that its next amendment takes the line in before either piece merges.

## What I did not read

- The two pull requests' diffs as such: I had only their trees, and read the places named above.
- The test files of both pull requests, except the F7 and K4 parts of the failed-tile file in 502's tree.
- `probe.diff` against the head of either pull request: whether it applies there was not tried.
- The covering form beyond that search, and the forms of 500 and 502.
- Nothing was run and no file was written.

One search over the whole checkout stopped at its time limit. I asked it again for `governance/` alone, and that one finished. No call was refused.

REPORT PATH: state/consults/2026-12-26-an-area-cut-at-the-render-budget-the-draft-form-corrected-before-its-gates-architect.md

---

**Filed by the custodian as the architect gave it.**
