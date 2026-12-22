NAMES PIECE 2 FORM DRAFTED AT bdda7907: cases in the rule table 30, refused 22, open 8; facts compared 8; scanner lines about 170; strings owed 4; tests 18; mutations 20; files 7; product lines about 290; test lines about 850; wire unchanged (one existing code gains three messages); timed run not owed (open point 8); documents that become untrue 0, one new KNOWN-LIMITATIONS item owed; posture (a) changes nothing (b) changes nothing (c) changes nothing, fewer files open; open points 10

**Found otherwise than the consult and the probe say, by symbol**
1. **A second reader takes the first `geo` key: `covering_of` in `engine/src/layout.rs`.** It is behind the `fixture` feature and its own header calls it test support, never a product path. The form leaves it alone and says so (L9).
2. **Encoding is silent in the other order, by reading.** The probe ran WKB then geoarrow.polygon, which is refused. geoarrow.polygon then WKB would open with no word, since the last value wins. No run shows it; R1 covers both orders.
3. **The engine's CRS text is already in one member order.** No `Cargo.lock` I searched lists `indexmap` under `serde_json`, and no `Cargo.toml` names `preserve_order`. So `crs.to_string()` writes members sorted, and two definitions that differ only in member order give one text. This is a reading; G3 pins it.
4. **The reuse lookup printed no prior art, but the repository holds a reader that refuses duplicate keys:** `parse` in `kernel/src/project/strict_json.rs`. It cannot serve. The kernel depends on the engine, not the reverse; it also refuses every duplicate, equal or not. The form names it.
5. **The kernel's test build has no Parquet writer.** The wire test can make a repeated member through `DeclaredTypes::Json`, but not a file with two `geo` keys. The wire test covers S-3 only.
6. **A `geo` value that is not UTF-8 cannot be written by the probe's writer,** whose key-value type I take to hold text. That case is a unit test.
7. **The consult says 4 to 5 files; this form has 7,** counting two documents and the kernel test.
8. **Side fact, not this piece's:** the doc comment of `InternalInconsistency` in `engine/src/error.rs` names one construction site, and the code has more.

-----
# What the `geo` metadata declares: a file that declares it twice is refused: preregistration, full form

Path: governance/forms/engine/WHAT-THE-GEO-METADATA-DECLARES-TWICE-IS-REFUSED-FULL-PREREGISTRATION.md

- **Title and authority.** The PLAN nodes `wrong-values-file-two-geo-keys-that-disagree` and `wrong-values-file-duplicate-keys-inside-the-geo-json`. Piece 2 of the names consult, placed by ADV-2026-12-22-15, graded S2 by ADV-2026-12-22-05 items 1 and 2, the grades kept by ADV-2026-12-22-32.
- **Governed by:** docs/01 (CRS is a type); docs/05, CRS engine; ADR-015 §4 and Amendment 1; ADR-032; ADR-034; `governance/AUTONOMY.md` §21a and §21c; `docs/PREREGISTRATION-TEMPLATE.md`.
- **Grounds** (ADV-2026-11-18-02 item 2): architecture.
- **Drafted by** lead-data, by reading only. It decides nothing that a gate, the advisor or the human decides.
- **Base:** main at `bdda7907416ef8874230cef80e1da09614a70425`. The build is cut from main after the form gates and after piece 1 has merged.
- **Committed before any code.** Append-only once committed. An amendment made after an outcome was seen says so in its first line.
- **Prior art.** The reuse lookup printed `No prior art recorded for "geoparquet metadata duplicate geo key". Research it before planning an implementation.` and `No prior art recorded for "duplicate json member detection". Research it before planning an implementation.` That research is the names consult and the probe report of 2026-12-22 (§0). In the tree, `kernel/src/project/strict_json.rs` refuses duplicate keys in the app's own files. It is not used: the kernel depends on the engine, and it refuses equal repeats too.

## §0. Disclosure

**Sources:** `state/consults/2026-12-22-the-open-chooses-among-a-files-declarations-and-names-the-file-does-not-hold-lead-data-consult.md` and `state/consults/2026-12-22-the-geo-metadatas-silent-choices-and-renamed-columns-one-engine-probe-tester-report.md`.

**Facts from the probe** (engine only, small files of ten rows)
- Two `geo` keys that differ opened on the first, in both orders, with no word. In one order an area query gave wrong rows.
- 15 members were repeated with unequal values. 14 opened with no word. The repeated encoding was refused for its last value's own sake.
- `edges`, `orientation` and `epoch` are repeated without effect: the engine does not read them.
- Every file with an equal repeat opened as its single-valued twin.
- Seven files gave wrong rows with no error.

**Facts from the code**
- `geo_from_kv` returns the first `geo` value. `serde_json`'s untyped `Value` keeps the last of repeated members.
- `GeoMeta::parse` reads only the primary column's entry.

**Hypotheses this form does not hide**
- H1. geoarrow.polygon then WKB opens with no word today. By reading; R1 tests it.
- H2. Two CRS definitions that differ only in member order give one text in `GeoMeta`. By reading; G3 tests it.
- H3. A key that does not parse is passed over today when it stands second. By reading; G4 tests it.

This piece measures nothing, so no drive is named.

## §1. Claims

May claim, once the tests pass:
- **C1.** No open succeeds on a file whose `geo` keys differ in a fact the engine takes from them.
- **C2.** No open succeeds on a file that repeats, with unequal values, a member of `geo` that the engine reads.
- **C3.** The outcome and the words are the same in any order of the `geo` keys.
- **C4.** A file with one `geo` key and no repeated member opens, or is refused, as before and in the same words.
- **C5.** The refusal reaches the wire as `engine.geo_metadata` with no fields.

May not claim: anything about speed; that a single declaration is right; anything about the release branch; anything about files other programs write.

**Falsifier:** a file whose `geo` keys give two different `GeoMeta` values and that this build opens; or a file with an unequal repeat of a member §2.3 lists that this build opens. One such file falsifies C1 or C2.

## §2. The change

### §2.1 The rule in one table

"Today" is the probe's result unless marked (r), which means by reading. S-1 to S-3 are in §2.6.

| # | The file | Today | After | Why |
|---|---|---|---|---|
| 1 | One `geo` key, no repeat | as it is | the same | nothing is chosen |
| 2 | Two keys, same bytes | opens | opens, as one key | one declaration |
| 3 | Two keys, other bytes, same facts | opens (r) | opens | whichever is taken, the facts are the same |
| 4 | Two keys that differ in a fact, either order | opens on the first | **S-1** | the app would show one against the other |
| 5 | Two keys, one not usable by itself, either order | second bad: opens (r); first bad: that key's own words (r) | **S-2** | ADV-2026-12-22-15, point 2 |
| 6 | Two keys, same bytes, not usable | that fault's words (r) | the same | case 2 |
| 7 | Two different keys, neither usable | the first one's words (r) | **S-2** | no order is relied on |
| 8 | Three keys, same facts | opens (r) | opens | case 3 |
| 9 | Three usable keys, any one different, any order | opens on the first (r) | **S-1** | case 4 |
| 10 | Three keys, any one not usable, any order | as case 5 (r) | **S-2** | case 5 comes before case 4 |
| 11 | `version` repeated, unequal | opens on the last | **S-3** | it decides which format rules apply |
| 12 | `primary_column` | opens on the last, wrong rows | **S-3** | it names the geometry |
| 13 | `columns` | the same | **S-3** | it holds all the rest |
| 14 | The primary column's name twice inside `columns` | the same | **S-3** | the same |
| 15 | `encoding`, either order | WKB last: opens (r); other last: refused as not WKB | **S-3** | the repeat is the fault |
| 16 | `geometry_types` | opens; the stream then fails | **S-3** | said at the open instead |
| 17 | `crs` | opens on the last | **S-3** | the reference system |
| 18 | Any member at any depth inside `crs` | `crs.id`: opens on the last; deeper (r) the same | **S-3** | the whole definition is recorded |
| 19 | `bbox` of the column | opens; which one won was not seen | **S-3** | the open's coordinate check can read it |
| 20 | `covering` | opens on the last, wrong rows | **S-3** | it decides an area's rows |
| 21 | `covering.bbox` | the same | **S-3** | the same |
| 22 | `xmin`, `ymin`, `xmax` or `ymax` inside it | `xmin`: a mixed covering, wrong rows | **S-3** | the same |
| 23 | Any of 11 to 22 with equal values | opens | opens | nothing is chosen |
| 24 | `edges`, `orientation`, `epoch`, unequal | opens | opens | the engine reads none |
| 25 | A repeat of another unread member: `creator`, another covering kind, a member of a column that is not primary | opens (r) | opens | the same |
| 26 | The name of a column that is not primary, twice | opens (r) | opens | the same |
| 27 | One of 11 to 22 under two spellings of one name (`crs`, `\u0063rs`) | opens on the last (r) | **S-3** | they are one name in JSON |
| 28 | Text that is not JSON, in the only key | refused, today's words | the same | nothing can be scanned |
| 29 | One of 11 to 22 beside another fault of `geo` | that fault's words | **S-3** | the fault is judged on a value that was chosen |
| 30 | One of 11 to 22 inside one of two different keys | (r) opens, or as case 5 | **S-2** | that key is not usable by itself |

**The rule does not rest on the order in which the footer's keys are read** (ADV-2026-12-22-32 item 3). S-1 and S-2 name no first and no second.

### §2.2 What "agree" means

Keys agree when `GeoMeta::parse` gives equal values for all eight of its members (ADV-2026-12-22-15, point 1):

| Member | Compared as | Name in S-1 |
|---|---|---|
| `version` | text, byte for byte | `version` |
| `primary_column` | text | `primary_column` |
| `encoding` | text, letter case counts | `encoding` |
| `geometry_types` | absent, or the list in its order | `geometry_types` |
| `declared_crs` | identifier, definition text, axis order | `crs` |
| `crs_key` | declared, null or absent | `crs` |
| `covering` | absent, or four paths, segment by segment | `covering` |
| `bbox` | absent, or four numbers | `bbox` |

**Two keys can differ in these and still agree**
- Order of members, white space, and escapes in text.
- `creator`, `edges`, `orientation`, `epoch`, and any member the engine does not read.
- Everything about a column that is not primary.
- Covering kinds other than `bbox`.
- The z values of a six-value `bbox`; `1` against `1.0` inside `bbox`; two `bbox` values that are both not a shape the engine reads, or one such value against no `bbox`.
- A `crs` of `null` against one that is neither an object nor null. Both are read as no usable definition.

**Two keys differ in these although a reader may call them alike, and are refused**
- `WKB` against `wkb`, which the engine reads alike.
- `geometry_types` in another order.
- No `crs` key against a full definition of longitude and latitude. The engine makes no finding that two definitions are equivalent (ADR-015 §4 and §7).
- `1` against `1.0` inside `crs`.
- `bbox` alone, though the open uses it only where a format rule applied.
- Covering paths that differ only in letter case.

### §2.3 The members that count for a repeat

- At the root: `version`, `primary_column`, `columns`.
- Inside `columns`: the name equal to the value of `primary_column`.
- Inside that column: `encoding`, `geometry_types`, `crs`, `covering`, `bbox`.
- Inside `covering`: `bbox`. Inside that: `xmin`, `ymin`, `xmax`, `ymax`.
- Inside `crs`: every member at every depth, also inside lists.

**Equal** means the two parsed values are equal: member order and white space do not count, `1` and `1.0` differ. A repeated container is compared whole, so `columns` twice, with a difference only in a part that is not read, is refused. Each occurrence of a repeated container is also walked, so a repeat inside an earlier one is found.

**Which repeat is named,** when a file has several: the one whose second value ends first in the text.

### §2.4 The scanner, private in `engine/src/geoparquet.rs`

- **Input:** the text of one `geo` value that `serde_json::from_str` has already accepted, and the primary column's name from the parsed value. **No dependency is added and no feature is turned on.**
- **It walks the bytes.** It enters only the objects of §2.3, and everything inside `crs`. It skips any other value by counting brackets outside strings.
- **Strings:** a backslash skips the byte after it. A byte of a multi-byte character is never a quote or a backslash, so the walk cannot be misled by one.
- **Names:** a name with no backslash is taken as it stands. A name with one is decoded by `serde_json::from_str::<String>`. So two spellings of one name are one name.
- **Numbers, `true`, `false`, `null`:** skipped to the next comma, closing bracket or white space. The scanner interprets no number.
- **On a repeat:** the new value's bytes are compared with the previous occurrence's. If they differ, both are parsed and compared as values.
- **Depth:** `serde_json` refuses text nested deeper than its own limit, 128 by my knowledge of the crate and not read in its source. The walk goes no deeper than the text it is given. `unbounded_depth` is enabled nowhere.
- **It cannot fail on accepted text,** because it relies only on what the JSON grammar fixes. If it meets a byte it does not expect, it returns `EngineError::InternalInconsistency` with S-4. It never panics and never lets the file open.
- **Time, by argument:** one pass over the text. A repeated value is parsed again at most once for each repeated container it stands in and once for each neighbour. So the work is at most the text's length times the depth, and with no repeat it is one pass. Names are kept in a hash map, so many members in one object do not cost the square of their number.
- **Memory, by argument:** names and slices of the objects now open, and at most two parsed values at a time. It stays in proportion to the text, which is already in memory twice, as bytes and as a parsed value.

### §2.5 Code

**`engine/src/geoparquet.rs`**
- `GeoMeta::parse` calls the scanner after the text is accepted as JSON and before any member is read. Its signature stays.
- One new function, `pub(crate) fn declared(values: &[&[u8]]) -> Result<GeoMeta>`:
  1. Values with the same bytes are taken once. The number of all keys is kept for the message.
  2. One value left: `GeoMeta::parse`, with today's words for a value that is not UTF-8.
  3. More than one: each is parsed. An `InternalInconsistency` is returned as it is. Any other failure gives S-2.
  4. All usable: each is compared with one of them. The members that differ, over all keys, are named in the order of §2.2. None: that `GeoMeta`. Any: S-1.
- The compare takes `GeoMeta` apart by a pattern that lists every member, so a member added later does not compile until it is placed.
- `CoveringBbox` gains `PartialEq`.

**`engine/src/dataset.rs`**
- `geo_from_kv` collects every value whose key is `geo` and returns `declared(..)`. With none, today's refusal, word for word.
- `open_inner` calls it at the same place. The next line, `GeoMeta::parse`, goes.

**`engine/src/error.rs`:** the doc comment of `GeoMetadata` names the two new causes. No variant.

**`engine/README.md`:** the owner's index gains pointers to `declared` and to the new item.

### §2.6 The strings, proposals

The advisor rules each after the form gates (ADV-2026-12-22-15, point 13). Each is a detail; `Display` puts `geo metadata: ` before S-1 to S-3. None gives advice.

| Id | Proposal | Clause check |
|---|---|---|
| S-1 | this file carries {n} \`geo\` keys that do not say the same: they differ in {names} | {n}: all `geo` keys, equal ones counted. {names}: §2.2's names in its order, each once. Where `primary_column` differs, the later names compare what each key says of its own primary column. |
| S-2 | this file carries {n} \`geo\` keys, and at least one of them cannot be used by itself | "cannot be used": `GeoMeta::parse` refuses it, or it is not UTF-8. It names no inner fault, because which one would depend on the order. |
| S-3 | the \`geo\` metadata gives \`{path}\` more than once, with values that differ | {path}: from the root, joined by dots, list places as `[0]`, for example `columns.geometry.crs.id`. Each part goes through `render_visible_escape`. |
| S-4 | \`geo\` was accepted as JSON, but the check for repeated members could not read it at byte {n} | Reached by no accepted text, by argument. `Display` puts `internal inconsistency: ` before it. |

**The repeated encoding.** Today's words for it are the refusal of an encoding that is not WKB. They stay, unchanged, for a file that declares one such encoding. A file that repeats it unequally gets S-3 in both orders.

### §2.7 Where the refusal stands

1. Before it, unchanged: a path to more than one file, an unreadable file, a path that is not UTF-8, the connection, the footer's read.
2. Then: no `geo` key; S-1, S-2 or S-3; then today's refusals of a single `geo`, in their order.
3. After it, unchanged: the encoding, the geometry types, the assertion's own shape, no CRS declared, an assertion against a declaration, the axis order, the schema, the names, the covering, the coordinate check, the identity.

- **A CRS assertion** does not change the refusal. It could not choose between two declarations: ADR-015 §4 never lets one override a declaration.
- **A declared identity, or a set-aside of `id`,** does not change it either.
- **A cancel:** this stands where every refusal of `geo` stands today, before the first step a cancel reaches. An open cancelled already is refused as such a file, as it is today for a `geo` that is not JSON. Every later step ends as cancelled as before. No step becomes unreachable by a cancel but the walk itself, which stands beside the parse that a cancel does not reach today.

### §2.8 The wire and the window

- **The wire does not change.** `error_of` in `kernel/src/skp.rs` already maps `GeoMetadata` to `engine.geo_metadata` with no fields. No request, reply, code, field or literal changes. No protocol file is touched.
- **At an open,** `RefusalBlock` shows the code and the message. `refusalGuidance` has nothing for this code, and `formFamilyForCode` opens no form.
- **At a reopen,** the same block, with the message passed through `shownText`, which cuts a very long one.
- **A project saved over such a file is refused at its reopen,** where today it opens on the silent choice.
- No shell or kernel product code changes.

## §3. Files the tests open

- **Engine:** a local writer in the new test file, in the probe's style: `ArrowWriter`, any list of key-value pairs, `geo` as text. Ten rows; `id`, `geometry`, `geom_far`, `bbox`, `bbox_far`; EPSG:2056 from `fixture::LV95_PROJJSON` and EPSG:3857 from `engine/tests/data/epsg3857.projjson`.
- **Kernel:** `fixture::write_geoparquet`, with `DeclaredTypes::Json` given `["Polygon"],"geometry_types":["Point"]`. That writes the member twice. No fixture function is added.
- **From the probe:** K1, K2, K3 and all its member cases, unequal and equal.
- **Left out:** its area queries for each wrong-row file, since no such file opens any more. G3 keeps one area query for a file that opens. The probe's cases on renamed columns are piece 3's.

## §4. Tests

Each test carries its mutation in its doc comment. **Every colour is a prediction.**

**`engine/tests/geo_metadata_declared_twice.rs` (new), through the public open**

| Id | Test | File and assertion | On the base |
|---|---|---|---|
| G1 | `two_geo_keys_that_disagree_are_refused_alike_in_either_order` | K1 and K2. The variant and the whole message, equal in both; it names `primary_column`, `crs`, `covering` | red: opens |
| G2 | `each_fact_two_geo_keys_differ_in_is_named_alone` | Eight pairs, one for each member of §2.2, both orders. `crs` by definition, and by null against absent. For `primary_column` both columns have the same entry | red: opens |
| G3 | `geo_keys_that_say_the_same_open_as_one` | Same bytes; then other member order (also inside `crs`), spacing, escapes, another `creator`, `edges`, `epoch`, another entry for the column that is not primary, other z values. Column, CRS, covering, types, version and the ids of one area equal the single-key file's | green |
| G4 | `a_geo_key_that_cannot_be_used_beside_one_that_can_is_refused_alike_in_either_order` | The bad key: not JSON; no `version`; a `crs` with no coordinate system; a repeated `crs`. S-2 in both orders | red: opens |
| G5 | `three_geo_keys_give_one_answer_in_every_order` | Two that agree and one that differs: S-1 with 3, in every order. One good, one different, one bad: S-2 in every order. Three that agree open | red: opens |
| G6 | `two_equal_geo_keys_that_cannot_be_used_keep_the_words_of_one` | No `version`, twice: today's words | green |
| R1 | `each_member_the_engine_reads_repeated_with_other_values_is_refused_by_its_path` | 17 files: cases 11 to 22, with `encoding` in both orders, `crs`, `crs.id` and an axis inside `crs`, and all four edges. The whole message | red: opens |
| R2 | `a_member_repeated_with_equal_values_opens` | The same members, equal; one with other spacing and member order | green |
| R3 | `a_repeated_member_the_engine_does_not_read_opens` | `edges`, `orientation`, `epoch`, `creator`, a second covering kind, and for the column that is not primary its `encoding` and its name | green |
| R4 | `two_spellings_of_one_name_are_one_member` | `crs` and `\u0063rs`; the column's name in two spellings | red: opens |
| R5 | `a_repeat_inside_an_earlier_equal_value_is_refused` | `covering` twice, equal as parsed, the first with `bbox` twice, unequal | red: opens |
| R6 | `the_refusal_does_not_depend_on_an_assertion_an_identity_or_another_fault` | A repeated `crs`: plain, with an assertion, with a declared identity, with `id` set aside. Then a repeated `crs` whose last value has no coordinate system. S-3 in all | red |
| R7 | `a_cancelled_open_of_such_a_file_is_refused_and_of_a_sound_file_is_cancelled` | A token cancelled before the open. K1: S-1. A sound file: `Cancelled` | red: `Cancelled` |

**`engine/src/geoparquet.rs`, in-file**

| Id | Test | Assertion | On the base |
|---|---|---|---|
| U1 | `the_walk_reads_every_form_json_allows` | Quotes, backslashes, brackets and commas inside strings; surrogate pairs; exponents; empty containers; every white space. No repeat found, and a repeat placed after them is found | does not compile |
| U2 | `the_walk_reads_the_deepest_and_a_very_wide_text` | Lists nested to the deepest that `serde_json` accepts inside `crs`; an object of 100,000 members, the last repeating the first | does not compile |
| U3 | `the_walk_answers_text_that_is_not_json_with_an_error` | Cut and malformed texts: `InternalInconsistency`, no panic | does not compile |
| U4 | `a_geo_value_that_is_not_utf8_is_refused_alone_and_beside_another` | `declared` on bytes. Alone: today's words. Beside a good one, both orders: S-2 | does not compile |

**`kernel/tests/geo_metadata_declared_twice_skp.rs` (new), through `SkpHost::open_dataset`**

| Id | Test | Assertion | On the base |
|---|---|---|---|
| K1 | `a_repeated_geo_member_is_refused_on_the_wire_as_geo_metadata` | `engine.geo_metadata`, the whole message with S-3 for `columns.geometry.geometry_types`, no fields | red: opens |

### Existing tests that change

None. By search, every writer of a `geo` key in `engine/src` and `engine/tests` writes exactly one, and the texts read there hold no repeated member.

### Mutations. Each effect is a prediction.

| Id | The line changed | Turns red |
|---|---|---|
| M1 | `declared` returns the first usable value with no compare | G1, G2, G5, R7 |
| M2 | A key that fails is passed over | G4, G5, U4 |
| M3 | The first failing key's own error is returned | G4, G5, U4 |
| M4 | Values with the same bytes are not taken once | G6 |
| M5 | The compare of one member deleted, once for each of the eight | G2 at that pair |
| M6 | The keys compared as text | G3 |
| M7 | The number counts different texts only (G5 has a file with two equal keys and one other) | G5 |
| M8 | The scanner's call in `GeoMeta::parse` deleted | R1, R4, R5, R6, K1, and G4 at its repeat |
| M9 | Any repeat refused, equal or not | R2 |
| M10 | A repeat compared by its bytes only | R2 at the other spacing |
| M11 | Every member counts, read or not | R3 |
| M12 | A name with a backslash not decoded | R4 |
| M13 | Only the last occurrence of a container walked | R5 |
| M14 | The walk of `crs` stops at its own members | R1 at `crs.id` |
| M15 | Lists inside `crs` not entered | R1 at the axis |
| M16 | The edges cut to `xmin` | R1 at `ymin` |
| M17 | The scanner called at the end of `GeoMeta::parse` | R6 at the last file |
| M18 | A backslash in a string does not skip the next byte | U1 |
| M19 | An unexpected byte ends the walk as if all were read | U3 |
| M20 | In `error_of`, the arm for `GeoMetadata` given another code | K1 |

The report gives each changed line. A record that a mutation was seen red names its run.

## §5. Predictions, unchanged, invalidators, limits

**Predictions**
- P-1. On the base, ten tests are red: G1, G2, G4, G5, R1, R4 to R7 and K1. G3, G6, R2 and R3 are green. U1 to U4 do not compile there.
- P-2. Every existing test of the engine and the kernel passes with no edit.
- P-3. K1 passes with no change to `error_of`.

**Declared unchanged:** every existing message; every variant, wire code and field; the statements of an open, their number and order; the licence keys (`SourceLicense::from_kv`); `format_semantics`, `judge_covering`, `check_geometry_column` and `sanity_check`; every stream; the data plane.

**Invalidators, each stops the build and goes to the advisor**
- I-1. G3, G6, R2 or R3 red on the base.
- I-2. K1's or K2's file refused on the base.
- I-3. An existing test or a corpus file whose outcome changes.
- I-4. Any need for a statement, a read, a dependency or a `serde_json` feature.
- I-5. An accepted text on which the walk returns S-4.
- I-6. Two definitions that differ only in member order found unequal (H2).

**Files a wider or narrower rule would hurt, and what this rule costs**
- **A wider rule,** every repeat or every second key refused, would refuse files in which nothing is chosen: cases 2, 3, 8 and 23 to 26. They stay open.
- **This rule** refuses some files that open rightly today: a right first key beside a stale second one, a right last member after a stale one, and the pairs of §2.2's last list. The engine cannot tell the right one from the stale one.

**Declared limits: what stays as it is or stays wrong**
- L1. A single declaration that is itself wrong opens as today.
- L2. Repeated `license`, `attribution` and `redistribution` keys: the first wins unsaid. They are the node `file-repeated-license-attribution-and-redistribution-keys-the-first-wins-unsaid`.
- L3. `epoch`, `edges`, `orientation` and all else the engine does not read can disagree with no word (item 44 says that the engine reads neither `epoch` nor `edges`).
- L4. A stored bounding box that does not fit its feature is item 90's matter.
- L5. Repeated names among the file's own columns are item 53's and piece 3's.
- L6. S-2 does not say what is wrong with the key.
- L7. A file with several repeats is told of one.
- L8. A path in S-3 can be as long as the file's own names. At an open the message is not cut, as with today's messages that carry a name.
- L9. `covering_of` in `engine/src/layout.rs`, test support behind the `fixture` feature, takes the first `geo` key. A file with two that differ is refused when its rewritten copy is opened.
- L10. No test covers: S-1 or S-2 on the wire; a project reopened or a session recovered over such a file; `publish-bundle`; the app itself; a file of another program.

**No added read.** `open_inner` issues the same statements in the same order.

## §6. Runs, and why no timed run

| Run | What | Stop at |
|---|---|---|
| Q1 | The new engine and kernel tests on the base, U1 to U4 left out | 60 minutes, or a log over 20 MB |
| Q2 | The engine's and the kernel's whole test runs at the head | 120 minutes, or 50 MB |
| Q3 | M1 to M20, one at a time, M5 eight times, each with the narrow tests it names | 180 minutes in all, or 20 MB each |

These are stops, not estimates. A run that reaches one is reported, not repeated.

**No measured run is owed.** The piece makes no claim about speed in either direction. It adds no read and no statement. It adds one walk over a text the open already parses, and a parse only for a second, different key. docs/08 has a target for the cold open of a large file, and that text's length does not grow with the rows. The consult asks for timed opens; that is an open point for the advisor, not settled here.

## §7. Ceilings

Insertions plus deletions, comments and tests counted, by `git diff --numstat origin/main...HEAD`. This form is not counted.

| File | Ceiling |
|---|---|
| `engine/src/geoparquet.rs`, about 250 product and 130 test | 380 |
| `engine/src/dataset.rs` | 45 |
| `engine/src/error.rs` (doc comment) | 6 |
| `engine/README.md` | 8 |
| `KNOWN-LIMITATIONS.md` | 12 |
| `engine/tests/geo_metadata_declared_twice.rs` (new) | 640 |
| `kernel/tests/geo_metadata_declared_twice_skp.rs` (new) | 90 |
| **Total** | **1,181 over 7 files** |

The new code declares no constant and no limit of its own.

**One gate can read this.** If the build passes 1,181 lines it stops and splits: first the repeats (`GeoMeta::parse`, the scanner, R1 to R6, U1 to U3, K1), then the keys (`declared`, G1 to G6, R7, U4). In that order, because S-2 counts a key with a repeat as not usable.

## §8. Block on sight

1. A change on the release branch, in a `Cargo.toml`, a lockfile or a CI workflow.
2. A new statement, read or connection at the open.
3. An outcome or a word that depends on the order of the `geo` keys.
4. A repeat with equal values refused, or a repeat of an unread member refused.
5. A new `EngineError` variant, wire code, field or public item.
6. A protocol file or a protocol literal touched.
7. A changed word in an existing message.
8. A string other than the advisor's ruled one, or advice in one.
9. A walk that can panic, or that lets a file open on an unexpected byte.
10. A licence key read in another way.
11. A finding that two CRS definitions are equivalent.
12. A change to kernel or shell product code.
13. A changed assertion in an existing test.
14. A claim about speed.

## §9. Gates, posture, the three rules

- **Form gates:** the architect and the reviewer. The advisor then rules S-1 to S-4 and the new item.
- **Build gates:** the reviewer and the architect, after Q1 to Q3.

**Posture,** the drafter's reading; each gate says its own:
- (a) **docs/09: changes nothing.** No text of the file or of a caller newly reaches SQL, the network or a file.
- (b) **How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.** No ticket, frame, origin or field of it.
- (c) **What the page may call, its commands and `capabilities/`: changes nothing.** `open_dataset` keeps its members. Fewer files open.

**The human's three rules** (the design direction of 2026-12-17, item 5; ADV-2026-12-17-39 item 4). Rule one, rule two, rule three: not touched. No shell code changes. The window shows such a file's refusal in the block that already exists.

**Drafter's checks**
- ADR-006: an open is not an undoable operation, and no class changes.
- docs/02: the decision is the engine's, the kernel passes it on, the shell shows it.
- No ADR is amended, and none needs a note by this reading.
- Every new function has a product caller, `open_inner`.

## §10. Order and records

- **After piece 1 of the names group,** which changes `engine/src/dataset.rs`, `engine/src/error.rs`, `engine/README.md` and `KNOWN-LIMITATIONS.md`.
- **Not beside `engine-open-neighbour-reads-unbound-to-cancel`:** both change `engine/src/dataset.rs`, near `read_kv_metadata`.
- **Not beside P-A of the covering fix.** By its form the two share `engine/README.md`; P-A's code is in `engine/src/stream.rs`. P-B of that fix shares `KNOWN-LIMITATIONS.md`.
- **Not beside piece 3** (ADV-2026-12-22-15).
- **`KNOWN-LIMITATIONS.md`:** no existing sentence becomes untrue. Items 3, 44 and 53 stay word for word. Item 53's text is marked as a draft for the human's sight, and item 44's is the human's.
- **One new item, its purpose only.** To say: that such a file is refused at the open and under which code; which differences count and which do not; that the app cannot tell the right declaration from the stale one; that a project saved over such a file no longer opens; what the app did before, and that the released version may still do it. The words are the advisor's. It stands at the end of the list, at the number free when the piece last takes main in.
- The PLAN nodes are kept by the custodian. The branch carries no PLAN file and no generated file.

## §11. Amendments

None.
-----

**Open points for the advisor, each with my default**
1. **Does `bbox` alone make two keys disagree?** Default: yes, as ADV-2026-12-22-15 point 1 has it. The cost is a file with a stale second `bbox`, although the open uses that member only where a format rule applied.
2. **`WKB` against `wkb`, and `geometry_types` in another order.** Default: they disagree, text for text.
3. **A repeated container that differs only in a part the engine does not read** (`columns` twice, with another `edges`). Default: refused. It follows the words of point 3, and it keeps the compare simple.
4. **Any member inside `crs` counts, also a remark or a name.** Default: yes, since the whole definition is recorded and shown on.
5. **S-2 with no inner detail.** Default: none, because it would depend on the order. The other way is to list every key's fault, sorted.
6. **A repeat beside another fault now gets S-3 instead of that fault's words.** Default: yes.
7. **S-4 as `InternalInconsistency`.** Default: yes. The shell's guidance for that code says the fault is the program's, which fits.
8. **The consult's timed opens and its count of ordinary files with two keys or repeats.** Default: neither is owed by this form. If the count is wanted, it is a separate read of footers by the tester, before the build.
9. **`covering_of` in `engine/src/layout.rs`.** Default: left alone, L9.
10. **The new item's sentence about v0.1.0.** Default: say only what has been run. The probe ran on main alone.

**What a reading cannot settle**
- The colours of all 18 tests and the effect of every mutation.
- Cases marked (r) in §2.1, H1 to H3 above all.
- `serde_json`'s nesting limit, and that a 100,000-member object is quick enough for a unit test.
- How often ordinary files carry two `geo` keys or a repeated member.
- What the app's window shows for such a file at a reopen or a Recover.

**Files read,** under D:/wt/read-main-bdda7907 unless said
- The rulings ADV-2026-12-22-05, -15, -29, -32 and ADV-2026-12-16-19; the consult; the probe's report and its test file.
- `engine/src/geoparquet.rs` whole. In part: `engine/src/dataset.rs`, `error.rs`, `layout.rs`, `geoarrow.rs`, `crs.rs`, `addressability.rs`, `fixture.rs`, `lib.rs`; the two `Cargo.toml` files of the engine and the kernel, by search.
- `kernel/src/skp.rs` at `error_of`; the head of `kernel/src/project/strict_json.rs`; `kernel/tests/mixed_kinds_open_refusal_skp.rs` whole.
- In the shell: `formatRefusal.ts` and `RefusalBlock.tsx` whole; `AdmissionPanel.tsx`, `openProject.ts` and `shownText.ts` in part.
- `KNOWN-LIMITATIONS.md` items 1 to 9, 44, 53, 87, 88, 90 and 105; docs/05 in part; `governance/AUTONOMY.md` §21; the template; `.claude/agents/architect.md`.
- D:/wt-data/names2-form-1222/form-p1.md and reuse.txt.
- C:/dev/spatial-ide/governance/forms/engine/COVERING-UNPLACED-ROWS-STATEMENT-AND-COUNT-FULL-PREREGISTRATION.md, by search for file names only. It is not in the tree at bdda7907, so I read it in the main checkout as it stood.

**What I did not read**
- The probe's run lines after line 138 of 813; its report covers those cases.
- docs/01, docs/02, docs/08 and ADR-015 beyond search hits; ADR-032 and ADR-034 beyond their mentions; docs/06 and docs/09. The document that owns the engine's formats is docs/05, by what I read there.
- The two long lines on this code in `frontends/shell/MANUAL-WALKTHROUGH.md`, which the search did not print.
- How Recover reaches an open, and `publish-bundle`'s own code.
- `serde_json`'s source. No run was made.

REPORT PATH: state/drafts/2026-12-22-what-the-geo-metadata-declares-names-piece-2-full-form-lead-data-draft.md

No call was refused.

---

*Filed by the custodian as lead-data's draft, for the advisor and not a form in force. It came as the agent's final message on 2026-12-22, saved without the two-space indent the message frame adds (36830 bytes, sha256 ea029729d494e45e0d6bf069c1fce92b83f64727226cb76ae11411e80e5a7fa9). Its ten open points go to the advisor before the form gates.*
