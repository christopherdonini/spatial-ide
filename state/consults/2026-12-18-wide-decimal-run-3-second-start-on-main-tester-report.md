**A consult, not gate evidence:** the second start of the wide-decimal question's third run, the runs P0-3 to P0-5 of the architect's assessment on main's code at 665a7b5d5392c54f402e4fb83d1bb4505edbde52, ordered by ADV-2026-12-18-53 item 2 (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-53-the-stopped-wide-decimal-p0-run-its-log-removed-a-second-start-the-form-after-it-one-finding-node.md`); its first part is `state/consults/2026-12-18-wide-decimal-run-3-on-main-p0-runs-tester-report.md`.
*Custodian's filing note (2026-12-18): the tester's hand-back, whole, as it arrived (14913 bytes, sha256 ea291fc8a4a8ea81059d51807c1e97188b1b458a47f08c016b6b6adf4eac2886); the tester aadb9388db7d5e2e5, resumed, claude-sonnet-5-5 alone by the facts script. It shows the probe's read-back ending at its first error, which closes the finding node `finding-wide-decimal-probe-read-back-looped-on-a-decimal-of-precision-80` (ADV-2026-12-18-53 item 4).*

---

WIDE DECIMAL RUN 3 SECOND START on main 665a7b5d: log removed yes; read-back stops at first error; P0-3 BYTE_ARRAY p80 written, open Ok, reported Float64; P0-4 d39 scale 5 Float64, BYTE_ARRAY p39 Float64, BYTE_ARRAY p40 Float64; P0-5 covering struct bbox of decimal(39): open Ok, covering Some, sanity NotChecked, area query returned 0 of the 2 ids written (ids 2 and 3); covering with top-level decimal(39) columns: same result; identity refused (IdentityUnusable, `d` is Float64); no released binary was run

All three tests ran to their end. Nothing hit its time limit. The first line of this report is the first of the two allowed forms.

## 1. The log's removal and the checks
- **Removal:** I ran `rm -f D:/wt-data/widedec-1218/p-26-run3.log`. It exited 0, and the check printed "p-26-run3.log is gone". Only that file was removed. `p-26-run3.rc`, a small file, stays.
- **Checks:** all passed, written to `D:/wt-data/widedec-1218/p-31-checks4.txt` (script `s-31-checks4.sh`, script rc=0). The pass lines were printed from comparisons.
  - WM HEAD equals 665a7b5d5392c54f402e4fb83d1bb4505edbde52.
  - Porcelain equals the one line `?? engine/tests/wide_decimal_probe.rs`.
  - The probe sha256 equals e1253b4e0bd06a2f432c08491d8a21d70d3080330254b416e185ca3946e73935.
  - `files-4` did not exist, so it held no .parquet file.
  - Both floors were above.

## 2. The probe change
- **Before and after:**
  - The before-copy is `p-32-probe-before-second.rs`, with sha256 e1253b4e…3935.
  - The new probe is 52168 bytes, sha256 31a04758f0aef4dd8ab2627f45fcfbd0ff3f176b053da58f21c6a977f9b196dd.
  - The diff is `p-36-probe-diff-second.txt` (31 lines, sha256 e47d68b32dc196b89a3a716e884d0b5b930faa03aad6c9bc644655c233acc8fa), whole below.
- **After the change:** HEAD is still 665a7b5d. Porcelain is still exactly `?? engine/tests/wide_decimal_probe.rs`. There is no tracked diff, and no lockfile changed.
- The first two hunks were made with the editing tool in `describe_file`. The third drops the fixed-width P0-3 file from my own new test, so it is not run again.

```
--- p-32-probe-before-second.rs	2026-12-18 23:47:43.423407500 +0100
+++ D:/wt/widedec-main/engine/tests/wide_decimal_probe.rs	2026-12-18 23:47:57.086368100 +0100
@@ -196,11 +196,18 @@
         .and_then(|f| ParquetRecordBatchReaderBuilder::try_new(f).map_err(|e| e.to_string()))
         .and_then(|b| b.build().map_err(|e| e.to_string()))
     {
-        Err(e) => println!("  read-back with the parquet crate failed: {e}"),
+        Err(e) => println!(
+            "  read-back with the parquet crate failed: {e}; the footer alone was read, by SerializedFileReader (the column lines above)"
+        ),
         Ok(reader) => {
             for batch in reader {
                 match batch {
-                    Err(e) => println!("  read-back batch failed: {e}"),
+                    Err(e) => {
+                        println!(
+                            "  read-back batch failed (printed once; reading stopped at the first error): {e}; the footer alone was read, by SerializedFileReader (the column lines above)"
+                        );
+                        break;
+                    }
                     Ok(b) => {
                         let schema = b.schema();
                         println!("  read-back arrow schema types: {}", {
@@ -1160,7 +1167,6 @@
     let dir = r3_dir();
     println!("RUN3 P0-3");
     let jobs: Vec<R3Job> = vec![
-        ("p03-flba34-p80", Box::new(|p| r3_write_low(p, Layout::Flba(34), 80, 0, false))),
         ("p03-ba-p80", Box::new(|p| r3_write_low(p, Layout::ByteArray, 80, 0, false))),
     ];
     r3_run_jobs(&dir, jobs);
```

## 3. Builds, runs and holds
Times are file mtimes, +0100 local.

| step | command shape | log | exit code | end |
|---|---|---|---|---|
| build | `timeout 1200 cargo test -p spatial-engine --test wide_decimal_probe --no-run \| head -c 20000000`, CARGO_BUILD_JOBS=16, RUST_TEST_THREADS=16, CARGO_TARGET_DIR=D:/wt-targets/widedec-main | p-33-build4.log | 0 (p-33-build4.rc) | 23:48:55; "Finished test profile ... in 37.69s" |
| run | `timeout 600 <test exe> run3_p03_precision_80 run3_p04_scale_and_byte_array run3_p05_covering_and_identity --nocapture --test-threads=1 \| head -c 20000000`, WIDEDEC_FILES=D:/wt-data/widedec-1218/files-4 | p-34-run4.log | 0 (p-34-run4.rc) | 23:49:11; "3 passed; 0 failed; 3 filtered out; finished in 0.75s" |

- **Scripts:** the commands ran from `s-33-build4.sh` and `s-34-run4.sh`, each inside its own hold.
- **Test exe:** `D:/wt-targets/widedec-main/debug/deps/wide_decimal_probe-3b7ab77f2f0bf39d.exe`, the executable the build printed.
- **First hold line (m-14-hold.txt), whole:** `MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:72328 also=bash.exe:56800 (commands started from now on inherit it; release when done)`
  - It was followed by `MACHINE_RELEASED project=SpatialIDE shell=bash.exe:72328 affinity=FFFF (cores 0-15)`.
- **Second hold (m-15-hold.txt):** `MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:52728 also=bash.exe:82528 (...)`, then `MACHINE_RELEASED project=SpatialIDE shell=bash.exe:52728 affinity=FFFF (cores 0-15)`.
- **Floors:** both held at the pre-check and at the check after the run (`p-37-after4.txt`).
- **Leftover process:** none after the run. A process listing for `wide_decimal_probe*` was empty.

## 4. Files written (all in D:/wt-data/widedec-1218/files-4; files-3 still holds its 11 files, unchanged)

| file | size | sha256 |
|---|---|---|
| p03-ba-p80.parquet | 4064 | 025eeb0173623748acfed13867c090e54af354921f6a4458758260290707dcff |
| p04-d39s5.parquet | 4523 | fcfbdda8248d3c022205306bb33bc5179717e85da0afc269600a99cfcb596510 |
| p04-ba39.parquet | 4062 | 83c713525b84edcbeda1c88864f8dd8b850e1e33f4d6321cee04038033c8269b |
| p04-ba40.parquet | 4062 | f3b4e91c7c3acfdf58b7acfd33450dbb3ac9b1ad288cedc69c0d60e15a1ca50f |
| p05a-lv95-struct-bbox-d39.parquet | 5900 | 1bbd56621f5eaaadccefac1e54563669d34b123e47e3462bdbec159160c832e5 |
| p05a2-deg-struct-bbox-d39.parquet | 3728 | 05a21c70101632628f185c2a6e6ef461eee7423097e717a91c94a3dd374c868a |
| p05b-lv95-toplevel-d39.parquet | 5781 | 166410f711056b7fb3210450a74120c5c2629fd84b82d4425f1db2b8b909c121 |
| p05b2-deg-toplevel-d39.parquet | 3609 | b52f65cdc12517e50c9ff6a33b078ef41f5de93f8a094839936d51859e7bb2de |
| p05c-d39.parquet | 4515 | c64b0586c8b25ed0eaa7bed90944de1a507b64ec8498907fe2fec265ffb87e8d |

- p04-ba40 has the same sha256 as the first start's p01-ba40. p05c-d39 has the same sha256 as p01-d39.
- All files have polygon geometry, ids 1 to 5 and an Int64 `k`. The decimal values are as in the brief, except in the covering files, whose decimals are the covering box values.
- The probe prints each file's size and sha256 into the log before it opens it.
- Line numbers below are lines of `p-35-run4-view.txt`, my trimmed view of `p-34-run4.log`. The view drops only the "SQL types of the parquet_schema columns" line of each file and cuts long lines. The first-start log holds that line.

## 5. Facts by part

**Read-back.**
- **Before the fix:** the read-back printed its error forever on `p03-ba-p80`.
- **After the fix:** the same file prints one line (view line 17): `read-back batch failed (printed once; reading stopped at the first error): Parquet argument error: External: Invalid argument error: precision 80 is greater than max 76; the footer alone was read, by SerializedFileReader (the column lines above)`. The column lines above it come from `SerializedFileReader`.

**P0-3, BYTE_ARRAY precision 80 (view lines 6 to 38).**
- **Written:** the crate wrote it with no refusal. The footer reads `physical=BYTE_ARRAY ... DECIMAL precision=80 scale=0`.
- **Open:** `Dataset::open` returned Ok. It reports `d` as Float64, and the attribute gate admits it as Float64.
- **parquet_schema row 4:** `type=BYTE_ARRAY | type_length=NULL | repetition_type=OPTIONAL | num_children=NULL | converted_type=DECIMAL | scale=0 | precision=80 | field_id=NULL | logical_type=DecimalType(scale=0, precision=80) | duckdb_type=DOUBLE | column_id=3`. The other rows are as in the first start: root `schema` with num_children 4, `id`, `geometry` and `k`.

**P0-4 (view lines 43 to 163).** All three files were written. Each open returned Ok, with `d` reported as Float64 and admitted by the attribute gate as Float64.

| file | footer | parquet_schema `d` row | open reports |
|---|---|---|---|
| p04-d39s5 | FLBA 17, logical Decimal{scale 5, precision 39}, converted DECIMAL | scale=5, precision=39, duckdb_type DOUBLE | Float64 |
| p04-ba39 | BYTE_ARRAY, precision 39, scale 0 | converted_type=DECIMAL, duckdb_type DOUBLE | Float64 |
| p04-ba40 | BYTE_ARRAY, precision 40, scale 0 | converted_type=DECIMAL, duckdb_type DOUBLE | Float64 |

The crate read p04-d39s5 back as `Decimal256(39, 5)`, with rows `90071992547.40992 / 90071992547.40993 / 0.00001 / -0.00500 / null`. The two BYTE_ARRAY files read back as `Decimal256(39, 0)` and `Decimal256(40, 0)`, with the five values as written.

**P0-5 (view lines 165 to 410).**
- **What I found in WM's source:**
  - **Single-segment paths:** `judge_covering` (`engine/src/dataset.rs`) walks each path with `field_path_exists`. That function takes a one-segment path and stops with Resolves at its last segment. `parse_covering` (`engine/src/geoparquet.rs`) accepts any non-empty array of strings. So the open takes single-segment paths.
  - **Area query:** `ViewportQuery::viewport(Bbox, crs)` passed to `Dataset::stream_with_cancel`.
  - **Declared identity:** `Dataset::open_with_declared_identity(path, IdentityDeclaration::new(column, by, at), &CancelToken)`.
- **(a) Struct `bbox` with decimal(39) children** (`p05a-lv95-struct-bbox-d39`, LV95 declared, view lines 168 to 227):
  - **Open:** Ok. The open reports `bbox` as `Struct("xmin": Float64, "ymin": Float64, "xmax": Float64, "ymax": Float64)`, and the attribute gate sets it aside.
  - **Covering:** `covering()` is **Some**, with paths `["bbox","xmin"]`, `["bbox","ymin"]`, `["bbox","xmax"]`, `["bbox","ymax"]`.
  - **Sanity:** the level is **NotChecked**, with reason "no format rule was applied, so nothing about the coordinates was assumed and there is nothing to convict". The admission's `crs_provenance` is Declared and `format_rule_reference` is None.
  - **Area query:** bbox [2600050, 1200050, 2600250, 1200250] in EPSG:2056. The written covering boxes select ids {2, 3}. **The query delivered no ids, 0 rows**, and the stream ended normally after 0 items. The control with no area returned ids 1 to 5.
- **(b) Top-level decimal(39) covering columns** (`p05b-lv95-toplevel-d39`, view lines 262 to 325): the result is the same as (a). The open reports `xmin`, `ymin`, `xmax` and `ymax` as Float64, each admitted by the gate. `covering()` is **Some**, with paths `["xmin"]`, `["ymin"]`, `["xmax"]`, `["ymax"]`. Sanity is **NotChecked**, with the same reason. The area query delivered {} against the written {2, 3}. The control returned ids 1 to 5.
- **Why the area queries are empty:** I did not print the covering values DuckDB read from the LV95 files. The cause below is inferred from the no-crs files. DuckDB reads these FLBA(17) decimals as DOUBLE and scales them by 2^56, as in the first run's F1.
- **Addition, no `crs` key (the format default):** `p05a2-deg-struct-bbox-d39` and `p05b2-deg-toplevel-d39` have integer degree covering boxes (xmin 6 to 10, ymin 45 to 49, xmax 8 to 12, ymax 47 to 51).
  - **Open:** both opens were **REFUSED** (view lines 247 to 248 and 345 to 346). Debug: `FormatDefaultContradicted { detail: "at level `metadata`, read from the covering bbox columns' parquet statistics [432345564227567600, 3242591731706757000, 864691128455135200, 3674937295934324700] under the format rule geoparquet:1.1.0#crs-absent-default: [432345564227567600, 3242591731706757000, 864691128455135200, 3674937295934324700] leaves ±180/±90" }`.
  - **Scaling:** the first number is 6 times 2^56 to within the print's rounding. So the sanity check read the wide-decimal covering columns' statistics, as DOUBLE scaled by 2^56, and convicted the file.
  - **Display:** the Display text begins `refused: the file declares no CRS, so GeoParquet's absent-key rule supplied OGC:CRS84 — and the file's own coordinates contradict it ...`, in the log.
- **(c) Declared identity** (`p05c-d39`, precision 39, `d` declared; view lines 369 to 408):
  - **Refusal, Display, whole:** `refused: `d` cannot serve as stable feature identity — type is Float64; identity must be an integer that widens into u64 without transformation. A hash, a dictionary index or a row ordinal is not a mapping: it gives no stable identity`
  - **Refusal, Debug, whole:** `IdentityUnusable { column: "d", detail: "type is Float64; identity must be an integer that widens into u64 without transformation. A hash, a dictionary index or a row ordinal is not a mapping: it gives no stable identity", candidate_columns: ["id", "k"], identity_source: "mapped:d" }`
  - **Control (an addition):** declaring `k` on the same file opened Ok, with `identity: DatasetIdentity { source: Mapped { column: "k", by: "tester-probe", at: "2026-12-18T00:00:00Z" }, uniqueness: VerifiedAtOpenFullFile, verified_rows: Some(5), max_value: Some(5), candidate_columns: [], set_aside_file_id: false }`.

## 6. Departures
- I ran the test binary directly, with `timeout 600`, instead of through `cargo test`. It is the binary the build printed. I did this so the time limit kills the real process, not only its parent.
- I dropped the fixed-width P0-3 job from my new test (the third hunk above), so the test did not run again.
- The `a2` and `b2` files and the `k` control are additions beyond the brief, kept from the plan of the first start.
- `Edit` first refused two edits with "File has not been read yet". That was a tool precondition, not a hook or permission refusal. I read the range and repeated them.
- The first start's records stay as they were. P0-1, P0-2 and P0-3's fixed-width file were not run again.
- Nothing was committed, pushed or installed. No lockfile changed. Nothing was written under /tmp. I read no transcript and no task `.output`.
- **Files I wrote this start**, all in `D:/wt-data/widedec-1218`:
  - checks: `s-31-checks4.sh`, `p-31-checks4.txt`
  - probe copy and diff: `p-32-probe-before-second.rs`, `p-36-probe-diff-second.txt`
  - build: `s-33-build4.sh`, `p-33-build4.log`, `p-33-build4.rc`
  - run: `s-34-run4.sh`, `p-34-run4.log`, `p-34-run4.rc`
  - views and checks after: `p-35-run4-view.txt`, `s-36-after4.sh`, `p-37-after4.txt`
  - holds: `m-14-hold.txt`, `m-15-hold.txt`
  - the folder `files-4` with the 9 files above
- The probe `D:/wt/widedec-main/engine/tests/wide_decimal_probe.rs` is edited and untracked.

REPORT PATH: state/consults/2026-12-18-wide-decimal-run-3-second-start-on-main-tester-report.md
No call was refused.
