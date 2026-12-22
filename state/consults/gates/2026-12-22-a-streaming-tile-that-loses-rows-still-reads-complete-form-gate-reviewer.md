VERDICT: FAIL — the form for leads B and C before its commit, reviewer: bytes equal; differing lines 3, the three places; ruling items entered 8 of 10; facts hold 8 of 9; ways left to a false complete 0; tests decidable 10 of 10; red set holds; orders 34; mutations caught 6 of 6, rows short 4; ceilings fit; names exist or new; the sentence for a let-go row true while the row is gone, not true once another tile has brought it back; three rules said; corrections proposed 15 pairs in 9 groups; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: main @ fe42488c98f6ee9a0a6384fd64d20121fe93189b (checkout D:/wt/read-main-fe42488c). The form is not committed: D:/wt-data/bc-fgate-1222/r/form-bc.md, sha256 a8fb0addf6b7e2275b993f7b70af9efe3b686f9010190a2e3508b110350075cc.

**In short.** The repair does what it claims. I found no order in which the complete sentence shows with a delivered row missing. One Correctness finding blocks. After the repair, an ordinary pan can make the app say "some areas were not loaded" while every row is on the map. The shipped code does not do this away from the vertex cap, the form does not say it, and the form's own stop in §5 would fire on it. It closes in either of two ways, and the advisor chooses:
- accept the case, with K1a and K1b applied as words; no re-gate by me is needed;
- the architect changes how the loss is kept, and the form returns to its gates.

Everything else is Documentation, to be fixed before the merge.

**What this rests on.** Steps 4 to 7 rest on reading the code and on a model I wrote by hand from that reading. The model is not product code, and running it is not a test run. Nothing of the product was run.

---

## Findings

### F-1. Correctness. BLOCKS. A new untrue "not loaded" sentence, by ordinary use

**The rule that causes it.** §2.1 keeps `lostUnder` until a clean end of a *later* stream of the *same* tile. Nothing clears it when another tile delivers the lost row again.

**The two-tile order, by reading:**
1. A and T are in view. A delivers [2, 5]. T delivers [2, 3] and gives row 2 up.
2. A pan takes A out of the view. `clearTile(A)` records T's loss under T's stream.
3. A pan back brings A into view. T is still tracked, so `onCameraChange` skips it. A is asked again, delivers [2, 5] and completes.
4. T delivers [4] and ends. `lostUnder` equals `stream`, so the loss stands. `isFillComplete` is false, and `emitResidencyStatus` gives `candidate-within-budget`, settled partial.

**What the user sees.** All of rows 2, 3, 4 and 5 are on the map. The line says "Filling has finished for this view — some areas were not loaded; pan or zoom to load them." It stays until the next camera change.

A pan by one tile does the same, without coming back, when a row crosses three tiles.

**Output lines it rests on:**
- r-05-explore.out.txt, "pan away and back, base: shown complete; ids 1,2,4,5; missing [3]"
- r-05-explore.out.txt, "pan away and back, head: shown partial; ids 1,2,3,4,5; missing []"
- r-05-explore.out.txt, cap 1000, 60000 seeded walks: the base shows "not loaded" with every row there 0 times, the form's design 1261 times. These count a model's walks and say nothing of how often it happens in use.

**Why it blocks:**
- It needs only what lead C needs, a pan during a fill, and ADV-2026-12-22-09 item 1 graded lead C as an ordinary act.
- §5's stop, "A string is shown at a moment when it is untrue and was not shown there before", describes this case. A faithful build would have to stop.
- §2.1 says the rule "can cost one extra ask". It does not say what the user is told meanwhile. §2.5 does not list it.

**In its favour.** It errs on the safe side, one pan or zoom clears it, and in the two-tile order the base shows a false complete instead.

**Way 1.** The advisor accepts the case. Apply K1a and K1b. Without that yes they are not to be applied.

**Way 2.** Keep the lost row ids on the tile. The tile then reads incomplete only while one of them is not resident.
- This stays inside choice 4 of ADV-2026-12-22-11 item 2. It needs neither the `stream` field nor a clearing rule.
- In the model it gives 0 false completes and 0 untrue "not loaded" at caps 1000, 41, 33 and 25. S1 to S8, U1 and U2 stay green (r-05-explore.out.txt, r-07-cases-ids.out.txt).
- It changes §2.1, M4, M6 and §8 item 5. That is the architect's to draft, so I give no pair for it.

### Not blocking, all Documentation

- **F-2. A second loss under a later stream is reached by no test and no mutation** (K2a, K2b, K2c). A build that keeps the first `lostUnder` instead of writing the latest passes U1, U2 and S1 to S8. It gives false completes in my wider walks: 23 of 60000 at cap 1000 (r-04-cases.out.txt, r-05-explore.out.txt, "X1"). The form's design is right here; its tests do not hold it in place.
- **F-3. No test asserts `isTileCutShort` true** (K3). A build where it always returns false passes all ten tests (r-04-cases.out.txt, "X2"). That would silently remove the over-budget sentence after a trim. K3 closes it at the method. The latch's own wiring to a cut-short tile stays unreached by any test, as `isTilePartial` there is today.
- **F-4. Four rows of the mutation table are short** (K4a to K4d). M1, M2, M3 and M5 leave out tests that fail. M3's place for S6 is wrong. The form records other failures without a stop, so nothing would halt.
- **F-5. The ADR note's words leave out the reopen condition** (K5). ADV-2026-12-22-11 item 4 has the note itself say it. §2.6 says it beside the note, not in it.
- **F-6. F9 is stated without its two exceptions** (K6).
- **F-7. `anyPartialInView`'s doc comment goes stale** (K7). It names `isTilePartial` as what the latch counts, and §2.2 says the function is not edited.
- **F-8. §2.4 stretches a doc comment** (K8). "A covering tile that never completed" does not cover S7's tile, which completed and then lost a row.
- **F-9. The reviewer's signing of the sentence is not in §9** (K9). ADV-2026-12-22-11 item 6 orders it.

No Architecture finding. No byte of the human's or the advisor's was found different.

---

## Corrections, exact text

Each OLD is a whole line found once in the form (r-06-checks.out.txt, "once true" for all fifteen). They are also in D:/wt-data/bc-fgate-1222/r/r-06-corrections.json (5007 bytes, sha256 c5030a46135b0fc8737c0214309f380a06fa47ff59bc2d1acab999e4b4726827). None of these sentences is the human's wording.

**K1a, only with the advisor's yes**
OLD
```
- The missing row waits for the next camera change when the losing stream ends after the last plan.
```
NEW
```
- The missing row waits for the next camera change when the losing stream ends after the last plan.
- A lost row can be delivered again by another tile before the next camera change: a row across three tiles, or a pan away and back while a tile streams. Every row is then on the map, the tile that lost it still reads incomplete, and the "not loaded" sentence shows until the next camera change.
```
Clause check:
- "delivered again by another tile": `addBatch` admits an id that `evictTile` freed, for any tile.
- "still reads incomplete": `markTileComplete` keeps a loss whose stream is the current one.
- "until the next camera change": `onCameraChange` asks for a tile that is not complete.

**K1b, only with the advisor's yes**
OLD
```
- A string is shown at a moment when it is untrue and was not shown there before.
```
NEW
```
- A string is shown at a moment when it is untrue and was not shown there before, other than in the case the last bullet of §2.5 names.
```

**K2a**
OLD
```
  - Then `T` delivers 2 and 3 under `sh_t2`, and `markTileComplete("T")`. Expected: complete.
```
NEW
```
  - Then `T` delivers 2 and 3 under `sh_t2`, and `markTileComplete("T")`. Expected: complete.
  - On a new set, a second loss: after the first loss, `B` delivers 2 under `sh_b`; `T` delivers 2 and 3 under `sh_t2`; `B` is let go with `T` protected; `markTileComplete("T")`. Expected: `T` not complete.
```

**K2b**
OLD
```
| M6 | `markTileComplete` returns before clearing the partial mark while a loss stands | U2 |
```
NEW
```
| M6 | `markTileComplete` returns before clearing the partial mark while a loss stands | U2 |
| M7 | `evictTile` keeps an earlier `lostUnder` in place of writing the latest stream | U1 (second loss) |
```

**K2c**
OLD
```
- **R3, M1 to M6** as §4.4 predicts. After each, the product files match the head again.
```
NEW
```
- **R3, M1 to M7** as §4.4 predicts. After each, the product files match the head again.
```

**K3**
OLD
```
  - As U1, with `T`'s first batch marked trimmed.
```
NEW
```
  - As U1, with `T`'s first batch marked trimmed. Expected before `markTileComplete`: `isTileCutShort` true.
```

**K4a**
OLD
```
| M1 | `evictTile` calls `markTilePartial` on the protected suppressor and records no loss | U1, U2, S1, S2, S3, S8 |
```
NEW
```
| M1 | `evictTile` calls `markTilePartial` on the protected suppressor and records no loss | U1, U2, S1, S2, S3, S5, S6, S7, S8 |
```

**K4b**
OLD
```
| M2 | `clearTile` calls `evictTile(tileKey)` with no protection | S3, S5, S7, S8 |
```
NEW
```
| M2 | `clearTile` calls `evictTile(tileKey)` with no protection | S3, S5, S6, S7, S8 |
```

**K4c**
OLD
```
| M3 | the latch reads `isTilePartial` in place of `isTileCutShort` | S6, S7, each at its no-over-budget assertion |
```
NEW
```
| M3 | the latch reads `isTilePartial` in place of `isTileCutShort` | S3, S5 and S6, each at its first assertion of the status words; S7, at its no-over-budget assertion |
```

**K4d**
OLD
```
| M5 | `clearTile` does not except the named tile from the protection | S4, at "A is not resident" |
```
NEW
```
| M5 | `clearTile` does not except the named tile from the protection | S4, at "A is not resident"; S5, at the status words; S7, at "two queries for T" |
```

**K5** (the advisor rules the note's words)
OLD
```
  - **Context:** the latch read every partial tile. A row lost with its owner marked a tile partial and told the user it was the render budget.
```
NEW
```
  - **Context:** the latch read every partial tile. A row lost with its owner marked a tile partial and told the user it was the render budget. The probe of 2026-12-22 shows a completeness claim over a view with rows missing: it fires Amendment 2's reopen condition 2, and this piece is the answer to it.
```

**K6**
OLD
```
- **F9.** `onCameraChange` asks for a covering tile that is not tracked and for which `isTileCompleteInCandidateSet` is false.
```
NEW
```
- **F9.** `onCameraChange` asks for a covering tile that is not tracked and for which `isTileCompleteInCandidateSet` is false, unless the over-budget flag stands without headroom or the plan has no room left in its queue.
```

**K7**
OLD
```
- No signature changes. `anyPartialInView` and `protectionSetFor` are not edited.
```
NEW
```
- No signature changes. No code line of `anyPartialInView` or `protectionSetFor` is edited; the doc comment of `anyPartialInView` names `isTileCutShort` as what the latch counts.
```

**K8**
OLD
```
- `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT` shows there instead. Its doc comment already names "a covering tile that never completed" as a cause, and that covers a loss.
```
NEW
```
- `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT` shows there instead. Its doc comment names "a covering tile that never completed" as a cause. It does not name a tile that completed and then lost a row; its file is not in the diff, so that comment stays as it is.
```

**K9**
OLD
```
- **Reviewer, form and build:** the full diff and each test; the repeats of §5; the four posture lines; the three rules.
```
NEW
```
- **Reviewer, form and build:** the full diff and each test; the repeats of §5; the four posture lines; the three rules; at the build, the "not loaded" sentence signed clause by clause for a row that was loaded and then let go.
```

---

## The steps

**1. Bytes.** Script r-02-bytes.mjs, output r-02-bytes.out.txt, exit 0. Size 22261 EQUAL, sha256 EQUAL. Draft form text 251 lines, form 251 lines, 3 differ:
- §2.6, the sentence before the note's words: "It is the human's to type or refuse:" became "It waits for the advisor's ruling on its words:".
- §9, Operator: the end became "The case depends on what arrives between two batches of a tile, so no walkthrough row can be written that meets it reliably."
- §9, last line: it now ends "waits for the advisor's ruling."

**2. ADV-2026-12-22-11, items 2 to 11** (by reading)

| Item | Result |
|---|---|
| 2 | entered, §2.1 and §2.2 |
| 3 | entered, both places |
| 4 | entered otherwise: said beside the note, not in it (F-5) |
| 5 | entered, §2.5; choice 6 not taken |
| 6 | entered in part: no new string, yes; the signing is not in §9 (F-9) |
| 7 | entered, §2.5; the node is the custodian's |
| 8 | entered, 34 orders and one piece |
| 9 | nothing to add; §1 and §8 item 9 keep the release branch out |
| 10 | entered |
| 11 | entered, §2.10 and §8 item 1 |

**3. Facts** (by reading)

| Fact | Result | Symbol |
|---|---|---|
| F1 | holds | the session's `onTerminal`; `TileResidentSet.markTileComplete` |
| F2 | holds | `evictTile`, both the early return and the cascade |
| F3 | holds | the canvas's `clearTile`; caller `onTileSuperseded` |
| F4 | holds | `handleViewportChange` |
| F5 | holds | the prune in `onCameraChange` |
| F6 | holds | `applyTileViewportContext`; it also returns true early when there is no grid |
| F7 | holds | the latch in `applyTileViewportContext` |
| F8 | holds | `ResidentBatch.streamHandle` |
| F9 | untrue as worded | `onCameraChange` also skips a tile when the flag stands without headroom, or past the queue's room (F-6) |

**4. The design.** By reading, then on the model. Files r-03-model.mjs, r-05-explore.mjs, r-05-explore.out.txt, exit 0.
- **False complete with a delivered row missing: none.** 0 in 240000 seeded walks of the form's design over four caps, with rows across two and three tiles. The base gives 1779 to 5712 per cap. Lead A, a failed stream, is outside the piece and was not walked.
- **Never complete again though the rows are there: none that a camera change does not clear.** The "never complete in six changes" walks at caps 33 and 25 occur on the base in like number, with the vertex budget full.
- **Asked for without end: none.** 0 walks asked again once complete. At most one ask per tile per camera change; the one requeue after `engine.connections_exhausted` exists today.
- **Incomplete while the rows are there, until the next camera change:** F-1.
- **Asked again while its loss stands:** the later stream's first batch sets `stream`, so its clean end clears the older loss. A loss after that batch stands and costs one more ask.
- **`markTileResidentEmpty`:** on an entry with a loss it would leave the loss standing. I find no way to it, since a tile that lost a row gets that row again under the same source and filter, and a change of either clears everything.
- **A trimmed batch:** marks the tile partial and cancels its own stream. A later clean stream clears both marks.
- **`relinquishFill`:** marks the tile partial. A later clean stream clears it. §2.5 declares the latch side.

**5. Tests.** Model cases in r-04-cases.mjs, r-04-cases.out.txt, exit 0. All ten are decidable. Vertices at cap 19:

| Test | Vertices |
|---|---|
| S1 | 12, then 20 passes the cap and A goes, ends at 12 |
| S2 | the same, ends at ids 1, 7, 8 |
| S3 | 16 before the move, ends at 12 |
| S4 | ends at 12 |
| S5 | ends at 8 |
| S6 | ends at 16 |
| S7 | ends at 12 |
| S8 | ends at 16; after A's batch and before the move, [3, 4] is trimmed |

Red on the base:

| Test | Base | First assertion that fails |
|---|---|---|
| U1 | fails | `T` not complete, first half |
| U2 | fails | `isTileCutShort` does not exist |
| S1, S2, S3 | fail | the status words, which say complete |
| S4 | passes | none |
| S5 | fails | row 3 resident at once |
| S6 | fails | the S3 status words if asserted there, else two queries |
| S7 | fails | row 3 resident |
| S8 | fails | complete with a row missing, in 4 orders |

R1's predicted set holds.

**6. Orders.** The generator `orders()` in r-04-cases.mjs. 34, equal to the form's count (M = the move, e = end):
1. M T2 T34 Te
2. A25 M T2 T34 Te
3. A25 Ae M T2 T34 Te
4. A25 Ae T2 M T34 Te
5. A25 Ae T2 T34 M Te
6. A25 Ae T2 T34 Te M
7. A25 T2 M T34 Te
8. A25 T2 Ae M T34 Te
9. A25 T2 Ae T34 M Te
10. A25 T2 Ae T34 Te M
11. A25 T2 T34 M Te
12. A25 T2 T34 Ae M Te
13. A25 T2 T34 Ae Te M
14. A25 T2 T34 Te M
15. A25 T2 T34 Te Ae M
16. T2 M T34 Te
17. T2 A25 M T34 Te
18. T2 A25 Ae M T34 Te
19. T2 A25 Ae T34 M Te
20. T2 A25 Ae T34 Te M
21. T2 A25 T34 M Te
22. T2 A25 T34 Ae M Te
23. T2 A25 T34 Ae Te M
24. T2 A25 T34 Te M
25. T2 A25 T34 Te Ae M
26. T2 T34 M Te
27. T2 T34 A25 M Te
28. T2 T34 A25 Ae M Te
29. T2 T34 A25 Ae Te M
30. T2 T34 A25 Te M
31. T2 T34 A25 Te Ae M
32. T2 T34 Te M
33. T2 T34 Te A25 M
34. T2 T34 Te A25 Ae M

On the model every order recovers within one small camera change; the form allows two.

**7. Mutations** (r-04-cases.out.txt)

| # | Caught by, and where | The form's row |
|---|---|---|
| M1 | U1 first half; U2 at partial true; S1, S2, S3, S5 at the status words; S6 at the S3 words; S7 at no over-budget; S8 | short of S5, S6, S7 |
| M2 | S3 at the status words; S5 and S7 at row 3 resident; S6 at the S3 words; S8 in 1 order | short of S6 |
| M3 | S3, S5 at the status words; S6 at the S3 words, else at the complete sentence; S7 at no over-budget | short of S3, S5; S6's place wrong |
| M4 | U1 second half; S6, S7 at the complete sentence; S8 in 13 orders | whole |
| M5 | S4 at A not resident; S5 at the status words; S7 at two queries | short of S5, S7 |
| M6 | U2 at cut short false | whole |

Planned behaviour that nothing reaches and the form does not declare: F-2 and F-3.

**8. verify-mutation.mjs.** It would accept the form's comment.
- It reads test names by `it("` on one line and wants the word "mutation" within 500 characters of the name in the changed test file.
- "RECORDED MUTATION" directly above meets that. Names that hold an apostrophe must stand in double quotes.
- The form is right that it checks names only and observes nothing.

**9. Ceilings and block-on-sight items.** 70 + 40 + 6 + 70 + 454 = 640, 5 files (r-06-checks.out.txt). By reading, §2 and §4 fit; K2a and K3 fit inside the 70 for the test file. §8 at the build gate:

| Item | How it is checked |
|---|---|
| 1 | the diff's file list, and each changed line of `candidateArmSession.ts` read as a comment |
| 2 | the diff read for strings |
| 3 | the latch read, and M3 |
| 4 | the predicate read, and M5 |
| 5 | grep of `lostUnder` |
| 6 | removed lines of the test diff; grep for `skip`, `todo`, `fails` |
| 7 | caller grep of `isTileCutShort`; the signature read |
| 8 | imports and mocks of the new file |
| 9 | the diff read |
| 10 | the record and comments read against §1 |

**10. Names.** r-06-checks.mjs and r-08-names.mjs, both exit 0.
- Every path, script and existing symbol is there. `isTileCutShort`, `lostUnder`, the new test file and the form's own path are absent.
- The first absence check printed "false" for all ten test names. I did not edit it. r-08-names.mjs named the hits: only the architect's draft under `state/drafts/`. No test holds any of the ten.
- The two existing test names are in `tileResidentSet.test.ts` and `tileIngest.test.ts`.
- §5's base check, form's commit to the checkout, 7 files: exit 0, unchanged.

**11. The sentence, for a row loaded and then let go**
- "Filling has finished for this view": true. It shows only when nothing is tracked, no change is pending and no look runs.
- "some areas were not loaded": true at what the user sees while the row is off the map. Not true once another tile has delivered the row again (F-1).
- "pan or zoom to load them": true. The next camera change asks for the tile. Where the budget is over without headroom, the over-budget sentence shows instead.

**12. The three rules.** r-06-checks.out.txt. Each is said in §2.8, and each is equal to a whole line of the human's message of 2026-12-17 on design direction. Each is kept: no operation, control, scroll or camera write is touched.

**13. Posture**
(a) What docs/09 covers: changes nothing.
(b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
(c) What the page may call, commands and `capabilities/`: changes nothing. The same commands are called; more tile queries can be sent.

---

## My files, in D:/wt-data/bc-fgate-1222/r

| File | Bytes | sha256 |
|---|---|---|
| r-01-manager-code.txt | 18704 | 00ba1e0603c16334c1fe3584adade306383f6bc120d58a9816e2b5ea7e16aaac |
| r-02-bytes.mjs | 1803 | 1d24eb7b23265c56d6a231e5ebbb92aa27a7b480a28c014d54217bbfff87ec05 |
| r-02-bytes.out.txt | 6921 | d1f5a730a9278ab353eb843d21482d549f1bbfb0dd236fd5ad112e5656742c74 |
| r-03-model.mjs | 8919 | dce44e7c2102ba2a906bf449f248c42e6793954799b1d2f0ccd0ac50ffe559f8 |
| r-04-cases.mjs | 7449 | 797c9464e9927016eb628ab0af4741914ca9916330a1c78904e3a6b624e83bfe |
| r-04-cases.out.txt | 6991 | 2df47ac2fd8f51134052555da4b1914516c50785a51bdd3d4a3677fd00716b82 |
| r-05-explore.mjs | 3917 | 8b22cc116ec048efc1bcacf0b31592d79d278119b7b195520fc6b978b323e8f8 |
| r-05-explore.out.txt | 6629 | 0ea1da8e9bb3bba5337a6ef2bbea3c1089c34ef7d35843ff1b5cd4b8a9cddc6c |
| r-06-checks.mjs | 5618 | 957f4d410783edf85c0ab56658549b0d86c0fe8ba9f44cb8ef3f0cccf1389558 |
| r-06-checks.out.txt | 5455 | 519e9627508d7bfc36da055ba91de3b6c03365591334476bd355a43b241730bf |
| r-07-cases-ids.mjs | 7503 | e6f5d49acd57887634101017c1eefa18d9359cf4298f98028b48b9aabc63ace6 |
| r-07-cases-ids.out.txt | 7316 | d8f7fb6e4c69a83924ca797bd3cc28b717c3131d0ae0d1d9cb926ac2c12dad49 |
| r-08-names.mjs | 941 | a8e6d230d6678265d287a118672ddae9195b71f1dac3c761a73b5243e9d5f5a3 |
| r-08-names.out.txt | 2332 | 6c775411a0b5d3437960ff157c8a90f5e597c4fa792518194ee4bcfb6e93c220 |

r-02, r-04, r-05, r-06, r-07 and r-08 each ended with exit 0.

## Files read

- **Whole:** form-bc.md and adv-11.md of my folder. In the checkout: `tileResidentSet.ts`, `tileIngest.ts`, `candidateArmSession.ts`, `candidateArmSession.realIngest.test.tsx`, `scripts/plan/verify-mutation.mjs`, `docs/PREREGISTRATION-TEMPLATE.md`, and the directives ADV-2026-12-22-07 and -09.
- **In part:** `WorkingCanvas.tsx`, `tileViewportStreamManager.ts` (code without comments), `tileGrid.ts`, `tileGridConstants.ts`, `residencyStatus.ts`, `tileResidentSet.test.ts`, the architect's draft, the tester's probe report, ADR-028, `governance/AUTONOMY.md` (§21a to §21d, §22), and the human's message of 2026-12-17 on design direction (items 3 to 6).
- **By grep only:** `tileIngest.test.ts`, `WorkingCanvas.test.ts`, `limits.ts`, `App.tsx`, `viewportBbox.ts`, the shell's `package.json` and e2e folder, ADR-006, ADR-010, `docs/01_Principles.md`.

## Departures from the brief

1. One early grep used `cd`.
2. Several reads and greps printed to the tool only, not into a file of my folder.
3. One early print of the tester's report was longer than the tool shows. I did not open the saved copy; I ran it again, cut.
4. r-04, r-05 and r-07 run a hand-written model of the session. It is aid to reading, not a run of product code. It mints streams at once and leaves out failures, filters and the look streaming beside tiles.
5. r-07 is r-04 with one more variant, made by a one-line `sed` into a new file.
6. My session was cut and continued from a summary once. I took no clock time, so I cannot say whether the 75 minutes held. All thirteen steps were made whole.

REPORT PATH: state/consults/gates/2026-12-22-a-streaming-tile-that-loses-rows-still-reads-complete-form-gate-reviewer.md

No hook or permission check refused a call. One Read of `candidateArmSession.ts` met the Read tool's own size limit, quoted whole: "File content (34394 tokens) exceeds maximum allowed tokens (25000). Use offset and limit parameters to read specific portions of the file, or search for specific content instead of reading the whole file. To read it anyway, up to what still fits in your context, call Read again with allow_large: true — only if you genuinely need all of it or the user asked for the whole file." I repeated the read with the `allow_large` parameter that message names.

---

*Custodian's filing note (2026-12-22): the reviewer's form gate for leads B and C, whole as it arrived, its lines without the two-space indent the message frame adds (24253 bytes, sha256 bcb2545aa8a67de130ec3001899a1bb0eb401fd9cbb9eb9923aec239105a96ac). The custodian checked by script that the files it names are in its folder, that three of them have the sizes and hashes it gives, and that the two printed lines it rests F-1 on stand in its output. ADV-2026-12-22-17 rules its way 2. The model of its steps 4 to 7 is its own, written from reading; no product code was run.*
