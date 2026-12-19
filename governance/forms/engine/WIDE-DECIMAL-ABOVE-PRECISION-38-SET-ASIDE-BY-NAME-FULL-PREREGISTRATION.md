*Committed by the custodian on 2026-12-19 as it stands, under ADV-2026-12-19-01 item 4 (`state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-01-the-wide-decimal-containments-form-its-two-points-answered-committed-as-it-stands.md`): the text below is byte for byte the form in the filed draft `state/drafts/2026-12-19-wide-decimal-containment-on-main-full-form-architect-markers-filled.md` (sha256 1e49ea3f4db73465ef3ac9c2db8e911c14ec11d3529c16b6258064b6116ee6ba), from its title to the end of its span check section, without the architect's closing list. Its status line is the architect's as prepared. Append-only from this commit.*

# Wide-decimal set-aside by name: preregistration, full form

**Status: prepared, markers filled, not committed.** The architect prepared this from:
- its draft, `state/drafts/2026-12-18-wide-decimal-containment-on-main-full-form-architect-draft.md`;
- ADV-2026-12-18-51;
- P0-1 to P0-5, as ADV-2026-12-18-53 item 3 orders.

It is committed once the two points in the closing list have gone to the advisor. It is not gate evidence.

- **File:** `governance/forms/engine/WIDE-DECIMAL-ABOVE-PRECISION-38-SET-ASIDE-BY-NAME-FULL-PREREGISTRATION.md`
- **PLAN node:** `wide-decimal-above-precision-38-read-as-a-number` (S1; ADV-2026-12-18-35 item 6).
- **Authority:**
  - ADV-2026-12-18-51, items 1 to 8 (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-51-the-wide-decimal-containments-form-for-main-its-open-points-ruled.md`).
  - ADV-2026-12-18-53, items 2, 3 and 5 (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-53-the-stopped-wide-decimal-p0-run-its-log-removed-a-second-start-the-form-after-it-one-finding-node.md`).
  - ADV-2026-12-18-46, items 2 to 5 (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-46-the-wide-decimal-question-is-two-drafts-the-containments-full-form-drafted-for-main-now-the-open-points.md`).
  - The human's approval of ADV-2026-12-18-44 (`state/directives/2026-12-18-the-humans-message-adv-2026-12-18-44-approved-v0-2-ships-holding-the-wide-decimal-fault-and-says-so.md`): `release/v0.2` takes no code for this.
  - ADV-2026-12-18-37, items 3 to 6 (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-37-the-wide-decimal-decided-before-the-tag-a-run-at-release-v0-2-and-main-and-the-architects-assessment.md`).
  - ADV-2026-12-18-35, item 6 (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-35-the-second-batch-of-platform-runs-leads-g-vi-gets-a-node-the-wide-decimal-s1-v0-2s-items-104-and-105.md`).
  - ADV-2026-12-18-40 (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-40-one-more-run-at-v0-1-0-with-polygon-files-and-the-same-files-at-release-v0-2.md`).
  - ADV-2026-12-18-50, item 2 (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-50-the-briefs-build-and-test-settings-for-sixteen-processors.md`).
  - ADV-2026-11-16-06 (a): the full form and both gates.
  - ADV-2026-11-29-06 item 2: the posture sentences.
  - ADV-2026-12-17-39 item 4: the three rules.
  - ADV-2026-11-18-02 item 2: grounds, architecture.
- **The human's words**, verbatim from the human's (b) as ADV-2026-12-18-37 item 1 holds their message:
  "every decimal column above precision 38 is set aside by name, whatever its width, for display, filter, style and export, with the file's other columns left usable"
  ADV-2026-12-18-46 item 3 gives the same words.
- **Evidence filed** (each a consult, not gate evidence):
  - run 1: `state/consults/2026-12-18-wide-decimal-run-at-release-v0-2-and-main-tester-report.md`;
  - run 2: `state/consults/2026-12-18-wide-decimal-run-at-v0-1-0-with-polygon-files-tester-report.md`;
  - the assessment: `state/consults/2026-12-18-wide-decimal-above-precision-38-architect-assessment.md`;
  - `state/consults/2026-12-18-wide-decimal-run-2-one-line-and-item-105-draft-architect.md`;
  - run 3: `state/consults/2026-12-18-wide-decimal-run-3-on-main-p0-runs-tester-report.md`;
  - run 3's second start: `state/consults/2026-12-18-wide-decimal-run-3-second-start-on-main-tester-report.md`.
- **Prepared by:** the architect.
  - Read at main b28069f21b3bf3b8dd151f3ce2c4311b8e788ec5.
  - At main c2355fb9ca1ce14cf9db140505b391596ee379f4, re-read: `open_inner`'s order and `sanity_check`.
- **Form:** full, with both form gates and both build gates. Reasons:
  - values change on the wire (describe);
  - what the user is told changes (refusals, and one new engine text pair, the advisor's);
  - it crosses the engine, kernel and shell seam;
  - it runs past 260 lines.
- **Committed:** before any code. Append-only once committed. An amendment made after any outcome has been seen says so in its first line.
- **Committed when:** P0's two reports are filed (they are), its markers are filled (they are), and the closing list's points have gone to the advisor (ADV-2026-12-18-53 item 3).
- **Order:**
  1. P0 (done);
  2. the form's commit;
  3. the span check;
  4. the form gates;
  5. the build;
  6. R1 to R5 and R7p/R7;
  7. the advisor's words for the KNOWN-LIMITATIONS paragraph, which go in only after pull request 454 (item 104 on main) has merged;
  8. the build gates.
- **Why a new file:** no form holds this node.
- **Out of scope:**
  - `release/v0.2` (the human's approval of ADV-2026-12-18-44; ADV-2026-12-18-51 item 1);
  - a wide decimal inside a struct or a list (ADV-2026-12-18-46 item 4, point 3; S3 lead);
  - the words of items 104 and 105, apart from §2.7's paragraph;
  - bundles already made;
  - the LOD tier builder (D-8);
  - the finding node `finding-wide-decimal-probe-read-back-looped-on-a-decimal-of-precision-80` (ADV-2026-12-18-53 item 4).
- **Rule (00):** the custodian's.

## §0. Disclosure: facts and hypotheses

Facts read in code are marked (r). Facts from runs are marked (run1), (run2), (run3) or (run3b), where run3b is the second start.

**D-1 (r). The resident schema is DuckDB's.**
- `Dataset::open_inner` (engine/src/dataset.rs) takes `file_schema` from `probe_schema`.
- `read_file_names` selects only `name, num_children` from `parquet_schema(?)` into the private `NameNode { name, children }`.
- The order is: `probe_schema`, `read_file_names`, `check_names_align`, `check_geometry_column`, `judge_covering`, `sanity_check`, `admit_identity`. This is the same at c2355fb9.

**D-2 (run1, run2).**
- At precision 39, 57 and 76 the open reports `Float64` and every gate admits the column.
- At 39 every non-null value is wrong. At 57 and 76, 9007199254740993 reads as 9007199254740992.
- At 38 the column is `Decimal128(38, 0)` and is set aside.
- All of this holds at both tips and at v0.1.0.

**D-3 (r). One type gate serves four paths.** `attributes::admit_attribute_type` serves:
- describe's `projectable`;
- the live projection (`Dataset::admit_projection`, engine/src/stream.rs);
- the filter namespace (predicate.rs `filterable_column_type`);
- publish (`resolve_projection` in kernel/src/publish/mod.rs).

Its last arm renders the type by `{other}`. The style's match goes through `spatial_renderer::compile` over `file_schema()`'s types (`schema_for_style`).

**D-4 (r). Identity and geometry refuse by the recorded type.**
- `identity::admit_column_type` admits the eight integer types only.
- `check_geometry_column` refuses any type but Binary, LargeBinary and BinaryView.

**D-5 (r). The covering.**
- No covering check reads a type: `judge_covering` and `field_path_exists` read names and struct child counts only.
- `CoveringFinding` (`NotAddressable`, `Absent`) reaches two places: `covering_unusable_reason`, which `no_covering_bbox_detail` reads, and `sanity_check`'s match.
- `sanity_check` works in this order:
  1. With no format rule (a declared CRS), it returns NotChecked "no format rule was applied…" before anything else.
  2. Otherwise it reads the `geo` metadata's own `bbox` member first.
  3. Then it reads the covering finding.
  4. Then `covering_statistics`, through `convict_or_record`, which refuses as `FormatDefaultContradicted` outside ±180/±90 under the absent-key default.

**D-6 (r). The shell parses no type.** It shows `arrow_type` verbatim and reads only `projectable`.

**D-7 (r). Fixtures.**
- The kernel has no `parquet` dependency.
- The engine's fixture writers sit in `engine/src/fixture.rs` behind feature `fixture`.

**D-8 (r). The crate's reader in product code: one place, with no product caller.**
- `write_tier` in engine/src/lod.rs calls `ParquetRecordBatchReaderBuilder::try_new`, then a `ProjectionMask` of identity and geometry.
- It is reached only through `lod::build_tiers`, which only tests call.

**D-9 (run3, P0-1). `parquet_schema` at DuckDB v1.5.5.**
- Its 13 columns, with: converted_type VARCHAR, precision BIGINT, scale BIGINT, logical_type VARCHAR.
- A decimal's row: `converted_type` `DECIMAL`; `logical_type` `DecimalType(scale=<s>, precision=<p>)`.
- The open reports:

  | File | Reported type |
  |---|---|
  | d38 | `Decimal128(38, 0)` |
  | d39, d57, d76, BYTE_ARRAY 40, (40, 5) | `Float64` |
  | struct39 | `Struct("c": Float64)`, set aside |

**D-10 (run3, P0-2).** The crate's builder fills in the converted type. A logical-type-only decimal cannot be written by it.

**D-11 (run3, run3b; P0-3).**
- FLBA(34) at precision 80: written. Today's open is Ok and reports `Float64`.
- BYTE_ARRAY at precision 80: written. Today's open is Ok and reports `Float64`. Its row: BYTE_ARRAY, converted DECIMAL, scale 0, precision 80, `DecimalType(scale=0, precision=80)`, duckdb_type DOUBLE (run3b §5, P0-3).
- The crate's own reader refuses both back.

**D-12 (run3b, P0-4).** All were written, and the open reports `Float64` for each:
- FLBA(17) at (39, 5);
- BYTE_ARRAY 39;
- BYTE_ARRAY 40.

**D-13 (run3b, P0-5).**
- **Declared LV95.** With a struct `bbox` of decimal(39) leaves, and with four top-level decimal(39) columns:
  - the open is Ok and `covering()` is Some;
  - sanity is NotChecked, "no format rule was applied…";
  - an area query whose written covering boxes select ids {2, 3} delivers none.
- **No `crs` key.** The same two shapes are refused at today's open as `FormatDefaultContradicted`, read from the covering columns' statistics. Those values are scaled by 2^56 (run3b §5, P0-5, the addition).
- **Identity.** An identity declared on d39 is refused as `IdentityUnusable`, with a detail beginning `type is Float64;` (run3b §5, P0-5 (c)).
- **Single-segment paths.** They are taken.

## §1. What this piece may and may not claim

**May claim, after the build:**
- **The record.** A top-level column whose own footer row declares a decimal of precision above 38 (§2.2) is recorded by the open:
  - as `Decimal256(p, s)` when p ≤ 255 and s is within -128 to 127. Above 76 that type is recorded and never built (ADV-2026-12-18-51 item 2);
  - otherwise as `Null` (§2.3).
  - Neither is a type the app admits.
- **Set aside by name**, with today's refusal texts carrying the recorded type, at:
  - describe's `projectable`;
  - the live projection;
  - the filter namespace;
  - the style's match;
  - the app's export;
  - `publish-bundle --attributes`.
- **Identity and geometry.** An identity, or a primary geometry column, naming such a column is refused, naming the recorded type.
- **The covering.**
  - A covering naming such a column at any depth, by the first of xmin, ymin, xmax and ymax so declared, is recorded unusable at the open with the advisor's text.
  - The open succeeds, and an area query is refused as `NoCoveringBbox` with that detail.
  - An absent path is found first, as today.
  - A file with no `crs` key holding such a covering is no longer refused on its covering's scaled statistics. Its sanity level is NotChecked, with the advisor's reason.
- **Other columns.** Every other column's recorded type is unchanged, and stays usable.
- **Reopen.** A saved filter that names such a column is refused when its project is reopened.

**May not claim:**
- a nested decimal's own type;
- values;
- `release/v0.2` or v0.1.0;
- bundles already made;
- the LOD tier builder;
- the app beyond R7;
- any word of cost.

**ADR-006 and the wire:**
- The open stays a pure read, and no undo class changes.
- No MCP change, no SKP shape or version change (ADV-2026-12-18-51 item 5; the form gate confirms).
- Describe's `arrow_type`, `projectable` and `covering_bbox` values change for such a file.

## §2. The change

### §2.1 `engine/src/dataset.rs`: `read_file_names` and `NameNode`
- **The statement.** It becomes `SELECT name, num_children, converted_type, precision, scale, logical_type FROM parquet_schema(?)`, still inside `cancellable`. It is read as `(String, Option<i64>, Option<String>, Option<i64>, Option<i64>, Option<String>)`.
- **`NameNode`.** It gains a private field, `declared_decimal: Option<(i64, i64)>`, set by §2.2 at any depth. The tree's construction and its refusal are unchanged.
- **The test module's `node` helper** sets the field to `None`. No assertion changes.

### §2.2 The condition (ADV-2026-12-18-46 item 4, point 2; ADV-2026-12-18-51 item 3)

A private function, `declared_wide_decimal(converted_type, precision, scale, logical_type) -> Option<(i64, i64)>`, returns `Some((p, s))` when either holds:
- `converted_type` is `DECIMAL` with `precision` above 38, taking `scale`; or
- `logical_type` parses as `DecimalType(scale=<s>, precision=<p>)` with p above 38.

Where both hold, the logical type's values are taken. Width, physical type and `duckdb_type` do not enter. The logical arm is pinned by WU-1. Its file test is a declared gap (D-10).

### §2.3 The record (ADV-2026-12-18-51 item 2)
- **The function.** `record_declared_decimals(&file_schema, &file_names) -> SchemaRef` is called in `open_inner` right after `check_names_align` and before `check_geometry_column`, rebinding `file_schema`.
- **Pairing.** It pairs top-level children with resident fields by position.
- **What it records.** For a node with `declared_decimal`:
  - `Decimal256(p as u8, s as i8)` when p ≤ 255 and s is within -128 to 127;
  - else `Null`;
  - keeping the name, nullability and metadata.
- **What it leaves.** Every other field is kept, and no nested field is touched. No array, cast or IPC schema is built from a recorded field.

### §2.4 The covering (ADV-2026-12-18-51 item 4)
- **The walk.** `field_path_exists`'s `Resolves` carries the leaf node's `declared_decimal`.
- **`judge_covering`'s order is kept:**
  1. U+0000;
  2. ambiguous, misbound or inconsistent paths refuse the open, as today;
  3. the first absent path;
  4. only if no path is absent, the first of xmin, ymin, xmax, ymax whose leaf declares a decimal above 38. That gives `CoveringFinding::DeclaredWideDecimal { path, precision }`.
- **`detail()`** renders `{path}` through `render_visible_escape`, as `Absent` does.
- **`sanity_check`'s covering match** gains the arm. It renders `{path}` as the `Absent` arm renders `{missing}`, and returns before `covering_statistics`.
- **The two texts**, verbatim from ADV-2026-12-18-51 item 4, where `{path}` and `{p}` are as that item defines:
  - detail: "the covering names `{path}`, which the file declares as a decimal of precision {p}, and the engine reads no decimal above precision 38"
  - sanity reason: "the covering names `{path}`, which the file declares as a decimal of precision {p}, and the engine reads no decimal above precision 38, so no level could be decided from it. Not checked"
- Each is one line, with no line end inside it.

### §2.5 Nothing else in the product code
These are not changed:
- `attributes.rs`, `predicate.rs`, `identity.rs`, `stream.rs`, `lod.rs`;
- the kernel's product code;
- `protocol/` and `renderer/`;
- the shell's product code.

### §2.6 Test support (ADV-2026-12-18-51 item 5)
- `engine/src/fixture.rs` (feature `fixture`) gains writers:
  - through `ArrowWriter`, for Decimal256 up to FLBA(32);
  - through `SerializedFileWriter`, for BYTE_ARRAY decimals and FLBA(34) at precision 80 (D-11, D-12).
- Their callers are the tests and the walkthrough fixture generator.

### §2.7 `KNOWN-LIMITATIONS.md` (ADV-2026-12-18-51 item 6)
- One paragraph under item 104's present lines, in item 85's form (an `**On \`main\`…**` paragraph and its source comment).
- The words are the advisor's, given after the green run and R7's record, before the build gates.
- Item 104's present lines are not touched. The ceiling is 14 lines (§7). This form types none of its words.
- The paragraph goes under item 104 once pull request 454 (item 104 on main) has merged.
- The advisor's words take into account note N2 of `state/consults/gates/2026-12-18-known-limitations-item-104-wide-decimal-on-release-v0-2-build-reviewer.md`: the shell shows a float's shortest text, not its exact digits.

## §3. P0, done

| Part | Fact | The form takes |
|---|---|---|
| P0-1 | D-9 (run3) | §2.1's select and types; §2.2's texts |
| P0-2 | D-10 (run3) | §2.2's logical arm pinned by WU-1; WD-8 a declared gap (ADV-2026-12-18-51 item 3) |
| P0-3 | D-11 (run3, run3b): both files open Ok, `Float64` | ADV-2026-12-18-51 item 8 does not arise; item 2's (b); WD-9 on D80 and DB80 |
| P0-4 | D-12 (run3b) | DB39 and DB40 in WD-6 |
| P0-5 | D-13 (run3b) | WD-10's and WD-11's red readings; fixtures DC-N, DC-T, DC-A and DC-L |

R0 is not needed: no area query's SQL changes.

## §4. Tests, red first on main

### Fixtures
- Each file is written under the test's own TMP, with its sha256 checked before and after its reads.
- Ids 1 to 5. Decimal values: 9007199254740992, 9007199254740993, 1, -500 and null. Polygon geometry. `k` is Int64, 1 to 5.
- No covering fixture carries a `bbox` member in its `geo` metadata. `sanity_check` reads that member before the covering (D-5).

| File | Column `d` |
|---|---|
| D38 | FLBA(16), DECIMAL(38, 0) |
| D39, D57, D76 | FLBA(17), FLBA(24), FLBA(32), DECIMAL(p, 0) |
| DB39, DB40 | BYTE_ARRAY, DECIMAL(39, 0) and DECIMAL(40, 0) |
| DS | FLBA(17), DECIMAL(40, 5); values 1.00000, -500.00000, null |
| D80, DB80 | FLBA(34) and BYTE_ARRAY, DECIMAL(80, 0) |
| DI | as D39, with an identity declared as `d` |
| DC-N | as D39, no `crs` key, with a struct `bbox` of four decimal(39) leaves as the covering, its values integer degrees |
| DC-T | as DC-N, with single-segment covering paths naming four top-level decimal(39) columns |
| DC-A | as DC-T, with `ymin`'s path absent and `xmin` declared decimal(39) |
| DC-L | as DC-N, declaring LV95, with covering boxes such that an area query selects ids {2, 3} (run3b's shape) |
| DM | every admitted type, a Decimal128(10, 2), a struct, and `d` decimal(39) |
| W | walkthrough `wide-decimal.parquet` (D39's columns plus a text column `zone`), by a new ignored `generate_the_wide_decimal_fixture` in kernel/tests/manual_walkthrough_fixtures.rs |

### Engine file tests: `engine/tests/wide_decimal_set_aside.rs`

| Test | Asserts | On main |
|---|---|---|
| WD-1 `a_decimal_of_precision_38_keeps_its_type_and_is_set_aside_as_today` | D38: `Decimal128(38, 0)`; the projection and filter refusals as today, byte for byte | green |
| WD-2 `a_decimal_above_precision_38_is_recorded_by_its_declared_type` | D39, D57, D76: `Decimal256(p, 0)`, nullable | red |
| WD-3 `a_decimal_above_precision_38_is_refused_for_projection_by_name` | `["d"]`, `["d","k"]`: `TypeNotAdmitted`, column `d`, source type `Decimal256(p, 0)` | red |
| WD-4 `a_filter_naming_a_decimal_above_precision_38_is_refused_by_name` | `d = 1`, `d = 9007199254740993`, `d > 0`: `ColumnNotFilterable`, reason naming `Decimal256(p, 0)`; no stream | red |
| WD-5 `the_other_columns_stay_usable_beside_it` | each file: `k` exact; `k = 3` gives {3}; unprojected ids 1 to 5 | green |
| WD-6 `the_set_aside_is_by_precision_whatever_the_width_or_physical_type` | DB39, DB40, D39, D57, D76: recorded; refused as WD-3 | red (`Float64`, D-12) |
| WD-7 `a_nonzero_scale_is_recorded_with_its_scale` | DS: `Decimal256(40, 5)` | red |
| WD-8 | declared gap (D-10); no test | — |
| WD-9 `a_decimal_above_precision_76_is_set_aside_by_name_as_the_others` | D80, DB80: `Decimal256(80, 0)`, never `Float64`; refused as WD-3 and WD-4 | red (`Float64`, D-11) |
| WD-10 `a_decimal_above_precision_38_named_as_the_identity_is_refused_naming_its_declared_type` | DI: `IdentityUnusable`, detail beginning `type is Decimal256(39, 0);` | red (detail begins `type is Float64;`, D-13) |
| WD-11 `a_covering_naming_a_decimal_above_precision_38_is_recorded_unusable` | (i) DC-N, (ii) DC-T: open Ok; `covering()` None; `NoCoveringBbox` on an area query, detail the advisor's text with `bbox.xmin` / `xmin` and 39; sanity reason the advisor's second text; `k` usable. (iii) DC-A: the `Absent` texts for `ymin`, as today. (iv) DC-L: open Ok; `covering()` None; `NoCoveringBbox`, detail the advisor's text with `bbox.xmin` and 39; sanity reason unchanged, "no format rule was applied…" | (i), (ii) red: refused at open as `FormatDefaultContradicted` (D-13). (iii) green. (iv) red: `covering()` Some, and the area query delivers no ids against {2, 3} (D-13) |
| WD-12 `no_column_but_a_declared_wide_decimal_changes_its_recorded_type` | DM: every field's type equals DuckDB's export, except `d` | red at `d` only |

### Engine unit tests (dataset.rs test module)

| Test | Asserts | On main |
|---|---|---|
| WU-1 `the_condition_takes_either_declaration` | `declared_wide_decimal` over D-9's texts: converted-only at 39 gives `Some((39, 0))`; logical-only `DecimalType(scale=5, precision=40)` gives `Some((40, 5))`; both agreeing gives that value; 38, and no decimal, give `None` | does not compile (new fn) |
| WU-2 `the_record_follows_the_declaration_whatever_duckdbs_type` | resident `Binary` and `Float64` beside a declared (39, 0) both become `Decimal256(39, 0)` | as WU-1 |
| WU-3 `a_declaration_beyond_arrows_fields_is_recorded_as_null` | (300, 0) and (200, 150) record `Null`; (255, 0) records `Decimal256(255, 0)` | as WU-1 |

### Kernel tests: `kernel/tests/wide_decimal_set_aside_skp.rs`

These run through `SkpHost` and the data plane, as `kernel/tests/skp_projection.rs` does. Before writing them, the worker reads that harness, `reopenApply` (frontends/shell/src/project/openProject.ts), `handleReopened` (App.tsx) and kernel/tests/open_project_retry.rs.

| Test | Asserts | On main |
|---|---|---|
| WK-1 `describe_across_the_skp_seam_reports_the_declared_type_and_not_projectable` | `d`: `arrow_type` `Decimal256(39, 0)`, `projectable` false; `k` projectable | red |
| WK-2 `a_viewport_query_projecting_it_is_refused_before_the_mint` | `skp.projection_type_not_admitted`, column `d`, arrow_type `Decimal256(39, 0)` | red |
| WK-3 `a_filter_naming_it_is_refused_with_its_code` | `skp.filter_column_not_filterable`, column `d` | red |
| WK-4 `a_saved_filter_naming_it_is_refused_when_the_project_is_reopened` | project saved with `"k" = 3`, edited by bytes to `"d" = 1` (E-REFUSED precedent); reopen; saved filter issued as the shell issues it: WK-3's code | red |
| WK-5 `publish_bundle_refuses_the_column_through_its_own_program` | `CARGO_BIN_EXE_publish-bundle --attributes d`: nonzero, text naming `Decimal256(39, 0)`, no bundle; `--attributes k` publishes | red |
| WK-6 `a_colour_by_match_on_it_is_refused` | `style.set` FillColorMatch on `d`: refused naming the recorded type | red |

### End to end: `frontends/shell/e2e/wide-decimal.mjs` (new), with its README entry

Launched as the suites launch, on fixture W.

| Test | Asserts | On main |
|---|---|---|
| E2E-1 | E-OPEN: the field list after @ shows `d` with `Decimal256(39, 0)`; the Feature tab's line names `d`; the Table has no `d`; Colour by does not offer `d`. E-FILTER: `"d" = 1` is refused with its code in the strip; `"k" = 3` applies. E-REOPEN: as WK-4 through the window; the strip, the filter panel's line and the Feature tab, each recorded whole (ADV-2026-12-18-51 item 7) | red at E-OPEN |

### Mutations

Each is observed by applying it, running the named tests, recording the failure by name, and reverting it.

| Mutation | Turns red |
|---|---|
| M1: `record_declared_decimals` not called | WD-2, WD-3, WD-4, WK-1 |
| M2: `>= 38` | WD-1 |
| M3: `> 39` | WD-2 (39), WD-6 |
| M4: converted arm removed | WU-1 |
| M5: logical arm removed | WU-1 |
| M6: scale recorded as 0 | WD-7, WU-1 |
| M7: above 76 skipped | WD-9 |
| M8: the call moved after `admit_identity` | WD-10 |
| M9: every top-level field rewritten, or paired by name | WD-12, WD-5 |
| M10: only a resident `Float64` rewritten | WU-2 |
| M11: the covering arm removed | WD-11 (i), (ii), (iv) |
| M12: the fit fallback keeps the resident type | WU-3 |
| M13: the covering arm checked before the absent path | WD-11 (iii) |
| M14: the covering arm reads the resident field's type, not the declaration | WD-11 (i), (iv) |

## §5. Predictions, declared unchanged, invalidators, falsification

**Predictions:** each test is red or green on main as its row says, and green after.

**Declared changes, for such a column or covering only:**
- describe's `arrow_type`, `projectable` and `covering_bbox`;
- the batches no longer carry the column;
- its projection, filter, style, identity, geometry and publish refusals, in today's texts with the recorded type;
- the covering's two new texts (the advisor's);
- a file with no `crs` key holding such a covering opens, where today it is refused as `FormatDefaultContradicted` on scaled statistics. Its sanity level is NotChecked;
- a saved or recovered filter naming it is refused.

**Declared unchanged:**
- every other column's recorded type;
- every existing test's outcome;
- every other message text;
- SQL other than the one `parquet_schema` select;
- the wire's shape, project files and session history;
- the bundle format;
- nested field types;
- `lod.rs`.

**Invalidators** (each stops the build and goes to the advisor):
1. an existing test changes its outcome;
2. a P0 stop;
3. the build needs a file outside §7, a dependency, a lockfile change, a new `pub` item outside `fixture`, or a nested field's type changed;
4. a gate finds a recorded type used to build an array, a cast or an IPC schema.

**Falsification:** after the build, any of these:
- a column so declared is recorded as a type the app admits;
- a value of it is delivered on any path;
- a filter naming it is admitted;
- another column's type changes;
- a covering so declared is handed out by `covering()`.

**Declared gaps:**
- nested decimals (S3);
- the logical-only file test (D-10);
- the Recover path's replay of a recorded filter step (not run);
- bundles already made;
- the LOD tier builder (D-8).

## §6. Instruments and runs

Assertions only. No cost is claimed. Each run's brief carries:
- a time limit and a bound on its log (ADV-2026-12-18-53 items 2 and 5);
- ADV-2026-12-18-50 item 2's settings.

| Run | What |
|---|---|
| P0 | §3, done |
| R1 | build the engine and kernel tests |
| R2 | red first on main: the new engine and kernel files, and the e2e suite once |
| R3 | green: the whole engine test run once, then the kernel's once |
| R4 | M1 to M14, each on its named tests |
| R5 | the admission property campaign and `kernel/tests/skp_projection.rs` as regressions |
| R7p, R7 | shell preparation; `wide-decimal.mjs` at the head with its window strings recorded; `reopen.mjs` once as a regression |

## §7. Ceilings

Insertions plus deletions per file, comments and tests counted, by `git diff --numstat origin/main...HEAD` read at a named commit (AUTONOMY §21c). The form and the custodian's records are excepted.

| File | Ceiling |
|---|---|
| `engine/src/dataset.rs` | 280 |
| `engine/src/fixture.rs` | 180 |
| `engine/tests/wide_decimal_set_aside.rs` (new) | 600 |
| `kernel/tests/wide_decimal_set_aside_skp.rs` (new) | 380 |
| `kernel/tests/manual_walkthrough_fixtures.rs` | 50 |
| `frontends/shell/e2e/wide-decimal.mjs` (new) | 380 |
| `frontends/shell/e2e/README.md` | 15 |
| `KNOWN-LIMITATIONS.md` | 14 |
| **Total** | **1,899 over 8 files** |

An overrun is class 8, and this section is never edited to match.

## §8. Block on sight

1. Any change on `release/v0.2`, or in `Cargo.toml` or `Cargo.lock`.
2. Any change to `attributes.rs`, `predicate.rs`, `identity.rs`, `stream.rs`, `lod.rs`, `protocol/`, `renderer/`, or the product code of the kernel or the shell.
3. A recorded type that is `Float64`, or any type `admit_attribute_type` admits, for a column so declared.
4. A changed type for a nested field or for a column not so declared.
5. A condition that reads width, physical type or `duckdb_type`.
6. A new message text other than ADV-2026-12-18-51 item 4's two, or either of them changed by one byte.
7. A new `pub` item outside the `fixture` module.
8. A changed assertion in an existing test.
9. Any value of such a column read at the open.
10. KNOWN-LIMITATIONS words other than the advisor's, or item 104's present lines touched.
11. A cost or performance claim.
12. Any word of the line beginning "Fields not shown in this view" changed (ADV-2026-12-18-51 item 7).

## §9. Gates and posture

- **Form gates:** the architect and the reviewer, after the commit and the span check.
- **Build gates:** the reviewer and the architect, after the advisor's KNOWN-LIMITATIONS words are in.
- **Runs:** P0 and R7 are the tester's.
- **Operator:** no walkthrough row. R7 is the app's evidence.

**Posture** (ADV-2026-11-29-06 item 2). This is the drafter's reading; each gate states it in so many words.
- (a) **docs/09: changes nothing.** One engine-authored statement selects more of the footer's own schema columns. No caller text, grant, network, extension or parser change.
- (b) **ADR-019/020: change nothing.** Only which columns a batch may carry.
- (c) **What the page may call: changes nothing.** No command, capability file or payload shape. Describe's values change.
- (d) **Reaches integration binaries:**
  - the shell app (frontends/shell/src-tauri);
  - `slice-host` (kernel/src/main.rs);
  - `publish-bundle` (kernel/src/bin/publish-bundle.rs);
  - kernel/examples/time-open.rs and kernel/examples/verify-bundle.rs;
  - engine/examples/make-fixture.rs;
  - every cargo integration-test binary.

**Architect's checks, as drafted:**
- docs/01 principle 8 is kept by recording the file's own declaration.
- Engine only in product code.
- ADR-006 unchanged.
- No docs/08 claim.
- The new private functions have a product caller, `open_inner`.
- Three verbatim quotations: the header and §2.4's two texts.

## §10. The three rules (the human's design direction of 2026-12-17, item 5; ADV-2026-12-17-39 item 4)

- **An operation says which records it will use, and how many when known, beside its button:** not touched.
- **Scrolling never changes a control that is not open:** not touched.
- **Opening a tool never moves the map:** not touched.

The piece adds an e2e suite and changes no shell product code.

## §11. Rule (00), merge order, KNOWN-LIMITATIONS

- **Rule (00):** the custodian's.
- **Merge order:** on main, after the commit, the span check, both form gates, the merge of pull request 454, the advisor's KNOWN-LIMITATIONS words, and both build gates.
- **KNOWN-LIMITATIONS:** §2.7.

## The span check (after the form's commit, before the form gates)

The custodian's script lists:
- every open pull request whose changed files include any §7 file or the form's path;
- every remote branch whose `origin/main...origin/<branch>` diff names one.

Each hit goes to the advisor before the form gates. Pull request 454 (KNOWN-LIMITATIONS.md) is expected among them while it is open.

## Amendments

### Amendment 1

Made after the two form gates, attempt 1, each FAIL, read at a84e6c93a1de70d46630bbacfa16dca18468ef82 (state/consults/gates/2026-12-19-wide-decimal-above-precision-38-read-as-a-number-form-gate-architect.md and state/consults/gates/2026-12-19-wide-decimal-above-precision-38-read-as-a-number-form-gate-reviewer.md); a gate round's findings are its results (round 15 (g)). The words are the ones ADV-2026-12-19-03 and ADV-2026-12-19-04 rule from the two gates' proposals; none is the human's. No build, run or mutation outcome has been seen; no code exists.

1. (class 3) The header's status line and its "closing list" are the prepared draft's. The form was committed at 5dab44953ae761cbf8d37c41e01a5bb4cc87d356 under ADV-2026-12-19-01 item 4; the closing list is the section "Closing list" of state/drafts/2026-12-19-wide-decimal-containment-on-main-full-form-architect-markers-filled.md. Pull request 454 merged before the span check (state/consults/2026-12-19-wide-decimal-containment-on-main-span-check-after-the-form.md); the conditions the Order, §2.7, §11 and the span check section set on it are met.

2. (class 5, narrowed by both gates) §1, "The covering", fourth bullet, reads: "A file with no `crs` key holding such a covering is no longer judged from that covering's statistics or sample. Where its `geo` metadata carries no `bbox` member, its sanity level is NotChecked with the advisor's reason; where it carries one, the level is read from that member, as today." §5's fifth declared change reads: "a file with no `crs` key and no `bbox` member in its `geo` metadata, holding such a covering, is no longer judged by the sanity check from that covering: its sanity level is NotChecked with the advisor's reason. Where today it is refused as `FormatDefaultContradicted` on the covering's statistics, it opens; that refusal was seen at FLBA(17), on statistics read scaled (D-13). At a width whose values read right or nearly so, such as FLBA(24) or FLBA(32) (D-2), a refusal or a level that today comes from the covering's statistics or sample no longer comes; today's level at those widths was not run." Proof: `sanity_check` (engine/src/dataset.rs) reads `geo.bbox` and returns through `convict_or_record` before its covering match, and §2.4's arm returns before `covering_statistics` and the sample.

3. (class 5) D-5, item 1, reads: "With no format rule (a caller's assertion, or a declared CRS whose axis order the format does not override), it returns NotChecked "no format rule was applied…" before anything else. A declared CRS whose axis order the format overrides carries a rule (`format_semantics`, engine/src/geoparquet.rs); for such a file with no `bbox` member in its `geo` metadata, a covering so declared gets the advisor's reason." D-6 reads: "The shell shows `arrow_type` verbatim in the field list after @ and reads `projectable`; it compares `arrow_type` with the text types (`admitsMatchKeyType`, renderer/style-ts/src/style.ts) only for projected columns, in `StylePanel`'s Colour by chooser." D-3's last sentence reads: "The style's match is compiled by `spatial_renderer::compile` over `file_schema()`'s types, in `style.set`'s preparation (kernel/src/session_history.rs) and in publish (`schema_for_style`); its `admit_match_type` admits text types only." D-3's fourth bullet reads: "publish (`Dataset::resolve_projection`, engine/src/stream.rs, called from publish's preflight in kernel/src/publish/mod.rs)". `schema_for_style` is a local of that preflight; the app's `style.set` compiles its match in `style_params` (kernel/src/session_history.rs); `admit_match_type` is in renderer/src/compiled.rs.

4. (a declaration before any code, on the architect's finding; no class of the template's list is claimed, ADV-2026-12-19-04 item 1) §1, "ADR-006 and the wire", third bullet, reads: "Describe's `arrow_type`, `projectable` and `covering_bbox` values change for such a file, and its `sanity.level` and `sanity.reason` for a file whose covering is so declared; the refusal payloads §5 lists carry the recorded type or the advisor's text. No field, error code or shape changes."

5. (class 4) §4 gains, and its rows read:
   - fixture DG: as D39, with `geo.primary_column` naming `d` and the `geometry` column kept. WD-13 `a_decimal_above_precision_38_named_as_the_geometry_column_is_refused_naming_its_declared_type` in `engine/tests/wide_decimal_set_aside.rs`: DG's open is refused as `EngineError::Source` with the text "geometry column `d` is Decimal256(39, 0); WKB must be a binary column"; on main red (the text names `Float64`). M15: the call moved after `check_geometry_column` and before `judge_covering`; turns WD-13 red. If DG cannot be written within §2.6 and §7 as item 10 has it, §1's words "or a primary geometry column" are withdrawn, the geometry case joins §5's declared gaps, and the worker's report says so;
   - DM's struct holds a child declared decimal(39). WD-12 asserts that every field's type equals DuckDB's export, that struct with its child included, except `d`, which is `Decimal256(39, 0)`; on main red at `d` only. M16: a nested field so declared rewritten; turns WD-12 red;
   - WU-1 also asserts: a converted (39, 0) beside a logical `DecimalType(scale=2, precision=41)` gives `Some((41, 2))`;
   - WU-2 also asserts: nodes `x` (declaring (39, 0)) and `y`, beside resident fields `x_1` (Float64) and `x` (Int64) in that order, record `x_1` as `Decimal256(39, 0)` and leave `x` as Int64;
   - M9 reads: "every top-level field rewritten" turns WD-12 and WD-5 red; "paired by name" turns WU-2 red;
   - M1 turns red WD-2, WD-3, WD-4 and WK-1 to WK-6. E2E-1's mutation is its red run on main at R2, its failure recorded by name at E-OPEN; it is not run again under R4;
   - WD-5's "each file" is D38, D39, D57, D76, DB39, DB40, DS, D80, DB80 and DM. The other columns of DI, DC-N, DC-T, DC-A and DC-L are WD-10's and WD-11's;
   - R4 reads "M1 to M16, each on its named tests". Each mutation's failure is recorded by name at R4.

6. (class 5) §8 item 9 reads: "A read of any value of such a column added to the open." `covering_statistics`'s statement, unchanged, lists every column's footer statistics and keeps the covering's paths only; §2.4's arm returns before it for a covering so declared.

7. (a declaration before any code, on the architect's finding; no class of the template's list is claimed, ADV-2026-12-19-04 item 1) §9 also follows ADV-2026-12-18-51 item 7 and ADV-2026-12-18-46 item 4, point 5: a line R7 records that is untrue of the case goes to the advisor; the line beginning "Fields not shown in this view", if R7 shows it reading wrongly for such a column, goes to the human before the merge.

8. (class 3) §10's three bullet heads are labels, not quotations; the human's words are item 5 of state/directives/2026-12-17-the-humans-message-design-direction-for-map-studio-the-finder-prototype-as-reference-panels-history-command-bar-three-rules-a-finishing-pass.md.

9. (ruled before any code, ADV-2026-12-19-03 item 4; no class of the template's list is claimed) §6: R7p also runs the ignored `generate_the_wide_decimal_fixture`, which writes W. R3 also runs the cargo tests of frontends/shell/src-tauri once, which link the engine.

10. (ruled before any code, ADV-2026-12-19-03 item 5, on the reviewer's estimate and this amendment's added tests; not class 8, no overrun exists) §7's ceilings read: `engine/src/dataset.rs` 300; `engine/src/fixture.rs` 250; `engine/tests/wide_decimal_set_aside.rs` 640; `frontends/shell/package.json` 3, for one `e2e:wide-decimal` script line beside the other suites' lines and the comma it needs, and nothing else of that file; the other five files as §7 has them. Total 2,032 over 9 files. An overrun of any of them is class 8, as §7 says.

11. (class 5) §5's sixth declared change reads: "a saved filter naming it is refused when its project is reopened (WK-4, E-REOPEN)." What the Recover path's replay of a recorded filter step naming it does is not run and not claimed; the declared gap stands under ADV-2026-12-19-03 item 6.

### Amendment 2

Made after the two form gates, attempt 2, each FAIL on the same sentence, read at ee6384769716b315c3cc7f0ba56c2427f72a0621 (state/consults/gates/2026-12-19-wide-decimal-above-precision-38-read-as-a-number-form-gate-architect-2.md and state/consults/gates/2026-12-19-wide-decimal-above-precision-38-read-as-a-number-form-gate-reviewer-2.md); a gate round's findings are its results (round 15 (g)). The words are the reviewer's, as ADV-2026-12-19-07 rules them; none is the human's. No build, run or mutation outcome has been seen; no code exists.

1. (class 5, narrowed by both gates) §1, "The covering", fourth bullet, reads: "A file with no `crs` key holding such a covering, opened without a caller's assertion, is no longer judged from that covering's statistics or sample. Where its `geo` metadata carries no `bbox` member, its sanity level is NotChecked with the advisor's reason; where it carries one, the level is read from that member, as today. Opened under a caller's assertion, its level is NotChecked with "no format rule was applied…", as today." In §5's fifth declared change, "holding such a covering," reads "holding such a covering and opened without a caller's assertion,". Proof: `open_inner` (engine/src/dataset.rs) admits a caller's assertion over a file with no `crs` key (R-C6), and `sanity_check` returns NotChecked with "no format rule was applied…" for `CrsProvenance::Asserted` before it reads the `bbox` member or the covering.

2. (class 4, as Amendment 1 item 5) Fixture DG's `geo` metadata also carries `columns.d`, a copy of D39's `columns.geometry` entry: `GeoMeta::parse` (engine/src/geoparquet.rs) refuses a `primary_column` with no `columns` entry before `check_geometry_column` runs.

3. (class 5, narrowed by a gate) Amendment 1 item 5's WD-5 bullet, second sentence, reads: "DI's open is refused (WD-10); `k` is asserted for DC-N and DC-T by WD-11 (i) and (ii); no row asserts the other columns of DC-A or DC-L."
