VERDICT: PASS WITH NOTES — row 34 choice 1, the first look judges place, form gate, architect: blocking 7; corrections 19; F1 to F8 hold at main 8 of 8, after both repairs 8 of 8 (F3 and F8 in other words); false or wrong-cause sentences new with this piece 3 (none a new string: three known sentences reach a moment where main shows the over-budget sentence); ADR-028 untouched yes; posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: form-c1.md (sha256 9695fdcd224caba2a52835e6471d4ed166fe8498a3cd9e1ffe679dd0ef59000c, as given; I have no shell and did not recompute it) at main 21cc26f3

REPORT PATH: state/consults/gates/2026-12-22-row-34-choice-1-the-first-look-judges-place-form-gate-architect.md

**Everything is by reading. Every outcome of a test or a mutation below is a PREDICTION.** "The look" is the untiled first look. "The flag" is the over-budget flag. The design stands. All seven blocks close with the pairs, once the advisor accepts question Q1.

# What blocks

| # | Finding | Class | Pairs |
|---|---|---|---|
| B1 | §0.1 still waits for the advisor's word. It is given: ADV-2026-12-22-30, item 1. §0.1 also still rests on three endings, where point 3 widened them. | Evidence | A1 |
| B2 | C2 excludes only the rows of item 90. The ruling also excludes rows whose stored box is missing, not finite or inverted, until the covering fix is on main. | Correctness | A5 |
| B3 | The worker's first step (ruling item 4) is not in §5. | Evidence | A17 |
| B4 | C1 as written contradicts C4. While the view is not known the look raises the flag, even if every cut row turns out to lie outside it. | Correctness | A4 |
| B5 | §1 says each claim holds in the harness of §3, but C3 is tested only by U2, at the ingest. If the canvas gave the ingest a wrong box, no test would see a cut row in view go untold. | Evidence | A6, A13 to A16 |
| B6 | C5 claims the partial mark and the cancel. S3 and S5 assert neither. | Evidence | A7, A12 |
| B7 | A silence and three untrue sentences reach moments where main shows the over-budget sentence, and the form does not name them. §5's own stop would fire on them. | Correctness | A8, A9, A10, A19 |

# 1. The ruling, item by item

| ADV-2026-12-22-30 | In the form? |
|---|---|
| Item 1, claim accepted, two kinds of row excluded | No: §0.1 waits, C2 names one kind (A1, A5) |
| Item 2 point 2, "pan or zoom to load them" | Yes: §1 and §2.6 leave it |
| Point 3, four endings | C2 allows them; §0.1 does not say so (A1) |
| Point 4, own piece after lead A | Yes, §0.3 |
| Point 5, before the shell's half of the covering fix | Not said (A1) |
| Points 6 and 7 | Named in §2.5 and §2.6; no authority line (A1) |
| Point 8, no ADR-028 note | Yes. The form nowhere says a note is the human's to type; only the draft's item 7 did. Authority added (A11) |
| Item 3, build waits, architect re-reads | Yes, §0.3; what to re-read is not listed (A2) |
| Item 4, first step | No (A17) |
| Item 5, posture | Yes, §2.9 |

ADV-2026-12-22-33 has no line either. A1 adds it.

# 2. What the form rests on

| Fact | At 21cc26f3 | After B and C, then lead A |
|---|---|---|
| F1 `ingestTileBatch` | holds | holds |
| F2 `ingestAndMaybeEstablishFrame` | holds | holds |
| F3 flag set at every plan; the look is never in the latch | holds: `manager.setOverBudget(!fits, …)` after every planned outcome. A plan with no frame changes nothing | holds in other words: the latch reads a tile cut short, not any partial tile |
| F4 the look's end after a plan only emits | holds | holds |
| F5 ingest before the auto-fit, which fits the untrimmed extent | holds: `unionedExtent` is taken from the whole batch | holds |
| F6 `resetFitForNewGeneration` | holds | holds |
| F7 `shownViewportBbox` | holds | holds |
| F8 complete | holds | holds in other words: `isFillComplete` asks whether each tile is whole |

**The design still works on that code.** Choice 1 edits `ingestTileBatch`, `pushTileBatch`, `shownViewportBbox`, `TileBatchIngestOutcome`, `bboxesIntersect` and `ingestAndMaybeEstablishFrame`. The two repairs, as their forms and ADV-2026-12-22-33 describe them, edit none of these.

**To look at when lead A merges**
1. The `if (outcome.overBudget)` block in `ingestAndMaybeEstablishFrame`: unchanged.
2. The predicate the latch reads: it still never answers for `INITIAL_TILE_KEY`.
3. The look's `onTerminal`: with a plan it still only emits. A look that failed is still counted, since S8 needs it.
4. `isFillComplete` and the residency accessor: still false for a tile refused at the mint, since S4 needs it.
5. `emitResidencyStatus`: where the failed-load sentence is cleared when a fill starts, and that S8's sentence still stands at rest.
6. `relinquishFill`: a stopped look's status is unchanged.
7. The words of lead A's ADR-028 note against §2.7.
8. The base check's file list, and the name of lead A's session test file for R2.

# 3. The claims

| Claim | Against §2 | Falsifiable by what it names |
|---|---|---|
| C1 | contradicts C4 (A4) | yes, S1 and S7 |
| C2 | right; exclusion incomplete (A5) | yes, S2 to S4 |
| C3 | right | not in the harness §1 names (A6, S9) |
| C4 | right | yes, U3 and S6 |
| C5 | right | the event only (A7, A12) |
| C6 | right, but the sentence is not strictly true there (A8, A9) | yes, S8 |

# 4. What the user is told

"Same" means main shows the same today.

| State | With the piece | True? | Main today |
|---|---|---|---|
| First open, cut outside, look running | nothing | yes | over budget, false |
| The same, at rest | the tiles' answer | yes | same: the look's end plans and sets the flag again |
| First open, a cut row inside | over budget | yes | same |
| **First open, a move during the look onto rows already cut** | **nothing**, until a later cut in the new view or the look's end | silent | over budget, true there |
| Reissue, a move during the look, after a plan | the new plan's answer | yes | same |
| **Reissue with a plan during the look; the look ends; then a move onto the cut rows** | **complete**, through the move and the 120 ms after it | **no** | over budget |
| After that plan, within the budget | complete, rows there | yes | same |
| After that plan, over it | over budget | yes | same |
| No usable covering column, an open at rest | not loaded | first half only | same |
| **The same, on a reissue with a plan during the look** | **not loaded** | **first half only** | over budget, false |
| Apply or Clear, first batch cut before the auto-fit | over budget | yes, the fit takes the cut rows in | same |
| Reissue that keeps the camera | judged against the live view | yes | over budget even when all cuts lie outside |
| Look fails before any plan | the failure sentence | yes | same |
| **Look fails after a plan, every covering tile complete** | **failed** | **not strictly**: the tiles brought every part of the view | over budget, false |
| Stopped by the user | "Filling stopped …", kept until a plan | yes | same |
| Second dataset | the canvas is mounted anew (`key={admitted.dataset}`) | yes | same |

**The question asked above all: yes, two moments.**
1. **Silence.** The bold move during a first open. No frame exists, so no plan runs. The complete sentence cannot come, because `settledState` excludes a running look. The scan text does not fill the gap: a comment in `App.lateResult.test.tsx` says `.scan-liveness` never renders for this arm.
2. **The complete sentence.** The bold move after a reissue. It is the gap of the node `complete-sentence-does-not-outlive-an-accepted-camera-change`, on main today after any settled view. This piece opens one more way to it.

Neither is a new fault of the design. Both must be named and accepted. The draft's words that choice 1 does not make the "not loaded" sentence show more often (paraphrase) are not right for the reissue row.

# 5. ADR-028

| Clause | Touched? |
|---|---|
| Decision item 2, over budget is a declared partial view | No. A view that lacks none of the cut rows is not partial for that reason |
| Clarification 2, partiality is durable | No. The look keeps its partial mark; no completeness claim comes while a covering tile is partial |
| Amendment 2(b) and (c) | No. Settling and clearing are unchanged. Moment 2 is the interval before a re-plan, already on its node |
| Amendment 2, reopen condition 2 | No. During that interval the covering tiles of the last plan are complete |
| Amendment 3, protection; consequence 5 | No. No eviction policy changes |
| Notes of 2026-09-09 and 2026-09-13 | No. They speak of the latch, and the look is not in it |
| Amendment 4, per generation | No |
| The note of ADV-2026-12-22-33 | No. Its latch paragraph counts tiles the round's membership covers; the look is not one |
| Lead A's note | Not written yet; item 7 of topic 2 |

**"No note" is right.** I propose none.

# 6. The constitution

- **docs/01 principle 7:** kept. On a reissue the look's flag no longer holds the tile queue back. §5 says so and claims no speed.
- **docs/01 principle 8:** kept with A8 to A10. The piece removes a false sentence and must name what it leaves.
- **docs/02:** the shell only. The client draws no new conclusion about data; it compares boxes it already holds.
- **ADR-006:** derived state, no mutation, no side effect. "ADR-006 class 1" is the usage of ADR-028's own text.
- **ADR-010 rule 5:** a cut that matters to the view is still told. The interval of moment 2 stays on its node.
- **ADR-010 rule 6:** no new ceiling and no new constant.
- **ADR-010 rule 7:** no new async entry point, nothing dropped.
- **The three rules of 2026-12-17:** §2.8 quotes all three as `state/directives/2026-12-17-the-humans-message-design-direction-for-map-studio-…` holds them, item 5. All kept.

# 7. KNOWN-LIMITATIONS and other user text

| Text | After the piece | Whose words, by the record |
|---|---|---|
| Item 7 | stays true | the human's; two quoted sentences the advisor's |
| Item 9 | stays true; its missing line is the node of ruling point 2 | mixed: human's sentences, and one marked a draft |
| Item 90 | stays true | the advisor's |
| Comments beneath three other items, on an over-budget sentence left standing from the first look | stay true, for a cut inside the view | records |
| Walkthrough K2, K3, L6, AK1, AL1 | expectations at rest unchanged; AL1's finding becomes no likelier | the operator rows' |
| README | does not mention the sentence | — |

No words are proposed. §2.10 is right to leave `KNOWN-LIMITATIONS.md` out.

# 8. Tests and design

**The geometry works, by reading.** S1: the frame comes from the look's untrimmed extent (0..11), so a cell at the medium level is 1.375 wide and the tiles of row 1's view do not reach row 2. S2: the look's admitted extent does not meet the new view, so it can be let go, and 4 of 7 vertices fit. S3: 8 against 7. S5: the look sends [1] only, so a cell is 0.125 wide and rows 2 and 3 must meet at a cell's edge; A12 gives a placement.

**The base.** U1 to U4 fail, because the field is `undefined`. S1, S2, S4, S7 and S8 fail, and S3, S5, S6 and S9 pass. One run cannot show two failed assertions of one test unless the first is `expect.soft`. §4.3 and §0.5 need both, so A14 says so.

**The seam.** The ingest result, then the `pushTileBatch` outcome, then the session: both sides are read, and S1 is the test from the real shape. `viewBox` and both `cutOnlyOutsideView` fields have a product caller or reader.

**The mutations.** M1 and M4 to M9 are right. M2 also fails S3, S5, S6 and S9. M3 also fails U4, S2, S4, S7 and S8 (A15).

**The hypothesis.** S1 and S7 tell two ways apart. They do not prove "only"; that word rests on reading F3 and F4 (A3).

**The end-to-end suites** exist by name, and the measure-build argument is right. None is claimed to reach a look that cuts rows. That is honest.

# 9. Scope and size

- The sums are right: 112, 510, 622. S9 fits the 420 of its file, since it uses the shared builder.
- Six files, all in the shell. The base check's five existing files are right.
- §8 is complete as it stands. Item 4 covers the auto-fit guard; item 9 keeps the tests honest.
- §9 fits: two gates on the form, two on the build, no operator row.

# 10. Posture

- (a) Anything docs/09 covers: **changes nothing**.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): **changes nothing**.
- (c) What the page may call, its commands or `capabilities/`: **changes nothing**. The number of tile queries on a reissue can differ.

# The pairs

No pair holds text that a user reads.

**A1** — §0.1, second and third bullets. BLOCKING
OLD
```
- ADV-2026-12-22-07 items 2, 5 and 6: the repairs of leads B and C and of lead A go first; the third ending; choice 2 waits.
- The advisor's word on the narrowed claim (§1, C2), to be entered here by its identifier before this form is committed.
```
NEW
```
- ADV-2026-12-22-07 items 2, 5 and 6: the repairs of leads B and C and of lead A go first; the third ending, widened by the next line; choice 2 waits.
- ADV-2026-12-22-30. Item 1 accepts the claim of §1 with two kinds of row excluded by name (C2). Item 2, point 3, allows every honest ending: over budget, not loaded, failed, and filling stopped after a Cancel. Point 5 puts this piece before the shell's half of the covering fix. Points 6 and 7 accept what §2.5 and §2.6 say of a first open and of a stroke. Point 8: no note for ADR-028. Item 4 orders the first step of §5.
- ADV-2026-12-22-33: what lead A's repair adds to the code this piece stands on.
- The advisor's ruling on this form's two gates, entered here by its identifier when the form is committed. It answers the four moments §2.5 names.
```

**A2** — §0.3, third bullet. NOT BLOCKING
OLD
```
- Their merge commits are entered here as two lines of record before the first commit of code. The architect re-reads §0.4 at the later of the two. A fact that no longer holds stops the piece.
```
NEW
```
- Their merge commits are entered here as two lines of record before the first commit of code. The architect re-reads §0.4 at the later of the two, and with it: the block of F2; the predicate the latch reads (F3); the look's terminal (F4); `isFillComplete` and the residency accessor (F8); where `emitResidencyStatus` clears the failed-load sentence; `relinquishFill`; and lead A's note on ADR-028 against §2.7. A fact that holds in other words is entered in those words. A fact that no longer holds stops the piece.
```

**A3** — §0.5. NOT BLOCKING
OLD
```
**0.5 Hypothesis, with its discriminator.** *That the false sentence outlasts the look only on a reissue where a plan ran during the look.* Discriminator: S7 fails on the base at its final sentence, and S1 fails there only at its no-over-budget assertion.
```
NEW
```
**0.5 Hypothesis, with its discriminator.** *That the false sentence outlasts the look on a reissue where a plan ran during the look, and not on a first open.* Discriminator: S7 fails on the base at its final sentence, and S1 fails there only at its no-over-budget assertion. That there is no third way rests on reading F3 and F4, not on a test.
```

**A4** — §1, C1. BLOCKING
OLD
```
1. **C1, the false sentence.** When every row the look cut and the map does not hold lies outside the shown view, the look raises no over-budget status. *Falsified by* S1 or S7 receiving a `candidate-over-budget` event.
```
NEW
```
1. **C1, the false sentence.** While the shown view is known (C4 says when it is not), a batch of the look whose cut rows, those the map does not hold, all lie outside that view raises no over-budget status. *Falsified by* S1 or S7 receiving a `candidate-over-budget` event.
```

**A5** — §1, C2, the exclusion. BLOCKING
OLD
```
   - **Excluded by name:** a row whose stored box does not find it. The area query does not return it, so the complete sentence can stand without it. That is KNOWN-LIMITATIONS item 90, on main before this piece and unchanged by it.
```
NEW
```
   - **Excluded by name (ADV-2026-12-22-30 item 1), two kinds of row** that an area query can leave out, so that the complete sentence can stand without them:
     - a row whose stored box is finite and in order but does not enclose it. That is KNOWN-LIMITATIONS item 90, and no planned repair closes it;
     - a row whose stored box is missing, not finite or inverted, until the covering fix is on main. Item 90 names these too.
   - For both kinds the false sentence shows after a move on main today as often as with this piece.
```

**A6** — §1, C3. BLOCKING
OLD
```
3. **C3, a cut row in view.** When a cut row the map does not hold meets the shown view, the look raises the flag as before. *Falsified by* U2.
```
NEW
```
3. **C3, a cut row in view.** When a cut row the map does not hold meets the shown view, the look raises the flag as before. *Falsified by* U2 at the ingest, or S9 through the canvas and the session.
```

**A7** — §1, C5. BLOCKING
OLD
```
5. **C5, tiles.** A covering tile's cut raises the flag, marks the tile partial and cancels it wherever its cut rows lie, as before. *Falsified by* S3 or S5.
```
NEW
```
5. **C5, tiles.** A covering tile's cut raises the flag, leaves the tile incomplete and cancels its stream wherever its cut rows lie, as before. *Falsified by* S5, which asserts all three, or S3 for the flag.
```

**A8** — §1, "May not be claimed". BLOCKING
OLD
```
**May not be claimed:** anything at the shipped cap or on the real engine; how often the false sentence showed or for how long; any speed; anything about choice 2, lead A, B or C, item 90 or `release/v0.2`; that `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT` is right in its second half for a file with no usable covering column; that a test passed before its run is filed.
```
NEW
```
**May not be claimed:** anything at the shipped cap or on the real engine; how often the false sentence showed or for how long; any speed; anything about choice 2, lead A, B or C, item 90 or `release/v0.2`; that `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT` is right in its second half for a file with no usable covering column; that `SETTLED_PARTIAL_FAILURE_TEXT` is strictly true in C6, where the tiles may have brought every part of the view; that the status line is right during a move, before its plan runs; that a test passed before its run is filed.
```

**A9** — §2.5, second and third bullets. BLOCKING
OLD
```
- During a first open the over-budget sentence no longer shows for rows cut outside the view. Nothing shows in its place until the look ends, as when nothing was cut.
- On a reissue with a plan during the look, the line at the look's end is the tiles' own answer.
```
NEW
```
- During a first open the over-budget sentence no longer shows for rows cut outside the view. Nothing shows in its place until the look ends, as when nothing was cut. At rest after an open the line is what it is on main: the look's end plans, and the plan sets the flag again.
- On a reissue with a plan during the look, the line at the look's end is the tiles' own answer.
- **Four moments where main shows the over-budget sentence and this piece does not, named and left:**
  - **(i) A move during a first open** onto rows the look has already cut. Nothing shows until a later cut in the new view raises the flag, or the look ends. The complete sentence cannot show, since the look is running (F8).
  - **(ii) A move onto the cut rows after a reissue** whose look ended after a plan. The complete sentence was true when it came. It stands through the move and the 120 ms after its last camera change, until the plan runs, and is untrue meanwhile. On main this is so after any settled complete view; this piece adds one way to it.
  - **(iii) C6.** The failure sentence says that part of the view failed to load, also when the tiles brought every part. Main shows it in the same way when such a look fails with nothing cut.
  - **(iv) A file with no usable covering column,** on such a reissue. The "not loaded" sentence shows at the look's end, and its second half is untrue, as after any plan on main.
```

**A10** — §2.6, last bullet. BLOCKING
OLD
```
- The nodes `complete-sentence-does-not-outlive-an-accepted-camera-change` and `over-budget-sentence-stays-up-through-a-fill`.
```
NEW
```
- The node `complete-sentence-does-not-outlive-an-accepted-camera-change`: §2.5 (ii) is one more way to it, and is written on its record.
- The node `over-budget-sentence-stays-up-through-a-fill`.
- §2.5 (i) and (iii), which no node carries before this form.
```

**A11** — §2.7, the ADR-028 bullet. NOT BLOCKING
OLD
```
- **ADR-028:** no note. The look is not part of the cover. The latch, the protection of tiles in view, durable partiality and Amendment 2's reopen condition are not touched.
```
NEW
```
- **ADR-028:** no note (ADV-2026-12-22-30 item 2, point 8). The look is not part of the cover, so the notes on the latch do not speak of it. The latch, the protection of tiles in view, durable partiality and Amendment 2's reopen condition 2 are not touched.
```

**A12** — §4.2, S5. BLOCKING
OLD
```
- **S5**, `row 34, S5: a covering tile that cuts a row outside the view still raises the over-budget status`. The look sends [1] only. The view moves inside one tile. That tile sends [2, 3], with row 3 in the tile and outside the view. Expected: an over-budget event.
```
NEW
```
- **S5**, `row 34, S5: a covering tile that cuts a row outside the view still raises the over-budget status`. The look sends [1] only, so the tiles are small. Row 3 is at (11..12, 0..1), so rows 2 and 3 meet at x = 11. The view moves inside the one tile whose right edge is x = 11, taken from the manager's own frame and level, and stays left of 11. That tile sends [2, 3]. Setup assertions: one tile is asked for after the move; its box meets row 3; the shown view does not. Expected: an over-budget event; the tile's stream cancelled; the tile not complete.
```

**A13** — §4.2, S7 and S8, and S9 after them. BLOCKING
OLD
```
- **S7**, `row 34, S7: a refill whose look cuts rows outside the view after a pan ends on the tiles' own answer`. A settled open, then a reissue; its look sends [1]; a small camera change plans and the tiles end; the look sends [1, 2] and ends. Expected: complete; no over-budget event.
- **S8**, `row 34, S8: a refill whose look cuts rows outside the view and then fails ends on the failure sentence`. As S7, with the look ending in `ProducerFailed`. Expected: exactly `SETTLED_PARTIAL_FAILURE_TEXT`; no over-budget event.
```
NEW
```
- **S7**, `row 34, S7: a refill whose look cuts rows outside the view after a pan ends on the tiles' own answer`. A settled open whose look sends [1] only, then a reissue without `keepCamera`; its look sends [1]; a small camera change plans and the tiles end; the look sends [1, 2] and ends. Expected: complete; no over-budget event.
- **S8**, `row 34, S8: a refill whose look cuts rows outside the view and then fails ends on the failure sentence`. As S7, with the look ending in `ProducerFailed`. Expected: exactly `SETTLED_PARTIAL_FAILURE_TEXT`; no over-budget event.
- **S9**, `row 34, S9: a first look that cuts a row in the shown view raises the over-budget status`. The look sends [1], and the auto-fit shows row 1. It then sends [1, 3], with row 3 at (0.2..0.8, 0.2..0.8). Setup assertion: the shown view is known and meets row 3. Expected: the last event after that batch is over budget; row 3 not resident.
```

**A14** — §4.3. BLOCKING
OLD
```
**4.3 On the base.** U1 to U4 fail (the field does not exist). S1, S2, S4, S7 and S8 fail, each at its no-over-budget assertion, and S7 and S8 also at the final sentence. **S3, S5 and S6 pass:** they hold what must not change.
```
NEW
```
**4.3 On the base.** U1 to U4 fail (the field does not exist). S1, S2, S4, S7 and S8 fail, each at its no-over-budget assertion, and S7 and S8 also at the final sentence. In these five the no-over-budget assertion and the final sentence are both `expect.soft`, so that one run shows which of the two failed. **S3, S5, S6 and S9 pass:** they hold what must not change.
```

**A15** — §4.5, rows M2 and M3. BLOCKING
OLD
```
| M2 | the ingest answers true whenever a trim cut a row | U2, U3 |
| M3 | the ingest judges the whole batch's extent and not the cut rows' | U1, S1 |
```
NEW
```
| M2 | the ingest answers true whenever a trim cut a row | U2, U3, S3, S5, S6, S9 |
| M3 | the ingest judges the whole batch's extent and not the cut rows' | U1, U4, S1, S2, S4, S7, S8 |
```

**A16** — §4.5, the comments. BLOCKING
OLD
```
Directly above each new `it(`, within 500 characters of its name: `// RECORDED MUTATION (M<n>, row 34 choice 1's form, section 4.5): <the mutation in words>.` Later: `// OBSERVED AT <commit> (mutation M<n>): <the assertion as printed> Reverted after observing.` The comment names M3 for U1; M2 for U2; M5 for U3; M4 for U4; M1 for S1, S2, S7 and S8; M8 for S3; M9 for S4; M6 for S5; M7 for S6. `scripts/plan/verify-mutation.mjs` checks the names only; a run of it is not an observation of a mutation.
```
NEW
```
Directly above each new `it(`, within 500 characters of its name: `// RECORDED MUTATION (M<n>, row 34 choice 1's form, section 4.5): <the mutation in words>.` Later: `// OBSERVED AT <commit> (mutation M<n>): <the assertion as printed> Reverted after observing.` The comment names M3 for U1; M2 for U2 and S9; M5 for U3; M4 for U4; M1 for S1, S2, S7 and S8; M8 for S3; M9 for S4; M6 for S5; M7 for S6. `scripts/plan/verify-mutation.mjs` checks the names only; a run of it is not an observation of a mutation.
```

**A17** — §5, R1 and R2. BLOCKING
OLD
```
- **R1, red on the base.** All test changes, the four product files at `<base>`. Predicted to fail exactly as §4.3 says.
- **R2, the head.** Both test files pass in full, and so does the B and C repair's session test file.
```
NEW
```
- **R0, the first step, before any product line changes (ADV-2026-12-22-30 item 4).** S5 and S6, the two tests that need the lowered cap to be set up as §4.2 says, are written and run at `<base>`. Both must pass there. S9 is run with them, with the same prediction. If one cannot be set up as §4.2 says, or does not pass, stop.
- **R1, red on the base.** All test changes, the four product files at `<base>`. Predicted to fail exactly as §4.3 says.
- **R2, the head.** Both test files pass in full, and so do the session test files of the B and C repair and of lead A's repair.
```

**A18** — §5, the gate's repeats. NOT BLOCKING
OLD
```
**The gate repeats** R1, R2, M1, M5, M6 and M7.
```
NEW
```
**The gate repeats** R1, R2, M1, M2, M5, M6 and M7.
```

**A19** — §5, stops. BLOCKING
OLD
```
- A string is shown at a moment when it is untrue and was not shown there before.
```
NEW
```
- R0 does not pass.
- A string is shown at a moment when it is untrue and was not shown there before, other than the three sentences that §2.5 names at (ii), (iii) and (iv).
```

# To the advisor

**Q1, the one that decides.** Are the four moments of §2.5 (A9) accepted as named limits of this piece? *My default: yes.*
- (i) could be closed by keeping the boxes of the cut rows and judging them again at each camera change of a running look. That adds state and work at every pan. I do not recommend it here.
- (ii) closes with its own node, which stands behind this piece by ADV-2026-12-22-04 item 6. *My default: keep that order.*
- (iii) and (iv) replace a sentence that is itself false on main.

**Q2.** Do (i) and (iii) get a line on a node? *My default: yes,* both on `complete-sentence-does-not-outlive-an-accepted-camera-change` or on one the custodian names.

**For your knowledge.** Ruling item 2 point 2 puts the draft's table on a node's record. The sentence under that table, on how often "not loaded" shows, is not right for a reissue with a plan during the look (topic 4). The node's record should say so.

**Words to rule:** none.

# To the human

Nothing.

# Files read

In `D:/wt-data/c1-fgate-1222/a/`: `form-c1.md`, `adv-30.md`, `adv-33.md`, `form-bc.md`, `form-a.md`, `draft-c1.md`.

In `D:/wt/read-main-21cc26f3/`, whole:
- `frontends/shell/src/canvas/`: `tileIngest.ts`, `extent.ts`, `tileResidentSet.ts`, `tileGridConstants.ts`
- `frontends/shell/src/residency/`: `candidateArmSession.ts`, `residencyStatus.ts`, `candidateArmSession.realIngest.test.tsx`
- `docs/01_Principles.md`, `docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md`

In part:
- `frontends/shell/src/canvas/WorkingCanvas.tsx`, `tileGrid.ts`; `frontends/shell/src/streaming/tileViewportStreamManager.ts` (lines 1 to 845)
- `frontends/shell/src/App.tsx`, `App.lateResult.test.tsx`; `docs/adr/ADR-010-render-frames-origins-boundaries.md` (rules 1 to 7); `docs/adr/ADR-006-lineage-undo-side-effects.md`
- `KNOWN-LIMITATIONS.md` (items 7 to 9 and 90), `frontends/shell/MANUAL-WALKTHROUGH.md` (Parts K and AL), the human's message of 2026-12-17

By search only:
- `docs/02_Architecture.md`, `docs/09_Security_and_Privacy.md` (headings), `docs/README.md`, `README.md`
- `App.test.ts`, `candidateArmSession.test.ts` and its siblings, `frontends/shell/package.json`, `e2e/open-fills-fit-view.mjs`, `kernel/src/skp.rs`, `engine/src/`
- `C:/dev/spatial-ide/governance/PLAN.yaml` (two nodes read)

# Not read

- `tileViewportStreamManager.ts` from line 846 (`drainQueueIfRoom`, `mintAndStart`): S4's refusal path rests on its comments and the session's side.
- The text of ADR-019 and ADR-020 beyond the index: posture (b) rests on the diff touching no ticket, origin or handshake.
- The tester's probe report; the bodies of the end-to-end suites; `docs/PREREGISTRATION-TEMPLATE.md`; `release/v0.2`; the joined list for lead A.

# Departures from this brief

- The sha256 is repeated from the brief, not checked.
- Two files were read from the main checkout (`PLAN.yaml`, and the directives' file names), because the ruling was filed after 21cc26f3.

No call was refused.

---

*Custodian's filing note (2026-12-22): the architect's form gate for row 34 choice 1, ordered by ADV-2026-12-22-30, as it arrived, its lines without the two-space indent the message frame adds (29917 bytes, sha256 22299949a785b575bb0b6db938fe1dde5726f102af7cc99fb41120d1790b3d5d). The text it judges is the form inside the architect's filed draft (21508 bytes, sha256 9695fdcd224caba2a52835e6471d4ed166fe8498a3cd9e1ffe679dd0ef59000c). The custodian checked by script that each of the nineteen old blocks stands once in it and that no two pairs name one line.*
