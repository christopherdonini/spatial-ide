VERDICT: PASS WITH NOTES — row 34 choice 1 at a7fdebe7b; constitution kept; ADR-028 kept, a note not needed; the seam holds; sights clear; §2 holds; a sentence newly untrue by reading none beyond the form's own (ii), (iii) and (iv); the two words of §9 said; posture (a) changes nothing (b) changes nothing (c) changes nothing; ADRs hold; new ADR none — cut/the-first-look-judges-place @ a7fdebe7bbf67813456c35dfa24d33c9ce927970

Nothing blocks. Correctness: no finding. Evidence: no finding. Architecture: no finding. Documentation: two findings, D1 and D2, both to be fixed before the merge, with no re-gate.

Everything here is by reading. I ran no test, no git command and no hash. Where I rest on a run, I name whose it is. Text I byte-copied is marked "quoted"; the rest is paraphrase. "HEAD" is a7fdebe7b, "the base" is 91cdaa202.

## 1. The constitution

- **docs/01 principle 7: kept.**
  - `ingestTileBatch` (tileIngest.ts) adds one synchronous pass over the cut rows. It runs only for the look's key, and only when a trim cut a row. It stops at the first cut row that meets the view.
  - Nothing is added per frame. `reportViewport` (WorkingCanvas.tsx) gains one assignment per reported view.
  - On a reissue the tile queue is no longer held back by the look's flag (`setOverBudget`, `drainQueueIfRoom` in tileViewportStreamManager.ts), so more tile queries can run beside the look. The form says so in §5 and §2.9 and calls it a reading. No performance claim is made.
- **docs/01 principle 8: kept.** A false sentence goes away. Where the view is unknown the code keeps the old, louder answer. The moments of silence that remain are named in the form, with one more way to reach the first of them missing (D2).
- **docs/02: kept.** Six files, all in frontends/shell/src. The client compares boxes it already holds. There is no control-plane, data-plane or MCP surface.
- **ADR-006: class 1, derived display state.** Nothing is undoable, and nothing claims to be.
- **ADR-010 rule 5: kept.** A cut that meets the view as it stands at ingest is told at once, and so is every cut while the view is unknown (`ingestAndMaybeEstablishFrame`, candidateArmSession.ts). A cut the view moves onto later is told by that view's plan, by a later cut, or at the look's end.
- **ADR-010 rule 6: kept.** No new constant or ceiling.
- **ADR-010 rule 1, read beside them: kept.** Both boxes are in the dataset's own CRS: `shownViewport` on one side, the decoded `parts` through `extentOfBatch` on the other.

## 2. ADR-028

**Kept, and "no note" (ADV-2026-12-22-30 item 2, point 8) is still right as built.** Clause by clause:

- **Decision item 2, the declared partial view:** not touched for tiles. For the look, the view is still declared partial whenever a missing row lies in it or its place cannot be judged.
- **Clarification 2, durable partiality:** `trimmed` still goes to `addBatch` as before.
- **Amendment 1 (stalled, settled):** `fillActivity`, `settledState` and `isFillComplete` are not in the diff.
- **Amendment 2 (b), (c) and reopen condition 2:** not touched. The latch in `handleViewportChange` sets the flag from the cover at every plan, as before.
- **Amendment 3, protection of tiles in view:** not touched. Eviction runs before the new pass and is unchanged.
- **Amendment 4, per generation:** `tileGenerationUntrimmed` still reads `outcome.overBudget`, and only for tile keys.
- **The notes of 2026-09-09 and 2026-09-13 (the latch), and the notes of the B and C repair, of lead A and of the fitted view:** they speak of covering tiles. The look is no covering tile, and `anyPartialInView` never names `INITIAL_TILE_KEY`.
- **The reopen lines of those notes:** none is met. This piece raises the over-budget sentence in no new case, and takes it away only for the look.

No clause of ADR-028 describes the look's own raise at ingest, so there is nothing in it to correct.

## 3. The seam, ingest to canvas to session

**It holds, read on both sides.**

- **The parameter `viewBox`** of `ingestTileBatch`: its product caller is `pushTileBatch` (WorkingCanvas.tsx). It is given for `INITIAL_TILE_KEY` and is `undefined` for every other key.
- **The field `cutOnlyOutsideView`:** made by `ingestTileBatch`, passed on by `pushTileBatch` in `TileBatchIngestOutcome`, read by `ingestAndMaybeEstablishFrame`. That is a product reader.
- **The default where a stub leaves it out:** the session tests `!== true`, so `undefined` raises the flag as on the base.
- **S1 is the test from the real shape.** The session, manager, canvas, decode, ingest and resident set are real; only the kernel's boundary and the cap are replaced. The worker's log shows M1, the session ignoring the field, turning S1 red.

**F1 to F9 at HEAD, in Amendment 3's words where it gives any: nine of nine hold.**

- **F1** (`ingestTileBatch`, `trimBatchToVertexBudget`): holds.
- **F2** (`ingestAndMaybeEstablishFrame`): holds, but for the one case §2.4 changes on purpose. For the look's key with `cutOnlyOutsideView` true, the flag is not raised. For a tile it holds whole.
- **F3** (`handleViewportChange`, `applyTileViewportContext`, `anyPartialInView`): holds. The latch reads `isTileCutShort`.
- **F4**, Amendment 3's words (`onTerminal` in `issueUntiledQuery`): holds.
- **F5** (`pushTileBatch`): holds. The ingest runs before the auto-fit, and a tile's batch can take the fit.
- **F6** (`resetFitForNewGeneration`): holds.
- **F7** (`shownViewportBbox`): holds. Its body is now the local `shownViewport`, unchanged.
- **F8** (`emitResidencyStatus`, `settledState`, `isFillComplete` through `isTileWhole`): holds.
- **F9**, Amendment 3's words (`reissueUnrestricted`, `applyFilter` in App.tsx, `endCandidateSession`): holds.

**The second half of the guard** does what Amendment 3 says.
- The session puts a fitted view into the wait by its own `debounced.call(box)`. That does not pass through `reportViewport`, so the ref stays "replaced" and the flag is raised. In most orders that is stricter than needed.
- In the order Amendment 3 names, a map made larger after such a fit, it is what keeps the over-budget sentence up.

## 4. The sights of §8

1. **Clear.** None of the five files is in the diff.
2. **Clear.** See part 6.
3. **Clear.** `pushTileBatch` gives `viewBox` for `INITIAL_TILE_KEY` only.
4. **Clear.** An unknown view answers null, and `ingestTileBatch` then leaves the field false.
5. **Clear.** `overBudget`, `trimmed`, the cap and the order of admission are computed as before; the pass only reads.
6. **Clear.** The worker's base check names cb949856091a, cf85993b2658 and e9d80ef0580 as ancestors of base and HEAD. The code of all three is there to read.
7. **Clear.** tileIngest.test.ts has additions only. No `skip`, `todo` or `fails` is added.
8. **Clear.** See part 3. The session's re-export of `bboxesIntersect` has only a test importer, but that export stood before this piece and §2.4 declares it.
9. **Clear.** The new test's seven mocks are those of candidateArmSession.realIngest.test.tsx. It names neither `ingestTileBatch` nor `TileResidentSet`.
10. **Clear.**
11. **Clear.** I found no claim beyond §1, no performance claim, and no `verify-mutation` run called an observation. The §7 overrun is disclosed in the worker's report; its record is D1.

## 5. §2.1 to §2.4 against the code

- **§2.1 holds.** `bboxesIntersect` is in extent.ts with an identical body. Its doc comment is shorter.
- **§2.2 holds.** `viewBox` is called at most once, only when `trimmed`. The pass starts at `toAdmit.ids.length`, skips a row `tileSet.ownerOf` knows, and takes each row's extent by the injected `extentOfBatch`. It runs before `addBatch`. `batch.parts[i]` is aligned with `batch.ids[i]`. A row with no geometry answers null and does not count.
- **§2.3 holds.** The writers of `viewReplacedRef` are exactly three: `reportViewport` ("reported"), the auto-fit in `pushTileBatch` ("reported" to "replaced", other values left), and `clearAllTiles` ("none"). `resetFitForNewGeneration` and `applyView` do not write it.
- **§2.4 holds.** The new condition wraps both the flag and the tile's cancel. For a tile the field is never true.

**Is there an order in which the view reads as known while the camera has left the view that was planned? By reading: no.**

- **Every camera writer is accounted for.**
  - `onViewStateChange`, `fitToBounds`, `fitToBbox` and the development seam report.
  - The auto-fit turns "reported" into "replaced".
  - `applyView` runs in the turn of the reissue, after the clear, and the look's clean end plans the shown box.
  - `pushBatch` belongs to the other arm.
- **Apply or Clear, no pan:** "none", then a fit. The view is known, nothing is planned in that generation, and a clean end plans the shown box.
- **A pan before the Apply:** the wait is cancelled and `clearAllTiles` sets "none".
- **A pan while the request is being issued:** "reported". The second call of `resetFitForNewGeneration` makes the fit due again, so the view is unknown. The fit makes it "replaced", still unknown. The next reported view makes it known, and that view is planned or in the wait.
- **A tile's batch takes the fit:** the same, "replaced".
- **A refused Apply:** the recovery is a new reissue, so a new clear and "none".
- **A refill with `keepCamera`:** no fit is due. The view is known, and a pan reports.
- **A larger map after a report:** `onResize` goes through `reportViewport`, so it is planned. With "replaced" the view stays unknown and the flag is raised.
- **A larger map with nothing reported since the clear:** the view is known and nothing was planned in that generation, so there is no planned view to have left. It brings no complete sentence, but a silence the form does not name (D2).
- **A map with no size:** no box, so unknown.

The narrow read's model, as its report gives it, counts 238542 orders with none where this ref adds a false complete sentence. It was run on the code before the three merges. My reading at HEAD finds nothing in those merges that changes its answer.

## 6. What the user is told

**No word of a string changed. No code that builds a shown line changed.** residencyStatus.ts and App.tsx are not in the diff; `emitResidencyStatus` and `emitResidencyRelinquished` are untouched.

- **First open, known view, every cut row outside it:** the base says over budget; HEAD says nothing until the look ends. At rest the line is the base's, since the look's end plans.
- **Reissue with a plan during the look, known view, every cut row outside it:** the base keeps the over-budget sentence until the next plan; HEAD shows the tiles' own answer at the look's end.
- **Every other case:** unchanged.

The four named moments:
- **(i)** A move during a first open: silence, as the form says. A larger map reaches the same silence (D2).
- **(ii)** A move after a reissue: the complete sentence stands through the move and the 120 ms wait. It is untrue there, as after any settled complete view on the base. Named.
- **(iii)** A failed look: the failure sentence, also where the tiles brought every part. Named.
- **(iv)** A file with no usable covering column: the second half of the "not loaded" sentence. Named.

**Newly untrue beyond (ii), (iii) and (iv): none found by reading.** The way of D2 shows no sentence at all, so it does not meet the last-but-one stop of §5.

## 7. The tests

- **U1 to U4 and S1 to S10 test what §1 may claim, within §3's harness.** C1: S1, S7. C2: S2, S3, S4. C3: U2, S10. C4: U3, S6, S9. C5: S5, S3. C6: S8.
- **M1 to M10 reach what they are said to reach.** In the worker's log each failing set equals its column of §4.5, with nothing still green and nothing beyond the column. The observing is the worker's. The repeats of §5 belong to the reviewer.
- **What no test covers, and the form says so:** moment (i); any run of the app where a look cuts rows. The three e2e suites are green, one start each, and are not claimed to reach it.
- **What no test covers, and the form does not say so in those words:**
  - the larger-map order that is the reason for the second half of the guard, and D2's order;
  - "known again from the next reported view on" (C4) after a replaced fit;
  - the saved-view path through `applyView`; a Clear, which shares the Apply's code;
  - point and line rows.

  By reading the code is right in each. §1 claims only the harness, so none is a finding.
- **Small notes, nothing asked:**
  - S5's assertion that the tile is not complete is turned red by no listed mutation.
  - S9's setup compares boxes by inequality. By my calculation the fitted box does differ clearly, and M10's red shows the replacement took place.

## 8. The pieces behind this one

- **Choice 2.** One `if` in `ingestAndMaybeEstablishFrame` holds both the flag and the tile's cancel. Choice 2 must decide them apart.
- `tileGenerationUntrimmed` and `trimmed` must go on reading the cut itself, or a cut tile would read whole.
- The known-view test is an inline expression in `pushTileBatch`; choice 2 would pass it for every key.
- S5 and M6 pin today's behaviour of tiles and must change with it.
- **The covering fix, shell half.** `ingestTileBatch` takes one named object, so a second optional parameter does not collide.
- A new reserved key gets no `viewBox`, so its cut raises the flag: the safe default.
- In the session `tileKey !== INITIAL_TILE_KEY` would treat that key as a tile, as on main today.
- `RESERVED_TILE_KEYS` (tileIngest.ts) must learn the key.

## 9. Posture, ADRs, rules

Posture (a): changes nothing. docs/09 read whole; no grant, socket, predicate, telemetry or logging path is touched.
Posture (b): changes nothing. No file of the data plane or its client is in the diff. This rests on the file list; I did not open ADR-019 or ADR-020.
Posture (c): changes nothing. The same commands are called and `capabilities/` is untouched. The number of tile queries on a reissue can differ, as §2.9 says.
Posture (d): it reaches no integration binary. TypeScript in frontends/shell only.
ADRs: ADR-006, ADR-010 and ADR-028 hold. No new ADR and no amendment is needed.
Three rules: §2.8 holds at HEAD. No operation or button, no control or scrolling is touched, and the new code reads the camera and never writes it. The three quoted sentences match item 5 of the human's message of 2026-12-17, by my reading.

## 10. Findings

**D1. Documentation. Must be fixed before the merge. Does not block.**
- Place: the form, §10. It has no class 8 record yet. §7 gives candidateArmSession.firstLookPlace.test.tsx a ceiling of 455 and the diff has 475; the tests' sum is 565 against 545. Every other row is within its ceiling, the whole is 632 against 664, and the stop at 700 is not met. The worker's report discloses it as class 8.
- Proposed words for the closing amendment:
  > **Class 8, §7.** `frontends/shell/src/residency/candidateArmSession.firstLookPlace.test.tsx`: 475 against 455. Tests: 565 against 545. In all: 632 against 664. §7 is not edited. Proof: `git diff --numstat 91cdaa202aa20b41a3713394054d83abff2cf905 a7fdebe7bbf67813456c35dfa24d33c9ce927970`.

**D2. Documentation. Must be fixed before the merge. Does not block.**
- Place: the form, §2.5 (i), and its count of four moments. The code is as designed; the form names a move as the only way to that silence. A map made larger is another, and not only on a first open. The words are the form's, not the human's. The advisor accepted the four moments as listed (ADV-2026-12-22-36 item 1), so the custodian tells the advisor of this one.
- Proposed words for the closing amendment:
  > **§2.5 (i), one more way to it.** A map made larger while the look runs, before any view was reported since the last clear of all tiles, plans nothing: on a first open, an Apply, a Clear or a refill. When rows the look has already cut lie in the added area, nothing shows until a later cut in the shown view raises the flag, or the look ends, as (i) says. The complete sentence cannot show, since the look is running (F8). No test covers it.
- Each clause against the code:
  - "plans nothing": `onResize` (WorkingCanvas.tsx) with `lastQueriedRef` null only calls `onViewShown`, which asks for nothing.
  - "before any view was reported since the last clear": `resetFitForNewGeneration`, called in the same reissue as `clearAllTiles`, clears `lastQueriedRef`, and the automatic fit does not report, so it stays null.
  - "an Apply, a Clear or a refill": each goes through `reissueUnrestricted`, which makes both calls.
  - "nothing shows": those rows were judged against the smaller view, which was known (ref "none", the fit done or not due), so the flag stayed down.
  - "until a later cut in the shown view": the next cut is judged against `shownViewport` as it then stands.
  - "or the look ends": `onTerminal` in `issueUntiledQuery` plans the shown box at a clean end when no plan has run.
  - "The complete sentence cannot show": `settledState` never answers complete while the look runs.

**Notes, nothing asked.**
- The doc comment of `ownerOf` (tileResidentSet.ts) names the count as its product use; the same caller now also uses it for place. §2.10 declares that file unedited, so it stays.
- The shortened doc comment of `bboxesIntersect` loses nothing a reader needs.

## Files read

**D:/wt-data/c1-gate-1222/a:** diff.txt, numstat.txt, log.txt, series-report.md, each whole.

**The checkout, D:/wt/c1-repair-1222:**
- Whole: tileResidentSet.ts, residencyStatus.ts, candidateArmSession.firstLookPlace.test.tsx.
- In part: App.tsx, tileViewportStreamManager.ts (from its start to about line 775, and by search), viewportBbox.ts.
- By search, the `vi.mock` lines only: candidateArmSession.realIngest.test.tsx, candidateArmSession.fitAfterMove.test.tsx.

**D:/wt-data/c1-repair-1222:** the worker's report and w-08-mutations.log, whole.

**Main, D:/wt/read-main-c902f17f:**
- The form, whole, with Amendments 1 to 3.
- As they were: candidateArmSession.ts, tileIngest.ts and extent.ts whole; WorkingCanvas.tsx in parts.
- ADV-2026-12-22-04, -07, -30 and -36, whole; also ADV-2026-12-23-25, whole, which the brief cites by name.
- The six gate reports on this form, whole.
- docs/01, docs/02, docs/09, ADR-006 and ADR-028, whole. ADR-010: rules 1 to 7.
- The human's message of 2026-12-17: item 5.

**Not read:** ADR-019 and ADR-020, beyond their index lines in docs/02; ADR-010 past rule 7; the CI pages of pull request 473, whose green state is the custodian's word.

**To disclose:**
- One search over the checkout's frontends/shell/src also printed lines of files the diff touches and of other tests. Nothing here rests on those lines.
- One search named docs/PREREGISTRATION-TEMPLATE.md on main and returned one omitted long line. Nothing was used.
- One search over governance/forms/frontends on main, to find this form, also printed headings of other forms and named one other form. Nothing was used.
- One read of WorkingCanvas.tsx on main was too large for the reading tool and returned its size error; I then read it in parts. That is a limit of size, not a refusal by a check.
- I wrote no file.

REPORT PATH: state/consults/gates/2026-12-23-row-34-choice-1-the-first-look-judges-place-build-gate-architect.md

No call was refused.

---

*Filed by the custodian: the architect's build gate on the repair for choice 1 of row 34, at a7fdebe7b, whole, as it arrived (19253 bytes, sha256 34c615d8741a2403cb023497873f8f5b9df0e52b882ff8a6510ca329f571e202). It read by symbol and ran nothing.*
