VERDICT: PASS WITH NOTES (main @ 03808afb9ec14397ba26c4336651f2d465bc4c94, a detached read checkout) — form 03808afb: Amendment 1 meets every attempt-1 finding, and no entry breaks a run or a prediction; two Documentation findings, neither blocking; attempt-1 findings met 9 of 9 (suggestions 3 of 3); Olds found once 17 of 17; Watch line byte-identical yes; posture (a) changes nothing (b) changes nothing (c) changes nothing

Every command ran in D:/wt/read-e1gate2-1216 and printed its exit code. The departures from the brief's command list are listed at the end.

## Check 1: attempt-1 findings
| Attempt 1 | Status | Met by |
|---|---|---|
| E-1, restore check unmeetable | met | item 8 |
| E-2, R2's order | met | item 9 (and its note: "after it" means after R2) |
| E-3, first-look failure message | met | items 1, 2, 3. Item 1 uses the advisor's words (ADV-2026-12-16-38 item 2), not mine. Its received value (`sh_1` and no tile handle) is right by reading the first-look describe's `startedHandles` and `routeQueries`. |
| E-4, verify-mutation window | met | item 10, with ADV-2026-12-16-42 item 1 entered |
| E-5, test 5's new body | met | items 11, 12, 13, with ADV-2026-12-16-42 item 2 entered |
| D-1, import line | met | item 14, with ADV-2026-12-16-42 item 3 entered |
| D-2, stale comments | met | item 15 |
| D-3, operator row | met | item 16, plus item 22 (the Watch line, the advisor's) |
| D-4, who commits the row | met | item 18 |
| S-1, size | met | item 19 |
| S-2, run command | met | item 17 |
| S-3, release/v0.2 | met | item 20 |

Two of my own attempt-1 wordings were wrong. Both were caught and corrected before the append:
- **E-5's canvas.** It said `pushTileBatch` returns `OK_INGEST`, and `OK_INGEST` has `fitAnchor: null` (test file, `const OK_INGEST`). That null reaches `latestUnionedExtent` (`candidateArmSession.ts`, `ingestAndMaybeEstablishFrame`), and `establishFrameFromExtent` returns early on a null extent. So no frame is set and no plan runs. ADV-2026-12-16-42 item 2 fixes this (check 3).
- **E-4's words.** They had OBSERVED AT `<base>`, which conflicts with E-1's commit-first order. ADV-2026-12-16-42 item 1 fixes this (check 4).

## Check 2: each entry's Old and New
Two commands:
- `git show 99db4714…:<form> | grep -c -F -e '<Old>'` for each of the 17 Olds (entries 1–4, 6–16, 21, 22). Every count was 1, rc 0 each.
- A node script (rc 0) that parses every Old/New fence pair out of Amendment 1. It counted occurrences in the body above §10, not lines:
  - each Old occurs once in the original body;
  - each Old still occurs once at its own turn when the entries are applied in order;
  - each New occurs once after all of them are applied. No entry creates a second match for a later one. For example, item 10's New no longer holds OBSERVED AT `<base>`, so item 21's Old stays unique.

Append-only: `git diff --numstat 99db4714 03808afb -- <form>` gave `173 0` (rc 0), and the count of removed lines was 0 (rc 1, no match). Nothing was removed.

Byte-copy claims, checked by node script (rc 0):
- Each New marked "verbatim, byte-copied" occurs in the source it names: items 1 and 22 in their rulings' fences; items 2, 3, 8, 9, 12, 13, 15 and 16 in my attempt-1 report; items 4, 6 and 7 in the architect's attempt-1 report.
- Items 10, 11 and 14 are labelled as entered, not verbatim. Reverting the one entered change in each (OBSERVED AT text, the fit anchor, the two backslashes) gives back my attempt-1 words exactly, 1 occurrence each.
- The draft fence at 8251214db, lines 6–156, is 10121 bytes with sha256 4811f58549c31bbe9ae47f6c8559f1473e14ef2559ca5ae7b3a1aabba41fcfc4, as the custodian states (rc 0). A line diff of that fence against the appended text shows only six lines changed: the three relabelled "New" headers and the three entered lines.
- Item 1's New is 258 bytes with sha256 febfc75c26c8618da4a0a512e67bef6c996b4e5b3d4af0acbe19bcc994d44054. ADV-2026-12-16-38 line 13 hashes to the same value (rc 0).

Code and test lines named by the entries, counted with `git grep -c -F`:
| Entry | Line or test | Count (rc) |
|---|---|---|
| 6 | `manager.setOverBudget(!fits, ` in candidateArmSession.ts | 1 (0) |
| 14 | `import { planTileEviction } from "../canvas/tileResidentSet";` in the test file | 0 (rc 1); also `from "../canvas/tileResidentSet"` 0 (rc 1). Correct: the line is new. |
| 14 | `export function planTileEviction(` in tileResidentSet.ts | 1 (0) |
| 11 | `const OK_INGEST: TileBatchIngestOutcome = {` | 1 (0) |
| 11 | `function fakeCanvas(…` | 1 (0) |
| 11 | the `MAX_RESIDENT_VERTICES` import | 1 (0) |
| 12 | the `VIEWPORT_QUERY_MIN_INTERVAL_MS` import | 1 (0) |
| 13 | `expect(viewportQueryMock).not.toHaveBeenCalled();` | 6 in the file (0). Inside old test 5's body it occurs once (read). |
| 15 | `function makeCanvasNearCeiling(): WorkingCanvasHandle {` | 1 (0) |
| 15 | `describe("F1 close-out (entry 44` | 1 (0). Its top comment is the block just above it (read). |
| 4 | `SR-A3` in the refusal test | 1 (0) |
| 4 | SR-A3's Old assertion | 1 (0) |
| 1 | the message "the shown view's own tiles are issued at the terminal" | 0 (rc 1). Correct: the test is new; the words match §4.3b. |
| 1 | `const SHOWN_BOX` | 1 (0) |
| (body) | old test 5's `it(` name | 1 (0) |

Item 7's New, by reading: `ingestTileBatch` (`tileIngest.ts`) runs `planTileEviction` for any `tileKey` when the projected total passes the limit and a grid exists, so `INITIAL_TILE_KEY`'s batches are included. "Only when a batch arrives" holds.

## Check 3: ADV-2026-12-16-42 item 2, by reading, as the ruling asks of this gate
Yes. The new canvas's `pushTileBatch` returns `{ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } }`. That gives `latestUnionedExtent` a degenerate extent, and the untiled terminal's `establishFrameFromExtent` freezes a frame from it (metre `MIN_ANCHOR_SPAN` 1, baseSpan 2, origin (−1, −1); `tileGrid.ts`, `deriveTileGridFrame`). The test then has a frame, and `onViewportChanged` gets a plan. At `fine` (32 cells per axis), the bbox (−1, −1, 1, 1) covers at least 1,024 cells, more than `MAX_IN_FLIGHT_TILE_STREAMS + MAX_QUEUED_TILES` = 515 and fewer than `MAX_COVERING_TILES` = 65,536. So the capacity truncation sets `coveringTruncated`, which `isFillComplete` reads.

The canvases I compared it with, by their tests, all return the same fit anchor from `pushTileBatch`:
- `makeCanvasNearCeiling`, used by "test 2: …", "test 5: …" and "test 6: …";
- `firstLookCanvas`, used by "U-FL1: a first look that ends Completed with no plan plans the box the canvas shows, …";
- the E-1 describe's `ANCHOR_BATCH` canvas, used by the seam test "E-1: after a paused over-budget view, a pan whose new view fits issues that view's own tiles with no further camera change";
- the canvas of "plan1 issues A+B; A completes untrimmed; plan2 (same covering set) reads A alreadyResident …" (the M2 describe);
- the canvas of "plan1 issues A+B; B completes untrimmed; …" (the B1 describe);
- the canvas of "the zero-row terminal: no batch, clean Completed -> resident-empty and complete -> isFillComplete true" (the entry-84 describe).

The bare `fakeCanvas()` uses in the source-changed describe (fitAnchor null) do not plan through `onViewportChanged`, so they are not counter-examples.

## Check 4: items 1, 3 and 4 of ADV-2026-12-16-42 as entered
- **OBSERVED AT names the fix's commit in both places: yes.**
  - §4.1's comment spec reads, through item 21: "each with OBSERVED AT the fix's commit id (40-hex) and the message as printed".
  - Item 10's New reads "with OBSERVED AT the fix's commit id (40-hex)".
  - A grep for `OBSERVED AT` finds no other spec. The Old at body §4.1 is superseded by item 21.
  - `verify-mutation.mjs` (last changed at 7d24ed15) does not parse OBSERVED AT, so its predicted exit 0 is unaffected.
- **The import line is free of backslashes: yes.** The node script confirmed `n14.includes("\\")` is false. Item 14's New, byte-copied: `In the first, a new import line `import { planTileEviction } from "../canvas/tileResidentSet";` is added (the file has none), and`
- **The Watch line is byte-identical: yes.** One node script named both files by their full paths (rc 0):
  - the form, line 576: 115 bytes, sha256 bdd30617069bb28a60efc773f0176d883f97221dc87304b30a9e52360f173fb4;
  - ADV-2026-12-16-42, line 16 (its fence line): 115 bytes, the same sha256;
  - for reference, the form's body Watch line 399 (the Old, indented) is 100 bytes, and the Old fence line 572 is 96 bytes, sha256 688c96f5…. Neither file has a CR.

## Check 5: the mutations and runs, as amended
- **M1** (items 1, 10, 21): what is applied is unchanged; what is recorded changes (the message, OBSERVED AT). By reading, it is runnable and fails as predicted.
  - Seam test and F7 test: the pan's plan runs under the flag with no headroom (0.95·MAX, `hasHeadroom`), so the skip line skips every candidate. The flag clears and the drain finds no queued tile in view, because the prune dropped D. `viewportQueryMock` is called 0 times, so each fails at "the new view's own tiles are issued after the pan" with 0 received.
  - First-look test: the plan runs inside the untiled terminal, with the same skip. `startedHandles()` is `["sh_1"]`, so it fails at "the shown view's own tiles are issued at the terminal" with `sh_1` and no tile handle.
- **The F-1 control** (item 2): unchanged except "received as M1 states". The moved re-plan runs before `setOverBudget(false)`, still under the flag with headroom false, so all three fail as M1 does. Under the seam piece's old stub (vertices dropped to 0 inside `applyTileViewportContext`), it would have been green, so the control still discriminates.
- **M2** (test 5 as amended by items 11–13): runnable. Deleting `if (settled === "settled-partial") { … }` sends the settle through to `if (settled !== "settled-complete") { … return; }` with no standing complete, so nothing is sent. Test 5 fails at its exactly-one assertion with 0 calls. The test passes at the base (R2) and at the head: the flag is never set and `plannedUnderFlag` is false, so there is no re-plan.
- **M3**: unchanged. The seam test's events after the pan are `[]` (the trailing `emitResidencyStatus` is silent while 3 tiles are tracked and no complete reading stands). SR-A3 fails at `toBeNull()`.
- **R1, R2, R3** (items 3, 9, 17): R2's wording is changed. The order is now R2 before any commit, then R1, then the fix's commit, then the mutations. The command is named. R1's set of 5 and R2's set of 4 are unchanged by reading.
- **Restore check** (item 8): `git diff --exit-code HEAD -- …candidateArmSession.ts` exits 0 after a correct revert once the fix is committed. This is now meetable.
- **Invalidators**: unchanged and complete. Item 9 duplicates the falsification stop harmlessly.

## Check 6: §7
- The entries that add lines all land in `candidateArmSession.test.ts`:
  - item 10: RECORDED MUTATION comments on the F7 test, the first-look test and test 5;
  - item 11: test 5's own canvas;
  - items 12 and 13: about three lines;
  - item 14: one import line;
  - item 15: permitted edits to two comments, about 16 lines.
- No entry adds lines to `candidateArmSession.ts`, the refusal test or `residencyStatus.ts`. §7 is not edited (the append is 173 insertions, 0 deletions; body unchanged).
- ADV-2026-12-16-42 item 5 stands as the form has it: item 19 records an estimate (about 330 for the test file, past its 300; about 360 for the four files) with §7 not edited, and §7's own bullet routes an overrun to class 8, with a stop past 400.
- Note for the build: the class-8 amendment is owed at the build. It must carry the declared figure, the numstat figure at a named commit, and the reason. Item 19 compares about 360 with the 400 stop; §7's own total ceiling is 362, so a class-8 record may be needed for the total too. The custodian's closing line, "the overrun is recorded as its class", states that rule. It is not that record.

## Check 7: posture
Posture (a): changes nothing. Docs/09: the change stays inside the page's TypeScript session; it adds no file, network, permission, log or capability-grant surface.
Posture (b): changes nothing. ADR-019 (Proposed, binds nothing) and ADR-020 (Accepted): the re-plan mints tile streams through the existing `manager.onCameraChange` path and its existing mint and attach, at most `MAX_IN_FLIGHT_TILE_STREAMS` at once, and touches no admission or origin code.
Posture (c): changes nothing. `candidateArmSession.ts` holds no `invoke(` (git grep rc 1), and the only capability file, `frontends/shell/src-tauri/capabilities/default.json`, is outside the four files.

---

# Findings (AUTONOMY §22)

## Correctness
None.

## Evidence
None.

## Architecture
None.

## Documentation (must fix before the merge; not blocking; no re-gate)

**D-1. Amendment 1 names no class.**
- Evidence: governance/forms/frontends/E-1-FIX-…-PREREGISTRATION.md, §10, the Amendment 1 heading and its first paragraph. docs/PREREGISTRATION-TEMPLATE.md §10 says to "Use one of the pre-declared classes below; each has a fixed first-line convention".
- Sibling forms' Amendment 1 after a form gate open as "Post-result amendment, written after the architect's form gate, attempt 1 (FAIL), whose findings are this round's results". That is class 1, on the reading of round 15 (g).
- Before code: optional. The class is for the advisor to choose; I do not choose between readings.
- Words for an appended Amendment 2 (a pure addition, no Old):
  > Amendment 1 is a post-result amendment (class 1), written after the two form gates' attempt 1, whose findings are that round's results; its items 1 to 3, 10 and 21 also correct mutation records after a gate finding (class 4). No text of Amendment 1 changes.

**D-2. "The fix's commit" does not say that the tests are in it.**
- Evidence: Amendment 1 items 8, 10 and 21.
- Mutations are applied over HEAD, and each OBSERVED AT names "the fix's commit". If the worker commits the product change alone, the observed tests are not in the commit the record names, so the observation cannot be repeated at that commit. The gate's own repeat at its head still stands, so this does not block.
- Before code: recommended, since the worker reads it then.
- Words for the same Amendment 2. Old, found once in the form (`git show HEAD:<form> | grep -c -F` gave 1, rc 0):
  > The fix is committed before the first mutation is applied.

  New:
  > The fix and the test changes of §4 and §4.2b, all but the RECORDED MUTATION comments, are committed before the first mutation is applied; that commit is the fix's commit that each OBSERVED AT names.

## Notes (not findings)
- **The 500-character window.** For the seam test, item 10's requirement that "mutation" lies within 500 characters of the name is met only if the comment's last record stays short or itself carries the word. The worker should end the comment on a record that contains "mutation".
- **Test 5's new describe** needs its own `beforeEach` mock resets, like its neighbours (`startStreamMock`'s return value, `viewportQueryMock`'s `sh_t<n>`). "The usual bootstrap" covers this by reading.

---

## Departures
These read-only commands fall outside the brief's list. None wrote a file.
- `git diff --numstat` and `git diff` piped to `grep -c` (the append-only check).
- `git cat-file -t`, and `git hash-object --stdin` without `-w` (compute only).
- `tr`, `cut` and `head` as output filters.
- One `node -e` that ran `git show` through `child_process.execFileSync` (a read) for the draft diff.
- Several node scripts and bash helpers joined a folder prefix (`R`, `$R`, `$F`) to relative paths instead of writing each full path. The Watch-line script, which the brief specified, names both files by their literal full paths. No pattern was split or encoded.

## Files read (all under D:/wt/read-e1gate2-1216)
- **Whole:**
  - governance/forms/frontends/E-1-FIX-A-PAN-AFTER-A-PAUSED-VIEW-ISSUES-THE-NEW-VIEWS-TILES-PREREGISTRATION.md
  - state/consults/gates/2026-12-16-e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles-form-gate-reviewer.md
  - state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-38-e1-form-gates-taken-the-first-look-words-the-advisors-d1-as-given-d3-the-first-reading-the-architect-enters-amendment-1.md
  - state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-42-e1-amendment-1-points-1-to-3-as-proposed-the-watch-line-the-advisors-append-then-the-form-gates.md
- **In part:**
  - state/drafts/2026-12-16-e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles-amendment-1-architect.md: lines 1–5 and 157 to the end, plus its fence at 8251214db by script.
  - state/consults/gates/2026-12-16-e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles-form-gate-architect.md: searched by script for items 4, 6 and 7's News only.
  - frontends/shell/src/residency/candidateArmSession.test.ts: imports, `OK_INGEST`, `fakeCanvas`, `lastSink`; the F1 close-out comment and describe (tests 2, 5, 6); the first-look describe's helpers and U-FL1; the E-1 describe whole; the source-changed describe's head; the M2, B1 and entry-84 canvases; a `pushTileBatch` and `fakeCanvas(` grep.
  - frontends/shell/src/residency/candidateArmSession.ts: `isFillComplete`, `currentSettledState`, `emitResidencyStatus`, `ingestAndMaybeEstablishFrame`, `establishFrameFromExtent`, the untiled sink's terminal blocks, the debounce, the head of `handleViewportChange` through `fits`; a grep for `tileGridLevel` and `invoke(`.
  - frontends/shell/src/streaming/tileViewportStreamManager.ts: the getters and `onCameraChange`'s prune through its return.
  - frontends/shell/src/canvas/tileIngest.ts: `ingestTileBatch`'s budget check.
  - frontends/shell/src/canvas/tileGrid.ts: `MIN_ANCHOR_SPAN`, `PAD_FACTOR`, `deriveTileGridFrame`.
  - frontends/shell/src/canvas/extent.ts: `chooseFitTarget`.
  - frontends/shell/src/canvas/tileGridConstants.ts and tileResidentSet.ts: by grep.
  - frontends/shell/src/residency/candidateArmSession.refusal.test.ts: by grep.
  - scripts/plan/verify-mutation.mjs: by grep.
  - docs/PREREGISTRATION-TEMPLATE.md: the amendment classes 1–9 and the Round 25 additions.
  - docs/09_Security_and_Privacy.md, docs/adr/ADR-019-control-plane-admission-tickets.md and docs/adr/ADR-020-data-plane-origin-admission-for-an-embedded-consumer.md: their heads.
  - The `git ls-files` of frontends/shell/src-tauri/capabilities and of state/directives.

REPORT PATH: state/consults/gates/2026-12-16-e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles-form-gate-reviewer-attempt-2.md

No call was refused.
