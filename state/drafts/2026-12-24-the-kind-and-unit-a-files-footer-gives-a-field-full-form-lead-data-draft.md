TYPES AND UNITS, FORM DRAFTED AT 590c2e345: kinds told 4 (in 8 stored forms); way of decoding an own strict base64 reader, then `arrow::ipc::root_as_message` (crate arrow-ipc 58.4.0, reached through the direct dependency `arrow`, feature `ipc`), new direct dependency no; member `kind_in_file`; places that show it 3, left out 9; wire changes one member on each `schema` row of `describe` and the next free literal; form class full; strings owed 9 (7 in the app, 2 limitation items); tests 20; mutations 22; files about 52; product lines about 290; test lines about 1000; documents that become untrue 2 (KNOWN-LIMITATIONS items 111 and 112; SKP-V0 §1 and §4 item 3); runs before code 1; posture (a) docs/09 changes nothing, and the engine decodes one more untrusted footer value (b) changes nothing (c) changes nothing; needs the human no; open points 9

## Found otherwise than the architect's paper and the rulings say

1. **A time of day in seconds arrives as `Int32`, not `Int64`** (run 4). The paper's condition, a resident type of `Int64` only, would leave out a kind that ADV-2026-12-24-19 joins. The form uses a table of pairs.
2. **The paper pairs column by column. This form asks that the whole field list fits,** in number, names and order. One mismatch shows that the key is not from this file's last writer, so no column gets a unit. This is stricter and is an open point.
3. **`NameNode` keeps no converted or logical type** (engine/src/dataset.rs). `read_file_names` fetches both and keeps only a wide decimal's declaration. The condition that the column has no Parquet mark needs one more field there.
4. **The shell needs less than the paper lists.** `TableGrid` already takes `notes`, and the note's class already exists. Neither `TableGrid.tsx` nor `styles.css` changes.
5. **In Arrow's schema message a dictionary-encoded field keeps its value type and carries a separate `dictionary` member** (from recollection, not read). A reader that looks only at the type would tell a unit for it. No run covers this, so the form says nothing for such a field.
6. **Item 112 has one sentence that becomes partly untrue.** It is the last sentence of its third paragraph, on dates or times already held as text or whole numbers. No ruling names it.
7. **`read_kv_metadata` already holds every key's value in memory, of any size.** The bound of this form limits only what is decoded.

-----
# The kind and the unit that a file's footer gives a field: preregistration (full form)

*Node `type-names-and-units-shown-otherwise-than-written`, S3. Drafted by lead-data at main 590c2e3456048c8eeab77223882285c23678516b, by reading alone. Branch: `cut/kind-and-unit-in-file`. Base for every count: the head of main at the branch's last main-in. Committed before any code; append-only.*

## 0. Disclosure

**Authority.** ADV-2026-12-24-11 part A, items 1, 4, 7 and 8; ADV-2026-12-24-15 item 1; ADV-2026-12-24-16 item 6; ADV-2026-12-24-19 items 1 and 3. Each is in `state/directives/`.

**The fault.** A duration, a timestamp in seconds, a 64-bit date and a time of day in seconds can be stored as a bare whole number, with the kind only in the footer key `ARROW:schema`. The app shows the number and says neither kind nor unit. The numbers are exact.

**Evidence.** All files were written with arrow-rs, and only the engine was run.
- `state/consults/2026-12-24-column-types-and-units-the-made-file-and-the-engines-half-of-the-run-tester-report.md` (the types run).
- Run 4 of `state/consults/2026-12-24-dates-and-times-runs-1-to-5-and-empty-shapes-in-a-real-file-tester-report.md` (run 4).

**Prior art.** The reuse lookup was run with three queries: duration unit arrow schema; describe column type unit; arrow schema footer decode. Each answered that no prior art is recorded.

**Not known when this was written.** The app was never run on such a file. No key that is stale, malformed, very large or doubled was run. No second writer was found on the machine. The sources of arrow-ipc and flatbuffers were not read; what this form says of them is a HYPOTHESIS that H0 settles before any code.

**Platform section.** Not needed: nothing here depends on the operating system.

**The three rules of 2026-12-17.** The piece touches none.

| Rule | Why it is kept |
|---|---|
| "An operation says which records it will use, and how many when that is known, beside its button." | no operation and no button is added or changed |
| "Scrolling never changes a control that is not open." | no scroll handler and no control is added |
| "Opening a tool never moves the map." | no tool is added, and nothing calls the camera |

## 1. What may and may not be claimed

- **C1.** For each stored form of table 2.1, `describe` gives the kind and the unit that the footer names. *Falsified by* one form with another kind or unit, or with none.
- **C2.** Where one condition of 2.2 fails, no unit is said, the file opens as it does today, and no message changes. *Falsified by* a unit told, an open refused, or a panic.
- **C3.** No column is given another column's unit, also with equal or renamed columns. *Falsified by* one such case.
- **C4.** Values, `arrow_type`, `projectable`, filter admission and filter results are what they were. *Falsified by* a changed existing assertion on any of them.
- **C5.** The note stands beside the field's name in the three places of 2.5. Where nothing is told, the markup is what it was.

**Not claimed, and disclosed.**
- **That the unit is true of the numbers.** A tool can change a column's numbers and keep its names, their order and the old key. The app would then repeat a note that no longer fits. The words therefore say that the file says so.
- That every such file has a key. Without one, nothing is said.
- Anything about writers other than those run, speed, a time zone's name, or fields inside a structure.

## 2. The change

### 2.1 The kinds

*Run* means seen in the types run or run 4; *read* means read in the code. Every shown-today cell is read. Every after cell is a PREDICTION. Dates step 1 changes no row here, because it takes `Date32` alone.

| Footer declares | Stored | Open reports (run) | Shown today, and after dates step 1 (read) | After this piece |
|---|---|---|---|---|
| `Duration(s)` | INT64, no mark | `Int64`, projectable | the number | the number, and N1 by the name |
| `Duration(ms)` | the same | the same | the same | N2 |
| `Duration(µs)` | the same | the same | the same | N3 |
| `Duration(ns)` | the same | the same | the same | N4 |
| `Timestamp(s)`, no zone | the same | the same | the same | N5 |
| `Timestamp(s)`, zone UTC | the same | the same | the same | N5 |
| `Date64` | the same | the same, in milliseconds | the same | N6 |
| `Time32(s)` | INT32, no mark | `Int32`, projectable | the same | N7 |

A zone other than UTC takes the row of UTC. That is read from the Arrow format's rule and was not run.

**These gain nothing:**

| Column | Why |
|---|---|
| a plain `Int64` or `Int32`, first of all | the footer names no such kind |
| any column of a file without the key (types run, file B) | nothing says the unit |
| unsigned, 8-bit and 16-bit whole numbers, floats, text, true-or-false, binary | not one of the kinds |
| a date, time or timestamp with Parquet's own mark, and the 96-bit timestamp | not resident as a whole number; dates step 1 and later pieces own them |
| decimals, lists, structures and fields inside them | not one of the kinds |
| a dictionary over one of the four kinds | not run |
| another date, time or timestamp unit in a bare whole number | no run made one |

### 2.2 When the unit may be said

All of these hold, or the column gets nothing. A failure is silent and never refuses the open.

| | Condition | What it stops |
|---|---|---|
| a | exactly one footer key is named `ARROW:schema`, byte for byte | a key present twice, also with equal values |
| b | its value is at most 1,048,576 bytes long | a very large key |
| c | it is strict base64 of one schema message that passes the library's verifier | a malformed key, or one with no value |
| d | its top-level field list equals the file's own top-level columns: the same number, and at each position the same name byte for byte | a stale key, or a list with other columns or another order |
| e | the column's footer node has no children, no converted type and no logical type | a column the file marks in Parquet's own way |
| f | the field is not dictionary-encoded, and its type and the resident type are one of the pairs of 2.1 | a key whose type cannot fit the stored column |

Conditions a to d judge the key: one failure gives no unit to any column. Conditions e and f judge one column.

**How a field meets its column.** By position, after d has held for the whole list. The names compared are the file's own (`NameNode.name`), never the shown ones, so a renamed column still pairs. Two columns of one name pair in their order. There is no lookup by name anywhere, so no column can take another's unit. `check_names_align` has already matched the footer's columns with the shown ones by number.

This is the file's declaration, never an inference from a column's name or its values (compare ADR-016 Decision 3).

### 2.3 Decoding

New private module `engine/src/arrow_schema_key.rs`. No new direct dependency.

1. **Bound first.** The length is compared with 2.2 b before anything is allocated.
2. **Base64.** An own strict reader: the standard alphabet, padding required, no white space. Its one buffer is at most three quarters of the input. The crate `base64` is in the lockfile only through others; naming it would be a new direct dependency, so it is not named.
3. **The prefix.** If the first four bytes are `FF FF FF FF`, the next four are the length, else the first four are. The length must fit in the bytes that are left. The message is copied to a buffer of its own, so that the prefix does not decide its alignment.
4. **The message.** `arrow::ipc::root_as_message`, then `header_as_schema`, `fields`, and for each field `name`, `dictionary`, `type_type` and the four `type_as_…` accessors with their units. An unlisted value gives nothing.
5. **The number of fields** is compared before the loop. The result holds one small value for each file column.

Not used: `parquet::arrow::parquet_to_arrow_schema` and the conversions of `arrow::ipc::convert`. They build a whole schema out of the file's bytes, and we need seven answers (HYPOTHESIS, from recollection: some of them panic on a type they do not know).

If H0 shows a panic, an allocation that grows other than with the input, or a crate that must be named, the piece stops and goes to the advisor.

`open_inner` calls the module once, beside `names_in_file`, with the keys it already holds. No statement is added to the open. `NameNode` gains `marked: bool`, set in `read_file_names` from the two columns it already selects. `Dataset::kind_in_file(column: usize) -> Option<KindInFile>` is the accessor. Its product caller is `describe_dataset`.

### 2.4 The wire

Each `schema` row of `describe` gains one member of its own. `arrow_type` stays the engine's type.

```
kind_in_file: null | { kind: "duration"|"timestamp"|"date"|"time_of_day",
                       unit: "second"|"millisecond"|"microsecond"|"nanosecond" }
```

- **Always present.** `null` means that the app has nothing to say. It does not mean that the file has no key.
- **Closed words only.** No text from the file travels. The member adds at most 59 bytes to a row, and 20 where it is `null`.
- **The name is wide enough.** It is an object that says what the file calls the column. A zone's name can later join inside it, at a later literal, without a second member (ADV-2026-12-24-16 item 6). Both gates say whether that is so.
- **Types.** `FieldInfo` gains the member; `deny_unknown_fields` stays; both words are closed enums, as `CrsUnit` is.
- **A client that does not know it** has an older literal and is refused at the version check with `skp.version_unsupported`, as at every literal. In TypeScript the member is optional, so hand-built rows stay as they are.
- **The literal** is the next one free on main when the piece last takes main in. This form names no number.
- `protocol/data-plane/` has an empty diff.

### 2.5 What the user sees, and where

New `frontends/shell/src/attributes/kindInFile.ts`: `kindsInFileOf(describe)` gives a `Map` from shown name to member, and `columnNote(names, kinds, shown)` joins today's note on the name and the new one with a space, or gives `null`. An unlisted pair of words gives no note.

| Place | What changes |
|---|---|
| Feature tab, the field's name (`attributesSection`) | the note, in the existing span |
| Table, the column's head (`TableTab` through `notes`) | the same. A long head is cut, and its tooltip holds the whole text |
| the `@` list of /filter (`CommandBar`) | the note between name and type. The type stays, for example `Int64` |

**The filter.** It compares the stored number, as today. The `@` list is where its unit is said, before the limit is typed. No unit can be typed in a filter, and nothing is converted.

**A screen reader** meets the note as plain text after the name: in the `dt` of the Feature tab, in the column head (whole, also where it is cut) and in the option's name. No role, live region or focus stop is added.

**Left out:**

| Place | Why |
|---|---|
| Colour by | it lists text columns only |
| the list for declaring an identity | the choice is of a column that tells features apart, not of a quantity |
| the Identity row, the id line and the Table's `id` column | an id is a name there. Item 111's new words say so |
| filter cards and typed conditions | they are the user's own text |
| the Feature tab's line on fields not shown | its words are the human's. They stay true, because these columns are projectable. Over the cap they are counted as left out, as today |
| the Schema row of the Source section | it counts columns and shows no value |
| refusal messages | they name the engine's types |
| the published bundle and the export's lines | 2.7 |
| the saved project | it goes by shown names and types |

### 2.6 The strings (proposals; the advisor rules them)

| | Member | Proposed text |
|---|---|---|
| N1 | duration, second | `(in the file: a duration in seconds)` |
| N2 | duration, millisecond | `(in the file: a duration in milliseconds)` |
| N3 | duration, microsecond | `(in the file: a duration in microseconds)` |
| N4 | duration, nanosecond | `(in the file: a duration in nanoseconds)` |
| N5 | timestamp, second | `(in the file: a timestamp in seconds since 1970-01-01)` |
| N6 | date, millisecond | `(in the file: a date in milliseconds since 1970-01-01)` |
| N7 | time_of_day, second | `(in the file: a time of day in seconds since midnight)` |

Clause check against 2.1:

| Clause | Shown by |
|---|---|
| in the file | the footer's key, 2.2 a to d. It is the file's statement, not the app's finding |
| the kind and the unit | the footer's field at the same position. The numbers fitted it in each of the eight forms of the two runs |
| since 1970-01-01 | run 4 for UTC, for no zone and for the 64-bit date |
| since midnight | run 4 |

N5 does not say whether the file names a zone.

### 2.7 What is not done

- No value is turned into a date, a time or a length of time.
- No filter takes a unit.
- **The published bundle does not carry the unit.** Its manifest's column is a closed set of three members, and a fourth is a change of the bundle format (ADR-017). The app exports at most one text column, so none of these kinds reaches a bundle from the app. The kernel's publish path could carry such a column without its unit, as today.
- Nothing goes to `release/v0.2` (ADV-2026-12-24-19 item 5).

### 2.8 Beside the pieces that land first

**Order.** The two geo keys, then dates step 1, then step 2, then this one: one piece at a time under `protocol/`.

**No field is told of twice.** Dates step 1 takes over `Date32`, which carries Parquet's own mark; 2.2 e and f shut it out here. This piece takes only unmarked `Int64` and `Int32`. Step 2 edits the filter's admission of dates and no whole number.

**Files that this piece and dates step 1 both change:** `engine/src/fixture.rs`, `kernel/src/skp.rs`, `kernel/tests/manual_walkthrough_fixtures.rs`, `frontends/shell/src/skp/types.ts`, `protocol/skp/SKP-V0.md`, KNOWN-LIMITATIONS item 112, `engine/README.md`, `MANUAL-WALKTHROUGH.md` and the literal's files. The two geo keys change `engine/src/dataset.rs`, the `describe` types and their fixtures.

**At the last main-in the worker checks and reports:**
1. which literal is free;
2. that `read_kv_metadata` still gives every key;
3. that a column of dates step 1 still fails 2.2 f;
4. that each `describe` fixture has the members of all earlier pieces and `kind_in_file`;
5. that items 111 and 112 still hold the sentences named in 2.9;
6. that the three places still take their note from `noteOf`.

### 2.9 Documents, in the same pull request

**KNOWN-LIMITATIONS item 111** is the advisor's wording under the delegation of 2026-11-13, not the human's words. These parts become untrue where the footer gives the unit:

| Part | Purpose of what replaces it |
|---|---|
| the title | the limit holds where the file's footer does not say the kind, or where what it says cannot be used |
| that the Feature tab and the Table show the number alone | with a usable key, the kind and unit stand by the name in three places; without one, the number stands alone |
| that the `@` list gives only a plain whole number's type | the type stays, and the note stands beside it |
| that nothing in the app warns | true only where nothing is told |
| that the app does not show the footer's note | it shows this much of it |
| *Confirmed* and the source comment | dated as runs before this piece; the new tests and the tester's look are added |

The new words also say: when nothing is told (2.2, in plain words); that the note is the file's own and can be out of date after a rewrite; that an id is shown without it; that a filter still takes the stored number. What the item says of exact numbers and of a filter's limit stays true.

**Item 112,** also the advisor's wording: the last sentence of its third paragraph says that the app does not say what dates or times held as text or whole numbers are. It stays true for text and for a whole number without a usable note. Its source comment gains a pointer to item 111.

The advisor fences both texts after the build gates.

**`protocol/skp/SKP-V0.md`:** the `schema` line and one paragraph in §1; the literal in §4 item 3; one entry in §8.

**`engine/README.md` and `kernel/README.md`:** pointers in the owner's index.

**`MANUAL-WALKTHROUGH.md`:** one new Part, with the letter free at the last main-in.

No ADR and no other numbered document changes.

## 3. Fixtures

- `engine/src/fixture.rs` gains `write_kinds_file`: `id`, `geometry`, the eight columns of 2.1, a plain `Int64` and a plain `Int32`, a few rows, written with `ArrowWriter` and its own key. Kernel tests and the walkthrough use it, since the kernel has no `parquet` dependency.
- `engine/tests/kind_in_file.rs` writes its other files itself. For a chosen key, the writer's own is switched off (`with_skip_arrow_metadata(true)`) and a key is set by hand. A sound key's text is read back from a file written before. Each file is hashed before and after its test.
- New `protocol/skp/tests/data/v0-describe-response-kinds.json`. Its `schema` is what the host answers for `write_kinds_file`; its other blocks are copied from `v0-describe-response.json`.
- The five existing fixtures that hold a `describe` row gain the key as `null` on every row: `v0-describe-response.json`, `-caller-asserted`, `-renamed-columns`, `-session-ordinal`, `-session-ordinal-set-aside`.

## 4. Tests and mutations

Every outcome in this section is a PREDICTION. *New* means that on the base the test does not compile, because the symbol is not there. *Pin* means that its assertion on today's behaviour holds on the base.

**Engine, through `Dataset::open`, in `engine/tests/kind_in_file.rs`**

| | Test | File and assertion | Mutation that fails it | Base |
|---|---|---|---|---|
| E1 | `each_kind_the_footer_names_is_told_with_its_unit` | `write_kinds_file`: the exact list, position by position | M1 milliseconds and microseconds exchanged; M2 time of day asked at `Int64` | new |
| E2 | `every_other_column_is_told_nothing` | plain whole numbers first, then the rows of the second table of 2.1 that a writer can make: all `None` | M3 the `dictionary` test dropped | new |
| E3 | `without_exactly_one_key_nothing_is_told` | no key; two equal keys; two that differ: opens, all `None` | M4 the first key is taken | new |
| E4 | `a_key_that_cannot_be_read_changes_nothing_of_the_open` | not base64; empty; cut short; another message kind; random bytes: opens, all `None`, rows as without a key | M5 a decoding failure refuses the open | new |
| E5 | `a_key_over_the_bound_is_not_read` | schema metadata makes a sound key too long: `None`; the same file with short metadata: told | M6 the bound dropped | new |
| E6 | `a_key_whose_field_list_is_not_the_files_tells_nothing` | one field more at the end; one fewer; one name changed; two names in another order: all `None` in every column | M7 the names not compared; M8 the number not compared | new |
| E7 | `equal_and_renamed_columns_keep_their_own_unit` | `t` in milliseconds, `t` plain, `t` in seconds, and an empty name in microseconds: each by its position | M9 paired by a lookup of the name | new |
| E8 | `a_note_that_cannot_fit_the_column_tells_nothing` | the key says duration over text, over `Int32`, over a marked timestamp, and over an INT64 marked as a 64-bit integer | M10 the pair table dropped; M11 `marked` dropped | new |
| E9 | `names_types_values_and_filters_are_the_same_with_and_without_the_key` | two files, one with its key: equal `file_schema`, `projectable`, rows, and rows of `>` and `=` | M12 the open records the footer's type in the resident schema | pin |

**Engine, unit tests in the new module**

| | Test | Assertion | Mutation | Base |
|---|---|---|---|---|
| E10 | `base64_is_read_strictly` | known texts; bad letter, bad padding, white space; lengths at the bound and one over | M13 an unknown letter is skipped | new |
| E11 | `no_cut_or_changed_key_panics` | a sound key cut at every length, and each decoded byte changed in turn: returns every time | M14 the prefix's length not compared with the buffer | new |

**Kernel, `kernel/tests/kind_in_file_skp.rs`, through `SkpHost::open_dataset` and `describe`**

| | Test | Assertion | Mutation | Base |
|---|---|---|---|---|
| K1 | `describe_of_the_kinds_file_answers_the_wire_fixtures_schema` | the serialized `schema` equals the new fixture's | M15 `describe_dataset` always gives `None` | new |
| K2 | `describe_of_an_ordinary_file_has_the_kind_as_null_on_every_row` | the key is present and `null` | M16 the key skipped when null | new |

**Protocol, `protocol/skp/tests/fixtures.rs`**

| | Test | Assertion | Mutation | Base |
|---|---|---|---|---|
| P1 | `describe_fixtures_carry_kind_in_file_on_every_schema_row` | all six fixtures; an unknown kind or unit is refused by the type | M17 the unit as free text | new |

**Shell.** S1 is in `attributes/kindInFile.test.ts`, the rest in `App.kindInFile.test.tsx`, on the wire fixture that K1 proves, so the seam is tested from the host's real shape.

| | Test | Assertion | Mutation | Base |
|---|---|---|---|---|
| S1 | each pair of words gives its string | the seven strings; `null`, absent and an unlisted pair give none; a column named `__proto__`; both notes in order | M18 an unlisted pair falls through to a string | new |
| S2 | the Feature tab says the kind by the field's name | the name's text and the unchanged value | M19 the tab gets no lookup | red |
| S3 | the Table's head says it | the head's text and its title | M20 `notes` from names alone | red |
| S4 | the `@` list says it and keeps the type | the option's text; the inserted text is the shown name alone | M21 the option uses `noteOf` | red |
| S5 | with nothing told, the markup of the three places is what it was | equal markup with the member absent and with `null` | an empty span always drawn (counted with M18's helper run) | pin |
| S6 | a second file keeps nothing of the first | open the kinds file, then one with the same names and `null` | M22 the lookup computed once | new |

**Existing tests that change:** the literal's test and texts in the literal's files; the list of keys in `frontends/shell/src/skp/__tests__/fixtures.test.ts`; the `NameNode` literals in the test module of `engine/src/dataset.rs`. No other existing assertion changes. If one must, that falsifies C4 or C5 and stops the piece.

## 5. Predictions, what stays, invalidators, falsification

**PREDICTIONS.** H0 passes. Every new test is green at the head, and each mutation fails its test by name. The tester sees N1 to N7 in the three places.

**Unchanged:** every value, `name`, `arrow_type`, `nullable`, `projectable`, `name_in_file`; every refusal; the filter's dialect; the data plane; the bundle; the number of statements at the open.

**Invalidators.** Another version of `arrow`, `arrow-ipc`, `flatbuffers`, `parquet` or `duckdb` in the lockfile: H0, E1 and E4 run again. A change to `read_file_names` or `read_kv_metadata`: the engine tests run again.

**The piece fails** if a file that opens today does not open, if a column is told a unit its footer does not give, or if the unit cannot be reached without a new direct dependency.

## 6. Instruments and runs

| Run | When | What | Stop |
|---|---|---|---|
| **H0** | before any code | an untracked probe under `engine/tests/`, at main's lockfile, with no manifest change: (1) the names of 2.3 compile; (2) a sound key of each kind reads back right; (3) no panic and no unbounded memory on: a cut at every length, each byte changed, random bytes, deep nesting, unknown type numbers, a message at an odd address, the largest allowed size; (4) for a bare INT64, `parquet_schema` gives NULL in `converted_type` and `logical_type`, not an empty text | 30 minutes; log at most 1 MB; the first panic |
| Second writer | with the build gates | one look for a writer other than arrow-rs that is already on the machine. If there is one, a file with a duration goes through E1's assertion. Nothing is installed. If there is none, the report says so and the limit stays disclosed | 15 minutes |
| Tests and mutations | build | the suites of the four modules; each mutation alone, its changed line in the report | the first unexplained red |
| The look in the app | after the build gates | the tester follows the new Part on the kinds file and on one without a key: the three places, a cut head's tooltip, a filter on the raw number, then the second file | 45 minutes; log at most 5 MB |

No speed is claimed, so docs/08 asks for no measurement.

## 7. Declared values and ceilings

Bound of the encoded key: 1,048,576 bytes. Lines are added plus removed, without generated files and without this form.

| Part | Estimate | Ceiling |
|---|---|---|
| product | 290 | 360 |
| tests and fixtures | 1000 | 1300 |
| the literal, in 25 files on this base | 270 | 350 |
| documents | 70 | 110 |
| **all: stop** | 1630 | **2120** |
| files | 52 | 58 |

Product files: `engine/src/arrow_schema_key.rs` (new), `dataset.rs`, `lib.rs`; `kernel/src/skp.rs`; `protocol/skp/src/v0/commands.rs`, `mod.rs`; in the shell `skp/types.ts`, `attributes/kindInFile.ts` (new), `App.tsx`, `feature/FeatureTab.tsx`, `table/TableTab.tsx`, `command/CommandBar.tsx`, `command/fieldCompletion.ts`.

Over a ceiling, the worker stops, and the overrun is recorded as class 8. This section is not edited.

**Class: full.** The piece changes the wire (AUTONOMY §21a) and is over both limits of §21c.

**One piece, not two.** An engine half alone would land an accessor without a product caller. A wire half alone would land a member that nobody shows. Leaving out one or two of the three places saves only a few lines each.

**Is it worth its size?** Yes, in its turn and not before the queue. Two smaller ways do not close the S3. Putting the unit in `arrow_type` is ruled out (ADV-2026-12-24-11 item 7). Item 111 alone discloses the fault and leaves it in place. The cost that cannot be cut is the literal and the tests on untrusted bytes.

**Posture.**
- (a) docs/09: changes nothing in what it says. What the engine decodes grows by one untrusted footer value, bounded and verified; only closed words leave the engine.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- (c) What the page may call, its commands and `capabilities/`: changes nothing. One existing reply says more.

## 8. Block on sight

1. A new direct dependency, or any change in a `Cargo.toml` or the lockfile.
2. Pairing by name, or a unit taken from a column's name or its values.
3. A key that refuses, delays without bound or crashes an open.
4. Text of the file inside the member.
5. A changed value, `arrow_type` or filter answer.
6. A change to the sentence that names the fields not shown.
7. A string in the app that the advisor has not ruled.
8. Code before H0's report, or a protocol number written into this form.
9. `unwrap`, `expect` or unchecked indexing on bytes of the file.

## 9. Gates

Form: architect and reviewer, both to a PASS, before the commit. Then H0. Build: architect and reviewer on the head; the tester's look; the advisor's words for items 111 and 112. Each gate says of 2.4 whether the name is wide enough, and answers posture (a), (b) and (c).

## 10. Amendments

None at the commit.
-----

## Open points for the advisor, each with my default

1. **The strings N1 to N7.** Default: as in 2.6.
2. **The whole field list must fit, or only the column's own field.** Default: the whole list. The cost is a file whose tool added a column and kept the old key: it loses every unit, although some would be right.
3. **The bound of the key.** Default: 1,048,576 encoded bytes. This is my choice; no run measured real keys.
4. **Own base64 reader, or DuckDB's `from_base64`.** Default: own. The other way adds a statement to every open and gives the database a text of the file's choosing.
5. **A zone's name, or whether there is one.** Default: neither is carried or said. The member has room for it later. How timestamps are shown is the human's (ADV-2026-12-24-16).
6. **An extra sentence in the `@` list that a filter takes the stored number.** Default: no; item 111 says it.
7. **Such a column as the identity.** Default: no unit beside an id; item 111 says so.
8. **The bundle.** Default: it does not carry the unit. A later wish is an ADR-017 matter.
9. **A dictionary over these kinds, and other units in a bare whole number.** Default: nothing is said until a run has shown one.

## What a reading cannot settle

- How `root_as_message` and the accessors behave on hostile bytes, and that the names compile through `arrow::ipc`: H0.
- Whether DuckDB gives NULL or an empty text for a missing converted or logical type: H0, part 4.
- What a second writer puts in the key; a zone other than UTC; what the window draws.
- How many real files carry a key that no longer fits their numbers.

## Files read, in D:/wt/read-main-590c2e34 and D:/wt-data/types-form-1224

- **Whole:** the rulings ADV-2026-12-24-11, -15, -16 and -19; the human's design message of 2026-12-17; the architect's paper; the types run's report; `docs/PREREGISTRATION-TEMPLATE.md`; `.claude/agents/architect.md`; `reuse.txt`; `DATES-SHOWN-STEP-1`; `kernel/tests/name_in_file_skp.rs`; `attributes/fileName.ts`.
- **In part:** the dates runs' report (run 4); AUTONOMY §21a to §21d; `DATES-FILTERED-STEP-2` to its section 2.9; `TWO-GEO-KEYS` to its section 2.3; the names piece's form; SKP-V0 §1, §8 and the start of §9; KNOWN-LIMITATIONS items 109 to 112; ADR-034 Decision 3; `Cargo.lock` and the manifests; `engine/src/dataset.rs`, `attributes.rs`, `fixture.rs`; `engine/tests/name_in_file.rs`; `kernel/src/skp.rs`, `publish/mod.rs`, `bundle/mod.rs`; `protocol/skp/src/v0/commands.rs`; the bundle viewer's `manifest.ts`; `skp/types.ts`, `App.tsx`, `CommandBar.tsx`, `fieldCompletion.ts`, `FeatureTab.tsx`, `TableTab.tsx`, `TableGrid.tsx`, `StylePanel.tsx`, `DescribeSummary.tsx`.
- **By search only:** `governance/PLAN.yaml` for the node, the fixtures, the walkthrough's Part titles, docs/01 for units, docs/09.

**Not read:** the sources of arrow-ipc, flatbuffers, parquet and DuckDB, which are outside the two folders; docs/04, docs/05, docs/10 and ADR-016 as whole texts, where the form leans on the rulings and on code comments that cite them; ADR-017, ADR-019 and ADR-020; the later sections of `TWO-GEO-KEYS` and `DATES-FILTERED-STEP-2`; `PLAN.yaml` beyond the node, whose entry has a title and no summary. I ran nothing and wrote no file.

REPORT PATH: state/drafts/2026-12-24-the-kind-and-unit-a-files-footer-gives-a-field-full-form-lead-data-draft.md

No call was refused.

---

*Filed by the custodian as it arrived, (33095 bytes, sha256 420e72efb358b8a62a6063ab2943e4f2e343564cd52dbb869b80eedbc7ff3bd8). A draft; it orders nothing. Both form gates read it now, and its nine open points go to the advisor with their reports. The probe it calls H0 comes before any code, and the piece stands behind the two geo keys and the two date steps.*
