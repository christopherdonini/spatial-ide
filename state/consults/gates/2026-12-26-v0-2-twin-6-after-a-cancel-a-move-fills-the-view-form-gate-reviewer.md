VERDICT: PASS WITH NOTES — v0.2 twin 6, form gate, reviewer: blocking 2; corrections 8; rows of 2.2 right 17 of 17, a place missed 0; orders that end in an untrue line 0; mutation sets right 4 of 4; wrong versions the tests let through 1; clauses of the note untrue on the branch 0; sentences made untrue elsewhere 0; a Cancel inside the wait met in ordinary use no, the sentence under item 64 out; posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: form-draft-2.md against release/v0.2 with the words piece

Branch read: `release/v0.2` with the words piece @ 27f244633c8349dea0f64b4e2a5e2dcbac36fc1e. Main read @ 875eae48301cd4057a6c2ba728810f48991da146. The form's sha256 begins 963c1235, as given.

**Every test, mutation and run outcome below is a PREDICTION from reading. I ran no test, build or app.**

The product change is right for this branch and needs no redesign. Commit the form with the pairs. "Orders that end in an untrue line 0" means untrue because of the twin. Orders 9 and 24 can still end in an untrue budget line through item 98; that is as today and the form says so.

## What blocks (both close with the pairs)

**B1, Correctness: a sentence about main is untrue in part.** §2.5 lets the later merge leave out the sentence under item 64 because pull request 492 ends the case on main. 492 drops a view that already waits. It does not stop a map that still moves at the press. Main's own ADR-028 note on 492 says: "A map that is still moving when Cancel is pressed reports further views, and the last of them is planned as a later move is." So the first case of the proposed sentence stays true on main. Pair R1. Not the human's wording.

**B2, Evidence: R6 as written cannot be carried out, and its rule cannot always tell failure from pass.** Pairs R3 to R6.
- **The driver.** Main's driver makes a small drag after the press and only then the act. The form allows changes only where the page differs, yet R6c and R6d need the act straight after the press. The driver also read three starts on main while they were still filling, so the new end rule is a change too.
- **Budget lines from before the press.** The failure rule reads "no `tile-ingest` line whose `overBudget` is true", without "after the press" as the piece's form has it. The whole file is opened first and is over the budget by itself, by the piece's §0. A true line from that load could excuse a false budget line later.
- **Valid on the ground.** With the fault, the stopped tile can sit in the held queue. The driver's line then names none, and a start that shows the fault would count as void. Main's driver uses the state itself for its control act.
- **A real cut at the head.** Item 98 makes this possible here (orders 9 and 24). The form gives such a start no class: rest with areas queued would be called a failure although order 9 predicts it.
- **"Cells of the view not drawn".** Good starts ended with 110, 36 or 30 of 160 cells drawn, because the data does not fill the view. The count alone decides nothing; the picture does.

## 1. The branch against main (§2.1, §2.2)

All 17 rows are right. I read the session, the manager, the tile set, `tileIngest.ts` and the relevant parts of `WorkingCanvas.tsx` on both sides.
- **No eighteenth place.** After the change `markTilePartial` has two product callers: the session's stop for the budget (`onTileSuperseded`) and the first look at its row limit. Row 11 is right.
- **One branch-only line needs no row.** The branch records a failed first look in `failedCoveringTerminals` under `INITIAL_TILE_KEY`. A look stopped by the press is excluded there (`selfCancelledUntiledStreams`), and each plan empties the set.
- **Nothing later on main corrects the piece.** Between 76b7c9c41 and 875eae483 no product file, ADR or limitation item differs.

## 2. The orders (§1.3, §2.3)

- **Order 22 is as the form says.** `relinquishFill` leaves the debounce and `pendingViewportChange` alone. When the wait ends, `handleViewportChange` plans. With the twin there is no mark, so no latch, and the whole view fills. **Yes, the twin makes a load the user stopped fill the whole view.**
- **Is that worse than today?** For the press itself, slightly: more is loaded after it. For the user, no. Today that case ends with areas held, an untrue budget line and a Cancel button that stands. After the twin it ends with a full view and a true line, and a second press stops it. Where no stopped tile had rows it fills whole today already.
- **Where it is told:** §1.3, the note in §2.5, §9 step 8, and item 64's source comment. All four are there.
- **Order 23** is right: `onCameraChange` answers `no-frame`, and the look's end plans nothing while `relinquishClearPending` stands.
- **Orders 9, 10, 12 and 24** are right.
- **Complete with rows missing:** none. `isFillComplete` asks `isTileWhole` for each tile of the cover, and the record holds the tile until a clean end or a new first look.
- **The budget line for good after a press alone:** none.

## 3. The sentences, in my words

No string changes. The table of §2.4, read with that of the piece's form, lacks no sentence of the human's.

| Sentence, paraphrased | Whose | After the twin | True where newly shown |
|---|---|---|---|
| parts of the view not drawn, for the budget | advisor-approved arm | gone after a press alone; still after a real cut | nothing new; order 24 can be untrue, as today |
| the same, filling paused | approved by the human | the same | yes |
| the same, filling finished and budget full | the human's | the same; order 5 loses it | yes |
| all features in view shown | advisor-approved arm | comes when the view has filled after a press and a move, and in order 22 | yes |
| finished, some areas not loaded | approved by the human | in place of the budget line in orders 11, 17 and 20 | yes |
| finished, part failed to load | approved, with the human's phrase | in place of the budget line in order 10 | yes; the cause is not told in the app |
| filling stopped, rest not loaded | approved by the human | no longer at a press with nothing running | nothing new; in order 22 it stands until the wait ends, as today |
| the same while a first load runs | the human's trim | unchanged | nothing new |
| the empty line | none | while the view fills | yes |
| the budget line with a total; the two on a map that could not load | the human's or approved | unchanged | nothing new |

## 4. Tests and mutations

**They can be written as described.** Every helper §3 names is in the branch's rig.
- **Cap.** With 24, K1 counts at most 16, K3 20 and K5 16. K4 comes to exactly 24, which is not over the cap; with 20 its batch is cut to rows 1, 2, 3 and 5. No other new test needs a cap line.
- **K5's new line** states C1, is no set-up, and stands before main's set-up line. It is true at the head: T is among the first three asked for. Under KB the tile reads whole, is not asked for, and the count is 1, not 2.

| Mutation | Red, by my walk | Form |
|---|---|---|
| KA | K1, K2, K3, K5, F12, the renamed test | same |
| KB | K1, K2, K3, K5 at the new line, the renamed test | same |
| KC | K3, F8, F9 | same; the row does not say K4 stays green (R8) |
| KD | K4 | same |

**One wrong version passes the tests:** the right statement plus a press that also lowers the latch (`manager.setOverBudget(false, …)`). The next plan sets the latch again from the mark, so K4 stays green. The line comparison ordered in §5 catches it, and §8 item 5 names it. No new test is needed. I also tried a dropped debounce, blanked rows and deletion when the tile is asked for; existing tests or K3 catch each.

## 5. Runs and checks

**R6:** see B2. With the pairs the driver can do the starts, a pass can be told from a failure, and the end rule ends. A valid R6d is plausible: in main's runs of record the stopped tile was still in view after a move of 60 in 100.

**R7:** all three scripts exist in the branch's `frontends/shell/package.json`.
- `e2e:filter-panel` **does not press Cancel**; it checks that the button goes when a scan ends by itself. Nor do the other two press it. The one suite that presses that button is `refusal-contract-baseline.mjs`, a suite of the baseline arm. So no suite covers the press (R7).
- Fixtures, all from the fixed folder the files name: `filter-zoned.parquet` and `slow-filter-scan.parquet` for the filter panel; `100k-happy-path.parquet`, checked by hash, for the open; eight files for the regression.
- `e2e:open-fills-fit-view` needs `--measure-build <exe>`, made by `build:measure`. None of the three needs an input from the environment.

**Checks this pull request starts, by the path filters:**
- `product-ci-shell`: the shell job and the installer build, both on Windows.
- `governance-ci`, through `docs/adr/`: the plan job and the cfg boundary.
- `ported-notices`, `dco` and `exposure-scan`, which have no path filter on a pull request.
- Not started: `product-ci-rust` (it holds the macOS job), `product-ci-viewer`, `rust-fmt` and both spike workflows. The form is right about macOS.

## 6. The words (§2.5)

- **Pointers.** Each of the six stands once, by search, beside item 115 itself. The remainder of items 7, 39 and 68, of `QUICKSTART.md` and of row L3 reads whole and true. Item 97's remainder reads whole; its last clause stays untrue while an area the budget cut is in view, before and after the twin.
- **Item 116** has its own line at column 0 and still shows as 116.
- **Elsewhere.** I found no other sentence in the four documents and no source comment outside the places of §2.1 that the twin makes untrue.

**The proposed ADR-028 note, clause by clause:**

| Clause | On the branch | Symbol |
|---|---|---|
| Trigger | true | `anyPartialInView`, `drainQueueIfRoom` |
| kept in the record, not marked | true | `relinquishFill`, `tilesEndedShort` |
| asked for again; not complete before a clean end or a new look | true | `isTileWhole`, `isFillComplete`, `reissueUnrestricted` |
| a Cancel alone sets no latch | true | `applyTileViewportContext` |
| which views are planned is not changed | true | `handleViewportChange` |
| what the latch counts; the first look's rows | true | `isTileCutShort`, `INITIAL_TILE_KEY` |
| What does not change | true | the manager and the tile set are untouched in code |
| What is left, the cut tile | true | `MAX_IN_FLIGHT`, `hasHeadroom` |
| the node in main's plan | true, by ADV-2026-12-26-29 | not re-read in the plan |
| held rows counted again | true | `tileIngest.ts`, the projected count |
| a Cancel while a view waits | true | `debounced`, `onCameraChange` |
| "that plan now asks for every tile its view lacks, as any plan does" | true, but wide: a cut tile in view or the cover's bound still limits it | `setOverBudget`, `coveringTruncated` |
| a move with no frame | true | `no-frame`, `relinquishClearPending` |
| Consequences, Reopen | true | — |

For the wide clause I would write: "that plan now asks for its tiles as any other plan does". This goes to the ruling after the build gates; no pair.

**Release.** No word of the form says v0.2.0 is tagged or released. Its header says it is neither.

## 7. Sizes, counted by script

- Pull request 496: session 31; three comment files 2 each; failed-tile test 127; session test 35; ADR 4. All agree with §7.
- The twin's failed-tile test: 127, plus K4's line, K5's line and the header line changed (2), makes 131, as the form has it.
- `KNOWN-LIMITATIONS.md`: taking the words out is 17 lines by the words piece's own diff, not 15. The sentence under item 64 adds 3 or 4. At most 21 of 22.
- `QUICKSTART.md`: 4, not 6.
- In all about 230 without the sentence and 234 with it. Every ceiling holds. No pair.

## 8. The question of ADV-2026-12-26-32

**Can a person meet a Cancel inside the wait in ordinary use? No.** The wait starts at each reported view and ends 120 ms after the last one. The Cancel button exists only while something loads. So the earlier view must still be loading, and the press must come while the map moves or within 120 ms after.

| Way | Starts the wait | Ends it | Met? |
|---|---|---|---|
| a drag, then a click with the same pointer | each tick of the drag | 120 ms after release; a drag does not glide (comment in `WorkingCanvas.tsx`) | no: the pointer must cross to the Filter section and click |
| a wheel notch | the notch | 120 ms later | no, for the same reason |
| a double-click zoom, which glides | each step of the glide | the glide plus 120 ms | only by a very quick hand; I could not read the glide's length here |
| arrow keys on the map | each step | the glide plus 120 ms | only with one hand on the keys and the other on the mouse |
| the keyboard alone | a key on the map | as above | no: focus must first travel to the button |
| **Zoom to layer**, or a change of the window's size | the camera written, or the new ground | 120 ms later | no |
| the map fits itself, after a move before the first batch | `ingestAndMaybeEstablishFrame` | 120 ms after the fit | only by chance |
| the map fits itself, no move before it | no wait: the look's end plans directly | — | no |

What remains needs two inputs at once or a chance hit within 120 ms. When it happens, the button comes back and a second press works.

**The proposed sentence, clause by clause:**

| Clause | On the branch |
|---|---|
| pressed while the map is still moving | true if a tile frame exists; also true on main |
| or in the instant after it has moved | true if a tile frame exists |
| or has fitted itself | true only where the map was moved before the fit; as a general statement, wide |
| the areas of the view it then shows are asked for all the same | wide: not without a frame, and only in part where a cut tile is in view |
| press **Cancel** again to stop them | true once that plan has asked; before that no button may stand |

**I would leave it out.** Item 64's source comment already names the case, which is where a case that needs such timing belongs. If the advisor lets it in, take the words of R2:
- "while the map is still moving" and "in the instant after it has moved": true.
- "can still ask for": true with and without a frame, and under the budget.
- "Press **Cancel** again to stop them": as above.
- The clause on the fit is gone.

Item 64 is a retired item about the first load of an open, so a visible sentence on moves would sit oddly there. If it stays out, the paragraph and its lines fall away and §7 reads 17 for `KNOWN-LIMITATIONS.md`. The wording is the custodian's, not the human's.

## 9. The author's questions 1, 3, 4 and 5

As recommended. On 5: fewer starts are enough, once R6 has the pairs.

## 10. Posture

- (a) docs/09: changes nothing.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing. The same requests go over the same channel, more of them after a press.
- (c) What the page may call, and `capabilities/`: changes nothing.

## The pairs

**R1** — §2.5, the line under the proposed sentence (BLOCKING)
OLD
```
Its own comment line under it: whose words they are and the ruling's number. The later merge of `release/v0.2` into main leaves it out: main's pull request 492 ends the case there.
```
NEW
```
Its own comment line under it: whose words they are and the ruling's number. At the later merge of `release/v0.2` into main it is read again and not simply left out: main's pull request 492 ends the case where the map has come to rest and its view still waits, but not the case where the map still moves at the press. ADR-028's note on that piece says that the last view reported then is planned as a later move is.
```

**R2** — §2.5, the proposed sentence, if the advisor lets it in (NOT BLOCKING)
OLD
```
> **In v0.2.0.** If you press **Cancel** in the Filter section while the map is still moving, or in the instant after it has moved or has fitted itself, the areas of the view it then shows are asked for all the same. Press **Cancel** again to stop them.
```
NEW
```
> **In v0.2.0.** If you press **Cancel** in the Filter section while the map is still moving, or in the instant after it has moved, the map can still ask for the areas of the view it then shows. Press **Cancel** again to stop them.
```

**R3** — §5, R6, the driver (BLOCKING)
OLD
```
**R6, the app.** Main's driver in its last form, sha256 ddd347a48f12cc1684f50e50db50eb3309fb62a17bcd38cc138226dfb893c92f, changed only where the branch's page differs. The changed lines and the new hash are recorded before the first start.
```
NEW
```
**R6, the app.** Main's driver in its last form, sha256 ddd347a48f12cc1684f50e50db50eb3309fb62a17bcd38cc138226dfb893c92f, changed in four places and no other: where the branch's page or its paths differ; for R6c and R6d the act takes the place of the small drag, which main's driver makes first; the line that names the tiles is printed after that act; and the end is read by the rule below. The changed lines and the new hash are recorded before the first start.
```

**R4** — §5, R6, what valid means (BLOCKING)
OLD
```
*Valid* is as on main: the driver's line names a tile that had a `tile-ingest` line before the press and has one again after the act. **Straight after** means that nothing moves the map between the press and the act. On main a small drag had filled the view before the zoom and the large move, so those starts did not show the act filling it.
```
NEW
```
*Valid* at the head is as on main: the driver's line names a tile that had a `tile-ingest` line before the press and has one again after the act. *Valid* on the ground is the state itself, as main's driver has it for its control act: areas queued, none in flight, and the budget line at rest. There the stopped tile can wait in the held queue, and then the line names none although the fault stands. **Straight after** means that nothing moves the map between the press and the act. On main a small drag had filled the view before the zoom and the large move, so those starts did not show the act filling it.
```

**R5** — §5, R6, what a failure is (BLOCKING)
OLD
```
- **A failure at the head, in any start, valid or void:** rest with areas queued and none in flight; the budget line with no `tile-ingest` line whose `overBudget` is true; the complete sentence with cells of the view not drawn; the Cancel button at rest.
```
NEW
```
- **Only `tile-ingest` lines from after the press count here.** The whole file, which is opened first, is over the budget by itself, so lines whose `overBudget` is true can stand before the press in any start.
- **A failure at the head, in any start, valid or void:** the complete sentence with a gap in the drawn data, read by eye in the picture taken at the end, the count of drawn cells beside it. And, where no line after the press has `overBudget` true: rest with areas queued or in flight; the budget line; the Cancel button at rest.
- **A start in which a line after the press has `overBudget` true** is order 9 or 24. It is no pass and, the gap aside, no failure. It does not count towards the prediction and goes to the advisor with its log.
```

**R6** — §5, R6, the ground without a valid start (BLOCKING, with R4)
OLD
```
- **R6a with no valid start in six:** the runs of record on the branch speak for the ground (6 of 10 tries), and the report says so. A valid start on the ground that fills is a stop.
```
NEW
```
- **R6a with no valid start in six:** the runs of record on the branch speak for the ground (6 of 10 tries), and the report says so. A start on the ground whose line names a tile and whose view still fills is a stop.
```

**R7** — §5, R7, what the suites show (NOT BLOCKING)
OLD
```
**R7, the suites beside,** once each at the head, unedited, for pass or fail: `e2e:regression`; `e2e:open-fills-fit-view`, with its measure build; `e2e:filter-panel`, since the Cancel button stands in that section. `e2e:jobs` is not on the branch.
```
NEW
```
**R7, the suites beside,** once each at the head, unedited, for pass or fail: `e2e:regression`; `e2e:open-fills-fit-view`, with its measure build; `e2e:filter-panel`, since the Cancel button stands in that section. None of the three presses that button; the press in the app rests on R6 alone. They read their fixtures from the fixed folder their files name; the files are checked to be there first. `e2e:jobs` is not on the branch.
```

**R8** — §4.2, the row of KC (NOT BLOCKING)
OLD
```
| **KC**, the record cleared by a plan | K3 and F8: two queries for T; F9: some areas were not loaded | K1, K2, K5, F12 and the renamed test stay green |
```
NEW
```
| **KC**, the record cleared by a plan | K3 and F8: two queries for T; F9: some areas were not loaded | K1, K2, K4, K5, F12 and the renamed test stay green |
```

The check, `D:/wt-data/twin6-1226/r/check-pairs.mjs` on `D:/wt-data/twin6-1226/r/pairs.txt`, exit 0:
```
R1 old lines 1, stands 1 time(s), overlap false, new block follows true: PASS
R2 old lines 1, stands 1 time(s), overlap false, new block follows true: PASS
R3 old lines 1, stands 1 time(s), overlap false, new block follows true: PASS
R4 old lines 1, stands 1 time(s), overlap false, new block follows true: PASS
R5 old lines 1, stands 1 time(s), overlap false, new block follows true: PASS
R6 old lines 1, stands 1 time(s), overlap false, new block follows true: PASS
R7 old lines 1, stands 1 time(s), overlap false, new block follows true: PASS
R8 old lines 1, stands 1 time(s), overlap false, new block follows true: PASS
pairs 8, failed 0
```

## To the advisor
1. The sentence under item 64: I say out. If in, the words of R2.
2. On main, a press while the map still moves does not hold either, by 492's own note. If the sentence goes in here, main has the same first case and nothing visible says so.
3. The wide clause of the ADR note, with my words, for the ruling after the build gates.

## Read
- The form; ADV-2026-12-26-32, -28 and -29; ADV-2026-12-24-21 in part.
- Both diffs.
- The code of the branch's session and manager, whole; the tile set, `tileIngest.ts`, `WorkingCanvas.tsx`, `App.tsx` and `residencyStatus.ts` in the parts named; the same files on main by comparison.
- The rig and tests of the failed-tile file; the presses in the session, fit-after-a-move, view-shown and refusal tests.
- The piece's form with its four amendments; the last twin's form, §5 to §8; the architect's draft with its questions.
- The second build report; the run on the release branch; both build gates of 496 by search.
- The last notes of ADR-028 on both sides; the limitation items named; the branch's workflow filters; the heads of the three suites.

## Not read
- The driver: its folder is off limits. What I say of it comes from the second build report and the build gates.
- deck.gl's sources, which are in neither checkout. That a drag does not glide comes from the repository's comment.
- ADV-2026-12-26-10 and -30 in full.
- The architect's gate of this form, as ordered.

## Departures
- Several prints ran past about 200 lines. Where one was cut, I cut it and ran it again; no saved copy was opened.
- My context was compacted once.
- I wrote only small scripts and text files in `D:/wt-data/twin6-1226/r`. No script that gave a FAIL was edited; none gave one.

REPORT PATH: state/consults/gates/2026-12-26-v0-2-twin-6-after-a-cancel-a-move-fills-the-view-form-gate-reviewer.md

No call was refused.

---

**Filed by the custodian as the reviewer gave it, unchanged.**
