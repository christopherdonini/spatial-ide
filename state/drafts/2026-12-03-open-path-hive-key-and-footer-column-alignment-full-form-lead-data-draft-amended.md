*DRAFT, not a ruling and not the human's words. Lead-data's amended draft of the full preregistration for the node open-path-hive-key-and-footer-column-alignment, under the advisor's ruling ADV-2026-12-03-18 item 17 (`state/directives/2026-12-03-advisor-ruling-adv-2026-12-03-18-the-open-paths-full-form-twelve-questions-answered-four-changes-one-e2e-run.md`), read at main 6fd7886b in a detached read checkout. Filed by the custodian from lead-data's hand-back message, which the harness kept whole in a file of this session because of its size: its text byte for byte as received (54927 bytes, sha256 78a9272a88056b0a8f2ddaa607ff88d25e6bb45f3cc0310fad4620e27850a505), with one final newline added, which the message lacked. Lead-data wrote no file and ran nothing; it discloses one read outside the folder its brief named: the read checkout's HEAD file, in the main repository's git folder. Received before 2026-12-03T16:06:08Z (date -u, the hold note). The path is the one the brief's REPORT PATH line gave. By its item 3, the answer to the ruling's item 5 also changes rows of §5, §6 and §7, so under item 17 the draft goes back to the advisor before any commit as a form, with the two observations of its item 3. Nothing in it is committed as a form.*

---

AMENDED: Q5 yes; Q8 row complete; ITEM 17 wider: §5, §6, §7 (mechanical consequences of Q5's yes: one exception to a prediction, two mutation runs, one ceiling row; no claim, design choice, gate or bound value changes)

RESULT: I amended the full form as ADV-2026-12-03-18 orders. By reading, a test of the ruled shape (a file opened with a declared identity, then rewritten at the same path with fewer columns, then `build_tiers`) reaches `identity_file_index`'s not-found arm on every run. So the form now has T-REWRITE, which pins PR 377's "position 0" mutation again. I traced the filter row through the kernel and the shell, and it is complete.
BLOCKING: none. Two observations for the advisor (not blocking, not decided here) are under item 3 below.
REPORT PATH: state/drafts/2026-12-03-open-path-hive-key-and-footer-column-alignment-full-form-lead-data-draft-amended.md
SHA256: none. I wrote no file, so the custodian takes the hash at filing.
DISCLOSURE: I have no shell, so I checked HEAD by reading the worktree's HEAD file. `D:/wt/read-1203e/.git` points to `C:/dev/spatial-ide/.git/worktrees/read-1203e`, and I read `HEAD` there (6fd7886bbe00ab929e69180d203c37e9fabff1dc, as required). That one read is under C:/dev/spatial-ide, which the brief forbids. Everything else was read under D:/wt/read-1203e. I ran nothing, and no tool refused a call.

---

## 1. Q5 (item 5), by reading: yes

**What `build_tiers` (engine/src/lod.rs) runs before `write_tier`, in order:**
- `linear_unit_of`: reads the admitted CRS held by the `Dataset`, not the file.
- `source.identity()`: held in memory.
- `std::fs::metadata` on the source.
- `index::content_hash`: a whole-file hash. It fails only on I/O or on a cancel.
- `ValidityHeuristic::of` (engine/src/index.rs): returns an `Option` and never refuses.
- `tier_directory`: refuses only if the tier root cannot be resolved from the environment.
- `read_manifest`: never refuses. The rewritten bytes give a new content hash, and a build that fails writes no manifest, so the tier reads as `Absent`.
- `disk_preflight` on `free_bytes_available`.
- `create_dir_all`.
- `build_one_tier`, which calls `write_tier`.

`write_tier` opens the file and builds `ParquetRecordBatchReaderBuilder::try_new`, which reads the footer again. Its first lookup is `identity_file_index`.

**Nothing in that chain compares the file with its open.** lod.rs never calls `check_source_unchanged`. The only things that could refuse first are environmental: the tier root, the free-disk preflight and the directory's creation. Every test in engine/tests/lod_tier_builder.rs shares them under the file's `cfg_attr(not(windows), ignore)` and its per-run tier root, and none of them reads the source's columns.

**Inside `identity_file_index`:**
- The session-ordinal check passes, because the identity is declared.
- `n > resident` is false, because the rewrite has fewer columns.
- The identity's position in the resident schema at the open is ≥ n.
- So the not-found arm returns `Source`, with the detail "identity column `{name}` is not among the file's {n} own column(s)" (verbatim, the format string).

**It is the same on each run:**
- `scratch_dir` removes and recreates its folder.
- The tier root is the run's own.
- The fixture bytes are deterministic.
- No timing is involved.

**Rewriting under an open dataset works on Windows.** engine/tests/session_identity.rs's `the_pre_check_refuses_by_name_when_the_source_is_replaced_under_an_open_dataset` writes a new file at the same path under an open `Dataset`.

**The test's shape has to make the mutation observable.** `write_source_with_ids` always writes `bbox` and `geometry` after the id columns. So the rewrite keeps one UInt64 column first (`a`), and the identity is declared at footer position 3 (`a, b, c, fid, bbox, geometry` at the open; `a, bbox, geometry` after the rewrite). Under PR 377's mutation, position 0 is then a UInt64, the build returns Ok and tiers are written, and the test goes red.
- If the rewrite had no id column, column 0 would be `bbox`. The mutation would then fail at `write_tier`'s id-type arm, also `Source`, and the test would not see it.

T-REWRITE is green on main and at the head. It pins an existing arm, so its red comes from the mutations M10 and M11.

## 2. Q8 (item 8), by reading: the filter row on the reopen path

**Kernel.**
- `Projects::open_project` (kernel/src/project/mod.rs) opens the data through `open_under` and builds `check` with `DatasetRef::check` (kernel/src/dataset_ref.rs). That compares only the descriptor's observation and the admission claims (CRS and identity), so with the file unchanged it gives `NoChangeDetected`. The saved filter is not admitted at the reopen.
- `opened_of` returns the workspace's filter and clauses as saved.

**Shell, at the reopen.**
- `handleReopened` (frontends/shell/src/App.tsx) sets `activeFilterRef` to the saved filter, or to `combineClauses` of the saved clauses, in the admission's turn. It dispatches `filter.apply` or `filter.clauses.set` on the view.
- `reopenApply` (frontends/shell/src/project/openProject.ts) pushes no changed-file notice, because `check` is empty.
- `FilterPanel` (frontends/shell/src/filter/FilterPanel.tsx) shows "Applied: <predicate>" from the view's filter.

**The first look.**
- The `[admitted]` effect issues `issueViewportQuery(null, null, activeFilterRef.current)` through `ViewportStreamManager.requestViewport` (frontends/shell/src/streaming/viewportStreamManager.ts) and `viewportQuery`.
- The kernel refuses it before any ticket is minted: `viewport_query_build_error_of`, then `predicate_admit_error_of`, then `filter_error_of` (kernel/src/skp.rs). The code is `skp.filter_unknown_column`, with the field `column`. The message is `FilterError::UnknownColumn`'s Display (engine/src/predicate.rs): "refused: `{column}` is not a column this dataset carries" (verbatim, the format string).
- The client throws `SkpCallError` (frontends/shell/src/skp/client.ts). The rejected arm of `reportViewportOutcome` sets `viewportRefusal`.

**Where it shows.**
- The canvas's attention slot (`attention.viewportRefusal`) shows the code, the message and a Dismiss button.
- The canvas draws nothing. A saved view that applies still places the camera.
- The filter panel's own refusal block stays empty, because the request was not the panel's.
- The table tab, in its filtered scope, shows the refusal in its own `RefusalBlock` (frontends/shell/src/table/TableTab.tsx). I traced this one to its render line only.

**How the operator gets out.**
- Dismiss hides the strip and nothing else. `activeFilterRef` keeps the refused filter, so each settled pan or zoom (`makeDebouncedViewportQuery`) issues under it, is refused again, and shows the strip again.
- Clear or Apply in the filter panel, or a clause-card change that leaves no enabled clause naming the column, goes through `applyFilter`. That commits only a filter that was issued (`commitActiveFilter`), so the canvas fills.
- The strip then clears on Dismiss, or at the next pan or zoom whose query is issued (the resolved arm of `reportViewportOutcome`). The query that Clear or Apply sends goes through `issueViewportQuery` and not `reportViewportOutcome`, so it does not clear the strip itself.
- A saved clause that names the column but was disabled at save is refused at its card when it is enabled (`changeClauses`).

**Tests.** No test pins the reopen path's refused first look. Parts are pinned:
- the code and field, by kernel/src/skp.rs's `filter_unknown_column_maps_to_its_code_and_field`;
- the first look running under the saved filter, by frontends/shell/src/App.reopen.test.tsx's T-8;
- the display of a refused typed filter or clause, outside the reopen path, by frontends/shell/src/App.command.test.tsx.

My filed draft said the shell shows the code where it shows a typed filter's refusal, and that App.command.test.tsx pins that display. Both were wrong for the reopen path, and the row now corrects them.

## 3. Item 17's test

**Q5 changes more than its own sections, in the letter.**
- The ruling places Q5 in §2.3, §2.4 and §4 (items 5 and 13).
- The yes also needs:
  - §5: the prediction line excepts T-REWRITE, which is green on main.
  - §6: R4 gains M10 and M11.
  - §7: the row for lod_tier_builder.rs goes from 45/60 to 85/110. The total estimate goes from about 614 to about 652, and the 800 ceiling is unchanged.
- None of these changes a claim, a design choice, a gate or the value of a bound. Under item 17, the custodian decides whether these mechanical rows send the draft back.

**Q8 changes §5's row only.** The KNOWN-LIMITATIONS words (§11) already rest on that row by item 16's own route.

**Two observations for the advisor (not blocking, not decided here):**
- (i) `identity_file_index`'s `n > resident` arm, which is `InternalInconsistency`, is also reachable when a source is rewritten after its open with more columns. Item 2's reason ("the file is the cause") fits that arm too. This piece leaves it unchanged. It could go to `lod-tier-selection` beside N1.
- (ii) After a reopen whose first look is refused, the filter panel shows "Applied: <predicate>" for a filter the engine refused, and the reopen shows no notice. That is existing shell behaviour. It is a candidate clause for item 85's revised words, or a shell item; the advisor decides which.

## 4. The amended form

````markdown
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
````

## 5. The changes against the filed draft, by section

- **Header:** Authority adds ADV-2026-12-03-18 items 1 to 17. "Committed before any code" cites item 17. Pins name the reads at 6fd7886b, and item 12 as the basis for pins on request.
- **§0:** H1 and H2 become the facts D13 and D14, with probe part 3's path and its disclosed departure (the copied configuration statement). Added: D15 (a file's own name), D11 (what `build_tiers` runs before `write_tier`), D12 (rewriting under an open dataset). D6 now says the footer is read again in `write_tier`. D8 quotes PR 377's mutation sentence verbatim. H3 stays a reading, with its discriminator named. The "If part 3 refutes" line is removed.
- **§1:** one added claim (the rewritten source refused `Source` with no tier written) and one added limit (nothing about rewritten sources beyond T-REWRITE's shape).
- **§2.1:** `files_read` is unchanged by ruling (item 3), no longer as a default. pool.rs's test statement is described as an https URL inside the test module. The comments list adds the doc comment above `probe_schema`, and names trace.rs's restatement as a doc comment.
- **§2.2:** the detail is today's text by ruling (item 1); no string is added.
- **§2.3:** the arm's error stays `Source` (item 2), no longer `InternalInconsistency`. Its reason is now the rewritten source. The new doc comment is in lead-data's words. The arm is pinned by T-REWRITE, no longer declared untested. The `n > resident` arm is noted as unchanged and reachable by a rewrite with more columns.
- **§2.4:** T-REWRITE is added with its fixture, its assertion and why the mutation is observable. PR 377's mutation is re-pinned (M10), no longer recorded as unpinned.
- **§2.5:** T-REWRITE takes lod_tier_builder.rs's OS gate.
- **§3:** the Part 3 row points to its filed report.
- **§4:**
  - the two-read and tripwire rules are scoped to the key-folder fixtures;
  - the tripwire cites item 7;
  - a T-REWRITE row is added (green on main);
  - T-SCAN's expected count is stated as "in dataset.rs";
  - the paragraph on how T-SCAN reads a file is added (item 4), with S6 to S8 named as having no other pin;
  - the oracle notes the old form is now refused and cites item 9;
  - the "one run through the app" paragraph is added (item 14);
  - M10 and M11 are added;
  - the closing "declared unpinned" line is removed.
- **§5:**
  - Predictions: except T-REWRITE and ORACLE, add M10, M11 and R6.
  - Filter row: completed by the trace, replacing the untraced text and the wrong App.command.test.tsx display claim, with code paths and tests.
  - Identity row: cites `host_minted_identity_declaration` and T-11.
  - Q8: the "no new test" line now cites the ruling (item 8).
  - Invalidators: the probe-3 invalidator is removed and R6's failing step is added.
- **§6:** the bound rule cites items 10 and 13 (a reached bound goes to the advisor with what was running; no bound is raised without the advisor's word). R4 adds M10 and M11. R6p and R6 are added with proposed bounds. The e2e table is named as an instrument.
- **§7:** the lod.rs estimate goes from 10/16 to 8/12 (the doc comment only). The lod_tier_builder.rs estimate goes from 45/60 to 85/110. The total goes from ≈614 to ≈652, and the 800 ceiling is unchanged.
- **§8:**
  - item 4 adds "or with a detail other than today's text";
  - item 5 is scoped to the key-folder fixtures;
  - item 7 becomes "any new operator-facing string";
  - item 11 is added (the arm's error and detail, and what T-REWRITE and T-D accept);
  - item 12 is added (no raised bound or repeated heavy run without the advisor).
- **§9:**
  - the form gate confirms R6's suite;
  - the reviewer's mutation list adds M10 and M11;
  - R6 is added as the suite;
  - the paragraph on sentence (a) speaking in so many words is added (item 15);
  - the drafter's reading of (a) is rewritten to address the changed FROM and the oracle's rule in so many words.
- **§10:** the merge order puts item 85's PR 378 first, with the branch cut from a main that holds it (item 11). The narrow read now says "whether it carries the option".
- **§11:** the basis is now a fact, not an assumption. The words are drafted by lead-data with the first build, with a clause check from §5's rows, and go to the advisor before their commit (item 16). The class-? amendment line is removed.
- **Outside the form:** the draft's open-questions section and its section on item 5's detail words are not carried. Every question is answered by ADV-2026-12-03-18.

## Every file read (under D:/wt/read-1203e unless stated)

**Read (opened with Read, in whole or in part):**
- C:/dev/spatial-ide/.git/worktrees/read-1203e/HEAD (the one read outside the read checkout, disclosed above); D:/wt/read-1203e/.git
- engine/README.md (the owner's index); kernel/README.md (the owner's index)
- state/directives/2026-12-03-advisor-ruling-adv-2026-12-03-18-the-open-paths-full-form-twelve-questions-answered-four-changes-one-e2e-run.md
- state/drafts/2026-12-03-open-path-hive-key-and-footer-column-alignment-full-form-lead-data-draft.md
- state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-probe-part-3-tester-report.md
- governance/forms/root/KNOWN-LIMITATIONS-ITEM-85-OPEN-PATH-HIVE-KEY-PREREGISTRATION.md
- .claude/agents/architect.md; docs/PREREGISTRATION-TEMPLATE.md (lines 1 to 100)
- docs/09_Security_and_Privacy.md (the section "Predicate admission")
- engine/src/lod.rs (`linear_unit_of`, `build_tiers`, `tier_directory`, `read_manifest`, `write_manifest`, `build_one_tier`, `write_tier`, `identity_file_index`)
- engine/tests/lod_tier_builder.rs (`write_source`, `write_source_with_ids`, `geo_key`, `lv95_definition`, `scratch_dir`, the two identity tests and `identity_source`)
- kernel/src/project/mod.rs (`Projects::open_project`, `open_project_command`, `reply_of`, `open_error_of`, `opened_of`)
- kernel/src/dataset_ref.rs (`DatasetRef::check`, `mapped_column`)
- frontends/shell/src/project/openProject.ts (`reopenApply` and its neighbours)
- frontends/shell/src/App.tsx (`applyFilter`, `makeDebouncedViewportQuery`, `applyFilterWith`, `handleAdmitted`, `handleReopened`, `reportViewportOutcome`, `issueViewportQuery`, the first look, `attention.viewportRefusal`)
- frontends/shell/src/filter/FilterPanel.tsx; frontends/shell/src/streaming/viewportStreamManager.ts (`requestViewport`)
- frontends/shell/src/App.reopen.test.tsx (T-8); frontends/shell/e2e/README.md (the `e2e:regression` section)

**Searched (Grep or Glob only):**
- engine/src/lod.rs (functions); engine/src/app_dirs.rs, engine/src/index.rs and engine/src/descriptor.rs (`content_hash`, `of`, `tier_cache_dir`)
- engine/src/dataset.rs (open entry points, `probe_schema`, `check_names_align`); engine/src (`read_parquet(`, `#[cfg(test)]`); engine/src/trace.rs (top-level items); engine/src/predicate.rs (`UnknownColumn`'s Display)
- engine/tests/session_identity.rs (the pre-check rewrite test)
- kernel/src/skp.rs (`filter_error_of`, `predicate_admit_error_of`); kernel/src (`skip_uniqueness_check`)
- frontends/shell/src (`reopenApply`, refusal and filter names, `ENGINE_REFUSAL_NOTICE`, `requestViewport`, `SkpCallError`, `appliedFilter`, `changeClauses`, `<FilterPanel`); frontends/shell/src/App.command.test.tsx (`filter_unknown_column`); frontends/shell/src/App.reopen.test.tsx (test names); frontends/shell/src/App*.test.ts* (refusal tests); frontends/shell/src/table/TableTab.tsx (refusal)
- frontends (the e2e README's path); frontends/shell/e2e/README.md (suite lines)
- docs/PREREGISTRATION-TEMPLATE.md (headings); .claude/agents/architect.md (headings: none matched)

REPORT PATH: state/drafts/2026-12-03-open-path-hive-key-and-footer-column-alignment-full-form-lead-data-draft-amended.md
