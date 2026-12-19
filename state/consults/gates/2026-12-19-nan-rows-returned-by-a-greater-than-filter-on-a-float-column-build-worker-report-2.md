NAN BUILD: PUBLISHED fee324647226dbed50842f8eda3c240c824073bb; base 136d199c90c625a4572134a7d1ca33c7f0ff0c8b; commits 2; files 5; ceilings held yes; R1 exit 0; R2 as predicted yes; R3 engine exit 0, kernel exit 0; R5 exit 0; R4 mutations red as named 11 of 11; fmt exit 0; cites exit 0

REPORT PATH: state/consults/gates/2026-12-19-nan-rows-returned-by-a-greater-than-filter-on-a-float-column-build-worker-report-2.md

Qualifiers on the first line, in the order they matter.
- "R2 as predicted yes" is the brief's own count: K1 green, K2 red, id 12 alone missing, and T2, T3 and T4 red.
- "R4 11 of 11" counts K2 in K1's place on the M1 and M6 rows, as Amendment 5 adds it. K1 is named on those two rows and stayed green under both mutations. Every other named test went red.
- "cites exit 0" is verify-cites PASS with 310 advisory (loose) references. I did not check whether any of those 310 lie in my files.

Branch `cut/nan-rows-returned-by-a-greater-than-filter-on-a-float-column` is pushed. `git ls-remote origin` returns fee324647226dbed50842f8eda3c240c824073bb for it. `git status --porcelain` printed 0 lines at the head. Worktree: D:/wt/nan-build-1219. Logs and holds: D:/wt-data/nan-build-1219/w (w-01 to w-39, m-01 to m-28).

## 1. Commits and numstat against the ceilings

- Commit 1: 3e7573ef562cc273c7434402925df06bcb27cc4a, "test: engine, kernel: NaN under a float filter, the tests red first on main (nan-rows-returned-by-a-greater-than-filter-on-a-float-column)".
- Commit 2: fee324647226dbed50842f8eda3c240c824073bb, "fix: engine: rows under a float filter decided row by row where the column holds NaN (nan-rows-returned-by-a-greater-than-filter-on-a-float-column)".
- Both messages end with the Co-Authored-By trailer and the Claude-Session line. No Signed-off-by line or email was typed. `-s` made the sign-off. Two Signed-off-by trailers exist across the two commits, one each.

`git diff --numstat 136d199c9...HEAD` (log w-37-numstat.log, rc 0). The columns are added, deleted, file, then the ceiling:

| added | deleted | file | ceiling | held |
|---|---|---|---|---|
| 13 | 0 | engine/src/dataset.rs | 40 | yes |
| 587 | 3 | engine/src/stream.rs | 720 | yes |
| 6 | 3 | engine/src/trace.rs | 12, doc-comment lines only | yes |
| 687 | 0 | engine/tests/nan_filter_rows.rs | 1000 | yes |
| 157 | 0 | kernel/tests/nan_filter_rows_skp.rs | 260 | yes |

Total: 5 files, 1450 insertions, 6 deletions.

Split of stream.rs, read from the hunk headers (derived, not separately measured):
- About 434 added lines are in `mod tests`.
- 1 added line is a call-site argument in an existing test.
- The remaining added lines are product code.

Commit 1 holds 227 lines of stream.rs (the test module with T9 and T10) plus both new test files. Commit 2 holds the rest.

## 2. The change by section of the form

### Section 2.1 and the producer order (stream.rs)
- `FLOAT_FILTER_SET` is `SET disabled_optimizers = 'filter_pushdown,statistics_propagation'`.
- `FLOAT_FILTER_RESET` is `RESET disabled_optimizers`.
- `FLOAT_FILTER_SETTING_PHASE` is "float filter setting".
- `FLOAT_FILTER_CHECK_PHASE` is "float filter NaN check".
- `FloatFilter` is a private struct with `columns`, `facts` and `setting_live` (a `Cell<bool>`). Its Default is today's path.
- `Dataset::float_filter(q)` runs on the caller's thread in `stream_inner`. It reads only the file schema and issues no statement. It lists the filter's named columns that are Float32 or Float64. A name absent from the schema counts as a float column, which fails closed.
- `prepare_float_filter` runs in `produce`, after the pre-prepare cancel check and before `conn.prepare`.
  - It returns at once when every named column's fact is false.
  - Otherwise it makes the SET (an error goes through `classify` with the setting phase) and sets `setting_live`.
  - It then runs `check_nan` for each column whose fact is unknown.
  - It then RESETs, and clears `setting_live`, when every named column is now known false. A failed RESET leaves the setting live.
- `check_nan` prepares `SELECT 1 FROM <read_parquet file-only form> WHERE isnan(<quoted column>) LIMIT 1`.
  - It runs it under `cancel.execute_guarded` and drains the result.
  - A completed check stores true or false. A cancel or an error stores nothing.
  - A cancel stamps the existing `PRODUCER_CANCELLED` mark and returns `Cancelled`.
  - The lock is not held across the statement.
  - A `#[cfg(test)]` call of `crate::cancel::test_support::run_scan_hook()` sits between the check's prepare and its query (T12 part ii).
- `stream_inner`'s closure, `Ok` arm: if `setting_live`, the lease's connection runs `RESET disabled_optimizers`. On success the lease goes through `release_healthy`. On failure it is dropped (discarded), the terminal stays `ok`, and no message is given. The `Err` arm drops the lease as before.

### Section 2.3 (dataset.rs)
The `Dataset` gains a field `nan_facts: Arc<Mutex<HashMap<String, bool>>>`. It is empty at open and set in the constructor with `Arc::default()`. Its accessor is `pub(crate) fn nan_facts()`.

### Section 2.x (trace.rs)
Doc-comment lines only, on `PRODUCER_STARTED`, `SQL_PREPARED` and `SPAN_STATEMENT_PREPARE`. They say that, for a float filter, the span also holds the setting, the NaN check and the RESET. Added lines that are not `///`: 0.

### Test files, by test name and line count
- engine/tests/nan_filter_rows.rs (687 lines):
  - T2 `s1_to_s7_rows_follow_duckdbs_ordering_under_every_probed_filter`
  - T3 `a_file_of_six_row_groups_keeps_nan_rows_by_duckdbs_ordering`
  - T4 `a_float32_column_is_contained_as_a_float64_one`
  - T5 `a_nan_free_float_column_keeps_its_rows`
  - T7 `a_duckdb_copy_written_file_gives_the_same_rows`
  - T8 `a_filter_naming_no_float_column_is_unchanged`
  - The expected sets come from DuckDB's own ordering. Mismatches are gathered and asserted empty at the end. Test files are written under the TMP folder (D:/wt-data/nan-build-1219/tmp).
- kernel/tests/nan_filter_rows_skp.rs (157 lines):
  - K1 `a_float_filter_on_a_column_holding_nan_returns_duckdbs_ordering_through_viewport_query` (filter `f64 > 0`).
  - K2 `a_float_filter_above_a_groups_stored_values_keeps_its_nan_row_through_viewport_query` (filter `f64 > 1e20`, expected ids {2,3,5,9,10,12}).
  - The FilterWitness fixture is used with `row_group_rows: 2` (14 features). fixture.rs is not modified.
- engine/src/stream.rs, `#[cfg(feature = "fixture")] mod nan_filter` inside `mod tests`:
  - T1 `the_row_by_row_setting_names_are_accepted_by_the_bundled_duckdb`
  - T6 `the_nan_check_finds_nan_left_out_of_statistics_and_in_a_group_with_none`
  - T9 `a_cancelled_stream_under_the_setting_never_returns_its_connection`
  - T10 `the_next_lease_on_the_same_connection_does_not_carry_the_setting`. It also holds the fact assertion, added in commit 2 per Amendment 2 item 2.
  - T11 `the_setting_is_decided_only_by_a_float_column_that_holds_nan`
  - T12 `a_cancel_before_the_nan_check_completes_stores_nothing` (parts i and ii)
  - The helpers are `write_nan_file`, `nan_dataset`, `setting_of` and `until_no_leases`.

### Product diff (dataset.rs, trace.rs and the product hunks of stream.rs; the test module is left out)

```diff
--- engine/src/dataset.rs
@@ -179,6 +179,11 @@ pub struct Dataset {
     pin: std::sync::Mutex<Option<crate::pin::ContentPin>>,
+    /// Whether each float column a stream's filter has named holds NaN in this open file, learned by
+    /// that stream's producer and kept here (`stream.rs`'s `check_nan`). Empty at open; a column is
+    /// absent until a check has completed. Behind an `Arc` because the producer thread outlives the
+    /// call and holds no reference to the `Dataset`; the lock is held only to read or insert.
+    nan_facts: Arc<std::sync::Mutex<std::collections::HashMap<String, bool>>>,
@@ -664,6 +669,7 @@ impl Dataset {
             pin: std::sync::Mutex::new(None),
+            nan_facts: Arc::default(),
@@ -768,6 +774,13 @@ impl Dataset {
+    /// The NaN facts of this open file (the `nan_facts` field); read and written by `stream.rs`.
+    pub(crate) fn nan_facts(
+        &self,
+    ) -> &Arc<std::sync::Mutex<std::collections::HashMap<String, bool>>> {
+        &self.nan_facts
+    }
--- engine/src/trace.rs
@@ -408,13 +408,14 @@
 /// from `conn.prepare()`'s own cost ([`SPAN_STATEMENT_PREPARE`]), which a single event bracketing
-/// both would have conflated.
+/// both would have conflated. For a stream whose filter names a float column, the float-filter
+/// setting, the NaN check and the RESET also run after this mark and before [`SQL_PREPARED`].
 pub const PRODUCER_STARTED: &str = "producer_started";
@@
-/// assumed.
+/// assumed. For a float filter that span also holds the setting, the NaN check and the RESET.
 pub const SQL_PREPARED: &str = "sql_prepared";
@@ -499,7 +500,9 @@
-/// scored against this segment's share of [`SPAN_LEASE_TO_FIRST_ROW`].
+/// scored against this segment's share of [`SPAN_LEASE_TO_FIRST_ROW`]. For a stream whose filter
+/// names a Float32 or Float64 column, the span also holds the float-filter setting, the NaN check
+/// and the RESET of the setting, so its cost then is not `conn.prepare()` alone.
 pub const SPAN_STATEMENT_PREPARE: &str = "statement_prepare";
--- engine/src/stream.rs
@@ -1220,6 +1220,7 @@ impl Dataset {
         let (sql, filter_plan) = self.build_sql(q, index_use, envelope.attributes(), ordering)?;
+        let float = self.float_filter(q);
@@ -1279,6 +1280,7 @@ impl Dataset {
                     compact_attribute_retention,
+                    &float,
                 );
@@ -1304,7 +1306,20 @@ impl Dataset {
                 match &outcome {
-                    Ok(()) => lease.release_healthy(),
+                    Ok(()) => {
+                        // A statement that ran under the float-filter setting undoes it here, after
+                        // the detach (a late cancel cannot reach this statement) and before the
+                        // connection is verified and returned. A failed undo discards the
+                        // connection with no message; the terminal stays `ok`, as for a failed
+                        // `verify`. An `Err` outcome never undoes: its connection is discarded.
+                        let undone = !float.setting_live.get()
+                            || lease.connection().execute_batch(FLOAT_FILTER_RESET).is_ok();
+                        if undone {
+                            lease.release_healthy()
+                        } else {
+                            drop(lease)
+                        }
+                    }
                     Err(_) => drop(lease),
@@ -1421,6 +1436,30 @@ impl Dataset {
+    /// The float columns `q`'s filter names, with this dataset's NaN facts (section 2.2). A name the
+    /// file schema does not hold counts as a float column, which fails closed: its check fails at
+    /// bind and the stream ends with the check's error. No filter, or a filter naming no float
+    /// column, gives an empty `columns` and today's path.
+    fn float_filter(&self, q: &ViewportQuery) -> FloatFilter {
+        let named = q
+            .filter
+            .as_ref()
+            .map_or(&[][..], |f| f.referenced_columns());
+        let columns = named
+            .iter()
+            .filter(|name| match self.file_schema().field_with_name(name) {
+                Ok(field) => matches!(field.data_type(), DataType::Float32 | DataType::Float64),
+                Err(_) => true,
+            })
+            .cloned()
+            .collect();
+        FloatFilter {
+            columns,
+            facts: Arc::clone(self.nan_facts()),
+            setting_live: std::cell::Cell::new(false),
+        }
+    }
@@ -1769,6 +1808,108 @@ fn quote_ident(name: &str) -> String {
+/// The setting a stream runs under when its filter names a float column that holds NaN, and its
+/// undo. DuckDB's own ordering puts NaN above every number, but the arrow-rs writer leaves NaN out
+/// of a row group's smallest and largest values, so pruning and statistics-based simplification can
+/// drop rows that hold NaN; with both optimizers off the filter is decided row by row.
+const FLOAT_FILTER_SET: &str = "SET disabled_optimizers = 'filter_pushdown,statistics_propagation'";
+const FLOAT_FILTER_RESET: &str = "RESET disabled_optimizers";
+/// The phase words of an error from the setting and from the NaN check, before DuckDB's text.
+const FLOAT_FILTER_SETTING_PHASE: &str = "float filter setting";
+const FLOAT_FILTER_CHECK_PHASE: &str = "float filter NaN check";
+
+/// What `produce` needs for the float-filter containment, as one parameter. The default is today's
+/// path: no columns, nothing to do.
+#[derive(Default)]
+struct FloatFilter {
+    /// The float columns the stream's filter names.
+    columns: Vec<String>,
+    /// The dataset's NaN facts (`Dataset::nan_facts`): absent until a check has completed.
+    facts: Arc<Mutex<std::collections::HashMap<String, bool>>>,
+    /// Set once the setting is made and cleared when a RESET succeeds: while it is set, the
+    /// producer's closure undoes the setting after the statement.
+    setting_live: std::cell::Cell<bool>,
+}
+
+fn nan_fact(facts: &Mutex<std::collections::HashMap<String, bool>>, column: &str) -> Option<bool> {
+    facts
+        .lock()
+        .unwrap_or_else(|e| e.into_inner())
+        .get(column)
+        .copied()
+}
+
+/// Steps 2 to 4 of the producer's float-filter order (section 2.4): the SET when a named float
+/// column's fact is true or not yet known, the check of each column not yet known, and the RESET
+/// when every named column is now known to hold no NaN. A failed RESET leaves the setting live.
+fn prepare_float_filter(
+    conn: &duckdb::Connection,
+    path: &str,
+    cancel: &CancelToken,
+    float: &FloatFilter,
+) -> Result<()> {
+    let fact = |c: &String| nan_fact(&float.facts, c);
+    if float.columns.iter().all(|c| fact(c) == Some(false)) {
+        return Ok(());
+    }
+    conn.execute_batch(FLOAT_FILTER_SET)
+        .map_err(|e| classify(cancel, FLOAT_FILTER_SETTING_PHASE, &e.to_string()))?;
+    float.setting_live.set(true);
+    for column in float.columns.iter().filter(|c| fact(c).is_none()) {
+        check_nan(conn, path, column, cancel, &float.facts)?;
+    }
+    if float.columns.iter().all(|c| fact(c) == Some(false))
+        && conn.execute_batch(FLOAT_FILTER_RESET).is_ok()
+    {
+        float.setting_live.set(false);
+    }
+    Ok(())
+}
+
+/// Learns whether `column` holds NaN in the file at `path` and stores the answer, only when the
+/// statement completes: a cancel or an error stores nothing. The statement runs through
+/// `execute_guarded`, its result drained in full, and the lock is never held across it.
+fn check_nan(
+    conn: &duckdb::Connection,
+    path: &str,
+    column: &str,
+    cancel: &CancelToken,
+    facts: &Mutex<std::collections::HashMap<String, bool>>,
+) -> Result<()> {
+    let sql = format!(
+        "SELECT 1 FROM {} WHERE isnan({}) LIMIT 1",
+        crate::dataset::read_parquet_file_only("?"),
+        quote_ident(column)
+    );
+    let mut stmt = conn
+        .prepare(&sql)
+        .map_err(|e| classify(cancel, FLOAT_FILTER_CHECK_PHASE, &e.to_string()))?;
+    #[cfg(test)]
+    crate::cancel::test_support::run_scan_hook();
+    let found = match cancel.execute_guarded(|| {
+        let mut rows = stmt.query(duckdb::params![path])?;
+        let mut any = false;
+        while rows.next()?.is_some() {
+            any = true;
+        }
+        Ok::<bool, duckdb::Error>(any)
+    }) {
+        crate::cancel::Guarded::Ok(found) => found,
+        crate::cancel::Guarded::Cancelled => {
+            crate::trace::mark(crate::trace::PRODUCER_CANCELLED, 0, 0);
+            return Err(EngineError::Cancelled);
+        }
+        crate::cancel::Guarded::Err(e) => {
+            return Err(classify(cancel, FLOAT_FILTER_CHECK_PHASE, &e.to_string()));
+        }
+    };
+    facts
+        .lock()
+        .unwrap_or_else(|e| e.into_inner())
+        .insert(column.to_string(), found);
+    Ok(())
+}
+
@@ -1784,11 +1925,14 @@ fn produce(
     compact_attribute_retention: bool,
+    float: &FloatFilter,
 ) -> Result<()> {
@@
-    // bracketing both would have conflated.
+    // bracketing both would have conflated. For a filter naming a float column the span also holds
+    // the float-filter setting, the NaN check and the RESET (`prepare_float_filter`), which run
+    // between this mark and `SQL_PREPARED`.
@@ -1799,6 +1943,10 @@ fn produce(
         return Err(EngineError::Cancelled);
     }
+    // The float-filter setting, the NaN check and the RESET, when the filter names a float column
+    // (section 2.4); nothing at all otherwise.
+    prepare_float_filter(conn, path, cancel, float)?;
@@ -1807,7 +1955,8 @@ fn produce(
-    // (`producer_started → sql_prepared`), not assumed from its name.
+    // (`producer_started → sql_prepared`), not assumed from its name; for a float filter that span
+    // also holds the setting, the NaN check and the RESET made just above.
     crate::trace::mark(crate::trace::SQL_PREPARED, 0, 0);
@@ -3314,6 +3463,7 @@ mod tests {   (an existing test's call of produce)
             false,
+            &FloatFilter::default(),
         );
```

The diff is condensed in two ways. Unchanged context lines are dropped. For trace.rs, its `@@` headers and the unchanged doc lines are shortened. The added and removed lines are exact, apart from where I abbreviated `@@` headers and spans. The whole diff with context is in D:/wt-data/nan-build-1219/w/w-39-product-diff.txt.

## 3. R1 to R5

All run in a hold, one Bash call each, with `--locked`. The prefix was `CARGO_TARGET_DIR=D:/wt-targets/nan-build-1219 TMP=TEMP=D:/wt-data/nan-build-1219/tmp CARGO_BUILD_JOBS=16 RUST_TEST_THREADS=16`. The exact command text is in my call history, not in the log files. The command lines below are reconstructed from the logs and the hold shape, not byte-copied.

- **R1**: a debug test build of the engine and kernel (`cargo test --locked --no-run -p spatial-engine -p spatial-kernel`). Log w-11-r1.log, rc=0. It ends "Finished `test` profile [unoptimized + debuginfo] target(s) in 20.03s".
- **R2**, on main's code with the commit-1 tests (commit 1 as base; the tests that did not compile on main were left out):
  - Engine integration, w-12-r2-engine.log, rc=101. `test result: FAILED. 3 passed; 3 failed; 0 ignored; 0 measured; 0 filtered out; finished in 1.75s`.
    - FAILED: `a_float32_column_is_contained_as_a_float64_one`, `a_file_of_six_row_groups_keeps_nan_rows_by_duckdbs_ordering`, `s1_to_s7_rows_follow_duckdbs_ordering_under_every_probed_filter`.
    - Green: T5, T7, T8.
  - Engine lib, w-13-r2-lib.log, rc=0. `test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 232 filtered out; finished in 1.98s`. Those are T9 and T10 (T10 without its fact assertion).
  - Kernel, w-14-r2-kernel.log, rc=101. `test result: FAILED. 1 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s`.
    - FAILED: `a_float_filter_above_a_groups_stored_values_keeps_its_nan_row_through_viewport_query` (K2, id 12 alone missing).
    - K1 passed.
  - T1, T6, T11 and T12 do not compile on main (Amendment 2 item 6). T10's fact assertion also does not compile. Neither was run on main.
- **R3**, at the head.
  - Engine, `cargo test --locked --no-fail-fast -p spatial-engine`. Log w-18-r3-engine.log, rc=0. 65 `test result` lines, all ok, 574 passed in total, no FAILED line. The lib line is `test result: ok. 238 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 8.47s`.
  - Kernel, `cargo test --locked --no-fail-fast -p spatial-kernel`. Log w-19-r3-kernel.log, rc=0. 74 `test result` lines, all ok, 626 passed in total, no FAILED line. The new test file's line is `test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.14s`.
- **R4**, see section 4. The head run is w-35-r4-head-engine.log, rc=0:
  - `test result: ok. 238 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 7.24s`
  - `test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 2.10s`
- **R5**, the existing cancellation and connection-reuse tests, narrow, at the head.
  - Engine, w-20-r5-engine.log, rc=0, 4 `test result` lines, all ok, 21 passed. They cover `cancel_execute_window` (1), `connection_reuse` (12), `filter_composition` (1) and `filter_type_admission` (7).
  - Kernel, w-21-r5-kernel.log, rc=0. `skp_filter_cancellation`: `test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 45.12s`.
- **fmt check at the head**: w-36-fmt-head.log, rc=0.
- **cites**: `node scripts/plan/verify-cites.mjs`, timeout 600000, w-38-cites.log, rc=0. The last line is `verify:cites PASS — every rooted (in-tree) path:line reference across 6031 file(s) resolves. (310 loose reference(s) advised above.)`.

## 4. R4 table

M1 to M11, one rebuild and one narrow run each. Each run is in one hold. The tree was restored by reverting the one mutated file, and `git status --porcelain` printed 0 lines after the last revert. Test names are the form's; the T-number for each is from the form (T6 is the NaN-check test, T11 is the setting-decided test).

| M | Mutation | Form names | Failed by name (engine; kernel where named) | Log |
|---|---|---|---|---|
| M1 | the SET removed | T2, T3, K1 (K2 added by Am. 5) | T11, T4, T3, T2; kernel K2 only (K1 green) | w-22, w-23 |
| M2 | `statistics_propagation` alone | T2 | T1, T11, T4, T3, T2 | w-24 |
| M3 | `filter_pushdown` alone | T2 | T1, T4, T2 | w-25 |
| M4 | the RESET after the statement removed | T10 | T10 | w-26 |
| M5 | `release_healthy` on the Err arm | T9 | T12, T9 | w-27 |
| M6 | the NaN fact always false | T2, T6, K1 (K2 added by Am. 5) | T6, T10, T11, T4, T3, T2; kernel K2 only (K1 green) | w-28, w-29 |
| M7 | the NaN fact always true | T6's control, T11 | T6, T11 | w-30 |
| M8 | Float64 only | T4 | T4, T2 | w-31 |
| M9 | the SET after `stream_arrow` | T2 | T9, T10, T5, T7, T4, T3, T2 (7 of 244 failed) | w-32 |
| M10 | a check not ending `Guarded::Ok` stored as no NaN | T12 | T12 | w-33 |
| M11 | a completed check's fact never stored | T10 | T6, T10, T11 | w-34 |

Observations:
- Every named test, apart from K1, went red in its row. The extra reds are tests that fail for the same reason.
- K1 is named by M1 and M6. It stayed green under both, which is what its main behaviour predicts. K2 is the red there.
- M9 is the broadest. The SET after `stream_arrow` makes a fetch panic ("a SET and check interleaved with a pending streaming statement"). T5 and T7 turn red as well as T2. The M9 log is 172086 bytes, the largest.
- The head run of the same narrow set (w-35) is green, so every red above is the mutation's.

## 5. Section 8 sights

1. A change on release/v0.2, Cargo.toml or Cargo.lock: no.
2. A change in protocol/, renderer/, frontends/, engine/src/predicate.rs, pool.rs, fixture.rs or kernel/src: no. The five files changed are listed in section 1.
3. A changed WHERE string or filter text: no. `build_sql` is untouched.
4. A setting made for a statement outside section 2.10's In list: no. The failed step-4 RESET case is the exception Amendment 2 item 5 allows.
5. A check made at admission or anywhere but a stream's producer: no. `float_filter` runs on the caller's thread but issues no statement, it only reads the file schema. `check_nan` runs in `produce`.
6. A new `pub` item: no. `git diff` shows one added line containing `pub`, the `pub(crate) fn nan_facts` accessor. Whether `pub(crate)` counts as a "new `pub` item" is a reading. I read it as no, since nothing leaves the crate.
7. A new SKP code or field: no.
8. A new trace mark: no. `check_nan` stamps the existing `PRODUCER_CANCELLED` on a cancel.
9. A phase word other than the three, or changed by a byte: the product code defines two phase words, "float filter setting" and "float filter NaN check". It does not define "float filter reset" (a failed undo gives no message, per the form). Nothing changed.
10. Words in KNOWN-LIMITATIONS.md or ADR-021 other than the advisor's: none. No such file was touched.
11. A cost or docs/08 claim: no. Doc-comment lines in trace.rs say only that a span now also holds the new steps. They give no figure.
12. A changed assertion in an existing test: no. One existing test's call of `produce` gained a trailing argument, `&FloatFilter::default()`, because `produce`'s signature changed. No assertion in it was edited.
13. A change in engine/src/trace.rs that is not a doc-comment line: no. Added non-`///` lines: 0.

## 6. Holds and floors

Holds: m-01 to m-28. Each file holds one `MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF ...` line and one `MACHINE_RELEASED project=SpatialIDE ...` line. No hold script returned 96 to 99. As a sample, m-28 reads: "MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:47204 also=bash.exe:50632 (commands started from now on inherit it; release when done)" then "MACHINE_RELEASED project=SpatialIDE shell=bash.exe:47204 affinity=FFFF (cores 0-15)".

Floors (the given command): "/c above floor" and "/d above floor" at every check, including after M11 and again after the push. No figures are recorded. The biggest log is 172086 bytes, under the 20 MB bound.

## 7. Departures from the brief or the form, and points read one way

From the resumption message onwards:
1. Amendment 5 was applied as written. K1 stays as section 4 writes it. K2 was added and is red on main (id 12 alone missing) and green at the head. K2 joins the M1 and M6 rows. T3 and T4 stay red on `f > 1e200` (T3 and T4 were red in R2 and are green at the head). T7 stands. No ceiling changed.
2. For the build reviewer's three questions:
   - K2's outcome on main: 1 passed, 1 failed in w-14-r2-kernel.log, K2 red with id 12 alone missing.
   - K1 and K2 under M1 and M6: K1 stays green under both, and K2 is red under both (w-23 and w-29).
   - I did not look for other sentences of the form resting on the failed premise. That is for the reviewer.
3. The infinite-bounds reading. That K1 is green on main with an infinite stored bound is read as "DuckDB does not prune on infinite bounds". It is an inference, not tested by any run of mine. A group with a finite bound (id 12 with 1e20 in K2) loses its NaN row on main.
4. The recorded findings (the trial runs before commit 1, and my reading of my own agent definition against the brief) stand as the advisor recorded them. They are not repeated here.

Other points read one way where another was possible:
5. The accessor is `pub(crate)`, not `pub`. See sight 6.
6. R2's omitted tests. T1, T6, T11, T12 and T10's fact assertion do not compile on main and were left out of R2 (Amendment 2 items 2 and 6). They are named red or green only at the head and in R4.
7. R4 extra reds. M2 and M3 also turn T1 red. M5 also turns T12 red. M6 also turns T10 and T11 red. M8 also turns T2 red. M9 is the broad one: also T10, T5, T7, T3 and T4. M11 also turns T6 and T11 red. None of these is a named test missing.
8. R4 mutation M5 reads "`release_healthy` on the Err arm". I mutated the `Err(_) => drop(lease)` arm. M5 also failed T12 because the stream ends in an error there.
9. The `check_nan` function stamps the existing `PRODUCER_CANCELLED` mark on a cancel, to match `classify`'s own stamp on a read cancel. That is a use of an existing mark, not a new one.
10. Test files are written under `std::env::temp_dir()`, which is my TMP folder (D:/wt-data/nan-build-1219/tmp), as the brief requires.
11. The R1, R3 and R5 command lines in section 3 are reconstructed. The logs do not keep the command text.
12. The pre-gate self-check classes. After compaction I do not hold the brief's text for the four classes. What I checked before publishing: the formatter, the numstat against every ceiling, every section 8 sight by diff and by search of the added lines for a new `pub`, and verify-cites. I also checked that the worktree was clean before the push and that the pushed head equals my local head. Where the brief's four classes differ from these, the brief wins.
13. Observed model: Sonnet 5.5. No handoff.

Not run, as the brief says: the app, npm, e2e, ports, release builds, R6 (the tester's) and `engine/tests/nan_filter_cost.rs` (the tester's). Nothing installed. Nothing read or written under C:/dev/spatial-ide, no transcript, no profile file and no background-task output file.

No call was refused.

---

*Custodian's filing note (2026-12-19): the worker's second hand-back, whole, as it arrived (28591 bytes, sha256 cb7a2ce7cb0eff5e779a8d947572cf852fb087ca43643e8d956c571b6bcb747a), after its resumption under ADV-2026-12-19-34 (`state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-34-k1s-prediction-recorded-as-failed-k2-added-after-the-result-amendment-5-the-build-goes-on.md`); the worker a1e233af881b82010, claude-sonnet-5-5 alone by the facts script over both of its runs, its calls from 2026-12-19T14:08:32Z to 2026-12-19T16:59:36Z. Of its calls after the resumption, the facts script finds the main checkout named only as the shell's working folder, and once in the text of its own hand-back; none reads, writes or runs in it. The branch `cut/nan-rows-returned-by-a-greater-than-filter-on-a-float-column` on origin is at fee324647226dbed50842f8eda3c240c824073bb by git ls-remote at this filing, as the report says. The report's own qualifiers stand as it gives them: its command lines are reconstructed from its logs; its product diff is condensed, the whole one kept in its own folder; its point 12 says it no longer held the brief's self-check classes after its compaction. R6 is the tester's and its first-stream figures go to the advisor before the build gates (ADV-2026-12-19-29 item 5, ADV-2026-12-19-34 item 6).*

*Custodian's note (2026-12-19), by ADV-2026-12-19-39 item 9: the changed line of each R4 mutation was not kept; the table above gives each mutation in words only, and R4 is not run again for them. The R4 runs' logs are in the build worker's folder D:/wt-data/nan-build-1219/w, by name: w-22-r4-m01-engine.log, w-23-r4-m01-kernel.log, w-24-r4-m02-engine.log, w-25-r4-m03-engine.log, w-26-r4-m04-engine.log, w-27-r4-m05-engine.log, w-28-r4-m06-engine.log, w-29-r4-m06-kernel.log, w-30-r4-m07-engine.log, w-31-r4-m08-engine.log, w-32-r4-m09-engine.log, w-33-r4-m10-engine.log, w-34-r4-m11-engine.log, w-35-r4-head-engine.log.*
