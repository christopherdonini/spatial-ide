VERDICT: PASS WITH NOTES — the seventh batch of the light lane at 4e2938196, reviewer: items IN <8 of 8>, OUT <none>; words equal <7 of 7>; untrue clauses <1>; item f's mutations red <2 of 2>; lines <106> in <6> files; posture (a) changes nothing (b) changes nothing (c) changes nothing.

Reviewed: cut/light-lane-batch-7 @ 4e293819627ecee9a30762941de0b10e045d5aa0. Head right and tree clean at start and end.

**Correctness: none. Evidence: none.** The one untrue clause is a gloss in item d's source comment. No operator can observe it, so I class it Documentation.

## a. Limitation 130 (7420d1258): IN
1. Kind 2, none of the ten.
2. Markdown and an HTML comment only.
3. Words equal the reading's question 3. Two bold marks, ending after "unless it is pinned". 130 was free, and it follows 129 in the same list, so it renders as 130.
4. True while the session stands:
   - **The line:** `resolveClickPick` answers `nothing` where nothing is drawn, before it looks at the zoom. `lastClickLine` gives the quoted words.
   - **What the click clears:** in `clickEffect`, the inspected feature, only in Navigate, only when not pinned.
   - **The status words:** `residencyStatusText` gives them only for a complete fill.
   - **"Click again once" where the features never load:** it promises nothing untrue, because the status bar then does not say the sentence. It says zoom in, pan or zoom, or that the filling stopped. In a file with a row that cannot be read, it says "Filling has finished for this view." and never the quoted words.
   - **Two cases for the source comment, not blocking:** (i) after a session end the tab shows the session-ended text instead and the click clears nothing; (ii) the status sentence stands through a drag and 120 ms after it.
5. IN. Nothing leans on it.

## b. Limitation 131, after 73 (b27a08245): IN
1. Kind 2, none of the ten.
2. As a.
3. Words equal question 4. Two bold marks, ending after "while a file is at that place". 131 was free. The column-0 comments before it and before 74 make both render as written.
4. True:
   - **Data outside the folder:** `judge` leaves the place out of the project file. `open_project` writes `locations.json` inside the open, and `data_at` reads it next time. `relinkOffer` offers no choice while something is at that place.
   - **The project file's own place refused:** the sentence's opening excludes it. There `data_at` never reaches this computer's record, and item 73 holds.
   - **The way out works:** after a rename `data_at` answers `NotFound`, and the panel says the file was not found and offers the choice. Closing the app first is sound, since a project still open refuses a second open.
   - **One case for the source comment, not blocking:** the wrong file lies inside the project folder and the project was saved. The project file then holds the place. After the rename the app shows the refusal of item 73, in other words, with the same choice. The right choice then lasts only once saved.
5. IN. Nothing leans on it.

## c. Limitation 132, after 95 (183e1d71c): IN
1. Kind 2, none of the ten.
2. As a.
3. Byte for byte the report's fence, with 132 for `N`. 132 was free. The column-0 comment stands before it, and 98 already had its own.
4. True:
   - **The column is there, its numbers mean something else:** `handleReopened` applies the filter and cards as saved. `readStyleDocument` checks only that the column exists.
   - **What the app says at the open:** `changedFileNotice` or `relinkedFileNotice`, with the file facts that differ, or no line when none differs. No text speaks of the filter's meaning.
   - **What a save does:** `DatasetRef::linked` records the open file's facts, so `check` then finds no difference.
   - Items 19, 62, 73 and 95 beside it stay true.
   - **Nit:** the source comment ends "in kernel/src/project". The calls are there; `DatasetRef` itself is defined in kernel/src/dataset_ref.rs.
5. IN. Nothing leans on it.

## d. Comment on `isTileComplete` (4743619ab): IN
1. Kind 3, none of the ten.
2. Only comment lines change; the method is the same.
3. Byte for byte the reading's fence, directly above the method.
4. True but for one gloss.
   - **"It does not say that the tile's stream has ended":** true. `TileResidentSet` holds no stream. A failure or a Cancel puts the tile in `tilesEndedShort`, not in this class.
   - **The callers:** the one product call is `isTileCompleteInCandidateSet`. It is read in `isTileWhole`, `shownViewIsPlanned` and `unplacedRowLost`, each paired with the stream's end as written. Planning skips a tracked tile first.
   - **The gloss:** "nothing it has delivered so far was cut" and "true from the first batch that was not trimmed" do not hold for a tile that was cut and then loaded again. The partial mark is sticky in `addBatch`, and `markTileComplete` clears it only at that stream's clean end. No reader is misled into a fault: what was cut has then been delivered again.
5. IN. The old comment was worse ("hold everything it delivered"). These are not the human's words. The standing form allows only reverts after this head, so the advisor chooses between these words now (AUTONOMY section 31, no re-gate) and the next batch.

OLD
```
nothing it has delivered so far was cut, and no row it lost is missing from the map.
```
NEW
```
no cut of its rows stands, and no row it lost is missing from the map.
```
OLD
```
It is true from the first batch that was not trimmed, while more batches are still to come, because this class knows no streams.
```
NEW
```
For a tile without the partial mark it can be true from the first batch on, while more batches are still to come, because this class knows no streams; a marked tile stays incomplete until `markTileComplete` clears the mark or the tile is let go.
```
Clause check: "no cut stands" is `partial` false; "row it lost" is `lostIds` against `knownIds`; "stays incomplete until" is `addBatch`, `markTileComplete` and `evictTile`.

## e. RESULTS, Q4 of 2026-12-28 (48aceaf54): IN
1. Kind 1, none of the ten. The counts have their kept file.
2. Prose only.
3. Words equal the sixth gate's NEW, re-wrapped. The rest of the file is unchanged.
4. True:
   - **The rule:** `shouldScheduleTileRender` is rows admitted or tiles let go. `pushTileBatch` calls it and schedules one drawing a frame.
   - **The counts, by my script:** 902 batches, 0 admitted, 0 tiles let go. 22 brought a row not held (493 rows, 216 already held, `overBudget` true), one in each of the 22 steps. The other 880 held every row already. No step was truncated.
   - **The conclusion on BA** is conditional, and follows.
   - **The next sentence, "On P they are above the target",** stays true. "They" now follows "BA's times", but "On P" makes it the frame times. Nit: "On P the frame times are".
5. IN. Nothing leans on it.

## f. The second folder test (4e2938196): IN
1. Kind 6, none of the ten. **No product line in the diff.**
2. One file under kernel/tests, 71 lines added.
3. No ruled words. The declared and built test agree in name, in what it proves and in both changes. It does not expect the lock to refuse for a copy.
4. **My run,** one hold from 02:53:20Z to 02:57:53Z: unchanged tree 44 passed. Each file was put back, with the same hash before and after.
   - **M-1:** `(Some(bytes), _) => Some(Ok(bytes)),` became `(Some(bytes), _) => copy.is_some().then_some(Ok(bytes)),`. Red by name: `expected opened: Ok(NotFound { file_name: Some("parcels.parquet") })`, at the second folder's open, as declared. K-O8's test is red too.
   - **M-2:** `Some(locations_to_bytes(&uri, &at).map_err(refused))` became the same with `.filter(|_| false)`. Red by name, only in the copy's part: `the copy's record`, NotFound. The test of a copy's own links is red too.
   - **Order of threads:** it does not wait, sleep or rest on one. The file's time is set, not waited for.
   - **Says more than the kernel does:** no. **More than it asserts, by a little:** "the original's machine files are unchanged" is asserted for `folders.json` and `locations.json` alone. Suggestion: name the two.
5. IN. Nothing leans on it.

## g. Comment at the producer's last mark (e4b043c83): IN
1. Kind 3, none of the ten.
2. Three comment lines. The two engine tests that scan the source skip comment lines.
3. Words equal the architect's N2, at the `PRODUCER_FINISHED` mark.
4. True. `record_source_changed` runs after the post-check, before the terminal, and the mark is the closure's last statement. The test waits for that mark, drops its source and expects `ObservedChange`.
5. IN. Nothing leans on it.

## h. Walkthrough, row `CANCELOPEN'` (19456d692): IN
1. Kind 2, none of the ten. No step or verdict changes.
2. Words only.
3. Only ", form inputs intact" is gone; the rest of the file is equal.
4. True. **The script checks no input of the form:** `stepCancelOpen` calls `openPath` directly and reads only the Cancel button, the liveness line, the cancelled note and the outcome.
5. IN. Nothing leans on it.

## The batch
- **Lines:** 97 added, 9 removed, 106 in six files. An empty first commit and eight more, one item each. Every line belongs to an item.
- **What reads the files:** no test, script, site or bundle reads the three documents for these texts. `rotate-plan-summaries.mjs` looks for item numbers in the limitations list; none was removed. Shell tests that scan source text passed in CI.
- **Line references:** `git grep` over tracked files outside state/ for the six names with a line number found 768, of which 528 are pinned to a commit. Of the rest, those at or past a changed place point into stream.rs, tileResidentSet.ts, project_reopen.rs or another RESULTS file. I read the targets of most at the base: all were stale there already or are records of past runs. None points into the list below item 73, or into the shell's results below Q4. This batch breaks none that I found.
- **Open pull requests,** each against its own merge base:

| PR | Of the six files | Touches |
|---|---|---|
| 530 | the list | items 66, 109 |
| 493 | the list | item 108 |
| 469 | list, walkthrough, results | items 36, 38, 52, one new item; own parts elsewhere |
| 477 | list, walkthrough, results | items 36, 38, 52, two new items; own parts elsewhere |

  None touches 73, 74, 95 or 98, the row or Q4. The body's four sentences are true. Its sentence that no product line of kernel or engine changed since b85214a12 is true too: two test files changed.
- **Posture:** (a) docs/09: changes nothing. (b) How the data plane admits a consumer: changes nothing. (c) What the page may call: changes nothing.
- **Checks:** I rest on checks.log for five files, and on your word for the sixth.
- **CI at the head:** twenty rows pass. The last run to end is "Product CI — Rust workspace" (push), success, 02:04:39Z.
- **Commit messages:** each of the nine has one sign-off line and one model trailer; no email in the text.

**Documentation, before the merge**
- The advisor's choice on item d's words.
- The body still says "Not gated yet" and has empty answer cells.

**Suggestions:** the cases named under a and b in their source comments; the nits under c, e and f.

**Not checked:** no app was run. I did not re-run the cite and quote checks, nor read every pinned reference. I did not verify again that P is above the target at the base. My log, D:/wt-data/light7-1231/gate/reviewer-mutations.log, holds profile paths printed by an existing test: screen it before filing.

REPORT PATH: state/consults/gates/2026-12-31-light-lane-batch-7-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
