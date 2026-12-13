# open-path-hive-key-and-footer-column-alignment: the architect's read (O1 reachable today; O2 not shown; grade (a) recommended)

*Filed by the custodian from the architect's final message, below the rule, with the two-space indent the harness adds removed. The architect was dispatched as logged at 2026-12-03T10:27:54Z, and its message was received before 2026-12-03T10:32:28Z (date -u, the hold note). By the facts script, its records run from 2026-12-03T10:27:50.643Z to 2026-12-03T10:31:48.630Z, 49 on claude-opus-5-5; its calls: Grep 30, Read 28, Glob 4, SubagentHandback 1; none names the main checkout. Nothing is changed or masked. Below the rule, 12089 bytes, sha256 4308ba5011b5e06eae0aa4ce96ade5dc7c33f49498b622ba1faccda4e39a55fc. Its words are the architect's. The grade is the advisor's (ADV-2026-12-03-09 item 5).*

---

READ: O1 reachable today; O2 not shown; GRADE (a), with a DuckDB probe first

Read at: main @ 9770826330b7ed72539641bb4b0f69a70e7996c5 (the detached checkout D:/wt/read-1203d). This was reading only: I ran, built and probed nothing, and I did not read D:/wt/lodid or D:/wt-data. Everything below is my paraphrase. Nothing is quoted. Code is cited by path and function.

Evidence comes in three kinds, and each claim below is labelled with one:
- **[code]**: what main's code does.
- **[test]**: what a running test pins.
- **[probe]**: what only a DuckDB v1.5.5 probe would settle.
- **[recollection]**: my memory of DuckDB's source. It is not in the record and is not evidence. A probe must replace it before anything is built on it.

## 1. O1: a k=v key with the same name as a file column

**What DuckDB binds, and whether it adds a second field**
- [test] DuckDB detects k=v keys for a single file. Every `read_parquet` statement on the open path relies on that default:
  - engine/src/dataset.rs, functions probe_schema, admit_identity (the identity scan) and covering_sample;
  - engine/src/stream.rs (the stream SELECT);
  - engine/src/index.rs;
  - engine/src/layout.rs.
- [code] No statement in engine/src, kernel/src or frontends sets `hive_partitioning`. A search for hive, hive_partitioning, k=v and key=value over *.rs, *.ts and *.tsx finds only the doc comment of check_names_align.
- [test] CC-6 (engine/tests/covering_case_collision.rs, a_file_under_a_key_value_folder_opens_with_its_covering_kept) pins the key that does not clash. A file at `.../year=2024/f.parquet` opens with resident names `id, geometry, bbox, year`, and `year` is a trailing BIGINT. The covering-case full form, Amendment 1 item 2 row k1 and item 3 (K2), records the same, and notes that only one file under one k=v folder was measured.
- [probe] No row in the record and no test has a key whose name equals a file column's name. That holds both byte for byte and after case-folding (the form's §0 H-K, k1 and k0 only).
- [recollection] DuckDB's multi-file bind of hive keys looks each key up among the file's names, ignoring case. On a match it keeps the file's position and name, sets that column's type to the key's detected type, and fills every row with the key's value. Only an unmatched key is appended. If this holds at v1.5.5:
  - there is no second field, and the count stays at n;
  - the byte-equal case and the case-folded case behave the same;
  - the name shown is the file's.
- [probe] Two other outcomes are possible:
  - the key is appended and DuckDB's de-duplication renames it (for example `zone_1`);
  - the bind fails.
- [probe] Also open: whether a k=v folder higher up the path than the parent folder triggers detection. My recollection is that it does. The record measured only the parent folder.

**What the checks then do**
- **Under the override reading:**
  - check_names_align [code]: m equals n, so it passes. It refuses only when m < n.
  - field_path_exists [code]: the name at position j still matches the segment, so no Misbound. For a covering struct whose name equals the key, the resident type is no longer a Struct, so the walk returns Absent. The covering is dropped and recorded as "the file's schema does not contain" it, which is false about the file.
  - check_geometry_column [code]: the name passes. A key named like the primary column changes its type to the key's (VARCHAR for a text value), so the open is refused as Source with the "WKB must be a binary column" detail. The file does hold WKB.
  - admit_identity [code]: it finds the field by name. admit_column_type accepts BIGINT. The uniqueness scan's `count(DISTINCT ...)` over `read_parquet` reads one constant:
    - with more than one row, the open is refused as IdentityUnusable with the "N rows carry only 1 distinct values" detail, which is false about the file;
    - with one row, the open is admitted with the key's value as the identity;
    - a text key value is refused by type.
  - [code] An ordinary attribute whose name equals the key opens with no refusal at all. Every stream, filter and publish then reads the key's value under that name.
- **Under the append-and-rename reading:** the file's columns keep positions 0 to n-1, and the key is a trailing field under a new name. Every check takes the file's own column, as the gate report's section 1 shows for first-match lookups. Nothing goes wrong.
- **On a bind error:** the open is refused as Source at probe_schema, and the file was good.
- [code] On main, lod.rs write_tier finds the id by name in arrow-rs's footer, so it reads the file's own ids, while the stream (DuckDB) gives the key's value. build_tiers has no product caller (the gate report, section 4), so nothing reaches this today.

**Whether a user can reach it today: yes**
- [code] Entry point: SKP open_dataset. In kernel/src/skp.rs, open_under calls Catalog::open_cancellable (kernel/src/lib.rs), which calls Dataset::open_cancellable, which calls open_inner.
- [code] kernel/src/bin/publish-bundle.rs also calls Dataset::open. I did not check whether that binary ships.
- **Input:** a single file that sits under a folder named `<name>=<value>`, where `<name>` matches one of the file's top-level columns.
  - [code] A folder is refused by partitioned_source_detail (`is_dir`).
  - [code] A path with `*` or `?` is refused.
  - [code] A file whose name holds `[`, `]`, `{` or `}` and exists is admitted.
  - [code] Nothing in open_inner or the kernel looks at `=` in a path.
- Whether a wrong value then reaches the user depends on the [probe] above.

## 2. O2: a footer column left out of the bind while a key is added

**Not shown.**
- [code] On main the open path's only "footer" input is parquet_schema (read_file_names). Its count is compared with probe_schema's DuckDB bind.
- [test] The P0 (covering-case full form, Amendment 1, item 3) found that the root's `num_children` equals DESCRIBE's count in all 14 rows, except k1, which had one trailing key. No record shows DuckDB dropping a top-level column.
- [code] The engine never asks for `filename=true` (only the test helper files_read in dataset.rs's test module does), and never sets union_by_name, so neither adds a column.
- [recollection] DuckDB binds every top-level column it reads. A key either replaces a column or is appended.
- [probe] Whether this holds over every type and writer.

**If it happened** (a column dropped and a key appended, so m equals n and every later column shifts by one), these checks would miss it:
- check_names_align: it compares counts only;
- the struct-level count in field_path_exists: it compares counts only, but keys never land inside a struct;
- on the branch, identity_file_index: per the gate report it maps by position and never compares names. It would read the wrong footer column whenever the bound name falls within the first n fields. Today it has no product caller.

These would catch it, because they compare the name at position j:
- field_path_exists (Misbound), on the paths it walks;
- check_geometry_column's resident-name check.

admit_identity and the streams bind by name through DuckDB and are not positional.

## 3. What a test would pin

No sleep, no product hook and no new dependency feature are needed. The parquet crate's ArrowWriter, and its arrow reader if used, are already used by these test files. Each fixture goes in its own folder, never CC-6's `kv/year=2024`.

- **T1 (O1, attribute, byte for byte).** In engine/tests/b1_projection_hostile_names.rs, using its write, drain, string_values and expected helpers.
  - Fixture: a Utf8 column `zone`, written by write(..., "id", ...), at `<temp>/spatial-engine-b1-hostile-names/kv-zone/zone=folder/f.parquet`. A text key value keeps the type Utf8, so the red is a value red and not a downcast panic.
  - Assert: file_names equals the file's own names (no trailing field), and string_values(drain(["zone"]), "zone") equals expected(k).
  - Predicted red at main under the override reading: every row reads `folder`. Under the append reading, the names assertion goes red instead. Either way the red says which binding DuckDB uses.
- **T2 (O1, case-folded).** The same as T1, with the folder named `ZONE=folder`. Same assertions, same predicted red.
- **T3 (O1, identity).** In engine/tests/covering_case_collision.rs, beside CC-6, using write, Fixture::at and resident_names.
  - Fixture: the standard spec (`id` 0..N as UInt64), under `.../kv-id/id=7/f.parquet`.
  - Assert: the open is Ok, and the identity is verified at open over N distinct ids.
  - Predicted red at main: IdentityUnusable, 10 rows with only 1 distinct value.
- **T4 (O1, geometry).** The same file, under `.../kv-geom/geometry=a/f.parquet`. Assert that the open is Ok. Predicted red at main: Source, the column is Utf8 and not binary.
- **T5 (O1, covering).** The CC-6 spec, under `.../kv-bbox/bbox=a/f.parquet`. Assert that ds.covering() is Some and that rows_over_true_extent equals N. Predicted red at main: the covering is dropped as Absent.
- **O2.** No fixture can be built, because no case is known, so no test gives a red at main.
  - A tripwire is possible: over T1's and CC-6's fixtures, compare the arrow-rs footer's top-level names and types with ds.file_schema() at each position j < n.
  - It is green at main for the CC-6 fixture. It would go red on T1's fixture under the override reading only if the key's type differs from the column's (`zone=7` gives BIGINT against Utf8).
  - It guards against a future change in DuckDB's bind. It does not discharge O2.

Each red above is predicted from the [recollection]. A T1-T5 test cannot land red on main by itself. Its first step is a probe that records what DuckDB v1.5.5 binds for T1-T5's fixtures, the way the k1 row was recorded.

## 4. What is at stake

**O1, under the override reading.** Ordinary use reaches all of these:
- **Wrong values shown and published, with no refusal.** An attribute named like a folder key shows and publishes the folder's value on every row. Even when a writer kept the partition column with the same values, the type changes to the type DuckDB detects. For example, a text `007` reads as BIGINT 7.
- **Refusals with facts that are false about the file:**
  - a duplicate-identity refusal on unique ids (T3);
  - a "not binary" refusal on WKB (T4);
  - a covering dropped as "does not contain" (T5).
- **A wrong identity** on a one-row file under `id=<n>`.

**O1, under the append reading:** none.

**O2:** none that the open path can reach today, as far as the code and the record show.

## 5. The route

- The P0-style probe and T1-T5 are routine engine test code, ADV-2026-11-16-06 (b).
- The fix their red would force is not routine. It decides what value a column name reads, which is a data-state word, ADV-2026-11-16-06 (a). There are two shapes:
  1. Set `hive_partitioning = false` on every `read_parquet` statement in dataset.rs, stream.rs, index.rs and layout.rs. This removes CC-6's trailing `year` from what the operator sees. The covering-case full form's K3 consequence records that a change to every `read_parquet` statement is the human's call.
  2. Refuse the open by name when a k=v key in the path matches a file column, ignoring case. This is a new refusal with text the operator sees, and possibly a new EngineError variant and wire code (kernel/src/skp.rs error_of).
- I see no ADR need. ADR-016's admission rules are unchanged by either shape, and docs/05's single DuckDB reader stands. A seam is crossed only under shape 2, if it adds a variant (engine to kernel to SKP).

**Recommended grade: (a).** The probe comes first, with no code. Then a full form whose fix shape (1 or 2) goes to the human, because shape 1 changes every reader statement and the resident schema's columns, and shape 2 adds a refusal the operator sees. T1-T5 land with the fix, not before it. O2 needs no work beyond the optional tripwire, which can go with the same piece. The grade is the advisor's.

REPORT PATH: state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-architect-read.md
