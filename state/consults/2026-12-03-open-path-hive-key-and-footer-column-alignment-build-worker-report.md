*The build worker's report on the node open-path-hive-key-and-footer-column-alignment, worker-high on Sonnet 5.5, filed by the custodian from its hand-back message, its text byte for byte with the harness's two-space indent removed (10115 bytes, sha256 a21b64152e506acdbe02a82b586f10f6018d7948716473e6db93ed82bde73073); the worker wrote no file. Received before 2026-12-03T20:13:21Z (date -u, the hold note). Its first line is a STOP on two ceilings. Of the two, engine/src/index.rs stands over its ceiling and is filed as class 8 in the form's Amendment 4; engine/src/lod.rs is within its ceiling as amended (Amendment 2 change 25), which the report read unamended. The custodian pushed the branch at a0bbab20 after it, as logged at 2026-12-03T20:15:18Z. The build's target is the folder its departure 1 names, not the one its brief named. Facts only; nothing in it is a ruling.*

---

STOP: two §7 ceilings are over (engine/src/index.rs 7 against 4, engine/src/lod.rs 13 against 12), so I did not push. Both commits are made on cut/open-path-hive-key-and-footer-column-alignment, the worktree is clean, and R1 and every other check passed.

HEAD is a0bbab206ca288fd29d1f419e07797295cf479d9, on top of f4a3069d06bb31762833c78ad27cdcb0e03fdbdb.

**Commits** (each carries the Co-Authored-By and Claude-Session trailers from the harness note; `git commit -s` also added a Signed-off-by line from git's own config, which I did not type):
- 193495a59c33a07180e8aed3b985fca4fcb4fc77 — `test: engine: a key folder's name and the footer's column count, pinned (red first; open-path-hive-key-and-footer-column-alignment)`. 7 files, 556 insertions, 32 deletions. It changes no product line.
- a0bbab206ca288fd29d1f419e07797295cf479d9 — `fix: engine: every read of a user's file takes the file's own columns alone (hive_partitioning = 0), and the column count is checked both ways (open-path-hive-key-and-footer-column-alignment)`. 7 files, 77 insertions, 28 deletions.

**Diff stat** `f4a3069d...HEAD`: 12 files, 633 insertions, 60 deletions. Numstat is insertions plus deletions against the §7 ceiling:

| File | Ins | Del | Sum | Ceiling | |
|---|---|---|---|---|---|
| engine/src/dataset.rs | 69 | 10 | 79 | 80 | ok |
| engine/src/index.rs | 5 | 2 | 7 | 4 | OVER |
| engine/src/layout.rs | 4 | 2 | 6 | 10 | ok |
| engine/src/lod.rs | 7 | 6 | 13 | 12 | OVER |
| engine/src/stream.rs | 10 | 6 | 16 | 20 | ok |
| engine/src/trace.rs | 1 | 1 | 2 | 4 | ok |
| engine/tests/admission_format_semantics.rs | 68 | 0 | 68 | 70 | ok |
| engine/tests/admission_property_campaign.rs | 23 | 5 | 28 | 30 | ok |
| engine/tests/b1_projection_hostile_names.rs | 119 | 2 | 121 | 220 | ok |
| engine/tests/covering_case_collision.rs | 193 | 13 | 206 | 220 | ok |
| engine/tests/lod_tier_builder.rs | 69 | 13 | 82 | 110 | ok |
| engine/tests/read_parquet_file_only_scan.rs (new) | 65 | 0 | 65 | 75 | ok |

KNOWN-LIMITATIONS.md is not touched; it is not mine to edit.

The two overruns:
- **index.rs.** `build_observed`'s one-line `p = ...duckdb_literal_path(...)` argument becomes the four-line `src = crate::dataset::read_parquet_file_only(&format!(...))` that rustfmt wraps, plus the FROM line. A shorter spelling would need a `use` line or a helper outside the form's text. The form's estimate of 2 lines was too low.
- **lod.rs.** The §2.3 text is mandated whole. It needs about 7 new lines against 6 removed, and only the first two lines of the old comment survive unchanged.

This needs the custodian's class-8 filing or a ruling.

**§2.1's function as committed** (dataset.rs, beside `duckdb_literal_path`, with Amendment 3 change 1 in place):
```rust
pub(crate) fn read_parquet_file_only(arg: &str) -> String {
    format!("read_parquet({arg}, hive_partitioning = 0)")
}
```

`git grep -n -i "read_parquet(" HEAD -- engine/src` gives these lines. Exactly one is counted.
- dataset.rs:1108 is a `///` comment.
- **dataset.rs:1958 is counted.** It is the `format!` body above, and it holds `hive_partitioning = 0`.
- dataset.rs:2349 is `files_read`, inside the test module (ADV-18 item 3).
- layout.rs:338 is a comment.
- pool.rs:792 is in pool.rs's test module, an https URL.
- stream.rs:1808 is a comment.
- stream.rs:3856, 3858, 3941 and 3968 are the SQL-TEXT tests, inside the test module.
- trace.rs:414 is a doc comment.

I emulated T-SCAN's algorithm over engine/src with a node script. It counts 8 lines at f4a3069d and exactly 1 at HEAD. T-SCAN itself has not been run.

**§4 rows** (test name, file, main items called; each item verified present at f4a3069d by `git grep`):
- **T1** `a_column_named_like_a_folders_key_reads_the_files_own_values`, b1_projection_hostile_names.rs.
- **T2** `a_column_named_like_a_folders_key_in_another_case_reads_the_files_own_values`, b1.
- **T-DEEP** `a_key_folder_above_the_files_parent_replaces_no_value`, b1.
- **T-DECL** `a_declared_identity_beside_a_column_named_like_a_folders_key_reads_the_files_own_values`, b1.
  - All four go through `zone_under_a_key_folder`.
  - They call `Dataset::open_cancellable`, `file_schema`, `resolve_projection`, `stream_projected_with_cancel`, `stream_for_publish` and `BatchStream::next_into`.
  - The tripwire is `ParquetRecordBatchReaderBuilder`'s footer schema.
- **CC-6** `a_file_under_a_key_value_folder_opens_with_its_covering_kept`, covering_case_collision.rs. It is at `kv/year=2024/f.parquet`.
- **T3** `an_id_column_named_like_a_folders_key_is_verified_over_the_files_own_ids`, cc. It calls `identity().uniqueness()` (`IdUniqueness::VerifiedAtOpenFullFile`) and `verified_rows()`.
- **T4** `a_geometry_column_named_like_a_folders_key_reads_the_files_own_wkb`, cc. It calls `wkb::encode_polygon`.
- **T5** `a_bbox_column_named_like_a_folders_key_keeps_the_covering_and_reads_the_files_own_rows`, cc. It calls `covering()`.
  - CC-6 and T3 to T5 share the helpers `kv_fixture`, `opened_under_a_key_folder`, `footer_tripwire` and `both_reads`.
  - Those helpers use `open_cancellable`, `resolve_projection`, `stream_projected_with_cancel`, `stream_for_publish`, `next_into`, `rows_over_true_extent` and `true_extent_query`.
- **T5s** `a_key_folder_named_like_the_covering_leaves_the_sample_level_reading_the_files_own_bbox`, admission_format_semantics.rs. It calls `write_geoparquet`, `open_cancellable`, `envelope_metadata` and both reads.
- **T-D** `a_declared_identity_named_like_a_folders_key_is_refused_at_open_as_a_column_the_file_lacks`, lod_tier_builder.rs. It calls `open_cancellable` and `EngineError::IdentityUnusable`.
- **T-REWRITE** `a_source_rewritten_without_the_identitys_column_is_refused_and_no_tier_is_written`, lod_tier_builder.rs. It calls `open_cancellable`, `build_tiers`, `index::content_hash` and `tier_run_root`.
  - File D is removed from `an_identity_with_no_column_of_its_own_in_the_file_is_refused_and_no_tier_is_written` (file C stays), and the position-0 comment line is gone.
  - T-D and T-REWRITE carry the `cfg_attr(not(windows), ignore = ...)` text word for word.
- **T-ALIGN** `the_footer_and_the_schema_probe_must_agree_on_the_column_count`, dataset.rs test module. It calls `check_names_align` and `EngineError::InternalInconsistency`.
- **T-SCAN** `the_engine_source_reads_a_users_file_through_one_spelling`, read_parquet_file_only_scan.rs (new). It calls only std.
- **SQL-TEXT**, stream.rs, three tests with the prefix `FROM read_parquet(?, hive_partitioning = 0)`:
  - `the_where_composition_matrix_matches_the_declared_rule_exactly` (the `PREFIX` and `PROJECTED_PREFIX` consts);
  - `the_predicate_text_rides_verbatim_never_rewritten_or_case_folded`;
  - `the_projected_select_prefix_places_declared_columns_after_geometry_and_leaves_where_verbatim`.

**Commit 2** (what each part changed):
- S1 to S8 are built from the function: S1 and S2 (`probe_schema`), S3 (`covering_sample`), S4 (`admit_identity`), S5 (`build_sql`), S6 (index.rs), S7 (layout.rs `rewrite`'s COPY, alias `s` kept) and S8 (layout.rs `curve_keys`).
- `check_names_align` is now `m != n`, with the detail byte for byte and the new doc comment.
- Comments updated: the `probe_schema` doc, the stream.rs produce-path comment, the trace.rs doc, and the `identity_file_index` doc (lod.rs, §2.3's text, code unchanged).
- Oracle (admission_property_campaign.rs):
  - `composed_sql`'s FROM;
  - the FROM rule (two children; child 1 is `COMPARISON` / `COMPARE_EQUAL`, left a `COLUMN_REF` named `hive_partitioning`, right `CONSTANT` / `VALUE_CONSTANT` with `value.type.id` = `INTEGER` and `value.value` = 0);
  - the refusal text;
  - the comment above the rule;
  - the module doc's statement of the rule.
  - `composed_sql`'s own doc comment, the walk and the forbidden list are untouched.

**R1**: `timeout 1500 cargo test --locked -p spatial-engine --no-run`, one shared hold, log D:/wt-data/openpath/w-29-r1.log.
- Exit code 0.
- Cargo reported `Finished test profile ... in 12m 58s`.
- The hold-to-release wall clock is not separately captured; it began about 19:59Z.
- No warning or error lines, so no compile-fix commit was needed.
- I ran no test.

**Checks**:
- `cargo fmt -p spatial-engine -- --check` — rc 0 (log w-25-fmt2.log), run after commit 2's edits and with nothing changed since.
- numstat — the table above, with two overruns.
- `read_parquet(` listing — as above, one counted line.
- `node scripts/plan/verify-cites.mjs` from D:/wt/openpath — rc 0, `verify:cites PASS ... 4420 file(s)`. Log w-31-cites2.log, with 414 loose references advised.
- Push — not done.

**df** (`df -m`, C: and D: available MB):
- before the hold: C 42864, D 57546.
- after: C 42883, D 51488.
- C: was only about 1.9 GB above the 40960 floor but did not shrink.

**Departures and notes**:
1. The target directory is `CARGO_TARGET_DIR=D:/wt-data/openpath/target`, a new folder inside my own scratch. My copy of the brief's target name did not survive compaction, and I did not read a transcript to recover it. Nothing under D:/wt-targets was touched. The build is about 6 GB on D:, and the custodian may want it swept after the gates.
2. The new tests are in the form's names with my own bodies. Where a key-named column cannot be projected (`resolve_projection` refuses it), "both reads" use an empty projection:
   - T3 compares ids;
   - T4 compares re-encoded WKB against the file's own;
   - T5 and CC-6 compare row counts under a bbox query over the true extent.
3. The reading copy matched the form wherever I checked; I found no differences.
4. Near the end I tried to `cat` a background task's `.output` file. The permission classifier refused it, and I did not retry. I read nothing under a temp folder or any transcript.
5. Scratch is D:/wt-data/openpath/w-01 to w-31, with the commit messages at w-21-msg1.txt and w-26-msg2.txt.

**For the custodian**: either rule the two overruns (class 8) and say whether to push as is, or tell me to trim them. I see no honest way to bring index.rs to 4 lines without a form change. lod.rs could reach 12 only by dropping a word or two of the mandated text.
