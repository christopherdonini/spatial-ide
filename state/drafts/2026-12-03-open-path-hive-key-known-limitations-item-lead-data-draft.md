*DRAFT, not a ruling and not the human's words. Lead-data's draft of a KNOWN-LIMITATIONS item for the node open-path-hive-key-and-footer-column-alignment, under the advisor's ruling ADV-2026-12-03-13 item 8 (`state/directives/2026-12-03-advisor-ruling-adv-2026-12-03-13-the-open-paths-fault-is-s1-full-form-placed-first-the-shape-is-the-advisors-after-the-route-read.md`), read at main 9ab7ff85 and at the v0.1.0 tag in detached read checkouts. Filed by the custodian from lead-data's hand-back message, its text byte for byte with the harness's two-space indent removed (23681 bytes, sha256 6036f885ca4b47af38e9416ffc306196784be649c453a5340e3f275bd8deed85); lead-data wrote no file. Received before 2026-12-03T14:32:44Z (date -u, the hold note). The path is the one the brief's REPORT PATH line gave. Its blocking question 1, the item's number, checked by script at main 18f68abf: main's KNOWN-LIMITATIONS.md ends at item 75; across the 234 origin/cut/ branches the highest item is 84 (`cut/reload-asking-first-or-off-in-the-installed-build`); no branch holds an item 85, so 85 is the next free number on that reading. The item's words go to the advisor before any commit to KNOWN-LIMITATIONS.md (item 8).*

---

RESULT: I've drafted the KNOWN-LIMITATIONS item for open-path-hive-key-and-footer-column-alignment. The code at the tag says v0.1.0 has the fault, so the item goes under the v0.1.0 heading as a numbered item with an "On main" paragraph. The item number needs confirming, and nothing was run at the tag.
BLOCKING QUESTION 1: the item's number. I drafted 85 because main's records appear to claim 76 to 84 for pieces still in flight: 76 the recovery offer, 77 to 83 milestone 5 and the scale display, 84 the reload keys. That comes from searches, not from a check of every claim. Please confirm the number or give the right one.
REPORT PATH: state/drafts/2026-12-03-open-path-hive-key-and-footer-column-alignment-known-limitations-item-lead-data-draft.md (the path your brief gives with "the-" before "open"; your brief has it without, so please file under whichever of the two is meant)
SHA256: none. I wrote no file, as the brief says, so the hash is yours to take when you file it.

---

## Summary of the draft (five lines)
1. v0.1.0 has the fault. At the tag the open and the streams use the same `read_parquet` statements, none sets hive partitioning, and both Cargo.lock files pin the same bundled DuckDB crate (1.10505.0). Nothing was run at the tag.
2. The heading is the first one, "Known limitations — Spatial IDE v0.1.0". The item goes after the unnumbered "Found 2026-11-16" paragraph and before "## On main since v0.1.0".
3. The v0.1.0 part covers four things: the kind of file and folder, the two refusals and their false details, that v0.1.0 shows no column other than `id` and the geometry, and the workaround.
4. The "On main" paragraph adds the attribute values shown on the map and in an exported bundle, and the dropped covering.
5. The ruling's short form of the workaround ("a folder whose name has no `=`") is too narrow if it is read as the file's own folder only. Part 2 (b) shows that a key folder one level higher also replaces the values. The draft keeps the facts (item 3 below).

## 1. Whether v0.1.0 has the fault

Read at the tag (D:/wt/read-v010, b391e43622056324c56d35cc33065305140a8415). All of this is paraphrase.

**The statements that build the open and the streams.**
- The open path runs from the shell's AdmissionPanel through SKP `open_dataset` to kernel/src/skp.rs, then the catalog's `open_cancellable` in kernel/src/lib.rs, then `Dataset::open_cancellable`, then `open_inner` in engine/src/dataset.rs.
- `open_inner` at the tag checks only `path.is_file()`. It has no partitioned-source gate and nothing that looks at `=` in a path. It then runs, in order:
  - `read_kv_metadata`, which reads `parquet_kv_metadata(?)`, the footer's key/values. It binds no columns.
  - `probe_schema`, which runs `SELECT * FROM read_parquet(?) LIMIT 0`.
  - `check_geometry_column`.
  - `admit_identity`, whose uniqueness scan is `SELECT count(*), count(DISTINCT "<c>"), min, max FROM read_parquet('<p>')`.
- At the tag the covering is copied from the `geo` metadata into the dataset without any check against the schema.
- The streams: `build_sql` in engine/src/stream.rs runs `SELECT <id source> AS "id", <geometry>[, attributes] FROM read_parquet(?)`, plus the WHERE and ORDER BY clauses.
- The experimental index build (engine/src/index.rs) and the layout writer (engine/src/layout.rs) also read through `read_parquet`.

**Whether any of them sets hive partitioning: none does.**
- A search for `hive` in every .rs, .ts and .tsx file at the tag found only the word "archive" in two kernel audit files and a test file under shell notices. None of them sets the option.
- The connection's one configuration statement at the tag is `CONFIGURE_SQL` in engine/src/pool.rs, which sets only `enable_geoparquet_conversion=false`.
- `duckdb` and `libduckdb-sys` are 1.10505.0 in both the tag's and main's Cargo.lock, and engine/Cargo.toml at the tag asks for the bundled build.

**Whether a single file under `<name>=<value>` would open there and show the folder's value, by the path the probe ran on main.**

These rest on code alone, given that DuckDB binds the same way:
- At the tag, the same statements reach the same DuckDB.
- For a file in `id=7` with distinct ids, `admit_identity` refuses as IdentityUnusable. The detail is the same format string as on main. The tag's Display for IdentityUnusable has the same text as main's, without main's `render_visible_escape`, which changes nothing for `id`.
- For a file in `geometry=a`, `check_geometry_column` refuses as Source with the same format string. The Display prefix `source: ` is the same.
- For a file in `zone=folder`, the open succeeds and the stream's projection would read the folder's value. But v0.1.0 shows no attribute values:
  - the tag's buildLayers.ts doc says `viewport_query` carries no attributes;
  - KNOWN-LIMITATIONS item 4 says the hover shows `id` only and the style has no match;
  - `style_attributes` in frontends/shell/src-tauri/src/publish.rs puts a column in a publish only through a style's match, which the v0.1.0 shell never makes.

  So at the tag the attribute half is not visible on the canvas or in a bundle.

Only a run at the tag would settle these:
- that the DuckDB built at the tag binds a key folder as main's does (same crate version, but not run);
- what v0.1.0 does with a `covering.bbox` under such a name. The covering is kept at open with no check, and what a bbox query then does is unknown;
- what a filter naming such a column does at the tag (see item 3, omitted facts);
- what the installed app shows.

**Heading:** the fault is in v0.1.0, so the item goes under "# Known limitations — Spatial IDE v0.1.0". It is numbered and gets its own column-0 comment line, as items 42 and 44 do. Its place is after the "Found 2026-11-16, true of v0.1.0" paragraph and its comment, before "## On main since v0.1.0 — not in any release yet". Its on-main facts go in an "On `main` (not the v0.1.0 artifact above)" paragraph, the shape items 3, 4, 10 and 15 use.

## 2. The item's text

````
<!-- A line at column 0, so that item 85 starts its own list and renders as 85 (as for item 42, PR #215 gate 1, D-2). -->
85. **A file in a folder named `<name>=<value>`, where `<name>` is one of the file's column names, is read as if every row held `<value>` in that column.**
    When a folder on the path of the file you open is named `<name>=<value>` and the file holds a column called `<name>`, every row of that column is read as `<value>`, not as what the file holds there, and nothing says so. The name is matched without regard to the case of its letters: a folder named `ZONE=folder` does this to a column named `zone`, as one named `zone=folder` does. It happens when that folder is the one the file is in, and when it is the folder that one is in; a folder further up has not been tried. A file in a folder named `id=7` whose `id` column holds a different number in each row is refused when it is opened, as `engine.identity_unusable`, saying that its rows *"carry only 1 distinct values, so at least two features share an identity"*. A file in a folder named `geometry=a` whose geometry column is `geometry` is refused when it is opened, as `engine.source`, with the text *"geometry column `geometry` is Utf8; WKB must be a binary column"*, though the file holds its WKB in a binary column. This version shows and publishes the values of no column other than `id` and the geometry (item 4). What it does with a `covering.bbox` whose column is named by such a folder has not been tried. To open such a file, copy or move it into a folder whose name has no `=` and which is inside no folder whose name has one, and open it from there.
    *Found 2026-12-03 by a probe of the engine on `main`; true of v0.1.0 by reading its code, and not reproduced in the v0.1.0 installer.*
    <!-- DRAFT wording for the advisor's ruling under the human's delegation of 2026-11-13, not the human's words and not yet the advisor's: drafted by lead-data under ADV-2026-12-03-13 item 8 (state/directives/2026-12-03-advisor-ruling-adv-2026-12-03-13-the-open-paths-fault-is-s1-full-form-placed-first-the-shape-is-the-advisors-after-the-route-read.md), ahead of the fix; the fix's piece (PLAN node open-path-hive-key-and-footer-column-alignment) changes or removes this item. Evidence: the probe's two reports, state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-probe-tester-report.md (fixtures T1 to T5 and their plain controls) and state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-probe-part-2-tester-report.md ((b), the key folder above the file's own folder; (c), a declared identity), both run through Dataset::open_cancellable and the engine's canvas and publish streams on main at 9770826330b7ed72539641bb4b0f69a70e7996c5 with DuckDB v1.5.5; the architect's read, state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-architect-read.md. At the v0.1.0 tag (b391e43622056324c56d35cc33065305140a8415), by symbol: open_inner in engine/src/dataset.rs checks only that the path is a file, then probe_schema reads SELECT * FROM read_parquet(?) LIMIT 0, check_geometry_column refuses a non-binary geometry column with the detail quoted above, and admit_identity's uniqueness scan reads FROM read_parquet and refuses with the detail quoted above; build_sql in engine/src/stream.rs reads FROM read_parquet(?); none of them sets hive_partitioning, and CONFIGURE_SQL in engine/src/pool.rs sets only enable_geoparquet_conversion; Cargo.lock pins duckdb and libduckdb-sys 1.10505.0 at the tag as on main; EngineError's Display for Source and for IdentityUnusable in engine/src/error.rs; error_of in kernel/src/skp.rs gives the codes engine.source and engine.identity_unusable with that Display as the message, and formatRefusal in frontends/shell/src/admission/formatRefusal.ts shows the message as it came; style_attributes in frontends/shell/src-tauri/src/publish.rs publishes a column only for a style's match, which v0.1.0's style never has (item 4). Not covered: the kernel's open_under, the SKP wire and the app were not run, on main or at the tag, and nothing was run at the tag; a key folder further up than the folder the file's folder is in; a folder value that changes the column's type; a one-row file in a folder named id=<n>; an id folder whose value is not a whole number; a filter that names such a column; what v0.1.0 does with a covering under such a name. -->

    **On `main` (not the v0.1.0 artifact above).** The same files are read the same way, and the two refusals above are the same. A file whose folder names another of its columns opens with no refusal, and the app reads the folder's value in every row of that column: on the map, in the Feature tab, the Table and Colour by, and in an exported bundle that carries the column (item 59). An identity column declared at the open does not change that. A `covering.bbox` whose column is named by such a folder is dropped when the file opens: the file is then treated as item 9 treats a file whose `covering.bbox` names a column it does not contain, and the column named as missing is one the file holds.
    <!-- DRAFT wording, as the comment above says. Where the code does this on main, by symbol: open_engine_stream in kernel/src/lib.rs calls Dataset::stream_projected_with_cancel for a projected viewport query, and run_inner in kernel/src/publish/mod.rs calls Dataset::stream_for_publish, the two reads the probe ran (fixture T1, T2, part 2 (b)); judge_covering and field_path_exists in engine/src/dataset.rs record a covering path as absent when the field the file names is read as a type that is not a struct (fixture T5), CoveringFinding's detail names that path as one the file's schema does not contain, and no_covering_bbox_detail carries it into the engine.no_covering_bbox refusal of item 9; the declared identity: part 2 (c). Not covered: a viewport query with a bbox on such a dataset was not run; the shell was not run, so the Feature tab, the Table, Colour by and an exported bundle rest on the code above and on the engine's two reads, not on a run of the app. -->
````

## 3. The clause check

Every quotation in this table is byte-copied from the filed report I name and marked verbatim. "Part 1" is state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-probe-tester-report.md, and "Part 2" is the `-part-2-` report. All other words in the table are paraphrase.

| Clause | Report lines it rests on (verbatim) | Borne out whole? |
|---|---|---|
| Kind of file and folder: a folder named `<name>=<value>`, where the name is a column of the file, makes every row read `<value>`, with no refusal | Part 1, WHAT DUCKDB BINDS, verbatim: "A k=v folder key equal to a file column replaces that column's values. DuckDB keeps the file's name and position, sets the type to the key's type, adds no second field, and gives no bind error." Part 1, T1, verbatim: "T1: kv-zone/zone=folder, clash column zone. Shape: id UInt64, geometry Binary, zone Utf8." and "- Engine open: Ok. Resident names id, geometry, zone; types UInt64, Binary, Utf8. covering is_some=false." | Yes, for one file and one folder. "Nothing says so" rests on "Engine open: Ok" for T1, T2 and part 2 (b). |
| Case: `ZONE=folder` acts on `zone` | Part 1, verbatim: "`zone=` and `ZONE=` behave the same." Part 1, T2, verbatim: "T2: kv-zone-upper/ZONE=folder, clash column zone. Shape as T1." and "- Engine open: Ok, same names and types as T1; both projected reads give folder x5. Control is T1's." | Yes, for an ASCII case difference. Nothing else was tried, and the item gives only that example. |
| Which folder: the file's own folder, or the folder that one is in; further up not tried | Part 1 T1 for the file's own folder (above). Part 2, verbatim substring of the (b) heading: "(b) Default read, the key folder above the parent: fixtures2/kv-deep/zone=folder/sub/f.parquet". Part 2 (b), verbatim: "So a key folder above the parent replaces the values too." | Yes. "Further up has not been tried" rests on the fixture lists in both reports' code, where no fixture has a key folder two levels up. |
| What is shown (on main): the folder's value on the map, in the Feature tab, the Table and Colour by | Part 1, T1, verbatim: "- Reads (10 rows each): stream_with_cancel emits id and geometry only; stream_projected_with_cancel gives folder x5; stream_for_publish gives folder x5." Part 2 (b), verbatim: "  - Projected canvas read of zone: `folder` x5. Publish read of zone: `folder` x5." | Partly. The reports show the engine's projected read, which open_engine_stream in kernel/src/lib.rs uses for a projected viewport query. The Feature tab, the Table and Colour by rest on code: they read what viewport_query returns, per items 51, 54 and 65's own comments. Part 1, FOUR FAILURE CLASSES, verbatim: "NOT run: the kernel's open_under and the SKP wire". |
| What is published (on main): the folder's value in an exported bundle that carries the column | The same T1 and part 2 (b) lines, "stream_for_publish gives folder x5" and "Publish read of zone: `folder` x5." | Partly. The engine's publish stream is shown, and run_inner in kernel/src/publish/mod.rs calls it. No bundle was written. "That carries the column" limits the clause by item 59, because the app exports only the Colour by column. |
| What is shown and published at v0.1.0: no column other than `id` and the geometry | No report line, because the probe ran on main only. | Not from the reports. It rests on code at the tag: the buildLayers.ts doc, `style_attributes`, and item 4. |
| The covering: dropped on main; not tried at v0.1.0 | Part 1, T5, verbatim: "- Engine open: Ok. Resident names id, geometry, bbox; types UInt64, Binary, Utf8. covering is_some=false." Its control, verbatim substring: "open Ok with the Struct resident type; covering is_some=true". | "Dropped" is borne out whole. What follows from it (item 9's treatment, and that the column named as missing is one the file holds) rests on code: `judge_covering`, `field_path_exists`, CoveringFinding's detail, `no_covering_bbox_detail`. Part 1 also says, verbatim: "- rows_over_true_extent was not run." |
| The identity refusal and its detail; the file's ids all differ | Part 1, T3, verbatim substring: "- Engine open: Err, kind IdentityUnusable, column \"id\", candidate_columns [\"id\"]." and the detail, verbatim substring: "10 rows carry only 1 distinct values, so at least two features share an identity". The writer in part 1's code block, verbatim: "        ids.append_value(i);" inside "    for i in 0..N {". | Yes, for `id=7` over 10 distinct ids. The wire code `engine.identity_unusable` comes from error_of in kernel/src/skp.rs (code). |
| The geometry refusal and its detail; the file holds WKB in a binary column | Part 1, T4, verbatim: "- Engine open: Err, kind Source. Detail, verbatim: `geometry column `geometry` is Utf8; WKB must be a binary column`. Display is the same with the prefix `source: `." Verbatim substring: "File's own: WKB hex (Binary)". | Yes, for `geometry=a`. The type word `Utf8` comes from that folder's text value, and the item gives it only as that example. The code `engine.source` comes from error_of (code). |
| Declared identity (on main) does not change what another column reads | Part 2 (c), verbatim: "- Dataset::open_cancellable(path, None, Some(declaration), ...) gave Ok." and "  - Projected canvas read of zone: `folder` x5. Publish read of zone: `folder` x5." | Yes, for T1's file with `id` declared. |
| The workaround: copy or move into a folder with no `=`, inside no folder with one | Part 1, T1 control, verbatim substring: "- Control plain/zone-shape: same three columns bound; DuckDB first five col0-row0 .. col0-row4, equal to the file's own; open Ok; both projected reads give col0-row0 .. col0-row4." Part 1, T5 control (above); the T3/T4 control `plain/std-shape`, verbatim substring: "open Ok (names id, geometry)". Part 2 (b), verbatim: "So a key folder above the parent replaces the values too." | Yes. The controls sat on a path with no `=` in any folder, and each opened with the file's own values. (b) shows that a parent without `=` (`sub`) is not enough when the folder above it has one. |

**Where the ruling's wording is too narrow.** In ADV-2026-12-03-13 item 8, the ruling gives the operator's remedy briefly as opening from a folder whose name has no `=`. Read as the file's own folder only, that is contradicted by part 2 (b): the file `kv-deep/zone=folder/sub/f.parquet` sits in `sub`, whose name has no `=`, and still read `folder`. The draft keeps the facts and asks for a folder with no `=` inside no folder with one. That is stricter than the reports prove necessary for folders more than one level up, but it is the only remedy they bear out whole.

**Facts in the reports the item leaves out, and why:**
- **CC-6's control.** Part 2, verbatim substrings: "year BIGINT appended" and "the file has no such column." This is a key that is not one of the file's columns, appended as a column the file does not hold. It is left out because it is not the fault ADV-2026-12-03-13 item 1 grades. It is what `engine/tests/covering_case_collision.rs::a_file_under_a_key_value_folder_opens_with_its_covering_kept` pins on main today, and item 6 of that ruling puts CC-6 into the route read. It does bear on the route read's first yardstick: a column shows a value the file does not hold. The advisor may want one sentence on it. I would word it only after the route read, because the fix may change it.
- **Part 2 (a), `hive_partitioning = false`.** The file's own columns bind in all six fixtures. This is evidence for one fix shape, and the item says nothing about the fix's shape, which has not been ruled.
- **The type change.** Part 1, T3, verbatim: "- DESCRIBE count 2: id BIGINT, geometry GEOMETRY. Footer: 2 fields (id, geometry)." A key also changes the column's type, here UBIGINT to BIGINT in DuckDB's own bind. No engine read of a changed type reached a stream, because T3 is refused and T1 and T2 keep Utf8. The item would need a fixture whose value changes an attribute's type before it could say what the operator sees.
- **A filter that names such a column.** Code at the tag and on main puts the filter's text into the WHERE clause over `read_parquet`, so it would compare the folder's value. No filter was run, so the item is silent. If the advisor wants it, one sentence fits both the v0.1.0 part and the "On main" paragraph, and it would then rest on code, not on a run.
- **A one-row file under `id=<n>`** (admitted with the folder's value as its identity) and **an `id` folder with a text value** (refused by type). Both come from the architect's read of the code. Neither was probed.
- **The kernel's `open_under`, the SKP wire and the `publish-bundle` binary were not run.** Item 12 says the installed app ships no CLI, so the item does not mention the binary.

## 4. Every file I read

In D:/wt/read-1203e (main, 9ab7ff85):
- engine/README.md (Owner's index)
- kernel/README.md (Owner's index)
- state/directives/2026-12-03-advisor-ruling-adv-2026-12-03-13-the-open-paths-fault-is-s1-full-form-placed-first-the-shape-is-the-advisors-after-the-route-read.md
- state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-probe-tester-report.md
- state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-probe-part-2-tester-report.md
- state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-architect-read.md
- KNOWN-LIMITATIONS.md: read in parts, since the whole file was too large for one read; covers lines 1 to 563 and the headings of the rest by search
- governance/forms/root/KNOWN-LIMITATIONS-ITEM-8-PREREGISTRATION.md
- engine/src/dataset.rs: `open_inner`, `judge_covering`, `field_path_exists`, `CoveringFinding`'s detail, `no_covering_bbox_detail`, and every `read_parquet` site by search
- engine/src/stream.rs (by search)
- engine/src/error.rs (by search)
- engine/src/pool.rs (by search)
- engine/src/index.rs and engine/src/layout.rs (by search)
- kernel/src/skp.rs: `error_of`
- kernel/src/lib.rs: `open_engine_stream`
- kernel/src/publish/mod.rs (by search)
- frontends/shell/src/admission/formatRefusal.ts
- protocol/skp/SKP-V0.md (by search)
- Cargo.lock (by search)
- searched for item-number claims only: state/directives/2026-11-23-advisor-ruling-adv-2026-11-23-39-the-recovery-offers-strings-r-s1-to-r-s12-and-known-limitations-items-43-70-and-the-new-item-worded.md, state/directives/2026-12-01-advisor-ruling-adv-2026-12-01-08-recover-red-on-its-first-run-a-finding-the-reviewers-diagnosis-the-removal-after-one-check-the-sweep-starts.md, governance/forms/frontends/SHELL-MIGRATION-MILESTONE-5-PREREGISTRATION.md, and the item-80, -83 and -84 rulings and consults that the searches listed

In D:/wt/read-v010 (the tag, b391e436):
- engine/src/dataset.rs: `Dataset::open` and the constructors, `open_inner`, `read_kv_metadata`, `probe_schema`, `admit_identity`, `run_identity_scan`, `check_geometry_column`
- engine/src/stream.rs: `build_sql`
- engine/src/error.rs (by search)
- engine/src/pool.rs (by search)
- engine/src/index.rs and engine/src/layout.rs (by search)
- engine/Cargo.toml (by search)
- Cargo.lock (by search)
- kernel/src (by search): lib.rs and skp.rs for `open_cancellable`; bin/publish-bundle.rs
- frontends/shell/src-tauri/src/publish.rs: `style_attributes`
- frontends/shell/src-tauri/src/commands.rs (by search)
- frontends/shell/src/canvas/buildLayers.ts (by search)
- frontends/shell/src/admission/ (by search)
- frontends/shell/src/App.tsx (by search)
- a search for `hive` in every .rs, .ts and .tsx file at the tag
