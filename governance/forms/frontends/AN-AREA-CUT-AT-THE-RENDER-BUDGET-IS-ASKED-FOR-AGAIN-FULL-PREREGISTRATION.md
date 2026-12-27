# frontends/shell: an area cut at the render budget is asked for again - full form, class (b), all four gates

*Node: `an-area-cut-at-the-render-budget-is-not-asked-for-again-while-it-stays-in-view`. Drafted by the architect agent on the custodian's brief, by reading main at 34c44d542826a9f7f791a81b61afccf65443cf92; corrected before its gates after the probe of §4.3, and after both form gates. The drafter ran nothing; every outcome but the probe's is a prediction. Committed before any code; append-only. §10 opens empty. Branch: `cut/an-area-cut-at-the-render-budget-is-asked-for-again`.*

**Base:** main after pull requests 502 (a move after a Cancel during the first load) and 500 (the canvas gives its memory back) have merged. Its full commit id, filled by a line of record before the first commit of code: 37b7383b1d77fb5875c497eb6ebd8582d4173bba. The branch starts at the commit that files this form, which is its child and changes no file outside governance, site and state. The facts of §0 are read again there. A fact that no longer holds stops the piece.

**Gates and ruling** (the custodian's line, filled in before the commit): both form gates read draft 2 and end PASS WITH NOTES (`state/consults/gates/2026-12-26-an-area-cut-at-the-render-budget-is-asked-for-again-form-gate-architect.md`, `state/consults/gates/2026-12-26-an-area-cut-at-the-render-budget-is-asked-for-again-form-gate-reviewer.md`). ADV-2026-12-26-62 (`state/directives/2026-12-26-advisor-ruling-adv-2026-12-26-62-an-area-cut-at-the-render-budget-the-word-after-both-form-gates.md`) rules on what they found, by the joined paper `state/consults/2026-12-26-an-area-cut-at-the-render-budget-both-form-gates-joined-for-the-advisor.md`. Each build gate says in so many words whether the two endings of the budget line in §2.5, and C3 with stop 3 of §5, are true at the head (its item 1).

Shell paths are under `frontends/shell/src/`. "Session" is `residency/candidateArmSession.ts`. "Canvas" is `canvas/WorkingCanvas.tsx`. "Look" is the untiled first load of an open, an Apply, a Clear or a Colour by. "Plan" is one run of `handleViewportChange`. "Move" is any change of the view that the map reports. "Cut" is a tile of which the budget admitted only a part. "Flag" is the manager's over-budget flag. "Protected" is what `protectionSetFor` answers for: the view's own tiles, and the look while its extent meets the view. "Protected sum" is the vertices those tiles hold. "Maximum" is `MAX_RESIDENT_VERTICES` (2,000,000). "Fraction" is `HEADROOM_REFETCH_FRACTION` (0.9) of it. "Budget line" is the over-budget sentence.

## §0 Disclosure

**Authority.** ADV-2026-12-26-33, items 1 to 8 (S2, class (b), way 3). docs/01 principles 7 and 8. ADR-010 rules 5 and 6. ADR-006 class 1. ADR-028: its Amendment 3 names as a reopen condition a stuck part that a real pan or zoom cannot exit, and the run of record met it. The run: `state/consults/2026-12-26-an-area-cut-at-the-render-budget-then-a-zoom-in-tester-report.md`. The reading: `state/consults/2026-12-26-an-area-cut-at-the-render-budget-what-the-release-branch-says-and-the-ways-to-repair-it-architect-paper.md`.

**What a user meets**

| | Today | After |
|---|---|---|
| Zoom out until the budget cuts an area, then zoom in on it as the line says | The area stays empty while any of it is in view. The map can be white. The budget line stands | At the first plan whose protected sum is below the fraction, the area is asked for and fills |
| The view itself needs the budget | The budget line; nothing asked | the same |
| Leave the area and come back | It is asked for and comes whole, but the budget line can stay | The complete sentence, except in the band of §2.6 |
| After the area has filled, pan back to ground just outside that view | It is still on the map | It may have been let go to make room, and is then loaded again |

**Facts read in the code**
1. A cut marks the tile (`isTileCutShort`), ends its stream and raises the flag.
2. Only `markTileComplete` clears the mark of a tile the map holds, after a stream that ended clean with no batch cut. A tile that is let go takes its mark with it.
3. At each plan `applyTileViewportContext` answers "does not fit" while a cut tile is in view, whatever the view needs. The session then keeps the flag up. **This is the fault.**
4. While the flag is up, `drainQueueIfRoom` starts nothing. A plan asks for at most three tiles where `hasHeadroom` holds, else for none.
5. `hasHeadroom` compares all the canvas holds with the fraction. After a cut that total is near the maximum, and a move frees nothing.
6. When a plan that began under the flag ends with it clear, the session plans once more over the same cover (`plannedUnderFlag && fits`). That code is on main. It asks for what the first plan skipped, the cut tile included.
7. At an ingest every tile that the last plan does not protect is let go before anything is cut, except a tile that holds only rows the batch brings again: letting it go makes no room. So right after a cut everything held is protected, that case apart.
8. The total is never less than the protected sum. So where the flag is up and the sum is at the fraction or more, there is no headroom and nothing is asked.
9. A tile's clean end sends a status, but does not judge the flag again.
10. The look has its own mark. Its key is never in the cover, so it never counts as a cut tile.

**Prior art,** asked by the custodian on 2026-12-26, carried byte for byte:
```text
== stale over budget flag blocks refetch of a trimmed tile
No prior art recorded for "stale over budget flag blocks refetch of a trimmed tile". Research it before planning an implementation.

== partial tile refetch when budget has room again
No prior art recorded for "partial tile refetch when budget has room again". Research it before planning an implementation.

== cache budget latch protected tiles in view
No prior art recorded for "cache budget latch protected tiles in view". Research it before planning an implementation.

```
The research is the architect's paper named above. The pattern is our own: fact 6 and `hasHeadroom`.

## §1 Claims

May be said when §4 and §5 hold:
- **C1.** A plan with a cut tile in view and a protected sum below the fraction asks for that tile, or puts it in the queue where three tiles already load, unless it is already loading or waiting, the request is refused, or the bounds on tiles leave it out (`MAX_COVERING_TILES`, `MAX_QUEUED_TILES`). *False if* one does not.
- **C2.** A plan that begins under the flag, with a cut tile in view and the sum at the fraction or more, asks for nothing, and the budget line stays. *False if* a request follows it.
- **C3.** At rest nothing is asked. A tile is asked for at most once a plan (a drag can hold several plans), but for the one retry that main already makes of a request refused as retryable. *False if* a request comes with no move, new look or load still running, or, that retry apart, twice for one tile in one plan.
- **C4.** The rows a protected tile holds stay drawn while it loads again. *False if* one goes before the load ends.
- **C5.** After C1, where every tile of the view ends clean, none is cut again, and none loses a row because the map let go the tile that held it, the complete sentence stands with no further move, unless a plan raised the flag in between, a tile of the view was left out by the bounds on tiles, or the map shows ground past the plan's cover. Where a row was lost that way, the line says that some areas were not loaded, and the next plan that covers that tile asks for it again, within the bounds of C1. *False if* the budget line stands in either case with no such plan, or the complete sentence stands while a delivered row of the view is not held.

May not be said: anything about speed; macOS or Linux; that every zoom in fills; that the budget line is never stale.

## §2 The change

### §2.1 Product code

**`canvas/limits.ts`:** `export const HEADROOM_REFETCH_FRACTION = 0.9;`, moved out of the session to stand after `MAX_RESIDENT_VERTICES`, with the comment that §2.2 gives whole. Same value; it is the declared part of the budget (ADR-010 rule 6). No other constant is new.

**The session:** its declaration goes; the name joins the import from `../canvas/limits`. `hasHeadroom` is unchanged.

**The canvas** gains two imports: `HEADROOM_REFETCH_FRACTION` from `./limits` and `traceViewBudget` from `../diagnostics/renderTrace`. `INITIAL_TILE_KEY` and `isInstrumentedBuild` are imported already. Beside `anyPartialInView`:
```ts
export function protectedVertices(
  residentTileKeys: readonly string[],
  tileVertices: (tileKey: string) => number,
  protectedKeys: TileKeyMembership
): number {
  let sum = 0;
  for (const key of residentTileKeys) if (protectedKeys.has(key)) sum += tileVertices(key);
  return sum;
}
```
and at the end of `applyTileViewportContext`, `return !plan.overBudget && !anyPartialInViewNow;` becomes:
```ts
const protectedSum = protectedVertices(
  tileSet.residentTileKeys(),
  (k) => tileSet.tileVertexCount(k),
  currentViewportTileKeysRef.current
);
const viewFillsBudget = protectedSum >= HEADROOM_REFETCH_FRACTION * MAX_RESIDENT_VERTICES;
const fits = !plan.overBudget && !(anyPartialInViewNow && viewFillsBudget);
if (anyPartialInViewNow && isInstrumentedBuild()) {
  const lookVertices = currentViewportTileKeysRef.current.has(INITIAL_TILE_KEY) ? tileSet.tileVertexCount(INITIAL_TILE_KEY) : 0;
  traceViewBudget(protectedSum, lookVertices, tileSet.totalResidentVertices, fits);
}
return fits;
```
**`diagnostics/renderTrace.ts`:** `traceViewBudget`, one `console.debug` line of kind `tile-view-budget` with those four values, gated at its call site as `traceTileIngest` is. It serves item 5 of the ruling (open point O3).

Nothing else in the plan's order moves. No string, request, wire form or manager line changes.

### §2.2 Comments, in the same commit

| Place | What becomes untrue or needs a clause |
|---|---|
| Canvas, interface doc of `applyTileViewportContext`, paragraph "Defect A" | it says `false` while any covering tile is cut short, and that only a whole refetch clears it. New: only while the protected sum is also at the fraction |
| the same doc, paragraph on `extraProtectedKeys` | it says the `fits` latch never reads them. New: they never count as a cut tile, but their vertices count in the sum |
| Canvas, the comments at the return | "NEVER `currentViewportTileKeysRef`" and "still never reaches the latch": the same clause |
| Canvas, doc of `protectionSetFor` | the set now also feeds the sum |
| Canvas, doc of `currentViewportTileKeysRef` | it says that this set reaches protection "WITHOUT also reaching the" check, and that the latch reads the membership, "not this ref". New: the question whether a tile is cut still never reads it; the sum does |
| Canvas, doc of `anyPartialInView` | one clause: its answer alone no longer raises the flag |
| Session, doc of the constant | leaves the session. `TileResidencyAccessor`, "below", "Named and declared here" and "its one call site" would be wrong in `canvas/limits.ts`; the text below replaces the whole comment |
| Session, comment above `manager.setOverBudget(!fits` | a cut tile in the cover no longer suffices |
| Session, at `tilesEndedShort` and in `relinquishFill` | one clause: the latch counts those marks only where the view fills the budget |
| Session, comment in the `hasHeadroom` accessor | "(below)" becomes the new place |
| Canvas, doc of `coveringTileKeysRef` | one clause: the sum reads the protection set, not this one |
| Session, doc of `isTileWhole` | a partial mark reads as the render budget only where the view fills it |
| Session, comment at `extraProtectedKeys` in `handleViewportChange` | "channel 1, eviction protection ONLY": the look's vertices now also count in the sum |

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

### §2.3 Ways not taken
- Letting outside tiles go first and then asking throws away what a pan back needs, and needs this form's test anyway.
- Counting only protected tiles in `hasHeadroom` leaves the flag up: waiting tiles never start and the line stays stale.

### §2.4 Every order of events

"Below" and "at or above" compare the protected sum at the plan with the fraction. "Budget line" is at rest, with its paused or finished ending.

| # | Order | Asked for | Sentence at rest | True |
|---|---|---|---|---|
| 1 | a: zoom out until a tile is cut | as today | budget line | yes |
| 2 | b1 to b6: zoom in on the cut tile, still at or above | nothing | budget line | yes |
| 3 | b1 to b6: the first notch below | the waiting tiles of the view and the cut tile, once each | complete; "... some areas were not loaded ..." where a row was lost with a tile let go (order 25) | yes |
| 4 | b, later notches after 3 | what the new view lacks | complete | yes |
| 5 | c1: a small pan, cut tile in view | below: as 3. At or above: nothing | complete; else budget line | yes |
| 6 | c2: leave wholly, return, below | the cut tile | complete | yes |
| 7 | c2: the same, at or above, flag down when the return's plan begins | the cut tile, before the plan raises the flag | cut again: budget line. Ends clean: budget line, **the band** | cut again: yes. Clean: no, until the next move |
| 8 | c3: out and in again | going out, as 2 or 7; coming in, as 3 | as there | as there |
| 9 | Zoom in (3), then out to a view at or above before the tile has ended | nothing twice; the plan raises the flag | as 7 | as 7 |
| 10 | Cancel with a cut tile in view, no move | nothing | "Filling stopped ..." | yes |
| 11 | the same, then a move | as 3, 2 or 7 | as there | as there |
| 12 | A move after a Cancel during the first load that goes over the budget | the look's end plans the view, as the base does; a tile cut then is judged as any other | as 1, then 2 or 3 | yes |
| 13 | The look alone over the budget, in view | as today: the look is no cut tile and the total is never above the maximum, so the plan clears the flag and asks for the view's tiles | budget line where one of them is cut, else as today | yes |
| 14 | Apply or Clear | a new look; flag and marks go | as today | yes |
| 15 | Colour by, camera kept, column not held | as 14 | as today | yes |
| 16 | Colour by, column held | nothing | unchanged | as before it |
| 17 | A cut tile's new load fails, room | nothing more until a move | "... part of this view failed to load ..." | yes |
| 18 | A tile fails while another in view stands cut, no plan since | nothing | budget line | yes |
| 19 | Tiles wait behind a cut one, then a plan below | all of the view that are missing | complete | yes |
| 20 | One feature larger than the room | its tile once a move while below; cut again | budget line | yes |
| 21 | Map made larger, size reported | as a move | as 2 or 3 | yes |
| 22 | Map made larger, not reported | nothing, as today | unchanged | as today |
| 23 | The request is refused when it is made, and so is main's one retry where it makes one | nothing more until a move | "... some areas were not loaded ..." | yes |
| 24 | The same view planned again at the cut | nothing, but for order 20 | budget line | yes |
| 25 | As any order that ends complete, but the map lets go a tile that held a row shared with a tile of the view, after that tile's new load sent the row | as there | "... some areas were not loaded ...", not complete | yes; the next plan that covers the tile asks for it again |
| 26 | Two cut tiles in one view, then a plan below | both, once each | one cut again: budget line. Both end clean: complete | yes |

### §2.5 Status sentences whose showing changes

For the human's sight. **No word of a sentence changes.** The words were read in `residency/residencyStatus.ts`; whose they are is taken from §2.5 of the form on a move after a Cancel during the first load.

| Sentence | Worded by | No longer shown | Shown newly |
|---|---|---|---|
| "Showing N features - parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail." | the advisor, in the human's approved ADV-2026-12-06-14 | after a plan below the fraction (orders 3 to 6, 8, 11, 12, 17, 19, 21 and 23) | nowhere |
| its ending "Filling is paused until the next pan or zoom." | approved by the human | the same orders | in place of the other ending, where a tile is cut again in a fill that did not run before. True there |
| its ending "Filling has finished for this view - the render budget is full; pan or zoom to see other areas." | the human | the same orders | the same, in place of the ending above. True there |
| (no sentence while a fill runs) | - | - | during those fills |
| "Showing all features in view. N features loaded, including any outside the view." | the advisor, same message | nowhere | at the rest of those orders |
| "Filling has finished for this view, but part of this view failed to load; pan or zoom to retry." | approved by the human, one phrase the human's | nowhere | order 17 |
| "Filling has finished for this view - some areas were not loaded; pan or zoom to load them." | approved by the human | nowhere | orders 23 and 25; and after a plan below the fraction, where the bounds on tiles leave a tile of the view out, or the map shows ground past the plan's cover (order 22 after 3). True in each |
| "Filling stopped - showing N features already loaded; the rest of this view was not loaded." | approved by the human, the words "not loaded" the human's | nowhere | where Cancel is pressed during a fill that did not run before (order 10 after 3). True there |

(A dash in this table stands for the app's own long dash.)

### §2.6 Left as it is, and named
1. **The band.** A plan that begins with the flag down can ask for the cut tile and then raise the flag, because the sum is at or above the fraction (orders 7, 9). If the tile then ends clean, the budget line stands over a whole area until the next move. By item 3 of the ruling the flag is not judged again there. **Reopen:** a run that meets it reopens that point, to the advisor.
2. **The look.** It is protected whole while its extent meets the view. The walkthrough's row L1 records about 900,000 vertices for it on this file. A view whose tiles bring the sum to the fraction stays cut until the look is out of view. Not repaired (item 5). The app run prints the sum and the look's share.
3. **The covering piece.** Its rows would be protected everywhere, up to 1,000,000 vertices. With such a look the fault would return almost whole. See §9, gate line G.
4. **One feature larger than the room** is asked for and cut at each move, never at rest.
5. **A feature on a boundary** whose owning tile is let go can leave the view until the next move. It exists today and may happen somewhat more often. The line then says that some areas were not loaded (order 25), which is true, and the next move asks for the tile again.
6. **Just below the fraction** a tile can be asked for and cut again once at each move.

### §2.7 The human's three rules of 2026-12-17
- "Opening a tool never moves the map." Not touched: no camera is written.
- "Scrolling never changes a control that is not open." Not touched: the wheel plans tiles, as now; no control is read or written.
- "An operation says which records it will use, and how many when that is known, beside its button." Not touched: no operation and no button.

### §2.8 Words, as proposals; the advisor fences them after the build gates

**ADR-028, a dated note at its end** (proposal; nothing above it is edited):
> **Note (date): what the over-budget latch counts.** *Context:* a run on main showed a cut tile that a zoom in, a small pan and a zoom out and in did not bring back. Amendment 3's first reopen condition is met. *Decision:* a tile cut at the budget, in view, raises the latch at a plan only while the tiles that plan protects (the view's own tiles, and the first look while its extent meets the view) hold at least the declared fraction of the ceiling (`HEADROOM_REFETCH_FRACTION`). A cut at an ingest raises it as before. Protection, the cover, the headroom rule and the drain rule are unchanged; what a plan asks for changes with the latch. *Read with this note, and narrowed by it, each named by its title:* "the 2026-09-09 exception is closed on both paths", "a row lost with its owner keeps a tile incomplete, and is not counted as the render budget" and "a tile whose stream failed stays incomplete until one ends clean, and stopping its new stream is not counted as the render budget", in what each says the latch counts; and "a tile stopped by a Cancel is asked for again by a plan that covers it, and is not counted as the render budget", in that the latch still counts a cut tile through a Cancel, and in what it leaves: that such a tile makes each plan whose view holds it set the latch, also for a view that needs less. That note also says that the latch does not count the first look's rows: the look still never counts as a cut tile, but its vertices count in the sum. *What the note on a tile stopped by a Cancel left out:* its clause "without headroom nothing new is asked for" holds only where the latch is up when the plan begins and stays up. A plan that begins with the latch down can ask for up to three tiles without headroom and set the latch at its end, and a plan that lowers the latch then asks without that test. *Consequences:* the exits Amendment 3 names in consequence 1 hold again, within what is left. By its consequence 5 a later comparison of arms declares this change. ADR-006 class 1; no wire change; no performance claim. Left: the first look's protection, a feature larger than the room, a row lost because the tile that held it was let go during the new load (the note on a row lost with its owner says what the line and the next plan then do), and a plan that asks for the tile and raises the latch in the same run. *Reopen if* a plan whose protected tiles hold less than the fraction leaves a cut tile of its view neither loading, waiting, asked for nor refused, though the bounds on tiles did not leave it out, or raises the latch for it; or if a run meets a budget sentence at rest over a view that is whole.

**`KNOWN-LIMITATIONS.md`:** searched for the budget and its sentences (items 7, 68, 107, 110 and 113 among them). By reading none states this fault and none becomes untrue. Main gets no item for it while this form is placed (item 8). `QUICKSTART.md`: its two mentions stay true.

**`MANUAL-WALKTHROUGH.md`:** row K3 tells the user to zoom in until the complete sentence comes. It becomes true in this case too. Row AK1 stays true; its third recorded case is a care that is needed less. Default: no edit.

## §3 Fixtures

**Tests.** A new file, `residency/candidateArmSession.cutArea.test.tsx`, with the harness of `candidateArmSession.failedTile.test.tsx`: the real session, manager and canvas, a held data plane, rows of 4 vertices. Maximum lowered to 40, so the fraction is 36. The look has one row unless said, over the box 0 to 1. Tiles A = 7:7, T = 7:8, V = 7:9 stand side by side. S lies inside T. SV lies inside V.

**"The cut":** the first plan covers A and T. T is held. A answers 6 rows (24) and ends clean. T sends 5 rows; 3 are admitted. Held: 4 + 24 + 12 = 40. The set-up asserts 40 held, T cut, the flag up and the budget line at rest.

**App.** `polygons-100k.parquet`, 151812642 bytes, sha256 9ecd79242ac7d99e09f1989c8c124fd53dcd697689546ec6013949f806ca6043.

**Portability (R3).** The tests are plain TypeScript and hold on every system. The app run is Windows alone.

## §4 Tests and mutations

A test asserts on the count of requests by tile, the rows resident and the sentence, never on a set-up line alone. A mutation is applied and seen; `verify-mutation` is no observation of one.

### §4.1 New tests

| Test | Steps | Assertion | Base | Mutation that turns it red |
|---|---|---|---|---|
| T1 | the cut; move to S (sum 16); T sends all 5 rows, ends clean | T has exactly 2 requests; all 5 of its rows held; complete, with no further move | red: 1 request | the old return put back |
| T2 | the cut; two moves to views over A and T (sum 40) | T keeps 1 request; budget line, finished ending | green | `return !plan.overBudget` |
| T3 | look of 6 rows (24); U = 7:12, at the look's edge, sends 5 rows, 4 admitted (40 held). Move to a view that meets the look and U; then to one inside U that does not touch the look | after the first: nothing asked, budget line. After the second (sum 16): U asked once, whole, complete | first half green, second red | the sum over the cover alone: the first half |
| T4 | as T1, T's rows read after the ask and after each batch | the 3 rows held stay at every reading, and a second request exists | red at its ask | `clearTile` on T before it is asked for |
| T5 | A 7 rows (28); T sends a row of 4 and a row of 40; the second is cut. Three moves inside T | after each move exactly one more request for T; cut again; budget line; none more after a full wait | red at move 1 | the plan called again from the ingest's cut |
| T6 | the cut, with V left in flight from the first plan, so that this set-up does not assert the line at rest; move to SV, V sends 5 rows (A let go, 36 held), complete; return to S; T ends clean | T asked once at the return; no over-budget event from then on; complete, with no further move | red: stale line | the sum over all tiles held (36) |
| T7 | A whole with 7 rows (28); a plan over six tiles, as in the failed-tile file's `upToSix`; T sends 4 rows, 2 admitted, cut, while others wait; the rest end clean and empty; paused ending. Move to a view over T, V, 8:8, 8:9 (sum 12). The set-up asserts that one of these had no request | each tile of the view has been asked for; complete | red | `hasHeadroom` counts protected tiles only, with the old return: red by the sentence |
| T8 | T1's end, where A was let go; move into A | A has 2 requests; its 6 rows held; complete | red in its set-up | a tile let go still counted as whole |
| T10 | the cut; move to S, T asked again, nothing sent; Cancel; move to a view over A and T (sum 40) | that plan sends an over-budget event before T sends a row: the mark outlived the Cancel | red in its set-up | in `relinquishFill`, `canvas?.markTileComplete(tileKey);` for each stopped tile |
| F14, in the failed-tile file | T and V in flight; T is cut; V fails; no move | the budget line stands | green | the failure test placed before the flag's in the status |
| T11 | the cut, where one of A's 6 rows is a row 2 that T sends too: T sends row 2 and t1 to t5, 3 of the five admitted. Move to S; T sends row 2 and t1 to t3, then t4 and t5 (A let go), ends clean. Then one small move; T sends all six rows, ends clean | after the first end: "... some areas were not loaded ...", no budget line, not complete. After the move: T asked once more, row 2 held, complete | red: T not asked at S | `evictTile` records no lost row: red at the first sentence |

Unit tests in `canvas/WorkingCanvas.test.ts` for `protectedVertices`: only protected keys are summed; the look's key counts where it is protected; no key gives 0. Mutation: `protectedKeys` ignored.

T3's set-up asserts that the first view covers U. If it does not, its opening view is moved; the assertions stand.

On the base T8 and T10 are red for T1's reason alone: T is not asked for at S. Their own claims are shown at the head, by their mutations.

### §4.2 Existing tests that change, declared before code

| Test | Why | Old last assertion | New |
|---|---|---|---|
| `failed tile, F7: a tile the budget had cut, whose next stream fails, shows the over-budget sentence` | its second view holds 8 against a fraction of 17.1. The budget is not why the area is missing | "Showing N features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling has finished for this view — the render budget is full; pan or zoom to see other areas." | "Filling has finished for this view, but part of this view failed to load; pan or zoom to retry." Title: "... shows the failed sentence where the view has room" |
| `stopped tile, K4: a tile the budget had cut keeps its line through a Cancel` | the same: 8 against 17.1 | `expect(overBudgetEvents(rig.events.slice(atPress)).length, "an over-budget event after the move").toBeGreaterThan(0);` | T has exactly one request more after the small move, three in all. T then sends its three rows and ends clean: the complete sentence, and no over-budget event since the press. Title: "... is asked for at the move after a Cancel where the view has room" |

F7 is declared by ADV-2026-12-26-33 item 6, K4 by ADV-2026-12-26-46 item 1. Each keeps its other assertions. **Each guard's new home:** F7's recorded mutation (M8) moves to F14, K4's (KD) to T10, each with its comment lines, and each is seen again there. The new F7 and the new K4 are both turned red by the old return put back. Two older forms name the old titles; each gets one appended line that names the new one (O4). Once this form is committed, §2.5 goes to the human's list with these two changed assertions.

No other existing test is edited. One that turns red stops the piece.

### §4.3 The probe, once, before the form goes to its gates

**What.** The product change of §2.1 alone, on a branch that is not published. One run of the five test files that lower the maximum. No test is edited.

**Result:** run once at bb7f2c6e788e2e3c5b845b43b6862849559c9333 with §2.1's change, not committed and not published. Without the change 61 of 61 cases were green. With it 59 were green, and F7 and K4 red, each at its last assertion. **No case differs from the table.** Report: `state/consults/2026-12-26-an-area-cut-at-the-render-budget-the-probe-of-five-test-files-worker-report.md`. It does not show the new assertions of §4.2, which had not been written, nor whether V11 or V18 asked once more. It measured no time.

| Case | Prediction |
|---|---|
| firstLookPlace S3 | green: cut at an ingest after its last plan; the ingest raises the flag |
| firstLookPlace S5, S6, S9, S10 | green: each asserts right at the cut; no plan follows |
| firstLookPlace S1, S2, S4, S7, S8 | green: never over the budget |
| failedTile F7, K4 | **red**, as §4.2 says |
| failedTile, all others | green |
| viewShown V11, V18, V20b | green; V11 and V18 less certain: a plan may ask once more, and the cut then raises the flag again |
| viewShown V1 to V10, V12 to V17, V19, V20a, L7 | not named here before the run; the probe's brief said green, and they were |
| realIngest, lostRows, all | green |

With a maximum of 7 and rows of 4, at most one row is held (4 against 6.3). So in firstLookPlace no plan can raise the flag for a cut tile after the change; only an ingest can. Any other red goes to the advisor before the gates.

## §5 Runs, predictions, stops

**Tests.** On the base: new tests red and green as §4.1 says, each red for the reason given. At the head: all green; then each mutation; then the shell's whole verify.

**App: three valid tries at the base and three at the head,** at most six starts each. A try is a fresh open. The driver is a copy of that of the run of record, `t-03-drive.mjs`, 23918 bytes, sha256 26d209918840aa06d60eb9b1b12699b0ce9e1f130bfba189458ff18a6730d7d1. It gains a reader for the `tile-view-budget` line and steps e and f. Its new hash is recorded before the base run, and the same bytes serve both runs.

**Steps**
- **a:** zoom out by notches until the budget line stands and a tile in view is cut. The tile is chosen by the driver's own rule.
- **b1 to b6:** six notches in on it.
- **c1** a pan of 40 px; **c2** leave and return; **c3** six out, six in; **d** Apply. Skipped, as the driver does, where b filled the tile.
- **e:** a reached afresh, then three small pans with the cut tile in view and no zoom. After each, rest and 10 s more.
- **f:** a and b again, then a pan back to a tile that b let go. The driver takes it from the `evictedTileKeys` of the `tile-ingest` lines. If none was let go, it says so; f is then void and the try stands.

**A try is valid** when a was reached with a tile cut and in view; each step ended at rest inside the driver's limit; the canvas kept its size; the window stayed.

**Printed at each step:** the sentence; requests by tile since the last step; tiles in flight and waiting; vertices held; rows of the chosen tile; whether the map is white. At the head also the protected sum, the look's share and the flag, at each plan with a cut tile in view. The base has no such line and prints none.

| Step | Base | Head |
|---|---|---|
| a | budget line, held near 2,000,000, tiles waiting | the same |
| b | nothing asked at any notch; budget line; white at the last notch in at least one try | at the first notch with a sum below 1,800,000, probably b1, the chosen tile is asked for once and the waiting ones start; if it is cut again, once more at a later notch; the chosen tile is whole; not white at b6; complete, or, where `evictedTileKeys` names a tile let go, the sentence that some areas were not loaded (order 25): it is right when the next notch asks again for the tile that lost the row, once |
| c1, c3 | nothing asked for it | skipped |
| c2 | asked, whole; the budget line stays in at least one try | skipped |
| d | complete, or the budget line of a new cut | skipped |
| e | nothing asked | sum at or above 1,800,000: nothing asked, budget line. A printed sum below it: one ask is right |
| f | void: b lets nothing go | asked, whole, complete; or the sentence of order 25, judged as in b by one small pan more |

**If a call answers that the page or the browser has been closed** (ADV-2026-12-25-21 item 4, paraphrased): before anything is stopped or started, the agent notes whether the app's process still runs, its exit code if it has ended, and whether the debugging port answers; then it reports. Nobody opens a file in the app's own store or log folder. Each report says whether the window stayed.

**What cannot invalidate:** any duration; which tile is chosen; the notch at which room begins.

**Stops, to the advisor:**
1. The base asks for the chosen tile in b in a valid try. The fault is not shown; no code is written.
2. The head leaves it not asked for at a printed sum below 1,800,000.
3. The head asks at rest, or twice for one tile in one plan (a drag can hold several plans), the retry of C3 apart.
4. The budget line at rest over a view that is whole: the band is met, item 3 reopens. That reading needs the last plan's printed sum at or above 1,800,000. Below it the band is not the cause: the repair has failed, and the run stops as in 2.
5. No notch of b brings the sum below 1,800,000: the look's protection is met (item 5).
6. Fewer than three valid tries in six.
7. The need for another product file, a manager line or a string.

## §6 Instruments
vitest; the driver; `verify-test-claims`; `verify-cites`; `verify-quotes`. All are assertions. Nothing is measured against docs/08. One trace line is added, in instrumented builds only.

## §7 Estimate and ceilings (added plus removed, from the merge base)

| File | Estimate | Ceiling |
|---|---|---|
| `canvas/limits.ts` | 14 | 24 |
| `canvas/WorkingCanvas.tsx` | 65, of them 30 of code | 100, of them 40 of code |
| `residency/candidateArmSession.ts` | 28, of them 3 of code | 46, of them 6 of code |
| `diagnostics/renderTrace.ts` | 14 | 24 |
| `residency/candidateArmSession.cutArea.test.tsx`, new | 430 | 560 |
| `residency/candidateArmSession.failedTile.test.tsx` | 60 | 100 |
| `canvas/WorkingCanvas.test.ts` | 25 | 45 |
| ADR-028's note | 8 | 25 |
| the two older forms | 4 | 10 |

An overrun is class 8; this table is not edited. **One stop:** more than 850 lines in all, or code in a product file not listed here. The driver is not in the repository. The estimate holds against the probe. Its 53 lines, with the comments of §2.2 not yet written, are 25 in the canvas, 11 in `canvas/limits.ts`, 4 in the trace and 13 in the session. This table gives those four files 121; the rest is comments.

## §8 Block on sight
1. A change of the manager, of `hasHeadroom`'s arithmetic, of the cover, of what is protected or of the order in which tiles are let go.
2. The flag judged at a tile's end, or a plan started from an ingest or a timer.
3. A second value or a second place for the fraction.
4. The sum taken over the cover alone, or over all that is held.
5. The look counted as a cut tile.
6. The mark of a tile the map holds cleared by anything but a clean end with no batch cut.
7. A string of the app changed by a byte.
8. A sentence shown newly that §2.5 does not list.
9. An existing test edited beside F7 and K4, or either edited without its guard's new home.
10. A line of ADR-028 above the new note edited.
11. A trace line outside instrumented builds.
12. A claim of speed.
13. A product line committed on the piece's branch before the base run is recorded.
14. Anything on `release/v0.2`.

## §9 Order and gates

**Must have merged first:** pull request 502 (a move after a Cancel during the first load) and pull request 500 (the canvas gives its memory back). Pull request 496 has. The form gates take a place behind every piece the tag waits for (ADV-2026-12-26-46 item 6).

**Gate line G, held by both forms:** *of this piece and the covering piece, the one that merges second settles the covering piece's share of the protected sum: its rows do not count, or give way to a cut area in view, or the gap is declared with figures. The second does not merge without it.* The covering form needs this line by an amendment of its own.

| Piece | Shared place | Meaning |
|---|---|---|
| a move after a Cancel in the first load (pull request 502) | `handleViewportChange`, ADR-028's end | read at eb4491574, and by both form gates at cf2a042b1, where it holds. Its block stands in the branch that leaves when no tile frame exists, before the canvas is asked whether the view fits. The rest of the plan is as §0 says. Order 12 holds: the look's clean end plans the view shown. Its note says that the latch is unchanged; ours goes after it |
| the covering piece (`COVERING-UNPLACED-ROWS-HELD-AND-THE-COUNT-SHOWN-FULL-PREREGISTRATION.md`) | canvas, limits, session, ADR-028's end | gate line G |
| the canvas gives its memory back (pull request 500) | canvas | read at 44fc376b7. It changes the effect that makes the Deck and takes it down. No place of §2.1 or §2.2 is in that effect |
| a larger map asks by itself (`a-larger-map-asks-for-the-added-ground-by-itself`) | session, ADR-028's end | its ask must go through a plan, so that the flag is judged. It reads orders 21 and 22 here again, and its own order over the render budget |
| several features under the pointer | not read | compared by path at the main-in |
| sentences for rows outside the view | the status | its cases are read again after this piece |
| the release branch | nothing | whether it gets this repair is the human's |

**Steps.** 1. The probe; its result is filled in. 2. Two form gates: the reviewer, and an architect who did not draft this. 3. The advisor's word; §2.5 goes to the human's list. 4. The form committed, the base line filled, the facts read again. 5. The base run, recorded. 6. The tests, red and green as said. 7. The code and the comments; all green. 8. The mutations. 9. The verify, then the head run. 10. Two build gates, each with a clause table of §2.8. 11. The advisor fences the note; it is committed. 12. Main taken in; a narrow read if a path was shared; a closing amendment of references.

**Posture:**
- docs/09: changes nothing.
- How the data plane admits a consumer (ADR-019, ADR-020): changes nothing. Requests of the same form go over the same channel, for tiles that were not asked for before.
- What the page may call, and `capabilities/`: changes nothing.

**Open points, all ruled by ADV-2026-12-26-46.** O2 to O5 stand by their defaults:
- **O1.** Ruled: K4 is declared as F7 is (§4.2).
- **O2.** The ruling's probe names the first-look file. Default: the same one run covers all five files that lower the maximum.
- **O3.** No trace gives vertices by tile, so the protected sum needs the line of §2.1. Default: added.
- **O4.** The old titles in `AFTER-A-CANCEL-A-MOVE-FILLS-THE-VIEW-FULL-PREREGISTRATION.md` and `A-TILE-WHOSE-STREAM-FAILED-PART-WAY-IS-ASKED-FOR-AGAIN-PREREGISTRATION.md`. Default: renamed, with one appended line in each.
- **O5.** A walkthrough row for a hand. Default: no new one. Row K3 already shows this case and is queued for the next sitting. If the head run shows steps that K3 does not hold and a hand can follow, a row joins by a class 9 amendment before the build gates.
- **O6.** Ruled: this repair goes before the larger map, which takes main in after it and reads its line in the table above.

## §10 Amendments

(empty)

### Amendment 1, 2026-12-27 (after both build gates: the words of sections 2.5 and 2.6; one row of the walkthrough, class 9; no code)

By ADV-2026-12-27-13. Sections 2.5 and 2.6 and their table are read with this. No word of a status sentence changes.

Section 2.5.

- **The paused ending.** It is shown newly in a fill that did not run before, wherever the flag goes up again while tiles wait and all held tiles together are at or above the fraction: a tile is cut again; another tile is cut for the first time; or a plan at or above the fraction raises the flag though no tile is cut again (order 9). It is true there of the tiles that wait: none of them starts without a further plan or a new look. Up to three tiles already asked for can still be loading under it. A move after which the protected tiles still hold the fraction or more loads nothing either. Both are as on the base.
- **The finished ending.** The same cases, where nothing loads or waits any more. It is true there in that nothing starts until the map is moved. One feature larger than the free room can leave part of the budget free under it, as on the base.
- **The budget line with no ending.** It can stand while tiles still load and none waits. It can also stand where tiles wait while all held tiles together are below the fraction, because one feature was larger than the free room (order 20); there it stands at rest too, until the next plan, a Cancel or a new look, and does not say that nothing loads. The line itself is true. The base shows it in a first fill.
- **No sentence, and the complete one.** No sentence is shown while a tile that such a fill let go loads again. The complete sentence is no longer shown at once at a move back to that ground, where the base still held the tile. It comes when the tile has ended clean; that load can also be cut, fail, be refused or be stopped, as any other.

Section 2.6.

- **Point 2.** The first look is protected whole while its extent meets the view. In the head run it held 1,047,351 vertices; the figure near 900,000 is older. A view whose protected tiles, the look among them, hold the fraction or more stays cut until a plan finds them below it. That can be while the look is still in view, as at step b2. At step b1 and the small pans of step e, 15 plans, the sum was 1,999,943 to 1,999,978; without the look it was 952,592 to 952,627. That is arithmetic on the trace; no run without the look was made.
- **Point 5.** The next plan that covers the tile asks for it again, within the bounds of claim C1.

Scope, class 9. A tenth file joins section 7: `frontends/shell/MANUAL-WALKTHROUGH.md`, row K3, one dated addition, no code. It replaces the default of section 2.8 and is declared before the edit.

### Amendment 2, 2026-12-27 (the closing: after both build gates and the narrow read, before the merge request)

References and counts only. Classes 1 to 3 where a line says so.

- **Commits,** on the base `dc6e70c7d13ddc01dd4a2b85c4cfb6741e688d42`: `e5b04a92c6229ef140fb830083eec5076edcd07f` (the repair and its tests), `e7b76d0b08174fbffbdeee32696433ebb449906c` (the recorded mutations), `1966876bff4eadb3f5c9abea909d3c5218c93643` (the two older forms; the head that both gates read), `df5720648588094827a991b13df03cd4c020af99` (main at `cd40012265f1bb4b61b1888d1113e81bf9d99271` taken in, no conflict, no shared path), `bbfaf4019b5a19e411612e72ff7db627e48973e8` (words only; the head that the narrow read had), `c851b042ed2ba9574b839cb3f2925556ff37bee0` (one sentence of row K3; the head of the merge request).
- **Build gates,** both PASS WITH NOTES: `state/consults/gates/2026-12-27-an-area-cut-at-the-render-budget-is-asked-for-again-build-gate-reviewer.md` and `state/consults/gates/2026-12-27-an-area-cut-at-the-render-budget-is-asked-for-again-build-gate-architect.md`. The architect's one blocking finding was on the words of section 2.5; Amendment 1 answers it, by ADV-2026-12-27-13.
- **Narrow read** by the reviewer, PASS WITH NOTES: `state/consults/gates/2026-12-27-an-area-cut-at-the-render-budget-narrow-read-reviewer.md`. All 26 clauses of the note at ADR-028 are signed, clause 20 as part of its paragraph. Its four findings are on words; ADV-2026-12-27-17 says yes to each, in the reviewer's words, and no second read is owed.
- **Corrections of Amendment 1** (class 3), F1, F2 and F4 of the narrow read:
  - F1, the paused ending. "A move after which the protected tiles still hold the fraction or more loads nothing either."
    is replaced by
    "A move after which the view still covers a cut tile and the protected tiles still hold the fraction or more asks for nothing either."
  - F2, the finished ending. "It is true there in that nothing starts until the map is moved."
    is replaced by
    "It is true there in that nothing starts until the map is moved or a new look begins."
  - F4, the scope. The sentence that calls the walkthrough a tenth file is replaced by
    "The walkthrough is the eleventh file of section 7, not the tenth."
- **F3, row K3,** is the one sentence of the last commit above.
- **Words after the gates:** the note at the end of ADR-028, three comments of `WorkingCanvas.tsx`, one dated addition to row K3 of the walkthrough. After the head that the gates read, only comment lines change in `WorkingCanvas.tsx`.
- **The runs of the app** (class 1): the base in `state/consults/gates/2026-12-27-an-area-cut-at-the-render-budget-the-app-at-the-base-tester-report.md`, the repair in `state/consults/gates/2026-12-27-an-area-cut-at-the-render-budget-the-app-with-the-repair-tester-report.md`. Three valid tries each. At the base the chosen tile was asked for in none of three; with the repair it was asked for and whole in all three. No stop of section 5 was met.
- **Not run with the repair:** steps c1, c2, c3 and d in each try, because step b had filled the tile, as section 5 says. The six b2 steps are not judged by the table (order 25). The tiles let go there were asked for once each when the view covered them again: the right test is the next plan that covers the tile, not the next notch.
- **Not shown by any result:**
  - that the `hasHeadroom` half of mutation CA7 makes a difference: CA1 alone turns T7 red with the same message;
  - what happens at exactly the fraction: that the comparison takes in the exact number rests on reading, and no test is owed (ADV-2026-12-27-13 item 8).
- **Tests and mutations:** on the base as section 4 names them; twelve mutations of twelve red as named. The reviewer ran the whole suite of the shell.
- **Size against section 7:** 704 lines added plus removed of 850, in eleven files: the nine of section 7's rows, the note in ADR-028, and row K3 by Amendment 1. No ceiling is passed.
- **Gate line G** is answered by Amendment 4 of the covering form, on main.
- **Cases left as on the base,** each with its node: `the-budget-sentence-can-stand-over-a-whole-area-until-the-next-move`, `the-first-load-is-kept-whole-while-its-extent-meets-the-view`, `the-line-says-the-budget-is-full-where-one-large-feature-left-room`, `one-area-that-fills-the-budget-alone-is-not-refined-by-a-zoom-in`.
- **Checks at the head,** all green: tauri build (NSIS, build-only, no signing) / tauri build (NSIS, build-only, no signing) 160979089087 and 160979101892, cfg boundary (PORTABILITY R2) 160979101660, typecheck · build · vitest · cargo test 160979088810 and 160979101535, every commit is signed off 160979101494, test · verify:plan · queue/site drift 160979101481, ported-notices 160979088790 and 160979101414, no profile path in the range 160979101394.
- **Two old titles** (class 3). The two rows of section 4.2 name the tests by the titles they had before this piece:
  - `governance/forms/frontends/AN-AREA-CUT-AT-THE-RENDER-BUDGET-IS-ASKED-FOR-AGAIN-FULL-PREREGISTRATION.md:251 @ cd40012265f1bb4b61b1888d1113e81bf9d99271 sha256:52b3c22c3604646ab749570c9102533cff12c19e0275deeb5a025e5c32991f57` is superseded: the test of failed tile F7 has the new title of that row.
  - `governance/forms/frontends/AN-AREA-CUT-AT-THE-RENDER-BUDGET-IS-ASKED-FOR-AGAIN-FULL-PREREGISTRATION.md:252 @ cd40012265f1bb4b61b1888d1113e81bf9d99271 sha256:4097b72e1e486c0e75db094155395c133c23b317ab40241269c17cecb4a56af6` is superseded: the test of stopped tile K4 has the new title of that row.
