READ AGAIN: after a Cancel and a move, the words of release/v0.2 with the fifth repair, reviewer: clauses signed 11 of 11, not signed none; the two sentences signed; item 39 untrue in this state, one sentence signed; further sentences untrue 0; the comment's clauses signed 24 of 25, its other sentences not (one of the authorship sentences; the ones on the signing and on v0.1.0 signed); pointers signed 5 of 5; runs to make again none

release/v0.2 @ 5269d9a982acefc4f533d79a2d8d5b84c9928d62, clean when read. Records: main @ 2b8138dfc. No gate verdict is given. I ran nothing of the app. "Run" below is a tester's, taken from the filed reports. The runs' logs are off limits to me and I opened none.

## The ground for the whole read

- **The runs' code against the branch now.** Between 18036c1ea, where the runs were made, and 03ac70f5c, only two documents changed. So everything the app's code has gained since the runs is the fifth repair: App.tsx, tileGrid.ts, candidateArmSession.ts and residencyStatus.ts (comments only in the last).
- **What the repair adds.** `viewShown` and `shownViewIsPlanned` in candidateArmSession.ts. They set `shownBox`, judge, and at most call `emitResidencyStatus`. They send no request and touch no mark, flag or queue.
- **The budget line.** `emitResidencyStatus` tests `manager.overBudget` before it reads any settled state. So the new condition cannot remove or cause that line (test V11). After a Cancel, `hasPlanned` is false and `viewShown` sends nothing (test V12).
- **The complete sentence after a pan or a zoom.** `onViewportChanged` sets `shownBox` to null, and `shownViewIsPlanned` then answers yes. A change of size inside the area last asked for gives a box inside `plannedBox`, which also answers yes once that plan has run. So every complete sentence printed in those runs after a drag or a zoom would be printed now.
- **The complete sentence after an Apply.** The fit tells the session its box. The end of the first look then plans the box the canvas shows. Both come from `computeAuthoritativeViewportBbox` with the same camera, so `coverContains` answers yes.

## 1. The eleven clauses

"6a" is step 6a of the fourth twin's app report. "Apply" is the report of Apply again on the branch.

| # | Verdict | Proof on the branch now | What the fifth repair touches |
|---|---|---|---|
| 3 | true | `applyTileViewportContext` answers over budget for a tile cut short, whatever the count (`anyPartialInView`, `isTileCutShort`). 6a: the line stood at 10490 and 10235 features; the same windows then held 19426 and 19171 with the complete sentence | Only the complete sentence the proof reads; its new condition is met after a zoom. No step of the run changes |
| 10 | true | `residencyStatusText`, the return without a total. By script, the quoted sentence equals the template in the code | No: the string and the order are as they were |
| 11 | true | `STALLED_SUFFIX` needs waiting tiles and no headroom (`fillActivity`). `SETTLED_PARTIAL_SUFFIX` needs a settled view, so nothing waiting | No |
| 12 | true | As 3 | As 3 |
| 14 | true | `drainQueueIfRoom` returns while the flag is set, and only a plan or a new load clears it. Test "never mints a queued tile while overBudget is set …". 6a control: 90 s, 122 queued, unchanged | No: `viewShown` calls neither `setOverBudget` nor the drain |
| 17 | true | A plan with no such mark in view clears the flag, and `setOverBudget(false)` drains. 6a B1, 2 of 2 | The fill is the same. The complete sentence after it now needs the planned view, and it is that view |
| 20 | true | `submit`, `applyFilter`, `reissueUnrestricted`. Apply, start s01: 25600 features, complete sentence, nothing queued | The reissue also clears `lookDeliveredAll` and `lookRowsLetGo`. No step of the run changes. At bad0096c2 an Apply gave the complete sentence in 3 of 3 (fifth twin's app report, step B1), not after a Cancel |
| 26 | true (6 of 10) | The count over both logs in the signing; the starts are as the two reports list them | It rests on the budget line and the queue, neither of which changes |
| 27 | true (the other four) | The same count. The four had nothing queued and the complete sentence after a drag | The condition is met after a drag, so the four would read the same |
| 35 | true | As 3 | As 3 |
| 37 | true | As 3 | As 3 |

**Runs made before the repair:** clauses 3, 10, 12, 14, 17, 20, 26, 27, 35 and 37 rest on them. The repair changes no step of any of them. None has to be made again.

## 2. The two sentences without a row

- **"Apply replaces the filter cards with one card for that filter (item 45)."** Signed. `filter.apply` in workspace/viewTransitions.ts writes one clause that holds the predicate, or none for a null filter. Test UC7 covers it. With an empty box no card is left. That agrees with the sentence before it, since there is then no filter for a card.
- **"can leave the view as it is"** Signed. `drainQueueIfRoom` under the flag; `onCameraChange` starts at most three tiles. Runs: B2 on the branch (zoom out) and B3 on main (a further move), each 2 of 2.

## 3. Item 39

**Untrue in this state: yes.** The sentence says that a larger map asks for the part of the map outside the area it last asked for. `onResize` does report the new box. But the plan that follows finds the stopped tile in view, starts at most three of the missing tiles, and leaves the rest waiting. The fifth repair neither causes nor cures it, and it did not touch the item. Item 110 speaks of another case, where a larger map asks for nothing.

**The sentence I sign,** 97 bytes, sha256 219fd725e08cd997887981c6c61de89b7f8f3ac100683a07bfb46d9bbe884c69:

```
**In v0.2.0.** After a Cancel, a larger map can ask for only a few areas of that part (item 115).
```

| Clause | Code |
|---|---|
| After a Cancel | `relinquishFill` marks the stopped tiles |
| a larger map can ask | `viewportAfterResize` answers a query only when an area was last asked for, so "can" |
| only a few areas | `MAX_IN_FLIGHT_TILE_STREAMS`, then the flag |

**Against the architect's sentence.** That one ("After a Cancel and then a pan or a zoom, …") is true too, and I would sign it. It is narrower than the fault. A Cancel keeps `lastQueriedRef`, so after a pan, then a Cancel, enlarging the map at once gives the same result with no move in between. The file's opening says that such a paragraph is what holds for the release, so I prefer the wider one.

## 4. The paragraph of item 4, first word to last

No sentence of it is made untrue by the fifth repair, and none is untrue on the branch as it is now. I read all of clauses 1 to 29 for this, not only the eleven. The title and the paragraph in the ruling have the bytes and hashes it states (146 and 1657, without the closing line feed).

- "Met on a test build of this release's branch" stays true as history. That build was before the fifth repair, and the source comment says so.
- **Left out, not untrue:** the map made larger directly after the Cancel, as in point 3. The paragraph names only a pan or a zoom. The sentence under item 39 would cover it.

## 5. Clauses not signed

None of the eleven, and neither of the two sentences. The two changes to the source comment are in point 6.

## 6. The source comment of item 115

By script, each symbol it names stands in the file it names, and each of the six records it names by path is on main.

| # | Signed | My proof on the branch now |
|---|---|---|
| 1 | yes | `relinquishOutstanding` cancels, empties the queue and never calls `onTileSuperseded`. Test "cancels every in-flight and queued tile, but never sets stopped …" |
| 2 | yes | `markTilePartial` acts only on an existing entry. Test "marks every relinquish-cancelled tile durably partial …" |
| 3 | yes | `if (!tilesEndedShort.has(tileKey))` in `relinquishFill`. Test F12 |
| 4 | yes | `reportViewport`, called by the camera handler and by `onResize`, leads to `onViewportChanged` and so to `handleViewportChange` |
| 5 | yes | `freeSlots` and `availableQueueRoom` in `onCameraChange`; the constants are 3 and 512 |
| 6 | yes | The session's wait, `VIEWPORT_QUERY_MIN_INTERVAL_MS`, is 120 ms after the last camera change |
| 7 | yes | The last line of `applyTileViewportContext`, then `setOverBudget(!fits, …)` |
| 8 | yes | `drainQueueIfRoom`; 6a control |
| 9 | yes | `setOverBudget(false)` has one caller, the plan; `clearAll` is the other way. `clearAll` also runs when the session ends because the file changed, and nothing loads after that |
| 10 | yes | `markTileComplete` is called only at a clean, untrimmed `Completed` end; `clearAllTiles` removes the rest |
| 11 | yes | `isTileWhole` is the planning test, so the stopped tile is an ordinary candidate |
| 12 | yes | 6a and Apply, as printed; `residencyStatusText` |
| 13 | yes | `fillActivity`, `settledState` |
| 14 | yes | `hasOutstandingWork` counts tracked tiles; `syncScanLiveness`; Apply, s01 |
| 15 | yes | `submit` compares nothing; `reissueUnrestricted` calls `clearAll`, `clearAllTiles` and `resetFitForNewGeneration`; Apply, s01 |
| 16 | yes | `predicateTextToFilter`; `filter.apply` |
| 17 | yes | The signing's count; I did not count again |
| 18 | yes | The table of starts in the report of Apply again |
| 19 | yes | 6a: control 1 of 1, B1 2 of 2 with its reverse, B2 2 of 2 valid |
| 20 | yes | Main's report, B3 and B6, 2 of 2 each |
| **21** | **no, one clause** | "no log prints the mark or the flag" is wider than was checked. In a dev build the app does print the flag: `traceCandidateResidencyStatus` writes `overBudget` to the console. The signing said only that the runs' logs do not |
| 22 | yes | Case 1: `onResize`, `viewportAfterResize`, row 5 |
| 23 | yes | Case 2: with nothing waiting, `settledState` gives settled-partial under the flag, so the finished sentence is added; the next plan clears the flag |
| 24 | yes | Case 3: `markTileComplete` does not touch the flag |
| 25 | yes | Case 4: `relinquishFill` makes no `cancelViewportDebounce` call, and the Cancel handler in App.tsx makes none either; the comment at the fit in `ingestAndMaybeEstablishFrame` says the same |

**The four cases of the last third:** all four signed. Case 1 also holds with no move between, as in point 3. The words are not untrue for that.

**Words for 21** (49 bytes, sha256 641598f3da6da7ba53d8fd92ef25ff87f94ae66a6aa7c401640239a30c696950), in place of "no log prints the mark or the flag.", which stands once:

```
no log of these runs prints the mark or the flag.
```

*Checked:* the signing read both branch logs and says so. I did not open them.

**The sentences the table does not count**

- **Authorship, first sentence: not signed as it stands.** The sentence on the filter cards is the reviewer's too, word for word (the signing's point 3, taken by item 2 of ADV-2026-12-26-09). Words (82 bytes, sha256 72bef23560f5194e299bc5f52209a6cf7de5564f449c8f00ab1fd535e3d95413), in place of "with three clauses in the reviewer's words.", which stands once:

```
with three clauses, and the sentence on the filter cards, in the reviewer's words.
```

- **Authorship, the human's approval:** signed. The human's message is filed on main and is dated 2026-12-26. Its path could now be named (the architect's point 5): state/directives/2026-12-26-the-humans-message-adv-2026-12-26-10-approved-and-a-second-number-that-names-no-draft.md.
- **The signing:** signed, with <COMMIT> as 5269d9a982acefc4f533d79a2d8d5b84c9928d62. "Read them again, with this comment" is true with this report. I recommend naming its path there, so that the claim has its proof beside it.
- **v0.1.0:** signed. No record on main that I searched says that v0.1.0 was read for this fault.

Both changes are Documentation. Neither is the human's wording, so by the wording-blocks rule they need no re-gate.

## 7. The pointers

By script: each OLD passage stands once in its file at this commit, and each NEW passage only adds to it. The numbering line of the draft's part 2 is still needed, since the file now ends at item 110.

| Pointer | Signed | True where it stands |
|---|---|---|
| P1, row L3 | yes | "can" holds: 6a and Apply, the act being a drag. The row and the verdicts are untouched |
| P2, item 97 | yes | It limits the sentence on the next pan or zoom just before it |
| P3, item 7 | yes | The human's text stays to the byte; the paragraph goes below the comment |
| P4, QUICKSTART | yes | Item 115 does say how to load the view again |
| P5, item 68 | yes | It stands after the sentence that item 6 of the ruling names. "This effect of the grid" after it still says which effect is meant |

**A sentence of the human's changed by any of them:** no.

- **Point 3 for the advisor, the paragraph under item 39:** signed as true; I prefer the wider sentence of point 3 above. The human's text is not touched.
- **Point 4 for the advisor, the comment line under items 97, 68 and 7:** signed, with N as 5 for items 97 and 7 and 6 for item 68. If item 39's paragraph takes such a line, it needs the number of the ruling that settles it. Item 7 of ADV-2026-12-26-09 leaves its words open.

## 8. The runs behind rows 15 and 19

- **Row 15:** still bears its clause. After an Apply the box the fit tells the session is the box the end of the first look plans, so the added condition is met. The same act gave the complete sentence at bad0096c2 in 3 of 3, and what followed that commit in the shell's sources is comments alone.
- **Row 19:** still bears its clause. The complete sentence there came after a zoom, which clears `shownBox`, so the added condition is met. The lasting state, the zoom out and the reverse rest on the budget line and the queue, which the repair does not touch.

## Departures

- Some outputs were longer than the tool shows. I cut and reran them, and opened no saved copy.
- Most reads were plain commands. Two read-only scripts are in my folder (s1-old.mjs, s2-hash.mjs), each run with a time limit. Neither gave a FAIL.
- I also searched PLAN.yaml, ADR-028 and KNOWN-LIMITATIONS.md of main, and read ADV-2026-12-26-26. All are inside the folder named for main.

REPORT PATH: state/consults/2026-12-26-after-a-cancel-and-a-move-the-words-of-the-release-branch-read-again-after-the-fifth-twin-reviewer-report.md

No call was refused.

---

**Filed by the custodian as the reviewer gave it, unchanged.**
