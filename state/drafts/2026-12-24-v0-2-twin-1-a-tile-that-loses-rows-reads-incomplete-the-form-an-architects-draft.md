V0.2 TWIN 1, THE FORM, DRAFT 1: the twin holds on the branch with other lines at 1 place (the new test file); places that differ 5; claims 8, tests 13, mutations 8; files 8, lines in all about 768; questions for the advisor 5

Everything below is by reading. I have no shell and ran nothing. The repair's product lines need no other change of main, so there is no stop.

The form goes to `governance/forms/frontends/A-TILE-THAT-LOSES-ROWS-READS-INCOMPLETE-TWIN-ON-RELEASE-V0-2-PREREGISTRATION.md`, the folder most of the earlier twins used.

~~~~
# A tile that loses rows reads incomplete, the twin on release/v0.2 (preregistration, full form)

## Header

- **What a user sees first.** Today the status line on `release/v0.2` can say "Showing all features in view." while a feature the map had loaded is gone from that view. With this twin it says "Filling has finished for this view — some areas were not loaded; pan or zoom to load them.", and a small pan or zoom asks for that part again.
- **Authority.** PLAN node `twin-v0-2-a-tile-that-loses-rows-reads-incomplete`. The human approved ADV-2026-12-23-37 on 2026-12-24. ADV-2026-12-24-21 items 5 to 11 say how the twins are made. This is the first of the five.
- **The piece on main**, called "the piece" below: pull request 467, node `a-streaming-tile-that-loses-rows-still-reads-complete`. Its form is `governance/forms/frontends/A-STREAMING-TILE-THAT-LOSES-ROWS-STILL-READS-COMPLETE-PREREGISTRATION.md`, called "the piece's form".
- **Grounds** (ADV-2026-11-18-02 item 2): architecture and concurrency.
- **Drafted by** the architect, by reading. Nothing was run for this form.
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

So the twin carries no line that is untrue on the branch because main corrected it later. The two comments are true until twin 2 changes the code they describe.

## §1 Claims

The claims are the piece's C1 to C8 (the piece's form, §1). They hold in the harness of §3, on this branch.

- **C1, C2, C4, C5, C8:** as the piece's form, §1, with C1's "not covered" list.
- **C3, recovery, on this branch.** While the row is not on the map, the tile is asked for again at the next camera change that covers it. If its rows fit **when they are counted whole on top of what is already resident**, it reads complete with the rows resident. *Falsified by* S6. The same two things as on main can put the ask off. A third exists here: the pan after a paused view (the branch's limitation item 97).
- **C6, the sentence, on this branch.** The loss itself raises no over-budget status. *Falsified by* S6 or S7 receiving a `candidate-over-budget` event. *Not claimed:* that the second fetch raises none. Near the render budget it can, because this branch counts rows it already holds (item 98).
- **C7, at rest:** as the piece's form, §1. *Not claimed:* that the row comes back when the second fetch is trimmed as C6 says.

**Not covered, beside the piece's own list:** the pan after a paused view (item 97); the time between a tile's request and its stream (item 68); a tile whose stream failed (twin 2).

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
| D3 | The time between a tile's request and its stream | Not repaired (item 68). | Repaired. | **Holds.** The repair acts on delivered rows. Item 68 stays as it is. |
| D4 | `tileViewportStreamManager.ts` | No issue-epoch counter and no `releaseIssueEpoch`. | Has them. | **Holds.** They are bookkeeping of requests. In `onCameraChange` the order is the same on both: tiles that left are cancelled, then the queue, then the candidates. So `clearTile` still sees the last plan's view, and a tile let go is a candidate in the same plan. |
| D5 | The test file the new test's header names as the source of its mocks | Absent. | Present. | **The header needs other words.** The new file imports nothing from it. |

The same on both, by reading:
- `evictTile`'s cascade and its protected suppressor; `markTileComplete`; `clearTile`'s two lines; the latch in `applyTileViewportContext`, and its place after the plan;
- `emitResidencyStatus` with its `settled-partial` branch; `onTileSuperseded`; `onTerminal`;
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

- **Item 98** stays true. What follows from its sentence "A feature can also go from the view when a tile that was let go held it and a tile in the view carried it too." is new. Proposed, directly after that sentence:
  > Until such a feature is back the status line does not say that all features in view are shown, and the next pan or zoom that still shows that tile's area asks for it again, unless the map is over its budget (item 97).

  | Clause | Code |
  |---|---|
  | the line does not say that all are shown | `isFillComplete` reads the tile's completeness, which is false through `isTilePartial` |
  | the next pan or zoom asks for it again | the candidate loop of `onCameraChange` takes an incomplete tile in view |
  | unless over its budget | the over-budget flag without headroom stops candidates |

- **Items 7, 68, 97, 101 and 102** stay true and are not changed. Item 7's "not loaded" sentence now also covers a lost row.
- **No item is removed.** None describes the fault this twin repairs.
- **Row L5** of `frontends/shell/MANUAL-WALKTHROUGH.md` becomes incomplete. It says a fill "sends no status, except one `candidate-fill-progress` while the complete status it sent last is still standing". Proposed: "while the complete status or the \"not loaded\" status it sent last is still standing". Clause check: after this twin both branches of `emitResidencyStatus` set the flag that sends it. Row L6 waits for twin 2.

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
| U1 U2 U3 S1 S2 S3 S5 S6 S7 S8 S9 | S3 S5 S6 S7 S8 S9 | S3 S5 S6 S7 S9 | U3 S9 | S4 S5 S7 S9 | U2 | U3 | S6 S10 |

Any other red test is recorded by name and is not a stop. S8 under M3 is the least sure: the branch makes one plan where main makes two. A predicted red that stays green is a stop.

**K0, a control and not a mutation:** every `cap.value = 24` set to 19. Predicted red: S3, S5, S6, S7, S8, S9. It shows that D1 is real and that the getter reaches the product. If one stays green, it is recorded.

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

`npx vitest run src/residency/candidateArmSession.leadsAB.probe.test.tsx src/residency/candidateArmSession.leadC.probe.test.tsx`

The two files are made again from the fences in `state/consults/2026-12-22-two-leads-beside-row-34-a-false-complete-sentence-probe-tester-report.md`. The second fence leaves out the copyright line, which is put back. Their hashes are checked before each run. They stay untracked and are removed after.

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

At caps 7 and 15 the over-budget words in C1, C3 and C4 come from a tile the probe's low cap really trims, not from a lost row.

**R7, the app's suites, one at a time**, on the branch's own build:
- `npm run e2e:regression` (its step K7 may read the "not loaded" sentence and must end inside its own bound);
- `npm run e2e:selection`;
- `npm run e2e:open-fills-fit-view -- --measure-build <exe>`, for its pass or fail and not for its numbers.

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

1. This form is committed on main before any code.
2. **Form gates, narrow:** the architect and the reviewer each read §0.3, §2.2, §2.3, §4.2, the runs and the files.
3. **One worker builds.** Commits, in order: the product change and the tests; the OBSERVED lines; the note of ADR-028, once ruled. R0 to R6 come before the build gates.
4. **R7**, then **both build gates.** Each reads the whole range `origin/release/v0.2...HEAD`. Each says in its own words what the twin changes of posture (a), (b) and (c), that no shown string changed, and that every product line is the piece's. Each brings a clause table for item 98, row L5 and the note.
5. **The words.** The advisor rules item 98's sentence and row L5's clause. They go in as one commit of words only, which the reviewer reads narrowly.
6. **The closing amendment** goes on main: references and hashes.
7. **The merge** is a merge commit into `release/v0.2`, on the advisor's check. Twin 2's branch is cut from the tip after it.

- **Turn:** one worker on the machine at a time (ADV-2026-12-24-21 item 11).
- **Operator:** no new walkthrough row, for the reason in the piece's form, §9.

## §10 Amendments

*Opens empty; append-only.*
~~~~

**Questions for the advisor**

1. **ADR-028's note.** Does the branch take it byte for byte? *I recommend yes.* Every code clause is true there, and v0.2 and main then hold the same text. The branch's own limit belongs in item 98. ADR text is red line, so it needs your word.
2. **A second cap, 24, in the new test file** (form §4.2). *I recommend yes.* At 19 alone, S3, S5, S6, S7 and S9 would test item 98's count, and S8 could never recover. The assertions stay main's.
3. **Item 98's added sentence** (form §2.4). *I recommend adding it,* with the words ruled after the build gates.
4. **Row L5's one clause.** *I recommend the twin carries it,* because the twin makes the row incomplete. Main owes the same correction on `walkthrough-rows-l5-and-l6-after-the-lost-rows-repair`. If you rule no, the files are 7 and the lines 2 fewer.
5. **"The same run" in item 7.** No run of the app showed these two ways to the false sentence, only the two probe runs. *I recommend reading item 7 as those two* (form §5, R6), with the three suites beside them. A new app run that meets a lost row reliably is not something I can design from what I read.

**To know when you read the predictions:** case A2 still shows the complete sentence with a row missing after this twin. Its cause is a failed stream, so twin 2 repairs it. The PR body should say so.

**What I did not read, or did not settle**
- `twin-as-git-makes-it.diff` past its first 150 changed lines. That far they equal the piece's. The rest, `candidateArmSession.ts` and most of the new test file, I did not compare; R5's script does.
- The probe files' bodies in full, and the bodies of the e2e suites.
- The end of the reviewer's build gate report on the piece (its scripts), and the narrow reads.
- `residencyStatus.ts` on the branch beyond the names the repair uses.
- Limitation item 39 of the branch.
- The full id of the piece's merge commit. PLAN.yaml gives cb9498560.
- The twin's PLAN node: PLAN.yaml at e6b517bf does not hold it yet.
- The counts at caps 19 and 24, S8's recovery and R6's table are worked out by reading. Least sure are S8 under M3 and the getter through the runner's module mock. The form gives a rule for each.

REPORT PATH: state/drafts/2026-12-24-v0-2-twin-1-a-tile-that-loses-rows-reads-incomplete-the-form-an-architects-draft.md

No call was refused.

---

*Filed whole by the custodian as it arrived, (25349 bytes, sha256 14e160ae20397b3b8e1f32c8dcbd35c6ba520f959a9e40eab7aa6bc10994eb3e). A draft: nothing is built from it before both gates have read it and it is committed as a form. The custodian compared with git: the three product files' changed lines on the release branch equal those of the piece on main, line for line, and the three file identities the draft names are right.*
