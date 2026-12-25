V0.2 TWIN 4 BUILD: PUBLISHED 18036c1ea63847358e701efe11908581c5249877; base 319db2a22; commits 3; files 5; lines added plus removed 592; D1 to D6 as read yes; R1 red as named yes; vitest exit 1 at 27658cb65 and exit 0 at 18036c1ea (inside `npm run verify`: 127 files, 1613 tests), tsc exit 2 at 27658cb65 and exit 0 at 18036c1ea (also the first step of verify), verify exit 0 at 18036c1ea; mutations run 8 of 8, red as named 8 of 8; P1 to P8 as main's yes; product lines as the piece's but for the two comments yes; cites exit 0, quotes exit 0, test-claims exit 0, verify-mutation exit 0; the literal unchanged yes (no protocol file in the diff)

Model: Sonnet 5.5, no override, no handoff. Ruling ADV-2026-12-25-14 read at 7de9e88a7f11.

**Commits** (status empty after push; ls-remote shows the head on origin):
- 6c7b8243d "fix: shell: the view the map fits itself to after a move is asked for, on release/v0.2 (twin-v0-2-the-fit-after-a-move-is-planned)": the three product files and both test files.
- 27658cb65 "docs: shell: the recorded mutations of the fit after a move, on release/v0.2": the OBSERVED lines.
- 18036c1ea "fix: shell: P9's set-up reads the shown view with its null case, on release/v0.2": one character, a `!`. Line 502 of the new test file read `shownViewportBbox!().xmin`, which tsc rejected with TS2531 (the result may be null). It is now `shownViewportBbox!()!.xmin`. The bug was mine, in P9's set-up.

**Step 1.** Floor ok. HEAD and status as ordered. Blobs at the base match §2.1 and §2.3: WorkingCanvas.tsx 33d0a0743, candidateArmSession.ts 8ad7abdc2, ADR-028 945fcbb49, residencyStatus.ts 654250e75. D1 to D6, each read by symbol:
- D1: `pushTileBatch` with `renderedByAutoFit`, and `TileBatchIngestOutcome` has no field for the fit.
- D2: `ingestAndMaybeEstablishFrame` sends its status last.
- D3: `pendingViewportChange` and `handleViewportChange`.
- D4: `hasPlanned`.
- D5: the first look's comment names the moment before the stream.
- D6: `shownViewportBbox` is null with no camera or no size.

**R0.** `npm ci` in renderer/bundle-viewer and in frontends/shell, then `npm run build`: rc=0 (w-01-r0.log). The status showed no lockfile changed.

**Tests.** The new file is main's text at 6aa0b8edf with the header, the OBSERVED lines and P9 changed. U1 is in the wiring test with its third step as §4.2 has it (`clearAllTiles`, `resetFitForNewGeneration`, `applyView`, then a batch that reads false; message "a batch after a saved view was set does not"), plus one import line. Script w-04-cmp.mjs: P1 to P8 SAME.

**P9's order** (the new file, the test "fit after a move, P9: ..."):
1. `settled(null,false)`. Then `reissue(F)` gives look A. `lookBatch(A)` fits the map, A does not end. `moveTo(V)`, `afterWait`, `drain` so V's tiles end.
2. `viewportQueryMock.mockImplementation` wraps the earlier one and holds the first `bbox===null` answer in a once-only promise. The second reissue `session.reissueUnrestricted(null,null)` is started inside a synchronous `act` and not awaited. A set-up assertion checks the held answer was asked for.
3. `lookEnd(A)`. Set-up asserts exactly one plan since step 2, and that its box equals the shown view (V).
4. `release({stream:"sh_lookB"})`, and the second reissue is awaited. Then `resetFitForNewGeneration`, `settle`. Set-up asserts V's new tiles are held.
5. `lookBatch("sh_lookB")` fits the map. Set-up asserts one more fit and `expectFitSetup`.
6. `drain` ends V's tiles, then `lookEnd("sh_lookB")`. Set-up asserts no plan ran inside the wait.
7. `afterWait`, `drain`, `expectFilled`, exactly one plan after B's batch, no further fit.

**R1** (red on the ground, w-05-r1.log): 8 failed, 20 passed. Red exactly P1, P2, P3, P4, P5, P8, P9 and U1; P6 and P7 green. P9's set-up assertions passed. First messages:
- U1: "the first batch fits the map: expected undefined to be true".
- P1 to P5 and P9: "row 3 is resident: expected [ 1, 2 ] to include 3" (P4: [ 1, 4 ]).
- P8: "the fitted view was planned when the wait ended: expected +0 to be 1".
- Further soft messages: "every tile of the shown view is whole at rest", "no complete event came while row 3 was missing: expected [ 'candidate-within-budget' ] to deeply equal []", "exactly one plan after that batch: expected +0 to be 1" (P9: "after B's batch"), and in P2 and P5 "the plan asked for the view the fit showed, not V".

**Comparisons** (w-08-cmp.mjs; added and removed lines against the piece's):
1. WorkingCanvas.tsx: SAME (10 lines).
2. candidateArmSession.ts: DIFFERENT only by the §2.1 comment. Piece 21 lines, mine 25. Three old comment lines removed, one new line added, the new line being the proposed words.
3. residencyStatus.ts: 1 line removed, 1 added, both inside a ` * ` doc-comment line, comment only.

**Mutations** (R3: 8 of 8 run, red as predicted, each at head 6c7b8243d880f4986e697010407346bdbd729521; each reverted by `git checkout --`, status empty after each; logs w-12-Mn.log, diffs w-12-Mn.diff). Each ran the new file, the wiring test, twin 1's lostRows file and twin 2's failedTile file. The first message is the first soft assertion of the first test.

| M | Changed line | Red among P1 to P9 and U1 | First message |
|---|---|---|---|
| M1 | `if (outcome.cameraFitted === true && (hasPlanned \|\| pendingViewportChange))` becomes `if (false && (hasPlanned \|\| pendingViewportChange))` | P1, P2, P3, P4, P5, P8, P9 | "row 3 is resident: expected [ 1, 2 ] to include 3" |
| M2 | same condition becomes `outcome.cameraFitted === true && hasPlanned` | P2, P5 | "row 3 is resident: expected [ 1, 2 ] to include 3" |
| M3 | same condition becomes `outcome.cameraFitted === true && pendingViewportChange` | P1, P3, P4, P8, P9 | "row 3 is resident" (P4: [ 1, 4 ]) |
| M4 | same condition becomes `outcome.cameraFitted === true` | P6, plus 21 of twins 1 and 2 (failedTile F1 to F12, lostRows B1, B2, C1 to C4 and more) | "one candidate-first-look-view-planned line: expected [] to have a length of 1 but got +0" |
| M5 | `debounced.call(box);` deleted, `pendingViewportChange = true;` kept (my reading of "no box given to the wait") | P1, P2, P3, P4, P5, P8, P9 | "row 3 is resident" |
| M6 | `pendingViewportChange = true;` deleted in the block | P1, P3, P4, P9 (P8 green, as predicted) | "no complete event came while row 3 was missing: expected [ 'candidate-within-budget' ] to deeply equal []" |
| M7 | WorkingCanvas.tsx `cameraFitted: renderedByAutoFit,` becomes `cameraFitted: true,` | U1, P1 to P9, plus 20 of twins 1 and 2 | U1: "a second batch does not: expected true to be false // Object.is equality"; P7: "no more calls of applyTileViewportContext after a full wait: expected 4 to be 3 // Object.is equality" |
| M8 | `debounced.call(box);` becomes `debounced.call(outcome.fitAnchor ?? box);` | P1, P2, P3, P4, P5, P8, P9 | "every tile of the shown view is whole at rest: expected [ '4:3', '4:4', '4:5', '4:6', …(58) ] to deeply equal []" |

Reds beyond the table: M4's and M7's reds in twins 1 and 2 (allowed by §4.4), M5 (the form's table rows P1 to P5 and P8; P9 added, as it is in M1) and M6's P9. Not a stop. The OBSERVED lines name the commit 6c7b8243d880f4986e697010407346bdbd729521. They are 9 in the new file and 1 in the wiring test.

**Step 9 runs:**
- R2 at 27658cb65 (w-16-r2.log): 51 of 51, exit 0.
- Whole suite `vitest run` at 27658cb65 (w-17-vitest.log, 10:15 UTC): exit 1. 2 failed of 1613, 125 of 127 files passing. Both are "Test timed out in 30000ms" with no assertion failed:
  - src/notices/duckdbAmalgamation.test.ts, "matches the pinned crate tarball's own third_party/ listing" (39904 ms).
  - src/notices/noticeByteIdentity.test.ts, "carries one anchored entry line per linked Rust crate (name+version pair)" (34864 ms).
  - Other processes on the machine are not known to me. This stays a finding (ruling item 1).
- tsc at 27658cb65: exit 2, TS2531 as above; verify there: exit 2 on it (w-18-tsc.log, w-19-verify.log).
- Diagnosis, closing nothing, at 18036c1ea (w-20-run.log): tsc exit 0; new file 9 of 9; the two notice files alone 29 of 29.
- Per the ruling, at 18036c1ea in one hold (w-22-run.log; hold m-06; 10:24 to 10:28 UTC): R2 four files 51 of 51 exit 0 (w-22-r2.log); `npm run verify` exit 0 (w-23-verify.log), every step, including the whole suite 127 files, 1613 tests passed, and test:residency-trace, test:citation-integrity, test:export-elapsed and test:s5d-verdict. No notice test timed out in that run, so no step was run one by one.

**Step 10** (foreground, root of the worktree): verify-cites exit 0 ("every rooted path:line reference ... resolves", 3908 files, 265 loose references advised); verify-quotes with the five changed files as absolute paths, `--show-cites`, exit 0 (1 checked, 1 verified, 0 errors); verify-test-claims exit 0 (998 claimed tests); verify-mutation `--base 319db2a22f071ae56935af4712faaacaab6e36de --head HEAD` exit 0 ("all 10 new test(s) have a recorded mutation naming them"). The verify-mutation run checked that mutations are recorded and observed none; observations are the R3 runs above. The cite listing shows nothing of mine as a quote that needs a source.

**Step 11, numstat, base to head, added plus removed against §7:**

| File | Added plus removed | Expected / at most |
|---|---|---|
| WorkingCanvas.tsx | 10 (7+3) | 10 / 16 |
| candidateArmSession.ts | 25 (20+5) | 29 / 34 |
| residencyStatus.ts | 2 (1+1) | 2 / 4 |
| Product | 37 | 41 / 54 |
| candidateArmSession.fitAfterMove.test.tsx | **528 (528+0)** | 500 / **520** |
| WorkingCanvas.wiring.test.tsx | 27 (27+0) | 28 / 35 |
| Tests | 555 | 528 / 555 |
| In all, 5 files | 592 (583+9) | 581 for 7 files / 623 |

The new test file is 8 over its 520: a class 8 overrun in its own row. §7's line is not edited; the total, 592, stays under 623 and 650. The reason: P9 and its set-up assertions take about 47 lines, and the row's 500 was an estimate. The two word files (ADR-028 and KNOWN-LIMITATIONS.md) are not in my diff, as ordered. There is no file outside the table. `git diff --check`: exit 0. No lockfile, workflow, Rust, Cargo or `capabilities/` file in the diff, and no conflict marker.

**§8, the fifteen sights:**
1. other of main's changes (`untiledLookGeneration`, `keepCamera`, `shownViewIsPlanned`, the NaN setting): no. The grep of added lines found none.
2. merge of main, or another base: no. The history is base plus 3 commits.
3. protocol literal changed: no. No protocol file in the diff.
4. a human's word or shown string changed: no. Only comments, a field and a block.
5. dependency, lockfile, workflow, version, Rust: no.
6. product line unlike the piece's: no, except the two comments, and no code line in residencyStatus.ts.
7. camera write, `fitToExtent`, `lastQueriedRef`, guards of the look's end changed: no. The block reads the camera through `shownViewportBbox` only.
8. a file outside §7's table: no (5 files, all in it).
9. P1 to P8 names or assertions differing from main's: no. SAME by script.
10. OBSERVED lines copied from main or naming a commit not observed at: no. They name 6c7b8243d, where they ran.
11. conflict marker, driver, log or fixture of R6: no.
12. limitation words or ADR note not ruled: not in the diff.
13. tag message or release notes: no.
14. words that v0.2.0 as released has the fault: no.
15. "the false sentence is gone": no. The diff has no such words or their like.

**Clause tables from the code at 18036c1ea**, by symbol (none of these files is changed by me; the note, item 64's bracket and item 68 are the advisor's words):
- First comment (in `candidateArmSession.ts`, above the first look's plan):
  - "that plan sets `hasPlanned`": true (`handleViewportChange`, called from the look's terminal).
  - "the new look's own terminal plans nothing": true (its guard reads `!hasPlanned`).
  - "the view its data then fits is asked for by the block in `ingestAndMaybeEstablishFrame`": true (`cameraFitted === true` with `hasPlanned`; P9).
  - "no complete sentence between that fit and that plan": true (`pendingViewportChange = true` in the block and `settledState`).
  - "unless a Cancel came first": true (`relinquishFill` sets `hasPlanned = false`; with no waiting view the block is passed over).
- Second comment (`residencyStatus.ts`, the doc comment naming item 68): the same five clauses, with "the first clause is not sent between that fit and that plan" resting on the pending change in `emitResidencyStatus`. All true.
- Item 68 (table of §2.4):
  - earlier look's terminal passes its guards while the new look's ticket is awaited in `issueUntiledQuery`: true (P9 set-up step 3 shows one plan from A's end).
  - `reissueUnrestricted` sets the filter before it asks: true (`currentFilter = filter` precedes `issueUntiledQuery(bbox, filter)`).
  - `resetFitForNewGeneration` arms the fit at each reissue: true (`canvas?.resetFitForNewGeneration()` inside `reissueUnrestricted`, and `hasAutoFitRef` is false in the canvas method).
  - the map asks for the tiles of the fitted view with no pan or zoom: true (the block; P9).
  - the item's second half (the grid): not shown by this branch's tests.
  - Two cases named by §2.4: a Cancel before that fit leaves the fitted view waiting for the next move (true, `relinquishFill`, P4 and P8 cover the near cases) and item 97's pause (not run by any test).
- Item 64's comment: "no plan runs until the next pan or zoom" is true for a move's plan (`handleViewportChange` from `onViewportChanged`). A fit that replaces a move is now also planned by the block. Main's 219-byte bracket is not read by me from the branch.
- ADR-028 note, clause by clause, from the code: the fitted view takes the replaced view's place in the ordinary wait (block, `debounced.call(box)`): true. A later move or new look takes its place (`onViewportChanged`, `reissueUnrestricted`): true by reading. With no tile frame at the wait's end the look's clean end plans the shown view unless a Cancel came first: true (the look's terminal and its guards). No completeness claim while it waits (`settledState` with a pending change): true (M6 turns P1, P3, P4 and P9 red). Latch, protection, cover and fit unchanged: true (none is in the diff). A Cancel in the wait does not stop the plan if a frame exists: true (the doc line in `relinquishFill`; P8 plays it). A map of no size: the fitted view is not planned: true (`box !== null`). The rest is the note's own words and nothing in code.

**The two time-outs of the earlier run are a finding,** as the ruling says: the two named tests above, at 27658cb65, the 30000 ms limit, no assertion failed, with a green rerun of both files alone and a green full verify afterwards at 18036c1ea. The verify run showed none.

**Holds:** m-01 to m-06 hold files, each with its floor lines. Shape as the brief; floor ok before step 1, after steps 2, 4, 7 and 9 and at the end.

**Departures and other readings:** M5's edit is my reading (see the table). OBSERVED lines say "AT <full head id>" with the format of main's. P9's mutation comment says "(M3, the twin's form, section 4)". The header of the new file names both forms and says it adds P9. The sign-off lines came from `git commit -s`; I typed none.

**Off-scope noticed:** the two notice tests take 35 to 40 s when the machine is busy.

REPORT PATH: state/consults/gates/2026-12-25-v0-2-twin-4-the-fit-after-a-move-is-planned-build-worker-report.md

No call was refused.

---

The custodian's note, not the worker's words: filed whole as it came, from the hand-back after ADV-2026-12-25-14; the worker's interim hand-back at its stop is not filed, since this report holds all of it. The custodian compared the head, the three commits, the five files with their counts and the published branch with git, and the exit codes and test counts of the last hold with the worker's logs: they are equal.
