*DRAFT, not a ruling and not the human's words. Lead-data's draft of the full preregistration for the node open-path-hive-key-and-footer-column-alignment, under the advisor's ruling ADV-2026-12-03-14 item 10 (`state/directives/2026-12-03-advisor-ruling-adv-2026-12-03-14-the-fix-is-the-file-only-read-a-third-probe-part-the-full-form-drafted-the-kl-words-wait.md`), read at main 86752a4c in a detached read checkout. Filed by the custodian from lead-data's hand-back message, its text byte for byte with the harness's two-space indent removed (39170 bytes, sha256 d3f144a3d13d7cda6ef1870b7df91664a918af22efdc176c937cc8c4db9af00e); lead-data wrote no file and ran nothing. Received before 2026-12-03T15:23:17Z (date -u, the hold note). The path is the one the brief's REPORT PATH line gave. The probe's part 3, which the draft's first lines name as blocking its commit, is filed in this same commit (`state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-probe-part-3-tester-report.md`). The draft goes to the advisor with its open questions, its item 5 detail words and its three posture sentences before the form's gates (item 10). Nothing in it is committed as a form.*

---

RESULT: I drafted the full form for the file-only read (S1). It sets out all eight statements through one crate-private function, check_names_align refusing m≠n, and identity_file_index's arm kept under InternalInconsistency. It has 13 tests or test changes, each red first on main, plus a mutation per product statement. I found no reason to reopen item 5.
BLOCKING: none for the draft. Probe part 3 has to report before the form is committed. Its first line confirms the bound `read_parquet(?, hive_partitioning = false)` prepares on the engine's configured connection, which §0 H1 assumes. Its second line settles the KNOWN-LIMITATIONS words (ADV-2026-12-03-14 items 9 and 12).
REPORT PATH: state/drafts/2026-12-03-open-path-hive-key-and-footer-column-alignment-full-form-lead-data-draft.md
SHA256: none. I wrote no file; the custodian takes the hash at filing.

---

## Summary (five lines)

1. Every engine `read_parquet` statement (five reached by the product, three not) gets its text from one `pub(crate)` function in engine/src/dataset.rs. A new source-scan test fails if any statement spells `read_parquet(` anywhere else.
2. check_names_align refuses unequal counts in either direction, under InternalInconsistency, with today's detail kept byte for byte (item 3 below). identity_file_index keeps its arm, moved to InternalInconsistency because no open can reach it.
3. The red-first tests, all opened through `Dataset::open_cancellable`:
   - T1 to T5, the deep-folder fixture, and the declared identity on T1's fixture;
   - a new sample-level twin of T5, which is the only fixture that reaches covering_sample;
   - file D, rewritten as an open-time refusal;
   - CC-6 changed to the file's own names;
   - a direct unit test of check_names_align for m>n.
4. I ran nothing. The mutations M1 to M5 (one per product statement) name the test I expect to go red; the reviewer's gate observes them. The three unreached statements are pinned only by the source scan. No test pins PR 377's "position 0" mutation any more.
5. The size is about 610 lines across 12 files plus the form, well past §21c, so the full form and both gates. My reading for the three posture sentences is "changes nothing" for each; the gates say it.

---

## 1. The form

Proposed path: governance/forms/engine/OPEN-PATH-HIVE-KEY-AND-FOOTER-COLUMN-ALIGNMENT-FULL-PREREGISTRATION.md

````markdown
# Open path: a `<name>=<value>` folder's key and the footer's column alignment — full preregistration

- **File:** `governance/forms/engine/OPEN-PATH-HIVE-KEY-AND-FOOTER-COLUMN-ALIGNMENT-FULL-PREREGISTRATION.md`
- **PLAN node:** `open-path-hive-key-and-footer-column-alignment`
- **Authority:** ADV-2026-12-03-13 (items 1, 2, 3, 7, 8, 10, 11) and ADV-2026-12-03-14 (items 1 to 12, 14), both advisor rulings under the delegation of 2026-11-13; ADV-2026-11-29-06 item 2 (the posture sentences).
- **Drafted by:** lead-data, as a draft; every decision below is a draft that the gates check.
- **Committed before any code:** yes. This form is its own commit, before the branch carries code.
- **Form:** full, with both gates (§21a; §25 (e); ADV-2026-12-03-13 item 2).
- **Pins:** code is cited by path and function at main 86752a4c. If the architect's check asks for line-and-hash pins, the custodian adds them at filing.
- **Why a new file:** the fix changes a different property from the covering-case form's K2 (which value a column name reads, not which name binds) and from PR 377's form (the tier builder's footer position). Neither form is amended.
- **Rule (00):** _[left for the custodian]_

## §0 Facts and hypotheses

**D-facts (each from a filed record or the code at 86752a4c):**

- **D1.** The engine links DuckDB v1.5.5 through the crates `duckdb` and `libduckdb-sys` 1.10505.0, on main and at v0.1.0 (ADV-2026-12-03-14 item 12, the advisor's read at the tag).
- **D2.** With the default read, a `<name>=<value>` folder on the file's path replaces the values of the file's column of the same name (case folded) and binds that column at the key's type. A key matching none of the file's columns is appended as an extra column. This is probe part 1 (state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-probe-tester-report.md), at main 97708263, through `Dataset::open_cancellable`:
  - T1 and T2 open, and the projected and publish reads give the folder's value in every row;
  - T3 is refused IdentityUnusable;
  - T4 is refused Source with a detail that is false about the file;
  - T5 opens with the covering dropped.
- **D3.** With `hive_partitioning = false` on a bare connection, the path written into the statement, T1 to T5 and CC-6's fixture each bind only the file's own columns, and the count equals the footer's. With the default read, a key folder above the file's parent also replaces the values. A declared identity on T1's fixture opens, and `zone` still reads the folder's value. This is probe part 2 (state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-probe-part-2-tester-report.md).
- **D4.** Eight engine statements read a user's file through `read_parquet`, and none carries the option.
  - The product reaches five:
    - the two in `probe_schema` (the Arrow export and the `DESCRIBE`), with the path bound as `?`;
    - `covering_sample`, with the path as a quoted literal;
    - `admit_identity`'s identity scan, with a quoted literal;
    - `Dataset::build_sql` in engine/src/stream.rs, with `?`.
  - No product caller reaches three (by the route read, state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-route-read-architect.md):
    - `SpatialIndex::build_observed` in engine/src/index.rs;
    - `rewrite` (the `COPY`) and `curve_keys` in engine/src/layout.rs, behind the `fixture` feature.
  - The connection's configuration (`CONFIGURE_SQL` in engine/src/pool.rs) sets nothing about partitioning.
- **D5.** `check_names_align` (engine/src/dataset.rs) refuses only when the schema probe reports fewer columns than the footer. Its doc comment names a `k=v` folder's key as the cause of trailing resident fields.
- **D6.** `identity_file_index` (engine/src/lod.rs) refuses with `Source` when the bound identity name is not among the footer's first n columns. Its doc comment names a k=v folder's key as the case.
- **D7.** CC-6 (engine/tests/covering_case_collision.rs) asserts the resident names `id, geometry, bbox, year` for a file under `year=2024`, the file holding no `year` column.
- **D8.** File D in `an_identity_with_no_column_of_its_own_in_the_file_is_refused_and_no_tier_is_written` (engine/tests/lod_tier_builder.rs) opens a file under `year=2024` with a declared identity `year` (skip_uniqueness_check true). It expects the tier build to give `Err(Source)`.
- **D9.** Three tests in engine/src/stream.rs's test module pin the statement's text `FROM read_parquet(?)`:
  - `the_where_composition_matrix_matches_the_declared_rule_exactly`;
  - `the_predicate_text_rides_verbatim_never_rewritten_or_case_folded`;
  - `the_projected_select_prefix_places_declared_columns_after_geometry_and_leaves_where_verbatim`.
- **D10.** The oracle in engine/tests/admission_property_campaign.rs (`composed_sql`, `check_composed`) rebuilds the composition rule as its own string and parses that string. It does not read the product's text. It accepts a FROM only when `read_parquet` has exactly one child, a `PARAMETER`.

**Hypotheses (measured by probe part 3, ADV-2026-12-03-14 item 9; the form's gates wait for it):**

- **H1.** `read_parquet(?, hive_partitioning = false)` with the path bound prepares on a connection configured as the engine's.
- **H2.** On that connection, over T1 to T5, CC-6's fixture and the deep fixture, the bound count equals the footer's, and no key column or folder value shows.
- **H3.** With the option on, DuckDB v1.5.5 has no cause to bind a column the file does not hold. My reading found none:
  - `file_row_number` and `filename` are virtual or option-only and absent from `SELECT *`;
  - `union_by_name` is not set;
  - `CONFIGURE_SQL` sets only the extension and geoparquet-conversion settings.
  That is a reading of the code, not a run. H2 is the run.

If part 3 refutes H1 or H2, the draft stops (ADV-2026-12-03-14 item 9).

## §1 What the piece may and may not claim

**May claim, once its gates pass:**

- every engine statement that reads a user's file through `read_parquet` reads that file's own columns alone;
- a `<name>=<value>` folder anywhere on the path adds no column and replaces no value;
- an open whose bound column count differs from the footer's, in either direction, is refused under InternalInconsistency.

**May not claim:**

- anything about v0.1.0 beyond the KNOWN-LIMITATIONS item's words;
- that a release carries the fix (reserved, ADV-2026-12-03-14 item 14);
- anything about `publish-bundle` beyond the route read's finding that it does not ship;
- that showing a partition's key as a column is supported (ADV-2026-12-03-14 item 3: a later piece with its own ADR);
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
- `CONFIGURE_SQL`, since the option is per statement as ruled;
- pool.rs's test probe statement, which reads no file;
- `files_read` in dataset.rs's test module. It tests literal-path matching with `filename=true` over fixtures under target/fixtures/reader-path-literal, a folder with no `=`. It does not restate any engine statement, so leaving it unchanged is the draft's default (open question Q3).

**Comments:** the prose that restates `FROM read_parquet(?)` follows the new text: the produce-path comment in stream.rs, and engine/src/trace.rs's mention if it states the statement. layout.rs's comment on the shared `SELECT ... FROM read_parquet(...) s` stays true and is unchanged.

### §2.2 `check_names_align`: refuse unequal counts in either direction

The condition `m < n` becomes `m != n`, under the existing `EngineError::InternalInconsistency`. The detail words are ADV-2026-12-03-14 item 5's to rule. The draft's default is today's text, byte for byte, for both directions (see the separate words section).

The doc comment loses the folder's key. Proposed text: "The file's n columns are the n resident fields, no more and no fewer. The engine reads only a file's own columns, so a count that differs has no cause the engine knows of; the open is refused rather than show a column the file does not hold."

With the option on, no open reaches the `m > n` arm (H2, H3). It is tested by a direct unit test (§4, T-ALIGN).

### §2.3 `identity_file_index`

- **The arm.** The refusing arm stays (ADV-2026-12-03-14 item 6).
- **Its error.** Draft: `InternalInconsistency`, keeping the arm's detail text.
  - Reason: under S1 and §2.2, the resident schema's first n fields are the footer's columns. Through an open, the identity's bound name is either a name `admit_identity` found in that schema or the session ordinal, which is refused earlier in the function. So no open reaches the arm.
  - Reaching it means the engine's own record of the file disagrees with itself. That is the same class as the function's existing `n > resident` arm, which is already `InternalInconsistency`.
  - `Source` would tell an operator the file is at fault when it is not.
  - Alternative: keep `Source` (open question Q2).
- **Its doc comment** loses the clause naming a k=v folder's key. The parenthesis "`check_names_align` checks the count only" becomes "`check_names_align` holds the two counts equal".
- **The arm's test.** No open reaches the arm, so no test reaches it. It is declared untested, as PR 377's form declared the `InternalInconsistency` arm.

### §2.4 File D, and PR 377's recorded mutation

- **File D** leaves `an_identity_with_no_column_of_its_own_in_the_file_is_refused_and_no_tier_is_written`. That test keeps file C, the session ordinal, and its no-tier assertion.
- **File D becomes its own test** in engine/tests/lod_tier_builder.rs, T-D (§4). Through `Dataset::open_cancellable`, a declared identity `year` (skip_uniqueness_check true) on a file under `year=2024` is refused at open with `IdentityUnusable`, whose detail names that the file has no such column.
- **Not PR 377's property.** T-D pins that the open refuses a declared identity naming a column the file does not hold. PR 377 pinned that the tier builder takes the identity's footer position and refuses an identity with no column of its own in the footer.
- **PR 377's recorded mutation that names file D** ("taking position 0 where the bound name is not among the file's columns"):
  - no test is red for it after this piece;
  - file D no longer reaches `build_tiers`;
  - files A and B bind names among the first n, and file C is refused at the session-ordinal check before the lookup;
  - the mutation removes an arm that no open reaches (§2.3), so it is recorded as unpinned with that reason. It is not re-pinned (open question Q5).
- **The comment** above the second test is rewritten to name only the session-ordinal mutation (red at C).

### §2.5 Portability

- Folder names holding `=` are legal on Windows, macOS and Linux, and the option is DuckDB's, not the OS's.
- The new tests follow their file's existing OS gate:
  - none in b1_projection_hostile_names.rs and covering_case_collision.rs unless the file already has one;
  - lod_tier_builder.rs's `cfg_attr(not(windows), ignore)` for T-D.
- Fixture paths are under `std::env::temp_dir()`, as each file's own fixtures are.

### §2.6 Seams and callers

- No new public item. The function in §2.1 is `pub(crate)`.
- Its product callers are `probe_schema`, `covering_sample`, `admit_identity` and `build_sql`.
- Its other callers are `build_observed` (no product caller, as today; the Experimental seams row of the engine's owner's index) and layout.rs (fixture feature).
- No change to any SKP type, kernel code, protocol/ or frontends/.

## §3 P0 (already run)

| Part | What it measured | Record |
|---|---|---|
| Part 1 | T1 to T5 with the default read, through `open_cancellable` | the probe report, D2 |
| Part 2 | The option on a bare connection; the deep folder; a declared identity on T1's fixture | the part 2 report, D3 |
| Part 3 | H1, H2, and whether a file's own name `zone=folder.parquet` counts with the default read | to be filed before this form commits |

## §4 Tests, red first on main

Each open below goes through `Dataset::open_cancellable`.

**Where an open succeeds, the test reads two ways and compares:**

- the key-named column is read by the projected canvas read (`resolve_projection`, then `stream_projected_with_cancel`) and by the publish read (`stream_for_publish`, with the same admitted projection), each over the file's true extent;
- the values are compared with the file's own values as written;
- where the key-named column is the identity, the geometry or the covering (T3 to T5, T5s), that column is the one each read already returns or filters on, and the comparison is the ids, the WKB bytes, or the N rows the bbox-filtered reads return.

**The O2 tripwire (taken):**

- each successful open asserts that `ds.file_schema()`'s names, position by position, equal the arrow-rs footer's names, with the same count;
- it also asserts that the key-named column's Arrow type equals the footer's;
- reason: it states the property directly, independent of any one read. Its scope is open question Q7.

| Id | File | Fixture | Expected at the head | On main (red first) |
|---|---|---|---|---|
| T1 | b1_projection_hostile_names.rs | Utf8 `zone` at `.../kv-zone/zone=folder/f.parquet` | Ok; tripwire holds; both reads give the file's own `zone` values | both reads give `folder` (D2) |
| T2 | same | as T1 under `ZONE=folder` | as T1 | as T1 (D2) |
| T-DEEP | same | T1's file at `.../kv-deep/zone=folder/sub/f.parquet` | as T1 | values replaced (D3) |
| T-DECL | same | T1's fixture, declared identity `id` | Ok; `zone` reads the file's own values by both reads | `zone` reads `folder` (D3) |
| T3 | covering_case_collision.rs | standard spec at `.../kv-id/id=7/f.parquet` | Ok; identity verified over N distinct ids; both reads return the file's ids | refused IdentityUnusable (D2) |
| T4 | same | `.../kv-geom/geometry=a/f.parquet` | Ok; both reads return the file's WKB | refused Source (D2) |
| T5 | same | CC-6's spec at `.../kv-bbox/bbox=a/f.parquet` | Ok; `covering()` is Some; `rows_over_true_extent == N`; both reads return N rows | covering dropped (D2) |
| T5s | admission_format_semantics.rs | the F-6 shape (CrsMode::AbsentKey, StatisticsMode::Disabled, row_group_rows 64, degrees) written by `write_geoparquet` at `.../kv-sample/bbox=a/f.parquet` | Ok; sanity level `sample` | covering dropped, so the level is not `sample` (expected; observed at the gate) |
| CC-6 (changed) | covering_case_collision.rs | as today, under `year=2024` | resident names `id, geometry, bbox`; covering kept; N rows | names include `year` |
| T-D | lod_tier_builder.rs | file D as today | refused IdentityUnusable at open, detail naming no such column | opens Ok (D8) |
| T-ALIGN | dataset.rs test module | a NameNode with n children and a schema with m fields | Err(InternalInconsistency) for m = n + 1 and m = n − 1; Ok for m = n | m = n + 1 gives Ok |
| T-SCAN (new file) | engine/tests/read_parquet_file_only_scan.rs | engine/src/**/*.rs | exactly one line holds `read_parquet(` outside comment lines and `#[cfg(test)]` modules, and that line holds `hive_partitioning = false` | eight such lines, none with the option |
| SQL-TEXT | stream.rs's three tests (D9) | — | prefixes read `FROM read_parquet(?, hive_partitioning = false)` | the old prefix |
| ORACLE | admission_property_campaign.rs | — | see below | not a red-first test (see below) |

T5s is the only fixture that reaches `covering_sample`: `sanity_check` returns before it unless no CRS rule applied, the covering is addressable and statistics are absent.

**The oracle.**

- `composed_sql` restates the FROM as `read_parquet(?, hive_partitioning = false)`.
- `check_composed`'s FROM rule becomes: the table function `read_parquet` with exactly two children:
  - the first is a `PARAMETER`;
  - the second is a `COMPARISON` of type `COMPARE_EQUAL` whose left side is a column reference named `hive_partitioning` and whose right side is a `CONSTANT` false.
- The refusal text follows ("FROM is not exactly read_parquet(?, hive_partitioning = false)").
- Its parameter count stays five, and its P3 walk is unchanged: a COMPARISON, a COLUMN_REF and a CONSTANT are not on its forbidden list.
- The tree shape is my reading of DuckDB's named table-function argument. The gate observes it when the campaign runs green.
- The oracle checks its own string, not the product's, so it is a restatement, not a red-first test. The product's text is pinned by SQL-TEXT and T-SCAN.
- The module doc's statement of the rule follows.
- The covering oracle and count oracle in the same file read the campaign's own fixture through a folder with no `=` and are unchanged (open question Q9).

**Mutations.** The reviewer's gate runs each one; each run's brief names a bound (§6). Removing the option from one statement alone means writing that statement's `read_parquet(` text inline without the option. T-SCAN is then red too, by construction, but the named test below is the pin.

| Id | Mutation | Test expected red | Why |
|---|---|---|---|
| M1 | S1 alone (Arrow export) | CC-6 (changed); also T4 | Arrow binds `year` (4) against DESCRIBE's 3, so `probe_schema` refuses InternalInconsistency; T4's geometry exports as Utf8 and is refused Source |
| M2 | S2 alone (DESCRIBE) | CC-6 (changed) | the count mismatch the other way |
| M3 | S3 alone (`covering_sample`) | T5s | `bbox.xmin` on a Utf8 `bbox` fails to bind, so the open gives Err(Query) |
| M4 | S4 alone (the identity scan) | T3 | `id` reads 7 in every row: N rows, 1 distinct, refused IdentityUnusable |
| M5 | S5 alone (`build_sql`) | T1 (both reads give `folder`); SQL-TEXT | values replaced at read time |
| M6 | the option removed from §2.1's function | T1 to T5, T-DEEP, T-DECL, T5s, CC-6, T-D, T-SCAN | every statement |
| M7 | `check_names_align` back to `m < n` | T-ALIGN | the m = n + 1 case |
| M8 | S6, S7 or S8 inline without the option | T-SCAN only | no behavioural test reaches them: `build_observed` has no product caller and spatial_index.rs's fixtures sit under no `=` folder; layout.rs is fixture-only |
| M9 | CC-6's former mutation MKV | retired | CC-6's mutation is now M1, M2 or M6 |

`identity_file_index`'s arm and PR 377's "position 0" mutation are declared unpinned (§2.3, §2.4).

## §5 Predictions, declared changes, unchanged, invalidators, falsification

**Predictions:** every T in §4 is red on main as the table says and green at the head; M1 to M8 turn their named tests red.

**Declared changes visible to an operator:**

- a file under a `<name>=<value>` folder no longer shows `<name>` as a column when the file holds no such column. `describe.schema` loses that column with no wire code change;
- such a file's own column of that name reads the file's values;
- T3, T4 and T5's fixtures open with their identity, geometry and covering;
- an open with unequal counts in either direction is refused InternalInconsistency, which no known file reaches.

**Saved projects (ADV-2026-12-03-14 item 8), by the code at 86752a4c.** A project saved on main whose workspace names a column that came only from a folder's key:

| Saved item | What the app shows on reopen | Code path | Test |
|---|---|---|---|
| Filter or clause naming the key-only column | The reopen opens. The filter and clauses apply whole and as saved (`reopenApply`'s doc, O-16). The first viewport request is refused by the engine's predicate admission (`FilterError::UnknownColumn`), carried as `skp.filter_unknown_column` with the column (kernel/src/skp.rs `filter_error_of`). The shell shows the refusal code where it shows a typed filter's or a clause's refusal (App.command.test.tsx pins that display). | kernel/src/project/mod.rs `open_project`; engine/src/predicate.rs; kernel/src/skp.rs; frontends/shell/src/project/openProject.ts `reopenApply` | Existing: predicate_admission.rs and skp.rs's unit test for UnknownColumn. I did not trace how the reopen path itself displays the refusal. |
| Colour by naming the key-only column | Not restored. Notice O-18 (`colourByNotRestoredNotice` in frontends/shell/src/project/reopenNotices.ts); the rest of the style applies. | `readStyleDocument` given the reopened data's columns | Existing: style/document.test.ts, openProject.test.ts |
| Declared identity on the key-only column | The project is not opened. `open_under` passes the saved declaration with skip_uniqueness_check false (the wire has no field for it, per kernel/src/skp.rs). `admit_identity`'s declared arm refuses `IdentityUnusable` naming no such column, so `OpenFailure::Open` follows and the shell shows the engine refusal with notice R-ENG (`ENGINE_REFUSAL_NOTICE`). Such a save was possible on main only for a one-row file, since the uniqueness check needs as many distinct values as rows. | kernel/src/project/mod.rs `open_project`; kernel/src/dataset_ref.rs `mapped_column`; engine/src/dataset.rs `admit_identity` | T-D pins the engine's refusal; App.reopen.test.tsx is the shell's reopen test file. |

- **No new kernel or shell test (draft default, open question Q8).** Each outcome is the app's existing handling of a name the reopened data lacks, reached by existing code with no change. A kernel test would add a project fixture and no new code path, and its files would sit in kernel/, outside this engine piece.
- **A saved identity that names a key colliding with one of the file's own columns** (T3's shape) now reopens with the file's own values.
- **Published bundles** are static and unaffected.

**Unchanged:** as §2.1, plus kernel/src, protocol/, frontends/, renderer/, every Cargo manifest and the lockfile, docs/, and the ADRs. ADR-021's text states no `read_parquet` string.

**Invalidators:**

- probe part 3 refutes H1 or H2;
- any existing engine or kernel test is newly refused at open by §2.2 at the head. That would be a cause of an extra bound column with the option on: the work stops and goes to the advisor, and ADV-2026-12-03-14 item 5 reopens.

**Falsification:** at the head, any T in §4 reads a value its file does not hold, or a name at a position differing from the footer's.

## §6 Instruments and heavy runs

**Instruments:** the arrow-rs footer reader (the engine's existing `parquet` dependency) for the tripwire; DuckDB's `json_serialize_sql` for the oracle; the engine's own reads for the values.

**Heavy runs, each with a bound.** At its bound the agent stops its own run and reports it as it fell (ADV-2026-12-03-14 item 13). These bounds are proposals, not measured.

| Id | Run | Bound |
|---|---|---|
| R1 | The engine's test build in the worker's fresh target | 30 min |
| R2 | Red first on main: §4's test files at main with the new tests applied | 15 min |
| R3 | Green at the head: the engine suite, then kernel's dataset_ref.rs and project_save.rs | 45 min |
| R4 | Each of M1 to M8, one test file per mutation, with the incremental build | 15 min each |
| R5 | admission_property_campaign.rs at the head | 20 min |

## §7 Ceilings (§21c counting: insertions plus deletions, tests and comments included)

The count is `git diff --numstat origin/main...HEAD -- . ':(exclude)<this form>'`. An overrun is filed as class 8.

| File | Estimate | Ceiling |
|---|---|---|
| engine/src/dataset.rs | 60 | 80 |
| engine/src/stream.rs | 12 | 20 |
| engine/src/trace.rs | 2 | 4 |
| engine/src/index.rs | 2 | 4 |
| engine/src/layout.rs | 6 | 10 |
| engine/src/lod.rs | 10 | 16 |
| engine/tests/b1_projection_hostile_names.rs | 170 | 220 |
| engine/tests/covering_case_collision.rs | 170 | 220 |
| engine/tests/admission_format_semantics.rs | 50 | 70 |
| engine/tests/lod_tier_builder.rs | 45 | 60 |
| engine/tests/admission_property_campaign.rs | 20 | 30 |
| engine/tests/read_parquet_file_only_scan.rs (new) | 55 | 75 |
| KNOWN-LIMITATIONS.md | 12 | the advisor's words plus 4 |
| **Total** | **≈614** | **800** |

That is 12 files plus the form, over §21c's 150 lines and 8 files.

## §8 Block on sight

1. Any `read_parquet` statement under engine/src, outside comments and `#[cfg(test)]` modules, that does not take its text from §2.1's function.
2. A change to a `parquet_schema`, `parquet_kv_metadata` or `parquet_metadata` statement, or to `CONFIGURE_SQL`.
3. A new public item, or §2.1's function wider than `pub(crate)`.
4. `check_names_align` accepting unequal counts, or refusing under any error but `InternalInconsistency`.
5. A §4 open that does not go through `Dataset::open_cancellable`, or a successful §4 open not read by both the projected and the publish read against the file's own values.
6. Any change under kernel/src, protocol/, frontends/, renderer/, capabilities/, docs/adr/ or docs/01, or to a Cargo manifest or the lockfile.
7. A new operator-facing string other than item 5's ruled detail.
8. KNOWN-LIMITATIONS text other than the advisor's filed words.
9. A change to the oracle beyond `composed_sql`'s FROM, the FROM-children rule, its refusal text and the module doc's statement of the rule.
10. A ceiling overrun not filed as class 8.

## §9 Gates

Both gates apply: the architect's build gate and the reviewer's gate (§21a, §25 (e)). The reviewer runs R2 to R5 and M1 to M8 within their bounds, and records each named red.

**Posture (ADV-2026-11-29-06 item 2).** Each build gate says, for each of the following, "changes nothing", "changes" (with what and on which lines) or "cannot say":

- (a) what docs/09 covers, read whole;
- (b) how the data plane admits a consumer (ADR-019, ADR-020);
- (c) what the page may call: the app's commands and the files under `capabilities/`.

The drafter's reading, for the gates to confirm or correct:

- (a) changes nothing. The piece touches no grant, network access, socket, credential or predicate admission rule. The composed statement gains a constant argument in its FROM, outside the predicate's text, and the oracle checks it.
- (b) changes nothing. No protocol/ or data-plane file is in scope.
- (c) changes nothing. No command and no capabilities file is in scope.

## §10 Rule (00) and merge order

_[the custodian's list]_

**Merge order (ADV-2026-12-03-14 item 11):**

- this fix merges to main first;
- PR 364, 369, 370, 371 and text-id then each take main in at their turn, by a merge commit with the reviewer's narrow read. That read lists each `read_parquet` statement under engine/src at the merged head and says each carries the option; T-SCAN's pass at that head is cited with it;
- PR 370 takes main in once before its merge check (ADV-2026-12-03-03).

## §11 KNOWN-LIMITATIONS

- **Basis.** The draft assumes item 85 is on main ahead of the fix (ADV-2026-12-03-13 item 8). If it is not, this section is a class-? amendment.
- **The fix revises item 85.**
  - The v0.1.0 paragraph keeps the fault, by the code at the tag.
  - The "On main" paragraph says what the fix does: a folder `<name>=<value>` adds no column and replaces no value.
  - It also says what the operator loses: a key no longer shows as a column (ADV-2026-12-03-14 item 3).
  - It adds the saved-project sentence of §5 (item 8): the filter refused as an unknown column, Colour by not restored, a declared identity refused at reopen.
- **The words** are the advisor's, and they wait for probe part 3's file-name line (items 9 and 12).

## Amendments

_(none)_
````

---

## 2. Open questions for the advisor, each with the draft's default

- **Q1 (item 5's words).** Should check_names_align's detail stay today's text for both directions? Default: yes, byte for byte. Section 3 below gives an alternative.
- **Q2 (item 6).** Which error for identity_file_index's not-found arm, InternalInconsistency or Source? Default: InternalInconsistency, keeping the detail text. Reason: no open reaches the arm, so reaching it is the engine disagreeing with itself, and Source would blame the file.
- **Q3 (item 4).** Should `files_read` in dataset.rs's test module change? Default: unchanged. It tests literal-path matching over fixtures in a folder with no `=`, and restates no engine statement.
- **Q4 (item 4, the three unreached statements).** Should the new file engine/tests/read_parquet_file_only_scan.rs (T-SCAN) be the pin for S6 to S8 and the one-place rule, at about 55 lines and one new file? Default: yes. Without it, nothing pins S6 to S8.
- **Q5 (item 6).** Should PR 377's "position 0" mutation be recorded as unpinned, or re-pinned by refactoring the lookup into a pure function with a unit test? Default: unpinned, with the reason. The arm is unreachable through an open, and the refactor adds lines to product code for an unreachable arm.
- **Q6.** Should T5s, the only fixture that reaches covering_sample, live in admission_format_semantics.rs (a 12th file) because it uses `write_geoparquet`'s F-6 shape? Default: yes.
- **Q7 (O2 tripwire).** What does the tripwire cover? Default: names at every position and the count, plus the key-named column's Arrow type. It does not cover every column's type, because DuckDB's Arrow export may map some types differently from arrow-rs for reasons unrelated to this fault.
- **Q8 (item 8).** Is a kernel or shell test for the saved-project row needed? Default: none, for the reasons in §5's row. Alternative: a kernel project test with a one-row file under a key folder and a saved declared identity on the key, out of this engine piece's module.
- **Q9.** Should the oracle file's covering oracle and count oracle also take the option? Default: no. They read the campaign's own fixture through a folder with no `=`.
- **Q10.** Are the bounds in §6 (R1 to R5) right? They are proposals, not measured.
- **Q11.** Is item 85 on main before the fix's branch? The form assumes so. If not, §11 changes.
- **Q12 (pins).** The brief says cite by path and function; the architect's check names line-and-hash pins. Default: the form cites by path and function at 86752a4c, and the custodian adds line-and-hash pins at filing if the architect asks.

## 3. Item 5's detail words

Today's source text in `check_names_align` (engine/src/dataset.rs), byte-copied verbatim from the Read:

```
                    "the file's footer lists {n} top-level column(s) but the schema probe reported \
                     {m}; which column each name reads could not be decided"
```

- **Default:** keep it unchanged for both directions (m < n and m > n). It reads true either way: it states both counts and says which column each name reads could not be decided. It adds no string.
- **Alternative (proposed words, not a quote):** for m > n only, "the file's footer lists {n} top-level column(s) but the schema probe reported {m}, more than the file holds; a column the file does not hold is not shown". This adds one string.
- **The error is unchanged:** `EngineError::InternalInconsistency { detail }`.
- **Reasons against item 5:** none found. My reading turned up no cause at DuckDB v1.5.5 of a bound column beyond the file's own with the option on (§0 H3). That is a reading, not a run; probe part 3's line (a) is the measurement. The draft also checks that no existing test is newly refused (§5, invalidators).

## 4. Size by §21c (insertions plus deletions, comments and tests counted)

| File | Lines |
|---|---|
| engine/src/dataset.rs | ~60 (function and doc 12, the four statements ~8, check_names_align and doc ~10, T-ALIGN ~30) |
| engine/src/stream.rs | ~12 (build_sql 2, comment 2, three tests ~8) |
| engine/src/trace.rs | ~2 (prose, if it states the statement) |
| engine/src/index.rs | ~2 |
| engine/src/layout.rs | ~6 |
| engine/src/lod.rs | ~10 (the arm and its doc) |
| engine/tests/b1_projection_hostile_names.rs | ~170 (T1, T2, T-DEEP, T-DECL, publish drain and tripwire helpers) |
| engine/tests/covering_case_collision.rs | ~170 (T3, T4, T5, CC-6, open_cancellable, both reads, tripwire helpers) |
| engine/tests/admission_format_semantics.rs | ~50 (T5s) |
| engine/tests/lod_tier_builder.rs | ~45 (T-D split out, comment rewritten) |
| engine/tests/admission_property_campaign.rs | ~20 |
| engine/tests/read_parquet_file_only_scan.rs | ~55 (new) |
| KNOWN-LIMITATIONS.md | ~12 (the advisor's words) |
| **Total** | **about 614 lines, 12 files plus the form** |

That exceeds §21c's 150 lines and 8 files, so the full form, as already ruled.

## 5. Every file read

Everything is under D:/wt/read-1203e at 86752a4c. "Read" means opened with Read, in whole or in part; "searched" means Grep or Glob only.

**Read:**

- engine/README.md (owner's index) and kernel/README.md (owner's index)
- state/directives/2026-12-03-advisor-ruling-adv-2026-12-03-14-the-fix-is-the-file-only-read-a-third-probe-part-the-full-form-drafted-the-kl-words-wait.md
- state/directives/2026-12-03-advisor-ruling-adv-2026-12-03-13-the-open-paths-fault-is-s1-full-form-placed-first-the-shape-is-the-advisors-after-the-route-read.md
- state/directives/2026-11-29-advisor-ruling-adv-2026-11-29-06-every-build-gate-says-the-security-posture-sentence-addenda-for-pieces-gated-before-pr-367-waits.md
- state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-architect-read.md
- state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-probe-tester-report.md
- state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-probe-part-2-tester-report.md
- state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-route-read-architect.md
- state/drafts/2026-12-03-open-path-hive-key-known-limitations-item-lead-data-draft.md
- docs/PREREGISTRATION-TEMPLATE.md; .claude/agents/architect.md; governance/AUTONOMY.md (§21a, §21c, §25 (e), Rule (00))
- docs/09_Security_and_Privacy.md (whole)
- governance/forms/engine/COVERING-CASE-COLLISION-BINDS-OTHER-COLUMN-FULL-PREREGISTRATION.md
- governance/forms/engine/CONNECTION-REUSE-RECYCLED-INTERRUPT-FLAKE-FULL-PREREGISTRATION.md
- governance/forms/engine/LOD-TIER-IDENTITY-BINDS-FILE-NAME-PREREGISTRATION.md
- engine/src/dataset.rs, engine/src/stream.rs, engine/src/lod.rs, engine/src/pool.rs, engine/src/index.rs (build_observed), engine/src/layout.rs (header, rewrite, curve_keys), engine/src/predicate.rs (FilterError's Display), engine/src/fixture.rs, engine/src/identity.rs
- engine/tests/lod_tier_builder.rs, engine/tests/b1_projection_hostile_names.rs, engine/tests/covering_case_collision.rs, engine/tests/admission_format_semantics.rs, engine/tests/admission_property_campaign.rs (module doc, the covering oracle, composed_sql, forbidden_in, check_composed, the count oracle)
- kernel/src/project/mod.rs (open_project, open_project_command); kernel/src/dataset_ref.rs (linked, check, mapped_column)
- frontends/shell/src/project/reopenNotices.ts (notices); frontends/shell/src/project/openProject.ts (reopenApply)

**Searched:**

- engine/src and kernel/src (read_parquet); engine/tests (UnknownColumn); engine/tests/slice.rs (h6)
- kernel/src (skip_uniqueness_check; reopen and mapped_column); kernel/src/skp.rs (IdentityUnusable, UnknownColumn)
- frontends/shell/src (reopen; unknown_column; the O-18 and R-ENG notices); frontends/shell/src/style (a missing column)
- docs and docs/adr (read_parquet; ADR-021's composition); protocol (read_parquet: none)
- KNOWN-LIMITATIONS.md and governance/forms (paths only)
- engine/src/dataset.rs (open entry points); engine/src (the stream and projection signatures)

There were no tool refusals.
