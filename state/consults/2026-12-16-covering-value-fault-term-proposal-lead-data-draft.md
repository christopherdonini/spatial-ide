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

## Section D, under ADV-2026-12-17-04 item 4 (lead-data, received 2026-12-17, appended by the custodian as it arrived)

COVERING TERM, SECTION D: the design stands; a tile reads what main's tile reads (the four comparisons stay pushed into the scan with their row-group skipping, and the geometry is decoded only for the rows that pass them), plus four subtractions on each row that passes, where T2's tile reads the box and geometry columns of every row group.

## Section D: the rows found once for the file

Everything below is my paraphrase unless it is marked verbatim. "D" means the design of ADV-2026-12-17-04 item 4. "Main" and "T2" are Section A's two columns.

### 1. A tile's statement: row-group skipping, and the fold

**The tile's SQL as the engine would issue it.** This is my draft text, not byte-copied. It uses `build_sql`'s quoting. With a filter, `(<predicate verbatim>) AND ` comes right after `WHERE`. Projected attributes follow `"geometry"`. A mapped identity renders as `"<source column>" AS "id"`. The four `?` keep today's order and count, so the bound parameters do not change.

As the ruling words it (T2's first branch on its own):
```
SELECT "id" AS "id", "geometry" FROM read_parquet(?, hive_partitioning = 0) WHERE "bbox"."xmin" <= ? AND "bbox"."xmax" >= ? AND "bbox"."ymin" <= ? AND "bbox"."ymax" >= ? AND "bbox"."xmin" - "bbox"."xmin" = 0 AND "bbox"."xmax" - "bbox"."xmax" = 0 AND "bbox"."ymin" - "bbox"."ymin" = 0 AND "bbox"."ymax" - "bbox"."ymax" = 0
```
With the two conjuncts that finding (c) below proposes, appended:
```
 AND "bbox"."xmin" <= "bbox"."xmax" AND "bbox"."ymin" <= "bbox"."ymax"
```

**(a) Row-group skipping is kept.**
- **The four comparisons are still pushed into the scan.**
  - Each one compares a struct member with a constant. `FilterCombiner::AddBoundComparisonFilter` gives each its own equivalence set.
  - `GenerateTableScanFilters` then calls `TryPushdownConstantFilter`. `TryGetBoundColumnIndex` follows `struct_extract` down to `bbox`, and `PushDownFilterIntoExpr` wraps the `ConstantFilter` in `StructFilter`s. All of this is in src/optimizer/filter_combiner.cpp, and it is today's path.
  - P0-D's four "today" plans show today's clause as filters on the scan (P0-D tester report, section 1; my draft, Section B's last part).
- **The guards are not pushed.** The non-constant side of `m - m = 0` is the function `-`.
  - `TryGetBoundColumnIndex` returns false for any function other than `struct_extract`, so the guard is not pushed as a constant filter.
  - In `FilterPushdown::PushdownGet` (src/optimizer/pushdown/pushdown_get.cpp), verbatim: `if (expr.CanThrow() && (expr.type == ExpressionType::COMPARE_IN || filters.size() > 1)) {`.
  - `Expression::CanThrow` (src/planner/expression.cpp) asks every child. The float branch of `SubtractFunction::GetFunction(left_type, right_type)` (src/function/scalar/operator/arithmetic.cpp) calls `function.SetFallible()`.
  - So whenever there is more than one filter, each guard stays in a FILTER above READ_PARQUET.
- **The guards cannot stop a row group from being skipped.** `ParquetReader::PrepareRowGroupBuffer` (extension/parquet/parquet_reader.cpp) skips a row group when the column filter's `CheckStatistics` is always false. The guards are not part of that filter.
- **The two order conjuncts, if pushed, do not stop it either.** Each names one binding and cannot throw, and `ParquetScanPushdownExpression` returns true. So `TryPushdownGenericExpression` may push them as an `ExpressionFilter` on `bbox`.
  - They would then join the comparisons in the column's `ConjunctionAndFilter`. Its `CheckStatistics` returns always-false as soon as any child does.
  - `ExpressionFilter::CheckStatistics` never prunes. Its comment, verbatim: "we cannot prune based on arbitrary expressions currently". So the comparisons can still skip a row group.
  - I traced this only as far as `TryPushdownGenericExpression`. An EXPLAIN shows where they actually sit.
- **The geometry column stays out of the scan's filters.** `ParquetReader::Scan` reads it with `Select` for the rows the scan's filters pass and with `Skip` for the rest, as today.
- **Cost against main:** the guards (and the order conjuncts, if they stay above) are evaluated on each row the scan passes, and the four box members are carried up to that FILTER.
- **Against T2:** T2's term is one OR that spans two bindings. `TryPushdownGenericExpression` refuses more than one binding, and `TryPushdownOrClause` refuses it too (draft Part 1). So T2 has no scan filter and no skipping, and every tile decodes the box and geometry of every row in every row group.

**(b) Can the fold still lose or bring a row?**
- **Losing a row.**
  - `StatisticsPropagator::PropagateTableFilter` (src/optimizer/statistics/operator/propagate_get.cpp) does two things. It erases a pushed filter proven always true. It replaces the scan with an empty result when the filter is proven always false, or false-or-null.
  - `PropagateComparison` decides this from the minimum, the maximum and the null flag.
  - A sound row's members are finite, and the footer's minimum and maximum bound them. So neither a fold nor a skip at scan time removes a sound row that meets the area. This rests on the footers being true bounds, as main's clause does.
- **Bringing a row with a NaN, infinite or null member.**
  - Such a row can reach the FILTER when a fold has erased the comparisons. P0-D's step-on "today" plan on N has no Filters on the scan (P0-D tester report, section 1).
  - The guard then excludes it: NaN minus NaN is not 0, an infinity minus itself is NaN, and a null member gives NULL.
  - On float leaves the guard is never folded. `PropagateExpression(BoundFunctionExpression&)` returns nullptr when `!func.function.HasStatisticsCallback()`, and the float `-` registers no callback. `PropagateExpression(BoundComparisonExpression&)` returns nullptr when either side has no statistics.
  - On integer and decimal leaves, `-` has a statistics callback, so the fold may happen. It is exact, because those leaves hold no NaN or infinity.
- **(c) Finding: a finite box with min above max.**
  - T2's first branch tests whether the members are finite, not whether they are in order.
  - So a finite box with xmin > xmax, or ymin > ymax, passes all four guards. A tile brings it, row by row, wherever the four comparisons hold, as main does.
  - That means the tile as the ruling words it can bring a row whose box is not sound (§1's fourth bullet). The same row is also in the file statement's set, which keeps it through `{xmin} > {xmax}`.
  - With the two order conjuncts added, the tile reads exactly the sound rows that meet the area. The two statements then split the rows that pass the geometry guards between them, with no row in both. The two conjuncts fold exactly for finite rows, and the guards take care of NaN and null.
- **§2.3's rule.** The tile is main's four comparisons with more conjuncts joined by AND, so its result is a subset of main's at every area. §2.3's rule therefore holds for every query with an area.
- **The campaign's walk.**
  - The tile carries no non-operator function and no blob constant, and `-` is in `ADMITTED_OPERATOR_FUNCTIONS`. So the composed statement no longer needs O-2's `octet_length` exemption.
  - `check_composed`'s shape check changes, as O-2 already changes it under T2.

### 2. The one statement: what it reads, what it costs, and what could carry it

**Its SQL as the engine would issue it.** This is my draft text. `<LE>` and `<BE>` are rendered as §2.2 renders them. The path is the only bound parameter.

Version G, with the guards in the statement (T2's second branch on its own):
```
SELECT "id" AS "id", "geometry" FROM read_parquet(?, hive_partitioning = 0) WHERE "geometry" IS NOT NULL AND octet_length("geometry") >= 21 AND "geometry" <> '<LE>' AND "geometry" <> '<BE>' AND (("bbox"."xmin" - "bbox"."xmin" = 0) IS DISTINCT FROM TRUE OR ("bbox"."xmax" - "bbox"."xmax" = 0) IS DISTINCT FROM TRUE OR ("bbox"."ymin" - "bbox"."ymin" = 0) IS DISTINCT FROM TRUE OR ("bbox"."ymax" - "bbox"."ymax" = 0) IS DISTINCT FROM TRUE OR "bbox"."xmin" > "bbox"."xmax" OR "bbox"."ymin" > "bbox"."ymax")
```
Version B, with the box test alone. The engine would apply the three geometry guards to each returned row before the decoder:
```
SELECT "id" AS "id", "geometry" FROM read_parquet(?, hive_partitioning = 0) WHERE (("bbox"."xmin" - "bbox"."xmin" = 0) IS DISTINCT FROM TRUE OR ("bbox"."xmax" - "bbox"."xmax" = 0) IS DISTINCT FROM TRUE OR ("bbox"."ymin" - "bbox"."ymin" = 0) IS DISTINCT FROM TRUE OR ("bbox"."ymax" - "bbox"."ymax" = 0) IS DISTINCT FROM TRUE OR "bbox"."xmin" > "bbox"."xmax" OR "bbox"."ymin" > "bbox"."ymax")
```

**What each version reads, by source.**
- **Neither version can skip a row group.**
  - There is no area.
  - Footers carry no NaN (`CreateNumericStats` with `can_have_nan` false; draft Part 1), so no footer fact shows that a file is free of NaN members.
  - An `ExpressionFilter` prunes nothing.
- **It must use the `-` guards.** Written without `-`, the keep test is folded and loses the NaN rows. P0-D's step-on keep-alone plan on N was an empty result with no scan (P0-D tester report, section 1).
- **Neither version is folded to false.** Its `IS DISTINCT FROM TRUE` disjuncts have no statistics, so the OR is never folded to false. `xmin > xmax` folds only exactly, for finite rows.
- **Version G reads the whole geometry column.**
  - Its four geometry conjuncts each name one binding and cannot throw, so they are pushed onto `geometry`. My draft's Section 0 shows this in P0-D's keep-alone plans for the same four conjuncts.
  - The OR with `-` can throw and there is more than one filter, so it stays in a FILTER above the scan (draft Section B, form (a)).
  - `geometry` is therefore a scan-filter column, and `child_reader.Filter` reads and tests it for every row of every row group. `bbox` and `id` are read with `Select` for the rows that pass, which on an ordinary file is nearly every row.
  - By reading, its cost is the whole geometry column (the bulk of a GeoParquet file) read and decompressed once, plus the box test on nearly every row.
- **Version B reads the geometry only for the rows it keeps, with one caveat.**
  - It has a single filter, so `filters.size() > 1` is false and `PushdownGet` pushes it even though it can throw. It becomes an `ExpressionFilter` on `bbox`.
  - `bbox` is read for every row. `geometry` and `id` are read with `Select` only for the rows that pass.
  - The caveat is how skips work. `ColumnReader::Skip` only adds to `pending_skips`. `ApplyPendingSkips` applies them at that column's next read in the same chunk, and it reads each skipped page through `ReadPageHeaders` and `PrepareRead`, unless a dictionary filter has already ruled the page out.
  - `ShouldAndCanPrefetch` is false for an on-disk file unless `prefetch_all_parquet_files` is set.
  - So on a file with no first-kind row, the geometry chunks may never be read. With one such row late in a row group, that chunk's earlier pages are read in order to skip past them.
  - Reading cannot settle the bytes either way.
  - Version B moves the geometry guards out of SQL and in front of `push_wkb`. That changes which rows a stream skips, which form §8 item 7 and §2.4's "No skip" block in this node. Version G leaves `produce` unchanged.
- **In both versions**, rows come in scan order with no ordering. The statement holds one stream-class lease while it runs and is cancellable through its `CancelToken`. Reading cannot say how it competes with the tile streams for the pool or for IO.

**What the open already runs** (engine/src/dataset.rs, `Dataset::open_inner` and its helpers):
- **The footer reads.** `first_row_group_rows` and `covering_statistics` read only the footer (`parquet_metadata`). They show no NaN and no box with min above max. Null counts could show that null members exist, and nothing more.
- **The sanity sample.** `covering_sample` reads the covering columns only, under a `LIMIT` (the first row group's rows, capped at `SANITY_SAMPLE_MAX_ROWS`). It never reads the WKB.
- **The identity scan.** `admit_identity`'s scan is the only pass over the whole file, and it reads only the identity column.
  - It runs only for a native or mapped identity being verified. The session-ordinal arm and the declared-not-verified arm return before it.
  - `describe`'s `row_count` takes its basis from it (kernel/src/skp.rs, the basis "identity-uniqueness-scan-full-file").
- **So nothing the open runs can carry the statement as it is.**
  - The identity scan could carry a count of version G's set as a filtered aggregate. That would read the box and the geometry for every row at open: an aggregate's FILTER is not a WHERE, and by my reading, not traced, it is not pushed into the scan.
  - It would give a count only, with no ids and no decoder verdict, because the decoder is `push_wkb` and not SQL. So it could neither refuse by name nor tell readable rows from unreadable ones.
  - It would not exist on two of the three identity arms.
  - A read of row values at open is form §8 item 11, and it runs against §2.1 and §5's "the open, with no new read".
  - ADR-034 Decision 4's (b) bullet, verbatim: "Under (b), a count shown on `describe` has to be a fact open already established, because `describe` runs no new query (`SKP-V0.md` §1, `describe`). A whole-column count at open is an operation under `docs/01` principle 7, with no `docs/08` figure. Under (b), no row count or extent may imply that every row is drawn."
- **The closest existing read: the shell's first look.** `issueUntiledQuery` in candidateArmSession.ts runs once per look, with no area and `UNTILED_FIRST_LOOK_ROW_LIMIT` rows.
  - On a file within that limit, main's first look already reads every row and stops at the first unreadable one, whatever its box.
  - It cannot carry the statement on a larger file. Its statement has a LIMIT, and a second branch would need a UNION ALL (Section B; ADR-021 item 4).

**What R0 would have to measure** (no figure here):
- **For the tile:** read volume of today's clause and of the tile text, with and without the order conjuncts, on the scale pass's near-quarter and 1/64 queries.
  - Use the method the P0 report's section 3 records.
  - Take an EXPLAIN of each, showing the four comparisons on READ_PARQUET and where the guards and order conjuncts sit.
  - By reading, the same row groups are read. R0's 5-point bound applies.
- **For the file statement:** versions G and B, each run once on the S file and on the largest docs/08 dataset the tester names.
  - Record read volume and drain time, the drain time labelled as not R6's measure.
  - Take an EXPLAIN showing which column carries the pushed filter.
  - Add one more run of version B on a file with one first-kind row in each row group, to show what skipping costs.
  - If the statement runs at open, measure the open's time with and without it.
  - The S file's boxes are sound, so this measures the scan, not a file whose every box is of the first kind; §2.3's gap stays.
- **For the advisor:** R0's bound covers the tile's read volume. No bound in the form covers this new once-per-generation read.

### 3. What the user meets, kinds 1 to 6, beside Section A's two columns

**Shared mechanics under D, by code:**
- **The first look is the same on main, T2 and D**, because it has no area (form §2.5).
  - It stops at the first unreadable row within its reach, in scan order. When that row is in the first batch, the refusal arrives with no batch (P0 tester report, section 2 row 1; the form's Record line 1).
  - With no frame, the status is `FIRST_LOOK_FAILED_NO_FRAME_TEXT`; with a frame, it is the partial-failure sentence.
  - No fit-view plan follows a refused look.
- **Each tile completes.** Once the order conjuncts are in, a tile never reads a first-kind row, so no row of kinds 1 to 6 with such a box stops a tile.
  - The tile's `onTerminal` (candidateArmSession.ts) marks it complete or resident-empty and records nothing in `failedCoveringTerminals`.
  - Main's GDAL NaN-box case, where tiles stop at wide views because the fold erases the clause, goes away: the guard excludes that row whatever the fold does.
- **How much fills:** every row except those the file statement finds. An unreadable row with a sound box still stops each tile that reaches it, as on main and under T2.
- **The status line, with no new shell code:** once the fill settles, it shows the complete sentence. Its template, verbatim: `Showing all features in view. ${status.residentFeatureCount} features loaded, including any outside the view.` This is as on main, and the found rows are not drawn. The file statement's finding reaches the screen only through new shell code and new strings (OUTSIDE lines below).
- **What §2.3's cost becomes.** The repeats in every tile go away for the tiles, and with them the growth in `duplicatesDropped`, the widened C-3 cases, and §5's matching declared changes. The file statement's rows come once.

**The two forms item 4 allows:**
- **Refused by name once** (with `produce` unchanged):
  - The file statement ends at the first row the decoder refuses, with `TERM_PRODUCER_FAILED` and a detail of `wkb: <message>` (`terminal_detail_of`).
  - Its unflushed batch is lost, and nothing after that row is looked at. Later unreadable rows are not named, and readable first-kind rows after it are not drawn.
  - The user gets one name and no count.
- **Counted:**
  - The file statement reads every row, counts the decoder's refusals instead of stopping (the other arm's change to `produce`), and streams the readable first-kind rows.
  - The user gets one count per generation. Because the statement runs once, no deduplication by id across tiles is needed (Section A's need for it goes away).

| Row (box of the first kind unless stated) | Main (Section A) | After T2 (Section A) | D |
|---|---|---|---|
| Kind 1, a Point with one NaN coordinate, every writer's box in Section A | First look stops if the row is within reach. Tiles are silent, except GDAL's NaN box, which stops tiles at wide views. Everything but the point fills. The complete sentence can show. | First look the same. Every tile that reaches the row stops. Every view fills in part, with the partial-failure sentence, verbatim: "Filling has finished for this view, but part of this view failed to load; pan or zoom to retry."; the retry meets the same row. | First look the same. Every tile completes, GDAL's case included. Everything but the point fills. The complete sentence shows, unless new code shows once the file statement's refusal, verbatim: "a Point with a NaN coordinate was met (WKB writes an empty Point with NaN coordinates)", or shows the count. |
| Kinds 2 to 4 | As kind 1, silent in tiles | As kind 1 | As kind 1, with the decoder's own texts |
| Kinds 2 to 4 with a sound box | Tiles that reach the row stop by name | The same | The same |
| Kind 5, POINT EMPTY with the `<LE>` bits | Only the first look meets it | The same (the guard) | The same (the guard; the file statement does not take it) |
| Kind 5, a Z, M or ZM empty Point | Silent in tiles | Every tile stops | The file statement takes it and the decoder refuses it (form §2.4; I did not read its text). Refused once or counted. |
| Kind 6, an empty geometry of 21 bytes or more made only of empty parts | Silent in tiles | Every tile stops | The file statement takes it and it is refused once or counted (P0's texts, verbatim: "[P6 placeholder] MultiPolygon part 0 has zero rings"; "ring 0 has 0 positions; a closed ring needs at least 4"). The 9-byte Polygon is excluded everywhere. |
| A file whose covering is null throughout, with null geometries (the lead) | First look stops at row 0, `"row {row} has a null geometry"` (verbatim format, `binary_value`); no tile is planned | The same | The same; the file statement finds nothing (`"geometry" IS NOT NULL`) |
| A file whose every box is of the first kind, with readable geometries (§2.3) | Each tile completes empty; only the first look's rows show; the complete sentence shows | Every tile returns the whole file (§2.3's cost and C-3 cases) | Each tile completes empty, as on main. The file statement returns the whole file once, drawn only if the shell keeps its rows. In the "refused once" form nothing is refused, so without new code no word is shown. Not measured. |

### 4. A row with a readable geometry and a box of the first kind

**Who can write one:**
- **This repository's own writers.**
  - `RowsWithBounds` writes NaN members (D-7). File N's row 1 has a NaN xmin and a 93-byte Polygon (P0 tester report, section 1(b)).
  - B's row 2 has swapped x.
  - A's rows 1 and 2 have a NULL struct and a NULL member.
  - The form's N3 has an infinite member.
- **The lead's writers, as my Section A records them** (leads only):
  - They give first-kind boxes to a Point with a NaN coordinate, which `PointBuilder::push_wkb` refuses, and to empty geometries, which are refused or excluded by the guards.
  - No writer is named that left the covering null on a row that has a geometry, and the antimeridian box was finite and in order.
- **A Polygon, MultiPolygon, LineString or MultiLineString with a NaN vertex decodes.** In engine/src/wkb.rs only `PointBuilder::push_wkb` tests for NaN. What box an ordinary writer gives such a row is not established by any record I read. A P0-3 file of such rows would show what this build does with one; it cannot show what writers write.

**Where it is drawn:**
- **Main:**
  - by the first look, if the row is within reach;
  - by a tile where the four comparisons hold row by row (a finite box with min above max, or NaN only in a maximum);
  - by a tile where the fold erases the clause (N's row 1 at q2 and q4: today returned [0, 1]);
  - never by a tile for a null member.
- **T2:** by every tile, at every area.
- **D:** never by a tile. Only by the first look, and by the file statement if its batches reach the map and the shell keeps them across views.

**What the design does with it:**
- The ruling's third bullet names refusal or a count, but the decoder does not refuse this row, so neither applies.
- In both forms, version G streams the row as an ordinary row: in "refused once" only until the first unreadable row, and in "counted" until the end.
- If the file statement's rows are not drawn, the row is left out at every view beyond the first look's reach, with no word to the user. That is wider than main's fault for this row, and it gives up form §1's first "may claim" and §2.1's B.
- So the tile half must not ship without the file statement and its carrier.

### 5. What today's wire can carry

- **The tile statement:** all of it. No field changes, as the form's §1 has it.
- **The file statement: no request shape on today's wire selects it.**
  - `viewport_query` carries the dataset, bbox, bbox_crs and limit, plus the filter (§7) and the columns (§9) of SKP-V0.
  - A filter may not name the geometry column (ADR-021 item 5), and the guards are engine text, never caller text (form §9's docs/09 posture).
  - Batches flow only on a redeemed ticket (SKP-V0 §1, `viewport_query`).
  - The session-end event (skp/0.5) is only for a session's end.
- **A refusal by name:** today's wire carries one as a stream's terminal, `TERM_PRODUCER_FAILED` with a `"<code>: <display>"` detail (`kernel/src/skp.rs::terminal_detail_of`). That works once the file statement is a stream that a client can ask for. A new request shape (an SKP literal) is therefore the least wire change the "refused once" form needs.
- **A count: nothing on today's wire carries it.**
  - A completed stream carries an empty detail. protocol/data-plane/src/adapter_ws.rs, verbatim: `Terminal::Completed => (wire::TERM_COMPLETED, String::new()),`.
  - `BatchMeta` (protocol/data-plane/src/transport.rs) carries `rows` only.
  - `describe` has no such member and runs no query (SKP-V0 §1, `describe`). A `describe` member would need the read at open of answer 2.
  - The "counted" form needs the wire change that belongs to the rider's other arm.

### 6. The human's rider, ADR-034 Decision 5, and ADR-021 item 4

**The human's rider.** ADR-034, "The ruling", the human's typed answer, verbatim: "any row of a type the engine does not read is refused by name or counted as unread and shown, never silently dropped". The human's acceptance item 5, verbatim: "Counting it as unread stays open for a later cut."
- **With a sound box:** tiles stop by name, as today. That is treatment (a), and it is met.
- **With a box of the first kind, refused once:** the file statement reads the row.
  - The first such row in scan order is refused by name. The rider is met for it only if the name is shown. Today the candidate arm shows no refusal name on screen, only in the session log (Section C).
  - No statement reads the later rows except the first look. For them, "never silently dropped" holds only if the words shown say that the check stopped at that row. That is a wording question for the human (strings at P6).
- **With a box of the first kind, counted:** the rider is met for every row if the count is shown. That is treatment (b), and taking it is the human's choice under acceptance item 5.
- **Without the file statement's result on screen,** D's tiles drop these rows silently, as main does. The rider is not met.

**ADR-034 Decision 4's (b) bullet** (quoted in answer 2): under (b), the complete sentence beside a nonzero count would imply that every row is drawn, so it needs new words.

**ADR-034 Decision 5** ("One wire row per feature, always.", verbatim) is met.
- With the order conjuncts the two statements have no row in common, and each statement sends one row per feature. Repeats of sound rows across tiles are as today.
- Without the order conjuncts, a readable box with min above max can come from a tile and from the file statement. `TileResidentSet.addBatch` drops the second copy. That is not parts becoming rows, but a count would then count a row that is drawn.

**ADR-021 item 4** is met.
- The tile's WHERE is the predicate with its one paren pair, then the plan's conditions, all joined by AND after it. Item 4's words, verbatim: "exactly two transformations (one added paren pair, predicate leftmost)". This holds on the reading the form already gives T2's term, with `<bbox>` read as the plan's condition on the area.
- Run once per generation, the file statement composes no predicate. If it took the user's filter instead (once per filter, a choice for the advisor), its WHERE would be `(<predicate verbatim>) AND <guards and box test>`, the same shape.
- Neither statement needs a second SELECT or a UNION, unlike T5.
- I read item 4 and the Note of 2026-11-06. No Amendment or Note heading in ADR-021 names item 4.

### 7. What of P0's tests and files stays as it is

- **P0-1.** Its records stay as the bind facts for main and for P0's term. The next run must bind D's tile text and both file statement versions on the five leaf types and the three geometry column types, as my draft's Part 3 point 1 already asked for T2's guards.
- **P0-2.** It stays whole: main's first look and area queries over E, E-P, E-MP, E-R3 and E-MPt. By reading, D's tile gives the same area results (it is a subset of main), and the first look is unchanged.
- **P0-3.**
  - Its "today" lines stay as main's facts.
  - Its "term" and keep-alone lines stay as the record of §2.2's text and of the fold. They say nothing of D.
  - Its next run takes D's tile, with and without the order conjuncts, and versions G and B, over E, E-P, A, B and N and ADV-2026-12-16-51 item 5's four groups.
- **P0-D.** It stays whole: the plans, footers and step-on and step-off results for N, E and E-P. It is the account ADV-2026-12-17-04 item 1 takes, and its keep-alone result on N with the step on is why the file statement must use `-`.
- **The untracked test, its appended functions and the sixteen files** stay as they are, at the P0 report's section 0 and section 4 hashes, read-only.
- **ADV-2026-12-16-51 item 5's proposed files** stay:
  - the file with NaN only in xmax shows D's tile leaving out a row that main's row-by-row comparisons read;
  - the file with no null shows the fold erasing the tile's comparisons while the guards still hold;
  - the Point file shows the file statement's refusal;
  - the Polygon file's NULL struct with a decodable polygon is answer 4's row.
- **R0's method** (P0 tester report, section 3) stays. Its texts become today's clause and D's tile, plus the file statement once.
- **Beyond P0, in §4** (paraphrase, not drafted):
  - CV-1 to CV-4, CV-9a and CV-12 assert that first-kind rows are in, or stop, every query with an area. Under D they would assert instead that the tile never brings those rows and that the file statement finds them.
  - CV-5 to CV-8, CV-9b, CV-10 and CV-11 stand as written.
  - M3 to M5 and M9 to M11 change what they act on.

WHAT THE DESIGN LEAVES FOR THE RIDER'S OTHER ARM: under D no tile ever meets a first-kind row, so the count is needed only on the one statement per generation and never across tiles, with no deduplication by id. The other arm then becomes four parts: (1) a carrier on the wire for that statement; (2) `produce` counting and going on, for that statement only; (3) the count's field; (4) the shell's words. Because the tile half without the file statement leaves readable first-kind rows out at every view (answer 4), the covering fix under D cannot merge before a carrier exists. Either the other arm, or at least its carrier, lands first, or the two land as one piece. In the "refused once" form, the least that is needed outside the engine is the request shape and a place on screen for the name.

OUTSIDE THE NODE: the file statement needs a carrier on the wire: either a new `viewport_query` member or command that selects the rows the covering cannot place, or a `describe` member if it runs at open. That is a contract change (an SKP literal, protocol/skp, kernel/src/skp.rs) and goes to the custodian as a question. Form §8 item 1 blocks it in this node.
OUTSIDE THE NODE: the shell (frontends/shell/src/residency/candidateArmSession.ts, residencyStatus.ts) would issue or receive the file statement once per generation, keep its readable rows resident across views, and show the refusal's name or the count. The new strings are the human's at P6. Without them the complete sentence shows while rows are not drawn.
OUTSIDE THE NODE: if the statement runs at open, it touches form §2.1, §5 ("the open, with no new read") and §8 item 11, and ADR-034 Decision 4's (b) bullet, and it needs a docs/08 measurement of the open.
OUTSIDE THE NODE: the counted form changes `produce` to count and go on, against KNOWN-LIMITATIONS item 31 and form §2.4 and §8 item 7. It also takes treatment (b), which acceptance item 5 left open; that choice is the human's.
OUTSIDE THE NODE: version B moves the geometry guards into the engine in front of `push_wkb`, which changes which rows a stream skips (§8 item 7). It needs an amendment the advisor rules; otherwise version G is used.

## Files read (all in D:/wt/read-covtermd-1217 unless the path says otherwise)

- engine/README.md and kernel/README.md: the "Owner's index" sections, whole.
- state/directives: ADV-2026-12-17-04, whole; ADV-2026-12-16-51, whole; ADV-2026-12-16-53, whole; ADV-2026-12-16-52, whole.
- state/consults/2026-12-16-covering-value-fault-term-proposal-lead-data-draft.md: whole (Parts 1 to 5, Sections 0, A, B and C).
- state/consults/2026-12-16-covering-value-fault-p0-and-r0-tester-report.md: the first line through section 8 (run facts, stop account, §3's table, R0's method, file hashes). The test file in section 9 and the `P0|` lines were not read.
- state/consults/2026-12-16-covering-value-fault-p0-d-tester-report.md: the first line through section 1's plan reading. The plan-lines file and the appended-code file were not reopened; I relied on my Section 0 as filed.
- governance/forms/engine/COVERING-VALUE-FAULT-ROWS-LEFT-OUT-OF-A-QUERY-WITH-AN-AREA-FULL-PREREGISTRATION.md: §1 through the Amendments section, whole.
- docs/adr/ADR-034-…: "The ruling"; Decision 1 to 6; "What this ADR does not decide"; "For the human, at acceptance"; "Acceptance (2026-10-05)" with the human's words block.
- docs/adr/ADR-021-…: Decision, items 1 to 6 (item 4 whole); the Note 2026-11-06.
- engine/src/stream.rs: `Dataset::build_sql` whole; `produce` around `push_wkb`; `binary_value`.
- engine/src/dataset.rs: `first_row_group_rows`, `covering_statistics`, `covering_sample`, `partitioned_source_detail`, `duckdb_literal_path`, `read_parquet_file_only`, and `admit_identity`'s scan part.
- engine/src/wkb.rs, kernel/src/skp.rs, protocol/data-plane/src/wire.rs, frontends/shell/src/canvas/tileGridConstants.ts and tileResidentSet.ts: by Grep only.
- protocol/skp/SKP-V0.md: §1, `describe` through `close_dataset`.
- protocol/data-plane/src/transport.rs: `BatchSource`, `BatchMeta`. protocol/data-plane/src/adapter_ws.rs: the terminal match.
- frontends/shell/src/residency/candidateArmSession.ts: the tile `onTerminal`; `issueUntiledQuery` and its sink's `onTerminal`.
- frontends/shell/src/residency/residencyStatus.ts: the string constants and `residencyStatusText`.
- DuckDB (D:/wt-targets/covp0/debug/build/libduckdb-sys-e687d2665fbd4cae/out/duckdb):
  - src/optimizer/pushdown/pushdown_get.cpp: whole.
  - src/optimizer/filter_combiner.cpp: `TryGetBoundColumnIndex` through `TryPushdownGenericExpression`; `TryPushdownExpression` through the start of `AddFilter`.
  - extension/parquet/parquet_reader.cpp: `PrepareRowGroupBuffer` through `Scan`; `ShouldAndCanPrefetch`, by Grep.
  - extension/parquet/parquet_extension.cpp: the prefetch options, by Grep.
  - extension/parquet/column_reader.cpp: `PageIsFilteredOut`, `InitializeRead`, `BeginRead`, `ReadPageHeaders`, `Skip`, and the start of `ApplyPendingSkips`.
  - src/planner/filter/conjunction_filter.cpp: `ConjunctionAndFilter::CheckStatistics`.
  - src/planner/filter/expression_filter.cpp: `ExpressionFilter::CheckStatistics`.
  - extension/parquet/parquet_multi_file_info.cpp: `ParquetScanPushdownExpression` and the function flags.
  - src/planner/expression.cpp: `Expression::CanThrow`.
  - src/function/scalar/operator/arithmetic.cpp: `SubtractFunction::GetFunction(left_type, right_type)`.
  - src/optimizer/statistics/expression/propagate_function.cpp and propagate_comparison.cpp: by Grep.
  - src/optimizer/statistics/operator/propagate_get.cpp: `PropagateTableFilter` and its caller's switch, by Grep with context.

## Searches (pattern; folder or file)

In D:/wt/read-covtermd-1217:
- `Owner's index`; engine/README.md
- `Owner's index`; kernel/README.md
- glob `state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-5[123]*`; the worktree
- `^#{1,4} `; the form
- `^#{1,4} |^\d+\. \*\*|O1|item 5|rider`; docs/adr/ADR-034-geometry-type-admission-and-geoarrow-encoding-selection.md
- `^#{1,4} |^\d+\. |Amendment`; docs/adr/ADR-021-row-filter-on-viewport-query.md
- `fn build_sql|BBOX_COND|fn stream_inner|fn produce|fn binary_value|push_wkb\(|LIMIT|fn stream_with_cancel|fn stream_projected_with_cancel|fn for_publish`; engine/src/stream.rs
- `fn read_parquet_file_only|fn open_cancellable|fn open\(|SELECT |COUNT\(|count\(|parquet_metadata|fn row_count|fn covering\(|fn identity_scan|fn sanity`; engine/src/dataset.rs
- `^(pub\(crate\) )?fn |^    (pub )?fn |fn run_identity_scan|sanity_check\(|admit_identity\(`; engine/src/dataset.rs
- `NaN|is_nan`; engine/src/wkb.rs
- `row_count|RowCountBasis|basis:`; kernel/src/skp.rs
- `^#{1,4} |Terminal|terminal_detail|row_count|rows_unread|TAG_` (first 80 results); protocol/skp/SKP-V0.md
- `Terminal|terminal|TAG_`, glob `*.md`; protocol/data-plane
- `TAG_[A-Z_]+|TerminalKind|Completed|detail`; protocol/data-plane/README.md
- `TERM_|const TAG|kind\b|BatchMeta`; protocol/data-plane/src
- `UNTILED_FIRST_LOOK_ROW_LIMIT|onTerminal|failedCoveringTerminals|candidate-first-look-failed|candidate-tile-terminal|candidate-untiled-terminal|function emitResidencyStatus|bbox: null|viewport_query|buildViewportQuery`; frontends/shell/src/residency/candidateArmSession.ts
- `FIRST_LOOK_FAILED_NO_FRAME_TEXT|SETTLED_PARTIAL_SUFFIX|part of this view failed to load|Showing all features in view|duplicatesDropped|over budget|Zoom in`; frontends/shell/src/residency/residencyStatus.ts
- `UNTILED_FIRST_LOOK_ROW_LIMIT\s*=`; frontends/shell/src/canvas/tileGridConstants.ts
- `duplicatesDropped|addBatch\(` (first 8 results); frontends/shell/src/canvas/tileResidentSet.ts
- `^#{1,4} |^FILE|sha256|covering_value_p0\.rs` (first 60 results); the P0 tester report

In the DuckDB out folder:
- `CanThrow|filters.size\(\)|GenerateTableScanFilters|AddFilter|continue;|pushdown_expression|for \(auto &`; src/optimizer/pushdown/pushdown_get.cpp
- `FilterPushdownResult FilterCombiner::|vector<unique_ptr<Expression>> FilterCombiner::|TableFilterSet FilterCombiner::GenerateTableScanFilters|IsSupportedStructExtract|BOUND_COLUMN_REF|CanThrow|IsFoldable`; src/optimizer/filter_combiner.cpp
- `RegisterPrefetch|lazy_fetch|->Select\(|->Skip\(|->Filter\(|PrepareRowGroupBuffer|CheckStatistics|FILTER_ALWAYS_FALSE|prefetch_mode|ShouldPrefetch`; extension/parquet/parquet_reader.cpp
- `ShouldAndCanPrefetch|prefetch_all_parquet_files|disable_parquet_prefetching`; extension/parquet
- `void ColumnReader::Skip|bool ColumnReader::PageIsFilteredOut|void ColumnReader::Select|ReadPageHeader|PrepareRead\(|SkipInternal|page_is_filtered_out|uncompressed_page_size`; extension/parquet/column_reader.cpp
- `pending_skips|ApplyPendingSkips\(`; extension/parquet
- `FilterPropagateResult ConjunctionAndFilter::CheckStatistics`; src/planner/filter/conjunction_filter.cpp
- `FilterPropagateResult ExpressionFilter::CheckStatistics`; src/planner/filter/expression_filter.cpp
- `ParquetScanPushdownExpression`; extension/parquet/parquet_multi_file_info.cpp
- `bool Expression::CanThrow|CanThrow\(\)`; src/planner/expression.cpp
- `ScalarFunction SubtractFunction::GetFunction\(const LogicalType &left_type, const LogicalType &right_type\)`; src/function/scalar/operator/arithmetic.cpp
- `HasStatisticsCallback|return nullptr`; src/optimizer/statistics/expression/propagate_function.cpp
- `!left_stats|!right_stats|return nullptr|FILTER_ALWAYS_TRUE|FILTER_ALWAYS_FALSE|ConstantOrNull`; src/optimizer/statistics/expression/propagate_comparison.cpp
- `PropagateTableFilter|FILTER_ALWAYS_TRUE|FILTER_ALWAYS_FALSE|LogicalEmptyResult|erase`; src/optimizer/statistics/operator/propagate_get.cpp

I ran on Opus 5.5. I wrote no file, so I have no sha256; the custodian takes it when filing.

REPORT PATH: state/consults/2026-12-16-covering-value-fault-term-proposal-lead-data-draft.md

No call was refused.
