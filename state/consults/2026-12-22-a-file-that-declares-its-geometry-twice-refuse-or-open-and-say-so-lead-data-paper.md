NAMES PIECE 2, TWO KEYS: readers that take the first 5 of 5 read; a repeated member first 1, last 2, not known 0 (one more refuses it, one parses no JSON); the run's first file means one thing in them; way B closes the silent choice in part: two keys yes, a repeated member only with the scanner added, a published bundle stays silent; protocol file, way A no, way B yes; recommended mixed: refuse a repeated member, open two differing keys on the first and say so

Every outcome of a test or run not in the tester's report is a PREDICTION.

# 1. Which key the others take

**Two `geo` keys**

| Reader | Takes | Read, by which symbol |
|---|---|---|
| DuckDB 1.5.5 | first | read: `GeoParquetFileMetadata::TryRead` returns inside the loop at the first `geo`. If that key is not JSON it returns nothing and never looks at the second. Its caller in `parquet_reader.cpp` adds nothing |
| Arrow C++, pyarrow | first | read: `FindKey`, `Get`; `ToUnorderedMap` inserts, so the first stays; `to_dict`: "If a key occurs twice, the value for the first one is returned" |
| GeoPandas | first | read: `_validate_and_decode_metadata` gets pyarrow's map, made by `to_dict`. The C++ step from footer to schema is not in the files |
| GDAL (so QGIS) | first | read: `LoadGeoMetadata` calls Arrow's `Get("geo")`; the dataset layer does the same for each fragment |
| geoarrow-rs | first | read: `from_parquet_meta` returns at the first `geo` |

The custodian's look holds.

**A member repeated inside one key**

| Reader | Takes | Basis |
|---|---|---|
| DuckDB | first | read: `yyjson_obj_getn` returns at the first match. The excerpt stops before its body, so I read it in our build's own DuckDB source. Exception: a column's name twice inside `columns`. `TryRead` walks both into one entry, so the later wins, and a later `crs: null` leaves the earlier CRS standing |
| pyarrow alone | parses no JSON | read |
| GeoPandas | last | `json.loads` is read; that Python keeps the last is knowledge |
| GDAL | last | `CPLJSONDocument` is read; that its parser replaces is knowledge |
| geoarrow-rs | refuses a repeated named member; last for a column's name and inside `crs` | the types are read; the behaviour is knowledge |
| Our engine | last | probe |

**The run's first file (D1) means one thing in all five:** the user's key, EPSG:2056. Our engine agrees today. DuckDB's appended key is read by none of them. Read alone, that key is one our engine refuses (case D0).

**A repeated member means two things:** DuckDB takes one value, GeoPandas and GDAL the other.

# 2. The two ways

## Case by case

| Case | Today | Way A | Way B | Mixed |
|---|---|---|---|---|
| Two keys that differ (D1) | opens on the first, silent | refused | opens on the first, told | as B |
| Two keys alike byte for byte | one key's outcome | same | same, no word | same |
| Keys that differ only in `version` | opens, silent (D4 itself is refused, for its missing CRS) | refused | opens, told | as B |
| Repeated member, unequal | opens on the last, silent (`encoding` ending in another value than WKB is refused) | refused | opens on the last, told; needs the scanner | refused |
| First key does not parse, second does | refused in the first key's words | refused, S-2 | refused, B-3 | as B |
| First parses, second does not | opens, silent | refused, S-2 | opens, told, B-2 | as B |

**The ways can be mixed,** and the form's §7 already names the cut: first the repeats, then the keys.

## Way A

- **Files:** the form's 7, up to 1,181 lines, about 290 of them product. No protocol file, no shell file.
- **Where seen:** `RefusalBlock` at a direct open, a reopen and aEcover-made open alike. It carries `role="alert"`, so a screen reader should speak it; not run. At a reopen `shownText` can cut a long message.
- **Tests:** the form's 18.
- **String, a proposal, the advisor's to rule** (S-2 takes the same ending; S-3 stays with the gates' proposals):
```text
this file carries {n} `geo` keys, the place where a GeoParquet file describes its geometry, and which of them is read would change: {names}. Write the file again with one `geo` key to end this refusal. If DuckDB wrote it with a `geo` key of yours in KV_METADATA, DuckDB added its own beside it; the COPY option GEOPARQUET_VERSION 'NONE' leaves only yours
```

## Way B

- **The wire:** `describe` has no member for this. `sanity.reason` is free text, but it means something else and the shell never shows it. A new value of `crs.provenance` could not name the other facts and would change the protocol document too. So `SourceInfo` gains one always-present member, null for a file with nothing to tell: the number of keys, the facts that differ (for `crs` and `primary_column` what each key says), and whether another key is unusable. That is a new protocol literal.
- **Files, two keys only, rough:**

| Place | Lines |
|---|---|
| `engine/src/geoparquet.rs`, `engine/src/dataset.rs`: compare, record, accessor | 130 |
| `kernel/src/skp.rs`, `describe_dataset` | 25 |
| `protocol/skp/`: `commands.rs`, `mod.rs`, `SKP-V0.md`, four describe fixtures and one new | 120 |
| Shell: `types.ts`, `describeSummaryText.ts`, `DescribeSummary.tsx`, `conditions.ts`, `ConditionView.tsx`, `App.tsx` | 70 |
| `kernel/src/bin/publish-bundle.rs`, one printed line | 5 |
| Tests in the three modules | 600 |
| Both READMEs, `KNOWN-LIMITATIONS.md` | 30 |
| The literal itself: about 26 code and fixture files name it | one or a few each |

  About 1,000 lines over some 40 files. **For repeated members too:** the scanner, about 170 lines, and its tests.
- **Where seen:** two places, both proposals.
  1. A row in `DescribeSummary`, as the session identity has. It is no live region: a screen reader meets it only by reading there.
  2. A notice in the attention strip, on a new route beside `reopen-notice`. `ConditionView` gives the strip `role="alert"`; a row of Problems has none.

  Raised in `handleAdmitted`, it serves a direct open, a reopen and a Recover that opens a file: `handleReopened` and `handleRecovered` both call it. A Recover onto the open already on the map opens nothing; that open's notice stands.
- **A choice:** when only `version` or `bbox` differ, the row alone may be enough.
- **Strings, proposals, the advisor's to rule:**

B-1
```text
This file describes its geometry in {n} `geo` keys, and they differ in: {names}. The app uses the first one: geometry column {column}, CRS {crs}. If that is not right, write the file again with one `geo` key. If DuckDB wrote it with a `geo` key of yours in KV_METADATA, DuckDB added its own beside it; the COPY option GEOPARQUET_VERSION 'NONE' leaves only yours.
```
B-2
```text
This file describes its geometry in {n} `geo` keys, and another than the first cannot be used by itself. The app uses the first one. Write the file again with one `geo` key to end this notice.
```
B-3, a refusal
```text
this file carries {n} `geo` keys. The app reads the first, and it cannot be used: {fault}. Write the file again with one usable `geo` key to end this refusal
```
B-4, only if repeats are opened
```text
This file's `geo` key gives {path} more than once, with values that differ. The app uses the last. Other programs may use the first.
```
  Clause check: for a CRS the user asserted, B-1's {crs} must say so, since the key declares none. In B-1 the DuckDB sentence is conditional, because other writers may exist.
- **Tests, by what each asserts:**
  - D1's pair opens on the first key; the record names `version`, `crs`, `covering`, `bbox`.
  - The pair the other way round opens, or is refused, on what is then first.
  - Each of the eight facts is named alone; alike keys give null.
  - An unusable second key is told; an unusable first is B-3.
  - `describe` carries the member; an ordinary file gives null.
  - The row and the notice show at an open, a reopen and a Recover, once each, and are gone after another open.
- **What B gives up:** the form's C3 and ADV-2026-12-22-32 item 3, that nothing rests on the keys' order. The query in `read_kv_metadata` has no order clause. The file's order held at every read of the probe, and the run saw the same; neither is a guarantee. B-1 shows the facts taken, so it stays true in any order.

## A saved project

| | Today | Way A | Way B |
|---|---|---|---|
| Reopened over such a file | opens, silent | refused; the project file is kept | opens, told |

**The file written again with one key, for a project saved before.** Both ways are alike, by reading `DatasetRef::check`, `view_state` and `open_project`:
- **Fingerprint:** size, time, footer length or hash differ. The project opens with the notice that the file changed.
- **CRS, the user's key kept:** nothing is recorded for a declared CRS. The saved view compares identifier, provenance and definition hash; the same key gives the same three, so the view applies.
- **CRS, DuckDB's key kept:** D1 becomes D0 and is refused as `engine.format_default_contradicted`. A file inside degrees opens as CRS84, and the saved view is not applied, with a notice.
- **CRS asserted in the project, and the new key declares one:** refused as `engine.crs_assertion_conflict` (ADR-015 §4). The remedy can lead there; the new item should say so.
- **Identity:** a native or mapped column holds if the rewrite keeps it. On the session tier, ids follow the new row order.

## The gates' pairs

| | Way A | Way B or mixed |
|---|---|---|
| Void | A16, R12 (both say the DuckDB case was not run) | A1, A7, A8, A16; R6, R7, R8, R12, R18 |
| Void in part | none | A9 (told, not refused), A11 and A12 (hold for repeats), A13, A14 (rows 30 and 33), R2 (its order sentence and last bullet), R14 (its L10 line) |
| Stay | the rest | A2, A3, A4, A5, A6, A10, A15; R1, R3, R4, R5, R9, R10, R11, R13, R15, R16, R17 |

Where both gates changed one place, the joined list still has to choose. If repeats were also only told, the pairs on S-3's outcome would fall too: A3, A4, R1, R9.

**New pairs, way A:** the strings with the DuckDB sentence, and the cost sentence resting on the run.
**New pairs, way B or mixed:** title, C1, C3, falsifier; rows 3 to 10, 30 and 33; §2.5 to §2.8; G1 to G6, R7, U4; M1 to M7; §7; §8 items 3, 5, 6 and 12; §9 (c); §10. For the two-key half that is a new form, not a joined list.

# 3. Does way B close the fault

- **Two keys: yes, in the app.** The user is told of the second key, what differs and which was taken.
- **A repeated member: only with the scanner.** `serde_json`'s `Value` has dropped the earlier one before the engine looks. Telling is also weaker here: our choice is not DuckDB's.
- **What stays silent under B:**
  - A published bundle carries the first key's facts and no word of the second. Changing its manifest is a matter for ADR-017.
  - `slice-host`, and `publish-bundle` without its printed line.
  - The project file records nothing of it.
  - Differences the engine does not read: `epoch`, `edges`, `orientation`, other columns. Under A too.
- **Can a user still get something wrong without a word?**
  - From the two keys, in the app: no. If the first key is stale, the place, CRS or rows are wrong **with** a word. The word says that two keys differ, not that this one is wrong.
  - From a bundle made of such a file: yes, its reader gets no word.
  - From one key that is itself wrong, or a covering that does not fit: yes, in both ways. That is the covering-value fault's node.

# 4. The constitution

| | Way A | Way B |
|---|---|---|
| docs/01, derived rule "CRS is a type" | Holds best: no CRS is taken while the file contradicts itself | Holds if the choice is a stated rule and shown. The CRS is a declared one; nothing is converted |
| docs/01, principle 8, "explicit, logged, and inspectable" | Holds: nothing is chosen | Holds in the app and in `describe`; not in a bundle |
| docs/01, principles 4 and 5 | The refusal reaches every client | The member reaches every client: better than a shell text |
| ADR-015 §6, "No guessing, no default, no fallback, at any point." | Kept, no note (the architect's finding) | **Strained.** Taking the first of two differing CRS declarations is a rule ADR-015 does not state. It needs a note at least; whether an amendment is the architect's and perhaps the human's question |
| ADR-034 Decision 2 | Kept | Kept: the encoding comes from the key taken |
| docs/02: engine decides, kernel passes on, shell shows | Kept | Kept |

A is stronger on the CRS as a type. On what the user is told, both speak; B also leaves them the file they opened rightly.

# 5. Recommendation

**Mixed, in two pieces along the form's own cut.**
1. **Now: a repeated member is refused** (S-3), in the key the open takes. The tools split on such a file and no ordinary writer of one is known. No wire change; most of both gates' work stands.
2. **Then: two differing keys open on the first and are told,** by a new form with the `describe` member. All five readers take the first, the known writer puts the user's key there, and refusing takes away a file that opens rightly. Piece 3 also adds a `describe` member, so the two might share one literal: the advisor's to say.
3. Until then two keys stay silent as today, S2; the new item can say so.

**The one fact that would change it:** an ordinary writer that leaves a stale key first and its own right one after it. Then way A for `crs`, `primary_column` and `covering`.

# 6. What a reading cannot settle

- How common two-key files are, and whether other writers put the stale key first.
- That GeoPandas, GDAL and geoarrow-rs do what I say with a repeated member: their parsers' sources were not here. One small file opened in each would show it.
- That the released versions match the main and master branches fetched.
- What a screen reader speaks, and whether the Source section is open when the notice shows.
- Whether ADR-015 takes a note or an amendment.
- All line counts for way B.

**Folders searched:** D:/wt-data/names2-paper-1222; in D:/wt/read-main-39202383: state, docs, engine, kernel, protocol/skp, frontends/shell; and D:/wt-targets/p1-build-1222/debug/build, for `yyjson.hpp` alone. The last is not in the brief.

**Read whole:** the ruling, the run's report, reuse.txt, the draft form, both gates, ADV-2026-12-22-05, -15, -32, -47, the three design rules, docs/01, `parquet_geometry.cpp`, `key_value_metadata.cc`, `DescribeSummary.tsx`, `describeSummaryText.ts`, `AdmissionPanel.tsx`, `ConditionView.tsx`, `v0/mod.rs`.

**Read in part:** `open_inner`, `geo_from_kv`, `read_kv_metadata`, `GeoMeta::parse`, `describe_dataset`, `error_of`, `open_project`, `view_state`, `DatasetRef`, `v0/commands.rs`, `handleReopened`, `handleRecovered`; ADR-015 to its §7. By search only: the other reader files, `RefusalBlock.tsx`, `conditions.ts`, `openProject.ts`, `publish-bundle.rs`, the consult, ADR-016, docs/02, docs/04, `KNOWN-LIMITATIONS.md`, both owner's indexes.

**Not read:** the probe's report itself (I used what the form and rulings say of it), `handleAdmitted`'s body, ADR-017 and ADR-034's text (cited from the gates), the kernel's Recover code, `slice-host`, `SKP-V0.md`, the text of the KNOWN-LIMITATIONS items. One search result was too long to show; I did not open its saved copy and searched again more narrowly.

REPORT PATH: state/consults/2026-12-22-a-file-that-declares-its-geometry-twice-refuse-or-open-and-say-so-lead-data-paper.md

No call was refused.

---

*Custodian's filing note (2026-12-23): the short paper that ADV-2026-12-22-50 asks for, as it arrived, its lines without the two-space indent the message frame adds (15392 bytes, sha256 3d6d8c8e5542938e09092ac226cb10076442b8076743c474ca5d81a7af257381). It was written by reading alone. What it says of the parsers of GeoPandas, GDAL and geoarrow-rs on a repeated member it marks itself as knowledge and not as read.*
