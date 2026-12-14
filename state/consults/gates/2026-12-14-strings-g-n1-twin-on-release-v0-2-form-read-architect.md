# G-N1's twin on release/v0.2: the architect's narrow read of the branch's Dataset::build_sql at the form's commit 820ac6ea

*Filed by the custodian. The report of the architect's narrow read that ADV-2026-12-14-10 item 4 orders (`state/directives/2026-12-14-advisor-ruling-adv-2026-12-14-10-g-n1s-twin-item-8s-words-for-the-branch-no-adr-024-note-the-form-may-be-written.md`), at the twin's form as committed on main (820ac6ea28fc40ae005e3381eaf384773153dd27), of release/v0.2 at 4c7f9dd553866f8291b9780634bd23f614168ed1 in a read-only worktree, before any code (node:strings-g-n1-twin-on-release-v0-2@form-read-architect, attempt 1). By the facts script its first call was at 2026-12-14T17:20:04.699Z and its last at 2026-12-14T17:22:18.404Z, on claude-opus-5-5 alone, its calls Read 40, Grep 22, SubagentHandback 1, none in the main checkout. Received before 2026-12-14T17:22:49Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (8023 bytes, sha256 a4c69684d4decdbf8677b82ecf9b3b7b406bea6d2d03ddd007ccdb13ab66b798). Below the rule, those bytes unchanged.*

*Gate-log row 1121 (state/gate-log.json).*

---

G-N1 TWIN FORM READ AT 820ac6ea, ARCHITECT: PASS; bounding box meets true; the dialog's extent true; whole dataset all rows true; hidden rows in scope true; differs from main's ground no; read at release/v0.2 @ 4c7f9dd553866f8291b9780634bd23f614168ed1, the form on main @ 820ac6ea28fc40ae005e3381eaf384773153dd27

The branch commit is the one the brief gives for the worktree. I ran no git, so I have not checked it myself.

## Answers

**1. "whose bounding box meets the extent": true.**
- Under Current view, `PublishScope::to_query` (frontends/shell/src-tauri/src/publish.rs) puts the click's box into `ViewportQuery.bbox`.
- The kernel's publish run (kernel/src/publish/mod.rs) streams `req.query` through `Dataset::stream_for_publish`. That is the only stream call under kernel/src/publish, which I checked with Grep.
- `stream_for_publish` (engine/src/stream.rs) uses `StreamPlan::for_publish`, which has `index_use: IndexUse::Off`.
- In `Dataset::build_sql` with `IndexUse::Off`:
  - the RowGroups block is skipped;
  - `admitted` is `None`, so no candidate ranges are added;
  - there is no filter clause, so `open_where` writes only " WHERE ";
  - the plain covering-box test is then appended, verbatim: `"{xmin} <= ? AND {xmax} >= ? AND {ymin} <= ? AND {ymax} >= ?"`. Each placeholder is the dataset's covering column (`c.xmin.to_sql()` and so on, from `self.covering()`);
  - the comment above it, verbatim: "Intersection, not containment: a feature whose bbox overlaps the viewport is in."
- `produce` (stream.rs) binds the parameters in this order: the path, then view.xmax, view.xmin, view.ymax, view.ymin. The comment there, verbatim: "Bbox intersection: feature.xmin <= view.xmax AND feature.xmax >= view.xmin, etc."
- The test is therefore covering.xmin <= view.xmax AND covering.xmax >= view.xmin AND covering.ymin <= view.ymax AND covering.ymax >= view.ymin. All four comparisons are closed (<=, >=).
- A row whose box only touches the extent's edge (covering.xmin = view.xmax, for example) is in.
- The coordinates are the dataset's own:
  - `bbox_crs` is `None` (`to_query`), so `stream_inner`'s CRS check does not apply;
  - nothing in the engine path reprojects (paraphrase of the `Bbox` doc and the `stream_inner` comment).
- A dataset with no covering columns refuses the whole stream with `NoCoveringBbox`. That refusal writes no bundle, so it chooses no rows.

**2. "the extent given in the dialog's row-scope line": true.**
- `prepare_with_progress` builds `query = scope.to_query()` and `row_scope = scope.row_scope_sentence()` from the same `PublishScope` value.
- The `ViewportBbox` arm of `row_scope_sentence` formats the same four `JsBbox` f64 fields with `{}`. Verbatim fragment: "(xmin {}, ymin {}, xmax {}, ymax {})".
- `to_query` copies those same four f64 values, field for field, into the engine `Bbox`.
- `prepare_with_query` stores `query` in `PendingAttempt` and puts `row_scope` into `PublishPromptData.row_scope`. `execute_with_progress` takes `pending.query` unchanged.
- Nothing between the two rounds, widens or reprojects. Rust's `{}` Display for f64 prints a decimal that parses back to the same f64; that is std behaviour, which I did not read in this repo.
- Not read: that `PublishDialog.tsx` renders `row_scope` unchanged. The form's §2.1 says it does.

**3. "under Whole dataset, all of them": true.**
- The `WholeFile` arm of `to_query` returns `ViewportQuery::all()` (stream.rs), which sets bbox, bbox_crs, limit and filter all to `None`.
- With no bbox and no filter, `build_sql` writes no WHERE and no LIMIT, only `ORDER BY` the identity's source column.
- The kernel's partition loop writes every batch the stream delivers. A ceiling (`check_streamed_features`, `MAX_PUBLISH_PARTITIONS`) or a null geometry (`binary_value` in stream.rs) fails the whole publish, so no bundle is written. No row is dropped silently.

**4. "Rows your filter hides are in the bundle when they fall in the chosen scope": true.**
- `to_query` sets `filter: None` in both arms.
- `preflight_pinless_parts` (kernel/src/publish/mod.rs) refuses any `req.query.filter.is_some()` with `RowFilterNotRecordable`, so no path carries a filter.
- `build_sql` adds a filter clause only from `q.filter`, which is always `None` here. A hidden row is therefore selected exactly when the scope selects it.

**5. Against main's ground (G-N1's Amendment 1 text): no difference.**
- The amendment says that `build_operation` only records `Filter::CoveringBboxIntersects`. The branch's `build_operation` does the same: it builds the filter from `req.query.bbox` and selects nothing.
- It says rows are chosen by `Dataset::build_sql`, reached through `Dataset::stream_for_publish` with `IndexUse::Off`, by closed comparisons of each row's covering box in the dataset's own coordinates. The branch is the same on every point.
- I compared against the amendment's text only, as the brief says.

**6. Other things on the path that could make the rows sentence untrue: none found.**
These observations are not findings:
- (O1) "Bounding box" means the file's own covering columns, the box the engine compares, as the brief defines it. A GeoParquet writer may round those columns outward. A row whose geometry misses the extent but whose covering box meets it is then in. The sentence says "bounding box" and the engine compares the covering box, so the sentence stays true.
- (O2) I did not read the coordinate frame of `getViewBox`. The sentence names the extent "given in the dialog's row-scope line", which is the numbers the engine compares, so its truth does not rest on that frame. `to_query`'s comment says the shell performs no reprojection.
- (O3) The form already declares B7/D-2 (a map with zero width or height) and leaves it unjudged. Closed comparisons accept a degenerate box. Neither case changes 1 to 4.

## Findings
None. Correctness: none. Evidence: none. Documentation: none. Nothing must be met before the build commit, and the advisor's words for the rows sentence stand on this read.

## Files read
- D:/wt-data/twin-gn1-read-1214/ref: SIZES.txt, ruling-14-10.md and twin-form.md, each whole; gn1-form-at-614b2bd9.md, its §2.3 item 8 block and its Amendment 1.
- D:/wt/read-twin-gn1-1214:
  - engine/src/stream.rs: `Bbox`, `ViewportQuery`, `ViewportQuery::all`, `IndexUse`, `StreamPlan::for_publish`, `stream_with_cancel`, `stream_for_publish`, `stream_inner` (its head), `build_sql`, the binding of parameters in `produce`, `binary_value`;
  - frontends/shell/src-tauri/src/publish.rs: `FILTER_SCOPE_SENTENCE`, `PublishScope`, `JsBbox`, `to_query`, `filter_scope_sentence`, `row_scope_sentence`, the `PublishPromptData.row_scope` and `filter_scope` docs, `prepare_with_progress`, `prepare`, `prepare_with_query`, the head of `execute_with_progress`;
  - kernel/src/publish/mod.rs: `preflight_pinless_parts` (its filter gate), the run's partition section around `stream_for_publish`, `build_operation` (its filter).
- Seen as Grep hit lines only: kernel/src/publish/error.rs; engine/src/dataset.rs (`Dataset::covering`); engine/src/geoparquet.rs (`CoveringBbox`, `to_sql`).

## Paths needed and not given
None of these changes answers 1 to 4.
- engine/src/geoparquet.rs (`CoveringBbox::to_sql`) and engine/src/dataset.rs (`Dataset::covering`): needed to name the exact covering columns the engine compares.
- frontends/shell/src/publish/PublishDialog.tsx: needed to confirm the dialog shows `row_scope` unchanged.
- The source of the shell's `getViewBox`: needed for O2.
- The kernel's bundle module: I did not read it, because row selection does not pass through it on this path.

## Departures from the brief
- One Grep over D:/wt/read-twin-gn1-1214/engine/src, inside the allowed worktree, returned symbol lines from dataset.rs and geoparquet.rs. Neither file was read further.
- I ran no Glob, opened no file outside the two named folders, and ran nothing.

REPORT PATH: state/consults/gates/2026-12-14-strings-g-n1-twin-on-release-v0-2-form-read-architect.md

No call was refused.
