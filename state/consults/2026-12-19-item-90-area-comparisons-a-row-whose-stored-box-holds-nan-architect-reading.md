**A consult, not gate evidence:** the architect's one bounded reading that ADV-2026-12-19-16 item 6 orders (`state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-16-the-nan-containments-cost-run-the-narrowing-the-form-takes-item-90s-area-comparisons-a-piece-of-their-own.md`), with no code and no run, on KNOWN-LIMITATIONS item 90's area comparisons for a row whose stored box holds NaN, under the node `item-90-area-comparisons-a-row-whose-stored-box-holds-nan`, at main 45014a90 in a reader worktree. It goes to the advisor; a change to what an export sends is the human's, and comes to them before such a piece merges.

*Custodian's filing note (2026-12-19): the architect's hand-back, whole, as it arrived (22323 bytes, sha256 18dff69d20e935a98a6cb770e0d006b70d1e20e2e3d0851984987e2b1958fc68); a fresh architect, claude-opus-5-5 alone by the facts script, with no call on the main checkout. Nothing in it is a ruling.*

ITEM 90 READ AT 45014a90: statements changed 3 of 5; comparisons changed 2 of 4; where stream only; class S1; files 5; lines about 500; export sends otherwise yes; posture (a) changes-nothing (b) changes-nothing (c) changes-nothing (d) reaches; open points 9

Read at main @ 45014a9086dddf33dca7a0351b0aede8bf1bdacd, in the reader worktree D:/wt/read-main-45014a90. I have no shell, so I did not check its HEAD myself. This is a reading only: nothing was run, written or proposed as code. DuckDB's source is not in the repository. Every DuckDB behaviour below that does not come from a filed report is my reading and is marked so. Source marks: **[code]** read in the code at this commit; **[report]** read in a filed report; **[reading]** my reading of DuckDB.

The setting this report reads is, verbatim from the cost run's "SET texts" line: `SET disabled_optimizers = 'statistics_propagation'`. Its undo is `RESET disabled_optimizers`.

---

## 1. What that one name changes

The engine composes five kinds of statement. For each one: what the setting changes in the rows it returns.

1. **The open.** `Dataset::open_inner` (engine/src/dataset.rs) runs these statements on the open's Maintenance lease, never inside `stream_inner` **[code]**:
   - `read_kv_metadata` (`parquet_kv_metadata`)
   - `probe_schema` (`SELECT * … LIMIT 0`)
   - `read_file_names` (`parquet_schema`)
   - `admit_identity`'s identity scan: count, count distinct, min, max and count over the identity column, with no WHERE **[code]**

   Effect:
   - If the setting is made on the stream only, none of these is reached **[code]**.
   - If it is made on every connection, they run under it, but nothing in them compares a value with a constant, so statistics have nothing to fold. Their values do not change **[reading]**.
   - **Rows changed: no.**

2. **The sanity check's aggregates.** In `sanity_check` (engine/src/dataset.rs) **[code]**:
   - `covering_statistics` reads `parquet_metadata(?)`, a table function over the footer, with no filter.
   - `covering_sample` runs min and max over a subquery with a LIMIT and no WHERE.
   - So they are not reached by a stream-only setting, and they are unchanged on every connection **[reading]**.
   - **Rows changed: no.**

3. **The map's queries.** `open_engine_stream` (kernel/src/lib.rs) calls `Dataset::stream_with_cancel` or `stream_projected_with_cancel`. Both reach `stream_inner` and then `build_sql`'s ScanOnly arm, with `IndexUse::Off` **[code]**. That arm appends, verbatim: `"{xmin} <= ? AND {xmax} >= ? AND {ymin} <= ? AND {ymax} >= ?"` **[code]**. `produce` binds view.xmax, view.xmin, view.ymax and view.ymin, in that order **[code]**.
   - **Changed:** for a row whose stored smallest x or smallest y is NaN (item 2) **[report]**: the deciding probe's file N, sections 5 and 6. Under `statistics_propagation` alone the four comparisons stay in the scan and N's NaN row is left out. Verbatim: `NANIDS N | only statistics_propagation | rows holding NaN in a read column=[1] (n=1) | delivered among them=[] (n=0)`.
   - The cost run's plan for F has the same filtered scan shape as D **[report]**.
   - The untiled first look (`ViewportQuery` with no area) has no comparisons and is unchanged **[code]**.

4. **The export.** In frontends/shell/src-tauri/src/publish.rs, `PublishScope::to_query` builds the Current view as a query with the extent and `filter: None`, and the Whole dataset as `ViewportQuery::all()` **[code]**. `run_inner` (kernel/src/publish/mod.rs) calls `stream_for_publish`. That goes through `stream_inner` and `build_sql`, with `StreamPlan::for_publish`: `IndexUse::Off` and `ORDER BY` the source column **[code]**.
   - **Current view: changed, the same way as the map.**
   - **Whole dataset: unchanged.** It has no WHERE.
   - The ORDER BY keeps the same rows in the same order. What the setting costs that sort is not measured **[reading]**.

5. **The publish.** In kernel/src/bin/publish-bundle.rs, `--bbox` gives a query with an area, and that query goes through the same `run_inner` **[code]**.
   - **With `--bbox`: changed. Without it: unchanged.**
   - `build_operation` (kernel/src/publish/mod.rs) records `covering-bbox-intersects` with the extent either way **[code]**. The operation record stays the same while the partitions' rows change.

**Count: 3 of 5 change rows**: the map's queries, the export and the publish, each only where it carries an area.

On every connection the setting would also reach statements the brief does not list. None of them compares a stored box value with a constant, so their rows do not change **[reading]**:
- the admission statements (`wrap_with` / `serialize_sql`, and the bind on the surrogate, in engine/src/predicate.rs);
- the index builds;
- the variant rewriter, which calls `pool::configure_connection` (engine/src/layout.rs);
- the pool's `verify`.

## 2. A NaN in the stored box, value by value

How DuckDB orders NaN: above every number, and equal to NaN **[report]**: the second architect reading, section 1, step R. The probe's model A is the same ordering.

The footer statistics leave NaN out **[report]**: probe section 4. N's xmin footer is 2600000.0 for both min and max, while row 1 holds NaN.

The three steps named below (plan time, scan time, row by row) are the second architect reading's section 1, a reading.

| Comparison (`build_sql`) | NaN in | Today | Under the setting | Changed |
|---|---|---|---|---|
| `xmin <= view.xmax` | stored smallest x | **Delivered** when the file's stored largest smallest-x, with NaN left out, is at or below view.xmax: the comparison is dropped at plan time as always true, and the other three hold. **[report]**: N with no setting, where the plan shows no filter and row 1 is delivered. Otherwise **left out**: by the comparison, at the scan, or with an emptied plan **[reading]**. | **Never delivered.** Left out by the comparison **[report]**: N under `statistics_propagation` alone, scan rows 1 of 2. Or left out at the scan, with the same outcome **[reading]**. | **yes** |
| `xmax >= view.xmin` | stored largest x | The comparison holds wherever it is evaluated, because NaN is greater than every number. **Delivered** if its row group is read, or the comparison is dropped as always true, and the other three hold. **Left out at the scan** when its group's stored largest x, NaN left out, is below view.xmin. Left out with an emptied plan when the file's largest is below. **[reading]**, by analogy with S2 `f > 0` and `f >= 0` **[report]** | The same rows. The emptied plan becomes a scan skip of every group. The skip of the row's own group stays: S2 `f > 0` and `f >= 0` under `statistics_propagation` alone show group 0 skipped and its NaN row left out **[report]**. | **no** |
| `ymin <= view.ymax` | stored smallest y | As for xmin **[reading]**. No run had NaN in ymin. | As for xmin **[reading]** | **yes** |
| `ymax >= view.ymin` | stored largest y | As for xmax **[reading]** | As for xmax **[reading]** | **no** |

**The scan does not skip the row comparison for a group it judges always true.** Filed cases show the scan still evaluating rows there:
- S1 `f < 0` under `statistics_propagation` alone: scan rows 2 of 3, NaN left out.
- S2 `f < 0` with no setting: NaN in group 0 left out.
- N under `statistics_propagation` alone.

All **[report]**, on files of at most two row groups.

**What a row does under the setting, overall:**
- **NaN in either stored smallest value:** left out of every area, deterministically.
- **NaN only in a stored largest value:** acts as an unbounded edge in that direction. The row is read for areas beyond the feature when its row group is read. It is left out at the scan when its group's other stored values do not reach the area.
- **Several values NaN:** the smallest-value rule governs, so the row is left out.

**What this means for item 90.** The item says a feature with a stored value that is not a number "can be left out of an area it lies in, and can be read for an area it does not meet" (paraphrase of item 90's sentence). After the change that stays true in general. The setting only makes the case of a NaN smallest value deterministic.

## 3. Where it is made

**(a) On every connection, through `CONFIGURE_SQL` (engine/src/pool.rs).**
- For:
  - It is one clause, in the one function that already configures both product sites (`configure_connection`).
  - It adds no state to a lease, so this piece needs no undo or discard logic.
  - It covers every stream, the hidden experimental streams included.
- Against:
  - It reaches every statement in item 1's last paragraph and the open, though this piece needs none of them. Their cost is unmeasured, and the cold-open line of docs/08 is in play.
  - It conflicts with the draft's undo. The draft's undo is `RESET disabled_optimizers`. Both reports read the setting as empty after a RESET, so RESET returns the connection to DuckDB's default and not to the configured value **[report]**: probe section 7, cost run "THE current_setting LINES AFTER RESET". A stream that ran the containment's SET and RESET would therefore go back to the pool without `statistics_propagation`.
  - If this piece lands first, it also changes some float filters' rows. Under `statistics_propagation` alone, 5 of the 15 cases that differ from model A with no setting come to equal it, and no case newly differs **[report]**: probe section 7's two "NOT equal A" lists. That moves saved filters' rows ahead of the containment that declares such a change.
- **What (a) means for the draft:**
  - The draft's section 1 undo would become a SET back to the configured value.
  - ADV-2026-12-19-14 item 1's "after a reset the setting read empty" (paraphrase) and the draft's pool-reuse test would change.
  - Section 2's Out items 5 to 15 would all be reached by this name.

**(b) On the stream's statements only: the `build_sql` statements that carry an area.**
- For:
  - It reaches exactly the four comparisons in question, in the map, the export and the publish alike, so the map and an export keep finding rows the same way.
  - It reuses the containment's mechanism: SET on the lease in `produce`, undo before `release_healthy` in `stream_inner`'s producer closure, discard on error or a failed undo.
  - RESET returns to the configured state for both pieces.
  - The cost run's C against B shows no visible cost for the SET and RESET themselves **[report]**.
- Against:
  - It adds per-stream state on a pooled lease. The containment's tests already cover that.
  - It shares engine/src/stream.rs with the containment, so the two pieces must be sequenced.
- **What (b) means for the draft:**
  - The draft stands as it is.
  - When this piece follows, it changes the draft's rule "if no named column holds NaN … RESET … today's plan" (paraphrase) to the following: a statement with an area runs under `statistics_propagation` alone, and a NaN-holding float column still gets both names.
  - The draft's Out items 1 and 4 then come in for this name.
  - The draft's last paragraph of section 2 stays true.

**Recommended: (b), after the containment merges.**

## 4. The export

**Today.** Take a GeoParquet file in which one feature's stored box has NaN as its smallest x, or its smallest y. An export with **Current view** carries that feature even when the extent does not hold it, when two things are true:
- every other feature's stored smallest x (or y) in the file is at or inside the extent's right (or top) edge;
- the feature's other three stored values meet the extent.

Otherwise the export leaves it out.

A feature whose NaN is its stored largest x (or y) works differently. The export carries it whenever its other three values meet the extent and its row group holds a feature whose stored largest x (or y) reaches the extent's left (or bottom) edge. It can therefore be carried for extents far from the feature. Otherwise it is left out.

**After the change:**
- A feature with NaN as a stored smallest value is never carried by a Current-view export, whatever the extent.
- A feature with NaN as a stored largest value is carried and left out exactly as today.
- **Whole dataset** carries every such feature, before and after.
- The Rows count shows what the bundle carries.
- Nothing in the app says that a feature was added or left out, before or after.

**What the bundle records.** The manifest records the same operation before and after: `covering-bbox-intersects` with the extent. Two bundles of the same file and extent, made by app versions before and after the change, can therefore hold different features under the same operation record. ADR-017 scopes its determinism guarantee to one publisher binary (paraphrase of the note under ADR-017's canonicalization text). Within one version, the result stays the same for the same file and extent.

**What has not been run.** No export of such a file has been run (item 90's own words, paraphrased). The "today" conditions above rest on the plan-time step reading the whole file's statistics, which is the second reading's section 1, a reading.

## 5. Class, files, size, posture

- **Grade: S1**, by my reading, on the precedent of ADV-2026-12-19-08, which grades the same mechanism under a filter S1: rows are wrong with no message. The advisor grades.
- **Form: full form, both gates.** The piece changes the rows the map and an export deliver. It changes a pooled lease's state inside a stream. It puts a docs/08 risk on every area query. docs/08's line "First pixels < 100 ms after query start" binds unfiltered area queries, unlike filtered ones (ADR-021's Consequences, as ADV-2026-12-19-16 item 4 has it). So a measured run is required: the engine's own stream, first batch and whole drain, with no setting and with `statistics_propagation` alone, on the reference file; and a Current-view export's total time.
- **ADR-006:** no class changes. The map stream stays pure, and the export stays an approval-gated side effect.

**Files (route (b), after the containment): 5.**
1. engine/src/stream.rs: the choice of names in `produce` and `stream_inner`.
2. engine/tests: a new file. It writes files of more than two row groups with NaN in each of the four values, placed in groups with differing stored ranges, and streams them through `Dataset::stream_with_cancel`.
3. kernel/tests: a new file for the seam from the real shape. It goes through `SkpHost`'s `viewport_query`, and through `run_inner` with a Current-view query (the export path).
4. KNOWN-LIMITATIONS.md: item 90's words (the advisor's).
5. The tester's results file.

Route (a) would replace file 1 with engine/src/pool.rs, plus its test `the_shared_configuration_sets_all_three_settings_on_a_fresh_connection`, plus the containment's undo.

**Rough size:** about 500 lines.
- Product code about 20 to 40 lines.
- Tests about 350 to 450 lines.
- KNOWN-LIMITATIONS and results about 60 lines.

If it lands before the containment, it builds the SET and undo mechanism itself: about 60 more product lines and 150 more test lines.

**Posture:**
- (a) docs/09: **changes nothing.** No grant, capability, destination or telemetry is involved. The statement is the engine's own, and no caller text reaches it.
- (b) The data plane's admission of a consumer under ADR-019 and ADR-020: **changes nothing.** No ticket, frame or field changes.
- (c) The page's calls, its commands and `capabilities/`: **change nothing.** `viewport_query` and the export command keep their shapes.
- (d) Integration binary: **reaches.**
  - The shell app: the map stream and the export.
  - `slice-host` (kernel/src/main.rs), per the second reading's section 6. I did not open it.
  - `publish-bundle`, with `--bbox` **[code]**. Unlike the containment, this piece reaches it.
  - Every cargo integration-test binary that links the engine.

## 6. What a reading cannot settle

1. **NaN in a smallest value on bigger files.** Whether `statistics_propagation` alone leaves out a NaN-smallest-value row on files of more than two row groups, and on pooled, reused leases. The probe's files had at most two groups, and N had one. *The run:* the engine-test file of section 5, through the engine's own stream, with no setting and with the name alone, against model A.
2. **No always-true shortcut at the scan, in this DuckDB.** Whether the bundled DuckDB's scan never skips the row comparison for a group it judges always true. The filed cases show no such shortcut. *The run:* the same run.
3. **NaN in a largest value.** What a NaN-largest-value row does. No file with NaN in a stored largest value has been run. *The run:* the same run, with a group whose other stored largest values fall below the area.
4. **Cost on the budgeted path.** The cost run timed the first batch only, on fresh connections outside the engine's stream, unfiltered. *The run:* the measured run of section 5: first batch and drain through the stream with the SET and undo on the lease, and a Current-view export's total time with the ORDER BY.
5. **Cost on the other statements, under route (a) only.** What the name costs the open, the identity scan, the sample, admission and the variant rewriter. *The run:* a cold open, timed with and without the name.
6. **What an export of such a file actually carries, today and after.** *The run:* `run_inner` with a Current view over N-shaped files, the bundle's rows compared.
7. **What the app shows.** *The run:* an e2e run or a walkthrough row on such a file.
8. **A DuckDB upgrade.** Whether an upgrade renames the optimizer. *The check:* a test that fails when the name is no longer accepted, as the containment has.
9. **Writers whose statistics hold NaN or carry a NaN count.** *The run:* a file from such a writer. The tools are not installed: that goes to the advisor.
10. **Infinite stored values.** Out of this change and never tried. *The run:* the same engine test with ±Inf.

## 7. Open points for the advisor

1. **Where the setting is made:** route (b), stream statements that carry an area (recommended), or route (a), `CONFIGURE_SQL`, with the containment's undo changed to restore the configured value.
2. **Order against the containment:** after it (recommended), so that the change to saved filters' rows is declared once, by the containment, and the mechanism is built once.
3. **The residual:** NaN in a stored largest value stays decided by row-group statistics. Closing it needs both names on every area query, which the cost run's E and E′ show reads the whole file. Is the piece the name alone, a partial fix, with item 90 keeping the rest in words?
4. **Item 90's words:** the sentence on a value that is not a number becomes a rule per value. Its comment's "not determined" clause is answered by the probe of 2026-12-19. The words are yours.
5. **The export:** the change to what it sends is the human's. The facts are in section 4.
6. **The grade:** S1 by precedent, or lower because the input is a damaged file.
7. **The measured run:** its exact configurations, and whether the docs/08 first-pixels line is claimed or only reported.
8. **ADR-017:** the same operation record with different rows across app versions. My reading is that the guarantee's scope to one publisher binary covers it and no Note is needed. Confirm, or rule a Note.
9. **The plan node:** it waits on the containment's merge if point 2 is taken.

---

**Files read** (all under D:/wt/read-main-45014a90 unless named):
- state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-16-…-a-piece-of-their-own.md, whole.
- state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-14-…-item-90s-case.md, whole.
- state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-10-…-a-full-form-after.md, whole.
- KNOWN-LIMITATIONS.md: items 90 and 105 with their comments. Items 87 and 88 were incidentally in the same window.
- state/consults/2026-12-19-nan-containment-cost-run-tester-report.md, whole. No figure is quoted here.
- state/consults/2026-12-19-nan-disabled-optimizers-deciding-probe-tester-report.md, in parts:
  - the filing note and first line;
  - section 3;
  - section 4's lines for S1 to S4 and N;
  - section 5's key, the rows for S1 and S2 `f > 0` and `f < 0`, and N's table and NANIDS lines;
  - section 6's four N plans;
  - section 7's aggregate lines;
  - section 8, whole;
  - section 12.
- state/consults/2026-12-19-nan-row-group-statistics-architect-reading.md: sections 1 to 8.
- state/drafts/2026-12-19-nan-rows-returned-by-a-greater-than-filter-on-a-float-column-form-architect-draft.md: its header and sections 1 and 2.
- engine/src/stream.rs: `RowOrdering`, `StreamPlan::for_publish`, `stream_with_cancel`, `stream_for_publish`, `resolve_projection`, `admit_projection`, the start of `stream_projected_with_cancel`, `stream_inner`, `build_sql`, `post_check_source`, and the start of `produce`.
- engine/src/dataset.rs: `open_inner`, the start of `sanity_check`, `covering_statistics`, `covering_sample`; a grep of its SELECT statements.
- engine/src/pool.rs: the `CONFIGURE_SQL` doc and constant, `configure_connection`, `apply_configuration`, `LeaseClass`, `PoolConfig`, the `ConnectionPool` struct; a grep of two test names.
- engine/src/layout.rs: the variant writer's configure call and `curve_keys`.
- engine/src/predicate.rs: `wrap_with`, `serialize_sql`, the surrogate bind statement.
- kernel/src/lib.rs: `open_engine_stream`, by grep.
- kernel/src/publish/mod.rs: the start of `run_inner`, and `build_operation`'s filter.
- kernel/src/bin/publish-bundle.rs: grep for `--bbox`.
- frontends/shell/src-tauri/src/publish.rs: the module doc, `PublishScope`, `to_query`, `filter_scope_sentence`.
- docs/adr/ADR-017-static-bundle-format-and-publish-semantics.md: the note on the reproducibility scope, and §8's filter shapes.
- docs/08_Testing.md: the three budget lines, by grep.
- docs/README.md: index rows, by grep.
- governance: grep for the posture wording "integration binary" (PLAN.yaml and three forms' hits) and for grade wording (governance/AUTONOMY.md's filler paragraph, and grep hits in governance/DECISIONS-PENDING.md, not cited).
- ADR-021 itself was not opened. It is cited here only through the draft and ADV-2026-12-19-16.

REPORT PATH: state/consults/2026-12-19-item-90-area-comparisons-a-row-whose-stored-box-holds-nan-architect-reading.md

No call was refused.

---

*Custodian's note (2026-12-20), by ADV-2026-12-20-08 item 7 (`state/directives/2026-12-20-advisor-ruling-adv-2026-12-20-08-item-90s-trial-run-taken-amendment-5-records-the-reason-and-six-tests-the-design-kept-draft-09-replaces-05.md`): two parts of this reading are superseded. Its section 2 table's row for a NaN in the stored smallest x (the row of `xmin <= view.xmax`) is superseded by item 1 of Amendment 5 of the form (`governance/forms/engine/NAN-IN-A-STORED-BOX-LEFT-OUT-OF-AN-AREA-FULL-PREREGISTRATION.md`), and its section 4's account of what an export does today (the paragraph headed Today) by item 3 of that amendment. Both amendment items rest on the trial run (`state/consults/2026-12-20-item-90-nan-box-area-trial-run-tester-report.md`). The text above this note is unchanged.*

*Custodian's dated line (2026-12-20), by ADV-2026-12-20-10 item 7 (`state/directives/2026-12-20-advisor-ruling-adv-2026-12-20-10-item-90s-two-narrow-reads-every-finding-taken-amendment-6-draft-11-replaces-09-one-short-read-by-each-gate.md`), the gates' finding F5: two more parts of this reading are superseded, which the note above does not name. Its section 2 table's row for a NaN in the stored smallest y (the row of `ymin <= view.ymax`, which reads as for xmin) is superseded with the xmin row, by item 1 of Amendment 5 of the form (`governance/forms/engine/NAN-IN-A-STORED-BOX-LEFT-OUT-OF-AN-AREA-FULL-PREREGISTRATION.md`). Its section 4 paragraph headed What has not been run is superseded by items 1 and 3 of that amendment: an export of such a file has since been run, by the trial run (`state/consults/2026-12-20-item-90-nan-box-area-trial-run-tester-report.md`). Amendment 6 of the form, in ADV-2026-12-20-10 item 2, corrects the words of those two items. The text above this line is unchanged.*
