DATES AND TIMES, RUNS 1 TO 5: DONE; bare whole numbers the app would show today timestamp in seconds (with and without a zone), 64-bit date, time in seconds (all from the Arrow writer; the old 96-bit timestamp is not one); digits lost zoned timestamp in ns, time of day in ns (and the 96-bit timestamp, ns to µs); rows wrong under a filter over extremes 0 of 136 comparisons; writers differ in 3 kinds; date literals accepted beyond year-month-day 7; Z: zero bytes reaches the decoder; empty shapes that stop a stream 11 of 11; a filter keeps them out 11 of 11

Model: I observe myself as Sonnet 5.5 (claude-sonnet-5-5). No override, no context handoff. No usage figures at hand.

Before handing a measurement to a gate, the four failure classes as they apply to this harness:
1. The interface the product exposes. Where a kind is projectable, I called the engine's own path (resolve_projection, stream_projected_with_cancel, AdmittedPredicate::admit, Dataset::open, stream_with_cancel) and the "app stream" lines come from it. Where the app refuses a kind, the batch comes from the bundled database directly (same connection configuration as the engine, via spatial_engine::fixture::configured_connection), and every figure says which one answered. The shell is not touched (run 6 is not made).
2. Every result claim points to a table or log that exists. They are the logs under D:/wt-data/dates-run-1224/w and the manifests named below.
3. Every operator-facing line describes this commit. HEAD is 714fcac7bea1bac86d4b4c5044a6262ca11953dd with an empty status before I began; the two probes are the only untracked files after.
4. Every measurement reaches its assertion. Each test asserts only its own instrument (file written; constants back from the Parquet pages for the lost-digit, extremes and filter files; the control delivers ids 0 to 9). All 7 tests passed in every final run. Answers of the engine or database are printed only. One caveat is stated under run 3b.

Binding ruling: ADV-2026-12-24-16 at D:/wt-data/dates-run-1224/a/ADV-2026-12-24-16.md, 4708 bytes, sha256 294289d3c1312d76490d8104d4492b92953c378660859754f2109023d52a6228, matches. I read it whole. The lead-data draft's sha256 4b3f3e5e1cf157cf03a09d66d07b47125a5d603f93f7c9f3c1e43b469511afdf matches.

Item 2 of the ruling asks that a bare whole number shown today comes to the advisor by itself, at once. It is in the first line. Run 4 shows it.

---------------------------------------------------------------
RUN 4 (first, because of that ruling). Source: the engine's own path for the open and the stream, the database for the batch. The same table is in w-03-run.log and w-04-run.log.

| kind (writer) | footer physical / converted / logical | open reports | projectable | what the stream delivers |
|---|---|---|---|---|
| timestamp seconds, no zone (arrow-rs) | INT64 / none / none | Int64 | true | Int64 1710506096, -14182940 |
| timestamp seconds, zone UTC (arrow-rs) | INT64 / none / none | Int64 | true | the same numbers, Int64 |
| 64-bit date (arrow-rs) | INT64 / none / none | Int64 | true | Int64 1710460800000, -14256000000 (milliseconds) |
| time seconds (arrow-rs) | INT32 / none / none | Int32 | true | Int32 45296, 73060 |
| time ms (arrow-rs, extra) | INT32 / TIME_MILLIS / Time ms | Time64(µs) | false | refused; values equal the written ones |
| 96-bit timestamp (parquet low-level writer) | INT96 / none / none | Timestamp(µs) | false | refused; batch 1710506096123456 against the written ...123456789 |

All four bare kinds are accepted by the open, pass the projection check, and the stream hands the stored number on as a plain integer with no unit and no mark. The ARROW:schema key in those files names Timestamp(s), Date64 and Time32(s), and the open does not use it. The arrow-rs writer stores the 64-bit date as INT64 milliseconds, not as a 32-bit date. This is for the arrow-rs writer used here; pyarrow was not available and was not run. Also: `"c" IS NOT NULL` is admitted on these columns.

What it does not show: how the shell displays them. Run 6 is not made.

---------------------------------------------------------------
RUN 1, a second writer (bundled database COPY, 8 kinds, 3 rows each: 2024-03-15 12:34:56.123456789, 1969-07-20 20:17:40.123456789, NULL). Database answered the batch; the app's own path is refused for all of them except where noted.

| kind | database COPY footer | Arrow writer footer | open reports (both) | value equals the written one |
|---|---|---|---|---|
| date | INT32 / DATE / logical none | INT32 / DATE / logical Date | Date32 | both EQUAL |
| time µs | INT64 / TIME_MICROS / Time µs | same | Time64(µs) | both EQUAL |
| timestamp s | INT64 / TIMESTAMP_MICROS / Timestamp µs | INT64 / none / none | database file: Timestamp(µs); Arrow file: Int64 | database file EQUAL; Arrow file DIFFERENT (bare seconds) |
| timestamp ms | INT64 / TIMESTAMP_MILLIS | same | Timestamp(µs) | both EQUAL |
| timestamp µs | INT64 / TIMESTAMP_MICROS | same | Timestamp(µs) | both EQUAL |
| timestamp ns | INT64 / none / Timestamp ns | same | Timestamp(ns) | both EQUAL |
| zoned timestamp µs | INT64 / TIMESTAMP_MICROS / adjusted-to-UTC | same | Timestamp(µs, "UTC") | both EQUAL |
| interval (1 month 2 days 3 h; 2 months 3 days 1 h) | FIXED_LEN_BYTE_ARRAY / INTERVAL / none | not written: "NYI: Attempting to write an Arrow interval type MonthDayNano to parquet that is not yet implemented" | Interval(MonthDayNano) | database file EQUAL |

Writers differ in 3 kinds: date (only the logical annotation: absent from the database's file, present in the Arrow one; physical, converted, open and values the same), timestamp in seconds (all three: footer, open, value), interval (only the database writes it). The database refused a negative interval on write: "IO Error: Parquet files do not support negative intervals".
It shows that every kind except seconds reaches the open with the same type from either writer. It does not show a pyarrow file.

---------------------------------------------------------------
RUN 2, lost digits (Arrow writer; stored read from the pages; batch from the database). Verdicts are printed from the comparison of the number in the batch (as ns) with the stored number.

| column, row | stored | batch type, number | verdict |
|---|---|---|---|
| zoned ns, 1700000000123456789 | same | Timestamp(µs,"UTC") 1700000000123456 | LOST |
| zoned ns, -1000000000123456789 (before 1970) | same | Timestamp(µs,"UTC") -1000000000123456 | LOST |
| zoned ns, 1700000000123456000 | same | ...123456 | KEPT |
| zoned ns, 1700000000000000000 | same | 1700000000000000 | KEPT |
| zoned ns, -1000000000123456000 | same | -1000000000123456 | KEPT |
| time ns, 43200123456789 | same | Time64(µs) 43200123456 | LOST |
| time ns, 1 | 1 | 0 | LOST |
| time ns, 43200123456000 | same | 43200123456 | KEPT |
| time ns, 0 | 0 | 0 | KEPT |
| time ns, 86399999999999 | same | 86399999999 | LOST |
| timestamp ns, no zone, all five values | | Timestamp(ns), same numbers | KEPT x5 |

5 rows LOST. The open reports Timestamp(µs,"UTC"), Time64(µs) and Timestamp(ns), none projectable. The 96-bit timestamp also lost its ns digits (run 4). The footer's logical type names NANOS for the two lossy columns (the declaration the paper points to is there at the open's read). It does not show whether the engine could refuse them by that declaration.

---------------------------------------------------------------
RUN 3a, extremes (Arrow writer, one row group; database batch; stored from pages). Batch equals stored exactly in 36 rows and not (or refused) in 15.
- Date32: all 14 stored values come back exactly in the batch (i32::MIN, MIN+1 (text "-infinity"), MIN+2, -719163, -719162 (0001-01-01), -1, 0, 1, 2932895 to 2932897 (9999-12-30, 9999-12-31, 10000-01-01), MAX-2, MAX-1 (5881580-07-10), MAX (text "infinity")). i32::MIN's text is "5877642-06-23 (BC)".
- Timestamp µs and ns: all 11 values exact in the batch. Text: i64::MIN and MIN+2 refused ("Conversion Error: Date out of range in timestamp conversion", ns: "...timestamp_ns conversion"); MIN+1 "-infinity", MAX "infinity", MAX-1 µs "294247-01-10 04:00:54.775806", ns "2262-04-11 23:47:16.854775806". The whole-column text read is refused because of those rows.
- Timestamp ms (file of 15 values): the whole-column batch read is refused with "Conversion Error: Could not convert Timestamp(MS) to Timestamp(US)", for every row, normal ones too. The single-row files (so one value at a time) show: i64::MIN, MIN+2, MAX-2, MAX-1, 9223372036854776 (too large for µs) and -9223372036854776 are refused with that text; MIN+1 and MAX arrive as the µs numbers -9223372036854775807 and 9223372036854775807 (text "-infinity" and "infinity"); 9223372036854775 arrives as 9223372036854775000 (text "294247-01-10 04:00:54.775"); -9223372036854775 arrives as batch -9223372036854775000 but its text is refused ("Date out of range in timestamp conversion"); common values ×1000 exact.
It shows one too-large ms value makes the whole column unreadable. It does not show the app's path, which refuses these types.

---------------------------------------------------------------
RUN 3b, the filter over row groups. Source: bundled database over the file (the app refuses these columns). Two files (one with i32::MIN and i64::MIN in them, one with only the valid range), each 3 row groups (extremes only, 4 rows; extremes and common days, 8; common only, 8), footer statistics present (printed, e.g. group 0 min -2147483648 max 2147483647). Per column: = < > <= >= against 6 literals (1970-01-01, 2024-01-01, 0001-01-01, 9999-12-31, infinity, -infinity) plus 4 BETWEEN spans = 34, on the date and on a µs timestamp: 68 per file, 136 in all, ids compared with those worked out from the constants.

| way | wrong (missing or extra) | errors |
|---|---|---|
| default: filter pushed into the Parquet scan (the plan prints "Filters: c_date>'2024-01-01'::DATE" on READ_PARQUET) | 0 of 136 | 0 |
| `SET disabled_optimizers='filter_pushdown'` (plan shows a FILTER above the scan) | 0 of 136 | 0 |
| a table copy of the file (no Parquet statistics) | 0 of 136 | 0 |

It shows no missing or extra row. Caveat: the files are 20 to 20 rows; I did not observe a row group being skipped, only that the filter was handed to the scan with the statistics present. Not tested: the ms and ns columns, files with NaN-like statistics of other kinds, larger files.

---------------------------------------------------------------
RUN 5, literals. Admission by the engine (AdmittedPredicate::admit), on the forms file; refusals whole (Display; the Debug variant name in brackets):
- `d > '2024-01-01'`: "refused: `d` cannot be filtered on — refused: `d` cannot be published as an attribute — type is Date32, which is not in the admissible set for a published attribute (utf8, boolean, the 8/16/32/64-bit integers, float64). Nothing is cast, widened or stringified to make a column fit; a conversion the caller did not ask for is the silent conversion docs/01 principle 8 forbids" [ColumnNotFilterable]
- `d > DATE '2024-01-01'`: "refused: CAST is not on the admitted construct list — the no-subquery, no-function-call rules are a docs/09 security boundary, not taste" [ConstructNotAdmitted { construct: "CAST" }]
- `d > CAST('2024-01-01' AS DATE)`: the same sentence.
- `year(d) = 2024`: "refused: a function call (`year`) is not on the admitted construct list — the no-subquery, no-function-call rules are a docs/09 security boundary, not taste"
- On a timestamp column: `ts > '2024-01-01'` is refused by the column's type (same sentence as the date, with Timestamp(µs)); `ts > DATE '…'`, `ts > CAST('…' AS DATE)`, `ts > TIMESTAMP '…'`, `ts > CAST('…' AS TIMESTAMP)` all refused with the CAST sentence. On the zoned column the TIMESTAMPTZ and CAST forms get the CAST sentence and the plain text gets the type sentence. The control `id > 0` is admitted. 1 admitted, 13 refused.

Parse tree (json_serialize_sql on `SELECT 1 WHERE (…)`, query_location removed): `d > DATE '2024-01-01'`, `d > CAST('2024-01-01' AS DATE)` and `d > '2024-01-01'::DATE` give the same tree (TREES-EQUAL true both): a CAST node, cast_type DATE, try_cast false, child a VARCHAR constant "2024-01-01". `TRY_CAST` differs only in try_cast true. The engine's walk cannot tell the three apart.

Which texts the database takes as a date (CAST of a bound text; the inline `DATE '…'` and TRY_CAST agree in every row):
accepted: 2024-1-1, 2024/01/01, "2024-01-01 10:00" (gives 2024-01-01), "infinity", "-infinity", "epoch" (1970-01-01), " 2024-01-01 " (spaces round it) ; also 0000-01-01 (read as 0001-01-01 BC), 10000-01-01, 5881580-07-10, 2024-02-29.
refused with "Conversion Error: invalid date field format: "<text>", expected format is (YYYY-MM-DD)": 20240101, 01-01-2024, the empty text, today, now, yesterday, tomorrow.
refused with "date field value out of range": 2024-02-30, 2023-02-29, 2024-13-01, 2024-00-10, 5881580-07-11.
Accepted beyond the year-month-day shape: 7 (2024-1-1, 2024/01/01, the date with a time, infinity, -infinity, epoch, spaces). 

A zoned comparison with no extension loaded (the engine's configuration; icu not loaded, autoload and autoinstall false): works for offset literals: `TIMESTAMPTZ '2024-01-01 00:00:00+01' = TIMESTAMPTZ '2023-12-31 23:00:00+00'` true; a text without an offset cast to TIMESTAMPTZ is taken as UTC ("2024-01-01 00:00:00+00"); zoned against unzoned and against a date compares without error (true); `TIMESTAMP '2024-01-01 12:00:00' BETWEEN DATE '2024-01-01' AND DATE '2024-01-01'` is false. `AT TIME ZONE 'Europe/Paris'` fails: "Extension Autoloading Error: An error occurred while trying to automatically install the required extension 'icu': Extension "<profile>\.duckdb\extensions\v1.5.5\windows_amd64\icu.duckdb_extension" not found. Extension "icu" is an existing extension. Install it first using "INSTALL icu"." A zone name in the literal fails: "Conversion Error: timestamp field value "2024-01-01 00:00:00 Europe/Paris" has a timestamp that is not UTC. Use the TIMESTAMPTZ type with the ICU extension loaded to handle non-UTC timestamps."

---------------------------------------------------------------
RUN Z, empty shapes in a real file. Ten rows (ids 0 to 9), odd row at 7; the open, one stream of everything, one stream with `id <> 7`. Row 7 read back from the pages with the written length in every file (not null). The control (good square in row 7) delivered ids 0 to 9 and ended clean, so the run is not void. A and B ended the same way.

| file (declared) | row 7 | call 1: ids before the end; end | call 2 (id <> 7) |
|---|---|---|---|
| A (Polygon) | zero bytes | none; `Wkb("empty geometry")`, text "wkb: empty geometry" | 9 ids, no 7, clean |
| B ([] , read as MultiPolygon) | zero bytes | none; the same | 9 ids, clean |
| cut short (Polygon) | polygon WKB 17 bytes short | none; `Wkb("truncated: wanted 8 bytes at 69")` | 9 ids, clean |
| empty Polygon (Polygon) | zero rings | none; `Wkb("polygon with zero rings")` | 9 ids, clean |
| empty Polygon ([]) | zero rings | none; `Wkb("[P6 placeholder] MultiPolygon part 0 has zero rings")` | 9 ids, clean |
| empty ring (Polygon) | one ring, 0 points | none; `Wkb("ring 0 has 0 positions; a closed ring needs at least 4")` | 9 ids, clean |
| empty ring ([]) | the same | none; the same text | 9 ids, clean |
| empty MultiPolygon | zero parts | none; `Wkb("[P6 placeholder] MultiPolygon with zero parts")` | 9 ids, clean |
| MultiPolygon, empty part between two full | part 1 has zero rings | none; `Wkb("[P6 placeholder] MultiPolygon part 1 has zero rings")` | 9 ids, clean |
| empty MultiLineString | zero parts | none; `Wkb("[P6 placeholder] MultiLineString with zero parts")` | 9 ids, clean |
| MultiLineString, empty part between | part 1 has 0 positions | none; `Wkb("[P6 placeholder] MultiLineString part 1 has 0 positions; a line needs at least 2")` | 9 ids, clean |

In every case the next call after the error returned None (the stream is over), and all ten rows fit one batch, so no id came before a stop. Against the plan's endings: file A and B are ending 8 (EngineError::Wkb "empty geometry": the row reaches the engine's reader); the plan's 9 to 12 do not occur; call 2 ended clean in all 11 files, including the cut-short row (ending 12 does not apply).

---------------------------------------------------------------
Claims of the paper's parts 3, 5 and 9 that a run touched:
- Part 3 Date: Date32 with the same number: confirmed (14 of 14, both writers). Timestamp ms to Timestamp(µs), exact: confirmed within range; confirmed that a count too large for µs refuses the whole column (not mentioned in the paper). µs and ns types unchanged (ns stays Timestamp(ns)): confirmed. Zoned: Timestamp(µs,"UTC") confirmed. Zoned ns to Timestamp(µs,"UTC") (LEAD): confirmed, and the digit loss (not run in the paper): confirmed, 2 of 5 rows lost; no-zone ns kept. Time ms to Time64(µs) (LEAD): confirmed; time ns to Time64(µs) (LEAD) and the loss: confirmed. Extremes read as infinity: confirmed as database text (MIN+1 and MAX, for µs, ns, ms, and the date), the batch holds the numbers; the paper's "a text that says infinity is more than the file says": the batch holds the plain number. The zone name is gone: not tested here (Europe/Paris was not used in a file this time except UTC); the footer's ARROW:schema key is not read by the open: confirmed by run 4's seconds files.
- Part 5: `DATE '…'` refused as CAST: confirmed on a date and timestamp column, the same sentence for CAST('…' AS DATE) (the column-type refusal comes first only for plain text). Tree of `DATE '…'` equals that of CAST: confirmed. DuckDB also accepts "infinity" and "epoch": confirmed; "a word that means today": not confirmed (today, now, yesterday, tomorrow are refused as a date text). Zoned comparisons without extension: offset literals work; AT TIME ZONE and a named zone do not. A date beside a timestamp: `BETWEEN DATE AND DATE` on a timestamp leaves out the last day's noon: confirmed (false).
- Part 9 run 1, 2, 3, 4, 5: made as above. Run 4: the paper's lead on seconds and a 64-bit date is confirmed for arrow-rs (INT64; the 64-bit date as INT64 ms, not INT32). The old 96-bit timestamp: not bare; the open reports Timestamp(µs). Run 3 claim "a filter keeps the right rows when statistics hold these numbers": 0 of 136 wrong. Run 6: not made.

---------------------------------------------------------------
Commands (all from D:/wt/types-run-1224, PREFIX written out in full in each call; each inside a shared hold, floor check first and last):
1. m-01: `cargo test --locked -p spatial-engine --no-fail-fast --test dates_and_times_probe --test empty_shapes_probe -- --nocapture --test-threads=1`, timeout 5400. rc=101, log w-01-run.log. Dates probe: 6 passed. Z test failed at its own pages reader (index out of bounds: a required column writes no definition levels). Instrument fault, corrected.
2. m-02: the same command, rc=0, w-02-run.log, 7 passed.
3. m-03: two runs of the same command on fresh files: w-03-run.log rc=0, w-04-run.log rc=0, 7 passed each. The final probes ran in both. The output of the two is identical but for run-folder numbers, timing and the order of one compiler warning (checked by diff on the normalised logs).
Hold lines: D:/wt-data/dates-run-1224/w/m-01-hold.txt, m-02-hold.txt, m-03-hold.txt (each: MACHINE_WAITING lines naming another project's holders, then MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF, then MACHINE_RELEASED). Floor checks: six (before and after each hold): "/c above floor" and "/d above floor" every time; one more after all of it, the same. Exit codes 96 to 99: none.

Departures (instrument corrections, 3 rounds of the 5):
- Round 1 (before the final probe): the Z pages reader assumed definition levels (above).
- Round 2: the interval row 2 was negative; the database refused to write it; replaced by a positive interval and its expected text. The refusal is kept as a finding.
- Round 2, same edit: single-row files for the ms extremes (the whole-column refusal had hidden which values are refused one by one); the count of "texts beyond year-month-day" now excludes four texts that are year-month-day in shape (the first run printed 10, the final 7).
- The ms file in run 3b/3a for ns timestamps and ms in the filter files were not made (only a µs timestamp and a date).
- Row-group skipping was not observed (above). pyarrow was not used. TIMETZ was left out (the ask did not name it).
- The first-line "writers differ" counts date for its logical annotation only.

Files. Probes (untracked, never staged or committed; status after: only these two, HEAD unchanged):
- D:/wt/types-run-1224/engine/tests/dates_and_times_probe.rs, 62488 bytes, sha256 6cd7fc5046abbfe1ff76beb317840db7283a6f028901afe67213efb5308a04fe
- D:/wt/types-run-1224/engine/tests/empty_shapes_probe.rs, 12992 bytes, sha256 87eaf68857f799fc95a0f16278c21f2def5a165a53ad9e3568154b7da1723769
The probes' text is not repeated here (together about 75 KB, over the limit); they are the files named. Plan of the files: the dates probe holds the 6 tests run1_second_writer_the_databases_own_copy, run2_lost_digits, run3a_extremes_in_the_batch, run3b_the_filter_over_row_groups, run4_kinds_that_may_arrive_as_a_bare_number, run5_the_literals_and_the_filters_forms; the Z probe z_empty_shapes_in_a_real_file.
Made files, sha256 of each (57 per final run) with the folder: manifest D:/wt-data/dates-run-1224/w/manifest-w03.txt (run-24544 dates, run-50600 Z) and manifest-w04.txt (run-27952 dates, run-56944 Z); the size of each file is printed on its FILE line in w-03-run.log and w-04-run.log. Earlier runs' files (w-01: run-37944, run-59220; w-02: run-75396, run-25772) are left in D:/wt-data/dates-run-1224/files. The logs are D:/wt-data/dates-run-1224/w/w-01-run.log to w-04-run.log (102,322; 114,659; 118,703; 118,637 bytes, all under 20 MB).
Nothing in the tree was changed besides the two files; no dependency, lockfile or Cargo.toml change; nothing removed.

REPORT PATH: state/consults/2026-12-24-dates-and-times-runs-1-to-5-and-empty-shapes-in-a-real-file-tester-report.md

No call was refused.

---

The custodian's note, not the tester's words: filed whole, as it arrived (22252 bytes, sha256 2a21b5ae2da81ef87aee30bb107c32418e86eb8832bda87568c24dc47d781c5f). Ordered by ADV-2026-12-24-16 (runs 1 to 5) and ADV-2026-12-24-14 item 6 (the empty shapes). The two probes are committed nowhere; the custodian compared their sizes and hashes with the report and keeps a copy of each outside the repository. The folder of an extension in one quoted message stands masked, as the tester gave it.
