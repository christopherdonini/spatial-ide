COVTRIAL STEPS 4-7: STOPPED at step 5: stop 14 (the plan's section 6 item 14). The make driver found no result line in its child's output, though the child had made S and read it back correctly. The cause is in the probe's parsing of a child's output, not in the data. I did not retry, and I did not change the probe. Steps 6 and 7 were not started.

Part-one state at the stop:
- Build exit 0.
- Files: 1 of 10 made (S). S's read-back is ok.
- R1, R2 and R3 were not run.
- Probe hash held yes (07f2bc65...6ba6, checked before step 4 and unchanged; I did not touch it).
- Floors held yes, at every check including after the stop.
- Porcelain after the stop shows only `?? engine/tests/covtrial_probe.rs` (no stop 3).

## Checks before step 4 (log: D:/wt-data/covtrial-1221/logs/t-05-pre4.log)
```
2026-12-22T12:52:05Z
d9be1ca76ab973c70daa66c7f5312f914088828f
?? engine/tests/covtrial_probe.rs
07f2bc650a088e2bae901a7329946e7eb7a73cf5a7c1b605ce52e9e5706c7ba6 *D:/wt/covtrial-1221/engine/tests/covtrial_probe.rs
AREA_SETTING_SET.sql: OK
B.sql: OK
BE.sql: OK
FLOAT_FILTER_RESET.sql: OK
FLOAT_FILTER_SET.sql: OK
G.sql: OK
LE.sql: OK
ORDER.sql: OK
T.sql: OK
T0.sql: OK
TILE.sql: OK
sumrc=0
/c above floor
/d above floor
```
- The brief (12803 bytes) and the two rulings' copies (2575 and 1813 bytes) matched their stated sha256 values before I read them.
- The shell-app check for the human's app printed "INFO: No tasks are running which match the specified criteria." I ran it once, early, though the brief asks for it only before steps 8 to 10.
- My first command of part one was at about 12:52Z.

## Step 4, the build
- Start 12:52Z (the first line of t-05-pre4.log is 12:52:05Z). End 2026-12-22T13:08:50Z (t-07-end4.log). The cargo report says it finished in 16m 28s.
- Hold line (logs/m-01-hold.txt), whole:
```
MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:66056 also=bash.exe:37400 (commands started from now on inherit it; release when done)
MACHINE_RELEASED project=SpatialIDE shell=bash.exe:66056 affinity=FFFF (cores 0-15)
```
- Command (after the PREFIX with `COVTRIAL_SQL` and `COVTRIAL_FILES`): `timeout 3600 cargo test --release --locked -p spatial-engine --features fixture --test covtrial_probe --no-run`. Hold 60 minutes.
- Exit code 0. Log logs/t-06-build.log is 5814 bytes, with no warnings and no errors. Last lines:
```
   Compiling spatial-engine v0.0.0 (D:\wt\covtrial-1221\engine)
    Finished `release` profile [optimized + debuginfo] target(s) in 16m 28s
  Executable tests\covtrial_probe.rs (D:/wt-targets/covtrial-1221\release\deps\covtrial_probe-ebacd568153a27aa.exe)
rc=0
```
- After step 4: porcelain only the probe, floors above (t-07-end4.log).
- **Features.** `--features fixture`. I took it from engine/Cargo.toml: its `[features]` table defines `fixture`, and its `[dev-dependencies]` has `spatial-engine = { path = ".", features = ["fixture"] }`, which is how the integration tests get it. The same flag appears in the repo's own command `cargo test -p spatial-engine --features fixture` (for example governance/forms/engine/B1-PROJECTION-PREREGISTRATION.md).
- **Point where I read the brief another way.** The brief and the plan write `-p spatial_engine`. The package's name in engine/Cargo.toml is `spatial-engine` (the library is `spatial_engine`), so I wrote `-p spatial-engine`. This changes nothing a test does.

## Step 5, the files
- Pre-step check (logs/t-08-pre5.log): `2026-12-22T13:08:55Z`, `/c above floor`, `/d above floor`.
- Start about 13:08:55Z. End 2026-12-22T13:09:20Z (logs/t-10-end5.log). The child that made S reports it finished in 10.27 s.
- Hold line (logs/m-02-hold.txt):
```
MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:82556 also=bash.exe:60664 (commands started from now on inherit it; release when done)
MACHINE_RELEASED project=SpatialIDE shell=bash.exe:82556 affinity=FFFF (cores 0-15)
```
- Command: `COVTRIAL_RUN=make timeout 1800 cargo test --release --locked -p spatial-engine --features fixture --test covtrial_probe drive_make -- --test-threads=1 --nocapture`. Hold 30 minutes.
- Exit code 2. Log logs/t-09-make.log is 641 bytes, whole:
```
    Finished `release` profile [optimized + debuginfo] target(s) in 0.54s
     Running tests\covtrial_probe.rs (D:/wt-targets/covtrial-1221\release\deps\covtrial_probe-ebacd568153a27aa.exe)

running 1 test
test drive_make ... /c above floor
/d above floor
COVTRIAL-STOP	14	trial make.S.-.-.-.- printed no result line
COVTRIAL-STOP	14	trial make.S.-.-.-.- printed no result line
error: test failed, to rerun pass `-p spatial-engine --test covtrial_probe`

Caused by:
  process didn't exit successfully: `D:/wt-targets/covtrial-1221\release\deps\covtrial_probe-ebacd568153a27aa.exe drive_make --test-threads=1 --nocapture` (exit code: 2)
rc=2
```
(The stop line appears twice because `stop` prints it to both stdout and stderr, and the log takes both.)

out/STOP.txt, whole: `COVTRIAL-STOP	14	trial make.S.-.-.-.- printed no result line`

## What the child printed (D:/wt-data/covtrial-1221/tmp/child.out, whole; child.err is empty)
```
running 1 test
test child_cell ... COVTRIAL-RESULT	file=S	facts=features=100000 vertices=10465165	rows=100000	rows_expected=100000	rows_ok=true	groups=13	groups_expected=13	groups_ok=true	first_kind=0	first_kind_expected=0	first_kind_ok=true	bytes=151629665	sha256=fe61e704fcc01d40b0e453d81a4987fc23862dcc38d62bd1f9635d124433ac7a
ok

test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 6 filtered out; finished in 10.27s
```

## My reading of the cause (a reading, not a retry)
- With `--nocapture` the Rust test harness prints `test child_cell ... ` on the same line before the test's own output. So the child's `COVTRIAL-RESULT` line does not begin its line.
- In `run_child` of the probe, the driver looks for the result with `text.lines().find(|l| l.starts_with("COVTRIAL-RESULT\t"))`, and for a child's stop with `starts_with("COVTRIAL-STOP")`. Both fail on a line that begins `test child_cell ... `.
- So the driver reported stop 14 although the child exited 0 and made and read back S correctly. The same fault would stop every child cell of every driver (R1 to R6), and a child's own stop line would be missed the same way.
- I read this from the output above only. I did not run anything to test the reading.

## S as made (stays on disk)
- Read-back line (from the child's result): rows 100000 of 100000, groups 13 of 13, first-kind rows 0 of 0, all three ok=true. Facts: features=100000 vertices=10465165.
- D:/wt-data/covtrial-1221/files/S.parquet, 151629665 bytes, sha256 fe61e704fcc01d40b0e453d81a4987fc23862dcc38d62bd1f9635d124433ac7a (`sha256sum` agrees with the child's own figure).
- Not made: SF, BF, BF1, BA, P, FC, FI32, FI64, FDEC. The driver stopped before writing out/make.tsv and out/files-sha256.tsv. Neither file exists, so a later step that reads files-sha256.tsv would stop (stop 0, "the make step has not run"). The driver's stop came before its own recording of S.
- No `make.tsv` or manifest row for S exists; the hash above is from the child's output and my `sha256sum`.
- A second make run would stop at S ("the make step never overwrites a file", stop 0). So a retry needs a ruling on S's file and on the probe change, both the advisor's.

## What the next step needs (for the advisor, not decided by me)
- A change to the probe that finds a child's result and stop lines anywhere in a line (or runs the child without the harness's `test ... ` prefix), then the reviewer's read of that change, then a rebuild of step 4. That is a probe change; the brief forbids me to make one.
- A ruling on S.parquet (keep as made and have the manifest record it, or other), since the make step does not overwrite and nothing of mine may remove it.
- Nothing runs now. No step of mine is running.

## Limits the report names
- S is in raster order, and the trial shows nothing for a file in no spatial order (ADV-2026-12-21-14 item 5).
- Cancel latency, lease occupancy and a cold cache are not measured (item 6).
- The two filter predicates and SF's NaN pattern did not pass admission (item 7).

REPORT PATH: state/consults/2026-12-22-covering-value-fault-the-trial-run-steps-4-to-11-tester-report.md

No call was refused.

---

The custodian's note, not the tester's words: the report whole as it arrived, its lines without the two-space indent the message frame adds (8270 bytes, sha256 3bb705b1d35e32cf8e2ad12c842a2b2e9e2ea9d974016efae2b91584fd128d14). Its REPORT PATH line names the trial's final report, which is filed later under that name; this one is the report on the stop, filed under its own name by ADV-2026-12-22-03 item 6. The custodian read the probe's two searches and the child's first line, and they are as the report says.
