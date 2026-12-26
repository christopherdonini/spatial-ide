VERDICT: PASS WITH NOTES — v0.2 twin 2, form gate, architect: blocking 2; corrections 9; items of the ruling kept 8 of 8; rows of 2.2 right 11 of 11; note's paragraphs untrue on the branch 0; items made untrue 0; posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: form-draft-1.md against release/v0.2 at 514f9e11 with twin 1's head on it (that head reads as 1a7c787ab01b1b9e0a3c6d15ca03111c88b2303e in the merge diff).

REPORT PATH: state/consults/gates/2026-12-24-v0-2-twin-2-a-failed-tile-is-asked-for-again-form-gate-architect.md

Everything here is by reading. I ran nothing, and I recomputed no hash and no blob id.

## What blocks

Both are wording. The design stands and no code line changes. Commit with the pairs.

1. **§5, R6 (Evidence), pair A1.** The form takes twin 1's recipe for the two probe files "as they stand there". ADV-2026-12-24-30 item 1 rules that the recipe's sentence on the second file is wrong. Made as written, leadC gets another hash and stop 4 of §5 fires, so the run cannot be made from this form.
2. **§5, "On the pull request" (Correctness of the merge condition), pair A2.** The advisor has already answered that a twin with a Rust file waits for its macOS job's result, and that ADV-2026-12-24-21 item 3 does not cover it.

## 1. The rulings

- **ADV-2026-12-24-21, items 5 to 12:** all eight are kept. Item 12 (item 39) asks nothing of this twin, and the form leaves it alone. The misuse of item 3 is outside this count; it is A2.
- **ADV-2026-12-24-27:** kept. The note is its own commit, both build gates bring clause tables, row L5 is taken, the pull request's body says what is left, and the branch is cut after twin 1 merges.
- **ADV-2026-12-24-30:**
  - Item 1 is not taken in (A1).
  - Item 2 (C4 at the lower caps) does no harm here, because "unchanged" is measured against twin 1's own R6 output.
  - Item 3 is met: §4.2 line 6 and §8 item 10 make the OBSERVED lines new, and no blob is promised for the test file.
- **Beyond the second approved piece:** nothing of main's code. The new words for L5 and L6 are not on main, and the form says so and leaves them to the advisor.

## 2. Section 0.3, the later commits

- None of the ten commits corrects a line of this piece in the session or in ADR-028. The table is right.
- The list I was given covers only those two files.
- For the piece's other files I read main at 03a8f45d: item 107, the README entry, `broken-row.mjs`, the generator and the `package.json` line all stand as the form describes them. I did not compare them byte for byte with d03e9ce51. R5 checks the suite's blob and the product lines.
- Main's later fit repair (twin 4) does not matter to the suite. The suite drags only after the map has come to rest.

## 3. Section 2.2 and one failed tile followed to its end

All eleven rows are right. Those I had left open:
- **D8:** the branch's `attachOrLaunch` connects to a listening app and returns `launched: false`. It spawns with `env: process.env`, so the suite's own LOCALAPPDATA reaches the app. The suite refuses such an app with exit 2 before any check.
- **D9:** `RowsWithBounds(Vec<(Vec<u8>, [f64; 4])>)`, `Json(String)`, `encode_point(x, y)`, `E_LO` and `N_LO` have the shapes the generator uses. `write_geoparquet`, `FixtureSpec` and `dir()` are already in the branch's test file.
- **D10:** the file ends at item 103; 104 and 105 stand higher up. A line at column 0 before `107.` lets it render as 107.

**Seams.** The suite's other readings match the producer side on the branch:
- the `candidate-tile-terminal` line of the session;
- the `batch` and `view-state` traces of `diagnostics/renderTrace.ts`;
- `newestSessionLogSinceLaunch`;
- the `admitted` answer of `openPath`, as an existing test on the branch reads it.

No imagined interface found.

**One failed tile, T:**
- **Far from the budget.** T fails and the failure sentence stands. Each camera change over T makes one new ask, the line shows nothing, T fails again and the sentence returns. There is no ask without a camera change, so it always comes to rest.
- **With a user stop in between.** T is in `tilesEndedShort`, so the stop leaves no partial mark. The next camera change asks again. If T's first stream is the one stopped, it is marked partial, as today.
- **Item 97's pan.** T waits one more camera change. `isFillComplete` is false through `isTileWhole`, so the line does not claim all features.
- **Near the budget.**
  - The second fetch's batch is counted whole. With nothing left to evict it is trimmed, T is marked cut short, and its stream is stopped.
  - A tile that always fails never gets the clean end that clears the mark. The over-budget words can therefore stand for as long as T is in view.
  - While they stand, `drainQueueIfRoom` returns, so other waiting tiles are held too.
  - A counted second fetch can also let go tiles outside the view.

**Harm on the branch that main does not have:** yes, only the near-budget case, and only when what is resident is within one batch of the 2,000,000 cap. Before the twin T was not asked again there, and the line could make the false complete claim. After it the words are cautious and never claim completeness. This is item 98's mechanism, already described there. It does not block, but C5 should say it, as twin 1's C6 does (A3).

The second plan, the mint window and the single issue counter are not needed. The missing window repair brings no new false sentence.

## 4. ADR-028's note

It may land byte for byte as its own commit, after twin 1's. No paragraph is untrue on the branch, and none claims something only main keeps:
- the trigger points at main's record;
- the clause on what holds an ask back covers item 97;
- Reopen is not met by a second fetch cut short, which is a count and not a failure raising the sentence.

## 5. The two caps

- This is the same claim, not a way of hiding item 98. D1, C4, C5 and the test's header state the count, and K0 shows the difference.
- I re-counted each scene. The caps are right. One figure is wrong: in F10, V's [7] counts 16, not 20 (12 resident plus 4). The highest is still 20 (A5).
- F7 at 20 proves what it proves on main: a partial mark T already carried survives a later failure. It is trimmed to [2, 3]; 16 resident is under nine tenths of the cap; the second fetch counts 24, A is let go, and the words stand.
- K0 is enough. Its predicted red and green sets are right by hand. The reds come because the budget stops T's second stream, not because the words are wrong. Recording each red's message makes that visible (A6).
- M1 to M14 and R1's set agree with my walk.

## 6. Words

- **Items made untrue: none.** I read every item that speaks of all features in view, of a load that failed or of the render budget: 7, the unnumbered refusal paragraph after 15, 31, 56, 68, 77 (the sentence only), 97, 98, 101 and 102. Item 97's sentence that the next pan asks for tiles the map "does not hold" stays true.
- **Number and place:** 107, after 103, is right.
- **The added sentence** is true and needed, but it leaves out that the words can last (A4). Clause check:
  - "can cut that new load short": `ingestTileBatch` adds the whole batch and trims.
  - "before it reaches the row": the stream is stopped at the trim, and rows come in order.
  - "parts of the view are not drawn": the over-budget sentence.
  - "can go on saying so while that area is in view": `anyPartialInView` reads `isTileCutShort`, which only a clean, untrimmed end clears.
- **README sentence:** true (D8).
- **Row L5:** the quoted words are true after this twin, since three branches of `emitResidencyStatus` set the flag. Without the change the row would be incomplete.
- **Row L6:** the quoted old words stand there, and the new words are true. The old words were already untrue before this twin, since a file with a row the app cannot read was enough (item 102 says so). The advisor should know that when ruling them.
- **Walkthrough line 839** names string 5 not appearing as an expected outcome of a past sitting. That is history and stays.

## 7. Runs

- R7a and R7b in the app are right and sufficient. Here the fault and its repair are shown in the app on this branch for the first time, and §0.1 says so.
- R8 rightly claims only that nothing beside it broke.
- R0 to R8 before the build gates is consistent with §9.
- `verify-mutation` at exit 1 with one named miss is honest. The generator asserts nothing about the product, and an invented mutation would be a false record.
- CI: the Rust job has three entries, windows-2022, ubuntu-24.04 and macos-latest, and `kernel/**` triggers it. It runs `cargo test --workspace --locked` and lists ignored tests only. The form's description is right.

## 8. Section 9

- The order is right.
- The list of what is left is true but not complete. It misses the refill after Colour by and a saved project's view (twin 5's, read and not run), item 68's case (no twin answers it), and twin 1's leftover near the budget (A7, A8).
- **Twin 3 beside this one:** it shares at least `KNOWN-LIMITATIONS.md`, where main's piece is item 106. The exception of ADV-2026-12-24-21 item 6 (drafted and gated beside) therefore does not hold. A draft beside it is only on the advisor's word (A9).

## 9. The eight questions

1. **Yes,** with A4's sentence: without it the clause on the failure sentence coming back is untrue near the budget.
2. **Yes:** every paragraph is true on the branch once twin 1's note is there.
3. **Yes:** no assertion changes, and K0 keeps the difference visible.
4. **Yes:** main's sentence describes a refusal the branch's `lib.mjs` does not have.
5. **Yes to both:** L5 becomes incomplete with this twin; L6 was already untrue and this twin ships the file that shows it.
6. **Yes:** the one miss is named beforehand and any other miss stops the work.
7. **No,** as the advisor has answered: the merge waits for the macOS job's result.
8. **Yes:** the base does not exist yet, and the stop guards against a twin 1 that lands otherwise than its form says.

## 10. Posture

- (a) docs/09: changes nothing.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing; the second ask is an ordinary query with an ordinary ticket under the existing limits.
- (c) What the page may call, or capabilities/: changes nothing; the same commands, sometimes called once more.

ADR-006 class 1 is right. docs/08: no speed is claimed and none is owed.

## The pairs

**A1** — §5, R6. BLOCKING (Evidence)

OLD
```
**R6, the probe that showed the fault, made again (ADV-2026-12-24-21 item 7).** The commands, the recipe for the two probe files, the caps and the four hashes are those of twin 1's form, §5, R6. They are taken as they stand there. Both pairs are run on this twin's code commit. The files stay untracked and are removed after.
```
NEW
```
**R6, the probe that showed the fault, made again (ADV-2026-12-24-21 item 7).** The commands, the recipe for the two probe files, the caps and the four hashes are those of twin 1's form, §5, R6. They are taken as they stand there, with one correction by ADV-2026-12-24-30 item 1: in the second file, leadC, the copyright line goes in as line 2 and the empty line stays below it. The four hashes decide. Both pairs are run on this twin's code commit. The files stay untracked and are removed after.
```

**A2** — §5, "On the pull request". BLOCKING (Correctness)

OLD
```
**On the pull request.** The Rust test file brings three jobs that twin 1 did not bring: `cargo test --workspace` on Windows, on Ubuntu and on macOS, beside the format check, and the governance checks the ADR brings too. The generator must compile on all three. They list it as ignored and do not run it. A result of the macOS job counts like any other. A macOS job that ends twice with no machine and no step run is the advisor's to judge at the merge check, as ADV-2026-12-24-21 item 3 has it for another pull request; nothing calls such a job green.
```
NEW
```
**On the pull request.** The Rust test file brings three jobs that twin 1 did not bring: `cargo test --workspace` on Windows, on Ubuntu and on macOS, beside the format check, and the governance checks the ADR brings too. The generator must compile on all three. They list it as ignored and do not run it. Because this twin brings a Rust file, the merge waits for the result of its macOS job; ADV-2026-12-24-21 item 3 does not cover this pull request. A macOS job that ends with no machine and no step run has given no result, and nothing calls it green.
```

**A3** — §1, C5. NOT BLOCKING

OLD
```
- **C5, on this branch.** A failure by itself raises no over-budget status, and neither does a Cancel's stop of the failed tile's new stream. *Falsified by* F6 or F12. *Not claimed:* that the second fetch raises none. Near the render budget it can, because this branch counts rows it already holds (item 98). The tile is then cut short and its stream stopped, and the over-budget words stand in the place of the failure sentence. C1 still holds then: the tile stays incomplete.
```
NEW
```
- **C5, on this branch.** A failure by itself raises no over-budget status, and neither does a Cancel's stop of the failed tile's new stream. *Falsified by* F6 or F12. *Not claimed:* that the second fetch raises none. Near the render budget it can, because this branch counts rows it already holds (item 98). The tile is then cut short and its stream stopped, and the over-budget words stand in the place of the failure sentence. For a tile that fails every time they can stand for as long as it is in view, and other tiles waiting in the queue are held for that time. On main the rows already held cost nothing, so a second fetch does not bring this about by itself. C1 still holds then: the tile stays incomplete.
```

**A4** — §2.4, the added sentence. NOT BLOCKING (the advisor rules the words)

OLD
```
> Near the render budget the map can cut that new load short before it meets the row, and the status line then says that parts of the view are not drawn (item 98).
```
NEW
```
> Near the render budget the map can cut that new load short before it reaches the row. The status line then says that parts of the view are not drawn, and it can go on saying so while that area is in view (item 98).
```

**A5** — §4.2, row F10. NOT BLOCKING

OLD
```
| F10 | A's [2] 8; T's [2, 3] 16; V's [7] 20; after the move 12 resident; V's [7, 8]: 20 | 24 | yes |
```
NEW
```
| F10 | A's [2] 8; T's [2, 3] 16; V's [7] 16; after the move 12 resident; V's [7, 8]: 20 | 24 | yes |
```

**A6** — §4.4, K0. NOT BLOCKING

OLD
```
**K0, a control and not a mutation:** every `cap.value` set to 19. Predicted red: F1, F2, F3, F4, F5, F6, F7, F8, F10, F12. Predicted green: F9, F11, F13. It shows that D1 is real and that the getter reaches the product. Another outcome is recorded.
```
NEW
```
**K0, a control and not a mutation:** every `cap.value` set to 19. Predicted red: F1, F2, F3, F4, F5, F6, F7, F8, F10, F12. Predicted green: F9, F11, F13. It shows that D1 is real and that the getter reaches the product. The message each red test prints is recorded. The reds are expected because the budget cuts a batch and stops its stream (F7 at its set-up), not because a failed tile reads complete. Another outcome is recorded.
```

**A7** — §9 item 6, first bullet. NOT BLOCKING

OLD
```
   - the line can still say that all features are shown over a view that was not all asked for, after a filter and an early move, and after the window is made larger. Twins 4 and 5 answer these;
```
NEW
```
   - the line can still say that all features are shown over a view that was not all asked for: after a filter and an early move, and after the window is made larger, and, by reading and not run, with a saved project's view and after a refill for Colour by. Twins 4 and 5 answer these. No twin answers a filter change made while the previous load is finishing (item 68);
```

**A8** — §9 item 6, third bullet. NOT BLOCKING

OLD
```
   - near the render budget, the second fetch of a failed tile can be cut short, and the line then speaks of the budget (item 98);
```
NEW
```
   - near the render budget, the second fetch of a failed tile, or of a tile that lost a row, can be cut short. The line then speaks of the budget, and it can go on doing so, with other waiting tiles held, while that tile is in view (item 98);
```

**A9** — §9 item 7. NOT BLOCKING

OLD
```
7. **The merge** is a merge commit into `release/v0.2`, on the advisor's check. The next twin's branch is cut from the tip after it.
```
NEW
```
7. **The merge** is a merge commit into `release/v0.2`, on the advisor's check, after the macOS job has given its result. The next twin's branch is cut from the tip after it. Twin 3 shares at least `KNOWN-LIMITATIONS.md` with this twin, so ADV-2026-12-24-21 item 6 does not let it be drafted or gated beside this one without the advisor's word.
```

## For the advisor, in one place

- The added sentence of item 107: A4's words in place of the form's.
- ADR-028's note on this branch: I recommend it, byte for byte, as its own commit.
- Rows L5 and L6: I recommend both. L6 was untrue before this twin, on this branch as in the piece's time on main.
- The near-budget case of topic 3 is an effect the branch has and main has not. I judge it covered by item 98 with A3, A4 and A8. Whether item 98's repair should ever come to the branch is outside the five and is the human's.
- Twin 3 shares a file with this twin; whether its draft may start earlier.

No ADR is missing.

## Files read

- **Of the gate's folder:** D:/wt-data/twin2-1224/form-draft-1.md; D:/wt-data/twin2-1224/eight-questions.md; and in D:/wt-data/twin2-1224/a: ruling-21.md, ruling-27.md, ruling-30.md, approved-37.md, the-first-twins-form.md, later-commits-on-main-in-the-same-files.txt, twin-as-git-makes-it-on-top-of-twin-1.diff.
- **Of D:/wt/twin1-1224, whole:** frontends/shell/src/streaming/tileViewportStreamManager.ts, frontends/shell/src/canvas/tileIngest.ts.
- **Of D:/wt/twin1-1224, in part:** candidateArmSession.ts (from line 380), tileResidentSet.ts (from line 90), WorkingCanvas.tsx (the tile methods and the latch), KNOWN-LIMITATIONS.md (the items named above), frontends/shell/MANUAL-WALKTHROUGH.md (lines 815 to 842), e2e/lib.mjs (lines 90 to 229).
- **Of D:/wt/twin1-1224, by search:** residencyTrace.mjs, diagnostics/renderTrace.ts, engine/src/fixture.rs, kernel/tests/manual_walkthrough_fixtures.rs, package.json, the workflow files.
- **Of D:/wt/read-main-03a8f45d:** the piece's form, item 107, the README entry, broken-row.mjs (whole), the generator.

## Not read

- piece-470.diff and twin-1-as-built.diff as files of their own; the read copy of the base at 514f9e11 (I read the base through twin 1's tree).
- `residencyStatus.ts` as a whole; the existing test files §4.3 names; P2's cases in the tester report; twin 3's piece beyond item 106's heading.
- The reviewer's report, which I did not look for.

## Departures

None from the brief's tools or limits. Two things by reading only, which the runs must show: K0's red set and F7 under M10.

No call was refused.

---

*Filed by the custodian as it arrived, (19152 bytes, sha256 c9a76ac63faf365ff4f29c22891baa43646f35fcf976a4f22a823aa930d03f48). The custodian's script finds each of the nine pairs once in the draft; three of them meet a pair of the reviewer in the same place, and those places go to the advisor. The head it reads out of the merge diff is not the first twin's commit, which is 3f61158ee.*
