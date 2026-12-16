COVERING P0 READING: the advisor's account fits every printed line; each row's fate is decided when `StatisticsPropagator` folds the box comparisons against footer statistics that `ParquetStatisticsUtils::TransformColumnStatistics` builds without NaN (`can_have_nan` defaults to false, so `CreateNumericStats` is used): today's clause is erased as one whole table filter by `StatisticsPropagator::PropagateTableFilter`, and the term is folded one comparison at a time by `StatisticsPropagator::PropagateComparison` and `ExpressionRewriter::ConstantOrNull`.

## Part 1. The reading

**The account.** Item 3 of ADV-2026-12-16-34, verbatim: "Every line of file N fits one account: where the statistics of the row group prove a comparison true for every row, the comparison is not evaluated per row, and those statistics leave NaN out." The source fits this, with one refinement.

**What the source shows.** The source is the bundled DuckDB, v1.5.5, source id d8cdaa33fd, under D:/wt-targets/covp0/debug/build/libduckdb-sys-e687d2665fbd4cae/out/duckdb.
- **NaN is left out of the statistics.** In `extension/parquet/parquet_statistics.cpp`, `ParquetStatisticsUtils::TransformColumnStatistics` takes `CreateNumericStats` (the footer min and max as written) unless `can_have_nan` is set. `extension/parquet/include/parquet_reader.hpp` has, verbatim, `bool can_have_nan = false;`. The source's own comment, verbatim: "Otherwise we use the numeric stats as usual, which might lead to "wrong" pruning if the column contains NaN values."
- **Row by row, NaN sorts above everything.** The comment in `src/common/vector_operations/comparison_operators.cpp` (`GreaterThanEqualsFloat`), verbatim: "nan is always bigger than everything else". So per row, NaN <= c is false and NaN >= c is true.
- **Parameters become constants before the optimizer runs.** `PreparedStatement::CanCachePlan` returns false when the plan has a LOGICAL_GET, so `ClientContext::CreatePreparedStatementInternal` rebinds with the values. The comment in `bind_parameter_expression.cpp`, verbatim: "it has! emit a constant directly".
- **Today's clause takes one path.** Its four comparisons become `StructFilter`s on the column `bbox` (`FilterCombiner::TryPushdownConstantFilter`). `TableFilterSet::PushFilter` joins them into one `ConjunctionAndFilter`.
  - `StatisticsPropagator::PropagateTableFilter` erases that filter only when `ConjunctionAndFilter::CheckStatistics` returns FILTER_ALWAYS_TRUE. That needs every child to be proven true by `NumericStats::CheckZonemap` (`CheckZonemapTemplated`).
  - `ConstantFilter::CheckStatistics` turns ALWAYS_TRUE into NO_PRUNING_POSSIBLE when the column can hold a null.
  - So the filter is erased all or nothing, and only on files where no box member is null.
- **The term takes another path.** It is one OR spanning `bbox` and `geometry`. `FilterCombiner::TryPushdownOrClause` refuses it because its children are not comparisons on one column, and `TryPushdownGenericExpression` handles one column only. So the term stays a `LogicalFilter`.
  - Inside it, `StatisticsPropagator::PropagateExpression(BoundComparisonExpression&)` folds each comparison separately, both column-to-constant and column-to-column.
  - A proven comparison becomes TRUE or FALSE when the member has no nulls, and `ExpressionRewriter::ConstantOrNull` when it can be null.
  - `propagate_operator.cpp` folds IS NULL and IS NOT NULL from `CanHaveNull`, and `propagate_conjunction.cpp` collapses the AND and OR nodes.
- **The refinement to the form's H-1.** The statistics used at plan time are the file's, not one row group's. `MultiFileScanStats` calls `ParquetReader::GetStatistics`, which goes through `ReadStatisticsInternal` and merges every row group. Row-group statistics act only at scan time, in `ParquetReader::PrepareRowGroupBuffer`, and only to skip a group on FILTER_ALWAYS_FALSE. On a file with one row group the two are the same.

**File by file.** Areas are written [xmin, ymin, xmax, ymax]. "Row by row" means every row evaluated with NaN largest, which is what H-2 leaves in place for results.

- **N** (row 0 sound; row 1 has xmin NaN; no nulls). Account footers: xmin 2600000..2600000, xmax 2600300..2601300, ymin 1200000, ymax 1200300.
  - today q2 [0,1] and q4 [0,1]: under the account all four comparisons are proven true and nothing is null, so the filter is erased and row 1 is returned. Row by row gives [0], because NaN <= c is false. **Fits the account only.**
  - today q3 [] and q5 []: the xmax comparison cannot be proven, so the filter stays and is evaluated per row. Fits both.
  - term q3 [1] and q5 [1]: under the account the xmin, ymin and ymax comparisons fold to TRUE. The keep branch folds to FALSE: IS NULL is FALSE, and every finiteness and order comparison inside NOT(...) is proven TRUE from NaN-free minimums and maximums. What is left is `xmax >= c` alone, so row 1 is kept. Row by row also gives [1]. Fits both.
  - term q2 [0,1] and q4 [0,1]: fits both.
  - term q6 [] and q9 [] (the lines CHECK flagged): under the account the today branch is proven FALSE and the keep branch FALSE, so the result is empty. Row by row gives [1], because the keep branch keeps a NaN row under either NaN order. **Fits the account only.**
  - keep-alone []: under the account the keep branch folds to FALSE and the plan becomes an empty result. Row by row gives [1]. **Fits the account only.**
- **E** (row 1 has a NULL bbox struct and a 9-byte geometry; row 2 has four NaN and a 9-byte geometry).
  - today q2 [0] and q4 [0]: nulls block the erasure, so the filter is evaluated per row and row 2 fails on NaN <= c. Fits both.
  - term q2 [0,2] and q4 [0,2]: under the account each today-branch comparison becomes ConstantOrNull(TRUE, member). That is TRUE for row 2, whose members are NaN rather than null, so row 2 is kept. It is NULL for row 1, whose keep branch is false on octet_length, so row 1 is dropped. Row by row gives [0], because row 2 fails today on NaN and fails keep on its 9 bytes. **Fits the account only.**
  - q6 and q9 [], and keep-alone []: fits both.
- **E-P** (row 0 a point at 2600150/1200150; row 1 the LE geometry with a NULL struct; row 2 the BE geometry with four NaN).
  - term q2 [0,2] and q4 [0,2]: the same ConstantOrNull fold as E, so row 2 is kept. Row by row gives [0], because `"geometry" <> '<BE>'` is false. **Fits the account only.**
  - today [0], q6 and q9 [], keep-alone []: fits both.
- **P0-2 engine streams** on E and E-P at q2 and q4 gave [0], the same as today alone. Fits both.
- **A** (nulls, no NaN), **B** (zeros, swapped x, inward; no NaN), the leaf files and the geometry-column files: on sound values the NaN-free statistics are true bounds, so every fold agrees with row-by-row evaluation. All their lines fit both accounts.
- **The three empty-part files (E-MP, E-R3, E-MPt)** were not on P0-3's list (item 6), so they have no P0-3 line to judge.

**H-2.** Verbatim: "An OR whose second branch the statistics cannot decide may remove DuckDB's zone-map pruning."
- By source, H-2 is very probably true as to pruning: the term pushes no table filter to the scan, as the term path above explains.
- But pruning only changes which rows are read, never which rows are returned. And on N the statistics did decide the second branch, so H-2's premise does not hold there.
- H-2 explains none of the eight lines marked "Fits the account only".

**A fault in the tester's text.** None found.
- The report's line says the term as built equals the form's text: true, 720 bytes.
- `run_text`'s bind order `params![ps, a[2], a[0], a[3], a[1]]` matches today's four placeholders in order.
- The same keep text behaves correctly row by row on A, B and the leaf files.

**Item 3's three points** (each point is paraphrased; the reasons are by symbol):
1. Today's clause alone, the whole extent against a smaller area: **confirmed**. `PropagateTableFilter` erases the bbox `ConjunctionAndFilter` when `CheckZonemapTemplated` proves all four children on NaN-free statistics (N: q2 and q4 against q3 and q5).
2. The NaN comparison under the OR: **confirmed**. `PropagateExpression(BoundComparisonExpression&)` folds the today branch's comparisons one by one: to TRUE on N, and to `ConstantOrNull` on E and E-P, which keeps the NaN row.
3. The second branch's "finite and ordered" test is proven, so the branch keeps nothing: **confirmed** on N. `PropagateComparison` proves `>= -1.79...e308`, `<= 1.79...e308` and the column-to-column `xmin <= xmax` and `ymin <= ymax` true, IS NULL folds to FALSE, and NOT(TRUE) gives FALSE. Keep-alone [] is the evidence.

**Can a NaN test be written as comparisons that statistics can prove? No, not under the default `can_have_nan` = false.**
- The proof sees only the minimum and maximum of the finite values.
- So a comparison the statistics can decide is decided as it would be for finite values. Take a comparison that is true for NaN and false for every finite value, such as `x > 1.7976931348623157e308`. It is proven ALWAYS_FALSE and folded away whenever the member holds any finite value.
- A NaN test therefore has to be one the statistics cannot decide.
- By source only: `read_parquet` has a named parameter `can_have_nan` (`ParquetScanFunction::GetFunctionSet`). Set, it routes to `CreateFloatingPointStats`, which sets the maximum to NaN. I have not tested this, and it is stated as a fact, not a proposal.

**What reading cannot tell, and what the run would tell.**
- Reading cannot show the actual footer values. The account needs the writer to have left NaN out of each minimum and maximum, rather than writing NaN or leaving them unset. Run (b) shows the footers.
- It cannot show the number of row groups. Run (b) shows `row_group_id`.
- It cannot confirm that the plans are as the source predicts. Run (a) shows them.
- It cannot confirm that the statistics step is the only cause. Run (c), with the step off, shows that.
- On E and E-P at q4, whether every comparison was proven depends on the footer values. Run (b) settles it for q2.
- Reading cannot tell how the writer handles a member that is NaN in every row of a group.
- I did not read whether `isnan` has a statistics callback.

## Part 2. Main today

Main's clause is `Dataset::build_sql` in engine/src/stream.rs. Every arm with a box appends, verbatim, `"{xmin} <= ? AND {xmax} >= ? AND {ymin} <= ? AND {ymax} >= ?"`, after any caller filter and any id-range predicate. P0-2 shows the engine stream matching today's text.

**Is a NaN-member row shown at one zoom and left out at another? Yes.**
- What decides it is the area against the file's merged, NaN-free statistics of the four members (`MultiFileScanStats` and `ReadStatisticsInternal`, through `CreateNumericStats`), and whether any member holds a null anywhere in the file (`ConstantFilter::CheckStatistics`).
- With a bbox struct, when all four comparisons are proven true over the whole file, `StatisticsPropagator::PropagateTableFilter` erases the filter and the row is returned. Otherwise the filter is evaluated per row:
  - NaN in xmin or ymin: the row is dropped.
  - NaN only in xmax or ymax: that comparison passes, so the row's other members decide it.
- Separately, `ParquetReader::PrepareRowGroupBuffer` skips a whole row group on FILTER_ALWAYS_FALSE judged from NaN-free group statistics. That can drop such a row where row-by-row evaluation would keep it.
- From source only, not shown by any printed line: in a leaf-column covering, each member is its own column filter and is erased on its own.
- Printed evidence: N today q2 and q4 give [0,1]; q3 and q5 give [].
- What a user would meet (paraphrase): a feature whose bounding-box entry holds NaN appears when the view takes in roughly the whole layer, and silently disappears on zooming in. Where its geometry lies plays no part. On a file with any null box member it never appears when its xmin or ymin is NaN.

**Can a row with a sound box (four finite, non-null members) be wrongly kept or dropped? No.**
- The statistics of the finite values are true bounds for every finite value. An erasure (ALWAYS_TRUE) means every sound row passes each comparison, and a skip (ALWAYS_FALSE) means none does.
- Printed evidence: row 0 in N, E and E-P is correct at every area, and A and B are consistent throughout.
- What a user would meet (paraphrase): nothing wrong for sound boxes.
- Not read: how infinities and the sign of zero are written into the footers.

A MATTER OF ITS OWN: none found in what I read.

## Part 3. Draft Amendment 1 (lead-data's)

````
### Amendment 1 (draft, lead-data; ADV-2026-12-16-34 item 4; in force only after the advisor's ruling and the architect's gate)

1. One diagnostic run, P0-D, by a tester.
   - The test: new test functions appended to the untracked test D:/wt/covp0/engine/tests/covering_value_p0.rs. The bytes the P0 report hashed stay the file's unchanged prefix: the tester shows by script that the prefix, at the P0 report's byte length, hashes to the sha256 the P0 report records for the test. No P0 test is changed, and the run selects the new functions by name only.
   - The files: P0-3's files N, E and E-P, as already written under D:/wt-data/covp0-1216/files, opened read-only. No file is written, rewritten or regenerated.
   - One area per file, each taken from a printed P0-3 line:
     - N: q2 [2599500, 1199500, 2601800, 1200800] (today returned [0, 1]);
     - E: q2 [2599500, 1199500, 2600800, 1200800] (term returned [0, 2]);
     - E-P: q2 [2599650, 1199650, 2600650, 1200650] (term returned [0, 2]).
   - For each file, on a connection from engine::fixture::configured_connection, with the statistics step on:
     (a) the plan: EXPLAIN of today and of the term at the file's area, and of keep-alone with no area. Each is prepared with P0-3's text and with run_text's binds, and printed whole.
     (b) the footer statistics: every row of SELECT row_group_id, path_in_schema, stats_min, stats_max, stats_min_value, stats_max_value, stats_null_count FROM parquet_metadata(?) for the paths of bbox.xmin, bbox.xmax, bbox.ymin and bbox.ymax, printed whole.
     (c) the results of the three texts, as P0-3 printed them, on this build.
   - For each file, on a second, fresh connection from configured_connection: SET disabled_optimizers = 'statistics_propagation', then (a) and (c) again. The setting name is DisabledOptimizersSetting::Name in DuckDB's settings.hpp; the value is from the optimizer-type table in src/common/enums/optimizer_type.cpp.
   - The setting is for diagnosis only. DuckDB describes it as a debug setting. It is not for the product, any engine path or any other test without the advisor. It is global to its database, and configured_connection opens its own in-memory database, so the setting reaches that connection only.

2. What each output shows, under the advisor's account and under H-2.
   - N, footers (b):
     - account: xmin min = max = 2600000; xmax 2600300 to 2601300; ymin 1200000; ymax 1200300; null count 0; no NaN as a minimum or maximum.
     - H-2: makes no prediction. A NaN minimum or maximum, or an unset one, refutes the account for N.
   - N, plans on (a):
     - account: today has no bbox filter on the scan; the term has no FILTER operator; keep-alone is an empty result with no scan.
     - H-2: today and keep-alone are evaluated by filters; the term pushes no scan filter.
   - N, results with the step off (c):
     - account: today [0], term [0, 1], keep-alone [1].
     - H-2: unchanged from on: [0, 1], [0, 1], [].
   - E, footers (b): account: each member's min = max = row 0's value; null count 1. H-2: no prediction.
   - E, plans on (a): account: today keeps its scan filter; the term's today branch shows the ConstantOrNull form (display name not read); keep-alone keeps a FILTER. H-2: the term pushes no scan filter.
   - E, results with the step off (c): account: [0], [0], []. H-2: [0], [0, 2], [].
   - E-P, footers (b): account: xmin and xmax 2600150, ymin and ymax 1200150; null count 1. H-2: no prediction.
   - E-P, plans and results: as E. Account, step off: [0], [0], []. H-2: [0], [0, 2], [].
   - Results with the step off that match neither line refute both accounts. The report then goes to the advisor, and no further run is made.

3. Bound.
   - One build and one run, each inside the shared hold in the form of the P0 report's m-01-hold.txt and m-02-hold.txt, each with a timeout no longer than §6's P0-B bound (build) and P0-R bound (run).
   - Writes go only to new names under D:/wt-data/covp0-1216; no existing file is overwritten. The build uses the target folder P0's build used.
   - No file of item 7 is removed or changed, except the append to the test that item 1 states.
   - The first failure or refusal stops the run, and the report quotes it whole.

4. The three empty-part files join P0-3's file list at its next run, not at P0-D:
   - E-MP: p0-file-e-mp-multipolygon-declared.parquet
   - E-R3: p0-file-e-r3-polygon-declared.parquet
   - E-MPt: p0-file-e-mpt-point-declared.parquet
````

Does the amendment need a new file, a second run or anything outside the test? Yes, two things: it changes a file of item 7 (the append to the untracked test), and its build writes the cargo target folder outside D:/wt-data/covp0-1216. It needs no new file and no second run. Both points go to the advisor first.

## Files read

**Already read earlier in this task:**
- D:/wt/read-cov34-1216/engine/README.md and kernel/README.md, their "Owner's index" sections.
- state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-34-the-covering-p0-stop-stands-the-term-does-not-keep-the-rule-lead-data-reads-then-one-diagnostic-run.md, whole.
- state/consults/2026-12-16-covering-value-fault-p0-and-r0-tester-report.md, whole.
- governance/forms/engine/COVERING-VALUE-FAULT-ROWS-LEFT-OUT-OF-A-QUERY-WITH-AN-AREA-FULL-PREREGISTRATION.md, whole.
- engine/src/fixture.rs: `configured_connection`.
- engine/src/pool.rs: `configure_connection` and `CONFIGURE_SQL`.
- DuckDB source, the parts named under Part 1:
  - extension/parquet: parquet_statistics.cpp, parquet_reader.hpp, parquet_multi_file_info.cpp, parquet_reader.cpp;
  - src/optimizer: statistics/operator/propagate_get.cpp, statistics/expression/propagate_comparison.cpp, statistics/operator/propagate_filter.cpp, statistics/expression/propagate_operator.cpp, statistics/expression/propagate_conjunction.cpp, filter_combiner.cpp, optimizer.cpp;
  - src/planner: filter/constant_filter.cpp, filter/conjunction_filter.cpp, filter/struct_filter.cpp, filter/expression_filter.cpp, planner.cpp;
  - src/function: scalar/struct/struct_extract.cpp, table/version/pragma_version.cpp;
  - src/main: client_context.cpp, prepared_statement.cpp, settings/custom_settings.cpp;
  - src/common/enums/optimizer_type.cpp;
  - src/include/duckdb/main/settings.hpp;
  - bind_parameter_expression.cpp.

**Read in this last stretch:**
- engine/src/stream.rs: `Dataset::build_sql`.
- src/include/duckdb/common/multi_file/multi_file_function.hpp: `MultiFileScanStats`.
- extension/parquet/parquet_reader.cpp: `ReadStatisticsInternal`, `ReadStatistics`, `CheckParquetFloatFilter`, `PrepareRowGroupBuffer`.
- extension/parquet/parquet_column_schema.cpp: `ParquetColumnSchema::Stats`.
- extension/parquet/parquet_statistics.cpp: the null-count tail of `TransformColumnStatistics`.
- src/storage/statistics/numeric_stats.cpp: `CheckZonemapTemplated`.
- src/common/vector_operations/comparison_operators.cpp: `GreaterThanEqualsFloat`.
- src/planner/table_filter.cpp: `TableFilterSet::PushFilter`.
- src/optimizer/filter_combiner.cpp: `TryPushdownOrClause`, `TryPushdownExpression`, `GenerateTableScanFilters`, `AddBoundComparisonFilter`.

## Searches (pattern, folder)

**Earlier in this task:**
- `^## Owner's index`: D:/wt/read-cov34-1216, glob {engine,kernel}/README.md
- glob `*`: the duckdb out folder
- `DUCKDB_(MAJOR_)?VERSION|DUCKDB_SOURCE_ID|"version"`: the duckdb out folder, version and manifest files
- `NaN|nan|isnan|IsNan`: parquet_statistics.cpp
- `can_have_nan`: extension/parquet
- `FILTER_ALWAYS_TRUE|FILTER_TRUE_OR_NULL|PropagateTableFilter|erase`: propagate_get.cpp
- `CheckStatistics`: src/planner/filter
- `make_uniq<StructFilter>|StructFilter\(`: src
- `PropagateStructExtractStats|StructExtractStats|SetStatisticsCallback|statistics = `: src/function/scalar/struct
- `emit a constant directly|always_require_rebind|bound_all_parameters`: src
- `CanCachePlan`: src/main/prepared_statement.cpp
- `STATISTICS_PROPAGATION|"statistics_propagation"|FILTER_PUSHDOWN, "`: src
- `"disabled_optimizers"|DisabledOptimizersSetting::Name|"enable_optimizer"`: src
- `DisabledOptimizersSetting::(Set|Reset)Global|DisabledOptimizersSetting::Set`: src/main/settings
- `fn configured_connection|pub fn configured_connection`: engine/src
- `fn configure_connection`: engine/src/pool.rs
- `CONFIGURE_SQL`: engine/src/pool.rs

**In this last stretch:**
- `BBOX_COND|fn build_sql|fn bbox_condition|covering_cond`: engine/src/stream.rs
- `MultiFileScanStats`: multi_file_function.hpp
- `ParquetReader::ReadStatistics|unique_ptr<BaseStatistics> ParquetReader::GetStatistics`: parquet_reader.cpp
- `FilterPropagateResult CheckZonemapTemplated|case ExpressionType::COMPARE_LESSTHANOREQUALTO|case ExpressionType::COMPARE_GREATERTHANOREQUALTO`: numeric_stats.cpp
- `IsNan|NaN`: src/include/duckdb/common/operator/comparison_operators.hpp (no match)
- `GreaterThan::Operation\(const double|inline bool GreaterThan::Operation\(const double|IsNan\(`: src/include/duckdb/common/operator
- `bool GreaterThan(Equals)?::Operation\(const double`: src/common/operator (no match)
- `GreaterThan::Operation\(const double &left`: src
- `void TableFilterSet::PushFilter`: src
- `FilterPushdownResult FilterCombiner::TryPushdown\w+\(|OptionalFilter`: filter_combiner.cpp
- `CheckStatistics|FILTER_ALWAYS_TRUE|FILTER_ALWAYS_FALSE|void ParquetReader::PrepareRowGroupBuffer`: parquet_reader.cpp
- `"parquet_metadata"|"stats_min"|"stats_max"|"stats_null_count"|"stats_min_value"|"stats_max_value"|"path_in_schema"|"row_group_id"`: extension/parquet

## Blocking questions

- Item 4 orders the same untracked test file extended, but item 7 keeps the test as it is: may P0-D append test functions with the existing bytes kept as the file's prefix?
- The bound limits writes to D:/wt-data/covp0-1216, but the build writes the cargo target folder P0's build used: is that allowed?

sha256: none. This brief forbids writing any file, so the custodian hashes the bytes it files.

REPORT PATH: state/consults/2026-12-16-covering-value-fault-p0-printed-lines-lead-data-reading.md

No call was refused.
