*Filed by the custodian: lead-data's draft of the five-line short form of the PLAN node lod-tier-identity-binds-file-name, its REPORT PATH. Lead-data (claude-opus-5-5) was dispatched before 2026-12-03T07:05:36Z (date -u, taken after the dispatch), reading a checkout detached at 48f4889a. By the facts script its records run from 2026-12-03T07:05:32.023Z to 2026-12-03T07:17:12.051Z, every one on claude-opus-5-5; it made 100 Grep calls, 72 Read calls, 6 Glob calls and its hand-back, and none of its calls names the main checkout. Its hand-back is below as received, with the harness indent removed: 23072 bytes, sha256 89339db0784aabcafddd4aff8dac98332a8cc2487b334544adaf91df9a0b9147. Its words are lead-data's; its line numbers are at 48f4889a. Its blocking question Q1 and its question Q2 go to the advisor before any form is committed; nothing of it is committed as a form here.*

---

## Summary
1. **Result:** the piece meets none of ADV-2026-11-16-06's grounds for the full form, so I drafted a five-line short form. It touches 2 files and at most 150 changed lines, and the worker is `worker`.
2. **Defect:** `build_tiers` takes the identity name DuckDB bound and looks it up among arrow-rs's footer names. Take a file holding `id`, `ID` and `ID_1`, with a declared identity `ID_1`. The dataset's identity is the file's `ID`, but the tier reads the file's `ID_1`. Take a file holding only `id` and `ID` with the same declaration: the build is refused.
3. **Change:** `write_tier` finds the position of the field DuckDB bound in the dataset's resident schema, then reads the footer column at that position. This is the open path's existing positional alignment. It refuses with `EngineError::Source` when the identity is the session ordinal or lies after the file's own columns. The tier's format and key do not change.
4. **Tests:** two new tests in `engine/tests/lod_tier_builder.rs` over four files. Each fails first against the unchanged code, and there are three mutations.
5. **Blocking question (Q1, before the form is committed):** should `LOD_BUILDER_VERSION` be bumped? My draft says no. Non-blocking (Q2): the session-ordinal refusal arm goes one step past the node's title; cut it if you read it as out of scope.

## 1. The defect at 48f4889a
- **Where the bound name comes from:** `build_tiers` at `engine/src/lod.rs:1019` @ 48f4889a takes `source.identity().source().source_column()`.
  - `IdSource::source_column` (`engine/src/identity.rs:92-98`) gives `id` for a native identity, the declared name for a mapped one, and `file_row_number` for the session ordinal.
  - `admit_identity` (`engine/src/dataset.rs:1984`) matched that name byte for byte, first match, against the resident schema. That schema holds DuckDB's DESCRIBE names (`probe_schema`).
- **Where it is looked up among the footer's names:** `write_tier`.
  - `ParquetRecordBatchReaderBuilder::try_new` then `builder.schema()`, then `column_index(&file_schema, id_column)`: `lod.rs:1363-1366`. The route read's 1018 and 1365 at c8351520 are now 1019 and 1366.
  - Again in every batch: `read_ids` calls `batch.schema().index_of(id_column)` (`lod.rs:1821-1825`).
- **A concrete file where it reaches another column:** file A holds `id`, `ID`, `ID_1` (all UInt64), `bbox`, `geometry`, and is opened with a declared identity `ID_1`.
  - DuckDB reads it as `id`, `ID_1`, `ID_1_1`, per the pinned rename in `engine/tests/b1_projection_hostile_names.rs::hostile_names_colliding_after_case_folding_bind_one_column_each`.
  - So the admitted identity is the file's `ID` (position 1), but `column_index` finds the file's own `ID_1` (position 2).
  - The tier is written with silently wrong ids.
- **A file where it finds none:** file B holds `id`, `ID`, `bbox`, `geometry` with the same declaration. The dataset opens and streams, but the build is refused by `column_index` (`EngineError::Source`).
- **Why the native case cannot diverge:** a generated name always carries a `_N` suffix, so a resident `id` is always the file's own `id`, and the first byte-equal footer match is the same column.
- **A second silent pick:** a keyless file with a real `file_row_number` column is on the session tier. Today the tier reads that real column as the identity.
- **Fixtures:** none existing makes these files.
  - `spatial_engine::fixture::write_hostile_names` can name the columns, but its 10 small triangles with no covering would probably be refused by the per-tier size ceiling. The file's own comment on `dense_circle` warns of exactly this.
  - What a test needs: `lod_tier_builder.rs`'s `write_source` (dense circles with a covering), generalised to take named UInt64 id-shaped columns with value offsets.

## 2. The change
- **The rule: by position.** A new private function in `lod.rs`, `identity_file_index(source, &footer_schema)`:
  - takes the field `admit_identity` bound: the first byte-equal match of `source_column()` in `Dataset::file_schema()`. Note that this accessor returns DuckDB's resident names despite its name.
  - returns that field's position j. That position is the file's own column in the footer arrow-rs reads.
  - `write_tier` projects root j through `ProjectionMask::roots`, which already indexes the footer's root columns.
  - It reads each batch's ids under the footer's own name at j.
- **Reasons for position:**
  - The open path already establishes that the file's n columns lead the resident schema in footer order: `check_names_align`, and the covering-case form's §2.2 K2, measured with a `k=v` folder.
  - By OPEN-4 of the human's ruling of 2026-10-23, a declared identity is an operator-supplied name, so it means the column DuckDB bound.
  - Matching by name with ASCII case folded is ambiguous for `id`/`ID` and wrong for generated names.
  - Inferring the renames would encode DuckDB's suffix scheme, which is the route read's rejected Route 3.
  - Re-reading `parquet_schema` would add a statement and a lease to the build. Carrying the open's `NameNode` on `Dataset` would edit `dataset.rs`.
- **The engine's precedent for mapping a bound name to the file's own name:** `engine/src/dataset.rs`.
  - `check_names_align` (the leading-n rule).
  - `field_path_exists` and `check_geometry_column` (file node j ↔ resident field j).
  - `probe_schema`'s per-position comparison of Arrow-export and DESCRIBE names (12.1(a)).
- **When the two cannot be matched, it refuses before any tier file is created:**
  - **Session ordinal:** `EngineError::Source` when `is_session_ordinal()`. No column of the file holds it.
  - **Not among the file's columns:** `EngineError::Source` when the bound name is not among the resident schema's first n fields, n being the footer's top-level count. This is a `k=v` key, or a name that is not resident at all.
  - **Footer longer than the resident schema:** `EngineError::InternalInconsistency`, in `check_names_align`'s shape, when the footer lists more top-level columns than the resident schema. `Dataset::open` cannot reach this.
- **No new kinds:** `Source` is the kind this site already raises, so a future caller sees the same `engine.source`. There is no new error kind, wire word or ADR.
- **Unchanged:** the geometry lookup, the refusal order (`linear_unit_of` first), `tier_schema`, the tier's id column name (the bound name), `LodTierKey`, `tiers.json` and every §7 value.

## 3. The class (ADV-2026-11-16-06 item 2 (a))
| Ground | Answer | Why |
|---|---|---|
| Wire | no | No SKP command calls `build_tiers` (`kernel/src/skp.rs:2285-2286`, `engine/src/lib.rs:57-64`). The refusals go through `error_of`'s existing arms. |
| ADR | no | The tier now reads the identity ADR-016 admitted. Nothing is amended. |
| CRS | no | `linear_unit_of` is untouched. |
| Concurrency, cancellation, undo | no | It is a pure in-memory index step. The cancel checks and preflight are unchanged. |
| Security | no | No path, permission, scan or publish code. |
| Persistence | no for format | The tier and `tiers.json` keep their schema and key. |
| Data-state words | no | No product path shows a `build_tiers` refusal. The new detail texts are engine facts for the reviewer. |
| Seams | no | Engine only. The kernel's two test callers of `build_tiers` (the test at `skp.rs:2741`, and `kernel/tests/no_generation_in_persisted_artifacts.rs::a_built_lod_tier_sets_manifest_and_tier_files_carry_no_generation_substring`) use a CRS refusal or a native `id`, so their paths do not change. |
| Over 260 lines | no | At most 150, which is also inside §21c. |

- **Tier content:** it changes only for a file whose declared identity DuckDB renamed (the ids are now the dataset's identity, or a refused build now builds) and for a session-ordinal file with a real `file_row_number` column (a build that succeeded now refuses). Every other file is byte-identical.
- **Q1 (blocking):** `LOD_BUILDER_VERSION`'s doc says a builder change invalidates every tier it built. A pre-fix tier for file A would be reused under an equal key.
  - My draft does not bump it. No product caller has ever written a tier, and test tiers live in per-run folders, so no such tier can be on disk.
  - Bumping would change a declared value in LOD-PREREGISTRATION §7. That is yours or the advisor's to decide.

## 4. The scope
- **Files and functions:**
  - `engine/src/lod.rs`: `write_tier` (its id lookup, the projection's id index, its `read_ids` call) and the new private `identity_file_index`.
  - `engine/tests/lod_tier_builder.rs`: `write_source`, made a wrapper over a new local `write_source_with_ids`, plus two tests.
- **Budget:** at most 150 changed lines by §21c's counting. My estimate is about 45 in `lod.rs` and about 100 in tests. A mid-piece overrun is a class-6 amendment under §21b.
- **Blocked on sight:** as listed in the form's Scope line.
- **Files outside `lod.rs` and `engine/tests/`:** none. `identity.rs`, `dataset.rs` and `error.rs` are not needed; every item used is already `pub` or in-crate.
- **Out-of-scope findings:**
  - **Narrow-integer identity:** `write_tier`'s id-type arm accepts only UInt64 and Int64, and its comment calls the other arm unreachable. But `identity::admit_column_type` admits UInt32 down to Int8, so a narrow-integer identity is refused there as an "internal inconsistency".
  - **Item 53's source comment:** the "Not covered" clause naming this node goes stale on merge.
  - **The owner's index:** a pin row can be added after merge.

## 5. Tests and mutation
- **(1) `a_declared_identity_read_under_a_changed_name_is_tiered_from_the_column_duckdb_bound`:** files A and B, each with a declared identity `ID_1`.
  - It asserts the resident names first, then that the build succeeds and every tier's `ID_1` column holds id+1000 in source order.
  - **Red first:** A's ids assertion fails with id+2000.
- **(2) `an_identity_with_no_column_of_its_own_in_the_file_is_refused_and_no_tier_is_written`:** two files, then asserts `Err(Source)` and no tier parquet file in the tier folder.
  - File C: `file_row_number` (id+5000), no `id`, session tier.
  - File D: `id` under `year=2024/`, with a declared identity `year`, `skip_uniqueness_check`. The precedent is `covering_case_collision.rs::a_file_under_a_key_value_folder_opens_with_its_covering_kept`.
  - **Red first:** on C the build returns `Ok`. D passes against the unchanged code and serves as a pin.
- **Mutations:**
  - M1: look the bound name up by name among the footer's names. Test (1) fails at A.
  - M2: delete the session-ordinal refusal. Test (2) fails at C.
  - M3: take position 0 where the name is not among the file's columns. Test (2) fails at D.
  - The `InternalInconsistency` arm is declared untested.
- **No retry, sleep, longer timeout or skip.** The new tests keep the file's existing off-Windows ignore attribute; that is a standing deferral and the form says so in its own line.

## 6. The form's text
Proposed path: `governance/forms/engine/LOD-TIER-IDENTITY-BINDS-FILE-NAME-PREREGISTRATION.md` (yours to place).

````
# engine/src/lod.rs: the tier builder reads the identity column DuckDB bound, at its position among the file's own columns — five-line short form (`AUTONOMY.md` §21d)

Committed before any code, per the short-form discipline; append-only once committed.
- **The node:** the PLAN node lod-tier-identity-binds-file-name, status ready, budget 60. The human's ruling of 2026-10-23 (`state/directives/2026-10-23-clicks-245-246-247-sort-window-fix-before-port-2-covering-case-route-1-244-c1-milestone-4-and-1c-open-items-ruled.md`) makes it its own node after port-2, to be done before `build_tiers` gets its first product caller (covering-case's OPEN-7). The same ruling's OPEN-4 sets the yardstick it follows: a name an operator supplies, such as a declared identity, means the column the app reads under that name. The defect is the architect's route read of 2026-10-23 (`state/consults/2026-10-23-covering-case-collision-binds-other-column-route-architect-read.md`), section (2), its LOD identity bullets, and section (3), its bullet on the LOD identity divergence.
- **Why now:** port-2, which shared both files, is done (its PLAN node, PR 324). `build_tiers` still has no product caller (the comment above `error_of`'s `LodRefused` arm in `kernel/src/skp.rs`; `engine/src/lib.rs`'s module doc), so the fix lands before one exists, as OPEN-7 orders.
- **Its class:** the five-line form and the reviewer alone (ADV-2026-11-16-06 item 2 (b)): routine product code in one module, with its tests.
  - None of item 2 (a)'s grounds: no wire (no SKP command calls `build_tiers`; the refusals keep existing kinds and arms), no ADR, no CRS, no concurrency, cancellation or undo class, no security, no persistence format (the tier files and `tiers.json` keep their schema and key), nothing the app tells a user, no seam, and not over 260 lines.
  - It is under 150 lines and 8 files (§21c).
  - Its worker is worker (ADV-2026-11-18-02 item 2 (a)): the form names no concurrency, cancellation, lock, path or permission check, or persistence format; the change resolves one column index from two schemas already in memory.
- **No retry, sleep, longer timeout or skip** is added, and none is used to make a test green (ADV-2026-11-22-01 item 2). The two new tests carry the off-Windows ignore attribute every `build_tiers` test in the file already carries, word for word, because no tier root is declared off Windows; that is the file's standing deferral, not a skip added here.
- **Its heavy runs:** the `lod_tier_builder` test binary (its ladder tests build `polygons-100k`'s tiers) and the engine crate's tests, each in one Bash call inside the custodian's machine hold. The engine target goes on D:, and a build starts only with D: above 30 GB after the build's room is counted, as for lod-tier-test-sweep-keeps-lock-until-folder-removed. No build of this piece starts while a tester's series holds the machine.
- **Merge:** product code in one module and its tests, on main as its base, by the advisor's merge check.
- **Rule (00) at this commit:** no open pull request may touch `engine/src/lod.rs` or `engine/tests/lod_tier_builder.rs` except in a region disjoint from this form's, each form naming its regions (ADV-2026-11-16-06 item 4); the custodian checks by gh over every open pull request at this commit. No protocol/ path is touched.
- **The records:** the custodian keeps the PLAN node on main. The branch carries no PLAN file and no generated file.

```
Authority: PLAN node lod-tier-identity-binds-file-name; the human's ruling of 2026-10-23, covering-case's OPEN-7 and OPEN-4; the architect's route read of 2026-10-23, sections (2) and (3); reuse index: No prior art recorded for "parquet footer column name lookup by position". Research it before planning an implementation. (tools/reuse.mjs in the read-only reuse clone at 89bbac37, exit 1, run by the custodian on 2026-12-03).
Scope: at most 2 files: engine/src/lod.rs, only write_tier (its identity lookup, the identity index its projection takes, and its read_ids call) and one new private function, identity_file_index, with its doc comment; engine/tests/lod_tier_builder.rs, only write_source made a wrapper over a new local write_source_with_ids, and two new tests with their recorded-mutation comments. Declared line budget <= 150 changed lines in the merged diff by §21c's counting (insertions plus deletions, comments and tests counted), this form excluded. Block on sight: any other file, engine/src/dataset.rs, engine/src/identity.rs, engine/src/error.rs, kernel/, protocol/, KNOWN-LIMITATIONS.md, engine/README.md, a Cargo.toml, a lockfile or a CI workflow among them; a new EngineError variant, LOD refusal identifier, wire code or pub item; any change to tier_schema, tier_footer_metadata, write_manifest, LodTierKey, TierRecord, LOD_BUILDER_VERSION or another declared value of LOD-PREREGISTRATION §7; any change to the geometry column's lookup, or to linear_unit_of running first; a new statement, connection or second footer read; any change to an existing test's assertion, or to write_source beyond delegating.
Change: write_tier stops looking the identity's bound name up among the footer's names. identity_file_index takes the field admit_identity bound, the first byte-equal match of the identity's source column in the resident schema Dataset::file_schema returns (DuckDB's own names), and returns its position; because the file's columns lead the resident schema in the footer's order (engine/src/dataset.rs, check_names_align and field_path_exists, the open's own alignment), that position is the file's own column in the footer arrow-rs reads, and write_tier projects that root and reads each batch's ids under the footer's own name there. It never chooses a column: before any tier file is created it refuses with EngineError::Source when the identity is the session ordinal, which no column of the file holds, or when the bound name is not among the resident schema's first n fields, n being the footer's top-level column count (a k=v folder's key); and with EngineError::InternalInconsistency when the footer lists more top-level columns than the resident schema. The refusal details state engine facts only. Unchanged: a native id reads the same column as before; the geometry column's lookup (check_geometry_column already refuses a primary column read under another name); the refusal order; the tier's schema and its id column's name (the bound name); LodTierKey; tiers.json; and every declared value.
Tests+mutation: two new tests in engine/tests/lod_tier_builder.rs, built through common::build_tiers with LOD_BUILD_WORKERS_ARM_S. Their sources come from write_source_with_ids: named UInt64 identity-shaped columns, each holding the row's id plus a fixed offset, ahead of bbox and geometry, over dense circles in a count and spacing no other test in the file uses, so each file's bytes are its own. (1) a_declared_identity_read_under_a_changed_name_is_tiered_from_the_column_duckdb_bound: file A holds id, ID (id+1000) and ID_1 (id+2000); file B holds id and ID (id+1000); each is opened by Dataset::open_with_declared_identity with ID_1. It asserts the resident names are id, ID_1, ID_1_1 for A and id, ID_1 for B (the rename engine/tests/b1_projection_hostile_names.rs::hostile_names_colliding_after_case_folding_bind_one_column_each pins), then that the build succeeds and every tier's ID_1 column holds id+1000 in source order. (2) an_identity_with_no_column_of_its_own_in_the_file_is_refused_and_no_tier_is_written: file C holds file_row_number (id+5000) and no id, opened with no declaration, so its identity is the session ordinal; file D holds id under a folder year=2024, opened with a declared identity year with skip_uniqueness_check (the key DuckDB adds after the file's columns, as engine/tests/covering_case_collision.rs::a_file_under_a_key_value_folder_opens_with_its_covering_kept shows). Each build returns Err(EngineError::Source), and the source's tier folder holds no parquet file. Red then green: against the unchanged code, (1) fails at A's ids assertion, holding id+2000, and (2) fails at C, the build returning Ok with a tier read from the file's own file_row_number column; D passes against the unchanged code, whose name lookup also refuses it, and pins that arm. Mutations: looking the bound name up by byte equality among the footer's names, as before, turns (1) red at A; deleting the session-ordinal refusal turns (2) red at C; taking position 0 where the bound name is not among the file's columns turns (2) red at D. The InternalInconsistency arm is unreachable through Dataset::open (check_names_align refuses that case at open, from the same footer) and is declared untested, with no mutation. If file C or file D does not open with the identity this line names, the worker stops, and the question goes to the advisor as an OPEN item.
Out-of-scope: ADR none -- the tier reads the identity ADR-016 admitted, unchanged; security none -- no path, permission, scan or dependency; wire none -- no SKP command calls build_tiers, and the refusals keep EngineError::Source and EngineError::InternalInconsistency through error_of's existing arms; guarantee none touched -- cancellation points, the free-disk preflight, the ceilings, the row order, and the tier's format and key are unchanged; CRS none; persistence format none; named and left: a narrow-integer identity, which write_tier's type arm refuses as an internal inconsistency; tiering a session-ordinal dataset; KNOWN-LIMITATIONS item 53's source comment that names this node; the engine owner's index.
```
````

## Files read (all under D:/wt/read-1203b)
- engine/README.md and kernel/README.md (the owner's index sections)
- governance/PLAN.yaml (this node; port-2-macos-l1-and-app-dirs)
- state/directives/2026-10-23-clicks-245-246-247-sort-window-fix-before-port-2-covering-case-route-1-244-c1-milestone-4-and-1c-open-items-ruled.md
- state/consults/2026-10-23-covering-case-collision-binds-other-column-route-architect-read.md
- state/directives/2026-11-16-advisor-ruling-adv-2026-11-16-06-the-humans-directive-of-2026-11-16-put-in-force-focus-record-classes-runs-pieces-models-the-two-drafts-the-held-dispatches-go.md (items 1(c) to 5)
- state/directives/2026-11-18-advisor-ruling-adv-2026-11-18-02-the-cap-stays-the-strongest-model-for-four-grounds-named-in-each-brief-four-kinds-of-message-the-rest-daily-the-alarm-read.md (item 2, by grep)
- state/directives/2026-11-22-advisor-ruling-adv-2026-11-22-01-the-pieces-of-the-humans-message-placed-the-two-drafts-filed-on-main-before-their-ids.md (item 2)
- governance/AUTONOMY.md (§21 to §21d)
- governance/forms/engine/LOD-TIER-TEST-SWEEP-KEEPS-LOCK-UNTIL-FOLDER-REMOVED-PREREGISTRATION.md (above Amendment 1)
- governance/forms/engine/LOD-PREREGISTRATION.md and governance/forms/engine/COVERING-CASE-COLLISION-BINDS-OTHER-COLUMN-FULL-PREREGISTRATION.md (by grep)
- .claude/agents/architect.md
- KNOWN-LIMITATIONS.md (items 33 and 53)
- engine/src/lod.rs, engine/src/dataset.rs, engine/src/identity.rs, engine/src/error.rs, engine/src/fixture.rs; engine/src/lib.rs, engine/src/envelope.rs, engine/src/index.rs and engine/src/rowgroup.rs by grep
- engine/tests/lod_tier_builder.rs; engine/tests/common/mod.rs, engine/tests/b1_projection_hostile_names.rs, engine/tests/covering_case_collision.rs, engine/tests/spatial_index.rs and engine/tests/lod_tier_preflight.rs by grep
- kernel/src/skp.rs, kernel/tests/no_generation_in_persisted_artifacts.rs

**Blocking question Q1:** should `LOD_BUILDER_VERSION` (a LOD-PREREGISTRATION §7 declared value) be bumped so that pre-fix tiers are invalidated? My draft says no, because no affected tier can exist on disk. It needs your or the advisor's answer before the form is committed.

REPORT PATH: state/drafts/2026-12-03-lod-tier-identity-binds-file-name-short-form-lead-data-draft.md
sha256: I wrote no file and ran no shell, so I could not compute it. The custodian computes it from this message when filing.
