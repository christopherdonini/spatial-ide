# The kind and the unit that a file's footer gives a field: preregistration (full form)

*Node `type-names-and-units-shown-otherwise-than-written`, S3. Drafted by lead-data at main 590c2e3456048c8eeab77223882285c23678516b, by reading alone. Branch: `cut/kind-and-unit-in-file`. Base for every count: the head of main at the branch's last main-in. Committed before any code; append-only.*

**Gates and ruling** (the custodian's lines, filled in before the commit). Both form gates read the draft before this commit: `state/consults/gates/2026-12-24-the-kind-and-unit-a-files-footer-gives-a-field-form-gate-reviewer.md` and `state/consults/gates/2026-12-24-the-kind-and-unit-a-files-footer-gives-a-field-form-gate-architect.md`, each PASS WITH NOTES. Their pairs are joined here. ADV-2026-12-24-66 (`state/directives/2026-12-24-advisor-ruling-adv-2026-12-24-66-the-kind-and-unit-a-files-footer-gives-a-field-the-one-ruling-after-both-form-gates.md`) rules once on both:
- **The strings N1 to N7** (section 2.6) are the advisor's words. Neither form gate has read their order. Both build gates sign each string, clause by clause, for each row of section 2.1, and the tester's look says what a cut head shows of it.
- **The stop** on the decoder's time is one second for the worst message inside the bound, in a release build.
- **The look for a second writer** stands in H0.
- **The sizes** are the reviewer's, and **the order** is the architect's pair (section 2.8).
- **For the advisor's fences of items 111 and 112** after the build gates: a filter typed without `@` meets no unit; a 64-bit date stays a number while a marked date is written as a date; the note does not say whether the file names a time zone; the comment of item 111 no longer says that no product code reads the key; and the second sentence of item 112 that both gates name.
- **No part of this piece:** the engine's layout code copies an old schema key into a file it rewrites. That lead stands under the node.
- **No code** before the two geo keys and both steps on dates are on main.

## 0. Disclosure

**Authority.** ADV-2026-12-24-11 part A, items 1, 4, 7 and 8; ADV-2026-12-24-15 item 1; ADV-2026-12-24-16 item 6; ADV-2026-12-24-19 items 1 and 3. Each is in `state/directives/`.

**The fault.** A duration, a timestamp in seconds, a 64-bit date and a time of day in seconds can be stored as a bare whole number, with the kind only in the footer key `ARROW:schema`. The app shows the number and says neither kind nor unit. The numbers are exact.

**Evidence.** All files were written with arrow-rs, and only the engine was run.
- `state/consults/2026-12-24-column-types-and-units-the-made-file-and-the-engines-half-of-the-run-tester-report.md` (the types run).
- Run 4 of `state/consults/2026-12-24-dates-and-times-runs-1-to-5-and-empty-shapes-in-a-real-file-tester-report.md` (run 4).

**Prior art.** The reuse lookup was run with three queries: duration unit arrow schema; describe column type unit; arrow schema footer decode. Each answered that no prior art is recorded.

**Not known when this was written.** The app was never run on such a file. No key that is stale, malformed, very large or doubled was run. No second writer was found on the machine. The drafter did not read the sources of arrow-ipc 58.4.0 and flatbuffers 25.12.19; the architect's form gate did, and 2.3 says what it found. That is a reading: H0 runs it before any code.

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
- **C3.** The unit told of a column is the one the key gives at that column's own position, also with equal or renamed columns. *Falsified by* a column told the unit of another position. An old key over columns of one name that were since exchanged is not caught; it is the disclosure below.
- **C4.** Values, `arrow_type`, `projectable`, filter admission and filter results are what they were. *Falsified by* a changed existing assertion on any of them.
- **C5.** The note stands beside the field's name in the three places of 2.5. Where nothing is told, the markup is what it was.

**Not claimed, and disclosed.**
- **That the unit is true of the numbers.** A tool can change a column's numbers, or exchange two columns of one name, and keep the names, their order and the old key. The app would then repeat a note that no longer fits. The words therefore say that the file says so.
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
| a whole number whose kind is only in the field's own metadata in the key, such as an extension type for a period (from recollection, not run) | the footer names a plain whole number there |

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

**How a field meets its column.** By position, after d has held for the whole list. The names compared are the file's own (`NameNode.name`), never the shown ones, so a renamed column still pairs. Two columns of one name pair in their order. There is no lookup by name anywhere, so a column takes only what the key gives at its own position. `check_names_align` has already matched the footer's columns with the shown ones by number.

This is the file's declaration, never an inference from a column's name or its values (compare ADR-016 Decision 3).

### 2.3 Decoding

New private module `engine/src/arrow_schema_key.rs`. No new direct dependency.

1. **Bound first.** The length is compared with 2.2 b before the module allocates anything. `read_kv_metadata` already holds the value in memory, of any size, as today.
2. **Base64.** An own strict reader: the standard alphabet, padding required, no white space. Its one buffer is at most three quarters of the input. The crate `base64` is in the lockfile only through others; naming it would be a new direct dependency, so it is not named.
3. **The prefix.** If the first four bytes are `FF FF FF FF`, the next four are the length, else the first four are. The length is a signed 32-bit number, lowest byte first; a negative one, or one that does not fit in the bytes that are left, gives nothing. The message is a checked slice of the same buffer. No copy is needed: the verifier counts alignment from the start of the slice, and the numbers are read byte by byte (`Verifier::is_aligned` and `read_scalar` in flatbuffers).
4. **The message.** `arrow::ipc::root_as_message`, then `header_as_schema`, `fields`, and for each field `name`, `dictionary`, `type_type` and the four `type_as_…` accessors with their units; for a time of day also `bitWidth`, which must be 32. The fields are walked by the vector's iterator, never by `get`, which asserts its index. An unlisted value gives nothing. A message without a field list gives nothing. A field without a name fits no column, not even one whose name is empty.
5. **The number of fields** is compared before the loop. The result holds one small value for each file column.

Not used: `parquet::arrow::parquet_to_arrow_schema` and the conversions of `arrow::ipc::convert`. They build a whole schema out of the file's bytes, and we need seven answers. In arrow-ipc 58.4.0 `get_data_type` panics on a width or a type it does not know, and `fb_to_schema` on a message without a field list (read at the form gate).

**What the verifier allows.** Its default limits are a depth of 64, 1,000,000 tables and 2 GiB of apparent size. A message may point to one part many times, so a key inside the bound of 2.2 b can cost more time than its length suggests, up to those limits. It costs no more memory. H0 times such a message.

If H0 shows a panic, an allocation that grows other than with the input, a message inside the bound that takes longer than one second in a release build, or a crate that must be named, the piece stops and goes to the advisor.

`open_inner` calls the module once, beside `names_in_file`, with the keys it already holds. No statement is added to the open. `NameNode` gains `marked: bool`, set in `read_file_names` from the two columns it already selects. `Dataset::kind_in_file(column: usize) -> Option<KindInFile>` is the accessor. Its product caller is `describe_dataset`.

### 2.4 The wire

Each `schema` row of `describe` gains one member of its own. `arrow_type` stays the engine's type.

```
kind_in_file: null | { kind: "duration"|"timestamp"|"date"|"time_of_day",
                       unit: "second"|"millisecond"|"microsecond"|"nanosecond" }
```

- **Always present.** `null` means that the app has nothing to say. It does not mean that the file has no key.
- **What the unit counts.** It is the unit of the whole numbers as the column's batches deliver them, by the file's own statement. A later piece that fills the member for another column keeps that meaning. SKP-V0 says so, and also that the member does not say whether the file names a time zone.
- **Closed words only.** No text from the file travels. The member adds at most 59 bytes to a row, and 20 where it is `null`.
- **The name is wide enough.** It is an object that says what the file calls the column. A zone can later join inside it, and so can a new kind with units of its own, at a later literal and without a second member (ADV-2026-12-24-16 item 6). A zone's name would be text of the file; whether such text may travel is decided then, not here.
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

### 2.6 The strings (the advisor's words, ADV-2026-12-24-66 item 1)

| | Member | Text |
|---|---|---|
| N1 | duration, second | `(seconds, the file says: a duration)` |
| N2 | duration, millisecond | `(milliseconds, the file says: a duration)` |
| N3 | duration, microsecond | `(microseconds, the file says: a duration)` |
| N4 | duration, nanosecond | `(nanoseconds, the file says: a duration)` |
| N5 | timestamp, second | `(seconds since 1970-01-01, the file says: a date and time)` |
| N6 | date, millisecond | `(milliseconds since 1970-01-01, the file says: a date)` |
| N7 | time_of_day, second | `(seconds since midnight, the file says: a time of day)` |

Clause check against 2.1:

| Clause | Shown by |
|---|---|
| the unit (seconds, milliseconds, microseconds, nanoseconds) | the footer's field at the same position. The numbers fitted it in each of the eight forms of the two runs |
| the file says | the footer's key, 2.2 a to d. It is the file's statement, not the app's finding |
| a duration, a date and time, a date, a time of day | the kind of the same field in the footer: a duration, a timestamp, a 64-bit date, a time |
| since 1970-01-01 | run 4 for UTC, for no zone and for the 64-bit date |
| since midnight | run 4 |

N5 does not say whether the file names a zone.

### 2.7 What is not done

- No value is turned into a date, a time or a length of time.
- No filter takes a unit.
- **The published bundle does not carry the unit.** Its manifest's column is a closed set of three members, and a fourth is a change of the bundle format (ADR-017). The app exports at most one text column, so none of these kinds reaches a bundle from the app. The kernel's publish path could carry such a column without its unit, as today.
- Nothing goes to `release/v0.2` (ADV-2026-12-24-19 item 5).

### 2.8 Beside the pieces that land first

**Order.** The two geo keys, then dates step 1, then step 2, then this one: one piece at a time under `protocol/`. The covering fix (pull request 474) takes a literal too, and the piece on a condition in the file's own spelling also edits `kernel/src/skp.rs`. This piece does not start while either is at work there, and it takes main in after whichever lands before it.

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
| that a reader can take milliseconds for seconds, or a date for a quantity, and that nothing in the app warns | true only where nothing is told |
| that the app does not show the footer's note | it shows this much of it |
| *Confirmed* and the source comment | dated as runs before this piece; the new tests and the tester's look are added |

The new words also say: when nothing is told (2.2, in plain words); that the note is the file's own and can be out of date after a rewrite; that an id is shown without it; that a filter still takes the stored number. What the item says of exact numbers and of a filter's limit stays true.

**Item 112,** also the advisor's wording: two sentences of its third paragraph become partly untrue. One says that a whole number says neither its unit nor the day it counts from; that stays true unless the program that writes the file again also leaves a usable note. The last one says that the app does not say what dates or times held as text or whole numbers are; it stays true for text and for a whole number without a usable note. Its source comment gains a pointer to item 111.

The advisor fences both texts after the build gates.

**`protocol/skp/SKP-V0.md`:** the `schema` line and one paragraph in §1; the literal in §4 item 3; one entry in §8.

**`engine/README.md` and `kernel/README.md`:** pointers in the owner's index.

**`MANUAL-WALKTHROUGH.md`:** one new Part, with the letter free at the last main-in.

No ADR and no other numbered document changes.

## 3. Fixtures

- `engine/src/fixture.rs` gains `write_kinds_file`: `id`, `geometry`, the eight columns of 2.1, a plain `Int64` and a plain `Int32`, a few rows, written with `ArrowWriter` and its own key. Kernel tests and the walkthrough use it, since the kernel has no `parquet` dependency.
- `engine/tests/kind_in_file.rs` writes its other files itself. For a chosen key, the writer's own is switched off (`with_skip_arrow_metadata(true)`) and a key is set by hand. A sound key's text is read back from a file written before. Each file is hashed before and after its test.
- New `protocol/skp/tests/data/v0-describe-response-kinds.json`. Its `schema` is what the host answers for `write_kinds_file`; its other blocks are copied from `v0-describe-response.json`.
- Every fixture that holds a `describe` row at the last main-in gains the key as `null` on every row. On this base they are five; the two geo keys add a sixth, `-geo-keys-differ`: `v0-describe-response.json`, `-caller-asserted`, `-renamed-columns`, `-session-ordinal`, `-session-ordinal-set-aside`.

## 4. Tests and mutations

Every outcome in this section is a PREDICTION. *New* means that on the base the test does not compile, because the symbol is not there. *Pin* means that its assertion on today's behaviour holds on the base; E9 shares a file with new symbols, so on the base it is run from a file that holds it alone.

**Engine, through `Dataset::open`, in `engine/tests/kind_in_file.rs`**

| | Test | File and assertion | Mutation that fails it | Base |
|---|---|---|---|---|
| E1 | `each_kind_the_footer_names_is_told_with_its_unit` | `write_kinds_file`: the exact list, position by position | M1 milliseconds and microseconds exchanged; M2 time of day asked at `Int64` | new |
| E2 | `every_other_column_is_told_nothing` | plain whole numbers first, then the rows of the second table of 2.1 that a writer can make: all `None`. The two rows that a writer may not make stand in E8 | M3 a plain whole number in the key is told as a duration | new |
| E3 | `without_exactly_one_key_nothing_is_told` | no key; two equal keys; two that differ: opens, all `None` | M4 the first key is taken | new |
| E4 | `a_key_that_cannot_be_read_changes_nothing_of_the_open` | not base64; empty; cut short; another message kind; random bytes: opens, all `None`, rows as without a key | M5 a decoding failure refuses the open | new |
| E5 | `a_key_over_the_bound_is_not_read` | schema metadata makes a sound key too long: `None`; the same file with short metadata: told | M6 the bound dropped | new |
| E6 | `a_key_whose_field_list_is_not_the_files_tells_nothing` | one field more at the end; one fewer; one name changed; two names in another order: all `None` in every column | M7 the names not compared; M8 the number not compared | new |
| E7 | `equal_and_renamed_columns_keep_their_own_unit` | `t` in milliseconds, `t` plain, `t` in seconds, and an empty name in microseconds: each by its position | M9 paired by a lookup of the name | new |
| E8 | `a_note_that_cannot_fit_the_column_tells_nothing` | the key says duration over text, over `Int32`, over a marked timestamp, and over an INT64 marked as a 64-bit integer. Also, by a key set by hand, over a bare whole number of the fitting width: a timestamp in milliseconds, microseconds and nanoseconds, a date in days, a time of day in milliseconds, microseconds and nanoseconds, and a dictionary over each of the four kinds. All `None` | M10 the pair table dropped; M11 `marked` dropped; M23 the `dictionary` test dropped; M24 a timestamp told as seconds without a look at its unit | new |
| E9 | `names_types_values_and_filters_are_the_same_with_and_without_the_key` | two files, one with its key: equal `file_schema`, `projectable`, rows, and rows of `>` and `=` | M12 the open records the footer's type in the resident schema | pin |

**Engine, unit tests in the new module**

| | Test | Assertion | Mutation | Base |
|---|---|---|---|---|
| E10 | `base64_is_read_strictly` | known texts; bad letter, bad padding, white space; lengths at the bound and one over | M13 an unknown letter is skipped | new |
| E11 | `no_cut_or_changed_key_panics` | the decoded bytes of a sound key, whose first field is `id`, cut at every length: nothing is told, every time. Each byte changed in turn, a negative length and the largest length: returns every time | M14 the prefix's length ignored and all the bytes that are left read; M26 the checked slice of 2.3 step 3 replaced by plain indexing | new |

**Kernel, `kernel/tests/kind_in_file_skp.rs`, through `SkpHost::open_dataset` and `describe`**

| | Test | Assertion | Mutation | Base |
|---|---|---|---|---|
| K1 | `describe_of_the_kinds_file_answers_the_wire_fixtures_schema` | the serialized `schema` equals the new fixture's | M15 `describe_dataset` always gives `None` | new |
| K2 | `describe_of_an_ordinary_file_has_the_kind_as_null_on_every_row` | the key is present and `null` | M16 the key skipped when null | new |

**Protocol, `protocol/skp/tests/fixtures.rs`**

| | Test | Assertion | Mutation | Base |
|---|---|---|---|---|
| P1 | `describe_fixtures_carry_kind_in_file_on_every_schema_row` | every `describe` response fixture; an unknown kind or unit is refused by the type | M17 the unit as free text | new |

**Shell.** S1 is in `attributes/kindInFile.test.ts`, the rest in `App.kindInFile.test.tsx`, on the wire fixture that K1 proves, so the seam is tested from the host's real shape.

| | Test | Assertion | Mutation | Base |
|---|---|---|---|---|
| S1 | each pair of words gives its string | the seven strings; `null`, absent and an unlisted pair give none; a column named `__proto__`; both notes in order | M18 an unlisted pair falls through to a string | new |
| S2 | the Feature tab says the kind by the field's name | the name's text and the unchanged value | M19 the tab gets no lookup | red |
| S3 | the Table's head says it | the head's text and its title | M20 `notes` from names alone | red |
| S4 | the `@` list says it and keeps the type | the option's text; the inserted text is the shown name alone | M21 the option uses `noteOf` | red |
| S5 | with nothing told, the markup of the three places is what it was | the markup with the member absent, and with `null`, each equal to a reference copied by a script from the base, as W8 of `App.nameInFile.test.tsx` does | M25 an empty span always drawn, in each of the three places in turn | pin |
| S6 | a second file keeps nothing of the first | open the kinds file, then one with the same names and `null` | M22 the lookup computed once | red |

**Existing tests that change:** the literal's test and texts in the literal's files; the list of keys in `frontends/shell/src/skp/__tests__/fixtures.test.ts`; the `NameNode` literals in the test module of `engine/src/dataset.rs`. No other existing assertion changes. If one must, that falsifies C4 or C5 and stops the piece.

## 5. Predictions, what stays, invalidators, falsification

**PREDICTIONS.** H0 passes. Every new test is green at the head, and each mutation fails its test by name. The tester sees N1 to N7 in the three places.

**Unchanged:** every value, `name`, `arrow_type`, `nullable`, `projectable`, `name_in_file`; every refusal; the filter's dialect; the data plane; the bundle; the number of statements at the open.

**Invalidators.** Another version of `arrow`, `arrow-ipc`, `flatbuffers`, `parquet` or `duckdb` in the lockfile: H0, E1 and E4 run again. A change to `read_file_names` or `read_kv_metadata`: the engine tests run again.

**The piece fails** if a file that opens today does not open, if a column is told a unit its footer does not give, or if the unit cannot be reached without a new direct dependency.

## 6. Instruments and runs

| Run | When | What | Stop |
|---|---|---|---|
| **H0** | before any code | an untracked probe under `engine/tests/`, at main's lockfile, with no manifest change: (1) the names of 2.3 compile through `arrow::ipc`; (2) a sound key of each kind reads back right; (3) no panic and no unbounded memory on: a cut at every length, each byte changed, random bytes, deep nesting, unknown type numbers, a type number without its type, a field without a name, a message without a field list, a message at an odd address, the largest allowed size; (4) for a bare INT64 and a bare INT32, `parquet_schema` gives NULL in `converted_type` and `logical_type`, not an empty text; (5) in a release build, the time of the worst message of 1,048,576 encoded bytes that the probe can build: many fields that share one long name, and many that share one deep child (the most work the verifier's own limits allow: 1,000,000 tables, 2^31 bytes visited); (6) one look for a writer other than arrow-rs, only at what the project's own tools and its lockfile already bring and at the programs on the path, opening no folder outside the project's own. If there is one, it writes a small file with a duration, and the probe reads that file's key; the file is kept and goes through E1's assertion at the build gates. Nothing is installed. If there is none, the report says so and the limit stays disclosed | 30 minutes, and 15 more for the look, the first build not counted; log at most 1 MB; the first panic; one message over one second |
| Tests and mutations | build | the suites of the four modules; each mutation alone, its changed line in the report | the first unexplained red |
| The look in the app | after the build gates | the tester follows the new Part on the kinds file and on one without a key: the three places, a cut head's tooltip, a filter on the raw number, then the second file | 45 minutes; log at most 5 MB |

No speed is claimed, so docs/08 asks for no measurement.

## 7. Declared values and ceilings

Bound of the encoded key: 1,048,576 bytes. Lines are added plus removed, without generated files and without this form.

| Part | Estimate | Ceiling |
|---|---|---|
| product | 290 | 360 |
| tests and fixtures | 1450 | 1800 |
| the literal, in 25 files on this base | 270 | 350 |
| documents | 70 | 110 |
| **all: stop** | 2080 | **2620** |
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
10. The message read without the verifier (`root_as_message_unchecked`), or through a conversion of `arrow::ipc::convert`.
11. A unit said where one condition of 2.2 fails.

## 9. Gates

Form: architect and reviewer, both to a PASS, before the commit. Then H0. Build: architect and reviewer on the head; the tester's look; the advisor's words for items 111 and 112. Each gate says of 2.4 whether the name is wide enough, signs each string of 2.6 clause by clause for each row of 2.1, and answers posture (a), (b) and (c).

## 10. Amendments

None at the commit.


### Amendment 1, 2026-12-25 (class 1, post-result: run H0 came out before it; class 2, a deviation from a registered prediction; before any code)

H0 stopped the piece, and this amendment answers it, by ADV-2026-12-24-68 and ADV-2026-12-24-69. The prediction of section 5, "H0 passes", failed. No code of the piece exists.

1. **What H0 showed** (`state/consults/2026-12-24-the-kind-and-unit-a-files-footer-gives-a-field-run-h0-the-decoder-tester-report.md`). A key text of exactly 1,048,576 bytes, in which 8,150 fields share one name of 262,143 bytes outside ASCII, kept the whole reader busy for up to 3.003 seconds in a release build, and the library's verifier alone for up to 3.084. The limit is one second. Everything else of the row passed.
2. **Why the bound of 2.2 b does not hold it alone** (the architect's narrow read, `state/consults/2026-12-24-the-kind-and-unit-a-files-footer-gives-a-field-the-bound-after-run-h0-architect-narrow-read.md`). The verifier goes to a shared part again each time something points to it. With parts shared at several levels a key text of a few thousand bytes reaches the library's own limit of 2^31 bytes visited. The bound stays as it is, since it holds the base64 step and the memory; a lower one would cost honest files and close nothing.
3. **2.2 c reads:** it is strict base64 of one schema message that passes the library's verifier under the limit of 2.3 step 4. It stops a malformed key, one with no value, or one that points to the same part so often that checking it would take long.
4. **2.3 step 4,** in place of `arrow::ipc::root_as_message`: `arrow::ipc::root_as_message_with_opts`, with the library's default options and `max_apparent_size` set to 16,777,216. The options are made with `Default::default()`; one call on an empty slice fixes their type, so no crate is named. The limits on tables (1,000,000) and on depth (64) stay the library's own. No direct dependency, Cargo file or lockfile changes, and the message is never read without the verifier.
5. **2.3, what the verifier allows,** gains: the verifier counts every byte each time it visits it, before it reads it, but for the one closing zero byte of a text. A message that shares nothing but vtables, none of them longer than the 18 bytes of a field's own, counts at most 5.75 times its length, so at most 4,521,938 inside 2.2 b, and passes. A longer vtable is counted whole at each visit, so such a message can be refused. A message that counts more than 16,777,216 gives no unit to any column. The open is not refused; it waits only for the check, which took at most 95.1 ms in the probe. In the paragraph as it stands, "so a key inside the bound of 2.2 b can cost more time than its length suggests, up to those limits." reads "so a key inside the bound of 2.2 b can cost more time than its length suggests, up to the limits on depth and tables and the limit of step 4."
6. **2.3 step 4, beside "An unlisted value gives nothing.":** a type number without its type, or a type without its number, makes the verifier refuse the whole message, so no column of that file gets a unit. A type number that the library does not know, with its type, gives nothing for that field alone.
7. **2.3 step 4, on defaults:** a unit or width that the key leaves out is read by the schema's default: millisecond for a duration, a date and a time of day, second for a timestamp, 32 bits for a time of day. The library's accessors do this.
8. **Section 4 gains one test and one mutation;** none that stands is altered.

   | | Test | File and assertion | Mutation that fails it | Base |
   |---|---|---|---|---|
   | E12 | `a_key_that_points_to_one_part_too_often_tells_nothing` | in `engine/tests/kind_in_file.rs`, through `Dataset::open`: two files with the same columns, kinds among them. Each key is a sound one with 1,000 short entries of schema metadata and one long value; the test then sets the offset of each entry in the vector to the long one. With a value of 16,000 ASCII bytes every kind is told; with one of 17,000 the file opens, all `None`, rows as without a key. A control in the test: `root_as_message` takes both messages, so only the limit parts them | M27 the line that sets `max_apparent_size` is removed | new |

9. **Section 7, declared values:** the bound of the encoded key, 1,048,576 bytes; the limit of apparent size, 16,777,216 bytes. Estimates and ceilings are unchanged.
10. **Section 8, item 12:** in product code, the message read by `arrow::ipc::root_as_message`, or with a limit of apparent size other than that of 2.3.
11. **What a file loses.** Above either limit no column gets a kind or a unit, and the file opens and reads as it does today. Above the first: a key text over 1,048,576 bytes, which holds about 15,000 columns with names of eight characters, and fewer with longer names or with metadata. Above the second: a key that points to the same parts a great many times, such as one long text, or short ones shared at several levels.
12. **H0 again, at these limits** (`state/consults/2026-12-24-the-kind-and-unit-a-files-footer-gives-a-field-run-h0-again-at-the-chosen-limits-tester-report.md`): it passes. The worst run of the whole reader took 95.1 ms in a release build, over the shapes of the first run and eight new ones. The key of 2,444 bytes that shares parts at several levels took up to 3.2 seconds at the library's own limit and at most 25.0 ms at the new one. The eight kinds read right, and so do two honest keys of just under 1,048,576 bytes, which count at most 1.65 times their length. No input made it panic, and memory grows only with the input. With the line of the limit taken out, the refused keys that stay under the library's own limit are read again (one shape, in all five widths), and the long times come back, up to 10.8 seconds.
13. **Section 5, the first invalidator:** H0 with the shapes and limits of item 12, E1, E4 and E12 run again.
