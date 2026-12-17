COVERING TERM PROPOSAL: 4 choices; recommended T2; what decides it is that only an expression the statistics step cannot fold keeps NaN, infinite and null boxes out of the first disjunct, and float `-` is one: `SubtractFunction::GetFunction` gives DOUBLE and FLOAT `-` no statistics callback, so `StatisticsPropagator::PropagateExpression(BoundFunctionExpression&)` returns no statistics, and `PropagateExpression(BoundComparisonExpression&)` cannot fold a comparison above it. The campaign's walk already admits `-` (`ADMITTED_OPERATOR_FUNCTIONS`).

## Part 1. The choices

**What all four rest on: the account ADV-2026-12-16-37 item 1 takes.** I re-read the parts below myself in the bundled DuckDB source (D:/wt-targets/covp0/.../out/duckdb).

How footer statistics are read:
- `ParquetStatisticsUtils::TransformColumnStatistics` takes `CreateNumericStats`, which uses the footer's minimum and maximum as written, unless `can_have_nan` is set.
- The parquet reader's options default `can_have_nan` to false.
- Both plan time and scan time read the statistics this way: `ReadStatisticsInternal` and `ParquetReader::PrepareRowGroupBuffer` both go through `ParquetColumnSchema::Stats`.

How a comparison is folded against those statistics:
- `CheckZonemapTemplated` and `PropagateComparison` decide a comparison from minimum, maximum and the null flag. NaN is "always bigger than everything else" (comment in `GreaterThanFloat`, verbatim).
- `PropagateExpression(BoundComparisonExpression&)` returns nullptr when either side has no statistics, so nothing is folded.
- `PropagateExpression(BoundFunctionExpression&)` returns nullptr when, verbatim, `if (!func.function.HasStatisticsCallback()) {`.

Why the term is never pushed into the scan, whatever its text:
- `FilterCombiner::TryPushdownOrClause` refuses an OR whose children are not comparisons of one column against a constant.
- `FilterCombiner::TryPushdownGenericExpression` refuses an expression that names more than one column binding.
- So a term that spans the box and the geometry stays a `LogicalFilter`.
- `PredicateFactoringRule::Apply` may add an implied filter on one binding (the `bbox` struct). If it is pushed, it becomes an `ExpressionFilter`. `StatisticsPropagator::PropagateTableFilter` still folds inside it through `HandleFilter`. At scan time, `ExpressionFilter::CheckStatistics` returns no pruning for numeric statistics; its comment says, verbatim, "we cannot prune based on arbitrary expressions currently".

**A finding from source that bears on every choice (it is the ground of my recommendation).** §2.3 measures the term against main. Main's own clause depends on the statistics:
- it is erased when `PropagateTableFilter` proves it true;
- the whole scan is emptied when it proves it false;
- a row group is skipped at scan time when `PrepareRowGroupBuffer` finds the filter always false.

Take a row with NaN in xmax or ymax only and finite xmin and ymin. Row by row, `xmax >= c` is true for it. But if the finite maximum of xmax lies below the area's xmin, main drops the row by statistics. A first disjunct that is evaluated row by row would read that row. If its geometry is null, an empty geometry under 21 bytes, or an empty Point with a constant's bits, the query then stops where main ended cleanly. That breaks §2.3.

So a term keeps the rule whatever the statistics say only if its first disjunct never reads a row with a non-finite or null member. For rows whose four members are finite, main is exact, because the statistics are true bounds for them. This is why T3 and T4 below fail the rule on their own.

**Rendering.** `{xmin}` and the others, `{geom}`, `<LE>` and `<BE>` are rendered as §2.2 renders them. The four `?` placeholders keep today's order and count.

---

### T1. Function guards (`isfinite`)

**Text** (the WHERE term for the map entries):
```text
(({xmin} <= ? AND {xmax} >= ? AND {ymin} <= ? AND {ymax} >= ? AND isfinite({xmin}) AND isfinite({xmax}) AND isfinite({ymin}) AND isfinite({ymax})) OR ({geom} IS NOT NULL AND octet_length({geom}) >= 21 AND {geom} <> '<LE>' AND {geom} <> '<BE>' AND (isfinite({xmin}) IS DISTINCT FROM TRUE OR isfinite({xmax}) IS DISTINCT FROM TRUE OR isfinite({ymin}) IS DISTINCT FROM TRUE OR isfinite({ymax}) IS DISTINCT FROM TRUE OR {xmin} > {xmax} OR {ymin} > {ymax})))
```
What it tests:
- The first disjunct is today's four comparisons, read only for a box whose four members are finite.
- The second keeps a box with a member that is null, NaN or infinite (`IS DISTINCT FROM TRUE` is true for NULL and for false), or a finite box with min above max. It keeps it only when the geometry guards pass.
- I write `IS DISTINCT FROM` and not `IS NOT TRUE`: `Transformer::TransformBooleanTest` wraps `IS NOT TRUE` in a CastExpression, which P3 forbids. `PG_AEXPR_DISTINCT` gives a plain ComparisonExpression.

**The walk.**
- `isfinite` is a FUNCTION node with `is_operator` false. `forbidden_in` counts it today.
- Admitting it needs a P3 exemption beyond §4 O-2's (octet_length), and §5 invalidator 5 stops the build for that.
- What it changes: `check_composed` would exempt `isfinite` inside the last child alone, as O-2 does for `octet_length`. A caller's predicate that uses `isfinite` stays caught.
- The campaign then shows one function fewer as "never in the composed statement".

**The statistics step, part by part.**
- `isfinite(m)`: `IsFiniteFun::GetFunctions` registers no statistics callback, so it is never folded.
  - Its overloads are FLOAT, DOUBLE, DATE, TIMESTAMP and TIMESTAMP_TZ. INT32, INT64 and DECIMAL leaves would bind through an implicit cast; I did not read which.
- `isfinite(m) IS DISTINCT FROM TRUE`: the left side has no statistics, so it is not folded.
- Today's four comparisons are folded from minimum, maximum and null (TRUE, FALSE or `ConstantOrNull`). The fold is exact for finite rows. A NaN, infinite or null row fails the AND whatever the fold.
- `{xmin} > {xmax}`: column to column, folded from minimum and maximum. This is exact for finite rows; the other rows are already kept by the `isfinite` tests.
- `{geom} IS NOT NULL`: folded from the null flag (`propagate_operator.cpp`). It is backed by the length guard.
- `octet_length`: `OctetLengthFun::GetFunctions` has no callback, so it is never folded.
- `{geom} <> '…'`: `PropagateComparison` handles only numeric physical types and returns no pruning for BLOB.
- Statistics used: min, max and null. NaN is used nowhere.

**The cost, for R0.**
- Against today's clause: it loses all row-group skipping on box statistics.
  - Today the clause becomes one `ConjunctionAndFilter` of `StructFilter`s that `PrepareRowGroupBuffer` can skip on.
  - No term that keeps every first-kind row can skip a row group on per-column min and max. A NaN member, or a finite box with min above max, can sit in any group and shows in no statistic this reader takes.
- Against P0's term: no skipping either way. T1 adds per-row evaluation where P0's term was folded away (for example on N at the whole extent).
- What R0 must measure: the read volume of today's clause against the T1 text on the near-quarter and 1/64 queries, by the scale pass's method. It should also record each text's EXPLAIN, to show whether any table filter reaches the scan.

**The declared change and the fallback.**
- §2.4: kept. It now holds whatever the statistics say; under P0's term the keep branch could be folded to FALSE.
- §5's line "may end clean after" changes: from "an empty geometry with a NaN box" to "a null geometry, an empty geometry under 21 bytes or an empty Point with a constant's bits, with a NaN or infinite member".
- §2.3's fourth bullet changes: "a row whose four members are finite is read by the first disjunct exactly where main's four comparisons read it; a row with a NaN, infinite or null member never is".
- The fallback of §2.2 (item 3): kept, unchanged. It concerns only the two constants.

**What would refute it** (Amendment 1's P0-D outputs):
- any output that refutes the account: step-off results on H-2's line or on neither line;
- or a NaN or unset minimum or maximum in N's footers.
- Nothing in P0-D runs `isfinite`.

---

### T2. Operator guards (`x - x = 0`), recommended

**Text:**
```text
(({xmin} <= ? AND {xmax} >= ? AND {ymin} <= ? AND {ymax} >= ? AND {xmin} - {xmin} = 0 AND {xmax} - {xmax} = 0 AND {ymin} - {ymin} = 0 AND {ymax} - {ymax} = 0) OR ({geom} IS NOT NULL AND octet_length({geom}) >= 21 AND {geom} <> '<LE>' AND {geom} <> '<BE>' AND (({xmin} - {xmin} = 0) IS DISTINCT FROM TRUE OR ({xmax} - {xmax} = 0) IS DISTINCT FROM TRUE OR ({ymin} - {ymin} = 0) IS DISTINCT FROM TRUE OR ({ymax} - {ymax} = 0) IS DISTINCT FROM TRUE OR {xmin} > {xmax} OR {ymin} > {ymax})))
```
What it tests: the same as T1.
- `m - m = 0` is true for a finite member.
- It is false for NaN and for ±infinity, since inf - inf is NaN and `EqualsFloat` makes NaN equal only NaN.
- It is NULL for a null member.

**The walk.**
- `-` is a FUNCTION with `is_operator` true, and it is in the list `forbidden_in` admits, verbatim: `const ADMITTED_OPERATOR_FUNCTIONS: &[&str] = &["+", "-", "*", "/", "~~", "~~*", "!~~", "!~~*"];`.
- `0` and `TRUE` are CONSTANT nodes, and `IS DISTINCT FROM` is a COMPARISON.
- So no new exemption is needed. O-2's exemption stays `octet_length` alone.
- What changes inside O-2:
  - the restated term text;
  - the shape `check_composed` compares: the first child becomes eight conjuncts, today's four comparisons first in today's order;
  - the module doc's P1(a) words.
- The ±f64::MAX constants leave the term, so §7's rendering of them and mutation M4 go. M3, M5 and M11 are rewritten against the new parts.

**The statistics step, part by part.**
- `m - m` on DOUBLE or FLOAT:
  - The float branch of `SubtractFunction::GetFunction(left, right)` builds the function with no statistics callback, so no statistics are produced.
  - `ArithmeticSimplificationRule` and `MoveConstantsRule` match integer types only, and need a constant child anyway.
  - `SubtractOperator::Operation(double, double)` does not throw on NaN.
  - On INT32 and INT64 leaves, `PropagateNumericStats<TrySubtractOperator, …>` may fold. Integers hold no NaN, so the fold is exact. The same holds for DECIMAL through its decimal callback.
- `… = 0`: the left side has no statistics, so it is not folded. On integers, `PropagateComparison` COMPARE_EQUAL returns only FALSE or no pruning, and [min-max, max-min] contains 0.
- `IS DISTINCT FROM TRUE`: not folded, as for T1.
- All the other parts: as T1.
- Statistics used: min, max and null. NaN is used nowhere.
- `-` is marked fallible (`SetFallible`). The only effect I found: `pushdown_get.cpp` will not push a filter that can throw as a generic filter while more than one filter is present. That bears only on a factored implied filter.

**The cost, for R0.** As T1, with four subtractions per guard in place of a function call. R0 measures the same thing.

**The declared change and the fallback.** As T1: §2.4 kept; §5's line widened; §2.3's fourth bullet reworded; fallback kept.

**What would refute it.** As T1. Nothing in P0-D runs `-` in a guard.

---

### T3. P0's term text unchanged, with `read_parquet(?, hive_partitioning = 0, can_have_nan = true)` for the map statements

**Text:** the FROM above, and the WHERE term exactly as §2.2's text. It tells the reader to treat every float maximum as NaN.

**The walk.**
- No function beyond `octet_length`.
- But `check_composed`'s FROM check requires `read_parquet` to have exactly two children, so the campaign's FROM oracle changes.
- `read_parquet_file_only` is in engine/src/dataset.rs, outside §7's files. The alternative is a second FROM rendering in stream.rs under the one switch.

**The statistics step.**
- `CreateFloatingPointStats` takes the minimum as written and sets, verbatim, `max = Value("nan").DefaultCastAs(type);`.
- With that, `CheckZonemapTemplated` and `PropagateComparison` never prove `x <= c` true, and never prove `x >= c` false.
- Column-to-column comparisons are never folded.
- Leaf columns at scan time go through `CheckParquetFloatFilter`, which prunes only when the [min, max] test and the NaN test agree.
- So every fold agrees with row-by-row NaN-largest evaluation, using min, the NaN maximum and null.
- **But it does not keep §2.3 on its own.** Its first disjunct is row by row, and main is not. In the NaN-in-xmax case above, it reads a row main dropped.

**The cost, for R0.** As P0's term for skipping (none). Fewer plan-time folds, so more per-row work. The publish path stays on today's FROM.

**The declared change and the fallback.** §2.4 kept; fallback kept. §2.3's argument fails in the case above, so the choice needs T2's guards as well, which makes the setting unnecessary.

**What would refute it.** P0-D cannot show the case above: N's NaN is in xmin. A NaN-xmax file would (Part 3).

---

### T4. `SET disabled_optimizers = 'statistics_propagation'` on the product's map connections

**Text:** P0's term unchanged, plus the setting. With no plan-time folding, the term is evaluated row by row.

**The walk.** Unchanged.

**The statistics step.**
- The STATISTICS_PROPAGATION step does not run (`optimizer.cpp`), so nothing is folded in the plan.
- `PrepareRowGroupBuffer` is not an optimizer step. It still skips groups for pushed table filters on NaN-free statistics. The term pushes none, but main's clause does.
- So, as T3, it **does not keep §2.3 on its own**.
- The setting is global to its database. I did not read whether the pool's connections share one.

**The cost, for R0.** As T3, plus whatever else statistics propagation does for every statement on that database.

**The declared change and the fallback.** As T3.

**What would refute it.** P0-D's step-off results (c) are exactly this choice's behaviour on N, E and E-P. If they differ from row-by-row, T4 is refuted directly. P0-D cannot show the §2.3 case above.

## Part 2. Recommendation (lead-data's; the advisor decides)

**T2.**
- It is the only choice whose first disjunct never reads a NaN, infinite or null box. So the term reads only what main reads for finite boxes, and keeps every first-kind box through guards no fold can touch.
- It needs no function the walk forbids, no setting, no file outside §7, and no dependency.

**T1** is the same in meaning. It costs a P3 exemption beyond O-2's (invalidator 5), and depends on core_functions being linked and loaded with autoload off.

**T3 and T4** do not keep the rule on their own. With T2's guards added, they bring nothing more.

**One thing to weigh before choosing.** By source, every choice (P0's term included) loses all of today's row-group skipping on box statistics. That follows from keeping every first-kind row, not from the term's text. R0's 5-point bound may therefore decide the piece whichever term is chosen. This is a reading, and R0 shows it.

## Part 3. What reading cannot tell

1. That T2's guards bind on DOUBLE, FLOAT, INT32, INT64 and DECIMAL(18,3) leaves, and on the three geometry column types; and that `json_serialize_sql` gives `-` as FUNCTION with `is_operator` true and `IS DISTINCT FROM` as COMPARISON, with no CAST. P0-1 and P0-3 show these at their next run, not P0-D.
2. For T1: that `isfinite` binds on a `configured_connection`, which needs core_functions linked. Its unity sources are in the out folder; I did not read the link flag. Shown by the same next P0-1 run.
3. That EXPLAIN shows the guards unfolded and no table filter on the scan. Shown by the next P0-3 run with EXPLAIN. P0-D (a) shows only P0's texts.
4. That footer null counts include rows whose whole struct is NULL. P0-D (b) shows it for E and E-P (null count 1 predicted). T1 and T2 do not depend on it; P0's text and T3 do.
5. That writers put ±infinity into min and max, and never NaN as the minimum. P0-D's files hold no infinity, so another run shows that. A NaN minimum would break the sound rows' first disjunct in every choice, and main's clause too.
6. The §2.3 case that separates T2 from T3 and T4: NaN in xmax only, with a null geometry, in a file whose finite xmax maximum is below the area's xmin. Not in P0-D; proposed for P0-3 below.
7. Read volume: R0 only.
8. Whether `PredicateFactoringRule` adds a filter: this depends on whether `bbox` is one binding. P0-D (a) shows it for P0's term.

## Part 4. Outside the node

OUTSIDE THE NODE: T1 needs a P3 exemption for `isfinite` in engine/tests/admission_property_campaign.rs beyond §4 O-2's (§5 invalidator 5), which changes the campaign's walk.
OUTSIDE THE NODE: T3 proposes a scan setting for the product (`can_have_nan = true` on the map's `read_parquet`). It needs engine/src/dataset.rs (`read_parquet_file_only`), which is outside §7, or a second FROM rendering, and a change to `check_composed`'s FROM check.
OUTSIDE THE NODE: T4 proposes a setting for the product (`disabled_optimizers = 'statistics_propagation'`), which ADV-2026-12-16-34 item 4 keeps for diagnosis only without the advisor.

## Part 5. The stored shapes (ADV-2026-12-16-46)

The lead is Lab 13 of the human's message, read as a lead only. No lab figure is cited here as a fact of the form.

For each shape: what T1 and T2 do, then what P0's text with T3 or T4 does. "Kept" means kept by the second disjunct when the geometry guards pass. A geometry that fails the guards (null, an empty geometry under 21 bytes, or an empty Point with a constant's bits) is never read under any choice.

- **A struct that is not null, with four null members.**
  - T1 and T2: `m - m = 0` (or `isfinite`) is NULL, so the first disjunct is never TRUE; the `IS DISTINCT FROM TRUE` test is TRUE, so the row is kept. No statistic is used.
  - P0's text, T3 and T4: kept through `IS NULL`, which is folded from the null flag. That is exact only if the footer null counts are honest.
- **A null struct.** `struct_extract` gives NULL members (`PropagateStructExtractStats` returns the child statistics), so the outcome is as above. Under P0's text it also rests on Part 3 point 4.
- **+∞ and -∞ with min above max** ([+inf, +inf, -inf, -inf], or only y like that).
  - T1 and T2: the guard is false, so the first disjunct never reads the row, and the row is kept.
  - P0's text: the finiteness bounds fail per row, so it is kept. It is exact only if the infinities are in min and max (Part 3 point 5).
  - The empty geometries this lead pairs it with are excluded under every choice by their bytes: POLYGON EMPTY and GEOMETRYCOLLECTION EMPTY are 9 bytes; POINT EMPTY is excluded only with a constant's bits.
- **±f64::MAX with min above max.**
  - These are finite. P0's bounds `>= -1.7976931348623157e308` and `<= 1.7976931348623157e308` are inclusive, so the constants do not tell such a box from a sound one. Its order does: `{xmin} <= {xmax}` or `{ymin} <= {ymax}` fails, and the row is kept.
  - T1 and T2 carry no ±MAX constant; `{ymin} > {ymax}` keeps the row, folded exactly because the values are finite.
  - An ordered box of ±MAX is sound by §1 and meets every area, as on main.
- **Two null members and two finite ones** (e.g. [8, NULL, 8, NULL]): as the four-null case, under every choice.
- **NaN members.**
  - By the lead, no writer wrote NaN for the shapes it names. This is the only shape P0's anomalies fell on.
  - What it means for the choice: on these writers' shapes, P0's text already gives row-by-row results, provided points 4 and 5 of Part 3 hold. T2 changes results only on NaN rows, and on infinite rows if a writer leaves infinities out of the statistics, while it costs per-row guards on every file.
  - The shape is not dropped. The engine reads whatever a file holds: this repository's own `RowsWithBounds` can write NaN (D-7), and P0 shows the fault.
- **A consequence the lead brings, for the advisor.** In the lead, a Point with one NaN coordinate gets a first-kind box from every writer: two null members, y inverted at ±MAX or ±infinity, or a NULL struct.
  - Its 21 bytes are not a constant's bits, so every choice keeps it, and `PointBuilder::push_wkb` refuses it (D-5). Every map area query that reaches it then stops by name.
  - §2.4's list does not name "a non-empty Point with a NaN coordinate" (my reading of §2.4).
  - On main, an area query never read such a row: its box comparisons are NULL or fail.
  - QUESTION (not blocking the draft): does §2.4's declared change take this row, which ordinary writers produce, in so many words?

**Proposed additions to P0-3's files at its next run** (written by the tester, each as a local `ArrowWriter` file like A):
- **One Polygon-declared file:**
  - control;
  - four null members with a null geometry;
  - four null members with POLYGON EMPTY (9 bytes);
  - a NULL struct with a decodable polygon;
  - [+inf, +inf, -inf, -inf] with GEOMETRYCOLLECTION EMPTY (9 bytes);
  - [MAX, MAX, -MAX, -MAX] with a decodable polygon;
  - [x, NULL, x, NULL] with a decodable polygon.
- **One Point-declared file:**
  - control;
  - a point with NaN y (x = 8), under each of [8, NULL, 8, NULL], [8, MAX, 8, -MAX] and [8, +inf, 8, -inf].
- **One file with no null anywhere**, holding the infinity and ±MAX rows. Nulls block the erasure in `ConstantFilter::CheckStatistics`, so this exercises the erasure path.
- **The NaN-in-xmax-only case of Part 3 point 6:** once with a null geometry and once with a decodable one, in a file whose finite xmax maximum lies below a queried area's xmin.

**The antimeridian box.** The brief's tag says ADV-2026-12-16-14 item 5. The form's words for this case are in §1, under ADV-2026-12-16-09 item 9; item 5 is the file whose every box is of the first kind. §1's words still hold against the lead:
- "Whether the format lets a box that crosses the antimeridian be written that way is not established" stands, since a lead is not evidence.
- The lead's writers stored a finite, ordered box ([-179, 10, 179, 12]). That is not of the first kind, and no choice changes its rows: they come from today's comparisons, as on main.
- "The term keeps such a row all the same" still holds for any box that is written with min above max.
- For item 5, the form's "an example is a file whose writer left the whole covering column null" is given as an example, not as a writer fact. It stands, though the lead found no writer that did so.

## Files read (all in D:/wt/read-cov34-1216 unless named)

- engine/README.md and kernel/README.md, the "Owner's index" sections.
- state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-34-…-one-diagnostic-run.md, whole.
- state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-37-…-the-term-drafted-now.md, whole.
- state/directives/2026-12-16-the-humans-message-adv-2026-12-16-12-approved-a-plan-search-for-proposed-nodes-and-labs-12-and-13-as-leads.md, the Lab 13 part only.
- state/consults/2026-12-16-covering-value-fault-p0-printed-lines-lead-data-reading.md, whole.
- state/consults/gates/2026-12-16-covering-value-fault-rows-left-out-of-a-query-with-an-area-amendment-1-gate-architect.md, whole.
- governance/forms/engine/COVERING-VALUE-FAULT-ROWS-LEFT-OUT-OF-A-QUERY-WITH-AN-AREA-FULL-PREREGISTRATION.md: header, §0, §1, §2 whole, §3, §4, §5, §6, §7, Open points, the Amendments section whole.
- engine/src/stream.rs: `Dataset::build_sql`.
- engine/tests/admission_property_campaign.rs: `composed_sql`, `ADMITTED_OPERATOR_FUNCTIONS`, `forbidden_in`, `is_bbox_cmp`, `check_composed`.
- engine/src/dataset.rs: `read_parquet_file_only`, its definition and calls, by Grep.
- DuckDB (D:/wt-targets/covp0/debug/build/libduckdb-sys-e687d2665fbd4cae/out/duckdb):
  - extension/parquet/parquet_statistics.cpp: `CreateNumericStats`, `CreateFloatingPointStats`, `TransformColumnStatistics`;
  - extension/parquet/parquet_reader.cpp: `CheckParquetFloatFilter`, `PrepareRowGroupBuffer`;
  - extension/parquet/parquet_multi_file_info.cpp: `ParquetScanPushdownExpression`, the function-set flags;
  - src/optimizer/filter_combiner.cpp: `TryPushdownGenericExpression` through `GenerateTableScanFilters`, the start of `AddBoundComparisonFilter`;
  - src/optimizer/pushdown/pushdown_get.cpp: the generic pushdown loop;
  - src/planner/filter/expression_filter.cpp, whole;
  - src/optimizer/statistics/operator/propagate_get.cpp, whole;
  - src/optimizer/statistics/expression/propagate_function.cpp, propagate_comparison.cpp and propagate_operator.cpp, whole;
  - src/storage/statistics/numeric_stats.cpp: `CheckZonemapTemplated`, `NumericStats::CheckZonemap`;
  - extension/core_functions/scalar/math/numeric.cpp: isnan, isinf, isfinite;
  - src/function/scalar/string/length.cpp: `OctetLengthFun`;
  - src/function/scalar/operator/arithmetic.cpp: `SubtractFunction::GetFunction`;
  - src/function/scalar/operator/subtract.cpp and multiply.cpp: the float operations, by Grep;
  - src/optimizer/rule/arithmetic_simplification.cpp, move_constants.cpp, predicate_factoring.cpp and comparison_simplification.cpp, whole;
  - src/parser/transform/expression/transform_boolean_test.cpp, whole; transform_operator.cpp: `PG_AEXPR_DISTINCT`;
  - generated_extension_loader_package_build.cpp, whole;
  - src/common/vector_operations/comparison_operators.cpp: the float comparisons, by Grep;
  - src/function/scalar/struct/struct_extract.cpp: `PropagateStructExtractStats`, by Grep;
  - src/optimizer/optimizer.cpp: the optimizer order, by Grep.

## Searches (pattern, folder)

**In D:/wt/read-cov34-1216:**
- `Owner's index`: engine/README.md, kernel/README.md
- glob `state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-3[47]*`
- `^#{1,4} `: the form
- `fn build_sql|BBOX_COND|<= \? AND`: engine/src/stream.rs
- `fn forbidden_in|ADMITTED_OPERATOR|fn check_composed|fn composed_sql|is_operator|OPERATOR_FUNCTIONS`: engine/tests/admission_property_campaign.rs
- `fn read_parquet_file_only|read_parquet_file_only\(`: engine/src
- `Lab 13|lab 13|antimeridian`: the human's message file

**In the DuckDB out folder:**
- `can_have_nan|CreateFloatingPointStats|CreateNumericStats`: extension/parquet
- `"isfinite"|"isnan"|"isinf"`: the out folder
- `FilterPushdownResult FilterCombiner::TryPushdown\w+\(|OptionalFilter|GenerateTableScanFilters|ExpressionFilter`: src/optimizer/filter_combiner.cpp
- `TryPushdownGenericExpression|pushdown_expression\s*=`: the out folder
- `ParquetScanPushdownExpression`: parquet_multi_file_info.cpp
- `PropagateTableFilter|CheckStatistics|FILTER_ALWAYS|EXPRESSION_FILTER`: propagate_get.cpp
- `OptimizerType::(FILTER_PUSHDOWN|STATISTICS_PROPAGATION|EXPRESSION_REWRITER|COMMON_SUBEXPRESSIONS|LATE_MATERIALIZATION|FILTER_PULLUP)`: optimizer.cpp
- `IsNanFun|IsFiniteFun|IsInfiniteFun|isinf|IsNanOperator|IsFiniteOperator|statistics`: numeric.cpp
- `CORE_FUNCTIONS|core_functions_extension|CoreFunctionsExtension`: src
- glob `*`: the out folder
- `core_functions|CoreFunctions|parquet|json`: the generated loader
- `"octet_length"|Name = "octet_length"`: the out folder
- glob `src/optimizer/statistics/expression/*.cpp`
- `GreaterThan::Operation\(const (double|float) &left|bool Equals::Operation\(const double &left`: src
- `FilterPropagateResult CheckZonemapTemplated`: numeric_stats.cpp
- `ReadStatisticsInternal|\.Stats\(|can_have_nan`: parquet_reader.cpp
- `float SubtractOperator::Operation|double SubtractOperator::Operation|float MultiplyOperator::Operation|double MultiplyOperator::Operation`: src
- `PropagateNumericStats|SetStatisticsCallback|statistics =|ScalarFunction SubtractFunction::GetFunction|ScalarFunction AddFunction::GetFunction|ScalarFunction MultiplyFunction|GetScalarBinaryFunction|IsNumeric\(\)|IsIntegral`: arithmetic.cpp
- glob `src/optimizer/rule/*.cpp`
- `Statistics|stats`: struct_extract.cpp
- `IS_TRUE|IS_NOT_TRUE|BOOLEAN_TEST|COMPARE_DISTINCT_FROM`: src/parser/transform/expression

sha256: none. This brief forbids writing any file, so the custodian hashes the bytes it files.

REPORT PATH: state/consults/2026-12-16-covering-value-fault-term-proposal-lead-data-draft.md

No call was refused.

## Added sections, under ADV-2026-12-16-51 items 3 and 4, with the P0-D line of ADV-2026-12-16-53 items 2 and 3 (lead-data, received 2026-12-17, appended by the custodian as it arrived)

P0-D PLANS: the keep text's own conjuncts with the fold; COVERING TERM, ADDED SECTIONS: T5 does not stand; after the change a file with one such Point fills in part; the rider's other arm a piece of its own before; T5 turns on FilterPushdown::PushdownGet (src/optimizer/pushdown/pushdown_get.cpp), which keeps any filter whose expression CanThrow out of the scan while another filter is present, and the float `-` that makes a box test unfoldable is marked SetFallible in SubtractFunction::GetFunction, so the second arm's test either folds (and loses the NaN rows) or stays above READ_PARQUET (and every row group's geometry is read).

## Section 0: the plans of E and E-P (ADV-2026-12-16-53 items 2 and 3)

**Statement.** In the keep-alone plans of E and E-P, the scan's filter entries are the keep text's own conjuncts.
- With the statistics step on, the six box comparisons are folded.
- With the step off, they are plain comparisons.
- Nothing is erased or emptied, and no box comparison is evaluated unfolded while the step is on.

Each plan is a PROJECTION over READ_PARQUET, and READ_PARQUET carries two entries:
- **One entry on `geometry`.** It holds §2.2's four geometry conjuncts, reordered (paraphrase): the two constants first, then IS NOT NULL, then octet_length.
- **One entry on `bbox`.** It is the fifth conjunct, the OR group. The four IS NULL tests come in §2.2's order (xmin, ymin, xmax, ymax), then NOT over the six comparisons, also in §2.2's order.

Two rendering notes:
- By `GetFilterInfo` (src/execution/operator/scan/physical_table_scan.cpp), each column's entry is joined to the next with a line break, so no AND appears between the two entries.
- The two constants render as the 21 bytes of `<LE>` and `<BE>`.

Under ADV-53 item 2, where the filter sits is not part of the account. The plans show neither erasure nor an unfolded evaluation with the step on, so P0-D passes under ADV-53 item 3. That rests on the plans as read, nothing more.

Below, each Filters cell is quoted whole and verbatim, from its "Filters:" row through the last row before "~1 row". The record is state/consults/2026-12-16-covering-value-fault-p0-d-plan-lines-from-the-testers-log.txt.

File E, step on (record label `P0D|E|step-on|a|keep-alone`), verbatim:
```
│          Filters:         │ / │  geometry!='\x01\x01\x00  │ / │  \x00\x00\x00\x00\x00\x00 │ / │  \x00\x00\xF8\x7F\x00\x00 │ / │ \x00\x00\x00\x00\xF8\x7F':│ / │ :BLOB AND geometry!='\x00 │ / │  \x00\x00\x00\x01\x7F\xF8 │ / │  \x00\x00\x00\x00\x00\x00 │ / │  \x7F\xF8\x00\x00\x00\x00 │ / │    \x00\x00'::BLOB AND    │ / │ (geometry IS NOT NULL) AND│ / │  (octet_length(geometry) >│ / │           = 21)           │ / │  ((struct_extract(bbox,   │ / │    'xmin') IS NULL) OR    │ / │   (struct_extract(bbox,   │ / │    'ymin') IS NULL) OR    │ / │   (struct_extract(bbox,   │ / │    'xmax') IS NULL) OR    │ / │   (struct_extract(bbox,   │ / │ 'ymax') IS NULL) OR (NOT  │ / │  (constant_or_null(true,  │ / │    struct_extract(bbox,   │ / │        'xmin'), -1        │ / │  .7976931348623157e+308)  │ / │  AND constant_or_null(true│ / │  , struct_extract(bbox,   │ / │  'xmin'), struct_extract  │ / │    (bbox, 'xmax')) AND    │ / │   constant_or_null(true,  │ / │    struct_extract(bbox,   │ / │         'xmax'), 1        │ / │  .7976931348623157e+308)  │ / │  AND constant_or_null(true│ / │  , struct_extract(bbox,   │ / │        'ymin'), -1        │ / │  .7976931348623157e+308)  │ / │  AND constant_or_null(true│ / │  , struct_extract(bbox,   │ / │  'ymin'), struct_extract  │ / │    (bbox, 'ymax')) AND    │ / │   constant_or_null(true,  │ / │    struct_extract(bbox,   │ / │         'ymax'), 1        │ / │ .7976931348623157e+308))))│
```
File E, step off (`P0D|E|step-off|a|keep-alone`), verbatim:
```
│          Filters:         │ / │  geometry!='\x01\x01\x00  │ / │  \x00\x00\x00\x00\x00\x00 │ / │  \x00\x00\xF8\x7F\x00\x00 │ / │ \x00\x00\x00\x00\xF8\x7F':│ / │ :BLOB AND geometry!='\x00 │ / │  \x00\x00\x00\x01\x7F\xF8 │ / │  \x00\x00\x00\x00\x00\x00 │ / │  \x7F\xF8\x00\x00\x00\x00 │ / │    \x00\x00'::BLOB AND    │ / │ (geometry IS NOT NULL) AND│ / │  (octet_length(geometry) >│ / │           = 21)           │ / │  ((struct_extract(bbox,   │ / │    'xmin') IS NULL) OR    │ / │   (struct_extract(bbox,   │ / │    'ymin') IS NULL) OR    │ / │   (struct_extract(bbox,   │ / │    'xmax') IS NULL) OR    │ / │   (struct_extract(bbox,   │ / │ 'ymax') IS NULL) OR (NOT (│ / │   (struct_extract(bbox,   │ / │       'xmin') >= -1       │ / │  .7976931348623157e+308)  │ / │  AND (struct_extract(bbox,│ / │  'xmin') <= struct_extract│ / │    (bbox, 'xmax')) AND    │ / │   (struct_extract(bbox,   │ / │        'xmax') <= 1       │ / │  .7976931348623157e+308)  │ / │  AND (struct_extract(bbox,│ / │        'ymin') >= -1      │ / │  .7976931348623157e+308)  │ / │  AND (struct_extract(bbox,│ / │  'ymin') <= struct_extract│ / │    (bbox, 'ymax')) AND    │ / │   (struct_extract(bbox,   │ / │        'ymax') <= 1       │ / │ .7976931348623157e+308))))│
```
File E-P, step on (`P0D|E-P|step-on|a|keep-alone`), verbatim:
```
│          Filters:         │ / │  geometry!='\x01\x01\x00  │ / │  \x00\x00\x00\x00\x00\x00 │ / │  \x00\x00\xF8\x7F\x00\x00 │ / │ \x00\x00\x00\x00\xF8\x7F':│ / │ :BLOB AND geometry!='\x00 │ / │  \x00\x00\x00\x01\x7F\xF8 │ / │  \x00\x00\x00\x00\x00\x00 │ / │  \x7F\xF8\x00\x00\x00\x00 │ / │    \x00\x00'::BLOB AND    │ / │ (geometry IS NOT NULL) AND│ / │  (octet_length(geometry) >│ / │           = 21)           │ / │  ((struct_extract(bbox,   │ / │    'xmin') IS NULL) OR    │ / │   (struct_extract(bbox,   │ / │    'ymin') IS NULL) OR    │ / │   (struct_extract(bbox,   │ / │    'xmax') IS NULL) OR    │ / │   (struct_extract(bbox,   │ / │ 'ymax') IS NULL) OR (NOT  │ / │  (constant_or_null(true,  │ / │    struct_extract(bbox,   │ / │        'xmin'), -1        │ / │  .7976931348623157e+308)  │ / │  AND constant_or_null(true│ / │  , struct_extract(bbox,   │ / │  'xmin'), struct_extract  │ / │    (bbox, 'xmax')) AND    │ / │   constant_or_null(true,  │ / │    struct_extract(bbox,   │ / │         'xmax'), 1        │ / │  .7976931348623157e+308)  │ / │  AND constant_or_null(true│ / │  , struct_extract(bbox,   │ / │        'ymin'), -1        │ / │  .7976931348623157e+308)  │ / │  AND constant_or_null(true│ / │  , struct_extract(bbox,   │ / │  'ymin'), struct_extract  │ / │    (bbox, 'ymax')) AND    │ / │   constant_or_null(true,  │ / │    struct_extract(bbox,   │ / │         'ymax'), 1        │ / │ .7976931348623157e+308))))│
```
File E-P, step off (`P0D|E-P|step-off|a|keep-alone`), verbatim:
```
│          Filters:         │ / │  geometry!='\x01\x01\x00  │ / │  \x00\x00\x00\x00\x00\x00 │ / │  \x00\x00\xF8\x7F\x00\x00 │ / │ \x00\x00\x00\x00\xF8\x7F':│ / │ :BLOB AND geometry!='\x00 │ / │  \x00\x00\x00\x01\x7F\xF8 │ / │  \x00\x00\x00\x00\x00\x00 │ / │  \x7F\xF8\x00\x00\x00\x00 │ / │    \x00\x00'::BLOB AND    │ / │ (geometry IS NOT NULL) AND│ / │  (octet_length(geometry) >│ / │           = 21)           │ / │  ((struct_extract(bbox,   │ / │    'xmin') IS NULL) OR    │ / │   (struct_extract(bbox,   │ / │    'ymin') IS NULL) OR    │ / │   (struct_extract(bbox,   │ / │    'xmax') IS NULL) OR    │ / │   (struct_extract(bbox,   │ / │ 'ymax') IS NULL) OR (NOT (│ / │   (struct_extract(bbox,   │ / │       'xmin') >= -1       │ / │  .7976931348623157e+308)  │ / │  AND (struct_extract(bbox,│ / │  'xmin') <= struct_extract│ / │    (bbox, 'xmax')) AND    │ / │   (struct_extract(bbox,   │ / │        'xmax') <= 1       │ / │  .7976931348623157e+308)  │ / │  AND (struct_extract(bbox,│ / │        'ymin') >= -1      │ / │  .7976931348623157e+308)  │ / │  AND (struct_extract(bbox,│ / │  'ymin') <= struct_extract│ / │    (bbox, 'ymax')) AND    │ / │   (struct_extract(bbox,   │ / │        'ymax') <= 1       │ / │ .7976931348623157e+308))))│
```

Limits of this statement:
- I found E's and E-P's cells identical within each step by reading, not by a script.
- I compared them with §2.2's second branch as the form writes it. `keep_text()` itself is in the untracked test, which I may not read.

## Section A: what the user meets

**Scope.** This section covers the candidate arm, which is the production default by `shouldConstructCandidateSession` in frontends/shell/src/App.tsx. The change alters only rows whose box is of the first kind. A row of any kind whose box is finite and sound behaves on main and after the change alike: today's clause brings it where it meets the area, and it stops there in both.

**Shared mechanics, by code.**

*The engine.*
- In `produce` (engine/src/stream.rs), `pending.builder.push_wkb(wkb)?` returns the refusal.
  - The pending, unflushed batch is lost and the stream ends.
  - Batches flushed earlier have already been sent.
  - Nothing is skipped or counted. KNOWN-LIMITATIONS.md item 31, verbatim: "Nothing is skipped and no row is counted as unread: the stream ends at that row."
- The detail is composed as follows (paraphrase): `error_of` in kernel/src/skp.rs maps `EngineError::Wkb` to the code `wkb`; `terminal_detail_of` writes the code, a colon, then the error; the error's Display in engine/src/error.rs writes `wkb: ` before the message.

*The first look* (frontends/shell/src/residency/candidateArmSession.ts, the untiled sink's `onTerminal`):
- It has no area (form §2.5), so the change does not reach it.
- A refused first look marks the initial tile failed.
- If no frame exists yet, it emits `candidate-first-look-failed` with no frame. The status text is then `FIRST_LOOK_FAILED_NO_FRAME_TEXT` in frontends/shell/src/residency/residencyStatus.ts, verbatim: "The map couldn’t load data from this file. Reopen the file to try again."
- If a frame exists and rows were seen, it emits the within-budget partial failure. Verbatim: "Filling has finished for this view, but part of this view failed to load; pan or zoom to retry."
- The fit-view plan runs only after a Completed first look, so after a refusal no tiles are planned until the user pans or zooms.

*Tiles:*
- A tile's refused terminal goes into `failedCoveringTerminals`. Batches it already ingested are kept.
- Once nothing is tracked, the status is either the over-budget sentence plus `SETTLED_PARTIAL_SUFFIX`, or the partial-failure sentence quoted above.
- `failedCoveringTerminals` is cleared at each fresh plan and on each viewport change, so "pan or zoom to retry" sends the same queries again.
- **The name of the refusal is not shown.** By my reading, the engine's message reaches only the session log in this arm, as `candidate-tile-terminal` and `candidate-untiled-terminal`. `App.tsx`'s `onFailureTerminal` banner belongs to the baseline arm. So the rider's "refused by name" is met at the engine and log, not on screen (see Section C).

### Kind 1: a non-empty Point with one NaN coordinate (file declared Point; geometry x = 8, y = NaN, 21 B, by the lead)

**Refusal, by `PointBuilder::push_wkb` (engine/src/wkb.rs), verbatim:** `"a Point with a NaN coordinate was met (WKB writes an empty Point with NaN coordinates)"`

**1. The first look, on main and after alike.** If the row lies within the first look's reach (`UNTILED_FIRST_LOOK_ROW_LIMIT`, in scan order), the first look stops by name:
- If the row is in the first batch, there is no frame. The map stays empty and shows the "Reopen the file" text.
- If the row comes later, there is a frame, the partial-failure sentence shows, and there are no tiles until a pan or zoom.

If the row lies beyond that reach, the first look completes and tiles are planned.

**2. Each tile's query, on main, by box:**

| Box (writer, by the lead) | On main |
|---|---|
| NULL struct (geoparquet-io); `[8, NULL, 8, NULL]` (GeoPandas) | Each comparison is NULL, so the row is not kept. Silent. |
| `[8, +MAX, 8, -MAX]` (DuckDB) | `ymin <= ?` fails, so the row is not kept. Silent. |
| `[8, +inf, 8, -inf]` (geoarrow) | Not kept row by row. Not established whether a writer leaves infinities out of the statistics, which would let the fold erase the clause. |
| `[8, NaN, 8, NaN]` (GDAL, 32-bit) | See the two cases below. |

For the GDAL NaN box:
- Row by row, NaN sorts above every value in DuckDB, so `ymin <= ?` is false and the row is not kept.
- By the account, where the statistics show all four comparisons true for the tile's area (the footer has no NaN), the fold erases the clause, the row is read, and that tile stops by name.
- So on main the GDAL file stops at the tiles that take in a row group's whole range and is silent when zoomed in.

**2. Each tile's query, after the change with T2.** Every box above fails T2's first branch and passes its second at every area. By ADV-51 item 3, every tile's stream that reaches the row stops by name. No statistic can skip the second branch (Section B), so every tile reaches it unless its LIMIT is met first. On every tile, the rows after it and its unflushed batch are not sent.

**3. How much of the map can fill.**
- On main: everything except the one point, with the GDAL exception above.
- After the change: in part. Each tile keeps only the batches it flushed before the batch that holds the row. Where the row lies in each tile's first batch, nothing fills.

**4. What the user reads.**
- On main, after a pan, the complete sentence can show while the point is missing. Its template, verbatim: `` `Showing all features in view. ${status.residentFeatureCount} features loaded, including any outside the view.` ``
- After the change: the partial-failure sentence on every view, or the over-budget sentence with its settled suffix. The retry it advises meets the same row again.

### Kinds 2 to 4: a type the encoding does not read; malformed bytes, trailing bytes or EWKB flags; a short or unclosed ring

`push_wkb` and the builders refuse these by name (form §2.4; I did not byte-copy their messages, so this is a paraphrase).

With a box of the first kind:
- The first look stops on main and after, as for kind 1.
- On main, the tiles leave the row out silently.
- After the change, every tile stops, as for kind 1.

With a sound box, nothing changes.

### Kind 5: an empty Point with other bits; Z, M or ZM empty Points

- The lead says every writer stored POINT EMPTY with the little-endian constant's bits (ADV-53 item 6). That equals `<LE>`, the guards exclude it, and no empty Point is added. Only the first look meets it, on main and after alike.
- A Z, M or ZM empty Point is longer than 21 B and is not a constant, so T2 keeps it where its box is of the first kind. The type or the NaN refusal then stops each tile.
- The lead names no writer that produced one.

### Kind 6: empty geometries of 21 B or more, made only of empty parts

The shapes (lengths by the lead):
- a MultiPolygon of two empty parts, 27 B;
- a Polygon of three empty rings, 21 B (GeoPandas wrote 9 B);
- a MultiPoint holding an empty Point, 30 B.

By ADV-53 item 6, the writers gave these boxes of the first kind:
- four NULL members (GeoPandas);
- a NULL struct (GDAL, geoparquet-io);
- `[+inf, +inf, -inf, -inf]` (geoarrow);
- `[MAX, MAX, -MAX, -MAX]` (DuckDB).

They therefore belong here.
- On main: the first look stops if it reaches the row, and the tiles leave it out silently.
- After the change with T2: every stored form of 21 B or more is kept at every area and, by §2.4, refused by name, so every tile stops as for kind 1.
- GeoPandas' 9 B Polygon falls under the length guard and is not kept. Only the first look meets it.

### The empty geometries' stored bytes against the guards (ADV-52 item 2)

| Stored form (by the lead) | Guard result |
|---|---|
| POINT EMPTY, `0101000000000000000000f87f000000000000f87f` in every writer | Equals `<LE>`: excluded |
| POLYGON EMPTY and GEOMETRYCOLLECTION EMPTY, 9 B | Excluded by length |
| The three shapes of kind 6 at 21, 27 and 30 B | Pass both guards: kept |

### A file whose covering is null throughout (ADV-14 item 5)

By the lead:
- GeoPandas wrote structs with four NULL members; GDAL, geoparquet-io and geoarrow wrote NULL structs.
- `geometry_types` is `[]`. `encoding_for_declared_types` (engine/src/geoarrow.rs) maps `None | Some([])` to MultiPolygon. I have not established whether the open admits the file.
- If it does: the first look stops at row 0 by `binary_value` in engine/src/stream.rs (format string verbatim: `"row {row} has a null geometry"`). There is no frame, so the "Reopen the file" text shows.
- No tile is planned.
- T2 keeps no such row: its first branch is NULL, and its second branch needs `{geom} IS NOT NULL`.
- The change does not alter this file.
- The lead names no writer that left the covering null on rows that have a geometry.

### The rider's other arm: a row counted as unread and shown, not a stop

**Code it would take (paraphrase):**
- *Engine.* `produce` (engine/src/stream.rs) would count the refused row and continue instead of `push_wkb(...)?`. That runs against KNOWN-LIMITATIONS.md item 31 and §2.4's "no skip".
- *Wire.* A count, or the ids, would ride on `BatchEnvelope` or the terminal. That is a data-plane and SKP contract change (protocol/, docs/04).
- *Kernel.* The mapping in kernel/src/skp.rs.
- *Shell.* candidateArmSession.ts and residencyStatus.ts would need a count deduplicated by id across tiles, since a first-kind row is returned by every tile. They would also need new status wording.

**Size, in words:** large. It touches four modules and one contract, and the wording is the human's.

**Its own piece?** Yes, and it is the human's to place:
- ADR-034's open item O1.
- The human's acceptance item 5, verbatim: "Counting it as unread stays open for a later cut."

**Before or after this one?** My leaning, as a draft: before.

**Sentence:** The change makes such a file worse to use than the fault does: on main the map fills and one feature is missing without a word, while after it every view stops at that row's batch and shows only a retry advice that meets the same row again, with the row's name only in the session log.

## Section B: T5

**T5 does not stand:** the second arm's test either folds under the statistics (and loses the NaN rows, as P0-D's step-on plans show for P0's keep text) or, kept unfoldable by the fallible `-`, stays above the scan whenever another filter is present, so it reads every row group's geometry; and UNION ALL brings some rows twice.

**1. Can the scan take the second arm's test?**

`FilterPushdown::PushdownGet` (src/optimizer/pushdown/pushdown_get.cpp), verbatim: `// Allow pushing down filters that can throw only if there is a single expression` and `if (expr.CanThrow() && (expr.type == ExpressionType::COMPARE_IN || filters.size() > 1)) { continue; }`.

Why `-` cannot throw-free:
- The float branch of `SubtractFunction::GetFunction(left, right)` (src/function/scalar/operator/arithmetic.cpp) builds the function with no statistics callback and calls `function.SetFallible()`.
- `SetFallible` (function.hpp) makes it a throwing function, and `BoundFunctionExpression::CanThrow` returns true for that mode.

So the possible forms of the second arm are:
- **(a) With the §2.3 guards.** Five filters, so the box test is not pushed and stays a FILTER above READ_PARQUET. The geometry guards are pushed, as the keep-alone plans show.
- **(b) Naming the box alone, with no guards and no user predicate.** A single expression, so it is pushed as an ExpressionFilter on `bbox`. `ParquetScanPushdownExpression` returns true, and `FilterCombiner::TryPushdownGenericExpression` needs one column binding. But it then brings the guarded empties: by the lead, every writer's POINT EMPTY has the `<LE>` bits and a first-kind box, and `push_wkb` refuses the NaN, so any file with one POINT EMPTY stops every tile.
- **(c) Any user predicate.** Then `filters.size() > 1` in both forms, so the box test is not pushed. The hero slice filters in SQL, so this is the common case.
- **(d) Without `-`.** Written in P0's pushable form, the box test is folded by the statistics, which show no NaN. The step-on plans above show exactly that fold, and it loses the NaN rows.

**2. Is the geometry column read only for the rows that pass?**

By `ParquetReader::Scan` (extension/parquet/parquet_reader.cpp):
- Pushed filter columns are read for every row of a vector through `child_reader.Filter`.
- Other columns are read through `child_reader.Select` for the selected rows only, or `Skip` when none remain.
- Buffers of columns that carry no non-optional filter are registered with `RegisterPrefetch(trans, !has_filter)` and, under lazy fetch, fetched only on first read.

Applied to T5:
- In form (a), `geometry` carries pushed filters, so it is decoded for every row of every row group not pruned, and the box test above sees them all.
- Only form (b) reads the geometry for passing rows alone, and form (b) loses the guards.

**3. What the statistics can and cannot skip.**
- Arm 1 skips as today: ConstantFilters on the bbox fields, as the today plans show. Where the fold makes all four comparisons true, it erases arm 1's filter. The today plan on N with the step on carries no Filters.
- Arm 2's box test can skip nothing. `PropagateFunction` (src/optimizer/statistics/expression/propagate_function.cpp) returns nullptr when `!func.function.HasStatisticsCallback()`, and float `-` has no callback.
- The geometry guards can at most skip a row group whose geometry is null throughout (IS NOT NULL). This is my reading; I did not trace it.
- The NaN box (ADV-52 item 3): no statistic shows NaN, since footers leave it out. The arm's test must therefore read `bbox` row by row. `m - m = 0` is false for NaN and for ±inf, and `IS DISTINCT FROM TRUE` takes the NULLs.

**4. Can a row come twice, or not at all?**

Arm 1 is today's clause unchanged, with no sound-box guard, so a row both arms keep comes twice under UNION ALL:
- NaN in xmax only, with the other three comparisons passing (NaN sorts high, so `xmax >= ?` is true);
- an inverted finite box that passes the four comparisons;
- ±inf members that pass;
- any first-kind row read by arm 1 when the fold erases arm 1's filter (the N step-on today plan shows that erasure).

Who catches a repeat:
- No per-stream id check exists in engine/src. A search for "duplicate" found only a comment.
- The shell drops repeats: `addBatch` in frontends/shell/src/canvas/tileResidentSet.ts counts `duplicatesDropped`.
- The repeats go against ADR-034 Decision 5, "One wire row per feature, always." (verbatim).
- A partition form avoids them: arm 1 is the clause AND T2's sound-box tests, and arm 2 is the first-kind test AND the guards. It still has the pushdown problem of 1(a).

No row is lost beyond T2's own exclusions. A row arm 1's statistics skip is first-kind, so arm 2 brings it. UNION (distinct) would remove repeats but blocks streaming.

**32-bit members written outward (ADV-52 item 3; P0-1 already holds such a file).**
- Arm 1 is today's clause on the FLOAT leaves, so on such leaves it behaves as today, by construction.
- Rounding outward keeps the true box inside the stored one, so the comparisons stay on the safe side. That is my reading.
- The arm's `m - m = 0` on FLOAT is 0 for finite values and NaN for NaN and ±inf, as on DOUBLE.
- Not established by reading: whether a DOUBLE bind against a FLOAT leaf is cast to FLOAT. If so, that is today's behaviour and unchanged.

**What T5 does to the campaign** (engine/tests/admission_property_campaign.rs):
- The walk `forbidden_in` would not flag T5's text:
  - `-` is in `ADMITTED_OPERATOR_FUNCTIONS`;
  - IS DISTINCT FROM is class COMPARISON;
  - the `retain` in `check_composed` drops every `read_parquet` entry.
- The shape check `check_composed` would fail. A UNION ALL is not a `SELECT_NODE` (it reports `composed statement is {}`), the path is bound twice so the parameter count no longer equals the engine's five, and the WHERE no longer ends in the four bbox comparisons.
- `composed_sql` restates ADR-021 item 4's single-SELECT composition and would have to be rewritten.
- So T5 adds this test file, and ADR-021 item 4, to what the form may change.

**T5 as the SQL the engine would issue.** This is my draft text, not byte-copied. `({predicate}) AND` appears in each arm only when a filter is set, and the projection columns follow `"geometry"`.
```
SELECT "id" AS "id", "geometry" FROM read_parquet(?, hive_partitioning = 0) WHERE ({predicate}) AND {xmin} <= ? AND {xmax} >= ? AND {ymin} <= ? AND {ymax} >= ?
UNION ALL
SELECT "id" AS "id", "geometry" FROM read_parquet(?, hive_partitioning = 0) WHERE ({predicate}) AND {geom} IS NOT NULL AND octet_length({geom}) >= 21 AND {geom} <> '<LE>' AND {geom} <> '<BE>' AND (({xmin} - {xmin} = 0) IS DISTINCT FROM TRUE OR ({xmax} - {xmax} = 0) IS DISTINCT FROM TRUE OR ({ymin} - {ymin} = 0) IS DISTINCT FROM TRUE OR ({ymax} - {ymax} = 0) IS DISTINCT FROM TRUE OR {xmin} > {xmax} OR {ymin} > {ymax})
LIMIT n
```

**What R0 must measure to show T5's cost** (no figure here). On the docs/08 datasets, for today's clause, T2 and T5, on the near-quarter and the 1/64 area queries, each with and without a user predicate:
- p50 and p95 time to first batch and to stream end;
- the bytes or row groups read from the file;
- EXPLAIN of each statement, showing what reached READ_PARQUET;
- repeated ids per stream, for T5.

**Which P0-D output would have taken away what T5 rests on.** T5 rests on today's clause staying pushed into the scan, where the statistics can skip with it. The P0-D today plans show it as four scan filters: `P0D|E|step-on|a|today`, `P0D|E|step-off|a|today`, `P0D|E-P|step-on|a|today` and `P0D|E-P|step-off|a|today`. Had they shown a FILTER above READ_PARQUET, arm 1 would keep no skip and T5 would have nothing to gain.

Separately, my verdict against T5 rests on the step-on keep-alone plans showing the fold. Had they shown the comparisons unfolded with the step on, form (d) would keep the NaN rows, and that ground of the verdict would fall.

## Section C: outside the node (proposed only)

OUTSIDE THE NODE: the candidate arm's status shows no refusal name (frontends/shell/src/residency/candidateArmSession.ts, residencyStatus.ts), so ADR-034's rider "refused by name" is met only in the session log; whether the screen must carry the name is the human's wording at P6. This is a question for the custodian.

OUTSIDE THE NODE: after the change the "pan or zoom to retry" advice meets the same row again on every view; whether that wording changes when a refusal repeats is the shell's and the human's to decide.

OUTSIDE THE NODE: the rider's other arm (count as unread) is ADR-034 O1, which the human's acceptance item 5 holds "open for a later cut". It changes the data-plane and SKP contract, so it goes to the custodian as a question: whether it is placed before this node, or this node waits.

OUTSIDE THE NODE: if T5 were taken, it would break ADR-034 Decision 5 (repeats under UNION ALL) and ADR-021 item 4's composition rule (one SELECT whose WHERE ends in the four comparisons). Both are contract changes for the custodian, not drafts.

OUTSIDE THE NODE: R0's measurements are the tester's under docs/08, in the results file the piece names.

## Files read and searches

All in D:/wt/read-covterm2-1216 unless the path says otherwise.

**Owner's indexes**
- engine/README.md, "Owner's index" (whole).
- kernel/README.md, "Owner's index" (whole).

**Directives** (state/directives/)
- ADV-2026-12-16-51, -52 and -53 (whole).
- ADV-2026-12-16-37 and -46 (read).
- The human's Lab 13b message (whole; leads only).

**Consults** (state/consults/)
- 2026-12-16-covering-value-fault-p0-d-plan-lines-from-the-testers-log.txt (whole, read twice).
- The P0-D tester's report.
- The P0-D appended test code (.rs.txt).
- 2026-12-16-covering-value-fault-term-proposal-lead-data-draft.md (whole).

**Governance and docs**
- governance/forms/engine/COVERING-VALUE-FAULT-…-FULL-PREREGISTRATION.md: §2 whole, §3 and the Amendments.
- docs/adr/ADR-034: the ruling, Decision 4, O1 and the Acceptance.
- KNOWN-LIMITATIONS.md item 31.

**Engine and kernel code**
- engine/src/wkb.rs `PointBuilder::push_wkb`.
- engine/src/stream.rs: `binary_value`, `produce` (including the parameter and `stream_arrow` part), `Dataset::build_sql`.
- engine/src/error.rs: the Display of `Wkb`.
- engine/src/geoarrow.rs `encoding_for_declared_types`.
- kernel/src/skp.rs `terminal_detail_of` and `error_of`.
- engine/tests/admission_property_campaign.rs: `q`, `composed_sql`, `ADMITTED_OPERATOR_FUNCTIONS`, `forbidden_in`, `is_bbox_cmp`, `check_composed`.

**Shell code**
- frontends/shell/src/streaming/formatTerminalRefusal.ts.
- frontends/shell/src/residency/residencyStatus.ts `residencyStatusText` and its constants.
- frontends/shell/src/residency/candidateArmSession.ts: the untiled and tile `onTerminal`, `emitResidencyStatus`, `isFillComplete`, `handleViewportChange`.
- frontends/shell/src/canvas/tileResidentSet.ts `addBatch`.
- frontends/shell/src/App.tsx: `shouldConstructCandidateSession` and `onFailureTerminal`.

**DuckDB source** (under D:/wt-targets/covp0/debug/build/libduckdb-sys-e687d2665fbd4cae/out/duckdb)
- src/execution/operator/scan/physical_table_scan.cpp `GetFilterInfo`.
- src/planner/filter/*.cpp, the `ToString` functions: conjunction, constant, expression, null, optional, struct.
- src/optimizer/pushdown/pushdown_get.cpp `PushdownGet` (whole).
- src/function/scalar/operator/arithmetic.cpp:
  - `AddFunction::GetFunction` (both overloads);
  - `SubtractFunction::GetFunction(left, right)`;
  - `OperatorAddFun::GetFunctions`;
  - `OperatorFloatDivideFun::GetFunctions`;
  - `GetBinaryFunctionIgnoreZero`;
  - `BindDecimalModulo`;
  - `OperatorModuloFun::GetFunctions`.
- src/include/duckdb/function/function.hpp `SetFallible`.
- src/planner/expression.cpp `Expression::CanThrow`.
- src/planner/expression/bound_function_expression.cpp `CanThrow`.
- src/parser/transform/expression/transform_operator.cpp: `TransformUnaryOperator` and the head of `TransformBinaryOperator`.
- src/optimizer/rule/comparison_simplification.cpp (whole).
- extension/parquet/parquet_reader.cpp: the `Scan` part covering the prefetch, lazy fetch, `Filter`, `Select` and `Skip` paths.

**Searches, this stretch** (patterns as written)

In D:/wt-targets/covp0/debug/build/libduckdb-sys-e687d2665fbd4cae/out/duckdb:

| Pattern | Searched in (under that root) |
|---|---|
| `ScalarFunction MultiplyFunction::GetFunction\|ScalarFunction AddFunction::GetFunction\|static unique_ptr<FunctionData> BindBinaryFloatingPoint\|GetBinaryFunctionIgnoreZero\|ScalarFunctionSet OperatorFloatDivideFun\|OperatorFloatDivideFun::GetFunctions` | src/function/scalar/operator/arithmetic.cpp |
| `ScalarFunctionSet OperatorAddFun::GetFunctions` | src/function/scalar/operator/arithmetic.cpp |
| `ScalarFunction SubtractFunction::GetFunction\(const LogicalType &left_type` | src/function/scalar/operator/arithmetic.cpp |
| `unary\|TransformUnaryOperator\|lexpr\|"\+"\|"-"` | src/parser/transform/expression/transform_operator.cpp |
| `NopFunction\|children.size\(\) == 1 && .*"\+"\|func.function.name == "\+"` | src (whole folder) |
| `HasStatisticsCallback\|return nullptr` | src/optimizer/statistics/expression/propagate_function.cpp |
| `ParquetScanPushdownExpression` | extension/parquet/parquet_multi_file_info.cpp |
| `FilterPushdownResult FilterCombiner::TryPushdownGenericExpression` | src/optimizer/filter_combiner.cpp |

In D:/wt/read-covterm2-1216:

| Pattern | File |
|---|---|
| `fn forbidden_in\|fn check_composed\|fn composed_sql\|ADMITTED_OPERATOR_FUNCTIONS\|fn is_bbox_cmp\|SET_OPERATION\|UNION\|SUBQUERY\|from_table\|"node"` | engine/tests/admission_property_campaign.rs |
| `raw_bind_parameter\|params!\[\|bind_param\|duckdb::params\|params_from_iter` (no matches) | engine/src/stream.rs |
| `\.query\(\|\.query_arrow\(\|\.stream_arrow\(\|bind\(\|path_param\|view\.xmax\|view\.xmin` | engine/src/stream.rs |

**Searches, earlier stretch** (as kept in my notes)
- `unread|rows_skipped|…`, case-insensitive, limited to 60 results, over engine/src, kernel/src, protocol and frontends/shell/src. My notes do not keep the full pattern.
- `unread_rows|rows_unread|rowsUnread|unreadRows|rows_not_read|rowsNotRead|unread_count|unreadCount|rows_skipped|rowsSkipped|skipped_count` over engine, kernel, protocol, frontends/shell/src and renderer: 0 matches. These two searches do not prove that no unread count exists.
- `duplicate` over engine/src: only a comment.
- `void ParquetReader::Scan|…|->Select\(|…|lazy|adaptive_filter` over extension/parquet/parquet_reader.cpp. Its middle alternatives are not kept in my notes.
- A grep over src/planner/filter whose output was too large was saved to a tool-results file. I did not open that file and ran narrower greps instead. Their exact patterns, and those of the other earlier searches, are not all kept in my notes.

I wrote no file, so there is no sha256 of mine; the custodian takes it when filing.

REPORT PATH: state/consults/2026-12-16-covering-value-fault-term-proposal-lead-data-draft.md
No call was refused.
