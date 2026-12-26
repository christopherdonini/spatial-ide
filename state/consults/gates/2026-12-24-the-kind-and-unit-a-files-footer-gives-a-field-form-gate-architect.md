VERDICT: PASS WITH NOTES — the kind and unit a file's footer gives a field, form gate, architect: blocking 0; corrections 16; a column can be told a wrong unit how: only from a key that is no longer true of the numbers (same names, same order, new numbers), which the form discloses; the decoder can panic or allocate by the file's choice no (by reading; its time can grow by the file's choice, up to the verifier's fixed limits); new direct dependency no; the member wide enough yes; H0 wants 2 more; untrue clauses in the strings 0; an ADR matter no; posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: form-draft-1.md (sha256 37447313f0a5e7dec290a3e66088168d1d48528ed90e790aa51c38f2ad709437) against main at 590c2e345

REPORT PATH: state/consults/gates/2026-12-24-the-kind-and-unit-a-files-footer-gives-a-field-form-gate-architect.md

**Every test, mutation, H0 or app outcome named here is a PREDICTION. I ran nothing.** Correctness: PASS. Evidence: PASS. Documentation: the pairs, all to go in before the commit.

## What blocks
Nothing. Three pairs matter most, because section 4 would let a wrong unit through without them:
- **A9 and A10:** no test covers a timestamp in milliseconds over a bare INT64, so a build that ignores the unit stays green. M3 may also survive as written.
- **A11:** M14 may survive as written.

## 1. Against the constitution
- **docs/01, docs/02: kept.** The engine reads a file fact, the kernel relays it, the shell words it. docs/01's rule that measurements know their units is served, not strained.
- **docs/04: kept.** The kernel's clients all get the same words. Closed words only, so no text of the file reaches an AI host through this member.
- **docs/05: kept.** Its lines on types speak of the CRS and of measurements. Nothing is converted.
- **docs/10, ADR-004: kept.** A schema fact on the control plane; no numbers in JSON; `protocol/data-plane/` is untouched.
- **ADR-016 Decision 3: kept.** It governs the identity mapping, so it applies here only by likeness, and the form says "compare". The unit is read from a declaration, never guessed from a name, a type or values.
- **ADR-034 Decision 3: kept in spirit.** The file's fact (`kind_in_file`) and the engine's fact (`arrow_type`) stand side by side, each named for what it is.
- **ADR-017: kept.** `schema[]` is `name`, `arrow_type`, `nullable`, and a reader refuses an unknown key. Leaving the bundle alone is right.
- **ADR-023:** its §2 refuses the Arrow types by the resident type. These columns are resident as `Int64` or `Int32` and are already admitted, so no admission changes and no dated note is needed.
- **Place of the decoder: right.** `engine/src/dataset.rs` already owns every other read of the footer. The kernel and the shell must not see the bytes.
- **ADR matter: none.** SKP-V0's entry carries the change.

## 2. The rule of 2.2
| | Needed? |
|---|---|
| a | Yes. With two keys nobody knows which one the last writer meant. |
| b | Yes. It is what bounds the decoder's memory and most of its time. |
| c | Yes. |
| d | Yes. It is the only guard against an old key. |
| e | Partly. A column with children is resident as a list or structure, and a marked date or time is resident as such, so f stops both. The one case e alone decides is an INT64 or INT32 that carries Parquet's integer mark (E8, M11). Keep it: it costs one `bool` and errs towards silence. |
| f | Yes. |

**Whole list or own field: the whole list.**
- *What the whole list gets wrong:* a tool adds or renames one column and keeps the key. Every unit falls silent, also the right ones.
- *What the own field gets wrong:* a tool rebuilds the file, keeps the old key, and writes a column of the same name now in milliseconds. The app says seconds.

Silence is today's state. A wrong unit is worse than none.

**The file that keeps names, order and key but has other numbers** passes every condition, and no reading can catch it. "in the file: a duration in seconds" can be read as the app vouching for the numbers. "the file says: …" stays true even there. I propose that wording under topic 7. Section 1 discloses the case, so the form is honest as it stands.

## 3. The decoding, on hostile bytes
| Question | Answer |
|---|---|
| Does `root_as_message` verify? | **Yes, shown.** arrow-ipc `gen/Message.rs`, `root_as_message` calls `flatbuffers::root`, which runs the verifier (flatbuffers `get_root.rs`). |
| Its default limits | **Shown,** `VerifierOptions::default` in `verifier.rs`: depth 64; 1,000,000 tables; 2 GiB apparent size; a missing string terminator is refused. |
| Panic after a passed verification? | **No, by reading.** I followed `header_type`, `header_as_schema`, `fields`, `name`, `dictionary`, `type_type`, the `type_as_…` accessors, `unit` and `bitWidth` to slots that `run_verifier` for `Message`, `Schema`, `Field` and the four types checks. `Vector::get` asserts its index; `iter` avoids that. flatbuffers' own documentation calls verification experimental, so H0 still has to try it. |
| Read out of bounds? | **No, by reading.** Table, offset, vector and string ranges are checked with saturating or checked arithmetic. |
| Allocate by a number the file chooses? | **No, shown.** The accessors allocate nothing. The verifier allocates only its error trace, bounded by depth. |
| **Time by the file's choice?** | **Yes, bounded but not in step with the input.** Offsets may be shared: many fields can point to one long name, and each visit checks its UTF-8 again. A key under 1 MiB can so cost up to 1,000,000 tables or 2 GiB of reading. The decoding is not bound to the open's cancel token. Tighter limits need a flatbuffers type, which arrow-ipc does not re-export. H0 must time it (A13). |
| Alignment | **Nothing needed, shown.** `Verifier::is_aligned` tests the position from the start of the slice, not the memory address; the scalar read copies byte by byte (`endian_scalar.rs`). The copy in step 3 and its reason fall (A3). |
| Unknown type number | **As the form says, shown.** The union's verifier lets it pass, and no `type_as_…` answers. |
| Type number without `type_`, or the reverse | **Shown:** the verifier refuses the whole message, so no column is told. Safe. Both missing gives no type and nothing for that field. |
| Missing name | **Shown:** `name()` is `None`. It must not be read as the empty name, or it could equal a column whose name is empty (A4). |
| Missing field list | **Shown:** `fields()` is `None`; it has to mean nothing (A4). |
| Missing list of children | **Shown:** never asked for, so without effect. |
| Missing unit | **Shown:** the format's defaults apply (date, time and duration: milliseconds; timestamp: seconds). That is the format's meaning, not a guess. |
| Is `arrow::ipc` with the feature on main enough? | **Nearly shown.** arrow-ipc's `lib.rs` re-exports all of `gen::Message` and `gen::Schema`, and the engine already uses `arrow::ipc` in product code. That `arrow::ipc` is the whole of that crate **cannot be said**: arrow's own source is not among the inputs. H0 part 1 covers it. |
| The conversions of `arrow::ipc::convert` | **They do panic, shown:** `get_data_type` has `panic!` and `unimplemented!`, and `fb_to_schema` unwraps `fields()`. Avoiding them is right, and the HYPOTHESIS can go (A5). |
| Own base64 reader? | **Yes, it is the best of the ways.** The parquet route ends in those panicking conversions. DuckDB's function adds a statement and hands SQL a text of the file's choosing. A strict reader is small and unit-tested. |

A key with no value is not a gap here: the two-geo-keys form expects it as an empty value (its H2, tested by its E5), and that piece lands first.

**H0** is the right run. It wants two more: the time of a message with shared offsets, and the counterpart cases of A4. **Before code is early enough.** The sources already answer the main questions, and a failed H0 stops the piece without having cost any code.

## 4. The member of 2.4
- **Wide enough: yes. A second member would never be needed.**
- **A zone's name** fits as a further key inside. It would be text of the file, which section 8 item 4 forbids today. The shape is ready; that rule would need its own decision then. A yes or no on "names a zone" needs no such decision.
- **A unit of a plain number** fits as a new word for `kind` and new words for `unit`. The object is keyed by meaning, so nothing moves.
- **Dates steps 3 to 6:** a later kind without a unit would take `unit: null`. **One trap:** for a column with Parquet's mark, DuckDB may deliver another unit than the file's own. The member must therefore be defined as the unit of the whole numbers **as delivered**. Otherwise a later piece could put milliseconds beside microseconds. A7 fixes that meaning now.
- **`null` always present, closed words:** right, and the same pattern as `name_in_file`.
- **Beside `name_in_file`:** separate questions, both by position; no conflict. **Beside `other_geo_keys`:** that stands in `source`, not in a row; no conflict.

## 5. Where it is shown
The three places are right. `noteOf` has five product callers; the two left out are Colour by (text columns only) and the identity form.

**Is a user left with a bare number where they act on it?**
- **The filter, typed by hand without `@`: yes.** The list never opens and no unit is said there. The Feature tab and the Table still say it. Acceptable; item 111's new words should say so.
- **A filter card:** it repeats the user's own number, and the user chose it knowing the file's unit or not. Acceptable, same words.
- **Declaring an identity: the reason in 2.5 is right, and there is a stronger one.** That list stands where the open was refused, so there is no `describe` to take a unit from.
- **The export:** Colour by, and so the app's bundle, carries text only.
- **Missed place: none** that shows a value of such a column.

**The three rules of 2026-12-17** are kept: no operation, no scroll handler, no tool, no camera call.

## 6. Beside dates steps 1 and 2
- **Told of twice: no.** Step 1 takes `Date32` alone; 2.2 f admits only resident `Int64` and `Int32`.
- **Two styles: yes, between two columns, never on one.** A marked date reads `2024-03-15`; a 64-bit date stays a number with a note. That is honest, since the app does not convert. Item 111 should say it in one sentence.
- **One piece at a time under `protocol/`: kept,** but the order in 2.8 leaves out the covering fix (pull request 474), which dates step 1's form says also takes a literal, and the piece on the file's own spelling, which edits `kernel/src/skp.rs` (A14).
- **The six checks** are enough with that.

## 7. The strings
For a key that is true of its numbers, clause by clause:

| Stored form | Kind | Unit | Counted from |
|---|---|---|---|
| Duration, four units (N1 to N4) | true (types run) | true (types run) | none said, rightly |
| `Timestamp(s)`, no zone (N5) | true (run 4) | true | true. It is 1970-01-01 in an unnamed zone, and "since 1970-01-01" claims no more |
| `Timestamp(s)`, UTC (N5) | true (run 4) | true | true |
| `Timestamp(s)`, another zone (N5) | true by the format's own comment in arrow-ipc `gen/Schema.rs`; not run | the same | the same; it counts in UTC, which N5 does not say and need not |
| `Date64` (N6) | true (run 4) | true | true |
| `Time32(s)` (N7) | true (run 4) | true | true |

Untrue clauses: 0. If a stale key gets through, kind and unit can be wrong of the numbers while "in the file" suggests the app checked.

**Would somebody understand it?** "a duration in seconds": yes. "a timestamp in seconds since 1970-01-01": not everyone; "date and time" is plainer. One more fault: beside a renamed column two notes would both begin "in the file:", one giving a name and one a kind.

**Proposed instead** (for the advisor; not pairs):
- N1: `(the file says: a duration in seconds)`, and N2 to N4 the same with milliseconds, microseconds, nanoseconds
- N5: `(the file says: a date and time, in seconds since 1970-01-01)`
- N6: `(the file says: a date, in milliseconds since 1970-01-01)`
- N7: `(the file says: a time of day, in seconds since midnight)`

Clause check: "the file says" is the footer's field at the column's position (2.2 a to d), and is true also of a stale key. The rest is as in the table above.

**The purposes in 2.9.** Item 111: complete, with three additions for the fence: a filter typed without `@` meets no unit; a 64-bit date stays a number while a marked date is written as a date; the note does not say whether the file names a time zone. Item 112: the form misses a second sentence that becomes partly untrue, the one saying that a whole number says neither its unit nor the day it counts from (A16).

## 8. Section 4 as a net
- **Claims without a test:** two rows of 2.1's second table, "another date, time or timestamp unit in a bare whole number" and "a dictionary over one of the four kinds". Writers may not be able to make them, so E2 as worded skips them. A hand-set key makes both (A9, A10).
- **Mutations that turn their named test red:** M1, M2, M4 to M13, M15, M16, M17 and M19 to M22, by reading.
- **M3 may survive.** If the writer cannot write a dictionary over a duration, nothing in E2 sees the test go.
- **M14 may survive.** Section 8 item 9 forbids plain indexing. With a checked slice, dropping a separate comparison changes nothing.
- **S5's mutation has no number** (A12).
- The seam test is right: K1 proves the wire fixture from the real host, and the shell's tests stand on that fixture.

## 9. Sections 7 and 8
- **Class: full.** The wire is touched (AUTONOMY §21a), and both limits of §21c are passed.
- **One piece.** An engine half would be an accessor without a product caller, and a wire half a member that nobody shows. Both break the caller rule.
- **Worth its size?** Yes, at its place in the queue. A travel time read as seconds when it is milliseconds is wrong by a thousand, and nothing on the screen warns. But most of the 1,630 lines are proof and bookkeeping, and only arrow-rs has been seen to write such files. The 15-minute look for a second writer would say how common the case is. It is better done together with H0 than with the build gates.
- **The sums** of section 7 are right.
- **Section 8** lacks one sight: a message read without the verifier, or through the panicking conversions (A15).

## 10. The nine open points
1. **Strings:** the proposals of topic 7, because attribution stays true where a statement of fact might not.
2. **Whole list:** yes, because silence is better than a wrong unit.
3. **1,048,576 bytes:** keep it, because a field entry takes far less than a thousand bytes as a rule, and H0's timing can still lower it.
4. **Own base64 reader:** yes, because the others panic, add a statement or need a crate.
5. **Zone:** neither carried nor said, because how timestamps are shown is the human's question.
6. **Extra sentence in the `@` list:** no, because the note already stands there and a second line on every open list is noise.
7. **Identity:** no unit beside an id, because an id tells features apart and is not measured.
8. **Bundle:** not carried, because a fourth member is a change of ADR-017's closed format.
9. **Dictionary and other units:** nothing is said, but both silences need a test (A9, A10).

## 11. Posture
- (a) docs/09, opened whole: **changes nothing.** Metadata stays untrusted input; only closed words leave the engine.
- (b) ADR-019 and ADR-020, their decisions opened: **changes nothing.** No ticket, origin or token is touched.
- (c) What the page may call, its commands and `capabilities/default.json`, opened: **changes nothing.** One existing reply says more.

## Corrections
**A1** — section 0, what was not known. NOT BLOCKING
OLD
```
**Not known when this was written.** The app was never run on such a file. No key that is stale, malformed, very large or doubled was run. No second writer was found on the machine. The sources of arrow-ipc and flatbuffers were not read; what this form says of them is a HYPOTHESIS that H0 settles before any code.
```
NEW
```
**Not known when this was written.** The app was never run on such a file. No key that is stale, malformed, very large or doubled was run. No second writer was found on the machine. The drafter did not read the sources of arrow-ipc 58.4.0 and flatbuffers 25.12.19; the architect's form gate did, and 2.3 says what it found. That is a reading: H0 runs it before any code.
```

**A2** — 2.3, step 1. NOT BLOCKING
OLD
```
1. **Bound first.** The length is compared with 2.2 b before anything is allocated.
```
NEW
```
1. **Bound first.** The length is compared with 2.2 b before the module allocates anything. `read_kv_metadata` already holds the value in memory, of any size, as today.
```

**A3** — 2.3, step 3. NOT BLOCKING
OLD
```
3. **The prefix.** If the first four bytes are `FF FF FF FF`, the next four are the length, else the first four are. The length must fit in the bytes that are left. The message is copied to a buffer of its own, so that the prefix does not decide its alignment.
```
NEW
```
3. **The prefix.** If the first four bytes are `FF FF FF FF`, the next four are the length, else the first four are. The length is a signed 32-bit number, lowest byte first; a negative one, or one that does not fit in the bytes that are left, gives nothing. The message is a checked slice of the same buffer. No copy is needed: the verifier counts alignment from the start of the slice, and the numbers are read byte by byte (`Verifier::is_aligned` and `read_scalar` in flatbuffers).
```

**A4** — 2.3, step 4. NOT BLOCKING
OLD
```
4. **The message.** `arrow::ipc::root_as_message`, then `header_as_schema`, `fields`, and for each field `name`, `dictionary`, `type_type` and the four `type_as_…` accessors with their units. An unlisted value gives nothing.
```
NEW
```
4. **The message.** `arrow::ipc::root_as_message`, then `header_as_schema`, `fields`, and for each field `name`, `dictionary`, `type_type` and the four `type_as_…` accessors with their units; for a time of day also `bitWidth`, which must be 32. An unlisted value gives nothing. A message without a field list gives nothing. A field without a name fits no column, not even one whose name is empty.
```

**A5** — 2.3, "Not used". NOT BLOCKING
OLD
```
Not used: `parquet::arrow::parquet_to_arrow_schema` and the conversions of `arrow::ipc::convert`. They build a whole schema out of the file's bytes, and we need seven answers (HYPOTHESIS, from recollection: some of them panic on a type they do not know).
```
NEW
```
Not used: `parquet::arrow::parquet_to_arrow_schema` and the conversions of `arrow::ipc::convert`. They build a whole schema out of the file's bytes, and we need seven answers. In arrow-ipc 58.4.0 `get_data_type` panics on a width or a type it does not know, and `fb_to_schema` on a message without a field list (read at the form gate).

**What the verifier allows.** Its default limits are a depth of 64, 1,000,000 tables and 2 GiB of apparent size. A message may point to one part many times, so a key inside the bound of 2.2 b can cost more time than its length suggests, up to those limits. It costs no more memory. H0 times such a message.
```

**A6** — 2.3, when the piece stops. NOT BLOCKING
OLD
```
If H0 shows a panic, an allocation that grows other than with the input, or a crate that must be named, the piece stops and goes to the advisor.
```
NEW
```
If H0 shows a panic, an allocation that grows other than with the input, a message inside the bound that takes longer than one second in a release build, or a crate that must be named, the piece stops and goes to the advisor.
```

**A7** — 2.4, what the member means. NOT BLOCKING
OLD
```
- **Always present.** `null` means that the app has nothing to say. It does not mean that the file has no key.
```
NEW
```
- **Always present.** `null` means that the app has nothing to say. It does not mean that the file has no key.
- **What the unit counts.** It is the unit of the whole numbers as the column's batches deliver them, by the file's own statement. A later piece that fills the member for another column keeps that meaning. SKP-V0 says so, and also that the member does not say whether the file names a time zone.
```

**A8** — 2.4, the name. NOT BLOCKING
OLD
```
- **The name is wide enough.** It is an object that says what the file calls the column. A zone's name can later join inside it, at a later literal, without a second member (ADV-2026-12-24-16 item 6). Both gates say whether that is so.
```
NEW
```
- **The name is wide enough.** It is an object that says what the file calls the column. A zone can later join inside it, and so can a new kind with units of its own, at a later literal and without a second member (ADV-2026-12-24-16 item 6). A zone's name would be text of the file; whether such text may travel is decided then, not here.
```

**A9** — section 4, E2. NOT BLOCKING
OLD
```
| E2 | `every_other_column_is_told_nothing` | plain whole numbers first, then the rows of the second table of 2.1 that a writer can make: all `None` | M3 the `dictionary` test dropped | new |
```
NEW
```
| E2 | `every_other_column_is_told_nothing` | plain whole numbers first, then the rows of the second table of 2.1 that a writer can make: all `None`. The two rows that a writer may not make stand in E8 | M3 a plain whole number in the key is told as a duration | new |
```

**A10** — section 4, E8. NOT BLOCKING
OLD
```
| E8 | `a_note_that_cannot_fit_the_column_tells_nothing` | the key says duration over text, over `Int32`, over a marked timestamp, and over an INT64 marked as a 64-bit integer | M10 the pair table dropped; M11 `marked` dropped | new |
```
NEW
```
| E8 | `a_note_that_cannot_fit_the_column_tells_nothing` | the key says duration over text, over `Int32`, over a marked timestamp, and over an INT64 marked as a 64-bit integer. Also, by a key set by hand, over a bare whole number of the fitting width: a timestamp in milliseconds, microseconds and nanoseconds, a date in days, a time of day in milliseconds, microseconds and nanoseconds, and a dictionary over each of the four kinds. All `None` | M10 the pair table dropped; M11 `marked` dropped; M23 the `dictionary` test dropped; M24 a timestamp told as seconds without a look at its unit | new |
```

**A11** — section 4, E11. NOT BLOCKING
OLD
```
| E11 | `no_cut_or_changed_key_panics` | a sound key cut at every length, and each decoded byte changed in turn: returns every time | M14 the prefix's length not compared with the buffer | new |
```
NEW
```
| E11 | `no_cut_or_changed_key_panics` | a sound key cut at every length: nothing is told, every time. Each decoded byte changed in turn, a negative length and the largest length: returns every time | M14 the checked slice of 2.3 step 3 replaced by plain indexing | new |
```

**A12** — section 4, S5. NOT BLOCKING
OLD
```
| S5 | with nothing told, the markup of the three places is what it was | equal markup with the member absent and with `null` | an empty span always drawn (counted with M18's helper run) | pin |
```
NEW
```
| S5 | with nothing told, the markup of the three places is what it was | equal markup with the member absent and with `null`, and no element of the class `file-name-note` | M25 `columnNote` gives an empty text in place of `null` | pin |
```

**A13** — section 6, H0. NOT BLOCKING
OLD
```
| **H0** | before any code | an untracked probe under `engine/tests/`, at main's lockfile, with no manifest change: (1) the names of 2.3 compile; (2) a sound key of each kind reads back right; (3) no panic and no unbounded memory on: a cut at every length, each byte changed, random bytes, deep nesting, unknown type numbers, a message at an odd address, the largest allowed size; (4) for a bare INT64, `parquet_schema` gives NULL in `converted_type` and `logical_type`, not an empty text | 30 minutes; log at most 1 MB; the first panic |
```
NEW
```
| **H0** | before any code | an untracked probe under `engine/tests/`, at main's lockfile, with no manifest change: (1) the names of 2.3 compile through `arrow::ipc`; (2) a sound key of each kind reads back right; (3) no panic and no unbounded memory on: a cut at every length, each byte changed, random bytes, deep nesting, unknown type numbers, a type number without its type, a field without a name, a message without a field list, a message at an odd address, the largest allowed size; (4) for a bare INT64 and a bare INT32, `parquet_schema` gives NULL in `converted_type` and `logical_type`, not an empty text; (5) in a release build, the time of the worst message of 1,048,576 encoded bytes that the probe can build: many fields that share one long name, and many that share one deep child | 30 minutes; log at most 1 MB; the first panic; one message over one second |
```

**A14** — 2.8, the order. NOT BLOCKING
OLD
```
**Order.** The two geo keys, then dates step 1, then step 2, then this one: one piece at a time under `protocol/`.
```
NEW
```
**Order.** The two geo keys, then dates step 1, then step 2, then this one: one piece at a time under `protocol/`. The covering fix (pull request 474) takes a literal too, and the piece on a condition in the file's own spelling also edits `kernel/src/skp.rs`. This piece does not start while either is at work there, and it takes main in after whichever lands before it.
```

**A15** — section 8, item 9. NOT BLOCKING
OLD
```
9. `unwrap`, `expect` or unchecked indexing on bytes of the file.
```
NEW
```
9. `unwrap`, `expect` or unchecked indexing on bytes of the file.
10. The message read without the verifier (`root_as_message_unchecked`), or through a conversion of `arrow::ipc::convert`.
11. A unit said where one condition of 2.2 fails.
```

**A16** — 2.9, item 112. NOT BLOCKING
OLD
```
**Item 112,** also the advisor's wording: the last sentence of its third paragraph says that the app does not say what dates or times held as text or whole numbers are. It stays true for text and for a whole number without a usable note. Its source comment gains a pointer to item 111.
```
NEW
```
**Item 112,** also the advisor's wording: two sentences of its third paragraph become partly untrue. One says that a whole number says neither its unit nor the day it counts from; that stays true unless the program that writes the file again also leaves a usable note. The last one says that the app does not say what dates or times held as text or whole numbers are; it stays true for text and for a whole number without a usable note. Its source comment gains a pointer to item 111.
```

## For the advisor, in one place
1. The strings: "the file says: …" in place of "in the file: …", and "a date and time" in place of "a timestamp" (topic 7).
2. The whole field list must fit (points 2 and 3 as the author has them).
3. A6 and A13 stop the piece at one second for the worst message. That number is my choice; no run stands behind it.
4. Whether the look for a second writer moves to H0. I advise yes: it tells how common the case is before the money is spent.
5. Three additions for item 111's fence and one more sentence in item 112 (topic 7).
6. The place of the covering fix and of the own-spelling piece in the order (A14).

## Files read
- **The inputs:** the form; `points.md`.
- **In `src`:** flatbuffers `verifier.rs`, `get_root.rs`, `vector.rs`, `table.rs`, `vtable.rs`, `primitives.rs`, `endian_scalar.rs`; arrow-ipc `lib.rs`, `gen/mod.rs`, and in part `gen/Message.rs`, `gen/Schema.rs`, `convert.rs`.
- **On main, whole:** docs/01, 02, 09; rulings -11, -15, -16, -19; the message of 2026-12-17; the architect's paper; both tester reports; the forms of dates steps 1 and 2; `fileName.ts`; `fieldCompletion.ts`; `capabilities/default.json`; `engine/Cargo.toml`.
- **On main, in part or by search:** docs/04, 05, 10; ADR-004, 016, 017, 019, 020, 023, 034; AUTONOMY §21a to §21c; the two-geo-keys form; KNOWN-LIMITATIONS items 111 and 112; `SKP-V0.md`; `engine/src/dataset.rs`; `kernel/src/skp.rs`; `commands.rs`; `App.tsx`; `FeatureTab.tsx`; `TableTab.tsx`; `TableGrid.tsx`; `CommandBar.tsx`; `StylePanel.tsx`; `IdentityDeclarationForm.tsx`; the root `Cargo.toml` and `Cargo.lock`.

Folders searched: `D:/wt/read-main-590c2e34` and `D:/wt-data/types-form-1224`.

## Not read
The sources of arrow itself, parquet and DuckDB; the kernel's publish path; the five describe fixtures and `protocol/skp/tests/fixtures.rs`; ADR-021 and ADR-034 as wholes; the code of the two-geo-keys branch, which is not merged; the reviewer's report, as ordered.

## Departures
- I have no tool that computes a hash, so the form's sha256 is the brief's and I did not check it.
- Some prints were long (whole reports, whole source files) and were not narrowed first.
- My context was summarised once during the run. The findings on the flatbuffers and arrow-ipc sources come from my notes of that reading; afterwards I looked again only at the verifier's limits and at the dictionary code in `convert.rs`.

No call was refused.

---

*Filed by the custodian as it arrived, (29043 bytes, sha256 83b97421954b32d69b99eb5916fb5d0e241649361594aca68176040e54112965). The form it read is the draft of lead-data as filed, cut from between its two lines of dashes; its size and hash are as the report has them. Its sixteen pairs wait for the reviewer's report and go to the advisor in one list with it.*
