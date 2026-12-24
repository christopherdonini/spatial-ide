V0.2 TWIN 2 BUILD: PUBLISHED 5615a541d301f35889fdf291fcca11a4df56daca; base d1769d5cc; commits 4; files 8; lines added plus removed 853; product lines the piece's yes; R1 red as named yes; R2 exit 0; mutations run 14 of 14, red as named 14 of 14; K0 as predicted; R4 vitest exit 0, tsc exit 0, verify exit 0; fmt 0, kernel tests build 0, fixture as main; cites 0, quotes 0, test-claims 0, verify-mutation 1 (the one predicted miss); R6 cases as predicted 16 of 16

**Floor stop, one line:** after the R5 hold, `floor.sh` printed "/d UNDER floor" (rc 95), I handed back at once, and on your word that D: was above its floor again I went on at step 11 without running anything that ended again. The floor check at the end passed (rc 0).

**Commits** (branch cut/v0-2-a-failed-tile-is-asked-for-again; `ls-remote` shows 5615a541d301f35889fdf291fcca11a4df56daca; status empty; the branch tracks origin; no pull request opened)
- 7a49ceadc `fix: shell: a tile whose stream failed is asked for again, on release/v0.2 (twin-v0-2-a-failed-tile-is-asked-for-again)`
- a811629ce `docs: shell: the recorded mutations of the tests on a failed tile, on release/v0.2`
- 68fb7f4fb `test: shell: the suite of a row that cannot be read, on release/v0.2`
- 5615a541d `docs: ADR-028's note on a failed tile, on release/v0.2`

**R0:** `npm ci` in both folders and the shell build gave rc 0 (w-01-r0.log); no lockfile changed.

**R1** (new test file on base product code, w-04-r1.log): 11 failed, 2 passed. Red: F1, F2, F3, F4, F5, F6, F8, F9, F10, F12, F13. F7 and F11 pass. Distinct messages (vitest prints F1 and F2 under one error; I read F1's as F2's):
- F1 to F6 (F3's reads "move 1: one more query for T"): "the small move asks for T again: two queries: expected 1 to be 2"
- F8: "the return to S asks for T again: two queries: expected 1 to be 2"
- F9: "three asks for T in all, the third the manager's own retry: expected 1 to be 3"
- F10: "the move to S2 asks for V again: two queries: expected 1 to be 2"
- F12: "Error: no stream started for undefined"
- F13: "the status line shows nothing while T is fetched: expected 'Filling has finished for this view, b…' to be '(the status line shows nothing)'"

**Product change and R2**
- The comparison script (w-06-cmp.sh) printed SAME for `candidateArmSession.ts` (47 changed lines) and SAME for `tileViewportStreamManager.ts` (4 lines). Its second line says `tileViewportStreamManager.ts` has 0 changed lines that are not comment lines.
- Blobs: `candidateArmSession.ts` 8ad7abdc2f0a3866a802176068111b9bf35e4b0d and `tileViewportStreamManager.ts` 383bc5c8a69d74637b72e00450d58d38507c480f, both as §2.1 names.
- R2 (w-07-r2.log): the new file plus the lost-rows file, 23 of 23 passed, exit 0.
- The new test file against the piece's added lines at d03e9ce51 (script, w/piece-test.txt): the only differing lines are the two header lines, the hoisted `cap`, the mock's getter, `cap.value = 24;` in `beforeEach`, `cap.value = 20;` at the start of F7, and the OBSERVED lines made new. Those are §4.2's lines.

**R3** (mutations run on head 7a49ceadcab7fa396070cbdd69d001d04766b70f; one edit each; reverted by `git checkout -- <file>`; status shown empty after each; mutation text and changed lines in w/mut-*.txt, .diff and .log; script w-08-mut.mjs)

| Mutation | Red tests | Predicted? |
|---|---|---|
| M1 | F8, F9, F12 | yes |
| M2 | F1, F2, F3, F4, F5, F6, F8, F9, F10, F12 | yes |
| M3 | F9 | yes |
| M4 | F1, F2, F3, F4, F6, F8, F9, F10, F12 | yes |
| M5 | F4 | yes |
| M6 | F2 | yes |
| M7 | F4, F8, F11, F13 | yes |
| M8 | F7 | yes |
| M9 | F10 | yes |
| M10 | F1, F2, F3, F4, F5, F6, F8, F9, F10, F12 | yes |
| M11 | F1, F2, F3, F4, F5, F6, F7, F8, F9, F12 | yes |
| M12 | F12 | yes |
| M13 | F1, F2, F3 | yes |
| M14 | F13 | yes |

- All 14 were run and all 14 were red as named. No mutation went unrun.
- K0 (the cap set to 19 in the holder, `beforeEach` and F7): red F1 to F8, F10, F12; green F9, F11, F13. As predicted.
- Messages, by the test each mutation is recorded against:
  - M13 (F1): "the status line shows nothing while T is fetched again: expected 'Filling has finished for this view, b…' to be '(the status line shows nothing)'"
  - M2 (F1), M6 (F2): "the small move asks for T again: two queries: expected 1 to be 2"
  - M11 (F3): "setup: the failure sentence stands: expected '(the status line shows nothing)' to be 'Filling has finished for this view, b…'"
  - M5 (F4): "the status line says the view is complete: expected 'Filling has finished for this view — …' to match /^Showing all features in view\. \d+ f…/"
  - M10 (F5): "setup: rows 1, 2 and 3 are resident: expected [ 1 ] to deeply equal [ 1, 2, 3 ]"
  - M4 (F6): "no over-budget status over the run: expected [ { …(5) }, { …(5) }, { …(5) } ] to deeply equal []"
  - M8 (F7): "the over-budget sentence with its settled ending: expected 'Filling has finished for this view, b…' to match /^Showing \d+ features — parts of this…/"
  - M1 (F8): "the return to S asks for T again: two queries: expected 1 to be 2"
  - M3 (F9): "the status line says some areas were not loaded: expected 'Showing all features in view. 3 featu…' to be 'Filling has finished for this view — …'"
  - M9 (F10): same words, "4 featu…"
  - M7 (F11): "one query for T: expected 2 to be 1"
  - M12 (F12): "the failure sentence: expected 'Showing 3 features — parts of this vi…' to be 'Filling has finished for this view, b…'"
  - M14 (F13): "the status line shows nothing while T is fetched: expected 'Filling has finished for this view, b…' to be '(the status line shows nothing)'"
- The OBSERVED lines were made by script w-11-observed.mjs from these logs, each at 7a49ceadc, each above its RECORDED line, and none copied from main. The words equal main's for the same tests, which is a coincidence of the same assertions.
- Mutation code: the form gives text but not code, so I chose the code in w-08-mut.mjs. M11 is my reading: after the `tilesEndedShort` update in `onTerminal`, when the stream was not `Completed` and `manager.trackedTileCount === 0`, call `handleViewportChange(canvas.shownViewportBbox())`. The reviewer should read that file.

**R6** (on commit a811629ce; w-15-r6.log, w-16-r6-p1.log, w-17-r6-p2.log, all rc 0; hashes matched the first twin's table by script and by `sha256sum` on disk: P1 3cb6669b and 98a3ba0b, P2 de580e5d and fdd78e34; each pair had its own empty TMP; the files were never staged and were removed by literal path)
- P1: 9 of 9 passed. P2: 7 passed, 2 skipped.
- "Unchanged": the first twin's build report holds summaries and one raw line, so I compared my lines by script (w-14-cmp.sh, ref-*.txt and mine-*.txt) with the 2026-12-22 tester reports on main, and read the differences against that summary and §5's table.

| Case | Caps 7 and 15 | Caps 11 and 19 |
|---|---|---|
| A1 | equal | equal |
| A2 | equal | changes: queries 1 to 2; 1 stream, 1 tile query outstanding; event `candidate-fill-progress`; status shows nothing; `session.isFillComplete=false`; ids [1], row 2 not among them. The complete sentence is not shown. |
| A3 | changes: one more event (`candidate-fill-progress`), status shows nothing, queries 1 to 2 | the same change |
| B1, B1g | B1 equal; B1g: T partial, "not loaded" sentence, 3 features, ids [1,3,4], `isFillComplete=false` | skipped |
| C1, C3 | one more event (count 1), as the first twin's summary | as the first twin's summary |
| C2 | equal | equal |
| C4 | 2 more lines than P1, queries stay 2 to 2 | as C1, then T asked again (1 to 2), 1 stream, one `candidate-fill-progress`, nothing shown |

- 16 of 16 as predicted. The reading rests on summaries for B1g and C1 to C4.
- No case shows the complete sentence with a delivered row missing. The only complete sentences are A3 after the harness answers empty (no delivered row), B1 and C2 (control). Stops 3 and 4 did not apply.

**Suite and note**
- `broken-row.mjs` is blob d6bf1f8a0b190bd1ef4c1787cb7809710ec3a7e3 (compared). The generator's 54 lines equal the piece's added lines (`cmp`, "generator-same"). The `package.json` line is after `e2e:second-open`. The README entry is main's with only the §2.4 sentence replaced.
- ADR-028 is blob 945fcbb499a7e6d12068f669dbe3c46794142b64. The note is 2305 bytes with sha256 6a98d591602d98af4b84b3bc5b358dfe9739d25b2aa04272563e3c1186cc5e08.

**R4** (w-18-r4.log, 18:16:32Z to 18:20:44Z): `npx vitest run` exit 0 (126 files, 1602 tests); `npx tsc --noEmit` exit 0; `npm run verify` exit 0. The noticeDeterminism overrun did not occur. No existing test changed.

**R5**
- `cargo fmt --all -- --check` exit 0 (w-23-fmt.log). `cargo build --locked -p spatial-kernel --tests` exit 0 (w-24-build.log, target D:/wt-targets/twin2-1224).
- The generator, once, exit 0 (w-25-gen.log): 50,001 features, 667,482 bytes, sha256 90d39da717d09fa20285269fabb5a27ef35f324158d21b996d6b264027ca4ff8, as main. It wrote under `kernel/../target/fixtures/manual-walkthrough` of this worktree. The file is not in `git status`.
- `verify-cites.mjs` exit 0 (w-26-cites.log): "every rooted (in-tree) path:line reference across 3905 file(s) resolves". The branch lacked no file.
- `verify-quotes.mjs` with the eight changed files as absolute paths, exit 0 (w-27-quotes.log): 1 checked, 1 verified.
- `verify-test-claims.mjs` exit 0 (w-28-claims.log): all 998 claimed tests exist or are planned, superseded or withdrawn.
- `verify-mutation.mjs --base d1769d5cc --head 5615a541d`, exit 1 (w-29-mutation.log): "1 of 14 new test(s) have no recorded mutation naming them". The one miss is `generate_the_broken_last_row_fixture`, as predicted. F1 to F13 all show ok. This run is not an observation of a mutation.

**Step 12, numstat** (`git diff --numstat d1769d5cc...HEAD`, added plus removed, against §7's rows)

| File | Counted | Row's at-most |
|---|---|---|
| `candidateArmSession.ts` | 47 | 49 |
| `tileViewportStreamManager.ts` | 4 | 4 |
| `candidateArmSession.failedTile.test.tsx` | 533 | 560 |
| `broken-row.mjs` | 188 | 188 |
| `manual_walkthrough_fixtures.rs` | 54 | 56 |
| `package.json` | 1 | 1 |
| `e2e/README.md` | 10 | 14 |
| ADR-028 | 16 | 16 |

- In all 853 (836 added, 17 removed) over 8 files, under 950, and none is outside the table. `KNOWN-LIMITATIONS.md` and `MANUAL-WALKTHROUGH.md` are not in the diff, as ordered.
- `git diff --check` exit 0, no output. No lockfile, workflow, Cargo.toml, Cargo.lock, `capabilities/` or product Rust file is in the diff; the one `.rs` file is the kernel test file. No conflict marker. No probe or parquet file in the diff.
- The protocol's literal is untouched: no protocol file is in the diff, and the only `spatial-dp.v0` line is in the new test's mock.
- No changed string that the app shows: the changed non-comment code lines of the two product files hold no string literal (list printed by script).

**§8 of the form, item by item** (yes means the sight is met, i.e. the fault is present)
1. Another change of main: no. The product lines equal the piece's, and the budget check, second plan, mint window, issue numbers, `onTileRequestIssued` and the `lib.mjs` store words are not in the diff.
2. A merge of main, or another base: no. `git log --merges` is empty and the merge base is d1769d5cc.
3. A change of the protocol's literal: no.
4. A changed word of a shown string, or code that builds a shown line: no.
5. A dependency, lockfile, workflow or installed version changed: no.
6. A product line unlike the piece's, or a code line in `tileViewportStreamManager.ts`: no (SAME; 0 code lines).
7. Piece §8 items 2, 3, 4, 6, 7, 8, 9 and 10: no.
   - Item 2: a failure only adds the key (`onTerminal`, `tilesEndedShort.add`), and M4 is red.
   - Item 3: the set is cleared only by `delete` on `Completed` and by `clear` in `reissueUnrestricted` (the grep lists every use).
   - Item 4: both readers call `isTileWhole`, and M2 and M3 are red.
   - Item 6: the diff adds no retry, and M11 is red.
   - Item 7: no `clearTile` is added, and M10 is red.
   - Item 8: no existing test changed, and the new file has no `skip`, `todo` or `fails`.
   - Item 9: no `ingestTileBatch` or `TileResidentSet` in the new file.
   - Item 10: no VOID run is recorded as a pass.
8. A file outside §7's table, or any line of `WorkingCanvas.tsx`, `tileResidentSet.ts`, `tileIngest.ts`, `residencyStatus.ts` or the lost-rows test: no.
9. A test name or assertion unlike main's: no; the differing lines of the new file are §4.2's lines only.
10. An OBSERVED line copied from main, or at a wrong commit: no. All 14 were made from my runs at 7a49ceadc.
11. A changed line in `broken-row.mjs` or the generator: no (blob and `cmp`).
12. A probe file or the fixture file in the diff: no.
13. Limitation or walkthrough words the advisor has not ruled: no such words are in the diff. ADR-028's note is byte for byte, as the brief ordered, and the form says the build gates sign it.
14. A changed tag message or release notes: no.
15. The words "the false sentence is gone": absent (grep of added lines is empty).

**Clause tables, from the code at head by symbol** (the words are the advisor's to fence, after the build gates)

Item 107, with the added sentence:

| Clause | Code at head |
|---|---|
| Item 31 names rows that stop a stream | true; item 102 names more |
| A row with cut-short geometry stops it | the engine's `wkb` error ends the stream as `ProducerFailed` (the suite's check (a)) |
| Rows collected for the next batch are not sent | the engine's open batch is unsent on error |
| A readable feature can be missing | follows |
| At rest, in view, within budget the failure sentence shows | the `settled-partial-failure` branch of `emitResidencyStatus` |
| A later pan or zoom asks again | `isTileWhole` through `isTileResident`; true with this twin only |
| Not shown while the area loads; back when the same row stops it | the `standingWithinBudgetComplete = true` line of that branch, and `firstLookFailureStanding = true`; the retry's `candidate-fill-progress` send |
| The added sentence on a cut-short new load | true only near the budget: `ingestTileBatch` counts the whole batch on top of what is resident (item 98), and the over-budget words stand |

README sentence "When an app already listens on the debug port, `lib.mjs` attaches to it and the suite refuses that app itself, with exit 2, before any check":
- `lib.mjs` attaches: `attachOrLaunch` returns `launched: false` on an app that already listens.
- The suite refuses with exit 2 before any check: `main()` of `broken-row.mjs`, `if (!session.launched) { ... process.exit(2); }`, before `await run(...)`.

Rows L5 and L6:
- L5 (three sending branches): `emitResidencyStatus` sets `standingWithinBudgetComplete = true` in three branches, `settled-partial-failure`, `settled-partial` and `settled-complete`. Each is followed later by the `candidate-fill-progress` send when tiles are left to fetch. The L5 text is not in my diff and I did not alter it.
- L6 (string 5 reachable with a file that holds a row the app cannot read): `broken-row.mjs` check (b) shows the failure sentence on `broken-last-row.parquet`, made by `generate_the_broken_last_row_fixture`. "Unit-pinned" holds unchanged (`residencyStatus.test.ts`).

**Departures and other readings**
- The stray `grep -r` over the parent of the worktrees (told earlier) stands. It read inside other D:/wt folders, matched file names only, wrote nothing, and I used nothing from it. No search left my worktree and folder after that.
- "Unchanged" in R6 is read against the 2026-12-22 tester reports, because the first twin's report has no raw lines.
- Mutation reverts used `git checkout --` with the two file paths.
- The OBSERVED lines sit above the RECORDED lines for every test, not after them as main has some.
- Holds: m-01 to m-07-hold.txt in D:/wt-data/twin2-build-1224/w, each with MACHINE_HOLD (cores 0-15, affinity FFFF), floor lines and MACHINE_RELEASED. Floor checks all passed except the one in m-07 after the build; steps 11 and 12 and the publish ran in no hold (they build nothing). The last check shows /c and /d above floor.

REPORT PATH: state/consults/gates/2026-12-24-v0-2-twin-2-a-failed-tile-is-asked-for-again-build-worker-report.md

No call was refused.

---

The custodian's note, not the worker's words: filed whole as it arrived, (16235 bytes, sha256 965918e530f023957c4c181a0dae470d503d54d0df3f47dc8db4afecbbebd076). The custodian counted the files and lines again at the published head and found the worker's figures. The floor stop it names: drive D: fell under its floor while this build and another ran, on 2026-12-24 at about 18:36Z. Three holds of three agents ended at the floor script as the rule says, and nothing of this project was started under the floor. The custodian removed two folders of rebuildable build output, in the order of the human's message of 2026-11-29: that of a finished probe, and that of pull request 481, whose gates have all passed. The three agents then went on. The mutations' code was chosen by the worker, and M11 is its own reading; the reviewer's gate is asked to read that file.
