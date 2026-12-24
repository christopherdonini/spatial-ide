VERDICT: FAIL — two geo keys that differ at 35c3108a8; own bounds check FAIL; ceilings over 110; sights clear; rows of the table held 20 of 20; the first key taken always yes; a text of another key on the wire none; clauses untrue: the row 0, the names 0, the note 0, the limitation 0, others 8; runs at the head green; the shell on the base not; mutations 9 of 9 as named; item 44 unchanged; rules one, two, three kept; posture (a) changes nothing (b) changes nothing (c) changes nothing.

Reviewed: `cut/two-geo-keys-that-differ-the-app-says-so @ 35c3108a8a1e6707089436383eacdd2978410c40`, range 00c2be8e3f4d5a534025f78ab8f48888a97ba3fb...HEAD.

The product behaviour is right. Three small findings block: F-A (product code beyond section 2), F-B (the form's M7 was never made) and F-C (a test that tests nothing, with an untrue record). None changes what the app does.

"Shell on the base: not" means this. The six row tests are red as section 4 says. The label test and S-T10 are green, and four literal tests are red. Check 5 has the detail.

---

# Check 1. The form's bounds

`node D:/wt-data/twokeys-bgate-1224/r/r-01-bounds.mjs`, run once, exit 1. The script is whole in the annex.

**The one FAIL** (log line, line numbers cut by me):
`FAIL | sentences that state the compared literal at the old number | got [six lines of protocol/skp/SKP-V0.md] | want []`. This is F-D.

**Ceilings, insertions plus deletions: 1637 of 1527, over by 110** (1495 added, 142 removed), 49 files of 52.

| Row | Count of ceiling | |
|---|---|---|
| geoparquet.rs | 128 of 75 | over 53 |
| dataset.rs with U1 | 52 of 60 | held |
| lib.rs | 4 of 2 | over 2 |
| skp.rs | 28 of 30 | held |
| commands.rs | 32 of 45 | held |
| types.ts | 14 of 18 | held |
| describeSummaryText.ts | 52 of 45 | over 7 |
| DescribeSummary.tsx | 10 of 10 | held |
| fixture.rs | 71 of 75 | held |
| engine test | 475 of 500 | held |
| kernel test | 168 of 115 | over 53 |
| walkthrough generator | 28 of 25 | over 3 |
| protocol fixtures.rs | 83 of 35 | over 48 |
| describe fixtures | 65 of 49 | over 16 |
| two summary tests | 121 of 70 | over 51 |
| fixtures.test.ts | 26 of 25 | over 1 |
| SKP-V0.md | 21 of 40 | held |
| KNOWN-LIMITATIONS | 5 of 12 | held |
| ADR-015 | 14 of 12 | over 2 |
| engine README | 4 of 4 | held |
| kernel README | 4 of 2 | over 2 |
| walkthrough | 22 of 6 | over 16 |
| the literal beyond these files | 210 of 272, 21 of 25 files | held |

**Passed:**
- Head, porcelain and merge base.
- No publish, data-plane, capabilities, lock, manifest or workflow file in the diff.
- S-6 and S-7 rebuilt from the code match their hashes. S-9 is found once, and ADR-015 is the base plus the note. S-8 stands once, under one heading 108.
- Item 44 is unchanged against the base and against main.
- The only ignore mark added is the walkthrough generator's.
- The literal is the next after main (`skp/0.21`), the same in the shell. No JSON fixture holds the old one.
- The literal, fixtures and types moved in one commit, efc3374ec.

Nine removed test lines are not plain moves of the literal. All are changes section 4 names: one import, the `source` key list, five describe fixtures' `source` line and two doc-comment lines.

The overrun is class 8, with §7 not edited. ADV-2026-12-24-20 ruled that the gates start.

# Check 2. The table of 2.3, row by row, against the built code

Code: `engine/src/dataset.rs` `open_inner`, `geo_from_kv`, `other_geo_keys_of`; `engine/src/geoparquet.rs` `OtherGeoKeys::of`, `GeoMeta::parse`; `kernel/src/skp.rs` `describe_dataset`.

| # | Built outcome | Member | App | Held |
|---|---|---|---|---|
| 1 | opens; no other key | `null` | nothing | yes (K2) |
| 2 | opens; bytes equal, skipped | `null` | nothing | yes (E3, K2) |
| 3 | opens; parsed values equal | `null` | nothing | yes (E3; escapes untested) |
| 4 | opens | `version` | R | yes (E2) |
| 5 | opens | `primary_column` and each differing name | R | yes (E2, E8) |
| 6 | opens; exact text compare, so case counts | `encoding` | R | yes (E2, K1) |
| 7 | opens; definition text or `crs_key` | `crs` | R | yes (E2; `1` against `1.0` untested) |
| 8 | as the first alone | `crs` | R | yes (E4) |
| 9 | opens | `geometry_types` | R | yes (E2) |
| 10 | opens | `geometry_types` | R | yes (E4) |
| 11 | opens | `bbox` | R | yes (E2) |
| 12 | opens | `covering` | R | yes (E2, E8) |
| 13 | opens; not read, or the same absence | `null` | nothing | yes (E3) |
| 14 | opens | `some_unusable` | R | yes (E5, U1) |
| 15 | opens; `parse` judges neither encoding nor types | as rows 4 to 12 | R | yes (by reading; mostly untested) |
| 16 | opens; `check_repeated_members` fails inside `parse` | `some_unusable` | R | yes (E5) |
| 17 | refused by `GeoMeta::parse` of the first | no reply | refusal | yes (by reading; no two-key test) |
| 18 | refused, message for the first key | no reply | refusal | yes (E6) |
| 19 | opens; one list, `keys` counts all | `null` or one list | nothing or R | yes (E7, U1) |
| 20 | opens on the user's CRS | `crs` | R | yes (E4) |

- **A file opened on the base and now refused, or the other way:** none. `geo_from_kv` is unchanged and still returns the first. `other_geo_keys_of` returns an `Option`, never an error. It runs only after the first key has parsed.
- **Another key's text, CRS or column name on the wire, in a message or in a log:** none. `OtherGeoKeys` holds a count, a list of a closed enum and a flag. The other key's parse error is dropped by `.ok()`. Nothing in `kernel/src/publish`, `src-tauri` or `renderer` names the member.
- **A difference named that is none:** none against the table.

# Check 3. Section 2, then section 8

**Section 2**
- **2.1 (order):** met. No product line decides by anything but file order.
- **2.2 (ADR-015):** the note is appended; nothing above it changed.
- **2.4 (compare):** met. Both patterns name all eight fields, there are seven names, equal bytes are skipped, others are parsed once, and `CoveringBbox` gained `PartialEq`. One accessor, whose product caller is `describe_dataset`.
- **2.4 (wire):** met. The member is always present, a closed enum in Rust, optional in TypeScript.
- **2.5 and 2.6 (shell, strings):** met. The row stands after the geometry rows, and the conditions of lines 2 to 6 are the form's. `otherGeoKeysText` also returns `null` for an empty record, which the host never sends; harmless.
- **2.7 (silent places):** met. None of the three is touched.
- **Beyond section 2:** `GeoFact::as_str` (F-A).

**Caller grep and seams**
- `Dataset::other_geo_keys`, `OtherGeoKeys`, `GeoFact`, `OtherGeoKeysInfo`, `GeoKeyName` and `otherGeoKeysText` each have a product caller. `GeoFact::as_str` has none.
- K1 starts from a real file and holds the host's member equal to the shared fixture. S-T3 and S-T10 read that same fixture.

**Section 8, the twelve sights**

| Sight | Result |
|---|---|
| 1 another key taken | clear; M1 and M2 make E1 red |
| 2 opened/refused change | clear |
| 3 text on the wire | clear |
| 4 member left out | clear; M13 makes K2 red |
| 5 forbidden paths | clear |
| 6 says which is right, or nothing else differs | clear |
| 7 a string off the fence | clear by hash |
| 8 row for an ordinary file | clear |
| 9 decided by metadata texts | clear. Equal bytes only skip; a difference is decided on parsed values. The definition's text compare is row 7's own words |
| 10 "the first" without E1 green | clear; E1 green |
| 11 note missing | clear |
| 12 a number for the literal in the form | clear |

# Check 4. The clauses

**S-6** (`otherGeoKeysText`, `OTHER_GEO_KEYS_LABEL`). Not the human's words; the advisor's fence.
1. "geo keys in the file": true; the `<dt>` of the row.
2. "{n}; the app uses the first one.": true; `record.keys` is the count of all `geo` keys, and `geo_from_kv` takes the first. Always stands.
3. "What differs from it in at least one other key: {names}.": true; `differs` is OR-ed over the readable others. Stands when a name is listed.
4. "The keys do not all name the same geometry column, …": true; stands when `primary_column` is listed and a name follows it. `version` comes before it, so `version` alone does not raise the line.
5. "At least one other key cannot be used by the app.": true; stands on `some_unusable`.
6. "The first key gives no CRS the app can use; another may give one.": true; stands when `crs` is listed and `crs.source` is not `file`, that is `format-rule` or caller-asserted.

States where several stand together: 2+3, 2+3+4, 2+5, 2+3+5, 2+3+4+5, and each of those with a listed `crs` plus 6. All true together. With an unusable key and a listed `crs`, "another may give one" stays true, since it says "may".

**S-7** (`GEO_KEY_SHOWN`), against the field compared:
- `version` → "format version": true.
- `primary_column` → "geometry column": true.
- `encoding` → "geometry encoding": true.
- `geometry_types` → "geometry types": true.
- `crs` → "CRS": true (`crs_key` or the definition text).
- `covering` → "columns that hold each row's box": true (`CoveringBbox`).
- `bbox` → "box around the whole file": true.

**S-9, the ADR-015 note**
- Item 1, the first in file order: true (`geo_from_kv`).
- Item 2, the engine's own rule and no finding of rightness: true.
- Item 3, recorded, carried and shown; an unread difference is not recorded: true (`OtherGeoKeys::of`, `describe_dataset`, `DescribeSummary`).
- Item 4, an unusable first is refused: true (E6).
- Item 5, an assertion or the default can apply although another key declares a CRS; the record names `crs` or an unusable key: true (E4; `OtherGeoKeys::of`).
- Last paragraph, nothing changes for one key: true (K2).

**S-8, limitation item 108**
- Heading, both sentences: true.
- "The app uses the first one …; it does not know which key is right": true.
- "Where another key differs …, or cannot be used, …, the row … says so once the file is open": true.
- "a difference in letter case alone, or in the order of the geometry types, counts too": true (E4, K1).
- "The row does not show what the other key says": true.
- "differs only in something the app does not read, such as `edges`, `epoch` or the wording of a `crs` that is given as a text": true (E3).
- "the file can be refused with the message that it declares none, although another key declares one": true.
- "A published bundle goes by the first key and does not mention the others": true.
- The DuckDB 1.5.5 sentences rest on the form's evidence. I did not rerun them; no code contradicts them.

The item's first paragraph, on repeated entries, is the text the item already carried, and I found nothing in this diff that makes it untrue.

**Walkthrough row AN1:** true. The CRS row gives EPSG:2056. The text is lines 2 and 3 with "CRS" for a file whose source is `file`. No notice is raised: `other_geo_keys` is used in the summary alone.

**SKP-V0.md, `source.other_geo_keys` and the shape line:** true, except the last sentence (F-E).

**Others untrue, 8:** the six stale sentences of F-D, the closing sentence of F-E, and one clause of the recorded-mutation comment of F-C.

# Check 5. My runs

Each command ran at the head of a shared hold with the floor script first and this prefix: `TMP=D:/wt-data/twokeys-bgate-1224/tmp TEMP=D:/wt-data/twokeys-bgate-1224/tmp CARGO_TARGET_DIR=D:/wt-targets/twokeys-build-1224 CARGO_BUILD_JOBS=16 RUST_TEST_THREADS=16`.

**At the head**

| Command | Exit | Output |
|---|---|---|
| `cargo test --locked -p spatial-engine --test two_geo_keys_that_differ` | 0 | 9 passed; 0 failed |
| `cargo test --locked -p spatial-kernel --test two_geo_keys_skp` | 0 | 2 passed; 0 failed |
| `cargo test --locked -p spatial-skp --test fixtures` | 0 | 35 passed; 0 failed |
| `cargo test --locked -p spatial-engine --lib a_geo_value_that_is_not_utf8_beside_a_sound_first_is_unusable` | 0 | 1 passed; 0 failed |
| `npx vitest run` on the three shell files, verbose | 0 | Test Files 3 passed (3); Tests 52 passed (52) |

**The shell on the base.** `r-30-shell-base.sh`: base bytes of `types.ts`, `describeSummaryText.ts` and `DescribeSummary.tsx`, with tests and fixtures at the head. Script exit 0, vitest exit 1, 10 failed and 42 passed. Restored: porcelain empty, `diff-rc=0`.

`node r-32-shell-base-set.mjs`, exit 0:
```
red, as section 4 says | S-T3 | the row stands with the new fixture, its label and its sentences
red, as section 4 says | S-T3 | no row where the member is null or absent
red, as section 4 says | S-T3 | the words: names alone, an unusable key alone, both
red, as section 4 says | S-T3 | line 6 stands for each of the two sources
red, as section 4 says | S-T3 | is null for a null member, an absent member
red, as section 4 says | S-T3 | gives each shown name of the seven
GREEN, not as section 4 says | S-T3 | carries the label of the row and nothing of a file
GREEN, not as section 4 says | S-T10 | every describe fixture's source has the three keys
GREEN, not as section 4 says | S-T10 | describe request/response, including the two brief corrections
red beyond section 4: 4
  src/skp/__tests__/fixtures.test.ts > SKP v0 shared fixtures > open_dataset request/response
  src/skp/__tests__/fixtures.test.ts > SKP v0 shared fixtures > open_dataset request with crs_assertion and identity present (skp/0.2)
  src/skp/__tests__/fixtures.test.ts > SKP v0 shared fixtures > viewport_query request with a filter present (skp/0.1)
  src/skp/__tests__/fixtures.test.ts > SKP v0 shared fixtures > every request fixture carries the current SKP_VERSION this client also sends
red 10 green 42 | named and not red 3
```
- **S-T10 green:** no defect. It reads JSON fixtures, which stood at the head, and vitest does not check types. Its power is shown by M24.
- **The four beyond section 4:** the base `types.ts` says `skp/0.20` and the fixtures say `skp/0.21`. Expected.
- **The label test green:** a defect, F-C.

**The nine mutations.** `r-20-mutations.sh`, one hold, exit 0, last line `ALL NINE DONE`. Every anchor stood exactly once. After each restore: `restored: porcelain [] diff-rc=0`. Every test run ended rc=101.

| | Changed lines | Failing tests | As section 4 |
|---|---|---|---|
| M1 | `geo_from_kv`: `for (k, v) in kv {` → `for (k, v) in kv.iter().rev() {` | all nine, E1 included | yes |
| M2 | `read_kv_metadata`: the statement gains ` ORDER BY value` | six: E1, E2, E5, E7, E8, E9 | yes |
| M4 | `OtherGeoKeys::of`: `let found = [` → `let found = [true; 7];` and `let _facts = [` | five: E2, E3, E4, E7, E8 | yes (E3) |
| M5 | `crs_key != o_crs_key \|\| ` taken out | E4 alone | yes |
| M6 | as the form writes it, see below | E5, E7 | yes (E5) |
| M9 | before `let definition`: if `primary_column != o_primary_column`, set `differs[1] = true` and `break` | E8 alone | yes |
| M12 | the whole `ds.other_geo_keys().map(…)` → `other_geo_keys: None,` | K1 alone | yes |
| M13 | `#[serde(skip_serializing_if = "Option::is_none")]` on the member | K2 alone (kernel test) | yes |
| M14 | `pub differs_in: Vec<GeoKeyName>,` → `pub differs_in: Vec<String>,` | P1 alone, 34 others green | yes |

- **M6, lines:** `.and_then(|text| GeoMeta::parse(text).ok());` → `.map(GeoMeta::parse)` and `.transpose()?;`. `of` and `other_geo_keys_of` return `Result<Option<…>>`, with `return Ok(None)` and `Ok(Some(…))` to match. The call in `open_inner` gains `?`.
- **M6, failure:** the file no longer opens: "`geo` is not JSON: expected ident at line 1 column 2".
- **M12, failure:** left `Null`, right the fixture's record.
- **M14, failure:** "a name outside the seven deserialized".

# Check 6. The other mutations, from the worker's logs

| | Exit | Named test red |
|---|---|---|
| M3 | 101 | E2: yes (also E3, E8) |
| M7 | 101 | **E6: no.** Red were E5, E7, U1, by another mutation (F-B) |
| M8 | 101 | E7: yes |
| M10 | 101 | E9: yes |
| M11 | 101 | U1: yes |
| M17 | 1 | S-T3 "no row where the member is null or absent …": yes |
| M24 | 101 | P1 and S-T10: yes |

- **R1 on the base:** E1, E6 and E9 ok, 3 passed, rc=0.
- **Full Rust run:** rc=0, 167 `test result: ok` lines.
- **Full shell run:** 150 files, 1858 passed, 1 expected fail; tsc 0; build 0.
- **fmt and clippy** 0; cites PASS; test-claims PASS.
- **verify-quotes** exit 1 with 22 lines. The worker says they lie outside its lines, and that the one of its own is fixed in 35c3108a8. I did not run the tool.

# Check 7. The tests' power

**Rows no test holds, or holds in part** (none blocks):
- Row 15: a type the engine does not read, another encoding that is not WKB, a geometry column the file does not hold.
- Row 17: with a sound second key. `geo_metadata_declared_twice.rs` writes one `geo` key per file. The path is E6's.
- Row 7: `1` against `1.0` in the definition.
- Row 3: escapes.
- Row 19 with "nothing" for several others: only through U1.

**Passes for the wrong reason:** the label test (F-C).

**E6 and M7:** E6 goes red under M1, but only because M1 takes the last key. That does not show the refusal is held against going on to the next key.

**Is the wire fixture what the host answers?** Yes for the member, by K1's whole equality on a real file. The fixture's other blocks are copied, and SKP-V0.md does not claim otherwise: it says the fixture "holds the member".

# Check 8. The human's three rules

1. An operation says which records it will use: **kept.** No operation on records is added.
2. Scrolling never changes a control that is not open: **kept.** The row is plain text with no control, and no scroll handler is added.
3. Opening a tool never moves the map: **kept.** No tool is added and nothing touches the view.

# Check 9. Posture

Posture (a): changes nothing. Another key goes through the parser the first key already goes through. The work is linear in a footer already read. No text is kept, and the error text is dropped. A hostile file could already put the same bytes in its first key.
Posture (b): changes nothing. No file of the data plane or its admission is in the diff.
Posture (c): changes nothing. No command, no call and no file under `capabilities/` is in the diff. One member is added to an existing reply.

# Check 10. Asked by name

**(i) Does `engine/src/geoparquet.rs` hold anything section 2 does not name?** Yes, one thing: `GeoFact::as_str`. It blocks and is taken out (F-A). The rest is what 2.4 names, or what that needs: `GeoFact` with its order `ALL`, `OtherGeoKeys`, `OtherGeoKeys::of`, `PartialEq` on `CoveringBbox`.

**(ii) Does any test only repeat another?**
- **Kernel, `two_geo_keys_skp.rs`:** no. K1 and K2 each hold something on the wire that no engine test holds.
- **Protocol fixture tests:** no whole test. P1's loop round-trips describe fixtures that the round-trip tests also cover. The presence of the key and the refusal of an unknown name are its own, and the form asks for them.
- **Shell's two summary tests:** no test only repeats another, but two cases stand in both files: `null` or absent, and all seven names with an unusable key. One file holds the function, the other the rendered row. The label test repeats nothing and tests nothing (F-C).

**(iii) The walkthrough's 22 lines against the form's 6.**
- They are the new Part AN: the heading, an introduction, the "Before AN1" paragraph, a table with the one row AN1, and a blank result log.
- They are 22 insertions and no deletion, so **no row the human has sat is changed.**
- The words beyond the row are the worker's, and go to the advisor before the merge check (ADV-2026-12-24-20 item 4).

**M6 and M14:** made again as the form writes them. Both compile and both turn the named test red. The worker's ground for M14, that a `String` would not compile with the kernel's match, does not hold for `-p spatial-skp --test fixtures`, which does not build the kernel. My runs stand in place of the nearest forms.

---

# Findings

## Correctness

**F-A. BLOCKS. Product code beyond section 2, with no product caller.**
- `engine/src/geoparquet.rs`, `GeoFact::as_str` (`pub`). Section 2 does not name it. The caller search finds only `engine/tests/two_geo_keys_that_differ.rs` `each_fact_that_differs_is_named_alone`. `describe_dataset` maps by its own match. Its doc declares no instrument exemption, and it is no accessor over state.
- Ground: ADV-2026-12-24-20 item 4, and the caller rule of checklist item 8.
- Correction: take the function out. In the test, use `{fact:?}` where `fact.as_str()` stands, since `Debug` is derived. The table row falls by about 13 lines.

**F-E. Does not block (AUTONOMY §31: not observable in the shipped app). Must be fixed before the merge.**
- `protocol/skp/SKP-V0.md`, paragraph `source.other_geo_keys`, last sentence: "The names are a closed set: a client built for `skp/0.21` refuses another."
- It is untrue of the shell, the one product client. TypeScript checks the type at build only, and `GEO_KEY_SHOWN[name]` would give `undefined`. The form says so itself in 2.4.
- Not the human's wording. The worker applies this with no re-gate, and the PR body lists it:
  > The names are a closed set: the Rust types refuse another at deserialize, and the shell's TypeScript type is checked at build only. A later name takes a new literal.
- Clause check:
  - "the Rust types refuse another at deserialize": `GeoKeyName`, shown by P1 and M14.
  - "checked at build only": `types.ts` `GeoKeyName` is a type, and `otherGeoKeysText` holds no run-time check.
  - "takes a new literal": the document's own rule in §8.

## Evidence

**F-B. BLOCKS. The form's M7 was never made, and the report says it was.**
- Section 4 has for E6: "M7: go on to the next key".
- What the worker ran under the number M7 deletes `some_unusable = true;` in `OtherGeoKeys::of`. E5, E7 and U1 went red; E6 did not.
- The report's first line says "mutations red as named 16 of 16", and its departures name only M6 and M14.
- The closing comments of `engine/src/dataset.rs` and `engine/tests/two_geo_keys_that_differ.rs` carry the other change as M7.
- E6 is what holds sight 1 and ADR-015 note item 4, so its named mutation must be seen red.
- I did not make it: it is not in the list of changes allowed to me on the tree.
- Correction: make M7 once as the form writes it, with `geo_from_kv` going on to the next `geo` key when the first cannot be used, and record E6's result. Give the other change a label of its own in both comments. Correct the count in the closing amendment.

**F-C. BLOCKS. A test that tests nothing, with an untrue record.**
- `frontends/shell/src/admission/describeSummaryText.test.ts`, "carries the label of the row and nothing of a file": `expect(S6_LABEL).toBe("geo keys in the file")`, where `S6_LABEL` is a constant of the test file. It uses nothing of the module.
- The recorded-mutation comment names it among tests that "failed with otherGeoKeysText is not a function". It cannot have: my run on the base bytes shows it green, and the worker's own red log shows six red tests without it.
- Correction: delete the test and its name in that comment. The label is already held by `DescribeSummary.test.tsx`, which looks the rendered row up by it.

## Documentation (must be fixed before the merge; none blocks; none is the human's wording)

**F-D. Six sentences state the compared literal at the old number.**
- In `protocol/skp/SKP-V0.md`, six later sections say `skp` is compared against `"skp/0.20"`. The host compares `skp/0.21`, as §4 item 3 of the same document says. The piece before this one corrected the same six after its gates.
- Exact change in each: `"skp/0.20"` → `"skp/0.21"`, and the end of the list of §8 entries, "`skp/0.19` and `skp/0.20` entries" → "`skp/0.19`, `skp/0.20` and `skp/0.21` entries".
- Clause check: `SKP_VERSION` in `protocol/skp/src/v0/mod.rs` is `skp/0.21`; the comparison is `==`; the `skp/0.21` entry keeps `deny_unknown_fields`.

**F-F. READMEs.** In `engine/README.md` and `kernel/README.md`, "Last verified at" says "at this piece's head" where every other entry names a commit. Name the commit at which the pointers were checked.

**F-G. K1's doc comment** in `kernel/tests/two_geo_keys_skp.rs` says that nothing the second key says is in the reply, "not its CRS code, its column, its version". The test does not assert that of the column, and the column's name stands in the reply's `schema` as a column of the file. Words:
  > equals the member of `v0-describe-response-geo-keys-differ.json`. Of what the second key says, its CRS code and its version are nowhere in the reply, and the geometry column told is the first key's.

  Clause check: the two `contains` assertions, and the assertion on `geometry.column`.

**F-H. Records owed in the closing amendment** (ADV-2026-12-24-20 item 3):
- The class 8 row with the figures of check 1, taken again after F-A and F-C.
- The class 2 row on counting added lines alone.
- M6 and M14, citing the runs above.

## Architecture

None.

## Suggestions and nits

- Tests for row 15 with a column the file does not hold, and for row 17 with a sound second key, are cheap in the existing helpers.
- E3 is named for keys that say the same, yet holds one case that differs ("bbox unreadable against bbox"). It belongs in E2 or E4.
- `DescribeSummary.tsx` calls `otherGeoKeysText` twice.

# To the advisor, in one place

1. The size record: 1637 of 1527 and the rows over, for class 8 and class 2.
2. F-B: a named mutation replaced by another under its number, and not disclosed.
3. The walkthrough's words beyond the row AN1 (the introduction, "Before AN1", the log), which are the worker's.
4. The replacement words of F-E, F-D and F-G.
5. The scope of the re-read. I propose a narrow read of F-A and F-C and of M7's log, with the engine test and `describeSummaryText.test.ts` run once. Nothing else needs a second gate.

# My departures

- One hold (note m-06) was taken in a call of its own, without its run, against the brief. Nothing ran under it. The release from the next call answered that no live hold of that shell existed. The run then went as one call under m-07.
- One early read-only call began with `cd` outside a hold line. It changed nothing.
- Some prints were longer than the tool shows and were cut and run again. No saved copy was opened.
- One anchor check had a quoting slip in a count of line ends and was done again another way.

# Files read

**Whole:** the form with Amendment 1; ruling ADV-2026-12-24-20; rulings ADV-2026-12-23-02, -03, -08, -11, -40 and ADV-2026-12-22-29, -51; the joined list and the narrow read; `a/log.txt`; ADR-015; `engine/tests/two_geo_keys_that_differ.rs`; `kernel/tests/two_geo_keys_skp.rs`; the piece's diff of engine, kernel, protocol, shell and documents; `D:/wt-data/tools/floor.sh`.

**In part:** the worker's report; the form gate reports of the architect and the reviewer; ADR-034 (Decision, Decision 3); the human's design message; KNOWN-LIMITATIONS items 44 and 108; `engine/src/geoparquet.rs`; `engine/src/dataset.rs`; `engine/tests/geo_metadata_declared_twice.rs`; `kernel/src/skp.rs`; `protocol/skp/SKP-V0.md`; `describeSummaryText.ts` and its test; `DescribeSummary.tsx` and its test; `fixtures.test.ts`; MANUAL-WALKTHROUGH Parts AL to AN; the engine and kernel READMEs; Cargo.lock (the `serde_json` entry); the worker's mutation diffs, run scripts and logs.

# End state

Floor script at the end, exit 0:
```
/c above floor
/d above floor
```
`git -C D:/wt/twokeys-build-1224 status --porcelain`: empty. `diff --exit-code HEAD`: 0. HEAD 35c3108a8a1e6707089436383eacdd2978410c40. No log over 20 MB. Nothing of mine still runs.

# Annex. My scripts

All four are in `D:/wt-data/twokeys-bgate-1224/r`. sha256 of each file:
- `r-01-bounds.mjs` d6acc46a540c3e0f34aa799fe5a6f27365185525f822fd6de4302f25019addec
- `r-20-mutations.sh` 7c481b2d060a1836e74648ff14caef08d891105baf61eb984d9614353d825bd9
- `r-30-shell-base.sh` b78a922a67583b3af4418945639743c5471604d26e10c27226c5542de5ce375b
- `r-32-shell-base-set.mjs` 1332b97633b3ce93e593c371b056b1f371f6e5b57b82a367f94d5346bf10a323

The text below is typed from the files. The files and hashes are what counts if a character differs.

## r-01-bounds.mjs
```js
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
const R = 'D:/wt/twokeys-build-1224';
const MAIN = 'D:/wt/read-main-1a303000';
const BASE = '00c2be8e3f4d5a534025f78ab8f48888a97ba3fb';
const HEAD = '35c3108a8a1e6707089436383eacdd2978410c40';
const git = (...a) => execFileSync('git', ['-C', R, ...a], { maxBuffer: 1 << 28 }).toString('utf8');
const show = (rev, p) => git('show', rev + ':' + p);
const sha = (s) => createHash('sha256').update(Buffer.from(s, 'utf8')).digest('hex');
const count = (h, n) => h.split(n).length - 1;
let bad = 0;
const check = (name, got, want) => {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (!ok) bad++;
  console.log((ok ? 'pass' : 'FAIL') + ' | ' + name + ' | got ' + JSON.stringify(got) + ' | want ' + JSON.stringify(want));
};
check('head of the checkout', git('rev-parse', 'HEAD').trim(), HEAD);
check('porcelain', git('status', '--porcelain'), '');
check('merge base of main and head', git('merge-base', BASE, HEAD).trim(), BASE);

// 1. files and ceilings, insertions plus deletions
const num = git('diff', '--numstat', BASE + '...' + HEAD).trim().split('\n').map((l) => l.split('\t')).map(([a, d, p]) => ({ p, a: +a, d: +d }));
const lines = Object.fromEntries(num.map((x) => [x.p, x.a + x.d]));
const D = 'protocol/skp/tests/data/', F = 'frontends/shell/src/';
const table = [
  ['geoparquet.rs', 75, ['engine/src/geoparquet.rs']],
  ['dataset.rs with U1 (40 + 20)', 60, ['engine/src/dataset.rs']],
  ['lib.rs', 2, ['engine/src/lib.rs']],
  ['skp.rs', 30, ['kernel/src/skp.rs']],
  ['commands.rs', 45, ['protocol/skp/src/v0/commands.rs']],
  ['types.ts', 18, [F + 'skp/types.ts']],
  ['describeSummaryText.ts', 45, [F + 'admission/describeSummaryText.ts']],
  ['DescribeSummary.tsx', 10, [F + 'admission/DescribeSummary.tsx']],
  ['fixture.rs', 75, ['engine/src/fixture.rs']],
  ['engine test', 500, ['engine/tests/two_geo_keys_that_differ.rs']],
  ['kernel test', 115, ['kernel/tests/two_geo_keys_skp.rs']],
  ['walkthrough generator', 25, ['kernel/tests/manual_walkthrough_fixtures.rs']],
  ['protocol fixtures.rs', 35, ['protocol/skp/tests/fixtures.rs']],
  ['describe fixtures', 49, ['', '-caller-asserted', '-renamed-columns', '-session-ordinal', '-session-ordinal-set-aside', '-geo-keys-differ'].map((s) => D + 'v0-describe-response' + s + '.json')],
  ['two summary tests', 70, [F + 'admission/describeSummaryText.test.ts', F + 'admission/DescribeSummary.test.tsx']],
  ['fixtures.test.ts', 25, [F + 'skp/__tests__/fixtures.test.ts']],
  ['SKP-V0.md', 40, ['protocol/skp/SKP-V0.md']],
  ['KNOWN-LIMITATIONS', 12, ['KNOWN-LIMITATIONS.md']],
  ['ADR-015', 12, ['docs/adr/ADR-015-source-crs-requirement-and-caller-assertion.md']],
  ['engine README', 4, ['engine/README.md']],
  ['kernel README', 2, ['kernel/README.md']],
  ['walkthrough', 6, ['frontends/shell/MANUAL-WALKTHROUGH.md']],
];
const named = new Set();
for (const [n, max, ps] of table) {
  const got = ps.reduce((s, p) => { named.add(p); return s + (lines[p] ?? 0); }, 0);
  console.log((got <= max ? 'held' : 'OVER by ' + (got - max)) + ' | ' + n + ' | ' + got + ' of ' + max);
}
const rest = num.filter((x) => !named.has(x.p));
const restLines = rest.reduce((s, x) => s + x.a + x.d, 0);
console.log((restLines <= 272 && rest.length <= 25 ? 'held' : 'OVER') + ' | the literal beyond these files | ' + restLines + ' of 272, files ' + rest.length + ' of 25');
for (const x of rest) {
  const df = git('diff', '-U0', BASE + '...' + HEAD, '--', x.p).split('\n').filter((l) => /^[-+](?![-+])/.test(l));
  const other = df.filter((l) => !/skp[/_]0[._]2[012]/.test(l));
  console.log('  rest | ' + x.p + ' | ' + (x.a + x.d) + ' | lines without a literal: ' + other.length);
}
const total = num.reduce((s, x) => s + x.a + x.d, 0);
console.log((total <= 1527 ? 'held' : 'OVER by ' + (total - 1527)) + ' | total | ' + total + ' of 1527 | added ' + num.reduce((s, x) => s + x.a, 0) + ' removed ' + num.reduce((s, x) => s + x.d, 0));
check('files at most 52', num.length <= 52, true);
console.log('files ' + num.length);
const banned = num.filter((x) => /^kernel\/src\/publish|^protocol\/data-plane|capabilities\/|publish-bundle\.rs|(^|\/)Cargo\.(toml|lock)$|package(-lock)?\.json$|^\.github\//.test(x.p)).map((x) => x.p);
check('no publish, data plane, capabilities, lock, manifest or workflow file', banned, []);

// 2. fences
const dir = MAIN + '/state/directives/';
const pick = (s) => dir + fs.readdirSync(dir).find((f) => f.startsWith(s));
const fences = (p) => [...fs.readFileSync(p, 'utf8').replaceAll('\r\n', '\n').matchAll(/^```\n([\s\S]*?)\n```$/gm)].map((m) => m[1]);
const r11 = fences(pick('2026-12-23-advisor-ruling-adv-2026-12-23-11-'));
const r08 = fences(pick('2026-12-23-advisor-ruling-adv-2026-12-23-08-'));
const byHash = (list, h) => list.find((t) => sha(t) === h) ?? '';
const S6 = byHash(r11, 'b67f1aaa2fdf4d32d1202198f5a47d0fac2e5e00d6e0467d9e5ff33f4641ddf4');
const S7 = byHash(r08, 'da118fa39f29e69ad8699b4e7027ef3a3ef1b5022182bc13a6d4829477e27dd2');
const S9 = byHash(r11, '483a3370748e5e148fec4f8c91233ef4bec34a0f6e52b97e82838293d332c3d6');
const S8 = byHash(r11, '3ccfd9bb41355e4cbc30293025992a7b63b9ac16f85d1836da959a7921853a9c');
check('fence sizes S-6 S-7 S-9 S-8', [S6, S7, S9, S8].map((t) => Buffer.byteLength(t)), [341, 198, 1446, 2899]);
const txt = show(HEAD, F + 'admission/describeSummaryText.ts');
const one = (re) => { const m = [...txt.matchAll(re)]; return m.length === 1 ? m[0][1] : 'COUNT ' + m.length; };
const built6 = [
  one(/OTHER_GEO_KEYS_LABEL = "([^"]*)";/g),
  '{n}' + one(/OTHER_GEO_KEYS_COUNT = \(n: number\): string => String\(n\) \+ "([^"]*)";/g),
  one(/OTHER_GEO_KEYS_DIFFERS = \(names: string\): string => "([^"]*)" \+ names \+ "\.";/g) + '{names}.',
  one(/OTHER_GEO_KEYS_COLUMNS = "([^"]*)";/g),
  one(/OTHER_GEO_KEYS_UNUSABLE = "([^"]*)";/g),
  one(/OTHER_GEO_KEYS_CRS = "([^"]*)";/g),
].join('\n');
check('S-6 rebuilt from the code, sha256', sha(built6), sha(S6));
const block = one(/GEO_KEY_SHOWN: Record<GeoKeyName, string> = \{\n([\s\S]*?)\n\};/g);
const built7 = block.split('\n').map((l) => l.replace(/^ {2}(\w+): "(.*)",$/, '$1: $2')).join('\n');
check('S-7 rebuilt from the code, sha256', sha(built7), sha(S7));
const adrP = 'docs/adr/ADR-015-source-crs-requirement-and-caller-assertion.md';
const adr = show(HEAD, adrP), adr0 = show(BASE, adrP);
check('S-9 found in ADR-015', count(adr, S9), 1);
check('ADR-015 is the base and the note', adr === adr0 + '\n' + S9 + '\n', true);
const kl = show(HEAD, 'KNOWN-LIMITATIONS.md'), kl0 = show(BASE, 'KNOWN-LIMITATIONS.md');
const laid = S8.split('\n').map((l, i) => (i === 0 ? '108. ' : '    ') + l).join('\n');
check('S-8 found under number 108', count(kl, laid + '\n'), 1);
check('headings numbered 108', (kl.match(/^108\. /gm) ?? []).length, 1);
const item44 = (t) => t.split('\n').filter((l) => l.startsWith('44. **')).join('\n');
check('item 44, one line, unchanged against the base', [item44(kl).length > 0, item44(kl) === item44(kl0)], [true, true]);
check('item 44 unchanged against main', item44(kl) === item44(fs.readFileSync(MAIN + '/KNOWN-LIMITATIONS.md', 'utf8').replaceAll('\r\n', '\n')), true);

// 3. existing tests
const bump = (l) => l.replaceAll('skp/0.21', 'skp/0.22').replaceAll('skp_0_21', 'skp_0_22').replaceAll('skp/0.20', 'skp/0.21').replaceAll('skp_0_20', 'skp_0_21');
const tests = num.filter((x) => /test|fixture/i.test(x.p) && !/README/.test(x.p)).map((x) => x.p);
const odd = [];
for (const p of tests) {
  const df = git('diff', '-U0', BASE + '...' + HEAD, '--', p).split('\n').filter((l) => /^[-+](?![-+]{2} )/.test(l));
  const plus = df.filter((l) => l[0] === '+').map((l) => l.slice(1));
  for (const l of df.filter((x) => x[0] === '-')) if (!plus.includes(bump(l.slice(1)))) odd.push(p + ' | ' + l.slice(1, 200));
}
console.log('removed test lines that are no plain move of the literal: ' + odd.length);
for (const o of odd) console.log('  ' + o);
const added = git('diff', '-U0', BASE + '...' + HEAD, '--', ...tests, 'engine/src/dataset.rs').split('\n').filter((l) => /^\+(?!\+\+ )/.test(l));
const marks = added.filter((l) => /#\[ignore|\.(skip|todo|fails|only)\(|\b(xit|xdescribe)\(/.test(l));
check('ignore marks added: the walkthrough generator alone', marks, ['+#[ignore = "generates a real file for the manual walkthrough; not part of the default suite"]']);

// 4. literal
const lit = (rev) => /SKP_VERSION: &str = "([^"]+)"/.exec(show(rev, 'protocol/skp/src/v0/mod.rs'))[1];
const mainLit = /SKP_VERSION: &str = "([^"]+)"/.exec(fs.readFileSync(MAIN + '/protocol/skp/src/v0/mod.rs', 'utf8'))[1];
const next = 'skp/0.' + (Number(mainLit.split('.')[1]) + 1);
check('literal is the next after main', lit(HEAD), next);
check('the shell literal', /SKP_VERSION = "([^"]+)"/.exec(show(HEAD, F + 'skp/types.ts'))[1], next);
const files = git('ls-tree', '-r', '--name-only', HEAD).split('\n').filter((p) => p && !/^(governance|state|site|spikes)\//.test(p) && /\.(rs|ts|tsx|json|mjs|js|md|toml)$/.test(p));
const grep = git('grep', '-n', '-F', mainLit, HEAD, '--', ':!governance', ':!state', ':!site', ':!spikes').trim().split('\n');
const json = grep.filter((l) => /\.json:/.test(l));
check('old literal in a json fixture', json, []);
const quotedOld = grep.filter((l) => l.includes('"' + mainLit + '"') && !/\.md:/.test(l));
console.log('quoted old literal outside documents: ' + quotedOld.length);
for (const q of quotedOld) console.log('  ' + q.slice(0, 220));
const stated = grep.filter((l) => /compared against `"skp\/0\.\d+"`/.test(l)).map((l) => l.split(':').slice(1, 3).join(' line '));
check('sentences that state the compared literal at the old number', stated, []);
const movers = git('log', '--format=%h', '-G' + 'skp/0\\.20', BASE + '..' + HEAD, '--', 'protocol/skp/src', 'protocol/skp/tests', 'frontends/shell/src').trim().split('\n');
console.log('commits that move a line with the old literal in code or fixtures: ' + movers.join(' '));
console.log(files.length + ' files looked at by name');
console.log(bad === 0 ? 'BOUNDS OK' : 'BOUNDS FAIL ' + bad);
process.exit(bad === 0 ? 0 : 1);
```

## r-20-mutations.sh
```bash
#!/bin/bash
# One mutation at a time: anchor check, change, its diff, the narrow tests, the restore by git show, the clean check.
R=D:/wt/twokeys-build-1224
O=D:/wt-data/twokeys-bgate-1224/r
export TMP=D:/wt-data/twokeys-bgate-1224/tmp TEMP=D:/wt-data/twokeys-bgate-1224/tmp CARGO_TARGET_DIR=D:/wt-targets/twokeys-build-1224 CARGO_BUILD_JOBS=16 RUST_TEST_THREADS=16
cd $R || exit 90
E=engine/src/geoparquet.rs
D=engine/src/dataset.rs
K=kernel/src/skp.rs
C=protocol/skp/src/v0/commands.rs
ENG="cargo test --locked -p spatial-engine --test two_geo_keys_that_differ"
KER="cargo test --locked -p spatial-kernel --test two_geo_keys_skp"
PRO="cargo test --locked -p spatial-skp --test fixtures"
restore() {
  local f
  for f in $E $D $K $C; do git -C $R show HEAD:$f > $R/$f; done
  local p; p="$(git -C $R status --porcelain)"
  git -C $R diff --exit-code HEAD > /dev/null; local rc=$?
  echo "restored: porcelain [$p] diff-rc=$rc"
  if [ -n "$p" ] || [ $rc -ne 0 ]; then echo "RESTORE FAILED"; exit 91; fi
}
one() {
  local f="$1" a="$2" n
  n=$(grep -c -F -- "$a" "$f")
  echo "anchor $n | $f | $a"
  if [ "$n" != 1 ]; then echo "ANCHOR FAILED"; restore; exit 92; fi
}
run() {
  local id="$1"; shift
  echo "--- $id changed lines"
  git -C $R diff -U0 HEAD | grep -E '^(\+\+\+ |[-+@])' 
  timeout 5400 "$@" > $O/r-21-$id.log 2>&1
  local rc=$?
  echo rc=$rc >> $O/r-21-$id.log
  echo "--- $id rc=$rc size $(stat -c %s $O/r-21-$id.log)"
  grep -a -E '^error(\[|:)|^test .*FAILED|^test result:' $O/r-21-$id.log | sort -u
  restore
}
echo "===== M1 geo_from_kv returns the last"
one $D '    for (k, v) in kv {'
sed -i 's/^    for (k, v) in kv {$/    for (k, v) in kv.iter().rev() {/' $D
run M1 $ENG
echo "===== M2 ORDER BY value"
one $D 'SELECT key, value FROM parquet_kv_metadata(?)'
sed -i 's/SELECT key, value FROM parquet_kv_metadata(?)/& ORDER BY value/' $D
run M2 $ENG
echo "===== M4 texts compared in place of facts"
one $E '            let found = ['
sed -i 's/^            let found = \[$/            let found = [true; 7];\n            let _facts = [/' $E
run M4 $ENG
echo "===== M5 crs_key left out"
one $E 'crs_key != o_crs_key || definition(declared_crs)'
sed -i 's/crs_key != o_crs_key || definition(declared_crs)/definition(declared_crs)/' $E
run M5 $ENG
echo "===== M6 as the form writes it: the parse fault of another key returned with a question mark"
one $E '.and_then(|text| GeoMeta::parse(text).ok());'
one $E '-> Option<Self> {'
one $E '            return None;'
one $E '        Some(Self {'
one $D 'first: &GeoMeta) -> Option<OtherGeoKeys> {'
one $D '    let first_bytes = values.next()?;'
one $D 'let other_geo_keys = other_geo_keys_of(&kv, &geo);'
sed -i -e 's/\.and_then(|text| GeoMeta::parse(text)\.ok());/.map(GeoMeta::parse)\n                .transpose()?;/' -e 's/-> Option<Self> {/-> Result<Option<Self>> {/' -e 's/^            return None;$/            return Ok(None);/' -e '/^        Some(Self {$/,/^        })$/{s/^        Some(Self {$/        Ok(Some(Self {/;s/^        })$/        }))/}' $E
sed -i -e 's/first: &GeoMeta) -> Option<OtherGeoKeys> {/first: \&GeoMeta) -> Result<Option<OtherGeoKeys>> {/' -e 's/^    let first_bytes = values\.next()?;$/    let Some(first_bytes) = values.next() else { return Ok(None) };/' -e 's/let other_geo_keys = other_geo_keys_of(&kv, &geo);/let other_geo_keys = other_geo_keys_of(\&kv, \&geo)?;/' $D
run M6 $ENG
echo "===== M9 return at once when primary_column differs"
one $E '            let definition = |c:'
sed -i 's/^            let definition = |c:/            if primary_column != o_primary_column {\n                differs[1] = true;\n                break;\n            }\n&/' $E
run M9 $ENG
echo "===== M12 None in describe_dataset"
one $K 'other_geo_keys: ds.other_geo_keys().map(|o| OtherGeoKeysInfo {'
sed -i '/^            other_geo_keys: ds\.other_geo_keys()\.map(|o| OtherGeoKeysInfo {$/,/^            }),$/c\            other_geo_keys: None,' $K
run M12 $KER
echo "===== M13 skip_serializing_if on the member"
one $C '    pub other_geo_keys: Option<OtherGeoKeysInfo>,'
sed -i 's/^    pub other_geo_keys: Option<OtherGeoKeysInfo>,$/    #[serde(skip_serializing_if = "Option::is_none")]\n&/' $C
run M13 $KER
echo "===== M14 as the form writes it: the name typed as String"
one $C 'pub differs_in: Vec<GeoKeyName>,'
sed -i 's/pub differs_in: Vec<GeoKeyName>,/pub differs_in: Vec<String>,/' $C
run M14 $PRO
echo "ALL NINE DONE"
```

## r-30-shell-base.sh
```bash
#!/bin/bash
# The base bytes of the shell's three product files, the three test files of section 4, the restore, the clean check.
R=D:/wt/twokeys-build-1224
B=00c2be8e3f4d5a534025f78ab8f48888a97ba3fb
O=D:/wt-data/twokeys-bgate-1224/r
cd $R/frontends/shell || exit 90
P="frontends/shell/src/skp/types.ts frontends/shell/src/admission/describeSummaryText.ts frontends/shell/src/admission/DescribeSummary.tsx"
for f in $P; do git -C $R show $B:$f > $R/$f; done
git -C $R status --porcelain
timeout 1200 npx vitest run src/admission/DescribeSummary.test.tsx src/admission/describeSummaryText.test.ts src/skp/__tests__/fixtures.test.ts --reporter=verbose > $O/r-31-shell-base.log 2>&1
rc=$?
echo rc=$rc >> $O/r-31-shell-base.log
for f in $P; do git -C $R show HEAD:$f > $R/$f; done
echo "porcelain [$(git -C $R status --porcelain)]"
git -C $R diff --exit-code HEAD > /dev/null; echo "diff-rc=$?"
echo "vitest-rc=$rc"
exit 0
```

## r-32-shell-base-set.mjs
```js
import fs from 'node:fs';
const log = fs.readFileSync('D:/wt-data/twokeys-bgate-1224/r/r-31-shell-base.log', 'utf8').replace(/\u001b\[[0-9;]*m/g, '');
const line = (re) => [...new Set(log.split('\n').map((l) => l.trim()).filter((l) => re.test(l)).map((l) => l.replace(/^\S+\s+/, '').replace(/\s+\d+ms$/, '')))];
const red = line(/^×/), green = line(/^✓/);
const has = (set, s) => set.some((l) => l.includes(s));
const named = [
  ['S-T3', 'the row stands with the new fixture, its label and its sentences'],
  ['S-T3', 'no row where the member is null or absent'],
  ['S-T3', 'the words: names alone, an unusable key alone, both'],
  ['S-T3', 'line 6 stands for each of the two sources'],
  ['S-T3', 'is null for a null member, an absent member'],
  ['S-T3', 'gives each shown name of the seven'],
  ['S-T3', 'carries the label of the row and nothing of a file'],
  ['S-T10', "every describe fixture's source has the three keys"],
  ['S-T10', 'describe request/response, including the two brief corrections'],
];
let off = 0;
for (const [id, s] of named) {
  const r = has(red, s), g = has(green, s);
  if (!r) off++;
  console.log((r ? 'red, as section 4 says' : g ? 'GREEN, not as section 4 says' : 'NOT FOUND') + ' | ' + id + ' | ' + s);
}
const others = red.filter((l) => !named.some(([, s]) => l.includes(s)));
console.log('red beyond section 4: ' + others.length);
for (const o of others) console.log('  ' + o);
console.log('red ' + red.length + ' green ' + green.length + ' | named and not red ' + off);
```

REPORT PATH: state/consults/gates/2026-12-24-two-geo-keys-that-differ-the-app-says-so-build-gate-reviewer.md

No call was refused.

---

*Filed whole by the custodian, (45295 bytes, sha256 d2e46b57477936675f1c3ea55cc23d1c7c3c2908fa92f9afb572c805a4f62ef8). The four scripts of the annex are taken from the reviewer's own files, whose sha256 equal the ones the report gives, in place of the typed copies in the message.*
