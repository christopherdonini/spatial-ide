VERDICT: PASS WITH NOTES — v0.2 twin 6 at bd8c9d906, architect: beyond the approved piece nothing; rows of 2.2 right 17 of 17; orders walked 24, complete said with rows missing in 0; untrue clauses: the note 2, comments 0; other items made untrue 0; the list of what differs from main lacks 2; sights clear (7 and 8 settle at the words commit); blocking findings 0; posture (a) nothing (b) nothing (c) nothing
Reviewed: cut/v0-2-after-a-cancel-a-move-fills-the-view @ bd8c9d90675ed2b9d2ba2a57d197becc8fddaf21

I read; I ran nothing. Every run named below is the worker's or the tester's, cited as their report. Text in quotation marks is copied from the source; everything else is paraphrase.

## 1. What the human approved

Nothing goes beyond ADV-2026-12-26-10 item 2.

- The range holds 6 files: 4 product files (37 lines added and removed) and 2 test files (166 lines), 203 in all, within §7.
- One product statement changes. `relinquishFill` in `candidateArmSession.ts` now runs `tilesEndedShort.add(tileKey);` where it ran `if (!tilesEndedShort.has(tileKey)) canvas?.markTilePartial(tileKey);`. The other product lines are comments.
- Every changed product line is PR 496's, by side-by-side reading of the two diffs. Only the lines around them differ.
- None of the five things of §0 is carried.
- No ADR, limitation, QUICKSTART, walkthrough, Rust, lockfile, workflow or capabilities file is in the range.
- The tests are main's, except for K4's `cap.value = 20;`, K5's added line on the second query for T, the header's words on 20 in F7 and K4, F12's line order, and the OBSERVED lines taken afresh at 6442eab6a.

## 2. The repair on this branch

It stands without the pieces it was built beside. All 17 rows of §2.2 are right.

- **Cause and cure.** The press marked a stopped tile as partial. `applyTileViewportContext` then answered false, `setOverBudget(true)` followed, and `drainQueueIfRoom` returned at once. Now the press writes only the record `tilesEndedShort`. `isTileWhole` reads that record, so the plan asks for the tile again; `isTileCutShort` does not, so the latch stays down.
- **Who still marks.** After the change `markTilePartial` has two kinds of caller: `onTileSuperseded` with `budgetCancelledTileKeys`, and the first look's row limit under `INITIAL_TILE_KEY`. A press alone reaches neither, because `relinquishOutstanding` never calls `onTileSuperseded`.
- **Without the drop of a waiting view.** A press inside the 120 ms wait does not stop the waiting plan, as before this twin. That plan now fills the view instead of stopping at three tiles. No sentence shown becomes untrue; the press simply does not hold. The branch's note of 2026-12-23 and item 64's comment already say this.
- **The latch at a press.** `relinquishOutstanding` leaves the latch as it was. The next plan sets it anew from the marks.

## 3. The orders

I walked all 24: 9, 10, 12, 20 and 22 to 24 on this branch's code, and 1 to 8, 11, 13 to 19 and 21 of the piece's form.

**Complete said while a stopped tile was unfinished: none.** The record empties a tile only when a stream of it ends clean, or when a new load clears every tile.

| Order | What the code does here | Told right |
|---|---|---|
| 9, 24 | Rows already held are counted again as they arrive, so near the budget a new stream can be cut. The budget line can then stand over a view within the budget. This is item 98. | yes |
| 10 | The new ask fails: the failed-part sentence. The branch does not tell the cause above the map. | yes |
| 12 | Apply, Clear, a card change or Colour by empties the record and the marks. | yes |
| 20 | A larger map does not ask for the added ground. This is item 39. | yes |
| 22 | A press inside the wait does not hold; the plan runs and fills. | yes: §1.3, the table, the note and the PR body |
| 23 | A move after a press with no tile frame is not planned if its wait ends before the first look does. | yes |

**The budget line over a view within the budget, outside item 98.** One case remains, and the form names it: a tile the budget itself had cut that stays in view (order 8, §1.3, node `an-area-cut-at-the-render-budget-is-not-asked-for-again-while-it-stays-in-view`). No order shows that line after a press alone.

Item 97's pause can also follow a press, where the latch truly stood. The status then says some areas were not loaded, which is true, and item 97 covers it.

## 4. ADR-028's note

**Heading, whole:**

```
## Appended note, 2026-12-26 (the advisor's ruling under the delegation of 2026-11-13), on release/v0.2: a tile stopped by a Cancel is asked for again by a plan that covers it, and is not counted as the render budget
```

| Clause (paraphrase) | Result | Symbol |
|---|---|---|
| Trigger: at most three asked for, the rest held, the budget named | true | `applyTileViewportContext`, `drainQueueIfRoom` |
| The stopped tile is kept in the record and not marked | true | `relinquishFill` |
| A plan that covers it asks again | true | `isTileWhole`, `handleViewportChange` |
| No complete reading before a clean end or a new first look | true | `tilesEndedShort` |
| After a Cancel alone a later plan does not set the latch | true | `isTileCutShort` |
| Amendment 2 (a) now holds of how such a plan asks | true | `relinquishOutstanding` |
| What it supersedes in the two notes of 2026-12-22 | true | `onTileSuperseded` |
| First-look rows still marked at the row limit, latch does not count them | true | `INITIAL_TILE_KEY` |
| What does not change | true | the manager, `residencyStatus.ts` |
| A budget-cut tile sets the latch at each plan "until a new stream of it ends clean with no batch cut" | true but incomplete: it also ends when the map lets the tile go | `evictTile`, `clearTile` |
| "without headroom nothing new is asked for" | **untrue as written** | `onCameraChange` |
| Rows held are counted again; a new stream can be cut | true | `ingestTileBatch` |
| A Cancel inside the wait does not stop the plan | true | `relinquishFill` |
| "that plan now asks for every tile its view lacks, as any plan does" | **untrue as written**: too wide | the cover's bound and the queue's limit |
| A move with no tile frame is not planned if its wait ends first | true | the debounce's frame check |
| Consequences and Reopen | true | none |

- **The headroom clause.** `onCameraChange` works out headroom from the latch as the earlier plan left it, before `handleViewportChange` calls `setOverBudget`. A plan that comes back to a cut tile with the latch down can therefore ask for up to three tiles without headroom. The worker's report found the same by reading.
- **The wide clause.** The form's own table already gives the narrower words, but its whole text still has the wide ones.
- **Main's note** has the same headroom clause. That goes to the advisor.
- **Contradictions.** None with the Decision, the amendments or the notes above it on the branch.
- **Pointers.** Nothing the branch lacks. The four earlier notes are there, and the node is named as "in main's plan".
- **The later merge.** A conflict at the end of the file only. Main's note stands alone; this one is a dated note about the branch.

The corrected note, whole, is under "Corrected words".

## 5. The clause tables

**(a) Comments of the four product files: all true.**

| Comment | Result | Symbol that shows it |
|---|---|---|
| `applyTileViewportContext`, interface doc (`WorkingCanvas.tsx`) | true | `onTileSuperseded`, `budgetCancelledTileKeys` |
| `isTileCutShort` doc (`tileResidentSet.ts`) | true | the same callers |
| `relinquishFill` interface doc | true | `relinquishFill` |
| `tilesEndedShort` doc | true | its writes and its clear |
| `isTileResident: isTileWhole` accessor comment | true | `isTileWhole` |
| Comment at `tilesEndedShort.clear()` | true; repeats one clause; main's words, no change asked | the new load |
| Loop comment in `relinquishFill`, a budget-cut tile keeps its mark | true | the press neither sets nor clears a mark |
| `TileResidencyAccessor.isTileResident` doc (manager) | true | `isTileWhole` |

Comments left as they were are also still true: the docs of `markTilePartial`, `isTileWhole`, `TileEntry.partial` and `relinquishOutstanding`, the fit block's comment on a Cancel inside the wait, `App.tsx`'s Cancel comments, and `residencyStatus.ts` where it names a Cancel.

**(b) The words that come out.** Each goes whole, and what stays reads right and is true.

| Place | What goes | What is left |
|---|---|---|
| Item 115 | its column-0 line, title, paragraph, comment, one empty line | item 116 must keep its own column-0 line |
| Item 7 | the pointer paragraph, its comment, the empty line before | right |
| Item 39 | the same | right |
| Item 68 | one sentence and its comment | "A pan or a zoom asks again for the tiles of the new view that are not loaded, unless the render budget is full" is true again |
| Item 97 | the last sentence and its comment | ends "Found by reading the code; not run in the app.", right |
| QUICKSTART | the pointer | the paragraph ends "These are declared limits, not glitches (`KNOWN-LIMITATIONS.md`, item 7).", right |
| Walkthrough row L3 | the pointer | the expectation is true again; the verdict of 2026-09-06 stays in the result log |

The 17 lines out of KNOWN-LIMITATIONS agree with §7. I found no other pointer to item 115 in KNOWN-LIMITATIONS, QUICKSTART, README or the walkthrough.

**(c) Other items.** None is made untrue.

| Item | With this twin |
|---|---|
| 7 | true |
| 39 | true |
| 56 | true |
| 58 | speaks of attribute columns; not touched |
| 64 | true, with its comment's exception on a Cancel inside the wait |
| 68 | true, with its comment |
| 97 | true |
| 98 | true; a stopped area loaded again is one more way rows come again, and its words give examples only |
| 110 | true, with its comment's two mentions of a Cancel and a stopped tile |
| 116 | not touched |

Also still true: the paragraphs after item 15, items 67, 101, 102 and 107, and walkthrough rows E5 to E7, H1 to H3, K1 to K7, L1, L2, L4 to L6, L9 and M7. Items 117 and 118 come in a later piece of words.

## 6. What still differs from main

The five points of §0 are right. The list lacks two. Neither makes a clause untrue; both belong in the closing amendment.

1. **The first look's generation mark.** Main has `untiledLookGeneration` in `issueUntiledQuery` and `reissueUnrestricted`. The branch compares only `untiledStreamHandle`.
2. **A failed first look.** The branch records it in `failedCoveringTerminals` under `INITIAL_TILE_KEY`; main does not, by its ADR-028 note of 2026-12-24 on a failed first look. On the branch, a first look that fails after a move's plan still gives the failed-part sentence.

## 7. Section 8, the sights

| Sight | Result |
|---|---|
| Last twin's 2 to 5 | clear |
| Last twin's 11 to 13 | clear; the OBSERVED lines were taken afresh at 6442eab6a |
| Last twin's 15 to 17 | clear; no words are in the range yet |
| Last twin's 18, with this piece's words | clear; no speed claim |
| This form's 1 to 6, 9 to 11 | clear |
| This form's 7 and 8 | nothing in the diff offends; they settle at the words commit, for the reviewer's narrow read |

## 8. The PR body and the release texts

**The PR body** is true in the main. Three sentences are too strong or too wide (D-2 to D-4), it lacks some facts (D-5, D-6), and its status paragraph must be brought up to date before ready (D-1). All are Documentation. The K4 and K5 changes, the press inside the wait, the move during the first load and the budget points are there and true.

**The release texts** (ADV-2026-12-21-01, fences T and N). No sentence speaks of a Cancel, a move or the render budget, so this twin alone makes none untrue. For the advisor, already standing before it:

- "A file with no `id` column now opens.", under "Since v0.1.0", has not fitted since twin 3 (item 106).
- "The operator sat rows of the manual walkthrough for this release, in sittings up to 2026-12-16." is true, but does not say the repairs came after.
- ADV-2026-12-26-22 item 3 already orders the count of "one more" fault changed.
- ADV-2026-12-26-23 item 3 orders the release-text work again when the sixth twin is at its build gates. That point is reached.

## 9. The seventh twin

Nothing here stands in its way.

- **`WorkingCanvas.tsx`.** By main's form for the memory piece, that piece changes three places in the mount effect. This twin changes one comment line in the interface doc.
- **`KNOWN-LIMITATIONS.md`.** Item 115 goes from directly above item 116, which the seventh twin takes out. Its node depends on this one, so it is built after this merge. Item 116's column-0 line must stay now and go with item 116.
- **The piece with items 117 and 118** lands at the same place, so it and the seventh twin go one after the other.

I found no branch form for the seventh twin on main at ee7138d0.

## 10. The human's three rules

- "Opening a tool never moves the map.": kept. No camera write is in the range.
- "Scrolling never changes a control that is not open.": kept. No control or scroll handler is touched.
- "An operation says which records it will use, and how many when that is known, beside its button.": kept. A Cancel uses no records, and the stopped sentence still gives the number of features kept.

## 11. Posture

Posture (a): changes nothing. The range touches no trust boundary, outside input or secret.
Posture (b): changes nothing. The same `viewport_query` tickets go over the same admitted channel; after a press there are only more of them.
Posture (c): changes nothing. No page call, command or capabilities file is in the range.

I judged these from the diff. I did not open docs/09, ADR-019 or ADR-020.

## Findings

None blocks.

- **A-1, Architecture.** The note's clause on the plan after a Cancel inside the wait is too wide. Evidence: the cover's bound and the queue's limit; order 17 of the piece's form. The note is not on the branch yet, so this is settled by the words that go in.
- **A-2, Architecture.** The note's headroom clause is untrue where the latch is down when the plan runs, and its "until" is incomplete. Evidence: `onCameraChange` and `setOverBudget` in the manager; `evictTile` and `clearTile`. Settled the same way.
- **D-1, Documentation.** PR body, the paragraph that begins "**Draft: the runs in the app, both build gates and the words of the limitation are still to come.**", and the sentence "Both build gates will say so of each in their own words." Bring both up to date before ready.
- **D-2, Documentation.** PR body: "never did" is too strong. Apply again, or a zoom in, brought the areas back. Pair below.
- **D-3, Documentation.** PR body: the mark did not hold back every later request. Three came at each move. Pair below.
- **D-4, Documentation.** PR body: the button can still stand with nothing running where the budget itself cut an area. Pair below.
- **D-5, Documentation.** PR body, its list of sentences. Add "Filling has finished for this view — some areas were not loaded; pan or zoom to load them." for a view that needs more areas than one plan can ask for. Add the empty line shown while the view fills. Say that near the budget the budget line can come sooner than on main (order 9).
- **D-6, Documentation.** PR body, against §9 item 8. Add:
  - that the app was run on Windows alone, in a development build;
  - the tester's runs: on the base 1 valid start of 2, which showed the fault; at the head the small drag 2 of 2, the zoom out 2 valid, the large move 2 valid of 4, each with the view whole, the complete sentence and the button gone;
  - that the three e2e suites were green and none of them presses Cancel;
  - what was read and not run: orders 9 and 24, a zoom past one plan's reach, a press inside the wait, a move with no tile frame, and macOS and Linux.
- **D-7, Documentation.** §0's list lacks the two differences in part 6. For the closing amendment.

**Evidence: no finding.** The worker reports 5 red tests before the change, each of the four mutations red at its claim line, 1646 tests in 129 files, and `npm run verify` at exit 0. The tester reports no over-budget line after a press at the head. No test in the notices folder was reported past its limit.

## Corrected words

**ADR-028's note, body whole.** It is a record under the advisor's ruling, not the human's wording.

```
**Trigger.** After a Cancel had stopped a tile that had delivered rows, a plan for a view that kept that tile asked for at most three tiles and held the rest, and the status named the render budget, also over a view within it. That met Amendment 3's first reopen condition. **What changes.** A tile stopped by a Cancel is kept in the session's record of tiles that ended short, beside those whose stream failed, and the Cancel no longer marks it as cut short on the canvas. A plan whose view covers it asks for it again, as for any incomplete tile. No view that covers it reads complete before a stream of it has ended clean, or a new first look has let every tile go. After a Cancel alone, a later plan therefore no longer sets the over-budget latch. Amendment 2 (a)'s sentence that future planning is unaffected now holds of how such a plan asks for its tiles; this note does not change which views are planned after a Cancel. **What it supersedes.** The latch paragraphs of the two notes of 2026-12-22, in what they say of a tile stopped before its end: of the resident tiles the round's membership covers, the latch now counts those cut at the budget, by a trimmed batch or by the session's own stop for the budget, and none for a user's stop alone. The first look's rows are still marked when that look reached its row limit, and the latch still does not count them. **What does not change.** The latch still counts a tile that the budget cut, also through a Cancel. What a Cancel stops, the protection, the cover, the drain rule and the words of every status sentence are as before; when some of them are shown changes. **What is left.** A tile that the budget cut makes each plan whose view holds it set the latch, also for a view that needs less, until a new stream of it ends clean with no batch cut or the map lets the tile go: where the latch already stands and there is no headroom, nothing new is asked for; otherwise at most three tiles are, and the rest waits. The node `an-area-cut-at-the-render-budget-is-not-asked-for-again-while-it-stays-in-view` in main's plan holds it. On this branch rows the map already holds are counted again when their tile is loaded again, so near the budget the new stream of a stopped tile can itself be cut. A Cancel pressed while a view waits to be planned, a move's or a fitted view's, still does not stop that plan if a tile frame exists when the wait ends, as the note of 2026-12-23 says; that plan now asks for its tiles as any other plan does. A move made after a Cancel while no tile frame exists is not planned if its wait ends before the first look does. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **Reopen.** The over-budget sentence raised by a Cancel alone, or the complete sentence over a view that covers a tile a Cancel stopped and no later stream finished, reopens this as a defect.
```

**PR body, D-2** (the worker's words):

```
OLD: Before, at most three of the missing areas came, the rest never did, and the status line said
NEW: Before, when an area the Cancel had stopped had already brought some of its features and was still in view, at most three of the missing areas came at each move, the rest waited, and the status line said
```

Check: features already brought, `markTilePartial` acts only on a tile the canvas holds; still in view, `applyTileViewportContext` counts the round's covered tiles; three at each move, the issue limit before the latch stops the drain.

**PR body, D-3** (the worker's words):

```
OLD: and that mark held back every later request.
NEW: and while such a tile was in view that mark held back all but three requests at each move.
```

Check: as D-2.

**PR body, D-4** (the worker's words):

```
OLD: no longer stays after a press with nothing running, since no button stands there.
NEW: no longer comes from a press with nothing running after such a move, since the button is gone then. Where the budget itself cut an area, the button can still stand with nothing running.
```

Check: button gone, C5 and the tester's runs at the head; the budget case, order 8 with tiles still queued behind the latch.

## To the advisor

1. The note's heading and its corrected body (A-1, A-2). If the reviewer's words differ, both sets go to you.
2. Main's ADR-028 note has the same headroom clause. Whether main gets an appended correction is yours to rule.
3. The release-text work is due again by ADV-2026-12-26-23 item 3, with the standing sentences in part 8.
4. The words that come out by §2.5: this gate finds each removal whole and what is left true.
5. The two differences for the closing amendment (part 6).

## Files read

**Whole.**
- In `D:/wt-data/twin6-bgate-1226/a`: diff.txt, numstat.txt, log.txt, piece-496.diff, worker-report.md, tester-report.md, pr-body.md.
- On main: this twin's form, the piece's form, both form gates; ADV-2026-12-24-21, ADV-2026-12-26-10 with its approval, -22, -23, -29, -32, -34; the draft ADV-2026-12-21-01.
- On the branch: ADR-028.

**In part.**
- On the branch: `candidateArmSession.ts`, `tileViewportStreamManager.ts`, `WorkingCanvas.tsx`, `tileResidentSet.ts`, `App.tsx`, `residencyStatus.ts`, KNOWN-LIMITATIONS, QUICKSTART, README, MANUAL-WALKTHROUGH.
- On main: `candidateArmSession.ts`, `WorkingCanvas.tsx`, ADR-028's end, PLAN.yaml, the last twin's form and its architect gate, the memory piece's form to its §3.

**Folders listed or searched by pattern**, all in the main worktree: `docs`, `docs/adr`, `state`, `state/consults`, `state/consults/gates`, `state/directives`, `state/drafts`, `governance/forms/frontends`. The evidence folder's reports were also searched.

## What I did not read

The twin's own checkout; the reviewer's build gate; docs/01, docs/02, docs/09, ADR-006, ADR-019 and ADR-020; limitation items that do not speak of these matters; the walkthrough's result logs.

## Departures from the brief

- Several reads printed more than about 200 lines, or very long comment lines.
- I read some files on main beyond those the brief names: ADV-2026-12-26-22 and -23, the memory piece's form, and one search of PLAN.yaml.
- One search over `state` ended at its time limit with incomplete results. A narrower one found the file.
- One search printed more than the tool shows, and the tool kept a copy outside the allowed folders. I did not open it.
- Two last searches named paths that do not exist in the read worktrees. They returned nothing, and nothing here rests on them.
- I changed nothing and created no file.

REPORT PATH: state/consults/gates/2026-12-26-v0-2-twin-6-after-a-cancel-a-move-fills-the-view-build-gate-architect.md

No call was refused.

---

**Filed by the custodian as the architect gave it, unchanged. By the report's own words, posture was judged from the difference, and docs/09, ADR-019 and ADR-020 were not opened; the reviewer's gate says it apart.**
