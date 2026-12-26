CRS REFUSAL WITH A SECOND KEY, FORM READ AGAINST 960f3f02c: claims of the draft that do not hold 6; the second key's fact is known at the refusal yes; the human's text unchanged yes; cases 31, untrue today 14, silent today 5; wire changes none; strings 4; tests 11; mutations 11; files 8; lines product 80 tests 430 documents 15; posture (a) changes nothing (b) changes nothing (c) changes nothing; new open points 6

Line figures are ceilings, added plus removed; I expect 60, 330 and 8. Code paths are relative to D:/wt/twokeys-build-1224. I ran nothing: each outcome of a test or mutation is a PREDICTION.

# Part 1. The draft against the code

**Can a second key's CRS be known where the refusal is made? Yes, at all three exits, and no check has to move.** In `Dataset::open_inner` (`engine/src/dataset.rs`) the footer list `kv` and the record `other_geo_keys` are both made before the first exit and are still in scope at the last. But the record does not hold the fact: `OtherGeoKeys::of` drops each parsed key after the compare. So the other keys are read once more, on the way out of a refusal only.

**What does not hold (6)**

| # | The draft's claim | What the code does | The form's new words |
|---|---|---|---|
| 1 | §2.2: a `pub(crate)` fact on `OtherGeoKeys`, from which the addition is made | The helper `told` in `engine/tests/two_geo_keys_that_differ.rs` builds the record by struct literal from outside the crate, so any new field stops that merged test from compiling. This also meets the draft's own invalidator (a record that cannot hold the fact) | §2.2: the fact stays off the record; a `pub(crate)` function reads it from the keys at the refusal |
| 2 | §2.1: today's words are "true" in K5 and "silent" in K6 | `GeoMeta::parse` stores a `crs` given as a text as `CrsKeyState::ExplicitNull`. By ADV-2026-12-23-19 item 3 the words are then untrue of the file. This reaches six cases: K6 for R1 to R4, and R4 with K4 and K5 | §2.1 marks the six as L1 and names the node. 14 and 5 stay the counts this piece answers |
| 3 | §2.7: after the user typed a CRS, the row shows one line in K1 and K2 and one in K3 and K4 | `otherGeoKeysText` also shows lines 2 and 3 in K1 and K2, and line 4 in K2. Line 6 also stands after some refusals that said nothing (`crs: null` against no `crs`) | §2.7 rewritten; nothing is owed there |
| 4 | §4: what M5, M8 and M9 turn red | The lists are too short, since the tests compare `detail` whole | §4 lists corrected |
| 5 | §4: the mutation table is complete | E9 has none; the template asks for one per new test. No mutation tests `{n}` either | M10 and M11 added |
| 6 | First line, §2.3 and §9: the human is not needed | Overtaken by ADV-2026-12-23-19 item 4 | §9: needed before the merge |

**Each line of the rule table**

| Line | Holds | By |
|---|---|---|
| R1 | yes | `format_semantics` gives the default; `sanity_check` reads the first key's `bbox` first and ends in `convict_or_record` |
| R2 | yes | `undeclared_detail`, returned by `open_inner` |
| R3 | yes | `crs::admit`, the arm with neither a declaration nor an assertion |
| R4 | yes; its reading with K4 and K5 is claim 2 | `GeoMeta::parse` |
| K1, K2 (8 cases) | yes | the other key parses with `declared_crs` present |
| K3 (4) | yes | `AxisOrderUnestablished` inside `GeoMeta::parse`, so `some_unusable` |
| K4 (4) | yes | `some_unusable`, for bad UTF-8, bad JSON, a missing column and a repeated member |
| K5 (4) | R1 to R3 yes, R4 no | claim 2; see also L5 of the form |
| K6 (4) | what is added holds (nothing); "not counted" gets the L1 mark | claim 2 |
| N1 to N4 | yes | `format_semantics`, `GeoMeta::parse` |
| three keys (3) | yes | `of` folds over all other keys |

**The places in `open_inner`**
- The three exits are as the draft says: the return on `undeclared_detail`, the `?` of `crs::admit` and the `?` of `sanity_check`. No fourth place in the engine's product code builds either error.
- The record is never `None` where something is owed. A first key without a CRS and another with one differ in `crs`; an unusable key sets the flag.

**Names and texts**

| Name or text | Result |
|---|---|
| `OtherGeoKeys` | lives in `engine/src/geoparquet.rs`, as the draft's file list has it |
| `write_with_geo_keys` | exists in `engine/src/fixture.rs` and takes each key as `Option<&str>` |
| `kernel/tests/two_geo_keys_skp.rs` | exists. Its `open_and_describe` panics on a refusal, so the new test needs a small helper of its own |
| Both `Display` texts, `error_of`, `formFamilyForCode`, the byte test | as the draft says |
| The sentence of item 108 | stands word for word as the draft quotes it |
| L3's cut at 1,024 units | holds, but it is the shell's (`shownText`, `shownRefusal`), not the kernel's, and it cuts the message and the field each on its own |

# Part 2. The form

-----
# A refusal that says the file declares no CRS tells of the second `geo` key: full preregistration

Path: governance/forms/engine/A-REFUSAL-THAT-SAYS-NO-CRS-TELLS-OF-THE-SECOND-GEO-KEY-PREREGISTRATION.md

- **Authority:** PLAN node `a-refusal-says-the-file-declares-no-crs-while-its-second-geo-key-does`; ADV-2026-12-23-08 item 7 (S2, straight behind the two-keys piece); ADV-2026-12-23-11 items 5 to 7; ADV-2026-12-23-19 items 3 to 12.
- **Drafted by** lead-data by reading at main ae73a95a, and read again against the two-keys code at 960f3f02c.
- **Base:** main after the two-keys piece (`two-geo-keys-that-differ-open-on-the-first-and-the-app-says-so`) has merged. An amendment names the commit before any code. "Today" means that base.
- **Committed before any code.** Append-only once committed. An amendment made after an outcome was seen says so in its first line.
- **Full form:** a new sentence reaches the user, and the tests alone pass the 150 lines of `governance/AUTONOMY.md` §21c.

## §0. Disclosure

**Sources:** the two-keys form and its code; the code named in §2. The reuse lookup found no prior art; nothing is copied from another project.

**Known from a run of others** (state/consults/2026-12-22-a-file-duckdb-writes-with-the-users-own-geo-key-one-engine-run-tester-report.md):
- DuckDB 1.5.5, given a user's own `geo` key, wrote two keys, the user's first.
- In that run its own key held no `crs`, and the four files refused met `FormatDefaultContradicted`. No run has shown it write a second key with a `crs` behind a first key without one.

**Whose words the refusals are**
- `CrsUndeclared`: the human's wording (state/directives/2026-10-10-docs-lane-slot-2-order-reaim-answers-strike-crs-wording.md item 5).
- `FormatDefaultContradicted`: the engine's text. No record was found in which the human worded it.

**Not known:** how often such files occur. Nobody ran the app on one.

**Hypotheses**
- H1. The compare stands before all three exits of §2.2. True by reading; tested by E1 to E3.
- H2. A first key of version 1.1.0 without `crs`, whose own `bbox` is in metres, ends in `FormatDefaultContradicted` at level `metadata`. By reading; tested by E3's first run on the base.

No measurement is made.

## §1. Claims

**May claim**
- C1. Where the open is refused because the first `geo` key gives no usable CRS, and another usable key declares one, the refusal says that another gives one.
- C2. Where another key cannot be used, the same refusal says so, and that it may give one.
- C3. The human's text around `{detail}` is the same bytes as before.
- C4. No file that opened is refused, and no file that was refused opens.

**May not claim**
- Which key is right, which CRS the other gives, or that it was checked against the data.
- That the other key speaks of the same geometry column.
- That silence means that no key names a CRS (L1, L5).
- That the refusal's opening words, that the file declares no CRS, became true. They stay; the addition stands beside them.
- Anything about speed or a release branch.

**Falsifier:** a file refused as in §2.1, with a usable other key that declares a CRS, whose message does not say so; or a changed message for a file with one `geo` key; or any text of another key in a refusal.

ADR-015 and its note of 2026-12-23 stay true word for word: no key is taken in place of the first.

## §2. The change

### 2.1 The rule

**The first key,** where the open ends in one of the two refusals:

| | First key | Refusal |
|---|---|---|
| R1 | no `crs`, version 1.0.0 or 1.1.0, coordinates outside the degrees domain | `engine.format_default_contradicted` |
| R2 | no `crs`, another version | `engine.crs_undeclared` |
| R3 | `crs: null` | `engine.crs_undeclared` |
| R4 | `crs` that is no object, for example a text | `engine.crs_undeclared` |

**The second key,** for each of R1 to R4 (24 cases). All are refused today and stay refused.

| | Second key | Cases | Today's words | Added |
|---|---|---|---|---|
| K1 | declares a CRS the engine can read, same geometry column | 4 | untrue of the file | S-1 S-2 |
| K2 | the same, for another geometry column | 4 | untrue of the file | S-1 S-2 |
| K3 | declares one whose axis order cannot be read, so the key cannot be used | 4 | untrue of the file | S-1 S-3 |
| K4 | cannot be used for another reason | 4 | silent on a key set aside; with R4 also L1 | S-1 S-3 |
| K5 | declares none, or equals the first | 4 | true with R1 to R3; with R4 untrue, L1 | nothing |
| K6 | gives its `crs` as a text | 4 | untrue, L1 | nothing |

**L1 cases** are not repaired here. They belong to the node `a-crs-given-as-a-text-is-refused-as-if-the-file-declared-none`.

**The first key, not in these refusals** (4 cases, nothing changes):

| | First key | Today and after |
|---|---|---|
| N1 | no `crs`, version 1.0.0 or 1.1.0, coordinates inside the domain or none to judge | opens as OGC:CRS84; the two-keys row tells |
| N2 | a `crs` object without an id | opens on that definition; the row tells |
| N3 | a `crs` object whose axis order cannot be read | `engine.axis_order_unestablished` |
| N4 | its geometry column missing in `columns` | `engine.geo_metadata` |

**Three keys** (3 cases, alike for R1 to R4, each counted once). The rule is any other key, not the second.

| Others | Today's words | Added |
|---|---|---|
| one gives a CRS, one gives none | untrue | S-1 S-2 |
| one cannot be used, one gives none | silent | S-1 S-3 |
| one gives a CRS, one cannot be used | untrue | S-1 S-2 S-3 |

Sum: 31 cases. This piece answers 14 untrue today (K1, K2, K3, two with three keys) and 5 silent (K4, one with three keys).

### 2.2 Where it is found and where it is said

1. **`engine/src/geoparquet.rs`:** the reading of another key's value (UTF-8, then `GeoMeta::parse`), today inside `OtherGeoKeys::of`, becomes one private function. `of` uses it, and so does a new `pub(crate)` function that says whether any other key has `declared_crs`. The record gains no field; `of` decides as before.
2. **`engine/src/dataset.rs`:** one private function takes an `EngineError`, `&kv` and the record.
   - For `CrsUndeclared` and `FormatDefaultContradicted`, where another key gives a CRS or `some_unusable` holds, it appends S-1, then S-2, S-3 or both, to `detail`. `{n}` is the record's `keys`.
   - Every other error, and every case without a record, passes through unchanged.
3. **`open_inner` calls it at three exits and nowhere else:** the return on `undeclared_detail`, `crs::admit` and `sanity_check`.

So the other keys are parsed a second time only where the open is refused. `crs::admit`, `format_semantics`, `sanity_check`, `convict_or_record` and both `Display` texts are not edited. In `engine/src/error.rs` only the doc comments of the two variants change: they say what `detail` can also hold. No check moves and none is added.

### 2.3 The ways weighed

| Way | Why or why not |
|---|---|
| **A. A sentence in `detail`: taken** | engine only; reaches every place where the refusal is shown; the text around the slot stays |
| B. A new member of the error's `fields` | a new literal and shell words; no field by name now (ADV-2026-12-23-19 item 9) |
| C. A line in the CRS form | B's cost and shell code; a reopen, Recover and the command line show no form |
| D. Another `Display` text | changes the human's wording |

A's price: a program must read words to learn the fact.

### 2.4 How much is said

That another key gives a CRS, not which (ADV-2026-12-23-19 item 6). Beside a form with one field for this value, a name would be an offer without a preview. No button takes the other key.

### 2.5 The strings

Proposals for the gates and the advisor. S-1 to S-3 state engine facts and give no advice.

- **S-1:** ``; the file has {n} `geo` keys and only the first counts``
- **S-2:** `; at least one other gives a CRS for the geometry column it names`
- **S-3:** `; at least one other cannot be used and may give a CRS`

The two whole strings that go to the human (R3 with K1; R3 with K3 or K4):

```
refused: the file declares no CRS and none was asserted by the caller (no `geo` metadata CRS on the primary geometry column; the file has 2 `geo` keys and only the first counts; at least one other gives a CRS for the geometry column it names). GeoParquet's OGC:CRS84 default is applied only when the crs key is absent in a file of version 1.0.0 or 1.1.0; otherwise assert a CRS to open the file (docs/05, no silent conversion)
```
```
refused: the file declares no CRS and none was asserted by the caller (no `geo` metadata CRS on the primary geometry column; the file has 2 `geo` keys and only the first counts; at least one other cannot be used and may give a CRS). GeoParquet's OGC:CRS84 default is applied only when the crs key is absent in a file of version 1.0.0 or 1.1.0; otherwise assert a CRS to open the file (docs/05, no silent conversion)
```

The second refusal, whole (R1 with K1):

```
refused: the file declares no CRS, so GeoParquet's absent-key rule supplied OGC:CRS84 — and the file's own coordinates contradict it (at level `metadata`, read from the `geo` metadata's own `bbox` member [2600000, 1200000, 2600010, 1200010] under the format rule geoparquet:1.1.0#crs-absent-default: [2600000, 1200000, 2600010, 1200010] leaves ±180/±90; the file has 2 `geo` keys and only the first counts; at least one other gives a CRS for the geometry column it names). A coordinate outside ±180/±90 is not longitude/latitude on WGS84. Assert the CRS this file is actually in to open it
```

**Clauses of S-1 to S-3,** alike for R1 to R4. In K5, K6 and N1 to N4 nothing is said.

| Clause | K1 | K2 | K3 | K4 | Gives + none | Unusable + none | Gives + unusable |
|---|---|---|---|---|---|---|---|
| the count of `geo` keys | true | true | true | true | true | true | true |
| only the first counts | true | true | true | true | true | true | true |
| another gives a CRS | true | true | not said | not said | true | not said | true |
| for the geometry column it names | true | true | not said | not said | true | not said | true |
| another cannot be used | not said | not said | true | true | not said | true | true |
| and may give a CRS | not said | not said | true; it does | true; not known | not said | true | true |

**S-4,** for KNOWN-LIMITATIONS item 108, in place of its sentence "When the first key gives no reference system the app can use, the file can be refused with the message that it declares none, although another key declares one.":

> When the first key gives no reference system the app can use, the file can be refused with the message that it declares none. Where another key gives one, or cannot be used, the message says so in brackets. It does not say which reference system the other key gives, and it says nothing where that key gives it as a text.

| Clause of S-4 | K1, K2 | K3, K4 | K5 | K6 | Three keys | N1 to N4 |
|---|---|---|---|---|---|---|
| can be refused as declaring none | true | true | true | true | true | true: "can"; N1 opens, and N2 to N4 do not meet this message |
| another gives one: the message says so in brackets | true | not its case | not its case | see the last clause | true | speaks of the refusal only |
| another cannot be used: the message says so | not its case | true | not its case | not its case | true | as above |
| does not say which | true | true | true | true | true | true |
| silent where that key gives it as a text | not its case | not its case | not its case | true | true of that key | not its case |

### 2.6 The wire

No shape changes: the same codes, the one field `detail`, no new member, fixture or protocol literal. `message` and `detail` grow by the engine's own words and one count. No text of another key is added.

### 2.7 Where it is seen

| Place | After |
|---|---|
| Direct open, and each new try from the CRS form | in the message and in the `detail` field, above the form |
| Reopen of a project, Recover | the same block, without the form; L3 |
| Console rows | longer text |
| `publish-bundle`, `slice-host` | the engine's error with its `detail`; L4 |
| Any other SKP client | `message` and `fields.detail` |

**Screen reader:** the block has `role="alert"` and stands before the form. The addition is read in the message and in the field, as `detail` is today.

**After the user typed a CRS,** the file opens and the two-keys row is unchanged:
- K1 and K2: the count, what differs, and "The first key gives no CRS the app can use; another may give one."; K2 also the line on the geometry column.
- K3 and K4: the count, and "At least one other key cannot be used by the app."
- That first line can also stand where the refusal said nothing (`crs: null` against no `crs`). It says "may" and stays true. Nothing is owed there.

### 2.8 The human's three rules of 2026-12-17

From item 5 of the message filed under state/directives/ that day:
1. "An operation says which records it will use, and how many when that is known, beside its button." Not touched: no operation is added or changed.
2. "Scrolling never changes a control that is not open." Not touched: no control changes.
3. "Opening a tool never moves the map." Not touched: no tool is added.

No shell product code changes.

### 2.9 Documents and portability

- **KNOWN-LIMITATIONS item 108:** S-4 once ruled and fenced, and one comment line with its source. Item 2 stays true.
- **`engine/README.md`, the owner's index:** pointers only, on the typed refusals line.
- No walkthrough row (ADV-2026-12-23-19 item 11).
- **Platform:** no feature here depends on the operating system.

## §3. Fixtures

All are made in the tests by `write_with_geo_keys`; none is added to the tree.
- **R1's first key:** version 1.1.0, no `crs`, its own `bbox` in metres. **N1's:** the same with a `bbox` inside the degrees domain.
- **R2's:** no `crs`, a version that is not pinned. **R3's:** `crs: null`. **R4's:** `crs` as the text EPSG:2056.
- A key that gives a CRS declares EPSG:2056. K2's names `geom_far`. K3's has a `crs` object without a coordinate system. K4's is no JSON.

## §4. Tests and mutations

New file `engine/tests/a_refusal_tells_of_the_second_geo_key.rs`, through the public openers only, so it compiles on the base. "Today's `detail`" is taken from the refusal of the same first key alone. Every state is a PREDICTION.

| | Test | Fixture and assertion | On the base |
|---|---|---|---|
| E1 | `a_null_crs_beside_a_key_that_gives_one_says_so_in_the_refusal` | R3 K1: `CrsUndeclared`; the message is the first fence of 2.5 | red |
| E2 | `an_unpinned_version_beside_a_key_that_gives_a_crs_says_so` | R2 K1: today's `detail`, then S-1 S-2 | red |
| E3 | `a_contradicted_default_beside_a_key_that_gives_a_crs_says_so` | R1 K1: `FormatDefaultContradicted`; today's `detail`, then S-1 S-2 | red |
| E4 | `a_crs_given_as_a_text_beside_a_key_that_gives_one_says_so` | R4 K1: as E1 | red |
| E5 | `nothing_is_added_where_no_other_key_gives_a_crs` | R3 with an equal key, one without `crs`, one that differs in `bbox` only, one with `crs` as a text: today's `detail` | green |
| E6 | `another_key_that_cannot_be_used_is_told_of` | R3 K3 and R3 K4: the second fence of 2.5; no S-2 | red |
| E7 | `with_three_keys_any_other_key_counts` | R3 with: none then gives; gives then none; unusable then none; gives then unusable. "None" is a key without `crs`. The additions of 2.1, count 3 | red |
| E8 | `a_key_for_another_geometry_column_is_told_of_without_its_name` | R3 K2: today's `detail`, then S-1 S-2; neither `geom_far` nor the CRS identifier in the message | red |
| E9 | `no_file_changes_sides` | R3 K1 with an assertion opens as caller-asserted; N1 beside a key that gives a CRS opens as OGC:CRS84; N4 is refused with today's message; a first key with a CRS beside one without opens | green |

| | Test | Fixture and assertion | On the base |
|---|---|---|---|
| K1 | `the_refusal_that_tells_of_another_key_reaches_the_wire_with_no_new_field`, in `kernel/tests/two_geo_keys_skp.rs` | E1's and E3's files through the host: codes unchanged; `fields` holds `detail` alone; the messages are the first and third fences of 2.5; the second key's CRS identifier is nowhere in the error | red |
| S1 | `the refusal that tells of another geo key is shown whole`, in `frontends/shell/src/admission/RefusalBlock.test.tsx` | K1's first message and `detail` given to the block: the element with `role="alert"` holds both, uncut | green: a guard |

S1's text is a copy; K1 is the proof of the text. Neither new test writes a protocol literal by hand.

**Mutations,** each alone, made as written, reported with its changed lines, then reverted. All PREDICTIONS:

| | Mutation | Turns red |
|---|---|---|
| M1 | no addition at the exit of `crs::admit` | E1, E4, E6, E7, E8, K1 |
| M2 | none at the return on `undeclared_detail` | E2 |
| M3 | none at the exit of `sanity_check` | E3, K1 |
| M4 | the fact read from the last other key only | E7 |
| M5 | the fact replaced by "`differs_in` holds `crs`" | E5, E7 |
| M6 | `some_unusable` ignored | E6, E7 |
| M7 | S-1 added whenever a record stands | E5 |
| M8 | the CRS identifier put after S-2 | E1, E2, E3, E4, E7, E8, K1 |
| M9 | `RefusalBlock` leaves out the message | S1, and the existing test of that file on a changed source |
| M10 | `{n}` always 2 | E7 |
| M11 | `open_inner` reads the first key that gives a CRS, in place of the first | E9, E1 to E4, E7, E8, K1, and tests of the two-keys file |

**Existing tests:** none is edited, by reading. The two-keys tests, its unit test on UTF-8 and `the_crs_undeclared_message_is_the_human_wording_byte_for_byte` stay as they are and green.

## §5. Limits, invalidators, falsification

**Limits**
- L1. A `crs` given as a text is not read as a CRS. Where another key gives one so, nothing is said; where the first or only key does, the refusal still says that the file declares none. Node: `a-crs-given-as-a-text-is-refused-as-if-the-file-declared-none`.
- L2. The refusal does not say which CRS the other key gives, nor for which column by name.
- L3. A reopen and a Recover cut the message and each field at 1,024 units, in the shell. The addition alone does not reach that; a very long version text in R2 could.
- L4. What the two command-line programs print around the error is not settled here.
- L5. Another key of version 1.0.0 or 1.1.0 without a `crs` declares none, so nothing is said, although the format's own rule would read it as OGC:CRS84.

**Invalidators:** on the base, the compare stands after one of the three exits, or a fourth place builds one of the two errors, or `kv` is not at hand at an exit; or a string is ruled that needs a text of the file. Then the piece stops and the form is amended before code.

**Falsification:** if E9 or the byte test goes red for any reason but the test's own fault, the way itself is wrong and the piece stops.

## §6. Instruments

`cargo test` for the engine (feature `fixture`) and the kernel; the shell's vitest; `cargo fmt` and `clippy` as CI runs them; `verify-cites` and `verify-test-claims`. No timing, no e2e series, no launch of the app.

## §7. Declared values and ceilings

**Files, at most 8:** `engine/src/dataset.rs`, `engine/src/geoparquet.rs`, `engine/src/error.rs` (comments only), `engine/tests/a_refusal_tells_of_the_second_geo_key.rs` (new), `kernel/tests/two_geo_keys_skp.rs`, `frontends/shell/src/admission/RefusalBlock.test.tsx`, `KNOWN-LIMITATIONS.md`, `engine/README.md`.

| Lines, added plus removed | Expected | Ceiling |
|---|---|---|
| Product | 60 | 80 |
| Tests | 330 | 430 |
| Documents | 8 | 15 |

**One stop:** over any ceiling, or at a ninth file, the worker stops and reports.

**Runs:** the new tests once on the base and once on the piece; each mutation once; the engine, kernel and shell suites whole once at the end. Each run has a time limit and a log bound from the brief. A state that §4 does not predict stops the piece. A run is repeated only for a named fault of the instrument.

**Dependencies:** none.

**Security and exposure posture** (the drafter's reading; the gates decide)
- (a) docs/09: **changes nothing.** The same parser reads the same untrusted footer; the engine's own words and a count come out.
- (b) How the data plane admits a consumer (ADR-019, only Proposed; ADR-020): **changes nothing.** The refusal comes before any dataset, ticket or stream.
- (c) What the page may call, its commands and `capabilities/`: **changes nothing.**

## §8. Block on sight

1. A change to either `Display` text, to the byte test, or to the `detail` that `crs::admit` makes.
2. A CRS, a column name or a parse fault of another key in any refusal.
3. Another key taken, offered, or put into the form.
4. A new member of `fields`, a new code or a new protocol literal.
5. The fact read from `differs_in`, or a new field on `OtherGeoKeys`.
6. A file that changes sides.
7. Advice to the user in S-1 to S-3.
8. A merge before the human has answered on the strings (§9).

## §9. Gates and the human

- **Form and build:** architect and reviewer each time. Each says of every clause of S-1 to S-4, for each case of 2.1, whether it is true.
- **The strings** are fenced by the advisor after the form gates. S-4 is fenced anew with them.
- **The human, before the merge:** the whole string as it is then shown, once with S-1 and S-2 and once with S-1 and S-3, in one short draft brought by the advisor. The gates and the build do not wait for it.
- This form approves nothing.

## §10. Amendments

(none)

Order: behind the merge of the two-keys piece, and not started on a branch without it. Main is taken in before the build gates. The closing amendment holds references and hashes only.
-----

# Part 3. New open points, each with my default

1. **Where the fact is read.** Default: apart, at the refusal. The merged code and its tests stay as they are, at the price of a second parse on a refused open. The other way: `of` returns the fact beside the record with one parse, which edits `other_geo_keys_of` and its unit test.
2. **The second refusal's string and the human.** Item 4 of the ruling names the two strings, which I read as the human's own refusal. But §12d of `ADMISSION-PREREGISTRATION.md` puts four new states' strings on the human's sight list, and I read the contradicted refusal as one of them. Default: the form shows it whole, and the advisor says whether it joins the same short draft.
3. **S-1, S-2 and S-3 together** (three keys) is not among the strings the human is shown. Default: the advisor's draft says so in one line; no third string.
4. **L5,** another key of a pinned version without `crs`. Default: a limit; nothing is said.
5. **The PLAN node says `needs_human: {kind: none, minutes: 0}`,** which no longer agrees with item 4 of the ruling. Default: the custodian corrects it when the form is filed.
6. **The node of L1** describes a file with one key only. It also covers a text in another key (K6). Default: the custodian adds one sentence to its summary.

# Part 4. The pieces beside it

- **Own spelling, `engine/src/dataset.rs`:** its form changes two doc comments there, on `name_in_file` and `names_in_file`, away from the three exits. I see no wrong clean merge in this file.
- **Own spelling, `kernel/src/skp.rs`:** it changes one arm of `filter_error_of`; this piece does not edit that file.
- **Own spelling, documents:** `KNOWN-LIMITATIONS.md` and the index of `engine/README.md` are shared. A clean merge can still leave an untrue sentence, so both are read as text after main is taken in.
- **Dates shown, step 1, `engine/src/dataset.rs`:** one search of its form for that file name found nothing. If its code does touch `open_inner`, a new return before `sanity_check` would merge cleanly and carry no addition; count the exits again.
- **Dates shown, step 1, the protocol:** it moves the literal. A literal typed by hand in K1 or S1 would go stale in a clean merge, so K1 uses `SKP_VERSION` and S1 holds none.
- **Any piece beside it:** a new `EngineError` variant that says the file declares no CRS would pass through the new function untouched, with no conflict and no failing build.

# Part 5. Read and not read

**Read**
- **Draft and rulings:** the draft whole; ADV-2026-12-23-03, -08, -11 and -19; ADV-2026-12-24-23; ADV-2026-12-17-39; item 5 to item 7 of the human's message of 2026-12-17.
- **Two-keys piece:** its form; the architect's build gate and narrow read whole; most of the reviewer's narrow read; the first checks of the reviewer's build gate.
- **Code, in the parts that matter:** `engine/src/{dataset,geoparquet,crs,error,fixture}.rs`; `engine/tests/two_geo_keys_that_differ.rs`; `kernel/src/skp.rs`; `kernel/src/project/mod.rs`; `kernel/tests/two_geo_keys_skp.rs`; in the shell `describeSummaryText.ts`, `AdmissionPanel.tsx`, `RefusalBlock.tsx`, its test, and `shownText.ts`.
- **Documents, in part:** docs/01, 05 and 09; ADR-015, 019 and 020; `SKP-V0.md`; `KNOWN-LIMITATIONS.md` items 2 and 108; `engine/README.md`; the preregistration template; `.claude/agents/architect.md`; §12d of `ADMISSION-PREREGISTRATION.md`; two PLAN nodes.
- **Neighbour forms:** own spelling in part; dates step 1 by search only.

**Not read**
- ADR-016, 032 and 034 beyond citations; docs/04 and docs/10.
- The walkthrough rows that name the two codes.
- The rest of the reviewer's build gate; the narrow reads of main taken in.
- `CrsAssertionForm.tsx`, `openProject.ts`, `RecoveryOffer.tsx` and the two command-line programs in the new code. The draft read them at ae73a95a, and those rows of §2.7 rest on that.
- The code of either neighbour piece; some long lines that the searches left out.

**Not settled by reading:** H2, every state on the base, every mutation, and the line figures. Whether the two-keys piece has merged, and at which commit, I did not check.

REPORT PATH: state/drafts/2026-12-24-a-refusal-that-says-no-crs-tells-of-the-second-geo-key-form-read-against-the-two-keys-code-lead-data.md

No call was refused.

---

*Filed by the custodian as it arrived, (30799 bytes, sha256 d7a1b7d7dbaab0802c957db0a68fd2fb95a075d2a68060619f1a6ee1c936f11b). It holds the draft of the form that both form gates read; the draft is not committed as a form.*
