# Open path: a `<name>=<value>` folder's key and the footer's column alignment — full preregistration

- **File:** `governance/forms/engine/OPEN-PATH-HIVE-KEY-AND-FOOTER-COLUMN-ALIGNMENT-FULL-PREREGISTRATION.md`
- **PLAN node:** `open-path-hive-key-and-footer-column-alignment`
- **Authority:**
  - ADV-2026-12-03-13 (items 1, 2, 3, 7, 8, 10, 11);
  - ADV-2026-12-03-14 (items 1 to 12, 14);
  - ADV-2026-12-03-18 (items 1 to 17: the twelve answers, the four changes, the route);
  - all three are advisor rulings under the delegation of 2026-11-13;
  - ADV-2026-11-29-06 item 2 (the posture sentences).
- **Drafted by:** lead-data. Every decision below is a draft that the gates check.
- **Committed before any code:** yes. This form is its own commit, before the branch carries code (ADV-2026-12-03-18 item 17).
- **Form:** full, with both gates (§21a; §25 (e); ADV-2026-12-03-13 item 2).
- **Pins:** code is cited by path and function.
  - The first draft read it at main 86752a4c.
  - This amendment read the following again at main 6fd7886b: `build_tiers`, `write_tier` and `identity_file_index` (engine/src/lod.rs); `probe_schema`, `check_names_align` and the open entry points (engine/src/dataset.rs); every `read_parquet(` line under engine/src; and the reopen path.
  - If the architect's check asks for line-and-hash pins, the custodian adds them at filing (ADV-2026-12-03-18 item 12).
- **Why a new file:** the fix changes a different property from the covering-case form's K2 (which value a column name reads, not which name binds) and from PR 377's form (the tier builder's footer position). Neither form is amended.
- **Rule (00):** _[left for the custodian]_

## §0 Facts and hypotheses

**D-facts (each from a filed record or from the code):**

- **D1.** The engine links DuckDB v1.5.5 through the crates `duckdb` and `libduckdb-sys` 1.10505.0, on main and at v0.1.0 (ADV-2026-12-03-14 item 12).
- **D2.** With the default read, a `<name>=<value>` folder on the file's path replaces the values of the file's column of the same name (case folded) and binds that column at the key's type. A key matching none of the file's columns is appended as an extra column. Source: probe part 1 (state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-probe-tester-report.md), through `Dataset::open_cancellable`:
  - T1 and T2 open, and the projected and publish reads give the folder's value in every row;
  - T3 is refused IdentityUnusable;
  - T4 is refused Source, with a detail that is false about the file;
  - T5 opens with the covering dropped.
- **D3.** Probe part 2 (state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-probe-part-2-tester-report.md):
  - with `hive_partitioning = false` on a bare connection and the path written into the statement, T1 to T5 and CC-6's fixture each bind only the file's own columns, and the count equals the footer's;
  - with the default read, a key folder above the file's parent also replaces the values;
  - a declared identity on T1's fixture opens, and `zone` still reads the folder's value.
- **D4.** Eight engine statements read a user's file through `read_parquet`, and none carries the option.
  - The product reaches five:
    - the two in `probe_schema` (the Arrow export and the `DESCRIBE`), with the path bound as `?`;
    - `covering_sample`, with a quoted literal;
    - `admit_identity`'s identity scan, with a quoted literal;
    - `Dataset::build_sql` (engine/src/stream.rs), with `?`.
  - No product caller reaches the other three (the route read, state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-route-read-architect.md):
    - `SpatialIndex::build_observed` (engine/src/index.rs);
    - `rewrite` (the `COPY`) and `curve_keys` (engine/src/layout.rs), behind the `fixture` feature.
  - `CONFIGURE_SQL` (engine/src/pool.rs) sets nothing about partitioning.
- **D5.** `check_names_align` (engine/src/dataset.rs) refuses only when the schema probe reports fewer columns than the footer. Its doc comment names a `k=v` folder's key as the cause of trailing resident fields.
- **D6.** `identity_file_index` (engine/src/lod.rs) refuses with `Source` when the identity's position in the resident schema is not below n, the footer's column count. `write_tier` reads the footer again, from the file at the dataset's path. The doc comment names a k=v folder's key as the case.
- **D7.** CC-6 (engine/tests/covering_case_collision.rs) asserts the resident names `id, geometry, bbox, year` for a file under `year=2024` that holds no `year` column.
- **D8.** File D in `an_identity_with_no_column_of_its_own_in_the_file_is_refused_and_no_tier_is_written` (engine/tests/lod_tier_builder.rs):
  - it opens a file under `year=2024` with the declared identity `year` (skip_uniqueness_check true) and expects `Err(Source)` from the tier build;
  - the comment above the test records PR 377's mutation: "Taking position 0 where the bound name is not among the file's columns fails it at file D." (verbatim).
- **D9.** Three tests in engine/src/stream.rs's test module pin the statement's text `FROM read_parquet(?)`:
  - `the_where_composition_matrix_matches_the_declared_rule_exactly`;
  - `the_predicate_text_rides_verbatim_never_rewritten_or_case_folded`;
  - `the_projected_select_prefix_places_declared_columns_after_geometry_and_leaves_where_verbatim`.
- **D10.** The oracle in engine/tests/admission_property_campaign.rs (`composed_sql`, `check_composed`):
  - it rebuilds the composition rule as its own string and parses that string, so it does not read the product's text;
  - it accepts a FROM only when `read_parquet` has exactly one child, a `PARAMETER`.
- **D11.** Before `write_tier`, `build_tiers` (engine/src/lod.rs) runs the following, and none of it compares the file with its open (lod.rs never calls `check_source_unchanged`):
  - `linear_unit_of` (the admitted CRS, no file read);
  - the source's `metadata`, `index::content_hash` and `ValidityHeuristic::of`;
  - `tier_directory` and `read_manifest`;
  - the free-disk preflight and the directory's creation.
  - `write_tier` then opens the file, reads its footer again, and calls `identity_file_index` before any other lookup.
- **D12.** A source can be rewritten at its path under an open `Dataset` on Windows (engine/tests/session_identity.rs, `the_pre_check_refuses_by_name_when_the_source_is_replaced_under_an_open_dataset`).
- **D13 (was H1; probe part 3, state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-probe-part-3-tester-report.md, part (d)).** `SELECT * FROM read_parquet(?, hive_partitioning = false)`, with the path bound through `query_arrow`, prepared on a connection configured with `CONFIGURE_SQL`. Disclosed departure: that statement was copied, because `configure_connection` is `pub(crate)`.
- **D14 (was H2; the same report, part (d)).** On that connection, over T1 to T5, CC-6's fixture and the deep fixture:
  - the bound count equals the footer's;
  - the key column's values equal the file's own;
  - no key column or folder value shows.
- **D15 (the same report, part (e)).** A file whose own name is `zone=folder.parquet`, in a folder with no `=`, reads its own `zone` values with the default read and with the option.

**Hypothesis:**

- **H3.** With the option on, DuckDB v1.5.5 has no cause to bind a column the file does not hold:
  - `file_row_number` and `filename` are virtual or option-only, and absent from `SELECT *`;
  - `union_by_name` is not set;
  - `CONFIGURE_SQL` sets only the extension and geoparquet-conversion settings.
  This is a reading. D14 is the run over the named fixtures, and §5's first invalidator is its discriminator for every other file the suites open.

## §1 What the piece may and may not claim

**May claim, once its gates pass:**

- every engine statement that reads a user's file through `read_parquet` reads that file's own columns alone;
- a `<name>=<value>` folder anywhere on the path adds no column and replaces no value;
- an open whose bound column count differs from the footer's, in either direction, is refused under InternalInconsistency;
- a tier build over a source rewritten after its open, whose footer no longer reaches the identity's position, is refused `Source` and writes no tier.

**May not claim:**

- anything about v0.1.0 beyond the KNOWN-LIMITATIONS item's words;
- that a release carries the fix (reserved, ADV-2026-12-03-14 item 14);
- anything about `publish-bundle` beyond the route read's finding that it does not ship;
- that showing a partition's key as a column is supported (ADV-2026-12-03-14 item 3: a later piece with its own ADR);
- anything about a source rewritten after its open beyond T-REWRITE's one shape (N1 at PR 377 stays with `lod-tier-selection`);
- any performance effect.

## §2 Design

### §2.1 The one crate-private place

engine/src/dataset.rs gains one `pub(crate)` function beside `duckdb_literal_path`. It is the one place that spells a read of a user's file. Proposed text, with the name as a draft:

```rust
/// The engine's one spelling of a read of a user's file: the file's own columns alone. A
/// `<name>=<value>` folder on the path adds no column and replaces no value
/// (`hive_partitioning = false`). `arg` is the path argument as the statement gives it: `?` when
/// the path is bound, or a quoted literal from `duckdb_literal_path`.
pub(crate) fn read_parquet_file_only(arg: &str) -> String {
    format!("read_parquet({arg}, hive_partitioning = false)")
}
```

All eight statements build their `FROM` from it:

| Statement | Function | Argument |
|---|---|---|
| S1 | `probe_schema`, the Arrow export | `?` |
| S2 | `probe_schema`, the `DESCRIBE` | `?` |
| S3 | `covering_sample` | `'{p}'` |
| S4 | `admit_identity`'s identity scan | `'{p}'` |
| S5 | `Dataset::build_sql` (stream.rs) | `?` |
| S6 | `SpatialIndex::build_observed` (index.rs) | `'{p}'` |
| S7 | `rewrite`'s `COPY` (layout.rs) | `'{s}'` |
| S8 | `curve_keys` (layout.rs) | `'{src_sql}'` |

The path escaping (`duckdb_literal_path`, and layout.rs's own) is unchanged. The function's text is the only new string, and it reaches no operator.

**Unchanged:**

- the metadata reads: `read_kv_metadata` (`parquet_kv_metadata`), `read_file_names` (`parquet_schema`), `covering_statistics` and `first_row_group_rows` (`parquet_metadata`), and engine/src/rowgroup.rs's metadata read;
- `CONFIGURE_SQL`, since the option is set per statement, as ruled;
- pool.rs's test-module statement, which reads an https URL and no file;
- `files_read` in dataset.rs's test module (ADV-2026-12-03-18 item 3).

**Comments.** The prose that restates `FROM read_parquet(?)` follows the new text:
- the produce-path comment in stream.rs;
- the doc comment in engine/src/trace.rs that states the statement;
- the doc comment above `probe_schema` in dataset.rs.

layout.rs's comment on the shared `SELECT ... FROM read_parquet(...) s` stays true and is unchanged.

### §2.2 `check_names_align`: refuse unequal counts in either direction

- The condition `m < n` becomes `m != n`, under the existing `EngineError::InternalInconsistency`.
- The detail stays today's text, byte for byte, for both directions, and no string is added (ADV-2026-12-03-18 item 1).
- The doc comment loses the folder's key. Proposed text: "The file's n columns are the n resident fields, no more and no fewer. The engine reads only a file's own columns, so a count that differs has no cause the engine knows of; the open is refused rather than show a column the file does not hold."
- With the option on, no known open reaches the `m > n` arm (D14, H3). A direct unit test covers it (§4, T-ALIGN).

### §2.3 `identity_file_index`

- **The arm** stays (ADV-2026-12-03-14 item 6).
- **Its error stays `Source`, with its detail unchanged** (ADV-2026-12-03-18 item 2).
  - No open reaches the arm. A source rewritten at its path after its open does reach it: `write_tier` reads the footer again (D6, D11), and a footer with fewer columns leaves the identity's position past them.
  - In that case the file is the cause, and `Source` says so. T-REWRITE (§4) pins it.
- **Its doc comment** (lead-data's words, for the gates) loses the folder's key and names the rewritten source in its place:

  > The footer position of the column DuckDB bound as the identity: the first byte-equal match of the identity's source column in the resident schema (`Dataset::file_schema`, the field `admit_identity` bound). At the open the file's columns are the resident schema, in the footer's order (`check_names_align` holds the two counts equal), so that position is the file's own column; the footer's name there may differ from the bound name. The footer is read again here, not at the open, so a source rewritten at its path after its open with fewer columns can leave that position past the footer's columns. It chooses no column: a session-ordinal identity, which no column of the file holds, and a position past the footer's columns are refused as `Source`, the file being the cause.

- **Not changed here:** the function's `n > resident` arm (`InternalInconsistency`). A source rewritten after its open with more columns also reaches it. That case is outside this piece and stays with N1 at PR 377.

### §2.4 File D, T-REWRITE, and PR 377's recorded mutation

- **File D** leaves `an_identity_with_no_column_of_its_own_in_the_file_is_refused_and_no_tier_is_written`. That test keeps file C, the session ordinal, and its no-tier assertion.
- **File D becomes its own test, T-D**, in engine/tests/lod_tier_builder.rs: through `Dataset::open_cancellable`, a declared identity `year` (skip_uniqueness_check true) on a file under `year=2024` is refused at open with `IdentityUnusable`, and the detail says the file has no such column.
- **T-REWRITE pins PR 377's mutation again** (ADV-2026-12-03-18 item 5).
  - Its fixture is `identity_source` with the columns `a`, `b`, `c`, `fid` (footer `a, b, c, fid, bbox, geometry`).
  - It is opened through `Dataset::open_cancellable` with the declared identity `fid`, whose uniqueness is checked.
  - It is then written again at the same path with the column `a` alone (footer `a, bbox, geometry`). `fid`'s position at the open, 3, is not below 3.
  - `build_tiers` must give `Err(Source)` whose detail holds "`fid` is not among the file's", and the run's tier folder must hold no `.parquet`.
  - Column 0 of the rewrite is a UInt64, so the mutation "taking position 0" builds tiers from `a` and the test goes red at its Ok arm.
- **The comments.** The comment above the test that keeps file C names only the session-ordinal mutation (red at C). T-REWRITE carries the position-0 mutation and M11.

### §2.5 Portability

- Folder names holding `=` are legal on Windows, macOS and Linux, and the option is DuckDB's, not the operating system's.
- The new tests follow their file's existing OS gate:
  - none in b1_projection_hostile_names.rs or covering_case_collision.rs, unless the file already has one;
  - lod_tier_builder.rs's `cfg_attr(not(windows), ignore)` for T-D and T-REWRITE.
- Fixture paths are where each file's own fixtures are.

### §2.6 Seams and callers

- No new public item. The function in §2.1 is `pub(crate)`.
- Its product callers are `probe_schema`, `covering_sample`, `admit_identity` and `build_sql`.
- Its other callers are `build_observed` (no product caller, as today; the Experimental seams row of the engine's owner's index) and layout.rs (the fixture feature).
- No change to any SKP type, kernel code, protocol/ or frontends/.

## §3 P0 (already run)

| Part | What it measured | Record |
|---|---|---|
| Part 1 | T1 to T5 with the default read, through `open_cancellable` | the probe report (D2) |
| Part 2 | The option on a bare connection; the deep folder; a declared identity on T1's fixture | the part 2 report (D3) |
| Part 3 | The bound statement with the option on a configured connection; the seven fixtures; a file's own name `zone=folder.parquet` | state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-probe-part-3-tester-report.md (D13 to D15) |

## §4 Tests, red first on main

Each open below goes through `Dataset::open_cancellable`.

**Where an open of a key-folder fixture succeeds (T1, T2, T-DEEP, T-DECL, T3 to T5, T5s, CC-6), the test reads two ways and compares:**

- the key-named column is read by the projected canvas read (`resolve_projection`, then `stream_projected_with_cancel`) and by the publish read (`stream_for_publish`, with the same admitted projection), each over the file's true extent;
- the values are compared with the file's own values as written;
- where the key-named column is the identity, the geometry or the covering (T3 to T5, T5s), the comparison is the ids, the WKB bytes, or the N rows the bbox-filtered reads return.

**The O2 tripwire (ADV-2026-12-03-18 item 7):** on each successful key-folder open:
- `ds.file_schema()`'s names equal the arrow-rs footer's names, position by position, with the same count;
- the key-named column's Arrow type equals the footer's.

| Id | File | Fixture | Expected at the head | On main |
|---|---|---|---|---|
| T1 | b1_projection_hostile_names.rs | Utf8 `zone` at `.../kv-zone/zone=folder/f.parquet` | Ok; tripwire holds; both reads give the file's own `zone` values | both reads give `folder` (D2): red |
| T2 | same | as T1, under `ZONE=folder` | as T1 | as T1: red |
| T-DEEP | same | T1's file at `.../kv-deep/zone=folder/sub/f.parquet` | as T1 | values replaced (D3): red |
| T-DECL | same | T1's fixture, declared identity `id` | Ok; `zone` reads the file's own values by both reads | `zone` reads `folder` (D3): red |
| T3 | covering_case_collision.rs | standard spec at `.../kv-id/id=7/f.parquet` | Ok; identity verified over N distinct ids; both reads return the file's ids | refused IdentityUnusable (D2): red |
| T4 | same | `.../kv-geom/geometry=a/f.parquet` | Ok; both reads return the file's WKB | refused Source (D2): red |
| T5 | same | CC-6's spec at `.../kv-bbox/bbox=a/f.parquet` | Ok; `covering()` is Some; `rows_over_true_extent == N`; both reads return N rows | covering dropped (D2): red |
| T5s | admission_format_semantics.rs | the F-6 shape (CrsMode::AbsentKey, StatisticsMode::Disabled, row_group_rows 64, degrees), written by `write_geoparquet` at `.../kv-sample/bbox=a/f.parquet` | Ok; sanity level `sample` | covering dropped, so the level is not `sample`: red (observed at the gate) |
| CC-6 (changed) | covering_case_collision.rs | as today, under `year=2024` | resident names `id, geometry, bbox`; covering kept; N rows | names include `year`: red |
| T-D | lod_tier_builder.rs | file D as today | refused IdentityUnusable at open, the detail naming no such column | opens Ok (D8): red |
| T-REWRITE | lod_tier_builder.rs | §2.4: `a, b, c, fid`, declared `fid`, rewritten as `a` alone at the same path | `build_tiers` gives `Err(Source)` naming `fid`; no tier written | the same: **green** (it pins an existing arm; its red is M10 and M11) |
| T-ALIGN | dataset.rs test module | a NameNode with n children and a schema with m fields | Err(InternalInconsistency) for m = n + 1 and m = n − 1; Ok for m = n | m = n + 1 gives Ok: red |
| T-SCAN (new file) | engine/tests/read_parquet_file_only_scan.rs | engine/src/**/*.rs | exactly one counted line holds `read_parquet(`, in dataset.rs, and it holds `hive_partitioning = false` | eight statements counted, none with the option: red |
| SQL-TEXT | stream.rs's three tests (D9) | — | prefixes read `FROM read_parquet(?, hive_partitioning = false)` | the old prefix: red |
| ORACLE | admission_property_campaign.rs | — | see below | not a red-first test |

T5s is the only fixture that reaches `covering_sample`. `sanity_check` returns before it unless no CRS rule applied, the covering is addressable and statistics are absent.

**How T-SCAN reads a file (ADV-2026-12-03-18 item 4).** It reads each engine/src/**/*.rs file as text, line by line, lower-cased for the match, and counts the lines that hold `read_parquet(`, except the following:

- **A comment line:** one whose first non-blank characters are `//`, which covers `//`, `///` and `//!`.
  - A code line with a trailing comment counts as code, and so does a `/* */` block.
  - Both fail closed: they can add a line to the count, never hide one.
- **A test module:**
  - It opens at a line that is exactly `#[cfg(test)]` at column 0, provided the next non-blank line starts with `mod ` at column 0 and ends with `{`.
  - It runs through the first later line that is exactly `}`, the closing brace of a top-level item under rustfmt.
  - A `#[cfg(test)]` on any other item (trace.rs's `TEST_LOCK`, cancel.rs's fields and functions) opens nothing.
  - An opener with no closing line fails the test.

The scan pins the spelling `read_parquet(` in any case. It cannot catch a spelling that splits the name or puts a space before `(`; §8 item 1's reading at the gate covers that. **S6 to S8 have no other pin:** no behavioural test reaches them (M8).

**The oracle (ADV-2026-12-03-18 item 9: the covering and count oracles are unchanged).**

- `composed_sql` restates the FROM as `read_parquet(?, hive_partitioning = false)`.
- `check_composed`'s FROM rule becomes: the table function `read_parquet` with exactly two children:
  - the first is a `PARAMETER`;
  - the second is a `COMPARISON` of type `COMPARE_EQUAL`, whose left side is a column reference named `hive_partitioning` and whose right side is a `CONSTANT` false.
- Every other FROM is refused, including the old one-child form. The refusal text follows ("FROM is not exactly read_parquet(?, hive_partitioning = false)").
- Its parameter count stays five, and its P3 walk and forbidden list are unchanged.
- The tree shape is my reading of DuckDB's named table-function argument. The gate observes it when the campaign runs green.
- The oracle checks its own string, so it is a restatement and not a red-first test. SQL-TEXT and T-SCAN pin the product's text. The module doc's statement of the rule follows.

**One run through the app (ADV-2026-12-03-18 item 14).**
- The three probes and the tests above stop at the engine. `Dataset::build_sql` builds the one statement that the canvas read and the publish read use.
- So one e2e suite runs at the head, at the dev port the brief names, once (§6, R6). The proposed suite is `regression`; the architect's form gate confirms it or names another, with its reason.

**Mutations.** The reviewer's gate runs each one within its bound (§6).
- Removing the option from one statement alone means writing that statement's `read_parquet(` text inline without the option.
- T-SCAN is then red too, by construction, but the named test below is the pin.

| Id | Mutation | Test expected red | Why |
|---|---|---|---|
| M1 | S1 alone (Arrow export) | CC-6 (changed); also T4 | Arrow binds `year` (4 columns) against DESCRIBE's 3, so `probe_schema` refuses InternalInconsistency; T4's geometry exports as Utf8 and is refused Source |
| M2 | S2 alone (DESCRIBE) | CC-6 (changed) | the count mismatch in the other direction |
| M3 | S3 alone (`covering_sample`) | T5s | `bbox.xmin` on a Utf8 `bbox` fails to bind, so the open gives Err(Query) |
| M4 | S4 alone (the identity scan) | T3 | `id` reads 7 in every row: N rows, 1 distinct, refused IdentityUnusable |
| M5 | S5 alone (`build_sql`) | T1 (both reads give `folder`); SQL-TEXT | values replaced at read time |
| M6 | the option removed from §2.1's function | T1 to T5, T-DEEP, T-DECL, T5s, CC-6, T-D, T-SCAN | every statement |
| M7 | `check_names_align` back to `m < n` | T-ALIGN | the m = n + 1 case |
| M8 | S6, S7 or S8 inline without the option | T-SCAN only | no behavioural test reaches them: `build_observed` has no product caller, spatial_index.rs's fixtures sit under no `=` folder, and layout.rs is fixture-only |
| M9 | CC-6's former mutation MKV | retired | CC-6's mutation is now M1, M2 or M6 |
| M10 | PR 377's recorded mutation: `identity_file_index`'s not-found arm returns `Ok(0)` | T-REWRITE | column `a` is a UInt64, so the build returns Ok and writes tiers |
| M11 | the not-found arm's error made `InternalInconsistency` | T-REWRITE | the test expects `Source` (ADV-2026-12-03-18 item 2) |

## §5 Predictions, declared changes, unchanged, invalidators, falsification

**Predictions:**
- every test in §4's table except T-REWRITE and ORACLE is red on main, as the table says, and green at the head;
- T-REWRITE is green on main and at the head;
- M1 to M8, M10 and M11 turn their named tests red;
- R6's suite exits 0.

**Declared changes visible to an operator:**

- a file under a `<name>=<value>` folder no longer shows `<name>` as a column when the file holds no such column. `describe.schema` loses that column, with no change to wire code;
- such a file's own column of that name reads the file's values;
- T3, T4 and T5's fixtures open with their identity, geometry and covering;
- an open with unequal counts in either direction is refused InternalInconsistency, which no known file reaches.

**Saved projects (ADV-2026-12-03-14 item 8; ADV-2026-12-03-18 item 8).** A project saved on main whose workspace names a column that came only from a folder's key:

| Saved item | What the app shows on reopen | Code path | Test |
|---|---|---|---|
| Filter, or enabled clauses, naming the key-only column | **The reopen opens, with no notice for the dataset or the column:** `DatasetRef::check` compares only the file's observation and the admission claims, and both are unchanged.<br>**The filter panel shows "Applied: <the saved predicate>":** the filter or clauses are written as the view's filter in the admission's turn.<br>**The first look is refused before any ticket:** `skp.filter_unknown_column`, with the column.<br>**Where it shows:** the canvas's refusal strip, with the code, the message "refused: `<column>` is not a column this dataset carries" and a Dismiss button. The canvas draws nothing, and a saved view that applies still places the camera. The filter panel's own refusal block stays empty. The table tab in its filtered scope shows the same refusal in its own block.<br>**Dismiss hides the strip only:** each settled pan or zoom issues under the same filter, is refused again, and shows the strip again.<br>**The way out:** Clear or Apply in the filter panel, or a clause-card change that leaves no enabled clause naming the column. Each commits only a filter that was issued, and the canvas fills. The strip then clears on Dismiss or at the next pan or zoom whose query is issued.<br>**A disabled saved clause:** one naming the column is refused at its card when it is enabled. | kernel/src/project/mod.rs `Projects::open_project`, `opened_of`; kernel/src/dataset_ref.rs `DatasetRef::check`; kernel/src/skp.rs `viewport_query_build_error_of`, `predicate_admit_error_of`, `filter_error_of`; engine/src/predicate.rs `FilterError::UnknownColumn`'s Display; frontends/shell/src/App.tsx `handleReopened`, the `[admitted]` effect's first look, `reportViewportOutcome`, `attention.viewportRefusal`, `makeDebouncedViewportQuery`, `applyFilter`, `changeClauses`; frontends/shell/src/project/openProject.ts `reopenApply`; frontends/shell/src/filter/FilterPanel.tsx; frontends/shell/src/streaming/viewportStreamManager.ts `requestViewport`; frontends/shell/src/table/TableTab.tsx | No test pins the reopen path's refused first look; no new kernel or shell test is added (ADV-2026-12-03-18 item 8). Pinned in part: kernel/src/skp.rs `filter_unknown_column_maps_to_its_code_and_field`; frontends/shell/src/App.reopen.test.tsx T-8 (the first look runs under the saved filter); frontends/shell/src/App.command.test.tsx (a refused typed filter's and clause's display, outside the reopen path) |
| Colour by naming the key-only column | Not restored. Notice O-18 (`colourByNotRestoredNotice`, frontends/shell/src/project/reopenNotices.ts); the rest of the style applies. | `reopenApply` and `readStyleDocument`, given the reopened data's columns (`handleReopened`) | Existing: style/document.test.ts, openProject.test.ts |
| Declared identity on the key-only column | **The project is not opened.**<br>`open_under` passes the saved declaration with skip_uniqueness_check false, because the wire has no field for it (kernel/src/skp.rs, `host_minted_identity_declaration`).<br>`admit_identity`'s declared arm refuses `IdentityUnusable`, naming no such column, so `OpenFailure::Open` follows.<br>The shell shows the engine refusal with notice R-ENG (`ENGINE_REFUSAL_NOTICE`).<br>On main, such a save was possible only for a one-row file, since the uniqueness check needs as many distinct values as rows. | kernel/src/project/mod.rs `Projects::open_project`; kernel/src/dataset_ref.rs `mapped_column`; engine/src/dataset.rs `admit_identity`; frontends/shell/src/project/openProject.ts | T-D pins the engine's refusal; App.reopen.test.tsx T-11 pins the shell's engine-refusal line |

- A saved identity that names a key colliding with one of the file's own columns (T3's shape) now reopens with the file's own values.
- Published bundles are static and unaffected.

**Unchanged:** as §2.1, plus kernel/src, protocol/, frontends/, renderer/, every Cargo manifest and the lockfile, docs/, and the ADRs. ADR-021's text states no `read_parquet` string.

**Invalidators:**
- an existing engine or kernel test that is newly refused at open by §2.2 at the head. That would mean a cause of an extra bound column with the option on: the work stops and goes to the advisor, and ADV-2026-12-03-14 item 5 reopens;
- R6's suite failing a step at the head. The run's report goes to the advisor, and there is no second run without the advisor's word.

**Falsification:** at the head, any test in §4 reads a value its file does not hold, or a name at a position that differs from the footer's.

## §6 Instruments and heavy runs

**Instruments:**
- the arrow-rs footer reader (the engine's existing `parquet` dependency) for the tripwire;
- DuckDB's `json_serialize_sql` for the oracle;
- the engine's own reads for the values;
- the e2e suite's own per-step table for R6.

**Heavy runs, each with a bound.** These bounds are proposals, not measurements.
- When a run reaches its bound, the agent stops that run and reports it as it fell (ADV-2026-12-03-14 item 13). The report goes to the advisor with what was running.
- No bound is raised without the advisor's word (ADV-2026-12-03-18 item 10).

| Id | Run | Bound |
|---|---|---|
| R1 | The engine's test build in the worker's fresh target | 30 min |
| R2 | Red first on main: §4's test files at main, with the new tests applied | 15 min |
| R3 | Green at the head: the engine suite, then kernel's dataset_ref.rs and project_save.rs | 45 min |
| R4 | Each of M1 to M8, M10 and M11: one test file per mutation, with the incremental build | 15 min each |
| R5 | admission_property_campaign.rs at the head | 20 min |
| R6p | The shell's preparation for R6: `npm ci` in frontends/shell and renderer/bundle-viewer, then the shell's build | 20 min |
| R6 | `npm run e2e:regression` (or the suite the architect names), once, at the head, at the dev port the brief names, with one warm-up launch allowed on a fresh target. The run's report, the app's stderr and the session log are copied right after it | 45 min from the first launch |

## §7 Ceilings (§21c counting: insertions plus deletions, tests and comments included)

The count is `git diff --numstat origin/main...HEAD -- . ':(exclude)<this form>'`. An overrun is filed as class 8.

| File | Estimate | Ceiling |
|---|---|---|
| engine/src/dataset.rs | 60 | 80 |
| engine/src/stream.rs | 12 | 20 |
| engine/src/trace.rs | 2 | 4 |
| engine/src/index.rs | 2 | 4 |
| engine/src/layout.rs | 6 | 10 |
| engine/src/lod.rs | 8 | 12 |
| engine/tests/b1_projection_hostile_names.rs | 170 | 220 |
| engine/tests/covering_case_collision.rs | 170 | 220 |
| engine/tests/admission_format_semantics.rs | 50 | 70 |
| engine/tests/lod_tier_builder.rs | 85 | 110 |
| engine/tests/admission_property_campaign.rs | 20 | 30 |
| engine/tests/read_parquet_file_only_scan.rs (new) | 55 | 75 |
| KNOWN-LIMITATIONS.md | 12 | the advisor's words plus 4 |
| **Total** | **≈652** | **800** |

That is 12 files plus the form, over §21c's 150 lines and 8 files.

## §8 Block on sight

1. Any `read_parquet` statement under engine/src, outside comments and `#[cfg(test)]` modules, that does not take its text from §2.1's function.
2. A change to a `parquet_schema`, `parquet_kv_metadata` or `parquet_metadata` statement, or to `CONFIGURE_SQL`.
3. A new public item, or §2.1's function wider than `pub(crate)`.
4. `check_names_align` accepting unequal counts, refusing under any error but `InternalInconsistency`, or with a detail other than today's text.
5. A §4 open that does not go through `Dataset::open_cancellable`, or a successful key-folder open (T1, T2, T-DEEP, T-DECL, T3 to T5, T5s, CC-6) that is not read by both the projected read and the publish read against the file's own values.
6. Any change under kernel/src, protocol/, frontends/, renderer/, capabilities/, docs/adr/ or docs/01, or to a Cargo manifest or the lockfile.
7. Any new operator-facing string.
8. KNOWN-LIMITATIONS text other than the advisor's filed words (§11).
9. A change to the oracle beyond `composed_sql`'s FROM, the FROM-children rule, its refusal text and the module doc's statement of the rule.
10. A ceiling overrun not filed as class 8.
11. `identity_file_index`'s not-found arm under any error but `Source`, or with its detail changed; T-REWRITE or T-D accepting an error other than the one §2.4 names.
12. A bound raised, or a heavy run repeated, without the advisor's word.

## §9 Gates

**Gates:**
- **Architect.** The form gate, then the build gate (§21a, §25 (e)). The form gate confirms R6's suite or names another, with its reason.
- **Reviewer.** Runs R2 to R5 and M1 to M8, M10 and M11 within their bounds, and records each named red.
- **Suites.** R6 runs once at the head, before the merge check.

**Posture (ADV-2026-11-29-06 item 2).** Each gate says, for each of the following, "changes nothing", "changes" (with what, and on which lines) or "cannot say":

- (a) what docs/09 covers, read whole;
- (b) how the data plane admits a consumer (ADR-019, ADR-020);
- (c) what the page may call: the app's commands and the files under `capabilities/`.

**Sentence (a) speaks in so many words to two changes** (ADV-2026-12-03-18 item 15): the FROM of the statement a filter is composed into, and the rule of the campaign's oracle for that statement's shape.
- The form gate speaks to §4's oracle rule and §8 item 9; each build gate speaks to the diff.
- A gate that says "changes" or "cannot say" there brings the piece to the human, and the advisor drafts their words.

**The drafter's reading, for the gates to confirm or correct:**

- **(a) changes nothing.**
  - docs/09's section "Predicate admission (control-plane filter parsing)" covers the parser that admits caller-authored predicate text: statically linked, with no runtime extension fetch.
  - **The FROM.** The piece changes the FROM a filter is composed into from `read_parquet(?)` to `read_parquet(?, hive_partitioning = false)` (`Dataset::build_sql`). That is a constant the engine writes, outside the predicate's text, which still rides verbatim after `WHERE` (SQL-TEXT).
  - **The admission parser.** The parser and what it admits are unchanged. The option needs no extension load: it prepared on a connection with autoload and autoinstall off (D13).
  - **The oracle's FROM rule** (§4's oracle, §8 item 9). It used to accept exactly one child, a `PARAMETER`. It now accepts exactly two, that `PARAMETER` and the one constant `hive_partitioning = false`, and refuses every other FROM, the old form included. Its P3 walk and forbidden list are unchanged.
  - **The predicate's text.** Neither change admits any predicate text beyond what is admitted today.
  - **Nothing else docs/09 covers is touched:** no grant, network access, socket or credential.
- **(b) changes nothing.** No protocol/ or data-plane file is in scope.
- **(c) changes nothing.** No command and no capabilities file is in scope.

## §10 Rule (00) and merge order

_[the custodian's list]_

**Merge order (ADV-2026-12-03-14 item 11; ADV-2026-12-03-18 item 11):**

- item 85's pull request (PR 378, governance/forms/root/KNOWN-LIMITATIONS-ITEM-85-OPEN-PATH-HIVE-KEY-PREREGISTRATION.md) merges first, and this fix's branch is cut from a main that holds it;
- this fix then merges to main ahead of PR 364, 369, 370, 371 and text-id;
- each of those then takes main in at its turn, by a merge commit with the reviewer's narrow read. That read lists each `read_parquet` statement under engine/src at the merged head and says whether it carries the option; T-SCAN's pass at that head is cited with it;
- PR 370 takes main in once before its merge check (ADV-2026-12-03-03).

## §11 KNOWN-LIMITATIONS

- **Basis.** Item 85 is on main before the fix's branch is cut (§10).
- **The fix revises item 85:**
  - the v0.1.0 paragraph keeps the fault, by the code at the tag;
  - the "On main" paragraph says what the fix does (a folder `<name>=<value>` adds no column and replaces no value) and what the operator loses (a key no longer shows as a column; ADV-2026-12-03-14 item 3);
  - it carries the saved-project rows of §5.
- **The words are the advisor's** (ADV-2026-12-03-18 item 16).
  - Lead-data drafts the revised words with the form's first build, with a clause check against the code, from §5's rows as completed.
  - The draft goes to the advisor before its commit.
  - No KNOWN-LIMITATIONS text lands except the advisor's filed words (§8 item 8).

## Amendments

_(none)_

## Amendment 1 — 2026-12-03 — the custodian's: the Rule (00) line and §10's list

*The two places this form left for the custodian (the header's Rule (00) line and §10's first paragraph) read as this amendment gives them. Nothing above is edited; the "_(none)_" above is the text as the form was committed. Computed by script at main 64bd6f8ce47242852c679cce20d592832e4a5ff9, by `git diff --name-only <main>...<head>` over §7's twelve code and test files, for every open pull request (`gh pr list --state open`) and every in-progress PLAN node's branch not yet in main: 15 heads in all.*

1. **The piece's paths** are §7's: six files under engine/src, six under engine/tests (one of them new), and KNOWN-LIMITATIONS item 85. None is under protocol/, so the rule of one protocol/ piece at a time is not engaged.
2. **Paths shared with an open pull request or an in-progress branch:**
   - `engine/src/dataset.rs`: PR 369, PR 370, PR 371, the branch cut/text-id-opens-for-the-session-by-row-position (aac98c7a, no pull request);
   - `engine/src/stream.rs`: PR 364, PR 369, PR 370, PR 371, the branch cut/text-id-opens-for-the-session-by-row-position (aac98c7a, no pull request);
   - `engine/src/trace.rs`: PR 364, PR 369, PR 371, the branch cut/text-id-opens-for-the-session-by-row-position (aac98c7a, no pull request);
   - no open pull request or in-progress branch touches `engine/src/index.rs`, `engine/src/layout.rs`, `engine/src/lod.rs`, `engine/tests/b1_projection_hostile_names.rs`, `engine/tests/covering_case_collision.rs`, `engine/tests/admission_format_semantics.rs`, `engine/tests/lod_tier_builder.rs`, `engine/tests/admission_property_campaign.rs`, `engine/tests/read_parquet_file_only_scan.rs`.
3. **KNOWN-LIMITATIONS item 85** is claimed by no other piece: none of the 15 heads holds item 85's commit 9d570ea9, so none can carry the item's lines.
4. **The order.** The heads that share a path are exactly those §10's merge order names (PR 364, 369, 370, 371 and text-id). That order is the advisor's (ADV-2026-12-03-14 item 11; ADV-2026-12-03-18 item 11): this fix merges first, and each of them then takes main in at its turn by a merge commit with the reviewer's narrow read, as §10 says.
5. **Beside it, on disjoint paths:** PR 379 (engine/src/cancel.rs), and the node engine-cancel-first-interrupt-pinned-by-a-test (cancel.rs's test module and engine/README.md; ADV-2026-12-03-20, `state/directives/2026-12-03-advisor-ruling-adv-2026-12-03-20-the-first-interrupt-node-goes-ahead-as-the-read-shapes-it-six-defaults-the-macos-job-once-more.md`).

## Amendment 2 — 2026-12-03 — the amendment ADV-2026-12-03-23, -24 and -25 order (drafted by lead-data)

*Each change gives the section, the Old as it stands in the form above, and the New. Where an Old and a New are given, the New is read in place of the Old; nothing above is edited.*

*Each Old and New below is the exact text inside its fence. Each Old occurs once in the form above. Where a New is a gate's "as given", it is the text inside that gate's code-span delimiters, byte for byte; where a fence's text begins with a space, so does the place it is read into.*

### (1) The spelling `hive_partitioning = 0`, and E-2 reworded to probe part 4's tree

*Ruling: ADV-2026-12-03-25 items 1 to 4; ADV-2026-12-03-23 item 3, first branch, and item 7. Probe part 4: state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-probe-part-4-tester-report.md. D3, D13 and D14 stay as they are: they record what parts 2 and 3 ran with `false`.*

**1. §0, a new D-fact after D15.** Finding: part 4 is the run for the spelling the form now takes. Worded by lead-data from part 4's report, items 1 to 3.

Old (once):
```text
- **D15 (the same report, part (e)).** A file whose own name is `zone=folder.parquet`, in a folder with no `=`, reads its own `zone` values with the default read and with the option.
```
New:
```text
- **D15 (the same report, part (e)).** A file whose own name is `zone=folder.parquet`, in a folder with no `=`, reads its own `zone` values with the default read and with the option.
- **D16 (probe part 4, state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-probe-part-4-tester-report.md).** On DuckDB v1.5.5, on a connection configured with a copy of `CONFIGURE_SQL`'s statement (disclosed departure: `configure_connection` is `pub(crate)`):
  - `json_serialize_sql` over `SELECT * FROM read_parquet(?, hive_partitioning = 0)` gives a FROM of type `TABLE_FUNCTION` whose `FUNCTION` `read_parquet` (is_operator false) has two children: a `PARAMETER`, and a `COMPARISON` of type `COMPARE_EQUAL` whose left side is a `COLUMN_REF` with `column_names` [`hive_partitioning`] and whose right side is a `CONSTANT` of type `INTEGER`, value 0. It holds no `CAST`;
  - over `SELECT * FROM read_parquet(?, hive_partitioning = false)` the right side is instead a `CAST` (not a try-cast) to `BOOLEAN` of the `VARCHAR` `CONSTANT` `f`;
  - by the tester's application of `forbidden_in`'s logic to the FROM node alone, the `0` spelling's FROM holds two nodes that walk reports, the `TABLE_FUNCTION` ref and the `FUNCTION` `read_parquet`; the `false` spelling's holds a third, the `CAST`;
  - `SELECT * FROM read_parquet(?, hive_partitioning = 0)`, with the path bound through `query_arrow`, prepared. Over T1 to T5, CC-6's fixture and the deep fixture, the bound count equals the footer's, the first five values of the key's column equal the file's own wherever the file holds that column, and no key column or folder value shows (CC-6's bound result has no `year`).
```

**2. §0 H3.** Finding: H3's run is now D16 for the product's spelling. Worded by lead-data.

Old (once):
```text
D14 is the run over the named fixtures
```
New:
```text
D14 (with `false`) and D16 (with `0`, the spelling §2.1 takes) are the runs over the named fixtures
```

**3. §2.1, the proposed doc comment.** Finding: the spelling (ADV-2026-12-03-25 item 1). Worded by lead-data.

Old (once):
```text
(`hive_partitioning = false`). `arg` is
```
New:
```text
(`hive_partitioning = 0`). `arg` is
```

**4. §2.1, the proposed body.** Finding: the spelling. Worded by lead-data.

Old (once):
```text
format!("read_parquet({arg}, hive_partitioning = false)")
```
New:
```text
format!("read_parquet({arg}, hive_partitioning = 0)")
```

**5. §2.2.** Finding: the claim now rests on D16 as well. Worded by lead-data.

Old (once):
```text
no known open reaches the `m > n` arm (D14, H3).
```
New:
```text
no known open reaches the `m > n` arm (D14, D16, H3).
```

**6. §3, the P0 table.** Finding: part 4 is not listed (ADV-2026-12-03-23 item 7). Worded by lead-data.

Old (once):
```text
| Part 3 | The bound statement with the option on a configured connection; the seven fixtures; a file's own name `zone=folder.parquet` | state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-probe-part-3-tester-report.md (D13 to D15) |
```
New:
```text
| Part 3 | The bound statement with the option on a configured connection; the seven fixtures; a file's own name `zone=folder.parquet` | state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-probe-part-3-tester-report.md (D13 to D15) |
| Part 4 | The parse of `hive_partitioning = false` and of `hive_partitioning = 0` by `json_serialize_sql`; the bound statement with `hive_partitioning = 0` on a configured connection; the seven fixtures | state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-probe-part-4-tester-report.md (D16) |
```

**7. §4, T-SCAN's row.** Finding: the spelling (ADV-2026-12-03-23 item 3 names T-SCAN). Worded by lead-data.

Old (once):
```text
and it holds `hive_partitioning = false` |
```
New:
```text
and it holds `hive_partitioning = 0` |
```

**8. §4, SQL-TEXT's row.** Finding: the spelling (ADV-2026-12-03-23 item 3 names SQL-TEXT). Worded by lead-data.

Old (once):
```text
prefixes read `FROM read_parquet(?, hive_partitioning = false)` |
```
New:
```text
prefixes read `FROM read_parquet(?, hive_partitioning = 0)` |
```

**9. §4, the oracle: `composed_sql`.** Finding: the spelling. Worded by lead-data.

Old (once):
```text
restates the FROM as `read_parquet(?, hive_partitioning = false)`.
```
New:
```text
restates the FROM as `read_parquet(?, hive_partitioning = 0)`.
```

**10. §4, the oracle: the FROM's second child.** Finding: the reviewer's E-2, first New, reworded to part 4's printed tree (ADV-2026-12-03-23 item 3; ADV-2026-12-03-25 item 4). Worded by lead-data from part 4's report, item 1.

Old (once):
```text
whose left side is a column reference named `hive_partitioning` and whose right side is a `CONSTANT` false.
```
New:
```text
whose left side is a column reference (`COLUMN_REF`) whose `column_names` are exactly [`hive_partitioning`] and whose right side is a `CONSTANT` of type `INTEGER` whose value is 0, with no `CAST` (D16).
```

**11. §4, the oracle: the refusal text.** Finding: the spelling. Worded by lead-data.

Old (once):
```text
("FROM is not exactly read_parquet(?, hive_partitioning = false)")
```
New:
```text
("FROM is not exactly read_parquet(?, hive_partitioning = 0)")
```

**12. §4, the oracle: where the tree shape comes from.** Finding: the reviewer's E-2, third New, reworded to say part 4 printed the tree (ADV-2026-12-03-23 item 3). Worded by lead-data from part 4's report, items 1 and 2.

Old (once):
```text
The tree shape is my reading of DuckDB's named table-function argument. The gate observes it when the campaign runs green.
```
New:
```text
The tree shape is the one probe part 4 printed for `hive_partitioning = 0` on DuckDB v1.5.5 (D16): the `FUNCTION` `read_parquet` has the two children above and no third, and the equality holds no `CAST`. For `hive_partitioning = false` part 4 printed a right side that is a `CAST` to `BOOLEAN` of the `VARCHAR` `CONSTANT` `f`, which the walk of the whole statement would report as `node class CAST` for every admitted predicate (the reviewer's form gate, E-2); so §2.1 spells the option `0` (ADV-2026-12-03-25 item 1). The gate observes the tree again when the campaign runs green.
```

**13. §9, the drafter's reading (a): The FROM.** Finding: the spelling. Worded by lead-data.

Old (once):
```text
to `read_parquet(?, hive_partitioning = false)` (`Dataset::build_sql`)
```
New:
```text
to `read_parquet(?, hive_partitioning = 0)` (`Dataset::build_sql`)
```

**14. §9, the drafter's reading (a): The admission parser.** Finding: the fact for the product's spelling is D16. Worded by lead-data.

Old (once):
```text
autoload and autoinstall off (D13).
```
New:
```text
autoload and autoinstall off (D13 for `false`; D16 for `0`, the spelling §2.1 takes).
```

**15. §9, the drafter's reading (a): The oracle's FROM rule.** Finding: the reviewer's E-2, fifth New, reworded to part 4's tree, with ADV-2026-12-03-25's clause (items 2 and 3). Worded by lead-data.

Old (once):
```text
and the one constant `hive_partitioning = false`, and refuses every other FROM, the old form included. Its P3 walk and forbidden list are unchanged.
```
New:
```text
and the option `hive_partitioning = 0` (an equality whose left side is the column reference `hive_partitioning` and whose right side is the integer constant 0, as probe part 4 printed it, D16), and refuses every other FROM, the old form included. Its forbidden list, its walk of the predicate's operands, its count of five parameters, and its walk of the whole statement with the two entries that walk sets aside today (the table function, as `table ref TABLE_FUNCTION` and as the function `read_parquet`) are unchanged, byte for byte: by part 4, the new FROM holds no node that walk would report beyond those two.
```

### (2) §8 item 9

**16. §8 item 9.** Finding: the architect's D-3. Ruling: ADV-2026-12-03-25 item 3; ADV-2026-12-03-23 item 3. As given: the architect's form gate, D-3, New, verbatim.

Old (once):
```text
9. A change to the oracle beyond `composed_sql`'s FROM, the FROM-children rule, its refusal text and the module doc's statement of the rule.
```
New:
```text
9. A change to the oracle beyond `composed_sql`'s FROM, the FROM-children rule and the comment above it, its refusal text and the module doc's statement of the rule.
```

### (3) E1, D-2, D-4

**17. §4, the O2 tripwire.** Finding: the architect's E1. Ruling: ADV-2026-12-03-23 item 4. As given: the architect's form gate, E1, New, verbatim.

Old (once):
```text
- the key-named column's Arrow type equals the footer's.
```
New:
```text
- the key-named column's Arrow type equals the footer's, compared without nullability: for a Struct, the child names and child types position by position; for any other type, DataType equality.
```

**18. §2.4, T-D.** Finding: the architect's D-2. Ruling: ADV-2026-12-03-23 item 4. As given: the architect's form gate, D-2, New, verbatim. The text begins with one space, as the Old does.

Old (once):
```text
 is refused at open with `IdentityUnusable`, and the detail says the file has no such column.
```
New:
```text
 is refused at open with `IdentityUnusable`, and the detail says the file has no such column. This is another property than the one PR 377 pinned: T-D pins the open's refusal of a declared identity named after a folder's key; PR 377 pinned the tier builder's refusal of an identity past the file's own columns, which T-REWRITE now carries.
```

**19. §2.1, Unchanged.** Finding: the architect's D-4. Ruling: ADV-2026-12-03-23 item 4. As given: the architect's form gate, D-4, New, verbatim.

Old (once):
```text
and engine/src/rowgroup.rs's metadata read;
```
New:
```text
engine/src/rowgroup.rs's metadata read, and engine/src/layout.rs's `row_group_row_counts` (`parquet_metadata`) and `read_kv_metadata` (`parquet_kv_metadata`);
```

### (4) D-1

**20. §4, the sentence under the test table.** Finding: D-1. Ruling: ADV-2026-12-03-23 item 4. As given: the reviewer's form gate, Check 7, D-1, New, verbatim. The text begins with one space, as the Old does. Its clause check, verbatim from that gate: "Clause check against dataset.rs `sanity_check`: `rule` is `format_rule_reference` unless the CRS is Asserted; then `geo.bbox`; then `geo.covering`; then `covering_finding`; then `covering_statistics`."

Old (once):
```text
 `sanity_check` returns before it unless no CRS rule applied, the covering is addressable and statistics are absent.
```
New:
```text
 `sanity_check` returns before it unless a format rule was applied (the absent-key default, or the axis-order rule over a CRS the file declares; a caller's assertion is neither), the `geo` metadata carries no `bbox` member, a covering is declared and judged usable, and its columns' statistics give no bbox.
```

### (5) Doc-5 to Doc-10

*Ruling for each: ADV-2026-12-03-23 item 4. As given: the reviewer's form gate, Check 8, each New verbatim.*

**21. §2.1, the proposed doc comment (Doc-5).**

Old (once):
```text
or a quoted literal from `duckdb_literal_path`.
```
New:
```text
or a quoted literal (from `duckdb_literal_path` in dataset.rs and index.rs; from layout.rs's own `sql_string` in layout.rs).
```

**22. §2.3, the proposed doc comment (Doc-6).**

Old (once):
```text
The footer is read again here, not at the open,
```
New:
```text
The footer it is given is read again by `write_tier`, not taken from the open,
```

**23. §2.2, the proposed doc comment (Doc-7).**

Old (once):
```text
the open is refused rather than show a column the file does not hold.
```
New:
```text
the open is refused: more resident fields would show a column the file does not hold, and fewer would leave undecided which column each name reads.
```

**24. §6, R4 (Doc-8).**

Old (once):
```text
| R4 | Each of M1 to M8, M10 and M11: one test file per mutation, with the incremental build | 15 min each |
```
New:
```text
| R4 | Each of M1 to M8, M10 and M11: the test files that hold its named tests (two for M5, five for M6, one for each other), with the incremental build | 15 min each |
```

**25. §7, lod.rs (Doc-9, first pair).** These are pre-code estimates, as the gate says.

Old (once):
```text
| engine/src/lod.rs | 8 | 12 |
```
New:
```text
| engine/src/lod.rs | 14 | 20 |
```

**26. §7, the total (Doc-9, second pair).**

Old (once):
```text
| **Total** | **≈652** | **800** |
```
New:
```text
| **Total** | **≈658** | **800** |
```

**27. §2.1 (Doc-10).**

Old (once):
```text
The function's text is the only new string, and it reaches no operator.
```
New:
```text
The function's text is the only new string, and it is no operator-facing string (§8 item 7).
```

### (6) C-1

**28. §5, the saved-projects table, the declared-identity row.** Finding: the reviewer's C-1. Ruling: ADV-2026-12-03-23 item 5. Worded by lead-data. Ground: `admit_identity` (engine/src/dataset.rs) refuses when `count(DISTINCT …)` differs from `count(*)`, and over a file with no row both are 0 and `min` is none. The rest of an open of a file with no row was read by the reviewer and not run.

Old (once):
```text
On main, such a save was possible only for a one-row file, since the uniqueness check needs as many distinct values as rows.
```
New:
```text
On main, such a save was possible only for a file of one row or of no row, since the uniqueness check needs as many distinct values as rows, and a file with no row has 0 of each. The open of a file with no row was read and not run (the reviewer's form gate, C-1).
```

### (7) §5's saved-filter row, traced again on the default arm

*Ruling: ADV-2026-12-03-24 items 2 and 3. Worded by lead-data. It was traced by reading at b4763aef and not run. Sources:*
- *frontends/shell/src/residency/residencyArm.ts: `DEFAULT_RESIDENCY_ARM` is `"candidate"`, and `shouldConstructCandidateSession`.*
- *frontends/shell/src/App.tsx: the `[admitted]` effect's two branches; `reportViewportOutcome`; `makeCandidateViewportDispatcher`; `applyFilter` and `applyFilterWith`; `handleReopened`; the Colour-by effect; and the `attention.viewportRefusal` slot.*
- *frontends/shell/src/residency/candidateArmSession.ts: `reissueUnrestricted`, `issueUntiledQuery`, `handleViewportChange` and `establishFrameFromExtent`.*
- *frontends/shell/src/streaming/tileViewportStreamManager.ts: `onCameraChange`, whose `no-frame` arm is taken while no frame is set.*
- *The worker's read: state/consults/2026-12-03-shell-filter-panel-says-applied-after-a-refused-reopen-read-worker.md.*

**29. §5, the saved-filter row: what the app shows.**

Old (once):
```text
**The reopen opens, with no notice for the dataset or the column:** `DatasetRef::check` compares only the file's observation and the admission claims, and both are unchanged.<br>**The filter panel shows "Applied: <the saved predicate>":** the filter or clauses are written as the view's filter in the admission's turn.<br>**The first look is refused before any ticket:** `skp.filter_unknown_column`, with the column.<br>**Where it shows:** the canvas's refusal strip, with the code, the message "refused: `<column>` is not a column this dataset carries" and a Dismiss button. The canvas draws nothing, and a saved view that applies still places the camera. The filter panel's own refusal block stays empty. The table tab in its filtered scope shows the same refusal in its own block.<br>**Dismiss hides the strip only:** each settled pan or zoom issues under the same filter, is refused again, and shows the strip again.<br>**The way out:** Clear or Apply in the filter panel, or a clause-card change that leaves no enabled clause naming the column. Each commits only a filter that was issued, and the canvas fills. The strip then clears on Dismiss or at the next pan or zoom whose query is issued.<br>**A disabled saved clause:** one naming the column is refused at its card when it is enabled.
```
New:
```text
**Traced by reading, not run, in both arms** (ADV-2026-12-03-24 item 2): the default arm, `"candidate"` (`DEFAULT_RESIDENCY_ARM`, what a plain build ships), and the baseline arm (reached only by the dev-gated `setResidencyArm`). Each sentence names its arm.<br>**Both arms. The reopen opens, with no notice for the dataset or the column:** `DatasetRef::check` compares only the file's observation and the admission claims, and both are unchanged.<br>**Both arms. The filter panel shows "Applied: <the saved predicate>":** the filter or clauses are written as the view's filter in the admission's turn.<br>**Both arms. The first look is refused before any ticket:** `skp.filter_unknown_column`, with the column.<br>**Both arms. Where it shows:** the canvas's refusal strip, with the code, the message "refused: `<column>` is not a column this dataset carries" and a Dismiss button. The canvas draws nothing, and a saved view that applies still places the camera. The filter panel's own refusal block stays empty. The table tab in its filtered scope shows the same refusal in its own block.<br>**Default arm. The strip shows once:** the refused first look delivered no batch, so the tile grid has no frame; each pan or zoom goes to the tile planner, which plans nothing without a frame, so it issues no query and the strip does not come back. Dismiss hides the strip, and the map then stays empty while the panel says "Applied: <the saved predicate>".<br>**Baseline arm. Dismiss hides the strip only:** each settled pan or zoom issues under the same filter, is refused again, and shows the strip again.<br>**Both arms. The way out:** Clear or Apply in the filter panel, or a clause-card change that leaves no enabled clause naming the column. Each commits only a filter that was issued, and the canvas fills; in the default arm it fills from a new unrestricted first look, whose batches set the frame.<br>**The strip after the way out.** In neither arm does Apply, Clear or a card change clear it. Baseline arm: it clears on Dismiss or at the next pan or zoom whose query is issued. Default arm: a pan or zoom reports nothing to the strip, so it clears on Dismiss, or at a Colour-by re-issue of the first look (which runs only while the status bar says attributes were not held), whose outcome is reported as the first look's is.<br>**Both arms. A disabled saved clause:** one naming the column is refused at its card when it is enabled.<br>**Outside this piece:** the same state reached through a saved filter naming a column that the file lost or renamed since the save (ADV-2026-12-03-24 item 3).
```

**30. §5, the saved-filter row: the code path.** Finding: the row named only the baseline arm's request path. Worded by lead-data.

Old (once):
```text
frontends/shell/src/streaming/viewportStreamManager.ts `requestViewport`;
```
New:
```text
frontends/shell/src/streaming/viewportStreamManager.ts `requestViewport` (baseline arm); frontends/shell/src/residency/residencyArm.ts `DEFAULT_RESIDENCY_ARM`; frontends/shell/src/App.tsx `makeCandidateViewportDispatcher`, the Colour-by effect; frontends/shell/src/residency/candidateArmSession.ts `reissueUnrestricted`, `handleViewportChange`, `establishFrameFromExtent` (default arm); frontends/shell/src/streaming/tileViewportStreamManager.ts `onCameraChange` (default arm);
```

### (8) Counts

No change. No count in §7 moves beyond Doc-9 (changes 25 and 26), and no test's name or claim in §4 changes beyond the spelling in changes 7 and 8.

## Amendment 3 — 2026-12-03 — the custodian's: the words of the form gates' attempt 2, as given

*Three must-fix findings of the two form gates' attempt 2 (ADV-2026-12-03-23 item 6), both PASS WITH NOTES at main 9bc48299: the architect's D-5 (`state/consults/gates/2026-12-03-open-path-hive-key-and-footer-column-alignment-form-gate-architect-attempt-2.md`) and the reviewer's N-1 and N-2 (`state/consults/gates/2026-12-03-open-path-hive-key-and-footer-column-alignment-form-gate-reviewer-attempt-2.md`). Each Old is the text inside its fence and occurs once in the form above, inside Amendment 2; the New is read in place of the Old; nothing above is edited. Each New is its gate's, byte for byte, taken by script from the gate's final message (inside its code fence for D-5, inside its code-span delimiters for N-1 and N-2). The two gates ran side by side, so neither has read the other's words here; the three places do not overlap, and the build gates read them in place. The other notes of both gates carry no form words.*

**1. Amendment 2's change 3 (§2.1's doc comment), the architect's D-5.** Finding: the reason for the integer spelling, beside it.

Old (once):
```text
(`hive_partitioning = 0`). `arg` is
```
New:
```text
(`hive_partitioning = 0`, the integer: DuckDB v1.5.5 parses the literal `false` as a cast, which the admission property campaign's walk of the whole statement reports). `arg` is
```

**2. Amendment 2's change 10 (§4's FROM rule for the oracle), the reviewer's N-1.** Finding: the right side's keys as part 4 printed them.

Old (once):
```text
whose right side is a `CONSTANT` of type `INTEGER` whose value is 0, with no `CAST` (D16).
```
New:
```text
whose right side has class `CONSTANT` and type `VALUE_CONSTANT` and carries a `value` whose type id is `INTEGER` and whose own value is 0, with no `CAST` (D16).
```

**3. Amendment 2's (8) Counts, the reviewer's N-2.** Finding: §4's changed claims named.

Old (once):
```text
and no test's name or claim in §4 changes beyond the spelling in changes 7 and 8.
```
New:
```text
and no test's name in §4 changes; §4's claims change by the spelling (changes 7, 8, 9 and 11), the oracle's FROM rule and the source of its tree (changes 10 and 12), the tripwire's type comparison (change 17) and the sentence under the test table (change 20).
```

## Amendment 4 — 2026-12-03 — the custodian's: class 8, a ceiling overrun in engine/src/index.rs; §7 not edited

*References only. §7 is not edited.*

1. **The count.** By §7's command at the branch's head a0bbab206ca288fd29d1f419e07797295cf479d9 (merge base f4a3069d), engine/src/index.rs is 5 and 2, 7 against its ceiling 4. Every other file is within its ceiling as amended, engine/src/lod.rs at 7 and 6 against 20 (Amendment 2 change 25); the total is 693 against 800.
2. **The reason.** In `SpatialIndex::build_observed`, S6's argument becomes a call of §2.1's function around the quoted literal it used to take, which rustfmt wraps over four lines, and the FROM line takes `{src}`. Nothing outside §2.1's text is added. The worker's report gives the same reason (`state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-build-worker-report.md`).
3. **What follows.** The overrun goes to both build gates with the diff; §8 item 10 is met by this filing. No test, bound, Scope or other ceiling changes.

## Amendment 5 — 2026-12-03 — the custodian's: both build gates; the words commits; the size; R6; CI at the head; to the merge check

*References only. Nothing above is edited.*

1. **The build gates.** The architect's at a0bbab206ca288fd29d1f419e07797295cf479d9 gave PASS WITH NOTES, the gate log's row 980, filed at `state/consults/gates/2026-12-03-open-path-hive-key-and-footer-column-alignment-build-gate-at-a0bbab20-architect.md` (sha256 of the file as filed d74b25eb07f9c7c828c84a0e4fe2d285103643ce3d2a3b40e340ae44cf18dd52); its one must-fix, D-1, was words. The reviewer's at 4a09974033a48f260511d8fb976e6daa71e382d3 gave PASS WITH NOTES with no finding, row 981, filed at `state/consults/gates/2026-12-03-open-path-hive-key-and-footer-column-alignment-build-gate-at-4a099740-reviewer.md` (sha256 7a7a76930baa3b50a697edf93a7ca8a1f59450e27662c09565bd267d0f8a7777); it ran R2 to R5 and M1 to M8, M10 and M11 within their bounds. Both give posture (a), the FROM and the oracle's rule, (b) and (c) as changes nothing.
2. **The words commits.** db7215d822caa60577f1de6563538d6b9ac6bca6 applies D-1's New to one line of engine/tests/admission_property_campaign.rs's module doc. 4a09974033a48f260511d8fb976e6daa71e382d3 puts KNOWN-LIMITATIONS item 85 in the advisor's words, the fence of ADV-2026-12-03-27 item 9 (`state/directives/2026-12-03-advisor-ruling-adv-2026-12-03-27-known-limitations-item-85-revised-words-ruled-they-go-on-the-branch-before-the-reviewers-build-gate.md`), byte for byte: KNOWN-LIMITATIONS.md alone, 3 lines in and 3 out. Both change words only; the reviewer's gate read the second at its head.
3. **The size.** By the numstat from the merge base f4a3069d to 4a099740: 13 files, 701 lines added and deleted in all; engine/src/index.rs is over its ceiling as Amendment 4 files it, and every other file is within its ceiling as amended (the reviewer's check 1).
4. **R6.** R6p, the debug build (ADV-2026-12-01-20 item 3) and `npm run e2e:regression`, once at 4a099740 on port 5180, with no warm-up: exit 0, 17 PASS rows, no FAIL. The report is filed at `state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-r6-regression-at-4a099740-tester-report.md`. The suite's scratch store was removed; the logs stay in D:/wt-data/openpath/r6 until the closing records.
5. **CI at 4a099740.**
   - Pull request 381's own runs, each completed with success: DCO sign-off 47202566779, Exposure scan 47202566650, Governance CI — plan, queue, site 47202566876, Ported notices 47202566681, Product CI — Rust workspace 47202566687, Product CI — shell 47202566722, Rust fmt 47202566704.
   - Its Rust workspace run 47202566687 had its macOS job cancelled with no step run, no runner acquired (the reviewer's check 9). That one job was started once more, as ADV-2026-12-03-20 item 12 did for PR 379, and ended in success with 12 steps, job 144653718735.
   - The push runs, each completed with success: Ported notices 47202556707.
   - The pull request's checks: 12 pass of 12.
6. **Next:** the merge request to the advisor, the first way (ADV-2026-12-01-14): the node takes `{pr: 381}` with done in the closing records.

## Amendment 6 — 2026-12-03 — the custodian's: merged; main's runs; the closing records

*References only. Nothing above is edited.*

1. **Merged.** PR 381 is merged at its head `4a09974033a48f260511d8fb976e6daa71e382d3` by the merge commit `3debf439823a5f67b63363105972bc899bd99e92`, by GitHub, at 2026-12-03T23:27:03Z, on the advisor's MERGE verdict, filed at `state/consults/merge-checks/PR-381-4a09974033a4.md`, with ADV-2026-12-03-28 (`state/directives/2026-12-03-advisor-ruling-adv-2026-12-03-28-pr-381-merged-one-macos-restart-for-any-pr-the-pieces-behind-at-their-turn-the-shell-node-next.md`). The merge took way 1 of ADV-2026-12-01-14: the node named no pull request until this filing.
2. **Main's runs at the merge commit,** read by gh at 2026-12-03T23:47:31Z, each completed success: Exposure scan 47227431693; Governance CI — plan, queue, site 47227431678; Pages — plan, site, deploy 47227431684; Ported notices 47227431481; Product CI — Rust workspace 47227431698; Product CI — shell 47227431662; Rust fmt 47227431483.
3. **ADV-2026-12-03-27 items 7 and 8** (`state/directives/2026-12-03-advisor-ruling-adv-2026-12-03-27-known-limitations-item-85-revised-words-ruled-they-go-on-the-branch-before-the-reviewers-build-gate.md`) are met by the reviewer's build gate, as ADV-2026-12-03-28 item 4 says; item 85 stands as merged. The one restart of the macOS job stands (item 3).
4. **The pieces behind it** (section 10) take main in at their own turn, by a merge commit with the reviewer's narrow read, as ADV-2026-12-03-28 item 6 names them and the read: PR 364, 369, 370, 371, text-id and `cut/b1-close-nul-names`. None does so for this alone.
5. **The closing records,** by literal paths, as logged at 2026-12-03T23:41:05Z (date -u, the hold note): the worktree D:/wt/openpath, with its branch kept at its head; its build folder D:/wt-data/openpath/target; the R6 logs D:/wt-data/openpath/r6 (ADV-2026-12-03-28 item 5); the probe's build folder D:/wt-targets/probe-openpath. The reviewer's logs under D:/wt-data/openpath/gate-rev and the probe's logs under D:/wt-data/probe-openpath are kept.
6. **Whether a release carries the fix** stays reserved (ADV-2026-12-03-28 item 10). The advisor's draft for the human, ADV-2026-12-03-29, is filed at `state/consults/2026-12-03-advisor-draft-adv-2026-12-03-29-for-the-humans-approval-whether-a-release-carries-the-fix-of-pr-381-not-the-humans-words.md`, not in force.
7. **The node is done** in PLAN.yaml, with evidence `{pr: 381}`. Main's runs at this records commit go to the advisor before its next merge (ADV-2026-12-03-28 item 5).
