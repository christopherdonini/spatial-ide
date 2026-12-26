V0.2 TWIN 6 BUILD: PUBLISHED bd8c9d90675ed2b9d2ba2a57d197becc8fddaf21; base 6e7ac25ee; commits 2; files 6; lines added plus removed 203, product 37, tests 166; the 17 rows as read yes; R1 red as named yes; vitest exit 0, tsc exit 0, verify exit 0; mutations run 4 of 4, red as named 4 of 4; the tests as main's but for the named lines yes; product lines as main's yes; cites 0 failures (exit 0), quotes 0 checked (exit 0), test-claims 998 passed (exit 0), verify-mutation 6 new tests recorded (exit 0); no string changed yes

**Commits** (remote head equals local head; status empty; no pull request opened)
- `6442eab6a688d4514eca010dc9488023f6727ee0` fix: shell: after a Cancel, a move fills the view, on release/v0.2 (twin-v0-2-after-a-cancel-a-move-fills-the-view)
- `bd8c9d90675ed2b9d2ba2a57d197becc8fddaf21` docs: shell: the recorded mutations of the tests on a tile stopped by a Cancel, on release/v0.2

**Ground.** HEAD was the base and status empty.
- Facts of §0 as read:
  1. `relinquishFill` has no `cancelViewportDebounce()`, and ADR-028 lacks that note.
  2. No `toldLoadFailures` in the session.
  3. `setOverBudget(false)` only drains the queue, so there is no second plan. `ingestTileBatch` adds the whole `batch.totalVertices`.
  4. Any `outcome.overBudget` calls `setOverBudget(true)` in `ingestAndMaybeEstablishFrame`.
  5. The first-load move repair is not there: the first look's end skips on `relinquishClearPending`.
- Rows of §2.2, all as stated:

| Row | Symbol that shows it |
|---|---|
| 1 | `relinquishFill`, the `cancelledInFlight` loop |
| 2 | `onTerminal` |
| 3 | `onTerminal`, `reissueUnrestricted` |
| 4 | `isTileWhole` in `isFillComplete` and in the `isTileResident` accessor |
| 5 | `isTilePartial` / `isTileCutShort` |
| 6 | F12's OBSERVED line stands before its RECORDED line |
| 7 | the fit block in `ingestAndMaybeEstablishFrame` and its comment |
| 8 | `viewShown` tests `hasPlanned` |
| 9 | `setOverBudget(true)` at a batch; `ingestTileBatch` |
| 10 | `anyPartialInView` and its call are the same as at 76b7c9c41, by diff |
| 11 | `markTilePartial` callers: `onTileSuperseded` (budget), first look's row limit |
| 12 | `relinquishFill` |
| 13 | `setOverBudget` |
| 14 | `onTerminal` calls `logSessionEvent` only |
| 15 | `reissueUnrestricted` (its "one start of four" is a run fact, not read from code) |
| 16 | `cap` 24, and 20 in F7 |
| 17 | ADR-028 lacks main's four later notes |

**Numstat against §7** (added plus removed)

| File (under `frontends/shell/src/`) | Count | At most |
|---|---|---|
| `residency/candidateArmSession.ts` | 31 (11+20), 2 of code | 36 |
| `canvas/tileResidentSet.ts` | 2 | 3 |
| `canvas/WorkingCanvas.tsx` | 2 | 3 |
| `streaming/tileViewportStreamManager.ts` | 2 | 3 |
| Product | 37 | 45 |
| `residency/candidateArmSession.failedTile.test.tsx` | 131 (128+3) | 160 |
| `residency/candidateArmSession.test.ts` | 35 (24+11) | 45 |
| Tests | 166 | 205 (stop at 230) |

In all: 203 lines, 6 files.

**Comparisons**
- **Product:** all four files SAME as pull request 496's changed lines (31, 2, 2, 2). The surroundings at `tilesEndedShort.clear()` differ only in context, not in a changed line.
- **Tests, before commit 1:**
  - SAME: the added helpers (`upToSix`, `answerAll`, `press`, `expectFilled`) with the describe's opening; `armSessionWithOutstandingTileWork`; the comment in "relinquished is never settled" and that whole test.
  - DIFFERENT only in OBSERVED placeholder lines: K1, K2, K3, F12 and the renamed test. F12's RECORDED line is main's; its placeholder keeps the branch's order.
  - K4: also `cap.value = 20;`.
  - K5: also `expect(rig.queries(T), "the move after the first Cancel asks for T again: two queries").toBe(2);`.
  - Header: compared with the base, since main has no such sentence. "and 20 in F7 alone" became "and 20 in F7 and K4 alone".

**R0.** `npm ci` in both folders and the shell's `npm run build` exited 0 before any test was added. Status empty, no lockfile changed.

**R1** (four product files at the base, both changed test files): 5 failed, 108 passed. Red exactly K1, K2, K3, K5 and the renamed test; K4 and F12 green. Each red one fails at a claim line. Messages from the run:
- K1: `AssertionError: no over-budget status over the run: expected [ { …(5) }, { …(5) } ] to deeply equal []`
- K2: `AssertionError: the status line says the view is complete: expected 'Showing 3 features — parts of this vi…' to match /^Showing all features in view\. \d+ f…/`
- K3: `AssertionError: no over-budget status on the way back: expected [ { …(5) } ] to deeply equal []`
- K5: `AssertionError: no over-budget status over the run: expected [ { …(5) }, { …(5) }, { …(5) }, …(1) ] to deeply equal []`
- Renamed: `AssertionError: expected "vi.fn()" to not be called at all, but actually been called 3 times`

**R3.** All ran at 6442eab6a, on six files (both changed ones; `lostRows`, `fitAfterMove`, `candidateArmSession.viewShown`, `App.viewShown`), 158 tests each. Each was reverted by `git checkout`, and status was empty after each. Every red is at a claim line, and no red fell outside the form's table.

| Mutation and changed lines | Red | Messages (first line) |
|---|---|---|
| KA: `-tilesEndedShort.add(tileKey);` `+canvas?.markTilePartial(tileKey);` | K1, K2, K3, K5, F12, renamed (6) | K1, K2, K3, K5 and renamed as in R1; F12 `the failure sentence: expected 'Showing 3 features — parts of this vi…' to be 'Filling has finished for this view, b…' // Object.is equality` |
| KB: `-tilesEndedShort.add(tileKey);` | K1, K2, K3, K5, renamed (5) | K1 `the queries for T: expected 1 to be 2`; K2 `two queries for T after the move, before it is answered: expected 1 to be 2`; K3 `two queries for T: expected 1 to be 2`; K5, at the new line, `the move after the first Cancel asks for T again: two queries: expected 1 to be 2`; renamed `the plan asks for the stopped tiles and for no other: expected [] to deeply equal [ '0:0', '0:1', '0:2' ]` |
| KC: `+tilesEndedShort.clear();` after `failedCoveringTerminals.clear();` in `handleViewportChange` | K3, F8, F9 (3) | K3 `two queries for T: expected 1 to be 2`; F8 `the return to S asks for T again: two queries: expected 1 to be 2`; F9 `the status line says some areas were not loaded: expected 'Showing all features in view. 3 featu…' to be 'Filling has finished for this view — …'` |
| KD: `+canvas?.markTileComplete(tileKey);` after the add | K4 (1) | `an over-budget event after the move: expected 0 to be greater than 0` |

The 13 OBSERVED lines in commit 2 were written by script from these reports, at 6442eab6a.

**R2 and R4 at bd8c9d906**, all in one hold, status empty before and after:

| Command | Exit | Summary | Begin and end (UTC) | Log |
|---|---|---|---|---|
| `npx vitest run` on the six files | 0 | 6 files, 158 passed | 13:11:16 to 13:11:51 | `w-31-r2.log` |
| `npx vitest run` | 0 | 129 files, 1646 passed | 13:11:51 to 13:12:57 | `w-32-vitest.log` |
| `npx tsc --noEmit` | 0 | empty log | | `w-33-tsc.log` |
| `npm run verify` | 0 | 129 files, 1646 passed | 13:13:07 to 13:15:42 | `w-34-verify.log` |

No notices test ran past its limit. The logs are in `D:/wt-data/twin6-build-1226/w/`.

**R5**, each in the foreground:
- `verify-cites`: PASS over 3910 files, 265 loose references advised.
- `verify-quotes` on the six changed files (absolute paths): PASS, 0 checked.
- `verify-test-claims`: PASS, 998 claimed tests in 302 files.
- `verify-mutation --base <base> --head bd8c9d906`: PASS, 6 new tests. This checks that a mutation is recorded; it is not an observation.

**Step 10.** `git diff --check` exit 0. No lockfile, workflow, Rust, Cargo or `capabilities/` file in the diff. No conflict marker. The only product lines that are not pure comment lines are the one statement and two lines whose trailing comment alone changed. No string a person reads changed. No merge commit in the range.

**§8, each sight: seen or not**
- Last form's list:
  - 2 (merge or other base): no, two commits on the base.
  - 3 (protocol literal) and 4 (strings): no, by the diff.
  - 5 (dependency, lockfile, workflow, Rust): no.
  - 11 (test differs beyond §4.1): no, by the comparisons.
  - 12 (copied or misdated OBSERVED): no.
  - 13 (marker, driver, log, fixture): no, six source files only.
  - 15 (unruled words): no, none touched.
  - 16 (tag or release notes): no.
  - 17 and 18 (claims): no such words added.
- This form:
  - 1 (other change of main): no.
  - 2 (other product line or second statement): no.
  - 3 (budget line or standing Cancel button after a press): not seen in K1 and K2 for the line. The button was not observed, because the app was not run.
  - 4 (complete over a stopped tile): no, K3.
  - 5 (latch, drain, `anyPartialInView`, budget mark): no, unchanged; K4.
  - 6 (unnamed test edit, K4 cap, K5 counting): no. The K4 line is there, and K5's red under KB is at a claim line.
  - 7 (ADR note): no, ADR-028 is not touched.
  - 8 (pointer to item 115 left): all still there, as expected until the words commit.
  - 9 (pull request body): none opened.
  - 10 (unlisted sentence change): none found. Orders not covered by a test were not run.
  - 11 (file outside the table): no.

**Clause table for the note of §2.5** (from the code at the head, by symbol)

| Clause | True? |
|---|---|
| Trigger: at most three asked, rest held, budget line, also within budget | yes, at the base: `MAX_IN_FLIGHT_TILE_STREAMS`, `drainQueueIfRoom`, R1 |
| "met Amendment 3's first reopen condition" | the condition is in the branch's ADR; that it was met is a ruling, not something code shows |
| stopped tile kept in the record beside failed ones; no canvas mark | yes, `relinquishFill`, `onTerminal` |
| a plan whose view covers it asks again | yes, within the queue, the cover bound and a standing latch (`onCameraChange`) |
| no covering view reads complete before a clean end or a new first look | yes, `isFillComplete`, `isTileWhole`, `reissueUnrestricted` |
| after a Cancel alone no later plan sets the latch | yes, K1, K2, K5 |
| Amendment 2 (a) holds of how such a plan asks; which views are planned unchanged | yes |
| supersedes the latch paragraphs of the two 2026-12-22 notes | yes: marks come from a trimmed batch, the budget stop, or the first look |
| first look still marked at its row limit, latch does not count it | yes, `INITIAL_TILE_KEY`, `anyPartialInView` |
| what does not change | yes, by the diff; K4 |
| a budget-cut tile sets the latch until a clean uncut stream | yes, `anyPartialInView`, `markTileComplete` (eviction or a supersede also removes the mark) |
| "without headroom nothing new is asked for" | only where the latch already stands at the plan. `onCameraChange` reads the earlier flag, so a first plan that meets the cut tile with the latch down can still issue up to three. By reading, not run |
| the node holds it | yes, the id is in main's `governance/PLAN.yaml` |
| held rows counted again, so a reload can be cut | yes, `ingestTileBatch` |
| a press while a view waits does not stop that plan | yes; the 2026-12-23 note says it |
| "asks for every tile its view lacks, as any plan does" (in the form's proposed whole text) | too wide. The form's own table says the committed words are "asks for its tiles as any other plan does", but the whole text below it still has the wide words. For the advisor |
| a move with no frame is not planned if its wait ends first | yes, `no-frame`, `relinquishClearPending` |
| Consequences and Reopen | no wire change by the diff; Amendment 3's consequence 5 is there; Reopen is a condition, not a code claim |

**Item 115 and the six pointers.** All stand, unedited, where the form names them:
- `KNOWN-LIMITATIONS.md` item 115, with its column-0 line and source comment (item 116 has its own line).
- Item 7's "In v0.2.0" paragraph and comment.
- Item 39's paragraph and comment.
- Item 68's sentence and comment.
- Item 97's sentence and comment.
- The `QUICKSTART.md` status-bar sentence.
- The `MANUAL-WALKTHROUGH.md` row L3 note.

`README.md` has no "item 115". With the change, item 115 and these pointers describe a fault the code no longer has. A press inside the wait is the remaining case the item's comment names.

**Holds and floor.** Four shared holds (`m-01` to `m-04`), each with its MACHINE_HOLD and MACHINE_RELEASED line, affinity FFFF. The first waited behind earlier SpatialIDE requests. The floor held at every check: the start, inside each hold, after R0, R1, R3 and R4, and after the push. No exit 95 to 99.

**Departures and points readable two ways**
- One call I made while the R2/R4 run was in the background did nothing (`echo noop >/dev/null; true`). That breaks "no call whose only purpose is to pass the time". Nothing read or touched the run.
- Both commit messages also end with the harness's `Claude-Session:` line, after the Co-Authored-By trailer the brief gave.
- The TMP/TEMP prefix was exported at the head of each run script, not written before each command. No cargo ran.
- "Those of twin 5" was read as both `viewShown` test files.
- The clause-table points above on headroom and on the form's two wordings.

**Pre-gate self-check.**
- **Cross-module:** the record is read through the manager's existing `isTileResident` accessor in `onCameraChange`. K1 to K5 drive the real session, manager and `WorkingCanvas`.
- **Completion claims:** each rests on a run or diff above.
- **User-facing messages:** none changed.
- **Required tests:** each reaches its claim assertion under the mutations.
- **Callers:** no new callback, option or public item.
- **Model:** Claude Sonnet 5.6, no override known; no context handoff; no usage figures.

REPORT PATH: state/consults/gates/2026-12-26-v0-2-twin-6-after-a-cancel-a-move-fills-the-view-build-worker-report.md

No call was refused.

---

The custodian's note, not the worker's words: filed as handed back, unchanged. The custodian compared by command the head, the published branch, the empty status, the sizes per file, the four product files' changed lines with those of pull request 496, the printed totals of the runs, and the red tests and messages of the four mutations, and ran the check of the recorded mutations again: each as the report says.


