E-1 WALKTHROUGH ROW DRAFTED AT 9f33157d: place new Part AK, row AK1 (appended after Part AJ's result log); fixture polygons-100k.parquet; sentences 18 (true 16, untrue 0, cannot say 2); lines about 26; open points 9

Read at: detached worktree D:/wt/read-e1row-1217 @ 9f33157d488451848276787c70d23fa52d7b5e86. Nothing was run. This is the architect's draft (claude-opus-5-5). None of its words are the human's. The Watch sentence uses the words of the advisor's line in E-1's form, Amendment 1 item 22. Everything else is my wording or paraphrase, except the app's strings, which are marked verbatim.

## 1. The five lines

Authority: E-1's fix form (`governance/forms/frontends/E-1-FIX-A-PAN-AFTER-A-PAUSED-VIEW-ISSUES-THE-NEW-VIEWS-TILES-PREREGISTRATION.md`), §9 Operator, as Amendment 1 items 16, 18 and 22 amend it (ADV-2026-12-16-38 items 5 and 6; ADV-2026-12-16-42 item 4). Also the PLAN node `e1-walkthrough-row-a-pan-after-a-paused-view-draws-the-new-area`, and E-1's merge: PR 435, merge commit 631693f7cb646574565695faaa4299a8011f4598, named in the form's Amendment 6. The ruling that dispatches this piece is still to be named (open point 5).

Scope: one file, `frontends/shell/MANUAL-WALKTHROUGH.md`. The piece appends a new Part AK after the file's last line, which is the last line of Part AJ's result log. Part AK holds a heading, an opening paragraph, a "Before AK1" paragraph, a one-row table (AK1) and a blank result log. No existing line changes. Declared ceiling: 50 changed lines by numstat (insertions plus deletions), with 0 deletions. The piece stops if it goes over the ceiling, deletes any line, or touches a second file.

Change: one commit, on a branch cut from main at or after this form's commit. A script appends the block in §2 below byte for byte, reading it from this form's fence; none of it is typed. The commit holds no code, no test and no string the app shows.

Tests+mutation: no test is added or changed, so there is no mutation. The change is words only, and the row is operator evidence, queued with a blank log for the next sitting on a main build. The checks run in the foreground, each with its exit code:
- `git diff --numstat origin/main...HEAD`: one file, insertions within the ceiling, 0 deletions.
- A script that cuts the appended block off the head's file and finds the rest equal to main's file byte for byte. The same script checks that the block equals this form's fence byte for byte.
- A script that checks each status sentence the row quotes verbatim against the matching template in `residencyStatusText`, or the matching constant (`STALLED_SUFFIX`, `SETTLED_PARTIAL_SUFFIX`, `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT`), in `frontends/shell/src/residency/residencyStatus.ts`, with `<N>` in place of the count.
- `node scripts/plan/verify-cites.mjs`, in the foreground with the 600000 ms limit.
- `node scripts/plan/verify-quotes.mjs`.

Out-of-scope: the piece touches none of §21a's four categories. It touches no ADR, no security posture, no data plane or wire, and no stated guarantee or invariant. Also outside it:
- any code, test, or string the app shows;
- `KNOWN-LIMITATIONS.md`;
- every existing row and result log of the walkthrough, Parts K, L and M among them;
- the e2e suites;
- §2.3's case C and the node `over-budget-sentence-stays-up-through-a-fill`;
- C-3;
- `release/v0.2`;
- macOS and Linux;
- the packaged build;
- the row's run, which belongs to the next sitting.

Class: the five-line form and the reviewer alone, words only. My reading found no ground the short form does not cover. The row's expected outcome records what the merged fix does. It does not create or change a documented contract.

## 2. The row's text, written out whole (the architect's words; the block the script appends)

````text

## Part AK — after a paused over-budget view, a zoom in to an area the map has not shown draws that area with no second camera change (e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles)

This Part is the Operator gate of `governance/forms/frontends/E-1-FIX-A-PAN-AFTER-A-PAUSED-VIEW-ISSUES-THE-NEW-VIEWS-TILES-PREREGISTRATION.md` §9, as that form's Amendment 1 items 16, 18 and 22 amend it, with a blank result log. **No duration appears in the row or its expected outcome** (`docs/08_Testing.md`; ADR-018). The row is the architect's wording, drafted for the custodian, and not the human's or the advisor's, except its Watch sentence, which has the words of the advisor's line in that form's Amendment 1 item 22. This Part is run on Windows.

**Before AK1:** read the form's §10, the last amendment first, and record the number of the last amendment you read. Run a dev build of `main` at or after E-1's merge commit `631693f7` (`npm run tauri dev`, the Prerequisites), not a `release/v0.2` build, which does not carry E-1's fix (the form's §2.5). Launch it fresh, with no dataset open and no DevTools call, so the map runs the shipped default arm and tile size, not Part L's `fine`. The fixture is `polygons-100k.parquet`, Part K's fixture (its path and the command that makes it are in Part K). Use no filter, Colour by or Recover in this Part.

| # | Step | Expected outcome |
|---|---|---|
| AK1 | Open `polygons-100k.parquet` and wait until features stop appearing. With the pointer over the middle of the drawn features, wheel out one notch at a time, each time waiting until features stop appearing, until the status line reads the paused sentence (in the next column); then wait once more until features stop appearing, and note how many notches you wheeled out. Put the pointer on a blank point of the map above the drawn features, about as far above their top edge as half their width: the layer goes on there, since it is about as tall as the strip drawn first at its bottom is wide. Wheel in toward that point in one continuous motion, about two notches more than you wheeled out. Then make no pan and no zoom until features stop appearing. | Before the wheel in, the status line reads, verbatim (`residencyStatusText` in `residencyStatus.ts`, the over-budget sentence with its paused suffix): *"Showing `<N>` features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling is paused until the next pan or zoom."* By the time the wheel stops, that sentence has gone, and no residency sentence shows while the new area fills. The new area's features draw with no further pan or zoom. When they stop appearing, the status line reads *"Showing all features in view. `<N>` features loaded, including any outside the view."* **Watch:** the paused sentence goes at that pan or zoom, and the new area's features draw with no second camera change. **The finding:** once the wheel has stopped, an over-budget sentence standing with nothing new drawn, or new features that appear only after a second pan or zoom; record what you saw, and stop. **Recorded, not the finding:** (1) the status line changing while the wheel still turns; (2) before the wheel in, the over-budget sentence ending *"Filling has finished for this view — the render budget is full; pan or zoom to see other areas."* instead of the paused clause: wheeling out further does not bring the paused clause, so press Ctrl+R, open the file again and wheel out more notches in one motion; (3) drawn features of the paused view still inside the view after the wheel in: the row was not run as written, so press Ctrl+R and start again with a point farther from them; (4) the over-budget sentence coming back during or after the new area's fill: the view you reached was not within the render budget, so press Ctrl+R and start again, wheeling in one notch more; (5) at the end, *"Filling has finished for this view — some areas were not loaded; pan or zoom to load them."* in place of the sentence above. |

## Result log

Fill in after running AK1 (the E-1 Part AK). Put each answer under its line as whole fenced lines.

- **Date run:**
- **Run by:**
- **Build/commit:**
- **Last amendment read (its number):**
- **AK1, the notches wheeled out, and the status line before the wheel in (verbatim):**
- **AK1, the notches wheeled in, and the status line when the wheel stopped and while the new area filled:**
- **AK1, whether the new area's features drew with no further pan or zoom, in your own words:**
- **AK1, the status line when features stopped appearing (verbatim):**
- **AK1, anything recorded under "Recorded, not the finding" (which case, and the sentence verbatim):**
````

The fence starts with one blank line, so the heading sits one blank line below Part AJ's last log line. The worker's script must keep the file's final newline (see `tail -c 1`).

## 3. The fixture

- **Name and path:** `polygons-100k.parquet`, at `target/fixtures/slice-budgets/polygons-100k.parquet`. This is Part K's fixture: 100k features, about 100 vertices each.
- **How it is made:** Part K gives `cargo run --release -p spatial-engine --features fixture --example make-fixture -- --out target/fixtures/slice-budgets/polygons-100k.parquet --features 100000 --vertices 100`. The flags match `engine/examples/make-fixture.rs`'s argument parser. Part K also says the residency harness writes the file itself if it is absent.
- **Layout:** by `grid_bounds` in `engine/src/fixture.rs`, the grid has 317 columns and 316 rows (ceil of the square root of 100000), so the layer is about square. Part L's fixture note says the first look of 10,000 rows is a bottom strip of the layer.
- **The rows that already reach a paused view:**
  - Part L's L6, its zoomed-out half. Its 2026-09-06 post-fix log records "The over-budget sentence with its paused/finished suffix now appears at zoom-out (string 1's first operator sighting)". That sighting was at `fine`, armed by DevTools, and the log does not say which of the two suffixes was seen.
  - Part M's M7 reaches the over-budget sentence at the shipped default with no DevTools call, by wheeling out from the fit.
- **AK1's route:** M7's route with no DevTools call, continued notch by notch until the paused suffix shows, which is the over-budget state L6's log first sighted. I chose the default level over Part L's `fine` because E-1's block in `handleViewportChange` does not depend on the level, and the row then checks the shipped default.
- **Why the paused clause stands once reached (by reading):**
  - `emitResidencyStatus` sends `stalled` when `fillActivity` reads `"stalled"`, that is: tiles still queued, the budget flag set, and no headroom.
  - `ingestAndMaybeEstablishFrame` sets the flag (`manager.setOverBudget(true, …)`) on a trimmed batch and cancels that tile.
  - `drainQueueIfRoom` returns while the flag is set, so the queue holds until the next camera change.

## 4. The clause check (main at 9f33157d, by file and symbol)

Opening paragraph and Before paragraph
1. **"Runs only on a build carrying E-1's fix, main at or after 631693f7": true.** The `plannedUnderFlag && fits` block is in `handleViewportChange` (`candidateArmSession.ts`), and the form's Amendment 6 names the merge commit.
2. **"No duration appears": true** of the text.
3. **"A fresh launch with no DevTools call runs the default arm and tile size": true.** `DEFAULT_RESIDENCY_ARM` is `"candidate"` (`residencyArm.ts`). `DEFAULT_TILE_GRID_LEVEL` is `"medium"` (`tileGridConstants.ts`), through `opts.level ?? DEFAULT_TILE_GRID_LEVEL` in `TileViewportStreamManager`'s constructor.
4. **"`release/v0.2` does not carry E-1's fix": true by the record** (the form's §2.5 and its Amendment 1 item 20). I did not read the branch.

Step
5. **"Wheeling out notch by notch reaches the paused sentence, which then stands": true by reading.** The mechanism is the one in §3: `fillActivity` (`residencyStatus.ts`), `emitResidencyStatus`'s over-budget branch, the `outcome.overBudget` branch of `ingestAndMaybeEstablishFrame`, and `drainQueueIfRoom`'s early return in `tileViewportStreamManager.ts`. The code does not say which notch reaches it, so the step says "one notch at a time until".
6. **"The layer goes on above the drawn features; it is about as tall as the strip drawn first at its bottom is wide": cannot say, by this reading.** "About as tall as wide" is true by `grid_bounds` (317 × 316). "At its bottom", and so "above", rests on Part L's fixture note. I did not read the `parcel` grid-cell function. (Open point 4.)
7. **"Wheel in toward that point": cannot say.** The wheel zoom is deck.gl's own controller (`controller: true` in `WorkingCanvas.tsx`), whose source I did not read. My understanding that deck.gl zooms about the pointer is not a read. (Open point 3.)

Expected outcome
8. **The paused sentence, verbatim: true.** In `residencyStatusText`, the `candidate-over-budget` case with `viewportTotal === null` gives the no-total base; `emitResidencyStatus` always sends `viewportTotal: null`. With `stalled` set, `STALLED_SUFFIX` is appended. The base template and the suffix are byte-equal to the row's text, with `<N>` for the count.
9. **"By the time the wheel stops, that sentence has gone": true; case A of §2.3.**
   - In `handleViewportChange`, `plannedUnderFlag` reads true. Then `fits` reads true, because `applyTileViewportContext` (`WorkingCanvas.tsx`) returns `!plan.overBudget && !anyPartialInViewNow`. With no resident partial tile in the new view, that is true, and the step's blank point keeps the partial tiles out.
   - `setOverBudget(false)` runs, then the re-plan, then `manager.trackedTileCount > 0`, so `candidate-fill-progress` is sent. `nextResidencyStatus` reduces that to `null`, and the `status.residency` item in `App.tsx` renders no `.residency-status`.
   - Case C does not bear on the row. The row makes no reissue (no Apply, Clear, Colour by or Recover). The open's first look ended long before the wheel out (`UNTILED_FIRST_LOOK_ROW_LIMIT`). The new area has tiles to fetch, so tiles are tracked after the re-plan.
   - Timing named under AUTONOMY §31: the plan runs on the trailing edge of the debounce (`VIEWPORT_QUERY_MIN_INTERVAL_MS`, 120). This does not block, and it is why the sentence says "by the time the wheel stops".
10. **"No residency sentence shows while the new area fills": true.** In `emitResidencyStatus` the flag is clear, and `currentSettledState()` reads not-settled while `trackedTileCount > 0`, so nothing is sent. `standingWithinBudgetComplete` is false, because the over-budget branch set it false. The exception is a batch that trims, which is recorded case (4).
11. **"The new area's features draw with no further pan or zoom": true.**
    - The re-plan (`manager.onCameraChange` with the flag clear) issues the candidates the first plan skipped, and `setOverBudget(false)` drains the in-view queue (`drainQueueIfRoom`).
    - `ingestTileBatch` (`tileIngest.ts`) calls `planTileEviction` with `incomingVertices: batch.totalVertices` and protects the viewport's keys, so it evicts tiles outside the view to make room.
12. **The closing sentence, "Showing all features in view. `<N>` features loaded, including any outside the view.": true by reading, conditionally.** It holds when the cover is not truncated, every covering tile completes untrimmed, and nothing fails. Then `currentSettledState` reads `settled-complete`, `emitResidencyStatus` sends `settled: "complete"`, and `residencyStatusText` gives the within-budget template. I cannot say the cover's size at the step's zoom, which is why recorded case (5) exists.
13. **The Watch sentence: true,** as clauses 9 and 11.
14. **Recorded case (1), "the status line changing while the wheel still turns": true.** Each debounced plan runs `emitResidencyStatus`. The prune in `onCameraChange` drops queued tiles out of view, so the suffix can change while the wheel turns: `settled-partial` once nothing stays tracked.
15. **Recorded case (2): true.**
    - Over budget with no headroom, the skip line `if (this.overBudgetFlag && !headroomDespiteOverBudget) continue;` (`tileViewportStreamManager.ts`) drops every new candidate. `fits` stays false while the trimmed tile is in view, so nothing becomes tracked and `fillActivity` cannot read `"stalled"`. So wheeling out further does not bring the paused clause back.
    - After Ctrl+R the arm is the default (`currentArm = DEFAULT_RESIDENCY_ARM` in `residencyArm.ts`; Part L's correction of 2026-11-05).
    - The quoted suffix is byte-equal to `SETTLED_PARTIAL_SUFFIX` without its leading space.
16. **Recorded case (3), "drawn features of the paused view still inside the view: not run as written": true.** A resident partial tile in view makes `anyPartialInView` true, so `fits` is false and E-1's block does not run (form §2.4). The trimmed tiles are among the last issued, at the edge of the drawn area.
17. **Recorded case (4), "the over-budget sentence coming back means the view was not within the render budget": true.** With no camera change, only the `outcome.overBudget` branch of `ingestAndMaybeEstablishFrame` sets the flag. That happens when `ingestTileBatch`'s eviction plan cannot make room and the batch is trimmed.
18. **Recorded case (5), the string-6 sentence: true.** It is byte-equal to `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT`, sent on a within-budget `settled-partial` reading (`lastCoveringTruncated`, or a covering tile that never completed).

Totals: 18 sentences: 16 true, 0 untrue, 2 cannot say (6 and 7).

KNOWN-LIMITATIONS: item 7, and the "Not covered" comments on the first-look case (the over-budget sentence left from the first look, which is case C). The row does not contradict them and needs no change to them.

## 5. Estimates

About 26 lines in and 0 out: 1 blank, the heading, the opening paragraph, the Before paragraph, the 3-line table, the log heading and opening line, 9 log fields, and the blank lines between. Ceiling 50.

## 6. Open points

1. **The row's wording.** Place: §9's row and Watch line. The brief paraphrases them as they stood before Amendment 1 ("pan", "no second pan"); items 16 and 22 replace them with "pan or zoom in … whose view fits within the render budget" and "no second camera change". Choice: the original or the amended text. Recommendation: the amended text, as drafted. The row uses a zoom in because a pan at the paused zoom keeps an over-budget cover on this fixture, so after its fill the over-budget sentence would return and the row's premise would fail. The PLAN node's id says "a pan"; leave the id as it is.
2. **Where the row goes.** Choice: a new Part AK; L10 in Part L; or M19 in Part M. Recommendation: Part AK.
   - Part L requires a DevTools re-arm to `fine` after every Ctrl+R, which this row does not use.
   - Part M is the packaged clean-profile Part.
   - Recent pieces each get their own Part with a blank log (AA to AJ).
3. **The wheel zoom anchored at the pointer** (clause 7). Choice: confirm it, or change the step. Recommendation: before the commit, the reviewer confirms by symbol in the installed `@deck.gl/core` (9.3.9, per `WorkingCanvas.tsx`'s comment) that `Controller`'s wheel handler zooms about the pointer position. If it does not, the step changes to a drag that brings the blank point to the middle, followed by the zoom in. That drag is itself the camera change under test, and the words go to the advisor first.
4. **"A strip at its bottom"** (clause 6). Choice: keep it, or confirm it. Recommendation: keep it, since it is Part L's sighted fixture note; the reviewer may confirm it against the `parcel` grid cell in `engine/src/fixture.rs`.
5. **The dispatching ruling.** The brief names none beyond the form. The custodian adds its id to the Authority line before the form is committed.
6. **The blank log's shape** (ADV-2026-12-17-23 item 1). Choice: one line telling the operator to put each answer as whole fenced lines, or an empty fence under each field. Recommendation: the one line, as drafted, which is fewer lines with the same rule.
7. **"Read the last amendment first".** Choice: an AK0 row as in Part AJ, or the Before paragraph plus a log field. Recommendation: the Before paragraph plus the log field, as drafted, which keeps §9's "one walkthrough row".
8. **Who commits.** Amendment 1 item 18 makes the row the custodian's and keeps it outside the piece's files. Recommendation: a docs-lane worker appends it by script from this form's fence, and the custodian queues it.
9. **Which sitting.** The next sitting may run a `release/v0.2` build, and E-1 is not on that branch. Recommendation: queue AK1 for a sitting on a main build at or after 631693f7. The Before paragraph already says so.

## Files read

All under D:/wt/read-e1row-1217:
- `governance/forms/frontends/E-1-FIX-A-PAN-AFTER-A-PAUSED-VIEW-ISSUES-THE-NEW-VIEWS-TILES-PREREGISTRATION.md`: §0 to §3, §8 items 6 to 10, §9, §10 Amendments 1 to 6.
- `governance/forms/frontends/AC10-WORDING-5-THE-ATTRIBUTES-LINE-ON-MAIN-PREREGISTRATION.md` (whole).
- `frontends/shell/MANUAL-WALKTHROUGH.md`: the head through the Prerequisites, Parts K, L and M, Part L's and K's result logs in part, Part AJ and its log, and the Part headings.
- `frontends/shell/src/residency/residencyStatus.ts`: the types, `nextResidencyStatus`, `fillActivity`, the strings and `residencyStatusText`.
- `frontends/shell/src/residency/candidateArmSession.ts`: `HEADROOM_REFETCH_FRACTION`, `hasHeadroom`, `emitResidencyStatus`, the over-budget branch of `ingestAndMaybeEstablishFrame`, `handleViewportChange`, `onViewportChanged`.
- `frontends/shell/src/residency/residencyArm.ts` (by Grep).
- `KNOWN-LIMITATIONS.md`: item 7, and Grep spans of the "Not covered" comments.

## Paths needed and not given (read by Grep or in part)

- `frontends/shell/src/canvas/tileGridConstants.ts`
- `frontends/shell/src/canvas/WorkingCanvas.tsx` (`applyTileViewportContext`)
- `frontends/shell/src/canvas/tileIngest.ts` (`ingestTileBatch`)
- `frontends/shell/src/streaming/tileViewportStreamManager.ts` (skip line, `setOverBudget`, `drainQueueIfRoom`)
- `frontends/shell/src/streaming/viewportStreamManager.ts` (`VIEWPORT_QUERY_MIN_INTERVAL_MS`)
- `frontends/shell/src/App.tsx` (the `status.residency` item)
- `engine/src/fixture.rs` (`grid_bounds`)
- `engine/examples/make-fixture.rs`
- `engine/LOD-RESULTS.md` and `engine/tests/common/mod.rs` (Grep hits only)
- `governance/AUTONOMY.md` §21a to §21d
- `docs/PREREGISTRATION-TEMPLATE.md` (the Out-of-scope lines)
- `.github/workflows/governance-ci.yml` (the two check commands)
- `frontends/shell/e2e/citationIntegrity.test.mjs` (Grep, no hit)
- Not read: `@deck.gl/core`'s controller source (open point 3).

## Departures from the brief

- The row follows the form as Amendment 1 items 16 and 22 amend it, not the brief's paraphrase of the original §9 (open point 1).
- I read the code files listed above outside `src/residency/`, because the row's sentences reach them.
- I added `node scripts/plan/verify-quotes.mjs` and a check of the quoted strings to the checks, because the row quotes app strings verbatim.
- The first line names the place as a new Part, so "row id" is AK1.

REPORT PATH: state/drafts/2026-12-17-e1-walkthrough-row-a-pan-after-a-paused-view-draws-the-new-area-architect-draft.md

No call was refused.
