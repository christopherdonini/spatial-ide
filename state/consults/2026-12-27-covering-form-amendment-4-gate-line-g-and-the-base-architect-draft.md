DRAFT: covering form, Amendment 4: settlement does not count; places changed 14; tests added 1; places the repair makes untrue 4; ceilings passed 2.

Everything here is by reading. I ran no test, script or byte count. "The repair" is the repair of an area cut at the render budget, read at 1966876b. Of the 4 places, one is untrue (section 2.7) and three are incomplete (answer 5).

## 1. The amendment, ready to append

Append what stands between the two marker lines, without them. Two blanks, `<bytes>` and `<sha256>`, are for the custodian's script.

=== BEGIN ===

### Amendment 4, 2026-12-27 (class 9, before any code of the session; gate line G and P-B's base)

By ADV-2026-12-26-62 item 5, section 9 of `governance/forms/frontends/AN-AREA-CUT-AT-THE-RENDER-BUDGET-IS-ASKED-FOR-AGAIN-FULL-PREREGISTRATION.md` (below: the repair), and answer 10 of `state/consults/gates/2026-12-27-an-area-cut-at-the-render-budget-is-asked-for-again-build-gate-architect.md`.

- **Gate line G, in the words of the repair's form:** *of this piece and the covering piece, the one that merges second settles the covering piece's share of the protected sum: its rows do not count, or give way to a cut area in view, or the gap is declared with figures. The second does not merge without it.* This piece is the second, because its base holds the repair.
- **The fact.** The repair lowers the over-budget latch at a plan while the vertices of the protected tiles stay under nine tenths of the render budget. §2.3 puts the unplaced rows' key among the protected keys at every plan, with up to 1,000,000 of the 2,000,000 vertices. Counted there, they would weigh on every view, and with a large first look the latch would stay up as before the repair.
- **The settlement: the rows do not count.** They stay protected and still take room. Only the sum that the latch compares leaves them out. Giving way is not taken: it breaks C2, and rows let go would make the statement due again. Declaring the gap alone is not taken: it would bring back most of the fault the repair removes.
- **How to read the blocks:** as in Amendment 1. Each OLD stands once in the text that Amendment 2 leaves, 54149 bytes, and NEW stands in its place. With all of them made, the sections above are <bytes> bytes, sha256 <sha256>.
- **The base** is named by a record line appended under this amendment once the commit exists, and before any code of the session.
- **What the build gates read before the base.** Main was taken in after P-A's last gate. Those merges lie outside `<P-B's base>...<head>`. The build gates read them for the lines where the branch differs from main.
- **LB7** (Amendment 3) is this piece's: the piece it waited for has merged. Its mutation: `tellLoadFailure(terminal);` put into the terminal of `issueUnplacedRows()`.
- **Amendment 2's bullet on `protocol/skp/SKP-V0.md`** names P-A's entry by a number that has since moved. Read it as P-A's own entry at the base.
- **No string** is added or changed.

**Z1**, the head, Base

OLD
```
*P-B's base* is one commit: P-A's last commit, made after the branch has taken in a main that holds the B and C repair, lead A's repair, pull request 466 and row 34's choice 1. The first amendment names it before any code.
```
NEW
```
*P-B's base* is one commit on the branch of pull request 474: the one by which that branch takes in a main that holds the repair of an area cut at the render budget. That main also holds the B and C repair, lead A's repair, pull request 466 and row 34's choice 1. The record line under Amendment 4 names it by its full id before any code.
```

**Z2**, §2.3, `WorkingCanvas.tsx`

OLD
```
`applyTileViewportContext` adds the key to its extra protected keys on every call. The session's call is unchanged.
```
NEW
```
`applyTileViewportContext` adds the key to its extra protected keys on every call. The session's call is unchanged. The sum it compares for the over-budget latch leaves this key out: `protectedVertices` is given the resident keys without it, and its signature does not change. The rows still take room and are still never let go for room. Each comment that calls that sum the sum of all protected tiles says so in the same commit: in this file, at `HEADROOM_REFETCH_FRACTION` in `limits.ts`, at `traceViewBudget` in `diagnostics/renderTrace.ts`, and at the call in the session.
```

**Z3**, §2.6, row 5 (ADV-2026-12-24-32; both build gates read this row)

OLD
```
| 5 | a tile, the look or the statement failed |
```
NEW
```
| 5 | a tile or the statement failed |
```

**Z4**, §2.7

OLD
```
exports and bundles; the over-budget latch;
```
NEW
```
exports and bundles; the over-budget latch, but that its sum leaves the unplaced rows out (§2.3);
```

**Z5**, §2.10

OLD
```
This form holds no text of it.
```
NEW
```
This form holds no text of it. The note names the note of the repair of an area cut at the render budget, and says that the unplaced rows are protected but left out of the sum by which that note lowers the latch.
```

**Z6**, §4, the session's tests

OLD
```
| S20 | `a tile refused for want of a connection after the statement gave way reads as areas not loaded and is asked for again at the next plan` | red at the ask |
```
NEW
```
| S20 | `a tile refused for want of a connection after the statement gave way reads as areas not loaded and is asked for again at the next plan` | red at the ask |
| S21 | `a cut tile in view is asked for again while the unplaced rows are held, and those rows stay` | red at its set-up: the statement is never asked for |
```

**Z7**, §4, the set-ups

OLD
```
In a second part it is refused once and then served: the complete sentence comes with no further plan.
```
NEW
```
In a second part it is refused once and then served: the complete sentence comes with no further plan.
- S21: the budget is lowered to 40 vertices, so the declared part is 36, and the share to 20. Every row has 4 vertices; the look has one row. The first plan covers A, T and V. V ends empty; A sends six rows and ends; T sends four, three fit, and T is cut. The statement is asked for at that rest and is held. The map moves inside V, whose tiles are whole: the latch goes down and no tile is asked for. The statement then sends five rows, A is let go, and it ends with a count of zero and no limit: the complete sentence stands. The map moves over A and T: both are asked for. A answers first with its six rows, one fits, and A is cut; T sends its four again and is cut at the fourth: the latch is up and the budget line stands at rest. The map moves inside T. There the look and T hold 16 and the five rows 20. T is asked for, its third query. It sends its four rows and ends. Asserted: three queries for T; its four rows held; the five unplaced rows held at each step after they came; one statement in all; the complete sentence, with no further move.
```

**Z8**, §4, the mutations

OLD
```
| M39 | the log line on giving way never written | S18 |
```
NEW
```
| M39 | the log line on giving way never written | S18 |
| M40 | the unplaced rows' key left in the sum that the over-budget latch compares | S21 |
```

**Z9**, §5, the first invalidator

OLD
```
- the probe of §6 finds more existing tests to change than §7 allows;
```
NEW
```
- the probe of §6 finds more existing tests to change than §7 allows, beyond two files that came to main after §7 was written: `candidateArmSession.cutArea.test.tsx`, which needs the shared default answer, and `candidateArmSession.loadFailed.test.ts`, which LB7 goes into;
```

**Z10**, §5, the gap on held rows

OLD
```
- the held rows count against the render budget, so a tile in view may be cut while such rows outside the view stay;
```
NEW
```
- the held rows count against the render budget, so a tile in view may be cut while such rows outside the view stay. While the tiles of the view and the look hold less than the declared part of the budget, such a tile is asked for again once at each plan. It takes what room there is and can be cut again, and the budget line then stands after that move. Where the look and the held rows leave no room, zooming in does not fill it for as long as the view meets the look. Nothing is asked for at rest because of it;
```

**Z11**, §5, the gap on the statement cut again

OLD
```
- in a view whose own tiles fill the budget, the statement is read and cut again after each camera change;
```
NEW
```
- where the tiles of the view and the look leave less room than the statement's rows need, the statement is read and cut again after each camera change whose tiles end with the over-budget flag down;
```

**Z12**, §6, before the build gates

OLD
```
the 39 mutations;
```
NEW
```
the 40 mutations and LB7's;
```

**Z13**, §8

OLD
```
13. The pull request made ready before every line of §9's last list is met.
```
NEW
```
13. The pull request made ready before every line of §9's last list is met.
14. The unplaced rows counted in the sum that the over-budget latch compares, or let go to make room for a cut tile.
```

**Z14**, §9, before the pull request leaves draft

OLD
```
- the new suite is green on both files, from a real code 6 frame;
```
NEW
```
- the new suite is green on both files, from a real code 6 frame;
- gate line G is met by "its rows do not count": S21 green at the head, and M40 seen red;
```

**Read again and unchanged:** §2.4; S7 and S17; C8; P3; Q4; the gap on a queue stalled over budget; the gap on sentences that stand for rows outside the view.

**Size, against §7's ceilings.** Product: 14 to 18 lines more and one file, `renderTrace.ts`: about 505 of 520 lines, 13 files. Tests: 80 to 95 lines more and two existing files: about 2,290 to 2,370, and what Amendment 1 added; the ceiling of 2,200 is passed, as Amendment 2 said. Files: 48 against 46. Both are class 8, recorded in the closing amendment, and §7 is not edited.

=== END ===

**Before the commit:** line G's words above are my byte copy from section 9 of the repair's form, without its bold lead-in. Compare them by script.

## 2. The settlement

"Does not count" stands; my reading does not show it wrong. The code can carry it in one place. `applyTileViewportContext` calls `protectedVertices(tileSet.residentTileKeys(), ...)`, and leaving the key out of that list is enough. The key stays in the protection set, so eviction does not change.

What a user sees on a file whose unplaced rows, with the first look, nearly fill the budget:
1. An area cut in view is asked for again at each pan or zoom and takes what room there is, so the budget line can come back after every move.
2. The rows already drawn for that area stay, and nothing more is asked for while the map is at rest.

Two facts behind that:
- The unplaced rows alone reach at most half the budget. Only together with a large first look do they nearly fill it.
- The cost is one read of the cut area per move, and that read may bring nothing new. It is declared in Z10 and has not been measured.

## 3. The test and the mutation

- **Numbers:** S21 and M40 are the next free ones.
- **Name:** `a cut tile in view is asked for again while the unplaced rows are held, and those rows stay`
- **Place:** `candidateArmSession.unplacedRows.test.tsx`, this form's new session test.
- **Fixture:** the rig and scene of `candidateArmSession.cutArea.test.tsx` at 1966876b (A 7:7, T 7:8, V 7:9; the views `sV`, `sAT`, `s`), plus a statement stream of five rows with no usable box.

| Step | Held: look, A, T, unplaced | Total | Sum without the rows | Sum with them |
|---|---|---|---|---|
| the cut | 4, 24, 12, 0 | 40 | not needed | not needed |
| inside V, statement ended | 4, 0, 12, 20 | 36 | no cut tile in view | no cut tile in view |
| over A and T, both cut | 4, 4, 12, 20 | 40 | not needed | not needed |
| inside T, at the plan | 4, 4, 12, 20 | 40 | 16, below 36: T is asked for | 36, not below 36: nothing asked |
| T ended | 4, 0, 16, 20 | 40 | T is whole | |

- **What it proves:** with the rows held, a plan that begins under the raised latch lowers it and asks for the cut tile. The rows stay, and the view ends complete.
- **What turns it red:** M40. T's third query never comes.
- **Why the detour over A and T:** a plan that begins with the latch down asks for the cut tile before the latch can rise. A shorter test would pass with M40 in place. A must answer before T, or T is served whole.

## 4. The base

The amendment is filed before either piece merges, but the base exists only after the repair has merged and the branch has taken main in. So the hash comes in a later line, appended under Amendment 4 before the first commit of code:

`**P-B's base:** <full commit id>, on the branch of pull request 474, with main at the merge of the repair of an area cut at the render budget, or later. The facts of §0 were read again there, by symbol.`

The second sentence is written only once that reading is done.

**What moves with that base:**
- **Line numbers:** none. The form's sections cite by symbol.
- **Section 2.6, row 5:** a failed first look is no longer recorded among the failed tiles (Z3).
- **LB7:** owed now. The statement's sink must not call `tellLoadFailure`.
- **Section 2.3:** the parameter that row 34's choice 1 added to `ingestTileBatch` is `viewBox`.
- **Section 2.5:** `isFillComplete` also asks `shownViewIsPlanned()`. The clean end of the look now plans the shown view itself, which is the rest point "the end of a plan".
- **After a Cancel before there is a frame,** a move makes no plan, so the statement is not asked for either. That agrees with section 2.5.
- **Section 6:** "Base" in the timed runs now holds the repair. The probe there says how many session tests need the default answer.
- **P-A's gates** still count at P-A's last commit.
- The plan records no code of the session as begun.

## 5. What else the repair makes untrue

- **Section 2.4: none.** The rule reads the manager's flag, and that is still right. The flag is down at more plans, so the price it names is paid more often, still at most once a plan. The second pass over the tiles inside one camera change belongs to the same plan.
- **Section 2.7: untrue.** It declares the over-budget latch unchanged. Z4 has the OLD and NEW.
- **S7: none.** Its views hold no cut tile, and the statement's own cut raises no flag of the manager. S17 stands too.
- **The gaps on the render budget:**
  - The held rows count, so a tile in view may be cut: true but incomplete, Z10.
  - The statement is read and cut again: too narrow, since the look and the flag matter as well, Z11.
  - The statement waits while the queue is stalled over budget: still true.
  - The over-budget and failure sentences may stand for rows outside the view: still true.
- **Section 5's first invalidator with section 7's file list: incomplete.** The repair brings a session test file that section 7 could not know. Its mock takes every query without an area for the first look, so it needs the shared default. Z9.
- **Section 2.6, row 5:** untrue, but by another piece. Z3.

**For the advisor, the note for ADR-028.** The fence of ADV-2026-12-23-35 has no untrue clause that I found, but it does not mention the sum. Proposed insertion, in its paragraph "What it costs a tile", after "That view reads as over the render budget.":

```
These rows are protected but are left out of the sum by which the note on an area cut at the render budget lowers the latch, so such a tile is asked for again at a plan where the view's other protected tiles leave room under that note's declared part.
```

The new fence needs its own byte count and hash, and the title of the repair's note as it lands.

## 6. The estimate

| | Before | This amendment and LB7 | Then | Ceiling |
|---|---|---|---|---|
| Product lines | about 487 | 14 to 18 | about 505 | 520, held narrowly |
| Test lines | 2,210 to 2,275, and Amendment 1's additions | S21 45 to 50; LB7 about 25; the default in `cutArea` 10 to 20 | about 2,290 to 2,370, and those additions | 2,200, passed (already declared) |
| Files | 45 | `renderTrace.ts`, `cutArea.test.tsx`, `loadFailed.test.ts` | 48 | 46, passed by two (new) |

If `loadFailed.test.ts` is already among the five session files section 7 allows, the count is 47 and the ceiling is still passed. Both overruns are class 8, and no budget is edited.

## Files read

**In D:/wt/read-main-b9618b1b:**
- Whole: the covering form with Amendments 1 to 3; the repair's form; the architect's build gate of the repair; ADV-2026-12-26-62; ADV-2026-12-23-35; ADV-2026-12-23-39; the worker's report on main taken into the covering branch (2026-12-26).
- By search or in part: `governance/PLAN.yaml`; ADV-2026-12-24-32; the architect's build gate of the piece on a failed load.

**In D:/wt/read-cutarea-1966876b/frontends/shell/src:**
- Whole: `canvas/limits.ts`, `canvas/tileResidentSet.ts`, `canvas/tileIngest.ts`, `canvas/tileGridConstants.ts`, `residency/candidateArmSession.cutArea.test.tsx`.
- In part: `canvas/WorkingCanvas.tsx`, `residency/candidateArmSession.ts`, `residency/residencyStatus.ts`, `streaming/tileViewportStreamManager.ts`, `diagnostics/renderTrace.ts`.

**Not read:**
- the branch of pull request 474 itself; what I say of it comes from the plan and the worker's report;
- `App.tsx` and `table/tableSource.ts`;
- the other session tests, so the number that need the default is not known;
- ADR-028, docs/01 and docs/08 in this session.

REPORT PATH: state/consults/2026-12-27-covering-form-amendment-4-gate-line-g-and-the-base-architect-draft.md

No call was refused.

---

**Filed by the custodian as the architect gave it, unchanged.**
