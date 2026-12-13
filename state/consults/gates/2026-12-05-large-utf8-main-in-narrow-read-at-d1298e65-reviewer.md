*The reviewer's narrow read of the main-in of PR 364, the large UTF-8 attribute columns, at d1298e65. Its dispatch is noted at 2026-12-05T21:55:19Z (date -u, the hold note). Filed by the custodian from the agent final message, received before 2026-12-05T22:06:06Z (date -u, the hold note), with the harness's two-space indent removed (20963 bytes, sha256 ba1d9d2ddfbbff510ab59aa0ed5c6f44e8d807a227d7d8c20243f4db9b4bd7d8); the agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-05T21:55:14.216Z to 2026-12-05T22:04:55.684Z, the model claude-opus-5-5 only (129 records); tool_use items Bash 136, Read 10 as the script counts them over the records (the completion notice figure was not recorded in the hold note, so the counts stand as the script gives them); 68 Bash calls had the main checkout as their starting folder, the shell default; the facts script does not show their commands. No call refused. It is a read for the advisor, not a gate verdict.*

---

NARROW READ: HOLDS — cut/large-utf8-and-utf8-view-attribute-columns @ d1298e65eb25347bb003fbb1bc8a615e90567cec. The resolution keeps both sides as written. The piece's seven files carry the piece's own change. Each sentence of item 2 of ADV-2026-11-29-09 is true at the merged head. engine/README.md's owner's index keeps every piece's lines in 35 lines. Nothing needs fixing before the merge.

Start state: HEAD is d1298e65eb25347bb003fbb1bc8a615e90567cec and the porcelain is empty. The ref/ files match SIZES.txt: ADV-2026-12-05-30.md is 5438 B, sha256 72537c44…ca1970, and ADV-2026-12-05-57.md is 2337 B, sha256 75dc19e1…f8093b. The parents are a30f5fe8 and 4c949646. `merge-base --all` gives 4b9fd558 and 74c06805.

## Check 1: the resolution

- **Git's own merge.** `merge-tree --write-tree --name-only a30f5fe8… 4c949646…` exits 1, which is expected on a conflict. Its first line is 7b6d3d2591d373c06c84d5f498df785c2458af3e. It names a conflict in engine/README.md and an auto-merge of engine/src/stream.rs.
- **Against the head.** `diff --name-only 7b6d3d25 HEAD` lists engine/README.md only. The one changed region (rn-01) is the owner's-index line "Last verified at". The conflict block became one line.
- **The resolved line (rn-04/rn-05, by script).** It is the base line, then the piece's span, then main's span: HEAD == base(74c06805) + piece span + main span is true. Both spans are byte-copied below.
  - The piece's span, as at 50c7c331: `; the Attributes paragraph's admitted text type and the preregistration list's path for the LargeUtf8 and Utf8View form, at cea0ef8c`
  - Main's span, as at 4c949646: `; the Cancellation row's first-interrupt test, at bff2da4b`
  - Each span equals its side's addition as written. The piece's span equals its addition from 69066c72 to 50c7c331. HEAD's line is a30f5fe8's line with main's span appended.
  - No `at <hash>` is duplicated. The line ends at bff2da4b.
  - Every other line of the file is git's own merge. HEAD's README is byte-identical to the worker's mi-04-new.md.
- **What the criss-cross base means for this hunk.**
  - 4b9fd558's line lacks PR 350's span ("…stamp-order form, at b33e496d"). 74c06805's line has it, and both sides carry it.
  - The diff3 base in the worker's hunk is 74c06805's line (rn-30/rn-31: base==74c06805 true, base==4b9fd558 false). The worker's base blob f8734041 is 74c06805's README blob, and also 69066c72's.
  - So, against the virtual base, each side's own addition is exactly one span: cea0ef8c for the piece and bff2da4b for main. PR 350's b33e496d span is base text and stands once.
  - Read against 4b9fd558 alone, both sides would appear to add the same b33e496d span. The resolution does not duplicate it.

## Check 2: the piece's change, file by file

Each file's `diff 4c949646 HEAD` was compared with `diff 69066c72 50c7c331` (rn-09/rn-10):

| File | Result |
|---|---|
| docs/adr/ADR-021-row-filter-on-viewport-query.md | byte-identical diff, blobs included |
| docs/adr/ADR-023-attribute-projection-on-viewport-query.md | byte-identical |
| engine/src/attributes.rs | byte-identical |
| engine/src/predicate.rs | byte-identical |
| engine/tests/large_utf8_and_utf8_view_admission.rs | byte-identical |
| engine/src/stream.rs | identical except the hunk header's line numbers (2368 becomes 2371, because main's `build_sql` edit adds 3 lines above it) |
| engine/README.md | three hunks: see below |

engine/README.md, hunk by hunk:
- The "Attributes." type sentence and the preregistration-list line are the piece's own, byte for byte.
- The "Last verified at" hunk's old and new lines each also carry main's span, as expected.

No file other than the seven differs between 4c949646 and HEAD (rn-07).

One precision on the brief: the merge also brought main's change to the owner's index Cancellation row, which gains `…a_cancel_outside_the_execute_window_is_reached_by_the_first_interrupt_alone`. Git merged that row on its own, and at HEAD it equals 4c949646's row. It is not part of the conflict.

## Check 3: standing list A, the `read_parquet` statements (rn-17, rn-19)

Code statements outside test modules:
- engine/src/dataset.rs:
  - `probe_schema`: two statements, `SELECT * FROM … LIMIT 0` and `DESCRIBE SELECT * FROM … LIMIT 0`, each through `read_parquet_file_only("?")`.
  - `covering_sample`, through `read_parquet_file_only`.
  - `admit_identity`, through `read_parquet_file_only`.
  - `read_parquet_file_only`: the one spelling, `format!("read_parquet({arg}, hive_partitioning = 0)")`.
- engine/src/index.rs: `build_observed`, through `crate::dataset::read_parquet_file_only`.
- engine/src/layout.rs: `rewrite` and `curve_keys`, each through `read_parquet_file_only`.
- engine/src/stream.rs: `Dataset::build_sql`, `SELECT {projection} FROM {read_parquet_file_only("?")}`.

In test modules:
- dataset.rs: `files_read` (`read_parquet(?, filename=true)`), and the assertion messages of `the_reader_path_matches_only_the_literal_file_and_nothing_once_it_is_gone`.
- pool.rs: `a_configuration_failure_is_a_typed_error_and_leaks_no_capacity`, an https URL.
- stream.rs: the expected-SQL strings in `the_where_composition_matrix_matches_the_declared_rule_exactly`, `the_predicate_text_rides_verbatim_never_rewritten_or_case_folded` and `the_projected_select_prefix_places_declared_columns_after_geometry_and_leaves_where_verbatim`.

The remaining hits are comment lines: attributes.rs, dataset.rs, identity.rs, layout.rs, pool.rs, predicate.rs ×3, stream.rs and trace.rs.

Against 4c949646 the only difference is one comment line, the piece's T4 doc in predicate.rs. The piece adds no statement. Every statement is main's.

**The scan test.** It comes from the push run "Product CI — Rust workspace", id 47571873251, headSha d1298e65 (log in rn-22). `the_engine_source_reads_a_users_file_through_one_spelling ... ok` and `1 passed; 0 failed` on all three platforms: windows-latest, macos-latest and ubuntu-24.04.

## Check 4: standing list B, the regions

Main is 4b9fd558→4c949646; the piece is 69066c72→50c7c331 (rn-23, rn-27).

- **ADR-021.** Main: none. Piece: the appended Note 2026-11-23 at the end of the file. No overlap.
- **ADR-023.** Main: none. Piece: the appended Note 2026-11-23. No overlap.
- **engine/README.md.**
  - Main changed three lines in the owner's index:
    - the Last verified at line (PR 350's b33e496d span and PR 380's bff2da4b span);
    - the Cancellation row;
    - the preregistration list (PR 350's form path).
  - The piece changed:
    - the publish path section's "Attributes." type sentence;
    - the owner's index Last verified at line;
    - the preregistration list.
  - **Changed by both:**
    - The Last verified at line: the conflict, resolved as in check 1.
    - The preregistration list. Main's change there is PR 350's path, which the piece already held from its base 69066c72; at 4c949646 the line equals 74c06805's. Against the virtual base only the piece changed it, so git merged it with no conflict. It equals 50c7c331's line.
- **engine/src/attributes.rs.** Main: none. Piece: the doc and admitted arm of `admit_attribute_type`, `is_admitted_scalar`, the test E1 and the new test T2.
- **engine/src/predicate.rs.** Main: none. Piece: `duckdb_type_name`, the test E2 and its recorded-mutation comment, and the new test T4.
- **engine/src/stream.rs.** No region is changed by both.
  - Main's regions, from PR 381:
    - `Dataset::build_sql`'s statement;
    - the `produce` comment on `FROM read_parquet(?, hive_partitioning = 0)`;
    - three tests' expected SQL.
  - The piece's region: the comment in `attr_row_bytes`.
  - Both sides stand as written. The diff a30f5fe8→HEAD equals main's diff (4b9fd558→4c949646, and also 74c06805→4c949646), apart from line numbers. The diff 4c949646→HEAD equals the piece's.
- **engine/tests/large_utf8_and_utf8_view_admission.rs.** Main: none. Piece: the whole file.

## Check 5: the sentences of item 2 of ADV-2026-11-29-09

The item is in the filed draft, state/consults/2026-11-29-advisor-draft-adv-2026-11-29-09-…md, item 2. Each sentence below is byte-copied, marked verbatim and given in the order filed. The human approved the draft without an added word.

Sentence 1, verbatim:
```
**PR 364 merges.**
```
TRUE AS WRITTEN as far as anything can be: it is the approved decision and states no fact about the code. Item 3 of the same draft places it after the advisor's merge check, and nothing at the head stands against it.

Sentence 2, verbatim:
```
A text column of the type `LargeUtf8` or `Utf8View` is no longer admitted as an attribute: it cannot be filtered on, a data request that names it is refused, and publish refuses it.
```
TRUE AS WRITTEN. Clause by clause:
- **Not admitted.** `admit_attribute_type`'s admitted arm and `is_admitted_scalar` list `Utf8` alone of the three text types, so either type falls to the final arm.
- **Cannot be filtered on.** `filterable_column_type` calls `admit_attribute_type`. `namespace_admit` leaves an unadmitted column out of the namespace, and a predicate that references one gets `FilterError::ColumnNotFilterable` from `filter_surrogate`. T4 proves this.
- **A data request naming it is refused.** `kernel::skp::build_viewport_query` calls `Dataset::admit_projection`, which goes through `attributes::admit_projection`, then `type_check`, and returns `TypeNotAdmitted`. T1 proves this on fields DuckDB itself exported.
- **Publish refuses it.** `preflight_pinless_parts` calls `ds.resolve_projection`, which goes through the same `admit_projection`, before `admit_bundle_format`.

CI at d1298e65 passed T1, T2, T4, E1, E2 and K-5 on all three platforms (rn-28). The one bound:
- A recorded `style_set` match step compiles against the file schema with no admission (`kernel/src/session_history.rs`, around `spatial_renderer::compile`). That is a style command, not a data request.
- The form names it in Amendment 2 C2.
- Ordinary use does not reach it, because no file brings such a column.

Sentence 3, verbatim:
```
Nothing is admitted that was not admitted before.
```
TRUE AS WRITTEN. The piece's code diff only removes match arms:
- in attributes.rs, from the admitted arm of `admit_attribute_type` and from `is_admitted_scalar`;
- in predicate.rs, from `duckdb_type_name`'s `VARCHAR` arm.

Its stream.rs change is a comment. HEAD differs from 4c949646 only by the seven files. No other text-type gate exists in engine/src, kernel/src or protocol (by git grep).

Sentence 4, verbatim:
```
By the piece's own record, no file the app opens is known to give such a column.
```
TRUE AS WRITTEN. The record says so in three places:
- the form's §0 item 3;
- §4's End-to-end paragraph, as Amendment 2 E2 amends it;
- ADR-023's note at HEAD, its item 2.

T3, which pins that the configured connection exports text as `Utf8`, passed in CI at d1298e65 on all three platforms. Neither DuckDB nor `CONFIGURE_SQL` changed: Cargo.lock only gains proptest's crates, and pool.rs and fixture.rs are untouched.

The probe U2 behind the record read files through `read_parquet(?)`. At HEAD, main's PR 381 reads them through `read_parquet(?, hive_partitioning = 0)`. By my reading that option governs path-derived partition columns, not a file's own column types. That is a reading, not an observation, and it does not make any such file known.

## Check 6: the owner's indexes

Module READMEs that differ:
- Between a30f5fe8 and HEAD: engine/README.md and frontends/shell/e2e/README.md.
- Between 4c949646 and HEAD: engine/README.md only.

frontends/shell/e2e/README.md is main's change alone, already on main, and it has no owner's-index section. Only engine/README.md and kernel/README.md carry one, and kernel/README.md is unchanged.

engine/README.md's "## Owner's index (data-path lead; …)" section runs from its heading to the end of the file:
- 35 lines with the heading, 34 after it; the section's own note is "At most 60 lines". It is within its 60 lines.
- Each piece's lines are kept as written:
  - the piece's Last verified at span and its preregistration path, as at 50c7c331;
  - PR 350's span and path;
  - PR 380's span and its Cancellation-row test, as at 4c949646.

## Check 7: the piece's filed runs that main's changes reach

Main's changes new to the branch are what a30f5fe8→HEAD brings:
- engine/src: cancel.rs, dataset.rs, index.rs, layout.rs, lod.rs, stream.rs, trace.rs;
- engine/tests;
- kernel/src: publish-bundle, permission/audit, project;
- kernel/tests;
- protocol/data-plane: tests and a dev-dependency;
- Cargo.lock.

None of these is attributes.rs, predicate.rs, pool.rs, fixture.rs, kernel/src/skp.rs, kernel/tests/skp_projection.rs or kernel/src/publish. No test outside the piece's own names LargeUtf8 or Utf8View, and scripts/ and .github are unchanged.

Run by run:
1. **The probes U1 and U2 at ddaabe8e** (the node's evidence, the form's §0 item 3).
   - U1 is not reached. It reads `configure_connection` and DuckDB's settings, and both are unchanged.
   - U2 is reached by file. It went through open, describe and viewport_query, and main changed `probe_schema`'s and `build_sql`'s statements (hive_partitioning = 0) and added the footer/probe column-count check in dataset.rs.
2. **The worker's P0 at e106af50** (the engine lib binary and the admission binary).
   - The assertions exercise only unchanged files.
   - It is reached only in that main's engine/src changes compile into the same lib binary.
3. **The worker's M1 to M4 at cea0ef8c.**
   - The mutated files (attributes.rs, predicate.rs, pool.rs) are unchanged.
   - Their "no test outside the set" observation covered the lib binary as it was. Main added two lib tests since: one in cancel.rs and `the_footer_and_the_schema_probe_must_agree_on_the_column_count` in dataset.rs. By grep neither touches the two types. So it is reached by binary, not by exercised file.
4. **The worker's suites at a15a240d** (engine, kernel, fmt, node --test, the plan checks and the verify-mutation check). Reached: main changed engine and kernel source and tests, and records.
5. **The words worker at b035ccb3** (the plan-script checks only). Reached by records.
6. **The reviewer's build gate at b035ccb3** (row 887).
   - P0 again, M1 to M4, and M1b, P1 and P2: reached as in items 2 and 3, by binary only.
   - Its engine suite, kernel suite, fmt, clippy and node --test: reached, as in item 4.
7. **The words-2 worker at 50c7c331** (fmt, the plan checks, the engine lib and admission binary). Reached as in items 2 and 4.
8. **CI at 50c7c331** (20/20, Amendment 5 item 10) and **at a30f5fe8** (14, row 929). Superseded by the push's runs at d1298e65, all passed. The Rust workspace run passed the piece's tests and K-5 on three platforms.

No series report is named by the form's amendments or by the gate reports I read; §9's Suites line names one. I make no finding on it: it predates this merge and is outside this read. Nothing was run. The custodian tells the advisor before any run is made again.

## Check 8: the posture, for the merge

- **(a) What docs/09_Security_and_Privacy.md covers (read whole): CHANGES, as a tightening.**
  - Against main, the merge carries only the piece's seven files. Fewer attribute types reach projection, the filter's admission and publish. That narrows what docs/09 treats as untrusted attribute data under "Threats we design for" and "Predicate admission".
  - The merge-in itself brings into the branch only changes already on main, and docs/09 is unchanged.
- **(b) How the data plane admits a consumer (ADR-019, ADR-020): CHANGES NOTHING.**
  - No file of protocol/data-plane/src, ADR-019 or ADR-020 differs from 4c949646 or from a30f5fe8.
  - What main brought to that crate is a test file, its proptest-regressions file and a `[dev-dependencies]` proptest line.
- **(c) What the page is allowed to call: CHANGES NOTHING.**
  - Nothing under frontends/shell/src-tauri/capabilities and no command registration differs from 4c949646 or from a30f5fe8.
  - Main brought two test-only additions, inside `mod tests` of commands.rs and publish.rs.

## Findings

None must be fixed before the merge. There is no Correctness, Evidence, Architecture or Documentation finding.

Two notes for the custodian, neither on the PR:
- **N1.** The brief says the README's owner's index differs only by main's span. Main's Cancellation-row addition also came in, by git's own merge, and is kept as written.
- **N2.** The form's §9 names one series report, and none is recorded. It predates this merge and both build gates passed; this is named, not ruled.

The cites main added into the piece's files are each pinned @ a commit or sit in gate reports, by a sampled grep (rn-29). I did not run verify-cites; Governance CI passed at d1298e65.

## Files read

D:/wt-data/utf8-nr-1205:
- ref/SIZES.txt
- ref/ADV-2026-12-05-30.md
- ref/ADV-2026-12-05-57.md

D:/wt-data/utf8-mainin-1205:
- mi-01, mi-02, mi-03, mi-05 (.mjs and .txt), mi-06, mi-07-a: read whole
- mi-07-b, mi-07-c, mi-07-d: their heads
- mi-04: compared by cmp

At HEAD, by git show or grep:
- engine/README.md, also at 4b9fd558, 74c06805, a30f5fe8, 4c949646, 69066c72 and 50c7c331
- the ADV-2026-11-29-09 draft
- the human's approval message of 2026-12-05
- the form, whole except lines 560 to 764 (Amendments 3 and 4, the D2 tail and the ADR-021 note fence)
- the gate reports:
  - state/consults/gates/2026-11-23-…-build-gate-reviewer.md, whole
  - …2026-11-24-…-build-gate-architect.md and …2026-11-27-held-prs-…-363-364-366.md, by grep
- the three worker reports, by grep
- the U1/U2 probe report, its first 70 lines
- the ADV-2026-11-16-06 ruling, by grep
- docs/09_Security_and_Privacy.md, whole
- engine/tests/read_parquet_file_only_scan.rs
- engine/tests/large_utf8_and_utf8_view_admission.rs
- regions of engine/src/attributes.rs, predicate.rs, stream.rs and dataset.rs (by diff)
- kernel/src/publish/mod.rs (`admit_bundle_format`, `preflight_pinless_parts`)
- kernel/src/session_history.rs (the style_set match and `dependencies_json`)
- protocol/data-plane/Cargo.toml

## Commands (all from `cd D:/wt/utf8` or `cd D:/wt-data/utf8-nr-1205`; git read-only with `--no-optional-locks`)

Each exited 0 unless noted.

- **Start and history:**
  - rev-parse HEAD; status --porcelain (empty); ls; cat SIZES; stat and sha256sum of the ref files
  - log -1 HEAD
  - merge-tree --write-tree --name-only: exit 1, the expected conflict exit
  - diff --name-only 7b6d3d25 HEAD; merge-base --all
  - diff 7b6d3d25 HEAD > rn-01
- **README revisions and comparison scripts:**
  - git show of README at 7 revisions into tmp/
  - node rn-02-cmp.js > rn-03, node rn-04-cmp.js > rn-05
  - node rn-11 > rn-12, node rn-13 > rn-14, node rn-13 > rn-16
  - node rn-26 > rn-27, node rn-30 > rn-31
- **The piece's range and main's range:**
  - diff --stat 69066c72 50c7c331; log 69066c72..50c7c331; log --first-parent -8 HEAD; log -1 of a30f5fe8, 69066c72, 74c06805 and 4b9fd558
  - merge-base --is-ancestor checks:
    - 4b9fd558 74c06805: exit 1 (not an ancestor)
    - 74c06805 4c949646: exit 0
    - 4b9fd558 4c949646: exit 0
    - 74c06805 4b9fd558: exit 1
  - log --first-parent 4b9fd558..4c949646 > rn-06
- **Per-file diffs and regions:**
  - diff --name-only 4c949646 HEAD > rn-07 and 69066c72 50c7c331 > rn-08; per-file diffs into tmp/
  - node rn-09 > rn-10; the normalised README diff comparison
  - diff a30f5fe8 HEAD and 74c06805 4c949646 on the README
  - the region loop > rn-23; the stream.rs diff comparisons
  - diff --name-only a30f5fe8 HEAD > rn-15; ls-tree of the READMEs
- **Standing list A and CI:**
  - git grep read_parquet > rn-17; two comparison diffs, each exit 1 (differences found, as reported)
  - node rn-18 > rn-19
  - ls-tree of the scan test
  - gh run list --json > rn-20.json
  - gh run view 47571873251 --log > rn-21 from the data folder: **exit 1**, "failed to determine base repo … not a git repository", an error from my cwd and not a refusal; rerun from the checkout > rn-22, exit 0
  - log greps; grep of the piece's tests > rn-28
- **Code paths, records and posture:**
  - git show of the draft, the form, the gate reports, the worker reports, the probe report, docs/09, the human's message and the code regions
  - git grep for callers, text types and the publish path
  - the stat of what main brought > rn-24; the Cargo.lock diffs (the cpufeatures lines are disambiguation only)
  - the dataset.rs diff > rn-25; the posture diffs; the commands.rs, publish.rs and data-plane Cargo.toml diffs
  - the cite grep > rn-29; the README blob rev-parse and cat-file; the duplicate-span check; cmp against mi-04
  - grep of ADV-2026-11-16-06
- Every node command was run with TMP and TEMP set to D:/wt-data/utf8-nr-1205/tmp and NO_COLOR=1.
- Nothing was written outside D:/wt-data/utf8-nr-1205. No git write was made.

REPORT PATH: state/consults/gates/2026-12-05-large-utf8-main-in-narrow-read-at-d1298e65-reviewer.md

No call was refused.
