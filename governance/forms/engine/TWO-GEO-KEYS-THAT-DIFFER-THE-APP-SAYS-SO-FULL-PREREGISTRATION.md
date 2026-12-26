# A file with two `geo` keys that differ opens on the first, and the app says so: full preregistration

Path: governance/forms/engine/TWO-GEO-KEYS-THAT-DIFFER-THE-APP-SAYS-SO-FULL-PREREGISTRATION.md

- **Authority:** PLAN node `two-geo-keys-that-differ-open-on-the-first-and-the-app-says-so`; ADV-2026-12-22-51 items 1, 5 and 6; ADV-2026-12-23-03; ADV-2026-12-23-08, by which the piece is built to its first cut, with no notice at the open; ADV-2026-12-23-11 items 4 to 9, which fences S-6, S-8 and S-9; S2.
- **Drafted by** lead-data on the custodian's brief, by reading at main 2c073e923c77fef36affc1c885a2d9563a6e3602.
- **Committed before any code.** Append-only once committed. An amendment made after any outcome was seen says so in its first line.
- **Full form:** the piece adds a member to the wire (`governance/AUTONOMY.md` §21a) and exceeds §21c.

## §0. Disclosure

**Sources**
- The paper: state/consults/2026-12-22-a-file-that-declares-its-geometry-twice-refuse-or-open-and-say-so-lead-data-paper.md. This piece is its way B, narrowed.
- The run: state/consults/2026-12-22-a-file-duckdb-writes-with-the-users-own-geo-key-one-engine-run-tester-report.md, cases D0 to D5.
- The two form gates of names piece 2, their joined list (part 6) and the narrow read of it (topics 2, 3 and 9).
- The compare in the overruled draft of names piece 2, sections 2.2 and 2.5, taken up again here.
- The reuse lookup the custodian ran, in the records folder of this piece as `reuse.txt`. For "geoparquet metadata" it names malformed-input files (parquet-testing, ADOPT, among others). For "footer key value metadata", "geo key" and "notice on open" it records no prior art. Nothing is copied from another project.

**Known from runs**
- D1: DuckDB 1.5.5, given a user's own `geo` key in `KV_METADATA`, wrote two keys, the user's first. The engine opened on the user's key.
- D5: with `GEOPARQUET_VERSION 'NONE'` only the user's key was written, and the file opened.
- The first key was taken at every read of the runs.

**Not known**
- Whether a tool passes old footer keys on and appends its own. It is possible and not confirmed. In such a file the first key could be the stale one.
- Whether DuckDB's own key carries a `crs` when the column's type has one. The run did not show it.

**Hypotheses**
- H1. The Parquet writer in the engine's build writes two entries of one name in the given order. Discriminator: E1's first run.
- H2. A key with no value reaches the engine as an empty value. By reading `ReadRow`. Discriminator: E5.

No measurement is made, so the drive confound does not arise.

## §1. What this form may and may not claim

**May claim**
- C1. Of several `geo` keys in one file, the engine takes the first in the file's order.
- C2. Where another key differs in a fact the engine reads, or cannot be used, `describe` says so and so does the window.
- C3. But for what 2.5 adds to the window and 2.4 to the reply, what the app shows, draws and publishes of such a file is what it was before.
- C4. An ordinary file gives nothing to see. Its reply has one more member, `null`.

**May not claim**
- Which key is right.
- Anything about speed.
- That a reader other than the bundled one takes the first.
- That the second key was checked against the data.
- That keys about which nothing is said are the same text.
- Anything about the release branch.

**Falsifier:** a file in which a later `geo` key is taken; or one that opens, for which 2.3 names one of the seven facts of 2.4 or `some_unusable`, and `describe` carries `null`; or one with a single `geo` key for which the app says anything.

ADR-015 needs a note (2.2). ADR-016, ADR-032 and ADR-034 Decision 3 are cited and none changes. The strings are the advisor's.

## §2. The change

### 2.1 The order of the keys

The chain for one file, in the bundled DuckDB 1.5.5:

| Step | Symbol | What it does |
|---|---|---|
| 1 | `FileMetaData::read` (third_party/parquet/parquet_types.cpp) | reads the footer's key-value list entry by entry into a list, by index from 0 |
| 2 | `LoadMetadata`, `ParquetReader::GetFileMetadata` (extension/parquet) | hand that object on. A cached object is the same object |
| 3 | `ParquetKeyValueMetadataProcessor::TotalRowCount`, `ReadRow` | the row count is the list's size; row n is entry n |
| 4 | `ParquetMetaDataOperator::Function`, `ParquetMetadataLocalState` | the row index only grows. When a chunk is full, the next call goes on from it |
| 5 | `ParquetMetadataGlobalState` | at most one thread unless several files were found |
| 6 | `Pipeline::ScheduleParallel`, `LaunchScanTasks` | with one thread allowed, one sequential task |
| 7 | `PhysicalResultCollector::GetResultCollector`, `PhysicalPlanGenerator::UseBatchIndex`, `BatchedDataCollection::Append` | the source keeps insertion order (`order_preservation_type`). With several threads `PhysicalBatchCollector` collects, since the function gives partition data: one file is one batch, appended as its chunks come. With one thread `PhysicalMaterializedCollector` appends them, not in parallel |
| 8 | duckdb-rs `Statement::query_map`, `RawStatement::execute` | a materialized result, read in order |
| 9 | `read_kv_metadata`, `geo_from_kv` (engine/src/dataset.rs) | collect all rows, then return at the first key named `geo` |

| State | Result |
|---|---|
| One thread or several | one task reads the one file. `CONFIGURE_SQL` changes no setting of order |
| More keys than one chunk | step 4 keeps the order |
| A cancelled or failed read | the collect returns an error, and no part of a list is used. This read is not bound to the cancel token |

**So the app may say "the first".** Two bounds:
- It holds for one file. `partitioned_source_detail` refuses a path that holds `*` or `?` before anything is read, on every system, and `duckdb_literal_path` escapes `[` and `]`. So no pattern reaches this read.
- It holds for this version. A later DuckDB could split one file's keys among tasks, allow more threads for one file, sort, drop repeated names or change the collector. E1 goes red where such a change moves the first key of its files in that run. A race could leave it green, so 2.1 is read again at every change of DuckDB's version.

No order clause is added. The function gives no row number to order by.

### 2.2 ADR-015

Decision 6 reads: "No guessing, no default, no fallback, at any point." Amendment 1 item 4 reads this as forbidding an "engine-invented" default and allows a format's own rule that is pinned in the tree.

**The letter is not kept.**
- That the first of two keys counts is no pinned format rule. It is the engine's rule. Saying so makes it visible; it does not make it the format's.
- **Decision 3** allows an assertion "only for a file that declares none". With no CRS in the first key and one in the second, an assertion is admitted over a file that declares one.
- **Decision 4, and the yes/yes row of the table,** refuse an assertion over a file that declares a CRS. In that same file it is admitted.
- **Decision 2 and Amendment 1 item 3:** in such a file the format's default, or the refusal, is applied although the other key declares a CRS.

All of this is so today. This piece does not create it.

**The text that is needed:** an appended note to ADR-015. Its words are fenced in ADV-2026-12-23-11 item 5 (S-9): 1446 bytes, sha256 483a3370748e5e148fec4f8c91233ef4bec34a0f6e52b97e82838293d332c3d6. It is appended in this piece's own pull request. Its purpose:
1. In Decisions 1 to 4 and in Amendment 1, "the file declares" means what the first `geo` key in the file's order declares.
2. This is a declared rule of the engine, not a rule of the format and not a finding that the first is right.
3. It is allowed only because a difference in a fact the engine reads, or a key it cannot use, is recorded at the open and shown to the user. A difference in what the engine does not read is not recorded (L1).
4. No fallback: a first key that cannot be used is refused, and the second is never taken in its place.

### 2.3 The rule in one table

"The first" is taken in every row that opens. "Opens" means: as the file with the first key alone does. Where that is refused for another reason (an assertion that conflicts, no CRS, the schema, the box, the identity), there is no reply and nothing is said of the other key. "Today" is always silence, except in rows 17 and 18. **R** is the row in the summary. "Names" are the entries of `differs_in`.

| # | The other key, against the first | Outcome | The app says | `describe` carries |
|---|---|---|---|---|
| 1 | there is none (an ordinary file) | opens | nothing | `null` |
| 2 | the same bytes | opens | nothing | `null` |
| 3 | the same facts in other text: member order, white space, escapes | opens | nothing | `null` |
| 4 | `version` | opens | R | `version` |
| 5 | `primary_column` | opens | R | `primary_column`, and each name in which the two columns differ |
| 6 | `encoding`, also `WKB` against `wkb` | opens | R | `encoding` |
| 7 | `crs`, another definition. The definition's text is compared, so one number written another way inside it (`1` against `1.0`) counts; inside `bbox` it does not | opens | R | `crs` |
| 8 | `crs: null` against no `crs` | as the first alone does | R | `crs` |
| 9 | `geometry_types`, other names | opens | R | `geometry_types` |
| 10 | `geometry_types` in another order or letter case, or empty against none | opens | R | `geometry_types` |
| 11 | `bbox` | opens | R | `bbox` |
| 12 | `covering`, its `bbox` paths | opens | R | `covering` |
| 13 | only a member the engine does not read (`edges`, `epoch`, `orientation`, z values, another column's entry, another covering kind), or values it takes for the same absence: two `crs` that are neither an object nor absent, or a `bbox` it cannot read against none | opens | nothing | `null` |
| 14 | is no JSON, has no value, is not UTF-8, lacks a member the engine needs (also with an empty `columns`), or has a `crs` whose axis order the engine cannot read | opens | R | `some_unusable` |
| 15 | is read, but would not open a file by itself: another encoding, a type the engine does not read, no CRS, a geometry column the file does not hold | opens | as rows 4 to 12 | as rows 4 to 12 |
| 16 | repeats a member with unequal values, the first does not | opens | R | `some_unusable` |
| 17 | is sound, the first repeats a member | refused, by names piece 2 | the refusal | no reply |
| 18 | is sound, the first cannot be used | refused | today's words, for the first key | no reply |
| 19 | there are two or more others | opens | what the rows above give for all of them together: nothing, or R | `null`, or one list for all, with `keys` the number of all `geo` keys |
| 20 | declares a `crs`, the first none, and the user gave a CRS | opens on the user's CRS | R | `crs` |

### 2.4 What is compared, and the wire

**The compare**
- It works on the engine's own values, two `GeoMeta`, member by member. The pattern names all eight fields, so a new field does not compile until it is judged.
- The eight fields give seven names. `crs_key` and the definition text of `declared_crs` count together as `crs`.
- A value whose bytes equal the first's is skipped. Any other is parsed once.
- Values are compared as stored, without weighing what a difference means.
- `CoveringBbox` gains `PartialEq`.
- **Where `primary_column` differs,** the other names compare each key's own column. The fourth line of the row says that such a difference can be one between two columns (S-6).
- A fault in another key never becomes an error of the open.

**The engine.** `open_inner` makes the record right after `GeoMeta::parse` has accepted the first key. It stands on `Dataset` as `Option<OtherGeoKeys>`, with one accessor, `other_geo_keys`. Its product caller is `describe_dataset`.

**The member.** `describe`'s `source` gains `other_geo_keys`, always present:

```
other_geo_keys: null | { keys: u32, differs_in: [name], some_unusable: bool }
name: "version" | "primary_column" | "encoding" | "geometry_types" | "crs" | "covering" | "bbox"
```

- `null` where there is nothing to tell. Otherwise `differs_in` is not empty, or `some_unusable` is true.
- `keys` is the number of `geo` keys in the file. `differs_in` holds each name at most once, in the order above, over all other keys that can be read.
- **It never carries** a text from the file: no metadata text, no column name, no CRS and no parse fault of another key.
- **Its bound** follows from that: at most 135 bytes as compact JSON.
- The name is a closed type on both sides. In Rust an unknown one is refused at deserialize; in TypeScript the type is checked at build only. A later name takes a new literal, as any field does.
- In TypeScript the member is optional, as `candidate_columns` is, so describe values built by hand in tests stay as they are.

**The literal.** The new reply member needs a new one. This form names no number (ADV-2026-12-22-29 item 2). The piece takes the next one free when it last takes main in. Literal, fixtures and types move in one commit.

**With piece 3: neither the literal nor the shape is shared.**
- One is a fact of the file, the other of a column. A common shape would have no meaning of its own.
- Sharing the literal binds two merges together, or puts a member on main that nothing fills.
- Piece 3 waits for piece P-A of the covering fix (ADV-2026-12-23-02 item 9); this one waits for piece 3 and for the whole of the covering fix.

| Order | Cost |
|---|---|
| Piece 3 first, then this | one more literal round, about 272 lines over 21 files by piece 1's count |
| This first, then piece 3 | the same round, and piece 3 waits for the covering fix |
| Both in one merge | saves the round; one gate reads two features |

### 2.5 The shell

**The row** stands in `DescribeSummary`, in the Source section, after the geometry rows, for as long as the file is open. It stands for every difference 2.3 names, also for `version` or `bbox` alone.

**No notice is raised at the open** (L6). The only known writer of such a file, DuckDB, puts the user's own key first, so a notice would come at every open of a file that is read by the key its user gave. What would bring the notice back is an ordinary writer found that leaves a stale key first.

| Place | What is met |
|---|---|
| 1. A direct open, a reopen of a project, a Recover that opens the file | the row |
| 2. A Recover onto the open already shown | nothing is opened; the row stands |
| 3. Another file opened after it | the summary is the new file's |

- **Screen reader:** the row is ordinary text and is not announced.
- **Left out:** a refused open, the publish dialog, and the project file with the recovery offer's list.

### 2.6 The strings

S-7 is fenced in ADV-2026-12-23-08; S-6, S-8 and S-9 are fenced in ADV-2026-12-23-11 (items 4, 7 and 5). {names} uses S-7, in the order of 2.4, parted by a comma and a space. The row shows no text of the file, so nothing goes through `shownText`. S-1 to S-5 were the notice's words and fell with it.

| | Text |
|---|---|
| S-6 | The row, its label and its sentences: six lines, 341 bytes, sha256 b67f1aaa2fdf4d32d1202198f5a47d0fac2e5e00d6e0467d9e5ff33f4641ddf4, below |
| S-7 | The seven names: seven lines, 198 bytes, sha256 da118fa39f29e69ad8699b4e7027ef3a3ef1b5022182bc13a6d4829477e27dd2, below |
| S-8 | The sentences in KNOWN-LIMITATIONS (§10) |
| S-9 | The note to ADR-015 (2.2) |

S-6:
```
geo keys in the file
{n}; the app uses the first one.
What differs from it in at least one other key: {names}.
The keys do not all name the same geometry column, so a difference listed after it can be one between two columns.
At least one other key cannot be used by the app.
The first key gives no CRS the app can use; another may give one.
```
Line 1 is the label. **When each line stands:** line 2 always; line 3 where at least one name is listed; line 4 where `primary_column` is listed and a name stands after it; line 5 where `some_unusable` is true; line 6 where `crs` is listed and the source of the CRS is not the file. Lines 2 to 6 stand in this order in one text, parted by one space.

S-7, the member before the colon and the name shown after it:
```
version: format version
primary_column: geometry column
encoding: geometry encoding
geometry_types: geometry types
crs: CRS
covering: columns that hold each row's box
bbox: box around the whole file
```

**Clause check:** the table in the architect's form gate, its topic 8, for lines 1, 2, 3, 5 and 6 and for S-7; the reviewer's form gate for line 4, whose sentence is the reviewer's; the narrow read for every state in which several lines stand together. Each build gate says of every clause of the fences true or not.

These are the shell's words. The engine gives a record and no advice. No engine message changes.

### 2.7 What stays silent

- **A published bundle and what a publish sends** (ADV-2026-12-22-51 item 6). The bundle carries the first key's facts and says nothing of the second. No line under `kernel/src/publish`, in `publish-bundle.rs` or in the export dialog changes.
- **`covering_of` in `engine/src/layout.rs`,** test support, takes the first key. Its node is `the-layout-reader-takes-the-first-of-two-geo-keys`.
- **`slice-host`'s own print** (`kernel/src/main.rs`).

### 2.8 The human's three rules (his message of 2026-12-17, item 5; ADV-2026-12-17-39 item 4)

1. *An operation says which records it will use:* not touched. The piece adds no operation on records.
2. *Scrolling never changes a control that is not open:* kept. The row holds no value control, and no scroll handler is added.
3. *Opening a tool never moves the map:* not touched. No tool is added.

Platform section: no OS-dependent feature. None.

## §3. Fixtures and predicted outcomes

**New support:** `write_with_geo_keys` in `engine/src/fixture.rs`, behind the `fixture` feature, which is in no shipped build.
- It takes the path, the `geo` values in order (each a text or no value) and a number of other footer keys to put between them.
- The file has ten rows: `id`, `geometry`, `geom_far`, `bbox`, `bbox_far`, in EPSG:2056.
- `ArrowWriter` writes it directly. No DuckDB copy is made, since `rewrite` in `layout.rs` names every footer key in one struct and would, by reading, be refused for two of one name.

| File | Made with | Predicted |
|---|---|---|
| F1a, F1b | keys A and B with 3,000 other keys between them, in both orders | the first is taken in each |
| F2 | one file for each of the seven facts | its name alone |
| F3 | rows 2, 3 and 13 | `null` |
| F4 | rows 8, 10 and 20. In rows 8 and 20 the open is given a CRS by the caller, since the first key alone is refused for this file | `crs`; `geometry_types`; `crs` |
| F5 | row 14's kinds that a text can hold, a second key with no value (H2), and row 16 | `some_unusable` |
| F6 | a first key that is no JSON, a sound second | refused, today's words |
| F7 | three keys: one differs in `crs`, one in `version` | `version`, `crs`; `keys` 3 |
| F8 | other `primary_column`, `covering` and `bbox` | those three names |
| F9 | F1a's keys, and the first key alone | equal: column, CRS, version, types, covering, encoding, admission record and rows. The path and the source descriptor differ, since the files do |
| W | row 7 | for the walkthrough |

A value that is not UTF-8 cannot be made by the writer. It is unit test U1. No corpus file is read.

## §4. Tests and mutations

Every outcome here is a PREDICTION. "Red" and "green" speak of the base with the fixture function added. "No" means that the test does not compile there, since the accessor is new.

**Engine,** `engine/tests/two_geo_keys_that_differ.rs`, through the public open

| | Test | Asserts | Base | Mutation |
|---|---|---|---|---|
| E1 | `the_first_geo_key_in_the_file_is_taken_across_more_than_one_chunk` | F1a, F1b: column, version and CRS of the first | green | M1: `geo_from_kv` returns the last. M2: `ORDER BY value` in `read_kv_metadata`; red for one of the two files |
| E2 | `each_fact_that_differs_is_named_alone` | F2 | no | M3: `bbox` left out of the compare |
| E3 | `keys_that_say_the_same_give_no_record` | F3: `None` | no | M4: texts compared in place of facts |
| E4 | `an_absent_crs_and_a_null_crs_differ_and_so_do_order_and_case_of_types` | F4 | no | M5: `crs_key` left out |
| E5 | `another_key_that_cannot_be_used_is_told_and_the_file_opens` | F5 | no | M6: the parse fault of another key returned with `?` |
| E6 | `a_first_key_that_cannot_be_used_is_refused_beside_a_sound_second` | F6: the whole message | green | M7: go on to the next key |
| E7 | `three_keys_give_one_list_in_the_fixed_order` | F7 | no | M8: stop after the second key |
| E8 | `with_different_primary_columns_each_keys_own_column_is_compared` | F8 | no | M9: return at once when `primary_column` differs |
| E9 | `the_other_key_changes_nothing_else_of_the_open` | F9: accessors, and the rows of one area query | green | M10: `covering` taken from the last key |
| U1 | `a_geo_value_that_is_not_utf8_beside_a_sound_first_is_unusable`, unit, `dataset.rs` | the record from given pairs | no | M11: such a value is skipped |

**Kernel,** `kernel/tests/two_geo_keys_skp.rs`

| | Test | Asserts | Base | Mutation |
|---|---|---|---|---|
| K1 | `describe_of_two_keys_carries_the_fixtures_member_and_no_text_of_the_second` | on a file that differs in all seven facts, the member as JSON equals the one in the shared fixture, all seven names in their order; the second key's CRS code is nowhere in the reply | red | M12: `None` in `describe_dataset` |
| K2 | `describe_of_an_ordinary_file_carries_a_present_null` | rows 1 and 2 | red | M13: `skip_serializing_if` on the member |

**Protocol,** `protocol/skp/tests/fixtures.rs`

| | Test | Asserts | Base | Mutation |
|---|---|---|---|---|
| P1 | `describe_fixtures_carry_other_geo_keys_and_an_unknown_name_is_refused` | every describe fixture holds the key; the new one, `v0-describe-response-geo-keys-differ.json`, round-trips | red | M14: the name typed as `String` |

**Shell**

| | Test, file | Asserts | Mutation |
|---|---|---|---|
| S-T3 | the row and its words, `DescribeSummary.test.tsx` and `describeSummaryText.test.ts` | the row with the new fixture; none with `null` or no member. The words, each whole: names alone; an unusable key alone; both; line 4 where the geometry column is listed with a name after it, and its absence where it is listed alone and where only `version` is listed with it; and the sentence on the CRS for each of the two sources that are not the file, and its absence where the file gives it and where `crs` is not listed | M17: the row always |
| S-T10 | the exact keys, `skp/__tests__/fixtures.test.ts` | `source`'s three keys in every describe fixture | M24: the member renamed in one fixture |

On the base both are red or do not compile.

**The seam.** K1 makes the reply from a real file and holds it against the fixture. S-T3 and S-T10 read the same fixture. No side is written to an imagined shape.

**Existing tests that change, by search:** the key list of `source` in `fixtures.test.ts`; the describe fixtures; the files that carry the literal. The other shell tests with a describe value of their own do not change.

**End to end in the app:** no case, by default. One walkthrough row with a blank result lets the human see the row. Its file W comes from a new generator in `kernel/tests/manual_walkthrough_fixtures.rs`.

## §5. Predictions, unchanged, invalidators, falsification

**Predictions**
- P1. E1 is green on the base in both orders.
- P2. No existing engine test changes its result.
- P3. No byte of a bundle made from any existing fixture changes.

**Declared unchanged:** which key is taken; every refusal and its words; the envelope and every batch; the row filter; identity; the project file and the session record; every bundle and publish request; every SKP command and code; the data plane; `capabilities/`.

**Invalidators, each stops the piece**
- I-1. E1 is red on the base: then "the first" may not be said, and the form goes back.
- I-2. H1 is false: the files cannot be made this way.
- I-3. DuckDB's version changes before the merge: 2.1 is read again.
- I-4. Names piece 2 merges with another rule than "a repeat in the key taken is refused".
- I-5. The advisor's text for ADR-015 allows less than 2.3 does.

**Falsification:** the falsifier in §1.

## §6. Instruments

Every quantity is an assertion: names, counts, texts, and rows of one query. No measurement is made and no row of docs/08 changes.

**Cost, stated and not measured**
- An ordinary file: no added parse, statement or read. One more pass over the footer keys already in memory, and one `null` on the wire.
- A file with more keys: one more parse for each `geo` value whose bytes differ from the first's. No query and no read of the file. The parses together are linear in the footer's own text, but for the walk that names piece 2 adds, which that form bounds. They do not poll the cancel token, as today's one parse does not.
- No timed run is owed, because the piece makes no claim about speed.

## §7. Declared values and ceilings

No new constant bounds a quantity. The list of names is closed at seven.

| Product | Lines | Tests and support | Lines |
|---|---|---|---|
| `engine/src/geoparquet.rs` | 75 | `engine/src/fixture.rs` | 75 |
| `engine/src/dataset.rs` | 40 | `engine/tests/two_geo_keys_that_differ.rs` (new) | 500 |
| `engine/src/lib.rs` | 2 | U1, in `dataset.rs` | 20 |
| `kernel/src/skp.rs` | 30 | `kernel/tests/two_geo_keys_skp.rs` (new) | 115 |
| `protocol/skp/src/v0/commands.rs` | 45 | `kernel/tests/manual_walkthrough_fixtures.rs` | 25 |
| shell `skp/types.ts` | 18 | `protocol/skp/tests/fixtures.rs` | 35 |
| shell `admission/describeSummaryText.ts` | 45 | describe fixtures: one new, four changed | 49 |
| shell `admission/DescribeSummary.tsx` | 10 | `describeSummaryText.test.ts`, `DescribeSummary.test.tsx` | 70 |
| | | `skp/__tests__/fixtures.test.ts` | 25 |
| **8 files** | **265** | **13 files** | **914** |

- **Documents, 6 files, 76 lines:** `SKP-V0.md` 40, KNOWN-LIMITATIONS 12, ADR-015 12, `engine/README.md` 4, `kernel/README.md` 2, the walkthrough 6.
- **The literal beyond these files:** at most 25 files and 272 lines, mechanical.
- **Total: 1,527 lines, at most 52 files.** The count is insertions plus deletions, without this form.
- Engine test files of this kind hold 40 to 73 lines a test. Nine at about 55 give the 500.
- The describe fixtures are counted as they stand at 2c073e92. If an earlier piece adds one, it gains the member too, one line each.

**One gate can read it in two commits:** engine with its tests; then wire, literal, kernel, the summary row and the documents.

**Runs**

| Run | When | Stop |
|---|---|---|
| R1: E1 on the base, with the fixture function; the test file then holds E1, E6 and E9 alone, so that it compiles | before any product code | red: I-1 |
| R2: `cargo test` for engine, protocol and kernel | before each gate | any red |
| R3: the shell's typecheck, tests and build | before each gate | any red |
| R4: each mutation once; its changed line and every test that turned red in the report | before the gates | a mutation whose named test stays green |
| R5: `verify-cites`, `verify-quotes`, `verify-test-claims`, `verify-mutation` | before the gates | any fault |

Each run's brief sets a time limit and a bound on its log. If the build passes 1,527 lines or needs a file not listed here, it stops and goes to the advisor.

## §8. Block on sight

1. A `geo` key other than the first in the file's order is taken in any case.
2. A file that opened on the base is refused, or the other way round.
3. A text of another key crosses the wire: its metadata, a column name, a CRS or a parse fault.
4. The member is left out where there is nothing to tell.
5. A line changes under `kernel/src/publish`, `protocol/data-plane/`, `capabilities/`, or in `publish-bundle.rs`.
6. A shown text says which key is right, or that the keys differ in nothing else.
7. A string differs from the advisor's fence.
8. The row stands for an ordinary file.
9. A difference is decided by comparing two texts of metadata.
10. The words "the first" ship while E1 is not green at the head.
11. The note to ADR-015 is missing from the merge.
12. A number for the literal stands in this form.

## §9. Gates

- **Form gates:** architect and reviewer. Each answers the four questions of ADV-2026-12-22-51 item 5 and says of the three posture matters whether the piece changes them. Where one finds a change or cannot say, the piece goes to the human.
- **Then the advisor's ruling:** done, ADV-2026-12-23-08, with one narrow read of the reviewer before this form's one commit. ADV-2026-12-23-11 fences S-8 from that read, and S-6 and S-9 again.
- **Build gates:** both, on the whole diff, each clause of the strings and the note named true or not.
- **Operator:** the one walkthrough row, with a blank result, in the next sitting.

**Posture, the drafter's reading**
- (a) **docs/09: changes nothing.** Metadata stays untrusted input. The new member carries only the engine's own words and a count. Nothing reaches SQL, the network or a file.
- (b) **How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.** No ticket, token, origin or frame.
- (c) **What the page may call, its commands and `capabilities/`: changes nothing.** `describe` keeps its request; its reply gains a member. `default.json` is untouched.

**Principles**
- docs/01 principle 8, no black boxes, is what this serves. The note in 2.2 settles where "CRS is a type" meets two declarations.
- docs/02 and docs/10: the engine decides, the kernel passes it on, the shell words it. Nothing bulky is on the control plane.
- ADR-006: an open is no undoable operation and no class changes.
- ADR-032 and ADR-016: axis order and identity are established from what the open takes, as before.
- ADR-034 Decision 3: `declared_types` stays the first key's declaration.

## §10. Order, limits and records

**Order**
- After names piece 2: E5's repeated member needs its scanner. After the covering fix, by ruling.
- After piece 3 (ADV-2026-12-23-03 item 6, ADV-2026-12-23-08 item 9). Neither needs the other by content.
- Never at the last main-in together with another piece that takes a literal.

| Shares files with | Which |
|---|---|
| Several features under the pointer | KNOWN-LIMITATIONS, the walkthrough |
| The line width | `types.ts`, the literal's files, KNOWN-LIMITATIONS, the walkthrough |
| Piece 3 | the describe reply, `skp.rs`, `types.ts`, the describe fixtures, the literal's files, KNOWN-LIMITATIONS |
| Covering fix, P-A and P-B | `skp.rs`, `types.ts`, the literal's files, both READMEs, KNOWN-LIMITATIONS |

**Limits**
- L1. Nothing is said of a difference the engine does not read, such as `edges` or `epoch`, or of two forms it reads alike (row 13).
- L2. The app does not show what the other key says, nor which key is right.
- L3. A file whose first key cannot be used is refused in today's words, which do not mention a sound second. Where the first gives no usable CRS and none is asserted, today's refusal says that the file declares none, although the second key may. The user is asked for a CRS at that point without knowing it. Its node is `a-refusal-says-the-file-declares-no-crs-while-its-second-geo-key-does`, graded S2 and placed straight behind this piece (ADV-2026-12-23-08 item 7). After an open that a CRS typed there allowed, line 6 of the row says that another key may give one, where `crs` is listed. Where the key that gives one cannot be used, line 5 says only that.
- L4. A file written again with one key can meet another refusal. If a project recorded a CRS the user gave and the new key declares one, its reopen is refused as `engine.crs_assertion_conflict`.
- L5. With three keys the list does not say which key differs in what.
- L6. No notice is raised at the open. A user who does not look at the Source section is not told.
- L7. A published bundle says nothing of the second key.
- L8. No test runs the packaged app or a file made by a program other than the test writer. The run's D1 is the one such file.
- L9. Where one tool passed an old key on and put its own after it, the first can be the stale one. The app says only that they differ.
- L10. A file name with `*` or `?`, possible outside Windows, is refused at the open today (`partitioned_source_detail`) and stays so.
- L11. The batches and their envelope carry no mark of the difference, and nothing is written to a log. A client that reads the stream without `describe` is not told.
- L12. Closed by line 4 of the row (ADV-2026-12-23-08 item 3).
- L13. A difference in letter case alone, or in the order of the geometry types, is named like any other (rows 6 and 10), also where the engine reads both forms alike: the encoding, the geometry types and the column names in `covering`.

**Documents that become untrue**
1. **`KNOWN-LIMITATIONS.md`,** the item names piece 2 adds. Three of its statements on two keys fall: that nothing says a file is read by one of them; that nothing is shown of the second even where they differ; that the change leaves this as it was. What replaces them is S-8, the advisor's fence (ADV-2026-12-23-11 item 7: 2899 bytes, sha256 3ccfd9bb41355e4cbc30293025992a7b63b9ac16f85d1836da959a7921853a9c, no line break at its end), whole, under that item's number; it calls the place where the row stands by the name the app shows for it. It says, as a purpose:
   - such a file opens on the first, and the row names what differs in something the app reads, or says that a key cannot be used;
   - a difference in `edges` or `epoch` is not told;
   - a bundle carries the first key's facts and says nothing of the second;
   - how DuckDB comes to write such a file, and the option that leaves one key, both stay.

   By piece 2's form the item's words are the advisor's, not the human's. Item 44 stays word for word; it is the human's wording and stays true, since `edges` and `epoch` are still not read.
2. **`protocol/skp/SKP-V0.md`,** the `source` line of the `describe` block, with a dated entry in section 8.

Both owners' indexes gain pointers only.

**Any discharge** in the closing amendment names its test or line. That amendment holds references and hashes: commits, gate reports, R1's output, the literal taken, the numstat.

## §11. Amendments

None.

### Amendment 1, 2026-12-23 (class 1, before any code): the order

This piece no longer waits for the covering fix. ADV-2026-12-23-40 (`state/directives/2026-12-23-advisor-ruling-adv-2026-12-23-40-the-order-of-the-protocol-pieces.md`) puts it straight behind piece 3 of the names group, and the covering fix, P-A with P-B, after it. The sentence of this form that it waits for the whole of the covering fix, and the row of its table of other pieces, are superseded on that point alone. It is built from main after piece 3 has merged, and its section on the code is read again there before the build starts. A request type or a file that P-A's range also changes is named in the worker's report.

### Amendment 2, 2026-12-24 (the closing amendment; pull request 481 at `960f3f02c9e654650c16637d4494c17e155b11d1`)

References and hashes only. The piece's text is not changed by this amendment.

**Commits.** The build: 33ec50166, efc3374ec, d026bdbe9, 344a1fc2a, 938818949, 35c3108a8. The repair after both build gates: d40b943f3 and 09eaa10cf. Main taken in at ed77f4345 by 6731cf8a2, one word of a test comment at aa28f23c0, and main taken in at 83bf0bba0 by the head. The merge keeps them all: rows of two module READMEs name d40b943f3.

**Gate records,** all in `state/consults/gates/`, each name beginning `2026-12-24-two-geo-keys-that-differ-the-app-says-so-`:
- `build-gate-architect.md` and `build-gate-reviewer.md`, both FAIL at 35c3108a8;
- `the-repair-narrow-read-architect.md` and `the-repair-narrow-read-reviewer.md`, both PASS WITH NOTES at 09eaa10cf, which close them (ADV-2026-12-24-23 item 6);
- `main-taken-in-twice-narrow-read-reviewer.md`, PASS WITH NOTES at the head.

**R1's output:** `build-worker-report.md` in the same place, its run R1: E1, E6 and E9 green on the base. **The literal taken:** skp/0.21, main's being skp/0.20. **The limitation item's number:** 108, as main has it. **The walkthrough's Part:** AN, 2040 bytes, sha256 9c1c2de2b60cf009293ae39f398c252f58a4d902e15a2f3b0fcc83f41345ecf4 (ADV-2026-12-24-23 item 8).

**Class 8, budget overrun, §7 not edited.** At the head against main at 83bf0bba0: 1481 lines added and 148 removed, 1629 together against 1,527 declared, in 49 files of at most 52. Before the repair it was 1637. The files past their row, counted against declared: `engine/src/geoparquet.rs` 116 against 75; `engine/src/lib.rs` 4 against 2; `describeSummaryText.ts` 52 against 45; `kernel/tests/two_geo_keys_skp.rs` 168 against 115; `kernel/tests/manual_walkthrough_fixtures.rs` 28 against 25; `protocol/skp/tests/fixtures.rs` 83 against 35; `skp/__tests__/fixtures.test.ts` 26 against 25; the six describe fixtures 65 against 49; the two summary tests together 116 against 70; ADR-015 14 against 12; `kernel/README.md` 4 against 2; the walkthrough 22 against 6. `engine/src/dataset.rs` is inside its two rows together, 52 of 60; its test part alone is 25 against 20. The reason: most of it is tests and the recorded mutations beside them. ADV-2026-12-24-20 ruled that the gates start.

**Class 2, two rows.**
1. The worker counted added lines alone, where §7 counts added and removed, and so did not stop at the total. The build was complete when the custodian counted it.
2. The worker's report gave sixteen of sixteen mutations while M7 was not made: another change ran under its number. And a comment said that a test had been seen red that had not. Both were found by the gates.

**The mutations.** Sixteen of sixteen are made as §4 writes them. M7 was made in the repair, at 35c3108a8 with the repair's other corrections still uncommitted in the tree, and turns its test red. M6 and M14, which the worker took in the nearest form that compiles, are cited by the reviewer's own runs in `build-gate-reviewer.md`: M6 turns E5 and E7 red, M14 turns P1 red.

**Why the check of mutations did not show that M7 was missing.** `verify-mutation.mjs` looks for the word near a new test's name and runs nothing; E6, the test M7 is for, was also named by another line. The node `the-check-of-mutations-does-not-see-that-a-forms-mutation-was-never-made` holds it, with no work before the tag.

**The checks at the head.** The shell's suite: 152 files, 1888 tests, by the worker. The Rust workspace on Windows and on Ubuntu: green, run 51625658731. The macOS job of the same run was given no machine at its first two attempts and ran no step, so it says nothing either way. The piece changes Rust files, so its merge waits for that job's result (ADV-2026-12-22-16 item 3), which the merge check names.

**Not run:** the app on such a file; Part AN of the walkthrough is that step.

### Amendment 3, 2026-12-24 (the closing amendment again, after main was taken in a third time; pull request 481 at `2833e5c42b21167405a49075de74418a1149dce7`)

References and hashes only. Amendment 2 stands but for the lines named here.

- **Main** at `b847a1832b437dbdf5ae276483052c6df84df8ce` is taken in by the head. The merge has one conflict, in the walkthrough, and the piece's change is the same but for the letters of its Part.
- **The walkthrough's Part** is AO, and no longer AN: 2040 bytes, sha256 ca3328e979124b390e173ac48052024e72f2607e8fcbd1f5a58c373e596b931f. Part AN is main's, on a failed first look. Where Amendment 2 says of the step not run that it is Part AN, it is Part AO.
- **The size** against main: 1480 lines added and 148 removed, 1628 together against 1,527 declared, in 49 files. The walkthrough's row is 21 lines and not 22. The class 8 paragraph of Amendment 2 stands for the rest.
- **The records:** the worker's report (`state/consults/gates/2026-12-24-two-geo-keys-that-differ-the-app-says-so-main-taken-in-a-third-time-worker-report.md`) and the reviewer's narrow read, PASS WITH NOTES (`state/consults/gates/2026-12-24-two-geo-keys-that-differ-the-app-says-so-main-taken-in-a-third-time-narrow-read-reviewer.md`).
- **The checks at the head.** The shell's suite: 152 files, 1902 tests, and the tests of the kernel and of the protocol, 709, by the worker. Every check at the head is green but one, among them the Rust workspace on Windows and on Ubuntu, runs 51675714670 and 51675709047. The macOS job of both runs was given no machine in its first attempt and ran no step, so it says nothing either way. The piece changes Rust files, so its merge waits for that job's result (ADV-2026-12-22-16 item 3), which the merge check names.
