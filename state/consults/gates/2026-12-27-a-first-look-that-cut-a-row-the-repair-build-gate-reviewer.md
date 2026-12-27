VERDICT: PASS WITH NOTES — a first look that cut a row, the repair at 3ed6a2e67, reviewer: bounds OK; T1 and T2 red at the base as named yes; mutations 3 of 3 as named, own 2 of 2 caught; suite 1964 passed of 1964, tsc 0; orders walked 15, complete with a row missing 0, exemption lost without a cut 0; C1 may be said C2 may be said C3 may be said; sights clear; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing.

Reviewed: cut/a-first-look-that-cut-a-row-never-counts-as-whole @ 3ed6a2e67a2af4eb4c62ca54bdbed7e574ccc557, the range from a6c16fa342cea5792e50434b0e20355450183542. Text outside fences is paraphrase. Logs are in D:/wt-data/v21-bgate-1227/r. "By reading" means not run.

## 1. Bounds: OK

`node r-01-bounds.mjs` ended 1. The one failed line is a fault of my script, not of the piece (below).

| File | Added | Removed | Ceiling |
|---|---|---|---|
| candidateArmSession.ts | 7 | 7 | 18 |
| candidateArmSession.viewShown.test.tsx | 86 | 3 | 95 |
| tileIngest.test.ts | 26 | 0 | 40 |

- Three files and no fourth; 129 lines of 153.
- **Product code:** the token streams of BASE and HEAD differ in one place, the condition. The addition is an open bracket, `outcome.overBudget ||`, and a close bracket.
- **My fault:** I had typed 5 as the expected number of new tokens; that addition is 6. I did not edit or rerun the script. The diff, read whole, shows the same single code line.
- **Strings:** all 125 in the product file are equal at BASE and HEAD.
- **Tests:** no `skip`, `todo` or `only`. The only lines removed are the three header comment lines. Every code token of both test files at BASE still stands.
- No lockfile, workflow, Rust or `capabilities/` file.
- Commit order: T1 and T2 first, then T3 and T4, then the change. The form's Amendment 1, read at main's commit, names BASE and changes nothing else.

## 2. The term: right

**When an outcome is over budget** (`ingestTileBatch`)
- **With a grid:** owners are read again after eviction. The flag is true only if the rows with no owner exceed the room left. Held rows cost nothing in the trim, so it stops at a row not held.
- **With no grid:** the same, because only rows not held are counted and no admission leaves the total above the cap.
- **One precision:** "not held" is judged after this batch's evictions. A row whose owner was let go for this batch and is then cut counts as cut, and it is truly lost.
- **Repeated ids** could blur this, but by the kernel's own comments no product route opens a file without the uniqueness check.

**The mark**
- **Set** for the first look alone: the test on `INITIAL_TILE_KEY` stands outside the new bracket.
- **Cleared** in `reissueUnrestricted` alone, in the same turn in which the generation is raised.
- **Read** once, at the look's end, for `lookDeliveredAll`.
- **An old look cannot set it for a new one:** `onBatch` drops a batch of an earlier generation before it is taken in.
- **It cannot fall while the running look lacks a cut row:** nothing but a new look clears it.

## 3. Orders

The line's text at a larger map past the planned cells, before and after. All by reading, unless marked.

| Order | Before | After |
|---|---|---|
| 1. Cut in the first batch, entry kept (also with no grid, at an open) | not loaded | same |
| 2. Cut in a middle batch, entry kept | not loaded | same |
| 3. Cut in the last batch, entry kept | not loaded | same |
| 4. Cut whole, entry let go, begun again (T1, T2, run) | **complete** | **not loaded** |
| 5. Cut whole, entry let go, no further batch | **complete** (count zero, no entry) | **not loaded** |
| 6. Cut in part, entry let go, begun again or not | not loaded (count above zero) | same |
| 7. Cut, then Cancel, with a tile frame | stopped; after the next plan, not loaded | same |
| 8. Cut, then Cancel, with no tile frame: the look runs on | stopped, then as 1 to 6 | same, but for 4 and 5 |
| 9. A second look asked for while the first runs | judged by the second alone | same |
| 10. A filter changed after a cut | as 9; the mark falls with the old rows | same |
| 11. A tile's batch cut while the look runs (T4, run) | complete once a new plan has cleared the flag | same |
| 12. The cut row outside every planned cell, entry kept | complete at the first size, not loaded at the larger | same |
| 13. A held row that follows a cut row into the cut | not loaded | same |
| 14. A duplicate of the look whose owner goes later | the entry goes with a count above zero, or reads incomplete | same |
| 15. A batch that cannot be read | the look ends as a poisoned sink, so no exemption | same |

- **An exemption lost with no row cut: none known to me.**
- **Complete with a delivered row missing, after the change: none known to me.**
- **One refinement of order 4:** if tiles have since brought back every cut row, the line still reads "not loaded" after the change, where before it read complete. A row was cut there, so C2 is not touched. The kept entry of orders 1 to 3 already behaves so today.
- **Orders 4 and 5 need the look's emptied entry to go.** I looked for a product caller that does this and found none, as the architect's page says. So no stop of section 5 is met.

## 4. Comments and docs: each true

- **`untiledRowsSeen`:** it counts rows taken in or already held, and leaves out cut rows. A cut of a row not held sets the mark. The undercount is harmless: the count's other readers are the row limit's partial mark and the wording of a failed look before any plan, and neither gives the exemption.
- **`lookRowsLetGo`:** let go or cut; set where a batch is taken in; cleared by `reissueUnrestricted`. True.
- **`lookDeliveredAll`:** never true where the mark is, so never after a cut. True, since the mark is read at the end, after every batch.
- **The line at the condition:** names both cases. True.
- **Test comments:** the recorded messages of M1, M2 and M3 are the ones my runs gave.
- **Sight 4:** no comment says that a user met the fault. The commit message calls it a second guard.

## 5. The tests

- **T1 and T2:** with their helper they are byte for byte those of cf51c31f3, but for the four mutation comment lines. No set-up line was weakened. All stood at BASE and at HEAD.
- **T3 reached the reserved keys.** Entry 5:5 goes, and the 400 incoming vertices are still above the cap of 300. The protected keys do not name the look's key. M2 confirms it: the look's key then joins the list.
- **T4 loses nothing of the look.**
  - The look's push reads not over budget, one row admitted, nothing let go. Its entry reads whole at the end.
  - The tile's cut comes before the look's rows, the flag rises and falls, and the cut tile is asked for again.
  - The scene's one row is held, so no row lies unseen.
- **The seam:** T1, T2 and T4 drive the real session, manager and canvas, so `overBudget` is the member that `pushTileBatch` returns.

## 6. My runs

One hold, 07:38:58Z to 07:44:46Z. Machine check, hold, floor check, job and release each ended 0. Each anchor counted 1 by `grep -c -F`. After each change `git diff --exit-code HEAD` ended 0.

- **BASE's bytes of the session** (blob checked): vitest ended 1; 2 failed, 58 passed. T1 and T2 were red at the helper's last expectation and nowhere else.
- **HEAD:** vitest ended 0; 60 passed.

M1, vitest ended 1, 2 red of 60: T1 and T2, both at the larger map's sentence.
```
if (tileKey === INITIAL_TILE_KEY && outcome.evictedTileKeys.includes(INITIAL_TILE_KEY)) lookRowsLetGo = true;
```
M2, vitest ended 1, 3 red of 60: T3 at the list of what was let go; "C-3 fix, note 2" at its own list; "row 34, U4" at a set-up line.
```
residentTileKeys: tileSet.residentTileKeys(),
```
M3, over src/residency and src/canvas, vitest ended 1, 1 red of 734: T4 at the larger map's sentence. The worker's log shows the same over the whole suite.
```
if (outcome.overBudget || (tileKey === INITIAL_TILE_KEY && outcome.evictedTileKeys.includes(INITIAL_TILE_KEY))) lookRowsLetGo = true;
```
N1, mine: the mark follows the last batch and does not hold. vitest ended 1, 3 red of 60: V20a, T1 and T2, each at the larger map's sentence.
```
if (tileKey === INITIAL_TILE_KEY) lookRowsLetGo = outcome.overBudget || outcome.evictedTileKeys.includes(INITIAL_TILE_KEY);
```
N2, mine: a cut outside the view alone does not count. vitest ended 1, 1 red of 60: T1. So the two variants of V21 are not duplicates of each other.
```
if (tileKey === INITIAL_TILE_KEY && ((outcome.overBudget && outcome.cutOnlyOutsideView !== true) || outcome.evictedTileKeys.includes(INITIAL_TILE_KEY))) lookRowsLetGo = true;
```

**The worker's note on M2 is right.**
- **Why U4 goes red:** tile 0:0 owns row 1, which is also in the look's batch, so letting it go frees nothing net. Without the filter it is let go. Row 1 is then no longer held, and row 2 fits. U4 expects no row admitted and gets 1.
- **Does it matter:** not for any claim. It is the same ground as "C-3 fix, note 2", and neither speaks of an entry of the look. C3 rests on T3.
- **The stop:** M2 is red as named, with one test more. I read the stop of section 5 as not met, so going on was right. The form's table is one name short (D1).

## 7. The whole suite

- **`npx vitest run`:** ended 0, 07:42:14Z to 07:44:23Z. 158 files passed of 158, 1964 tests of 1964. No test ran past its limit, those under src/notices among them.
- **`npx tsc --noEmit`:** ended 0 at 07:44:42Z, no output.

## 8. Claims and sights

- **C1 may be said.** By run for an entry let go and begun again, with the cut outside and inside the view. By reading for an entry that stays and for one not begun again, as the form says itself.
- **C2 may be said.** By run: T4, V2 and V9. That no other honest order loses the exemption is by reading.
- **C3 may be said.** By run: T3 green at HEAD, red under M2.
- **Not claimed:** nothing in the diff says that a user met the fault, that the app cannot reach it, or anything on a drag, a duration or docs/08. The commit message says "by reading".
- **Sight 1:** clear; every test of the base is green.
- **Sight 2:** clear; section 2, and T4 under M3.
- **Sight 3:** clear; byte comparison.
- **Sight 4:** clear.

## 9. Other words

By search, none becomes untrue.
- **KNOWN-LIMITATIONS.md, item 110:** its exemption asks that the map still holds all the rows, which the code now keeps better.
- **ADR-028, the note of 2026-12-24 on the view shown:** it asks that the look's rows are whole. The change brings the code closer to it. No note is needed.
- **The walkthrough:** no row speaks of a first load that was cut and then a larger map.
- **`residencyStatus.ts`,** which names `untiledRowsSeen` beside a failed look: unchanged and still true.

## 10. The human's three shell rules

Not touched. The piece adds no operation or button, so there is no record count to state. It changes no control that scrolling could reach. It opens no tool and moves no map.

## 11. Posture

(a) docs/09: changes nothing.
(b) The data plane's admission of a consumer (ADR-019, ADR-020): changes nothing.
(c) What the page may call, its commands and `capabilities/`: changes nothing.

## Findings

**Correctness: none. Evidence: none. Architecture: none.**

**D1, Documentation, not blocking, before the merge.** The form's table of mutations names two tests for M2; three go red. The form is append-only, so this goes into the closing amendment. The words are not the human's and need no re-gate.

OLD: none, an addition.
NEW
```
- M2 also turns "row 34, U4" red, at its set-up line on the rows admitted. The table of section 4 does not name it. No claim changes: that test, like "C-3 fix, note 2", holds the filter for a tile whose rows the batch carries, and not for an entry of the first look.
```
Clauses, against run r-07-M2:
- "also turns red, at its set-up line": the failing assertion is the one on `rowsAdmitted`.
- "the table does not name it": the M2 row of section 4.
- "a tile whose rows the batch carries": tile 0:0 owns row 1, which is in the batch.

**Suggestion, optional.** Order 5 (cut whole, let go, no further batch) has no test. It is the other order that the term changes. The form declares that it rests on reading, so nothing is owed.

## For the advisor

- D1's one line in the closing amendment.
- The refinement of order 4 in section 3, for information. I ask for no ruling.

**Final porcelain:** empty; HEAD 3ed6a2e67a2af4eb4c62ca54bdbed7e574ccc557; `git diff --exit-code HEAD` ended 0. Nothing of mine still runs.

REPORT PATH: state/consults/gates/2026-12-27-a-first-look-that-cut-a-row-the-repair-build-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
