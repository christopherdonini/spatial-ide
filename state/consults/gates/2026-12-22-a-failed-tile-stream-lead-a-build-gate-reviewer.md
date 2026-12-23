VERDICT: PASS WITH NOTES — failed tile at e732a01f3; own bounds check OK; ceilings held; sights clear; the note's bytes equal; the item's bytes equal; the note 17 of 17 signed; the item 9 of 9 signed; a false complete in the model 0 in the orders that ran (check 3 is PARTIAL: my script crashed at the fifth of ten configurations); R1 as predicted; R2 green; mutations 8 of 8 as named; E1, E2, E3 as predicted; the five words of §9 said; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: `cut/a-failed-tile-is-asked-for-again @ e732a01f3745b90fb7506275912922562088e291`, against BASE cb949856091a0d3374d894c5a0d9bda27dc46135, three-dot. No blocking finding. Six Documentation findings to fix before the merge, and two Evidence notes that do not block.

REPORT PATH: state/consults/gates/2026-12-22-a-failed-tile-stream-lead-a-build-gate-reviewer.md

**Two things to act on first**
1. **My model's controls ran outside a hold**, from about 02:10Z to 02:12Z, one node process. The hold notes show another agent of this project had held the turn since 01:49Z. If its timed series was measuring in those two minutes, my run may bear on its numbers. I judged it a light script at the time; it took over two minutes of processor time, so that was wrong.
2. **Check 3 is not complete.** The budget-cut orders, the new-filter orders, one stream at a time, no queue and the random walks never ran. I did not correct the script, because my limits forbid editing or rerunning a failed check. Whether to order the rest is yours to decide (E-1).

---

# 1. The form's bounds

`node D:/wt-data/leada-gate-1222/r/r-01-bounds.mjs`, exit 0, run once. Its output, whole:

```
OK   HEAD of the checkout :: e732a01f3745b90fb7506275912922562088e291
OK   merge base of BASE and HEAD is BASE :: cb949856091a0d3374d894c5a0d9bda27dc46135
OK   6 commits in the range :: 6
OK   the table read from the form has the number of files it states :: 9 rows, stated 9
OK   the table's ceilings add to the total it states :: 931, stated 931
OK   file KNOWN-LIMITATIONS.md :: +4 -0 = 4, ceiling 14
OK   file docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md :: +16 -0 = 16, ceiling 20
OK   file frontends/shell/e2e/README.md :: +10 -0 = 10, ceiling 14
OK   file frontends/shell/e2e/broken-row.mjs :: +188 -0 = 188, ceiling 190
OK   file frontends/shell/package.json :: +1 -0 = 1, ceiling 1
OK   file frontends/shell/src/residency/candidateArmSession.failedTile.test.tsx :: +530 -0 = 530, ceiling 530
OK   file frontends/shell/src/residency/candidateArmSession.ts :: +27 -11 = 38, ceiling 74
OK   file frontends/shell/src/streaming/tileViewportStreamManager.ts :: +2 -2 = 4, ceiling 8
OK   file kernel/tests/manual_walkthrough_fixtures.rs :: +54 -0 = 54, ceiling 80
OK   sight 1: the set of files is the table's :: 9 files in the diff, 9 in the table
OK   the total :: 845, ceiling 931, stop 980
OK   sight 1: frontends/shell/src/canvas/WorkingCanvas.tsx is not changed :: 293d36dd9998 at BASE, 293d36dd9998 at HEAD
OK   sight 1: frontends/shell/src/canvas/tileResidentSet.ts is not changed :: 9e8613758d00 at BASE, 9e8613758d00 at HEAD
OK   sight 1: frontends/shell/src/residency/residencyStatus.ts is not changed :: 2bcb866f0829 at BASE, 2bcb866f0829 at HEAD
OK   sight 1: frontends/shell/src/App.tsx is not changed :: e5707bf72455 at BASE, e5707bf72455 at HEAD
OK   sight 1: frontends/shell/src/canvas/tileIngest.ts is not changed :: 9b87bcdcffc4 at BASE, 9b87bcdcffc4 at HEAD
OK   sight 1: every changed line of tileViewportStreamManager.ts is a comment :: 4 changed lines, 0 not a comment
     changed code lines of candidateArmSession.ts, 16:
       +  const tilesEndedShort = new Set<string>();
       +  function isTileWhole(tileKey: string): boolean {
       +    return canvas !== null && canvas.isTileCompleteInCandidateSet(tileKey) && !tilesEndedShort.has(tileKey);
       +  }
       -      if (!canvas.isTileCompleteInCandidateSet(tileKey)) return false;
       +      if (!isTileWhole(tileKey)) return false;
       -      standingWithinBudgetComplete = false;
       +      standingWithinBudgetComplete = true;
       -      isTileResident: (tileKey) => canvas?.isTileCompleteInCandidateSet(tileKey) ?? false,
       +      isTileResident: isTileWhole,
       +      if (terminal.kind === "Completed") tilesEndedShort.delete(tileKey);
       +      else tilesEndedShort.add(tileKey);
       +            firstLookFailureStanding = true;
       +      tilesEndedShort.clear();
       -        canvas?.markTilePartial(tileKey);
       +        if (!tilesEndedShort.has(tileKey)) canvas?.markTilePartial(tileKey);
OK   sight 5: the only literals on changed code lines are the terminal kind :: ["+\"Completed\""]
OK   sight 5: the count of status events built in the session is the same :: 25 at BASE, 25 at HEAD
OK   sight 8: frontends/shell/e2e/broken-row.mjs has no line removed :: status A, removed 0
OK   sight 8: frontends/shell/src/residency/candidateArmSession.failedTile.test.tsx has no line removed :: status A, removed 0
OK   sight 8: kernel/tests/manual_walkthrough_fixtures.rs has no line removed :: status M, removed 0
OK   sight 8: no skip, todo, fails or only is added :: 0 of 772 added lines
OK   sight 9: ingestTileBatch in the new test file :: 0 times
OK   sight 9: TileResidentSet in the new test file :: 0 times
OK   sight 9: tileResidentSet in the new test file :: 0 times
OK   sight 9: the modules replaced are those of the lost-rows test :: ["../canvas/limits","../diagnostics/log","../instrument/residencyInstrument","../skp/client","../streaming/adapterWs","../streaming/dataPlaneClient","@deck.gl/core"]
OK   the cap in the new test file is 19 :: MAX_RESIDENT_VERTICES: 19
OK   the note's fence is what the ruling states :: 2305 bytes, sha256 6a98d591602d98af4b84b3bc5b358dfe9739d25b2aa04272563e3c1186cc5e08
OK   the item's fence is what the ruling states :: 766 bytes, sha256 dddac56e4f37f9b53893ec690f4e5aec44fd5743110f4c059522b10ddea14642
OK   ADR-028: no line above the note is changed :: the first 51904 bytes compared
OK   ADR-028: what follows is one empty line, the note, one line end :: 2307 bytes, wanted 2307
OK   the note's bytes at the end of ADR-028 :: sha256 6a98d591602d98af4b84b3bc5b358dfe9739d25b2aa04272563e3c1186cc5e08
OK   KNOWN-LIMITATIONS: no byte above the item is changed :: the first 362883 bytes compared
OK   the item's bytes :: 766 bytes, sha256 dddac56e4f37f9b53893ec690f4e5aec44fd5743110f4c059522b10ddea14642
OK   the item's number is the next free one :: 106; the highest at BASE 105, on main 105
OK   item 31 is not changed by a byte :: 6332 bytes, sha256 2ebb7b714e396ad97175a4cfc40a215542986c6173c2f148640a065c624aaf38
OK   the sentence quoted in the item is the string the app holds :: Filling has finished for this view, but part of this view failed to load; pan or zoom to retry.
OK   13 tests, each once :: 13
OK   the mutations named above F1 :: M13 at 807 characters, M2 at 355 characters
OK   the mutations named above F2 :: M6 at 334 characters
OK   the mutations named above F3 :: M11 at 400 characters
OK   the mutations named above F4 :: M5 at 386 characters
OK   the mutations named above F5 :: M10 at 313 characters
OK   the mutations named above F6 :: M4 at 365 characters
OK   the mutations named above F7 :: M8 at 407 characters
OK   the mutations named above F8 :: M1 at 322 characters
OK   the mutations named above F9 :: M3 at 413 characters
OK   the mutations named above F10 :: M9 at 430 characters
OK   the mutations named above F11 :: M7 at 281 characters
OK   the mutations named above F12 :: M12 at 362 characters
OK   the mutations named above F13 :: M14 at 403 characters
own bounds check OK: 0 comparison(s) failed
```

**Departure: my scripts are given by hash, not whole.** They stand in `D:/wt-data/leada-gate-1222/r`; the file is the authority, and a retyped copy would not be. Please append them from there.

| File | Bytes | sha256 |
|---|---|---|
| r-01-bounds.mjs | 11816 | 64f4898a58bf935207b8482917373593ec5c3595f287c3f5707677050a2389a0 |
| r-02-loader.mjs | 6607 | 956bf469d234f4e256ccb94ceae6885e5251c92d992d0c657bbc8ebfb8ac1c44 |
| r-02-probe.mjs | 467 | 33b80816a9919949a0d5f85498ae1dfcf4a1808d7aa0edbffe978f2a3a9d78c1 |
| r-03-model.mjs (crashed) | 22969 | bbfd71e2d7958637124e02db82b3270994bb9566529cb7218b1b6c5cb6302d84 |
| r-04-model.mjs | 22962 | 0d28dc8b9b575274697536a80421af84ea5023359d432cf15ab657b50dcf29de |
| r-05-compare.mjs | 2086 | 10fa2986e8a33c7acc110600497358ca1920d868f92c8a6710229d4cc845e8b4 |

# 2. The change against the form (by reading)

- **§2.1:** every member is present. The product file has not changed since f585cfcdc (`git diff --quiet`, exit 0).
- **The two readers:** `isFillComplete`'s loop and the manager's `residency.isTileResident` both read `isTileWhole`, as §2 gives them.
- **Where the key set changes:** the only add and delete are in the manager's `onTerminal`. The only clear is in `reissueUnrestricted`, beside `canvas.clearAllTiles()`. No plan clears it.
- **Sights 2, 3, 4, 6, 7, 10:** clear. Nothing of the set reaches the canvas's marks. The one line in `relinquishFill` withholds a mark and never adds one.
- **Seams:** the predicate returns the boolean `TileResidencyAccessor` expects. F1 to F13 drive it through the real session, manager and canvas. Nothing new is exported.

# 3. The model — PARTIAL

**What it is.** The real `candidateArmSession.ts`, manager, `TileResidentSet`, `ingestTileBatch`, grid and status reducer, loaded into plain node by module hooks. The kernel, the logs, the debounce's clock and the canvas's thin glue are replaced by hand. Its counts are the model's, not the product's.

**Controls** (`node r-04-model.mjs controls`, exit 1, each stopped at 40,000 states). The exit code comes from my own latch invariant, which raised false alarms on the head.

| Variant | Complete with a row missing | Other invariants broken |
|---|---|---|
| head | 0 | latch alarm 2,318 |
| base | 3,525 | failed tile in view not asked for 7,080; failure sentence stands while filling 999; failure sentence with all loaded 147; latch alarm 2,913 |
| M1 | 1,925 | failed tile in view not asked for 3,490; latch alarm 2,918 |
| M3 | 572 | latch alarm 2,318 |
| M4 | 0 | latch alarm 18,355 |
| M11 | 0 | asked with no camera change 3,972; asked twice in one camera change 9,710; failed at rest without the failure sentence 56; latch alarm 2,878 |
| M12 | 0 | latch alarm 2,875 (close to the head's own number, so the model hardly tells M12 apart; F12 does) |
| M13 | 0 | failure sentence stands while filling 2,223; failure sentence with all loaded 143; latch alarm 2,215 |

Base, M1 and M3 also broke "complete over a failed tile" (7,080, 3,862 and 1,162); the head did not.

**The head** (`node r-04-model.mjs head`, in a hold, exit 1):

| Configuration (roomy cap) | States | Searched whole | Broken |
|---|---|---|---|
| three camera changes, one failure | 33,995 | yes | 0 |
| two camera changes, two failures | 149,000 | yes | 0 |
| the same, one Cancel | 150,003 | no, stopped at its limit | latch alarm 14,108; nothing else |
| the same, one refused mint | 84,926 | yes | 0 |
| new filter; cap 19 (three); cap 24; no queue; random walks | crashed, or not run | – | – |

In the first two, one more clean camera change ended complete, with every row there, from all 7,860 rests with a failure (1,193 and 6,667; not complete: 0).

**The four questions, for the orders that ran:**
- Any order ending on the complete sentence with a row missing: none.
- A tile asked for again with no camera change: none, beside the manager's one retry.
- A failed tile in view never asked for again: none.
- The latch raised for a failure: none in the three configurations without a Cancel (267,921 states). With a Cancel, **the model cannot say**.

**Why it cannot say.** The invariant forgets that a latch rightly raised at a plan, by a Cancel of a tile with no failure, stands until the next plan. Its printed example holds no failure at all, and the base raises the same alarm. I did not classify all 14,108.

**The crash** is my script's fault: after a new filter two first looks can be live, and my lookup picks the wrong one.

**For the orders that did not run I rely on reading and named tests:**
- The complete sentence needs `isTileWhole` for every covering tile.
- A tile's key leaves the set only at its own clean end, or at a reissue that lets every tile go.
- A budget cut sets the canvas's partial mark, which `isTileWhole` also reads.
- So no order of these events can make a failed tile read whole. F7 and M8 cover the cut, F12 and M12 the Cancel.

# 4. The note and the item

**The note for ADR-028, 17 of 17 hold.** Clauses are paraphrased.

| Clause | Under it |
|---|---|
| Heading: incomplete until a clean end | `isTileWhole`; F1, F4 |
| Heading: stopping its new stream is not counted | `relinquishFill`; F12, M12 |
| Appended, nothing above edited | check 1 |
| Trigger: reopen condition (2) met by case A2 | the probe report, A2: queries 1 -> 1, then the complete sentence |
| The named piece is the answer | F1; E1 against E2 |
| Incomplete and asked for again, until a clean end or a reissue | both readers; F3, F4, F8 |
| The session keeps this beside the resident set | `tilesEndedShort` |
| Not a partial mark; a failure by itself does not reach the latch | F6, M4 |
| The earlier note's words on what the latch counts | that note, "The latch" |
| A tile stopped while a failure stood is not counted for that stop | `relinquishFill`; F12 |
| A mark it already carried stays and is counted | nothing in the failure path clears `partial`; F7, M8 |
| Within budget, the failure sentence is cleared when a plan leaves tiles to fetch | F1 to F3, M13; F13, M14 |
| Nothing takes its place until rest or another status | `emitResidencyStatus`; F1 |
| Class 1; no wire change; no performance claim | no path of protocol, kernel/src or engine in the diff |
| One that always fails is asked for at each camera change, unless the flag or the queue holds it | F3; `onCameraChange` (remark below) |
| A later comparison of arms declares it | a duty; no code contradicts it |
| Reopen | states conditions; none was met in anything I ran |

Remark on "at each camera change": a camera change that comes while that tile's stream still runs makes no new ask. The case needs timing inside one request, so it does not block; it goes on the record (D-6).

**The limitation's item, 9 of 9 hold.**

| Clause | Under it |
|---|---|
| Rows before the broken one can be missing | `engine/src/stream.rs`: an error of `push_wkb` returns with the pending batch unsent |
| Item 31 says which rows stop a stream | item 31 |
| Rows are sent in batches | the same loop; E1 shows 2 batch lines |
| Those collected for the next batch are not sent | the same early return |
| A readable feature can be missing for lying in the same area | E1: 10,240 rows arrived of a larger tile |
| At rest, in view, within budget, the sentence shows | `emitResidencyStatus`; F1, E1 (b) |
| A later pan or zoom asks again | F1, F3, E1 (c); D-4 concerns only the comment under it |
| Not shown while the area loads | F1, M13 |
| It comes back when the same row stops it again | F3, E1 (d) |

# 5. My runs

Each once, in its own hold, with the brief's command. Eleven holds taken and eleven released, the model's included. After every restore, porcelain was empty and `git diff --exit-code HEAD` exited 0. The largest log is 994,395 bytes. For each of the ten logs, `node r-05-compare.mjs` exited 0 with "AS PREDICTED" and 13 tests marked.

| Run | rc | Failed | Against the form |
|---|---|---|---|
| R2 | 0 | none (13 passed) | as predicted |
| R1 | 1 | F1, F2, F3, F4, F5, F6, F8, F9, F10, F12, F13 | exactly §5's set; F7 and F11 pass |
| M1 | 1 | F8, F9, F12 | the list |
| M3 | 1 | F9 | the list |
| M4 | 1 | F1, F2, F3, F4, F6, F8, F9, F10, F12 | the list; F6 at its no-over-budget assertion |
| M9 | 1 | F10 | the list, at the status words |
| M11 | 1 | F1 to F9, F12 | the list, plus F4, F5, F6, F9; place differs (D-6) |
| M12 | 1 | F12 | the list |
| M13 | 1 | F1, F2, F3 | the list, each at "the status line shows nothing" |
| M14 | 1 | F13 | the list |

On the base the red tests fail at the second query for T, F10 at the second query for V, F12 for want of a second stream, and F13 at its status words. None fails at set-up.

Changed lines of each mutation:

```
M1   +    tilesEndedShort.clear();        (after the plan's failedCoveringTerminals.clear();)
M3   -      if (!isTileWhole(tileKey)) return false;
     +      if (!canvas.isTileCompleteInCandidateSet(tileKey)) return false;
M4   -      else tilesEndedShort.add(tileKey);
     +      else canvas?.markTilePartial(tileKey);
M9   -      if (!isTileWhole(tileKey)) return false;
     +      if (tilesEndedShort.has(tileKey)) return false;
M11  +      if (terminal.kind !== "Completed" && manager.trackedTileCount === 0) {
     +        const box = canvas?.shownViewportBbox?.() ?? null;
     +        if (box !== null) handleViewportChange(box);
     +      }
M12  -        if (!tilesEndedShort.has(tileKey)) canvas?.markTilePartial(tileKey);
     +        canvas?.markTilePartial(tileKey);
M13  -      standingWithinBudgetComplete = true; // the failure sentence is cleared when a plan leaves tiles to fetch, like the other two
     +      standingWithinBudgetComplete = false; // the failure sentence is cleared when a plan leaves tiles to fetch, like the other two
M14  -            firstLookFailureStanding = true; // as after the failure below: the next plan's send clears this sentence too
```

# 6. The worker's recorded mutations and runs

- **From its logs alone,** each rc=1:
  - M2: F1, F2, F3, F4, F5, F6, F8, F9, F10, F12.
  - M5: F4. M6: F2. M7: F4, F8, F11, F13. M8: F7.
  - M10: F1 to F6, F8, F9, F10, F12.
  - Every least list of §4.4 is met, and each totals line agrees (for M2, 10 failed and 3 passed).
- **My comparison script prints "NOT AS PREDICTED" on these logs (exit 1), and on the worker's R1 and R2.** They use the default reporter, which does not list passed tests, and my script wants 13 marks. Its set comparison on each prints "predicted and green none". I did not edit it.
- **R4:** the whole shell's vitest, the typecheck and the Rust format check, rc 0, 0, 0 at the head.
- **R5:** cites, quotes and test-claims rc 0. **verify-mutation rc 1 where §5 predicts 0:** a MISS for `generate_the_broken_last_row_fixture`, 1 of 14. That is an ignored generator and asserts nothing about the product (D-6).
- **The worker's departures** do not weaken the evidence. The first E1 was VOID and recorded no check. The second was refused before any step.

# 7. The runs of the app (from the worker's logs)

**E1 at the head,** rc=0, 5 of 5:
- (a) K = 8:8, stream sh_1775bc2af37c16bac7fa1501e47114ca, `ProducerFailed`, `engine.wkb: wkb: truncated: wanted 8 bytes at 5`, after 2 batch lines and 10,240 rows.
- (b) The failure sentence stood before the drag.
- (c) A second line for K, from sh_808f064cf44657ddccf3ec233604e2fc, with the same detail.
- (d) 23 readings, 0 complete, the failure sentence at quiet.
- (e) sha256 90d39da717d0… unchanged.

**E2 at the base,** rc=1, 3 of 5: (a), (b), (e) pass. (c) no second line within 60,000 ms. (d) 21 of 22 readings complete, at quiet "Showing all features in view. 20096 features loaded, including any outside the view."

**E3:** regression rc=0 and selection rc=0, neither with a failed check.

**The row order is §3.2's, by arithmetic.** The first look's 10,000 rows plus 10,096 rows of the square give E2's 20,096. The broken row therefore came after them, and about 29,900 readable rows were missing under the base's complete sentence. I could not hash the fixture myself, since target folders are off limits.

**Could E1 pass for another reason?** Not (c) or (d): same fixture, same tile, same first failure, and the base makes no second ask.

# 8. What the user is told

**The failure sentence, clause by clause** ("Filling has finished for this view" / "part of this view failed to load" / "pan or zoom to retry"):
- **Failed, asked again, failed again:** all three true. It goes while the tile loads and returns at rest (F3, E1).
- **Then ended clean:** not shown; the complete sentence shows instead, with every row there (F4).
- **Left the view:** not shown for the new view (F8). On return the tile is asked for again.

**The words of §9:**
- No failure can reach the over-budget latch.
- No word of a string changed.
- No code that builds a shown line changed.
- By the two flag lines of §2.1 only the failure sentence goes at another moment than before.
- Each clause of the note for ADR-028 is true of the code.

**KNOWN-LIMITATIONS items 7, 9 and 31:** each sentence is as true as before. Item 7 does not name the failure sentence, and did not before. Items 9 and 31 speak of formats and of which rows stop a stream, which this piece does not touch.

# 9. Posture and the three rules

Posture (a): changes nothing. docs/09 is not touched.
Posture (b): changes nothing. Each new ask is an ordinary ticket under the existing limits.
Posture (c): changes nothing. The same calls, possibly more often; no command, nothing under `capabilities/`.
Posture (d): it reaches one integration-test binary, `manual_walkthrough_fixtures`, with one ignored generator. No product Rust.
Three rules: §2.7 holds at HEAD. No operation, button, control or scrolling is touched, and the camera is read, never written.

---

# FINDINGS

**Correctness:** none. **Architecture:** none.

**Evidence, not blocking**
- **E-1. Check 3 is partial,** as said there. If you want the rest: look up a stream by its handle rather than its tile, and let the latch invariant remember what was cut at the last plan. That changes a failed check, so I leave it to you.
- **E-2.** The model's latch alarm with a Cancel is unclassified. F12 with M12, and the reading in check 3, carry that claim.

**Documentation, must be fixed before the merge.** None of these words is the human's. None changes code.

- **D-1. `candidateArmSession.ts`, `emitResidencyStatus`:** a comment says the flag is set `true` in two places. It is now three. The invariant it argues still holds, since the third branch also needs `hasPlanned`. Replace "the flag is set `true` in two places, the `settled-partial` branch above and the `settled-complete` path just below" with:
  > the flag is set `true` in three places, the `settled-partial-failure` and `settled-partial` branches above and the `settled-complete` path just below
- **D-2. `e2e/README.md`, the new entry:** it says an app already on the debug port ends in exit 2. `attachRefusal` in `lib.mjs` throws, so the run ends in exit 1, as the worker's refused attempt did. Remove ", an app already on the debug port started with another store" from the list for exit 2, and add after that sentence (the words the colour-refill entry already uses):
  > When an app already listens on the debug port, `lib.mjs` refuses to attach and the run ends with that error and exit 1, before any check; when `SPATIAL_E2E_OWN_STORE=1` or `SPATIAL_E2E_STARTER_STORE` is set, `lib.mjs` attaches and the suite refuses that app itself, with exit 2.
- **D-3. The new test file, above F1:** §4.4 wants both `RECORDED` lines next to the test, within 500 characters, with their `OBSERVED` lines above them. M13's stands at 807. Reorder the four comments to: OBSERVED M13, OBSERVED M2, RECORDED M13, RECORDED M2. Check the distance after the move.
- **D-4. KNOWN-LIMITATIONS, the comment under item 106 (the advisor's text, so it goes to the advisor):** it names only the full queue as what can put the new ask off. The over-budget flag without headroom does so too, as the note for ADR-028 says. The visible sentence stands. Proposed:
  > The new ask for the area can be put off when the over-budget flag stands and there is no headroom, or when the queue of tiles to fetch is full; the area is then asked for at a later plan.
- **D-5. `candidateArmSession.ts`, the interface comment of `relinquishFill`:** it says every cancelled tile is marked durably partial. A tile whose latest stream failed no longer is. After "durably partial" add:
  > (except a tile whose latest stream failed, which `tilesEndedShort` already keeps incomplete)
- **D-6. The closing amendment should record,** by reference:
  - verify-mutation's exit 1 against the predicted 0;
  - M10's F5 and F8, and M11's F3, failing at a set-up assertion and not at the place §4.4 names;
  - M11's four further red tests;
  - E1's VOID and refused attempts;
  - the remark in check 4 on a camera change while the tile's stream still runs.

# MY DEPARTURES

- One early command began with a `cd` outside a hold line.
- The model's controls ran outside a hold (see the top).
- `r-03-model.mjs` crashed in my own fixture builder before any check ran. I corrected it in a new file, `r-04-model.mjs`. After r-04 failed I changed nothing further.
- The model's head run was in the background inside a hold, not in the foreground.
- M11's first edit matched nothing and changed nothing. I anchored it again before its one run.
- My scripts are given by hash, not whole.

# FILES READ

**In MAIN:**
- The form, whole.
- The rulings ADV-2026-12-22-26, -33 and -37, whole.
- In state/consults/gates, of this lead: the narrow read, whole; **the reviewer's form gate, the architect's form gate, the joined list and the worker's first-part report in part only.**
- The probe report on the two leads, case A2 only.
- KNOWN-LIMITATIONS for its numbers.

**In the piece's checkout:**
- The whole diff and the six commits, by numstat and subject.
- Whole: `candidateArmSession.failedTile.test.tsx`, `e2e/broken-row.mjs`, the generator, ADR-028.
- The code of `candidateArmSession.ts`, `tileViewportStreamManager.ts`, `tileResidentSet.ts`, `tileIngest.ts` and `residencyStatus.ts`.
- In part: `WorkingCanvas.tsx`, `tileGrid.ts`, `tileGridConstants.ts`, `limits.ts`, `extent.ts`, `debounce.ts`, `liveTicketSet.ts`, `viewportStreamManager.ts`, `skp/client.ts`, `e2e/lib.mjs`, `e2e/README.md`, `engine/src/stream.rs`, `kernel/tests/manual_walkthrough_fixtures.rs`, KNOWN-LIMITATIONS items 7, 9, 31 and 106.

**The worker's:** its final report, whole; its logs and diffs numbered w-06, w-08, w-12, w-17, w-18, w-22, w-24, w-26, w-28, w-29 and w-30, in part.

# CLOSE

Floor check, start and end the same:
```
/c above floor
/d above floor
```
Final porcelain empty; `git diff --exit-code HEAD` exit 0; HEAD e732a01f3745b90fb7506275912922562088e291. Nothing of mine still runs.

No call was refused.

---

*Custodian's filing note (2026-12-23): the reviewer's build gate of the repair of lead A, as it arrived (26636 bytes, sha256 395f407da2763d6b18f2f2019da88276ec81f59d0038b6db2ea3dc678bd42a99). The line with the report path was added by the custodian; the report came without it. Its scripts stay in the gate's folder by the sizes and hashes given above. Its check 3, the model, is partial by a fault of its own script; the custodian has asked the same reviewer to complete it with a new script (ADV-2026-12-18-19 item 4), and that report is filed beside this one. The two minutes of its model outside a hold fell inside the cost run of several features under the pointer, which was in its hold from 01:49Z to 02:49Z; the advisor is told of it.*
