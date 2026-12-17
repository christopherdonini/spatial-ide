C-3 AM.1 TEXTS AND KL90 READING: texts written; item 8 yes; item 31 yes; other clauses untrue of main 2
Read at: detached main @ cc924ab2c07e02c62eecf30563f6c2aac138e5d1 (D:/wt/read-c3am1b-1217).

## Task 1: the two texts for C-3's Amendment 1 (ADV-2026-12-17-08)

### Text A (ruling item 2, fourth bullet)

**The sentence:**
The ceiling of ADV-2026-12-16-39 item 5, 405 lines over four files (§0.1), is 414 by ADV-2026-12-17-08 item 2.

**Where it goes.** The anchor, byte-copied from the filed fence (verbatim), is the last bullet of item 18:
`- The stop past 450 stands.`
- It occurs once in the fence. The only other "stop past 450" in the draft is in point 1, which is outside the fence.
- The sentence goes right after the anchor, on the same line, joined by one space.
- The full line becomes (the same words): `- The stop past 450 stands. The ceiling of ADV-2026-12-16-39 item 5, 405 lines over four files (§0.1), is 414 by ADV-2026-12-17-08 item 2.`

**What it is made of.** It is composed: the architect's own words, inside item 18, which the fence already calls "the architect's count".
- "405 lines over four files" are the same words as the form's §0.1 bullet for ADV-2026-12-16-39 item 5, and as that ruling's item 5. They are not marked verbatim.
- 414 is item 19's total, from item 18's count.
- ADV-2026-12-17-08 item 2 is the ruling that takes that figure.
- None of it is the human's words.

Checked: §0.1 of the form carries the bullet "item 5: E-1's fix first, and the ceiling of 405 lines over four files with its stop (§2.7, §7)." (verbatim). ADV-2026-12-16-39 item 5 sets that ceiling (paraphrase).

### Text B (ruling item 3): the line that replaces item 22's lead line

It replaces the line that begins `New, the same words as the reviewer gate's D4`:

New, composed: the Old, then two sub-bullets indented under it. The first is the reviewer gate's D4, its first point, byte-copied. The second is the architect's words in place of D4's second point, taken by ADV-2026-12-17-08 item 3, because D4's second point names `isTilePartial` among the stand-in canvas's methods and `WorkingCanvasHandle` (`WorkingCanvas.tsx`) has no such method: `isTilePartial` is `TileResidentSet`'s, and the canvas's `applyTileViewportContext` passes it to `anyPartialInView`.

**Clause checks at cc924ab2c:**
- **D4's first point.** It is the reviewer gate's D4, first bullet: "its `pushTileBatch` decodes with the real `decodeBatch`, or else names what builds the batch;" (verbatim). This byte-matches the filed first sub-bullet after its indent.
- **No `isTilePartial` on the handle.** The `WorkingCanvasHandle` interface declares `getResidentCounts`, `isTileResidentInCandidateSet`, `isTileCompleteInCandidateSet`, `markTilePartial`, `markTileComplete`, `markTileResidentEmpty` and `applyTileViewportContext`. It has no `isTilePartial` method; that name appears there only inside doc comments.
- **`isTilePartial` belongs to `TileResidentSet`.** `TileResidentSet.isTilePartial(tileKey)` exists in `tileResidentSet.ts`.
- **The callback.** In the handle's `applyTileViewportContext` body, `anyPartialInView(tileSet.residentTileKeys(), (k) => tileSet.isTilePartial(k), …)` takes it from `tileResidentRef.current`.
- **The fixed second sub-bullet's words hold.** The handle's `isTileResidentInCandidateSet` reads `tileResidentRef.current.isTileResident`, and `getResidentCounts` on the candidate arm reads `tileResidentRef.current`.

### Other sentences of the fence that the two changes make untrue

1. **The opening paragraph's list of sources.** This sentence is now untrue as a closed list. Text A and item 22's second sub-bullet rest on ADV-2026-12-17-08, which it does not name. Verbatim:
   "The sources are the two form gates' reports at attempt 1, `state/consults/gates/2026-12-17-c3-fix-the-budget-check-counts-what-a-batch-would-add-form-gate-architect.md` (the architect gate) and `state/consults/gates/2026-12-17-c3-fix-the-budget-check-counts-what-a-batch-would-add-form-gate-reviewer.md` (the reviewer gate), and the ruling, `state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-03-c-3s-form-gates-the-architect-writes-amendment-1-from-both-reports-option-b-then-attempt-2.md`."
2. **Two lines that become incomplete, not untrue.** Each names ADV-2026-12-17-03 alone, verbatim:
   - "Entered under ADV-2026-12-17-03 items 2 to 9, read at main 9c918fcaeb76930d555980e45f62a2d43e191f26."
   - the heading "### Amendment 1 (2026-12-17, the architect's, under ADV-2026-12-17-03)".
   - Text B's code facts were checked again here at cc924ab2c. The draft's own check was at 9c918fca.
3. **Item 23:** none. Inside the fence, item 23 has no sentence on item 22.
   - The draft's clause-check note on item 22 is outside the fence. Its sentence "It has no `isTilePartial` (point 2)." (verbatim) stays true.
   - Its list of handle methods does not name `isTileResidentInCandidateSet`, but it does not claim to be complete, so it is not untrue.
4. Otherwise none.

## Task 2: the reading for the KNOWN-LIMITATIONS item on main (ADV-2026-12-17-09 item 8)

### Answer 1

**Item 8: yes.**
- The body's second-last sentence (verbatim): "Where item 8 speaks of a feature's bounding box meeting the extent, that is this stored box, and what this item says of a stored value that is not a number holds there too."
- Item 8 on main (verbatim): "under **Current view**, those whose bounding box meets the extent given in the summary's row-scope line."
- Reason:
  - `PublishScope::to_query` sends the extent as the query's `bbox`.
  - `stream_for_publish` plans through `StreamPlan::for_publish` (`IndexUse::Off`) into `Dataset::build_sql`, whose area arm compares the covering's columns (the stored box) with the area's edges.
  - So item 8's "bounding box" is the stored box, and the same SQL applies to a value that is not a number.

**Item 31: yes.**
- The body's last sentence (verbatim): "Item 31 says what happens to a row whose geometry is null."
- Item 31 on main (verbatim): "A row whose geometry is null stops, in the same way and whatever the encoding, any stream that reads it: an `engine.wkb` refusal names a null geometry, and the row is never drawn."
- Reason: `binary_value` in `engine/src/stream.rs` returns `EngineError::Wkb("row {row} has a null geometry")` for a null cell. Item 31's next sentence also covers a null box (verbatim: "a null-geometry row whose bounding box is null as well is not read by such a stream").

### Answer 2: other clauses untrue of main at the checkout

**(i) The approval dialog.**
- The clause (verbatim): "and an export with **Current view** chosen reads one area, the extent the approval dialog's row-scope line gives."
- What main has:
  - No approval dialog. `frontends/shell/src/publish/` holds `PublishPanel.tsx`, `client.ts`, `formatPublishRefusal.ts`, `types.ts` and their tests.
  - The approval is the Save picker's accept: `ShellPickerApproval` in `frontends/shell/src-tauri/src/publish.rs`, whose module doc says (verbatim) "The picker's accept is the approval".
  - The row-scope line is `summary.row_scope`, shown in the Export section's summary block (`PublishPanel`, element class `publish-row-scope`) and built by `PublishScope::row_scope_sentence`.
  - The one area read is the `bbox` that `PublishScope::to_query` builds.
- Main's own items:
  - Item 8 (verbatim): "under **Current view**, those whose bounding box meets the extent given in the summary's row-scope line."
  - Item 8's comment (verbatim): "the piece removes the approval dialog, and the item names the Export section's summary in its place."
- A dependent clause, not counted: the later "the row-scope line gives only the extent" is true of main's `row_scope_sentence`. But it takes its referent from the dialog clause.

**(ii) The box the wrong way round.**
- The clause (verbatim): "A feature whose stored box is the wrong way round in one direction, its smallest x larger than its largest x or the same for y, is left out of every area that does not hold the whole feature in that direction."
- What main has:
  - `Dataset::build_sql`'s plain-scan arm appends `{xmin} <= ? AND {xmax} >= ? AND {ymin} <= ? AND {ymax} >= ?` over the covering's columns.
  - `produce` binds the area's xmax, xmin, ymax, ymin in that order.
  - So in each direction a row is read only when its stored smallest value is at most the area's largest edge and its stored largest value is at least the area's smallest edge. For a swapped pair, that means the area holds the span between the two stored values.
- **Signed: the reviewer's finding holds on main too.** Such a row is left out of every area that does not hold that span. The span is the whole feature in that direction only when the stored values are the feature's own, swapped. The arm is the one the branch comment names, unchanged.
- Main's own items: none speaks of a box the wrong way round. The nearest clauses, verbatim:
  - item 31: "A stream for an area of the map reads only the rows whose `covering.bbox` values meet that area"
  - item 8: "those whose bounding box meets the extent given in the summary's row-scope line."

**The other clauses hold on main, read by symbol:**
- the tiled map: `mintAndStart` and its `viewportQuery` with the tile's box; the candidate arm is the production default through `shouldConstructCandidateSession`;
- no check of a stored box against its feature: `judge_covering`, `sanity_check`, `covering_statistics`, `covering_sample`;
- null comparisons in the same SQL;
- the first look: `issueUntiledQuery` with `UNTILED_FIRST_LOOK_ROW_LIMIT = 10_000`, issued with no area by `reissue(null, …)` at the open and by `applyFilter`'s `requestViewport(null, newFilter)`;
- the status line: `residencyStatusText`'s within-budget sentence;
- the Rows count: `PublishPanel`'s `<dt>Rows</dt>` from `outcome.rows`, which is `run_inner`'s `rows_total`. It is shown on a `success` outcome only;
- Whole dataset: `ViewportQuery::all()`.
- The two clauses that rest on the probe (a value that is not a number, a box that does not enclose its feature) depend on DuckDB's behaviour. The code alone does not settle them. On main the SQL is the same and `Cargo.lock` pins duckdb 1.10505.0.

### Answer 3: the comment's clauses that speak of the branch

The comment is the second fence of ADV-2026-12-16-08 (its item 3). Each clause is byte-copied:

1. "for this branch with no fix; whether it carries one is the human's (ADV-2026-12-16-02 item 4)." Main: no fix either. `Dataset::build_sql`'s area arm is the four comparisons. This item on main is ordered by ADV-2026-12-17-09 item 8 (paraphrase: the fix is not near).
2. "The number is the last, so that no other number moves." Main: the list's last item at the checkout is 87 ("A Save picker left open across a reload…"). Items 88 and 89 are not on main. The number is the custodian's to give (ADV-2026-12-17-09 item 8).
3. "Where this branch's code does each clause, at 25ab5a28f87d6a529e30da18e5347ed38aad0066, by symbol:" Main at cc924ab2c: every named symbol is present, and those read do as the comment says:
   - `Dataset::build_sql` and `produce`;
   - `stream_with_cancel`, `stream_projected_with_cancel` and `StreamPlan::for_publish`, all `IndexUse::Off`;
   - `open_engine_stream`, `mintAndStart`, `PublishScope::to_query`;
   - `run_inner`, with `stream_for_publish` and `rows_total`;
   - `judge_covering`, `field_path_exists`, `sanity_check`, `covering_statistics`, `covering_sample`;
   - `EngineSource::next_into`, and `total_batches` returning `None`;
   - `StreamStats`: `rows_generated`, with no left-out counter;
   - `residencyStatusText`, `row_scope_sentence`, `PublishPanel`'s Rows;
   - `issueUntiledQuery`, `UNTILED_FIRST_LOOK_ROW_LIMIT`, `reissueUnrestricted`, `applyFilter`.
   - The same on main.
4. "The same clause, the same three plans and the same open checks are on main at 069d5944b975b22b2886967f54758f184296d7fa, and Cargo.lock pins duckdb 1.10505.0 on both." Main at cc924ab2c: the same. `Cargo.lock` has duckdb version "1.10505.0".
5. "The sentence on item 8 is the advisor's reading of that item as it stands on this branch." Main: item 8 on main holds the clause read in Answer 1.
6. "the probe ran on main, not on this branch;" Main: the probe ran on main at e6f0d36110f50acb81f06ec2f70f9d0aa155db44, an earlier main commit, not at cc924ab2c.
7. "The drafts, consults and directives this comment names are on main and not in this branch's tree or history." Main: all four `state/` paths the comment names are in the tree at cc924ab2c:
   - `state/drafts/2026-12-16-known-limitations-covering-value-fault-on-release-v0-2-lead-data-draft.md`
   - `state/consults/2026-12-16-covering-value-fault-probe-tester-report.md`
   - `state/consults/2026-12-06-platform-run-empty-or-wrong-covering-box.md`
   - `state/consults/2026-12-05-covering-value-lead-rows-a-query-with-an-area-may-never-draw-lead-data-read.md`

## Files read (all under D:/wt/read-c3am1b-1217)
- **Whole:**
  - `state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-08-c-3s-amendment-1-taken-the-figures-become-129-and-414-the-architects-words-for-item-22-then-the-form-gates-attempt-2.md`
  - `state/drafts/2026-12-17-c3-fix-the-budget-check-counts-what-a-batch-would-add-amendment-1-architect.md`
  - `state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-09-section-d-taken-the-design-is-the-fix-the-file-statement-counted-a-design-packet-the-tile-half-merges-last.md`
  - `state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-08-the-v0-2-known-limitations-item-for-the-covering-fault-number-77-its-merge-waits-for-the-humans-word.md`
- **In part:**
  - `governance/forms/frontends/C-3-FIX-THE-BUDGET-CHECK-COUNTS-WHAT-A-BATCH-WOULD-ADD-PREREGISTRATION.md`: head and §0.1, plus a search
  - `state/consults/gates/2026-12-17-c3-fix-the-budget-check-counts-what-a-batch-would-add-form-gate-reviewer.md`: D4, by search
  - `state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-39-c3-fix-draft-taken-no-string-to-the-human-point-4-the-alternative-the-form-committed-now-a-lead-for-row-34.md`: item 5, by search
  - `KNOWN-LIMITATIONS.md`: items 7, 8 and 31 with their comments; item 6's comment; items 86 and 87; item 68's comment; item heads by search
  - `frontends/shell/src/canvas/WorkingCanvas.tsx`: the handle interface by search, `getResidentCounts`, the handle's mark and read methods, `applyTileViewportContext`'s body
  - `frontends/shell/src/canvas/tileResidentSet.ts`: by search
  - `frontends/shell/src/canvas/tileGridConstants.ts`: by search
  - `engine/src/stream.rs`: `build_sql`, the start of `produce`, `stream_for_publish`, `StreamStats`, `binary_value`, plus searches
  - `engine/src/dataset.rs`: `sanity_check` in part, plus searches
  - `frontends/shell/src-tauri/src/publish.rs`: module head through `ShellPickerApproval`, plus searches
  - `frontends/shell/src/publish/PublishPanel.tsx`: the succeeded block, plus a search; the folder listed by Glob
  - `frontends/shell/src/residency/candidateArmSession.ts`: the head of `issueUntiledQuery`, plus searches
  - `frontends/shell/src/residency/residencyStatus.ts`: by search
  - `frontends/shell/src/App.tsx`: the head of `applyFilter`, the candidate arm's `reissue` binding, the first look, plus searches
  - `frontends/shell/src/streaming/tileViewportStreamManager.ts`: by search
  - `kernel/src/lib.rs` and `kernel/src/publish/mod.rs`: by search
  - `Cargo.lock`: by search
  - the four `state/` paths in Answer 3, item 7: by Glob only

REPORT PATH: state/consults/2026-12-17-c3-amendment-1-two-texts-and-known-limitations-item-90-reading-architect.md
No call was refused.
