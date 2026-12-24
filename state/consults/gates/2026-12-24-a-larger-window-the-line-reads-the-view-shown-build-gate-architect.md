VERDICT: FAIL — the line and the view shown at 16237d748, architect: constitution kept; the seam whole; ways to a false complete sentence 1; words untrue: the sentence 0, the note 1, the limitation 0; item 39 unchanged; rules one, two, three kept; sights clear; blocking findings 1; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: `cut/the-line-reads-the-view-shown @ 16237d748113a09d46638430b85f4e6b774b0293`, against base ec2a4f077c67397b238c3cdde7c926816d806e56.

**In short.** The repair does what it was ordered to do for all six ways in. One hole is left, in the exemption. If the first look's rows are let go while that look is still running, its next batch makes a fresh entry that reads whole. The complete sentence then stands at a larger size with features missing. I found this by reading only and ran nothing. The base has the same false sentence in that order, so this is not a regression, but it falsifies C1 and one clause of the note. The repair is about six product lines and one test. Everything else passes.

## 1. The constitution

- **Principle 7, never block the canvas: kept.**
  - `coverContains` (`canvas/tileGrid.ts`) computes two pairs of ranges and has no loop.
  - `onResize` is unchanged. `viewShown` has no loop over tiles.
  - Outward, `isFillComplete` returns at `shownViewIsPlanned` before its tile loop. Inward, the existing loop runs once, at the crossing.
  - Where the exemption is read, `isTileComplete` walks the look's `lostIds`, fewer than the row limit.
  - No request, plan or camera write is added.
- **Principle 8, no black boxes: kept in design.** The line now shows a state it used to hide. The exception is finding F1.
- **Principle 4: kept.** There is no new action, so no API equivalent is owed.
- **docs/02 module map: kept.** Four product files, all in `frontends/shell/src`. Tile keys stay inside the shell. No protocol, engine or kernel file is touched.
- **ADR-006:** class 1, derived state only.

## 2. The seam, every side

- **Canvas side.** `fitToExtent` (unreported) and the resize decision `none` call `onViewShown`. The decision `within` calls `onViewportWithinLastQuery`. Every reported view calls `onViewportChanged`. I found no camera write that tells neither.
- **App side.** `tellSession` compares the closure's `admitted.dataset` with `admittedDatasetRef.current`, then calls `candidateSessionRef.current?.viewShown`.
- **Can one dataset's box reach another's session? No.**
  - `handleAdmitted` writes `admittedDatasetRef` first and synchronously, so the old canvas is refused from then on.
  - The canvas is keyed on the dataset. The session effect's cleanup sets `candidateSessionRef` to null before the new session is written.
  - A new canvas with no camera tells nothing.
- **Can an older generation's box reach the new one?** The box survives a reissue, on purpose, because the camera has not moved. `reissueUnrestricted` clears `hasPlanned`, so nothing is judged until the new plan writes `plannedBox`.
- **Product caller:** `viewShown` has it, in `App.tsx`. `coverContains` has it, in `shownViewIsPlanned`. The end-to-end proof is A1 to A4, over the real App, canvas and session.

## 3. The three variables

| Variable | Written | Cleared |
|---|---|---|
| `plannedBox` | `handleViewportChange`, after `hasPlanned = true` | never; `hasPlanned` guards every use |
| `shownBox` | `viewShown` | `onViewportChanged` |
| `lookDeliveredAll` | the look's terminal, behind `wasCurrent` | `reissueUnrestricted` |

The exemption's clauses:

| Clause | Symbol | Holds |
|---|---|---|
| ended | set only in the look's `onTerminal` | yes |
| clean | `terminal.kind === "Completed"` | yes |
| of this generation, not stopped | `wasCurrent`; a Cancel nulls `untiledStreamHandle` | yes |
| below the limit | `untiledRowsSeen < UNTILED_FIRST_LOOK_ROW_LIMIT` | yes |
| asked for no area | `bbox === null` | yes |
| no row at all | `untiledRowsSeen === 0`, and no entry held | yes |
| **its rows are whole** | `isTileCompleteInCandidateSet(INITIAL_TILE_KEY)` | **no, see F1** |

Every clause is decided in `shownViewIsPlanned`, as section 2.2 asks.

## 4. Orders of events

- **The six ways in of 2.5:** each reaches `viewShown` and is judged. Sound.
- **The crossings of 2.4:** sound. These are a resize inside the wait, a drag, a reissue, a Cancel, the session's end, a map with no size, and a fit inside `pushTileBatch`.
- **A debounce cancelled without a reissue:** in product code the wait is cancelled only by the filter path, whose reissue follows, and by cleanup. I found no order where a reported view is dropped under a standing complete sentence.
- **A seventh way to the false complete sentence: yes, one.** It is F1. Its cause is not a new way for the view to grow; it is the exemption answering true wrongly.
- **The not-loaded sentence with nothing missing:** beside the limitation's text, one narrow kind. The look's entry was let go and tiles have since brought back every one of its rows. The line is then too cautious. It needs streams to cross, so a line in the source comment is enough (F6).

## 5. Section 2.6 again

Still sound. `resetFitForNewGeneration` clears `lastQueriedRef` whatever its options are. The refill goes to `reissueUnrestricted`, whose look's end plans only the box then shown. An area kept across the refill could name ground this generation never asked for. No code is right, and A3 covers the line there.

## 6. The ADR-028 note, clause by clause

| Clause | Answer | Symbol |
|---|---|---|
| Trigger: reopen condition (2) met, two runs | consistent with Amendment 2; the runs are the reviewer's to read | — |
| the complete sentence also needs every shown cell in the last plan's cover | true, but for F1 | `isFillComplete`, `coverContains` |
| read beside the set Amendment 3 names | true | `lastCoveringTileKeys` |
| not needed where the look asked for no area, ended clean below its limit, **and its rows are whole** | **untrue as built:** the need is also dropped when its rows are not whole | `shownViewIsPlanned` (F1) |
| otherwise the not-loaded sentence, or the failed-load one | true | `currentSettledState`, `emitResidencyStatus` |
| the complete sentence comes back inside the cover with every tile whole | true | `viewShown`, then the loop |
| no request; latch, protection, cover, fit and order unchanged | true | their files are not in the diff |
| the ground is not asked for until the next move or first look | true | `viewportAfterResize` |
| past the edge of the data; over tiles an earlier plan holds | true; `coveringIndexRange` is not clamped to the data | `canvas/tileGrid.ts` |
| during a move and its wait the old sentence stays, unless a resize crosses | true | `onViewportChanged` sends nothing; `viewShown` does |
| class 1, no wire change, no performance claim | true | — |
| Reopen | true, but it would miss this very fault (F2) | — |

**Contradictions:** none with the Decision, the Amendments or the older notes. The note of 2026-12-23 on the fitted view stays true. **A note is still enough:** the rule of Amendment 2(c) is tightened and nothing is taken back.

## 7. The sentence and the limitation

**The sentence, by section 2.7's rows:**

- "Filling has finished": true.
- "for this view": true, and the loosest of the four, as the form says.
- "some areas were not loaded": true, except in the declared second cost.
- "pan or zoom to load them": true, with the same exception.

**The limitation, item 109:**

| Clause | Answer |
|---|---|
| title; the line can say this although every feature is drawn | true |
| the cases of item 39 and a few others ask for nothing until the next move | true |
| the quoted sentence | matches the constant, by eye |
| the app does not check for features on that ground, so it shows past the data's edge | true |
| the second cost: a filter change, then a move before the features came | true. P1's finished tiles stay resident; only tracked tiles are superseded in `onCameraChange` |
| not shown where the look was whole, below 10,000, and still held | true, but for the narrow kind in F6 |
| a small move loads what is missing | true |
| the old size brings the earlier sentence back | true |

The words state the second cost as the code has it. The limitation is silent on F1, which is right only if F1 is repaired.

## 8. The human's words

- Items 39 and 64 are unchanged in bytes: the diff's only change to that file is five added lines at its end. Their effect is unchanged too, since a change of size still asks for nothing new in item 39's exception.
- **Rule one, records beside an operation's button: kept.** No operation, button or count changes.
- **Rule two, scrolling and closed controls: kept.** No control is touched.
- **Rule three, opening a tool never moves the map: kept.** The camera is never written.

## 9. The guard of the first-look piece

The guard is untouched: `canvas/WorkingCanvas.tsx` and `canvas/tileIngest.ts` are not in the diff.

**V18 does not carry what section 2.11 says of it.** Under the first-look M10 alone, V18 was predicted green and went red. It failed at its setup line, "setup: the cut batch raised the over-budget status". M19 fails at the same line. So V18 shows that this order does not end under the complete sentence at HEAD. It does not show that the guard's second half is unneeded.

Section 2.11 may now say only this: by reading, the second half is no longer needed to keep the complete sentence away; no run shows it. Section 5 of the form foresaw resting on reading, so this does not block (F3).

**The strengthened V6:** the claim has its evidence. The old V6 ended with a second resize, which stored the box again and hid M12. It now judges the box stored during the wait, and by the worker's report M12 is red at its last sentence. That is a right strengthening, made after an outcome was seen, so the closing amendment records it.

## 10. Section 8, sight by sight

1. Clear. No request, plan or camera write.
2. Clear.
3. Clear. `tileGrid.test.ts` only gains lines.
4. Clear.
5. Clear.
6. Clear.
7. Clear.
8. Clear. The canvas in A1 to A4 is the real one in a pass-through wrapper.
9. Clear. No speed is claimed.
10. Clear in what I read.

## 11. What the next pieces will meet

- **The covering fix, P-B.** It edits the same functions: `isFillComplete`, `emitResidencyStatus`, the look's terminal, `reissueUnrestricted` and the end of `handleViewportChange`.
  - Its S1 replaces the complete sentence, so it must stand behind `shownViewIsPlanned` too. That is simple if it keeps `isFillComplete` as the one gate.
  - Its statement asks for no area, so its author should say whether "answered, nothing lost" widens the exemption.
  - Its ADR-028 note and limitation follow this one and take the next number.
- **Several features under the pointer:** shares only the `WorkingCanvas` element in `App.tsx`. Not harder.
- **The answer to a click in the status bar:** no shared function found. Not harder.
- **Choice 2 of row 34, a tile's trim judged by place:** slightly harder. "Outside the view" must be judged again when the view grows. `shownBox` and `viewShown` now give it the place to do that.

## 12. Posture

Posture (a): changes nothing
Posture (b): changes nothing
Posture (c): changes nothing

By the nine-file list: no file of the kernel, the engine, the protocol or `capabilities/` is touched, and the same commands are called with the same arguments.

## Findings

### F1. Correctness. BLOCKS. The exemption reads a look as whole after its earlier rows were let go

**Mechanism.**
- `evictTile` deletes the look's entry, and its partial mark with it.
- The look's next batch reaches `addBatch`. That calls `markTileResidentEmpty`, which creates a new entry with `partial: false` and no lost ids.
- `untiledRowsSeen` still counts every row. A clean end below the limit sets `lookDeliveredAll`.
- `isTileComplete` then answers true for an entry that holds only the later rows.

**Route 1: no timing needed.**
1. A file is open and the last planned view did not meet the previous first look's extent, for example after panning away from it. `INITIAL_TILE_KEY` is then not protected. `clearAllTiles` and `resetFitForNewGeneration` do not reset `currentViewportTileKeysRef`.
2. The user applies a filter that fewer than 10,000 features pass, holding together more than 2,000,000 vertices. That is over 200 a feature on average, which detailed boundaries can reach.
3. The look's own batch passes the ceiling. `ingestTileBatch` offers `planTileEviction` every resident entry, **the look's own included**, as the last resort. The entry goes, the batch then fits, `trimmed` is false and no over-budget flag is raised.
4. The look ends clean. The fitted view is planned, fills and honestly reads complete.
5. The user enlarges the window. The view passes the cover, the exemption answers true, and the complete sentence stands with the let-go rows missing.

**Route 2: a move before the first batch.** The plan runs while `firstLookRunningExtent` is null, so the look is unprotected. A tile's batch over the ceiling then evicts it, and later look batches recreate it.

**Route 3: the cascade.** A plan supersedes a streaming tile that owns a row the look also delivered. `clearTile` cascades to the unprotected look between two of its batches. This one needs streams to cross inside the 120 ms wait.

**Why it blocks.**
- Ordinary use reaches route 1.
- Section 2.2 says this clause is "false after a trim, a lost row or an eviction". That is not so for an eviction during the look.
- C1 is falsified, because C3's condition is not met.
- One clause of the note is untrue.

**Why no test saw it.** The two new test files lower the row limit to 2, so a look below the limit there can hold only one row. V8 lets the entry go after the look has ended.

**Proposed repair,** all in `candidateArmSession.ts`:

```ts
// beside lookDeliveredAll
/** Rows of the running first look were let go: its next batch starts a fresh entry that would read whole. */
let lookRowsLetGo = false;

// ingestAndMaybeEstablishFrame, before pushTileBatch
if (tileKey === INITIAL_TILE_KEY && untiledRowsSeen > 0 && !canvas.isTileResidentInCandidateSet(INITIAL_TILE_KEY)) lookRowsLetGo = true;
// directly after pushTileBatch
if (outcome.evictedTileKeys.includes(INITIAL_TILE_KEY)) lookRowsLetGo = true;

// the look's terminal: add to the existing expression
... && untiledRowsSeen < UNTILED_FIRST_LOOK_ROW_LIMIT && !lookRowsLetGo;

// reissueUnrestricted, beside lookDeliveredAll = false
lookRowsLetGo = false;
```

- Both checks are needed. The second catches the look evicting itself, where the entry is resident before and after the push. The first catches the cascade.
- `markTilePartial` is not the tool: that mark is read as the render budget.

**Its test,** a new V20 with two cases: (a) `clearTile` of the look's key between two look batches; (b) a look batch over a lowered ceiling with the key unprotected. Each ends in the not-loaded sentence after enlarging. The row limit must be raised for this test, through a getter as `MAX_RESIDENT_VERTICES` has. Add two mutations, one per check.

**Size.** Product goes from 53 to about 59 of 72. The tests, now 981 of 990, will pass their ceiling. That is class 8, still well under the stop at 1150. The change needs the reviewer's narrow read.

### F2. Documentation, the advisor's words. Does not block

The note's **Reopen** sentence speaks of a look that "delivered every row that passes". In F1 the look did deliver every row, and they were then let go. The condition as written would therefore not reopen on this fault, nor on V8's. Words are below.

### F3. Evidence. Does not block

V18 does not give the evidence that section 2.11 names. The closing amendment says so by reference. A later piece that removes the guard's second half needs its own run.

### F4. Documentation, must be fixed before the merge

`shownViewIsPlanned` was inserted between the long doc comment of `isFillComplete` and that function. The comment now stands over the wrong function, and two other comments point readers to "`isFillComplete`'s own doc comment". Move `shownViewIsPlanned`, with its doc line, to stand before that long comment. It is a move of code with no change of behaviour, and the narrow read of F1 can take it.

### F5. Documentation, must be fixed before the merge

Comments cite the wrong section of the form. Section 2.1 is `coverContains`. The corrections:

- `candidateArmSession.ts`: every "view-shown form, section 2.1" becomes "section 2.2".
- `App.tsx`: the comment above `tellSession` becomes "section 2.3".
- `residencyStatus.ts`: "section 2.3" becomes "section 2.7".

### F6. Documentation, must be fixed before the merge

The source comment of item 109 should name the narrow kind of section 4 above. Words are below.

### F7. Documentation, for the closing amendment

- The session test file is 633 lines against 620. That is class 8, and the section 7 line is not edited.
- The strengthening of V6 is recorded.
- By the worker's own account, one sentence of commit de8db9d's message is inexact. It cannot be amended, so it is only named.

## Corrected words

F2, the note's last sentence. This is the advisor's wording, not the human's:

```
**Reopen.** The complete sentence at rest over a view that needs a cell outside the last plan's cover, when the rows of that generation's first look are not all held, or that look asked for an area, was stopped, failed or reached its row limit, reopens this as a defect.
```

Clause check, with F1 repaired:

- "not all held": `isTileComplete` and `lookRowsLetGo`.
- "asked for an area": `bbox === null`.
- "was stopped": `wasCurrent`.
- "failed": `terminal.kind`.
- "reached its row limit": `untiledRowsSeen`.

F6, one sentence added to the source comment of item 109, after "asks for nothing.":

```
A third: where the first load's features were let go to make room, or with a tile that was stopped, and tiles have since brought every one of them back, the sentence can still show.
```

Clause check: the exemption reads the look's own entry and `lookRowsLetGo`, not whether some tile now holds the row.

**The note's exemption clause needs no new words once F1 is repaired.** If the advisor declares F1 as a limit instead, that clause and item 109 both need new words, and they would be stating a false complete sentence. I advise against that.

## To the advisor, in one place

1. F1: repair in this piece (my advice) or declare as a limit. With it, the class 8 line for the tests.
2. F2: the Reopen sentence of the note.
3. F3: section 2.11 rests on reading. The guard's second half stays.
4. F6: one sentence in the source comment of item 109.

## Files read

**In `D:/wt-data/lwin-bgate-1224/a`:** diff.txt whole; worker-report.md whole; numstat.txt and log.txt.

**In `D:/wt/read-main-66804f24`:**
- Whole: the form; rulings ADV-2026-12-23-25, -33, -38 and ADV-2026-12-24-01; the architect's form gate; the joined list; the human's message of 2026-12-17; `canvas/tileIngest.ts`; `canvas/viewportBbox.ts`.
- In part: `App.tsx`; `candidateArmSession.ts`, most of it; `canvas/tileResidentSet.ts`, nearly whole; `canvas/tileGrid.ts`; `canvas/WorkingCanvas.tsx`; KNOWN-LIMITATIONS items 39, 64 and 108; the covering form, sections 2.5 and 2.6.
- ADR-028: from Amendment 1 to the end, and by search above that.
- By search only: docs/01, docs/02, `governance/AUTONOMY.md`, the two other pointer forms, the consults on row 34.

**In `D:/wt/lwin-build-1224`,** files the diff does not touch, and one new file:
- `canvas/WorkingCanvas.tsx`, `canvas/tileResidentSet.ts`, `canvas/tileGridConstants.ts` and `streaming/tileViewportStreamManager.ts`, in part.
- `canvas/tileIngest.ts` and two canvas test files, by search.
- `engine/src/stream.rs`, by search.
- The new session test file, in part.

**Folders listed:** in the main checkout, `state/consults` with its `gates`, `state/directives`, `frontends/shell/src/canvas` and `docs`.

## Not read

- The logs in `D:/wt-data/lwin-build-1224`; the reviewer's form gate; docs/09, ADR-010, ADR-019 and ADR-020.
- The three run reports and the architect's paper: only a word search ran over them.
- Posture (a) and (b) rest on the file list, not on those documents.
- No hash was computed. The match of the note and the limitation to the advisor's fences is by eye.
- Every red or green result named here is the worker's report, not mine.

## Departures from this brief

- Several reads and one search printed more than about 200 lines.
- One read named a docs/02 file that does not exist. I found the right name and searched that.

REPORT PATH: state/consults/gates/2026-12-24-a-larger-window-the-line-reads-the-view-shown-build-gate-architect.md

No call was refused.

---

*Filed by the custodian, whole, as it arrived (20782 bytes, sha256 b780d357da781d33ccc585118fe751102a42211d8f57945890cd6ce9a018d1ce).*
