VERDICT: PASS WITH NOTES — the line and the view shown at 0583e0a42; own bounds check OK; ceilings over 3 (session test file 684 of 620, tests 1032 of 990, in all 1101 of 1076; class 8, recorded in Amendment 2; both stops held); sights clear; orders tried 37 (by reading), that break C1 0; runs at the head green 3; the base's red set as predicted (plus V20a and V20b, which are later than §4.4); V20 red without the repair yes; mutations 9 of 9 as named (M19's V18 only at a setup line), beside M19 red at a setup line; words untrue: the sentence 0, the note 0, the limitation 0; item 39 unchanged; rules one, two, three kept; posture (a) changes nothing (b) changes nothing (c) changes nothing
cut/the-line-reads-the-view-shown @ 0583e0a42b18f7b5d6fe4695cee23233651511b8, against ec2a4f077c67397b238c3cdde7c926816d806e56

No finding blocks. The runs of the app (R6, R7) are not made and nothing here stands for them.

# Check 1. The bounds

`node D:/wt-data/lwin-bgate-1224/r/r-01-bounds.mjs`, run once, exit 0. Every check line reads PASS and the last line is `BOUNDS OK`. The size lines, byte-copied:

```
INFO KNOWN-LIMITATIONS.md 5 of 6
INFO docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md 5 of 8
INFO frontends/shell/src/App.tsx 9 of 12
INFO frontends/shell/src/App.viewShown.test.tsx 329 of 340
INFO frontends/shell/src/canvas/tileGrid.test.ts 19 of 30
INFO frontends/shell/src/canvas/tileGrid.ts 10 of 14
INFO frontends/shell/src/residency/candidateArmSession.ts 36 of 42
INFO frontends/shell/src/residency/candidateArmSession.viewShown.test.tsx 684 of 620 OVER by 64
INFO frontends/shell/src/residency/residencyStatus.ts 4 of 4
INFO product 59, tests 1032 of 990 (class 8 when over: true), in all 1101 of 1076 (class 8 when over: true)
```

What the PASS lines cover:
- **Files:** exactly the nine of §7. None from the not-edited list, no `capabilities/`, lockfile, `Cargo.toml` or workflow.
- **Stops:** 85 product lines and 1150 in all are not reached.
- **ADR-028:** BASE whole, then the ruled heading and note byte for byte at the end, each once. The Reopen sentence stands once.
- **KNOWN-LIMITATIONS:** begins with BASE whole. Title, paragraph, found line and comment tail are the ruled bytes, each once.
- **Items 39 and 64:** unchanged by sha256.
- **`residencyStatus.ts`:** all 75 string literals equal.
- **Tests:** two files added. `tileGrid.test.ts` changed by additions only, two tests. No skip, todo, fails or only.
- **Other:** no email, and no JSON call in the product files.

# Check 2. The change against section 2, the exemption, the sights

**Member by member**

| Form | Code | Result |
|---|---|---|
| 2.1 | `coverContains` in `canvas/tileGrid.ts` | As written: four "is inside" comparisons over two `coveringIndexRanges`, no loop; a NaN `shown` answers false. Product caller: the session |
| 2.2 | `plannedBox`, `shownBox`, `lookDeliveredAll`, `shownViewIsPlanned` | The reader equals the form's code |
| 2.2 | `isFillComplete` | Reads it after the earlier refusals and before the tile loop |
| 2.2 | `viewShown` | Returns when stopped or ended; reads, stores, reads; emits only on `hasPlanned` and a changed answer |
| 2.2 | `handleViewportChange` | Writes `plannedBox` only after a `planned` outcome; leaves `shownBox` |
| 2.2 | `onViewportChanged` | Sets `shownBox` to null |
| 2.2 | the look's `onTerminal` | After the partial mark, only when `wasCurrent`, with `!lookRowsLetGo` added by Amendment 2 |
| 2.2 | `reissueUnrestricted` | Clears `lookDeliveredAll` and `lookRowsLetGo` |
| 2.3 | `tellSession` in `App.tsx` | Called from `onViewShown` and `onViewportWithinLastQuery`, behind the guard `showBox` has. The comment is corrected |
| 2.6 | `lastQueriedRef` | Not touched |
| 2.7 | `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT` | Unchanged; its doc comment gains the third cause |
| Amendment 2 | two setters in `ingestAndMaybeEstablishFrame` | One before `pushTileBatch` (rows seen, entry gone), one after it (`outcome.evictedTileKeys` holds the look's key) |

**The seam, canvas to App to session.** I read both sides. `WorkingCanvas` hands an `AuthoritativeBbox` to `onViewShown` (the automatic fit, a resize before any reported view) and to `onViewportWithinLastQuery` (a resize that `viewportAfterResize` answers `within`). `viewShown` takes the same type. A1 to A4 start from the real shape. Every new member has a product caller.

**The exemption, clause by clause**

| Clause | Symbol | Holds |
|---|---|---|
| ended | `lookDeliveredAll` is set only in the look's `onTerminal` | yes |
| clean | `terminal.kind === "Completed"`. In `adapterWs.ts` a frame that cannot be decoded, or a throwing sink, ends as `DecodeFailed` or `SinkPoisoned` | yes |
| this generation, not stopped | `wasCurrent`; cleared in `reissueUnrestricted` | yes |
| below the limit | `untiledRowsSeen < UNTILED_FIRST_LOOK_ROW_LIMIT`. The engine refuses and stops on a bad geometry and never skips a row, so rows seen equal rows sent | yes |
| rows whole | `isTileCompleteInCandidateSet(INITIAL_TILE_KEY)` read at the call; `lookRowsLetGo` for rows let go while the look ran | yes |
| no row at all | `untiledRowsSeen === 0` and no resident entry | yes |
| asked for no area | `bbox === null` | yes |

**The open question: can the entry of a batch cut whole be let go, and a later batch make a whole one?** My answer is no, not in the shipped code, by reading. No run shows it.
- The cut leaves an entry with no vertices and a partial mark that stays. `untiledRowsSeen` stays 0, so the first setter would not catch a loss of that entry. Everything therefore rests on the entry not leaving.
- `ingestTileBatch` offers for eviction only keys that hold vertices.
- `applyTileViewportContext` would offer it only with the total over the ceiling, and admission always trims to the ceiling.
- The entry recorded no suppressed row, so no cascade reaches it.
- `clearTile` is called in product code only with the manager's tile keys. `clearAllTiles` runs only at a reissue or a session's end.
- While the entry stands, it is resident and partial, so neither branch of the exemption is true. The words report's step 9 agrees.

**Section 8, sight by sight**
1. No request, plan or camera write added: clear.
2. No string changed; items 39 and 64 unchanged: clear.
3. No not-edited file and no existing test changed: clear.
4. Decided only in `shownViewIsPlanned`; its inputs are computed where §2.2 and Amendment 2 put them: clear.
5. No loop before the check or in `viewShown`: clear.
6. `lastQueriedRef` not kept: clear.
7. The first-look guard, S9 and M10 unchanged: clear.
8. `viewShown` has its caller in `App.tsx`; A1 to A4 use the real canvas and session: clear.
9. No claim beyond §1, none of speed: clear.
10. The `verify-mutation` run is not called an observation: clear.

# Check 3. Orders tried against C1

All by reading; none was run as an order of its own beyond the tests named. P is `plannedBox`, S is `shownBox`, D is `lookDeliveredAll`. "Not loaded" is the not-loaded sentence.

**Size, move and fit**

| # | Order | P, S, D | The line at rest |
|---|---|---|---|
| 1 | open, fit, plan, larger past the cover, look at its limit | fitted, larger, false | not loaded |
| 2 | the same, look clean below the limit | fitted, larger, true | complete, and true |
| 3 | larger, inside the cover | fitted, larger, either | complete; no status sent |
| 4 | larger inside the 120 ms wait of the fitted view | older box, larger, false | not loaded once the plan is filled |
| 5 | larger while the look runs, no plan yet | null, larger, false | silent; the look's end plans the larger view |
| 6 | pan while the look runs, then the fit, then larger | fitted, larger, false | not loaded |
| 7 | pan with no tile frame, smaller, the look's end plans, larger again (`within`) | small, larger, false | not loaded (A4) |
| 8 | a drag with a resize in the middle | last plan, larger, any | a change waits, so nothing is settled; then the new plan is judged |
| 9 | smaller again after 1 | fitted, fitted, false | complete, no request |
| 10 | a size of zero, then larger | fitted, the last box that was told, false | judged by the size told on restore (V3) |
| 11 | a fit while the map has no size | older or null, one pixel's shape, any | cautious or silent |
| 12 | a saved view, then larger | saved, larger, false | not loaded (V4) |

**How the look ended**

| # | Order | D | The line at rest |
|---|---|---|---|
| 13 | reached its limit | false | not loaded past the cover |
| 14 | failed | false | the failed-load sentence, else not loaded after a later plan |
| 15 | Cancel, tile frame present | false | the stopped sentence; nothing sent |
| 16 | Cancel, no tile frame, look runs on | true only if it ends clean and whole | complete only over a whole file |
| 17 | asked for an area, after a refused Apply | false | not loaded (V7) |
| 18 | a batch that cannot be decoded | false | not loaded or failed |
| 19 | no row passes | true, no entry | nothing to plan by, or complete and true |

**Generations**

| # | Order | Why it holds |
|---|---|---|
| 20 | a reissue while a look runs | old batches and the old terminal are dropped by the generation check |
| 21 | a reissue after a plan | `hasPlanned` false, D false, S kept; the next plan is judged by the newest box |
| 22 | a Colour-by refill, then larger | D is the refill's own (A3) |
| 23 | a refill then cancelled or failed | `hasPlanned` false; silent or the stop's or failure's sentence |
| 24 | an Apply that cancels a waiting move | a reissue follows in the session; the next plan is of the shown box |
| 25 | an Apply refused or throttled | the re-issue is a new generation; an area makes D false |
| 26 | a Clear | as 21 |
| 27 | a second dataset while the old canvas still reports | stopped by the guard in `tellSession` |
| 28 | the session ended | `viewShown` returns at once |

**The look's own rows**

| # | Order | Why it holds |
|---|---|---|
| 29 | "let go" before the look's first batch | no row and no entry yet, so nothing can be lost |
| 30 | between two batches of the look | first setter (V20a, M20) |
| 31 | by the look's own batch | second setter, cascades included (V20b, M21) |
| 32 | by another tile's batch, a look batch follows | first setter |
| 33 | by another tile's batch, none follows, or after the look's end | rows seen and no entry: neither branch is true (V8) |
| 34 | an earlier batch cut whole | the partial mark stays; see the open question |
| 35 | a row cut outside the view | the partial mark |
| 36 | the owner of a shared row evicted within the look's own batch | the dedupe is recounted after the eviction, so the row is taken in |
| 37 | rows let go, then a reissue | both variables cleared for the new generation (V19) |

**Any in which the complete sentence stands at rest over a cell not planned:** only 2, 16 and 19, each through C3 with every row held. None breaks C1.

**Any in which the not-loaded sentence stands with nothing missing, beside the cases the limitation names:** one, remote. The look's row was cut for want of room (not let go), and a tile has since brought it. It is the same kind as the comment's "third" case. The text does not claim to be exhaustive, so this is a note only (N4).

# Check 4. Cost, by reading

- **Between crossings:** the resize's own box arithmetic, one stored box, and `shownViewIsPlanned` twice: at most four range computations. Where the exemption is read, `isTileComplete` walks the look's lost ids.
- **At a crossing:** one `emitResidencyStatus`. Outward, `isFillComplete` returns before its loop. Inward, the existing single pass over the last cover runs once.
- No loop over tiles stands before the check, and none in `viewShown`. No speed is claimed, here or in the diff.

# Check 5. My runs

Each in a background shared hold, with the floor lines "above floor" for both drives and each hold released (notes m-01 to m-05). The working form inside the hold was `npx vitest run ... > log`, with the TMP, TEMP, target, jobs and thread settings shown in the scripts below, and `timeout 900`.

| Run | Command | Exit | Result |
|---|---|---|---|
| R2, r-05 | the three test files | 0 | 3 files, 64 passed |
| whole suite, r-06 | `npx vitest run` | 0 | 150 files, 1866 passed, 1 expected fail that the diff did not add |
| types, r-09 | `npx tsc --noEmit` | 0 | clean |
| R1, r-07 (`bash r-03-base.sh`) | the four product files at BASE | 1 | 18 red, 46 green |
| before the repair, r-08 (same script) | the session file at 16237d748 | 1 | V20a and V20b red, 62 green |

- **R1 red:** A1 A2 A3 A4 U1 U2 V1 V3 V4 V6 V7 V8 V13 V15 V16 V19, as §4.4 names, and V20a V20b. V18 green. U1 and U2 fail with "coverContains is not a function". The others fail at their own last assertion.
- **Before the repair:** both V20 cases fail at "the larger map reads not loaded", the complete sentence standing where the not-loaded one is expected. The hole was real, and the repair closes it.

**Mutations** (`bash r-02-mutations.sh`, exit 0; sets by `node r-04-sets.mjs`). Every anchor counted 1. After every restore: `diff rc=0 porcelain lines=0`. Each vitest run exited 1.

| # | The change | Red | As named |
|---|---|---|---|
| M1 | the check in `isFillComplete` deleted | its 14, and V20a V20b | yes |
| M2 | the emit in `viewShown` replaced by `void before;` | its 12, and V20a V20b | yes |
| M5 | `tellSession(bbox);` deleted from `onViewportWithinLastQuery` | A4 | yes |
| M7 | `bbox === null && ` dropped | V7 | yes |
| M12 | `plannedBox = bbox; shownBox = null;` | V6 | yes |
| M14 | the reissue's `lookDeliveredAll = false;` deleted | V19 | yes |
| M19 | M1 and the first-look condition reduced to `hasAutoFitRef.current` | V18 at a setup line, and M1's set | yes, by name only |
| M20 | the first setter deleted | V20a | yes |
| M21 | the second setter deleted | V20b | yes |
| beside M19 | the first-look condition reduced, alone | V18 alone | the form predicts green |

The V18 line, the same in both runs, byte-copied:
```
   V18 | AssertionError: setup: the cut batch raised the over-budget status: expected [] to include 'candidate-over-budget'
```

# Check 6. The worker's runs, from their logs

`node r-14-worker-logs.mjs`, exit 0.
- **R1 (w-10):** exit 1, the 16 of §4.4. A first set-up attempt (w-05) had 18 failed; w-07 had the 16.
- **R2 (w-16):** exit 0, 919 passed, 1 expected fail. **Whole suite (w-17, w-33):** exit 0, 1864 passed, 1 expected fail. **Types (w-18, w-34):** exit 0.
- **The mutations I did not repeat:**
  - m3: V2 V5 V9 V15
  - m4: A1 A2 A3
  - m6: V2 V9
  - m8: V16
  - m9: A1 A2 A3 A4 V1 V3 V4 V5 V6 V13 V15 (V5 at a setup line)
  - m10: V8
  - m11: V9
  - m13: V17
  - m15: V14
  - m16: U1 V5
  - m17: U2
  - m18: V10 V11 V13 V15, V12 green
  - m18b, which also drops the `hasPlanned` guard: V10 V11 V12 V13 V15
- **M12:** green in the first summary (w-22), V6 after the test was strengthened. The log of the green run was overwritten by the later one, so only the summary shows it. My own run confirms V6.
- **`verify-mutation`, `verify-cites`, `verify-test-claims`, `verify-quotes` (w-37 to w-40):** exit 0.
- All these logs are of heads before the repair. Those of the repair and of the words commit lie in folders I may not read, so for them I have the reports and my own runs.

# Check 7. R6 and R7

Section 5 is enough for the claim: the whole sentence and "0 requests" at each step. Two remarks, neither required:
- R6's file has no filter and passes 10,000 rows, so C3 is seen in no run of the app. One optional step would show it: a filter that leaves fewer than 10,000 features, then a larger window. The complete sentence should stay, with 0 requests.
- `e2e:layout`, `e2e:regression` and `e2e:open-fills-fit-view` assert the complete sentence by its text. They are therefore the runs that would show a wrong withdrawal, and R7 names all three.

# Check 8. The words

**The four rows of §2.7**
- "Filling has finished": true.
- "for this view": true, and loose, as the form says.
- "some areas were not loaded": true, but for the declared second cost (ground an earlier, wider plan still holds).
- "pan or zoom to load them": true, with the same exception.

**The ADR-028 note**
- Trigger, two runs, an enlarged window, the complete sentence over ground never asked for: true by both reports.
- The piece is the answer: true.
- The complete sentence also needs every cell of the view shown in the last cover: true (`isFillComplete`).
- The exemption, "asked for no area, ended clean below its row limit, and its rows are whole": true at this head, through the repair.
- The not-loaded sentence, or the failed-load sentence, where the need is not met: true.
- It comes back inside the cover with every tile whole: true.
- No request; latch, protection, cover, fit and order of sentences unchanged: true.
- The added ground is still not asked for until the next move or the next first look: true.
- The sentence can stand past the edge of the data, and over tiles of an earlier, wider plan: true.
- During a move and its wait the earlier sentence stays, unless a change of size crosses the cover's edge: true.
- A sentence within budget can then be withdrawn, with nothing in its place until rest or another status: true.
- ADR-006 class 1, no wire change, no performance claim, the comparison of arms: true.
- **The Reopen sentence,** each clause at this head:
  - "at rest over a view that needs a cell outside the last plan's cover": holds, `coverContains`
  - "the rows of that generation's first look are not all held": holds, `isTileComplete` and `lookRowsLetGo`
  - "asked for an area": holds, `bbox === null`
  - "was stopped": holds, `wasCurrent`
  - "failed": holds, `terminal.kind`
  - "reached its row limit": holds, the comparison with the limit
  - No order of check 3 meets the condition.

**The limitation**
- Title: true.
- A larger map asks for nothing until the next pan or zoom, in item 39's cases and after a new Colour by: true.
- The line can then say the not-loaded sentence: true, and quoted as it stands.
- The app does not check for features there: true.
- It can also show where the ground is loaded, after a filter and an early move: true.
- It does not show for this reason with a whole-file load below 10,000 features, all still held: true.
- A small pan or zoom loads what is missing: true.
- Smaller again, "back to the size it had", brings the earlier sentence back: true.
- Found line: true by the reports. "It adds no request": true.
- **The source comment:** the orders, the 10,000 and the first two left-out cases are true. **The fenced "third" sentence,** each clause: "let go to make room" holds; "or with a tile that was stopped" holds, by the cascade of a cleared tile; "tiles have since brought every one of them back" holds; "can still show" holds.

# Check 9. The tests' power

- **A1 to A4** mount the real `App`, the real `WorkingCanvas` behind a thin wrapper, and the real session. Mocked: Deck, the SKP client, the data plane and its streams, the publish panel, the row limit. M4 and M5 each break one handler alone and are caught.
- **Passing for the wrong reason:** none found at the head. V8 and V20a use `clearTile` of the look's key to stand for a cascade; V20b makes a real eviction. V18's last sentence is reached at the head, but no mutation isolates it.
- **Clauses of section 2 with no test:**
  - the guard on the dataset in `tellSession`
  - the `stopped` half of the guard in `viewShown`
  - the fit while the map has no size
  - a Cancel before a tile frame with the look running on
  - the look let go by a real cascade from another tile
  - the withdrawal by a crossing during a move's wait

  I read each and it holds. None blocks.

# Check 10. The human's three rules

- **Rule one** (an operation says which records it will use, beside its button; paraphrase): kept. No operation, count or button changes.
- **Rule two** (scrolling never changes a control that is not open; paraphrase): kept. No control is touched.
- **Rule three** (opening a tool never moves the map; paraphrase): kept. The camera is never written.
- **Item 39's exception** stays as the human wrote it. Bytes: sha256 ee03735f1c4f600722488e18ce6e33eec23da9521c312311b7c571338db2d699 at both ends. Effect: a larger map still asks for nothing until the next move.

# Check 11. Posture

Posture (a): changes nothing (docs/09).
Posture (b): changes nothing (the data plane's admission of a consumer, ADR-019 and ADR-020).
Posture (c): changes nothing (the page's calls, its commands and `capabilities/`).

# Findings

Correctness: none. Architecture: none.

- **N1. Evidence, does not block.** V18 fails at a setup line in M19 and in the run beside it. So no run supports §2.11's claim that the first-look guard is no longer needed for this sentence, and the form's words "V18 gives the evidence by run" do not hold. My reading agrees with §2.11. Nothing is removed on its strength, and ADV-2026-12-24-07 item 4 already records that it rests on reading. The closing amendment should refer to that ruling.
- **N2. Evidence, does not block.** Class 8 is over its ceilings by the figures of check 1. Amendment 2 recorded the class and left §7 unedited. The closing amendment must carry the final figures: product 59, tests 1032, session test file 684, in all 1101.
- **N3. Documentation, fix before the merge.** In `candidateArmSession.ts` the doc comment that describes `plannedBox`, `shownBox` and `lookDeliveredAll` is now cut off from `lookDeliveredAll` by `lookRowsLetGo` and its own comment. Its words also leave out the let-go part. Described change, comments and declaration order only: put `lookDeliveredAll` directly after `shownBox`, and end the comment with "whether the first look delivered every row and none was let go while it ran".
- **N4. Note, no change needed.** The remote case at the end of check 3. If the advisor wants it covered, the comment's "were let go to make room" could read "were let go or cut to make room".

# For the advisor, in one place

- No untrue clause in the four rows, the note or the limitation. Both fenced sentences hold in every clause.
- The open question on a batch cut whole: no, not reachable, by reading, for the reasons in check 2.
- N4's four words, if wanted. The optional filtered step for R6, if wanted.

# My departures

- Five calls began with a `cd` outside a hold line: one into the piece's checkout, three into the directives folder of the main checkout, one into my own folder. All only read.
- The checkout had CRLF line endings. The prescribed restore writes LF, so five files now stand with LF there: `App.tsx`, `canvas/tileGrid.ts`, `canvas/WorkingCanvas.tsx`, `residency/candidateArmSession.ts`, `residency/residencyStatus.ts`. Each equals its blob at HEAD byte for byte, and git reports no change.
- `r-02-mutations.sh` was edited once before its first run, to add the restore at its start. No script was edited after it ran, and no run was repeated.
- One early output was longer than the tool shows and was saved by it. I did not open the copy and read the text again in cuts.
- Two reads named a wrong path and one print matched nothing; each was read again rightly.

# Files read

- **The checkout, whole:** `frontends/shell/src/residency/candidateArmSession.ts`, `residency/candidateArmSession.viewShown.test.tsx`, `App.viewShown.test.tsx`, `canvas/tileIngest.ts`, `canvas/tileResidentSet.ts`, `canvas/viewportBbox.ts`.
- **The checkout, in part:**
  - shell source: `residency/residencyStatus.ts`, `canvas/tileGrid.ts`, `canvas/tileGrid.test.ts`, `canvas/WorkingCanvas.tsx`, `canvas/decodeBatch.ts`, `App.tsx`, `streaming/adapterWs.ts`
  - the engine's `stream.rs`, `geoarrow.rs`, `wkb.rs`, `envelope.rs`, `predicate.rs`, `dataset.rs`, by search
  - the shell's `e2e` scripts, by search
  - `KNOWN-LIMITATIONS.md` items 39, 64, 108, 109; ADR-028's Decision, Amendments 2 and 3, and its notes of 2026-12-22 to 2026-12-24
- **Main, whole:** the form with Amendments 1 and 2; the form gates' joined list.
- **Main, rulings and message:** ADV-2026-12-23-25, -33, -38; ADV-2026-12-24-01, -07, -10; the human's message of 2026-12-17 on the design direction.
- **Main, in part:** the three tester reports of 2026-12-23 on the larger window, the architect's paper, both form gates, and the ends of the filed architect's build gate and worker report.
- **Leads:** the copies of the worker's, repair, words and architect's reports and the log in `D:/wt-data/lwin-bgate-1224/a`; the logs of `D:/wt-data/lwin-build-1224/w` by script, and its two w-22 summaries.

# My scripts, whole

r-01-bounds.mjs
```js
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
const TREE = "D:/wt/lwin-build-1224";
const RUL = "D:/wt/read-main-bc570c40/state/directives/";
const BASE = "ec2a4f077c67397b238c3cdde7c926816d806e56";
const HEAD = "0583e0a42b18f7b5d6fe4695cee23233651511b8";
const git = (...a) => execFileSync("git", ["-C", TREE, ...a], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
const sha = (t) => createHash("sha256").update(t).digest("hex");
let fails = 0;
const check = (name, got, want) => {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (!ok) fails += 1;
  console.log((ok ? "PASS " : "FAIL ") + name + " | got " + JSON.stringify(got).slice(0, 400) + " | want " + JSON.stringify(want).slice(0, 400));
};
const S = "frontends/shell/src/";
const ceilings = {
  [S + "residency/candidateArmSession.ts"]: 42, [S + "canvas/tileGrid.ts"]: 14, [S + "App.tsx"]: 12, [S + "residency/residencyStatus.ts"]: 4,
  [S + "App.viewShown.test.tsx"]: 340, [S + "residency/candidateArmSession.viewShown.test.tsx"]: 620, [S + "canvas/tileGrid.test.ts"]: 30,
  "docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md": 8, "KNOWN-LIMITATIONS.md": 6,
};
const rows = git("diff", "--numstat", BASE + "..." + HEAD).trim().split("\n").map((l) => l.split("\t")).map(([a, d, f]) => ({ f, n: Number(a) + Number(d), d: Number(d) }));
check("head is the piece", git("rev-parse", "HEAD").trim(), HEAD);
check("merge base is BASE", git("merge-base", BASE, HEAD).trim(), BASE);
check("the nine files of section 7 and no other", rows.map((r) => r.f).sort(), Object.keys(ceilings).sort());
let product = 0, tests = 0, all = 0;
for (const r of rows) {
  all += r.n;
  if (/\.test\.tsx?$/.test(r.f)) tests += r.n; else if (r.f.startsWith(S)) product += r.n;
  console.log("INFO " + r.f + " " + r.n + " of " + ceilings[r.f] + (r.n > ceilings[r.f] ? " OVER by " + (r.n - ceilings[r.f]) : ""));
}
check("product at most 72", product <= 72, true);
check("product at most 85, the stop", product <= 85, true);
check("in all at most 1150, the stop", all <= 1150, true);
console.log("INFO product " + product + ", tests " + tests + " of 990 (class 8 when over: " + (tests > 990) + "), in all " + all + " of 1076 (class 8 when over: " + (all > 1076) + ")");
const notEdited = ["canvas/WorkingCanvas.tsx", "canvas/tileResidentSet.ts", "canvas/tileIngest.ts", "canvas/viewportBbox.ts", "streaming/tileViewportStreamManager.ts"].map((x) => S + x);
check("no file of the not-edited list", rows.filter((r) => notEdited.includes(r.f) || /^(engine|kernel|protocol|renderer)\//.test(r.f)).length, 0);
check("no capabilities, lockfile, Cargo.toml or workflow", rows.filter((r) => /capabilities\/|package-lock\.json|Cargo\.(toml|lock)|\.github\//.test(r.f)).length, 0);

// the rulings' fences
const fences = [];
for (const f of readdirSync(RUL).filter((x) => /^2026-12-24-advisor-ruling-adv-2026-12-24-(01|10)-/.test(x))) {
  let open = -1;
  const L = readFileSync(RUL + f, "utf8").split("\n");
  L.forEach((l, i) => { if (l.startsWith("```")) { if (open < 0) open = i; else { fences.push(L.slice(open + 1, i).join("\n")); open = -1; } } });
}
const fence = (h) => { const x = fences.filter((t) => sha(t) === h); if (x.length !== 1) { fails += 1; console.log("FAIL fence " + h + " found " + x.length); } return x[0]; };
const heading = fence("6ce321c403b8e8559e802c0f185d96da9da4750df312b8bb98c45c439c4d0b46");
const note = fence("54c4d33861da6d9d01224e5acde9807cb7ad2c6b809d974a0b0ecc033cdd08f0");
const reopen = fence("0742f009ab936e01a09b9ec51aa065c2bead3c62e6acdcec2607fa5b3fc9627f");
const title = fence("4abba2f83382cb74ca52f803fe33a7977ca0910215513227f09318127e419468");
const para = fence("76137b7fa8c39d25475a39c7df2c5080dbd16007bdd417b7419709c1618145b4");
const found = fence("8d82017d074884a56316d9b337794bd3e4dedb45561109472e054148f1c5f0f3");
const tail = fence("83b9ab7077c06b93f4872580e7987fa9f62b9c72b587a6fa93e2f70157401901");
const count = (hay, n) => hay.split(n).length - 1;
const ADR = "docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md";
const [aB, aH] = [git("show", BASE + ":" + ADR), git("show", HEAD + ":" + ADR)];
check("the ADR is BASE, then the note, byte for byte, at its end", aH === aB + "\n\n## Appended note, 2026-12-24 " + heading + "\n\n> " + note + "\n", true);
check("the note stands once", count(aH, note), 1);
check("the heading stands once", count(aH, heading), 1);
check("the reopen sentence stands once", count(aH, reopen), 1);
const K = "KNOWN-LIMITATIONS.md";
const [kB, kH] = [git("show", BASE + ":" + K), git("show", HEAD + ":" + K)];
check("KNOWN-LIMITATIONS begins with BASE whole", kH.startsWith(kB), true);
const added = kH.slice(kB.length).split("\n");
check("five lines and the last newline added", added.length, 6);
check("the title line", added[1], "109. **" + title + "**");
check("the paragraph line", added[2], "    " + para);
check("the line on how it was found", added[3], "    " + found);
check("the comment ends with the ruled words", added[4].endsWith(tail) || added[4].endsWith(tail + " -->"), true);
for (const [n, t] of [["title", title], ["paragraph", para], ["found", found], ["comment tail", tail]]) check("once: " + n, count(kH, t), 1);
const item = (t, n) => { const L = t.split("\n"); const a = L.findIndex((l) => l.startsWith(n + ". ")); let b = a + 1; while (b < L.length && !/^\d+\. /.test(L[b])) b += 1; return L.slice(a, b).join("\n"); };
for (const n of [39, 64]) { check("item " + n + " unchanged", sha(item(kH, n)), sha(item(kB, n))); check("item " + n + " is found", item(kH, n).length > 200, true); }

// string literals of residencyStatus.ts, comments left out
const literals = (t) => {
  const out = [];
  for (let i = 0; i < t.length; i += 1) {
    if (t.startsWith("//", i)) { i = t.indexOf("\n", i); if (i < 0) break; continue; }
    if (t.startsWith("/*", i)) { i = t.indexOf("*/", i) + 1; continue; }
    const c = t[i];
    if (c === "\"" || c === "'" || c === "`") { let j = i + 1; while (t[j] !== c) j += t[j] === "\\" ? 2 : 1; out.push(t.slice(i, j + 1)); i = j; }
  }
  return out;
};
const R = S + "residency/residencyStatus.ts";
const [lB, lH] = [literals(git("show", BASE + ":" + R)), literals(git("show", HEAD + ":" + R))];
check("every string literal of residencyStatus.ts is equal", sha(JSON.stringify(lH)), sha(JSON.stringify(lB)));
check("the literals hold the not-loaded sentence", lH.filter((x) => x.includes("some areas were not loaded; pan or zoom to load them.")).length >= 1, true);
console.log("INFO literals compared: " + lH.length);

// tests
const st = git("diff", "--name-status", BASE + "..." + HEAD).trim().split("\n").filter((l) => /\.test\.tsx?$/.test(l)).sort();
check("two test files added, one changed", st.map((l) => l[0]).sort(), ["A", "A", "M"]);
const td = git("diff", BASE + "..." + HEAD, "--", S + "canvas/tileGrid.test.ts").split("\n").filter((l) => /^[+-](?![+-])/.test(l));
check("tileGrid.test.ts loses no line but its import", td.filter((l) => l.startsWith("-")), []);
check("tileGrid.test.ts gains two tests", td.filter((l) => /^\+\s*(it|test)\(/.test(l)).length, 2);
const addedAll = git("diff", BASE + "..." + HEAD).split("\n").filter((l) => /^\+(?!\+\+)/.test(l));
check("no skip, todo, fails or only added", addedAll.filter((l) => /\b(it|test|describe)\.(skip|todo|fails|only|skipIf|runIf)\b/.test(l)).length, 0);
check("no email or trailer in the diff", addedAll.filter((l) => /Signed-off-by|[A-Za-z0-9._-]+@[A-Za-z0-9-]+\.[a-z]{2,}/.test(l)).length, 0);
check("no JSON call added to product files", git("diff", BASE + "..." + HEAD, "--", S + "App.tsx", S + "canvas/tileGrid.ts", S + "residency/candidateArmSession.ts", R).split("\n").filter((l) => /^\+(?!\+\+).*JSON\./.test(l)).length, 0);
console.log(fails === 0 ? "BOUNDS OK" : "BOUNDS FAIL " + fails);
process.exit(fails === 0 ? 0 : 1);
```

r-02-mutations.sh
```sh
# One mutation at a time: anchor count, one anchored command, the diff, the three files, the restore, the tree's state.
T=D:/wt/lwin-build-1224
S=$T/frontends/shell/src
R=D:/wt-data/lwin-bgate-1224/r
C=$S/residency/candidateArmSession.ts
W=$S/canvas/WorkingCanvas.tsx
A=$S/App.tsx
P=frontends/shell/src
bad=0
three() {
  TMP=D:/wt-data/lwin-bgate-1224/tmp TEMP=D:/wt-data/lwin-bgate-1224/tmp CARGO_TARGET_DIR=D:/wt-targets/lwin-build-1224 CARGO_BUILD_JOBS=16 RUST_TEST_THREADS=16 timeout 900 npx vitest run src/App.viewShown.test.tsx src/residency/candidateArmSession.viewShown.test.tsx src/canvas/tileGrid.test.ts --reporter=verbose > $R/r-1x-$1.log 2>&1
  local rc=$?
  echo "rc=$rc" >> $R/r-1x-$1.log
  echo "RUN $1 rc=$rc bytes=$(stat -c %s $R/r-1x-$1.log)"
}
anchor() {
  local n
  n=$(grep -c -F "$2" $1)
  echo "ANCHOR $n $2"
  if [ "$n" != 1 ]; then bad=1; echo "ANCHOR NOT ONE, stop"; restore; exit 3; fi
}
restore() {
  git -C $T show HEAD:$P/residency/candidateArmSession.ts > $C
  git -C $T show HEAD:$P/canvas/WorkingCanvas.tsx > $W
  git -C $T show HEAD:$P/App.tsx > $A
  git -C $T diff --exit-code HEAD > /dev/null
  echo "RESTORED diff rc=$? porcelain lines=$(git -C $T status --porcelain | wc -l)"
}
shown() {
  git -C $T diff -U0 HEAD > $R/r-1x-$1.diff
  echo "DIFF $1"
  grep '^[+-][^+-]' $R/r-1x-$1.diff
}
L1='    if (!shownViewIsPlanned()) return false;'
FL='hasAutoFitRef.current && viewReplacedRef.current !== "replaced" ? shownViewport()'

echo "=== START, the three files in the form the restore writes (LF)"; restore

echo "=== M1"; anchor $C "$L1"
sed -i '/^    if (!shownViewIsPlanned()) return false;$/d' $C
shown M1; three M1; restore

echo "=== M2"; anchor $C '      if (hasPlanned && shownViewIsPlanned() !== before) emitResidencyStatus();'
sed -i 's/^      if (hasPlanned && shownViewIsPlanned() !== before) emitResidencyStatus();$/      void before;/' $C
shown M2; three M2; restore

echo "=== M5"; anchor $A '                    tellSession(bbox);'
sed -i '/^                    tellSession(bbox);$/d' $A
shown M5; three M5; restore

echo "=== M7"; anchor $C 'lookDeliveredAll = bbox === null && terminal.kind'
sed -i 's/lookDeliveredAll = bbox === null && terminal.kind/lookDeliveredAll = terminal.kind/' $C
shown M7; three M7; restore

echo "=== M12"; anchor $C '    plannedBox = bbox;'
sed -i 's/^    plannedBox = bbox;$/    plannedBox = bbox; shownBox = null;/' $C
shown M12; three M12; restore

echo "=== M14"; anchor $C '      lookDeliveredAll = false;'
sed -i '/^      lookDeliveredAll = false;$/d' $C
shown M14; three M14; restore

echo "=== M19"; anchor $C "$L1"; anchor $W "$FL"
sed -i '/^    if (!shownViewIsPlanned()) return false;$/d' $C
sed -i 's/hasAutoFitRef.current \&\& viewReplacedRef.current !== "replaced" ? shownViewport()/hasAutoFitRef.current ? shownViewport()/' $W
shown M19; three M19; restore

echo "=== OBS"; anchor $W "$FL"
sed -i 's/hasAutoFitRef.current \&\& viewReplacedRef.current !== "replaced" ? shownViewport()/hasAutoFitRef.current ? shownViewport()/' $W
shown OBS; three OBS; restore

echo "=== M20"; anchor $C '!canvas.isTileResidentInCandidateSet(INITIAL_TILE_KEY)) lookRowsLetGo = true;'
sed -i '/^    if (tileKey === INITIAL_TILE_KEY && untiledRowsSeen > 0 && !canvas.isTileResidentInCandidateSet(INITIAL_TILE_KEY)) lookRowsLetGo = true;$/d' $C
shown M20; three M20; restore

echo "=== M21"; anchor $C 'outcome.evictedTileKeys.includes(INITIAL_TILE_KEY)) lookRowsLetGo = true;'
sed -i '/^    if (tileKey === INITIAL_TILE_KEY && outcome.evictedTileKeys.includes(INITIAL_TILE_KEY)) lookRowsLetGo = true;/d' $C
shown M21; three M21; restore

exit $bad
```

r-03-base.sh
```sh
# R1: the four product files at BASE, then the session file alone at 16237d748; the three test files each time; the restore.
T=D:/wt/lwin-build-1224
P=frontends/shell/src
R=D:/wt-data/lwin-bgate-1224/r
BASE=ec2a4f077c67397b238c3cdde7c926816d806e56
MID=16237d748113a09d46638430b85f4e6b774b0293
three() {
  TMP=D:/wt-data/lwin-bgate-1224/tmp TEMP=D:/wt-data/lwin-bgate-1224/tmp CARGO_TARGET_DIR=D:/wt-targets/lwin-build-1224 CARGO_BUILD_JOBS=16 RUST_TEST_THREADS=16 timeout 900 npx vitest run src/App.viewShown.test.tsx src/residency/candidateArmSession.viewShown.test.tsx src/canvas/tileGrid.test.ts --reporter=verbose > $R/$1.log 2>&1
  local rc=$?
  echo "rc=$rc" >> $R/$1.log
  echo "RUN $1 rc=$rc bytes=$(stat -c %s $R/$1.log)"
}
state() {
  git -C $T diff --exit-code HEAD > /dev/null
  echo "$1 diff rc=$? porcelain lines=$(git -C $T status --porcelain | wc -l)"
}
git -C $T show $BASE:$P/residency/candidateArmSession.ts > $T/$P/residency/candidateArmSession.ts
git -C $T show $BASE:$P/canvas/tileGrid.ts > $T/$P/canvas/tileGrid.ts
git -C $T show $BASE:$P/App.tsx > $T/$P/App.tsx
git -C $T show $BASE:$P/residency/residencyStatus.ts > $T/$P/residency/residencyStatus.ts
git -C $T diff --numstat $BASE -- $P/residency/candidateArmSession.ts $P/canvas/tileGrid.ts $P/App.tsx $P/residency/residencyStatus.ts | wc -l
state "at the base's four files"
three r-07-base
git -C $T show HEAD:$P/canvas/tileGrid.ts > $T/$P/canvas/tileGrid.ts
git -C $T show HEAD:$P/App.tsx > $T/$P/App.tsx
git -C $T show HEAD:$P/residency/residencyStatus.ts > $T/$P/residency/residencyStatus.ts
git -C $T show $MID:$P/residency/candidateArmSession.ts > $T/$P/residency/candidateArmSession.ts
git -C $T diff --numstat HEAD
state "at 16237d748, the session file"
three r-08-before-the-repair
git -C $T show HEAD:$P/residency/candidateArmSession.ts > $T/$P/residency/candidateArmSession.ts
state "restored"
```

r-04-sets.mjs
```js
// For each log: the tests that failed by name with their messages, against the set the form names.
import { existsSync, readFileSync } from "node:fs";
const R = "D:/wt-data/lwin-bgate-1224/r/";
const base = "A1 A2 A3 A4 V1 V3 V4 V6 V7 V8 V13 V15 V16 V19".split(" ");
const want = {
  "r-07-base": [...base, "U1", "U2"], "r-08-before-the-repair": ["V20a", "V20b"],
  "r-1x-M1": base, "r-1x-M2": "A1 A2 A3 A4 V1 V3 V4 V7 V8 V15 V16 V19".split(" "), "r-1x-M5": ["A4"], "r-1x-M7": ["V7"], "r-1x-M12": ["V6"], "r-1x-M14": ["V19"],
  "r-1x-M19": ["V18"], "r-1x-OBS": [], "r-1x-M20": ["V20a"], "r-1x-M21": ["V20b"],
};
const strip = (t) => t.replace(/\x1b\[[0-9;]*m/g, "");
const name = (l) => { const m = l.match(/view shown, (V\d+[ab]?|A\d)/); if (m) return m[1]; if (/coverContains compares whole cells/.test(l)) return "U1"; if (/coverContains answers false for a shown box/.test(l)) return "U2"; return "OTHER " + l.trim().slice(0, 160); };
for (const [log, named] of Object.entries(want)) {
  if (!existsSync(R + log + ".log")) { console.log("ABSENT " + log); continue; }
  const L = strip(readFileSync(R + log + ".log", "utf8")).split("\n");
  const red = [...new Set(L.filter((l) => /^\s*(×|✗)/.test(l)).map(name))].sort();
  const green = new Set(L.filter((l) => /^\s*✓/.test(l)).map(name));
  const missing = named.filter((n) => !red.includes(n));
  const beyond = red.filter((n) => !named.includes(n));
  console.log("== " + log + " " + L.filter((l) => l.startsWith("rc=")).join(" ") + " red " + red.length + ": " + red.join(" "));
  console.log((missing.length === 0 ? "NAMED ALL RED" : "NAMED NOT RED " + missing.join(" ")) + " | beyond the named: " + (beyond.join(" ") || "none") + " | V18 " + (red.includes("V18") ? "red" : green.has("V18") ? "green" : "not seen"));
  let cur = null;
  const seen = new Set();
  for (const l of L) { if (/^\s*FAIL /.test(l)) cur = name(l); else if (/^\s*(AssertionError|TypeError|Error|ReferenceError):/.test(l) && cur !== null) { if (!seen.has(cur)) console.log("   " + cur + " | " + l.trim().slice(0, 170)); seen.add(cur); cur = null; } }
  console.log("   " + L.filter((l) => /^\s*(Test Files|Tests) /.test(l)).map((l) => l.trim().replace(/\s+/g, " ")).join(" ; "));
}
```

r-14-worker-logs.mjs
```js
// The worker's own logs, read again: exit line, tests that failed by name, totals.
import { readFileSync, readdirSync } from "node:fs";
const D = "D:/wt-data/lwin-build-1224/w/";
for (const f of readdirSync(D).filter((x) => /^w-(05|07|10|16|17|18|21|32|33|34|36|37|38|39|40)-.*\.log$/.test(x) || /^w-(05|07|10|16)-/.test(x)).sort()) {
  const t = readFileSync(D + f, "utf8").replace(/\x1b\[[0-9;]*m/g, "");
  const L = t.split("\n");
  const red = [...new Set(L.filter((l) => /^\s*(×|✗)/.test(l)).map((l) => (l.match(/view shown, (V\d+[ab]?|A\d)/) ?? [null, /coverContains compares/.test(l) ? "U1" : /coverContains answers/.test(l) ? "U2" : "OTHER"])[1]))].sort();
  console.log(f + " | " + (L.filter((l) => /^\s*(rc|exit)[ =]/i.test(l)).at(-1) ?? "last: " + L.filter((l) => l.trim() !== "").at(-1)?.slice(0, 120)) + " | red " + red.join(" ") + " | " + (L.filter((l) => /^\s*Tests /.test(l)).at(-1) ?? "").trim());
}
```

# The end state

`bash D:/wt-data/tools/floor.sh`:
```
/c above floor
/d above floor
rc=0
```
`git -C D:/wt/lwin-build-1224 status --porcelain`: empty (0 lines). `rev-parse HEAD`: 0583e0a42b18f7b5d6fe4695cee23233651511b8. `diff --exit-code HEAD`: exit 0. The largest of my logs is 1165269 bytes. Nothing of mine still runs, and I removed nothing.

REPORT PATH: state/consults/gates/2026-12-24-a-larger-window-the-line-reads-the-view-shown-build-gate-reviewer.md

No call was refused.

---

*Filed by the custodian: the reviewer's build gate of the larger window at the repaired head, whole (ADV-2026-12-24-07 item 5), as it arrived (41793 bytes, sha256 58a6251a9bac9019924c5c665d6216a8e2ecf915ad56405f3b60407bcd942959). The architect's narrow read at the same head, with a verdict, runs now and has this report beside it; notes N3 and N4 are put to it.*
