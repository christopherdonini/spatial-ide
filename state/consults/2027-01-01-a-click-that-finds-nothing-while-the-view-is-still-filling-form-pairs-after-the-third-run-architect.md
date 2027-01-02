AFTER THE THIRD RUN: 39 pairs; the ceiling new figures: 18 files, 820 lines (80 product, 55 comments, 350 unit tests, 40 blank, 265 suite with README, 30 documents); the mark is set when rows only leave yes, and limitation 130 stays true no, until pair 32 is in; for the advisor to rule pairs 25 to 27 (over 720), 32, 36 and 37.

Canvas and session read in the sketch at ed56e93a. I ran nothing.

**Pair 1** (1) words
```
ADV-2027-01-01-93 items 1 to 6.
```
```
ADV-2027-01-01-93 items 1 to 6; ADV-2027-01-01-97; ADV-2027-01-01-98.
```
**Pair 2** (6) words
```
Its diff has the sha256 ad03f1a33d3995426812028f68892e9cebb3ac7b820cf5c53a3c74a54b47f9a3.
```
```
In its first two runs its diff had the sha256 ad03f1a33d3995426812028f68892e9cebb3ac7b820cf5c53a3c74a54b47f9a3. In the third its head is ed56e93aed1bcf61e7711facaeb6d6145d701b86 and its diff has the sha256 cb1781e98910c796ecda5cfd6387b8ad49ec795d101e982e62da4d33a537247f.
```
**Pair 3** (6) words
```
a second run of the unchanged sketch before the gates among it.
```
```
in three runs: the first; a second of the unchanged sketch before the gates; a third after them, of the design as it stands here.
```
**Pair 4** (1) words
```
That finding closes by the words that the advisor rules in ADV-2027-01-01-NN.
```
```
That finding closes by the words ruled in ADV-2027-01-01-98 item 2, and the reviewer reads the corrected form again with a verdict (ADV-2027-01-01-97 item 1).
```
**Pair 5** (4) words
```
a feature can stay on the screen until the next drawing while the pick no longer finds it, so "no drawn feature was found there" can be untrue for that moment.
```
```
a feature can stay on the screen until the next drawing while the pick no longer finds it. A batch leaves in two ways. A new batch makes room for itself in `pushTileBatch`: `shouldScheduleTileRender` is true for any tile let go, also when no row is taken in, so the mark is set. Or `clearTile`, `clearAllTiles` or a plan (`applyTileViewportContext`) lets it go: each calls `render()` at once and sets no mark, and there the residency answers "not known", since the tile's entry is gone or a tile has lost rows. Either way a click in that gap gives the new line and keeps the inspected feature; only "no drawn feature was found there" can be untrue to what is still on the screen.
```
**Pair 6** (4) words
```
| First fill of a large file |
```
```
| Loaded data, anywhere on the map, that is not drawn yet | The new line at every place until the next drawing | Yes, it says "may" | Telling which places the undrawn rows touch would mean keeping their boxes |
| First fill of a large file |
```
**Pair 7** (1) words
```
one case. **PROPOSED:**
```
```
one case, ruled in ADV-2027-01-01-98 item 1:
```
**Pair 8** (1, 7) words
```
It keeps the mark `[P6 placeholder]` until it is ruled.
```
```
It is built without the mark `[P6 placeholder]`. What the file's head comment then says stands in section 8.
```
**Pair 9** (8) test
```
M-13: no widening, fails at the line file. M-14: y laid off the bottom, fails at the polygon file
```
```
M-13: no widening, fails at the line and the point file. M-14: y laid off the bottom, fails at all three kinds
```
**Pair 10** (6) words
```
A test stops at its first red, so the second look of T-5 under M-7, and of T-7 at the base and under M-9, was not seen. T-9 to T-11 and M-12 to M-15 were not in that run.
```
```
The second looks of T-5 and T-7, T-9 to T-11 and M-12 to M-15 were not seen in that run; the third run showed them.
```
**Pair 11** (6, 4) words
```
**What no longer holds.**
```
```
**The third run** was of the sketch brought to this form's design, with the ruled line. All 21 tests of 4.1 and 4.2 were green at it, and all 32 changes were red for the reason meant, each read once. Both suites were green, 837 and 242 tests, and `tsc` gave no error. The App tests use three named `expect.soft`, so one red shows all that differs.

**At the base:** T-1, T-9 and P-3 are green. T-2 to T-8 and P-6 are red and read alike: nobody asks about the place. T-10, P-1, P-2, P-4 and P-9 are red by an assertion: the question or the new kind is missing. T-11, P-5, P-7, P-8 and P-10 are red by a TypeError, which proves nothing; their proof is their changes. No test holds that a batch which only lets others go sets the mark (2.3).

**What no longer holds.**
```
**Pair 12** (3) test
```
The new M-12: in `createTapHandler` ask for every result and not only for `nothing`. T-9 is seen again under it.
```
```
The new M-12: in `createTapHandler` ask for every result and, where the place is not whole, replace every result by the new kind. T-9 was seen red under it. Where every result is asked for and only `nothing` is replaced, T-9 stays green and P-9 alone is red.
```
**Pair 13** (6) words
```
### 4.2 Added here: predictions
```
```
### 4.2 Added here
```
**Pair 14** (6) words
```
**Nobody has run** P-5 to P-8 or P-10, and no report says that P-1 was seen red under its second change. All of them are made at the build.
```
```
**All ten were seen in the third run** (4.1), P-1 under both its changes. All of them are made again at the build.
```
**Pair 15** (6) words
```
Change, and the predicted failure
```
```
Change, and the failure, seen
```
**Pair 16** (6) test
```
| red | One change per condition:
```
```
| red by a TypeError, **proves nothing** | One change per condition:
```
**Pair 17** (6) test
```
| red | The new kind clears: a transition
```
```
| red by a TypeError, **proves nothing** | The new kind clears: a transition
```
**Pair 18** (3) test
```
| The new M-12: asked for a feature |
```
```
| The new M-12: asked for a feature. Red already where the change only asks |
```
**Pair 19** (5) test
```
In (i) to (iii) the first look did not bring every row.
```
```
In (i) to (iii) the first look ends as failed after a batch, and not by its limit: with the limit as the cause, the change of (iv) would turn all four red. A move follows, since without one the unplaced rows are not asked for.
```
**Pair 20** (5) test
```
asks only `tilesEndedShort`, not the canvas.
```
```
asks only `tilesEndedShort`, not the canvas. It turns (ii) and (iv) red as well.
```
**Pair 21** (5) test
```
Change: the limit is taken out of `lookDeliveredAll`, and the look's entry is not marked partial at the limit. One of the two alone turns nothing red, since the other still holds.
```
```
Change, in the one line that sets `lookDeliveredAll`: the limit goes out of it, and `markTileComplete` takes the partial mark of the look's entry back. One of the two alone turns nothing red; both halves were tried.
```
**Pair 22** (5) test
```
If one of them cannot be built in that rig, the worker's report says so and an amendment names it as held by no test.
```
```
All four were built in that rig.
```
**Pair 23** (1) words
```
its log blank), PROPOSED:
```
```
its log blank), ruled in ADV-2027-01-01-98 item 3:
```
**Pair 24** (2, 6) figure
```
The sketch: 10 files, 240 lines, 85 of them outside tests.
```
```
The sketch in its third run: 13 files, 465 lines, 97 of them outside tests. By kind: 70 of product code, 37 of comments, 325 of unit tests, 33 blank. It holds no suite and no document.
```
**Pair 25** (2) figure
```
**Ceiling: 18 files and 720 lines,**
```
```
**Ceiling: 18 files and 820 lines,**
```
**Pair 26** (2) figure
```
At most 60 lines of product code, 45 of comments, 320 of unit tests, 265 of the suite
```
```
At most 80 lines of product code, 55 of comments, 350 of unit tests, 40 blank ones among these, 265 of the suite
```
**Pair 27** (2) figure
```
Raised after the form gates: 20 lines for P-10 and the second change of P-1; 60 for the suite,
```
```
The first four figures are those of the third run with some room: 10 lines for product code, 18 for comments (the head of `FeatureTab.tsx`, and the reds that the build records beside its tests), 25 for unit tests, 7 blank. Blank lines had no figure before. The suite was raised by 60 after the form gates,
```
**Pair 28** (8) test
```
a test of 4.1 is not red under its change,
```
```
a test of section 4 is not red under its change,
```
**Pair 29** (1) words
```
(2) the sight of the new line, in the advisor's words, in one picture of R2. The text to the human is the advisor's, written after both form gates,
```
```
(2) the sight of the new line, whole, as it stands in section 3, in one picture of R2. The text to the human is the advisor's, written once the reviewer's second read has passed,
```
**Pair 30** (1) words
```
PROPOSED, for the advisor:
```
```
Ruled in ADV-2027-01-01-98 item 2, once the second read has found every clause true:
```
**Pair 31** (1) words
```
<the ruled line>
```
```
Last click: no drawn feature was found there. The map may not have shown everything at that place.
```
**Pair 32** (4) words
```
and, after one of those features was let go to make room, until the request has run again.
```
```
and, after one of those features was let go to make room, until the request has run again. In every file it can also be so at any place for a moment, while loaded data is not drawn yet.
```
**Pair 33** (4) words
```
| 10,000 rows or more, no box column |
```
```
| Loaded data not drawn yet, in every file | The mark of 2.3: set in `pushTileBatch`, taken back in `render()`, asked before the session |
| 10,000 rows or more, no box column |
```
**Pair 34** (4) words
```
the old line from its end on, also while tiles load
```
```
the old line once it has ended and its last rows are drawn, also while tiles load, since a tile's batch then brings only rows that the map holds and sets no mark,
```
**Pair 35** (1) words
```
If the new line merges with its mark, the item's comment says three lines that begin "Last click" and not two. If the mark goes before the merge, the comment stays.
```
```
Its comment stays too: the new line is built without the mark (ADV-2027-01-01-98 item 1), so two marked lines begin "Last click", as now.
```
**Pair 36** (7) words
```
the list in `feature/clickEffect.ts`.
```
```
the list in `feature/clickEffect.ts`; and the head of `feature/FeatureTab.tsx`. Its sentence on the twelve unmarked strings stays, and this follows it: "The unmarked line for `nothing-not-loaded` is not one of the twelve: its words are the advisor's (ADV-2027-01-01-98 item 1), not the human's, and the human's yes to the change is asked before the merge."
```
**Pair 37** (4) words
```
4. The new line comes: where a place is not loaded or is being loaded;
```
```
4. The new line comes: where a place is not loaded or is being loaded; for a moment at any place, while loaded data is not drawn yet;
```
**Pair 38** (4) words
```
the residency covers it here, since a batch that leaves takes its tile's entry with it or leaves a tile that lost rows, so the place is not known to be whole; the mark of 2.3 is not set for it.
```
```
a click in it gives the new line here (2.3). The mark stands where a new batch made the room; where a batch is let go without one, the residency answers "not known".
```
**Pair 39** (1) words
```
then the advisor rules the new line, limitation 130 and row AV1, which stand here as proposals; then the build;
```
```
the advisor's ruling on the new line, limitation 130 and row AV1 (ADV-2027-01-01-98); the reviewer's second read, with a verdict; then the build;
```

## The eight points

| Point | Pairs |
|---|---|
| 1 What ruling 98 settles | 1, 4, 7, 8, 23, 29, 30, 31, 35, 39 |
| 2 The ceiling | 24 to 27 |
| 3 M-12 | 12, 18 |
| 4 The mark | 5, 6, 11, 32, 33, 34, 37, 38 |
| 5 P-10 | 19 to 22 |
| 6 What is now seen | 2, 3, 10, 11, 13 to 17, 24 |
| 7 The head comment | 8, 36 |
| 8 Anything else | 9, 28 |

**Why pair 32.** Rows that only leave do not make limitation 130 untrue: the click then gives the new line, and the place is rightly "not known". But the mark is one for the whole map. While ground next to a loaded place fills, a click on the loaded place can meet an undrawn batch and give the new line. The ruled text says "only" and "at a place that", so it leaves this out. Ordinary use can reach it by chance. This also answers the question of ruling 98 item 2 about the first load: after its last rows are drawn, later batches admit no row, let nothing go and set no mark (`ingestTileBatch`, `addBatch`).

## Not established

- How long the mark stands in the real window.
- The mark for a batch that only lets others go: by reading; no test holds it.
- The suite's 265 lines and the documents' 30 are estimates; neither is in the sketch.
- Whether each OLD stands once by a script's count; I compared them with form.md by eye.
- The canvas and the session were read in the sketch and not again in main b732ba19. From main I saw only the "Last click" and placeholder lines of `FeatureTab.tsx`; its sentence on the twelve is the same there.
- No place beyond the order was needed.

REPORT PATH: state/consults/2027-01-01-a-click-that-finds-nothing-while-the-view-is-still-filling-form-pairs-after-the-third-run-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
