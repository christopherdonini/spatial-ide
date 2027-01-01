VERDICT: PASS WITH NOTES — the sixth batch of the light lane at e6227c8b3, reviewer: items IN <4 of 6>, OUT <1, 6>; words equal <6 of 6>; untrue clauses <2>; sections of item 2 confirmed <3 of 3>; lines <20> in <4> files; posture (a) changes nothing (b) changes nothing (c) changes nothing.

Reviewed: cut/light-lane-batch-6 @ e6227c8b37ca6517571b99fc299e6837fbea9725, tree clean at start and end. The PASS holds once items 1 and 6 are out, or settled as said below.

**Correctness and Evidence**
- **Item 1:** a measured count that its own kept file does not support, and one clause untrue of the code. The item is OUT as it stands; better words are below.
- **Item 6:** excluded by the form's own text at the base. Its words are sound.

## Item 1, RESULTS, Q4 of 2026-12-28 (9f69fa78d): OUT
1. Kind 1. None of the ten, but for number 6: it promises more than the code does and gives a count the file does not bear out.
2. No behaviour: only prose changes (see "What reads the files").
3. Words equal ADV-2026-12-30-25 item 2, at the place ruled; the OLD is gone.
4. **Two clauses are untrue, from one fact: a new row can be cut by the render budget.**
   - *"none of 902 batches brought one"*: 22 of the 902 did, the last batch of each of the 22 steps. Each has 493 rows, 216 dropped as held, `overBudget` true, 0 admitted, no tile let go, and no drawing after it. In `ingestTileBatch` that flag stands only where a row not held does not fit. `rowsAdmitted` 0 means "added none", not "brought none".
   - *"a batch that brings a row the map does not hold yet asks for a drawing"*: `shouldScheduleTileRender` reads rows **admitted** and tiles let go. Those 22 batches brought a new row and asked for nothing.
   - **True:** 902 batches, 0 admitted, 0 tiles let go. "The batches of one frame share it" (`coalesceOncePerFrame`, called in `pushTileBatch`). The conclusion on BA.
   - **"If that held in the runs recorded here":** nothing speaks against it. `WorkingCanvas.tsx` and `tileIngest.ts` are the same at f646f76c1 (the timed exe) and 18c3125f0 (the short run). The timed BA cell has 999 frames; 20 trials of five drags with ten gaps each, as in the short run, make 1,000.
   - The sentence on the target still reads rightly.
5. **OUT.** Nothing leans on it, and its commit reverts cleanly from the head. But the revert brings back a worse sentence ("each arriving batch gives one drawing"). The words are not the human's, so the route of `governance/AUTONOMY.md` §31 (words applied, no re-gate, listed in the body) may serve. The standing form allows only reverts after the reviewed head, so the advisor chooses. The advisor should also see it because the meaning of the count changes.

OLD
```
After the view has stopped, a batch that brings a row the map does not hold yet asks for a drawing, and the
batches of one frame share it, so waits for such data are inside these times. A batch that brings no such row
asks for none. On BA, in a short run of 2026-12-30, none of 902 batches brought one; if that held in the runs
recorded here, BA's times hold no wait for data.
```
NEW
```
After the view has stopped, a batch that adds a row to the map, or makes the map let a tile go, asks for a
drawing, and the batches of one frame share it, so waits for such data are inside these times. Any other batch
asks for none: the map holds its rows already, or a limit on what the map holds cuts the new ones. On BA, in a
short run of 2026-12-30, none of 902 batches did either, though 22 brought a new row that the limit cut; if no
batch did either in the runs recorded here, BA's times hold no wait for data.
```
Clause check:
- "adds a row, or makes the map let a tile go": the two terms of `shouldScheduleTileRender`.
- "any other asks for none": its `false`.
- "holds its rows already, or a limit cuts": `ownerOf`, and `trimBatchToVertexBudget` for the budget and for the unplaced rows' own share.
- 902, "neither" and 22: my count of the kept file.

The same wrong reading stands in ADV-2026-12-30-25 item 1, which orders it for the timed run's report. That report should say "added", not "brought".

## Item 2, RESULTS, three older sections (413f7b74f): IN
1. Kind 1, none of the ten.
2. Prose only.
3. The sentence of ADV-2026-12-30-41 item 1, three times, each between a table and its verdict.
4. **All three sections are confirmed at the commit each names:**

| Section | Commit read | Drawing rule that day |
|---|---|---|
| Baseline arm | f97d6a1f0 | `pushBatch` draws for every batch it accepts |
| Dual-arm campaign | 0da5ef590 | baseline the same; candidate by `shouldScheduleTileRender` |
| Re-measure | c796ba7da | the same two rules |

   - At each commit `recordFrame` pushes one stamp for each `onAfterRender` while the hook is armed. `frameTimeStatsMs` takes the differences of neighbouring stamps of one step.
   - A drawing that ends a gap can be one that a batch asked for, in both arms. So "can be inside it" is true of that day's rule.
   - No verdict beside it becomes untrue: each compares arms or names the distance to vsync.
5. **IN.** Nothing leans on it.

## Item 3, limitation 76, bullet 13 (18e6a554e): IN
1. Kind 2, none of the ten.
2. No behaviour: words and an HTML comment.
3. Byte for byte the second fence of words.md, as the thirteenth bullet. The comment names the advisor's delegation, the reviewer's corrections, ADV-2026-12-31-01 and the report.
4. Every clause is true:
   - **Case worked again** (Save project before, no identity line, 260 px). At rest at the head, Recover stands at 349 (table S3). Discard stands 29 px below it, at 378 (333/362 in the measured boxes before 528). An open adds Cancel: 21 px and an 8 px gap, so 29 px. Recover is then at 378 while the open runs, and Discard is at 378 when it ends. All 21 px meet.
   - Recover can be pressed then: the start's list gets `openInFlight` false.
   - **"for good and does not ask":** `discard` calls `discardEntry` at once. The kernel's `discard_recoverable` removes the history and the locations file.
   - **"wait until an open has ended" is enough.** Above the list stand only `AdmissionPanel` and Save project. Both change with the open's own end or by the user's next act.
   - **One case to name, not blocking.** A reopened project's own offer arrives one request later, below the start's list. At a narrow width it could bring a scroll bar that rewraps the entries. This is by reading only and lies inside one round trip. It belongs in the node of the timed press.
5. **IN.** Item 4's commit leans on it: this one does not revert alone.

## Item 4, limitation 76, bullet 14 (e6227c8b3): IN
1. Kind 2, none of the ten.
2. As item 3.
3. Byte for byte the first fence of words.md, as the fourteenth bullet. The comment is as ordered.
4. Every clause is true, against the last part of the tester's report:
   - **200 px:** question top 852/868 and 780, visible 0. Scrolled to the end: 44 px of text. **260 px, first entry:** 63/47 px. Neither button in any case.
   - **"a file, a project or an entry":** all three wait on `confirmOpen`. A project's own offer opens nothing and does not ask.
   - **"While the question stands, that press opens nothing":** `runAdmitPath` awaits `confirmOpen` before its first `setState`.
   - **"Nothing scrolls by itself":** scrollTop is unchanged in each row, and the shell's source has no `scrollIntoView`.
   - **Last sentence:** the question ends at 868 + 395 = 1263 in the window, which is 1223 in the panel's own length (the region starts at 40). The scrolled length is 1283. The 411 px it gained are the question and a 16 px gap. The buttons are last in `OpenDuringExportAsk`. words.md compared 1263 with 1283, two different origins; the result holds either way.
   - **At item 76** it stands rightly: like bullet 12, it is about using the list, and ADV-2026-12-31-01 item 2 places it there.
5. **IN.** It leans on item 3.

**Both:** the comment is one line, closes once, and keeps the old text whole. What it says of bullets 11 and 12 still holds in `handleRecovered`, `confirmOpen` and the render of `RecoveryOffer`.

## Item 5, walkthrough, row `CANCELOPEN'` (ac23852c5): IN
1. Kind 2. No step and no recorded verdict changes: one cell of the coverage table.
2. Words only.
3. Equal to the draft's NEW; the rest of the file is unchanged.
4. True. I6 submits from a refused panel, and `runAdmitPath` returns that panel with no note. `stepCancelOpen` calls `openPath` directly and waits for "Open cancelled". The two rows now agree.
5. **IN.** Nothing leans on it.

## Item 6, the lane's own form (8a2c5f137): OUT
1. **Not of the lane by the text at the base.** "What never enters", number 2, names "a form, this form". Kind 1 takes only a document that sets no rule, and this one does. ADV-2026-12-27-51 orders the sentence into "the next light docs batch" and ADV-2026-12-30-41 item 5 places it here, but neither sets the exclusion aside. I cannot waive it, and the form says that in doubt an item is out.
2. No behaviour: no script reads the text.
3. Words equal ADV-2026-12-30-41 item 5, at the place its page proposed.
4. The words contradict nothing beside them. They keep ADV-2026-12-27-51 items 4 and 5 with the change of ADV-2026-12-27-71 item 6. "Filed with the batch" stays met by the list of names and hashes.
5. **OUT.** It reverts cleanly and nothing leans on it. One line from the advisor that ADV-2026-12-30-41 item 5 is an exception to number 2 would let it stay, with no new read of its words.

## The batch
- **Lines:** by my count 16 added and 4 removed, 20 in four files. Seven commits: an empty first one, then one for each item. Every changed line belongs to an item.
- **What reads the files:**
  - RESULTS, the walkthrough and the form: no test or script opens them for these texts; hits in code are comments and messages. The site points to results by heading, and no heading changed.
  - KNOWN-LIMITATIONS: `rotate-plan-summaries.mjs` looks only for item numbers, which are unchanged.
  - None of the four is built into the app or the bundle.
- **Line references:** I searched all tracked files outside state/ for the four names followed by a line number. 293 are pinned to a commit and 70 are not. None of the 70 points past a changed place (RESULTS from its first insertion, the list from bullet 13, the form from the new paragraph, the changed walkthrough row).
- **Open pull requests,** each against its own merge base:
  - 493 touches item 108. 477 and 469 touch items 36, 38 and 52 and add new items after 105. None touches item 76.
  - 477 and 469 leave the coverage row alone, and each adds one block to RESULTS outside the four sections.
  - None changes the form. The body's four sentences are true of these three.
- **Posture:** (a) docs/09: changes nothing. (b) How the data plane admits a consumer: changes nothing. (c) What the page may call: changes nothing.
- **Checks:** checks.log shows PASS and exit 0; I rest on it.
- **CI at the head:** "Product CI — shell" ended in success, for the push and for the pull request. DCO sign-off, Exposure scan and Ported notices also succeeded.
- **Commit messages:** each of the seven has one sign-off line and one model trailer; no email in the text.

**Documentation, must be fixed before the merge**
- The body says the limitations list is a path of 469, 477 and 493. Pull request 530 now changes it too (items 66 and 109, not 76). Add it.
- The body's table and count must follow what is decided on items 1 and 6.
- The comment under item 76 names words.md's filed report. It must be on main before this merges.

**Suggestion, not of this batch:** the same coverage row says "form inputs intact" of the script, but `stepCancelOpen` checks no input.

**Not checked:** no app, build or test was run. The second case of words.md for item 3 was not worked again. The logs beside the kept file were not opened. I did not re-run the cite and quote checks.

REPORT PATH: state/consults/gates/2026-12-31-light-lane-batch-6-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
