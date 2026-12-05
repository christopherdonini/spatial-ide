# lod-tier-identity-binds-file-name: the build gate at 1c14e4c5, the reviewer (FAIL)

*Filed by the custodian from the reviewer's final message, below the rule, with the two-space indent the harness adds removed. The reviewer was dispatched as logged at 2026-12-03T09:01:04Z, and its message was received before 2026-12-03T09:08:00Z (date -u, the hold note). By the facts script, its records run from 2026-12-03T09:01:00.622Z to 2026-12-03T09:06:40.428Z, 72 on claude-opus-5-5; its calls: Bash 66, Read 24, SubagentHandback 1; 33 of its calls name the main checkout (the facts give counts only). Nothing is changed or masked. Below the rule, 16390 bytes, sha256 075d776c6a7d3cb4c49c3c8115fe8d48e6ca530d612b683ae37dcadeb8a4e883. Its words are the reviewer's.*

---

FAIL AT 1c14e4c5 (reviewer); POSTURE (a) changes nothing (b) changes nothing (c) changes nothing — cut/lod-tier-identity-binds-file-name @ 1c14e4c59de2a13235ba35fbf8958b7aae07d79f

**Why it fails:** the gate is incomplete. It is not a defect in the piece. C: was below the brief's 40960 MB floor both times I checked: `df -m /c /d` printed C: 40943 / D: 53153, then C: 40939 / D: 53153. Under LIMITS I started no hold, so none of check 5's cargo runs or mutations ran under my observation. My reads found no Correctness defect, and every free check passed. Attempt 2 needs check 5 only, once C: is above the floor.

Main commit read: e35328b476151520f4b32dfa8c51c0306b9f3694 (the form, its Amendment 1, ADV-2026-12-03-04, ADV-2026-12-03-06 item 1, the worker's report and ADV-2026-11-29-06 item 2, each read by `git show e35328b4…:<path>`).

Pre-check: `git -C D:/wt/lodid fetch -q origin; rev-parse HEAD` printed `1c14e4c59de2a13235ba35fbf8958b7aae07d79f`. `status --porcelain` printed nothing. The branch is `cut/lod-tier-identity-binds-file-name`.

## 1. The commits
`git log --format='%H %P %s' 52cc6a9d..1c14e4c5` printed two commits:
- 1c14e4c5 (parent 0e284351) `fix: engine/src/lod.rs: …`
- 0e284351 (parent 52cc6a9d) `test: engine/tests: … (red; …)`

`git show --stat`:
- 0e284351 touches only `engine/tests/lod_tier_builder.rs | 180 (159+, 21-)`. It holds the tests only, so they came before the fix.
- 1c14e4c5 touches only `engine/src/lod.rs | 38 (36+, 2-)`. It holds the fix only.
- `git merge-base` is 52cc6a9d.

## 2. The scope
`git diff --numstat 52cc6a9d...1c14e4c5` printed `36 2 engine/src/lod.rs` and `159 21 engine/tests/lod_tier_builder.rs`.
- Both files are ones the Scope line allows.
- By §21c the count is 38 + 180 = 218, matching Amendment 1.

The block-on-sight list, item by item:
- **Other files:** none (`--name-only` lists the two files).
- **dataset.rs, identity.rs, error.rs, kernel/, protocol/, KNOWN-LIMITATIONS, README, Cargo.toml, lockfile, workflow:** none touched.
- **New EngineError variant, refusal identifier, wire code or pub item:** none. Grepping the diff for `^\+.*\bpub\b` returned nothing. The diff's only error construction is the existing `EngineError::InternalInconsistency`, and `identity_file_index` is a private `fn`.
- **tier_schema, tier_footer_metadata, write_manifest, LodTierKey, TierRecord, LOD_BUILDER_VERSION, §7 values:** no hunk touches them (`LOD_BUILDER_VERSION: u32 = 1` at lod.rs:88). The lod.rs hunks sit at 1363–1366, 1389–1392 and 1418–1421 (all in write_tier), plus the new function at 1814–1845.
- **Geometry lookup, linear_unit_of first:** unchanged (`column_index(&file_schema, &geometry_column)` at :1367; `linear_unit_of(source)?` at :1018).
- **New statement, connection or second footer read:** none. The new function reads `source.file_schema()` in memory and the footer schema write_tier already has.
- **An existing test's assertion:** the diff's `-` lines hold no `assert` (grep).
- **write_source beyond delegating:** at the head, write_source is the single line `write_source_with_ids(path, geo_key, rings, &[("id", 0)]);`.

The `for (id, polygon)` → `for (_, polygon)` change sits in **write_source_with_ids**, the old body moved under the new name, not in write_source. write_source does nothing beyond delegating.

## 3. The change
Read on the diff, with write_tier (lod.rs:1349–1456) and identity_file_index (:1821–1845) read whole at the head. On the open path I read:
- dataset.rs: open (:222), open_with_declared_identity (:253), probe_schema (:1115), the open_inner sequence (:431–436, :565, :608), check_names_align (:1486), field_path_exists (:1625) and admit_identity (:1961);
- identity.rs: source_column (:92) and is_session_ordinal (:104).

**Same field as admit_identity:** yes. admit_identity binds `schema.fields().iter().find(|f| f.name() == &column)` (dataset.rs:1984) over the `file_schema` from `probe_schema` (:431). That same `let` is stored unmodified in `Self { file_schema, … }` (:608), and `Dataset::file_schema()` returns it (:1052). identity_file_index uses the same predicate, `position(|f| f.name() == name)`, over the same schema, so it returns the position of the field admit_identity bound.
- Can the name occur twice? The resident names are DESCRIBE's bound names (probe_schema :1129–1136), and DuckDB deduplicates them (test (1) asserts `id, ID_1, ID_1_1` for A). On my reading the name cannot occur twice, and even if it did, both sides take the first match.

**Same position as the file's column:** yes for a single-file read, but no line of the open path *makes* it so.
- check_names_align (dataset.rs:1487–1495) refuses only `m < n`. It checks the count, not the order.
- The order comes from DuckDB's `SELECT * FROM read_parquet(?) LIMIT 0` (probe_schema :1117): the file's columns in footer order, then any hive key. field_path_exists also assumes it (`&resident_level[j]` at :1649).
- The evidence for it at the head is test (1): A's resident names, plus the tier holding id+1000, which is the file's own `ID` at position 1. CI on windows-latest passed it.
- See finding D1 for the doc comment's citation of this property.

**The refusals:** each comes before any tier file is created. identity_file_index runs at write_tier :1366, before `File::create(out_path)` at :1399.
- The code's order is session-ordinal → `Source`; then footer count > resident count → `InternalInconsistency { detail }`; then name absent or at position ≥ n → `Source`.
- The Change line lists the three cases without fixing an order among them. They differ only when both the count and the ordinal conditions hold, which check_names_align makes unreachable through Dataset::open.
- Every detail states engine facts only:
  - `the dataset's identity is the session ordinal; no column of the file holds it`
  - `the file's footer lists {n} top-level column(s) but the resident schema has {m}`
  - ``identity column `{name}` is not among the file's {n} own column(s)``

**The "Unchanged" items:**
- **A native id reads the same column:** yes. A resident `id` byte-equal at i < n is the file's first `id` at i, because DuckDB keeps the first occurrence's name and renames only later duplicates. The old code's footer lookup found the same column.
- **Geometry lookup:** unchanged (:1367).
- **The refusal order:** unchanged. The identity refusal sits where the old `column_index(id)` did, after linear_unit_of, the hash and the preflight, and before the geometry lookup.
- **The tier schema and its id column name:** unchanged. `tier_schema(id_column, …)` at :1393 still uses the bound name; only `read_ids` takes `footer_id_name` (:1392, :1421).
- **LodTierKey** (:1053), **tiers.json** (write_manifest :1204ff) and **every declared value:** untouched.

## 4. The tests
- **Names:** `a_declared_identity_read_under_a_changed_name_is_tiered_from_the_column_duckdb_bound` (test (1)) and `an_identity_with_no_column_of_its_own_in_the_file_is_refused_and_no_tier_is_written` (test (2)). Both go through `common::build_tiers` with `LOD_BUILD_WORKERS_ARM_S`.
- **Files A to D:**
  - A: id/0, ID/1000, ID_1/2000.
  - B: id/0, ID/1000.
  - A and B are each opened with `open_with_declared_identity` and `ID_1`.
  - C: file_row_number/5000, no id, opened with `Dataset::open`; the test asserts `is_session_ordinal()`.
  - D: id/0 under `lod-id-D/year=2024/`, declared `year` with `skip_uniqueness_check: true`; the test asserts `source_column() == "year"`.
  - All match the line.
- **Count and spacing:** `(0..23)`, spacing 47.0, r 22.0, 144 vertices. `grep dense_circle(` shows every other test uses 60/70 spacing, or `own_bytes_source` with (18, 55.0) and (20, 65.0). 23 and 47 are used nowhere else.
- **Assertions:**
  - Test (1) checks the resident names (`id, ID_1, ID_1_1` and `id, ID_1`), that the build succeeds, and that every tier's `ID_1` column equals `(0..23).map(|i| i+1000)`.
  - Test (2) checks `Err(EngineError::Source(_))` and that no `.parquet` file is in `tier_run_root().join(LOD_TIER_ROOT).join(hash)`. That is the path form lod_tier_builder.rs:1756 asserts equal to `set.directory()`, and build_tiers creates the folder before write_tier (lod.rs:1099).
- **Ignore attribute:** the grep over every `cfg_attr` ignore line shows one identical string on all 20 tests, the two new ones included.
- **No retry, sleep, longer timeout or skip:** the grep found none added.
- **Existing assertions:** none changed (check 2).
- **Does each test reach its assertion?** Yes, on the evidence available. CI windows-latest at 1c14e4c5 printed `test an_identity_with_no_column_… ... ok` and `test a_declared_identity_… ... ok`. The worker's red log shows test (1) reaching :1901 and test (2) reaching :1945. I did not run either myself (check 5).

## 5. The runs
**Not run.** Before the first hold, `df -m /c /d` printed C: 40943 MB, then 40939 MB, both under the 40960 MB floor. Per LIMITS I stopped: no hold, no cargo build or test, no mutation. `engine/src/lod.rs` was never modified (`sha256sum` printed `94e170c6…a88609`, and the porcelain is empty).

Free run: `cargo fmt -p spatial-engine -- --check > r-01-fmt.log` returned rc=0 with a 0-byte log.

What exists instead:
- **The worker's mutation script.** I read w-09-mutate.mjs whole: `sha256sum` printed `860ca543…6b5b16`, and its size is 1319 bytes.
  - M1 replaces `resident.fields()…position` with `footer.fields()…position`, the lookup by byte equality among the footer's names.
  - M2 makes `if identity.is_session_ordinal() {` into `if false && …`.
  - M3 replaces the `_ => Err(Source…)` arm with `_ => Ok(0)`.
  - These match the line's three mutations. Each mode stops unless its anchor occurs exactly once.
- **The worker's logs,** which are its account and not observed by me:
  - w-10: test (1) red at :1901, `file A: tier 1 holds another column's ids`, left [2000..2022].
  - w-11: test (2) red at :1945, `file C: a tier was built …`.
  - w-12: test (2) red at :1945, `file D: a tier was built …`.
  - w-06: `21 passed; 0 failed; 3 ignored`.
  - w-07: no FAILED.
- **None of these is the gate's own observation.**

## 6. CI
`gh run list --branch cut/lod-tier-identity-binds-file-name` (09:03:09Z) shows five push runs, all `completed success`:
- Product CI — shell
- Governance CI
- Rust fmt
- Ported notices
- Product CI — Rust workspace (47067274398, 30m50s)

`gh run view 47067274398` printed headSha `1c14e4c5…`. Its windows-latest job ran both new tests `ok`, and ubuntu and macOS list them ignored under the boundary attribute. Nothing is in progress.

## 7. The builder's version
`git grep -n build_tiers 1c14e4c5 -- engine/src kernel/src protocol renderer frontends/shell/src-tauri` printed hits only at:
- engine/src/lib.rs:57 and :64 (doc);
- engine/src/lod.rs:98, :604, :768, :818, :907 (docs) and :1007 (the definition);
- kernel/src/skp.rs:2285 and :2728 (comments) and :2763 (the call).

The skp.rs:2763 call sits inside `#[cfg(test)] mod tests` (from :2465, closing at :3426 per awk). `git log -S"build_tiers(" -- kernel/src frontends/shell/src-tauri protocol` printed one commit, efc4132f, which added that same call inside `mod tests`.

**No product caller of build_tiers exists at the head.** The version need not be raised.

## 8. The tiers' content
`git grep -n -E "spatial_engine::lod|engine::lod" 1c14e4c5 -- kernel/src protocol renderer frontends/shell/src-tauri` printed only the skp.rs test-module lines above. `git grep -E "read_manifest\(|ParquetRecordBatchReaderBuilder::try_new|tiers\.json" -- engine/src` showed:
- the only reader of tiers.json is `read_manifest`, called only inside build_tiers (lod.rs:1033);
- no product path reads a tier parquet file (lod.rs:1363 reads the source).

**No tier with the old content can be read by the app.** A tier built before this change *could* be reused under an equal key, because LodTierKey (hash, area, bound name) does not encode the column choice. That can happen only through build_tiers on the same tier root, which no product path calls. The tests build under per-run folders (common/mod.rs:198–206).

## 9. The worker's report
Claims that hold on my reads:
- the commits, the numstat (218), the fmt exit 0;
- the identity_file_index description;
- A to D as named;
- the script's size and sha256, and its three modes;
- that the committed lod.rs sha256 is `94e170c6…`;
- no new pub item;
- both tests start from the real Dataset::open paths;
- messages state engine facts only.

**Inaccurate:** the claim that `for (_, polygon)` is "in write_source's loop". It is in write_source_with_ids, which the Scope allows.

**Not checked:**
- its red, green and mutation runs (check 5; its logs only);
- `verify-cites` exit 0;
- its df figures;
- that D passes against the unchanged code. The form says so, but the worker's red run stopped at C, so nobody observed it. On my reading of the old `column_index` it would refuse with `Source`.

## 10. The posture
- **(a) changes nothing.** I checked the whole diff (two engine files, `--name-only`) against docs/09 read whole: no network, grant, socket, origin or token, credential, log, predicate admission or telemetry. The new refusal detail names the identity column, as the old `column_index` message did (lod.rs:1852). *Refuted by* a hunk adding a path, network call, statement, log or redaction change, or a detail carrying data to a new consumer.
- **(b) changes nothing.** No protocol/ or kernel path is in the diff (`--name-only`), and build_tiers has no product caller. *Refuted by* any changed path under protocol/ or in the kernel's data-plane admission (ADR-019/020).
- **(c) changes nothing.** No frontends/, capabilities/ or Tauri command file is in the diff. *Refuted by* a changed path under frontends/shell/src-tauri, its capabilities/, or a new command.

## 11. The Out-of-scope line
`git diff --name-only 52cc6a9d...1c14e4c5` printed exactly `engine/src/lod.rs` and `engine/tests/lod_tier_builder.rs`. Grepping that list for `^protocol/|Cargo\.(toml|lock)|^\.github/|package(-lock)?\.json` returned rc=1 (no hits).

## Findings
**E1 — Evidence (blocks this attempt only).** The gate did not observe check 5: neither test command, nor M1–M3. Cause: C: at 40943 and then 40939 MB, under the brief's 40960 MB floor. The only observations of those runs are CI windows-latest (green only) and the worker's logs (its account). Re-gate check 5 alone when C: is above the floor.

**D1 — Documentation (must-fix before the merge; a worker's doc comment, not the human's wording; words only, no code change).** The identity_file_index doc credits `check_names_align` with putting the file's columns first in footer order, but that function checks only the count (dataset.rs:1487–1495). The order is DuckDB's `SELECT * FROM read_parquet` (dataset.rs:1117).
- Old (occurs once in engine/src/lod.rs; `grep -c` printed 1):
  `/// (`check_names_align`), so that position is the file's own column in the footer read here; the`
- New (two lines):
  `/// (DuckDB's `SELECT * FROM read_parquet` order; `check_names_align` checks the count only), so`
  `/// that position is the file's own column in the footer read here; the`
- Clause check against the code:
  - "DuckDB's `SELECT * FROM read_parquet` order": probe_schema builds the resident schema from `SELECT * FROM read_parquet(?) LIMIT 0` (dataset.rs:1117).
  - "checks the count only": its only refusal is `if m < n` (dataset.rs:1488).
  - "the file's own column in the footer read here": unchanged.

**Open readings, not ruled:**
- The form's Change line also cites `check_names_align and field_path_exists` as "the open's own alignment". The form is append-only; whether to note this is the custodian's call.
- Not verified by me: a hive folder whose key repeats a file column's name. If DuckDB reads the key's value at the file column's position, the dataset's identity values and the tier's would differ. That would be pre-existing: the old footer lookup read the same column, and admission's uniqueness scan refuses it unless `skip_uniqueness_check` is declared.
- Test (2)'s folder check uses `read_dir(..).unwrap_or_default()`, which would pass vacuously on a wrong path. The path form is the one :1756 pins, so this is a note only.

REPORT PATH: state/consults/gates/2026-12-03-lod-tier-identity-binds-file-name-build-gate-at-1c14e4c5-reviewer.md
