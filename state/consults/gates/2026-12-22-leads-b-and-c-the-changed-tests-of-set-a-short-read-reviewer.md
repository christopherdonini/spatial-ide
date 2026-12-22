VERDICT: PASS WITH NOTES — the changed tests of set A for leads B and C, short read, reviewer: the line clears only the not-loaded sentence yes; S6 observable yes, M8 red at S6 only yes; mutation rows right 8 of 8; a false complete in the walks 0; an untrue not-loaded while tiles are fetched 0; corrections 10 (3 to apply, 7 optional as one set); posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: form-bc-setA.md as given, at main b6050e8a4a40f8c8022ddf5c2afba12b8f0bb22d

No code of this piece exists. Every test or mutation outcome below is a **prediction**, from reading the code or from a hand-written model. None is a test run or an observation of a mutation.

"Pair R1" to "pair R10" are my corrections. "Run R1" to "run R5" are the form's own runs in §4.5.

## Findings

**Correctness:** none.

**Evidence:** none.

**Documentation** (none blocks the commit; apply pairs R1 to R3 in it)

- **D1, §2.4, K7.** The bullet is true, but it does not say that the changed moment can make K7 fail where it passes today (step 6). Pair R1, first line, and pair R2.
- **D2, a repository sentence becomes incomplete.** Row L5 of `frontends/shell/MANUAL-WALKTHROUGH.md` explains the silence of a within-budget fill with one exception, for a standing complete status (paraphrase). After the piece there are two. What the row tells the operator to expect stays true. No line of set A names this. Pair R1, second line. I left that file out of the five-file diff. If you want the row corrected in the same pull request, the file joins §2 and §5, and the pair's last sentence changes.
- **D3, §9, Operator.** The bullet says no walkthrough row can be written that meets the case. That holds for a lost row. The "not loaded" sentence going when a fill starts is within ordinary use, and row L5 already covers it. Pair R3.

**Optional** (all or none): pairs R4 to R10 add S10, a second cause for C8 (step 4).

**May the form be committed with my pairs and no further read? Yes**, with R1 to R3, or with R1 to R10.

## Step 1. The line

**Yes: it clears the "not loaded" sentence when a plan leaves tiles to fetch, and only then.** Read in `candidateArmSession.ts`, `emitResidencyStatus`:

- The within-budget "partial" status is sent in one place only, the branch the line is in. That branch needs a settled view: a plan made, no change pending, nothing tracked, no look running.
- After it, no caller of `emitResidencyStatus` can run before the next plan. Batches, terminals, drops and supersedes all need a tracked tile, and the look's terminal needs a running look.
- So the clear happens in that plan's own trailing call, in the same tick. If the plan leaves nothing to fetch, the view is still settled and the right sentence is sent directly, with no blank.

**Every path that touches the flag `standingWithinBudgetComplete`**

| Path | What it does |
|---|---|
| its declaration | false |
| over-budget branch | false |
| `settled-partial-failure` branch | false |
| `settled-partial` branch | false today, true with the line |
| the not-settled branch | the only reader; sets false and sends `candidate-fill-progress` |
| complete branch | true |
| `reissueUnrestricted` | false |
| `relinquishFill` | false |

**The other sentences**

| Sentence | Cleared, delayed or hidden by the line? |
|---|---|
| over budget | No. Its branch returns first and sets the flag false. |
| failed load | No. Its branch sets the flag false. It still stands through a later fill, as today. |
| "Filling stopped" | No. `relinquishFill` sets the flag false and drops the plan, and the branch with the line needs a plan. |
| complete | No. From "not loaded" to complete goes directly. |

**S-4's rule still holds**: a standing "Filling stopped" is not cleared by the flag. The S-4 comment's words on the only way the flag becomes true do become untrue, and so does the flag's own doc comment. §2.3 of the form already covers both.

A small state search of the status logic (`q-03-flag.mjs`) agrees. It leaves the tiles' content free, so it reaches more states than the product does.

```
== base: 354 states
  sentences the flag's own send cleared: complete
  states where the flag is true beside another sentence: none
  shown while tiles are tracked, within budget, after a plan: failure, null, over, partial
== set A's line: 330 states
  sentences the flag's own send cleared: complete, partial
  states where the flag is true beside another sentence: none
  shown while tiles are tracked, within budget, after a plan: failure, null, over
states (the flag aside) reached on the base only: 24, sentence: partial; with the line only: 0, sentence: none
```

The line removes 24 states, all with "not loaded" showing, and adds none.

## Step 2. S6 and M8

**Observable: yes.** The event order is:

1. T ends; the words are "not loaded"; one query for T.
2. The small camera change. Through the 120 ms debounce the old sentence still stands, as §2.5 of the form says.
3. The plan runs. T is tracked, and the trailing call sends `candidate-fill-progress` in the same tick.
4. Two queries for T prove that the plan ran. The status line shows nothing.
5. T's batch arrives. The view is not settled, so nothing is sent.
6. T ends: the complete sentence.

No other sentence stands between the plan and the assertion. The assertion must come after the second query is seen, with React's update flushed. The form's order of words gives that.

**With M8:** S6 fails at that assertion, and no other test of set A fails. The old sentence also stays after T's batch, inside the same state.

**On the base:** S6 is red for the reason the form gives, but earlier, at its first status words. So run R1 never shows the new assertion red. M8 does.

```
== the head with set A's line (R2)
  S6 (seen) events of the small change's plan: progress
  RED: none.
== M8
  S6 RED at "the status line shows nothing while T is fetched again (after the plan)" (got NOT-LOADED); also "... (after T's batch)"
  S6 (seen) events of the small change's plan: none
```

## Step 3. The other changed lines

| Change | Verdict |
|---|---|
| A13 (U2) | Right. Red on the base at "isTilePartial true"; red with M6 at "isTileCutShort false". |
| A15 (S8) | Right. Row 1 lies across A and T. The look was never evicted in any check of the 34 orders, so the row 1 part cannot fail in this scene. It is inert, not wrong. |
| A16 (M1, M2, M3) | Right, tests and places. |
| A17 (M5) | Right. |
| A19 (comments) | Right. Each comment names a mutation whose row lists that test. |
| A21 (gate's repeats) | Right. M5 and M6 are not repeated by the gate, so S4's and U2's named mutations rest on the worker's run R3. Acceptable. |

**The model with the changed line, tests red per run** (from `q-01-cases.mjs`; the S10 results are left out here and given in step 4)

| Run | Red | As the form predicts |
|---|---|---|
| base (run R1) | U1, U2, U3, S1, S2, S3, S5, S6, S7, S8, S9 | yes; S4 passes |
| head (run R2) | none | yes |
| M1 | U1, U2, U3, S1, S2, S3, S5, S6, S7, S8, S9 | yes |
| M2 | S3, S5, S6, S7, S8, S9 | yes |
| M3 | S3, S5, S6, S9 at the words; S7 at "no over-budget event" | yes |
| M4 | U3 at "T complete"; S9 at the words | yes |
| M5 | S4 at "A not resident"; S5 at the words; S7 at "two queries for T"; S9 at "two queries for A" | yes |
| M6 | U2 | yes |
| M7 | U3 after B is first let go | yes |
| M8 | S6 | yes |

**The earlier reviewer's report against set A:** I found no mutation for which the two name different tests. The table that was short was the one before set A.

## Step 4. C8

**It is true that every other cause reaches the same code line.** There is one send site for that status within budget.

**One test and M8 are enough for a gate.** A second cause is cheap in the same harness, because the tile query is already mocked. S10 has T refused once in the first plan. It adds one thing set A lacks: it is red on the base at the line itself, so run R1 alone would show the line's effect.

The refusal code must be one the manager does not queue again. That excludes `engine.connections_exhausted` and the session-ended codes. By reading, such a refusal reaches `onTileDropped`, and the view then settles as "not loaded".

```
base, T refused first: partial -> partial -> partial -> complete; T resident at rest false; queries for T 1 -> 2, for A 1; ids 1,2,3; over-budget events 0
head, T refused first: partial -> nothing -> nothing -> complete; T resident at rest false; queries for T 1 -> 2, for A 1; ids 1,2,3; over-budget events 0
M8, T refused first: partial -> partial -> partial -> complete; T resident at rest false; queries for T 1 -> 2, for A 1; ids 1,2,3; over-budget events 0
```

"T refused last" printed the same on each, and M1 to M7 printed the head's line. So S10 is red on the base and with M8, and green with M1 to M7.

## Step 5. The walks

These are **counts of a model's seeded walks**, not of the product. There are 60,000 walks per cap in each of two sets. Each cell reads: false complete | untrue "not loaded" at rest | "not loaded" while tiles are fetched | blank at rest.

| Cap | Set 1, with the line | Set 2 (wide), with the line | Set 1, without it | Set 2, without it |
|---|---|---|---|---|
| 1000 | 0, 0, 0, 0 | 0, 0, 0, 0 | 0, 0, 2408, 0 | 0, 0, 1144, 0 |
| 41 | 0, 0, 0, 0 | 0, 0, 0, 0 | 0, 0, 6907, 0 | 0, 0, 2022, 0 |
| 33 | 0, 0, 0, 0 | 0, 0, 0, 0 | 0, 0, 15551, 0 | 0, 0, 4846, 0 |
| 25 | 0, 0, 0, 0 | 0, 0, 0, 0 | 0, 0, 4896, 0 | 0, 0, 6364, 0 |

- The zeros are not empty: "not loaded" was shown at some moment in 1,186 to 15,681 walks per cap, the same number with and without the line.
- The third count covers any "not loaded" while a tile or the look is in flight.
- The model has no debounce, so the old sentence standing through a drag (§2.5) is not counted.

## Step 6. K7

**Yes, in one case.** K7 waits up to 60 s after its last notch for the exact "not loaded" sentence. It can fail where it passes today when both of these hold:

- an earlier notch's fill came to rest and left the sentence standing; and
- the last notch leaves tiles to fetch, and that fill does not come to rest within the step's last settle wait plus the 60 s.

Today the old sentence satisfies the wait at once. If no earlier notch came to rest, today's wait is already the same. A last fill that ends in another sentence would also fail K7. Today the old sentence could satisfy the wait before that ending arrived.

The step FIND' can only gain: a stale "not loaded" can fail it today. How often K7's case occurs is not measured. Runs of `e2e:regression` after the commit show it, and pair R2 makes such a failure a stop.

## Step 7. The text as a whole

- **Numbers add up:** 70 + 40 + 24 + 90 + 490 = 714, in 5 files; 12 tests; 8 mutation rows.
- **Contradictions:** none found beyond D1 and D3.
- **A claim no test falsifies:** the row 1 part of S8 (step 3), and C8's other causes, which the form itself says.
- **§0.1:** by the architect's paper, the custodian still adds the ruling's own id there.

## Step 8. Posture of the changed line

- **(a) Anything docs/09 covers:** changes nothing.
- **(b) How the data plane admits a consumer, ADR-019 and ADR-020:** changes nothing. The line sends no query. It changes when a sentence is shown.
- **(c) What the page may call:** changes nothing. No command and no capability is added.

## The pairs

Pairs R1 to R3: apply. Pairs R4 to R10: optional, all or none.

**R1 OLD**
```
- The e2e step K7 waits for that sentence after its last notch. Today one left from an earlier notch can satisfy it; after this piece it waits for the last notch's own fill to rest.
```
**R1 NEW**
```
- The e2e step K7 waits for that sentence after its last notch. Today one left from an earlier notch can satisfy it; after this piece it waits for the last notch's own fill to rest. So it can fail where it passes today in one case: an earlier notch's fill came to rest, and the last notch's fill does not within the step's bound of 60 s.
- Row L5 of `frontends/shell/MANUAL-WALKTHROUGH.md` explains the silence of a fill within the budget with one exception, for a standing complete status (paraphrase). After this piece the "not loaded" status is a second exception. What the row tells the operator to expect stays true. That file is not in the diff; the custodian places the correction of that clause as a documentation change.
```
**R2 OLD**
```
- An existing test fails at the head.
```
**R2 NEW**
```
- An existing test or one of the e2e runs above fails at the head. K7 reaching its bound of 60 s is such a failure; the bound is not raised in this piece.
```
**R3 OLD**
```
- **Operator:** no walkthrough row. The case needs two tiles to share a feature, one still streaming, and a camera change or an eviction between two of its batches. The case depends on what arrives between two batches of a tile, so no walkthrough row can be written that meets it reliably.
```
**R3 NEW**
```
- **Operator:** no new walkthrough row. A lost row needs two tiles to share a feature, one still streaming, and a camera change or an eviction between two of its batches. That depends on what arrives between two batches of a tile, so no walkthrough row can be written that meets it reliably. The "not loaded" sentence going when a fill starts is within ordinary reach, and row L5 of `frontends/shell/MANUAL-WALKTHROUGH.md` already expects no status text during the fill it watches.
```
**R4 OLD**
```
8. **C8, no "not loaded" through a fill.** A standing "not loaded" sentence goes when a plan leaves tiles to fetch, whatever its cause. *Falsified by* S6, at the status line after its first small camera change. *Not covered by a test:* the other causes, which reach the same code line.
```
**R4 NEW**
```
8. **C8, no "not loaded" through a fill.** A standing "not loaded" sentence goes when a plan leaves tiles to fetch, whatever its cause. *Falsified by* S6 for a lost row and by S10 for a refused tile, each at the status line after its first small camera change. *Not covered by a test:* the other causes, which reach the same code line.
```
**R5 OLD**
```
  - Expected: the complete sentence; ids 1, 2, 3, 5 (16 vertices); no over-budget event.
```
**R5 NEW**
```
  - Expected: the complete sentence; ids 1, 2, 3, 5 (16 vertices); no over-budget event.
- **S10**, "lost rows, another cause: a not loaded sentence raised by a refused tile goes when a fill starts".
  - In the first plan the mocked query for T is refused once, with a code the manager does not ask again for. Every other tile completes with no batch. Expected: the "not loaded" sentence; T not resident; one query for T.
  - One small camera change. Expected: two queries for T, and the status line shows nothing while T is fetched.
  - T sends [2, 3] and completes. Expected: the complete sentence; ids 1, 2, 3; no over-budget event.
```
**R6 OLD**
```
| M8 | the `settled-partial` branch of `emitResidencyStatus` sets the flag to false, as on the base | S6, at "the status line shows nothing while T is fetched again" |
```
**R6 NEW**
```
| M8 | the `settled-partial` branch of `emitResidencyStatus` sets the flag to false, as on the base | S6, at "the status line shows nothing while T is fetched again"; S10, at "the status line shows nothing while T is fetched" |
```
**R7 OLD**
```
Directly above each new `it(`, within 500 characters of its name: `// RECORDED MUTATION (M<n>, the lost-rows form, section 4.4): <the mutation in words>.` Later: `// OBSERVED AT <commit> (mutation M<n>): <the assertion as printed> Reverted after observing.` The comment names M1 for U1, S1, S2, S3 and S8; M6 for U2; M7 for U3; M5 for S4; M2 for S5; M8 for S6; M3 for S7; M4 for S9. `scripts/plan/verify-mutation.mjs` checks the names only; a run of it is not an observation of a mutation.
```
**R7 NEW**
```
Directly above each new `it(`, within 500 characters of its name: `// RECORDED MUTATION (M<n>, the lost-rows form, section 4.4): <the mutation in words>.` Later: `// OBSERVED AT <commit> (mutation M<n>): <the assertion as printed> Reverted after observing.` The comment names M1 for U1, S1, S2, S3 and S8; M6 for U2; M7 for U3; M5 for S4; M2 for S5; M8 for S6 and S10; M3 for S7; M4 for S9. `scripts/plan/verify-mutation.mjs` checks the names only; a run of it is not an observation of a mutation.
```
**R8 OLD**
```
- **R1, red on the base.** All test changes, the three product files at `<base>`. Predicted to fail exactly: U1, U2, U3, S1, S2, S3, S5, S6, S7, S8, S9. S4 passes.
```
**R8 NEW**
```
- **R1, red on the base.** All test changes, the three product files at `<base>`. Predicted to fail exactly: U1, U2, U3, S1, S2, S3, S5, S6, S7, S8, S9, S10. S4 passes. S6 fails at its first status words; S10 is the one that fails on the base at the line of §2.3.
```
**R9 OLD**
```
| `frontends/shell/src/residency/candidateArmSession.lostRows.test.tsx` | 490 |
| **In all, 5 files** | **714** |
```
**R9 NEW**
```
| `frontends/shell/src/residency/candidateArmSession.lostRows.test.tsx` | 520 |
| **In all, 5 files** | **744** |
```
**R10 OLD**
```
- An overrun is recorded as class 8, with this section not edited. Past 750, stop.
```
**R10 NEW**
```
- An overrun is recorded as class 8, with this section not edited. Past 780, stop.
```

**The pairs check** (`q-05-pairs-check.mjs`, reading the pairs from `q-04-pairs.txt`)
```
R1: OLD stands 1 time(s) as whole lines, 1 line(s) -> 2
R2: OLD stands 1 time(s) as whole lines, 1 line(s) -> 1
R3: OLD stands 1 time(s) as whole lines, 1 line(s) -> 1
R4: OLD stands 1 time(s) as whole lines, 1 line(s) -> 1
R5: OLD stands 1 time(s) as whole lines, 1 line(s) -> 5
R6: OLD stands 1 time(s) as whole lines, 1 line(s) -> 1
R7: OLD stands 1 time(s) as whole lines, 1 line(s) -> 1
R8: OLD stands 1 time(s) as whole lines, 1 line(s) -> 1
R9: OLD stands 1 time(s) as whole lines, 2 line(s) -> 2
R10: OLD stands 1 time(s) as whole lines, 1 line(s) -> 1
10 of 10 stand once
set A as given: 29434 bytes; 70 + 40 + 24 + 90 + 490 = 714, stated 714 in 5 files, rows 5; tests 12; mutation rows 8
with R1 to R3: 30291 bytes; 70 + 40 + 24 + 90 + 490 = 714, stated 714 in 5 files, rows 5; tests 12; mutation rows 8
with R1 to R10: 31057 bytes; 70 + 40 + 24 + 90 + 520 = 744, stated 744 in 5 files, rows 5; tests 13; mutation rows 8
```
If a pair above and `D:/wt-data/bc-narrow-1222/t/q-04-pairs.txt` ever differ, the file is what was checked.

## Files read

**In `D:/wt-data/bc-narrow-1222/s`, whole:** `adv-24.md`, `form-bc-setA.md`, `paper-24.md`, `narrow-reviewer.md`, `n-03-model.mjs`, `n-05-cases.mjs`, `n-06-walks.mjs`, `n-07-rows.mjs`, `n-08-fill.mjs`, `n-09-over.mjs`, `n-10-owners.mjs`.

**In `D:/wt/read-main-b6050e8a`:**
- `frontends/shell/src/residency/candidateArmSession.ts`, whole.
- `residencyStatus.ts`, its first 445 lines.
- `tileViewportStreamManager.ts` and `tileResidentSet.ts`, the class code without comments.
- `WorkingCanvas.tsx` and `App.tsx`, by search.
- `candidateArmSession.test.ts`: "test 5", the S-4 test, the two stale-clearing tests, and the start of the untiled-failure test.
- `candidateArmSession.refusal.test.ts`, by search; `candidateArmSession.realIngest.test.tsx`, whole.
- `frontends/shell/e2e/regression.mjs`, K7 and FIND'; the other e2e files by a search for the status line only.
- `frontends/shell/MANUAL-WALKTHROUGH.md` (rows L5, M15, M16), `KNOWN-LIMITATIONS.md` (items 6 to 10), `QUICKSTART.md` (one passage).
- `governance/PLAN.yaml`, one node by search.
- The two-leads tester report under `state/consults`, its first 170 lines and its C1 to C4 lines.

## Commands run

| Command | Printed |
|---|---|
| `mkdir` of the `t` folder; `ls` and `wc` of `s` | the listing |
| `git rev-parse HEAD` in the checkout | b6050e8a4a40f8c8022ddf5c2afba12b8f0bb22d |
| `git status --porcelain` there, at the start and after the last script | nothing; then a count of 0 |
| searches and prints of the files above | the lines used here |
| copy of `n-03`, `n-05`, `n-07` into `t`, with sha256 | the three copies equal their sources |
| `timeout 300 node q-01-cases.mjs` | steps 2 and 3; `orders: 34`; exit 0 |
| `timeout 300 node q-03-flag.mjs` | step 1; exit 0 |
| `timeout 300 node q-02-walks.mjs narrow 60000`, then `wide 60000` | step 5; exit 0 each |
| `timeout 300 node q-05-pairs-check.mjs` | above; exit 0 |
| `timeout 300 node q-06-s10.mjs` | step 4; exit 0 |

Each script ran once, in the foreground, and none was edited after its run. No build, test run, npm or cargo was used.

## What I did not read

- `form-bc-redraft.md`, the text before set A: listed only. So I did not compare set A with it line by line.
- The rest of the test files, and the e2e files beyond the parts named.
- The comments of `tileResidentSet.ts` and of `tileViewportStreamManager.ts`.
- `release/v0.2`.

## Departures from the brief:

- `form-bc-redraft.md` was on the reading list and was not read, as said above.
- I added two things: the walks without the line, for comparison, and the state search of step 1.
- In `q-01`, S10's small camera change moves to T's own view. Pair R5 keeps the first plan's view, and `q-06` is the run of the pair as written.
- My context was summarised between the reading and the model runs. The reading results come from my notes of that reading, and I give no printed lines for the early searches. All script output was printed after it.
- I kept no clock from the start, so I cannot confirm the 40 minutes. The last script had finished by 16:52:07Z.

REPORT PATH: state/consults/gates/2026-12-22-leads-b-and-c-the-changed-tests-of-set-a-short-read-reviewer.md
No call was refused.

---

*Custodian's filing note (2026-12-22): the reviewer's short read of the changed tests of set A, as it arrived, its lines without the two-space indent the message frame adds (21587 bytes, sha256 f1742dff0257bc13a7d81b8c520d3abc98c1922ff8a138791dd6c3a30c1009db). The text it read is the redrafted form filed as a draft in ledger 1222g with the twenty-nine pairs of set A applied by script (29434 bytes, sha256 a3e293d598d59ff15e6a80bec7ed0ddce8a3ca55372c44540b677b5ed95e0e55); the pairs are in the architect's paper filed in ledger 1222h. The custodian checked by script that each of the ten places its pairs name is found once in that text, and applied them: with the first three 30291 bytes, sha256 883420a5ecd06efbaa49a8c2a73bc3ac7614a7f55ded708677e974e6979db6b1; with all ten 31057 bytes, sha256 707fd15638ce6b67533c4e1832a9ca33f578166b589c8e4b101369f437fb9731.*
