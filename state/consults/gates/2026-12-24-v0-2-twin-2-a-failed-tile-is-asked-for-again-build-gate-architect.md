VERDICT: PASS WITH NOTES — v0.2 twin 2 at 5615a541d, architect: beyond the approved piece nothing; rows of 2.2 right 13 of 13; a failure reaches the over-budget latch no; untrue clauses: the note 0, item 107 0, README 0, row L5 0, row L6 0; other items made untrue 0; sights clear; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: cut/v0-2-a-failed-tile-is-asked-for-again @ 5615a541d301f35889fdf291fcca11a4df56daca, the range from d1769d5cc11063c04f0d6bf8fdf111ebdc01d922.

I only read. I ran nothing. What a run shows is the worker's report (a lead) or is not seen. "Session" is `frontends/shell/src/residency/candidateArmSession.ts`, "manager" is `frontends/shell/src/streaming/tileViewportStreamManager.ts`, "canvas" is `frontends/shell/src/canvas/WorkingCanvas.tsx`, and T is a tile whose stream failed.

**1. What the human approved**

- The range brings nothing beyond the second of the five pieces. It has eight files and four commits, with no merge in the log.
- Every changed line of the session and of the manager is the piece's. I compared the two diffs by eye; only the hunk offsets differ. The manager has one comment and no code line. The two files end as blobs 8ad7abdc2 and 383bc5c8a, as §2.1 and Amendment 1 name them.
- `kernel/tests/manual_walkthrough_fixtures.rs` brings one thing, the ignored generator `generate_the_broken_last_row_fixture`. Its text is the piece's.
- `broken-row.mjs` is blob d6bf1f8a0.
- The new test file differs from the piece's only in its header lines, the settable cap (24, and 20 in F7) and the OBSERVED lines, which were made new. Names and assertions are the piece's.

**2. The repair on this branch (§2.2)**

| Row | Reading |
|---|---|
| D1 | Right. `ingestTileBatch` adds the whole batch to `totalResidentVertices`. The repair reads no count. |
| D2 | Right. `handleViewportChange` makes one plan. In item 97's case T waits one more pan. `isFillComplete` stays false through `isTileWhole`, so the complete sentence is not said. |
| D3 | Right. There is no `untiledLookGeneration`. An entry left in `tilesEndedShort` in that window can only hold the complete sentence back. |
| D4 | Right. `issueEpoch` is per tile. A handle the session cancelled does not reach the session's `onTerminal`. |
| D5 | Right. `onTileRequestIssued` is absent and not used. |
| D6 | Right. `SETTLED_PARTIAL_FAILURE_TEXT` and the other strings in `residencyStatus.ts` are untouched. |
| D7 | Right on the session's and manager's side, for the `candidate-tile-terminal` line and the canvas's stream and batch trace. |
| D8 | Right. `attachOrLaunch` in `lib.mjs` attaches and returns `launched: false`, has no store words, and spawns with `env: process.env`. |
| D9 | Right. `encode_point`, `DeclaredTypes`, `GeometryMode`, `FixtureSpec` and `write_geoparquet` are in `engine/src/fixture.rs`. That they compile is the worker's report, not mine. |
| D10 | Right. The file ends at item 103; 104 and 105 stand higher; there is no 106 or 107. |
| D11 | Right. |
| D12 | Right. `reissueUnrestricted` takes no options, and `tilesEndedShort.clear()` stands beside `failedCoveringTerminals.clear()`. |
| D13 | Right. `engine/src` has no `statistics_propagation`. That a tile request sends rows before it fails rests on R7a, which I have not seen. |

It stands without the pieces of main it was built beside: no added line names anything that is absent here.

Harm that main does not have:
- **Asked for without end, or without a camera change: no.** Tiles are planned only in the manager's `onCameraChange`. The one other ask is the single requeue for `engine.connections_exhausted`. I looked for a loop through the map's own fit. The automatic fit is one-shot (`hasAutoFitRef`) and does not notify (`fitToExtent` with false), and no other `reportViewport` caller follows from a batch. A T that always fails is asked for once at each settled camera change over it. The note declares that.
- **A fill that never rests: only near the budget, by item 98's mechanism.** T's second fetch repeats rows already held, and they are counted whole. The batch can be trimmed, T marked cut short and its stream stopped. `drainQueueIfRoom` then holds the waiting tiles while the flag stands, and `applyTileViewportContext` returns false while a cut-short T is in view. The exit is a move that takes T out of view, or a reissue.
- **The over-budget words standing longer, and waiting tiles held: yes, in that same case.** Tiles outside the view can also be let go. ADV-2026-12-24-34 item 3 accepted this. Before the twin the line could say there that all was shown when it was not. After it the line errs on the careful side.
- **A sentence that flips:** the failed-load sentence, then nothing, then the sentence again, once per move over T. Not without a move.
- One small effect to know of: a refetched batch is also measured whole against the attribute limit, so the line on attributes not held can come up over rows already held. Item 51 already says this in general terms. No word changes.

**3. Its own fact**

Yes, by the second way twin 1's gate named: the fact is kept beside the resident set. `tilesEndedShort` lives in the session and is joined with the canvas's fact only in `isTileWhole`. Neither `isTilePartial` nor `isTileCutShort` reads it.

A failure reaches the over-budget latch by no path. I followed each input of the latch:
- the vertex total in `planTileEviction`: a terminal does not change it;
- `isTileCutShort`: only `addBatch` with a trim, `markTileResidentEmpty` with the partial flag, and `markTilePartial` set it;
- `markTilePartial` from `relinquishFill`: now skipped for a key in `tilesEndedShort`;
- `outcome.overBudget`: a count of vertices, not a failure;
- the first look's `INITIAL_TILE_KEY`: neither the covering set nor the membership names it, so `anyPartialInView` never counts it.

Two things are not failures reaching the latch, and the note keeps them apart: the count of a second fetch near the budget, and a partial mark T already carried (F7).

**4. ADR-028's note, clause by clause**

| Clause (paraphrase) | On the branch | Symbol |
|---|---|---|
| The heading | True | `isTileWhole`, `relinquishFill` |
| Trigger: T delivered rows, failed, and was not asked for again | True, as a pointer to main's record | `isTileResident` accessor at the base |
| Incomplete and asked for again until a clean end or a reissue | True | session `onTerminal`, `isTileWhole`, `reissueUnrestricted` |
| Kept beside the resident set, and not a partial mark | True | `tilesEndedShort` |
| A failure by itself does not reach the latch | True | section 3 |
| What twin 1's note says the latch counts | True of that note | twin 1's note, "The latch" |
| A tile the user stopped while its failure stood is not counted for that stop | True | `relinquishFill` |
| A mark it already carried stays and is counted | True | `isTileCutShort`; F7 |
| Within the budget the failed-load sentence goes when a plan leaves tiles to fetch | True | `standingWithinBudgetComplete` in the `settled-partial-failure` branch; for a first look, `firstLookFailureStanding` in `handleViewportChange` |
| Nothing takes its place until rest or another status | True | `emitResidencyStatus`, `nextResidencyStatus` |
| ADR-006 class 1, no wire change, no performance claim | True | no protocol or product Rust file in the range |
| A T that always fails is asked for at each camera change, unless the over-budget flag or the queue's limit holds it back | True | manager `onCameraChange`, `hasHeadroom`, `MAX_QUEUED_TILES` |
| A later comparison of arms declares it | True as a duty | Amendment 3, consequence 5 |
| Reopen | True as a rule. A second fetch cut short near the budget is item 98's count, not a failure or the user's stop by itself | section 3 |

It contradicts nothing in the Decision (items 1, 2 and 5), Amendments 1 to 4, or the notes of 2026-09-09 and 2026-09-13. It repairs a case of Amendment 2's reopen condition (2). Twin 1's note, "What is left", leaves this case and its sentence to this piece. The new note takes both up and narrows "stopped before their end" openly.

**5. The clause tables**

*(a) Item 107 with its added sentence*

| Clause (paraphrase) | On the branch | Symbol |
|---|---|---|
| Bold line: rows before an unreadable row can be missing too | True | item 102 says the same of the engine's parts |
| Item 31 names rows that stop a stream | True | item 31 |
| A row whose geometry is cut short stops it too | True | `EngineError::Wkb`, the "truncated" detail in `engine/src/wkb.rs` |
| Rows go in batches; those collected for the next batch are not sent | True | `engine/src/stream.rs`, as item 102 was signed; I did not trace the batch builder again |
| A readable feature can be missing for lying in the same area | True, follows | |
| At rest, area in view, within the budget: the failed-load sentence, as quoted | True; the words match the string | `settled-partial-failure` branch, `SETTLED_PARTIAL_FAILURE_TEXT` |
| A later pan or zoom over the area asks for it again | True with this twin. The ask can be put off (full queue, over budget with no room, item 97's pan); the item's comment must say so, as §2.4 orders | `isTileWhole` |
| The sentence is not shown while the area loads, and comes back when the same row stops it | True, read with the added sentence | the two flags of section 4 |
| Added: near the budget the new load can be cut short before the row | True | `ingestTileBatch`, `cancelTile` |
| Added: the line then says parts of the view are not drawn | True | `setOverBudget`, `emitResidencyStatus` |
| Added: it can go on saying so while the area is in view | True | `anyPartialInView` over `isTileCutShort` |

No clause needs other words.

*(b) The README sentence*

| Clause | On the branch | Symbol |
|---|---|---|
| `lib.mjs` attaches to an app already on the debug port | True | `attachOrLaunch` |
| The suite refuses that app itself, exit 2, before any check | True | `main()` of `broken-row.mjs`, the `session.launched` test before `run` |

*(c) Rows L5 and L6*

| Clause | On the branch | Symbol |
|---|---|---|
| L5: `emitResidencyStatus` sends one `candidate-fill-progress` while the complete, the string 6 or the string 5 status it sent last stands | True. After this twin exactly three branches set the flag. Twin 1's words, which name two, become incomplete, so the row should take the new ones | `standingWithinBudgetComplete` |
| L6: reachable with a file that holds a row the app cannot read | True by reading | session `onTerminal`, `settledState` |
| L6: as `npm run e2e:broken-row` does with that file | True by reading: the script and the file name exist, and check (b) asserts the sentence. The run that shows it, R7b, I have not seen | `package.json`, `broken-row.mjs` |
| L6: deliberately not staged; ruled and unit-pinned | True | the row; F1 to F3 |

I recommend both rows be taken with this twin. Without them L5 is short by one sentence and L6 is untrue on a branch that carries the fixture.

*(d) Item 98, read for the one thing.* Neither item 98 nor item 107 says anything against it. Item 98 says that near the budget such a tile can be taken only in part and that the line then speaks of parts not drawn. The added sentence of 107 says that it can go on. Item 97's end of the pause needs the map to be back within its budget, which a cut-short tile in view prevents, so 97 is not contradicted. No item says in so many words that other waiting tiles are held meanwhile. That is an omission, not an untruth, and the pull request's body carries it.

*(e) Every other item and row*

| Place | Still true? |
|---|---|
| Item 7 | True |
| The paragraph on refused tile requests under a filter, and its v0.2.0 paragraph | True. A refusal is no terminal |
| The v0.2.0 line on a first request that fails | True |
| Items 31, 39, 64, 77 | True |
| Item 51 | True; see section 2 |
| Item 56 | True |
| Item 68 | True, and unanswered by this twin |
| Items 97, 98 | True |
| Item 101 | True. Those tiles are refused before a stream |
| Item 102 | True. Its clause that a pan asks for the tiles of the view is now true of a failed tile too |
| Walkthrough L1 to L4, L9, and the text below that table | True |
| K2, K3, M7, M15, M16, the dated pointer on H1, H2 and H5 | True |

Items made untrue: none.

**6. The amendments**

Amendment 1 is right and whole on what I can check.
- Item 1: the base is the range's base. Its parent I could not check without git.
- Item 2: the blobs are as the diff's index lines give them.
- Item 3: consistent with twin 4's form, which expects the same.

No class 8 row is owed. The range is 836 added and 17 removed, 853 in all. With the words still to come (expected 9 lines) that is under the 906 ceiling and the stop at 950, and every file is within its own ceiling.

**7. Section 8, sight by sight**

1. Clear. No other change of main; §0.3's ten commits are absent.
2. Clear by the log. No merge; the base is the one named.
3. Clear. No protocol file.
4. Clear. No string changed.
5. Clear. `package.json` gains one script line; no lockfile, no workflow.
6. Clear. Product lines are the piece's; the manager has a comment only.
7. Clear. The named items of the piece's form §8, by the diff.
8. Clear. All eight files are in §7's table; none of the five barred files is there.
9. Clear. Names and assertions are the piece's; the differing lines are in §4.2's list.
10. Clear. The OBSERVED lines name 7a49ceadcab7fa396070cbdd69d001d04766b70f, this branch's own commit.
11. Clear. Suite and generator unchanged; no conflict marker seen.
12. Clear. No probe file and no fixture file.
13. Clear. The note was ruled for this branch (ADV-2026-12-24-34, question 2); limitation and walkthrough words are not in the range yet.
14. Clear. Nothing of a tag or release notes.
15. Clear. I met no such words in the range.

**8. What is left, and the pull request's body**

I have not seen a drafted body; I read the form's list. Each bullet is true of the branch and plain. The list is complete once Amendment 1 item 3 replaces the last sentence of the first bullet, which as §9 still prints it is out of date. The replaced bullet is given whole under "Corrected words", so that the old sentence is not copied. The body should also say what R7a, R7b and R8 showed, once known.

**9. What twins 3, 4 and 5 will meet**

Nothing here makes them harder or wrong.
- **Twin 3** shares only `KNOWN-LIMITATIONS.md`. It puts 106 before 107 and counts on 107 having its own line at column 0. So the words commit must give 107 that line.
- **Twin 4** counts on the session being blob 8ad7abdc2, and it is. Its row D9 holds: a fit that replaced a move leads to a plan, and that plan asks for T again. Its form leaves the words on item 68 to this body.
- **Twin 5** counts on T being told by the failed-load sentence before its own clause, and on the file ending at 107 or later. Both hold. It adds its condition to `isFillComplete` beside `isTileWhole`; the two do not touch.

**10. The human's three rules of 2026-12-17**

- "An operation says which records it will use, and how many when that is known, beside its button." Kept: no operation, button or count is touched.
- "Scrolling never changes a control that is not open." Kept: no control and no scroll handler is touched.
- "Opening a tool never moves the map." Kept: no tool is touched, and asking for a tile again moves no camera, since the automatic fit is one-shot and spent by then.

**11. Posture, in my own words**

Posture (a): changes nothing. The twin adds no permission, no access, no input the page trusts more than before, and no message with a path or a file's content in it. The debug port belongs to the e2e launch that already existed.
Posture (b): changes nothing. Who may take a stream, the ticket, the origin check and the one consumer per ticket are as they were. A second fetch is a new request with a ticket of its own, admitted like the first.
Posture (c): changes nothing. The page calls the same commands with the same arguments; `viewport_query` can be sent again for a tile whose stream failed, once per settled camera change. No command is added or changed, and `capabilities/` is not in the range.

**Constitution**
- docs/01 principle 7: the second fetch is an ordinary cancellable stream. Principle 8: the change removes a false claim of completeness.
- docs/02 and docs/10: no protocol or module boundary moves. The one cross-module seam, session to canvas, is written to what `WorkingCanvasHandle.isTileCompleteInCandidateSet` really gives, and `isTileWhole` has two product callers.
- ADR-006: class 1. docs/08: no figure and no claim. docs/07: within the approved five.

**Findings**

1. **Evidence, does not block this verdict; the merge waits for it.** I have not seen the reports of R7a, R7b and R8. D13, item 107's quoted sentence in the app, and L6's clause on the suite rest on R7. If one ends otherwise than §5 predicts, stop 5 or 7 of the form applies and this verdict does not cover it.
2. **Evidence, does not block.** For R6 the worker says "unchanged" of B1g and C1 to C4 from summaries of twin 1's report, and names two more lines in C4 at caps 7 and 15. The form asks for the case's own lines. The hard stop of R6 is met by the report: no complete sentence with a row missing, and A2 at cap 11 asks again. The reviewer repeats only the second pair. The tester or the custodian should compare the first pair's C4 lines with twin 1's printed lines, once, by script.
3. **Documentation, must-fix before the merge.** The body takes the bullet below, not §9 item 6's sentence that no twin answers item 68.
4. **Documentation, must-fix before the merge.** The words commit puts one column-0 line above item 107, and the item's comment names the three ways the new ask can be put off (§2.4).

Architecture findings: none. Correctness findings: none. No missing decision, so no ADR draft.

**Corrected words**

No sentence of the range needs correction. One bullet for the pull request's body. It is not the human's wording; it is the form's, with Amendment 1 item 3 applied:

```
- The line can still say that all features are shown over a view that was not all asked for: after a filter and an early move, and after the window is made larger, and, by reading and not run, with a saved project's view and after a refill for Colour by. Twins 4 and 5 answer these. A filter change made while the previous load is finishing can do the same (item 68 of the known limitations). The fourth twin, when it merges, answers the first half of that item, by reading and not run. The second half, on the map's grid, no twin answers.
```

Check: item 68's first half is the ask made in the moment before the new load's stream is set up, and its second half is the grid set from part of the data. Both are true of the branch (D3). Twin 4's form takes the first half only.

**What goes to the advisor**

1. Item 107 with its added sentence: every clause true; no other words asked for.
2. The README sentence: true, and already in the range.
3. Rows L5 and L6: true as proposed, and I recommend both be taken with this twin.
4. Item 98 as twin 1 left it: nothing in it or in 107 speaks against the over-budget words standing on. That other waiting tiles are held is said by no item. I ask for no words, since the body says it.
5. Finding 1: the merge waits for R7a, R7b, R8 and the macOS job.

**Files read**

Under D:/wt-data/twin2-bgate-1224/a, whole: diff.txt, numstat.txt, log.txt, piece-470.diff, worker-report.md.

Under D:/wt/twin2-1224, in part by search: frontends/shell/e2e/broken-row.mjs (its whole text is in the diff).

Under D:/wt/read-v02-d1769d5c:
- whole: frontends/shell/src/streaming/tileViewportStreamManager.ts, frontends/shell/src/canvas/tileIngest.ts;
- in part: frontends/shell/src/residency/candidateArmSession.ts, frontends/shell/src/residency/residencyStatus.ts, frontends/shell/src/canvas/WorkingCanvas.tsx, frontends/shell/src/canvas/tileResidentSet.ts, frontends/shell/e2e/lib.mjs, KNOWN-LIMITATIONS.md, frontends/shell/MANUAL-WALKTHROUGH.md, docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md;
- by search only: engine/src/fixture.rs, engine/src/stream.rs, engine/src/wkb.rs.

Under D:/wt/read-main-b7b87f00:
- whole: this twin's form, the piece's form, the rulings ADV-2026-12-24-21, 27, 30, 34, 46 and 47, ADV-2026-12-23-37 with its approval, the two form gates;
- in part: the forms of twins 3, 4 and 5.

Folders listed or searched by name: D:/wt/read-main-b7b87f00/state/directives, state/consults/gates, governance/forms and docs/adr there; D:/wt/read-v02-d1769d5c/frontends/shell/src and engine/src.

**What I did not read**

The reports of R7a, R7b and R8; a draft of the pull request's body; CI results; twin 1's build gates; docs/01, docs/02, docs/09, ADR-019 and ADR-020 as texts in this pass (posture is judged from the range, which touches none of what they govern, and my cites of docs/01 are from the project's digest); ADR-028's sections before Amendment 2, other than its Decision and Consequences; the engine's batch builder line by line. I computed no hash and compared no bytes; the note's hash and the blobs are taken from the diff's index lines and from the worker's report.

**Departures from this brief**

- Several of my reads printed more than about 200 lines at once: the session, the manager, `tileResidentSet.ts`, the diff, the forms, the form gates.
- One search printed too much, and the tool saved its output in a file under the profile folder. I did not open that file; I searched again more narrowly.
- One search named a path that does not exist, a wrong name for ADR-028's file. I found the right one by a listing.
- My context was summarised once during the work. What I read before that rests on my own summary of it.

REPORT PATH: state/consults/gates/2026-12-24-v0-2-twin-2-a-failed-tile-is-asked-for-again-build-gate-architect.md

One read of KNOWN-LIMITATIONS.md was turned down by the Read tool's size limit, which I took as a limit on length and not as a refusal, and I read the lines in smaller parts; whole: "File content (43494 tokens) exceeds maximum allowed tokens (25000). Use offset and limit parameters to read specific portions of the file, or search for specific content instead of reading the whole file. Even with allow_large, this is more than fits in the context you have left this turn (other large reads in the same turn share that room)." No hook, check or permission refused a call.

---

*Filed by the custodian as it arrived, (22539 bytes, sha256 9892ec8f434272c1128fb61b1250f5638a3fc47998fb4924cad63edaa9453f95). It had not seen the runs in the app, which a tester makes; the merge waits for them, for the reviewer's gate, for the words and for the macOS job. The one read it says was turned down was the size limit of its reading tool. Its finding 2 is answered by the custodian, by a script over the lines both workers' runs printed, case by case: at caps 7 and 15 every case but A3 prints the same lines as the first twin's run, C4 among them; at caps 11 and 19 every case but A2 and A3 does. Those three are the ones the form's table says change.*
