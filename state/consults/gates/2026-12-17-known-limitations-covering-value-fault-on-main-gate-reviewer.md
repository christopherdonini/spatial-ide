KL90 MAIN AT 0a7857d1, REVIEWER ATTEMPT 1: PASS WITH NOTES; numstat 5/0 yes; item bytes as ruled yes; comment spans beyond the pairs 0; item clauses true 22 of 22; comment clauses true 38 of 39; comment 4622 bytes sha256 8bad75e868a5; posture (a) changes nothing (b) changes nothing (c) changes nothing; binary no

Reviewed: cut/known-limitations-covering-value-fault-on-main @ 0a7857d17631f9d2469ba3a630564fde5708c8df (base 0b1d7ee75bf80fec8041bffb2a9282926870c24c; rulings, form and worker report read at main 0bff32261fa55f03721b6b82cb8cd92a15e9267f).

The verdict: one comment clause is untrue of main as it is cited (finding D1). It is a Documentation finding. It does not fail the gate, but it must be fixed before the merge, and under ADV-2026-12-17-15 item 5 it goes to the advisor before any change.

## Check 1: the range
- `git -C D:/wt/kl90-main rev-parse HEAD` printed 0a7857d17631f9d2469ba3a630564fde5708c8df. rc 0.
- `git -C D:/wt/kl90-main diff --numstat 0b1d7ee7… HEAD` printed `5	0	KNOWN-LIMITATIONS.md` and nothing else. rc 0. **Yes.**
- `git -C D:/wt/kl90-main log --format=%H%x20%s 0b1d7ee7…..HEAD` printed one commit, `0a7857d17631f9d2469ba3a630564fde5708c8df docs: KNOWN-LIMITATIONS item 90 on main, the covering-value fault`. rc 0. **Yes.**
- `git -C D:/wt/kl90-main merge-base --is-ancestor 0b1d7ee7… 0bff32261…` rc 0, so the base is on main. **Yes.**
- `git -C D:/wt/read-e1am4-1217 rev-parse HEAD` printed 0bff32261fa55f03721b6b82cb8cd92a15e9267f. rc 0.
- The commit body has one `Signed-off-by:` line (grep count 1, rc 0).
- `git status --porcelain` in the worktree printed nothing. rc 0.

## Check 2: the bytes
Setup:
- Blob ids from `git rev-parse <rev>:KNOWN-LIMITATIONS.md` (all rc 0):
  - base and main 0bff3226: a43dcb13c7492c0cea2255c2595ce832d0de4284 (the same blob also at 26ae2595);
  - head: a87797cbecccd3a6cf61543da323356ea5d76164.
- `git show 0b1d7ee7…:KNOWN-LIMITATIONS.md | sha256sum` gave 469f6aa9…3f3b (rc 0 0). This equals the sha256 of the file D:/wt/read-e1am4-1217/KNOWN-LIMITATIONS.md.
- `git show HEAD:KNOWN-LIMITATIONS.md | sha256sum` gave 6de59e0f…c3c2. This equals the sha256 of D:/wt/kl90-main/KNOWN-LIMITATIONS.md.
- So the script read the worktree files as the committed bytes.
- Sizes by `wc -c` on the git show output: base 329228 bytes, head 336611 bytes. Lines: base 623, head 628. The head ends with a newline (`tail -c 1 | od -c` printed `\n`).

One read-only `node -e` script (rc 0) read these files by full path. Each is given as size, then sha256:
- D:/wt/read-e1am4-1217/KNOWN-LIMITATIONS.md: 329228, 469f6aa9da44697e5ca1eead1e77601ca20da2a5d472c555c8d89b91f3426f3b.
- D:/wt/kl90-main/KNOWN-LIMITATIONS.md: 336611, 6de59e0fefc742f9f8ad05841f90c7b10fe1b06e7a0fd0c49c4704d8dc8ee3c2.
- The -15 ruling file: 5399, cb798f641a23eaf3b0429bc2789e03a13c71460d0faec27593f73f2f2e5b7cdf.
- The -12 ruling file: 9915, 30213ec4d867cf2c83a61334df4eb8a87f0b46cd3175e9cbc3930b3088d9ec3c.
- The worker report: 5271, 6659e824ac705942a6cfb122470c2aa289155feb4c608cf9f76b89a2de13a873.

Results:
- **(a) The appended lines.** The head starts with the base's bytes: true. The rest equals `"\n" + item + "\n" + comment + "\n"`: true. **Yes.**
- **(b) The item.** The -15 ruling has one fence (item 3). The fence is 2758 bytes, 3 lines, sha256 ba46c171effeb56a61d786e314c37a0cde07016490f85942d929d7e9a100c4ca. The head's three added item lines equal it byte for byte: true. **Yes.**
- **(c) The comment against its base.**
  - The base is the -12 ruling's second fence (item 3): 4472 bytes, 1 line, sha256 fc6a04206a30283130bb8b7b447fa342782bb4d237cdd10a1f6b803c1707ee7e.
  - The head's comment: 4622 bytes, sha256 8bad75e868a5b20ca32445084d1cf5320a2fbc2f6b914619e3dc96002631ea67. It is one line, starts `    <!-- `, ends ` -->`, and has no CR.
  - The worker's eight pairs, parsed from its report: each Old is found once. Applied in order to the base, they give exactly the head's comment: true.
  - An independent word-level diff found 14 spans. Every span falls inside one pair:
    - S1 is pair 8;
    - S2 and S3 are pair 1;
    - S4 to S6 are pair 2;
    - S7 and S8 are pair 3;
    - S9 and S10 are pair 4;
    - S11 is pair 5;
    - S12 and S13 are pair 6;
    - S14 is pair 7.
  - **Spans beyond the pairs: 0.**
- **(d) Single occurrences.**
  - The item occurs once in the head and the comment occurs once.
  - One line starts `90. `. No line starts `88. ` or `89. `.
  - The last item numbers are 82, 83, 84, 86, 87, 90 (83 numbered items, no duplicates). 90 is not used by another item.
  - The only other "this branch" in the head is in the file's header, which was already there. The new comment has no "branch" (sed of line 628 piped to grep -c, count 0, rc 1).

## Check 3: the item, clause by clause, at the head by symbol
The code at the head is the base's code: the diff touches KNOWN-LIMITATIONS.md alone.
- **I1 (heading). True.** It follows from I5 to I18.
- **I2 (a stored box per row in the columns `covering.bbox` names). True.**
  - `judge_covering` walks `covering.xmin/ymin/xmax/ymax` (engine/src/dataset.rs).
  - `Dataset::build_sql` reads them through `c.xmin.to_sql()` and the other three.
- **I3 (the map loads what is in view one area at a time). True.**
  - `mintAndStart` (frontends/shell/src/streaming/tileViewportStreamManager.ts) calls `viewportQuery` with `toWireBbox(tileBbox(frame, this.level, key))` for each tile.
  - This is the candidate arm, which is the default: `DEFAULT_RESIDENCY_ARM = "candidate"` and `shouldConstructCandidateSession` (frontends/shell/src/residency/residencyArm.ts).
- **I4 (a Current-view export reads one area, the extent in the row-scope line of the Export section's summary). True.**
  - `PublishScope::to_query` sends `ViewportBbox{bbox}` as the query's `bbox` (frontends/shell/src-tauri/src/publish.rs).
  - `row_scope_sentence` prints the same four numbers.
  - `PublishPanel` shows `summary.row_scope` in `publish-export-summary`, which sits in the Export section.
- **I5 (each reads only rows whose stored box meets its area). True.**
  - The plain arm of `Dataset::build_sql` appends `{xmin} <= ? AND {xmax} >= ? AND {ymin} <= ? AND {ymax} >= ?`.
  - `produce` binds the area's xmax, xmin, ymax, ymin.
  - `stream_with_cancel`, `stream_projected_with_cancel` and `StreamPlan::for_publish` all set `IndexUse::Off`.
  - `stream_inner` calls `build_sql` with the plan's `index_use`.
- **I6 (no check of a stored box against its feature, at open or later). True.**
  - `judge_covering` and `field_path_exists` look at names only.
  - `sanity_check` returns early under no format rule. Otherwise it uses the footer `bbox`, `covering_statistics` (parquet stats) and `covering_sample` (min/max aggregate).
  - `produce` has no covering reference. A grep for "covering" in engine/src/stream.rs between `produce` and line 3000 found nothing.
  - No kernel or shell source compares a stored box with a feature. Searched by grep for covering.bbox, covering_bbox and coveringBbox.
- **I7 (a missing box, or one missing value, is left out of every area). True.** NULL in an AND of comparisons drops the row. Probe file A ids 1 and 2 were left out of q2, q3 and q5.
- **I8 (a box the wrong way round). True.**
  - The condition is stored xmin <= area xmax AND stored xmax >= area xmin. With the pair swapped, the area must hold the span between the two stored values.
  - Probe file B id 2: q3 left it out and q5 kept it.
- **I9 (a value that is not a number). True, on the probe's evidence.**
  - Probe file N id 1 was left out of q3 and q5, where it lies, and streamed for q4, which it does not meet.
  - The code alone does not settle this; it is DuckDB's behaviour. engine/src/stream.rs is unchanged between the probe commit e6f0d361 and the base: `git diff --stat e6f0d361 0b1d7ee7 -- engine/src kernel/src Cargo.lock frontends/shell/src-tauri/src/publish.rs` lists no stream.rs (rc 0). The dataset.rs changes in that range are test-hook lines only.
  - Cargo.lock at the base has `duckdb` and `libduckdb-sys` at "1.10505.0".
- **I10 (a box that does not enclose its feature). True.** By the SQL, and by probe file B: id 1 (zeros) was left out of q3 and q5 and streamed for q6 around the origin; id 3 (inward) was left out of q3 and kept by q7.
- **I11 (not drawn by that area's load; a Current-view export does not carry it). True.** Same `build_sql`. `run_inner` writes only the batches `stream_for_publish` yields.
- **I12 (an export can carry a feature from outside the extent; no export run). True.** `stream_for_publish` goes through `stream_inner`, then `build_sql`, so the same WHERE applies. The probe streamed through `stream_with_cancel` only.
- **I13 (it can still be drawn among the up to 10,000 rows read first, from anywhere, after an open or a filter change). True.**
  - `issueUntiledQuery` passes `UNTILED_FIRST_LOOK_ROW_LIMIT = 10_000` (frontends/shell/src/canvas/tileGridConstants.ts) with `bbox` null.
  - The callers: `reissue(null, activeFilterRef.current)` at open, then `session.reissueUnrestricted`, then `issueUntiledQuery`; and `applyFilter`'s `deps.requestViewport(null, newFilter)` (frontends/shell/src/App.tsx).
  - With no area, `build_sql` adds no covering comparison.
- **I14 (staying drawn after a pan or zoom was not tried). True.** The probe report's STEP 5 says the app was not started.
- **I15 (the file opens with no notice). True.** The probe saw all three files open Ok with sanity level NotChecked. Nothing in the open judges stored values per row.
- **I16 (the status line can say "Showing all features in view…"). True.** `residencyStatusText` returns, verbatim: `Showing all features in view. ${status.residentFeatureCount} features loaded, including any outside the view.`
- **I17 (the row-scope line gives only the extent). True.** `row_scope_sentence`'s `ViewportBbox` arm holds the four numbers and no count.
- **I18 (the Rows count is the number of rows the bundle carries). True.** PublishPanel shows `<dt>Rows</dt><dd>{state.outcome.rows}</dd>` on success. That value is `rows_total`, which `run_inner` sums over the partitions it writes.
- **I19 (Whole dataset reads no area and carries such features). True.** `to_query` gives `WholeFile`, which is `ViewportQuery::all()` with `bbox: None`.
- **I20 (item 8's bounding box is this stored box). True.** Head item 8 says "those whose bounding box meets the extent given in the summary's row-scope line". That is `to_query`'s bbox through `build_sql`.
- **I21 (item 31 covers a null geometry). True.** Head item 31's text holds "A row whose geometry is null stops…".
- **I22 (found 2026-12-16 by a probe of the engine on `main`; the app not run). True.** The probe report is at e6f0d361, which is an ancestor of the base (rc 0), and its run section is dated 2026-12-16.

## Check 4: the comment, clause by clause

### Symbols and paths
- `git ls-files` printed 1 for each of the 17 paths the comment names: the four state/ files and the 13 code files plus Cargo.lock. rc 0 at the end.
- `git -C D:/wt/kl90-main grep -c -F -e <symbol> -- <file>` gave rc 0 with a count of at least 1 for every one of these (file, then symbol and count):
  - engine/src/stream.rs: `fn build_sql` 1, `fn produce` 1, `fn stream_with_cancel` 1, `fn stream_projected_with_cancel` 1, `fn for_publish` 1, `IndexUse::Off` 9, `fn stream_for_publish` 1, `struct StreamStats` 1, `WHERE` 22.
  - kernel/src/lib.rs: `fn open_engine_stream` 1, `fn next_into` 1, `total_batches` 1, `EngineSource` 14, `viewport_query` 5.
  - tileViewportStreamManager.ts: `mintAndStart` 19.
  - frontends/shell/src-tauri/src/publish.rs: `fn to_query` 1, `PublishScope` 20, `ViewportQuery::all` 2, `fn row_scope_sentence` 1.
  - kernel/src/publish/mod.rs: `fn run_inner` 1, `stream_for_publish` 2, `rows_total` 6.
  - engine/src/dataset.rs: `fn judge_covering` 1, `fn field_path_exists` 1, `fn sanity_check` 1, `covering_statistics` 2, `covering_sample` 2, `pub fn open` 6.
  - residencyStatus.ts: `residencyStatusText` 8.
  - PublishPanel.tsx: `Rows` 1.
  - candidateArmSession.ts: `issueUntiledQuery` 15.
  - tileGridConstants.ts: `UNTILED_FIRST_LOOK_ROW_LIMIT` 2.
  - App.tsx: `reissueUnrestricted` 5, `applyFilter` 27.
  - tileResidentSet.ts: `evict` 59.
  - Cargo.lock: `name = "duckdb"` 1, `version = "1.10505.0"` 2.
- `ViewportQuery::all` and `ViewportQuery::viewport` are defined in engine/src/stream.rs (`pub fn all(`, `pub fn viewport(`).
- kernel/src/bin/publish-bundle.rs: `--bbox` count 10, rc 0.

### The signs
1. "The advisor's wording … not the human's words, ruled in ADV-2026-12-16-08 (item 2)": **true.** The -16-08 item 2 is the item, and -12 item 2 says it is "the item of ADV-2026-12-16-08".
2. "the sentence on a box the wrong way round corrected in ADV-2026-12-17-12 (item 2) on the reviewer's finding F1": **true** (-12 items 1 and 2).
3. "and made for main in ADV-2026-12-17-15 (items 3 and 4) beside ADV-2026-12-17-09 (item 8)" (pair 8): **true.** -15 item 3 is the item and item 4 the comment; -09 item 8 orders the item on main.
4. "on lead-data's draft (state/drafts/…lead-data-draft.md)": **true.** The path is tracked.
5. "under ADV-2026-12-16-02 part B item 4 and ADV-2026-12-16-03 item 10": **true** as the history of the wording. Both items order the v0.2 item whose words this one takes.
6. "for main, with no fix either" (pair 1): **true.** `Dataset::build_sql`'s area arm is the four bare comparisons.
7. "whether it carries one is the human's (ADV-2026-12-16-02 item 4)" (retained by pair 1): **untrue of main as cited.** See D1.
8. "The number is 90, after item 87, the last item on main at 0b1d7ee7…" (pair 2): **true** (check 2(d); the base's last item is 87).
9. "numbers 88 and 89 are placed for other pieces, and this item enters neither" (pair 2): **true.**
   - The -16-05 ruling's item 1 says "today that is 88".
   - PLAN.yaml has a node titled "KNOWN-LIMITATIONS on main: item 89, … (ADV-2026-12-17-07 item 3)".
   - Neither 88 nor 89 is in the head's file.
10. Evidence, the probe: **true.** The probe report's own interface line names `Dataset::open`, `stream_with_cancel`, `ViewportQuery::all` and `ViewportQuery::viewport`, at HEAD e6f0d36110f50acb81f06ec2f70f9d0aa155db44, with no app.
11. The platform run, "through the kernel's viewport_query on main at 4c949646": **true.** That report checked out 4c949646322a…, which is an ancestor of the base (rc 0), and drove `SkpHost::viewport_query`.
12. lead-data's read, its path: **true** (tracked).
13. "Where main's code does each clause, at 0b1d7ee7…, by symbol:" (pair 3): **true.** The head's code is the base's.
14. `Dataset::build_sql` … four comparisons … bound by `produce`: **true.**
15. The three plans all `IndexUse::Off`, reaching the plain scan arm: **true.** `admitted` is `None` for Off, so the code falls through to the plain arm.
16. `open_engine_stream` (the map's queries): **true.** It calls `stream_projected_with_cancel` or `stream_with_cancel`, and kernel/src/skp.rs calls it for `viewport_query`.
17. `mintAndStart` (each tile's query carries the tile's area): **true.**
18. `PublishScope::to_query` (Current view with the extent; Whole dataset `ViewportQuery::all`): **true.**
19. `run_inner` streams through `stream_for_publish` and counts `rows_total`: **true.**
20. `judge_covering` and `field_path_exists` judge names only: **true.**
21. `sanity_check` reads no value under no format rule and otherwise only aggregates: **true.**
22. The clean end passed on by `EngineSource::next_into`, whose `total_batches` is `None`: **true.**
23. `StreamStats` counts rows produced and none left out: **true.** It has `rows_generated` and no left-out field.
24. `residencyStatusText` (the within-budget sentence): **true.**
25. `row_scope_sentence`: **true.**
26. The summary's Rows in PublishPanel.tsx: **true.** It is in the `publish-summary` block.
27. `issueUntiledQuery` with `UNTILED_FIRST_LOOK_ROW_LIMIT`, called with no area by `reissueUnrestricted` at an open and by `applyFilter`: **true.**
28. "The same clause, the same three plans and the same open checks are in that code, and Cargo.lock pins duckdb 1.10505.0 at that commit" (pair 4): **true.**
29. The four-zeros sentence rests on probe file B, streamed for the area around the origin: **true** (q6).
30. The outside-the-extent sentence rests on that row and file N, through `stream_with_cancel`, and on `stream_for_publish` going through `build_sql`; not run: **true** (q4; `stream_inner`).
31. "The sentence on item 8 is the advisor's reading of that item as it stands on main" (pair 5): **true.** -15 item 1 takes Answer 1.
32. "the app was not run on such a file": **true.**
33. "the probe ran on main at e6f0d361…, an earlier commit, not at 0b1d7ee7…" (pair 6): **true.**
34. "a stored value that is infinite was not tried": **true.** The probe's files hold no infinity.
35. "why a value that is not a number is read for some areas and not others was not determined": **true.** The probe's READING says so.
36. "the publish stream and publish-bundle --bbox were not run and rest on the same Dataset::build_sql": **true.**
37. Pan or zoom after the first load not traced (the eviction in tileResidentSet.ts): **true.**
38. "the recovery query after a refused Apply, which carries the last area, was not traced": **true.** `applyFilter`'s recovery calls `requestViewport(deps.getLastViewportBbox(), …)`.
39. "whether v0.1.0 does the same was not read": **true.**

Pair 7 removed the clause on what is not in the branch's tree. Checked with the apostrophe written plainly: the Old is found once in the -12 file (grep -c -F rc 0) and zero times in the head (rc 1).

### Each changed clause against Answer 3
- **Pair 1** (Answer 3 item 1): "no fix either" matches. The kept tail does not; see D1.
- **Pair 2** (item 2): matches. The number is the custodian's, set by the form.
- **Pair 3** (item 3): matches. The symbols are present at the base.
- **Pair 4** (item 4): matches ("the same", duckdb 1.10505.0). It adds nothing more.
- **Pair 5** (item 5): matches.
- **Pair 6** (item 6): matches. Answer 3 says "an earlier main commit".
- **Pair 7** (item 7): matches. The four paths are in the tree.
- **Pair 8** (-15 item 4's naming): matches.

### The worker's two judgments
- **Pair 6, "an earlier commit": true.**
  - `git merge-base --is-ancestor e6f0d361… 0b1d7ee7…` rc 0.
  - The reverse check gave rc 1.
  - Answer 3 item 6 says "an earlier main commit".
- **Pair 8, naming ADV-2026-12-17-15 and ADV-2026-12-17-09: true, and within -15 item 4.** -15 items 3 and 4 are the item and the comment, and -09 item 8 is the order. "Beside" is a loose word, but it is not untrue.

**The comment: 4622 bytes, sha256 8bad75e868a5b20ca32445084d1cf5320a2fbc2f6b914619e3dc96002631ea67.**

## Check 5: the form's claims
- **"May not claim":**
  - Fault run in the app: no. Both the item and the comment say the app was not run.
  - A fix on main: no.
  - Duration, rate or performance: none. The 10,000 is a row count.
  - Anything of `release/v0.2`: only through D1. If "it" in comment clause 7 is read as v0.2, the clause states v0.2's decision, which is excluded. If it is read as main, it is untrue as cited.
- **The worker's report against its own commands:**
  - Each claimed run is tied to a listed step or log: w-02 to w-07, the numstat, verify-cites rc 0, the commit, the push in its own call, and ls-remote.
  - No run is claimed without a listed command.
  - Observation, not a finding: verify-cites ran in step 5, before the step 6 commit. The tree's bytes are the head's (check 2), so the form's "at the head" holds in content.
  - The report's "Task 2, lines 51-155" fits the architect file's 156 lines (wc -l, rc 0).

## Check 6: posture
Posture (a) changes nothing: what docs/09 (docs/09_Security_and_Privacy.md) covers is not touched. The diff is five lines of KNOWN-LIMITATIONS.md.
Posture (b) changes nothing: how the data plane admits a consumer (ADR-019, ADR-020) is not touched. No protocol/, kernel/ or engine/ path is in the diff.
Posture (c) changes nothing: what the page may call is not touched. No src-tauri command and no file under capabilities/ is in the diff.
Integration binary: **no.** No .rs, .ts, .tsx, .json, .toml or workflow file reads KNOWN-LIMITATIONS.md as input. git grep found only comments and one workflow comment (rc 0). The numstat is the .md alone.

## Findings
**Correctness:** none.
**Evidence:** none.
**Documentation (must fix before the merge; to the advisor first, ADV-2026-12-17-15 item 5):**

**D1. Comment clause 7 is untrue of main as cited.**
- What is wrong:
  - The comment's pair 1 changed "for this branch with no fix" to "for main, with no fix either". It kept the tail "whether it carries one is the human's (ADV-2026-12-16-02 item 4)".
  - That ruling's item 4 reads, verbatim: "For v0.2, one KNOWN-LIMITATIONS item after the probe, … Whether v0.2 carries the fix is the human's; I put it to them with the probe's result." It says nothing of main.
  - If "it" is read as main, the clause is untrue as cited. If "it" is read as v0.2 (from "either"), the clause states a fact of `release/v0.2`, which the form's "May not claim" excludes. Either way it is not what Answer 3 found of main.
  - Answer 3 item 1 found for main: "no fix either", and the item is ordered by ADV-2026-12-17-09 item 8. The comment already names -09 item 8 through pair 8.
- Evidence:
  - The ruling: state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-02-…md, Part B item 4.
  - The architect's file, section Task 2, Answer 3, item 1.
  - The form, section "The checks, the class and the claims", "May not claim".
- This is not the human's wording. It is the advisor's comment, made by the worker.
- The Old, found once in the head's file (grep -c -F, count 1, rc 0), verbatim: `for main, with no fix either; whether it carries one is the human's (ADV-2026-12-16-02 item 4).`
- My New: `for main, with no fix either.`
- My New, checked clause by clause:
  - "for main, with no fix either": the area arm of `Dataset::build_sql` (engine/src/stream.rs) is the four bare comparisons, with no guard and no counted statement on main.
  - Ending the sentence there drops only the v0.2 decision. -09 item 8 ("since the fix is not near") is already named by the clause pair 8 added.
- The New changes the comment's size and hash. The worker's script gives the new figures.
- I do not choose between the two readings of the Old.

## Commands outside the brief's list (all read-only), disclosed
- `git hash-object` (no -w) on the two worktree files.
- `awk`, `cut`, `head`, `tail`, `od`, `wc -l` in pipelines.
- `git status --porcelain`.
- In the byte script, the pair 7 Old's apostrophe was built with `String.fromCharCode(39)` to get past shell quoting. That breaks the letter of ADV-2026-12-16-48 item 2. I re-checked pair 7 with the character written plainly (grep -c -F: -12 file count 1, rc 0; head count 0, rc 1). The independent word diff's S14 gives the same result.

## Files read
**Whole:**
- governance/forms/root/KNOWN-LIMITATIONS-ITEM-90-ON-MAIN-COVERING-VALUE-FAULT-PREREGISTRATION.md (at main).
- The rulings ADV-2026-12-17-15, ADV-2026-12-17-12, ADV-2026-12-17-09 and ADV-2026-12-16-02.
- The worker report.

**In part:**
- The architect's report: Task 2 whole, and Files read.
- engine/src/stream.rs: `ViewportQuery`, `StreamPlan::for_publish`, `StreamStats`, `stream_with_cancel`, `stream_for_publish`, `stream_projected_with_cancel`, `stream_inner`, `build_sql`, `produce` head.
- engine/src/dataset.rs: `sanity_check`, `judge_covering`, `field_path_exists`, `covering_statistics`, `covering_sample`.
- kernel/src/lib.rs: `open_engine_stream`, `BatchSource for EngineSource`.
- kernel/src/publish/mod.rs: `run_inner`.
- frontends/shell/src-tauri/src/publish.rs: lines 1 to 160.
- frontends/shell/src/publish/PublishPanel.tsx: the summary and outcome blocks.
- frontends/shell/src/residency/residencyStatus.ts: around the within-budget return.
- frontends/shell/src/residency/candidateArmSession.ts: `reissueUnrestricted`'s tail.
- frontends/shell/src/App.tsx: `applyFilter`, the candidate `reissue`, two e2e hook bindings.
- The probe report: lines 1 to 110.
- The platform-run report and ADV-2026-12-16-03 item 10, ADV-2026-12-16-08's item heads, ADV-2026-12-16-05 lines 7 and 10: by grep.
- Many other files: by grep or git grep counts only. These are tileViewportStreamManager.ts, residencyArm.ts, tileGridConstants.ts, kernel/src/skp.rs, publish-bundle.rs, Cargo.lock at the base, PLAN.yaml, and KNOWN-LIMITATIONS.md (items 8 and 31, line 628).

REPORT PATH: state/consults/gates/2026-12-17-known-limitations-covering-value-fault-on-main-gate-reviewer.md

No call was refused.
