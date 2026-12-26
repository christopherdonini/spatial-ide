# A tile that loses rows reads incomplete, the twin on release/v0.2 (preregistration, full form)

## Header

- **What a user sees first.** Today the status line on `release/v0.2` can say "Showing all features in view." while a feature the map had loaded is gone from that view. With this twin it says "Filling has finished for this view — some areas were not loaded; pan or zoom to load them.", and a small pan or zoom asks for that part again.
- **Authority.** PLAN node `twin-v0-2-a-tile-that-loses-rows-reads-incomplete`. The human approved ADV-2026-12-23-37 on 2026-12-24. ADV-2026-12-24-21 items 5 to 11 say how the twins are made. This is the first of the five.
- **The piece on main**, called "the piece" below: pull request 467, node `a-streaming-tile-that-loses-rows-still-reads-complete`. Its form is `governance/forms/frontends/A-STREAMING-TILE-THAT-LOSES-ROWS-STILL-READS-COMPLETE-PREREGISTRATION.md`, called "the piece's form".
- **Grounds** (ADV-2026-11-18-02 item 2): architecture and concurrency.
- **Drafted by** the architect, by reading. Nothing was run for this form.
- **Gates and ruling** (the custodian's line). Both form gates read the draft before this commit: `state/consults/gates/2026-12-24-v0-2-twin-1-a-tile-that-loses-rows-reads-incomplete-form-gate-reviewer.md` and `state/consults/gates/2026-12-24-v0-2-twin-1-a-tile-that-loses-rows-reads-incomplete-form-gate-architect.md`, each PASS WITH NOTES. ADV-2026-12-24-27 (`state/directives/2026-12-24-advisor-ruling-adv-2026-12-24-27-the-first-v0-2-twin-its-form-after-both-gates.md`) takes their twenty pairs. In §2.4, where two meet, the architect's words for item 98 stand in the place of the reviewer's R9 and R10. By its items 2, 4 and 5 the note of ADR-028 goes in byte for byte as its own commit, and each build gate signs the note, item 98's proposed sentences and row L5's clause one by one. Each says in so many words whether item 98's second sentence is true in two cases: a tile that is still loading, and a view that needs more tiles than the map can ask for at once.
- **Base.** The twin's branch is cut from the tip of `release/v0.2`, 514f9e11f640ec9a53b3dcfa6528020263ee4bed. If that tip has moved, stop.
- **Where things go.** This form, its amendments and the reports go on main. The branch carries code, tests and words only. Main is never merged into it.
- **Append-only**, with the amendment classes of `docs/PREREGISTRATION-TEMPLATE.md`.

## §0 Disclosure

### 0.1 Known before this form
- The piece's results on main are known: R1, R2 and M1 to M8 came out as predicted (the piece's form, §10 Amendment 2).
- The fault was shown on this branch's own code in two probe runs, each in one process and without the app:
  - `state/consults/2026-12-22-the-three-leads-beside-row-34-one-run-on-the-release-branch-tester-report.md`, called P1;
  - `state/consults/2026-12-22-the-three-leads-beside-row-34-second-run-on-the-release-branch-caps-changed-tester-report.md`, called P2.
- No run of the app has shown this fault, on main or on the branch.
- Git applies the piece's six files to the branch without a conflict. That is not evidence that the twin is right. §2.2 is the reading that answers it.

### 0.2 The piece's commits that the twin carries
Range: b5c0c7c9dab386e415b81835494516b2bfee50f4 to 3eb59a7d19ba4d9c9f90fbe789a030ea5c6176c2, merged on main at cb9498560.

| Commit | What it holds | In the twin |
|---|---|---|
| f9c9b747b85d001e3b693c47b2ceff1b1ecb18ee | the repair and its tests | yes, with the test file's lines of §4.2 |
| ba9dd93fa7eddb49e42271cc2178b45ddf6f9e69 | recorded mutations, comments only | the comments' form, yes; the OBSERVED lines are made new on the branch |
| bed07fd1f286ae8adca07930bd3ce436e4f50d53 | ADR-028's note, first wording | only as the next commit left it |
| 3eb59a7d19ba4d9c9f90fbe789a030ea5c6176c2 | the note's one sentence, six comments | yes |

### 0.3 The five later commits of main in the same files

| Commit | Did it repair a line of this piece? | In this twin |
|---|---|---|
| f585cfcdc (a tile whose stream failed) | It rewrites two comments the piece wrote: the doc comment of `standingWithinBudgetComplete`, and the comment at the `candidate-fill-progress` send. It does so because it adds a third case. It corrects no code of the piece. | No. Left for twin 2. |
| d03e9ce51 (its words) | It changes the piece's comment "the flag is set `true` in two places" to three. With this twin alone, two is true. | No. Left for twin 2. |
| afd87d0ea (the fit after a move) | No line of this piece. | No. It is twin 4's. |
| 6aa0b8edf (its words) | No line of this piece. | No. It is twin 4's. |
| 19be24792 (row 34, choice 1) | No line of this piece. | No. It is not one of the five and stays on main. |

So the twin carries no line that is untrue on the branch because main corrected it later. The two comments are true until twin 2 changes the code they describe. "Five" is counted at main 8b6226adb3cc338e4f024a8057f2e84ea21baf89. Pull request 479, merged after it at 096831fba, changes `candidateArmSession.ts` and ADR-028 again; it removes no line of this piece.

## §1 Claims

The claims are the piece's C1 to C8 (the piece's form, §1). They hold in the harness of §3, on this branch.

- **C1, C2, C4, C5, C8:** as the piece's form, §1, with C1's "not covered" list.
- **C3, recovery, on this branch.** While the row is not on the map, the tile is asked for again at the first camera change that covers it after its own stream has ended. If its rows fit **when they are counted whole on top of what is already resident**, it reads complete with the rows resident. *Falsified by* S6. The same two things as on main can put the ask off. A third exists here: the pan after a paused view (the branch's limitation item 97).
- **C6, the sentence, on this branch.** The loss itself raises no over-budget status. *Falsified by* S6 or S7 receiving a `candidate-over-budget` event. *Not claimed:* that the second fetch raises none. Near the render budget it can, because this branch counts rows it already holds (item 98). The tile is then cut short, even when every one of its rows is on the map. While it stays in the view, each later camera change can ask for it again and cut it short again, and the over-budget words can stand until it leaves the view. On main a second fetch does not meet this, since held rows cost nothing there.
- **C7, at rest:** as the piece's form, §1. *Not claimed:* that the row comes back when the second fetch is trimmed as C6 says.

**Not covered, beside the piece's own list:** the pan after a paused view (item 97); the time between a new first data load's start and its stream (item 68); a tile whose stream failed (twin 2).

**May not be claimed:** anything at the shipped cap or on the real engine; how often the fault occurs; any speed; that the false sentence is gone from the branch in every case (§5, R6, case A2 still shows it); that a test passed before its run is filed.

## §2 The change

### 2.1 The product change
As the piece's form, §2, line for line, in three files:
1. `frontends/shell/src/canvas/tileResidentSet.ts`: a tile keeps the ids of the rows it lost, and reads partial while one of them is not on the map. `isTileCutShort` reads the partial mark alone.
2. `frontends/shell/src/canvas/WorkingCanvas.tsx`: `clearTile` passes the last plan's protection, except for the named tile. The over-budget latch reads `isTileCutShort`.
3. `frontends/shell/src/residency/candidateArmSession.ts`: one code line, in the `settled-partial` branch of `emitResidencyStatus`, sets `standingWithinBudgetComplete` to `true` in place of `false`.

### 2.2 What the repair stands on: the branch against main

"Main" is main at the piece's base.

| # | Place | On the branch | On main | Does the twin hold? |
|---|---|---|---|---|
| D1 | `tileIngest.ts`, the budget check | It adds the whole batch to what is resident, rows already held included (item 98). | It adds only rows not yet held. | **The product change holds.** The loss is recorded in `evictTile`, whichever check let the owner go. A second fetch is counted higher, so C3 and C6 are worded for it. **The new test file needs other lines** (§4.2). |
| D2 | `candidateArmSession.ts`, `handleViewportChange` | One plan per camera change (item 97). | A second plan after the over-budget flag clears. | **Holds.** The repair needs one plan. In item 97's case a lost row's tile waits one more pan, like any incomplete tile. The line does not say "all features" meanwhile. |
| D3 | The time between a new first data load's start and its stream, in `candidateArmSession.ts` | Not repaired (item 68). | Repaired, by `untiledLookGeneration`. | **Holds.** The repair acts on delivered rows. Item 68 stays as it is. |
| D4 | `tileViewportStreamManager.ts` | A number per tile (`issueEpoch`), raised at every issue and drop. No one counter for all tiles, and no `releaseIssueEpoch`. | The numbers come from one counter (`issueEpochCounter`), and an ended issue's entry is removed (`releaseIssueEpoch`). | **Holds.** They are bookkeeping of requests. In `onCameraChange` the order is the same on both: tiles that left are cancelled, then the queue, then the candidates. So `clearTile` still sees the last plan's view, and a tile let go is a candidate in the same plan. |
| D5 | The test file the new test's header names as the source of its mocks | Absent. | Present. | **The header needs other words.** The new file imports nothing from it. |

The same on both, by reading:
- `evictTile`'s cascade and its protected suppressor; `markTileComplete`; `clearTile`'s two lines; the latch in `applyTileViewportContext`, and its place after the plan;
- `emitResidencyStatus` with its `settled-partial` branch; `onTileSuperseded`; the tile sink's `onTerminal`, but for main's call of `onTileRequestIssued` there and in the batch path, which the branch does not have and the repair does not use;
- `isFillComplete` and the manager's `isTileResident`, which both read the tile's completeness;
- the helpers the tests use: `cellSizeForLevel`, `coverMembershipFor`, `tileKeyToString`, `SkpCallError`, `decodeHexF64`, `EXPECTED_FRAME`, `attributeBatchIpc`.

### 2.3 ADR-028's note
The twin appends the piece's note byte for byte: 3421 bytes, sha256 47d26c835058a19267d262abaadf9fc9f8a96f0399e0a35f1094cad2d86ed342 (ADV-2026-12-22-44 item 2). The ADR file is the same blob on both sides before the note, eb6d02a93, and must be 1604d8fa5 after it.

Clause check on the branch:

| Paragraph | On the branch |
|---|---|
| Completeness | True (`isTilePartial`, `addBatch`, `markTileComplete`). |
| Protection | True (`clearTile`, `evictTile`). |
| The latch | True (`applyTileViewportContext`). |
| What is left | True, with the two limits of the piece's form, §10 Amendment 3. A failed stream is not answered on the branch either. |
| Evidence and node | They are on main, not on the branch. True as a pointer to main's record. |
| Reopen | "the over-budget sentence raised by a lost row alone": a second fetch that is trimmed is not such a case. What raises the sentence there is item 98's count. |

The note waits for the advisor's ruling that the branch takes it. It is its own commit.

### 2.4 Limitation items and the walkthrough
Words are proposals. The advisor rules them after the build gates (ADV-2026-12-24-21 item 10).

- **Item 98** stays true. What follows from its sentence "A feature can also go from the view when a tile that was let go held it and a tile in the view carried it too." is new. Proposed, after the item's next sentence, the one that ends "(item 97).", so that "While the status line says so" keeps its meaning:
  > When a feature goes from the view in this way and no tile in the view brings it back, the status line does not say that all features in view are shown. A later pan or zoom that still shows the area of the tile that lost it asks for that tile again, though not while the map has stopped asking for tiles (item 97). Near the budget that tile can again be taken only in part, and the status line then says that parts of the view are not drawn.

  | Clause | Code |
  |---|---|
  | no tile in the view brings it back | `isTilePartial` counts a lost id only while it is not on the map |
  | the line does not say that all are shown | `isFillComplete` reads the tile's completeness, which is false through `isTilePartial` |
  | a later pan or zoom asks for the tile again | the candidate loop of `onCameraChange` takes an incomplete tile in view |
  | not while the map has stopped asking | the over-budget flag without headroom stops candidates, and the one plan runs before the flag is cleared |
  | taken only in part | `ingestTileBatch` counts the whole batch, then trims it |
  | the line then says parts are not drawn | the trim sets the over-budget flag, and the latch keeps it |

- **Items 7, 68, 97, 101 and 102** stay true and are not changed. Item 7's "not loaded" sentence now also covers a lost row.
- **No item is removed.** None describes the fault this twin repairs.
- **Row L5** of `frontends/shell/MANUAL-WALKTHROUGH.md` becomes incomplete. It says a fill "sends no status, except one `candidate-fill-progress` while the complete status it sent last is still standing". Proposed, in place of "while the complete status it sent last is still standing":
  > while the complete status or the partial one (string 6) it sent last is still standing

  Clause check: after this twin both branches of `emitResidencyStatus` set the flag that sends it. The piece on main did not change this row. So the advisor rules whether this twin takes it, as well as its words. Row L6 waits for twin 2.

### 2.5 Class, posture, the three rules
- ADR-006 class 1: display state only; nothing in the workspace changes.
- No protocol literal, no string the app shows, no dependency.
- Posture (a), (b) and (c): expected to change nothing. The same commands are called; a tile may be asked for again. Both build gates say so in their own words.
- The human's three rules of 2026-12-17: as the piece's form, §2.8. No control, tool or map move is touched.

## §3 Fixtures

As the piece's form, §3: the real session, manager, canvas, decode, ingest and resident set, with the kernel's boundary mocked. One difference: the lowered cap has two values, 19 and 24 (§4.2). Each row has 4 vertices.

## §4 Tests

### 4.1 The tests
The piece's thirteen, with the same names and the same assertions: U1 to U3 in `tileResidentSet.test.ts`, S1 to S10 in the new lost-rows test file (the piece's form, §4.1 and §4.2). `tileResidentSet.test.ts` ends as main's blob, eca3a8224.

### 4.2 The one place with other lines: the cap in the new test file
At cap 19 the branch counts 12 resident and a batch of 8 as 20, and lets a tile go or trims the batch. On main the shared row is not counted again. So these scenes would meet the budget where they mean to test a camera change.

| Test | Cap | Why |
|---|---|---|
| S1, S2 | 19 | 12 and 8 must pass the cap |
| S4, S10 | 19 | they reach at most 12 |
| S3, S5 | 24 | A's two rows and the first look's make 12; T's batch counts 8; 20 must fit |
| S6 | 24 | as S3; then T's second fetch counts 12 on 12: 24, which fits exactly |
| S7, S9 | 24 | the same 20 |
| S8, the 34 orders' events | 19 | as S1 and S3 on main |
| S8, the recovery | 24 | at 19 a second fetch is trimmed each time and the view never recovers |

The lines, and no others, that differ from main's file:
1. a hoisted holder, `const cap = vi.hoisted(() => ({ value: 19 }));`
2. in the mock that lowers the cap, a getter in place of the number: `get MAX_RESIDENT_VERTICES() { return cap.value; }`
3. `cap.value = 19;` in `mount()`, which also runs before each order of S8
4. `cap.value = 24;` at the start of `runC1` (S3, S5, S6), of S7 and of S9, and in S8 after an order's events and before its recovery loop
5. the header: the file name of D5 goes; the cap sentence gives both values and why; this form is named beside the piece's
6. the OBSERVED lines, made new at the twin's own commit

The product reads the cap at each call, so the getter reaches it. If it does not in the runner, or an order of S8 needs more than 24, or a test needs a third value, **stop**: that is an amendment.

### 4.3 Existing tests
None changes. The predictions of the piece's form, §4.3, hold.

### 4.4 Mutations
M1 to M8 as the piece's form, §4.4: the same text, each alone, observed, then reverted. Predicted red:

| M1 | M2 | M3 | M4 | M5 | M6 | M7 | M8 |
|---|---|---|---|---|---|---|---|
| U1 U2 U3 S1 S2 S3 S5 S6 S7 S8 S9 | S3 S5 S6 S7 S8 S9 | S3 S5 S6 S7 S9 | U3 S9 | S3 S4 S5 S6 S7 S9 | U2 | U3 | S6 S10 |

Any other red test is recorded by name and is not a stop. S8 under M3 is the least sure: the branch makes one plan where main makes two. A predicted red that stays green is a stop.

**K0, a control and not a mutation:** every `cap.value = 24` set to 19. Predicted red: S3, S5, S6, S7, S8, S9. It shows that D1 is real and that the getter reaches the product. If one stays green, it is recorded.

**K1, a second control, run in R3 beside K0:** `cap.value = 20` in `runC1` alone. Predicted: S3 and S5 stay green; S6 goes red after T's second fetch, where the test looks for T's stream to end it, because the map cut the batch short and cancelled that stream. It shows the limit C6 and C7 name, which K0 does not reach, since at 19 T's first batch is already cut. It is not a third value of a test. Another outcome is recorded and is not a stop.

## §5 Predictions, runs, invalidators

Every run is made inside the shared machine hold, with the floor check first in each hold. Each has its start and end by `date -u`, its exit code, and the time limit and log bound the brief gives. The order is R0 to R7.

**R0, preparation.** A worktree cut from the base; `npm ci` in `renderer/bundle-viewer` and in `frontends/shell`, both from the lockfiles; then the shell's `npm run build`. `git status` shows no lockfile changed.

**R1, red on the base.** All test changes, product files at the base. Predicted to fail exactly: U1 U2 U3 S1 S2 S3 S5 S6 S7 S8 S9 S10. S4 passes.

**R2, the head.** Both test files pass in full.

**R3.** M1 to M8 and K0 as §4.4. After each, the files match the head again.

**R4, the whole shell.** `npx vitest run`, `npx tsc --noEmit`, `npm run verify`, each exit 0. No count of tests is predicted; the branch's suite is not main's.

**R5, from the root.** `verify-cites`, `verify-quotes`, `verify-test-claims`, and `verify-mutation` with the base and the head, each exit 0. A run of `verify-mutation` is not an observation of a mutation. Beside them, two comparisons by script:
- the changed product lines equal the piece's, line for line, in the three files;
- exactly one code line of `candidateArmSession.ts` changes.

**R6, the same runs that showed the fault (ADV-2026-12-24-21 item 7).** In `frontends/shell`, on the twin's code commit:

For the first pair, all nine cases:

`npx vitest run src/residency/candidateArmSession.leadsAB.probe.test.tsx src/residency/candidateArmSession.leadC.probe.test.tsx`

For the second pair the same command with `-t "[AC][1-4]:"` after it, which runs A1 to A3 and C1 to C4 and skips B1 and B1g (7 passed, 2 skipped). Each pair runs with TMP and TEMP set to an empty folder of its own, because the files append their lines to `leads-lines.txt` and `leadc-lines.txt` there.

The two files are made again from the two `tsx` fences in `state/consults/2026-12-22-two-leads-beside-row-34-a-false-complete-sentence-probe-tester-report.md`. In both, line 2 becomes the copyright line that line 2 of `frontends/shell/src/canvas/tileIngest.ts` carries: the first fence holds a bracketed line in its place, the second an empty line. The first file, leadsAB, is written with CR LF line ends, the second, leadC, with LF; each ends with one line end. For the second pair one line changes in each file, the mock's return line: `MAX_RESIDENT_VERTICES: 7` becomes `MAX_RESIDENT_VERTICES: 11` in leadsAB, and `MAX_RESIDENT_VERTICES: 15` becomes `MAX_RESIDENT_VERTICES: 19` in leadC; no comment changes. Their hashes are checked before each run. They stay untracked and are removed after.

| Pair | Caps: leadsAB, leadC | sha256 of leadsAB | sha256 of leadC | Cases |
|---|---|---|---|---|
| as P1 | 7, 15 | 3cb6669b9fd1459989eceb6cac0e1223b6d53c4500f9beffdda2468f105c67f9 | 98a3ba0b873a8b63517dfb71e79f6dcc2b0eb65b5f62118f8f5d1c504a7c8ca4 | 9 |
| as P2 | 11, 19 | de580e5dde1ec42bb24696541d9b722672781ff58df87fbf3c522736a0960fb2 | fdd78e34b0c991d11c14b74dcba90bac267c22c4418f91a827ed59fd2ebfe851 | 7; B1 and B1g skipped |

Predictions. "Unchanged" means the case's lines equal those in P1 or P2.

| Case | Caps 7, 15 | Caps 11, 19 |
|---|---|---|
| A1, A3 | unchanged | unchanged |
| A2 | unchanged | unchanged: **it still shows the complete sentence with row 2 missing.** Its cause is a failed stream, which is twin 2's |
| B1 | unchanged | skipped |
| B1g | T partial, not complete; the "not loaded" sentence, 3 features; ids 1, 3, 4; row 2 missing | skipped |
| C1 | T kept at the camera change, not complete; ids 1; the over-budget words with feature count 1 in place of 2 | T kept, not complete; ids 1, 3 after the move and 1, 3, 4 at the end; the "not loaded" sentence, 3 features; row 2 alone missing |
| C2 | unchanged | unchanged |
| C3 | as C1 | ids 1, 3 after the move and at the end; the "not loaded" sentence, 2 features; row 2 alone missing |
| C4 | as C1; the queries for T stay at 2 | as C1; then T is asked for again (queries 1 to 2), one stream starts, one `candidate-fill-progress` event, and no sentence is shown after it |

At caps 7 and 15 the over-budget words in C1, C3 and C4 come from a tile the probe's low cap really trims, not from a lost row. There each of the three also prints one line more than in P1, the over-budget event of the camera change, with feature count 1.

**R7, the app's suites, one at a time**, on the branch's own build:
- `npm run e2e:regression` (its step K7 may read the "not loaded" sentence and must end inside its own bound);
- `npm run e2e:selection`;
- `npm run e2e:open-fills-fit-view -- --measure-build <exe>`, the exe made on the branch by `npm run build:measure`, for its pass or fail and not for its numbers.

They show nothing broken. None is claimed to reach a lost row.

**The reviewer's build gate repeats** R1, R2, M1, M2, M3, M4, M7, M8, K0 and R6's second pair.

**What stops the work and goes to the advisor**
1. R1 fails any other set, or S1 or S3 passes on the base.
2. The product change needs any line that is not the piece's.
3. In R6, B1g, C1, C3 or C4 shows the complete sentence with a delivered row missing. Any other line that differs from the table is reported before the next step.
4. A probe file's hash differs.
5. An existing test, or one of R7's suites, fails at the head. No bound is raised.
6. S8 finds an order that ends complete with a row missing, or that needs more than two camera changes to recover at cap 24.
7. One of the stops of §4.2.

**No timed series is owed,** for the reason in the piece's form, §5. No speed is claimed.

## §6 Instruments

As the piece's form, §6, and R6's two probe files, which print lines and stay out of the diff. No measurement.

## §7 Declared values and ceilings

- **No new product constant.** Test-only values: caps 19 and 24; 34 orders; at most two camera changes to recover.
- **Declared bound:** as the piece's form, §7.
- **Size**, added plus removed, by `git diff --numstat` from the base to the head:

| File | Expected | At most |
|---|---|---|
| `frontends/shell/src/canvas/tileResidentSet.ts` | 34 | 36 |
| `frontends/shell/src/canvas/WorkingCanvas.tsx` | 18 | 20 |
| `frontends/shell/src/residency/candidateArmSession.ts` | 15 | 17 |
| **Product** | **67** | **73** |
| `frontends/shell/src/canvas/tileResidentSet.test.ts` | 51 | 53 |
| `frontends/shell/src/residency/candidateArmSession.lostRows.test.tsx` | 622 | 660 |
| **Tests** | **673** | **713** |
| `docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md` | 18 | 18 |
| `KNOWN-LIMITATIONS.md` | 8 | 14 |
| `frontends/shell/MANUAL-WALKTHROUGH.md` | 2 | 2 |
| **Words** | **28** | **34** |
| **In all, 8 files** | **768** | **820** |

- An overrun is recorded as class 8, and this section is not edited. Past 860 in all, stop.

## §8 Block on sight

1. Another change of main than this piece's: anything of the budget check (item 98), the second plan (item 97), the mint window (item 68), the issue epochs, or §0.3's five commits.
2. A merge of main into the branch, or a base other than 514f9e11f640ec9a53b3dcfa6528020263ee4bed.
3. A change of the protocol's literal.
4. A changed word of the human's, or of any string the app shows, or code that builds a shown line.
5. A dependency, a lockfile, a workflow or an installed version changed.
6. A product line that differs from the piece's, or a second code line in `candidateArmSession.ts`.
7. Items 3 to 8 and 10 of the piece's form, §8.
8. A test's name or assertion that differs from main's, or a line of the new test file that differs and is not in §4.2's list.
9. An OBSERVED line copied from main, or one that names a commit at which the mutation was not observed.
10. A probe file in the diff.
11. Limitation or walkthrough words, or ADR-028's note, that the advisor has not ruled for this branch.
12. A changed tag message or changed release notes.
13. The words "the false sentence is gone" or their like, while A2 stands.

## §9 Order and gates

1. **Form gates, narrow:** the architect and the reviewer each read the draft: §0.3, §2.2, §2.3, §4.2, the runs and the files.
2. This form is committed on main, with the gates' pairs, before any code.
3. **One worker builds.** Commits, in order: the product change and the tests; the OBSERVED lines; the note of ADR-028, once ruled. R0 to R6 come before the build gates.
4. **R7**, then **both build gates.** Each reads the whole range `origin/release/v0.2...HEAD`. Each says in its own words what the twin changes of posture (a), (b) and (c), that no shown string changed, and that every product line is the piece's. Each brings a clause table for item 98, row L5 and the note.
5. **The words.** The advisor rules item 98's sentence and row L5's clause. They go in as one commit of words only, which the reviewer reads narrowly.
6. **The closing amendment** goes on main: references and hashes. **The pull request's body** says in plain words, near its top, what is left: a tile whose stream failed after it had sent rows can still end under "Showing all features in view." with a row missing (R6, case A2), and twin 2 answers it; and near the render budget the second fetch can be cut short, as C6 says (item 98).
7. **The merge** is a merge commit into `release/v0.2`, on the advisor's check. Twin 2's branch is cut from the tip after it. It takes from this twin: `isTileCutShort`; the two comments of §0.3, which it rewrites; the new test file with its `cap` holder and two values; item 98's words as ruled; row L6.

- **Turn:** one worker on the machine at a time (ADV-2026-12-24-21 item 11).
- **Operator:** no new walkthrough row, for the reason in the piece's form, §9.

## §10 Amendments

*Opens empty; append-only.*

### Amendment 1, 2026-12-24 (written after the results of R1, R2, R3 and R6 were seen, and before the build gates; class 2, deviations recorded, with class 1)

By ADV-2026-12-24-30 (`state/directives/2026-12-24-advisor-ruling-adv-2026-12-24-30-the-first-v0-2-twin-the-stop-at-the-probe-runs.md`). No line above it is edited. The worker's report: `state/consults/gates/2026-12-24-v0-2-twin-1-a-tile-that-loses-rows-reads-incomplete-build-worker-report.md`.

| What the form said | What was found | What was done |
|---|---|---|
| §5, R6: in both probe files line 2 becomes the copyright line; in the second, leadC, that line is an empty line | The file whose empty line is replaced does not have the hash the table gives. The file with the copyright line put in as line 2, and the empty line left below it as line 3, has it | The hash decides. The runs were made on the file with the table's hash, in both pairs. The recipe for leadC is: the copyright line goes in as line 2, and the empty line stays below it |
| §5, after R6's table: at caps 7 and 15 each of C1, C3 and C4 prints one line more than in P1, the over-budget event of the camera change, with feature count 1 | C1 and C3 do. C4 prints two: the event of its first camera change, and the same event with the same count after its second, small camera change. C4 is the only case with a second one. No case shows the complete sentence with a delivered row missing | Taken as predicted in kind. The architect's build gate says from the code why the second camera change sends the event again; another cause than the miscount goes to the advisor before the merge check |
| §4.1: `tileResidentSet.test.ts` ends as main's blob, eca3a8224; beside it §0.2 and item 9 of §8: no OBSERVED line is copied from main | Both cannot hold | The three OBSERVED lines of that file are the branch's own, each from a run at bbb3f4d62; the file differs from main's blob in those three lines and in nothing else |

### Amendment 2, 2026-12-24 (the closing amendment, written after the results were seen)

- **The head.** `0433bcbf8da8404d8dc12e9d88984505b09ea69a`, two commits of words after the head both build gates read, 3f61158ee.
- **The words.** ADV-2026-12-24-38 (`state/directives/2026-12-24-advisor-ruling-adv-2026-12-24-38-the-first-v0-2-twin-the-words-after-both-build-gates.md`) rules item 98, row L5 and the header of the new test file; ADV-2026-12-24-46 (`state/directives/2026-12-24-advisor-ruling-adv-2026-12-24-46-the-first-v0-2-twin-two-corrections-of-the-fenced-words.md`) corrects it in two places. Four sentences came into item 98 with this piece, not three as the first ruling and the message of commit 3dac5b343 say. Item 98 with its comment is 3362 bytes, sha256 c6c97be58b6947f5d8c3c6a14bcc12da885a20e99c107b97fc5d81cc911a74c7.
- **Outside the list of §4.2.** The header of `candidateArmSession.lostRows.test.tsx` says more than line 5 of that list allows: the fenced words of the two rulings, 323 bytes, sha256 5f5638e5b255a456499beae63d4741ff74a33dfb20bd36283b68ccd7031e84cf. No assertion and no cap value differs by them.
- **Case C4.** The architect's build gate says from the code why the second camera change sends the over-budget event again: one event for each camera change while a tile cut short is in view. The form counted one for each case, which is its miscount (ADV-2026-12-24-38 item 6).
- **The size,** added plus removed from the base to the head: product 67, tests 673, words 24, in all 764 in 8 files. Every file is within its row of §7.
- **The gates.** Architect: PASS WITH NOTES (`state/consults/gates/2026-12-24-v0-2-twin-1-a-tile-that-loses-rows-reads-incomplete-build-gate-architect.md`). Reviewer: PASS WITH NOTES (`state/consults/gates/2026-12-24-v0-2-twin-1-a-tile-that-loses-rows-reads-incomplete-build-gate-reviewer.md`). The narrow read of the words at 3dac5b343: PASS WITH NOTES (`state/consults/gates/2026-12-24-v0-2-twin-1-a-tile-that-loses-rows-reads-incomplete-words-narrow-read-reviewer.md`). No finding blocked. The second commit of words was not read again, by ADV-2026-12-24-46 item 3.
- **The runs.** The worker's reports (`state/consults/gates/2026-12-24-v0-2-twin-1-a-tile-that-loses-rows-reads-incomplete-build-worker-report.md`, `state/consults/gates/2026-12-24-v0-2-twin-1-a-tile-that-loses-rows-reads-incomplete-build-worker-second-report.md`) and the suites of the app (`state/consults/gates/2026-12-24-v0-2-twin-1-a-tile-that-loses-rows-reads-incomplete-the-apps-suites-tester-report.md`). In the reviewer's run of the whole suite one test outside this piece ended by its own time limit; ADV-2026-12-24-36 (`state/directives/2026-12-24-advisor-ruling-adv-2026-12-24-36-the-first-v0-2-twin-a-test-past-its-time-limit-is-a-finding.md`) rules it a finding under a node of its own. A later green run does not close it.
- **The checks at the head** are green, the shell workflow's own run among them.
- **Left for the second twin:** case A2, a tile whose stream fails after it has sent rows, and what §9 item 7 hands on.
