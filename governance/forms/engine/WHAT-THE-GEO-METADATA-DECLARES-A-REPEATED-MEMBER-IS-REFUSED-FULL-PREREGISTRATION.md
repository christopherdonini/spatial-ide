# What the `geo` metadata declares: a member the engine reads, repeated inside it with unequal values, is refused: preregistration, full form

Path: governance/forms/engine/WHAT-THE-GEO-METADATA-DECLARES-A-REPEATED-MEMBER-IS-REFUSED-FULL-PREREGISTRATION.md

- **Title and authority.** The PLAN node `wrong-values-file-duplicate-keys-inside-the-geo-json`. Piece 2 of the names consult, placed by ADV-2026-12-22-15, graded S2 by ADV-2026-12-22-05 item 2, the grade kept by ADV-2026-12-22-32. The drafter's ten points stand as ADV-2026-12-22-47 item 2 has them, as far as they speak of a repeated member. ADV-2026-12-22-51 cut the piece in two: this form keeps the repeated member, and two `geo` keys that differ go to a later piece, the proposed node `two-geo-keys-that-differ-open-on-the-first-and-the-app-says-so`.
- **Labels gone with the cut, the others keep theirs:** claim C1, hypotheses H2 and H3, rows 2 to 10 and 30 of §2.1, §2.2, strings S-1 and S-2, tests G1 to G6 and U4, mutations M1 to M7, invalidators I-2 and I-6, and limit L6.
- **Governed by:** docs/01 (CRS is a type); docs/05, CRS engine; ADR-015 §4 and Amendment 1; ADR-032; ADR-034; `governance/AUTONOMY.md` §21a and §21c; `docs/PREREGISTRATION-TEMPLATE.md`.
- **Grounds** (ADV-2026-11-18-02 item 2): architecture.
- **Drafted by** lead-data, by reading only. It decides nothing that a gate, the advisor or the human decides.
- **Base:** main at `bdda7907416ef8874230cef80e1da09614a70425`. The build is cut from main after the form gates and after piece 1 has merged.
- **Committed before any code.** Append-only once committed. An amendment made after an outcome was seen says so in its first line.
- **Prior art.** The reuse lookup printed `No prior art recorded for "geoparquet metadata duplicate geo key". Research it before planning an implementation.` and `No prior art recorded for "duplicate json member detection". Research it before planning an implementation.` That research is the names consult and the probe report of 2026-12-22 (§0). In the tree, `kernel/src/project/strict_json.rs` refuses duplicate keys in the app's own files. It is not used: the kernel depends on the engine, and it refuses equal repeats too.

## §0. Disclosure

**Sources:** `state/consults/2026-12-22-the-open-chooses-among-a-files-declarations-and-names-the-file-does-not-hold-lead-data-consult.md` and `state/consults/2026-12-22-the-geo-metadatas-silent-choices-and-renamed-columns-one-engine-probe-tester-report.md`. For the cut: `state/consults/2026-12-22-a-file-duckdb-writes-with-the-users-own-geo-key-one-engine-run-tester-report.md` and `state/consults/2026-12-22-a-file-that-declares-its-geometry-twice-refuse-or-open-and-say-so-lead-data-paper.md`.

**Facts from the probe** (engine only, small files of ten rows)
- Two `geo` keys that differ: in this probe, and in the later run on files that DuckDB wrote, the first was taken at every read, and nothing is shown. This piece leaves that as it is (ADV-2026-12-22-51 item 1).
- 15 members were repeated with unequal values. 14 opened with no word. The repeated encoding was refused for its last value's own sake.
- `edges`, `orientation` and `epoch` are repeated without effect: the engine does not read them.
- Every file with an equal repeat opened as its single-valued twin.
- Seven files gave wrong rows with no error.

**Facts from the code**
- `geo_from_kv` returns the first `geo` value. `serde_json`'s untyped `Value` keeps the last of repeated members.
- `GeoMeta::parse` reads only the primary column's entry.

**Hypotheses this form does not hide**
- H1. geoarrow.polygon then WKB opens with no word today. By reading; R1 tests it.

This piece measures nothing, so no drive is named.

## §1. Claims

May claim, once the tests pass:
- **C2.** No open succeeds on a file whose `geo` value, the one the open takes, repeats with unequal values a member that §2.3 lists.
- **C3.** Whether the open refuses for a repeat does not depend on the order in which the members stand in that value, or on which of the unequal values stands last. §2.1 says what this does not cover.
- **C4.** A file whose `geo` value, the one the open takes, repeats no such member with unequal values opens, or is refused, as before and in the same words.
- **C5.** The refusal reaches the wire as `engine.geo_metadata` with no fields.

May not claim: anything about speed; that a single declaration is right; anything about the release branch; anything about files other programs write; anything about a file with two `geo` keys beyond what §0, §2.1 and L12 say.

**Falsifier:** a file whose `geo` value, the one the open takes, holds an unequal repeat of a member §2.3 lists, and that this build opens: it falsifies C2. Or two such values that differ only in the order of their members, outside the exception §2.1 names, one of them refused for a repeat and the other not: they falsify C3.

## §2. The change

### §2.1 The rule in one table

"Today" is the probe's result unless marked (r), which means by reading. S-3 is in §2.6. Every row speaks of the one `geo` value the open takes.

| # | The file | Today | After | Why |
|---|---|---|---|---|
| 1 | One `geo` key, no repeat | as it is | the same | nothing is chosen |
| 11 | `version` repeated, unequal | opens on the last | **S-3** | it decides which format rules apply |
| 12 | `primary_column` | opens on the last, wrong rows | **S-3** | it names the geometry |
| 13 | `columns` | the same | **S-3** | it holds all the rest |
| 14 | The primary column's name twice inside `columns` | the same | **S-3** | the same |
| 15 | `encoding`, either order | WKB last: opens (r); other last: refused as not WKB | **S-3** | the repeat is the fault |
| 16 | `geometry_types` | opens; the stream then fails | **S-3** | said at the open instead |
| 17 | `crs` | opens on the last | **S-3** | the reference system |
| 18 | Any member at any depth inside a `crs` that is an object | `crs.id`: opens on the last; deeper (r) the same | **S-3** | the whole definition is recorded |
| 19 | `bbox` of the column | opens; which one won was not seen | **S-3** | the open's coordinate check can read it |
| 20 | `covering` | opens on the last, wrong rows | **S-3** | it decides an area's rows |
| 21 | `covering.bbox` | the same | **S-3** | the same |
| 22 | `xmin`, `ymin`, `xmax` or `ymax` inside it | `xmin`: a mixed covering, wrong rows | **S-3** | the same |
| 23 | Any of 11 to 22 with equal values, and no unequal repeat of a member of §2.3 inside any occurrence (R5) | opens | opens | nothing is chosen |
| 24 | `edges`, `orientation`, `epoch`, unequal | opens | opens | the engine reads none |
| 25 | A repeat of another unread member: `creator`, another covering kind, a member of a column that is not primary | opens (r) | opens | the same |
| 26 | The name of a column that is not primary, twice | opens (r) | opens | the same |
| 27 | One of 11 to 22 under two spellings of one name (`crs`, `\u0063rs`) | opens on the last (r) | **S-3** | they are one name in JSON |
| 28 | Text that is not JSON | refused, today's words | the same | nothing can be scanned |
| 29 | One of 11 to 22 beside another fault of `geo` | that fault's words | **S-3**, except where `primary_column` is missing, is not text or is not in `columns`: a repeat inside a column is then not reached, and that fault's words stay | the fault is judged on a value that was chosen; in the exception no column can be picked to walk |
| 31 | JSON that is not an object | refused, today's words on `version` (r) | the same | the walk enters no object |
| 32 | No usable primary column, and no repeat | that fault's words (r) | the same | nothing is chosen |
| 33 | A `geo` key with no value | read as an empty text, not JSON (r) | the same | case 28 |
| 34 | `crs` twice, both text or both lists, unequal | opens or is refused as no usable definition (r) | **S-3** | a repeat is judged on values, not on what the engine makes of them |
| 35 | An equal repeat of a container, one occurrence of which holds an unequal repeat of a member of §2.3 | opens (r) | **S-3**, by the inner path | each occurrence is walked (R5) |

**What the answer rests on** (ADV-2026-12-22-51 item 3)
- **The order of the members does not count, with one exception.** A repeat of a member §2.3 lists is refused whichever of its values stands last, and wherever the member stands. Where several members are repeated, the path named follows their order (§2.3); the refusal does not. The exception: a container that is itself repeated is compared as parsed, so where it holds an unequal repeat of a member §2.3 does not list, such as `edges`, the last of those values counts, and their order can decide whether the two containers are equal. In a container given once, such a repeat is no ground for a refusal in any order.
- **Keys of other names in the footer do not count,** in any order. Only the `geo` value is walked.
- **Of two `geo` keys only the one the open takes is walked.** By reading, `geo_from_kv` takes the first that `read_kv_metadata` hands it. That this is the file's first was so at every read of the runs; no reading here shows it, and it is a question for the later piece (ADV-2026-12-22-51 item 5). A repeat in the key taken is refused with S-3. A repeat only in the other is passed over, and the key taken decides the open. So for such a file the answer does depend on which key is taken, as everything the open takes from it does. This piece leaves that as it is (L12).

### §2.3 The members that count for a repeat

- At the root: `version`, `primary_column`, `columns`.
- Inside `columns`: the name equal to the value of `primary_column`.
- Inside that column: `encoding`, `geometry_types`, `crs`, `covering`, `bbox`.
- Inside `covering`: `bbox`. Inside that: `xmin`, `ymin`, `xmax`, `ymax`.
- Inside `crs`, where it is an object: every member at every depth, also inside lists. From a `crs` of another kind the engine reads no member (`GeoMeta::parse`), so none counts there.

**Equal** means the two parsed values are equal: member order and white space do not count, `1` and `1.0` differ. A repeated container is compared whole, so `columns` twice, with a difference only in a part that is not read, is refused. Each occurrence of a repeated container is also walked, so a repeat inside an earlier one is found.

**Which repeat is named,** when a file has several: the one whose second value ends first in the text.

### §2.4 The scanner, private in `engine/src/geoparquet.rs`

- **Input:** the text of the one `geo` value the open takes, which `serde_json::from_str` has already accepted, and the primary column's name from the parsed value, or none where that is absent or not text. The name is known before the walk starts, so `primary_column` may stand anywhere. Without a name, only the root's members are checked. A root, a `crs` or another member that is not the object §2.3 expects is skipped as a value; it never gives S-4. **No dependency is added and no feature is turned on.**
- **It walks the bytes.** It enters only the objects of §2.3, and everything inside `crs`. It skips any other value by counting brackets outside strings.
- **Strings:** a backslash skips the byte after it. A byte of a multi-byte character is never a quote or a backslash, so the walk cannot be misled by one.
- **Names:** a name with no backslash is taken as it stands. A name with one is decoded by `serde_json::from_str::<String>`. So two spellings of one name are one name.
- **Numbers, `true`, `false`, `null`:** skipped to the next comma, closing bracket or white space. The scanner interprets no number.
- **On a repeat:** the new value's bytes are compared with the previous occurrence's. If they differ, both are parsed and compared as values.
- **Depth:** `serde_json` refuses text nested deeper than its own limit: its counter starts at 128 and the 128th open bracket is refused, so 127 is the deepest text accepted (`remaining_depth` and `check_recursion` in `src/de.rs` of `serde_json` 1.0.151, the version locked). The walk goes no deeper than the text it is given. `unbounded_depth` is enabled nowhere.
- **It cannot fail on accepted text,** because it relies only on what the JSON grammar fixes. If it meets a byte it does not expect, or if `serde_json` refuses a name or a value the walk hands back to it, it returns `EngineError::InternalInconsistency` with S-4. It never panics and never lets the file open.
- **Time, by argument:** one pass over the text. A repeated value is parsed again for each repeated container it stands in, at most twice for each: once against the occurrence before it and once against the one after. So the bytes parsed again are at most twice the text's length times the depth, and with no repeat of unequal bytes there are none. Names are kept in a hash map, so many members in one object do not cost the square of their number.
- **Memory, by argument:** names and slices of the objects now open, and at most two parsed values at a time. It stays in proportion to the text, which is already in memory twice, as bytes and as a parsed value.

### §2.5 Code

**`engine/src/geoparquet.rs`**
- `GeoMeta::parse` calls the scanner after the text is accepted as JSON and before any member is judged. Its signature stays. An unequal repeat is returned as `EngineError::GeoMetadata` with S-3.

**`engine/src/dataset.rs`:** no change. `geo_from_kv` goes on returning the first `geo` value, and `open_inner` goes on handing it to `GeoMeta::parse`.

**`engine/src/error.rs`:** two doc comments, no variant. The one of `GeoMetadata` names the new cause. The one of `InternalInconsistency` says that it has one construction site; that is untrue today and S-4 adds a site, so the sentence is corrected.

**`engine/README.md`:** the owner's index gains pointers to the check for repeated members and to the new item.

### §2.6 The strings, by label

The words of S-3 and S-4 are the advisor's, by a fence in the ruling on this piece's joined list (ADV-2026-12-22-51 item 4). This form holds only their facts.

| Id | When | Facts |
|---|---|---|
| S-3 | A member of §2.3 is repeated with unequal values | A detail; `Display` puts `geo metadata: ` before it. It holds {path}: from the root, joined by dots, list places as `[0]`, for example `columns.geometry.crs.id`. Each part goes through `render_visible_escape`. It says what the user can do with the file (ADV-2026-12-22-47 item 2, point 5), and it does not say which value is right. |
| S-4 | The walk meets a byte it does not expect | A detail; `Display` puts `internal inconsistency: ` before it. It holds {n}, the byte's place counted from 0. Reached by no accepted text, by argument. |

**Where the sentence on what the user can do stands:** in the engine's detail, and not in the shell's `refusalGuidance`. `refusalGuidance` is given the code alone, and `engine.geo_metadata` is also the code of refusals for which the sentence would be untrue. A code or a field of its own would change the wire. No shell file enters.

**The repeated encoding.** Today's words for it are the refusal of an encoding that is not WKB. They stay, unchanged, for a file that declares one such encoding. A file that repeats it unequally gets S-3 in both orders.

### §2.7 Where the refusal stands

1. Before it, unchanged: a path to more than one file, an unreadable file, a path that is not UTF-8, the connection, the footer's read.
2. Then: no `geo` key, a value that is not UTF-8, or text that is not JSON, each in today's words; then S-3; then today's other refusals of `geo`, in their order.
3. After it, unchanged: the encoding, the geometry types, the assertion's own shape, no CRS declared, an assertion against a declaration, the axis order, the schema, the names, the covering, the coordinate check, the identity.

- **A CRS assertion** does not change the refusal, whichever member is repeated. It could not choose between two `crs` values: ADR-015 §4 refuses an assertion over a file that declares a CRS. Where neither value is a definition, the refusal stands because the values differ, not because of ADR-015 §4.
- **A declared identity, or a set-aside of `id`,** does not change it either.
- **A cancel:** this stands where every refusal of `geo` stands today, before the first step a cancel reaches. An open cancelled already is refused as such a file, as it is today for a `geo` that is not JSON. Every later step ends as cancelled as before. No step becomes unreachable by a cancel but the walk itself, which stands beside the parse that a cancel does not reach today.

### §2.8 The wire and the window

- **The wire does not change.** `error_of` in `kernel/src/skp.rs` already maps `GeoMetadata` to `engine.geo_metadata` with no fields. No request, reply, code, field or literal changes. No protocol file is touched.
- **At an open,** `RefusalBlock` shows the code and the message. `refusalGuidance` has nothing for this code, and `formFamilyForCode` opens no form.
- **At a reopen,** the same block, with the message passed through `shownText`, which cuts a very long one.
- **A project saved over such a file is refused at its reopen,** where today it opens on the silent choice. So is a Recover after a crash that opens such a file, by reading; item 76 of KNOWN-LIMITATIONS already says that Recover is refused if the file cannot be opened.
- No shell or kernel product code changes.

## §3. Files the tests open

- **Engine:** a local writer in the new test file, in the probe's style: `ArrowWriter`, one `geo` key, its value written as given text. Ten rows; `id`, `geometry`, `geom_far`, `bbox`, `bbox_far`; EPSG:2056 from `fixture::LV95_PROJJSON` and EPSG:3857 from `engine/tests/data/epsg3857.projjson`.
- **Kernel:** `fixture::write_geoparquet`, with `DeclaredTypes::Json` given `["Polygon"],"geometry_types":["Point"]`. That writes the member twice. No fixture function is added.
- **From the probe:** all its member cases, unequal and equal.
- **Left out:** its files with two `geo` keys (L12), and its area queries, since no file with an unequal repeat of a member the engine reads opens any more. The probe's cases on renamed columns are piece 3's.

## §4. Tests

Each test carries its mutation in its doc comment. **Every colour is a prediction.**

**`engine/tests/geo_metadata_declared_twice.rs` (new), through the public open**

| Id | Test | File and assertion | On the base |
|---|---|---|---|
| R1 | `each_member_the_engine_reads_repeated_with_other_values_is_refused_by_its_path` | 18 files: cases 11 to 22, with `encoding` in both orders, `crs`, `crs.id`, `crs.id.code` and the `unit` of an axis inside `crs`, and all four edges. In the file for `columns` the two values differ only in `edges`, which the engine does not read. The whole message, S-3 with its path | red: opens; with `encoding` ending as not WKB, refused in other words |
| R2 | `a_member_repeated_with_equal_values_opens` | The same members, equal; one with other spacing and member order. Each opens with the column, CRS, covering, types and version of the file that gives every member once | green |
| R3 | `a_repeated_member_the_engine_does_not_read_opens` | `edges`, `orientation`, `epoch`, `creator`, a second covering kind, and for the column that is not primary its `encoding` and its name | green |
| R4 | `two_spellings_of_one_name_are_one_member` | `crs` and `\u0063rs`; the column's name in two spellings | red: opens |
| R5 | `a_repeat_inside_an_earlier_equal_value_is_refused` | `covering` twice, equal as parsed, the first with `bbox` twice, unequal | red: opens |
| R6 | `the_refusal_does_not_depend_on_an_assertion_an_identity_or_another_fault` | A repeated `crs`: plain, with its two values the other way round, with `primary_column` written after `columns`, with an assertion, with a declared identity, with `id` set aside. Then a repeated `crs` whose last value has no coordinate system. S-3 in all | red |
| R7 | `a_cancelled_open_of_such_a_file_is_refused_and_of_a_sound_file_is_cancelled` | A token cancelled before the open. A repeated `crs`: S-3. A sound file: `Cancelled` | red: `Cancelled` |

**`engine/src/geoparquet.rs`, in-file**

| Id | Test | Assertion | On the base |
|---|---|---|---|
| U1 | `the_walk_reads_every_form_json_allows` | Quotes, backslashes, brackets and commas inside strings; surrogate pairs; exponents; empty containers; every white space. No repeat found, and a repeat placed after them is found | does not compile |
| U2 | `the_walk_reads_the_deepest_and_a_very_wide_text` | Lists nested to the deepest that `serde_json` accepts inside `crs`; an object of 100,000 members, the last repeating the first | does not compile |
| U3 | `the_walk_answers_text_that_is_not_json_with_an_error` | Cut texts, and texts with a fault in a place the walk interprets (a name, a colon, a comma, a bracket), that hold no repeat before the fault: `InternalInconsistency` with S-4, no panic. A fault inside a number or a word is not the walk's to find (§2.4) | does not compile |

**`kernel/tests/geo_metadata_declared_twice_skp.rs` (new), through `SkpHost::open_dataset`**

| Id | Test | Assertion | On the base |
|---|---|---|---|
| K1 | `a_repeated_geo_member_is_refused_on_the_wire_as_geo_metadata` | `engine.geo_metadata`, the whole message with S-3 for `columns.geometry.geometry_types`, no fields | red: opens |

### Existing tests that change

None. By search, every writer of a `geo` key in `engine/src` and `engine/tests` writes exactly one, and the texts read there hold no repeated member.

### Mutations. Each effect is a prediction.

| Id | The line changed | Turns red |
|---|---|---|
| M8 | The scanner's call in `GeoMeta::parse` deleted | R1, R4, R5, R6, R7, K1 |
| M9 | Any repeat refused, equal or not | R2 |
| M10 | A repeat compared by its bytes only | R2 at the other spacing |
| M11 | Every member counts, read or not | R3 |
| M12 | A name with a backslash not decoded | R4 |
| M13 | Only the last occurrence of a container walked | R5 |
| M14 | The walk of `crs` stops at its own members | R1 at `crs.id.code` and at the axis |
| M15 | Lists inside `crs` not entered | R1 at the axis |
| M16 | The edges cut to `xmin` | R1 at `ymin` |
| M17 | The scanner called at the end of `GeoMeta::parse` | R6 at the last file |
| M18 | A backslash in a string does not skip the next byte | U1 |
| M19 | An unexpected byte ends the walk as if all were read | U3 |
| M20 | In `error_of`, the arm for `GeoMetadata` given another code | K1 |
| M21 | The walk returns S-4 below a depth of 64 | U2 |

The report gives each changed line. A record that a mutation was seen red names its run.

## §5. Predictions, unchanged, invalidators, limits

**Predictions**
- P-1. On the base, six tests are red: R1, R4 to R7 and K1. R2 and R3 are green. U1 to U3 do not compile there.
- P-2. Every existing test of the engine and the kernel passes with no edit.
- P-3. K1 passes with no change to `error_of`.

**Declared unchanged:** every existing message; every variant, wire code and field; which of several `geo` keys the open takes, and that nothing is said of the others; the statements of an open, their number and order; the licence keys (`SourceLicense::from_kv`); `format_semantics`, `judge_covering`, `check_geometry_column` and `sanity_check`; every stream; the data plane.

**Invalidators, each stops the build and goes to the advisor**
- I-1. R2 or R3 red on the base.
- I-3. An existing test or a corpus file whose outcome changes.
- I-4. Any need for a statement, a read, a dependency or a `serde_json` feature.
- I-5. An accepted text on which the walk returns S-4.

**Files a wider or narrower rule would hurt, and what this rule costs**
- **A wider rule,** every repeat refused, would refuse files in which nothing is chosen: cases 23 to 26. They stay open.
- **This rule** refuses some files that open rightly today: those in which the last value of a repeated member is the right one, after a stale one. The engine cannot tell the right one from the stale one. Neither form gate knows of an ordinary writer that makes such a file.

**Declared limits: what stays as it is or stays wrong**
- L1. A single declaration that is itself wrong opens as today.
- L2. Repeated `license`, `attribution` and `redistribution` keys: the first wins unsaid. They are the node `file-repeated-license-attribution-and-redistribution-keys-the-first-wins-unsaid`.
- L3. `epoch`, `edges`, `orientation` and all else the engine does not read can disagree with no word (item 44 says that the engine reads neither `epoch` nor `edges`).
- L4. A stored bounding box that does not fit its feature is item 90's matter.
- L5. Repeated names among the file's own columns are item 53's and piece 3's.
- L7. A file with several repeats is told of one.
- L8. A path in S-3 can be as long as the file's own names. At an open the message is not cut, as with today's messages that carry a name. At a reopen `shownText` cuts a very long one, so its last sentences, on what the user can do, can be lost there.
- L9. `covering_of` in `engine/src/layout.rs`, test support behind the `fixture` feature, takes the first `geo` key. No product path calls it. It is left alone here and has a node of its own, `the-layout-reader-takes-the-first-of-two-geo-keys` (ADV-2026-12-22-47 item 2, point 9). It calls `GeoMeta::parse`, so a repeated member is refused there too, with S-3.
- L10. No test covers: a project reopened or a session recovered over such a file; `publish-bundle`; `slice-host`; the app itself; a file of another program that repeats a member; a file with two `geo` keys.
- L11. A `geo` text made for it, with a repeat at every level inside `crs`, is parsed again once or twice for each level, and no cancel reaches that. It is bounded by §2.4.
- L12. Two `geo` keys that differ: the first was taken at every read, and nothing is shown. That stays until the later piece, the proposed node `two-geo-keys-that-differ-open-on-the-first-and-the-app-says-so` (ADV-2026-12-22-51 items 1 and 5), and KNOWN-LIMITATIONS says it. A repeat in a `geo` key that the open does not take is not seen (§2.1).

**No added read.** `open_inner` issues the same statements in the same order.

## §6. Runs, and why no timed run

| Run | What | Stop at |
|---|---|---|
| Q1 | The new engine and kernel tests on the base, U1 to U3 left out | 60 minutes, or a log over 20 MB |
| Q2 | The engine's and the kernel's whole test runs at the head, and of the engine's ignored tests the three that open files other programs wrote: `point_corpus`, `line_corpus` and `multipolygon_corpus`, each with `-- --ignored`. Without them I-3's words on a corpus file can be met by no run. `admission_p4_corpus` is left out: it writes `engine/ADMISSION-RESULTS.md` | 120 minutes, or 50 MB |
| Q3 | M8 to M21, one at a time, each with the narrow tests it names | 120 minutes in all, or 20 MB each |

These are stops, not estimates. A run that reaches one is reported, not repeated.

**No measured run is owed.** The piece makes no claim about speed in either direction. It adds no read and no statement. It adds one walk over a text the open already parses, and a second parse only of a value that is repeated with other bytes. docs/08 has a target for the cold open of a large file, and that text's length does not grow with the rows. The consult asks for timed opens; the advisor ruled that neither they nor a count of footers is owed by this form (ADV-2026-12-22-47 item 2, point 8).

## §7. Ceilings

Insertions plus deletions, comments and tests counted, by `git diff --numstat origin/main...HEAD`. This form is not counted.

| File | Ceiling |
|---|---|
| `engine/src/geoparquet.rs`, about 200 product and 110 test | 310 |
| `engine/src/error.rs` (two doc comments) | 10 |
| `engine/README.md` | 8 |
| `KNOWN-LIMITATIONS.md` | 12 |
| `engine/tests/geo_metadata_declared_twice.rs` (new) | 520 |
| `kernel/tests/geo_metadata_declared_twice_skp.rs` (new) | 90 |
| **Total** | **950 over 6 files** |

The new code declares no constant and no limit of its own.

**One gate can read this.** If the build passes 950 lines, or needs a file that is not in this table, it stops and goes to the advisor.

## §8. Block on sight

1. A change on the release branch, in a `Cargo.toml`, a lockfile or a CI workflow.
2. A new statement, read or connection at the open.
3. A refusal for a repeat that depends on the order of the members outside the exception §2.1 names, or a change in which of several `geo` keys the open takes.
4. A repeat with equal values refused, or a repeat of an unread member refused.
5. A new `EngineError` variant, wire code, field or public item.
6. A protocol file or a protocol literal touched.
7. A changed word in an existing message.
8. A string other than the advisor's ruled one, or one that says which value is the right one.
9. A walk that can panic, or that lets a file open on an unexpected byte.
10. A licence key read in another way.
11. A finding that two CRS definitions are equivalent.
12. A change to kernel or shell product code.
13. A changed assertion in an existing test.
14. A claim about speed.

## §9. Gates, posture, the three rules

- **Form gates:** the architect and the reviewer, each PASS WITH NOTES on the form before the cut. The architect joined their pairs for the narrowed piece, and the reviewer reads that list narrowly (ADV-2026-12-22-51 item 3). The advisor rules S-3, S-4 and the new item as fences.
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
- Every new function has a product caller: `open_inner`, through `GeoMeta::parse`.

## §10. Order and records

- **After piece 1 of the names group,** which changes `engine/src/dataset.rs`, `engine/src/error.rs`, `engine/README.md` and `KNOWN-LIMITATIONS.md`.
- **Not beside `engine-open-neighbour-reads-unbound-to-cancel`** (ADV-2026-12-22-15 item 1). That node changes `engine/src/dataset.rs`, which this piece no longer does; the ruling holds until it is changed.
- **Beside P-A of the covering fix,** by the advisor's word in the message that came with ADV-2026-12-23-01. By P-A's form the two share `engine/README.md` and no code; P-A's code is in `engine/src/stream.rs`. Each is built in its own worktree and its own build folder. This piece merges first, and P-A's branch takes main in after it. P-B of that fix shares `KNOWN-LIMITATIONS.md`.
- **Not beside piece 3** (ADV-2026-12-22-15).
- **The later piece, two keys told to the user,** has a form of its own and stands behind the covering fix (ADV-2026-12-22-51 item 5). This piece does not wait for it.
- **`KNOWN-LIMITATIONS.md`:** no existing sentence becomes untrue. Items 3, 44 and 53 stay word for word. Item 53's text is marked as a draft for the human's sight, and item 44's is the human's.
- **One new item, its purpose only.**
  - Of a repeated member, to say: that such a file is refused at the open and under which code; which members count and which do not; that the app cannot tell the right value from the stale one, and what ends the refusal; that a project saved over such a file no longer opens; what the engine did before, only as the probes ran it, on `main` and on the branch `release/v0.2`.
  - Of two `geo` keys, to say: that the first was taken at every read of the runs and nothing is shown; how such a file comes about with DuckDB, as the run showed it; and the setting that writes one key only, `GEOPARQUET_VERSION 'NONE'` (ADV-2026-12-22-51 item 4).
  - Its comment says that the probes ran the engine and not the app, and that the sentence on a project rests on reading (L10). v0.1.0 was not run, and the item says nothing of it.
  - The words are the advisor's, by a fence. It stands at the end of the list, at the number free when the piece last takes main in.
- The PLAN nodes are kept by the custodian. The branch carries no PLAN file and no generated file.

## §11. Amendments

None.

### Amendment 1: budget overrun, §7 not edited (class 8), with the closing record of the build

Written by the custodian after the outcome was seen. References and figures only; sections 0 to 10 are not edited.

- **The piece:** branch `cut/a-repeated-geo-member-is-refused`, pull request 471, head 1b9d077fffb69251c8ca2be803ade3e0eb36f758, over main 7fd44e88416a28574b0168f242f120042dd310a4. Commits: 8ae6d5e8c, 7e042390b, 0262e2205, 43d732556 (main taken in), 74b97b361 (words only), 1b9d077ff (one word of one comment).
- **Class 8, the ceilings of section 7.**
  - The total: declared 950, final 951, by `git diff --numstat 7fd44e884...1b9d077ff`. The build stood at 952 and passed the form's own stop without stopping, because the worker's report added its six figures up to 948. The reviewer's build gate found it. ADV-2026-12-23-17 item 1 sets the stop to 960.
  - `engine/src/geoparquet.rs`: declared 310, final 352. The reason: the product part is 255 lines where about 200 were declared, and the tests in the file are 97 of 110. The scanner of section 2.4, with a refusal at every byte it does not expect, took more lines than the form counted.
  - No other row is passed, and no test was thinned.
- **Class 2, the mutations M13 and M21.** The worker's M13 entered a container only where its name had been seen before, which is wider than section 4's words, and its M21 counted the path's length and not the depth. The reviewer applied both as section 4 words them, at 43d732556: M13 turns R5 red alone, M21 turns U2 red at the deepest list. The recorded lines beside the tests name those runs.
- **A limit found by the gates, for section 5.** L13: in the shipped app the JSON reader's raw-value feature is on, and an object whose only member has the reserved name `$serde_json::private::RawValue` is read as the JSON inside that member's text. The check sees only a text there, so a repeat inside it is taken by its last value without a word. The PLAN node is `the-json-readers-reserved-name-hides-a-repeated-geo-member-in-the-shipped-app`. By reading; no file of this kind was run.
- **A second reading of the same kind.** A coordinate system definition that the user pastes, and that gives a member twice, is read by its last value. The PLAN node is `a-pasted-crs-definition-that-gives-a-member-twice-is-read-by-its-last-value`. Both nodes stand by ADV-2026-12-23-17 item 6.
- **Cases no test holds,** by the reviewer's gate, part 8: `1` and `1.0` given for one entry; a `crs` that is a list with a repeat inside, opened with an assertion; a repeat inside a column while `primary_column` is missing; `crs` twice, both text or both lists; three occurrences. The reviewer's port of the walk covered the five.
- **And by the architect's build gate, part 7:** rows 31 to 34 of section 2.1 and the exception of its row 29; S-4 on the wire, which no accepted text reaches; the engine with the feature set the shell builds it with.
- **The gates:** the two build gates, each PASS WITH NOTES at 43d732556 (state/consults/gates/2026-12-23-what-the-geo-metadata-declares-names-piece-2-build-gate-architect.md and state/consults/gates/2026-12-23-what-the-geo-metadata-declares-names-piece-2-build-gate-reviewer.md); the narrow read of 74b97b361, PASS WITH NOTES (state/consults/gates/2026-12-23-what-the-geo-metadata-declares-names-piece-2-narrow-read-reviewer.md), whose one word is the commit 1b9d077ff. That commit got no further read, by the advisor's word. The worker's two reports are state/consults/gates/2026-12-23-what-the-geo-metadata-declares-names-piece-2-build-worker-report.md and state/consults/gates/2026-12-23-what-the-geo-metadata-declares-names-piece-2-main-in-worker-report.md.
- **CI at the head:** all twelve checks green on 1b9d077ff, each at its first attempt. The Rust workspace is run 51295559212: Windows job 158457292659, macOS job 158457293266 and Ubuntu job 158457293369, each with 12 steps. The others are the runs 51295559072, 51295559238, 51295558844, 51295558888, 51295559111, 51295559253, 51295546437.
