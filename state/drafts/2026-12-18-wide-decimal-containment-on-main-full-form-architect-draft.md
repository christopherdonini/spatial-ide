**A draft, not a form and not gate evidence:** the architect's draft of the wide-decimal containment's full form for main, under the S1 node, which ADV-2026-12-18-46 item 2 orders (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-46-the-wide-decimal-question-is-two-drafts-the-containments-full-form-drafted-for-main-now-the-open-points.md`), by reading alone. It goes to the advisor, who rules its open points 1 to 3 before any form is committed; the tester's runs P0-1 to P0-5 of its section 3 come first.
*Custodian's filing note (2026-12-18): the architect's hand-back, whole, as it arrived (36951 bytes, sha256 6983da63a5ab09981b6c2feac0bc95ff5f86dc65a42eb435b216249937b542b5); the architect a44b9c5f686ea1ab1, resumed, claude-opus-5-5 alone by the facts script over the whole of its work on the matter, with no call on the main checkout. It was drafted before ADV-2026-12-18-46 was filed and names it without a path.*

---

WIDE-DEC FORM DRAFTED AT ec789aa1: files 7; lines about 1450; tests 21; mutations 11; runs before the commit 5, other runs 2; new user line needed no; open points 7

Read at: main @ ec789aa1548ef678190bb6ac5f1741fcfca8a1ac (D:/wt/read-main-ec789aa1). This is a reading only: nothing was built or run, and nothing was written.

# Draft: the wide decimal set aside by name (preregistration, full form)

- **File (proposed):** `governance/forms/engine/WIDE-DECIMAL-ABOVE-PRECISION-38-SET-ASIDE-BY-NAME-FULL-PREREGISTRATION.md`
- **PLAN node:** `wide-decimal-above-precision-38-read-as-a-number` (S1; ADV-2026-12-18-35 item 6).
- **Authority:**
  - ADV-2026-12-18-46, items 2 to 5 (the form for main now; what the piece is; the assessment's open points; the runs). The custodian files it in the next records commit, so its path is not yet known.
  - ADV-2026-12-18-37, items 3 to 6 (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-37-the-wide-decimal-decided-before-the-tag-a-run-at-release-v0-2-and-main-and-the-architects-assessment.md`).
  - ADV-2026-12-18-35, item 6 (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-35-the-second-batch-of-platform-runs-leads-g-vi-gets-a-node-the-wide-decimal-s1-v0-2s-items-104-and-105.md`).
  - ADV-2026-12-18-40 (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-40-one-more-run-at-v0-1-0-with-polygon-files-and-the-same-files-at-release-v0-2.md`).
  - ADV-2026-11-16-06 (a): the full form and both gates.
  - ADV-2026-11-29-06 item 2: the posture sentences.
  - ADV-2026-12-17-39 item 4: the three rules.
  - ADV-2026-11-18-02 item 2: grounds, architecture.
- **The human's words:** the span below, quoted verbatim from the human's (b) as ADV-2026-12-18-37 item 1 holds their message:
  "every decimal column above precision 38 is set aside by name, whatever its width, for display, filter, style and export, with the file's other columns left usable"
  ADV-2026-12-18-46 item 3 quotes the same span.
- **Evidence filed** (each a consult, not gate evidence):
  - `state/consults/2026-12-18-wide-decimal-run-at-release-v0-2-and-main-tester-report.md` (run 1);
  - `state/consults/2026-12-18-wide-decimal-run-at-v0-1-0-with-polygon-files-tester-report.md` (run 2);
  - `state/consults/2026-12-18-wide-decimal-above-precision-38-architect-assessment.md` (the assessment);
  - the architect's one line on run 2, in the custodian's records commit now running.
- **Drafted by:** the architect, read at main ec789aa1548ef678190bb6ac5f1741fcfca8a1ac. Every decision here is a draft for the gates to check.
- **Form:** full, with both form gates and both build gates. It changes values on the wire (describe), changes what the user is told (a refusal), crosses the engine, kernel and shell seam, and runs past 260 lines.
- **Committed:** before any code; append-only once committed. An amendment made after any outcome has been seen says so in its first line.
- **Committed when:** P0's report is filed (§3; point 2's run comes before the commit), and the advisor has ruled open points 1, 2 and 3 (§12). Any user words those rulings need are the advisor's, given before the worker starts.
- **Order:** P0, then the advisor's rulings, then the form's commit, then the span check (§11), then the form gates, then the build, then the build gates and R7.
- **Why a new file:** no form holds this node.
- **Out of scope:**
  - `release/v0.2`: nothing here names it as a target, and how the form is carried there is the advisor's, after the human's answer.
  - A wide decimal inside a struct or a list (point 3; an S3 lead the custodian records).
  - The words of items 104 and 105.
  - Bundles already made (point 6).
- **Rule (00):** left for the custodian.

## §0. Disclosure: facts and hypotheses

Facts read at ec789aa1 are marked (r). Facts from the runs are marked (run1) or (run2).

**D-1 (r). The resident schema is DuckDB's.**
- `Dataset::open_inner` (engine/src/dataset.rs) takes every field's type from `probe_schema`, which reads DuckDB's Arrow export of `SELECT * FROM read_parquet(...) LIMIT 0` and names each field by DESCRIBE.
- `read_file_names` then selects only `name, num_children` from `parquet_schema(?)`, inside `cancellable`, into the private `NameNode` tree.
- `check_names_align` holds the two counts equal. `check_geometry_column`, `judge_covering` and `admit_identity` follow, in that order.

**D-2 (run1, run2).**
- At precision 39, 57 and 76 (FIXED_LEN_BYTE_ARRAY of 17, 24 and 32 bytes, written by `ArrowWriter` from Decimal256 arrays), the open reports `Float64` and every gate admits the column.
- At 39 every non-null value is wrong. At 57 and 76, 9007199254740993 reads as 9007199254740992.
- At 38 the open reports `Decimal128(38, 0)` and the column is set aside.
- These hold at both tips and at v0.1.0.

**D-3 (r). One type gate serves four paths.**
- `attributes::admit_attribute_type` serves:
  - describe's `projectable` (`kernel/src/skp.rs` `describe_dataset`, through `admit_projection_column` and `type_check`);
  - the live projection (`Dataset::admit_projection`);
  - the filter namespace (`predicate.rs` `namespace_admit`, `filter_surrogate`, `filterable_column_type`);
  - publish (`Dataset::resolve_projection` in the kernel's publish operation, which serves the app's export and `publish-bundle`).
- Its final arm renders the type by `{other}`.
- The style's match goes through `spatial_renderer::compile` (kernel `session_history.rs`, style preparation; publish preflight), which admits text only.

**D-4 (r). Identity refuses by the recorded type.** `identity::admit_column_type` admits the eight integer types only and renders the type by `{other}`.

**D-5 (r). No covering check reads a type.**
- `judge_covering` and `field_path_exists` read names and struct child counts only.
- The covering's paths reach SQL, which DuckDB reads at its own type, in `Dataset::build_sql` and `sanity_check`.

**D-6 (r). The shell parses no type.**
- The shell shows `arrow_type` verbatim (`fieldOptions` in command/fieldCompletion.ts) and reads only `projectable` (`projectionFor` and `projectionSummary` in attributes/projection.ts).
- No shell code parses the type text.

**D-7 (r). What the kernel can use for fixtures.**
- The kernel has no `parquet` dependency (kernel/Cargo.toml).
- The engine has `parquet` 58 as a normal dependency, and its fixture writers sit in `engine/src/fixture.rs` behind the feature `fixture`, which the Cargo.toml comment calls test support only.

**H-1, not established.**
- `parquet_schema` at the pinned DuckDB returns `converted_type`, `precision`, `scale` and `logical_type` for each element. This is read from its source in the assessment, not run.
- The text of `converted_type` and `logical_type`, and the SQL types of the columns, are P0-1's.

**H-2, not established.** What DuckDB does with:
- a decimal declared by its logical type alone (P0-2);
- precision above 76 (P0-3);
- BYTE_ARRAY decimals and a nonzero scale (P0-4);
- a covering of such columns (P0-5).

**H-3, not established.** Whether the workspace's `parquet` crate can write:
- a logical-type-only decimal (its builder may fill the converted type from the logical type);
- a decimal above 76.

## §1. What this piece may and may not claim

**May claim, after the build:**
- Every top-level column whose own footer declares a decimal of precision above 38 is recorded by the open by its declared decimal type. The condition is §2.2's. The type is `Decimal256(p, s)` for 39 to 76; above 76 it is as open point 1 rules.
- That column is set aside by name, with today's refusal texts carrying the recorded type, at:
  - describe's `projectable`;
  - the live projection;
  - the filter namespace;
  - the style's match;
  - the app's export;
  - `publish-bundle --attributes`.
- A declared identity that names it is refused, naming the recorded type.
- Every other column's recorded type is unchanged, and stays usable.
- A saved filter that names it is refused when its project is reopened.

**May not claim:**
- anything about a decimal inside a struct or a list;
- anything about values (none leaves the engine);
- anything about a covering beyond what open point 3 rules;
- anything about `release/v0.2` or v0.1.0;
- anything about bundles already made;
- anything about the app beyond R7;
- any word of cost.

**ADR-006:** the open stays a pure read, and no undo class changes. No MCP change. No SKP shape change. Describe's `arrow_type` and `projectable` values change for such a column (open point 5). No new engine message, unless open point 3 takes (a).

## §2. The change (at ec789aa1)

### §2.1 `engine/src/dataset.rs`, `read_file_names` and `NameNode`

- The statement selects `name, num_children` plus the columns P0-1 names (expected: `converted_type, logical_type, precision, scale`), still one statement inside `cancellable`.
- `NameNode` gains one private field: the node's declared decimal, as `Option<(precision, scale)>`, set by §2.2's condition from those columns.
- The tree's construction and its refusal are unchanged.

### §2.2 The condition (point 2)

A node declares a decimal of precision above 38 when either of these holds, as P0-1 and P0-2 show them:
- its `converted_type` is DECIMAL with `precision` above 38; or
- its `logical_type` is a Decimal with precision above 38.

Width, physical type and DuckDB's own type do not enter.

### §2.3 The record (point 1)

- One new private function, `record_declared_decimals(schema, &file_names)`, called in `open_inner` right after `check_names_align` and before `check_geometry_column`, so that every later check reads the recorded type.
- It pairs the top-level children with the resident fields by position, as `check_geometry_column` does.
- For each pair whose node declares such a decimal, it replaces the field's type by `Decimal256(p, s)`, keeping the name, nullability and metadata. Above 76, open point 1 decides.
- Every other field is kept as it is. No nested field is touched.

### §2.4 Nothing else in the product code

- `attributes.rs`, `predicate.rs`, `identity.rs`, `stream.rs`, the kernel's product code, `protocol/`, `renderer/` and the shell's product code are not changed.
- Their existing arms refuse the recorded type: D-3 and D-4.

### §2.5 The covering (point 4)

As open point 3 rules. The arm it adds, if any, sits in `judge_covering` and reads the `NameNode` declaration along the covering's path.

### §2.6 Test support

- `engine/src/fixture.rs` (feature `fixture`) gains writers for wide-decimal GeoParquet files: through `ArrowWriter` for Decimal256 columns, and through the parquet crate's `SerializedFileWriter` for BYTE_ARRAY decimals and precision above 76.
- Their callers are the tests and the walkthrough fixture generator (open point 4).

## §3. P0, before the form's commit

The tester's run: one untracked engine test in a worktree of its own on main; no app; nothing committed, pushed or installed; no dependency or lockfile change; the holds and the floor, under ADV-2026-12-18-37 item 3.

| Part | What it establishes | The form takes from it |
|---|---|---|
| P0-1 | Every row of `parquet_schema` (all its columns, with their SQL types) for: decimals of precision 38, 39, 57 and 76 written by `ArrowWriter`; a BYTE_ARRAY decimal of 40; a decimal of (40, 5); a struct with a decimal(39) child; a file of only admitted types | §2.1's select and §2.2's exact text |
| P0-2 | Whether the crate writes a decimal with a logical type and no converted type (checked by reading the footer back with `SerializedFileReader`); if so, the open's reported type and its `parquet_schema` row | Whether WD-8 exists, and §2.2's logical arm. If the crate cannot write one: STOP, to the advisor (open point 2) |
| P0-3 | Precision 80, as FIXED_LEN_BYTE_ARRAY(34) and as BYTE_ARRAY: written?; `Dataset::open`'s outcome (and its refusal whole, if any); the reported type; the `parquet_schema` row | Open point 1, and open point 7 if the open fails |
| P0-4 | Scale 5, and BYTE_ARRAY at 39 and 40: written?; the reported type at the open | WD-6 and WD-7's fixtures |
| P0-5 | A covering whose paths reach decimal(39) children of a struct `bbox`, and one whose paths name top-level decimal(39) columns if the open takes single-segment paths: the open's outcome, `covering()` Some or None, the sanity level, and the ids an area query returns against those written; a declared identity naming d39: the refusal whole | Open point 3's choice; WD-10 and WD-11 |

R0 is not needed: no area query's SQL changes.

## §4. Tests, red first on main

### Fixtures

All written by `engine/src/fixture.rs` writers, each file under the test's own TMP, with its sha256 checked before and after its reads. Ids 1 to 5. Decimal values are 9007199254740992, 9007199254740993, 1, -500 and null. Polygon geometry. `k` is Int64, 1 to 5.

| File | Column `d` |
|---|---|
| D38 | FLBA(16), DECIMAL(38, 0) |
| D39, D57, D76 | FLBA(17), FLBA(24), FLBA(32), DECIMAL(p, 0) |
| DB40 | BYTE_ARRAY, DECIMAL(40, 0) |
| DS | FLBA, DECIMAL(40, 5); values 1.00000, -500.00000, null |
| DL | logical-type-only decimal(39, 0), if P0-2 writes it |
| D80, DB80 | FLBA(34) and BYTE_ARRAY, DECIMAL(80, 0), if P0-3 writes them |
| DI | as D39, with an identity declared as `d` |
| DC | as D39, with a covering naming decimal(39) paths (P0-5's shape) |
| DM | every admitted type, a Decimal128(10, 2), a struct, and `d` decimal(39) |
| W | walkthrough fixture `wide-decimal.parquet` (D39's columns plus a text column `zone`), by a new ignored generator `generate_the_wide_decimal_fixture` in kernel/tests/manual_walkthrough_fixtures.rs |

### Tests

Engine tests are in the new `engine/tests/wide_decimal_set_aside.rs`, run through `Dataset::open`, `file_schema`, `admit_projection`, `stream_projected_with_cancel`, `AdmittedPredicate::admit` with `ViewportQuery::with_filter` and `stream_with_cancel`, and `resolve_projection`.

| Test | Asserts | On main |
|---|---|---|
| WD-1 `a_decimal_of_precision_38_keeps_its_type_and_is_set_aside_as_today` | D38: type `Decimal128(38, 0)`; the projection refusal and the filter refusal as today, byte for byte | green |
| WD-2 `a_decimal_above_precision_38_is_recorded_by_its_declared_type` | D39, D57, D76: `d` is `Decimal256(p, 0)`, nullable | red |
| WD-3 `a_decimal_above_precision_38_is_refused_for_projection_by_name` | `["d"]` and `["d","k"]`: `ProjectionError::TypeNotAdmitted`, column `d`, source type `Decimal256(p, 0)` | red |
| WD-4 `a_filter_naming_a_decimal_above_precision_38_is_refused_by_name` | `d = 1`, `d = 9007199254740993` and `d > 0`: `FilterError::ColumnNotFilterable`, column `d`, the reason naming `Decimal256(p, 0)`; no stream is made | red |
| WD-5 `the_other_columns_stay_usable_beside_it` | On each file: `k` projected, values 1 to 5 exact; `k = 3` gives {3}; the unprojected stream gives ids 1 to 5 | green |
| WD-6 `the_set_aside_is_by_precision_whatever_the_width_or_physical_type` | DB40 and D39/D57/D76: recorded; refused as WD-3 | red |
| WD-7 `a_nonzero_scale_is_recorded_with_its_scale` | DS: `Decimal256(40, 5)` | red |
| WD-8 `a_decimal_declared_by_its_logical_type_alone_is_set_aside` (only if P0-2 writes DL) | DL as WD-2 and WD-3 | as P0-2 records |
| WD-9 `a_decimal_above_precision_76_is_set_aside_by_name_as_the_others` (only if P0-3 opens D80) | D80, DB80: the recorded type as open point 1 rules, never `Float64`; refused as WD-3 and WD-4 | red |
| WD-10 `a_decimal_above_precision_38_named_as_the_identity_is_refused_naming_its_declared_type` | DI: `IdentityUnusable`, detail beginning `type is Decimal256(39, 0);` | red (names Float64) |
| WD-11 `a_covering_naming_a_decimal_above_precision_38_<outcome>` | DC: as open point 3 rules | as P0-5 records |
| WD-12 `no_column_but_a_declared_wide_decimal_changes_its_recorded_type` | DM: every field's type equals the type DuckDB exports for it, except `d` | red (at `d` only) |

Engine unit tests, in `engine/src/dataset.rs`'s test module, over constructed `NameNode`s and schemas. This follows `filterable_column_type`'s precedent of a constructed `Field` (E-19):

| Test | Asserts | On main |
|---|---|---|
| WU-1 `the_condition_takes_either_declaration` | A converted-only node and a logical-only node, each at 39, are recorded. At 38 and with no decimal, nothing is recorded | does not compile on main (new function) |
| WU-2 `the_record_follows_the_declaration_whatever_duckdbs_type` | A resident `Binary` and a resident `Float64` beside a declared decimal(39) both become `Decimal256(39, 0)` | as WU-1 |

Kernel tests are in the new `kernel/tests/wide_decimal_set_aside_skp.rs`, through `SkpHost` and the data plane as `kernel/tests/skp_projection.rs` does. The worker reads that harness, `reopenApply` (frontends/shell/src/project/openProject.ts) and `handleReopened` (App.tsx) first.

| Test | Asserts | On main |
|---|---|---|
| WK-1 `describe_across_the_skp_seam_reports_the_declared_type_and_not_projectable` | `FieldInfo` for `d`: `arrow_type` `Decimal256(39, 0)`, `projectable` false; `k` projectable | red |
| WK-2 `a_viewport_query_projecting_it_is_refused_before_the_mint` | `skp.projection_type_not_admitted`, with fields column `d` and arrow_type `Decimal256(39, 0)` | red |
| WK-3 `a_filter_naming_it_is_refused_with_its_code` | `skp.filter_column_not_filterable`, field column `d` | red |
| WK-4 `a_saved_filter_naming_it_is_refused_when_the_project_is_reopened` | A project saved with `"k" = 3`, its saved predicate edited by bytes to `"d" = 1` (the E-REFUSED precedent in frontends/shell/e2e/reopen.mjs); open project through the host; the reply's saved filter issued as the shell issues it: WK-3's code | red |
| WK-5 `publish_bundle_refuses_the_column_through_its_own_program` | `CARGO_BIN_EXE_publish-bundle --attributes d`: nonzero exit, `AttributeUnpublishable` text naming `Decimal256(39, 0)`, no bundle folder; `--attributes k` publishes | red (it publishes today) |
| WK-6 `a_colour_by_match_on_it_is_refused` | `style.set` FillColorMatch on `d`: `style_value_not_admitted`, naming the recorded type | red (names Float64) |

The end-to-end test, from the real shape: `frontends/shell/e2e/wide-decimal.mjs` (new; its entry in `frontends/shell/e2e/README.md`), launched as the suites launch, on fixture W.

| Test | Asserts | On main |
|---|---|---|
| E2E-1 | E-OPEN: the field list after @ in /filter shows `d` with `Decimal256(39, 0)`; the Feature tab's line of fields not shown names `d`; the Table has no `d` column; Colour by does not offer `d`. E-FILTER: `"d" = 1` is refused, and the strip shows its code; `"k" = 3` applies. E-REOPEN: as WK-4, through the window: the strip, the filter panel's line and the Feature tab, each recorded whole for point 5 | red at E-OPEN |

### Mutations

Each is observed by applying it, running the named tests, recording the failure by name, and reverting it.

| Mutation | Turns red |
|---|---|
| M1: `record_declared_decimals` not called | WD-2, WD-3, WD-4, WK-1 |
| M2: the condition reads `>= 38` | WD-1 |
| M3: the condition reads `> 39` | WD-2 (at 39), WD-6 |
| M4: the converted-type arm removed | WU-1 (converted-only node) |
| M5: the logical-type arm removed | WU-1 (logical-only node); WD-8 if it exists |
| M6: the scale recorded as 0 | WD-7 |
| M7: precision above 76 skipped | WD-9 (if it exists) |
| M8: the call moved after `admit_identity` | WD-10 |
| M9: every top-level field rewritten, or paired by name instead of position | WD-12, WD-5 |
| M10: only a resident `Float64` rewritten | WU-2 |
| M11: open point 3's arm removed (if one is added) | WD-11 |

## §5. Predictions, declared unchanged, invalidators, falsification

**Predictions:** each test is red or green on main as its row says, and green after.

**Declared changes:** for such a column only:
- describe's `arrow_type` and `projectable`;
- the batches no longer carry it;
- its projection, filter, style, identity and publish refusals, in today's texts with the recorded type;
- a saved or recovered filter naming it is refused.

**Declared unchanged:**
- every other column's recorded type;
- every existing test's outcome;
- every engine, kernel and shell message text, unless open point 3 takes (a);
- SQL other than the one `parquet_schema` select;
- the wire's shape, project files and session history;
- the bundle format;
- nested fields.

**Invalidators** (each stops the build and goes to the advisor):
1. an existing test changes its outcome;
2. a P0 stop;
3. the build needs a file outside §7, a dependency, a lockfile change, a new `pub` item outside `fixture`, or a change to a nested field's type;
4. a gate finds that a resident type is used to build an array, a cast or an IPC schema for such a column.

**Falsification:** after the build, any of these:
- a column so declared is reported as anything the app admits;
- a value of it is delivered on any path;
- a filter naming it is admitted;
- another column's type changes.

**Declared gaps:**
- nested decimals (the S3 lead);
- a covering, beyond open point 3;
- the Recover path's replay of a recorded filter step (not run);
- logical-only or above 76, if P0 cannot write them;
- bundles already made.

## §6. Instruments and runs

Assertions only. No cost is claimed. The bounds and the machine's rules are each run's brief's.

| Run | What |
|---|---|
| P0 | §3, before the commit |
| R1 | build the engine and kernel tests |
| R2 | red first on main: the new engine and kernel test files, and the e2e suite once |
| R3 | green: the whole engine test run once, then the kernel's once |
| R4 | M1 to M11, each on its named tests |
| R5 | the admission property campaign and `kernel/tests/skp_projection.rs` as regressions |
| R7p, R7 | shell preparation, then `wide-decimal.mjs` at the head, its window strings recorded for point 5, then `reopen.mjs` once as a regression |

## §7. Ceilings

Insertions plus deletions per file, comments and tests counted, by `git diff --numstat origin/main...HEAD` read at a named commit (AUTONOMY §21c). The form and the custodian's records are excepted.

| File | Ceiling |
|---|---|
| `engine/src/dataset.rs` | 220 (160; 60 for WU-1/WU-2; 40 more only if open point 3 takes (a) or (b)) |
| `engine/src/fixture.rs` | 180 |
| `engine/tests/wide_decimal_set_aside.rs` (new) | 600 |
| `kernel/tests/wide_decimal_set_aside_skp.rs` (new) | 380 |
| `kernel/tests/manual_walkthrough_fixtures.rs` | 50 |
| `frontends/shell/e2e/wide-decimal.mjs` (new) | 380 |
| `frontends/shell/e2e/README.md` | 15 |
| **Total** | **1,825 over 7 files** (1,865 with open point 3's arm) |

An overrun is class 8, and this section is never edited to match.

## §8. Block on sight

1. Any change on `release/v0.2`, or in `Cargo.toml` or `Cargo.lock`.
2. Any change to `attributes.rs`, `predicate.rs`, `identity.rs`, `stream.rs`, `protocol/`, `renderer/`, or the product code of the kernel or the shell.
3. A recorded type that is `Float64` or any type `admit_attribute_type` admits, for a column so declared.
4. A changed type for a nested field or for a column not so declared.
5. A condition that reads width or physical type.
6. A new message text other than the advisor's words for open point 3.
7. A new `pub` item outside the `fixture` module.
8. A changed assertion in an existing test.
9. Any value of such a column read at the open.
10. KNOWN-LIMITATIONS words other than the advisor's.
11. A cost or performance claim.

## §9. Gates and posture

- **Form gates:** the architect and the reviewer, after P0 and the advisor's rulings.
- **Build gates:** the reviewer and the architect.
- **Runs:** P0 and R7 are the tester's.
- **Operator:** no walkthrough row. R7 is the app's evidence.

**Posture** (ADV-2026-11-29-06 item 2). This is the drafter's reading; each gate says it in so many words.
- (a) **docs/09: changes nothing.** One existing engine-authored statement selects more of the footer's own schema columns. There is no caller text, grant, network use, extension or parser change, and one more class of column is refused.
- (b) **ADR-019 and ADR-020: change nothing.** No ticket, consumer admission, token, origin or CSP changes. Only which columns a batch may carry.
- (c) **What the page may call: changes nothing.** No command, file under `capabilities/` or payload shape changes. Describe's values change for such a column.
- (d) **Reaches integration binaries.** The engine is linked into:
  - the shell app (frontends/shell/src-tauri);
  - the kernel's `slice-host` (kernel/src/main.rs) and `publish-bundle` (kernel/src/bin/publish-bundle.rs);
  - the development examples (kernel/examples/time-open.rs, kernel/examples/verify-bundle.rs, engine/examples/make-fixture.rs);
  - every cargo integration-test binary.

**The drafter's reading of the architect's checks:**
- Principle 8 (no silent conversion) is kept by recording the file's own declared type.
- Engine only in product code.
- ADR-006: no change.
- docs/08: no claim.
- Scope: the nested case is out.
- No new interface. The one new private function has a product caller, `open_inner`.
- One verbatim quotation (the header).

## §10. The three rules (the human's design direction of 2026-12-17, item 5; ADV-2026-12-17-39 item 4)

- **An operation says which records it will use, and how many when that is known, beside its button:** not touched. No operation or button changes.
- **Scrolling never changes a control that is not open:** not touched.
- **Opening a tool never moves the map:** not touched.

The piece adds a test suite under frontends/shell/e2e and changes no shell product code.

## §11. Rule (00), merge order, KNOWN-LIMITATIONS

- **Rule (00):** the custodian's.
- **Merge order:** on main after P0, the advisor's rulings, the span check, both form gates and both build gates.
- **KNOWN-LIMITATIONS:** not changed by this piece (open point 6).

## §12. Open points (for the advisor)

1. **Precision above 76** (point 1). Arrow has no decimal type above 76.
   - (a) Record the physical type, `FixedSizeBinary(n)` or `Binary`. It is valid, but it names no decimal, and it would leak raw bytes if a binary type is ever admitted.
   - (b) Record `Decimal256(p, s)` with p above 76. It names the declared type with today's texts, but is not a valid Arrow decimal. It is safe only while nothing builds an array, a cast or an IPC schema from the resident field (§5 invalidator 4).
   - (c) Keep `Float64` with a mark. Point 1 forbids it.
   - **Recommendation:** (b), with WD-9 and §8 item 3. Moot if P0-3 shows the open refuses such a file (point 7). No new user line under (a) or (b).
2. **A decimal declared by its logical type alone** (point 2).
   - If P0-2 shows the crate cannot write one, the logical arm has no fixture, and a fixture would need a dependency or a hand-made file. That is a STOP.
   - **Recommendation:** keep the logical arm, pinned by WU-1 over a constructed node, with WD-8 as a declared gap. The advisor rules before the commit.
3. **The covering** (point 4: no existing check refuses it by the recorded type; D-5). With DuckDB reading such a column as DOUBLE, a 17-byte covering gives wrong boxes (the class of item 90).
   - (a) Record the covering unusable: the open succeeds; `describe.covering_bbox` is false; an area query is refused as `no_covering_bbox`, as for a covering naming an absent column today. This needs one new `CoveringFinding` detail, so the advisor's words come before the worker starts.
   - (b) Refuse the open: a new refusal text, and the file's other columns become unusable.
   - (c) Leave it as today, as a declared gap.
   - **Recommendation:** (a), judged from the `NameNode` declaration along the covering's path, whether the path is nested or top-level. That reads nested declarations for the covering alone and records no nested type, so point 3 stays out.
   - The identity needs nothing: D-4 refuses by the recorded type, and its text then names `Decimal256(p, s)` (WD-10).
4. **The fixture writers' `pub` functions** sit in `engine/src/fixture.rs`, behind the test-only feature, as that module's writers do today. Their callers are tests and the walkthrough generator. The kernel has no `parquet` dependency, so its tests cannot write these files themselves.
   - **Recommendation:** as the module's precedent, named here for the architect gate.
5. **SKP version.** Describe's values change for a class of files, and no field changes shape.
   - **Recommendation:** no version change. The form gate confirms.
6. **KNOWN-LIMITATIONS on main.** After the build, main holds the residuals (nested decimals; the covering under (c); above 76 or logical-only if they are gaps).
   - **Recommendation:** no item in this piece. Any words are the advisor's, by a piece of their own.
7. **If P0-3 shows the open refuses a file holding a decimal above 76** (DuckDB failing at bind), the whole file is refused today, and the human's "other columns left usable" fails for it. Reading around the column is outside this form.
   - **Recommendation:** a declared gap, the refusal recorded whole, and the case to the advisor.

## Items 4's points, answered for the form

- **Point 1.** The open records `Decimal256(p, s)` for 39 to 76 (§2.3). The refusal stays at the existing arms, whose texts render the type by `{other}`. **No new line shown to the user is needed.** Above 76: open point 1, with no new line under its options (a) and (b). The only new text this form could need is open point 3 (a)'s covering detail, which comes to the advisor.
- **Point 2.** The condition is §2.2's, taking either declaration. P0-1 and P0-2 come before the commit.
- **Point 4.**
  - Identity: refused by the existing check on the recorded type (D-4; WD-10). No open point.
  - Covering: no existing check refuses it by type (D-5). This is open point 3, to the advisor before the worker starts.
- **Point 5.** Strings the reopen case can show, which R7 records:
  - the Feature tab's line from `unprojectedLine` (FeatureTab.tsx), whose module doc calls it the human's own wording at their sitting (AC10). Its fixed part, verbatim: `Fields not shown in this view: `;
  - the filter panel's line in `FilterPanel` (FilterPanel.tsx), verbatim: `Saved with the project, not applied to the map: `. By my search its words were ruled in ADV-2026-12-04-05. I have not established whether they are the human's;
  - the strip, with the engine's `ColumnNotFilterable` text and the code `skp.filter_column_not_filterable` (the engine's words).
  - A line untrue of the case goes to the advisor, and one of the human's sitting strings goes to the human before the merge.
- **Point 6.** Nothing is ordered. Bundles already made stay as written, and no code reads them back (§5, declared unchanged).

# The runs

These are the assessment's section 7 runs that run 2 has not answered (run 2 answered v0.1.0).

| Section 7 item | Run | What it establishes | Before the commit | The form takes |
|---|---|---|---|---|
| parquet_schema's values | P0-1 | The rows, columns, SQL types and texts | yes | §2.1, §2.2 |
| logical type alone | P0-2 | Writable by the crate; DuckDB's type and row | yes (point 2) | §2.2's logical arm; WD-8; open point 2 |
| above 76 | P0-3 | Writable; open outcome; type; row | yes | open points 1 and 7; WD-9 |
| other widths, nonzero scale, BYTE_ARRAY | P0-4 | Writable; the reported type | yes | WD-6, WD-7 fixtures |
| covering and identity | P0-5 | Today's open, covering, sanity and area-query ids; the identity refusal | yes | open point 3; WD-10, WD-11 |
| what the shell shows, today, after, and at reopen | R7 (with R2's red run of the e2e suite at main) | The window's lines, whole | no | point 5's evidence |
| `publish-bundle --attributes` | WK-5, red at main in R2 | Today it publishes; after, it is refused | no | §1 |

**Where the design differs from section 7:**
- Section 7's widths item asked for values at other widths. The piece sets aside by declaration whatever the width, so P0-4 asks only for writability and the reported type, not values.
- The covering and identity item moves before the commit, because open point 3 needs it.
- The engine-level parts P0-1 to P0-5 can start before this draft is filed, under ADV-2026-12-18-37 item 3's terms.

# The span check (before the form's commit)

The custodian's script lists:
1. every open pull request whose changed files include any of:
   - `engine/src/dataset.rs`;
   - `engine/src/fixture.rs`;
   - `engine/tests/wide_decimal_set_aside.rs`;
   - `kernel/tests/wide_decimal_set_aside_skp.rs`;
   - `kernel/tests/manual_walkthrough_fixtures.rs`;
   - `frontends/shell/e2e/wide-decimal.mjs`;
   - `frontends/shell/e2e/README.md`;
   - the form's own path;
2. every remote branch whose three-dot diff against origin/main (`origin/main...origin/<branch>`) names any of them.

Each hit, with its PR number or branch and the files, goes to the advisor before the commit. `engine/src/dataset.rs` and the e2e README are the likely shared paths.

# Estimates

- **Lines in:** about 1,450.
- **Lines out:** about 10 (the select and `NameNode`).
- **Files:** 7, plus the form. Three files are new.
- **Ceilings:** 1,825 (§7).

# Every file read (this part)

D:/wt/read-main-ec789aa1:
- state/consults/2026-12-18-wide-decimal-above-precision-38-architect-assessment.md (whole)
- governance/forms/engine/COVERING-VALUE-FAULT-ROWS-LEFT-OUT-OF-A-QUERY-WITH-AN-AREA-FULL-PREREGISTRATION.md (headings; the header and §0 D-1, D-2; §0 H-1 to §2.2; §4 to the end; not §0's middle or §3)
- governance/PLAN.yaml (the node and the next two)
- state/directives/…adv-2026-12-18-37….md (whole)
- state/directives/…adv-2026-12-18-35….md (items 6 and 7, by search)
- state/directives/2026-12-18-the-humans-message-the-second-batch-of-platform-runs-are-leads-the-wide-decimal-reproduced-g-vi-has-no-node.md (whole)
- state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-39-…md (whole)
- state/directives/2026-12-17-the-humans-message-design-direction-for-map-studio-…md (its first 29 lines)
- state/consults/2026-12-18-wide-decimal-run-at-release-v0-2-and-main-tester-report.md (its first 57 lines; `write_file`; search)
- engine/src/dataset.rs (`open_inner`, `file_schema`, `read_kv_metadata`, `probe_schema`, `NameNode`, `read_file_names`, `check_names_align`, `judge_covering`, `field_path_exists` start, `admit_identity` start, `check_geometry_column`; search)
- engine/src/attributes.rs (the module doc, `admit_attribute_type`, the `From` arm for `TypeNotAdmitted`, `AdmittedProjection`, `check_geometry_and_identity`, `type_check`, `admit_projection_column`, `admit_projection` start)
- engine/src/identity.rs (`candidate_identity_columns`, `admit_column_type` and its tests)
- engine/src/predicate.rs (`identity_alias_ambiguity` to `duckdb_type_name`)
- engine/src/lod.rs (`identity_file_index`)
- engine/src/lib.rs (the `fixture` module gate)
- engine/src/fixture.rs (search)
- engine/Cargo.toml (the features, dependencies)
- engine/tests/filter_type_admission.rs and engine/tests/admitted_integer_overflow.rs (search)
- kernel/src/skp.rs (describe's schema, `TypeNotAdmitted` and `ColumnNotFilterable` mapping; search)
- kernel/src/session_history.rs (style preparation, `dependencies_json`)
- kernel/src/publish/mod.rs (preflight around `resolve_projection`)
- kernel/src/bin/publish-bundle.rs, kernel/Cargo.toml (search)
- kernel/tests/publish_cli.rs, kernel/tests/skp_projection.rs, kernel/tests/manual_walkthrough_fixtures.rs (search)
- frontends/shell/src (`arrow_type` uses); attributes/projection.ts, feature/FeatureTab.tsx, filter/FilterPanel.tsx, project/reopenNotices.ts, project/openProject.ts (search)
- frontends/shell/e2e/reopen.mjs (search)
- frontends/shell/e2e (README, search)
- repository-wide search for "fn main" and for "Saved with the project, not applied to the map"

From the earlier parts of this task, kept in context:
- the run-2 report;
- ADV-2026-12-18-40;
- ADV-2026-12-18-33;
- main's KNOWN-LIMITATIONS.md.

No run log was read in this part.

# Paths needed and not given

- ADV-2026-12-18-46's filed path (not yet filed).
- frontends/shell/e2e/lib.mjs: the e2e harness, not read.
- kernel/tests/open_project_retry.rs: the reopen harness WK-4 should follow, not read.
- renderer/src/compiled.rs `admit_match_type`: its text at ec789aa1, not read this part.
- The parquet 58 crate's schema builder source, for H-3, which is P0-2's run.
- The DuckDB parquet extension source at the pinned version, for H-1 and H-2; it sits in a target folder now off limits.

# Departures from this brief

1. I read two files not on the "what you read" list, to get the three rules: ADV-2026-12-17-39 and the human's message of 2026-12-17.
2. I read the model form in parts, not whole: its §0 middle and §3 were not read.
3. Run bounds in §6 are left to each run's brief, not given as figures, to keep words of duration out of the form.

REPORT PATH: state/drafts/2026-12-18-wide-decimal-containment-on-main-full-form-architect-draft.md

No call was refused.
