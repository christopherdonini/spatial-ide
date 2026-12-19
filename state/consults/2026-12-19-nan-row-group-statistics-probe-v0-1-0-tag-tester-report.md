**A consult, not gate evidence:** The tester's run of the NaN probe on the v0.1.0 tag's source, ordered by ADV-2026-12-19-06 item 2 (`state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-06-the-nan-probes-result-what-is-ordered-at-once-before-the-class-is-ruled.md`) on node `nan-rows-returned-by-a-greater-than-filter-on-a-float-column`: the probe of the run on main (`state/consults/2026-12-19-nan-row-group-statistics-probe-tester-report.md`) over the same three files, in the worktree D:/wt/nanprobe-v010-b391e436 at the v0.1.0 tag b391e43622056324c56d35cc33065305140a8415, uncommitted.

*Custodian's filing note (2026-12-19): the tester's hand-back, whole, as it arrived (9948 bytes, sha256 0c6cbf651a17c2fb079443133fcbbc76e547f2fba4ff0cdc6063cea3ec3afc5b); claude-sonnet-5-5 alone by the facts script, its calls on the main checkout by working folder only. I read its run log `D:/wt-data/nanprobe-v010-1219/p-06-run.log` for its end (2654 bytes, one test passed, rc=0) and its compare file `D:/wt-data/nanprobe-v010-1219/p-07-compare.txt` for its last line, `differ 51`. Nothing in it is a ruling.*

---

NAN PROBE v0.1.0 at b391e436: same as main no; one group's NaN rows left out where another's kept no; stats hold NaN no; Float32 same no; area or limit changes the ids no

(Read the first line with care: at the v0.1.0 tag the engine refuses to open all three files, so no filter was admitted and no id was delivered. "no" on the last three is "not observable here", not a measured agreement. The question of whether the v0.1.0 engine gives the same rows is unanswered with these point files.)

Model: I am Sonnet 5.5 (from my environment note); no model override; no context handoff. Four failure classes for this harness (paraphrase): (1) interface: the probe calls the engine's public API (Dataset::open, AdmittedPredicate::admit, ViewportQuery, stream_with_cancel, next_into), the same calls as on main, with no adaptation needed; (2) every result claim points to a file listed below; (3) the lines below describe this run at b391e436; (4) the test only prints and asserts nothing, so "ok" means "ran", not "passed a check". Because open was refused, the run never reached the filters. No token usage figures at hand.

STEP 1 (p-01-before.txt, verbatim)
b391e43622056324c56d35cc33065305140a8415
rc=0
rc=0   (porcelain empty)
/c above floor
/d above floor
rc=0

P-02-COPIES.TXT (verbatim)
13461 D:/wt/nanprobe-v010-b391e436/engine/tests/nan_row_group_statistics_probe.rs
90aaccb3b569c6351e5072980843c362c9436d88b19e09dba922f1585576a1e2 *(same path)
13461 D:/wt-data/nanprobe-v010-1219/original.rs
90aaccb3b569c6351e5072980843c362c9436d88b19e09dba922f1585576a1e2 *(same path)
4858 D:/wt-data/nanprobe-v010-1219/files/s1.parquet
c5d8f52e58a5a8c19ddd22ce8cc9f8f8c4957b15456353a2913832f1324518c7 *(same path)
6363 D:/wt-data/nanprobe-v010-1219/files/s2.parquet
a0b0f01ab7e9f53de1aba1a68145a2e44f64996cf7d68aea3af8352c6f512c24 *(same path)
6293 D:/wt-data/nanprobe-v010-1219/files/s3.parquet
ef6b2fe291edcdc92af3f44160c372359e1df7f011658cce1e21f9e8bc7660a0 *(same path)
All sizes and hashes match the brief.

P-03-VERSIONS.TXT (verbatim)
name = "arrow" / version = "58.4.0"
name = "duckdb" / version = "1.10505.0"
name = "libduckdb-sys" / version = "1.10505.0"
name = "parquet" / version = "58.4.0"
ls: cannot access 'D:/wt/nanprobe-v010-b391e436/.cargo': No such file or directory  (no .cargo/config.toml)

ADAPTED TEST FILE: none was needed. Every call the probe uses exists at this source, so the file is the byte copy: 13461 bytes, sha256 90aaccb3b569c6351e5072980843c362c9436d88b19e09dba922f1585576a1e2. The diff against original.rs is empty (diff rc=0, p-04-adapt.txt). The whole file is the probe at D:/wt/nanprobe-c9f2e354/engine/tests/nan_row_group_statistics_probe.rs, identical to D:/wt-data/nanprobe-v010-1219/original.rs, so I do not repeat it here. Last diff: empty.

EACH FILE (verbatim from p-06-run.log; "FILES" stands for the files folder)
- S1: D:/wt-data/nanprobe-v010-1219/files\s1.parquet, 4858 bytes, sha256 c5d8f52e...8c7. row_groups=1. Group 0, 3 rows, column f DOUBLE: min=-2.0 (bits 0xc000000000000000, is_nan=false) max=-1.0 (bits 0xbff0000000000000, is_nan=false) null_count=Some(0) distinct=None
- S2: s2.parquet, 6363 bytes, sha256 a0b0f01a...c24. row_groups=2. Group 0, 2 rows, DOUBLE: min=-2.0 max=-2.0, is_nan=false, null_count=Some(0). Group 1, 3 rows, DOUBLE: min=1.0 (bits 0x3ff0000000000000) max=3.0 (bits 0x4008000000000000), is_nan=false, null_count=Some(0).
- S3: s3.parquet, 6293 bytes, sha256 ef6b2fe2...0a0. row_groups=2. Group 0, 2 rows, FLOAT: min=-2.0 (bits 0xc0000000) max=-2.0, is_nan=false. Group 1, 3 rows, FLOAT: min=1.0 (bits 0x3f800000) max=3.0 (bits 0x40400000), is_nan=false, null_count=Some(0).
The statistics are identical to main's. None holds NaN, and all null_counts are 0.

PER-FILE TABLES (open, then filters). For all three files, verbatim:
S1 OPEN refused: geo metadata: geometry_types ["Point"] include non-polygon types; this slice reads polygons only
S2 OPEN refused: (same text)
S3 OPEN refused: (same text)

| file | filter | plain | bbox | limit | expected A | expected B | matches |
|---|---|---|---|---|---|---|---|
| S1, S2, S3 | all five | not reached (open refused) | not reached | not reached | not computed (printed after open) | not computed | none |

The probe returns after the refused open, so no filter line, expected set or match line was printed. The expected sets are on main's log (D:/wt-data/nanprobe-1219/p-04-run.log).

Same as main: no. The difference is at open. Main opens all three files and delivers rows. v0.1.0 refuses to open them. In the comparison, 48 main-only lines are the open-Ok and filter lines, and 3 tag-only lines are the open refusals.

P-07-COMPARE.TXT (the 48 MAIN-ONLY lines, trimmed to the filter text and result)
- S1 OPEN Ok (Float64), then 15 filter lines. S2 OPEN Ok (Float64), then 15. S3 OPEN Ok (Float32), then 15.
- Main, `f > 0` and `f >= 0` on S2 and S3, all three variants: delivered=[3, 4, 5], expectedA=[2, 3, 4, 5], expectedB=[3, 5] => matches NEITHER.
- Main, `f > 1e200` on S2 and S3: delivered=[]. `NOT (f > 0)` on S2 and S3: delivered=[1]. `f <> 1` on S2 and S3: delivered=[1, 2, 4, 5].
- Main, S1: `f > 0`, `f >= 0` and `f > 1e200` deliver [], `NOT (f > 0)` delivers [1, 2, 3], `f <> 1` delivers [1, 2, 3]. Every filter line gives the same ids in the plain, bbox and limit variants.
- 3 TAG-ONLY lines: the three "OPEN refused" lines above.
- Last line: differ 51
(The full text is in D:/wt-data/nanprobe-v010-1219/p-07-compare.txt. I trimmed the repeated per-line text only.)

Whether any row group's NaN rows were left out where another group's were kept, under the same filter in the same file: no (at v0.1.0 no filter ran, so nothing is observed; on main, S2 and S3 do this for `f > 0` and `f >= 0`: ids 4 kept, id 2 left out).

MY READING (labelled so): the open refusal is a product difference. v0.1.0's geo-metadata check admits polygons only, and the probe's files declare geometry_types ["Point"]. Main accepts them. So the probe cannot say anything about v0.1.0's NaN handling with these files. To test v0.1.0 you would need the same f values on polygon geometries, which this brief forbids me to change. The row-group statistics in the files were written by the shared writer, so they are the same on both sources and carry no NaN. I did not adapt the files, so I did not force this.

BUILDS AND RUNS
- Build (p-05-norun.log): `cd D:/wt/nanprobe-v010-b391e436 && powershell.exe -NoProfile -ExecutionPolicy Bypass -File ~/Development/Claude/machine/machine.ps1 hold shared -Project SpatialIDE -What "nan probe v0.1.0: build" -Minutes 60 -MaxWaitMinutes 60 >> D:/wt-data/nanprobe-v010-1219/m-05-hold.txt 2>&1 && CARGO_TARGET_DIR=D:/wt-targets/nanprobe-v010-1219 TMP=D:/wt-data/nanprobe-v010-1219/tmp TEMP=D:/wt-data/nanprobe-v010-1219/tmp CARGO_BUILD_JOBS=16 RUST_TEST_THREADS=16 NANPROBE_FILES=D:/wt-data/nanprobe-v010-1219/files timeout 3600 cargo test --locked -p spatial-engine --test nan_row_group_statistics_probe --no-run > D:/wt-data/nanprobe-v010-1219/p-05-norun.log 2>&1 ; rc=$? ; powershell.exe ... release -Project SpatialIDE >> D:/wt-data/nanprobe-v010-1219/m-05-hold.txt 2>&1 ; echo "rc=$rc" >> D:/wt-data/nanprobe-v010-1219/p-05-norun.log`. Exit 0; "Finished `test` profile ... in 12m 35s". It ended at about 03:24:15Z (file mtime), so it started about 03:11Z. One build only.
- Run (p-06-run.log): same shape, hold "nan probe v0.1.0: run", -Minutes 15, `timeout 900 cargo test --locked -p spatial-engine --test nan_row_group_statistics_probe -- --nocapture --test-threads=1`, into p-06-run.log. Exit 0; "1 passed ... finished in 0.10s". Ended about 03:24:28Z. The hold file has no start time. I give the end from the file mtime only.

HOLD LINES (m-05-hold.txt, masked)
- 8 times: MACHINE_WAITING shared: turn of SpatialIDE held by pid 70180 since 2026-12-19T03:02:52.424Z (waited, as expected)
- MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:78548 also=bash.exe:61516 (commands started from now on inherit it; release when done)
- MACHINE_RELEASED project=SpatialIDE shell=bash.exe:78548 affinity=FFFF (cores 0-15)
m-06-hold.txt: MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:49468 also=bash.exe:63520 ...; MACHINE_RELEASED project=SpatialIDE shell=bash.exe:49468 affinity=FFFF (cores 0-15). The hold lines carry no times beyond the one above.

STEP 8 (p-08-after.txt): HEAD b391e43622056324c56d35cc33065305140a8415; porcelain is exactly "?? engine/tests/nan_row_group_statistics_probe.rs"; /c above floor; /d above floor. Processes with nanprobe-v010 in the command line: only my own powershell.exe pid 43788 (the lookup itself). I stopped none. The test file, the parquet files and the target are left in place.

FILES I WROTE
D:/wt/nanprobe-v010-b391e436/engine/tests/nan_row_group_statistics_probe.rs (untracked); in D:/wt-data/nanprobe-v010-1219: original.rs, files/s1.parquet, s2.parquet, s3.parquet, tmp/ (the probe wrote into it only through cargo), p-01-before.txt, p-02-copies.txt, p-03-versions.txt, p-04-adapt.txt, p-05-norun.log, p-06-run.log, p-07-compare.txt, p-08-after.txt, m-05-hold.txt, m-06-hold.txt, compare.js. The target folder D:/wt-targets/nanprobe-v010-1219 was filled by cargo. I made no git write.

DEPARTURES FROM THE BRIEF
- The step 4 diff and sha go in p-04-adapt.txt, and p-03 was written by one grep command. Step 7's output is p-07 and step 8's is p-08, not the NN placeholder.
- No adaptation was needed, so there is no second diff or build.
- Hold start times are not in the m- files. I give end times from file mtimes only, and the build's start from its reported duration.
- The compare script also prints a MAIN-ONLY or TAG-ONLY prefix on each line, as the brief asked for a mark.
- Time budget was not exceeded.

REPORT PATH: state/consults/2026-12-19-nan-row-group-statistics-probe-v0-1-0-tag-tester-report.md (not written by me; the caller files this message.)

No call was refused.
