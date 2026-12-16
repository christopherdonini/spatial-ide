E-1 FIX AMENDMENT 1: entered; read at f765ab6ea4e25deab4cef923741c2a6ce59644d3; changes 15; points opened 4; size estimate main test file 330 lines, four files 360 lines within 400

Entering the amendment opened four points (listed under item 3 below). They go to the advisor before the commit.

````
### Amendment 1 (2026-12-16, the architect's, under ADV-2026-12-16-38)

Entered under ADV-2026-12-16-38 items 2 to 7 and 9, read at main f765ab6ea4e25deab4cef923741c2a6ce59644d3. The sources are the two form gates' reports at attempt 1, `state/consults/gates/2026-12-16-e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles-form-gate-architect.md` (the architect gate) and `state/consults/gates/2026-12-16-e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles-form-gate-reviewer.md` (the reviewer gate), and ADV-2026-12-16-38. Each Old is byte-copied from this form's body above §10, and a search found each one there exactly once. Each New is byte-copied from the source named. None of these words is the human's.

1. **§4.5, M1, its last sentence** (ADV-2026-12-16-38 item 2). Old, verbatim, once:
```text
Each of the three fails at its issuance message, with 0 received.
```
New, verbatim, byte-copied from the fence of ADV-2026-12-16-38 item 2 (258 bytes, no final newline):
```text
The seam test and the F7 test each fail at their issuance message, with 0 received; the first-look test fails at "the shown view's own tiles are issued at the terminal", with `sh_1` and no tile handle among the handles received (neither `sh_t1` nor `sh_t2`).
```

2. **§4.5, F-1 CONTROL** (ADV-2026-12-16-38 item 2). Old, verbatim, once:
```text
Each of the three fails at its issuance message. Under
```
New, verbatim, byte-copied from the reviewer gate's E-3:
```text
Each of the three fails at its issuance message, received as M1 states. Under
```

3. **§5, R2, its first sub-bullet** (ADV-2026-12-16-38 item 2). Old, verbatim, once:
```text
each at its issuance message with 0 received;
```
New, verbatim, byte-copied from the reviewer gate's E-3:
```text
each at its issuance message, received as §4.5 M1 states;
```
The architect gate's own words for M1 and R2 are not entered.

4. **§2.2, the list of strings, its second bullet** (ADV-2026-12-16-38 item 3). Old, verbatim, once:
```text
- The no-total over-budget sentence of `residencyStatusText`, `STALLED_SUFFIX` and `SETTLED_PARTIAL_SUFFIX` come down at that camera change, as they do today. Today they are replaced; after the fix they are cleared.
```
New, verbatim, byte-copied from the architect gate's D-1:
```text
- The no-total over-budget sentence of `residencyStatusText`, `STALLED_SUFFIX` and `SETTLED_PARTIAL_SUFFIX` come down at that camera change. Today, on E-1's route and the first-look route, they are replaced there; on a route whose plan issues under headroom (F14, as in SR-A3) the over-budget sentence stands through the fill. After the fix they are cleared at that camera change on each route of §2.3's case A; case B is unchanged, and case C is left (§2.3).
```
This New replaces the clause of ADV-2026-12-16-23 item 6's list on the over-budget sentence and both suffixes; this form states that list in §2.2, under "The list of strings", and its other clauses stand.

5. **§4.2b** (ADV-2026-12-16-38 item 4). ADV-2026-12-16-33 item 1's last sentence is read as covering only the words "the node's notes", which are not reworded, so §4.2b's change to SR-A3's assertion after the pan and to its trailing comment stands as ADV-2026-12-16-30 item 1 orders.

6. **§2.2, "After the fix", its first bullet** (ADV-2026-12-16-38 item 5). Old, verbatim, once:
```text
At that camera change, the block of §2.1 clears the flag, its re-plan leaves tiles tracked, and the session sends `candidate-fill-progress` once.
```
New, verbatim, byte-copied from the architect gate's D-2:
```text
At that camera change, `manager.setOverBudget(!fits, …)` clears the flag, the block of §2.1 then re-plans and leaves tiles tracked, and the session sends `candidate-fill-progress` once.
```

7. **§0.4, F6, its last sentence** (ADV-2026-12-16-38 item 5). Old, verbatim, once:
```text
This happens only for the batch of an issued tile.
```
New, verbatim, byte-copied from the architect gate's D-4:
```text
This happens only when a batch arrives: an issued tile's, or the untiled look's under `INITIAL_TILE_KEY`.
```

8. **§5, the bullet "M1, the F-1 control, M2 and M3"** (ADV-2026-12-16-38 item 5). Old, verbatim, once:
```text
After each, the restore is checked: `git diff --exit-code <base> -- frontends/shell/src/residency/candidateArmSession.ts` exits 0.
```
New, verbatim, byte-copied from the reviewer gate's E-1:
```text
The fix is committed before the first mutation is applied. After each mutation, the restore is checked: `git diff --exit-code HEAD -- frontends/shell/src/residency/candidateArmSession.ts` exits 0. The gate checks the same at the head it reads.
```

9. **§5, Falsification** (ADV-2026-12-16-38 item 5). Old, verbatim, once:
```text
The work stops before any commit and goes to the advisor.
```
New, verbatim, byte-copied from the reviewer gate's E-2:
```text
R2 runs before any commit of the piece, and R1 after it. If R2's seam test passes, the work stops before any commit and goes to the advisor.
```
In this New, "and R1 after it" means after R2.

10. **§4.1, the paragraph after its list** (ADV-2026-12-16-38 item 5). Old, verbatim, once:
```text
The F7 test and the first-look test (§4.3, §4.3b) use the same stub rule and carry no status assertion.
```
New, verbatim, byte-copied from the reviewer gate's E-4:
```text
The F7 test and the first-look test (§4.3, §4.3b) use the same stub rule and carry no status assertion. The seam test, the F7 test, the first-look test and the renamed test 5 each carry, in a comment ending on the line directly above their `it(`, a RECORDED MUTATION naming the mutations of §4.5 that fail them, with OBSERVED AT `<base>` and the message as printed, so that the word "mutation" lies within 500 characters of each test's name; `node scripts/plan/verify-mutation.mjs --base <base> --head HEAD` checks that and nothing more.
```

11. **§4.2, test 5's new body, its first sub-bullet** (ADV-2026-12-16-38 item 5). Old, verbatim, once:
```text
The usual bootstrap runs, and `viewportQueryMock` resolves `sh_t<n>` for each call.
```
New, verbatim, byte-copied from the reviewer gate's E-5:
```text
The new describe builds its own canvas with `fakeCanvas` (within budget: `pushTileBatch` returns `OK_INGEST`, `applyTileViewportContext` returns `true`, `getResidentCounts` returns 7 features well under `MAX_RESIDENT_VERTICES * 0.9`, completeness by the `complete`-set idiom, a tile reading complete once its `Completed` terminal is delivered), so that truncation is the only cause of the partial reading. The usual bootstrap runs, and `viewportQueryMock` resolves `sh_t<n>` for each call.
```

12. **§4.2, test 5's new body, its second sub-bullet** (ADV-2026-12-16-38 item 5). Old, verbatim, once:
```text
One `onViewportChanged({ xmin: -1, ymin: -1, xmax: 1, ymax: 1 })` is made.
```
New, verbatim, byte-copied from the reviewer gate's E-5:
```text
One `onViewportChanged({ xmin: -1, ymin: -1, xmax: 1, ymax: 1 })` is made, and `await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS)` runs its plan.
```

13. **§4.2, test 5's new body, its fourth sub-bullet** (ADV-2026-12-16-38 item 5). Old, verbatim, once:
```text
Then the old test's assertions are made.
```
New, verbatim, byte-copied from the reviewer gate's E-5:
```text
`onResidencyStatusChange.mockClear()` is called before the last `Completed` terminal is delivered. Then the old test's assertions are made, except `expect(viewportQueryMock).not.toHaveBeenCalled()`, which is dropped (the fill issues the cover's first `MAX_IN_FLIGHT_TILE_STREAMS + MAX_QUEUED_TILES` tiles), and `trackedTileCount` 0 and `overBudget` false are asserted after the last terminal.
```

14. **§4, the paragraph under its heading** (ADV-2026-12-16-38 item 5). Old, verbatim, once:
```text
In the first, the import from `../canvas/tileResidentSet` gains `planTileEviction`, and
```
New, verbatim, byte-copied from the reviewer gate's D-1:
```text
In the first, a new import line `import { planTileEviction } from \"../canvas/tileResidentSet\";` is added (the file has none), and
```

15. **§8, item 3, its first sentence** (ADV-2026-12-16-38 item 5). Old, verbatim, once:
```text
Any of the six tests is removed or changed beyond §4.2.
```
New, verbatim, byte-copied from the reviewer gate's D-2:
```text
Any of the six tests is removed or changed beyond §4.2; the F1 close-out describe's top comment and `makeCanvasNearCeiling`'s comment may be corrected to say that tests 2 and 6 now force `false` at round 2 and that test 5 has moved, and nothing else in them changes.
```

16. **§9, Operator, the row** (ADV-2026-12-16-38 item 5). Old, verbatim, once:
```text
The row: from a view whose status line carries the paused suffix, pan to an area the map has not shown.
```
New, verbatim, byte-copied from the reviewer gate's D-3:
```text
The row: from a view whose status line carries the paused suffix, pan or zoom in to an area the map has not shown whose view fits within the render budget (after its fill, the status line carries no over-budget sentence).
```

17. **§5, the run of the two files** (ADV-2026-12-16-38 item 5; the reviewer gate's S-2). In R1, R2 and R3 the run is `npx vitest run src/residency/candidateArmSession.test.ts src/residency/candidateArmSession.refusal.test.ts`, run in `frontends/shell`.

18. **§9, Operator** (ADV-2026-12-16-38 item 6). The walkthrough row is the custodian's and is committed outside the piece's four files.

19. **§7** (ADV-2026-12-16-38 item 7). §7 is not edited. This is the architect's estimate, made by reading at f765ab6ea4e25deab4cef923741c2a6ce59644d3 with nothing run, and counting E-4's comments and E-5's own canvas: about 330 lines of §7's count for `candidateArmSession.test.ts`, which is past that file's 300, and about 360 for the four files, which is within 400.

20. **§2.5** (ADV-2026-12-16-38 item 9). The reviewer gate read `release/v0.2` at 25ab5a28 and found the same order and the same skip there. That settles the question the architect gate left open at attempt 1. Nothing of this goes into that branch.
````

**1. Clause checks.** Each New sentence that states a fact about the code, with what it rests on at f765ab6e.
- **Item 1** (the advisor's words for M1):
  - The seam test's received 0 rests on the test's own comment above its `it(` in `frontends/shell/src/residency/candidateArmSession.test.ts`, describe "E-1: a pan after a paused over-budget view", which records the observation "expected +0 to be 3".
  - The F7 test's received 0: without the re-plan, the prune drops D and the cleared flag's drain finds no queued tile in view (`TileViewportStreamManager.onCameraChange` and its skip line, `drainQueueIfRoom`).
  - The first-look test's received handles: the describe "the first look plans its shown view at its Completed terminal …" defines `startedHandles` as every `startStreamMock` call's `ticketHandle`. `routeQueries` mints `sh_1` for the untiled look. At 0.95·MAX no headroom holds (`hasHeadroom` in `candidateArmSession.ts`), so no tile query is made, and the received list is `sh_1` alone.
  - Size: I counted 258 bytes by reading. I could not recompute the sha256 the brief gives, febfc75c26c8618da4a0a512e67bef6c996b4e5b3d4af0acbe19bcc994d44054, because I ran nothing. The amendment states only the size, and the filing script should check the hash. The ruling file itself states neither size nor hash.
- **Items 2 and 3:** each follows from item 1. Under the F-1 control the re-plan runs under the flag with no headroom, the same skip.
- **Item 4:**
  - Today's replacement on E-1's route: F9's recorded line, and `residencyStatusText`.
  - The headroom route stands through the fill: in `candidateArmSession.refusal.test.ts`, SR-A3's assertion is `toBe(OVER_BUDGET)` after its pan.
  - After the fix, case A is cleared because §2.1 (e) sends `candidate-fill-progress` while `trackedTileCount > 0`, and `nextResidencyStatus` reduces it to null.
  - Case B is settled and replaced in the same `emitResidencyStatus` call.
  - In case C nothing is sent.
- **Item 6:** `handleViewportChange` holds `manager.setOverBudget(!fits, …)` after `const fits = …` and before the place where §2.1's block goes.
- **Item 7:**
  - `ingestTileBatch` (`tileIngest.ts`) takes any `tileKey` and hands `INITIAL_TILE_KEY` in `RESERVED_TILE_KEYS` to `planTileEviction`.
  - `ingestAndMaybeEstablishFrame` (`candidateArmSession.ts`) calls `canvas.pushTileBatch(tileKey, …)` for the untiled look under `INITIAL_TILE_KEY`.
  - "Only when a batch arrives" holds: the budget check runs inside ingest only.
- **Item 8:** the mutations change `candidateArmSession.ts` only. Once the fix is committed, `git diff --exit-code HEAD -- <that file>` exits 0 after a correct revert.
- **Item 10:**
  - In `scripts/plan/verify-mutation.mjs`, `MUTATION_WINDOW` is 500.
  - `hasMutationMention` looks for "mutation" within 500 characters either side of the name.
  - `runVerifyMutation` reads the diff `<base>...HEAD` and checks new `it(` lines against the test file and against PREREGISTRATION files the diff changes.
  - `main` sets `process.exitCode = 1` on any finding.
  - So "checks that and nothing more" holds.
  - Its "OBSERVED AT `<base>`" is point 1.
- **Items 11 to 13:**
  - `MAX_IN_FLIGHT_TILE_STREAMS` is 3 and `MAX_QUEUED_TILES` is 512 (`tileGridConstants.ts`). `MAX_COVERING_TILES` is 65,536, so a cover longer than 515 is not capped first.
  - The debounce is `VIEWPORT_QUERY_MIN_INTERVAL_MS`, and the file already advances by it before each plan.
  - "`pushTileBatch` returns `OK_INGEST`" fails against `OK_INGEST` (`fitAnchor: null`) and `establishFrameFromExtent`. This is point 2.
- **Item 14:**
  - `candidateArmSession.test.ts` has no `tileResidentSet` import; its imports run from vitest to `../skp/types`.
  - `planTileEviction` is exported from `tileResidentSet.ts`.
  - The New's backslashes are point 3.
- **Item 15:** the comment above the F1 close-out describe and `makeCanvasNearCeiling`'s comment both say that the default `applyTileViewportContext` (`() => true`) is deliberate.
- **Item 17:** `frontends/shell/package.json` has `"test": "vitest run"`, and both paths exist under `frontends/shell/src/residency`.

**2. Other sentences of the form that a change makes untrue:**
- §4.1, the comment spec of the seam test, "each with OBSERVED AT `<base>`". After item 8, the mutations are observed over the committed fix, not at `<base>`. This is point 1.
- §9, the Watch line, "goes at the pan … no second pan". After item 16 the row allows a zoom in. This is point 4.
- **Not untrue:**
  - §2.2's heading "The list of strings, as ADV-2026-12-16-23 item 6 reads it with item 2" is incomplete. Item 4's last sentence answers it.
  - §4.2's table row for test 5, "its assertions (…) are unchanged": its parenthesis names only the event assertions, and those stay.
  - §4.1, "A helper inside the E-1 describe block may carry the shared steps": the first-look test is in another describe and cannot reach such a helper, but the sentence says "may".

**3. Points opened:**
1. **OBSERVED AT `<base>`** (§4.1, and the New of item 10). Item 8 commits the fix before the first mutation, so each mutation is observed at the fix's commit plus the mutation, and `<base>` holds no fix. Proposed: "OBSERVED AT the fix's commit id (40-hex)" in both places. The advisor rules on this.
2. **E-5's canvas cannot reach a plan as worded** (item 11). `OK_INGEST` in the test file has `fitAnchor: null`. `ingestAndMaybeEstablishFrame` sets `latestUnionedExtent = outcome.fitAnchor`, and `establishFrameFromExtent` returns when the extent is null. So the bootstrap freezes no grid frame, `onViewportChanged` plans nothing, and the cover-length assertion has no cover. Every other within-budget canvas in the file returns `{ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } }`. Proposed words for that clause: "`pushTileBatch` returns `{ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } }`". This is a defect in words that ADV-2026-12-16-38 item 5 orders entered as given.
3. **The reviewer's D-1 New carries escaped quotes** (item 14). Byte-copied, the form names the import line as `import { planTileEviction } from \"../canvas/tileResidentSet\";`, which is not the TypeScript line meant. Proposed: the same words without the two backslashes.
4. **The Watch line after item 16.** The row now allows "pan or zoom in", but the Watch line (ADV-2026-12-16-23 item 2's wording) still says "at the pan" and "no second pan". Proposed, for the advisor: "Watch: the paused sentence goes at that pan or zoom, and the new area's features draw with no second camera change."

**4. Files read** (all under D:/wt/read-1216zl):
- state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-38-e1-form-gates-taken-the-first-look-words-the-advisors-d1-as-given-d3-the-first-reading-the-architect-enters-amendment-1.md (whole)
- state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-23-e1-fix-the-draft-is-the-base-open-point-1-the-alternative-no-string-to-the-human.md (whole)
- state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-30-e1-redraft-point-1-the-default-point-2-the-alternative-the-words-after-the-filing.md (whole)
- state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-33-e1-points-1a-2b-3a-the-gap-line-corrected-now.md (whole)
- state/consults/gates/2026-12-16-e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles-form-gate-architect.md (whole)
- state/consults/gates/2026-12-16-e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles-form-gate-reviewer.md (whole)
- governance/forms/frontends/E-1-FIX-A-PAN-AFTER-A-PAUSED-VIEW-ISSUES-THE-NEW-VIEWS-TILES-PREREGISTRATION.md (whole, plus a search for the Olds)
- frontends/shell/src/residency/candidateArmSession.test.ts, in part:
  - imports, `OK_INGEST`, `fakeCanvas`, `lastSink`
  - the F1 close-out describe with its top comment
  - the first-look describe's helpers
  - the E-1 describe whole
  - the `describe(`/`it(` outline
  - its line count
- frontends/shell/src/residency/candidateArmSession.ts, in part: `ingestAndMaybeEstablishFrame`'s head, `establishFrameFromExtent`, the untiled terminal's frame call, and a search in `handleViewportChange`
- frontends/shell/src/residency/candidateArmSession.refusal.test.ts: SR-A3's line, by search, and its line count
- frontends/shell/src/canvas/tileIngest.ts: its head through `ingestTileBatch`'s budget check
- frontends/shell/src/canvas/tileResidentSet.ts: `planTileEviction`'s parameters, by search
- frontends/shell/src/canvas/tileGridConstants.ts: four constants, by search
- scripts/plan/verify-mutation.mjs: `MUTATION_WINDOW`, `hasMutationMention`, `runVerifyMutation`, `main`
- frontends/shell/package.json: its scripts, by search

REPORT PATH: state/drafts/2026-12-16-e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles-amendment-1-architect.md

No call was refused.
