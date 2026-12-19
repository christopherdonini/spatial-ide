NAN R6 SECOND: PUBLISHED b931653c20e03d6d8fad308c03ab59f497dd28cc; machine alone yes; rows S′ 12494, FW 17934; first stream p50/p95 µs, first batch: S′ 71966/88251, FW 115225/127842; drain: S′ 98337/139784, FW 162110/186244; later streams, first batch: S′ 62423/81724, FW 104845/123100; traced span p50, first/later: S′ 7984/419, FW 8709/859; ceilings held yes; cites exit 0

Model: I observe myself as Sonnet 5.5, with no override and no handoff.

## 1. Step 1 (r-27-before-second.txt, 18:22:02Z)
```
== head
f83186d853a175509ce5e356f1cfe99f9e66c819
exit=0
== status
exit=0
== files
0262f85700b84627bdbab49cdc97fb0d795e031fae4e8e3b06a554331f4deab4 *D:/wt-data/nan-r6-1219/files/sprime.parquet
6510bba715d1d3e88098a6606878917a49789fc8dbb109d0d7c117e72fcae8c7 *D:/wt-data/nan-r6-1219/files/fw.parquet
exit=0
== harness
deef7a9864a6bf64a4d6b6698266cb1a733bf7a9739fbcc8133be37aaed4109c *D:/wt/nan-build-1219/engine/tests/nan_filter_cost.rs
exit=0
== floor
/c above floor
/d above floor
```
Every value matched what the message named.

## 2. Machine status and hold lines (nothing about another project appeared)
- Before (r-28, 18:23:08Z, `timeout 90`, exit 0):
  - `holds none`
  - `bookings none`
  - `reading quiet=True average=7.1% peaks-over-25=0 samples=60 others=none since-last-end=2537s`
- After (r-31, 18:25:04Z, exit 0):
  - `holds none`
  - `bookings none`
  - `reading quiet=False average=7.0% peaks-over-25=0 samples=60 others=none since-last-end=67s because: last heavy run ended 67 s ago (at least 120 s)`
- m-05-hold.txt has two lines and no waiting line, so the hold was granted at once:
  - `MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:<pid> also=bash.exe:<pid> (commands started from now on inherit it; release when done)`
  - `MACHINE_RELEASED project=SpatialIDE shell=bash.exe:<pid> affinity=FFFF (cores 0-15)`
- "Alone" rests on those readings. I cannot see a gate that holds no machine hold, and I saw none.

## 3. The run
Command, as the first series ran it, with the hold wrapper of the brief and `-What "NaN R6: second timed series, machine alone" -Minutes 45`:
`CARGO_TARGET_DIR=D:/wt-targets/nan-build-1219 TMP=D:/wt-data/nan-r6-1219/tmp TEMP=D:/wt-data/nan-r6-1219/tmp CARGO_BUILD_JOBS=16 RUST_TEST_THREADS=16 NAN_R6_FILES=D:/wt-data/nan-r6-1219/files timeout 2700 cargo test --locked --release -p spatial-engine --test nan_filter_cost -- --ignored --exact the_timed_series --nocapture --test-threads=1` into r-29-run-2.log.
- rc=0. The test ran 39.66 s.
- Start: the call came after the 18:23:08Z status, at about 18:23:15Z. End: the log's last write was 18:23:55Z and the hold was released at 18:23:57Z (file times; the m- file carries no times). r-30 records 18:24:xx-level wall time only as a later reading.
- Cargo compiled nothing: the log has only "Finished `release` profile ... in 0.40s" and "Running ...".
- The log is 20291 B. It has 124 TRIAL lines, 62 TRACED lines and 0 "cannot".

Log lines, verbatim:
```
AREA / EXPECTED (fw, sprime) / WARMUP lines:
EXPECTED file=sprime filter=area > 4980.356077036669 rows=12494
EXPECTED file=fw filter="f64" > 1 rows=17934
WARMUP file=sprime stream=first first_batch_us=77379 drain_us=113524 rows=12494
WARMUP file=sprime stream=later first_batch_us=64412 drain_us=99680 rows=12494
WARMUP file=fw stream=first first_batch_us=108083 drain_us=160529 rows=17934
WARMUP file=fw stream=later first_batch_us=106110 drain_us=161899 rows=17934
FIGURE file=sprime stream=first clock=first_batch n=31 p50_us=71966 p95_us=88251 min_us=65392 max_us=93106
FIGURE file=sprime stream=first clock=drain n=31 p50_us=98337 p95_us=139784 min_us=88976 max_us=154080
FIGURE file=sprime stream=later clock=first_batch n=31 p50_us=62423 p95_us=81724 min_us=54779 max_us=81920
FIGURE file=sprime stream=later clock=drain n=31 p50_us=91565 p95_us=123307 min_us=80045 max_us=125084
FIGURE file=fw stream=first clock=first_batch n=31 p50_us=115225 p95_us=127842 min_us=104851 max_us=128151
FIGURE file=fw stream=first clock=drain n=31 p50_us=162110 p95_us=186244 min_us=144227 max_us=193326
FIGURE file=fw stream=later clock=first_batch n=31 p50_us=104845 p95_us=123100 min_us=94243 max_us=136680
FIGURE file=fw stream=later clock=drain n=31 p50_us=151342 p95_us=188517 min_us=135283 max_us=238163
FIGURE file=sprime traced first_span n=31 p50_us=7984 p95_us=9863 min_us=6365 max_us=11316
FIGURE file=sprime traced first_rest n=31 p50_us=62865 p95_us=73293 min_us=57049 max_us=74773
FIGURE file=sprime traced later_span n=31 p50_us=419 p95_us=553 min_us=251 max_us=594
FIGURE file=fw traced first_span n=31 p50_us=8709 p95_us=9516 min_us=6908 max_us=9804
FIGURE file=fw traced first_rest n=31 p50_us=105447 p95_us=114964 min_us=97061 max_us=115628
FIGURE file=fw traced later_span n=31 p50_us=859 p95_us=1124 min_us=404 max_us=1144
```
The first line of that block ("AREA / EXPECTED ... lines:") is my heading, not log text. The AREA line is not copied here; it is in the log. The two EXPECTED lines and the warm-up lines came from the log. The area is the same as in the first series (1206320 to 1212660 in y, 2600000 to 2606340 in x, 25108 rows).

## 4. The two tables (µs, nearest rank over 31)
| File | Stream | Clock | p50 | p95 | min | max |
|---|---|---|---|---|---|---|
| S′ | first | first batch | 71966 | 88251 | 65392 | 93106 |
| S′ | first | drain | 98337 | 139784 | 88976 | 154080 |
| S′ | later | first batch | 62423 | 81724 | 54779 | 81920 |
| S′ | later | drain | 91565 | 123307 | 80045 | 125084 |
| FW | first | first batch | 115225 | 127842 | 104851 | 128151 |
| FW | first | drain | 162110 | 186244 | 144227 | 193326 |
| FW | later | first batch | 104845 | 123100 | 94243 | 136680 |
| FW | later | drain | 151342 | 188517 | 135283 | 238163 |

| File | Quantity | p50 | p95 | min | max |
|---|---|---|---|---|---|
| S′ | first stream, span | 7984 | 9863 | 6365 | 11316 |
| S′ | first stream, first batch less span | 62865 | 73293 | 57049 | 74773 |
| S′ | later stream, span | 419 | 553 | 251 | 594 |
| FW | first stream, span | 8709 | 9516 | 6908 | 9804 |
| FW | first stream, first batch less span | 105447 | 114964 | 97061 | 115628 |
| FW | later stream, span | 859 | 1124 | 404 | 1144 |

## 5. The correction as appended (30 lines at the very end of kernel/RESULTS.md)
```
(blank line)
### Correction before merge (the tester, 2026-12-19)

The first series above ran while a records gate of the custodian's ran, so the machine was not alone. It is not R6 (ADV-2026-12-19-37; Amendment 6 of the NaN form), and the words "machine alone" in the entry above are untrue of it. Its figures stay as taken and nothing rests on them. R6 is this second series: the harness of commit `fafaca5d7047f30e4e41fb2ad69daab12edcb3fb` unchanged, the release build of `fee324647226dbed50842f8eda3c240c824073bb`, the same two files (same sizes and SHA-256), one warm-up and 31 trials and the traced series as above, with the machine alone: no other hold in the machine's status before or after, and no waiting line at the hold. It is R6 whatever it shows, and the two series are not compared here to choose between them. The entry above's quotation of the form's section 2.7 serves both series. The run's log is the tester's own and is not committed.

Rows delivered: S' 12,494 and FW 17,934 in the warm-up and in all 124 timed streams, each equal to the independent count from the generator's own functions. The first stream of each trial pays the NaN check. Microseconds, nearest rank over the 31 logged values; a 95th percentile of 31 trials is the 30th value in order, a coarse figure. No docs/08 budget binds and no claim of cost or speed is made.

| File | Stream | Clock | p50 | p95 | min | max |
|---|---|---|---|---|---|---|
| S' | first | first batch | 71966 | 88251 | 65392 | 93106 |
| S' | first | drain | 98337 | 139784 | 88976 | 154080 |
| S' | later | first batch | 62423 | 81724 | 54779 | 81920 |
| S' | later | drain | 91565 | 123307 | 80045 | 125084 |
| FW | first | first batch | 115225 | 127842 | 104851 | 128151 |
| FW | first | drain | 162110 | 186244 | 144227 | 193326 |
| FW | later | first batch | 104845 | 123100 | 94243 | 136680 |
| FW | later | drain | 151342 | 188517 | 135283 | 238163 |

The traced series of this run (31 further trials with a trace on; 62 of 62 gave their span, none was dropped):

| File | Quantity | p50 | p95 | min | max |
|---|---|---|---|---|---|
| S' | first stream, span | 7984 | 9863 | 6365 | 11316 |
| S' | first stream, first batch less span | 62865 | 73293 | 57049 | 74773 |
| S' | later stream, span | 419 | 553 | 251 | 594 |
| FW | first stream, span | 8709 | 9516 | 6908 | 9804 |
| FW | first stream, first batch less span | 105447 | 114964 | 97061 | 115628 |
| FW | later stream, span | 859 | 1124 | 404 | 1144 |

The span holds the setting, the check, the RESET and the prepare together; the check stamps no mark, so the check alone is not separated from them.
```

## 6. Commit and checks
- The commit is b931653c20e03d6d8fad308c03ab59f497dd28cc, `docs: kernel: R6's second series, a correction before merge (nan-rows-returned-by-a-greater-than-filter-on-a-float-column)`. It is signed with git's own Signed-off-by line, and only kernel/RESULTS.md was staged, by path.
- `git diff --numstat fee324647226dbed50842f8eda3c240c824073bb...HEAD`, exit 0:
  - 295 added, 0 deleted, engine/tests/nan_filter_cost.rs (unchanged, as required).
  - 66 added, 0 deleted, kernel/RESULTS.md (36 first entry plus 30 correction; ceiling 110). The first entry's lines are untouched: the correction's diff has 0 deleted lines.
- `node D:/wt/nan-build-1219/scripts/plan/verify-cites.mjs`, timeout 600000: exit 0, "verify:cites PASS — every rooted (in-tree) path:line reference across 6032 file(s) resolves." The log is r-35-verify-cites.log, 63583 B.
- The push was quiet. `ls-remote` shows refs/heads/cut/nan-rows-returned-by-a-greater-than-filter-on-a-float-column at b931653c20e03d6d8fad308c03ab59f497dd28cc. `status --porcelain` is empty.
- The floor check after the work: /c above floor and /d above floor.

## 7. Files I wrote this round
- In D:/wt-data/nan-r6-1219: r-27-before-second.txt, r-28-status-before-second.txt, r-29-run-2.log, r-30-end-time.txt, r-31-status-after-second.txt, r-32-correction.md, r-33-msg-3.txt, r-34-numstat.txt, r-35-verify-cites.log, m-05-hold.txt.
- In the repository: kernel/RESULTS.md (30 lines appended, committed).
- The files and the target are left in place. No report file was written.

## 8. My reading (labelled as such; no comparison of the two series is made to choose between them)
- In this series, S′'s first stream took about 9.5 ms longer than a later stream at the median first batch (71966 against 62423 µs). FW's first stream took about 10.4 ms longer (115225 against 104845 µs).
- The traced span of a first stream was about 8 ms against under 1 ms for a later stream, in both files.
- FW's later-stream span (859 µs) sits above S′'s (419 µs).
- The drain maxima for FW's later stream (238163 µs) are well above its p95 (188517 µs), a single slow trial. p95 of 31 trials is a coarse figure.
- The check alone is still not separated from the setting, the RESET and the prepare. This is a reading and claims nothing.

## 9. Departures and points read one way
1. The run's start time is from the call order (about 18:23:15Z) and the end is from file times; the m- file carries no times. The r-30 file records a later reading, 18:24-ish, and is not the run's end.
2. "The machine was alone" rests on the status readings and the absence of a waiting line. A process outside the machine script's knowledge would not show.
3. I did not repeat the AREA line in this report, only note it matched. It is in r-29-run-2.log.
4. No other departure from this message or the form.

No call was refused.

---

*Custodian's filing note (2026-12-19): the tester's second hand-back for R6, whole as it arrived (11814 bytes, sha256 38792f362a5e4345e673985e829df6a01b3b648fb3a27849908c724cbf0d6355), resumed by ADV-2026-12-19-37 and the form's Amendment 6. The tester a63380981919caa25, claude-sonnet-5-5 alone by the facts script over both its rounds, its calls from 2026-12-19T17:20:44Z to 2026-12-19T18:27:44Z; the main checkout appears only as the shell's working folder. The branch `cut/nan-rows-returned-by-a-greater-than-filter-on-a-float-column` on origin is at b931653c20e03d6d8fad308c03ab59f497dd28cc by git ls-remote at this filing; its parent is f83186d853a175509ce5e356f1cfe99f9e66c819 and the diff between them is kernel/RESULTS.md alone, 30 lines added and none deleted. The custodian's own check: the two tables committed at the end of kernel/RESULTS.md equal the report's FIGURE lines row by row, fourteen rows, and the correction fenced in the report equals the committed lines. The records gate of the custodian's ledger 1219zk ended before this resumption was sent, and no records gate ran from then to the hand-back. By ADV-2026-12-19-37, this second series is R6; the advisor rules under the form's section 3 from this report, and the report's section 9 goes to the build reviewer with the earlier departures.*
