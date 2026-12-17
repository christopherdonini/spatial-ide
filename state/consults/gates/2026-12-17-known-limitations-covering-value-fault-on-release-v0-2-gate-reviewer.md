KL77 V0.2 AT 0f2c0c49, REVIEWER: FAIL; diff 5/0 one file one commit yes; custodian checks recomputed equal 7 of 7; item clauses signed true 17 of 18; comment symbols true 35 of 35; items 8 and 31 yes, yes; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) reaches none; findings 1, of which before the merge 1 — reviewed cut/known-limitations-covering-value-fault-on-release-v0-2 @ 0f2c0c495a430ffc9221c0f7713f4726624f607f

The verdict is FAIL for one reason: one clause of item 77 says more than the code does (F1 below). The bytes, the scope and every symbol in the comment check out. Under ADV-2026-12-16-08 item 5, F1 goes to the advisor before any change. Replacement words are given in F1.

**Starting checks.** All matched. HEAD = H. Porcelain empty. On the remote, the cut branch is at H and `release/v0.2` is at BASE. MAIN cat-file gives `commit`. df at the start: D: 190047 MB, C: 98797 MB. At the end: D: 190046 MB, C: 98802 MB. HEAD was still H and porcelain still empty at the end.

**1. Is the diff the form's change? Yes.**
- `diff --numstat BASE...H` gives `5	0	KNOWN-LIMITATIONS.md` (rc 0). `rev-list --count BASE..H` gives 1 (rc 0).
- I read `git diff BASE H` whole (rc 0). It adds one empty line, item 77's three lines and its comment line, after item 76's comment.
- H has one parent, BASE.

**2. The custodian's checks, recomputed by my script.** Script rv/n-05-recompute.mjs, log rv/n-06-recompute.log, exit code 0. All 34 sub-checks in the log read EQUAL.
- Item fence: ruling ADV-2026-12-16-08 item 2 at MAIN equals the form's fence at MAIN. Both are 2628 bytes with sha256 83fb6d6d…76a6, as the form and the ruling state. Equal.
- Comment fence: ruling item 3 equals the form's fence. Both are 4354 bytes with sha256 314c2c08…ea35. Equal.
- Head file = BASE's file, then an empty line, the item and a newline, the comment and a newline, byte for byte. 267616 bytes become 274601. Equal.
- The item occurs once in the head's file, and so does the comment. Equal, twice.
- In all: 7 of 7, each with exit code 0.

**3. The form's facts at the branch's head. All true.**
- BASE has 574 lines and ends with a newline.
- Line 571 is empty. Line 572 starts `76. **`. Line 573 is the indented text. Line 574 is the comment and ends ` -->`. No item follows 76.
- H has 579 lines. Its lines 1 to 574 equal BASE's, so no line of the file moves. Line 575 is empty, line 576 starts `77. **`, and line 579 is the comment.

**4. Item clauses against the code at H and the probe report. 17 of 18 true.**
- C1, the title: true. It is the sum of C5 to C15.
- C2, "in the columns its `covering.bbox` names": true. `Dataset::build_sql` reads `c.xmin/xmax/ymin/ymax.to_sql()` from `self.covering()`.
- C3, the map loads one area at a time: true. `TileViewportStreamManager.mintAndStart` sends `tileBbox(frame, level, key)` to `viewportQuery`.
- C4, Current view reads the extent the row-scope line gives: true. `PublishScope::to_query` (`ViewportBbox`, a query with the extent) and `row_scope_sentence`, both in frontends/shell/src-tauri/src/publish.rs.
- C5, only rows whose stored box meets the area: true. `build_sql`'s scan arm appends `{xmin} <= ? AND {xmax} >= ? AND {ymin} <= ? AND {ymax} >= ?`. `produce` binds view xmax, xmin, ymax, ymin in that order. Every product plan is `IndexUse::Off`.
- C6, no check of a stored box against its feature: true. `judge_covering` and `field_path_exists` judge names only. `sanity_check` returns `NotChecked` when no format rule applies, and otherwise reads only aggregates (`covering_statistics`, `covering_sample`, min/max). Neither `run_inner` nor `StreamStats` compares a box with its geometry.
- C7, a missing box or a missing value is left out of every area: true. Each comparison with NULL is not true. Probe file A: ids 1 and 2 left out of q2, q3 and q5.
- C8, a box the wrong way round is left out of every area that does not hold the whole feature in that direction: **untrue as worded** (F1). It holds only when the two stored values are the feature's own, swapped.
- C9, a value that is not a number: true by the probe, file N. Id 1 is left out of q3 and q5 and streamed by q4, which it does not meet. On the same clause and duckdb pin, see question 5.
- C10, a box that does not enclose its feature: true, for a box the right way round. By `build_sql`'s WHERE, and by probe file B: id 1 (zeros) left out of q2, q3 and q5 and read by q6 at the origin; id 3 (inward) left out of q3 and kept by q7.
- C11, not drawn by that area's load, not carried by a Current view export: true. `mintAndStart`, and `run_inner` writes only streamed rows.
- C12, a Current view export can carry a feature from outside the extent; no export run: true. `stream_for_publish` uses `StreamPlan::for_publish` (`IndexUse::Off`) and `stream_inner`, which calls `self.build_sql`. `run_inner` has no post-filter. The words say no export was run.
- C13, the first look of up to 10,000 rows from anywhere, after an open or a filter change: true.
  - `UNTILED_FIRST_LOOK_ROW_LIMIT = 10_000` in frontends/shell/src/canvas/tileGridConstants.ts.
  - `issueUntiledQuery` sends that limit.
  - App.tsx calls `session.reissueUnrestricted(null, …)` at open, and `applyFilter` calls `deps.requestViewport(null, newFilter)` through `issueQueryRef`, which maps to `reissueUnrestricted`.
  - "Not tried" after a pan or zoom: the probe's step 5 was not run.
- C14, nothing says a feature was left out: true.
  - The probe's opens are Ok at `NotChecked`.
  - `residencyStatusText`, `candidate-within-budget`, returns the template `Showing all features in view. ${status.residentFeatureCount} features loaded, including any outside the view.`, which matches the quoted sentence.
  - `row_scope_sentence` gives only the extent.
  - PublishPanel.tsx shows `<dt>Rows</dt>` from `state.outcome.rows`. That is `rows: outcome.rows` in publish.rs, which is `rows_total` in `run_inner`, the sum of partition rows.
  - `EngineSource::total_batches` is `None`, and `StreamStats` counts produced rows only.
- C15, a Whole dataset export reads no area: true. `to_query` `WholeFile` gives `ViewportQuery::all()`, so `build_sql` takes no bbox arm.
- C16 (item 8) and C17 (item 31): true. See question 6.
- C18, the closing line: true. The probe report gives 2026-12-16 at e6f0d361 on main with no app run. "By reading its code" holds for C2 to C15.
- Strings the app shows, by symbol: the status line is `residencyStatusText` in frontends/shell/src/residency/residencyStatus.ts; the row-scope line is `PublishScope::row_scope_sentence` in frontends/shell/src-tauri/src/publish.rs; Rows is the summary `<dt>Rows</dt>` in `PublishPanel` in frontends/shell/src/publish/PublishPanel.tsx.

**5. The comment's symbols at H. 35 of 35 true.**
- Each of these exists where the comment places it and does what it says: `Dataset::open`, `stream_with_cancel`, `ViewportQuery::all`, `ViewportQuery::viewport`, the kernel's `viewport_query` (kernel/src/skp.rs), `Dataset::build_sql` (four comparisons), `produce` (binds them).
- So do `stream_projected_with_cancel`, `stream_with_cancel` and `StreamPlan::for_publish`, all `IndexUse::Off`. With Off, `admitted` is `None` and the plan falls to the `ScanOnly` arm.
- `open_engine_stream` (kernel/src/lib.rs), `mintAndStart`, `PublishScope::to_query`, and `run_inner` with `stream_for_publish` and `rows_total`.
- `judge_covering`, `field_path_exists`, `sanity_check`, `covering_statistics`, `covering_sample`.
- `EngineSource::next_into` passes the clean end on as `None`; `total_batches` is `None`. `StreamStats` has no left-out counter.
- `residencyStatusText`, `row_scope_sentence`, PublishPanel's Rows, `issueUntiledQuery`, `UNTILED_FIRST_LOOK_ROW_LIMIT`, `reissueUnrestricted` at open, and `applyFilter`.
- `stream_for_publish` builds its WHERE through `stream_inner` and `self.build_sql`. `publish-bundle --bbox` exists in kernel/src/bin/publish-bundle.rs. The eviction is in frontends/shell/src/canvas/tileResidentSet.ts (59 "evict" matches). The recovery query after a refused Apply is `applyFilter`'s catch, `requestViewport(deps.getLastViewportBbox(), …)`.
- The sentence on main at 069d5944: true.
  - `git grep` at H and at 069d5944 shows the same scan-arm string twice, `index_use: IndexUse::Off` at the same four sites, and `judge_covering`, `field_path_exists`, `sanity_check`, `covering_statistics` and `covering_sample` present.
  - `git diff H 069d5944` on engine/src/stream.rs is one comment in `attr_row_bytes`. On engine/src/dataset.rs it is the identity set-aside (`admit_identity`, `set_aside_outcome`, `open_cancellable_setting_aside_file_id`); none of the covering, sanity or scan code changes.
  - Cargo.lock pins `duckdb` 1.10505.0 at both.
- The four state/ records the comment names are on main at MAIN, and are absent from H's tree and history (cat-file rc 128, log count 0).

**6. Items 8 and 31 at H: yes and yes.**
- Item 8 has, verbatim: "under **Current view**, those whose bounding box meets the extent given in the dialog's row-scope line." That is the clause on a feature's bounding box meeting the extent that item 77's sentence, verbatim "Where item 8 speaks of a feature's bounding box meeting the extent, that is this stored box", refers to.
- Item 31 has, verbatim: "A row whose geometry is null stops, in the same way and whatever the encoding, any stream that reads it". That matches item 77's verbatim "Item 31 says what happens to a row whose geometry is null."

**7. The form's other lines. Nothing outside the Scope changes.**
- One file. Lines 1 to 574 are byte-equal, so no other item and no header line changes. Nothing on main is touched.
- The commit message (also cu/c-03-commit-message.txt) claims no app run, no fix, no duration or rate, and nothing of main; it cites the form "on main" only as a path.
- c-01-append.mjs claims nothing.
- The comment's main sentence is ruled text inside the form's own fence, and question 5 checks it.
- The commit carries a sign-off trailer, as the form's check asks. c-03 does not have it, so it was added at commit time. I do not quote it.
- c-02-verify-cites.log ends `verify:cites PASS`, with 268 advisory lines and no rc line. The exit code 0 rests on the custodian's call, not on the file.

**8. Posture (ADV-2026-11-29-06).**
- (a) What docs/09 covers: changes nothing.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- (c) What the page may call (the app's commands and the files under `capabilities/`): changes nothing.
- (d) Reaches no integration binary. No .rs, .ts, .json or .toml file reads KNOWN-LIMITATIONS.md; the matches in such files are comments naming other items, the plan scripts and their tests. tauri.conf.json does not name it.

**Commands run (rc each)**
- Starting checks, six commands: rc 0 each.
- numstat, rev-list, diff, log: rc 0.
- `git show` of the form, the two rulings and the probe report into rv/n-01 to rv/n-04: rc 0.
- Writing rv/n-05-recompute.mjs with printf: rc 0.
- `node rv/n-05-recompute.mjs` into rv/n-06-recompute.log: rc 0.
- `git show H:KNOWN-LIMITATIONS.md` into rv/n-07-kl-head.md: rc 0.
- The `git grep` comparison of H and 069d5944 into rv/n-08-main-compare.log: rc 0 for each rev.
- The diffs of engine/src/stream.rs and dataset.rs, H against 069d5944, into rv/n-09-engine-diff.log and rv/n-10-stream-diff.log: rc 0.
- The cat-file and log check of the named records into rv/n-11-named-files.log: loop rc 0.
- Final df, status and rev-parse: rc 0.
- Everything else was read with Read and Grep.

**Findings**

F1, Correctness, blocks. The wording is the advisor's, not the human's. Under ADV-2026-12-16-08 item 5 it goes to the advisor before any change.
- **Where:** KNOWN-LIMITATIONS.md item 77, the sentence on a box the wrong way round. The code is `Dataset::build_sql` with `produce` in engine/src/stream.rs.
- **What goes wrong:** the item defines "wrong way round" as "its smallest x larger than its largest x". For such a box, with stored values a > b, the code keeps the row only when the area holds the whole span [b, a] in that direction.
- **When it is untrue:** the sentence holds only when that span covers the feature, as in an exact swap (probe file B id 2: left out of q3, kept by q5). If the reversed pair is narrower than the feature, an area that holds the pair but not the whole feature reads the row. The sentence says it is left out.
- **Who can reach it:** anyone opening such a file. Ordinary use, no instrumented build.
- **The fix is words only:** the item's byte count and sha256 change, so the form and the ruling's fence need the advisor's new figures.
- **Old** (found once in the file): `is left out of every area that does not hold the whole feature in that direction.`
- **New:** `is left out of every area that does not hold, in that direction, the whole span between its two stored values; where those values are the feature's own, swapped, that is every area that does not hold the whole feature in that direction.`
- **Each clause checked against the code:**
  - "left out of every area that does not hold … the whole span between its two stored values": stored xmin <= view.xmax and stored xmax >= view.xmin, with stored xmin = a > b = stored xmax, holds only when [b, a] lies within [view.xmin, view.xmax].
  - "where those values are the feature's own, swapped, that is every area that does not hold the whole feature": [b, a] is then the feature's extent. Probe file B id 2, q3 and q5.

Note, not a finding: the exit code of the custodian's verify-cites run is not in the log. The merge request should carry it from a run that records it, or rely on the pull request's CI.

**Files read**
- At MAIN: governance/forms/root/KNOWN-LIMITATIONS-V0-2-ITEM-77-COVERING-VALUE-FAULT-PREREGISTRATION.md; state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-08-the-v0-2-known-limitations-item-for-the-covering-fault-number-77-its-merge-waits-for-the-humans-word.md; state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-06-the-v0-2-table-taken-as-a-partial-reading-approved-pieces-go-on-now-the-docs-only-piece-read-now-committed-after-the-humans-word.md; state/consults/2026-12-16-covering-value-fault-probe-tester-report.md.
- At H, in D:/wt/klcov-v02: KNOWN-LIMITATIONS.md, engine/src/stream.rs, engine/src/dataset.rs, kernel/src/lib.rs, kernel/src/publish/mod.rs, kernel/src/skp.rs (grep), kernel/src/bin/publish-bundle.rs (grep), frontends/shell/src-tauri/src/publish.rs, frontends/shell/src/streaming/tileViewportStreamManager.ts, frontends/shell/src/residency/residencyStatus.ts, frontends/shell/src/residency/candidateArmSession.ts, frontends/shell/src/App.tsx, frontends/shell/src/publish/PublishPanel.tsx, frontends/shell/src/canvas/tileGridConstants.ts (grep), frontends/shell/src/canvas/tileResidentSet.ts (grep), Cargo.lock.
- At 069d5944: the same engine files and Cargo.lock, by `git grep` and `git diff`.
- Custodian files: D:/wt-data/klcov-v02-g1-1217/cu/c-01-append.mjs, c-02-verify-cites.log, c-03-commit-message.txt.
- My folder: D:/wt-data/klcov-v02-g1-1217/rv/n-01 to n-11.
- Not read: the lead-data draft and the 2026-12-06 platform-run consult (leads only); the ADV-2026-12-16-12 approval.

**Paths needed and not given:** none.

**Departures from this brief:**
- The first line adds, after the brief's fields, the branch and commit reviewed, as my standing definition requires.
- One `git show` used a `head -5` on its own log.
- Two Bash calls used `tee` or `cat` on my own log files.

REPORT PATH: state/consults/gates/2026-12-17-known-limitations-covering-value-fault-on-release-v0-2-gate-reviewer.md

No call was refused.
