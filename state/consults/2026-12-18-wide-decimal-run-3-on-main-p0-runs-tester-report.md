**A consult, not gate evidence:** the third run of the wide-decimal question, the runs P0-1 to P0-5 of the architect's assessment ordered by ADV-2026-12-18-46, on main's code at 665a7b5d5392c54f402e4fb83d1bb4505edbde52; STOPPED in P0-3, its second start ordered by ADV-2026-12-18-53 (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-53-the-stopped-wide-decimal-p0-run-its-log-removed-a-second-start-the-form-after-it-one-finding-node.md`).
*Custodian's filing note (2026-12-18): the tester's hand-back as it arrived (15556 bytes, sha256 42552f5044ca18c9587cf90707bcb1a3939ce72c212d8698c45d15ef7e12ba15), whole but for 5 spans giving the size of the run's log, each replaced by the words in brackets, as ADV-2026-12-18-53 item 1 has no size in a public file. The tester aadb9388db7d5e2e5, resumed, claude-sonnet-5-5 alone by the facts script, its hits on the main checkout by the working folder or the message alone. Checked by script before filing: the probe at the size and sha256 the report gives; the eleven files of files-3 at the sizes and sha256 of its table, and no other file there; the two small files taken from the log at the sha256 the report gives; the hold's release line in m-13-hold.txt; the run's exit code file. The run's log was not read. No released binary was run; the probe was built from source and is not committed.*

---

WIDE DECIMAL RUN 3: STOPPED: the test run3_p03_precision_80 looped forever in the probe's own read-back of p03-ba-p80.parquet (BYTE_ARRAY precision 80) and wrote a [a size withheld by the custodian] log; I killed it at 22:10 UTC. P0-1 and P0-2 are done, P0-3 is half done, P0-4 and P0-5 were not run. No released binary was run.

## 0. The stop (the finding)
- **Test and step:** `run3_p03_precision_80`, the P0-3 step, second file `p03-ba-p80`. The loop is in `describe_file`, an existing function of the probe that I did not change. Its `for batch in reader` over a `ParquetRecordBatchReader` never ends, because the reader returns an error on every `next()` for this file. Each error prints `read-back batch failed: Parquet argument error: External: Invalid argument error: precision 80 is greater than max 76`. `Dataset::open` was never reached for that file.
- **Revision:** built from WM HEAD 665a7b5d5392c54f402e4fb83d1bb4505edbde52. The probe is sha256 e1253b4e0bd06a2f432c08491d8a21d70d3080330254b416e185ca3946e73935, 51899 bytes. The binary is `D:/wt-targets/widedec-main/debug/deps/wide_decimal_probe-3b7ab77f2f0bf39d.exe`. It ran as `... run3_ --nocapture --test-threads=1`, which also skipped the old test `wide_decimal_probe`.
- **Evidence:**
  - The log is `D:/wt-data/widedec-1218/p-26-run3.log`. Its header for the file is line 441 and its column lines are 444 to 448.
  - Line 449 on is the repeated error line. The last bytes of the log are the same line, then the cargo lines `error: test failed ... (exit code: 1)`.
  - The log is [a size withheld by the custodian]. Its last write was 23:10:11 +0100.
  - The files in files-3 were all written between 20:52:15 and 20:52:16 +0100, so the loop began about one second after the start.
- **Files:** files-3 holds 11 files. p03-ba-p80 is the last one written. No P0-4 or P0-5 file exists.
- **Not run:** the open, reported type and parquet_schema row for `p03-ba-p80`; all of P0-4; all of P0-5, including the identity part.
- **Stopping it:**
  - Process 54548 is `wide_decimal_probe-3b7ab77f2f0bf39d.exe`. Its parent was 12644. I checked its command line, then stopped it with `taskkill /F /PID 54548`. That succeeded on the third try (see section 6).
  - `m-13-hold.txt` shows my command line released the hold at 23:10:13 +0100: `MACHINE_RELEASED project=SpatialIDE shell=bash.exe:69524 affinity=FFFF (cores 0-15)`. The `status` call I made afterwards hung and I did not read its output, so the release rests on that line.
  - I also stopped two of my own readers of the [a size withheld by the custodian] log, `wc.exe` (30724) and `grep.exe` (82444), because they were thrashing the disk. You told me to stop only the test; these were my own commands.
- **The [a size withheld by the custodian] log is still on disk.** It is my file and I did not delete it. Both floors read above at 22:xx (the last check was after the kill). Deleting it is your call. Everything I need from it is saved in `p-28-run3-log-head.txt` (its first 400000 bytes, sha256 7de5b8852268ce280cf2f75a6ca58c1e06c94da0ed4e580e9f6d67233069220b) and `p-29-log-extract-23-448.txt`. The extract is log lines 23 to 448, with each `DESCRIBE read_parquet` line cut to its first part and tail; its sha256 is 4737471eebc1ab0d0b787ddc2abfcdf0076859edef6c9a5f0a8ea67dd03b20b3. Extract line n is log line n+22.

## 1. Checks (p-23-checks3.txt, all rc=0)
- WM HEAD was 665a7b5d5392c54f402e4fb83d1bb4505edbde52.
- Porcelain was exactly `?? engine/tests/wide_decimal_probe.rs`.
- The probe sha256 was 58d9db9b19b45061ad500af30e8deec9cf07f95afc2a13892e92148da42f31be.
- `git diff --stat` against ec789aa1548ef678190bb6ac5f1741fcfca8a1ac for engine, kernel, renderer, frontends, protocol, Cargo.toml and Cargo.lock was empty.
- Both floors were above.
- `files-3` did not exist, so it held no .parquet file.
- The assessment is not in WM's tree. I read sections 1, 2 and 7 with `git show ec789aa…:state/consults/2026-12-18-wide-decimal-above-precision-38-architect-assessment.md` into my own tmp folder.
- After the change `git status --porcelain` was still exactly `?? engine/tests/wide_decimal_probe.rs`, with HEAD unchanged and no tracked diff.

## 2. The probe change
- The before-copy is `p-24-probe-before-run3.rs`, 22080 bytes, sha256 58d9db9b…31be.
- The new probe is 51899 bytes, sha256 e1253b4e0bd06a2f432c08491d8a21d70d3080330254b416e185ca3946e73935.
- The diff is `p-27-probe-diff3.txt` (803 lines, 31104 bytes, sha256 c2e6db5b8a4438b6d9202ab2766786279fbb316f8e2f094344b4707758f74317).
- It is exactly two insertions made with Edit; no existing line was changed. The first is the import hunk. The second is one block appended after the old test, holding helpers, five new tests, and `run3_p01_parquet_schema_rows` through `run3_p05_covering_and_identity`.
- The import hunk, whole, is added after `use sha2::{Digest, Sha256};`:
  - `use parquet::basic::{ConvertedType, LogicalType, Repetition, Type as PhysicalType};`
  - `use parquet::data_type::{ByteArray, ByteArrayType, FixedLenByteArray, FixedLenByteArrayType, Int64Type};`
  - `use parquet::file::writer::SerializedFileWriter;`
  - `use parquet::schema::types::Type as SchemaType;`
  - `use spatial_engine::{Bbox, IdentityDeclaration};` (after the existing CancelToken import)
- I did not paste the 31 KB appended block. It is whole in the diff file and in the probe.
- No new crate or dependency was needed. P0-5 was written (area query, `judge_covering` reading, identity) but never ran.

## 3. Builds and runs
| step | command shape | log | exit code | end |
|---|---|---|---|---|
| build | `cargo test -p spatial-engine --test wide_decimal_probe --no-run`, CARGO_TARGET_DIR=D:/wt-targets/widedec-main, in hold m-12 | p-25-build3.log | 0 (p-25-build3.rc) | 20:52:02 +0100; "Finished test profile ... in 28.86s" |
| run | `cargo test -p spatial-engine --test wide_decimal_probe run3_ -- --nocapture --test-threads=1`, WIDEDEC_FILES=D:/wt-data/widedec-1218/files-3, in hold m-13 | p-26-run3.log | 1 (p-26-run3.rc), after my kill | 23:10:11 +0100 |

- Hold lines, masked to this project's own:
  - m-12-hold.txt: `MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF shell=bash.exe:80620 also=bash.exe:35404 …`, then `MACHINE_RELEASED project=SpatialIDE shell=bash.exe:80620 affinity=FF (cores 0-7)`.
  - m-13-hold.txt: `MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF shell=bash.exe:69524 also=bash.exe:38420 …`, then the release line quoted in section 0.
- The floor was above for both drives at the pre-check and at the two checks after the kill. During the run itself I did not check, and the log grew for about two hours.

## 4. Files written (all in D:/wt-data/widedec-1218/files-3, polygon, ids 1 to 5, Int64 k)
| file | size | sha256 |
|---|---|---|
| p01-d38 | 4485 | 959f1a791ccd0e5025361ada5b12f5a3b9cb31ebadc1e5e4090c7d0f80fc92d4 |
| p01-d39 | 4515 | c64b0586c8b25ed0eaa7bed90944de1a507b64ec8498907fe2fec265ffb87e8d |
| p01-d57 | 4586 | 95ced0c9e399aed3e8113fd8c7184a8521d2c94367b0214c9b548de6c0d7dfc6 |
| p01-d76 | 4668 | d32bcb9e464573fef733106c5d0f54953cab01d0b3cebd6e5845d991b2fb5ea1 |
| p01-ba40 | 4062 | f3b4e91c7c3acfdf58b7acfd33450dbb3ac9b1ad288cedc69c0d60e15a1ca50f |
| p01-d40s5 | 4523 | 100e0cb9071fbb1bcf08cf02368d37080093582a566bde5784c76462e8f40925 |
| p01-struct39 | 4581 | 8b290b1acd77b56e779410d94a55433e4b83a2698a017a382fc955ce4b06c5e9 |
| p01-admitted | 4809 | 4a4f51d626131a1db75025c98ff197922688c08aa2a7e05bad8bfa7816f657c0 |
| p02-d39-logical-only | 4059 | 76a0a05e2b17c275836289d5a1c3555a32f8a45cd350ead2904adbbe40d5872f |
| p03-flba34-p80 | 4232 | 7d7bdffd6ccad4f3804805bbb438c4830302839cf859c2f585cb8cc82bffac7d |
| p03-ba-p80 | 4064 | 025eeb0173623748acfed13867c090e54af354921f6a4458758260290707dcff |

All names end in `.parquet`. Sizes and hashes are from the log. The `ls` listing gives the same sizes, and every file's name is in the listing.

## 5. Facts by part
All line numbers below are lines of p-26-run3.log.

**P0-1 (finished, log lines 23 to 352).**
- **Row counts:** 43 rows in all: 5 each for d38, d39, d57, d76, ba40 and d40s5, 6 for struct39, 7 for admitted.
- **parquet_schema columns:** `parquet_schema` returned the same 13 columns for every file, with these SQL types: file_name VARCHAR, name VARCHAR, type VARCHAR, type_length VARCHAR, repetition_type VARCHAR, num_children BIGINT, converted_type VARCHAR, scale BIGINT, precision BIGINT, field_id BIGINT, logical_type VARCHAR, duckdb_type VARCHAR, column_id BIGINT.
- **Constant rows** (full text with every column is in the log for each file):
  - Row 1 is the root. It is named `arrow_schema` in ArrowWriter files and `schema` in the low-level ones, with num_children set and every other cell NULL.
  - The `id` row is INT64, REQUIRED, converted UINT_64, logical `IntType(bitWidth=@, isSigned=0)` as DuckDB prints it, duckdb_type UBIGINT. The open reports UInt64.
  - The `geometry` row is BYTE_ARRAY, REQUIRED, with duckdb_type BLOB. The open reports Binary.
  - The `k` row is INT64, REQUIRED, with duckdb_type BIGINT. The open reports Int64.
- **The `d` row** (the open's reported type comes from the "beside it" line):

| file | type / length | converted | scale | precision | logical_type | duckdb_type | open reports |
|---|---|---|---|---|---|---|---|
| d38 | FLBA 16 | DECIMAL | 0 | 38 | DecimalType(scale=0, precision=38) | DECIMAL(38,0) | Decimal128(38, 0) |
| d39 | FLBA 17 | DECIMAL | 0 | 39 | DecimalType(scale=0, precision=39) | DOUBLE | Float64 |
| d57 | FLBA 24 | DECIMAL | 0 | 57 | DecimalType(scale=0, precision=57) | DOUBLE | Float64 |
| d76 | FLBA 32 | DECIMAL | 0 | 76 | DecimalType(scale=0, precision=76) | DOUBLE | Float64 |
| ba40 | BYTE_ARRAY | DECIMAL | 0 | 40 | DecimalType(scale=0, precision=40) | DOUBLE | Float64 |
| d40s5 | FLBA 17 | DECIMAL | 5 | 40 | DecimalType(scale=5, precision=40) | DOUBLE | Float64 |
| struct39 child `c` | FLBA 17 | DECIMAL | 0 | 39 | DecimalType(scale=0, precision=39) | DOUBLE | the struct as Struct("c": Float64) |

- **struct39:** it has 6 rows. Row 4 is `s` (num_children=1, no type, duckdb_type NULL), row 5 is `c` (the decimal row above, column_id 4), and `k` is column_id 5. All other cells are NULL.
- **Attribute gate:**
  - d38 is SET ASIDE.
  - d39, d57, d76, ba40 and d40s5 are "admitted, emitted as Float64".
  - struct39's `s` is SET ASIDE with `AttributeUnpublishable`, type `Struct("c": Float64)`.
- **p01-admitted:** the open reports Utf8, Float64, Boolean and Int64 for name, f, b and k, all admitted. Its parquet_schema rows are name BYTE_ARRAY/UTF8/StringType()/VARCHAR, f DOUBLE, b BOOLEAN, k BIGINT.
- **DESCRIBE read_parquet (my addition):** `d DOUBLE` for d39, d57, d76, ba40 and d40s5. d38 and struct39's lines are cut in my extract; the whole lines are in the log.
- **Read-back by the parquet crate:** d40s5 shows `d=90071992547.40992` etc. (scale 5). The other files read back as written.
- **DuckDB versions:** the duckdb crate connection and the engine both report v1.5.5.

**P0-2 (log lines 354 to 398).** The crate fills in the converted type, so this part ends here and goes to the advisor.
- **What I tried:**
  - `Type::primitive_type_builder("d", FIXED_LEN_BYTE_ARRAY)` with `.with_length(17)`, `.with_precision(39)`, `.with_scale(0)` and `.with_logical_type(Some(LogicalType::Decimal{scale:0,precision:39}))`.
  - I did not call `with_converted_type`, so the builder's default NONE stayed. Then I wrote the file with `SerializedFileWriter`.
- **Result, line 357:** the builder's type prints `logical=Some(Decimal { scale: 0, precision: 39 }) converted=DECIMAL (logical_only=true)`. The crate's doc comment on `with_logical_type` says the converted type "will be automatically populated".
- **The footer:**
  - `SerializedFileReader` reads `converted=DECIMAL precision=39 scale=0` (line 366).
  - DuckDB's raw `parquet_schema` row says `converted_type=DECIMAL | scale=0 | precision=39`, `logical_type=DecimalType(scale=0, precision=39)`, `duckdb_type=DOUBLE` (line 392).
  - The open reports Float64. The attribute gate admits it as Float64. Both results come from a file that does carry a converted type, so they do not answer the logical-type-only question.
- **Not tried:** a footer written below the crate's builder, or patched by bytes.

**P0-3, FLBA(34) precision 80 (finished, log lines 403 to 437).**
- **Written:** the crate wrote it without any refusal (line 404). The footer reads FLBA type_length 34 and converted DECIMAL precision 80 scale 0.
- **Read-back:** the parquet crate's own Arrow read-back refused it (line 414): `Parquet error: decimal 256 type too large, must be less than 32 bytes, got 34`.
- **Open:** `Dataset::open` returned **Ok** (line 415). It reports `d` as Float64 and the attribute gate admits it as Float64.
- **parquet_schema row:** FIXED_LEN_BYTE_ARRAY, type_length 34, OPTIONAL, converted DECIMAL, scale 0, precision 80, logical `DecimalType(scale=0, precision=80)`, duckdb_type DOUBLE, column_id 3.

**P0-3, BYTE_ARRAY precision 80 (not finished).**
- The crate wrote it (line 439). The footer reads `physical=BYTE_ARRAY ... DECIMAL precision=80 scale=0` (line 447).
- The open, the reported type and the parquet_schema row were not run: the loop above began first.

**P0-4 (not run).** No file was written.

**P0-5 (not run).** No file was written. Two things I found by reading WM's source before the run:
- **Covering paths:** `judge_covering` walks each path with `field_path_exists`, which takes any non-empty path (`parse_covering` in `engine/src/geoparquet.rs` demands only a non-empty array of strings). So a single-segment path naming a top-level column is taken.
- **Sanity check:** it only reads the covering when a format rule was applied, that is, when the file declares no `crs`. A file declaring the LV95 CRS reports sanity NotChecked, "no format rule was applied". That is why I had also planned the no-crs variants.
- **Area query:** the area-query API is `ViewportQuery::viewport(Bbox, crs)` with `Dataset::stream_with_cancel`.
- **Declared identity:** the declared-identity API is `Dataset::open_with_declared_identity(path, IdentityDeclaration::new(column, by, at), &CancelToken)`.

## 6. Departures and mistakes
- I read the [a size withheld by the custodian] log with `wc -lc`, `tail -n 25` and `grep -m 40`. Each ran past its timeout and went to the background, and each hit the whole file. I stopped `wc` and `grep` as stated above. Afterwards I used only `head -c` and `tail -c`.
- The first `taskkill /F /PID 54548` through Git Bash failed with `ERROR: Invalid argument/option - 'F:/'.`. My second try had a shell-expansion parse error, so nothing ran. The third try, through PowerShell, succeeded. None of these was a hook or permission refusal.
- The fault is mine: my probe's read-back loop was not safe against a reader that always errors. A fix is a break on the first error, but I changed nothing and ran nothing after the stop.
- I never read any task `.output` file, and no transcript.
- Nothing was committed, pushed or installed. No lockfile changed. The only file I wrote under D:/wt/widedec-main is the untracked `engine/tests/wide_decimal_probe.rs`. W1 and W2 were not touched. The folders `files` and `files-poly` were not touched.
- My own files are all in D:/wt-data/widedec-1218. They are the p-23 to p-30 files (p-23-checks3.txt, p-24-probe-before-run3.rs, p-25-build3.log and .rc, p-26-run3.log and .rc, p-27-probe-diff3.txt, p-28, p-29, p-30-after3.txt), s-23-checks3.sh, s-27-diff3.sh, m-12-hold.txt, m-13-hold.txt, the folder files-3, and tmp/assessment.md.

REPORT PATH: state/consults/2026-12-18-wide-decimal-run-3-on-main-p0-runs-tester-report.md
No call was refused.
