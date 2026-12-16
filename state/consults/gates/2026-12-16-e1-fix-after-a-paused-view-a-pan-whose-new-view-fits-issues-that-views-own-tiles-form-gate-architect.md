VERDICT: FAIL — form 99db4714 (<detached> @ 99db471404f039f633aedefb0278ca0238cce78b): one Evidence finding, words only, a prediction that the first-look test cannot print as written; the fix itself is sound against the constitution; facts true 14 of 14; posture (a) unchanged (b) unchanged (c) unchanged

The form fails on one Evidence finding, E-1, and only on its words. Under governance/AUTONOMY.md §31 the worker can apply my New words in E-1 without a re-gate, because they are not the human's wording. They go to the advisor before any commit (ADV-2026-11-27-10 item 2). All of this was read at D:/wt/read-e1gate-1216, at 99db471404f039f633aedefb0278ca0238cce78b. Everything below is paraphrase unless marked verbatim.

## Check 1: facts F1 to F14

- **F1: true.** `candidateArmSession.ts`, `handleViewportChange`. The order matches steps 1 to 7. The relinquish clear and the first-look-failure clear each send `{ kind: "candidate-fill-progress" }`.
- **F2: true.** `tileViewportStreamManager.ts`, `onCameraChange`.
  - `latestMembership` is set before the prune.
  - The prune drops queued and issuing tiles silently, and cancels in-flight tiles through `cancelTileStream(…, true)`.
  - Then come the drain, the candidates, the capacity truncation (which sets `coveringTruncated`), a single computation of `headroomDespiteOverBudget`, and the skip line, which is verbatim as quoted.
- **F3: true.** `setOverBudget` and `drainQueueIfRoom`. The drain is bounded by free slots and does not plan.
- **F4: true.** `hasHeadroom` holds while resident vertices are below `HEADROOM_REFETCH_FRACTION * MAX_RESIDENT_VERTICES`, and the manager is wired with it as `residency.hasHeadroom`.
- **F5: true.** I read it again at 99db4714, as ADV-2026-12-16-30 item 5 orders.
  - `WorkingCanvas.tsx`, `applyTileViewportContext`, passes `incomingVertices: 0` and returns `!plan.overBudget && !anyPartialInViewNow`.
  - `tileResidentSet.ts`, `planTileEviction`, returns `{evict:[],overBudget:false}` while the total is within the limit.
- **F6: true, with one nuance.** I read it again at 99db4714.
  - `tileIngest.ts`, `ingestTileBatch`, passes `incomingVertices: batch.totalVertices` with the view membership protected, and evicts farthest first.
  - The nuance: batches from the untiled look also go through this same ingest, under `INITIAL_TILE_KEY`, not only "the batch of an issued tile". This is D-4.
- **F7: true.** The session's `onTileSuperseded` calls `clearTile` unless the key is in `budgetCancelledTileKeys`. `cancelTileStream` calls it inside the prune, before `headroomDespiteOverBudget` is computed.
- **F8: true by reading.**
  - `ingestAndMaybeEstablishFrame` raises the flag on any batch over the budget, `INITIAL_TILE_KEY` included.
  - At the Completed terminal of the untiled look, `handleViewportChange(box)` runs if no plan has run yet.
  - `anyPartialInView` is computed only over viewport keys.
- **F9: true.**
  - The recorded line is in `state/consults/gates/2026-12-16-e1-a-pan-after-a-paused-view-leaves-the-new-views-tiles-waiting-build-worker-report.md`, found by searching for the whole line.
  - `residencyStatusText` renders that event as `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT`.
- **F10: true.** `emitResidencyStatus`, `settledState` and `nextResidencyStatus`. The over-budget branch resets `standingWithinBudgetComplete`.
- **F11: true.**
  - The seam test in `candidateArmSession.test.ts`, "E-1: after a paused over-budget view, …", carries `{ fails: true }`.
  - In `tileViewportStreamManager.test.ts`, "clearing overBudget resumes issuance on the next camera change" calls `setOverBudget(false)` before `onCameraChange`.
- **F12: true.** There are three senders. The comment on `ResidencyStatusEvent` names two of them and does not claim they are the only ones.
- **F13: true.**
  - In product code the flag is cleared only by `setOverBudget(!fits, …)` in `handleViewportChange`, plus the manager's `clearAll` when `reissueUnrestricted` runs it.
  - In `App.tsx`, `reissue` is called from the first look, from `issueQueryRef` (Apply and Clear) and from the Colour-by refill.
- **F14: true.**
  - In `candidateArmSession.refusal.test.ts`, SR-A3's assertion after the pan matches the form's text byte for byte.
  - The test's `fakeCanvas` reports 30 resident vertices, has no `shownViewportBbox`, and its `applyTileViewportContext` returns true. So the plan runs under the flag, issues the tile because there is headroom, and then the flag clears.

## Check 2: the constitution

- **ADR-010: met (not engaged).** The change touches no render frame, origin or boundary, and adds no coordinate path. Tile keys stay inside the shell.
- **ADR-018: met.**
  - Tiles that the re-plan issues are tracked by the manager. `relinquishFill` reaches them through `relinquishOutstanding`, which cancels in-flight tiles through `skpCancel` and drops queued and issuing ones.
  - `syncScanLiveness()` runs after the block, while `trackedTileCount > 0`, so the scan stays live.
- **ADR-028: met.**
  - Amendment 2 (quiescence): `settledState` is unchanged, and the re-plan leaves tiles tracked, so nothing reads as settled.
  - Amendment 3 (protection): the re-plan has the same membership, so its prune cancels nothing.
  - Amendment 4 (within one generation): the call is synchronous and uses the same `currentFilter`, so it never crosses a generation boundary.
- **docs/01, principle 7 (never block the canvas): met.**
  - The second plan is synchronous and bounded by `MAX_COVERING_TILES`, `MAX_IN_FLIGHT_TILE_STREAMS` and `MAX_QUEUED_TILES`.
  - It doubles the cover work, but only on a change where `plannedUnderFlag && fits` holds. The form makes no performance claim.
- **docs/02, docs/10 and ADR-006: met.** No SKP or MCP surface changes, and no wire. The state is class 1.
- **Truncation (by reading, met).** The second plan sees the same cover and the same capacity (the prune already dropped the out-of-view queued tiles), so `coveringTruncated` agrees with the first plan. That makes §2.1 (c), where the first plan's fields stand, consistent.

## Check 3: the rulings

- **ADV-2026-12-16-33**
  - Item 1: met under one reading; a second reading goes to the advisor (D-3).
  - Item 2: met (§4.2b, §7; four files).
  - Item 3: met (§8 item 9).
  - Item 4: met. The fence in §2.2 matches the ruling's fence by reading. I ran no script, so I did not recompute the 818-byte count or the hash.
  - Item 5: met (§0 header, §10 empty).
- **ADV-2026-12-16-31**
  - Item 1, as replaced by ADV-33 item 4: met. The build reviewer's signing is set in §9.
  - Item 2: met (§2.3).
  - Item 3: met (§7, 362 lines over 4 files).
- **ADV-2026-12-16-30**
  - Item 1: met. Only the assertion after the pan and its trailing comment change, the name stays, "the node's notes" is kept, the reason is given, and the line of record is the custodian's.
  - Item 2: met (§2.2, §2.7, §8 items 6 and 7, §9).
  - Item 5, which the brief did not list but which orders this gate: F5 and F6 were read again and are true (above). Whether `origin/release/v0.2` still holds the same order I **cannot say**: the brief allows me no git, and that branch is not in the checkout.
- **ADV-2026-12-16-23**
  - Item 1: met (§2.1).
  - Item 2: met (§2.1 (e), §1, §4.1, and the walkthrough watch line in §9).
  - Item 3: met (test 5 in §4.2).
  - Item 4: met (§4.3b, §2.4).
  - Item 5: met (§2.2).
  - Item 6: met as the form restates it. But the ruled list's "as they do today" is untrue for one route of case A (D-1, to the advisor).
  - Item 7: met.
  - Item 8: met (§2.5).
- **ADV-2026-12-16-15**
  - Item 3: met.
  - Item 4.1: met (§4.1, §8 item 1).
  - Item 4.2: met.
  - Item 4.3: met (tested, and one case declared).
  - Item 4.4: met, with the gap in D-1.
  - Items 4.5, 4.6 and 4.7: met.
  - Item 5: met as far as the form states.
- **ADV-2026-12-16-11 item 6:** met. The mark is removed in this piece.
- **ADV-2026-12-16-16**
  - Items 1 to 4: met (§2.4). C-3 is its own piece, and row 34 is left to C-3's fix form.
  - Item 8: met.
- **ADV-2026-12-06-02 item 5:** met (§2.2).

## Check 4: what the user is told (§2.2)

- **The new "Declared gap" line, clause by clause. All are true against the fix as §2.1 declares it.**
  - (i) "brings the view back within the render budget while an Apply's, Clear's or refill's first look is still streaming, and whose plan leaves no tile to fetch". This is case C. By F13, a plan runs during an untiled look only after a reissue, and "leaves no tile to fetch" means `trackedTileCount === 0` after the re-plan.
  - (ii) "stays up until the session next sends a status". In case C no clearing event is sent, and `emitResidencyStatus` reads not-settled because `untiledStreamHandle` is not null.
  - (iii) "sends `candidate-fill-progress` for the cleared budget flag only when its plan leaves tiles tracked". This is (e)'s condition.
  - (iv) The parenthetical: `relinquishClearPending` and `firstLookFailureStanding` each send, whatever the plan leaves.
  - (v) "`emitResidencyStatus` sends nothing within budget while that look runs". The status is not settled, and `standingWithinBudgetComplete` is false once an over-budget event has been sent.
  - (vi) The node `over-budget-sentence-stays-up-through-a-fill` exists in `governance/PLAN.yaml`.
- **Whether S-C2's old wording holds only for case C: right.** In case A, the clear of (e) now sends; in case B, the sentence is replaced in the same call. That leaves only case C, including its later-fill sub-case.
- **Strings and the code that builds a shown line: none changes.** §2.7 and §8 items 5 to 7 hold this.
- **Whether a status line becomes shown at a moment where it is untrue and was not shown before: no.** The only new event clears the line to null. The complete sentence can come one camera change earlier, and only when `isFillComplete` holds.
- **Gaps:**
  - On SR-A3's headroom route, the over-budget sentence now comes down at the pan where today it stands through the fill. That change in its moment of showing is missing from §2.2's list (D-1).
  - §2.2 also misplaces where the flag is cleared (D-2).

## Check 5: §2.3 to §2.7

- §2.3: the S3 nodes and the three cases are right by reading.
- §2.4: C-3 is kept apart in the code. Its fix is in `tileIngest.ts`, `ingestTileBatch`'s budget check, which is outside `handleViewportChange`.
- §2.5: the `release/v0.2` claim is bounded as the first draft's reading at 25ab5a28, and the form asks nothing of that branch.
- §2.6: holds. ADR-010 and ADR-028 are now checked (check 2 above).
- §2.7: holds.
  - The test file's new import, `planTileEviction`, is a product function already called by the canvas and by ingest.
  - No new export and no new `pub` item.

## Check 6: §4 to §8

- **The tests cover each §1 claim:**
  - claim 1: the seam test's issuance assertion;
  - claim 2: the one clearing assertion;
  - claim 3: the F7 test;
  - claim 4: the first-look test.
- **F-1 is taken.** The stub runs the real `planTileEviction`. With 0.95 × MAX resident and `incomingVertices: 0`, it evicts nothing, so a fix that only re-reads headroom fails.
- **The mutations would fail as predicted, by reading, with one exception.**
  - M1, the F-1 control, M2 and M3 fail in the tests the form names.
  - In the F7 test, the prune drops D silently and calls `clearTile` once, for B.
  - The exception is the first-look test's message under M1 and R2 (E-1).
- **The three unchanged tests stay green.** Their stubs return false: the re-emit test, `armOverBudgetThenReplan`, and the M1 test.
- **I checked the reopening test by reading.** It is not one of the six. Its third plan, with `mockReturnValueOnce(true)`, now re-plans and sends a fill-progress event. The test clears its mock before checkpoint 3, so it stays green, which fits R1's "nothing else fails".
- **R2's falsification is clear.** If the seam test passes at R2, the work stops and goes to the advisor.
- **§7:** 50 + 300 + 10 + 2 = 362 lines over 4 files. An overrun is recorded as class 8 without editing §7, and the stop is past 400. This meets Round 25 item 2.
- **§8:** a gate can enforce each of items 1 to 10, by diff read, grep, the F-1 control run, or a read of the block's condition.

## Check 7: posture

- **Posture (a), docs/09: changes nothing.** No new command, file access, network surface or capability.
- **Posture (b), ADR-019 and ADR-020: changes nothing.** I read only their Status lines. Tiles still go through the existing `viewportQuery` admission ticket and data-plane attach, bounded by `MAX_IN_FLIGHT_TILE_STREAMS`, and no origin changes.
- **Posture (c), the app's commands and `capabilities/`: changes nothing.** `src-tauri` is not in the diff (§2.7).

## Findings

None of the sentences below is the human's wording: they are form text written by the architect or the worker, or a restated advisor ruling.

**E-1. Evidence. Fix before code. Words only. Blocks.**

The first-look test's prediction under M1 and R2 does not fit its own assertion.
- In `candidateArmSession.test.ts`, the first-look test (§4.3b) asserts that `startedHandles()` contains `sh_t1` and `sh_t2`. It does not assert a count.
- Without the re-plan, the plan at the terminal skips every tile under the flag with no headroom. So the failure prints the handles received (only `sh_1`), not 0.
- As written, the worker would either observe a mismatch with the prediction, which reads as a stop, or record an observation the form did not predict.

The fix is §10 Amendment 1. Its text, whole:

> Amendment 1 (architect form gate, words only). The first-look test asserts handles, not a count, so its failure prints the handles received. In §4.5 M1, "Each of the three fails at its issuance message, with 0 received." reads "The seam test and the F7 test each fail at their issuance message, with 0 received; the first-look test fails at "the shown view's own tiles are issued at the terminal", with neither `sh_t1` nor `sh_t2` among the handles received." In §5 R2, "the seam test, the F7 test and the first-look test, each at its issuance message with 0 received;" reads "the seam test and the F7 test, each at its issuance message with 0 received, and the first-look test at "the shown view's own tiles are issued at the terminal", with neither `sh_t1` nor `sh_t2` among the handles received;".

Each Old is found once in the form. Checked against the code:
- The seam test's recorded observation at 48bd4cd3 reads "expected +0 to be 3".
- In the F7 test the prune drops D, `cancelTileStream`'s drain returns while the flag is set, and the clear finds an empty queue, so 0 calls are made.
- In the first-look test, `routeQueries` serves `sh_t1` and `sh_t2` only for tile queries, and none is made.

**D-1. Documentation. Goes to the advisor, because it is ADV-2026-12-16-23 item 6's own list. Must be fixed before merge. Words only.**

§2.2 says the over-budget sentences come down at that camera change "as they do today". That is untrue for case A's headroom route: today, by SR-A3's assertion after its pan, the over-budget sentence stands through the plan. After the fix it comes down at the pan. That is a change in the moment of showing which ADV-2026-12-16-15 item 4.4 asks to be listed. It is not an untrue showing, so the stop in ADV-2026-12-16-23 item 6 is not triggered.

Old (found once): "- The no-total over-budget sentence of `residencyStatusText`, `STALLED_SUFFIX` and `SETTLED_PARTIAL_SUFFIX` come down at that camera change, as they do today. Today they are replaced; after the fix they are cleared."

New: "- The no-total over-budget sentence of `residencyStatusText`, `STALLED_SUFFIX` and `SETTLED_PARTIAL_SUFFIX` come down at that camera change. Today, on E-1's route and the first-look route, they are replaced there; on a route whose plan issues under headroom (F14, as in SR-A3) the over-budget sentence stands through the fill. After the fix they are cleared at that camera change on each route of §2.3's case A; case B is unchanged, and case C is left (§2.3)."

Checked against the code:
- On E-1's route and the first-look route, a within-budget partial event is sent today (F9).
- On the headroom route, `emitResidencyStatus` sends nothing within budget while tiles are tracked (F14).
- In case A after the fix, (e) sends because `trackedTileCount > 0`.
- In case B the status is settled and replaced in the same call.
- In case C nothing is sent.

**D-2. Documentation. Must be fixed before merge. Words only.**

§2.2 says the block clears the flag. It is `setOverBudget(!fits, …)` that clears it, before the block. The block runs only because `fits` is true.

- Old (found once): "At that camera change, the block of §2.1 clears the flag, its re-plan leaves tiles tracked, and the session sends `candidate-fill-progress` once."
- New: "At that camera change, `manager.setOverBudget(!fits, …)` clears the flag, the block of §2.1 then re-plans and leaves tiles tracked, and the session sends `candidate-fill-progress` once."

**D-3. Goes to the advisor. No words from me.**

ADV-2026-12-16-33 item 1 ends by saying the test's comment is not reworded in this piece. §4.2b replaces SR-A3's trailing comment. Two readings are possible, and I do not choose between them:
- (i) The sentence covers the words "the node's notes" only. ADV-33 item 1 says ADV-30 item 1's order stands, and that order itself changes the trailing comment. On this reading the form meets the ruling.
- (ii) The sentence covers the whole comment. On this reading §4.2b does not meet it.

**D-4. Documentation. Must be fixed before merge. Words only.**

The last sentence of F6 is too narrow: batches from the untiled look under `INITIAL_TILE_KEY` reach `ingestTileBatch` too.
- Old (found once): "This happens only for the batch of an issued tile."
- New: "This happens only when a batch arrives: an issued tile's, or the untiled look's under `INITIAL_TILE_KEY`."
- Checked against the code: `tileIngest.ts`, `ingestTileBatch`, takes any `tileKey`, and its comment on `parseTileKey` names `INITIAL_TILE_KEY` reaching it.

**N-1. Not a finding.** Whether `origin/release/v0.2` still holds the order (ADV-2026-12-16-30 item 5) needs a reader with git.

## Files read (at D:/wt/read-e1gate-1216)

- **Read whole:**
  - The form: governance/forms/frontends/E-1-FIX-A-PAN-AFTER-A-PAUSED-VIEW-ISSUES-THE-NEW-VIEWS-TILES-PREREGISTRATION.md
  - The rulings under state/directives: ADV-2026-12-16-33, -31, -30, -23, -15, -11 and -16; ADV-2026-12-06-02; ADV-2026-12-12-14 and -13.
  - The constitution: docs/adr ADR-010, ADR-018 and ADR-028, and docs/01.
- **Read in part:**
  - ADV-2026-12-06-13: item 5, by search.
  - The two architect drafts, state/drafts/2026-12-16-e1-fix-full-form-with-adv-2026-12-16-33-entered-architect.md and state/drafts/2026-12-16-e1-fix-full-form-with-the-rulings-entered-architect.md: their open points and notes.
  - state/consults/gates/2026-12-16-e1-a-pan-after-a-paused-view-leaves-the-new-views-tiles-waiting-build-worker-report.md: the line F9 quotes.
  - docs/09, ADR-019 and ADR-020: headings and Status lines only.
  - governance/PLAN.yaml: the two node ids, by search.
- **Read before an earlier context compaction:**
  - The seam form, governance/forms/frontends/E-1-A-PAN-AFTER-A-PAUSED-VIEW-SEAM-TEST-PREREGISTRATION.md, with Amendment 1.
  - The seam reviewer's report (F-1) and the architect's C-3 reading. My notes do not keep their exact paths.
- **Code, under frontends/shell/src, read in part by symbol:**
  - residency/candidateArmSession.ts: `handleViewportChange`, `emitResidencyStatus`, `hasHeadroom` and the manager wiring, `onTileSuperseded`, `syncScanLiveness`, `relinquishFill`, `ingestAndMaybeEstablishFrame`, the untiled sink's terminal, `reissueUnrestricted`, `lastCoveringTruncated`.
  - streaming/tileViewportStreamManager.ts: `setOverBudget`, `onCameraChange` and its prune, `clearAll`, `drainQueueIfRoom`, `beginIssue`, `cancelTileStream`, and the truncation fields of `TilePlanOutcome`.
  - canvas/WorkingCanvas.tsx: `applyTileViewportContext`, `clearTile`, `clearAllTiles`.
  - canvas/tileResidentSet.ts: `planTileEviction`.
  - canvas/tileIngest.ts: the budget check of `ingestTileBatch`, by search.
  - residency/residencyStatus.ts: `ResidencyStatusEvent`, `nextResidencyStatus`, the block comment of `residencyStatusText`, `STALLED_SUFFIX`, `settledState`.
  - App.tsx: the callers of `reissue`.
- **Tests, under frontends/shell/src, read in part:**
  - residency/candidateArmSession.test.ts:
    - the six tests and `armOverBudgetThenReplan`;
    - the sticky-partial test;
    - the reopening test;
    - the stalled tests;
    - "a pan that never reached settled-complete …";
    - the first-look block's helpers;
    - the seam test's describe block.
  - residency/candidateArmSession.refusal.test.ts: from its header through SR-A4.
  - streaming/tileViewportStreamManager.test.ts: the "clearing overBudget …" test.
- **Named by the brief but not read:**
  - ADV-2026-12-06-14's filed copy: not found under state/directives by its name. I read its draft text, state/consults/2026-12-06-advisor-draft-adv-2026-12-06-14-for-the-humans-approval-on-all-the-strings-of-the-sitting-so-far-not-the-humans-words.md, items 6 to 8, by search.
  - `origin/release/v0.2`: no git under the brief.
- **Not read:**
  - docs/08: the form makes no claim against it.
  - AUTONOMY §21a to §21c and the template's full form: outside checks 1 to 7.
  - The G-ST form and the stream-refusal form: SR-A3's line of record is the custodian's.
  - tileGrid.ts: test 5's cover premise is asserted inside the test itself, so a wrong premise shows up as an R2 invalidator.

REPORT PATH: state/consults/gates/2026-12-16-e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles-form-gate-architect.md
No call was refused.
