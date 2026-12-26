VERDICT: PASS WITH NOTES — v0.2 twin 1, form gate, reviewer: blocking 2; corrections 12; rows of 2.2 right 4 of 5, a place missed 1; caps right 7 of 7; mutation sets right 7 of 8; probe cases right 9 of 9; clauses untrue 2; posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: form-draft-1.md (sha256 1d0b71877069e8f95dbf7ec59fd28869a71011e68080d00fbe8fc58b0f464151) against release/v0.2 at 514f9e11 (`release/v0.2 @ 514f9e11f640ec9a53b3dcfa6528020263ee4bed`).
REPORT PATH: state/consults/gates/2026-12-24-v0-2-twin-1-a-tile-that-loses-rows-reads-incomplete-form-gate-reviewer.md

Every test or mutation outcome below is a PREDICTION, by reading and by a model script of mine. No test, build or app was run. The hash results are real computations. Commit the form with my pairs; no redesign.

## What blocks (both Evidence, both in §5 R6)

1. **The recipe for the two probe files does not give the four hashes the form demands, so stop 4 fires on correct work.** Pair R1.
   - The four hashes are right, but only with steps the form leaves out.
   - The first fence also has a stand-in on line 2, a bracketed line. The form says only the second fence lacks the copyright line.
   - The first file needs CR LF line ends; the second needs LF.
   - The form does not say how the files for caps 11 and 19 are made.

   | File, cap | As the form says | Line 2 put back, LF | Line 2 put back, CR LF |
   |---|---|---|---|
   | leadsAB, 7 | 22248 bytes, differs | 22254 bytes, differs | 22677 bytes, EQUAL |
   | leadsAB, 11 | not computed | 22255 bytes, differs | 22678 bytes, EQUAL |
   | leadC, 15 | same as the next column | 26887 bytes, EQUAL | 27429 bytes, differs |
   | leadC, 19 | how to change the cap is not said | 26887 bytes, EQUAL | 27429 bytes, differs |

2. **The one command runs all nine cases, but the second pair is declared as seven with B1 and B1g skipped.** Pair R2. The files hold no skip, so at caps 11 and 19 those two would run with no prediction. P2 reports "Tests 7 passed | 2 skipped (9)", so a filter was used there. Both files also append their lines to files in TMP, so each pair needs an empty folder of its own.

## 1. §0.3, the later commits
True. I compared every line the piece added with every line later main commits removed.

| Commit | Piece lines it removes | Repairs a code line of the piece? |
|---|---|---|
| f585cfcdc | 3, comments | no |
| d03e9ce51 | 3, comments | no |
| afd87d0ea, 6aa0b8edf, 19be24792 | none | no |

"Five" holds at main 8b6226ad only. Pull request 479 (merge 096831fba) has since changed `candidateArmSession.ts` and ADR-028. It removes no piece line. Pair R7.

## 2. §2.2, the branch against main

| Row | Verdict | Proof |
|---|---|---|
| D1 | right | `ingestTileBatch`: `projected = tileSet.totalResidentVertices + batch.totalVertices`. Also part of it: the branch lets empty far tiles go before A, with no effect on any assertion |
| D2 | right | one `onCameraChange` in `handleViewportChange`; main has the `plannedUnderFlag` second plan |
| D3 | **place named wrong**, conclusion right | Item 68 is about the time between a new first data load's start and its stream, not a tile's. Main repairs it with `untiledLookGeneration`. Pairs R4, R5 |
| D4 | right | The branch has per-tile `issueEpoch` counts; main has `issueEpochCounter` and `releaseIssueEpoch`. The order in `onCameraChange` is the same |
| D5 | right | the file is absent on the branch |

**A place missed, harmless.** On main the tile sink's `onTerminal` and batch path also call `deps.onTileRequestIssued?.(…)`. The branch has no such call, so "The same on both" is not exact for `onTerminal`. The repair does not use it. Pair R6.

The other "same on both" lines hold. The session's remaining code difference is the `keepCamera` option. `tileResidentSet.ts` differs only by main's `ownerOf`.

## 3. §4.2, by my model
Vertices are at 4 per row. "Counted" is resident plus the whole batch.

| Test | Cap 19 | Cap 24 | Form's cap | Right |
|---|---|---|---|---|
| S1 | 12, 16, then 20 counted: A let go; ids 1 3 4; green | 20 fits, A stays, reads complete; RED | 19 | yes |
| S2 | the same through V: A let go; ids 1 7 8; green | 20 fits, A stays; RED | 19 | yes |
| S3 | T's [2,3] counts 20, trimmed to [2], over budget; RED | 20 fits; the move leaves 8; end 12, ids 1 3 4; green | 24 | yes |
| S4 | at most 12; green | green | 19 | yes |
| S5 | trimmed as S3; RED | ids 1 3; green | 24 | yes |
| S6 | trimmed twice; RED | T's second fetch: 12 + 12 = 24, fits exactly, nothing let go; 16 resident; green | 24 | yes |
| S7 | trimmed; RED | 20, then 8, then 16; green | 24 | yes |
| S9 | trimmed; RED | 20, then 8, then 16, ids 1 2 3 5; green | 24 | yes |
| S10 | at most 12; green | green | 19 | yes |

(The form's table has seven rows for these ten tests, S8 having two.)

**S8, all 34 orders**

| Events at | Recovery at | Red | Camera changes needed |
|---|---|---|---|
| 19 | 24 (the form) | 0 | none for 14 orders, one for 20; most counted 24 |
| 19 | 19 | 20, for example `[a1 a2 t1 t2 t3 M]` ends over budget after two changes | |
| 24 | 24 | 20: id 5 stays resident | |

**S6's "24, which fits exactly" is right, and so is S8's recovery at 24 for all 34 orders.** No order needs more than 24.

**No other cap keeps more of main's file.**
- S1 and S2 are red at every single cap from 20 to 24, and S8 is too when one cap serves its whole run. S3, S5, S7 and S9 are red at 19.
- S6 is red at 20 to 23.
- Fewer rows would change main's assertions. Two values are the smallest change.

## 4. The getter
It should reach the product. Every product read is inside a function, and none copies the value at module load.

| Reader on the branch | When it reads |
|---|---|
| `canvas/WorkingCanvas.tsx`: `pushBatch`, `pushTileBatch`, `applyTileViewportContext` | at the call |
| `canvas/residentSet.ts`: `addBatch` (baseline arm) | at the call |
| `residency/candidateArmSession.ts`: `hasHeadroom()`, one read for both users, the manager's accessor and the `stalled` word in `emitResidencyStatus` | at the call |
| `canvas/tileIngest.ts` | takes it as a parameter |
| `canvas/limits.ts`: the ceiling error's message | its own binding; **the mock does not reach it** and it keeps the shipped number. Baseline arm only, harmless |

Headroom moves with it: 17.1 at cap 19, 21.6 at cap 24. K0 is the proof in the runner.

## 5. §4.4, mutations

| Mutation | Form's set, S tests | My model | Right |
|---|---|---|---|
| M1 | S1 S2 S3 S5 S6 S7 S8 S9 | the same (S8 in 4 orders) | yes |
| M2 | S3 S5 S6 S7 S8 S9 | the same (S8 in 1 order) | yes |
| M3 | S3 S5 S6 S7 S9 | the same; S8 green | yes |
| M4 | S9 | the same | yes |
| M5 | S4 S5 S7 S9 | **S3 S4 S5 S6 S7 S9** | no |
| M6, M7 | none | none | yes |
| M8 | S6 S10 | the same | yes |
| K0 | S3 S5 S6 S7 S8 S9 | the same (S8 in 20 orders) | yes |

- U1 to U3 are by reading only, and agree.
- **M5.** At cap 24 T's [4] counts 16 + 4 = 20 and fits, so A stays and the view reads complete. On main at 19 that batch let A go. Extra reds are no stop, so not blocking. Pair R3.
- **S8 under M3 stays green, but with no margin.** 14 orders need no change, 16 need one, and 4 need exactly two, which is the limit.

## 6. §5, the runs
- **R1.** The set is right: my base model gives S1 S2 S3 S5 S6 S7 S8 S9 S10, with S4 green.
- **R5.** The four scripts exist on the branch. The piece's added lines carry no `path:line` cite and no hash reference. The files they name that live only on main therefore should not fail `verify-cites`.
- **R6's table.** 9 of 9 cases right, by the probe files' own steps. One omission: at caps 7 and 15, C1, C3 and C4 each print one line more than P1, the over-budget event of the camera change. Pair R11.
- **The seven stops.** All reachable and decidable, stop 4 only with R1. Stop 6's limit of two changes holds at the head, where one is the most needed.
- **R7.** All three commands exist on the branch:

| Suite | Needs |
|---|---|
| `e2e:regression` | eight fixtures; K7 is there and expects the "not loaded" words, waiting up to 60 s after the last notch |
| `e2e:selection` | `filter-zoned`, `100k-happy-path`, `multipolygon-f1`, `point-p1`, `line-l1`; reads `SPATIAL_IDE_AUDIT_LOG` |
| `e2e:open-fills-fit-view` | `100k-happy-path` with a fixed sha256, and an exe from `npm run build:measure`, which the form does not name. Pair R12 |

The suites read fixtures from the main checkout's `target` folder by absolute path. All nine files they name are there.

## 7. §2.3 and §2.4, clause by clause

**ADR-028's note: 0 untrue.**

| Paragraph | On the branch | Symbol |
|---|---|---|
| Trigger | true as a pointer to main's record | none |
| Completeness | true | `isTilePartial`, `addBatch`, `markTileComplete` |
| Protection | true | `clearTile`, `evictTile` |
| The latch | true | `applyTileViewportContext`, `isTileCutShort` |
| What is left | true | `clearTile`'s last-plan protection, then the candidate loop |
| Consequences | true | `emitResidencyStatus` |
| Reopen | true as a condition. Near the budget a second fetch can raise the over-budget words here, but item 98's count is what raises them | `ingestTileBatch` |

**Item 98's proposed sentence: 2 clauses untrue in ordinary use.** Not blocking, because the form calls it a proposal the advisor rules later. The item's comment marks the wording as the advisor's, not the human's. Pairs R9, R10.

| Clause of the draft | Verdict |
|---|---|
| "Until such a feature is back the status line does not say" all are shown | **Untrue once you pan to a view without that tile.** That view can read complete while the feature is still gone (`isFillComplete` reads only the covering tiles) |
| the next pan or zoom asks for it again | **Untrue while that tile is still loading.** `onCameraChange`: `if (this.tileState.has(tileKey)) continue;`. It also fails in a view needing more tiles than `capacity` |
| unless the map is over its budget | true enough. With headroom it still asks, so R9 uses item 97's own phrase |

Clause check of my words in R9:

| Clause | Code |
|---|---|
| while the view shows the tile's area and the feature is not back | `isFillComplete`, through `isTilePartial` |
| once it has finished loading | `tileState` no longer holds it, so it is a candidate |
| unless the map has stopped asking | `overBudgetFlag` without `hasHeadroom` |
| or more tiles than it can ask for | `capacity` and the truncated cover |

One timing case for the source comment: right after a pan, before the 120 ms debounce runs, the old words still stand.

C3 in §1 has the same gap about a running stream. Pair R8.

**Row L5's clause: true.** After the twin both the `settled-partial` and the `settled-complete` branch set `standingWithinBudgetComplete`. The over-budget and partial-failure branches still set it to false. The row's text there is not marked as the human's in what I read.

**Items 7, 68, 97, 101 and 102** stay true.

## 8. §7, sizes
Every sum is right: 67/73, 673/713, 28/34, 768/820, 8 files.

| File | Added + removed in the diff | Form |
|---|---|---|
| `tileResidentSet.ts` | 25 + 9 = 34 | 34 |
| `WorkingCanvas.tsx` | 11 + 7 = 18 | 18 |
| `candidateArmSession.ts` | 8 + 7 = 15 | 15 |
| `tileResidentSet.test.ts` | 51 | 51 |
| the lost-rows test | 613, plus §4.2's lines | 622 |
| ADR-028 | 18 | 18 |

The words files cannot be counted before the advisor rules. 8 with a ceiling of 14 is plausible.

## 9. The five questions
1. **The note byte for byte?** Yes: every clause holds on the branch, and the ADR is the same blob before it.
2. **The second cap?** Yes: no single cap serves both S1 and S3.
3. **Item 98's sentence?** Yes in substance, in the words of R9, because two clauses of the draft fail in ordinary use.
4. **Row L5's clause?** Yes: both branches set the flag that sends the event.
5. **May "the same run" be the two probe runs?** Yes: they are the runs that showed this fault on this branch's code. The one app run filed on 2026-12-22 reports this fault's sentence 0 times.

## 10. Posture
- (a) docs/09: changes nothing.
- (b) Data plane admission of a consumer (ADR-019, ADR-020): changes nothing.
- (c) What the page may call, or `capabilities/`: changes nothing. The same commands are called; a tile may be asked for again.

## CORRECTIONS

**R1** — §5, R6, how the two files are made. BLOCKING

OLD
```
The two files are made again from the fences in `state/consults/2026-12-22-two-leads-beside-row-34-a-false-complete-sentence-probe-tester-report.md`. The second fence leaves out the copyright line, which is put back. Their hashes are checked before each run. They stay untracked and are removed after.
```
NEW
```
The two files are made again from the two `tsx` fences in `state/consults/2026-12-22-two-leads-beside-row-34-a-false-complete-sentence-probe-tester-report.md`. In both, line 2 becomes the copyright line that line 2 of `frontends/shell/src/canvas/tileIngest.ts` carries: the first fence holds a bracketed line in its place, the second an empty line. The first file, leadsAB, is written with CR LF line ends, the second, leadC, with LF; each ends with one line end. For the second pair one line changes in each file, the mock's return line: `MAX_RESIDENT_VERTICES: 7` becomes `MAX_RESIDENT_VERTICES: 11` in leadsAB, and `MAX_RESIDENT_VERTICES: 15` becomes `MAX_RESIDENT_VERTICES: 19` in leadC; no comment changes. Their hashes are checked before each run. They stay untracked and are removed after.
```

**R2** — §5, R6, the command. BLOCKING

OLD
```
`npx vitest run src/residency/candidateArmSession.leadsAB.probe.test.tsx src/residency/candidateArmSession.leadC.probe.test.tsx`
```
NEW
```
For the first pair, all nine cases:

`npx vitest run src/residency/candidateArmSession.leadsAB.probe.test.tsx src/residency/candidateArmSession.leadC.probe.test.tsx`

For the second pair the same command with `-t "[AC][1-4]:"` after it, which runs A1 to A3 and C1 to C4 and skips B1 and B1g (7 passed, 2 skipped). Each pair runs with TMP and TEMP set to an empty folder of its own, because the files append their lines to `leads-lines.txt` and `leadc-lines.txt` there.
```

**R3** — §4.4, the set of M5. NOT BLOCKING

OLD
```
| U1 U2 U3 S1 S2 S3 S5 S6 S7 S8 S9 | S3 S5 S6 S7 S8 S9 | S3 S5 S6 S7 S9 | U3 S9 | S4 S5 S7 S9 | U2 | U3 | S6 S10 |
```
NEW
```
| U1 U2 U3 S1 S2 S3 S5 S6 S7 S8 S9 | S3 S5 S6 S7 S8 S9 | S3 S5 S6 S7 S9 | U3 S9 | S3 S4 S5 S6 S7 S9 | U2 | U3 | S6 S10 |
```

**R4** — §2.2, row D3. NOT BLOCKING

OLD
```
| D3 | The time between a tile's request and its stream | Not repaired (item 68). | Repaired. | **Holds.** The repair acts on delivered rows. Item 68 stays as it is. |
```
NEW
```
| D3 | The time between a new first data load's start and its stream, in `candidateArmSession.ts` | Not repaired (item 68). | Repaired, by `untiledLookGeneration`. | **Holds.** The repair acts on delivered rows. Item 68 stays as it is. |
```

**R5** — §1, the not covered list. NOT BLOCKING

OLD
```
**Not covered, beside the piece's own list:** the pan after a paused view (item 97); the time between a tile's request and its stream (item 68); a tile whose stream failed (twin 2).
```
NEW
```
**Not covered, beside the piece's own list:** the pan after a paused view (item 97); the time between a new first data load's start and its stream (item 68); a tile whose stream failed (twin 2).
```

**R6** — §2.2, the same on both. NOT BLOCKING

OLD
```
- `emitResidencyStatus` with its `settled-partial` branch; `onTileSuperseded`; `onTerminal`;
```
NEW
```
- `emitResidencyStatus` with its `settled-partial` branch; `onTileSuperseded`; the tile sink's `onTerminal`, but for main's call of `onTileRequestIssued` there and in the batch path, which the branch does not have and the repair does not use;
```

**R7** — §0.3, the closing sentence. NOT BLOCKING

OLD
```
So the twin carries no line that is untrue on the branch because main corrected it later. The two comments are true until twin 2 changes the code they describe.
```
NEW
```
So the twin carries no line that is untrue on the branch because main corrected it later. The two comments are true until twin 2 changes the code they describe. "Five" is counted at main 8b6226adb3cc338e4f024a8057f2e84ea21baf89. Pull request 479, merged after it at 096831fba, changes `candidateArmSession.ts` and ADR-028 again; it removes no line of this piece.
```

**R8** — §1, C3. NOT BLOCKING

OLD
```
- **C3, recovery, on this branch.** While the row is not on the map, the tile is asked for again at the next camera change that covers it. If its rows fit **when they are counted whole on top of what is already resident**, it reads complete with the rows resident. *Falsified by* S6. The same two things as on main can put the ask off. A third exists here: the pan after a paused view (the branch's limitation item 97).
```
NEW
```
- **C3, recovery, on this branch.** While the row is not on the map, the tile is asked for again at the first camera change that covers it after its own stream has ended. If its rows fit **when they are counted whole on top of what is already resident**, it reads complete with the rows resident. *Falsified by* S6. The same two things as on main can put the ask off. A third exists here: the pan after a paused view (the branch's limitation item 97).
```

**R9** — §2.4, item 98's proposed sentence. NOT BLOCKING

OLD
```
  > Until such a feature is back the status line does not say that all features in view are shown, and the next pan or zoom that still shows that tile's area asks for it again, unless the map is over its budget (item 97).
```
NEW
```
  > While the view still shows that tile's area and such a feature is not back, the status line does not say that all features in view are shown. Once that tile has finished loading, the next pan or zoom that still shows its area asks for it again, unless the map has stopped asking for tiles to stay within its budget (item 97) or the view needs more tiles than the map can ask for at once.
```

**R10** — §2.4, the clause table under it. NOT BLOCKING

OLD
```
  | the next pan or zoom asks for it again | the candidate loop of `onCameraChange` takes an incomplete tile in view |
  | unless over its budget | the over-budget flag without headroom stops candidates |
```
NEW
```
  | once it has finished loading, the next pan or zoom asks for it again | `onCameraChange` skips a tile it still tracks (`tileState`); an incomplete tile it does not track is a candidate |
  | unless the map has stopped asking | the over-budget flag without headroom stops candidates |
  | or the view needs more tiles than it can ask for | `capacity` in `onCameraChange`, and a truncated cover |
```

**R11** — §5, R6, the note under the table. NOT BLOCKING

OLD
```
At caps 7 and 15 the over-budget words in C1, C3 and C4 come from a tile the probe's low cap really trims, not from a lost row.
```
NEW
```
At caps 7 and 15 the over-budget words in C1, C3 and C4 come from a tile the probe's low cap really trims, not from a lost row. There each of the three also prints one line more than in P1, the over-budget event of the camera change, with feature count 1.
```

**R12** — §5, R7, the third suite. NOT BLOCKING

OLD
```
- `npm run e2e:open-fills-fit-view -- --measure-build <exe>`, for its pass or fail and not for its numbers.
```
NEW
```
- `npm run e2e:open-fills-fit-view -- --measure-build <exe>`, the exe made on the branch by `npm run build:measure`, for its pass or fail and not for its numbers.
```

R3 to R12 are to be fixed in the same commit as the form; none needs a new gate. Output of the pair check (D:/wt-data/twin1-1224/r/w/pairs.mjs):
```
R1 line 191 once=true contiguous=true shared=false differs=true
R2 line 189 once=true contiguous=true shared=false differs=true
R3 line 163 once=true contiguous=true shared=false differs=true
R4 line 75 once=true contiguous=true shared=false differs=true
R5 line 55 once=true contiguous=true shared=false differs=true
R6 line 81 once=true contiguous=true shared=false differs=true
R7 line 44 once=true contiguous=true shared=false differs=true
R8 line 51 once=true contiguous=true shared=false differs=true
R9 line 105 once=true contiguous=true shared=false differs=true
R10 line 110,111 once=true contiguous=true shared=false differs=true
R11 line 211 once=true contiguous=true shared=false differs=true
R12 line 216 once=true contiguous=true shared=false differs=true
PAIRS-OK 12
```

## What goes to the advisor
1. That the branch takes ADR-028's note byte for byte. My answer: yes.
2. Item 98's sentence, after the build gates. My words are in R9.
3. Row L5's clause. My answer: as drafted.
4. That "the same run" of ADV-2026-12-24-21 item 7 is the two probe runs. My answer: yes.
5. The second cap value, 24, if it is his to rule. My answer: yes.

## Files read
- D:/wt-data/twin1-1224/form-draft-1.md and D:/wt-data/twin1-1224/a/ruling-21.md, whole; D:/wt-data/twin1-1224/a/twin-as-git-makes-it.diff and piece-467.diff.
- D:/wt-data/twin1-1224/a/later-commits-on-main-in-the-same-files.txt, to 28,000 bytes.
- Under D:/wt/read-v02-514f9e11/frontends/shell/src: `canvas/tileIngest.ts` and `canvas/limits.ts`, whole; parts of `canvas/tileResidentSet.ts`, `canvas/WorkingCanvas.tsx`, `residency/candidateArmSession.ts` and `streaming/tileViewportStreamManager.ts`.
- Also on the branch: `KNOWN-LIMITATIONS.md` items 7, 68, 97, 98, 101 and 102 (long ones cut); row L5 of the walkthrough (cut); parts of the three e2e suites, their README, `package.json`, two workflows and `verify-cites.mjs`.
- On main at 8b6226ad: the piece's form (lines cut at 1700 characters), P1, P2 and the probe-file report. The lost-rows test at 3eb59a7d.
- The first 1800 bytes of the 2026-12-22 one-run-of-the-app report.

## What I did not read
approved-37.md; release-to-the-pieces-base.diff; most of 19be24792's text beyond its removed lines; row L6; the insides of `verify-quotes.mjs` and `verify-mutation.mjs`, so I cannot say in advance that they pass on the branch; the architect's gate report, which I did not look for.

## Departures
- Several prints were longer than about 200 lines. Two were longer than the tool shows; both were cut and rerun, and no saved copy was opened.
- My model's first version had M6 and M7 wrong. I corrected those two lines against the test file's own mutation text and ran it again. It was not a check, and the first version is kept as model.mjs.v1. No other result changed.
- My model treats the stream slots as unlimited and stands two empty tiles for all the empty far tiles.
- Files I made, all in D:/wt-data/twin1-1224/r/w: later.mjs, probefiles.mjs, model.mjs, model.mjs.v1, pairs.mjs, pairs.md, lostRows.tsx. Both read checkouts are clean.

Refusals: No call was refused.

---

*Filed by the custodian as it arrived, (22760 bytes, sha256 2f525e436f1c1ef00a4cf9ffee348a1ae35252b85a95f387931f2f25e1a5b333). The custodian's script puts the twelve pairs into the draft, each found once.*
