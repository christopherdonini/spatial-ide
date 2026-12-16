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
