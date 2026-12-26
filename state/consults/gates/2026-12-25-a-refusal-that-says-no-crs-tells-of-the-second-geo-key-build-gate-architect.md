VERDICT: PASS WITH NOTES — a refusal that says no CRS at 72d72afc0, architect: beyond the approved piece nothing; the other keys read a second time only where the open is refused yes; files that change sides 0; text of another key in a refusal no; ADR-015 kept yes, a note owed no; untrue clauses: S-1 to S-3 0, S-4 0 (one clause can be read two ways, words given in 6); sights clear; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: cut/a-refusal-tells-of-the-second-geo-key @ 72d72afc015f0139d7ea61ea4f54a8a2320e345f

By the three verdicts of AUTONOMY §22: Correctness pass, Evidence pass (by reading; I ran nothing), Documentation: three must-fix before the merge (D1 to D3), one optional (D4).

## 1. What the range changes beyond the approved piece

Nothing. The range has seven files. The product files are three, all in `engine/src`.

| File | Change | Form §2.2 |
|---|---|---|
| `geoparquet.rs` | private `read_other_key` (UTF-8, then `GeoMeta::parse`); `OtherGeoKeys::of` uses it; `pub(crate) fn any_other_gives_crs`; doc comment of `OtherGeoKeys` names the second caller | item 1, and the paragraph after item 3 |
| `dataset.rs` | private `tell_of_other_geo_keys`; three calls in `open_inner` | items 2 and 3 |
| `error.rs` | doc comments of `CrsUndeclared` and `FormatDefaultContradicted`; no code line | the paragraph after item 3 |

- There is no new variant, code, member of `fields`, literal, command, permission or `pub` function, and no fourth field on `OtherGeoKeys`.
- `crs::admit`, `sanity_check`, `convict_or_record` and both `Display` texts are unedited.
- Both new functions have a product caller (`open_inner`, and through it every opener). The seam to the wire is proven from the real shape by the kernel test, which starts at the host's open.
- Lines, added plus removed: product 91 (expected 75, ceiling 100), tests 439 (390, 480), documents 2 (8, 15). No ceiling is passed. Product and tests are over Expected; see N2.

## 2. The second reading

**The other keys are read a second time only where the open is refused: yes.**

- `any_other_gives_crs` has one caller, `tell_of_other_geo_keys`. That function is called at three places in `open_inner`: inside the `return Err(...)` on `undeclared_detail`, and inside a `map_err` closure on `crs::admit` and on `sanity_check`. A `map_err` closure runs only on an error, and `?` then ends the open.
- Inside the function, two returns stand before the reading: one where there is no record, one for every error that is not `CrsUndeclared` or `FormatDefaultContradicted`. A cancelled or failed read in `sanity_check` therefore comes back without a second parse.
- On every open, refused or not, the first reading (`other_geo_keys_of`) stays as it was.
- The second reading works on footer bytes already in memory. It cannot be cancelled, as the first cannot. No speed is claimed, so docs/08 asks for no figure.

## 3. ADR-015

- **Taken, offered or preferred:** nowhere. The function receives an error and returns an error. No value of another key leaves `any_other_gives_crs`, which returns a `bool`. The CRS form gets nothing from it.
- **S-2 as a proposal without a preview:** no. It states that a CRS is given and names neither the CRS nor the column. ADR-015's Consequences let the data doctor propose one with a preview, and docs/05's import path wants detect, propose, preview, apply. This is a detection only.
- **The note of 2026-12-23** stays true word for word. Its item 5 ends: "A refusal under Decision 2 can say that the file declares none although another key does." That is still so, because the opening words stay.
- **A note owed:** to no ADR. ADR-016 and ADR-034 Decision 3 are not touched.
- docs/01 principle 8 is served. The operation class (ADR-006) and the protocol's shape do not change.

## 4. No file changes sides

Exits of `open_inner`, in order. "Same" means the same check and the same error at BASE and HEAD.

| Exit | BASE and HEAD | Can carry the addition |
|---|---|---|
| partitioned source; not a file; path no UTF-8; pool; footer read | same | no |
| `geo_from_kv`, `GeoMeta::parse` (N4 here) | same | no |
| encoding, declared types, shape and axis order of the assertion | same | no |
| return on `undeclared_detail` (R2) | same variant | **yes** |
| `crs::admit` (R3, R4) | same variant | **yes**, for `CrsUndeclared`; `CrsAssertionConflict` and `AxisOrderUnestablished` (N3) pass through |
| `AxisOrderUnsupported` (N2's refused arm) | same | no |
| schema, names, geometry column, covering, internal inconsistencies | same | no |
| `sanity_check` (R1) | same variant | **yes**, for `FormatDefaultContradicted`; read and cancel errors pass through |
| identity, source descriptor | same | no |

- An `Ok` never enters the function. Each of the two variants is rebuilt as itself, so `error_of` gives the same code. I searched for a case that changes sides or code and found none.
- **The user's own CRS:** the first exit is skipped, `admit` does not reach its arm without a declaration and an assertion, and `sanity_check` has no format rule to contradict. Neither refusal can arise.
- **Reopen and Recover** go through the same engine open. The shell bounds what it shows and opens no form.
- **`publish-bundle`** prints the error's `Display` text. **`slice-host`** returns it from `main`, so Rust prints the Debug form: variant and `detail`, without the opening words (the form's L4).
- **What main brought:** the file's own column name in `dataset.rs`, a filter change in `predicate.rs`, a pattern in `kernel/src/skp.rs`. None builds either error or stands at one of the three exits. The builders in product code are the first exit, `crs::admit` and `convict_or_record`, all through the function. This agrees with the main-in report.

## 5. The message as an output

- **Text of another key:** none can reach it. A parse fault is dropped by `.ok()`; the CRS and the column name end in a `bool`; what is added is fixed words and one number.
- **The count** is a `u32`, so at most ten digits.
- **Length:** the addition is at most 246 bytes, plain ASCII, no line break.
- **Not bounded, as today:** the first key's own version text (R2) and `bbox` numbers (R1) in `detail` at a direct open. A reopen or Recover cuts each text at 1,024 units and marks it (`shownText`).
- **Drawn as text everywhere:** `RefusalBlock` puts code, message and fields into React text children. I found no raw-HTML drawing in the shell's product source. The session log line is the code and the message as one string.
- **Does a client read its words:** I found none. The CRS form is chosen by code alone (`formFamilyForCode`, `nextFormFamily`). Helpers that split a terminal's text split after the code at the first colon and space; the addition holds no colon.

## 6. The clause tables

### S-1 to S-3, alike for R1 to R4

T = true, – = not said. No clause is untrue in any case.

| Clause | K1 | K2 | K3 | K4 | K5, K6 | gives + none | unusable + none | gives + unusable | Shown by |
|---|---|---|---|---|---|---|---|---|---|
| S-1 the file has {n} `geo` keys | T | T | T | T | – | T | T | T | `OtherGeoKeys::of`, `keys` |
| S-1 only the first is used | T | T | T | T | – | T | T | T | `geo_from_kv` |
| S-2 at least one other gives a CRS | T | T | – | – | – | T | – | T | `any_other_gives_crs`, `declared_crs` |
| S-2 for the geometry column named in that key | T | T | – | – | – | T | – | T | `GeoMeta::parse` reads only the entry of its `primary_column` |
| S-2 which can be another column | T ("can") | T (it is) | – | – | – | T | – | T | no compare of columns is made |
| S-3 at least one other cannot be used | – | – | T | T | – | – | T | T | `some_unusable`, `read_other_key` |
| S-3 not known whether it gives a CRS | – | – | T | T | – | – | T | T | nothing is kept of a key that fails |

- **N1 to N4:** nothing is said. N1 and one arm of N2 open; the others meet other errors.
- **K3:** the text does hold a `crs`, but the reader refuses the key and takes nothing from it, so "it is not known" is true of the app.
- **Order** with three keys: S-1, S-2, S-3.

### S-4, sentence by sentence

It is the advisor's proposal and not the human's wording.

| Sentence | K1, K2 | K3, K4 | K5 | K6 | Three keys | N1 to N4 |
|---|---|---|---|---|---|---|
| 1. can be refused with the message that it declares none | true | true | true | true | true | true ("can") |
| 2a. says in brackets if another gives one for the column that key names | true | not its case | not its case | not its case (see 4) | true | not its case |
| 2b. or if another cannot be used | not its case | true | not its case | not its case | true | not its case |
| 3. does not say which system | true | true | true | true | true | not its case |
| 4a. silent on a readable key that gives it as a text | not its case | not its case | not its case | true | true of that key | not its case |
| 4b. or only for another column | **two readings** | not its case | true (L6) | not its case | true of that key (L6) | not its case |

**4b.** Read as "a column other than the one that key names", it is true; that is the form's reading and mine, so I count 0 untrue. Read as "a column other than the first key's", it is untrue of K2, where S-2 is said. Whole words for sentence 4 that leave one reading:

> It is silent on a key the app can read that gives its reference system as a text, or that gives one only for a column other than the geometry column it names.

Clause check: "a key the app can read" is a key `read_other_key` accepts. "As a text" gives `declared_crs` None (test E5). "Only for a column other than the geometry column it names" holds because `GeoMeta::parse` reads only that column's entry.

For the source comment, not the sentence: at a reopen or a Recover, a very long version text or very large `bbox` numbers in the first key can push the addition past the cut at 1,024 units (L3).

**Item 108's other sentences** stay true. The sentence S-4 replaces is still literally true, since the opening words stay, but it no longer tells the whole. **Item 2:** nothing in it became untrue by this piece.

### Documents and comments

- **`engine/README.md`, changed line:** true of K1 to K4, and its two named tests exist. It says "gives a CRS" without the limit to the column that key names, and it credits `Dataset::open` alone. See D3.
- **`error.rs`, both comments:** true. "Can also end" fits, and "no text of another key" is shown in 5.
- **`geoparquet.rs`, `OtherGeoKeys`:** true. The refusal reads `keys` and `some_unusable`.
- **`geoparquet.rs`, `read_other_key`:** true.
- **`geoparquet.rs`, `any_other_gives_crs`:** true except its last clause, which says nothing a reader can check. See D1.

## 7. The two texts beside each other

The row is `otherGeoKeysText`, shown once the user's CRS has opened the file.

| | Refusal | Row | Agree |
|---|---|---|---|
| K1 | S-1 S-2 | count; CRS differs; another may give one | yes |
| K2 | S-1 S-2 | the same, with geometry column among the differences, and the line on columns | yes |
| K3, K4 | S-1 S-3 | count; at least one other cannot be used | yes |
| K5 | nothing | no row where nothing differs; where `crs: null` stands against no `crs`, "another may give one" | yes: "may" |
| K6 | nothing | no row beside R3 or R4 when only this differs, since both read as no usable CRS; beside R1 or R2 "another may give one" | yes: "may" |

Nothing is owed there by this piece. K6 beside R3 stays silent in both places; that belongs to the node of a `crs` given as a text.

## 8. What the human will be asked

Each point of §9 is still true of the built code:
- **Whole string with S-1 and S-2, and with S-1 and S-3:** as fenced in §2.5; tests E1 and E6 assert both whole.
- **The opening words stay and the addition contradicts them:** true for K1 and K2. For K3 and K4 the addition leaves it open.
- **S-2 and S-3 together with three keys:** true (E7).
- **First part longer in R2:** true. It is longer in R1 too, as the third string of §2.5 shows.
- **The second refusal:** true. It can also carry S-3.

Not on that list and worth telling, most important first:
1. **Silence does not mean that no other key names a CRS.** Where another key gives it as a text (K6), or only for a column it does not name (L6), the old words stand alone and are untrue of the file.
2. **The message does not say which CRS, and no place in the app shows it.** The user must look in the file with another tool.
3. In R1 the other key can give OGC:CRS84 itself, the very system the message has just contradicted. S-2 then reads like a way out and is none.
4. The words stand twice on the screen, in the message and in the `detail` field, as today.
5. If the user's own CRS is refused in turn, that refusal takes the place of this one and the addition is gone from the block (L7).

## 9. What else became untrue

Nothing. I searched docs/, SKP-V0.md, KNOWN-LIMITATIONS.md, the walkthrough and the comments of `engine/src`.
- **SKP-V0.md:** §5 says `message` is the `Display` text verbatim and `fields` the variant's named fields; both hold. The skp/0.21 entry says "nothing of the other key crosses the wire"; it speaks of that version's change, and no text of the key crosses now either.
- **Walkthrough:** the refusal row that quotes the undeclared-CRS message uses a file with one key; it stays true.
- **docs/05, docs/09, docs/10:** no sentence is touched.

## 10. §8, sight by sight

1. `Display` texts, byte test, `admit`'s `detail`: clear; none is edited.
2. CRS, column name or parse fault of another key: clear (5).
3. Another key taken, offered or put into the form: clear (3).
4. New member, code or literal: clear.
5. Fact read from `differs_in`, or a new field: clear. It comes from `declared_crs` and `some_unusable`.
6. A file that changes sides: clear (4).
7. Advice in S-1 to S-3: clear. The advice that follows is the human's own text, unchanged.
8. The merge's.

## 11. The pieces beside it

The forms of dates shown, step 1, and of P-A in MAIN do not name `dataset.rs` or `geoparquet.rs` where I searched them. That they change those files is the brief's word. I did not read their branches.
- **Dates shown, step 1:** a new exit in `open_inner` that builds one of the two errors would merge cleanly and carry no addition.
- **Dates shown, step 1:** SKP-V0.md and the protocol literal move; this piece writes no literal, so only its kernel test's file can meet that change.
- **P-A:** a second or moved call of `sanity_check` without the `map_err` would lose the addition for R1, without a conflict.
- **P-A:** a change to what `GeoMeta::parse` accepts in `covering` changes which other keys "cannot be used", and so when S-3 is said.
- **L1:** a variant of its own for a `crs` given as a text would fall to the arm that returns every other error, so R4 would lose the addition silently.
- **L1:** if `GeoMeta::parse` refuses or reads a text, K6 becomes S-3 or S-2. Sentence 4 of S-4 and tests E4 and E5 must then change.

## 12. The human's three rules

1. An operation tells which records it will use, and how many, beside its button: not touched; no operation or button is added.
2. Scrolling leaves a closed control alone: not touched; no control changes.
3. Opening a tool leaves the map where it is: not touched; no tool is added.

## 13. Posture

Posture (a): changes nothing. The same reader reads the same untrusted footer; only the engine's fixed words and one count come out (docs/09).
Posture (b): changes nothing. The refusal comes before a dataset, ticket or stream exists. ADR-019 is still Proposed and ADR-020 Accepted; neither is touched.
Posture (c): changes nothing. No command, argument, permission or file of `capabilities/` is in the range.

## Findings

No Correctness, Evidence or Architecture finding. None of these blocks, and none is the human's wording.

**D1, Documentation, must fix.** `engine/src/geoparquet.rs`, comment of `any_other_gives_crs`. In place of "the facts of a key that is not read are not asked for.":
> It stops at the first such key, and says nothing of a key that cannot be used.

So the end reads "…to say so in the refusal. It stops at the first such key, and says nothing of a key that cannot be used." Check: `.any(..)` stops at the first; `is_some_and` gives false for a key that cannot be used.

**D2, Documentation, must fix.** `engine/tests/a_refusal_tells_of_the_second_geo_key.rs`, the line on mutation M11 names E1's test and then counts E1 again. In place of "and the six others that tell of another key (E1 to E4, E7, E8)":
> and the five others that tell of another key (E2 to E4, E7, E8)

**D3, Documentation, must fix.** `engine/README.md`, two places.
- "Last verified at" has no entry for the new pointer, though earlier pieces added one. Add:
> ; the Open and admission row's refusal that tells of another `geo` key and its two pinned tests, at 72d72afc0
- In the changed line, in place of "of another `geo` key that gives a CRS or cannot be used, by `spatial_engine::Dataset::open` through its private `tell_of_other_geo_keys`":
> of another `geo` key that gives a CRS for the geometry column it names, or that cannot be used, at every open of a `spatial_engine::Dataset`, through the private `tell_of_other_geo_keys` in `engine/src/dataset.rs`

Check: the limit is `primary_column` in `GeoMeta::parse`; every opener ends in `open_inner`; the function is private to that file.

**D4, Documentation, optional.** `engine/src/dataset.rs`, comment of `tell_of_other_geo_keys`. "And read only where the open is refused" does not say what is read, and a record with neither fact is not named. Whole comment:
> Adds to a refusal "the file declares no CRS" (`CrsUndeclared`, `FormatDefaultContradicted`) that the file has other `geo` keys. Where `other` holds the record and another key gives a CRS, or cannot be used, `detail` gains the count and the fact. Every other error, every case without a record, and every record with neither fact is returned as it came. Called at the three exits of `open_inner` that can return those errors; the other keys are read again only when one of the two is returned.

**N1, record.** §7 says "A state that §4 does not predict stops the piece." M11 also turned E6 red, which §4 does not name; the worker went on and disclosed it. By reading, the cause is how M11 was made: it looked for the text of a `crs` object, so it also picked K3's key, which cannot be used. The mutation is caught by more tests than predicted, and nothing is hidden. The closing amendment should record it.

**N2, record.** Product 91 against 75 expected, and tests 439 against 390. Under the class 8 rule this goes into the closing amendment, with the §7 lines left as they are.

**N3, the brief.** It places `sanity_check` in `engine/src/crs.rs`; it stands in `engine/src/dataset.rs`.

## To the advisor, in one place

1. Sentence 4 of S-4: the words in 6, or the proposal as it stands. With either, the comment on the cut at 1,024 units.
2. The five points of 8 for the draft to the human; the first two matter most.
3. D1 to D3 are applied by the worker with no new gate and listed in the pull request's text; D4 as you choose.
4. N1: whether a disclosed kill beyond the prediction is taken as it is. I propose yes.
5. N1 and N2 go into the closing amendment.
6. For the L1 node's form: the two lines in 11.

## Files read

**At HEAD:** by symbol, `engine/src/dataset.rs`, `geoparquet.rs`, `crs.rs`, `error.rs` and `layout.rs`; `kernel/src/skp.rs` and `main.rs`; `kernel/src/bin/publish-bundle.rs`; the shell's `admission/` files named in the brief, `describeSummaryText.ts`, `project/shownText.ts`, `console/render.ts` and the callers of the session log; the three test files; `engine/README.md` in part.

**In MAIN:** the form, the ruling, both form gates, ADR-015, docs/01, docs/09 and docs/10 whole. In part: docs/05 (its CRS part); SKP-V0.md §5, the start of §7 and the skp/0.21 entry; KNOWN-LIMITATIONS items 2 and 108; the directive of 2026-10-10, item 5, whose text is the `Display` text; ADR-034 Decision 3; ADR-019 and ADR-020 (status lines); the PLAN entries of this piece and of L1. By search only: ADR-016, the walkthrough, the forms of dates shown and of P-A.

**In the gate folder:** the diff, the counts, the log and both reports.

**Not read:** the branches of the pieces beside this one, the rest of SKP-V0.md, and the human's message of 2026-12-17 itself (I used the form's quotation of it). The runs in the worker's reports are leads; I repeated none.

**Departure:** one early search printed more than the tool shows. I did not open the saved copy and searched again more narrowly.

REPORT PATH: state/consults/gates/2026-12-25-a-refusal-that-says-no-crs-tells-of-the-second-geo-key-build-gate-architect.md

No call was refused.

---

**Filed by the custodian as the gate gave it, unchanged.**
