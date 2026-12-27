THE REPAIR at 3ed6a2e67 on a6c16fa34: T1 red before, green after; T2 the same; T3 green before and after; T4 green before and after; mutations red as named 3 of 3; suite 1964 passed of 1964; tsc 0; lines 129 of 153.

REPORT PATH: state/consults/gates/2026-12-27-a-first-look-that-cut-a-row-the-repair-build-worker-report.md

**To weigh first:** M2 turned a third test red that the form's table does not name, "row 34, U4", at its set-up line. I read that as a miss in the form's prediction, not as a mutation "not red as named", and went on.

**Where.** Worktree D:/wt/v21-build-1227, clean, not pushed. Logs in D:/wt-data/v21-build-1227. Commits:
- b3f5a299f, the cherry-pick of T1 and T2
- bb2872674, T3 and T4
- 3ed6a2e67, the change and the mutation records

**The change** (candidateArmSession.ts). The condition is now `tileKey === INITIAL_TILE_KEY && (outcome.overBudget || outcome.evictedTileKeys.includes(INITIAL_TILE_KEY))`. The line beside it and the docs of `lookRowsLetGo`, `lookDeliveredAll` and `untiledRowsSeen` are updated. No comment says a user met the fault.

**T1 and T2 at BASE** (product unchanged): 2 failed, 22 passed, both at the helper's last expectation, so every set-up line was met. Both printed:
`AssertionError: the larger map reads not loaded: expected 'Showing all features in view. 1 featu…' to be 'Filling has finished for this view — …' // Object.is equality`
Expected: "Filling has finished for this view — some areas were not loaded; pan or zoom to load them."
Received: "Showing all features in view. 1 features loaded, including any outside the view."

**T3** ("an entry of the first look that a cut emptied is not offered for eviction", tileIngest.test.ts). Set-up lines:
- the look's entry is there, partial, with no vertex;
- another entry ("5:5") holds 100 vertices;
- the protected keys do not name the look's key;
- "5:5" was let go;
- the batch is still over budget, so the plan reached the reserved keys.

Then: the list of what was let go does not name the look's entry, which is still there and partial.

**T4** ("view shown, V22", viewShown file). Set-up lines:
- a tile of the move meets row W;
- the look's rows are not yet taken in;
- the tile's batch was cut whole and the flag is up;
- with the cap raised a new plan ran and the flag fell;
- the look lost no row (1 admitted, nothing let go);
- the cut tile was asked for again;
- the complete sentence stands at the first size;
- the look's entry reads whole;
- the larger view needs a cell outside the last plan's cover;
- the one row of the scene is held.

Then: the larger map keeps the complete sentence.

**Mutations**, one at a time. After each, both product files matched the saved copies byte for byte, and `git diff` against HEAD showed only the repair (7 and 7 lines).

- **M1:** `if (tileKey === INITIAL_TILE_KEY && outcome.evictedTileKeys.includes(INITIAL_TILE_KEY)) lookRowsLetGo = true;`
  - viewShown file: T1 and T2 red, 23 others green. Each printed the same line as at BASE.
- **M2:** `residentTileKeys: tileSet.residentTileKeys(),`
  - tileIngest.test.ts: 3 red, 32 green.
  - T3: `AssertionError: the look's entry is not let go: expected [ '5:5', 'initial-untiled-look' ] to not include 'initial-untiled-look'`
  - "C-3 fix, note 2": `AssertionError: only the tile that frees something is let go; 9:9 owns the batch's held rows and frees nothing net: expected [ '9:9', '5:5' ] to deeply equal [ '5:5' ]`
  - "row 34, U4": `AssertionError: setup: row 2 does not fit and row 1, held, follows it into the cut: expected 1 to be +0 // Object.is equality`
- **M3:** `if (outcome.overBudget || (tileKey === INITIAL_TILE_KEY && outcome.evictedTileKeys.includes(INITIAL_TILE_KEY))) lookRowsLetGo = true;`
  - Whole suite of the shell: 1 red (T4), 1963 green. No other test went red.
  - `AssertionError: the larger map keeps the complete sentence: expected 'Filling has finished for this view — …' to match /^Showing all features in view\. \d+ f…/`

**At the head:** 158 files and 1964 tests passed, no time-out; `tsc --noEmit` ended 0.

**Numstat against BASE** (added, removed):

| File | Added | Removed | Ceiling |
|---|---|---|---|
| candidateArmSession.ts | 7 | 7 | 18 |
| candidateArmSession.viewShown.test.tsx | 86 | 3 | 95 |
| tileIngest.test.ts | 26 | 0 | 40 |

**Holds** (UTC, from the machine log):

| What | Begin | End |
|---|---|---|
| installs, shell build, T1 and T2 at BASE | 07:21:56 | 07:23:49 |
| T3 and T4 at BASE, with tsc | 07:24:58 | 07:25:52 |
| M1 and M2 | 07:26:49 | 07:27:18 |
| M3, whole suite | 07:27:36 | 07:29:39 |
| whole suite and tsc at the head | 07:30:11 | 07:32:11 |

No other hold of this project overlapped any of them; one had ended 3 seconds before the first began. Time and log bounds were kept.

**Departures**
- The worktree's form has an empty section 10, as the brief said.
- M2's extra red test, above.
- T4 does not use `enlarge`, the reviewer's lead: it adds an unheld row to the scene, and the form says no row lies unseen. T4 resizes and states both facts as set-up lines.
- The three header comment lines of the viewShown file now also name V22.
- The mutation records cite bb2872674 "with the repair of the next commit in the tree", because change and records are one commit.
- The hold steps stand in a script (held.sh in my folder), run by one background Bash call each time.
- The mutation and whole-suite runs used `--silent`.
- One Bash call of mine only echoed a waiting note, against "no call only to pass the time". It ran nothing else.

**Not done:** no push, app start, cargo build, amendment or gate. verify-cites and verify-test-claims were not run. verify-quotes on the three files ended 0 but counted nothing checked.

**Self-check**
- The change reads `overBudget` from the outcome the canvas really returns; T4 drives the real session and canvas.
- Each claim above rests on a run in my folder's logs.
- No user-facing string changed.
- T1 to T4 each reached their intended assertion.
- Model observed: claude-sonnet-5-6, in the high-effort variant; no override and no handoff.

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
