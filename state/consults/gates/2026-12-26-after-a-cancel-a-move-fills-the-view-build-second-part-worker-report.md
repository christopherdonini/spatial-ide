AFTER A CANCEL A MOVE FILLS THE VIEW, BUILD, SECOND PART: PUBLISHED f51c9b690bf04032436bff8ceafb9f30a7e52d86; R2 valid 3 of 3 in 6 starts, filled 3; R3 zoom out valid 2 in 6 starts, filled 2, move of 60 in 100 valid 1 in 4 starts, filled 1, second press valid 2 in 3 starts, filled 2; the walkthrough's file under a filter: base state not reached in 4, head not in 4 (no press was made on either side, so nothing was observed about a press); R4 jobs pass, regression pass; windows lost none; floors held yes

Model: Claude Sonnet 5.6 (claude-sonnet-5-6). No override and no handoff; my context was compacted once in this part. No commit was made in this part. No pull request was opened.

**The walkthrough's rows. Read this first: the shortfall is partly my script and my filter.**
- Filter: `id < 15000`. I expected it to work because it keeps 15,000 of the 100,000 polygons, about 1.5 million vertices at the generator's average of 100 each, under the 2,000,000 budget whatever the view covers, with 5,000 of them beyond the first look's 10,000 for areas to bring.
- The second half of that was wrong. In all four head starts the areas brought 0 rows (6 `tile-ingest` lines of areas), at most 3 areas were queued and 3 in flight, and the view read complete at 10000 after Apply. My reading of the picture: the view after Apply is a band about 14 grid rows high at the bottom of the data, inside the first look.
- My script pressed only once an area had brought rows, with areas in flight and queued and a Cancel button standing. That is stricter than "a press and a small drag". It never held, and it used up the four base starts without a press. I do not know what a looser condition would have pressed at the base, or what the base would then show.
- The base shows the state: no (not reached). The head fills the view after a press and a drag: not observed.
- Count in the stopped line: none, there was no press. Count at rest before Apply: 10160 in all eight starts. Count under the filter: 10000 at the head; at the base it was not printed.
- Whether an area had brought rows: at the head, none did. At the base it was not printed; I added that print after the base starts, with the press condition unchanged.
- Whether the number tells it: these starts do not answer it.
- I wrote no row and no amendment.

**Starts of this part.** "At press" is the page's state when the press condition held; the click follows it. Every start with a press had 0 `tile-ingest` lines with `overBudget` true after it and no sentence naming the render budget. "complete N" means "Showing all features in view. N features loaded, …" with 0 in flight, 0 queued, and Cancel and the Jobs row gone.

| Start | Result | At press: areas with rows; in flight / queued | Stopped count | Named | End, cells drawn of 160 |
|---|---|---|---|---|---|
| R2 w-38 s01 | valid | 4:5; 1 / 120 | 10490 | 4:4 | complete 25600, 110 |
| R2 w-38 s02 | valid | 4:4, 4:5; 1 / 120 | 10490 | 4:5 | complete 25600, 110 |
| zoom out w-39 s01 | void | 4:4; 1 / 120 | 10490 | none | complete 25600, 110 |
| zoom out w-39 s02 | void | 4:4, 4:5, 4:6; 1 / 120 | 10737 | none | still filling when read, 26 queued, 109 |
| zoom out w-39 s03 | void | 4:4, 4:5; 1 / 120 | 10737 | none | still filling when read, 30 queued, 109 |
| zoom out w-39 s04 | void | 4:5, 4:4; 1 / 120 | 10490 | none | still filling when read, 2 queued, 110 |
| zoom out w-40 s01 | valid | 4:4; 1 / 120 | 10737 | 4:6 | complete 25600, 36 |
| zoom out w-40 s02 | valid | 4:5, 4:4; 1 / 120 | 10490 | 4:4 | complete 25600, 36 |
| move w-41 s01 | void | 4:4, 4:5, 4:6; 1 / 120 | 10737 | none | complete 25600, 110 |
| move w-41 s02 | void | 4:4, 4:5; 2 / 120 | 10490 | none | complete 25600, 110 |
| move w-41 s03 | valid | 4:4, 4:5; 1 / 120 | 10490 | 4:5 | complete 25600, 30 |
| move w-41 s04 | void | 4:4, 4:5; 1 / 120 | 10490 | none | complete 25600, 110 |
| second press w-42 s01 | void | 4:4, 4:5; 1 / 120 | 10490 | none (second press: 4:8) | complete 23748, 90 |
| second press w-42 s02 | valid | 4:5, 4:4; 1 / 120 | 10737 | 4:6 (second press: none) | complete 23748, 90 |
| second press w-42 s03 | valid | 4:5; 1 / 120 | 10490 | 4:4 (second press: none) | complete 23748, 90 |
| walk base w-47 s01 to s04 | void | no press | none | none | not printed |
| walk head w-50 s01 to s04 | void | no press | none | none | complete 10000, 90 |

- In both valid second-press starts the second press named no tile. State when the second press held: w-42 s02 had 3 in flight and 116 queued, with rows from 4:7 (248) and 4:8 (244), and 4:6 with 0; w-42 s03 had 1 in flight and 117 queued, with rows from 4:6 (247) and 4:7 (248), and 4:4 with 0.
- After the zoom out, the reverse notch ended complete at 110 cells in both valid starts, as did the reverse of the move in w-41 s03.
- The areas-not-loaded sentence did not appear. After the zoom out the whole file (25600) was loaded.
- No stop of §5 or of the amendment was met in any start. The window stayed to the end of every start.
- R3 budget lines: none, so none had to be checked against an `overBudget` line.

**The driver.** `D:/wt-data/ob-build-1226/w/w-37-drive.mjs`, sha256 `ddd347a48f12cc1684f50e50db50eb3309fb62a17bcd38cc138226dfb893c92f`.
- Against `w-17-drive.mjs`: 46 added, 16 removed, in `w/w-60-diff-w37-against-w17.patch`.
- Against `in/drive-back.mjs`: 76 added, 30 removed, in `w/w-61-diff-w37-against-drive-back.patch`.
- Place (a), the gate: `if (act === "control" || act === "L" ? !R.reached : !(R.named?.length > 0)) return "void";`
- Place (b): a new `pressAgain`, called by `reach` straight after the first drag. It waits for a `tile-ingest` line since that drag, at least one area in flight and a Cancel button, prints that state, presses, drags, and §5's line is printed again. The old second-press branch of `doAct` is gone. A second-press start where the second press could not be made counts as void; that did not happen.
- The walkthrough script is separate: `w/w-49-walk.mjs` (sha256 `1bc9294c44121e7901e7a85d9911d11e8f705d289f0155420349f74243d267a7`), derived from `w-37` (diff in `w/w-62-diff-w49-against-w37.patch`). The base starts ran `w-46-walk.mjs` (sha256 `a4dabe2ef53595feecf5f742390057a68975302f2c86cc4d0907364fc52a74f7`), which is `w-49` without the print for a missed press.

**R4.**
- `e2e:jobs`: 11 of 11 PASS, rc=0. The worktree has no fixtures, so it ran with `--slow` and `--fixture` naming `slow-filter-scan.parquet` and `100k-happy-path.parquet` under `C:/dev/spatial-ide/target/fixtures/manual-walkthrough`, read only.
- `e2e:regression`: 17 steps PASS, 0 FAIL, `NET'` INFO, rc=0. It left the app running; I stopped the processes holding `ob-build-1226` by pid, and none remained.
- Both suites unedited.

**Logs**, all in `D:/wt-data/ob-build-1226/w`:
- R2 and R3: `w-38-R2.log`, `w-39-B2.log`, `w-40-B2.log`, `w-41-B3.log`, `w-42-B6.log`; table script `w-58-table.mjs`, output `w-59-table.log`.
- Walkthrough: `w-47-W-base.log`, `w-50-W-head.log`, pictures `pic-w-50-*`.
- R4: `w-51-jobs.log`, `w-52-regression.log`, `w-52-regression-render-trace.json`.
- Checks: `w-53` to `w-57`.
- Holds: `m-38` to `m-42`, `m-47`, `m-50` to `m-52`.

**Step 10**, from the worktree root, each rc=0:
- `verify-cites`: PASS (loose references advised).
- `verify-quotes` on the six changed files: PASS, 0 quotes checked; it advises 2 stale baseline entries.
- `verify-test-claims`: PASS.
- `verify-mutation --base ca8eb1a99cf1e200b8c2d6fb422405036f04186a --head HEAD`: PASS, all 6 new tests named.

**Step 11.** Final sizes against §7, added/removed:

| File | Added / removed | Against ceiling |
|---|---|---|
| `candidateArmSession.ts` | 11 / 20 | 31 of 36 |
| `tileResidentSet.ts`, `WorkingCanvas.tsx`, `tileViewportStreamManager.ts` | 1 / 1 each | 6 of 10 |
| `candidateArmSession.failedTile.test.tsx` | 125 / 2 | 127 of 200 |
| `candidateArmSession.test.ts` | 24 / 11 | 35 of 50 |

- Test lines 162 (stop at 280). Six files, none outside the table. `git diff --check` rc=0.
- Changed non-comment product code: one statement in the session (AST compare: 2 code lines out, 1 in). Strings against the base: 0 gone, 0 new.

**§8 at the final head.**
1. Product code beside the one statement: no.
2. A string of the app changed: no.
3. Budget line for a view within budget after a press alone: not seen in the 15 starts of this part with a press.
4. Cancel or the Jobs row standing after a press and a move while nothing runs or waits: not seen. Where they stood (w-39 s02 to s04), areas were waiting.
5. Complete sentence over a stopped tile that no later stream finished: not seen.
6. Latch, drain rule or `anyPartialInView` changed, or a budget mark cleared by a press: no.
7. A test edited that §4.2 does not name: no.
8. A line of ADR-028 edited or a note clause: no; the file is not in the diff (the note is step 9 of §9).
9. A claim of speed: no.
10. A change of when a sentence is shown that §2.4 does not list: not seen.

**Step 12.** Pushed alone. `ls-remote` gives `f51c9b690bf04032436bff8ceafb9f30a7e52d86`, equal to HEAD; status empty; on the branch `cut/after-a-cancel-a-move-fills-the-view`; floor held after it.

**Departures.**
1. The walkthrough press condition above, which used up the base starts.
2. R3 asked for one valid start for each act, and the driver stops at two. Three starts ran after the first valid one of their act (w-40 s02, w-41 s04, w-42 s03), all within eight.
3. R2's remaining starts ran under the act name "R2", for which the driver has no act step.
4. In w-39 s02 to s04 the state was read while the fill still ran and the driver went on, so their ends were not observed.
5. The harness's `e2e/out/app.log` is 0 bytes after every run, so the copies of the app's output in `w` are empty.
6. I made one `git rev-parse HEAD` call while the head run was still going, for no need.
7. `regression.mjs` has code that reads the app's session log under the profile folder. I ran it unedited and read nothing there myself.
8. The walkthrough starts used Apply without Zoom to layer.

REPORT PATH: state/consults/gates/2026-12-26-after-a-cancel-a-move-fills-the-view-build-second-part-worker-report.md

No call was refused.

---

Filed by the custodian as the worker gave it, unchanged. By ADV-2026-12-26-15 item 3 the walkthrough gets no new Part; Amendment 3 of the form says so.
