VERDICT: FAIL — lost rows at bed07fd1f; constitution kept; ADR-028 kept; the note 24 of 27 hold, 1 untrue, 2 cannot say; sights clear; §2 holds; a false complete by reading none; the four words of §9 said; posture (a) changes nothing (b) changes nothing (c) changes nothing; ADRs hold (one sentence of this note excepted); new ADR none
Reviewed: cut/a-tile-that-loses-rows-reads-incomplete @ bed07fd1f286ae8adca07930bd3ce436e4f50d53, range from b5c0c7c9dab386e415b81835494516b2bfee50f4.

**The FAIL is on words only.** One sentence of the note for ADR-028, in "What is left", is untrue in an ordinary case. Finding 1 gives replacement words. No code, test or string needs to change. The code's Correctness and Evidence are closed by my reading. Once the advisor rules on the sentence, I need no re-gate.

I ran nothing. Every run named here is the worker's or the tester's, from their reports. For files in the diff I read the diff plus the base text in main's checkout, because the reviewer changes the piece's checkout.

## 1. The constitution

- **docs/01 principle 7 (async by default): kept.** There is no new wait. A lost row costs at most one ask per tile per camera change (`TileViewportStreamManager.onCameraChange`).
  - A lost row alone no longer sets the over-budget flag (`WorkingCanvas.applyTileViewportContext`), so it no longer holds the queue.
- **docs/01 principle 8 (no black boxes): kept, and better served.** The complete sentence no longer stands over a row the session knows it lost.
- **docs/02: kept.** The code is in the shell only, with no control-plane, data-plane or MCP surface. The new method `isTileCutShort` has a product caller, the latch. `isTilePartial` keeps one, `isTileComplete`.
- **ADR-006: class 1.** `lostIds` is derived state and is dropped with the tile or with `clear`. Nothing is called undoable.
- **ADR-010:**
  - Rule 5 (derived state; staleness signalled): kept. The "not loaded" sentence no longer outlives a plan that leaves tiles to fetch. The gap through a drag and its 120 ms debounce remains, and §2.5 names it.
  - Rule 6: no ceiling changes.
  - Rule 7: no error path changes.

No violation.

## 2. ADR-028, clause by clause

| Clause | At HEAD |
|---|---|
| Decision items 2 and 3 | Kept. Eviction order and de-duplication by id are untouched. |
| Clarification 2 (partiality durable, re-requestable) | Kept better. The clean end no longer erases a loss (`markTileComplete` clears `partial` alone; U1, U2). |
| Clarification 3 and Amendment 3 (a tile meeting the view is protected; a protected suppressor stays, partial) | Kept better, now on a supersede too (`WorkingCanvas.clearTile`; S5, S7). "Partial" is now read through `isTilePartial`. |
| Amendment 2(c) (a claim does not outlive its premise) | Kept better, for the complete and the "not loaded" sentences (S6, S10). |
| Amendment 3, consequence 5 | Kept. The note declares the change. |
| Amendment 4 (generation scope) | Unchanged. `clear` drops every entry with its `lostIds`. |
| Note of 2026-09-09 | Unchanged. The latch still reads the round's membership. |
| Note of 2026-09-13 | Narrowed, and the note says so. That note rests on the human's ruling in entry 76. ADV-2026-12-22-31 item 4 has the day's entry name the change to the human. |

**Amendment 2's reopen condition 2 stands answered** for the two causes the note names. A stream that fails part way is a third route to an untrue complete sentence. It belongs to lead A, and both the note and §2.5 say it is open.

## 3. The note

By eye, the appended text equals the fence of ADV-2026-12-22-33 item 2. I cannot hash. The diff adds lines only.

| # | Clause (paraphrase) | Result | Under it |
|---|---|---|---|
| 1 | Heading line: appended, nothing above edited | holds | the diff |
| 2 | Trigger: reopen condition 2 is met | holds | S1, S3 red on the base (worker's R1) |
| 3 | The probe's cases B1g and C1 showed it | cannot say | The probe's report was not on my list. R1 supports the substance. |
| 4 | How the probe ran; not the app | cannot say | same |
| 5 | Two causes | holds | base `markTileComplete`; base `clearTile` with no protection |
| 6 | This piece answers both | holds | `lostIds`; `clearTile`'s predicate |
| 7 | Completeness: incomplete while the row is not resident | holds | `isTilePartial`; U1, U3 |
| 8 | It keeps the ids it lost | holds | `evictTile`, protected branch |
| 9 | Back by any tile; lost again if that tile goes | holds | `knownIds` read at the call; U3, S9 |
| 10 | The clean end alone does not complete it | holds | `markTileComplete`; U1, S1 |
| 11 | Asked for again as any incomplete tile | holds | the manager's `isTileResident` accessor; S6 |
| 12 | Protection: a suppressor the last plan protects is kept, with its loss | holds | `clearTile`, `evictTile`; S5, S7, M2 |
| 13 | The superseded tile always goes | holds | the predicate excepts `tileKey`; S4, M5 |
| 14 | The latch: what the 2026-09-13 note says | holds | that note |
| 15 | It now counts trimmed or stopped tiles in the membership | holds | `isTileCutShort` through `anyPartialInView` |
| 16 | A lost row alone is not counted | holds | S7, M3 |
| 17 | Left: on a supersede the protection is the last plan's view | holds | `currentViewportTileKeysRef`, replaced only after the prune |
| 18 | **Left: a tile in the new view, outside the last, that shares a row with the superseded tile is let go whole** | **untrue** | `evictTile`, step (2). See below. |
| 19 | A failed stream is not answered here | holds | no such code in the diff |
| 20 | The failed-load sentence is not changed here | holds | the `settled-partial-failure` branch is unchanged |
| 21 | It is left to the other piece | holds | see below |
| 22 | Consequences: how such a view reads at rest | holds | S1, S2, S3, S5 |
| 23 | "Not loaded" is cleared, for every cause, when a plan leaves tiles to fetch | holds | one send site, one flag; S6, S10, M8 |
| 24 | Nothing takes its place until rest or another status | holds | `emitResidencyStatus` |
| 25 | Class 1; no wire change; no performance claim | holds | the diff |
| 26 | Later comparisons declare it | holds | Amendment 3, consequence 5 |
| 27 | Reopen: three conditions | holds | None is met by reading. |

**Clause 18, why it is untrue.**
- `evictTile` lets go only the *suppressors* of rows the superseded tile owned. A tile that shares a row but *owns* it stays whole.
- Ordinary use reaches this:
  1. Tile B loads and owns the shared row.
  2. The user pans to a view with A and without B. A starts to stream and gives the row up to B.
  3. The user pans back before A finishes. B is in the new view and outside the last one, and shares a row with A.
- At the prune `evictTile(A)` removes only A's own suppressor record. B stays resident and complete, and is not a candidate.
- The clause overstates what is left. The user sees better than it says.
- No test reaches this clause in either direction. The worker's table names S5 and M5 for it, and they do not reach it.
- My own two earlier gates counted no untrue clause here. That was wrong.

**Another piece's work, on the day of the merge.** Clauses 19 to 21 are true of this branch whether lead A merges before or after. They say what is not done here and to whom it is left. They do not say the other piece has done it.

## 4. §8, sight by sight

1. **Clear.** One non-comment line pair in `candidateArmSession.ts`. None of the named files is in the diff.
2. **Clear.** No string and no code that builds a line changes.
3. **Clear.** The latch reads `isTileCutShort`.
4. **Clear.** The named tile is excepted, and is deleted before its cascade.
5. **Clear.** An id leaves `lostIds` only in `addBatch` for the delivering tile, with the entry in `evictTile`, or in `clear`. `isTilePartial` reads `knownIds` at the call.
6. **Clear.** `tileResidentSet.test.ts` has additions only, with no skip, todo or fails.
7. **Clear.** `isTileCutShort` has its caller. The signature of `clearTile` is unchanged.
8. **Clear.** The new file uses §3's mocks. It names `ingestTileBatch` and `TileResidentSet` only in its header comment.
9. **Clear.** Nothing of lead A, row 34 or `release/v0.2`.
10. **Clear.** The OBSERVED lines name mutations applied by hand at f9c9b747b. None calls a `verify-mutation` run an observation.

## 5. §2.1 to §2.3 against the code

**Every item of §2.1 to §2.3 is there, by symbol, and nothing else is.**

**Readers of the three predicates**

| Reader | Predicate | As §2 gives it |
|---|---|---|
| the session's `isFillComplete`, over the covering tiles | `isTileComplete` | yes |
| the manager's plan (`residency.isTileResident`) | `isTileComplete` | yes |
| the latch in `applyTileViewportContext` | `isTileCutShort` | yes |
| `isTileComplete` itself | `isTilePartial` | yes |
| the unrequested-tiles list and the ingest diagnostics | `isTileResident`, presence only | unaffected |

**A false complete: none found.**
- After every method, a row delivered for a resident tile and admitted past the trim is in one of three states: owned by that tile, given up with a suppressor record, or in its `lostIds`.
- Rows cut by the trim set the partial mark, and that stream's `allUntrimmed` is false, so its clean end does not clear the mark.
- An eviction inside an ingest runs before `addBatch`, so the same batch either wins the row back or leaves it lost.
- A tile in flight was in the last plan's view. The prune therefore protects it, and it can no longer be let go whole between two of its batches.
- A second loss while a refetch runs stays, because the clean end does not touch `lostIds`.
- The first look can hold `lostIds`. It is in no covering set and no membership, so it holds nothing back.

**Incomplete for ever: no route found beyond those the form names.** They are a view over budget without headroom, the queue's bound (both in C3), and a row the tile's own later stream never sends again (§2.5).

## 6. What the user is told

- **Complete becomes "not loaded"** where a covering tile's row is missing. The new sentence is true: the feature is not on the map, and the next camera change asks for it.
- **Over budget becomes "not loaded"** (or nothing, while tiles are fetched) where a lost row was the only cause. True.
- **Complete or over budget can become the failed-load sentence** where this plan also recorded a failure and a lost row now holds the fill incomplete (`settledState`). True, since a part did fail.
- **"Not loaded" becomes nothing** when a plan leaves tiles to fetch. An absence claims nothing.
- **"Filling stopped" cannot be cleared by the changed line.** `relinquishFill` sets the flag false and drops the plan in the same call, and the branch with the changed line needs a plan.
- **No sentence is shown at a moment when it is untrue and was not shown there before,** other than the "not loaded" sentence through a drag and its debounce, which §2.5 names.

In so many words, for §9:
- No word of a string changed.
- No code that builds a shown line changed.
- Every changed line of `candidateArmSession.ts` is a comment, but for the one code line §2.3 names.
- By that line, only the "not loaded" sentence goes at another moment than before.

## 7. The tests

- **U1 to U3 and S1 to S10 test what §1 may claim.** Each states its scene as assertions first. S8 asserts the count of 34 and checks missing rows after every event.
- **The mutations reach what they are said to reach.** By the worker's report all eight were red as named, with no extra failure. By reading, the places agree with §4.4.
- **M1 shows one thing more.** Its observed line in S3 is the over-budget sentence. So the latch still fires on the partial mark through `isTileCutShort`.
- **Not covered, and the form says so:** C1's list of uncovered cases, C8's other causes, and the removal line of `addBatch`.
- **Not covered, and the form does not say so:**
  - the case of clause 18, a suppressor in the new view and outside the last;
  - the first look as owner or suppressor of a lost row at a supersede.

Neither gap blocks. §1 claims neither.

## 8. The pieces behind this one

- **Lead A:** it must not use `markTilePartial` for a failed stream. `isTileCutShort` feeds the latch, so a failure would read as the render budget. It needs its own fact, read by `isTilePartial` only.
- **Lead A:** `standingWithinBudgetComplete` now covers two sentences under a name that says one. Clearing the failed-load sentence the same way changes the flag's line in the `settled-partial-failure` branch. That sentence is also sent directly from the untiled look's `onTerminal`, before any plan and without the flag.
- **Lead A:** a failed refetch must leave `lostIds` as they are.
- **Row 34, choice 1:** `clearTile` now keeps the first look (`INITIAL_TILE_KEY`) when the last plan protected it, and its `lostIds` have no reader. A rule that judges the look's own completeness must decide whether they count.
- **The covering fix's shell half:** nothing here makes it harder, as far as this code shows. I did not read its form.

## 9. Posture and the form's statements

Posture (a): changes nothing.
Posture (b): changes nothing.
Posture (c): changes nothing. The same commands are called; more tile queries can be sent.
Posture (d): reaches no integration binary. TypeScript in frontends/shell, and one ADR text.
ADRs: none needs a note beyond this one, an amendment or a new ADR. This note needs one sentence corrected before it lands.
Three rules: §2.8 holds at HEAD. By eye its three quotes match item 5 of the human's message of 2026-12-17.

## 10. Findings

**1. Correctness. Blocks, on words only.** `docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md`, the note of 2026-12-22, "What is left", second sentence.
- *Whose wording:* the advisor's, under the delegation of 2026-11-13, not the human's. ADR text is red-line, so the advisor rules on it before the merge request.
- *OLD, copied from the diff:*
```
A tile in the new view and outside the last one, which shares a row with the superseded tile, is let go whole and is a candidate in the same plan.
```
- *NEW, proposed:*
```
A suppressor in the new view and outside the last one is not protected: it is let go whole with the superseded tile, and is a candidate in the same plan.
```
- *Clause check:*
  - "suppressor": the note's own word under Protection, and the record `evictTile` reads (`suppressorsOf`).
  - "not protected": `clearTile` passes the last plan's protection, which does not hold it.
  - "let go whole with the superseded tile": `evictTile`'s unprotected branch adds it to `cascadeTiles` and evicts it.
  - "a candidate in the same plan": it is then absent, so `isTileComplete` is false when `onCameraChange` picks its candidates after the prune.
- The note's size and hash change with this. §0.1 and Amendment 1 name the old ones, so the closing amendment must name the new ones.

**Must be fixed before the merge; none blocks (all Documentation)**

**2.** `tileResidentSet.ts`, `evictTile`, the comment at step (2). It still says a protected suppressor is diverted into `markTilePartial`.
- OLD: `// A PROTECTED suppressor is diverted into `markTilePartial` instead of the cascade set (B1).`
- NEW: `// A PROTECTED suppressor is not put in the cascade set: the id goes into its `lostIds` (B1).`

**3.** `candidateArmSession.ts`, `emitResidencyStatus`, the comment on the structural invariant above the `candidate-fill-progress` send. It calls the complete reading the only way the flag becomes true. There are now two.
- OLD: `` `settled === "settled-complete"` (the ONLY way the flag is set `true`, just below) requires ``
- NEW: `` `"settled-complete"` or `"settled-partial"` (the only two readings that set the flag `true`, just below and in the branch above) requires ``
- *Check:* `settledState` returns either only when `hasPlanned` is true, so the comment's conclusion stands.

**4.** `WorkingCanvas.tsx`, the interface comment of `applyTileViewportContext`. It says the over-budget state stays true for as long as a covering tile "genuinely remains incomplete". A tile with only a lost row is incomplete and does not hold that state.
- OLD: `over-budget state stays true for as long as a covering tile genuinely remains incomplete, and`
- NEW: `over-budget state stays true for as long as a covering tile remains cut short, and`

**5.** §7's overrun. `candidateArmSession.lostRows.test.tsx` is 613 lines against its row of 520. The total is 716 of 744, under the stop at 780. §7 orders it recorded as class 8 with the section unedited. The form's §10 on main does not have it yet; the closing amendment must carry it.

**6.** The form's §2.5, fourth bullet, has the same loose words as clause 18. The form is append-only, so the closing amendment should point to the corrected sentence of the note.

**7.** Row L5 of `frontends/shell/MANUAL-WALKTHROUGH.md` still owes the correction that §2.4 leaves to the custodian. It is outside this diff.

Findings 2 to 4 are comment lines, and none is the human's wording. They add six changed lines at most, giving 722 of 744. The worker applies them with no re-gate, and the PR body lists them.

**Evidence and Architecture:** none.

## Files read

**D:/wt-data/bc-gate-1222**
- Whole: `a/diff.txt`, `a/numstat.txt`, `a/log.txt`; in `reports/`, the worker's report, the worker's last steps and the tester's report.

**D:/wt/bc-repair-1222/frontends/shell/src**
- Whole: `canvas/tileResidentSet.ts`, `canvas/tileIngest.ts`, `canvas/tileGrid.ts`, `streaming/tileViewportStreamManager.ts`, `residency/residencyStatus.ts`.
- In part: `residency/candidateArmSession.ts` (its first 719 lines).
- By search: `App.tsx`.
- `tileResidentSet.ts` and `candidateArmSession.ts` are in the diff. I read them in this checkout before moving to main's copy, and what I rest on is the diff.

**D:/wt/read-main-00a94080**
- Whole:
  - the form with Amendment 1; ADR-028; ADR-006; docs/01; docs/02;
  - the rulings ADV-2026-12-22-31 and -33; the human's message of 2026-12-17 on the design direction;
  - the architect's form gate; the architect's and the reviewer's narrow reads of the redraft; the reviewer's short read of set A.
- In part: `candidateArmSession.ts` (line 719 to the end), `WorkingCanvas.tsx` (the handle's interface, the pure functions, the refs, the tile methods), `tileResidentSet.ts` (`addBatch` to `clear`).
- By search: ADR-010, docs/09, and the shell's product sources for the readers of the predicates.

**Not read**
- the reviewer's first form gate; the probe's report; ADR-019 and ADR-020 beyond their entries in docs/02;
- the forms of lead A, row 34 and the covering fix;
- the worker's logs; the e2e suites' bodies.

For ADR-010 rules 5 to 7 I rest on that search and on my form gate's reading. The search returned their numbering and later mentions, not every rule's full text.

REPORT PATH: state/consults/gates/2026-12-22-leads-b-and-c-build-gate-architect.md

No call was refused.

---

*Filed by the custodian on 2026-12-22 as it arrived, its lines without the two-space indent the message frame adds (18955 bytes, sha256 fefbccaf8ed8d32282d678c1ea42255f5f373690ffdb5d765149ef0461dee205). The architect wrote no file. The FAIL is on one sentence of the note for ADR-028, the advisor's words; the code holds by this reading. The custodian read the eviction code at the head and found the same.*
