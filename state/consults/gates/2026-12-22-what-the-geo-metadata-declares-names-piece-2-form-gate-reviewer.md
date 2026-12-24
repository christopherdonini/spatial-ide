VERDICT: PASS WITH NOTES — piece 2, what the geo metadata declares, form gate, reviewer: blocking 6 (in 9 pairs); corrections 18; cases of the table that hold 30 of 30, cases it does not name 3; the walk against the parser 20000 texts, 0 disagreements; an ordinary writer that repeats yes: DuckDB 1.5.5, when its user passes a `geo` key of their own (by reading, no run); strings true 3 of 4; documents that become untrue 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: form-n2.md (30938 bytes, sha256 4c679f4d5b0d0254d71a0ce0a10f836391c6e326853d4b28e95c2203d3887422) at main bdda7907. Branch line: main @ bdda7907416ef8874230cef80e1da09614a70425.

REPORT PATH: state/consults/gates/2026-12-22-what-the-geo-metadata-declares-names-piece-2-form-gate-reviewer.md

Every test colour and every mutation outcome below is a PREDICTION. Nothing was built or run but my own model scripts.

# What blocks

All six are closed by the pairs. None needs a redesign.

**Correctness**
1. **Row 23 gives a second outcome to one file (R1).** It says equal repeats open. §2.3 and test R5 refuse an equal repeat whose earlier occurrence holds an unequal one.
2. **The bound on the walk's work is untrue (R5, and L11 in R14).** The form says "at most the text's length times the depth". In my model a text 123 levels deep, with a long value between two short equal twins at each level, had 189.0 times its length parsed again. Twice the depth is the true bound. With one twin per level it was 104.2 times.
3. **The advice is ruled in and forbidden here (R6, R17).** ADV-2026-12-22-47 item 2, point 5, against §2.6 and block on sight 8.
4. **The new item would say more than was run (R18).** The same ruling, point 10, against "the released version may still do it". Two probes ran: on main and on the branch `release/v0.2`. v0.1.0 was not run.

**Evidence**

5. **M14 would not turn R1 red where the form says (R9, R10).** `id` is one of the members of `crs` itself, so a walk that stops at those members still finds `crs.id` twice. No file in R1 repeats a member of an object deeper in `crs` except through a list.
6. **I-3 cannot be reached for "a corpus file" (R15, R14).** The tests that open files of other programs are all `#[ignore]`d, and Q2 does not run them.

# 1. Hash and place

Size and hash are as briefed. The text between the two lines of five dashes in draft-n2.md equals form-n2.md byte for byte.

# 2. The rulings

| Ruling | The form |
|---|---|
| ADV-05 items 1, 2 | done |
| ADV-15 item 3, points 1 to 3 | done: §2.2, S-2, §2.3 |
| point 4, the small scanner, no dependency | done |
| point 5, licence keys out | done, L2 |
| point 13, strings proposed with a clause check | done |
| ADV-29 item 2, no protocol number | none is named; none is needed |
| ADV-32 item 2, what must close | done, C1 and C2 |
| item 3, the order of keys not relied on; repeated encoding; geometry types at the open | done, §2.1 and cases 15, 16 |
| item 6, starts from the probe | done |
| ADV-47 item 2, points 1 to 4, 6, 7, 9 | done |
| point 5 | the advice is missing: R6, R17 |
| point 8 | no run owed; my finding is in topic 6 |
| point 10 | said too widely: R18 |
| items 3 to 5 | done |

**Where the advice stands best: in the engine's detail.**
- `refusalGuidance(code)` gets the code alone. `engine.geo_metadata` also covers an encoding that is not WKB, mixed kinds and case-sibling names, where the sentence would be wrong. Telling them apart in the shell needs a new field, which block on sight 5 forbids, or a match on message text.
- Today's engine messages do both. Most state facts only. `FormatDefaultContradicted` ends with advice: "Assert the CRS this file is actually in to open it".
- The human's rule of round 7 bars another module's consequence from an engine message. Advice about the file is not one.
- Cost: no further file, about 3 to 6 lines in `engine/src/geoparquet.rs`, inside the ceiling.

# 3. The code, by symbol

| Symbol | As the form says |
|---|---|
| `geo_from_kv` | yes: first match; private; returns `String` today |
| `open_inner` | yes: `read_kv_metadata`, `geo_from_kv`, `GeoMeta::parse`, `SourceLicense::from_kv`, in that order |
| `GeoMeta::parse` and its eight members | yes, all eight; an untyped `Value` |
| `CoveringBbox` | derives `Clone, Debug` only; `FieldPath` has `PartialEq`, so the derive compiles |
| `SourceLicense::from_kv` | yes, first wins |
| `format_semantics` | reads `version`, `crs_key` and `declared_crs`; untouched |
| `error_of` | `GeoMetadata` gives `geo_metadata` with no fields |

- `serde_json` is 1.0.151 in the root and shell lock files. No `indexmap` stands under it, so member order is sorted. That supports H2.

**Every other place that reads, writes or carries a `geo` key**

| Place | What it does | After the piece |
|---|---|---|
| `read_kv_metadata`, `rewrite` in `engine/src/layout.rs` | reads and carries every key, `fixture` feature | unchanged |
| `covering_of`, same file | first key, then `GeoMeta::parse` | gains S-3 and S-4 through the parse |
| `tier_footer_metadata` in `engine/src/lod.rs` | writes one key from a JSON map | unchanged; cannot repeat |
| `engine/src/fixture.rs`, five writers; the test module in `engine/src/stream.rs`; the writers in `engine/tests` | one key each | unchanged |
| `geo_key` in `engine/tests/first_batch_and_pruning.rs`; `engine/tests/admitted_integer_overflow.rs` | read the first | unchanged |
| compat-corpus scripts | read and write through a Python map | unchanged |
| kernel, bundle, `scripts/` | none found, beyond kernel tests that use the fixture | unchanged |

- **No product path reaches `GeoMeta` without `declared`.** The one product caller of `GeoMeta::parse` is `open_inner`. The kernel's catalog and `publish-bundle` open through it.
- L9 is wrong by reading. The copy statement names both keys in one struct, and DuckDB's `StructPackBind` raises "Duplicate struct entry name". The copy is never written (R13).

# 4. The table as my own model

Over every order of the keys in each case:

| Cases | Form | Model |
|---|---|---|
| 1, 2, 3, 8 | opens | opens |
| 4, 9 | S-1 | S-1, one answer in every order |
| 5, 7, 10, 30 | S-2 | S-2, one answer in every order |
| 6 | today's words | `version` missing |
| 11 `version`, 12 `primary_column`, 13 `columns` | S-3 | S-3, that path |
| 14 | S-3 | `columns.geometry` |
| 15 | S-3 | `columns.geometry.encoding`, both orders |
| 16, 17, 19, 20 | S-3 | `geometry_types`, `crs`, `bbox`, `covering` of the column |
| 18 | S-3 | `crs.id`; `crs.id.code`; `crs.coordinate_system.axis[0].direction` |
| 21, 22 | S-3 | `covering.bbox`; each of its four edges |
| 23, 24, 25, 26 | opens | opens |
| 27 | S-3 | `crs`; the column's name |
| 28 | today's words | not JSON |
| 29 | S-3 | S-3 beside a missing `primary_column` and beside a `crs` with no axes |

Printed: `HOLD 30 of 30`.

**Not named by the table (3; R1 and R2 name them)**
- Two keys of the same bytes that hold an unequal repeat. Model: S-3. It opens today.
- An equal repeat of a container with an unequal one inside. Model: S-3. Row 23 says it opens.
- `primary_column` absent or not text, beside a repeat. The scanner's second input is then undefined. Model: `version` twice gives S-3; a repeat inside `columns` does not count.

**The other shapes you asked for**

| Shape | Outcome |
|---|---|
| The primary column's name in two spellings, equal | opens |
| the same, unequal | S-3 |
| `columns` a list | today's words |
| `columns` null, then an object | S-3 `columns` |
| `primary_column` names no entry | today's words; beside a good key S-2 |
| `geo` a list, text or number | today's words, `version` missing |
| An empty value, or a key with none | case 28. DuckDB hands an absent value over as empty bytes, by `ParquetKeyValueMetadataProcessor` |

# 5. The scanner as a model

- **Run:** seed 20261222, 20000 texts, 37613177 bytes, longest 8985. 11514 had no repeat and 8486 had one. Disagreements: 0, in the answer and in which repeat is named.
- **Cut texts:** 4000. S-4 came 2270 times, a repeat was named first 1730 times, none was read as whole, nothing else was thrown.
- **"It cannot fail on accepted text":** holds in the model. `serde_json` refuses lone surrogates and control bytes before the walk sees them.
- **Depth:** read in the crate's source. The counter starts at 128 and the 128th open bracket is refused, so 127 is the deepest text accepted (R4). A recursion of 127 frames, and dropping such a value, does not threaten a stack.
- **Time:** the bound is wrong, see above. No cancel reaches this work. Only a text made for it is costly, so it becomes limit L11.
- **Memory:** in proportion to the text. The claim holds.

# 6. Ordinary files

| Writer | Two `geo` keys, or a repeated member | Ground |
|---|---|---|
| **DuckDB 1.5.5** | **Two keys, yes,** when a `COPY` with a geometry column is given `KV_METADATA {geo: ...}`. The caller's stands first and DuckDB's own is appended | read in the source vendored by `libduckdb-sys` 1.10505.0: `ParquetWriter` pushes the caller's pairs, `GeoParquetFileMetadata::Write` pushes another `geo` with no check. The defaults are V1 and conversion on |
| DuckDB, a plain `COPY` or a read written again | no: one key, old footer keys not carried | the same source |
| Writers in this repository | no | read, topic 3 |
| GeoPandas with pyarrow | no: the metadata is a map | what I know, not read |
| GDAL, QGIS | none known; a source file's footer keys are not carried | what I know, not read |
| Overture and other tools | not settled | — |
| A repeated member from any of them | none known | what I know |

**What the DuckDB file meets**
- DuckDB's key says version `1.0.0`, never a covering, and a `crs` only where the column's type carries one.
- A caller's key that declares a covering, version 1.1.0 or a CRS therefore differs in several facts. It is S-1 whatever points 1 to 4 say. My model gives: `version`, `crs`, `covering`.
- Points 1 and 2 alone refuse it only when the caller's key is 1.0.0 with no covering and the same CRS. Then a `bbox` or the order of `geometry_types` would do it, and nothing drawn would change. Points 3 and 4 are met by no writer I know.
- **Does the difference matter?** In `crs`, yes: an absent one means longitude and latitude by the format's rule. In `version` 1.0.0 against 1.1.0, no: the engine applies the same rules to both.
- Today this file opens on the caller's key, which is most likely the right one. After the piece it is refused. The writer's way out is `GEOPARQUET_VERSION 'NONE'`, by the same source.

Not settled: how common such files are. Python readers show the footer as a map, so the corpus observations cannot show a second key.

# 7. The tests

Count by script: 18 tests, 20 mutations (27 runs), ten red on the base, four green, four that do not compile there. Every test is decidable by an observable event. No existing test is weakened.

| Test | Judged |
|---|---|
| G1, G3, G5, G6, R2 to R7, K1 | sound; own reason on the base |
| G2, G4 | red for their own reason, but "opens" is not what each file does today (R7, R8) |
| R1 | one file short (R9) |
| U1, U3, U4 | sound |
| U2 | sound, but no mutation names it, and §4 says each test carries one (R11) |

- **Mutations:** all but M14 turn their named tests red, by reading.
- **An ordinary file with one key:** G3 opens one as its control, and the existing suites open many. The untracked corpus holds files from GeoPandas, DuckDB, GDAL, QGIS and Overture. `point_corpus` opens two from DuckDB, `multipolygon_corpus` the Overture one, `line_corpus` a line file.
- **The local writer** can make every file but a value that is not UTF-8, which U4 covers.
- **Pinned by no named file:** point 3 of the ruling, `columns` twice with a difference only in an unread part. R1's `columns` file could be that one.

# 8. The strings

| Clause | State | True |
|---|---|---|
| S-1, "carries {n} `geo` keys" | all | yes, equal ones counted |
| S-1, "do not say the same" | all | yes |
| S-1, "they differ in {names}" | same `primary_column` | yes |
| the same clause | **other `primary_column`** | **not always.** Two keys with the same `columns` text and another `primary_column` give `primary_column`, `crs`, `covering`. The keys agree on every column's `crs` and `covering` |
| S-2, both clauses | cases 5, 7, 10, 30 | yes |
| S-3, "more than once, with values that differ" | cases 11 to 22, 27, 29 and the unnamed ones | yes |
| S-4 | none reachable | yes; the shell's guidance for its code fits loosely |

A user who does not know the format cannot place "`geo` keys". One gloss helps.

The advisor's words:
```
S-1: this file carries {n} `geo` keys, the place where a GeoParquet file describes its geometry, and which of them is read would change: {names}. Write the file again with one `geo` key to end this refusal
```
The advisor's words:
```
S-2: this file carries {n} `geo` keys, the place where a GeoParquet file describes its geometry, and at least one of them cannot be used by itself. Write the file again with one usable `geo` key to end this refusal
```
The advisor's words:
```
S-3: the `geo` metadata gives `{path}` more than once, with values that differ. Write the file again with each name given once to end this refusal
```

Clause check of the new parts:
- "which of them is read would change" holds in every S-1 state, the failing one included.
- One key cannot meet S-1 or S-2, and a text with no repeat cannot meet S-3, so each refusal ends.
- "this refusal" promises nothing about others.
- At a reopen `shownText` cuts after 1024 units, so a very long path can cut the advice off.

S-4 stays as proposed.

# 9. Documents

- **KNOWN-LIMITATIONS.md:** nothing becomes untrue. Item 44 is the human's wording by its comment. Item 53 is marked there as a draft for the human's sight. Both stay.
- **README.md, QUICKSTART.md, frontends/shell/MANUAL-WALKTHROUGH.md:** nothing found that becomes untrue.
- **Code comment, must be fixed in the same pull request:** the comment on `InternalInconsistency` in `engine/src/error.rs` says "The only construction site is" the provenance arm. The draft names it as untrue already, and S-4 adds one more site. The file's ceiling of 6 lines may need 4 more.
- **`engine/README.md`,** "Admission: what this module refuses to open": not untrue, but it will not name this refusal.
- **The new item's purpose:** corrected by R18.

# 10. Predictions, runs, ceilings

- The ceilings add up to 1,181 over 7 files, by script. The size looks right for the change.
- I-1, I-2, I-4 to I-6 are reachable. I-3 is after R15.
- Covered by no test, and said in L10: S-1 and S-2 on the wire, a reopen, a Recover, `publish-bundle`, the app.

# 11. Posture

- (a) docs/09: changes nothing. Text of the file was parsed before; the walk is one more reader of it.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- (c) What the page may call, its commands or `capabilities/`: changes nothing.

# The pairs

**R1** — §2.1, row 23. BLOCKING
OLD
```
| 23 | Any of 11 to 22 with equal values | opens | opens | nothing is chosen |
```
NEW
```
| 23 | Any of 11 to 22 with equal values, and no unequal repeat of a member of §2.3 inside any occurrence | opens | opens | nothing is chosen |
```

**R2** — §2.1, after the table. NOT BLOCKING
OLD
```
**The rule does not rest on the order in which the footer's keys are read** (ADV-2026-12-22-32 item 3). S-1 and S-2 name no first and no second.
```
NEW
```
**The rule does not rest on the order in which the footer's keys are read** (ADV-2026-12-22-32 item 3). S-1 and S-2 name no first and no second.

**Shapes the table does not name, each with its one outcome**
- Two or more keys, all with the same bytes, that hold one of 11 to 22: **S-3**. They are one key (§2.5).
- An equal repeat of a container, one occurrence of which holds an unequal repeat of a member of §2.3: **S-3**, by the inner path.
- `primary_column` absent or not text: a repeat at the root or of `columns` gives **S-3**; nothing inside `columns` counts; with no repeat, today's words.
- `geo` that is JSON but not an object: today's words. Nothing in it counts.
- A `geo` key with an empty value or none: case 28 alone, case 5 or 10 beside another.
```

**R3** — §2.4, the input. NOT BLOCKING
OLD
```
- **Input:** the text of one `geo` value that `serde_json::from_str` has already accepted, and the primary column's name from the parsed value. **No dependency is added and no feature is turned on.**
```
NEW
```
- **Input:** the text of one `geo` value that `serde_json::from_str` has already accepted, and the primary column's name from the parsed value, or none where that is absent or not text. **No dependency is added and no feature is turned on.**
```

**R4** — §2.4, the depth. NOT BLOCKING
OLD
```
- **Depth:** `serde_json` refuses text nested deeper than its own limit, 128 by my knowledge of the crate and not read in its source. The walk goes no deeper than the text it is given. `unbounded_depth` is enabled nowhere.
```
NEW
```
- **Depth:** `serde_json` refuses text nested deeper than its own limit: its counter starts at 128 and the 128th open bracket is refused, so 127 is the deepest text accepted (`remaining_depth` and `check_recursion` in `src/de.rs` of `serde_json` 1.0.151, the version locked). The walk goes no deeper than the text it is given. `unbounded_depth` is enabled nowhere.
```

**R5** — §2.4, the time. BLOCKING
OLD
```
- **Time, by argument:** one pass over the text. A repeated value is parsed again at most once for each repeated container it stands in and once for each neighbour. So the work is at most the text's length times the depth, and with no repeat it is one pass. Names are kept in a hash map, so many members in one object do not cost the square of their number.
```
NEW
```
- **Time, by argument:** one pass over the text. A repeated value is parsed again for each repeated container it stands in, at most twice for each: once against the occurrence before it and once against the one after. So the bytes parsed again are at most twice the text's length times the depth, and with no repeat of unequal bytes there are none. Names are kept in a hash map, so many members in one object do not cost the square of their number.
```

**R6** — §2.6, the advice. BLOCKING
OLD
```
The advisor rules each after the form gates (ADV-2026-12-22-15, point 13). Each is a detail; `Display` puts `geo metadata: ` before S-1 to S-3. None gives advice.
```
NEW
```
The advisor rules each after the form gates (ADV-2026-12-22-15, point 13). Each is a detail; `Display` puts `geo metadata: ` before S-1 to S-3. S-1, S-2 and S-3 each end with one sentence that says what the user can do with the file (ADV-2026-12-22-47 item 2, point 5). It stands in the engine's detail: the shell's `refusalGuidance` is given the code alone, and `engine.geo_metadata` has other causes that the sentence would not fit.
```

**R7** — §4, G2 on the base. NOT BLOCKING
OLD
```
| G2 | `each_fact_two_geo_keys_differ_in_is_named_alone` | Eight pairs, one for each member of §2.2, both orders. `crs` by definition, and by null against absent. For `primary_column` both columns have the same entry | red: opens |
```
NEW
```
| G2 | `each_fact_two_geo_keys_differ_in_is_named_alone` | Eight pairs, one for each member of §2.2, both orders. `crs` by definition, and by null against absent. For `primary_column` both columns have the same entry | red: opens, or is refused in other words where the first key alone is refused (`crs` null) |
```

**R8** — §4, G4 on the base. NOT BLOCKING
OLD
```
| G4 | `a_geo_key_that_cannot_be_used_beside_one_that_can_is_refused_alike_in_either_order` | The bad key: not JSON; no `version`; a `crs` with no coordinate system; a repeated `crs`. S-2 in both orders | red: opens |
```
NEW
```
| G4 | `a_geo_key_that_cannot_be_used_beside_one_that_can_is_refused_alike_in_either_order` | The bad key: not JSON; no `version`; a `crs` with no coordinate system; a repeated `crs`. S-2 in both orders | red: opens with the good key first; the bad key's own words with it first |
```

**R9** — §4, R1. BLOCKING
OLD
```
| R1 | `each_member_the_engine_reads_repeated_with_other_values_is_refused_by_its_path` | 17 files: cases 11 to 22, with `encoding` in both orders, `crs`, `crs.id` and an axis inside `crs`, and all four edges. The whole message | red: opens |
```
NEW
```
| R1 | `each_member_the_engine_reads_repeated_with_other_values_is_refused_by_its_path` | 18 files: cases 11 to 22, with `encoding` in both orders, `crs`, `crs.id`, `crs.id.code` and an axis inside `crs`, and all four edges. The whole message | red: opens; with `encoding` ending as not WKB, refused in other words |
```

**R10** — §4, M14. BLOCKING
OLD
```
| M14 | The walk of `crs` stops at its own members | R1 at `crs.id` |
```
NEW
```
| M14 | The walk of `crs` stops at its own members | R1 at `crs.id.code` and at the axis |
```

**R11** — §4, a mutation for U2. NOT BLOCKING
OLD
```
| M20 | In `error_of`, the arm for `GeoMetadata` given another code | K1 |
```
NEW
```
| M20 | In `error_of`, the arm for `GeoMetadata` given another code | K1 |
| M21 | The walk returns S-4 below a depth of 64 | U2 |
```

**R12** — §5, the rule's cost. NOT BLOCKING
OLD
```
- **This rule** refuses some files that open rightly today: a right first key beside a stale second one, a right last member after a stale one, and the pairs of §2.2's last list. The engine cannot tell the right one from the stale one.
```
NEW
```
- **This rule** refuses some files that open rightly today: a right first key beside a stale second one, a right last member after a stale one, and the pairs of §2.2's last list. The engine cannot tell the right one from the stale one. One writer that makes such a file is known by reading: DuckDB 1.5.5, when a `COPY` to Parquet with a geometry column is given a `geo` key of the caller's in `KV_METADATA`, writes that key and then its own after it (`ParquetWriter` in `parquet_writer.cpp`, `GeoParquetFileMetadata::Write` in `parquet_geometry.cpp`). Such a file opens today on the caller's key and is refused after this piece wherever the two differ in a fact. No run was made of it.
```

**R13** — §5, L9. NOT BLOCKING
OLD
```
- L9. `covering_of` in `engine/src/layout.rs`, test support behind the `fixture` feature, takes the first `geo` key. A file with two that differ is refused when its rewritten copy is opened.
```
NEW
```
- L9. `covering_of` in `engine/src/layout.rs`, test support behind the `fixture` feature, takes the first `geo` key. By reading, DuckDB refuses to write its copy of a file with two `geo` keys, since the copy names both in one struct. No product path calls it.
```

**R14** — §5, L10. BLOCKING
OLD
```
- L10. No test covers: S-1 or S-2 on the wire; a project reopened or a session recovered over such a file; `publish-bundle`; the app itself; a file of another program.
```
NEW
```
- L10. No test covers: S-1 or S-2 on the wire; a project reopened or a session recovered over such a file; `publish-bundle`; the app itself; a file of another program that declares twice.
- L11. A `geo` text made for it, with a repeat at every level inside `crs`, is parsed again once or twice for each level, and no cancel reaches that. It is bounded by §2.4.
```

**R15** — §6, Q2. BLOCKING
OLD
```
| Q2 | The engine's and the kernel's whole test runs at the head | 120 minutes, or 50 MB |
```
NEW
```
| Q2 | The engine's and the kernel's whole test runs at the head, and of the engine's ignored tests the three that open files other programs wrote: `point_corpus`, `line_corpus` and `multipolygon_corpus`, each with `-- --ignored`. Without them I-3's words on a corpus file can be met by no run. `admission_p4_corpus` is left out: it writes `engine/ADMISSION-RESULTS.md` | 120 minutes, or 50 MB |
```

**R16** — §6, Q3. NOT BLOCKING
OLD
```
| Q3 | M1 to M20, one at a time, M5 eight times, each with the narrow tests it names | 180 minutes in all, or 20 MB each |
```
NEW
```
| Q3 | M1 to M21, one at a time, M5 eight times, each with the narrow tests it names | 180 minutes in all, or 20 MB each |
```

**R17** — §8, item 8. BLOCKING
OLD
```
8. A string other than the advisor's ruled one, or advice in one.
```
NEW
```
8. A string other than the advisor's ruled one.
```

**R18** — §10, the new item. BLOCKING
OLD
```
- **One new item, its purpose only.** To say: that such a file is refused at the open and under which code; which differences count and which do not; that the app cannot tell the right declaration from the stale one; that a project saved over such a file no longer opens; what the app did before, and that the released version may still do it. The words are the advisor's. It stands at the end of the list, at the number free when the piece last takes main in.
```
NEW
```
- **One new item, its purpose only.** To say: that such a file is refused at the open and under which code; which differences count and which do not; that the app cannot tell the right declaration from the stale one; that a project saved over such a file no longer opens; what the app did before, only as the probes ran it: on main and on the branch `release/v0.2`. v0.1.0 was not run, and the item says nothing of it. The words are the advisor's. It stands at the end of the list, at the number free when the piece last takes main in.
```

The check script's last line: `pairs 18, good 18, blocking 9; form after them 33541 bytes, 393 lines`. Every OLD stands once as whole lines, and no two pairs share a line.

# To the advisor
1. The three strings above. S-1 as proposed is untrue in one state.
2. DuckDB is a writer that can leave two keys (ADV-2026-12-22-47 item 2, point 8). A count of footers would say little. One file made that way with DuckDB 1.5.5 and opened on the base would settle it. I would keep the rule and name the case in the new item.
3. Whether `version` 1.0.0 against 1.1.0 alone should refuse. By my reading the engine treats the two alike.
4. The `InternalInconsistency` comment, and 4 more lines for `engine/src/error.rs`.

# To the human
Nothing. No posture matter changes and no wording of the human's is touched.

# Files read
- All inputs named in the brief; the probe report, and the first 420 lines of its test file.
- The consult in part: the opening through node 3, and the sections on harmless files, on the pieces and on open points.
- `engine/src/geoparquet.rs` to its test module. In part: `dataset.rs`, `error.rs`, `layout.rs`, `lod.rs`, `fixture.rs`, `geoarrow.rs`, `addressability.rs`, `stream.rs` in the same folder.
- `kernel/src/skp.rs` at `error_of`; `kernel/tests/mixed_kinds_open_refusal_skp.rs` in part; the four corpus tests by search.
- In the shell: `formatRefusal.ts`; `RefusalBlock.tsx`, `AdmissionPanel.tsx` and `shownText.ts` in part.
- KNOWN-LIMITATIONS.md at items 2, 9, 44 and 53, the rest by search; QUICKSTART.md, README.md, `engine/README.md` and the walkthrough in part; the corpus record.
- The release-branch probe report and its run lines, by search.
- From the cargo registry: `serde_json` 1.0.151 `de.rs` in part, `parquet` 58.4.0 in part, and DuckDB's Parquet extension and `struct_pack.cpp` in part.

# What I did not read
- The second probe's run lines; the rest of its test file; the rest of the consult.
- `kernel/src/project/strict_json.rs`; ADR texts; docs/01, docs/02 and docs/08.
- Source of GDAL, GeoPandas or pyarrow. How Recover reaches an open.

# Departures from the brief
- One search for installed Python packages started at the root of the file system, passed the tool's limit and went to the background. I did not read it or wait for it, and nothing here rests on it.
- One print was cut by the tool. I cut it and ran it again, and did not open the saved copy. Several prints were over 200 lines.
- To read DuckDB's source I unpacked parts of the vendored archive into two folders under `D:/wt-data/names2-fgate-1222/r/w` (`duck`, `duck2`), about 3 MB together. My scripts and the pairs are beside them. All can go.
- The script that writes the pairs was copied once with one change, to correct the last cell of R9. The check script was not edited.

No call was refused.

---

*Custodian's filing note (2026-12-22): the reviewer's form gate of names piece 2 on the fixed bytes of the draft's form text (30938 bytes, sha256 4c679f4d5b0d0254d71a0ce0a10f836391c6e326853d4b28e95c2203d3887422), as it arrived, its lines without the two-space indent the message frame adds (28261 bytes, sha256 7acc42c11fb377cac822aa43c32c625745ff8dac523d742de43276e094fe483f). The custodian stopped the search the report names under its departures. No pair is applied yet: the form is committed once, after both gates and the advisor's ruling.*
