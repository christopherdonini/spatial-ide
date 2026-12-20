ITEM 90 BUILD: PUBLISHED 63f8b9f3d185da89107db2d6f54f75e30e0db43a; base cb861719; commits 3; files 4; ceilings held yes; R1 exit 0; R2 as predicted yes; R3 engine exit 0, kernel exit 0; U5 written; R5 exit 0; R4 mutations red as named 9 of 9; fmt exit 0; cites exit 0

U5 was green at R3, so the bundled DuckDB refuses the SET after `lock_configuration`. The Amendment 2 item 2 stop did not apply. U5 and M9 are both written and run.

**Commits** (branch cut/item-90-area-comparisons-a-row-whose-stored-box-holds-nan, on base cb861719c4c6825e0b8808fe700f181a13b47e73)
- c48e73a9faf8b169da28111aab9691fec8a2ca67, "test: engine, kernel: a stored box holding NaN under an area, the tests red first on main (...)". It is the earlier start's commit and is unchanged.
- 892c19b93 "test: engine, kernel: a stored box holding NaN under an area every other stored value meets, the further tests red first on main (item-90-area-comparisons-a-row-whose-stored-box-holds-nan)". This is commit 1b.
- 63f8b9f3d "fix: engine: a row whose stored box holds NaN left out of every area, statistics_propagation off under an area (item-90-area-comparisons-a-row-whose-stored-box-holds-nan)". This is commit 2.
- Each commit message ends with the Co-Authored-By line from the brief, and git added the sign-off. I typed no Signed-off-by line and no email.
- Numstat, `cb861719...HEAD` (log w2-41-numstat.log, rc=0):
  - engine/src/stream.rs: 372 insertions and 17 deletions (389 against the ceiling of 450).
  - engine/src/trace.rs: 5 insertions and 0 deletions (5 against 12; added lines are all `///` doc lines).
  - engine/tests/nan_box_area_rows.rs: 757 (ceiling 800).
  - kernel/tests/nan_box_area_rows_skp.rs: 429 (ceiling 600).
  - No other file.

**Commit 1b, by test name and lines**
- engine/tests/nan_box_area_rows.rs gains 183 lines, all additions:
  - E6 `a_nan_smallest_x_row_is_left_out_of_an_area_that_every_other_stored_box_meets`: areas `right edge 400, no NaN row inside` = bbox(0,0,400,60) and `right edge 650, row A's point inside` = bbox(0,0,650,60), in turn on one open dataset.
  - E7 `a_nan_smallest_y_row_is_left_out_of_an_area_that_every_other_stored_box_meets`: bbox(0,0,60,400) on E2's file.
  - E8 `such_an_area_under_a_filter_on_a_nan_free_float_column_leaves_out_a_nan_box_row`: bbox(0,0,400,60) under `f > 0`, streams named `stream 1 (pays the check)` and `stream 2 (finds the fact)` as E4 names them.
  - E9 `a_nan_smallest_row_is_left_out_of_an_area_that_its_row_groups_other_stored_boxes_meet`: E1's file under bbox(100,0,150,60) and bbox(300,0,350,60), E2's file under bbox(0,100,60,150), each file on its own open dataset. The expected ids are fixed in a helper, `row_group_areas` (5 to 8, and 14 to 17), and the test first asserts the model gives them.
  - New helpers `sound_ids`, `model_ids` and `row_group_areas`. E6, E8 and E9 go through `run_areas`, so a failure names each case and each stream.
- kernel/tests/nan_box_area_rows_skp.rs gains 75 lines, all additions:
  - K4 `a_nan_smallest_x_row_is_left_out_through_viewport_query_of_an_area_that_every_other_stored_box_meets`: area x offsets 0 to 400, y offsets 0 to 20; expected ids 0 to 2 and 4 to 14.
  - K5 `a_current_view_export_of_an_extent_that_every_other_stored_box_meets_does_not_carry_a_nan_smallest_x_row`: the same area as extent; expected 14 features, ids 3 and 15 absent, and the manifest operation `covering-bbox-intersects` with the extent.
  - New constants `MET_BY_THE_WIDE_AREA` and `wide_area()`.
- I ran `cargo +1.100.0 fmt --all` once before commit 1b. The diff then showed 0 deleted lines, so no line of commit 1's tests changed.

**Commit 2, the change** (stream.rs and trace.rs only; test lines: U1)
- §2.1: new private const `AREA_SETTING_SET` = "SET disabled_optimizers = 'statistics_propagation'".
- §2.2: new private field `FloatFilter.area`, set by `Dataset::float_filter` to `q.bbox.is_some()`.
- §2.3: the four cases in `prepare_float_filter`.
- Amendment 1 item 1: new private const `AREA_SETTING_PHASE` = "area setting".
- §2.4 and Amendment 2 item 8: doc and comment lines only. In stream.rs:
  - the producer closure's undo comment;
  - the docs of `Dataset::float_filter`, `FloatFilter`, `FloatFilter.setting_live`, `FLOAT_FILTER_SET`, `FLOAT_FILTER_RESET` and `prepare_float_filter`;
  - the three comments in `produce`.
  - In trace.rs, new lines on `PRODUCER_STARTED`, `SQL_PREPARED` and `SPAN_STATEMENT_PREPARE`.
- U1 `the_area_setting_name_is_accepted_by_the_bundled_duckdb` (about 15 lines in the `nan_filter` module).
- The product diff, whole (hunks before the test module):
```
diff --git a/engine/src/stream.rs b/engine/src/stream.rs
@@ -1309,3 +1309,4 @@ impl Dataset {
                     Ok(()) => {
-                        // A statement that ran under the float-filter setting undoes it here, after
+                        // A statement that ran under a setting (the float-filter setting, or
+                        // `AREA_SETTING_SET` for a statement with an area) undoes it here, after
                         // the detach (a late cancel cannot reach this statement) and before the
@@ -1441,3 +1442,4 @@ impl Dataset {
     /// bind and the stream ends with the check's error. No filter, or a filter naming no float
-    /// column, gives an empty `columns` and today's path.
+    /// column, gives an empty `columns` and today's path. Its `area` is whether `q` carries an area
+    /// (`q.bbox` is `Some`), so that a statement with an area also runs under `AREA_SETTING_SET`.
     fn float_filter(&self, q: &ViewportQuery) -> FloatFilter {
@@ -1458,2 +1460,3 @@ impl Dataset {
             facts: Arc::clone(self.nan_facts()),
+            area: q.bbox.is_some(),
             setting_live: std::cell::Cell::new(false),
@@ -1813,5 +1816,13 @@ fn quote_ident(name: &str) -> String {
 /// of a row group's smallest and largest values, so pruning and statistics-based simplification can
-/// drop rows that hold NaN; with both optimizers off the filter is decided row by row.
+/// drop rows that hold NaN; with both optimizers off the filter is decided row by row. A statement
+/// with an area that does not need this setting runs under `AREA_SETTING_SET` instead.
 const FLOAT_FILTER_SET: &str = "SET disabled_optimizers = 'filter_pushdown,statistics_propagation'";
+/// The undo of either setting: it empties `disabled_optimizers`, which `CONFIGURE_SQL` leaves empty,
+/// so the connection is back in its configured state.
 const FLOAT_FILTER_RESET: &str = "RESET disabled_optimizers";
+/// The setting a statement with an area runs under when it does not need `FLOAT_FILTER_SET`: with
+/// `statistics_propagation` off, a row whose stored smallest x or smallest y is NaN is tested by its
+/// area comparison and left out, where the stored values would otherwise drop the comparison. Undone
+/// by `FLOAT_FILTER_RESET`.
+const AREA_SETTING_SET: &str = "SET disabled_optimizers = 'statistics_propagation'";
 /// The phase words of an error from the setting and from the NaN check, before DuckDB's text.
@@ -1819,5 +1830,8 @@ const FLOAT_FILTER_SETTING_PHASE: &str = "float filter setting";
 const FLOAT_FILTER_CHECK_PHASE: &str = "float filter NaN check";
+/// The phase word of an error from `AREA_SETTING_SET` when it is made with no float filter to
+/// contain (case (c) of `prepare_float_filter`).
+const AREA_SETTING_PHASE: &str = "area setting";
 
-/// What `produce` needs for the float-filter containment, as one parameter. The default is today's
-/// path: no columns, nothing to do.
+/// What `produce` needs for the float-filter containment and for a statement's area, as one
+/// parameter. The default is today's path: no columns, no area, nothing to do.
 #[derive(Default)]
@@ -1828,4 +1842,8 @@ struct FloatFilter {
     facts: Arc<Mutex<std::collections::HashMap<String, bool>>>,
-    /// Set once the setting is made and cleared when a RESET succeeds: while it is set, the
-    /// producer's closure undoes the setting after the statement.
+    /// Whether the stream's query carries an area (`q.bbox` is `Some`): the same value that opens
+    /// `build_sql`'s arm for the four area comparisons and gives `produce` the edges it binds.
+    area: bool,
+    /// Set once a setting is made (the two-name setting or `AREA_SETTING_SET`) and cleared when a
+    /// RESET succeeds: while it is set, the producer's closure undoes the setting after the
+    /// statement.
     setting_live: std::cell::Cell<bool>,
@@ -1841,5 +1859,16 @@ fn nan_fact(facts: &Mutex<std::collections::HashMap<String, bool>>, column: &str
 
-/// Steps 2 to 4 of the producer's float-filter order (section 2.4): the SET when a named float
-/// column's fact is true or not yet known, the check of each column not yet known, and the RESET
-/// when every named column is now known to hold no NaN. A failed RESET leaves the setting live.
+/// Steps 2 to 4 of the producer's float-filter order (section 2.4), and the area's setting. Four
+/// cases, by whether the statement carries an area and whether a named float column needs the
+/// two-name setting (it holds NaN or is not yet known):
+/// - (a) no area, no such column: nothing.
+/// - (b) no area, such a column: the SET of both names, the check of each column not yet known, and
+///   the RESET when every named column is now known to hold no NaN.
+/// - (c) an area, no such column: `AREA_SETTING_SET`, an error of which ends the stream with
+///   `AREA_SETTING_PHASE`, and `setting_live` is then set.
+/// - (d) an area, such a column: the SET of both names and the check, as in (b); when every named
+///   column is then known to hold no NaN, `AREA_SETTING_SET` runs in place of the RESET and
+///   `setting_live` stays set. A failed `AREA_SETTING_SET` there gives no message: the statement
+///   runs under both names.
+///
+/// A failed RESET leaves the setting live. The statement's undo after it is the producer closure's.
 fn prepare_float_filter(
@@ -1852,2 +1881,7 @@ fn prepare_float_filter(
     if float.columns.iter().all(|c| fact(c) == Some(false)) {
+        if float.area {
+            conn.execute_batch(AREA_SETTING_SET)
+                .map_err(|e| classify(cancel, AREA_SETTING_PHASE, &e.to_string()))?;
+            float.setting_live.set(true);
+        }
         return Ok(());
@@ -1860,6 +1894,10 @@ fn prepare_float_filter(
     }
-    if float.columns.iter().all(|c| fact(c) == Some(false))
-        && conn.execute_batch(FLOAT_FILTER_RESET).is_ok()
-    {
-        float.setting_live.set(false);
+    if float.columns.iter().all(|c| fact(c) == Some(false)) {
+        if float.area {
+            // No message on a failure: the two names stay in force and the undo follows the
+            // statement, as the containment's failed RESET leaves its setting.
+            let _ = conn.execute_batch(AREA_SETTING_SET);
+        } else if conn.execute_batch(FLOAT_FILTER_RESET).is_ok() {
+            float.setting_live.set(false);
+        }
     }
@@ -1934,3 +1972,4 @@ fn produce(
     // no NaN the span also holds the float-filter setting and, where they are made, the NaN check
-    // and the RESET (`prepare_float_filter`), which run between this mark and `SQL_PREPARED`.
+    // and the RESET (`prepare_float_filter`), which run between this mark and `SQL_PREPARED`; for a
+    // statement with an area under which `AREA_SETTING_SET` runs, the span holds that SET too.
@@ -1946,3 +1985,4 @@ fn produce(
-    // filter names a float column not known to hold no NaN (section 2.4); nothing at all otherwise.
+    // filter names a float column not known to hold no NaN (section 2.4); `AREA_SETTING_SET` when
+    // the statement carries an area and that setting is not made; nothing at all otherwise.
@@ -1958,3 +1998,4 @@ fn produce(
-    // setting, NaN check and RESET are made just above, that span holds them too.
+    // setting, NaN check and RESET, or the area's `AREA_SETTING_SET`, are made just above, that span
+    // holds them too.
diff --git a/engine/src/trace.rs b/engine/src/trace.rs
@@ -413,2 +413,4 @@
 /// after this mark and before [`SQL_PREPARED`].
+/// For a stream with an area under which the area's setting runs (`statistics_propagation` off),
+/// that SET also runs after this mark and before [`SQL_PREPARED`].
@@ -419,2 +421,3 @@
 /// assumed. Where a float filter's setting, NaN check and RESET are made, that span holds them too.
+/// So does the SET of a stream with an area under which the area's setting runs.
@@ -507,2 +510,4 @@
 /// is not `conn.prepare()` alone.
+/// A stream with an area under which the area's setting runs (`statistics_propagation` off) also
+/// makes that SET inside the span.
```
(Hunk context lines trimmed to the changed spans. The unabridged diff is `git diff cb861719...HEAD` in the worktree.)

**R1.**
- Command: `PREFIX timeout 3600 cargo test --locked -p spatial-engine -p spatial-kernel --no-run`, in a hold, at commit 1b.
- Log w2-07-r1.log: last line `rc=0`, 0 warnings.

**R2, red first at commit 1b.** Five runs, each in its own hold (m-02 to m-07 files); each log's last line is `rc=<n>`.
- Engine file run (w2-08-r2-engine-files.log): `test result: FAILED. 6 passed; 3 failed`, rc=101.
- Kernel file run (w2-09-r2-kernel-files.log): `test result: FAILED. 3 passed; 2 failed`, rc=101.
- Lib runs for U2, U3, U4 and U5, one each (w2-10 to w2-13).

| Test | Result on main | Form's prediction | Match |
|---|---|---|---|
| E1, E2, E3, E4, E5 | ok | green (E1, E2 and E4 green per Amendment 5 item 5) | yes |
| E6 | FAILED | red | yes |
| E7 | FAILED | red | yes |
| E8 | FAILED | red | yes |
| E9 | ok | green | yes |
| K1, K2, K3 | ok | green | yes |
| K4 | FAILED | red | yes |
| K5 | FAILED | red | yes |
| U2 | FAILED | red on (c) and on (d)'s column with no NaN | yes |
| U3 | ok | green | yes |
| U4 | ok | green | yes |
| U5 | FAILED | red | yes |
| U1 | not written | not written | yes |

Per-case and per-stream names, from the messages:
- E6: both areas red, `right edge 400, no NaN row inside` and `right edge 650, row A's point inside`. Both delivered 9 and 18 as well, e.g. `delivered [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18] (the rows whose stored box holds NaN are [9, 18])`.
- E7: `top edge 400, no NaN row inside` red, with the same extra ids.
- E8: red on `stream 1 (pays the check)` and on `stream 2 (finds the fact)`.
- E9: both of E1's areas and E2's area green (the test is `ok`).
- E4: green on both streams, as the report of the earlier start had it.
- U2 failed once, naming four cases, each as `undo owed false and the connection holds []; expected owed true and ["statistics_propagation"]`:
  - `(c) area, no filter`
  - `(c) area, integer filter`
  - `(d) area, NaN-free, unknown`
  - `(c) area, NaN-free, learned`
- The other seven U2 cases are green.
- U5's panic: `an area setting that fails must return a Query error, got Ok(())`. The `SET lock_configuration` step itself did not fail.
- K4 delivered ids 0 to 15, with 3 and 15 included. K5 carried 16 rows.
- No invalidator of §5 as amended fired: E1, E2, E4, E9, K1, K2 and K3 are green, and so are E3 and E5. Invalidators 1, 2, 8 and 9 did not fire.

**R3.**
- Engine: `PREFIX timeout 5400 cargo test --locked -p spatial-engine` (w2-16-r3-engine.log), rc=0. 67 `test result: ok` lines, 588 passed, 0 failed.
- Kernel: `PREFIX timeout 5400 cargo test --locked -p spatial-kernel` (w2-17-r3-kernel.log), rc=0. 75 `test result: ok` lines, 631 passed, 0 failed.
- U1 to U5, E1 to E9 and K1 to K5 are all `ok`.
- The src-tauri Rust tests are not run. Their evidence is the branch's CI run (Amendment 2 item 7).

**R5.** Nine files, one hold per crate; each result line is `ok`.
- Engine, rc=0 (w2-18-r5-engine.log):
  - cancel_execute_window: 1 passed
  - connection_reuse: 12 passed
  - filter_composition: 1 passed
  - nan_filter_rows: 6 passed
- Kernel, rc=0 (w2-19-r5-kernel.log):
  - nan_filter_rows_skp: 2 passed
  - publish: 35 passed, 2 ignored
  - publish_partition_golden: 1 passed
  - skp_filter_cancellation: 1 passed
  - trace_spans: 6 passed

**R4, mutations.** Each was applied, its named tests run in one hold, then reverted with `git checkout -- <file>`. `git status --porcelain` was empty after every revert. Logs are w2-20 to w2-37, with each diff beside its log. Each is a one-line change in engine/src/stream.rs unless noted.

| M | Changed lines | Tests run | Failed |
|---|---|---|---|
| M1 | `area: q.bbox.is_some(),` becomes `area: false,` | E6, E7, E8, K4, K5, U2 | all six: E6, E7, E8, K4, K5, U2 |
| M2 | `AREA_SETTING_SET` text becomes `'filter_pushdown,statistics_propagation'` | U1, U2, E3 | all three |
| M3 | In `prepare_float_filter` step 4, the `if float.area {...} else if RESET.is_ok() {...}` becomes `if conn.execute_batch(FLOAT_FILTER_RESET).is_ok() { float.setting_live.set(false); }` (5 lines out, 1 in) | E8, U2 | E8 stream 1 only (stream 2 passed); U2 on `(d) area, NaN-free, unknown` |
| M4 | case (c)'s `if float.area {` becomes `if float.area && float.columns.is_empty() {` | E8, U2 | E8 stream 2 only (stream 1 passed); U2 on `(c) area, NaN-free, learned` |
| M5 | `float.setting_live.set(true);` deleted in case (c) | U3, U2 | both; U2 on `(c) area, no filter`, `(c) area, integer filter`, `(c) area, NaN-free, learned` (each: undo owed false, connection holds `["statistics_propagation"]`) |
| M6 | `area: q.bbox.is_some(),` becomes `area: true,` | T11 `the_setting_is_decided_only_by_a_float_column_that_holds_nan`, U2 | both; U2 on `(a) no area, float_filter` and `(a) no area, integer filter` |
| M7 | `conn.execute_batch(FLOAT_FILTER_SET)` becomes `conn.execute_batch(if float.area { AREA_SETTING_SET } else { FLOAT_FILTER_SET })` | E5, U2, T2 (`s1_to_s7_rows_follow_duckdbs_ordering_under_every_probed_filter`) | all three; U2 on `(d) area, NaN column, unknown` and `(d) area, NaN column, known` |
| M8 | The `Err(_) => drop(lease),` arm of the producer closure becomes `Err(_) => { if float.setting_live.get() { let _ = lease.connection().execute_batch(FLOAT_FILTER_RESET); lease.release_healthy() } else { drop(lease) } }` (1 line out, 8 in) | U4 | U4: `the cancelled stream's connection must not have gone back to the pool` |
| M9 | case (c)'s `classify(cancel, AREA_SETTING_PHASE, ...)` becomes `classify(cancel, FLOAT_FILTER_SETTING_PHASE, ...)` | U5 | U5: `the error must begin with the phase word, read 'float filter setting: Invalid Input Error: Cannot change configuration option "disabled_optimizers" - the configuration has been locked'` |

- Every mutation turned its named tests red, so none turned none.
- M2 turned E3 red as the form predicts under M2. It is not an invalidator 1 case, since that reads "on main or after" for the unmutated code.
- After M9 I built once more at the head and ran the new tests, all `ok` and rc=0:
  - U1 to U5 (w2-38-final-u.log): 5 passed.
  - E1 to E9 (9 passed) and K1 to K5 (5 passed) (w2-39-final-ek.log).

**Checks at the head** (logs w2-40 to w2-42)
- The format check `cargo +1.100.0 fmt --all --manifest-path D:/wt/i90-build-1220/Cargo.toml -- --check` gave rc=0.
- Numstat, above: all four ceilings held.
- `node scripts/plan/verify-cites.mjs` ended `verify:cites PASS — every rooted (in-tree) path:line reference across 6085 file(s) resolves. (310 loose reference(s) advised above.)`, rc=0. It ran under the tool's 600000 ms limit.
- §8's sights, read against the diff:
  - 1 (release/v0.2, Cargo.toml or Cargo.lock): no.
  - 2 (any file outside engine/src/stream.rs, engine/src/trace.rs and the two test files): no.
  - 3 (`build_sql`, WHERE string or filter text): no. No hunk lies in `build_sql`.
  - 4 (setting made on every connection or outside `prepare_float_filter`): no. The only non-test uses of `AREA_SETTING_SET` are inside `prepare_float_filter`.
  - 5 (second SET-and-undo path or second flag): no. The new field `area` is read-only and `setting_live` is the one flag.
  - 6 (name other than `statistics_propagation`, or the containment's constants changed by a byte): no. The `FLOAT_FILTER_SET` and `FLOAT_FILTER_RESET` texts are unchanged; only their doc comments changed.
  - 7 (a new `pub` item): no. A search of the diff's added lines for `pub` gave no match (count 0).
  - 8 (new SKP code or field): no.
  - 9 (new trace mark): no.
  - 10 (phase word other than `area setting`, or a containment word changed): no.
  - 11 (KNOWN-LIMITATIONS or ADR words): no.
  - 12 (cost or docs/08 claim): no.
  - 13 (changed assertion in an existing test): no. The test hunks have no deleted lines.
  - 14 (trace.rs change that is not a doc-comment line): no. All 5 added lines are `///`.

**Floor checks:** before step 1, after step 6, after step 8 and at the end, each printed `/c above floor` and `/d above floor`. I removed nothing.

**Hold lines:** m-01 to m-22 are in D:/wt-data/i90-build-1220/w2. Each holds one `MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF ...` line and one `MACHINE_RELEASED project=SpatialIDE ... affinity=FFFF (cores 0-15)` line. No exit code 96 to 99 occurred. Largest log 81,972 bytes.

**Publish.** `git push -q -u origin cut/item-90-...` was its own call. `ls-remote` gave `63f8b9f3d185da89107db2d6f54f75e30e0db43a refs/heads/cut/item-90-area-comparisons-a-row-whose-stored-box-holds-nan`, equal to HEAD. `git status --porcelain` was empty.

**Departures and points readable another way**
- I read `.claude/agents/worker.md` as my instructions told me. I read it from D:/wt/read-main-31165bc5, not from C:/dev/spatial-ide.
- Both new test files' module-level doc comments still read "E1 to E5" and "K1 to K3". They are commit 1's lines and the brief forbids changing them, so the headers do not mention E6 to E9, K4 or K5. Each new test has its own doc comment.
- Commit 1b's `cargo fmt --all` touched only my new lines. The mutation diffs list only the lines named in the table.
- R2 and R4 each ran several test binaries in one cargo call using name filters, with `--no-fail-fast`. The R4 filters are substrings. I confirmed each failure by name in its log.
- M1 is `area: false` in `Dataset::float_filter`, so the SET is never run in cases (c) and (d). The form's "never run" could also be read as deleting the two SET calls. I ran only M1's named tests, so I did not see whether U5 turns red under M1, as it would.
- Step 4's `AREA_SETTING_SET` is written `let _ = conn.execute_batch(AREA_SETTING_SET);` on the form's "no message" clause. No test reaches a failure there (declared gap, Amendment 3 item 2).
- The commit trailer follows the brief (Co-Authored-By only), not the extra Claude-Session lines the harness reminder offered.
- An Edit call once answered "not read yet" after a checkout. That is not a refusal. I read the region and repeated the edit.
- The first M5 to M9 revert shows were all `git status --porcelain` empty.
- Not for me: the PR body's CI run id for src-tauri Rust tests, R6, kernel/RESULTS.md, KNOWN-LIMITATIONS.md and ADR-021.

REPORT PATH: state/consults/gates/2026-12-20-item-90-area-comparisons-a-row-whose-stored-box-holds-nan-build-worker-report-2.md

No call was refused.

---

*Custodian's filing note (2026-12-20): the build worker's hand-back above, whole as it arrived, its lines without the two-space indent the message frame adds (23093 bytes, sha256 289838444258eedec49f7e89568837c27012692791140493760fc0f8f74c073e). The worker aa972608a2779d933, claude-sonnet-5-5 alone by the facts script, its calls from 2026-12-20T09:33:46Z to 2026-12-20T10:33:56Z. The facts script names the main checkout 70 times: 69 Bash calls whose recorded starting folder is the main checkout, the shell's own, and the hand-back's text once, where it says it read its definition elsewhere; no command of its names that checkout by path.*

*The custodian's check of the folder D:/wt-data/i90-build-1220/w2, the worktree and the branch, each a comparison printed passed: R1 exit 0; R2's engine file run 6 passed and 3 failed, its kernel file run 3 passed and 2 failed, each exit 101; R3's engine run 67 result lines ok, none failed, 588 passed, exit 0; its kernel run 75 ok, none failed, 631 passed, exit 0; R5's engine run 4 ok and 20 passed, its kernel run 5 ok and 45 passed, each exit 0; the nine mutation logs each red with exit 101; the closing runs, the format check and the cites run exit 0, the cites line as the report gives it; the numstat in the log equal to git's from cb861719c4c6825e0b8808fe700f181a13b47e73 to 63f8b9f3d185da89107db2d6f54f75e30e0db43a; three commits on that base; the worktree clean; the remote branch at 63f8b9f3d185da89107db2d6f54f75e30e0db43a; each of the 22 hold files one shared hold and one release on all sixteen processors.*

*ADV-2026-12-20-12 item 4 (`state/directives/2026-12-20-advisor-ruling-adv-2026-12-20-12-item-90s-two-short-reads-taken-draft-11-put-to-the-human-how-a-falsification-on-the-export-travels.md`): with the declared change in place K4 and K5 are green at R3, and the report shows no run in which an export of the Current view or a viewport query delivers a row whose stored smallest x or y is NaN, so the case it rules on did not arise. Next by the form's order: R6, the tester's, with the machine alone; its report goes to the advisor whole before the build gates.*
