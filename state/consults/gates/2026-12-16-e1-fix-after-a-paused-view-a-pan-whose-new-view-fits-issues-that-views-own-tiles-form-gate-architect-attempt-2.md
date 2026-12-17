VERDICT: PASS WITH NOTES — detached @ 03808afb9ec14397ba26c4336651f2d465bc4c94, form 03808afb: Amendment 1 meets every attempt-1 finding and holds against the code; one Documentation finding, words only, must be fixed before merge (the amendment's opening says every New is byte-copied, which is untrue for item 21); attempt-1 findings met 5 of 5; posture (a) changes nothing (b) changes nothing (c) changes nothing

I read everything at D:/wt/read-e1gate2-1216 (detached at 03808afb). I ran no command and only used Grep and Read. Everything below is paraphrase unless it is marked verbatim. Under AUTONOMY §22 the three verdicts are: Correctness none; Evidence none; Documentation one finding (D-1), must be fixed before merge.

## Check 1: my attempt-1 findings
- **E-1 (the first-look test's printed failure under M1 and R2): met, by entries 1, 2 and 3.** These carry the advisor's words (ADV-2026-12-16-38 item 2), not mine. I checked them against the code:
  - `startedHandles` in the first-look describe maps every `startStreamMock` call to its `ticketHandle`.
  - `openFirstLook` starts `sh_1`.
  - At 0.95 × `MAX_RESIDENT_VERTICES` there is no headroom, so `TileViewportStreamManager.onCameraChange` skips every candidate at its skip line, and the drain in `setOverBudget(false)` finds an empty queue.
  - So the received list is `sh_1` alone. Under the F-1 control the re-plan runs with the flag still set and hits the same skip, so "received as M1 states" holds.
- **D-1 (the over-budget sentence "as they do today"): met, by entry 4.**
- **D-2 (which call clears the flag): met, by entry 6.**
- **D-3 (the reading of ADV-33 item 1): met, by entry 5.** It enters ADV-2026-12-16-38 item 4's first reading. ADV-33 item 1's last sentence was checked by Grep.
- **D-4 (F6 too narrow): met, by entry 7.**
- **N-1 (release/v0.2, which I could not read at attempt 1):** settled by entry 20 on the reviewer's read at 25ab5a28 (its Check 5). I cannot recheck it without git.

## Check 2: each entry of Amendment 1
- **Every Old is found once.** I searched with Grep, using each Old as written (regex-escaped), in the body above §10. Each Old occurs exactly once there, plus once in the amendment's own quotation of it. This holds for all 22 entries that carry an Old, items 21 and 22 included.
  - The body is append-only. Without git I cannot prove it is byte-identical to the body at 99db4714. Every Old matches what attempt 1 and the reviewer cited at 99db4714.
- **Every New marked verbatim matches its source.** I matched each one by Grep against its source:
  - entry 1: the fence of ADV-38 item 2, whole line in both files;
  - entries 2 and 3: the reviewer gate's E-3;
  - entries 4, 6 and 7: my D-1, D-2 and D-4;
  - entry 8: E-1; entry 9: E-2; entries 12 and 13: E-5; entry 15: D-2; entry 16: D-3;
  - entry 22: the fence of ADV-42 item 4.
  - Entries 10, 11 and 14 are labelled as the reviewer's words with ADV-42 items 1 to 3 entered. They are not marked verbatim, and the custodian's note says so.
  - Entry 21 is the exception: see D-1 below.
- **Each New holds against the code, by symbol:**
  - **Entries 1 to 3:** as in check 1. The seam test's recorded observation in its comment is "expected +0 to be 3". In the F7 test the prune drops D, so the drain is empty.
  - **Entry 4:**
    - SR-A3 in `candidateArmSession.refusal.test.ts` still asserts `toBe(OVER_BUDGET)` after its pan. On that headroom route the sentence therefore stands today.
    - F9's line is in the seam build-worker report.
    - After the fix, case A sends `candidate-fill-progress`, which `nextResidencyStatus` reduces to null.
    - Case B is settled and replaced in the same `emitResidencyStatus` call. Case C sends nothing.
  - **Entry 6:** in `handleViewportChange`, `manager.setOverBudget(!fits, …)` comes after `const fits = …` and before `emitResidencyStatus()`.
  - **Entry 7:** `ingestAndMaybeEstablishFrame(INITIAL_TILE_KEY, …)` is called from the untiled sink. `WorkingCanvas.pushTileBatch` calls `ingestTileBatch`, which passes `incomingVertices: batch.totalVertices`.
  - **Entry 8:** the mutations touch only `candidateArmSession.ts`. With the fix committed, `git diff --exit-code HEAD -- …` exits 0 after a correct revert.
  - **Entry 9:** it only orders the runs. It is consistent with entry 8.
  - **Entry 10:** checked in `scripts/plan/verify-mutation.mjs` at this checkout:
    - `MUTATION_WINDOW` is 500;
    - `hasMutationMention` looks within 500 characters either side of each occurrence of the name;
    - `runVerifyMutation` diffs `<base>...HEAD` and reads the changed test file and the changed PREREGISTRATION files. This form is not in the diff.
    - The new `it(` lines are exactly the four tests named: the seam test (its `{ fails: true }` comes off), F7, first-look and the renamed test 5. The `it(` lines of tests 2 and 6 and of SR-A3 are unchanged.
    - "checks that and nothing more" matches the tool's own WHAT THIS DOES NOT GUARANTEE paragraph. Its commit is carried by the amendment's stated read commit (round 15 (c)).
    - Nothing calls a run an observation (round 25 item 2 (c)).
  - **Entries 11 to 13:**
    - `OK_INGEST` has `fitAnchor: null`. `ingestAndMaybeEstablishFrame` sets `latestUnionedExtent = outcome.fitAnchor`. So the `fitAnchor` clause from ADV-42 item 2 is needed for a frame, and it is present.
    - `onViewportChanged` is debounced by `VIEWPORT_QUERY_MIN_INTERVAL_MS`, which the test file already imports.
    - `"fine"` is 32 cells per axis (`TILE_GRID_DIMENSIONS`), so the box from -1 to 1 covers about 1,024 cells, more than 3 + 512 = 515.
    - The truncation sets `lastCoveringTruncated`, and `isFillComplete` then returns false. So the last terminal reads settled-partial and sends exactly one `candidate-within-budget` event with `settled: "partial"`. M2 (deleting the `settled === "settled-partial"` block) leaves 0 calls.
    - The old `expect(viewportQueryMock).not.toHaveBeenCalled()` is untrue for a fill, so dropping it is right.
  - **Entry 14:** the test file has no `tileResidentSet` import. `planTileEviction` is exported from `tileResidentSet.ts`. `MAX_QUEUED_TILES` is not yet in the `tileGridConstants` import, so §4's remaining clause stays true.
  - **Entry 15:** both comments it names exist: the block comment above the F1 close-out describe, and `makeCanvasNearCeiling`'s inline comment. Both say the default `true` is deliberate.
  - **Entries 16 and 22:** the row is now case A by construction: an unshown area means its tiles are untracked, so the re-plan tracks them and the clearing event is sent. The Watch line holds for any pan or zoom the row admits.
  - **Entries 17 to 20:** these are words and record only, and each holds.
  - **Entry 21:** consistent with entry 8. The base holds no fix, and R2 keeps the base.
- **Does any entry go beyond what it answers?** None changes §2.1, §7 or §8's bound.
  - Entry 4 changes the §2.2 account of what the user is told, and that change is the finding itself (ADV-38 item 3).
    - ADR-028 Amendment 2(c) and Amendment 4 item 1: **met.** A stale over-budget claim is cleared at the camera change that ends it. The mid-fill absence that follows carries no completeness claim, so reopen condition (2) is not engaged.
    - ADR-010: **met** (not engaged; it reduces staleness).
    - ADR-018: **met** (no entry touches cancellation).
    - docs/01 principles 7 and 8: **met.**
  - Entries 10, 11 and 13 add test lines. Entry 19 declares the expected overrun of the test file (about 330 against 300) without editing §7. That is round 25 item 2's class 8, to be recorded when it happens.
  - No entry is a scope addition on a standing rule (class 9). Entry 10 places records of mutations §4.5 already declared.

## Check 3: ADV-2026-12-16-42 items 1 to 4, as entered
- **Item 1:** in place in both spots, entry 10's New and entry 21. Entry 21 adds "R2 keeps the base", as the ruling says.
- **Item 2:** entry 11's New carries `{ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } }`, the draft's point-2 words.
- **Item 3:** entry 14's import line has no backslashes.
- **Item 4:** entry 22's Watch line is the same line as the ruling's fence. A Grep anchored to the whole line matched the form (in §10, Amendment 1, item 22) and the ruling (in its item 4 fence). Bytes after the end of the line, such as a CR, are not distinguishable by this Grep.

## Check 4: the form as amended, read whole once more
- No sentence is made untrue by an entry.
  - The table row for test 5 says "its assertions (…) are unchanged". Its parenthesis names only the event assertions, and those stay.
  - §4.1's "A helper inside the E-1 describe block may carry the shared steps" is permissive: the first-look test lives in another describe.
- The §5 predictions R1, R2, R3, M1, the F-1 control, M2 and M3 each hold by reading. Every invalidator stays checkable.
- Every §8 item, including item 3 as entry 15 amends it, can be enforced by reading the diff or by the runs.
- **F1 to F14 still hold where an entry rests on them, read again at 03808afb:**
  - F1: the order in `handleViewportChange`;
  - F2: the skip line in `onCameraChange`;
  - F4: `hasHeadroom`;
  - F6: as amended by entry 7;
  - F9: the build-worker line;
  - F12: the type comment and reducer for `candidate-fill-progress`;
  - F14: SR-A3's line.
- **Note, not a finding:** Amendment 1 names none of the template's amendment classes. No entry is a class 8 or class 9 event, and the record cap spawns no clause for it.

## Check 5: posture
Posture (a): changes nothing. No entry touches a command, a file, the network, logging or a capability; docs/09's ground is not reached.
Posture (b): changes nothing. Tiles still go through the existing `viewportQuery` ticket and data-plane attach. ADR-019 is Proposed and binds nothing. ADR-020 is Accepted and is not touched.
Posture (c): changes nothing. `src-tauri` and `capabilities/` stay outside the four files (§2.7).

## Findings
**Correctness: none. Evidence: none.**

**D-1. Documentation. Must be fixed before merge. Words only. Not the human's wording. Does not block code.**
- Amendment 1's opening says every New is byte-copied from the source named. Entry 21's New is not.
  - It is §4.1's Old with the draft's point-1 span "OBSERVED AT the fix's commit id (40-hex)" put in place of "OBSERVED AT `<base>`".
  - That whole New occurs neither in ADV-2026-12-16-42 nor in the draft.
- The custodian's note after Amendment 1 corrects this for entries 10, 11 and 14 but leaves out entry 21.
- The form is append-only, so the fix is a further amendment. Its text, whole, for the advisor before any commit (ADV-2026-11-27-10 item 2); which class it takes is for the advisor:

> ### Amendment 2 (record correction)
> Amendment 1's sentence "Each New is byte-copied from the source named." does not hold for item 21, whose New is §4.1's Old with the span "OBSERVED AT the fix's commit id (40-hex)" from the architect's draft point 1 (ADV-2026-12-16-42 item 1) in place of "OBSERVED AT `<base>`", nor for items 10, 11 and 14, as the custodian's note under Amendment 1 says. Item 21's New is composed, not a byte copy.

- I checked the Old it quotes: it occurs once in the form (in the opening paragraph of Amendment 1).

**N-1. Not a finding.** In entry 11, "`getResidentCounts` returns 7 features well under `MAX_RESIDENT_VERTICES * 0.9`" reads as 7 features with vertices well under 0.9 × the limit. Any such vertex value gives within-budget with headroom, so no fix is needed.

## Files read (at D:/wt/read-e1gate2-1216)
- **Whole:**
  - governance/forms/frontends/E-1-FIX-A-PAN-AFTER-A-PAUSED-VIEW-ISSUES-THE-NEW-VIEWS-TILES-PREREGISTRATION.md
  - state/consults/gates/2026-12-16-e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles-form-gate-architect.md
  - state/consults/gates/2026-12-16-e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles-form-gate-reviewer.md (the source of the entries' News)
  - ADV-2026-12-16-38 and ADV-2026-12-16-42 under state/directives
  - state/drafts/2026-12-16-e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles-amendment-1-architect.md
- **In part:**
  - ADV-2026-12-16-33: item 1, by Grep.
  - docs/PREREGISTRATION-TEMPLATE.md: the amendment classes, the round 12, 14 and 15 paragraphs, and the Round 25 additions.
  - docs/01_Principles.md: the 8 principles and the derived rules.
  - docs/adr/ADR-028: Amendments 2 and 4, and its Status.
  - docs/adr/ADR-010, ADR-018, ADR-019 and ADR-020: Status lines and the first lines of each Context section.
  - state/consults/gates/2026-12-16-e1-a-pan-after-a-paused-view-leaves-the-new-views-tiles-waiting-build-worker-report.md: the F9 line, by Grep.
  - frontends/shell/src/residency/candidateArmSession.ts: `handleViewportChange` whole; `isFillComplete`; `currentSettledState`; `emitResidencyStatus` through its settled-partial block; the untiled sink's terminal blocks; Greps for `debounce(`, `lastCoveringTruncated`, `INITIAL_TILE_KEY`, `establishFrameFromExtent` and `latestUnionedExtent`.
  - frontends/shell/src/residency/candidateArmSession.test.ts: imports, `OK_INGEST`, `fakeCanvas`, `lastSink`; the F1 close-out comment and describe whole; the first-look describe's helpers; the E-1 describe whole; the describe outline.
  - frontends/shell/src/residency/candidateArmSession.refusal.test.ts: from SR-A1's tail through SR-A3.
  - By Grep:
    - streaming/tileViewportStreamManager.ts: the skip line, `setOverBudget`, `drainQueueIfRoom`;
    - residency/residencyStatus.ts: `candidate-fill-progress`;
    - canvas/tileGridConstants.ts: the constants and levels;
    - canvas/tileResidentSet.ts: the `planTileEviction` export;
    - canvas/tileIngest.ts: `ingestTileBatch`, `incomingVertices` and `INITIAL_TILE_KEY`;
    - canvas/WorkingCanvas.tsx: the `ingestTileBatch` call, `incomingVertices: 0` and the return of `applyTileViewportContext`.
  - scripts/plan/verify-mutation.mjs: its header, and `hasMutationMention` through `main`.
- **Named by the brief but not read, with why:**
  - docs/09: no entry touches anything it covers.
  - ADR-019 and ADR-020 beyond Status and Context openings: no entry touches admission.
  - ADR-010 and ADR-018 bodies: no entry touches frames or cancellation.
  - governance/AUTONOMY.md §21a to §21c: no entry changes the gate route or the counting rule; §7's own command governs.
  - The other rulings attempt 1 read: only ADV-23 item 6 and ADV-33 item 1 bear on an entry, and ADV-38 items 3 and 4 rule on both.
  - `release/v0.2`: I have no git.

REPORT PATH: state/consults/gates/2026-12-16-e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles-form-gate-architect-attempt-2.md
No call was refused.
