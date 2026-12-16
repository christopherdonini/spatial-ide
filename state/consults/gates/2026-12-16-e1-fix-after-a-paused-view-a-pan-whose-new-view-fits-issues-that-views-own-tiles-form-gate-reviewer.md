VERDICT: FAIL (main @ 99db471404f039f633aedefb0278ca0238cce78b, a detached read checkout) — form 99db4714: five Evidence findings block code. Two are predictions the form's own runs cannot meet as written (the restore check, test 5's new body), and three are run and prediction wording (verify-mutation, the first-look issuance message, R2's order); Olds found once 35 of 36; status line byte-identical yes; posture (a) changes nothing (b) changes nothing (c) changes nothing

All commands ran in D:/wt/read-e1gate-1216 and were read-only. Each printed its exit code.

## Check 1 — Olds (§2.1, §2.2, §4.2, §4.2b, §4.5)
Counted with `git -C D:/wt/read-e1gate-1216 grep -c -F '<Old>' -- <path>` (rc 0 for each, unless stated otherwise).
- **candidateArmSession.ts, 1 each:**
  - `function handleViewportChange(bbox: AuthoritativeBbox): void {`
  - `outcome = manager.onCameraChange(bbox, currentFilter);`
  - `const fits = canvas?.applyTileViewportContext(covering, viewCentre, extraProtectedKeys, viewportMembership) ?? true;`
  - `manager.setOverBudget(!fits, `
  - the `syncScanLiveness(); // P5f should-fix 3…` line
  - `if (settled === "settled-partial") {` (M2's target)
- **Counted 3 each:** `deps.onResidencyStatusChange?.({ kind: "candidate-fill-progress" });`, `countTileStreamIssuedOnce(tileKey);` and `suppressNestedSupersededEmit = true;`. These are references, not Olds. The fill-progress sends are one in `emitResidencyStatus` and two in `handleViewportChange`, so after the fix `handleViewportChange` holds the three places §9 names.
- **tileViewportStreamManager.ts:** the skip line `if (this.overBudgetFlag && !headroomDespiteOverBudget) continue;`, 1.
- **residencyStatus.ts:** §2.2's replaced line occurs once (check 2).
- **candidateArmSession.test.ts, 1 each:**
  - all six §4.2 test names (`it("…` prefix)
  - `, { fails: true }, async () => {`, `let panned = false;`, `if (panned) residentVertices = 0;`, `panned = true;`, `const ANCHOR_BATCH`, `Pre-committed unit test 5.`, `(headroom-dropped)`
  - the F1 close-out describe name, `function makeCanvasNearCeiling`, `function bootstrapAndArmOverBudget`, `from "../canvas/tileGridConstants";`
  - the first-look describe name, the E-1 describe name
  - `function fakeCanvas(`, `function routeQueries(`, `function sinkFor(`, `const startedHandles = `, `const settleMints = `
- **candidateArmSession.refusal.test.ts, 1 each:** SR-A3's Old assertion line and SR-A3's `it(` name.
- **tileViewportStreamManager.test.ts:** "clearing overBudget resumes issuance on the next camera change", 1.
- **NOT FOUND:** §4's "the import from `../canvas/tileResidentSet`". `planTileEviction` count 0 (rc 1). `tileResidentSet` occurs only in 3 comments, so no such import exists (finding D-1).

Total: 35 of 36 found once.

## Check 2 — status line, one node -e script reading four files
The script read the form, ADV-2026-12-16-33, ADV-2026-12-16-31 and residencyStatus.ts (rc 0). No file has a CR.
- **Form's first ```text line (the Old):** 461 bytes, sha256 63061c1d5150f93906015985e7e662d35252b3d03c165e63cbe9bb49df7ea98a. This matches ADV-31's account.
- **Form's second ```text line (the new line):** 818 bytes, sha256 f9b4ca79164bf26e535b13e334ace7790cacb110054c50497bc1ceaa33f18697.
- **ADV-33's ````text fence line:** 818 bytes, same sha256. `===` is true, so the two are byte-identical.
- **The Old in residencyStatus.ts:** 1 whole-line occurrence, 1 as a substring. The new line has 0 occurrences.
- **Position:** the block comment above `residencyStatusText` opens with `/**` and closes with ` */` (the second script found the comment's bounds by its delimiters). It has two lines starting ` * Declared gap (`, and the second of them equals the Old (true). The first script's bounds walk stopped on the wrong comment; I re-ran it with the comment bounds read off a grep of the comment delimiters.
- `STALLED_SUFFIX` was read. Its text is not in the diff's reach.

## Check 3 — §4 tests against the test files
- **Helpers exist as named:** `fakeCanvas`, `routeQueries`, `sinkFor`, `startedHandles`, `settleMints` (10 microtask turns). `planTileEviction`'s parameter names in tileResidentSet.ts match §4.1 field for field, `reservedTileKeys` included.
- **§4.1 stub at the seam pan:** `currentTotalVertices` is 0.95·MAX and `incomingVertices` is 0, so the early return `{evict: [], overBudget: false}` holds. `evictedAtPlan` is 0, as predicted.
- **The seam test's steps can be written.** The re-plan issues 3, and the post-pan events are exactly `[fill-progress]`.
- **F7 and SR-A3:** the steps can be written.
- **The first-look test's steps can be written, but its predicted failure message is wrong (E-3).**
- **Test 5's new body cannot pass as written (E-5).**
- **§4.4:** I read every other session-driving test (refusal cases B, C and A-apply, mintWindow, refillKeepsView, App.lateResult, App.recover, App.reopenNotApplied). None sets the flag and then pans with fits true, so none is affected.

## Check 4 — §4.5 mutations and §5 runs
- **M1:** applicable, observable and restorable. The seam and F7 tests fail at issuance with 0 received.
- **F-1 control:** meaningful. The plan runs under the flag with headroom false, so it would have been green under the old stub, which dropped the vertices to 0.
- **M2:** the block exists once. Test 5 fails at its exactly-one assertion, but only once E-5 is fixed.
- **M3:** the seam test fails with `[]`, SR-A3 fails at `toBeNull`, and F7 and first-look pass. Confirmed.
- **R1's set of 5 and R2's set of 4:** confirmed by reading.
- **Base check:**
  - `git log -1 54584812d3fa…` resolves (rc 0). It is the seam-test commit.
  - `git diff --quiet 54584812d3faadb6cda3c32c0481ade9899527ab 99db471404f039f633aedefb0278ca0238cce78b -- <the 7 paths>` gave rc 0.
  - `git ls-files` lists all 7 paths (rc 0).
- **Commands are the package's or the repository's own:**
  - package.json has `"test": "vitest run"` and `"typecheck": "tsc --noEmit"`. `npx vitest run` and `npx tsc --noEmit` are the same binaries.
  - scripts/plan/verify-cites.mjs, verify-mutation.mjs and verify-test-claims.mjs are all tracked. `--base` and `--head` are parsed.
- **The form calls no verify-mutation run an observation.** §4.5 and §8 item 10 say it is not one.
- **verify-test-claims:** the form holds no `it(`/`test(`-quoted claim.
- **Invalidators are complete.**
- **Failures:** the restore check is unmeetable (E-1). R2's place before any commit is not ordered (E-2). verify-mutation's predicted exit 0 is not reachable as written (E-4).

## Check 5 — release/v0.2 at 25ab5a28
`git cat-file -t` reports commit (rc 0). I read with `git show 25ab5a28…:<path> | grep -n` (rc 0).
- **`handleViewportChange` (declared at line 1537):** the guarded `manager.onCameraChange`, then `const fits = …`, then `manager.setOverBudget(!fits, …)`, then `emitResidencyStatus();`. This is main's order.
- **Manager:**
  - `setOverBudget` drains on false.
  - In `onCameraChange`, `latestMembership` is set before the prune, and the prune then drains.
  - `headroomDespiteOverBudget` and the skip line are the same as main's.
  - `drainQueueIfRoom` returns under the flag.
- **The same defect stands on release/v0.2.** The form asks nothing of the branch. §8 item 9 forbids any change there.

## Check 6 — §7 and §8
- **§7:** 50 + 300 + 10 + 2 = 362 lines over 4 files, consistent.
  - residencyStatus.ts at 2 is one line replaced (+1 / −1).
  - refusal test at ≤10 holds one replaced line.
  - The class 8 words match docs/PREREGISTRATION-TEMPLATE.md's class 8 (`budget overrun, §7 not edited`). The stop past 400 is stated.
  - Risk to the 300: E-5's own helpers and test 5's move (lines deleted plus lines inserted) can approach it (S-1).
- **§8:** items 1–10 are each enforceable from the diff, the runs, or `git log` of release/v0.2 (item 9). Item 3 blocks the stale-comment fix of D-2 unless it is amended.

## Check 7 — §9 operator row
- **Fixtures exist.** MANUAL-WALKTHROUGH.md Part K (polygons-100k.parquet, K2/K7/M7) gives over-budget fixtures. The Part L run record at L6 is the first operator sighting of the over-budget sentence "with its paused/finished suffix" at zoom-out.
- **The row is not testable as worded (D-3).** "pan to an area the map has not shown" does not require the new view to fit. The fix acts only when it does. A pan at the same over-budget zoom correctly keeps the sentence, so the row would fail falsely.

## Check 8 — posture
- **(a) docs/09 Security and Privacy: changes nothing.** The diff is session-internal TypeScript in two product files: no file, network, permission or log change.
- **(b) ADR-019 (Proposed; binds nothing) and ADR-020 (Accepted): changes nothing.** The re-plan mints up to `MAX_IN_FLIGHT_TILE_STREAMS` more tile streams per pan through the existing `manager.onCameraChange` path and its existing admission. No admission or origin code is touched.
- **(c) the app's commands and capabilities/ (frontends/shell/src-tauri/capabilities/default.json): changes nothing.** No invoke, no command and no capability file is in the permitted four files.

---

# Findings (AUTONOMY §22)

## Correctness
None. The code does not exist yet, and the fix's account (F1–F9) agrees with both branches by reading.

## Evidence — must fix before code (blocking)

**E-1. The restore check cannot exit 0 after a correct restore.** §4.5 applies M1, the F-1 control, M2 and M3 on top of the fix, and the fix changes candidateArmSession.ts against `<base>`. So `git diff --exit-code <base> -- …candidateArmSession.ts` exits 1 after every correct revert, and at the gate's repeat too.

Amendment words:
> §5, the line "**M1, the F-1 control, M2 and M3**": Old "After each, the restore is checked: `git diff --exit-code <base> -- frontends/shell/src/residency/candidateArmSession.ts` exits 0." New "The fix is committed before the first mutation is applied. After each mutation, the restore is checked: `git diff --exit-code HEAD -- frontends/shell/src/residency/candidateArmSession.ts` exits 0. The gate checks the same at the head it reads."

**E-2. The falsification stop says "before any commit", but nothing orders R2 before a commit.**

Amendment words:
> §5 **Falsification**: Old "The work stops before any commit and goes to the advisor." New "R2 runs before any commit of the piece, and R1 after it. If R2's seam test passes, the work stops before any commit and goes to the advisor."

(This is compatible with E-1's commit-before-mutations.)

**E-3. The first-look test's predicted failure message is wrong.** Its assertion is containment on `startedHandles()`, which lists every `ticketHandle` (the test file's first-look describe, `startedHandles`). Under M1, the F-1 control and R2, the untiled `sh_1` is already started, and no tile handle is minted (headroom false at 0.95·MAX). So the failure prints `["sh_1"]` received, not "0 received" as §4.5 M1 and §5 R2 predict.

Amendment words, one sentence each:
> §4.5 M1: Old "Each of the three fails at its issuance message, with 0 received." New "Each of the three fails at its issuance message: the seam test and the F7 test with 0 received, the first-look test with `[\"sh_1\"]` received (no tile handle started)."

> §4.5 F-1 CONTROL: Old "Each of the three fails at its issuance message. Under" New "Each of the three fails at its issuance message, received as M1 states. Under"

> §5 R2: Old "each at its issuance message with 0 received;" New "each at its issuance message, received as §4.5 M1 states;"

**E-4. verify-mutation is predicted to exit 0, but as written it fails.**
- scripts/plan/verify-mutation.mjs counts as new every `it(` declaration line in the added ranges of `git diff <base>...HEAD`. It requires the test's name within 500 characters (`MUTATION_WINDOW`) of the word "mutation" in a PREREGISTRATION file changed in the diff, or in the test file.
- The form is already on main, so it is not in the diff.
- The F7 test and the first-look test are new `it(` lines. The seam test's `it(` line changes when `{ fails: true }` is removed, so it counts as new too.
- The form puts mutation comments only on the seam test and test 5.
- The first-look describe has no "mutation" anywhere: the nearest is the E-1 block's existing comment, beyond its last test.
- The seam test's body is far over 500 characters, and its rewritten history comment can push "mutation" past the window.

Amendment words:
> §4.1: Old "The F7 test and the first-look test (§4.3, §4.3b) use the same stub rule and carry no status assertion." New "The F7 test and the first-look test (§4.3, §4.3b) use the same stub rule and carry no status assertion. The seam test, the F7 test, the first-look test and the renamed test 5 each carry, in a comment ending on the line directly above their `it(`, a RECORDED MUTATION naming the mutations of §4.5 that fail them, with OBSERVED AT `<base>` and the message as printed, so that the word "mutation" lies within 500 characters of each test's name; `node scripts/plan/verify-mutation.mjs --base <base> --head HEAD` checks that and nothing more."

**E-5. Test 5's new body cannot pass as written.**
- "Then the old test's assertions are made" carries over `expect(viewportQueryMock).not.toHaveBeenCalled()`. The fill calls `viewportQueryMock` once per issued tile, more than `MAX_IN_FLIGHT_TILE_STREAMS + MAX_QUEUED_TILES` = 515 times.
- `toHaveBeenCalledTimes(1)` also needs `onResidencyStatusChange.mockClear()` after the bootstrap, and the form does not declare one.
- `onViewportChanged` is debounced by `VIEWPORT_QUERY_MIN_INTERVAL_MS`: `debounced` is built from `debounce(fn, VIEWPORT_QUERY_MIN_INTERVAL_MS)` in candidateArmSession.ts. With rounds of `advanceTimersByTimeAsync(0)` the plan never runs, so the cover-length assertion has no cover.
- The canvas is unspecified. `makeCanvasNearCeiling` and `bootstrapAndArmOverBudget` are scoped to the F1 close-out describe, so the new describe cannot reach them.
- With the default `fakeCanvas` completeness (never complete), "partial" does not depend on truncation. So the test would not prove ADV-2026-12-16-23 item 3's cause.

Amendment words:
> §4.2 test 5's new body: Old "The usual bootstrap runs, and `viewportQueryMock` resolves `sh_t<n>` for each call." New "The new describe builds its own canvas with `fakeCanvas` (within budget: `pushTileBatch` returns `OK_INGEST`, `applyTileViewportContext` returns `true`, `getResidentCounts` returns 7 features well under `MAX_RESIDENT_VERTICES * 0.9`, completeness by the `complete`-set idiom, a tile reading complete once its `Completed` terminal is delivered), so that truncation is the only cause of the partial reading. The usual bootstrap runs, and `viewportQueryMock` resolves `sh_t<n>` for each call."

> Old "One `onViewportChanged({ xmin: -1, ymin: -1, xmax: 1, ymax: 1 })` is made." New "One `onViewportChanged({ xmin: -1, ymin: -1, xmax: 1, ymax: 1 })` is made, and `await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS)` runs its plan."

> Old "Then the old test's assertions are made." New "`onResidencyStatusChange.mockClear()` is called before the last `Completed` terminal is delivered. Then the old test's assertions are made, except `expect(viewportQueryMock).not.toHaveBeenCalled()`, which is dropped (the fill issues the cover's first `MAX_IN_FLIGHT_TILE_STREAMS + MAX_QUEUED_TILES` tiles), and `trackedTileCount` 0 and `overBudget` false are asserted after the last terminal."

## Documentation — must fix before the merge (not blocking)

**D-1. The test file has no tileResidentSet import (an Old not found).**

Amendment words:
> §4: Old "In the first, the import from `../canvas/tileResidentSet` gains `planTileEviction`, and" New "In the first, a new import line `import { planTileEviction } from \"../canvas/tileResidentSet\";` is added (the file has none), and"

**D-2. Two comments go stale.** Once tests 2 and 6 force `false` and test 5 moves, the F1 close-out describe's top comment and `makeCanvasNearCeiling`'s comment become untrue. Both say the default `applyTileViewportContext` `true` is deliberate and the flag clears. §8 item 3 reads as forbidding their update.

Amendment words:
> §8 item 3: Old "Any of the six tests is removed or changed beyond §4.2." New "Any of the six tests is removed or changed beyond §4.2; the F1 close-out describe's top comment and `makeCanvasNearCeiling`'s comment may be corrected to say that tests 2 and 6 now force `false` at round 2 and that test 5 has moved, and nothing else in them changes."

**D-3. The operator row is not testable as worded (check 7).**

Amendment words:
> §9: Old "The row: from a view whose status line carries the paused suffix, pan to an area the map has not shown." New "The row: from a view whose status line carries the paused suffix, pan or zoom in to an area the map has not shown whose view fits within the render budget (after its fill, the status line carries no over-budget sentence)."

The "Watch" line stays. A note for the custodian (paraphrase): Part L's L6 route on its fixture is a recorded way to reach the paused suffix.

**D-4.** Who commits the walkthrough row is implied (§9: "The custodian names the fixture … when the row is committed"). The amendment could add that the row is the custodian's and outside the piece's four files, as §4.2b says of the G-ST line. Without that, §7's file count reads as 5.

## Suggestions
- **S-1.** E-5's own canvas and helpers, plus test 5's deleted and re-added lines, all count against the 300 for the test file. The worker should know before code that class 8 applies above 300 and the stop applies past 400.
- **S-2.** §5 says "the run of the two files" without the command. Naming `npx vitest run src/residency/candidateArmSession.test.ts src/residency/candidateArmSession.refusal.test.ts` (in frontends/shell) removes the room to read it differently.
- **S-3 (for the advisor, not a form defect).** release/v0.2 at 25ab5a28 has the same order and the same skip, so E-1's defect stands there. The form rightly puts nothing on the branch (§8 item 9). Whether the branch gets a later piece is not this form's question.

## Departures
One earlier command began with `cd /d 2>/dev/null;`. That breaks the brief's "no cd" line. It read nothing outside the checkout and wrote nothing.

## Files read (all in D:/wt/read-e1gate-1216)
- **Whole:**
  - governance/forms/frontends/E-1-FIX-A-PAN-AFTER-A-PAUSED-VIEW-ISSUES-THE-NEW-VIEWS-TILES-PREREGISTRATION.md
  - state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-33-e1-points-1a-2b-3a-the-gap-line-corrected-now.md
  - state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-31-the-declared-gap-words-taken-the-three-cases-taken-the-form-committed-now.md
  - state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-30-e1-redraft-point-1-the-default-point-2-the-alternative-the-words-after-the-filing.md
  - state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-23-e1-fix-the-draft-is-the-base-open-point-1-the-alternative-no-string-to-the-human.md
  - state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-15-e1-red-as-predicted-the-seam-tests-pull-request-opens-the-fix-a-full-form-by-the-architect.md
  - the seam piece's form and the seam reviewer report (under governance/forms/frontends and state/consults/gates)
  - scripts/plan/verify-mutation.mjs
- **Part:**
  - frontends/shell/src/residency/candidateArmSession.ts: isFillComplete, currentSettledState, emitResidencyStatus, hasHeadroom, the manager callbacks, ingestAndMaybeEstablishFrame, the untiled sink's onTerminal, the debounce, handleViewportChange
  - frontends/shell/src/residency/candidateArmSession.test.ts: imports, fakeCanvas, the F1 close-out describe with tests 2/5/6, the first-look describe, the E-1 describe, and other session tests by outline
  - frontends/shell/src/residency/candidateArmSession.refusal.test.ts: its fakeCanvas, makeProbe, and cases A/B/C
  - frontends/shell/src/streaming/tileViewportStreamManager.ts: getters, setOverBudget, onCameraChange
  - frontends/shell/src/residency/residencyStatus.ts: the event types, nextResidencyStatus, fillActivity, settledState, residencyStatusText's block comment, the string constants
  - frontends/shell/src/canvas/tileResidentSet.ts: EvictionPlan, planTileEviction
  - frontends/shell/src/canvas/tileGridConstants.ts: the constant lines
  - scripts/plan/verify-test-claims.mjs: its head
  - frontends/shell/package.json: scripts
  - frontends/shell/MANUAL-WALKTHROUGH.md: the over-budget and paused grep hits, and the Part L run record around L6
  - docs/PREREGISTRATION-TEMPLATE.md: classes 8 and 9
  - docs/09_Security_and_Privacy.md, docs/adr/ADR-019-control-plane-admission-tickets.md, docs/adr/ADR-020-data-plane-origin-admission-for-an-embedded-consumer.md: their heads
  - the release/v0.2 blobs at 25ab5a28 of candidateArmSession.ts, tileViewportStreamManager.ts and WorkingCanvas.tsx, by grep

REPORT PATH: state/consults/gates/2026-12-16-e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles-form-gate-reviewer.md

No call was refused.
