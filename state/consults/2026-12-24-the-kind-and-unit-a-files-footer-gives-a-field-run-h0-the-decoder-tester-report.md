H0, THE SCHEMA KEY'S DECODER: STOP — names compile yes; kinds read right 8 of 8; inputs tried 208,797 asked (608,797 with my 400,000 extras), panics 0; memory grows other than with the input no; marks of a bare whole number NULL; worst message 3.003 s max of 7 whole-reader runs (median 2.604 s), that is 3.0 times one second, over the limit (multi-byte UTF-8 name, 3-byte characters); second writer none; the instrument sees a panic yes

**Top of report.** One finding stops the piece. No panic of the library and no message over the size limit occurred. The stop is the form's own rule in 2.3 and row H0: a message inside the 1,048,576-byte bound that takes longer than one second in a release build. Messages of this shape take between 1.59 s and 3.08 s here. This is a safety limit and no claim of speed. The build is release (optimized + debuginfo). The machine is shared and was held under `hold shared` (the hold script printed an "also=" holder each time).

**Model.** I observe myself as Sonnet 5.5 (claude-sonnet-5-5). No model override and no context handoff. No usage figures at hand.

**Four failure classes, as they apply to this harness.**
- Interface the product exposes: the probe's reader is my own code written to 2.3. It calls only the public names the form names, through `arrow::ipc`, and `parquet_schema` through `duckdb::Connection::open_in_memory()` as `engine/tests/covering_names_missing_column.rs` does. Files come from `parquet::arrow::ArrowWriter`, the product's writer. The product's own piece does not exist yet.
- Claims point to results: every figure below is in a log named in the command list. No results file was written.
- Operator-facing lines: the probe prints what was measured at this commit (07860fe9).
- Reaches its assertion: each case asserts after its setup. Case 7 shows the instrument can see a panic.

**Setup.** HEAD was 07860fe936e7cb0fbf2bc6988612a9e394becf56 and status was empty at the start. At the end status shows only `?? engine/tests/schema_key_probe.rs`. The lockfile versions I read: arrow 58.4.0, arrow-ipc 58.4.0, flatbuffers 25.12.19, parquet 58.4.0, arrow-schema 58.4.0. Sources read, in cargo's registry folder only: arrow-ipc gen/Message.rs and gen/Schema.rs, flatbuffers verifier.rs, vector.rs and get_root.rs, and parquet arrow/schema/mod.rs, plus arrow's lib.rs for the `ipc` re-export.

**Case 1, names compile: yes.** Used and compiled through `arrow::ipc`: root_as_message, header_as_schema, fields, name, dictionary, type_type, type_as_duration, type_as_timestamp, type_as_date, type_as_time, unit, bitWidth, Vector::iter, and root_as_message_with_opts for case 5. No crate beyond arrow, parquet and duckdb is named. One trick in case 5: `flatbuffers` is not a direct dependency of the engine, so I could not name `VerifierOptions`. I built it with `Default::default()` and fixed its type by a first call to `root_as_message_with_opts`. This is instrument only; the piece would not do it.

**Case 2, kinds read back right: 8 of 8.**
- Each kind was written by ArrowWriter into its own small Parquet file and read back from the footer: Duration s, ms, us, ns, Timestamp(s) with no zone, Timestamp(s) with UTC, Date64 and Time32(s). Each key was 160 to 176 bytes.
- Beside them: Timestamp(s) with "+01:00" reads as the Timestamp(s) kind, as 2.1 says a zone other than UTC does. Timestamp(ms, UTC) gives nothing, a dictionary over Duration(s) gives nothing, plain Int64 gives nothing, plain Int32 gives nothing.
- All 13 columns in one file with names compared: all read right.
- A name changed by one byte gives nothing at all, and a wrong field count gives nothing at all.
- Ambiguity in the brief: "a zone" beside the kinds could mean either the +01:00 or the Timestamp(ms, UTC) case. I ran both.
- The Arrow writer elides default values. Duration ms and Date64 have no unit slot in the key. A Duration with no unit slot reads as ms, and a Date with no unit slot reads as Date64 (the Arrow schema's defaults). The piece must read those defaults as I did. A Time with no unit also defaults to ms and so gives nothing.
- Footer columns for the eight files: INT64 for seven and INT32 for Time32, with converted NONE and logical None in the parquet crate's descriptor.
- This differs from the form's 2.1 table in one place worth a look. 2.1 says Date64 and Timestamp(s) are stored bare, and this run shows the same, so no difference there.

**Case 3, no panic, 0 panics in every family.** Each input went through `catch_unwind` with a panic hook that captures the text. No panic text was ever recorded except the planted one in case 7. Each input went through both layers, the decoded bytes and the base64 text, and the two always agreed. The counts below are inputs (each run through both layers).
- Cut at every length of a 656-byte sound message: 657 inputs, 1 read.
- Each byte to 0, to 255, and one bit in turn: 6,560 inputs, 2,687 read as something (still no panic).
- Random bytes, 200,000 inputs of 1 to 4,096 bytes, seed 0x5eed0001c0ffee01 (printed): 0 read.
- Extras beyond the brief, 200,000 each: a valid prefix with a random body (0 read), and the sound message with 1 to 4 random bytes changed (22,492 read).
- Crafted, 1,563 inputs:
  - Deep nesting, by chain length: lengths 1, 30, 60, 61 and 62 verify, and 63, 64, 65, 70, 200 and 5,000 are rejected.
  - Type numbers 0 to 255 against 5 bodies each: only 8, 9, 10 and 18 ever read.
  - A type number without its type (18, 10, 8, 9): the verifier rejects the whole message, so the answer is nothing for the whole key and not a nothing for the one field. That is stricter than the form's wording.
  - Unknown units and widths: nothing for the field.
  - A field without a name: nothing for the field, and nothing at all when names are compared, even against "".
  - A message without a field list: nothing. An empty list: reads as an empty vector.
  - Header types 0 to 255 other than Schema: 0 of 255 read.
  - The no-continuation form of the prefix reads right.
- Eight addresses (mod 8 = 0 to 7): all read right.
- Prefixes: a negative length, the most negative, a negative with no marker, 0x7FFFFFFF, 0xFFFFFFFF, one byte too many in the length, a length one short and a length of 0 all give nothing. One byte too many in the buffer reads right (10 fields).
- Largest size, 1,048,576 bytes of key text (786,432 decoded), sound: reads right (8 fields), and the reader held 786,440 bytes at once (three quarters of the text is 786,432). One byte over gives nothing and held 0. The next whole text, 4 over, gives nothing and held 0. A 4 MiB text gives nothing and held 0.
- Memory, "held" meaning the most bytes held at one time above the start:
  - The most held above three quarters of the key text, over every family, is 320 bytes. That is a constant from verifier error traces.
  - Held over text length stays at 0.75 for the large inputs. The one larger ratio (2.75) is small inputs with the fixed 320 bytes.
  - So memory grows only with the input. In case 5 the pass shapes held 794,582 bytes (786,432 plus 8,150 for the result), and the failing shapes held 786,432.

**Case 4, marks.** Run through DuckDB's `parquet_schema`: bare INT64 gives converted_type NULL and logical_type NULL, and bare INT32 gives NULL and NULL. These are real NULLs, not empty text; the Rust type was Option<String> and both were None. The Date32 control gives converted "DATE" and logical "DateType()". The eight kind files all give NULL and NULL too. The schema root row has the name arrow_schema and 3 children.

**Case 5, the worst time, release.** Each message is exactly 786,424 message bytes. With the 8-byte prefix that is 786,432 decoded and a key text of exactly 1,048,576 bytes. I read "1,048,576 encoded bytes" as the base64 text length that 2.2 b bounds. "Reader whole" is base64 decode plus verify plus walk. Seven runs each, all figures in ms (from `w-04-release.log`).

The three slowest shapes:
1. **c3, 8,150 fields all sharing one Field table, whose name is 262,143 bytes of 3-byte UTF-8 (U+20AC).**
   - Verifier alone: 2897.208, 3084.101, 2947.926, 2292.368, 2834.648, 2631.459, 2509.379. Median 2834.648, max 3084.101.
   - Reader whole: 2550.508, 3003.188, 2604.143, 2524.406, 2675.396, 2559.0, 2801.178. Median 2604.143, max 3003.188.
   - Counts reached: tables 16,302, apparent size 2,136,987,111 of 2,147,483,648, depth 4 of 64.
2. **c2, the same with 2-byte characters (U+00E9, 262,144 bytes).**
   - Verifier alone: 1816.543, 2385.453, 1857.088, 1892.346, 2796.86, 2069.575, 1877.312. Median 1892.346, max 2796.86.
   - Reader whole: 2102.054, 2016.871, 2480.906, 2376.501, 2453.357, 2191.902, 2105.049. Median 2191.902, max 2480.906.
   - Counts reached: tables 16,302, apparent 2,136,995,261, depth 4.
3. **c4, the same with 4-byte characters (U+1F600, 262,144 bytes).**
   - Verifier alone: 2177.82, 1870.752, 1948.365, 1640.435, 1591.31, 1821.11, 2550.428. Median 1870.752, max 2550.428.
   - Reader whole: 2426.247, 1932.203, 2038.672, 1588.366, 1668.92, 1963.118, 1670.191. Median 1932.203, max 2426.247.
   - Counts reached: the same as c2.

Why they are slow: the verifier validates each visit of a shared string with `from_utf8` and counts its length against the 2^31-byte apparent-size limit. The message reaches about 2.14e9 of the 2.147e9 limit, so it does nearly the full apparent-size work. For non-ASCII names that costs seconds, where an ASCII name of the same length costs about 77 ms.

The other shapes, all well under one second (each row gives the reader-whole max over 7 runs, with the verifier's stopping count):
- a_pass, ASCII name of 262,144 bytes, 8,150 fields: median 78.303, max 95.264 (verifier alone 74.87 to 85.956). Counts reached: tables 16,302, apparent 2,136,995,261, depth 4.
- a_fail, ASCII name of 393,216 bytes, 98,000 fields: max 92.406. The verifier stopped at ApparentSizeTooLarge.
- b1, 190,000 fields sharing a 60-deep chain, bare: max 123.491. The verifier stopped at TooManyTables (the 1,000,000 limit).
- b1 with names and types: max 113.809. Stopped at TooManyTables.
- b2, fan-out 2 at depth 40 with names and types: max 95.673. Stopped at TooManyTables.
- b3, the same bare: max 100.778. Stopped at TooManyTables.
- b4, 3-deep chain with 190,000 fields: max 88.506. Passes with tables 570,002, apparent 24,510,061, depth 5, and reads 190,000 fields with no kinds.
- A raw 1,048,576-byte message (beyond the bound), 130,000 fields, name of 262,144 ASCII bytes: verifier alone 84.655 to 88.956.

Stops at the limit mean the count reached equals the limit named.

**Case 6, a second writer: none.**
- Where I looked: `Cargo.lock` and `frontends/shell/src-tauri/Cargo.lock` carry only parquet (arrow-rs), duckdb and libduckdb-sys as Parquet writers. The `spikes` lockfiles add only parquet. No package-lock file names a Parquet library. <the list of what the laptop has installed is withheld here>
- The project's bundled DuckDB's `COPY … (FORMAT PARQUET)` writes no ARROW:schema key. Its footer keys are empty.
- I used no program to write a file other than the ones above, so none is named. The limit stays disclosed.

**Case 7, the mutation: the instrument sees a panic: yes.** A reader variant using `fields.get(fields.len())` was reported as a panic with the text "panicked at …flatbuffers-25.12.19\src\vector.rs:96:9: assertion failed: idx < self.len()". A loop `0..=len` with `get` was counted as 1 panic.

**Claims of section 2.3 on the library.**
- The verifier's defaults (depth 64, 1,000,000 tables, 2^31 apparent size): confirmed, from the source and by the bisection counts above. An independent line: the chain is rejected from length 63, which matches depth 64 once the Message and Schema tables are counted.
- "A message may point to one part many times, so a key inside the bound can cost more time than its length suggests, up to those limits": confirmed.
- "It costs no more memory": confirmed (see case 3 memory).
- "The fields are walked by the vector's iterator, never by `get`, which asserts its index": confirmed, with the mutation in case 7.
- "The verifier counts alignment from the start of the slice, and numbers are read byte by byte": confirmed by the eight-address test.
- A message without a field list gives nothing: confirmed, and my reader never calls the panicking arrow-ipc conversion paths. The `get_data_type` and `fb_to_schema` panics are not tested, since I did not call them.
- "Strict base64, one buffer at most three quarters of the input": confirmed for my reader.
- Bound before allocation: confirmed (held 0 for over-bound inputs).
- That a message inside the bound takes under one second: NOT confirmed (see the top).

**Findings and departures.**
1. **STOP.** Messages inside the bound take 1.59 s to 3.08 s in release when a shared multi-byte name makes the verifier do 2^31 bytes of UTF-8 validation. Any fix is the architect's call. I did not design one. Possible levers I did not test: lowering the bound, or a verifier option set by the piece, which would need naming `flatbuffers` or another route.
2. Instrument faults I corrected, which are not findings about the library:
   - Round 1: my `deep` builder wrote a type_type slot of NONE, which the verifier rejects as InconsistentUnion. I now omit the slot.
   - Round 2: my assertion expected a field-level None for "a type number without its type", but the verifier rejects the whole message. I now accept either and print the outcome. That is the finding in case 3.
   - Rounds used: 2 of 4.
3. I added a panic hook that also prints to stderr. It only surfaced the one assertion text.
4. Extras beyond the brief: the 400,000 inputs in two further families, and the 8-field-kind footer-mark prints.
5. The probe file shows about 2x the line numbers one would expect from its content (a blank-line effect of the Write tool). This is cosmetic.

**Commands, exit codes, logs.** All in `D:/wt-data/types-h0-1224/w/`. Each is a shared hold, floor check, run, floor check, release.
- m-01, w-01-debug.log: `cargo test --locked -p spatial-engine --features fixture --test schema_key_probe -- --nocapture --test-threads=1 --skip c5_worst_time` (first build 9 m 07 s). rc=101: c3d failed on my instrument fault (1).
- m-02, w-02-c3d.log: the same with `c3d_crafted` only. rc=101: the second instrument fault.
- m-03, w-03-debug.log: the same as m-01 after the corrections. rc=0, 11 passed, 0 failed, 111.84 s.
- m-04, w-04-release.log: `cargo test --locked --release … c5_worst_time` (build 11 m 41 s, test 513.26 s). rc=0.
- The command prefix is the PREFIX of the brief: TMP/TEMP and the build folder under D:/wt-data and D:/wt-targets, CARGO_BUILD_JOBS=16, RUST_TEST_THREADS=16. Every build/test hold line used `timeout`.
- Log sizes by `stat -c %s`: 12,517, 1,359, 7,600 and 13,678 bytes, all under 1 MB.
- Hold lines: the hold script printed "MACHINE_WAITING shared: turn of SpatialIDE held by pid 58740 …" for the first hold, then `MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF` and `MACHINE_RELEASED` each time. Exit codes 96 to 99 never appeared.
- Floor checks: every run printed "/c above floor" and "/d above floor" before and after. The final floor check after the last run, and the one at the end, also printed both lines (exit 0).

**Probe.** `D:/wt/types-h0-1224/engine/tests/schema_key_probe.rs`, 50,522 bytes, sha256 c1f12fad18d3ce71f1fc2d2cb5307039aa3eac69f41f24fc57be6e707b9d7902. It is larger than 40,000 characters, so it is named and not pasted. It is untracked and unstaged; no other file changed.

**Kept in place.** The probe, the build folder `D:/wt-targets/types-h0-1224`, and the files in `D:/wt-data/types-h0-1224/files/`: c2_*.parquet (13 single-column files, plus c2_all.parquet), c4_marks.parquet and c6_duckdb_interval.parquet. I did not compute their hashes, as none was asked for. Scripts are in `D:/wt-data/types-h0-1224/w/`.

REPORT PATH: state/consults/2026-12-24-the-kind-and-unit-a-files-footer-gives-a-field-run-h0-the-decoder-tester-report.md

No call was refused.

---

The custodian's note, not the tester's words: filed as it arrived, (16030 bytes, sha256 71bd0d3ecf62dd49c6bc002827af430b5d240d69a70229075d1fd4aefd8007e2), but for one span. Under case 6 the tester listed programs that the laptop has or lacks; that list is withheld (ADV-2026-12-18-16), and by it no other program that writes a Parquet file was found. The probe's bytes and sha256 are checked and equal the report's. The stop went to the advisor by message.
