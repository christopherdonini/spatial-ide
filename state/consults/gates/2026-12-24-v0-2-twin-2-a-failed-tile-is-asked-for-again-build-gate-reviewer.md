VERDICT: PASS WITH NOTES — v0.2 twin 2 at 5615a541d, reviewer: own bounds check FAIL (exit 1 on three lines, each a wrong expectation of my script; every bound holds, see check 1); product lines the piece's yes; R1 red as named yes; mutations and the control 10 of 10 as named; R6 second pair as the table yes; orders tried 20, that end complete with a row missing 0; a failure reaches the over-budget latch no; untrue clauses: the note 0, item 107 0, README 0 (one case outside its sentence, D1), row L5 0, row L6 0; sights clear; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

cut/v0-2-a-failed-tile-is-asked-for-again @ 5615a541d301f35889fdf291fcca11a4df56daca

Paths below are under D:/wt/twin2-1224 (the checkout) or D:/wt-data/twin2-bgate-1224/r (mine). Passages marked verbatim were byte-copied; all else is paraphrase.

## Check 1, bounds (`node .../r/r-01-bounds.mjs`, run once, exit 1, not edited)

Lines that passed:
- HEAD and the merge base are the ones the brief names. No file is outside section 7's table.

| File | Lines | Ceiling |
|---|---|---|
| ADR-028 | 16 | 16 |
| e2e README | 10 | 14 |
| broken-row.mjs | 188 | 188 |
| package.json | 1 | 1 |
| failedTile test | 533 | 560 |
| candidateArmSession.ts | 47 | 49 |
| tileViewportStreamManager.ts | 4 | 4 |
| manual_walkthrough_fixtures.rs | 54 | 56 |
| product | 51 | 53 |
| tests | 776 | 805 |
| words | 26 | 48 |
| in all | 853 | 906 |
| files | 8 | 10 |

- The two files not yet in the range are KNOWN-LIMITATIONS.md and MANUAL-WALKTHROUGH.md. Their words come after this gate.
- No lockfile, workflow, Cargo or capabilities file. The one Rust file is the generator's.
- The protocol literal is skp/0.14 at both, and the `protocol/` tree is equal.
- String literals outside comments: no new one in either product file. One count differs, "Completed" 6 to 7, which is a terminal kind and not a shown string. `residencyStatus.ts` is the same blob at BASE and HEAD.
- Blobs as named: d6bf1f8a0, 945fcbb49 (1604d8fa5 before), 8ad7abdc2, 383bc5c8a. `diff --check` is empty.

The three FAIL lines, each resolved:
1. **Added skip, todo, fails.** I expected a bare `#[ignore]`. The one hit is the generator's `#[ignore = "generates a real file ..."]`, the piece's own line. No skip, todo, fails or only was added.
2. **ADR added bytes: 2307, not 2305.**
3. **ADR added sha256.** I hashed the added bytes with the blank line before the note and the last newline. `node .../r/r-04-note.mjs` (exit 0): without those two newlines the note is 2305 bytes, sha256 6a98d591602d98af4b84b3bc5b358dfe9739d25b2aa04272563e3c1186cc5e08. The added bytes equal the piece's, the old bytes stand first, and the blob equals main's at d03e9ce51.

## Check 2, the piece's lines (`node .../r/r-02-same.mjs`, exit 1 on the README's one ruled sentence)

- **SAME, line for line, in order:** candidateArmSession.ts (47), the manager (4, of which 0 are code), package.json, the generator, broken-row.mjs, ADR-028.
- **DIFF:** e2e README, one line. `r-05-readme.mjs` (exit 0): its head and tail equal main's, and the one sentence is the form's.
- **The new test file against main's d03e9ce51 (`diff`):** two header lines, the hoisted `cap`, the getter, `cap.value = 24;`, `cap.value = 20;` in F7, and 14 OBSERVED lines made new at 7a49ceadc. Some OBSERVED lines stand in another order among themselves. There is no other difference; test names and assertions are equal.

## Check 3, section 2.2 at HEAD, and orders of events

| # | At HEAD | Stands? |
|---|---|---|
| D1 | `ingestTileBatch` projects the resident total plus `batch.totalVertices` | yes; the repair reads no count |
| D2 | `handleViewportChange` makes one plan | yes |
| D3 | `untiledLookGeneration`: 0 hits | yes |
| D4 | `issueEpoch` per tile; no counter, no release. Self-cancelled streams return before `opts.onTerminal` | yes |
| D5 | `onTileRequestIssued`: 0 hits in the shell's src | yes |
| D6 | `residencyStatus.ts` unchanged | yes |
| D7 | `viewportQuery`, `dataPlaneAttach`, `startStream`, then the sink's `onTerminal` | yes |
| D8 | no store words in `e2e/`; `attachOrLaunch` attaches with `launched: false` | yes |
| D9 | every engine fixture symbol the generator calls exists | yes |
| D10 | the file ends at item 103 | yes |
| D11 | `shownViewIsPlanned`: 0 hits | yes |
| D12 | `tilesEndedShort.clear()` stands beside `failedCoveringTerminals.clear()`, after `manager.clearAll()` | yes |
| D13 | no optimiser setting in `engine/src` | yes; the tester's R7a shows rows sent before the failure |

**Orders.** "Run" means one of my runs shows it. "Read" means the code only: I wrote no probe of my own into the tree, since the brief allows only check 5's writes.

1. Failure before any batch: not resident, asked again (run, A3).
2. After one batch (run, F1 and A2).
3. By a lost connection (run, F2).
4. Twice in a row (run, F3).
5. Then a clean end (run, F4).
6. A user's stop during the new ask (run, F12).
7. Out of view and back (run, F8).
8. The new ask refused twice (run, F9).
9. The budget cuts the tile, then its next stream fails (run, F7).
10. A clean end that must not hide another tile's lost row (run, F10).
11. A first look that fails after rows (run, F13).
12. A pan while the failing stream runs: no new ask. The plan clears the older record, then the end adds the key and the failure sentence shows (read).
13. Queue full at the next plan: `lastCoveringTruncated` forbids complete (read).
14. Over a paused view: the tile waits one more pan and `isTileWhole` forbids complete (read).
15. Let go by another tile's ingest: the key stays, asked on return (read).
16. The second fetch is cut by the budget: partial mark and key both stay, over-budget words (read).
17. Filter change while it runs: `clearAll` cancels it as self-cancelled, so no late key is added (read).
18. The first look ends after a tile failed: S1's branch only recomputes the status (read).
19. Cancel with a frame, first look still running: that look is cancelled too, so its end plans nothing (read).
20. The end arrives after a supersede: self-cancelled, never heard (read).

- **At rest on the complete sentence with a delivered row missing: none,** beside those section 9 item 6 names.
- **Asked for without a camera change, or without end: none.** The only asks without a move are the manager's single retry of a refused mint, and the first look's own plan, before which no tile of that generation exists.

## Check 4, the over-budget latch

**No failure reaches it.** `onTerminal` writes `failedCoveringTerminals` and `tilesEndedShort` only. `setOverBudget` has two callers: a trimmed batch in `ingestAndMaybeEstablishFrame`, and `!fits` in `handleViewportChange`. `fits` reads the vertex total and `isTileCutShort`. `relinquishFill` marks no tile whose key stands. Runs: F6 green at HEAD; M4, which marks the canvas instead, turns F6 red with three over-budget statuses; M12 turns F12 red. The second *fetch* near the budget can raise the flag, by its count (item 98), not by the failure.

## Check 5, runs

Three shared holds: m-01 (R1, R2, the ten), m-02 (R6), m-03 (the suite). Each hold command exited 0 and each floor line is above the floor. After every run: porcelain empty, `diff --exit-code HEAD` 0. Before the runs, each anchor counted 1 by `grep -c -F`. Sets compared by `node .../r/r-07-sets.mjs`, exit 0, last line ALL AS NAMED.

| Run | vitest exit | Changed line | Red | As named |
|---|---|---|---|---|
| R1 | 1 | both product files at BASE (51 lines) | F1 F2 F3 F4 F5 F6 F8 F9 F10 F12 F13; F7, F11 green | yes |
| R2 | 0 | none | none, 13 green | yes |
| M1 | 1 | `failedCoveringTerminals.clear(); tilesEndedShort.clear();` in `handleViewportChange` | F8 F9 F12 | yes |
| M3 | 1 | `isFillComplete` tests `canvas?.isTileCompleteInCandidateSet(tileKey) ?? false` | F9 | yes |
| M4 | 1 | `else canvas?.markTilePartial(tileKey);` | F1 F2 F3 F4 F6 F8 F9 F10 F12 | yes |
| M8 | 1 | `if (overBudget && settled !== "settled-partial-failure") {` | F7 | yes |
| M9 | 1 | `if (tilesEndedShort.has(tileKey)) return false;` | F10 | yes |
| M11 | 1 | one line added after the key's update: not Completed and none tracked, then `handleViewportChange(shownViewportBbox())` | F1 to F9, F12 | yes |
| M12 | 1 | `canvas?.markTilePartial(tileKey);` with no condition | F12 | yes |
| M13 | 1 | `standingWithinBudgetComplete = false;` in the failure branch | F1 F2 F3 | yes |
| M14 | 1 | the first look's `firstLookFailureStanding = true;` line removed | F13 | yes |
| K0 | 1 | cap 19 at all three places | F1 to F8, F10, F12; green F9 F11 F13 | yes |

**R6, second pair** (`r-08-probes.mjs`, `r-08-r6.sh`, exit 0): all four hashes match the form's, before the run and on disk. 7 passed, 2 skipped. Both files were removed by literal path; porcelain empty.
- A1: unchanged, failure sentence. A2: asked again 1 to 2, one stream, the line cleared, `isFillComplete` false, row 2 missing, no complete sentence. A3: the same, one more event.
- C1: ids 1, 3, 4, "not loaded", 3 features. C2: control, complete. C3: ids 1, 3, "not loaded", 2 features. C4: as C1, then T asked again, one `candidate-fill-progress`, the line empty.
- My lines equal the worker's, byte for byte.

## Check 6, the whole suite

- `npx vitest run` exit 0, 1602 passed. `npx tsc --noEmit` exit 0, empty output. The notice determinism test stayed inside its limit.
- **Read in the worker's logs:** M2 rc 1 (F1 to F6, F8, F9, F10, F12), M5 rc 1 (F4), M6 rc 1 (F2), M7 rc 1 (F4, F8, F11, F13), M10 rc 1 (as M2). All as predicted.
- **R5:** fmt 0; `cargo build --locked -p spatial-kernel --tests` 0; the generator test ok, 1 passed, 50001 features, 667482 bytes.
- **`verify-mutation`:** exit 1, one of 14 new tests has no recorded mutation: the ignored generator, as predicted. That run observes no mutation.
- **Tester's R7 and R8,** read as the form asks: R7a (base's session file) 3 of 5, exit 1, (c) and (d) fail; R7b (HEAD) 5 of 5, exit 0; the three other suites exit 0.

## Check 7, clause tables

**ADR-028's note** (all true)

| Clause | Finding | Shown by |
|---|---|---|
| Amendment 2's reopen condition (2) is met; the probe's case A2 | true | condition stands in the ADR; R1's F1 reproduces it here. The probe file is on main, not on this branch, as for twin 1's note |
| Incomplete and asked again until a clean end or a reissue | true | `isTileWhole`, `tilesEndedShort`; F1, F4, F8 |
| Kept beside the resident set; not a partial mark; does not reach the latch alone | true | check 4 |
| The latch counts trimmed or stopped tiles | true | `isTileCutShort` in `applyTileViewportContext` |
| A tile stopped by the user while a failure stood is not counted for that stop | true | `relinquishFill`; F12, M12 |
| A partial mark already carried stays and is counted | true | F7, M8 |
| Within the budget the failure sentence goes when a plan leaves tiles to fetch, as the other two do | true | three branches set the flag; F1 to F3, F13; M13, M14 |
| Nothing takes its place until rest or another status | true | `emitResidencyStatus` returns silently mid-fill |
| Class 1; no wire change; no performance claim | true | check 1 |
| Asked at each camera change over it, unless the flag or the queue holds it back | true | item 97's extra pan is the flag. A pan while its stream still runs asks nothing; section 9 item 6 names it |
| Later comparison of arms, Amendment 3's consequence 5 | true | it stands in the ADR |
| Reopen | true | a statement of what would reopen it; neither state was reached |

**Item 107** as section 2.4 proposes it (main's words at 8b6226adb, equal to d03e9ce51's by `diff`)

| Clause | Finding | Shown by |
|---|---|---|
| Item 31 names rows that stop a stream | true | the branch's item 31 |
| A row whose geometry is cut short stops it too | true | R7a and R7b check (a), `engine.wkb` |
| Rows collected for the next batch are not sent | true | `engine/src/stream.rs` returns the error before `flush`; item 102 says the same |
| A readable feature can be missing for lying in the same area | true | follows |
| At rest, in view, within the budget: the failure sentence | true | `settled-partial-failure` branch; R7b (b) |
| A later pan or zoom over the area asks again | true with its comment | `isTileWhole`; the comment must name the full queue, no room left, and item 97's pan |
| Not shown while the area loads; back when the row stops it again | true, with the added sentence for the budget | F3, R7b (d) |
| Added: near the budget the load can be cut short before the row | true | the whole-batch count, trim, `cancelTile` |
| Added: the line then says parts are not drawn, and can go on while in view | true | `budgetCancelledTileKeys`, partial mark, `anyPartialInView` |

Main's item 107 has since grown. It now names empty shapes, MultiLineString and item 113, which this branch lacks. **The words must come from 8b6226adb, not from main's tip.**

**README sentence** (all true for the app the suite can meet)

| Clause | Finding | Shown by |
|---|---|---|
| `lib.mjs` attaches | true | `attachOrLaunch` |
| the suite refuses, exit 2, before any check | true | `main()`, `!session.launched`, before `run` |

One case is outside it, finding D1.

**Row L5:** true. `emitResidencyStatus` sets `standingWithinBudgetComplete` in three branches, and sends one `candidate-fill-progress` while it is set. A first look's failure sentence is sent elsewhere and cleared by `handleViewportChange`, and "it sent last" keeps that apart. Twin 1's words are in the row once: "the complete status or the partial one (string 6) it sent last is still standing" (verbatim). Without this change the row is untrue at HEAD.

**Row L6**

| Clause | Finding | Shown by |
|---|---|---|
| reachable with such a file, as the suite does | true | R7b (b) |
| not staged here | true | no L row opens it |
| ruled and unit-pinned | true | `residencyStatus.test.ts` pins the sentence |

Without the change the row's "NOT reachable on demand without fault injection" is untrue at HEAD. The later list calling string 5's absence an expected outcome of that sitting stays true.

**Item 98:** neither item 98 nor item 107 says anything against it. Item 98 says such a tile can be taken only in part, that the status then says so, and that parts can stay unfilled (item 97). Neither says that other *waiting* tiles are held while that tile is in view (`drainQueueIfRoom` returns under the flag). That is a silence, not an untruth; the PR body names it.

**Other items and rows.** Items 7, 31, 64, 68, 97, 101, 102, 103, and the item on a tile refused after its retry, stay true. Row L1 stays true. No other row becomes untrue.

**Whose words:** items 98 and 107 and the note are the advisor's under the delegation; the README sentence and rows L5 and L6's parentheses are workers' or the architect's. None of the sentences proposed here is the human's own.

## Check 8, Amendment 1

- **Item 1:** right. d1769d5cc's first parent is 514f9e11; the merge check file for PR 482 exists on main.
- **Item 2:** right as far as I could read. Blobs are 1604d8fa5, 8ad7abdc2, 383bc5c8a; twin 1's last two commits touch only the limitations, the walkthrough and a test header. That git's own merge conflicts in four files I did not run, since it would write objects.
- **Item 3:** right, and the body must carry it.

Whole: nothing is missing.

## Check 9, section 8 and the PR body

1 clear (check 2). 2 clear (four commits on BASE). 3 clear. 4 clear. 5 clear. 6 clear. 7 clear: items 2, 3 and 4 by check 4 and `reissueUnrestricted`, both readers use `isTileWhole`; 6 by M11; 7 by F5; 8; 9, the mocks are main's; 10. 8 clear. 9 clear. 10 clear: 14 lines, all at 7a49ceadc, and the worker's `mut-*.txt` name that head. 11 clear, no conflict marker. 12 clear. 13 clear: the note is ruled, the other words are not in yet. 14 clear in this range. 15 clear.

**The body (section 9 item 6 with Amendment 1 item 3):** true and complete against the code. It should not say item 68 has no answer: twin 4 answers its first half, by reading and not run.

## Check 10, the human's three rules of 2026-12-17

- An operation says which records it will use beside its button: **kept.** No operation or button is touched.
- Scrolling never changes a control that is not open: **kept.** No control or scrolling is touched.
- Opening a tool never moves the map: **kept.** The camera is read, never written.

## Check 11, posture

Posture (a): the twin changes nothing of docs/09. No permission, trust or network rule is touched.
Posture (b): the twin changes nothing. Each new ask is an ordinary ticket under the same admission and limits (ADR-019, ADR-020); there can be more of them, one per camera change.
Posture (c): the twin changes nothing. The page makes the same two calls, more often at most; no command is added and `capabilities/` is untouched.

## Findings

**Correctness: none. Evidence: none. Architecture: none.** None below blocks.

**Documentation**
- **D1, the e2e README sentence, one case.** `lib.mjs`'s `attachOrLaunch` looks for a page at the dev server's address. If a built exe listens on the port instead, `findAppPage` throws after 60 s, outside `main()`'s try, so the run ends with exit 1, not 2 (read, not run). It is a dev harness only and nothing in the shipped app. Words that cover it, if the advisor wants them (they stand in place of the one sentence):
  > When an app started by `tauri dev` already listens on the debug port, `lib.mjs` attaches to it and the suite refuses that app itself, with exit 2, before any check; when a built exe listens there, `lib.mjs` finds no page of the dev app within 60 s and the run ends with that error and exit 1.

  Clause check: attach, `connectOverCDP`; refusal, `!session.launched`; 60 s and the throw, `findAppPage`; exit 1, an unhandled rejection of the top-level `await main()`.
- **D2, words owed before the merge, already planned:** item 107 (from 8b6226adb) with its added sentence and a comment naming the three hold-backs, row L5, row L6. Until they land, rows L5 and L6 are untrue at HEAD.
- **N1, nit, shared with main:** the comment at `tilesEndedShort.clear()` says that every tile is let go there twice. Sight 6 forbids a twin-only change, so leave it.

**Named, not findings:** the tester's shell build went to a target folder named for another worktree; its report says its log shows the crate compiled from this checkout.

**A departure of mine:** two early read-only calls began with a `cd` into MAIN's directives folder, against the brief.

## To the advisor, in one place

1. Item 107: take it from 8b6226adb with the added sentence. Every clause is true on the branch.
2. Row L5 and row L6 as proposed: every clause is true. This twin should take both, since both are untrue at HEAD without them.
3. The README sentence: keep it, or take D1's words.
4. Item 98: no change needed.
5. ADR-028's note: true clause by clause.

## Files read

- **MAIN:** the twin's, the piece's and twin 1's forms; rulings 21, 27, 30, 34, 46, 47; both form gates of twin 2; the probe tester report; KNOWN-LIMITATIONS.md (107).
- **Checkout:** candidateArmSession.ts (from line 380, with its head), the manager, tileIngest.ts, tileResidentSet.ts, residencyStatus.ts; WorkingCanvas.tsx (tile methods and latch); the new test file's diff; broken-row.mjs, lib.mjs, the e2e README's entries; ADR-028's notes; KNOWN-LIMITATIONS.md (items named above); MANUAL-WALKTHROUGH.md's L rows; engine/src/stream.rs and fixture.rs by symbol.
- **Leads:** folder a, and the worker's w logs.

## Scripts, in D:/wt-data/twin2-bgate-1224/r (left there for length; bytes, sha256)

- r-01-bounds.mjs 5027 1702607e4c54faccbc45681607935b8ab352507c3bf3488f6976cd967440791a
- r-02-same.mjs 1564 462249e47ced119b0165c069637789c4e7c1eaac337cc401f6511ad1ac39fc89
- r-04-note.mjs 1448 75a984047f979810d82fc6a605aa188fe097b4744624be88f4de6295ba32e066
- r-05-readme.mjs 909 cd4a6fbd06eebae2784208f3d5f6f94bac148ce7702df340695f9dd64c4d0061
- r-06-runs.sh 2642 b0147beda8c9e38b090a154b5368d41ab710b35ab6e34d48c91304b46c06edcf
- r-07-sets.mjs 1605 ddc9eea06bd7de11917818ec2328dc6bd9cd64ab9cb4f8073f729cd779233825
- r-08-probes.mjs 1960 80572ad553bc6e134d2f94ee34cf4530da5cfa3ee5741cd06b4db26fc26e6269
- r-08-r6.sh 916 a891ebef29a8d091c5a49fd1efe25382f43083916e9df6cd145a2eadab57ff03
- r-09-suite.sh 282 583b5a9a2a1f76cd01c7bba917af0c6a6dd452abb64ebb0e06b9cf44af4cfe47

Outputs stand beside them: r-06-*.log, .json and .diff; r-07-sets.log; r-08-lines.txt; r-09-*.log. None is over 1 MB.

## Close

- Floor at the start: /c above floor, /d above floor, rc=0. At the end: /c above floor, /d above floor, rc=0.
- Final `git -C D:/wt/twin2-1224 status --porcelain`: empty. `diff --exit-code HEAD`: 0. HEAD 5615a541d301f35889fdf291fcca11a4df56daca. Nothing of mine still runs, and every hold is released.

REPORT PATH: state/consults/gates/2026-12-24-v0-2-twin-2-a-failed-tile-is-asked-for-again-build-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as it arrived, (20972 bytes, sha256 f0fa7ae73ae956cd0e6c7b6dfa22dccb70f29e2e52978aba06bc25281698bb56). Its own script for the bounds ended with three failed lines and was not edited; the report says for each why the script's expectation was wrong, and the bounds hold. Read in its logs by the custodian: every one of its runs ended red or green as the form names.*
