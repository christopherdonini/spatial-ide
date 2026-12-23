TWO GEO KEYS FORM DRAFTED AT 2c073e92: the order is the file's by the code yes (one file, DuckDB 1.5.5); ADR-015 Decision 6 kept no: taking the first is the engine's own rule, and Decisions 2 and 3 are strained as well, so a note is needed; cases in the rule table 20; places in the shell 5, left out 3; strings owed 9; tests 23; mutations 24; files 33 named and at most 25 more for the literal; product lines about 320; test lines about 1,270; one literal with piece 3 no; timed run not owed; documents that become untrue 2; posture (a) changes nothing (b) changes nothing (c) changes nothing; open points 10

# Found otherwise than the paper and the gates say

1. **The order is fixed by the reader's code, though not by the SQL.** The narrow read (topic 3) is right that `read_kv_metadata` has no order clause. For one file the bundled reader still has only one way to emit the rows (form, 2.1).
2. **ADR-015 is strained in three places, not one.** Besides Decision 6: where the first key declares no CRS and the second does, Decision 3 lets a caller assert a CRS "only for a file that declares none", and Decision 2 or Amendment 1 item 3 is applied to a file that does declare one, in its other key.
3. **A refusal is untrue of such a file today.** With `crs: null` in the first key and a CRS in the second, `CrsUndeclared` tells the user that the file declares no CRS. This piece does not change that (open point 6).
4. **No text of the second key has to cross the wire.** `describe` already carries the geometry column and CRS in use. A closed list of names is enough, so nothing from the file needs a size bound (2.4).
5. **The paper's printed line in `publish-bundle.rs` falls,** by ADV-2026-12-22-51 item 6.
6. **`reopen-notice` cannot be reused.** `CONDITION_ROUTES` ends it only at the next open, so it has no Dismiss. The piece needs a route of its own.
7. **The kernel's tests can have such a file.** The kernel's dev build turns on the engine's `fixture` feature, so one function in `engine/src/fixture.rs` serves both.
8. **A second key with an ordinary compound CRS counts as unusable.** `GeoMeta::parse` calls `axis_order_from_projjson` and refuses it. The words must therefore not call such a key broken.
9. **DuckDB's own key says version 1.0.0.** Beside a user's 1.1.0 key, `version` always differs. That is the reason for the quiet rule in 2.5.

-----
# A file with two `geo` keys that differ opens on the first, and the app says so: full preregistration

Path: governance/forms/engine/TWO-GEO-KEYS-THAT-DIFFER-THE-APP-SAYS-SO-FULL-PREREGISTRATION.md

- **Authority:** PLAN node `two-geo-keys-that-differ-open-on-the-first-and-the-app-says-so`; ADV-2026-12-22-51 items 1, 5 and 6; S2.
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
- H3. The attention strip announces the notice as it does others with `role="alert"`. By reading `ConditionView`; no screen reader was run.

No measurement is made, so the drive confound does not arise.

## §1. What this form may and may not claim

**May claim**
- C1. Of several `geo` keys in one file, the engine takes the first in the file's order.
- C2. Where another key differs in a fact the engine reads, or cannot be used, `describe` says so and so does the window.
- C3. What the app shows, draws and publishes of such a file is what it was before.
- C4. An ordinary file gives nothing to see. Its reply has one more member, `null`.

**May not claim**
- Which key is right.
- Anything about speed.
- That a reader other than the bundled one takes the first.
- That the second key was checked against the data.
- That keys about which nothing is said are the same text.
- Anything about the release branch.

**Falsifier:** a file in which a later `geo` key is taken; or one where the keys differ in a fact of 2.3 and `describe` carries `null`; or one with a single `geo` key for which the app says anything.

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
| 7 | `PhysicalResultCollector::GetResultCollector`, `PhysicalMaterializedCollector` | the source keeps insertion order (`order_preservation_type`), so one collector appends chunks as they come |
| 8 | duckdb-rs `Statement::query_map`, `RawStatement::execute` | a materialized result, read in order |
| 9 | `read_kv_metadata`, `geo_from_kv` (engine/src/dataset.rs) | collect all rows, then return at the first key named `geo` |

| State | Result |
|---|---|
| One thread or several | one task reads the one file. `CONFIGURE_SQL` changes no setting of order |
| More keys than one chunk | step 4 keeps the order |
| A cancelled or failed read | the collect returns an error, and no part of a list is used. This read is not bound to the cancel token |

**So the app may say "the first".** Two bounds:
- A path that DuckDB takes as a pattern could name several files. `duckdb_literal_path` escapes `[` and `]` only. A file name with `*` or `?` is not possible on Windows; elsewhere this was not read further (L10).
- It holds for this version. A later DuckDB could split one file's keys among tasks, allow more threads for one file, sort, drop repeated names or change the collector. E1 pins the order and goes red then.

No order clause is added. The function gives no row number to order by.

### 2.2 ADR-015

Decision 6 reads: "No guessing, no default, no fallback, at any point." Amendment 1 item 4 reads this as forbidding an "engine-invented" default and allows a format's own rule that is pinned in the tree.

**The letter is not kept.**
- That the first of two keys counts is no pinned format rule. It is the engine's rule. Saying so makes it visible; it does not make it the format's.
- **Decision 3** allows an assertion "only for a file that declares none". With no CRS in the first key and one in the second, an assertion is admitted over a file that declares one.
- **Decision 2 and Amendment 1 item 3:** in such a file the format's default, or the refusal, is applied although the other key declares a CRS.

All three are so today. This piece does not create them.

**The text that is needed:** an appended note to ADR-015. Its words are the advisor's, after the gates (S-9). Its purpose:
1. In Decisions 1 to 4 and in Amendment 1, "the file declares" means what the first `geo` key in the file's order declares.
2. This is a declared rule of the engine, not a rule of the format and not a finding that the first is right.
3. It is allowed only because the difference is recorded at the open and shown to the user.
4. No fallback: a first key that cannot be used is refused, and the second is never taken in its place.

### 2.3 The rule in one table

"The first" is taken in every row that opens. "Today" is always silence, except in rows 17 and 18. **N** is the notice, **R** the row in the summary. "Names" are the entries of `differs_in`.

| # | The other key, against the first | Outcome | The app says | `describe` carries |
|---|---|---|---|---|
| 1 | there is none (an ordinary file) | opens | nothing | `null` |
| 2 | the same bytes | opens | nothing | `null` |
| 3 | the same facts in other text: member order, white space, escapes | opens | nothing | `null` |
| 4 | `version` | opens | R | `version` |
| 5 | `primary_column` | opens | N, R | `primary_column`, and each name in which the two columns differ |
| 6 | `encoding`, also `WKB` against `wkb` | opens | N, R | `encoding` |
| 7 | `crs`, another definition | opens | N, R | `crs` |
| 8 | `crs: null` against no `crs` | as the first alone does | N, R | `crs` |
| 9 | `geometry_types`, other names | opens | N, R | `geometry_types` |
| 10 | `geometry_types` in another order or letter case, or empty against none | opens | N, R | `geometry_types` |
| 11 | `bbox` | opens | R | `bbox` |
| 12 | `covering`, its `bbox` paths | opens | N, R | `covering` |
| 13 | only a member the engine does not read: `edges`, `epoch`, `orientation`, z values, another column's entry, another covering kind | opens | nothing | `null` |
| 14 | is no JSON, has no value, is not UTF-8, lacks a member the engine needs, or has a `crs` whose axis order the engine cannot read | opens | N, R | `some_unusable` |
| 15 | is read, but would not open a file by itself: another encoding, a type the engine does not read, no CRS | opens | as rows 4 to 12 | as rows 4 to 12 |
| 16 | repeats a member with unequal values, the first does not | opens | N, R | `some_unusable` |
| 17 | is sound, the first repeats a member | refused, by names piece 2 | the refusal | no reply |
| 18 | is sound, the first cannot be used | refused | today's words, for the first key | no reply |
| 19 | there are two others | opens | N, R | one list for all, and `keys` 3 |
| 20 | declares a `crs`, the first none, and the user gave a CRS | opens on the user's CRS | N, R; the notice says the CRS is the user's | `crs` |

### 2.4 What is compared, and the wire

**The compare**
- It works on the engine's own values, two `GeoMeta`, member by member. The pattern names all eight fields, so a new field does not compile until it is judged.
- The eight fields give seven names. `crs_key` and the definition text of `declared_crs` count together as `crs`.
- A value whose bytes equal the first's is skipped. Any other is parsed once.
- Values are compared as stored, without weighing what a difference means.
- `CoveringBbox` gains `PartialEq`.
- **Where `primary_column` differs,** the other names compare each key's own column. The notice then says that they concern two columns.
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
- The name is a closed type on both sides. An unknown one is refused at deserialize.
- In TypeScript the member is optional, as `candidate_columns` is, so describe values built by hand in tests stay as they are.

**The literal.** The new reply member needs a new one. This form names no number (ADV-2026-12-22-29 item 2). The piece takes the next one free when it last takes main in. Literal, fixtures and types move in one commit.

**With piece 3: neither the literal nor the shape is shared.**
- One is a fact of the file, the other of a column. A common shape would have no meaning of its own.
- Sharing the literal binds two merges together, or puts a member on main that nothing fills.
- Piece 3 can go before the covering fix. This one may not.

| Order | Cost |
|---|---|
| Piece 3 first, then this | one more literal round, about 272 lines over 21 files by piece 1's count |
| This first, then piece 3 | the same round, and piece 3 waits for the covering fix |
| Both in one merge | saves the round; one gate reads two features |

### 2.5 The shell

**The notice** is a condition of a new route, `open-notice`: target the resource, urgency 3, ends by Dismiss and at the next open. `handleAdmitted` raises it right after the store's `opened` event, for the new handle. It has the classes `canvas-refusal open-notice`.

**The row** stands in `DescribeSummary` after the geometry rows, for as long as the file is open.

**The quiet rule.** Where only `version`, only `bbox`, or only these two differ, and no other key is unusable, there is the row and no notice. The engine reads `version` for the format's rules and `bbox` for a check at the open. Neither draws anything.

| Place | What is met |
|---|---|
| 1. A direct open | the notice on top of the strip, unless something more urgent stands there; the row |
| 2. A reopen of a project | the same. A notice of the reopen itself comes later and stands on top; ours is then in Problems |
| 3. A Recover that opens the file | as at a reopen |
| 4. A Recover onto the open already shown | nothing is opened and nothing new is said. An undismissed notice stays, a dismissed one stays away, the row stands |
| 5. Another file opened after it | the notice ends with its open. The summary is the new file's |

- **Screen reader:** in the strip the notice has `role="alert"`. In Problems it has none, by the rule in `ConditionView`. The row is ordinary text and is not announced.
- **Dismiss:** a button, reached by the keyboard like the others. The notice does not come back for this open. It comes again at each new open of the file; nothing is stored. The console records the action as `canvas.dismissCanvasRefusal`, whose statement is true of it.
- **Left out:** a refused open, the publish dialog, and the project file with the recovery offer's list.

### 2.6 The strings, proposals only

All are the advisor's to rule, as fences after the gates. {names} uses S-7. Column and CRS go through `shownText`.

| | Text |
|---|---|
| S-1 | This file describes its geometry in {n} `geo` keys, and they differ in: {names}. The app uses the first one in the file: geometry column {column}, CRS {crs}{clause}. |
| S-1, {clause} | `source` is `file`: empty. `format-rule`: ", the format's default, because the first key gives none". `caller_asserted`: ", which you gave, because the first key gives none" |
| S-2 | The keys name different geometry columns, so the other differences are between those two columns. |
| S-3 | This file has {n} `geo` keys, which describe its geometry. The app uses the first one in the file. It cannot use another of them by itself. |
| S-4 | If the first one is not right, write the file again with one `geo` key. |
| S-5 | If DuckDB wrote the file with a `geo` key of yours in KV_METADATA, it added its own beside yours. The COPY option GEOPARQUET_VERSION 'NONE' leaves only yours. |
| S-6 | The row. Label: "`geo` keys in the file". Text: "{n}; the first one is used. They differ in: {names}." and, where it applies, "Another cannot be used by itself." |
| S-7 | version: "format version"; primary_column: "geometry column"; encoding: "geometry encoding"; geometry_types: "geometry types"; crs: "CRS"; covering: "box column for areas"; bbox: "bounding box" |
| S-8 | The sentences in KNOWN-LIMITATIONS (§10) |
| S-9 | The note to ADR-015 (2.2) |

The notice is S-1, then S-2 where `primary_column` and another name are listed, then S-4 and S-5. With `some_unusable` and names, S-3's last sentence follows S-1. With `some_unusable` alone, S-3 takes S-1's place.

**Clause check**

| Clause | True | Ground |
|---|---|---|
| "in {n} `geo` keys" | yes | `keys` |
| "they differ in" | yes, of what the engine reads | 2.3. Row 13 says nothing, so no text may say that they differ in nothing else |
| with three keys, "they differ in" | yes, as one list | it does not say which key differs in what (L5) |
| "uses the first one in the file" | yes | 2.1, E1 |
| "geometry column", "CRS" | yes | the dataset's own values, already in `describe`. A definition with no code shows as `(definition-only)`, as in the summary today |
| "because the first key gives none" | yes | `crs::admit` admits an assertion only then, and the format's default comes only from an absent `crs`. A `crs` that is neither object nor null counts as none |
| S-2 | yes with two keys | with three, "those two" is not exact (L5) |
| "It cannot use another of them by itself" | yes, of the engine | rows 14 and 16. It does not call the key broken |
| S-4 | yes | with one key, `other_geo_keys` is `null`. It does not promise that the new file opens (L4) |
| S-5 | yes, under its condition | D1 and D5. Other writers may exist |

These are the shell's words. The engine gives a record and no advice. No engine message changes.

### 2.7 What stays silent

- **A published bundle and what a publish sends** (ADV-2026-12-22-51 item 6). The bundle carries the first key's facts and says nothing of the second. No line under `kernel/src/publish`, in `publish-bundle.rs` or in the export dialog changes.
- **`covering_of` in `engine/src/layout.rs`,** test support, takes the first key. Its node is `the-layout-reader-takes-the-first-of-two-geo-keys`.
- **`slice-host`'s own print** (`kernel/src/main.rs`).

### 2.8 The human's three rules (his message of 2026-12-17, item 5; ADV-2026-12-17-39 item 4)

1. *An operation says which records it will use:* not touched. The piece adds no operation on records.
2. *Scrolling never changes a control that is not open:* kept. The notice and the row hold no value control, and no scroll handler is added.
3. *Opening a tool never moves the map:* not touched. No tool is added. The strip takes its place in the window as for every notice today, and its height stays capped by its own style.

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
| F4 | rows 8 and 10 | `crs`; `geometry_types` |
| F5 | row 14's kinds that a text can hold, and row 16 | `some_unusable` |
| F6 | a first key that is no JSON, a sound second | refused, today's words |
| F7 | three keys: one differs in `crs`, one in `version` | `version`, `crs`; `keys` 3 |
| F8 | other `primary_column`, `covering` and `bbox` | those three names |
| F9 | F1a's keys, and the first key alone | all but the record is equal |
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
| K1 | `describe_of_two_keys_carries_the_fixtures_member_and_no_text_of_the_second` | on a file that differs in `crs`, the member as JSON equals the one in the shared fixture; the second key's CRS code is nowhere in the reply | red | M12: `None` in `describe_dataset` |
| K2 | `describe_of_an_ordinary_file_carries_a_present_null` | rows 1 and 2 | red | M13: `skip_serializing_if` on the member |

**Protocol,** `protocol/skp/tests/fixtures.rs`

| | Test | Asserts | Base | Mutation |
|---|---|---|---|---|
| P1 | `describe_fixtures_carry_other_geo_keys_and_an_unknown_name_is_refused` | every describe fixture holds the key; the new one, `v0-describe-response-geo-keys-differ.json`, round-trips | red | M14: the name typed as `String` |

**Shell**

| | Test, file | Asserts | Mutation |
|---|---|---|---|
| S-T1 | the notice's words, `describeSummaryText.test.ts` | rows 4 to 20 that open: names, S-2, the three CRS clauses, unusable alone and with names | M15: the asserted clause dropped |
| S-T2 | the file's own text goes through the bound, same file | a column with a hidden character and one of over 1,024 units | M16: `shownText` removed |
| S-T3 | the row stands only where there is something to tell, `DescribeSummary.test.tsx` | the new fixture; `null`; no member | M17: the row always |
| S-T4 | the route's row and its ends, `conditions.test.ts`, with `ConditionView.test.tsx`'s table | Dismiss and the next open end it | M18: `dismissed` left out |
| S-T5 | a direct open, `App.geoKeys.test.tsx` | one alert in the strip; Dismiss ends it; the file opened again shows it again | M19: raised before `opened` |
| S-T6 | a reopen with a notice of its own, same file | the reopen's on top, ours in Problems with no alert role | M20: raised after the reopen's notices |
| S-T7 | both kinds of Recover, same file | once where the file is opened; after Dismiss, a Recover onto the open brings nothing | M21: raised in `handleRecovered` for `next === null` too |
| S-T8 | an ordinary file opened after it, same file | no notice and no row | M22: the check for `null` removed |
| S-T9 | only `version` and `bbox` differ, same file | the row, no notice | M23: the quiet rule removed |
| S-T10 | the exact keys, `skp/__tests__/fixtures.test.ts` | `source`'s three keys in every describe fixture | M24: the member renamed in one fixture |

On the base S-T1 to S-T10 are red or do not compile.

**The seam.** K1 makes the reply from a real file and holds it against the fixture. S-T3 and S-T10 read the same fixture, and S-T5 gives its member to the real `App`. No side is written to an imagined shape.

**Existing tests that change, by search:** the key list of `source` in `fixtures.test.ts`; the route table in `conditions.test.ts`; the route map in `ConditionView.test.tsx`; the describe fixtures; the files that carry the literal. The other shell tests with a describe value of their own do not change.

**End to end in the app:** no case, by default. One walkthrough row with a blank result lets the human see the notice and the row. Its file W comes from a new generator in `kernel/tests/manual_walkthrough_fixtures.rs`.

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

No new constant bounds a quantity. The list of names is closed at seven. The bound on shown text is `shownText`'s own.

| Product | Lines | Tests and support | Lines |
|---|---|---|---|
| `engine/src/geoparquet.rs` | 75 | `engine/src/fixture.rs` | 75 |
| `engine/src/dataset.rs` | 40 | `engine/tests/two_geo_keys_that_differ.rs` (new) | 500 |
| `engine/src/lib.rs` | 2 | U1, in `dataset.rs` | 20 |
| `kernel/src/skp.rs` | 30 | `kernel/tests/two_geo_keys_skp.rs` (new) | 115 |
| `protocol/skp/src/v0/commands.rs` | 45 | `kernel/tests/manual_walkthrough_fixtures.rs` | 25 |
| shell `skp/types.ts` | 18 | `protocol/skp/tests/fixtures.rs` | 35 |
| shell `admission/describeSummaryText.ts` | 80 | describe fixtures: one new, four changed | 49 |
| shell `admission/DescribeSummary.tsx` | 10 | `describeSummaryText.test.ts`, `DescribeSummary.test.tsx` | 130 |
| shell `conditions/conditions.ts` | 8 | `conditions.test.ts`, `ConditionView.test.tsx` | 28 |
| shell `conditions/ConditionView.tsx` | 1 | `App.geoKeys.test.tsx` (new) | 270 |
| shell `App.tsx` | 11 | `skp/__tests__/fixtures.test.ts` | 25 |
| **11 files** | **320** | **16 files** | **1,272** |

- **Documents, 6 files, 76 lines:** `SKP-V0.md` 40, KNOWN-LIMITATIONS 12, ADR-015 12, `engine/README.md` 4, `kernel/README.md` 2, the walkthrough 6.
- **The literal beyond these files:** at most 25 files and 272 lines, mechanical.
- **Total: 1,940 lines, at most 58 files.** The count is insertions plus deletions, without this form.
- Engine test files of this kind hold 40 to 73 lines a test. Nine at about 55 give the 500.
- The describe fixtures are counted as they stand at 2c073e92. If an earlier piece adds one, it gains the member too, one line each.

**One gate can read it in three commits:** engine with its tests; wire, literal, kernel and the summary row; notice and documents. If a gate says it cannot, the cut is after the second commit. The row then already gives the member a reader, and the notice is a second form.

**Runs**

| Run | When | Stop |
|---|---|---|
| R1: E1 on the base, with the fixture function | before any product code | red: I-1 |
| R2: `cargo test` for engine, protocol and kernel | before each gate | any red |
| R3: the shell's typecheck, tests and build | before each gate | any red |
| R4: each mutation once, its changed line in the report | before the gates | a mutation whose named test stays green |
| R5: `verify-cites`, `verify-quotes`, `verify-test-claims`, `verify-mutation` | before the gates | any fault |

Each run's brief sets a time limit and a bound on its log. If the build passes 1,940 lines or needs a file not listed here, it stops and goes to the advisor.

## §8. Block on sight

1. A `geo` key other than the first in the file's order is taken in any case.
2. A file that opened on the base is refused, or the other way round.
3. A text of another key crosses the wire: its metadata, a column name, a CRS or a parse fault.
4. The member is left out where there is nothing to tell.
5. A line changes under `kernel/src/publish`, `protocol/data-plane/`, `capabilities/`, or in `publish-bundle.rs`.
6. A shown text says which key is right, or that the keys differ in nothing else.
7. A string differs from the advisor's fence.
8. The notice is raised for an ordinary file, or twice for one open.
9. A difference is decided by comparing two texts of metadata.
10. The words "the first" ship while E1 is not green at the head.
11. The note to ADR-015 is missing from the merge.
12. A number for the literal stands in this form.

## §9. Gates

- **Form gates:** architect and reviewer. Each answers the four questions of ADV-2026-12-22-51 item 5 and says of the three posture matters whether the piece changes them. Where one finds a change or cannot say, the piece goes to the human.
- **Then the advisor's ruling:** S-1 to S-9 as fences, and the ADR text.
- **Build gates:** both, on the whole diff, each clause of the strings and the note named true or not.
- **Operator:** the one walkthrough row, with a blank result, in the next sitting.

**Posture, the drafter's reading**
- (a) **docs/09: changes nothing.** Metadata stays untrusted input. The new member carries only the engine's own words and a count. The column and the CRS in the notice are already shown today, and here they also go through `shownText`. Nothing reaches SQL, the network or a file.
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
- After piece 3, by default. Neither needs the other, and piece 3 need not wait.
- Never at the last main-in together with another piece that takes a literal.

| Shares files with | Which |
|---|---|
| Several features under the pointer | `App.tsx`, KNOWN-LIMITATIONS, the walkthrough. Other parts of `App.tsx`: the map slot there, `handleAdmitted` here |
| The line width | `App.tsx` (`handleRecovered`, which this piece does not change), `types.ts`, the literal's files, KNOWN-LIMITATIONS, the walkthrough |
| Piece 3 | the describe reply, `skp.rs`, `types.ts`, the describe fixtures, the literal's files, KNOWN-LIMITATIONS |
| Covering fix, P-A and P-B | `skp.rs`, `types.ts`, `App.tsx`, the literal's files, both READMEs, KNOWN-LIMITATIONS |

**Limits**
- L1. Nothing is said of a difference the engine does not read, such as `edges` or `epoch`.
- L2. The app does not show what the other key says, nor which key is right.
- L3. A file whose first key cannot be used is refused in today's words, which do not mention a sound second. Where the first gives no usable CRS and none is asserted, today's refusal says that the file declares none, although the second key may.
- L4. A file written again with one key can meet another refusal. If a project recorded a CRS the user gave and the new key declares one, its reopen is refused as `engine.crs_assertion_conflict`.
- L5. With three keys the list does not say which key differs in what.
- L6. The notice comes again at every open. Nothing remembers a Dismiss.
- L7. A published bundle says nothing of the second key.
- L8. No test runs the packaged app, a screen reader, or a file made by a program other than the test writer. The run's D1 is the one such file.
- L9. Where one tool passed an old key on and put its own after it, the first can be the stale one. The app says only that they differ.
- L10. A file name with `*` or `?`, possible outside Windows, was not looked at.

**Documents that become untrue**
1. **`KNOWN-LIMITATIONS.md`,** the item names piece 2 adds. Three of its statements on two keys fall: that nothing says a file is read by one of them; that nothing is shown of the second even where they differ; that the change leaves this as it was. What replaces them says, as a purpose:
   - such a file opens on the first, and the summary and a notice name what differs;
   - for `version` and `bbox` alone there is only the row;
   - a difference in `edges` or `epoch` is not told;
   - a bundle carries the first key's facts and says nothing of the second;
   - how DuckDB comes to write such a file, and the option that leaves one key, both stay.

   By piece 2's form the item's words are the advisor's, not the human's. Item 44 stays word for word; it is the human's wording and stays true, since `edges` and `epoch` are still not read.
2. **`protocol/skp/SKP-V0.md`,** the `source` line of the `describe` block, with a dated entry in section 8.

Both owners' indexes gain pointers only.

**Any discharge** in the closing amendment names its test or line. That amendment holds references and hashes: commits, gate reports, R1's output, the literal taken, the numstat.

## §11. Amendments

None.
-----

# Open points for the advisor, with my defaults

1. **The note to ADR-015.** Default: one appended note with the four purposes of 2.2, covering Decisions 2, 3 and 6 together, since the same sentence settles all three.
2. **Should `describe` carry what the other key says of its column and its CRS?** It would help a user judge, at the price of file text on the wire and a bound for it. Default: no.
3. **Only `version` or `bbox` differing.** Default: the row alone. Your ruling says "the app says so", and I read a row as saying so. If you do not, the quiet rule, S-T9 and M23 fall and nothing else changes.
4. **Dismiss.** Default: dismissible, back at the next open, not remembered. The alternative is to stand until the next open, as the reopen's notices do.
5. **The first key cannot be used, the second can.** Default: today's words. Naming the second would touch every refusal of `geo`.
6. **The refusal that says the file declares no CRS while its second key does.** Default: left, named in L3, with a node of its own.
7. **`WKB` against `wkb`, and types in another order.** Default: told, because the values differ. Treating them as equal would start a weighing of differences.
8. **One form, or a cut after the summary row.** Default: one form in three commits.
9. **No end-to-end case, one walkthrough row.** Default: so.
10. **After piece 3, with neither literal nor shape shared.** Default: so.

# What a reading cannot settle

- H1 to H3, and every predicted outcome of a test or mutation.
- Whether another tool leaves an old key in front of its own, and how often (L9).
- Whether a later DuckDB keeps the order.
- What DuckDB's own key says when the column's type carries a CRS.
- How the notice sits in the strip at a small window. The proposed text is long and the strip's height is capped.
- The exact line counts. §7 is an estimate, but for the literal's, which is piece 1's count.

# Files read

- **Rulings:** ADV-2026-12-22-05, -15, -29, -32, -47, -51; ADV-2026-12-23-01; ADV-2026-12-17-39; the human's message of 2026-12-17.
- **Papers:** the lead-data paper, the tester's run report, the overruled draft; in D:/wt-data/names2b-form-1223 the joined list, the narrow read, the forms of pieces 2 and 3, `reuse.txt`.
- **Rules:** the preregistration template; `.claude/agents/architect.md`; AUTONOMY §21a to §21d; docs/01 and docs/09 whole; ADR-015 whole.
- **Engine:** `README.md`; `geoparquet.rs`, `dataset.rs`, `fixture.rs` in part; `layout.rs`, `pool.rs`, `crs.rs`, `lib.rs`, `lod.rs` by search.
- **Kernel:** `README.md`; `skp.rs` (`describe_dataset`, `error_of` in part); `publish-bundle.rs` whole; `main.rs` and the test files by search.
- **Protocol:** `commands.rs` in part; `SKP-V0.md` at `describe`, the rest by search; the fixtures by search.
- **Shell:** `describeSummaryText.ts`, `DescribeSummary.tsx` with its test, `conditions.ts`, `conditionsConstants.ts`, `ConditionView.tsx`, `capabilities/default.json` whole; `App.tsx`, `surfaceRegistry.ts`, `shownText.ts` in part; `types.ts`, `styles.css` and the App tests by search.
- **DuckDB, bundled:** the files behind the symbols of 2.1, in part. **duckdb-rs 1.10505.0:** `statement.rs`, `raw_statement.rs` by search.
- **Records:** KNOWN-LIMITATIONS item 44; `PLAN.yaml` and the forms of the line width and of several features by search.

# Not read

- docs/02, docs/04, docs/05 and docs/10, ADR-016, ADR-019 and ADR-020: not opened in this reading. §9 cites docs/02, docs/10, ADR-016, ADR-019 and ADR-020 from CLAUDE.md, from docs/09 and from the code's comments. **The gates should check those five cites.**
- ADR-032 and ADR-034: by search only.
- `skp/types.ts` whole, `ProblemsTab.tsx`, `AdmissionPanel.tsx`, `RecoveryOffer.tsx`, the end-to-end harness.
- The forms of P-A and P-B. Their shared files are taken from piece 3's draft.
- Whether any existing test compares a whole `describe` reply byte for byte beyond the fixtures.

Checks run: none. No test, build, script or command was run, and no file was written. The quotations were read in their files and not compared by a script.

REPORT PATH: state/drafts/2026-12-23-two-geo-keys-that-differ-the-app-says-so-full-form-lead-data-draft.md

No call was refused.

---

*Custodian's filing note (2026-12-23): lead-data's draft of the full form of the piece on two `geo` keys that differ, as it arrived (40992 bytes, sha256 dc778aadf676b959e85988a4ae0c13f8b6c9a161ee4602293543d269f78b057d). It is a draft and binds nothing. The papers it cites in the records folder of this piece are the joined list and the narrow read of names piece 2, filed in the ledger before this one, and that piece's form and the draft of piece 3, filed in this one.*
