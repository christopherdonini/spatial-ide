VERDICT: PASS WITH NOTES — failed tile at e732a01f3; constitution kept; ADR-028 kept; the note 12 of 12 hold; the item 6 of 7 hold, 1 untrue; sights clear; §2 holds; a false complete by reading none; the five words of §9 said; posture (a) changes nothing (b) changes nothing (c) changes nothing; ADRs hold; new ADR none

Reviewed: `cut/a-failed-tile-is-asked-for-again @ e732a01f3745b90fb7506275912922562088e291`, base cb949856091a0d3374d894c5a0d9bda27dc46135.

REPORT PATH: state/consults/gates/2026-12-22-a-failed-tile-stream-lead-a-build-gate-architect.md

**What the merge waits for.** The code's Correctness and Evidence are closed. One sentence of the new limitations item is untrue as it reads: its first, about item 31 (finding 1). By the brief it goes to the advisor before the merge. Replacement words are in part 3. The words are not the human's, so no re-gate is needed. Findings 2 to 5 are Documentation, to be fixed before the merge.

**How this was made.** I read; I ran no test, check or script. Every run result below is the worker's, from its report or logs. Text in quotation marks or fences marked as quoted is copied; the rest is paraphrase.

# 1. Constitution

| Rule | Finding |
|---|---|
| docs/01 principle 7, async and cancellable | Kept. The new ask is an ordinary tile stream. Cancel reaches it through `relinquishFill` and `relinquishOutstanding`. |
| docs/01 principle 8, no black boxes | Kept, and better than before. The app no longer says the view is complete over a tile that failed. |
| Derived rule "Never block the canvas" | Kept. One set read each time a tile's completeness is read, one write per terminal, nothing per frame. |
| docs/02 | Kept. One product file changes in code (`candidateArmSession.ts`), one in a comment (`tileViewportStreamManager.ts`). No protocol, kernel, engine or MCP surface. No bulk data moves to the control plane. |
| ADR-006 | Kept. A read, class 1. No undo is claimed. |
| ADR-010 rule 5 | Kept. `tilesEndedShort` is session state derived from terminals. It delays no commit, and it signals a known gap. |
| ADR-010 rule 6 | Kept. No new ceiling. The bound of form §7 is declared. |
| ADR-010 rule 7 | Kept. The failure stays logged and shown. Recovery is declared: once per camera change, never by itself. |

**Seams.** The session reads `WorkingCanvasHandle.isTileCompleteInCandidateSet`, `markTilePartial` and the manager's `onTerminal`, each as it stands in the other module. `isTileWhole` has two product callers: `isFillComplete` and the accessor `isTileResident`. A search of the shell's source found no other product reader. The end-to-end proof from the real shape is `broken-row.mjs`. No item without a product caller lands.

# 2. ADR-028

| Clause | Result |
|---|---|
| Clarification 2, the derived completeness rule | Kept. The derivation gains one input. |
| Amendment 2(c), a claim never outlives its premise | Kept better. The complete sentence cannot return at a plan after a failure, and the failure sentence goes when a fill starts. |
| Amendment 2, reopen condition 2 | Stands answered for a failed tile: `isTileWhole`, F1, F2, F8, F9, and E1 against E2. |
| Amendment 3 and clarification 3, protection | Untouched. `protectionSetFor` and `evictTile` are not in the diff. |
| Amendment 3, consequence 5 | Kept. The note declares it. |
| Amendment 4 | Not touched. |
| Note of 2026-09-09, the enumerated window | Not touched. A truncated cover still never reads complete. |
| Note of 2026-09-13, what the latch counts | Narrowed by the note's own words, for one case: a tile the user stopped while its failure stood. `applyTileViewportContext` is unchanged. |
| Note of 2026-12-22 on B and C | Kept. This piece writes and clears no lost id (F10). |

# 3. The note and the item

**The note, 12 of 12**

| # | Clause | Holds | By |
|---|---|---|---|
| 1 | Trigger, case A2: not asked for again | yes | form §0.3; R1's red set; E2 (c) |
| 2 | Incomplete and asked for again, until a clean end or a reissue | yes | `isTileWhole`, `onTerminal`, `reissueUnrestricted`; F1 to F4 |
| 3 | Kept beside the resident set, not a partial mark | yes | `tilesEndedShort` |
| 4 | A failure by itself does not reach the latch | yes | part 6; F6, M4 |
| 5 | A stop while a failure stood is not counted | yes | `relinquishFill`; F12, M12 |
| 6 | A mark it already carried stays and is counted | yes, by reading; no test | the guard skips one call and clears nothing |
| 7 | The failure sentence goes when a plan leaves tiles to fetch | yes | both flags; F1, F3, F13, M13, M14 |
| 8 | Nothing takes its place until rest or another status | yes | `candidate-fill-progress` reduces to no status |
| 9 | Class 1, no wire change, no performance claim | yes | the file list |
| 10 | Asked for at each camera change, unless over budget or the queue's limit | yes, with the remark below | `onCameraChange`; F3 |
| 11 | Later comparisons declare it | yes | text only |
| 12 | Reopen | yes | the piece's own claims turned round |

Remark on clause 10, two cases read with it, neither making it untrue:
- If the tile's new stream is still queued or running at the next camera change, the ask already stands and no second one is made.
- Zoomed out past 65,536 cells, `tileCoverForBbox` lists only the centred window. A tile outside it is not asked for. The queue's limit of 512 already leaves such a tile out in practice.

**Place.** It stands rightly after the B and C note, whose "What is left" hands the failed tile and its sentence to this piece. It narrows that note's latch words by name.

**The item, number 106**

| Sentence | Holds | By |
|---|---|---|
| Title: rows before it can be missing too | yes | `produce` in `engine/src/stream.rs` |
| 1: "Item 31 says which rows stop a stream." | **untrue as it reads** | below |
| 2: the rows collected for the next batch are not sent | yes | `binary_value(&geoms, row)?` and `push_wkb(wkb)?` return with `pending` unsent |
| 3: a readable feature can be missing | yes | follows from 2 |
| 4: at rest after the stop, the status line's sentence | yes | `settledState`, `emitResidencyStatus`; E1 (b), (d) |
| 5: a later pan or zoom asks again | yes, within the render budget that sentence 4 names | F1, F3; E1 (c); finding 3 |
| 6: not shown while the area loads, and comes back | yes | F1, F3, F13, M13, M14 |

**Why sentence 1 is untrue.** Item 31 names four kinds: a row of a type the encoding does not read, an empty Point, a line with fewer than two positions, and a null geometry. The engine stops at others too. `engine/src/wkb.rs` also refuses a row cut short, trailing bytes, a ring that is not closed or has fewer than four positions, and EWKB flags. This piece's own fixture is a cut row, which item 31 does not name. A reader who follows the pointer would conclude that such a row does not stop a stream. Ordinary files can hold such rows.

The reviewer's narrow read called this sentence true. As a pointer it is; as a list it is not.

**Proposed words** (the advisor's to rule; the present ones are the advisor's, not the human's):

```
Item 31 names rows that stop a stream. A row whose stored geometry is cut short stops it too.
```

| Clause | Code or evidence |
|---|---|
| Item 31 names rows that stop a stream | its four kinds; claims no full list |
| a row cut short stops it too | the `truncated: wanted {N} bytes at {}` refusal in `wkb.rs`; E1's detail (quoted) `engine.wkb: wkb: truncated: wanted 8 bytes at 5` |

Sentence 2's "such a row" still refers rightly to both. Item 31 stays untouched. The item's byte count and hash change with it.

# 4. The ten sights of §8

All ten are clear.
- **1, files:** the table's files, with `KNOWN-LIMITATIONS.md` by Amendment 1. No code line of `tileViewportStreamManager.ts`.
- **2, the canvas's marks and the latch:** clear, see part 6.
- **3 to 7 and 9:** nothing found in the diff.
- **8, an ignored test:** the one `#[ignore]` is the fixture generator, which §3.2 declares.
- **10, a VOID run called a pass:** the first E1 is recorded as VOID, and a second attempt was refused at its start.

Size: 845 lines in 9 files. The ceiling is 931, the stop 980, and every file is within its own ceiling. No class 8 is owed.

# 5. §2.1 to §2.3 against the code

- **§2.1:** every bullet is in the code by the symbol it names. One statement is not strictly true, the reissue's "changes no behaviour" (finding 4).
- **§2.2:** holds. No string and no builder of a line is in the diff.
- **§2.3:** holds. Re-delivered rows cost nothing against the cap, because `ingestTileBatch` counts only rows without an owner, so the new ask cannot itself trip the budget.

**Orders walked, none giving a false complete**

| Order | What holds |
|---|---|
| fails, then superseded or evicted, then back | the key stays; asked again (F8 for the view left) |
| fails, asked again, Cancel | the key stays, no mark; the next plan asks (F12) |
| fails, then a new stream is trimmed | both the key and the partial mark stay |
| fails while others run, then a pan | the plan clears `failedCoveringTerminals`; the key asks again |
| the new ask is refused | the "not loaded" sentence (F9) |
| the queue is full | `coveringTruncated` stops a complete reading |
| clean end after a failure, a row lost elsewhere | still incomplete through the canvas (F10) |
| first look fails, then a plan | every covering tile is fetched itself (F13) |
| filter change | everything is let go, the set cleared |
| the app's own cancel, late terminal | `mintAndStart`'s sink returns before `onTerminal` for a self-cancelled handle, so no key is written or deleted |

- **Asked for with no camera change:** none, beside the declared single retry after `engine.connections_exhausted`. A queued tile that starts later belongs to its own plan.
- **Never asked for again while in view:** none. It can be put off by the over-budget flag without headroom, the queue's limit, or the far zoom-out in part 3.

# 6. What the user is told

| Moment | Sentence | True |
|---|---|---|
| At rest after a failure | part of this view failed to load | yes |
| A plan that leaves tiles to fetch | nothing | yes; a gap §2.4 declares |
| Fails again | the failure sentence | yes |
| New ask refused | some areas were not loaded | yes |
| Ends clean | the complete sentence | yes |
| Cancel during the new ask, then a move | filling stopped, then nothing, then the outcome | yes |
| Over budget | the over-budget sentence, its branch first | yes |
| First look failed after rows, then a plan | the failure sentence, then nothing | yes |

No sentence is shown when untrue that was not shown there before. Between a camera change and its plan (120 ms) the old sentence still stands, as for the complete sentence today.

**In so many words (§9):**
1. No failure can reach the over-budget latch. `manager.setOverBudget` is called only by an over-budget ingest and by the plan's fit check. That check reads the vertex total and `isTileCutShort`. A failure writes neither.
2. No word of a string changed.
3. No code that builds a shown line changed.
4. By the two flag lines of §2.1 only the failure sentence goes at another moment than before.
5. Each clause of the note for ADR-028 is true of the code.

# 7. The tests

- **Claims:** C1 by F1, F2, F8, F9. C2 by F1, F2, F8. C3 by F3, F4, F9, F11. C4 by F5. C5 by F6, F7, F12. C6 by the suite. C7 by F1, F3, F13. Each can fail.
- **Mutations:** the worker reports 14 of 14 red as named, and red on the base exactly the predicted eleven. M10's F5 and M11's F3 fail at a set-up assertion, not at the one §4.4 names. Other tests fail at the named property, so this is a departure to record, not a gap.
- **The suite:** E1's log shows 5 of 5, with 10,240 rows delivered before the failure and a second stream for the same tile. E2's log shows (c) and (d) failing on the base, with 21 of 22 readings the complete sentence. That is direct evidence of both the fault and the repair.
- **Its choice of tile** is narrower than §4.2: it takes the first failed terminal and ends VOID if that stream had no batch. It can only void a run, not pass one falsely.

**Covered by no test**

| Case | Said by the form |
|---|---|
| Cancel over a failed tile that already carries a partial mark | no |
| the new ask held back by the queue's limit or the over-budget flag | the condition, in C2; not that it is untested |
| a failed tile evicted, not only out of view, and brought back | no |
| the clear in `reissueUnrestricted` | no |

None is blocking: each follows from a line read above.

# 8. The pieces behind

I was not given row 34's form, so its facts F2, F3, F4 and F8 are not compared by text. For whoever re-reads them:
- "Whole" is now `isTileWhole`, no longer the canvas's answer alone. A new reader must use it.
- A `Completed` end deletes the key. If the covering fix ever ends a stream `Completed` with rows left out, the tile reads whole. It needs its own record.
- A new way to stop a stream must decide about `tilesEndedShort`, as `relinquishFill` does.
- A refill through `reissueUnrestricted` clears the set and lets every tile go. A refill that keeps tiles must not clear it.
- `onTerminal` writes the canvas's marks, then the two failure records, then emits. New writes go before the emission.
- Nothing here makes either piece wrong.

# 9. Posture

- **Posture (a)**, docs/09: changes nothing.
- **Posture (b)**, the data plane's admission of a consumer (ADR-019, ADR-020): changes nothing. Ordinary single-use tickets under the same limits, possibly more of them.
- **Posture (c)**, the page's calls, commands and capabilities/: changes nothing. The same calls, possibly more often.
- **Posture (d)**, Rust: reaches one integration test binary, `manual_walkthrough_fixtures` in the kernel, by one ignored generator. No product Rust.
- **ADRs:** none needs a note beyond this one, an amendment or a new ADR.
- **Three rules:** §2.7 holds at HEAD. Its three quotes match item 5 of the filed message word for word. No operation, control or camera write is touched.

# 10. Findings

| # | Class | Place | Finding | Blocks |
|---|---|---|---|---|
| 1 | Correctness, words only | `KNOWN-LIMITATIONS.md`, item 106, sentence 1 | reads as a full list and is not one | the merge, until the advisor rules the words of part 3; no re-gate |
| 2 | Documentation | `candidateArmSession.ts`, `emitResidencyStatus`, the S-4 invariant comment | says the flag is set true "in two places"; there are now three. The invariant still holds: the third also needs `hasPlanned` | no |
| 3 | Documentation | `KNOWN-LIMITATIONS.md`, item 106, its source comment | names the queue only; the over-budget flag can also put the ask off | no |
| 4 | Documentation | `candidateArmSession.ts`, `reissueUnrestricted`, the comment at the clear | "changes no behaviour" is no longer strictly true: without the clear, a Cancel in the new generation would skip the partial mark of a tile that failed in the old one | no |
| 5 | Documentation | the closing amendment and the PR body | departures to record, below | no |

No Evidence or Architecture finding.

**Words for 2** (not the human's):
```
the flag is set `true` in three places, the `settled-partial-failure` and `settled-partial` branches above and the `settled-complete` path just below, and each requires `hasPlanned`
```
Check: the three assignments in `emitResidencyStatus`; `settledState` gives none of the three without `hasPlanned`.

**Words for 3** (in place of the comment's last sentence; not the human's):
```
The new ask for the area can be put off when the queue of tiles to fetch is full, or while the view is over its render budget with no room left; the area is then asked for at a later plan.
```
Check: `capacity` and `headroomDespiteOverBudget` in `onCameraChange`.

**Words for 4** (not the human's):
```
every tile is let go here, so no failure stands in the new generation; this also bounds the set
```
Check: `clearAllTiles` in the same function.

**For 5, record:**
- §5 R5 says `verify-mutation` exits 0. At HEAD it exits 1, on the ignored generator alone; the 13 tests are found.
- M10's F5 and M11's F3 fail at set-up.
- The suite's narrower choice of tile.
- The two E1 attempts that did not count.
- In `e2e/README.md`, exit code 2 also covers a fatal error, which its list leaves out.

# Files read

**D:/wt-data/leada-gate-1222/a/**, whole: diff.txt, numstat.txt, log.txt, worker-report.md.

**D:/wt/read-main-1d1ebfe8/**
- whole:
  - governance/forms/frontends/A-TILE-WHOSE-STREAM-FAILED-PART-WAY-IS-ASKED-FOR-AGAIN-PREREGISTRATION.md
  - the rulings ADV-2026-12-22-26, -33 and -37, and the human's message of 2026-12-17, in state/directives/
  - the five files state/consults/gates/2026-12-22-a-failed-tile-stream-lead-a-*
  - docs/01_Principles.md, docs/02_Architecture.md, docs/09_Security_and_Privacy.md
  - docs/adr/: ADR-006 and ADR-028
- in part: ADR-010 (rules 5 to 7), ADR-019 (first 120 lines), ADR-020 (by search), KNOWN-LIMITATIONS.md (item 31, the rest by search), frontends/shell/src/residency/candidateArmSession.ts, frontends/shell/src/streaming/tileViewportStreamManager.ts

**D:/wt/leada-repair-1222/**
- whole, in frontends/shell/src/: canvas/tileResidentSet.ts, canvas/tileIngest.ts, canvas/tileGridConstants.ts, residency/residencyStatus.ts
- in part or by search:
  - frontends/shell/src/: canvas/WorkingCanvas.tsx, canvas/tileGrid.ts, App.tsx, residency/candidateArmSession.ts, streaming/tileViewportStreamManager.ts, and the rest of the source for names
  - engine/src/: stream.rs, wkb.rs

The new test file and the suite were read in the diff.

**D:/wt-data/leada-repair-1222/w/**, whole: w-08-summary.log, w-24-summary.log, w-24d-mutation.log, w-26-e1.log, w-28-e2.log.

**Not read:** row 34's form; `adapterWs.ts`; docs/08; the probe reports; CI, which the custodian reads.

# Departures

- I read `candidateArmSession.ts` and `tileViewportStreamManager.ts` in the piece's checkout, though the diff touches both and the brief says to read there only files it does not touch. What I saw at every changed line matches the diff's HEAD side, and the second file differs from main by two comment lines.
- In main's checkout I also read `KNOWN-LIMITATIONS.md` and those two source files, which the brief does not list by name there.
- My context was cut once. The diff, the form and ADR-028 were read whole before the cut and used afterwards through my notes, with the diff's product part read again.
- I have no shell and no clock: the 150 minutes, hashes and byte counts are not measured by me.

No call was refused.

---

*Custodian's filing note (2026-12-23): the architect's build gate of the repair of lead A, as it arrived (18563 bytes, sha256 f529291a6fc512c72e5635a74bdfca0dac1f70a724c7fef83be14b1bcff32200). The line with the report path was added by the custodian; the report came without it. It read only; every run it speaks of is the build worker's. The one sentence it finds untrue is the advisor's wording and goes back to the advisor before the merge.*
