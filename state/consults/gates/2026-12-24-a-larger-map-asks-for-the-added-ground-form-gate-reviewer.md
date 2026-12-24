VERDICT: PASS WITH NOTES — a larger map asks, form gate, reviewer: blocking 3 (six pairs, R1 to R6); corrections 13; facts right 8 of 8; orders right 17 of 19, an order missed 3; mutations right 14 of 14; clauses of item 39 true 7 of 9, of item 110 5 of 7; the three rules kept yes; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: form-draft-1.md (sha256 dfc08ee4802d561f5c1243f85f7e7ad81d65285e8bedc6054a4b99ea6a977ddd) against main at 03a8f45d (03a8f45da337309c61ef694eb8328deab4a2867f).

REPORT PATH: state/consults/gates/2026-12-24-a-larger-map-asks-for-the-added-ground-form-gate-reviewer.md

**Every test, mutation and app outcome below is a PREDICTION from reading.** I ran no test and no app. I ran three kinds of script of my own: grid arithmetic, a model of the session's flags, and the pair check. PASS WITH NOTES means: commit with the pairs, no redesign. The code of §2.1 is right as written.

## What blocks (Evidence; no Correctness finding)

**B-1. The constant 400 is too small (§3, §4.3). R1.**
- By the grid's own arithmetic, V8's view at 800 by 600 needs 450 tiles, because its frame comes from row 1 alone.
- V8's new ending drains that plan. `drain`'s set-up line then fails: V8 is red on correct code.
- V15 under L7 plans 432 tiles at 900 by 675, so it would go red by the set-up line, which §4.4 does not allow.
- 480 covers both and stays under 515. `drain` allows 400 rounds of up to three tiles, which is enough.

**B-2. Repair A's own new test is missing from §4.3 (§4.3, §9). R2.**
- Repair A merges first and adds a test it calls L7 to `candidateArmSession.viewShown.test.tsx`. That test ends on the not-loaded sentence after a growth past the plan.
- With this piece the map asks there, so the test turns red. The form names it nowhere, and makes any unlisted red test a stop.
- Repair A's tests are L1 to L7 and this form's mutations are L1 to L14. Say which is meant.

**B-3. B1 and H2 cannot show the Colour-by case, and could pass falsely (§5). R3 to R6.**
- `100k-happy-path.parquet` has no text column. The tester report of 2026-12-24 says `id` is its only attribute column, and `admitsMatchKeyType` admits text types only.
- The Colour-by effect in `App.tsx` reloads only while attributes are not held (`attributesNotHeld !== dataset` returns). Without that state B1 would be a plain open and enlarge, and would read as predicted.
- `colour-refill-300k.parquet` with its column `zone` is the file `e2e/colour-refill.mjs` uses for this. It was not in the fixtures folder I listed, so it must be made by the command in that suite's header. A build is needed for that.
- The hash named as R6's driver (c0d53f32…) is the earlier base run's driver. R6's is e7acd48357f93ac973c88624882409b7a269e8765b47b60e6b049504b0d735db, by the report and by the file, and it already has the step back and the second enlargement that H1 needs.

## 1. Section 0, eight facts

| Fact | Answer |
|---|---|
| 1 | true: `fitToExtent`, `resetFitForNewGeneration`, `onResize`, `tellSession` |
| 2 | true today |
| 3 | true |
| 4 | true: `reissueUnrestricted`, `relinquishFill` |
| 5 | true; it also needs a tile frame and a canvas with a size |
| 6 | true: `onCameraChange`, `isTileWhole`. A tile that ended empty also counts as held |
| 7 | true, with one exception inside a request's round trip (topic 3) |
| 8 | true; `onViewportWithinLastQuery` does write it |

Missing, and the runs rest on it: a Colour by loads features again only while attributes are not held (B-3).

## 2. The code, by a model

The model holds `stopped`/`ended`, `pending`, `hasPlanned`, the planned and shown reach, `latestUnionedExtent`, the canvas's size, the wait, the plan, the look's end, Cancel and a reissue. Of 64 input combinations 9 ask: a waiting change with a box (8), or planned once, not covered, extent and box (1). That is the form's condition.

| # | Asked (model) | Line before, then after | As the form says |
|---|---|---|---|
| 1 | look's end plans the new size | silent, silent | yes |
| 2 | the same | silent, silent | in part: R9 |
| 3 | one plan | silent, complete at the end | yes |
| 4 | one plan | complete, silent at the first step, complete | yes |
| 5 | nothing | complete, complete | yes |
| 6 | nothing | complete, complete | yes |
| 7 | plan of the smaller view, 0 new tiles | complete, silent, complete | yes |
| 8 | one plan per pause, one at the end | complete, silent, complete | yes |
| 9 | nothing | stopped, stopped | yes |
| 10 | the waiting plan | stopped, then withdrawn | yes |
| 11 | wait dropped; look's end plans | silent, complete at the end | yes |
| 12 | one plan, newest box | as the form | yes |
| 13 | nothing | the failure, the failure | yes |
| 14 | nothing: refused when ended, cancelled when stopped | ended state | yes |
| 15 | one plan | failed tile: silent, complete. Over budget: stands | yes |
| 16 | nothing | not loaded, not loaded | yes |
| 17 | one plan | not loaded, then the result | yes |
| 18 | nothing | complete, not loaded | yes |
| 19 | 515 of the new tiles | not loaded | the cut half yes; the zero half in part: R11 |

**Orders missed**
1. **A first look that failed after a plan had run, then a larger map.** `hasPlanned` is true, so one plan is asked. The line goes from complete (by repair A) to silent, then the plan's result. Harmless and right, but absent. R10.
2. **After order 18, a shrink that still reaches past the cover.** It asks one plan. C3 and item 39 say a shrink asks for nothing. R7, and topic 8.
3. **The round trip around an Apply** (topic 3). R12.

**Looked at and in order**
- Growth and the look's end in one turn, both ways round.
- Cancel inside the wait, then a further growth: one plan, of the last box.
- A detached canvas: no box, nothing asked.
- A plan refused as ended or stopped: no request and no status. A refusal for want of a frame cannot occur once a plan has run in the load.
- A lost watch: `endCandidateSession` leaves the wait and the manager refuses it, as order 14 says.

**A size of zero when the look ends:** nothing is planned, the line stays silent, and giving the map a size again asks for nothing until a pan or zoom. The layout keeps a map of 480 by 320 in windows of 1024 by 640 or more, so I class this for the source comment. No complete sentence stands.

## 3. The map that moves

True of the code. After a refused filter whose reload finds nothing, `hasAutoFitRef` is false and `latestUnionedExtent` is null, so the first tile batch with an extent would fit the map. The condition closes every case ordinary use can reach.

One remainder: a pan's plan delivers a tile batch before an Apply's answer returns. The canvas is then reset a second time, so the extent is set while the fit is armed again, and a plan of this route could move the map. This needs timing inside one request round trip, so by `governance/AUTONOMY.md` §31 it does not block and is recorded in the source comment. R12.

The branch `pendingViewportChange ||` adds no way to move the map: it replaces a pan's box, whose plan was coming anyway.

## 4. The human's three rules of 2026-12-17

| Rule (paraphrase) | Answer | Why |
|---|---|---|
| An operation names its records beside its button | kept | no button and no operation on records |
| Scrolling changes no closed control | kept | no control and no scroll handler is touched |
| Opening a tool never moves the map | kept | no centre or zoom is written; the one exception is the round trip of topic 3 |

## 5. Tests and mutations

All nine G tests and A5 can be written on the two rigs and reach their assertions. Every mutation turns its named tests red, by the assertion once R1 is in.

| Mutation | Red in |
|---|---|
| L1 | G1, V3, V4, V10, V13 |
| L2 | G1 |
| L3 | G1, V1 |
| L4 | G3, G4 |
| L5 | G2 |
| L6, L12 | G8 |
| L7 | V6, V15 (by the assertion only with R1) |
| L8 | G9 |
| L9 | G7 (i) |
| L10 | G5 |
| L11 | G6 |
| L13 | A1, A2, A3, A5 |
| L14 | A4 |

- **G7 (ii)** is turned red by no mutation. It is a guard; its recorded lines should say so.
- **V6 loses M12.** The last plan's box is then the box shown, so M12 changes nothing visible. V6's recorded lines should say that M12 no longer shows there. I make no pair for this (see departures).
- **A5:** after the first enlargement the map must go back to the small size before the Clear, or the second half does not grow past the cover.
- **M3, M15 and M18** lie in the rewritten `viewShown`. Observe them again at the head.
- **Unchanged list:** V2, V5, V9, V11, V12, V14, V17 and the other suites stay green by reading. `App.viewShown.test.tsx` is the only App suite whose mocked canvas gives a shown box, so the others cannot ask. RB18's no-query assertion stands.
- **Claims of the merged piece:** none weakened. V7, V8, V16, V19 and V20 still prove that the exemption is refused, now because the map asks.
- **Renamed titles:** `verify-test-claims` binds snake_case names and `it('…')` strings only, so the merged form's old titles need no pin.
- **The custodian's replacement for §4.4's first line is right.**

## 6. Runs

- **H1:** decidable; its figures match the reports of 2026-12-23 and 2026-12-24.
- **H3:** the three suites exist.
  - `layout.mjs` changes sizes before RESIZEQ on `filter-zoned.parquet`, which has 2,000 rows. The first look holds every row, so nothing extra is asked and RESIZEQ keeps its new cells.
  - FILL follows a real move.
  - `export-view.mjs` uses the same small file.
  - `open-fills-fit-view.mjs` does not resize.
- **Stops:** reachable.
- **The user's case:** H1 shows it. H2 does with R3 to R6.

## 7. Comments, load, size, order

- **§2.2:** the named comments are found. One more is touched: the fit after a move, which leaves the fitted view unplanned "until the next move". R13.
- **§2.7:** agrees with the manager (3 in flight, 512 queued, one retry).
- **§7:** plausible, added plus removed. Repair A's L7 adds a few test lines inside the ceiling.
- **§9:** the order is right.
  - Read again after repair A: `viewShown`, `isFillComplete`, `emitResidencyStatus`, the look's `onTerminal`, `handleViewportChange`, repair A's L7 and its rows 13 and 14.
  - Read again beside covering's session commit: `handleViewportChange`, `relinquishFill`, `reissueUnrestricted` and its `onBeforeTileIssue`.
  - Several features: nothing in the session.

## 8. The clause table

Neither text is the human's wording. Both are drafts.

**Item 39**

| Clause (paraphrase) | Answer | By |
|---|---|---|
| Retired by the earlier piece | true | the record |
| A map that grows asks for the part outside, with no pan or zoom | true | `viewShown`, `reportViewport`; a very large growth in part, see item 110 |
| The same after an open, a filter, a Colour by, a fit | true | orders 3, 4 |
| While the first load runs, it asks when that load ends | says more than the code | true if the map was not moved in that load (order 2) |
| A map that shrinks asks for nothing | says more than the code | after order 18 a shrink still past the cover asks |
| Where every feature is held it can ask for nothing | true | order 5 |
| After Cancel, a failed first load and item 110's cases it can ask for nothing | true, through "can" | orders 9, 13, 13a, 16, 18 |
| Zoom to layer | true, unchanged words | `fitToBounds` |
| The number is kept | true | the record |

Proposed words for the two:

```
While the first load after one of these still runs and the map has not been moved, the map asks when that load ends, for the size it then has. When the map shrinks inside the area it last asked for, it asks for nothing.
```

**Item 110**

| Clause (paraphrase) | Answer | By |
|---|---|---|
| Title | true | orders 16, 18, 19 |
| A larger map asks by itself | true | `viewShown` |
| It can fail after a refused filter that finds nothing | true | order 16 |
| It can fail where held rows were let go | true | order 18 |
| These are two cases | untrue | the cut plan of order 19 is a third |
| The line's sentence; the app does not check the ground | true | `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT` |
| A small pan or zoom loads what is missing | says more than the code | it asks; past 515 tiles again a part, and where room is short it may not be kept |

Proposed body:

```
A larger map asks for the added ground by itself (item 39). In three cases it does not ask, or asks for only part of it: after a filter was refused, when the load that brings the map back finds no feature in the area it asks for; when the first load held every feature that passes the filter and the map later let some of them go to make room, until the size changes again; and when the added ground needs more areas than the app asks for at once. The line then says "Filling has finished for this view — some areas were not loaded; pan or zoom to load them." The app does not check whether features lie on that ground. A pan or zoom asks for what is missing.
```

**Agreement**
- With the third case named, items 39 and 110 agree.
- Item 31: no conflict.
- Item 107: stays true. Its pan or zoom asks for the area again, and a larger map past the cover now does so too.
- A user can follow both items.

## 9. The ADR-028 note and V6

The two sentences the form quotes from earlier notes stand in ADR-028 as quoted.

| Clause of the note | Answer |
|---|---|
| Trigger: the human approved item 39's words | cannot be said until that approval is filed |
| What changes | incomplete: it also needs a plan already run in this load and not stopped since, or a change already waiting |
| What does not change | true |
| What is left | untrue in part: a first look that failed after a plan does ask; two cases are missing |
| Consequences: class 1, no wire change, no performance claim | true |
| Consequences: Amendment 3's consequence 5 | cannot say, not opened |
| Reopen | holds |

Proposed words for the two:

```
**What changes.** When a change of size makes the view shown need a cell outside the cover of the last plan of this load, and a batch with an extent has come in it, that view goes into the session's ordinary wait and is planned when the wait ends; where a change already waits, the newest view takes its place. **What is left.** A change of size alone asks for nothing after a Cancel at rest, after a first look that failed with no plan run, and after one that asked for an area and found nothing. Where held rows are let go later, nothing is asked until the next change of size, pan or zoom. A plan past the limit on new tiles is cut, as after a pan.
```

**V6:** true by reading; it is this case. No new row is needed.

## 10. The six points

1. **Item 110:** keep it, with the third case, because item 39 points at it.
2. **After Cancel nothing is asked:** yes, because the user stopped the filling and the sentence is true.
3. **The ADR-028 note:** fence it, with the words of topic 9, because two of its clauses are not exact.
4. **Order:** yes, repair A first, because it changes the same functions and one of its tests must change here.
5. **V6:** yes, words only, because the row is already this case.
6. **The other forms:** covering, yes: its Amendment 2 handles any plan that asks for a tile. Repair A, no: the author says its cases have no plan, but its rows 13 and 14 do, and there this piece asks. That is harmless; R2 and R10 carry it.

## 11. Posture

- **(a) docs/09:** changes nothing.
- **(b) How the data plane admits a consumer (ADR-019, ADR-020):** changes nothing.
- **(c) What the page may call, `capabilities/`:** changes nothing.

## The pairs

**R1** — §3, the constant. BLOCKING.

OLD
```
The rigs of `residency/candidateArmSession.viewShown.test.tsx` and `App.viewShown.test.tsx`, unchanged but for one constant: `MOST_TILES_IN_A_PLAN` goes from 160 to 400 in the session file, because the larger view of 800 by 600 is now itself planned (about 320 tiles, by reading). It stays under 515, so no plan is cut. `enlarge` puts row 99 in the added ground. App runs: `100k-happy-path.parquet`, the sha256 of `FIXTURE_SHA256` in `frontends/shell/e2e/open-fills-fit-view.mjs`.
```
NEW
```
The rigs of `residency/candidateArmSession.viewShown.test.tsx` and `App.viewShown.test.tsx`, unchanged but for one constant: `MOST_TILES_IN_A_PLAN` goes from 160 to 480 in the session file, with the words of its message, because the larger views are now themselves planned: about 320 tiles at 800 by 600 in most tests, 450 in V8, and 432 at 900 by 675 in V15 under L7, by reading. It stays under 515, so no plan is cut. `enlarge` puts row 99 in the added ground. App runs: `100k-happy-path.parquet`, the sha256 of `FIXTURE_SHA256` in `frontends/shell/e2e/open-fills-fit-view.mjs`.
```

**R2** — §4.3, a row after A4. BLOCKING.

OLD
```
| A4 | the same through the other call | L14 |
```
NEW
```
| A4 | the same through the other call | L14 |
| Repair A's new test L7 (its mutation M8), in the same session file once repair A is on main; its name and text are read again at the main-in | complete, silent after the growth, then ends filled; it no longer ends on the not-loaded sentence | its recorded M8 |
```

**R3** — §5, the driver. BLOCKING.

OLD
```
The driver is the one of R6 of the merged piece (`drive.mjs`, sha256 c0d53f3257f4e6b3eef9bdd576ca5a7cb638fc497170c927008d6b72f3e11482), windows 900x700 and 1500x950. The figures come from the tester reports of 2026-12-23. The tester adds one Colour by step for B1 and H2 and records the new hash.
```
NEW
```
The driver is the one of R6 of the merged piece (sha256 e7acd48357f93ac973c88624882409b7a269e8765b47b60e6b049504b0d735db, with the step back and the second enlargement), windows 900x700 and 1500x950. The figures come from the tester reports of 2026-12-23. B1 and H2 use `colour-refill-300k.parquet` and its column `zone`, as `e2e/colour-refill.mjs` does: `100k-happy-path.parquet` has no text column, and a Colour by loads the features again only while the status bar says that attributes were not held. The tester writes that step, and records the new driver's hash and the file's.
```

**R4** — §5, B1. BLOCKING.

OLD
```
- **B1, before code, on the base, one try:** open, Colour by a new text column, no pan, enlarge. Predicted: 0 area requests, not loaded. This case was never run in the app. If it asks by itself, stop: a fact of §0 is false.
```
NEW
```
- **B1, before code, on the base, one try:** open the 300k file at 900x700, zoom out by the wheel until the attributes-not-held sentence stands, settle, Colour by `zone`, settle, enlarge, with no input on the map after the Colour by. Void, and no result, if the Colour by sends no new first look. Predicted for the enlargement: 0 area requests, not loaded. This case was never run in the app. If it asks by itself, stop: a fact of §0 is false.
```

**R5** — §5, H2. BLOCKING.

OLD
```
- **H2, at the head, one try:** B1's steps. Predicted: the larger map as in H1.
```
NEW
```
- **H2, at the head, one try:** B1's steps. Predicted: more than 0 area requests with no input, the sentence of the larger view at the end and not the not-loaded one, centre and zoom unchanged. No count is predicted for this file.
```

**R6** — §5, invalidators. BLOCKING.

OLD
```
**What cannot invalidate:** any duration. **Invalidators:** another fixture hash; a pointer or wheel event before the enlargement; a canvas size other than the recorded ones (408x612 and 888x862).
```
NEW
```
**What cannot invalidate:** any duration. **Invalidators:** another fixture hash; in H1, a pointer or wheel event before the enlargement; in B1 and H2, one between the Colour by and the enlargement; a canvas size other than the recorded ones (408x612 and 888x862).
```

**R7** — §1, C3. NOT BLOCKING.

OLD
```
- **C3.** A map that shrinks, or grows inside the cover, asks for nothing. *False if* a plan runs.
```
NEW
```
- **C3.** A map at rest that shrinks or grows to a size inside the last plan's cover asks for nothing. *False if* a plan runs. (A size that changes inside the wait is order 7.)
```

**R8** — §2.1, the clause on `hasPlanned`. NOT BLOCKING.

OLD
```
- **`hasPlanned`:** while the first look runs nothing is asked; fact 5 then plans the size of that moment.
```
NEW
```
- **`hasPlanned`:** until a plan has run in this load nothing is asked; fact 5 then plans the size at the look's end. Where a pan was planned while the look still runs, a larger map asks at once, as a pan does.
```

**R9** — §2.3, order 2. NOT BLOCKING.

OLD
```
| 2 | after the fit, while the look still runs | the same | silent; true |
```
NEW
```
| 2 | after the fit, while the look still runs | the same; one plan after the wait where a pan of this load was already planned | silent; true |
```

**R10** — §2.3, order 13. NOT BLOCKING.

OLD
```
| 13 | after a first look that failed or was refused, with no plan | nothing | the sentence of that failure; not this piece's |
```
NEW
```
| 13 | after a first look that failed or was refused, with no plan | nothing | the sentence of that failure; not this piece's |
| 13a | after a first look that failed when a plan had already run (repair A) | one plan after the wait | complete inside the plan, by repair A; then silent; then the plan's result; true |
```

**R11** — §2.3, order 19. NOT BLOCKING.

OLD
```
| 19 | past 515 new tiles, or from a size of zero | the plan is cut as today and not asked again; from zero it is order 4 | not loaded when cut; true |
```
NEW
```
| 19 | past 515 new tiles, or from a size of zero | the plan is cut as today and not asked again; from zero it is order 4, but where the map had no size when the look ended nothing was planned and nothing is asked | not loaded when cut; true |
```

**R12** — §2.4. NOT BLOCKING.

OLD
```
Orders 9, 13, 16 and 18. One rare order more, by reading: after a Colour by, before its first batch, a pan, a shrink inside the wait and then a growth back. The last growth is not asked for and the line does not say complete.
```
NEW
```
Orders 9, 13, 16 and 18, the part of order 19 past 515 tiles, and a map that had no size when the look ended (the line is then silent; the layout keeps a map of 480 by 320 in every window of 1024 by 640 or more). One case inside a request's round trip, for the comment too: a tile's batch of a pan that comes before an Apply's answer leaves an extent, the canvas is then reset once more, and a plan of this route could fit the map. One rare order more, by reading: after a Colour by, before its first batch, a pan, a shrink inside the wait and then a growth back. The last growth is not asked for and the line does not say complete.
```

**R13** — §2.2, the session's comments. NOT BLOCKING.

OLD
```
- Session: the header paragraph "A third moment" gains a fourth; the doc of `pendingViewportChange` ("A second place sets it") gains a third place; the interface doc of `viewShown`.
```
NEW
```
- Session: the header paragraph "A third moment" gains a fourth; the doc of `pendingViewportChange` ("A second place sets it") gains a third place; the interface doc of `viewShown`; and the comment in the fit after a move that leaves the fitted view unplanned "until the next move".
```

**The check of the pairs** (D:/wt-data/ag-1224/r/w/pairs3.mjs). Each pair's OLD stands once, no line is shared and each pair changes its line: R1 line 155, R2 197, R3 224, R4 226, R5 228, R6 231, R7 50, R8 78, R9 102, R10 113, R11 119, R12 125, R13 91, all ok. Its last line: "pairs 13, not ok 0; the form with all made: 27131 bytes".

## To the advisor, in one place

1. Item 39: the two sentences of topic 8 (the first load still running; the shrink).
2. Item 110: its third case, and asks for in place of loads.
3. The ADR-028 note: the words of topic 9.
4. B1 and H2 need the 300k file, which means one build step before the base run.
5. After a refused filter that found nothing, the pan that loads the ground can itself make the map fit to the data. This is today's behaviour, not this piece's. I propose naming it in item 110's source comment.

## Files read

- The form, words-and-points.md and repair A's form.
- `candidateArmSession.ts`; `WorkingCanvas.tsx`, `tileViewportStreamManager.ts`, `App.tsx` and `residencyStatus.ts` in the parts named; `tileIngest.ts`, `tileResidentSet.ts`, `layoutState.ts`, `style.ts` and `StylePanel.tsx` in part.
- Both viewShown test files; `App.selection.test.tsx` in part.
- `layout.mjs`, `export-view.mjs`, `open-fills-fit-view.mjs` and `colour-refill.mjs` in part; `manual_walkthrough_fixtures.rs` in part.
- The covering form's Amendment 2; the merged view-shown form, §4 and R6; the tester reports of 2026-12-23 and 2026-12-24 in part.
- ADR-028's two notes; KNOWN-LIMITATIONS items 31, 39, 107 and 110; the walkthrough's Part V; the directives named in the form.

## Not read

- `ViewportStreamManager`, the several-features form and ADR-028's Amendment 3 consequence 5.
- The texts of docs/09, ADR-019, ADR-020 and `capabilities/`. The posture lines rest on the diff the form describes: the same requests, no new command.
- The architect's gate, as told.

## Departures

- **One script stopped before its check.** `pairs.mjs` ended with "Error: line 190: not once: | V6 | the last plan covers the larger view; complete | L7 |". I had given it a wrong line number. I left it unedited and dropped that pair; its content is the V6 point of topic 5. `pairs2.mjs` runs the same check on the other thirteen. `pairs3.mjs` differs from it by one phrase of R12's NEW block and its output file name.
- **The model** is my reading written down, not the code.

No call was refused.

---

*Filed by the custodian as it arrived, (25544 bytes, sha256 f90c956f40a9ee8bf282e2b64f4781f5b5aa4706c392602e20161929d7e94e10). The custodian's script finds each of the thirteen pairs once in the draft. The draft and its words are not committed as a form; they wait for the human's answer on item 39.*
