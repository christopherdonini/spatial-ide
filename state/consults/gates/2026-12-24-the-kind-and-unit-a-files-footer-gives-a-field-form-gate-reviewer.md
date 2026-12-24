VERDICT: PASS WITH NOTES — the kind and unit a file's footer gives a field, form gate, reviewer: blocking 3 (four pairs); corrections 20; a column can be told a wrong unit: yes, by an old key over the same names in the same order, two equal-named columns that were exchanged included; the decoder can panic or allocate by the file's choice: no, by reading alone, H0 must show it (its work, not its memory, can grow to the library's limits); places missed 0; tests that cannot be written or do not reach their assertion 1 of 20; mutations right 20 of 22; the literal counted in 25 files; untrue clauses in the strings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: form-draft-1.md (27325 bytes, sha256 37447313f0a5e7dec290a3e66088168d1d48528ed90e790aa51c38f2ad709437) against main at 590c2e345 (main @ 590c2e3456048c8eeab77223882285c23678516b); the branch of pull request 481 read at 960f3f02c9e654650c16637d4494c17e155b11d1.

Every test, mutation and app outcome below is a PREDICTION. I ran no build, no test and no app.

REPORT PATH: state/consults/gates/2026-12-24-the-kind-and-unit-a-files-footer-gives-a-field-form-gate-reviewer.md

## What blocks

**Correctness**
1. **C3 and the last claim of 2.2 promise more than the rule gives** (R1, R4). A file with two columns named `t`, one in milliseconds and one in seconds, rewritten with the two exchanged and the old key kept, passes conditions a to f. Each column is then told the other's unit. Pairing by position is still the right design; only the guarantee is too wide.

**Evidence**
2. **S5 does not reach its claim** (R16). It compares the markup with the member absent against the markup with `null`. An empty span always drawn appears in both, so the mutation survives. W8 in `App.nameInFile.test.tsx` compares against reference strings from the base, and S5 must do the same. Its mutation also has no number of its own.
3. **E11's mutation M14 has no certain red** (R14). In code that takes the message with a checked slice, the natural way to drop the length comparison is to read all the bytes left. That returns every time, so the test stays green. The test must also assert that a cut key gives nothing.

**Documentation, to fix before the commit:** the other sixteen pairs.

## 1. Section 0 and the facts under section 2

| Fact | Answer |
|---|---|
| `NameNode` keeps a name, children and only a wide decimal's declaration | true |
| `read_file_names` already selects converted and logical type; no statement is added | true |
| `check_names_align` matches counts only, and refuses the open otherwise | true |
| `read_kv_metadata` gives every key, in order, with values whole | true. Key names pass through a lossy UTF-8 reading, but a damaged name cannot become `ARROW:schema` |
| `describe_dataset` is the only place that builds a `FieldInfo` | true |
| `FieldInfo` refuses unknown members; `CrsUnit` is a closed enum | true |
| `noteOf` feeds the Feature tab, the Table's `notes` and the `@` list | true. It also feeds Colour by and the identity form, both left out with a reason |
| `TableGrid` takes `notes`; neither it nor `styles.css` changes | true |
| Dates step 1 takes `Date32` alone | true, by its form |
| The bundle manifest's column has three members | true (`name`, `arrow_type`, `nullable`) |
| `arrow_type` changed is ruled out (ADV-2026-12-24-11 item 7) | nearly. The ruling calls a member of its own the direction and leaves it to the gates. I agree with the direction |

Missing, not blocking: `engine/src/layout.rs` copies every footer key, the Arrow one included, into the files it rewrites. I found no caller in the kernel or the shell, so it is no product path today. It is a real source of old keys.

## 2. Table 2.1 against the reports

- **Shown by a run:** what each footer declares, the physical type, the absent mark, the open's type and projectability, and the stored numbers. The types run shows this for the four durations; run 4 shows it for the two timestamps, `Date64` and `Time32(s)`.
- **Read:** what the window shows.
- **Inferred:** a zone other than UTC. The form says so.
- **A plain whole number** stays untouched on every path: its key names no such kind, so f gives nothing.
- **A kind missing:** a whole number whose kind stands only in the field's own metadata, such as an extension type for a period. This is from recollection. Nothing is told for it, which is safe; R3 discloses it.

## 3. The rule of 2.2, on paper

| File | Result |
|---|---|
| column renamed, old key | d fails, nothing told |
| column dropped or added | d fails by number |
| columns moved, names differ | d fails by order |
| column retyped to text, float or a marked type | e or f stops that column |
| column retyped from duration to plain whole number, same name | **told the old unit**; disclosed as a changed column |
| two columns of one name, sound key | each its own, by position |
| two columns of one name exchanged, old key | **told wrongly**; not disclosed (R1, R2) |
| empty name | pairs, if the key holds an empty text. A key with no name at all fails d (R7 says so) |
| name with U+0000 | both sides are length-counted texts, so equal and right, or nothing |
| name that is no UTF-8 | the verifier refuses the key; what the open does with such a file is today's behaviour, cannot say |
| key's name in other capitals | not counted, nothing told |
| key with no value | reaches the engine as an empty value, says a doc comment on the branch of pull request 481; c stops it |
| structure with several leaves before the column | still pairs, because `NameNode` is a tree and only its top level is counted |
| hidden or renamed column | pairs by position; the shown name plays no part |
| `id` | the row carries the member. The Table's `id` head stays bare; the `@` list says it beside `id` |

## 4. Section 2.3 from the sources

**Settled by reading**
- `root_as_message`, `header_as_schema`, `fields`, `name`, `dictionary`, `type_type`, `type_as_duration`, `type_as_timestamp`, `type_as_date`, `type_as_time` and their `unit` exist and are public. They are exported at the root of arrow-ipc, with no feature of that crate in front of them.
- `arrow::ipc` already resolves in `engine/src/envelope.rs`. No flatbuffers type has to be named.
- The verifier checks bounds, alignment, UTF-8 of texts, their closing zero byte, and that a union's kind and value stand together. Its limits are depth 64, 1,000,000 tables and 2^31 bytes visited. They cannot be lowered without naming flatbuffers, which is no direct dependency.
- After it passes, I found no way for the named accessors to panic. `Vector::get` asserts its index; the iterator does not (R7).
- An unknown type number passes unverified, but no accessor of the form follows it.
- Alignment counts from the start of the slice, and values are read by copying. The form's copy of the message is not needed (R6).
- The verifier allocates only a short trace on an error.
- `get_data_type` in `convert.rs` does panic on unknown units and types. The form's HYPOTHESIS is right (R8).
- The prefix is as the form says; `try_schema_from_ipc_buffer` reads it the same way.
- Texts are padded to 4 bytes. The writer of the key itself is in the parquet crate, which was not given.

**The one gap: work, not memory.** Many tables may point at one long text, and each visit checks it again. A small key can make the verifier walk about 2 GiB. The open's cancel is not looked at meanwhile. That is bounded, probably a second or so in a release build, but nothing measures it. R18 adds it to H0. The two seconds in it are my own choice.

**H0 must still show:** that the names compile through `arrow::ipc`, that sound keys read back, that nothing panics, the time of the case above, and NULL against an empty text. Its list is right with R18. Thirty minutes is right only if the first build is not counted; the types run's build alone took 7 minutes 45 seconds.

**Size of a key,** worked out from the layout `build_field` writes:

| Columns | Names of 10 | Names of 30 | Names of 63 | Names of 10, 180 bytes of table metadata per column |
|---|---|---|---|---|
| 1,000 | 74,864 | 101,532 | 144,200 | 317,532 |
| 10,000 | 746,864 | 1,013,532 | 1,440,200 | 3,149,532 |

The bound is sensible for plain files. It is passed at about 7,000 to 14,000 columns. Where a writer puts table metadata in the key, it is passed at about 3,000. The 180 bytes are an assumption, not a measurement. Over the bound nothing is told, so the cost is a missing note.

## 5. Sections 2.4 and 3

| Count | Main | Branch of 481 |
|---|---|---|
| fixtures with a describe row | 5 | 6 (`-geo-keys-differ`) |
| describe rows in them | 19 | 21 |
| files that hold the literal, outside `state/`, `governance/` and `site/` | 25 | 31 |
| lines with it | 127 | 140 |

- Pull request 481 changed the literal in 23 files: 117 lines out, 126 in there, 12 more elsewhere. The form's 270 is fair.
- **A null member always present breaks nothing I found.** The only hand-built Rust row is in `kernel/src/skp.rs`. In TypeScript the member is optional. The bundle viewer does not read `describe`. The list of keys in `fixtures.test.ts` does change, and the form names it.
- The bytes are right: 20 for `null`, 59 at most by the type, 56 for the seven real pairs.
- **The name is wide enough.** It is an object, so a zone's name can join inside it later (ADV-2026-12-24-16 item 6).

## 6. Section 2.5

| Place | Note reaches it | Drawn as text | A long name with both notes |
|---|---|---|---|
| Feature tab, `attributesSection` | yes | yes | the name's column is at most 8rem and the note wraps, so the row grows by several lines |
| Table head, `TableGrid` | yes, by `notes` | yes, text and title | one line, cut at 10rem. The unit stands late in N1 to N7, so it is normally cut off and seen only in the tooltip |
| `@` list, `CommandBar` | yes, by `fields` | yes | the option wraps; the type keeps its place after the note |

No place missed: `displayValue` is called only by the Feature tab and the Table.

## 7. Tests and mutations

| Test | Judgement |
|---|---|
| E1, E3, E4, E5, E6, E7, E8, E10 | can be written; the mutations M1, M2, M4 to M11 and M13 turn them red by the assertion |
| E2 | M3 is red only if a dictionary column is in the test. "that a writer can make" leaves that open; a key set by hand settles it (R13) |
| E8 | the INT64 marked as a 64-bit integer needs Parquet's low-level writer, not the Arrow one. It is the only case that catches M11 |
| E9 | right, with M12. It shares a file with new symbols, so on the base it does not compile there (R12) |
| E11 | blocks, see above |
| K1, K2, P1 | right. K1 is the end-to-end test from the host's real shape. P1's six fixtures become seven (R15) |
| S1 to S4 | right |
| S5 | blocks, see above |
| S6 | right, but its state on the base is red, not new (R17) |

Claims without a test: that the number of statements stays the same, and that no refusal text changes. Both can be read from the diff.

## 8. Sections 6, 7 and 8

- **H0, the second writer and the look** are decidable, with reachable stops. The brief for the second writer should name what is looked for.
- **Section 7.** Product: I count about 330, under the ceiling of 360 but tight. Tests and fixtures: about 1,460, over the form's own ceiling of 1,300. The four like test files of the name-in-file piece hold 1,157 lines, and 282 of `App.nameInFile.test.tsx`'s 484 stand before its first test. R19 and R20 raise the numbers now, rather than recording an overrun later.
- **Files:** I count 52 on this main and 53 after 481.
- **Section 8** is right as it stands.

## 9. Words

| | Kind | Unit | Zero point | What shows it |
|---|---|---|---|---|
| N1 to N4 | true | true | none claimed | the types run, all four units |
| N5, no zone | true | true | true | run 4 |
| N5, UTC | true | true | true | run 4 |
| N5, another zone | true | true | true by the Arrow format's rule, not run | reading only |
| N6 | true | true | true | run 4 |
| N7 | true | true | true | run 4 |

The words before the colon stay true of an old key, because they say what the file says. They cannot be mistaken for the note on a name, which puts the name in backticks.

**Plainer words, with the unit first,** so that a cut Table head still shows it. These are proposals, not pairs:
- N1 to N4: `(seconds in the file: a duration)`, and the same with milliseconds, microseconds, nanoseconds
- N5: `(seconds since 1970-01-01 in the file: a timestamp)`
- N6: `(milliseconds since 1970-01-01 in the file: a date)`
- N7: `(seconds since midnight in the file: a time of day)`

**Item 111, sentence by sentence**

| Sentence | After the change |
|---|---|
| the title | untrue where told; 2.9 names it |
| a program can write a duration; a 90000 can stand for; other kinds; in the check | stay |
| the Feature tab and the Table show the number alone | untrue where told; named |
| the `@` list gives the type of a plain whole number | stays, but no longer the whole of it; named |
| the numbers are exactly those in the file | stays |
| a reader can take milliseconds for seconds, and nothing warns | both halves untrue where told; 2.9 names the second only (R9) |
| a filter compares the same whole numbers | stays |
| ask whoever made the file | stays, needed only where nothing is told |
| the program may have stored an Arrow schema; not every file carries one | stay |
| the app does not show it | partly untrue; named |
| *Confirmed* and the source comment | dated; named. The comment also says that no product code reads the key, which becomes untrue |

**Item 112:** two sentences of its third paragraph become partly untrue. 2.9 names the last one. It misses the one that says a whole number gives neither its unit nor the day it counts from (R10). The rest stays, as far as this piece goes.

I found no other item that becomes untrue. I read items 46, 58 and 59 and searched the rest by word.

## 10. The nine open points

1. **Strings:** true as proposed. I would put the unit first, because the Table's head cuts the end.
2. **The whole list must fit:** yes. One mismatch shows the key is not from the last writer.
3. **The bound:** yes. It costs only a note, and only on very wide tables.
4. **Own base64 reader:** yes. It adds no statement and gives the database no text of the file's choosing.
5. **A zone:** neither carried nor said. How timestamps are shown is the human's.
6. **An extra sentence in the `@` list:** no. The note stands there before the limit is typed.
7. **The identity:** no unit. An id is a name.
8. **The bundle:** no. A fourth member is a change under ADR-017.
9. **A dictionary and other units:** nothing told until a run shows one.

## 11. Posture

- (a) docs/09: changes nothing. File metadata is already untrusted there, and only closed words leave the engine.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- (c) What the page may call, its commands or `capabilities/`: changes nothing.

## The pairs

**R1** — section 1, C3. BLOCKING
OLD
```
- **C3.** No column is given another column's unit, also with equal or renamed columns. *Falsified by* one such case.
```
NEW
```
- **C3.** The unit told of a column is the one the key gives at that column's own position, also with equal or renamed columns. *Falsified by* a column told the unit of another position. An old key over columns of one name that were since exchanged is not caught; it is the disclosure below.
```

**R2** — section 1, the first disclosure. NOT BLOCKING
OLD
```
- **That the unit is true of the numbers.** A tool can change a column's numbers and keep its names, their order and the old key. The app would then repeat a note that no longer fits. The words therefore say that the file says so.
```
NEW
```
- **That the unit is true of the numbers.** A tool can change a column's numbers, or exchange two columns of one name, and keep the names, their order and the old key. The app would then repeat a note that no longer fits. The words therefore say that the file says so.
```

**R3** — section 2.1, the second table, one row more. NOT BLOCKING
OLD
```
| another date, time or timestamp unit in a bare whole number | no run made one |
```
NEW
```
| another date, time or timestamp unit in a bare whole number | no run made one |
| a whole number whose kind is only in the field's own metadata in the key, such as an extension type for a period (from recollection, not run) | the footer names a plain whole number there |
```

**R4** — section 2.2, how a field meets its column. BLOCKING
OLD
```
**How a field meets its column.** By position, after d has held for the whole list. The names compared are the file's own (`NameNode.name`), never the shown ones, so a renamed column still pairs. Two columns of one name pair in their order. There is no lookup by name anywhere, so no column can take another's unit. `check_names_align` has already matched the footer's columns with the shown ones by number.
```
NEW
```
**How a field meets its column.** By position, after d has held for the whole list. The names compared are the file's own (`NameNode.name`), never the shown ones, so a renamed column still pairs. Two columns of one name pair in their order. There is no lookup by name anywhere, so a column takes only what the key gives at its own position. `check_names_align` has already matched the footer's columns with the shown ones by number.
```

**R5** — section 2.3, step 1. NOT BLOCKING
OLD
```
1. **Bound first.** The length is compared with 2.2 b before anything is allocated.
```
NEW
```
1. **Bound first.** The length is compared with 2.2 b before this module allocates anything. `read_kv_metadata` has by then copied the value, whatever its size, as today.
```

**R6** — section 2.3, step 3. NOT BLOCKING
OLD
```
3. **The prefix.** If the first four bytes are `FF FF FF FF`, the next four are the length, else the first four are. The length must fit in the bytes that are left. The message is copied to a buffer of its own, so that the prefix does not decide its alignment.
```
NEW
```
3. **The prefix.** If the first four bytes are `FF FF FF FF`, the next four are the length, else the first four are. The length must fit in the bytes that are left. The message is read in place, as a slice: the library counts alignment from the slice's start and reads by copying (flatbuffers 25.12.19, `is_aligned` and `read_scalar`).
```

**R7** — section 2.3, step 4. NOT BLOCKING
OLD
```
4. **The message.** `arrow::ipc::root_as_message`, then `header_as_schema`, `fields`, and for each field `name`, `dictionary`, `type_type` and the four `type_as_…` accessors with their units. An unlisted value gives nothing.
```
NEW
```
4. **The message.** `arrow::ipc::root_as_message`, then `header_as_schema`, `fields`, and for each field `name`, `dictionary`, `type_type` and the four `type_as_…` accessors with their units. The fields are walked by the vector's iterator, never by `get`, which asserts its index. A field without a name fails 2.2 d. An unlisted value gives nothing.
```

**R8** — section 2.3, not used. NOT BLOCKING
OLD
```
Not used: `parquet::arrow::parquet_to_arrow_schema` and the conversions of `arrow::ipc::convert`. They build a whole schema out of the file's bytes, and we need seven answers (HYPOTHESIS, from recollection: some of them panic on a type they do not know).
```
NEW
```
Not used: `parquet::arrow::parquet_to_arrow_schema` and the conversions of `arrow::ipc::convert`. They build a whole schema out of the file's bytes, and we need seven answers (read at the form gate in arrow-ipc 58.4.0: `get_data_type` in `convert.rs` panics on a unit or a type it does not know).
```

**R9** — section 2.9, item 111. NOT BLOCKING
OLD
```
| that nothing in the app warns | true only where nothing is told |
```
NEW
```
| that a reader can take milliseconds for seconds, or a date for a quantity, and that nothing in the app warns | true only where nothing is told |
```

**R10** — section 2.9, item 112. NOT BLOCKING
OLD
```
**Item 112,** also the advisor's wording: the last sentence of its third paragraph says that the app does not say what dates or times held as text or whole numbers are. It stays true for text and for a whole number without a usable note. Its source comment gains a pointer to item 111.
```
NEW
```
**Item 112,** also the advisor's wording: the last sentence of its third paragraph says that the app does not say what dates or times held as text or whole numbers are. It stays true for text and for a whole number without a usable note. In the same paragraph, the sentence that a whole number says neither its unit nor the day it counts from gains the same exception. Its source comment gains a pointer to item 111.
```

**R11** — section 3, the fixtures. NOT BLOCKING
OLD
```
- The five existing fixtures that hold a `describe` row gain the key as `null` on every row: `v0-describe-response.json`, `-caller-asserted`, `-renamed-columns`, `-session-ordinal`, `-session-ordinal-set-aside`.
```
NEW
```
- Every fixture that holds a `describe` row at the last main-in gains the key as `null` on every row. On this base they are five; the two geo keys add a sixth, `-geo-keys-differ`: `v0-describe-response.json`, `-caller-asserted`, `-renamed-columns`, `-session-ordinal`, `-session-ordinal-set-aside`.
```

**R12** — section 4, the meaning of pin. NOT BLOCKING
OLD
```
Every outcome in this section is a PREDICTION. *New* means that on the base the test does not compile, because the symbol is not there. *Pin* means that its assertion on today's behaviour holds on the base.
```
NEW
```
Every outcome in this section is a PREDICTION. *New* means that on the base the test does not compile, because the symbol is not there. *Pin* means that its assertion on today's behaviour holds on the base; E9 shares a file with new symbols, so on the base it is run from a file that holds it alone.
```

**R13** — section 4, E2. NOT BLOCKING
OLD
```
| E2 | `every_other_column_is_told_nothing` | plain whole numbers first, then the rows of the second table of 2.1 that a writer can make: all `None` | M3 the `dictionary` test dropped | new |
```
NEW
```
| E2 | `every_other_column_is_told_nothing` | plain whole numbers first, then the rows of the second table of 2.1 that a writer can make, and a bare INT64 under a key set by hand whose field is a dictionary over `Duration(ms)`: all `None` | M3 the `dictionary` test dropped | new |
```

**R14** — section 4, E11. BLOCKING
OLD
```
| E11 | `no_cut_or_changed_key_panics` | a sound key cut at every length, and each decoded byte changed in turn: returns every time | M14 the prefix's length not compared with the buffer | new |
```
NEW
```
| E11 | `no_cut_or_changed_key_panics` | the decoded bytes of a sound key, whose first field is `id`, cut at every length: nothing each time; each byte changed in turn: returns every time | M14 the prefix's length ignored and all the bytes that are left read | new |
```

**R15** — section 4, P1. NOT BLOCKING
OLD
```
| P1 | `describe_fixtures_carry_kind_in_file_on_every_schema_row` | all six fixtures; an unknown kind or unit is refused by the type | M17 the unit as free text | new |
```
NEW
```
| P1 | `describe_fixtures_carry_kind_in_file_on_every_schema_row` | every `describe` response fixture; an unknown kind or unit is refused by the type | M17 the unit as free text | new |
```

**R16** — section 4, S5. BLOCKING
OLD
```
| S5 | with nothing told, the markup of the three places is what it was | equal markup with the member absent and with `null` | an empty span always drawn (counted with M18's helper run) | pin |
```
NEW
```
| S5 | with nothing told, the markup of the three places is what it was | the markup with the member absent, and with `null`, each equal to a reference copied by a script from the base, as W8 of `App.nameInFile.test.tsx` does | M23 an empty span always drawn, in each of the three places in turn | pin |
```

**R17** — section 4, S6. NOT BLOCKING
OLD
```
| S6 | a second file keeps nothing of the first | open the kinds file, then one with the same names and `null` | M22 the lookup computed once | new |
```
NEW
```
| S6 | a second file keeps nothing of the first | open the kinds file, then one with the same names and `null` | M22 the lookup computed once | red |
```

**R18** — section 6, H0. NOT BLOCKING
OLD
```
| **H0** | before any code | an untracked probe under `engine/tests/`, at main's lockfile, with no manifest change: (1) the names of 2.3 compile; (2) a sound key of each kind reads back right; (3) no panic and no unbounded memory on: a cut at every length, each byte changed, random bytes, deep nesting, unknown type numbers, a message at an odd address, the largest allowed size; (4) for a bare INT64, `parquet_schema` gives NULL in `converted_type` and `logical_type`, not an empty text | 30 minutes; log at most 1 MB; the first panic |
```
NEW
```
| **H0** | before any code | an untracked probe under `engine/tests/`, at main's lockfile, with no manifest change: (1) the names of 2.3 compile; (2) a sound key of each kind reads back right; (3) no panic and no unbounded memory on: a cut at every length, each byte changed, random bytes, deep nesting, unknown type numbers, a message at an odd address, the largest allowed size, a message whose many tables share one long text (the most work the verifier's own limits allow: 1,000,000 tables, 2^31 bytes visited), with its time told; (4) for a bare INT64, `parquet_schema` gives NULL in `converted_type` and `logical_type`, not an empty text | 30 minutes, the first build not counted; an open held longer than 2 seconds by the decoding goes to the advisor; log at most 1 MB; the first panic |
```

**R19** — section 7, tests and fixtures. NOT BLOCKING
OLD
```
| tests and fixtures | 1000 | 1300 |
```
NEW
```
| tests and fixtures | 1450 | 1800 |
```

**R20** — section 7, the sum. NOT BLOCKING
OLD
```
| **all: stop** | 1630 | **2120** |
```
NEW
```
| **all: stop** | 2080 | **2620** |
```

**The check of the pairs** (`D:/wt-data/types-form-1224/r/pairs3.py`; the same pairs are in `pairs3.md` beside it). For each pair the script compares that OLD is one whole line standing exactly once, that no two pairs name one line, and that NEW differs. Its output, the twenty lines put in short: R1 to R20 each line-count 1 and OK; R1, R4, R14 and R16 BLOCKING. Its last line, copied:
```
20 pairs; blocking 4 ; after: 29017 bytes 0a25095b83f3e7a7612ab284dd67d9aa35dac10bb73e89fff9194754a696bd5f ; pairs text 10953 characters
```
With R14 and R16 the mutations are 23, M1 to M23.

## To the advisor, in one place

1. The words N1 to N7: true as proposed; unit first is better for the cut Table head (topic 9).
2. The nine open points: I agree with every default, except for the order of the words in point 1.
3. H0's stop of two seconds is my number. Please confirm or replace it.
4. The raised ceilings of R19 and R20.
5. Item 112 has a second sentence that becomes partly untrue (R10).
6. `engine/src/layout.rs` carries an old Arrow key into a rewritten file. No product path calls it today; it matters if one ever does.

## Files read

- The form, `points.md`, `reuse.txt`.
- The rulings -11, -15 and -19, and items 5 to 7 of -16.
- The types run's report up to its probe; the other tester report by search, run 4's lines among them.
- In main, in the parts named above: `engine/src/dataset.rs`, `layout.rs`, `attributes.rs`; `engine/tests/name_in_file.rs`, `geo_metadata_declared_twice.rs`; `kernel/src/skp.rs`, `kernel/tests/name_in_file_skp.rs`; `protocol/skp/src/v0/commands.rs`, its fixtures and `fixtures.rs`; the shell's `fileName.ts`, `FeatureTab.tsx`, `TableTab.tsx`, `TableGrid.tsx`, `CommandBar.tsx`, `fieldCompletion.ts`, `App.nameInFile.test.tsx`, `styles.css`, `capabilities/default.json`; KNOWN-LIMITATIONS items 46, 58, 59, 111 and 112; docs/09; the Decision parts of ADR-019 and ADR-020; the form of dates step 1 by search.
- arrow-ipc: `lib.rs`, `convert.rs`, `Message.rs`, `Schema.rs`. flatbuffers: `verifier.rs`, `get_root.rs`, `vector.rs`, `table.rs`, `vtable.rs`, `endian_scalar.rs`, `builder.rs`.
- Pull request 481: its diff summary, its change to `dataset.rs`, and its fixtures.

## Not read

- The sources of the arrow, parquet and duckdb crates. What I say of Parquet's low-level writer, of other programs' keys and of extension types is from recollection.
- The types run's probe beyond its beginning; the form of dates step 2; the rest of the limitations file except by search.
- Whether any program on the machine is a second writer.

## Departures

- One command began with a change of folder that had no target and was silenced. Every later command used full paths.
- My first pair builder, `pairs.py`, stopped on its own wrong line number for S6 before it judged any pair. I left it as it is and made `pairs2.py` with the right numbers, then `pairs3.py` with sharper words for R14.
- One search printed more than the tool shows. I did not open the saved copy and ran narrower searches instead.

No call was refused.

---

*Filed by the custodian as it arrived, (29109 bytes, sha256 7d824f60c5da69385bcc086012460f826efec74bad1947063e55e2debb3f1f29). Checked by script: its twenty pairs, applied to the draft, give the size and hash it names. Nine of its places are also touched by the architect's pairs; both sets go to the advisor in one list.*
