VERDICT: PASS WITH NOTES — v0.2 twin 1, form gate, architect: blocking 0; corrections 8; items of the ruling kept 8 of 8; rows of 2.2 right 4 of 5; note's paragraphs untrue on the branch 0; items made untrue 0; posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: form-draft-1.md against release/v0.2 at 514f9e11

REPORT PATH: state/consults/gates/2026-12-24-v0-2-twin-1-a-tile-that-loses-rows-reads-incomplete-form-gate-architect.md

Everything here is by reading. Nothing was run. "Pn" means a pair at the end.

## What blocks

Nothing. Commit with the pairs below; no redesign is needed. Item 98's sentence must not go in as drafted (A6), but §8 item 11 already holds it for the advisor.

## 1. Ruling-21, items 5 to 12

| Item | The form | Finding |
|---|---|---|
| 5 | header, base | done |
| 6 | §0.2, §0.3, §2.2 | done |
| 7 | §5 R6 | done; repeats both runs, and more than the letter asks |
| 8 | §8 items 1 to 3 | done |
| 9 | §9 items 3 and 5 | done |
| 10 | §2.4, §9 item 5 | done; row L5 goes beyond it |
| 11 | §9 item 7 and Turn | done |
| 12 | concerns the larger window's piece | asks nothing here; the form rightly takes none of it |

Beyond the first approved piece:
- **Row L5 only.** The piece on main left that correction to another node, and main's row L5 still carries the old words. Item 10 speaks of limitation items. So L5 needs the advisor's yes on whether it is taken here, not only on its words.
- ADR-028's note is part of the piece, so it is no addition.

## 2. §0.3, the five later commits

Right against the diffs. No line that main corrected is carried uncorrected, and no later twin's line is carried.
- f585cfcdc and d03e9ce51 rewrite two comments for a third case, which is twin 2's code. With this twin alone, two places is true.
- The other three touch no line of the piece.
- Main's ADR-028 later gained two more notes (the failed stream; the fit after a move). They add and correct nothing in this note. They belong to twins 2 and 4.

## 3. §2.2, the five differences

- **D1 right.** The branch adds the batch's whole `totalVertices` and trims before it removes duplicates. `evictTile` records the loss whichever check let the owner go.
- **D2 right.** One plan per camera change, then the latch, then the flag.
- **D3 right.** The mint window's repair is absent, and the twin needs none of it.
- **D4: the conclusion is right, the branch cell is wrong.** It says there is no issue-epoch counter. The branch's manager has a per-tile `issueEpoch` map, raised at every issue and drop. What it lacks is main's one counter shared by all tiles and `releaseIssueEpoch`. A4 corrects it. "Holds" stands: `clearTile` still sees the last plan's protection, and a tile let go is a candidate in the same plan.
- **D5 right.** The new test imports nothing from the absent file.

No difference is missing from the table. The remaining differences in the canvas and session files are the Colour by camera option, the issued-request callback, the metrics lines and the ceiling kind. None touches `evictTile`, `clearTile`, the latch or `settled-partial`. `residencyStatus.ts` differs in comments only, so every sentence the tests assert is the same.

**One lost row to its end, near the budget.**
1. T is in view and loses row 2 with its owner. T keeps its drawn rows, reads partial and raises no budget words.
2. The next camera change asks for T once. There is no asking between camera changes, so no endless loop, and the view always settles.
3. If T's whole second batch fits on top of what is resident, once tiles outside the view are let go, T reads complete.
4. If not, the batch is trimmed, its stream is cancelled, T is marked cut short, and the over-budget words show. This can happen with every row on the map.
5. While T stays in view the latch keeps the flag. Below nine tenths of the budget, every later camera change asks for T again and can trim it again. At or above that, T is not asked for. Either way the over-budget words can stand until T leaves the view.

On main step 4 does not happen in this way, because held rows cost nothing. So there is harm on the branch that main does not have. It is item 98's own fault, not a new one. On the base a finished T already met it at once, and a streaming T showed the false complete sentence. The twin is better in both cases. The form tells step 4 but not step 5; A1 adds it.

## 4. ADR-028's note

It may land byte for byte, on the advisor's ruling.

| Paragraph | On the branch |
|---|---|
| Completeness, Protection, The latch, What is left | true of the twin's code |
| Trigger, Evidence and node | true as pointers; the reports stand on main, and the branch's limitation comments already point there |
| Reopen | true; a trimmed second fetch is item 98's count, not a lost row alone |

It claims no guarantee that only main keeps. It does not promise that the second fetch fits.

## 5. §4.2, the second cap

It keeps the tests testing the same claim and does not hide item 98, because §2.2, §4.2 and K0 name it. I worked the counts by hand:
- S1, S2 need 19: 12 and 8 must pass the cap.
- S3, S5, S7, S9 need 20 to fit. S6's second fetch is 12 on 12, exactly 24. In all five the loss comes from the camera change, not from the cap.
- S8's events at 19 meet the same losses as on main: a batch of [2] on 12 counts 16 on the branch and still fits. The [3, 4] batch passes the cap on both. Recovery needs 24 at most, within two camera changes.
- The cap is read inside the calls in both the canvas and the session's headroom check, so the getter reaches the product.

**Is K0 enough?** For D1 and the getter, yes. For C6, no: at 19 T's first batch of 8 is already trimmed, so K0 never reaches a trimmed second fetch, which is the limit that C6 and C7 disclose. A5 adds one cheap control, K1.

The mutation table's red sets agree with my reading. S8 is rightly left out of M3 with the remark given.

## 6. §2.4, the item 98 sentence and row L5

**Item 98's sentence: needed, but its place and words must change.**
- Placed "directly after that sentence", it cuts the item's next sentence loose. That one begins "While the status line says so" and means the over-budget words. After the insertion it would seem to mean the sentence on all features.
- "unless the map is over its budget (item 97)" is too wide. Asking stops only when the map is over budget and also holds nine tenths or more of it, and it stays stopped at the first pan back.
- It is silent that the tile can be taken only in part again.

A6 gives words and a place, each clause checked:

| Clause of A6 | Code on the branch, with the twin |
|---|---|
| no tile in the view brings it back | `isTilePartial`: a lost id counts only while it is not in `knownIds` |
| the line does not say all are shown | `isFillComplete` reads each covering tile's completeness; `settled-partial` speaks |
| a later pan or zoom asks for the tile again | the candidate loop of `onCameraChange` takes an incomplete tile in view |
| not while the map has stopped asking | the flag without headroom, and the one plan made before the flag clears (item 97) |
| the tile can be taken only in part | `ingestTileBatch` counts the whole batch, then trims |
| the line then says parts are not drawn | the trim sets the over-budget flag; the latch keeps it |

These are not the human's words. The item is the advisor's wording, so the advisor rules it.

**Row L5's clause: true and readable.** Both the complete and the `settled-partial` branches set the flag that sends `candidate-fill-progress`. The proposal shows backslashes before its quotation marks, which must not reach the file (A7).

**Other items.** I read items 7, 51, 56, 68, 77, 97, 101 and 102 and the paragraphs on v0.1.0 and v0.2.0. All stay true.

## 7. §5 R6, the same run

Right. No run of the app showed this fault, so the runs that showed it are the two probe runs, and no app run is owed. I checked the prediction table against both reports and the twin's code, case by case, and it holds. That includes C1 at caps 7 and 15, where the count goes from 2 to 1 because the kept tile now holds the flag and a fresh status is sent.

A2 is said plainly in R6, in §1 and in §8 item 13. But no line of the form makes the pull request's body say it, and that is where a reader looks. A8 does.

## 8. §9, order and the next twin

- Items 1 and 2 are in the wrong order: the form is committed before the gates that judge it (A2).
- Reports and amendments on main, code and words alone on the branch: right.
- Twin 2 needs from this one: the new tip, the two comments of §0.3, `isTileCutShort`, the new test file with its `cap` holder and two values, item 98's words as ruled, and row L6 (A3).

## 9. The author's five questions

1. **The note byte for byte:** yes. Every paragraph is true of the twin's code, and an accepted ADR should not read differently on two branches.
2. **The second cap:** yes. It changes the room, not the claim, and K0 shows why it is there; K1 should be added.
3. **Item 98's sentence:** yes to having one, no to these words and this place, for the three reasons in topic 6.
4. **Row L5's clause:** yes, true by the code, if the advisor agrees that this twin takes it.
5. **The same run:** yes. The two probe runs are what showed the fault, and no app run did.

## 10. Posture

- (a) docs/09: changes nothing.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing. The same ticketed streams; more tile queries can be sent.
- (c) What the page may call, and capabilities/: changes nothing.

## The pairs

A1 to A5 and A8 are for the custodian. A6 and A7 are proposals the advisor still rules.

**A1** — §1, C6, NOT BLOCKING

OLD
```
- **C6, the sentence, on this branch.** The loss itself raises no over-budget status. *Falsified by* S6 or S7 receiving a `candidate-over-budget` event. *Not claimed:* that the second fetch raises none. Near the render budget it can, because this branch counts rows it already holds (item 98).
```
NEW
```
- **C6, the sentence, on this branch.** The loss itself raises no over-budget status. *Falsified by* S6 or S7 receiving a `candidate-over-budget` event. *Not claimed:* that the second fetch raises none. Near the render budget it can, because this branch counts rows it already holds (item 98). The tile is then cut short, even when every one of its rows is on the map. While it stays in the view, each later camera change can ask for it again and cut it short again, and the over-budget words can stand until it leaves the view. On main a second fetch does not meet this, since held rows cost nothing there.
```

**A2** — §9, items 1 and 2, NOT BLOCKING

OLD
```
1. This form is committed on main before any code.
2. **Form gates, narrow:** the architect and the reviewer each read §0.3, §2.2, §2.3, §4.2, the runs and the files.
```
NEW
```
1. **Form gates, narrow:** the architect and the reviewer each read the draft: §0.3, §2.2, §2.3, §4.2, the runs and the files.
2. This form is committed on main, with the gates' pairs, before any code.
```

**A3** — §9, item 7, NOT BLOCKING

OLD
```
7. **The merge** is a merge commit into `release/v0.2`, on the advisor's check. Twin 2's branch is cut from the tip after it.
```
NEW
```
7. **The merge** is a merge commit into `release/v0.2`, on the advisor's check. Twin 2's branch is cut from the tip after it. It takes from this twin: `isTileCutShort`; the two comments of §0.3, which it rewrites; the new test file with its `cap` holder and two values; item 98's words as ruled; row L6.
```

**A4** — §2.2, D4, NOT BLOCKING (Documentation: must be fixed before the commit)

OLD
```
| D4 | `tileViewportStreamManager.ts` | No issue-epoch counter and no `releaseIssueEpoch`. | Has them. | **Holds.** They are bookkeeping of requests. In `onCameraChange` the order is the same on both: tiles that left are cancelled, then the queue, then the candidates. So `clearTile` still sees the last plan's view, and a tile let go is a candidate in the same plan. |
```
NEW
```
| D4 | `tileViewportStreamManager.ts` | A number per tile (`issueEpoch`), raised at every issue and drop. No one counter for all tiles, and no `releaseIssueEpoch`. | The numbers come from one counter (`issueEpochCounter`), and an ended issue's entry is removed (`releaseIssueEpoch`). | **Holds.** They are bookkeeping of requests. In `onCameraChange` the order is the same on both: tiles that left are cancelled, then the queue, then the candidates. So `clearTile` still sees the last plan's view, and a tile let go is a candidate in the same plan. |
```

**A5** — §4.4, K0, NOT BLOCKING

OLD
```
**K0, a control and not a mutation:** every `cap.value = 24` set to 19. Predicted red: S3, S5, S6, S7, S8, S9. It shows that D1 is real and that the getter reaches the product. If one stays green, it is recorded.
```
NEW
```
**K0, a control and not a mutation:** every `cap.value = 24` set to 19. Predicted red: S3, S5, S6, S7, S8, S9. It shows that D1 is real and that the getter reaches the product. If one stays green, it is recorded.

**K1, a second control, run in R3 beside K0:** `cap.value = 20` in `runC1` alone. Predicted: S3 and S5 stay green; S6 goes red after T's second fetch, where the test looks for T's stream to end it, because the map cut the batch short and cancelled that stream. It shows the limit C6 and C7 name, which K0 does not reach, since at 19 T's first batch is already cut. It is not a third value of a test. Another outcome is recorded and is not a stop.
```

**A6** — §2.4, item 98 and its clause table, NOT BLOCKING for the commit; the old words must not reach the branch

OLD
```
- **Item 98** stays true. What follows from its sentence "A feature can also go from the view when a tile that was let go held it and a tile in the view carried it too." is new. Proposed, directly after that sentence:
  > Until such a feature is back the status line does not say that all features in view are shown, and the next pan or zoom that still shows that tile's area asks for it again, unless the map is over its budget (item 97).

  | Clause | Code |
  |---|---|
  | the line does not say that all are shown | `isFillComplete` reads the tile's completeness, which is false through `isTilePartial` |
  | the next pan or zoom asks for it again | the candidate loop of `onCameraChange` takes an incomplete tile in view |
  | unless over its budget | the over-budget flag without headroom stops candidates |
```
NEW
```
- **Item 98** stays true. What follows from its sentence "A feature can also go from the view when a tile that was let go held it and a tile in the view carried it too." is new. Proposed, after the item's next sentence, the one that ends "(item 97).", so that "While the status line says so" keeps its meaning:
  > When a feature goes from the view in this way and no tile in the view brings it back, the status line does not say that all features in view are shown. A later pan or zoom that still shows the area of the tile that lost it asks for that tile again, though not while the map has stopped asking for tiles (item 97). Near the budget that tile can again be taken only in part, and the status line then says that parts of the view are not drawn.

  | Clause | Code |
  |---|---|
  | no tile in the view brings it back | `isTilePartial` counts a lost id only while it is not on the map |
  | the line does not say that all are shown | `isFillComplete` reads the tile's completeness, which is false through `isTilePartial` |
  | a later pan or zoom asks for the tile again | the candidate loop of `onCameraChange` takes an incomplete tile in view |
  | not while the map has stopped asking | the over-budget flag without headroom stops candidates, and the one plan runs before the flag is cleared |
  | taken only in part | `ingestTileBatch` counts the whole batch, then trims it |
  | the line then says parts are not drawn | the trim sets the over-budget flag, and the latch keeps it |
```

**A7** — §2.4, row L5, NOT BLOCKING

OLD
```
- **Row L5** of `frontends/shell/MANUAL-WALKTHROUGH.md` becomes incomplete. It says a fill "sends no status, except one `candidate-fill-progress` while the complete status it sent last is still standing". Proposed: "while the complete status or the \"not loaded\" status it sent last is still standing". Clause check: after this twin both branches of `emitResidencyStatus` set the flag that sends it. Row L6 waits for twin 2.
```
NEW
```
- **Row L5** of `frontends/shell/MANUAL-WALKTHROUGH.md` becomes incomplete. It says a fill "sends no status, except one `candidate-fill-progress` while the complete status it sent last is still standing". Proposed, in place of "while the complete status it sent last is still standing":
  > while the complete status or the partial one (string 6) it sent last is still standing

  Clause check: after this twin both branches of `emitResidencyStatus` set the flag that sends it. The piece on main did not change this row. So the advisor rules whether this twin takes it, as well as its words. Row L6 waits for twin 2.
```

**A8** — §9, item 6, NOT BLOCKING

OLD
```
6. **The closing amendment** goes on main: references and hashes.
```
NEW
```
6. **The closing amendment** goes on main: references and hashes. **The pull request's body** says in plain words, near its top, what is left: a tile whose stream failed after it had sent rows can still end under "Showing all features in view." with a row missing (R6, case A2), and twin 2 answers it; and near the render budget the second fetch can be cut short, as C6 says (item 98).
```

## For the advisor, in one place

1. ADR-028's note on this branch, byte for byte: I advise yes.
2. Item 98: whether to add the sentence, its place and its words (A6).
3. Row L5: whether this twin takes it, and its words (A7).
4. For knowledge: item 98's count now has one more way to show the over-budget words over a full view. On the base the same loss gave the false complete sentence or the same budget words. I advise no scope change; item 98 stays out by the ruling's item 8.

## Files read

- The draft, whole; ruling-21, approved-37, the piece's diff and the later commits' file, whole.
- The piece's form on main, whole.
- On the branch: `tileResidentSet.ts`, `tileIngest.ts` and `candidateArmSession.ts`, whole; parts of `WorkingCanvas.tsx` (the tile methods and the latch) and `tileViewportStreamManager.ts`; the limitation items named in topic 6; row L5; the scripts in `package.json`; the list of `scripts/plan`.
- `twin-as-git-makes-it.diff`: the new test file's rig, scenes and cases, and the file and hunk list.
- `release-to-the-pieces-base.diff`: the hunks of the five product files.
- P1 and P2, whole; the probe report with the fences, its first 735 lines.
- On main: ADR-028's note headings, the tile manager's epoch lines, row L5's sentence.

## What I did not read

- The second fence of the probe report, from line 736 on, and so its hash and copyright line.
- The three product files' hunks in the git-made diff. I rely on the custodian's comparison, line for line, with the piece's diff, which I read.
- The tile manager at the piece's base. The difference file I was given holds no hunk of it, so D4's main column rests on main at 8b6226ad.
- Any hash or blob name; I cannot compute them.
- The e2e suites' own code.

## Departures

- One read of a limitation span and one of the probe report were cut by the tool's size limit. I read on in parts, or say above what stayed unread.
- One read was first asked for under a wrong folder and then made under the right one.
- I did not look for the reviewer's report.

No call was refused.

---

*Filed by the custodian as it arrived, (19685 bytes, sha256 ef06bff2c1b20de7499c5a4505f0d8de88ab471dfd5a787fc4daa72b5b774a57). The custodian's script puts the eight pairs into the draft, each found once; one of them, A6, meets the reviewer's R9 and R10 in the same place, and that place went to the advisor.*
