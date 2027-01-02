ONE SET: 38 pairs; findings answered 20 of 20; not taken as given: R-F1, R-F3, A-F4, A-F6, A-F7 (each changed with its reason below, none refused); limitation 130 true in both kinds of file yes (by reading, T-7 and the reviewer's rig); new tests or changes that nobody has run P-5 to P-8, P-10 with its four changes, P-1 under its second change; the ceiling new: 18 files, 720 lines.

"A-F" is the architect's finding, "R-F" the reviewer's. Code read at main ca543d04. I ran nothing.

## The pairs

**Pair 1** (A-F11)
```
Not built beside another piece on the status path.
```
```
Not built beside another piece on the status path. At the dispatch the custodian writes here which pieces are open on that path, or that there is none.
```
**Pair 2** (disclosure)
```
The author ran nothing.
```
```
The author ran nothing.

**The form gates.** The architect: PASS WITH NOTES, eleven findings, none blocking; it ran nothing. The reviewer: FAIL, nine findings, one of them blocking and wording alone. Limitation 130's words in section 8 were untrue for a file whose first load brings every row; T-7 had shown it. That finding closes by the words that the advisor rules in ADV-2027-01-01-NN. The reviewer also ran some tests by hand (4.2). The answers to both gates were read at main ca543d04692d5a6a6eb4674b8301d42a321ef7db.
```
**Pair 3** (R-F4, A-F5)
```
limitation 90; and rows that could not be read. Those have no known place, and the status bar counts them (`unread`).
```
```
limitation 90; a click on a polygon's outline outside its fill, or on a line's casing beyond the reach, which are drawn and cannot be picked, as today; and rows that could not be read. Those have no known place, and the status bar counts them (`unread`), save a row with no geometry, one too short to read and an empty point, which are left out without a count (limitation 127).
```
**Pair 4** (R-F6, A-F3)
```
Whether `pickObject` does is not shown. A user cannot aim at one frame. It is written in the source comment.
```
```
By deck's source `pickObject` does miss it: it reads the layers of deck's last frame. No run shows it. There is a second gap: when a batch leaves the map, a feature can stay on the screen until the next drawing while the pick no longer finds it, so "no drawn feature was found there" can be untrue for that moment. A user cannot aim at either. Both are written in the source comment.
```
**Pair 5** (R-F2, R answer 2, A-F1)
```
| A later pan to loaded ground | The old line | Yes | None: `answered` stays over pans |
```
```
| A later pan to loaded ground | The old line, unless a row that the unplaced answer counts on was let go for room; then the new line until that request has run again | Yes | None: `answered` stays over pans otherwise |
| Points or lines, a click nearer to the map's edge than the reach | The new line, if the place enters a tile that was not asked for; also under "Showing all features in view." | Yes: a symbol from there can reach into the view | None needed |
```
**Pair 6** (A-F8)
```
For the line: none seen without a change in the engine
```
```
For the line: a first look with no row limit would need no change in the engine, but it serves only a file that fits the render budget and changes what is fetched, so it is a piece of its own; above the budget, none seen without the engine
```
**Pair 7** (R-F7)
```
and from the end of a selection (`workspace/viewTransitions.ts`).
```
```
and from `endViewGeneration` (`workspace/viewTransitions.ts`), the end of a view's generation.
```
**Pair 8** (A-F8)
```
of another file, the same file or a project (
```
```
of another file, the same file or a project, or by a Recover that opens data (
```
**Pair 9** (A-F9)
```
Tiles by `tileCoverForBbox(frame, manager.activeLevel, place)`.
```
```
Tiles by `tileCoverForBbox(frame, manager.activeLevel, place)`. Its comment says that `isBoxWhole` is not the one to ask for a click. The comment of `isBoxWhole` says that it is true for ground only planned and with no frame, and that a click must ask `isPlaceWhole`.
```
**Pair 10** (A-F7, R answer 3)
```
### 4.2 Added here: predictions, not seen
```
```
### 4.2 Added here: predictions

**Seen once by hand, in the form gate:** the reviewer wrote P-1 to P-4, P-9 and the new M-12 and undid them. Each was red under its change for the reason in its row, P-1 under its first change. A mark that is never taken back left all 18 tests then in `App.viewShown` green. **Nobody has run** P-5 to P-8 or P-10, and no report says that P-1 was seen red under its second change. All of them are made at the build.
```
**Pair 11** (R-F5)
```
The mark is never set: the first tap gives `nothing`
```
```
The mark is never set: the first tap gives `nothing`. A second change: the mark is never taken back: the last tap gives the new kind
```
**Pair 12** (R-F9, A-F7)
```
| does not compile | The new M-12: asked for a feature |
```
```
| red: never asked; `tsc` refuses it as well | The new M-12: asked for a feature |
| P-10 | `residency/candidateArmSession.unplacedRows` | `a place is not whole over a tile not on the map or marked partial, with the unplaced rows unavailable, or after a first look at its limit` | red: no such function, **proves nothing** | One change per assertion, below |
```
**Pair 13** (A-F7, R answer 3)
```
P-2 and P-4 are also red at the base only because the prop is unknown there. Their proof is their change.
```
```
P-2 and P-4 are also red at the base only because the prop is unknown there. Their proof is their change. T-10's mock must accept `null`, or `tsc` refuses it.

**P-10** has four assertions, each with a name, and one change for each, made in turn. In (i) to (iii) the first look did not bring every row.
- (i) A tile with no entry, unplaced rows answered. Change: `isPlaceWhole` asks only `tilesEndedShort`, not the canvas.
- (ii) A tile that ended and then got the canvas's `markTilePartial`. Change: it asks whether the tile is on the map, not whether it is complete.
- (iii) Whole tiles, and the unplaced request refused with `engine.no_covering_bbox`. Change: `unavailable` passes as answered.
- (iv) A first look that reached its limit, over ground with no tile. Change: the limit is taken out of `lookDeliveredAll`, and the look's entry is not marked partial at the limit. One of the two alone turns nothing red, since the other still holds.

If one of them cannot be built in that rig, the worker's report says so and an amendment names it as held by no test.
```
**Pair 14** (A-F1, R-F2)
```
the new line stands at rest under "Showing all features in view.";
```
```
the new line stands at rest under "Showing all features in view." at a place that, with the reach of 2.5, lies whole inside the view shown;
```
**Pair 15** (R-F3, A-F1)
```
It finds a feature and an empty pixel by the hover's own answer.
```
```
At the fit a parcel is below the 9 px rule (`isBelowPickResolution`), and a click inspects nothing. So for R1 to R3 it zooms in until the hover names a feature, again after the filter of R2, and then waits for rest. It finds a feature and an empty pixel by the hover's own answer, the empty pixel farther from the map's edge than the reach. "The loads have ended" means: the `settle` of that other suite, and no Cancel button in the Filter section.
```
**Pair 16** (R-F3)
```
R2: the same at rest
```
```
R2: the same, once the loads have ended; the complete sentence never comes there
```
**Pair 17** (R answer 13)
```
by the engine's `make-fixture` with `--features 12000 --no-covering`
```
```
made by `cargo run -p spatial-engine --features fixture --example make-fixture -- --out <path> --features 12000 --no-covering`
```
**Pair 18** (R-F3, R answer 8)
```
wait until the fill has ended, inspect,
```
```
which leaves 5,000 rows, wait until the loads have ended and not for the complete sentence, inspect,
```
**Pair 19** (R-F3)
```
drag onto new ground, let go, click there at once.
```
```
drag on until the view is past what the fitted view loaded, let go, click there at once.
```
**Pair 20** (R answer 13, A-F2)
```
| R4: at rest, clicks at growing distance
```
```
| R3, second way: inspect, drag on in the same way, press Cancel while tiles load, then at rest click ground with no parcel. Up to five tries; a try counts only if the status bar says that filling stopped and the hover finds no parcel within one parcel's width of the pixel | As R1 | Old line, cleared | New line, kept |
| R4: at rest, on each of the four sides, clicks at growing distance
```
**Pair 21** (A-F2)
```
Not larger than the reach of 2.5 plus one pixel
```
```
On each of the four sides, no click finds the feature when the feature lies outside the box of section 3
```
**Pair 22** (A-F6, R answer 13)
```
Then R3 is "not shown", and R2 carries the proof.
```
```
Then R3 is "not shown", and the report says so.

**What each proves.** R1: the wire, and the old line on whole ground. R2: only that a place not known to be whole gives the new line and keeps the feature; nothing about a fill. R3: the filling map. Its second way: ground left unloaded by a stopped fill, at rest; not a running fill. R4: how far deck's pick reaches, with no stroke and at the pixel ratio of the run. If the first way of R3 finds no counting try, the running fill rests on T-2 to T-7 alone.

```
**Pair 23** (R-F3)
```
Open `100k-happy-path.parquet`. With Navigate, click a parcel, then drag to parcels the window has not shown and click between them at once.
```
```
Open `100k-happy-path.parquet` and zoom in until the readout under the pointer names a parcel. With Navigate, click a parcel. Drag the map downwards again and again without waiting, until it shows ground where no parcel is drawn yet, and click there at once.
```
**Pair 24** (R-F3)
```
says that the map may not have shown everything. Wait for
```
```
says that the map may not have shown everything. If it says "no feature there", that ground had loaded first: click a parcel and try further on. Wait for
```
**Pair 25** (ceiling)
```
**Ceiling: 18 files and 640 lines,**
```
```
**Ceiling: 18 files and 720 lines,**
```
**Pair 26** (ceiling)
```
300 of unit tests, 205 of the suite and its README entry, 30 of documents.
```
```
320 of unit tests, 265 of the suite and its README entry, 30 of documents. Raised after the form gates: 20 lines for P-10 and the second change of P-1; 60 for the suite, since the one it follows has 190 lines and this one also opens four files, zooms, stops a fill and clicks on four sides.
```
**Pair 27** (A-F6)
```
R1 fails; R4 finds a larger reach;
```
```
R1 or R2 fails, or is VOID twice; a counting try of R3, in either way, gives the old line or clears; R4 finds a larger reach;
```
**Pair 28** (A-F5)
```
and it names the file with no usable box column as 2.4 has it.
```
```
and it says each point of the list at the end of section 8.
```
**Pair 29** (R-F1, A-F4)
```
This is so while the map fills, and where an area was not loaded, was cut or failed. It is also so until the features with a missing or broken bounding box have been asked for, and where that request was cut, failed or reached its limit (item 127).
```
```
Where the first load under the filter in use brings every row, which needs fewer than 10,000 of them, and the map keeps them all, this is so only until that load has ended. Otherwise it is so at a place that is not loaded, is being loaded, or whose loading was cut, stopped or failed. It is then also so at every place while the request for the features with a missing or broken bounding box has not ended, or where that request was cut, stopped, failed or reached its limit (item 127), and, after one of those features was let go to make room, until the request has run again.
```
**Pair 30** (A-F4)
```
A click on another feature still replaces the inspected one, unless it is pinned.
```
```
With the Navigate tool, a click on another feature still replaces the inspected one, unless it is pinned. Where the tab says *"Last click: no feature there."*, a feature whose stored bounding box does not enclose it (item 90), or one that could not be read (item 127), can still lie there.
```
**Pair 31** (R-F1)
```
| While filling; not loaded, cut, failed | 2.2, the tile rows |
```
```
| The first load brings every row, until it has ended | `lookDeliveredAll`, set only at that load's end, below `UNTILED_FIRST_LOOK_ROW_LIMIT` |
| The map keeps them all | `lookHoldsEveryRow`: the look's entry is there and complete, or there was no row |
| Not loaded; being loaded; cut; stopped or failed | No entry; `isTileTracked`; the canvas's partial mark; `tilesEndedShort` |
```
**Pair 32** (R-F1)
```
| The features without a usable box | `unplaced.kind`, `more` |
```
```
| The request not ended, cut, failed | `unplaced.kind` |
| The request stopped; at its limit | `cancelUnplacedRows` takes it back to `due`; `more` |
| One of its features let go | `unplacedRowLost`; `askUnplacedRowsIfDue` asks again |
```
**Pair 33** (A-F4, R-F1)
```
| Another feature replaces it | `clickEffect`, Navigate |
```
```
| Another feature replaces it | `clickEffect`, its branches for the tool and the pin |
| What the old line can still miss | Tiles ask by the stored box; `unread` does not stop "whole" |

**Tried on three kinds of file, by reading:**
- The first load brings every row: the new line while it runs; the old line from its end on, also while tiles load and before the request is asked for (T-7).
- It does not: the old line at a place only once its tiles are whole and the request has ended with all it found on the map (T-1, T-2, T-6).
- No usable box column and 10,000 rows or more: the old line only under a filter as the text says; the reviewer saw this in the test rig.
```
**Pair 34** (A-F3, R-F4)
```
the gap of 2.3, and that it replaces
```
```
the two gaps of 2.3, the outline and the casing of 2.2, that after the end of the dataset's session the tab shows the text of that end and the click clears nothing, and that it replaces
```
**Pair 35** (A-F10)
```
**Items 90, 126 and 127 keep their texts.**
```
```
**Item 94 keeps its text.** If the new line merges with its mark, the item's comment says three lines that begin "Last click" and not two. If the mark goes before the merge, the comment stays.

**Items 90, 126 and 127 keep their texts.**
```
**Pair 36** (A-F5, R's pairs for the human's text)
```
the list in `feature/clickEffect.ts`.
```
```
the list in `feature/clickEffect.ts`.

**What the text to the human must say:**
1. The old line comes only where the app knows that everything the file holds at that place, under the filter in use, is on the map.
2. The app cannot know of a feature whose box in the file does not enclose it, or of a row that could not be read. There the old line can still be wrong, as today.
3. With the old line, a click in Navigate clears the inspected feature unless it is pinned, as today. With the new line the feature stays.
4. The new line comes: where a place is not loaded or is being loaded; after a change of the filter, until the first load has ended; where loading was cut for room, failed, or was stopped by Cancel.
5. In a file whose first load did not bring every row, it also comes at every place until the app has asked for the features whose box is missing or broken and has them all, even if there are none; and, when there are too many of them, for as long as the filter stays the same.
6. In a file with 10,000 rows or more and no usable box column it comes everywhere, except under a filter that leaves fewer than 10,000 rows, once they are all loaded. There the inspected feature goes by a click on nothing under such a filter, by an open, by a Recover that opens data, or when the session ends. None of our own sample files is of this kind; one test file, whose boxes are all broken, behaves like it.
7. Moving over loaded ground does not bring the new line, unless data was let go to make room. With points or lines, a click close to the map's edge can bring it, also under "Showing all features in view."
8. In Navigate, a click on another feature replaces the inspected one unless it is pinned.
9. In Select the same two lines come; nothing else changes there.
10. The new line does not say that a feature is there, or that waiting helps.
```
**Pair 37** (A-F3)
```
the mark covers it for a click.
```
```
the residency covers it here, since a batch that leaves takes its tile's entry with it or leaves a tile that lost rows, so the place is not known to be whole; the mark of 2.3 is not set for it.
```
**Pair 38** (R-F8)
```
the fourth argument in its tests.
```
```
the fourth argument in its tests; and the deck fakes of T-9, T-10 and P-1 to P-4, which answer `pickObject`, made to answer its own pick.
```

## The findings

| Finding | Pairs | Changed, and why |
|---|---|---|
| A-F1 | 5, 14, 15 | One wording with R-F2 |
| A-F2 | 20, 21 | As given |
| A-F3 | 4, 34, 37 | As given |
| A-F4 | 29, 30, 31, 33 | (b) is the first sentence of 29 |
| A-F5 | 3, 28, 36 | The exceptions stand in the list, points 1 and 2 |
| A-F6 | 22, 27 | T-7 added: it holds the running first look |
| A-F7 | 10, 12, 13 | Four changes, not three. One change for (i) and (ii) would stop at (i). The change for (iv) as given turns nothing red: at the limit the session also marks the look's entry partial |
| A-F8 | 6, 8 | As given |
| A-F9, A-F10, A-F11 | 9; 35; 1 | As described |
| R-F1 | 29, 31, 32, 33 | "Again if its rows are let go" said too much: then the tiles decide, place by place. The let-go feature without a usable box is added |
| R-F2 | 5, 14 | One wording with A-F1 |
| R-F3 | 15, 16, 18, 19, 23, 24 | The sentence is split over the steps; the end of the loads is defined |
| R-F4 to R-F9 | 3, 34; 11; 4; 7; 38; 12 | As given |

**The second way for R3 is taken.** `relinquishFill` leaves a stopped tile in `tilesEndedShort` and a dropped one with no entry, so the click is made at rest. Only the press of Cancel depends on timing.

**Kinds.** Test: 10 to 13. Trial or its judgement: 14 to 24, 27. Figure: 25, 26. Words: 1 to 9, 28 to 38; of these, 9 adds comment lines to the code. Words that wait for the advisor's ruling: 23, 24, 29, 30.

## Not established

- Whether each OLD stands once by a script's count. I read form.md line by line and searched it for the openings of most of them.
- Whether P-10 can be built as told. The rig has a getter for the look's limit, a real canvas and a helper for refusals; I did not read its last part.
- Whether Cancel can be pressed in time in the window. If not, that way is "not shown".
- R4 against the reviewer's note: below a pixel ratio of 1 deck may reach slightly past the box. R4 then stops the work, as it should.
- The line figures of pair 26 are my estimate.
- No place beyond the order was needed.

REPORT PATH: state/consults/2027-01-01-a-click-that-finds-nothing-while-the-view-is-still-filling-form-pairs-after-the-gates-architect.md

No call was refused by a hook or a check. One call named a tool that I do not have (Bash, an empty echo), and it did not run: "Error: No such tool available: Bash. Bash is not among the tools available here. Continue with the tools you have."

---

*Filed by the custodian as the architect gave it, unchanged.*
