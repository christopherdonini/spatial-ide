VERDICT: PASS WITH NOTES — v0.2 twin 6 at bd8c9d906, reviewer: own bounds check OK; product lines the piece's yes; product statements 1; R1 as named yes; mutations 4 of 4 as named; complete said with rows missing none; R6 as predicted yes, gaps in the pictures none; untrue clauses: the note 2, comments 0; words that still tell the fault after section 2.5 0; sights clear; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing — reviewed `cut/v0-2-after-a-cancel-a-move-fills-the-view @ bd8c9d90675ed2b9d2ba2a57d197becc8fddaf21`

Range: BASE 6e7ac25eef387e93a68d60b56e4b2f43a6f565ec...HEAD. My scripts and logs are in `D:/wt-data/twin6-bgate-1226/r`. ADR-028's note and the document words are not on the branch. I judged them as proposals from the form's section 2.5.

The two untrue clauses are in that proposed note, not in the diff. They need the advisor's ruling before the words commit.

## 1. The form's bounds
`node r-07-bounds.mjs`: exit 0, last line `ALL PASS`. Script 6899 bytes, sha256 3226f5ac8c69f8cc1c9f174786e387a32266bf48595a0b406b48a6eb215a3929; run once.

| File | Added + removed | At most |
|---|---|---|
| `candidateArmSession.ts` | 11+20 = 31 | 36 |
| `tileResidentSet.ts` | 1+1 = 2 | 3 |
| `WorkingCanvas.tsx` | 1+1 = 2 | 3 |
| `tileViewportStreamManager.ts` | 1+1 = 2 | 3 |
| `candidateArmSession.failedTile.test.tsx` | 128+3 = 131 | 160 |
| `candidateArmSession.test.ts` | 24+11 = 35 | 45 |
| Product / tests / all | 37 / 166 / 203 | 45 / 205 / 294 |

- No file is outside the table, and there is no merge commit in the range.
- No ignore, skip, todo, fails or only was added.
- No lockfile, workflow, Rust, Cargo, `capabilities/`, driver, log or fixture file is in the range. There is no conflict marker, and `git diff --check` is clean.
- Protocol literals are equal at BASE and HEAD.
- The string literals of the four product files, read by the TypeScript parser, are equal at BASE and HEAD: 119, 5, 110 and 80. No other product file changed.
- ADR-028, `KNOWN-LIMITATIONS.md`, `QUICKSTART.md`, `MANUAL-WALKTHROUGH.md` and `README.md` are untouched.

## 2. The product lines
`node r-08-compare.mjs`: exit 0. 1385 bytes, sha256 7cf19fc4a913bcccc055f4d5362e29db2a850b95b79f355b1b9e7a9a9efd48e0.

- The changed lines of all four product files are the same as pull request 496's, in the same order: 31, 2, 2 and 2 lines.
- With comments removed, three of the files are identical at BASE and HEAD. The session differs by one statement in `relinquishFill`: the conditional `markTilePartial` became `tilesEndedShort.add(tileKey);`.
- Not there, checked by script: `cancelViewportDebounce()` in `relinquishFill`, `toldLoadFailures`, the second plan, and the count of new rows only.
- Row 3's surroundings: main's neighbour line was not taken, as the form says.

## 3. Rows, orders, and the hunt for the complete sentence
**Section 2.2, rows 1 to 17:** each holds at HEAD.
- 1 to 4: `relinquishFill`; the manager's `onTerminal`; `reissueUnrestricted`; `isTileWhole`, read by `isFillComplete` and by the planning accessor.
- 5: `isTilePartial` counts a lost row, `isTileCutShort` does not.
- 6: F12's comment lines.
- 7 and 12: the debounce is not cancelled by a press.
- 8: `viewShown` sends only when `hasPlanned`.
- 9: any `outcome.overBudget` sets the latch, and `tileIngest.ts` counts `batch.totalVertices` whole.
- 10 and 11: `anyPartialInView` is untouched. The callers of the mark are the budget stop and the first look at its row limit.
- 13: `setOverBudget(false)` only drains.
- 14 to 17: as the form says.

**Section 2.3, walked in code:**
- **9:** the cap can be met by held rows. As the form says.
- **10:** a failed new stream is recorded, so the failure sentence shows. True.
- **12:** `reissueUnrestricted` clears record, marks, queue and latch. True.
- **20:** after a move `lastQueriedRef` is set, so a larger map is planned. The form's correction of main's form is right.
- **22:** the waiting plan runs and fills whole.
- **23:** `onCameraChange` answers `no-frame`, and the look's end plans nothing while `relinquishClearPending`. The stopped sentence stands.
- **24:** the budget marks the tile. The line can be untrue, as item 98 says.

**The complete sentence over a stopped tile that no later stream finished: none found.**
- **Press, stopped tile with rows:** it is in the record, so `isTileWhole` is false. **Without rows:** it is not resident, so also false.
- **Press inside the wait:** `hasPlanned` is false until the plan runs. That plan names the tile as missing.
- **Press before the first look ends:** no settled state without a plan.
- **New stream fails, or is stopped again:** the record keeps the tile. **Trimmed:** the partial mark holds it.
- **A late `Completed` from the cancelled stream:** suppressed as self-cancelled. It never reaches `onTerminal`, so it cannot clear the record.
- **Move away and back, size larger or smaller, fit:** the record outlives plans (K3, KC). A press leaves `hasPlanned` false, so a size change sends nothing.
- **Apply, Clear, card change, Colour by:** all go through the reissue, which lets every tile go.

Two edges are older than the twin and are not widened by it:
- A standing complete sentence stays up during the 120 ms wait after any move.
- The declared case of an older look ending inside a new look's own request (item 68's comment).

## 4. The tests against pull request 496's
| Difference | Ordered by section 4.1 |
|---|---|
| K4: `cap.value = 20;` as its first statement | yes |
| File header: the clause now names F7 and K4 | yes |
| K5: one new `expect` on two queries for T after the first move | yes |
| F12: M12's observed line made at 6442eab6a | yes |
| OBSERVED lines name 6442eab6a; K5's KB message is the new line's | yes, no line copied |

- `candidateArmSession.test.ts` differs only in the commit its OBSERVED lines name.
- K5's new line has no "setup:" prefix and states C1, so it is a claim line.
- K4's cap is needed. The cut batch comes to exactly 24, which does not exceed 24 but does exceed 20.
- The set-ups assert what they claim: three in flight and three queued (K1, K5), T still resident (K3), the cap cut T's batch (K4).
- Each of K1 to K5 and the renamed test can fail. Check 5 gives the lines.

## 5. My runs
Each ran in its own shared hold, with both floors above, and the tree was restored with `git diff HEAD` rc 0.

**R1, the four product files at BASE's bytes:** vitest rc 1, 5 failed and 108 passed of 113. K4 and F12 stayed green. As section 4.1 names.

| Red | Test-file line | At |
|---|---|---|
| K1 | 564, called at 585 | no over-budget status over the run |
| K2 | 597 | the complete sentence |
| K3 | 616 | no over-budget status on the way back |
| K5 | 564, called at 656 | no over-budget status over the run |
| renamed test | 1011 of `candidateArmSession.test.ts` | the mark was put, 3 times |

**R2, HEAD, six files:** rc 0, 158 of 158.

**Mutations, both changed test files whole:** each reddens the table's tests at claim lines, and no other.

| | Changed line | Red, with line |
|---|---|---|
| KA | `tilesEndedShort.add(tileKey);` becomes `canvas?.markTilePartial(tileKey);` | F12 514; K1 564; K2 597; K3 616; K5 564; renamed 1011 |
| KB | that statement deleted | K1 566; K2 595; K3 615; K5 650 (the new line); renamed 1018. F12 green |
| KC | `tilesEndedShort.clear();` added after `failedCoveringTerminals.clear();` in `handleViewportChange` | F8 451; F9 464; K3 615 |
| KD | `canvas?.markTileComplete(tileKey);` added after the statement | K4 639 |

## 6. The suites
- `npx vitest run`: rc 0, 129 files, 1646 tests, none failed or skipped. `npx tsc --noEmit`: rc 0. No notices test passed its limit.
- Read, not run, from the worker's logs at bd8c9d906: `npm run verify` exit 0, and verify:cites, verify:quotes, verify:test-claims and verify:mutation all PASS. verify:mutation names all six new or renamed tests.

## 7. The app
**Driver:** the hash of the copy recomputes to 0d1eb843d8125fc88475f7ffbe718ed311a267d2dfe7d413bf4b9d393552209e. The base's hash, ddd347a4…, I took from the form and the report.
- Its changes are the two paths, the act in place of the first drag for c and d, the names line after that act, the end rule, and the end picture. All are within the form's four places.

**Page served:** 253022 bytes, the same content for R6b, c and d, with the record statement twice. The ground's page is different and has the old statement. Each head run printed HEAD bd8c9d906 and an empty porcelain.

**Window:** the canvas is 668 by 506 in every end picture.

| Start | By the form | Named tile | At rest |
|---|---|---|---|
| R6a s01 | void | none | filled, complete sentence |
| R6a s02 | valid | none; the state itself | 122 queued, 0 in flight, budget line with no trimmed batch, button there |
| R6b s01, s02 | valid | 4:5; 4:4 | 25600 features, 110 of 160 regions |
| R6c s01, s02 | valid | 4:4 and 4:5; 4:5 | 25600 features, 36 of 160 |
| R6d s02, s04 | valid | 4:6; 4:4 | 17897 features, 50 of 160 |
| R6d s01, s03 | void | none | the same as the valid ones |

At every head start: nothing queued or in flight, no `overBudget` line after the press, no budget sentence after the press, the complete sentence at rest, and the button gone.

**Pictures:** I looked at all six end pictures of the valid head starts. No gap: each shows one evenly filled block. A pixel count (`r-09-gaps.mjs`, exit 0) agrees. The largest white square inside the drawn block is 2 px in all eight head starts, and 6 px on the valid ground start, whose picture shows the fault plainly.

**R7:** `e2e:regression`, `e2e:open-fills-fit-view` (4/4 PASS) and `e2e:filter-panel` each ended with suite rc 0.

## 8. Clause tables
**ADR-028's note, as section 2.5 proposes it**

| Clause | Result |
|---|---|
| Trigger | true: R6a s02, R1. That it met the reopen condition is a ruling; the condition stands on the branch |
| Kept in the record; no longer marked | true: `relinquishFill`, KA |
| Asked for again as any incomplete tile | true: `isTileWhole`, K1 |
| Not complete before a clean end or a new first look | true: K3, KC |
| A Cancel alone no longer sets the latch | true: K1, K2 |
| Amendment 2 (a); which views are planned is not changed | true |
| What the latch now counts | true: `isTileCutShort` |
| First look's rows marked but not counted | true of the count at a plan. A trimmed batch of the look sets the latch by itself |
| What does not change | true: K4, check 1 |
| "without headroom nothing new is asked for, with headroom at most three tiles are, and the rest waits" (byte-copied) | **untrue as a general rule**, D2 |
| "until a new stream of it ends clean with no batch cut" (byte-copied) | incomplete, D2 |
| Held rows counted again; the new stream can be cut | true |
| A press inside the wait does not stop the plan | true |
| "that plan now asks for every tile its view lacks, as any plan does" (byte-copied) | **untrue, too wide**, D1 |
| A move while no tile frame exists | true |
| Consequences, Reopen | true |

**Comments of the four product files:** all true.
- Interface doc of `relinquishFill`: record, asked again, no mark.
- `tilesEndedShort`'s doc: both writers named.
- The accessor's and the reissue's line comments.
- The block above the statement; K4 proves its last sentence.
- `isTileCutShort`'s doc: three sources, and why the first look's is not counted.
- `applyTileViewportContext`'s and `TileResidencyAccessor`'s docs.
- A search for `markTilePartial`, "durably partial" and Cancel beside partial, over the shell's source, its e2e folder, the ADRs and `KNOWN-LIMITATIONS.md`, finds no sentence outside item 115 that says a Cancel marks a tile.

**Section 2.5's words that come out** (`r-06-docs.mjs`, exit 0)
- Item 115 and all six pointers each stand exactly once and come out by exact text.
- Afterwards no "item 115" is left in the four documents. The other `115` strings in `KNOWN-LIMITATIONS.md` are line-number cites.
- I read every remaining visible sentence on Cancel, the budget or an unfilled view. None tells the fault. Row L3's own expectation is true again.
- Item 97's last clause is still untrue while a budget-cut area is in view. That is not this fault; it belongs to item 117.
- Item 116 has its own line at column 0, does not depend on the twin, and is still true. Item 64's comment on a Cancel inside the wait is still true.

## 9. What still differs from main, and the pull request's body
**Section 0's five points are right but not the whole list.** The touched files also lack these pieces of main:
- the generation of the first look (the mint window);
- the ruling that a failed first look is not counted as a failed part;
- the camera kept on a Colour-by refill;
- `onTileRequestIssued`, the ceiling kinds, the issue-number bookkeeping of the manager, and an instrumented-build metrics hook.

None of them touches the record, the mark, the latch or the drain rule. See D4.

**Body:** the paragraph on a press inside the wait and the two near-budget points are true. Two sentences are too wide, one is unclear, and one point section 9 item 8 asks for is missing. See D3.

## 10. Sights
- **This form's 1 to 6, 10 and 11:** clear.
- **7 and 8:** nothing on the branch yet. The proposal names no missing note, and its pointers all come out.
- **9:** clear; the paragraph is there.
- **Last twin's form, 2 to 5, 11 to 13, 15 to 17:** clear. For 15, no such word is on the branch.
- **18 with this piece's words:** clear. No claim that every fault is gone, and none of speed.

## 11. The human's three rules
- "Opening a tool never moves the map.": kept. No line writes the camera.
- "Scrolling never changes a control that is not open.": kept. No control is touched.
- "An operation says which records it will use, and how many when that is known, beside its button.": kept. A press uses no records, and the stopped sentence still gives the count kept.

## 12. Posture
(a) docs/09: changes nothing. No file, address, permission, secret or log content is newly read, sent or written.
(b) The data plane's admission of a consumer (ADR-019, ADR-020): changes nothing. Tickets, tokens and the connection limit are as before. A view after a Cancel uses more of the same requests, still at most three streams at once.
(c) The page's calls, commands and `capabilities/`: changes nothing. No call is added; the only one a press makes is the existing `cancel`.

## Findings
**Correctness:** none. **Evidence:** none. **Architecture:** none.

**Documentation.** None blocks. D1 and D2 must be in before the words commit, D3 before the merge. None is the human's wording.

**D1. The note, a press inside the wait.** `onCameraChange` is bounded by the cover, the queue and the latch. The form's own table already orders this change; its proposed text still has the old words.
- OLD: `that plan now asks for every tile its view lacks, as any plan does`
- NEW: `that plan now asks for its tiles as any other plan does`

**D2. The note, "What is left".** `onCameraChange` reads the latch before the same plan sets it (`handleViewportChange` calls `setOverBudget` afterwards). So the first plan that meets the cut tile can start tiles without headroom. The mark also goes when the map lets the tile go.
- OLD: `until a new stream of it ends clean with no batch cut: without headroom nothing new is asked for, with headroom at most three tiles are, and the rest waits.`
- NEW: `until a new stream of it ends clean with no batch cut, or the map lets the tile go: a plan made while the latch already stands asks for nothing new without headroom, and starts at most three tiles with it; the plan that first sets the latch reads it before setting it, so that plan can start up to three either way; the rest waits.`
- Clause check: the headroom test in `onCameraChange`; `MAX_IN_FLIGHT_TILE_STREAMS` is 3; `drainQueueIfRoom` returns while the latch stands; eviction or a clear drops the mark.
- Main's ruled note has the same words, so the advisor may want both corrected.

**D3. The pull request's body.**
- "What a user sees now" states the old fault as if every such move showed it. R6a s01 filled on the ground. OLD: `Before, at most three of the missing areas came, the rest never did,` NEW: `Before, if an area stopped that way had already drawn some of its features and was still in view, at most three of the missing areas came, the rest waited,`
- The first sentence bullet. OLD: `no longer comes after a Cancel and a move over a view within the budget.` NEW: `no longer comes from a Cancel alone after a move; near the budget it still can (above).`
- The "Filling stopped" bullet. OLD: `no longer stays after a press with nothing running, since no button stands there.` NEW: `can no longer come from a press made when nothing runs or waits, since the button is gone there; over a view the budget cut, the button can still stand.`
- Missing, by section 9 item 8: that the app was run on Windows alone, and which orders were read and not run. The body also still calls the app runs and gates "to come".

**D4. The form's section 0** lists five things not on the branch. The closing amendment could say in one line that the list is of what bears on this fault. A suggestion only.

**D5. R6c and R6d** made two valid starts each where the form orders one. Both are within the limit of eight and all agree. To be recorded.

## To the advisor
1. D1 and D2, for the fence of the note. For D2, also whether main's note is corrected.
2. D3's words for the body.
3. No start had an `overBudget` line after the press, and no notices test timed out, so nothing goes to you on those two rules.

## Files read
- **The branch:** the whole diff; the session, manager, tile set, canvas, ingest and status files at HEAD, in the parts the checks name; both changed test files in part, with the new tests and the rig whole.
- **Main:** this form, main's form of the piece, the last twin's section 8, the rulings the form cites, both form gates, and the four product files for the comparison.
- **The release branch:** the four documents and ADR-028's notes.
- **Leads:** the diffs, both reports, the body, the worker's logs, and the tester's logs, driver and pictures.

## Floor and tree
Start: both volumes above floor, rc 0. In each of the four holds: both above. End: both above, rc 0. Final HEAD bd8c9d90675ed2b9d2ba2a57d197becc8fddaf21, porcelain empty, `git diff HEAD` rc 0. No log is over 20 MB. Nothing of mine is running.

REPORT PATH: state/consults/gates/2026-12-26-v0-2-twin-6-after-a-cancel-a-move-fills-the-view-build-gate-reviewer.md

No call was refused.

---

**Filed by the custodian as the reviewer gave it, unchanged. After it the custodian looked at the checkout: the head is the gated one and the status is empty.**
