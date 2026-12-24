VERDICT: PASS WITH NOTES — two geo keys that differ, form gate, reviewer: blocking 17; corrections 22; the order is the file's yes; rows of the table that hold 19 of 20, cases it does not name 5; the first cut ends the silent choice yes; a differing box alone changes whether an open is refused, only where the CRS is the format's default, and no feature, row or place; strings true 3 of 7; documents that become untrue 3; readable as one gate yes; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: form-n2b.md (34402 bytes, sha256 cd7430a3ac77df6935dada5c8ea56c9395ced5ce3b9d64fc5838638f57482115) at main 1d1ebfe8 (main @ 1d1ebfe8abbda246a3ded48834efd8a6de872271).

REPORT PATH: state/consults/gates/2026-12-23-two-geo-keys-that-differ-the-app-says-so-form-gate-reviewer.md

Every test or mutation outcome in this report is a PREDICTION. Nothing was built or run except four small scripts of my own over the form's text and a model of the rule, plus one line that counts characters. Quotation marks hold words copied from a file; all else is paraphrase.

## What blocks

17 = 13 pairs + 3 strings + 1 missing text. All are words or test inputs. None changes the design, so no second full gate is needed.

**Correctness**
1. Step 7 names the wrong collector whenever DuckDB has more than one thread. The order still holds (R1).
2. The first bound of 2.1, and L10, say that `*` and `?` were not looked at. The engine already refuses both (R2, R21).
3. Row 19 is false in two of its three forms. With all others equal to the first there is nothing to tell; with only `version` or `bbox` there is only the row (R9).
4. The table is silent, or can be read wrongly, on five cases (R4, R5, R6, R19).
5. S-1, S-2 and S-3 are untrue in states that ordinary use reaches (R11, R12, and the fences below).
6. A third document becomes untrue and is not named: KNOWN-LIMITATIONS item 83 (R22).

**Evidence**

7. F4: with no assertion, row 8 is refused before the record can be read. Row 20 has no engine test (R13).
8. F9 predicts that all but the record is equal. The path and the source descriptor (`Dataset::path`, `Dataset::descriptor`) must differ, so E9 taken at its word is red on the base (R14).

**Ruling not met**

9. ADV-2026-12-23-03 item 3 asks for the note to ADR-015 "proposed in the form with a clause table". The form gives only its purposes. My text is below.

**Must be fixed before the commit, but not blocking:** the nine other pairs, and the KNOWN-LIMITATIONS words, which the form also gives only as purposes.

## 1. Hash and size

As briefed. The text between the two lines of the draft on main has the same hash.

## 2. The rulings

| Ruling | Form | Pair |
|---|---|---|
| 03 item 1, no literal number | kept | |
| 02 item 8 and 03 item 1, the new item proposed with a clause table | less: purposes only | text below |
| 03 item 2, the cut can be judged | kept; what moves with the cut is not said | R15 |
| 03 item 3, the ADR note with a clause table | less: purposes only | text below |
| 03 item 3, only version or box: a row, no notice | kept; the reason given is too short | R10 |
| 03 item 3, dismissed, comes back, not remembered | kept | |
| 03 item 3, the untrue refusal: a limit and a node of its own, S3 | the limit yes, the node not named (the ruling came after the draft) | R20 |
| 03 item 3, three commits | kept | |
| 03 item 5, E1 kept whichever cut is built | not said | R15 |
| 03 item 6 and 51 items 5 and 6, order and a silent bundle | kept | |

I found nothing in which the form does more than was ruled.

## 3. The order of the keys

| Step | Read by symbol | Holds |
|---|---|---|
| 1 | `FileMetaData::read` fills the list by index. `KeyValue::read` leaves an empty text for a missing value, which supports H2 | yes |
| 2 | `ParquetReader` constructor, `LoadMetadata`; the cache is off by default, and a cached object is the same object | yes |
| 3 | `TotalRowCount`, `ReadRow`: list size, entry n | yes |
| 4 | `ParquetMetaDataOperator::Function`: the index only grows, and one local state holds the whole file | yes |
| 5 | `ParquetMetadataGlobalState`: more than one thread only for `MULTIPLE_FILES`; `GetExpandResult` gives `SINGLE_FILE` for one path | yes |
| 6 | `ScheduleParallel`, `LaunchScanTasks`: one sequential task | yes |
| 7 | the function sets `get_partition_data`, so `UseBatchIndex` is true with several threads and `PhysicalBatchCollector` is chosen. One file is one batch, and `BatchedDataCollection::Append` appends to it | the result yes, the named symbol no |
| 8 | `query_map`, `RawStatement::execute`: materialized | yes |
| 9 | `read_kv_metadata`, `geo_from_kv` | yes |

**States**
- *One thread or several:* holds. The projection over the scan is not named; it keeps the order.
- *More than one chunk:* holds. F1's 3,000 other keys pass the first chunk.
- *Cancelled or failed:* holds.

**Other paths**
- *A setting:* `CONFIGURE_SQL` sets three, none of order. Even without insertion order, one local state reads the file.
- *Filter pushdown:* the statement has no condition, so there is none.

**What E1 catches:** a changed first key in its two files, in that run. It does not catch a race that happens to come out right, nor a case its files do not have (R3).

## 4. The rule table, by my own model

The model holds the parse, the repeat scan of names piece 2, the compare and the quiet rule. Output, shortened:

```
DIFFERS | 3 number text inside crs | nothing | N,R | crs
DIFFERS | 19 both equal the first | N,R | nothing
DIFFERS | 19 only bbox | N,R | R | bbox
pool 39 values; ordered pairs 1521 {"nothing":130,"N,R":1000,"R":118,"refused":273}; ordered threes 59319; faults of the one-outcome and one-list rule 0
```

All other rows hold in every form tried. Row 3 holds as worded, since it lists order, white space and escapes, not numbers. Every pair and every three has exactly one outcome. The order of the later keys never matters.

**Cases not named**

| Case | Outcome | Pair |
|---|---|---|
| `1` against `1.0` inside `crs` (in `bbox` they are equal) | N, R, `crs` | R5 |
| two `crs` that are no definition, or such a text against `null` | nothing | R6, R19 |
| a `bbox` the engine cannot read, against none | nothing | R6 |
| second key: `primary_column` in its `columns` but not in the file; or an empty `columns` | names and N, R; or `some_unusable` | R8, R7 |
| the open is refused for something other than the second key | no reply, nothing said | R4 |

"Member order" inside a `crs` holds only while `serde_json` runs without `preserve_order`. The locked version has no such dependency today.

## 5. The code by symbol

- `GeoMeta` has exactly the eight fields. `CoveringBbox` lacks `PartialEq`; `FieldPath` has it.
- `SourceInfo` has two members and refuses unknown ones. It has one constructor, in `describe_dataset`.
- `candidate_columns` is optional in `types.ts`, as said.
- A new route is needed: `reopen-notice` ends only at the next open.
- **Raised twice for one open? No.** Each open passes `handleAdmitted` once. A second identical raise would only count an occurrence.
- **Can it stay after its open? No.** `opened` ends the conditions of other generations, and `visibleFor` filters by resource.
- `dismissCondition` records the action the form names, and its statement is true of the notice.

## 6. Size

From §7, by script. The form does not split its lines by commit, so I placed each entry:

```
commit 1: lines 716, files at most 6
commit 2: lines 875, files at most 44
commit 1+2: lines 1591, files at most 50
commit 3: lines 349, files at most 8
commit 1+2+3: lines 1940, files at most 58
```

- KNOWN-LIMITATIONS and the ADR note are counted in commit 2, because a merge that stops there needs both.
- `describeSummaryText.ts` and its tests are counted whole there. The cut would leave out the notice's own words, a part §7 does not size.

**Does the first cut alone end the silent choice? Yes.** `describe` carries the difference, and the Source section shows the row for as long as the file is open.

**What the rest adds for the user**
- An alert at the open, also for a screen reader. The row is not announced.
- The column and the CRS in use, in the same sentence.
- What to do (S-4), and how DuckDB makes such a file (S-5).

The cut saves about a fifth of the lines. The large parts, the engine's tests and the literal, are in the first cut either way.

## 7. When only the box or the version differs

**`bbox` alone.** Its one reader is `sanity_check` in `dataset.rs`.
- It moves no feature and chooses no row.
- It can decide whether the open is refused (`FormatDefaultContradicted`), only where the first key has no `crs` and the format's default applies.
- It changes the level and reason of `sanity` in `describe`. The window does not show them.
- One state deserves a decision. The first key has no `crs`, no `bbox` and no covering. The second has a box in metres. The file then opens as OGC:CRS84 with nothing checked, and only the quiet row says that the bounding box differs.

**`version` alone.**
- *`format_semantics`:* decides whether a rule of the format may be applied. That covers the default CRS and a definition that is not x-first, so it can decide between open and refused.
- *`describe_dataset`:* carries it as `geoparquet_version`; the window does not show it.
- *`tier_footer_metadata` in `lod.rs`:* writes it to a derived tier.
- *`kernel/src/main.rs`:* prints it.
- None of these moves a place.

So R10 is needed: "Neither draws anything" is true, but it is not the whole effect.

## 8. Tests and mutations

By script: **23 tests, 24 mutations**, all distinct. §7 adds up: 320 + 1,272 + 76 + 272 = 1,940.

**The support** can write every file of §3. `set_key_value_metadata` takes a list, the writer keeps order and repeats, and a value may be absent. A value that is not UTF-8 cannot be written, as the form says. The kernel's tests have the engine's `fixture` feature.

| Mutation | Its named test | Others I expect to turn red |
|---|---|---|
| M1 | E1 red | E6, E9, K1 |
| M2 | E1 red for one of its two files | perhaps E6, E7, E9 |
| M3 | E2 red | E8, S-T9 no |
| M4 | E3 red | K2 no (the same bytes) |
| M5 | E4 red: both sides then have no definition | |
| M6 | E5 red | U1 |
| M7 | E6 red | |
| M8 | E7 red | |
| M9 | E8 red | |
| M10 | E9 red, if the last key's covering differs | |
| M11 | U1 red | |
| M12 | K1 red | |
| M13 | K2 red | |
| M14 | P1 red | |
| M15, M16 | S-T1, S-T2 red | |
| M17 | S-T3 red | S-T8 |
| M18 | S-T4 red | S-T5, S-T7 |
| M19 | S-T5 red: `opened` drops it | S-T6, S-T7 |
| M20, M21 | S-T6, S-T7 red | |
| M22 | S-T8 red | |
| M23 | S-T9 red | |
| M24 | S-T10 red | P1 |

- M10 needs F1a's last key to carry another covering. The form does not say so; the build brief should.
- The stop in R4 speaks only of the named test, so the report should list every red one (R17).
- All engine tests share one file, so "green on the base" needs E1, E6 and E9 alone in it at R1 (R16).

**What no test covers**
- *The form says so:* the packaged app, a screen reader, a file of another program (L8).
- *The form does not say so:*
  - a sound second key beside an open refused for another reason (R4's case);
  - a value that is not UTF-8 through the public open;
  - the number spelling, and two unusable `crs`;
  - a bundle made from such a file: P3 rests on existing fixtures, which have one key.

  None blocks. The number and `crs` cases would each fit E3 or E2 as one more file.

**The seam** meets the end-to-end rule: K1 starts from a real file, and the shell reads the same fixture.

## 9. The strings

| String | State in which it fails |
|---|---|
| S-1 | `caller_asserted` after a reopen or a Recover: the CRS then comes from the saved record, so ", which you gave" can be untrue of the reader. "gives none" is not exact for a `crs` that is a text |
| S-2 | `version` is listed: it belongs to no column. Also with three keys |
| S-3 | a key with no value, or that is no JSON, does not "describe its geometry" |
| S-4 | true |
| S-5 | true under its own condition, for DuckDB 1.5.5 (D1, D5) |
| S-6 | with `some_unusable` alone, "They differ in:" has nothing after it |
| S-7 | true. "box column for areas" is not very plain, but no better short name occurs to me |

**Length** (the form's words; the line count assumes 95 characters a line and is not measured)
- *A usual DuckDB file:* 416 characters, about 5 lines. With my words, 438.
- *All parts with a short column and CRS:* 679, about 8 lines.
- *The longest:* 2,737, about 29 lines.

`ATTENTION_MAX_HEIGHT_PX` is 128 and the strip scrolls inside. The usual notice should fit. The two longer ones scroll, and Dismiss, which stands after the text, is then below the fold but reachable. This does not block; the walkthrough row will show it.

## 10. Documents

| Document | Sentence | Whose words by the record |
|---|---|---|
| KNOWN-LIMITATIONS, the item piece 2 adds | its statements on two keys, as the form says | the advisor's |
| KNOWN-LIMITATIONS, item 83 | "Notices are of three kinds" | the advisor's |
| SKP-V0, the `describe` block | the `source` line lists two members | the repository's, no human wording |

- The comments of items 77 and 83 list the routes and follow.
- Items 44, 78 and 79 stay true. I found nothing untrue in README, QUICKSTART or MANUAL-WALKTHROUGH.

**The five cites the drafter did not open**
- *docs/02, docs/10:* support the form. Commands and handles are on the control plane, batches on the data plane.
- *ADR-016:* the claim that identity is untouched is right.
- *ADR-019:* right in substance, but its status is Proposed and it binds nothing until accepted.
- *ADR-020:* right. The origin is declared by the host, and the piece touches none of it.

**ADR-015: note or amendment? A note is enough**, if it defines what "the file declares" means where a file has several keys. Written as an exception to Decision 6 it would be an amendment.

By the record, no sentence of Decisions 2, 3 or 6 is marked as the human's own words. The text came with the repository's commits and was accepted on the human's condition. My text makes none of them untrue. The delegation of 2026-11-13, item 2, covers ADR notes and amendments, so the words are the advisor's either way.

## 11. Predictions, stops, block on sight

- P1 to P3 are decidable. P3 speaks of existing fixtures only, which is honest.
- I-1 to I-5 can each be reached. I-3 is the right guard for what E1 cannot see.
- The ceiling, 1,940 lines and the listed files, is reachable and has a stop.
- Block on sight 9 forbids deciding by comparing two metadata texts. The compare of the `crs` definition text is a compare of a stored value, so it does not breach it; R5 says so openly.
- Block on sight 8 is met by today's store.
- Nothing owed is left out besides what the pairs add.

## 12. Posture

**Values and shapes**

| Place | Changed |
|---|---|
| Wire, reply | `describe.source` gains `other_geo_keys`; a new literal |
| Wire, request, command, error code | no |
| Log | a Dismiss is recorded by an existing action; no new entry kind |
| File: project, session record, bundle | no |
| Stream, envelope, tickets | no |
| Page | one row, one notice, one route in the page's own store |

- (a) docs/09: changes nothing. The metadata stays untrusted input, and no text of the second key crosses.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- (c) What the page may call, its commands and `capabilities/`: changes nothing.

**A reply member against the request member of ADV-2026-12-22-13.** The request member gave the page something new to ask. The kernel had to read rows it would not have read, on input from the page, so it needed limits on which rows and under which checks. This member gives the page nothing to ask. The page sends the same `describe` for a file already open and receives a count, names from a closed list of seven, and a yes or no. No row, path or text of the file comes with it, and the kernel does no work on the page's word. What is new is only what the page is told. I see nothing in it that must go to the human.

## The pairs

Script output for the final text: `pairs read 22, wanted 22 … pairs at fault 0; blocking 13; not blocking 9` and `PASS`. Each OLD stands once as whole lines, and no two overlap.

**R1** — 2.1, step 7. BLOCKING
OLD
```
| 7 | `PhysicalResultCollector::GetResultCollector`, `PhysicalMaterializedCollector` | the source keeps insertion order (`order_preservation_type`), so one collector appends chunks as they come |
```
NEW
```
| 7 | `PhysicalResultCollector::GetResultCollector`, `PhysicalPlanGenerator::UseBatchIndex`, `BatchedDataCollection::Append` | the source keeps insertion order (`order_preservation_type`). With several threads `PhysicalBatchCollector` collects, since the function gives partition data: one file is one batch, appended as its chunks come. With one thread `PhysicalMaterializedCollector` appends them, not in parallel |
```
**R2** — 2.1, first bound. BLOCKING
OLD
```
- A path that DuckDB takes as a pattern could name several files. `duckdb_literal_path` escapes `[` and `]` only. A file name with `*` or `?` is not possible on Windows; elsewhere this was not read further (L10).
```
NEW
```
- It holds for one file. `partitioned_source_detail` refuses a path that holds `*` or `?` before anything is read, on every system, and `duckdb_literal_path` escapes `[` and `]`. So no pattern reaches this read.
```
**R3** — 2.1, second bound. NOT BLOCKING
OLD
```
- It holds for this version. A later DuckDB could split one file's keys among tasks, allow more threads for one file, sort, drop repeated names or change the collector. E1 pins the order and goes red then.
```
NEW
```
- It holds for this version. A later DuckDB could split one file's keys among tasks, allow more threads for one file, sort, drop repeated names or change the collector. E1 goes red where such a change moves the first key of its files in that run. A race could leave it green, so 2.1 is read again at every change of DuckDB's version.
```
**R4** — 2.3, the line before the table. BLOCKING
OLD
```
"The first" is taken in every row that opens. "Today" is always silence, except in rows 17 and 18. **N** is the notice, **R** the row in the summary. "Names" are the entries of `differs_in`.
```
NEW
```
"The first" is taken in every row that opens. "Opens" means: as the file with the first key alone does. Where that is refused for another reason (an assertion that conflicts, no CRS, the schema, the box, the identity), there is no reply and nothing is said of the other key. "Today" is always silence, except in rows 17 and 18. **N** is the notice, **R** the row in the summary. "Names" are the entries of `differs_in`.
```
**R5** — 2.3, row 7. BLOCKING
OLD
```
| 7 | `crs`, another definition | opens | N, R | `crs` |
```
NEW
```
| 7 | `crs`, another definition. The definition's text is compared, so one number written another way inside it (`1` against `1.0`) counts; inside `bbox` it does not | opens | N, R | `crs` |
```
**R6** — 2.3, row 13. BLOCKING
OLD
```
| 13 | only a member the engine does not read: `edges`, `epoch`, `orientation`, z values, another column's entry, another covering kind | opens | nothing | `null` |
```
NEW
```
| 13 | only a member the engine does not read (`edges`, `epoch`, `orientation`, z values, another column's entry, another covering kind), or values it takes for the same absence: two `crs` that are neither an object nor absent, or a `bbox` it cannot read against none | opens | nothing | `null` |
```
**R7** — 2.3, row 14. NOT BLOCKING
OLD
```
| 14 | is no JSON, has no value, is not UTF-8, lacks a member the engine needs, or has a `crs` whose axis order the engine cannot read | opens | N, R | `some_unusable` |
```
NEW
```
| 14 | is no JSON, has no value, is not UTF-8, lacks a member the engine needs (also with an empty `columns`), or has a `crs` whose axis order the engine cannot read | opens | N, R | `some_unusable` |
```
**R8** — 2.3, row 15. NOT BLOCKING
OLD
```
| 15 | is read, but would not open a file by itself: another encoding, a type the engine does not read, no CRS | opens | as rows 4 to 12 | as rows 4 to 12 |
```
NEW
```
| 15 | is read, but would not open a file by itself: another encoding, a type the engine does not read, no CRS, a geometry column the file does not hold | opens | as rows 4 to 12 | as rows 4 to 12 |
```
**R9** — 2.3, row 19. BLOCKING
OLD
```
| 19 | there are two others | opens | N, R | one list for all, and `keys` 3 |
```
NEW
```
| 19 | there are two or more others | opens | what the rows above give for all of them together: nothing, R, or N and R | `null`, or one list for all, with `keys` the number of all `geo` keys |
```
**R10** — 2.5, the quiet rule. NOT BLOCKING
OLD
```
**The quiet rule.** Where only `version`, only `bbox`, or only these two differ, and no other key is unusable, there is the row and no notice. The engine reads `version` for the format's rules and `bbox` for a check at the open. Neither draws anything.
```
NEW
```
**The quiet rule.** Where only `version`, only `bbox`, or only these two differ, and no other key is unusable, there is the row and no notice. Neither moves a feature or chooses a row. `version` decides whether a rule of the format may be applied (`format_semantics`), and `bbox` can refuse an open whose CRS is the format's default (`sanity_check`). So each can decide whether the file opens. `bbox` also decides what `describe` records of that check, which the window does not show.
```
**R11** — 2.6, how the notice is put together. BLOCKING
OLD
```
The notice is S-1, then S-2 where `primary_column` and another name are listed, then S-4 and S-5. With `some_unusable` and names, S-3's last sentence follows S-1. With `some_unusable` alone, S-3 takes S-1's place.
```
NEW
```
The notice is S-1, then S-2 where `primary_column` and a name after it in the order of 2.4 are listed, then S-4 and S-5. With `some_unusable` and names, S-3's last sentence follows S-1. With `some_unusable` alone, S-3 takes S-1's place. In S-6 the sentence "They differ in" stands only where there are names.
```
**R12** — 2.6, clause check of S-2. BLOCKING
OLD
```
| S-2 | yes with two keys | with three, "those two" is not exact (L5) |
```
NEW
```
| S-2 | yes, with two keys and with more | it stands only with a name after `primary_column`, so never for `version`, which belongs to no column |
```
**R13** — 3, F4. BLOCKING
OLD
```
| F4 | rows 8 and 10 | `crs`; `geometry_types` |
```
NEW
```
| F4 | rows 8, 10 and 20. In rows 8 and 20 the open is given a CRS by the caller, since the first key alone is refused for this file | `crs`; `geometry_types`; `crs` |
```
**R14** — 3, F9. BLOCKING
OLD
```
| F9 | F1a's keys, and the first key alone | all but the record is equal |
```
NEW
```
| F9 | F1a's keys, and the first key alone | equal: column, CRS, version, types, covering, encoding, admission record and rows. The path and the source descriptor differ, since the files do |
```
**R15** — 7, the cut. NOT BLOCKING
OLD
```
**One gate can read it in three commits:** engine with its tests; wire, literal, kernel and the summary row; notice and documents. If a gate says it cannot, the cut is after the second commit. The row then already gives the member a reader, and the notice is a second form.
```
NEW
```
**One gate can read it in three commits:** engine with its tests; wire, literal, kernel and the summary row; notice and documents. If a gate says it cannot, the cut is after the second commit. The row then already gives the member a reader, and the notice is a second form. E1 is kept whichever cut is built, and the note to ADR-015 and the KNOWN-LIMITATIONS words that speak of the row go with the second commit.
```
**R16** — 7, run R1. NOT BLOCKING
OLD
```
| R1: E1 on the base, with the fixture function | before any product code | red: I-1 |
```
NEW
```
| R1: E1 on the base, with the fixture function; the test file then holds E1, E6 and E9 alone, so that it compiles | before any product code | red: I-1 |
```
**R17** — 7, run R4. NOT BLOCKING
OLD
```
| R4: each mutation once, its changed line in the report | before the gates | a mutation whose named test stays green |
```
NEW
```
| R4: each mutation once; its changed line and every test that turned red in the report | before the gates | a mutation whose named test stays green |
```
**R18** — 1, the falsifier. NOT BLOCKING
OLD
```
**Falsifier:** a file in which a later `geo` key is taken; or one where the keys differ in a fact of 2.3 and `describe` carries `null`; or one with a single `geo` key for which the app says anything.
```
NEW
```
**Falsifier:** a file in which a later `geo` key is taken; or one where the keys differ in one of the seven facts of 2.4 and `describe` carries `null`; or one with a single `geo` key for which the app says anything.
```
**R19** — 10, L1. BLOCKING
OLD
```
- L1. Nothing is said of a difference the engine does not read, such as `edges` or `epoch`.
```
NEW
```
- L1. Nothing is said of a difference the engine does not read, such as `edges` or `epoch`, nor of two `crs` values that are both no definition.
```
**R20** — 10, L3. NOT BLOCKING
OLD
```
- L3. A file whose first key cannot be used is refused in today's words, which do not mention a sound second. Where the first gives no usable CRS and none is asserted, today's refusal says that the file declares none, although the second key may.
```
NEW
```
- L3. A file whose first key cannot be used is refused in today's words, which do not mention a sound second. Where the first gives no usable CRS and none is asserted, today's refusal says that the file declares none, although the second key may. That refusal has a node of its own, `a-refusal-says-the-file-declares-no-crs-while-its-second-geo-key-does`, S3.
```
**R21** — 10, L10. BLOCKING
OLD
```
- L10. A file name with `*` or `?`, possible outside Windows, was not looked at.
```
NEW
```
- L10. A file name with `*` or `?`, possible outside Windows, is refused at the open today (`partitioned_source_detail`) and stays so.
```
**R22** — 10, documents that become untrue, item 2. BLOCKING
OLD
```
2. **`protocol/skp/SKP-V0.md`,** the `source` line of the `describe` block, with a dated entry in section 8.
```
NEW
```
2. **`protocol/skp/SKP-V0.md`,** the `source` line of the `describe` block, with a dated entry in section 8.
3. **`KNOWN-LIMITATIONS.md`, item 83:** the sentence that notices are of three kinds, since this adds a fourth. The lists of routes in the comments of items 77 and 83 follow. The words are the advisor's.
```

## The strings, the note and the item

None of these is the human's wording. Each is a proposal for the advisor's fence.

**S-1, the advisor's words.** BLOCKING
```
This file has {n} `geo` keys, the part of it that describes its geometry, and they differ in: {names}. The app uses the first one in the file: geometry column {column}, CRS {crs}{clause}.
```
The {clause} for `caller_asserted`; the other two stay:
```
, the one given for this file by hand, because the first key gives none that the app can use
```

**S-2, the advisor's words.** BLOCKING
```
The keys do not all name the same geometry column, so a difference listed after it can be one between two columns.
```

**S-3, the advisor's words.** BLOCKING
```
This file has {n} `geo` keys, the part of it that describes its geometry. The app uses the first one in the file. It cannot use another of them by itself.
```

**S-6, the advisor's words** (follows R11). Without names:
```
{n}; the first one is used. Another cannot be used by itself.
```

| Clause | True because |
|---|---|
| "the part of it that describes its geometry" | says what a `geo` key is for, not what each one holds |
| "given for this file by hand" | an assertion comes only from a caller; a reopen and a Recover repeat the one recorded |
| "none that the app can use" | `crs::admit` admits an assertion only where the first key has no definition, absent or not an object |
| "do not all name the same geometry column" | `primary_column` is in `differs_in`, with two or more keys |
| "listed after it" | the order is fixed; `version` stands before `primary_column`, all column facts after it |
| "can be one between two columns" | each key's own column is compared; with three keys it need not be |

**The note to ADR-015, the advisor's words.** BLOCKING as missing
```
## Note <date>: a file with more than one `geo` key

*The advisor's words under the human's delegation of 2026-11-13, ruled in <id>; they are not the human's. Nothing above this heading is changed.*

1. A file can hold more than one `geo` key in its footer. In this ADR, what "the file declares" is what the first `geo` key in the file's order declares. This holds for Decisions 1 to 4 and 6 and for Amendment 1.
2. That the first one counts is a rule of this engine. It is not a rule of the format, and it does not say that the first one is right.
3. The rule stands only together with its record: at the open the engine records which of the facts it reads differ in another key, and whether another key cannot be used, and the app shows this.
4. A first key that cannot be used is refused. No other key is taken in its place.
5. So where the first key declares no CRS, an assertion is allowed, and the format's default applies, as for a file with that key alone, even if another key declares a CRS. Where such a file opens, the app shows that the keys differ in the CRS, or that another key cannot be used.
```

| Item | Checked against |
|---|---|
| 1 | `geo_from_kv`, 2.1. A definition, so Decisions 2, 3 and 6 keep their words |
| 2 | no pinned rule of the format gives it |
| 3 | 2.3 and 2.4. True with the summary row alone, so also of the first cut |
| 4 | rows 17 and 18, E6 |
| 5 | rows 8 and 20; an unreadable axis order gives `some_unusable`. A refused open shows nothing, so "Where such a file opens" is needed |

**KNOWN-LIMITATIONS, in place of what piece 2's item says of two keys, the advisor's words.** NOT BLOCKING, due before the merge
```
**A file with more than one `geo` key opens on the first one in the file.** The `geo` key is the part of a GeoParquet file that describes its geometry. Where another one differs in something the app reads, or cannot be used, a notice at the open and a line in the Source section say so. They do not say which one is right, or what the other one says. If only the format version or the bounding box differs, there is only the line. If only `edges` or `epoch` differs, which the app does not read, nothing is said. A published bundle carries what the first one says and does not mention the other. DuckDB 1.5.5 writes such a file when it is given a `geo` key in KV_METADATA; the COPY option GEOPARQUET_VERSION 'NONE' leaves only the given one.
```

| Clause | Checked against |
|---|---|
| opens on the first one | 2.1, E1 |
| "differs in something the app reads, or cannot be used" | 2.3; two unusable `crs` read as the same absence |
| notice and line | 2.5; `DescribeSummary` stands in the Source section |
| only the line | rows 4 and 11, S-T9 |
| `edges`, `epoch` | row 13, E3 |
| the bundle | 2.7 |
| DuckDB | D1 and D5, that version only |

If only the first cut is built, strike "a notice at the open and" and the sentence "If only the format version or the bounding box differs, there is only the line."; "say so. They do" becomes "says so. It does".

**Item 83, the advisor's words.** Goes with R22, and only where the notice is built
```
Notices are of four kinds: the ones an open of a project or a recovered session gives, the one about a file with more than one `geo` key, the lines a save gives, and the notice that a step was not recorded.
```
Checked: `CONDITION_ROUTES` has these three notice routes today, and `open-notice` is the fourth, raised for differences and for an unusable key.

## What goes to the advisor

1. Whole piece or first cut. My reading: the first cut ends the silent choice; the rest is an alert and advice for 349 lines and at most 8 files, plus the notice's own words in the text module.
2. Should the notice also be raised when only `bbox` or `version` differs and `crs.source` is `format-rule`? That is the one state in which the box or the version says something about the place of the data. Leaving it as ruled is also defensible, since the row does say it.
3. The words above: S-1, S-2, S-3, S-6, the note, the two KNOWN-LIMITATIONS texts.
4. Where the architect's words for the same places differ, the choice is the advisor's.

**What goes to the human:** nothing, by my reading.

## Files read

- The form, whole. On main: ADV-2026-12-23-02 and -03, ADV-2026-12-22-13, -29 and -51, the draft, the paper, the tester's report, piece 2's form, part 6 of its joined list, topics 2, 3, 9 and 10 of its narrow read, the delegation of 2026-11-13.
- Engine: `geoparquet.rs`, and parts of `dataset.rs`, `pool.rs`, `fixture.rs`, `layout.rs`, `lod.rs`. Kernel: `skp.rs` around `describe_dataset`. Protocol: `commands.rs`, fixtures, SKP-V0.
- Shell: the conditions folder, `App.tsx` at the open, reopen and recover, `DescribeSummary.tsx`, `types.ts`, `layoutConstants.ts`.
- The bundled DuckDB at the symbols of topic 3; the `parquet` and `duckdb` crates at the writer and the result.
- ADR-015, -016, -019 and -020 in part; docs/01, 02, 09 and 10 in part; KNOWN-LIMITATIONS, items 77 to 84 and by search.

## What I did not read

- The architect's report, as told.
- README, QUICKSTART and the walkthrough line by line; I searched them for the subject.
- ADR-032, ADR-034 and ADR-006 against §9.
- Piece 1's count of 272 lines over 21 files; the form's figure is taken as given.

## Departures from the brief

- One early search command began with a `cd` before a full path. It changed nothing.
- My first pair helper gave FAIL for R1 only: its search text matched two table rows, so it could not pick one. I did not edit it. I wrote R1's OLD line out in full and checked all 22 with a second script, whose output is above. Both are in D:/wt-data/names2b-fgate-1223/r/w, as `pairs.mjs` and `check-all.mjs`, beside `model.mjs`, `count.mjs` and `len2.mjs`.
- Two searches named a path that does not exist and went on without it.

No call was refused.

---

*Custodian's filing note (2026-12-23): the reviewer's form gate of the piece on two geo keys that differ, as it arrived (34320 bytes, sha256 4882213a67cdb1d31ca0606d37d81eb50ea6e84ac8ee71078e1c1ec62b6cbde3). Every outcome of a test or a mutation in it is a prediction. A script found each of its twenty-two pairs once in the fixed text of the form.*
