VERDICT: PASS WITH NOTES — v0.2 twin 1, the words at 3dac5b343, narrow read; texts equal the fences 3 of 3; other bytes unchanged yes; item 98's new clauses true 7 of 7, untrue 0, cannot be said 0; comment sentences true 1 of 2; row L5 true yes; header figures right 5 of 5; posture (a) changes nothing (b) changes nothing (c) changes nothing; findings 2, blocking 0
Reviewed: `cut/v0-2-a-tile-that-loses-rows-reads-incomplete @ 3dac5b3437bdfa1e1f97977ca57f19520c5b5c09`, that one commit; parent 3f61158eeb835db821d16206af1f80a1315cf0b2.

By reading and one script. No test was run. Quotation marks mean byte-copied; the rest is paraphrase. Code is in D:/wt/twin1-1224/frontends/shell/src.

## 1. The texts
Exit 0, `WORDS: OK`. All sizes and hashes are the ruling's. The test file from its first import on is unchanged (sha256 9ad2575b90ffcaa4277a40c90ad11903fdd09fafe727240fede04365a177d827).

**The script also shows that the architect's W1 is four sentences, not three** (621 bytes). The ruling, the comment, the commit message and my brief all say three. I read all four.

## 2. Item 98, clause by clause

| Clause | Answer | Symbol |
|---|---|---|
| 1. The line does not say that all are shown | True | `evictTile` adds the id to `lostIds`; `isTilePartial`, `isFillComplete` |
| 2a. Once the tile is no longer loading, the next pan or zoom asks for it | True | `onCameraChange`: not in `tileState`, not complete, so a candidate |
| 2b. Unless the map has stopped asking | True | `overBudgetFlag` without `hasHeadroom` |
| 3a. Asks for those nearest the centre | True | sort by distance, cut at `capacity` |
| 3b. That tile may have to wait | True | a dropped candidate returns only at a later plan |
| 4a. Can be taken only in part | True | `ingestTileBatch`, `trimBatchToVertexBudget` |
| 4b. The line then says parts are not drawn | True | `setOverBudget(true)`, then `emitResidencyStatus`; `isTileCutShort` holds it at later plans |

| Sentence | Near the budget | Several tiles lost rows | After the map stopped asking |
|---|---|---|---|
| 1 | holds; the over-budget words show | holds; every covering tile is tested | holds; `isFillComplete` is false while the flag stands |
| 2 | holds; asked while the flag is down or there is headroom | holds; each is a candidate, and one that brings the row back ends the loss for all | its own exception covers it |
| 3 | holds | holds; the nearest are kept | holds only under sentence 2's exception: then no new tile is asked for |
| 4 | is its subject | holds for each | nothing new is asked for, so nothing is taken |

For the source comment at most: "ask for" includes waiting tiles (3 loading, 512 waiting). A tile already waiting for its second fetch is not asked for twice.

**The old sentences: none contradicts a new one.**
- "A feature can also go from the view" is still true. It is what "in this way" points to, two sentences back.
- "While the status line says so" and sentence 2 agree with item 97.
- "the same can happen again" now follows sentence 4 and still reads true.
- "Found by reading the code; not run in the app." stays true of the fault. I found no app run of this scene in the two gates.

## 3. The comment's two new sentences
1. "The three sentences that begin …": **untrue in its count.** Four sentences came with the twin. The rest is true. Finding D1.
2. "They are the architect's words of its build gate, …": **true.** W1 is byte for byte in the architect's report. ADV-2026-12-24-38 rules it. Both gate files exist under those names at a11f0c0cc and at 588832631, which is origin/main as held locally (not fetched).

## 4. Row L5
Yes, both can be standing. The open's own fill settles before the click, and `emitResidencyStatus` then sends one of two:
- `settled-complete`: the complete status;
- `settled-partial`: string 6, for a truncated cover or an incomplete tile with no failure recorded.

Each sets `standingWithinBudgetComplete` to true. The plan after the click reads `not-settled`, sends one `candidate-fill-progress` and lowers the flag. `nextResidencyStatus` turns that event into no status. The failure and over-budget branches set the flag to false, so naming these two alone is right.

## 5. The header's figures

| Figure | Right | By |
|---|---|---|
| 8 on 12 | yes | T's rows 2 and 3 on rows 1, 2 and 5: `runC1`, the finished tile, the pan back |
| 20 | yes | the sum, over 19 |
| 12 on 12 | yes | rows 2, 3 and 4 on rows 1, 3 and 4: C4 |
| 24 | yes | the sum; the check is "greater than", so it fits |
| item 98 | yes | it states the whole-batch count |

The cap is set to 24 in four places: `runC1`, the finished tile, the pan back and the walk's recovery. They serve S3, S5, S6, S7, S8 and S9, exactly the reviewer's red set for K0.

The words around the figures are too wide. S4 and S10 also test a camera change and must not meet the budget, yet stay at 19, because they never hold more than 12. Finding D2.

## 6. Posture
**The commit:**
- (a) docs/09: changes nothing.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- (c) What the page may call, or capabilities/: changes nothing.

**The whole range from 514f9e11f, 8 files:**
- (a) changes nothing.
- (b) changes nothing. A tile asked for again takes the same `viewportQuery` and `dataPlaneAttach`.
- (c) changes nothing. No file under protocol, kernel, engine, src-tauri, src/skp or src/streaming is touched.

## Findings
**Correctness: none. Evidence: none.**

Both below are Documentation, must-fix before the merge, and not the human's wording. They are the advisor's to rule. They are comments only, so no re-gate.

**D1, the comment of item 98.** Found once.
Old:
```
The three sentences that begin "When a feature goes from the view in this way"
```
New:
```
The four sentences that begin "When a feature goes from the view in this way"
```
Item 98 with its comment is then 3362 bytes, sha256 c6c97be58b6947f5d8c3c6a14bcc12da885a20e99c107b97fc5d81cc911a74c7. The commit message keeps "three"; the closing amendment can say four.

**D2, the header of the test file.** Found once in the fence; the comment may break the line.
Old:
```
It is 24 where the scene tests a camera change and must not meet the budget:
```
New:
```
It is 24 where a scene that must not meet the budget would meet it at 19:
```
Check: true of S3, S5, S6, S7, S9 and S8's recovery (K0 turns them red at 19). S4 and S10 stay at 19 and do not meet it. The fence is then 323 bytes.

## My script, whole
D:/wt-data/twin1-1224/r38/n-01-words.mjs, 5477 bytes, sha256 6b8f9519ed8f66195ca3c313ec03795a9f578f41ae67b52c0be105eaae3e51bd. Printing it here would pass the 12,000 characters, so I give what each part does and leave it whole in the folder:
- It reads the three files at the commit and its parent with `git show`, and takes the four fences out of the ruling, whose own size and hash it checks first.
- **Item 98:** compared with the fence; both sizes and hashes; W1 taken from the architect's report at a11f0c0cc and counted by sentence; with W1 and the comment's gain removed, the file must equal the parent's.
- **Row L5:** pair sizes, old once in the parent, new once in the head; the parent with the pair applied must equal the head; the row's size and hash.
- **Header:** lines joined with one space; the parent's joined header with the fence put in must equal the head's; the text before the comment and from the first import on must be equal.
- One parent, exactly three files, no carriage return, and the sizes of the two proposals.

## Files read
- **Whole:** the ruling; both build gates; the commit's diff; `canvas/tileResidentSet.ts`; the new test file (long lines cut at 260 characters).
- **In part, src:** `canvas/tileIngest.ts`, `canvas/tileGrid.ts`, `canvas/tileGridConstants.ts`, `canvas/WorkingCanvas.tsx`, `streaming/tileViewportStreamManager.ts`, `residency/candidateArmSession.ts`, `residency/residencyStatus.ts`.
- **In part, other:** `KNOWN-LIMITATIONS.md` (items 68, 97, 98), `MANUAL-WALKTHROUGH.md` (K2, L1, L5).
- **Not read:** docs/09, ADR-019 and ADR-020 themselves; the posture lines rest on the range's file list and the request path.

## Departures
- The script is described, not printed, for the length limit.
- Two calls printed more than the tool shows. I cut and reran them; no saved copy was opened.
- Final state: HEAD as named, porcelain empty. My one file is the script.

REPORT PATH: state/consults/gates/2026-12-24-v0-2-twin-1-a-tile-that-loses-rows-reads-incomplete-words-narrow-read-reviewer.md

No call was refused.

---

*Filed by the custodian as it arrived, (8540 bytes, sha256 a44fae473b643e3a6b1ee9924159a36b7651aabd80101c331210989f1898b044). The brief asked for the read of three sentences; the read found that there are four, and read all four. Its two pairs of words went to the advisor, whose words they correct.*
