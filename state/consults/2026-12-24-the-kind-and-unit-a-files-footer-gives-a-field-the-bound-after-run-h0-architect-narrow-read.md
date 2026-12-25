NARROW READ, THE BOUND AFTER H0: the bound of 2.2 b holds alone: no; my choice: both levers, at 1,048,576 bytes of key text (unchanged) and `max_apparent_size` 16,777,216 (2^24); tests changed yes (one new, none altered); mutations changed yes (one new, none altered)

Read at main a0dc4da8, by reading alone. ADV-2026-12-24-69 is taken in: both levers are open. **Verdict: PASS WITH NOTES on this course.** No code before the second run and the amendment. "Source" is a reading, "arithmetic" is mine, "run" is what only a run can show.

**1. The slow shape: the arithmetic is right for this shape.**
- Source: `Vector<ForwardsUOffset<T>>::run_verifier` goes to the target of every entry and remembers no visit. `&str::run_verifier` calls `from_utf8` on the whole string each time.
- Arithmetic: 4N + L = D gives at most D²/16, at L = D/2.
- `Verifier::range_in_buffer` adds the size and compares it before the bytes are read. A refused key therefore costs no more than the limit too.
- My count from the source for H0's shape is 61 + N(64 + L). For its two lengths that gives 2,136,995,261 and 2,136,987,111, exactly H0's measured counts. So the counting rules below are read correctly.
- H0's worst cost is 3,084 ms / 2,136,987,111 = 1.44 ns per counted byte.

**2. Another shape: the custodian is right, and there is a worse one.**
- **Two levels.** 4N + 4M + L = D gives D³/432 for a child's name. It gives D³/216 for metadata, because key and value may be one string that is checked twice (`KeyValue::run_verifier`). At 16,384 bytes of text D is about 12,280, and 2^31 is reached inside 1,000,000 tables. By my arithmetic about 13,600 bytes of text suffice for names, and fewer for metadata.
- **Many levels are worse.** Four levels of ten shared children, then a metadata list of 98 entries on one key and value, make 980,000 visits and 991,112 tables. At 42 + 2L counted bytes each, L = 1,075 reaches 2^31. That is **a key text of about 2,500 bytes**, and by H0's rate about three seconds. Run: not shown.
- **Metadata of schema, field and message:** the same `KeyValue`. All use one `Verifier`, so their counts add up.
- **Dictionary encoding, nested unions:** a fixed number of tables for each field; a time zone is one string. All are weaker than metadata.
- **Features, `typeIds`, other vectors of scalars:** counted whole, never walked. They only bring the refusal sooner.
- **Other header kinds** are verified before the reader knows the kind, by the same counter. `Tensor` and `SparseTensor` were not in my folder, so the run holds one.
- **Width of character:** H0 tried equal characters only. A random mix of widths may cost more per byte, because the branches cannot be predicted. Run.

**3. The first lever: no bound does it alone.**
- By the shape above and H0's rates, one second is already reached at about 1,400 bytes of text. That holds fewer than 20 short columns.
- Honest cost, from H0's 160 to 176 bytes for one column (120 to 132 decoded, 8 of them prefix). The layout is arithmetic; that the writer shares vtables and writes an empty `children` list is from recollection.

| Column | Text bytes |
|---|---|
| the first one | 160 to 176 |
| each more, name of 8 characters | 64 to 80 |
| each more, name of 64 characters | 140 to 155 |
| nested type | the same again for each child |
| field with one short metadata entry | about 75 more |
| field with long metadata | four thirds of its length more |

- So 1,048,576 bytes hold about 13,000 short or 6,700 long names; 16,384 would hold about 200 or 100. Metadata of the whole schema comes on top, and some writers put a long text there (recollection).
- Lowering the bound costs honest files and closes nothing. It stays, because it holds the base64 step and the memory.

**4. The second lever: it cuts every shape of questions 1 and 2.**

*What escapes the count* (source):
- the comparison for slots beyond a short vtable, the match on an unknown union type, the look at the closing zero byte, the alignment test, and the trace of an error (at most the depth, once). Each is a fixed amount for each counted table or string;
- the table count itself is tested after the vtable was counted;
- outside the verifier: base64, linear in the text; and the walk, one step for each file column, after the counts were compared.

No work that grows is uncounted. A table can count as few as 14 bytes, so small tables are held by `max_tables`: 0.13 s at worst in H0.

*What an honest message costs in apparent size* (source):

| Part | Counted |
|---|---|
| table | 4 + 2 + vtable length + 2 for each known slot inside it, then its scalars and 4 for each offset |
| string | 4 + length |
| vector of offsets | 4 + 8 for each entry |
| vector of scalars | 4 + its size |

- If only vtables are shared, the worst case is an empty field table: 46 counted for 8 bytes, 5.75 times. An ordinary short field is about 1.9 times.
- The longest message inside the bound is 786,424 bytes, so its ceiling is 4,521,938. **16,777,216 is 3.7 times that.**
- A fixed figure is better than one tied to the length: it is one constant, and it leaves small keys free to share.
- Time, arithmetic: 2^24 at 1.44 ns is 24 ms, plus 0.13 s for tables. At 5 ns a byte it would be 84 ms plus the same.
- **What is lost:** a file whose writer shares long strings among very many fields, for example one text of 3,000 bytes used by 5,600 fields. No column of it gets a unit. I know of no such writer (recollection).

*`max_tables` and `max_depth`:* leave both. Tables cost 0.13 s at most, and a lower depth would cost honest nested files.

*The way of setting it:* sound.
- It is safe Rust. The first call, on an empty slice, ends in `RangeOutOfBounds` at `get_uoffset`, without a panic. H0 compiled it.
- It ties the engine to a public field name of a type in arrow-ipc's own public signature. A change there is a compile error, never silent. A changed way of counting falls under section 5's invalidators, which name both crates.
- I see no plainer way. The two arrow-ipc sources re-export nothing of `flatbuffers`, and a generic helper would only hide the same inference.

*The terms of ADV-2026-12-24-69 item 2:*
- **No new direct dependency, and no change in a Cargo file or the lockfile: holds.** Section 2.3's rule stands.
- **Read through the verifier and never without it: holds.** `root_as_message_with_opts` calls `root_with_opts`, which runs the same verifier before `root_unchecked`. Only the limit differs.
- **A refused key gives no unit to any column, and never refuses, delays or crashes an open: holds by reading.** The error becomes "nothing" under 2.2 c. The delay is inside the figures above; the run must show it.

*Section 8:* items 1, 9 and 10 stand as written. One item is added, because plain `root_as_message` would bring the old limit back.

*Posture:* (a) docs/09: changes nothing. (b) ADR-019 and ADR-020: changes nothing. (c) Page calls: changes nothing.

**5. My choice: both levers, the first unchanged.** Texts for the one amendment:

> **2.2 b.** Unchanged: at most 1,048,576 bytes.
>
> **2.2 c** reads: it is strict base64 of one schema message that passes the library's verifier under the limit of 2.3 step 4. *What it stops:* a malformed key, one with no value, or one that points to the same part so often that checking it would take long.
>
> **2.3 step 4,** in place of `arrow::ipc::root_as_message`: `arrow::ipc::root_as_message_with_opts`, with the library's default options and `max_apparent_size` set to 16,777,216. The options are made with `Default::default()`; one call on an empty slice fixes their type, so no crate is named. The limits on tables (1,000,000) and depth (64) stay the library's own.
>
> **2.3, "What the verifier allows",** gains: The verifier counts every byte each time it visits it, before it reads it. A message that shares nothing but vtables counts at most 5.75 times its length, so at most 4,521,938 inside 2.2 b, and passes. A message over 16,777,216 gives no unit to any column.
>
> **7, declared values:** bound of the encoded key, 1,048,576 bytes; limit of apparent size, 16,777,216 bytes. Estimates and ceilings are unchanged.
>
> **8, item 12:** The message read by `arrow::ipc::root_as_message`, or with a limit of apparent size other than 2.3's.
>
> **What a file loses.** Above either limit no column gets a kind or a unit, and the file opens and reads as it does today. Above the first: a key text over 1,048,576 bytes, about 13,000 columns with short names, fewer with long names or metadata. Above the second: a key that points to the same long text a great many times.

For the later fence of item 111: it names the first limit with its figure, and the second in plain words.

**6. Tests and mutations: the change adds one test and one mutation, and alters none that stand.** So the reviewer reads the amendment.
- **E12** `a_key_that_points_to_one_part_too_often_tells_nothing`, in `engine/tests/kind_in_file.rs`, through `Dataset::open`.
  - Two files with the same columns, kinds among them. Each key is a sound one with 1,000 short schema metadata entries and one long value. The test then sets each entry's offset in the vector to the long entry. The offsets are forward ones, so no message builder and no new crate are needed.
  - Value of 10,000 ASCII bytes, about 10 million counted: every kind is told. Value of 20,000, about 20 million: the file opens, all `None`, rows as without a key.
  - Control inside the test: `root_as_message` accepts both messages, so only the limit parts them.
- **M27:** the line that sets `max_apparent_size` is removed. The second file is then told its kinds, and E12 turns red.
- No test rests on a clock. E5 and M6 still work: a sound key just over the bound counts about one million, far below the new limit. About 60 lines more, inside section 7's ceilings.

**7. The second run: every shape at the chosen limits, in a release build, seven runs each.** A = 16,777,216, T = 1,000,000, m = 786,424. Every shape with a string runs with characters of 1, 2, 3 and 4 bytes, and with a random mix of widths from a printed seed.

| | Shape | Rule |
|---|---|---|
| S0 | the ten shapes of H0 | as they were |
| S1 | many fields, one name | L = m/2; N = floor((A − 61)/(64 + L)), which passes; and N = m/8, which is refused |
| S2 | two levels, `children` | L = 12, 240, 4,080, 65,520; N = M = floor(√(0.99·A/(30 + L))); again with N and M 5% larger |
| S3 | two levels, the field's own metadata, key and value one string | the same L; N = M = floor(√(0.99·A/(42 + 2L))); again 5% larger |
| S4 | four levels of ten, then 98 metadata entries | L = 1,077. **Control:** also at the library's default limit |
| S5 | most tables | two levels, leaf fields with a vtable length of 0; once just under T, once over |
| S6 | most strings | S3 with one character |
| S7 | everything at once | message, schema and field metadata and the time zone all on one string; just under A |
| S8 | another header kind | a tensor whose dimensions share one name; just under A |
| H1 | honest, by the arrow writer | one key of each of the eight kinds |
| H2 | honest, near the bound | the most columns with 8-character names whose key fits 1,048,576 bytes, kinds among them; and one with 64-character names and metadata on each field |

Report the apparent size and tables reached, and for H1 and H2 the multiple of the message's length.

**The piece stops again** if:
- any run of the whole reader takes over one second. The S4 control is excepted: it is expected near three seconds, and it shows that the lever is needed;
- H1 or H2 is refused or misread, or one counts more than 5.75 times its length;
- a panic occurs, or memory grows other than with the input.

If S4's control stays under one second, my reading of question 2 is wrong and the report says so.

**8. The correction: the form has no false sentence on this case; it is silent.** The case is named only as an input in row H0, which stands in section 6, not section 5. The place is **section 2.3 step 4**, where the form says (verbatim) "An unlisted value gives nothing." A reader takes that as one field's nothing. Beside it:

> A type number without its type, or a type without its number, makes the verifier refuse the whole message, so no column of that file gets a unit. A type number that the library does not know, with its type, gives nothing for that field alone.

(Source: `TableVerifier::visit_union`, and the last arm of the union in `Field::run_verifier`.)

**What else H0 shows otherwise:**
- **Defaults: the lead is right.** The form does not say it. Beside the same step:

> A unit or width that the key leaves out is read by the schema's default: millisecond for a duration, a date and a time of day, second for a timestamp, 32 bits for a time of day. The library's accessors do this.

(Source: `Duration::unit`, `Date::unit`, `Time::unit`, `Time::bitWidth`, `Timestamp::unit`.) E1 already covers it through the writer's own keys. No test changes.
- **Section 5** predicts (verbatim) "H0 passes." It did not. The amendment records the prediction as failed.

REPORT PATH: state/consults/2026-12-24-the-kind-and-unit-a-files-footer-gives-a-field-the-bound-after-run-h0-architect-narrow-read.md

No call was refused.

---

*Filed by the custodian as it arrived, (13245 bytes, sha256 04461e582777c6b2e06f71075b015fa0e5919c48b21f36e9b99e5ba74ce7fac5). It read ADV-2026-12-24-69 while it worked.*
