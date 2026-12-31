VERDICT: PASS WITH NOTES — an area cut at the render budget at bbfaf4019, narrow read, reviewer: files after the merge 3 of 3; only comment lines changed in WorkingCanvas.tsx yes; fences equal 5 of 5; clauses of the note signed 26 of 26; amendment true no; blocking findings 1; posture (a) changes nothing (b) changes nothing (c) changes nothing

`cut/an-area-cut-at-the-render-budget-is-asked-for-again @ bbfaf4019b5a19e411612e72ff7db627e48973e8`

The one blocking finding is words only: one sentence of the form's Amendment 1 (F1). The form is on main and not in this diff. The closing amendment can carry the correction, with no code and no re-gate. The code needs no change.

## 1. Bytes
My script `n-01-bytes.cjs`: exit 0, last line `ALL OK`.
- Between df5720648 and HEAD: three files and no fourth. They are ADR-028, `frontends/shell/MANUAL-WALKTHROUGH.md` and `frontends/shell/src/canvas/WorkingCanvas.tsx`.
- **Only comment lines changed in `frontends/shell/src/canvas/WorkingCanvas.tsx` after GATED.** Eight changed lines, each a comment line. The 9087 syntax tokens at GATED and HEAD are equal; a control with one changed operator was seen as different.
- The three comments equal their fences: GATED with the three replacements is HEAD, byte for byte.
- The note equals its fence with the date filled in. K3's addition equals its fence with the date filled in.
- The amendment, with date and ruling filled in, stands whole at the end of the form. The form at HEAD is MAIN's. (I count five fences: three comments, the note, K3.)
- Every line of ADR-028 above the note is MAIN's. The note stands after the note on release/v0.2 and its closing line, after one blank line.

## 2. The merge
- Parents are GATED and MAIN. No path of the piece changed on main since dc6e70c7d.
- The nine files differ from MAIN exactly as they differed from that base. Eight have GATED's bytes at HEAD; the ninth is the canvas, with the comments.
- Main brought nothing under `frontends/shell/src`. What came is the filter on dates in the engine, a test in `pool.rs`, version numbers and documents. The error code that the one retry reads is untouched. The repair relies on none of it.
- `QUICKSTART.md` now says that a cut area can stay unfilled after a zoom in. It is the page of v0.2.0 and links that tag's list (ADV-2026-12-27-04 item 3), so it stays true. The node for the next release's page should take a line on it.

## 3. The note, clause by clause
Files: `WorkingCanvas.tsx`, `candidateArmSession.ts`, `tileViewportStreamManager.ts`, `tileResidentSet.ts`, `tileIngest.ts`.

| No. | True | What I read | Signed |
|---|---|---|---|
| 1 | yes | run of record: b, c1, c3 asked for nothing, 3 of 3 | yes |
| 2 | yes | Amendment 3, reopen condition 1, read as the Cancel note reads it | yes |
| 3 | yes | `fits`, `viewFillsBudget`, `anyPartialInView` | yes |
| 4 | yes | `protectionSetFor`; `extraProtectedKeys` by `bboxesIntersect` | yes |
| 5 | yes | `handleViewportChange`, second plan; `isTileWhole` | yes |
| 6 | yes | `ingestAndMaybeEstablishFrame`, `setOverBudget(true)` | yes |
| 7 | yes | no such line in the diff; `planTileEviction`, `drainQueueIfRoom`, `residencyStatusText` | yes |
| 8 | yes | the four headings match; each latch paragraph read | yes |
| 9 | yes | `fits` true below the part | yes |
| 10 | yes | `onCameraChange`: headroom is asked only under the flag | yes |
| 11 | yes | `MAX_IN_FLIGHT_TILE_STREAMS` is 3; the flag is set after the plan | yes |
| 12 | yes | `plannedUnderFlag && fits`; flag down in the second plan | yes |
| 13 | yes | `hasHeadroom` is on the total, which is never below the sum | yes |
| 14 | yes | the membership never names `INITIAL_TILE_KEY`; `protectedVertices` does | yes |
| 15 | yes | that note's heading and closing line | yes |
| 16 | yes | as 5; `MAX_COVERING_TILES`, `MAX_QUEUED_TILES` | yes |
| 17 | yes | no headroom, `fits` false, drain held; "the latch stands" is needed and is there | yes |
| 18 | yes | the diff | yes |
| 19 | yes | `planTileEviction` untouched; consequence 5 | yes |
| 20 | yes, read with 25 | see below | yes |
| 21 | yes | `protectionSetFor`, `evictTile` | yes |
| 22 | yes | a zoom in on it keeps the tile covered; the last plan or its cut left the latch up | yes |
| 23 | yes | `trimBatchToVertexBudget`; a plan that finds it loading does not ask twice | yes |
| 24 | yes | `lostIds` in `evictTile` | yes |
| 25 | yes | `markTileComplete` in `onTerminal` does not judge the flag again | yes |
| 26 | yes | a condition; each part can be observed | yes |

**On clause 20.** Alone it would be too wide. A view at or above the part can get its area whole where the plan began with the latch down and asked for the tile, or where the tile was already loading. Clause 25, in the same paragraph, names exactly this case. I checked that there is no other: with the latch up and the sum at or above the part, a plan starts nothing. So I sign it as part of its paragraph. If the advisor wants it to stand alone, the words are: "A view whose protected tiles hold that part or more keeps its area cut, unless the plan begins with the latch down or the tile is already loading, also where the status line says that filling is paused until the next pan or zoom."

## 4. Amendment 1
| Sentence or bullet | At HEAD |
|---|---|
| Paused: where it is shown; true of the waiting tiles; up to three loading | true: `fillActivity`, `drainQueueIfRoom` |
| Paused: "A move after which the protected tiles still hold the fraction or more loads nothing either." | **not true as put: F1** |
| Paused: "Both are as on the base." | true of the corrected sentence |
| Finished: the cases, and the free part of the budget | true: `settledState`, `trimBatchToVertexBudget` |
| Finished: "nothing starts until the map is moved" | too narrow: a new look (Apply, Clear) also starts loads. F2 |
| The line with no ending | true: `fillActivity`; `trackedTileCount` counts waiting tiles |
| No sentence, and the complete one | true: `standingWithinBudgetComplete`, `isFillComplete` |
| Section 2.6 point 2 | true, read with point 1 of that section (the band), as clause 20 is. The subtraction gives 952,592 and 952,627 |
| Section 2.6 point 5 | true |
| Scope, class 9 | true but for the count. F4 |

**F1, by the code.** With no cut tile in the view, `fits` is true whatever the sum is. The flag then goes down and the second plan asks. This happens when a pan leaves the cut tile while the look and the other tiles still hold the fraction. It also happens in order 9, when the tile ended clean under the paused ending. Ordinary use can reach it, and the base does the same. Claim C2 of the form carries the condition; the amendment dropped it. Clause 17 of the note carries it.

## 5. Row K3
In the right cell: the third, "Expected outcome", at its end. No other cell and no other line of the file changed. The quoted sentence equals `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT`. One sentence is too wide (F3). The rest is true.

## 6. The three comments
(a) True: below the fraction a plan can ask; the comment does not promise room. (b) and (c) True: with the look's key in that question it would count as cut in every view containing it, and `fits` would be false only where `viewFillsBudget` is.

## 7. Posture, the whole piece from MAIN to HEAD
(a) docs/09: changes nothing. The dated note there is main's own.
(b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
(c) What the page may call, its commands and capabilities/: changes nothing.

By the list of changed paths: eleven files, none in `src-tauri`, `capabilities`, `protocol`, `kernel` or `engine`, no lockfile.

## 8. Runs
- `npx --no-install tsc --noEmit` in `frontends/shell`: exit 0, no output.
- `node scripts/plan/verify-quotes.mjs` on ADR-028: exit 0, PASS, 1 checked, 1 verified.
- Beyond the order: the same check on the walkthrough alone exits 1 with 20 entries, at HEAD and at MAIN alike. The two outputs are the same byte for byte, and none of the entries is at K3. It is not this piece's.
- No suite was run. I did not look at CI.

## Findings
**F1. Correctness, blocking, words only.** Not the human's wording; it is the advisor's fence. In Amendment 1, the paused ending. Replacement:
> A move after which the view still covers a cut tile and the protected tiles still hold the fraction or more asks for nothing either.

| Clause | Code |
|---|---|
| the view still covers a cut tile | `anyPartialInView` true |
| the protected tiles hold the fraction or more | `viewFillsBudget` true, so `fits` is false and the flag stays up |
| asks for nothing | the total is not below the sum, so no headroom: `onCameraChange` skips each candidate, `drainQueueIfRoom` returns, no second plan |

"Asks for nothing" and not "loads nothing", because up to three tiles can still be loading there.

**F2. Documentation, before the merge.** In Amendment 1, the finished ending. Not the human's wording. Replacement:
> It is true there in that nothing starts until the map is moved or a new look begins.

Clauses: at rest nothing is tracked; requests start only in `onCameraChange`, in `drainQueueIfRoom` with the flag down, or by `reissueUnrestricted`.

**F3. Documentation, before the merge.** Row K3 says "While tiles load the line shows nothing." Not the human's wording. If a tile is cut again after a notch, `emitResidencyStatus` sends the budget line while other tiles still load. Amendment 1 says this itself in its third bullet. The head run did not meet it, but another window size can. Replacement:
> While tiles load the line can show nothing.

Clauses: below the fraction the flag is down and `candidate-fill-progress` empties the line; with the flag up the budget line stands. "Can" covers both. This is one line of words on the branch. K3 is fenced, so the advisor says yes first. By `governance/AUTONOMY.md` section 31 it needs no re-gate.

**F4. Documentation, in the closing amendment.** The amendment calls the walkthrough the tenth file of section 7. That table already names ten: seven source and test files, ADR-028 and two older forms. The walkthrough is the eleventh, and the diff has eleven. Words:
> The walkthrough is the eleventh file of section 7, not the tenth.

F1, F2 and F4 fit in one correction of three sentences in the closing amendment.

**Ceilings at HEAD** (added plus removed, against MAIN): the canvas 83 of 100, ADR-028 4 of 25, all files 704 of 850.

**To the advisor:** F1 to F4; clause 20, only if he wants it to stand alone; the line on `QUICKSTART.md` for the next release's page.

## Files read
- In MAIN: ADV-2026-12-27-13; the joined paper; both build gates; the form's sections 1, 2.1, 2.4 to 2.8, 7 and 10; the run of record, its first two thirds; `QUICKSTART.md` in part; rows K1 to K6 and L1 (L1 in part).
- At HEAD: ADR-028 from Amendment 3 to its end, but for Amendment 4; by symbol the five source files of answer 3, `residencyStatus.ts`, `limits.ts` and `tileGridConstants.ts`.
- The diff of main since the base: its file list; in part `pool.rs`, `attributes.rs`, `fixture.rs`, `SKP-V0.md`, docs/09, ADR-021 and `KNOWN-LIMITATIONS.md`. The rest only by search for the budget's words; `predicate.rs` was not read.

The tree is clean and HEAD is unchanged. Floor at start and end: exit 0, both drives above it.

REPORT PATH: state/consults/gates/2026-12-27-an-area-cut-at-the-render-budget-narrow-read-reviewer.md

No call was refused.

---

**Filed by the custodian as the reviewer gave it, unchanged.**
