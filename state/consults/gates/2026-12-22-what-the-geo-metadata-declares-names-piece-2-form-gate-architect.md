VERDICT: PASS WITH NOTES — piece 2, what the geo metadata declares, form gate, architect: blocking 5; corrections 11; ADR-015 kept; the compare complete yes; rows of the table that hold 28 of 30, cases it does not name 4; an ordinary writer that repeats yes: DuckDB's own COPY, when the user passes a `geo` key of their own beside a GEOMETRY column (by reading the bundled source, not run); strings true 3 of 4; an ADR note needed no; posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: form-n2.md (30938 bytes, sha256 4c679f4d5b0d0254d71a0ce0a10f836391c6e326853d4b28e95c2203d3887422) at main bdda7907
REPORT PATH: state/consults/gates/2026-12-22-what-the-geo-metadata-declares-names-piece-2-form-gate-architect.md

**Every outcome of a test or a mutation in this report is a PREDICTION.** I ran nothing. The size and the hash above are the brief's; I have no shell to recompute them. Main here is `bdda7907416ef8874230cef80e1da09614a70425`, the form's base.

PASS WITH NOTES means: commit the form with the pairs below. No redesign and no second full gate.

## What blocks (five, all closed by a pair)

| Pair | Class | Why |
|---|---|---|
| A1 | Correctness | §2.6 says no string gives advice. ADV-2026-12-22-47 item 2, point 5 says the refusal's words say what the user can do. |
| A2 | Correctness | §8 item 8 would block the very sentence that ruling orders. |
| A3 | Correctness | Row 29 is false when no usable primary column exists: a repeat inside a column is then never reached. |
| A6 | Evidence | L9 states an outcome of the layout rewrite that nothing supports, and names no node, which point 9 asks for. |
| A7 | Evidence | The new item would speak of the released version. Point 10 allows only what was run, and the probe ran the engine on main. |

## 1. The rulings, item by item

| Ruling | Kept? |
|---|---|
| ADV-2026-12-22-05 items 1, 2 | Yes. Grade S2, both mechanisms. |
| ADV-2026-12-22-15 item 3 | Yes, points 1 to 5 and 13. Scanner in the engine, no dependency; licence keys left out as L2. |
| ADV-2026-12-22-29 item 2 | Yes. No protocol literal is named and none is needed. |
| ADV-2026-12-22-32 items 2, 3, 6 | Yes. The key order is not relied on; the repeated encoding and geometry types are covered. |
| ADV-2026-12-22-47 points 1 to 4, 6, 7 | Yes. |
| point 5 | **No:** A1, A2. |
| point 8 | Settled by the ruling, but §6 still calls it open: A10. |
| point 9 | **Half:** left alone, no node named: A6. |
| point 10 | **No:** A7. |

**Where the "what the user can do" sentence belongs: in the engine's detail.** Three reasons from the code:
1. `refusalGuidance` in `frontends/shell/src/admission/formatRefusal.ts` is given the code alone. `engine.geo_metadata` is also the code for a file with no `geo` key, an encoding that is not WKB, unread or mixed geometry types, and the name refusals of item 53. "Write one `geo` key" would be untrue there.
2. A code or a field of its own would change the wire, which §2.8 and §8 items 5 and 6 forbid.
3. The engine already states what ends a refusal in `FormatDefaultContradicted` and `CrsUndeclared` in `engine/src/error.rs`. It is an engine fact, not another module's consequence, and every client gets it.

**No shell file enters.** The count stays at 7 files.

## 2. The reference system

- **ADR-015 is kept.** Refusing two different declarations follows from "CRS is a type" and from ADR-015 §1 and §6; it is no new admission rule.
- **An assertion** cannot settle two declarations (§3, §4). §2.7 gives that as the only reason. It misses one case: two keys that differ only as `crs: null` against no `crs`. Neither declares a system, and an assertion is admitted today over either alone. The refusal stands there because any difference refuses (ADV-2026-12-22-47), not because of §4: A8.
- **No equivalence finding** is made (ADR-015 §4, §7; docs/05, "CRS identity by definitional equivalence"). Alike means the parsed definition is the same value, so the recorded text is the same whichever key is taken. "Not alike" does not claim that two systems differ.
- **No `crs` against a full longitude/latitude definition** is rightly a difference. The engine records the first as `crs:format-default` with no definition and the second as declared. ADR-032 Decision 1 keeps that provenance as a fact of its own, and Decision 2 keeps null apart from absent.

## 3. What agreeing means

**Complete.** The eight members of §2.2 are all the fields of `GeoMeta`. After `geo_from_kv`, `open_inner` uses nothing of the key but those fields. DuckDB takes nothing from the key either: `CONFIGURE_SQL` in `engine/src/pool.rs` turns `enable_geoparquet_conversion` off.

**The order of `geometry_types` is rightly a difference.** ADR-034 Decision 3 has `describe` carry the list in declared order, so the user is shown it.

**Missing from the "refused though alike" list** (A9):
- `version` 1.0.0 against 1.1.0. By section 6 this is the likeliest difference in a real file.
- `geometry_types` in another letter case, or an empty list against none.

The members S-1 names do not depend on which key the others are compared with, because equality is transitive.

## 4. The rule table

| Rows | Verdict |
|---|---|
| 1 to 22, 24 to 28, 30 | hold, by reading `GeoMeta::parse`, `geo_from_kv` and `open_inner` |
| 23 | holds except where an equal repeated container holds an unequal repeat inside (the form's own R5): A4 |
| 29 | holds except where `primary_column` is missing, not text, or not in `columns`: A3 |

**Cases the table does not name** (rows 31 to 34 in A14):
- (a) `geo` is JSON but not an object. Today's words are that the version is missing. The walk must accept it, never return S-4.
- (b) No usable primary column (see row 29).
- (c) A `geo` key with no value. The bundled DuckDB returns the value unconditionally as a blob (`ParquetKeyValueMetadataProcessor::ReadRow`), so it arrives empty: not JSON when alone, S-2 beside another.
- (d) A `crs` that is text or a list. §2.2 covers two keys. A repeat inside one key with other values is S-3.

C2 survives the exception to row 29: such a file is still refused, in the older words.

## 5. Other places a `geo` key is read, written or carried

| Place | What the piece does to it |
|---|---|
| `engine/src/layout.rs`, `covering_of` | Takes the first key and calls `GeoMeta::parse`, so a repeated member is refused there too, with S-3. |
| `engine/src/layout.rs`, `rewrite` | Carries every key as a member of one `KV_METADATA` struct. With two of one name I expect that statement to fail (my knowledge, not run). L9 says instead that the copy is made and then refused: A6. |
| `engine/src/lod.rs`, `tier_footer_metadata` | Writes one key from a map. Unchanged. |
| `engine/src/fixture.rs` | Writes one key at each site. Unchanged. |
| `publish-bundle`, and `slice-host` in `kernel/src/main.rs` | Both open through `open_inner`, so both refuse. L10 omits the second: A13. |
| A project reopened | Refused; the form says so. `Projects::open_project` opens through the host. |
| A session recovered | Refused; §2.8 does not say so: A11. KNOWN-LIMITATIONS item 76 stays true: "Recover is refused if the file cannot then be opened". |

## 6. Ordinary files

| Writer | Two keys? | A repeated member? | Basis |
|---|---|---|---|
| **DuckDB, COPY to Parquet with a GEOMETRY column and the user's own `KV_METADATA {geo: …}`** | **Yes** | no | **reading** the source bundled in the tree's own build |
| The same with no key of the user's own, or with `GEOPARQUET_VERSION` NONE | no | no | reading |
| GeoPandas/pyarrow, GDAL | none known | none known | knowledge |
| A tool that passes old footer keys on and appends its own | possible | no | knowledge |
| A `geo` text built by hand or by a template | possible | possible | knowledge |

**The DuckDB route, by symbol.**
- The `ParquetWriter` constructor appends the user's pairs.
- At the end of the write, `GeoParquetFileMetadata::Write` appends another pair named `geo`. It looks for no existing one.
- It does this when the conversion setting is on, which is its default, and the GeoParquet version is not NONE. The default version is V1.

**What such a file holds:**
- The user's key stands first, so today the engine opens on what the user wrote.
- The automatic key says version 1.0.0, encoding WKB, a `bbox`, and no covering. It has no `crs` unless the column's type carries one.

A user has reason to do this: it is a way to declare a covering, version 1.1.0 or a reference system that the automatic key leaves out.

**After this piece such a file is refused with S-1.**
- `version`, `crs` or `covering` would usually differ in fact. If the user's key has no `crs` where the column's type has one, that differs too.
- Point 1 (`bbox` alone) and point 2 (the order of the types) could each refuse one that otherwise agrees.
- Point 4 (definition text) refuses where both carry a definition written by different versions.
- Point 3 would not matter.

**The refusal is still right:** by the automatic key such a file can be in longitude and latitude, and by the user's in metres. But it is a real cost, the form does not name it (A16), and ADV-2026-12-22-47 item 2, point 8 reserves the next step to the advisor.

**Not settled by reading:** how many such files exist; whether DuckDB versions other than the bundled one do the same.

## 7. The strings

| Id | True? | Clause check |
|---|---|---|
| S-1 | **Not in every state** | "do not say the same" is untrue for `WKB` against `wkb`, `1` against `1.0`, or another order. Where `primary_column` differs, the later names compare each key's own column, and the text does not say so. |
| S-2 | true | Holds for a value `GeoMeta::parse` refuses and for one that is not UTF-8. Remedy missing. |
| S-3 | true | A dotted path is ambiguous when a name holds a dot; harmless. `render_visible_escape` makes only the null character visible. Remedy missing. |
| S-4 | true | It must fit the shell's guidance for `engine.internal_inconsistency`, which speaks of "two facts it recorded about the same dataset". It fits if S-4 names both: the reader accepted the text, the check did not. |

My replacements, apart from the pairs. **The advisor's words:**

S-1
```text
this file carries {n} `geo` keys, and they are not all alike in {names}, read in each key for the geometry column that key names. The engine opens a file with several `geo` keys only when they are alike in everything the engine takes from them, and it does not choose between them. This refusal ends when the file is written again with one `geo` key; which one is right, the engine cannot tell
```
S-2
```text
this file carries {n} `geo` keys, and at least one of them cannot be used by itself. The engine does not choose between them. This refusal ends when the file is written again with one `geo` key; which one is right, the engine cannot tell
```
S-3
```text
the file's `geo` metadata gives `{path}` more than once, with values that differ, and the engine does not choose between them. This refusal ends when the file is written again with that member given once; which value is right, the engine cannot tell
```
S-4
```text
the JSON reader accepted the `geo` metadata, but the check for repeated members could not read it at byte {n}
```

Clause check of the new words:
- "alike in everything the engine takes from them": `declared`'s compare over all eight members. A z value or an unread member may still differ.
- "does not choose": §2.5, steps 3 and 4.
- "This refusal ends when": one key left goes to `GeoMeta::parse`, and a single occurrence is no repeat. It promises only that this refusal ends, not that the file opens.
- "cannot tell": no rule in §2 ranks keys or occurrences.

## 8. What the user meets

**Whose words, from each item's own comment:**

| Item | Whose |
|---|---|
| 3 | its sentences on saving are recorded there as the advisor's |
| 44 | the human's; the comment opens "The human's wording" |
| 53 | a draft by the architect for the human's sight |
| 87, 90 | the advisor's |

**No sentence becomes untrue** in the items I read, `README.md`, the lines of `QUICKSTART.md` I read, or the excerpts of the walkthrough. The piece changes no existing sentence.

**The new item.** The probe ran the engine on main, not the app. The sentence on a saved project rests on reading, and L10 says no test covers it. The item must keep those apart: A7. It should also tell a user how such a file comes about, if the advisor takes section 6.

## 9. The constitution

| Document | Finding |
|---|---|
| docs/01 | Served: principle 8, and "CRS is a type". The walk is one pass beside a parse that no cancel reaches today either. |
| docs/02 | Kept. The engine decides, the kernel passes on, the shell shows. |
| docs/05 | Kept, section 2 above. |
| docs/08 | No claim and no added read. The cold-open target is not touched by a text that does not grow with the rows. |
| docs/10, ADR-004 | Kept. No wire change, no bulk data on the control plane. |
| ADR-006 | No class changes. |
| ADR-032 | Kept. `format_semantics` still judges one declaration. |
| ADR-034 | Kept. Decision 2 fixes the encoding from the declared types; this piece makes sure there is one declaration. Decision 7's wording is unchanged. |

**No ADR note is needed.** ADR-015, ADR-032 and ADR-034 each speak of the declaration, and none says which to take when there are two. The piece fills that by refusing.

**Seams.** The kernel's interface is `error_of`, which maps `GeoMetadata` to the code with no fields. K1 proves it end to end through `SkpHost::open_dataset`. `declared` has a product caller. No imagined interface.

**The human's three rules of 2026-12-17:** not touched. No operation, control or tool changes.

## 10. Scope, order, size

- 380 + 45 + 6 + 8 + 12 + 640 + 90 = 1,181 over 7 files. Correct.
- **Two mechanisms in one piece is right.** S-2 depends on the repeat check, and both live beside one function. The split order in §7 is the right one.
- **The scanner over a dependency** is as ruled. `strict_json.rs` cannot serve: the kernel depends on the engine, and it refuses equal repeats.
- **The order in §10 is right:** after piece 1; not beside piece 3, P-A, P-B or the node on reads not bound to a cancel.
- No scope creep and no release-branch change.

## 11. Posture

- (a) docs/09: **changes nothing.** The new code only compares text already in memory. It opens no file, network or SQL, and treats metadata as untrusted.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): **changes nothing.** No ticket, token, origin or frame.
- (c) What the page may call, its commands, `capabilities/`: **changes nothing.** Fewer files open through the same command.

## The pairs, against form-n2.md

**A1** — §2.6, the paragraph above the table. BLOCKING
OLD
```text
The advisor rules each after the form gates (ADV-2026-12-22-15, point 13). Each is a detail; `Display` puts `geo metadata: ` before S-1 to S-3. None gives advice.
```
NEW
```text
The advisor rules each after the form gates (ADV-2026-12-22-15, point 13). Each is a detail; `Display` puts `geo metadata: ` before S-1 to S-3. S-1 to S-3 end with what ends the refusal (ADV-2026-12-22-47 item 2, point 5). None says which declaration is right. That sentence stands in the engine's detail and not in the shell's `refusalGuidance`: `refusalGuidance` is given the code alone, and `engine.geo_metadata` is also the code of refusals for which the sentence would be untrue. A code or a field of its own would change the wire. No shell file enters.
```

**A2** — §8, item 8. BLOCKING
OLD
```text
8. A string other than the advisor's ruled one, or advice in one.
```
NEW
```text
8. A string other than the advisor's ruled one, or one that says which declaration is the right one.
```

**A3** — §2.1, row 29. BLOCKING
OLD
```text
| 29 | One of 11 to 22 beside another fault of `geo` | that fault's words | **S-3** | the fault is judged on a value that was chosen |
```
NEW
```text
| 29 | One of 11 to 22 beside another fault of `geo` | that fault's words | **S-3**, except where `primary_column` is missing, is not text or is not in `columns`: a repeat inside a column is then not reached, and that fault's words stay | the fault is judged on a value that was chosen; in the exception no column can be picked to walk |
```

**A4** — §2.1, row 23. NOT BLOCKING
OLD
```text
| 23 | Any of 11 to 22 with equal values | opens | opens | nothing is chosen |
```
NEW
```text
| 23 | Any of 11 to 22 with equal values, and no unequal repeat inside any of them (R5) | opens | opens | nothing is chosen |
```

**A5** — §2.4, the input. NOT BLOCKING
OLD
```text
- **Input:** the text of one `geo` value that `serde_json::from_str` has already accepted, and the primary column's name from the parsed value. **No dependency is added and no feature is turned on.**
```
NEW
```text
- **Input:** the text of one `geo` value that `serde_json::from_str` has already accepted, and the primary column's name from the parsed value, where there is one. Without a name, only the root's members are checked. A root or a member that is not the object §2.3 expects is skipped as a value; it never gives S-4. **No dependency is added and no feature is turned on.**
```

**A6** — §5, L9. BLOCKING
OLD
```text
- L9. `covering_of` in `engine/src/layout.rs`, test support behind the `fixture` feature, takes the first `geo` key. A file with two that differ is refused when its rewritten copy is opened.
```
NEW
```text
- L9. `covering_of` in `engine/src/layout.rs`, test support behind the `fixture` feature, takes the first `geo` key. It is left alone here and gets a node of its own, which the custodian files (ADV-2026-12-22-47 item 2, point 9). It calls `GeoMeta::parse`, so a repeated member is refused there too. What the rewrite does with a file of two `geo` keys was not run, and nothing is claimed of it.
```

**A7** — §10, the new item. BLOCKING
OLD
```text
- **One new item, its purpose only.** To say: that such a file is refused at the open and under which code; which differences count and which do not; that the app cannot tell the right declaration from the stale one; that a project saved over such a file no longer opens; what the app did before, and that the released version may still do it. The words are the advisor's. It stands at the end of the list, at the number free when the piece last takes main in.
```
NEW
```text
- **One new item, its purpose only.** To say: that such a file is refused at the open and under which code; which differences count and which do not; that the app cannot tell the right declaration from the stale one, and what ends the refusal; that a project saved over such a file no longer opens; what the engine on `main` did before. The last rests on the probe, which ran the engine and not the app, and the item's comment says so. The sentence on a project rests on reading (L10), and the comment says that too. The item says nothing of a released version (ADV-2026-12-22-47 item 2, point 10). The words are the advisor's. It stands at the end of the list, at the number free when the piece last takes main in.
```

**A8** — §2.7, the assertion. NOT BLOCKING
OLD
```text
- **A CRS assertion** does not change the refusal. It could not choose between two declarations: ADR-015 §4 never lets one override a declaration.
```
NEW
```text
- **A CRS assertion** does not change the refusal. It could not choose between two declarations: ADR-015 §4 never lets one override a declaration. Two keys that differ only as `crs: null` against no `crs` declare no system, and an assertion is admitted over either alone. That pair is refused because any difference refuses (ADV-2026-12-22-47 item 2), not because of ADR-015 §4.
```

**A9** — §2.2, the last list. NOT BLOCKING
OLD
```text
- `geometry_types` in another order.
```
NEW
```text
- `version` 1.0.0 against 1.1.0, with all else alike.
- `geometry_types` in another order, in another letter case, or an empty list against none. The order is also a fact the app shows (ADR-034, Decision 3).
```

**A10** — §6, the last paragraph. NOT BLOCKING
OLD
```text
**No measured run is owed.** The piece makes no claim about speed in either direction. It adds no read and no statement. It adds one walk over a text the open already parses, and a parse only for a second, different key. docs/08 has a target for the cold open of a large file, and that text's length does not grow with the rows. The consult asks for timed opens; that is an open point for the advisor, not settled here.
```
NEW
```text
**No measured run is owed.** The piece makes no claim about speed in either direction. It adds no read and no statement. It adds one walk over a text the open already parses, and a parse only for a second, different key. docs/08 has a target for the cold open of a large file, and that text's length does not grow with the rows. The consult asks for timed opens; the advisor ruled that neither they nor a count of footers is owed by this form (ADV-2026-12-22-47 item 2, point 8).
```

**A11** — §2.8, the project. NOT BLOCKING
OLD
```text
- **A project saved over such a file is refused at its reopen,** where today it opens on the silent choice.
```
NEW
```text
- **A project saved over such a file is refused at its reopen,** where today it opens on the silent choice. So is a Recover after a crash that opens such a file, by reading; item 76 of KNOWN-LIMITATIONS already says that Recover is refused if the file cannot be opened.
```

**A12** — §5, L8. NOT BLOCKING
OLD
```text
- L8. A path in S-3 can be as long as the file's own names. At an open the message is not cut, as with today's messages that carry a name.
```
NEW
```text
- L8. A path in S-3 can be as long as the file's own names. At an open the message is not cut, as with today's messages that carry a name. At a reopen `shownText` cuts a very long one, so its last sentence, on what ends the refusal, can be lost there.
```

**A13** — §5, L10. NOT BLOCKING
OLD
```text
- L10. No test covers: S-1 or S-2 on the wire; a project reopened or a session recovered over such a file; `publish-bundle`; the app itself; a file of another program.
```
NEW
```text
- L10. No test covers: S-1 or S-2 on the wire; a project reopened or a session recovered over such a file; `publish-bundle`; `slice-host`; the app itself; a file of another program.
```

**A14** — §2.1, row 30 and the unnamed cases. NOT BLOCKING
OLD
```text
| 30 | One of 11 to 22 inside one of two different keys | (r) opens, or as case 5 | **S-2** | that key is not usable by itself |
```
NEW
```text
| 30 | One of 11 to 22 inside one of two different keys | (r) opens, or as case 5 | **S-2** | that key is not usable by itself |
| 31 | One key whose JSON is not an object | refused, today's words on `version` (r) | the same | the walk enters no object |
| 32 | One key with no usable primary column, and no repeat | that fault's words (r) | the same | nothing is chosen |
| 33 | A `geo` key with no value | read as an empty text, not JSON (r) | alone: the same; beside a different key: **S-2** | cases 28 and 5 |
| 34 | `crs` twice in one key, both text or lists, unequal | opens or is refused as no usable definition (r) | **S-3** | a repeat is judged on values, not on what the engine makes of them |
```

**A15** — title and authority. NOT BLOCKING
OLD
```text
- **Title and authority.** The PLAN nodes `wrong-values-file-two-geo-keys-that-disagree` and `wrong-values-file-duplicate-keys-inside-the-geo-json`. Piece 2 of the names consult, placed by ADV-2026-12-22-15, graded S2 by ADV-2026-12-22-05 items 1 and 2, the grades kept by ADV-2026-12-22-32.
```
NEW
```text
- **Title and authority.** The PLAN nodes `wrong-values-file-two-geo-keys-that-disagree` and `wrong-values-file-duplicate-keys-inside-the-geo-json`. Piece 2 of the names consult, placed by ADV-2026-12-22-15, graded S2 by ADV-2026-12-22-05 items 1 and 2, the grades kept by ADV-2026-12-22-32. The drafter's ten points are settled by ADV-2026-12-22-47 item 2.
```

**A16** — §5, what this rule costs. NOT BLOCKING
OLD
```text
- **This rule** refuses some files that open rightly today: a right first key beside a stale second one, a right last member after a stale one, and the pairs of §2.2's last list. The engine cannot tell the right one from the stale one.
```
NEW
```text
- **This rule** refuses some files that open rightly today: a right first key beside a stale second one, a right last member after a stale one, and the pairs of §2.2's last list. The engine cannot tell the right one from the stale one.
- **One known way to such a file,** by reading the DuckDB source bundled in the tree and not run: a COPY to Parquet of a GEOMETRY column with a `geo` key of the user's own in `KV_METADATA`. DuckDB writes the user's key and then its own beside it. Today such a file opens on the user's key. After this piece it is refused with S-1 wherever the two differ. How many such files exist is not known.
```

## To the advisor, in one place

1. **S-1 to S-4,** in section 7, and the new item's words.
2. **The DuckDB route (section 6).** Point 8 of ADV-2026-12-22-47 leaves this step to you. My recommendation: no count of footers. Instead one small engine run that writes such a file with the DuckDB already in the tree and lists its `geo` keys. By reading it needs no install, because GEOMETRY and the setting stand in the bundled source. If it confirms the two keys, the new item can say how such a file comes about, and that writing with `GEOPARQUET_VERSION` NONE leaves only the user's key.
3. **A node for `covering_of`** in `engine/src/layout.rs`, per point 9. I found none in the searches I made of `governance/PLAN.yaml` and the queue.
4. **A stale doc comment.** `InternalInconsistency` in `engine/src/error.rs` says it has one construction site. It already has several, and this piece adds one. The file is in scope; the correction is one line and fits the ceiling of 6 only if the other edit stays small.
5. **Whether a saved project accepts the rewritten file.** The remedy asks the user to write the file again. I did not read what the project's check then does.

## To the human

Nothing. No posture matter changes, no ADR changes, and no sentence of the human's changes.

## Files read

**Inputs,** under D:/wt-data/names2-fgate-1222/a/: form-n2.md, adv-05.md, adv-15.md, adv-29.md, adv-32.md, adv-47.md whole; draft-n2.md outside the form's text.

**Under D:/wt/read-main-bdda7907/, whole or nearly whole:**
- docs/01_Principles.md, docs/02_Architecture.md, docs/09_Security_and_Privacy.md, docs/10_SKP_Protocol.md; docs/adr/ADR-015, ADR-032, ADR-034.
- engine/src/geoparquet.rs up to its tests; the open path of engine/src/dataset.rs; engine/src/layout.rs, lod.rs, fixture.rs, geoarrow.rs, error.rs, addressability.rs, pool.rs in the parts this report names.
- frontends/shell/src/admission/formatRefusal.ts, formatRefusal.test.ts, RefusalBlock.tsx.
- README.md; the probe report and the names consult that §0 of the form names.
- The human's design direction of 2026-12-17 under state/directives/.

**In part or by search:** docs/05 (reprojection to execution), docs/08 (its first 40 lines), ADR-019 (to the end of its Decision), ADR-020 (to the start of its Consequences); KNOWN-LIMITATIONS.md; QUICKSTART.md; frontends/shell/MANUAL-WALKTHROUGH.md (search only); kernel/src/skp.rs, lib.rs, main.rs, bin/publish-bundle.rs; kernel/src/project/mod.rs (`open_project`); Cargo.toml and Cargo.lock; governance/PLAN.yaml; governance/CUSTODIAN-QUEUE.md; the first 70 lines of the release-branch run report of the wrong-values probe.

**DuckDB's bundled source,** by search and in part, under D:/wt-targets/p1-build-1222/debug/build/libduckdb-sys-e687d2665fbd4cae/out/duckdb/: extension/parquet/parquet_writer.cpp, parquet_geometry.cpp, parquet_extension.cpp, parquet_metadata.cpp; src/function/cast/string_cast.cpp.

## What I did not read

- docs/00, 03, 04, 06, 07, 11, 12, 13, 14, so nothing here is judged against them; the rest of docs/05 and docs/08.
- The rest of ADR-019 and ADR-020; the tests in `engine/src/geoparquet.rs`; the source of `serde_json`, so its depth limit stays unconfirmed; the compat corpus files.
- The remaining KNOWN-LIMITATIONS items and the whole walkthrough. "No sentence becomes untrue" covers only what I read.
- The source of any writer other than DuckDB. I did not look for the reviewer's report.

## Departures from this brief

- I read DuckDB's source in a build folder, which the brief does not name, to answer the question on ordinary writers.
- ADR-019 is Proposed and binds nothing; I used it only for the posture line you asked for.
- No other departure. I wrote no file and ran nothing.

No call was refused. Two reads of KNOWN-LIMITATIONS.md were declined for size and narrowed. One search failed on its pattern and one on a file name that does not exist. One search result was too long to show, and I did not open its saved copy.

---

*Custodian's filing note (2026-12-22): the architect's form gate of names piece 2 on the same fixed bytes as the reviewer's, as it arrived, its lines without the two-space indent the message frame adds (28984 bytes, sha256 8e6cbf0fea255ca3282d23855db4891a70d10de75abc68684e85ba50343ae9f3). Its first line counts eleven corrections; the report holds sixteen pairs, five of them blocking, by the custodian's script. No pair is applied yet.*
