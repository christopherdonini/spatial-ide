NAMES CONSULT AT eb2f17cd: nodes 6; refuse 3, open and say so 3; pieces 3, first the identity at the open (node 6, with node 5's untrue refusal); wire touched yes; ADR note needed ADR-016 (Amendment 1 item 1, session tier); wrong feature by reading on node 6 yes: the selection (its outline, its add, toggle and remove, the Selected rows of the table, zoom to selection), and beyond it the map leaves out features that come in later batches; the pick returns the clicked feature's own row and an admitted filter returns the right rows; shares lines with the covering-value fix no (yes only if node 6 is mended inside `build_sql`); open points 14

All of this is by reading at eb2f17cd. "By the probe" marks what the filed probe ran. No string for a user is worded here; a needed one is named as needed.

# 1. The two mechanisms

**M1, a silent choice among the file's own declarations (nodes 1 and 2).**
- There are two choices, one after the other, in `open_inner` (engine/src/dataset.rs).
- `read_kv_metadata` holds every key and value of the footer, repeated keys included. `geo_from_kv` returns the first pair whose key is `geo` and looks no further.
- `GeoMeta::parse` (engine/src/geoparquet.rs) then hands the string to `serde_json::from_str` as an untyped `Value`, which keeps the last of two members of one name.
- So between two keys the first wins, and between two members the last wins. Neither rule is stated anywhere.
- At the choice, the other key's bytes are in the `kv` vector, and the other member's text is in the string. After it, the other member is gone from the `Value`. `kv` is dropped when `open_inner` ends, and nothing records that there was a second.
- Everything later follows the kept one: geometry column, CRS, `geometry_types`, covering, bbox.
- `SourceLicense::from_kv` takes the first of repeated `license`, `attribution` and `redistribution` keys the same way. That is outside the six nodes (open point 5).

**M2, names the file does not hold (nodes 3 to 6).**
- `probe_schema` takes DuckDB's names for the columns. DuckDB binds names without regard to the case of A to Z, so the later of two such names comes back with a suffix.
- `read_file_names` then reads the file's own names (`parquet_schema`) into a `NameNode` tree. `check_names_align` compares counts, and `record_declared_decimals` pairs the two lists by position. So at that point both names of every column are in hand, by position.
- The tree is used for `geo.primary_column` and `covering.bbox` (`check_geometry_column`, `judge_covering`) and then dropped. `admit_identity` is not given it, and `Dataset` has no field for it.
- From there the kernel's describe, projection, filter, identity, publish and the shell know only DuckDB's names.
- Node 6 is the same fault turned round. The engine asks for a name of its own, `file_row_number` (`FILE_ROW_NUMBER_COLUMN`, engine/src/identity.rs), and never checks whether the file already holds it.

# 2. The six nodes

## Node 1, `wrong-values-file-two-geo-keys-that-disagree`

- **Today (by the probe):** the file opens on its first `geo` key and nothing says there is a second. In N1-b that gave geometry `geom_far`, EPSG:3857 and `bbox_far`; a query for an area that holds ids 0 to 9 streamed 0 rows.
- **Can the open see it:** yes, in `geo_from_kv`. It has to read nothing more.

| | Refuse when the two disagree | Open and say so |
|---|---|---|
| User can / cannot | Cannot open the file until its metadata is rewritten elsewhere. A CRS assertion does not help, because `geo` is read first | Can open, on a CRS, geometry column and covering that may be the wrong ones. Cannot choose the other key without a further control |
| Open's cost (reading) | One more parse of a string in hand, only where a second key exists | The same |
| Files | engine/src/dataset.rs, engine/src/geoparquet.rs, tests, KNOWN-LIMITATIONS.md | Those, plus kernel/src/skp.rs, protocol/skp and its fixtures, the shell's summary |
| New on the wire | Nothing in shape: `EngineError::GeoMetadata`, code `engine.geo_metadata`, a new message | A new describe member and a new literal |
| Ordinary files hit | Two keys that disagree in what the engine uses | The same files, marked |

- **Recommend: refuse.** A wrong CRS puts every feature in a wrong place, and a wrong covering leaves rows out. A notice beside a wrong map mends neither. Item 53 of KNOWN-LIMITATIONS.md is the precedent: where a name could mean two things, the open refuses.

## Node 2, `wrong-values-file-duplicate-keys-inside-the-geo-json`

- **Today (by the probe):** the last of two repeated members wins, unsaid. N2-a opened as EPSG:3857 with `bbox_far` as covering, and an area query for ids 0 to 9 streamed 0. N2-b, with `primary_column` twice, opened on `geom_far` with no covering.
- **Can the open see it:** only before or during the parse, from the string in hand. It has to read nothing more from the file, but it needs a walk that notices a repeated member. `Value` cannot tell.
- **The two ways:** the same as node 1's table, except that the cost is one more walk over the `geo` string at every open, and dataset.rs is hardly touched.
- **Ordinary files hit by a refusal:** those that repeat a member the engine reads, with unequal values.
- **Recommend: refuse,** with node 1's rule and for node 1's reason.
- **How to walk it:** engine/Cargo.toml lists `serde_json` and not `serde`. A visitor would need `serde` as a direct dependency, which is a red line. A small scanner over text that `serde_json` has already accepted needs none (open point 4).

## Node 3, `wrong-values-file-two-columns-both-named-name`

- **Today (by the probe):** in N3-b the file holds `name`, `name`, `name_1`. The app shows `name`, `name_1`, `name_1_1`, and `name_1` carries the second `name`'s values, not those of the file's `name_1`. Nothing says so.
- **Can the open see it:** yes, where the two name lists are paired by position. Nothing more to read.

| | Refuse | Open and say so |
|---|---|---|
| User can / cannot | Cannot open the file at all, even to look at the map | Opens as today and can tell which column of the file each shown column is |
| Open's cost (reading) | A string comparison per column | The same, plus keeping the names |
| Files | dataset.rs, tests, KNOWN-LIMITATIONS.md | Those, plus kernel/src/skp.rs, protocol/skp and its fixtures, the shell |
| New on the wire | Nothing in shape | One member per `schema` row, a new literal |
| Ordinary files hit | Every file with a repeated or case-sibling name, most of them harmed by nothing | The same files, marked. None is taken away |

- **Recommend: open and say so.** The values are right and only the label misleads. A refusal would also reverse what item 53 states: column names that differ only in letter case cause no refusal except where `geo` names them.

## Node 4, `case-sibling-column-and-extreme-timestamps-read-as-infinity` (what stays of it)

- **Today (by the probe):** N5-a opens with `ID_1` and `Zone_1`, right values under names the file does not hold, unsaid.
- **Sight, ways and costs:** as node 3.
- **Recommend: open and say so.** The test `case_twins_the_geo_metadata_does_not_name_open_with_the_covering_kept` (engine/tests/covering_case_collision.rs) pins that such a file opens. A refusal would break it.

## Node 5, `engine-column-name-case-siblings`

- **Today (by the probe):** in N6-a the shown `Zone_1` streams the file's `Zone`, while the file's own `Zone_1` is shown as `Zone_1_1`. In N6-b, declaring `Key` is refused with a detail that is untrue of the file (section 6).
- **Sight, ways and costs:** as node 3 for the names. The refusal is in `admit_identity`, which needs the file's names passed in.
- **Recommend: open and say so,** and make the refusal true.
- **A related case, N5-b:** a file with `ID` and then `id` has its own `id` read as `id_1`. The open therefore finds no `id` and takes the session tier. The session statement then says the dataset has no admissible identity column, which is doubtful here (open point 9).

## Node 6, a file's own `file_row_number` column

- **Today (by the probe):** N6-c opens on the session tier as `session-ordinal:file_row_number`, uniqueness by construction, no rows verified, and all ten ids are 7.
- **Can the open see it:** yes, in `admit_identity`'s session arm, by comparing the column names in hand with `FILE_ROW_NUMBER_COLUMN`. Nothing more to read.

| | Refuse on the session tier only | Open and say so | Ask DuckDB for an ordinal nothing can shadow |
|---|---|---|---|
| User can / cannot | Can still open it by declaring an integer column of the file as identity, if a unique one exists. With none, cannot open it until the column is renamed | Can look. Cannot select one feature, and may not see all features | Opens as any other file |
| Open's cost (reading) | A name comparison | The same | None at the open; the stream's statement changes |
| Files | dataset.rs, tests, engine/tests/lod_tier_builder.rs, KNOWN-LIMITATIONS.md, an ADR-016 note, a line in protocol/skp/SKP-V0.md | Those of node 3 | engine/src/stream.rs, engine/tests/admission_property_campaign.rs |
| New on the wire | No new member. Perhaps a third value of `identity_source` (open point 7) | A new member | Nothing |
| Ordinary files hit | Files with no usable `id` that carry the column | Marked | None |

- **Recommend: refuse, on the session tier alone,** both without an `id` and after the choice to set `id` aside. Saying so leaves the ids wrong and features missing. The third way is not shown to work (section 7).
- A file with its own usable `id`, or with a declared column, never asks for the row number and opens as now. Declaring the file's own `file_row_number` also stays right, because it is then scanned.

# 3. The files that open today and are harmed by nothing

- **Node 1.** Two byte-equal keys, or two that give the engine the same facts (order of members, white space, a differing `creator`). My rule compares the parsed `GeoMeta`, so these stay open. I know of no common writer that leaves two `geo` keys; that is ignorance, not evidence.
  - A file that disagrees only in `epoch` or `edges` stays open too. The engine reads neither, and item 44 says so.
  - A file whose first key is right and whose second is stale opens right today and would be refused. That is a real loss: N1-a's geometry and CRS are such a case.
- **Node 2.** Repeated members with equal values, and repeats in parts the engine never reads, stay open. A file whose last member happens to be the right one would be refused.
- **Nodes 3, 4 and 5.** Nothing is refused, so nothing is lost. A refusal there would hit every file whose siblings the user never shows.
- **Node 6.**
  - The likeliest ordinary source is an export written from DuckDB with its row-number option on. If it is a whole, unfiltered export, the values are 0 to n-1 in order and the ids are right today. That file would be refused.
  - If it was filtered, the values are unique and selection works, though they are not positions as the summary says.
  - If several were joined, values repeat and the fault is live.
  - Telling these apart needs a read of the whole column. In the first two cases the user can declare the column itself and keep working.
  - The file is also refused if its `file_row_number` is text, negative or null. By reading, such a file opens today and then every stream of it fails: `column_u64` (engine/src/stream.rs) refuses those values.

# 4. One piece or several

Three pieces. By governance/AUTONOMY.md §21a and §21c each takes the **full form**: each has new user-visible behaviour, and piece 3 also touches the wire. The counts are rough and include tests.

| Order | Piece | Nodes | Lines, files | Wire | ADR note |
|---|---|---|---|---|---|
| 1 | The identity at the open | 6, and node 5's untrue refusal | about 250, 6 to 7 | no new member; perhaps one new value | ADR-016: the session tier is refused where the file holds a column of that name |
| 2 | What the `geo` metadata declares | 1 and 2 | about 450, 4 to 5 | no change of shape | none found |
| 3 | The file's own name beside the shown one | 3, 4 and 5 | about 600 to 800, about 40, most of them fixtures and shell tests that build a schema row by hand | yes, a new literal after `skp/0.18` | none found; a note on ADR-016 only if N5-b's statement changes |

- **Why this order.** Piece 1 is the smallest and ends the fault that loses features. Piece 2 ends two S2 faults and closes two of the ways to a covering that disagrees with the geometry. Piece 3 is the largest, waits on strings, and takes the one protocol place.
- **Why pieces 1 and 5a go together.** Both put a new fact into `admit_identity` and nowhere else.
- **An existing test stands in piece 1's way.** `an_identity_with_no_column_of_its_own_in_the_file_is_refused_and_no_tier_is_written` (engine/tests/lod_tier_builder.rs) opens a file with its own `file_row_number` and expects the session tier. The form must name it and give it another file, keeping its mutation meaningful.
- **KNOWN-LIMITATIONS.md.** Item 3's paragraph on `main` says a single file with no `id` opens instead of being refused. Piece 1 makes that untrue for one kind of file. By the item heads I read, no item covers any of the six nodes.
- **The covering-value fix.** Its form changes engine/src/stream.rs, the campaign test and KNOWN-LIMITATIONS.md. My three pieces change dataset.rs, geoparquet.rs and others, so no shared code line. KNOWN-LIMITATIONS.md is shared as a file.
- **`engine-open-neighbour-reads-unbound-to-cancel`** edits `read_kv_metadata` and `probe_schema` in dataset.rs. It should not run beside pieces 1 or 2. None of my pieces adds a statement to the open.
- **Piece 3 touches the shell,** so its form must say how it keeps the human's three rules.

# 5. The names question by itself

- **Can the open carry it:** yes. The pairing by position already exists in `record_declared_decimals`. The open would keep the file's name wherever it differs from the shown one, and `describe_dataset` (kernel/src/skp.rs) would put it in `FieldInfo`.
- **Cost on the wire:** by this crate's habit the key is always present and `null` where nothing was renamed, so about 17 bytes per ordinary column, plus the name where it differs. It travels in describe only, never in a batch. It needs a new literal, both sides' fixtures and the four describe fixtures. No statement is added.
- **Does it end nodes 3, 4 and 5 at one stroke:** it ends "nothing says so" for all three, once the shell shows it. The places are the Feature tab's fields and its line on fields not shown, the table's heads, the names offered in a filter, the identity candidates, and perhaps the summary. Each needs a string.
- **What it does not end:**
  - The confusing name stays: `name_1` still shows the second `name`, now with its true name beside it.
  - The untrue refusal needs its own change (section 6).
  - A filter typed with the file's own `name_1` still reads the app's `name_1`. By the yardstick that is right.
  - Renamed fields inside a struct are not covered. Such a column cannot be projected, so nobody sees its values.
  - A published bundle carries the app's name for its styled column (open point 11).

# 6. The refusal that is untrue of the file (N6-b)

By the probe, marked verbatim: `IdentityUnusable { column: "Key", detail: "the file has no such column", candidate_columns: ["key", "Key_1", "Key_1_1"], identity_source: "mapped:Key" }`. The file does hold `Key`; the app reads it as `Key_1`.

**The least change:**
1. Pass the file's names (`file_names`) into `admit_identity`.
2. In the arm that finds no field, look for the declared name among the file's own names.
3. If it is there, give a detail that says the file holds the column and names what the app reads it under. If it is not, keep today's detail.

- Same variant, same fields, same code; no wire shape changes. One string is needed.
- The open stays refused. By the yardstick a name the operator supplies is judged by the names the app shows.
- `check_geometry_column` already gives a detail of this kind, so there is a pattern to follow.
- The set-aside branch has the same fault. On N5-b it would say the file has no column named `id` to set aside, though the file holds one. The same names answer it; that is a second string. By reading; the probe did not run it.

# 7. Node 6 by itself

**Can the row number be asked for so that a file's column cannot take its place?** Not shown by anything in the tree.
- The product's statement reads `read_parquet(?, hive_partitioning = 0)` and selects `"file_row_number"`. With no option, that is DuckDB's virtual column, and by the probe a file's own column of that name wins over it.
- The pinned crate is `duckdb` 1.10505.0, which is DuckDB v1.5.5. It accepts `file_row_number = true` on `read_parquet`: `the_vendored_duckdb_exposes_file_row_number_on_read_parquet` (engine/tests/session_identity.rs) proves it on a file without such a column.
- What the option does on a file that has one is not in the tree. My recollection, not a reading, is that DuckDB refuses to bind there. If so, the option turns the fault into an error at the first stream, later and worse worded than a refusal at the open.
- `row_number() OVER ()` numbers rows as scanned, not as stored. ADR-016 Amendment 1 item 1 wants the physical ordinal, so I set it aside.

**What relies on it (by reading; `frontends/shell/src` unless said):**

| Use | With every id the same |
|---|---|
| Pick and inspect (`resolvePick`, `resolveClickPick`) | Right feature: row, anchor and bounds come from the batch row. Only the id is the shared one |
| Selection (`applySelectionMode`, workspace/selection.ts) | **Wrong.** Members are keyed by id. After A is selected, adding B changes nothing, toggling B removes A, and removing B removes A |
| Outline (`scanBatch`, canvas/highlightLayers.ts) | **Wrong.** Every feature with that id is outlined |
| Table | Filtered rows are right, with the shared id shown. The Selected rows show one row, the first selected |
| Zoom to selection | Goes to the first selected feature only |
| Map (`addBatch`, canvas/tileResidentSet.ts) | **Features missing.** A row whose id is already on the map from an earlier batch is dropped as a duplicate. The first batch passes whole; with all ids equal, every row of every later batch is dropped |
| Map status (`residencyStatusText`) | Can still say that all features in view are shown |
| Admitted filter (engine/src/predicate.rs) | Right rows: a filter chooses by column values. The ids are still shared |
| Export and publish (kernel/src/publish/mod.rs) | Not reachable: `is_session_ordinal()` is refused in preflight |
| LOD tiers (engine/src/lod.rs) | Refused for a session identity |
| Save | The session identity is never saved |

- The probe's file has ten rows in one batch, so it could not show the missing features. The first batch aims at 64 KiB (`FIRST_TARGET_BATCH_BYTES`), so an ordinary file soon exceeds it.
- With values that repeat only in part, the same things happen to the features that share an id.
- **For the advisor's grade:** the selection acts on the wrong feature, and the map leaves features out while its status can say otherwise.

# 8. What a reading cannot settle

| Question | The run |
|---|---|
| Are features missing from the map on node 6, and what does the status say? | The app on a file of several batches with a constant `file_row_number`; compare drawn and streamed counts |
| Does the selection act as read? | The same file: select A, add B, toggle B, look at the outline and the Selected rows |
| Does `file_row_number = true` give the ordinal, the file's column or an error on such a file? | An engine probe on N6-c's file, option on and off |
| Does `FILE_ROW_NUMBER` take the virtual column's place too? | The same probe with that spelling |
| What do text, negative or null columns of that name do? | The same probe with those three |
| Is the order of `parquet_kv_metadata` fixed? | Repeated reads of N1-a and N1-b. It proves no guarantee; a compare rule does not depend on it |
| Does DuckDB rename for any other cause, such as an empty name or a non-ASCII case pair? | A probe comparing `parquet_schema` with DESCRIBE over such files |
| Do common files carry two `geo` keys, repeated members or this column? | A footer-only count over the corpus files |
| What does the extra parse and walk cost at the open? | Timed opens, before and after, on the docs/08 datasets, p50 and p95, including a file with a long CRS definition |

# 9. Open points

1. **Node 1: when do two keys agree?** Default: when both parse to the same `GeoMeta`. The stricter choice is byte equality.
2. **A second `geo` key that does not parse.** Default: refuse, since it cannot be shown to agree.
3. **Node 2: which repeats count?** Default: members the engine reads, with unequal values; any other repeat opens.
4. **How to walk for repeats.** Default: a small scanner in geoparquet.rs. The other way needs `serde` as a direct dependency, which is a red line and not mine to choose.
5. **Repeated `license`, `attribution` and `redistribution` keys.** First wins, unsaid, and `redistribution` bears on what may be published. Default: its own node, graded by the advisor, not in piece 2 unless he says so.
6. **Node 6's grade,** on section 7. Default: he grades it again before piece 1 is placed. Piece 1 goes first either way.
7. **The shape of node 6's refusal.** Default: `IdentityUnusable` with column `file_row_number` and the candidate list, so the user keeps the way to declare a column. Its `identity_source` would be `session-ordinal:file_row_number`, a third value where SKP-V0 names two. It must not be `file:id`: the shell offers opening by row position on exactly that value. Is a new value a new literal? Default: the architect says. If it is, piece 1 takes the protocol place.
8. **Refuse every file with that column, or only those whose values are not the positions?** Default: every one, on the session tier. The other way reads the whole column at the open, which that tier promises not to do.
9. **N5-b, a file whose own `id` is read as `id_1`.** Default: leave the identity as it is, let piece 3 say the name, and let the advisor judge the session statement. Binding `id_1` as the file's own `id` would change ADR-016's rule.
10. **Piece 3 in one or two parts.** Default: one, since a member nobody shows ends no node.
11. **A bundle that carries a renamed column's shown name.** Default: outside piece 3, noted for KNOWN-LIMITATIONS.md.
12. **An item in KNOWN-LIMITATIONS.md before the fixes?** Default: yes for node 6 and for nodes 1 and 2, in words the advisor gives. Whether they are true of v0.1.0 or v0.2.0 is not read.
13. **The needed strings:** the refusal of two `geo` keys; of repeated members; of node 6; the two details of section 6; and the shown words for a file's own name, one per place in section 5. Default: the advisor rules who words them.
14. **Which runs come before a form?** Default: the engine probe of the row-number option (rows 3 to 5 of section 8) and the app run on several batches, before piece 1's form. The rest can be a form's own first step.

# 10. Every file read

At the reader's root unless said. Files read before my context was condensed are listed from my own notes of them.

**Whole**
- D:/wt-data/names-consult-1222/ADV-2026-12-22-05.md
- state/consults/2026-12-22-wrong-values-at-the-open-group-probe-tester-report.md
- state/consults/2026-12-22-wrong-values-at-the-open-group-probe-run-lines.txt
- state/consults/2026-12-16-wrong-values-at-the-open-group-lead-data-reading.md
- state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-19-the-wrong-values-reading-taken-the-yardstick-answered-on-2026-10-23-the-probe-goes-on.md
- docs/adr/ADR-016 (the identity ADR, with its amendments and notes)
- engine/src/identity.rs; engine/src/addressability.rs
- protocol/skp/src/v0/mod.rs
- frontends/shell/src: canvas/pick.ts, canvas/clickPick.ts, canvas/highlightLayers.ts, canvas/tileResidentSet.ts, canvas/tileIngest.ts, workspace/selection.ts, table/tableScope.ts, table/TableTab.tsx, table/tableSource.ts, feature/clickEffect.ts, feature/FeatureTab.tsx, feature/FeaturePanel.tsx, residency/residencyArm.ts, residency/residencyStatus.ts, attributes/projection.ts, command/fieldCompletion.ts, admission/describeSummaryText.ts, admission/RowPositionChoice.tsx, admission/candidateColumns.ts

**In part**
- engine/src/dataset.rs, stream.rs, predicate.rs, attributes.rs and geoparquet.rs (the parts the open and the stream use); engine/src/error.rs, lod.rs and lib.rs (searches)
- engine/Cargo.toml and Cargo.toml (searches); engine/README.md and kernel/README.md (the owner's index)
- engine/tests/session_identity.rs, covering_case_collision.rs, lod_tier_builder.rs; b1_projection_hostile_names.rs and text_id_set_aside_session_tier.rs (searches)
- kernel/src/skp.rs, kernel/src/publish/mod.rs; kernel/tests (searches)
- protocol/skp/src/v0/commands.rs; protocol/skp/SKP-V0.md (search)
- governance/PLAN.yaml (the nodes named and their neighbours); governance/AUTONOMY.md (§21)
- governance/forms/engine/COVERING-VALUE-FAULT-ROWS-LEFT-OUT-OF-A-QUERY-WITH-AN-AREA-FULL-PREREGISTRATION.md (all but lines 331 to 551)
- KNOWN-LIMITATIONS.md (items 3, 44, 53, 85 and 104, and the heads of the others)
- docs/05_Data_Engine.md, docs/04_AI_and_MCP.md and ADR-034 (searches)
- state/consults/2026-12-22-wrong-values-at-the-open-group-probe-test-file-as-run.rs.txt (N6-b, N6-c and N6-d)
- state/consults/2026-10-23-engine-column-name-case-siblings-lead-data-check.md (its last third)
- frontends/shell/src: admission/AdmissionPanel.tsx, admission/DescribeSummary.tsx, residency/candidateArmSession.ts, canvas/tileGridConstants.ts, canvas/decodeBatch.ts (searches)
- Searches by name over state/consults, engine, kernel and the shell for `file_row_number`

Departures from the brief:
- The covering-value form was not read whole, and today's trial report was not read. "Shares no line" rests on the form's file list and design as I read them, not on later changes the trial may bring.
- docs/04, docs/05 and ADR-034 were searched, not read through. In what the searches showed, docs/04 and docs/05 say nothing on the open's statements of names. ADR-034 gives a refusal's shape (`engine.geo_metadata`) and the pattern of carrying a declared fact beside the engine's own.
- The shell was read by code, not by name only, because item 7 could not be answered otherwise.
- My context was condensed once during the work. I checked the load-bearing lines again in the reader afterwards (`geo_from_kv`, `admit_identity`, `GeoMeta::parse`, `addBatch`, `column_u64`, the publish check). The selection and outline readings stand on my notes.
- I have no clock, so I cannot state the time used against the 150 minutes.

REPORT PATH: state/consults/2026-12-22-the-open-chooses-among-a-files-declarations-and-names-the-file-does-not-hold-lead-data-consult.md

No hook and no permission check refused a call; the Read tool twice declined a read over its own size limit, and I narrowed and read again as the brief's long-output rule says: the second, on KNOWN-LIMITATIONS.md, whole: "File content (40400 tokens) exceeds maximum allowed tokens (25000). Use offset and limit parameters to read specific portions of the file, or search for specific content instead of reading the whole file. Even with allow_large, this is more than fits in the context you have left this turn (other large reads in the same turn share that room)."; the first, on governance/PLAN.yaml, was the same limit at 32791 tokens, and I no longer hold its full text to quote; one search also named a docs/04 file that does not exist, and I found the right name and searched that.

---

*Custodian's filing note (2026-12-22): lead-data's consult for ADV-2026-12-22-05 item 9, whole as it arrived, its lines without the two-space indent the message frame adds (27776 bytes, sha256 17d00c2cc5d8fd4f7558decde6c46f40008920b46965c99ad3c499e2a38f68cc). A draft for the advisor: nothing is built, and nothing is decided, before the ruling. By reading alone, at eb2f17cd; what it says of the map and of the selection on a file with its own row-number column was not run.*
