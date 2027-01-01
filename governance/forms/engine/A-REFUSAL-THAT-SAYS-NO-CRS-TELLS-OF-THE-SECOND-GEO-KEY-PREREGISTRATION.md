# A refusal that says the file declares no CRS tells of the second `geo` key: full preregistration

Path: governance/forms/engine/A-REFUSAL-THAT-SAYS-NO-CRS-TELLS-OF-THE-SECOND-GEO-KEY-PREREGISTRATION.md

- **Authority:** PLAN node `a-refusal-says-the-file-declares-no-crs-while-its-second-geo-key-does`; ADV-2026-12-23-08 item 7 (S2, straight behind the two-keys piece); ADV-2026-12-23-11 items 5 to 7; ADV-2026-12-23-19 items 3 to 12.
- **Drafted by** lead-data by reading at main ae73a95a, and read again against the two-keys code at 960f3f02c.
- **Base:** main after the two-keys piece (`two-geo-keys-that-differ-open-on-the-first-and-the-app-says-so`) has merged. An amendment names the commit before any code. "Today" means that base.
- **Committed before any code.** Append-only once committed. An amendment made after an outcome was seen says so in its first line.
- **Gates and ruling** (the custodian's line, filled in before the commit). Both form gates read the draft (sha256 722e25bb65f86786e29506a28509c1513d6dacd013323784e810253b8deca47a) by reading: `state/consults/gates/2026-12-24-a-refusal-that-says-no-crs-tells-of-the-second-geo-key-form-gate-reviewer.md` and `state/consults/gates/2026-12-24-a-refusal-that-says-no-crs-tells-of-the-second-geo-key-form-gate-architect.md`, each PASS WITH NOTES. ADV-2026-12-24-59 (`state/directives/2026-12-24-advisor-ruling-adv-2026-12-24-59-a-refusal-that-says-no-crs-tells-of-the-second-geo-key-the-one-ruling-after-both-form-gates.md`) takes their pairs, words the three additions, answers the six questions, and lets the form be committed. The clause tables of §2.5 follow its words. Every outcome here is a prediction.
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
- C1. Where the open ends in one of the two refusals of §2.1, and another usable key gives a CRS as an object for the geometry column it names, the refusal says that another gives one.
- C2. Where another key cannot be used, the same refusal says so, and that it is not known whether it gives one.
- C3. The human's text around `{detail}` is the same bytes as before.
- C4. No file that opened is refused, and no file that was refused opens.

**May not claim**
- Which key is right, which CRS the other gives, or that it was checked against the data.
- That the other key speaks of the same geometry column.
- That silence means that no key names a CRS (L1, L5, L6).
- That the refusal's opening words, that the file declares no CRS, became true. They stay; the addition stands beside them.
- Anything about speed or a release branch.

**Falsifier:** a file refused as in §2.1, with a usable other key that gives a CRS as an object for the geometry column it names, whose message does not say so; or a changed message for a file with one `geo` key; or any text of another key in a refusal.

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
| N2 | a `crs` object without an id | opens on that definition, and the row tells; where its order is north or latitude first and the version is another, `engine.axis_order_unsupported` |
| N3 | a `crs` object whose axis order cannot be read | `engine.axis_order_unestablished` |
| N4 | its geometry column missing in `columns` | `engine.geo_metadata` |

Not counted, and nothing changes: a first key without a usable CRS that is refused before the three exits of §2.2, for example by its encoding. That refusal does not say that the file declares no CRS.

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

So the other keys are parsed a second time only where the open is refused. `crs::admit`, `format_semantics`, `sanity_check`, `convict_or_record` and both `Display` texts are not edited. In `engine/src/error.rs` only the doc comments of the two variants change: they say what `detail` can also hold. The doc comment of `OtherGeoKeys` names one product caller; it now also names the refusal, which reads `keys` and `some_unusable`. No check moves and none is added.

### 2.3 The ways weighed

| Way | Why or why not |
|---|---|
| **A. A sentence in `detail`: taken** | engine only; reaches every place where the refusal is shown; the text around the slot stays |
| B. A new member of the error's `fields` | a new literal and shell words; no field by name now (ADV-2026-12-23-19 item 9) |
| C. A line in the CRS form | B's cost and shell code; a reopen, Recover and the command line show no form |
| D. Another `Display` text | changes the human's wording |

A's price: a program must read words to learn the fact.

### 2.4 How much is said

That another key gives a CRS, not which (ADV-2026-12-23-19 item 6). No text of another key goes on the wire, and a CRS is proposed only with a preview (ADR-015, Consequences; docs/05). A name above the CRS form would be a proposal without one. No button takes the other key.

### 2.5 The strings

S-1 to S-3 are **the advisor's fences** (ADV-2026-12-24-59 item 2), inside a text of the human's. They state engine facts and give no advice. S-4 is a proposal.

- **S-1** (56 bytes, sha256 11ed8af91a499dac2df4028552cbe33b50a9cae93231de772c5f243670241f8f): ``; the file has {n} `geo` keys and only the first is used``
- **S-2** (104 bytes, sha256 d373381fa254d713799c489a1a56ce181cdb9db20a22693d1f8c18e594f8297c): `; at least one other gives a CRS, for the geometry column named in that key, which can be another column`
- **S-3** (79 bytes, sha256 029653d1f621df892cc8f0d574e1e2a28edfa165091dc1ec72cc38403b72edb7): `; at least one other cannot be used, and it is not known whether it gives a CRS`

The two whole strings that go to the human (R3 with K1; R3 with K3 or K4):

```
refused: the file declares no CRS and none was asserted by the caller (no `geo` metadata CRS on the primary geometry column; the file has 2 `geo` keys and only the first is used; at least one other gives a CRS, for the geometry column named in that key, which can be another column). GeoParquet's OGC:CRS84 default is applied only when the crs key is absent in a file of version 1.0.0 or 1.1.0; otherwise assert a CRS to open the file (docs/05, no silent conversion)
```
```
refused: the file declares no CRS and none was asserted by the caller (no `geo` metadata CRS on the primary geometry column; the file has 2 `geo` keys and only the first is used; at least one other cannot be used, and it is not known whether it gives a CRS). GeoParquet's OGC:CRS84 default is applied only when the crs key is absent in a file of version 1.0.0 or 1.1.0; otherwise assert a CRS to open the file (docs/05, no silent conversion)
```

The second refusal, whole (R1 with K1):

```
refused: the file declares no CRS, so GeoParquet's absent-key rule supplied OGC:CRS84 — and the file's own coordinates contradict it (at level `metadata`, read from the `geo` metadata's own `bbox` member [2600000, 1200000, 2600010, 1200010] under the format rule geoparquet:1.1.0#crs-absent-default: [2600000, 1200000, 2600010, 1200010] leaves ±180/±90; the file has 2 `geo` keys and only the first is used; at least one other gives a CRS, for the geometry column named in that key, which can be another column). A coordinate outside ±180/±90 is not longitude/latitude on WGS84. Assert the CRS this file is actually in to open it
```

**Clauses of S-1 to S-3,** alike for R1 to R4. In K5, K6 and N1 to N4 nothing is said.

| Clause | K1 | K2 | K3 | K4 | Gives + none | Unusable + none | Gives + unusable |
|---|---|---|---|---|---|---|---|
| the count of `geo` keys | true | true | true | true | true | true | true |
| only the first is used | true | true | true | true | true | true | true |
| another gives a CRS | true | true | not said | not said | true | not said | true |
| for the geometry column named in that key | true | true | not said | not said | true | not said | true |
| which can be another column | true: "can"; here it is the same | true; it is | not said | not said | true | not said | true |
| another cannot be used | not said | not said | true | true | not said | true | true |
| and it is not known whether it gives a CRS | not said | not said | true: the reader refuses the key, and nothing is taken from it | true, also of an empty value and of `{}` | not said | as K3 or K4 | as K3 or K4 |

**S-4,** for KNOWN-LIMITATIONS item 108, in place of its sentence "When the first key gives no reference system the app can use, the file can be refused with the message that it declares none, although another key declares one.":

> When the first key gives no reference system the app can use, the file can be refused with the message that it declares none. The message then says in brackets if another key gives one for the geometry column that key names, or if another key cannot be used. It does not say which reference system that is. It is silent on a key the app can read that gives its reference system as a text, or only for another column.

| Clause of S-4 | K1, K2 | K3, K4 | K5 | K6 | Three keys | N1 to N4 |
|---|---|---|---|---|---|---|
| can be refused as declaring none | true | true | true | true | true | true: "can"; N1 opens, and N2 to N4 do not meet this message |
| another gives one for the geometry column it names: said in brackets | true | not its case | not its case | not its case | true | speaks of the refusal only |
| another cannot be used: said in brackets | not its case | true | not its case | not its case | true | as above |
| does not say which | true | true | true | true | true | true |
| silent on a key the app can read that gives it as a text, or only for another column | not its case | not its case | true where it gives one only for another column (L6) | true | true of that key | not its case |

### 2.6 The wire

No shape changes: the same codes, the one field `detail`, no new member, fixture or protocol literal. `message` and `detail` grow by the engine's own words and one count. No text of another key is added.

### 2.7 Where it is seen

| Place | After |
|---|---|
| Direct open | in the message and in the `detail` field, above the form |
| A new try from the CRS form | not there: the try carries the user's CRS, so neither refusal is met, and a refusal of that CRS takes the place of this one; L7 |
| Reopen of a project, Recover | the same block, without the form; L3 |
| Console rows | longer text |
| The shell's session log, for an open, a reopen and a Recover | the code and the message, in one line |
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
| E9 | `no_file_changes_sides` | R3 K1 with an assertion opens as caller-asserted; R3 K1 with an assertion that has no definition is refused as `AxisOrderUnestablished` with the `detail` the first key alone gets; N1 beside a key that gives a CRS opens as OGC:CRS84; N4 is refused with today's message; a first key with a CRS beside one without opens | green |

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
| M9 | `RefusalBlock` leaves out the message; run on `RefusalBlock.test.tsx` alone, since other shell tests read the message too | S1, and the existing test of that file on a changed source |
| M10 | `{n}` always 2 | E7 |
| M11 | `open_inner` reads the first key that gives a CRS, in place of the first | E9, E1 to E4, E7, E8, K1, and tests of the two-keys file |
| M12 | the addition made for every error that has a `detail` | E9 |

**Existing tests:** none is edited, by reading. The two-keys tests, its unit test on UTF-8 and `the_crs_undeclared_message_is_the_human_wording_byte_for_byte` stay as they are and green.

## §5. Limits, invalidators, falsification

**Limits**
- L1. A `crs` given as a text is not read as a CRS. Where another key gives one so, nothing is said; where the first or only key does, the refusal still says that the file declares none. Node: `a-crs-given-as-a-text-is-refused-as-if-the-file-declared-none`.
- L2. The refusal does not say which CRS the other key gives, nor for which column by name.
- L3. A reopen and a Recover cut the message and each field at 1,024 units, in the shell. The addition alone does not reach that; a very long version text in R2 or very large `bbox` numbers in R1 could. In the field the addition stands last, so it is the part that is cut.
- L4. By reading, not run: `publish-bundle` prints the whole message and has no way to assert a CRS, as today. `slice-host` ends with the error's Debug form, which holds the variant's name and `detail` but not the text around it.
- L5. Another key of version 1.0.0 or 1.1.0 without a `crs` declares none, so nothing is said, although the format's own rule would read it as OGC:CRS84.
- L6. Another key can give a CRS for a geometry column that is not the one it names, for example for the first key's column. The engine reads only the column a key names, so such a key counts as K5: nothing is said, and the refusal's words are then untrue of the file.
- L7. Where the user's own CRS is refused in turn, for example for its axis order, that refusal takes the place of this one, and the addition is no longer on the screen. While the try runs, the first refusal stays. The Console and a new open of the file still show it.
- L8. "Cannot be used" means that the engine's reader refuses the key's text. A key that passes is not checked against the file: it can name a column the file does not hold, or an encoding the open would refuse.
- L9. The fact has no field of its own. A program learns it only by reading `detail`; the code and the remedy are the same with and without it.

**Invalidators:** on the base, the compare stands after one of the three exits, or a fourth place builds one of the two errors, or `kv` is not at hand at an exit; or a string is ruled that needs a text of the file. Then the piece stops and the form is amended before code.

**Falsification:** if E9 or the byte test goes red for any reason but the test's own fault, the way itself is wrong and the piece stops.

## §6. Instruments

`cargo test` for the engine (feature `fixture`) and the kernel; the shell's vitest; `cargo fmt` as CI runs it, and `clippy` on the crates touched, compared with the base; `verify-cites` and `verify-test-claims`. No timing, no e2e series, no launch of the app.

## §7. Declared values and ceilings

**Files, at most 8:** `engine/src/dataset.rs`, `engine/src/geoparquet.rs`, `engine/src/error.rs` (comments only), `engine/tests/a_refusal_tells_of_the_second_geo_key.rs` (new), `kernel/tests/two_geo_keys_skp.rs`, `frontends/shell/src/admission/RefusalBlock.test.tsx`, `KNOWN-LIMITATIONS.md`, `engine/README.md`.

| Lines, added plus removed | Expected | Ceiling |
|---|---|---|
| Product | 75 | 100 |
| Tests | 390 | 480 |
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
- **The strings** S-1 to S-3 are fenced (ADV-2026-12-24-59 item 2). S-4 is fenced by the advisor after the build gates, when the item's number and its text on main are known.
- **Both build gates say in so many words** that the other keys are read a second time only where the open is refused. No test shows it.
- **The human, before the merge:** the whole string as it is then shown, once with S-1 and S-2 and once with S-1 and S-3, in one short draft brought by the advisor. The draft also says that the opening words stay although another key gives a CRS, that with three keys S-2 and S-3 can both stand, and that the first part in the brackets is longer in R2; and it shows the second refusal. The gates and the build do not wait for it.
- This form approves nothing.

## §10. Amendments

(none)

Order: behind the merge of the two-keys piece, and not started on a branch without it. Main is taken in before the build gates. After that the places in `open_inner` that build one of the two errors are counted again, with any new error that says the file declares no CRS: one added on main would merge without a conflict and carry no addition. The closing amendment holds references and hashes only.

### Amendment 1, 2026-12-25 (before any code; it names the base, as this form's head orders)

1. **The base** is main at `c2c7bb365c24b7bcc4848c37494d1816945efa73`, the merge of the two-keys piece, pull request 481 (`state/consults/merge-checks/PR-481-2833e5c42b21.md`). The branch is cut at a commit of main that holds this amendment; before its build gates it takes main in, as §10 says.
2. **The ground is as this form read it.** By a script: from `960f3f02c9e654650c16637d4494c17e155b11d1`, where the two-keys code was read, to the base, nothing differs in `engine/src`, `engine/tests`, `kernel/src`, `kernel/tests/two_geo_keys_skp.rs`, `protocol/`, `frontends/shell/src/admission` or `engine/README.md`. Of the eight files of §7, `KNOWN-LIMITATIONS.md` alone has changed, by other pieces.

### Amendment 2, 2027-01-01 (the closing amendment, written after the results were seen; pull request 493 at `62c4858762b40a3b036eadf84f1c234999196abe`; class 2, a deviation: mutation M11)

References, figures and hashes only. No code and no test changes with this amendment.

- **The deviation, M11.** §4 describes the mutation as the first key that gives a CRS, read by `open_inner` in place of the first. The worker's edit picked the first key whose text holds a `crs` object, so it also picked a key that cannot be used, and one more test turned red than §4 predicts: `another_key_that_cannot_be_used_is_told_of`. By §7 a state that §4 does not predict stops the piece; the worker went on and disclosed it (`state/consults/gates/2026-12-25-a-refusal-that-says-no-crs-tells-of-the-second-geo-key-build-worker-report.md`). The reviewer made the mutation at 72d72afc0 as §4 describes it, and that test stayed green, as predicted (`state/consults/gates/2026-12-25-a-refusal-that-says-no-crs-tells-of-the-second-geo-key-build-gate-reviewer.md`). ADV-2026-12-25-17 item 4 lets the kill stand as disclosed; the test file's comment now describes the reviewer's run.
- **The commits:** e600b01de the change and its tests; b43644d51, 662cfb8a7 and e492e8d58 the engine's index and the recorded mutations. Between the last two the build worker amended a commit once, against its brief and before anything was published, and undid it with a soft reset: the amended commit 9e238a4b3 is not on the branch, and e492e8d58 stands in its place. Then 72d72afc0, main taken in before the build gates; 5f4a7478b the ruled words; b97b721b5 main at c3dbb8574 taken in; 518ec4e3a one sentence of the source comment of item 108; and main taken in again in four steps, e8f2f4427, a76168186, 7d5b0b0f3 and 62c485876, up to main at ed490f159.
- **The size,** added plus removed, final beside expected and ceiling: product 92, 75, 100; tests 440, 390, 480; documents 7, 8, 15; 8 files of 8. No ceiling is passed, so there is no class 8 (ADV-2026-12-25-17 item 5).
- **The words.** ADV-2026-12-25-17 (`state/directives/2026-12-25-advisor-ruling-adv-2026-12-25-17-a-refusal-tells-of-the-second-geo-key-the-words.md`) and ADV-2026-12-26-03 (`state/directives/2026-12-26-advisor-ruling-adv-2026-12-26-03-one-sentence-of-the-comment-on-the-second-geo-key-after-the-narrow-read.md`).
- **The human** approved the three messages, whole, on 2026-12-31: ADV-2026-12-25-18 (`state/directives/2026-12-31-the-humans-message-three-drafts-approved-and-adv-2026-12-22-28-not-approved.md`, `state/directives/2026-12-31-the-humans-message-the-three-approvals-named-again.md`). At the head the messages that the code composes are the approved ones byte for byte, by the reviewer's second narrow read. Sight 8 of §8 is met.
- **The gates.** At 72d72afc0, architect: PASS WITH NOTES (`state/consults/gates/2026-12-25-a-refusal-that-says-no-crs-tells-of-the-second-geo-key-build-gate-architect.md`); reviewer: PASS WITH NOTES (the report named above). The reviewer's narrow reads: at b97b721b5, PASS WITH NOTES (`state/consults/gates/2026-12-26-a-refusal-that-says-no-crs-tells-of-the-second-geo-key-the-words-and-main-taken-in-narrow-read-reviewer.md`); at 62c485876, PASS WITH NOTES (`state/consults/gates/2026-12-31-a-refusal-that-says-no-crs-tells-of-the-second-geo-key-main-taken-in-a-second-time-narrow-read-reviewer.md`). No finding blocked, and no gate of this piece ended FAIL. No code line was changed by hand after 72d72afc0.
- **Counted again after main was taken in** (§10): three places build one of the two errors, and each carries the addition; main brought no new one.
- **The runs.** At b97b721b5: engine 643 passed, kernel 645, shell 1925, none failed (`state/consults/gates/2026-12-26-a-refusal-that-says-no-crs-tells-of-the-second-geo-key-main-taken-in-again-worker-report.md`). At the head: all 20 checks passed, each in its first attempt. The Rust workspace (Windows, Ubuntu, macOS) in runs 53054290338 (push) and 53054259401 (pull request), with macOS as jobs 164283819694 and 164283717561; the shell in runs 53054290358 and 53054259409; the format in 53054290325 and 53054259393; the governance checks in 53054290281 and 53054259380; the ported notices in 53054290294 and 53054259498; the sign-off in 53054259416; the exposure scan in 53054259414.
