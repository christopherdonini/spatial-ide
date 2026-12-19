**A consult, not gate evidence:** The tester's run of the NaN probe on release/v0.2, ordered by ADV-2026-12-19-06 item 2 (`state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-06-the-nan-probes-result-what-is-ordered-at-once-before-the-class-is-ruled.md`) on node `nan-rows-returned-by-a-greater-than-filter-on-a-float-column`: the probe of the run on main (`state/consults/2026-12-19-nan-row-group-statistics-probe-tester-report.md`) over the same three files, in the worktree D:/wt/nanprobe-v02-23730b73 at release/v0.2's tip 23730b73d63f448380cf5ee03deb9edd7febb505, uncommitted.

*Custodian's filing note (2026-12-19): the tester's hand-back, whole, as it arrived (11758 bytes, sha256 e502b120a7e55005b159201b40602d5b6862ae32830bad27a47f91f780615ef4); claude-sonnet-5-5 alone by the facts script, its calls on the main checkout by working folder only. I read its run log `D:/wt-data/nanprobe-v02-1219/p-06-run.log` for its end (10245 bytes, one test passed, rc=0) and its compare file `D:/wt-data/nanprobe-v02-1219/p-07-compare.txt` for its last line, `differ 0`. Nothing in it is a ruling.*

---

NAN PROBE v0.2 at 23730b73: same as main yes; one group's NaN rows left out where another's kept yes; stats hold NaN no; Float32 same yes; area or limit changes the ids no

Model: I observe myself as Sonnet 5.5 (claude-sonnet-5-5, from the harness note; I opened no file to confirm it). No model override, no context handoff. No usage figures at hand.

Four failure classes for this harness:
- Interface: the probe drives the engine's own ViewportQuery paths (plain, viewport, with_limit), the same ones the product uses. Nothing was edited.
- Result claims: every claim below points to a log in D:/wt-data/nanprobe-v02-1219 that exists.
- Operator-facing lines: the log lines describe this run at this commit.
- Assertions: the test passed (1 passed), and the probe prints the delivered, expectedA and expectedB sets for every filter, so the comparison is reached and not only set up.

## Step 1 (p-01-before.txt, verbatim)
```
23730b73d63f448380cf5ee03deb9edd7febb505
rc=0
rc=0
/c above floor
/d above floor
rc=0
```
Porcelain was empty. The floor check passed again before the build, before the run and after the run.

## p-02-copies.txt (verbatim)
```
13461 D:/wt/nanprobe-v02-23730b73/engine/tests/nan_row_group_statistics_probe.rs
4858 D:/wt-data/nanprobe-v02-1219/files/s1.parquet
6363 D:/wt-data/nanprobe-v02-1219/files/s2.parquet
6293 D:/wt-data/nanprobe-v02-1219/files/s3.parquet
90aaccb3b569c6351e5072980843c362c9436d88b19e09dba922f1585576a1e2 *D:/wt/nanprobe-v02-23730b73/engine/tests/nan_row_group_statistics_probe.rs
c5d8f52e58a5a8c19ddd22ce8cc9f8f8c4957b15456353a2913832f1324518c7 *D:/wt-data/nanprobe-v02-1219/files/s1.parquet
a0b0f01ab7e9f53de1aba1a68145a2e44f64996cf7d68aea3af8352c6f512c24 *D:/wt-data/nanprobe-v02-1219/files/s2.parquet
ef6b2fe291edcdc92af3f44160c372359e1df7f011658cce1e21f9e8bc7660a0 *D:/wt-data/nanprobe-v02-1219/files/s3.parquet
```
All four sizes and hashes equal the brief's.

## p-03-versions.txt (verbatim)
```
name = "arrow"
version = "58.4.0"
--
name = "duckdb"
version = "1.10505.0"
--
name = "libduckdb-sys"
version = "1.10505.0"
--
name = "parquet"
version = "58.4.0"
---
# Bundled DuckDB on Windows: see engine/Cargo.toml, above the `duckdb` dependency.
[env]
"CXX_x86_64-pc-windows-msvc" = "clang-cl"
"CXXFLAGS_x86_64-pc-windows-msvc" = "-DDUCKDB_STATIC_BUILD"
```
The "---" line is my separator between the Cargo.lock lines and the whole .cargo/config.toml.

## Files and row-group statistics (verbatim from p-06-run.log)
- s1: D:/wt-data/nanprobe-v02-1219/files/s1.parquet, 4858 bytes, sha256 c5d8f52e58a5a8c19ddd22ce8cc9f8f8c4957b15456353a2913832f1324518c7
  - `FILE S1 row_groups=1`
  - `FILE S1 group 0 column f physical_type=DOUBLE statistics present: min=-2.0 (bits 0xc000000000000000, is_nan=false) max=-1.0 (bits 0xbff0000000000000, is_nan=false) null_count=Some(0) distinct=None`
- s2: .../s2.parquet, 6363 bytes, sha256 a0b0f01ab7e9f53de1aba1a68145a2e44f64996cf7d68aea3af8352c6f512c24
  - `FILE S2 row_groups=2`
  - `FILE S2 group 0 rows=2`
  - `FILE S2 group 0 column f physical_type=DOUBLE statistics present: min=-2.0 (bits 0xc000000000000000, is_nan=false) max=-2.0 (bits 0xc000000000000000, is_nan=false) null_count=Some(0) distinct=None`
  - `FILE S2 group 1 rows=3`
  - `FILE S2 group 1 column f physical_type=DOUBLE statistics present: min=1.0 (bits 0x3ff0000000000000, is_nan=false) max=3.0 (bits 0x4008000000000000, is_nan=false) null_count=Some(0) distinct=None`
- s3: .../s3.parquet, 6293 bytes, sha256 ef6b2fe291edcdc92af3f44160c372359e1df7f011658cce1e21f9e8bc7660a0
  - `FILE S3 row_groups=2`
  - `FILE S3 group 0 rows=2`
  - `FILE S3 group 0 column f physical_type=FLOAT statistics present: min=-2.0 (bits 0xc0000000, is_nan=false) max=-2.0 (bits 0xc0000000, is_nan=false) null_count=Some(0) distinct=None`
  - `FILE S3 group 1 rows=3`
  - `FILE S3 group 1 column f physical_type=FLOAT statistics present: min=1.0 (bits 0x3f800000, is_nan=false) max=3.0 (bits 0x40400000, is_nan=false) null_count=Some(0) distinct=None`

## Per-file tables
Each cell is the delivered ids, taken from the log's `delivered=[...]`. The match column is the log's `=> matches ...` text, and it was the same for plain, bbox and limit in every row. Every filter ended `Ok (None)`.

Opens: S1 `S1 OPEN Ok; file_schema type of f = Float64`. S2 `S2 OPEN Ok; file_schema type of f = Float64`. S3 `S3 OPEN Ok; file_schema type of f = Float32`.

**S1**

| filter | plain | bbox | limit 10 | expectedA | expectedB | matches |
|---|---|---|---|---|---|---|
| f > 0 | [] | [] | [] | [2] | [] | B (IEEE) |
| f >= 0 | [] | [] | [] | [2] | [] | B (IEEE) |
| f > 1e200 | [] | [] | [] | [2] | [] | B (IEEE) |
| NOT (f > 0) | [1, 2, 3] | [1, 2, 3] | [1, 2, 3] | [1, 3] | [1, 2, 3] | B (IEEE) |
| f <> 1 | [1, 2, 3] | [1, 2, 3] | [1, 2, 3] | [1, 2, 3] | [1, 2, 3] | A and B |

**S2** (Float64, 2 row groups)

| filter | plain | bbox | limit 10 | expectedA | expectedB | matches |
|---|---|---|---|---|---|---|
| f > 0 | [3, 4, 5] | [3, 4, 5] | [3, 4, 5] | [2, 3, 4, 5] | [3, 5] | NEITHER |
| f >= 0 | [3, 4, 5] | [3, 4, 5] | [3, 4, 5] | [2, 3, 4, 5] | [3, 5] | NEITHER |
| f > 1e200 | [] | [] | [] | [2, 4] | [] | B (IEEE) |
| NOT (f > 0) | [1] | [1] | [1] | [1] | [1, 2, 4] | A (NaN above all, equals NaN) |
| f <> 1 | [1, 2, 4, 5] | [1, 2, 4, 5] | [1, 2, 4, 5] | [1, 2, 4, 5] | [1, 2, 4, 5] | A and B |

**S3** (Float32, 2 row groups): the rows are identical to S2's, including the opens-as-Float32 line above.

| filter | plain | bbox | limit 10 | expectedA | expectedB | matches |
|---|---|---|---|---|---|---|
| f > 0 | [3, 4, 5] | [3, 4, 5] | [3, 4, 5] | [2, 3, 4, 5] | [3, 5] | NEITHER |
| f >= 0 | [3, 4, 5] | [3, 4, 5] | [3, 4, 5] | [2, 3, 4, 5] | [3, 5] | NEITHER |
| f > 1e200 | [] | [] | [] | [2, 4] | [] | B (IEEE) |
| NOT (f > 0) | [1] | [1] | [1] | [1] | [1, 2, 4] | A (NaN above all, equals NaN) |
| f <> 1 | [1, 2, 4, 5] | [1, 2, 4, 5] | [1, 2, 4, 5] | [1, 2, 4, 5] | [1, 2, 4, 5] | A and B |

Same as main: yes

## p-07-compare.txt (whole)
```
kept lines main=67 v02=67
differ 0
```
The script is D:/wt-data/nanprobe-v02-1219/cmp.js. It compared the kept `FILE `, `====`, `S1 `, `S2 ` and `S3 ` lines of the two logs, with each files folder replaced by FILES.

Whether any row group's NaN rows were left out where another group's were kept, under the same filter in the same file: yes. In S2 and S3, under `f > 0` and `f >= 0`, the ids delivered are [3, 4, 5]. Id 4 is the group 1 NaN row, and it is kept. Id 2 is the group 0 NaN row, and it is left out. This is the same under plain, bbox and limit.

## My reading (labelled reading, not measurement)
- The row-group statistics in all three files are numeric only, with is_nan=false on every min and max. The statistics do not record that NaN rows exist.
- Under `f > 0` and `f >= 0`, group 0 (max -2) appears to be pruned by its statistics, which would drop its NaN row (id 2). Group 1 is scanned, and its NaN row (id 4) passes the predicate. This is why neither expected set matches.
- `f > 1e200` delivers nothing in both groups, matching the IEEE reading. `NOT (f > 0)` delivers only id 1, which matches reading A.
- `f <> 1` is the same under A and B. S1, with one group, is consistent with B.
- Float32 behaves the same as Float64. The bbox and limit variants never change the ids.

## Build and run
- **Build:**
  - Command: `cd D:/wt/nanprobe-v02-23730b73 && powershell.exe -NoProfile -ExecutionPolicy Bypass -File ~/Development/Claude/machine/machine.ps1 hold shared -Project SpatialIDE -What "nan probe v0.2: build" -Minutes 60 -MaxWaitMinutes 60 >> D:/wt-data/nanprobe-v02-1219/m-04-hold.txt 2>&1 && CARGO_TARGET_DIR=D:/wt-targets/nanprobe-v02-1219 TMP=D:/wt-data/nanprobe-v02-1219/tmp TEMP=D:/wt-data/nanprobe-v02-1219/tmp CARGO_BUILD_JOBS=16 RUST_TEST_THREADS=16 NANPROBE_FILES=D:/wt-data/nanprobe-v02-1219/files timeout 3600 cargo test --locked -p spatial-engine --test nan_row_group_statistics_probe --no-run > D:/wt-data/nanprobe-v02-1219/p-04-norun.log 2>&1 ; rc=$? ; powershell.exe ... release -Project SpatialIDE >> D:/wt-data/nanprobe-v02-1219/m-04-hold.txt 2>&1 ; echo "rc=$rc" >> D:/wt-data/nanprobe-v02-1219/p-04-norun.log`
  - rc=0. Cargo reported "Finished `test` profile [unoptimized + debuginfo] target(s) in 8m 39s".
  - Started about 03:02:48Z (my own date call just before the build). It ended at about 03:11:37Z, the hold-wait time recorded in the run's waiting line.
- **Run:**
  - Command: the same shape, with the hold -What "nan probe v0.2: run" -Minutes 15 -MaxWaitMinutes 60 into m-06-hold.txt. It ran `timeout 900 cargo test --locked -p spatial-engine --test nan_row_group_statistics_probe -- --nocapture --test-threads=1 > D:/wt-data/nanprobe-v02-1219/p-06-run.log 2>&1`, then released the hold and wrote `rc=$rc` to the log.
  - rc=0. The test result was `1 passed; 0 failed ... finished in 0.38s`.
  - Started 2026-12-19T03:11:45Z (p-05-start.txt). The hold waited until the previous holder's turn ended. The run ended 04:24:22 local (+0100), which is 03:24:22Z, from the log's mtime.
  - The run waited about 12.5 minutes in its hold, all of it behind SpatialIDE's own other probe run.
  - No nonzero end, so there are no last-30-lines to quote.

## Hold lines (masked)
- **m-04-hold.txt (verbatim):**
```
MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:70180 also=bash.exe:65252 (commands started from now on inherit it; release when done)
MACHINE_RELEASED project=SpatialIDE shell=bash.exe:70180 affinity=FFFF (cores 0-15)
```
- **m-06-hold.txt:**
  - It has twelve identical waiting lines: `MACHINE_WAITING shared: turn of SpatialIDE held by pid 78548 since 2026-12-19T03:11:37.996Z`. The holder is SpatialIDE, so no other project's name needs masking. The lines carry no times of their own.
  - Then:
```
MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:83704 also=bash.exe:60056 (commands started from now on inherit it; release when done)
MACHINE_RELEASED project=SpatialIDE shell=bash.exe:83704 affinity=FFFF (cores 0-15)
```
- The hold files have no timestamps of their own, apart from the 03:11:37.996Z in the waiting lines.

## Step 7
- HEAD is 23730b73d63f448380cf5ee03deb9edd7febb505. Porcelain is exactly `?? engine/tests/nan_row_group_statistics_probe.rs`. The floor check printed `/c above floor` and `/d above floor`.
- Processes with `nanprobe-v02` in the command line: only a powershell.exe, pid 4452, which was my own listing query. Nothing was stopped, and no process of mine was left running.
- The test file, the parquet copies and the target are left in place.

## Files I wrote
- In WT: engine/tests/nan_row_group_statistics_probe.rs (untracked).
- In D:/wt-data/nanprobe-v02-1219: files/s1.parquet, files/s2.parquet, files/s3.parquet, p-01-before.txt, p-02-copies.txt, p-03-versions.txt, p-04-norun.log, p-05-start.txt, p-06-run.log, p-07-compare.txt, p-08-after.txt, cmp.js, m-04-hold.txt, m-06-hold.txt, and the tmp folder.
- D:/wt-targets/nanprobe-v02-1219 (the build target).
- The report was not written to its REPORT PATH, per the instruction that the final message is the report.

## Departures from the brief
- The p- file numbers skip some values: the build is p-04, the run is p-06 (p-05 holds the run start time), the compare is p-07, and p-08 is the after-state.
- I added p-05-start.txt, p-08-after.txt and cmp.js, which the brief did not name.
- The compare script also prints a `kept lines main=67 v02=67` line before `differ 0`. The brief asked for a last line `differ N`, and that line is last.
- The build start and end times are from my date calls and the hold-wait time, since the hold files carry no times.
- The run's end time comes from the log file's mtime, not from a date call.

No call was refused.
