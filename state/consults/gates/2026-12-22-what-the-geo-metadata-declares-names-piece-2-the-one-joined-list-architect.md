VERDICT: ONE LIST — names piece 2, narrowed to the repeated member: pairs 54, blocking 51; from the architect's 16: used 5, merged 8, left out 0, to the later piece 3; from the reviewer's 18: used 7, merged 8, left out 0, to the later piece 3; the answer rests on no order no: inside one `geo` key it rests on none, but of two `geo` keys only the first is walked, so a repeat is refused when it stands in the first and passed over when it stands in the second; claims 4; tests 11; mutations 14; product files 2, lines 210; test files 2, lines 620; strings proposed 3; posture (a) changes nothing (b) changes nothing (c) changes nothing; ADR note needed no; points for the advisor 3
Reviewed: main @ 392023837de035d1ee624c60aa6d3040c4488d32, and form-n2.md (30938 bytes, sha256 4c679f4d5b0d0254d71a0ce0a10f836391c6e326853d4b28e95c2203d3887422 by the custodian's script; I have no shell to compute it again)
REPORT PATH: state/consults/gates/2026-12-22-what-the-geo-metadata-declares-names-piece-2-the-one-joined-list-architect.md

**Every outcome of a test or a mutation in this report is a PREDICTION.** I ran nothing. The match of each OLD block to form-n2.md was made by reading. The custodian's script should check it.

# 1. Does the answer rest on an order

ADV-2026-12-22-51 item 3 says that the answer for a repeated member does not depend on the order of the members or of the keys. **The half on members is true. The half on keys is not true when a file holds two `geo` keys.** By reading `geo_from_kv` and `open_inner` in engine/src/dataset.rs, the open takes the first `geo` value and hands only that one to `GeoMeta::parse`, where the walk stands.

| The file | What the open answers |
|---|---|
| Repeat in the first `geo` key, none in the second | S-3, refused |
| None in the first, repeat in the second | what the first key gives; the repeat is not seen |
| One `geo` key among keys of other names, any order | the same in every order |

**What each way would give**
1. **Walk only the key the open takes** (items 1 and 5 of the ruling, and the brief). No edit of engine/src/dataset.rs. The answer depends on which key comes first, as everything the open takes from that file does today.
2. **Walk every `geo` key.** A repeat in either key is refused, in either order. It needs an edit of engine/src/dataset.rs and tests with two keys. It would refuse a file whose first key is sound, which item 1 leaves open. It would also have to say what a second key does that is not JSON.

The list takes way 1, with these true words (J15): the order of the members does not count; keys of other names do not count; of two `geo` keys only the first is walked, and that is left to the later piece.

One detail: when several members are repeated, the **path named** follows the order of the text (§2.3 of the form). The refusal itself does not.

# 2. The thirty-four

"Used" means its text stands, whole or cut to the narrowed piece. "Merged" means joined with a pair of the other gate.

| Pair | What became of it | Where, or why not |
|---|---|---|
| A1 | merged | J20, with R6; the words on S-1 and S-2 are gone |
| A2 | merged | J49, with R17 |
| A3 | used | J13, whole |
| A4 | merged | J11, with R1 |
| A5 | merged | J16, with R3 |
| A6 | merged | J40, with R13 |
| A7 | merged | J54, with R18; the paper calls both void, but their rule on evidence still holds |
| A8 | later piece | it is about two keys. Its point also holds for two `crs` values in one key, and J22 says that anew |
| A9 | later piece | §2.2, the compare of two keys, is gone |
| A10 | used | J45, its clause on a second key changed |
| A11 | used | J23, whole |
| A12 | used | J39 |
| A13 | merged | J41, with R14 |
| A14 | merged | J14, with R2; row 30 and half of row 33 go to the later piece |
| A15 | used | J2, with the cut |
| A16 | later piece | the DuckDB file is no longer refused |
| R1 | merged | J11, the reviewer's words |
| R2 | merged | J14 and J15; its first and last bullets are about two keys |
| R3 | merged | J16 |
| R4 | used | J17, whole |
| R5 | used | J18, whole |
| R6 | merged | J20 |
| R7 | later piece | G2 is gone |
| R8 | later piece | G4 is gone |
| R9 | used | J26, with the string's label |
| R10 | used | J32, whole |
| R11 | used | J33, whole |
| R12 | later piece | as A16 |
| R13 | merged | J40; its sentence on two keys goes to the later piece |
| R14 | merged | J41 |
| R15 | used | J43, whole |
| R16 | used | J44, M8 to M21 |
| R17 | merged | J49 |
| R18 | merged | J54 |

**Where the gates differed in their words**
- Tests, mutations and runs: the reviewer's.
- Documents, authority and strings: the architect's, with these facts of the reviewer's put in: the name that is absent or not text (J16), that no product path calls `covering_of` (J40), and the run on the branch `release/v0.2` (J54).

# 3. The pairs

**J1** — title and path; from the cut. BLOCKING
OLD
```text
# What the `geo` metadata declares: a file that declares it twice is refused: preregistration, full form

Path: governance/forms/engine/WHAT-THE-GEO-METADATA-DECLARES-TWICE-IS-REFUSED-FULL-PREREGISTRATION.md
```
NEW
```text
# What the `geo` metadata declares: a member the engine reads, repeated inside it with unequal values, is refused: preregistration, full form

Path: governance/forms/engine/WHAT-THE-GEO-METADATA-DECLARES-A-REPEATED-MEMBER-IS-REFUSED-FULL-PREREGISTRATION.md
```

**J2** — title and authority; from architect 15 and the cut. BLOCKING
OLD
```text
- **Title and authority.** The PLAN nodes `wrong-values-file-two-geo-keys-that-disagree` and `wrong-values-file-duplicate-keys-inside-the-geo-json`. Piece 2 of the names consult, placed by ADV-2026-12-22-15, graded S2 by ADV-2026-12-22-05 items 1 and 2, the grades kept by ADV-2026-12-22-32.
```
NEW
```text
- **Title and authority.** The PLAN node `wrong-values-file-duplicate-keys-inside-the-geo-json`. Piece 2 of the names consult, placed by ADV-2026-12-22-15, graded S2 by ADV-2026-12-22-05 item 2, the grade kept by ADV-2026-12-22-32. The drafter's ten points stand as ADV-2026-12-22-47 item 2 has them, as far as they speak of a repeated member. ADV-2026-12-22-51 cut the piece in two: this form keeps the repeated member, and two `geo` keys that differ go to a later piece, the proposed node `two-geo-keys-that-differ-open-on-the-first-and-the-app-says-so`.
- **Labels gone with the cut, the others keep theirs:** claim C1, hypotheses H2 and H3, rows 2 to 10 and 30 of §2.1, §2.2, strings S-1 and S-2, tests G1 to G6 and U4, mutations M1 to M7, invalidators I-2 and I-6, and limit L6.
```

**J3** — §0, the sources; from the cut. BLOCKING
OLD
```text
**Sources:** `state/consults/2026-12-22-the-open-chooses-among-a-files-declarations-and-names-the-file-does-not-hold-lead-data-consult.md` and `state/consults/2026-12-22-the-geo-metadatas-silent-choices-and-renamed-columns-one-engine-probe-tester-report.md`.
```
NEW
```text
**Sources:** `state/consults/2026-12-22-the-open-chooses-among-a-files-declarations-and-names-the-file-does-not-hold-lead-data-consult.md` and `state/consults/2026-12-22-the-geo-metadatas-silent-choices-and-renamed-columns-one-engine-probe-tester-report.md`. For the cut: `state/consults/2026-12-22-a-file-duckdb-writes-with-the-users-own-geo-key-one-engine-run-tester-report.md` and `state/consults/2026-12-22-a-file-that-declares-its-geometry-twice-refuse-or-open-and-say-so-lead-data-paper.md`.
```

**J4** — §0, the fact on two keys; from the cut. BLOCKING
OLD
```text
- Two `geo` keys that differ opened on the first, in both orders, with no word. In one order an area query gave wrong rows.
```
NEW
```text
- Two `geo` keys that differ: in this probe, and in the later run on files that DuckDB wrote, the first was taken at every read, and nothing is shown. This piece leaves that as it is (ADV-2026-12-22-51 item 1).
```

**J5** — §0, the hypotheses; from the cut. BLOCKING
OLD
```text
- H1. geoarrow.polygon then WKB opens with no word today. By reading; R1 tests it.
- H2. Two CRS definitions that differ only in member order give one text in `GeoMeta`. By reading; G3 tests it.
- H3. A key that does not parse is passed over today when it stands second. By reading; G4 tests it.
```
NEW
```text
- H1. geoarrow.polygon then WKB opens with no word today. By reading; R1 tests it.
```

**J6** — §1, the claims; from the cut. BLOCKING
OLD
```text
- **C1.** No open succeeds on a file whose `geo` keys differ in a fact the engine takes from them.
- **C2.** No open succeeds on a file that repeats, with unequal values, a member of `geo` that the engine reads.
- **C3.** The outcome and the words are the same in any order of the `geo` keys.
- **C4.** A file with one `geo` key and no repeated member opens, or is refused, as before and in the same words.
- **C5.** The refusal reaches the wire as `engine.geo_metadata` with no fields.
```
NEW
```text
- **C2.** No open succeeds on a file whose `geo` value, the one the open takes, repeats with unequal values a member that §2.3 lists.
- **C3.** Whether the open refuses for a repeat does not depend on the order in which the members stand in that value, or on which of the unequal values stands last. §2.1 says what this does not cover.
- **C4.** A file whose `geo` value, the one the open takes, repeats no such member with unequal values opens, or is refused, as before and in the same words.
- **C5.** The refusal reaches the wire as `engine.geo_metadata` with no fields.
```

**J7** — §1, what may not be claimed; from the cut. BLOCKING
OLD
```text
May not claim: anything about speed; that a single declaration is right; anything about the release branch; anything about files other programs write.
```
NEW
```text
May not claim: anything about speed; that a single declaration is right; anything about the release branch; anything about files other programs write; anything about a file with two `geo` keys beyond what §0, §2.1 and L12 say.
```

**J8** — §1, the falsifier; from the cut. BLOCKING
OLD
```text
**Falsifier:** a file whose `geo` keys give two different `GeoMeta` values and that this build opens; or a file with an unequal repeat of a member §2.3 lists that this build opens. One such file falsifies C1 or C2.
```
NEW
```text
**Falsifier:** a file whose `geo` value, the one the open takes, holds an unequal repeat of a member §2.3 lists, and that this build opens: it falsifies C2. Or two such values that differ only in the order of their members, one of them refused for a repeat and the other not: they falsify C3.
```

**J9** — §2.1, the line above the table; from the cut. BLOCKING
OLD
```text
"Today" is the probe's result unless marked (r), which means by reading. S-1 to S-3 are in §2.6.
```
NEW
```text
"Today" is the probe's result unless marked (r), which means by reading. S-3 is in §2.6. Every row speaks of the one `geo` value the open takes.
```

**J10** — §2.1, rows 1 to 10; from the cut. BLOCKING
OLD
```text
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
```
NEW
```text
| 1 | One `geo` key, no repeat | as it is | the same | nothing is chosen |
```

**J11** — §2.1, row 23; from architect 4, reviewer 1. BLOCKING
OLD
```text
| 23 | Any of 11 to 22 with equal values | opens | opens | nothing is chosen |
```
NEW
```text
| 23 | Any of 11 to 22 with equal values, and no unequal repeat of a member of §2.3 inside any occurrence (R5) | opens | opens | nothing is chosen |
```

**J12** — §2.1, row 28; from the cut. BLOCKING
OLD
```text
| 28 | Text that is not JSON, in the only key | refused, today's words | the same | nothing can be scanned |
```
NEW
```text
| 28 | Text that is not JSON | refused, today's words | the same | nothing can be scanned |
```

**J13** — §2.1, row 29; from architect 3. BLOCKING
OLD
```text
| 29 | One of 11 to 22 beside another fault of `geo` | that fault's words | **S-3** | the fault is judged on a value that was chosen |
```
NEW
```text
| 29 | One of 11 to 22 beside another fault of `geo` | that fault's words | **S-3**, except where `primary_column` is missing, is not text or is not in `columns`: a repeat inside a column is then not reached, and that fault's words stay | the fault is judged on a value that was chosen; in the exception no column can be picked to walk |
```

**J14** — §2.1, row 30 and the unnamed shapes; from architect 14, reviewer 2, the cut. BLOCKING
OLD
```text
| 30 | One of 11 to 22 inside one of two different keys | (r) opens, or as case 5 | **S-2** | that key is not usable by itself |
```
NEW
```text
| 31 | JSON that is not an object | refused, today's words on `version` (r) | the same | the walk enters no object |
| 32 | No usable primary column, and no repeat | that fault's words (r) | the same | nothing is chosen |
| 33 | A `geo` key with no value | read as an empty text, not JSON (r) | the same | case 28 |
| 34 | `crs` twice, both text or both lists, unequal | opens or is refused as no usable definition (r) | **S-3** | a repeat is judged on values, not on what the engine makes of them |
| 35 | An equal repeat of a container, one occurrence of which holds an unequal repeat of a member of §2.3 | opens (r) | **S-3**, by the inner path | each occurrence is walked (R5) |
```

**J15** — §2.1, the sentence on the order, and §2.2; from reviewer 2 and the cut. BLOCKING
OLD
```text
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
```
NEW
```text
**What the answer rests on** (ADV-2026-12-22-51 item 3)
- **The order of the members does not count.** A repeat is refused whichever of its values stands last, and wherever the member stands. Where several members are repeated, the path named follows their order (§2.3); the refusal does not.
- **Keys of other names in the footer do not count,** in any order. Only the `geo` value is walked.
- **Of two `geo` keys the open takes the first, and only that one is walked,** by reading (`geo_from_kv`). A repeat in the first is refused with S-3. A repeat only in the second is passed over, and the first decides the open. So for such a file the answer does depend on which key comes first, as everything the open takes from it does. This piece leaves that to the later piece (L12).

### §2.3 The members that count for a repeat
```

**J16** — §2.4, the input; from architect 5, reviewer 3, the cut. BLOCKING
OLD
```text
- **Input:** the text of one `geo` value that `serde_json::from_str` has already accepted, and the primary column's name from the parsed value. **No dependency is added and no feature is turned on.**
```
NEW
```text
- **Input:** the text of the one `geo` value the open takes, which `serde_json::from_str` has already accepted, and the primary column's name from the parsed value, or none where that is absent or not text. The name is known before the walk starts, so `primary_column` may stand anywhere. Without a name, only the root's members are checked. A root, a `crs` or another member that is not the object §2.3 expects is skipped as a value; it never gives S-4. **No dependency is added and no feature is turned on.**
```

**J17** — §2.4, the depth; from reviewer 4. NOT BLOCKING
OLD
```text
- **Depth:** `serde_json` refuses text nested deeper than its own limit, 128 by my knowledge of the crate and not read in its source. The walk goes no deeper than the text it is given. `unbounded_depth` is enabled nowhere.
```
NEW
```text
- **Depth:** `serde_json` refuses text nested deeper than its own limit: its counter starts at 128 and the 128th open bracket is refused, so 127 is the deepest text accepted (`remaining_depth` and `check_recursion` in `src/de.rs` of `serde_json` 1.0.151, the version locked). The walk goes no deeper than the text it is given. `unbounded_depth` is enabled nowhere.
```

**J18** — §2.4, the time; from reviewer 5. BLOCKING
OLD
```text
- **Time, by argument:** one pass over the text. A repeated value is parsed again at most once for each repeated container it stands in and once for each neighbour. So the work is at most the text's length times the depth, and with no repeat it is one pass. Names are kept in a hash map, so many members in one object do not cost the square of their number.
```
NEW
```text
- **Time, by argument:** one pass over the text. A repeated value is parsed again for each repeated container it stands in, at most twice for each: once against the occurrence before it and once against the one after. So the bytes parsed again are at most twice the text's length times the depth, and with no repeat of unequal bytes there are none. Names are kept in a hash map, so many members in one object do not cost the square of their number.
```

**J19** — §2.5, the code; from the cut, with both gates' finding on the comment of `InternalInconsistency`. BLOCKING
OLD
```text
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
```
NEW
```text
- `GeoMeta::parse` calls the scanner after the text is accepted as JSON and before any member is judged. Its signature stays. An unequal repeat is returned as `EngineError::GeoMetadata` with S-3.

**`engine/src/dataset.rs`:** no change. `geo_from_kv` goes on returning the first `geo` value, and `open_inner` goes on handing it to `GeoMeta::parse`.

**`engine/src/error.rs`:** two doc comments, no variant. The one of `GeoMetadata` names the new cause. The one of `InternalInconsistency` says that it has one construction site; that is untrue today and S-4 adds a site, so the sentence is corrected.

**`engine/README.md`:** the owner's index gains pointers to the check for repeated members and to the new item.
```

**J20** — §2.6, the strings; from architect 1, reviewer 6, the cut. BLOCKING
OLD
```text
### §2.6 The strings, proposals

The advisor rules each after the form gates (ADV-2026-12-22-15, point 13). Each is a detail; `Display` puts `geo metadata: ` before S-1 to S-3. None gives advice.

| Id | Proposal | Clause check |
|---|---|---|
| S-1 | this file carries {n} \`geo\` keys that do not say the same: they differ in {names} | {n}: all `geo` keys, equal ones counted. {names}: §2.2's names in its order, each once. Where `primary_column` differs, the later names compare what each key says of its own primary column. |
| S-2 | this file carries {n} \`geo\` keys, and at least one of them cannot be used by itself | "cannot be used": `GeoMeta::parse` refuses it, or it is not UTF-8. It names no inner fault, because which one would depend on the order. |
| S-3 | the \`geo\` metadata gives \`{path}\` more than once, with values that differ | {path}: from the root, joined by dots, list places as `[0]`, for example `columns.geometry.crs.id`. Each part goes through `render_visible_escape`. |
| S-4 | \`geo\` was accepted as JSON, but the check for repeated members could not read it at byte {n} | Reached by no accepted text, by argument. `Display` puts `internal inconsistency: ` before it. |
```
NEW
```text
### §2.6 The strings, by label

The words of S-3 and S-4 are the advisor's, by a fence in the ruling on this piece's joined list (ADV-2026-12-22-51 item 4). This form holds only their facts.

| Id | When | Facts |
|---|---|---|
| S-3 | A member of §2.3 is repeated with unequal values | A detail; `Display` puts `geo metadata: ` before it. It holds {path}: from the root, joined by dots, list places as `[0]`, for example `columns.geometry.crs.id`. Each part goes through `render_visible_escape`. It says what the user can do with the file (ADV-2026-12-22-47 item 2, point 5), and it does not say which value is right. |
| S-4 | The walk meets a byte it does not expect | A detail; `Display` puts `internal inconsistency: ` before it. It holds {n}, the byte's place counted from 0. Reached by no accepted text, by argument. |

**Where the sentence on what the user can do stands:** in the engine's detail, and not in the shell's `refusalGuidance`. `refusalGuidance` is given the code alone, and `engine.geo_metadata` is also the code of refusals for which the sentence would be untrue. A code or a field of its own would change the wire. No shell file enters.
```

**J21** — §2.7, step 2; from the cut. BLOCKING
OLD
```text
2. Then: no `geo` key; S-1, S-2 or S-3; then today's refusals of a single `geo`, in their order.
```
NEW
```text
2. Then: no `geo` key, a value that is not UTF-8, or text that is not JSON, each in today's words; then S-3; then today's other refusals of `geo`, in their order.
```

**J22** — §2.7, the assertion; from the cut. BLOCKING
OLD
```text
- **A CRS assertion** does not change the refusal. It could not choose between two declarations: ADR-015 §4 never lets one override a declaration.
```
NEW
```text
- **A CRS assertion** does not change the refusal, whichever member is repeated. It could not choose between two `crs` values: ADR-015 §4 refuses an assertion over a file that declares a CRS. Where neither value is a definition, the refusal stands because the values differ, not because of ADR-015 §4.
```

**J23** — §2.8, the project; from architect 11. NOT BLOCKING
OLD
```text
- **A project saved over such a file is refused at its reopen,** where today it opens on the silent choice.
```
NEW
```text
- **A project saved over such a file is refused at its reopen,** where today it opens on the silent choice. So is a Recover after a crash that opens such a file, by reading; item 76 of KNOWN-LIMITATIONS already says that Recover is refused if the file cannot be opened.
```

**J24** — §3, the engine's writer; from the cut. BLOCKING
OLD
```text
- **Engine:** a local writer in the new test file, in the probe's style: `ArrowWriter`, any list of key-value pairs, `geo` as text. Ten rows; `id`, `geometry`, `geom_far`, `bbox`, `bbox_far`; EPSG:2056 from `fixture::LV95_PROJJSON` and EPSG:3857 from `engine/tests/data/epsg3857.projjson`.
```
NEW
```text
- **Engine:** a local writer in the new test file, in the probe's style: `ArrowWriter`, one `geo` key, its value written as given text. Ten rows; `id`, `geometry`, `geom_far`, `bbox`, `bbox_far`; EPSG:2056 from `fixture::LV95_PROJJSON` and EPSG:3857 from `engine/tests/data/epsg3857.projjson`.
```

**J25** — §3, from the probe and left out; from the cut. BLOCKING
OLD
```text
- **From the probe:** K1, K2, K3 and all its member cases, unequal and equal.
- **Left out:** its area queries for each wrong-row file, since no such file opens any more. G3 keeps one area query for a file that opens. The probe's cases on renamed columns are piece 3's.
```
NEW
```text
- **From the probe:** all its member cases, unequal and equal.
- **Left out:** its files with two `geo` keys (L12), and its area queries, since no file with an unequal repeat of a member the engine reads opens any more. The probe's cases on renamed columns are piece 3's.
```

**J26** — §4, the engine table to R1; from reviewer 9 and the cut. BLOCKING
OLD
```text
| G1 | `two_geo_keys_that_disagree_are_refused_alike_in_either_order` | K1 and K2. The variant and the whole message, equal in both; it names `primary_column`, `crs`, `covering` | red: opens |
| G2 | `each_fact_two_geo_keys_differ_in_is_named_alone` | Eight pairs, one for each member of §2.2, both orders. `crs` by definition, and by null against absent. For `primary_column` both columns have the same entry | red: opens |
| G3 | `geo_keys_that_say_the_same_open_as_one` | Same bytes; then other member order (also inside `crs`), spacing, escapes, another `creator`, `edges`, `epoch`, another entry for the column that is not primary, other z values. Column, CRS, covering, types, version and the ids of one area equal the single-key file's | green |
| G4 | `a_geo_key_that_cannot_be_used_beside_one_that_can_is_refused_alike_in_either_order` | The bad key: not JSON; no `version`; a `crs` with no coordinate system; a repeated `crs`. S-2 in both orders | red: opens |
| G5 | `three_geo_keys_give_one_answer_in_every_order` | Two that agree and one that differs: S-1 with 3, in every order. One good, one different, one bad: S-2 in every order. Three that agree open | red: opens |
| G6 | `two_equal_geo_keys_that_cannot_be_used_keep_the_words_of_one` | No `version`, twice: today's words | green |
| R1 | `each_member_the_engine_reads_repeated_with_other_values_is_refused_by_its_path` | 17 files: cases 11 to 22, with `encoding` in both orders, `crs`, `crs.id` and an axis inside `crs`, and all four edges. The whole message | red: opens |
```
NEW
```text
| R1 | `each_member_the_engine_reads_repeated_with_other_values_is_refused_by_its_path` | 18 files: cases 11 to 22, with `encoding` in both orders, `crs`, `crs.id`, `crs.id.code` and an axis inside `crs`, and all four edges. The whole message, S-3 with its path | red: opens; with `encoding` ending as not WKB, refused in other words |
```

**J27** — §4, R2; from the cut: G3 held the control file, and it is gone. BLOCKING
OLD
```text
| R2 | `a_member_repeated_with_equal_values_opens` | The same members, equal; one with other spacing and member order | green |
```
NEW
```text
| R2 | `a_member_repeated_with_equal_values_opens` | The same members, equal; one with other spacing and member order. Each opens with the column, CRS, covering, types and version of the file that gives every member once | green |
```

**J28** — §4, R6; from the cut: C3 needs a test. BLOCKING
OLD
```text
| R6 | `the_refusal_does_not_depend_on_an_assertion_an_identity_or_another_fault` | A repeated `crs`: plain, with an assertion, with a declared identity, with `id` set aside. Then a repeated `crs` whose last value has no coordinate system. S-3 in all | red |
```
NEW
```text
| R6 | `the_refusal_does_not_depend_on_an_assertion_an_identity_or_another_fault` | A repeated `crs`: plain, with its two values the other way round, with `primary_column` written after `columns`, with an assertion, with a declared identity, with `id` set aside. Then a repeated `crs` whose last value has no coordinate system. S-3 in all | red |
```

**J29** — §4, R7; from the cut. BLOCKING
OLD
```text
| R7 | `a_cancelled_open_of_such_a_file_is_refused_and_of_a_sound_file_is_cancelled` | A token cancelled before the open. K1: S-1. A sound file: `Cancelled` | red: `Cancelled` |
```
NEW
```text
| R7 | `a_cancelled_open_of_such_a_file_is_refused_and_of_a_sound_file_is_cancelled` | A token cancelled before the open. A repeated `crs`: S-3. A sound file: `Cancelled` | red: `Cancelled` |
```

**J30** — §4, U3 and U4; from the cut, with the reviewer's model run on cut texts. BLOCKING
OLD
```text
| U3 | `the_walk_answers_text_that_is_not_json_with_an_error` | Cut and malformed texts: `InternalInconsistency`, no panic | does not compile |
| U4 | `a_geo_value_that_is_not_utf8_is_refused_alone_and_beside_another` | `declared` on bytes. Alone: today's words. Beside a good one, both orders: S-2 | does not compile |
```
NEW
```text
| U3 | `the_walk_answers_text_that_is_not_json_with_an_error` | Cut and malformed texts that hold no repeat before the fault: `InternalInconsistency` with S-4, no panic | does not compile |
```

**J31** — §4, M1 to M8; from the cut. BLOCKING
OLD
```text
| M1 | `declared` returns the first usable value with no compare | G1, G2, G5, R7 |
| M2 | A key that fails is passed over | G4, G5, U4 |
| M3 | The first failing key's own error is returned | G4, G5, U4 |
| M4 | Values with the same bytes are not taken once | G6 |
| M5 | The compare of one member deleted, once for each of the eight | G2 at that pair |
| M6 | The keys compared as text | G3 |
| M7 | The number counts different texts only (G5 has a file with two equal keys and one other) | G5 |
| M8 | The scanner's call in `GeoMeta::parse` deleted | R1, R4, R5, R6, K1, and G4 at its repeat |
```
NEW
```text
| M8 | The scanner's call in `GeoMeta::parse` deleted | R1, R4, R5, R6, R7, K1 |
```

**J32** — §4, M14; from reviewer 10. BLOCKING
OLD
```text
| M14 | The walk of `crs` stops at its own members | R1 at `crs.id` |
```
NEW
```text
| M14 | The walk of `crs` stops at its own members | R1 at `crs.id.code` and at the axis |
```

**J33** — §4, a mutation for U2; from reviewer 11. NOT BLOCKING
OLD
```text
| M20 | In `error_of`, the arm for `GeoMetadata` given another code | K1 |
```
NEW
```text
| M20 | In `error_of`, the arm for `GeoMetadata` given another code | K1 |
| M21 | The walk returns S-4 below a depth of 64 | U2 |
```

**J34** — §5, P-1; from the cut. BLOCKING
OLD
```text
- P-1. On the base, ten tests are red: G1, G2, G4, G5, R1, R4 to R7 and K1. G3, G6, R2 and R3 are green. U1 to U4 do not compile there.
```
NEW
```text
- P-1. On the base, six tests are red: R1, R4 to R7 and K1. R2 and R3 are green. U1 to U3 do not compile there.
```

**J35** — §5, declared unchanged; from the cut. BLOCKING
OLD
```text
**Declared unchanged:** every existing message; every variant, wire code and field; the statements of an open, their number and order; the licence keys (`SourceLicense::from_kv`); `format_semantics`, `judge_covering`, `check_geometry_column` and `sanity_check`; every stream; the data plane.
```
NEW
```text
**Declared unchanged:** every existing message; every variant, wire code and field; which of several `geo` keys the open takes, and that nothing is said of the others; the statements of an open, their number and order; the licence keys (`SourceLicense::from_kv`); `format_semantics`, `judge_covering`, `check_geometry_column` and `sanity_check`; every stream; the data plane.
```

**J36** — §5, I-1 and I-2; from the cut. BLOCKING
OLD
```text
- I-1. G3, G6, R2 or R3 red on the base.
- I-2. K1's or K2's file refused on the base.
```
NEW
```text
- I-1. R2 or R3 red on the base.
```

**J37** — §5, I-5 and I-6; from the cut. BLOCKING
OLD
```text
- I-5. An accepted text on which the walk returns S-4.
- I-6. Two definitions that differ only in member order found unequal (H2).
```
NEW
```text
- I-5. An accepted text on which the walk returns S-4.
```

**J38** — §5, a wider rule and this rule; from the cut, with both gates' reading of ordinary writers. BLOCKING
OLD
```text
- **A wider rule,** every repeat or every second key refused, would refuse files in which nothing is chosen: cases 2, 3, 8 and 23 to 26. They stay open.
- **This rule** refuses some files that open rightly today: a right first key beside a stale second one, a right last member after a stale one, and the pairs of §2.2's last list. The engine cannot tell the right one from the stale one.
```
NEW
```text
- **A wider rule,** every repeat refused, would refuse files in which nothing is chosen: cases 23 to 26. They stay open.
- **This rule** refuses some files that open rightly today: those in which the last value of a repeated member is the right one, after a stale one. The engine cannot tell the right one from the stale one. Neither form gate knows of an ordinary writer that makes such a file.
```

**J39** — §5, L6 to L8; from architect 12 and the cut. BLOCKING
OLD
```text
- L6. S-2 does not say what is wrong with the key.
- L7. A file with several repeats is told of one.
- L8. A path in S-3 can be as long as the file's own names. At an open the message is not cut, as with today's messages that carry a name.
```
NEW
```text
- L7. A file with several repeats is told of one.
- L8. A path in S-3 can be as long as the file's own names. At an open the message is not cut, as with today's messages that carry a name. At a reopen `shownText` cuts a very long one, so its last sentences, on what the user can do, can be lost there.
```

**J40** — §5, L9; from architect 6, reviewer 13. BLOCKING
OLD
```text
- L9. `covering_of` in `engine/src/layout.rs`, test support behind the `fixture` feature, takes the first `geo` key. A file with two that differ is refused when its rewritten copy is opened.
```
NEW
```text
- L9. `covering_of` in `engine/src/layout.rs`, test support behind the `fixture` feature, takes the first `geo` key. No product path calls it. It is left alone here and has a node of its own, `the-layout-reader-takes-the-first-of-two-geo-keys` (ADV-2026-12-22-47 item 2, point 9). It calls `GeoMeta::parse`, so a repeated member is refused there too, with S-3.
```

**J41** — §5, L10 and what follows; from architect 13, reviewer 14, the cut. BLOCKING
OLD
```text
- L10. No test covers: S-1 or S-2 on the wire; a project reopened or a session recovered over such a file; `publish-bundle`; the app itself; a file of another program.
```
NEW
```text
- L10. No test covers: a project reopened or a session recovered over such a file; `publish-bundle`; `slice-host`; the app itself; a file of another program that repeats a member; a file with two `geo` keys.
- L11. A `geo` text made for it, with a repeat at every level inside `crs`, is parsed again once or twice for each level, and no cancel reaches that. It is bounded by §2.4.
- L12. Two `geo` keys that differ: the first was taken at every read, and nothing is shown. That stays until the later piece, the proposed node `two-geo-keys-that-differ-open-on-the-first-and-the-app-says-so` (ADV-2026-12-22-51 items 1 and 5), and KNOWN-LIMITATIONS says it. A repeat in a `geo` key that the open does not take is not seen (§2.1).
```

**J42** — §6, Q1; from the cut. BLOCKING
OLD
```text
| Q1 | The new engine and kernel tests on the base, U1 to U4 left out | 60 minutes, or a log over 20 MB |
```
NEW
```text
| Q1 | The new engine and kernel tests on the base, U1 to U3 left out | 60 minutes, or a log over 20 MB |
```

**J43** — §6, Q2; from reviewer 15. BLOCKING
OLD
```text
| Q2 | The engine's and the kernel's whole test runs at the head | 120 minutes, or 50 MB |
```
NEW
```text
| Q2 | The engine's and the kernel's whole test runs at the head, and of the engine's ignored tests the three that open files other programs wrote: `point_corpus`, `line_corpus` and `multipolygon_corpus`, each with `-- --ignored`. Without them I-3's words on a corpus file can be met by no run. `admission_p4_corpus` is left out: it writes `engine/ADMISSION-RESULTS.md` | 120 minutes, or 50 MB |
```

**J44** — §6, Q3; from reviewer 16 and the cut. BLOCKING
OLD
```text
| Q3 | M1 to M20, one at a time, M5 eight times, each with the narrow tests it names | 180 minutes in all, or 20 MB each |
```
NEW
```text
| Q3 | M8 to M21, one at a time, each with the narrow tests it names | 120 minutes in all, or 20 MB each |
```

**J45** — §6, no measured run; from architect 10 and the cut. BLOCKING
OLD
```text
**No measured run is owed.** The piece makes no claim about speed in either direction. It adds no read and no statement. It adds one walk over a text the open already parses, and a parse only for a second, different key. docs/08 has a target for the cold open of a large file, and that text's length does not grow with the rows. The consult asks for timed opens; that is an open point for the advisor, not settled here.
```
NEW
```text
**No measured run is owed.** The piece makes no claim about speed in either direction. It adds no read and no statement. It adds one walk over a text the open already parses, and a second parse only of a value that is repeated with other bytes. docs/08 has a target for the cold open of a large file, and that text's length does not grow with the rows. The consult asks for timed opens; the advisor ruled that neither they nor a count of footers is owed by this form (ADV-2026-12-22-47 item 2, point 8).
```

**J46** — §7, the table; from the cut. BLOCKING
OLD
```text
| `engine/src/geoparquet.rs`, about 250 product and 130 test | 380 |
| `engine/src/dataset.rs` | 45 |
| `engine/src/error.rs` (doc comment) | 6 |
| `engine/README.md` | 8 |
| `KNOWN-LIMITATIONS.md` | 12 |
| `engine/tests/geo_metadata_declared_twice.rs` (new) | 640 |
| `kernel/tests/geo_metadata_declared_twice_skp.rs` (new) | 90 |
| **Total** | **1,181 over 7 files** |
```
NEW
```text
| `engine/src/geoparquet.rs`, about 200 product and 110 test | 310 |
| `engine/src/error.rs` (two doc comments) | 10 |
| `engine/README.md` | 8 |
| `KNOWN-LIMITATIONS.md` | 12 |
| `engine/tests/geo_metadata_declared_twice.rs` (new) | 420 |
| `kernel/tests/geo_metadata_declared_twice_skp.rs` (new) | 90 |
| **Total** | **850 over 6 files** |
```

**J47** — §7, the split; from the cut. BLOCKING
OLD
```text
**One gate can read this.** If the build passes 1,181 lines it stops and splits: first the repeats (`GeoMeta::parse`, the scanner, R1 to R6, U1 to U3, K1), then the keys (`declared`, G1 to G6, R7, U4). In that order, because S-2 counts a key with a repeat as not usable.
```
NEW
```text
**One gate can read this.** If the build passes 850 lines, or needs a file that is not in this table, it stops and goes to the advisor.
```

**J48** — §8, item 3; from the cut. BLOCKING
OLD
```text
3. An outcome or a word that depends on the order of the `geo` keys.
```
NEW
```text
3. A refusal for a repeat that depends on the order of the members, or a change in which of several `geo` keys the open takes.
```

**J49** — §8, item 8; from architect 2, reviewer 17. BLOCKING
OLD
```text
8. A string other than the advisor's ruled one, or advice in one.
```
NEW
```text
8. A string other than the advisor's ruled one, or one that says which value is the right one.
```

**J50** — §9, the form gates; from the cut. BLOCKING
OLD
```text
- **Form gates:** the architect and the reviewer. The advisor then rules S-1 to S-4 and the new item.
```
NEW
```text
- **Form gates:** the architect and the reviewer, each PASS WITH NOTES on the form before the cut. The architect joined their pairs for the narrowed piece, and the reviewer reads that list narrowly (ADV-2026-12-22-51 item 3). The advisor rules S-3, S-4 and the new item as fences.
```

**J51** — §9, the drafter's check on callers; from the cut. BLOCKING
OLD
```text
- Every new function has a product caller, `open_inner`.
```
NEW
```text
- Every new function has a product caller: `open_inner`, through `GeoMeta::parse`.
```

**J52** — §10, the unbound reads; from the cut. BLOCKING
OLD
```text
- **Not beside `engine-open-neighbour-reads-unbound-to-cancel`:** both change `engine/src/dataset.rs`, near `read_kv_metadata`.
```
NEW
```text
- **Not beside `engine-open-neighbour-reads-unbound-to-cancel`** (ADV-2026-12-22-15 item 1). That node changes `engine/src/dataset.rs`, which this piece no longer does; the ruling holds until it is changed.
```

**J53** — §10, piece 3 and the later piece; from the cut. BLOCKING
OLD
```text
- **Not beside piece 3** (ADV-2026-12-22-15).
```
NEW
```text
- **Not beside piece 3** (ADV-2026-12-22-15).
- **The later piece, two keys told to the user,** has a form of its own and stands behind the covering fix (ADV-2026-12-22-51 item 5). This piece does not wait for it.
```

**J54** — §10, the new item; from architect 7, reviewer 18, the cut. BLOCKING
OLD
```text
- **One new item, its purpose only.** To say: that such a file is refused at the open and under which code; which differences count and which do not; that the app cannot tell the right declaration from the stale one; that a project saved over such a file no longer opens; what the app did before, and that the released version may still do it. The words are the advisor's. It stands at the end of the list, at the number free when the piece last takes main in.
```
NEW
```text
- **One new item, its purpose only.**
  - Of a repeated member, to say: that such a file is refused at the open and under which code; which members count and which do not; that the app cannot tell the right value from the stale one, and what ends the refusal; that a project saved over such a file no longer opens; what the engine did before, only as the probes ran it, on `main` and on the branch `release/v0.2`.
  - Of two `geo` keys, to say: that the first was taken at every read of the runs and nothing is shown; how such a file comes about with DuckDB, as the run showed it; and the setting that writes one key only, `GEOPARQUET_VERSION 'NONE'` (ADV-2026-12-22-51 item 4).
  - Its comment says that the probes ran the engine and not the app, and that the sentence on a project rests on reading (L10). v0.1.0 was not run, and the item says nothing of it.
  - The words are the advisor's, by a fence. It stands at the end of the list, at the number free when the piece last takes main in.
```

# 4. The sums, counted from the joined text

| Sum | Number | Which |
|---|---|---|
| Claims | 4 | C2, C3, C4, C5 |
| Rows of the table | 25 | 1; 11 to 29; 31 to 35 |
| Tests | 11 | R1 to R7 (7), U1 to U3 (3), K1 (1) |
| On the base | 6 red, 2 green, 3 not compiling | R1, R4 to R7, K1; R2, R3; U1 to U3 |
| Mutations | 14, in 14 runs | M8 to M21 |
| Product files | 2, at most 210 lines | `engine/src/geoparquet.rs` 200; `engine/src/error.rs` 10, comments only |
| Test files | 2 new, plus the test module in `geoparquet.rs`; at most 620 lines | 420 + 90 + 110 |
| Documents | 2, at most 20 lines | `engine/README.md` 8, `KNOWN-LIMITATIONS.md` 12 |
| Ceiling | 850 over 6 files | 310 + 10 + 8 + 12 + 420 + 90 |

The ceilings are my estimate. lead-data's paper puts the scanner at about 170 lines. No shell, protocol or kernel product file enters.

**Which test holds which claim:** C2 by R1, R4, R5 and K1. C3 by R1 (`encoding` in both orders) and R6. C4 by R2, R3 and the existing suites. C5 by K1.

# 5. PROPOSED STRINGS

The advisor rules these. None stands in a pair.

**S-3**, the refusal for a repeated member (`Display` puts `geo metadata: ` before it)
```text
the file's `geo` metadata, which describes its geometry, gives `{path}` more than once, with values that differ. The engine does not choose between them, and it cannot tell which one is right. To end this refusal, write the file again with that entry given once
```

| Clause | What makes it true | Test |
|---|---|---|
| "the file's `geo` metadata, which describes its geometry" | the value `open_inner` hands to `GeoMeta::parse` | R1 |
| "gives `{path}` more than once, with values that differ" | §2.3, §2.4; rows 11 to 22, 27, 29, 34, 35 | R1, R4, R5, K1 |
| "does not choose between them" | §2.5: the repeat is returned before a member is judged | R6, last file |
| "cannot tell which one is right" | no rule of §2 ranks the occurrences; §5, this rule | no test |
| "To end this refusal, write the file again with that entry given once" | one occurrence is no repeat (C4). It promises only that this refusal ends: L7 says that another repeat can follow | R2's control file opens |

It says nothing of a saved project. I wrote "that entry" and not "each name given once": `id` stands rightly several times in one `crs`, once in each object.

**S-4**, the walk's own fault (`Display` puts `internal inconsistency: ` before it)
```text
the JSON reader accepted the `geo` metadata, but the check for repeated members could not read it at byte {n}
```

| Clause | What makes it true | Test |
|---|---|---|
| "the JSON reader accepted" | the walk runs only after `serde_json::from_str` | by order of the code; U3 calls the walk alone |
| "could not read it at byte {n}" | §2.4, "It cannot fail on accepted text" | U3 |

The shell's guidance for this code speaks of two facts recorded about one dataset that contradict each other (a paraphrase of `refusalGuidance` in formatRefusal.ts). S-4 names both, so it fits.

**The new KNOWN-LIMITATIONS item**
```text
**A file is refused when it is opened if its `geo` metadata gives an entry the app reads more than once, with values that differ. A file with two `geo` keys is read by one of them, and nothing says so.**
A GeoParquet file describes its geometry in a text stored under the key `geo`. These entries count: `version`, `primary_column` and `columns`; in `columns`, the entry of the column that `primary_column` names; in that entry, `encoding`, `geometry_types`, `crs`, `covering` and `bbox`; in `covering`, its `bbox` and the four edges `xmin`, `ymin`, `xmax` and `ymax` in it; and every entry inside `crs`. If one of them is given more than once with values that differ, the file is refused with the code `engine.geo_metadata`, and the message names the entry. The app cannot tell which value is right. The refusal ends when the file is written again with that entry given once. An entry given twice with equal values is no ground for the refusal. When an entry the app does not read is given twice, such as `edges`, `orientation` or `epoch`, nothing is said. A project saved over a file that is refused in this way is refused when it is opened. Before this change the engine on `main` said nothing of the repeat, and it took the last value wherever the run showed which one it took. The engine on the v0.2 branch opened such files too.
A file can also hold two `geo` keys. In two runs of the engine on small files, the first of two keys that differ was taken at every read. Nothing is shown of the second, even where the two differ in the geometry column, the coordinate reference system or the covering. This change leaves that as it was. DuckDB 1.5.5 wrote such a file when a `COPY` to Parquet with a geometry column was given a `geo` key of the user's own in `KV_METADATA`: the user's key stood first, and DuckDB added its own after it. With the `COPY` option `GEOPARQUET_VERSION 'NONE'` it wrote the user's key only, and the engine opened that file.
*Found 2026-12-22 by runs of the engine on `main`. The app was not run on such a file.*
```

| Clause | What makes it true | Test |
|---|---|---|
| Heading, first sentence, and "the file is refused … names the entry" | §2.3, §2.6 (S-3) | R1, K1 |
| Heading, second sentence | `geo_from_kv` returns one value; the envelope has no member for a second key | no test |
| The list of entries | §2.3. "the column that `primary_column` names" keeps row 29's exception out | R1 |
| "every entry inside `crs`" | §2.3, for a `crs` that is an object | R1 at `crs.id`, `crs.id.code`, the axis |
| "cannot tell which value is right" | §5 | no test |
| "The refusal ends when …" | C4 | R2's control file |
| "no ground for the refusal" | row 23 | R2 |
| "nothing is said", with `edges`, `orientation`, `epoch` | the probe's facts in §0; rows 24 to 26 | R3 |
| The project | §2.8, by reading | no test (L10) |
| "Before this change …" | the probe's report, group M: last wherever shown; `encoding` refused for its last value with no word of the repeat; `bbox` not shown | R1 red on the base |
| "The engine on the v0.2 branch …" | the release-branch report, cases N2-a and N2-b, both opened | the run |
| "In two runs … at every read" | the probe, K1 and K2; the DuckDB run, D1, D3, D4 | the runs |
| "Nothing is shown of the second …" | the probe, K1 and K2: "No word of the second", "Silent"; by reading, no reply carries it | no test |
| DuckDB's two keys, their order, and `NONE` | the DuckDB run, D1 to D5 | the run |

"Read by one of them" in the heading is on purpose: "read by the first" as a rule is what ADV-2026-12-22-51 item 5 leaves to the later piece. The item does not promise that a saved project accepts the file written again.

# 6. FOR THE LATER PIECE

For the node `two-geo-keys-that-differ-open-on-the-first-and-the-app-says-so`.

**By pair**

| Pair | The fact | Still true |
|---|---|---|
| A8 | Two keys that differ only as `crs: null` against no `crs` declare no system. An assertion is admitted over either alone | yes; to be told, not refused |
| A9 | `version` 1.0.0 against 1.1.0, and `geometry_types` in another order, in another letter case, or empty against none, count as differences. The order is shown to the user (ADR-034 Decision 3) | yes, for what the notice names |
| A14, row 33 | A `geo` key with no value reads as an empty text. Beside another key it is one that cannot be used | yes, by reading |
| A14, row 30, and R2, first bullet | A repeat inside the first key is now S-3, also where both keys have the same bytes. A repeat only in the second is not seen | yes, after this piece |
| A16, R12 | DuckDB, given the user's own `geo` key with a geometry column, writes that key and then its own | **now shown by the run.** "After this piece it is refused" no longer holds |
| A6, R13 | `rewrite` in `engine/src/layout.rs` names every footer key in one struct, so with two `geo` keys DuckDB should refuse the copy | by reading; not run |
| A7, R18 | Say only what was run; v0.1.0 was not run | yes |
| R7, R8 | On the base, two-key tests are red in two ways: the file opens, or it is refused in the first key's own words | yes |

**What else both gates found**
- The compare of the eight members of `GeoMeta` is complete. `open_inner` uses nothing else of the key, and DuckDB's own GeoParquet conversion is off (`CONFIGURE_SQL`).
- By the reviewer's reading, the engine applies the same rules to versions 1.0.0 and 1.1.0.
- Where `primary_column` differs, the other names compare each key's own column. A text that lists them must not say more.
- The compare drafted in §2.2 and §2.5 of the gated form, with `declared` and `PartialEq` on `CoveringBbox`, can be taken up again from the draft on main.
- The kernel's test build cannot write a file with two `geo` keys (the draft's note 5). A wire test needs a way to make one.
- A value that is not UTF-8 cannot be made by the test writer.

**What the run adds**
- D1: five of the eight fields differ. Today it opens on the user's key, EPSG:2056.
- D2 to D4 are refused today for a missing CRS, not for their two keys.
- D5: with `NONE`, one key, and the column has the Parquet type GEOMETRY.

**Still open by ADV-2026-12-22-51 item 5:** the bundled reader's order; ADR-015 Decision 6 in its letter; the posture of a new describe member; the shared literal.

# 7. Contradictions, after one reading of the joined form from first line to last

| Found | Closed by |
|---|---|
| Two keys spoken of as refused: title, C1, rows 4 to 10, §2.5, §2.7, item 3 of §8 | J1, J6, J10, J19, J21, J48 |
| R7 and M8 used a two-key file or test that is gone | J29, J31 |
| The probe's files K1 and K2 beside the kernel test K1 | J25, J29, J36: K1 is now only the kernel test |
| "S-1 to S-4" in §9; "U1 to U4" in P-1 and Q1; 1,181 lines in two places | J50; J34, J42; J46, J47 |
| `engine/src/dataset.rs` named as changed in §2.5, §7 and §10 | J19, J46, J52. §10's first bullet speaks of piece 1 and stays true |
| §2.3 counts everything inside `crs`, "also inside lists", while a `crs` that is itself a list is skipped | J16: only a `crs` that is an object is entered. The engine reads nothing from another |
| U3 asked S-4 of any cut text, but a repeat before the cut is named first | J30 |
| C3 had no test for its order | J28 |

None is left open. Two lines stay on purpose:
- "Seven files gave wrong rows" in §0 is the probe's count and includes one two-key file.
- The gone labels stand only in J2.

# 8. For the reviewer's narrow read, by pair

1. **J15, J6 and J8:** the words on the order against `geo_from_kv`, `open_inner` and `GeoMeta::parse`.
2. **J16:** a `crs` that is a list is skipped. Is that right beside rows 18 and 34?
3. **J27, J28, J29, J30:** the four tests I changed for the cut. Are they decidable, and are the colours right on the base?
4. **J31, J44 and P-1:** 14 mutations, each red at the test it names.
5. **J19:** no line of `engine/src/dataset.rs` is needed.
6. **J46:** 420 lines for seven engine tests, and 200 for the scanner with its call.
7. **S-3 and the item:** "that entry given once"; and whether a saved project accepts the file once it is written again (paper.md, section 2, "A saved project").
8. **Not pinned by a named file,** as its form gate noted: `columns` twice with a difference only in an unread part. R1's `columns` file could be that one.

# 9. The constitution, for the narrowed piece

- **docs/01, docs/02, docs/08, docs/10, ADR-006, ADR-032, ADR-034:** my form gate's findings stand. The narrowed piece is a part of what that gate read.
- **ADR-015:** kept, no note. Decision 4 is kept (J22). Decision 6 for two keys is a question of the later piece; this piece changes nothing there.
- **Seams:** one, `error_of` in the kernel, with K1 as its end-to-end test from a real file. No new `pub` item.
- **Posture:** (a) docs/09: changes nothing. (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing. (c) The page's calls and `capabilities/`: changes nothing; fewer files open through the same command.

# 10. Points for the advisor

1. **Item 3 of ADV-2026-12-22-51.** Its clause "or of the keys" is not true of a file with two `geo` keys. The list says the true words instead (section 1). If you want it true as ruled, that is way 2.
2. **The node `wrong-values-file-two-geo-keys-that-disagree`.** The form no longer names it. It and the new proposed node then hold one fault: does the old one close into the new one, or stay beside it? `the-layout-reader-takes-the-first-of-two-geo-keys` depends on the old one.
3. **Not beside the node on unbound reads** (ADV-2026-12-22-15 item 1). Its reason, the shared file, no longer holds for this piece. I kept the ruling (J52).

# 11. Files read

**Inputs,** under D:/wt-data/names2-join-1222/a/: form-n2.md, adv-05.md, adv-15.md, adv-29.md, adv-32.md, adv-47.md, adv-50.md, adv-51.md, paper.md, gate-architect.md, gate-reviewer.md, side-by-side.md and two-keys-report.md, whole. draft-n2.md: its opening and all that follows the form's text.

**Under D:/wt/read-main-39202383/**
- engine/src/geoparquet.rs, from its start into `format_semantics`.
- In part: engine/src/dataset.rs (the constructors, `open_inner` up to the sanity check, `geo_from_kv`, `read_kv_metadata`), engine/src/error.rs (the variants to `InternalInconsistency`), engine/src/layout.rs (`rewrite` in part, `covering_of`).
- By search: engine/src/addressability.rs, engine/src/fixture.rs, engine/README.md, the four corpus tests, engine/tests/data/epsg3857.projjson, README.md, frontends/shell/src/admission/formatRefusal.ts, the places in the engine and kernel that build `InternalInconsistency` or call `GeoMeta::parse`.
- KNOWN-LIMITATIONS.md: items 44, 53, 76, 90 and 105; the headings of the others.
- docs/adr/ADR-015-source-crs-requirement-and-caller-assertion.md, its Decision 1 to 6.
- governance/PLAN.yaml, the nodes on two keys, on repeated members and on the layout reader.
- The probe's report, whole. The wrong-values reports on main and on the release branch, by search for the cases N1 and N2.

# 12. What I did not read

- The rest of the constitution and the other ADRs again; I rest there on my form gate. ADR-034 Decision 3 is cited from that report.
- The reviewer's scripts and the test files as run; the run lines; DuckDB's and `serde_json`'s source.
- Whether the run's report and the paper stand on main: the checkout is older than both. J3 names their paths as the reports give them, so they must be filed before the form is committed.
- The path the project's check takes over a file that was written again.

# 13. Departures from this brief

- J2 has a second new bullet, for the one sentence on the gone labels.
- J28 and J30 change two tests beyond what the cut forces: C3 needed a test, and U3's words did not match the reviewer's own model run.
- Several pairs hold more than one line, so that a table row that goes joins its neighbour.
- I searched README.md, engine/README.md and governance/PLAN.yaml in the checkout, which the brief did not name one by one.

No call was refused. One read of KNOWN-LIMITATIONS.md was declined for its size and narrowed.

---

*Custodian's filing note (2026-12-23): the architect's one joined list for the narrowed piece 2 of the names group, as it arrived (59324 bytes, sha256 18b3ea995bece2584594e2ff6f805bac6ed16ab8f339937ead387e84081b350c). By the custodian's script each of its 54 old blocks stands once in the gated form text and no two name one line; the joined text is 31489 bytes, sha256 1f146c4bd9512c1133bac168e898d09ad8922004ad953a650a6d584eeb007237. The form is committed later, once, after the reviewer's narrow read and the advisor's fences.*
