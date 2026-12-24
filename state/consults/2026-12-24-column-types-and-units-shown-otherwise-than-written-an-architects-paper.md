TYPES AND UNITS AS SHOWN, a paper on main at 66804f247: kinds read 12, that mislead a user 1; the unit of a duration is lost at engine; proposed piece the unit a file's own footer gives a duration column, carried as one new member of the describe row and shown beside the field's name; protocol moves yes; product lines about 165, files 12; form full; to settle by a run 5

**In short.** Only the duration column can mislead. The app shows 90000 and never says of what. The file's footer often does say, in a key the engine already reads and drops. The other type names differ from the file's, but no wrong belief about a value follows. I propose a limitation item now, and one small protocol piece at the end of the present queue.

**How each cell is marked**
- [r]: read in the code on main.
- [run]: the project's own run, `state/consults/2026-12-18-wide-decimal-run-at-release-v0-2-and-main-tester-report.md` or `state/consults/2026-12-22-wrong-values-at-the-open-group-probe-tester-report.md`.
- [lead]: only the platform run, `state/consults/2026-12-18-platform-run-unusual-column-types.md`. It is not evidence, and it did not drive the shell.
- [no]: not to be settled by reading.

---

## 1. Table of facts

**The symbols, the same for every row**

| Place | Symbol |
|---|---|
| Engine, type read | `probe_schema` in `engine/src/dataset.rs`: DuckDB's own Arrow export of the file |
| Engine, admission | `admit_attribute_type`, `is_admitted_scalar` in `engine/src/attributes.rs` |
| Wire, type | `describe_dataset` in `kernel/src/skp.rs`: `FieldInfo.arrow_type` is the resident type's Display text, and `projectable` is the admission |
| Wire, value | the Arrow batch; field built by `type_check` in `engine/src/attributes.rs` |
| Feature tab | `attributesSection`, `unprojectedLine` in `frontends/shell/src/feature/FeatureTab.tsx`; `displayValue` in `frontends/shell/src/attributes/values.ts` |
| Table | `TableGrid.tsx` (head is the name only) and `TableTab.tsx` in `frontends/shell/src/table/` |
| Filter | `filterable_column_type`, `duckdb_type_name` in `engine/src/predicate.rs`; the `@` list is `fieldOptions` in `frontends/shell/src/command/fieldCompletion.ts` |

**"Set aside"** in the table means:
- `projectable` is false and no value crosses the wire;
- the Feature tab names the column in its line of fields not shown, with no type and no reason;
- the Table leaves the column out and says nothing;
- a filter naming it is refused, and the refusal gives the type. All [r].

**The `@` list is the only place outside a refusal where a type name is shown.** It prints `arrow_type` as it comes [r].

| # | Kind | The file writes | Engine reads | Wire: type, value | Feature tab and Table | Filter |
|---|---|---|---|---|---|---|
| 1 | Duration | INT64 with no logical or converted type; the unit only in the footer key `ARROW:schema` [run, ms] | Int64, admitted [run, ms]; seconds [lead] | `Int64`; the exact integer, no unit [run] | the bare whole number, no unit [r] | as BIGINT, whole-number literals; an INTERVAL literal is refused as a cast [r] |
| 2 | Half-precision float | 2 bytes, FLOAT16 [lead] | Float32 [lead] | `Float32`; exact [lead] | the shortest float32 text [r]; what a half's 0.1 looks like [no] | as REAL [r] |
| 3 | All-null column | UNKNOWN on INT32 [lead] | Int32, every value null [lead] | `Int32`; nulls [lead] | "No value recorded" in each row [r] | as a whole number; no comparison finds a row [r] |
| 4 | Timestamp, no zone | s, ms, µs or ns [lead] | µs, or ns for ns [lead] | `Timestamp(..)`, no value [run for µs and ns] | set aside | refused by name [run] |
| 5 | Timestamp with zone | adjusted-to-UTC yes or no; the zone's name only in `ARROW:schema` [lead] | µs, "UTC" [lead] | the same with "UTC", no value | set aside | refused |
| 6 | Date | DATE, or ms for date64 [lead] | Date32 [lead] | `Date32`, no value | set aside [r, by type] | refused |
| 7 | Time of day | TIME in ms, µs or ns [lead] | Time64(µs) [lead] | type only | set aside | refused |
| 8 | Fixed-size binary, and plain binary | a fixed length, or BYTE_ARRAY [lead] | Binary, the length gone [lead] | `Binary`, no value | set aside | refused |
| 9 | Decimal | DECIMAL(p,s) | Decimal128 to precision 38; above it, the declared type (`record_declared_decimals`) [r] | type only | set aside | refused by name [r]; item 104 covers the wide ones |
| 10 | List, struct, map | nested | nested | type only | set aside | refused |
| 11 | Dictionary text | text, dictionary-encoded | Utf8 [lead, and the closed node on it] | `Utf8`; exact | the text | as text |
| 12 | Whole numbers, Float32, Float64, boolean, text | the same | the same [r] | the same | exact; 64-bit integers are not narrowed (`displayValue`) [r] | by type [r] |

**Not read and not run:** UUID, JSON, ENUM, BSON and the interval type of Parquet.

**Where row 1's unit goes, step by step**
1. The file: Parquet's own schema has no duration, so the column is a bare INT64. An Arrow writer keeps the unit in `ARROW:schema`. The run read it back through the parquet crate as a duration in ms.
2. The engine: `read_kv_metadata` in `engine/src/dataset.rs` already fetches every footer key, this one too. `open_inner` uses the list for the `geo` key and the licence, then drops it. DuckDB's type for the column is Int64.
3. A search for `ARROW:schema` over the checkout hits records under `state/` only, no product code.
4. So the wire has no unit to carry, and the shell none to show.

## 2. Which can mislead a user

| Kind | What a user would believe wrongly | Proposed grade |
|---|---|---|
| Duration | That 90000 is seconds, or a count, when the file says milliseconds. | **S3** |
| Half float | Nothing wrong about the value. A 0.1 stored as a half probably reads 0.099975586, which is close to what the file holds (HYPOTHESIS). | no fault |
| All-null column | Nothing: "No value recorded" is true. `Int32` in the `@` list is a harmless guess. | no fault |
| Timestamps, unit and zone | Nothing about a value, because none is shown. | no fault |
| Fixed-size binary | Nothing: no value is shown. | no fault |
| The other rows | Nothing by this reading. | no fault |

**Why S3 and not S2.** The number is exact and the app states nothing false. A fact is missing that the file holds. S2 can be argued, since a reader who guesses the unit is wrong by a factor of a thousand and nothing warns them.

**The one line ADV-2026-12-18-35 item 7 asked for.** Where the footer carries `ARROW:schema`, it is a fault of the app: the file says the unit and the app loses it. Where the footer does not, it is a fact of the file, and the app has nothing to say. I searched the wide-decimal assessment for this line and did not find it.

**A larger need beside the question.** Dates and times cannot be seen, listed in the Table or filtered at all. That misleads nobody, but a normal user will miss it more than a unit. My search of `KNOWN-LIMITATIONS.md` for date, calendar, temporal, Timestamp and kinds of column found no item on it (section 10, Q5).

## 3. What a normal user expects

- **Duration:** the number exactly as stored, with the unit beside the field's name, as in a table head that says "travel time (ms)". Beside the name, not in every cell: the unit belongs to the column.
- **Duration with no unit in the file:** the number alone, as now. The app must not guess.
- **Not** 1 h 30 min in place of the number. That is a conversion; the stored value would no longer be readable, and the text could not be typed into a filter.
- **Half float and all-null:** what they get now.
- **Timestamps, dates, times, binary:** to see that the column exists, which the Feature tab gives. The reason is not given. That is a separate wish.

## 4. The smallest piece

**Can the shell do it alone? No.** The wire does not carry the unit.

**Where each part belongs**
- **Engine:** the unit is a fact of the file, and the engine holds the key already.
- **Wire:** one new member on the describe row, always present. It is a closed set: seconds, milliseconds, microseconds, nanoseconds, or null.
- **Shell:** shows it beside the name. The shell stays a client with no logic (docs/02).

This also serves docs/01's derived rule that measurements are units-aware.

**What stays the same:** `arrow_type`, `projectable`, the values, the stream, the filter's rules, and every column that is not such a duration.

**When the engine gives a unit, all of these together**
1. The resident type is Int64.
2. The footer declares no logical and no converted type for the column. `read_file_names` already asks for both.
3. `ARROW:schema` has a duration at the same top-level position, under the same name byte for byte as the file's own name.
4. There is exactly one such key.

Conditions 2 and 3 guard against a key copied by a tool that rewrote the file. **They do not catch every stale key:** a rewrite that converts the values and keeps the name and the old key would pass. The form must say so.

**Reading the key safely.** The value is untrusted bytes: base64 around an Arrow schema message.
- Anything malformed, too large or unexpected gives "no unit". It never fails the open and never panics.
- No new dependency is needed in principle. `arrow` is built with its `ipc` feature and `parquet` is already a dependency (`engine/Cargo.toml`). `base64` is only transitive, and naming it directly would be a new dependency, which is a red line.
- Three ways for the form to choose from: a small decoder in the engine; DuckDB's own base64 function; the parquet crate's schema conversion. I did not read the crates, so whether their conversion can panic on a hostile message is **not settled**.

**Files and size** (estimates; the new-literal figures are those of piece 3's form, section 7)

| File | Lines |
|---|---|
| `engine/src/dataset.rs` | 70 |
| `protocol/skp/src/v0/commands.rs` | 20 |
| `kernel/src/skp.rs` | 8 |
| `frontends/shell/src/skp/types.ts` | 6 |
| `frontends/shell/src/attributes/`, one helper beside piece 3's `fileName.ts` | 17 |
| `frontends/shell/src/feature/FeatureTab.tsx` | 8 |
| `frontends/shell/src/table/TableTab.tsx`, `TableGrid.tsx` | 14 |
| `frontends/shell/src/command/fieldCompletion.ts`, `CommandBar.tsx` | 10 |
| `frontends/shell/src/App.tsx`, `styles.css` | 12 |
| **Product: 12 files** | **about 165** |
| Tests and the made files | about 400 |
| The new protocol literal, mechanical | about 270 over 21 files |
| Documents: `SKP-V0.md`, `KNOWN-LIMITATIONS.md`, the walkthrough | about 60 |

**Form: full, both gates.** AUTONOMY §21a names any new SKP field, and §21c excludes a new user-visible behaviour from the five-line form.

**Cross-module seams the form must prove:** one end-to-end test from a real file with a duration to the Feature tab, the Table head and the `@` list. The new member lands with its shell reader in the same piece.

**The alternative, and why not.** Let `arrow_type` itself say `Duration(ms)` while the stream still delivers Int64. No new literal, so it is smaller. Against it:
- the shell would have to parse a display text;
- the type name would no longer be the type the stream and the filter use;
- a person who reads "Duration" would try an INTERVAL literal, which is refused.

Recording the duration as the resident type, the way wide decimals are recorded, is worse. The column would be set aside, and users would lose exact values they can see and filter today.

**Is it worth making?** Yes, but late. I expect only files from Arrow-based writers to hold such a column, and no user has reported one in the records I read. The limitation item gives most of the honesty for almost no cost.

## 5. What the piece would not do

- Convert, round or reformat a value, or show hours and minutes.
- Guess a unit from a name such as `duration_ms`, or for a file without the key.
- Accept a unit in a filter: a filter still takes the stored whole number.
- Show dates, times, timestamps or binary, or give the reason a field is not shown.
- Restore a time zone's name, a half float's type name or a fixed length.
- Reach a duration inside a struct or list, or carry the unit into a bundle or an export.

**The limitation item, described and not worded.** It needs to say:
- a duration column is shown as whole numbers without a unit, in the Feature tab and the Table;
- the numbers are exactly those in the file;
- a filter on it compares those whole numbers;
- how a user finds the unit: from whoever made the file, or with a tool that reads the Arrow schema.

The piece would then narrow the item to files whose footer gives no usable unit. It would not close it.

## 6. The words a user would read: places and purposes only

| Place | What it must say |
|---|---|
| Feature tab, beside the field's name | the unit of the stored number, short |
| Table, column head, beside the name | the same; kept readable when the name is cut |
| `@` list, beside the type | the unit, without hiding that a filter takes a whole number |
| The full text on hover or for a screen reader, at the first two places | that this is the unit the file gives for the column, not a conversion |
| The limitation item and its later narrowing | section 5 |

No new string for the case of no unit: silence there is today's state, and the limitation item covers it.

## 7. What a run must settle first

**1. One made file with a column of each kind.** Duration in s, ms, µs and ns; half float holding 0.1; all-null; timestamp without zone, and with a named zone; date; time; fixed-size binary; decimal(10,2); a list; and a plain Int64 as control. Read:
- the footer: physical, converted and logical type for each column, and the schema held in the key;
- the describe row: `arrow_type` and `projectable`;
- the batch: field type and the values of three rows, one null and one negative;
- the app: Feature tab, Table head and cells, the `@` list, the line of fields not shown;
- a filter on the duration by a whole number, and one naming the date.

**2. Whether the stored number is in the unit the key names, for each of the four units.** A writer may store another unit and leave the original in the key. The project's run settles ms only; the lead read seconds. **If the two can differ, the app would show a wrong unit, and that would be worse than none.** This decides whether the piece may be built at all.

**3. The file without the key,** and files whose key is stale, malformed, very large, or present twice. The open must succeed in each, with no unit.

**4. The way of decoding** named in section 4, on hostile bytes: no panic.

**5. A second writer.** The made file from the Rust crate, and one from pyarrow if the approved tools allow it, so that condition 3 is seen on both.

**What exists already**

| Path and symbol | What it holds |
|---|---|
| `engine/src/fixture.rs`, `AttributeMode::MultiType` | text, numbers, boolean and a date column `d32`; no duration, half float, time or fixed-size binary |
| `kernel/tests/manual_walkthrough_fixtures.rs`, `generate_the_attributes_multitype_fixture` | the same file for the app's e2e, with an oracle |
| `engine/src/fixture.rs`, `write_wide_decimal` with `AllTypes` | null columns of the admitted types, a decimal(10,2), a struct |
| `engine/src/fixture.rs`, `write_wide_decimal_low` | a file written without the Arrow writer, from a text schema: the pattern for the file with no key |
| The tester report of 2026-12-18 on release/v0.2, file x | a duration in ms, in a probe, not in the tree |

A search for Duration, Timestamp, Float16 and FixedSizeBinary types in the engine's and kernel's fixture files found no array of those types. **So no fixture I found holds a duration.** The platform run's report prints its generator script, which can serve as a model only.

## 8. What it meets

| Work | Where they meet | Consequence |
|---|---|---|
| Several features under the pointer | `FeatureTab.tsx`, `App.tsx`, `styles.css` | it goes first, as already placed |
| Names piece 3 | the describe row, `read_file_names`, and the same three places in the shell | this piece reuses its position pairing and its lookup, so it must follow |
| Two-keys piece | `dataset.rs` at the same list of footer keys; a describe member; a new literal | after it; it keeps the key list in file order, which helps here |
| Covering fix, P-A | the wire and a literal | one protocol piece at a time |
| Covering fix, P-B | `App.tsx`, one member | a small merge |
| The filter on types that cannot be compared | the `@` list at most | none in the engine: the column stays a whole number |

On the last row: I found no node, form or draft under that name in `governance/PLAN.yaml`, `state/CUT-STATE.md` or the file names under `state/`. I treated it as the type rules in `engine/src/predicate.rs`.

**The order that costs least:** the limitation item now, in the documents lane. Then several features, names piece 3, two keys, and P-A with P-B, as ruled in ADV-2026-12-23-40. Then this piece, taking the next free literal when it last takes main in.

**Could it ride in one of those literals** and save about 270 mechanical lines? Not in piece 3, whose form is filed. The two-keys form's section on the literal argues against sharing one, and I agree: it ties two merges together.

## 9. Posture

Posture (a), docs/09: changes nothing. One more value of an untrusted footer is parsed, and the form must state its bound; only one of four fixed words can leave the parser, never text from the file.

Posture (b), the data plane's admission of a consumer (ADR-019, ADR-020): changes nothing.

Posture (c), the page's calls, its commands and `capabilities/`: changes nothing. An existing reply says one thing more.

## 10. What goes to the advisor

- **Q1. Is the duration column a fault, and of what grade?** I recommend S3: a fault of the app where the footer gives the unit, a fact of the file where it does not.
- **Q2. A limitation item now, in the documents lane?** I recommend yes. The words are yours; section 5 lists the content.
- **Q3. Is the piece worth a protocol round?** I recommend yes, after the present queue and not before it, and only if run 2 of section 7 finds the key's unit true of the stored numbers for all four units.
- **Q4. Do the other four type names in the node close as no fault?** I recommend yes, with this paper as the reading, subject to run 1 confirming what is only a lead.
- **Q5. A node of its own for dates, times and timestamps, which the app neither shows nor filters, and a limitation item for it?** I recommend both. For users this matters more than the unit, and it is a larger piece.
- **Q6. A member of its own, or a changed `arrow_type`?** I recommend the member.
- **Q7. When is the run made?** I recommend with the form, on the next made-file turn. Nothing waits for it.

**The human's, apart:** nothing now. Two things would become theirs: a new direct dependency for the decoding (a red line, and I recommend against it), and any change to the sentence naming the fields not shown, whose wording is the human's.

---

**Files read**
- **Whole:** `docs/01_Principles.md`, `docs/02_Architecture.md`; the platform run's report; the consult of 2026-12-18 on item 105 and run 2; `frontends/shell/src/attributes/values.ts`, `projection.ts`; `frontends/shell/src/feature/FeatureTab.tsx`.
- **In part, or by search:**
  - Engine, kernel, protocol: `engine/src/` `dataset.rs`, `attributes.rs`, `predicate.rs`, `envelope.rs`, `stream.rs`, `fixture.rs`, `lod.rs`; `engine/tests/wide_decimal_set_aside.rs`; `engine/Cargo.toml`, `Cargo.toml`, `Cargo.lock`; `kernel/src/skp.rs`; `kernel/tests/manual_walkthrough_fixtures.rs`; `protocol/skp/src/v0/commands.rs`, `protocol/skp/SKP-V0.md`; `tests/conformance/AMBIGUITIES.md`.
  - Shell: `TableGrid.tsx`, `TableTab.tsx`, `fieldCompletion.ts`, `CommandBar.tsx`, `StylePanel.tsx`, `DescribeSummary.tsx`, `decodeBatch.ts`.
  - Records: `governance/PLAN.yaml`, `governance/AUTONOMY.md` §21 to §21d, `KNOWN-LIMITATIONS.md`, `state/CUT-STATE.md`; the forms of names piece 3, two keys, P-A, P-B and several features; the two tester reports named at the top; the wide-decimal assessment; the rulings ADV-2026-12-18-35, -37 and ADV-2026-12-23-40; the human's design message of 2026-12-17; docs 04, 05, 09; ADR-023.

**Not read:** the sources of DuckDB and of the arrow and parquet crates (outside the brief's folders); the e2e suites beyond their names; the bundle format and `kernel/src/publish`; the forms' amendments beyond the hits of the searches. Nothing was run.

**Departures from this brief**
- Several prints went over about 200 lines: the platform report, `FeatureTab.tsx`, one part of `engine/src/fixture.rs`, and two wide searches.
- My context was summarised once during the work. Findings from before that point rest on my own notes; I re-read the engine's admission and envelope code and the fixtures afterwards, not every file.
- The order in section 8 repeats a ruling and adds only this piece's place at the end.

REPORT PATH: state/consults/2026-12-24-column-types-and-units-shown-otherwise-than-written-an-architects-paper.md

No call was refused.

---

*Filed by the custodian, whole, as it arrived (21077 bytes, sha256 83916091541f364998b11beea6da1678f656f9f69383b16380646bd2e9228b3a).*
