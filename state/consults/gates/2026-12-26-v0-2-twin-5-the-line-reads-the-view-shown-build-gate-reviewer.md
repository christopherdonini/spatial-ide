VERDICT: PASS WITH NOTES — v0.2 twin 5 at bad0096c2, reviewer: own bounds check FAIL (3 lines: one is the class-8 overrun, two are a wrong expectation in my script; none blocks); product lines the piece's or the two places yes; line (a) only more cautious yes; R1 as named yes; mutations 10 of 10 as named; A3, V18 and V21 can fail yes; R6 as predicted yes; complete said wrongly beyond comment (b) none at rest in ordinary use (two timing cases inside the round trip, named in check 3); untrue clauses: the note 0, comment (b) 0, item 110 1; sights clear; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

`cut/v0-2-the-line-reads-the-view-shown @ bad0096c2fe36a06fbbfd59cecf48e741f650b39`, range from 03ac70f5cbaffb59cf384c5bc53a38c67ea138ba. Correctness: closed. Evidence: closed. Documentation: five findings, must-fix before the merge (listed after check 12).

## 1. Bounds
`node D:/wt-data/twin5-bgate-1224/r/r-01-bounds.mjs`: **exit 1, "BOUNDS FAIL 3"**. Run once, not edited.

| Line | Result |
|---|---|
| HEAD, merge base, no merge commit in the range | ok |
| Files | 7, all in section 7's table |
| candidateArmSession.ts | 42 (at most 48) ok |
| tileGrid.ts / App.tsx / residencyStatus.ts | 10 (14) / 9 (12) / 4 (4) ok |
| **App.viewShown.test.tsx** | **346, at most 340: FAIL.** Class 8 by section 7, no stop |
| candidateArmSession.viewShown.test.tsx / tileGrid.test.ts | 713 (745) / 19 (25) ok |
| Product / tests / in all | 65 (78) / 1078 (1110) / 1143 (1203) ok |
| Lockfile, workflow, Rust, Cargo, capabilities | none, ok |
| ADR-028 blob equal at BASE and HEAD (a5320370) | ok, untouched |
| `protocol` tree and the protocol literals equal | ok |
| Added skip, todo, fails, only, ignore; conflict markers | none, ok |
| String literals on changed product code lines | **FAIL twice, my script's fault.** It counted the import path `"../canvas/tileGrid"` on the changed import line. The only other literal is `"Completed"`, compared and not shown. So no shown string changes |
| residencyStatus.ts, changed lines that are not comments | none, ok |

No driver, log or fixture is in the diff.

## 2. Product lines
`node …/r/r-02-lines.mjs`: exit 0.
- App.tsx, tileGrid.ts and residencyStatus.ts: added and removed lines equal the piece's, in order.
- candidateArmSession.ts: removed lines equal. The differing added lines are the code line of (a) with its end comment, the doc comment of `lookRowsLetGo`, and the five comment lines of (b). Nothing else.
- Blobs at HEAD: App.tsx 0666a9c4d and tileGrid.ts 3defa08f1, as predicted. tileGrid.test.ts is bbc786de1, not 386dde51e. The difference is its two OBSERVED lines.
- The second commit changes 28 pairs of comment lines only (placeholder to OBSERVED).

## 3. Section 2.2 at HEAD, and the orders

**D1 to D19 hold as the table has them.**
- D1 `shownViewportBbox`. D2 `onResize` with `viewportAfterResize`. D3 `lastCoveringTileKeys`, `coveringIndexRanges`. D4 `pendingViewportChange`, `debounce`. D5 `issueUntiledQuery`, `markTilePartial`.
- D6: `cutOnlyOutsideView` is in main's session and not here. D7: `planTileEviction` is given every resident key. D8: `untiledStreamHandle = stream` is set only after the ticket and the attach; main's `untiledLookGeneration` is absent.
- D9: `keepCamera` occurs 0 times in the session and App.tsx. D10: no second plan. D11: `ingestTileBatch` projects with the whole `batch.totalVertices`.
- D12 `isTileComplete`. D13 `tilesEndedShort`, `failedCoveringTerminals`. D14: twin 4's block in `ingestAndMaybeEstablishFrame`. D15: order in `settledState` and `emitResidencyStatus`.
- D16: no NaN setting in the engine's stream.rs. D17: the file ends at 107. D18: ADR-028 ends with twin 4's note. D19: only `App.colour.test.tsx` exists.

**Line (a) can only make the line more cautious.** `lookRowsLetGo` is read once, as `&& !lookRowsLetGo` in the look's terminal. `lookDeliveredAll` is read once, in `shownViewIsPlanned`, where false can only make the answer false.

**The orders, by reading and by the tests:**

| Order | Result |
|---|---|
| First load stopped | Its terminal is not `wasCurrent`; the exemption stays false (V19, M14) |
| Failed, or with an area | False by the terminal's condition (V16, V7) |
| Row limit | False, and the entry is marked partial (V1). The engine drops no row in silence: a null geometry is an error in `binary_value`, so the stream does not end `Completed`; a null geometry in `decodeBatch` still counts as a row |
| Refused Apply | The recovery reissue clears both variables; with an area it gives no exemption |
| Row lost, entry let go | `isTileCompleteInCandidateSet` is read at each call (V8); between batches V20a, V20b |
| Batch cut | V21, by line (a) |
| Fit; larger or smaller during a load, a wait, a move | V13, V6, V15, V5; a report clears `shownBox` (V17) |
| Refill for Colour by | As an automatic fit (A3) |
| Cancel | `hasPlanned` false, nothing sent (V12) |
| Second Apply | `reissueUnrestricted` clears both variables |

**A change of size never sends a request.** `viewShown` reaches only `shownViewIsPlanned` and `emitResidencyStatus`. The app shows 0 requests at every such step.

**Is comment (b)'s case the only one?** It is the only one I found that can stand at rest for long. Two more need the same short moment, so by AUTONOMY section 31 they are named and do not block:
1. *Item 68's moment with no Cancel.* The earlier look's end plans, all its tiles end before the new stream is set up, and the map is enlarged then. The complete sentence can stand until the new look's first batch or end. S1's own "Not covered" comment has this window.
2. *Two reissues whose tickets come back out of order.* An example is an Apply while a Colour-by refill or the open's own look is still being minted. The older look then sets `untiledStreamHandle` last, and its clean end can give the exemption under the newer filter. Main's generation mark prevents it. I built neither case.

**The order twin 4 left open (ADV-2026-12-26-05 item 10).** The status that can be sent between `fitToExtent`'s `onViewShown` inside `pushTileBatch` and the block in `ingestAndMaybeEstablishFrame` **cannot say that all features are shown, and cannot say anything untrue, in any order I can build.**
- The batch is either the current look's (the sink's `onBatch` guard needs `untiledStreamHandle === stream`, so `untiledStreamRunning` is true) or a tracked tile's (so `trackedTileCount` is above 0).
- In both cases `settledState` answers not settled. `emitResidencyStatus` can then send only `candidate-fill-progress`, which withdraws a standing sentence, or the over-budget sentence that already stood.
- After a Cancel, or before any plan, `hasPlanned` is false and `viewShown` sends nothing.

## 4. The tests
Against main's text at b0fc9cfe7 (`r-02`):
- **App test file:** header, the two `App.colour.test.tsx` comments (4.1, 4.2), A3's name, move and set-up assertions (4.2), 4 OBSERVED lines.
- **Session test file:** header and mock comment with V21 (4.1), V18's cap 8 (4.2), V21 (4.2), 22 OBSERVED lines.
- **tileGrid.test.ts:** 2 OBSERVED lines. Nothing else differs.
- `node …/r/r-07-observed.mjs`: 28 of 28 OBSERVED lines are the first line of the worker's own failure for that test and mutation. All name 7a440509f, and the run logs print that HEAD.

**Can they fail?**
- **A3: yes,** at line 314, its last sentence (M1). Without a second fit, its set-up line "the view shown is the fitted one again" would fail.
- **V18: yes,** at line 621, a set-up line (M19b). No mutation of the form reddens its last sentence, as the form discloses. It checks the order and does not guard the repair.
- **V21: yes,** at line 711, its last sentence (M22, M21), and at line 695, a set-up line (M19b).

Each sets up what it says. In V21 a direct `clearTile` stands for the tile's batch that evicts the entry, as the form states.

## 5. My runs

**R1** (hold m-01). Product files equal to the base, vitest rc=1 (expected). 65 tests: 19 red, 46 green. Red: A1 to A4, V1, V3, V4, V6, V7, V8, V13, V15, V16, V19, V20a, V20b, V21 and the two `coverContains` tests (U1, U2). None fails at a set-up line.
- My reader printed "NOT AS NAMED", because U1's and U2's titles carry no letter. By title the set is exactly the form's.
- V1 and V15 fail at the first of their status assertions, not at the very last line of the test.
- Restored: diff rc=0, porcelain 0.

**R2** (m-02): rc=0; 6 files, 97 passed.

**Mutations** (m-03, `r-13-mutations.sh`, rc=0). Each anchor stood exactly once. After each: diff rc=0, porcelain 0.

| Mutation | Changed line | Red |
|---|---|---|
| M1 | `if (!shownViewIsPlanned()) return false;` removed | A1–A4, V1, V3, V4, V6, V7, V8, V13, V15, V16, V19, V20a, V20b, V21 |
| M2 | `if (hasPlanned && shownViewIsPlanned() !== before) emitResidencyStatus();` removed | A1–A4, V1, V3, V4, V7, V8, V15, V16, V19, V20a, V20b, V21 |
| M5 | `tellSession(bbox);` in `onViewportWithinLastQuery` removed | A4 |
| M7 | `bbox === null &&` taken out of the `lookDeliveredAll` line | V7 |
| M12 | `shownBox = null;` added after `plannedBox = bbox;` | V6 |
| M14 | `lookDeliveredAll = false;` in the reissue removed | V19 |
| M19b | `if (tileKey !== INITIAL_TILE_KEY)` put before `manager.setOverBudget(true, …` | V18, V21, both at the set-up line |
| M20 | the check before the batch removed | V20a |
| M21 | the check after the batch removed | V20b, V21 |
| M22 | `outcome.overBudget \|\|` removed from it | V21 |

`node …/r/r-06-worker-mutations.mjs`: 10 of 10 as named, none beyond the table, no predicted red stayed green.

## 6. The suites
Hold m-04:
- `npx vitest run` rc=0: 129 files, 1641 tests, all passed.
- `npx tsc --noEmit` rc=0.
- No time-out. The slowest test under notices/ took 27 s.

From the worker's logs:
- The other 12 mutations: 22 of 22 as named by my own reading of its JSON files. M9 reddens V5 at a set-up line.
- `npm run verify` exit=0.
- R5: `verify:cites` PASS, `verify:quotes` PASS, `verify:test-claims` PASS, `verify:mutation` PASS (28 new tests). The last checks names and is not an observation.

## 7. The runs in the app
R6 is there. I checked the tester's table against the `LWIN|table` and "requests since the step before" lines the drivers printed for the ground. For the head I checked its request lines for tries 1 and 2.
- **Ground, 1 try of each driver.** At 1500 by 950 the complete sentence stands with 38374 of 72593 drawn and 0 requests, at steps 2 and 4. The fault is seen.
- **Head, 3 of 3 tries of both drivers.** Every step reads as the form's table:
  - steps 2 and 4: the not-loaded sentence, 0 requests;
  - step 3: complete;
  - step 5: 115 requests, 72593 of 72593;
  - the filter step: complete, 5000 of 5000, 0 requests.
- **The page was the checkout's.** The served session file holds `shownViewIsPlanned` 0 times on the ground and 4 times at the head.
- The tester's control on the table reader reports failures where the ground's rows are read as the head's, so the reader can fail.
- **R7:** selection 18 PASS, 0 FAIL; open-fills-fit-view 4/4; layout rc=0; export-view 4 PASS; regression rc=0.
- Not made in the app: the display scale, a saved view, the Colour-by refill, a closed region.

## 8. The clause tables

**ADR-028's note** (2339 bytes, sha256 54c4d338…; heading tail 147 bytes, 6ce321c4…; both recomputed from main and equal to the form's).

| Clause (paraphrase) | Verdict | Shown by |
|---|---|---|
| Trigger: reopen condition (2) met in two runs of the app | True | The two named reports are on main and not on the branch |
| At rest, within budget, every cell shown must be in the last plan's cover | True | `isFillComplete`, `shownViewIsPlanned`; M1; R6 |
| Not needed where the look asked for no area, ended clean below its limit, rows whole | True with line (a) | V2, V9, V21; exception: (b)'s moment |
| Else the not-loaded, or the failed-load sentence | True | V1, V10 |
| Complete comes back when the view is in the cover and every tile whole | True | V1, V15; R6 step 3 |
| No request added; latch, protection, cover, fit, order unchanged | True | None is in the diff; R6 |
| Left: ground not asked for; past the data's edge; over tiles still held | True | `coverContains` reads cells alone |
| During a move and its wait the sentence stays, unless a change of size crosses the cover | True | `shownBox = null` in `onViewportChanged`; the comparison in `viewShown` |
| Class 1; no wire change; no performance claim; consequence 5 | True | Diff |
| Reopen condition | True as a rule | Next line |

**Untrue: 0.** On the form's question 2: comment (b)'s case would meet the reopen condition, since its new look was stopped. That is a known, declared way to it, not a reason to change the note. No word of the note needs changing for this branch.

**Comment (b).**

| Clause | Verdict | Shown by |
|---|---|---|
| Read as the current one | True | `wasCurrent`; `untiledStreamHandle` changes only later |
| Can set this | True | `untiledRowsSeen` was cleared by the reissue |
| The new look's own end writes it again | True | the same line |
| A Cancel, or never starting, does not | True | `cancelUntiledStream` clears the handle first; a failed attach has no terminal. A refused Apply is followed by a recovery reissue, which clears it |
| A fitted view then planned; a larger map keeps the sentence | True | twin 4's block; the V19 order |
| Inside one request round trip | True as the S1 comment uses it, loosely put | The window is the ticket and then the attach, two calls |

**Untrue: 0.** Words that fit exactly, if the line is touched: "It needs that end before the new look's stream is set up (its ticket and its attach): declared, not repaired." Not the human's wording.

**Item 110** (proposed text, not on the branch yet; the advisor's words, not the human's).

| Clause | Verdict | Shown by |
|---|---|---|
| Title | True | R6 for the sentence; V8's kind of order for "drawn" |
| Item 39's cases and a few others ask for nothing | True | On this branch the others are the map made smaller and larger again inside an area never planned (A4), and a Colour-by refill whose first load fails before a row came |
| Over ground outside the area asked for last, the sentence can show | True | V1, R6 |
| The app does not check for features there; it shows past the edge of the data | True | `coverContains` |
| It can show where the ground is loaded, after a filter or a new Colour by and an early move | True | The fit replaces a wider planned view; its tiles stay held |
| It does not show where the first load asked for the whole file, came to its end below 10,000, all held | True only with the budget clause the form orders | Line (a), D11, V21 |
| **A small pan or zoom loads what is missing, and the line then speaks of the whole view** | **Untrue past the render budget** | The larger view can pass the budget; the line then says parts of the view are not drawn |
| Back to the first size, the earlier sentence comes back | True | V1, R6 step 3 |
| Found line | True | Main's two reports. "Its larger map still asks for nothing" is too wide on its own: after a pan it does ask (item 39) |

**Exact words, for the advisor:**
1. For the pan clause: "A small pan or zoom loads what is missing, as far as the render budget lets it, and the line then speaks of the whole view." *Checked:* a reported move plans the shown box (`handleViewportChange`). Within budget the line can then read complete. Past it, the over-budget sentence speaks of this view.
2. For the budget clause, after the sentence on fewer than 10,000 features: "Near the render budget the app counts again features the map already holds (item 98), so it can take such a load as cut short, and the sentence can then show although the map holds every feature that passes." *Checked:* `ingestTileBatch` counts the whole batch; `outcome.overBudget` sets `lookRowsLetGo`; that takes the exemption; a later plan can clear the latch, as in V21.
3. For the found line's end: "v0.2.0 does not say so there; in the cases above a larger map still asks for nothing until the next pan or zoom." *Checked:* `lastQueriedRef` is null there and `viewportAfterResize` answers none.
4. For the source comment, beside the four changes the form orders: "The cases behind the words on a few others, read and not run on this branch: the map made smaller and then larger again inside an area reported but never planned, and a Colour-by refill whose first load fails before any row came." **Main's sentence on a Recover must not be copied:** this branch has no Recover (item 70).

**Other user texts.** None is made untrue by this twin.
- Items 7, 39, 56, 61, 64, 68, 97, 98, 101, 107 and QUICKSTART's paragraph on the status bar still hold.
- Walkthrough rows K3, L1, L5, L6, M7, M15 and M16 quote one of the sentences. Each judges the line after an open, a zoom or a pan, none after a change of size.
- Part V's V1 to V5 come after a zoom. V6 (reopen, then Ctrl+B) and U6 (splitters) ask only what the uncovered strip shows.

## 9. What still differs from main
By text (`r-03`, `r-04`, `r-08`): the branch has 91 items, the last 107; main has 96, the last 114. Numbers 76 and 77 name different things on the two sides, and branch 77 is main 90. The form's list is right as far as it goes. **It lacks these, which a user would meet:**
- **A Cancel just after a move or a fit does not hold:** filling starts again by itself. Main's `relinquishFill` calls `cancelViewportDebounce`; the branch's does not. No item on the branch names it; its ADR-028 note does.
- **The cause of a failed load is not told** in an attention strip or in Problems, which the branch lacks; and a failed first look can still give the failed-load sentence over a view whose tiles are whole (main's notes of 2026-12-24 and 2026-12-25).
- **Branch items with no counterpart in main's file:** 91, 94 (`[P6 placeholder]` marks), 96, 99 (a second save shows nothing), 100 (a reload keeps the project held), 101 (no `covering.bbox`), 103 (bare NaN in `geo`). I read main's file, not main's code, for these.

Items 92, 93 and 102 are carried in main's 12, 114 and 107.

## 10. The amendment and the sights
Amendment 1, row by row: 1 right (base, first parent as named). 2 right (three blobs). 3 right (the twelve facts, by symbol). 4 right (nine rows). 5: the drivers' names stand; I did not recompute the hashes, the tester did. 6 answered in check 3.

**Section 8:** 1 to 18 clear.
- 7: no request, plan or camera write.
- 8: the exemption is decided in `shownViewIsPlanned` alone, before the loop.
- 9: caller present; A1 to A4 use the real App, canvas and session.
- 12: see check 4.
- 15: neither the item nor the note is in the diff.

**Seam** (canvas to App to session): the product caller of `viewShown` is App.tsx's `tellSession`, in both handlers, proven by A1 to A4 and R6. `coverContains` has its product caller in the session.

## 11. The human's three rules (named in paraphrase)
1. An operation says which records it uses, beside its button: **kept;** no operation, count or button changes.
2. Scrolling never changes a control that is not open: **kept;** no control is touched.
3. Opening a tool never moves the map: **kept;** the twin only reads the camera's box and never writes it.

## 12. Posture
Posture (a), docs/09: changes nothing. A box already in the page is passed to code already in the page.
Posture (b), the data plane's admission of a consumer (ADR-019, ADR-020): changes nothing. No stream, ticket or attach is added or altered.
Posture (c), the page's calls, its commands and `capabilities/`: changes nothing. No command, no capability file, no new call.

## Findings
**Correctness:** none. **Evidence:** none. **Architecture:** none.

**Documentation** (none blocks; each to be settled before the merge):
- **D-1.** `App.viewShown.test.tsx` is 346 lines against 340. Record it as class 8 in the closing amendment, with section 7 unedited. ADV-2026-12-24-48 foresaw it.
- **D-2.** The draft pull request's body lists "After a Cancel and then a move …" under what still differs from main. Main has it too: its ADR-028 note of 2026-12-26 says it stood before that change, which does not repair it. Move it out of that list. Its sentence on what is still to come also needs an update.
- **D-3.** The body's and the form's list of remaining differences lacks check 9's first two points and items 94, 99, 100, 101 and 103.
- **D-4.** The doc comment of `lookDeliveredAll` says it is never true in a generation where `lookRowsLetGo` is. On this branch item 68's moment breaks that: the earlier look's end sets it, and a new look's batch can then set the other. Words: "outside item 68's moment, never true in a generation where `lookRowsLetGo` is". It would be a third place that differs from the piece, so the advisor decides. Leaving main's line and recording the gap is also sound.
- **D-5.** Item 110 as proposed has one clause that is not true past the render budget; the words are above.

## For the advisor, in one place
1. Take the note as it stands? My answer: yes, 0 untrue clauses. Case (b) is a declared way to its reopen condition.
2. Item 110: the four texts of check 8, and no Recover in its comment.
3. D-4: change the comment, or record it.
4. The two timing cases of check 3: whether comment (b), or the item's comment, names them.
5. The three lacks of check 9, for the release notes' reading.

## Files, scripts, floors
**Read:**
- MAIN: both forms, rulings -21 and -48, both form gates, the fences of ADV-2026-12-24-01, KNOWN-LIMITATIONS.md, ADR-028, the session, and one tester report in part.
- The checkout: candidateArmSession.ts, tileGrid.ts, tileIngest.ts, tileResidentSet.ts, viewportBbox.ts, extent.ts, offsetFrame.ts, debounce.ts, tileViewportStreamManager.ts, WorkingCanvas.tsx, App.tsx, residencyStatus.ts, decodeBatch.ts (some in part); engine stream.rs in part; the test files; the walkthrough, QUICKSTART and limitations.
- Leads: worker, tester and PR texts and their logs.

**Scripts** in D:/wt-data/twin5-bgate-1224/r, kept there for length (bytes, sha256):
- r-01-bounds.mjs 3860 f666d4694c9adf5caf8dfa601b89fa3ff96314991e8a01fd0d327817514f5cec
- r-02-lines.mjs 3232 0dd3531cd2f9aa3dcb48ec1536f98f42f4a439f9e16b0785134f540bcf093070
- r-03-limitations.mjs 1343 035e6e6d1793bf601b7d3f483f80ff22dc474e52fcbbc9436273924817cf095d
- r-04-items.mjs 618 e2061b3d78d33e0d84a5ba98c2e6e96225b46c2308df1d7b56f375182264e76a
- r-05-results.mjs 1383 08c8d8567c219acbe7f54805af571b4d4d2191e467308f8b2338f25b40655290
- r-06-worker-mutations.mjs 1812 70d1695d561b1681b9b8a3fc9ad19437938c92703762e686b9947f1007cd8ba9
- r-07-observed.mjs 1593 75906799c476023fa0f02e65874dca3a39379f9887a9055b34a8d568d54c0abb
- r-08-find.mjs 1376 853cc08662d33664d254a15247fcaa88b6b1674c531fa0e58afe8f8242a168c0
- r-10-r1.sh 1310 241a75279023d3473cc5fd1b6f608f893cf87d62d6189f64aacc847cd8053e2f
- r-13-mutations.sh 2698 360f4840a3f3bbe27d5ed5b28670738c617f9a09a6e3ae84a9d52512e1215f85
- r-14-suites.sh 415 f2c0e0e20b1c7f00f07211edff4a29ad7a0de3d513c05c3985b2d82fb725ab14

**Departures from the brief:**
- Two commands outside a hold line began with `cd` into the checkout.
- A few short read-only checks were inline node or shell, not in a script file.
- Two outputs were longer than the tool shows; I read what I needed again in smaller parts and opened no saved copy.
- One `tail` over several files failed for its syntax and was replaced by a loop.

**Floor:** start "/c above floor", "/d above floor", rc=0; the same in all four holds; end the same, rc=0. **Final tree:** HEAD bad0096c2fe36a06fbbfd59cecf48e741f650b39, porcelain empty, `diff --exit-code HEAD` rc=0. Nothing of mine still runs.

REPORT PATH: state/consults/gates/2026-12-26-v0-2-twin-5-the-line-reads-the-view-shown-build-gate-reviewer.md

No call was refused.

---

**Filed by the custodian as the reviewer gave it, unchanged.**
