COVTRIAL STEPS 4-7: DONE; build exit 0; files 10 read back ok yes; R1 checks pass yes (67 checks, 0 failed); R2 G and B agree yes (9 of 9 pairs); R3 ran 32 cells, exit 0, no stop; probe hash held yes; floors held yes

This is the second pass of part one, under ADV-2026-12-22-03. The probe is b0500f4a53b36c192abf0d152fcc14c63fc8ce0e1356b555e728654a95801326 (the one-line change), which I did not touch. Steps 8 to 11 were not started. Nothing of mine is running. I did not repeat my report on the first stop.

## Checks before the second build (logs/t-14-pre4b.log)
```
2026-12-22T13:15:33Z
d9be1ca76ab973c70daa66c7f5312f914088828f
?? engine/tests/covtrial_probe.rs
b0500f4a53b36c192abf0d152fcc14c63fc8ce0e1356b555e728654a95801326 *D:/wt/covtrial-1221/engine/tests/covtrial_probe.rs
(eleven sql files: OK, sumrc=0)
/c above floor
/d above floor
stoplines=1
```
- Before this I copied tmp/child.out with `cp -n` (exit 0) to logs/t-13-child-out-first.txt. out/STOP.txt held 1 line before the build.
- My first command of this message was at about 13:15Z.

## Step 4, the build again (same target, same features)
- Features: `--features fixture`, the package `-p spatial-engine`, as in the first pass.
- Hold line (logs/m-03-hold.txt, -MaxWaitMinutes 90): six `MACHINE_WAITING shared: turn of SpatialIDE held by pid 39928 since 2026-12-22T13:11:03.981Z` lines, then
```
MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:59220 also=bash.exe:27812 (commands started from now on inherit it; release when done)
MACHINE_RELEASED project=SpatialIDE shell=bash.exe:59220 affinity=FFFF (cores 0-15)
```
- Start about 13:15:40Z. End 2026-12-22T13:21:56Z (logs/t-16-end4b.log). The log t-15-build2.log is 260 bytes (limit 5242880), with no warning and no error. Whole:
```
   Compiling spatial-engine v0.0.0 (D:\wt\covtrial-1221\engine)
    Finished `release` profile [optimized + debuginfo] target(s) in 27.10s
  Executable tests\covtrial_probe.rs (D:/wt-targets/covtrial-1221\release\deps\covtrial_probe-ebacd568153a27aa.exe)
rc=0
```
- Porcelain after: only the probe.

## Step 5, the files again (into files-2)
- Pre-step check (logs/t-17-pre5b.log): 2026-12-22T13:21:56Z, both floors above, stoplines=1.
- Start about 13:21:56Z, end 2026-12-22T13:23:03Z (logs/t-19-end5b.log). The probe's own test run reports 52.20 s.
- Hold line (logs/m-04-hold.txt): `MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:76936 also=bash.exe:6988 ...` then `MACHINE_RELEASED project=SpatialIDE shell=bash.exe:76936 affinity=FFFF (cores 0-15)`.
- Command: `COVTRIAL_FILES=D:/wt-data/covtrial-1221/files-2 COVTRIAL_RUN=make timeout 1800 cargo test --release --locked -p spatial-engine --features fixture --test covtrial_probe drive_make -- --test-threads=1 --nocapture`; hold 30 minutes. Exit 0. The log logs/t-18-make2.log is 1663 bytes. Porcelain: only the probe. out/STOP.txt still 1 line.
- Before each file the probe printed `/c above floor` and `/d above floor` (ten times). Read-back lines, from the log:
```
PASS read-back of S: rows 100000 of 100000, row groups 13 of 13, first-kind rows 0 of 0
S facts: features=100000 vertices=10465165
PASS read-back of SF: rows 100000 of 100000, row groups 13 of 13, first-kind rows 0 of 0
PASS read-back of BF: rows 100000 of 100000, row groups 13 of 13, first-kind rows 13 of 13
PASS read-back of BF1: rows 100000 of 100000, row groups 13 of 13, first-kind rows 13 of 13
PASS read-back of BA: rows 100000 of 100000, row groups 13 of 13, first-kind rows 100000 of 100000
PASS read-back of P: rows 10000000 of 10000000, row groups 82 of 82, first-kind rows 0 of 0
PASS read-back of FC: rows 64 of 64, row groups 4 of 4, first-kind rows 14 of 14
PASS read-back of FI32: rows 64 of 64, row groups 4 of 4, first-kind rows 3 of 3
PASS read-back of FI64: rows 64 of 64, row groups 4 of 4, first-kind rows 3 of 3
PASS read-back of FDEC: rows 64 of 64, row groups 4 of 4, first-kind rows 3 of 3
```
- out/make.tsv (id, rows, groups, first-kind, bytes, sha256):
```
S	100000	13	0	151629665	fe61e704fcc01d40b0e453d81a4987fc23862dcc38d62bd1f9635d124433ac7a
SF	100000	13	0	152745984	4b609f76b2e4f8e315dc8a025143300f593c478323f04a60a5ad9f0b8bd2e4f6
BF	100000	13	13	152745984	06be02324e021be8194380aacd823a130fd498e837085fdbd53fafae6d855bee
BF1	100000	13	13	152746183	43da958fc27cd8ac3a30485a021ad78727066163c87e23f13fcd76d2658fb769
BA	100000	13	100000	151782711	ecd374021e32b099a6360f7383ca5be6fd0f349c5e4f09041ff34cb10ed149c1
P	10000000	82	0	391650294	58a93667fe7c4d302ccb8140df11b3f5f4c5bb685e0b11679125083d91f84f60
FC	64	4	14	11132	19e01a4a24ffe8b47c77891924d47ac30868e849d841994c8002593ff5704f03
FI32	64	4	3	10386	511b8cb578729c04d229a69d4122c4f1cacc682156ed567fb0b229b33ca0452c
FI64	64	4	3	11110	5c863e6f27fc0d3d3e39c280b9c52a440e9472a11e03ceba0a03c8048cc4edbe
FDEC	64	4	3	11174	db04ff43a245a885698af847c5b30597cde82b5aff043764f9ceb72e2313be61
```
  (out/make.tsv is 879 bytes; out/files-sha256.tsv, 769 bytes, holds id, sha256 and bytes.)
- **S compared with the first S** (`sha256sum`, in logs/t-19-end5b.log):
```
fe61e704fcc01d40b0e453d81a4987fc23862dcc38d62bd1f9635d124433ac7a *D:/wt-data/covtrial-1221/files/S.parquet
fe61e704fcc01d40b0e453d81a4987fc23862dcc38d62bd1f9635d124433ac7a *D:/wt-data/covtrial-1221/files-2/S.parquet
```
  The two are identical: comparison result yes (no stop). The first folder `files` was not read by the probe, changed or removed.

## Step 6, R1 then R2
- Pre-step check (logs/t-20-pre6.log): 2026-12-22T13:23:09Z, floors above, stoplines=1. End 2026-12-22T13:23:48Z (logs/t-22-end6.log). The test run reports 24.35 s.
- Hold line (logs/m-05-hold.txt): `MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:19636 also=bash.exe:20420 ...` then `MACHINE_RELEASED project=SpatialIDE shell=bash.exe:19636 affinity=FFFF (cores 0-15)`. Command as step 5 with `COVTRIAL_RUN=r1r2`, the test name `drive_r1_r2`, `timeout 900`, hold 15 minutes. Exit 0.
- logs/t-21-r1r2.log is 10531 bytes. Porcelain: only the probe. stoplines=1.
- The sha256 of all 10 files was checked before and after the step (stop 16): all PASS lines.
- **R1, whole (the checks, as the probe printed them; the 40 cells ran as listed in the log):**
```
R1: 40 cells
PASS R1 (i) FC: G's ids equal B's ids after the guards (G 10 ids, B 10 ids)
PASS R1 (i) S: G's ids equal B's ids after the guards (G 0 ids, B 0 ids)
PASS R1 (i) SF: G's ids equal B's ids after the guards (G 0 ids, B 0 ids)
PASS R1 (i) BF: G's ids equal B's ids after the guards (G 13 ids, B 13 ids)
PASS R1 (i) BF1: G's ids equal B's ids after the guards (G 13 ids, B 13 ids)
PASS R1 (i) BA: G's ids equal B's ids after the guards (G 100000 ids, B 100000 ids)
PASS R1 (i) P: G's ids equal B's ids after the guards (G 0 ids, B 0 ids)
PASS R1 (ii) S: G is empty (G 0 ids)
PASS R1 (ii) SF: G is empty (G 0 ids)
PASS R1 (ii) P: G is empty (G 0 ids)
PASS R1 (ii) BF: G equals the seeded rows (G 13 ids, seeded 13)
PASS R1 (ii) BF1: G equals the seeded rows (G 13 ids, seeded 13)
PASS R1 (ii) BA: G equals the seeded rows (G 100000 ids, seeded 100000)
PASS R1 (ii) FC: G equals the Rust model (G 10 ids, model 10)
PASS R1 (iii) FC NQ: T and G share no row (T 16 ids)
PASS R1 (iii) FC NQ: T is a subset of T0 (T 16 ids, T0 21 ids)
PASS R1 (iii) FC NQ: T equals the model (T 16 ids, model 16)
PASS R1 (iii) FC NQ: T0 equals the model of today's four comparisons (T0 21 ids, model 21)
OBSERVED FC NQ: T0 ids [1, 4, 5, 9, 10, 11, 12, 13, 17, 18, 19, 25, 26, 27, 28, 29, 33, 34, 35, 36, 37]; T ids [1, 9, 11, 12, 13, 17, 25, 26, 27, 28, 29, 33, 34, 35, 36, 37]
PASS R1 (iii) FC Q64: T and G share no row (T 2 ids)
PASS R1 (iii) FC Q64: T is a subset of T0 (T 2 ids, T0 3 ids)
PASS R1 (iii) FC Q64: T equals the model (T 2 ids, model 2)
PASS R1 (iii) FC Q64: T0 equals the model of today's four comparisons (T0 3 ids, model 3)
OBSERVED FC Q64: T0 ids [1, 9, 10]; T ids [1, 9]
PASS R1 (iii) S NQ: T and G share no row (T 25281 ids)
PASS R1 (iii) S NQ: T is a subset of T0 (T 25281 ids, T0 25281 ids)
PASS R1 (iii) S NQ: T equals the model (T 25281 ids, model 25281)
PASS R1 (iii) S NQ: T0 equals the model of today's four comparisons (T0 25281 ids, model 25281)
PASS R1 (iii) S Q64: T and G share no row (T 1600 ids)
PASS R1 (iii) S Q64: T is a subset of T0 (T 1600 ids, T0 1600 ids)
PASS R1 (iii) S Q64: T equals the model (T 1600 ids, model 1600)
PASS R1 (iii) S Q64: T0 equals the model of today's four comparisons (T0 1600 ids, model 1600)
PASS R1 (iii) SF NQ: T and G share no row (T 25281 ids)
PASS R1 (iii) SF NQ: T is a subset of T0 (T 25281 ids, T0 25281 ids)
PASS R1 (iii) SF NQ: T equals the model (T 25281 ids, model 25281)
PASS R1 (iii) SF NQ: T0 equals the model of today's four comparisons (T0 25281 ids, model 25281)
PASS R1 (iii) SF Q64: T and G share no row (T 1600 ids)
PASS R1 (iii) SF Q64: T is a subset of T0 (T 1600 ids, T0 1600 ids)
PASS R1 (iii) SF Q64: T equals the model (T 1600 ids, model 1600)
PASS R1 (iii) SF Q64: T0 equals the model of today's four comparisons (T0 1600 ids, model 1600)
PASS R1 (iii) BF NQ: T and G share no row (T 25278 ids)
PASS R1 (iii) BF NQ: T is a subset of T0 (T 25278 ids, T0 25278 ids)
PASS R1 (iii) BF NQ: T equals the model (T 25278 ids, model 25278)
PASS R1 (iii) BF NQ: T0 equals the model of today's four comparisons (T0 25278 ids, model 25278)
PASS R1 (iii) BF Q64: T and G share no row (T 1600 ids)
PASS R1 (iii) BF Q64: T is a subset of T0 (T 1600 ids, T0 1600 ids)
PASS R1 (iii) BF Q64: T equals the model (T 1600 ids, model 1600)
PASS R1 (iii) BF Q64: T0 equals the model of today's four comparisons (T0 1600 ids, model 1600)
PASS R1 (iii) BF1 NQ: T and G share no row (T 25277 ids)
PASS R1 (iii) BF1 NQ: T is a subset of T0 (T 25277 ids, T0 25277 ids)
PASS R1 (iii) BF1 NQ: T equals the model (T 25277 ids, model 25277)
PASS R1 (iii) BF1 NQ: T0 equals the model of today's four comparisons (T0 25277 ids, model 25277)
PASS R1 (iii) BF1 Q64: T and G share no row (T 1599 ids)
PASS R1 (iii) BF1 Q64: T is a subset of T0 (T 1599 ids, T0 1599 ids)
PASS R1 (iii) BF1 Q64: T equals the model (T 1599 ids, model 1599)
PASS R1 (iii) BF1 Q64: T0 equals the model of today's four comparisons (T0 1599 ids, model 1599)
PASS R1 (iii) BA NQ: T and G share no row (T 0 ids)
PASS R1 (iii) BA NQ: T is a subset of T0 (T 0 ids, T0 0 ids)
PASS R1 (iii) BA NQ: T equals the model (T 0 ids, model 0)
PASS R1 (iii) BA NQ: T0 equals the model of today's four comparisons (T0 0 ids, model 0)
PASS R1 (iii) BA Q64: T and G share no row (T 0 ids)
PASS R1 (iii) BA Q64: T is a subset of T0 (T 0 ids, T0 0 ids)
PASS R1 (iii) BA Q64: T equals the model (T 0 ids, model 0)
PASS R1 (iii) BA Q64: T0 equals the model of today's four comparisons (T0 0 ids, model 0)
PASS R1 (iv) S NQ: T0's ids equal Dataset::stream_with_cancel's ids (T0 25281 ids, product 25281)
PASS R1 (iv) S Q64: T0's ids equal Dataset::stream_with_cancel's ids (T0 1600 ids, product 1600)
PASS R1 (v) FC: B returns exactly the rows of the first kind (B returned 14 ids, model 14)
PASS R1 (v) FC: B's Rust guards drop exactly G's SQL-guarded rows (dropped [20, 21, 22, 23], expected [20, 21, 22, 23])
PASS R1 (v) FC: B's kept rows equal the model of G (kept 10 ids)
R1: 67 checks, 0 failed
```
  The FC "OBSERVED" lines record, as the plan asks, the NaN-largest rows a tile leaves in today's T0 (for example ids 4, 5, 10, 18, 19 at NQ are in T0 and not in T). The PASS labels are printed from each comparison's result (the one constant "PASS" label the reviewer noted is the sha256 lines' own format, which also prints from its comparison).
- **R2:** 27 cells ran. The probe's lines, whole:
```
PASS R2 FI32 none: G and B give the same ids (G 3 ids, B 3 ids)
RECORDED R2 FI32 none: G equals the model true; B equals the model true; T equals the model true
PASS R2 FI32 AREA: G and B give the same ids (G 3 ids, B 3 ids)
RECORDED R2 FI32 AREA: G equals the model true; B equals the model true; T equals the model true
PASS R2 FI32 FLOAT: G and B give the same ids (G 3 ids, B 3 ids)
RECORDED R2 FI32 FLOAT: G equals the model true; B equals the model true; T equals the model true
PASS R2 FI64 none: G and B give the same ids (G 3 ids, B 3 ids)
RECORDED R2 FI64 none: G equals the model true; B equals the model true; T equals the model true
PASS R2 FI64 AREA: G and B give the same ids (G 3 ids, B 3 ids)
RECORDED R2 FI64 AREA: G equals the model true; B equals the model true; T equals the model true
PASS R2 FI64 FLOAT: G and B give the same ids (G 3 ids, B 3 ids)
RECORDED R2 FI64 FLOAT: G equals the model true; B equals the model true; T equals the model true
PASS R2 FDEC none: G and B give the same ids (G 3 ids, B 3 ids)
RECORDED R2 FDEC none: G equals the model true; B equals the model true; T equals the model true
PASS R2 FDEC AREA: G and B give the same ids (G 3 ids, B 3 ids)
RECORDED R2 FDEC AREA: G equals the model true; B equals the model true; T equals the model true
PASS R2 FDEC FLOAT: G and B give the same ids (G 3 ids, B 3 ids)
RECORDED R2 FDEC FLOAT: G equals the model true; B equals the model true; T equals the model true
```
  The plan texts are under out/plans (27 files named R2-x.<file>.<stmt>...txt). From out/R2.tsv, the probe's plain counts of ` - ` (minus_count) and `DISTINCT` (distinct_count) in each EXPLAIN text: every G and B cell (18 cells; FI32, FI64, FDEC under none, AREA and FLOAT) has minus_count 4 and distinct_count 4; every T cell (9) has minus_count 4 and distinct_count 0. These are counts of text in the plan, a heuristic, not a reading of what the optimiser did. I did not read the plan texts. The `m - m` fold is a question for whoever reads them.
- Table sizes: out/R1.tsv 4454 bytes, out/R2.tsv 4598 bytes, out/R1-checks.txt 3277, out/R1-R2-checks.txt 3685.

## Step 7, R3
- Pre-step check (logs/t-23-pre7.log): 2026-12-22T13:24:00Z, floors above, stoplines=1. End 2026-12-22T13:24:49Z (logs/t-25-end7.log). The test run reports 32.53 s.
- Hold line (logs/m-06-hold.txt): `MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:83520 also=bash.exe:63496 ...` then `MACHINE_RELEASED project=SpatialIDE shell=bash.exe:83520 affinity=FFFF (cores 0-15)`. Command with `COVTRIAL_RUN=r3`, test `drive_r3`, `timeout 900`, hold 15 minutes. Exit 0. The log logs/t-24-r3.log is 2718 bytes, which lists all 32 cells done and the before and after sha256 lines (all PASS). Porcelain: only the probe. stoplines=1. The probe's hash after: b0500f4a...01326. Floors above.
- out/R3.tsv is 4650 bytes; out/plans has 32 R3-* plan files. Read bytes per cell, as the table gives them (bytes; one execution of EXPLAIN ANALYZE each):
```
a.S.G.none.-.auto case=a set=none read_bytes=151668142
a.S.B.none.-.auto case=a set=none read_bytes=3643922
a.SF.G.none.-.auto case=a set=none read_bytes=151671374
a.SF.B.none.-.auto case=a set=none read_bytes=3647154
a.SF.G.fI.-.auto case=a set=none read_bytes=77345508
a.SF.B.fI.-.auto case=a set=none read_bytes=2152761
a.SF.G.fF.-.auto case=b set=FLOAT_FILTER_SET read_bytes=152226181
a.SF.B.fF.-.auto case=b set=FLOAT_FILTER_SET read_bytes=152226181
a.BF.G.none.-.auto case=a set=none read_bytes=151671374
a.BF.B.none.-.auto case=a set=none read_bytes=151671374
a.BF.G.fI.-.auto case=a set=none read_bytes=77345508
a.BF.B.fI.-.auto case=a set=none read_bytes=77345508
a.BF.G.fF.-.auto case=b set=FLOAT_FILTER_SET read_bytes=152226181
a.BF.B.fF.-.auto case=b set=FLOAT_FILTER_SET read_bytes=152226181
a.BA.G.none.-.auto case=a set=none read_bytes=150702636
a.BA.B.none.-.auto case=a set=none read_bytes=150702636
a.P.G.none.-.auto case=a set=none read_bytes=392139871
a.P.B.none.-.auto case=a set=none read_bytes=34728492
a.BF1.G.none.-.auto case=a set=none read_bytes=151671573
a.BF1.B.none.-.auto case=a set=none read_bytes=42958201
a.S.T0.none.NQ.auto case=c set=AREA_SETTING_SET read_bytes=78013942
a.S.T0.none.Q64.auto case=c set=AREA_SETTING_SET read_bytes=21876354
a.S.T.none.NQ.auto case=c set=AREA_SETTING_SET read_bytes=78013942
a.S.T.none.Q64.auto case=c set=AREA_SETTING_SET read_bytes=21876354
a.SF.T0.fI.NQ.auto case=c set=AREA_SETTING_SET read_bytes=3448476
a.SF.T0.fI.Q64.auto case=c set=AREA_SETTING_SET read_bytes=17713
a.SF.T.fI.NQ.auto case=c set=AREA_SETTING_SET read_bytes=3448476
a.SF.T.fI.Q64.auto case=c set=AREA_SETTING_SET read_bytes=17713
a.SF.T0.fF.NQ.auto case=d set=FLOAT_FILTER_SET read_bytes=152226181
a.SF.T0.fF.Q64.auto case=d set=FLOAT_FILTER_SET read_bytes=152226181
a.SF.T.fF.NQ.auto case=d set=FLOAT_FILTER_SET read_bytes=152226181
a.SF.T.fF.Q64.auto case=d set=FLOAT_FILTER_SET read_bytes=152226181
```
  Each is one untimed execution with a warm cache, so these are R3's records and no claim on a budget of docs/08. I read the table's columns only and not the plan texts; the case and setting columns follow the plan's case rule (a, b, c, d).

## Points of the plan or the rulings I read one way where it could be read another
- The package name `spatial-engine` for the brief's `spatial_engine` (as before).
- The third stop-count rule: I counted `out/STOP.txt` by `wc -l` before and after each step. It held 1 line (the first stop's) throughout; no new stop.
- The brief's tasklist check is required before steps 8 to 10 only; I ran it once before step 4 in the first pass (no process listed) and not in this pass.
- R3 has 32 cells (20 R4 cells including BF1 G and B, and 12 R5 cells), as the ruling's item 8 and the earlier steps-1-to-3 report have it, not the plan table's 30.

## The limits the report names
- S is in raster order, and the trial shows nothing for a file in no spatial order (ADV-2026-12-21-14 item 5).
- Cancel latency, lease occupancy and a cold cache are not measured (item 6).
- The two filter predicates and SF's NaN pattern did not pass admission (item 7).

State left for part two: files-2 holds the ten files (the first S stays in files, untouched); out/ holds make.tsv, files-sha256.tsv, R1.tsv, R2.tsv, R3.tsv, the checks files, ids and plans; the probe is built in D:/wt-targets/covtrial-1221 and unchanged. Part two (steps 8 to 11) waits for the custodian's word.

REPORT PATH: state/consults/2026-12-22-covering-value-fault-the-trial-run-steps-4-to-7-second-pass-tester-report.md

No call was refused.

---

The custodian's note, not the tester's words: the report whole as it arrived, its lines without the two-space indent the message frame adds (18232 bytes, sha256 187fa1cf1d93e14ba79b5edf24c44b9939ac336993a10964ab10e9e7b7bfaeb6). The timed steps, 8 to 10, and the closing checks, step 11, are not in it.
