# A failed tile is asked for again, the twin on release/v0.2 (preregistration, full form)

## Header

- **What a user sees first.** Today a map tile on `release/v0.2` whose loading broke part-way can end, after the next small move of the map, under "Showing all features in view." while a feature of it is missing. With this twin the map asks for that tile again at that move. If the loading breaks again, the status line says once more "Filling has finished for this view, but part of this view failed to load; pan or zoom to retry."
- **Authority.** PLAN node `twin-v0-2-a-failed-tile-is-asked-for-again`. The human approved ADV-2026-12-23-37 on 2026-12-24. ADV-2026-12-24-21 items 5 to 11 say how the twins are made. ADV-2026-12-24-27 item 8 lets this form be drafted. This is the second of the five.
- **The piece on main**, called "the piece" below: pull request 470, node `a-failed-tile-stream-that-delivered-rows-reads-complete-at-the-next-plan`. Its form is `governance/forms/frontends/A-TILE-WHOSE-STREAM-FAILED-PART-WAY-IS-ASKED-FOR-AGAIN-PREREGISTRATION.md`, called "the piece's form".
- **The first twin**, called "twin 1" below: its form is `governance/forms/frontends/V0-2-TWIN-A-TILE-THAT-LOSES-ROWS-READS-INCOMPLETE-PREREGISTRATION.md`.
- **Grounds** (ADV-2026-11-18-02 item 2): architecture and concurrency.
- **Drafted by** the architect, by reading. Nothing was run for this form.
- **Gates and ruling** (the custodian's line, filled in before the commit). Both form gates read the draft before this commit: `state/consults/gates/2026-12-24-v0-2-twin-2-a-failed-tile-is-asked-for-again-form-gate-reviewer.md` and `state/consults/gates/2026-12-24-v0-2-twin-2-a-failed-tile-is-asked-for-again-form-gate-architect.md`, each PASS WITH NOTES. ADV-2026-12-24-34 (`state/directives/2026-12-24-advisor-ruling-adv-2026-12-24-34-the-second-v0-2-twin-its-form-after-both-gates.md`) takes their seventeen pairs; where both gave a pair for one place, the reviewer's stands (row F10, the probe's recipe, the macOS job). It answers the eight questions this draft asked, each as the draft proposes, and 7 with: the merge waits for the macOS job's result. Four things it says stand in the place of words below:
  - **The words of item 107, item 98 and rows L5 and L6** in this form are proposals. The advisor fences them for the branch after the build gates, from the clause tables of both. The branch takes item 107 as the piece on main merged it, not as ADV-2026-12-24-33 grows it for main.
  - **ADR-028's note** goes in byte for byte, as its own commit, after the first twin's note. Both build gates sign it clause by clause on the branch's code; a clause found untrue goes to the advisor before anything changes.
  - **Near the budget** a tile that fails every time keeps the sentence on parts not drawn standing while it is in view, and holds other waiting tiles. Each build gate reads the fenced words of items 98 and 107 for it.
  - **The third twin.** The advisor's word that §9 step 7 asks for is given: its form may be drafted and gated now, and its branch is cut only after this twin has merged.
- **Base.** The twin's branch is cut from the tip of `release/v0.2` after twin 1 has merged there. An amendment names that commit before any code is written. "The ground" below is that tip. It was read as 514f9e11f640ec9a53b3dcfa6528020263ee4bed with twin 1's product change on it, by a merge of git's. If the merged twin 1 differs from its form in a product line, or if anything else is on the tip, stop.
- **Where things go.** This form, its amendments and the reports go on main. The branch carries code, tests and words only. Main is never merged into it.
- **Append-only**, with the amendment classes of `docs/PREREGISTRATION-TEMPLATE.md`.

## §0 Disclosure

### 0.1 Known before this form
- The piece's results on main are known (the piece's form, §10 Amendment 2): the tests, the fourteen mutations, and the suite in the app, red with the session's file at the base and green at the head.
- The fault was shown on this branch's own code in the second of two probe runs, in one process and without the app (case A2): `state/consults/2026-12-22-the-three-leads-beside-row-34-second-run-on-the-release-branch-caps-changed-tester-report.md`, called P2. The first run is `state/consults/2026-12-22-the-three-leads-beside-row-34-one-run-on-the-release-branch-tester-report.md`, called P1.
- A run of the app showed the fault on main's code. **No run of the app has shown it on this branch's code.** R7 is the first.
- Twin 1's own results are not known to this form. Where a prediction rests on them, it says so.
- Git merges the piece into the ground with conflicts in four files (§2.2, D8 to D10) and none in the files under `frontends/shell/src`. That is not evidence that the twin is right. §2.2 is the reading that answers it.

### 0.2 The piece's commits that the twin carries
Range: from cb949856091a0d3374d894c5a0d9bda27dc46135 to d03e9ce5195f693cb1ee0b5fd414181b5fb15bfc.

| Commit | What it holds | In the twin |
|---|---|---|
| f585cfcdc | the repair in `candidateArmSession.ts`, one comment in `tileViewportStreamManager.ts`, the first test file | yes, the test file as the later commits left it |
| 35f9956e70ade81e6d78b9739bcc7efa77e87074 | the same thirteen tests, shortened | yes, with the lines of §4.2 |
| 196587712 | the recorded mutations, comments only | the comments' form, yes; the OBSERVED lines are made new on the branch |
| fe81866fe | the suite `broken-row.mjs`, its fixture's generator, its line in `package.json`, its entry in the e2e README | yes; one sentence of the entry has other words (§2.4) |
| 9f0f26120 | the suite waits for the quiet before it reads its batch precondition | yes |
| e732a01f3745b90fb7506275912922562088e291 | ADR-028's note; the limitation item, first wording | the note, yes; the item only as d03e9ce51 left it, with §2.4 |
| 419a20f18146d7c7e7776cf754d23d5b5a34beac | main taken in | **no** |
| d03e9ce5195f693cb1ee0b5fd414181b5fb15bfc | comments and documents only: the item's words, three comments of the session, four comment lines of the test file, the README entry | yes |

### 0.3 The ten later commits of main in the same files

| Commit | Did it repair a line of this piece? | In this twin |
|---|---|---|
| afd87d0ea (the fit after a move) | No. | No. Twin 4's. |
| c545854d4 (its note of ADR-028) | No. | No. Twin 4's. |
| 6aa0b8edf (its words) | No. | No. Twin 4's. |
| 19be24792 (row 34, choice 1) | No. | No. Not one of the five; it stays on main. |
| 710c099ec (the line reads the view shown) | No. It adds `shownViewIsPlanned` beside `isTileWhole`, and a line before the loop of `isFillComplete`. The piece's own lines stand. | No. Twin 5's. |
| 16237d748 (its note of ADR-028) | No. | No. Twin 5's. |
| fedc2b08c, 0583e0a42, 08baf03d0, b0fc9cfe7 (the same piece: tests, comments, words) | No. | No. Twin 5's. |

So the twin carries no state that main has since corrected. "Ten" is counted at main 03a8f45da: the last six, from 710c099ec on, came with pull request 479 and are not in 8b6226adb. Later commits also touch `kernel/tests/manual_walkthrough_fixtures.rs` and `KNOWN-LIMITATIONS.md`; the generator, the suite, the README entry and item 107 read the same at d03e9ce51 and at 03a8f45da.

**Twin 1's two comments** (its form, §0.3): the doc comment of `standingWithinBudgetComplete`, and the comment at the `candidate-fill-progress` send with "the flag is set `true` in two places". This twin rewrites both to the piece's words at d03e9ce51, which say three places. After this twin three is true on the branch. **Twin 1's lost-rows test file** is not touched.

## §1 Claims

The claims are the piece's C1 to C7 (the piece's form, §1). C1 to C5 and C7 hold in the harness of §3, on this branch.

- **C1, C3, C7:** as the piece's form, §1.
- **C2, on this branch.** The failed tile is asked for again at the next camera change that covers it, unless the over-budget flag or the queue's limit holds it back. *Falsified by* the query count of F1, F2 or F8. A third thing exists here: the pan after a paused view (the branch's limitation item 97) can pass without the ask.
- **C4, on this branch.** As the piece's form, §1, while every batch of the tile's next stream, **counted whole on top of what is resident**, fits the budget. *Falsified by* F5.
- **C5, on this branch.** A failure by itself raises no over-budget status, and neither does a Cancel's stop of the failed tile's new stream. *Falsified by* F6 or F12. *Not claimed:* that the second fetch raises none. Near the render budget it can, because this branch counts rows it already holds (item 98). The tile is then cut short and its stream stopped, and the over-budget words stand in the place of the failure sentence. For a tile that fails every time they can stand for as long as it is in view, and other tiles waiting in the queue are held for that time. On main the rows already held cost nothing, so a second fetch does not bring this about by itself. C1 still holds then: the tile stays incomplete.
- **C6, on this branch's own build of the app:** as the piece's form, §1. *Falsified by* the suite of §4.5.

**Not covered, beside the piece's own list:** item 97's pan; the time between a new first data load's start and its stream (item 68); a camera change made while the failed tile's stream still runs, which makes no new ask (the piece's form, §10 Amendment 2).

**May not be claimed:** what the piece's form, §1, lists; any behaviour of the app near the shipped budget; that the false sentence is gone from the branch in every case (twins 4 and 5 are not made); that a test passed before its run is filed.

## §2 The change

### 2.1 The product change
As the piece's form, §2.1, line for line, in two files:
1. `frontends/shell/src/residency/candidateArmSession.ts`: the set `tilesEndedShort`, the function `isTileWhole`, and their uses; the two flag lines that let the failure sentence go when a new fill starts; the comments.
2. `frontends/shell/src/streaming/tileViewportStreamManager.ts`: one comment and no code.

If twin 1 lands as its form has it, the two files end as the blobs 8ad7abdc2 and 383bc5c8a. That is git's own merge, read for §2.2. Another blob is not a fault by itself; each differing line is then named.

### 2.2 What the repair stands on: the branch against main

"Main" is main at the piece's base.

| # | Place | On the ground | On main | Does the twin hold? |
|---|---|---|---|---|
| D1 | `tileIngest.ts`, the budget check | It adds the whole batch to what is resident, rows already held included (item 98). | It adds only rows not yet held. | **The product change holds.** It reads no count. A failed tile's second fetch is counted higher, so C4 and C5 are worded for it. **The new test file needs other lines** (§4.2). |
| D2 | `candidateArmSession.ts`, `handleViewportChange` | One plan per camera change (item 97). | A second plan after the over-budget flag clears. | **Holds.** The repair needs one plan. In item 97's case the failed tile waits one more pan, and the line does not say "all features" for a view that covers it. |
| D3 | The time between a new first data load's start and its stream | Not repaired (item 68). | Repaired, by `untiledLookGeneration`. | **Holds.** The repair's lines act on a stream's end, on a plan, on a Cancel and on a reissue. By reading they bring no new false sentence there. |
| D4 | `tileViewportStreamManager.ts`, the issue numbers | A number per tile (`issueEpoch`); no `issueEpochCounter`, no `releaseIssueEpoch`. | One counter for all tiles; an ended issue's entry is removed. | **Holds.** The number tells an old answer from a new one on both sides. A stream the session stopped itself does not reach `onTerminal` on either side. |
| D5 | `onTileRequestIssued` | Absent. | Present, called where a request is issued. | **Holds.** The repair does not use it. |
| D6 | A failed stream's words | The status line's strings are the same. A tile's refusal shows in the Console and not in the attention strip (item 102). | The same strings. | **Holds.** No string and no place of a message changes. |
| D7 | How a stream is opened and its end is heard | `viewportQuery`, `dataPlaneAttach`, `startStream`, then the sink's `onTerminal`. The session log's `candidate-tile-terminal` line and the render trace's `batch` and `view-state` lines have main's form. | The same. | **Holds.** The suite reads these three lines. |
| D8 | `e2e/lib.mjs` | No store words (`SPATIAL_E2E_OWN_STORE`, `SPATIAL_E2E_STARTER_STORE`) and no refusal to attach. It attaches to an app that already listens and says so (`launched: false`). | It refuses to attach unless a store word is set. | **The suite holds unchanged:** it sets its own `LOCALAPPDATA` before the launch, the launch passes the environment on, and it refuses an app it did not start. **One sentence of the README entry needs other words** (§2.4). |
| D9 | `engine/src/fixture.rs`, what the generator calls | `FixtureSpec`, `GeometryMode::RowsWithBounds`, `DeclaredTypes::Json`, `encode_point`, `E_LO`, `N_LO`, `write_geoparquet`. | The same shapes. | **Holds.** The generator goes in unchanged, after the file's last test. |
| D10 | `KNOWN-LIMITATIONS.md`, the item's place and number | The file ends at item 103; 104 and 105 stand higher up; no 106 or 107. | 107 stands in the list "On main since v0.1.0". | **Needs another place and one more sentence** (§2.4). |
| D11 | `isFillComplete` | No `shownViewIsPlanned`. | Absent at the piece's base; added later. | **Holds.** It is twin 5's. |
| D12 | `candidateArmSession.ts`, `reissueUnrestricted`, where the piece clears `tilesEndedShort` | It takes no options and raises no `untiledLookGeneration`. | It takes options, hands them to `resetFitForNewGeneration`, and raises `untiledLookGeneration`. | **Holds.** On both sides every tile is let go there, and the one added line stands beside `failedCoveringTerminals.clear()`. |
| D13 | `engine/src/stream.rs`, a request with an area | No setting of its own. | It runs with the optimiser `statistics_propagation` off, for rows whose stored bounds are NaN. | **Holds.** The suite's file has no NaN bound. That its tile query sends rows before it fails is read here and shown by R7a. |

The same on both, by reading:
- `onTerminal` of the session's manager, `relinquishFill`, `emitResidencyStatus`, the first look's `onTerminal`: every place the piece edits is there with the same lines around it (`reissueUnrestricted` is D12);
- `isTileCompleteInCandidateSet` has the same two readers;
- the latch reads the vertex total and `isTileCutShort`, nothing of the session's (after twin 1);
- `addBatch` drops a row its own tile already owns;
- the manager's one retry of a mint refused with `engine.connections_exhausted`, when the view is not over budget;
- the batch sizes of the engine's stream, by the constant `FIRST_TARGET_BATCH_BYTES`.

### 2.3 ADR-028's note
The twin appends the piece's note byte for byte: 2305 bytes, sha256 6a98d591602d98af4b84b3bc5b358dfe9739d25b2aa04272563e3c1186cc5e08 (ADV-2026-12-22-37 item 2). It stands after twin 1's note. The ADR file is blob 1604d8fa5 before it and must be 945fcbb49 after it, as on main.

Clause check on the ground (clauses named in paraphrase):

| Clause | On the branch |
|---|---|
| The trigger: a tile delivered rows, failed, and the next plan did not ask for it | True as a pointer to main's record. P2, case A2, shows the same on the branch. |
| A failed tile is asked for again until a later stream ends clean or a reissue | True (`tilesEndedShort`, `isTileWhole`). Item 97 can put the ask off one more pan. |
| Kept beside the resident set, not a partial mark | True. |
| A failure alone does not reach the over-budget latch | True. |
| A tile stopped by the user while a failure stood is not counted for that stop | True (`relinquishFill`). |
| A partial mark it already carried stays and is counted | True (F7). |
| The failure sentence, a first look's too, goes when a plan leaves tiles to fetch; nothing takes its place until the fill rests or another status is sent | True. |
| A tile that always fails is asked for at each camera change over it, unless the over-budget flag or the queue's limit holds it back | True. The one plan runs while the over-budget flag still stands. |
| ADR-006 class 1; no wire change; no claim of speed | True. |
| Reopen | True. A second fetch cut short near the budget is item 98's count, not a failure raising the sentence by itself. |

The note waits for the advisor's ruling that the branch takes it. It is its own commit.

### 2.4 Limitation items, the README entry and the walkthrough
Words are proposals. The advisor rules them after the build gates (ADV-2026-12-24-21 item 10).

**The piece's item.** The branch takes main's item 107: `KNOWN-LIMITATIONS.md` on main at 8b6226adb3cc338e4f024a8057f2e84ea21baf89, the item's bold line and its paragraph, byte for byte. Its number stays **107**. Main's 106 is the item on a file's own `file_row_number` column, which the branch may need in its own turn. It stands at the end of the file, after item 103, below one line at column 0 in the file's own form, so that it renders as 107. One sentence is added at the paragraph's end:

> Near the render budget the map can cut that new load short before it reaches the row. The status line then says that parts of the view are not drawn, and it can go on saying so while that area is in view (item 98).

Its comment names ADV-2026-12-22-37 (item 3), ADV-2026-12-23-06 (items 2 and 3), the piece's form and this one. It says that the new ask can be put off when the queue is full, when the view is over its budget with no room left, or by item 97's pan.

| Clause of the item (paraphrase) | Code on the ground |
|---|---|
| Item 31 names rows that stop a stream | true; item 102 names more |
| A row whose geometry is cut short stops it | the engine's `wkb` error ends the stream as `ProducerFailed` |
| The rows collected for the next batch are not sent | the engine's error leaves the open batch unsent; item 102 says the same |
| A readable feature can be missing because it lies in the same area | follows |
| At rest, in view, within the budget, the failure sentence shows | the `settled-partial-failure` branch of `emitResidencyStatus` |
| A later pan or zoom over the area asks again | `isTileWhole` through the accessor; true with this twin only |
| Not shown while the area loads; back when the same row stops it | the two flag lines; **true only when the budget does not cut the new load short** |
| The added sentence | `ingestTileBatch` counts the whole batch, trims it and the stream is stopped; the latch keeps the over-budget words |

**Items 7, 31, 68, 97, 98, 101 and 102** stay true and are not changed. Item 98 stays as twin 1 leaves it. **No item is removed:** none describes the fault this twin repairs.

**The README entry** of the suite is main's at d03e9ce51 but for one sentence, the one that begins "When an app already listens on the debug port". In its place:

> When an app already listens on the debug port, `lib.mjs` attaches to it and the suite refuses that app itself, with exit 2, before any check.

| Clause | Code |
|---|---|
| `lib.mjs` attaches | `attachOrLaunch` on the branch, `launched: false` |
| the suite refuses, exit 2, before any check | `main()` of `broken-row.mjs`, before `run` |

**Row L5** of `frontends/shell/MANUAL-WALKTHROUGH.md`. Twin 1 makes it name two standing sentences. With this twin a third also sends one `candidate-fill-progress`. Proposed, in place of twin 1's words "while the complete status or the partial one (string 6) it sent last is still standing", or of what the advisor fenced there:

> while the complete status, the partial one (string 6) or the failed-load one (string 5) it sent last is still standing

Clause check: after this twin three branches of `emitResidencyStatus` set the flag that sends it.

**Row L6**, which twin 1 left to this one. It says of string 5 that it "is NOT reachable on demand without fault injection and is deliberately not staged here; it is ruled and unit-pinned." With this twin's fixture a file is enough. Proposed, in place of those words:

> is reachable with a file that holds a row the app cannot read, as `npm run e2e:broken-row` does with `broken-last-row.parquet`, and is deliberately not staged here; it is ruled and unit-pinned.

| Clause | Code |
|---|---|
| reachable with such a file | the suite's check (b) |
| ruled and unit-pinned | unchanged from the row; `residencyStatus.test.ts`, F1 to F3 |

The piece did not change either row on main. So the advisor rules whether this twin takes them, as well as their words.

### 2.5 Class, posture, the three rules
- ADR-006 class 1: display state only; nothing in the workspace changes.
- No protocol literal, no string the app shows, no dependency, no workflow, no product Rust.
- Posture (a), (b) and (c): expected to change nothing, for the reasons in the piece's form, §2.8. The same commands are called; a tile may be asked for again. Both build gates say so in their own words.
- The human's three rules of 2026-12-17: as the piece's form, §2.7. No control, tool or map move is touched.

## §3 Fixtures

- **In the test process:** as the piece's form, §3.1. One difference: the lowered cap has two values, 24 and 20 (§4.2). Each row has 4 vertices.
- **The file `broken-last-row.parquet`:** as the piece's form, §3.2, by the same generator, `generate_the_broken_last_row_fixture`, unchanged. Predicted: 50,001 features. On main the file has 667,482 bytes and sha256 90d39da717d09fa20285269fabb5a27ef35f324158d21b996d6b264027ca4ff8. The branch's file is compared with these and recorded. Another hash is not a stop, since the writer is the branch's own.

## §4 Tests

### 4.1 The tests
The piece's thirteen, F1 to F13, with the same names and the same assertions (the piece's form, §4.1), in `frontends/shell/src/residency/candidateArmSession.failedTile.test.tsx`.

### 4.2 The one place with other lines: the caps in the new test file
At cap 19 the ground counts 12 resident and a second [2, 3] as 20 and cuts that batch short. On main the held rows cost nothing. So most scenes would meet the budget where they mean to test a failure.

The count is what is resident plus the whole batch.

| Test | The highest count, by hand | Cap | Fits |
|---|---|---|---|
| F1, F2, F3, F5, F6, F12 | rows 1, 2, 3 resident, 12; the next [2, 3] counts 8: 20 | 24 | yes |
| F4 | 12; the second stream's [2, 3, 4] counts 12: 24 | 24 | exactly |
| F8 | 12; V's [7]: 16; after the return [2, 3] counts 8: 24 | 24 | exactly |
| F10 | A's [2] 8; T's [2, 3] 16, of which 12 stay, since row 2 is A's; V's [7] 16; after the move 12 resident; V's [7, 8]: 20 | 24 | yes |
| F9, F11, F13 | at most 12, 16 and 16 | 24 | yes |
| F7 | rows 1, 2 and 5 resident, 12; T's [2, 3, 4] counts 12: 24 | **20** | **no, and it must not** |

F7 needs the budget to cut T's batch to [2, 3], so that rows 1, 2, 3 and 5 are resident. Any cap from 20 to 23 does that. At 19 only row 2 of the batch passes. At 24 nothing is cut. At 20, sixteen resident is under nine tenths of the cap, so the move asks for T again. The second [2, 3] then counts 24, over 20, so A is let go. T brings row 2 itself and fails. The partial mark and the over-budget words stand. The assertions hold as they are. On main A stays there.

The lines, and no others, that differ from main's file at d03e9ce51:
1. a hoisted holder, `const cap = vi.hoisted(() => ({ value: 24 }));`
2. in the mock that lowers the cap, a getter in place of the number: `get MAX_RESIDENT_VERTICES() { return cap.value; }`
3. `cap.value = 24;` in `beforeEach`
4. `cap.value = 20;` at the start of F7
5. the header: in place of the sentence "The cap is 19 vertices.", both values and why; this form is named beside the piece's
6. the OBSERVED lines, made new at the twin's own commit

If the getter does not reach the product, or a test needs a third value, **stop**: that is an amendment.

### 4.3 Existing tests
None changes. The predictions of the piece's form, §4.3, hold. The branch's tests that name the states touched are `candidateArmSession.test.ts`, `candidateArmSession.refusal.test.ts`, `residencyStatus.test.ts`, `App.streamFailure.test.tsx` and twin 1's lost-rows file. All are predicted green; they were not each walked line by line.

### 4.4 Mutations
M1 to M14 as the piece's form, §4.4: the same text, each alone, observed, then reverted. The comment beside each test names the same mutation as on main. Predicted red, by a walk through the ground's code at the caps of §4.2:

| Mutation | Red |
|---|---|
| M1 | F8, F9, F12 |
| M2 | F1, F2, F3, F4, F5, F6, F8, F9, F10, F12 |
| M3 | F9 |
| M4 | F6 at its no-over-budget assertion; F1, F2, F3, F4, F8, F9, F10, F12 |
| M5 | F4 |
| M6 | F2 |
| M7 | F11; F4, F8, F13 |
| M8 | F7 |
| M9 | F10 |
| M10 | F1, F2, F3, F4, F5, F6, F8, F9, F10, F12 |
| M11 | F1, F2, F3, F4, F5, F6, F7, F8, F9, F12 |
| M12 | F12 |
| M13 | F1, F2, F3 |
| M14 | F13 |

Any other red test is recorded by name and is not a stop. F7 under M10 is the least sure. A predicted red that stays green is a stop.

**K0, a control and not a mutation:** every `cap.value` set to 19. Predicted red: F1, F2, F3, F4, F5, F6, F7, F8, F10, F12. Predicted green: F9, F11, F13. It shows that D1 is real and that the getter reaches the product. The message each red test prints is recorded. The reds are expected because the budget cuts a batch and stops its stream (F7 at its set-up), not because a failed tile reads complete. Another outcome is recorded.

### 4.5 The suite in the app
`frontends/shell/e2e/broken-row.mjs`, byte for byte main's (blob d6bf1f8a0). **No line of it differs, nor of the generator, nor of the line in `package.json`,** `"e2e:broken-row": "node e2e/broken-row.mjs",`, which stands after the `e2e:second-open` line. Each thing it calls was read on the branch:
- from `lib.mjs`: `attachOrLaunch`, `attachConsole`, `waitForSettle`, `canvasRect`, `CDP_PORT`; from `residencyTrace.mjs`: `newestSessionLogSinceLaunch`;
- the `openPath` hook and its `admitted` answer; `.app-header`, `.residency-status`, `.working-canvas`;
- the app's identifier `dev.spatialide.shell`, its log folder, the file name `session-<seconds>.log`, the line form `<ms> <level> <message>`;
- the lines of D7.

Its preconditions and its checks (a) to (e) are the piece's form's, §4.2. It loads about 50,000 vertices of a budget of 2,000,000, so item 98 does not reach it.

This is the end-to-end proof of the seam from the engine's refusal to the status line, on this branch.

## §5 Predictions, runs, invalidators

Every run is made inside the shared machine hold, with the floor check first in each hold. Each has its start and end by `date -u`, its exit code, and the time limit and log bound the brief gives. The order is R0 to R8.

**R0, preparation.** A worktree cut from the base; `npm ci` in `renderer/bundle-viewer` and in `frontends/shell`, both from the lockfiles; the shell's `npm run build`; a debug build of the app's crate with `--locked`, so that the first launch does not build inside the suite's wait. `git status` shows no lockfile changed.

**R1, red on the ground.** The new test file, the two product files at the base. Predicted to fail exactly: F1, F2, F3, F4, F5, F6, F8, F9, F10, F12, F13. F7 and F11 pass.

**R2, the head.** The new file passes in full, and so does twin 1's lost-rows file.

**R3.** M1 to M14 and K0 as §4.4. After each, the files match the head again.

**R4, the whole shell.** `npx vitest run`, `npx tsc --noEmit`, `npm run verify`, each exit 0. No count of tests is predicted.

**R5, from the root.**
- `cargo fmt --all -- --check` and `cargo build --locked -p spatial-kernel --tests`, each exit 0. The generator, once, as an ignored test with its output shown: exit 0; counts, bytes and sha256 recorded.
- `verify-cites`, `verify-quotes`, `verify-test-claims`, each exit 0.
- `verify-mutation` with the base and the head: **predicted exit 1, with one miss, `generate_the_broken_last_row_fixture`,** as on main. That generator asserts nothing about the product. Any other miss is a stop. This run is not an observation of a mutation.
- Two comparisons by script: the changed lines of the two product files equal the piece's, line for line, at d03e9ce51, comments included; `broken-row.mjs` is blob d6bf1f8a0.

**R6, the probe that showed the fault, made again (ADV-2026-12-24-21 item 7).** The commands, the recipe for the two probe files, the caps and the four hashes are those of twin 1's form, §5, R6, with one correction of the recipe (ADV-2026-12-24-30 item 1): in the second file, leadC, the copyright line goes in as line 2 and the empty line stays below it. The hashes decide. Both pairs are run on this twin's code commit. The files stay untracked and are removed after. In C4 at caps 7 and 15 the over-budget event comes after each of the two camera changes (the same ruling, item 2); twin 1's own lines hold both.

"Unchanged" means that the case's lines equal those that twin 1's own R6 printed at its head.

| Case | Caps 7, 15 | Caps 11, 19 |
|---|---|---|
| A1 | unchanged | unchanged |
| A2 | unchanged: the low cap trims the tile first, and the over-budget words stand | **changes.** T is asked for again (queries 1 to 2); one stream starts and one tile query is outstanding; the event after the camera change is `candidate-fill-progress`; the status line shows nothing; `session.isFillComplete` false; ids 1; row 2 is still missing. **The complete sentence is not shown.** |
| A3 | **changes:** one more event after the camera change, `candidate-fill-progress`, and the status line shows nothing there; the queries stay 1 to 2 | **changes** in the same way |
| B1, B1g | unchanged | skipped |
| C1 to C4 | unchanged | unchanged |

In A2 the canvas's own `isTileComplete` line can still read true. It reads the canvas and not the session.

**R7, the suite, in the app, on the branch's own build.** No app may listen on the debug port. A check of the ports stands before each launch, in the same hold.
- **R7a, red:** `npm run e2e:broken-row` with `candidateArmSession.ts` at the base. Predicted: (a), (b) and (e) pass, (c) and (d) fail, exit 1. The file is put back and matches the head.
- **R7b, green:** the same at the head. Predicted: 5 of 5, exit 0.

**R8, the suites beside, one at a time,** each after a check of the ports, since the first two leave an app running:
- `npm run e2e:regression`;
- `npm run e2e:selection`;
- `npm run e2e:open-fills-fit-view -- --measure-build <exe>`, the exe made on the branch by `npm run build:measure`, for its pass or fail and not for its numbers.

The three read their fixtures from the fixed folder their files name, which is the main checkout's and not the worktree's; the files are checked to be there before the first launch. They show nothing broken. None is claimed to reach a failed tile.

**On the pull request.** The Rust test file brings three jobs that twin 1 did not bring: `cargo test --workspace` on Windows, on Ubuntu and on macOS, beside the format check, and the governance checks the ADR brings too. The generator must compile on all three. They list it as ignored and do not run it. **The merge waits for the result of the macOS job,** because this twin brings a Rust file (the advisor's answer to question 7 of this form's draft). ADV-2026-12-24-21 item 3 is about another pull request and does not cover this one. A macOS job that ends with no machine and no step run is not a result: the merge goes on waiting, the advisor is told, and nothing calls such a job green.

**The reviewer's build gate repeats** R1, R2, M1, M3, M4, M8, M9, M11, M12, M13, M14, K0 and R6's second pair, and reads the reports of R7a and R7b.

**What stops the work and goes to the advisor**
1. R1 fails any other set, or F7 or F11 fails on the ground.
2. The product change needs any line that is not the piece's, or the twin needs another change of main.
3. In R6 any case shows the complete sentence with a delivered row missing, or A2 at cap 11 does not ask for T again. Any other line that differs from the table is reported before the next step.
4. A probe file's hash differs.
5. R7a or R7b is VOID, or ends otherwise than predicted. It is not run a second time before the advisor answers.
6. The suite, the generator or the `package.json` line needs a changed line.
7. A test of the new file, an existing test, or one of R8's suites fails at the head. No bound is raised.
8. One of the stops of §4.2 or §4.4.

**No timed series is owed,** for the reason in the piece's form, §5. No speed is claimed.

## §6 Instruments

As the piece's form, §6: assertions, the session log and the render trace, all there already. R6's two probe files print lines and stay out of the diff. No measurement.

## §7 Declared values and ceilings

- **No new product constant.** Test-only values: caps 24 and 20; the fixture's 10,000 and 40,000 rows and its square of 20 m.
- **Declared bound:** as the piece's form, §7.
- **Size**, added plus removed, by `git diff --numstat` from the base to the head:

| File | Expected | At most |
|---|---|---|
| `frontends/shell/src/residency/candidateArmSession.ts` | 47 | 49 |
| `frontends/shell/src/streaming/tileViewportStreamManager.ts`, one comment | 4 | 4 |
| **Product** | **51** | **53** |
| `frontends/shell/src/residency/candidateArmSession.failedTile.test.tsx` | 535 | 560 |
| `frontends/shell/e2e/broken-row.mjs` | 188 | 188 |
| `kernel/tests/manual_walkthrough_fixtures.rs` | 54 | 56 |
| `frontends/shell/package.json` | 1 | 1 |
| **Tests** | **778** | **805** |
| `frontends/shell/e2e/README.md` | 10 | 14 |
| `docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md` | 16 | 16 |
| `KNOWN-LIMITATIONS.md` | 5 | 14 |
| `frontends/shell/MANUAL-WALKTHROUGH.md` | 4 | 4 |
| **Words** | **35** | **48** |
| **In all, 10 files** | **864** | **906** |

- An overrun is recorded as class 8, and this section is not edited. Past 950 in all, stop.

## §8 Block on sight

1. Another change of main than this piece's: anything of the budget check (item 98), the second plan (item 97), the mint window (item 68), the issue numbers, `onTileRequestIssued`, the store words of `lib.mjs`, or §0.3's ten commits. Git's merge of the four conflicting files brings such lines along; none is taken.
2. A merge of main into the branch, or a base other than the commit the first amendment names.
3. A change of the protocol's literal.
4. A changed word of the human's, or of any string the app shows, or code that builds a shown line.
5. A dependency, a lockfile, a workflow or an installed version changed.
6. A product line that differs from the piece's, or any code line in `tileViewportStreamManager.ts`.
7. Items 2, 3, 4, 6, 7, 8, 9 and 10 of the piece's form, §8.
8. A file outside §7's table, or any line of `WorkingCanvas.tsx`, `tileResidentSet.ts`, `tileIngest.ts`, `residencyStatus.ts` or twin 1's lost-rows test file.
9. A test's name or assertion that differs from main's, or a line of the new test file that differs and is not in §4.2's list.
10. An OBSERVED line copied from main, or one that names a commit at which the mutation was not observed.
11. A changed line in `broken-row.mjs` or the generator, or a git conflict marker anywhere.
12. A probe file or the fixture file in the diff.
13. Limitation or walkthrough words, or ADR-028's note, that the advisor has not ruled for this branch.
14. A changed tag message or changed release notes.
15. The words "the false sentence is gone" or their like, while twins 4 and 5 are not on the branch.

## §9 Order and gates

1. **Form gates, narrow:** the architect and the reviewer each read the draft: §0.2, §0.3, §2.2, §2.3, §4.2, §4.4, the runs and the files.
2. This form is committed on main, with the gates' pairs, before any code. After twin 1 has merged, an amendment names the base.
3. **One worker builds.** Commits, in order: the product change and the tests; the OBSERVED lines; the suite with its generator, its `package.json` line and its README entry; the note of ADR-028, once ruled. R0 to R7 come before the build gates.
4. **R8**, then **both build gates.** Each reads the whole range `origin/release/v0.2...HEAD`. Each says in its own words what the twin changes of posture (a), (b) and (c), that no shown string changed, that no failure can reach the over-budget latch, and that every product line is the piece's. Each brings a clause table for the limitation item, the README sentence, rows L5 and L6, and the note.
5. **The words.** The advisor rules the item, row L5 and row L6. They go in as one commit of words only, which the reviewer reads narrowly.
6. **The closing amendment** goes on main: references and hashes. **The pull request's body** says in plain words, near its top, what is left after two twins:
   - the line can still say that all features are shown over a view that was not all asked for: after a filter and an early move, and after the window is made larger, and, by reading and not run, with a saved project's view and after a refill for Colour by. Twins 4 and 5 answer these. No twin answers a filter change made while the previous load is finishing (item 68);
   - a file whose own column is named `file_row_number` still opens with wrong ids. Twin 3 answers it;
   - near the render budget, the second fetch of a failed tile, or of a tile that lost a row, can be cut short. The line then speaks of the budget, and it can go on doing so, with other waiting tiles held, while that tile is in view (item 98);
   - after a paused view the new ask can wait one more pan (item 97), and a pan made while the failed tile still loads makes no new ask;
   - rows the engine drops together with a broken row stay missing, and a tile that always fails is asked for at each move over it.
7. **The merge** is a merge commit into `release/v0.2`, on the advisor's check, after the macOS job has given its result. The next twin's branch is cut from the tip after it. Twin 3 shares at least `KNOWN-LIMITATIONS.md` with this twin, so ADV-2026-12-24-21 item 6 does not let it be drafted or gated beside this one without the advisor's word.

- **Turn:** one worker on the machine at a time (ADV-2026-12-24-21 item 11).
- **Operator:** no new walkthrough row. The suite shows it in the app.

## §10 Amendments

*Opens empty; append-only.*

### Amendment 1, 2026-12-24 (before any code; it names the base, as this form's head and §9 item 2 order, and carries one ruling)

1. **The base** is `d1769d5cc11063c04f0d6bf8fdf111ebdc01d922`, the tip of `release/v0.2`: the merge of the first twin, pull request 482 (`state/consults/merge-checks/PR-482-0433bcbf8da8.md`). Its first parent is `514f9e11f640ec9a53b3dcfa6528020263ee4bed`, so nothing else came onto the branch.
2. **The ground is as this form read it.** The first twin's product files and its note stand at the base as both of its build gates read them; the two commits after those gates are words. A merge of git's, of the piece on main onto this base, ends the two product files as the blobs 8ad7abdc2 and 383bc5c8a, the two that §2.1 names, and conflicts in the four files that §2.2 has as D8 to D10. The ADR's file is blob 1604d8fa5 at the base, as §2.3 says.
3. **The body of the pull request,** by ADV-2026-12-24-47 item 5 (`state/directives/2026-12-24-advisor-ruling-adv-2026-12-24-47-the-fourth-v0-2-twin-the-one-ruling-after-both-form-gates.md`), says of item 68 that the fourth twin, when it merges, answers the first half, by reading and not run. This stands in place of the sentence of §9 item 6 that no twin answers item 68.

### Amendment 2, 2026-12-24 (the closing amendment, written after the results were seen; pull request 487 at `d3461de2f90578251a1d913ef7e5add9566fa89b`)

References and hashes only. No code and no test changes with this amendment.

- **The commits,** on the base `d1769d5cc11063c04f0d6bf8fdf111ebdc01d922`: 7a49ceadc the change with its tests, a811629ce the lines of the observed mutations, 68fb7f4fb the suite in the app with its generator, 5615a541d the note to ADR-028, d3461de2f the ruled words. Both build gates read the range up to 5615a541d.
- **The words.** ADV-2026-12-24-63 (`state/directives/2026-12-24-advisor-ruling-adv-2026-12-24-63-the-second-v0-2-twin-its-words-after-both-build-gates.md`) rules item 107 of `KNOWN-LIMITATIONS.md` with its comment, 1987 bytes, sha256 c80d37e014585aa9e8979d5ca00ab9a135b61a25bd4db162ed21aa0901a93ed3; rows L5 and L6 of the walkthrough; and one sentence of the suites' README. Item 98 did not change. The second half of that README sentence, on a built exe that listens on the port, rests on reading and not on a run.
- **The gates.** Architect: PASS WITH NOTES (`state/consults/gates/2026-12-24-v0-2-twin-2-a-failed-tile-is-asked-for-again-build-gate-architect.md`). Reviewer: PASS WITH NOTES (`state/consults/gates/2026-12-24-v0-2-twin-2-a-failed-tile-is-asked-for-again-build-gate-reviewer.md`). The reviewer's narrow read of the words at d3461de2f: PASS WITH NOTES (`state/consults/gates/2026-12-24-v0-2-twin-2-a-failed-tile-is-asked-for-again-words-narrow-read-reviewer.md`). No finding blocked.
- **One note of the narrow read is ruled:** the comment under item 107 names three ways in which the new ask for an area can be put off, and the code has a fourth, a tile that waits in the queue while the view is over its render budget. The comment does not say that its list is whole. It stays as it is, by ADV-2026-12-24-65 (`state/directives/2026-12-24-advisor-ruling-adv-2026-12-24-65-the-second-v0-2-twin-the-comment-under-item-107-stays.md`); the body of the pull request names the fourth way.
- **The runs.** R0 to R6 and K0: the worker's report (`state/consults/gates/2026-12-24-v0-2-twin-2-a-failed-tile-is-asked-for-again-build-worker-report.md`). R7a, red with three of five as predicted; R7b, green with five of five; R8, its three suites green once each: the tester's report (`state/consults/gates/2026-12-24-v0-2-twin-2-a-failed-tile-is-asked-for-again-the-apps-suites-tester-report.md`). The app was not run again after 5615a541d, since only words changed.
- **The size,** added plus removed from the base to the head: product 51, tests 776, words 35, in all 862 in 10 files. Every file is within its row of §7.
- **The checks at the head** are green, 14 of 14: the Rust workspace on Windows, Ubuntu and macOS, run 51661871270, its macOS job green in the second attempt, since in the first no machine came and no step ran; the shell workflow, runs 51661871292 and 51661138254; Governance CI, run 51661871243.
- **Left for the twins after it:** as §9 item 6 has it, with Amendment 1 item 3 for item 68.
