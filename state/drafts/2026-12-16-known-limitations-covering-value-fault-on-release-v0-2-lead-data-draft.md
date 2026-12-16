KL COVERING ON RELEASE/V0.2: CASE bears out; KINDS both; PLACE new item 77; OPEN POINTS: 8

"Bears out" here means the branch's code reads the same as main's. The probe was not re-run on the branch.

## 1. The case on the branch, against its code

The probe ran on main at e6f0d361. I could not read that commit; I compared the branch at 25ab5a28 with main at 069d5944. For every symbol below the two read the same, with the clause at the same four sites in `engine/src/stream.rs` on both. Cargo.lock pins duckdb and libduckdb-sys 1.10505.0 on both.

- **The three files open Ok, the covering is kept, and the sanity level is NotChecked.**
  - `judge_covering` and `field_path_exists` in `engine/src/dataset.rs` check the covering's names only. They return a finding only for NotAddressable or Absent. Their text is identical on both.
  - `sanity_check` returns NotChecked early when no format rule applied. Its reason string is identical on both, and it is the probe's reason. Otherwise it reads aggregates only (`covering_statistics`, `covering_sample`).
  - `describe_dataset` in `kernel/src/skp.rs` reports the covering as present whenever `ds.covering().is_some()`.
- **A query with an area leaves rows out.** This covers the struct-NULL row, the member-NULL row, the zeros row, the swapped row when the area only cuts it, and the inward row when the area meets only its margin.
  - `Dataset::build_sql` in `engine/src/stream.rs` appends the four comparisons in its bbox branch. The product reaches the plain scan arm at the end of that branch.
  - `stream_with_cancel`, `stream_projected_with_cancel` and `StreamPlan::for_publish` all plan with `IndexUse::Off`.
  - `produce` binds the view's xmax, xmin, ymax and ymin.
- **The query with no area (q1) kept every row.** `ViewportQuery::all()` reaches `build_sql`'s else branch, which writes no WHERE clause when there is no filter.
- **The NaN row's results** (read for q2 and q4, left out of q3 and q5) come from the same clause on the same DuckDB. The cause was not determined (the full-form draft's H-1), so the branch is the same only as far as the cause lies in the clause and DuckDB.
- **Every stream ends clean and nothing counts what was left out.**
  - `BatchStream::next_into` returns None, and `EngineSource::next_into` in `kernel/src/lib.rs` passes it on as the clean end.
  - `total_batches` returns None.
  - `StreamStats` counts rows produced, not rows left out.
- **The routes.**

| Route | Has an area | Reached | Path on the branch |
|---|---|---|---|
| Map's area queries | yes | yes | `open_engine_stream` in `kernel/src/lib.rs`, then `stream_with_cancel` or `stream_projected_with_cancel` |
| Tile streams | yes | yes | `mintAndStart` in `frontends/shell/src/streaming/tileViewportStreamManager.ts` sends each tile's own area |
| Current view export | yes | yes | `PublishScope::to_query`'s ViewportBbox arm in `frontends/shell/src-tauri/src/publish.rs`, then `run_inner` in `kernel/src/publish/mod.rs`, then `stream_for_publish` |
| `publish-bundle --bbox` | yes | yes | `kernel/src/bin/publish-bundle.rs` builds a query with an area and no filter, through the same `run_inner` |
| First look | no | no | `issueUntiledQuery` in `frontends/shell/src/residency/candidateArmSession.ts`: no area, limit `UNTILED_FIRST_LOOK_ROW_LIMIT` (10_000). Called with `reissueUnrestricted(null, …)` at an open and `requestViewport(null, …)` in `applyFilter` (both in `App.tsx`) |
| Whole dataset export | no | no | `ViewportQuery::all()` |
| Table | no | no | `tableSource.ts` queries with no area |
| describe | no | no | none |

- **Kinds covered.** Both kinds:
  - First kind: a NULL struct, a NULL member, a NaN member, and a box inverted on an axis.
  - Second kind: a finite, ordered box that does not cover its geometry (zeros, inward; the platform run's moved box is a lead only).
  - An infinite member was not tried, and the draft words leave it out.
- **Not settled:**
  - main at e6f0d361 itself; I compared main at 069d5944.
  - Why the NaN row is read for some areas and not others.
  - Infinite members.
  - The publish stream and `publish-bundle --bbox`: not run, only read.
  - Whether a feature drawn by the first look stays drawn after a pan away and back. The eviction in `frontends/shell/src/canvas/tileResidentSet.ts` was not traced, and the probe could not show it without the app.
  - Whether v0.1.0 behaves the same: I had no checkout of the tag.
  - One caller passes an area to the untiled query: the recovery after a refused Apply (`deps.getLastViewportBbox()` in `applyFilter`). Not traced further.

## 2. Where the words go

A new item at the end of the branch's list, **number 77**, after item 76 (the online-only file) in the section "On main since v0.1.0 — not in any release yet".

- **The number.** At 25ab5a28 the branch's items are 1 to 76 plus 85. The number follows the file's own rule ("the number is the last, so that no other number moves", item 76's comment).
- **Why not words in item 31.**
  - Item 31 is the human's wording on geometry types. Its covering sentence stays true.
  - The new case is a row whose geometry can be drawn, which item 31 does not cover.
  - ADV-2026-12-16-02 item 4 asks for one item.
  - The new item points to item 31, so it extends item 31 as ADV-2026-12-06-18 item 4 asks, without editing it.

## 3. The draft words

```
77. **A feature whose stored bounding box is missing, damaged or does not enclose it can be left out of the map and of an export of the Current view, and nothing says so.**
    A GeoParquet file can store a bounding box for each row, in the columns its `covering.bbox` names. The map loads what is in view one area at a time, and an export with **Current view** chosen reads one area, the extent the approval dialog's row-scope line gives. Each of these reads only the rows whose stored box meets its area, and the app does not check a stored box against its feature, when the file is opened or later. A feature whose stored box is missing, or has one of its four values missing, is left out of every such area. A feature whose stored box is the wrong way round in one direction, its smallest x larger than its largest x or the same for y, is left out of every area that does not hold the whole feature in that direction. A feature with a stored value that is not a number can be left out of an area it lies in, and can be read for an area it does not meet, so that an export of the Current view can carry it from outside the extent. A feature whose stored box does not enclose it, such as a box of four zeros or a box smaller than the feature, is left out of an area that meets the feature but not that box. A feature left out of an area is not drawn by that area's load, and an export of the Current view does not carry it. It can still be drawn when it is among the up to 10,000 rows the map reads first, from anywhere in the file, after the file is opened or the filter changes; whether it stays drawn after a pan or a zoom has not been tried. Nothing says that a feature was left out: the file opens with no notice, the status line can say *"Showing all features in view. `<N>` features loaded, including any outside the view."*, the row-scope line gives only the extent, and after an export the Rows count is the number of rows the bundle carries. An export with **Whole dataset** chosen reads no area and carries such features. Item 31 says what happens to a row whose geometry is null.
    *Found 2026-12-16 by a probe of the engine; the app was not run on such a file.*
```

Proposed source comment:

```
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in <the advisor's ruling> on lead-data's draft (state/drafts/2026-12-16-known-limitations-covering-value-fault-on-release-v0-2-lead-data-draft.md), under ADV-2026-12-16-02 part B item 4 and ADV-2026-12-16-03 item 10, for this branch with no fix; whether it carries one is the human's (ADV-2026-12-16-02 item 4). The number is the last, so that no other number moves. Evidence: the probe's report, state/consults/2026-12-16-covering-value-fault-probe-tester-report.md (files B, A and N, opened through Dataset::open and streamed through stream_with_cancel with ViewportQuery::all and ViewportQuery::viewport, on main at e6f0d36110f50acb81f06ec2f70f9d0aa155db44, with no app); the platform run, state/consults/2026-12-06-platform-run-empty-or-wrong-covering-box.md, a lead, through the kernel's viewport_query on main at 4c949646; lead-data's read, state/consults/2026-12-05-covering-value-lead-rows-a-query-with-an-area-may-never-draw-lead-data-read.md. Where this branch's code does each clause, at 25ab5a28f87d6a529e30da18e5347ed38aad0066, by symbol: Dataset::build_sql in engine/src/stream.rs, whose arm for a query with an area appends four comparisons of the covering's paths with the area's edges, bound by produce; stream_with_cancel, stream_projected_with_cancel and StreamPlan::for_publish all plan with IndexUse::Off, so the product reaches the plain scan arm; open_engine_stream in kernel/src/lib.rs (the map's queries) and mintAndStart in frontends/shell/src/streaming/tileViewportStreamManager.ts (each tile's query carries the tile's area); PublishScope::to_query in frontends/shell/src-tauri/src/publish.rs (Current view, a query with the extent; Whole dataset, ViewportQuery::all with no area) and run_inner in kernel/src/publish/mod.rs, which streams through stream_for_publish and counts rows_total; judge_covering and field_path_exists in engine/src/dataset.rs, which judge the covering's names only, and sanity_check, which reads no value under no format rule and otherwise only aggregates (covering_statistics, covering_sample); the clean end passed on by EngineSource::next_into in kernel/src/lib.rs, whose total_batches is None, and StreamStats in engine/src/stream.rs, which counts rows produced and none left out; residencyStatusText in frontends/shell/src/residency/residencyStatus.ts (the within-budget sentence); row_scope_sentence in frontends/shell/src-tauri/src/publish.rs; the summary's Rows in frontends/shell/src/publish/PublishPanel.tsx; issueUntiledQuery in frontends/shell/src/residency/candidateArmSession.ts with UNTILED_FIRST_LOOK_ROW_LIMIT in frontends/shell/src/canvas/tileGridConstants.ts, called with no area by reissueUnrestricted at an open and by applyFilter in frontends/shell/src/App.tsx. The same clause, the same three plans and the same open checks are on main at 069d5944b975b22b2886967f54758f184296d7fa, and Cargo.lock pins duckdb 1.10505.0 on both. Not covered: the app was not run on such a file; the probe ran on main, not on this branch; a stored value that is infinite was not tried; why a value that is not a number is read for some areas and not others was not determined; the publish stream and publish-bundle --bbox were not run and rest on the same Dataset::build_sql; whether a feature the first load drew stays drawn after a pan or a zoom was not traced (the eviction in frontends/shell/src/canvas/tileResidentSet.ts); the recovery query after a refused Apply, which carries the last area, was not traced; whether v0.1.0 does the same was not read. The drafts, consults and directives this comment names are on main and not in this branch's tree or history. -->
```

## 4. Every other place the words touch on the branch

**The status line** (`residencyStatusText`, `frontends/shell/src/residency/residencyStatus.ts`):
- The within-budget sentence's first clause is made untrue over a view where a feature was left out by its box. The template, verbatim: `Showing all features in view. ${status.residentFeatureCount} features loaded, including any outside the view.`
- Its second clause stays true: it counts the features the map holds.
- The over-budget sentence, verbatim (`viewportTotal` is always null in `candidateArmSession.ts`): `Showing ${status.residentFeatureCount} features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail.` It stays true in what it says, but the render budget is the only reason it gives.
- `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT` and `SETTLED_PARTIAL_FAILURE_TEXT` are not reached, because every tile completes. They stay true.

**The export:**
- Current view row-scope line. These are the same words, rendered from `row_scope_sentence`'s format string, not a byte copy: "row scope: the map's extent when Export interactive map… was clicked (xmin …, ymin …, xmax …, ymax …) — not the whole file". It stays literally true. Read as "the rows in that extent", it is not true for the cases the item names, and for a NaN box the export can carry a row from outside the extent.
- Whole dataset row-scope line, verbatim: "row scope: the whole file — every row the dataset contains". It stays true.
- `FILTER_SCOPE_SENTENCE`, verbatim: "This export uses the map extent, not your filter. It can include features your filter hides." It stays true.
- The summary's "Exported." and its Rows count (`PublishPanel.tsx`, from `run_inner`'s `rows_total`) stay true. The count is of the rows written.
- There is no Jobs entry on the branch: "Jobs" has no match under `frontends/shell/src`.

**Other KNOWN-LIMITATIONS items:**
- Item 7 quotes the within-budget sentence as the declared-partial contract. Its description of the words stays true; the sentence's claim does not hold in this case, and the new item says so.
- Item 8, verbatim sub-span: "under **Current view**, those whose bounding box meets the extent given in the dialog's row-scope line". It stays true if "bounding box" means the stored box. It is untrue for the NaN case, where the probe read a row whose stored box does not meet the area.
- Item 9 (a covering is required) stays true.
- Item 22 (the sanity check convicts, never confirms) stays true.
- Item 31, verbatim: "A stream for an area of the map reads only the rows whose `covering.bbox` values meet that area, so a null-geometry row whose bounding box is null as well is not read by such a stream: that stream does not stop for it, and the row is not drawn." It stays true, and the new item points to it.
- Item 41, verbatim: "It does not say why a feature in the view is not drawn: a filter may be hiding it, or it may not be loaded yet, and the app does not know which." It stays true. A feature left out by its box is one more cause it does not name.
- Item 42 (Current view publishes the area) stays true.
- Item 53 (covering names) stays true.
- Item 61 (Zoom to layer frames only what the map has held) stays true.
- Item 64, retired, verbatim: "When that filling settles, the status line says whether everything in view is shown." Made untrue in this case.
- Item 68 is a separate case and stays true.
- Item 85 (a covering named by a folder) stays true.
- The describe summary's row count (`DescribeSummary.tsx`) counts every row in the file and stays true.

## 5. Open points

1. **The number.** 77 is next on the branch, but main's item 77 is a different item ("Problems lists the same kinds of report…"). The branch's 76 already differs from main's 76. The advisor chooses 77 or a number that is free on both (88, after main's 87).
2. **The section.** The item goes in the branch's "On main since v0.1.0" section. Whether the fault is also true of v0.1.0, and so belongs in the v0.1.0 list as item 85 does, was not read: I had no checkout of the tag.
3. **The NaN export clause** ("can carry it from outside the extent") rests on the probe's `stream_with_cancel` run and on `stream_for_publish` having the same WHERE text. The publish stream was not run and the cause is not established. Keep the clause or drop it.
4. **Infinite values** were not tried and are left out of the words. The comment names them as not covered.
5. **`publish-bundle --bbox`** is reached but not named in the words. Whether the item names the command-line tool is the advisor's call.
6. **The first-look sentence** says whether such a feature "stays drawn after a pan or a zoom has not been tried". The eviction on the branch was not traced.
7. **Two other items.** Item 8's clause (untrue for the NaN case) and retired item 64's sentence are made untrue in part. Changing them would be a second place beyond "one item"; whether to do so is the advisor's call.
8. **The status-line twin's form.** ADV-2026-12-16-03 item 8 gives a late line to the status-line form on main. Whether the twin piece's form for this branch (strings-g-st-twin-on-release-v0-2) needs the same line was not read. It is the advisor's.

## Files read

**MAIN (D:/wt/read-cov-1216g, 069d5944):**
- `engine/README.md` and `kernel/README.md`: the Owner's index sections.
- Read whole:
  - `state/consults/2026-12-16-covering-value-fault-probe-tester-report.md`
  - ADV-2026-12-16-03
  - ADV-2026-12-16-02
  - ADV-2026-12-06-18
  - `state/consults/2026-12-05-covering-value-lead-rows-a-query-with-an-area-may-never-draw-lead-data-read.md`
  - `state/consults/2026-12-06-platform-run-empty-or-wrong-covering-box.md`
- The full-form draft: its first 200 lines and its headings.
- `KNOWN-LIMITATIONS.md`: searches for item numbers 76 to 199.
- `engine/src/dataset.rs`: the start of `sanity_check`, and `judge_covering`.
- `engine/src/stream.rs`: a search for the clause's sites and `IndexUse::Off`.
- `Cargo.lock`: a search for duckdb.

**RELEASE (D:/wt/read-covklv02-1216, 25ab5a28):**
- `KNOWN-LIMITATIONS.md`: lines 1–13, 105–131, 186–247, 317–343, 404–413, 436–455, 484–485, 513–518, 540–541 and 564–575, plus heading and term searches.
- `engine/src/stream.rs`: lines 905–1039, 1424–1503, 1586–1645 and 1690–1859; `for_publish`; the `build_sql` call in `stream_inner`; a search on `StreamStats`.
- `engine/src/dataset.rs`: `sanity_check` (start) and `judge_covering`.
- `engine/src/fixture.rs`: search only.
- `kernel/src/lib.rs`: searches for `open_engine_stream`, `next_into` and `total_batches`.
- `kernel/src/skp.rs`: a search for `covering_bbox`.
- `kernel/src/publish/mod.rs`: searches for `stream_for_publish` and `rows_total`.
- `kernel/src/bin/publish-bundle.rs`: lines 525–564 and a search.
- `frontends/shell/src-tauri/src/publish.rs`: lines 60–159 and a search.
- `frontends/shell/src/publish/PublishPanel.tsx`: lines 740–783.
- `frontends/shell/src/publish/PublishDialog.tsx`: search.
- `frontends/shell/src/residency/residencyStatus.ts`: lines 440–504 and searches.
- `frontends/shell/src/residency/candidateArmSession.ts`: lines 1280–1309, 1620–1659 and 1740–1787, plus searches.
- `frontends/shell/src/streaming/tileViewportStreamManager.ts`: lines 930–955.
- `frontends/shell/src/canvas/tileResidentSet.ts`: search.
- `frontends/shell/src/App.tsx`: lines 355–384 and a search.
- Search only: `frontends/shell/src/table/tableSource.ts`, `frontends/shell/src/admission/DescribeSummary.tsx`, `frontends/shell/src/admission/describeSummaryText.ts`, `frontends/shell/src/canvas/tileGridConstants.ts`, `Cargo.lock`, and a search for "Jobs" under `frontends/shell/src`.

REPORT PATH: state/drafts/2026-12-16-known-limitations-covering-value-fault-on-release-v0-2-lead-data-draft.md

No call was refused.
