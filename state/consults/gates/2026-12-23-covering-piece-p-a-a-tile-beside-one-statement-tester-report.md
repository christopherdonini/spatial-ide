P-A NEW CELLS: RAN, 0 stop(s) met, 2 mark(s) met; PUBLISHED d63d2fc16f000b4e95a81e3792bd8de5541dc799

Model: Sonnet 5.5 (from my system note). No override and no handoff.

Four failure classes for this harness:
- Interface: the test uses the engine's own streaming entries on the trial's real files in a release build.
- Result claims: each claim points to the RESULTS.md section and to log t-13.
- Operator-facing lines: the new section is at commit 88515cf696c655ec94ab2e218030b0b354d838e7.
- Assertion: the test reached its end assertion and passed. Exit 0, no stop met, "ok. 1 passed".

Exit 101 did not occur; the end of the run was a clean pass. The test is `the_unplaced_rows_beside_one_statement_timed_series`, run by exact name and no other test.

Before: D:/wt/pa-build-1222 was at 88515cf696c655ec94ab2e218030b0b354d838e7 and the porcelain was empty. Both were read inside the hold, after floor.sh. I read Amendment 2 and its corrections whole, and the test's new part, while waiting for the hold.

Files (stat and sha256 inside the hold, again after the run, equal):
- S 151629665 bytes, sha256 fe61e704fcc01d40b0e453d81a4987fc23862dcc38d62bd1f9635d124433ac7a
- P 391650294 bytes, sha256 58a93667fe7c4d302ccb8140df11b3f5f4c5bb685e0b11679125083d91f84f60
- BA 151782711 bytes, sha256 ecd374021e32b099a6360f7383ca5be6fd0f349c5e4f09041ff34cb10ed149c1
- BF 152745984 bytes, sha256 06be02324e021be8194380aacd823a130fd498e837085fdbd53fafae6d855bee. This equals the form's required size and hash.

Extents as the run printed them: S and BF 2600003.2,1200003.2,2612676.8,1212636.8; P 2600000.0,1200000.0,2726480.0,1326440.0. The run's first line has them. I could not confirm P's extent from the file: no tool of my first round reads the box values.

Commands, all in one shared hold. The script is t-11-inhold.sh, and its output is t-14-inhold.txt.
- Build: `cargo test --release --locked -p spatial-engine --test unplaced_rows_timing --no-run`, rc=0. Log t-12-build.log, 267 bytes, sha256 8409b17e7f56214b52269457001a4dfe231be68aac3620dad8bd6875e7808167.
- Run, with the worker's environment: `cargo test --release --locked -p spatial-engine --test unplaced_rows_timing the_unplaced_rows_beside_one_statement_timed_series -- --ignored --exact --test-threads=1 --nocapture`, rc=0. Start 18:27:47Z, end 18:28:35Z, test time 47.26 s. Log t-13-run.log, 5037 bytes, sha256 47e1f64731665ace620476fddcc9ad620a6d94a9fa50137f10a13fb088076966.
- The brief's PREFIX target folder and 16 jobs were set by export in the script.

Hold:
- The hold was requested at once, with -MaxWaitMinutes 240. It waited behind another run of this project (83 "MACHINE_WAITING" lines in m-03-hold.txt), then granted at 18:27:04Z.
- The hold lines were:
```
MACHINE_WAITING shared: turn of SpatialIDE held by pid 42544 since 2026-12-23T18:27:04.846Z
MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:11000 also=bash.exe:73900 (commands started from now on inherit it; release when done)
/c above floor
/d above floor
/c above floor
/d above floor
MACHINE_RELEASED project=SpatialIDE shell=bash.exe:11000 affinity=FFFF (cores 0-15)
```
- Floors held at the head and the end of the hold. The check after the publish also showed both above their floors.
- I did not take a machine status before or after this hold.

The run's table, from the log (ms):

| Cell | p50 | p95 | Rule | Met |
|---|---|---|---|---|
| (a) S near quarter, alone | 94.276 | 113.233 | no stop | |
| (a) S near quarter, beside | 106.477 | 132.318 | stop | not met |
| (a) S 1/64 a, alone | 66.746 | 79.473 | | |
| (a) S 1/64 a, beside | 76.140 | 85.835 | stop | not met |
| (a) S 1/64 b, alone | 64.904 | 76.400 | | |
| (a) S 1/64 b, beside | 75.296 | 87.437 | stop | not met |
| (a) S 1/64 c, alone | 67.719 | 89.065 | | |
| (a) S 1/64 c, beside | 75.821 | 96.713 | stop | not met |
| (b) P near quarter, alone | 49.041 | 59.200 | | |
| (b) P near quarter, beside | 109.885 | 137.120 | mark | **met** |
| (b) BF near quarter, alone | 95.948 | 110.736 | | |
| (b) BF near quarter, beside | 171.998 | 183.083 | mark | **met** |
| (c) S, entry called to lease given back | 16.307 | 20.098 | | |
| (c) S, end of stream to lease given back | 0.005 | 0.007 | | |
| (c) P, entry called to lease given back | 166.160 | 209.442 | | |
| (c) P, end of stream to lease given back | 0.005 | 0.006 | | |
| (c) BA, entry called to lease given back | 477.930 | 594.908 | | |
| (c) BA, end of stream to lease given back | 0.135 | 0.170 | | |
| (d) P, cancel observed to lease given back | 0.001 | 0.001 | | |
| (d) BA, cancel observed to lease given back | 0.001 | 0.001 | | |

- Cell (d): requested at 83.078 ms for P (half of (c)'s p50 drain 166.156 ms) and 238.904 ms for BA (half of 477.808 ms).
- For P and for BA, 0 trials ended before the request and 0 ended late. There were 20 figures each.
- The (c) end-of-stream p50 is above 20 ms on no file (the test printed "false" three times).

Differences, beside minus alone (script t-15-section.py, which also checked that the section's 28 "R1 | (" lines equal the log's, by an equality test that printed True), in ms:

| Cell | p50 diff | p95 diff | Rule |
|---|---|---|---|
| (a) S near quarter | 12.201 | 19.085 | stop not met |
| (a) S 1/64 a | 9.394 | 6.362 | stop not met |
| (a) S 1/64 b | 10.392 | 11.037 | stop not met |
| (a) S 1/64 c | 8.102 | 7.648 | stop not met |
| (b) P near quarter | 60.844 | 77.920 | mark met |
| (b) BF near quarter | 76.050 | 72.347 | mark met |

Overlap numbers, the statement's own p50 and the trials in which it had ended before the tile's first batch (of 20):

| Cell | Statement's own p50 | Ended before the first batch |
|---|---|---|
| (a) S near quarter | 21.508 | 20 |
| (a) S 1/64 a | 21.069 | 20 |
| (a) S 1/64 b | 20.728 | 20 |
| (a) S 1/64 c | 20.573 | 20 |
| (b) P | 187.185 | 0 |
| (b) BF | 140.862 | 20 |

In (a) and in BF the statement ended before the tile's first batch in every trial. In P it did not end before in any trial.

Log oddity: once in the log, between the last (a) row and the first (b) row, the engine's stream thread printed "panicked ... duckdb ... arrow_batch.rs:46:25: Failed to fetch Arrow record batch: INTERRUPT Error: Interrupted!". This is the same message as in the first series. The test went on and passed. It is noted in the section.

The record: kernel/RESULTS.md gained 58 lines at its end, directly after the earlier series section, and no other line changed. Commit d63d2fc16f000b4e95a81e3792bd8de5541dc799, subject `docs: kernel: a tile beside one statement, and the lease after the stream's end and after a cancel (covering, piece P-A)`.
- Published in its own call. ls-remote printed `d63d2fc16f000b4e95a81e3792bd8de5541dc799	refs/heads/cut/covering-unplaced-rows`.
- The porcelain is empty. The section whole is at D:/wt-data/pa-build-1222/t/t-16-section.md.
- It gives the test's commit, the four files, the extents, every row as printed, the difference table with the overlap, the words "the rule was not met" for (a), the (b) marks as met, and two sentences on the lease figures.
- It gives no word on what the figures decide.

Lease sentences, from the test's code. In (c) the stream object is dropped as the drain returns, before the lease is asked for; in (d) it is still held. In both the figure is an upper bound by the asking loop.

Departures:
- I ran the build and the run through one script, t-11-inhold.sh, called from the hold line, instead of the bare command in the hold line.
- I could not check P's extent against the file.
- "Time limit 60 minutes" was met; the hold's 83-line wait does not count.
- The section places the sentence about the first section's four beside rows ("the statement started again and again") first, as the amendment asks. I did not change the old section.
- I wrote "the rule was not met" for (a) and gave the differences. I did not use the words "no cost was found".

REPORT PATH: state/consults/gates/2026-12-23-covering-piece-p-a-a-tile-beside-one-statement-tester-report.md

No call was refused.

---

The custodian's note, not the tester's words: the tester's report on the one run of the cells that Amendment 2 of the form registers, whole, as it arrived (8045 bytes, sha256 65ad71642d6c3d9b196b50a5ead59714d887fd519fd55df05ce50fc0c9d76c77). The custodian checked the published head, that one file changed, the log's sha256 and the printed rows of both cells of (b) in the log.
