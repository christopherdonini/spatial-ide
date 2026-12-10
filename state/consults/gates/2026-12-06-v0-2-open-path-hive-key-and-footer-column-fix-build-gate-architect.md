*The architect's build gate of the full form for the PLAN node `v0-2-open-path-hive-key-and-footer-column-fix`, attempt 1, at the branch head `774bdb32a106841f6704a1da12cb4b8ad3e64a5f` (PR 396, a draft against release/v0.2; node:v0-2-open-path-hive-key-and-footer-column-fix@build-gate-architect), read only in the head's checkout D:/wt/v02fix and the detached read checkouts D:/wt/read-1205r (release/v0.2 at 7402b645), D:/wt/read-1205s (3debf439) and D:/wt/read-1206f (main at 20d92990), with no command run. Its dispatch noted at 2026-12-06T07:16:46Z (the hold note). Filed by the custodian from the agent's final message, received at or before 2026-12-06T07:23:53Z (date -u, the hold note), with the harness's two-space indent removed (19078 bytes, sha256 e713f71f9a3a53ee3d752e68f68e927fa9a68528cdd951f19390dd4c78fbd99b); the agent wrote no file. Its run, by the facts script (ADV-2026-11-26-02): records from 2026-12-06T07:16:39.779Z to 2026-12-06T07:23:48.034Z, 153 on claude-opus-5-5; Read 100, Grep 82, Glob 16 only; one mark naming the custodian's live checkout, on the hand-back's own text, where the report says it did not read that checkout. Nothing in this report is applied: its D-1 is the reviewer's D-1 in other words, and both gates' words go to the advisor before any row is appended (ADV-2026-11-27-10 item 2).*

---

BUILD GATE: PASS WITH NOTES — PR 396, cut/v0-2-open-path-hive-key-and-footer-column-fix @ 774bdb32a106841f6704a1da12cb4b8ad3e64a5f (base release/v0.2 @ 7402b64564ca9476664f7871716588335261aaa5; form and rulings read at main @ 20d92990a884069be9257875b6d95cd44407d390). No Correctness or Evidence finding. One Documentation finding (D-1), which must be fixed before the merge request: §0.3 lists tauri-build.yml under "Do not run", but it runs. All three posture lines say "changes nothing".

Branch and commit reviewed: cut/v0-2-open-path-hive-key-and-footer-column-fix @ 774bdb32a106841f6704a1da12cb4b8ad3e64a5f. I ran nothing and used no git; every result below comes from reading the files.

## Check 1: §0's facts at A

- **§0.1: true at A, with what reading can show.** I counted lines in the three trees (head, base, fix):
  - Nine of the ten as-is files have the same line count at A as at 3debf439: dataset.rs 2497, stream.rs 3973, index.rs 969, layout.rs 761, admission_format_semantics.rs 938, admission_property_campaign.rs 1504, b1_projection_hostile_names.rs 1100, covering_case_collision.rs 804, and read_parquet_file_only_scan.rs 65 (new).
  - trace.rs has 800 lines against main's 801, as §0.1 says. Its only change is the `SQL_PREPARED` doc line, which now names `read_parquet(?, hive_partitioning = 0)`.
  - lod.rs has 1992 lines at both base and head, so it is unchanged. lod_tier_builder.rs grew by 40 lines (two imports and T-D). KNOWN-LIMITATIONS gained the nine lines.
  - My net count of +565 lines matches the worker's 607 insertions minus 42 deletions.
  - Equal line counts do not prove the hunks are the same. That proof is the reviewer's script under §8 item 16 (Amendment 1 item 5).
- **§0.3: untrue for one file at A (D-1).**
  - These run for this PR, as §0.3 says: product-ci-rust.yml (pull_request, paths include `engine/**`; cargo build and test on windows-2022, ubuntu-24.04 and macos-latest; toolchain 1.100.0), product-ci-shell.yml (`engine/**`), governance-ci.yml (`**/*.rs`), rust-fmt.yml (`**/*.rs`), dco.yml (pull_request with no paths filter), exposure-scan.yml (pull_request; its range is the PR's base sha to its head sha) and ported-notices.yml (pull_request with no filter).
  - These do not run, as §0.3 says: product-ci-viewer.yml (viewer paths only), pages.yml (push to main), release-artifacts.yml (tags and dispatch) and the adr-003 spike workflows (spike paths).
  - **tauri-build.yml does run.** Its trigger is `workflow_call`, and product-ci-shell.yml's job `tauri-build` calls it with no `if:` condition, so it runs as a job of product-ci-shell's run for this PR. The calling line, verbatim:
    ```
        uses: ./.github/workflows/tauri-build.yml
    ```
  - My own form gate confirmed §0.3 (its check 3) and missed this.
- **§0.4: true at A.** In engine/README.md's Owner's index:
  - The Open-and-admission pinned tests are present and are not among the changed tests: `a_covering_whose_name_matches_two_of_the_files_names_by_case_refuses_the_open_by_name` and `f1_an_absent_crs_key_admits_under_the_formats_own_rule_with_that_provenance`.
  - The LOD row's three `build_tiers_refuses_…` tests are present, and T-D is appended after them.
  - `SQL_PREPARED` is not pinned.
  - "Declared limits" does not list 85.
  - No pointer's target symbol changed.
- **§0.5: true at A.** engine/tests/common/mod.rs is not in the diff (222 lines at both base and head), so `POLYGONS_100K` is as the branch had it. The lead in the third bullet is labelled as a lead.

## Check 2: §1 against the diff, item 85 and the PR

- Nothing is claimed that §1 forbids. The PR body's two claims (a folder named `<name>=<value>` adds no column and replaces no value; the footer's and the probe's counts must agree) are §1's "may claim", in other words.
- The PR makes no claim about performance, the wire or the tier builder. No new string reaches the user: the refusal detail of `check_names_align` is unchanged, and item 85's visible words are main's, as ADV-2026-12-05-42 item 6 rules.
- The body's "red first" names the order of the commits. R2, the reviewer's run, is what proves it.

## Check 3: the change against the constitution

- **The one spelling.** `read_parquet_file_only` in dataset.rs is `pub(crate)` and gives `read_parquet({arg}, hive_partitioning = 0)`. Its eight callers at A:
  - in dataset.rs: `probe_schema` (the Arrow export and the DESCRIBE), `covering_sample`, and `admit_identity`'s scan;
  - in stream.rs: `Dataset::build_sql`;
  - in index.rs: `SpatialIndex::build_observed`;
  - in layout.rs: the clustered COPY and `curve_keys`.
  At the base, all eight sites were bare `read_parquet(...)`. Every other `read_parquet(` line under engine/src at A is a comment line or sits in a `#[cfg(test)] mod tests` block (the `filename=true` line in dataset.rs, plus pool.rs and stream.rs). This is T-SCAN's prediction.
- **The count check.** `check_names_align` now refuses when `m != n`, as `InternalInconsistency`, and its detail text is unchanged.
- **docs/01.**
  - Principle 8 (no black boxes): the silent replacement of a file's values by a folder's value is gone.
  - Principle 7 (async by default): the open is still `open_cancellable`, and the new refusal is synchronous inside the same open.
- **docs/02, docs/10.** Everything changed is inside the engine module. No item is added to the wire, MCP or the protocol. The only new item is `pub(crate)`, and it has product callers.
- **docs/05 ("the raw source is always preserved").** The read is now of the file's own columns.
- **ADR-010 rule 2.** The identity comes from the file's own column:
  - `open_inner` runs `probe_schema`, then `read_file_names` and `check_names_align`, and only then `admit_identity`.
  - With the key folder off, the schema holds only footer columns. T3 asserts `VerifiedAtOpenFullFile` over ids 0 to N under `id=7`.
  - T-D asserts that a key-only name is refused with "no such column".
- **ADR-006:** the open is a pure read. **ADR-004:** no data-plane change.
- **Reads of a user's file outside the spelling, outside test modules.** None is a `read_parquet` statement, and none can take a folder's key:
  - DuckDB's footer functions: `parquet_kv_metadata`, `parquet_schema` (the footer side of the count check) and `parquet_metadata`, in dataset.rs, rowgroup.rs and layout.rs. Their statement text is the same at base and head (§8 item 2).
  - `write_tier` in lod.rs reads through the parquet crate's `ParquetRecordBatchReaderBuilder`. That reader has no folder-key notion, and nothing in the product calls it (check 4).
  - Byte reads: `SourceDescriptor` in descriptor.rs (the footer tail) and `content_hash_observed` in index.rs (sha256).

## Check 4: the tier builder (O8)

No product path calls it at A.
- The one call outside engine/tests and kernel/tests is in kernel/src/skp.rs at `spatial_engine::lod::build_tiers`, inside `mod tests`, which opens below `#[cfg(test)]`.
- `error_of`'s `LodRefused` arm says nothing on the control plane calls it, and engine/src/lib.rs's module doc says no SKP command calls `build_tiers`.
- A search of every Rust file in the checkout, excluding target, found no call under frontends/shell/src-tauri.
- `tier_cache_dir` is `pub(crate)` and is reached only from lod.rs.

## Check 5: R6's conditions at A

The diff changes none of my form gate's answers.
- It touches no file under frontends/, kernel/ or the e2e harness, so the suite (`npm run e2e:regression`) and the session-log note (condition 5: `newestSessionLogPath` feeds only the observed text) are as I read them.
- Condition 1, as Amendment 2 item 2 has it (the listing after the run): the engine diff writes nothing to the app's store. Opening a file reads only.
- Condition 4: engine/tests/common/mod.rs is not in the diff. The new tests write only to places outside the main checkout's target:
  - T-D writes under the checkout's own target/fixtures/lod-tier-builder (`scratch_dir`);
  - T5s writes under the checkout's own target/fixtures/admission-p1 (`fixture_dir`);
  - the b1 and covering tests write under `std::env::temp_dir()`, which §6.1 puts on D:;
  - T-SCAN only reads.

## Check 6: item 85 at A, clause by clause

Every visible clause holds of the code at A.
- **Engine clauses**, each checked against code and the test that pins it:
  - no column is added and no value replaced: `read_parquet_file_only` and its eight callers;
  - `zone=folder` and `ZONE=folder` as the file's own folder, and `zone=folder` one folder up: T1, T2 and T-DEEP, which use `kv-zone/zone=folder`, `kv-zone-upper/ZONE=folder` and `kv-deep/zone=folder/sub`;
  - `id=7` and `geometry=a` open with the file's own values: T3 and T4;
  - the covering is kept under `bbox=a`: T5;
  - `year=2024` opens with the file's own columns alone: CC-6 asserts `["id", "geometry", "bbox"]`;
  - a declared identity on a key-only name is refused with "the file has no such column": `admit_identity`'s declared arm, T-D, and the `"identity_unusable"` code in `error_of` (kernel/src/skp.rs);
  - a filter is applied to the file's values: `build_sql` puts the filter only in WHERE, over the FROM `read_parquet_file_only("?")`.
- **Reopen clauses.** They rest on kernel/ and frontends/ files the diff does not touch. §2.4 and Amendment 2 item 8 checked them at 7402b645. I confirmed the symbols at A:
  - `FilterError::UnknownColumn`'s Display text "refused: `{column}` is not a column this dataset carries";
  - FilterPanel's "Applied:";
  - `ENGINE_REFUSAL_NOTICE`, which begins "The project was not opened in this window.";
  - `colourByNotRestoredNotice`;
  - `DEFAULT_RESIDENCY_ARM` is "candidate";
  - `host_minted_identity_declaration`, `filter_error_of` and `DatasetRef::check` exist.
- **The comment line (Amendment 1 item 10's fence line).** Its words hold where reading can test them:
  - every code and test file the two comments name exists at A;
  - a search found none of the named form, drafts, consults or directive in the branch's tree (state/consults, state/drafts and state/directives files of 2026-12-03, and the fix's form);
  - "not in this branch's history" for the two commits cannot be tested by reading. ADV-2026-12-06-21 item 2 settles it by the advisor's script.
  - The line ends as the fence does: one fixed-string search for its tail returns exactly one match. The proof that it is byte-equal is the worker's script and the advisor's merge check (ADV-2026-12-06-26 item 3).

## Check 7: ADR-004

There is no "zero-copy" (in any spelling) in the diff's code, comments or tests, in item 85, in the worker's report or in the PR body. The only match under engine/ is engine/LOD-RESULTS.md, which is not in the diff and says nothing is so called.

## Check 8: §8 by reading

- **1, met:** see check 3.
- **2, met:** the `parquet_*` statement texts are the same at base and head. pool.rs (`CONFIGURE_SQL`) is not in the diff.
- **3, met as far as reading shows:** the one new item is `pub(crate) fn read_parquet_file_only`. That no other `pub` item was added is the reviewer's hunk-equality proof.
- **4, met.**
- **5, met:** every key-folder open in T1 to T5, T-DEEP, T-DECL, CC-6 and T5s goes through `Dataset::open_cancellable` (`opened_under_a_key_folder`, `zone_under_a_key_folder`, T5s), and each successful open is read by both `stream_projected_with_cancel` and `stream_for_publish`.
- **6, met** by the diff's twelve files and the line counts.
- **7, met.**
- **8:** placement and tail met, as in check 6. The byte proof is left to the scripts.
- **9, met:** the oracle change is `composed_sql`'s FROM and `check_composed`'s FROM rule (exactly two children, a PARAMETER and an equality of `hive_partitioning` with the INTEGER 0), +18 lines, the same length as main's file.
- **10, met:** a search under engine/ for `identity_file_index`, `identity_source`, `write_source_with_ids` and T-REWRITE returns no match.
- **15, met:** 649 lines against a ceiling of 800.
- T-D matches §2.3 as Amendment 1 items 1 and 2 leave it. The only other layout change, the three-line `scratch_dir(…).join(…).join(…)`, is rustfmt's own, which Amendment 1 item 1 allows.
- **Left to the reviewer:** 11 (no merge of main), 12 (the gate range), 13 and 14 (the runs), and 16 (hunk equality).

## Check 9: posture

Posture (a): changes nothing. I read docs/09 whole on the branch. No sentence of it speaks of the FROM. Its predicate-admission paragraph is about the statically linked admission parser and the absence of any runtime extension fetch, and the piece touches neither. The statement a filter is composed into, `Dataset::build_sql`, takes its FROM from `read_parquet_file_only("?")`; the path is still a bound parameter, and the caller's predicate still goes only into WHERE. The campaign oracle's FROM rule in `check_composed` is replaced exactly for exactly, from `read_parquet(?)` to `read_parquet(?, hive_partitioning = 0)`: two children and an integer 0. Its parameter count of 5 and its forbidden-node walks are unchanged, and the added equality adds no node the walks forbid, so it is no looser. The narrower read (no folder-derived values) changes which bytes become attribute values, not any rule docs/09 states. Its "prompt injection from data" line already counts both filenames and attribute values as untrusted.
Posture (b): changes nothing. Nothing under protocol/, kernel/ or frontends/ changes. The data plane's ticket admission (ADR-019) and origin admission (ADR-020) are untouched.
Posture (c): changes nothing. No command and nothing under capabilities/ changes (§8 item 6). The refusal reaches the user through `error_of`'s existing arms.

## Findings

**D-1. Documentation; must be fixed before the merge request; words only, in a record on main; not the human's wording.**
- §0.3's "Do not run" list names tauri-build.yml, and the reason it gives is "tags and dispatch".
- At A, product-ci-shell.yml's job `tauri-build` calls tauri-build.yml (the `uses:` line in check 1) with no condition. So the build runs for this PR as a job of product-ci-shell's run.
- §5's prediction, verbatim "- §0.3's workflows run, and the others do not.", is therefore wrong for that one file. By the form's own rule (§5, "a wrong one is a result"), that is a result to record, not a line to edit.
- It is not Evidence: no claim of the piece rests on that workflow not running, and Amendment 2 item 10 already says how a red there is read.
- The fix is an appended row on main. There is no Old, because the row is appended after Amendment 2 item 11, the form's last line at 20d92990. New:

```
## Amendment 3 — <date> — a §5 prediction found wrong by the architect's build gate at 774bdb32a106841f6704a1da12cb4b8ad3e64a5f; made after outcomes of the piece's runs have been seen

1. §5's prediction that §0.3's workflows run and the others do not is wrong for one file, a result and not an edit: §0.3 lists tauri-build.yml under Do not run, but on the branch product-ci-shell.yml's job `tauri-build` calls it (`uses: ./.github/workflows/tauri-build.yml`, no condition), so it runs for this pull request as a job of product-ci-shell's run. §0.3 stands as written. That job is read with the others before the merge check, and a red in it is read as Amendment 2 item 10 has it.
```

- The CI read before the merge check (ADV-2026-12-06-26 item 4, "the checks green at the head") includes this job. I did not read the reviewer's report, so whether its CI read covered this job is for the custodian to check.

**Noted, not findings:**
- On the branch, item 85's second paragraph still reads "On `main`". ADV-2026-12-05-42 item 6 rules the visible words as main's, and the docs-only piece that follows the sitting carries the lead.
- §1's "through one function" is about `read_parquet` statements. The parquet-crate read in `write_tier` (lod.rs) is outside that spelling, but nothing in the product calls it and that reader has no folder-key behaviour.

No ADR skeleton: no decision is missing.

## Files read

- **D:/wt/read-1206f (main @ 20d92990):**
  - the form, whole, with Amendments 1 and 2;
  - the rulings, whole: ADV-2026-12-05-32, ADV-2026-12-05-42, ADV-2026-12-06-21, -22 and -26;
  - ADV-2026-11-29-06, whole;
  - my form gate and my Amendment 1 narrow read, each whole;
  - the worker's code report, whole;
  - docs/05, whole;
  - docs/01 (the eight principles' headings);
  - ADR-010 rule 2;
  - ADR-019's Decision and ADR-020's Decision (proposed).
- **D:/wt/v02fix (head A):**
  - docs/09, whole;
  - engine/src/dataset.rs: `probe_schema`, `check_names_align`, `covering_sample`, `read_parquet_file_only`, `admit_identity`, T-ALIGN, and the order of the calls in `open_inner` (by search);
  - engine/src/index.rs: `build_observed` and `content_hash_observed`;
  - engine/src/layout.rs: the clustered COPY and `curve_keys`;
  - engine/src/stream.rs: `build_sql`'s FROM and the prepare comment;
  - engine/src/trace.rs: `SQL_PREPARED`;
  - engine/src/descriptor.rs: the open of the file;
  - engine/src/lod.rs: `write_tier`'s head;
  - read by search: every `read_parquet`, `parquet_*`, `File::open` and parquet-crate use under engine/src;
  - engine/tests/read_parquet_file_only_scan.rs, whole;
  - engine/tests/lod_tier_builder.rs: header and imports, T-D, `write_source`, `scratch_dir`, `geo_key`, `lv95_definition` and `dense_circle`;
  - engine/tests/b1_projection_hostile_names.rs: the key-folder section;
  - engine/tests/covering_case_collision.rs: the helpers and CC-6, T3, T4 and T5;
  - engine/tests/admission_format_semantics.rs: `fixture_dir` and T5s;
  - engine/tests/admission_property_campaign.rs: `composed_sql` and `check_composed`;
  - line counts of all twelve files and of common/mod.rs, in all three trees;
  - KNOWN-LIMITATIONS.md, from the 44/2026-11-16 block to the heading after item 85;
  - engine/README.md's Owner's index;
  - .github/workflows: product-ci-rust.yml whole; rust-fmt.yml whole; product-ci-shell.yml's header, triggers and jobs; governance-ci.yml's triggers; the `on:` blocks of dco, exposure-scan, ported-notices, product-ci-viewer, pages, release-artifacts and tauri-build; and every `uses: ./` line;
  - kernel/src/skp.rs: the `LodRefused` arm and the test-module bounds (by search), plus symbols by search;
  - frontends/shell/src: the symbols named in check 6, by search;
  - existence by Glob of the code files item 85 names, and of the 2026-12-03 records.
- **D:/wt/read-1205r (base):** dataset.rs (`probe_schema`, `check_names_align`), trace.rs (`SQL_PREPARED`), and every `read_parquet(` and `parquet_*` line, by search.
- **D:/wt/read-1205s (fix):** every `read_parquet_file_only` and `hive_partitioning = 0` line by search, and the line counts.
- **D:/wt-data/v02fix/arch/pr-396.md**, whole.
- **Not read:** the reviewer's form gate and build gate reports; docs/02 and ADR-004 in full (they were judged from the diff's file list and my form gate's reading); anything under C:/dev/spatial-ide.

REPORT PATH: state/consults/gates/2026-12-06-v0-2-open-path-hive-key-and-footer-column-fix-build-gate-architect.md

No call was refused.
